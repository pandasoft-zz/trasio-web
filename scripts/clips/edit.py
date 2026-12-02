"""Edits a recorded clip: a camera that zooms to what the clip is about,
and fast forward over the waiting.

    python scripts/clips/edit.py <frames dir> <out.mp4> <out.jpg>

record.mjs calls it for a scenario with `camera`. The frames dir holds the
screencast frames and edit.json:

    {"viewport": [w, h], "scale": 2, "frames": [[file, t], ...], "end": t,
     "events": [{"t": .., "type": "focus", "box": [x, y, w, h], "zoom": 2},
                {"t": .., "type": "wide"},
                {"t": .., "type": "speed", "factor": 8},
                {"t": .., "type": "poster"}, ...]}

Boxes are CSS pixels; times are seconds (the screencast clock).
"""
import bisect
import json
import math
import os
import subprocess
import sys

from PIL import Image

FPS = 30
OUT_W = 1280
MAX_ZOOM = 2.4
# A camera move takes MOVE_MIN..MOVE_MAX seconds of the clip, more for a
# bigger change of zoom or place. Times are the clip's, not the recording's,
# so fast forward does not make a move fast.
MOVE_MIN, MOVE_MAX = 0.8, 1.6
HOLD = 0.5          # at least this still after a move, before the next one
RAMP = 0.5          # seconds to speed up from 1x to 8x (and back)
LOOP_FADE = 0.6     # the end fades into the first frame: the clip loops


def ease(x):
    """Smootherstep: no jerk at the start and the end of a move."""
    x = max(0.0, min(1.0, x))
    return x * x * x * (x * (6 * x - 15) + 10)


def main(src, out_mp4, out_jpg):
    spec = json.load(open(os.path.join(src, 'edit.json'), encoding='utf-8'))
    vw, vh = spec['viewport']
    k = spec['scale']
    frames = spec['frames']
    t0 = frames[0][1]
    end = spec['end']
    events = sorted(spec['events'], key=lambda e: e['t'])
    out_h = round(OUT_W * vh / vw / 2) * 2

    # Fast forward: the recording runs `factor` times faster in a segment.
    # The speed changes smoothly (RAMP), in log scale.
    speeds = [(t0, 1.0)] + [(e['t'], float(e['factor'])) for e in events if e['type'] == 'speed']
    rate = math.log(8) / RAMP / FPS

    def source_times():
        s, lf, out = t0, 0.0, []
        while s < end:
            out.append(s)
            target = 0.0
            for st, sf in speeds:
                if s >= st:
                    target = math.log(sf)
            lf += max(-rate, min(rate, target - lf))
            s += math.exp(lf) / FPS
        return out

    times = source_times()
    n_out = len(times)

    # The camera is (centre x, centre y, zoom); a view keeps the output's shape.
    def fit(box, zoom):
        x, y, w, h = box
        z = min(MAX_ZOOM, zoom or MAX_ZOOM, vw / max(w, 1), vh / max(h, 1))
        z = max(1.0, z)
        rw, rh = vw / z, vh / z
        cx = min(max(x + w / 2, rw / 2), vw - rw / 2)
        cy = min(max(y + h / 2, rh / 2), vh - rh / 2)
        return (cx, cy, z)

    def rect(c):
        cx, cy, z = c
        rw, rh = vw / z, vh / z
        rx = min(max(cx - rw / 2, 0), vw - rw)
        ry = min(max(cy - rh / 2, 0), vh - rh)
        return (rx, ry, rw, rh)

    full = (vw / 2, vh / 2, 1.0)
    # Camera keys at clip times (seconds of the output).
    keys = [(0.0, full)]
    for e in events:
        if e['type'] in ('focus', 'wide'):
            at = bisect.bisect_left(times, e['t']) / FPS
            keys.append((at, fit(e['box'], e.get('zoom')) if e['type'] == 'focus' else full))

    def duration(a, b):
        """Longer for a bigger move: zoom change and the way in screens."""
        dz = abs(math.log(b[2] / a[2]))
        view = math.hypot(vw / min(a[2], b[2]), vh / min(a[2], b[2]))
        way = math.hypot(b[0] - a[0], b[1] - a[1]) / view
        return max(MOVE_MIN, min(MOVE_MAX, MOVE_MIN + 0.7 * dz + 0.6 * way))

    def lerp(a, b, x):
        # Zoom in log scale: the picture grows at an even pace.
        return (a[0] + (b[0] - a[0]) * x, a[1] + (b[1] - a[1]) * x,
                math.exp(math.log(a[2]) + (math.log(b[2]) - math.log(a[2])) * x))

    # Every move starts where the camera is at that moment, also when the
    # move before it has not finished.
    starts, lengths = [], []

    def pos(i, t):
        return lerp(starts[i], keys[i][1], ease((t - keys[i][0]) / lengths[i]))

    for i, (kt, c) in enumerate(keys):
        a = c if i == 0 else pos(i - 1, kt)
        starts.append(a)
        lengths.append(duration(a, c) if i else 1.0)
        if i and i + 1 < len(keys) and keys[i + 1][0] < kt + lengths[i] + HOLD:
            print(f'  warning: move {i} ({kt:.1f} s, {lengths[i]:.1f} s long) is cut by the next one at '
                  f'{keys[i + 1][0]:.1f} s: wait longer in the scenario')
    last = keys[-1][0] + lengths[-1]
    if last + HOLD + LOOP_FADE > n_out / FPS:
        print(f'  warning: the last move ends at {last:.1f} s, the clip at {n_out / FPS:.1f} s: wait longer at the end')

    def camera(t):
        i = 0
        while i + 1 < len(keys) and keys[i + 1][0] <= t:
            i += 1
        return rect(pos(i, t))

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
    poster = first = None
    fade_from = n_out - round(LOOP_FADE * FPS)
    # The poster: where the scenario said (cam.poster()), else a share of the clip.
    marks = [e['t'] for e in events if e['type'] == 'poster']
    poster_at = bisect.bisect_left(times, marks[0]) if marks else n_out * spec.get('poster', 0.6)
    for n, s in enumerate(times):
        while fi + 1 < len(frames) and frames[fi + 1][1] <= s:
            fi += 1
        if loaded != fi:
            img = Image.open(os.path.join(src, frames[fi][0])).convert('RGB')
            loaded = fi
        x, y, w, h = camera(n / FPS)
        box = tuple(v * k for v in (x, y, x + w, y + h))
        frame = img.resize((OUT_W, out_h), Image.LANCZOS, box=box)
        if first is None:
            first = frame
        if n >= fade_from:
            frame = Image.blend(frame, first, ease((n - fade_from + 1) / (n_out - fade_from)))
        ff.stdin.write(frame.tobytes())
        if poster is None and n >= poster_at:
            poster = frame
    ff.stdin.close()
    ff.wait()
    (poster or frame).save(out_jpg, quality=82)
    print(f'{os.path.basename(out_mp4)}: {n_out / FPS:.1f} s, {os.path.getsize(out_mp4) // 1024} kB')


if __name__ == '__main__':
    main(*sys.argv[1:4])
