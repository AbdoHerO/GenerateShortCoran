"""The hacker's room at night: desk with three screens in front of a window, unmade bed, shelves (film: the dark web confession)."""
import numpy as np

EXPOSURE = 4.0
FLOOR = 0.0
SHOTS = {                                             # camera, target, vertical fov of the final frame, overscan
    "wide": ((1.75, -1.75, 1.55), (-0.45, 1.55, 0.95), 42, 1.28),
    "desk": ((-1.55, 0.35, 1.28), (0.15, 1.75, 0.98), 36, 1.25),
    "screens": ((0.05, -0.35, 1.45), (0.0, 2.2, 1.05), 40, 1.25),
    "mid": ((0.13, 0.90, 1.33), (-0.01, 2.12, 1.13), 44, 1.25),        # the middle screen fills the frame: its words are read
    "front": ((0.62, 2.12, 1.40), (-0.16, 0.75, 1.10), 40, 1.25),      # his face, lit by the screens; the room behind him
    "hands": ((-0.62, 1.12, 1.22), (0.12, 1.78, 0.80), 40, 1.25),      # the keyboard, close
}
PROBES = [(x, y) for x in (-1.4, -0.4, 0.6, 1.6) for y in (-1.4, -0.2, 1.0, 1.6)]


def screen(s, x, y, z, w, h, yaw, group, col, power, name):
    """A monitor: dark frame, foot, shining face (its picture is drawn by the film), light into the room."""
    a = np.radians(yaw); ex, ey = np.array([np.cos(a), np.sin(a), 0]), np.array([np.sin(a), -np.cos(a), 0]); c = np.array([x, y, z]); bl = s.plain("bezel", "#0c0d10", .35)
    def quad(dx0, dx1, dz0, dz1, off):
        return [c + ex * u + ey * off + np.array([0, 0, v]) for u, v in ((dx0, dz0), (dx1, dz0), (dx1, dz1), (dx0, dz1))]
    f, b = quad(-w / 2 - .012, w / 2 + .012, -h / 2 - .012, h / 2 + .012, 0), quad(-w / 2 - .012, w / 2 + .012, -h / 2 - .012, h / 2 + .012, -.03)
    s.mesh("monitor", f + b, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], bl, "desk")
    o = s.mesh("face", quad(-w / 2, w / 2, -h / 2, h / 2, .002), [(0, 1, 2, 3)], None, "desk"); o.data.materials.append(s.plain("off", "#000000")); s.glow(o, group, col, power); o.visible_camera = False; s.screens[name] = [list(map(float, q)) for q in quad(-w / 2, w / 2, -h / 2, h / 2, .004)]
    s.box(x - .03, y - .0, z - h / 2 - .14, x + .03, y + .05, z - h / 2, bl, "desk"); s.box(x - .11, y - .08, .79, x + .11, y + .10, .802, bl, "desk")


def build(s):
    s.room(-2.3, -2.4, 2.3, 2.5, 2.6, wall="painted_plaster_wall", floor="laminate_floor_02", wall_tint="#8d97a3", floor_tint="#8a7663", holes={"n": [(2.55, 3.85, 0.95, 2.2)]})
    fr = s.plain("frame", "#cfc9bd", .5)                       # window in the north wall: x = -2.3 + 2.55 .. 3.85
    for a, b, c, d in ((.25, 1.55, .93, .97), (.25, 1.55, 2.18, 2.22), (.23, .28, .95, 2.2), (1.52, 1.57, .95, 2.2), (.88, .92, .95, 2.2)):
        s.box(a, 2.5, c, b, 2.58, d, fr)
    s.box(.24, 2.55, .95, 1.56, 2.555, 2.2, s.glass()); s.box(.15, 2.36, .90, 1.65, 2.5, .93, fr)
    for i in range(9):                                         # blind half down, slats
        s.box(.27, 2.44, 2.17 - i * .055, 1.53, 2.485, 2.172 - i * .055, s.plain("slat", "#b9b2a4", .6), name="slat")
    s.put("metal_office_desk", 0, 1.98, 0, rz=0, layer="desk")
    screen(s, -.02, 2.12, 1.17, .60, .34, 0, "screen", "#9cc4ff", 6, "mid"); screen(s, -.62, 1.98, 1.14, .50, .30, 28, "screen", "#8fb8ff", 5, "left"); screen(s, .58, 1.98, 1.14, .50, .30, -28, "screen", "#a6ccff", 5, "right")
    s.box(-.24, 1.66, .792, .20, 1.80, .812, s.plain("keys", "#16181c", .4), "desk", bevel=.004); s.box(.27, 1.68, .792, .33, 1.78, .818, s.plain("keys", "#16181c", .4), "desk", bevel=.01)
    s.put("desk_lamp_arm_01", -.86, 2.1, .79, rz=-40, layer="desk"); s.put("office_notepads", .62, 1.72, .79, rz=20, layer="desk", s=1.0); s.put("vintage_electric_kettle", 1.5, 2.2, 0, rz=30)
    s.put("steel_frame_shelves_01", -2.0, .7, 0, rz=90, h=1.9); s.put("cardboard_box_01", -1.95, -.4, 0, rz=12); s.put("cardboard_box_01", -1.9, -.1, 0, rz=80, s=.8)
    s.put("old_bed_frame", 1.75, -.6, 0, rz=0); s.box(1.33, -1.55, .42, 2.17, .33, .60, s.pbr("cotton_jersey", .8, "#c9c4ba"), bevel=.05); s.pillow(1.75, .12, .60, .62, .40, rz=6, mat=s.pbr("cotton_jersey", .8, "#d8d4ca", key="pw"))
    s.cloth(1.33, -1.6, 2.2, -.3, .64, s.pbr("cotton_jersey", .7, "#4a5a72", key="bl"), drop=.24, wave=.09, seed=3)
    s.put("wall_clock", -2.28, -.9, 1.8, rz=90)
    s.world("#0a1322", .35, group="moon")
    s.lamp("moon", (1.9, 5.2, 4.2), 420, "#8fb2ff", size=.35, kind="SPOT", to=(.6, .4, .3), angle=34)
    s.lamp("street", (3.2, 5.5, 2.6), 260, "#ff9d4a", size=.2, kind="SPOT", to=(-.6, 1.0, 1.9), angle=34)
    s.lamp("lamp", (-.72, 1.92, 1.16), 9, "#ffb36a", size=.05)
    s.lamp("screen", (-.02, 1.95, 1.12), 5, "#9cc4ff", size=(.9, .32), kind="AREA", to=(-.02, .5, 1.05))
