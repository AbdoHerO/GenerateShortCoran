"""Sound for « بدون رياء » reels: ambience + non-melodic sound effects, generated with ffmpeg (no music, no voice).

Owner decision 2026-12-18: ambience and sound effects only. Everything is synthesised from filtered noise (wind, night
air, breeze, whooshes, paper) plus one low thump; there is no melody, no instrument and no recording. The output is
deterministic (fixed seeds per reel id).

  bed      ivory: soft wind (brown noise, low-pass, slow swell)   night: deep night air   dawn: light breeze
  whoosh   at every card change                                    rustle: hook and benefit cards (paper)
  thump    on the source card                                      fades: 1 s in, 1.5 s out; loudness -18 LUFS

Optional "sfx" list in render_data (parable reels): scene ambience events, see event_chains().

Usage: python pipeline/sfx.py data/h_2962_A/render_data.json   -> audio_master.wav next to it
"""
import json, pathlib, subprocess, sys, zlib

BEDS = {
    "ivory": "anoisesrc=color=brown:seed={s}:amplitude=0.9:r=48000,lowpass=f=420,highpass=f=40,volume='0.55+0.35*sin(2*PI*0.071*t)+0.1*sin(2*PI*0.17*t+1)':eval=frame",
    "night": "anoisesrc=color=brown:seed={s}:amplitude=0.9:r=48000,lowpass=f=260,highpass=f=30,volume='0.6+0.25*sin(2*PI*0.05*t)':eval=frame",
    "dawn": "anoisesrc=color=pink:seed={s}:amplitude=0.5:r=48000,bandpass=f=700:width_type=h:w=900,volume='0.35+0.3*sin(2*PI*0.09*t)+0.15*sin(2*PI*0.23*t+2)':eval=frame",
}
AIR = "anoisesrc=color=pink:seed={s}:amplitude=0.25:r=48000,bandpass=f=4200:width_type=h:w=3000,volume='0.18+0.08*sin(2*PI*0.13*t)':eval=frame"
WHOOSH = "anoisesrc=color=pink:seed={s}:amplitude=0.8:r=48000:d=0.75,bandpass=f=1100:width_type=h:w=1400,afade=t=in:d=0.3,afade=t=out:st=0.3:d=0.45,volume=0.55"
RUSTLE = "anoisesrc=color=white:seed={s}:amplitude=0.5:r=48000:d=0.5,highpass=f=2600,lowpass=f=9000,volume='0.15+0.6*gt(sin(2*PI*31*t)*sin(2*PI*7*t),0.4)':eval=frame,afade=t=in:d=0.04,afade=t=out:st=0.2:d=0.3,volume=0.35"
THUMP = "aevalsrc='0.7*sin(2*PI*52*t)*exp(-9*t)+0.25*sin(2*PI*78*t)*exp(-14*t)':s=48000:d=0.6"


def event_chains(e, D):
    """Optional scene ambience (render_data "sfx" list, used by the parable reels): filtered noise only, no melody.
    steps (period/offset: one soft footfall per step, in sync with the walk) | crickets | shimmer (soft air) |
    fire (low roar + sparse crackle) | bellows (one breath per pump: period/offset) | waves (slow surf) | rain |
    swell (one soft airy swell per period: period/offset) | wind (a soft low wind rising and falling) |
    brook (a small water channel running)."""
    A, B, g = float(e["start"]), float(e["end"]), float(e.get("gain", 0.3))
    win = f"between(t,{A},{B})*min(1,(t-{A})/0.6)*min(1,({B}-t)/0.6)"
    src = lambda expr: f"aevalsrc=exprs='{expr}':s=48000:d={D}"
    k = e["type"]
    if k == "steps":
        P, O = float(e["period"]), float(e.get("offset", 0))
        return [src(f"(2*random(0)-1)*exp(-40*mod(t-{O}+{P},{P}))*{win}") + f",lowpass=f=1500,highpass=f=80,volume={g:.3f}",
                src(f"(2*random(1)-1)*exp(-75*mod(t-{O}+{P}-0.012,{P}))*{win}") + f",bandpass=f=3400:width_type=h:w=3000,volume={g * 0.45:.3f}"]
    if k == "crickets":
        return [src(f"(2*random(2)-1)*{win}*pow(0.5+0.5*sin(2*PI*31*t),6)*gt(sin(2*PI*0.9*t)+0.5*sin(2*PI*2.3*t+1),0.3)") + f",bandpass=f=4700:width_type=h:w=500,volume={g * 3:.3f}"]
    if k == "shimmer":
        return [src(f"(2*random(3)-1)*{win}*(0.6+0.4*sin(2*PI*0.35*t))") + f",highpass=f=5200,lowpass=f=11000,volume={g:.3f}"]
    if k == "fire":
        return [src(f"(2*random(4)-1)*{win}*(0.7+0.3*sin(2*PI*0.8*t))") + f",lowpass=f=380,highpass=f=40,volume={g * 1.6:.3f}",
                src(f"(2*random(5)-1)*{win}*gt(random(6),0.9985)*4") + f",bandpass=f=2600:width_type=h:w=3000,volume={g:.3f}"]
    if k == "bellows":
        P, O = float(e["period"]), float(e.get("offset", A))
        env = f"if(lt(mod(t-{O}+{P},{P}),0.55*{P}),pow(sin(PI*mod(t-{O}+{P},{P})/(0.55*{P})),2),0)"
        return [src(f"(2*random(7)-1)*{win}*{env}") + f",bandpass=f=520:width_type=h:w=700,volume={g * 2:.3f}"]
    if k == "waves":
        return [src(f"(2*random(8)-1)*{win}*(0.25+0.75*pow(0.5+0.5*sin(2*PI*0.12*t+1),3))") + f",lowpass=f=850,highpass=f=45,volume={g:.3f}",
                src(f"(2*random(9)-1)*{win}*(0.2+0.8*pow(0.5+0.5*sin(2*PI*0.09*t+3),4))") + f",bandpass=f=2200:width_type=h:w=2500,volume={g * 0.25:.3f}"]
    if k == "rain":   # steady rain: a soft hiss + sparse drop ticks + a low patter (noise only)
        return [src(f"(2*random(10)-1)*{win}*(0.8+0.2*sin(2*PI*0.21*t))") + f",bandpass=f=3800:width_type=h:w=5000,volume={g * 0.55:.3f}",
                src(f"(2*random(11)-1)*{win}*gt(random(12),0.996)*3") + f",bandpass=f=2400:width_type=h:w=2600,volume={g * 0.5:.3f}",
                src(f"(2*random(13)-1)*{win}") + f",lowpass=f=600,highpass=f=60,volume={g * 0.7:.3f}"]
    if k == "swell":   # one soft airy swell per period (period/offset), e.g. each time something is raised: noise only
        P, O = float(e["period"]), float(e.get("offset", A))
        env = f"if(lt(mod(t-{O}+{P},{P}),0.6*{P}),pow(sin(PI*mod(t-{O}+{P},{P})/(0.6*{P})),2),0)"
        return [src(f"(2*random(15)-1)*{win}*{env}") + f",highpass=f=1600,lowpass=f=6500,volume={g:.3f}",
                src(f"(2*random(16)-1)*{win}*{env}") + f",lowpass=f=420,highpass=f=50,volume={g * 0.8:.3f}"]
    if k == "wind":    # a soft low wind rising and falling over the window (darkness rolling in): noise only
        return [src(f"(2*random(17)-1)*{win}*(0.55+0.3*sin(2*PI*0.11*t+1)+0.15*sin(2*PI*0.37*t))") + f",lowpass=f=520,highpass=f=55,volume={g:.3f}",
                src(f"(2*random(18)-1)*{win}*(0.4+0.6*pow(0.5+0.5*sin(2*PI*0.13*t+2),3))") + f",bandpass=f=900:width_type=h:w=700,volume={g * 0.25:.3f}"]
    if k == "hits":    # one-shot noises at the times listed in "at" (start/end = their span): kind cloth (a robe tugged free),
                       # twig (dry twigs crackling), thud (a soft low knock: a door shut, a load set down): noise only
        kind, ats = e.get("kind", "thud"), [float(a) for a in e["at"]]
        if kind == "cloth":
            env = "+".join(f"gte(t,{a})*exp(-12*max(t-{a},0))" for a in ats)   # max(): no overflow before the hit
            return [src(f"(2*random(21)-1)*({env})") + f",bandpass=f=1700:width_type=h:w=2600,volume={g:.3f}"]
        if kind == "twig":
            env = "+".join(f"gte(t,{a})*lt(t,{a}+0.5)*exp(-4*max(t-{a},0))" for a in ats)
            return [src(f"(2*random(22)-1)*({env})*gt(random(23),0.94)*3") + f",bandpass=f=3000:width_type=h:w=4000,volume={g:.3f}"]
        if kind == "thud":
            env = "+".join(f"gte(t,{a})*exp(-20*max(t-{a},0))" for a in ats)
            return [src(f"(2*random(24)-1)*({env})") + f",lowpass=f=300,highpass=f=35,volume={g * 2:.3f}"]
        raise SystemExit(f"sfx: unknown hits kind {kind!r}")
    if k == "scrape":  # a branch dragged over sand and gravel over the window: rough scraping noise only
        return [src(f"(2*random(25)-1)*{win}*(0.45+0.55*abs(sin(2*PI*1.4*t)))") + f",bandpass=f=1300:width_type=h:w=2000,volume={g:.3f}",
                src(f"(2*random(26)-1)*{win}*gt(random(27),0.985)*2") + f",highpass=f=3000,lowpass=f=9000,volume={g * 0.5:.3f}"]
    if k == "cicadas": # the midday heat: a dry continuous insect buzz (pulsed noise, no melody) rising and falling
        return [src(f"(2*random(28)-1)*{win}*pow(0.5+0.5*sin(2*PI*47*t),3)*(0.6+0.4*sin(2*PI*0.21*t))") + f",bandpass=f=5600:width_type=h:w=2400,volume={g:.3f}"]
    if k == "coins":   # coins handed over in a small bag, at each time in "at": a few tiny metallic ticks + a soft
                       # leather thump (noise bursts only, no tone)
        ats = [float(a) for a in e["at"]]
        offs = [(0.0, 1.0), (0.045, 0.7), (0.08, 0.85), (0.13, 0.55), (0.19, 0.6), (0.26, 0.35)]
        env = "+".join(f"{w}*gte(t,{a + o:.3f})*exp(-170*max(t-{a + o:.3f},0))" for a in ats for o, w in offs)   # max(): no overflow before the event
        bag = "+".join(f"gte(t,{a})*exp(-28*max(t-{a},0))" for a in ats)
        return [src(f"(2*random(31)-1)*({env})") + f",highpass=f=3800,lowpass=f=10500,volume={g * 1.6:.3f}",
                src(f"(2*random(32)-1)*({bag})") + f",lowpass=f=700,highpass=f=60,volume={g:.3f}"]
    if k == "swish":   # a soft airy swish at each time in "at" (a cut, a cloth moved aside): swelling noise only
        ats = [float(a) for a in e["at"]]
        env = "+".join(f"between(t,{a},{a + 0.45:.3f})*pow(sin(PI*(t-{a})/0.45),2)" for a in ats)
        return [src(f"(2*random(33)-1)*({env})") + f",bandpass=f=1500:width_type=h:w=2000,volume={g:.3f}",
                src(f"(2*random(34)-1)*({env})") + f",highpass=f=5000,lowpass=f=10000,volume={g * 0.4:.3f}"]
    if k == "creak":   # a wooden door swinging, at each time in "at": a grainy low rub (gated noise, no tone)
        ats = [float(a) for a in e["at"]]
        env = "+".join(f"between(t,{a},{a + 0.7:.3f})*pow(sin(PI*(t-{a})/0.7),2)" for a in ats)
        return [src(f"(2*random(35)-1)*({env})*(0.35+0.65*gt(sin(2*PI*23*t)+0.4*sin(2*PI*9*t),0.2))") + f",bandpass=f=650:width_type=h:w=500,volume={g * 2:.3f}"]
    if k == "bustle":  # distant market activity over the window: a soft mid-band murmur of noise + rare far clatter
        return [src(f"(2*random(36)-1)*{win}*(0.55+0.25*sin(2*PI*0.23*t)+0.2*sin(2*PI*0.61*t+1))") + f",bandpass=f=900:width_type=h:w=1100,volume={g:.3f}",
                src(f"(2*random(37)-1)*{win}*gt(random(38),0.9994)*3") + f",bandpass=f=2200:width_type=h:w=1800,volume={g * 0.5:.3f}"]
    if k == "knock":   # a mallet on a chisel / a plug pressed into wood: one short dry wooden knock per period
                       # (period/offset) inside the window: noise bursts only, no tone
        P, O = float(e["period"]), float(e.get("offset", A))
        w2 = f"between(t,{A},{B})"
        return [src(f"(2*random(39)-1)*exp(-60*mod(t-{O}+{P},{P}))*{w2}") + f",bandpass=f=1200:width_type=h:w=1600,volume={g:.3f}",
                src(f"(2*random(40)-1)*exp(-30*mod(t-{O}+{P},{P}))*{w2}") + f",lowpass=f=320,highpass=f=40,volume={g * 1.2:.3f}"]
    if k == "splash":  # something thrown into the sea at "start": a burst of water noise decaying over ~1 s + a fizz
        return [src(f"(2*random(41)-1)*between(t,{A},{B})*min(1,(t-{A})/0.015)*exp(-3.2*max(t-{A},0))") + f",lowpass=f=2400,highpass=f=120,volume={g:.3f}",
                src(f"(2*random(42)-1)*between(t,{A},{B})*min(1,(t-{A})/0.03)*exp(-4.5*max(t-{A},0))") + f",highpass=f=4500,lowpass=f=11000,volume={g * 0.5:.3f}"]
    if k == "saw":     # a hand saw cutting wood: one rasping stroke per period (period/offset), noise only;
                       # "soft": 1 makes it a soft cloth/palm rub (a seam being smoothed)
        P, O = float(e["period"]), float(e.get("offset", A))
        env = f"pow(sin(PI*mod(t-{O}+{P},{P})/{P}),2)"
        if e.get("soft"):
            return [src(f"(2*random(43)-1)*{win}*{env}") + f",bandpass=f=1100:width_type=h:w=900,volume={g:.3f}"]
        return [src(f"(2*random(43)-1)*{win}*{env}*(0.6+0.4*gt(random(44),0.5))") + f",bandpass=f=2600:width_type=h:w=2600,volume={g:.3f}",
                src(f"(2*random(45)-1)*{win}*{env}") + f",highpass=f=5500,lowpass=f=11000,volume={g * 0.35:.3f}"]
    if k == "pour":    # water poured from a jug into a cup over the window: a gurgling hiss + droplet ticks (noise only)
        return [src(f"(2*random(46)-1)*{win}*(0.55+0.45*abs(sin(2*PI*6.5*t)))") + f",bandpass=f=1800:width_type=h:w=2200,volume={g:.3f}",
                src(f"(2*random(47)-1)*{win}*gt(random(48),0.992)*3") + f",highpass=f=2800,lowpass=f=9000,volume={g * 0.5:.3f}"]
    if k == "brook":   # a small water channel running over the window: a soft gurgling hiss + rare bubbles (noise only, no tone)
        return [src(f"(2*random(46)-1)*{win}*(0.55+0.25*sin(2*PI*1.7*t)*sin(2*PI*0.63*t+1)+0.2*sin(2*PI*3.1*t))") + f",bandpass=f=1700:width_type=h:w=2200,volume={g:.3f}",
                src(f"(2*random(47)-1)*{win}*gt(random(48),0.996)*2.5") + f",bandpass=f=900:width_type=h:w=700,volume={g * 0.6:.3f}"]
    if k == "sea":     # the open sea in a storm: heavy slow swells, the slap of the water, thin spray (noise only)
        return [src(f"(2*random(50)-1)*{win}*(0.45+0.55*pow(0.5+0.5*sin(2*PI*0.105*t+0.6),2))") + f",lowpass=f=260,highpass=f=34,volume={g * 2.0:.3f}",
                src(f"(2*random(51)-1)*{win}*(0.25+0.75*pow(0.5+0.5*sin(2*PI*0.17*t+2.1),3)+0.3*pow(0.5+0.5*sin(2*PI*0.41*t),6))") + f",bandpass=f=620:width_type=h:w=760,volume={g * 0.8:.3f}",
                src(f"(2*random(52)-1)*{win}*(0.15+0.85*pow(0.5+0.5*sin(2*PI*0.17*t+1.5),5))") + f",highpass=f=2600,lowpass=f=8000,volume={g * 0.16:.3f}"]
    if k == "rope":    # a rope under load, at each time in "at": a dry fine rub, higher than the wood (noise only)
        ats = [float(a) for a in e["at"]]
        env = "+".join(f"between(t,{a},{a + 0.5:.3f})*pow(sin(PI*(t-{a})/0.5),2)" for a in ats)
        return [src(f"(2*random(53)-1)*({env})*(0.25+0.75*gt(sin(2*PI*37*t)+0.5*sin(2*PI*13*t),0.35))") + f",bandpass=f=1250:width_type=h:w=700,volume={g * 1.6:.3f}"]
    if k == "plunge":  # the lens goes under water at "start": the surface closes in a low rush that turns dull (noise only)
        return [src(f"(2*random(54)-1)*between(t,{A},{B})*min(1,(t-{A})/0.05)*exp(-2.1*max(t-{A},0))") + f",lowpass=f=320,highpass=f=30,volume={g * 2.2:.3f}",
                src(f"(2*random(55)-1)*between(t,{A},{B})*min(1,(t-{A})/0.02)*exp(-7*max(t-{A},0))") + f",bandpass=f=1300:width_type=h:w=1800,volume={g * 0.7:.3f}"]
    if k == "deep":    # deep under water: almost silence, a very low slow pressure (noise only)
        return [src(f"(2*random(56)-1)*{win}*(0.7+0.3*sin(2*PI*0.07*t))") + f",lowpass=f=95,lowpass=f=140,highpass=f=24,volume={g * 3.2:.3f}"]
    if k == "bubbles": # air that rises under water, at each time in "at": small dull noise drops, higher as they go
        out = []
        for i, a in enumerate(float(x) for x in e["at"]):
            out.append(src(f"(2*random({57 + i % 3})-1)*between(t,{a},{a + 0.16:.3f})*pow(sin(PI*(t-{a})/0.16),2)") + f",bandpass=f={420 + 90 * (i * 5 % 7)}:width_type=h:w=150,volume={g * 2.4:.3f}")
        return out
    raise SystemExit(f"sfx: unknown event type {k!r}")


def build(rd_path):
    rd_path = pathlib.Path(rd_path)
    rd = json.loads(rd_path.read_text(encoding="utf-8"))
    D, theme = float(rd["duration"]), rd.get("theme", "ivory")
    seed = zlib.crc32(rd["id"].encode()) % 100000
    inputs, labels = [], []

    def add(expr, at=None, name=None):
        i = len(inputs)
        inputs.append(expr)
        lab = f"a{i}"
        if at is not None:
            ms = int(round(at * 1000))
            labels.append((i, f"adelay={ms}|{ms}", lab))
        else:
            labels.append((i, None, lab))

    add(BEDS.get(theme, BEDS["ivory"]).format(s=seed) + f",atrim=0:{D}")
    add(AIR.format(s=seed + 1) + f",atrim=0:{D}")
    for e in rd.get("sfx") or []:          # optional scene ambience (parable reels); absent for the reminder reels
        for chain in event_chains(e, D):
            add(chain)
    for k, c in enumerate(rd["cards"]):
        if c["type"] == "outro":
            continue
        add(WHOOSH.format(s=seed + 10 + k), max(0.0, c["start"] - 0.35))
        if c["type"] in ("hook", "benefit"):
            add(RUSTLE.format(s=seed + 40 + k), c["start"] + 0.15)
        if c["type"] == "source":
            add(THUMP, c["start"] + 0.1)
    parts = []
    for i, f, lab in labels:
        chain = f"[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo"
        if f: chain += "," + f
        parts.append(chain + f"[{lab}]")
    mix = "".join(f"[{lab}]" for _, _, lab in labels)
    vo = rd.get("vo")
    files = []
    if vo and vo.get("cues"):
        # voice-over (pipeline/vo.py): each sentence at its cue; the ambience bed is lowered under the voice
        vdir = rd_path.parent / vo.get("dir", "vo")
        meta = json.loads((vdir / "vo.json").read_text(encoding="utf-8"))
        for j, cue in enumerate(vo["cues"]):
            files.append(str(vdir / meta["segments"][cue["seg"]]["wav"]))
            ms = int(round(float(cue["at"]) * 1000))
            parts.append(f"[{len(inputs) + j}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={float(vo.get('gain', 1.0)):.2f},"
                         f"adelay={ms}|{ms},apad=whole_dur={D}[v{j}]")
        vmix = "".join(f"[v{j}]" for j in range(len(files)))
        parts.append(f"{mix}amix=inputs={len(labels)}:normalize=0:duration=first,volume={float(vo.get('bed', 0.42)):.2f}[bed]")
        parts.append(f"{vmix}amix=inputs={len(files)}:normalize=0:duration=longest,atrim=0:{D}[voice]")
        parts.append(f"[bed][voice]amix=inputs=2:normalize=0:duration=first,afade=t=in:d=0.6,afade=t=out:st={max(0, D - 1.5):.2f}:d=1.5,"
                     f"loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[out]")
    else:
        parts.append(f"{mix}amix=inputs={len(labels)}:normalize=0:duration=first,afade=t=in:d=1.0,afade=t=out:st={max(0, D - 1.5):.2f}:d=1.5,"
                     f"loudnorm=I=-18:TP=-2:LRA=7,aresample=48000[out]")
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for e in inputs:
        cmd += ["-f", "lavfi", "-i", e]
    for fpath in files:
        cmd += ["-i", fpath]
    out = rd_path.parent / rd["audio"]["file"]
    cmd += ["-filter_complex", ";".join(parts), "-map", "[out]", "-t", f"{D}", "-ac", "2", "-ar", "48000", str(out)]
    subprocess.run(cmd, check=True)
    return out


if __name__ == "__main__":
    for p in sys.argv[1:]:
        print(build(p))
