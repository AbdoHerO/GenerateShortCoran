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
    swell (one soft airy swell per period: period/offset) | wind (a soft low wind rising and falling)."""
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
    parts.append(f"{mix}amix=inputs={len(labels)}:normalize=0:duration=first,afade=t=in:d=1.0,afade=t=out:st={max(0, D - 1.5):.2f}:d=1.5,"
                 f"loudnorm=I=-18:TP=-2:LRA=7,aresample=48000[out]")
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for e in inputs:
        cmd += ["-f", "lavfi", "-i", e]
    out = rd_path.parent / rd["audio"]["file"]
    cmd += ["-filter_complex", ";".join(parts), "-map", "[out]", "-t", f"{D}", "-ac", "2", "-ar", "48000", str(out)]
    subprocess.run(cmd, check=True)
    return out


if __name__ == "__main__":
    for p in sys.argv[1:]:
        print(build(p))
