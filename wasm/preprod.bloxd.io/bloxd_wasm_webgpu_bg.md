# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `4rici8.5a649d89` · analyzed 2026-12-25T00:02:09+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.4b2cca76d2b60a56ef35.wasm
> 6,408,056 bytes (6.1 MB) · sha256 `0d599a89ab41b5ba…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,383,019 → 6,408,056 bytes (+25,037)
- defined functions 3,437 → 3,452
- code bytes 4,839,168 → 4,852,648
- data bytes 1,488,913 → 1,500,401
- name-section module id `6f195e831ca45bc0.13319` → `1c300f58f0098ca7.13371`
- export identifiers rotated by the obfuscator: 1/186 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040`; `standingsittingzombieglidingdrivingsleepingridingShearedSadd`; `vs_mesh_0040b000053_packvs_mesh_0040b0b0073vs_mesh_0040d0000`
- removed embedded strings: `fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040`; `standingsittingzombieglidingdrivingsleepingridingShearedSadd`; `terrain-atlas1-anim-packed-cellsterrain-atlas1-anim-lit-pack`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,452 / 397 |
| Exports / imports | 186 / 398 |
| Code bytes (function bodies) | 4,852,648 (4.6 MB) |
| Total local variables | 36,813 |
| Instructions (scanable bodies) | 2,267,891 |
| Data segments / bytes | 4,358 / 1,500,401 |
| Element segments / entries | 1 / 919 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `1c300f58f0098ca7.13371` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,669 | 192 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,518 | 3452 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,845 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,858,977 | 3452 |
| 11 | data | 1,535,672 | 4358 |
| 0 | custom:name | 30 | — |

## Types

192 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `O342.d1w8` | memory | `[128..14648]` |
| 0 | `O342.B4RP` | func | `(i32) -> (i32)` |
| 1 | `O342.MYnn` | func | `(i32) -> (f64)` |
| 2 | `O342.X8WJ` | func | `(i32) -> (i32)` |
| 3 | `O342.BYcC` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `O342.Hutt` | func | `(i32) -> (i32)` |
| 5 | `O342.XaIB` | func | `(i32) -> ()` |
| 6 | `O342.Zb2j` | func | `(i32 i32) -> ()` |
| 7 | `O342.htyd` | func | `(i32 i32) -> ()` |
| 8 | `O342.znHY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `O342.xvlY` | func | `(i32 i32) -> (i32)` |
| 10 | `O342.zaud` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `O342.mwup` | func | `(i32 i32) -> (i32)` |
| 12 | `O342.lLbR` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `O342.GuXg` | func | `(i32) -> (i32)` |
| 14 | `O342.RlMa` | func | `(i32 i32) -> (i32)` |
| 15 | `O342.u9VF` | func | `(i32 i32) -> (i32)` |
| 16 | `O342.EzqG` | func | `(i32 i32) -> ()` |
| 17 | `O342.WUbw` | func | `(i32) -> (i32)` |
| 18 | `O342.cIYf` | func | `(i32) -> (i32)` |
| 19 | `O342.KTYS` | func | `(i32) -> (i32)` |
| 20 | `O342.L1B5` | func | `(i32 i32) -> (i32)` |
| 21 | `O342.ZUOH` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `O342.Js4E` | func | `(i32 i32 i32) -> ()` |
| 23 | `O342.xDu3` | func | `(i32 i32) -> (i32)` |
| 24 | `O342.lxOw` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `O342.eCoW` | func | `(i32) -> (i32)` |
| 26 | `O342.E6gM` | func | `(i32) -> (i32)` |
| 27 | `O342.HRCT` | func | `(i32) -> (i32)` |
| 28 | `O342.eJxo` | func | `(i32) -> (i32)` |
| 29 | `O342.rIqy` | func | `(i32) -> (i32)` |
| 30 | `O342.Y4Cc` | func | `(i32) -> (i32)` |
| 31 | `O342.Yict` | func | `() -> (i32)` |
| 32 | `O342.wFeO` | func | `(i32 i32 i32) -> ()` |
| 33 | `O342.S5YN` | func | `(i32 i32) -> (i32)` |
| 34 | `O342.XQJ0` | func | `(i32) -> (i32)` |
| 35 | `O342.XzUK` | func | `(i32) -> (i32)` |
| 36 | `O342.ScBq` | func | `(i32) -> ()` |
| 37 | `O342.Sufm` | func | `(i32) -> (i32)` |
| 38 | `O342.xHyl` | func | `(i32) -> (i32)` |
| 39 | `O342.b6sV` | func | `(i32) -> ()` |
| 40 | `O342.V18q` | func | `(i32) -> ()` |
| 41 | `O342.ojU4` | func | `(i32 i32) -> ()` |
| 42 | `O342.pBoq` | func | `(i32 i32 i32) -> (i32)` |
| 43 | `O342.Y5Sg` | func | `(i32) -> ()` |
| 44 | `O342.jqAo` | func | `(i32) -> ()` |
| 45 | `O342.mHYb` | func | `() -> (i32)` |
| 46 | `O342.Z1lS` | func | `(i32 i32) -> (i32)` |
| 47 | `O342.tCyv` | func | `(i32 i32) -> (i32)` |
| 48 | `O342.nTlL` | func | `(i32) -> (i32)` |
| 49 | `O342.vbHH` | func | `(i32) -> (i32)` |
| 50 | `O342.asYV` | func | `(i32) -> (i32)` |
| 51 | `O342.jk7J` | func | `(i32 i32) -> ()` |
| 52 | `O342.zxZF` | func | `(i32) -> (i32)` |
| 53 | `O342.gW05` | func | `(i32) -> ()` |
| 54 | `O342.AjzE` | func | `(i32 i32) -> (i32)` |
| 55 | `O342.uVPe` | func | `(i32) -> (i32)` |
| 56 | `O342.UCBN` | func | `(i32 i32 i32 i32) -> ()` |
| 57 | `O342.Apel` | func | `(i32) -> (i32)` |
| 58 | `O342.uND9` | func | `(i32 i32) -> ()` |
| 59 | `O342.hqfA` | func | `(i32 i32) -> (i32)` |
| 60 | `O342.CZZh` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `O342.jK0k` | func | `(i32 i32 i32) -> (i32)` |
| 62 | `O342.ILob` | func | `(i32 i32 i32) -> ()` |
| 63 | `O342.HH4Q` | func | `(i32 i32) -> ()` |
| 64 | `O342.C8ez` | func | `(i32) -> (i32)` |
| 65 | `O342.d5k5` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `O342.WNrN` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `O342.i5US` | func | `(i32) -> ()` |
| 68 | `O342.ayLn` | func | `(i32 i32 i32) -> ()` |
| 69 | `O342.QSSy` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `O342.f4qV` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `O342.zUty` | func | `(i32 i32 f64) -> ()` |
| 72 | `O342.Be01` | func | `(i32) -> (i32)` |
| 73 | `O342.c1s4` | func | `(i32 i32) -> ()` |
| 74 | `O342.m8Pd` | func | `(i32 i32 i32) -> ()` |
| 75 | `O342.aV6j` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `O342.Sdnl` | func | `(i32 i32) -> ()` |
| 77 | `O342.fGAb` | func | `(i32 i32 i32) -> ()` |
| 78 | `O342.PYXI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `O342.zrSy` | func | `(i32) -> ()` |
| 80 | `O342.jyZN` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `O342.FsnU` | func | `(i32 i32 i32) -> ()` |
| 82 | `O342.ctW0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `O342.y4jh` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `O342.bH3B` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `O342.UljT` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `O342.zVmz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `O342.UyoE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `O342.cWEc` | func | `(i32 i32 i32) -> ()` |
| 89 | `O342.kYki` | func | `(i32) -> ()` |
| 90 | `O342.lwVx` | func | `(i32) -> (i32)` |
| 91 | `O342.A3lk` | func | `(i32 i32) -> (i32)` |
| 92 | `O342.cV4C` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `O342.IOob` | func | `(i32 i32 i32) -> ()` |
| 94 | `O342.HDPU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `O342.xMmf` | func | `() -> (f64)` |
| 96 | `O342.xIYn` | func | `() -> (f64)` |
| 97 | `O342.Ylfj` | func | `(i32 i32) -> ()` |
| 98 | `O342.MCzs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `O342.sgFk` | func | `(i32) -> (i32)` |
| 100 | `O342.QHnb` | func | `(i32) -> (i32)` |
| 101 | `O342.QARG` | func | `(i32) -> (i32)` |
| 102 | `O342.O0QR` | func | `() -> (i32)` |
| 103 | `O342.dwNX` | func | `() -> (i32)` |
| 104 | `O342.tJK5` | func | `() -> (i32)` |
| 105 | `O342.slwK` | func | `() -> (i32)` |
| 106 | `O342.PdR8` | func | `(i32 i32) -> (i32)` |
| 107 | `O342.pZlN` | func | `(i32) -> ()` |
| 108 | `O342.FyPT` | func | `(i32 i32) -> (i32)` |
| 109 | `O342.FrIa` | func | `(i32) -> (i32)` |
| 110 | `O342.WhDQ` | func | `() -> (f64)` |
| 111 | `O342.Mtq2` | func | `(i32 i32) -> (i32)` |
| 112 | `O342.RFCd` | func | `(i32) -> (i32)` |
| 113 | `O342.FfGa` | func | `(i32 i32) -> ()` |
| 114 | `O342.DELK` | func | `(i32 i32) -> ()` |
| 115 | `O342.gqPR` | func | `(i32 i32) -> ()` |
| 116 | `O342.Tnk9` | func | `(i32 f32) -> ()` |
| 117 | `O342.GDWo` | func | `(i32 f32) -> ()` |
| 118 | `O342.EeEm` | func | `(i32 i32) -> ()` |
| 119 | `O342.AeUj` | func | `(i32 i32) -> ()` |
| 120 | `O342.klas` | func | `(i32 i32) -> ()` |
| 121 | `O342.jZlc` | func | `(i32 i32) -> ()` |
| 122 | `O342.k7Kb` | func | `(i32 i32 i32) -> ()` |
| 123 | `O342.bArj` | func | `(i32 i32) -> (i32)` |
| 124 | `O342.S9IY` | func | `(i32 i32) -> (i32)` |
| 125 | `O342.l0R7` | func | `(i32 i32) -> ()` |
| 126 | `O342.BFB7` | func | `(i32 i32) -> ()` |
| 127 | `O342.C7w3` | func | `(i32 i32) -> ()` |
| 128 | `O342.pRLo` | func | `(i32 i32) -> ()` |
| 129 | `O342.Ffyc` | func | `(i32 f64) -> ()` |
| 130 | `O342.AOYs` | func | `(i32 f64) -> ()` |
| 131 | `O342.TFwJ` | func | `(i32 i32) -> ()` |
| 132 | `O342.w6Lz` | func | `(i32 i32 i32) -> ()` |
| 133 | `O342.NNrb` | func | `(i32 i32) -> ()` |
| 134 | `O342.XmUR` | func | `(i32 i32) -> (i32)` |
| 135 | `O342.NrbY` | func | `(i32 i32 i32) -> ()` |
| 136 | `O342.HbC0` | func | `(i32 i32 i32) -> ()` |
| 137 | `O342.T5UJ` | func | `(i32 i32) -> (i32)` |
| 138 | `O342.uEJ2` | func | `(i32 i32) -> (i32)` |
| 139 | `O342.mxeS` | func | `(i32 i32 i32) -> ()` |
| 140 | `O342.fAvm` | func | `(i32 i32 i32) -> ()` |
| 141 | `O342.ODrz` | func | `(i32 i32) -> (i32)` |
| 142 | `O342.WPI5` | func | `(i32) -> (i32)` |
| 143 | `O342.rLjV` | func | `(i32) -> (i32)` |
| 144 | `O342.TmGl` | func | `(i32 i32) -> ()` |
| 145 | `O342.NAWH` | func | `(i32 i32) -> ()` |
| 146 | `O342.ASmO` | func | `(i32 i32) -> ()` |
| 147 | `O342.UJXD` | func | `(i32 i32) -> ()` |
| 148 | `O342.GWAf` | func | `(i32 i32) -> ()` |
| 149 | `O342.ZNo3` | func | `(i32 i32) -> ()` |
| 150 | `O342.QxQH` | func | `(i32 i32) -> ()` |
| 151 | `O342.vZa0` | func | `(i32 f64) -> ()` |
| 152 | `O342.oCgC` | func | `(i32 i32) -> ()` |
| 153 | `O342.FkJ6` | func | `(i32 i32) -> ()` |
| 154 | `O342.Ls1A` | func | `(i32 i32) -> ()` |
| 155 | `O342.hwHi` | func | `(i32 i32) -> ()` |
| 156 | `O342.erC2` | func | `(i32 i32) -> ()` |
| 157 | `O342.QwTW` | func | `(i32 i32) -> ()` |
| 158 | `O342.M5L3` | func | `(i32 i32) -> ()` |
| 159 | `O342.BRn8` | func | `(i32 i32) -> ()` |
| 160 | `O342.CieY` | func | `(i32 i32) -> ()` |
| 161 | `O342.v5u2` | func | `(i32 i32 i32) -> ()` |
| 162 | `O342.crVG` | func | `(i32 i32 i32) -> ()` |
| 163 | `O342.y5yu` | func | `(i32 i32) -> (i32)` |
| 164 | `O342.lgMn` | func | `(i32 i32) -> ()` |
| 165 | `O342.JSCV` | func | `(i32 i32) -> ()` |
| 166 | `O342.FUAO` | func | `(i32 f64) -> ()` |
| 167 | `O342.wBUy` | func | `(i32 i32) -> ()` |
| 168 | `O342.iqQF` | func | `(i32 i32) -> ()` |
| 169 | `O342.uR3V` | func | `(i32 i32) -> ()` |
| 170 | `O342.zCRB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `O342.Ugxm` | func | `(i32 i32) -> ()` |
| 172 | `O342.A9sq` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `O342.wi23` | func | `(i32 f64) -> ()` |
| 174 | `O342.ZdT2` | func | `(i32 f64) -> ()` |
| 175 | `O342.UjVc` | func | `(i32 f64) -> ()` |
| 176 | `O342.JE8f` | func | `(i32 f64) -> ()` |
| 177 | `O342.H5lG` | func | `(i32 i32) -> ()` |
| 178 | `O342.j6by` | func | `(i32 i32) -> ()` |
| 179 | `O342.mdy6` | func | `(i32 i32) -> ()` |
| 180 | `O342.NjKI` | func | `(i32 i32) -> ()` |
| 181 | `O342.Ob6D` | func | `(i32 i32) -> ()` |
| 182 | `O342.WvUo` | func | `(i32 i32 i32) -> ()` |
| 183 | `O342.AOKr` | func | `(i32 i32) -> ()` |
| 184 | `O342.Cz6O` | func | `(i32 f32) -> ()` |
| 185 | `O342.zYeP` | func | `(i32 i32) -> ()` |
| 186 | `O342.WtpJ` | func | `(i32 i32) -> ()` |
| 187 | `O342.ukux` | func | `(i32 i32) -> ()` |
| 188 | `O342.b6DH` | func | `(i32 i32) -> ()` |
| 189 | `O342.JSis` | func | `(i32 i32) -> ()` |
| 190 | `O342.YWQb` | func | `(i32 i32) -> ()` |
| 191 | `O342.HucO` | func | `(i32 i32) -> ()` |
| 192 | `O342.lK8V` | func | `(i32 i32) -> ()` |
| 193 | `O342.nFm6` | func | `(i32 i32) -> ()` |
| 194 | `O342.KDXp` | func | `(i32 i32) -> ()` |
| 195 | `O342.liiO` | func | `(i32 i32) -> ()` |
| 196 | `O342.kd42` | func | `(i32 i32) -> ()` |
| 197 | `O342.kl45` | func | `(i32 i32) -> (i32)` |
| 198 | `O342.Mn3f` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `O342.h8te` | func | `(i32 i32) -> ()` |
| 200 | `O342.umDA` | func | `(i32 i32 i32) -> ()` |
| 201 | `O342.aRbF` | func | `(i32 i32) -> (i32)` |
| 202 | `O342.MNlk` | func | `(i32) -> (i32)` |
| 203 | `O342.UbDy` | func | `(i32 i32) -> ()` |
| 204 | `O342.WxVi` | func | `(i32 i32) -> ()` |
| 205 | `O342.DlBU` | func | `(i32 i32) -> ()` |
| 206 | `O342.aSUV` | func | `(i32 i32) -> ()` |
| 207 | `O342.yMFI` | func | `(i32 i32) -> ()` |
| 208 | `O342.egLL` | func | `(i32 i32) -> ()` |
| 209 | `O342.tbUk` | func | `(i32 i32) -> ()` |
| 210 | `O342.Dyo3` | func | `(i32 i32) -> ()` |
| 211 | `O342.BzSM` | func | `(i32) -> (i32)` |
| 212 | `O342.S43I` | func | `(i32 i32 i32) -> ()` |
| 213 | `O342.pB6k` | func | `(i32 i32) -> ()` |
| 214 | `O342.LkaR` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `O342.Vrva` | func | `(i32 i32) -> ()` |
| 216 | `O342.LLnj` | func | `(i32) -> ()` |
| 217 | `O342.shUU` | func | `(i32 i32) -> ()` |
| 218 | `O342.YHnW` | func | `(i32) -> (i32)` |
| 219 | `O342.TWbj` | func | `(i32 i32 i32) -> ()` |
| 220 | `O342.Noj6` | func | `(i32 i32) -> ()` |
| 221 | `O342.R9rU` | func | `(i32 i32) -> ()` |
| 222 | `O342.grVu` | func | `(i32 i32) -> ()` |
| 223 | `O342.swDx` | func | `(i32 i32) -> ()` |
| 224 | `O342.Nvzb` | func | `(i32 i32) -> (i32)` |
| 225 | `O342.zcrT` | func | `(i32 i32) -> ()` |
| 226 | `O342.sJIJ` | func | `(i32 i32) -> ()` |
| 227 | `O342.NLD1` | func | `(i32 i32) -> ()` |
| 228 | `O342.ADJ3` | func | `(i32 i32) -> ()` |
| 229 | `O342.R7hn` | func | `(i32 i32) -> ()` |
| 230 | `O342.xKE9` | func | `(i32 i32) -> ()` |
| 231 | `O342.D3fL` | func | `(i32 i32) -> ()` |
| 232 | `O342.wmRg` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `O342.HD78` | func | `(i32) -> (i32)` |
| 234 | `O342.tQoR` | func | `(i32) -> ()` |
| 235 | `O342.YU5L` | func | `(i32 f64) -> ()` |
| 236 | `O342.bbuR` | func | `(i32 i32) -> ()` |
| 237 | `O342.IBCa` | func | `(i32 i32) -> ()` |
| 238 | `O342.VPb8` | func | `(i32 i32 i32) -> ()` |
| 239 | `O342.RmcJ` | func | `(i32 i32) -> (i32)` |
| 240 | `O342.f0pM` | func | `(i32 i32) -> ()` |
| 241 | `O342.JkdK` | func | `(i32 i32) -> ()` |
| 242 | `O342.hgoi` | func | `(i32 i32) -> ()` |
| 243 | `O342.xIXO` | func | `(i32 i32 i32) -> ()` |
| 244 | `O342.LFT0` | func | `(i32 i32) -> ()` |
| 245 | `O342.cPMb` | func | `(i32 i32) -> ()` |
| 246 | `O342.G1FQ` | func | `(i32 i32) -> ()` |
| 247 | `O342.vkkh` | func | `(i32 i32 i32) -> ()` |
| 248 | `O342.Zml3` | func | `(i32 i32) -> ()` |
| 249 | `O342.OT9G` | func | `(i32 i32) -> ()` |
| 250 | `O342.bLVT` | func | `(i32 i32 i32) -> ()` |
| 251 | `O342.sYH4` | func | `(i32 i32) -> (i32)` |
| 252 | `O342.Iggd` | func | `(i32 i32) -> ()` |
| 253 | `O342.OyWC` | func | `(i32 i32 i32) -> ()` |
| 254 | `O342.esVg` | func | `(i32 i32) -> ()` |
| 255 | `O342.GxYc` | func | `(i32 f64) -> ()` |
| 256 | `O342.AvRo` | func | `(i32 i32) -> ()` |
| 257 | `O342.Ipnm` | func | `(i32 f64) -> ()` |
| 258 | `O342.WopV` | func | `(i32 i32 i32) -> ()` |
| 259 | `O342.ebQm` | func | `(i32 i32) -> ()` |
| 260 | `O342.TfmH` | func | `(i32 i32 i32) -> ()` |
| 261 | `O342.Z7pf` | func | `(i32 i32) -> ()` |
| 262 | `O342.vKu3` | func | `(i32 i32) -> ()` |
| 263 | `O342.MDty` | func | `(i32 i32) -> ()` |
| 264 | `O342.IxFj` | func | `(i32 i32 i32) -> ()` |
| 265 | `O342.LzgC` | func | `(i32 i32) -> ()` |
| 266 | `O342.BQ62` | func | `(i32 i32) -> ()` |
| 267 | `O342.f4Dg` | func | `(i32 i32) -> ()` |
| 268 | `O342.h8Br` | func | `(i32 i32) -> ()` |
| 269 | `O342.W9Nd` | func | `(i32 f32) -> ()` |
| 270 | `O342.EvkO` | func | `(i32 f32) -> ()` |
| 271 | `O342.jHRm` | func | `(i32 i32) -> ()` |
| 272 | `O342.L787` | func | `(i32 i32) -> ()` |
| 273 | `O342.hy6L` | func | `(i32 i32) -> ()` |
| 274 | `O342.XLV4` | func | `(i32 i32) -> ()` |
| 275 | `O342.JC8y` | func | `(i32 i32) -> ()` |
| 276 | `O342.Ag5V` | func | `(i32 i32) -> ()` |
| 277 | `O342.L9qt` | func | `(i32 i32) -> ()` |
| 278 | `O342.ATVF` | func | `(i32 i32) -> ()` |
| 279 | `O342.IWOV` | func | `(i32 i32) -> ()` |
| 280 | `O342.d9wj` | func | `(i32 i32) -> ()` |
| 281 | `O342.B5Jn` | func | `(i32 i32) -> ()` |
| 282 | `O342.yxkS` | func | `(i32 i32) -> ()` |
| 283 | `O342.UF1N` | func | `(i32 i32) -> ()` |
| 284 | `O342.WrRE` | func | `(i32 i32) -> ()` |
| 285 | `O342.cpi2` | func | `(i32 i32) -> ()` |
| 286 | `O342.cE34` | func | `(i32 i32) -> ()` |
| 287 | `O342.YTnh` | func | `(i32 i32) -> ()` |
| 288 | `O342.uzuX` | func | `(i32 i32) -> ()` |
| 289 | `O342.Uv5y` | func | `(i32 i32 i32) -> ()` |
| 290 | `O342.mECB` | func | `(i32 i32 i32) -> ()` |
| 291 | `O342.GJca` | func | `(i32 i32) -> ()` |
| 292 | `O342.aY4H` | func | `(i32 i32) -> ()` |
| 293 | `O342.xdLu` | func | `(i32 i32) -> ()` |
| 294 | `O342.gjoO` | func | `(i32 i32) -> ()` |
| 295 | `O342.BNlU` | func | `(i32 i32) -> ()` |
| 296 | `O342.ao8N` | func | `(i32 i32) -> ()` |
| 297 | `O342.oXyF` | func | `(i32 i32) -> ()` |
| 298 | `O342.Kz4t` | func | `(i32 i32) -> ()` |
| 299 | `O342.aM4U` | func | `(i32 i32) -> ()` |
| 300 | `O342.Nr91` | func | `(i32 i32) -> ()` |
| 301 | `O342.KnNu` | func | `(i32 i32) -> ()` |
| 302 | `O342.gD7K` | func | `(i32 i32) -> (i32)` |
| 303 | `O342.PHJj` | func | `(i32 i32) -> ()` |
| 304 | `O342.gS9g` | func | `(i32 i32 i32) -> ()` |
| 305 | `O342.D2pW` | func | `(i32 i32) -> ()` |
| 306 | `O342.YiRa` | func | `(i32 i32) -> ()` |
| 307 | `O342.R6vI` | func | `(i32 i32) -> ()` |
| 308 | `O342.tnQE` | func | `(i32 i32 i32) -> ()` |
| 309 | `O342.emZt` | func | `(i32 i32) -> (i32)` |
| 310 | `O342.Pa2i` | func | `(i32 i32 i32) -> ()` |
| 311 | `O342.tp2D` | func | `(i32 i32 i32) -> ()` |
| 312 | `O342.f0Oh` | func | `(i32 i32) -> ()` |
| 313 | `O342.PLB9` | func | `(i32 i32) -> ()` |
| 314 | `O342.B5d0` | func | `(i32 i32) -> ()` |
| 315 | `O342.VlVD` | func | `(i32 i32) -> ()` |
| 316 | `O342.kzZ5` | func | `(i32 i32) -> (i32)` |
| 317 | `O342.OtMy` | func | `(i32) -> (i32)` |
| 318 | `O342.phxs` | func | `(i32) -> (i32)` |
| 319 | `O342.nhsA` | func | `(i32) -> (i32)` |
| 320 | `O342.eC06` | func | `(i32) -> (i32)` |
| 321 | `O342.JAIZ` | func | `(i32) -> (i32)` |
| 322 | `O342.r0m8` | func | `(i32) -> (i32)` |
| 323 | `O342.IDzf` | func | `(i32) -> (i32)` |
| 324 | `O342.Bp9u` | func | `(i32) -> (i32)` |
| 325 | `O342.MkmT` | func | `(i32) -> (i32)` |
| 326 | `O342.ZcMF` | func | `(i32) -> (i32)` |
| 327 | `O342.Vy33` | func | `(i32) -> (i32)` |
| 328 | `O342.zsHT` | func | `(i32) -> (i32)` |
| 329 | `O342.VC2X` | func | `(i32) -> (i32)` |
| 330 | `O342.Fsso` | func | `(i32) -> (i32)` |
| 331 | `O342.LCiR` | func | `(i32) -> (f64)` |
| 332 | `O342.tGps` | func | `(i32) -> (f64)` |
| 333 | `O342.hxL4` | func | `(i32) -> (i32)` |
| 334 | `O342.WJHD` | func | `(i32) -> (f64)` |
| 335 | `O342.unI4` | func | `(i32) -> (i32)` |
| 336 | `O342.V22Y` | func | `(i32) -> (i32)` |
| 337 | `O342.e1X0` | func | `(i32) -> (i32)` |
| 338 | `O342.lr1c` | func | `(i32) -> (i32)` |
| 339 | `O342.LgC9` | func | `(i32) -> (i32)` |
| 340 | `O342.bXFN` | func | `(i32) -> (i32)` |
| 341 | `O342.rYQI` | func | `(i32) -> (i32)` |
| 342 | `O342.QlxT` | func | `(i32) -> (i32)` |
| 343 | `O342.qxe1` | func | `(i32) -> (i32)` |
| 344 | `O342.nM65` | func | `(i32) -> (i32)` |
| 345 | `O342.tHr6` | func | `(i32) -> (i32)` |
| 346 | `O342.YMNP` | func | `(i32) -> (i32)` |
| 347 | `O342.BEDb` | func | `(i32) -> (i32)` |
| 348 | `O342.TQrP` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `O342.equS` | func | `() -> (i32)` |
| 350 | `O342.iGUp` | func | `(i32 i32) -> ()` |
| 351 | `O342.ECzg` | func | `(i32 i32 i32) -> ()` |
| 352 | `O342.KCmB` | func | `(i32 i32 i32) -> ()` |
| 353 | `O342.rQww` | func | `(i32 i32) -> (i32)` |
| 354 | `O342.nQpI` | func | `(i32) -> (i32)` |
| 355 | `O342.DOch` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `O342.UoaR` | func | `(i32) -> ()` |
| 357 | `O342.d9AB` | func | `(i32) -> (i32)` |
| 358 | `O342.nbJU` | func | `(i32 i32) -> ()` |
| 359 | `O342.tpFu` | func | `(i32) -> (i32)` |
| 360 | `O342.lxW6` | func | `(i32) -> (i32)` |
| 361 | `O342.guHQ` | func | `(i32) -> (i32)` |
| 362 | `O342.c4gT` | func | `(i32) -> (i32)` |
| 363 | `O342.FBLP` | func | `(i32) -> (i32)` |
| 364 | `O342.mkdq` | func | `(i32 i32) -> ()` |
| 365 | `O342.I6yc` | func | `(i32 i32) -> ()` |
| 366 | `O342.gYLT` | func | `(i32 i32) -> ()` |
| 367 | `O342.QRUz` | func | `(i32 i32) -> ()` |
| 368 | `O342.Nne9` | func | `(i32 i32) -> ()` |
| 369 | `O342.zKTz` | func | `(i32 i32) -> ()` |
| 370 | `O342.W5Ew` | func | `(i32 i32) -> ()` |
| 371 | `O342.X1gC` | func | `(i32 i32 i32) -> ()` |
| 372 | `O342.nJLw` | func | `(i32 i32) -> ()` |
| 373 | `O342.KpSN` | func | `(i32 i32) -> (i32)` |
| 374 | `O342.FxYx` | func | `(i32) -> (i32)` |
| 375 | `O342.LbQu` | func | `(i32) -> (i32)` |
| 376 | `O342.P9CI` | func | `(i32 i32) -> ()` |
| 377 | `O342.aQ1K` | func | `(i32) -> (i32)` |
| 378 | `O342.WGWa` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `O342.q080` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `O342.ASQQ` | func | `(i32 i32) -> ()` |
| 381 | `O342.jfk9` | func | `(i32) -> (i32)` |
| 382 | `O342.bbJ8` | func | `(i32) -> (i32)` |
| 383 | `O342.a5Cd` | func | `(i32) -> (i32)` |
| 384 | `O342.fggA` | func | `(i32) -> (i32)` |
| 385 | `O342.bKDu` | func | `(i32) -> (i32)` |
| 386 | `O342.FnnT` | func | `(i32) -> (i32)` |
| 387 | `O342.zuKc` | func | `(i32 i32) -> ()` |
| 388 | `O342.ljtG` | func | `(i32 i32) -> (i32)` |
| 389 | `O342.Tgn7` | func | `(i32 i32) -> (i32)` |
| 390 | `O342.Ecgf` | func | `(i32 i32) -> (i32)` |
| 391 | `O342.YQyS` | func | `(i32 i32) -> (i32)` |
| 392 | `O342.yywm` | func | `(i32 i32) -> (i32)` |
| 393 | `O342.EPzt` | func | `(i32 i32) -> (i32)` |
| 394 | `O342.rMqG` | func | `(f64) -> (i32)` |
| 395 | `O342.oejt` | func | `(i32 i32) -> (i32)` |
| 396 | `O342.Zmxm` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `tuye` | func | 2991 | `(i32) -> (i32)` |
| `riRi` | func | 2817 | `(i32 i32) -> (i32)` |
| `L646` | func | 2989 | `(i32) -> (i32)` |
| `tiir` | func | 1359 | `(i32 i32) -> ()` |
| `b26j` | func | 1826 | `(i32 i32) -> (i32)` |
| `D5Tr` | func | 3116 | `(i32 i32) -> ()` |
| `LF0Z` | func | 2984 | `(i32) -> (i32)` |
| `Egp7` | func | 2815 | `(i32 i32) -> (i32)` |
| `dTep` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `LR4R` | func | 3005 | `(i32) -> (i32)` |
| `rsFk` | func | 3614 | `(i32) -> (i32 i32)` |
| `th96` | func | 2384 | `(i32) -> (i32)` |
| `PVWZ` | func | 1806 | `(i32 i32) -> (i32)` |
| `zPlE` | func | 1508 | `(i32 i32 i32) -> ()` |
| `dXJE` | func | 1743 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `OdPj` | func | 3830 | `() -> (i32)` |
| `dDqS` | global | 1 | `` |
| `yERh` | func | 1668 | `(i32 f64 f64) -> (i32)` |
| `J5fL` | func | 1474 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `urKU` | func | 2982 | `(i32) -> (f64)` |
| `ke6U` | func | 3831 | `(f64) -> (f64)` |
| `XiER` | func | 1667 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pBeS` | func | 3619 | `(i32) -> (i32 i32)` |
| `yK00` | func | 1880 | `(i32 i32 i32 i32) -> (i32)` |
| `I5yd` | func | 885 | `(i32 i32) -> (i32)` |
| `cXZD` | func | 3028 | `(i32) -> (i32)` |
| `pVsZ` | global | 2 | `` |
| `yD7Z` | func | 2906 | `(i32 i32 f64) -> ()` |
| `FKKi` | func | 2983 | `(i32) -> (i32)` |
| `gULr` | func | 1922 | `(i32 i32) -> (i32)` |
| `Gitt` | func | 1081 | `(i32 i32) -> (i32)` |
| `hKpV` | func | 2203 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `PESw` | func | 3370 | `(i32) -> ()` |
| `pg3J` | func | 920 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `nEJr` | func | 2965 | `(i32 i32) -> ()` |
| `AjLn` | func | 3420 | `(i32) -> (f64)` |
| `PUBr` | func | 2990 | `(i32) -> (i32)` |
| `XZHg` | func | 2588 | `(i32 f64) -> (i32)` |
| `MNp4` | func | 2241 | `(i32 i32 i32 i32) -> (i32)` |
| `I2oK` | func | 1696 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `B9iz` | func | 3008 | `(i32) -> (i32)` |
| `yxFw` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YMmX` | func | 1083 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `va7b` | func | 2599 | `(i32 i32) -> (i32)` |
| `dcAU` | func | 2449 | `(i32 f64) -> (i32)` |
| `jzMC` | func | 3006 | `(i32) -> (i32)` |
| `DyFR` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `X1oh` | func | 3618 | `(i32) -> (i32 i32)` |
| `Jmv0` | func | 1570 | `(i32) -> ()` |
| `zaA7` | func | 833 | `(i32 i32) -> (i32)` |
| `Y68U` | func | 3094 | `(i32) -> ()` |
| `HXxr` | func | 2987 | `(i32) -> (i32)` |
| `uUIQ` | func | 3604 | `(i32 i32) -> (i32 i32)` |
| `L7LX` | func | 2870 | `(i32 i32 i32 i32) -> (i32)` |
| `Bglm` | func | 2361 | `(i32) -> (i32)` |
| `ciil` | func | 2818 | `(i32 i32) -> (i32)` |
| `ab7O` | func | 2223 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `jecu` | func | 2512 | `(i32 i32 f64) -> ()` |
| `fiqj` | func | 2986 | `(i32) -> (i32)` |
| `G6rp` | func | 2216 | `(i32 f64) -> (f64)` |
| `KuWF` | func | 3835 | `() -> (i32)` |
| `V0ar` | func | 3592 | `(i32 i32 i32) -> (i32 i32)` |
| `mcvM` | func | 1604 | `(i32 i32) -> (i32)` |
| `AIKL` | func | 3019 | `(i32 i32) -> (i32)` |
| `gXDm` | func | 1907 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mnuZ` | func | 3029 | `(i32) -> (i32)` |
| `yn2T` | func | 2871 | `(i32 i32) -> ()` |
| `lPrY` | func | 3003 | `(i32 i32 i32) -> (i32)` |
| `z3nk` | func | 3076 | `(i32) -> ()` |
| `QjLk` | func | 1969 | `(i32 i32 i32 i32 i32) -> ()` |
| `OleF` | func | 3633 | `() -> (i32 i32)` |
| `cMKH` | func | 3212 | `(i32 i32 i32) -> (i32)` |
| `PCLU` | func | 1797 | `(i32 i32 i32 i32) -> (i32)` |
| `FJy4` | func | 1855 | `(i32 i32 i32) -> (i32)` |
| `PNGw` | func | 1104 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `QsNa` | func | 3605 | `(i32 i32) -> (i32 i32)` |
| `kt2N` | func | 2067 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `aA4F` | func | 2423 | `(i32 i32) -> ()` |
| `frYO` | func | 1986 | `(i32 i32 i32 i32) -> (i32)` |
| `aMm8` | func | 2661 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BuDC` | func | 3805 | `(i32) -> ()` |
| `O84j` | func | 2288 | `(i32 i32) -> (i32)` |
| `Ege3` | func | 3620 | `(i32) -> (i32 i32)` |
| `r1IV` | func | 3603 | `(i32 i32) -> (i32 i32)` |
| `rfCX` | func | 1675 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `JxXS` | func | 2487 | `(i32 i32) -> ()` |
| `nrt2` | func | 1557 | `(i32) -> (i32)` |
| `ZceN` | func | 3209 | `(i32 i32) -> ()` |
| `ayON` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `hni4` | func | 1790 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JcPw` | func | 3537 | `() -> ()` |
| `jjjr` | func | 1548 | `(i32) -> (i32)` |
| `J7o4` | func | 726 | `(i32 i32 i32) -> (i32)` |
| `uENV` | func | 2851 | `(i32 i32) -> (i32)` |
| `gOcz` | func | 2988 | `(i32) -> (i32)` |
| `egqg` | func | 3559 | `(i32 i32) -> (i32)` |
| `AGXo` | func | 2304 | `(i32) -> ()` |
| `QIdh` | func | 2122 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EHtq` | func | 1845 | `(i32 f64) -> (f64)` |
| `BQKH` | func | 2985 | `(i32) -> (i32)` |
| `DFUO` | func | 3615 | `(i32) -> (i32 i32)` |
| `ybfS` | func | 3399 | `(i32) -> (i32)` |
| `i0NA` | func | 2689 | `(i32 f64) -> (i32)` |
| `OiZX` | func | 2905 | `(i32) -> (i32)` |
| `vw0W` | func | 933 | `(i32 i32 i32) -> (i32)` |
| `V6o6` | func | 1133 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mp8J` | func | 3030 | `(i32 i32) -> ()` |
| `o5Gq` | func | 2385 | `(i32 i32 i32 i32) -> ()` |
| `LuHj` | func | 3027 | `(i32) -> (i32)` |
| `w24k` | func | 2966 | `(i32) -> (i32)` |
| `TghC` | func | 3748 | `() -> ()` |
| `XzEQ` | func | 561 | `(i32 f64 i32) -> (i32)` |
| `dJr5` | func | 1842 | `(i32 i32) -> (i32)` |
| `twpv` | func | 1053 | `(i32 i32) -> (i32)` |
| `bqgo` | func | 3573 | `(i32 i32) -> ()` |
| `Mb8f` | func | 2215 | `() -> (i32)` |
| `D722` | func | 2139 | `(i32 i32) -> (i32)` |
| `csCp` | func | 3325 | `(i32) -> (i32)` |
| `hvE1` | func | 3617 | `(i32) -> (i32 i32)` |
| `TPj4` | func | 3001 | `(i32 i32) -> ()` |
| `uFGC` | func | 2268 | `(i32 i32 f64 f64 f64) -> ()` |
| `FhIv` | func | 3804 | `(i32) -> (i32)` |
| `Lh5k` | func | 3117 | `() -> (i32)` |
| `COUQ` | func | 3017 | `(i32) -> (i32)` |
| `Nl8k` | func | 2727 | `(i32 i32 i32 i32 i32) -> ()` |
| `eg6W` | func | 2274 | `(i32 i32) -> ()` |
| `ieYq` | func | 2730 | `(i32 i32) -> ()` |
| `syDU` | func | 1747 | `() -> (i32)` |
| `FcqH` | func | 3194 | `(i32 i32) -> ()` |
| `zmtx` | func | 3821 | `() -> (i32)` |
| `W1Bu` | func | 2297 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Tf34` | func | 3672 | `(i32 i32 i32) -> (i32)` |
| `ctgK` | func | 3757 | `(i32) -> ()` |
| `vxyg` | func | 3602 | `(i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `Y5pj` | func | 3661 | `(i32 i32 i32 i32) -> ()` |
| `EhQD` | func | 3674 | `(i32 i32 i32) -> ()` |
| `eCun` | func | 1987 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TsB6` | func | 3348 | `(i32) -> (i32)` |
| `K50Z` | func | 1701 | `(i32) -> (i32)` |
| `oA3C` | func | 3018 | `(i32 i32) -> (i32)` |
| `N1XA` | func | 2816 | `(i32 i32) -> (i32)` |
| `HYnb` | func | 2466 | `(i32 f64 f64 f64) -> (i32)` |
| `fvst` | func | 3601 | `(i32 i32) -> (i32 i32)` |
| `Xhjp` | func | 3002 | `(i32) -> ()` |
| `IeXp` | func | 3567 | `(i32 i32 i32 i32) -> (i32)` |
| `gJqM` | func | 1618 | `(i32 i32 i32) -> (i32)` |
| `ENiz` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `ks8j` | func | 2977 | `() -> (i32)` |
| `osbt` | func | 2717 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `vTg6` | func | 3735 | `(i32 i32 i32) -> ()` |
| `KHhD` | func | 875 | `(i32) -> (i32)` |
| `vXGs` | func | 1529 | `(i32 i32 i32) -> (i32)` |
| `p2E1` | func | 1475 | `(i32 i32 i32 i32) -> (i32)` |
| `qQPd` | func | 1770 | `(i32 i32 i32 i32) -> ()` |
| `pLf5` | func | 2022 | `(i32) -> ()` |
| `qlcI` | func | 915 | `(i32 i32 i32 i32) -> (i32)` |
| `b3oE` | func | 1841 | `(i32 i32) -> (i32)` |
| `B0GZ` | func | 3007 | `(i32 i32) -> ()` |
| `Yqj0` | func | 2927 | `(i32) -> (i32)` |
| `kkj4` | func | 3332 | `(i32) -> (i32)` |
| `CBTE` | func | 1574 | `(i32 i32) -> (i32)` |
| `r5mS` | func | 1358 | `(i32 i32) -> (i32)` |
| `sjkq` | func | 743 | `(i32 i32) -> (i32)` |
| `sHgD` | func | 3799 | `() -> (f64)` |
| `N2IH` | func | 846 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Dehy` | func | 3634 | `() -> (i32 i32)` |
| `btY4` | func | 2759 | `(i32 i32) -> ()` |
| `W9Mr` | func | 2562 | `(i32) -> (i32)` |
| `sdQT` | func | 2880 | `(i32) -> (f64)` |
| `bQn8` | func | 2112 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c3Zx` | func | 3701 | `() -> (i32)` |
| `FGSE` | func | 3606 | `(i32 i32) -> (i32 i32)` |
| `xVja` | func | 3836 | `() -> (i32)` |
| `Jlj5` | func | 1939 | `(i32 f64 f64 f64) -> (i32)` |
| `NdqQ` | func | 3607 | `(i32 i32) -> (i32 i32)` |
| `fn4z` | func | 3632 | `() -> (i32 i32)` |
| `mwmR` | func | 2488 | `(i32 i32) -> (i32)` |
| `BUC6` | func | 1935 | `(i32 i32) -> ()` |
| `ed5k` | func | 3760 | `(i32) -> ()` |
| `aCSf` | func | 3616 | `(i32) -> (i32 i32)` |
| `m1No` | func | 3359 | `(i32) -> (i32)` |
| `iO8P` | func | 3058 | `(i32 i32) -> ()` |
| `Dckn` | func | 2635 | `(i32 i32) -> (i32)` |
| `plC7` | func | 3746 | `(i32) -> ()` |
| `YWe9` | func | 1693 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 920 · max 920
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2735760, `i32` = i32.const 2736804

## Functions

- 3,452 bodies · 4,852,648 code bytes · avg 1.4 KB
- instruction scan: 3,452 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 192 |
| <= 64 bytes | 126 |
| <= 128 bytes | 301 |
| <= 256 bytes | 444 |
| <= 512 bytes | 800 |
| <= 1024 bytes | 708 |
| <= 2048 bytes | 484 |
| <= 4096 bytes | 211 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,619 | 90,787 | local.get×26727, i32.const×9992, i32.load×5713, local.set×4976, local.tee×4689 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,314 | 52,648 | local.get×14870, i32.const×6208, i32.add×3095, local.set×2951, i32.load×2929 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,976 | 47,719 | local.get×14428, i32.const×5740, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,715 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,136 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1045, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,893 | 16,491 | local.get×4675, i32.const×2270, i32.load×1018, i32.add×769, local.set×742 |
| 6 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 29,529 | 14,197 | local.get×3815, i32.const×1909, local.set×729, br_if×646, i32.load×595 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,397 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,338 | 9,100 | local.get×2550, i32.const×1158, local.set×438, local.tee×396, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,276 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 177 | 45,056 | 20,356 | local.get×5714, i32.const×2352, local.set×1152, i32.load×996, br_if×990 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 89 | `(i32 i32) -> (i32)` | 71 | 24,519 | 9,936 | local.get×2960, i32.const×1304, i64.store×566, local.set×561, i32.load×450 |
| 227 | `(i32 i32) -> ()` | 10 | 39,834 | 19,255 | local.get×6823, i32.load×1884, i32.const×1431, end×1223, i32.add×1095 |
| 255 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 840 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1891 | `(i32 i32) -> (i32)` | 180 | 63,304 | 22,492 | local.get×7822, i32.const×2653, i64.store×2608, i64.load×1554, i64.const×1274 |
| 2352 | `(i32 i32) -> ()` | 112 | 41,886 | 18,557 | local.get×5412, i32.const×1773, local.set×960, local.tee×787, end×712 |
| 2842 | `(i32 i32) -> ()` | 406 | 147,784 | 66,228 | local.get×18976, i32.const×8263, local.set×3927, i32.load×3205, end×2866 |
| 3387 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3388 | `(i32 i32) -> ()` | 81 | 38,666 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3412 | `(i32 i32) -> ()` | 157 | 35,390 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 648,368 |
| `i32.const` | 273,469 |
| `local.tee` | 117,857 |
| `local.set` | 114,194 |
| `i32.load` | 109,081 |
| `i32.add` | 103,831 |
| `end` | 94,511 |
| `br_if` | 76,758 |
| `i32.store` | 54,887 |
| `block` | 44,211 |
| `i64.store` | 40,273 |
| `i64.const` | 38,081 |
| `call` | 36,348 |
| `if` | 36,313 |
| `i64.load` | 29,681 |
| `i32.sub` | 28,645 |
| `br` | 27,515 |
| `i32.eqz` | 23,278 |
| `select` | 20,907 |
| `i32.and` | 20,104 |
| `i32.load8_u` | 20,000 |
| `i32.ne` | 19,112 |
| `i32.shl` | 19,110 |
| `i32.eq` | 16,787 |
| `i32.store8` | 15,807 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,452/3,452 (degraded: 0)
