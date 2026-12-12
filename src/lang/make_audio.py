#!/usr/bin/env python3
"""Record MathYatra narration as MP3 files, one per sentence group.

Usage:  python3 make_audio.py --lang en --voice af_heart --texts texts.json --out audio
Needs:  pip install kokoro-onnx soundfile   plus ffmpeg, and the two Kokoro model files
        (kokoro-v1.0.onnx, voices-v1.0.bin) from github.com/thewh1teagle/kokoro-onnx releases.

texts.json is a list of {"g": group, "t": spoken text}. Each clip is saved as
<out>/<lang>/<hash>.mp3 where hash is the 32-bit FNV-1a of the text, the same hash the
web page computes, so the page finds a clip for any sentence that has one.
Kokoro speaks English (voices af_*, am_*, bf_*, bm_*) and Hindi (hf_alpha, hf_beta,
hm_omega, hm_psi). For other Indian languages, swap synth() for another engine
(for example AI4Bharat Indic Parler-TTS or IndicF5) and keep everything else.
"""
import argparse, json, os, re, subprocess, sys, time
import soundfile as sf

def fnv(text):
    h = 0x811c9dc5
    for ch in text:
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xffffffff
    return '%08x' % h

SPOKEN = {'×': ' times ', '÷': ' divided by ', '=': ' equals ', '−': ' minus ', '+': ' plus ',
          '%': ' percent', '°': ' degrees', '²': ' squared', '³': ' cubed', '√': ' the square root of '}
def spoken(text):
    for k, v in SPOKEN.items():
        text = text.replace(k, v)
    return re.sub(r'\s+', ' ', text).strip()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lang', default='en'); ap.add_argument('--voice', default='af_heart')
    ap.add_argument('--texts', default='texts.json'); ap.add_argument('--out', default='audio')
    ap.add_argument('--speed', type=float, default=0.95); ap.add_argument('--only', default='')
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
    klang = {'en': 'en-us', 'hi': 'hi'}.get(a.lang, a.lang)
    def synth(text):
        return k.create(spoken(text), voice=a.voice, speed=a.speed, lang=klang)
    items = [x for x in json.load(open(a.texts, encoding='utf-8')) if x['g'].startswith(a.only)]
    out = os.path.join(a.out, a.lang); os.makedirs(out, exist_ok=True)
    done = 0; t0 = time.time()
    for n, x in enumerate(items):
        mp3 = os.path.join(out, fnv(x['t']) + '.mp3')
        if os.path.exists(mp3) and os.path.getsize(mp3) > 2000:
            continue
        samples, sr = synth(x['t'])
        wav = mp3[:-4] + '.wav'; sf.write(wav, samples, sr)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000', '-b:a', '40k', mp3], check=True)
        os.remove(wav); done += 1
        if done % 10 == 0:
            print(f'{n+1}/{len(items)} clips, {time.time()-t0:.0f}s', flush=True)
    print(f'finished: {done} new clips in {out}', flush=True)

if __name__ == '__main__':
    main()
