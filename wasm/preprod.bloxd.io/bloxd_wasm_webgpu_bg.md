# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `vulf6.a745cd61` · analyzed 2026-12-27T20:01:58+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.8ab0b1fab88598336822.wasm
> 6,435,206 bytes (6.1 MB) · sha256 `4b5bef39f1af9abd…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,408,056 → 6,435,206 bytes (+27,150)
- defined functions 3,452 → 3,469
- imported functions 397 → 403
- code bytes 4,852,648 → 4,879,421
- data bytes 1,500,401 → 1,500,618
- name-section module id `1c300f58f0098ca7.13371` → `2d17186d5df1da44.13494`
- export signatures: +1 × `() -> (i32 i32)`
- import signatures: +2 × `(i32) -> (i32)`; +2 × `(i32 i32) -> (i32)`; +1 × `(i32 i32 i32) -> (i32)`; +1 × `(i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/187 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `internalan image is not an ImageBitmap, canvas or OffscreenC`; `|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Woo`
- removed embedded strings: `Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless `; `bloxd-client-wasm: the WebGPU device after the loss is on a `

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,469 / 403 |
| Exports / imports | 187 / 404 |
| Code bytes (function bodies) | 4,879,421 (4.7 MB) |
| Total local variables | 37,035 |
| Instructions (scanable bodies) | 2,279,857 |
| Data segments / bytes | 4,359 / 1,500,618 |
| Element segments / entries | 1 / 925 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `2d17186d5df1da44.13494` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,682 | 193 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,536 | 3469 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,497 | 187 |
| 9 | element | 1,857 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,885,781 | 3469 |
| 11 | data | 1,535,895 | 4359 |
| 0 | custom:name | 30 | — |

## Types

193 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `oDht.ZBzg` | memory | `[128..14648]` |
| 0 | `oDht.Mef3` | func | `(i32) -> (i32)` |
| 1 | `oDht.l1Ne` | func | `(i32) -> (f64)` |
| 2 | `oDht.IPZG` | func | `(i32 i32) -> (i32)` |
| 3 | `oDht.Poiz` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `oDht.VORD` | func | `(i32) -> ()` |
| 5 | `oDht.ikA7` | func | `(i32) -> (i32)` |
| 6 | `oDht.heuW` | func | `(i32 i32 i32) -> ()` |
| 7 | `oDht.I7eF` | func | `(i32) -> (i32)` |
| 8 | `oDht.h2JP` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `oDht.yw3m` | func | `(i32) -> (i32)` |
| 10 | `oDht.mHZY` | func | `(i32 i32) -> ()` |
| 11 | `oDht.Bpxn` | func | `(i32 i32) -> ()` |
| 12 | `oDht.nK5i` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `oDht.I6f6` | func | `(i32 i32) -> (i32)` |
| 14 | `oDht.lltD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `oDht.mvLZ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `oDht.LLyk` | func | `(i32) -> (i32)` |
| 17 | `oDht.hIQf` | func | `(i32 i32) -> (i32)` |
| 18 | `oDht.GRg9` | func | `(i32 i32) -> (i32)` |
| 19 | `oDht.LcHB` | func | `(i32 i32) -> ()` |
| 20 | `oDht.t7AX` | func | `(i32) -> (i32)` |
| 21 | `oDht.OWux` | func | `(i32) -> (i32)` |
| 22 | `oDht.qRW8` | func | `(i32) -> (i32)` |
| 23 | `oDht.roH3` | func | `(i32) -> (i32)` |
| 24 | `oDht.yfgR` | func | `(i32 i32) -> (i32)` |
| 25 | `oDht.CXjE` | func | `(i32 i32 i32) -> (i32)` |
| 26 | `oDht.Wosm` | func | `(i32 i32 i32) -> ()` |
| 27 | `oDht.TVyt` | func | `(i32 i32) -> (i32)` |
| 28 | `oDht.PWqz` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `oDht.XyUF` | func | `(i32) -> (i32)` |
| 30 | `oDht.Dgq5` | func | `(i32) -> (i32)` |
| 31 | `oDht.uaWI` | func | `(i32) -> (i32)` |
| 32 | `oDht.nJMb` | func | `(i32) -> (i32)` |
| 33 | `oDht.WKL9` | func | `(i32) -> (i32)` |
| 34 | `oDht.xSx6` | func | `(i32) -> (i32)` |
| 35 | `oDht.JJTd` | func | `() -> (i32)` |
| 36 | `oDht.WFAz` | func | `(i32 i32 i32) -> ()` |
| 37 | `oDht.LtP5` | func | `(i32 i32) -> (i32)` |
| 38 | `oDht.RMlP` | func | `(i32) -> (i32)` |
| 39 | `oDht.SemD` | func | `(i32) -> (i32)` |
| 40 | `oDht.ERsz` | func | `(i32) -> ()` |
| 41 | `oDht.NNj3` | func | `(i32) -> (i32)` |
| 42 | `oDht.tNH9` | func | `(i32) -> (i32)` |
| 43 | `oDht.Ib6r` | func | `(i32) -> ()` |
| 44 | `oDht.iOfc` | func | `(i32) -> ()` |
| 45 | `oDht.lNBC` | func | `(i32 i32) -> ()` |
| 46 | `oDht.RXwK` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `oDht.mhU5` | func | `(i32) -> ()` |
| 48 | `oDht.yLFN` | func | `(i32) -> ()` |
| 49 | `oDht.gAxR` | func | `() -> (i32)` |
| 50 | `oDht.Tdnv` | func | `(i32 i32) -> (i32)` |
| 51 | `oDht.fjHk` | func | `(i32 i32) -> (i32)` |
| 52 | `oDht.ynlC` | func | `(i32) -> (i32)` |
| 53 | `oDht.C5Be` | func | `(i32) -> (i32)` |
| 54 | `oDht.tS1R` | func | `(i32) -> (i32)` |
| 55 | `oDht.sbuQ` | func | `(i32 i32) -> ()` |
| 56 | `oDht.I2RE` | func | `(i32) -> (i32)` |
| 57 | `oDht.EUNy` | func | `(i32) -> ()` |
| 58 | `oDht.Ylqy` | func | `(i32 i32) -> (i32)` |
| 59 | `oDht.JlC5` | func | `(i32) -> (i32)` |
| 60 | `oDht.sgPt` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `oDht.qrUi` | func | `(i32) -> (i32)` |
| 62 | `oDht.L7qy` | func | `(i32 i32) -> ()` |
| 63 | `oDht.B06F` | func | `(i32 i32) -> (i32)` |
| 64 | `oDht.xXOQ` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `oDht.AIZX` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `oDht.yhpp` | func | `(i32) -> (i32)` |
| 67 | `oDht.njRK` | func | `(i32 i32) -> (i32)` |
| 68 | `oDht.ZRe0` | func | `(i32 i32 i32) -> ()` |
| 69 | `oDht.BVYh` | func | `(i32 i32) -> ()` |
| 70 | `oDht.APf7` | func | `(i32) -> (i32)` |
| 71 | `oDht.Mfpp` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `oDht.nOdb` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `oDht.QXuK` | func | `(i32) -> ()` |
| 74 | `oDht.N00B` | func | `(i32 i32 i32) -> ()` |
| 75 | `oDht.BULB` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `oDht.ZYLC` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `oDht.FwAZ` | func | `(i32 i32 f64) -> ()` |
| 78 | `oDht.u8Th` | func | `(i32) -> (i32)` |
| 79 | `oDht.U7HD` | func | `(i32 i32) -> ()` |
| 80 | `oDht.ZHjS` | func | `(i32 i32 i32) -> ()` |
| 81 | `oDht.XNpX` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `oDht.qtBb` | func | `(i32 i32) -> ()` |
| 83 | `oDht.kXNM` | func | `(i32 i32 i32) -> ()` |
| 84 | `oDht.x61v` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `oDht.Igde` | func | `(i32) -> ()` |
| 86 | `oDht.B6Vp` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `oDht.XL6B` | func | `(i32 i32 i32) -> ()` |
| 88 | `oDht.W99A` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `oDht.czhm` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `oDht.wBtb` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `oDht.cXgO` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `oDht.SNcO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `oDht.YWLw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `oDht.grxc` | func | `(i32 i32 i32) -> ()` |
| 95 | `oDht.JXFb` | func | `(i32) -> ()` |
| 96 | `oDht.QTy4` | func | `(i32) -> (i32)` |
| 97 | `oDht.zXOV` | func | `(i32 i32) -> (i32)` |
| 98 | `oDht.f2tr` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `oDht.EToD` | func | `(i32 i32 i32) -> ()` |
| 100 | `oDht.Pd3C` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `oDht.rV64` | func | `() -> (f64)` |
| 102 | `oDht.N2Hw` | func | `() -> (f64)` |
| 103 | `oDht.Ql4d` | func | `(i32 i32) -> ()` |
| 104 | `oDht.U4iV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `oDht.vHVI` | func | `(i32) -> (i32)` |
| 106 | `oDht.Rizh` | func | `(i32) -> (i32)` |
| 107 | `oDht.BnWa` | func | `(i32) -> (i32)` |
| 108 | `oDht.lEBw` | func | `() -> (i32)` |
| 109 | `oDht.yPgy` | func | `() -> (i32)` |
| 110 | `oDht.q0Ut` | func | `() -> (i32)` |
| 111 | `oDht.iY4v` | func | `() -> (i32)` |
| 112 | `oDht.sAv1` | func | `(i32 i32) -> (i32)` |
| 113 | `oDht.PGKt` | func | `(i32) -> ()` |
| 114 | `oDht.C9Po` | func | `(i32 i32) -> (i32)` |
| 115 | `oDht.sXfg` | func | `(i32) -> (i32)` |
| 116 | `oDht.c4e3` | func | `() -> (f64)` |
| 117 | `oDht.m5BO` | func | `(i32 i32) -> (i32)` |
| 118 | `oDht.szxz` | func | `(i32) -> (i32)` |
| 119 | `oDht.oqFx` | func | `(i32 i32) -> ()` |
| 120 | `oDht.Jj34` | func | `(i32 i32) -> ()` |
| 121 | `oDht.XnLw` | func | `(i32 i32) -> ()` |
| 122 | `oDht.IzqP` | func | `(i32 f32) -> ()` |
| 123 | `oDht.HrDN` | func | `(i32 f32) -> ()` |
| 124 | `oDht.RaGv` | func | `(i32 i32) -> ()` |
| 125 | `oDht.KJ5A` | func | `(i32 i32) -> ()` |
| 126 | `oDht.kvRP` | func | `(i32 i32) -> ()` |
| 127 | `oDht.d2Dn` | func | `(i32 i32) -> ()` |
| 128 | `oDht.XXtE` | func | `(i32 i32 i32) -> ()` |
| 129 | `oDht.Lt2q` | func | `(i32 i32) -> (i32)` |
| 130 | `oDht.y6Tv` | func | `(i32 i32) -> (i32)` |
| 131 | `oDht.WHMz` | func | `(i32 i32) -> ()` |
| 132 | `oDht.sm35` | func | `(i32 i32) -> ()` |
| 133 | `oDht.XBeY` | func | `(i32 i32) -> ()` |
| 134 | `oDht.hIJx` | func | `(i32 i32) -> ()` |
| 135 | `oDht.sg8K` | func | `(i32 f64) -> ()` |
| 136 | `oDht.J0wa` | func | `(i32 f64) -> ()` |
| 137 | `oDht.CXYy` | func | `(i32 i32) -> ()` |
| 138 | `oDht.qO7l` | func | `(i32 i32 i32) -> ()` |
| 139 | `oDht.syEl` | func | `(i32 i32) -> ()` |
| 140 | `oDht.UXxe` | func | `(i32 i32) -> (i32)` |
| 141 | `oDht.aZza` | func | `(i32 i32 i32) -> ()` |
| 142 | `oDht.rkpZ` | func | `(i32 i32 i32) -> ()` |
| 143 | `oDht.I21y` | func | `(i32 i32) -> (i32)` |
| 144 | `oDht.dFMd` | func | `(i32 i32) -> (i32)` |
| 145 | `oDht.W8eR` | func | `(i32 i32 i32) -> ()` |
| 146 | `oDht.V7FV` | func | `(i32 i32 i32) -> ()` |
| 147 | `oDht.CLO6` | func | `(i32 i32) -> (i32)` |
| 148 | `oDht.kUHO` | func | `(i32 i32) -> (i32)` |
| 149 | `oDht.M5OK` | func | `(i32) -> (i32)` |
| 150 | `oDht.LvmU` | func | `(i32) -> (i32)` |
| 151 | `oDht.P85v` | func | `(i32 i32) -> ()` |
| 152 | `oDht.wjym` | func | `(i32 i32) -> ()` |
| 153 | `oDht.c42L` | func | `(i32 i32) -> ()` |
| 154 | `oDht.SdCW` | func | `(i32 i32) -> ()` |
| 155 | `oDht.z15I` | func | `(i32 i32) -> ()` |
| 156 | `oDht.GhHh` | func | `(i32 i32) -> ()` |
| 157 | `oDht.wyzn` | func | `(i32 i32) -> ()` |
| 158 | `oDht.qtWB` | func | `(i32 f64) -> ()` |
| 159 | `oDht.jNrd` | func | `(i32 i32) -> ()` |
| 160 | `oDht.N2Rz` | func | `(i32 i32) -> ()` |
| 161 | `oDht.TUQ2` | func | `(i32 i32) -> ()` |
| 162 | `oDht.xAeP` | func | `(i32 i32) -> ()` |
| 163 | `oDht.LNQg` | func | `(i32 i32) -> ()` |
| 164 | `oDht.ndRu` | func | `(i32 i32) -> ()` |
| 165 | `oDht.nrK0` | func | `(i32 i32) -> ()` |
| 166 | `oDht.TdTT` | func | `(i32 i32) -> ()` |
| 167 | `oDht.JcyE` | func | `(i32 i32) -> ()` |
| 168 | `oDht.FU8V` | func | `(i32 i32 i32) -> ()` |
| 169 | `oDht.l2zg` | func | `(i32 i32 i32) -> ()` |
| 170 | `oDht.EfwJ` | func | `(i32 i32) -> (i32)` |
| 171 | `oDht.HsiY` | func | `(i32 i32) -> ()` |
| 172 | `oDht.e9je` | func | `(i32 i32) -> ()` |
| 173 | `oDht.Ig3P` | func | `(i32 f64) -> ()` |
| 174 | `oDht.QRTp` | func | `(i32 i32) -> ()` |
| 175 | `oDht.gbvF` | func | `(i32 i32) -> ()` |
| 176 | `oDht.cyAR` | func | `(i32 i32) -> ()` |
| 177 | `oDht.sLdh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `oDht.Ci97` | func | `(i32 i32) -> ()` |
| 179 | `oDht.vBon` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `oDht.JU35` | func | `(i32 f64) -> ()` |
| 181 | `oDht.wBBX` | func | `(i32 f64) -> ()` |
| 182 | `oDht.S78Q` | func | `(i32 f64) -> ()` |
| 183 | `oDht.xVfj` | func | `(i32 f64) -> ()` |
| 184 | `oDht.OWIe` | func | `(i32 i32) -> ()` |
| 185 | `oDht.iMaq` | func | `(i32 i32) -> ()` |
| 186 | `oDht.vqpO` | func | `(i32 i32) -> ()` |
| 187 | `oDht.cdgf` | func | `(i32 i32) -> ()` |
| 188 | `oDht.N3Eh` | func | `(i32 i32) -> ()` |
| 189 | `oDht.XsZU` | func | `(i32 i32 i32) -> ()` |
| 190 | `oDht.JA82` | func | `(i32 i32) -> ()` |
| 191 | `oDht.ady7` | func | `(i32 f32) -> ()` |
| 192 | `oDht.X37p` | func | `(i32 i32) -> ()` |
| 193 | `oDht.HPUl` | func | `(i32 i32) -> ()` |
| 194 | `oDht.TUxK` | func | `(i32 i32) -> ()` |
| 195 | `oDht.XcOD` | func | `(i32 i32) -> ()` |
| 196 | `oDht.kohV` | func | `(i32 i32) -> ()` |
| 197 | `oDht.HWxR` | func | `(i32 i32) -> ()` |
| 198 | `oDht.gzOo` | func | `(i32 i32) -> ()` |
| 199 | `oDht.JIK6` | func | `(i32 i32) -> ()` |
| 200 | `oDht.W2kY` | func | `(i32 i32) -> ()` |
| 201 | `oDht.dS39` | func | `(i32 i32) -> ()` |
| 202 | `oDht.JwIz` | func | `(i32 i32) -> ()` |
| 203 | `oDht.vC7O` | func | `(i32 i32) -> ()` |
| 204 | `oDht.d4w1` | func | `(i32 i32) -> (i32)` |
| 205 | `oDht.vzNv` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `oDht.BH62` | func | `(i32 i32) -> ()` |
| 207 | `oDht.HPeG` | func | `(i32 i32 i32) -> ()` |
| 208 | `oDht.Pjg2` | func | `(i32 i32) -> (i32)` |
| 209 | `oDht.yOzQ` | func | `(i32) -> (i32)` |
| 210 | `oDht.Hh4P` | func | `(i32 i32) -> ()` |
| 211 | `oDht.hBxP` | func | `(i32 i32) -> ()` |
| 212 | `oDht.pbQx` | func | `(i32 i32) -> ()` |
| 213 | `oDht.aj0a` | func | `(i32 i32) -> ()` |
| 214 | `oDht.x6lH` | func | `(i32 i32) -> ()` |
| 215 | `oDht.tfwI` | func | `(i32 i32) -> ()` |
| 216 | `oDht.uSkd` | func | `(i32 i32) -> ()` |
| 217 | `oDht.t0tG` | func | `(i32 i32) -> ()` |
| 218 | `oDht.jcXg` | func | `(i32) -> (i32)` |
| 219 | `oDht.lWg9` | func | `(i32 i32 i32) -> ()` |
| 220 | `oDht.aUTW` | func | `(i32 i32) -> ()` |
| 221 | `oDht.o5Vw` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `oDht.Axq1` | func | `(i32 i32) -> ()` |
| 223 | `oDht.qCFC` | func | `(i32) -> ()` |
| 224 | `oDht.w7vS` | func | `(i32 i32) -> ()` |
| 225 | `oDht.MYiy` | func | `(i32) -> (i32)` |
| 226 | `oDht.FZSd` | func | `(i32 i32 i32) -> ()` |
| 227 | `oDht.Zpqv` | func | `(i32 i32) -> ()` |
| 228 | `oDht.h1XI` | func | `(i32 i32) -> ()` |
| 229 | `oDht.t9te` | func | `(i32 i32) -> ()` |
| 230 | `oDht.N8pQ` | func | `(i32 i32) -> ()` |
| 231 | `oDht.sgMY` | func | `(i32 i32) -> (i32)` |
| 232 | `oDht.nGQ8` | func | `(i32 i32) -> ()` |
| 233 | `oDht.mBO2` | func | `(i32 i32) -> ()` |
| 234 | `oDht.kSys` | func | `(i32 i32) -> ()` |
| 235 | `oDht.z6qA` | func | `(i32 i32) -> ()` |
| 236 | `oDht.AJGf` | func | `(i32 i32) -> ()` |
| 237 | `oDht.kXe4` | func | `(i32 i32) -> ()` |
| 238 | `oDht.QZSe` | func | `(i32 i32) -> ()` |
| 239 | `oDht.OYdg` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `oDht.eSCX` | func | `(i32) -> (i32)` |
| 241 | `oDht.RbfG` | func | `(i32) -> ()` |
| 242 | `oDht.hXnz` | func | `(i32 f64) -> ()` |
| 243 | `oDht.KAg1` | func | `(i32 i32) -> ()` |
| 244 | `oDht.zdwB` | func | `(i32 i32) -> ()` |
| 245 | `oDht.uc4z` | func | `(i32 i32 i32) -> ()` |
| 246 | `oDht.H4hX` | func | `(i32 i32) -> (i32)` |
| 247 | `oDht.oEQG` | func | `(i32 i32) -> ()` |
| 248 | `oDht.J6RN` | func | `(i32 i32) -> ()` |
| 249 | `oDht.Fl46` | func | `(i32 i32) -> ()` |
| 250 | `oDht.ZIMg` | func | `(i32 i32 i32) -> ()` |
| 251 | `oDht.dKRl` | func | `(i32 i32) -> ()` |
| 252 | `oDht.ZnDO` | func | `(i32 i32) -> ()` |
| 253 | `oDht.DPOn` | func | `(i32 i32) -> ()` |
| 254 | `oDht.X9ja` | func | `(i32 i32 i32) -> ()` |
| 255 | `oDht.nHhJ` | func | `(i32 i32) -> ()` |
| 256 | `oDht.Eyzs` | func | `(i32 i32) -> ()` |
| 257 | `oDht.Xc6n` | func | `(i32 i32 i32) -> ()` |
| 258 | `oDht.MXNX` | func | `(i32 i32) -> (i32)` |
| 259 | `oDht.oOsl` | func | `(i32 i32) -> ()` |
| 260 | `oDht.JfNk` | func | `(i32 i32 i32) -> ()` |
| 261 | `oDht.eqiJ` | func | `(i32 i32) -> ()` |
| 262 | `oDht.JoGi` | func | `(i32 f64) -> ()` |
| 263 | `oDht.bQmI` | func | `(i32 i32) -> ()` |
| 264 | `oDht.wCH5` | func | `(i32 f64) -> ()` |
| 265 | `oDht.Nfpl` | func | `(i32 i32 i32) -> ()` |
| 266 | `oDht.eO06` | func | `(i32 i32) -> ()` |
| 267 | `oDht.vulZ` | func | `(i32 i32 i32) -> ()` |
| 268 | `oDht.aU40` | func | `(i32 i32) -> ()` |
| 269 | `oDht.GN8T` | func | `(i32 i32) -> ()` |
| 270 | `oDht.sPbH` | func | `(i32 i32) -> ()` |
| 271 | `oDht.PLfb` | func | `(i32 i32 i32) -> ()` |
| 272 | `oDht.kUh3` | func | `(i32 i32) -> ()` |
| 273 | `oDht.RDn5` | func | `(i32 i32) -> ()` |
| 274 | `oDht.a4tJ` | func | `(i32 i32) -> ()` |
| 275 | `oDht.qyTr` | func | `(i32 i32) -> ()` |
| 276 | `oDht.fSsg` | func | `(i32 f32) -> ()` |
| 277 | `oDht.BjG4` | func | `(i32 f32) -> ()` |
| 278 | `oDht.O3mc` | func | `(i32 i32) -> ()` |
| 279 | `oDht.Va8i` | func | `(i32 i32) -> ()` |
| 280 | `oDht.oPvU` | func | `(i32 i32) -> ()` |
| 281 | `oDht.bafa` | func | `(i32 i32) -> ()` |
| 282 | `oDht.OG0b` | func | `(i32 i32) -> ()` |
| 283 | `oDht.Ln7h` | func | `(i32 i32) -> ()` |
| 284 | `oDht.Lrlv` | func | `(i32 i32) -> ()` |
| 285 | `oDht.xYcs` | func | `(i32 i32) -> ()` |
| 286 | `oDht.qnLa` | func | `(i32 i32) -> ()` |
| 287 | `oDht.VPu9` | func | `(i32 i32) -> ()` |
| 288 | `oDht.al6e` | func | `(i32 i32) -> ()` |
| 289 | `oDht.j27R` | func | `(i32 i32) -> ()` |
| 290 | `oDht.hjxu` | func | `(i32 i32) -> ()` |
| 291 | `oDht.kO1K` | func | `(i32 i32) -> ()` |
| 292 | `oDht.LeGU` | func | `(i32 i32) -> ()` |
| 293 | `oDht.Kctz` | func | `(i32 i32) -> ()` |
| 294 | `oDht.ptuO` | func | `(i32 i32) -> ()` |
| 295 | `oDht.Fbha` | func | `(i32 i32) -> ()` |
| 296 | `oDht.ZNCx` | func | `(i32 i32 i32) -> ()` |
| 297 | `oDht.M7K9` | func | `(i32 i32 i32) -> ()` |
| 298 | `oDht.Si8Y` | func | `(i32 i32) -> ()` |
| 299 | `oDht.tcd0` | func | `(i32 i32) -> ()` |
| 300 | `oDht.BOT5` | func | `(i32 i32) -> ()` |
| 301 | `oDht.XVxr` | func | `(i32 i32) -> ()` |
| 302 | `oDht.tetz` | func | `(i32 i32) -> ()` |
| 303 | `oDht.iWqp` | func | `(i32 i32) -> ()` |
| 304 | `oDht.OBhc` | func | `(i32 i32) -> ()` |
| 305 | `oDht.e4n0` | func | `(i32 i32) -> ()` |
| 306 | `oDht.LqiC` | func | `(i32 i32) -> ()` |
| 307 | `oDht.Mqc5` | func | `(i32 i32) -> ()` |
| 308 | `oDht.u2gJ` | func | `(i32 i32) -> ()` |
| 309 | `oDht.oEY8` | func | `(i32 i32) -> (i32)` |
| 310 | `oDht.XVZP` | func | `(i32 i32) -> ()` |
| 311 | `oDht.ty4Q` | func | `(i32 i32 i32) -> ()` |
| 312 | `oDht.E6D1` | func | `(i32 i32) -> ()` |
| 313 | `oDht.tvLX` | func | `(i32 i32) -> ()` |
| 314 | `oDht.twoN` | func | `(i32 i32) -> ()` |
| 315 | `oDht.kJaB` | func | `(i32 i32 i32) -> ()` |
| 316 | `oDht.ndnx` | func | `(i32 i32) -> (i32)` |
| 317 | `oDht.oVXt` | func | `(i32 i32 i32) -> ()` |
| 318 | `oDht.g3BI` | func | `(i32 i32 i32) -> ()` |
| 319 | `oDht.Qacx` | func | `(i32 i32) -> ()` |
| 320 | `oDht.qTRW` | func | `(i32 i32) -> ()` |
| 321 | `oDht.JMHk` | func | `(i32 i32) -> ()` |
| 322 | `oDht.eLVL` | func | `(i32 i32) -> ()` |
| 323 | `oDht.riO8` | func | `(i32 i32) -> (i32)` |
| 324 | `oDht.DbeD` | func | `(i32) -> (i32)` |
| 325 | `oDht.u8bi` | func | `(i32) -> (i32)` |
| 326 | `oDht.ixnP` | func | `(i32) -> (i32)` |
| 327 | `oDht.x16q` | func | `(i32) -> (i32)` |
| 328 | `oDht.pdLa` | func | `(i32) -> (i32)` |
| 329 | `oDht.aMnZ` | func | `(i32) -> (i32)` |
| 330 | `oDht.BFGK` | func | `(i32) -> (i32)` |
| 331 | `oDht.pZr1` | func | `(i32) -> (i32)` |
| 332 | `oDht.ngrD` | func | `(i32) -> (i32)` |
| 333 | `oDht.UHy0` | func | `(i32) -> (i32)` |
| 334 | `oDht.Z4hj` | func | `(i32) -> (i32)` |
| 335 | `oDht.YIrj` | func | `(i32) -> (i32)` |
| 336 | `oDht.hwSc` | func | `(i32) -> (i32)` |
| 337 | `oDht.Ypgm` | func | `(i32) -> (i32)` |
| 338 | `oDht.TFaD` | func | `(i32) -> (f64)` |
| 339 | `oDht.PkcP` | func | `(i32) -> (f64)` |
| 340 | `oDht.Nz7C` | func | `(i32) -> (i32)` |
| 341 | `oDht.BROF` | func | `(i32) -> (f64)` |
| 342 | `oDht.oXNn` | func | `(i32) -> (i32)` |
| 343 | `oDht.rozq` | func | `(i32) -> (i32)` |
| 344 | `oDht.Wg3i` | func | `(i32) -> (i32)` |
| 345 | `oDht.ylIY` | func | `(i32) -> (i32)` |
| 346 | `oDht.FiuJ` | func | `(i32) -> (i32)` |
| 347 | `oDht.WGqO` | func | `(i32) -> (i32)` |
| 348 | `oDht.UvY7` | func | `(i32) -> (i32)` |
| 349 | `oDht.iB2Z` | func | `(i32) -> (i32)` |
| 350 | `oDht.evqv` | func | `(i32) -> (i32)` |
| 351 | `oDht.LPEz` | func | `(i32) -> (i32)` |
| 352 | `oDht.hlAU` | func | `(i32) -> (i32)` |
| 353 | `oDht.GNil` | func | `(i32) -> (i32)` |
| 354 | `oDht.zmnb` | func | `(i32) -> (i32)` |
| 355 | `oDht.MIQD` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `oDht.yzkh` | func | `() -> (i32)` |
| 357 | `oDht.mlQL` | func | `(i32 i32) -> ()` |
| 358 | `oDht.hclR` | func | `(i32 i32 i32) -> ()` |
| 359 | `oDht.erN2` | func | `(i32 i32 i32) -> ()` |
| 360 | `oDht.hD99` | func | `(i32 i32) -> (i32)` |
| 361 | `oDht.rBsZ` | func | `(i32) -> (i32)` |
| 362 | `oDht.t85g` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `oDht.sEg5` | func | `(i32) -> ()` |
| 364 | `oDht.NjPE` | func | `(i32) -> (i32)` |
| 365 | `oDht.zJFF` | func | `(i32 i32) -> ()` |
| 366 | `oDht.MJBB` | func | `(i32) -> (i32)` |
| 367 | `oDht.q1I2` | func | `(i32) -> (i32)` |
| 368 | `oDht.R9J2` | func | `(i32) -> (i32)` |
| 369 | `oDht.cFiR` | func | `(i32) -> (i32)` |
| 370 | `oDht.kM1X` | func | `(i32 i32) -> ()` |
| 371 | `oDht.zJMr` | func | `(i32 i32) -> ()` |
| 372 | `oDht.i4Ho` | func | `(i32 i32) -> ()` |
| 373 | `oDht.KnMf` | func | `(i32 i32) -> ()` |
| 374 | `oDht.D6os` | func | `(i32 i32) -> ()` |
| 375 | `oDht.Nf1l` | func | `(i32 i32) -> ()` |
| 376 | `oDht.onpr` | func | `(i32 i32) -> ()` |
| 377 | `oDht.xnXc` | func | `(i32 i32 i32) -> ()` |
| 378 | `oDht.P2h1` | func | `(i32 i32) -> ()` |
| 379 | `oDht.Cp8k` | func | `(i32 i32) -> (i32)` |
| 380 | `oDht.bTzO` | func | `(i32) -> (i32)` |
| 381 | `oDht.kDMi` | func | `(i32) -> (i32)` |
| 382 | `oDht.hbms` | func | `(i32 i32) -> ()` |
| 383 | `oDht.X04Y` | func | `(i32) -> (i32)` |
| 384 | `oDht.tUYY` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `oDht.MHvQ` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `oDht.reKF` | func | `(i32 i32) -> ()` |
| 387 | `oDht.FSMc` | func | `(i32) -> (i32)` |
| 388 | `oDht.F6yX` | func | `(i32) -> (i32)` |
| 389 | `oDht.OFfE` | func | `(i32) -> (i32)` |
| 390 | `oDht.mFxF` | func | `(i32) -> (i32)` |
| 391 | `oDht.j8Fi` | func | `(i32) -> (i32)` |
| 392 | `oDht.qL4E` | func | `(i32) -> (i32)` |
| 393 | `oDht.FvK2` | func | `(i32 i32) -> ()` |
| 394 | `oDht.bk9Q` | func | `(i32 i32) -> (i32)` |
| 395 | `oDht.ITif` | func | `(i32 i32) -> (i32)` |
| 396 | `oDht.gK7L` | func | `(i32 i32) -> (i32)` |
| 397 | `oDht.ucJb` | func | `(i32 i32) -> (i32)` |
| 398 | `oDht.xnsJ` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

187 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `YofZ` | func | 1540 | `(i32 i32 i32) -> (i32)` |
| `ESaj` | func | 1709 | `(i32 i32) -> (i32)` |
| `MAcD` | func | 2003 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kADZ` | func | 3853 | `() -> (i32)` |
| `C48s` | func | 3627 | `(i32 i32) -> (i32 i32)` |
| `LInI` | func | 1089 | `(i32 i32) -> (i32)` |
| `pATg` | func | 3859 | `() -> (i32)` |
| `nHzD` | func | 3136 | `(i32 i32) -> ()` |
| `EzdD` | func | 1712 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `n9uv` | func | 3559 | `() -> ()` |
| `UbA3` | func | 3631 | `(i32 i32) -> (i32 i32)` |
| `xtOK` | func | 3439 | `(i32) -> (f64)` |
| `G6OB` | func | 2780 | `(i32 i32) -> ()` |
| `zUPN` | func | 2286 | `(i32 i32 f64 f64 f64) -> ()` |
| `WLpg` | func | 1759 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `isng` | func | 3021 | `(i32) -> ()` |
| `nq1j` | func | 940 | `(i32 i32 i32) -> (i32)` |
| `JpZC` | func | 3137 | `() -> (i32)` |
| `KmJl` | func | 3007 | `(i32) -> (i32)` |
| `sw66` | func | 3589 | `(i32 i32 i32 i32) -> (i32)` |
| `zHHU` | func | 3629 | `(i32 i32) -> (i32 i32)` |
| `exAq` | func | 2606 | `(i32 i32) -> ()` |
| `QpLL` | func | 3697 | `(i32 i32 i32) -> ()` |
| `i1bd` | func | 2610 | `(i32 f64) -> (i32)` |
| `XuAA` | func | 1368 | `(i32 i32) -> ()` |
| `SCrK` | func | 3780 | `(i32) -> ()` |
| `mb2A` | func | 3009 | `(i32) -> (i32)` |
| `zW88` | func | 927 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `riiF` | func | 2232 | `(i32 f64) -> (f64)` |
| `diO2` | func | 1617 | `(i32 i32) -> (i32)` |
| `rwko` | func | 2084 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `nye4` | func | 3643 | `(i32) -> (i32 i32)` |
| `uldd` | func | 1631 | `(i32 i32 i32) -> (i32)` |
| `tceV` | func | 1090 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `DS2w` | func | 2839 | `(i32 i32) -> (i32)` |
| `FQBA` | func | 3582 | `(i32 i32) -> (i32)` |
| `OLIQ` | func | 1894 | `(i32 i32 i32 i32) -> (i32)` |
| `Bkux` | func | 1691 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Bbcv` | func | 922 | `(i32 i32 i32 i32) -> (i32)` |
| `Syak` | func | 3115 | `(i32) -> ()` |
| `RwMx` | func | 2306 | `(i32 i32) -> (i32)` |
| `o6ci` | func | 2037 | `(i32) -> ()` |
| `QL3w` | func | 3657 | `() -> (i32 i32)` |
| `fLqI` | func | 2532 | `(i32 i32 f64) -> ()` |
| `OyOJ` | func | 3024 | `(i32) -> (i32)` |
| `rkj9` | func | 3617 | `(i32 i32 i32) -> (i32 i32)` |
| `SLu6` | func | 3010 | `(i32) -> (i32)` |
| `cstl` | func | 1367 | `(i32 i32) -> (i32)` |
| `QzAb` | func | 3049 | `(i32) -> (i32)` |
| `UOug` | func | 1684 | `(i32 f64 f64) -> (i32)` |
| `vivT` | func | 1582 | `(i32) -> ()` |
| `Sbek` | func | 2508 | `(i32 i32) -> (i32)` |
| `Q5VV` | func | 3640 | `(i32) -> (i32 i32)` |
| `DAXE` | func | 1842 | `(i32 i32) -> (i32)` |
| `qP6l` | func | 750 | `(i32 i32) -> (i32)` |
| `DZfU` | func | 1559 | `(i32) -> (i32)` |
| `scit` | func | 1600 | `(i32) -> (i32)` |
| `rLGr` | func | 3005 | `(i32) -> (i32)` |
| `reAg` | func | 1855 | `(i32 i32) -> (i32)` |
| `y54T` | func | 3213 | `(i32 i32) -> ()` |
| `VUWo` | func | 2924 | `(i32) -> (i32)` |
| `UJiG` | func | 2129 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hkIh` | func | 1518 | `(i32 i32 i32) -> ()` |
| `CyaP` | func | 1485 | `(i32 i32 i32 i32) -> (i32)` |
| `ApjJ` | func | 2582 | `(i32) -> (i32)` |
| `w8o1` | func | 3695 | `(i32 i32 i32) -> (i32)` |
| `nyxW` | func | 1043 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `D9Zf` | func | 3228 | `(i32 i32) -> ()` |
| `KPTU` | func | 1683 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `f1Fy` | func | 3001 | `(i32) -> (f64)` |
| `vSUS` | func | 2658 | `(i32 i32) -> (i32)` |
| `tYTy` | func | 2404 | `(i32 i32 i32 i32) -> ()` |
| `eV4s` | func | 2239 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `gsz5` | func | 3388 | `(i32) -> ()` |
| `yl8c` | func | 2837 | `(i32 i32) -> (i32)` |
| `kAJa` | func | 2292 | `(i32 i32) -> ()` |
| `tFuG` | func | 3724 | `() -> (i32)` |
| `VS0s` | func | 1938 | `(i32 i32) -> (i32)` |
| `yKFv` | func | 1859 | `(i32 f64) -> (f64)` |
| `M3k8` | func | 1856 | `(i32 i32) -> (i32)` |
| `NLxi` | func | 2985 | `(i32) -> (i32)` |
| `KWhv` | func | 1763 | `() -> (i32)` |
| `bmDd` | func | 2002 | `(i32 i32 i32 i32) -> (i32)` |
| `IxjT` | func | 3026 | `(i32 i32) -> ()` |
| `CSwj` | func | 3642 | `(i32) -> (i32 i32)` |
| `k0Rb` | func | 2507 | `(i32 i32) -> ()` |
| `BsXd` | func | 2899 | `(i32) -> (f64)` |
| `vlNZ` | func | 3079 | `(i32 i32) -> ()` |
| `EPKL` | func | 2984 | `(i32 i32) -> ()` |
| `JsgR` | func | 1822 | `(i32 i32) -> (i32)` |
| `W3AK` | func | 2259 | `(i32 i32 i32 i32) -> (i32)` |
| `yK3K` | func | 3658 | `() -> (i32 i32)` |
| `xFJL` | func | 2749 | `(i32 i32 i32 i32 i32) -> ()` |
| `AXan` | func | 3858 | `() -> (i32)` |
| `klqC` | func | 853 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Mkhu` | func | 3644 | `(i32) -> (i32 i32)` |
| `jbkq` | func | 3351 | `(i32) -> (i32)` |
| `p4Hi` | func | 3639 | `(i32) -> (i32 i32)` |
| `E6WE` | func | 3022 | `(i32 i32 i32) -> (i32)` |
| `nZFc` | func | 3006 | `(i32) -> (i32)` |
| `oiSV` | func | 2485 | `(i32 f64 f64 f64) -> (i32)` |
| `dl5E` | func | 3367 | `(i32) -> (i32)` |
| `liNn` | func | 3037 | `(i32) -> (i32)` |
| `rNND` | func | 2156 | `(i32 i32) -> (i32)` |
| `HY1k` | func | 3418 | `(i32) -> (i32)` |
| `IJNh` | func | 2621 | `(i32 i32) -> (i32)` |
| `L8BZ` | func | 3617 | `(i32 i32 i32) -> (i32 i32)` |
| `BuGo` | func | 2403 | `(i32) -> (i32)` |
| `tstd` | func | 3771 | `() -> ()` |
| `G0ZG` | func | 3616 | `(i32 i32 i32) -> (i32 i32)` |
| `FImt` | func | 3047 | `(i32) -> (i32)` |
| `qfRz` | func | 3630 | `(i32 i32) -> (i32 i32)` |
| `UHLo` | func | 3097 | `(i32) -> ()` |
| `k1gc` | global | 1 | `` |
| `t7xH` | func | 2946 | `(i32) -> (i32)` |
| `MxT1` | global | 2 | `` |
| `iFlK` | func | 2871 | `(i32 i32) -> (i32)` |
| `fqiX` | func | 3595 | `(i32 i32) -> ()` |
| `Uasb` | func | 1586 | `(i32 i32) -> (i32)` |
| `P7Sr` | func | 2684 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `W8JH` | func | 1955 | `(i32 f64 f64 f64) -> (i32)` |
| `T89Y` | func | 2752 | `(i32 i32) -> ()` |
| `i6Ol` | func | 1785 | `(i32 i32 i32 i32) -> ()` |
| `P9R1` | func | 3758 | `(i32 i32 i32) -> ()` |
| `NUeu` | func | 2322 | `(i32) -> ()` |
| `f4R9` | func | 3638 | `(i32) -> (i32 i32)` |
| `BoN6` | func | 2836 | `(i32 i32) -> (i32)` |
| `xvFn` | func | 880 | `(i32) -> (i32)` |
| `kQWK` | func | 2219 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vFfM` | func | 2838 | `(i32 i32) -> (i32)` |
| `UgSa` | func | 3039 | `(i32 i32) -> (i32)` |
| `mEHp` | func | 3625 | `(i32 i32) -> (i32 i32)` |
| `AcXh` | func | 3628 | `(i32 i32) -> (i32 i32)` |
| `mrta` | func | 3827 | `(i32) -> (i32)` |
| `eQOu` | func | 1568 | `(i32) -> (i32)` |
| `jVA0` | func | 3027 | `(i32) -> (i32)` |
| `dlXf` | func | 3854 | `(f64) -> (f64)` |
| `uTDy` | func | 3844 | `() -> (i32)` |
| `PRvT` | func | 3659 | `() -> (i32 i32)` |
| `lPiP` | func | 3025 | `(i32) -> (i32)` |
| `mVwJ` | func | 3769 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `GMFk` | func | 2380 | `(i32) -> (i32)` |
| `Tr3w` | func | 3344 | `(i32) -> (i32)` |
| `VrVv` | func | 3038 | `(i32 i32) -> (i32)` |
| `GoiY` | func | 2140 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rvC8` | func | 2740 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Ezlk` | func | 3828 | `(i32) -> ()` |
| `Zsf4` | func | 3003 | `(i32) -> (i32)` |
| `LsFM` | func | 1806 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LYFr` | func | 892 | `(i32 i32) -> (i32)` |
| `EhzI` | func | 2231 | `() -> (i32)` |
| `fj1j` | func | 3377 | `(i32) -> (i32)` |
| `BD55` | func | 732 | `(i32 i32 i32) -> (i32)` |
| `BfYX` | func | 3641 | `(i32) -> (i32 i32)` |
| `VmT2` | func | 2890 | `(i32 i32 i32 i32) -> (i32)` |
| `oOfO` | func | 841 | `(i32 i32) -> (i32)` |
| `r7wL` | func | 3231 | `(i32 i32 i32) -> (i32)` |
| `U7Qc` | func | 3626 | `(i32 i32) -> (i32 i32)` |
| `QPsT` | func | 1985 | `(i32 i32 i32 i32 i32) -> ()` |
| `QTje` | func | 2468 | `(i32 f64) -> (i32)` |
| `suZH` | func | 3004 | `(i32) -> (i32)` |
| `CPpm` | func | 1813 | `(i32 i32 i32 i32) -> (i32)` |
| `Z2nF` | func | 1484 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `NtQZ` | func | 3002 | `(i32) -> (i32)` |
| `ryzO` | func | 1923 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MY92` | func | 3617 | `(i32 i32 i32) -> (i32 i32)` |
| `zaqK` | func | 1869 | `(i32 i32 i32) -> (i32)` |
| `hDzF` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `nhg1` | func | 3048 | `(i32) -> (i32)` |
| `QexG` | func | 3656 | `() -> (i32 i32)` |
| `l4CD` | func | 1061 | `(i32 i32) -> (i32)` |
| `dha0` | func | 2925 | `(i32 i32 f64) -> ()` |
| `GC9z` | func | 2996 | `() -> (i32)` |
| `p4eO` | func | 3617 | `(i32 i32 i32) -> (i32 i32)` |
| `XXNn` | func | 1140 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PwqA` | func | 3783 | `(i32) -> ()` |
| `KBBD` | func | 3050 | `(i32 i32) -> ()` |
| `hWVO` | func | 1111 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `LM3u` | func | 3686 | `(i32 i32 i32 i32) -> ()` |
| `VikC` | func | 2711 | `(i32 f64) -> (i32)` |
| `xYwA` | func | 3822 | `() -> (f64)` |
| `MfKV` | func | 3008 | `(i32) -> (i32)` |
| `yp1c` | func | 1951 | `(i32 i32) -> ()` |
| `VCYq` | func | 2315 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `KvgZ` | func | 3020 | `(i32 i32) -> ()` |
| `Hk2j` | func | 2442 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 926 · max 926
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2735984, `i32` = i32.const 2737052

## Functions

- 3,469 bodies · 4,879,421 code bytes · avg 1.4 KB
- instruction scan: 3,469 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 190 |
| <= 64 bytes | 130 |
| <= 128 bytes | 302 |
| <= 256 bytes | 440 |
| <= 512 bytes | 805 |
| <= 1024 bytes | 718 |
| <= 2048 bytes | 485 |
| <= 4096 bytes | 211 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,444 | 90,799 | local.get×26707, i32.const×9972, i32.load×5720, local.set×4979, local.tee×4709 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,407 | 55,041 | local.get×15608, i32.const×6516, i32.add×3216, i32.load×3075, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,978 | 47,720 | local.get×14428, i32.const×5741, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,161 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1047, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,768 | 16,435 | local.get×4661, i32.const×2263, i32.load×1011, i32.add×768, local.set×743 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 30,069 | 14,471 | local.get×3865, i32.const×1969, local.set×752, br_if×655, i32.load×625 |
| 7 | `(i32 i32) -> ()` | 92 | 28,744 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,397 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,274 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 177 | 46,024 | 20,731 | local.get×5820, i32.const×2421, local.set×1187, i32.load×1007, br_if×1002 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 89 | `(i32 i32) -> (i32)` | 71 | 24,562 | 9,937 | local.get×2959, i32.const×1299, i64.store×577, local.set×561, i32.load×448 |
| 228 | `(i32 i32) -> ()` | 10 | 39,074 | 18,885 | local.get×6688, i32.load×1844, i32.const×1411, end×1198, i32.add×1075 |
| 257 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 842 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1903 | `(i32 i32) -> (i32)` | 180 | 64,196 | 22,802 | local.get×7893, i32.const×2715, i64.store×2608, i64.load×1554, i64.const×1274 |
| 2367 | `(i32 i32) -> ()` | 112 | 42,007 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2855 | `(i32 i32) -> ()` | 406 | 150,037 | 67,217 | local.get×19305, i32.const×8365, local.set×3976, i32.load×3249, end×2889 |
| 3404 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3405 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3429 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b000053_packfs_mes
vs_mesh_0040b000053_packvs_mesh_0040b0b0073vs_mesh_0040d000053_l3vs_mesh_0040d000053_l7vs_mesh_0040d040073_l3vs_mesh_0040d040073_l7vs_mesh_0040d0b0053_l1vs_mesh_0040d0b0073_l1vs_mesh_0042b000053vs_mes
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 651,939 |
| `i32.const` | 274,898 |
| `local.tee` | 118,485 |
| `local.set` | 114,763 |
| `i32.load` | 109,597 |
| `i32.add` | 104,331 |
| `end` | 94,902 |
| `br_if` | 77,180 |
| `i32.store` | 55,244 |
| `block` | 44,402 |
| `i64.store` | 40,495 |
| `i64.const` | 38,267 |
| `call` | 36,496 |
| `if` | 36,448 |
| `i64.load` | 29,837 |
| `i32.sub` | 28,805 |
| `br` | 27,629 |
| `i32.eqz` | 23,406 |
| `select` | 21,082 |
| `i32.and` | 20,240 |
| `i32.load8_u` | 20,109 |
| `i32.ne` | 19,220 |
| `i32.shl` | 19,216 |
| `i32.eq` | 16,840 |
| `i32.store8` | 15,898 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,469/3,469 (degraded: 0)
