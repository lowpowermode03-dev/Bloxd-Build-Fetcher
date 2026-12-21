# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `6mv4m.1f885a5a` · analyzed 2026-12-22T06:34:24+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.50ebbaa590975d79f2a9.wasm
> 6,735,644 bytes (6.4 MB) · sha256 `8c7563d3717fa670…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,344 / 306 |
| Exports / imports | 186 / 307 |
| Code bytes (function bodies) | 4,662,226 (4.4 MB) |
| Total local variables | 35,503 |
| Instructions (scanable bodies) | 2,182,740 |
| Data segments / bytes | 7,300 / 1,996,403 |
| Element segments / entries | 1 / 822 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `d06d5731d6ee5661.12015` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,702 | 198 |
| 2 | import | 3,690 | 307 |
| 3 | function | 3,415 | 3344 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,651 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,668,379 | 3344 |
| 11 | data | 2,055,214 | 7300 |
| 0 | custom:name | 30 | — |

## Types

198 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `PzZq.eLTz` | memory | `[128..14648]` |
| 0 | `PzZq.xYdP` | func | `(i32) -> (f64)` |
| 1 | `PzZq.O11U` | func | `(i32) -> (i32)` |
| 2 | `PzZq.urFT` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `PzZq.KgIf` | func | `(i32) -> (i32)` |
| 4 | `PzZq.wwPR` | func | `(i32) -> ()` |
| 5 | `PzZq.Ve34` | func | `(i32 i32) -> ()` |
| 6 | `PzZq.E21O` | func | `(i32 i32) -> ()` |
| 7 | `PzZq.omor` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `PzZq.jVI3` | func | `(i32 i32) -> (i32)` |
| 9 | `PzZq.sUcl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `PzZq.hgNe` | func | `(i32 i32) -> (i32)` |
| 11 | `PzZq.J5Dz` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `PzZq.f6Ws` | func | `(i32) -> (i32)` |
| 13 | `PzZq.H8gy` | func | `(i32 i32) -> (i32)` |
| 14 | `PzZq.C1AQ` | func | `(i32 i32) -> (i32)` |
| 15 | `PzZq.kN6Y` | func | `(i32 i32) -> ()` |
| 16 | `PzZq.sVvv` | func | `(i32) -> (i32)` |
| 17 | `PzZq.lGjT` | func | `(i32) -> (i32)` |
| 18 | `PzZq.xy60` | func | `(i32) -> (i32)` |
| 19 | `PzZq.m3If` | func | `(i32) -> ()` |
| 20 | `PzZq.dnoG` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `PzZq.me4l` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `PzZq.fpuv` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `PzZq.Gszo` | func | `(i32) -> ()` |
| 24 | `PzZq.nRXA` | func | `(i32 i32) -> ()` |
| 25 | `PzZq.s14b` | func | `(i32 i32) -> ()` |
| 26 | `PzZq.RABd` | func | `(i32 i32) -> (i32)` |
| 27 | `PzZq.MMFU` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `PzZq.ZiWs` | func | `(i32) -> (i32)` |
| 29 | `PzZq.Rmwn` | func | `(i32 i32) -> ()` |
| 30 | `PzZq.XEac` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `PzZq.ofjr` | func | `(i32) -> (i32)` |
| 32 | `PzZq.YR1J` | func | `(i32) -> (i32)` |
| 33 | `PzZq.QBHB` | func | `(i32) -> (i32)` |
| 34 | `PzZq.OaCU` | func | `() -> (f64)` |
| 35 | `PzZq.Rkhx` | func | `(i32 i32) -> (i32)` |
| 36 | `PzZq.zf3z` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `PzZq.y7Qy` | func | `(i32) -> (i32)` |
| 38 | `PzZq.d4A4` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `PzZq.E5x3` | func | `(i32) -> (i32)` |
| 40 | `PzZq.wXtt` | func | `(i32 i32) -> ()` |
| 41 | `PzZq.BiLU` | func | `(i32 i32) -> (i32)` |
| 42 | `PzZq.RibF` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `PzZq.BIqO` | func | `(i32) -> (i32)` |
| 44 | `PzZq.mRGa` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `PzZq.BD9F` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `PzZq.zupa` | func | `() -> (i32)` |
| 47 | `PzZq.u2Wz` | func | `(i32) -> ()` |
| 48 | `PzZq.yQcs` | func | `(i32) -> (i32)` |
| 49 | `PzZq.eEcG` | func | `(i32 i32 i32) -> ()` |
| 50 | `PzZq.S48r` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `PzZq.fZo9` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `PzZq.SfjX` | func | `(i32 i32) -> ()` |
| 53 | `PzZq.GaMD` | func | `(i32 i32) -> ()` |
| 54 | `PzZq.vNPY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `PzZq.BGLm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `PzZq.YeGs` | func | `(i32 f32 f32) -> ()` |
| 57 | `PzZq.FhHE` | func | `(i32 f32 f32) -> ()` |
| 58 | `PzZq.laQO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `PzZq.lNrV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `PzZq.uhjn` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `PzZq.AbZO` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `PzZq.oDDl` | func | `(i32 i32 i32) -> ()` |
| 63 | `PzZq.a7og` | func | `(i32 i32 i32) -> ()` |
| 64 | `PzZq.CC0Z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `PzZq.mf35` | func | `(i32 i32 i32) -> ()` |
| 66 | `PzZq.drS8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `PzZq.pqg9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `PzZq.C83y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `PzZq.RoZr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `PzZq.ZcY7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `PzZq.cDoO` | func | `(i32) -> (i32)` |
| 72 | `PzZq.nigd` | func | `(i32) -> ()` |
| 73 | `PzZq.BPns` | func | `(i32) -> ()` |
| 74 | `PzZq.fUuc` | func | `(i32) -> ()` |
| 75 | `PzZq.nunQ` | func | `(i32 i32) -> (i32)` |
| 76 | `PzZq.Y3Oh` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `PzZq.gWgw` | func | `(i32 i32 i32) -> ()` |
| 78 | `PzZq.HRBR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `PzZq.zypO` | func | `() -> (f64)` |
| 80 | `PzZq.VXrH` | func | `() -> (f64)` |
| 81 | `PzZq.Cg0b` | func | `(i32 i32) -> ()` |
| 82 | `PzZq.DQRI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `PzZq.mCxT` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `PzZq.alvp` | func | `(i32 i32 i32) -> ()` |
| 85 | `PzZq.UHFp` | func | `(i32 i32 i32) -> ()` |
| 86 | `PzZq.r4Do` | func | `(i32 i32) -> ()` |
| 87 | `PzZq.MfJY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `PzZq.oE0b` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `PzZq.nHfn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `PzZq.t4HV` | func | `(i32 i32) -> ()` |
| 91 | `PzZq.wKU9` | func | `(i32 i32) -> ()` |
| 92 | `PzZq.TKzj` | func | `(i32) -> (i32)` |
| 93 | `PzZq.TycB` | func | `(i32 i32 i32) -> ()` |
| 94 | `PzZq.l4qJ` | func | `(i32 i32 i32) -> ()` |
| 95 | `PzZq.ue4b` | func | `(i32) -> (i32)` |
| 96 | `PzZq.AQVT` | func | `(i32) -> (i32)` |
| 97 | `PzZq.uytk` | func | `(i32 i32) -> ()` |
| 98 | `PzZq.esHo` | func | `(i32 i32) -> ()` |
| 99 | `PzZq.lrvb` | func | `(i32 i32) -> ()` |
| 100 | `PzZq.yDzA` | func | `(i32 i32) -> ()` |
| 101 | `PzZq.qyzf` | func | `(i32 i32 i32) -> ()` |
| 102 | `PzZq.MOXr` | func | `(i32 i32 i32) -> ()` |
| 103 | `PzZq.d4Qe` | func | `(i32 i32 f32) -> ()` |
| 104 | `PzZq.qUng` | func | `(i32 i32 f32) -> ()` |
| 105 | `PzZq.inuE` | func | `(i32 i32 i32) -> ()` |
| 106 | `PzZq.zCHS` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `PzZq.GrDA` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `PzZq.JiPo` | func | `(i32 i32) -> ()` |
| 109 | `PzZq.HuqN` | func | `(i32 i32) -> ()` |
| 110 | `PzZq.wN4w` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `PzZq.QGOV` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `PzZq.Znp3` | func | `(i32 i32 i32) -> ()` |
| 113 | `PzZq.bzS3` | func | `(i32 i32 i32) -> ()` |
| 114 | `PzZq.ZCGm` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `PzZq.DC1V` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `PzZq.nEp1` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `PzZq.rLlN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `PzZq.HLHI` | func | `(i32 i32) -> ()` |
| 119 | `PzZq.OD6g` | func | `(i32 i32) -> ()` |
| 120 | `PzZq.PY2C` | func | `(i32 i32) -> (i32)` |
| 121 | `PzZq.fj5I` | func | `(i32 i32) -> (i32)` |
| 122 | `PzZq.od21` | func | `(i32) -> (i32)` |
| 123 | `PzZq.VseE` | func | `(i32) -> (i32)` |
| 124 | `PzZq.ZJCx` | func | `(i32 i32) -> ()` |
| 125 | `PzZq.hVrR` | func | `(i32 i32) -> ()` |
| 126 | `PzZq.b8pK` | func | `(i32) -> (i32)` |
| 127 | `PzZq.YSTH` | func | `(i32) -> (i32)` |
| 128 | `PzZq.fxRv` | func | `(i32) -> (i32)` |
| 129 | `PzZq.AzCV` | func | `(i32 i32) -> ()` |
| 130 | `PzZq.k2Rd` | func | `(i32 i32) -> ()` |
| 131 | `PzZq.CPlW` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `PzZq.iuSw` | func | `(i32 i32 i32) -> ()` |
| 133 | `PzZq.oi4X` | func | `(i32 i32 i32) -> ()` |
| 134 | `PzZq.GEaX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `PzZq.CYeM` | func | `(i32 i32) -> ()` |
| 136 | `PzZq.kHVO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `PzZq.gqxO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `PzZq.fAg7` | func | `(i32) -> ()` |
| 139 | `PzZq.YkOf` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `PzZq.Uqzs` | func | `(i32 i32 i32) -> ()` |
| 141 | `PzZq.Am34` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `PzZq.mrGt` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `PzZq.pA2r` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `PzZq.WLdq` | func | `(i32 i32) -> ()` |
| 145 | `PzZq.jYRc` | func | `(i32) -> (i32)` |
| 146 | `PzZq.dFwA` | func | `(i32 i32) -> ()` |
| 147 | `PzZq.nTmF` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `PzZq.fcF3` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `PzZq.mKiI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `PzZq.ulRo` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `PzZq.emrY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `PzZq.v04Z` | func | `(i32 i32) -> ()` |
| 153 | `PzZq.pOdn` | func | `(i32 i32) -> ()` |
| 154 | `PzZq.pg8X` | func | `(i32 i32) -> ()` |
| 155 | `PzZq.IHdh` | func | `(i32 i32) -> ()` |
| 156 | `PzZq.pRpB` | func | `(i32) -> (i32)` |
| 157 | `PzZq.lvvv` | func | `(i32) -> (i32)` |
| 158 | `PzZq.uEIT` | func | `(i32) -> (i32)` |
| 159 | `PzZq.c0nP` | func | `(i32) -> (i32)` |
| 160 | `PzZq.KJUk` | func | `(i32) -> (i32)` |
| 161 | `PzZq.U55c` | func | `(i32) -> (i32)` |
| 162 | `PzZq.lnRJ` | func | `() -> (i32)` |
| 163 | `PzZq.edrU` | func | `() -> (i32)` |
| 164 | `PzZq.Urh4` | func | `() -> (i32)` |
| 165 | `PzZq.i157` | func | `() -> (i32)` |
| 166 | `PzZq.XUJC` | func | `(i32 i32) -> (i32)` |
| 167 | `PzZq.ftWw` | func | `(i32) -> ()` |
| 168 | `PzZq.STDl` | func | `(i32 i32) -> (i32)` |
| 169 | `PzZq.I7Yv` | func | `(i32) -> (i32)` |
| 170 | `PzZq.UHI9` | func | `(i32) -> (i32)` |
| 171 | `PzZq.U8Jy` | func | `(i32 i32) -> ()` |
| 172 | `PzZq.lMxk` | func | `(i32) -> (i32)` |
| 173 | `PzZq.L6fO` | func | `(i32 i32) -> ()` |
| 174 | `PzZq.qVwl` | func | `(i32) -> (i32)` |
| 175 | `PzZq.yRbU` | func | `(i32) -> (i32)` |
| 176 | `PzZq.XFYG` | func | `(i32) -> ()` |
| 177 | `PzZq.kzzL` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `PzZq.oZNB` | func | `(i32) -> (i32)` |
| 179 | `PzZq.mgSu` | func | `(i32) -> (i32)` |
| 180 | `PzZq.NeED` | func | `(i32 i32) -> (i32)` |
| 181 | `PzZq.b6fZ` | func | `(i32) -> ()` |
| 182 | `PzZq.R6ge` | func | `(i32) -> (i32)` |
| 183 | `PzZq.YD7W` | func | `(i32 i32) -> (i32)` |
| 184 | `PzZq.KZGX` | func | `() -> (i32)` |
| 185 | `PzZq.fqoH` | func | `(i32 i32) -> (i32)` |
| 186 | `PzZq.XSFX` | func | `(i32 i32) -> ()` |
| 187 | `PzZq.Rkro` | func | `(i32 i32) -> ()` |
| 188 | `PzZq.LbQ1` | func | `(i32 i32) -> ()` |
| 189 | `PzZq.VlI2` | func | `(i32 i32) -> ()` |
| 190 | `PzZq.SUXd` | func | `(i32 i32 i32) -> ()` |
| 191 | `PzZq.M7Ra` | func | `(i32 i32 i32) -> ()` |
| 192 | `PzZq.ysrN` | func | `(i32 i32) -> ()` |
| 193 | `PzZq.eSnb` | func | `(i32 i32) -> ()` |
| 194 | `PzZq.htaj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `PzZq.uXQ6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `PzZq.Rtzi` | func | `(i32 i32) -> ()` |
| 197 | `PzZq.YVE2` | func | `(i32 i32) -> ()` |
| 198 | `PzZq.TUGY` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `PzZq.sq6n` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `PzZq.wwtV` | func | `(i32 f32) -> ()` |
| 201 | `PzZq.C7Ro` | func | `(i32 f32) -> ()` |
| 202 | `PzZq.oeOe` | func | `(i32 i32) -> ()` |
| 203 | `PzZq.dWmL` | func | `(i32 i32) -> ()` |
| 204 | `PzZq.YbqI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `PzZq.Qq41` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `PzZq.I9Uw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `PzZq.Qxcz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `PzZq.grpr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `PzZq.CHPF` | func | `(i32) -> (i32)` |
| 210 | `PzZq.Y2P3` | func | `(i32) -> (i32)` |
| 211 | `PzZq.f0OP` | func | `(i32 i32 i32) -> ()` |
| 212 | `PzZq.tVYA` | func | `(i32 i32 i32) -> ()` |
| 213 | `PzZq.eUNA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `PzZq.Pf1P` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `PzZq.YVsN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `PzZq.WxWf` | func | `(i32) -> (i32)` |
| 217 | `PzZq.UZHC` | func | `(i32) -> (i32)` |
| 218 | `PzZq.tOD1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `PzZq.XoB9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `PzZq.Q9CL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `PzZq.xIgg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `PzZq.GgPm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `PzZq.sgHd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `PzZq.NKrK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 225 | `PzZq.yeh5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 226 | `PzZq.jzZn` | func | `(i32 i32 i32) -> ()` |
| 227 | `PzZq.Y9vP` | func | `(i32 i32 i32) -> ()` |
| 228 | `PzZq.cQEL` | func | `(i32 i32) -> ()` |
| 229 | `PzZq.IrGz` | func | `(i32 i32) -> ()` |
| 230 | `PzZq.ovxK` | func | `(i32 i32) -> ()` |
| 231 | `PzZq.BzFB` | func | `(i32 i32) -> ()` |
| 232 | `PzZq.eIyY` | func | `(i32 i32) -> ()` |
| 233 | `PzZq.Ju8T` | func | `(i32 i32) -> ()` |
| 234 | `PzZq.e9ar` | func | `(i32 f32 f32) -> ()` |
| 235 | `PzZq.f2k6` | func | `(i32 f32 f32) -> ()` |
| 236 | `PzZq.VIxy` | func | `(i32 i32 i32 f32) -> ()` |
| 237 | `PzZq.jXIB` | func | `(i32 i32 i32 f32) -> ()` |
| 238 | `PzZq.qvz1` | func | `(i32 i32 i32) -> ()` |
| 239 | `PzZq.ljrU` | func | `(i32 i32) -> ()` |
| 240 | `PzZq.ISGH` | func | `(i32 i32) -> ()` |
| 241 | `PzZq.EnBp` | func | `(i32 i32 i32) -> ()` |
| 242 | `PzZq.Orx3` | func | `(i32 i32 i32) -> ()` |
| 243 | `PzZq.uorG` | func | `(i32 i32 i32) -> ()` |
| 244 | `PzZq.Hx4u` | func | `(i32 i32 i32) -> ()` |
| 245 | `PzZq.AiJ3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `PzZq.PAME` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `PzZq.vyvu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `PzZq.B8Eu` | func | `(i32 i32 i32) -> ()` |
| 249 | `PzZq.ZVnF` | func | `(i32 i32 i32) -> ()` |
| 250 | `PzZq.R30f` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `PzZq.iWWB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `PzZq.wsEj` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `PzZq.dVsd` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `PzZq.FwDl` | func | `(i32) -> (i32)` |
| 255 | `PzZq.j1dW` | func | `(i32) -> (i32)` |
| 256 | `PzZq.lkBI` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `PzZq.K6Fp` | func | `(i32 i32) -> ()` |
| 258 | `PzZq.s40k` | func | `(i32 i32) -> ()` |
| 259 | `PzZq.KL2A` | func | `(i32 i32) -> (i32)` |
| 260 | `PzZq.xOR0` | func | `(i32 i32) -> (i32)` |
| 261 | `PzZq.snAV` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `PzZq.tvCL` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `PzZq.MuAd` | func | `(i32 i32) -> ()` |
| 264 | `PzZq.ciSU` | func | `(i32 i32) -> ()` |
| 265 | `PzZq.ORiV` | func | `(i32) -> (i32)` |
| 266 | `PzZq.J44l` | func | `(i32 i32 i32 i32) -> ()` |
| 267 | `PzZq.tURf` | func | `(i32 i32 i32 f32) -> ()` |
| 268 | `PzZq.yJGO` | func | `(i32) -> ()` |
| 269 | `PzZq.rFVG` | func | `(i32 i32) -> ()` |
| 270 | `PzZq.F34a` | func | `(i32 i32) -> ()` |
| 271 | `PzZq.ROLH` | func | `(i32 i32) -> ()` |
| 272 | `PzZq.nl9m` | func | `(i32 i32) -> ()` |
| 273 | `PzZq.flyr` | func | `(i32 i32) -> ()` |
| 274 | `PzZq.vUXE` | func | `(i32 i32) -> ()` |
| 275 | `PzZq.HFws` | func | `(i32 i32) -> ()` |
| 276 | `PzZq.Mn8k` | func | `(i32 i32) -> ()` |
| 277 | `PzZq.TP17` | func | `(i32) -> (i32)` |
| 278 | `PzZq.WteF` | func | `(i32) -> (i32)` |
| 279 | `PzZq.qXyN` | func | `(i32) -> (i32)` |
| 280 | `PzZq.HFVa` | func | `(i32) -> (i32)` |
| 281 | `PzZq.s2Fc` | func | `(i32 i32 i32 i32) -> ()` |
| 282 | `PzZq.F7X1` | func | `(i32) -> ()` |
| 283 | `PzZq.SwHT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `PzZq.sUtd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `PzZq.tdIw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `PzZq.dPfN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `PzZq.QiLd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `PzZq.tMFG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `PzZq.XC0Z` | func | `(i32) -> (i32)` |
| 290 | `PzZq.LXI3` | func | `(i32) -> (i32)` |
| 291 | `PzZq.ygj4` | func | `(i32 i32) -> ()` |
| 292 | `PzZq.WHo2` | func | `(i32) -> ()` |
| 293 | `PzZq.ihdk` | func | `(i32 i32) -> ()` |
| 294 | `PzZq.pC0c` | func | `(i32) -> (i32)` |
| 295 | `PzZq.BtH4` | func | `(i32 i32) -> (i32)` |
| 296 | `PzZq.rpMN` | func | `(i32 i32) -> (i32)` |
| 297 | `PzZq.Jygr` | func | `(i32 i32) -> (i32)` |
| 298 | `PzZq.mb2M` | func | `(f64) -> (i32)` |
| 299 | `PzZq.gx3P` | func | `(i32 i32) -> (i32)` |
| 300 | `PzZq.fe7v` | func | `(i32 i32) -> (i32)` |
| 301 | `PzZq.Zolk` | func | `(i32 i32) -> (i32)` |
| 302 | `PzZq.DISI` | func | `(i32 i32) -> (i32)` |
| 303 | `PzZq.UK4t` | func | `(i32 i32) -> (i32)` |
| 304 | `PzZq.cdNZ` | func | `(i32 i32) -> (i32)` |
| 305 | `PzZq.mGRL` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `dHlO` | func | 2486 | `(i32 i32) -> (i32)` |
| `IRZL` | func | 2841 | `(i32 i32) -> ()` |
| `coff` | func | 2571 | `(i32 i32 i32 i32 i32) -> ()` |
| `XyzO` | func | 2708 | `(i32 i32) -> ()` |
| `fa4G` | func | 3455 | `() -> (i32 i32)` |
| `K7cr` | func | 1379 | `(i32 i32 i32) -> ()` |
| `Eu5k` | func | 2534 | `(i32 f64) -> (i32)` |
| `njPw` | func | 2739 | `(i32) -> (i32)` |
| `zHxZ` | func | 2833 | `(i32 i32) -> ()` |
| `hoBR` | func | 2740 | `(i32 i32 f64) -> ()` |
| `EH0X` | func | 2835 | `(i32 i32 i32) -> (i32)` |
| `qLlX` | func | 1618 | `() -> (i32)` |
| `mbms` | func | 1230 | `(i32 i32) -> (i32)` |
| `ozYN` | func | 1702 | `(i32 i32 i32 i32) -> ()` |
| `cP3L` | func | 1741 | `(i32 i32 i32 i32) -> (i32)` |
| `TxIn` | func | 3394 | `(i32 i32) -> ()` |
| `xxn8` | func | 3194 | `(i32) -> (i32)` |
| `dIP8` | func | 2822 | `(i32) -> (i32)` |
| `YDDZ` | func | 3546 | `(i32 i32 i32) -> ()` |
| `vyWZ` | func | 2146 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `cErR` | func | 3453 | `() -> (i32 i32)` |
| `xYKr` | func | 3361 | `() -> ()` |
| `cyio` | func | 3426 | `(i32 i32) -> (i32 i32)` |
| `s0af` | func | 2797 | `(i32 i32) -> ()` |
| `iCvD` | func | 3423 | `(i32 i32) -> (i32 i32)` |
| `N5MR` | global | 1 | `` |
| `NuDL` | func | 1490 | `(i32 i32 i32) -> (i32)` |
| `XPjQ` | func | 3564 | `(i32) -> ()` |
| `Vd8D` | func | 2509 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KB0h` | func | 1475 | `(i32 i32) -> (i32)` |
| `J3Hn` | func | 2152 | `(i32) -> ()` |
| `MnVt` | func | 1545 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QJnj` | func | 952 | `(i32 i32) -> (i32)` |
| `on3n` | func | 1826 | `(i32) -> ()` |
| `Vj2Q` | func | 1421 | `(i32) -> (i32)` |
| `vGDL` | func | 1703 | `(i32 f64) -> (f64)` |
| `gvXa` | func | 1001 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `VtnU` | func | 2823 | `(i32) -> (i32)` |
| `VYuV` | func | 2267 | `(i32 i32) -> ()` |
| `J3sL` | func | 3516 | `() -> (i32)` |
| `kO94` | func | 2824 | `(i32) -> (i32)` |
| `qSOM` | func | 2654 | `(i32 i32) -> (i32)` |
| `JAbn` | func | 1688 | `(i32 i32) -> (i32)` |
| `yvud` | func | 2293 | `(i32 f64) -> (i32)` |
| `R0Bu` | func | 3639 | `() -> (i32)` |
| `pmCd` | func | 3428 | `(i32 i32) -> (i32 i32)` |
| `Ym9L` | func | 1843 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GuHK` | func | 3251 | `(i32) -> (f64)` |
| `cAgN` | func | 3387 | `(i32 i32 i32 i32) -> (i32)` |
| `NqAo` | func | 2863 | `(i32) -> (i32)` |
| `yq1q` | func | 1793 | `(i32 f64 f64 f64) -> (i32)` |
| `lJoy` | func | 2864 | `(i32 i32) -> ()` |
| `pleA` | func | 3205 | `(i32) -> ()` |
| `zOOJ` | func | 3381 | `(i32 i32) -> (i32)` |
| `CpyX` | func | 2916 | `(i32) -> ()` |
| `ZXVC` | func | 2648 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `cyLv` | func | 2958 | `(i32 i32) -> ()` |
| `bVDB` | func | 3232 | `(i32) -> (i32)` |
| `UKOt` | func | 2853 | `(i32 i32) -> (i32)` |
| `LC7V` | func | 2442 | `(i32 f64) -> (i32)` |
| `PFlG` | func | 1777 | `(i32 i32) -> (i32)` |
| `YqsE` | func | 1713 | `(i32 i32 i32) -> (i32)` |
| `sIzD` | func | 2139 | `(i32 i32) -> (i32)` |
| `FmAU` | func | 2762 | `(i32) -> (i32)` |
| `GpPu` | func | 646 | `(i32 i32) -> (i32)` |
| `tbqO` | func | 2693 | `(i32 i32) -> (i32)` |
| `bBua` | func | 3424 | `(i32 i32) -> (i32 i32)` |
| `liC5` | func | 2840 | `(i32) -> (i32)` |
| `bA1b` | func | 2656 | `(i32 i32) -> (i32)` |
| `zNL3` | func | 2205 | `(i32) -> (i32)` |
| `frkW` | func | 1402 | `(i32 i32 i32) -> (i32)` |
| `kIMo` | func | 2310 | `(i32 f64 f64 f64) -> (i32)` |
| `TKCN` | func | 1343 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `otVV` | func | 1920 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ZSBD` | func | 2861 | `(i32) -> (i32)` |
| `Eldq` | func | 3161 | `(i32) -> (i32)` |
| `v776` | func | 3427 | `(i32 i32) -> (i32 i32)` |
| `N5H7` | func | 936 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `nbk4` | func | 3454 | `() -> (i32 i32)` |
| `QS31` | func | 1539 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `DZZ4` | func | 2901 | `(i32 i32) -> ()` |
| `T9rn` | func | 2834 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `Luw7` | func | 1974 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hWms` | func | 2815 | `(i32) -> (f64)` |
| `ExTC` | func | 772 | `(i32) -> (i32)` |
| `CP4U` | func | 3623 | `() -> (i32)` |
| `OGGo` | func | 3440 | `(i32) -> (i32 i32)` |
| `BgxO` | func | 3489 | `(i32 i32 i32) -> ()` |
| `Zeaa` | func | 2653 | `(i32 i32) -> (i32)` |
| `vmao` | func | 3425 | `(i32 i32) -> (i32 i32)` |
| `LDOt` | func | 3441 | `(i32) -> (i32 i32)` |
| `vVsL` | func | 2120 | `(i32 i32 f64 f64 f64) -> ()` |
| `EW9n` | func | 1663 | `(i32 i32 i32 i32) -> (i32)` |
| `DE3R` | func | 3640 | `() -> (i32)` |
| `iLs9` | func | 2416 | `(i32) -> (i32)` |
| `Aknc` | func | 3490 | `(i32 i32) -> ()` |
| `AxP8` | func | 1658 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Zx0x` | func | 1990 | `(i32 i32) -> (i32)` |
| `gCN8` | func | 2820 | `(i32) -> (i32)` |
| `M3fQ` | func | 2558 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pO09` | func | 2453 | `(i32 i32) -> (i32)` |
| `cyaX` | func | 3456 | `() -> (i32 i32)` |
| `b6jk` | func | 1700 | `(i32 i32) -> (i32)` |
| `CbTz` | func | 1824 | `(i32 i32 i32 i32 i32) -> ()` |
| `bxYW` | func | 629 | `(i32 i32 i32) -> (i32)` |
| `FN9f` | func | 1699 | `(i32 i32) -> (i32)` |
| `G9kO` | func | 3562 | `(i32) -> ()` |
| `f4MW` | func | 3610 | `(i32) -> (i32)` |
| `SVDJ` | func | 2819 | `(i32) -> (i32)` |
| `oCr9` | func | 2707 | `(i32 i32 i32 i32) -> (i32)` |
| `eNd7` | func | 2798 | `(i32) -> (i32)` |
| `CdJs` | func | 3438 | `(i32) -> (i32 i32)` |
| `vYg1` | func | 3611 | `(i32) -> ()` |
| `ALeD` | func | 1446 | `(i32 i32) -> (i32)` |
| `StgW` | func | 3183 | `(i32) -> (i32)` |
| `gJpn` | func | 2066 | `(i32 f64) -> (f64)` |
| `MDiH` | func | 2852 | `(i32 i32) -> (i32)` |
| `QrMJ` | func | 2839 | `(i32) -> (i32)` |
| `WDDz` | func | 780 | `(i32 i32) -> (i32)` |
| `S4sq` | func | 468 | `(i32 f64 i32) -> (i32)` |
| `KFbx` | func | 2603 | `(i32 i32) -> ()` |
| `h3lA` | func | 1429 | `(i32) -> (i32)` |
| `zVHv` | func | 1231 | `(i32 i32) -> ()` |
| `fVtX` | func | 2092 | `(i32 i32 i32 i32) -> (i32)` |
| `VWIi` | func | 3440 | `(i32) -> (i32 i32)` |
| `ewt3` | func | 2862 | `(i32) -> (i32)` |
| `I98J` | func | 3169 | `(i32) -> (i32)` |
| `DjPS` | func | 2816 | `(i32) -> (i32)` |
| `mm9g` | func | 1842 | `(i32 i32 i32 i32) -> (i32)` |
| `Q8j0` | func | 832 | `(i32 i32 i32) -> (i32)` |
| `UmDF` | func | 1344 | `(i32 i32 i32 i32) -> (i32)` |
| `j1Da` | func | 2655 | `(i32 i32) -> (i32)` |
| `oeI5` | func | 1567 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lekc` | func | 3605 | `() -> (f64)` |
| `rcuT` | func | 983 | `(i32 i32) -> (i32)` |
| `gyZ5` | func | 3480 | `(i32 i32 i32 i32) -> ()` |
| `Rh2h` | func | 1570 | `(i32) -> (i32)` |
| `j8v3` | global | 2 | `` |
| `k6ey` | func | 1564 | `(i32 i32) -> (i32)` |
| `jSct` | func | 1669 | `(i32 i32) -> (i32)` |
| `SGTy` | func | 2225 | `(i32) -> (i32)` |
| `kXLg` | func | 2073 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `A44q` | func | 2715 | `(i32) -> (f64)` |
| `Z80L` | func | 2332 | `(i32 i32) -> ()` |
| `nuyE` | func | 810 | `(i32 i32 i32 i32) -> (i32)` |
| `aYrc` | func | 769 | `(f64) -> (f64)` |
| `uxAO` | func | 3404 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `EkOa` | func | 1441 | `(i32) -> ()` |
| `KaQf` | func | 1789 | `(i32 i32) -> ()` |
| `MJ5B` | func | 2226 | `(i32 i32 i32 i32) -> ()` |
| `PWp4` | func | 2810 | `() -> (i32)` |
| `k4nC` | func | 1540 | `(i32 f64 f64) -> (i32)` |
| `XCOs` | func | 2842 | `(i32) -> (i32)` |
| `QyIU` | func | 3439 | `(i32) -> (i32 i32)` |
| `Z2qF` | func | 3044 | `(i32 i32 i32) -> (i32)` |
| `AObT` | func | 1766 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `detB` | func | 3396 | `(i32) -> (i32)` |
| `pIQc` | func | 2358 | `(i32 i32 f64) -> ()` |
| `OYrl` | func | 2851 | `(i32) -> (i32)` |
| `OmvA` | func | 744 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eZGN` | func | 2065 | `() -> (i32)` |
| `ZTsP` | func | 2053 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `cx3I` | func | 3554 | `() -> ()` |
| `aXCY` | func | 3417 | `(i32 i32 i32) -> (i32 i32)` |
| `ljJ9` | func | 2837 | `(i32 i32) -> ()` |
| `zLTW` | func | 2838 | `(i32 i32) -> ()` |
| `fQI5` | func | 3437 | `(i32) -> (i32 i32)` |
| `tFSM` | func | 2818 | `(i32) -> (i32)` |
| `Y2Cj` | func | 2817 | `(i32) -> (i32)` |
| `hh35` | func | 733 | `(i32 i32) -> (i32)` |
| `w4h3` | func | 3429 | `(i32 i32) -> (i32 i32)` |
| `pll6` | func | 1641 | `(i32 i32 i32 i32) -> ()` |
| `tQv1` | func | 982 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `CR7k` | func | 2959 | `() -> (i32)` |
| `jNYT` | func | 3625 | `() -> (i32)` |
| `t2Uc` | func | 3553 | `(i32) -> ()` |
| `NbwR` | func | 1026 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `K1FV` | func | 2821 | `(i32) -> (i32)` |
| `RnrT` | func | 1967 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bH9s` | func | 2127 | `(i32 i32) -> ()` |
| `iBl4` | func | 3416 | `(i32 i32 i32) -> (i32 i32)` |
| `y29G` | func | 2935 | `(i32) -> ()` |
| `hhwD` | func | 1615 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `ZwOY` | func | 2333 | `(i32 i32) -> (i32)` |
| `F8VQ` | func | 2575 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 823 · max 823
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3252928, `i32` = i32.const 3253700

## Functions

- 3,344 bodies · 4,662,226 code bytes · avg 1.4 KB
- instruction scan: 3,344 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 121 |
| <= 128 bytes | 282 |
| <= 256 bytes | 440 |
| <= 512 bytes | 790 |
| <= 1024 bytes | 674 |
| <= 2048 bytes | 473 |
| <= 4096 bytes | 204 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 204 | 199,549 | 90,301 | local.get×26579, i32.const×9973, i32.load×5686, local.set×4948, local.tee×4654 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,611 | 52,373 | local.get×14763, i32.const×6169, i32.add×3063, i32.load×2925, local.set×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,719 | 20,714 | local.get×5775, i32.const×2159, local.set×1137, local.tee×1003, i32.load×932 |
| 4 | `(i32 i32) -> ()` | 92 | 28,711 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,892 | 10,712 | local.get×2958, i32.const×1514, local.set×729, i32.add×604, local.tee×513 |
| 9 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,901 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 19 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 20 | `(i32 i32) -> ()` | 77 | 20,219 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 160 | 42,263 | 19,171 | local.get×5397, i32.const×2123, br_if×1044, local.set×1043, i32.load×942 |
| 24 | `(i32 i32) -> ()` | 83 | 31,369 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,386 | 7,580 | local.get×2591, i32.const×962, i64.store×816, i64.const×637, i32.store×517 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,188 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 59 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×699 |
| 222 | `(i32 i32) -> ()` | 10 | 39,624 | 19,151 | local.get×6792, i32.load×1878, i32.const×1412, end×1217, i32.add×1086 |
| 243 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 818 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1833 | `(i32 i32) -> (i32)` | 179 | 56,079 | 20,314 | local.get×6762, i32.const×2623, i64.store×2021, i64.const×1131, i64.load×1110 |
| 2285 | `(i32 i32) -> ()` | 112 | 41,558 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2768 | `(i32 i32) -> ()` | 405 | 145,450 | 65,238 | local.get×18706, i32.const×8143, local.set×3870, i32.load×3167, end×2828 |
| 3286 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3287 | `(i32 i32) -> ()` | 81 | 38,616 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3308 | `(i32 i32) -> ()` | 157 | 35,086 | 15,632 | local.get×4414, i32.const×2014, local.set×847, local.tee×741, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCame
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
terrain-single-lit-packed-tex-low-strict-terrainterrain-single-lit-packed-rest-inst-low-strict-terrainterrain-single-lit-packed-inst-low-strict-terrainterrain-single-test-packed-tex-low-strict-terrain
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
terrain-atlasn-anim-lit-packed-tex-low-strict-terrainterrain-atlasn-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasn-anim-lit-packed-inst-low-strict-terrainterrain-atlasn-anim-test-packed-te
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 621,870 |
| `i32.const` | 262,225 |
| `local.tee` | 112,526 |
| `local.set` | 109,250 |
| `i32.load` | 107,039 |
| `i32.add` | 100,630 |
| `end` | 91,649 |
| `br_if` | 75,233 |
| `i32.store` | 53,377 |
| `block` | 43,082 |
| `i64.store` | 37,970 |
| `i64.const` | 37,397 |
| `if` | 35,038 |
| `call` | 34,549 |
| `i64.load` | 28,130 |
| `i32.sub` | 27,530 |
| `br` | 26,813 |
| `i32.eqz` | 23,043 |
| `i32.and` | 19,734 |
| `select` | 19,240 |
| `i32.load8_u` | 18,981 |
| `i32.ne` | 18,649 |
| `i32.shl` | 18,522 |
| `i32.eq` | 16,593 |
| `i32.store8` | 14,857 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,344/3,344 (degraded: 0)
