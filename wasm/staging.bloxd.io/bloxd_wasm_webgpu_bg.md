# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `emduab.0f45d2ca` · analyzed 2027-01-01T01:02:41+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.104773f27a81d354f8b9.wasm
> 6,467,231 bytes (6.2 MB) · sha256 `795774dcf08118ec…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,460,947 → 6,467,231 bytes (+6,284)
- defined functions 3,486 → 3,511
- code bytes 4,901,417 → 4,911,967
- data bytes 1,504,041 → 1,499,558
- name-section module id `8b065f4187324a6f.13512` → `5d6cc01091909768.13603`
- export signatures: +1 × `(i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/190 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `|meta||Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAsp`
- removed embedded strings: `|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Woo`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,511 / 403 |
| Exports / imports | 190 / 404 |
| Code bytes (function bodies) | 4,911,967 (4.7 MB) |
| Total local variables | 37,408 |
| Instructions (scanable bodies) | 2,294,988 |
| Data segments / bytes | 4,403 / 1,499,558 |
| Element segments / entries | 1 / 942 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `5d6cc01091909768.13603` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,689 | 195 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,580 | 3511 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,521 | 190 |
| 9 | element | 1,891 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,918,401 | 3511 |
| 11 | data | 1,535,191 | 4403 |
| 0 | custom:name | 30 | — |

## Types

195 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ficG.MV1f` | memory | `[128..14648]` |
| 0 | `ficG.UjIK` | func | `(i32) -> (i32)` |
| 1 | `ficG.oCbN` | func | `(i32) -> (f64)` |
| 2 | `ficG.hj3z` | func | `(i32 i32) -> (i32)` |
| 3 | `ficG.RelB` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `ficG.nF0g` | func | `(i32) -> ()` |
| 5 | `ficG.H8Uj` | func | `(i32) -> (i32)` |
| 6 | `ficG.vZqA` | func | `(i32 i32 i32) -> ()` |
| 7 | `ficG.ih1A` | func | `(i32) -> (i32)` |
| 8 | `ficG.GR4R` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `ficG.eJsQ` | func | `(i32) -> (i32)` |
| 10 | `ficG.Rsrb` | func | `(i32 i32) -> ()` |
| 11 | `ficG.lAlT` | func | `(i32 i32) -> ()` |
| 12 | `ficG.g49j` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `ficG.aOdp` | func | `(i32 i32) -> (i32)` |
| 14 | `ficG.hOoC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `ficG.xMQi` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `ficG.u4LM` | func | `(i32) -> (i32)` |
| 17 | `ficG.DBMi` | func | `(i32 i32) -> (i32)` |
| 18 | `ficG.KFYR` | func | `(i32 i32) -> (i32)` |
| 19 | `ficG.R7M3` | func | `(i32 i32) -> ()` |
| 20 | `ficG.E6C4` | func | `(i32) -> (i32)` |
| 21 | `ficG.gKfe` | func | `(i32) -> (i32)` |
| 22 | `ficG.EqMg` | func | `(i32) -> (i32)` |
| 23 | `ficG.o5J9` | func | `(i32 i32 i32) -> ()` |
| 24 | `ficG.WsOR` | func | `(i32) -> (i32)` |
| 25 | `ficG.uIde` | func | `(i32 i32) -> (i32)` |
| 26 | `ficG.oKJr` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `ficG.LBu5` | func | `(i32 i32) -> (i32)` |
| 28 | `ficG.qDop` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `ficG.fTqy` | func | `(i32) -> (i32)` |
| 30 | `ficG.X3yc` | func | `(i32) -> (i32)` |
| 31 | `ficG.ZMY2` | func | `(i32) -> (i32)` |
| 32 | `ficG.MC1h` | func | `(i32) -> (i32)` |
| 33 | `ficG.zecK` | func | `(i32) -> (i32)` |
| 34 | `ficG.EQ8f` | func | `(i32) -> (i32)` |
| 35 | `ficG.LVLb` | func | `() -> (i32)` |
| 36 | `ficG.gFeo` | func | `(i32 i32 i32) -> ()` |
| 37 | `ficG.FInq` | func | `(i32 i32) -> (i32)` |
| 38 | `ficG.jkYv` | func | `(i32) -> (i32)` |
| 39 | `ficG.aItp` | func | `(i32) -> (i32)` |
| 40 | `ficG.fzTX` | func | `(i32) -> ()` |
| 41 | `ficG.lJZl` | func | `(i32) -> (i32)` |
| 42 | `ficG.aT6p` | func | `(i32) -> (i32)` |
| 43 | `ficG.sFVX` | func | `(i32) -> ()` |
| 44 | `ficG.QXU9` | func | `(i32) -> ()` |
| 45 | `ficG.JqGU` | func | `(i32 i32) -> ()` |
| 46 | `ficG.apYA` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `ficG.Lrip` | func | `(i32) -> ()` |
| 48 | `ficG.SoZp` | func | `(i32) -> ()` |
| 49 | `ficG.npny` | func | `() -> (i32)` |
| 50 | `ficG.EJuU` | func | `(i32 i32) -> (i32)` |
| 51 | `ficG.XocM` | func | `(i32 i32) -> (i32)` |
| 52 | `ficG.PPh0` | func | `(i32) -> (i32)` |
| 53 | `ficG.EZpj` | func | `(i32) -> (i32)` |
| 54 | `ficG.vlfD` | func | `(i32) -> (i32)` |
| 55 | `ficG.KTwr` | func | `(i32 i32) -> ()` |
| 56 | `ficG.CKqW` | func | `(i32) -> (i32)` |
| 57 | `ficG.VjPB` | func | `(i32) -> ()` |
| 58 | `ficG.tn9O` | func | `(i32 i32) -> (i32)` |
| 59 | `ficG.Tzek` | func | `(i32) -> (i32)` |
| 60 | `ficG.nym1` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `ficG.M0gP` | func | `(i32) -> (i32)` |
| 62 | `ficG.iSOc` | func | `(i32 i32) -> ()` |
| 63 | `ficG.Fi4m` | func | `(i32 i32) -> (i32)` |
| 64 | `ficG.aPAP` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `ficG.cbVU` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `ficG.CI8v` | func | `(i32) -> (i32)` |
| 67 | `ficG.dPeh` | func | `(i32 i32) -> (i32)` |
| 68 | `ficG.Lgzf` | func | `(i32 i32 i32) -> ()` |
| 69 | `ficG.Qy6m` | func | `(i32 i32) -> ()` |
| 70 | `ficG.x3QQ` | func | `(i32) -> (i32)` |
| 71 | `ficG.LIPt` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `ficG.jGMo` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `ficG.b00p` | func | `(i32) -> ()` |
| 74 | `ficG.enS8` | func | `(i32 i32 i32) -> ()` |
| 75 | `ficG.gpGs` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `ficG.JhAX` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `ficG.jtRe` | func | `(i32 i32 f64) -> ()` |
| 78 | `ficG.kwB1` | func | `(i32) -> (i32)` |
| 79 | `ficG.gfka` | func | `(i32 i32) -> ()` |
| 80 | `ficG.wVrs` | func | `(i32 i32 i32) -> ()` |
| 81 | `ficG.ybDq` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `ficG.q85y` | func | `(i32 i32) -> ()` |
| 83 | `ficG.jcp0` | func | `(i32 i32 i32) -> ()` |
| 84 | `ficG.SeyT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `ficG.nyIo` | func | `(i32) -> ()` |
| 86 | `ficG.eRrJ` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `ficG.uOYl` | func | `(i32 i32 i32) -> ()` |
| 88 | `ficG.zbmV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `ficG.hX8g` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `ficG.oH7z` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `ficG.wH9E` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `ficG.BuB3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `ficG.rpiC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `ficG.dSPA` | func | `(i32 i32 i32) -> ()` |
| 95 | `ficG.xD9J` | func | `(i32) -> ()` |
| 96 | `ficG.zD1D` | func | `(i32) -> (i32)` |
| 97 | `ficG.TweM` | func | `(i32 i32) -> (i32)` |
| 98 | `ficG.LmPf` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `ficG.X9x3` | func | `(i32 i32 i32) -> ()` |
| 100 | `ficG.BRur` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `ficG.n5ZO` | func | `() -> (f64)` |
| 102 | `ficG.m6av` | func | `() -> (f64)` |
| 103 | `ficG.MA8X` | func | `(i32 i32) -> ()` |
| 104 | `ficG.rKK3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `ficG.mMdU` | func | `(i32) -> (i32)` |
| 106 | `ficG.uLk8` | func | `(i32) -> (i32)` |
| 107 | `ficG.nf8h` | func | `(i32) -> (i32)` |
| 108 | `ficG.YJac` | func | `() -> (i32)` |
| 109 | `ficG.kfV9` | func | `() -> (i32)` |
| 110 | `ficG.NNae` | func | `() -> (i32)` |
| 111 | `ficG.nevz` | func | `() -> (i32)` |
| 112 | `ficG.aZeo` | func | `(i32 i32) -> (i32)` |
| 113 | `ficG.w6Tu` | func | `(i32) -> ()` |
| 114 | `ficG.TDvb` | func | `(i32 i32) -> (i32)` |
| 115 | `ficG.T2Hn` | func | `(i32) -> (i32)` |
| 116 | `ficG.z0TE` | func | `() -> (f64)` |
| 117 | `ficG.hCF5` | func | `(i32 i32) -> (i32)` |
| 118 | `ficG.wCQ1` | func | `(i32) -> (i32)` |
| 119 | `ficG.R9NA` | func | `(i32 i32) -> ()` |
| 120 | `ficG.Xhz5` | func | `(i32 i32) -> ()` |
| 121 | `ficG.B2oG` | func | `(i32 i32) -> ()` |
| 122 | `ficG.Q362` | func | `(i32 f32) -> ()` |
| 123 | `ficG.lExW` | func | `(i32 f32) -> ()` |
| 124 | `ficG.lV8k` | func | `(i32 i32) -> ()` |
| 125 | `ficG.ToGI` | func | `(i32 i32) -> ()` |
| 126 | `ficG.DHNY` | func | `(i32 i32) -> ()` |
| 127 | `ficG.exyn` | func | `(i32 i32) -> ()` |
| 128 | `ficG.H2gu` | func | `(i32 i32 i32) -> ()` |
| 129 | `ficG.v6lK` | func | `(i32 i32) -> (i32)` |
| 130 | `ficG.h7c6` | func | `(i32 i32) -> (i32)` |
| 131 | `ficG.OKNg` | func | `(i32 i32) -> ()` |
| 132 | `ficG.I5X2` | func | `(i32 i32) -> ()` |
| 133 | `ficG.plVG` | func | `(i32 i32) -> ()` |
| 134 | `ficG.TZhw` | func | `(i32 i32) -> ()` |
| 135 | `ficG.h9LT` | func | `(i32 f64) -> ()` |
| 136 | `ficG.HjLN` | func | `(i32 f64) -> ()` |
| 137 | `ficG.dtos` | func | `(i32 i32) -> ()` |
| 138 | `ficG.ho4E` | func | `(i32 i32 i32) -> ()` |
| 139 | `ficG.R5e7` | func | `(i32 i32) -> ()` |
| 140 | `ficG.Xw48` | func | `(i32 i32) -> (i32)` |
| 141 | `ficG.DOBd` | func | `(i32 i32 i32) -> ()` |
| 142 | `ficG.Uv8U` | func | `(i32 i32 i32) -> ()` |
| 143 | `ficG.DDpY` | func | `(i32 i32) -> (i32)` |
| 144 | `ficG.xYc7` | func | `(i32 i32) -> (i32)` |
| 145 | `ficG.AUXy` | func | `(i32 i32 i32) -> ()` |
| 146 | `ficG.tS5q` | func | `(i32 i32 i32) -> ()` |
| 147 | `ficG.VskK` | func | `(i32 i32) -> (i32)` |
| 148 | `ficG.wtlK` | func | `(i32 i32) -> (i32)` |
| 149 | `ficG.iqyG` | func | `(i32) -> (i32)` |
| 150 | `ficG.seL5` | func | `(i32) -> (i32)` |
| 151 | `ficG.NLd4` | func | `(i32 i32) -> ()` |
| 152 | `ficG.CELT` | func | `(i32 i32) -> ()` |
| 153 | `ficG.n2XP` | func | `(i32 i32) -> ()` |
| 154 | `ficG.rqjp` | func | `(i32 i32) -> ()` |
| 155 | `ficG.nXW4` | func | `(i32 i32) -> ()` |
| 156 | `ficG.qXsU` | func | `(i32 i32) -> ()` |
| 157 | `ficG.nKDo` | func | `(i32 i32) -> ()` |
| 158 | `ficG.IiGk` | func | `(i32 f64) -> ()` |
| 159 | `ficG.P8rf` | func | `(i32 i32) -> ()` |
| 160 | `ficG.HE5r` | func | `(i32 i32) -> ()` |
| 161 | `ficG.Hk17` | func | `(i32 i32) -> ()` |
| 162 | `ficG.RA1j` | func | `(i32 i32) -> ()` |
| 163 | `ficG.mI5A` | func | `(i32 i32) -> ()` |
| 164 | `ficG.oG1y` | func | `(i32 i32) -> ()` |
| 165 | `ficG.ghMS` | func | `(i32 i32) -> ()` |
| 166 | `ficG.Hpwo` | func | `(i32 i32) -> ()` |
| 167 | `ficG.oVLB` | func | `(i32 i32) -> ()` |
| 168 | `ficG.wdbb` | func | `(i32 i32 i32) -> ()` |
| 169 | `ficG.hoJo` | func | `(i32 i32 i32) -> ()` |
| 170 | `ficG.M5HN` | func | `(i32 i32) -> (i32)` |
| 171 | `ficG.lOAr` | func | `(i32 i32) -> ()` |
| 172 | `ficG.CbUv` | func | `(i32 i32) -> ()` |
| 173 | `ficG.uOZW` | func | `(i32 f64) -> ()` |
| 174 | `ficG.eV3i` | func | `(i32 i32) -> ()` |
| 175 | `ficG.cv03` | func | `(i32 i32) -> ()` |
| 176 | `ficG.kCi0` | func | `(i32 i32) -> ()` |
| 177 | `ficG.Jy6s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `ficG.HaD9` | func | `(i32 i32) -> ()` |
| 179 | `ficG.Xcs0` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `ficG.X9OU` | func | `(i32 f64) -> ()` |
| 181 | `ficG.VNh2` | func | `(i32 f64) -> ()` |
| 182 | `ficG.C4K4` | func | `(i32 f64) -> ()` |
| 183 | `ficG.NKzu` | func | `(i32 f64) -> ()` |
| 184 | `ficG.bqWL` | func | `(i32 i32) -> ()` |
| 185 | `ficG.Q5ev` | func | `(i32 i32) -> ()` |
| 186 | `ficG.klqN` | func | `(i32 i32) -> ()` |
| 187 | `ficG.qCHb` | func | `(i32 i32) -> ()` |
| 188 | `ficG.uPRI` | func | `(i32 i32) -> ()` |
| 189 | `ficG.pU5E` | func | `(i32 i32 i32) -> ()` |
| 190 | `ficG.xJp8` | func | `(i32 i32) -> ()` |
| 191 | `ficG.Zh91` | func | `(i32 f32) -> ()` |
| 192 | `ficG.FtqQ` | func | `(i32 i32) -> ()` |
| 193 | `ficG.sgPA` | func | `(i32 i32) -> ()` |
| 194 | `ficG.lbAr` | func | `(i32 i32) -> ()` |
| 195 | `ficG.Cu6c` | func | `(i32 i32) -> ()` |
| 196 | `ficG.s7fw` | func | `(i32 i32) -> ()` |
| 197 | `ficG.ydY2` | func | `(i32 i32) -> ()` |
| 198 | `ficG.FOpP` | func | `(i32 i32) -> ()` |
| 199 | `ficG.NMT4` | func | `(i32 i32) -> ()` |
| 200 | `ficG.RwXD` | func | `(i32 i32) -> ()` |
| 201 | `ficG.MTQv` | func | `(i32 i32) -> ()` |
| 202 | `ficG.uEPz` | func | `(i32 i32) -> ()` |
| 203 | `ficG.I28C` | func | `(i32 i32) -> ()` |
| 204 | `ficG.etSW` | func | `(i32 i32) -> (i32)` |
| 205 | `ficG.tQSg` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `ficG.IFYb` | func | `(i32 i32) -> ()` |
| 207 | `ficG.rTzE` | func | `(i32 i32 i32) -> ()` |
| 208 | `ficG.xhL7` | func | `(i32 i32) -> (i32)` |
| 209 | `ficG.KTwh` | func | `(i32) -> (i32)` |
| 210 | `ficG.gjOb` | func | `(i32 i32) -> ()` |
| 211 | `ficG.gGN9` | func | `(i32 i32) -> ()` |
| 212 | `ficG.YS8w` | func | `(i32 i32) -> ()` |
| 213 | `ficG.y1zq` | func | `(i32 i32) -> ()` |
| 214 | `ficG.OKpS` | func | `(i32 i32) -> ()` |
| 215 | `ficG.pQUk` | func | `(i32 i32) -> ()` |
| 216 | `ficG.nQWV` | func | `(i32 i32) -> ()` |
| 217 | `ficG.bUKZ` | func | `(i32 i32) -> ()` |
| 218 | `ficG.HIdQ` | func | `(i32) -> (i32)` |
| 219 | `ficG.oJS1` | func | `(i32 i32 i32) -> ()` |
| 220 | `ficG.tqsp` | func | `(i32 i32) -> ()` |
| 221 | `ficG.rgiC` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `ficG.PNAR` | func | `(i32 i32) -> ()` |
| 223 | `ficG.y7u4` | func | `(i32) -> ()` |
| 224 | `ficG.Suvj` | func | `(i32 i32) -> ()` |
| 225 | `ficG.FDS4` | func | `(i32) -> (i32)` |
| 226 | `ficG.ywov` | func | `(i32 i32 i32) -> ()` |
| 227 | `ficG.DTO6` | func | `(i32 i32) -> ()` |
| 228 | `ficG.RKqN` | func | `(i32 i32) -> ()` |
| 229 | `ficG.fF4i` | func | `(i32 i32) -> ()` |
| 230 | `ficG.lm61` | func | `(i32 i32) -> ()` |
| 231 | `ficG.xN17` | func | `(i32 i32) -> (i32)` |
| 232 | `ficG.CuTj` | func | `(i32 i32) -> ()` |
| 233 | `ficG.DfQ1` | func | `(i32 i32) -> ()` |
| 234 | `ficG.pASj` | func | `(i32 i32) -> ()` |
| 235 | `ficG.sjm3` | func | `(i32 i32) -> ()` |
| 236 | `ficG.I6hb` | func | `(i32 i32) -> ()` |
| 237 | `ficG.KNRj` | func | `(i32 i32) -> ()` |
| 238 | `ficG.spMM` | func | `(i32 i32) -> ()` |
| 239 | `ficG.DheG` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `ficG.LPQP` | func | `(i32) -> (i32)` |
| 241 | `ficG.n4pM` | func | `(i32) -> ()` |
| 242 | `ficG.RYDG` | func | `(i32 f64) -> ()` |
| 243 | `ficG.RFeX` | func | `(i32 i32) -> ()` |
| 244 | `ficG.FXR0` | func | `(i32 i32) -> ()` |
| 245 | `ficG.w9gG` | func | `(i32 i32 i32) -> ()` |
| 246 | `ficG.cjwx` | func | `(i32 i32) -> (i32)` |
| 247 | `ficG.dvfH` | func | `(i32 i32) -> ()` |
| 248 | `ficG.nVZB` | func | `(i32 i32) -> ()` |
| 249 | `ficG.zHH1` | func | `(i32 i32) -> ()` |
| 250 | `ficG.T5Pr` | func | `(i32 i32 i32) -> ()` |
| 251 | `ficG.ylhj` | func | `(i32 i32) -> ()` |
| 252 | `ficG.iGcU` | func | `(i32 i32) -> ()` |
| 253 | `ficG.SKig` | func | `(i32 i32) -> ()` |
| 254 | `ficG.zdBE` | func | `(i32 i32 i32) -> ()` |
| 255 | `ficG.ajoJ` | func | `(i32 i32) -> ()` |
| 256 | `ficG.MZPe` | func | `(i32 i32) -> ()` |
| 257 | `ficG.CaVi` | func | `(i32 i32 i32) -> ()` |
| 258 | `ficG.iL7H` | func | `(i32 i32) -> (i32)` |
| 259 | `ficG.zhia` | func | `(i32 i32) -> ()` |
| 260 | `ficG.zv7h` | func | `(i32 i32 i32) -> ()` |
| 261 | `ficG.KKi4` | func | `(i32 i32) -> ()` |
| 262 | `ficG.wLAj` | func | `(i32 f64) -> ()` |
| 263 | `ficG.m4eO` | func | `(i32 i32) -> ()` |
| 264 | `ficG.yyC1` | func | `(i32 f64) -> ()` |
| 265 | `ficG.qIz8` | func | `(i32 i32 i32) -> ()` |
| 266 | `ficG.hmpe` | func | `(i32 i32) -> ()` |
| 267 | `ficG.eNV2` | func | `(i32 i32 i32) -> ()` |
| 268 | `ficG.DuNW` | func | `(i32 i32) -> ()` |
| 269 | `ficG.gj6S` | func | `(i32 i32) -> ()` |
| 270 | `ficG.uxUP` | func | `(i32 i32) -> ()` |
| 271 | `ficG.AVHW` | func | `(i32 i32 i32) -> ()` |
| 272 | `ficG.YXHU` | func | `(i32 i32) -> ()` |
| 273 | `ficG.hVvx` | func | `(i32 i32) -> ()` |
| 274 | `ficG.DFKC` | func | `(i32 i32) -> ()` |
| 275 | `ficG.YFzw` | func | `(i32 i32) -> ()` |
| 276 | `ficG.RZ4L` | func | `(i32 f32) -> ()` |
| 277 | `ficG.xQaR` | func | `(i32 f32) -> ()` |
| 278 | `ficG.rq1C` | func | `(i32 i32) -> ()` |
| 279 | `ficG.EQ0I` | func | `(i32 i32) -> ()` |
| 280 | `ficG.WYwT` | func | `(i32 i32) -> ()` |
| 281 | `ficG.zgZo` | func | `(i32 i32) -> ()` |
| 282 | `ficG.EFxF` | func | `(i32 i32) -> ()` |
| 283 | `ficG.fIkP` | func | `(i32 i32) -> ()` |
| 284 | `ficG.qPiA` | func | `(i32 i32) -> ()` |
| 285 | `ficG.CTWi` | func | `(i32 i32) -> ()` |
| 286 | `ficG.i1Jf` | func | `(i32 i32) -> ()` |
| 287 | `ficG.WxJv` | func | `(i32 i32) -> ()` |
| 288 | `ficG.Xkt2` | func | `(i32 i32) -> ()` |
| 289 | `ficG.WKQU` | func | `(i32 i32) -> ()` |
| 290 | `ficG.N0g2` | func | `(i32 i32) -> ()` |
| 291 | `ficG.RXzU` | func | `(i32 i32) -> ()` |
| 292 | `ficG.bRiz` | func | `(i32 i32) -> ()` |
| 293 | `ficG.Tpkq` | func | `(i32 i32) -> ()` |
| 294 | `ficG.pQQi` | func | `(i32 i32) -> ()` |
| 295 | `ficG.ixym` | func | `(i32 i32) -> ()` |
| 296 | `ficG.e6rV` | func | `(i32 i32 i32) -> ()` |
| 297 | `ficG.jxQV` | func | `(i32 i32 i32) -> ()` |
| 298 | `ficG.EZt7` | func | `(i32 i32) -> ()` |
| 299 | `ficG.yEHQ` | func | `(i32 i32) -> ()` |
| 300 | `ficG.oXtF` | func | `(i32 i32) -> ()` |
| 301 | `ficG.jHf9` | func | `(i32 i32) -> ()` |
| 302 | `ficG.FhCs` | func | `(i32 i32) -> ()` |
| 303 | `ficG.ef0w` | func | `(i32 i32) -> ()` |
| 304 | `ficG.UiHh` | func | `(i32 i32) -> ()` |
| 305 | `ficG.e998` | func | `(i32 i32) -> ()` |
| 306 | `ficG.bITj` | func | `(i32 i32) -> ()` |
| 307 | `ficG.FdTn` | func | `(i32 i32) -> ()` |
| 308 | `ficG.IyTV` | func | `(i32 i32) -> ()` |
| 309 | `ficG.s8oj` | func | `(i32 i32) -> (i32)` |
| 310 | `ficG.cseH` | func | `(i32 i32) -> ()` |
| 311 | `ficG.eeca` | func | `(i32 i32 i32) -> ()` |
| 312 | `ficG.GGKE` | func | `(i32 i32) -> ()` |
| 313 | `ficG.xZXW` | func | `(i32 i32) -> ()` |
| 314 | `ficG.UjwX` | func | `(i32 i32) -> ()` |
| 315 | `ficG.ohYt` | func | `(i32 i32 i32) -> ()` |
| 316 | `ficG.czfg` | func | `(i32 i32) -> (i32)` |
| 317 | `ficG.dRLy` | func | `(i32 i32 i32) -> ()` |
| 318 | `ficG.msNd` | func | `(i32 i32 i32) -> ()` |
| 319 | `ficG.cA3E` | func | `(i32 i32) -> ()` |
| 320 | `ficG.I0QM` | func | `(i32 i32) -> ()` |
| 321 | `ficG.sXto` | func | `(i32 i32) -> ()` |
| 322 | `ficG.pPR1` | func | `(i32 i32) -> ()` |
| 323 | `ficG.S7Zj` | func | `(i32 i32) -> (i32)` |
| 324 | `ficG.mrJU` | func | `(i32) -> (i32)` |
| 325 | `ficG.cNCc` | func | `(i32) -> (i32)` |
| 326 | `ficG.qJ0K` | func | `(i32) -> (i32)` |
| 327 | `ficG.qTxV` | func | `(i32) -> (i32)` |
| 328 | `ficG.ZXLG` | func | `(i32) -> (i32)` |
| 329 | `ficG.ENEy` | func | `(i32) -> (i32)` |
| 330 | `ficG.d7yt` | func | `(i32) -> (i32)` |
| 331 | `ficG.pwhH` | func | `(i32) -> (i32)` |
| 332 | `ficG.jGxA` | func | `(i32) -> (i32)` |
| 333 | `ficG.dDqM` | func | `(i32) -> (i32)` |
| 334 | `ficG.OQXo` | func | `(i32) -> (i32)` |
| 335 | `ficG.EJ1J` | func | `(i32) -> (i32)` |
| 336 | `ficG.T13Y` | func | `(i32) -> (i32)` |
| 337 | `ficG.LSES` | func | `(i32) -> (i32)` |
| 338 | `ficG.yCgH` | func | `(i32) -> (f64)` |
| 339 | `ficG.sFe9` | func | `(i32) -> (f64)` |
| 340 | `ficG.TLWs` | func | `(i32) -> (i32)` |
| 341 | `ficG.Mw3H` | func | `(i32) -> (f64)` |
| 342 | `ficG.WWqR` | func | `(i32) -> (i32)` |
| 343 | `ficG.en8s` | func | `(i32) -> (i32)` |
| 344 | `ficG.AikK` | func | `(i32) -> (i32)` |
| 345 | `ficG.e4Ba` | func | `(i32) -> (i32)` |
| 346 | `ficG.ixYH` | func | `(i32) -> (i32)` |
| 347 | `ficG.HZo0` | func | `(i32) -> (i32)` |
| 348 | `ficG.FxU7` | func | `(i32) -> (i32)` |
| 349 | `ficG.gKS2` | func | `(i32) -> (i32)` |
| 350 | `ficG.JI2G` | func | `(i32) -> (i32)` |
| 351 | `ficG.rS9t` | func | `(i32) -> (i32)` |
| 352 | `ficG.y5QJ` | func | `(i32) -> (i32)` |
| 353 | `ficG.he5i` | func | `(i32) -> (i32)` |
| 354 | `ficG.WKL8` | func | `(i32) -> (i32)` |
| 355 | `ficG.LV4D` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `ficG.V1ng` | func | `() -> (i32)` |
| 357 | `ficG.qIzp` | func | `(i32 i32) -> ()` |
| 358 | `ficG.lGDo` | func | `(i32 i32 i32) -> ()` |
| 359 | `ficG.vTVI` | func | `(i32 i32 i32) -> ()` |
| 360 | `ficG.Gb7R` | func | `(i32 i32) -> (i32)` |
| 361 | `ficG.zhDW` | func | `(i32) -> (i32)` |
| 362 | `ficG.towf` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `ficG.lntB` | func | `(i32) -> ()` |
| 364 | `ficG.jK7U` | func | `(i32) -> (i32)` |
| 365 | `ficG.hyEL` | func | `(i32 i32) -> ()` |
| 366 | `ficG.i8Xv` | func | `(i32) -> (i32)` |
| 367 | `ficG.x96w` | func | `(i32) -> (i32)` |
| 368 | `ficG.hO6P` | func | `(i32) -> (i32)` |
| 369 | `ficG.K4fy` | func | `(i32) -> (i32)` |
| 370 | `ficG.QToy` | func | `(i32 i32) -> ()` |
| 371 | `ficG.jxLt` | func | `(i32 i32) -> ()` |
| 372 | `ficG.fqwj` | func | `(i32 i32) -> ()` |
| 373 | `ficG.QFMM` | func | `(i32 i32) -> ()` |
| 374 | `ficG.ss9Q` | func | `(i32 i32) -> ()` |
| 375 | `ficG.XHGx` | func | `(i32 i32) -> ()` |
| 376 | `ficG.kbUh` | func | `(i32 i32) -> ()` |
| 377 | `ficG.CjyY` | func | `(i32 i32 i32) -> ()` |
| 378 | `ficG.C3GC` | func | `(i32 i32) -> ()` |
| 379 | `ficG.WrmB` | func | `(i32 i32) -> (i32)` |
| 380 | `ficG.y5Gy` | func | `(i32) -> (i32)` |
| 381 | `ficG.Nuju` | func | `(i32) -> (i32)` |
| 382 | `ficG.vaDT` | func | `(i32 i32) -> ()` |
| 383 | `ficG.oSpH` | func | `(i32) -> (i32)` |
| 384 | `ficG.NuD7` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `ficG.qhPE` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `ficG.nCzg` | func | `(i32 i32) -> ()` |
| 387 | `ficG.yOLD` | func | `(i32) -> (i32)` |
| 388 | `ficG.QcQR` | func | `(i32) -> (i32)` |
| 389 | `ficG.okrs` | func | `(i32) -> (i32)` |
| 390 | `ficG.jSSe` | func | `(i32) -> (i32)` |
| 391 | `ficG.zquh` | func | `(i32) -> (i32)` |
| 392 | `ficG.QNxC` | func | `(i32) -> (i32)` |
| 393 | `ficG.jbHf` | func | `(i32 i32) -> ()` |
| 394 | `ficG.E5zN` | func | `(i32 i32) -> (i32)` |
| 395 | `ficG.ndC1` | func | `(i32 i32) -> (i32)` |
| 396 | `ficG.L2Jk` | func | `(i32 i32) -> (i32)` |
| 397 | `ficG.UM3r` | func | `(i32 i32) -> (i32)` |
| 398 | `ficG.znnG` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

190 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `leKJ` | func | 3701 | `() -> (i32 i32)` |
| `saeX` | func | 2485 | `(i32 f64) -> (i32)` |
| `cHVi` | func | 3886 | `() -> (i32)` |
| `YKKK` | func | 3033 | `(i32) -> (i32)` |
| `Mm2J` | func | 3739 | `(i32 i32 i32) -> ()` |
| `kIib` | func | 3414 | `(i32 f32 f32) -> ()` |
| `pcHd` | func | 2862 | `(i32 i32) -> (i32)` |
| `Xuv1` | func | 898 | `(i32 i32) -> (i32)` |
| `q9TD` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `i4Ab` | func | 1962 | `(i32 i32) -> ()` |
| `oPrJ` | func | 2861 | `(i32 i32) -> (i32)` |
| `EajA` | func | 1868 | `(i32 i32) -> (i32)` |
| `yw8H` | func | 3901 | `() -> (i32)` |
| `UusH` | func | 3670 | `(i32 i32) -> (i32 i32)` |
| `SYyu` | func | 3657 | `(i32 i32 i32) -> (i32 i32)` |
| `ap3n` | func | 3681 | `(i32) -> (i32 i32)` |
| `wOQz` | func | 3869 | `(i32) -> (i32)` |
| `oNWE` | func | 3598 | `() -> ()` |
| `D3Eh` | func | 1855 | `(i32 i32) -> (i32)` |
| `ZBJv` | func | 2643 | `(i32 i32) -> (i32)` |
| `cONK` | func | 3382 | `(i32) -> (i32)` |
| `nawK` | func | 3047 | `(i32 i32) -> ()` |
| `zZIW` | func | 3684 | `(i32) -> (i32 i32)` |
| `P2pQ` | func | 3683 | `(i32) -> (i32 i32)` |
| `brfh` | func | 2272 | `(i32 i32 i32 i32) -> (i32)` |
| `WEM6` | func | 3038 | `(i32) -> (i32)` |
| `jX9u` | func | 2418 | `(i32) -> (i32)` |
| `debp` | func | 2014 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Uenx` | func | 1826 | `(i32 i32 i32 i32) -> (i32)` |
| `jbOS` | func | 1115 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `KlUk` | func | 1881 | `(i32 i32 i32) -> (i32)` |
| `tAnU` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `rcue` | func | 1600 | `(i32 i32) -> (i32)` |
| `Nls9` | func | 3146 | `(i32) -> ()` |
| `djf3` | func | 3065 | `(i32) -> (i32)` |
| `mT5V` | func | 2253 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `AkFU` | func | 3896 | `(f64) -> (f64)` |
| `cnwk` | func | 3125 | `(i32) -> ()` |
| `Xgso` | func | 2916 | `(i32 i32 i32 i32) -> (i32)` |
| `jLfX` | func | 3621 | `(i32 i32) -> (i32)` |
| `lx6x` | func | 1906 | `(i32 i32 i32 i32) -> (i32)` |
| `gamv` | func | 734 | `(i32 i32 i32) -> (i32)` |
| `e7M1` | func | 2632 | `(i32 f64) -> (i32)` |
| `hFNa` | func | 3699 | `() -> (i32 i32)` |
| `WaCE` | func | 2169 | `(i32 i32) -> (i32)` |
| `dqwW` | func | 3680 | `(i32) -> (i32 i32)` |
| `CZUU` | func | 2526 | `(i32 i32) -> ()` |
| `vwOd` | func | 3822 | `(i32) -> ()` |
| `YIhQ` | func | 3669 | `(i32 i32) -> (i32 i32)` |
| `wz8O` | func | 1723 | `(i32 i32) -> (i32)` |
| `SrlP` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `ryKt` | func | 2141 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DMUE` | func | 949 | `(i32 i32 i32) -> (i32)` |
| `EHj9` | global | 2 | `` |
| `lukJ` | func | 1496 | `(i32 i32 i32 i32) -> (i32)` |
| `pP4i` | func | 3472 | `(i32) -> (f64)` |
| `Ae9X` | func | 2863 | `(i32 i32) -> (i32)` |
| `SbN9` | func | 2503 | `(i32 f64 f64 f64) -> (i32)` |
| `CuJW` | func | 2329 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ncvy` | func | 854 | `(i32 i32) -> (i32)` |
| `gxZJ` | func | 2048 | `(i32) -> ()` |
| `U0hK` | func | 1596 | `(i32) -> ()` |
| `ldzv` | func | 1726 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `psMI` | func | 2864 | `(i32 i32) -> (i32)` |
| `Aqox` | func | 3078 | `(i32 i32) -> ()` |
| `xOJn` | func | 1949 | `(i32 i32) -> (i32)` |
| `zEQ4` | func | 3825 | `(i32) -> ()` |
| `tD6v` | func | 823 | `(i32) -> (i32)` |
| `KroL` | func | 753 | `(i32 i32) -> (i32)` |
| `DZSl` | func | 3029 | `(i32) -> (f64)` |
| `GGmo` | func | 3067 | `(i32 i32) -> (i32)` |
| `USnR` | func | 2778 | `(i32 i32) -> ()` |
| `Xxbh` | func | 3900 | `() -> (i32)` |
| `qwbZ` | func | 1572 | `(i32) -> (i32)` |
| `poTc` | func | 3011 | `(i32 i32) -> ()` |
| `HTJV` | func | 2320 | `(i32 i32) -> (i32)` |
| `QbAE` | func | 1966 | `(i32 f64 f64 f64) -> (i32)` |
| `dCRA` | func | 3813 | `() -> ()` |
| `dT2R` | func | 3686 | `(i32) -> (i32 i32)` |
| `CiqE` | func | 1096 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `sJyG` | func | 3035 | `(i32) -> (i32)` |
| `JFFb` | func | 2776 | `(i32 i32 i32 i32 i32) -> ()` |
| `U5w4` | func | 1935 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wKId` | func | 2245 | `() -> (i32)` |
| `m0mk` | func | 3737 | `(i32 i32 i32) -> (i32)` |
| `TyUZ` | func | 3034 | `(i32) -> (i32)` |
| `nAmz` | func | 3800 | `(i32 i32 i32) -> ()` |
| `kFRC` | func | 1581 | `(i32) -> (i32)` |
| `N6YR` | func | 3673 | `(i32 i32) -> (i32 i32)` |
| `Ltik` | func | 2395 | `(i32) -> (i32)` |
| `K8kL` | func | 2153 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tElV` | func | 1767 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `LdKs` | func | 1872 | `(i32 f64) -> (f64)` |
| `WA91` | func | 1142 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `neyw` | func | 1642 | `(i32 i32 i32) -> (i32)` |
| `FEwQ` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `zleI` | func | 3023 | `() -> (i32)` |
| `uKz6` | func | 3066 | `(i32 i32) -> (i32)` |
| `aBfX` | func | 3728 | `(i32 i32 i32 i32) -> ()` |
| `P5lQ` | func | 3702 | `() -> (i32 i32)` |
| `ljkE` | func | 3054 | `(i32 i32) -> ()` |
| `gb8z` | func | 3077 | `(i32) -> (i32)` |
| `wNju` | func | 3870 | `(i32) -> ()` |
| `Op82` | func | 3259 | `(i32 i32) -> ()` |
| `PmTj` | func | 2098 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `j3FV` | func | 3629 | `(i32 i32 i32 i32) -> (i32)` |
| `zq0G` | func | 1554 | `(i32) -> (i32)` |
| `C1H0` | func | 2782 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `oldG` | func | 2306 | `(i32 i32) -> ()` |
| `FPtL` | func | 2926 | `(i32) -> (f64)` |
| `TiGG` | func | 2419 | `(i32 i32 i32 i32) -> ()` |
| `izbA` | func | 2806 | `(i32 i32) -> ()` |
| `npQF` | func | 3687 | `(i32) -> (i32 i32)` |
| `vTiq` | func | 3012 | `(i32) -> (i32)` |
| `fdAv` | func | 3766 | `() -> (i32)` |
| `UHQP` | func | 2233 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CBsm` | func | 1530 | `(i32 i32 i32) -> ()` |
| `RJGc` | func | 2246 | `(i32 f64) -> (f64)` |
| `dGUS` | func | 3031 | `(i32) -> (i32)` |
| `Ub4A` | func | 1819 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `g9n6` | func | 2299 | `(i32 i32 f64 f64 f64) -> ()` |
| `LQ8X` | func | 3811 | `(i32) -> ()` |
| `Abd9` | func | 3107 | `(i32 i32) -> ()` |
| `vpxh` | global | 1 | `` |
| `nIPG` | func | 929 | `(i32 i32 i32 i32) -> (i32)` |
| `PYTv` | func | 1777 | `() -> (i32)` |
| `bifi` | func | 2734 | `(i32 f64) -> (i32)` |
| `b3nf` | func | 2973 | `(i32) -> (i32)` |
| `N4j8` | func | 3672 | `(i32 i32) -> (i32 i32)` |
| `zPqY` | func | 2896 | `(i32 i32) -> (i32)` |
| `ImDV` | func | 3053 | `(i32) -> (i32)` |
| `g4GR` | func | 1067 | `(i32 i32) -> (i32)` |
| `qslx` | func | 3262 | `(i32 i32 i32) -> (i32)` |
| `Bp3t` | func | 3864 | `() -> (f64)` |
| `zn6N` | func | 3682 | `(i32) -> (i32 i32)` |
| `Nb0D` | func | 1495 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `h745` | func | 1627 | `(i32 i32) -> (i32)` |
| `YcLZ` | func | 3667 | `(i32 i32) -> (i32 i32)` |
| `Fab4` | func | 3030 | `(i32) -> (i32)` |
| `QKTK` | func | 2742 | `(i32) -> (i32)` |
| `fx4t` | func | 1095 | `(i32 i32) -> (i32)` |
| `rc0X` | func | 1704 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PmTc` | func | 3055 | `(i32) -> (i32)` |
| `mTIU` | func | 3398 | `(i32) -> (i32)` |
| `UcGj` | func | 3636 | `(i32 i32) -> ()` |
| `OwVD` | func | 3167 | `(i32 i32) -> ()` |
| `z8yU` | func | 3668 | `(i32 i32) -> (i32 i32)` |
| `JgoX` | func | 1835 | `(i32 i32) -> (i32)` |
| `lChC` | func | 2459 | `(i32 i32) -> ()` |
| `vRU9` | func | 2951 | `(i32) -> (i32)` |
| `s16x` | func | 3244 | `(i32 i32) -> ()` |
| `zk0r` | func | 3685 | `(i32) -> (i32 i32)` |
| `Clun` | func | 3450 | `(i32) -> (i32)` |
| `bJeL` | func | 1800 | `(i32 i32 i32 i32) -> ()` |
| `QkrB` | func | 2681 | `(i32 i32) -> (i32)` |
| `W1Ht` | func | 3408 | `(i32) -> (i32)` |
| `AXkj` | func | 2603 | `(i32) -> (i32)` |
| `Fses` | func | 3032 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `um7m` | func | 3420 | `(i32) -> ()` |
| `OFLP` | func | 3895 | `() -> (i32)` |
| `tBJZ` | func | 846 | `(i32 i32) -> (i32)` |
| `ndYR` | func | 3375 | `(i32) -> (i32)` |
| `YPZ1` | func | 2708 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `taIA` | func | 3052 | `(i32) -> (i32)` |
| `KGhv` | func | 2527 | `(i32 i32) -> (i32)` |
| `T0qh` | func | 1052 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qFXM` | func | 3036 | `(i32) -> (i32)` |
| `aTU8` | func | 857 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rePO` | func | 3049 | `(i32 i32 i32) -> (i32)` |
| `xMmB` | func | 2628 | `(i32 i32) -> ()` |
| `OKJg` | func | 3076 | `(i32) -> (i32)` |
| `HMZL` | func | 2337 | `(i32) -> ()` |
| `eZDr` | func | 3700 | `() -> (i32 i32)` |
| `bhwv` | func | 1696 | `(i32 f64 f64) -> (i32)` |
| `KT0w` | func | 3168 | `() -> (i32)` |
| `CyF8` | func | 1377 | `(i32 i32) -> ()` |
| `ZnfX` | func | 3048 | `(i32) -> ()` |
| `axPA` | func | 1695 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `qq2L` | func | 2952 | `(i32 i32 f64) -> ()` |
| `f3Ib` | func | 3075 | `(i32) -> (i32)` |
| `XN0V` | func | 1996 | `(i32 i32 i32 i32 i32) -> ()` |
| `ftdm` | func | 1869 | `(i32 i32) -> (i32)` |
| `pN6l` | func | 3671 | `(i32 i32) -> (i32 i32)` |
| `beIQ` | func | 935 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Dxnk` | func | 1553 | `(i32 i32 i32) -> (i32)` |
| `seyW` | func | 2552 | `(i32 i32 f64) -> ()` |
| `bbEk` | func | 3037 | `(i32) -> (i32)` |
| `X2wq` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `lvfn` | func | 2013 | `(i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 943 · max 943
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2735360, `i32` = i32.const 2736464

## Functions

- 3,511 bodies · 4,911,967 code bytes · avg 1.4 KB
- instruction scan: 3,511 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 189 |
| <= 64 bytes | 136 |
| <= 128 bytes | 307 |
| <= 256 bytes | 448 |
| <= 512 bytes | 817 |
| <= 1024 bytes | 717 |
| <= 2048 bytes | 494 |
| <= 4096 bytes | 216 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 200,973 | 90,975 | local.get×26763, i32.const×9962, i32.load×5735, local.set×4983, local.tee×4715 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,447 | 55,052 | local.get×15615, i32.const×6517, i32.add×3218, i32.load×3084, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 170 | 106,642 | 47,699 | local.get×14362, i32.const×5741, local.set×2605, local.tee×2216, i32.load×2208 |
| 3 | `(i32 i32 i32) -> ()` | 72 | 39,002 | 17,455 | local.get×4958, i32.const×2400, i32.load×1052, i32.add×829, local.set×799 |
| 4 | `(i32 i32) -> ()` | 105 | 35,108 | 15,235 | local.get×4513, i32.const×1648, local.set×822, i32.add×698, local.tee×663 |
| 5 | `(i32 i32) -> ()` | 95 | 30,394 | 14,684 | local.get×4304, i32.const×1639, local.set×908, i32.load×861, local.tee×827 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 82 | 30,042 | 14,388 | local.get×3895, i32.const×1894, local.set×740, br_if×659, i32.load×644 |
| 7 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,357 | 20,367 | local.get×5453, i32.const×2289, local.tee×1206, i32.add×1046, local.set×1032 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,585 | 10,699 | local.get×2592, i32.load×1260, i32.const×1135, local.tee×1069, end×800 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 12 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 142 | 26,905 | 10,015 | local.get×3726, i32.const×1154, i64.store×1082, i32.store×710, i64.const×582 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,744 | 12,385 | local.get×3698, i32.const×1558, local.set×971, i32.add×645, i32.load×637 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,396 | 9,186 | local.get×2577, i32.const×1156, local.set×452, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 29 | `(i32 i32 i32 i32) -> (i32)` | 177 | 47,098 | 21,320 | local.get×5932, i32.const×2499, local.set×1225, br_if×1103, i32.load×1065 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 84 | `(i32 i32) -> (i32)` | 75 | 24,912 | 10,122 | local.get×3027, i32.const×1314, i64.store×599, local.set×563, i32.load×460 |
| 227 | `(i32 i32) -> ()` | 10 | 39,257 | 18,976 | local.get×6711, i32.load×1846, i32.const×1437, end×1202, i32.add×1085 |
| 258 | `(i32) -> ()` | 17 | 24,245 | 11,363 | local.get×2836, i32.load×1546, i32.const×1245, local.tee×1045, end×887 |
| 851 | `(i32 i32 i32 i32) -> ()` | 73 | 34,020 | 15,938 | local.get×4724, i32.const×1980, i32.load×1143, i32.add×942, local.set×864 |
| 1917 | `(i32 i32) -> (i32)` | 180 | 65,181 | 23,092 | local.get×7967, i32.const×2772, i64.store×2618, i64.load×1551, i64.const×1280 |
| 2393 | `(i32 i32) -> ()` | 108 | 43,015 | 19,106 | local.get×5574, i32.const×1793, local.set×1007, local.tee×828, end×735 |
| 2885 | `(i32 i32) -> ()` | 403 | 150,646 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3446 | `(i32 i32 i32 i32) -> ()` | 135 | 27,508 | 12,510 | local.get×3739, i32.const×1398, local.tee×629, br_if×588, local.set×581 |
| 3447 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3471 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 656,566 |
| `i32.const` | 276,510 |
| `local.tee` | 119,407 |
| `local.set` | 115,494 |
| `i32.load` | 110,542 |
| `i32.add` | 104,980 |
| `end` | 95,488 |
| `br_if` | 77,821 |
| `i32.store` | 55,718 |
| `block` | 44,684 |
| `i64.store` | 40,856 |
| `i64.const` | 38,296 |
| `call` | 36,878 |
| `if` | 36,639 |
| `i64.load` | 30,088 |
| `i32.sub` | 29,126 |
| `br` | 27,689 |
| `i32.eqz` | 23,718 |
| `select` | 21,303 |
| `i32.and` | 20,410 |
| `i32.load8_u` | 20,106 |
| `i32.ne` | 19,254 |
| `i32.shl` | 19,229 |
| `i32.eq` | 16,886 |
| `i32.store8` | 16,142 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,511/3,511 (degraded: 0)
