# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `f61kqq.249dffbe` · analyzed 2026-12-31T01:33:30+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.a2f456a69d84bda67378.wasm
> 6,980,774 bytes (6.7 MB) · sha256 `20120ac1b09ddc62…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,946,579 → 6,980,774 bytes (+34,195)
- defined functions 3,409 → 3,421
- code bytes 4,757,148 → 4,781,288
- data bytes 2,111,571 → 2,121,510
- name-section module id `18b4c154a38173d2.12196` → `3494a7a3ec1cb084.12219`
- export signatures: +1 × `(i32 f32 f32) -> ()`
- export identifiers rotated by the obfuscator: 1/190 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,421 / 310 |
| Exports / imports | 190 / 311 |
| Code bytes (function bodies) | 4,781,288 (4.6 MB) |
| Total local variables | 36,388 |
| Instructions (scanable bodies) | 2,236,161 |
| Data segments / bytes | 7,374 / 2,121,510 |
| Element segments / entries | 1 / 841 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3494a7a3ec1cb084.12219` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,710 | 199 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,493 | 3421 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,521 | 190 |
| 9 | element | 1,689 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,787,578 | 3421 |
| 11 | data | 2,180,940 | 7374 |
| 0 | custom:name | 30 | — |

## Types

199 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `UXLm.oqzv` | memory | `[128..14648]` |
| 0 | `UXLm.r6An` | func | `(i32) -> (f64)` |
| 1 | `UXLm.jirv` | func | `(i32 i32) -> (i32)` |
| 2 | `UXLm.lczD` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `UXLm.ly37` | func | `(i32) -> ()` |
| 4 | `UXLm.YMTQ` | func | `(i32) -> (i32)` |
| 5 | `UXLm.AXhi` | func | `(i32 i32 i32) -> ()` |
| 6 | `UXLm.lHMQ` | func | `(i32) -> (i32)` |
| 7 | `UXLm.Zwpu` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `UXLm.pceI` | func | `(i32) -> (i32)` |
| 9 | `UXLm.PwST` | func | `(i32 i32) -> ()` |
| 10 | `UXLm.fqmg` | func | `(i32 i32) -> ()` |
| 11 | `UXLm.LZM8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `UXLm.V9YC` | func | `(i32 i32) -> (i32)` |
| 13 | `UXLm.wRnj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `UXLm.fTfM` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `UXLm.RO4A` | func | `(i32) -> (i32)` |
| 16 | `UXLm.OFIJ` | func | `(i32 i32) -> (i32)` |
| 17 | `UXLm.yWgp` | func | `(i32 i32) -> (i32)` |
| 18 | `UXLm.XYW8` | func | `(i32 i32) -> ()` |
| 19 | `UXLm.Z63K` | func | `(i32) -> (i32)` |
| 20 | `UXLm.STSI` | func | `(i32) -> (i32)` |
| 21 | `UXLm.Dvpc` | func | `(i32) -> (i32)` |
| 22 | `UXLm.NPVD` | func | `(i32) -> (i32)` |
| 23 | `UXLm.hcTM` | func | `(i32) -> ()` |
| 24 | `UXLm.PXXP` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `UXLm.N8YF` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `UXLm.YzFM` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `UXLm.oML7` | func | `(i32) -> ()` |
| 28 | `UXLm.riHs` | func | `(i32 i32) -> ()` |
| 29 | `UXLm.ldci` | func | `(i32 i32) -> ()` |
| 30 | `UXLm.Wp6g` | func | `(i32 i32) -> (i32)` |
| 31 | `UXLm.zsHY` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `UXLm.iOHT` | func | `(i32) -> (i32)` |
| 33 | `UXLm.K4OF` | func | `(i32 i32) -> ()` |
| 34 | `UXLm.fReY` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `UXLm.dA8f` | func | `(i32) -> (i32)` |
| 36 | `UXLm.Qu1I` | func | `(i32) -> (i32)` |
| 37 | `UXLm.zocu` | func | `(i32) -> (i32)` |
| 38 | `UXLm.hMBU` | func | `() -> (f64)` |
| 39 | `UXLm.NExW` | func | `(i32 i32) -> (i32)` |
| 40 | `UXLm.ViN3` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `UXLm.XfIW` | func | `(i32) -> (i32)` |
| 42 | `UXLm.TuNz` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `UXLm.sX3r` | func | `(i32) -> (i32)` |
| 44 | `UXLm.tYfL` | func | `(i32 i32) -> ()` |
| 45 | `UXLm.icNe` | func | `(i32 i32) -> (i32)` |
| 46 | `UXLm.OhM3` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `UXLm.l6ww` | func | `(i32) -> (i32)` |
| 48 | `UXLm.cnXF` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `UXLm.DiHy` | func | `(i32) -> ()` |
| 50 | `UXLm.ZC3X` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `UXLm.kn5X` | func | `() -> (i32)` |
| 52 | `UXLm.Beeu` | func | `(i32) -> (i32)` |
| 53 | `UXLm.OyEY` | func | `(i32 i32 i32) -> ()` |
| 54 | `UXLm.HNmn` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `UXLm.c0Q3` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `UXLm.Nbj9` | func | `(i32 i32) -> ()` |
| 57 | `UXLm.wA9M` | func | `(i32 i32) -> ()` |
| 58 | `UXLm.IXle` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `UXLm.UH1A` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `UXLm.lJn1` | func | `(i32 f32 f32) -> ()` |
| 61 | `UXLm.YPzd` | func | `(i32 f32 f32) -> ()` |
| 62 | `UXLm.qON6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `UXLm.DhNE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `UXLm.uaqM` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `UXLm.Ncx5` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `UXLm.AvD4` | func | `(i32 i32 i32) -> ()` |
| 67 | `UXLm.Mf7s` | func | `(i32 i32 i32) -> ()` |
| 68 | `UXLm.jXMM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `UXLm.Ngv0` | func | `(i32 i32 i32) -> ()` |
| 70 | `UXLm.qKBp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `UXLm.YK7t` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `UXLm.VYpt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `UXLm.VuGP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `UXLm.Jobb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `UXLm.vs0v` | func | `(i32) -> (i32)` |
| 76 | `UXLm.eRBF` | func | `(i32) -> ()` |
| 77 | `UXLm.vYN8` | func | `(i32) -> ()` |
| 78 | `UXLm.KKwB` | func | `(i32) -> ()` |
| 79 | `UXLm.RwRw` | func | `(i32 i32) -> (i32)` |
| 80 | `UXLm.aaCj` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `UXLm.aQ7w` | func | `(i32 i32 i32) -> ()` |
| 82 | `UXLm.SMNA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `UXLm.wEER` | func | `() -> (f64)` |
| 84 | `UXLm.oyNk` | func | `() -> (f64)` |
| 85 | `UXLm.aGwU` | func | `(i32 i32) -> ()` |
| 86 | `UXLm.Ogdq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `UXLm.nCj3` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `UXLm.v258` | func | `(i32 i32 i32) -> ()` |
| 89 | `UXLm.sNbR` | func | `(i32 i32 i32) -> ()` |
| 90 | `UXLm.Vk3f` | func | `(i32 i32) -> ()` |
| 91 | `UXLm.rbvC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `UXLm.GMbv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `UXLm.Li1I` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `UXLm.eMyN` | func | `(i32 i32) -> ()` |
| 95 | `UXLm.hc3F` | func | `(i32 i32) -> ()` |
| 96 | `UXLm.wXcu` | func | `(i32) -> (i32)` |
| 97 | `UXLm.qlkc` | func | `(i32 i32 i32) -> ()` |
| 98 | `UXLm.ME4Z` | func | `(i32 i32 i32) -> ()` |
| 99 | `UXLm.icz4` | func | `(i32) -> (i32)` |
| 100 | `UXLm.quyl` | func | `(i32) -> (i32)` |
| 101 | `UXLm.PmGA` | func | `(i32 i32) -> ()` |
| 102 | `UXLm.yEoB` | func | `(i32 i32) -> ()` |
| 103 | `UXLm.Dbnr` | func | `(i32 i32) -> ()` |
| 104 | `UXLm.W7bz` | func | `(i32 i32) -> ()` |
| 105 | `UXLm.rbWf` | func | `(i32 i32 i32) -> ()` |
| 106 | `UXLm.rjiB` | func | `(i32 i32 i32) -> ()` |
| 107 | `UXLm.pmpN` | func | `(i32 i32 f32) -> ()` |
| 108 | `UXLm.mv74` | func | `(i32 i32 f32) -> ()` |
| 109 | `UXLm.hy02` | func | `(i32 i32 i32) -> ()` |
| 110 | `UXLm.R3W0` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `UXLm.MjQF` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `UXLm.K1ea` | func | `(i32 i32) -> ()` |
| 113 | `UXLm.vStR` | func | `(i32 i32) -> ()` |
| 114 | `UXLm.MXeA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `UXLm.BKw3` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `UXLm.dq0a` | func | `(i32 i32 i32) -> ()` |
| 117 | `UXLm.Fpjp` | func | `(i32 i32 i32) -> ()` |
| 118 | `UXLm.itDE` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `UXLm.bZN1` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `UXLm.CsD4` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `UXLm.yuTP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `UXLm.VWv3` | func | `(i32 i32) -> ()` |
| 123 | `UXLm.emGv` | func | `(i32 i32) -> ()` |
| 124 | `UXLm.mYrl` | func | `(i32 i32) -> (i32)` |
| 125 | `UXLm.R8s0` | func | `(i32 i32) -> (i32)` |
| 126 | `UXLm.jjyb` | func | `(i32) -> (i32)` |
| 127 | `UXLm.Z9lI` | func | `(i32) -> (i32)` |
| 128 | `UXLm.VmVZ` | func | `(i32 i32) -> ()` |
| 129 | `UXLm.sy8p` | func | `(i32 i32) -> ()` |
| 130 | `UXLm.f57e` | func | `(i32) -> (i32)` |
| 131 | `UXLm.QyZq` | func | `(i32) -> (i32)` |
| 132 | `UXLm.ZIgq` | func | `(i32) -> (i32)` |
| 133 | `UXLm.Vsu3` | func | `(i32 i32) -> ()` |
| 134 | `UXLm.cpLh` | func | `(i32 i32) -> ()` |
| 135 | `UXLm.L1fC` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `UXLm.iwB6` | func | `(i32 i32 i32) -> ()` |
| 137 | `UXLm.fruA` | func | `(i32 i32 i32) -> ()` |
| 138 | `UXLm.vZN0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `UXLm.L5c3` | func | `(i32 i32) -> ()` |
| 140 | `UXLm.s0e9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `UXLm.Ukrp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `UXLm.LK1M` | func | `(i32) -> ()` |
| 143 | `UXLm.ZUwn` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `UXLm.NN0R` | func | `(i32 i32 i32) -> ()` |
| 145 | `UXLm.dWDd` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `UXLm.lLHQ` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `UXLm.crxp` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `UXLm.UNPq` | func | `(i32 i32) -> ()` |
| 149 | `UXLm.D8xa` | func | `(i32) -> (i32)` |
| 150 | `UXLm.rPPl` | func | `(i32 i32) -> ()` |
| 151 | `UXLm.jzbP` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `UXLm.UtzG` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `UXLm.vgp6` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `UXLm.iMRx` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `UXLm.d3tI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `UXLm.PmqT` | func | `(i32 i32) -> ()` |
| 157 | `UXLm.mqWr` | func | `(i32 i32) -> ()` |
| 158 | `UXLm.cmKi` | func | `(i32 i32) -> ()` |
| 159 | `UXLm.QcW3` | func | `(i32 i32) -> ()` |
| 160 | `UXLm.DOUu` | func | `(i32) -> (i32)` |
| 161 | `UXLm.U347` | func | `(i32) -> (i32)` |
| 162 | `UXLm.s0O4` | func | `(i32) -> (i32)` |
| 163 | `UXLm.mV3c` | func | `(i32) -> (i32)` |
| 164 | `UXLm.a9O0` | func | `(i32) -> (i32)` |
| 165 | `UXLm.Y2qm` | func | `(i32) -> (i32)` |
| 166 | `UXLm.Mr1F` | func | `() -> (i32)` |
| 167 | `UXLm.Ak2u` | func | `() -> (i32)` |
| 168 | `UXLm.fEN1` | func | `() -> (i32)` |
| 169 | `UXLm.hiO8` | func | `() -> (i32)` |
| 170 | `UXLm.EPIG` | func | `(i32 i32) -> (i32)` |
| 171 | `UXLm.bgts` | func | `(i32) -> ()` |
| 172 | `UXLm.zLgP` | func | `(i32 i32) -> (i32)` |
| 173 | `UXLm.rHKi` | func | `(i32) -> (i32)` |
| 174 | `UXLm.uFh2` | func | `(i32) -> (i32)` |
| 175 | `UXLm.eBtR` | func | `(i32 i32) -> ()` |
| 176 | `UXLm.zX86` | func | `(i32) -> (i32)` |
| 177 | `UXLm.nwkk` | func | `(i32 i32) -> ()` |
| 178 | `UXLm.Lgmq` | func | `(i32) -> (i32)` |
| 179 | `UXLm.mMNI` | func | `(i32) -> (i32)` |
| 180 | `UXLm.Indh` | func | `(i32) -> ()` |
| 181 | `UXLm.KO0H` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `UXLm.CXkU` | func | `(i32) -> (i32)` |
| 183 | `UXLm.JPwS` | func | `(i32) -> (i32)` |
| 184 | `UXLm.ZchR` | func | `(i32 i32) -> (i32)` |
| 185 | `UXLm.reT4` | func | `(i32) -> ()` |
| 186 | `UXLm.LkVf` | func | `(i32) -> (i32)` |
| 187 | `UXLm.M5bR` | func | `(i32 i32) -> (i32)` |
| 188 | `UXLm.s43P` | func | `() -> (i32)` |
| 189 | `UXLm.lYFO` | func | `(i32 i32) -> (i32)` |
| 190 | `UXLm.hF7z` | func | `(i32 i32) -> ()` |
| 191 | `UXLm.EAWT` | func | `(i32 i32) -> ()` |
| 192 | `UXLm.QKrt` | func | `(i32 i32) -> ()` |
| 193 | `UXLm.PRuA` | func | `(i32 i32) -> ()` |
| 194 | `UXLm.xwKF` | func | `(i32 i32 i32) -> ()` |
| 195 | `UXLm.DhfS` | func | `(i32 i32 i32) -> ()` |
| 196 | `UXLm.B0jI` | func | `(i32 i32) -> ()` |
| 197 | `UXLm.HhpL` | func | `(i32 i32) -> ()` |
| 198 | `UXLm.SuY0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `UXLm.BICM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `UXLm.Ph1I` | func | `(i32 i32) -> ()` |
| 201 | `UXLm.aAQ4` | func | `(i32 i32) -> ()` |
| 202 | `UXLm.QNGz` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `UXLm.PzzQ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `UXLm.b9NH` | func | `(i32 f32) -> ()` |
| 205 | `UXLm.iCSm` | func | `(i32 f32) -> ()` |
| 206 | `UXLm.perP` | func | `(i32 i32) -> ()` |
| 207 | `UXLm.HzkG` | func | `(i32 i32) -> ()` |
| 208 | `UXLm.C2it` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `UXLm.TrXd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `UXLm.fOe8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `UXLm.Liqx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `UXLm.kP3J` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `UXLm.ulSa` | func | `(i32) -> (i32)` |
| 214 | `UXLm.GStV` | func | `(i32) -> (i32)` |
| 215 | `UXLm.ztdl` | func | `(i32 i32 i32) -> ()` |
| 216 | `UXLm.ZBWC` | func | `(i32 i32 i32) -> ()` |
| 217 | `UXLm.Wd3T` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `UXLm.o0IQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `UXLm.aFeB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `UXLm.Xrl1` | func | `(i32) -> (i32)` |
| 221 | `UXLm.N7lQ` | func | `(i32) -> (i32)` |
| 222 | `UXLm.kxQ8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `UXLm.jDlX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `UXLm.qtuU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `UXLm.bCVH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `UXLm.fsk8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `UXLm.CoN6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `UXLm.dsPB` | func | `(i32) -> (i32)` |
| 229 | `UXLm.ZAyO` | func | `(i32) -> (i32)` |
| 230 | `UXLm.Lu45` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `UXLm.gF9E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `UXLm.uUaK` | func | `(i32 i32 i32) -> ()` |
| 233 | `UXLm.fxhb` | func | `(i32 i32 i32) -> ()` |
| 234 | `UXLm.V4ha` | func | `(i32 i32) -> ()` |
| 235 | `UXLm.EG2S` | func | `(i32 i32) -> ()` |
| 236 | `UXLm.i35e` | func | `(i32 i32) -> ()` |
| 237 | `UXLm.BkgM` | func | `(i32 i32) -> ()` |
| 238 | `UXLm.NR9Z` | func | `(i32 i32) -> ()` |
| 239 | `UXLm.PvVQ` | func | `(i32 i32) -> ()` |
| 240 | `UXLm.MoX6` | func | `(i32 f32 f32) -> ()` |
| 241 | `UXLm.ov3X` | func | `(i32 f32 f32) -> ()` |
| 242 | `UXLm.IAYP` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `UXLm.UuzF` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `UXLm.PwkJ` | func | `(i32 i32 i32) -> ()` |
| 245 | `UXLm.oU3V` | func | `(i32 i32) -> ()` |
| 246 | `UXLm.yUxq` | func | `(i32 i32) -> ()` |
| 247 | `UXLm.v2DW` | func | `(i32 i32 i32) -> ()` |
| 248 | `UXLm.LTL0` | func | `(i32 i32 i32) -> ()` |
| 249 | `UXLm.h35k` | func | `(i32 i32 i32) -> ()` |
| 250 | `UXLm.ij9G` | func | `(i32 i32 i32) -> ()` |
| 251 | `UXLm.dk9z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `UXLm.bYQq` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `UXLm.nJLF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `UXLm.JzJJ` | func | `(i32 i32 i32) -> ()` |
| 255 | `UXLm.cQJB` | func | `(i32 i32 i32) -> ()` |
| 256 | `UXLm.gWgT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `UXLm.hp2x` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `UXLm.k66I` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `UXLm.f7eU` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `UXLm.wGYw` | func | `(i32) -> (i32)` |
| 261 | `UXLm.uoht` | func | `(i32) -> (i32)` |
| 262 | `UXLm.SYPb` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `UXLm.xCpt` | func | `(i32 i32) -> ()` |
| 264 | `UXLm.g7gR` | func | `(i32 i32) -> ()` |
| 265 | `UXLm.XCpY` | func | `(i32 i32) -> (i32)` |
| 266 | `UXLm.S8z0` | func | `(i32 i32) -> (i32)` |
| 267 | `UXLm.wXBi` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `UXLm.P6HH` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `UXLm.mj5c` | func | `(i32 i32) -> ()` |
| 270 | `UXLm.kJ27` | func | `(i32 i32) -> ()` |
| 271 | `UXLm.vRMM` | func | `(i32) -> (i32)` |
| 272 | `UXLm.sxSu` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `UXLm.mpFl` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `UXLm.CkV4` | func | `(i32) -> ()` |
| 275 | `UXLm.KlvJ` | func | `(i32 i32) -> ()` |
| 276 | `UXLm.XYNy` | func | `(i32 i32) -> ()` |
| 277 | `UXLm.OUsC` | func | `(i32 i32) -> ()` |
| 278 | `UXLm.YZLy` | func | `(i32 i32) -> ()` |
| 279 | `UXLm.NMP6` | func | `(i32 i32) -> ()` |
| 280 | `UXLm.UuL4` | func | `(i32 i32) -> ()` |
| 281 | `UXLm.lpDV` | func | `(i32 i32) -> ()` |
| 282 | `UXLm.dTdl` | func | `(i32 i32) -> ()` |
| 283 | `UXLm.Dyn4` | func | `(i32) -> (i32)` |
| 284 | `UXLm.Gfwk` | func | `(i32) -> (i32)` |
| 285 | `UXLm.ipHn` | func | `(i32) -> (i32)` |
| 286 | `UXLm.MGjs` | func | `(i32) -> (i32)` |
| 287 | `UXLm.qizv` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `UXLm.rFkY` | func | `(i32) -> ()` |
| 289 | `UXLm.LEsW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `UXLm.hjMl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `UXLm.Zian` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `UXLm.DZaJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `UXLm.AzWs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `UXLm.Rgc6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `UXLm.IwDG` | func | `(i32 i32) -> ()` |
| 296 | `UXLm.b4xD` | func | `(i32) -> ()` |
| 297 | `UXLm.UZQ7` | func | `(i32 i32) -> ()` |
| 298 | `UXLm.IEPc` | func | `(i32) -> (i32)` |
| 299 | `UXLm.ID0h` | func | `(i32 i32) -> (i32)` |
| 300 | `UXLm.cznW` | func | `(i32 i32) -> (i32)` |
| 301 | `UXLm.D1RI` | func | `(i32 i32) -> (i32)` |
| 302 | `UXLm.uMQA` | func | `(f64) -> (i32)` |
| 303 | `UXLm.SLzw` | func | `(i32 i32) -> (i32)` |
| 304 | `UXLm.gm6F` | func | `(i32 i32) -> (i32)` |
| 305 | `UXLm.WRc0` | func | `(i32 i32) -> (i32)` |
| 306 | `UXLm.dPSk` | func | `(i32 i32) -> (i32)` |
| 307 | `UXLm.ifkd` | func | `(i32 i32) -> (i32)` |
| 308 | `UXLm.EA5Z` | func | `(i32 i32) -> (i32)` |
| 309 | `UXLm.NXXP` | func | `(i32 i32) -> (i32)` |

## Exports

190 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `e36Y` | func | 2878 | `(i32) -> (i32)` |
| `hv1j` | func | 3434 | `() -> ()` |
| `F2kQ` | func | 3258 | `(i32) -> (i32)` |
| `CDaQ` | func | 2385 | `(i32 i32) -> ()` |
| `b0zU` | func | 2911 | `(i32 i32) -> (i32)` |
| `qtPu` | func | 2543 | `(i32 i32) -> (i32)` |
| `xVm9` | func | 951 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `L0wg` | func | 2018 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yzJy` | func | 1570 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tfDa` | func | 2593 | `(i32 f64) -> (i32)` |
| `ERpO` | func | 2706 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RK1j` | func | 3596 | `() -> (i32)` |
| `REnB` | func | 784 | `(i32) -> (i32)` |
| `kWFE` | func | 3532 | `() -> (i32 i32)` |
| `iTEj` | func | 968 | `(i32 i32) -> (i32)` |
| `c2yG` | func | 1812 | `(i32 i32) -> (i32)` |
| `Lxxc` | func | 2344 | `(i32 f64) -> (i32)` |
| `x11X` | func | 637 | `(i32 i32 i32) -> (i32)` |
| `hMfk` | func | 2884 | `(i32) -> (i32)` |
| `Wf0I` | func | 2034 | `(i32 i32) -> (i32)` |
| `aJw9` | func | 2108 | `(i32 f64) -> (f64)` |
| `vLFB` | func | 2877 | `(i32) -> (i32)` |
| `ZjZa` | func | 3518 | `(i32) -> (i32 i32)` |
| `Jl3T` | func | 2190 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `nuFL` | func | 2880 | `(i32) -> (i32)` |
| `KdSA` | func | 2879 | `(i32) -> (i32)` |
| `gjwh` | func | 1472 | `(i32) -> ()` |
| `MSoE` | func | 2882 | `(i32) -> (i32)` |
| `DCNp` | func | 1861 | `(i32 i32 i32 i32 i32) -> ()` |
| `D5Vx` | func | 3515 | `(i32) -> (i32 i32)` |
| `kDQx` | func | 1735 | `(i32 i32) -> (i32)` |
| `gbgq` | func | 1824 | `(i32 i32) -> ()` |
| `VGUN` | func | 2797 | `(i32) -> (i32)` |
| `AxgW` | func | 2896 | `(i32 i32 i32) -> (i32)` |
| `MsKw` | func | 2634 | `(i32 i32) -> ()` |
| `Oouu` | func | 3105 | `(i32 i32 i32) -> (i32)` |
| `Ctnp` | func | 2181 | `(i32 i32) -> (i32)` |
| `TY7i` | func | 2751 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `QX9B` | func | 846 | `(i32 i32 i32) -> (i32)` |
| `Acb3` | func | 2822 | `(i32) -> (i32)` |
| `lJ2I` | func | 3502 | `(i32 i32) -> (i32 i32)` |
| `YKKk` | func | 3516 | `(i32) -> (i32 i32)` |
| `e774` | func | 3517 | `(i32) -> (i32 i32)` |
| `tJIk` | func | 2169 | `(i32 i32) -> ()` |
| `c0WA` | func | 1671 | `(i32 i32 i32 i32) -> ()` |
| `FssJ` | func | 657 | `(i32 i32) -> (i32)` |
| `mtGk` | func | 2493 | `(i32 i32) -> ()` |
| `mdYy` | func | 2713 | `(i32 i32) -> (i32)` |
| `zLkk` | func | 3645 | `(i32) -> ()` |
| `p9X6` | func | 1407 | `(i32 i32 i32) -> ()` |
| `I12A` | func | 1689 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Q3BS` | func | 795 | `(i32 i32) -> (i32)` |
| `keDM` | func | 2995 | `(i32) -> ()` |
| `iL1D` | func | 2115 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `q6ir` | func | 998 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `v3Z4` | func | 1369 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `V0St` | func | 2922 | `(i32) -> (i32)` |
| `JhoP` | func | 3019 | `() -> (i32)` |
| `r9Mr` | func | 997 | `(i32 i32) -> (i32)` |
| `A6vC` | func | 782 | `(f64) -> (f64)` |
| `TqpF` | func | 1703 | `(i32 i32) -> (i32)` |
| `nZOb` | func | 2362 | `(i32 f64 f64 f64) -> (i32)` |
| `uHfQ` | func | 2895 | `(i32) -> ()` |
| `Qylg` | func | 3263 | `(i32 f32 f32) -> ()` |
| `j5Cq` | func | 2712 | `(i32 i32) -> (i32)` |
| `ZzUS` | func | 1431 | `(i32) -> (i32)` |
| `QmQD` | func | 2811 | `(i32 i32) -> ()` |
| `lnBV` | func | 2498 | `(i32 f64) -> (i32)` |
| `Iqyi` | func | 2899 | `(i32) -> (i32)` |
| `sCKa` | func | 2276 | `(i32) -> (i32)` |
| `dHVW` | func | 2881 | `(i32) -> (i32)` |
| `z0CE` | func | 3456 | `(i32 i32) -> (i32)` |
| `XPlr` | func | 3694 | `(i32) -> ()` |
| `Pf0N` | func | 1485 | `(i32 i32 i32 i32) -> ()` |
| `kF8J` | func | 2662 | `(i32 i32) -> ()` |
| `rRUG` | func | 753 | `(i32 i32) -> (i32)` |
| `FPeE` | func | 824 | `(i32 i32 i32 i32) -> (i32)` |
| `iwu6` | func | 2883 | `(i32) -> (i32)` |
| `bLHP` | func | 3479 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `qBA8` | func | 2923 | `(i32 i32) -> ()` |
| `B5gJ` | func | 1722 | `(i32 i32) -> (i32)` |
| `DCRf` | func | 2011 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qWlN` | func | 3531 | `() -> (i32 i32)` |
| `f5f5` | func | 3515 | `(i32) -> (i32 i32)` |
| `FKNJ` | func | 3470 | `(i32 i32) -> ()` |
| `SE62` | func | 2812 | `(i32 i32) -> ()` |
| `BdTW` | func | 1577 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `p0lc` | func | 2161 | `(i32 i32 f64 f64 f64) -> ()` |
| `ZRDD` | func | 3688 | `() -> (f64)` |
| `VQFG` | func | 2568 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jEmV` | func | 2710 | `(i32 i32) -> (i32)` |
| `Nrup` | func | 3018 | `(i32 i32) -> ()` |
| `hmim` | func | 1370 | `(i32 i32 i32 i32) -> (i32)` |
| `gOM7` | func | 1699 | `(i32 i32 i32 i32) -> ()` |
| `YsQB` | func | 3498 | `(i32 i32) -> (i32 i32)` |
| `WJxc` | func | 2277 | `(i32 i32 i32 i32) -> ()` |
| `dxBW` | func | 2871 | `() -> (i32)` |
| `wrWm` | func | 3492 | `(i32 i32 i32) -> (i32 i32)` |
| `AMbF` | func | 3636 | `(i32) -> ()` |
| `m3f7` | func | 2898 | `(i32) -> (i32)` |
| `DBUg` | func | 1776 | `(i32 i32 i32 i32) -> (i32)` |
| `Asyk` | func | 3503 | `(i32 i32) -> (i32 i32)` |
| `xFue` | func | 2107 | `() -> (i32)` |
| `ptbV` | func | 2910 | `(i32) -> (i32)` |
| `dMPR` | func | 1738 | `(i32 f64) -> (f64)` |
| `W0XY` | func | 1649 | `() -> (i32)` |
| `IHrL` | func | 2096 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `uvpK` | func | 3559 | `(i32 i32 i32 i32) -> ()` |
| `u7In` | func | 2413 | `(i32 i32 f64) -> ()` |
| `FYNK` | func | 2620 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `LNVs` | func | 3720 | `() -> (i32)` |
| `TKij` | func | 2921 | `(i32) -> (i32)` |
| `jYLz` | func | 2711 | `(i32 i32) -> (i32)` |
| `Mn6M` | func | 2254 | `(i32) -> (i32)` |
| `ioec` | func | 1834 | `(i32) -> ()` |
| `FLta` | func | 3501 | `(i32 i32) -> (i32 i32)` |
| `FODr` | func | 3298 | `(i32) -> (i32)` |
| `OMwT` | func | 2196 | `(i32) -> ()` |
| `N3Nn` | func | 3491 | `(i32 i32 i32) -> (i32 i32)` |
| `n6ie` | func | 1878 | `(i32 i32 i32 i32) -> (i32)` |
| `zf3Q` | func | 1255 | `(i32 i32) -> ()` |
| `ghLm` | func | 3504 | `(i32 i32) -> (i32 i32)` |
| `c4DU` | func | 2894 | `(i32 i32) -> ()` |
| `Ai2m` | func | 1519 | `(i32 i32 i32) -> (i32)` |
| `aS6u` | func | 2798 | `(i32 i32 f64) -> ()` |
| `NUZ1` | func | 2901 | `(i32) -> (i32)` |
| `IKt9` | func | 2885 | `(i32) -> (i32)` |
| `TwI8` | func | 1879 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Xx6U` | func | 3500 | `(i32 i32) -> (i32 i32)` |
| `DFUt` | func | 1596 | `(i32 i32) -> (i32)` |
| `M4MF` | func | 1646 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `pwV7` | func | 3270 | `(i32) -> ()` |
| `PWsS` | func | 3472 | `(i32) -> (i32)` |
| `dcTK` | func | 1042 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DjhE` | func | 448 | `(i32 f64 i32) -> (i32)` |
| `hpBk` | func | 1747 | `(i32 i32 i32) -> (i32)` |
| `QBN8` | func | 1430 | `(i32 i32 i32) -> (i32)` |
| `vs7f` | func | 3570 | `(i32 i32) -> ()` |
| `PV2d` | func | 3693 | `(i32) -> (i32)` |
| `mP5B` | func | 1965 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Wt4o` | func | 2766 | `(i32 i32 i32 i32) -> (i32)` |
| `hovB` | func | 3569 | `(i32 i32 i32) -> ()` |
| `LR6p` | func | 758 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gbJj` | func | 3530 | `() -> (i32 i32)` |
| `qsHa` | func | 2317 | `(i32 i32) -> ()` |
| `IlX7` | func | 3225 | `(i32) -> (i32)` |
| `tm9W` | func | 1450 | `(i32) -> (i32)` |
| `wDNV` | func | 3499 | `(i32 i32) -> (i32 i32)` |
| `GeiO` | func | 1599 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `ydhg` | func | 3514 | `(i32) -> (i32 i32)` |
| `Si29` | func | 3707 | `() -> (i32)` |
| `nSnS` | func | 3463 | `(i32 i32 i32 i32) -> (i32)` |
| `x0gq` | func | 3637 | `() -> ()` |
| `Pg5D` | func | 1477 | `(i32 i32) -> (i32)` |
| `bTDq` | func | 2630 | `(i32 i32 i32 i32 i32) -> ()` |
| `HM2K` | func | 2876 | `(i32) -> (f64)` |
| `QPI5` | func | 2960 | `(i32 i32) -> ()` |
| `krNF` | func | 2858 | `(i32 i32) -> ()` |
| `eyVW` | func | 2508 | `(i32 i32) -> (i32)` |
| `drGW` | func | 1694 | `(i32 i32 i32 i32) -> (i32)` |
| `EfkS` | func | 2469 | `(i32) -> (i32)` |
| `LFga` | func | 3233 | `(i32) -> (i32)` |
| `FMzr` | func | 1504 | `(i32 i32) -> (i32)` |
| `Qxkh` | func | 3721 | `() -> (i32)` |
| `ajLe` | func | 3512 | `(i32) -> (i32 i32)` |
| `dtFk` | func | 2773 | `(i32) -> (f64)` |
| `Gv3y` | func | 3533 | `() -> (i32 i32)` |
| `bcE1` | func | 2912 | `(i32 i32) -> (i32)` |
| `F0ie` | func | 1800 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bvv7` | func | 1828 | `(i32 f64 f64 f64) -> (i32)` |
| `Hx8C` | func | 2386 | `(i32 i32) -> (i32)` |
| `niO1` | func | 1017 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `V9xC` | func | 2920 | `(i32) -> (i32)` |
| `zI3p` | global | 1 | `` |
| `we7F` | func | 2976 | `(i32) -> ()` |
| `GMb6` | func | 1571 | `(i32 f64 f64) -> (i32)` |
| `NMnv` | func | 2134 | `(i32 i32 i32 i32) -> (i32)` |
| `hXQW` | func | 2859 | `(i32) -> (i32)` |
| `MN0V` | func | 3320 | `(i32) -> (f64)` |
| `vgFD` | func | 1736 | `(i32 i32) -> (i32)` |
| `YfmK` | func | 3627 | `(i32 i32 i32) -> ()` |
| `kW6i` | func | 1458 | `(i32) -> (i32)` |
| `A4sX` | func | 3247 | `(i32) -> (i32)` |
| `DXhh` | func | 2900 | `(i32 i32) -> ()` |
| `dzW0` | func | 3647 | `(i32) -> ()` |
| `wnxP` | func | 3705 | `() -> (i32)` |
| `eLxN` | global | 2 | `` |
| `q58e` | func | 743 | `(i32 i32) -> (i32)` |
| `xL93` | func | 3513 | `(i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 842 · max 842
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3394312, `i32` = i32.const 3395148

## Functions

- 3,421 bodies · 4,781,288 code bytes · avg 1.4 KB
- instruction scan: 3,421 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 131 |
| <= 128 bytes | 288 |
| <= 256 bytes | 444 |
| <= 512 bytes | 812 |
| <= 1024 bytes | 688 |
| <= 2048 bytes | 485 |
| <= 4096 bytes | 210 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,599 | 90,830 | local.get×26719, i32.const×9964, i32.load×5725, local.set×4980, local.tee×4705 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 83,177 | 37,675 | local.get×10945, i32.const×4609, local.set×2120, i32.add×1846, local.tee×1767 |
| 3 | `(i32 i32) -> ()` | 105 | 46,583 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,063 | 13,563 | local.get×3989, i32.const×1527, local.set×841, i32.load×800, local.tee×747 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 78 | 28,697 | 13,533 | local.get×3834, i32.const×1557, i32.load×1019, local.set×680, br_if×596 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,396 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32 i32 i32) -> ()` | 52 | 21,709 | 9,721 | local.get×2716, i32.const×1189, i32.load×583, local.tee×440, i32.add×440 |
| 12 | `(i32 i32 i32 i32) -> ()` | 96 | 20,881 | 9,091 | local.get×2563, i32.const×1493, local.set×506, i64.store×407, end×389 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,841 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 20,535 | 9,240 | local.get×2594, i32.const×1165, local.set×453, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 44,414 | 20,171 | local.get×5600, i32.const×2267, br_if×1120, local.set×1093, i32.load×994 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 103 | 20,455 | 7,606 | local.get×2599, i32.const×968, i64.store×816, i64.const×637, i32.store×520 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 226 | `(i32 i32) -> ()` | 10 | 38,770 | 18,737 | local.get×6634, i32.load×1828, i32.const×1403, end×1188, i32.add×1067 |
| 248 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 832 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1871 | `(i32 i32) -> (i32)` | 180 | 65,985 | 23,441 | local.get×8044, i32.const×2844, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2340 | `(i32 i32) -> ()` | 112 | 42,683 | 18,906 | local.get×5505, i32.const×1779, local.set×982, local.tee×809, end×734 |
| 2826 | `(i32 i32) -> ()` | 403 | 150,640 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3364 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3365 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3387 | `(i32 i32) -> ()` | 157 | 35,405 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 636,694 |
| `i32.const` | 269,274 |
| `local.tee` | 115,242 |
| `local.set` | 111,897 |
| `i32.load` | 108,817 |
| `i32.add` | 102,844 |
| `end` | 93,554 |
| `br_if` | 77,435 |
| `i32.store` | 54,576 |
| `block` | 44,048 |
| `i64.store` | 39,237 |
| `i64.const` | 38,070 |
| `if` | 35,690 |
| `call` | 35,180 |
| `i64.load` | 29,062 |
| `i32.sub` | 28,138 |
| `br` | 27,319 |
| `i32.eqz` | 23,839 |
| `i32.and` | 20,493 |
| `i32.load8_u` | 19,748 |
| `select` | 19,745 |
| `i32.ne` | 19,132 |
| `i32.shl` | 18,922 |
| `i32.eq` | 16,953 |
| `i32.store8` | 15,330 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,421/3,421 (degraded: 0)
