# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `4rici8.5a649d89` · analyzed 2026-12-25T00:02:09+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.d88da63c31ed58941228.wasm
> 5,580,891 bytes (5.3 MB) · sha256 `397fd6225c6c6244…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,569,024 → 5,580,891 bytes (+11,867)
- defined functions 3,212 → 3,228
- code bytes 4,510,270 → 4,521,613
- data bytes 1,004,247 → 1,004,680
- name-section module id `77036e7f7affef92.11491` → `053095ae48b701f1.11546`
- export identifiers rotated by the obfuscator: 1/183 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `standingsittingzombieglidingdrivingsleepingridingShearedSadd`
- removed embedded strings: `standingsittingzombieglidingdrivingsleepingridingShearedSadd`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,228 / 288 |
| Exports / imports | 183 / 289 |
| Code bytes (function bodies) | 4,521,613 (4.3 MB) |
| Total local variables | 34,463 |
| Instructions (scanable bodies) | 2,116,088 |
| Data segments / bytes | 4,586 / 1,004,680 |
| Element segments / entries | 1 / 807 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `053095ae48b701f1.11546` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,627 | 189 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,291 | 3228 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,465 | 183 |
| 9 | element | 1,621 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,527,553 | 3228 |
| 11 | data | 1,041,756 | 4586 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Silk.FN0P` | memory | `[128..14648]` |
| 0 | `Silk.Q8S0` | func | `(i32) -> (f64)` |
| 1 | `Silk.Kggj` | func | `(i32) -> (i32)` |
| 2 | `Silk.ya9H` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Silk.ArRp` | func | `(i32) -> (i32)` |
| 4 | `Silk.HSF5` | func | `(i32) -> ()` |
| 5 | `Silk.OorE` | func | `(i32 i32) -> ()` |
| 6 | `Silk.ivdp` | func | `(i32 i32) -> ()` |
| 7 | `Silk.dI2Z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Silk.nSmp` | func | `(i32 i32) -> (i32)` |
| 9 | `Silk.Zu7p` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `Silk.NhPN` | func | `(i32 i32) -> (i32)` |
| 11 | `Silk.m7xL` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `Silk.oQal` | func | `(i32) -> (i32)` |
| 13 | `Silk.DYHG` | func | `(i32 i32) -> (i32)` |
| 14 | `Silk.Zz4w` | func | `(i32 i32) -> (i32)` |
| 15 | `Silk.tNhX` | func | `(i32 i32) -> ()` |
| 16 | `Silk.FshK` | func | `(i32) -> (i32)` |
| 17 | `Silk.oOJi` | func | `(i32) -> (i32)` |
| 18 | `Silk.O7ZE` | func | `(i32) -> (i32)` |
| 19 | `Silk.QChc` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `Silk.art1` | func | `(i32) -> ()` |
| 21 | `Silk.WDMr` | func | `(i32 i32) -> ()` |
| 22 | `Silk.pMTw` | func | `(i32 i32) -> ()` |
| 23 | `Silk.aYb8` | func | `(i32 i32) -> (i32)` |
| 24 | `Silk.jOXc` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `Silk.BnkL` | func | `(i32) -> (i32)` |
| 26 | `Silk.DFZA` | func | `() -> (f64)` |
| 27 | `Silk.CqGh` | func | `(i32 i32) -> ()` |
| 28 | `Silk.luO5` | func | `(i32) -> (i32)` |
| 29 | `Silk.Odj2` | func | `(i32) -> (i32)` |
| 30 | `Silk.Sdew` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `Silk.Ss7M` | func | `(i32) -> (i32)` |
| 32 | `Silk.jx4r` | func | `(i32) -> (i32)` |
| 33 | `Silk.GJ11` | func | `(i32) -> (i32)` |
| 34 | `Silk.SVH4` | func | `(i32 i32) -> (i32)` |
| 35 | `Silk.mc98` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `Silk.yQZd` | func | `(i32) -> (i32)` |
| 37 | `Silk.WfUZ` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `Silk.OBJS` | func | `(i32) -> (i32)` |
| 39 | `Silk.Aqu5` | func | `(i32 i32) -> ()` |
| 40 | `Silk.B1pg` | func | `(i32 i32) -> (i32)` |
| 41 | `Silk.hj1q` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `Silk.MALa` | func | `(i32) -> (i32)` |
| 43 | `Silk.KTap` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Silk.HT8t` | func | `(i32) -> ()` |
| 45 | `Silk.mEJl` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `Silk.UDrD` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 47 | `Silk.DkJz` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 48 | `Silk.Xxm7` | func | `() -> (i32)` |
| 49 | `Silk.pd2S` | func | `(i32 i32 i32) -> ()` |
| 50 | `Silk.N5FQ` | func | `(i32 i32) -> ()` |
| 51 | `Silk.D4Rz` | func | `(i32 i32) -> ()` |
| 52 | `Silk.oqS7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `Silk.igxd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `Silk.YYIg` | func | `(i32 f32 f32) -> ()` |
| 55 | `Silk.jQti` | func | `(i32 f32 f32) -> ()` |
| 56 | `Silk.lqBD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Silk.QnPW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Silk.wN9n` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `Silk.Lqy7` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Silk.Mtj5` | func | `(i32 i32 i32) -> ()` |
| 61 | `Silk.xoCf` | func | `(i32 i32 i32) -> ()` |
| 62 | `Silk.Dyml` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `Silk.AZkD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `Silk.ilDy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `Silk.Boer` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `Silk.epeq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `Silk.ekWA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Silk.BQgm` | func | `(i32) -> (i32)` |
| 69 | `Silk.qONi` | func | `(i32) -> ()` |
| 70 | `Silk.XqBJ` | func | `(i32) -> (i32)` |
| 71 | `Silk.aZgX` | func | `(i32 i32) -> (i32)` |
| 72 | `Silk.bu3y` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `Silk.eCco` | func | `(i32 i32 i32) -> ()` |
| 74 | `Silk.bLWE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `Silk.E5CN` | func | `() -> (f64)` |
| 76 | `Silk.VYMI` | func | `() -> (f64)` |
| 77 | `Silk.HeHj` | func | `(i32 i32) -> ()` |
| 78 | `Silk.rAAe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `Silk.MVh6` | func | `(i32 i32 i32) -> ()` |
| 80 | `Silk.EAlC` | func | `(i32 i32 i32) -> ()` |
| 81 | `Silk.h7Xw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `Silk.zfUn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `Silk.PnoQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `Silk.bCUB` | func | `(i32 i32) -> ()` |
| 85 | `Silk.wYmf` | func | `(i32 i32) -> ()` |
| 86 | `Silk.ZJGy` | func | `(i32 i32 i32) -> ()` |
| 87 | `Silk.AXqW` | func | `(i32 i32 i32) -> ()` |
| 88 | `Silk.ynux` | func | `(i32) -> (i32)` |
| 89 | `Silk.Md1K` | func | `(i32 i32) -> ()` |
| 90 | `Silk.PTXx` | func | `(i32 i32) -> ()` |
| 91 | `Silk.DFAz` | func | `(i32 i32 i32) -> ()` |
| 92 | `Silk.uiD1` | func | `(i32 i32 i32) -> ()` |
| 93 | `Silk.csoy` | func | `(i32) -> (i32)` |
| 94 | `Silk.Xdwq` | func | `(i32) -> (i32)` |
| 95 | `Silk.J6wF` | func | `(i32 i32) -> (i32)` |
| 96 | `Silk.rd9R` | func | `(i32 i32) -> (i32)` |
| 97 | `Silk.Shl7` | func | `(i32 i32) -> ()` |
| 98 | `Silk.Jyfg` | func | `(i32 i32) -> ()` |
| 99 | `Silk.Uife` | func | `(i32 i32 i32) -> ()` |
| 100 | `Silk.Bm0v` | func | `(i32 i32 i32) -> ()` |
| 101 | `Silk.pXqV` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `Silk.Tof0` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `Silk.pUtk` | func | `(i32 i32 f32) -> ()` |
| 104 | `Silk.JCFl` | func | `(i32 i32 f32) -> ()` |
| 105 | `Silk.iW1i` | func | `(i32 i32 i32) -> ()` |
| 106 | `Silk.cirK` | func | `(i32 i32 i32) -> ()` |
| 107 | `Silk.s3Nm` | func | `(i32 i32 i32) -> ()` |
| 108 | `Silk.nG8j` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `Silk.gLew` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Silk.yizl` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `Silk.tWCp` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `Silk.zYpo` | func | `(i32 i32) -> ()` |
| 113 | `Silk.aMvB` | func | `(i32 i32) -> ()` |
| 114 | `Silk.faCU` | func | `(i32 i32) -> ()` |
| 115 | `Silk.XZMV` | func | `(i32 i32) -> ()` |
| 116 | `Silk.hIuU` | func | `(i32) -> (i32)` |
| 117 | `Silk.oj5B` | func | `(i32) -> (i32)` |
| 118 | `Silk.NRQc` | func | `(i32) -> (i32)` |
| 119 | `Silk.LXlf` | func | `(i32) -> (i32)` |
| 120 | `Silk.LK9R` | func | `(i32 i32) -> ()` |
| 121 | `Silk.mSEQ` | func | `(i32 i32) -> ()` |
| 122 | `Silk.qw0e` | func | `(i32 i32) -> ()` |
| 123 | `Silk.cQz7` | func | `(i32 i32) -> ()` |
| 124 | `Silk.tEwl` | func | `(i32 i32) -> (i32)` |
| 125 | `Silk.VAwM` | func | `(i32 i32) -> (i32)` |
| 126 | `Silk.BZIy` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `Silk.fvPf` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `Silk.CAin` | func | `(i32) -> (i32)` |
| 129 | `Silk.yAB0` | func | `(i32) -> (i32)` |
| 130 | `Silk.CrcG` | func | `(i32 i32) -> ()` |
| 131 | `Silk.t7Ih` | func | `(i32 i32) -> ()` |
| 132 | `Silk.AnXT` | func | `(i32) -> (i32)` |
| 133 | `Silk.jof1` | func | `(i32 i32) -> ()` |
| 134 | `Silk.Glfs` | func | `(i32 i32) -> ()` |
| 135 | `Silk.VeT8` | func | `(i32 i32 i32) -> ()` |
| 136 | `Silk.njbg` | func | `(i32 i32 i32) -> ()` |
| 137 | `Silk.Aqwl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `Silk.IssT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `Silk.D9h3` | func | `(i32 i32) -> ()` |
| 140 | `Silk.irzI` | func | `(i32 i32 i32) -> ()` |
| 141 | `Silk.uMex` | func | `(i32 i32 i32) -> ()` |
| 142 | `Silk.XJD5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `Silk.na51` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `Silk.dlMS` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `Silk.UJCy` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `Silk.pDv8` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `Silk.lPUu` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `Silk.QZNi` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `Silk.cynb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `Silk.n4R5` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `Silk.H0A1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `Silk.hj3A` | func | `(i32) -> (i32)` |
| 153 | `Silk.sqvl` | func | `(i32) -> (i32)` |
| 154 | `Silk.ApiQ` | func | `(i32) -> (i32)` |
| 155 | `Silk.j3A1` | func | `(i32) -> (i32)` |
| 156 | `Silk.Sa19` | func | `() -> (i32)` |
| 157 | `Silk.Vtly` | func | `() -> (i32)` |
| 158 | `Silk.g814` | func | `() -> (i32)` |
| 159 | `Silk.jwe1` | func | `() -> (i32)` |
| 160 | `Silk.WpvN` | func | `(i32 i32) -> (i32)` |
| 161 | `Silk.YS2E` | func | `(i32) -> ()` |
| 162 | `Silk.ecaC` | func | `(i32 i32) -> (i32)` |
| 163 | `Silk.oSFL` | func | `(i32) -> (i32)` |
| 164 | `Silk.lR3x` | func | `(i32) -> (i32)` |
| 165 | `Silk.qEsB` | func | `(i32 i32) -> ()` |
| 166 | `Silk.MRE5` | func | `(i32) -> (i32)` |
| 167 | `Silk.W48Z` | func | `(i32 i32) -> ()` |
| 168 | `Silk.h0RP` | func | `(i32) -> (i32)` |
| 169 | `Silk.fZJq` | func | `(i32) -> (i32)` |
| 170 | `Silk.oQil` | func | `(i32) -> ()` |
| 171 | `Silk.fJph` | func | `(i32 i32 i32) -> (i32)` |
| 172 | `Silk.XXfV` | func | `(i32) -> (i32)` |
| 173 | `Silk.x0za` | func | `(i32) -> (i32)` |
| 174 | `Silk.oeIA` | func | `(i32 i32) -> (i32)` |
| 175 | `Silk.ZmDh` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `Silk.HTRT` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `Silk.qmnA` | func | `(i32) -> (i32)` |
| 178 | `Silk.JyaU` | func | `(i32) -> (i32)` |
| 179 | `Silk.Yq5L` | func | `(i32) -> (i32)` |
| 180 | `Silk.HsJd` | func | `(i32) -> ()` |
| 181 | `Silk.XeKJ` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `Silk.cQhT` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `Silk.vqYK` | func | `(i32 i32) -> ()` |
| 184 | `Silk.NrHK` | func | `(i32 i32 i32) -> ()` |
| 185 | `Silk.lsmk` | func | `(i32 i32) -> ()` |
| 186 | `Silk.hX6a` | func | `(i32 i32 i32) -> ()` |
| 187 | `Silk.GWNM` | func | `(i32 i32) -> ()` |
| 188 | `Silk.VlNJ` | func | `(i32 i32) -> ()` |
| 189 | `Silk.WaXn` | func | `(i32 i32) -> ()` |
| 190 | `Silk.OVti` | func | `(i32 i32) -> ()` |
| 191 | `Silk.D4y2` | func | `(i32) -> (i32)` |
| 192 | `Silk.Pwa8` | func | `(i32 i32) -> (i32)` |
| 193 | `Silk.KRCX` | func | `(i32) -> ()` |
| 194 | `Silk.av5p` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `Silk.w88A` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `Silk.ClbA` | func | `(i32 i32) -> ()` |
| 197 | `Silk.GFZJ` | func | `(i32 i32) -> ()` |
| 198 | `Silk.OguX` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `Silk.SzLq` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `Silk.ULkr` | func | `(i32 f32) -> ()` |
| 201 | `Silk.GFRW` | func | `(i32 f32) -> ()` |
| 202 | `Silk.RO3j` | func | `(i32 i32) -> ()` |
| 203 | `Silk.Ze8M` | func | `(i32 i32) -> ()` |
| 204 | `Silk.OlO0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `Silk.O1cV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `Silk.H0UP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `Silk.K4Jc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `Silk.x08m` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Silk.oG9p` | func | `(i32) -> (i32)` |
| 210 | `Silk.haNX` | func | `(i32) -> (i32)` |
| 211 | `Silk.cnND` | func | `(i32 i32 i32) -> ()` |
| 212 | `Silk.guOm` | func | `(i32 i32 i32) -> ()` |
| 213 | `Silk.GBtO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `Silk.gt6t` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `Silk.XT0R` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `Silk.W1Xl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `Silk.tvcJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `Silk.ZlCt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `Silk.YbOS` | func | `(i32) -> (i32)` |
| 220 | `Silk.zGs6` | func | `(i32) -> (i32)` |
| 221 | `Silk.WH46` | func | `(i32 i32) -> ()` |
| 222 | `Silk.HuDh` | func | `(i32 i32) -> ()` |
| 223 | `Silk.v95Q` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `Silk.Bwyj` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `Silk.mr3E` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `Silk.do7u` | func | `(i32) -> (i32)` |
| 227 | `Silk.WamM` | func | `(i32) -> (i32)` |
| 228 | `Silk.QkBO` | func | `(i32 i32) -> ()` |
| 229 | `Silk.HVhr` | func | `(i32 i32) -> ()` |
| 230 | `Silk.isBH` | func | `(i32 i32 i32) -> ()` |
| 231 | `Silk.GgWp` | func | `(i32 i32 i32) -> ()` |
| 232 | `Silk.QObE` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `Silk.Cm0l` | func | `(i32) -> (i32)` |
| 234 | `Silk.x2Ea` | func | `(i32) -> (i32)` |
| 235 | `Silk.ZEpb` | func | `(i32 i32) -> ()` |
| 236 | `Silk.QK8k` | func | `(i32 i32 i32) -> (i32)` |
| 237 | `Silk.jMJ1` | func | `(i32 i32) -> ()` |
| 238 | `Silk.r63q` | func | `(i32 i32) -> ()` |
| 239 | `Silk.vAi5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 240 | `Silk.H3on` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 241 | `Silk.zgEw` | func | `(i32 i32 i32) -> ()` |
| 242 | `Silk.Tpth` | func | `(i32 i32 i32) -> ()` |
| 243 | `Silk.TMmL` | func | `(i32 i32) -> ()` |
| 244 | `Silk.Vmtv` | func | `(i32 i32) -> ()` |
| 245 | `Silk.vmLT` | func | `(i32 i32) -> ()` |
| 246 | `Silk.L5EJ` | func | `(i32 i32) -> ()` |
| 247 | `Silk.RoTK` | func | `(i32 i32) -> ()` |
| 248 | `Silk.faTa` | func | `(i32 i32) -> ()` |
| 249 | `Silk.gevp` | func | `(i32 f32 f32) -> ()` |
| 250 | `Silk.LdNt` | func | `(i32 f32 f32) -> ()` |
| 251 | `Silk.VRKi` | func | `(i32 i32 i32 i32) -> ()` |
| 252 | `Silk.FEE8` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `Silk.We92` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `Silk.zHvq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 255 | `Silk.bxZ9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 256 | `Silk.usmx` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 257 | `Silk.VLJg` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 258 | `Silk.yiL6` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `Silk.FmVj` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `Silk.bP4M` | func | `(i32 i32) -> ()` |
| 261 | `Silk.jYtq` | func | `(i32 i32) -> ()` |
| 262 | `Silk.aMtA` | func | `(i32 i32) -> ()` |
| 263 | `Silk.vOiq` | func | `(i32 i32) -> ()` |
| 264 | `Silk.CtMv` | func | `(i32 i32) -> ()` |
| 265 | `Silk.RhxG` | func | `(i32 i32) -> ()` |
| 266 | `Silk.gul5` | func | `(i32 i32) -> ()` |
| 267 | `Silk.S7ch` | func | `(i32 i32) -> ()` |
| 268 | `Silk.CXR8` | func | `(i32) -> (i32)` |
| 269 | `Silk.MWvx` | func | `(i32) -> (i32)` |
| 270 | `Silk.X2L3` | func | `(i32) -> (i32)` |
| 271 | `Silk.sM8F` | func | `(i32) -> (i32)` |
| 272 | `Silk.Ow9R` | func | `(i32) -> ()` |
| 273 | `Silk.jJy3` | func | `(i32 i32 i32 i32) -> ()` |
| 274 | `Silk.U6S9` | func | `(i32) -> ()` |
| 275 | `Silk.PspY` | func | `(i32 i32) -> ()` |
| 276 | `Silk.QTlR` | func | `(i32) -> ()` |
| 277 | `Silk.Jso7` | func | `(i32 i32) -> ()` |
| 278 | `Silk.q6dN` | func | `(i32) -> (i32)` |
| 279 | `Silk.lm7f` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `Silk.yl5r` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `Silk.DQmI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `Silk.yOvr` | func | `(i32 i32) -> (i32)` |
| 283 | `Silk.gKNs` | func | `(i32 i32) -> (i32)` |
| 284 | `Silk.sUoB` | func | `(i32 i32) -> (i32)` |
| 285 | `Silk.ijQd` | func | `(f64) -> (i32)` |
| 286 | `Silk.oGCV` | func | `(i32 i32) -> (i32)` |
| 287 | `Silk.uqft` | func | `(i32 i32) -> (i32)` |

## Exports

183 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `LbCf` | func | 2118 | `(i32) -> (i32)` |
| `WuP3` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tOW4` | func | 2931 | `(i32 i32) -> ()` |
| `rxJm` | func | 947 | `(i32 i32) -> (i32)` |
| `cpPC` | func | 2727 | `(i32) -> (i32)` |
| `fmhU` | func | 3425 | `() -> ()` |
| `DuYm` | func | 1515 | `(i32) -> (i32)` |
| `TEBP` | func | 2763 | `(i32 i32) -> ()` |
| `rLSh` | func | 2794 | `(i32 i32) -> ()` |
| `H34D` | func | 3307 | `(i32) -> (i32 i32)` |
| `dgTa` | func | 2849 | `() -> (i32)` |
| `UzAY` | func | 1769 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MOR2` | func | 1421 | `(i32 i32) -> (i32)` |
| `lNPv` | func | 2497 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `xTII` | func | 707 | `(i32 i32) -> (i32)` |
| `wYdY` | func | 1705 | `(i32 i32) -> (i32)` |
| `IUJn` | func | 3109 | `(i32) -> (i32)` |
| `Snen` | func | 2426 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `b7LU` | func | 1751 | `(i32 i32 i32 i32 i32) -> ()` |
| `tSUG` | func | 2619 | `(i32 i32 i32 i32) -> (i32)` |
| `uKPt` | func | 1189 | `(i32 i32) -> (i32)` |
| `vNpQ` | func | 2273 | `(i32 i32 f64) -> ()` |
| `C6vC` | func | 3506 | `() -> (i32)` |
| `xDAU` | func | 3303 | `(i32 i32) -> (i32 i32)` |
| `pRU3` | func | 1554 | `() -> (i32)` |
| `kuEV` | func | 3415 | `(i32 i32 i32) -> ()` |
| `KVSD` | func | 2006 | `(i32 i32 i32 i32) -> (i32)` |
| `q4Dk` | func | 2669 | `(i32) -> (i32)` |
| `t6If` | func | 3041 | `(i32) -> (i32)` |
| `pw7i` | func | 1907 | `(i32 i32) -> (i32)` |
| `G211` | func | 922 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `JAhL` | func | 2723 | `(i32) -> (i32)` |
| `w3H5` | func | 3239 | `() -> ()` |
| `NAxF` | func | 3292 | `(i32 i32 i32) -> (i32 i32)` |
| `eKdL` | func | 3300 | `(i32 i32) -> (i32 i32)` |
| `fIip` | func | 1485 | `(i32 f64 f64) -> (i32)` |
| `d3aG` | func | 3298 | `(i32 i32) -> (i32 i32)` |
| `Ca8x` | func | 3491 | `() -> (i32)` |
| `GIGK` | func | 2919 | `(i32 i32) -> ()` |
| `u3aR` | func | 2715 | `() -> (i32)` |
| `mAI1` | func | 3475 | `() -> (f64)` |
| `D0q7` | func | 965 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Hd98` | func | 1491 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `JWEs` | func | 3358 | `(i32 i32 i32) -> ()` |
| `S26i` | func | 3302 | `(i32 i32) -> (i32 i32)` |
| `KbmN` | func | 2451 | `(i32 f64) -> (i32)` |
| `IC3N` | func | 1676 | `(i32 i32 i32 i32) -> (i32)` |
| `o0ok` | func | 2729 | `(i32) -> (i32)` |
| `lJ22` | func | 2760 | `(i32) -> (i32)` |
| `O6r1` | func | 2491 | `(i32 i32) -> ()` |
| `QnKo` | func | 3299 | `(i32 i32) -> (i32 i32)` |
| `rqGM` | func | 3348 | `(i32 i32 i32 i32) -> ()` |
| `pVJe` | func | 2728 | `(i32) -> (i32)` |
| `DTCH` | func | 2722 | `(i32) -> (i32)` |
| `jfk8` | func | 1389 | `(i32) -> ()` |
| `fpsT` | func | 2750 | `(i32) -> (i32)` |
| `AmHo` | func | 2725 | `(i32) -> (i32)` |
| `anCc` | func | 2247 | `(i32 i32) -> (i32)` |
| `lgx3` | func | 2724 | `(i32) -> (i32)` |
| `wgCb` | func | 3322 | `() -> (i32 i32)` |
| `MB4j` | func | 1979 | `(i32 f64) -> (f64)` |
| `CLGi` | func | 3493 | `() -> (i32)` |
| `OCwc` | func | 1302 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `C76T` | func | 2751 | `(i32 i32) -> (i32)` |
| `NLuM` | func | 3312 | `(i32) -> (i32 i32)` |
| `Dgfa` | func | 3129 | `(i32) -> (f64)` |
| `Ymwd` | func | 2039 | `(i32 i32) -> ()` |
| `xYZ6` | func | 2066 | `(i32) -> ()` |
| `v8A0` | func | 2649 | `(i32) -> (i32)` |
| `niXY` | func | 741 | `(f64) -> (f64)` |
| `WA7G` | func | 2604 | `(i32 i32) -> (i32)` |
| `NQAH` | func | 2180 | `(i32 i32) -> ()` |
| `DswQ` | func | 1639 | `(i32 i32) -> (i32)` |
| `gnV3` | func | 3385 | `() -> (i32)` |
| `Waev` | func | 1513 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `erIw` | func | 601 | `(i32 i32 i32) -> (i32)` |
| `GLOJ` | func | 1717 | `(i32 i32) -> ()` |
| `c6zv` | func | 2208 | `(i32 f64) -> (i32)` |
| `KDMd` | func | 1369 | `(i32) -> (i32)` |
| `n892` | func | 1599 | `(i32 i32 i32 i32) -> (i32)` |
| `AZ6b` | func | 2567 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `H8kH` | func | 3297 | `(i32 i32) -> (i32 i32)` |
| `thYH` | func | 1642 | `(i32 f64) -> (f64)` |
| `Z5Bp` | func | 719 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ERpD` | func | 2736 | `(i32) -> ()` |
| `k57n` | func | 2720 | `(i32) -> (f64)` |
| `i0Ha` | func | 1394 | `(i32 i32) -> (i32)` |
| `IV9a` | global | 1 | `` |
| `EdsA` | func | 2060 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `va0E` | func | 2331 | `(i32) -> (i32)` |
| `MBlH` | func | 744 | `(i32) -> (i32)` |
| `rRW4` | func | 2225 | `(i32 f64 f64 f64) -> (i32)` |
| `BCy2` | func | 2829 | `(i32) -> ()` |
| `UgjM` | func | 3424 | `(i32) -> ()` |
| `GvQB` | func | 3310 | `(i32) -> (i32 i32)` |
| `zkOB` | func | 948 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gP8k` | func | 2738 | `(i32) -> (i32)` |
| `yUCF` | func | 2368 | `(i32 i32) -> (i32)` |
| `Yy0F` | global | 2 | `` |
| `cp6r` | func | 1965 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `U7Rg` | func | 2032 | `(i32 i32 f64 f64 f64) -> ()` |
| `Vth4` | func | 1978 | `() -> (i32)` |
| `EKKc` | func | 2357 | `(i32 f64) -> (i32)` |
| `KooQ` | func | 2521 | `(i32 i32) -> ()` |
| `n63t` | func | 3083 | `(i32) -> ()` |
| `dtBB` | func | 3311 | `(i32) -> (i32 i32)` |
| `Fp6J` | func | 2752 | `(i32 i32) -> (i32)` |
| `T49Z` | func | 1693 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KVpR` | func | 2735 | `(i32 i32) -> ()` |
| `drjb` | func | 3323 | `() -> (i32 i32)` |
| `C6tz` | func | 3272 | `(i32 i32) -> ()` |
| `hVji` | func | 3260 | `(i32 i32) -> (i32)` |
| `dG3j` | func | 1595 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `V8og` | func | 3433 | `(i32) -> ()` |
| `M9fN` | func | 1551 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `q0yy` | func | 803 | `(i32 i32 i32) -> (i32)` |
| `RDpC` | func | 2702 | `(i32 i32) -> ()` |
| `zNqt` | func | 3291 | `(i32 i32 i32) -> (i32 i32)` |
| `c32U` | func | 3072 | `(i32) -> (i32)` |
| `JXv0` | func | 1721 | `(i32 f64 f64 f64) -> (i32)` |
| `rNkW` | func | 3266 | `(i32 i32 i32 i32) -> (i32)` |
| `JIgf` | func | 1578 | `(i32 i32 i32 i32) -> ()` |
| `Lqd4` | func | 2741 | `(i32) -> (i32)` |
| `eG9w` | func | 1190 | `(i32 i32) -> ()` |
| `uw6W` | func | 1356 | `(i32 i32 i32) -> (i32)` |
| `uJIL` | func | 2810 | `(i32) -> ()` |
| `uGzI` | func | 1336 | `(i32 i32 i32) -> ()` |
| `jEuY` | func | 1841 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `tTlM` | func | 2620 | `(i32 i32) -> ()` |
| `ACOC` | func | 1436 | `(i32 i32 i32) -> (i32)` |
| `furH` | func | 2761 | `(i32) -> (i32)` |
| `WGx7` | func | 3048 | `(i32) -> (i32)` |
| `vagj` | func | 3359 | `(i32 i32) -> ()` |
| `jxIw` | func | 1510 | `(i32 i32) -> (i32)` |
| `UIMP` | func | 1892 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QJ0H` | func | 990 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FkEN` | func | 1377 | `(i32) -> (i32)` |
| `gBTR` | func | 2246 | `(i32 i32) -> ()` |
| `h6sF` | func | 2627 | `(i32) -> (f64)` |
| `CRwj` | func | 2737 | `(i32 i32 i32) -> (i32)` |
| `Dirx` | func | 3310 | `(i32) -> (i32 i32)` |
| `HjVm` | func | 1638 | `(i32 i32) -> (i32)` |
| `zUix` | func | 3435 | `(i32) -> ()` |
| `gtq5` | func | 2848 | `(i32 i32) -> ()` |
| `Ym0t` | func | 3309 | `(i32) -> (i32 i32)` |
| `IIrz` | func | 1626 | `(i32 i32) -> (i32)` |
| `PvRH` | func | 782 | `(i32 i32 i32 i32) -> (i32)` |
| `FDv2` | func | 1800 | `(i32) -> ()` |
| `gvpy` | func | 2571 | `(i32 i32) -> (i32)` |
| `jbVX` | func | 2572 | `(i32 i32) -> (i32)` |
| `Ruog` | func | 3480 | `(i32) -> (i32)` |
| `zzTt` | func | 2051 | `(i32 i32) -> (i32)` |
| `EIsi` | func | 1985 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `fCVa` | func | 2141 | `(i32 i32 i32 i32) -> ()` |
| `yrBi` | func | 754 | `(i32 i32) -> (i32)` |
| `SxYW` | func | 3308 | `(i32) -> (i32 i32)` |
| `ku9A` | func | 444 | `(i32 f64 i32) -> (i32)` |
| `tdVe` | func | 3301 | `(i32 i32) -> (i32 i32)` |
| `y1Aa` | func | 618 | `(i32 i32) -> (i32)` |
| `yXa0` | func | 3324 | `() -> (i32 i32)` |
| `tW5A` | func | 1303 | `(i32 i32 i32 i32) -> (i32)` |
| `xiMZ` | func | 1484 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jTk3` | func | 1652 | `(i32 i32 i32) -> (i32)` |
| `jjc6` | func | 2140 | `(i32) -> (i32)` |
| `jOiS` | func | 3481 | `(i32) -> ()` |
| `uIJA` | func | 1768 | `(i32 i32 i32 i32) -> (i32)` |
| `D1iX` | func | 2401 | `(i32 i32) -> (i32)` |
| `GkT5` | func | 2762 | `(i32) -> (i32)` |
| `GmsO` | func | 2740 | `(i32 i32) -> ()` |
| `Nsy1` | func | 2488 | `(i32 i32 i32 i32 i32) -> ()` |
| `jwCO` | func | 2574 | `(i32 i32) -> (i32)` |
| `rySY` | func | 2726 | `(i32) -> (i32)` |
| `pyCO` | func | 2703 | `(i32) -> (i32)` |
| `Yh14` | func | 2933 | `(i32 i32 i32) -> (i32)` |
| `rl9p` | func | 2650 | `(i32 i32 f64) -> ()` |
| `sNF5` | func | 2739 | `(i32) -> (i32)` |
| `dw1s` | func | 2573 | `(i32 i32) -> (i32)` |
| `H5Bn` | func | 904 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `kWFD` | func | 3505 | `() -> (i32)` |
| `rcCR` | func | 2721 | `(i32) -> (i32)` |
| `OrWI` | func | 3062 | `(i32) -> (i32)` |
| `tugJ` | func | 1608 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 808 · max 808
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2244776, `i32` = i32.const 2245476

## Functions

- 3,228 bodies · 4,521,613 code bytes · avg 1.4 KB
- instruction scan: 3,228 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 173 |
| <= 64 bytes | 114 |
| <= 128 bytes | 271 |
| <= 256 bytes | 412 |
| <= 512 bytes | 777 |
| <= 1024 bytes | 651 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 204 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,673 | 90,807 | local.get×26731, i32.const×10000, i32.load×5713, local.set×4976, local.tee×4690 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 141 | 110,042 | 53,131 | local.get×14927, i32.const×6287, i32.add×3102, local.set×2983, i32.load×2960 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,715 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,078 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,553 | 9,762 | local.get×2803, i32.const×1194, local.set×567, i32.add×527, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,338 | 9,100 | local.get×2550, i32.const×1158, local.set×438, local.tee×396, i32.load×387 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,276 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 73 | 31,716 | 14,461 | local.get×3922, i32.const×1761, local.set×794, i32.load×755, end×673 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 39,834 | 19,255 | local.get×6823, i32.load×1884, i32.const×1431, end×1223, i32.add×1095 |
| 235 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1763 | `(i32 i32) -> (i32)` | 180 | 64,236 | 22,856 | local.get×7912, i32.const×2721, i64.store×2612, i64.load×1554, i64.const×1278 |
| 2222 | `(i32 i32) -> ()` | 112 | 41,879 | 18,557 | local.get×5412, i32.const×1773, local.set×960, local.tee×787, end×712 |
| 2672 | `(i32 i32) -> ()` | 406 | 147,782 | 66,228 | local.get×18976, i32.const×8263, local.set×3927, i32.load×3205, end×2866 |
| 3172 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3173 | `(i32 i32) -> ()` | 81 | 38,666 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3196 | `(i32 i32) -> ()` | 157 | 35,390 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 602,908 |
| `i32.const` | 253,475 |
| `local.tee` | 109,550 |
| `local.set` | 106,317 |
| `i32.load` | 103,477 |
| `i32.add` | 96,962 |
| `end` | 88,825 |
| `br_if` | 73,025 |
| `i32.store` | 51,290 |
| `block` | 41,774 |
| `i64.store` | 36,726 |
| `i64.const` | 36,163 |
| `if` | 33,954 |
| `call` | 32,907 |
| `i64.load` | 26,954 |
| `i32.sub` | 26,699 |
| `br` | 26,138 |
| `i32.eqz` | 22,337 |
| `i32.and` | 19,112 |
| `select` | 19,025 |
| `i32.shl` | 18,320 |
| `i32.load8_u` | 18,104 |
| `i32.ne` | 18,072 |
| `i32.eq` | 16,050 |
| `i32.store8` | 14,150 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,228/3,228 (degraded: 0)
