import os
from PIL import Image
SPRITES = os.path.join(os.path.dirname(__file__), "..", "public", "sprites", "raw")
for name in ("clipper", "scout", "analyst", "writer"):
    img = Image.open(os.path.join(SPRITES, name + ".png")).convert("RGBA")
    w, h = img.size
    px = img.load()
    corners = {
        "TL": px[2, 2], "TR": px[w-3, 2], "BL": px[2, h-3], "BR": px[w-3, h-3],
        "Tmid": px[w//2, 2], "Lmid": px[2, h//2],
    }
    # count fully transparent pixels
    trans = sum(1 for y in range(0, h, 7) for x in range(0, w, 7) if px[x, y][3] < 10)
    sampled = len(range(0, h, 7)) * len(range(0, w, 7))
    print(name, "size", img.size, "alpha<10:", f"{100*trans//sampled}%")
    for k, v in corners.items():
        print("   ", k, v)
