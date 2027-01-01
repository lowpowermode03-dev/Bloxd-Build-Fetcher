# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `uvb2m.710711b0` · analyzed 2027-01-01T22:02:11+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.378000f2dcbfa8096586.wasm
> 5,626,298 bytes (5.4 MB) · sha256 `3e314163de91428b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `15e9c4d1071e3e92.11712` → `027de84b0ef3adbf.11712` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/186 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,278 / 291 |
| Exports / imports | 186 / 292 |
| Code bytes (function bodies) | 4,565,963 (4.4 MB) |
| Total local variables | 34,912 |
| Instructions (scanable bodies) | 2,136,425 |
| Data segments / bytes | 4,627 / 1,005,156 |
| Element segments / entries | 1 / 828 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `027de84b0ef3adbf.11712` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,639 | 191 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,343 | 3278 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,663 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,571,988 | 3278 |
| 11 | data | 1,042,562 | 4627 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `oI1x.pwZR` | memory | `[128..14648]` |
| 0 | `oI1x.zBKi` | func | `(i32) -> (f64)` |
| 1 | `oI1x.OCKc` | func | `(i32 i32) -> (i32)` |
| 2 | `oI1x.oiyV` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `oI1x.NsHC` | func | `(i32) -> ()` |
| 4 | `oI1x.hSTD` | func | `(i32) -> (i32)` |
| 5 | `oI1x.EOFx` | func | `(i32 i32 i32) -> ()` |
| 6 | `oI1x.d8C9` | func | `(i32) -> (i32)` |
| 7 | `oI1x.s9XY` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `oI1x.HyDc` | func | `(i32) -> (i32)` |
| 9 | `oI1x.a2eI` | func | `(i32 i32) -> ()` |
| 10 | `oI1x.HBKW` | func | `(i32 i32) -> ()` |
| 11 | `oI1x.VuvJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `oI1x.KfEH` | func | `(i32 i32) -> (i32)` |
| 13 | `oI1x.n3Gg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `oI1x.LMqW` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `oI1x.nUOX` | func | `(i32) -> (i32)` |
| 16 | `oI1x.pMWl` | func | `(i32 i32) -> (i32)` |
| 17 | `oI1x.IrTQ` | func | `(i32 i32) -> (i32)` |
| 18 | `oI1x.Tkrl` | func | `(i32 i32) -> ()` |
| 19 | `oI1x.vJn3` | func | `(i32) -> (i32)` |
| 20 | `oI1x.xjcj` | func | `(i32) -> (i32)` |
| 21 | `oI1x.UeoE` | func | `(i32) -> (i32)` |
| 22 | `oI1x.CNKb` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `oI1x.tx8X` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `oI1x.siht` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `oI1x.sxxm` | func | `(i32) -> ()` |
| 26 | `oI1x.Llbi` | func | `(i32 i32) -> ()` |
| 27 | `oI1x.J489` | func | `(i32 i32) -> ()` |
| 28 | `oI1x.ffBN` | func | `(i32 i32) -> (i32)` |
| 29 | `oI1x.HgQE` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `oI1x.YDrL` | func | `(i32) -> (i32)` |
| 31 | `oI1x.wgiz` | func | `(i32 i32) -> ()` |
| 32 | `oI1x.dHaA` | func | `(i32) -> (i32)` |
| 33 | `oI1x.b7Xt` | func | `(i32) -> (i32)` |
| 34 | `oI1x.h2xc` | func | `() -> (f64)` |
| 35 | `oI1x.ZQ8f` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `oI1x.lizq` | func | `(i32) -> (i32)` |
| 37 | `oI1x.PkIm` | func | `(i32) -> (i32)` |
| 38 | `oI1x.dqXL` | func | `(i32) -> (i32)` |
| 39 | `oI1x.gNX3` | func | `(i32 i32) -> (i32)` |
| 40 | `oI1x.bfab` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `oI1x.KBvc` | func | `(i32) -> (i32)` |
| 42 | `oI1x.faE8` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `oI1x.OKRI` | func | `(i32) -> (i32)` |
| 44 | `oI1x.OkHw` | func | `(i32 i32) -> ()` |
| 45 | `oI1x.o9vn` | func | `(i32 i32) -> (i32)` |
| 46 | `oI1x.cAZv` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `oI1x.hqmi` | func | `(i32) -> (i32)` |
| 48 | `oI1x.lI4F` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `oI1x.Q7Th` | func | `(i32) -> ()` |
| 50 | `oI1x.UnFZ` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `oI1x.E4Iu` | func | `() -> (i32)` |
| 52 | `oI1x.yL79` | func | `(i32 i32 i32) -> ()` |
| 53 | `oI1x.qf5a` | func | `(i32 i32) -> ()` |
| 54 | `oI1x.RcyQ` | func | `(i32 i32) -> ()` |
| 55 | `oI1x.N2V3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `oI1x.Gobu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `oI1x.wZEO` | func | `(i32 f32 f32) -> ()` |
| 58 | `oI1x.KbyK` | func | `(i32 f32 f32) -> ()` |
| 59 | `oI1x.RGZj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `oI1x.c6iM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `oI1x.Yfhm` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `oI1x.MpLB` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `oI1x.DWfZ` | func | `(i32 i32 i32) -> ()` |
| 64 | `oI1x.pI6j` | func | `(i32 i32 i32) -> ()` |
| 65 | `oI1x.WjiN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `oI1x.TVMQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `oI1x.qz7T` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `oI1x.WQAw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `oI1x.qikl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `oI1x.y1r3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `oI1x.gTbY` | func | `(i32) -> (i32)` |
| 72 | `oI1x.SU9s` | func | `(i32) -> ()` |
| 73 | `oI1x.G4ri` | func | `(i32) -> (i32)` |
| 74 | `oI1x.AMjd` | func | `(i32 i32) -> (i32)` |
| 75 | `oI1x.ohFM` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `oI1x.GhB7` | func | `(i32 i32 i32) -> ()` |
| 77 | `oI1x.gagH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `oI1x.RcPs` | func | `() -> (f64)` |
| 79 | `oI1x.RFOV` | func | `() -> (f64)` |
| 80 | `oI1x.rxlr` | func | `(i32 i32) -> ()` |
| 81 | `oI1x.ictI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `oI1x.HUFE` | func | `(i32 i32 i32) -> ()` |
| 83 | `oI1x.p8W3` | func | `(i32 i32 i32) -> ()` |
| 84 | `oI1x.yQpy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `oI1x.vrbe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `oI1x.UIZ7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `oI1x.mzp7` | func | `(i32 i32) -> ()` |
| 88 | `oI1x.PwnA` | func | `(i32 i32) -> ()` |
| 89 | `oI1x.iXeJ` | func | `(i32 i32 i32) -> ()` |
| 90 | `oI1x.Eef8` | func | `(i32 i32 i32) -> ()` |
| 91 | `oI1x.b3DG` | func | `(i32) -> (i32)` |
| 92 | `oI1x.MBH0` | func | `(i32 i32) -> ()` |
| 93 | `oI1x.drQs` | func | `(i32 i32) -> ()` |
| 94 | `oI1x.D7sN` | func | `(i32 i32 i32) -> ()` |
| 95 | `oI1x.qWMT` | func | `(i32 i32 i32) -> ()` |
| 96 | `oI1x.PlWU` | func | `(i32) -> (i32)` |
| 97 | `oI1x.MvOa` | func | `(i32) -> (i32)` |
| 98 | `oI1x.BGe7` | func | `(i32 i32) -> (i32)` |
| 99 | `oI1x.ckoG` | func | `(i32 i32) -> (i32)` |
| 100 | `oI1x.nwch` | func | `(i32 i32) -> ()` |
| 101 | `oI1x.f3CI` | func | `(i32 i32) -> ()` |
| 102 | `oI1x.Gl6n` | func | `(i32 i32 i32) -> ()` |
| 103 | `oI1x.pg4w` | func | `(i32 i32 i32) -> ()` |
| 104 | `oI1x.KNjr` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `oI1x.AZo2` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `oI1x.ptfT` | func | `(i32 i32 f32) -> ()` |
| 107 | `oI1x.vSGD` | func | `(i32 i32 f32) -> ()` |
| 108 | `oI1x.G6mm` | func | `(i32 i32 i32) -> ()` |
| 109 | `oI1x.fAt0` | func | `(i32 i32 i32) -> ()` |
| 110 | `oI1x.ARe8` | func | `(i32 i32 i32) -> ()` |
| 111 | `oI1x.u25o` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `oI1x.n7oJ` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `oI1x.yOFa` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `oI1x.gawJ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `oI1x.TWRo` | func | `(i32 i32) -> ()` |
| 116 | `oI1x.qkCd` | func | `(i32 i32) -> ()` |
| 117 | `oI1x.kc4u` | func | `(i32 i32) -> ()` |
| 118 | `oI1x.b63C` | func | `(i32 i32) -> ()` |
| 119 | `oI1x.Cl4L` | func | `(i32) -> (i32)` |
| 120 | `oI1x.ORKW` | func | `(i32) -> (i32)` |
| 121 | `oI1x.TaEv` | func | `(i32) -> (i32)` |
| 122 | `oI1x.VjAw` | func | `(i32) -> (i32)` |
| 123 | `oI1x.bnxe` | func | `(i32 i32) -> ()` |
| 124 | `oI1x.yCmA` | func | `(i32 i32) -> ()` |
| 125 | `oI1x.O7aQ` | func | `(i32 i32) -> ()` |
| 126 | `oI1x.v48n` | func | `(i32 i32) -> ()` |
| 127 | `oI1x.uG1s` | func | `(i32 i32) -> (i32)` |
| 128 | `oI1x.Iqy5` | func | `(i32 i32) -> (i32)` |
| 129 | `oI1x.SIuD` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `oI1x.mRdT` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `oI1x.Vt6H` | func | `(i32) -> (i32)` |
| 132 | `oI1x.x5VR` | func | `(i32) -> (i32)` |
| 133 | `oI1x.VREw` | func | `(i32 i32) -> ()` |
| 134 | `oI1x.libW` | func | `(i32 i32) -> ()` |
| 135 | `oI1x.CzOe` | func | `(i32) -> (i32)` |
| 136 | `oI1x.In2k` | func | `(i32 i32) -> ()` |
| 137 | `oI1x.g1k5` | func | `(i32 i32) -> ()` |
| 138 | `oI1x.frYo` | func | `(i32 i32 i32) -> ()` |
| 139 | `oI1x.Lwt7` | func | `(i32 i32 i32) -> ()` |
| 140 | `oI1x.WJ7Q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `oI1x.dVvb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `oI1x.LldM` | func | `(i32 i32) -> ()` |
| 143 | `oI1x.RGNy` | func | `(i32 i32 i32) -> ()` |
| 144 | `oI1x.hGSc` | func | `(i32 i32 i32) -> ()` |
| 145 | `oI1x.r4Qn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `oI1x.FBMV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `oI1x.I3D1` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `oI1x.kuHS` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `oI1x.A9Qc` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `oI1x.GOhx` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `oI1x.yFTN` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `oI1x.nQJk` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `oI1x.EoBD` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `oI1x.tIJ8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `oI1x.d5Oz` | func | `(i32) -> (i32)` |
| 156 | `oI1x.eXlA` | func | `(i32) -> (i32)` |
| 157 | `oI1x.iWdJ` | func | `(i32) -> (i32)` |
| 158 | `oI1x.xGOX` | func | `(i32) -> (i32)` |
| 159 | `oI1x.EO32` | func | `() -> (i32)` |
| 160 | `oI1x.VlXt` | func | `() -> (i32)` |
| 161 | `oI1x.YeXq` | func | `() -> (i32)` |
| 162 | `oI1x.e5L6` | func | `() -> (i32)` |
| 163 | `oI1x.hC9F` | func | `(i32 i32) -> (i32)` |
| 164 | `oI1x.iaKV` | func | `(i32) -> ()` |
| 165 | `oI1x.Z4Tf` | func | `(i32 i32) -> (i32)` |
| 166 | `oI1x.vFyy` | func | `(i32) -> (i32)` |
| 167 | `oI1x.OIxY` | func | `(i32) -> (i32)` |
| 168 | `oI1x.l1Pp` | func | `(i32 i32) -> ()` |
| 169 | `oI1x.C1ad` | func | `(i32) -> (i32)` |
| 170 | `oI1x.CAjP` | func | `(i32 i32) -> ()` |
| 171 | `oI1x.e57m` | func | `(i32) -> (i32)` |
| 172 | `oI1x.C6QT` | func | `(i32) -> (i32)` |
| 173 | `oI1x.Znnb` | func | `(i32) -> ()` |
| 174 | `oI1x.n5g7` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `oI1x.ltFO` | func | `(i32) -> (i32)` |
| 176 | `oI1x.Yc7K` | func | `(i32) -> (i32)` |
| 177 | `oI1x.n228` | func | `(i32 i32) -> (i32)` |
| 178 | `oI1x.nvMK` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `oI1x.l1EC` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `oI1x.GBZR` | func | `(i32) -> (i32)` |
| 181 | `oI1x.eBt9` | func | `(i32) -> (i32)` |
| 182 | `oI1x.HozT` | func | `(i32) -> (i32)` |
| 183 | `oI1x.XpRl` | func | `(i32) -> ()` |
| 184 | `oI1x.Y0Nh` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `oI1x.KxhS` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `oI1x.oEfW` | func | `(i32 i32) -> ()` |
| 187 | `oI1x.uv57` | func | `(i32 i32 i32) -> ()` |
| 188 | `oI1x.eUzh` | func | `(i32 i32) -> ()` |
| 189 | `oI1x.zTmx` | func | `(i32 i32 i32) -> ()` |
| 190 | `oI1x.S7R1` | func | `(i32 i32) -> ()` |
| 191 | `oI1x.JtgK` | func | `(i32 i32) -> ()` |
| 192 | `oI1x.hQWU` | func | `(i32 i32) -> ()` |
| 193 | `oI1x.PzAz` | func | `(i32 i32) -> ()` |
| 194 | `oI1x.xq0R` | func | `(i32) -> (i32)` |
| 195 | `oI1x.ldR8` | func | `(i32 i32) -> (i32)` |
| 196 | `oI1x.AlLZ` | func | `(i32) -> ()` |
| 197 | `oI1x.cnUP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `oI1x.KXxA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `oI1x.WPgF` | func | `(i32 i32) -> ()` |
| 200 | `oI1x.sTyf` | func | `(i32 i32) -> ()` |
| 201 | `oI1x.I11l` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `oI1x.m6Bc` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `oI1x.RMex` | func | `(i32 f32) -> ()` |
| 204 | `oI1x.M9qV` | func | `(i32 f32) -> ()` |
| 205 | `oI1x.z0JI` | func | `(i32 i32) -> ()` |
| 206 | `oI1x.nMyU` | func | `(i32 i32) -> ()` |
| 207 | `oI1x.oeDU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `oI1x.bS8V` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `oI1x.U7fn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `oI1x.ESJy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `oI1x.JckR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `oI1x.vVsX` | func | `(i32) -> (i32)` |
| 213 | `oI1x.kkSl` | func | `(i32) -> (i32)` |
| 214 | `oI1x.J4hi` | func | `(i32 i32 i32) -> ()` |
| 215 | `oI1x.IwUM` | func | `(i32 i32 i32) -> ()` |
| 216 | `oI1x.GGvG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `oI1x.Qflg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `oI1x.meyq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `oI1x.xfvI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `oI1x.hHQ8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `oI1x.Hzyn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `oI1x.jiFf` | func | `(i32) -> (i32)` |
| 223 | `oI1x.xOWo` | func | `(i32) -> (i32)` |
| 224 | `oI1x.zo5a` | func | `(i32 i32) -> ()` |
| 225 | `oI1x.nUEY` | func | `(i32 i32) -> ()` |
| 226 | `oI1x.ZUNg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `oI1x.n8CP` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `oI1x.Dkia` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `oI1x.VeJr` | func | `(i32) -> (i32)` |
| 230 | `oI1x.YlsG` | func | `(i32) -> (i32)` |
| 231 | `oI1x.QNJB` | func | `(i32 i32) -> ()` |
| 232 | `oI1x.Fgu6` | func | `(i32 i32) -> ()` |
| 233 | `oI1x.m6Y3` | func | `(i32 i32 i32) -> ()` |
| 234 | `oI1x.VRst` | func | `(i32 i32 i32) -> ()` |
| 235 | `oI1x.Eant` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `oI1x.mw6s` | func | `(i32) -> (i32)` |
| 237 | `oI1x.A3n4` | func | `(i32) -> (i32)` |
| 238 | `oI1x.IAzg` | func | `(i32 i32) -> ()` |
| 239 | `oI1x.NLb3` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `oI1x.pcdO` | func | `(i32 i32) -> ()` |
| 241 | `oI1x.d0BM` | func | `(i32 i32) -> ()` |
| 242 | `oI1x.BL4E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `oI1x.WYk9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `oI1x.ZZSZ` | func | `(i32 i32 i32) -> ()` |
| 245 | `oI1x.NIhl` | func | `(i32 i32 i32) -> ()` |
| 246 | `oI1x.u4eb` | func | `(i32 i32) -> ()` |
| 247 | `oI1x.EUDw` | func | `(i32 i32) -> ()` |
| 248 | `oI1x.VFiA` | func | `(i32 i32) -> ()` |
| 249 | `oI1x.sWVE` | func | `(i32 i32) -> ()` |
| 250 | `oI1x.CpjG` | func | `(i32 i32) -> ()` |
| 251 | `oI1x.ddj6` | func | `(i32 i32) -> ()` |
| 252 | `oI1x.KSiH` | func | `(i32 f32 f32) -> ()` |
| 253 | `oI1x.Dw5O` | func | `(i32 f32 f32) -> ()` |
| 254 | `oI1x.cMdT` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `oI1x.VuFP` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `oI1x.tUmP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `oI1x.T0AH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `oI1x.rL1r` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `oI1x.IdLe` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `oI1x.iENx` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `oI1x.arYV` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `oI1x.Dlz3` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `oI1x.x9YJ` | func | `(i32 i32) -> ()` |
| 264 | `oI1x.krXx` | func | `(i32 i32) -> ()` |
| 265 | `oI1x.jvGU` | func | `(i32 i32) -> ()` |
| 266 | `oI1x.Anuu` | func | `(i32 i32) -> ()` |
| 267 | `oI1x.KRk9` | func | `(i32 i32) -> ()` |
| 268 | `oI1x.lxi0` | func | `(i32 i32) -> ()` |
| 269 | `oI1x.AwGM` | func | `(i32 i32) -> ()` |
| 270 | `oI1x.VOZ2` | func | `(i32 i32) -> ()` |
| 271 | `oI1x.QL89` | func | `(i32) -> (i32)` |
| 272 | `oI1x.adSM` | func | `(i32) -> (i32)` |
| 273 | `oI1x.rUwy` | func | `(i32) -> (i32)` |
| 274 | `oI1x.g3wK` | func | `(i32) -> (i32)` |
| 275 | `oI1x.HIJJ` | func | `(i32) -> ()` |
| 276 | `oI1x.QIbK` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `oI1x.RAM1` | func | `(i32) -> ()` |
| 278 | `oI1x.aew2` | func | `(i32 i32) -> ()` |
| 279 | `oI1x.UmVT` | func | `(i32) -> ()` |
| 280 | `oI1x.B8F4` | func | `(i32 i32) -> ()` |
| 281 | `oI1x.fShP` | func | `(i32) -> (i32)` |
| 282 | `oI1x.Bcum` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `oI1x.lhs9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `oI1x.XDzn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `oI1x.bWLH` | func | `(i32 i32) -> (i32)` |
| 286 | `oI1x.uFlQ` | func | `(i32 i32) -> (i32)` |
| 287 | `oI1x.sizV` | func | `(i32 i32) -> (i32)` |
| 288 | `oI1x.ycDI` | func | `(f64) -> (i32)` |
| 289 | `oI1x.BGvM` | func | `(i32 i32) -> (i32)` |
| 290 | `oI1x.X89N` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `pvbj` | func | 3111 | `(i32) -> (i32)` |
| `F2X1` | func | 1660 | `(i32 i32) -> (i32)` |
| `civV` | func | 998 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MoDH` | func | 3410 | `(i32 i32) -> ()` |
| `pjHV` | func | 1395 | `(i32) -> (i32)` |
| `BXSv` | func | 3347 | `(i32 i32) -> (i32 i32)` |
| `G5go` | func | 1647 | `(i32 i32) -> (i32)` |
| `teJd` | func | 3559 | `() -> (i32)` |
| `OUCJ` | func | 2607 | `(i32 i32) -> (i32)` |
| `sTYJ` | func | 3373 | `() -> (i32 i32)` |
| `CT1m` | func | 3362 | `(i32) -> (i32 i32)` |
| `wT8F` | func | 2055 | `(i32 i32 f64 f64 f64) -> ()` |
| `XbW8` | func | 688 | `(i32) -> (i32)` |
| `KtpH` | func | 3080 | `(i32) -> (i32)` |
| `fmy2` | func | 1629 | `(i32 i32) -> (i32)` |
| `NEk0` | func | 725 | `(i32 i32) -> (i32)` |
| `VV7Z` | func | 2749 | `() -> (i32)` |
| `O3hY` | func | 1599 | `(i32 i32 i32 i32) -> ()` |
| `ufm4` | func | 1620 | `(i32 i32 i32 i32) -> (i32)` |
| `Oqmq` | func | 3357 | `(i32) -> (i32 i32)` |
| `OxOV` | func | 2167 | `(i32) -> (i32)` |
| `Ijbj` | func | 1530 | `(i32 i32) -> (i32)` |
| `qBu1` | func | 1616 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `P2j0` | func | 1793 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v0WL` | func | 1454 | `(i32 i32 i32) -> (i32)` |
| `UW2X` | func | 1932 | `(i32 i32) -> (i32)` |
| `RYNa` | func | 2786 | `(i32 i32) -> (i32)` |
| `Mb9p` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `sli4` | func | 2388 | `(i32 i32) -> ()` |
| `YuAn` | func | 2771 | `(i32 i32 i32) -> (i32)` |
| `ib2q` | func | 1409 | `(i32) -> ()` |
| `PCXQ` | func | 2601 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `VFde` | func | 1503 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ja6R` | func | 3360 | `(i32) -> (i32 i32)` |
| `ETSq` | func | 2464 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bMCL` | func | 2795 | `(i32) -> (i32)` |
| `KLOb` | func | 2145 | `(i32) -> (i32)` |
| `W8sy` | func | 1910 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cKyb` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `GjpT` | func | 1775 | `(i32 i32 i32 i32 i32) -> ()` |
| `bBku` | func | 2306 | `(i32 i32 f64) -> ()` |
| `OFFp` | func | 974 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `KSV6` | func | 2557 | `(i32 i32) -> ()` |
| `KryD` | func | 1387 | `(i32) -> (i32)` |
| `y6cX` | func | 2498 | `(i32) -> (i32)` |
| `w8jy` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `AUox` | func | 2683 | `(i32) -> (i32)` |
| `fk0W` | func | 1205 | `(i32 i32) -> ()` |
| `ol3M` | global | 1 | `` |
| `iuMq` | func | 2091 | `(i32) -> ()` |
| `ECbX` | func | 2405 | `(i32 i32) -> (i32)` |
| `vf78` | func | 2609 | `(i32 i32) -> (i32)` |
| `AhAd` | func | 3533 | `(i32) -> (i32)` |
| `hP1b` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `EeWx` | func | 3409 | `(i32 i32 i32) -> ()` |
| `NeYI` | func | 2255 | `(i32 f64 f64 f64) -> (i32)` |
| `PVUA` | func | 624 | `(i32 i32) -> (i32)` |
| `OUNq` | func | 2755 | `(i32) -> (i32)` |
| `VQC4` | func | 3485 | `(i32) -> ()` |
| `OMVo` | func | 2794 | `(i32) -> (i32)` |
| `SKEH` | func | 3358 | `(i32) -> (i32 i32)` |
| `kvrJ` | func | 2366 | `(i32) -> (i32)` |
| `vKt6` | func | 3363 | `(i32) -> (i32 i32)` |
| `Z5Jy` | func | 1351 | `(i32 i32 i32) -> ()` |
| `o6Bm` | func | 2762 | `(i32) -> (i32)` |
| `cPD7` | func | 2969 | `(i32 i32 i32) -> (i32)` |
| `IvaS` | func | 2737 | `(i32) -> (i32)` |
| `VPMN` | func | 2001 | `() -> (i32)` |
| `qUeA` | func | 2084 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `M7zX` | func | 1727 | `(i32 i32) -> (i32)` |
| `T99R` | func | 2797 | `(i32 i32) -> ()` |
| `SZPN` | func | 2063 | `(i32 i32) -> ()` |
| `gmLR` | func | 956 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `q8w7` | func | 3150 | `(i32) -> (i32)` |
| `dVOR` | func | 929 | `(i32 i32) -> (i32)` |
| `dgGd` | func | 3360 | `(i32) -> (i32 i32)` |
| `xQaj` | func | 2438 | `(i32 i32) -> (i32)` |
| `lKZ3` | func | 1716 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `d89F` | func | 2796 | `(i32) -> (i32)` |
| `ez5M` | func | 2770 | `(i32) -> ()` |
| `ip0x` | func | 2394 | `(i32 f64) -> (i32)` |
| `MnUR` | func | 3374 | `() -> (i32 i32)` |
| `fQBY` | func | 1917 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zHDw` | func | 2529 | `(i32 i32) -> ()` |
| `BHpP` | func | 1533 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Eq7k` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `HkiM` | func | 2775 | `(i32) -> (i32)` |
| `FCGN` | func | 715 | `(i32 i32) -> (i32)` |
| `fjMd` | func | 3361 | `(i32) -> (i32 i32)` |
| `GrV3` | func | 912 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `y21V` | func | 1439 | `(i32 i32) -> (i32)` |
| `bRAV` | func | 2785 | `(i32 i32) -> (i32)` |
| `Uo1R` | func | 2639 | `(i32 i32) -> (i32)` |
| `FdrP` | func | 2279 | `(i32 i32) -> (i32)` |
| `sya5` | func | 3123 | `(i32) -> ()` |
| `B282` | func | 2490 | `(i32 f64) -> (i32)` |
| `UvVg` | func | 1672 | `(i32 i32 i32) -> (i32)` |
| `gPgB` | func | 2002 | `(i32 f64) -> (f64)` |
| `p60m` | func | 2864 | `(i32) -> ()` |
| `fWAq` | func | 3308 | `(i32 i32) -> (i32)` |
| `W35F` | func | 1319 | `(i32 i32 i32 i32) -> (i32)` |
| `EDyW` | func | 2168 | `(i32 i32 i32 i32) -> ()` |
| `QIwg` | func | 2238 | `(i32 f64) -> (i32)` |
| `L8RI` | func | 2754 | `(i32) -> (f64)` |
| `OECG` | func | 3286 | `() -> ()` |
| `UeOh` | func | 1318 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `qQcY` | func | 1697 | `(i32 i32 i32 i32) -> (i32)` |
| `bHb5` | func | 3348 | `(i32 i32) -> (i32 i32)` |
| `E4Bs` | func | 419 | `(i32 f64 i32) -> (i32)` |
| `jdph` | func | 2008 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `tigG` | func | 2827 | `(i32 i32) -> ()` |
| `dECW` | func | 2756 | `(i32) -> (i32)` |
| `Gvjp` | func | 3436 | `() -> (i32)` |
| `AGGX` | func | 2660 | `(i32) -> (f64)` |
| `m0NZ` | func | 3558 | `() -> (i32)` |
| `dd2p` | global | 2 | `` |
| `sLFf` | func | 955 | `(i32 i32) -> (i32)` |
| `plQA` | func | 2757 | `(i32) -> (i32)` |
| `CKKP` | func | 3477 | `() -> ()` |
| `R7ZL` | func | 3544 | `() -> (i32)` |
| `Uwjw` | func | 3359 | `(i32) -> (i32 i32)` |
| `hoc8` | func | 754 | `(f64) -> (f64)` |
| `s3hz` | func | 2608 | `(i32 i32) -> (i32)` |
| `Ydut` | func | 1414 | `(i32 i32) -> (i32)` |
| `LnhW` | func | 2075 | `(i32 i32) -> (i32)` |
| `JYNK` | func | 1371 | `(i32 i32 i32) -> (i32)` |
| `kcyE` | func | 2606 | `(i32 i32) -> (i32)` |
| `NPpa` | func | 2759 | `(i32) -> (i32)` |
| `dvyk` | func | 3116 | `(i32 f32 f32) -> ()` |
| `ZHh9` | func | 2653 | `(i32 i32 i32 i32) -> (i32)` |
| `cKzD` | func | 1989 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ovzR` | func | 2278 | `(i32 i32) -> ()` |
| `iHFF` | func | 2684 | `(i32 i32 f64) -> ()` |
| `eTx6` | func | 2030 | `(i32 i32 i32 i32) -> (i32)` |
| `uQv5` | func | 1504 | `(i32 f64 f64) -> (i32)` |
| `vbOs` | func | 2772 | `(i32) -> (i32)` |
| `oBOh` | func | 3399 | `(i32 i32 i32 i32) -> ()` |
| `w13v` | func | 765 | `(i32 i32) -> (i32)` |
| `N9W2` | func | 2760 | `(i32) -> (i32)` |
| `By1H` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `sZ29` | func | 3375 | `() -> (i32 i32)` |
| `fWgz` | func | 2774 | `(i32 i32) -> ()` |
| `gJbL` | func | 728 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MV4Y` | func | 2769 | `(i32 i32) -> ()` |
| `dRpo` | func | 3487 | `(i32) -> ()` |
| `Mnr3` | func | 3315 | `(i32 i32 i32 i32) -> (i32)` |
| `k3T3` | func | 813 | `(i32 i32 i32) -> (i32)` |
| `tRv9` | func | 1743 | `(i32 f64 f64 f64) -> (i32)` |
| `zelm` | func | 3101 | `(i32) -> (i32)` |
| `YooU` | func | 3087 | `(i32) -> (i32)` |
| `FHc3` | func | 2773 | `(i32) -> (i32)` |
| `BAhr` | func | 3476 | `(i32) -> ()` |
| `ya0C` | func | 1739 | `(i32 i32) -> ()` |
| `bdA3` | func | 2758 | `(i32) -> (i32)` |
| `L6Yy` | func | 1663 | `(i32 f64) -> (f64)` |
| `n8Hq` | func | 2209 | `(i32 i32) -> ()` |
| `YdLE` | func | 2883 | `(i32 i32) -> ()` |
| `nOlO` | func | 1576 | `() -> (i32)` |
| `jbx7` | func | 1567 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `oNGA` | func | 1824 | `(i32) -> ()` |
| `aiXy` | func | 1372 | `(i32) -> (i32)` |
| `wbOg` | func | 2784 | `(i32) -> (i32)` |
| `cFQY` | func | 2527 | `(i32 i32 i32 i32 i32) -> ()` |
| `x5Ck` | func | 2761 | `(i32) -> (i32)` |
| `v5UM` | func | 3546 | `() -> (i32)` |
| `Y1yv` | func | 1792 | `(i32 i32 i32 i32) -> (i32)` |
| `gOTf` | func | 790 | `(i32 i32 i32 i32) -> (i32)` |
| `spjv` | func | 2955 | `(i32 i32) -> ()` |
| `AIpn` | func | 2843 | `(i32) -> ()` |
| `u8Zr` | func | 2763 | `(i32) -> (i32)` |
| `j6bt` | func | 1510 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Y3ZE` | func | 3322 | `(i32 i32) -> ()` |
| `WATL` | func | 3467 | `(i32 i32 i32) -> ()` |
| `VIiG` | func | 2967 | `(i32 i32) -> ()` |
| `W0tY` | func | 1659 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `kUz2` | func | 2580 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `iqoZ` | func | 3528 | `() -> (f64)` |
| `zpMB` | func | 3534 | `(i32) -> ()` |
| `yKM1` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `UESi` | func | 2736 | `(i32 i32) -> ()` |
| `DmRj` | func | 2703 | `(i32) -> (i32)` |
| `WOYY` | func | 604 | `(i32 i32 i32) -> (i32)` |
| `fpgD` | func | 3171 | `(i32) -> (f64)` |
| `nkK4` | func | 2884 | `() -> (i32)` |
| `t4I2` | func | 1869 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 829 · max 829
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245648, `i32` = i32.const 2246364

## Functions

- 3,278 bodies · 4,565,963 code bytes · avg 1.4 KB
- instruction scan: 3,278 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 121 |
| <= 128 bytes | 277 |
| <= 256 bytes | 415 |
| <= 512 bytes | 790 |
| <= 1024 bytes | 657 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 207 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 201,027 | 90,995 | local.get×26767, i32.const×9970, i32.load×5735, local.set×4983, local.tee×4716 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 137 | 69,131 | 31,168 | local.get×9107, i32.const×3841, local.set×1690, i32.add×1477, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 35,108 | 15,235 | local.get×4513, i32.const×1648, local.set×822, i32.add×698, local.tee×663 |
| 4 | `(i32 i32) -> ()` | 95 | 30,394 | 14,684 | local.get×4304, i32.const×1639, local.set×908, i32.load×861, local.tee×827 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1007, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32 i32 i32) -> ()` | 67 | 22,627 | 10,217 | local.get×2861, i32.const×1318, i32.load×596, local.tee×472, i32.add×464 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32) -> ()` | 10 | 20,977 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,167 | 9,625 | local.get×2761, i32.const×1204, local.set×565, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 95 | 20,281 | 8,985 | local.get×2411, i32.const×1564, local.set×508, end×417, call×336 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,396 | 9,186 | local.get×2577, i32.const×1156, local.set×452, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 67 | 32,069 | 14,586 | local.get×3928, i32.const×1784, local.set×756, i32.load×735, end×674 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 213 | `(i32 i32) -> ()` | 10 | 39,257 | 18,976 | local.get×6711, i32.load×1846, i32.const×1437, end×1202, i32.add×1085 |
| 237 | `(i32) -> ()` | 17 | 24,245 | 11,363 | local.get×2836, i32.load×1546, i32.const×1245, local.tee×1045, end×887 |
| 796 | `(i32 i32 i32 i32) -> ()` | 73 | 34,020 | 15,938 | local.get×4724, i32.const×1980, i32.load×1143, i32.add×942, local.set×864 |
| 1784 | `(i32 i32) -> (i32)` | 180 | 66,064 | 23,452 | local.get×8057, i32.const×2838, i64.store×2622, i64.load×1551, i64.const×1284 |
| 2255 | `(i32 i32) -> ()` | 108 | 43,008 | 19,106 | local.get×5574, i32.const×1793, local.set×1007, local.tee×828, end×735 |
| 2706 | `(i32 i32) -> ()` | 403 | 150,644 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3221 | `(i32 i32 i32 i32) -> ()` | 135 | 27,508 | 12,510 | local.get×3739, i32.const×1398, local.tee×629, br_if×588, local.set×581 |
| 3222 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3246 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
one-time initialization may not be performed recursively|meta||Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple 
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 609,051 |
| `i32.const` | 255,899 |
| `local.tee` | 110,804 |
| `local.set` | 107,175 |
| `i32.load` | 104,354 |
| `i32.add` | 97,787 |
| `end` | 89,460 |
| `br_if` | 73,712 |
| `i32.store` | 51,879 |
| `block` | 42,083 |
| `i64.store` | 37,111 |
| `i64.const` | 36,253 |
| `if` | 34,158 |
| `call` | 33,215 |
| `i64.load` | 27,227 |
| `i32.sub` | 27,003 |
| `br` | 26,266 |
| `i32.eqz` | 22,604 |
| `select` | 19,342 |
| `i32.and` | 19,339 |
| `i32.shl` | 18,456 |
| `i32.load8_u` | 18,206 |
| `i32.ne` | 18,096 |
| `i32.eq` | 16,126 |
| `i32.store8` | 14,353 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,278/3,278 (degraded: 0)
