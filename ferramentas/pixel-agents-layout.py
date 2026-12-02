import json, sys, time

C, R = 43, 23
VOID, WALL = 255, 0
tiles = [VOID] * (C * R)
colors = [None] * (C * R)
area_tiles = [None] * (C * R)

def idx(c, r): return r * C + c
def floor(c, r, t, col):
    tiles[idx(c, r)] = t; colors[idx(c, r)] = col
def wall(c, r):
    tiles[idx(c, r)] = WALL; colors[idx(c, r)] = None; area_tiles[idx(c, r)] = None
def area(label, c0, c1, r0, r1):
    for r in range(r0, r1 + 1):
        for c in range(c0, c1 + 1):
            if tiles[idx(c, r)] not in (VOID, WALL):
                area_tiles[idx(c, r)] = label

MASSON = {"h": 48, "s": 70, "b": 5, "c": 0, "colorize": True}
NOVVI = {"h": 30, "s": 30, "b": 25, "c": 0, "colorize": True}
MONETZ = {"h": 205, "s": 55, "b": -25, "c": 0, "colorize": True}
LOUNGE = {"h": 25, "s": 48, "b": -43, "c": -88}
MAESTRO = {"h": 0, "s": 45, "b": -30, "c": 0, "colorize": True}

offices = [(1, "Masson", MASSON, 1), (15, "Novvi", NOVVI, 2), (29, "Monetz", MONETZ, 3)]

for r in range(2, 22):
    for c in range(1, 42):
        floor(c, r, 7, LOUNGE)
for x0, name, col, ft in offices:
    for r in range(2, 14):
        for c in range(x0, x0 + 13):
            floor(c, r, ft, col)
# tapete do maestro
for r in range(15, 21):
    for c in range(18, 25):
        floor(c, r, 9, MAESTRO)

for c in range(C):
    wall(c, 1); wall(c, 22)
for r in range(1, 23):
    wall(0, r); wall(42, r)
for r in range(2, 15):
    wall(14, r); wall(28, r)
doors = set()
for x0, *_ in offices:
    doors |= {x0 + 6, x0 + 7}
for c in range(1, 42):
    if c not in doors:
        wall(c, 14)

furn = []
n = [0]
def add(t, c, r):
    n[0] += 1
    furn.append({"uid": f"f-fab-{n[0]:03d}", "type": t, "col": c, "row": r})

for x0, name, col, ft in offices:
    # parede de cima
    add("DOUBLE_BOOKSHELF", x0 + 0, 0)
    add("CLOCK", x0 + 3, 0)
    add("WHITEBOARD", x0 + 4, 0)
    add("LARGE_PAINTING", x0 + 7, 0)
    add("SMALL_PAINTING" if name != "Novvi" else "SMALL_PAINTING_2", x0 + 9, 0)
    add("HANGING_PLANT", x0 + 10, 0)
    add("DOUBLE_BOOKSHELF", x0 + 11, 0)
    # fileira de cima: Pesquisa, Roteiro, Revisão (mesa com 2 monitores + banco)
    for dx in (0, 4, 8):
        add("DESK_FRONT", x0 + dx, 3)
        add("PC_FRONT_OFF", x0 + dx, 3)
        add("PC_FRONT_OFF", x0 + dx + 2, 3)
        add("CUSHIONED_BENCH", x0 + dx + 1, 5)
    add("LARGE_PLANT", x0 + 11, 3)
    # Edição: mesa grande com 4 lugares
    add("TABLE_FRONT", x0 + 2, 8)
    for rr in (8, 10):
        add("WOODEN_CHAIR_SIDE", x0 + 1, rr)
        add("WOODEN_CHAIR_SIDE:left", x0 + 5, rr)
        add("PC_SIDE", x0 + 2, rr)
        add("PC_SIDE:left", x0 + 4, rr)
    # Social media
    add("DESK_FRONT", x0 + 7, 8)
    add("PC_FRONT_OFF", x0 + 8, 8)
    add("CUSHIONED_BENCH", x0 + 8, 10)
    add("SMALL_TABLE_FRONT", x0 + 11, 8)
    add("COFFEE", x0 + 11, 9)
    add("BIN", x0 + 12, 11)
    add("PLANT" if name != "Novvi" else "PLANT_2", x0, 11)
    # áreas por função
    area(f"{name} · Pesquisa", x0, x0 + 3, 2, 6)
    area(f"{name} · Roteiro", x0 + 4, x0 + 7, 2, 6)
    area(f"{name} · Revisão", x0 + 8, x0 + 12, 2, 6)
    area(f"{name} · Edição", x0, x0 + 6, 7, 13)
    area(f"{name} · Social media", x0 + 7, x0 + 12, 7, 13)

# lounge: sala de reunião
add("TABLE_FRONT", 4, 16)
for rr in (16, 18):
    add("WOODEN_CHAIR_SIDE", 3, rr)
    add("WOODEN_CHAIR_SIDE:left", 7, rr)
add("COFFEE", 5, 17)
add("PLANT_2", 11, 17)
add("CACTUS", 1, 19)
# estação do maestro
add("DESK_FRONT", 20, 16)
add("PC_FRONT_OFF", 20, 16)
add("PC_FRONT_OFF", 22, 16)
add("CUSHIONED_BENCH", 21, 18)
add("POT", 18, 19)
add("POT", 24, 19)
area("Maestro", 18, 24, 15, 20)
add("PLANT_2", 26, 17)
# sofás
add("COFFEE_TABLE", 31, 17)
add("SOFA_FRONT", 31, 16)
add("SOFA_BACK", 31, 19)
add("SOFA_SIDE", 30, 17)
add("SOFA_SIDE:left", 33, 17)
add("COFFEE", 31, 18)
# copa
add("SMALL_TABLE_FRONT", 36, 17)
add("COFFEE", 36, 18)
add("WOODEN_BENCH", 36, 19)
add("WOODEN_BENCH", 37, 19)
add("LARGE_PLANT", 39, 17)

palette = {"Masson": "#F2C200", "Novvi": "#C9A27E", "Monetz": "#1E6A96"}
roles = ["Pesquisa", "Roteiro", "Revisão", "Edição", "Social media"]
areas = [{"label": f"{e} · {r}", "color": palette[e]} for e in palette for r in roles]
areas.append({"label": "Maestro", "color": "#C0392B"})

layout = {
    "version": 1, "cols": C, "rows": R,
    "layoutRevision": int(time.time()),
    "tiles": tiles, "tileColors": colors, "furniture": furn,
    "pets": [{"id": "pet-claudio", "petType": "claudio"}, {"id": "pet-gitcat", "petType": "gitcat"}],
    "areas": areas, "areaTiles": area_tiles,
}
json.dump(layout, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False)
print(len(furn), "moveis,", len(areas), "areas")
