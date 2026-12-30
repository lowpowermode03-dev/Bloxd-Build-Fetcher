# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `damc28.c01b215b` · analyzed 2026-12-30T17:35:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.696a093b4d9aacc6b524.wasm
> 5,608,811 bytes (5.3 MB) · sha256 `c9f418f4a2a04ea1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,609,609 → 5,608,811 bytes (-798)
- data bytes 1,005,572 → 1,004,774
- name-section module id `01b84e412de6d636.11602` → `51919dcaa1f62301.11602` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/184 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,244 / 291 |
| Exports / imports | 184 / 292 |
| Code bytes (function bodies) | 4,549,084 (4.3 MB) |
| Total local variables | 34,635 |
| Instructions (scanable bodies) | 2,128,513 |
| Data segments / bytes | 4,620 / 1,004,774 |
| Element segments / entries | 1 / 813 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `51919dcaa1f62301.11602` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,612 | 188 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,306 | 3244 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,473 | 184 |
| 9 | element | 1,633 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,555,051 | 3244 |
| 11 | data | 1,042,122 | 4620 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `czsK.UNDh` | memory | `[128..14648]` |
| 0 | `czsK.Ddpk` | func | `(i32) -> (f64)` |
| 1 | `czsK.ENti` | func | `(i32 i32) -> (i32)` |
| 2 | `czsK.u8B5` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `czsK.lAOf` | func | `(i32) -> ()` |
| 4 | `czsK.M5sb` | func | `(i32) -> (i32)` |
| 5 | `czsK.Erdw` | func | `(i32 i32 i32) -> ()` |
| 6 | `czsK.slbl` | func | `(i32) -> (i32)` |
| 7 | `czsK.NncA` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `czsK.yYhK` | func | `(i32) -> (i32)` |
| 9 | `czsK.o15q` | func | `(i32 i32) -> ()` |
| 10 | `czsK.TJWI` | func | `(i32 i32) -> ()` |
| 11 | `czsK.dywT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `czsK.cESG` | func | `(i32 i32) -> (i32)` |
| 13 | `czsK.CoJQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `czsK.AEec` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `czsK.jIhU` | func | `(i32) -> (i32)` |
| 16 | `czsK.PqtD` | func | `(i32 i32) -> (i32)` |
| 17 | `czsK.qdnS` | func | `(i32 i32) -> (i32)` |
| 18 | `czsK.zYVg` | func | `(i32 i32) -> ()` |
| 19 | `czsK.RUqp` | func | `(i32) -> (i32)` |
| 20 | `czsK.I99w` | func | `(i32) -> (i32)` |
| 21 | `czsK.dKHZ` | func | `(i32) -> (i32)` |
| 22 | `czsK.Knza` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `czsK.yHVp` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `czsK.NPty` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `czsK.zkiV` | func | `(i32) -> ()` |
| 26 | `czsK.Rwt9` | func | `(i32 i32) -> ()` |
| 27 | `czsK.pzE6` | func | `(i32 i32) -> ()` |
| 28 | `czsK.kYC3` | func | `(i32 i32) -> (i32)` |
| 29 | `czsK.hiSS` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `czsK.fgfk` | func | `(i32) -> (i32)` |
| 31 | `czsK.BYrY` | func | `() -> (f64)` |
| 32 | `czsK.tn7d` | func | `(i32 i32) -> ()` |
| 33 | `czsK.iPu7` | func | `(i32) -> (i32)` |
| 34 | `czsK.smgn` | func | `(i32) -> (i32)` |
| 35 | `czsK.a88d` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `czsK.WST3` | func | `(i32) -> (i32)` |
| 37 | `czsK.J2ow` | func | `(i32) -> (i32)` |
| 38 | `czsK.WQz2` | func | `(i32) -> (i32)` |
| 39 | `czsK.YLVT` | func | `(i32 i32) -> (i32)` |
| 40 | `czsK.ny3u` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `czsK.sBHQ` | func | `(i32) -> (i32)` |
| 42 | `czsK.JSul` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `czsK.HgBS` | func | `(i32) -> (i32)` |
| 44 | `czsK.HPrI` | func | `(i32 i32) -> ()` |
| 45 | `czsK.d0d8` | func | `(i32 i32) -> (i32)` |
| 46 | `czsK.gEfa` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `czsK.HmBF` | func | `(i32) -> (i32)` |
| 48 | `czsK.VTgQ` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `czsK.c8fx` | func | `(i32) -> ()` |
| 50 | `czsK.XTH5` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `czsK.gZPA` | func | `() -> (i32)` |
| 52 | `czsK.viko` | func | `(i32 i32 i32) -> ()` |
| 53 | `czsK.mebS` | func | `(i32 i32) -> ()` |
| 54 | `czsK.ihqt` | func | `(i32 i32) -> ()` |
| 55 | `czsK.J0iC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `czsK.LYvA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `czsK.QIxg` | func | `(i32 f32 f32) -> ()` |
| 58 | `czsK.iAOf` | func | `(i32 f32 f32) -> ()` |
| 59 | `czsK.zdvZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `czsK.fjZP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `czsK.thqY` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `czsK.mTH4` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `czsK.srAs` | func | `(i32 i32 i32) -> ()` |
| 64 | `czsK.UGCm` | func | `(i32 i32 i32) -> ()` |
| 65 | `czsK.Jipd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `czsK.eUyU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `czsK.qxPg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `czsK.V23o` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `czsK.x8Li` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `czsK.hozS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `czsK.vBm2` | func | `(i32) -> (i32)` |
| 72 | `czsK.Onbj` | func | `(i32) -> ()` |
| 73 | `czsK.s4xg` | func | `(i32) -> (i32)` |
| 74 | `czsK.JlBN` | func | `(i32 i32) -> (i32)` |
| 75 | `czsK.HAde` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `czsK.wAYs` | func | `(i32 i32 i32) -> ()` |
| 77 | `czsK.EhS4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `czsK.xma1` | func | `() -> (f64)` |
| 79 | `czsK.miJ1` | func | `() -> (f64)` |
| 80 | `czsK.YcVt` | func | `(i32 i32) -> ()` |
| 81 | `czsK.Xhir` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `czsK.Xjqx` | func | `(i32 i32 i32) -> ()` |
| 83 | `czsK.WsPT` | func | `(i32 i32 i32) -> ()` |
| 84 | `czsK.Q5GB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `czsK.bUNj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `czsK.gghm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `czsK.nSvC` | func | `(i32 i32) -> ()` |
| 88 | `czsK.uSF7` | func | `(i32 i32) -> ()` |
| 89 | `czsK.Rh9P` | func | `(i32 i32 i32) -> ()` |
| 90 | `czsK.GY6M` | func | `(i32 i32 i32) -> ()` |
| 91 | `czsK.Cf3R` | func | `(i32) -> (i32)` |
| 92 | `czsK.dQLc` | func | `(i32 i32) -> ()` |
| 93 | `czsK.Apz3` | func | `(i32 i32) -> ()` |
| 94 | `czsK.V7te` | func | `(i32 i32 i32) -> ()` |
| 95 | `czsK.HR66` | func | `(i32 i32 i32) -> ()` |
| 96 | `czsK.C228` | func | `(i32) -> (i32)` |
| 97 | `czsK.e3qg` | func | `(i32) -> (i32)` |
| 98 | `czsK.iAeA` | func | `(i32 i32) -> (i32)` |
| 99 | `czsK.Ku8h` | func | `(i32 i32) -> (i32)` |
| 100 | `czsK.G9sW` | func | `(i32 i32) -> ()` |
| 101 | `czsK.XaFi` | func | `(i32 i32) -> ()` |
| 102 | `czsK.JjDw` | func | `(i32 i32 i32) -> ()` |
| 103 | `czsK.Oz00` | func | `(i32 i32 i32) -> ()` |
| 104 | `czsK.xl3D` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `czsK.oJmc` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `czsK.v9pH` | func | `(i32 i32 f32) -> ()` |
| 107 | `czsK.hXee` | func | `(i32 i32 f32) -> ()` |
| 108 | `czsK.Eztw` | func | `(i32 i32 i32) -> ()` |
| 109 | `czsK.eF2g` | func | `(i32 i32 i32) -> ()` |
| 110 | `czsK.Bncu` | func | `(i32 i32 i32) -> ()` |
| 111 | `czsK.Gn6H` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `czsK.PgyJ` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `czsK.OPKB` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `czsK.OHzt` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `czsK.VOhq` | func | `(i32 i32) -> ()` |
| 116 | `czsK.cpc8` | func | `(i32 i32) -> ()` |
| 117 | `czsK.sOpb` | func | `(i32 i32) -> ()` |
| 118 | `czsK.E5Ee` | func | `(i32 i32) -> ()` |
| 119 | `czsK.w60F` | func | `(i32) -> (i32)` |
| 120 | `czsK.hzEu` | func | `(i32) -> (i32)` |
| 121 | `czsK.hrr5` | func | `(i32) -> (i32)` |
| 122 | `czsK.ACVx` | func | `(i32) -> (i32)` |
| 123 | `czsK.T0th` | func | `(i32 i32) -> ()` |
| 124 | `czsK.fqBW` | func | `(i32 i32) -> ()` |
| 125 | `czsK.g1sz` | func | `(i32 i32) -> ()` |
| 126 | `czsK.xx6S` | func | `(i32 i32) -> ()` |
| 127 | `czsK.Agda` | func | `(i32 i32) -> (i32)` |
| 128 | `czsK.mxmk` | func | `(i32 i32) -> (i32)` |
| 129 | `czsK.McrO` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `czsK.IDDu` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `czsK.bIqU` | func | `(i32) -> (i32)` |
| 132 | `czsK.zzzD` | func | `(i32) -> (i32)` |
| 133 | `czsK.UmVB` | func | `(i32 i32) -> ()` |
| 134 | `czsK.EyUM` | func | `(i32 i32) -> ()` |
| 135 | `czsK.zlTz` | func | `(i32) -> (i32)` |
| 136 | `czsK.ca4c` | func | `(i32 i32) -> ()` |
| 137 | `czsK.wY26` | func | `(i32 i32) -> ()` |
| 138 | `czsK.j1wt` | func | `(i32 i32 i32) -> ()` |
| 139 | `czsK.jdeL` | func | `(i32 i32 i32) -> ()` |
| 140 | `czsK.KKgS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `czsK.sT1E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `czsK.mQg3` | func | `(i32 i32) -> ()` |
| 143 | `czsK.zqZa` | func | `(i32 i32 i32) -> ()` |
| 144 | `czsK.iO7o` | func | `(i32 i32 i32) -> ()` |
| 145 | `czsK.yqMa` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `czsK.rl96` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `czsK.jVtV` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `czsK.Lylc` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `czsK.ZXLU` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `czsK.Bayb` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `czsK.lXgM` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `czsK.ewsz` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `czsK.ustt` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `czsK.b5ve` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `czsK.gkUi` | func | `(i32) -> (i32)` |
| 156 | `czsK.b4Dc` | func | `(i32) -> (i32)` |
| 157 | `czsK.JHaO` | func | `(i32) -> (i32)` |
| 158 | `czsK.F9lh` | func | `(i32) -> (i32)` |
| 159 | `czsK.innW` | func | `() -> (i32)` |
| 160 | `czsK.UjWN` | func | `() -> (i32)` |
| 161 | `czsK.FHxf` | func | `() -> (i32)` |
| 162 | `czsK.xQJA` | func | `() -> (i32)` |
| 163 | `czsK.If8r` | func | `(i32 i32) -> (i32)` |
| 164 | `czsK.M1Jn` | func | `(i32) -> ()` |
| 165 | `czsK.yOes` | func | `(i32 i32) -> (i32)` |
| 166 | `czsK.R5Wr` | func | `(i32) -> (i32)` |
| 167 | `czsK.I4TE` | func | `(i32) -> (i32)` |
| 168 | `czsK.Deif` | func | `(i32 i32) -> ()` |
| 169 | `czsK.jTPp` | func | `(i32) -> (i32)` |
| 170 | `czsK.QRTR` | func | `(i32 i32) -> ()` |
| 171 | `czsK.QyF2` | func | `(i32) -> (i32)` |
| 172 | `czsK.SjAX` | func | `(i32) -> (i32)` |
| 173 | `czsK.eE2O` | func | `(i32) -> ()` |
| 174 | `czsK.ufvc` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `czsK.PKaD` | func | `(i32) -> (i32)` |
| 176 | `czsK.a3Xq` | func | `(i32) -> (i32)` |
| 177 | `czsK.tuJn` | func | `(i32 i32) -> (i32)` |
| 178 | `czsK.rU0s` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `czsK.onKB` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `czsK.WF8C` | func | `(i32) -> (i32)` |
| 181 | `czsK.YZHv` | func | `(i32) -> (i32)` |
| 182 | `czsK.d4BP` | func | `(i32) -> (i32)` |
| 183 | `czsK.wszQ` | func | `(i32) -> ()` |
| 184 | `czsK.iD1o` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `czsK.FZ6Q` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `czsK.Eg1A` | func | `(i32 i32) -> ()` |
| 187 | `czsK.nJMm` | func | `(i32 i32 i32) -> ()` |
| 188 | `czsK.OUXr` | func | `(i32 i32) -> ()` |
| 189 | `czsK.xbiZ` | func | `(i32 i32 i32) -> ()` |
| 190 | `czsK.f305` | func | `(i32 i32) -> ()` |
| 191 | `czsK.KYR0` | func | `(i32 i32) -> ()` |
| 192 | `czsK.LbY8` | func | `(i32 i32) -> ()` |
| 193 | `czsK.pd7H` | func | `(i32 i32) -> ()` |
| 194 | `czsK.rINO` | func | `(i32) -> (i32)` |
| 195 | `czsK.Usjt` | func | `(i32 i32) -> (i32)` |
| 196 | `czsK.U2JK` | func | `(i32) -> ()` |
| 197 | `czsK.Dm34` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `czsK.qMdF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `czsK.iUeh` | func | `(i32 i32) -> ()` |
| 200 | `czsK.gaTN` | func | `(i32 i32) -> ()` |
| 201 | `czsK.Snst` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `czsK.ntjq` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `czsK.mFyk` | func | `(i32 f32) -> ()` |
| 204 | `czsK.Ie9W` | func | `(i32 f32) -> ()` |
| 205 | `czsK.nBNr` | func | `(i32 i32) -> ()` |
| 206 | `czsK.rJAC` | func | `(i32 i32) -> ()` |
| 207 | `czsK.WGxn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `czsK.Y2EX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `czsK.UDgO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `czsK.DPhx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `czsK.HEOz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `czsK.tvRg` | func | `(i32) -> (i32)` |
| 213 | `czsK.YTzZ` | func | `(i32) -> (i32)` |
| 214 | `czsK.i6wg` | func | `(i32 i32 i32) -> ()` |
| 215 | `czsK.Fuaa` | func | `(i32 i32 i32) -> ()` |
| 216 | `czsK.tYGI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `czsK.gT8b` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `czsK.u5tO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `czsK.Zyt5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `czsK.KRhD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `czsK.I2Yf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `czsK.q2j5` | func | `(i32) -> (i32)` |
| 223 | `czsK.wqwZ` | func | `(i32) -> (i32)` |
| 224 | `czsK.ijIi` | func | `(i32 i32) -> ()` |
| 225 | `czsK.LzRp` | func | `(i32 i32) -> ()` |
| 226 | `czsK.uIWl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `czsK.xONy` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `czsK.vXpC` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `czsK.LexG` | func | `(i32) -> (i32)` |
| 230 | `czsK.l00e` | func | `(i32) -> (i32)` |
| 231 | `czsK.ptIw` | func | `(i32 i32) -> ()` |
| 232 | `czsK.XYMx` | func | `(i32 i32) -> ()` |
| 233 | `czsK.EujW` | func | `(i32 i32 i32) -> ()` |
| 234 | `czsK.cTl7` | func | `(i32 i32 i32) -> ()` |
| 235 | `czsK.Z3Zp` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `czsK.hRUT` | func | `(i32) -> (i32)` |
| 237 | `czsK.uq5O` | func | `(i32) -> (i32)` |
| 238 | `czsK.f1Te` | func | `(i32 i32) -> ()` |
| 239 | `czsK.pHP9` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `czsK.gF01` | func | `(i32 i32) -> ()` |
| 241 | `czsK.dczP` | func | `(i32 i32) -> ()` |
| 242 | `czsK.Fc2m` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `czsK.fqq0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `czsK.jasE` | func | `(i32 i32 i32) -> ()` |
| 245 | `czsK.xxki` | func | `(i32 i32 i32) -> ()` |
| 246 | `czsK.hwoF` | func | `(i32 i32) -> ()` |
| 247 | `czsK.DTf9` | func | `(i32 i32) -> ()` |
| 248 | `czsK.oj36` | func | `(i32 i32) -> ()` |
| 249 | `czsK.iX7v` | func | `(i32 i32) -> ()` |
| 250 | `czsK.QhTU` | func | `(i32 i32) -> ()` |
| 251 | `czsK.GCIj` | func | `(i32 i32) -> ()` |
| 252 | `czsK.bUjL` | func | `(i32 f32 f32) -> ()` |
| 253 | `czsK.RTwC` | func | `(i32 f32 f32) -> ()` |
| 254 | `czsK.cFYP` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `czsK.U1HM` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `czsK.o9th` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `czsK.iBhi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `czsK.X2nW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `czsK.rdPK` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `czsK.BLue` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `czsK.xNQI` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `czsK.gc0B` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `czsK.PjBS` | func | `(i32 i32) -> ()` |
| 264 | `czsK.Di1R` | func | `(i32 i32) -> ()` |
| 265 | `czsK.RBbv` | func | `(i32 i32) -> ()` |
| 266 | `czsK.uUgZ` | func | `(i32 i32) -> ()` |
| 267 | `czsK.JWNz` | func | `(i32 i32) -> ()` |
| 268 | `czsK.YVVX` | func | `(i32 i32) -> ()` |
| 269 | `czsK.OrIL` | func | `(i32 i32) -> ()` |
| 270 | `czsK.As3E` | func | `(i32 i32) -> ()` |
| 271 | `czsK.tq2I` | func | `(i32) -> (i32)` |
| 272 | `czsK.nr2a` | func | `(i32) -> (i32)` |
| 273 | `czsK.yHWH` | func | `(i32) -> (i32)` |
| 274 | `czsK.YiMR` | func | `(i32) -> (i32)` |
| 275 | `czsK.gJv1` | func | `(i32) -> ()` |
| 276 | `czsK.ycTZ` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `czsK.CZ7d` | func | `(i32) -> ()` |
| 278 | `czsK.Ec5f` | func | `(i32 i32) -> ()` |
| 279 | `czsK.v9cO` | func | `(i32) -> ()` |
| 280 | `czsK.EDih` | func | `(i32 i32) -> ()` |
| 281 | `czsK.qMxp` | func | `(i32) -> (i32)` |
| 282 | `czsK.mfki` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `czsK.eZcY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `czsK.Gjlo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `czsK.qSgG` | func | `(i32 i32) -> (i32)` |
| 286 | `czsK.O6HX` | func | `(i32 i32) -> (i32)` |
| 287 | `czsK.iXyk` | func | `(i32 i32) -> (i32)` |
| 288 | `czsK.Z14c` | func | `(f64) -> (i32)` |
| 289 | `czsK.zRQq` | func | `(i32 i32) -> (i32)` |
| 290 | `czsK.qEVg` | func | `(i32 i32) -> (i32)` |

## Exports

184 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `uMiX` | func | 2192 | `(i32 i32) -> ()` |
| `c2L8` | func | 3326 | `(i32) -> (i32 i32)` |
| `Pv54` | func | 2415 | `(i32 i32) -> (i32)` |
| `Iwbg` | func | 2735 | `(i32) -> (i32)` |
| `wtbt` | func | 2754 | `(i32) -> (i32)` |
| `DsaM` | func | 2383 | `(i32 i32) -> (i32)` |
| `ocTH` | func | 3433 | `(i32 i32 i32) -> ()` |
| `yuDv` | func | 3443 | `() -> ()` |
| `hwzP` | global | 1 | `` |
| `Yx43` | func | 2579 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `AjRe` | func | 2736 | `(i32) -> (i32)` |
| `W4B1` | func | 926 | `(i32 i32) -> (i32)` |
| `ozhS` | func | 2049 | `(i32 i32) -> ()` |
| `pkxO` | func | 2070 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `BXnV` | func | 1560 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `tnuS` | func | 1975 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vnz1` | func | 3061 | `(i32) -> (i32)` |
| `rxU6` | func | 3451 | `(i32) -> ()` |
| `mueA` | func | 1732 | `(i32 f64 f64 f64) -> (i32)` |
| `Yh2L` | func | 2742 | `(i32) -> (i32)` |
| `B0rg` | func | 2618 | `(i32 i32) -> (i32)` |
| `Zyp4` | func | 1988 | `(i32 f64) -> (f64)` |
| `Q2d2` | func | 2258 | `(i32 i32) -> ()` |
| `xwsO` | func | 2931 | `(i32 i32) -> ()` |
| `m3KU` | func | 1662 | `(i32 i32 i32) -> (i32)` |
| `cuJH` | func | 3442 | `(i32) -> ()` |
| `Cjtf` | func | 3254 | `() -> ()` |
| `UUSJ` | func | 1604 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uOYU` | func | 2151 | `(i32) -> (i32)` |
| `OuY0` | func | 2806 | `(i32 i32) -> ()` |
| `I9iV` | func | 3525 | `() -> (i32)` |
| `J3Zm` | func | 757 | `(i32 i32) -> (i32)` |
| `zi5g` | func | 2640 | `(i32) -> (f64)` |
| `aD5u` | func | 2285 | `(i32 i32 f64) -> ()` |
| `d0FL` | func | 2558 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `rIOD` | func | 3123 | `(i32) -> (i32)` |
| `Woar` | func | 3054 | `(i32) -> (i32)` |
| `v7vp` | func | 1987 | `() -> (i32)` |
| `qjEK` | func | 2061 | `(i32 i32) -> (i32)` |
| `Y7hx` | func | 1196 | `(i32 i32) -> ()` |
| `wwSC` | func | 1716 | `(i32 i32) -> (i32)` |
| `dcj9` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vcvb` | func | 2372 | `(i32 f64) -> (i32)` |
| `TO6D` | func | 950 | `(i32 i32) -> (i32)` |
| `Vcyh` | func | 2841 | `(i32) -> ()` |
| `qoZ6` | func | 3307 | `(i32 i32 i32) -> (i32 i32)` |
| `Kyxe` | func | 1919 | `(i32 i32) -> (i32)` |
| `JD86` | func | 1904 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `R8aj` | func | 1608 | `(i32 i32 i32 i32) -> (i32)` |
| `e0Ex` | func | 1618 | `(i32 i32) -> (i32)` |
| `VwD7` | func | 951 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YMaW` | func | 3375 | `(i32 i32 i32) -> ()` |
| `H1Id` | func | 2716 | `(i32) -> (i32)` |
| `Xh1Q` | func | 1994 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `CCRb` | func | 1652 | `(i32 f64) -> (f64)` |
| `kdps` | func | 2775 | `(i32) -> (i32)` |
| `q2Ew` | func | 1762 | `(i32 i32 i32 i32 i32) -> ()` |
| `o13Q` | func | 2737 | `(i32) -> (i32)` |
| `CxOK` | func | 1386 | `(i32) -> (i32)` |
| `yGhC` | func | 2505 | `(i32 i32) -> ()` |
| `vJmU` | func | 2220 | `(i32 f64) -> (i32)` |
| `Jbz3` | func | 2765 | `(i32 i32) -> (i32)` |
| `njJy` | func | 2753 | `(i32 i32) -> ()` |
| `ObCz` | func | 3341 | `() -> (i32 i32)` |
| `eM2U` | func | 2152 | `(i32 i32 i32 i32) -> ()` |
| `Ns7N` | func | 3276 | `(i32 i32) -> (i32)` |
| `OtOi` | func | 1649 | `(i32 i32) -> (i32)` |
| `pCCd` | func | 722 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YHxE` | func | 2748 | `(i32 i32) -> ()` |
| `OpQ1` | func | 2776 | `(i32 i32) -> ()` |
| `EbTU` | func | 1404 | `(i32 i32) -> (i32)` |
| `Mo6m` | func | 2751 | `(i32) -> (i32)` |
| `OWDq` | func | 1195 | `(i32 i32) -> (i32)` |
| `y20s` | func | 1446 | `(i32 i32 i32) -> (i32)` |
| `K66W` | func | 2587 | `(i32 i32) -> (i32)` |
| `VCJi` | global | 2 | `` |
| `hAyH` | func | 3500 | `(i32) -> ()` |
| `rtvO` | func | 1310 | `(i32 i32 i32 i32) -> (i32)` |
| `HHxF` | func | 746 | `(i32) -> (i32)` |
| `S4I8` | func | 2750 | `(i32 i32 i32) -> (i32)` |
| `qTye` | func | 2237 | `(i32 f64 f64 f64) -> (i32)` |
| `RbKk` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `C2Tv` | func | 603 | `(i32 i32 i32) -> (i32)` |
| `m37t` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `eVDY` | func | 785 | `(i32 i32 i32 i32) -> (i32)` |
| `Aj12` | func | 3316 | `(i32 i32) -> (i32 i32)` |
| `xtPr` | func | 3315 | `(i32 i32) -> (i32 i32)` |
| `vLmX` | func | 2466 | `(i32 f64) -> (i32)` |
| `I31J` | func | 1705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ePPI` | func | 3323 | `(i32) -> (i32 i32)` |
| `rYU9` | func | 2733 | `(i32) -> (f64)` |
| `WPGl` | func | 2129 | `(i32) -> (i32)` |
| `wayh` | func | 3075 | `(i32) -> (i32)` |
| `KhRu` | func | 621 | `(i32 i32) -> (i32)` |
| `oTGf` | func | 2344 | `(i32) -> (i32)` |
| `VcSF` | func | 3319 | `(i32 i32) -> (i32 i32)` |
| `IEwA` | func | 1342 | `(i32 i32 i32) -> ()` |
| `zA4C` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RIDX` | func | 807 | `(i32 i32 i32) -> (i32)` |
| `P4jt` | func | 1399 | `(i32) -> ()` |
| `D2lx` | func | 1779 | `(i32 i32 i32 i32) -> (i32)` |
| `EU3p` | func | 1812 | `(i32) -> ()` |
| `YKgU` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `g2NI` | func | 3317 | `(i32 i32) -> (i32 i32)` |
| `Me0g` | func | 1636 | `(i32 i32) -> (i32)` |
| `ud6t` | func | 3282 | `(i32 i32 i32 i32) -> (i32)` |
| `sfs3` | func | 908 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wAsP` | func | 2739 | `(i32) -> (i32)` |
| `kuFz` | func | 3494 | `() -> (f64)` |
| `TlSN` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `G5CV` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `hbW4` | func | 2774 | `(i32) -> (i32)` |
| `ZTGu` | func | 3365 | `(i32 i32 i32 i32) -> ()` |
| `xv9X` | func | 3314 | `(i32 i32) -> (i32 i32)` |
| `pXqN` | func | 3376 | `(i32 i32) -> ()` |
| `Wu9x` | func | 2585 | `(i32 i32) -> (i32)` |
| `Uzdd` | func | 3085 | `(i32) -> (i32)` |
| `nFsY` | func | 3402 | `() -> (i32)` |
| `qwXK` | func | 3340 | `() -> (i32 i32)` |
| `u6ty` | func | 3453 | `(i32) -> ()` |
| `ymQI` | func | 2584 | `(i32 i32) -> (i32)` |
| `MgRQ` | func | 2773 | `(i32) -> (i32)` |
| `aDHz` | func | 2738 | `(i32) -> (i32)` |
| `NvcZ` | func | 993 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IMRK` | func | 1378 | `(i32) -> (i32)` |
| `gr8y` | func | 2749 | `(i32) -> ()` |
| `QAcZ` | func | 2015 | `(i32 i32 i32 i32) -> (i32)` |
| `fSKf` | func | 2440 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EtB3` | func | 2715 | `(i32 i32) -> ()` |
| `Kvbq` | func | 2734 | `(i32) -> (i32)` |
| `Zc8L` | func | 968 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `EV0I` | func | 1431 | `(i32 i32) -> (i32)` |
| `RfBw` | func | 2861 | `() -> (i32)` |
| `ZW12` | func | 2682 | `(i32) -> (i32)` |
| `Sb0h` | func | 710 | `(i32 i32) -> (i32)` |
| `HMvM` | func | 2728 | `() -> (i32)` |
| `iz6f` | func | 1855 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `bwHt` | func | 3096 | `(i32) -> ()` |
| `ucLR` | func | 419 | `(i32 f64 i32) -> (i32)` |
| `sBy7` | func | 1309 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `F4ct` | func | 3308 | `(i32 i32 i32) -> (i32 i32)` |
| `yieW` | func | 2076 | `(i32) -> ()` |
| `NEcw` | func | 2662 | `(i32) -> (i32)` |
| `ikgK` | func | 3512 | `() -> (i32)` |
| `yTbx` | func | 2740 | `(i32) -> (i32)` |
| `SEWy` | func | 1520 | `(i32 i32) -> (i32)` |
| `x9uW` | func | 2041 | `(i32 i32 f64 f64 f64) -> ()` |
| `pRlT` | func | 3313 | `(i32 i32) -> (i32 i32)` |
| `TlRf` | func | 3510 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `o1se` | func | 3329 | `(i32) -> (i32 i32)` |
| `VR0m` | func | 2763 | `(i32) -> (i32)` |
| `s2im` | func | 1728 | `(i32 i32) -> ()` |
| `xy8Y` | func | 2633 | `(i32 i32 i32 i32) -> (i32)` |
| `bmye` | func | 1563 | `() -> (i32)` |
| `rHvq` | func | 3339 | `() -> (i32 i32)` |
| `RtNA` | func | 2945 | `(i32 i32 i32) -> (i32)` |
| `frGj` | func | 3288 | `(i32 i32) -> ()` |
| `BwtK` | func | 1648 | `(i32 i32) -> (i32)` |
| `x3vz` | func | 2366 | `(i32 i32) -> ()` |
| `Xule` | func | 3524 | `() -> (i32)` |
| `VGPW` | func | 2502 | `(i32 i32 i32 i32 i32) -> ()` |
| `bSVf` | func | 3143 | `(i32) -> (f64)` |
| `GlyP` | func | 2764 | `(i32 i32) -> (i32)` |
| `niul` | func | 3328 | `(i32) -> (i32 i32)` |
| `oCXD` | func | 2741 | `(i32) -> (i32)` |
| `rtAM` | func | 1363 | `(i32) -> (i32)` |
| `ssXb` | func | 3325 | `(i32) -> (i32 i32)` |
| `etZX` | func | 2259 | `(i32 i32) -> (i32)` |
| `IRIS` | func | 1686 | `(i32 i32 i32 i32) -> (i32)` |
| `pe1f` | func | 1898 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `R330` | func | 2943 | `(i32 i32) -> ()` |
| `n2Oo` | func | 3324 | `(i32) -> (i32 i32)` |
| `nTgZ` | func | 2752 | `(i32) -> (i32)` |
| `wsdz` | func | 3499 | `(i32) -> (i32)` |
| `c62p` | func | 3318 | `(i32 i32) -> (i32 i32)` |
| `LUlx` | func | 3327 | `(i32) -> (i32 i32)` |
| `T1VU` | func | 2533 | `(i32 i32) -> ()` |
| `ASJK` | func | 745 | `(f64) -> (f64)` |
| `ylsM` | func | 2663 | `(i32 i32 f64) -> ()` |
| `ctFU` | func | 2822 | `(i32) -> ()` |
| `WX0e` | func | 3326 | `(i32) -> (i32 i32)` |
| `Bmzk` | func | 2860 | `(i32 i32) -> ()` |
| `eeOj` | func | 2586 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 814 · max 814
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245176, `i32` = i32.const 2245876

## Functions

- 3,244 bodies · 4,549,084 code bytes · avg 1.4 KB
- instruction scan: 3,244 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 117 |
| <= 128 bytes | 271 |
| <= 256 bytes | 411 |
| <= 512 bytes | 782 |
| <= 1024 bytes | 655 |
| <= 2048 bytes | 456 |
| <= 4096 bytes | 203 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 20,759 | 9,870 | local.get×2830, i32.const×1204, local.set×570, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 95 | 19,795 | 8,768 | local.get×2355, i32.const×1524, local.set×490, end×405, call×328 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 75 | 31,700 | 14,456 | local.get×3909, i32.const×1763, local.set×788, i32.load×745, end×675 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 236 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1770 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2231 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2681 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3187 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3188 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3212 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 606,552 |
| `i32.const` | 254,878 |
| `local.tee` | 110,238 |
| `local.set` | 106,830 |
| `i32.load` | 104,061 |
| `i32.add` | 97,439 |
| `end` | 89,223 |
| `br_if` | 73,531 |
| `i32.store` | 51,643 |
| `block` | 41,993 |
| `i64.store` | 36,958 |
| `i64.const` | 36,373 |
| `if` | 34,086 |
| `call` | 33,077 |
| `i64.load` | 27,107 |
| `i32.sub` | 26,848 |
| `br` | 26,278 |
| `i32.eqz` | 22,469 |
| `i32.and` | 19,270 |
| `select` | 19,183 |
| `i32.shl` | 18,395 |
| `i32.load8_u` | 18,236 |
| `i32.ne` | 18,194 |
| `i32.eq` | 16,128 |
| `i32.store8` | 14,245 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,244/3,244 (degraded: 0)
