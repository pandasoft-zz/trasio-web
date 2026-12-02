"""Edits a recorded clip: a camera that zooms to what the clip is about,
and fast forward over the waiting.

    python scripts/clips/edit.py <frames dir> <out.mp4> <out.jpg>

record.mjs calls it for a scenario with `camera`. The frames dir holds the
screencast frames and edit.json:

    {"viewport": [w, h], "scale": 2, "frames": [[file, t], ...], "end": t,
     "events": [{"t": .., "type": "focus", "box": [x, y, w, h], "zoom": 2},
                {"t": .., "type": "wide"},
                {"t": .., "type": "speed", "factor": 4}, ...]}

Boxes are CSS pixels; times are seconds (the screencast clock).
"""
import json
import math
import os
import subprocess
import sys

from PIL import Image

FPS = 30
OUT_W = 1280
MOVE = 0.8          # seconds a camera move takes
MAX_ZOOM = 2.4


def ease(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def main(src, out_mp4, out_jpg):
    spec = json.load(open(os.path.join(src, 'edit.json'), encoding='utf-8'))
    vw, vh = spec['viewport']
    k = spec['scale']
    frames = spec['frames']
    t0 = frames[0][1]
    end = spec['end']
    events = sorted(spec['events'], key=lambda e: e['t'])
    out_h = round(OUT_W * vh / vw / 2) * 2

    # Camera keys: (time, rect in CSS px). A rect keeps the output's shape.
    def fit(box, zoom):
        x, y, w, h = box
        cx, cy = x + w / 2, y + h / 2
        z = min(MAX_ZOOM, zoom or MAX_ZOOM, vw / max(w, 1), vh / max(h, 1))
        z = max(1.0, z)
        rw, rh = vw / z, vh / z
        rx = min(max(cx - rw / 2, 0), vw - rw)
        ry = min(max(cy - rh / 2, 0), vh - rh)
        return (rx, ry, rw, rh)

    full = (0.0, 0.0, float(vw), float(vh))
    keys = [(t0, full)]
    for e in events:
        if e['type'] == 'focus':
            keys.append((e['t'], fit(e['box'], e.get('zoom'))))
        elif e['type'] == 'wide':
            keys.append((e['t'], full))

    # Every move starts where the camera is at that moment, also when the
    # move before it has not finished.
    starts = []

    def pos(i, t):
        a = ease((t - keys[i][0]) / MOVE)
        return tuple(p + (r - p) * a for p, r in zip(starts[i], keys[i][1]))

    for i, (kt, rect) in enumerate(keys):
        starts.append(rect if i == 0 else pos(i - 1, kt))

    def camera(t):
        i = 0
        while i + 1 < len(keys) and keys[i + 1][0] <= t:
            i += 1
        return pos(i, t)

    # Fast forward: source time runs `factor` times faster in a segment.
    speeds = [(t0, 1.0)] + [(e['t'], float(e['factor'])) for e in events if e['type'] == 'speed']

    def source_times():
        s, out = t0, []
        while s < end:
            out.append(s)
            f = 1.0
            for st, sf in speeds:
                if s >= st:
                    f = sf
            s += f / FPS
        return out

    times = source_times()
    ff = subprocess.Popen([
        'ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
        '-s', f'{OUT_W}x{out_h}', '-r', str(FPS), '-i', '-',
        # BT.709, limited range, and tagged: else browsers show it washed out.
        '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '23',
        '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        '-movflags', '+faststart', '-an', out_mp4,
    ], stdin=subprocess.PIPE)
    fi, loaded, img = 0, None, None
    poster = None
    for n, s in enumerate(times):
        while fi + 1 < len(frames) and frames[fi + 1][1] <= s:
            fi += 1
        if loaded != fi:
            img = Image.open(os.path.join(src, frames[fi][0])).convert('RGB')
            loaded = fi
        x, y, w, h = camera(s)
        box = tuple(round(v * k) for v in (x, y, x + w, y + h))
        frame = img.resize((OUT_W, out_h), Image.LANCZOS, box=box)
        ff.stdin.write(frame.tobytes())
        if poster is None and n >= len(times) * spec.get('poster', 0.6):
            poster = frame
    ff.stdin.close()
    ff.wait()
    (poster or frame).save(out_jpg, quality=82)
    print(f'{os.path.basename(out_mp4)}: {len(times) / FPS:.1f} s, {os.path.getsize(out_mp4) // 1024} kB')


if __name__ == '__main__':
    main(*sys.argv[1:4])
