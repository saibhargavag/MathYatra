#!/usr/bin/env python3
"""Record translated narration:  python3 make_lang.py <lang> [voice]
Reads tr_<lang>.json  {hash of the English line: translated sentence}  and writes audio/<lang>/<hash>.mp3.
Hindi uses Kokoro. Telugu, Tamil and the other AI4Bharat Indic-TTS languages use the FastPitch models from
github.com/AI4Bharat/Indic-TTS (Releases), unzipped into INDIC_DIR/<lang>/, with:  pip install "coqui-tts[codec]" torch
Write numbers as words in those languages: the FastPitch models do not read digits."""
import sys, json, os, re, subprocess, time
import soundfile as sf
lang = sys.argv[1]; INDIC_DIR = os.environ.get('INDIC_DIR', '/home/claude/indic')
tr = json.load(open(f'tr_{lang}.json', encoding='utf-8')); out = os.path.join('audio', lang); os.makedirs(out, exist_ok=True)
if lang in ('hi', 'en'):
    from kokoro_onnx import Kokoro
    k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin'); voice = sys.argv[2] if len(sys.argv) > 2 else 'hf_alpha'
    synth = lambda t: k.create(t, voice=voice, speed=0.95, lang='hi' if lang == 'hi' else 'en-us')
else:
    from TTS.utils.synthesizer import Synthesizer
    base = os.path.join(INDIC_DIR, lang, 'fastpitch'); cfg = os.path.join(base, 'config.json'); c = open(cfg).read()
    c = re.sub(r'"[^"]*speakers\.pth"', '"' + os.path.join(base, 'speakers.pth') + '"', c); open(cfg, 'w').write(c)
    s = Synthesizer(tts_checkpoint=os.path.join(base, 'best_model.pth'), tts_config_path=cfg, tts_speakers_file=os.path.join(base, 'speakers.pth'),
                    vocoder_checkpoint=os.path.join(INDIC_DIR, lang, 'hifigan', 'best_model.pth'), vocoder_config=os.path.join(INDIC_DIR, lang, 'hifigan', 'config.json'), use_cuda=False)
    voice = sys.argv[2] if len(sys.argv) > 2 else 'female'
    s.tts_model.length_scale = 1.06   # a little slower than the model's default
    def synth(t):                     # one sentence at a time, with a short breath between sentences
        out = []
        for part in [p.strip() for p in re.split(r'(?<=[.!?])\s+', t) if p.strip()]:
            out += list(s.tts(part, speaker_name=voice, split_sentences=False)) + [0.0] * int(s.output_sample_rate * 0.32)
        return out, s.output_sample_rate
t0 = time.time(); n = 0
for h, text in tr.items():
    mp3 = os.path.join(out, h + '.mp3')
    if os.path.exists(mp3) and os.path.getsize(mp3) > 2000: continue
    samples, sr = synth(text); wav = mp3[:-4] + '.wav'; sf.write(wav, samples, sr)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000', '-b:a', '40k', mp3], check=True); os.remove(wav); n += 1
print(f'{lang}: {n} new clips in {time.time()-t0:.0f}s', flush=True)
