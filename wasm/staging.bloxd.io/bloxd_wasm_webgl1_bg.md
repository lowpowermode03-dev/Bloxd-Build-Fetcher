# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `vulf6.a745cd61` · analyzed 2026-12-28T01:01:26+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.6e8ad41866ae0551f1e8.wasm
> 5,600,134 bytes (5.3 MB) · sha256 `f4adeeb98fa60142…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,581,685 → 5,600,134 bytes (+18,449)
- defined functions 3,228 → 3,239
- imported functions 288 → 291
- code bytes 4,521,613 → 4,540,646
- data bytes 1,005,474 → 1,004,792
- name-section module id `fdbe5b60ad671623.11546` → `c7936b84c1fcb0ef.11601`
- import signatures: +1 × `(i32 i32 i32) -> (i32)`; +1 × `(i32) -> (i32)`; +1 × `(i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/183 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `one-time initialization may not be performed recursively|Top`
- removed embedded strings: `one-time initialization may not be performed recursivelyAspe`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,239 / 291 |
| Exports / imports | 183 / 292 |
| Code bytes (function bodies) | 4,540,646 (4.3 MB) |
| Total local variables | 34,593 |
| Instructions (scanable bodies) | 2,124,528 |
| Data segments / bytes | 4,589 / 1,004,792 |
| Element segments / entries | 1 / 811 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `c7936b84c1fcb0ef.11601` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,627 | 189 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,302 | 3239 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,465 | 183 |
| 9 | element | 1,629 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,546,604 | 3239 |
| 11 | data | 1,041,893 | 4589 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ImqU.kYj0` | memory | `[128..14648]` |
| 0 | `ImqU.L8rV` | func | `(i32) -> (f64)` |
| 1 | `ImqU.wnx0` | func | `(i32 i32) -> (i32)` |
| 2 | `ImqU.h4hC` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ImqU.ZDBB` | func | `(i32) -> ()` |
| 4 | `ImqU.pW24` | func | `(i32) -> (i32)` |
| 5 | `ImqU.e7qj` | func | `(i32 i32 i32) -> ()` |
| 6 | `ImqU.Iqs8` | func | `(i32) -> (i32)` |
| 7 | `ImqU.FbCz` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `ImqU.pGnB` | func | `(i32) -> (i32)` |
| 9 | `ImqU.E9i4` | func | `(i32 i32) -> ()` |
| 10 | `ImqU.nH4l` | func | `(i32 i32) -> ()` |
| 11 | `ImqU.CJDm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `ImqU.HyHi` | func | `(i32 i32) -> (i32)` |
| 13 | `ImqU.rge6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `ImqU.Yd7L` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `ImqU.JNDw` | func | `(i32) -> (i32)` |
| 16 | `ImqU.nrqV` | func | `(i32 i32) -> (i32)` |
| 17 | `ImqU.HUQw` | func | `(i32 i32) -> (i32)` |
| 18 | `ImqU.RHr7` | func | `(i32 i32) -> ()` |
| 19 | `ImqU.mI25` | func | `(i32) -> (i32)` |
| 20 | `ImqU.oALj` | func | `(i32) -> (i32)` |
| 21 | `ImqU.m27T` | func | `(i32) -> (i32)` |
| 22 | `ImqU.swRK` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `ImqU.T80c` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `ImqU.fUli` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `ImqU.J6fa` | func | `(i32) -> ()` |
| 26 | `ImqU.tCMh` | func | `(i32 i32) -> ()` |
| 27 | `ImqU.OEZP` | func | `(i32 i32) -> ()` |
| 28 | `ImqU.gGRM` | func | `(i32 i32) -> (i32)` |
| 29 | `ImqU.ZMC7` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `ImqU.ZvoE` | func | `(i32) -> (i32)` |
| 31 | `ImqU.fAdU` | func | `() -> (f64)` |
| 32 | `ImqU.TmFy` | func | `(i32 i32) -> ()` |
| 33 | `ImqU.IsmW` | func | `(i32) -> (i32)` |
| 34 | `ImqU.Pv5i` | func | `(i32) -> (i32)` |
| 35 | `ImqU.yYVt` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `ImqU.mnQZ` | func | `(i32) -> (i32)` |
| 37 | `ImqU.y6LN` | func | `(i32) -> (i32)` |
| 38 | `ImqU.jAeF` | func | `(i32) -> (i32)` |
| 39 | `ImqU.frtR` | func | `(i32 i32) -> (i32)` |
| 40 | `ImqU.kt4Z` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `ImqU.XWAI` | func | `(i32) -> (i32)` |
| 42 | `ImqU.dKyL` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `ImqU.Plbo` | func | `(i32) -> (i32)` |
| 44 | `ImqU.JTIz` | func | `(i32 i32) -> ()` |
| 45 | `ImqU.Gz3g` | func | `(i32 i32) -> (i32)` |
| 46 | `ImqU.HPgA` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `ImqU.hM46` | func | `(i32) -> (i32)` |
| 48 | `ImqU.NqiG` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `ImqU.IL4p` | func | `(i32) -> ()` |
| 50 | `ImqU.ZRNI` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `ImqU.BsfK` | func | `() -> (i32)` |
| 52 | `ImqU.IJGV` | func | `(i32 i32 i32) -> ()` |
| 53 | `ImqU.UPCB` | func | `(i32 i32) -> ()` |
| 54 | `ImqU.DYDl` | func | `(i32 i32) -> ()` |
| 55 | `ImqU.sqME` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `ImqU.Xjin` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `ImqU.b6En` | func | `(i32 f32 f32) -> ()` |
| 58 | `ImqU.gpi2` | func | `(i32 f32 f32) -> ()` |
| 59 | `ImqU.ZG1s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `ImqU.b4eX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `ImqU.KCT0` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `ImqU.X4Aj` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `ImqU.nttq` | func | `(i32 i32 i32) -> ()` |
| 64 | `ImqU.Jl9j` | func | `(i32 i32 i32) -> ()` |
| 65 | `ImqU.Wsq4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `ImqU.DSvZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `ImqU.Iy96` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ImqU.m5KZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `ImqU.Q4Zb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `ImqU.zEUy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `ImqU.ZZLW` | func | `(i32) -> (i32)` |
| 72 | `ImqU.UuIW` | func | `(i32) -> ()` |
| 73 | `ImqU.KyI6` | func | `(i32) -> (i32)` |
| 74 | `ImqU.ECq1` | func | `(i32 i32) -> (i32)` |
| 75 | `ImqU.te3o` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `ImqU.jsuj` | func | `(i32 i32 i32) -> ()` |
| 77 | `ImqU.vJJD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `ImqU.EYPO` | func | `() -> (f64)` |
| 79 | `ImqU.ME2A` | func | `() -> (f64)` |
| 80 | `ImqU.eo6r` | func | `(i32 i32) -> ()` |
| 81 | `ImqU.VkjT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `ImqU.lO85` | func | `(i32 i32 i32) -> ()` |
| 83 | `ImqU.lWWQ` | func | `(i32 i32 i32) -> ()` |
| 84 | `ImqU.vEl5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `ImqU.j4ik` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `ImqU.qWAo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `ImqU.yJfT` | func | `(i32 i32) -> ()` |
| 88 | `ImqU.HwSP` | func | `(i32 i32) -> ()` |
| 89 | `ImqU.wHFg` | func | `(i32 i32 i32) -> ()` |
| 90 | `ImqU.QhBE` | func | `(i32 i32 i32) -> ()` |
| 91 | `ImqU.UY4p` | func | `(i32) -> (i32)` |
| 92 | `ImqU.insR` | func | `(i32 i32) -> ()` |
| 93 | `ImqU.Idv2` | func | `(i32 i32) -> ()` |
| 94 | `ImqU.lCDo` | func | `(i32 i32 i32) -> ()` |
| 95 | `ImqU.XMrX` | func | `(i32 i32 i32) -> ()` |
| 96 | `ImqU.CE68` | func | `(i32) -> (i32)` |
| 97 | `ImqU.ntvj` | func | `(i32) -> (i32)` |
| 98 | `ImqU.IZ6s` | func | `(i32 i32) -> (i32)` |
| 99 | `ImqU.qsm7` | func | `(i32 i32) -> (i32)` |
| 100 | `ImqU.KBYD` | func | `(i32 i32) -> ()` |
| 101 | `ImqU.B72i` | func | `(i32 i32) -> ()` |
| 102 | `ImqU.Bvso` | func | `(i32 i32 i32) -> ()` |
| 103 | `ImqU.XsGj` | func | `(i32 i32 i32) -> ()` |
| 104 | `ImqU.Ruom` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `ImqU.AqO9` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `ImqU.Hryg` | func | `(i32 i32 f32) -> ()` |
| 107 | `ImqU.lNmU` | func | `(i32 i32 f32) -> ()` |
| 108 | `ImqU.YlUT` | func | `(i32 i32 i32) -> ()` |
| 109 | `ImqU.dgu3` | func | `(i32 i32 i32) -> ()` |
| 110 | `ImqU.TXfN` | func | `(i32 i32 i32) -> ()` |
| 111 | `ImqU.vpgo` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `ImqU.hWYD` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `ImqU.YPfY` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `ImqU.NTJw` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `ImqU.S0sT` | func | `(i32 i32) -> ()` |
| 116 | `ImqU.TOoZ` | func | `(i32 i32) -> ()` |
| 117 | `ImqU.Qp7X` | func | `(i32 i32) -> ()` |
| 118 | `ImqU.Otxq` | func | `(i32 i32) -> ()` |
| 119 | `ImqU.uf78` | func | `(i32) -> (i32)` |
| 120 | `ImqU.YjDA` | func | `(i32) -> (i32)` |
| 121 | `ImqU.Rl4g` | func | `(i32) -> (i32)` |
| 122 | `ImqU.Etf8` | func | `(i32) -> (i32)` |
| 123 | `ImqU.ZJqT` | func | `(i32 i32) -> ()` |
| 124 | `ImqU.OZdg` | func | `(i32 i32) -> ()` |
| 125 | `ImqU.TfpB` | func | `(i32 i32) -> ()` |
| 126 | `ImqU.Am9W` | func | `(i32 i32) -> ()` |
| 127 | `ImqU.APFx` | func | `(i32 i32) -> (i32)` |
| 128 | `ImqU.aw9W` | func | `(i32 i32) -> (i32)` |
| 129 | `ImqU.LHaD` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `ImqU.hQp6` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `ImqU.m6Bg` | func | `(i32) -> (i32)` |
| 132 | `ImqU.M0BY` | func | `(i32) -> (i32)` |
| 133 | `ImqU.O2dD` | func | `(i32 i32) -> ()` |
| 134 | `ImqU.RHN0` | func | `(i32 i32) -> ()` |
| 135 | `ImqU.gAdX` | func | `(i32) -> (i32)` |
| 136 | `ImqU.Mx8P` | func | `(i32 i32) -> ()` |
| 137 | `ImqU.Tkax` | func | `(i32 i32) -> ()` |
| 138 | `ImqU.WvNN` | func | `(i32 i32 i32) -> ()` |
| 139 | `ImqU.Vxzr` | func | `(i32 i32 i32) -> ()` |
| 140 | `ImqU.fvMI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `ImqU.eYPk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `ImqU.K6uf` | func | `(i32 i32) -> ()` |
| 143 | `ImqU.Ype4` | func | `(i32 i32 i32) -> ()` |
| 144 | `ImqU.Biyq` | func | `(i32 i32 i32) -> ()` |
| 145 | `ImqU.tOkH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `ImqU.PLf0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `ImqU.sfpI` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `ImqU.sigE` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `ImqU.Laa4` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `ImqU.M06R` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `ImqU.Nm77` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `ImqU.QUHG` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `ImqU.JRvb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `ImqU.PfMo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `ImqU.WCrr` | func | `(i32) -> (i32)` |
| 156 | `ImqU.bcoa` | func | `(i32) -> (i32)` |
| 157 | `ImqU.Qo2u` | func | `(i32) -> (i32)` |
| 158 | `ImqU.t8aE` | func | `(i32) -> (i32)` |
| 159 | `ImqU.yTN1` | func | `() -> (i32)` |
| 160 | `ImqU.xWPO` | func | `() -> (i32)` |
| 161 | `ImqU.SJew` | func | `() -> (i32)` |
| 162 | `ImqU.moBV` | func | `() -> (i32)` |
| 163 | `ImqU.q74W` | func | `(i32 i32) -> (i32)` |
| 164 | `ImqU.kTIE` | func | `(i32) -> ()` |
| 165 | `ImqU.YQSM` | func | `(i32 i32) -> (i32)` |
| 166 | `ImqU.IUOd` | func | `(i32) -> (i32)` |
| 167 | `ImqU.l6qB` | func | `(i32) -> (i32)` |
| 168 | `ImqU.HytV` | func | `(i32 i32) -> ()` |
| 169 | `ImqU.PDMW` | func | `(i32) -> (i32)` |
| 170 | `ImqU.n89i` | func | `(i32 i32) -> ()` |
| 171 | `ImqU.eeRs` | func | `(i32) -> (i32)` |
| 172 | `ImqU.hPXd` | func | `(i32) -> (i32)` |
| 173 | `ImqU.g6M5` | func | `(i32) -> ()` |
| 174 | `ImqU.r3iV` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `ImqU.HUWE` | func | `(i32) -> (i32)` |
| 176 | `ImqU.bQV0` | func | `(i32) -> (i32)` |
| 177 | `ImqU.ebim` | func | `(i32 i32) -> (i32)` |
| 178 | `ImqU.u320` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `ImqU.OZCy` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `ImqU.UTJP` | func | `(i32) -> (i32)` |
| 181 | `ImqU.wQD2` | func | `(i32) -> (i32)` |
| 182 | `ImqU.eQ2o` | func | `(i32) -> (i32)` |
| 183 | `ImqU.TThx` | func | `(i32) -> ()` |
| 184 | `ImqU.tjXp` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `ImqU.lfLI` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `ImqU.ukoB` | func | `(i32 i32) -> ()` |
| 187 | `ImqU.H02x` | func | `(i32 i32 i32) -> ()` |
| 188 | `ImqU.Zavc` | func | `(i32 i32) -> ()` |
| 189 | `ImqU.e4Ee` | func | `(i32 i32 i32) -> ()` |
| 190 | `ImqU.CojF` | func | `(i32 i32) -> ()` |
| 191 | `ImqU.QeFZ` | func | `(i32 i32) -> ()` |
| 192 | `ImqU.yNmh` | func | `(i32 i32) -> ()` |
| 193 | `ImqU.GNrl` | func | `(i32 i32) -> ()` |
| 194 | `ImqU.izqo` | func | `(i32) -> (i32)` |
| 195 | `ImqU.n7OV` | func | `(i32 i32) -> (i32)` |
| 196 | `ImqU.BHVL` | func | `(i32) -> ()` |
| 197 | `ImqU.jCVE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `ImqU.a9j6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `ImqU.Z3wU` | func | `(i32 i32) -> ()` |
| 200 | `ImqU.soRH` | func | `(i32 i32) -> ()` |
| 201 | `ImqU.fQ6k` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `ImqU.rAhB` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `ImqU.hX5Z` | func | `(i32 f32) -> ()` |
| 204 | `ImqU.Y7I2` | func | `(i32 f32) -> ()` |
| 205 | `ImqU.nwNt` | func | `(i32 i32) -> ()` |
| 206 | `ImqU.Jesi` | func | `(i32 i32) -> ()` |
| 207 | `ImqU.Igs8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `ImqU.LoQT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `ImqU.V3Fg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `ImqU.BTxA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `ImqU.RMAx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `ImqU.sMWl` | func | `(i32) -> (i32)` |
| 213 | `ImqU.Uxx8` | func | `(i32) -> (i32)` |
| 214 | `ImqU.pYM3` | func | `(i32 i32 i32) -> ()` |
| 215 | `ImqU.S4cq` | func | `(i32 i32 i32) -> ()` |
| 216 | `ImqU.pn3Y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `ImqU.FTvc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `ImqU.WIhl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `ImqU.eQgR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `ImqU.RXdI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `ImqU.mZ0n` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `ImqU.DU7m` | func | `(i32) -> (i32)` |
| 223 | `ImqU.O87G` | func | `(i32) -> (i32)` |
| 224 | `ImqU.zndu` | func | `(i32 i32) -> ()` |
| 225 | `ImqU.LoAR` | func | `(i32 i32) -> ()` |
| 226 | `ImqU.ud7i` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `ImqU.dUnl` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `ImqU.vwmT` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `ImqU.fJXX` | func | `(i32) -> (i32)` |
| 230 | `ImqU.TSxg` | func | `(i32) -> (i32)` |
| 231 | `ImqU.hTuR` | func | `(i32 i32) -> ()` |
| 232 | `ImqU.KjFU` | func | `(i32 i32) -> ()` |
| 233 | `ImqU.O5qg` | func | `(i32 i32 i32) -> ()` |
| 234 | `ImqU.VWWF` | func | `(i32 i32 i32) -> ()` |
| 235 | `ImqU.AShN` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `ImqU.qc8H` | func | `(i32) -> (i32)` |
| 237 | `ImqU.ysg3` | func | `(i32) -> (i32)` |
| 238 | `ImqU.wvCJ` | func | `(i32 i32) -> ()` |
| 239 | `ImqU.NQaA` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `ImqU.pjZi` | func | `(i32 i32) -> ()` |
| 241 | `ImqU.FUgM` | func | `(i32 i32) -> ()` |
| 242 | `ImqU.YgS5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `ImqU.cYvd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `ImqU.VvSf` | func | `(i32 i32 i32) -> ()` |
| 245 | `ImqU.gniH` | func | `(i32 i32 i32) -> ()` |
| 246 | `ImqU.Z4tf` | func | `(i32 i32) -> ()` |
| 247 | `ImqU.cnW4` | func | `(i32 i32) -> ()` |
| 248 | `ImqU.uht8` | func | `(i32 i32) -> ()` |
| 249 | `ImqU.nMNU` | func | `(i32 i32) -> ()` |
| 250 | `ImqU.OZqj` | func | `(i32 i32) -> ()` |
| 251 | `ImqU.yJkt` | func | `(i32 i32) -> ()` |
| 252 | `ImqU.rEjB` | func | `(i32 f32 f32) -> ()` |
| 253 | `ImqU.VDXJ` | func | `(i32 f32 f32) -> ()` |
| 254 | `ImqU.BiBg` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `ImqU.U8SI` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `ImqU.eNNW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `ImqU.NIn1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `ImqU.rabX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `ImqU.e2Yk` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `ImqU.zKeX` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `ImqU.yH4s` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `ImqU.Sj9d` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `ImqU.V2ZL` | func | `(i32 i32) -> ()` |
| 264 | `ImqU.ALNg` | func | `(i32 i32) -> ()` |
| 265 | `ImqU.eDSU` | func | `(i32 i32) -> ()` |
| 266 | `ImqU.wDwn` | func | `(i32 i32) -> ()` |
| 267 | `ImqU.sj4J` | func | `(i32 i32) -> ()` |
| 268 | `ImqU.TNDh` | func | `(i32 i32) -> ()` |
| 269 | `ImqU.T0WK` | func | `(i32 i32) -> ()` |
| 270 | `ImqU.ZoUR` | func | `(i32 i32) -> ()` |
| 271 | `ImqU.sgb1` | func | `(i32) -> (i32)` |
| 272 | `ImqU.B58T` | func | `(i32) -> (i32)` |
| 273 | `ImqU.ZHhV` | func | `(i32) -> (i32)` |
| 274 | `ImqU.Wzzn` | func | `(i32) -> (i32)` |
| 275 | `ImqU.x5WL` | func | `(i32) -> ()` |
| 276 | `ImqU.pjYG` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `ImqU.yJoi` | func | `(i32) -> ()` |
| 278 | `ImqU.q841` | func | `(i32 i32) -> ()` |
| 279 | `ImqU.KoPM` | func | `(i32) -> ()` |
| 280 | `ImqU.IZYa` | func | `(i32 i32) -> ()` |
| 281 | `ImqU.n9Wk` | func | `(i32) -> (i32)` |
| 282 | `ImqU.Yd5F` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `ImqU.ZS88` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `ImqU.f1Ot` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `ImqU.kHxD` | func | `(i32 i32) -> (i32)` |
| 286 | `ImqU.RCUj` | func | `(i32 i32) -> (i32)` |
| 287 | `ImqU.f328` | func | `(i32 i32) -> (i32)` |
| 288 | `ImqU.FrAe` | func | `(f64) -> (i32)` |
| 289 | `ImqU.xbaN` | func | `(i32 i32) -> (i32)` |
| 290 | `ImqU.d9CN` | func | `(i32 i32) -> (i32)` |

## Exports

183 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `DA9z` | func | 1779 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bxDu` | func | 1403 | `(i32 i32) -> (i32)` |
| `eklV` | func | 1342 | `(i32 i32 i32) -> ()` |
| `qAXT` | func | 3058 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Q9OO` | func | 1761 | `(i32 i32 i32 i32 i32) -> ()` |
| `gFtL` | func | 757 | `(i32 i32) -> (i32)` |
| `MisB` | func | 3273 | `(i32 i32) -> (i32)` |
| `C1xh` | func | 2630 | `(i32 i32 i32 i32) -> (i32)` |
| `BBXN` | func | 3285 | `(i32 i32) -> ()` |
| `kWG5` | func | 1310 | `(i32 i32 i32 i32) -> (i32)` |
| `CB7V` | func | 2748 | `(i32) -> (i32)` |
| `ruSC` | func | 2750 | `(i32 i32) -> ()` |
| `pEjv` | func | 2858 | `(i32 i32) -> ()` |
| `ChTy` | func | 3311 | `(i32 i32) -> (i32 i32)` |
| `ldcb` | func | 2218 | `(i32 f64) -> (i32)` |
| `YfVz` | func | 3335 | `() -> (i32 i32)` |
| `LZ30` | func | 1651 | `(i32 f64) -> (f64)` |
| `HRGk` | func | 951 | `(i32 i32) -> (i32)` |
| `QqA1` | func | 1853 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `QUpq` | func | 1520 | `(i32 i32) -> (i32)` |
| `p5AA` | func | 807 | `(i32 i32 i32) -> (i32)` |
| `KQ4g` | func | 2943 | `(i32 i32 i32) -> (i32)` |
| `k1id` | func | 2737 | `(i32) -> (i32)` |
| `Ud4C` | func | 2730 | `(i32) -> (f64)` |
| `VCGX` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `VUJ1` | func | 1385 | `(i32) -> (i32)` |
| `u1gx` | func | 2747 | `(i32 i32 i32) -> (i32)` |
| `F6OG` | func | 1903 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `m2Qi` | func | 3439 | `() -> ()` |
| `mJwh` | func | 2532 | `(i32 i32) -> ()` |
| `IKQq` | func | 1778 | `(i32 i32 i32 i32) -> (i32)` |
| `JoIl` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `r0SL` | func | 1418 | `(i32) -> (i32)` |
| `OUBk` | func | 3361 | `(i32 i32 i32 i32) -> ()` |
| `Eqz7` | func | 3371 | `(i32 i32 i32) -> ()` |
| `hk7b` | func | 1810 | `(i32) -> ()` |
| `VSCP` | func | 1974 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CKDy` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `fH8k` | func | 2413 | `(i32 i32) -> (i32)` |
| `OqmC` | func | 3324 | `(i32) -> (i32 i32)` |
| `frAu` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RkPB` | func | 2502 | `(i32 i32) -> ()` |
| `MPs3` | func | 3398 | `() -> (i32)` |
| `ONXb` | func | 2463 | `(i32 f64) -> (i32)` |
| `Nya1` | func | 3304 | `(i32 i32 i32) -> (i32 i32)` |
| `qGb2` | func | 3507 | `() -> (i32)` |
| `yTSt` | func | 1731 | `(i32 f64 f64 f64) -> (i32)` |
| `JBWD` | func | 2041 | `(i32 i32 f64 f64 f64) -> ()` |
| `tkQz` | func | 2733 | `(i32) -> (i32)` |
| `kNtC` | func | 3489 | `() -> (f64)` |
| `SFB8` | func | 1560 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `nOZG` | func | 952 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `XX2l` | func | 3372 | `(i32 i32) -> ()` |
| `bXy3` | func | 2128 | `(i32) -> (i32)` |
| `GEEa` | func | 969 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `arjs` | func | 745 | `(i32) -> (i32)` |
| `giML` | func | 2746 | `(i32) -> ()` |
| `MuUm` | func | 2731 | `(i32) -> (i32)` |
| `G6ZB` | func | 1608 | `(i32 i32 i32 i32) -> (i32)` |
| `CJHG` | func | 2235 | `(i32 f64 f64 f64) -> (i32)` |
| `UbPs` | func | 2660 | `(i32 i32 f64) -> ()` |
| `IxxY` | func | 3279 | `(i32 i32 i32 i32) -> (i32)` |
| `li5K` | func | 2508 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `fW3r` | func | 2745 | `(i32 i32) -> ()` |
| `ivUp` | func | 744 | `(f64) -> (f64)` |
| `t4vK` | func | 3337 | `() -> (i32 i32)` |
| `Zacn` | func | 1918 | `(i32 i32) -> (i32)` |
| `aOPq` | func | 2369 | `(i32 f64) -> (i32)` |
| `VgL8` | func | 2584 | `(i32 i32) -> (i32)` |
| `JgFj` | func | 2380 | `(i32 i32) -> (i32)` |
| `NmVn` | func | 2859 | `() -> (i32)` |
| `BAcK` | func | 3320 | `(i32) -> (i32 i32)` |
| `e0s3` | func | 722 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `o55k` | func | 3447 | `(i32) -> ()` |
| `yZKH` | func | 1647 | `(i32 i32) -> (i32)` |
| `atwD` | func | 2712 | `(i32 i32) -> ()` |
| `EjgG` | func | 1715 | `(i32 i32) -> (i32)` |
| `m8gK` | func | 3315 | `(i32 i32) -> (i32 i32)` |
| `bCAS` | func | 2615 | `(i32 i32) -> (i32)` |
| `epEm` | func | 2060 | `(i32 i32) -> (i32)` |
| `AfSn` | func | 1309 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `FQZn` | func | 3310 | `(i32 i32) -> (i32 i32)` |
| `jSNw` | func | 3494 | `(i32) -> (i32)` |
| `YVSD` | func | 1617 | `(i32 i32) -> (i32)` |
| `KBxD` | func | 1703 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IH1U` | func | 2739 | `(i32) -> (i32)` |
| `T1xq` | func | 2770 | `(i32) -> (i32)` |
| `SqfJ` | func | 3321 | `(i32) -> (i32 i32)` |
| `SLfK` | func | 3519 | `() -> (i32)` |
| `VOQi` | func | 2771 | `(i32) -> (i32)` |
| `U0RY` | func | 3312 | `(i32 i32) -> (i32 i32)` |
| `S7kq` | func | 1563 | `() -> (i32)` |
| `gPLT` | func | 2929 | `(i32 i32) -> ()` |
| `MmKW` | func | 2732 | `(i32) -> (i32)` |
| `hhTi` | func | 2762 | `(i32 i32) -> (i32)` |
| `mw3H` | func | 2773 | `(i32 i32) -> ()` |
| `Fakg` | func | 2499 | `(i32 i32 i32 i32 i32) -> ()` |
| `yRuP` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `A9ut` | func | 2736 | `(i32) -> (i32)` |
| `MVTp` | func | 2582 | `(i32 i32) -> (i32)` |
| `kqAm` | func | 2804 | `(i32 i32) -> ()` |
| `XWu9` | func | 2048 | `(i32 i32) -> ()` |
| `RySf` | func | 927 | `(i32 i32) -> (i32)` |
| `Hinn` | func | 2679 | `(i32) -> (i32)` |
| `ro29` | func | 3495 | `(i32) -> ()` |
| `AB57` | func | 1446 | `(i32 i32 i32) -> (i32)` |
| `g7sD` | func | 2659 | `(i32) -> (i32)` |
| `gLrX` | func | 2069 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ZvCp` | func | 1197 | `(i32 i32) -> ()` |
| `iEfq` | func | 2749 | `(i32) -> (i32)` |
| `FgA5` | global | 2 | `` |
| `gicd` | func | 2256 | `(i32 i32) -> ()` |
| `Pha7` | func | 1398 | `(i32) -> ()` |
| `aKSb` | func | 1897 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `T2E8` | func | 994 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lCqJ` | func | 2820 | `(i32) -> ()` |
| `dOJP` | func | 1648 | `(i32 i32) -> (i32)` |
| `j70A` | func | 3251 | `() -> ()` |
| `Qr8U` | func | 2015 | `(i32 i32 i32 i32) -> (i32)` |
| `s0mo` | func | 2585 | `(i32 i32) -> (i32)` |
| `BhYx` | global | 1 | `` |
| `WYV0` | func | 3140 | `(i32) -> (f64)` |
| `fuIV` | func | 1727 | `(i32 i32) -> ()` |
| `PHs3` | func | 3336 | `() -> (i32 i32)` |
| `nv5A` | func | 2738 | `(i32) -> (i32)` |
| `tIFZ` | func | 1196 | `(i32 i32) -> (i32)` |
| `tWgh` | func | 3120 | `(i32) -> (i32)` |
| `UdRj` | func | 3505 | `() -> (i32)` |
| `B1we` | func | 1988 | `(i32 f64) -> (f64)` |
| `eTxJ` | func | 1377 | `(i32) -> (i32)` |
| `Q2be` | func | 2342 | `(i32) -> (i32)` |
| `IeXB` | func | 3429 | `(i32 i32 i32) -> ()` |
| `X0Jw` | func | 2734 | `(i32) -> (i32)` |
| `qnjK` | func | 1635 | `(i32 i32) -> (i32)` |
| `qe5I` | func | 2283 | `(i32 i32 f64) -> ()` |
| `vcUT` | func | 1431 | `(i32 i32) -> (i32)` |
| `qoSk` | func | 2364 | `(i32 i32) -> ()` |
| `HABQ` | func | 1661 | `(i32 i32 i32) -> (i32)` |
| `BO2g` | func | 2772 | `(i32) -> (i32)` |
| `xVAK` | func | 3520 | `() -> (i32)` |
| `iKhj` | func | 604 | `(i32 i32 i32) -> (i32)` |
| `aJeR` | func | 2761 | `(i32 i32) -> (i32)` |
| `GZ36` | func | 2190 | `(i32 i32) -> ()` |
| `k6V7` | func | 3051 | `(i32) -> (i32)` |
| `tbCs` | func | 2583 | `(i32 i32) -> (i32)` |
| `W2nG` | func | 2735 | `(i32) -> (i32)` |
| `yPsI` | func | 2150 | `(i32) -> (i32)` |
| `nBnP` | func | 1604 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OMki` | func | 2725 | `() -> (i32)` |
| `Qt3G` | func | 1685 | `(i32 i32 i32 i32) -> (i32)` |
| `ZTKZ` | func | 3316 | `(i32 i32) -> (i32 i32)` |
| `MhSQ` | func | 3323 | `(i32) -> (i32 i32)` |
| `rW7w` | func | 2075 | `(i32) -> ()` |
| `AeGP` | func | 2941 | `(i32 i32) -> ()` |
| `ILmE` | func | 909 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `HsNn` | func | 2713 | `(i32) -> (i32)` |
| `nsCP` | func | 2257 | `(i32 i32) -> (i32)` |
| `WbJ4` | func | 3322 | `(i32) -> (i32 i32)` |
| `a7s0` | func | 3305 | `(i32 i32 i32) -> (i32 i32)` |
| `KR2N` | func | 3325 | `(i32) -> (i32 i32)` |
| `JluM` | func | 3093 | `(i32) -> ()` |
| `uyuW` | func | 1994 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ewHP` | func | 3449 | `(i32) -> ()` |
| `Vq3t` | func | 621 | `(i32 i32) -> (i32)` |
| `ZEml` | func | 3313 | `(i32 i32) -> (i32 i32)` |
| `b8Yy` | func | 1987 | `() -> (i32)` |
| `X9Ch` | func | 785 | `(i32 i32 i32 i32) -> (i32)` |
| `ZEQa` | func | 3438 | `(i32) -> ()` |
| `FhiD` | func | 2839 | `(i32) -> ()` |
| `Nz2l` | func | 2751 | `(i32) -> (i32)` |
| `AXyx` | func | 2577 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SphF` | func | 2637 | `(i32) -> (f64)` |
| `lcq2` | func | 3323 | `(i32) -> (i32 i32)` |
| `kLWg` | func | 2151 | `(i32 i32 i32 i32) -> ()` |
| `H5Qy` | func | 3082 | `(i32) -> (i32)` |
| `quW6` | func | 420 | `(i32 f64 i32) -> (i32)` |
| `BFCd` | func | 2438 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HaFa` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `lKSD` | func | 2760 | `(i32) -> (i32)` |
| `fRcT` | func | 710 | `(i32 i32) -> (i32)` |
| `rIYP` | func | 3314 | `(i32 i32) -> (i32 i32)` |
| `tcf7` | func | 3072 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 812 · max 812
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2244912, `i32` = i32.const 2245620

## Functions

- 3,239 bodies · 4,540,646 code bytes · avg 1.4 KB
- instruction scan: 3,239 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 174 |
| <= 64 bytes | 117 |
| <= 128 bytes | 271 |
| <= 256 bytes | 410 |
| <= 512 bytes | 779 |
| <= 1024 bytes | 655 |
| <= 2048 bytes | 456 |
| <= 4096 bytes | 203 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,498 | 90,819 | local.get×26711, i32.const×9980, i32.load×5720, local.set×4979, local.tee×4710 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,744 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,553 | 9,762 | local.get×2803, i32.const×1194, local.set×567, i32.add×527, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,274 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 27 | `(i32 i32 i32 i32) -> (i32)` | 74 | 31,505 | 14,362 | local.get×3885, i32.const×1754, local.set×787, i32.load×741, end×669 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 215 | `(i32 i32) -> ()` | 10 | 39,074 | 18,885 | local.get×6688, i32.load×1844, i32.const×1411, end×1198, i32.add×1075 |
| 237 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 791 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1769 | `(i32 i32) -> (i32)` | 180 | 65,115 | 23,160 | local.get×7983, i32.const×2780, i64.store×2612, i64.load×1554, i64.const×1278 |
| 2230 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2679 | `(i32 i32) -> ()` | 406 | 150,035 | 67,217 | local.get×19305, i32.const×8365, local.set×3976, i32.load×3249, end×2889 |
| 3183 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3184 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3207 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursively|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 605,445 |
| `i32.const` | 254,446 |
| `local.tee` | 109,992 |
| `local.set` | 106,668 |
| `i32.load` | 103,841 |
| `i32.add` | 97,326 |
| `end` | 89,075 |
| `br_if` | 73,375 |
| `i32.store` | 51,544 |
| `block` | 41,916 |
| `i64.store` | 36,886 |
| `i64.const` | 36,301 |
| `if` | 34,019 |
| `call` | 32,988 |
| `i64.load` | 27,074 |
| `i32.sub` | 26,793 |
| `br` | 26,228 |
| `i32.eqz` | 22,415 |
| `i32.and` | 19,224 |
| `select` | 19,142 |
| `i32.shl` | 18,413 |
| `i32.load8_u` | 18,194 |
| `i32.ne` | 18,150 |
| `i32.eq` | 16,118 |
| `i32.store8` | 14,217 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,239/3,239 (degraded: 0)
