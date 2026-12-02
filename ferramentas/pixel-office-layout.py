"""Gera o mapa da Fábrica de Conteúdo para o Pixel Office (formato pixel-office-source@1).

Uso:
    python ferramentas/pixel-office-layout.py fabrica.source.json
    node <pixel-office>/tools/layout-tool.mjs compile fabrica.source.json ~/.pixel-office/layout.json

Só usa móveis embutidos no Pixel Office (não precisa do tileset pago).
"""
import json, sys

# 3 salas de 12 colunas lado a lado + lounge embaixo
W, H = 40, 21
ROOM_W = 12
ROOMS = [(1, "M", "Masson"), (14, "N", "Novvi"), (27, "Z", "Monetz")]
TOP, ROOM_BOTTOM, LOUNGE_TOP, BOTTOM = 1, 12, 13, 20

grid = [["~"] * W for _ in range(H)]
for r in range(TOP, BOTTOM + 1):
    for c in range(W):
        grid[r][c] = "."  # lounge
for c in range(W):
    grid[TOP][c] = "#"; grid[BOTTOM][c] = "#"; grid[ROOM_BOTTOM][c] = "#"
for r in range(TOP, BOTTOM + 1):
    grid[r][0] = "#"; grid[r][W - 1] = "#"
for x0, g, _ in ROOMS:
    for r in range(TOP + 1, ROOM_BOTTOM):
        for c in range(x0, x0 + ROOM_W):
            grid[r][c] = g
    # portas abertas para o lounge
    grid[ROOM_BOTTOM][x0 + 5] = g
    grid[ROOM_BOTTOM][x0 + 6] = g
for c in (13, 26):
    for r in range(TOP, ROOM_BOTTOM + 1):
        grid[r][c] = "#"
# tapete do maestro
for r in range(14, 19):
    for c in range(16, 24):
        grid[r][c] = "m"

legend = {
    "~": {"tile": "VOID"},
    "#": {"tile": "WALL", "color": {"h": 214, "s": 30, "b": -100, "c": -55}},
    ".": {"tile": "FLOOR_2", "color": {"h": 28, "s": 50, "b": -50, "c": -37}},
    "M": {"tile": "FLOOR_1", "color": {"h": 48, "s": 75, "b": 5, "c": 0, "colorize": True}, "zone": "focus"},
    "N": {"tile": "FLOOR_6", "color": {"h": 30, "s": 30, "b": 30, "c": 0, "colorize": True}, "zone": "focus"},
    "Z": {"tile": "FLOOR_1", "color": {"h": 205, "s": 60, "b": -25, "c": 0, "colorize": True}, "zone": "focus"},
    "m": {"tile": "FLOOR_5", "color": {"h": 0, "s": 50, "b": -35, "c": 0, "colorize": True}, "zone": "focus"},
}

furniture = []
def add(t, c, r):
    furniture.append({"type": t, "at": [c, r], "uid": f"fab-{len(furniture) + 1:03d}"})

for x0, _, nome in ROOMS:
    # parede de cima: janelas, quadros, quadro de cortiça
    add("wall_window", x0 + 0, TOP - 1)
    add("wall_corkboard", x0 + 2, TOP)
    add("wall_art", x0 + 5, TOP)
    add("wall_sconce", x0 + 6, TOP)
    add("wall_shelf", x0 + 7, TOP)
    add("wall_window", x0 + 11, TOP - 1)
    # fileira de cima: Pesquisa, Roteiro, Revisão
    for dx in (1, 5, 9):
        add("desk", x0 + dx, 3)
        add("pc", x0 + dx, 3)
        add("lamp", x0 + dx + 1, 3)
        add("chair", x0 + dx, 5)
    # fileira de baixo: Edição e Social media
    for dx in (2, 7):
        add("desk", x0 + dx, 7)
        add("pc", x0 + dx, 7)
        add("pc", x0 + dx + 1, 7)
        add("chair", x0 + dx, 9)
        add("chair", x0 + dx + 1, 9)
    add("whiteboard", x0 + 10, 10)
    add("bookshelf", x0 + 0, 7)
    add("plant", x0 + 11, 7)
    add("plant", x0 + 0, 10)

# lounge: decoração na parede de cima do lounge
for x0, _, _ in ROOMS:
    add("wall_art", x0 + 1, ROOM_BOTTOM)
    add("wall_plant", x0 + 3, ROOM_BOTTOM)
    add("wall_tv", x0 + 8, ROOM_BOTTOM)
# mesa do maestro
add("desk", 19, 15)
add("pc", 19, 15)
add("pc", 20, 15)
add("chair", 19, 17)
add("plant", 16, 14)
add("plant", 23, 14)
# sala de reunião (esquerda)
add("table_2x1", 4, 15)
add("table_2x1", 6, 15)
add("projector", 5, 15)
for c in (4, 5, 6, 7):
    add("chair", c, 16)
add("bookshelf", 1, 14)
add("plant", 11, 17)
# copa (direita)
add("counter_2x1", 30, 14)
add("coffee_machine", 30, 14)
add("cooler", 33, 14)
add("break_couch", 29, 17)
add("break_couch", 32, 17)
add("plant", 37, 14)
add("plant", 26, 17)

src = {
    "format": "pixel-office-source@1",
    "size": {"cols": W, "rows": H},
    "legend": legend,
    "map": ["".join(row) for row in grid],
    "furniture": furniture,
    "pets": [],
    "version": 1,
}
json.dump(src, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("\n".join(src["map"]))
print(len(furniture), "móveis")
