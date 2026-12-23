"""Yunus, Part 1: the laden ship of storm3d.py at the shore at sunset (37:140; Al-Muyassar: he boarded a ship full of riders and goods).
The same ship: brown linen, ochre band, the goods lashed on deck; the sail still hanging in folds. A plain sandy shore, a boarding plank, some goods on the
sand; no harbour, no town, no person, no figure. The sea is LIVE (ocean3d.js). Only the light of a low sun from the left; its place is never in a picture.
Layers: back (the shore), ship, near (the starboard side with its rail: draw it again in over(), in front of who stands on deck), board (the boarding plank).
World: the ship at (0, 0), bow to +x, starboard = -y; the water ends at y < shore(x). deck(lx, ly) = a place on deck.
"""
import math
import sys

import bpy
import numpy as np

import bare3d
import coast_more
import lib3d
import ship3d
import storm3d
from lib3d import fbm, mesh_grid, srgb
from storm3d import S, Z0, deck

lib3d.SAMPLES = 24
SEA = False
GRID = (-40, -58)
BOARD = ((-2.6, -10.6), (-2.1, -3.22))                                         # the boarding plank: its foot on the sand, its head on the rail
SHOTS = {"b1": ((4.2, -20.6, 2.35), (-1.7, -3.0, 2.45), 54, (1.26, 1.12))}
MARKS = {"b1": [(11.5, 3.0), (11.8, -2.0)]}
SUN = dict(hdr="qwantani_sunset_puresky", seen=.55, fill=.42, sun=6.5, sun_col=(1.0, .52, .24), sun_dir=(.88, .40, -.17), exposure=-.05, look="AgX - Medium High Contrast")
GLOW = [(0, (1.30, .92, .66)), (.10, (1.24, .94, .72)), (.30, (1.02, .96, .92)), (1, (.80, .92, 1.05))]


def shore(x):
    x = np.asarray(x, float); return -9.3 + 1.0 * np.sin(x / 9.0 + .6) + .45 * np.sin(x / 3.7 + 1.9)


def ground(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); d = shore(x) - y; h = np.where(d > 0, 1.25 * np.tanh(d / 8.0), np.maximum(.42 * d, -5.0)); land = np.clip((d - 2) / 8, 0, 1)
    return h + land * (.8 * (fbm(x * .07 + 4, y * .09 + 21, 3) - .45) + .22 * (fbm(x * .4, y * .4 + 7, 3) - .5))


def light(s, turn):
    s.light(**SUN, turn=turn); bpy.data.objects["sun"].data.angle = math.radians(3); coast_more.sky_colours(s, GLOW)


def build(s):
    storm3d.v._M.clear(); sand = bare3d.sand_mat((2.0, 1.55, 1.12), ((.52, .36, .22), (.80, .60, .40)))
    X, Y = np.meshgrid(np.concatenate([np.linspace(-90, -22, 60)[:-1], np.linspace(-22, 22, 620), np.linspace(22, 90, 60)[1:]]), np.concatenate([np.linspace(-46, -26, 50)[:-1], np.linspace(-26, 3, 420)]), indexing="ij"); Z = ground(X, Y)
    g = mesh_grid("ground", X, Y, Z, {"wet": np.clip((.24 + .08 * (fbm(X * .5, Y * .5, 3) - .5) - Z) / .14, 0, 1)}); g.data.materials.append(sand); s.add(g, "back")
    ship3d.ship(s, 0, 0, 0, sail="slack", layer="ship", near="near", scale=S, z=Z0, brace=60, band="#a8622c", cloth=(.80, .73, .66), rope=.014); storm3d.cargo(s, "ship")
    wd = ship3d.wood("board_wood", (1.35, 1.2, 1.0), .7, 1.12); (x0, y0), (x1, y1) = BOARD; z0 = float(ground(x0, y0)) + .05; z1 = float(Z0 + S * ship3d.zs(0.0)) + .10; m = ship3d.Mesh(); a = np.array([x0, y0, z0]); b = np.array([x1, y1 + .25, z1]); u = (b - a) / np.linalg.norm(b - a); side = np.cross(u, (0, 0, 1.0)); side /= np.linalg.norm(side)
    for k in (-1, 0, 1):
        ship3d.beam(m, [a + side * .30 * k, (a + b) / 2 + side * .30 * k + (0, 0, -.06), b + side * .30 * k], tuple(side), tuple(np.cross(side, u)), .285, .06)
    for t in np.linspace(.08, .94, 12):
        c = a + (b - a) * t + (0, 0, .05 - .06 * math.sin(math.pi * t)); ship3d.beam(m, [c - side * .44, c + side * .44], tuple(u), (0, 0, 1), .07, .045)
    s.add(m.object("boarding", wd, storm3d.Matrix.Identity(4)), "board")
    rope = ship3d.plain("shore_rope", srgb("#7a5f3c")); m1, m2 = storm3d.cloth_mat("sh1", (1.15, .95, .70)), storm3d.cloth_mat("sh2", (.95, .55, .36)); i = 40
    for x, y, rz, l, w, h, mt, up in ((-5.3, -11.9, 12, 1.0, .62, .56, m1, 0), (-5.15, -11.8, 6, .9, .58, .46, m2, .55), (-6.4, -12.5, 48, .95, .6, .52, m2, 0), (6.9, -12.2, -20, 1.0, .62, .56, m1, 0)):      # the last goods, still on the sand
        for o in storm3d.bale(i, l, w, h, mt, rope):
            o.matrix_world = storm3d.Matrix.Translation((x, y, float(ground(x, y)) - .03 + up)) @ storm3d.Matrix.Rotation(math.radians(rz), 4, "Z"); s.add(o, "back")
        i += 1
    for k, (x, y, h) in enumerate(((7.9, -12.7, .80), (8.4, -12.3, .68))):
        storm3d.v.jar(s, x, y, h, 60 + k, "back", (.04, .02), float(ground(x, y)) - .04)
    if "look" in sys.argv[:3]:
        bare3d.water(s); s.layers["back"][-1].location.y = 60
    light(s, 80)
