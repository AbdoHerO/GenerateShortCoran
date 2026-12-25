"""Shared maths of the 16:9 film engine: tone mapping (AgX, as the prophet films), turns (quaternions x, y, z, w), easing."""
import numpy as np

_IN = np.array([[.842479, .0423282, .0423757], [.0784336, .878468, .0784336], [.0792237, .0791661, .879142]]).T
_OUT = np.array([[1.19688, -.0528969, -.0529716], [-.0980209, 1.15190, -.0980434], [-.0990297, -.0989612, 1.15107]]).T


def tonemap(c, punch=(1.35, 1.25)):
    """Linear light -> display (0..1). AgX (minimal fit by B. Wrensch) with a punchy look: (contrast power, saturation)."""
    v = np.clip((np.log2(np.maximum(np.asarray(c, np.float32) @ _IN.T, 1e-10)) + 12.47393) / 16.5, 0, 1)
    x2 = v * v; x4 = x2 * x2; v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232
    v = np.maximum(v, 0) ** punch[0]; l = (v @ np.array([.2126, .7152, .0722]))[..., None]; v = l + (v - l) * punch[1]
    return np.clip(v @ _OUT.T, 0, 1)
