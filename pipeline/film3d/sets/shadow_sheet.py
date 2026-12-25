"""A big sheet of linen on a rope in a dark room, lit from behind: whoever stands in front of it is only a black shape (shadow play, for the moments that are told and not shown). Film k06 and any other.
Light groups: sheet (warm lamp behind it), cold (moonlight behind it), red (fire behind it), low (a second lamp near the floor on the left: a candle that comes nearer). People stand between y = -.5 and y = -1.6, x -2.2 .. 2.2; nearer to the camera = bigger."""
from kit_k06 import *

EXPOSURE, FLOOR = 1.7, 0.0
SHOTS = {
    "sheet": ((0.0, -5.6, 1.35), (0.0, .3, 1.42), 32, 1.24),
    "side": ((-1.75, -3.5, 1.15), (.45, .3, 1.35), 38, 1.24),
}
PROBES = [(x, y) for x in (-2, 0, 2) for y in (-.6, -1.6, -2.8)]


def build(s):
    import stage
    m = bpy.data.materials.new("linen"); N, L = stage.nodes(m); b = N["Principled BSDF"]; out = N["Material Output"]; t = N.new("ShaderNodeBsdfTranslucent"); q = N.new("ShaderNodeMixShader"); q.inputs[0].default_value = .85; g = N.new("ShaderNodeNewGeometry"); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 1.3; n.inputs["Detail"].default_value = 6; r = N.new("ShaderNodeMapRange"); r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = .3, .75, .62, 1.0; mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.inputs[6].default_value = (*stage.srgb("#8d7552"), 1); mx.inputs[7].default_value = (*stage.srgb("#ead9b8"), 1)
    L.new(g.outputs["Position"], n.inputs["Vector"]); L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], mx.inputs[0]); L.new(mx.outputs[2], t.inputs[0]); L.new(mx.outputs[2], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 1.0; L.new(b.outputs[0], q.inputs[1]); L.new(t.outputs[0], q.inputs[2]); L.new(q.outputs[0], out.inputs[0]); s._mats["linen"] = m
    U, V = np.meshgrid(np.linspace(-2.9, 2.9, 260), np.linspace(0, 1, 90), indexing="ij"); Z = 2.95 - .10 * np.abs(np.sin((U + 2.9) * np.pi / .725)) ** .6 * (1 - V) - V * 2.93; Y = .30 + .035 * np.sin(U * 5.2 + .6 * np.sin(V * 3)) * (.35 + .65 * V) + .018 * np.sin(U * 13.0 + 1) * (1 - .5 * V) + .02 * np.sin(V * 9 + U); i = np.arange(259)[:, None] * 90 + np.arange(89); s.add(fast("sheet", np.stack([U, Y, Z], -1).reshape(-1, 3), np.stack([i, i + 90, i + 91, i + 1], -1).reshape(-1, 4), m, True), "back")
    rp = s.plain("rope", "#5a4a34", .9); x = np.linspace(-4.2, 4.2, 15); pipes(s, [(np.stack([x, np.full(15, .30), 2.98 + .0 * x], -1), np.full(15, .012))], rp, "back", 8, "rope"); [slab(s, (.03, .045, .10), (-2.9 + .725 * k, .30, 2.90), 0, s.pbr("rough_wood", .4, "#8d6c48", key="peg"), "back", .004) for k in range(9)]; dk = s.pbr("weathered_brown_planks", 1.6, "#5a4a3e", key="barnin"); s.box(-6, -7, -.1, 6, 4, 0, s.pbr("old_planks_02", 1.8, "#6a5848", key="shf")); s.wall((-3.3, -7), (-3.3, 4), 4, dk) if False else s.wall((-3.4, 4), (-3.4, -7), 4, dk); s.wall((3.4, -7), (3.4, 4), 4, dk); s.wall((3.4, 4), (-3.4, 4), 4, dk); s.box(-6, -7, 4, 6, 4, 4.1, dk); [s.box(-3.4, y - .09, 3.5, 3.4, y + .09, 3.75, s.pbr("rough_wood", 1.0, "#4a3626", key="beamx"), "back", .01) for y in (-3.2, .3)]
    s.lamp("sheet", (.0, 2.9, 1.25), 430, "#ffb464", size=.35); s.lamp("cold", (.9, 2.9, 2.2), 380, "#8fb0ff", size=.35); s.lamp("red", (-.2, 2.2, .5), 420, "#ff6a26", size=.8); s.lamp("low", (-1.5, 1.35, 1.25), 95, "#ffb060", size=.08); s.world((0, 0, 0), 0, "sheet")
