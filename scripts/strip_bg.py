"""Strip the baked-in transparency-checkerboard the image model painted as the
'background'. We flood-fill inward from the borders, clearing any pixel that is
light + low-saturation (the gray/white checker) until we hit the robot's dark
outline. Saturated/colored pixels and anything enclosed by the outline survive.
Originals are backed up to public/sprites/raw/.
"""
import os
from collections import deque
from PIL import Image

SPRITES = os.path.join(os.path.dirname(__file__), "..", "public", "sprites")
RAW = os.path.join(SPRITES, "raw")
os.makedirs(RAW, exist_ok=True)

# The checkerboard is neutral gray at any brightness (R~=G~=B). The robots are
# saturated. So 'background' = near-neutral, regardless of how light/dark it is.
def is_bg(px):
    r, g, b = px[0], px[1], px[2]
    return (max(r, g, b) - min(r, g, b)) < 28

def strip(path):
    img = Image.open(path).convert("RGBA")
    w, h = img.size
    px = img.load()
    seen = [[False] * w for _ in range(h)]
    q = deque()

    def push(x, y):
        if 0 <= x < w and 0 <= y < h and not seen[y][x]:
            seen[y][x] = True
            if is_bg(px[x, y]):
                q.append((x, y))

    for x in range(w):
        push(x, 0); push(x, h - 1)
    for y in range(h):
        push(0, y); push(w - 1, y)

    cleared = 0
    while q:
        x, y = q.popleft()
        r, g, b, a = px[x, y]
        px[x, y] = (r, g, b, 0)
        cleared += 1
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx]:
                seen[ny][nx] = True
                if is_bg(px[nx, ny]):
                    q.append((nx, ny))
    return img, cleared, w * h

for name in ("clipper", "scout", "analyst", "writer"):
    src = os.path.join(RAW, name + ".png")   # always re-run from pristine backup
    out, cleared, total = strip(src)
    out.save(os.path.join(SPRITES, name + ".png"))
    print(f"{name}: cleared {cleared}/{total} px ({100*cleared//total}%) -> transparent")
