import os
from PIL import Image
SP = os.path.join(os.path.dirname(__file__), "..", "public", "sprites")
names = ("clipper", "scout", "analyst", "writer")
cell = 280
sheet = Image.new("RGBA", (cell * 4, cell), (12, 18, 14, 255))
# faint grid like the room floor
for x in range(0, cell * 4, 18):
    for y in range(0, cell, 18):
        sheet.putpixel((x, y), (40, 60, 48, 255))
for i, n in enumerate(names):
    im = Image.open(os.path.join(SP, n + ".png")).convert("RGBA")
    im.thumbnail((cell - 30, cell - 30))
    x = i * cell + (cell - im.width) // 2
    y = (cell - im.height) // 2
    sheet.alpha_composite(im, (x, y))
out = os.path.join(SP, "_preview_sheet.png")
sheet.convert("RGB").save(out)
print("wrote", out)
