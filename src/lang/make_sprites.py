#!/usr/bin/env python3
"""Join the per-sentence clips of each lesson or trick into one MP3 and write a manifest
{hash: [fileIndex, startSeconds, durationSeconds]} that build.py puts into the page."""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from make_audio import fnv
lang = sys.argv[1] if len(sys.argv) > 1 else 'en'
src = os.path.join('audio', lang); out = sys.argv[2] if len(sys.argv) > 2 else os.path.join('sprites', lang)
os.makedirs(out, exist_ok=True)
groups = {}
for x in json.load(open('texts.json', encoding='utf-8')):
    groups.setdefault(x['g'], []).append(fnv(x['t']))
files, clips = [], {}
# One MP3 per lesson; the speed tricks share two files and the topic introductions plus the home demo share one,
# so a language needs 102 files (the Claude page holds at most 512 files in all).
tricks = [g for g in groups if g.startswith('T:')]
def bucket(g):
    if g.startswith('L:'): return g.lower().replace(':', '-')
    if g.startswith('T:'): return 't-a' if tricks.index(g) < len(tricks) // 2 else 't-b'
    return 's-all'
buckets = {}
for g, hs in groups.items():
    if all(os.path.exists(os.path.join(src, h + '.mp3')) for h in hs):
        buckets.setdefault(bucket(g), []).extend(hs)
sr = 24000
for name, hs in buckets.items():
    parts = []; pos = 0.0
    for h in dict.fromkeys(hs):
        with tempfile.NamedTemporaryFile(suffix='.wav') as t:
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', os.path.join(src, h + '.mp3'), '-ac', '1', '-ar', str(sr), t.name], check=True)
            a, _ = sf.read(t.name, dtype='float32')
        clips[h] = [len(files), round(pos, 3), round(len(a) / sr, 3)]
        parts += [a, np.zeros(int(sr * 0.6), dtype='float32')]; pos += len(a) / sr + 0.6
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        sf.write(t.name, np.concatenate(parts), sr)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', t.name, '-ac', '1', '-ar', str(sr), '-b:a', '40k', '-write_xing', '0', os.path.join(out, name + '.mp3')], check=True)
    files.append(name)
json.dump({'files': files, 'clips': clips}, open(os.path.join(out, 'manifest.json'), 'w'))
print(len(files), 'files,', len(clips), 'clips ->', out)
