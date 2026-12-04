#!/usr/bin/env python3
"""Forced alignment: align.py audio.wav script.txt out.json  -> [{word,start,end}] seconds (10ms resolution).
Script words are used as-is (so captions match the script exactly), timestamps come from the audio.
Spoken overrides (placeholders like X/Y/Z) are in spoken.json next to script.txt: {"X":"x","Y":"why"}"""
import sys, os, re, json, wave, subprocess
from pocketsphinx import Decoder, get_model_path
wav, scr, out = sys.argv[1:4]
mp = get_model_path()
d = Decoder(hmm=os.path.join(mp,'en-us/en-us'), lm=os.path.join(mp,'en-us/en-us.lm.bin'),
            dict=os.path.join(mp,'en-us/cmudict-en-us.dict'), samprate=16000, loglevel='FATAL')
over = {}
p = os.path.join(os.path.dirname(scr),'spoken.json')
if os.path.exists(p): over = json.load(open(p))
text = open(scr).read()
disp = re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*", text.replace('(', ' ').replace(')', ' '))
disp = [w.rstrip('.-') for w in disp]
toks, owner = [], []
for i, w in enumerate(disp):
    s = over.get(w, w).lower().replace('’', "'")
    for t in s.split():
        toks.append(t); owner.append(i)
unk = [t for t in set(toks) if d.lookup_word(t) is None]
if unk: print('UNKNOWN WORDS (add to spoken.json):', unk); sys.exit(1)
import tempfile; tmp = os.path.join(tempfile.gettempdir(), '_al16.wav')
subprocess.run(['ffmpeg','-y','-v','error','-i',wav,'-ar','16000','-ac','1',tmp], check=True)
raw = wave.open(tmp).readframes(10**9)
def run_align(raw, tk):
    d.set_align_text(' '.join(tk))
    d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
    sg = d.seg()
    if sg is None: return None
    return [(s.word, s.start_frame, s.end_frame) for s in sg if s.word not in ('<s>','</s>','<sil>','[NOISE]','[SPEECH]')]
import numpy as np
def align_rec(raw, tk, off):
    r = run_align(raw, tk); print('chunk', len(tk), len(raw)/32000, None if r is None else len(r), flush=True)
    if r is not None and len(r) == len(tk): return [(w, a+off, b+off) for w, a, b in r]
    if len(tk) < 8: print('ALIGN FAIL small chunk'); sys.exit(3)
    a = np.frombuffer(raw, dtype=np.int16).astype(np.float32)
    n = len(a)//160  # 10ms frames
    e = np.array([np.abs(a[i*160:(i+1)*160]).mean() for i in range(n)])
    lo, hi = int(n*0.35), int(n*0.65)
    w = 20  # 200ms window
    best = min(range(lo, hi), key=lambda i: e[i:i+w].mean())
    cut = best + w//2
    # words before cut estimated by proportion of speech frames
    sp = np.cumsum(e > e.max()*0.05)
    frac = sp[cut]/max(sp[-1],1)
    k = max(4, min(len(tk)-4, int(round(len(tk)*frac))))
    L = align_rec(raw[:cut*320], tk[:k], off)
    R = align_rec(raw[cut*320:], tk[k:], off+cut)
    return L + R
segs = align_rec(raw, toks, 0)
segs = [s for s in segs]
if len(segs) != len(toks):
    print('MISMATCH', len(segs), len(toks)); print([s[0] for s in segs]); sys.exit(2)
words = {}
for (w, a, b), o in zip(segs, owner):
    st, en = a/100, (b+1)/100
    if o in words: words[o][2] = en
    else: words[o] = [disp[o], st, en]
res = [{'word': v[0], 'start': round(v[1],3), 'end': round(v[2],3)} for k, v in sorted(words.items())]
json.dump(res, open(out,'w'), indent=1)
print(f'{len(res)} words aligned, last end {res[-1]["end"]}s')
