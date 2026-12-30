# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `1snwdh.321deb68` · analyzed 2026-12-31T04:02:10+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.5140084fa1317df37092.wasm
> 5,615,019 bytes (5.4 MB) · sha256 `36160bac5cb3b628…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `c2f86ac8b20e84de.11621` → `fc51450bbba78e23.11621` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/185 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,253 / 291 |
| Exports / imports | 185 / 292 |
| Code bytes (function bodies) | 4,555,352 (4.3 MB) |
| Total local variables | 34,681 |
| Instructions (scanable bodies) | 2,131,429 |
| Data segments / bytes | 4,621 / 1,004,673 |
| Element segments / entries | 1 / 814 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `fc51450bbba78e23.11621` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,612 | 188 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,315 | 3253 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,481 | 185 |
| 9 | element | 1,635 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,561,332 | 3253 |
| 11 | data | 1,042,030 | 4621 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `xH4K.eyqf` | memory | `[128..14648]` |
| 0 | `xH4K.de7T` | func | `(i32) -> (f64)` |
| 1 | `xH4K.OsbC` | func | `(i32 i32) -> (i32)` |
| 2 | `xH4K.OE8j` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `xH4K.gQjS` | func | `(i32) -> ()` |
| 4 | `xH4K.P6sN` | func | `(i32) -> (i32)` |
| 5 | `xH4K.GNga` | func | `(i32 i32 i32) -> ()` |
| 6 | `xH4K.UHzq` | func | `(i32) -> (i32)` |
| 7 | `xH4K.NQlo` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `xH4K.i8vN` | func | `(i32) -> (i32)` |
| 9 | `xH4K.Ayal` | func | `(i32 i32) -> ()` |
| 10 | `xH4K.lBCB` | func | `(i32 i32) -> ()` |
| 11 | `xH4K.gy2z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `xH4K.qI7R` | func | `(i32 i32) -> (i32)` |
| 13 | `xH4K.HEHQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `xH4K.IKiz` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `xH4K.mHi9` | func | `(i32) -> (i32)` |
| 16 | `xH4K.W2oD` | func | `(i32 i32) -> (i32)` |
| 17 | `xH4K.oHjX` | func | `(i32 i32) -> (i32)` |
| 18 | `xH4K.y3nF` | func | `(i32 i32) -> ()` |
| 19 | `xH4K.gq8E` | func | `(i32) -> (i32)` |
| 20 | `xH4K.KnRz` | func | `(i32) -> (i32)` |
| 21 | `xH4K.Fsss` | func | `(i32) -> (i32)` |
| 22 | `xH4K.WURj` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `xH4K.fqHR` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `xH4K.B8X5` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `xH4K.iPE7` | func | `(i32) -> ()` |
| 26 | `xH4K.Oc5R` | func | `(i32 i32) -> ()` |
| 27 | `xH4K.tMTH` | func | `(i32 i32) -> ()` |
| 28 | `xH4K.HRmi` | func | `(i32 i32) -> (i32)` |
| 29 | `xH4K.x9un` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `xH4K.mx8s` | func | `(i32) -> (i32)` |
| 31 | `xH4K.WfyS` | func | `(i32 i32) -> ()` |
| 32 | `xH4K.ZVyg` | func | `(i32) -> (i32)` |
| 33 | `xH4K.UQjQ` | func | `(i32) -> (i32)` |
| 34 | `xH4K.PZFM` | func | `() -> (f64)` |
| 35 | `xH4K.ZFZc` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `xH4K.ao5s` | func | `(i32) -> (i32)` |
| 37 | `xH4K.ZhOy` | func | `(i32) -> (i32)` |
| 38 | `xH4K.nCK3` | func | `(i32) -> (i32)` |
| 39 | `xH4K.XACr` | func | `(i32 i32) -> (i32)` |
| 40 | `xH4K.lusk` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `xH4K.EuEG` | func | `(i32) -> (i32)` |
| 42 | `xH4K.L8IC` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `xH4K.niNc` | func | `(i32) -> (i32)` |
| 44 | `xH4K.b2ft` | func | `(i32 i32) -> ()` |
| 45 | `xH4K.xeYd` | func | `(i32 i32) -> (i32)` |
| 46 | `xH4K.aLAn` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `xH4K.PC3B` | func | `(i32) -> (i32)` |
| 48 | `xH4K.zrtn` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `xH4K.oWMX` | func | `(i32) -> ()` |
| 50 | `xH4K.MXzu` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `xH4K.lXvI` | func | `() -> (i32)` |
| 52 | `xH4K.HIFS` | func | `(i32 i32 i32) -> ()` |
| 53 | `xH4K.y9Fh` | func | `(i32 i32) -> ()` |
| 54 | `xH4K.X2fC` | func | `(i32 i32) -> ()` |
| 55 | `xH4K.mauQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `xH4K.UM5C` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `xH4K.gwaO` | func | `(i32 f32 f32) -> ()` |
| 58 | `xH4K.cBLn` | func | `(i32 f32 f32) -> ()` |
| 59 | `xH4K.jLtL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `xH4K.kRJv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `xH4K.NFrA` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `xH4K.W9q4` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `xH4K.AWNQ` | func | `(i32 i32 i32) -> ()` |
| 64 | `xH4K.wUCB` | func | `(i32 i32 i32) -> ()` |
| 65 | `xH4K.wFcy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `xH4K.K1xp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `xH4K.CZFL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `xH4K.sQBN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `xH4K.nSsC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `xH4K.aUGI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `xH4K.WdFM` | func | `(i32) -> (i32)` |
| 72 | `xH4K.wGr7` | func | `(i32) -> ()` |
| 73 | `xH4K.ziRT` | func | `(i32) -> (i32)` |
| 74 | `xH4K.k74P` | func | `(i32 i32) -> (i32)` |
| 75 | `xH4K.cZI3` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `xH4K.WRJ9` | func | `(i32 i32 i32) -> ()` |
| 77 | `xH4K.MIhi` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `xH4K.KV7N` | func | `() -> (f64)` |
| 79 | `xH4K.SnIh` | func | `() -> (f64)` |
| 80 | `xH4K.AWkI` | func | `(i32 i32) -> ()` |
| 81 | `xH4K.NewQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `xH4K.Gcyu` | func | `(i32 i32 i32) -> ()` |
| 83 | `xH4K.iUty` | func | `(i32 i32 i32) -> ()` |
| 84 | `xH4K.Wwix` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `xH4K.KCNH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `xH4K.ySRo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `xH4K.JY7d` | func | `(i32 i32) -> ()` |
| 88 | `xH4K.MxBE` | func | `(i32 i32) -> ()` |
| 89 | `xH4K.NSM5` | func | `(i32 i32 i32) -> ()` |
| 90 | `xH4K.UDCF` | func | `(i32 i32 i32) -> ()` |
| 91 | `xH4K.nM8F` | func | `(i32) -> (i32)` |
| 92 | `xH4K.OmQG` | func | `(i32 i32) -> ()` |
| 93 | `xH4K.br4v` | func | `(i32 i32) -> ()` |
| 94 | `xH4K.LGsp` | func | `(i32 i32 i32) -> ()` |
| 95 | `xH4K.Sb09` | func | `(i32 i32 i32) -> ()` |
| 96 | `xH4K.Hh5f` | func | `(i32) -> (i32)` |
| 97 | `xH4K.VfmB` | func | `(i32) -> (i32)` |
| 98 | `xH4K.vdo3` | func | `(i32 i32) -> (i32)` |
| 99 | `xH4K.ZhB2` | func | `(i32 i32) -> (i32)` |
| 100 | `xH4K.YVoL` | func | `(i32 i32) -> ()` |
| 101 | `xH4K.W8Sk` | func | `(i32 i32) -> ()` |
| 102 | `xH4K.v7eS` | func | `(i32 i32 i32) -> ()` |
| 103 | `xH4K.ZpfQ` | func | `(i32 i32 i32) -> ()` |
| 104 | `xH4K.WyVZ` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `xH4K.kKKc` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `xH4K.fRJK` | func | `(i32 i32 f32) -> ()` |
| 107 | `xH4K.Rcwd` | func | `(i32 i32 f32) -> ()` |
| 108 | `xH4K.xmRa` | func | `(i32 i32 i32) -> ()` |
| 109 | `xH4K.TyZ9` | func | `(i32 i32 i32) -> ()` |
| 110 | `xH4K.wyJA` | func | `(i32 i32 i32) -> ()` |
| 111 | `xH4K.HTKs` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `xH4K.cLDG` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `xH4K.VMbq` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `xH4K.Vaut` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `xH4K.kYeq` | func | `(i32 i32) -> ()` |
| 116 | `xH4K.fQkI` | func | `(i32 i32) -> ()` |
| 117 | `xH4K.YmKO` | func | `(i32 i32) -> ()` |
| 118 | `xH4K.R51d` | func | `(i32 i32) -> ()` |
| 119 | `xH4K.kGpv` | func | `(i32) -> (i32)` |
| 120 | `xH4K.o1i7` | func | `(i32) -> (i32)` |
| 121 | `xH4K.Ynpb` | func | `(i32) -> (i32)` |
| 122 | `xH4K.MdwJ` | func | `(i32) -> (i32)` |
| 123 | `xH4K.jji7` | func | `(i32 i32) -> ()` |
| 124 | `xH4K.zsgq` | func | `(i32 i32) -> ()` |
| 125 | `xH4K.vHAS` | func | `(i32 i32) -> ()` |
| 126 | `xH4K.KWoh` | func | `(i32 i32) -> ()` |
| 127 | `xH4K.vqSz` | func | `(i32 i32) -> (i32)` |
| 128 | `xH4K.wkrk` | func | `(i32 i32) -> (i32)` |
| 129 | `xH4K.DhpN` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `xH4K.XY37` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `xH4K.VAdJ` | func | `(i32) -> (i32)` |
| 132 | `xH4K.CQVg` | func | `(i32) -> (i32)` |
| 133 | `xH4K.p7Ur` | func | `(i32 i32) -> ()` |
| 134 | `xH4K.UYpD` | func | `(i32 i32) -> ()` |
| 135 | `xH4K.un5m` | func | `(i32) -> (i32)` |
| 136 | `xH4K.tEEP` | func | `(i32 i32) -> ()` |
| 137 | `xH4K.g2OR` | func | `(i32 i32) -> ()` |
| 138 | `xH4K.U2w1` | func | `(i32 i32 i32) -> ()` |
| 139 | `xH4K.jbcm` | func | `(i32 i32 i32) -> ()` |
| 140 | `xH4K.EEz1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `xH4K.Zt2H` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `xH4K.kbNE` | func | `(i32 i32) -> ()` |
| 143 | `xH4K.WZMm` | func | `(i32 i32 i32) -> ()` |
| 144 | `xH4K.LLNL` | func | `(i32 i32 i32) -> ()` |
| 145 | `xH4K.zkdQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `xH4K.YXXX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `xH4K.mPWI` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `xH4K.R7WI` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `xH4K.BYXW` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `xH4K.QvZg` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `xH4K.DDFp` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `xH4K.XPQ0` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `xH4K.VSP4` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `xH4K.k052` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `xH4K.JJVw` | func | `(i32) -> (i32)` |
| 156 | `xH4K.dN2J` | func | `(i32) -> (i32)` |
| 157 | `xH4K.CZe1` | func | `(i32) -> (i32)` |
| 158 | `xH4K.iKeC` | func | `(i32) -> (i32)` |
| 159 | `xH4K.Waqk` | func | `() -> (i32)` |
| 160 | `xH4K.gFJk` | func | `() -> (i32)` |
| 161 | `xH4K.CHL2` | func | `() -> (i32)` |
| 162 | `xH4K.r9Y6` | func | `() -> (i32)` |
| 163 | `xH4K.KmEL` | func | `(i32 i32) -> (i32)` |
| 164 | `xH4K.gTsL` | func | `(i32) -> ()` |
| 165 | `xH4K.twgm` | func | `(i32 i32) -> (i32)` |
| 166 | `xH4K.bLPa` | func | `(i32) -> (i32)` |
| 167 | `xH4K.k11h` | func | `(i32) -> (i32)` |
| 168 | `xH4K.BoRN` | func | `(i32 i32) -> ()` |
| 169 | `xH4K.mZ6R` | func | `(i32) -> (i32)` |
| 170 | `xH4K.bo9j` | func | `(i32 i32) -> ()` |
| 171 | `xH4K.prnz` | func | `(i32) -> (i32)` |
| 172 | `xH4K.V9dv` | func | `(i32) -> (i32)` |
| 173 | `xH4K.YfTB` | func | `(i32) -> ()` |
| 174 | `xH4K.PD9j` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `xH4K.AFDl` | func | `(i32) -> (i32)` |
| 176 | `xH4K.kfTL` | func | `(i32) -> (i32)` |
| 177 | `xH4K.Iiyq` | func | `(i32 i32) -> (i32)` |
| 178 | `xH4K.AmdK` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `xH4K.w5AU` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `xH4K.EDNp` | func | `(i32) -> (i32)` |
| 181 | `xH4K.BObE` | func | `(i32) -> (i32)` |
| 182 | `xH4K.tPXM` | func | `(i32) -> (i32)` |
| 183 | `xH4K.ryRP` | func | `(i32) -> ()` |
| 184 | `xH4K.Gq74` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `xH4K.dUHK` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `xH4K.X70L` | func | `(i32 i32) -> ()` |
| 187 | `xH4K.EXw0` | func | `(i32 i32 i32) -> ()` |
| 188 | `xH4K.TDK5` | func | `(i32 i32) -> ()` |
| 189 | `xH4K.nvas` | func | `(i32 i32 i32) -> ()` |
| 190 | `xH4K.zijj` | func | `(i32 i32) -> ()` |
| 191 | `xH4K.Lq3J` | func | `(i32 i32) -> ()` |
| 192 | `xH4K.zurr` | func | `(i32 i32) -> ()` |
| 193 | `xH4K.iehB` | func | `(i32 i32) -> ()` |
| 194 | `xH4K.LV3d` | func | `(i32) -> (i32)` |
| 195 | `xH4K.nm7B` | func | `(i32 i32) -> (i32)` |
| 196 | `xH4K.AMim` | func | `(i32) -> ()` |
| 197 | `xH4K.Gmle` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `xH4K.gWOw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `xH4K.spxo` | func | `(i32 i32) -> ()` |
| 200 | `xH4K.RoC4` | func | `(i32 i32) -> ()` |
| 201 | `xH4K.wFLr` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `xH4K.zoFj` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `xH4K.fi8J` | func | `(i32 f32) -> ()` |
| 204 | `xH4K.ix0a` | func | `(i32 f32) -> ()` |
| 205 | `xH4K.ezA1` | func | `(i32 i32) -> ()` |
| 206 | `xH4K.yCZB` | func | `(i32 i32) -> ()` |
| 207 | `xH4K.F3kL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `xH4K.bVS1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `xH4K.DEXt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `xH4K.V4kD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `xH4K.nFf5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `xH4K.h6B7` | func | `(i32) -> (i32)` |
| 213 | `xH4K.Hrvp` | func | `(i32) -> (i32)` |
| 214 | `xH4K.D3xJ` | func | `(i32 i32 i32) -> ()` |
| 215 | `xH4K.Lzp9` | func | `(i32 i32 i32) -> ()` |
| 216 | `xH4K.XmAL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `xH4K.RI79` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `xH4K.OjvW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `xH4K.r9VN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `xH4K.Idiw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `xH4K.fRxw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `xH4K.i9Qj` | func | `(i32) -> (i32)` |
| 223 | `xH4K.qUCq` | func | `(i32) -> (i32)` |
| 224 | `xH4K.fRcs` | func | `(i32 i32) -> ()` |
| 225 | `xH4K.ADUg` | func | `(i32 i32) -> ()` |
| 226 | `xH4K.Wbjn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `xH4K.jlRj` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `xH4K.ZooU` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `xH4K.haXB` | func | `(i32) -> (i32)` |
| 230 | `xH4K.SzDP` | func | `(i32) -> (i32)` |
| 231 | `xH4K.Nwk3` | func | `(i32 i32) -> ()` |
| 232 | `xH4K.FGrn` | func | `(i32 i32) -> ()` |
| 233 | `xH4K.seRX` | func | `(i32 i32 i32) -> ()` |
| 234 | `xH4K.UiYd` | func | `(i32 i32 i32) -> ()` |
| 235 | `xH4K.vAgk` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `xH4K.S96R` | func | `(i32) -> (i32)` |
| 237 | `xH4K.gSLF` | func | `(i32) -> (i32)` |
| 238 | `xH4K.f8tA` | func | `(i32 i32) -> ()` |
| 239 | `xH4K.vo3e` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `xH4K.qPL7` | func | `(i32 i32) -> ()` |
| 241 | `xH4K.n0g4` | func | `(i32 i32) -> ()` |
| 242 | `xH4K.FTxS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `xH4K.ZtKG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `xH4K.pYu0` | func | `(i32 i32 i32) -> ()` |
| 245 | `xH4K.O7Rf` | func | `(i32 i32 i32) -> ()` |
| 246 | `xH4K.MLwD` | func | `(i32 i32) -> ()` |
| 247 | `xH4K.CCQV` | func | `(i32 i32) -> ()` |
| 248 | `xH4K.m03a` | func | `(i32 i32) -> ()` |
| 249 | `xH4K.qzvT` | func | `(i32 i32) -> ()` |
| 250 | `xH4K.z99T` | func | `(i32 i32) -> ()` |
| 251 | `xH4K.CTOd` | func | `(i32 i32) -> ()` |
| 252 | `xH4K.EpIY` | func | `(i32 f32 f32) -> ()` |
| 253 | `xH4K.JSdk` | func | `(i32 f32 f32) -> ()` |
| 254 | `xH4K.eNZW` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `xH4K.Uh2q` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `xH4K.dvoB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `xH4K.NO4d` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `xH4K.urSi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `xH4K.NQhM` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `xH4K.uB8o` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `xH4K.rPr5` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `xH4K.kDnd` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `xH4K.PcLV` | func | `(i32 i32) -> ()` |
| 264 | `xH4K.W6wJ` | func | `(i32 i32) -> ()` |
| 265 | `xH4K.g9dl` | func | `(i32 i32) -> ()` |
| 266 | `xH4K.B8q2` | func | `(i32 i32) -> ()` |
| 267 | `xH4K.YQp1` | func | `(i32 i32) -> ()` |
| 268 | `xH4K.omhK` | func | `(i32 i32) -> ()` |
| 269 | `xH4K.h0NU` | func | `(i32 i32) -> ()` |
| 270 | `xH4K.ACuD` | func | `(i32 i32) -> ()` |
| 271 | `xH4K.LRU9` | func | `(i32) -> (i32)` |
| 272 | `xH4K.AHPU` | func | `(i32) -> (i32)` |
| 273 | `xH4K.K5Xf` | func | `(i32) -> (i32)` |
| 274 | `xH4K.yyRL` | func | `(i32) -> (i32)` |
| 275 | `xH4K.fbaH` | func | `(i32) -> ()` |
| 276 | `xH4K.Z1PT` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `xH4K.GdXu` | func | `(i32) -> ()` |
| 278 | `xH4K.jcTc` | func | `(i32 i32) -> ()` |
| 279 | `xH4K.KNse` | func | `(i32) -> ()` |
| 280 | `xH4K.HjCN` | func | `(i32 i32) -> ()` |
| 281 | `xH4K.H3xa` | func | `(i32) -> (i32)` |
| 282 | `xH4K.Z6Un` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `xH4K.TQdA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `xH4K.rCnj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `xH4K.kfKX` | func | `(i32 i32) -> (i32)` |
| 286 | `xH4K.kkcy` | func | `(i32 i32) -> (i32)` |
| 287 | `xH4K.k7K9` | func | `(i32 i32) -> (i32)` |
| 288 | `xH4K.DHqF` | func | `(f64) -> (i32)` |
| 289 | `xH4K.OqDv` | func | `(i32 i32) -> (i32)` |
| 290 | `xH4K.i0g7` | func | `(i32 i32) -> (i32)` |

## Exports

185 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `UWV2` | func | 1729 | `(i32 i32) -> ()` |
| `O85u` | func | 3103 | `(i32) -> ()` |
| `iqDT` | func | 3337 | `(i32) -> (i32 i32)` |
| `CtIZ` | func | 712 | `(i32 i32) -> (i32)` |
| `Zll9` | func | 2446 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VazW` | func | 2421 | `(i32 i32) -> (i32)` |
| `fmZr` | func | 2809 | `(i32 i32) -> ()` |
| `jjw7` | func | 995 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `x4yJ` | func | 3508 | `(i32) -> (i32)` |
| `rF5x` | func | 2685 | `(i32) -> (i32)` |
| `Ep6o` | func | 2776 | `(i32) -> (i32)` |
| `p6kx` | func | 2779 | `(i32 i32) -> ()` |
| `jvKf` | func | 2947 | `(i32 i32) -> ()` |
| `ZdS7` | func | 3322 | `(i32 i32) -> (i32 i32)` |
| `vxxJ` | func | 2666 | `(i32 i32 f64) -> ()` |
| `fwF1` | func | 2739 | `(i32) -> (i32)` |
| `KOvN` | func | 2751 | `(i32 i32) -> ()` |
| `Vtlu` | func | 2538 | `(i32 i32) -> ()` |
| `mhZT` | func | 1618 | `(i32 i32) -> (i32)` |
| `x2d2` | func | 3067 | `(i32) -> (i32)` |
| `HgQx` | func | 1196 | `(i32 i32) -> ()` |
| `Ljt7` | func | 3130 | `(i32) -> (i32)` |
| `S3qI` | func | 954 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `UjtF` | func | 2052 | `(i32 i32) -> ()` |
| `l78K` | func | 1520 | `(i32 i32) -> (i32)` |
| `Amje` | func | 1922 | `(i32 i32) -> (i32)` |
| `DQrs` | func | 3348 | `() -> (i32 i32)` |
| `NhWP` | func | 2744 | `(i32) -> (i32)` |
| `QJcI` | func | 2621 | `(i32 i32) -> (i32)` |
| `tgoK` | func | 928 | `(i32 i32) -> (i32)` |
| `Db5j` | func | 2718 | `(i32 i32) -> ()` |
| `HsDo` | func | 3384 | `(i32 i32 i32) -> ()` |
| `Ro94` | func | 1815 | `(i32) -> ()` |
| `um4I` | func | 2768 | `(i32 i32) -> (i32)` |
| `A7bv` | func | 2642 | `(i32) -> (f64)` |
| `Ax2r` | func | 2736 | `(i32) -> (f64)` |
| `ZqpV` | func | 2349 | `(i32) -> (i32)` |
| `lqCW` | func | 1997 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `iBJF` | func | 2371 | `(i32 i32) -> ()` |
| `LGJu` | func | 1901 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `W0zs` | func | 1342 | `(i32 i32 i32) -> ()` |
| `Jm6m` | func | 3374 | `(i32 i32 i32 i32) -> ()` |
| `ZSP4` | func | 2561 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `o6tu` | func | 2752 | `(i32) -> ()` |
| `OKTp` | func | 1783 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Xu5y` | func | 749 | `(f64) -> (f64)` |
| `Yxwn` | func | 3509 | `(i32) -> ()` |
| `vIxI` | func | 3349 | `() -> (i32 i32)` |
| `zdmz` | func | 1765 | `(i32 i32 i32 i32 i32) -> ()` |
| `i0Ui` | func | 3291 | `(i32 i32 i32 i32) -> (i32)` |
| `zZDt` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `H7fL` | func | 2510 | `(i32 i32) -> ()` |
| `Nh1O` | func | 2949 | `(i32 i32 i32) -> (i32)` |
| `faNZ` | func | 2844 | `(i32) -> ()` |
| `NEB9` | func | 2825 | `(i32) -> ()` |
| `GkF0` | func | 2754 | `(i32) -> (i32)` |
| `NlCW` | func | 2864 | `() -> (i32)` |
| `V5Pu` | func | 1648 | `(i32 i32) -> (i32)` |
| `ESC1` | func | 750 | `(i32) -> (i32)` |
| `utFY` | func | 3081 | `(i32) -> (i32)` |
| `i4Jq` | func | 2755 | `(i32) -> (i32)` |
| `a7EF` | func | 2935 | `(i32 i32) -> ()` |
| `JOle` | func | 1636 | `(i32 i32) -> (i32)` |
| `wYLs` | func | 722 | `(i32 i32) -> (i32)` |
| `lbGw` | func | 1652 | `(i32 f64) -> (f64)` |
| `O4ZB` | func | 2582 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `v3Mo` | func | 3334 | `(i32) -> (i32 i32)` |
| `Vlmh` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PfCR` | func | 3333 | `(i32) -> (i32 i32)` |
| `zTfE` | func | 1860 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `T7dQ` | func | 1378 | `(i32) -> (i32)` |
| `ktZF` | func | 2753 | `(i32 i32 i32) -> (i32)` |
| `PDab` | func | 2073 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `cmxg` | func | 971 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `auzO` | func | 3335 | `(i32) -> (i32 i32)` |
| `d8rd` | func | 2756 | `(i32 i32) -> ()` |
| `sSoH` | func | 1400 | `(i32) -> ()` |
| `X816` | func | 3385 | `(i32 i32) -> ()` |
| `t0HC` | func | 3328 | `(i32 i32) -> (i32 i32)` |
| `Croj` | func | 3316 | `(i32 i32 i32) -> (i32 i32)` |
| `sZhf` | func | 809 | `(i32 i32 i32) -> (i32)` |
| `DgHt` | func | 1363 | `(i32) -> (i32)` |
| `GHwj` | func | 2263 | `(i32 i32) -> ()` |
| `wOFa` | func | 1717 | `(i32 i32) -> (i32)` |
| `mlcE` | func | 2019 | `(i32 i32 i32 i32) -> (i32)` |
| `ZOEC` | func | 2588 | `(i32 i32) -> (i32)` |
| `Qm3Q` | func | 1565 | `() -> (i32)` |
| `wCH4` | func | 1445 | `(i32 i32 i32) -> (i32)` |
| `G9f3` | global | 2 | `` |
| `jfim` | func | 3324 | `(i32 i32) -> (i32 i32)` |
| `IvrF` | func | 2225 | `(i32 f64) -> (i32)` |
| `nnJp` | func | 3284 | `(i32 i32) -> (i32)` |
| `to9K` | func | 2737 | `(i32) -> (i32)` |
| `dSsp` | func | 3442 | `(i32 i32 i32) -> ()` |
| `Lh60` | func | 2064 | `(i32 i32) -> (i32)` |
| `REi9` | func | 2133 | `(i32) -> (i32)` |
| `OVr8` | func | 761 | `(i32 i32) -> (i32)` |
| `tNEB` | func | 2719 | `(i32) -> (i32)` |
| `lC9C` | func | 3534 | `() -> (i32)` |
| `Sin4` | func | 953 | `(i32 i32) -> (i32)` |
| `yJK3` | func | 1733 | `(i32 f64 f64 f64) -> (i32)` |
| `WcpU` | func | 2745 | `(i32) -> (i32)` |
| `p2Hc` | func | 623 | `(i32 i32) -> (i32)` |
| `cTxY` | func | 2156 | `(i32 i32 i32 i32) -> ()` |
| `i4UQ` | func | 2587 | `(i32 i32) -> (i32)` |
| `PWqB` | func | 3335 | `(i32) -> (i32 i32)` |
| `rcT4` | func | 1405 | `(i32 i32) -> (i32)` |
| `qgLU` | func | 911 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `zttI` | func | 2196 | `(i32 i32) -> ()` |
| `D8LN` | func | 3338 | `(i32) -> (i32 i32)` |
| `oRkE` | func | 1430 | `(i32 i32) -> (i32)` |
| `pvGx` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `HITU` | func | 3521 | `() -> (i32)` |
| `WYSe` | func | 3460 | `(i32) -> ()` |
| `LANu` | func | 2863 | `(i32 i32) -> ()` |
| `lugH` | func | 1706 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KqnS` | func | 3096 | `(i32 f32 f32) -> ()` |
| `EAsI` | func | 3326 | `(i32 i32) -> (i32 i32)` |
| `XG8G` | func | 1991 | `(i32 f64) -> (f64)` |
| `WBfj` | func | 2767 | `(i32 i32) -> (i32)` |
| `i0sw` | func | 3091 | `(i32) -> (i32)` |
| `P3Pr` | func | 2472 | `(i32 f64) -> (i32)` |
| `bNEQ` | func | 3262 | `() -> ()` |
| `mjJ5` | func | 788 | `(i32 i32 i32 i32) -> (i32)` |
| `Ig16` | func | 1990 | `() -> (i32)` |
| `Irbk` | func | 1649 | `(i32 i32) -> (i32)` |
| `kXZY` | func | 1605 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Z6b1` | func | 2731 | `() -> (i32)` |
| `QezP` | func | 3350 | `() -> (i32 i32)` |
| `huuk` | global | 1 | `` |
| `tnhy` | func | 1609 | `(i32 i32 i32 i32) -> (i32)` |
| `sYdq` | func | 1386 | `(i32) -> (i32)` |
| `Jcy9` | func | 3452 | `() -> ()` |
| `cNEp` | func | 2741 | `(i32) -> (i32)` |
| `lwVe` | func | 1562 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `RRnY` | func | 1310 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `GdVZ` | func | 2155 | `(i32) -> (i32)` |
| `wdH2` | func | 418 | `(i32 f64 i32) -> (i32)` |
| `XZX2` | func | 1907 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YDvk` | func | 3336 | `(i32) -> (i32 i32)` |
| `UJ0v` | func | 3462 | `(i32) -> ()` |
| `WHrQ` | func | 2766 | `(i32) -> (i32)` |
| `pek5` | func | 2242 | `(i32 f64 f64 f64) -> (i32)` |
| `vaVy` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `nBWZ` | func | 2290 | `(i32 i32 f64) -> ()` |
| `GNny` | func | 3533 | `() -> (i32)` |
| `XNp8` | func | 2757 | `(i32) -> (i32)` |
| `g0TU` | func | 3411 | `() -> (i32)` |
| `qEhs` | func | 2742 | `(i32) -> (i32)` |
| `Ch83` | func | 3317 | `(i32 i32 i32) -> (i32 i32)` |
| `WgI4` | func | 3503 | `() -> (f64)` |
| `sdq5` | func | 2589 | `(i32 i32) -> (i32)` |
| `XJj7` | func | 3060 | `(i32) -> (i32)` |
| `jLb5` | func | 604 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Ycyq` | func | 2507 | `(i32 i32 i32 i32 i32) -> ()` |
| `PdI8` | func | 2665 | `(i32) -> (i32)` |
| `V4yh` | func | 3451 | `(i32) -> ()` |
| `Y7j8` | func | 2777 | `(i32) -> (i32)` |
| `mTBV` | func | 3297 | `(i32 i32) -> ()` |
| `oG9O` | func | 2778 | `(i32) -> (i32)` |
| `bXY4` | func | 3332 | `(i32) -> (i32 i32)` |
| `WlEJ` | func | 1662 | `(i32 i32 i32) -> (i32)` |
| `AaiU` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `GWmy` | func | 3327 | `(i32 i32) -> (i32 i32)` |
| `LWh6` | func | 725 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KlIy` | func | 2635 | `(i32 i32 i32 i32) -> (i32)` |
| `JmvK` | func | 1782 | `(i32 i32 i32 i32) -> (i32)` |
| `CaWF` | func | 2590 | `(i32 i32) -> (i32)` |
| `WT8V` | func | 2743 | `(i32) -> (i32)` |
| `K2SM` | func | 2740 | `(i32) -> (i32)` |
| `DvmK` | func | 3519 | `() -> (i32)` |
| `Ae2K` | func | 1687 | `(i32 i32 i32 i32) -> (i32)` |
| `fbHZ` | func | 2264 | `(i32 i32) -> (i32)` |
| `Ztkk` | func | 2388 | `(i32 i32) -> (i32)` |
| `D38u` | func | 3325 | `(i32 i32) -> (i32 i32)` |
| `opUY` | func | 3151 | `(i32) -> (f64)` |
| `remX` | func | 1978 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YTP0` | func | 3323 | `(i32 i32) -> (i32 i32)` |
| `WxSG` | func | 2079 | `(i32) -> ()` |
| `jfzh` | func | 2377 | `(i32 f64) -> (i32)` |
| `CzIf` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tqs9` | func | 2738 | `(i32) -> (i32)` |
| `DbLl` | func | 1311 | `(i32 i32 i32 i32) -> (i32)` |
| `rnQp` | func | 2044 | `(i32 i32 f64 f64 f64) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 815 · max 815
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245088, `i32` = i32.const 2245804

## Functions

- 3,253 bodies · 4,555,352 code bytes · avg 1.4 KB
- instruction scan: 3,253 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 118 |
| <= 128 bytes | 275 |
| <= 256 bytes | 412 |
| <= 512 bytes | 784 |
| <= 1024 bytes | 653 |
| <= 2048 bytes | 458 |
| <= 4096 bytes | 205 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,599 | 90,830 | local.get×26719, i32.const×9964, i32.load×5725, local.set×4980, local.tee×4705 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,496 | 31,282 | local.get×9189, i32.const×3845, local.set×1729, i32.add×1482, local.tee×1426 |
| 3 | `(i32 i32) -> ()` | 105 | 46,583 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1007, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32 i32 i32) -> ()` | 67 | 22,627 | 10,217 | local.get×2861, i32.const×1318, i32.load×596, local.tee×472, i32.add×464 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32) -> ()` | 10 | 20,977 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,167 | 9,625 | local.get×2761, i32.const×1204, local.set×565, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 95 | 20,266 | 8,979 | local.get×2409, i32.const×1562, local.set×508, end×417, call×336 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,841 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 20,535 | 9,240 | local.get×2594, i32.const×1165, local.set×453, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 75 | 31,939 | 14,539 | local.get×3920, i32.const×1783, local.set×768, i32.load×720, end×671 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 38,770 | 18,737 | local.get×6634, i32.load×1828, i32.const×1403, end×1188, i32.add×1067 |
| 236 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 790 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1773 | `(i32 i32) -> (i32)` | 180 | 65,985 | 23,441 | local.get×8044, i32.const×2844, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2236 | `(i32 i32) -> ()` | 112 | 42,683 | 18,906 | local.get×5505, i32.const×1779, local.set×982, local.tee×809, end×734 |
| 2686 | `(i32 i32) -> ()` | 403 | 150,640 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3196 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3197 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3221 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 607,307 |
| `i32.const` | 255,297 |
| `local.tee` | 110,510 |
| `local.set` | 107,010 |
| `i32.load` | 104,064 |
| `i32.add` | 97,492 |
| `end` | 89,304 |
| `br_if` | 73,592 |
| `i32.store` | 51,682 |
| `block` | 42,019 |
| `i64.store` | 37,027 |
| `i64.const` | 36,455 |
| `if` | 34,104 |
| `call` | 33,121 |
| `i64.load` | 27,159 |
| `i32.sub` | 26,924 |
| `br` | 26,252 |
| `i32.eqz` | 22,552 |
| `i32.and` | 19,320 |
| `select` | 19,217 |
| `i32.shl` | 18,475 |
| `i32.load8_u` | 18,135 |
| `i32.ne` | 18,046 |
| `i32.eq` | 16,099 |
| `i32.store8` | 14,289 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,253/3,253 (degraded: 0)
