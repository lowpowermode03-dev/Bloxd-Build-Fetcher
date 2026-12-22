# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `txy4so.c1788b14` · analyzed 2026-12-23T03:01:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.bb8ff633f6f40c669023.wasm
> 5,510,730 bytes (5.3 MB) · sha256 `a2005c5d2d56906c…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,509,950 → 5,510,730 bytes (+780)
- data bytes 951,341 → 952,121
- name-section module id `38f1e0e46e6a9c91.11473` → `199941b4080e450e.11473` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/182 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,205 / 288 |
| Exports / imports | 182 / 289 |
| Code bytes (function bodies) | 4,504,273 (4.3 MB) |
| Total local variables | 34,299 |
| Instructions (scanable bodies) | 2,108,118 |
| Data segments / bytes | 4,570 / 952,121 |
| Element segments / entries | 1 / 798 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `199941b4080e450e.11473` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,605 | 187 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,266 | 3205 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,457 | 182 |
| 9 | element | 1,603 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,510,172 | 3205 |
| 11 | data | 989,049 | 4570 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `kCwj.WZzs` | memory | `[128..14648]` |
| 0 | `kCwj.y6xF` | func | `(i32) -> (f64)` |
| 1 | `kCwj.fTwa` | func | `(i32) -> (i32)` |
| 2 | `kCwj.aTjn` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `kCwj.UzOq` | func | `(i32) -> (i32)` |
| 4 | `kCwj.JfC4` | func | `(i32) -> ()` |
| 5 | `kCwj.nTTa` | func | `(i32 i32) -> ()` |
| 6 | `kCwj.LBfE` | func | `(i32 i32) -> ()` |
| 7 | `kCwj.yIsG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `kCwj.j6v2` | func | `(i32 i32) -> (i32)` |
| 9 | `kCwj.SdCE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `kCwj.tY56` | func | `(i32 i32) -> (i32)` |
| 11 | `kCwj.qhDn` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `kCwj.mpcW` | func | `(i32) -> (i32)` |
| 13 | `kCwj.eTyl` | func | `(i32 i32) -> (i32)` |
| 14 | `kCwj.Damy` | func | `(i32 i32) -> (i32)` |
| 15 | `kCwj.RgJ7` | func | `(i32 i32) -> ()` |
| 16 | `kCwj.LHZF` | func | `(i32) -> (i32)` |
| 17 | `kCwj.ch2V` | func | `(i32) -> (i32)` |
| 18 | `kCwj.z1XU` | func | `(i32) -> (i32)` |
| 19 | `kCwj.OJrx` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `kCwj.rkkU` | func | `(i32) -> ()` |
| 21 | `kCwj.dN3y` | func | `(i32 i32) -> ()` |
| 22 | `kCwj.APG2` | func | `(i32 i32) -> ()` |
| 23 | `kCwj.Ju6I` | func | `(i32 i32) -> (i32)` |
| 24 | `kCwj.cZro` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `kCwj.vR4m` | func | `(i32) -> (i32)` |
| 26 | `kCwj.tLhl` | func | `() -> (f64)` |
| 27 | `kCwj.siTe` | func | `(i32 i32) -> ()` |
| 28 | `kCwj.OnSU` | func | `(i32) -> (i32)` |
| 29 | `kCwj.FafB` | func | `(i32) -> (i32)` |
| 30 | `kCwj.ZViD` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `kCwj.t83C` | func | `(i32) -> (i32)` |
| 32 | `kCwj.b5QB` | func | `(i32) -> (i32)` |
| 33 | `kCwj.MnX2` | func | `(i32) -> (i32)` |
| 34 | `kCwj.eepb` | func | `(i32 i32) -> (i32)` |
| 35 | `kCwj.NcbF` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `kCwj.tHsW` | func | `(i32) -> (i32)` |
| 37 | `kCwj.Dc3J` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `kCwj.mluN` | func | `(i32) -> (i32)` |
| 39 | `kCwj.jRof` | func | `(i32 i32) -> ()` |
| 40 | `kCwj.r52D` | func | `(i32 i32) -> (i32)` |
| 41 | `kCwj.wmjV` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `kCwj.aAUm` | func | `(i32) -> (i32)` |
| 43 | `kCwj.Ht9d` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `kCwj.VIeX` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `kCwj.fDg9` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `kCwj.Uogj` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `kCwj.fCwp` | func | `() -> (i32)` |
| 48 | `kCwj.RaER` | func | `(i32) -> ()` |
| 49 | `kCwj.QTLW` | func | `(i32 i32 i32) -> ()` |
| 50 | `kCwj.KpgD` | func | `(i32 i32) -> ()` |
| 51 | `kCwj.EX43` | func | `(i32 i32) -> ()` |
| 52 | `kCwj.jSJL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `kCwj.CNco` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `kCwj.HELb` | func | `(i32 f32 f32) -> ()` |
| 55 | `kCwj.nw3o` | func | `(i32 f32 f32) -> ()` |
| 56 | `kCwj.tsBS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `kCwj.NFnX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `kCwj.k2Mw` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `kCwj.ZIhN` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `kCwj.sJlL` | func | `(i32 i32 i32) -> ()` |
| 61 | `kCwj.xMf9` | func | `(i32 i32 i32) -> ()` |
| 62 | `kCwj.x7NH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `kCwj.wExg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `kCwj.WJjt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `kCwj.XQ4s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `kCwj.phZp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `kCwj.L7By` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `kCwj.usPM` | func | `(i32) -> (i32)` |
| 69 | `kCwj.plvs` | func | `(i32) -> ()` |
| 70 | `kCwj.US7H` | func | `(i32) -> (i32)` |
| 71 | `kCwj.jCQ2` | func | `(i32 i32) -> (i32)` |
| 72 | `kCwj.i4Gk` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `kCwj.iVuo` | func | `(i32 i32 i32) -> ()` |
| 74 | `kCwj.HOXD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `kCwj.kiNi` | func | `() -> (f64)` |
| 76 | `kCwj.ID25` | func | `() -> (f64)` |
| 77 | `kCwj.S7tH` | func | `(i32 i32) -> ()` |
| 78 | `kCwj.y78S` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `kCwj.EnKf` | func | `(i32 i32 i32) -> ()` |
| 80 | `kCwj.vpUi` | func | `(i32 i32 i32) -> ()` |
| 81 | `kCwj.v6H1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `kCwj.scam` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `kCwj.LYuz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `kCwj.Xgts` | func | `(i32 i32) -> ()` |
| 85 | `kCwj.F25z` | func | `(i32 i32) -> ()` |
| 86 | `kCwj.fjg1` | func | `(i32 i32 i32) -> ()` |
| 87 | `kCwj.NQQR` | func | `(i32 i32 i32) -> ()` |
| 88 | `kCwj.asML` | func | `(i32) -> (i32)` |
| 89 | `kCwj.zHKv` | func | `(i32 i32) -> ()` |
| 90 | `kCwj.fqbK` | func | `(i32 i32) -> ()` |
| 91 | `kCwj.pioT` | func | `(i32 i32 i32) -> ()` |
| 92 | `kCwj.SZwM` | func | `(i32 i32 i32) -> ()` |
| 93 | `kCwj.u6L2` | func | `(i32) -> (i32)` |
| 94 | `kCwj.QFmr` | func | `(i32) -> (i32)` |
| 95 | `kCwj.djFz` | func | `(i32 i32) -> (i32)` |
| 96 | `kCwj.RPUV` | func | `(i32 i32) -> (i32)` |
| 97 | `kCwj.dLYm` | func | `(i32 i32) -> ()` |
| 98 | `kCwj.aJJt` | func | `(i32 i32) -> ()` |
| 99 | `kCwj.cZKh` | func | `(i32 i32 i32) -> ()` |
| 100 | `kCwj.J5EX` | func | `(i32 i32 i32) -> ()` |
| 101 | `kCwj.sZQc` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `kCwj.Njh7` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `kCwj.WY8V` | func | `(i32 i32 f32) -> ()` |
| 104 | `kCwj.ntVq` | func | `(i32 i32 f32) -> ()` |
| 105 | `kCwj.WKTT` | func | `(i32 i32 i32) -> ()` |
| 106 | `kCwj.iP46` | func | `(i32 i32 i32) -> ()` |
| 107 | `kCwj.Mmr4` | func | `(i32 i32 i32) -> ()` |
| 108 | `kCwj.h9U5` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `kCwj.LP0V` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `kCwj.x8hK` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `kCwj.trnY` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `kCwj.EE7f` | func | `(i32 i32) -> ()` |
| 113 | `kCwj.eeXZ` | func | `(i32 i32) -> ()` |
| 114 | `kCwj.R9PG` | func | `(i32 i32) -> ()` |
| 115 | `kCwj.hm81` | func | `(i32 i32) -> ()` |
| 116 | `kCwj.TeKB` | func | `(i32) -> (i32)` |
| 117 | `kCwj.LlVK` | func | `(i32) -> (i32)` |
| 118 | `kCwj.Uh7H` | func | `(i32) -> (i32)` |
| 119 | `kCwj.ObY9` | func | `(i32) -> (i32)` |
| 120 | `kCwj.O0s3` | func | `(i32 i32) -> ()` |
| 121 | `kCwj.YHNh` | func | `(i32 i32) -> ()` |
| 122 | `kCwj.w7bJ` | func | `(i32 i32) -> ()` |
| 123 | `kCwj.XG5t` | func | `(i32 i32) -> ()` |
| 124 | `kCwj.Ib0n` | func | `(i32 i32) -> (i32)` |
| 125 | `kCwj.B70D` | func | `(i32 i32) -> (i32)` |
| 126 | `kCwj.oz1P` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `kCwj.dr3U` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `kCwj.lDiH` | func | `(i32) -> (i32)` |
| 129 | `kCwj.XZYF` | func | `(i32) -> (i32)` |
| 130 | `kCwj.k7Zz` | func | `(i32 i32) -> ()` |
| 131 | `kCwj.Hzry` | func | `(i32 i32) -> ()` |
| 132 | `kCwj.QhLB` | func | `(i32) -> (i32)` |
| 133 | `kCwj.AXtw` | func | `(i32 i32) -> ()` |
| 134 | `kCwj.bwdC` | func | `(i32 i32) -> ()` |
| 135 | `kCwj.a87F` | func | `(i32 i32 i32) -> ()` |
| 136 | `kCwj.p4tA` | func | `(i32 i32 i32) -> ()` |
| 137 | `kCwj.TDzG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `kCwj.pNd7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `kCwj.fzXZ` | func | `(i32 i32) -> ()` |
| 140 | `kCwj.k5a4` | func | `(i32 i32 i32) -> ()` |
| 141 | `kCwj.ohVE` | func | `(i32 i32 i32) -> ()` |
| 142 | `kCwj.ko5W` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `kCwj.yra6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `kCwj.NF7I` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `kCwj.h4xC` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `kCwj.PtDl` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `kCwj.YHKO` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `kCwj.ZCTb` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `kCwj.jD7t` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `kCwj.U1yT` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `kCwj.NGjq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `kCwj.Nj0B` | func | `(i32) -> (i32)` |
| 153 | `kCwj.YTLT` | func | `(i32) -> (i32)` |
| 154 | `kCwj.EuzE` | func | `(i32) -> (i32)` |
| 155 | `kCwj.anWE` | func | `(i32) -> (i32)` |
| 156 | `kCwj.JPC8` | func | `() -> (i32)` |
| 157 | `kCwj.QXJF` | func | `() -> (i32)` |
| 158 | `kCwj.RzdA` | func | `() -> (i32)` |
| 159 | `kCwj.sNmM` | func | `() -> (i32)` |
| 160 | `kCwj.zMVi` | func | `(i32 i32) -> (i32)` |
| 161 | `kCwj.ggS3` | func | `(i32) -> ()` |
| 162 | `kCwj.v9k9` | func | `(i32 i32) -> (i32)` |
| 163 | `kCwj.juEk` | func | `(i32) -> (i32)` |
| 164 | `kCwj.uQDp` | func | `(i32) -> (i32)` |
| 165 | `kCwj.RYTt` | func | `(i32 i32) -> ()` |
| 166 | `kCwj.oBPX` | func | `(i32) -> (i32)` |
| 167 | `kCwj.oPPW` | func | `(i32 i32) -> ()` |
| 168 | `kCwj.biH2` | func | `(i32) -> (i32)` |
| 169 | `kCwj.zZD5` | func | `(i32) -> (i32)` |
| 170 | `kCwj.ReB7` | func | `(i32) -> ()` |
| 171 | `kCwj.z2nk` | func | `(i32 i32 i32) -> (i32)` |
| 172 | `kCwj.XHj8` | func | `(i32) -> (i32)` |
| 173 | `kCwj.KQmv` | func | `(i32) -> (i32)` |
| 174 | `kCwj.W2zB` | func | `(i32 i32) -> (i32)` |
| 175 | `kCwj.v4Ib` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `kCwj.ePgy` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `kCwj.FvWI` | func | `(i32) -> (i32)` |
| 178 | `kCwj.amso` | func | `(i32) -> (i32)` |
| 179 | `kCwj.nu0Q` | func | `(i32) -> (i32)` |
| 180 | `kCwj.EEG8` | func | `(i32) -> ()` |
| 181 | `kCwj.qXVB` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `kCwj.NTjE` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `kCwj.UnRE` | func | `(i32 i32) -> ()` |
| 184 | `kCwj.R5wv` | func | `(i32 i32 i32) -> ()` |
| 185 | `kCwj.EADR` | func | `(i32 i32) -> ()` |
| 186 | `kCwj.hMoV` | func | `(i32 i32 i32) -> ()` |
| 187 | `kCwj.Jhse` | func | `(i32 i32) -> ()` |
| 188 | `kCwj.fyTc` | func | `(i32 i32) -> ()` |
| 189 | `kCwj.xBj9` | func | `(i32 i32) -> ()` |
| 190 | `kCwj.oZeO` | func | `(i32 i32) -> ()` |
| 191 | `kCwj.uO3z` | func | `(i32) -> (i32)` |
| 192 | `kCwj.GDl9` | func | `(i32 i32) -> (i32)` |
| 193 | `kCwj.EWEt` | func | `(i32) -> ()` |
| 194 | `kCwj.Snnb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `kCwj.o3ED` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `kCwj.UesH` | func | `(i32 i32) -> ()` |
| 197 | `kCwj.VJw8` | func | `(i32 i32) -> ()` |
| 198 | `kCwj.CrcX` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `kCwj.EmT4` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `kCwj.p1N6` | func | `(i32 f32) -> ()` |
| 201 | `kCwj.n1Kf` | func | `(i32 f32) -> ()` |
| 202 | `kCwj.CZRQ` | func | `(i32 i32) -> ()` |
| 203 | `kCwj.fqf1` | func | `(i32 i32) -> ()` |
| 204 | `kCwj.bhOo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `kCwj.NlJb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `kCwj.SEBp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `kCwj.AUDc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `kCwj.iM4J` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `kCwj.YUBS` | func | `(i32) -> (i32)` |
| 210 | `kCwj.ga4r` | func | `(i32) -> (i32)` |
| 211 | `kCwj.oKjI` | func | `(i32 i32 i32) -> ()` |
| 212 | `kCwj.kVVA` | func | `(i32 i32 i32) -> ()` |
| 213 | `kCwj.JYKA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `kCwj.l2kw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `kCwj.UWtn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `kCwj.QQNj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `kCwj.qPZa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `kCwj.iK59` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `kCwj.O0Rf` | func | `(i32 i32) -> ()` |
| 220 | `kCwj.lUsX` | func | `(i32 i32) -> ()` |
| 221 | `kCwj.KxJp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `kCwj.glC8` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `kCwj.hso9` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `kCwj.YLxA` | func | `(i32) -> (i32)` |
| 225 | `kCwj.YdW0` | func | `(i32) -> (i32)` |
| 226 | `kCwj.Bfr8` | func | `(i32 i32) -> ()` |
| 227 | `kCwj.ouY1` | func | `(i32 i32) -> ()` |
| 228 | `kCwj.QvVB` | func | `(i32 i32 i32) -> ()` |
| 229 | `kCwj.Vrdh` | func | `(i32 i32 i32) -> ()` |
| 230 | `kCwj.oBbT` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `kCwj.zIF6` | func | `(i32) -> (i32)` |
| 232 | `kCwj.QtTd` | func | `(i32) -> (i32)` |
| 233 | `kCwj.p5pw` | func | `(i32 i32) -> ()` |
| 234 | `kCwj.Wygx` | func | `(i32 i32 i32) -> (i32)` |
| 235 | `kCwj.KstB` | func | `(i32 i32) -> ()` |
| 236 | `kCwj.VNmK` | func | `(i32 i32) -> ()` |
| 237 | `kCwj.a0Kd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 238 | `kCwj.XrQx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 239 | `kCwj.xg9r` | func | `(i32 i32 i32) -> ()` |
| 240 | `kCwj.v6j6` | func | `(i32 i32 i32) -> ()` |
| 241 | `kCwj.TKmx` | func | `(i32 i32) -> ()` |
| 242 | `kCwj.u1dT` | func | `(i32 i32) -> ()` |
| 243 | `kCwj.bONv` | func | `(i32 i32) -> ()` |
| 244 | `kCwj.BFA9` | func | `(i32 i32) -> ()` |
| 245 | `kCwj.c6aN` | func | `(i32 i32) -> ()` |
| 246 | `kCwj.DLO7` | func | `(i32 i32) -> ()` |
| 247 | `kCwj.Qxus` | func | `(i32 f32 f32) -> ()` |
| 248 | `kCwj.VCA8` | func | `(i32 f32 f32) -> ()` |
| 249 | `kCwj.IGwQ` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `kCwj.VArH` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `kCwj.dP01` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `kCwj.dX7X` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `kCwj.ktcN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `kCwj.NVt9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `kCwj.B5JW` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `kCwj.Hu63` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `kCwj.GhyM` | func | `(i32 i32 i32 i32) -> ()` |
| 258 | `kCwj.jNLr` | func | `(i32 i32) -> ()` |
| 259 | `kCwj.Fdvd` | func | `(i32 i32) -> ()` |
| 260 | `kCwj.yHxD` | func | `(i32 i32) -> ()` |
| 261 | `kCwj.e9KN` | func | `(i32 i32) -> ()` |
| 262 | `kCwj.R6tb` | func | `(i32 i32) -> ()` |
| 263 | `kCwj.OjA3` | func | `(i32 i32) -> ()` |
| 264 | `kCwj.T52x` | func | `(i32 i32) -> ()` |
| 265 | `kCwj.bZ4q` | func | `(i32 i32) -> ()` |
| 266 | `kCwj.pDN7` | func | `(i32) -> (i32)` |
| 267 | `kCwj.BmvE` | func | `(i32) -> (i32)` |
| 268 | `kCwj.OmVX` | func | `(i32) -> (i32)` |
| 269 | `kCwj.nM4b` | func | `(i32) -> (i32)` |
| 270 | `kCwj.fhJe` | func | `(i32) -> ()` |
| 271 | `kCwj.Ibf3` | func | `(i32 i32 i32 i32) -> ()` |
| 272 | `kCwj.rAlJ` | func | `(i32) -> ()` |
| 273 | `kCwj.OmNh` | func | `(i32) -> (i32)` |
| 274 | `kCwj.bD9n` | func | `(i32) -> (i32)` |
| 275 | `kCwj.wSRb` | func | `(i32 i32) -> ()` |
| 276 | `kCwj.pevI` | func | `(i32) -> ()` |
| 277 | `kCwj.Wb1A` | func | `(i32 i32) -> ()` |
| 278 | `kCwj.p4PC` | func | `(i32) -> (i32)` |
| 279 | `kCwj.hJ4w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `kCwj.mrBr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `kCwj.ERJT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `kCwj.WZog` | func | `(i32 i32) -> (i32)` |
| 283 | `kCwj.sjst` | func | `(i32 i32) -> (i32)` |
| 284 | `kCwj.Pe4N` | func | `(i32 i32) -> (i32)` |
| 285 | `kCwj.i5vq` | func | `(f64) -> (i32)` |
| 286 | `kCwj.YsHz` | func | `(i32 i32) -> (i32)` |
| 287 | `kCwj.jbuy` | func | `(i32 i32) -> (i32)` |

## Exports

182 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `n2Ib` | func | 1797 | `(i32) -> ()` |
| `hHsk` | func | 2736 | `(i32 i32) -> (i32)` |
| `CUPs` | func | 2341 | `(i32 f64) -> (i32)` |
| `kUXl` | func | 3302 | `() -> (i32 i32)` |
| `U52v` | func | 3303 | `() -> (i32 i32)` |
| `kgZp` | func | 3400 | `(i32) -> ()` |
| `IRXN` | func | 2735 | `(i32 i32) -> (i32)` |
| `tzmM` | func | 3240 | `(i32 i32) -> (i32)` |
| `Tgqk` | func | 3409 | `(i32) -> ()` |
| `aglr` | func | 3392 | `(i32 i32 i32) -> ()` |
| `L95X` | func | 1634 | `(i32 i32) -> (i32)` |
| `XYhi` | func | 3288 | `(i32) -> (i32 i32)` |
| `oO9U` | func | 1301 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `h4cM` | func | 2917 | `(i32 i32 i32) -> (i32)` |
| `BjpC` | func | 2812 | `(i32) -> ()` |
| `MGCx` | func | 2708 | `(i32) -> (i32)` |
| `z4us` | func | 2747 | `(i32 i32) -> ()` |
| `eGTI` | func | 1885 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NBsh` | func | 1837 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `B0Ds` | func | 3290 | `(i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `W8P3` | func | 1673 | `(i32 i32 i32 i32) -> (i32)` |
| `gD5j` | func | 3092 | `(i32) -> (i32)` |
| `R8Je` | func | 963 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `VC0R` | func | 2704 | `(i32) -> (f64)` |
| `GpKh` | func | 617 | `(i32 i32) -> (i32)` |
| `tLVa` | func | 1997 | `(i32 i32 i32 i32) -> (i32)` |
| `sQ8T` | func | 3252 | `(i32 i32) -> ()` |
| `CnfX` | func | 739 | `(f64) -> (f64)` |
| `MWNx` | func | 3055 | `(i32) -> (i32)` |
| `dpGF` | func | 1637 | `(i32 f64) -> (f64)` |
| `ifrv` | func | 2723 | `(i32) -> (i32)` |
| `sICp` | func | 3456 | `(i32) -> (i32)` |
| `g3Zb` | func | 1506 | `(i32 i32) -> (i32)` |
| `AmGj` | func | 988 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TUDq` | func | 2778 | `(i32 i32) -> ()` |
| `AWIu` | func | 2031 | `(i32 i32) -> ()` |
| `pF6S` | func | 1691 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TKTg` | func | 716 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dIUA` | func | 3483 | `() -> (i32)` |
| `wp7L` | func | 2435 | `(i32 f64) -> (i32)` |
| `S7MJ` | func | 2551 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `J45q` | func | 750 | `(i32 i32) -> (i32)` |
| `Ohpp` | func | 2555 | `(i32 i32) -> (i32)` |
| `JKHK` | func | 1603 | `(i32 i32) -> (i32)` |
| `VDq1` | func | 3031 | `(i32) -> (i32)` |
| `WjQ4` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `fWkU` | func | 1368 | `(i32) -> (i32)` |
| `qYw0` | func | 2722 | `(i32) -> (i32)` |
| `ym9F` | func | 2410 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VkcS` | func | 2024 | `(i32 i32 f64 f64 f64) -> ()` |
| `revq` | func | 2699 | `() -> (i32)` |
| `X5y0` | func | 3336 | `(i32 i32) -> ()` |
| `ilze` | func | 2686 | `(i32 i32) -> ()` |
| `JBbH` | func | 2604 | `(i32 i32) -> ()` |
| `sVjc` | func | 2634 | `(i32 i32 f64) -> ()` |
| `S6Wq` | func | 2712 | `(i32) -> (i32)` |
| `zTlw` | func | 947 | `(i32 i32) -> (i32)` |
| `yZBG` | func | 3325 | `(i32 i32 i32 i32) -> ()` |
| `G1BY` | func | 1633 | `(i32 i32) -> (i32)` |
| `tkOx` | func | 921 | `(i32 i32) -> (i32)` |
| `Hhdx` | func | 3246 | `(i32 i32 i32 i32) -> (i32)` |
| `ZGJv` | func | 3111 | `(i32) -> (f64)` |
| `OiB5` | func | 2746 | `(i32) -> (i32)` |
| `WW71` | func | 3220 | `() -> ()` |
| `NAki` | func | 1186 | `(i32 i32) -> (i32)` |
| `lsuN` | func | 799 | `(i32 i32 i32) -> (i32)` |
| `G1cJ` | func | 778 | `(i32 i32 i32 i32) -> (i32)` |
| `w7J3` | func | 2050 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `yCXO` | func | 2725 | `(i32) -> (i32)` |
| `aTP0` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `I5DK` | func | 2258 | `(i32 i32 f64) -> ()` |
| `mBbL` | func | 1488 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xPux` | func | 2056 | `(i32) -> ()` |
| `jtRR` | func | 2710 | `(i32) -> (i32)` |
| `TVUT` | func | 2603 | `(i32 i32 i32 i32) -> (i32)` |
| `CiBo` | func | 2353 | `(i32 i32) -> (i32)` |
| `fXU4` | func | 705 | `(i32 i32) -> (i32)` |
| `jpam` | func | 3025 | `(i32) -> (i32)` |
| `RqMS` | func | 2231 | `(i32 i32) -> ()` |
| `cEQt` | func | 2687 | `(i32) -> (i32)` |
| `ecbT` | func | 1595 | `(i32 i32 i32 i32) -> (i32)` |
| `eGMk` | func | 2719 | `(i32 i32) -> ()` |
| `j3xG` | func | 1435 | `(i32 i32 i32) -> (i32)` |
| `kxSj` | func | 2556 | `(i32 i32) -> (i32)` |
| `kUEN` | func | 2793 | `(i32) -> ()` |
| `t7dz` | func | 1187 | `(i32 i32) -> ()` |
| `pgbA` | func | 2724 | `(i32 i32) -> ()` |
| `Oq7C` | func | 3271 | `(i32 i32 i32) -> (i32 i32)` |
| `Uc02` | func | 2558 | `(i32 i32) -> (i32)` |
| `i4Lh` | func | 3290 | `(i32) -> (i32 i32)` |
| `JgDB` | func | 2711 | `(i32) -> (i32)` |
| `nIJl` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `b4rS` | func | 1622 | `(i32 i32) -> (i32)` |
| `byod` | func | 1354 | `(i32 i32 i32) -> (i32)` |
| `D974` | func | 3335 | `(i32 i32 i32) -> ()` |
| `qGg8` | func | 3482 | `() -> (i32)` |
| `dbmO` | func | 1483 | `(i32 f64 f64) -> (i32)` |
| `AT3Z` | func | 2734 | `(i32) -> (i32)` |
| `mefG` | func | 1969 | `() -> (i32)` |
| `XX1S` | func | 1900 | `(i32 i32) -> (i32)` |
| `oha5` | func | 1376 | `(i32) -> (i32)` |
| `RkGD` | func | 2386 | `(i32 i32) -> (i32)` |
| `Bj3V` | func | 3467 | `() -> (i32)` |
| `BcJ4` | func | 2557 | `(i32 i32) -> (i32)` |
| `UrXS` | func | 2903 | `(i32 i32) -> ()` |
| `Qq0B` | func | 1715 | `(i32 i32) -> ()` |
| `dLEg` | func | 1719 | `(i32 f64 f64 f64) -> (i32)` |
| `nzmw` | func | 2106 | `(i32) -> (i32)` |
| `PKHP` | func | 1482 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `O8Jy` | func | 3457 | `(i32) -> ()` |
| `e057` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `K6fw` | func | 1511 | `(i32) -> (i32)` |
| `Tvai` | func | 2915 | `(i32 i32) -> ()` |
| `qAbM` | func | 1575 | `(i32 i32 i32 i32) -> ()` |
| `HiQH` | func | 2832 | `() -> (i32)` |
| `ZHni` | func | 2127 | `(i32 i32 i32 i32) -> ()` |
| `U2cR` | func | 2195 | `(i32 f64) -> (i32)` |
| `plV5` | func | 3451 | `() -> (f64)` |
| `sYRE` | func | 1334 | `(i32 i32 i32) -> ()` |
| `DG3P` | global | 1 | `` |
| `Oqsw` | func | 2709 | `(i32) -> (i32)` |
| `lkNK` | func | 3045 | `(i32) -> (i32)` |
| `haMb` | func | 3401 | `() -> ()` |
| `l9NX` | func | 2706 | `(i32) -> (i32)` |
| `n52K` | func | 1549 | `() -> (i32)` |
| `Bc2N` | func | 2505 | `(i32 i32) -> ()` |
| `TuBI` | func | 903 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `DcDJ` | func | 3287 | `(i32) -> (i32 i32)` |
| `XkLx` | func | 3411 | `(i32) -> ()` |
| `TCvJ` | func | 742 | `(i32) -> (i32)` |
| `Xp6p` | func | 2481 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `YygV` | func | 3289 | `(i32) -> (i32 i32)` |
| `UcHy` | func | 1648 | `(i32 i32 i32) -> (i32)` |
| `MTuD` | func | 3362 | `() -> (i32)` |
| `P2nz` | func | 2167 | `(i32 i32) -> ()` |
| `Wbkr` | func | 2707 | `(i32) -> (i32)` |
| `nn9c` | func | 1388 | `(i32) -> ()` |
| `PHqs` | func | 1302 | `(i32 i32 i32 i32) -> (i32)` |
| `rCLD` | func | 1956 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `odNp` | func | 2744 | `(i32) -> (i32)` |
| `DDjK` | func | 2043 | `(i32 i32) -> (i32)` |
| `vx9Z` | func | 600 | `(i32 i32 i32) -> (i32)` |
| `s6Ij` | func | 1703 | `(i32 i32) -> (i32)` |
| `YLyJ` | func | 946 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vZC3` | func | 2611 | `(i32) -> (f64)` |
| `hl63` | func | 1976 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ankJ` | func | 2721 | `(i32 i32 i32) -> (i32)` |
| `M158` | func | 1879 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HmSa` | func | 2588 | `(i32 i32) -> (i32)` |
| `LVCO` | func | 3291 | `(i32) -> (i32 i32)` |
| `sDET` | func | 1749 | `(i32 i32 i32 i32 i32) -> ()` |
| `gg1h` | func | 3469 | `() -> (i32)` |
| `ezIP` | func | 2211 | `(i32 f64 f64 f64) -> (i32)` |
| `cZ4N` | func | 1591 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TD3d` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `wLfp` | func | 2316 | `(i32) -> (i32)` |
| `qmeF` | func | 2831 | `(i32 i32) -> ()` |
| `mvaa` | func | 445 | `(i32 f64 i32) -> (i32)` |
| `Du1f` | func | 3272 | `(i32 i32 i32) -> (i32 i32)` |
| `RMWH` | func | 2126 | `(i32) -> (i32)` |
| `UDrW` | func | 2745 | `(i32) -> (i32)` |
| `lk8p` | func | 3066 | `(i32) -> ()` |
| `rd5x` | func | 1970 | `(i32 f64) -> (f64)` |
| `Pg1H` | func | 2472 | `(i32 i32 i32 i32 i32) -> ()` |
| `Mnqu` | func | 1509 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `nTib` | func | 1393 | `(i32 i32) -> (i32)` |
| `Xji9` | func | 1767 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hHNQ` | func | 2720 | `(i32) -> ()` |
| `r2Om` | func | 2633 | `(i32) -> (i32)` |
| `Nstp` | func | 2653 | `(i32) -> (i32)` |
| `Vauq` | func | 2232 | `(i32 i32) -> (i32)` |
| `TiLL` | global | 2 | `` |
| `gzgi` | func | 2475 | `(i32 i32) -> ()` |
| `vxgx` | func | 2705 | `(i32) -> (i32)` |
| `Jhc8` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `xVdb` | func | 3283 | `(i32 i32) -> (i32 i32)` |
| `NwXs` | func | 2713 | `(i32) -> (i32)` |
| `n0aP` | func | 1546 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `HTV1` | func | 3281 | `(i32 i32) -> (i32 i32)` |
| `zJb4` | func | 3301 | `() -> (i32 i32)` |
| `otEr` | func | 1420 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 799 · max 799
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2184784, `i32` = i32.const 2185484

## Functions

- 3,205 bodies · 4,504,273 code bytes · avg 1.4 KB
- instruction scan: 3,205 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 173 |
| <= 64 bytes | 111 |
| <= 128 bytes | 269 |
| <= 256 bytes | 410 |
| <= 512 bytes | 764 |
| <= 1024 bytes | 651 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 200 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 199,715 | 90,378 | local.get×26611, i32.const×9972, i32.load×5690, local.set×4950, local.tee×4666 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 140 | 109,980 | 53,110 | local.get×14921, i32.const×6285, i32.add×3100, local.set×2980, i32.load×2959 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,713 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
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
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 73 | 31,716 | 14,461 | local.get×3922, i32.const×1761, local.set×794, i32.load×755, end×673 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,265 | 11,213 | local.get×2704, i32.const×1748, local.set×746, end×609, block×467 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×701 |
| 214 | `(i32 i32) -> ()` | 10 | 39,640 | 19,159 | local.get×6794, i32.load×1878, i32.const×1413, end×1218, i32.add×1087 |
| 235 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 787 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1755 | `(i32 i32) -> (i32)` | 180 | 64,157 | 22,842 | local.get×7900, i32.const×2726, i64.store×2607, i64.load×1550, i64.const×1277 |
| 2206 | `(i32 i32) -> ()` | 112 | 41,734 | 18,495 | local.get×5391, i32.const×1766, local.set×960, local.tee×785, end×708 |
| 2656 | `(i32 i32) -> ()` | 405 | 145,357 | 65,131 | local.get×18688, i32.const×8115, local.set×3861, i32.load×3167, end×2828 |
| 3148 | `(i32 i32 i32 i32) -> ()` | 135 | 27,166 | 12,338 | local.get×3643, i32.const×1377, local.tee×618, br_if×591, local.set×584 |
| 3149 | `(i32 i32) -> ()` | 81 | 38,665 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3172 | `(i32 i32) -> ()` | 157 | 35,193 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustb
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 600,849 |
| `i32.const` | 252,309 |
| `local.tee` | 109,196 |
| `local.set` | 105,897 |
| `i32.load` | 103,190 |
| `i32.add` | 96,651 |
| `end` | 88,438 |
| `br_if` | 72,708 |
| `i32.store` | 51,085 |
| `block` | 41,565 |
| `i64.store` | 36,620 |
| `i64.const` | 36,090 |
| `if` | 33,824 |
| `call` | 32,789 |
| `i64.load` | 26,891 |
| `i32.sub` | 26,591 |
| `br` | 25,983 |
| `i32.eqz` | 22,226 |
| `i32.and` | 19,005 |
| `select` | 18,958 |
| `i32.shl` | 18,278 |
| `i32.load8_u` | 18,003 |
| `i32.ne` | 17,987 |
| `i32.eq` | 15,983 |
| `i32.store8` | 14,090 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,205/3,205 (degraded: 0)
