"""Drives the Trasio Android app on an emulator for the feature clips.

    python scripts/clips/android.py <scenario>            record public/clips/<scenario>.mp4
    python scripts/clips/android.py --shot <file.png>     a screenshot
    python scripts/clips/android.py --find <text>         where a text is on screen

Needs a running emulator with the beta app (cz.pandasoft.trasio.beta), the
Android SDK platform-tools (adb) and ffmpeg. The clip is recorded with
`adb screenrecord` and cut and scaled with ffmpeg.
"""
import os
import re
import subprocess
import sys
import tempfile
import time
import xml.etree.ElementTree as ET

ADB = os.path.join(os.environ.get('LOCALAPPDATA', ''), 'Android', 'Sdk', 'platform-tools', 'adb.exe')
if not os.path.exists(ADB):
    ADB = 'adb'
APP = 'cz.pandasoft.trasio.beta'
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'public', 'clips')


def adb(*args, check=True):
    return subprocess.run([ADB, *args], capture_output=True, check=check).stdout


def sh(cmd):
    return adb('shell', cmd).decode('utf-8', 'replace')


def nodes():
    sh('uiautomator dump /sdcard/ui.xml >/dev/null')
    xml = adb('exec-out', 'cat /sdcard/ui.xml').decode('utf-8', 'replace')
    for n in ET.fromstring(xml).iter('node'):
        b = [int(x) for x in re.findall(r'\d+', n.get('bounds', ''))]
        if len(b) == 4:
            yield n, b


# A scenario runs twice: first to learn where every text is (a UI dump takes
# seconds), then for the clip, with the learnt places and no dumps.
LEARNT = {}
PLAY = False


def find(text, exact=False, timeout=6):
    """The centre of the first node whose text or description has `text`."""
    if PLAY and (text, exact) in LEARNT:
        return LEARNT[(text, exact)]
    pos = _find(text, exact, timeout)
    LEARNT[(text, exact)] = pos
    return pos


def _find(text, exact, timeout):
    end = time.time() + timeout
    while time.time() < end:
        for n, b in nodes():
            for v in (n.get('text') or '', n.get('content-desc') or ''):
                if (v == text) if exact else (text.lower() in v.lower()):
                    return (b[0] + b[2]) // 2, (b[1] + b[3]) // 2
        time.sleep(0.5)
    raise RuntimeError(f'"{text}" not on screen')


def tap(x, y, pause=0.8):
    sh(f'input tap {x} {y}')
    time.sleep(pause)


def tap_text(text, exact=False, pause=0.8):
    tap(*find(text, exact), pause=pause)


def type_text(text, pause=1.2):
    """ASCII only: adb input cannot type diacritics."""
    for word in text.split(' '):
        sh(f"input text '{word}'")
        sh('input keyevent 62')
    sh('input keyevent 67')
    time.sleep(pause)


def swipe(x1, y1, x2, y2, ms=400, pause=0.8):
    sh(f'input swipe {x1} {y1} {x2} {y2} {ms}')
    time.sleep(pause)


def start_app(tab=None):
    sh(f'am force-stop {APP}')
    sh(f'monkey -p {APP} -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1')
    time.sleep(4)
    if tab:
        tap_text(tab, exact=True)


def shot(path):
    with open(path, 'wb') as f:
        f.write(adb('exec-out', 'screencap -p'))


# --- scenarios ----------------------------------------------------------------

def clear_field():
    try:
        tap_text('Smazat', exact=True, pause=0.6)
    except RuntimeError:
        pass


def search_journey(day='5'):
    """Brno, Hlavní nádraží → Česká on the given day of next month, 8:00.
    The app starts with an empty form, so every run is the same."""
    tap_text('Zadej místo odjezdu', exact=True)
    type_text('Hlavni nadrazi Brno', pause=1.8)
    tap_text('Hlavní nádraží, Brno', exact=True, pause=1)
    tap_text('Kam se chceš dostat?', exact=True)
    type_text('Ceska', pause=1.8)
    tap_text('Česká', exact=True, pause=1)
    tap_text('Den a čas', exact=True, pause=1.2)
    tap_text('Další měsíc', exact=True, pause=0.8)
    tap_text(day, exact=True, pause=1.2)
    tap_text('Hotovo', exact=True, pause=0.8)
    tap_text('Vyhledat spojení', exact=True, pause=4)


def share_journey():
    """A journey: search, open the card, share it as text, then add it to the calendar."""
    search_journey()
    tap(560, 1000, pause=2.5)
    swipe(540, 1800, 540, 900, 600, pause=1.5)
    tap_text('Sdílet', exact=True, pause=2.5)
    tap_text('Jen odjezd a příjezd', exact=True, pause=1.8)
    tap_text('Celá trasa', exact=True, pause=1.8)
    sh('input keyevent 4')
    time.sleep(1.2)
    tap_text('Kalendář', exact=True, pause=2.5)
    tap_text('Každý úsek zvlášť', exact=True, pause=1.8)
    tap_text('Jedna událost', exact=True, pause=1.2)
    tap_text('15 min', exact=True, pause=2)


def airplane(on):
    sh(f"cmd connectivity airplane-mode {'enable' if on else 'disable'}")
    time.sleep(1.5)


def android_offline():
    """The downloaded map, then airplane mode: the hiking map and places still work.
    Needs the map of Czechia downloaded and the emulator location near Babí lom
    (adb emu geo fix 16.5761 49.3051)."""
    airplane(False)
    tap_text('Offline mapy', exact=True, pause=2.5)
    sh('input keyevent 4')
    time.sleep(0.8)
    airplane(True)
    tap_text('Mapa', exact=True, pause=1.5)
    tap_text('Moje poloha', exact=True, pause=4)
    swipe(540, 1300, 640, 900, 900, pause=1.8)
    swipe(640, 700, 420, 1100, 900, pause=1.8)
    tap(540, 1000, pause=0.4)
    time.sleep(2.5)
    airplane(False)


SCENARIOS = {
    'share-journey': (share_journey, 'Spojení'),
    'android-offline': (android_offline, 'Profil'),
}


def record(name):
    global PLAY
    fn, tab = SCENARIOS[name]
    PLAY = False
    LEARNT.clear()
    start_app(tab)
    fn()
    PLAY = True
    start_app(tab)
    sh('rm -f /sdcard/clip.mp4')
    rec = subprocess.Popen([ADB, 'shell', 'screenrecord', '--bit-rate', '8000000', '--time-limit', '60', '/sdcard/clip.mp4'])
    time.sleep(1.5)
    try:
        fn()
        time.sleep(2)
    finally:
        adb('shell', 'kill -2 $(pidof screenrecord)', check=False)
        rec.wait(timeout=20)
        time.sleep(1.5)
    tmp = os.path.join(tempfile.gettempdir(), f'{name}-raw.mp4')
    adb('pull', '/sdcard/clip.mp4', tmp)
    os.makedirs(OUT, exist_ok=True)
    mp4 = os.path.join(OUT, f'{name}.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '1', '-i', tmp,
                    '-vf', 'setpts=PTS/1.3,fps=30,scale=540:-2:flags=lanczos,format=yuv420p', '-c:v', 'libx264',
                    '-preset', 'slow', '-crf', '24', '-movflags', '+faststart', '-an', mp4], check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-sseof', '-0.5', '-i', mp4, '-frames:v', '1',
                    '-q:v', '4', os.path.join(OUT, f'{name}.jpg')], check=True)
    print(name, round(os.path.getsize(mp4) / 1024), 'kB')


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['--shot']:
        shot(a[1])
    elif a[:1] == ['--find']:
        print(find(a[1]))
    else:
        for n in a:
            record(n)
