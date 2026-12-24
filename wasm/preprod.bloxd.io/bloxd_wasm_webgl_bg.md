# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `4rici8.5a649d89` · analyzed 2026-12-25T00:02:09+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.a0ec5b1d2b49f40aa06e.wasm
> 6,915,867 bytes (6.6 MB) · sha256 `66902d6ffb10d3b1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,893,413 → 6,915,867 bytes (+22,454)
- defined functions 3,373 → 3,391
- code bytes 4,714,568 → 4,727,767
- data bytes 2,101,448 → 2,110,606
- name-section module id `0998c67b45964b94.12061` → `3ad0846b1eb3f33c.12126`
- export signatures: +1 × `(i32 i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/188 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `standingsittingzombieglidingdrivingsleepingridingShearedSadd`; `the flipped image's scratch cannot be readthe texture cannot`
- removed embedded strings: `standingsittingzombieglidingdrivingsleepingridingShearedSadd`; `the flipped image's scratch cannot be readthe texture cannot`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,391 / 306 |
| Exports / imports | 188 / 307 |
| Code bytes (function bodies) | 4,727,767 (4.5 MB) |
| Total local variables | 36,012 |
| Instructions (scanable bodies) | 2,211,593 |
| Data segments / bytes | 7,332 / 2,110,606 |
| Element segments / entries | 1 / 834 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3ad0846b1eb3f33c.12126` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,724 | 200 |
| 2 | import | 3,690 | 307 |
| 3 | function | 3,464 | 3391 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,505 | 188 |
| 9 | element | 1,675 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,734,006 | 3391 |
| 11 | data | 2,169,698 | 7332 |
| 0 | custom:name | 30 | — |

## Types

200 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ZezN.H94g` | memory | `[128..14648]` |
| 0 | `ZezN.y52H` | func | `(i32) -> (f64)` |
| 1 | `ZezN.uC8P` | func | `(i32) -> (i32)` |
| 2 | `ZezN.rikA` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ZezN.IAtA` | func | `(i32) -> (i32)` |
| 4 | `ZezN.ZAs4` | func | `(i32) -> ()` |
| 5 | `ZezN.t3G8` | func | `(i32 i32) -> ()` |
| 6 | `ZezN.PdlW` | func | `(i32 i32) -> ()` |
| 7 | `ZezN.d4Ka` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `ZezN.rGGh` | func | `(i32 i32) -> (i32)` |
| 9 | `ZezN.Reja` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `ZezN.ahlR` | func | `(i32 i32) -> (i32)` |
| 11 | `ZezN.uzw4` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `ZezN.eMEm` | func | `(i32) -> (i32)` |
| 13 | `ZezN.CYUT` | func | `(i32 i32) -> (i32)` |
| 14 | `ZezN.TrI3` | func | `(i32 i32) -> (i32)` |
| 15 | `ZezN.lXOi` | func | `(i32 i32) -> ()` |
| 16 | `ZezN.xyhF` | func | `(i32) -> (i32)` |
| 17 | `ZezN.WfCx` | func | `(i32) -> (i32)` |
| 18 | `ZezN.ybUk` | func | `(i32) -> (i32)` |
| 19 | `ZezN.LFp0` | func | `(i32) -> ()` |
| 20 | `ZezN.eHw5` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `ZezN.Yclv` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `ZezN.ScYY` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `ZezN.HbbH` | func | `(i32) -> ()` |
| 24 | `ZezN.TSmG` | func | `(i32 i32) -> ()` |
| 25 | `ZezN.DOTu` | func | `(i32 i32) -> ()` |
| 26 | `ZezN.S6RK` | func | `(i32 i32) -> (i32)` |
| 27 | `ZezN.OGsu` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `ZezN.oFOW` | func | `(i32) -> (i32)` |
| 29 | `ZezN.qPtL` | func | `(i32 i32) -> ()` |
| 30 | `ZezN.jsJS` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `ZezN.oGpk` | func | `(i32) -> (i32)` |
| 32 | `ZezN.M3CT` | func | `(i32) -> (i32)` |
| 33 | `ZezN.nH5Q` | func | `(i32) -> (i32)` |
| 34 | `ZezN.dxsT` | func | `() -> (f64)` |
| 35 | `ZezN.Exwt` | func | `(i32 i32) -> (i32)` |
| 36 | `ZezN.QkCj` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `ZezN.hrag` | func | `(i32) -> (i32)` |
| 38 | `ZezN.Mwzi` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `ZezN.njcJ` | func | `(i32) -> (i32)` |
| 40 | `ZezN.pUE6` | func | `(i32 i32) -> ()` |
| 41 | `ZezN.XD6S` | func | `(i32 i32) -> (i32)` |
| 42 | `ZezN.enmF` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `ZezN.ViJC` | func | `(i32) -> (i32)` |
| 44 | `ZezN.Iw9u` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `ZezN.JaYE` | func | `(i32) -> ()` |
| 46 | `ZezN.em7B` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `ZezN.yUyB` | func | `() -> (i32)` |
| 48 | `ZezN.pyXN` | func | `(i32) -> (i32)` |
| 49 | `ZezN.PWgz` | func | `(i32 i32 i32) -> ()` |
| 50 | `ZezN.Jafz` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `ZezN.SYDr` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `ZezN.vtlx` | func | `(i32 i32) -> ()` |
| 53 | `ZezN.OV23` | func | `(i32 i32) -> ()` |
| 54 | `ZezN.pN5Q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `ZezN.ulYq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `ZezN.NKES` | func | `(i32 f32 f32) -> ()` |
| 57 | `ZezN.B6X0` | func | `(i32 f32 f32) -> ()` |
| 58 | `ZezN.hy5n` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `ZezN.dgUP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `ZezN.eOCb` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `ZezN.lGvw` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `ZezN.rH6q` | func | `(i32 i32 i32) -> ()` |
| 63 | `ZezN.gCCd` | func | `(i32 i32 i32) -> ()` |
| 64 | `ZezN.rigE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `ZezN.LkGN` | func | `(i32 i32 i32) -> ()` |
| 66 | `ZezN.mPwm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `ZezN.dTRT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ZezN.wDSb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `ZezN.hRoS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `ZezN.Bqu4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `ZezN.svGV` | func | `(i32) -> (i32)` |
| 72 | `ZezN.CbcS` | func | `(i32) -> ()` |
| 73 | `ZezN.EPJe` | func | `(i32) -> ()` |
| 74 | `ZezN.Lp5d` | func | `(i32) -> ()` |
| 75 | `ZezN.zH5M` | func | `(i32 i32) -> (i32)` |
| 76 | `ZezN.byBW` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `ZezN.CLpE` | func | `(i32 i32 i32) -> ()` |
| 78 | `ZezN.ZGmd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `ZezN.fvbQ` | func | `() -> (f64)` |
| 80 | `ZezN.c1S5` | func | `() -> (f64)` |
| 81 | `ZezN.kNZF` | func | `(i32 i32) -> ()` |
| 82 | `ZezN.s6uC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `ZezN.poAf` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `ZezN.lYnR` | func | `(i32 i32 i32) -> ()` |
| 85 | `ZezN.hCFK` | func | `(i32 i32 i32) -> ()` |
| 86 | `ZezN.ddgT` | func | `(i32 i32) -> ()` |
| 87 | `ZezN.BQIS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `ZezN.ZLbV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `ZezN.GgjL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `ZezN.N5SO` | func | `(i32 i32) -> ()` |
| 91 | `ZezN.MAV1` | func | `(i32 i32) -> ()` |
| 92 | `ZezN.bMR1` | func | `(i32) -> (i32)` |
| 93 | `ZezN.w7Zp` | func | `(i32 i32 i32) -> ()` |
| 94 | `ZezN.wYTJ` | func | `(i32 i32 i32) -> ()` |
| 95 | `ZezN.T4al` | func | `(i32) -> (i32)` |
| 96 | `ZezN.KdGn` | func | `(i32) -> (i32)` |
| 97 | `ZezN.xZ7A` | func | `(i32 i32) -> ()` |
| 98 | `ZezN.Nd70` | func | `(i32 i32) -> ()` |
| 99 | `ZezN.xkSH` | func | `(i32 i32) -> ()` |
| 100 | `ZezN.sQkp` | func | `(i32 i32) -> ()` |
| 101 | `ZezN.vLpQ` | func | `(i32 i32 i32) -> ()` |
| 102 | `ZezN.KbqB` | func | `(i32 i32 i32) -> ()` |
| 103 | `ZezN.wd4T` | func | `(i32 i32 f32) -> ()` |
| 104 | `ZezN.i5GB` | func | `(i32 i32 f32) -> ()` |
| 105 | `ZezN.svV8` | func | `(i32 i32 i32) -> ()` |
| 106 | `ZezN.yuZQ` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `ZezN.PsVs` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `ZezN.zWRn` | func | `(i32 i32) -> ()` |
| 109 | `ZezN.i9ul` | func | `(i32 i32) -> ()` |
| 110 | `ZezN.flxe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `ZezN.fJ9D` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `ZezN.s8vq` | func | `(i32 i32 i32) -> ()` |
| 113 | `ZezN.LAnO` | func | `(i32 i32 i32) -> ()` |
| 114 | `ZezN.cByG` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `ZezN.ABGW` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `ZezN.fZ4l` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `ZezN.pt33` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `ZezN.RZUC` | func | `(i32 i32) -> ()` |
| 119 | `ZezN.FPi4` | func | `(i32 i32) -> ()` |
| 120 | `ZezN.FQQi` | func | `(i32 i32) -> (i32)` |
| 121 | `ZezN.EkIp` | func | `(i32 i32) -> (i32)` |
| 122 | `ZezN.fUhz` | func | `(i32) -> (i32)` |
| 123 | `ZezN.Hz96` | func | `(i32) -> (i32)` |
| 124 | `ZezN.BVB3` | func | `(i32 i32) -> ()` |
| 125 | `ZezN.DL58` | func | `(i32 i32) -> ()` |
| 126 | `ZezN.tGQU` | func | `(i32) -> (i32)` |
| 127 | `ZezN.gm6I` | func | `(i32) -> (i32)` |
| 128 | `ZezN.sxlA` | func | `(i32) -> (i32)` |
| 129 | `ZezN.UJyz` | func | `(i32 i32) -> ()` |
| 130 | `ZezN.tSRy` | func | `(i32 i32) -> ()` |
| 131 | `ZezN.AZfQ` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `ZezN.IyFN` | func | `(i32 i32 i32) -> ()` |
| 133 | `ZezN.HXlR` | func | `(i32 i32 i32) -> ()` |
| 134 | `ZezN.nHsN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `ZezN.rFNd` | func | `(i32 i32) -> ()` |
| 136 | `ZezN.RKSM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `ZezN.VoGI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `ZezN.P9TQ` | func | `(i32) -> ()` |
| 139 | `ZezN.RG6D` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `ZezN.P76a` | func | `(i32 i32 i32) -> ()` |
| 141 | `ZezN.Fro6` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `ZezN.z5WY` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `ZezN.uN1e` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `ZezN.o6vY` | func | `(i32 i32) -> ()` |
| 145 | `ZezN.uQRK` | func | `(i32) -> (i32)` |
| 146 | `ZezN.BW79` | func | `(i32 i32) -> ()` |
| 147 | `ZezN.PFTD` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `ZezN.eHWo` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `ZezN.E7Fh` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `ZezN.LUxh` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `ZezN.D5QQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `ZezN.Mz0t` | func | `(i32 i32) -> ()` |
| 153 | `ZezN.gV7w` | func | `(i32 i32) -> ()` |
| 154 | `ZezN.yRG0` | func | `(i32 i32) -> ()` |
| 155 | `ZezN.VJO7` | func | `(i32 i32) -> ()` |
| 156 | `ZezN.mzj1` | func | `(i32) -> (i32)` |
| 157 | `ZezN.XXlU` | func | `(i32) -> (i32)` |
| 158 | `ZezN.nKVj` | func | `(i32) -> (i32)` |
| 159 | `ZezN.O8Ml` | func | `(i32) -> (i32)` |
| 160 | `ZezN.wrZO` | func | `(i32) -> (i32)` |
| 161 | `ZezN.RxyN` | func | `(i32) -> (i32)` |
| 162 | `ZezN.H1Yy` | func | `() -> (i32)` |
| 163 | `ZezN.UXMB` | func | `() -> (i32)` |
| 164 | `ZezN.pyTR` | func | `() -> (i32)` |
| 165 | `ZezN.BLEM` | func | `() -> (i32)` |
| 166 | `ZezN.WhrI` | func | `(i32 i32) -> (i32)` |
| 167 | `ZezN.d8aA` | func | `(i32) -> ()` |
| 168 | `ZezN.cCt5` | func | `(i32 i32) -> (i32)` |
| 169 | `ZezN.V8qC` | func | `(i32) -> (i32)` |
| 170 | `ZezN.bulY` | func | `(i32) -> (i32)` |
| 171 | `ZezN.gLkG` | func | `(i32 i32) -> ()` |
| 172 | `ZezN.CTgh` | func | `(i32) -> (i32)` |
| 173 | `ZezN.a7LG` | func | `(i32 i32) -> ()` |
| 174 | `ZezN.nwYj` | func | `(i32) -> (i32)` |
| 175 | `ZezN.eLas` | func | `(i32) -> (i32)` |
| 176 | `ZezN.Pexc` | func | `(i32) -> ()` |
| 177 | `ZezN.nJYZ` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `ZezN.xePK` | func | `(i32) -> (i32)` |
| 179 | `ZezN.Kxp4` | func | `(i32) -> (i32)` |
| 180 | `ZezN.AueE` | func | `(i32 i32) -> (i32)` |
| 181 | `ZezN.JnnF` | func | `(i32) -> ()` |
| 182 | `ZezN.j4zW` | func | `(i32) -> (i32)` |
| 183 | `ZezN.vZzN` | func | `(i32 i32) -> (i32)` |
| 184 | `ZezN.MQqq` | func | `() -> (i32)` |
| 185 | `ZezN.oo1r` | func | `(i32 i32) -> (i32)` |
| 186 | `ZezN.mN56` | func | `(i32 i32) -> ()` |
| 187 | `ZezN.nIrR` | func | `(i32 i32) -> ()` |
| 188 | `ZezN.fHuc` | func | `(i32 i32) -> ()` |
| 189 | `ZezN.BiLp` | func | `(i32 i32) -> ()` |
| 190 | `ZezN.b1Ci` | func | `(i32 i32 i32) -> ()` |
| 191 | `ZezN.fUtY` | func | `(i32 i32 i32) -> ()` |
| 192 | `ZezN.vemD` | func | `(i32 i32) -> ()` |
| 193 | `ZezN.f4RA` | func | `(i32 i32) -> ()` |
| 194 | `ZezN.wieP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `ZezN.gasp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `ZezN.WkcQ` | func | `(i32 i32) -> ()` |
| 197 | `ZezN.JJne` | func | `(i32 i32) -> ()` |
| 198 | `ZezN.HjXN` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `ZezN.WTXh` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `ZezN.hoyG` | func | `(i32 f32) -> ()` |
| 201 | `ZezN.PbA8` | func | `(i32 f32) -> ()` |
| 202 | `ZezN.WkyC` | func | `(i32 i32) -> ()` |
| 203 | `ZezN.ryc5` | func | `(i32 i32) -> ()` |
| 204 | `ZezN.CRDa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `ZezN.fmU2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `ZezN.e9Vd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `ZezN.XqE3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `ZezN.dVDW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `ZezN.EhPa` | func | `(i32) -> (i32)` |
| 210 | `ZezN.Tn0V` | func | `(i32) -> (i32)` |
| 211 | `ZezN.Tjh8` | func | `(i32 i32 i32) -> ()` |
| 212 | `ZezN.CLLq` | func | `(i32 i32 i32) -> ()` |
| 213 | `ZezN.wbnj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `ZezN.fCGy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `ZezN.gqeI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `ZezN.iM1m` | func | `(i32) -> (i32)` |
| 217 | `ZezN.H34F` | func | `(i32) -> (i32)` |
| 218 | `ZezN.bRv7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `ZezN.Llp8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `ZezN.k2qE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `ZezN.TKvn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `ZezN.IUmN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `ZezN.PBht` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `ZezN.smUV` | func | `(i32) -> (i32)` |
| 225 | `ZezN.LveZ` | func | `(i32) -> (i32)` |
| 226 | `ZezN.Qpg3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 227 | `ZezN.zZQy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 228 | `ZezN.N4IB` | func | `(i32 i32 i32) -> ()` |
| 229 | `ZezN.iYUq` | func | `(i32 i32 i32) -> ()` |
| 230 | `ZezN.MIU8` | func | `(i32 i32) -> ()` |
| 231 | `ZezN.UwO6` | func | `(i32 i32) -> ()` |
| 232 | `ZezN.z9Pj` | func | `(i32 i32) -> ()` |
| 233 | `ZezN.NL3c` | func | `(i32 i32) -> ()` |
| 234 | `ZezN.Xc29` | func | `(i32 i32) -> ()` |
| 235 | `ZezN.CF3y` | func | `(i32 i32) -> ()` |
| 236 | `ZezN.JDUn` | func | `(i32 f32 f32) -> ()` |
| 237 | `ZezN.bSBm` | func | `(i32 f32 f32) -> ()` |
| 238 | `ZezN.Y2ea` | func | `(i32 i32 i32 f32) -> ()` |
| 239 | `ZezN.qLWw` | func | `(i32 i32 i32 f32) -> ()` |
| 240 | `ZezN.JclZ` | func | `(i32 i32 i32) -> ()` |
| 241 | `ZezN.o9rw` | func | `(i32 i32) -> ()` |
| 242 | `ZezN.N8ej` | func | `(i32 i32) -> ()` |
| 243 | `ZezN.Bgat` | func | `(i32 i32 i32) -> ()` |
| 244 | `ZezN.XiNC` | func | `(i32 i32 i32) -> ()` |
| 245 | `ZezN.m8cK` | func | `(i32 i32 i32) -> ()` |
| 246 | `ZezN.f7Z0` | func | `(i32 i32 i32) -> ()` |
| 247 | `ZezN.DN3r` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `ZezN.omjI` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `ZezN.WenZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 250 | `ZezN.PBH2` | func | `(i32 i32 i32) -> ()` |
| 251 | `ZezN.KDZQ` | func | `(i32 i32 i32) -> ()` |
| 252 | `ZezN.A0hJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `ZezN.j4Lh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `ZezN.G8Bq` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `ZezN.Msty` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `ZezN.jNct` | func | `(i32) -> (i32)` |
| 257 | `ZezN.rI0k` | func | `(i32) -> (i32)` |
| 258 | `ZezN.pZls` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `ZezN.dkgP` | func | `(i32 i32) -> ()` |
| 260 | `ZezN.fFlb` | func | `(i32 i32) -> ()` |
| 261 | `ZezN.ookd` | func | `(i32 i32) -> (i32)` |
| 262 | `ZezN.c9M2` | func | `(i32 i32) -> (i32)` |
| 263 | `ZezN.quTN` | func | `(i32 i32 i32 i32) -> ()` |
| 264 | `ZezN.HJ53` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `ZezN.u2bY` | func | `(i32 i32) -> ()` |
| 266 | `ZezN.s38n` | func | `(i32 i32) -> ()` |
| 267 | `ZezN.Y6ze` | func | `(i32) -> (i32)` |
| 268 | `ZezN.YF3n` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `ZezN.crgA` | func | `(i32 i32 i32 f32) -> ()` |
| 270 | `ZezN.Ekg0` | func | `(i32) -> ()` |
| 271 | `ZezN.rG2r` | func | `(i32 i32) -> ()` |
| 272 | `ZezN.v524` | func | `(i32 i32) -> ()` |
| 273 | `ZezN.PSJu` | func | `(i32 i32) -> ()` |
| 274 | `ZezN.qHuV` | func | `(i32 i32) -> ()` |
| 275 | `ZezN.MThb` | func | `(i32 i32) -> ()` |
| 276 | `ZezN.hcNN` | func | `(i32 i32) -> ()` |
| 277 | `ZezN.JnNp` | func | `(i32 i32) -> ()` |
| 278 | `ZezN.kbjw` | func | `(i32 i32) -> ()` |
| 279 | `ZezN.rIfp` | func | `(i32) -> (i32)` |
| 280 | `ZezN.ljNf` | func | `(i32) -> (i32)` |
| 281 | `ZezN.sSbS` | func | `(i32) -> (i32)` |
| 282 | `ZezN.aUE1` | func | `(i32) -> (i32)` |
| 283 | `ZezN.wM1g` | func | `(i32 i32 i32 i32) -> ()` |
| 284 | `ZezN.qu3W` | func | `(i32) -> ()` |
| 285 | `ZezN.JepY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `ZezN.oDrQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `ZezN.I4jy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `ZezN.VToz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `ZezN.qq3U` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `ZezN.TYN1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `ZezN.OQkQ` | func | `(i32 i32) -> ()` |
| 292 | `ZezN.Xc3T` | func | `(i32) -> ()` |
| 293 | `ZezN.oX1W` | func | `(i32 i32) -> ()` |
| 294 | `ZezN.BBcV` | func | `(i32) -> (i32)` |
| 295 | `ZezN.OsyZ` | func | `(i32 i32) -> (i32)` |
| 296 | `ZezN.XwnP` | func | `(i32 i32) -> (i32)` |
| 297 | `ZezN.viD3` | func | `(i32 i32) -> (i32)` |
| 298 | `ZezN.xubj` | func | `(f64) -> (i32)` |
| 299 | `ZezN.hWme` | func | `(i32 i32) -> (i32)` |
| 300 | `ZezN.J04f` | func | `(i32 i32) -> (i32)` |
| 301 | `ZezN.WAhT` | func | `(i32 i32) -> (i32)` |
| 302 | `ZezN.w1LQ` | func | `(i32 i32) -> (i32)` |
| 303 | `ZezN.KI4H` | func | `(i32 i32) -> (i32)` |
| 304 | `ZezN.LJPk` | func | `(i32 i32) -> (i32)` |
| 305 | `ZezN.g7AH` | func | `(i32 i32) -> (i32)` |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `hD8k` | func | 1457 | `(i32 i32) -> (i32)` |
| `fEuE` | func | 3593 | `(i32 i32 i32) -> ()` |
| `WXhN` | func | 785 | `(i32 i32) -> (i32)` |
| `CBRO` | func | 3499 | `() -> (i32 i32)` |
| `Y469` | func | 3466 | `(i32 i32) -> (i32 i32)` |
| `oXsd` | func | 2324 | `(i32 f64) -> (i32)` |
| `g9PR` | func | 1940 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Jv9m` | func | 1355 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `MIX0` | func | 2691 | `(i32 i32) -> (i32)` |
| `F6qr` | func | 2117 | `(i32 i32 i32 i32) -> (i32)` |
| `BBts` | func | 3467 | `(i32 i32) -> (i32 i32)` |
| `IDWV` | func | 2151 | `(i32 i32) -> ()` |
| `Urtx` | func | 2874 | `(i32 i32 i32) -> (i32)` |
| `wYyE` | func | 815 | `(i32 i32 i32 i32) -> (i32)` |
| `WMS4` | func | 3199 | `(i32) -> (i32)` |
| `hgSK` | func | 3481 | `(i32) -> (i32 i32)` |
| `TgMV` | func | 2837 | `(i32) -> (i32)` |
| `RBed` | func | 736 | `(i32 i32) -> (i32)` |
| `Sj3S` | func | 2476 | `(i32 f64) -> (i32)` |
| `thhE` | func | 2890 | `(i32 i32) -> (i32)` |
| `dUni` | func | 2098 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `q3Px` | func | 2692 | `(i32 i32) -> (i32)` |
| `vdNS` | func | 3082 | `(i32 i32 i32) -> (i32)` |
| `H6xY` | func | 3469 | `(i32 i32) -> (i32 i32)` |
| `WEJd` | func | 2877 | `(i32) -> (i32)` |
| `EBGo` | func | 3497 | `() -> (i32 i32)` |
| `KwEw` | func | 3537 | `(i32 i32) -> ()` |
| `tIna` | func | 1440 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `N3Cd` | func | 1998 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RYlD` | func | 1581 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `CUd9` | func | 3536 | `(i32 i32 i32) -> ()` |
| `AeL5` | func | 1843 | `(i32 i32 i32 i32 i32) -> ()` |
| `QJnt` | func | 2639 | `(i32 i32) -> ()` |
| `oWz6` | func | 3460 | `(i32 i32 i32) -> (i32 i32)` |
| `yXH4` | func | 2729 | `(i32 i32) -> (i32)` |
| `AGzF` | func | 3470 | `(i32 i32) -> (i32 i32)` |
| `zz8H` | func | 2856 | `(i32) -> (i32)` |
| `LJAI` | func | 3221 | `(i32) -> (i32)` |
| `enj7` | func | 1795 | `(i32 i32) -> (i32)` |
| `nqm1` | func | 2259 | `(i32 i32 i32 i32) -> ()` |
| `QAjh` | func | 2775 | `(i32) -> (i32)` |
| `zUB7` | func | 1551 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `qG0y` | func | 2689 | `(i32 i32) -> (i32)` |
| `NRqF` | func | 2790 | `(i32 i32) -> ()` |
| `xgHd` | func | 1452 | `(i32) -> ()` |
| `nnaD` | func | 2235 | `(i32) -> (i32)` |
| `Qyz3` | func | 1242 | `(i32 i32) -> ()` |
| `Xtb0` | func | 1502 | `(i32 i32 i32) -> (i32)` |
| `AQQ3` | func | 2014 | `(i32 i32) -> (i32)` |
| `SoQL` | func | 3500 | `() -> (i32 i32)` |
| `uiWg` | func | 1817 | `(i32) -> ()` |
| `xPCQ` | func | 3480 | `(i32) -> (i32 i32)` |
| `vu71` | func | 940 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xBur` | func | 3485 | `(i32) -> (i32 i32)` |
| `gEgJ` | func | 1688 | `(i32 i32) -> (i32)` |
| `EfVI` | func | 2078 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MM7u` | func | 1862 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bYC7` | func | 2954 | `(i32) -> ()` |
| `LiIl` | func | 1674 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vNT1` | func | 632 | `(i32 i32 i32) -> (i32)` |
| `wH6p` | func | 2860 | `(i32) -> (i32)` |
| `GKsj` | func | 2996 | `(i32 i32) -> ()` |
| `XG3p` | func | 2611 | `(i32 i32) -> ()` |
| `q0Af` | func | 3438 | `(i32 i32) -> ()` |
| `O1dB` | func | 2091 | `(i32 f64) -> (f64)` |
| `vIZ2` | func | 2997 | `() -> (i32)` |
| `oSeV` | func | 987 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `B21M` | func | 3291 | `(i32) -> (f64)` |
| `fgtr` | func | 3440 | `(i32) -> (i32)` |
| `rhWl` | func | 3468 | `(i32 i32) -> (i32 i32)` |
| `iVI0` | func | 3602 | `(i32) -> ()` |
| `BRGz` | func | 1005 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `sYW9` | func | 2743 | `(i32 i32 i32 i32) -> (i32)` |
| `rlic` | func | 3611 | `(i32) -> ()` |
| `oEnV` | func | 2878 | `(i32 i32) -> ()` |
| `dGjS` | func | 1487 | `(i32 i32) -> (i32)` |
| `Xczg` | func | 2873 | `(i32) -> ()` |
| `ND71` | func | 3270 | `(i32) -> (i32)` |
| `bcwy` | func | 3526 | `(i32 i32 i32 i32) -> ()` |
| `h1um` | func | 1030 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Vco7` | func | 2899 | `(i32) -> (i32)` |
| `tw97` | func | 2901 | `(i32 i32) -> ()` |
| `Qxel` | func | 1558 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `lP5C` | func | 1466 | `(i32 i32 i32 i32) -> ()` |
| `It9z` | func | 1861 | `(i32 i32 i32 i32) -> (i32)` |
| `aVTh` | func | 1241 | `(i32 i32) -> (i32)` |
| `FNgq` | func | 2836 | `(i32 i32) -> ()` |
| `GVaR` | func | 1578 | `(i32 i32) -> (i32)` |
| `lARc` | func | 3686 | `() -> (i32)` |
| `BEIi` | func | 1707 | `(i32 i32) -> (i32)` |
| `wAkB` | func | 2789 | `(i32 i32) -> ()` |
| `OkUt` | func | 2800 | `(i32) -> (i32)` |
| `d5de` | func | 1552 | `(i32 f64 f64) -> (i32)` |
| `p0gn` | func | 1584 | `(i32) -> (i32)` |
| `RB5P` | func | 2090 | `() -> (i32)` |
| `gliA` | func | 2684 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YCer` | func | 3484 | `(i32) -> (i32 i32)` |
| `xgqN` | func | 3425 | `(i32 i32) -> (i32)` |
| `liwG` | func | 775 | `(i32) -> (i32)` |
| `a8t9` | func | 986 | `(i32 i32) -> (i32)` |
| `YERS` | func | 2172 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `e2We` | func | 3471 | `(i32 i32) -> (i32 i32)` |
| `yGZv` | func | 3603 | `() -> ()` |
| `vsTl` | func | 2973 | `(i32) -> ()` |
| `oFwe` | func | 956 | `(i32 i32) -> (i32)` |
| `P1OR` | func | 2888 | `(i32) -> (i32)` |
| `lqFP` | func | 3613 | `(i32) -> ()` |
| `KZso` | func | 3671 | `() -> (i32)` |
| `prIO` | func | 1633 | `() -> (i32)` |
| `mupK` | func | 2900 | `(i32) -> (i32)` |
| `tnri` | func | 2849 | `() -> (i32)` |
| `UcZZ` | func | 2876 | `(i32) -> (i32)` |
| `OJtN` | func | 2486 | `(i32 i32) -> (i32)` |
| `moz9` | func | 2858 | `(i32) -> (i32)` |
| `l35V` | func | 3659 | `(i32) -> ()` |
| `YLZg` | func | 1783 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iSwa` | func | 1719 | `(i32 i32) -> (i32)` |
| `ToDS` | func | 1811 | `(i32 f64 f64 f64) -> (i32)` |
| `IeDe` | func | 2776 | `(i32 i32 f64) -> ()` |
| `sVDH` | func | 3232 | `(i32) -> (i32)` |
| `HxOG` | global | 1 | `` |
| `b6DN` | func | 2178 | `(i32) -> ()` |
| `TQEe` | func | 3243 | `(i32) -> ()` |
| `hNEe` | func | 2449 | `(i32) -> (i32)` |
| `vA8U` | func | 3673 | `() -> (i32)` |
| `jC8a` | func | 1720 | `(i32 i32) -> (i32)` |
| `o726` | func | 1432 | `(i32) -> (i32)` |
| `XKVu` | func | 3653 | `() -> (f64)` |
| `Gx2H` | func | 1656 | `(i32 i32 i32 i32) -> ()` |
| `uW2Q` | func | 2594 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v1kS` | func | 2163 | `(i32 i32) -> (i32)` |
| `gIWm` | func | 2879 | `(i32) -> (i32)` |
| `O1ve` | func | 2859 | `(i32) -> (i32)` |
| `mZSL` | func | 771 | `(f64) -> (f64)` |
| `FgIp` | func | 2544 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PgaX` | func | 2854 | `(i32) -> (f64)` |
| `NUNy` | func | 1807 | `(i32 i32) -> ()` |
| `Wqcm` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `WFPd` | func | 1760 | `(i32 i32 i32 i32) -> (i32)` |
| `mAAS` | func | 1356 | `(i32 i32 i32 i32) -> (i32)` |
| `q2MF` | func | 2751 | `(i32) -> (f64)` |
| `Hnt2` | func | 3404 | `() -> ()` |
| `ZOjJ` | func | 469 | `(i32 f64 i32) -> (i32)` |
| `HIi5` | global | 2 | `` |
| `TB1M` | func | 2519 | `(i32 i32) -> (i32)` |
| `QPGh` | func | 3472 | `(i32 i32) -> (i32 i32)` |
| `GFf4` | func | 2690 | `(i32 i32) -> (i32)` |
| `OddJ` | func | 3563 | `() -> (i32)` |
| `vgBu` | func | 649 | `(i32 i32) -> (i32)` |
| `oyrs` | func | 2938 | `(i32 i32) -> ()` |
| `Rl9O` | func | 2872 | `(i32 i32) -> ()` |
| `MjLs` | func | 2857 | `(i32) -> (i32)` |
| `mQXn` | func | 3687 | `() -> (i32)` |
| `nlzZ` | func | 3658 | `(i32) -> (i32)` |
| `YjID` | func | 3498 | `() -> (i32 i32)` |
| `j2Qn` | func | 3431 | `(i32 i32 i32 i32) -> (i32)` |
| `FWhp` | func | 3207 | `(i32) -> (i32)` |
| `a5UB` | func | 2393 | `(i32 i32 f64) -> ()` |
| `E7B4` | func | 2744 | `(i32 i32) -> ()` |
| `wUDj` | func | 2144 | `(i32 i32 f64 f64 f64) -> ()` |
| `PEbQ` | func | 2861 | `(i32) -> (i32)` |
| `YSgL` | func | 1722 | `(i32 f64) -> (f64)` |
| `V58K` | func | 2862 | `(i32) -> (i32)` |
| `jzhf` | func | 1731 | `(i32 i32 i32) -> (i32)` |
| `vsL4` | func | 2855 | `(i32) -> (i32)` |
| `q1rY` | func | 2258 | `(i32) -> (i32)` |
| `aVVm` | func | 2898 | `(i32) -> (i32)` |
| `uCz7` | func | 3483 | `(i32) -> (i32 i32)` |
| `YgN1` | func | 3482 | `(i32) -> (i32 i32)` |
| `Dsb3` | func | 837 | `(i32 i32 i32) -> (i32)` |
| `RPse` | func | 3447 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `BcXR` | func | 2342 | `(i32 f64 f64 f64) -> (i32)` |
| `BYCg` | func | 1679 | `(i32 i32 i32 i32) -> (i32)` |
| `CNOM` | func | 1392 | `(i32 i32 i32) -> ()` |
| `vi04` | func | 2298 | `(i32 i32) -> ()` |
| `gl4r` | func | 1415 | `(i32 i32 i32) -> (i32)` |
| `n792` | func | 2366 | `(i32 i32) -> (i32)` |
| `GtcT` | func | 1991 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QmmI` | func | 2863 | `(i32) -> (i32)` |
| `XBEp` | func | 2607 | `(i32 i32 i32 i32 i32) -> ()` |
| `Emyo` | func | 1630 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `UyCy` | func | 1684 | `(i32 i32 i32 i32) -> ()` |
| `MoWb` | func | 748 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HwHO` | func | 2365 | `(i32 i32) -> ()` |
| `QOx4` | func | 3483 | `(i32) -> (i32 i32)` |
| `PRel` | func | 2569 | `(i32 f64) -> (i32)` |
| `ZhwV` | func | 2889 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 835 · max 835
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3382944, `i32` = i32.const 3383780

## Functions

- 3,391 bodies · 4,727,767 code bytes · avg 1.4 KB
- instruction scan: 3,391 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 127 |
| <= 128 bytes | 284 |
| <= 256 bytes | 443 |
| <= 512 bytes | 806 |
| <= 1024 bytes | 684 |
| <= 2048 bytes | 478 |
| <= 4096 bytes | 209 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,673 | 90,807 | local.get×26731, i32.const×10000, i32.load×5713, local.set×4976, local.tee×4690 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 108,705 | 52,392 | local.get×14766, i32.const×6172, i32.add×3065, i32.load×2926, local.set×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,715 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,338 | 9,100 | local.get×2550, i32.const×1158, local.set×438, local.tee×396, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,276 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 160 | 42,263 | 19,171 | local.get×5397, i32.const×2123, br_if×1044, local.set×1043, i32.load×942 |
| 25 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,386 | 7,580 | local.get×2591, i32.const×962, i64.store×816, i64.const×637, i32.store×517 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,834 | 19,255 | local.get×6823, i32.load×1884, i32.const×1431, end×1223, i32.add×1095 |
| 246 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 826 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1857 | `(i32 i32) -> (i32)` | 180 | 64,236 | 22,856 | local.get×7912, i32.const×2721, i64.store×2612, i64.load×1554, i64.const×1278 |
| 2321 | `(i32 i32) -> ()` | 112 | 41,879 | 18,557 | local.get×5412, i32.const×1773, local.set×960, local.tee×787, end×712 |
| 2806 | `(i32 i32) -> ()` | 406 | 147,782 | 66,228 | local.get×18976, i32.const×8263, local.set×3927, i32.load×3205, end×2866 |
| 3334 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3335 | `(i32 i32) -> ()` | 81 | 38,666 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3356 | `(i32 i32) -> ()` | 157 | 35,291 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 630,076 |
| `i32.const` | 265,919 |
| `local.tee` | 113,805 |
| `local.set` | 110,605 |
| `i32.load` | 107,993 |
| `i32.add` | 101,833 |
| `end` | 92,761 |
| `br_if` | 76,226 |
| `i32.store` | 54,090 |
| `block` | 43,639 |
| `i64.store` | 38,879 |
| `i64.const` | 37,776 |
| `if` | 35,445 |
| `call` | 34,925 |
| `i64.load` | 28,797 |
| `i32.sub` | 27,756 |
| `br` | 27,164 |
| `i32.eqz` | 23,422 |
| `i32.and` | 20,098 |
| `select` | 19,509 |
| `i32.load8_u` | 19,340 |
| `i32.ne` | 18,955 |
| `i32.shl` | 18,726 |
| `i32.eq` | 16,794 |
| `i32.store8` | 15,043 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,391/3,391 (degraded: 0)
