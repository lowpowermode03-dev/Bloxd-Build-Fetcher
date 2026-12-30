# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `f61kqq.249dffbe` · analyzed 2026-12-31T01:33:30+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.3d87694c7976f091e891.wasm
> 6,460,947 bytes (6.2 MB) · sha256 `b400becfde18e5ba…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,450,142 → 6,460,947 bytes (+10,805)
- defined functions 3,481 → 3,486
- code bytes 4,893,054 → 4,901,417
- data bytes 1,501,644 → 1,504,041
- name-section module id `9047778c4bdd287b.13490` → `0f7406669aa0b324.13512`
- export signatures: +1 × `(i32 f32 f32) -> ()`
- export identifiers rotated by the obfuscator: 1/189 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,486 / 403 |
| Exports / imports | 189 / 404 |
| Code bytes (function bodies) | 4,901,417 (4.7 MB) |
| Total local variables | 37,167 |
| Instructions (scanable bodies) | 2,289,885 |
| Data segments / bytes | 4,393 / 1,504,041 |
| Element segments / entries | 1 / 928 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `0f7406669aa0b324.13512` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,662 | 192 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,552 | 3486 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,513 | 189 |
| 9 | element | 1,863 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,907,806 | 3486 |
| 11 | data | 1,539,593 | 4393 |
| 0 | custom:name | 30 | — |

## Types

192 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Ybfy.r3p0` | memory | `[128..14648]` |
| 0 | `Ybfy.eY1P` | func | `(i32) -> (i32)` |
| 1 | `Ybfy.YMI3` | func | `(i32) -> (f64)` |
| 2 | `Ybfy.M3mV` | func | `(i32 i32) -> (i32)` |
| 3 | `Ybfy.ok32` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `Ybfy.lY1d` | func | `(i32) -> ()` |
| 5 | `Ybfy.R2WJ` | func | `(i32) -> (i32)` |
| 6 | `Ybfy.TNCT` | func | `(i32 i32 i32) -> ()` |
| 7 | `Ybfy.qNoM` | func | `(i32) -> (i32)` |
| 8 | `Ybfy.Ww8U` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `Ybfy.yFbC` | func | `(i32) -> (i32)` |
| 10 | `Ybfy.tqlm` | func | `(i32 i32) -> ()` |
| 11 | `Ybfy.KyEA` | func | `(i32 i32) -> ()` |
| 12 | `Ybfy.tgF7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `Ybfy.Ptn0` | func | `(i32 i32) -> (i32)` |
| 14 | `Ybfy.p7b6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `Ybfy.BU4o` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `Ybfy.oXnD` | func | `(i32) -> (i32)` |
| 17 | `Ybfy.a9yh` | func | `(i32 i32) -> (i32)` |
| 18 | `Ybfy.XkfR` | func | `(i32 i32) -> (i32)` |
| 19 | `Ybfy.UCGo` | func | `(i32 i32) -> ()` |
| 20 | `Ybfy.hMa8` | func | `(i32) -> (i32)` |
| 21 | `Ybfy.J9nh` | func | `(i32) -> (i32)` |
| 22 | `Ybfy.HVDj` | func | `(i32) -> (i32)` |
| 23 | `Ybfy.qlVD` | func | `(i32 i32 i32) -> ()` |
| 24 | `Ybfy.msVB` | func | `(i32) -> (i32)` |
| 25 | `Ybfy.FWOj` | func | `(i32 i32) -> (i32)` |
| 26 | `Ybfy.GQhk` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `Ybfy.dqTL` | func | `(i32 i32) -> (i32)` |
| 28 | `Ybfy.kL2N` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `Ybfy.pVVb` | func | `(i32) -> (i32)` |
| 30 | `Ybfy.AsNe` | func | `(i32) -> (i32)` |
| 31 | `Ybfy.EMl7` | func | `(i32) -> (i32)` |
| 32 | `Ybfy.jlcK` | func | `(i32) -> (i32)` |
| 33 | `Ybfy.w7yt` | func | `(i32) -> (i32)` |
| 34 | `Ybfy.cm1E` | func | `(i32) -> (i32)` |
| 35 | `Ybfy.Hkqz` | func | `() -> (i32)` |
| 36 | `Ybfy.bmLe` | func | `(i32 i32 i32) -> ()` |
| 37 | `Ybfy.bwru` | func | `(i32 i32) -> (i32)` |
| 38 | `Ybfy.X2PR` | func | `(i32) -> (i32)` |
| 39 | `Ybfy.H2IV` | func | `(i32) -> (i32)` |
| 40 | `Ybfy.W7do` | func | `(i32) -> ()` |
| 41 | `Ybfy.YAI8` | func | `(i32) -> (i32)` |
| 42 | `Ybfy.aTwo` | func | `(i32) -> (i32)` |
| 43 | `Ybfy.hy1W` | func | `(i32) -> ()` |
| 44 | `Ybfy.KcRJ` | func | `(i32) -> ()` |
| 45 | `Ybfy.cFMs` | func | `(i32 i32) -> ()` |
| 46 | `Ybfy.HFH2` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `Ybfy.lyL3` | func | `(i32) -> ()` |
| 48 | `Ybfy.twno` | func | `(i32) -> ()` |
| 49 | `Ybfy.swNM` | func | `() -> (i32)` |
| 50 | `Ybfy.ZWr9` | func | `(i32 i32) -> (i32)` |
| 51 | `Ybfy.qTTx` | func | `(i32 i32) -> (i32)` |
| 52 | `Ybfy.OxEE` | func | `(i32) -> (i32)` |
| 53 | `Ybfy.odtR` | func | `(i32) -> (i32)` |
| 54 | `Ybfy.OXR0` | func | `(i32) -> (i32)` |
| 55 | `Ybfy.VjEZ` | func | `(i32 i32) -> ()` |
| 56 | `Ybfy.ze10` | func | `(i32) -> (i32)` |
| 57 | `Ybfy.M0bI` | func | `(i32) -> ()` |
| 58 | `Ybfy.Eo2h` | func | `(i32 i32) -> (i32)` |
| 59 | `Ybfy.ie0A` | func | `(i32) -> (i32)` |
| 60 | `Ybfy.uVtY` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `Ybfy.YN8V` | func | `(i32) -> (i32)` |
| 62 | `Ybfy.U7HZ` | func | `(i32 i32) -> ()` |
| 63 | `Ybfy.PeLi` | func | `(i32 i32) -> (i32)` |
| 64 | `Ybfy.EcPd` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `Ybfy.EGYJ` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `Ybfy.ZmhB` | func | `(i32) -> (i32)` |
| 67 | `Ybfy.nvBQ` | func | `(i32 i32) -> (i32)` |
| 68 | `Ybfy.o2JN` | func | `(i32 i32 i32) -> ()` |
| 69 | `Ybfy.VW3o` | func | `(i32 i32) -> ()` |
| 70 | `Ybfy.YKPg` | func | `(i32) -> (i32)` |
| 71 | `Ybfy.mLu1` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `Ybfy.Odz4` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `Ybfy.Azac` | func | `(i32) -> ()` |
| 74 | `Ybfy.OoCf` | func | `(i32 i32 i32) -> ()` |
| 75 | `Ybfy.Ampd` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `Ybfy.Un7v` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `Ybfy.r8se` | func | `(i32 i32 f64) -> ()` |
| 78 | `Ybfy.BoGI` | func | `(i32) -> (i32)` |
| 79 | `Ybfy.COn6` | func | `(i32 i32) -> ()` |
| 80 | `Ybfy.wDX7` | func | `(i32 i32 i32) -> ()` |
| 81 | `Ybfy.yOpC` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `Ybfy.hvjL` | func | `(i32 i32) -> ()` |
| 83 | `Ybfy.LRna` | func | `(i32 i32 i32) -> ()` |
| 84 | `Ybfy.IEAd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `Ybfy.s1eD` | func | `(i32) -> ()` |
| 86 | `Ybfy.ZnjC` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `Ybfy.jqIP` | func | `(i32 i32 i32) -> ()` |
| 88 | `Ybfy.F2yX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `Ybfy.KV5E` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `Ybfy.W3yo` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `Ybfy.zv7A` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `Ybfy.qEru` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `Ybfy.I5pd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `Ybfy.qvyL` | func | `(i32 i32 i32) -> ()` |
| 95 | `Ybfy.N3Vf` | func | `(i32) -> ()` |
| 96 | `Ybfy.Rw0Z` | func | `(i32) -> (i32)` |
| 97 | `Ybfy.jQg4` | func | `(i32 i32) -> (i32)` |
| 98 | `Ybfy.xAO3` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `Ybfy.vxwB` | func | `(i32 i32 i32) -> ()` |
| 100 | `Ybfy.uKhm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `Ybfy.edke` | func | `() -> (f64)` |
| 102 | `Ybfy.JMn6` | func | `() -> (f64)` |
| 103 | `Ybfy.tt8g` | func | `(i32 i32) -> ()` |
| 104 | `Ybfy.cvEN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `Ybfy.gMcx` | func | `(i32) -> (i32)` |
| 106 | `Ybfy.zl5v` | func | `(i32) -> (i32)` |
| 107 | `Ybfy.t4FC` | func | `(i32) -> (i32)` |
| 108 | `Ybfy.dEOR` | func | `() -> (i32)` |
| 109 | `Ybfy.vAB9` | func | `() -> (i32)` |
| 110 | `Ybfy.Aacy` | func | `() -> (i32)` |
| 111 | `Ybfy.H9ty` | func | `() -> (i32)` |
| 112 | `Ybfy.Y3km` | func | `(i32 i32) -> (i32)` |
| 113 | `Ybfy.UeoR` | func | `(i32) -> ()` |
| 114 | `Ybfy.abAs` | func | `(i32 i32) -> (i32)` |
| 115 | `Ybfy.vb5w` | func | `(i32) -> (i32)` |
| 116 | `Ybfy.PfBD` | func | `() -> (f64)` |
| 117 | `Ybfy.g3xM` | func | `(i32 i32) -> (i32)` |
| 118 | `Ybfy.sp2N` | func | `(i32) -> (i32)` |
| 119 | `Ybfy.LeJL` | func | `(i32 i32) -> ()` |
| 120 | `Ybfy.QDfP` | func | `(i32 i32) -> ()` |
| 121 | `Ybfy.uYu7` | func | `(i32 i32) -> ()` |
| 122 | `Ybfy.siRL` | func | `(i32 f32) -> ()` |
| 123 | `Ybfy.S2fd` | func | `(i32 f32) -> ()` |
| 124 | `Ybfy.HXfp` | func | `(i32 i32) -> ()` |
| 125 | `Ybfy.g5G9` | func | `(i32 i32) -> ()` |
| 126 | `Ybfy.bZzv` | func | `(i32 i32) -> ()` |
| 127 | `Ybfy.UF7O` | func | `(i32 i32) -> ()` |
| 128 | `Ybfy.Ia44` | func | `(i32 i32 i32) -> ()` |
| 129 | `Ybfy.Xxgb` | func | `(i32 i32) -> (i32)` |
| 130 | `Ybfy.RRRR` | func | `(i32 i32) -> (i32)` |
| 131 | `Ybfy.A14T` | func | `(i32 i32) -> ()` |
| 132 | `Ybfy.sVsq` | func | `(i32 i32) -> ()` |
| 133 | `Ybfy.TQp2` | func | `(i32 i32) -> ()` |
| 134 | `Ybfy.uXpO` | func | `(i32 i32) -> ()` |
| 135 | `Ybfy.et43` | func | `(i32 f64) -> ()` |
| 136 | `Ybfy.OYXy` | func | `(i32 f64) -> ()` |
| 137 | `Ybfy.iZ1F` | func | `(i32 i32) -> ()` |
| 138 | `Ybfy.Gy12` | func | `(i32 i32 i32) -> ()` |
| 139 | `Ybfy.a5aF` | func | `(i32 i32) -> ()` |
| 140 | `Ybfy.du6X` | func | `(i32 i32) -> (i32)` |
| 141 | `Ybfy.L4on` | func | `(i32 i32 i32) -> ()` |
| 142 | `Ybfy.w7gb` | func | `(i32 i32 i32) -> ()` |
| 143 | `Ybfy.UC5A` | func | `(i32 i32) -> (i32)` |
| 144 | `Ybfy.Xa7Y` | func | `(i32 i32) -> (i32)` |
| 145 | `Ybfy.mvhT` | func | `(i32 i32 i32) -> ()` |
| 146 | `Ybfy.Y05C` | func | `(i32 i32 i32) -> ()` |
| 147 | `Ybfy.ZnvH` | func | `(i32 i32) -> (i32)` |
| 148 | `Ybfy.OBiW` | func | `(i32 i32) -> (i32)` |
| 149 | `Ybfy.eu22` | func | `(i32) -> (i32)` |
| 150 | `Ybfy.KgJL` | func | `(i32) -> (i32)` |
| 151 | `Ybfy.eUWw` | func | `(i32 i32) -> ()` |
| 152 | `Ybfy.uxIw` | func | `(i32 i32) -> ()` |
| 153 | `Ybfy.TrXC` | func | `(i32 i32) -> ()` |
| 154 | `Ybfy.UMgi` | func | `(i32 i32) -> ()` |
| 155 | `Ybfy.jSCx` | func | `(i32 i32) -> ()` |
| 156 | `Ybfy.m4JL` | func | `(i32 i32) -> ()` |
| 157 | `Ybfy.Rz0e` | func | `(i32 i32) -> ()` |
| 158 | `Ybfy.YIEB` | func | `(i32 f64) -> ()` |
| 159 | `Ybfy.plQm` | func | `(i32 i32) -> ()` |
| 160 | `Ybfy.kXcM` | func | `(i32 i32) -> ()` |
| 161 | `Ybfy.gcnD` | func | `(i32 i32) -> ()` |
| 162 | `Ybfy.Bvld` | func | `(i32 i32) -> ()` |
| 163 | `Ybfy.A0A5` | func | `(i32 i32) -> ()` |
| 164 | `Ybfy.MD6K` | func | `(i32 i32) -> ()` |
| 165 | `Ybfy.cVff` | func | `(i32 i32) -> ()` |
| 166 | `Ybfy.WU4a` | func | `(i32 i32) -> ()` |
| 167 | `Ybfy.TTJG` | func | `(i32 i32) -> ()` |
| 168 | `Ybfy.O6Ob` | func | `(i32 i32 i32) -> ()` |
| 169 | `Ybfy.wAD4` | func | `(i32 i32 i32) -> ()` |
| 170 | `Ybfy.IfK0` | func | `(i32 i32) -> (i32)` |
| 171 | `Ybfy.eJ5W` | func | `(i32 i32) -> ()` |
| 172 | `Ybfy.dqjJ` | func | `(i32 i32) -> ()` |
| 173 | `Ybfy.VNXe` | func | `(i32 f64) -> ()` |
| 174 | `Ybfy.IYSI` | func | `(i32 i32) -> ()` |
| 175 | `Ybfy.GKHB` | func | `(i32 i32) -> ()` |
| 176 | `Ybfy.tjGb` | func | `(i32 i32) -> ()` |
| 177 | `Ybfy.KizT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `Ybfy.opmL` | func | `(i32 i32) -> ()` |
| 179 | `Ybfy.dSGl` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `Ybfy.ol1D` | func | `(i32 f64) -> ()` |
| 181 | `Ybfy.rwo4` | func | `(i32 f64) -> ()` |
| 182 | `Ybfy.iVzP` | func | `(i32 f64) -> ()` |
| 183 | `Ybfy.EXYT` | func | `(i32 f64) -> ()` |
| 184 | `Ybfy.iQrw` | func | `(i32 i32) -> ()` |
| 185 | `Ybfy.GLaM` | func | `(i32 i32) -> ()` |
| 186 | `Ybfy.FeUO` | func | `(i32 i32) -> ()` |
| 187 | `Ybfy.pRx9` | func | `(i32 i32) -> ()` |
| 188 | `Ybfy.ucj4` | func | `(i32 i32) -> ()` |
| 189 | `Ybfy.YUES` | func | `(i32 i32 i32) -> ()` |
| 190 | `Ybfy.YSn2` | func | `(i32 i32) -> ()` |
| 191 | `Ybfy.xwE5` | func | `(i32 f32) -> ()` |
| 192 | `Ybfy.ikOf` | func | `(i32 i32) -> ()` |
| 193 | `Ybfy.WdDY` | func | `(i32 i32) -> ()` |
| 194 | `Ybfy.hMP7` | func | `(i32 i32) -> ()` |
| 195 | `Ybfy.PMyB` | func | `(i32 i32) -> ()` |
| 196 | `Ybfy.PnVM` | func | `(i32 i32) -> ()` |
| 197 | `Ybfy.WjUa` | func | `(i32 i32) -> ()` |
| 198 | `Ybfy.GuJ1` | func | `(i32 i32) -> ()` |
| 199 | `Ybfy.i4m2` | func | `(i32 i32) -> ()` |
| 200 | `Ybfy.J32I` | func | `(i32 i32) -> ()` |
| 201 | `Ybfy.u6eS` | func | `(i32 i32) -> ()` |
| 202 | `Ybfy.GWpU` | func | `(i32 i32) -> ()` |
| 203 | `Ybfy.qEGE` | func | `(i32 i32) -> ()` |
| 204 | `Ybfy.whMf` | func | `(i32 i32) -> (i32)` |
| 205 | `Ybfy.tQ6p` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `Ybfy.hhPl` | func | `(i32 i32) -> ()` |
| 207 | `Ybfy.vzO9` | func | `(i32 i32 i32) -> ()` |
| 208 | `Ybfy.I48p` | func | `(i32 i32) -> (i32)` |
| 209 | `Ybfy.R3Gr` | func | `(i32) -> (i32)` |
| 210 | `Ybfy.lwNO` | func | `(i32 i32) -> ()` |
| 211 | `Ybfy.OGsF` | func | `(i32 i32) -> ()` |
| 212 | `Ybfy.csu3` | func | `(i32 i32) -> ()` |
| 213 | `Ybfy.E5pq` | func | `(i32 i32) -> ()` |
| 214 | `Ybfy.jvFt` | func | `(i32 i32) -> ()` |
| 215 | `Ybfy.iiwn` | func | `(i32 i32) -> ()` |
| 216 | `Ybfy.hxLJ` | func | `(i32 i32) -> ()` |
| 217 | `Ybfy.WQyP` | func | `(i32 i32) -> ()` |
| 218 | `Ybfy.KGI2` | func | `(i32) -> (i32)` |
| 219 | `Ybfy.qmxg` | func | `(i32 i32 i32) -> ()` |
| 220 | `Ybfy.w8Bc` | func | `(i32 i32) -> ()` |
| 221 | `Ybfy.SQ5k` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `Ybfy.WKvo` | func | `(i32 i32) -> ()` |
| 223 | `Ybfy.bZR5` | func | `(i32) -> ()` |
| 224 | `Ybfy.Jw6Y` | func | `(i32 i32) -> ()` |
| 225 | `Ybfy.MZUc` | func | `(i32) -> (i32)` |
| 226 | `Ybfy.XEVE` | func | `(i32 i32 i32) -> ()` |
| 227 | `Ybfy.xS2s` | func | `(i32 i32) -> ()` |
| 228 | `Ybfy.Wpou` | func | `(i32 i32) -> ()` |
| 229 | `Ybfy.RTbM` | func | `(i32 i32) -> ()` |
| 230 | `Ybfy.KTmj` | func | `(i32 i32) -> ()` |
| 231 | `Ybfy.LQFj` | func | `(i32 i32) -> (i32)` |
| 232 | `Ybfy.oseL` | func | `(i32 i32) -> ()` |
| 233 | `Ybfy.UKZB` | func | `(i32 i32) -> ()` |
| 234 | `Ybfy.TIYL` | func | `(i32 i32) -> ()` |
| 235 | `Ybfy.jUiH` | func | `(i32 i32) -> ()` |
| 236 | `Ybfy.jnOj` | func | `(i32 i32) -> ()` |
| 237 | `Ybfy.dEsg` | func | `(i32 i32) -> ()` |
| 238 | `Ybfy.lmeK` | func | `(i32 i32) -> ()` |
| 239 | `Ybfy.hSGg` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `Ybfy.mTrB` | func | `(i32) -> (i32)` |
| 241 | `Ybfy.YkEr` | func | `(i32) -> ()` |
| 242 | `Ybfy.PAkg` | func | `(i32 f64) -> ()` |
| 243 | `Ybfy.nT17` | func | `(i32 i32) -> ()` |
| 244 | `Ybfy.qNEd` | func | `(i32 i32) -> ()` |
| 245 | `Ybfy.h4Qu` | func | `(i32 i32 i32) -> ()` |
| 246 | `Ybfy.nMzh` | func | `(i32 i32) -> (i32)` |
| 247 | `Ybfy.S7HY` | func | `(i32 i32) -> ()` |
| 248 | `Ybfy.YTM7` | func | `(i32 i32) -> ()` |
| 249 | `Ybfy.uZdE` | func | `(i32 i32) -> ()` |
| 250 | `Ybfy.UECv` | func | `(i32 i32 i32) -> ()` |
| 251 | `Ybfy.BGeH` | func | `(i32 i32) -> ()` |
| 252 | `Ybfy.zTIN` | func | `(i32 i32) -> ()` |
| 253 | `Ybfy.mMzI` | func | `(i32 i32) -> ()` |
| 254 | `Ybfy.uDh3` | func | `(i32 i32 i32) -> ()` |
| 255 | `Ybfy.rSXQ` | func | `(i32 i32) -> ()` |
| 256 | `Ybfy.tfuW` | func | `(i32 i32) -> ()` |
| 257 | `Ybfy.fUQb` | func | `(i32 i32 i32) -> ()` |
| 258 | `Ybfy.MwKX` | func | `(i32 i32) -> (i32)` |
| 259 | `Ybfy.BdXr` | func | `(i32 i32) -> ()` |
| 260 | `Ybfy.dl6Q` | func | `(i32 i32 i32) -> ()` |
| 261 | `Ybfy.IXo8` | func | `(i32 i32) -> ()` |
| 262 | `Ybfy.YRtk` | func | `(i32 f64) -> ()` |
| 263 | `Ybfy.h2yy` | func | `(i32 i32) -> ()` |
| 264 | `Ybfy.QVNN` | func | `(i32 f64) -> ()` |
| 265 | `Ybfy.JsfH` | func | `(i32 i32 i32) -> ()` |
| 266 | `Ybfy.X5dW` | func | `(i32 i32) -> ()` |
| 267 | `Ybfy.dH1C` | func | `(i32 i32 i32) -> ()` |
| 268 | `Ybfy.hJBu` | func | `(i32 i32) -> ()` |
| 269 | `Ybfy.zkc2` | func | `(i32 i32) -> ()` |
| 270 | `Ybfy.WeVH` | func | `(i32 i32) -> ()` |
| 271 | `Ybfy.dLG6` | func | `(i32 i32 i32) -> ()` |
| 272 | `Ybfy.Jte3` | func | `(i32 i32) -> ()` |
| 273 | `Ybfy.MqPM` | func | `(i32 i32) -> ()` |
| 274 | `Ybfy.Vtir` | func | `(i32 i32) -> ()` |
| 275 | `Ybfy.DYmG` | func | `(i32 i32) -> ()` |
| 276 | `Ybfy.cSTE` | func | `(i32 f32) -> ()` |
| 277 | `Ybfy.zWGp` | func | `(i32 f32) -> ()` |
| 278 | `Ybfy.ylzM` | func | `(i32 i32) -> ()` |
| 279 | `Ybfy.LoQ5` | func | `(i32 i32) -> ()` |
| 280 | `Ybfy.HTEo` | func | `(i32 i32) -> ()` |
| 281 | `Ybfy.jKsm` | func | `(i32 i32) -> ()` |
| 282 | `Ybfy.iWpA` | func | `(i32 i32) -> ()` |
| 283 | `Ybfy.GPYI` | func | `(i32 i32) -> ()` |
| 284 | `Ybfy.HuSF` | func | `(i32 i32) -> ()` |
| 285 | `Ybfy.x7Rl` | func | `(i32 i32) -> ()` |
| 286 | `Ybfy.wfLZ` | func | `(i32 i32) -> ()` |
| 287 | `Ybfy.qgi2` | func | `(i32 i32) -> ()` |
| 288 | `Ybfy.FK3a` | func | `(i32 i32) -> ()` |
| 289 | `Ybfy.ynjz` | func | `(i32 i32) -> ()` |
| 290 | `Ybfy.lT8P` | func | `(i32 i32) -> ()` |
| 291 | `Ybfy.CgQ8` | func | `(i32 i32) -> ()` |
| 292 | `Ybfy.aE6J` | func | `(i32 i32) -> ()` |
| 293 | `Ybfy.qm66` | func | `(i32 i32) -> ()` |
| 294 | `Ybfy.JDUB` | func | `(i32 i32) -> ()` |
| 295 | `Ybfy.gMOv` | func | `(i32 i32) -> ()` |
| 296 | `Ybfy.V6dJ` | func | `(i32 i32 i32) -> ()` |
| 297 | `Ybfy.aMhn` | func | `(i32 i32 i32) -> ()` |
| 298 | `Ybfy.Qlhs` | func | `(i32 i32) -> ()` |
| 299 | `Ybfy.BBZf` | func | `(i32 i32) -> ()` |
| 300 | `Ybfy.Re1H` | func | `(i32 i32) -> ()` |
| 301 | `Ybfy.rMmN` | func | `(i32 i32) -> ()` |
| 302 | `Ybfy.GTnE` | func | `(i32 i32) -> ()` |
| 303 | `Ybfy.f6IR` | func | `(i32 i32) -> ()` |
| 304 | `Ybfy.V53p` | func | `(i32 i32) -> ()` |
| 305 | `Ybfy.htJD` | func | `(i32 i32) -> ()` |
| 306 | `Ybfy.IfED` | func | `(i32 i32) -> ()` |
| 307 | `Ybfy.VsRo` | func | `(i32 i32) -> ()` |
| 308 | `Ybfy.rmdv` | func | `(i32 i32) -> ()` |
| 309 | `Ybfy.Hc9X` | func | `(i32 i32) -> (i32)` |
| 310 | `Ybfy.S0UV` | func | `(i32 i32) -> ()` |
| 311 | `Ybfy.GTwt` | func | `(i32 i32 i32) -> ()` |
| 312 | `Ybfy.tVIw` | func | `(i32 i32) -> ()` |
| 313 | `Ybfy.Tgwy` | func | `(i32 i32) -> ()` |
| 314 | `Ybfy.FD6E` | func | `(i32 i32) -> ()` |
| 315 | `Ybfy.sN5m` | func | `(i32 i32 i32) -> ()` |
| 316 | `Ybfy.r1Ay` | func | `(i32 i32) -> (i32)` |
| 317 | `Ybfy.bl8M` | func | `(i32 i32 i32) -> ()` |
| 318 | `Ybfy.D2eK` | func | `(i32 i32 i32) -> ()` |
| 319 | `Ybfy.uxMQ` | func | `(i32 i32) -> ()` |
| 320 | `Ybfy.t1SG` | func | `(i32 i32) -> ()` |
| 321 | `Ybfy.PEXh` | func | `(i32 i32) -> ()` |
| 322 | `Ybfy.ogZ5` | func | `(i32 i32) -> ()` |
| 323 | `Ybfy.UXQy` | func | `(i32 i32) -> (i32)` |
| 324 | `Ybfy.asYj` | func | `(i32) -> (i32)` |
| 325 | `Ybfy.Uf3z` | func | `(i32) -> (i32)` |
| 326 | `Ybfy.xV0x` | func | `(i32) -> (i32)` |
| 327 | `Ybfy.iGsX` | func | `(i32) -> (i32)` |
| 328 | `Ybfy.RNu4` | func | `(i32) -> (i32)` |
| 329 | `Ybfy.YCF8` | func | `(i32) -> (i32)` |
| 330 | `Ybfy.HjbU` | func | `(i32) -> (i32)` |
| 331 | `Ybfy.xYQh` | func | `(i32) -> (i32)` |
| 332 | `Ybfy.xnIU` | func | `(i32) -> (i32)` |
| 333 | `Ybfy.z1s5` | func | `(i32) -> (i32)` |
| 334 | `Ybfy.c63z` | func | `(i32) -> (i32)` |
| 335 | `Ybfy.Z9lA` | func | `(i32) -> (i32)` |
| 336 | `Ybfy.hWps` | func | `(i32) -> (i32)` |
| 337 | `Ybfy.Pb8g` | func | `(i32) -> (i32)` |
| 338 | `Ybfy.NA8m` | func | `(i32) -> (f64)` |
| 339 | `Ybfy.eJ8i` | func | `(i32) -> (f64)` |
| 340 | `Ybfy.qeXk` | func | `(i32) -> (i32)` |
| 341 | `Ybfy.bK75` | func | `(i32) -> (f64)` |
| 342 | `Ybfy.aMgN` | func | `(i32) -> (i32)` |
| 343 | `Ybfy.yxSn` | func | `(i32) -> (i32)` |
| 344 | `Ybfy.uZcA` | func | `(i32) -> (i32)` |
| 345 | `Ybfy.Ov5N` | func | `(i32) -> (i32)` |
| 346 | `Ybfy.rwq9` | func | `(i32) -> (i32)` |
| 347 | `Ybfy.Ur66` | func | `(i32) -> (i32)` |
| 348 | `Ybfy.ee2C` | func | `(i32) -> (i32)` |
| 349 | `Ybfy.Ihed` | func | `(i32) -> (i32)` |
| 350 | `Ybfy.AwMJ` | func | `(i32) -> (i32)` |
| 351 | `Ybfy.fUN6` | func | `(i32) -> (i32)` |
| 352 | `Ybfy.RSDd` | func | `(i32) -> (i32)` |
| 353 | `Ybfy.CI99` | func | `(i32) -> (i32)` |
| 354 | `Ybfy.EQqo` | func | `(i32) -> (i32)` |
| 355 | `Ybfy.tkZR` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `Ybfy.NSbu` | func | `() -> (i32)` |
| 357 | `Ybfy.JPQf` | func | `(i32 i32) -> ()` |
| 358 | `Ybfy.EGka` | func | `(i32 i32 i32) -> ()` |
| 359 | `Ybfy.UScS` | func | `(i32 i32 i32) -> ()` |
| 360 | `Ybfy.fIbo` | func | `(i32 i32) -> (i32)` |
| 361 | `Ybfy.rK51` | func | `(i32) -> (i32)` |
| 362 | `Ybfy.syes` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `Ybfy.Z2DT` | func | `(i32) -> ()` |
| 364 | `Ybfy.N4RR` | func | `(i32) -> (i32)` |
| 365 | `Ybfy.fWxA` | func | `(i32 i32) -> ()` |
| 366 | `Ybfy.lUwi` | func | `(i32) -> (i32)` |
| 367 | `Ybfy.VCI0` | func | `(i32) -> (i32)` |
| 368 | `Ybfy.PNAS` | func | `(i32) -> (i32)` |
| 369 | `Ybfy.voSk` | func | `(i32) -> (i32)` |
| 370 | `Ybfy.ycEo` | func | `(i32 i32) -> ()` |
| 371 | `Ybfy.V5bh` | func | `(i32 i32) -> ()` |
| 372 | `Ybfy.meJn` | func | `(i32 i32) -> ()` |
| 373 | `Ybfy.DOAK` | func | `(i32 i32) -> ()` |
| 374 | `Ybfy.PECn` | func | `(i32 i32) -> ()` |
| 375 | `Ybfy.kPAE` | func | `(i32 i32) -> ()` |
| 376 | `Ybfy.ImKq` | func | `(i32 i32) -> ()` |
| 377 | `Ybfy.Koqx` | func | `(i32 i32 i32) -> ()` |
| 378 | `Ybfy.TmBH` | func | `(i32 i32) -> ()` |
| 379 | `Ybfy.Hbsf` | func | `(i32 i32) -> (i32)` |
| 380 | `Ybfy.sB9D` | func | `(i32) -> (i32)` |
| 381 | `Ybfy.EgtF` | func | `(i32) -> (i32)` |
| 382 | `Ybfy.p4Vj` | func | `(i32 i32) -> ()` |
| 383 | `Ybfy.yLic` | func | `(i32) -> (i32)` |
| 384 | `Ybfy.JUkd` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `Ybfy.vleq` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `Ybfy.jPRm` | func | `(i32 i32) -> ()` |
| 387 | `Ybfy.OJx4` | func | `(i32) -> (i32)` |
| 388 | `Ybfy.wdpO` | func | `(i32) -> (i32)` |
| 389 | `Ybfy.kZoK` | func | `(i32) -> (i32)` |
| 390 | `Ybfy.TLdv` | func | `(i32) -> (i32)` |
| 391 | `Ybfy.SOp9` | func | `(i32) -> (i32)` |
| 392 | `Ybfy.Kdef` | func | `(i32) -> (i32)` |
| 393 | `Ybfy.CxHw` | func | `(i32 i32) -> ()` |
| 394 | `Ybfy.tNDG` | func | `(i32 i32) -> (i32)` |
| 395 | `Ybfy.yn6s` | func | `(i32 i32) -> (i32)` |
| 396 | `Ybfy.d3mh` | func | `(i32 i32) -> (i32)` |
| 397 | `Ybfy.DQh2` | func | `(i32 i32) -> (i32)` |
| 398 | `Ybfy.h8XU` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

189 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `PaDr` | func | 3242 | `(i32 i32 i32) -> (i32)` |
| `sMmZ` | func | 1368 | `(i32 i32) -> ()` |
| `wbcV` | func | 1051 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `c40E` | func | 3047 | `(i32) -> (i32)` |
| `WamE` | func | 1544 | `(i32 i32 i32) -> (i32)` |
| `mLJI` | func | 1618 | `(i32 i32) -> (i32)` |
| `XHz9` | func | 3714 | `(i32 i32 i32) -> ()` |
| `wEn8` | func | 3655 | `(i32) -> (i32 i32)` |
| `q7nf` | func | 1521 | `(i32 i32 i32) -> ()` |
| `caQT` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `BsEK` | func | 1896 | `(i32 i32 i32 i32) -> (i32)` |
| `R71y` | func | 3388 | `(i32) -> (i32)` |
| `r35G` | func | 1858 | `(i32 i32) -> (i32)` |
| `Nks2` | func | 2295 | `(i32 i32) -> ()` |
| `PFdI` | func | 3659 | `(i32) -> (i32 i32)` |
| `aMde` | func | 3018 | `(i32) -> (i32)` |
| `Lb9e` | func | 2512 | `(i32 i32) -> ()` |
| `MOsT` | func | 1488 | `(i32 i32 i32 i32) -> (i32)` |
| `BHET` | func | 3034 | `(i32) -> (i32)` |
| `r6U5` | func | 3703 | `(i32 i32 i32 i32) -> ()` |
| `kqTl` | func | 3646 | `(i32 i32) -> (i32 i32)` |
| `QmBc` | func | 3574 | `() -> ()` |
| `gwNt` | func | 2004 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `D3hO` | global | 2 | `` |
| `APdQ` | func | 3674 | `() -> (i32 i32)` |
| `AwP2` | global | 1 | `` |
| `HYTW` | func | 3017 | `(i32) -> (i32)` |
| `ozvl` | func | 1844 | `(i32 i32) -> (i32)` |
| `hoo5` | func | 1815 | `(i32 i32 i32 i32) -> (i32)` |
| `o1dO` | func | 2993 | `(i32 i32) -> ()` |
| `kawi` | func | 2288 | `(i32 i32 f64 f64 f64) -> ()` |
| `hNmD` | func | 1766 | `() -> (i32)` |
| `t3pW` | func | 3786 | `(i32) -> ()` |
| `EBNv` | func | 2842 | `(i32 i32) -> (i32)` |
| `l3QV` | func | 2908 | `(i32) -> (f64)` |
| `OcMA` | func | 3788 | `() -> ()` |
| `zWz5` | func | 3871 | `(f64) -> (f64)` |
| `C59S` | func | 3019 | `(i32) -> (i32)` |
| `hjLw` | func | 2003 | `(i32 i32 i32 i32) -> (i32)` |
| `ZtQ7` | func | 883 | `(i32) -> (i32)` |
| `Fbe5` | func | 3676 | `() -> (i32 i32)` |
| `VEGQ` | func | 3016 | `(i32) -> (i32)` |
| `zAoM` | func | 1695 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Qz3k` | func | 3355 | `(i32) -> (i32)` |
| `mtog` | func | 2615 | `(i32 f64) -> (i32)` |
| `VD3U` | func | 1066 | `(i32 i32) -> (i32)` |
| `aIbu` | func | 3605 | `(i32 i32 i32 i32) -> (i32)` |
| `v9O3` | func | 3741 | `() -> (i32)` |
| `jQCW` | func | 2132 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Vi4h` | func | 3015 | `(i32) -> (i32)` |
| `IBN1` | func | 1871 | `(i32 i32 i32) -> (i32)` |
| `sVhs` | func | 1762 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Ikrd` | func | 2446 | `(i32 i32) -> ()` |
| `ntxL` | func | 1939 | `(i32 i32) -> (i32)` |
| `vMoV` | func | 3005 | `() -> (i32)` |
| `MVVG` | func | 752 | `(i32 i32) -> (i32)` |
| `Hjtz` | func | 3839 | `() -> (f64)` |
| `GOl6` | func | 536 | `(i32 f64 i32) -> (i32)` |
| `oPpv` | func | 2318 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `T0iu` | func | 3048 | `(i32 i32) -> (i32)` |
| `qLTo` | func | 2844 | `(i32 i32) -> (i32)` |
| `kS8T` | func | 3677 | `() -> (i32 i32)` |
| `Mv3o` | func | 3875 | `() -> (i32)` |
| `ZsaJ` | func | 3362 | `(i32) -> (i32)` |
| `HYpu` | func | 3400 | `(i32) -> ()` |
| `yFwR` | func | 3632 | `(i32 i32 i32) -> (i32 i32)` |
| `zIjk` | func | 2756 | `(i32 i32 i32 i32 i32) -> ()` |
| `HILj` | func | 3661 | `(i32) -> (i32 i32)` |
| `oecg` | func | 3797 | `(i32) -> ()` |
| `YgVV` | func | 2898 | `(i32 i32 i32 i32) -> (i32)` |
| `YlGX` | func | 1093 | `(i32 i32) -> (i32)` |
| `ohZS` | func | 1956 | `(i32 f64 f64 f64) -> (i32)` |
| `KyzD` | func | 2716 | `(i32 f64) -> (i32)` |
| `ejUJ` | func | 3645 | `(i32 i32) -> (i32 i32)` |
| `vWIS` | func | 2955 | `(i32) -> (i32)` |
| `F2zM` | func | 2933 | `(i32) -> (i32)` |
| `JdtC` | func | 2537 | `(i32 i32 f64) -> ()` |
| `mYDU` | func | 3036 | `(i32 i32) -> ()` |
| `H3Ed` | func | 2261 | `(i32 i32 i32 i32) -> (i32)` |
| `fymk` | func | 2878 | `(i32 i32) -> (i32)` |
| `TgXl` | func | 3012 | `(i32) -> (i32)` |
| `pAdU` | func | 3107 | `(i32) -> ()` |
| `yFRz` | func | 843 | `(i32 i32) -> (i32)` |
| `LpuT` | func | 1686 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YLHq` | func | 3029 | `(i32 i32) -> ()` |
| `gSlU` | func | 1112 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `KLF8` | func | 1861 | `(i32 f64) -> (f64)` |
| `PvCi` | func | 3394 | `(i32 f32 f32) -> ()` |
| `DTXN` | func | 1139 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nE6D` | func | 3011 | `(i32) -> (f64)` |
| `Gsu8` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `mVa0` | func | 2783 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `whKl` | func | 1572 | `(i32) -> (i32)` |
| `DSJh` | func | 2513 | `(i32 i32) -> (i32)` |
| `CJfM` | func | 3148 | `() -> (i32)` |
| `TiNo` | func | 3060 | `(i32 i32) -> ()` |
| `Kiyy` | func | 945 | `(i32 i32 i32) -> (i32)` |
| `jdL9` | func | 3647 | `(i32 i32) -> (i32 i32)` |
| `XT9n` | func | 3089 | `(i32 i32) -> ()` |
| `PVg3` | func | 3658 | `(i32) -> (i32 i32)` |
| `WdTV` | func | 2089 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `S2EW` | func | 927 | `(i32 i32 i32 i32) -> (i32)` |
| `ckGD` | func | 1857 | `(i32 i32) -> (i32)` |
| `rn8D` | func | 2759 | `(i32 i32) -> ()` |
| `kf2q` | func | 3870 | `() -> (i32)` |
| `vRan` | func | 2242 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `mu8F` | func | 1713 | `(i32 i32) -> (i32)` |
| `UCxL` | func | 2611 | `(i32 i32) -> ()` |
| `D9fa` | func | 3037 | `(i32) -> (i32)` |
| `oXt3` | func | 3845 | `(i32) -> ()` |
| `utkS` | func | 3643 | `(i32 i32) -> (i32 i32)` |
| `TC3j` | func | 3844 | `(i32) -> (i32)` |
| `pqmz` | func | 1094 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bDey` | func | 734 | `(i32 i32 i32) -> (i32)` |
| `V1wE` | func | 2407 | `(i32 i32 i32 i32) -> ()` |
| `cmCN` | func | 2586 | `(i32) -> (i32)` |
| `DhDa` | func | 1788 | `(i32 i32 i32 i32) -> ()` |
| `vb35` | func | 1687 | `(i32 f64 f64) -> (i32)` |
| `t7ZS` | func | 2383 | `(i32) -> (i32)` |
| `fnZl` | func | 3800 | `(i32) -> ()` |
| `KFOT` | func | 3239 | `(i32 i32) -> ()` |
| `fFwT` | func | 2325 | `(i32) -> ()` |
| `GBeg` | func | 1563 | `(i32) -> (i32)` |
| `Ep0s` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `U4nA` | func | 894 | `(i32 i32) -> (i32)` |
| `thJi` | func | 2690 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ELOu` | func | 2222 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `u0Fy` | func | 3452 | `(i32) -> (f64)` |
| `j5yh` | func | 3126 | `(i32) -> ()` |
| `SLPh` | func | 3662 | `(i32) -> (i32 i32)` |
| `cOpk` | func | 3644 | `(i32 i32) -> (i32 i32)` |
| `qjKm` | func | 1925 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `O1Vy` | func | 3013 | `(i32) -> (i32)` |
| `Pgp4` | func | 3147 | `(i32 i32) -> ()` |
| `V348` | func | 2843 | `(i32 i32) -> (i32)` |
| `bjJQ` | func | 2994 | `(i32) -> (i32)` |
| `u1W9` | func | 1824 | `(i32 i32) -> (i32)` |
| `MMD3` | func | 3049 | `(i32 i32) -> (i32)` |
| `yl2p` | func | 1545 | `(i32) -> (i32)` |
| `k8ba` | func | 1986 | `(i32 i32 i32 i32 i32) -> ()` |
| `Zfly` | func | 3378 | `(i32) -> (i32)` |
| `TdME` | func | 3656 | `(i32) -> (i32 i32)` |
| `MJhN` | func | 3648 | `(i32 i32) -> (i32 i32)` |
| `tI4R` | func | 2039 | `(i32) -> ()` |
| `FX89` | func | 2309 | `(i32 i32) -> (i32)` |
| `ewKx` | func | 2490 | `(i32 f64 f64 f64) -> (i32)` |
| `uAxP` | func | 3031 | `(i32 i32 i32) -> (i32)` |
| `x14v` | func | 2787 | `(i32 i32) -> ()` |
| `rWZO` | func | 2159 | `(i32 i32) -> (i32)` |
| `JpQm` | func | 3611 | `(i32 i32) -> ()` |
| `kA0e` | func | 2472 | `(i32 f64) -> (i32)` |
| `rF26` | func | 3633 | `(i32 i32 i32) -> (i32 i32)` |
| `W9wL` | func | 3876 | `() -> (i32)` |
| `wQoM` | func | 1591 | `(i32 i32) -> (i32)` |
| `Dkk0` | func | 3712 | `(i32 i32 i32) -> (i32)` |
| `a117` | func | 3597 | `(i32 i32) -> (i32)` |
| `fL0Q` | func | 3059 | `(i32) -> (i32)` |
| `eBeo` | func | 3057 | `(i32) -> (i32)` |
| `k1BP` | func | 854 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vjGr` | func | 1633 | `(i32 i32 i32) -> (i32)` |
| `OeTc` | func | 3020 | `(i32) -> (i32)` |
| `Rqxa` | func | 3035 | `(i32) -> (i32)` |
| `fP3i` | func | 3657 | `(i32) -> (i32 i32)` |
| `u2um` | func | 3430 | `(i32) -> (i32)` |
| `IPCG` | func | 3224 | `(i32 i32) -> ()` |
| `s0Mj` | func | 3030 | `(i32) -> ()` |
| `Nd6M` | func | 1808 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iWSm` | func | 1716 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `uiRu` | func | 2234 | `() -> (i32)` |
| `g8uM` | func | 3014 | `(i32) -> (i32)` |
| `FvaV` | func | 2235 | `(i32 f64) -> (f64)` |
| `iF8k` | func | 932 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P1ls` | func | 3861 | `() -> (i32)` |
| `ozVL` | func | 2664 | `(i32 i32) -> (i32)` |
| `lzdJ` | func | 3675 | `() -> (i32 i32)` |
| `gfSk` | func | 2406 | `(i32) -> (i32)` |
| `DWmf` | func | 1587 | `(i32) -> ()` |
| `h3Uq` | func | 2934 | `(i32 i32 f64) -> ()` |
| `Wlwo` | func | 3642 | `(i32 i32) -> (i32 i32)` |
| `J5rG` | func | 1487 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `mXRi` | func | 3775 | `(i32 i32 i32) -> ()` |
| `adJa` | func | 3058 | `(i32) -> (i32)` |
| `c9BF` | func | 2626 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `CtB1` | func | 2143 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZrY5` | func | 2845 | `(i32 i32) -> (i32)` |
| `Mete` | func | 851 | `(i32 i32) -> (i32)` |
| `sX1m` | func | 3660 | `(i32) -> (i32 i32)` |
| `dzTv` | func | 1952 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 929 · max 929
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2739728, `i32` = i32.const 2740832

## Functions

- 3,486 bodies · 4,901,417 code bytes · avg 1.4 KB
- instruction scan: 3,486 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 189 |
| <= 64 bytes | 133 |
| <= 128 bytes | 305 |
| <= 256 bytes | 445 |
| <= 512 bytes | 811 |
| <= 1024 bytes | 713 |
| <= 2048 bytes | 489 |
| <= 4096 bytes | 214 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,545 | 90,810 | local.get×26715, i32.const×9956, i32.load×5725, local.set×4980, local.tee×4704 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,447 | 55,052 | local.get×15615, i32.const×6517, i32.add×3218, i32.load×3084, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 107,353 | 47,863 | local.get×14474, i32.const×5751, local.set×2656, local.tee×2212, i32.load×2204 |
| 3 | `(i32 i32) -> ()` | 105 | 46,583 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32 i32) -> ()` | 72 | 39,002 | 17,455 | local.get×4958, i32.const×2400, i32.load×1052, i32.add×829, local.set×799 |
| 5 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,161 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1047, local.set×1041 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 82 | 30,042 | 14,388 | local.get×3895, i32.const×1894, local.set×740, br_if×659, i32.load×644 |
| 7 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,585 | 10,699 | local.get×2592, i32.load×1260, i32.const×1135, local.tee×1069, end×800 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 12 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 142 | 26,894 | 10,011 | local.get×3724, i32.const×1154, i64.store×1082, i32.store×710, i64.const×582 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,744 | 12,385 | local.get×3698, i32.const×1558, local.set×971, i32.add×645, i32.load×637 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 20,535 | 9,240 | local.get×2594, i32.const×1165, local.set×453, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 29 | `(i32 i32 i32 i32) -> (i32)` | 177 | 46,981 | 21,268 | local.get×5923, i32.const×2496, local.set×1233, br_if×1101, i32.load×1050 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 84 | `(i32 i32) -> (i32)` | 75 | 24,790 | 10,028 | local.get×2981, i32.const×1314, i64.store×581, local.set×569, i32.load×456 |
| 228 | `(i32 i32) -> ()` | 10 | 38,770 | 18,737 | local.get×6634, i32.load×1828, i32.const×1403, end×1188, i32.add×1067 |
| 257 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 845 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1906 | `(i32 i32) -> (i32)` | 180 | 65,102 | 23,081 | local.get×7954, i32.const×2778, i64.store×2610, i64.load×1550, i64.const×1280 |
| 2373 | `(i32 i32) -> ()` | 112 | 42,690 | 18,906 | local.get×5505, i32.const×1779, local.set×982, local.tee×809, end×734 |
| 2865 | `(i32 i32) -> ()` | 403 | 150,642 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3421 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3422 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3446 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 654,764 |
| `i32.const` | 275,920 |
| `local.tee` | 119,118 |
| `local.set` | 115,358 |
| `i32.load` | 110,249 |
| `i32.add` | 104,694 |
| `end` | 95,333 |
| `br_if` | 77,695 |
| `i32.store` | 55,522 |
| `block` | 44,619 |
| `i64.store` | 40,722 |
| `i64.const` | 38,495 |
| `call` | 36,784 |
| `if` | 36,587 |
| `i64.load` | 29,975 |
| `i32.sub` | 29,043 |
| `br` | 27,678 |
| `i32.eqz` | 23,666 |
| `select` | 21,177 |
| `i32.and` | 20,388 |
| `i32.load8_u` | 20,032 |
| `i32.shl` | 19,248 |
| `i32.ne` | 19,209 |
| `i32.eq` | 16,857 |
| `i32.store8` | 16,078 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,486/3,486 (degraded: 0)
