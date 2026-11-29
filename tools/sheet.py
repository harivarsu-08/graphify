import sys, glob, os
from PIL import Image, ImageDraw
d, out, cols = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 5
fs = sorted(glob.glob(os.path.join(d, "*.png")))
if len(sys.argv) > 4: want = set(sys.argv[4].split(",")); fs = [f for f in fs if os.path.basename(f)[1:-4].lstrip("0") in want or os.path.basename(f)[1:-4] in want]
ims = [Image.open(f) for f in fs]; w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cols * w, rows * h), "black")
for i, (im, f) in enumerate(zip(ims, fs)):
    S.paste(im, ((i % cols) * w, (i // cols) * h)); ImageDraw.Draw(S).text(((i % cols) * w + 6, (i // cols) * h + 6), os.path.basename(f)[1:-4], fill="yellow")
S.save(out); print(S.size)
