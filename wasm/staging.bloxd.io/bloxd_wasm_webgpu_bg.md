# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `sc9uua.5741bbec` · analyzed 2026-12-30T21:02:10+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.3e54ac9b6b4516fed658.wasm
> 6,450,142 bytes (6.2 MB) · sha256 `78b55aa9c4c36955…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,449,215 → 6,450,142 bytes (+927)
- data bytes 1,500,717 → 1,501,644
- name-section module id `4b686c248e0bcf0d.13490` → `9047778c4bdd287b.13490` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/188 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,481 / 403 |
| Exports / imports | 188 / 404 |
| Code bytes (function bodies) | 4,893,054 (4.7 MB) |
| Total local variables | 37,143 |
| Instructions (scanable bodies) | 2,286,131 |
| Data segments / bytes | 4,391 / 1,501,644 |
| Element segments / entries | 1 / 927 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `9047778c4bdd287b.13490` |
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
| 11 | data | 1,537,179 | 4391 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Fiak.jvtT` | memory | `[128..14648]` |
| 0 | `Fiak.WFEK` | func | `(i32) -> (i32)` |
| 1 | `Fiak.PxtM` | func | `(i32) -> (f64)` |
| 2 | `Fiak.l9ho` | func | `(i32 i32) -> (i32)` |
| 3 | `Fiak.inMA` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `Fiak.G7Tz` | func | `(i32) -> ()` |
| 5 | `Fiak.gQhI` | func | `(i32) -> (i32)` |
| 6 | `Fiak.UKlv` | func | `(i32 i32 i32) -> ()` |
| 7 | `Fiak.dmLK` | func | `(i32) -> (i32)` |
| 8 | `Fiak.PGem` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `Fiak.YQcU` | func | `(i32) -> (i32)` |
| 10 | `Fiak.qlKn` | func | `(i32 i32) -> ()` |
| 11 | `Fiak.zmRy` | func | `(i32 i32) -> ()` |
| 12 | `Fiak.TtR4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `Fiak.fk19` | func | `(i32 i32) -> (i32)` |
| 14 | `Fiak.DnVO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `Fiak.lZSC` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `Fiak.zLbp` | func | `(i32) -> (i32)` |
| 17 | `Fiak.OMbY` | func | `(i32 i32) -> (i32)` |
| 18 | `Fiak.JeAU` | func | `(i32 i32) -> (i32)` |
| 19 | `Fiak.rPYe` | func | `(i32 i32) -> ()` |
| 20 | `Fiak.Iewb` | func | `(i32) -> (i32)` |
| 21 | `Fiak.bVdj` | func | `(i32) -> (i32)` |
| 22 | `Fiak.VmYM` | func | `(i32) -> (i32)` |
| 23 | `Fiak.Gewa` | func | `(i32 i32 i32) -> ()` |
| 24 | `Fiak.Lflu` | func | `(i32) -> (i32)` |
| 25 | `Fiak.hust` | func | `(i32 i32) -> (i32)` |
| 26 | `Fiak.wuh2` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `Fiak.BWfF` | func | `(i32 i32) -> (i32)` |
| 28 | `Fiak.UaLj` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `Fiak.OMva` | func | `(i32) -> (i32)` |
| 30 | `Fiak.XUgo` | func | `(i32) -> (i32)` |
| 31 | `Fiak.neta` | func | `(i32) -> (i32)` |
| 32 | `Fiak.QLv5` | func | `(i32) -> (i32)` |
| 33 | `Fiak.QmbD` | func | `(i32) -> (i32)` |
| 34 | `Fiak.XhAF` | func | `(i32) -> (i32)` |
| 35 | `Fiak.dyzN` | func | `() -> (i32)` |
| 36 | `Fiak.Dis0` | func | `(i32 i32 i32) -> ()` |
| 37 | `Fiak.Nvxj` | func | `(i32 i32) -> (i32)` |
| 38 | `Fiak.IDtg` | func | `(i32) -> (i32)` |
| 39 | `Fiak.rVa6` | func | `(i32) -> (i32)` |
| 40 | `Fiak.ptMV` | func | `(i32) -> ()` |
| 41 | `Fiak.kzQk` | func | `(i32) -> (i32)` |
| 42 | `Fiak.Fc0J` | func | `(i32) -> (i32)` |
| 43 | `Fiak.Koc6` | func | `(i32) -> ()` |
| 44 | `Fiak.XxZp` | func | `(i32) -> ()` |
| 45 | `Fiak.qrc3` | func | `(i32 i32) -> ()` |
| 46 | `Fiak.M8uL` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `Fiak.exyk` | func | `(i32) -> ()` |
| 48 | `Fiak.FKqn` | func | `(i32) -> ()` |
| 49 | `Fiak.T3az` | func | `() -> (i32)` |
| 50 | `Fiak.zF8v` | func | `(i32 i32) -> (i32)` |
| 51 | `Fiak.o91g` | func | `(i32 i32) -> (i32)` |
| 52 | `Fiak.HL2r` | func | `(i32) -> (i32)` |
| 53 | `Fiak.zcTM` | func | `(i32) -> (i32)` |
| 54 | `Fiak.jknu` | func | `(i32) -> (i32)` |
| 55 | `Fiak.jBYG` | func | `(i32 i32) -> ()` |
| 56 | `Fiak.TX5b` | func | `(i32) -> (i32)` |
| 57 | `Fiak.qAbw` | func | `(i32) -> ()` |
| 58 | `Fiak.ooly` | func | `(i32 i32) -> (i32)` |
| 59 | `Fiak.Iny2` | func | `(i32) -> (i32)` |
| 60 | `Fiak.ILV8` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `Fiak.h01O` | func | `(i32) -> (i32)` |
| 62 | `Fiak.JX1O` | func | `(i32 i32) -> ()` |
| 63 | `Fiak.zo2H` | func | `(i32 i32) -> (i32)` |
| 64 | `Fiak.KX2m` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `Fiak.YMiM` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `Fiak.woTx` | func | `(i32) -> (i32)` |
| 67 | `Fiak.Cvqd` | func | `(i32 i32) -> (i32)` |
| 68 | `Fiak.QMiB` | func | `(i32 i32 i32) -> ()` |
| 69 | `Fiak.py4z` | func | `(i32 i32) -> ()` |
| 70 | `Fiak.xkSM` | func | `(i32) -> (i32)` |
| 71 | `Fiak.QHMa` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `Fiak.B7b6` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `Fiak.HXeR` | func | `(i32) -> ()` |
| 74 | `Fiak.yytq` | func | `(i32 i32 i32) -> ()` |
| 75 | `Fiak.roKG` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `Fiak.aucE` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `Fiak.OoyP` | func | `(i32 i32 f64) -> ()` |
| 78 | `Fiak.onZX` | func | `(i32) -> (i32)` |
| 79 | `Fiak.KdGw` | func | `(i32 i32) -> ()` |
| 80 | `Fiak.a8rW` | func | `(i32 i32 i32) -> ()` |
| 81 | `Fiak.SR9S` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `Fiak.RKg2` | func | `(i32 i32) -> ()` |
| 83 | `Fiak.A9ix` | func | `(i32 i32 i32) -> ()` |
| 84 | `Fiak.MJB0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `Fiak.LVA6` | func | `(i32) -> ()` |
| 86 | `Fiak.oiy4` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `Fiak.FwqX` | func | `(i32 i32 i32) -> ()` |
| 88 | `Fiak.ZWK2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `Fiak.Xo7Y` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `Fiak.mrGC` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `Fiak.AgRT` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `Fiak.kCB6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `Fiak.bVrh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `Fiak.bnyj` | func | `(i32 i32 i32) -> ()` |
| 95 | `Fiak.vqNJ` | func | `(i32) -> ()` |
| 96 | `Fiak.L7zs` | func | `(i32) -> (i32)` |
| 97 | `Fiak.QFJR` | func | `(i32 i32) -> (i32)` |
| 98 | `Fiak.S0sX` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `Fiak.McBh` | func | `(i32 i32 i32) -> ()` |
| 100 | `Fiak.RQGw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `Fiak.oL6q` | func | `() -> (f64)` |
| 102 | `Fiak.xwYp` | func | `() -> (f64)` |
| 103 | `Fiak.Gen0` | func | `(i32 i32) -> ()` |
| 104 | `Fiak.SZz0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `Fiak.e59F` | func | `(i32) -> (i32)` |
| 106 | `Fiak.WUk8` | func | `(i32) -> (i32)` |
| 107 | `Fiak.eQDa` | func | `(i32) -> (i32)` |
| 108 | `Fiak.Fb7B` | func | `() -> (i32)` |
| 109 | `Fiak.pbKg` | func | `() -> (i32)` |
| 110 | `Fiak.DB5v` | func | `() -> (i32)` |
| 111 | `Fiak.yVbm` | func | `() -> (i32)` |
| 112 | `Fiak.l1q4` | func | `(i32 i32) -> (i32)` |
| 113 | `Fiak.bkNZ` | func | `(i32) -> ()` |
| 114 | `Fiak.RuNp` | func | `(i32 i32) -> (i32)` |
| 115 | `Fiak.mHH2` | func | `(i32) -> (i32)` |
| 116 | `Fiak.may6` | func | `() -> (f64)` |
| 117 | `Fiak.PZ50` | func | `(i32 i32) -> (i32)` |
| 118 | `Fiak.yPnn` | func | `(i32) -> (i32)` |
| 119 | `Fiak.PAha` | func | `(i32 i32) -> ()` |
| 120 | `Fiak.tmXC` | func | `(i32 i32) -> ()` |
| 121 | `Fiak.tPYg` | func | `(i32 i32) -> ()` |
| 122 | `Fiak.Rsw3` | func | `(i32 f32) -> ()` |
| 123 | `Fiak.vNRd` | func | `(i32 f32) -> ()` |
| 124 | `Fiak.ivVy` | func | `(i32 i32) -> ()` |
| 125 | `Fiak.jRqH` | func | `(i32 i32) -> ()` |
| 126 | `Fiak.o1St` | func | `(i32 i32) -> ()` |
| 127 | `Fiak.Il9r` | func | `(i32 i32) -> ()` |
| 128 | `Fiak.h1KA` | func | `(i32 i32 i32) -> ()` |
| 129 | `Fiak.iOLj` | func | `(i32 i32) -> (i32)` |
| 130 | `Fiak.IBH5` | func | `(i32 i32) -> (i32)` |
| 131 | `Fiak.v6HW` | func | `(i32 i32) -> ()` |
| 132 | `Fiak.LvIv` | func | `(i32 i32) -> ()` |
| 133 | `Fiak.oFat` | func | `(i32 i32) -> ()` |
| 134 | `Fiak.Xzax` | func | `(i32 i32) -> ()` |
| 135 | `Fiak.BGs0` | func | `(i32 f64) -> ()` |
| 136 | `Fiak.zsJN` | func | `(i32 f64) -> ()` |
| 137 | `Fiak.x3rd` | func | `(i32 i32) -> ()` |
| 138 | `Fiak.zWV5` | func | `(i32 i32 i32) -> ()` |
| 139 | `Fiak.pULz` | func | `(i32 i32) -> ()` |
| 140 | `Fiak.lZii` | func | `(i32 i32) -> (i32)` |
| 141 | `Fiak.JK0U` | func | `(i32 i32 i32) -> ()` |
| 142 | `Fiak.wmjJ` | func | `(i32 i32 i32) -> ()` |
| 143 | `Fiak.WDkC` | func | `(i32 i32) -> (i32)` |
| 144 | `Fiak.svCq` | func | `(i32 i32) -> (i32)` |
| 145 | `Fiak.MpVh` | func | `(i32 i32 i32) -> ()` |
| 146 | `Fiak.xyOt` | func | `(i32 i32 i32) -> ()` |
| 147 | `Fiak.id7X` | func | `(i32 i32) -> (i32)` |
| 148 | `Fiak.pGEk` | func | `(i32 i32) -> (i32)` |
| 149 | `Fiak.ODou` | func | `(i32) -> (i32)` |
| 150 | `Fiak.fDcD` | func | `(i32) -> (i32)` |
| 151 | `Fiak.d006` | func | `(i32 i32) -> ()` |
| 152 | `Fiak.jRWy` | func | `(i32 i32) -> ()` |
| 153 | `Fiak.b9ng` | func | `(i32 i32) -> ()` |
| 154 | `Fiak.uSYm` | func | `(i32 i32) -> ()` |
| 155 | `Fiak.y01q` | func | `(i32 i32) -> ()` |
| 156 | `Fiak.gPUU` | func | `(i32 i32) -> ()` |
| 157 | `Fiak.eWyV` | func | `(i32 i32) -> ()` |
| 158 | `Fiak.y681` | func | `(i32 f64) -> ()` |
| 159 | `Fiak.cilZ` | func | `(i32 i32) -> ()` |
| 160 | `Fiak.N62c` | func | `(i32 i32) -> ()` |
| 161 | `Fiak.LHFv` | func | `(i32 i32) -> ()` |
| 162 | `Fiak.CfNW` | func | `(i32 i32) -> ()` |
| 163 | `Fiak.YnX5` | func | `(i32 i32) -> ()` |
| 164 | `Fiak.aP1C` | func | `(i32 i32) -> ()` |
| 165 | `Fiak.qKWR` | func | `(i32 i32) -> ()` |
| 166 | `Fiak.xIoi` | func | `(i32 i32) -> ()` |
| 167 | `Fiak.tEX0` | func | `(i32 i32) -> ()` |
| 168 | `Fiak.qfet` | func | `(i32 i32 i32) -> ()` |
| 169 | `Fiak.y1jM` | func | `(i32 i32 i32) -> ()` |
| 170 | `Fiak.gUms` | func | `(i32 i32) -> (i32)` |
| 171 | `Fiak.Jf3Q` | func | `(i32 i32) -> ()` |
| 172 | `Fiak.ri6c` | func | `(i32 i32) -> ()` |
| 173 | `Fiak.lBKe` | func | `(i32 f64) -> ()` |
| 174 | `Fiak.py2R` | func | `(i32 i32) -> ()` |
| 175 | `Fiak.EGeo` | func | `(i32 i32) -> ()` |
| 176 | `Fiak.iRi1` | func | `(i32 i32) -> ()` |
| 177 | `Fiak.hKbW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `Fiak.ISzQ` | func | `(i32 i32) -> ()` |
| 179 | `Fiak.R4ML` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `Fiak.qgp7` | func | `(i32 f64) -> ()` |
| 181 | `Fiak.w1W3` | func | `(i32 f64) -> ()` |
| 182 | `Fiak.j2K1` | func | `(i32 f64) -> ()` |
| 183 | `Fiak.GtEl` | func | `(i32 f64) -> ()` |
| 184 | `Fiak.gin8` | func | `(i32 i32) -> ()` |
| 185 | `Fiak.y005` | func | `(i32 i32) -> ()` |
| 186 | `Fiak.fl1f` | func | `(i32 i32) -> ()` |
| 187 | `Fiak.m7uR` | func | `(i32 i32) -> ()` |
| 188 | `Fiak.onHn` | func | `(i32 i32) -> ()` |
| 189 | `Fiak.vqtq` | func | `(i32 i32 i32) -> ()` |
| 190 | `Fiak.X5bk` | func | `(i32 i32) -> ()` |
| 191 | `Fiak.GHhg` | func | `(i32 f32) -> ()` |
| 192 | `Fiak.ZBR4` | func | `(i32 i32) -> ()` |
| 193 | `Fiak.PxA0` | func | `(i32 i32) -> ()` |
| 194 | `Fiak.HcMR` | func | `(i32 i32) -> ()` |
| 195 | `Fiak.YvU6` | func | `(i32 i32) -> ()` |
| 196 | `Fiak.RqgG` | func | `(i32 i32) -> ()` |
| 197 | `Fiak.eNEL` | func | `(i32 i32) -> ()` |
| 198 | `Fiak.GhHg` | func | `(i32 i32) -> ()` |
| 199 | `Fiak.rBHk` | func | `(i32 i32) -> ()` |
| 200 | `Fiak.rcJA` | func | `(i32 i32) -> ()` |
| 201 | `Fiak.lD4a` | func | `(i32 i32) -> ()` |
| 202 | `Fiak.e9J1` | func | `(i32 i32) -> ()` |
| 203 | `Fiak.zKRL` | func | `(i32 i32) -> ()` |
| 204 | `Fiak.e9CV` | func | `(i32 i32) -> (i32)` |
| 205 | `Fiak.LMEZ` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `Fiak.ZLny` | func | `(i32 i32) -> ()` |
| 207 | `Fiak.ZSeU` | func | `(i32 i32 i32) -> ()` |
| 208 | `Fiak.wzN0` | func | `(i32 i32) -> (i32)` |
| 209 | `Fiak.TPB6` | func | `(i32) -> (i32)` |
| 210 | `Fiak.x0nv` | func | `(i32 i32) -> ()` |
| 211 | `Fiak.CBtR` | func | `(i32 i32) -> ()` |
| 212 | `Fiak.UGFn` | func | `(i32 i32) -> ()` |
| 213 | `Fiak.BBD6` | func | `(i32 i32) -> ()` |
| 214 | `Fiak.UvKy` | func | `(i32 i32) -> ()` |
| 215 | `Fiak.GXbc` | func | `(i32 i32) -> ()` |
| 216 | `Fiak.Aoli` | func | `(i32 i32) -> ()` |
| 217 | `Fiak.Sc3a` | func | `(i32 i32) -> ()` |
| 218 | `Fiak.o3pf` | func | `(i32) -> (i32)` |
| 219 | `Fiak.ofOg` | func | `(i32 i32 i32) -> ()` |
| 220 | `Fiak.sTYZ` | func | `(i32 i32) -> ()` |
| 221 | `Fiak.EvPF` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `Fiak.b4vt` | func | `(i32 i32) -> ()` |
| 223 | `Fiak.yFpg` | func | `(i32) -> ()` |
| 224 | `Fiak.VE5W` | func | `(i32 i32) -> ()` |
| 225 | `Fiak.WyU6` | func | `(i32) -> (i32)` |
| 226 | `Fiak.P96A` | func | `(i32 i32 i32) -> ()` |
| 227 | `Fiak.b8As` | func | `(i32 i32) -> ()` |
| 228 | `Fiak.WJLy` | func | `(i32 i32) -> ()` |
| 229 | `Fiak.ZTtp` | func | `(i32 i32) -> ()` |
| 230 | `Fiak.glFu` | func | `(i32 i32) -> ()` |
| 231 | `Fiak.HsMQ` | func | `(i32 i32) -> (i32)` |
| 232 | `Fiak.MDF6` | func | `(i32 i32) -> ()` |
| 233 | `Fiak.dKSE` | func | `(i32 i32) -> ()` |
| 234 | `Fiak.do5i` | func | `(i32 i32) -> ()` |
| 235 | `Fiak.VRJP` | func | `(i32 i32) -> ()` |
| 236 | `Fiak.ZuhO` | func | `(i32 i32) -> ()` |
| 237 | `Fiak.FsuX` | func | `(i32 i32) -> ()` |
| 238 | `Fiak.NG5U` | func | `(i32 i32) -> ()` |
| 239 | `Fiak.xIEx` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `Fiak.yjvv` | func | `(i32) -> (i32)` |
| 241 | `Fiak.T3hd` | func | `(i32) -> ()` |
| 242 | `Fiak.N5ww` | func | `(i32 f64) -> ()` |
| 243 | `Fiak.ZDIt` | func | `(i32 i32) -> ()` |
| 244 | `Fiak.BaXd` | func | `(i32 i32) -> ()` |
| 245 | `Fiak.bIyE` | func | `(i32 i32 i32) -> ()` |
| 246 | `Fiak.MkA7` | func | `(i32 i32) -> (i32)` |
| 247 | `Fiak.WLmI` | func | `(i32 i32) -> ()` |
| 248 | `Fiak.cPx6` | func | `(i32 i32) -> ()` |
| 249 | `Fiak.sHNy` | func | `(i32 i32) -> ()` |
| 250 | `Fiak.Oq8i` | func | `(i32 i32 i32) -> ()` |
| 251 | `Fiak.kQJb` | func | `(i32 i32) -> ()` |
| 252 | `Fiak.enz6` | func | `(i32 i32) -> ()` |
| 253 | `Fiak.CZB3` | func | `(i32 i32) -> ()` |
| 254 | `Fiak.FEtH` | func | `(i32 i32 i32) -> ()` |
| 255 | `Fiak.wmMJ` | func | `(i32 i32) -> ()` |
| 256 | `Fiak.neCy` | func | `(i32 i32) -> ()` |
| 257 | `Fiak.n20u` | func | `(i32 i32 i32) -> ()` |
| 258 | `Fiak.v4bn` | func | `(i32 i32) -> (i32)` |
| 259 | `Fiak.jcDP` | func | `(i32 i32) -> ()` |
| 260 | `Fiak.iFUp` | func | `(i32 i32 i32) -> ()` |
| 261 | `Fiak.JWkE` | func | `(i32 i32) -> ()` |
| 262 | `Fiak.U8OJ` | func | `(i32 f64) -> ()` |
| 263 | `Fiak.tmeA` | func | `(i32 i32) -> ()` |
| 264 | `Fiak.hkvt` | func | `(i32 f64) -> ()` |
| 265 | `Fiak.cWl5` | func | `(i32 i32 i32) -> ()` |
| 266 | `Fiak.tFRI` | func | `(i32 i32) -> ()` |
| 267 | `Fiak.OKz4` | func | `(i32 i32 i32) -> ()` |
| 268 | `Fiak.gjVI` | func | `(i32 i32) -> ()` |
| 269 | `Fiak.vnjF` | func | `(i32 i32) -> ()` |
| 270 | `Fiak.LErM` | func | `(i32 i32) -> ()` |
| 271 | `Fiak.zkm0` | func | `(i32 i32 i32) -> ()` |
| 272 | `Fiak.FtWn` | func | `(i32 i32) -> ()` |
| 273 | `Fiak.Nt8q` | func | `(i32 i32) -> ()` |
| 274 | `Fiak.uwZn` | func | `(i32 i32) -> ()` |
| 275 | `Fiak.nERQ` | func | `(i32 i32) -> ()` |
| 276 | `Fiak.c8uf` | func | `(i32 f32) -> ()` |
| 277 | `Fiak.sChP` | func | `(i32 f32) -> ()` |
| 278 | `Fiak.s3ur` | func | `(i32 i32) -> ()` |
| 279 | `Fiak.UukZ` | func | `(i32 i32) -> ()` |
| 280 | `Fiak.zNXq` | func | `(i32 i32) -> ()` |
| 281 | `Fiak.zYMn` | func | `(i32 i32) -> ()` |
| 282 | `Fiak.anxR` | func | `(i32 i32) -> ()` |
| 283 | `Fiak.EnQX` | func | `(i32 i32) -> ()` |
| 284 | `Fiak.agbI` | func | `(i32 i32) -> ()` |
| 285 | `Fiak.atLv` | func | `(i32 i32) -> ()` |
| 286 | `Fiak.lPdp` | func | `(i32 i32) -> ()` |
| 287 | `Fiak.f50x` | func | `(i32 i32) -> ()` |
| 288 | `Fiak.bna4` | func | `(i32 i32) -> ()` |
| 289 | `Fiak.hynr` | func | `(i32 i32) -> ()` |
| 290 | `Fiak.llDD` | func | `(i32 i32) -> ()` |
| 291 | `Fiak.u1or` | func | `(i32 i32) -> ()` |
| 292 | `Fiak.S2iN` | func | `(i32 i32) -> ()` |
| 293 | `Fiak.ghCa` | func | `(i32 i32) -> ()` |
| 294 | `Fiak.vU7q` | func | `(i32 i32) -> ()` |
| 295 | `Fiak.zV8F` | func | `(i32 i32) -> ()` |
| 296 | `Fiak.AgF9` | func | `(i32 i32 i32) -> ()` |
| 297 | `Fiak.QDPe` | func | `(i32 i32 i32) -> ()` |
| 298 | `Fiak.XWKy` | func | `(i32 i32) -> ()` |
| 299 | `Fiak.RkNb` | func | `(i32 i32) -> ()` |
| 300 | `Fiak.mQTy` | func | `(i32 i32) -> ()` |
| 301 | `Fiak.zgty` | func | `(i32 i32) -> ()` |
| 302 | `Fiak.Psal` | func | `(i32 i32) -> ()` |
| 303 | `Fiak.zgxf` | func | `(i32 i32) -> ()` |
| 304 | `Fiak.v0DP` | func | `(i32 i32) -> ()` |
| 305 | `Fiak.P9vi` | func | `(i32 i32) -> ()` |
| 306 | `Fiak.RUep` | func | `(i32 i32) -> ()` |
| 307 | `Fiak.E7nn` | func | `(i32 i32) -> ()` |
| 308 | `Fiak.cdXA` | func | `(i32 i32) -> ()` |
| 309 | `Fiak.Oons` | func | `(i32 i32) -> (i32)` |
| 310 | `Fiak.KxOa` | func | `(i32 i32) -> ()` |
| 311 | `Fiak.uYyG` | func | `(i32 i32 i32) -> ()` |
| 312 | `Fiak.zaZa` | func | `(i32 i32) -> ()` |
| 313 | `Fiak.nqVN` | func | `(i32 i32) -> ()` |
| 314 | `Fiak.fZRh` | func | `(i32 i32) -> ()` |
| 315 | `Fiak.XJoo` | func | `(i32 i32 i32) -> ()` |
| 316 | `Fiak.aIJc` | func | `(i32 i32) -> (i32)` |
| 317 | `Fiak.Fz0a` | func | `(i32 i32 i32) -> ()` |
| 318 | `Fiak.s0Ka` | func | `(i32 i32 i32) -> ()` |
| 319 | `Fiak.FbxB` | func | `(i32 i32) -> ()` |
| 320 | `Fiak.fhrl` | func | `(i32 i32) -> ()` |
| 321 | `Fiak.iWhj` | func | `(i32 i32) -> ()` |
| 322 | `Fiak.Fvvs` | func | `(i32 i32) -> ()` |
| 323 | `Fiak.Jfig` | func | `(i32 i32) -> (i32)` |
| 324 | `Fiak.bX9Z` | func | `(i32) -> (i32)` |
| 325 | `Fiak.UQzp` | func | `(i32) -> (i32)` |
| 326 | `Fiak.t55Z` | func | `(i32) -> (i32)` |
| 327 | `Fiak.oKW8` | func | `(i32) -> (i32)` |
| 328 | `Fiak.UOsx` | func | `(i32) -> (i32)` |
| 329 | `Fiak.CSoG` | func | `(i32) -> (i32)` |
| 330 | `Fiak.GAC9` | func | `(i32) -> (i32)` |
| 331 | `Fiak.sxy9` | func | `(i32) -> (i32)` |
| 332 | `Fiak.yw1j` | func | `(i32) -> (i32)` |
| 333 | `Fiak.B4cv` | func | `(i32) -> (i32)` |
| 334 | `Fiak.fFg6` | func | `(i32) -> (i32)` |
| 335 | `Fiak.WHEF` | func | `(i32) -> (i32)` |
| 336 | `Fiak.ESGu` | func | `(i32) -> (i32)` |
| 337 | `Fiak.Pu88` | func | `(i32) -> (i32)` |
| 338 | `Fiak.B802` | func | `(i32) -> (f64)` |
| 339 | `Fiak.ZSmq` | func | `(i32) -> (f64)` |
| 340 | `Fiak.U7fh` | func | `(i32) -> (i32)` |
| 341 | `Fiak.SleC` | func | `(i32) -> (f64)` |
| 342 | `Fiak.d2Sf` | func | `(i32) -> (i32)` |
| 343 | `Fiak.J8Km` | func | `(i32) -> (i32)` |
| 344 | `Fiak.OPTP` | func | `(i32) -> (i32)` |
| 345 | `Fiak.OhOU` | func | `(i32) -> (i32)` |
| 346 | `Fiak.uA2p` | func | `(i32) -> (i32)` |
| 347 | `Fiak.NaWF` | func | `(i32) -> (i32)` |
| 348 | `Fiak.rFF9` | func | `(i32) -> (i32)` |
| 349 | `Fiak.P11k` | func | `(i32) -> (i32)` |
| 350 | `Fiak.rJMZ` | func | `(i32) -> (i32)` |
| 351 | `Fiak.CUt3` | func | `(i32) -> (i32)` |
| 352 | `Fiak.MaF6` | func | `(i32) -> (i32)` |
| 353 | `Fiak.CPO8` | func | `(i32) -> (i32)` |
| 354 | `Fiak.g368` | func | `(i32) -> (i32)` |
| 355 | `Fiak.HMRf` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `Fiak.sEkd` | func | `() -> (i32)` |
| 357 | `Fiak.KVOf` | func | `(i32 i32) -> ()` |
| 358 | `Fiak.cOgR` | func | `(i32 i32 i32) -> ()` |
| 359 | `Fiak.Wksf` | func | `(i32 i32 i32) -> ()` |
| 360 | `Fiak.pzfl` | func | `(i32 i32) -> (i32)` |
| 361 | `Fiak.k71B` | func | `(i32) -> (i32)` |
| 362 | `Fiak.CheZ` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `Fiak.JQs9` | func | `(i32) -> ()` |
| 364 | `Fiak.WsYA` | func | `(i32) -> (i32)` |
| 365 | `Fiak.vBCZ` | func | `(i32 i32) -> ()` |
| 366 | `Fiak.liPn` | func | `(i32) -> (i32)` |
| 367 | `Fiak.WazW` | func | `(i32) -> (i32)` |
| 368 | `Fiak.MC9W` | func | `(i32) -> (i32)` |
| 369 | `Fiak.vipf` | func | `(i32) -> (i32)` |
| 370 | `Fiak.fBuX` | func | `(i32 i32) -> ()` |
| 371 | `Fiak.NYbj` | func | `(i32 i32) -> ()` |
| 372 | `Fiak.dLYw` | func | `(i32 i32) -> ()` |
| 373 | `Fiak.wKGj` | func | `(i32 i32) -> ()` |
| 374 | `Fiak.YT77` | func | `(i32 i32) -> ()` |
| 375 | `Fiak.Tibb` | func | `(i32 i32) -> ()` |
| 376 | `Fiak.q94C` | func | `(i32 i32) -> ()` |
| 377 | `Fiak.ZTQI` | func | `(i32 i32 i32) -> ()` |
| 378 | `Fiak.F2jb` | func | `(i32 i32) -> ()` |
| 379 | `Fiak.JbKh` | func | `(i32 i32) -> (i32)` |
| 380 | `Fiak.iy2S` | func | `(i32) -> (i32)` |
| 381 | `Fiak.lc9X` | func | `(i32) -> (i32)` |
| 382 | `Fiak.hDzE` | func | `(i32 i32) -> ()` |
| 383 | `Fiak.jAyN` | func | `(i32) -> (i32)` |
| 384 | `Fiak.P3j6` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `Fiak.Qc4k` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `Fiak.QMWo` | func | `(i32 i32) -> ()` |
| 387 | `Fiak.q2eo` | func | `(i32) -> (i32)` |
| 388 | `Fiak.VYZM` | func | `(i32) -> (i32)` |
| 389 | `Fiak.R99K` | func | `(i32) -> (i32)` |
| 390 | `Fiak.Ag65` | func | `(i32) -> (i32)` |
| 391 | `Fiak.nQqk` | func | `(i32) -> (i32)` |
| 392 | `Fiak.jNSQ` | func | `(i32) -> (i32)` |
| 393 | `Fiak.sJD8` | func | `(i32 i32) -> ()` |
| 394 | `Fiak.Rrsh` | func | `(i32 i32) -> (i32)` |
| 395 | `Fiak.ZcbI` | func | `(i32 i32) -> (i32)` |
| 396 | `Fiak.G2zl` | func | `(i32 i32) -> (i32)` |
| 397 | `Fiak.jQUk` | func | `(i32 i32) -> (i32)` |
| 398 | `Fiak.iuMu` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Ifcw` | func | 2516 | `(i32 i32) -> (i32)` |
| `E3v9` | func | 3783 | `() -> ()` |
| `PM0Q` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `Bdei` | func | 2225 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `B6sK` | func | 3606 | `(i32 i32) -> ()` |
| `V0Ig` | func | 842 | `(i32 i32) -> (i32)` |
| `efBE` | func | 2844 | `(i32 i32) -> (i32)` |
| `GUf6` | func | 3643 | `(i32 i32) -> (i32 i32)` |
| `Ytl8` | func | 3781 | `(i32) -> ()` |
| `vtQx` | func | 853 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BeOF` | func | 894 | `(i32 i32) -> (i32)` |
| `nJpz` | func | 3672 | `() -> (i32 i32)` |
| `iV0S` | func | 2410 | `(i32) -> (i32)` |
| `XbnC` | func | 3018 | `(i32) -> (i32)` |
| `O2ei` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `qkCn` | func | 1989 | `(i32 i32 i32 i32 i32) -> ()` |
| `l2I6` | func | 2589 | `(i32) -> (i32)` |
| `oR9J` | func | 930 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wDY9` | func | 3707 | `(i32 i32 i32) -> (i32)` |
| `a1O1` | func | 2328 | `(i32) -> ()` |
| `s2iz` | func | 2617 | `(i32 f64) -> (i32)` |
| `vXET` | func | 2909 | `(i32) -> (f64)` |
| `yjaT` | func | 2784 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `hqYw` | func | 1586 | `(i32) -> ()` |
| `JVZ4` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `pKmG` | func | 2237 | `() -> (i32)` |
| `ltrJ` | func | 2006 | `(i32 i32 i32 i32) -> (i32)` |
| `bTQl` | func | 1826 | `(i32 i32) -> (i32)` |
| `H5Kg` | func | 1763 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `xz4q` | func | 3638 | `(i32 i32) -> (i32 i32)` |
| `zKzs` | func | 2899 | `(i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `TpSr` | global | 2 | `` |
| `iw38` | func | 3839 | `(i32) -> (i32)` |
| `gUlJ` | func | 3105 | `(i32) -> ()` |
| `KNw4` | func | 3353 | `(i32) -> (i32)` |
| `OIVD` | func | 1572 | `(i32) -> (i32)` |
| `JeUK` | func | 1046 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SkT5` | func | 2146 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gTHh` | func | 1521 | `(i32 i32 i32) -> ()` |
| `Bhl5` | func | 1091 | `(i32 i32) -> (i32)` |
| `LHhV` | func | 2845 | `(i32 i32) -> (i32)` |
| `fmpm` | func | 1487 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `gEL2` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vOHg` | func | 3123 | `(i32) -> ()` |
| `BFAD` | func | 1092 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Qy27` | func | 3650 | `(i32) -> (i32 i32)` |
| `XV8L` | func | 1712 | `(i32 i32) -> (i32)` |
| `WMfV` | func | 1544 | `(i32 i32 i32) -> (i32)` |
| `Te8D` | func | 2933 | `(i32) -> (i32)` |
| `t050` | func | 2312 | `(i32 i32) -> (i32)` |
| `ThOu` | func | 3448 | `(i32) -> (f64)` |
| `Mduz` | func | 2955 | `(i32) -> (i32)` |
| `vM8Z` | func | 1686 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RI6G` | func | 3865 | `() -> (i32)` |
| `olna` | func | 1634 | `(i32 i32 i32) -> (i32)` |
| `Ntut` | func | 1898 | `(i32 i32 i32 i32) -> (i32)` |
| `IV7G` | func | 2613 | `(i32 i32) -> ()` |
| `PauX` | func | 3016 | `(i32) -> (i32)` |
| `YoMH` | func | 1694 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oEzN` | func | 2245 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `dRBr` | func | 3056 | `(i32) -> (i32)` |
| `nXnd` | func | 3046 | `(i32 i32) -> (i32)` |
| `mWdr` | func | 3656 | `(i32) -> (i32 i32)` |
| `ajlr` | func | 2994 | `(i32) -> (i32)` |
| `CyRd` | func | 3034 | `(i32 i32) -> ()` |
| `IcS6` | func | 2540 | `(i32 i32 f64) -> ()` |
| `sQKt` | func | 3237 | `(i32 i32) -> ()` |
| `sKLd` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `jC5u` | func | 3870 | `() -> (i32)` |
| `E4V5` | func | 2135 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `G2AB` | func | 1111 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `BCzK` | func | 2450 | `(i32 i32) -> ()` |
| `N6Ey` | func | 2759 | `(i32 i32) -> ()` |
| `txg5` | func | 3057 | `(i32) -> (i32)` |
| `byvf` | func | 3655 | `(i32) -> (i32 i32)` |
| `EocP` | func | 3641 | `(i32 i32) -> (i32 i32)` |
| `keGM` | func | 1715 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `e9I9` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `D3eg` | func | 3032 | `(i32) -> (i32)` |
| `C9xP` | func | 2691 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rHCj` | func | 2847 | `(i32 i32) -> (i32)` |
| `r0R7` | func | 3010 | `(i32) -> (f64)` |
| `xPva` | func | 2756 | `(i32 i32 i32 i32 i32) -> ()` |
| `Uo3f` | func | 3653 | `(i32) -> (i32 i32)` |
| `qY1u` | func | 1590 | `(i32 i32) -> (i32)` |
| `aYNe` | func | 1863 | `(i32 f64) -> (f64)` |
| `WKb8` | func | 2476 | `(i32 f64) -> (i32)` |
| `dwav` | func | 2846 | `(i32 i32) -> (i32)` |
| `SzoK` | func | 3669 | `() -> (i32 i32)` |
| `uSkc` | func | 3011 | `(i32) -> (i32)` |
| `DSZI` | func | 1846 | `(i32 i32) -> (i32)` |
| `UpdV` | func | 751 | `(i32 i32) -> (i32)` |
| `rO6x` | func | 3792 | `(i32) -> ()` |
| `Nlv5` | func | 3055 | `(i32) -> (i32)` |
| `Rqe0` | func | 2264 | `(i32 i32 i32 i32) -> (i32)` |
| `Kjb5` | func | 2515 | `(i32 i32) -> ()` |
| `HsAW` | func | 3376 | `(i32) -> (i32)` |
| `Em5y` | func | 1810 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rTKO` | func | 883 | `(i32) -> (i32)` |
| `Prxb` | func | 3087 | `(i32 i32) -> ()` |
| `NZ0A` | func | 1767 | `() -> (i32)` |
| `ogNm` | func | 2238 | `(i32 f64) -> (f64)` |
| `aX3s` | func | 3013 | `(i32) -> (i32)` |
| `nOt3` | func | 1859 | `(i32 i32) -> (i32)` |
| `h8sz` | func | 925 | `(i32 i32 i32 i32) -> (i32)` |
| `MML2` | func | 2493 | `(i32 f64 f64 f64) -> (i32)` |
| `GRq3` | func | 2993 | `(i32 i32) -> ()` |
| `BFCl` | func | 1959 | `(i32 f64 f64 f64) -> (i32)` |
| `C0KM` | func | 2788 | `(i32 i32) -> ()` |
| `tJHF` | func | 3770 | `(i32 i32 i32) -> ()` |
| `jekI` | func | 3593 | `(i32 i32) -> (i32)` |
| `lK87` | func | 3871 | `() -> (i32)` |
| `PdvE` | global | 1 | `` |
| `XUpw` | func | 3652 | `(i32) -> (i32 i32)` |
| `PdTA` | func | 3627 | `(i32 i32 i32) -> (i32 i32)` |
| `sT3L` | func | 3642 | `(i32 i32) -> (i32 i32)` |
| `RfEL` | func | 732 | `(i32 i32 i32) -> (i32)` |
| `AS22` | func | 2934 | `(i32 i32 f64) -> ()` |
| `CNjG` | func | 3145 | `() -> (i32)` |
| `YJOl` | func | 1369 | `(i32 i32) -> ()` |
| `hHlv` | func | 3600 | `(i32 i32 i32 i32) -> (i32)` |
| `loTt` | func | 2042 | `(i32) -> ()` |
| `Tscb` | func | 2162 | `(i32 i32) -> (i32)` |
| `YQaE` | func | 2387 | `(i32) -> (i32)` |
| `bXTt` | func | 1942 | `(i32 i32) -> (i32)` |
| `dEPZ` | func | 943 | `(i32 i32 i32) -> (i32)` |
| `naVI` | func | 2007 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DV7O` | func | 3005 | `() -> (i32)` |
| `eujk` | func | 3045 | `(i32) -> (i32)` |
| `cjZq` | func | 2665 | `(i32 i32) -> (i32)` |
| `ZeU0` | func | 3651 | `(i32) -> (i32 i32)` |
| `KCSJ` | func | 3017 | `(i32) -> (i32)` |
| `wVUn` | func | 3670 | `() -> (i32 i32)` |
| `A781` | func | 2411 | `(i32 i32 i32 i32) -> ()` |
| `Wqbk` | func | 2718 | `(i32 f64) -> (i32)` |
| `EFcE` | func | 1139 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zTVz` | func | 3866 | `(f64) -> (f64)` |
| `PSwH` | func | 2291 | `(i32 i32 f64 f64 f64) -> ()` |
| `ls1J` | func | 1545 | `(i32) -> (i32)` |
| `TEdR` | func | 3397 | `(i32) -> ()` |
| `KmzC` | func | 3015 | `(i32) -> (i32)` |
| `OenH` | func | 1620 | `(i32 i32) -> (i32)` |
| `G1Ig` | func | 2091 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `JBjn` | func | 3834 | `() -> (f64)` |
| `dqrh` | func | 3736 | `() -> (i32)` |
| `dlaT` | func | 3014 | `(i32) -> (i32)` |
| `PFMG` | func | 3028 | `(i32 i32) -> ()` |
| `CFtj` | func | 1860 | `(i32 i32) -> (i32)` |
| `jmUl` | func | 1817 | `(i32 i32 i32 i32) -> (i32)` |
| `SZq9` | func | 3019 | `(i32) -> (i32)` |
| `Icd0` | func | 3047 | `(i32 i32) -> (i32)` |
| `c0ns` | func | 1368 | `(i32 i32) -> (i32)` |
| `i8ak` | func | 1873 | `(i32 i32 i32) -> (i32)` |
| `SQfk` | func | 1790 | `(i32 i32 i32 i32) -> ()` |
| `OlxS` | func | 2321 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `rwgW` | func | 3671 | `() -> (i32 i32)` |
| `D9DU` | func | 3795 | `(i32) -> ()` |
| `bt6F` | func | 3840 | `(i32) -> ()` |
| `leJY` | func | 3029 | `(i32) -> ()` |
| `aHhN` | func | 3012 | `(i32) -> (i32)` |
| `J3j0` | func | 3657 | `(i32) -> (i32 i32)` |
| `bG9C` | func | 1955 | `(i32 i32) -> ()` |
| `xodx` | func | 1563 | `(i32) -> (i32)` |
| `BkAq` | func | 3639 | `(i32 i32) -> (i32 i32)` |
| `sTut` | func | 3035 | `(i32) -> (i32)` |
| `Cqyf` | func | 2298 | `(i32 i32) -> ()` |
| `Guyq` | func | 3640 | `(i32 i32) -> (i32 i32)` |
| `DeSl` | func | 2880 | `(i32 i32) -> (i32)` |
| `NO3Z` | func | 3033 | `(i32) -> (i32)` |
| `TVdu` | func | 3570 | `() -> ()` |
| `vfe2` | func | 3144 | `(i32 i32) -> ()` |
| `ATMQ` | func | 3709 | `(i32 i32 i32) -> ()` |
| `sp8D` | func | 1488 | `(i32 i32 i32 i32) -> (i32)` |
| `YjQw` | func | 1062 | `(i32 i32) -> (i32)` |
| `WNvY` | func | 3637 | `(i32 i32) -> (i32 i32)` |
| `qPnS` | func | 1687 | `(i32 f64 f64) -> (i32)` |
| `sqQY` | func | 3654 | `(i32) -> (i32 i32)` |
| `GCaK` | func | 3240 | `(i32 i32 i32) -> (i32)` |
| `gHmh` | func | 2628 | `(i32 i32) -> (i32)` |
| `gbgA` | func | 3360 | `(i32) -> (i32)` |
| `Ryfj` | func | 3386 | `(i32) -> (i32)` |
| `t5fI` | func | 3698 | `(i32 i32 i32 i32) -> ()` |
| `zsth` | func | 3856 | `() -> (i32)` |
| `HVDr` | func | 3030 | `(i32 i32 i32) -> (i32)` |
| `AirG` | func | 3427 | `(i32) -> (i32)` |
| `xPnL` | func | 3222 | `(i32 i32) -> ()` |
| `Go7i` | func | 3058 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 928 · max 928
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2737296, `i32` = i32.const 2738388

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
