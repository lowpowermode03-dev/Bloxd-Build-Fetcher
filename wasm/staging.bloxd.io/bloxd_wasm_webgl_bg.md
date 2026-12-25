# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `bh5xp.f7492d1c` · analyzed 2026-12-26T06:01:44+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.17aff1997a120566fb1b.wasm
> 6,916,673 bytes (6.6 MB) · sha256 `4e99985893ec8e3b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,915,867 → 6,916,673 bytes (+806)
- data bytes 2,110,606 → 2,111,412
- name-section module id `3ad0846b1eb3f33c.12126` → `4e6a7f2bb1f4131c.12126` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/188 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,391 / 306 |
| Exports / imports | 188 / 307 |
| Code bytes (function bodies) | 4,727,767 (4.5 MB) |
| Total local variables | 36,012 |
| Instructions (scanable bodies) | 2,211,593 |
| Data segments / bytes | 7,332 / 2,111,412 |
| Element segments / entries | 1 / 834 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `4e6a7f2bb1f4131c.12126` |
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
| 11 | data | 2,170,504 | 7332 |
| 0 | custom:name | 30 | — |

## Types

200 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Se23.vmpH` | memory | `[128..14648]` |
| 0 | `Se23.O7Sq` | func | `(i32) -> (f64)` |
| 1 | `Se23.H5J1` | func | `(i32) -> (i32)` |
| 2 | `Se23.lHU9` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Se23.azx3` | func | `(i32) -> (i32)` |
| 4 | `Se23.rKfT` | func | `(i32) -> ()` |
| 5 | `Se23.xKNp` | func | `(i32 i32) -> ()` |
| 6 | `Se23.dGkg` | func | `(i32 i32) -> ()` |
| 7 | `Se23.wndW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Se23.mkwV` | func | `(i32 i32) -> (i32)` |
| 9 | `Se23.wmkK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `Se23.TNnn` | func | `(i32 i32) -> (i32)` |
| 11 | `Se23.JWmc` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `Se23.L3Sn` | func | `(i32) -> (i32)` |
| 13 | `Se23.qo8W` | func | `(i32 i32) -> (i32)` |
| 14 | `Se23.AkW3` | func | `(i32 i32) -> (i32)` |
| 15 | `Se23.owZb` | func | `(i32 i32) -> ()` |
| 16 | `Se23.RLLF` | func | `(i32) -> (i32)` |
| 17 | `Se23.GiJC` | func | `(i32) -> (i32)` |
| 18 | `Se23.x4tm` | func | `(i32) -> (i32)` |
| 19 | `Se23.FjgJ` | func | `(i32) -> ()` |
| 20 | `Se23.bAYL` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `Se23.sIHA` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `Se23.xIAw` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `Se23.mkv1` | func | `(i32) -> ()` |
| 24 | `Se23.CTbA` | func | `(i32 i32) -> ()` |
| 25 | `Se23.YM9s` | func | `(i32 i32) -> ()` |
| 26 | `Se23.aPmd` | func | `(i32 i32) -> (i32)` |
| 27 | `Se23.elJO` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `Se23.ZR0M` | func | `(i32) -> (i32)` |
| 29 | `Se23.M0KH` | func | `(i32 i32) -> ()` |
| 30 | `Se23.q5nj` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `Se23.G5IK` | func | `(i32) -> (i32)` |
| 32 | `Se23.ctlg` | func | `(i32) -> (i32)` |
| 33 | `Se23.PDFU` | func | `(i32) -> (i32)` |
| 34 | `Se23.SIZ5` | func | `() -> (f64)` |
| 35 | `Se23.u38v` | func | `(i32 i32) -> (i32)` |
| 36 | `Se23.TWIl` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `Se23.LX43` | func | `(i32) -> (i32)` |
| 38 | `Se23.fIkn` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `Se23.yemY` | func | `(i32) -> (i32)` |
| 40 | `Se23.FP4h` | func | `(i32 i32) -> ()` |
| 41 | `Se23.uP5Y` | func | `(i32 i32) -> (i32)` |
| 42 | `Se23.YuuZ` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `Se23.h9fV` | func | `(i32) -> (i32)` |
| 44 | `Se23.m8O3` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `Se23.VoYV` | func | `(i32) -> ()` |
| 46 | `Se23.Fkuh` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `Se23.sJdv` | func | `() -> (i32)` |
| 48 | `Se23.oeVo` | func | `(i32) -> (i32)` |
| 49 | `Se23.xwCB` | func | `(i32 i32 i32) -> ()` |
| 50 | `Se23.bLfP` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `Se23.vTcv` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `Se23.AdTS` | func | `(i32 i32) -> ()` |
| 53 | `Se23.ImvY` | func | `(i32 i32) -> ()` |
| 54 | `Se23.XBaU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `Se23.dgdk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `Se23.UbS2` | func | `(i32 f32 f32) -> ()` |
| 57 | `Se23.AbyA` | func | `(i32 f32 f32) -> ()` |
| 58 | `Se23.ls1x` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `Se23.UcYz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `Se23.LDPh` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `Se23.E9M4` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `Se23.Il4A` | func | `(i32 i32 i32) -> ()` |
| 63 | `Se23.INyw` | func | `(i32 i32 i32) -> ()` |
| 64 | `Se23.VSWc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `Se23.TxSO` | func | `(i32 i32 i32) -> ()` |
| 66 | `Se23.YnK5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `Se23.WIYp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Se23.y34L` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `Se23.fUHB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `Se23.CqHT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `Se23.EukK` | func | `(i32) -> (i32)` |
| 72 | `Se23.xezm` | func | `(i32) -> ()` |
| 73 | `Se23.fODd` | func | `(i32) -> ()` |
| 74 | `Se23.ADM6` | func | `(i32) -> ()` |
| 75 | `Se23.rQIT` | func | `(i32 i32) -> (i32)` |
| 76 | `Se23.Mi9K` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `Se23.KG57` | func | `(i32 i32 i32) -> ()` |
| 78 | `Se23.ytXo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `Se23.CdS2` | func | `() -> (f64)` |
| 80 | `Se23.WFOW` | func | `() -> (f64)` |
| 81 | `Se23.pXC3` | func | `(i32 i32) -> ()` |
| 82 | `Se23.JYVh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `Se23.gDc6` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `Se23.lEqL` | func | `(i32 i32 i32) -> ()` |
| 85 | `Se23.Pcah` | func | `(i32 i32 i32) -> ()` |
| 86 | `Se23.tsiF` | func | `(i32 i32) -> ()` |
| 87 | `Se23.Q0d1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `Se23.xqbQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `Se23.fl51` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `Se23.Ib7B` | func | `(i32 i32) -> ()` |
| 91 | `Se23.cv1h` | func | `(i32 i32) -> ()` |
| 92 | `Se23.vH0U` | func | `(i32) -> (i32)` |
| 93 | `Se23.qoy0` | func | `(i32 i32 i32) -> ()` |
| 94 | `Se23.nN1h` | func | `(i32 i32 i32) -> ()` |
| 95 | `Se23.CDIs` | func | `(i32) -> (i32)` |
| 96 | `Se23.D08Y` | func | `(i32) -> (i32)` |
| 97 | `Se23.jD81` | func | `(i32 i32) -> ()` |
| 98 | `Se23.MoB1` | func | `(i32 i32) -> ()` |
| 99 | `Se23.txYJ` | func | `(i32 i32) -> ()` |
| 100 | `Se23.Krj6` | func | `(i32 i32) -> ()` |
| 101 | `Se23.W3mJ` | func | `(i32 i32 i32) -> ()` |
| 102 | `Se23.AYvV` | func | `(i32 i32 i32) -> ()` |
| 103 | `Se23.CzWm` | func | `(i32 i32 f32) -> ()` |
| 104 | `Se23.Bq3B` | func | `(i32 i32 f32) -> ()` |
| 105 | `Se23.KOaa` | func | `(i32 i32 i32) -> ()` |
| 106 | `Se23.QnO7` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `Se23.MQ90` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `Se23.bgn4` | func | `(i32 i32) -> ()` |
| 109 | `Se23.chee` | func | `(i32 i32) -> ()` |
| 110 | `Se23.Mr4m` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `Se23.pZF6` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `Se23.rBiu` | func | `(i32 i32 i32) -> ()` |
| 113 | `Se23.pj7d` | func | `(i32 i32 i32) -> ()` |
| 114 | `Se23.aKxv` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `Se23.BuG1` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `Se23.nePk` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `Se23.gtBw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `Se23.VQP8` | func | `(i32 i32) -> ()` |
| 119 | `Se23.ykuG` | func | `(i32 i32) -> ()` |
| 120 | `Se23.TUyW` | func | `(i32 i32) -> (i32)` |
| 121 | `Se23.frJg` | func | `(i32 i32) -> (i32)` |
| 122 | `Se23.XgfX` | func | `(i32) -> (i32)` |
| 123 | `Se23.zu9C` | func | `(i32) -> (i32)` |
| 124 | `Se23.XbBC` | func | `(i32 i32) -> ()` |
| 125 | `Se23.IMku` | func | `(i32 i32) -> ()` |
| 126 | `Se23.MxS1` | func | `(i32) -> (i32)` |
| 127 | `Se23.tebq` | func | `(i32) -> (i32)` |
| 128 | `Se23.rEgx` | func | `(i32) -> (i32)` |
| 129 | `Se23.bLTn` | func | `(i32 i32) -> ()` |
| 130 | `Se23.JLpW` | func | `(i32 i32) -> ()` |
| 131 | `Se23.hfI7` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `Se23.JNoP` | func | `(i32 i32 i32) -> ()` |
| 133 | `Se23.jFK0` | func | `(i32 i32 i32) -> ()` |
| 134 | `Se23.TLsv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `Se23.scns` | func | `(i32 i32) -> ()` |
| 136 | `Se23.W0FH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `Se23.w86O` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `Se23.gjfe` | func | `(i32) -> ()` |
| 139 | `Se23.mMwO` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `Se23.EQuz` | func | `(i32 i32 i32) -> ()` |
| 141 | `Se23.LuFo` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `Se23.RIkG` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `Se23.zUoQ` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `Se23.gGjb` | func | `(i32 i32) -> ()` |
| 145 | `Se23.RKF5` | func | `(i32) -> (i32)` |
| 146 | `Se23.JoCE` | func | `(i32 i32) -> ()` |
| 147 | `Se23.dbYI` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `Se23.XfD1` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `Se23.K107` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `Se23.Tyzk` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `Se23.va0v` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `Se23.kHCb` | func | `(i32 i32) -> ()` |
| 153 | `Se23.XJbf` | func | `(i32 i32) -> ()` |
| 154 | `Se23.i7jr` | func | `(i32 i32) -> ()` |
| 155 | `Se23.TsF9` | func | `(i32 i32) -> ()` |
| 156 | `Se23.pcjL` | func | `(i32) -> (i32)` |
| 157 | `Se23.aHTm` | func | `(i32) -> (i32)` |
| 158 | `Se23.Je3J` | func | `(i32) -> (i32)` |
| 159 | `Se23.T11a` | func | `(i32) -> (i32)` |
| 160 | `Se23.AVej` | func | `(i32) -> (i32)` |
| 161 | `Se23.yn2p` | func | `(i32) -> (i32)` |
| 162 | `Se23.VZql` | func | `() -> (i32)` |
| 163 | `Se23.l2BM` | func | `() -> (i32)` |
| 164 | `Se23.KSmu` | func | `() -> (i32)` |
| 165 | `Se23.Ay81` | func | `() -> (i32)` |
| 166 | `Se23.Xhoa` | func | `(i32 i32) -> (i32)` |
| 167 | `Se23.azXb` | func | `(i32) -> ()` |
| 168 | `Se23.fz9F` | func | `(i32 i32) -> (i32)` |
| 169 | `Se23.ttw0` | func | `(i32) -> (i32)` |
| 170 | `Se23.g3mg` | func | `(i32) -> (i32)` |
| 171 | `Se23.m7GD` | func | `(i32 i32) -> ()` |
| 172 | `Se23.XCqY` | func | `(i32) -> (i32)` |
| 173 | `Se23.zi7R` | func | `(i32 i32) -> ()` |
| 174 | `Se23.NNCM` | func | `(i32) -> (i32)` |
| 175 | `Se23.pxGD` | func | `(i32) -> (i32)` |
| 176 | `Se23.p57u` | func | `(i32) -> ()` |
| 177 | `Se23.bUNJ` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `Se23.kxlj` | func | `(i32) -> (i32)` |
| 179 | `Se23.y1Lk` | func | `(i32) -> (i32)` |
| 180 | `Se23.gRPe` | func | `(i32 i32) -> (i32)` |
| 181 | `Se23.mVjU` | func | `(i32) -> ()` |
| 182 | `Se23.FHU8` | func | `(i32) -> (i32)` |
| 183 | `Se23.WGnw` | func | `(i32 i32) -> (i32)` |
| 184 | `Se23.o0vn` | func | `() -> (i32)` |
| 185 | `Se23.j5lx` | func | `(i32 i32) -> (i32)` |
| 186 | `Se23.q7nN` | func | `(i32 i32) -> ()` |
| 187 | `Se23.OYrQ` | func | `(i32 i32) -> ()` |
| 188 | `Se23.fhyF` | func | `(i32 i32) -> ()` |
| 189 | `Se23.muLR` | func | `(i32 i32) -> ()` |
| 190 | `Se23.ukvC` | func | `(i32 i32 i32) -> ()` |
| 191 | `Se23.TI8h` | func | `(i32 i32 i32) -> ()` |
| 192 | `Se23.Kb0j` | func | `(i32 i32) -> ()` |
| 193 | `Se23.hGg2` | func | `(i32 i32) -> ()` |
| 194 | `Se23.tcaI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `Se23.ZlmA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `Se23.O2p0` | func | `(i32 i32) -> ()` |
| 197 | `Se23.m21c` | func | `(i32 i32) -> ()` |
| 198 | `Se23.D20p` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `Se23.tXZN` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `Se23.Pjg0` | func | `(i32 f32) -> ()` |
| 201 | `Se23.tWUP` | func | `(i32 f32) -> ()` |
| 202 | `Se23.yjn2` | func | `(i32 i32) -> ()` |
| 203 | `Se23.Fn59` | func | `(i32 i32) -> ()` |
| 204 | `Se23.JVz0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `Se23.TJJ8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `Se23.N7R9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `Se23.gbVB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `Se23.zE1G` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Se23.OXlQ` | func | `(i32) -> (i32)` |
| 210 | `Se23.wItx` | func | `(i32) -> (i32)` |
| 211 | `Se23.OXO6` | func | `(i32 i32 i32) -> ()` |
| 212 | `Se23.vCbW` | func | `(i32 i32 i32) -> ()` |
| 213 | `Se23.AAH0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `Se23.MjjP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `Se23.DM00` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `Se23.lpns` | func | `(i32) -> (i32)` |
| 217 | `Se23.EavL` | func | `(i32) -> (i32)` |
| 218 | `Se23.IQ19` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `Se23.cjy7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Se23.hMrn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `Se23.KDGL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `Se23.Jjvo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `Se23.dQd1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `Se23.wonD` | func | `(i32) -> (i32)` |
| 225 | `Se23.T84U` | func | `(i32) -> (i32)` |
| 226 | `Se23.dEQJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 227 | `Se23.JVJD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 228 | `Se23.reuV` | func | `(i32 i32 i32) -> ()` |
| 229 | `Se23.PgE6` | func | `(i32 i32 i32) -> ()` |
| 230 | `Se23.oWR8` | func | `(i32 i32) -> ()` |
| 231 | `Se23.rc7C` | func | `(i32 i32) -> ()` |
| 232 | `Se23.v5Sm` | func | `(i32 i32) -> ()` |
| 233 | `Se23.GsEa` | func | `(i32 i32) -> ()` |
| 234 | `Se23.xJKN` | func | `(i32 i32) -> ()` |
| 235 | `Se23.OUSJ` | func | `(i32 i32) -> ()` |
| 236 | `Se23.YZXO` | func | `(i32 f32 f32) -> ()` |
| 237 | `Se23.UMGq` | func | `(i32 f32 f32) -> ()` |
| 238 | `Se23.oHU9` | func | `(i32 i32 i32 f32) -> ()` |
| 239 | `Se23.Hirs` | func | `(i32 i32 i32 f32) -> ()` |
| 240 | `Se23.FIne` | func | `(i32 i32 i32) -> ()` |
| 241 | `Se23.EAaF` | func | `(i32 i32) -> ()` |
| 242 | `Se23.WOPF` | func | `(i32 i32) -> ()` |
| 243 | `Se23.lhif` | func | `(i32 i32 i32) -> ()` |
| 244 | `Se23.m7nO` | func | `(i32 i32 i32) -> ()` |
| 245 | `Se23.I5yF` | func | `(i32 i32 i32) -> ()` |
| 246 | `Se23.mE7l` | func | `(i32 i32 i32) -> ()` |
| 247 | `Se23.vq5M` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `Se23.EJ84` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `Se23.gCED` | func | `(i32 i32 i32 i32) -> (i32)` |
| 250 | `Se23.QLnf` | func | `(i32 i32 i32) -> ()` |
| 251 | `Se23.GO3A` | func | `(i32 i32 i32) -> ()` |
| 252 | `Se23.W8zy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `Se23.UFg5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `Se23.QDDV` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `Se23.x1Ic` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `Se23.Eite` | func | `(i32) -> (i32)` |
| 257 | `Se23.UfZp` | func | `(i32) -> (i32)` |
| 258 | `Se23.R33h` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `Se23.TqPQ` | func | `(i32 i32) -> ()` |
| 260 | `Se23.l0ij` | func | `(i32 i32) -> ()` |
| 261 | `Se23.hn3C` | func | `(i32 i32) -> (i32)` |
| 262 | `Se23.vVvv` | func | `(i32 i32) -> (i32)` |
| 263 | `Se23.RTJa` | func | `(i32 i32 i32 i32) -> ()` |
| 264 | `Se23.lKYp` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `Se23.G2FH` | func | `(i32 i32) -> ()` |
| 266 | `Se23.VDDQ` | func | `(i32 i32) -> ()` |
| 267 | `Se23.sh9u` | func | `(i32) -> (i32)` |
| 268 | `Se23.rdRT` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `Se23.QaBF` | func | `(i32 i32 i32 f32) -> ()` |
| 270 | `Se23.PBki` | func | `(i32) -> ()` |
| 271 | `Se23.i3Jx` | func | `(i32 i32) -> ()` |
| 272 | `Se23.cIsn` | func | `(i32 i32) -> ()` |
| 273 | `Se23.duAR` | func | `(i32 i32) -> ()` |
| 274 | `Se23.D4m6` | func | `(i32 i32) -> ()` |
| 275 | `Se23.ERKu` | func | `(i32 i32) -> ()` |
| 276 | `Se23.Vdyl` | func | `(i32 i32) -> ()` |
| 277 | `Se23.una5` | func | `(i32 i32) -> ()` |
| 278 | `Se23.UZqG` | func | `(i32 i32) -> ()` |
| 279 | `Se23.s0gX` | func | `(i32) -> (i32)` |
| 280 | `Se23.LO8k` | func | `(i32) -> (i32)` |
| 281 | `Se23.QMy3` | func | `(i32) -> (i32)` |
| 282 | `Se23.dEat` | func | `(i32) -> (i32)` |
| 283 | `Se23.oKcW` | func | `(i32 i32 i32 i32) -> ()` |
| 284 | `Se23.gqPt` | func | `(i32) -> ()` |
| 285 | `Se23.EwZH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `Se23.afUB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `Se23.k7Wt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `Se23.h5th` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `Se23.DHBA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `Se23.PteP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `Se23.WfEk` | func | `(i32 i32) -> ()` |
| 292 | `Se23.keEw` | func | `(i32) -> ()` |
| 293 | `Se23.xnwj` | func | `(i32 i32) -> ()` |
| 294 | `Se23.vzux` | func | `(i32) -> (i32)` |
| 295 | `Se23.K8oi` | func | `(i32 i32) -> (i32)` |
| 296 | `Se23.YsLW` | func | `(i32 i32) -> (i32)` |
| 297 | `Se23.Yux9` | func | `(i32 i32) -> (i32)` |
| 298 | `Se23.kJwe` | func | `(f64) -> (i32)` |
| 299 | `Se23.pKzj` | func | `(i32 i32) -> (i32)` |
| 300 | `Se23.m9GF` | func | `(i32 i32) -> (i32)` |
| 301 | `Se23.mL8B` | func | `(i32 i32) -> (i32)` |
| 302 | `Se23.oXyS` | func | `(i32 i32) -> (i32)` |
| 303 | `Se23.ji1o` | func | `(i32 i32) -> (i32)` |
| 304 | `Se23.HIVQ` | func | `(i32 i32) -> (i32)` |
| 305 | `Se23.Dquj` | func | `(i32 i32) -> (i32)` |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `YjY9` | func | 2872 | `(i32 i32) -> ()` |
| `iN9W` | func | 1731 | `(i32 i32 i32) -> (i32)` |
| `hwom` | func | 2889 | `(i32 i32) -> (i32)` |
| `RhW9` | func | 3082 | `(i32 i32 i32) -> (i32)` |
| `RdJ7` | func | 775 | `(i32) -> (i32)` |
| `wO3W` | func | 1355 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `gQMu` | func | 3603 | `() -> ()` |
| `fNC0` | func | 2298 | `(i32 i32) -> ()` |
| `n13s` | func | 2690 | `(i32 i32) -> (i32)` |
| `S2KK` | func | 3498 | `() -> (i32 i32)` |
| `Dhh5` | func | 2172 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `JGQf` | func | 3653 | `() -> (f64)` |
| `b9C7` | func | 2879 | `(i32) -> (i32)` |
| `aaTY` | func | 986 | `(i32 i32) -> (i32)` |
| `Zk8z` | func | 1861 | `(i32 i32 i32 i32) -> (i32)` |
| `ybxz` | func | 3482 | `(i32) -> (i32 i32)` |
| `rFYe` | func | 2324 | `(i32 f64) -> (i32)` |
| `O1Lt` | func | 2859 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `OGGX` | func | 3468 | `(i32 i32) -> (i32 i32)` |
| `Hm2R` | func | 2611 | `(i32 i32) -> ()` |
| `Xva5` | func | 2776 | `(i32 i32 f64) -> ()` |
| `a5R0` | func | 2901 | `(i32 i32) -> ()` |
| `AbGL` | func | 2594 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zbs1` | func | 3659 | `(i32) -> ()` |
| `mKOf` | func | 748 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lwhf` | func | 632 | `(i32 i32 i32) -> (i32)` |
| `UaAV` | func | 2729 | `(i32 i32) -> (i32)` |
| `KwT7` | func | 2899 | `(i32) -> (i32)` |
| `XkOJ` | func | 2178 | `(i32) -> ()` |
| `W4er` | func | 3221 | `(i32) -> (i32)` |
| `JG2p` | func | 987 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wB1E` | func | 2849 | `() -> (i32)` |
| `SUce` | func | 3687 | `() -> (i32)` |
| `CsVI` | func | 3232 | `(i32) -> (i32)` |
| `d9SB` | func | 1466 | `(i32 i32 i32 i32) -> ()` |
| `C6Op` | func | 2519 | `(i32 i32) -> (i32)` |
| `mdmd` | func | 2607 | `(i32 i32 i32 i32 i32) -> ()` |
| `tPcX` | func | 1674 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wLXY` | func | 2775 | `(i32) -> (i32)` |
| `CHAp` | func | 1551 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Xo58` | func | 2861 | `(i32) -> (i32)` |
| `OMhR` | func | 2854 | `(i32) -> (f64)` |
| `KI9C` | func | 2898 | `(i32) -> (i32)` |
| `O1EV` | func | 3483 | `(i32) -> (i32 i32)` |
| `UuT9` | func | 2258 | `(i32) -> (i32)` |
| `QBFP` | func | 2090 | `() -> (i32)` |
| `VMxJ` | func | 3472 | `(i32 i32) -> (i32 i32)` |
| `cGj4` | func | 2996 | `(i32 i32) -> ()` |
| `hHk8` | func | 1356 | `(i32 i32 i32 i32) -> (i32)` |
| `iOTd` | func | 3438 | `(i32 i32) -> ()` |
| `Ptp7` | func | 2862 | `(i32) -> (i32)` |
| `K8HS` | func | 2692 | `(i32 i32) -> (i32)` |
| `ASEo` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `I6re` | func | 2235 | `(i32) -> (i32)` |
| `Ttyu` | func | 3470 | `(i32 i32) -> (i32 i32)` |
| `guyN` | func | 1811 | `(i32 f64 f64 f64) -> (i32)` |
| `q5yY` | func | 2858 | `(i32) -> (i32)` |
| `rjXV` | func | 2954 | `(i32) -> ()` |
| `lG9W` | func | 3481 | `(i32) -> (i32 i32)` |
| `sy4d` | func | 1457 | `(i32 i32) -> (i32)` |
| `GEeu` | func | 1843 | `(i32 i32 i32 i32 i32) -> ()` |
| `UG3d` | func | 1656 | `(i32 i32 i32 i32) -> ()` |
| `rtmd` | func | 3199 | `(i32) -> (i32)` |
| `uKn3` | func | 2790 | `(i32 i32) -> ()` |
| `rEx7` | func | 2098 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `V585` | func | 469 | `(i32 f64 i32) -> (i32)` |
| `fyRW` | func | 1502 | `(i32 i32 i32) -> (i32)` |
| `fj0m` | func | 3485 | `(i32) -> (i32 i32)` |
| `mV7U` | func | 1783 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KUyE` | func | 2014 | `(i32 i32) -> (i32)` |
| `HiMU` | func | 1005 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `wSLH` | func | 3673 | `() -> (i32)` |
| `mEGS` | func | 3431 | `(i32 i32 i32 i32) -> (i32)` |
| `XCkZ` | func | 2856 | `(i32) -> (i32)` |
| `MDEV` | func | 3404 | `() -> ()` |
| `gGex` | func | 837 | `(i32 i32 i32) -> (i32)` |
| `KuWP` | func | 2449 | `(i32) -> (i32)` |
| `arIM` | func | 2900 | `(i32) -> (i32)` |
| `IZOu` | func | 3483 | `(i32) -> (i32 i32)` |
| `UGBW` | func | 2689 | `(i32 i32) -> (i32)` |
| `JHAE` | func | 1241 | `(i32 i32) -> (i32)` |
| `OO0C` | func | 3460 | `(i32 i32 i32) -> (i32 i32)` |
| `TjAO` | func | 1862 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `x4wB` | func | 1720 | `(i32 i32) -> (i32)` |
| `O5LE` | func | 815 | `(i32 i32 i32 i32) -> (i32)` |
| `huoB` | func | 2857 | `(i32) -> (i32)` |
| `gCOC` | func | 3658 | `(i32) -> (i32)` |
| `m6lL` | func | 1452 | `(i32) -> ()` |
| `zYuH` | func | 2890 | `(i32 i32) -> (i32)` |
| `ujGc` | func | 3480 | `(i32) -> (i32 i32)` |
| `HAXE` | func | 2874 | `(i32 i32 i32) -> (i32)` |
| `T8mR` | func | 3686 | `() -> (i32)` |
| `bcxM` | func | 2091 | `(i32 f64) -> (f64)` |
| `PwCd` | func | 3500 | `() -> (i32 i32)` |
| `AewR` | func | 2486 | `(i32 i32) -> (i32)` |
| `EAKi` | func | 1581 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `enUo` | func | 1487 | `(i32 i32) -> (i32)` |
| `hct7` | func | 2938 | `(i32 i32) -> ()` |
| `qibE` | func | 2873 | `(i32) -> ()` |
| `roRB` | func | 3466 | `(i32 i32) -> (i32 i32)` |
| `yZLH` | func | 1552 | `(i32 f64 f64) -> (i32)` |
| `xZVD` | global | 2 | `` |
| `NteU` | func | 771 | `(f64) -> (f64)` |
| `amuc` | func | 1688 | `(i32 i32) -> (i32)` |
| `cX6g` | func | 2863 | `(i32) -> (i32)` |
| `lUKg` | func | 3497 | `() -> (i32 i32)` |
| `m41P` | func | 1760 | `(i32 i32 i32 i32) -> (i32)` |
| `YCtW` | func | 3611 | `(i32) -> ()` |
| `LFBr` | func | 3447 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `BHhV` | func | 785 | `(i32 i32) -> (i32)` |
| `rFYj` | func | 2078 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Gdfd` | func | 1679 | `(i32 i32 i32 i32) -> (i32)` |
| `N6gl` | func | 649 | `(i32 i32) -> (i32)` |
| `m8dQ` | func | 2365 | `(i32 i32) -> ()` |
| `PV81` | func | 3270 | `(i32) -> (i32)` |
| `pF61` | func | 2888 | `(i32) -> (i32)` |
| `SxKt` | func | 3207 | `(i32) -> (i32)` |
| `j0j0` | func | 2393 | `(i32 i32 f64) -> ()` |
| `H1Qq` | func | 3440 | `(i32) -> (i32)` |
| `DLTR` | func | 1242 | `(i32 i32) -> ()` |
| `GSUW` | func | 1630 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `goHT` | func | 1392 | `(i32 i32 i32) -> ()` |
| `nDsV` | func | 2117 | `(i32 i32 i32 i32) -> (i32)` |
| `ugNB` | func | 2997 | `() -> (i32)` |
| `JAU3` | func | 2973 | `(i32) -> ()` |
| `yvwZ` | func | 3499 | `() -> (i32 i32)` |
| `wcaY` | func | 2684 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Zv7j` | func | 3537 | `(i32 i32) -> ()` |
| `bWld` | func | 3536 | `(i32 i32 i32) -> ()` |
| `mjxC` | func | 2800 | `(i32) -> (i32)` |
| `nniG` | func | 2163 | `(i32 i32) -> (i32)` |
| `B8eG` | func | 2837 | `(i32) -> (i32)` |
| `Bih3` | func | 2366 | `(i32 i32) -> (i32)` |
| `EkKf` | func | 956 | `(i32 i32) -> (i32)` |
| `vJnt` | func | 2639 | `(i32 i32) -> ()` |
| `FD5Y` | func | 1440 | `(i32) -> (i32)` |
| `Qxl7` | func | 1991 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ae8S` | func | 2144 | `(i32 i32 f64 f64 f64) -> ()` |
| `HuGd` | func | 1558 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `c2Dt` | func | 3467 | `(i32 i32) -> (i32 i32)` |
| `K6G2` | func | 3526 | `(i32 i32 i32 i32) -> ()` |
| `qC9y` | func | 1633 | `() -> (i32)` |
| `LSA3` | func | 2836 | `(i32 i32) -> ()` |
| `fkzo` | func | 3484 | `(i32) -> (i32 i32)` |
| `HHBz` | func | 3243 | `(i32) -> ()` |
| `APQd` | func | 1940 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Mduz` | func | 1719 | `(i32 i32) -> (i32)` |
| `xaP6` | func | 2691 | `(i32 i32) -> (i32)` |
| `sULj` | func | 3471 | `(i32 i32) -> (i32 i32)` |
| `w2zE` | func | 2855 | `(i32) -> (i32)` |
| `rLbr` | func | 2259 | `(i32 i32 i32 i32) -> ()` |
| `CvWh` | func | 1807 | `(i32 i32) -> ()` |
| `UrEN` | func | 2342 | `(i32 f64 f64 f64) -> (i32)` |
| `lIKd` | func | 736 | `(i32 i32) -> (i32)` |
| `W2D1` | global | 1 | `` |
| `k82s` | func | 1578 | `(i32 i32) -> (i32)` |
| `kjGJ` | func | 2476 | `(i32 f64) -> (i32)` |
| `v905` | func | 2877 | `(i32) -> (i32)` |
| `UXUE` | func | 3613 | `(i32) -> ()` |
| `qABx` | func | 1998 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `L9Jc` | func | 1722 | `(i32 f64) -> (f64)` |
| `yOr6` | func | 2151 | `(i32 i32) -> ()` |
| `Rl79` | func | 2569 | `(i32 f64) -> (i32)` |
| `lhYZ` | func | 2743 | `(i32 i32 i32 i32) -> (i32)` |
| `vuEJ` | func | 2751 | `(i32) -> (f64)` |
| `PmKd` | func | 2876 | `(i32) -> (i32)` |
| `ZP8o` | func | 1817 | `(i32) -> ()` |
| `PvH4` | func | 1415 | `(i32 i32 i32) -> (i32)` |
| `aMNQ` | func | 3671 | `() -> (i32)` |
| `pcbh` | func | 3425 | `(i32 i32) -> (i32)` |
| `OokT` | func | 940 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `VSVK` | func | 3563 | `() -> (i32)` |
| `n4lP` | func | 2544 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tscc` | func | 1707 | `(i32 i32) -> (i32)` |
| `jXD8` | func | 3593 | `(i32 i32 i32) -> ()` |
| `mlrX` | func | 3602 | `(i32) -> ()` |
| `tKs2` | func | 2878 | `(i32 i32) -> ()` |
| `DSEa` | func | 1795 | `(i32 i32) -> (i32)` |
| `l3zF` | func | 1030 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tCvH` | func | 3291 | `(i32) -> (f64)` |
| `NjUV` | func | 1432 | `(i32) -> (i32)` |
| `cPeJ` | func | 2860 | `(i32) -> (i32)` |
| `wJXr` | func | 2789 | `(i32 i32) -> ()` |
| `AFUk` | func | 1584 | `(i32) -> (i32)` |
| `lkqF` | func | 1684 | `(i32 i32 i32 i32) -> ()` |
| `T4su` | func | 3469 | `(i32 i32) -> (i32 i32)` |
| `LABC` | func | 2744 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 835 · max 835
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3383744, `i32` = i32.const 3384580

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
