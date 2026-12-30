# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `damc28.c01b215b` · analyzed 2026-12-30T17:35:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.fde5a7b0199cc2ab8f11.wasm
> 6,449,215 bytes (6.2 MB) · sha256 `e8bb6a8efe7a4a5a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,450,142 → 6,449,215 bytes (-927)
- data bytes 1,501,644 → 1,500,717
- name-section module id `b7a2e4fd4fe8cd49.13490` → `4b686c248e0bcf0d.13490` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/188 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,481 / 403 |
| Exports / imports | 188 / 404 |
| Code bytes (function bodies) | 4,893,054 (4.7 MB) |
| Total local variables | 37,143 |
| Instructions (scanable bodies) | 2,286,131 |
| Data segments / bytes | 4,391 / 1,500,717 |
| Element segments / entries | 1 / 927 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `4b686c248e0bcf0d.13490` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,656 | 191 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,546 | 3481 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,505 | 188 |
| 9 | element | 1,861 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,899,437 | 3481 |
| 11 | data | 1,536,252 | 4391 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `a9PH.FKbM` | memory | `[128..14648]` |
| 0 | `a9PH.ttWO` | func | `(i32) -> (i32)` |
| 1 | `a9PH.Dhaz` | func | `(i32) -> (f64)` |
| 2 | `a9PH.XLdV` | func | `(i32 i32) -> (i32)` |
| 3 | `a9PH.rePW` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `a9PH.VWls` | func | `(i32) -> ()` |
| 5 | `a9PH.w18O` | func | `(i32) -> (i32)` |
| 6 | `a9PH.IlHK` | func | `(i32 i32 i32) -> ()` |
| 7 | `a9PH.SZ1m` | func | `(i32) -> (i32)` |
| 8 | `a9PH.ai1u` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `a9PH.GbMF` | func | `(i32) -> (i32)` |
| 10 | `a9PH.d5HL` | func | `(i32 i32) -> ()` |
| 11 | `a9PH.jlG2` | func | `(i32 i32) -> ()` |
| 12 | `a9PH.RUXH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `a9PH.nVzC` | func | `(i32 i32) -> (i32)` |
| 14 | `a9PH.aKzp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `a9PH.d9gI` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `a9PH.BCUJ` | func | `(i32) -> (i32)` |
| 17 | `a9PH.CKqD` | func | `(i32 i32) -> (i32)` |
| 18 | `a9PH.jV5Y` | func | `(i32 i32) -> (i32)` |
| 19 | `a9PH.r5bK` | func | `(i32 i32) -> ()` |
| 20 | `a9PH.dsBb` | func | `(i32) -> (i32)` |
| 21 | `a9PH.gpJP` | func | `(i32) -> (i32)` |
| 22 | `a9PH.uNTq` | func | `(i32) -> (i32)` |
| 23 | `a9PH.TEC3` | func | `(i32 i32 i32) -> ()` |
| 24 | `a9PH.wNAF` | func | `(i32) -> (i32)` |
| 25 | `a9PH.FNiD` | func | `(i32 i32) -> (i32)` |
| 26 | `a9PH.pBJk` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `a9PH.ZAnG` | func | `(i32 i32) -> (i32)` |
| 28 | `a9PH.mJtA` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `a9PH.GucT` | func | `(i32) -> (i32)` |
| 30 | `a9PH.tKOa` | func | `(i32) -> (i32)` |
| 31 | `a9PH.uJNI` | func | `(i32) -> (i32)` |
| 32 | `a9PH.p8HR` | func | `(i32) -> (i32)` |
| 33 | `a9PH.WL7t` | func | `(i32) -> (i32)` |
| 34 | `a9PH.b4Ui` | func | `(i32) -> (i32)` |
| 35 | `a9PH.xYL6` | func | `() -> (i32)` |
| 36 | `a9PH.jzTb` | func | `(i32 i32 i32) -> ()` |
| 37 | `a9PH.LRze` | func | `(i32 i32) -> (i32)` |
| 38 | `a9PH.enBj` | func | `(i32) -> (i32)` |
| 39 | `a9PH.kNxm` | func | `(i32) -> (i32)` |
| 40 | `a9PH.wTzK` | func | `(i32) -> ()` |
| 41 | `a9PH.hguB` | func | `(i32) -> (i32)` |
| 42 | `a9PH.yWAe` | func | `(i32) -> (i32)` |
| 43 | `a9PH.w2aS` | func | `(i32) -> ()` |
| 44 | `a9PH.Ay8S` | func | `(i32) -> ()` |
| 45 | `a9PH.MTST` | func | `(i32 i32) -> ()` |
| 46 | `a9PH.QN1z` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `a9PH.wyxU` | func | `(i32) -> ()` |
| 48 | `a9PH.myWR` | func | `(i32) -> ()` |
| 49 | `a9PH.B5Gk` | func | `() -> (i32)` |
| 50 | `a9PH.rMhf` | func | `(i32 i32) -> (i32)` |
| 51 | `a9PH.MtjW` | func | `(i32 i32) -> (i32)` |
| 52 | `a9PH.UxKv` | func | `(i32) -> (i32)` |
| 53 | `a9PH.xpwf` | func | `(i32) -> (i32)` |
| 54 | `a9PH.QpnM` | func | `(i32) -> (i32)` |
| 55 | `a9PH.Ly9v` | func | `(i32 i32) -> ()` |
| 56 | `a9PH.NDEg` | func | `(i32) -> (i32)` |
| 57 | `a9PH.VAlt` | func | `(i32) -> ()` |
| 58 | `a9PH.n7X8` | func | `(i32 i32) -> (i32)` |
| 59 | `a9PH.Jb3n` | func | `(i32) -> (i32)` |
| 60 | `a9PH.Iy9g` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `a9PH.taF6` | func | `(i32) -> (i32)` |
| 62 | `a9PH.s4Ba` | func | `(i32 i32) -> ()` |
| 63 | `a9PH.cSrw` | func | `(i32 i32) -> (i32)` |
| 64 | `a9PH.zKca` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `a9PH.gBIu` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `a9PH.ZJpB` | func | `(i32) -> (i32)` |
| 67 | `a9PH.SHQF` | func | `(i32 i32) -> (i32)` |
| 68 | `a9PH.ZF4E` | func | `(i32 i32 i32) -> ()` |
| 69 | `a9PH.tMHJ` | func | `(i32 i32) -> ()` |
| 70 | `a9PH.QhsW` | func | `(i32) -> (i32)` |
| 71 | `a9PH.vQnH` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `a9PH.wJ3f` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `a9PH.WXWe` | func | `(i32) -> ()` |
| 74 | `a9PH.kV3k` | func | `(i32 i32 i32) -> ()` |
| 75 | `a9PH.ph6n` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `a9PH.aU0O` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `a9PH.OtJi` | func | `(i32 i32 f64) -> ()` |
| 78 | `a9PH.IPhL` | func | `(i32) -> (i32)` |
| 79 | `a9PH.zzTP` | func | `(i32 i32) -> ()` |
| 80 | `a9PH.fGCB` | func | `(i32 i32 i32) -> ()` |
| 81 | `a9PH.yqqt` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `a9PH.Gw1i` | func | `(i32 i32) -> ()` |
| 83 | `a9PH.dork` | func | `(i32 i32 i32) -> ()` |
| 84 | `a9PH.wNI7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `a9PH.FXmO` | func | `(i32) -> ()` |
| 86 | `a9PH.Eu6h` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `a9PH.lknS` | func | `(i32 i32 i32) -> ()` |
| 88 | `a9PH.A7rC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `a9PH.UXY6` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `a9PH.OmlB` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `a9PH.Wu4I` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `a9PH.fZU3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `a9PH.qltY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `a9PH.aaCY` | func | `(i32 i32 i32) -> ()` |
| 95 | `a9PH.P8lS` | func | `(i32) -> ()` |
| 96 | `a9PH.CycU` | func | `(i32) -> (i32)` |
| 97 | `a9PH.MBC4` | func | `(i32 i32) -> (i32)` |
| 98 | `a9PH.gWWI` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `a9PH.aZjY` | func | `(i32 i32 i32) -> ()` |
| 100 | `a9PH.rrYj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `a9PH.qfbD` | func | `() -> (f64)` |
| 102 | `a9PH.tZBF` | func | `() -> (f64)` |
| 103 | `a9PH.uPDg` | func | `(i32 i32) -> ()` |
| 104 | `a9PH.Hogj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `a9PH.Fyg2` | func | `(i32) -> (i32)` |
| 106 | `a9PH.RDoM` | func | `(i32) -> (i32)` |
| 107 | `a9PH.GnsM` | func | `(i32) -> (i32)` |
| 108 | `a9PH.AMzn` | func | `() -> (i32)` |
| 109 | `a9PH.aEcp` | func | `() -> (i32)` |
| 110 | `a9PH.LV3n` | func | `() -> (i32)` |
| 111 | `a9PH.T6v3` | func | `() -> (i32)` |
| 112 | `a9PH.uOQc` | func | `(i32 i32) -> (i32)` |
| 113 | `a9PH.rT2z` | func | `(i32) -> ()` |
| 114 | `a9PH.Y6cG` | func | `(i32 i32) -> (i32)` |
| 115 | `a9PH.egjF` | func | `(i32) -> (i32)` |
| 116 | `a9PH.oMM8` | func | `() -> (f64)` |
| 117 | `a9PH.R2qs` | func | `(i32 i32) -> (i32)` |
| 118 | `a9PH.XYOM` | func | `(i32) -> (i32)` |
| 119 | `a9PH.UlUD` | func | `(i32 i32) -> ()` |
| 120 | `a9PH.TRBZ` | func | `(i32 i32) -> ()` |
| 121 | `a9PH.rbC8` | func | `(i32 i32) -> ()` |
| 122 | `a9PH.d2Xp` | func | `(i32 f32) -> ()` |
| 123 | `a9PH.kmKj` | func | `(i32 f32) -> ()` |
| 124 | `a9PH.NnSd` | func | `(i32 i32) -> ()` |
| 125 | `a9PH.dHRQ` | func | `(i32 i32) -> ()` |
| 126 | `a9PH.coyd` | func | `(i32 i32) -> ()` |
| 127 | `a9PH.e6N8` | func | `(i32 i32) -> ()` |
| 128 | `a9PH.NFlc` | func | `(i32 i32 i32) -> ()` |
| 129 | `a9PH.db8f` | func | `(i32 i32) -> (i32)` |
| 130 | `a9PH.L4Bt` | func | `(i32 i32) -> (i32)` |
| 131 | `a9PH.BZxp` | func | `(i32 i32) -> ()` |
| 132 | `a9PH.uloG` | func | `(i32 i32) -> ()` |
| 133 | `a9PH.GYuz` | func | `(i32 i32) -> ()` |
| 134 | `a9PH.a93c` | func | `(i32 i32) -> ()` |
| 135 | `a9PH.PuMI` | func | `(i32 f64) -> ()` |
| 136 | `a9PH.vnSY` | func | `(i32 f64) -> ()` |
| 137 | `a9PH.PKN9` | func | `(i32 i32) -> ()` |
| 138 | `a9PH.wVAV` | func | `(i32 i32 i32) -> ()` |
| 139 | `a9PH.kmfO` | func | `(i32 i32) -> ()` |
| 140 | `a9PH.RIak` | func | `(i32 i32) -> (i32)` |
| 141 | `a9PH.z94w` | func | `(i32 i32 i32) -> ()` |
| 142 | `a9PH.Iczn` | func | `(i32 i32 i32) -> ()` |
| 143 | `a9PH.hGUP` | func | `(i32 i32) -> (i32)` |
| 144 | `a9PH.vdtR` | func | `(i32 i32) -> (i32)` |
| 145 | `a9PH.d5Zy` | func | `(i32 i32 i32) -> ()` |
| 146 | `a9PH.fP42` | func | `(i32 i32 i32) -> ()` |
| 147 | `a9PH.NLs8` | func | `(i32 i32) -> (i32)` |
| 148 | `a9PH.nXxv` | func | `(i32 i32) -> (i32)` |
| 149 | `a9PH.yDd0` | func | `(i32) -> (i32)` |
| 150 | `a9PH.HN4D` | func | `(i32) -> (i32)` |
| 151 | `a9PH.ITt8` | func | `(i32 i32) -> ()` |
| 152 | `a9PH.Hmyw` | func | `(i32 i32) -> ()` |
| 153 | `a9PH.g4fT` | func | `(i32 i32) -> ()` |
| 154 | `a9PH.xsfI` | func | `(i32 i32) -> ()` |
| 155 | `a9PH.kF45` | func | `(i32 i32) -> ()` |
| 156 | `a9PH.FIIU` | func | `(i32 i32) -> ()` |
| 157 | `a9PH.ApiT` | func | `(i32 i32) -> ()` |
| 158 | `a9PH.SfC0` | func | `(i32 f64) -> ()` |
| 159 | `a9PH.U3xd` | func | `(i32 i32) -> ()` |
| 160 | `a9PH.zvAw` | func | `(i32 i32) -> ()` |
| 161 | `a9PH.NiZT` | func | `(i32 i32) -> ()` |
| 162 | `a9PH.rGXs` | func | `(i32 i32) -> ()` |
| 163 | `a9PH.L8IJ` | func | `(i32 i32) -> ()` |
| 164 | `a9PH.lMYi` | func | `(i32 i32) -> ()` |
| 165 | `a9PH.GQPk` | func | `(i32 i32) -> ()` |
| 166 | `a9PH.bjma` | func | `(i32 i32) -> ()` |
| 167 | `a9PH.WEIp` | func | `(i32 i32) -> ()` |
| 168 | `a9PH.roYM` | func | `(i32 i32 i32) -> ()` |
| 169 | `a9PH.AQH7` | func | `(i32 i32 i32) -> ()` |
| 170 | `a9PH.TpKj` | func | `(i32 i32) -> (i32)` |
| 171 | `a9PH.c1gK` | func | `(i32 i32) -> ()` |
| 172 | `a9PH.dgci` | func | `(i32 i32) -> ()` |
| 173 | `a9PH.tatY` | func | `(i32 f64) -> ()` |
| 174 | `a9PH.G85A` | func | `(i32 i32) -> ()` |
| 175 | `a9PH.nSJH` | func | `(i32 i32) -> ()` |
| 176 | `a9PH.YXky` | func | `(i32 i32) -> ()` |
| 177 | `a9PH.oyBx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `a9PH.L2vM` | func | `(i32 i32) -> ()` |
| 179 | `a9PH.wUFo` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `a9PH.QWHk` | func | `(i32 f64) -> ()` |
| 181 | `a9PH.wUCu` | func | `(i32 f64) -> ()` |
| 182 | `a9PH.cxSg` | func | `(i32 f64) -> ()` |
| 183 | `a9PH.kj7A` | func | `(i32 f64) -> ()` |
| 184 | `a9PH.kFmO` | func | `(i32 i32) -> ()` |
| 185 | `a9PH.iG7p` | func | `(i32 i32) -> ()` |
| 186 | `a9PH.GI2s` | func | `(i32 i32) -> ()` |
| 187 | `a9PH.kdUp` | func | `(i32 i32) -> ()` |
| 188 | `a9PH.K7lC` | func | `(i32 i32) -> ()` |
| 189 | `a9PH.TU9F` | func | `(i32 i32 i32) -> ()` |
| 190 | `a9PH.tnDf` | func | `(i32 i32) -> ()` |
| 191 | `a9PH.iJGo` | func | `(i32 f32) -> ()` |
| 192 | `a9PH.JFhi` | func | `(i32 i32) -> ()` |
| 193 | `a9PH.r3xE` | func | `(i32 i32) -> ()` |
| 194 | `a9PH.dL94` | func | `(i32 i32) -> ()` |
| 195 | `a9PH.sfmh` | func | `(i32 i32) -> ()` |
| 196 | `a9PH.iiad` | func | `(i32 i32) -> ()` |
| 197 | `a9PH.VquM` | func | `(i32 i32) -> ()` |
| 198 | `a9PH.Kt8n` | func | `(i32 i32) -> ()` |
| 199 | `a9PH.I101` | func | `(i32 i32) -> ()` |
| 200 | `a9PH.KX9q` | func | `(i32 i32) -> ()` |
| 201 | `a9PH.XfRf` | func | `(i32 i32) -> ()` |
| 202 | `a9PH.dNLE` | func | `(i32 i32) -> ()` |
| 203 | `a9PH.MDHs` | func | `(i32 i32) -> ()` |
| 204 | `a9PH.WIuO` | func | `(i32 i32) -> (i32)` |
| 205 | `a9PH.XyuD` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `a9PH.uV91` | func | `(i32 i32) -> ()` |
| 207 | `a9PH.Ko3W` | func | `(i32 i32 i32) -> ()` |
| 208 | `a9PH.gdpQ` | func | `(i32 i32) -> (i32)` |
| 209 | `a9PH.Je1M` | func | `(i32) -> (i32)` |
| 210 | `a9PH.MRyt` | func | `(i32 i32) -> ()` |
| 211 | `a9PH.FbuY` | func | `(i32 i32) -> ()` |
| 212 | `a9PH.vuoi` | func | `(i32 i32) -> ()` |
| 213 | `a9PH.kbaB` | func | `(i32 i32) -> ()` |
| 214 | `a9PH.iWXP` | func | `(i32 i32) -> ()` |
| 215 | `a9PH.g0De` | func | `(i32 i32) -> ()` |
| 216 | `a9PH.WCCC` | func | `(i32 i32) -> ()` |
| 217 | `a9PH.BaVe` | func | `(i32 i32) -> ()` |
| 218 | `a9PH.Pqa3` | func | `(i32) -> (i32)` |
| 219 | `a9PH.F244` | func | `(i32 i32 i32) -> ()` |
| 220 | `a9PH.I3eE` | func | `(i32 i32) -> ()` |
| 221 | `a9PH.tXCr` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `a9PH.D4Yu` | func | `(i32 i32) -> ()` |
| 223 | `a9PH.HtNC` | func | `(i32) -> ()` |
| 224 | `a9PH.dect` | func | `(i32 i32) -> ()` |
| 225 | `a9PH.Zzmk` | func | `(i32) -> (i32)` |
| 226 | `a9PH.ZG0e` | func | `(i32 i32 i32) -> ()` |
| 227 | `a9PH.zdd9` | func | `(i32 i32) -> ()` |
| 228 | `a9PH.LcP1` | func | `(i32 i32) -> ()` |
| 229 | `a9PH.mYR4` | func | `(i32 i32) -> ()` |
| 230 | `a9PH.NqKz` | func | `(i32 i32) -> ()` |
| 231 | `a9PH.Ry9C` | func | `(i32 i32) -> (i32)` |
| 232 | `a9PH.aRAu` | func | `(i32 i32) -> ()` |
| 233 | `a9PH.OaIo` | func | `(i32 i32) -> ()` |
| 234 | `a9PH.qykX` | func | `(i32 i32) -> ()` |
| 235 | `a9PH.sdVc` | func | `(i32 i32) -> ()` |
| 236 | `a9PH.pHxi` | func | `(i32 i32) -> ()` |
| 237 | `a9PH.gZa6` | func | `(i32 i32) -> ()` |
| 238 | `a9PH.IfW6` | func | `(i32 i32) -> ()` |
| 239 | `a9PH.OeYQ` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `a9PH.vsYZ` | func | `(i32) -> (i32)` |
| 241 | `a9PH.X7bj` | func | `(i32) -> ()` |
| 242 | `a9PH.cUHH` | func | `(i32 f64) -> ()` |
| 243 | `a9PH.u7u1` | func | `(i32 i32) -> ()` |
| 244 | `a9PH.V8pf` | func | `(i32 i32) -> ()` |
| 245 | `a9PH.lzUT` | func | `(i32 i32 i32) -> ()` |
| 246 | `a9PH.MWXp` | func | `(i32 i32) -> (i32)` |
| 247 | `a9PH.R2Ag` | func | `(i32 i32) -> ()` |
| 248 | `a9PH.URcN` | func | `(i32 i32) -> ()` |
| 249 | `a9PH.lUdE` | func | `(i32 i32) -> ()` |
| 250 | `a9PH.rMPC` | func | `(i32 i32 i32) -> ()` |
| 251 | `a9PH.mhL7` | func | `(i32 i32) -> ()` |
| 252 | `a9PH.FQ8w` | func | `(i32 i32) -> ()` |
| 253 | `a9PH.jQO4` | func | `(i32 i32) -> ()` |
| 254 | `a9PH.zC0Y` | func | `(i32 i32 i32) -> ()` |
| 255 | `a9PH.Vq3k` | func | `(i32 i32) -> ()` |
| 256 | `a9PH.u9Th` | func | `(i32 i32) -> ()` |
| 257 | `a9PH.nBui` | func | `(i32 i32 i32) -> ()` |
| 258 | `a9PH.xWFl` | func | `(i32 i32) -> (i32)` |
| 259 | `a9PH.PJRU` | func | `(i32 i32) -> ()` |
| 260 | `a9PH.L0CR` | func | `(i32 i32 i32) -> ()` |
| 261 | `a9PH.Icen` | func | `(i32 i32) -> ()` |
| 262 | `a9PH.Odop` | func | `(i32 f64) -> ()` |
| 263 | `a9PH.d6LK` | func | `(i32 i32) -> ()` |
| 264 | `a9PH.pAED` | func | `(i32 f64) -> ()` |
| 265 | `a9PH.yH1r` | func | `(i32 i32 i32) -> ()` |
| 266 | `a9PH.uC78` | func | `(i32 i32) -> ()` |
| 267 | `a9PH.jCvc` | func | `(i32 i32 i32) -> ()` |
| 268 | `a9PH.WtFF` | func | `(i32 i32) -> ()` |
| 269 | `a9PH.GL3V` | func | `(i32 i32) -> ()` |
| 270 | `a9PH.K5fZ` | func | `(i32 i32) -> ()` |
| 271 | `a9PH.cXCK` | func | `(i32 i32 i32) -> ()` |
| 272 | `a9PH.a567` | func | `(i32 i32) -> ()` |
| 273 | `a9PH.fvoA` | func | `(i32 i32) -> ()` |
| 274 | `a9PH.m6tm` | func | `(i32 i32) -> ()` |
| 275 | `a9PH.eoHM` | func | `(i32 i32) -> ()` |
| 276 | `a9PH.BA44` | func | `(i32 f32) -> ()` |
| 277 | `a9PH.d8LD` | func | `(i32 f32) -> ()` |
| 278 | `a9PH.bz9m` | func | `(i32 i32) -> ()` |
| 279 | `a9PH.bjob` | func | `(i32 i32) -> ()` |
| 280 | `a9PH.usAB` | func | `(i32 i32) -> ()` |
| 281 | `a9PH.PWGP` | func | `(i32 i32) -> ()` |
| 282 | `a9PH.UPer` | func | `(i32 i32) -> ()` |
| 283 | `a9PH.Zf9O` | func | `(i32 i32) -> ()` |
| 284 | `a9PH.LV26` | func | `(i32 i32) -> ()` |
| 285 | `a9PH.O8M1` | func | `(i32 i32) -> ()` |
| 286 | `a9PH.Nfsv` | func | `(i32 i32) -> ()` |
| 287 | `a9PH.vAPz` | func | `(i32 i32) -> ()` |
| 288 | `a9PH.eTu9` | func | `(i32 i32) -> ()` |
| 289 | `a9PH.U9Sq` | func | `(i32 i32) -> ()` |
| 290 | `a9PH.oEwG` | func | `(i32 i32) -> ()` |
| 291 | `a9PH.iEqd` | func | `(i32 i32) -> ()` |
| 292 | `a9PH.TS2M` | func | `(i32 i32) -> ()` |
| 293 | `a9PH.Zk29` | func | `(i32 i32) -> ()` |
| 294 | `a9PH.q3MS` | func | `(i32 i32) -> ()` |
| 295 | `a9PH.QYbu` | func | `(i32 i32) -> ()` |
| 296 | `a9PH.Ku9a` | func | `(i32 i32 i32) -> ()` |
| 297 | `a9PH.kGXY` | func | `(i32 i32 i32) -> ()` |
| 298 | `a9PH.lOJZ` | func | `(i32 i32) -> ()` |
| 299 | `a9PH.t6kg` | func | `(i32 i32) -> ()` |
| 300 | `a9PH.sNH7` | func | `(i32 i32) -> ()` |
| 301 | `a9PH.VBxR` | func | `(i32 i32) -> ()` |
| 302 | `a9PH.ULwh` | func | `(i32 i32) -> ()` |
| 303 | `a9PH.mj4i` | func | `(i32 i32) -> ()` |
| 304 | `a9PH.Ueyw` | func | `(i32 i32) -> ()` |
| 305 | `a9PH.BaVs` | func | `(i32 i32) -> ()` |
| 306 | `a9PH.H1oG` | func | `(i32 i32) -> ()` |
| 307 | `a9PH.G1m4` | func | `(i32 i32) -> ()` |
| 308 | `a9PH.jnks` | func | `(i32 i32) -> ()` |
| 309 | `a9PH.auU6` | func | `(i32 i32) -> (i32)` |
| 310 | `a9PH.rp5a` | func | `(i32 i32) -> ()` |
| 311 | `a9PH.eTdw` | func | `(i32 i32 i32) -> ()` |
| 312 | `a9PH.hhLa` | func | `(i32 i32) -> ()` |
| 313 | `a9PH.rP2i` | func | `(i32 i32) -> ()` |
| 314 | `a9PH.zWBe` | func | `(i32 i32) -> ()` |
| 315 | `a9PH.X2HN` | func | `(i32 i32 i32) -> ()` |
| 316 | `a9PH.CvNT` | func | `(i32 i32) -> (i32)` |
| 317 | `a9PH.vsO2` | func | `(i32 i32 i32) -> ()` |
| 318 | `a9PH.KN1J` | func | `(i32 i32 i32) -> ()` |
| 319 | `a9PH.qItl` | func | `(i32 i32) -> ()` |
| 320 | `a9PH.XnUQ` | func | `(i32 i32) -> ()` |
| 321 | `a9PH.PQhG` | func | `(i32 i32) -> ()` |
| 322 | `a9PH.tzqs` | func | `(i32 i32) -> ()` |
| 323 | `a9PH.OQtE` | func | `(i32 i32) -> (i32)` |
| 324 | `a9PH.PzJt` | func | `(i32) -> (i32)` |
| 325 | `a9PH.LgJB` | func | `(i32) -> (i32)` |
| 326 | `a9PH.I9xR` | func | `(i32) -> (i32)` |
| 327 | `a9PH.BU86` | func | `(i32) -> (i32)` |
| 328 | `a9PH.aeav` | func | `(i32) -> (i32)` |
| 329 | `a9PH.E3gQ` | func | `(i32) -> (i32)` |
| 330 | `a9PH.nNt0` | func | `(i32) -> (i32)` |
| 331 | `a9PH.bDeD` | func | `(i32) -> (i32)` |
| 332 | `a9PH.C3qD` | func | `(i32) -> (i32)` |
| 333 | `a9PH.fR5x` | func | `(i32) -> (i32)` |
| 334 | `a9PH.f7RF` | func | `(i32) -> (i32)` |
| 335 | `a9PH.LWv7` | func | `(i32) -> (i32)` |
| 336 | `a9PH.NtrC` | func | `(i32) -> (i32)` |
| 337 | `a9PH.iOWW` | func | `(i32) -> (i32)` |
| 338 | `a9PH.Sj3G` | func | `(i32) -> (f64)` |
| 339 | `a9PH.ut49` | func | `(i32) -> (f64)` |
| 340 | `a9PH.C5Hv` | func | `(i32) -> (i32)` |
| 341 | `a9PH.WCsr` | func | `(i32) -> (f64)` |
| 342 | `a9PH.qi8g` | func | `(i32) -> (i32)` |
| 343 | `a9PH.WFMN` | func | `(i32) -> (i32)` |
| 344 | `a9PH.CrL9` | func | `(i32) -> (i32)` |
| 345 | `a9PH.o2xv` | func | `(i32) -> (i32)` |
| 346 | `a9PH.cKek` | func | `(i32) -> (i32)` |
| 347 | `a9PH.t8cB` | func | `(i32) -> (i32)` |
| 348 | `a9PH.Vb6c` | func | `(i32) -> (i32)` |
| 349 | `a9PH.RtLK` | func | `(i32) -> (i32)` |
| 350 | `a9PH.ofJS` | func | `(i32) -> (i32)` |
| 351 | `a9PH.t2EG` | func | `(i32) -> (i32)` |
| 352 | `a9PH.a9gz` | func | `(i32) -> (i32)` |
| 353 | `a9PH.iiCZ` | func | `(i32) -> (i32)` |
| 354 | `a9PH.TCDk` | func | `(i32) -> (i32)` |
| 355 | `a9PH.UnxH` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `a9PH.ZLkf` | func | `() -> (i32)` |
| 357 | `a9PH.lEjJ` | func | `(i32 i32) -> ()` |
| 358 | `a9PH.WIL2` | func | `(i32 i32 i32) -> ()` |
| 359 | `a9PH.C7PW` | func | `(i32 i32 i32) -> ()` |
| 360 | `a9PH.Bixn` | func | `(i32 i32) -> (i32)` |
| 361 | `a9PH.p0RT` | func | `(i32) -> (i32)` |
| 362 | `a9PH.w0OX` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `a9PH.hu7n` | func | `(i32) -> ()` |
| 364 | `a9PH.plwK` | func | `(i32) -> (i32)` |
| 365 | `a9PH.n3TH` | func | `(i32 i32) -> ()` |
| 366 | `a9PH.Mn0H` | func | `(i32) -> (i32)` |
| 367 | `a9PH.OkzC` | func | `(i32) -> (i32)` |
| 368 | `a9PH.m6hn` | func | `(i32) -> (i32)` |
| 369 | `a9PH.VQq3` | func | `(i32) -> (i32)` |
| 370 | `a9PH.x99d` | func | `(i32 i32) -> ()` |
| 371 | `a9PH.Jwbs` | func | `(i32 i32) -> ()` |
| 372 | `a9PH.gOuA` | func | `(i32 i32) -> ()` |
| 373 | `a9PH.mfSF` | func | `(i32 i32) -> ()` |
| 374 | `a9PH.nEuJ` | func | `(i32 i32) -> ()` |
| 375 | `a9PH.dpQT` | func | `(i32 i32) -> ()` |
| 376 | `a9PH.crJd` | func | `(i32 i32) -> ()` |
| 377 | `a9PH.xRgH` | func | `(i32 i32 i32) -> ()` |
| 378 | `a9PH.Iizq` | func | `(i32 i32) -> ()` |
| 379 | `a9PH.yPCC` | func | `(i32 i32) -> (i32)` |
| 380 | `a9PH.eJuc` | func | `(i32) -> (i32)` |
| 381 | `a9PH.jyKP` | func | `(i32) -> (i32)` |
| 382 | `a9PH.k4cN` | func | `(i32 i32) -> ()` |
| 383 | `a9PH.qcuG` | func | `(i32) -> (i32)` |
| 384 | `a9PH.RZp1` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `a9PH.PewT` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `a9PH.GCy6` | func | `(i32 i32) -> ()` |
| 387 | `a9PH.QTN9` | func | `(i32) -> (i32)` |
| 388 | `a9PH.efwk` | func | `(i32) -> (i32)` |
| 389 | `a9PH.otrN` | func | `(i32) -> (i32)` |
| 390 | `a9PH.lE0m` | func | `(i32) -> (i32)` |
| 391 | `a9PH.UhFV` | func | `(i32) -> (i32)` |
| 392 | `a9PH.EkzP` | func | `(i32) -> (i32)` |
| 393 | `a9PH.cOyD` | func | `(i32 i32) -> ()` |
| 394 | `a9PH.cb3X` | func | `(i32 i32) -> (i32)` |
| 395 | `a9PH.b01b` | func | `(i32 i32) -> (i32)` |
| 396 | `a9PH.MouY` | func | `(i32 i32) -> (i32)` |
| 397 | `a9PH.KObe` | func | `(i32 i32) -> (i32)` |
| 398 | `a9PH.rKPN` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `twi6` | func | 2410 | `(i32) -> (i32)` |
| `FYzN` | func | 3670 | `() -> (i32 i32)` |
| `pjiW` | func | 2321 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `xz0D` | func | 3669 | `() -> (i32 i32)` |
| `ewgB` | func | 2006 | `(i32 i32 i32 i32) -> (i32)` |
| `yiTG` | func | 2665 | `(i32 i32) -> (i32)` |
| `dB6r` | func | 1955 | `(i32 i32) -> ()` |
| `sUxU` | func | 3012 | `(i32) -> (i32)` |
| `xLf0` | func | 2846 | `(i32 i32) -> (i32)` |
| `tX8L` | func | 1368 | `(i32 i32) -> (i32)` |
| `n5TT` | func | 2617 | `(i32 f64) -> (i32)` |
| `vZqy` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `V2KK` | func | 1139 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `C1YX` | func | 3010 | `(i32) -> (f64)` |
| `AI3z` | func | 3642 | `(i32 i32) -> (i32 i32)` |
| `nJSy` | func | 1686 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `TEFl` | func | 2784 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `ggtA` | func | 883 | `(i32) -> (i32)` |
| `M5s4` | func | 2237 | `() -> (i32)` |
| `KRDJ` | func | 2264 | `(i32 i32 i32 i32) -> (i32)` |
| `SQHS` | func | 3145 | `() -> (i32)` |
| `YHKy` | func | 1873 | `(i32 i32 i32) -> (i32)` |
| `RHpA` | func | 2759 | `(i32 i32) -> ()` |
| `VCK1` | func | 3600 | `(i32 i32 i32 i32) -> (i32)` |
| `TClq` | func | 2955 | `(i32) -> (i32)` |
| `Z6uq` | func | 3707 | `(i32 i32 i32) -> (i32)` |
| `AEuo` | func | 3770 | `(i32 i32 i32) -> ()` |
| `ApiG` | func | 3017 | `(i32) -> (i32)` |
| `S2gB` | func | 1898 | `(i32 i32 i32 i32) -> (i32)` |
| `Foxh` | func | 3240 | `(i32 i32 i32) -> (i32)` |
| `O9MP` | func | 3047 | `(i32 i32) -> (i32)` |
| `E4O1` | func | 1092 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `lbUN` | func | 1487 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `lgb2` | func | 3651 | `(i32) -> (i32 i32)` |
| `xYsR` | func | 894 | `(i32 i32) -> (i32)` |
| `cNjc` | func | 3834 | `() -> (f64)` |
| `zz3Z` | func | 1590 | `(i32 i32) -> (i32)` |
| `zWDs` | func | 3011 | `(i32) -> (i32)` |
| `BqLz` | func | 2476 | `(i32 f64) -> (i32)` |
| `F5C0` | func | 2146 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zdI5` | func | 2493 | `(i32 f64 f64 f64) -> (i32)` |
| `efhC` | func | 3019 | `(i32) -> (i32)` |
| `YQvC` | func | 3018 | `(i32) -> (i32)` |
| `TcmF` | func | 732 | `(i32 i32 i32) -> (i32)` |
| `tD8O` | func | 3639 | `(i32 i32) -> (i32 i32)` |
| `lcal` | func | 751 | `(i32 i32) -> (i32)` |
| `HJ1b` | func | 3045 | `(i32) -> (i32)` |
| `SA17` | func | 3222 | `(i32 i32) -> ()` |
| `GXlq` | func | 1767 | `() -> (i32)` |
| `UAG5` | func | 3698 | `(i32 i32 i32 i32) -> ()` |
| `BBE3` | func | 3034 | `(i32 i32) -> ()` |
| `XKHp` | func | 1942 | `(i32 i32) -> (i32)` |
| `Ohzr` | func | 1959 | `(i32 f64 f64 f64) -> (i32)` |
| `a6TR` | func | 2993 | `(i32 i32) -> ()` |
| `Bb5j` | func | 3736 | `() -> (i32)` |
| `XkQF` | func | 2847 | `(i32 i32) -> (i32)` |
| `FGMx` | func | 1810 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OC1B` | func | 3035 | `(i32) -> (i32)` |
| `Etr9` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `in7F` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `jUx8` | func | 3870 | `() -> (i32)` |
| `Jl9V` | func | 3028 | `(i32 i32) -> ()` |
| `MfZ8` | func | 943 | `(i32 i32 i32) -> (i32)` |
| `nK5D` | func | 3014 | `(i32) -> (i32)` |
| `SVkg` | func | 2328 | `(i32) -> ()` |
| `fDfL` | func | 2718 | `(i32 f64) -> (i32)` |
| `sr6l` | func | 3640 | `(i32 i32) -> (i32 i32)` |
| `fcfF` | func | 1687 | `(i32 f64 f64) -> (i32)` |
| `iKmT` | func | 3123 | `(i32) -> ()` |
| `epFw` | func | 3448 | `(i32) -> (f64)` |
| `ZktG` | func | 1046 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ErBv` | func | 2845 | `(i32 i32) -> (i32)` |
| `zxRv` | func | 3237 | `(i32 i32) -> ()` |
| `NjrH` | func | 3427 | `(i32) -> (i32)` |
| `LIN4` | func | 2994 | `(i32) -> (i32)` |
| `JFNz` | func | 3016 | `(i32) -> (i32)` |
| `lSc3` | func | 3606 | `(i32 i32) -> ()` |
| `Q8vf` | func | 1563 | `(i32) -> (i32)` |
| `IjGo` | func | 1572 | `(i32) -> (i32)` |
| `QqRV` | func | 2844 | `(i32 i32) -> (i32)` |
| `L9nx` | func | 3144 | `(i32 i32) -> ()` |
| `kW2G` | func | 2387 | `(i32) -> (i32)` |
| `odG5` | func | 3105 | `(i32) -> ()` |
| `LJoZ` | func | 2162 | `(i32 i32) -> (i32)` |
| `dS8g` | func | 3641 | `(i32 i32) -> (i32 i32)` |
| `urRI` | func | 1715 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `BqOH` | func | 3781 | `(i32) -> ()` |
| `ELuH` | func | 1545 | `(i32) -> (i32)` |
| `WnON` | func | 2411 | `(i32 i32 i32 i32) -> ()` |
| `Ow2X` | func | 2091 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `E64O` | func | 2450 | `(i32 i32) -> ()` |
| `c0Db` | func | 3671 | `() -> (i32 i32)` |
| `Oywd` | func | 3058 | `(i32 i32) -> ()` |
| `dVpJ` | func | 1860 | `(i32 i32) -> (i32)` |
| `ghPA` | func | 2516 | `(i32 i32) -> (i32)` |
| `Tc1Y` | func | 3087 | `(i32 i32) -> ()` |
| `xqXU` | func | 3657 | `(i32) -> (i32 i32)` |
| `Pe8H` | global | 2 | `` |
| `pqeo` | func | 1863 | `(i32 f64) -> (f64)` |
| `OteV` | func | 2298 | `(i32 i32) -> ()` |
| `IoIh` | func | 3030 | `(i32 i32 i32) -> (i32)` |
| `deeZ` | func | 3015 | `(i32) -> (i32)` |
| `cg6V` | func | 2880 | `(i32 i32) -> (i32)` |
| `CEvl` | func | 2933 | `(i32) -> (i32)` |
| `eQLi` | func | 3866 | `(f64) -> (f64)` |
| `iDPf` | func | 3656 | `(i32) -> (i32 i32)` |
| `P869` | func | 1062 | `(i32 i32) -> (i32)` |
| `rgbf` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `bEte` | func | 2515 | `(i32 i32) -> ()` |
| `lm8X` | func | 3840 | `(i32) -> ()` |
| `f2DI` | func | 2312 | `(i32 i32) -> (i32)` |
| `vP0f` | func | 3871 | `() -> (i32)` |
| `sH9F` | func | 3655 | `(i32) -> (i32 i32)` |
| `umEv` | func | 1826 | `(i32 i32) -> (i32)` |
| `F33D` | func | 2756 | `(i32 i32 i32 i32 i32) -> ()` |
| `JMRm` | func | 3650 | `(i32) -> (i32 i32)` |
| `Y7zN` | func | 1694 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ZE6e` | func | 3643 | `(i32 i32) -> (i32 i32)` |
| `j0FJ` | func | 1488 | `(i32 i32 i32 i32) -> (i32)` |
| `Raud` | func | 1620 | `(i32 i32) -> (i32)` |
| `Xcsm` | func | 1712 | `(i32 i32) -> (i32)` |
| `raWA` | func | 3795 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `Hkz8` | func | 925 | `(i32 i32 i32 i32) -> (i32)` |
| `uvGZ` | func | 3709 | `(i32 i32 i32) -> ()` |
| `KudF` | func | 3046 | `(i32 i32) -> (i32)` |
| `EwWH` | global | 1 | `` |
| `PrlR` | func | 2007 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uOqV` | func | 3376 | `(i32) -> (i32)` |
| `qDJB` | func | 853 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YGfd` | func | 2540 | `(i32 i32 f64) -> ()` |
| `vf2K` | func | 2245 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `hHXj` | func | 3653 | `(i32) -> (i32 i32)` |
| `ErsS` | func | 3570 | `() -> ()` |
| `QSG5` | func | 2934 | `(i32 i32 f64) -> ()` |
| `bbTW` | func | 2691 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UDGX` | func | 1521 | `(i32 i32 i32) -> ()` |
| `V2tS` | func | 2225 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jwXO` | func | 3839 | `(i32) -> (i32)` |
| `zDIJ` | func | 3654 | `(i32) -> (i32 i32)` |
| `jnjv` | func | 3627 | `(i32 i32 i32) -> (i32 i32)` |
| `Uv5d` | func | 3032 | `(i32) -> (i32)` |
| `TdvQ` | func | 3005 | `() -> (i32)` |
| `PRb6` | func | 1846 | `(i32 i32) -> (i32)` |
| `oodW` | func | 2899 | `(i32 i32 i32 i32) -> (i32)` |
| `h6Qp` | func | 3386 | `(i32) -> (i32)` |
| `lvNV` | func | 3856 | `() -> (i32)` |
| `wRi4` | func | 2042 | `(i32) -> ()` |
| `Hpgh` | func | 3652 | `(i32) -> (i32 i32)` |
| `jO7x` | func | 3593 | `(i32 i32) -> (i32)` |
| `VC9W` | func | 1817 | `(i32 i32 i32 i32) -> (i32)` |
| `lsPr` | func | 2628 | `(i32 i32) -> (i32)` |
| `TuSG` | func | 1091 | `(i32 i32) -> (i32)` |
| `qE8o` | func | 930 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xuK7` | func | 1859 | `(i32 i32) -> (i32)` |
| `yAGO` | func | 1763 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `fpHO` | func | 3360 | `(i32) -> (i32)` |
| `z95B` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `J11i` | func | 1790 | `(i32 i32 i32 i32) -> ()` |
| `MbW1` | func | 3397 | `(i32) -> ()` |
| `GpgB` | func | 3353 | `(i32) -> (i32)` |
| `eleh` | func | 2589 | `(i32) -> (i32)` |
| `AeTp` | func | 2291 | `(i32 i32 f64 f64 f64) -> ()` |
| `ohva` | func | 3055 | `(i32) -> (i32)` |
| `yA5u` | func | 3672 | `() -> (i32 i32)` |
| `RmUx` | func | 1586 | `(i32) -> ()` |
| `iRav` | func | 3865 | `() -> (i32)` |
| `dz2R` | func | 842 | `(i32 i32) -> (i32)` |
| `f6SW` | func | 2788 | `(i32 i32) -> ()` |
| `hOHj` | func | 1111 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `GCyD` | func | 3033 | `(i32) -> (i32)` |
| `K3Bh` | func | 2135 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yk8r` | func | 3783 | `() -> ()` |
| `aoV2` | func | 3792 | `(i32) -> ()` |
| `EiWW` | func | 2613 | `(i32 i32) -> ()` |
| `c2ra` | func | 3056 | `(i32) -> (i32)` |
| `G1Xc` | func | 3029 | `(i32) -> ()` |
| `QLn9` | func | 1634 | `(i32 i32 i32) -> (i32)` |
| `x5jr` | func | 1544 | `(i32 i32 i32) -> (i32)` |
| `q0na` | func | 2909 | `(i32) -> (f64)` |
| `xFLT` | func | 2238 | `(i32 f64) -> (f64)` |
| `WOBJ` | func | 3013 | `(i32) -> (i32)` |
| `BiNv` | func | 1369 | `(i32 i32) -> ()` |
| `GKjW` | func | 3057 | `(i32) -> (i32)` |
| `co0N` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cGLo` | func | 1989 | `(i32 i32 i32 i32 i32) -> ()` |
| `VswQ` | func | 3637 | `(i32 i32) -> (i32 i32)` |
| `aexb` | func | 3638 | `(i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 928 · max 928
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2736368, `i32` = i32.const 2737460

## Functions

- 3,481 bodies · 4,893,054 code bytes · avg 1.4 KB
- instruction scan: 3,481 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 189 |
| <= 64 bytes | 132 |
| <= 128 bytes | 302 |
| <= 256 bytes | 441 |
| <= 512 bytes | 811 |
| <= 1024 bytes | 719 |
| <= 2048 bytes | 487 |
| <= 4096 bytes | 213 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,456 | 90,765 | local.get×26704, i32.const×9951, i32.load×5721, local.set×4980, local.tee×4702 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,447 | 55,052 | local.get×15615, i32.const×6517, i32.add×3218, i32.load×3084, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 107,023 | 47,734 | local.get×14435, i32.const×5741, local.set×2644, local.tee×2209, i32.load×2195 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,161 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1047, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,768 | 16,435 | local.get×4661, i32.const×2263, i32.load×1011, i32.add×768, local.set×743 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 77 | 30,271 | 14,577 | local.get×3892, i32.const×1978, local.set×754, br_if×671, i32.load×625 |
| 7 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,585 | 10,699 | local.get×2592, i32.load×1260, i32.const×1135, local.tee×1069, end×800 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 12 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 142 | 26,814 | 9,983 | local.get×3712, i32.const×1150, i64.store×1082, i32.store×706, i64.const×582 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,744 | 12,385 | local.get×3698, i32.const×1558, local.set×971, i32.add×645, i32.load×637 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 29 | `(i32 i32 i32 i32) -> (i32)` | 177 | 46,052 | 20,746 | local.get×5822, i32.const×2424, local.set×1187, i32.load×1007, br_if×1001 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 84 | `(i32 i32) -> (i32)` | 75 | 24,918 | 10,096 | local.get×2996, i32.const×1328, i64.store×581, local.set×570, i32.load×460 |
| 227 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 256 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 843 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1909 | `(i32 i32) -> (i32)` | 180 | 64,299 | 22,822 | local.get×7897, i32.const×2721, i64.store×2610, i64.load×1550, i64.const×1280 |
| 2374 | `(i32 i32) -> ()` | 112 | 42,007 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2863 | `(i32 i32) -> ()` | 403 | 150,631 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3416 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3417 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3441 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 653,683 |
| `i32.const` | 275,664 |
| `local.tee` | 118,825 |
| `local.set` | 115,019 |
| `i32.load` | 110,016 |
| `i32.add` | 104,566 |
| `end` | 95,163 |
| `br_if` | 77,348 |
| `i32.store` | 55,461 |
| `block` | 44,510 |
| `i64.store` | 40,602 |
| `i64.const` | 38,341 |
| `call` | 36,664 |
| `if` | 36,582 |
| `i64.load` | 29,897 |
| `i32.sub` | 28,875 |
| `br` | 27,683 |
| `i32.eqz` | 23,485 |
| `select` | 21,140 |
| `i32.and` | 20,310 |
| `i32.load8_u` | 20,179 |
| `i32.ne` | 19,268 |
| `i32.shl` | 19,211 |
| `i32.eq` | 16,869 |
| `i32.store8` | 15,935 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,481/3,481 (degraded: 0)
