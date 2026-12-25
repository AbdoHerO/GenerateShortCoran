# Story films: sources of the actors, their authors and licences

Everything below is **CC0** (public domain, no attribution needed); authors are named anyway. An asset is used only when the pack page *and* the file itself say CC0 or the
file says nothing else. Many files of the CC0 packs still carry « AGPL3 » (the default header of MakeClothes) or « CC-by »: those are **not** used (list at the end).
Sources lie in `data/actors3d/src` and `data/actors3d/anim` (not committed); the tool that uses them is `pipeline/film3d/actors.py`.

## Bodies
| Asset | Author | Licence | From |
|---|---|---|---|
| Base mesh `hm08` (`base.obj`), shape targets (age, build, height, proportions, race, head) | MakeHuman: Data Collection AB, Joel Palmius, Jonas Hauquier | CC0 (file header, September 2020) | data folder of the MPFB package, https://static.makehumancommunity.org/mpfb.html |
| Skin weights of the `game_engine` rig (`weights.game_engine.json`) | MakeHuman community | CC0 (field in the file) | same |

The program code of MPFB is GPL and is not used or copied; only its data files are read. The faceless head is our own geometry.

## Clothes, shoes and hair
| Asset | Used for | Author | Licence | Pack |
|---|---|---|---|---|
| `male_casualsuit01` | shirt, trousers and jeans of most people | MakeHuman (Data Collection AB, J. Palmius, J. Hauquier) | CC0 (file header) | makehuman_system_assets |
| `male_casualsuit05` | field jacket, shirt, trousers of `man_jacket` | same | CC0 (file header) | makehuman_system_assets |
| `toigo_male_suit_tie_and_jacket` | `man_suit`, `man_police` | Margaret Toigo (MRT) | CC0 (file header) | suits01 |
| `shoes03`, `shoes05` | leather shoes, trainers | MakeHuman, as above | CC0 (file header) | makehuman_system_assets |
| `short01`, `short04` | short hair | MakeHuman, as above | CC0 (file header) | makehuman_system_assets |
| `culturalibre_hair_05`, `culturalibre_hair_06` | fuller hair (`man_shirt`; `man_teen`, `boy`) | culturalibre, after swift502 | CC0 (file header) | hair01 |

Packs: `https://files.makehumancommunity.org/asset_packs/<pack>/<pack>_cc0.zip`, list at https://static.makehumancommunity.org/assets/assetpacks.html.
The pictures of these pieces are turned into neutral greys and recoloured by `actors_people.py`.

**Made here** (own geometry and cloth simulation, no outside asset): hoodie and sweater, djellaba, thobe, abaya, coat, 1900 dress, waistcoat, headscarves and hijab, collars, belts,
buttons, flat cap, officer's cap (no badge, no flag), wool cap; the cloth grains `fleece`, `wool`, `djellaba`.

## Movements
| Asset | Author | Licence | From |
|---|---|---|---|
| Human skeleton and about 110 movements | mesh2motion | CC0 | https://github.com/Mesh2Motion/mesh2motion-app |
| Fox rig with the `dog` and `cat` models, horse model, their movements | mesh2motion | CC0 | same |

**Made here:** `stand-calm`, `stand-look-down`, `stand-hands-pockets`, `look-over-shoulder`, `hold-flashlight`, `walk-flashlight`, `hold-letter`, `lean-window`, `phone-read`, `sit-phone-read`,
`sit-calm`, `sit-desk-type`, `sit-desk-read`, `sit-bed-edge`, `sit-armchair`, `sit-cross-legged`, `lie-back`, `lie-side`, `wake-up`, `sit-in-bed`, `walk-suitcase`, `stand-suitcase`, `run-look-back`;
calmer legs, arms and fingers of many of mesh2motion's clips (`actors_moves.py`: STANCE, ARMS, HANDS).

## Looked at and left out because of the licence written in the file
`jujube_newsboy_cap`, `culturalibre_hair_02`, `wdg_mycenaean_tunic`, most of `elvs_*`, `sonntag78_*` and `learning_anime_hair`, `frankyaye_mini_skirt_*`, `scailman_*` and `grinsegold_*` boots, `o4saken_long01`,
`elvs_reverse_french_braid_bun`; of the pose pack all of `callharvey3d_*` (CC-BY). The sitting poses of the pack `poses01` were tried and not used: our own sit better.
