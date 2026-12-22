# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `72s1ex.6adffc56` · analyzed 2026-12-23T05:01:45+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.c543be8a6e4ceb5ec3fb.wasm
> 6,311,978 bytes (6.0 MB) · sha256 `215b9fce81f96f02…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `a1cd055629fcfba1.13296` → `886df08950a3b8a5.13296` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/185 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,425 / 397 |
| Exports / imports | 185 / 398 |
| Code bytes (function bodies) | 4,820,399 (4.6 MB) |
| Total local variables | 36,565 |
| Instructions (scanable bodies) | 2,252,765 |
| Data segments / bytes | 4,341 / 1,436,852 |
| Element segments / entries | 1 / 911 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `886df08950a3b8a5.13296` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,647 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,489 | 3425 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,481 | 185 |
| 9 | element | 1,829 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,826,680 | 3425 |
| 11 | data | 1,471,966 | 4341 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ndJO.vPpb` | memory | `[128..14648]` |
| 0 | `ndJO.XXCd` | func | `(i32) -> (i32)` |
| 1 | `ndJO.TvR8` | func | `(i32) -> (f64)` |
| 2 | `ndJO.BRON` | func | `(i32) -> (i32)` |
| 3 | `ndJO.RxjW` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `ndJO.niLy` | func | `(i32) -> (i32)` |
| 5 | `ndJO.NS33` | func | `(i32) -> ()` |
| 6 | `ndJO.n4Us` | func | `(i32 i32) -> ()` |
| 7 | `ndJO.Mr3F` | func | `(i32 i32) -> ()` |
| 8 | `ndJO.QwcA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `ndJO.H4dP` | func | `(i32 i32) -> (i32)` |
| 10 | `ndJO.Kohu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `ndJO.JzZl` | func | `(i32 i32) -> (i32)` |
| 12 | `ndJO.CINI` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `ndJO.mjdN` | func | `(i32) -> (i32)` |
| 14 | `ndJO.ePHw` | func | `(i32 i32) -> (i32)` |
| 15 | `ndJO.o19a` | func | `(i32 i32) -> (i32)` |
| 16 | `ndJO.hg06` | func | `(i32 i32) -> ()` |
| 17 | `ndJO.UzFz` | func | `(i32) -> (i32)` |
| 18 | `ndJO.IHwf` | func | `(i32) -> (i32)` |
| 19 | `ndJO.ktGQ` | func | `(i32) -> (i32)` |
| 20 | `ndJO.R5FB` | func | `(i32 i32) -> (i32)` |
| 21 | `ndJO.nDil` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `ndJO.cruO` | func | `(i32 i32 i32) -> ()` |
| 23 | `ndJO.LF3Z` | func | `(i32 i32) -> (i32)` |
| 24 | `ndJO.lSLH` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `ndJO.LQQF` | func | `(i32) -> (i32)` |
| 26 | `ndJO.PhMv` | func | `(i32) -> (i32)` |
| 27 | `ndJO.ODcA` | func | `(i32) -> (i32)` |
| 28 | `ndJO.kUZW` | func | `(i32) -> (i32)` |
| 29 | `ndJO.S2AS` | func | `(i32) -> (i32)` |
| 30 | `ndJO.AQQG` | func | `(i32) -> (i32)` |
| 31 | `ndJO.Q7fj` | func | `() -> (i32)` |
| 32 | `ndJO.ioHz` | func | `(i32 i32 i32) -> ()` |
| 33 | `ndJO.bONs` | func | `(i32 i32) -> (i32)` |
| 34 | `ndJO.yYVw` | func | `(i32) -> (i32)` |
| 35 | `ndJO.esug` | func | `(i32) -> (i32)` |
| 36 | `ndJO.BAWB` | func | `(i32) -> ()` |
| 37 | `ndJO.XbLG` | func | `(i32) -> (i32)` |
| 38 | `ndJO.twu0` | func | `(i32) -> (i32)` |
| 39 | `ndJO.yzW2` | func | `(i32) -> ()` |
| 40 | `ndJO.shA6` | func | `(i32 i32) -> ()` |
| 41 | `ndJO.lUVW` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `ndJO.fjBO` | func | `(i32) -> ()` |
| 43 | `ndJO.XJkk` | func | `(i32) -> ()` |
| 44 | `ndJO.yZgs` | func | `() -> (i32)` |
| 45 | `ndJO.Cs9j` | func | `(i32 i32) -> (i32)` |
| 46 | `ndJO.cjlY` | func | `(i32 i32) -> (i32)` |
| 47 | `ndJO.pEWr` | func | `(i32) -> (i32)` |
| 48 | `ndJO.szRt` | func | `(i32) -> (i32)` |
| 49 | `ndJO.riqo` | func | `(i32) -> (i32)` |
| 50 | `ndJO.reKw` | func | `(i32 i32) -> ()` |
| 51 | `ndJO.X4Cd` | func | `(i32) -> (i32)` |
| 52 | `ndJO.ml4S` | func | `(i32) -> ()` |
| 53 | `ndJO.skoC` | func | `(i32 i32) -> (i32)` |
| 54 | `ndJO.YUof` | func | `(i32) -> (i32)` |
| 55 | `ndJO.dqhM` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `ndJO.lF2n` | func | `(i32) -> (i32)` |
| 57 | `ndJO.hpBP` | func | `(i32 i32) -> ()` |
| 58 | `ndJO.lOTU` | func | `(i32 i32) -> (i32)` |
| 59 | `ndJO.qX7i` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `ndJO.Od2X` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `ndJO.hlIF` | func | `(i32) -> ()` |
| 62 | `ndJO.zb3L` | func | `(i32 i32 i32) -> ()` |
| 63 | `ndJO.prhp` | func | `(i32 i32) -> ()` |
| 64 | `ndJO.gXv2` | func | `(i32) -> (i32)` |
| 65 | `ndJO.XZFM` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `ndJO.XfWz` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `ndJO.sUGE` | func | `(i32) -> ()` |
| 68 | `ndJO.HTEI` | func | `(i32 i32 i32) -> ()` |
| 69 | `ndJO.D61S` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `ndJO.NyvB` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `ndJO.kUca` | func | `(i32 i32 f64) -> ()` |
| 72 | `ndJO.OMe9` | func | `(i32) -> (i32)` |
| 73 | `ndJO.h8uL` | func | `(i32 i32) -> ()` |
| 74 | `ndJO.F9Ff` | func | `(i32 i32 i32) -> ()` |
| 75 | `ndJO.lTJK` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `ndJO.NDSS` | func | `(i32 i32) -> ()` |
| 77 | `ndJO.C9cX` | func | `(i32 i32 i32) -> ()` |
| 78 | `ndJO.MQOL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `ndJO.u9YZ` | func | `(i32) -> ()` |
| 80 | `ndJO.UkmR` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `ndJO.dvEV` | func | `(i32 i32 i32) -> ()` |
| 82 | `ndJO.yGC3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `ndJO.xXxf` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `ndJO.sDPN` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `ndJO.Ol1E` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `ndJO.pVcO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `ndJO.SIAU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `ndJO.tBSS` | func | `(i32 i32 i32) -> ()` |
| 89 | `ndJO.Jqdc` | func | `(i32) -> ()` |
| 90 | `ndJO.wuMk` | func | `(i32) -> (i32)` |
| 91 | `ndJO.OqoD` | func | `(i32 i32) -> (i32)` |
| 92 | `ndJO.IU3h` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `ndJO.S3Ht` | func | `(i32 i32 i32) -> ()` |
| 94 | `ndJO.uLwo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `ndJO.spEh` | func | `() -> (f64)` |
| 96 | `ndJO.EipQ` | func | `() -> (f64)` |
| 97 | `ndJO.wvjd` | func | `(i32 i32) -> ()` |
| 98 | `ndJO.hXcQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `ndJO.FQ1u` | func | `(i32) -> (i32)` |
| 100 | `ndJO.zlpX` | func | `(i32) -> (i32)` |
| 101 | `ndJO.fZgu` | func | `(i32) -> (i32)` |
| 102 | `ndJO.GIlY` | func | `() -> (i32)` |
| 103 | `ndJO.mJcv` | func | `() -> (i32)` |
| 104 | `ndJO.SOUM` | func | `() -> (i32)` |
| 105 | `ndJO.Tyr3` | func | `() -> (i32)` |
| 106 | `ndJO.QuYS` | func | `(i32 i32) -> (i32)` |
| 107 | `ndJO.Cj3i` | func | `(i32) -> ()` |
| 108 | `ndJO.xpl1` | func | `(i32 i32) -> (i32)` |
| 109 | `ndJO.DObo` | func | `(i32) -> (i32)` |
| 110 | `ndJO.I6Xx` | func | `() -> (f64)` |
| 111 | `ndJO.PjSx` | func | `(i32 i32) -> (i32)` |
| 112 | `ndJO.YPFy` | func | `(i32) -> (i32)` |
| 113 | `ndJO.MF9J` | func | `(i32 i32) -> ()` |
| 114 | `ndJO.peJ3` | func | `(i32 i32) -> ()` |
| 115 | `ndJO.VEwb` | func | `(i32 i32) -> ()` |
| 116 | `ndJO.qBi4` | func | `(i32 f32) -> ()` |
| 117 | `ndJO.AaNy` | func | `(i32 f32) -> ()` |
| 118 | `ndJO.sYsh` | func | `(i32 i32) -> ()` |
| 119 | `ndJO.hbzf` | func | `(i32 i32) -> ()` |
| 120 | `ndJO.KGkT` | func | `(i32 i32) -> ()` |
| 121 | `ndJO.CYM2` | func | `(i32 i32) -> ()` |
| 122 | `ndJO.G2HV` | func | `(i32 i32 i32) -> ()` |
| 123 | `ndJO.H5FL` | func | `(i32 i32) -> (i32)` |
| 124 | `ndJO.EOsz` | func | `(i32 i32) -> (i32)` |
| 125 | `ndJO.hz36` | func | `(i32 i32) -> ()` |
| 126 | `ndJO.xAP9` | func | `(i32 i32) -> ()` |
| 127 | `ndJO.KPPD` | func | `(i32 i32) -> ()` |
| 128 | `ndJO.l4Rq` | func | `(i32 i32) -> ()` |
| 129 | `ndJO.GcJ0` | func | `(i32 f64) -> ()` |
| 130 | `ndJO.of7j` | func | `(i32 f64) -> ()` |
| 131 | `ndJO.sYMc` | func | `(i32 i32) -> ()` |
| 132 | `ndJO.sKzH` | func | `(i32 i32 i32) -> ()` |
| 133 | `ndJO.SMYN` | func | `(i32 i32) -> ()` |
| 134 | `ndJO.dtNL` | func | `(i32 i32) -> (i32)` |
| 135 | `ndJO.RBZN` | func | `(i32 i32 i32) -> ()` |
| 136 | `ndJO.wgIS` | func | `(i32 i32 i32) -> ()` |
| 137 | `ndJO.NW8C` | func | `(i32 i32) -> (i32)` |
| 138 | `ndJO.UX7L` | func | `(i32 i32) -> (i32)` |
| 139 | `ndJO.G9fu` | func | `(i32 i32 i32) -> ()` |
| 140 | `ndJO.fD0b` | func | `(i32 i32 i32) -> ()` |
| 141 | `ndJO.avDf` | func | `(i32 i32) -> (i32)` |
| 142 | `ndJO.jFxw` | func | `(i32) -> (i32)` |
| 143 | `ndJO.n0vd` | func | `(i32) -> (i32)` |
| 144 | `ndJO.KifI` | func | `(i32 i32) -> ()` |
| 145 | `ndJO.qdnw` | func | `(i32 i32) -> ()` |
| 146 | `ndJO.XexX` | func | `(i32 i32) -> ()` |
| 147 | `ndJO.Q0BZ` | func | `(i32 i32) -> ()` |
| 148 | `ndJO.kjpg` | func | `(i32 i32) -> ()` |
| 149 | `ndJO.awoZ` | func | `(i32 i32) -> ()` |
| 150 | `ndJO.dDGN` | func | `(i32 i32) -> ()` |
| 151 | `ndJO.zi1G` | func | `(i32 f64) -> ()` |
| 152 | `ndJO.puOA` | func | `(i32 i32) -> ()` |
| 153 | `ndJO.RrHC` | func | `(i32 i32) -> ()` |
| 154 | `ndJO.Wzcg` | func | `(i32 i32) -> ()` |
| 155 | `ndJO.hGfW` | func | `(i32 i32) -> ()` |
| 156 | `ndJO.wkhz` | func | `(i32 i32) -> ()` |
| 157 | `ndJO.XhpS` | func | `(i32 i32) -> ()` |
| 158 | `ndJO.RqP2` | func | `(i32 i32) -> ()` |
| 159 | `ndJO.Apqp` | func | `(i32 i32) -> ()` |
| 160 | `ndJO.ARyK` | func | `(i32 i32) -> ()` |
| 161 | `ndJO.RGSx` | func | `(i32 i32 i32) -> ()` |
| 162 | `ndJO.vXY9` | func | `(i32 i32 i32) -> ()` |
| 163 | `ndJO.l8c7` | func | `(i32 i32) -> (i32)` |
| 164 | `ndJO.ngex` | func | `(i32 i32) -> ()` |
| 165 | `ndJO.ME5P` | func | `(i32 i32) -> ()` |
| 166 | `ndJO.xLF4` | func | `(i32 f64) -> ()` |
| 167 | `ndJO.K2um` | func | `(i32 i32) -> ()` |
| 168 | `ndJO.jzrW` | func | `(i32 i32) -> ()` |
| 169 | `ndJO.XGZ2` | func | `(i32 i32) -> ()` |
| 170 | `ndJO.inlB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `ndJO.ZmSl` | func | `(i32 i32) -> ()` |
| 172 | `ndJO.ZF88` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `ndJO.coaP` | func | `(i32 f64) -> ()` |
| 174 | `ndJO.jjyW` | func | `(i32 f64) -> ()` |
| 175 | `ndJO.tQHt` | func | `(i32 f64) -> ()` |
| 176 | `ndJO.lmfW` | func | `(i32 f64) -> ()` |
| 177 | `ndJO.A9SY` | func | `(i32 i32) -> ()` |
| 178 | `ndJO.eTzN` | func | `(i32 i32) -> ()` |
| 179 | `ndJO.Ii7C` | func | `(i32 i32) -> ()` |
| 180 | `ndJO.Fxr2` | func | `(i32 i32) -> ()` |
| 181 | `ndJO.Ezp3` | func | `(i32 i32) -> ()` |
| 182 | `ndJO.SCQY` | func | `(i32 i32 i32) -> ()` |
| 183 | `ndJO.c4Qd` | func | `(i32 i32) -> ()` |
| 184 | `ndJO.XWUk` | func | `(i32 f32) -> ()` |
| 185 | `ndJO.LHgp` | func | `(i32 i32) -> ()` |
| 186 | `ndJO.fiCi` | func | `(i32 i32) -> ()` |
| 187 | `ndJO.S8Jn` | func | `(i32 i32) -> ()` |
| 188 | `ndJO.dLqa` | func | `(i32 i32) -> ()` |
| 189 | `ndJO.QeYx` | func | `(i32 i32) -> ()` |
| 190 | `ndJO.OWlX` | func | `(i32 i32) -> ()` |
| 191 | `ndJO.OvwG` | func | `(i32 i32) -> ()` |
| 192 | `ndJO.sf5Y` | func | `(i32 i32) -> ()` |
| 193 | `ndJO.T7bo` | func | `(i32 i32) -> ()` |
| 194 | `ndJO.cOwQ` | func | `(i32 i32) -> ()` |
| 195 | `ndJO.QHqZ` | func | `(i32 i32) -> ()` |
| 196 | `ndJO.YOP6` | func | `(i32 i32) -> ()` |
| 197 | `ndJO.azrx` | func | `(i32 i32) -> (i32)` |
| 198 | `ndJO.GzVJ` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `ndJO.B5am` | func | `(i32 i32) -> ()` |
| 200 | `ndJO.Uci6` | func | `(i32 i32 i32) -> ()` |
| 201 | `ndJO.SXd2` | func | `(i32 i32) -> (i32)` |
| 202 | `ndJO.E1mI` | func | `(i32) -> (i32)` |
| 203 | `ndJO.DVUj` | func | `(i32 i32) -> ()` |
| 204 | `ndJO.pA0u` | func | `(i32 i32) -> ()` |
| 205 | `ndJO.PVDE` | func | `(i32 i32) -> ()` |
| 206 | `ndJO.PHbi` | func | `(i32 i32) -> ()` |
| 207 | `ndJO.tGmp` | func | `(i32 i32) -> ()` |
| 208 | `ndJO.IQDm` | func | `(i32 i32) -> ()` |
| 209 | `ndJO.O5f5` | func | `(i32 i32) -> ()` |
| 210 | `ndJO.skAL` | func | `(i32 i32) -> ()` |
| 211 | `ndJO.QHOT` | func | `(i32) -> (i32)` |
| 212 | `ndJO.uGV2` | func | `(i32 i32 i32) -> ()` |
| 213 | `ndJO.qw5o` | func | `(i32 i32) -> ()` |
| 214 | `ndJO.U762` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `ndJO.TcCk` | func | `(i32 i32) -> ()` |
| 216 | `ndJO.HQ7M` | func | `(i32) -> ()` |
| 217 | `ndJO.t0Vh` | func | `(i32 i32) -> ()` |
| 218 | `ndJO.QNtc` | func | `(i32) -> (i32)` |
| 219 | `ndJO.UHfp` | func | `(i32 i32 i32) -> ()` |
| 220 | `ndJO.moG4` | func | `(i32 i32) -> ()` |
| 221 | `ndJO.kbK1` | func | `(i32 i32) -> ()` |
| 222 | `ndJO.xTpx` | func | `(i32 i32) -> ()` |
| 223 | `ndJO.LGQV` | func | `(i32 i32) -> ()` |
| 224 | `ndJO.FPEl` | func | `(i32 i32) -> (i32)` |
| 225 | `ndJO.IMAD` | func | `(i32 i32) -> ()` |
| 226 | `ndJO.W9zC` | func | `(i32 i32) -> ()` |
| 227 | `ndJO.ecJm` | func | `(i32 i32) -> ()` |
| 228 | `ndJO.GlMi` | func | `(i32 i32) -> ()` |
| 229 | `ndJO.Vt0a` | func | `(i32 i32) -> ()` |
| 230 | `ndJO.Go3x` | func | `(i32 i32) -> ()` |
| 231 | `ndJO.zVhE` | func | `(i32 i32) -> ()` |
| 232 | `ndJO.lj4T` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `ndJO.HlHO` | func | `(i32) -> (i32)` |
| 234 | `ndJO.c5fv` | func | `(i32) -> ()` |
| 235 | `ndJO.ziTU` | func | `(i32 f64) -> ()` |
| 236 | `ndJO.ESdw` | func | `(i32 i32) -> ()` |
| 237 | `ndJO.yCmG` | func | `(i32 i32) -> ()` |
| 238 | `ndJO.FW8r` | func | `(i32 i32 i32) -> ()` |
| 239 | `ndJO.bMOL` | func | `(i32 i32) -> (i32)` |
| 240 | `ndJO.Eahk` | func | `(i32 i32) -> ()` |
| 241 | `ndJO.fj8i` | func | `(i32 i32) -> ()` |
| 242 | `ndJO.lx80` | func | `(i32 i32) -> ()` |
| 243 | `ndJO.D23h` | func | `(i32 i32 i32) -> ()` |
| 244 | `ndJO.D01P` | func | `(i32 i32) -> ()` |
| 245 | `ndJO.uGvj` | func | `(i32 i32) -> ()` |
| 246 | `ndJO.gjy6` | func | `(i32 i32) -> ()` |
| 247 | `ndJO.OOUY` | func | `(i32 i32 i32) -> ()` |
| 248 | `ndJO.Hr0h` | func | `(i32 i32) -> ()` |
| 249 | `ndJO.epuz` | func | `(i32 i32) -> ()` |
| 250 | `ndJO.uLLQ` | func | `(i32 i32 i32) -> ()` |
| 251 | `ndJO.sgxx` | func | `(i32 i32) -> (i32)` |
| 252 | `ndJO.fY9D` | func | `(i32 i32) -> ()` |
| 253 | `ndJO.qRZn` | func | `(i32 i32 i32) -> ()` |
| 254 | `ndJO.lVXX` | func | `(i32 i32) -> ()` |
| 255 | `ndJO.NkcH` | func | `(i32 f64) -> ()` |
| 256 | `ndJO.SObz` | func | `(i32 i32) -> ()` |
| 257 | `ndJO.DpVy` | func | `(i32 f64) -> ()` |
| 258 | `ndJO.noep` | func | `(i32 i32 i32) -> ()` |
| 259 | `ndJO.qrQ4` | func | `(i32 i32) -> ()` |
| 260 | `ndJO.bXL9` | func | `(i32 i32 i32) -> ()` |
| 261 | `ndJO.rC4m` | func | `(i32 i32) -> ()` |
| 262 | `ndJO.qZ16` | func | `(i32 i32) -> ()` |
| 263 | `ndJO.SssZ` | func | `(i32 i32) -> ()` |
| 264 | `ndJO.m6j5` | func | `(i32 i32 i32) -> ()` |
| 265 | `ndJO.UE9R` | func | `(i32 i32) -> ()` |
| 266 | `ndJO.DPZk` | func | `(i32 i32) -> ()` |
| 267 | `ndJO.bjiI` | func | `(i32 i32) -> ()` |
| 268 | `ndJO.rhWj` | func | `(i32 i32) -> ()` |
| 269 | `ndJO.SGbm` | func | `(i32 f32) -> ()` |
| 270 | `ndJO.MGUS` | func | `(i32 f32) -> ()` |
| 271 | `ndJO.cMg1` | func | `(i32 i32) -> ()` |
| 272 | `ndJO.drOg` | func | `(i32 i32) -> ()` |
| 273 | `ndJO.DoOi` | func | `(i32 i32) -> ()` |
| 274 | `ndJO.DRpW` | func | `(i32 i32) -> ()` |
| 275 | `ndJO.JHpu` | func | `(i32 i32) -> ()` |
| 276 | `ndJO.IEJ9` | func | `(i32 i32) -> ()` |
| 277 | `ndJO.jUPc` | func | `(i32 i32) -> ()` |
| 278 | `ndJO.x1Do` | func | `(i32 i32) -> ()` |
| 279 | `ndJO.X0Q0` | func | `(i32 i32) -> ()` |
| 280 | `ndJO.u4Lp` | func | `(i32 i32) -> ()` |
| 281 | `ndJO.YGAi` | func | `(i32 i32) -> ()` |
| 282 | `ndJO.Z3Ro` | func | `(i32 i32) -> ()` |
| 283 | `ndJO.Iloe` | func | `(i32 i32) -> ()` |
| 284 | `ndJO.VwIc` | func | `(i32 i32) -> ()` |
| 285 | `ndJO.QeaE` | func | `(i32 i32) -> ()` |
| 286 | `ndJO.x4eh` | func | `(i32 i32) -> ()` |
| 287 | `ndJO.Z8lz` | func | `(i32 i32) -> ()` |
| 288 | `ndJO.djWf` | func | `(i32 i32) -> ()` |
| 289 | `ndJO.KstE` | func | `(i32 i32 i32) -> ()` |
| 290 | `ndJO.E7XZ` | func | `(i32 i32 i32) -> ()` |
| 291 | `ndJO.PR4Y` | func | `(i32 i32) -> ()` |
| 292 | `ndJO.l3F2` | func | `(i32 i32) -> ()` |
| 293 | `ndJO.KlCX` | func | `(i32 i32) -> ()` |
| 294 | `ndJO.F3c2` | func | `(i32 i32) -> ()` |
| 295 | `ndJO.TCbZ` | func | `(i32 i32) -> ()` |
| 296 | `ndJO.L0zo` | func | `(i32 i32) -> ()` |
| 297 | `ndJO.X3Tx` | func | `(i32 i32) -> ()` |
| 298 | `ndJO.Ulcn` | func | `(i32 i32) -> ()` |
| 299 | `ndJO.pIct` | func | `(i32 i32) -> ()` |
| 300 | `ndJO.J5Yr` | func | `(i32 i32) -> ()` |
| 301 | `ndJO.w9Xy` | func | `(i32 i32) -> ()` |
| 302 | `ndJO.QJcj` | func | `(i32 i32) -> (i32)` |
| 303 | `ndJO.huld` | func | `(i32 i32) -> ()` |
| 304 | `ndJO.i0Ef` | func | `(i32 i32 i32) -> ()` |
| 305 | `ndJO.Gkrv` | func | `(i32 i32) -> ()` |
| 306 | `ndJO.BbqI` | func | `(i32 i32) -> ()` |
| 307 | `ndJO.rl4p` | func | `(i32 i32) -> ()` |
| 308 | `ndJO.qFbu` | func | `(i32 i32 i32) -> ()` |
| 309 | `ndJO.J2Rj` | func | `(i32 i32) -> (i32)` |
| 310 | `ndJO.Kwmj` | func | `(i32 i32 i32) -> ()` |
| 311 | `ndJO.S6Gl` | func | `(i32 i32 i32) -> ()` |
| 312 | `ndJO.s32T` | func | `(i32 i32) -> ()` |
| 313 | `ndJO.lKPH` | func | `(i32 i32) -> ()` |
| 314 | `ndJO.gFNG` | func | `(i32 i32) -> ()` |
| 315 | `ndJO.Ato4` | func | `(i32 i32) -> ()` |
| 316 | `ndJO.Faq0` | func | `(i32 i32) -> (i32)` |
| 317 | `ndJO.X9Zl` | func | `(i32) -> (i32)` |
| 318 | `ndJO.PeU4` | func | `(i32) -> (i32)` |
| 319 | `ndJO.FUrY` | func | `(i32) -> (i32)` |
| 320 | `ndJO.OroA` | func | `(i32) -> (i32)` |
| 321 | `ndJO.tPwr` | func | `(i32) -> (i32)` |
| 322 | `ndJO.KaRV` | func | `(i32) -> (i32)` |
| 323 | `ndJO.G5ov` | func | `(i32) -> (i32)` |
| 324 | `ndJO.a7Je` | func | `(i32) -> (i32)` |
| 325 | `ndJO.z7Oa` | func | `(i32) -> (i32)` |
| 326 | `ndJO.XQgN` | func | `(i32) -> (i32)` |
| 327 | `ndJO.uyNE` | func | `(i32) -> (i32)` |
| 328 | `ndJO.fm2T` | func | `(i32) -> (i32)` |
| 329 | `ndJO.msCE` | func | `(i32) -> (i32)` |
| 330 | `ndJO.DfxV` | func | `(i32) -> (i32)` |
| 331 | `ndJO.CEiR` | func | `(i32) -> (f64)` |
| 332 | `ndJO.CwA7` | func | `(i32) -> (f64)` |
| 333 | `ndJO.HW6w` | func | `(i32) -> (i32)` |
| 334 | `ndJO.F0f3` | func | `(i32) -> (f64)` |
| 335 | `ndJO.eLGl` | func | `(i32) -> (i32)` |
| 336 | `ndJO.DeRI` | func | `(i32) -> (i32)` |
| 337 | `ndJO.Bnzr` | func | `(i32) -> (i32)` |
| 338 | `ndJO.JGwD` | func | `(i32) -> (i32)` |
| 339 | `ndJO.ErnS` | func | `(i32) -> (i32)` |
| 340 | `ndJO.vOUp` | func | `(i32) -> (i32)` |
| 341 | `ndJO.affq` | func | `(i32) -> (i32)` |
| 342 | `ndJO.SmgH` | func | `(i32) -> (i32)` |
| 343 | `ndJO.Mu4j` | func | `(i32) -> (i32)` |
| 344 | `ndJO.DraK` | func | `(i32) -> (i32)` |
| 345 | `ndJO.OWop` | func | `(i32) -> (i32)` |
| 346 | `ndJO.mzKV` | func | `(i32) -> (i32)` |
| 347 | `ndJO.P7XQ` | func | `(i32) -> (i32)` |
| 348 | `ndJO.pTpw` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `ndJO.QWOD` | func | `() -> (i32)` |
| 350 | `ndJO.Mu5F` | func | `(i32 i32) -> ()` |
| 351 | `ndJO.VmOk` | func | `(i32 i32 i32) -> ()` |
| 352 | `ndJO.ZUqe` | func | `(i32 i32 i32) -> ()` |
| 353 | `ndJO.nPyL` | func | `(i32 i32) -> (i32)` |
| 354 | `ndJO.x6YM` | func | `(i32) -> (i32)` |
| 355 | `ndJO.jdQL` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `ndJO.rQJe` | func | `(i32) -> ()` |
| 357 | `ndJO.vbYA` | func | `(i32) -> (i32)` |
| 358 | `ndJO.gEGQ` | func | `(i32 i32) -> ()` |
| 359 | `ndJO.Jwpj` | func | `(i32) -> (i32)` |
| 360 | `ndJO.yKEJ` | func | `(i32) -> (i32)` |
| 361 | `ndJO.ucul` | func | `(i32) -> (i32)` |
| 362 | `ndJO.b3dk` | func | `(i32) -> (i32)` |
| 363 | `ndJO.jyAM` | func | `(i32) -> (i32)` |
| 364 | `ndJO.UowX` | func | `(i32 i32) -> ()` |
| 365 | `ndJO.Kipa` | func | `(i32 i32) -> ()` |
| 366 | `ndJO.ikxw` | func | `(i32 i32) -> ()` |
| 367 | `ndJO.gsTj` | func | `(i32 i32) -> ()` |
| 368 | `ndJO.GgmX` | func | `(i32 i32) -> ()` |
| 369 | `ndJO.zBXn` | func | `(i32 i32) -> ()` |
| 370 | `ndJO.Tk5I` | func | `(i32 i32) -> ()` |
| 371 | `ndJO.Sqgk` | func | `(i32 i32 i32) -> ()` |
| 372 | `ndJO.SOTB` | func | `(i32 i32) -> ()` |
| 373 | `ndJO.NpnE` | func | `(i32 i32) -> (i32)` |
| 374 | `ndJO.XvhD` | func | `(i32) -> (i32)` |
| 375 | `ndJO.G2ZX` | func | `(i32) -> (i32)` |
| 376 | `ndJO.oYpJ` | func | `(i32 i32) -> ()` |
| 377 | `ndJO.gc85` | func | `(i32) -> (i32)` |
| 378 | `ndJO.gQ6E` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `ndJO.getP` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `ndJO.tUsr` | func | `(i32 i32) -> ()` |
| 381 | `ndJO.oQVh` | func | `(i32) -> (i32)` |
| 382 | `ndJO.YjNY` | func | `(i32) -> (i32)` |
| 383 | `ndJO.ygMJ` | func | `(i32) -> (i32)` |
| 384 | `ndJO.My5R` | func | `(i32) -> (i32)` |
| 385 | `ndJO.zW6o` | func | `(i32) -> (i32)` |
| 386 | `ndJO.QqlZ` | func | `(i32) -> (i32)` |
| 387 | `ndJO.hCiC` | func | `(i32 i32) -> ()` |
| 388 | `ndJO.TXjw` | func | `(i32 i32) -> (i32)` |
| 389 | `ndJO.vdxF` | func | `(i32 i32) -> (i32)` |
| 390 | `ndJO.zrSa` | func | `(i32 i32) -> (i32)` |
| 391 | `ndJO.ueB4` | func | `(i32 i32) -> (i32)` |
| 392 | `ndJO.sXvP` | func | `(i32 i32) -> (i32)` |
| 393 | `ndJO.tIyY` | func | `(i32 i32) -> (i32)` |
| 394 | `ndJO.r0pn` | func | `(f64) -> (i32)` |
| 395 | `ndJO.sYgi` | func | `(i32 i32) -> (i32)` |
| 396 | `ndJO.XaZE` | func | `(i32 i32) -> (i32)` |

## Exports

185 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `nEd1` | func | 3096 | `() -> (i32)` |
| `YlL4` | func | 2259 | `(i32 i32) -> ()` |
| `A5r4` | func | 3645 | `(i32 i32 i32) -> (i32)` |
| `w7lm` | func | 3595 | `(i32) -> (i32 i32)` |
| `yFuR` | func | 3647 | `(i32 i32 i32) -> ()` |
| `dWzL` | func | 2738 | `(i32 i32) -> ()` |
| `I1Y9` | func | 1353 | `(i32 i32) -> ()` |
| `qF1d` | func | 840 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cHR7` | func | 1961 | `(i32 i32 i32 i32 i32) -> ()` |
| `i3oh` | func | 2363 | `(i32 i32 i32 i32) -> ()` |
| `uSwO` | func | 2639 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XlBV` | func | 1611 | `(i32 i32 i32) -> (i32)` |
| `mI08` | func | 1737 | `() -> (i32)` |
| `veTY` | func | 2797 | `(i32 i32) -> (i32)` |
| `hrJ0` | func | 2280 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Ox92` | func | 1914 | `(i32 i32) -> (i32)` |
| `of8J` | func | 3732 | `(i32) -> ()` |
| `SS9S` | func | 3007 | `(i32) -> (i32)` |
| `TFH9` | func | 3514 | `() -> ()` |
| `wSED` | func | 1871 | `(i32 i32 i32 i32) -> (i32)` |
| `YUbP` | func | 3399 | `(i32) -> (f64)` |
| `aNCP` | func | 3771 | `() -> (f64)` |
| `aI9d` | func | 3809 | `() -> (i32)` |
| `htRK` | func | 2696 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `aUAK` | func | 1687 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `bHEV` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `L4Hl` | func | 1352 | `(i32 i32) -> (i32)` |
| `OQeo` | func | 3580 | `(i32 i32) -> (i32 i32)` |
| `dT7P` | func | 2884 | `(i32) -> (i32)` |
| `VwTK` | func | 1100 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `HqQi` | func | 1979 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QCFj` | func | 828 | `(i32 i32) -> (i32)` |
| `LKuU` | func | 3095 | `(i32 i32) -> ()` |
| `F6uW` | func | 2467 | `(i32 i32) -> ()` |
| `Uz4s` | func | 1129 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Oazw` | func | 2830 | `(i32 i32) -> (i32)` |
| `qqWA` | func | 3718 | `(i32) -> ()` |
| `FIbw` | func | 1469 | `(i32 i32 i32 i32) -> (i32)` |
| `A89l` | func | 2667 | `(i32 f64) -> (i32)` |
| `DRrJ` | func | 1845 | `(i32 i32 i32) -> (i32)` |
| `KF1M` | func | 3581 | `(i32 i32) -> (i32 i32)` |
| `YS7h` | func | 926 | `(i32 i32 i32) -> (i32)` |
| `D80U` | func | 2795 | `(i32 i32) -> (i32)` |
| `Uvmq` | func | 2944 | `(i32 i32) -> ()` |
| `W6yg` | func | 1795 | `(i32 i32) -> (i32)` |
| `Belq` | func | 1978 | `(i32 i32 i32 i32) -> (i32)` |
| `DGR5` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `hLRV` | func | 2967 | `(i32) -> (i32)` |
| `iFri` | func | 2341 | `(i32) -> (i32)` |
| `fsdH` | func | 3535 | `(i32 i32) -> (i32)` |
| `SUiT` | func | 3174 | `(i32 i32) -> ()` |
| `x1Ga` | func | 2980 | `(i32 i32) -> ()` |
| `RxYt` | func | 2981 | `(i32) -> ()` |
| `rwW5` | func | 3582 | `(i32 i32) -> (i32 i32)` |
| `DZAD` | func | 2996 | `(i32) -> (i32)` |
| `upyV` | func | 2849 | `(i32 i32 i32 i32) -> (i32)` |
| `OABe` | func | 1788 | `(i32 i32 i32 i32) -> (i32)` |
| `AHxO` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `RdMj` | func | 3594 | `(i32) -> (i32 i32)` |
| `EUBr` | func | 2796 | `(i32 i32) -> (i32)` |
| `EwBU` | func | 1551 | `(i32) -> (i32)` |
| `tcSJ` | func | 1834 | `(i32 f64) -> (f64)` |
| `FdO4` | func | 3543 | `(i32 i32 i32 i32) -> (i32)` |
| `js4W` | func | 1079 | `(i32 i32) -> (i32)` |
| `hqiS` | func | 1931 | `(i32 f64 f64 f64) -> (i32)` |
| `UktL` | func | 2969 | `(i32) -> (i32)` |
| `uYQZ` | global | 1 | `` |
| `Fs5V` | global | 2 | `` |
| `Cl27` | func | 2187 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `o2C3` | func | 1661 | `(i32 f64 f64) -> (i32)` |
| `BEat` | func | 740 | `(i32 i32) -> (i32)` |
| `PsCC` | func | 2614 | `(i32 i32) -> (i32)` |
| `qaxS` | func | 2285 | `(i32) -> ()` |
| `ezQo` | func | 1830 | `(i32 i32) -> (i32)` |
| `zkJc` | func | 3073 | `(i32) -> ()` |
| `Q2uj` | func | 1762 | `(i32 i32 i32 i32) -> ()` |
| `ajl5` | func | 2986 | `(i32 i32) -> ()` |
| `v5P4` | func | 3578 | `(i32 i32) -> (i32 i32)` |
| `OfP3` | func | 2968 | `(i32) -> (i32)` |
| `QtPL` | func | 3577 | `(i32 i32) -> (i32 i32)` |
| `jgwt` | func | 1564 | `(i32) -> ()` |
| `QAVq` | func | 2492 | `(i32 i32 f64) -> ()` |
| `vuz7` | func | 3339 | `(i32) -> (i32)` |
| `v2Hm` | func | 3568 | `(i32 i32 i32) -> (i32 i32)` |
| `apfr` | func | 2956 | `() -> (i32)` |
| `DuUz` | func | 1816 | `(i32 i32) -> (i32)` |
| `Ezod` | func | 2226 | `(i32 i32 i32 i32) -> (i32)` |
| `Wh5J` | func | 2200 | `(i32 f64) -> (f64)` |
| `FTZz` | func | 870 | `(i32) -> (i32)` |
| `d2R8` | func | 3328 | `(i32) -> (i32)` |
| `Z9Er` | func | 3305 | `(i32) -> (i32)` |
| `AcFv` | func | 2794 | `(i32 i32) -> (i32)` |
| `mwVo` | func | 2430 | `(i32 f64) -> (i32)` |
| `HX4m` | func | 1597 | `(i32 i32) -> (i32)` |
| `ZbB1` | func | 1522 | `(i32 i32 i32) -> (i32)` |
| `xv9H` | func | 913 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `V9m1` | func | 3350 | `(i32) -> ()` |
| `dqhl` | func | 3804 | `(f64) -> (f64)` |
| `hzLK` | func | 3609 | `() -> (i32 i32)` |
| `r5XO` | func | 2859 | `(i32) -> (f64)` |
| `KbN5` | func | 1468 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `eukq` | func | 2906 | `(i32) -> (i32)` |
| `KxKK` | func | 3803 | `() -> (i32)` |
| `AcT5` | func | 2964 | `(i32) -> (i32)` |
| `hsIG` | func | 1781 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c5RN` | func | 3808 | `() -> (i32)` |
| `WYoA` | func | 2199 | `() -> (i32)` |
| `oR0k` | func | 3579 | `(i32 i32) -> (i32 i32)` |
| `EPFG` | func | 1667 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `suR7` | func | 2126 | `(i32 i32) -> (i32)` |
| `iB7a` | func | 1568 | `(i32 i32) -> (i32)` |
| `ISGv` | func | 3590 | `(i32) -> (i32 i32)` |
| `GQCb` | func | 2207 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `f4bf` | func | 1831 | `(i32 i32) -> (i32)` |
| `plfl` | func | 3776 | `(i32) -> (i32)` |
| `PCeY` | func | 3793 | `() -> (i32)` |
| `pXTs` | func | 3607 | `() -> (i32 i32)` |
| `XuH9` | func | 1660 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YOAa` | func | 2253 | `(i32 i32 f64 f64 f64) -> ()` |
| `xIcp` | func | 908 | `(i32 i32 i32 i32) -> (i32)` |
| `vffU` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `Rvlw` | func | 2706 | `(i32 i32 i32 i32 i32) -> ()` |
| `zQ17` | func | 2100 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `h2k0` | func | 2013 | `(i32) -> ()` |
| `RUfZ` | func | 1927 | `(i32 i32) -> ()` |
| `uYId` | func | 1899 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Cc5b` | func | 2965 | `(i32) -> (i32)` |
| `mxe6` | func | 2468 | `(i32 i32) -> (i32)` |
| `aSqE` | func | 3608 | `() -> (i32 i32)` |
| `i5IH` | func | 1732 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `wrWq` | func | 3189 | `(i32 i32) -> ()` |
| `esgg` | func | 2709 | `(i32 i32) -> ()` |
| `ADvB` | func | 2110 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SQmW` | func | 2273 | `(i32 i32) -> (i32)` |
| `TtcC` | func | 3583 | `(i32 i32) -> (i32 i32)` |
| `QZ4B` | func | 3673 | `() -> (i32)` |
| `UPXZ` | func | 3192 | `(i32 i32 i32) -> (i32)` |
| `bokG` | func | 2982 | `(i32 i32 i32) -> (i32)` |
| `qrfv` | func | 3055 | `(i32) -> ()` |
| `BnyX` | func | 1501 | `(i32 i32 i32) -> ()` |
| `mdaa` | func | 3592 | `(i32) -> (i32 i32)` |
| `ZhPg` | func | 2962 | `(i32) -> (i32)` |
| `EkgX` | func | 2945 | `(i32) -> (i32)` |
| `kHZP` | func | 3593 | `(i32) -> (i32 i32)` |
| `nLdb` | func | 3008 | `(i32) -> (i32)` |
| `IHcy` | func | 3720 | `() -> ()` |
| `UgUE` | func | 3009 | `(i32 i32) -> ()` |
| `cv5C` | func | 878 | `(i32 i32) -> (i32)` |
| `jU7s` | func | 561 | `(i32 f64 i32) -> (i32)` |
| `l7mQ` | func | 2984 | `(i32) -> (i32)` |
| `w2fx` | func | 1032 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ZSea` | func | 3037 | `(i32 i32) -> ()` |
| `rG2E` | func | 2970 | `(i32) -> (i32)` |
| `kaU0` | func | 3549 | `(i32 i32) -> ()` |
| `Nh9V` | func | 2997 | `(i32 i32) -> (i32)` |
| `Jq3s` | func | 1692 | `(i32) -> (i32)` |
| `m3Mw` | func | 3006 | `(i32) -> (i32)` |
| `wULE` | func | 1684 | `(i32 i32) -> (i32)` |
| `snG4` | func | 2850 | `(i32 i32) -> ()` |
| `YTGe` | func | 3634 | `(i32 i32 i32 i32) -> ()` |
| `l1GA` | func | 2885 | `(i32 i32 f64) -> ()` |
| `AKZh` | func | 2987 | `(i32) -> (i32)` |
| `gaXa` | func | 1078 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tQPf` | func | 2966 | `(i32) -> (i32)` |
| `bwCF` | func | 3707 | `(i32 i32 i32) -> ()` |
| `AEwS` | func | 3729 | `(i32) -> ()` |
| `g4Gd` | func | 2961 | `(i32) -> (f64)` |
| `BIV4` | func | 2963 | `(i32) -> (i32)` |
| `yCFz` | func | 2578 | `(i32 i32) -> (i32)` |
| `hPMy` | func | 2447 | `(i32 f64 f64 f64) -> (i32)` |
| `R2cN` | func | 3777 | `(i32) -> ()` |
| `QAc5` | func | 2998 | `(i32 i32) -> (i32)` |
| `PpsV` | func | 2402 | `(i32 i32) -> ()` |
| `Pdgl` | func | 2985 | `(i32) -> (i32)` |
| `v45o` | func | 2542 | `(i32) -> (i32)` |
| `HFbm` | func | 3312 | `(i32) -> (i32)` |
| `S4AV` | func | 2057 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ArYx` | func | 3591 | `(i32) -> (i32 i32)` |
| `Jtnq` | func | 723 | `(i32 i32 i32) -> (i32)` |
| `ZvZq` | func | 1050 | `(i32 i32) -> (i32)` |
| `FeUt` | func | 2566 | `(i32 f64) -> (i32)` |
| `LIff` | func | 1542 | `(i32) -> (i32)` |
| `QS1t` | func | 3379 | `(i32) -> (i32)` |
| `UA7u` | func | 2362 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 912 · max 912
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2664776, `i32` = i32.const 2665812

## Functions

- 3,425 bodies · 4,820,399 code bytes · avg 1.4 KB
- instruction scan: 3,425 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 192 |
| <= 64 bytes | 123 |
| <= 128 bytes | 298 |
| <= 256 bytes | 445 |
| <= 512 bytes | 787 |
| <= 1024 bytes | 705 |
| <= 2048 bytes | 482 |
| <= 4096 bytes | 206 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 42 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 199,661 | 90,358 | local.get×26607, i32.const×9964, i32.load×5690, local.set×4950, local.tee×4665 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,294 | 52,641 | local.get×14865, i32.const×6208, i32.add×3096, local.set×2951, i32.load×2929 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,976 | 47,719 | local.get×14428, i32.const×5740, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,713 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,136 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1045, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,674 | 16,389 | local.get×4649, i32.const×2253, i32.load×1015, i32.add×768, local.set×735 |
| 6 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 29,529 | 14,197 | local.get×3815, i32.const×1909, local.set×729, br_if×646, i32.load×595 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,265 | 11,213 | local.get×2704, i32.const×1748, local.set×746, end×609, block×467 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 176 | 41,437 | 18,601 | local.get×5261, i32.const×2117, local.set×1038, br_if×937, i32.load×918 |
| 59 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×701 |
| 89 | `(i32 i32) -> (i32)` | 71 | 24,519 | 9,936 | local.get×2960, i32.const×1304, i64.store×566, local.set×561, i32.load×450 |
| 225 | `(i32 i32) -> ()` | 10 | 39,640 | 19,159 | local.get×6794, i32.load×1878, i32.const×1413, end×1218, i32.add×1087 |
| 252 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 836 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1876 | `(i32 i32) -> (i32)` | 180 | 63,206 | 22,466 | local.get×7809, i32.const×2653, i64.store×2603, i64.load×1550, i64.const×1273 |
| 2331 | `(i32 i32) -> ()` | 112 | 41,734 | 18,495 | local.get×5391, i32.const×1766, local.set×960, local.tee×785, end×708 |
| 2822 | `(i32 i32) -> ()` | 405 | 145,357 | 65,131 | local.get×18688, i32.const×8115, local.set×3861, i32.load×3167, end×2828 |
| 3359 | `(i32 i32 i32 i32) -> ()` | 135 | 27,166 | 12,338 | local.get×3643, i32.const×1377, local.tee×618, br_if×591, local.set×584 |
| 3360 | `(i32 i32) -> ()` | 81 | 38,665 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3384 | `(i32 i32) -> ()` | 157 | 35,193 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustb
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 644,359 |
| `i32.const` | 271,547 |
| `local.tee` | 117,143 |
| `local.set` | 113,238 |
| `i32.load` | 108,553 |
| `i32.add` | 103,175 |
| `end` | 93,760 |
| `br_if` | 76,262 |
| `i32.store` | 54,533 |
| `block` | 43,907 |
| `i64.store` | 40,097 |
| `i64.const` | 37,667 |
| `call` | 36,062 |
| `if` | 35,976 |
| `i64.load` | 29,474 |
| `i32.sub` | 28,415 |
| `br` | 27,306 |
| `i32.eqz` | 23,096 |
| `select` | 20,775 |
| `i32.and` | 19,979 |
| `i32.load8_u` | 19,872 |
| `i32.ne` | 18,994 |
| `i32.shl` | 18,975 |
| `i32.eq` | 16,673 |
| `i32.store8` | 15,739 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,425/3,425 (degraded: 0)
