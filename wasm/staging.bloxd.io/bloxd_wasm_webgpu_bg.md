# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `vzkonn.8dead62b` · analyzed 2026-12-30T02:01:14+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.68b0e2adaadc13c5aa3d.wasm
> 6,449,215 bytes (6.2 MB) · sha256 `4e8d2ea538cc1887…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,435,206 → 6,449,215 bytes (+14,009)
- defined functions 3,469 → 3,481
- code bytes 4,879,421 → 4,893,054
- data bytes 1,500,618 → 1,500,717
- name-section module id `2d17186d5df1da44.13494` → `62969e18aefc4446.13490`
- export signatures: +1 × `(i32) -> (i32 i32)`; +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)`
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
| name-section module id | `62969e18aefc4446.13490` |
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
| 0 | `LK2R.IMHd` | memory | `[128..14648]` |
| 0 | `LK2R.Fd3O` | func | `(i32) -> (i32)` |
| 1 | `LK2R.CQ4m` | func | `(i32) -> (f64)` |
| 2 | `LK2R.DRQP` | func | `(i32 i32) -> (i32)` |
| 3 | `LK2R.uAE1` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `LK2R.QBqQ` | func | `(i32) -> ()` |
| 5 | `LK2R.j7qJ` | func | `(i32) -> (i32)` |
| 6 | `LK2R.bIdm` | func | `(i32 i32 i32) -> ()` |
| 7 | `LK2R.eT7j` | func | `(i32) -> (i32)` |
| 8 | `LK2R.tO3P` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `LK2R.N6h2` | func | `(i32) -> (i32)` |
| 10 | `LK2R.Cb4Y` | func | `(i32 i32) -> ()` |
| 11 | `LK2R.Flhm` | func | `(i32 i32) -> ()` |
| 12 | `LK2R.L0ES` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `LK2R.j5J5` | func | `(i32 i32) -> (i32)` |
| 14 | `LK2R.uOiT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `LK2R.YGDp` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `LK2R.R7Oj` | func | `(i32) -> (i32)` |
| 17 | `LK2R.ufEy` | func | `(i32 i32) -> (i32)` |
| 18 | `LK2R.XrQt` | func | `(i32 i32) -> (i32)` |
| 19 | `LK2R.OdSA` | func | `(i32 i32) -> ()` |
| 20 | `LK2R.CyyR` | func | `(i32) -> (i32)` |
| 21 | `LK2R.DJNl` | func | `(i32) -> (i32)` |
| 22 | `LK2R.wQkY` | func | `(i32) -> (i32)` |
| 23 | `LK2R.XhIg` | func | `(i32 i32 i32) -> ()` |
| 24 | `LK2R.pj3S` | func | `(i32) -> (i32)` |
| 25 | `LK2R.Csjy` | func | `(i32 i32) -> (i32)` |
| 26 | `LK2R.qMuY` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `LK2R.JoAm` | func | `(i32 i32) -> (i32)` |
| 28 | `LK2R.pCJi` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `LK2R.khuF` | func | `(i32) -> (i32)` |
| 30 | `LK2R.sqlV` | func | `(i32) -> (i32)` |
| 31 | `LK2R.Ca4c` | func | `(i32) -> (i32)` |
| 32 | `LK2R.OMZ7` | func | `(i32) -> (i32)` |
| 33 | `LK2R.PFKD` | func | `(i32) -> (i32)` |
| 34 | `LK2R.EwKf` | func | `(i32) -> (i32)` |
| 35 | `LK2R.iGEG` | func | `() -> (i32)` |
| 36 | `LK2R.ci2o` | func | `(i32 i32 i32) -> ()` |
| 37 | `LK2R.QRlH` | func | `(i32 i32) -> (i32)` |
| 38 | `LK2R.f0J3` | func | `(i32) -> (i32)` |
| 39 | `LK2R.grfE` | func | `(i32) -> (i32)` |
| 40 | `LK2R.SXJY` | func | `(i32) -> ()` |
| 41 | `LK2R.aqlQ` | func | `(i32) -> (i32)` |
| 42 | `LK2R.yk8t` | func | `(i32) -> (i32)` |
| 43 | `LK2R.IfRj` | func | `(i32) -> ()` |
| 44 | `LK2R.GaVH` | func | `(i32) -> ()` |
| 45 | `LK2R.ZtTK` | func | `(i32 i32) -> ()` |
| 46 | `LK2R.O5VQ` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `LK2R.DOgJ` | func | `(i32) -> ()` |
| 48 | `LK2R.BzOA` | func | `(i32) -> ()` |
| 49 | `LK2R.kE4Z` | func | `() -> (i32)` |
| 50 | `LK2R.WoLM` | func | `(i32 i32) -> (i32)` |
| 51 | `LK2R.tLyV` | func | `(i32 i32) -> (i32)` |
| 52 | `LK2R.G20B` | func | `(i32) -> (i32)` |
| 53 | `LK2R.Ao5k` | func | `(i32) -> (i32)` |
| 54 | `LK2R.lLRb` | func | `(i32) -> (i32)` |
| 55 | `LK2R.LboO` | func | `(i32 i32) -> ()` |
| 56 | `LK2R.y3w8` | func | `(i32) -> (i32)` |
| 57 | `LK2R.RZF7` | func | `(i32) -> ()` |
| 58 | `LK2R.xWpQ` | func | `(i32 i32) -> (i32)` |
| 59 | `LK2R.tZSm` | func | `(i32) -> (i32)` |
| 60 | `LK2R.kOdW` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `LK2R.UOOJ` | func | `(i32) -> (i32)` |
| 62 | `LK2R.YXzk` | func | `(i32 i32) -> ()` |
| 63 | `LK2R.b5fh` | func | `(i32 i32) -> (i32)` |
| 64 | `LK2R.KkjK` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `LK2R.HaRC` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `LK2R.GgiD` | func | `(i32) -> (i32)` |
| 67 | `LK2R.yKHo` | func | `(i32 i32) -> (i32)` |
| 68 | `LK2R.ASPW` | func | `(i32 i32 i32) -> ()` |
| 69 | `LK2R.Hq9J` | func | `(i32 i32) -> ()` |
| 70 | `LK2R.TELV` | func | `(i32) -> (i32)` |
| 71 | `LK2R.vsLN` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `LK2R.BYrp` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `LK2R.Qthh` | func | `(i32) -> ()` |
| 74 | `LK2R.ESff` | func | `(i32 i32 i32) -> ()` |
| 75 | `LK2R.GKih` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `LK2R.YWgC` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `LK2R.LJIR` | func | `(i32 i32 f64) -> ()` |
| 78 | `LK2R.npgc` | func | `(i32) -> (i32)` |
| 79 | `LK2R.bJIC` | func | `(i32 i32) -> ()` |
| 80 | `LK2R.gEMY` | func | `(i32 i32 i32) -> ()` |
| 81 | `LK2R.blTg` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `LK2R.D6d1` | func | `(i32 i32) -> ()` |
| 83 | `LK2R.hwN0` | func | `(i32 i32 i32) -> ()` |
| 84 | `LK2R.U0iK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `LK2R.N2m2` | func | `(i32) -> ()` |
| 86 | `LK2R.reAA` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `LK2R.jbBu` | func | `(i32 i32 i32) -> ()` |
| 88 | `LK2R.GSjW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `LK2R.eFI4` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `LK2R.kJou` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `LK2R.iy4I` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `LK2R.kumA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `LK2R.hY8M` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `LK2R.tmvr` | func | `(i32 i32 i32) -> ()` |
| 95 | `LK2R.O4DY` | func | `(i32) -> ()` |
| 96 | `LK2R.RpIQ` | func | `(i32) -> (i32)` |
| 97 | `LK2R.Ps6u` | func | `(i32 i32) -> (i32)` |
| 98 | `LK2R.wFKn` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `LK2R.JcJI` | func | `(i32 i32 i32) -> ()` |
| 100 | `LK2R.Tnc2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `LK2R.JKsA` | func | `() -> (f64)` |
| 102 | `LK2R.yeiw` | func | `() -> (f64)` |
| 103 | `LK2R.YdE4` | func | `(i32 i32) -> ()` |
| 104 | `LK2R.cKfj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `LK2R.I7iC` | func | `(i32) -> (i32)` |
| 106 | `LK2R.IleP` | func | `(i32) -> (i32)` |
| 107 | `LK2R.A4AU` | func | `(i32) -> (i32)` |
| 108 | `LK2R.VXoK` | func | `() -> (i32)` |
| 109 | `LK2R.HTSC` | func | `() -> (i32)` |
| 110 | `LK2R.IlOW` | func | `() -> (i32)` |
| 111 | `LK2R.MDJ6` | func | `() -> (i32)` |
| 112 | `LK2R.Mlb4` | func | `(i32 i32) -> (i32)` |
| 113 | `LK2R.wJmI` | func | `(i32) -> ()` |
| 114 | `LK2R.NnzN` | func | `(i32 i32) -> (i32)` |
| 115 | `LK2R.VCPx` | func | `(i32) -> (i32)` |
| 116 | `LK2R.vOwa` | func | `() -> (f64)` |
| 117 | `LK2R.pgzC` | func | `(i32 i32) -> (i32)` |
| 118 | `LK2R.YRjQ` | func | `(i32) -> (i32)` |
| 119 | `LK2R.wOWc` | func | `(i32 i32) -> ()` |
| 120 | `LK2R.zTAP` | func | `(i32 i32) -> ()` |
| 121 | `LK2R.StDb` | func | `(i32 i32) -> ()` |
| 122 | `LK2R.bKXK` | func | `(i32 f32) -> ()` |
| 123 | `LK2R.I5fC` | func | `(i32 f32) -> ()` |
| 124 | `LK2R.eUrs` | func | `(i32 i32) -> ()` |
| 125 | `LK2R.xmj7` | func | `(i32 i32) -> ()` |
| 126 | `LK2R.EvaK` | func | `(i32 i32) -> ()` |
| 127 | `LK2R.XLS3` | func | `(i32 i32) -> ()` |
| 128 | `LK2R.jlIX` | func | `(i32 i32 i32) -> ()` |
| 129 | `LK2R.izSx` | func | `(i32 i32) -> (i32)` |
| 130 | `LK2R.mebE` | func | `(i32 i32) -> (i32)` |
| 131 | `LK2R.tJI0` | func | `(i32 i32) -> ()` |
| 132 | `LK2R.cLgE` | func | `(i32 i32) -> ()` |
| 133 | `LK2R.IEl4` | func | `(i32 i32) -> ()` |
| 134 | `LK2R.f593` | func | `(i32 i32) -> ()` |
| 135 | `LK2R.Quw1` | func | `(i32 f64) -> ()` |
| 136 | `LK2R.OKZJ` | func | `(i32 f64) -> ()` |
| 137 | `LK2R.a7k1` | func | `(i32 i32) -> ()` |
| 138 | `LK2R.QMYO` | func | `(i32 i32 i32) -> ()` |
| 139 | `LK2R.Qoyr` | func | `(i32 i32) -> ()` |
| 140 | `LK2R.Tvy1` | func | `(i32 i32) -> (i32)` |
| 141 | `LK2R.sco2` | func | `(i32 i32 i32) -> ()` |
| 142 | `LK2R.UT5C` | func | `(i32 i32 i32) -> ()` |
| 143 | `LK2R.xOGU` | func | `(i32 i32) -> (i32)` |
| 144 | `LK2R.JEF4` | func | `(i32 i32) -> (i32)` |
| 145 | `LK2R.tTNA` | func | `(i32 i32 i32) -> ()` |
| 146 | `LK2R.HGyI` | func | `(i32 i32 i32) -> ()` |
| 147 | `LK2R.Uold` | func | `(i32 i32) -> (i32)` |
| 148 | `LK2R.b4Vh` | func | `(i32 i32) -> (i32)` |
| 149 | `LK2R.Cv3P` | func | `(i32) -> (i32)` |
| 150 | `LK2R.BYm9` | func | `(i32) -> (i32)` |
| 151 | `LK2R.wiLz` | func | `(i32 i32) -> ()` |
| 152 | `LK2R.DygN` | func | `(i32 i32) -> ()` |
| 153 | `LK2R.ZvEj` | func | `(i32 i32) -> ()` |
| 154 | `LK2R.a5g7` | func | `(i32 i32) -> ()` |
| 155 | `LK2R.utUd` | func | `(i32 i32) -> ()` |
| 156 | `LK2R.K1nL` | func | `(i32 i32) -> ()` |
| 157 | `LK2R.ySQc` | func | `(i32 i32) -> ()` |
| 158 | `LK2R.owv5` | func | `(i32 f64) -> ()` |
| 159 | `LK2R.jrUB` | func | `(i32 i32) -> ()` |
| 160 | `LK2R.KZAv` | func | `(i32 i32) -> ()` |
| 161 | `LK2R.u6cP` | func | `(i32 i32) -> ()` |
| 162 | `LK2R.cDYW` | func | `(i32 i32) -> ()` |
| 163 | `LK2R.NYs8` | func | `(i32 i32) -> ()` |
| 164 | `LK2R.oyXz` | func | `(i32 i32) -> ()` |
| 165 | `LK2R.GEnE` | func | `(i32 i32) -> ()` |
| 166 | `LK2R.WHYY` | func | `(i32 i32) -> ()` |
| 167 | `LK2R.XjjZ` | func | `(i32 i32) -> ()` |
| 168 | `LK2R.K4gr` | func | `(i32 i32 i32) -> ()` |
| 169 | `LK2R.UGRp` | func | `(i32 i32 i32) -> ()` |
| 170 | `LK2R.swJM` | func | `(i32 i32) -> (i32)` |
| 171 | `LK2R.jNhj` | func | `(i32 i32) -> ()` |
| 172 | `LK2R.kg9D` | func | `(i32 i32) -> ()` |
| 173 | `LK2R.gzWg` | func | `(i32 f64) -> ()` |
| 174 | `LK2R.LvHy` | func | `(i32 i32) -> ()` |
| 175 | `LK2R.KZ3g` | func | `(i32 i32) -> ()` |
| 176 | `LK2R.isrp` | func | `(i32 i32) -> ()` |
| 177 | `LK2R.xSjX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `LK2R.F2rC` | func | `(i32 i32) -> ()` |
| 179 | `LK2R.OArW` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `LK2R.Cxw9` | func | `(i32 f64) -> ()` |
| 181 | `LK2R.lRj4` | func | `(i32 f64) -> ()` |
| 182 | `LK2R.pl4k` | func | `(i32 f64) -> ()` |
| 183 | `LK2R.nG6C` | func | `(i32 f64) -> ()` |
| 184 | `LK2R.XdAU` | func | `(i32 i32) -> ()` |
| 185 | `LK2R.LNSy` | func | `(i32 i32) -> ()` |
| 186 | `LK2R.sF61` | func | `(i32 i32) -> ()` |
| 187 | `LK2R.ejx6` | func | `(i32 i32) -> ()` |
| 188 | `LK2R.gVJP` | func | `(i32 i32) -> ()` |
| 189 | `LK2R.jHQn` | func | `(i32 i32 i32) -> ()` |
| 190 | `LK2R.yBj9` | func | `(i32 i32) -> ()` |
| 191 | `LK2R.eiJw` | func | `(i32 f32) -> ()` |
| 192 | `LK2R.ZI5M` | func | `(i32 i32) -> ()` |
| 193 | `LK2R.r4Dn` | func | `(i32 i32) -> ()` |
| 194 | `LK2R.dFpW` | func | `(i32 i32) -> ()` |
| 195 | `LK2R.R2En` | func | `(i32 i32) -> ()` |
| 196 | `LK2R.mPub` | func | `(i32 i32) -> ()` |
| 197 | `LK2R.DT5P` | func | `(i32 i32) -> ()` |
| 198 | `LK2R.blTk` | func | `(i32 i32) -> ()` |
| 199 | `LK2R.eKEO` | func | `(i32 i32) -> ()` |
| 200 | `LK2R.UWIf` | func | `(i32 i32) -> ()` |
| 201 | `LK2R.UrAE` | func | `(i32 i32) -> ()` |
| 202 | `LK2R.JGOI` | func | `(i32 i32) -> ()` |
| 203 | `LK2R.Gxrn` | func | `(i32 i32) -> ()` |
| 204 | `LK2R.fmzJ` | func | `(i32 i32) -> (i32)` |
| 205 | `LK2R.LN79` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `LK2R.o9NK` | func | `(i32 i32) -> ()` |
| 207 | `LK2R.rlEB` | func | `(i32 i32 i32) -> ()` |
| 208 | `LK2R.vcaf` | func | `(i32 i32) -> (i32)` |
| 209 | `LK2R.RM3q` | func | `(i32) -> (i32)` |
| 210 | `LK2R.GV5i` | func | `(i32 i32) -> ()` |
| 211 | `LK2R.ExNJ` | func | `(i32 i32) -> ()` |
| 212 | `LK2R.El7M` | func | `(i32 i32) -> ()` |
| 213 | `LK2R.b2Zn` | func | `(i32 i32) -> ()` |
| 214 | `LK2R.MLje` | func | `(i32 i32) -> ()` |
| 215 | `LK2R.Tt9T` | func | `(i32 i32) -> ()` |
| 216 | `LK2R.JpvI` | func | `(i32 i32) -> ()` |
| 217 | `LK2R.UTfj` | func | `(i32 i32) -> ()` |
| 218 | `LK2R.ufd0` | func | `(i32) -> (i32)` |
| 219 | `LK2R.ZJHS` | func | `(i32 i32 i32) -> ()` |
| 220 | `LK2R.stvY` | func | `(i32 i32) -> ()` |
| 221 | `LK2R.Ukbq` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `LK2R.btjW` | func | `(i32 i32) -> ()` |
| 223 | `LK2R.iDnL` | func | `(i32) -> ()` |
| 224 | `LK2R.A4TC` | func | `(i32 i32) -> ()` |
| 225 | `LK2R.cgL5` | func | `(i32) -> (i32)` |
| 226 | `LK2R.PYJU` | func | `(i32 i32 i32) -> ()` |
| 227 | `LK2R.btbk` | func | `(i32 i32) -> ()` |
| 228 | `LK2R.NcZI` | func | `(i32 i32) -> ()` |
| 229 | `LK2R.ydxb` | func | `(i32 i32) -> ()` |
| 230 | `LK2R.sS02` | func | `(i32 i32) -> ()` |
| 231 | `LK2R.Ur5P` | func | `(i32 i32) -> (i32)` |
| 232 | `LK2R.wFD2` | func | `(i32 i32) -> ()` |
| 233 | `LK2R.Gfl1` | func | `(i32 i32) -> ()` |
| 234 | `LK2R.whnG` | func | `(i32 i32) -> ()` |
| 235 | `LK2R.vXoz` | func | `(i32 i32) -> ()` |
| 236 | `LK2R.RQDh` | func | `(i32 i32) -> ()` |
| 237 | `LK2R.PfCi` | func | `(i32 i32) -> ()` |
| 238 | `LK2R.BbZG` | func | `(i32 i32) -> ()` |
| 239 | `LK2R.WJws` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `LK2R.xRe0` | func | `(i32) -> (i32)` |
| 241 | `LK2R.hAzq` | func | `(i32) -> ()` |
| 242 | `LK2R.WfkA` | func | `(i32 f64) -> ()` |
| 243 | `LK2R.j1VY` | func | `(i32 i32) -> ()` |
| 244 | `LK2R.pnWL` | func | `(i32 i32) -> ()` |
| 245 | `LK2R.hIN6` | func | `(i32 i32 i32) -> ()` |
| 246 | `LK2R.xgpJ` | func | `(i32 i32) -> (i32)` |
| 247 | `LK2R.otT0` | func | `(i32 i32) -> ()` |
| 248 | `LK2R.ZxC8` | func | `(i32 i32) -> ()` |
| 249 | `LK2R.OltZ` | func | `(i32 i32) -> ()` |
| 250 | `LK2R.h8yR` | func | `(i32 i32 i32) -> ()` |
| 251 | `LK2R.bOYt` | func | `(i32 i32) -> ()` |
| 252 | `LK2R.kpXn` | func | `(i32 i32) -> ()` |
| 253 | `LK2R.MGfc` | func | `(i32 i32) -> ()` |
| 254 | `LK2R.PQFd` | func | `(i32 i32 i32) -> ()` |
| 255 | `LK2R.G2Ea` | func | `(i32 i32) -> ()` |
| 256 | `LK2R.A5OR` | func | `(i32 i32) -> ()` |
| 257 | `LK2R.yFdp` | func | `(i32 i32 i32) -> ()` |
| 258 | `LK2R.pyi0` | func | `(i32 i32) -> (i32)` |
| 259 | `LK2R.Nn1P` | func | `(i32 i32) -> ()` |
| 260 | `LK2R.yJ9n` | func | `(i32 i32 i32) -> ()` |
| 261 | `LK2R.CNwl` | func | `(i32 i32) -> ()` |
| 262 | `LK2R.ZyyL` | func | `(i32 f64) -> ()` |
| 263 | `LK2R.n2gJ` | func | `(i32 i32) -> ()` |
| 264 | `LK2R.AVve` | func | `(i32 f64) -> ()` |
| 265 | `LK2R.DDg4` | func | `(i32 i32 i32) -> ()` |
| 266 | `LK2R.ckhG` | func | `(i32 i32) -> ()` |
| 267 | `LK2R.o0N1` | func | `(i32 i32 i32) -> ()` |
| 268 | `LK2R.JrMS` | func | `(i32 i32) -> ()` |
| 269 | `LK2R.p7XC` | func | `(i32 i32) -> ()` |
| 270 | `LK2R.MTK7` | func | `(i32 i32) -> ()` |
| 271 | `LK2R.PSgX` | func | `(i32 i32 i32) -> ()` |
| 272 | `LK2R.nq2f` | func | `(i32 i32) -> ()` |
| 273 | `LK2R.lKnZ` | func | `(i32 i32) -> ()` |
| 274 | `LK2R.i0uy` | func | `(i32 i32) -> ()` |
| 275 | `LK2R.R7Ec` | func | `(i32 i32) -> ()` |
| 276 | `LK2R.G1eL` | func | `(i32 f32) -> ()` |
| 277 | `LK2R.mcMm` | func | `(i32 f32) -> ()` |
| 278 | `LK2R.DJT7` | func | `(i32 i32) -> ()` |
| 279 | `LK2R.pQaa` | func | `(i32 i32) -> ()` |
| 280 | `LK2R.qwJM` | func | `(i32 i32) -> ()` |
| 281 | `LK2R.rrer` | func | `(i32 i32) -> ()` |
| 282 | `LK2R.nrGR` | func | `(i32 i32) -> ()` |
| 283 | `LK2R.jAqZ` | func | `(i32 i32) -> ()` |
| 284 | `LK2R.jXoX` | func | `(i32 i32) -> ()` |
| 285 | `LK2R.ExxY` | func | `(i32 i32) -> ()` |
| 286 | `LK2R.Ag1f` | func | `(i32 i32) -> ()` |
| 287 | `LK2R.ulrq` | func | `(i32 i32) -> ()` |
| 288 | `LK2R.jzFp` | func | `(i32 i32) -> ()` |
| 289 | `LK2R.WL3t` | func | `(i32 i32) -> ()` |
| 290 | `LK2R.bHgf` | func | `(i32 i32) -> ()` |
| 291 | `LK2R.eO8E` | func | `(i32 i32) -> ()` |
| 292 | `LK2R.PyzS` | func | `(i32 i32) -> ()` |
| 293 | `LK2R.rJqJ` | func | `(i32 i32) -> ()` |
| 294 | `LK2R.iSPW` | func | `(i32 i32) -> ()` |
| 295 | `LK2R.XQpC` | func | `(i32 i32) -> ()` |
| 296 | `LK2R.OLi8` | func | `(i32 i32 i32) -> ()` |
| 297 | `LK2R.rQIV` | func | `(i32 i32 i32) -> ()` |
| 298 | `LK2R.wHMu` | func | `(i32 i32) -> ()` |
| 299 | `LK2R.V4MS` | func | `(i32 i32) -> ()` |
| 300 | `LK2R.yO6k` | func | `(i32 i32) -> ()` |
| 301 | `LK2R.CVyO` | func | `(i32 i32) -> ()` |
| 302 | `LK2R.wiDX` | func | `(i32 i32) -> ()` |
| 303 | `LK2R.oMSp` | func | `(i32 i32) -> ()` |
| 304 | `LK2R.Zq3r` | func | `(i32 i32) -> ()` |
| 305 | `LK2R.e1jd` | func | `(i32 i32) -> ()` |
| 306 | `LK2R.xgwt` | func | `(i32 i32) -> ()` |
| 307 | `LK2R.hl2n` | func | `(i32 i32) -> ()` |
| 308 | `LK2R.U8ch` | func | `(i32 i32) -> ()` |
| 309 | `LK2R.Zxb4` | func | `(i32 i32) -> (i32)` |
| 310 | `LK2R.V9wh` | func | `(i32 i32) -> ()` |
| 311 | `LK2R.X2TB` | func | `(i32 i32 i32) -> ()` |
| 312 | `LK2R.ZoOd` | func | `(i32 i32) -> ()` |
| 313 | `LK2R.Uxjx` | func | `(i32 i32) -> ()` |
| 314 | `LK2R.RCMH` | func | `(i32 i32) -> ()` |
| 315 | `LK2R.Cd2x` | func | `(i32 i32 i32) -> ()` |
| 316 | `LK2R.K4tP` | func | `(i32 i32) -> (i32)` |
| 317 | `LK2R.am8S` | func | `(i32 i32 i32) -> ()` |
| 318 | `LK2R.HyTS` | func | `(i32 i32 i32) -> ()` |
| 319 | `LK2R.rCJc` | func | `(i32 i32) -> ()` |
| 320 | `LK2R.M3uB` | func | `(i32 i32) -> ()` |
| 321 | `LK2R.Iwih` | func | `(i32 i32) -> ()` |
| 322 | `LK2R.YATm` | func | `(i32 i32) -> ()` |
| 323 | `LK2R.Luup` | func | `(i32 i32) -> (i32)` |
| 324 | `LK2R.U6Wf` | func | `(i32) -> (i32)` |
| 325 | `LK2R.Lfye` | func | `(i32) -> (i32)` |
| 326 | `LK2R.X42M` | func | `(i32) -> (i32)` |
| 327 | `LK2R.hUsG` | func | `(i32) -> (i32)` |
| 328 | `LK2R.OKgo` | func | `(i32) -> (i32)` |
| 329 | `LK2R.NAlI` | func | `(i32) -> (i32)` |
| 330 | `LK2R.dUMe` | func | `(i32) -> (i32)` |
| 331 | `LK2R.I8ZS` | func | `(i32) -> (i32)` |
| 332 | `LK2R.Rwn8` | func | `(i32) -> (i32)` |
| 333 | `LK2R.w6O2` | func | `(i32) -> (i32)` |
| 334 | `LK2R.i8y4` | func | `(i32) -> (i32)` |
| 335 | `LK2R.Xthm` | func | `(i32) -> (i32)` |
| 336 | `LK2R.bJpx` | func | `(i32) -> (i32)` |
| 337 | `LK2R.PjXp` | func | `(i32) -> (i32)` |
| 338 | `LK2R.aJGt` | func | `(i32) -> (f64)` |
| 339 | `LK2R.IOrb` | func | `(i32) -> (f64)` |
| 340 | `LK2R.w8Em` | func | `(i32) -> (i32)` |
| 341 | `LK2R.HbTX` | func | `(i32) -> (f64)` |
| 342 | `LK2R.qH6z` | func | `(i32) -> (i32)` |
| 343 | `LK2R.okls` | func | `(i32) -> (i32)` |
| 344 | `LK2R.DhTc` | func | `(i32) -> (i32)` |
| 345 | `LK2R.SwKs` | func | `(i32) -> (i32)` |
| 346 | `LK2R.E8ok` | func | `(i32) -> (i32)` |
| 347 | `LK2R.f8u0` | func | `(i32) -> (i32)` |
| 348 | `LK2R.WudE` | func | `(i32) -> (i32)` |
| 349 | `LK2R.hKDR` | func | `(i32) -> (i32)` |
| 350 | `LK2R.NQ5m` | func | `(i32) -> (i32)` |
| 351 | `LK2R.GY6l` | func | `(i32) -> (i32)` |
| 352 | `LK2R.vYOj` | func | `(i32) -> (i32)` |
| 353 | `LK2R.LOny` | func | `(i32) -> (i32)` |
| 354 | `LK2R.ulca` | func | `(i32) -> (i32)` |
| 355 | `LK2R.Bdg8` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `LK2R.he4l` | func | `() -> (i32)` |
| 357 | `LK2R.kUlq` | func | `(i32 i32) -> ()` |
| 358 | `LK2R.j4KT` | func | `(i32 i32 i32) -> ()` |
| 359 | `LK2R.m8Ct` | func | `(i32 i32 i32) -> ()` |
| 360 | `LK2R.b8mJ` | func | `(i32 i32) -> (i32)` |
| 361 | `LK2R.BkvS` | func | `(i32) -> (i32)` |
| 362 | `LK2R.jhO6` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `LK2R.rXIX` | func | `(i32) -> ()` |
| 364 | `LK2R.NDcD` | func | `(i32) -> (i32)` |
| 365 | `LK2R.ZBvE` | func | `(i32 i32) -> ()` |
| 366 | `LK2R.aPvO` | func | `(i32) -> (i32)` |
| 367 | `LK2R.UcbS` | func | `(i32) -> (i32)` |
| 368 | `LK2R.gU4T` | func | `(i32) -> (i32)` |
| 369 | `LK2R.APif` | func | `(i32) -> (i32)` |
| 370 | `LK2R.kaH5` | func | `(i32 i32) -> ()` |
| 371 | `LK2R.pGoj` | func | `(i32 i32) -> ()` |
| 372 | `LK2R.mdkm` | func | `(i32 i32) -> ()` |
| 373 | `LK2R.bpV2` | func | `(i32 i32) -> ()` |
| 374 | `LK2R.PcAs` | func | `(i32 i32) -> ()` |
| 375 | `LK2R.d5yQ` | func | `(i32 i32) -> ()` |
| 376 | `LK2R.m6gI` | func | `(i32 i32) -> ()` |
| 377 | `LK2R.A142` | func | `(i32 i32 i32) -> ()` |
| 378 | `LK2R.OFIN` | func | `(i32 i32) -> ()` |
| 379 | `LK2R.mECz` | func | `(i32 i32) -> (i32)` |
| 380 | `LK2R.HP1p` | func | `(i32) -> (i32)` |
| 381 | `LK2R.XdPy` | func | `(i32) -> (i32)` |
| 382 | `LK2R.alQZ` | func | `(i32 i32) -> ()` |
| 383 | `LK2R.NKpq` | func | `(i32) -> (i32)` |
| 384 | `LK2R.nBTy` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `LK2R.Ezkq` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `LK2R.NnlL` | func | `(i32 i32) -> ()` |
| 387 | `LK2R.KugQ` | func | `(i32) -> (i32)` |
| 388 | `LK2R.ezLM` | func | `(i32) -> (i32)` |
| 389 | `LK2R.Qm5h` | func | `(i32) -> (i32)` |
| 390 | `LK2R.GI1j` | func | `(i32) -> (i32)` |
| 391 | `LK2R.qecG` | func | `(i32) -> (i32)` |
| 392 | `LK2R.fwjp` | func | `(i32) -> (i32)` |
| 393 | `LK2R.jBZc` | func | `(i32 i32) -> ()` |
| 394 | `LK2R.uZvr` | func | `(i32 i32) -> (i32)` |
| 395 | `LK2R.J0x8` | func | `(i32 i32) -> (i32)` |
| 396 | `LK2R.RMot` | func | `(i32 i32) -> (i32)` |
| 397 | `LK2R.I0JZ` | func | `(i32 i32) -> (i32)` |
| 398 | `LK2R.HTr2` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `N0GO` | func | 1139 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RtSo` | func | 1859 | `(i32 i32) -> (i32)` |
| `urSw` | func | 3017 | `(i32) -> (i32)` |
| `Fy1Q` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `gYK6` | func | 925 | `(i32 i32 i32 i32) -> (i32)` |
| `kXrW` | func | 2665 | `(i32 i32) -> (i32)` |
| `Q2rG` | func | 2934 | `(i32 i32 f64) -> ()` |
| `vQrr` | func | 2845 | `(i32 i32) -> (i32)` |
| `Rxf4` | func | 3018 | `(i32) -> (i32)` |
| `hke7` | func | 751 | `(i32 i32) -> (i32)` |
| `wI1w` | func | 3376 | `(i32) -> (i32)` |
| `KlqB` | func | 3783 | `() -> ()` |
| `M4CF` | func | 3871 | `() -> (i32)` |
| `ypoD` | func | 1942 | `(i32 i32) -> (i32)` |
| `g93P` | func | 2135 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Wwl2` | func | 2589 | `(i32) -> (i32)` |
| `tF23` | func | 3237 | `(i32 i32) -> ()` |
| `gqhy` | func | 3029 | `(i32) -> ()` |
| `CWQq` | func | 3427 | `(i32) -> (i32)` |
| `GLAS` | func | 2264 | `(i32 i32 i32 i32) -> (i32)` |
| `ffrN` | func | 2387 | `(i32) -> (i32)` |
| `wp2w` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `MZZX` | func | 3856 | `() -> (i32)` |
| `ntdI` | func | 3145 | `() -> (i32)` |
| `kU1j` | func | 1062 | `(i32 i32) -> (i32)` |
| `AxZo` | func | 1790 | `(i32 i32 i32 i32) -> ()` |
| `ZXMp` | func | 2006 | `(i32 i32 i32 i32) -> (i32)` |
| `l5Ts` | func | 2540 | `(i32 i32 f64) -> ()` |
| `P7ks` | func | 894 | `(i32 i32) -> (i32)` |
| `QUGX` | func | 3627 | `(i32 i32 i32) -> (i32 i32)` |
| `xKY1` | func | 1091 | `(i32 i32) -> (i32)` |
| `tKnG` | func | 2756 | `(i32 i32 i32 i32 i32) -> ()` |
| `KtsD` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `qNkk` | func | 2410 | `(i32) -> (i32)` |
| `EQuy` | func | 1686 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `WxIA` | func | 2298 | `(i32 i32) -> ()` |
| `W7vN` | func | 2328 | `(i32) -> ()` |
| `jFK6` | func | 2411 | `(i32 i32 i32 i32) -> ()` |
| `m28K` | func | 3865 | `() -> (i32)` |
| `GhAq` | func | 3655 | `(i32) -> (i32 i32)` |
| `jJon` | func | 2245 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `iQ60` | func | 3638 | `(i32 i32) -> (i32 i32)` |
| `zB1Z` | func | 3641 | `(i32 i32) -> (i32 i32)` |
| `zSv8` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `WY2d` | func | 3045 | `(i32) -> (i32)` |
| `sqPt` | func | 3014 | `(i32) -> (i32)` |
| `JgCZ` | global | 1 | `` |
| `VclL` | func | 3600 | `(i32 i32 i32 i32) -> (i32)` |
| `JYLu` | func | 1563 | `(i32) -> (i32)` |
| `c1Pw` | func | 1488 | `(i32 i32 i32 i32) -> (i32)` |
| `crFi` | func | 3010 | `(i32) -> (f64)` |
| `Ngbv` | func | 1989 | `(i32 i32 i32 i32 i32) -> ()` |
| `LHWK` | func | 853 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EPhV` | func | 1586 | `(i32) -> ()` |
| `qw8q` | func | 2238 | `(i32 f64) -> (f64)` |
| `REOc` | func | 3013 | `(i32) -> (i32)` |
| `kXKg` | func | 3055 | `(i32) -> (i32)` |
| `A909` | func | 3570 | `() -> ()` |
| `Lk3I` | func | 3654 | `(i32) -> (i32 i32)` |
| `Tphi` | func | 3032 | `(i32) -> (i32)` |
| `Jxv0` | func | 1826 | `(i32 i32) -> (i32)` |
| `YGiA` | func | 3593 | `(i32 i32) -> (i32)` |
| `RSd0` | func | 2493 | `(i32 f64 f64 f64) -> (i32)` |
| `hJog` | func | 3670 | `() -> (i32 i32)` |
| `bEWs` | func | 2476 | `(i32 f64) -> (i32)` |
| `zOG6` | func | 1873 | `(i32 i32 i32) -> (i32)` |
| `TT4B` | func | 2933 | `(i32) -> (i32)` |
| `H2Eo` | func | 2844 | `(i32 i32) -> (i32)` |
| `JNzR` | global | 2 | `` |
| `GzO1` | func | 3642 | `(i32 i32) -> (i32 i32)` |
| `P2OG` | func | 2784 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `AxxE` | func | 1545 | `(i32) -> (i32)` |
| `ySwa` | func | 1860 | `(i32 i32) -> (i32)` |
| `KoiV` | func | 1590 | `(i32 i32) -> (i32)` |
| `cwc8` | func | 1715 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lSX5` | func | 3397 | `(i32) -> ()` |
| `x55p` | func | 3360 | `(i32) -> (i32)` |
| `lY3r` | func | 3222 | `(i32 i32) -> ()` |
| `GgMN` | func | 2880 | `(i32 i32) -> (i32)` |
| `Kq4d` | func | 1898 | `(i32 i32 i32 i32) -> (i32)` |
| `uEa1` | func | 3672 | `() -> (i32 i32)` |
| `LkTJ` | func | 2515 | `(i32 i32) -> ()` |
| `ahsB` | func | 2162 | `(i32 i32) -> (i32)` |
| `MAup` | func | 3657 | `(i32) -> (i32 i32)` |
| `luM0` | func | 3105 | `(i32) -> ()` |
| `me25` | func | 2617 | `(i32 f64) -> (i32)` |
| `FW02` | func | 2691 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Zo35` | func | 3448 | `(i32) -> (f64)` |
| `vEao` | func | 3650 | `(i32) -> (i32 i32)` |
| `GJyL` | func | 3005 | `() -> (i32)` |
| `hqia` | func | 3781 | `(i32) -> ()` |
| `CUbI` | func | 2042 | `(i32) -> ()` |
| `d8IH` | func | 1817 | `(i32 i32 i32 i32) -> (i32)` |
| `awer` | func | 2788 | `(i32 i32) -> ()` |
| `ixTG` | func | 2909 | `(i32) -> (f64)` |
| `zcPu` | func | 883 | `(i32) -> (i32)` |
| `vJem` | func | 3033 | `(i32) -> (i32)` |
| `ivXn` | func | 3012 | `(i32) -> (i32)` |
| `BE3T` | func | 3123 | `(i32) -> ()` |
| `EU2Q` | func | 2993 | `(i32 i32) -> ()` |
| `TIbw` | func | 2846 | `(i32 i32) -> (i32)` |
| `dHcc` | func | 2955 | `(i32) -> (i32)` |
| `jLVk` | func | 3770 | `(i32 i32 i32) -> ()` |
| `N1jE` | func | 3035 | `(i32) -> (i32)` |
| `LaVk` | func | 2291 | `(i32 i32 f64 f64 f64) -> ()` |
| `SKE6` | func | 3834 | `() -> (f64)` |
| `LuAJ` | func | 2321 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `sSKL` | func | 1572 | `(i32) -> (i32)` |
| `Nfq2` | func | 1046 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `OZZS` | func | 1521 | `(i32 i32 i32) -> ()` |
| `qUPg` | func | 3034 | `(i32 i32) -> ()` |
| `grch` | func | 3652 | `(i32) -> (i32 i32)` |
| `HPUE` | func | 2312 | `(i32 i32) -> (i32)` |
| `jszR` | func | 1634 | `(i32 i32 i32) -> (i32)` |
| `qZA8` | func | 2759 | `(i32 i32) -> ()` |
| `NLus` | func | 1763 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `vgER` | func | 2516 | `(i32 i32) -> (i32)` |
| `ntDQ` | func | 1955 | `(i32 i32) -> ()` |
| `DZHl` | func | 2994 | `(i32) -> (i32)` |
| `Fo5U` | func | 3671 | `() -> (i32 i32)` |
| `qIxA` | func | 3386 | `(i32) -> (i32)` |
| `YIte` | func | 3795 | `(i32) -> ()` |
| `k4tu` | func | 3651 | `(i32) -> (i32 i32)` |
| `vDM8` | func | 3640 | `(i32 i32) -> (i32 i32)` |
| `LBLQ` | func | 2237 | `() -> (i32)` |
| `isfw` | func | 2718 | `(i32 f64) -> (i32)` |
| `an1P` | func | 3736 | `() -> (i32)` |
| `yQpr` | func | 3840 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `B4xV` | func | 3028 | `(i32 i32) -> ()` |
| `Kl2L` | func | 3353 | `(i32) -> (i32)` |
| `z7iK` | func | 842 | `(i32 i32) -> (i32)` |
| `sMaa` | func | 3698 | `(i32 i32 i32 i32) -> ()` |
| `hBua` | func | 1694 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `AWqE` | func | 2007 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ihqQ` | func | 3839 | `(i32) -> (i32)` |
| `jzX9` | func | 1959 | `(i32 f64 f64 f64) -> (i32)` |
| `HYmE` | func | 3606 | `(i32 i32) -> ()` |
| `gPOY` | func | 3046 | `(i32 i32) -> (i32)` |
| `VAxy` | func | 943 | `(i32 i32 i32) -> (i32)` |
| `vKgD` | func | 3087 | `(i32 i32) -> ()` |
| `MUnk` | func | 3653 | `(i32) -> (i32 i32)` |
| `On7c` | func | 1712 | `(i32 i32) -> (i32)` |
| `Q7fo` | func | 2091 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `XJYv` | func | 3015 | `(i32) -> (i32)` |
| `KT3w` | func | 3030 | `(i32 i32 i32) -> (i32)` |
| `tQPh` | func | 1369 | `(i32 i32) -> ()` |
| `M5ZQ` | func | 3656 | `(i32) -> (i32 i32)` |
| `Wovj` | func | 3058 | `(i32 i32) -> ()` |
| `bqL5` | func | 3870 | `() -> (i32)` |
| `High` | func | 1092 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ein0` | func | 1863 | `(i32 f64) -> (f64)` |
| `aV61` | func | 3643 | `(i32 i32) -> (i32 i32)` |
| `Hhs2` | func | 3056 | `(i32) -> (i32)` |
| `kKip` | func | 1544 | `(i32 i32 i32) -> (i32)` |
| `HpKT` | func | 3016 | `(i32) -> (i32)` |
| `QzFf` | func | 3669 | `() -> (i32 i32)` |
| `PVZt` | func | 3057 | `(i32) -> (i32)` |
| `YEJK` | func | 3047 | `(i32 i32) -> (i32)` |
| `AJsG` | func | 2146 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pUDW` | func | 2613 | `(i32 i32) -> ()` |
| `Ao8B` | func | 3019 | `(i32) -> (i32)` |
| `spju` | func | 732 | `(i32 i32 i32) -> (i32)` |
| `SPIh` | func | 2899 | `(i32 i32 i32 i32) -> (i32)` |
| `Ji21` | func | 930 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NoZB` | func | 3144 | `(i32 i32) -> ()` |
| `plIJ` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `P2Qb` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bE6f` | func | 2628 | `(i32 i32) -> (i32)` |
| `rWvZ` | func | 3709 | `(i32 i32 i32) -> ()` |
| `vZd3` | func | 3637 | `(i32 i32) -> (i32 i32)` |
| `Hfuq` | func | 1846 | `(i32 i32) -> (i32)` |
| `vQci` | func | 2847 | `(i32 i32) -> (i32)` |
| `VvZA` | func | 3011 | `(i32) -> (i32)` |
| `cs3x` | func | 3707 | `(i32 i32 i32) -> (i32)` |
| `DVC5` | func | 3639 | `(i32 i32) -> (i32 i32)` |
| `tyNK` | func | 2225 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `XYzk` | func | 1810 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RWMJ` | func | 1767 | `() -> (i32)` |
| `fOel` | func | 3240 | `(i32 i32 i32) -> (i32)` |
| `meUD` | func | 1620 | `(i32 i32) -> (i32)` |
| `LCIV` | func | 1111 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `cZCp` | func | 1487 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `rpGr` | func | 1687 | `(i32 f64 f64) -> (i32)` |
| `ILui` | func | 2450 | `(i32 i32) -> ()` |
| `yIIx` | func | 3792 | `(i32) -> ()` |
| `I2RS` | func | 1368 | `(i32 i32) -> (i32)` |
| `u2u5` | func | 3866 | `(f64) -> (f64)` |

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
