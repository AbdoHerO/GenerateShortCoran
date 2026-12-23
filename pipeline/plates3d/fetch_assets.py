"""Download CC0 assets (Poly Haven) for the 3D sets into data/plates3d/_assets (git-ignored).

  python3 -I pipeline/plates3d/fetch_assets.py                          the sets' standard list
  python3 -I pipeline/plates3d/fetch_assets.py model:boulder_01 tex:mud_wall hdri:qwantani_dusk_2_puresky
  python3 -I pipeline/plates3d/fetch_assets.py list model wood rope     search ids by words (model | tex | hdri)
Only Poly Haven (CC0, free for any use). Files already there are kept. Add what a set needs to STANDARD.
"""
import concurrent.futures as cf
import json
import sys
import urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent.parent / "data" / "plates3d" / "_assets"
STANDARD = ["hdri:qwantani_dusk_2_puresky", "model:namaqualand_boulder_04", "model:namaqualand_boulder_05", "model:namaqualand_stones_01", "model:grass_medium_01",
            "hdri:kloofendal_48d_partly_cloudy_puresky", "hdri:belfast_sunset_puresky", "tex:coast_sand_01", "tex:damp_beach_sand", "tex:wood_planks",
            "tex:clay_plaster", "tex:dirt_floor", "tex:rough_wood", "tex:excavated_soil_wall", "hdri:evening_road_01_puresky", "hdri:qwantani_sunrise_puresky", "tex:rough_linen",
            "hdri:overcast_soil_puresky", "model:namaqualand_cliff_02", "model:wicker_basket_01", "tex:rocky_terrain_02", "tex:hessian_230"]
MAPS = (("Diffuse", "diff"), ("nor_gl", "nor"), ("Rough", "rough"), ("Displacement", "disp"))


def get(url, raw=False):
    b = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "asset-fetch/1.0"}), timeout=50).read()
    return b if raw else json.loads(b)


def jobs(spec):
    kind, a = spec.split(":"); F = get("https://api.polyhaven.com/files/" + a)
    if kind == "model":
        g = F["gltf"]["2k"]["gltf"]
        return [(g["url"], OUT / a / f"{a}.gltf")] + [(v["url"], OUT / a / k) for k, v in g["include"].items()]
    if kind == "hdri":
        return [(F["hdri"]["4k"]["hdr"]["url"], OUT / f"{a}.hdr")]
    return [(F[m]["2k"]["jpg"]["url"], OUT / f"{a}_{k}.jpg") for m, k in MAPS if m in F]


def dl(j):
    url, p = j
    if p.exists():
        return 0
    p.parent.mkdir(parents=True, exist_ok=True); b = get(url, True); p.write_bytes(b); return len(b)


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["list"]:
        d = get("https://api.polyhaven.com/assets?t=" + {"model": "models", "tex": "textures", "hdri": "hdris"}[a[1]])
        print(" ".join(k for k in d if any(w in k or w in " ".join(d[k].get("tags", [])) for w in a[2:]))); sys.exit()
    with cf.ThreadPoolExecutor(8) as ex:
        n = list(ex.map(dl, [j for js in ex.map(jobs, a or STANDARD) for j in js]))
    print(f"{len(n)} files, {sum(n) // 2 ** 20} MB downloaded -> {OUT}")
