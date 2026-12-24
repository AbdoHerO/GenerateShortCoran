// Debug backend: boxes and the old puppet, to test the core (shots, transitions, captions) and as the smallest example
// of the backend contract (docs/podcast_reels/CINEMATIC_ENGINE.md). Never used for a published reel.
import { drawPuppet } from '../puppet.js';
import { skinFor } from '../podcast_world.js';
let K;
const SETS = ['home', 'bedroom', 'office', 'street', 'market', 'road', 'desert', 'mountain', 'garden', 'shore', 'rooftop', 'classroom', 'majlis', 'hospital', 'mosque_out', 'mosque_in', 'void', 'old_town', 'old_room', 'palace', 'river', 'camp', 'farm', 'corridor', 'car', 'villa', 'kitchen', 'hall', 'shop'];
export default {
  sets: SETS, LOOK: { accent: '#ffc46a' }, POST: { grain: 0.05, vignette: 0.4 },
  async init(k) { K = k; },
  draw(g, S, v) {
    const V = K.V; g.fillStyle = '#2a3350'; g.fillRect(V.x0, V.y0, V.w, V.h);
    for (let d = 5; d >= 1; d--) for (let i = V.wide ? -6 : -3; i < (V.wide ? 9 : 6); i++) { const p = K.project(v, i * 260 + 60, 0, d); g.fillStyle = `hsl(${220 + d * 6},25%,${18 + d * 7}%)`; g.fillRect(p.x, p.y - (260 + 160 * K.rnd(i, d)) * p.k, 150 * p.k, (260 + 160 * K.rnd(i, d)) * p.k); }
    const f = K.project(v, 0, 0, 0).y; g.fillStyle = '#6a5240'; g.fillRect(V.x0, f, V.w, 1920);
    for (const p of v.props) if (!p.holder) { const q = K.project(v, p.x, p.y, p.depth); g.save(); g.translate(q.x, q.y); g.scale(q.k * p.s * 0.95, q.k * p.s * 0.95); g.globalAlpha = p.alpha; K.oldProp(g, p.kind, p.state, v.t, 'flat', p.dir); g.restore(); }
    for (const a of v.actors) { const q = K.project(v, a.x, 0, a.depth), s = (a.h / 290) * q.k; g.save();
      drawPuppet(g, { ...a.pose, x: q.x, y: q.y, s, dir: a.dir, flipK: a.flip, alpha: a.alpha }, skinFor('flat', a.kind, a.look), v.t, a.held.length ? (c, h) => { for (const p of a.held) { const P = a.two ? { x: (h.near.x + h.far.x) / 2, y: (h.near.y + h.far.y) / 2 } : h.near; c.save(); c.translate(P.x, P.y); K.oldProp(c, p.kind, p.state, v.t, 'flat', 1, true); c.restore(); } } : null); g.restore(); }
  },
};
