"""Gera o mapa da Fábrica de Conteúdo para o Pixel Office (formato pixel-office-source@1).

Uso:
    python ferramentas/pixel-office-layout.py fabrica.source.json
    node <pixel-office>/tools/layout-tool.mjs compile fabrica.source.json ~/.pixel-office/layout.json

Só usa móveis embutidos no Pixel Office (não precisa do tileset pago).

Contrato de uids das cadeiras (usado pelo Pixel Office para a equipe fixa):
- `seat-<empresa>-<funcao>`: uma cadeira por estação (15 no total).
- `seat-maestro`: a mesa do maestro.
- `x-...`: qualquer outra cadeira (reunião, cozinha, 2º lugar de Edição/Social).

Planta:
- linhas 1-12: salas Masson, Novvi e Monetz (5 estações cada)
- linhas 13-18: lounge com a mesa do maestro e a sala de reunião
- linhas 19-28: cozinha (esquerda) e sala de descanso (direita)
"""
import json, sys

W, H = 40, 29
ROOM_W = 12
ROOMS = [(1, "M", "masson"), (14, "N", "novvi"), (27, "Z", "monetz")]
TOP, ROOM_BOTTOM, LOUNGE_BOTTOM, BOTTOM = 1, 12, 19, 28
KITCHEN = (1, 18)      # colunas da cozinha
REST = (20, 38)        # colunas da sala de descanso
DIVIDER = 19
KITCHEN_DOOR = (9, 10)
REST_DOOR = (28, 29)

grid = [["~"] * W for _ in range(H)]
for r in range(TOP, BOTTOM + 1):
    for c in range(W):
        grid[r][c] = "."  # lounge
for c in range(W):
    for r in (TOP, ROOM_BOTTOM, LOUNGE_BOTTOM, BOTTOM):
        grid[r][c] = "#"
for r in range(TOP, BOTTOM + 1):
    grid[r][0] = "#"; grid[r][W - 1] = "#"
# salas das empresas
for x0, g, _ in ROOMS:
    for r in range(TOP + 1, ROOM_BOTTOM):
        for c in range(x0, x0 + ROOM_W):
            grid[r][c] = g
    grid[ROOM_BOTTOM][x0 + 5] = g
    grid[ROOM_BOTTOM][x0 + 6] = g
for c in (13, 26):
    for r in range(TOP, ROOM_BOTTOM + 1):
        grid[r][c] = "#"
# tapete do maestro
for r in range(14, 19):
    for c in range(16, 24):
        grid[r][c] = "m"
# cozinha e sala de descanso
for r in range(LOUNGE_BOTTOM + 1, BOTTOM):
    for c in range(KITCHEN[0], KITCHEN[1] + 1):
        grid[r][c] = "k"
    for c in range(REST[0], REST[1] + 1):
        grid[r][c] = "r"
    grid[r][DIVIDER] = "#"
for c in KITCHEN_DOOR:
    grid[LOUNGE_BOTTOM][c] = "k"
for c in REST_DOOR:
    grid[LOUNGE_BOTTOM][c] = "r"

legend = {
    "~": {"tile": "VOID"},
    "#": {"tile": "WALL", "color": {"h": 214, "s": 30, "b": -100, "c": -55}},
    ".": {"tile": "FLOOR_2", "color": {"h": 28, "s": 50, "b": -50, "c": -37}},
    "M": {"tile": "FLOOR_1", "color": {"h": 48, "s": 75, "b": 5, "c": 0, "colorize": True}, "zone": "focus"},
    "N": {"tile": "FLOOR_6", "color": {"h": 30, "s": 30, "b": 30, "c": 0, "colorize": True}, "zone": "focus"},
    "Z": {"tile": "FLOOR_1", "color": {"h": 205, "s": 60, "b": -25, "c": 0, "colorize": True}, "zone": "focus"},
    "m": {"tile": "FLOOR_5", "color": {"h": 0, "s": 50, "b": -35, "c": 0, "colorize": True}, "zone": "focus"},
    "k": {"tile": "FLOOR_4", "color": {"h": 190, "s": 10, "b": 35, "c": 10, "colorize": True}},
    "r": {"tile": "FLOOR_3", "color": {"h": 340, "s": 35, "b": -10, "c": 0, "colorize": True}, "zone": "play"},
}

furniture = []
def add(t, c, r, uid=None):
    furniture.append({"type": t, "at": [c, r], "uid": uid or f"fab-{len(furniture) + 1:03d}"})

for x0, _, emp in ROOMS:
    # parede de cima: janelas, quadros, quadro de cortiça
    add("wall_window", x0 + 0, TOP - 1)
    add("wall_corkboard", x0 + 2, TOP)
    add("wall_art", x0 + 5, TOP)
    add("wall_sconce", x0 + 6, TOP)
    add("wall_shelf", x0 + 7, TOP)
    add("wall_window", x0 + 11, TOP - 1)
    # fileira de cima: Pesquisa, Roteiro, Revisão
    for dx, fn in ((1, "pesquisa"), (5, "roteiro"), (9, "revisao")):
        add("desk", x0 + dx, 3)
        add("pc", x0 + dx, 3)
        add("lamp", x0 + dx + 1, 3)
        add("chair", x0 + dx, 5, f"seat-{emp}-{fn}")
    # fileira de baixo: Edição e Social media
    for dx, fn in ((2, "edicao"), (7, "social")):
        add("desk", x0 + dx, 7)
        add("pc", x0 + dx, 7)
        add("pc", x0 + dx + 1, 7)
        add("chair", x0 + dx, 9, f"seat-{emp}-{fn}")
        add("chair", x0 + dx + 1, 9, f"x-{emp}-{fn}-2")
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
add("chair", 19, 17, "seat-maestro")
add("plant", 16, 14)
add("plant", 23, 14)
# sala de reunião (esquerda do lounge)
add("table_2x1", 4, 15)
add("table_2x1", 6, 15)
add("projector", 5, 15)
for i, c in enumerate((4, 5, 6, 7), 1):
    add("chair", c, 16, f"x-reuniao-{i}")
add("bookshelf", 1, 14)
add("plant", 12, 17)
add("plant", 26, 17)
add("plant", 37, 14)

# COZINHA (colunas 1-18, linhas 20-27)
R0 = LOUNGE_BOTTOM + 1
add("wall_shelf", 4, LOUNGE_BOTTOM)
add("wall_art", 7, LOUNGE_BOTTOM)
add("wall_cabinet", 12, LOUNGE_BOTTOM)
add("wall_shelf", 14, LOUNGE_BOTTOM)
add("wall_sconce", 17, LOUNGE_BOTTOM)
add("counter_2x1", 1, R0)
add("counter_2x1", 3, R0)
add("coffee_machine", 3, R0)
add("counter_2x1", 13, R0)
add("counter_2x1", 15, R0)
add("coffee_machine", 15, R0)
add("cooler", 18, R0)
add("table_2x1", 6, 24)
add("chair", 6, 25, "x-cozinha-1")
add("chair", 7, 25, "x-cozinha-2")
add("table_2x1", 11, 24)
add("chair", 11, 25, "x-cozinha-3")
add("chair", 12, 25, "x-cozinha-4")
add("plant", 1, 25)
add("plant", 17, 25)

# SALA DE DESCANSO (colunas 20-38, linhas 20-27)
add("wall_tv", 23, LOUNGE_BOTTOM)
add("wall_plant", 26, LOUNGE_BOTTOM)
add("wall_neon", 32, LOUNGE_BOTTOM)
add("wall_art", 36, LOUNGE_BOTTOM)
for c, r in ((21, 21), (24, 21), (32, 21), (35, 21), (22, 25), (26, 25), (31, 25), (35, 25)):
    add("break_couch", c, r)
add("bookshelf", 20, 23)
add("lamp", 38, 23)
add("plant", 38, 20)
add("plant", 29, 23)
add("plant", 38, 26)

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
print(len(furniture), "moveis")
