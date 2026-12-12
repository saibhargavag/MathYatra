# MathYatra

A math tutor website for Grades 1 to 12 covering US Common Core and CBSE.

## Run it
- Open `index.html` in a browser, or upload the whole folder (keep `audio/` beside `index.html`) to any static host such as GitHub Pages, Netlify or Cloudflare Pages.
- It needs an internet connection for the fonts and the 3D viewer.

## What is in this folder
- `index.html` : the whole site (built by `build.py` from the parts in `src/`).
- `audio/en/*.mp3` : recorded narration, one file per spoken step.
- `src/` : source parts (`shell.html`, `core.js`, `data.js`, `app.js`, `extra.js`, `lessons2.js`, `redesign.js`, `learn.js`, `lessons3.js`, `lessons4.js` to `lessons8.js`, `prep.js`, `strands.js`) and `build.py`.
- `tools/make_audio.py`, `tools/texts.json` : how the narration was recorded.
- `supabase-setup.sql` : database table for sign-in mode.

## Sign-in and saved progress (Supabase)
1. Create a Supabase project and run `supabase-setup.sql` in its SQL editor.
2. Turn on the Google provider under Authentication, and add your site address to the redirect URLs.
3. In `index.html` find `const CONFIG={supabaseUrl:'',supabaseAnonKey:'',lang:'en'};` and paste in the project URL and anon key.
Without these, students use the site as guests and progress stays in their browser.

## Narration voice
The clips are recorded with the open-source Kokoro model (voice `af_heart`). The page looks for
`audio/<lang>/<hash>.mp3`, where the hash is computed from the exact sentence. A sentence with no
recording (for example a speed trick with a child's own numbers) falls back to the device voice.

To re-record after changing any narration text:
```
pip install kokoro-onnx soundfile        # plus ffmpeg
# download kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx (Releases)
python3 tools/make_audio.py --lang en --voice af_heart --texts tools/texts.json --out audio
python3 src/build.py
```

## Voice languages
The "Voice" menu at the top changes only the teacher's spoken language; the words on screen stay in English.
Each language has its own folder, `audio/<lang>/`, and a lesson falls back to English until it is recorded.

To add or extend a language:
1. Put translations in `tools/tr_<lang>.json` as `{ "<hash>": "translated sentence" }`. The hash is the first
   column printed by `python3 tools/list_lines.py` for each English narration line.
2. Record: `python3 tools/make_lang.py <lang>`
   - Hindi (`hi`) uses Kokoro (voice `hf_alpha`).
   - Telugu (`te`), Tamil (`ta`) and the other AI4Bharat Indic-TTS languages (as, bn, gu, kn, ml, mr, or, pa and more)
     use the FastPitch models from github.com/AI4Bharat/Indic-TTS (Releases, about 1.5 GB per language) with
     `pip install "coqui-tts[codec]" torch`. Write numbers as words for these: the models do not read digits.
3. Join and index: `python3 tools/make_sprites.py <lang> audio/<lang>` then `python3 src/build.py`.

## Put it on GitHub Pages
1. Create a new public repository on github.com (for example `mathyatra`).
2. In Terminal:
```
cd ~/Projects/MathYatra
git init && git add index.html audio README.md supabase-setup.sql src .nojekyll
git commit -m "MathYatra"
git branch -M main
git remote add origin https://github.com/<your-username>/mathyatra.git
git push -u origin main
```
3. On GitHub open the repository, go to Settings, then Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/mathyatra/`.
Leave `tools/` (the 350 MB voice model) out of the repository; GitHub rejects files over 100 MB.
