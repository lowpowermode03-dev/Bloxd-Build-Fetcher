# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `emduab.0f45d2ca` · analyzed 2027-01-01T01:02:32+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.42f85b61b42f27a72949.wasm
> 5,626,298 bytes (5.4 MB) · sha256 `856fef8d833212bd…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,615,019 → 5,626,298 bytes (+11,279)
- defined functions 3,253 → 3,278
- code bytes 4,555,352 → 4,565,963
- data bytes 1,004,673 → 1,005,156
- name-section module id `c2f86ac8b20e84de.11621` → `15e9c4d1071e3e92.11712`
- export signatures: +1 × `(i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/186 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `one-time initialization may not be performed recursively|met`
- removed embedded strings: `one-time initialization may not be performed recursively|Top`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,278 / 291 |
| Exports / imports | 186 / 292 |
| Code bytes (function bodies) | 4,565,963 (4.4 MB) |
| Total local variables | 34,912 |
| Instructions (scanable bodies) | 2,136,425 |
| Data segments / bytes | 4,627 / 1,005,156 |
| Element segments / entries | 1 / 828 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `15e9c4d1071e3e92.11712` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,639 | 191 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,343 | 3278 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,663 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,571,988 | 3278 |
| 11 | data | 1,042,562 | 4627 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `re4E.R1ks` | memory | `[128..14648]` |
| 0 | `re4E.uBZh` | func | `(i32) -> (f64)` |
| 1 | `re4E.nww6` | func | `(i32 i32) -> (i32)` |
| 2 | `re4E.zEvO` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `re4E.FtvH` | func | `(i32) -> ()` |
| 4 | `re4E.dJ6V` | func | `(i32) -> (i32)` |
| 5 | `re4E.kWMR` | func | `(i32 i32 i32) -> ()` |
| 6 | `re4E.JGQT` | func | `(i32) -> (i32)` |
| 7 | `re4E.kiUc` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `re4E.cfj6` | func | `(i32) -> (i32)` |
| 9 | `re4E.E6iV` | func | `(i32 i32) -> ()` |
| 10 | `re4E.R0TJ` | func | `(i32 i32) -> ()` |
| 11 | `re4E.j1CW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `re4E.oYo7` | func | `(i32 i32) -> (i32)` |
| 13 | `re4E.iCsS` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `re4E.kAN9` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `re4E.aZFD` | func | `(i32) -> (i32)` |
| 16 | `re4E.hOd4` | func | `(i32 i32) -> (i32)` |
| 17 | `re4E.MdBu` | func | `(i32 i32) -> (i32)` |
| 18 | `re4E.iIhE` | func | `(i32 i32) -> ()` |
| 19 | `re4E.aQGH` | func | `(i32) -> (i32)` |
| 20 | `re4E.Uvyz` | func | `(i32) -> (i32)` |
| 21 | `re4E.FmaA` | func | `(i32) -> (i32)` |
| 22 | `re4E.G25f` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `re4E.SA5D` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `re4E.AA41` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `re4E.MxJ7` | func | `(i32) -> ()` |
| 26 | `re4E.PUZP` | func | `(i32 i32) -> ()` |
| 27 | `re4E.ap3i` | func | `(i32 i32) -> ()` |
| 28 | `re4E.zAxD` | func | `(i32 i32) -> (i32)` |
| 29 | `re4E.HYv6` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `re4E.tMOu` | func | `(i32) -> (i32)` |
| 31 | `re4E.q0Ca` | func | `(i32 i32) -> ()` |
| 32 | `re4E.VeYH` | func | `(i32) -> (i32)` |
| 33 | `re4E.Jx8x` | func | `(i32) -> (i32)` |
| 34 | `re4E.sgC6` | func | `() -> (f64)` |
| 35 | `re4E.zyLb` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `re4E.H9Se` | func | `(i32) -> (i32)` |
| 37 | `re4E.Vr9W` | func | `(i32) -> (i32)` |
| 38 | `re4E.nEdo` | func | `(i32) -> (i32)` |
| 39 | `re4E.udra` | func | `(i32 i32) -> (i32)` |
| 40 | `re4E.Y3WQ` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `re4E.g2jT` | func | `(i32) -> (i32)` |
| 42 | `re4E.HIv0` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `re4E.BgYy` | func | `(i32) -> (i32)` |
| 44 | `re4E.x5ao` | func | `(i32 i32) -> ()` |
| 45 | `re4E.Hat5` | func | `(i32 i32) -> (i32)` |
| 46 | `re4E.LnEX` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `re4E.CCuc` | func | `(i32) -> (i32)` |
| 48 | `re4E.MsWw` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `re4E.yEKI` | func | `(i32) -> ()` |
| 50 | `re4E.Cp1s` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `re4E.RuEv` | func | `() -> (i32)` |
| 52 | `re4E.ohUZ` | func | `(i32 i32 i32) -> ()` |
| 53 | `re4E.TPQA` | func | `(i32 i32) -> ()` |
| 54 | `re4E.FIlH` | func | `(i32 i32) -> ()` |
| 55 | `re4E.tjxm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `re4E.tzVH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `re4E.Ccyg` | func | `(i32 f32 f32) -> ()` |
| 58 | `re4E.SuDD` | func | `(i32 f32 f32) -> ()` |
| 59 | `re4E.VQQ4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `re4E.HAdx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `re4E.NSg9` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `re4E.oAmt` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `re4E.SKps` | func | `(i32 i32 i32) -> ()` |
| 64 | `re4E.xXIA` | func | `(i32 i32 i32) -> ()` |
| 65 | `re4E.DtxC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `re4E.gxXp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `re4E.laMP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `re4E.MCqS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `re4E.xz3M` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `re4E.VFXg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `re4E.KoWR` | func | `(i32) -> (i32)` |
| 72 | `re4E.H5TO` | func | `(i32) -> ()` |
| 73 | `re4E.pYfR` | func | `(i32) -> (i32)` |
| 74 | `re4E.HzGG` | func | `(i32 i32) -> (i32)` |
| 75 | `re4E.kBZT` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `re4E.QaOD` | func | `(i32 i32 i32) -> ()` |
| 77 | `re4E.l3am` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `re4E.vbGT` | func | `() -> (f64)` |
| 79 | `re4E.YlUm` | func | `() -> (f64)` |
| 80 | `re4E.VpyG` | func | `(i32 i32) -> ()` |
| 81 | `re4E.k9PH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `re4E.rVDL` | func | `(i32 i32 i32) -> ()` |
| 83 | `re4E.LZb4` | func | `(i32 i32 i32) -> ()` |
| 84 | `re4E.S6pu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `re4E.zFlC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `re4E.vQxJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `re4E.QOqu` | func | `(i32 i32) -> ()` |
| 88 | `re4E.J2yK` | func | `(i32 i32) -> ()` |
| 89 | `re4E.xGsq` | func | `(i32 i32 i32) -> ()` |
| 90 | `re4E.AiPL` | func | `(i32 i32 i32) -> ()` |
| 91 | `re4E.mKae` | func | `(i32) -> (i32)` |
| 92 | `re4E.tfBf` | func | `(i32 i32) -> ()` |
| 93 | `re4E.fzBt` | func | `(i32 i32) -> ()` |
| 94 | `re4E.dKLw` | func | `(i32 i32 i32) -> ()` |
| 95 | `re4E.QTzN` | func | `(i32 i32 i32) -> ()` |
| 96 | `re4E.xQ9d` | func | `(i32) -> (i32)` |
| 97 | `re4E.Dd5A` | func | `(i32) -> (i32)` |
| 98 | `re4E.AI73` | func | `(i32 i32) -> (i32)` |
| 99 | `re4E.ouI4` | func | `(i32 i32) -> (i32)` |
| 100 | `re4E.YwfQ` | func | `(i32 i32) -> ()` |
| 101 | `re4E.npPw` | func | `(i32 i32) -> ()` |
| 102 | `re4E.hmEH` | func | `(i32 i32 i32) -> ()` |
| 103 | `re4E.Hdex` | func | `(i32 i32 i32) -> ()` |
| 104 | `re4E.Psrq` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `re4E.IGwE` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `re4E.Ec0q` | func | `(i32 i32 f32) -> ()` |
| 107 | `re4E.azZx` | func | `(i32 i32 f32) -> ()` |
| 108 | `re4E.mwa0` | func | `(i32 i32 i32) -> ()` |
| 109 | `re4E.AwbJ` | func | `(i32 i32 i32) -> ()` |
| 110 | `re4E.SUoL` | func | `(i32 i32 i32) -> ()` |
| 111 | `re4E.tque` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `re4E.Y4L7` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `re4E.jLkQ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `re4E.viwV` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `re4E.tW29` | func | `(i32 i32) -> ()` |
| 116 | `re4E.Yerh` | func | `(i32 i32) -> ()` |
| 117 | `re4E.w7qh` | func | `(i32 i32) -> ()` |
| 118 | `re4E.trZb` | func | `(i32 i32) -> ()` |
| 119 | `re4E.BfqV` | func | `(i32) -> (i32)` |
| 120 | `re4E.zIRI` | func | `(i32) -> (i32)` |
| 121 | `re4E.LXPA` | func | `(i32) -> (i32)` |
| 122 | `re4E.vZJF` | func | `(i32) -> (i32)` |
| 123 | `re4E.w6EW` | func | `(i32 i32) -> ()` |
| 124 | `re4E.rVzV` | func | `(i32 i32) -> ()` |
| 125 | `re4E.WD4d` | func | `(i32 i32) -> ()` |
| 126 | `re4E.sXMk` | func | `(i32 i32) -> ()` |
| 127 | `re4E.wobH` | func | `(i32 i32) -> (i32)` |
| 128 | `re4E.Wsr7` | func | `(i32 i32) -> (i32)` |
| 129 | `re4E.lfGH` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `re4E.dvDa` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `re4E.GB2t` | func | `(i32) -> (i32)` |
| 132 | `re4E.LpyQ` | func | `(i32) -> (i32)` |
| 133 | `re4E.JAaD` | func | `(i32 i32) -> ()` |
| 134 | `re4E.rY3r` | func | `(i32 i32) -> ()` |
| 135 | `re4E.YVu9` | func | `(i32) -> (i32)` |
| 136 | `re4E.ej8q` | func | `(i32 i32) -> ()` |
| 137 | `re4E.CSer` | func | `(i32 i32) -> ()` |
| 138 | `re4E.MQQh` | func | `(i32 i32 i32) -> ()` |
| 139 | `re4E.hxhJ` | func | `(i32 i32 i32) -> ()` |
| 140 | `re4E.JnYh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `re4E.KiZy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `re4E.QiXX` | func | `(i32 i32) -> ()` |
| 143 | `re4E.x1oB` | func | `(i32 i32 i32) -> ()` |
| 144 | `re4E.Mqdn` | func | `(i32 i32 i32) -> ()` |
| 145 | `re4E.iDHd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `re4E.GJ29` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `re4E.NqlK` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `re4E.HX8v` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `re4E.fNPF` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `re4E.C8wf` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `re4E.gHGy` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `re4E.rnbN` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `re4E.GDvw` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `re4E.gAJz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `re4E.cH9S` | func | `(i32) -> (i32)` |
| 156 | `re4E.tIaN` | func | `(i32) -> (i32)` |
| 157 | `re4E.eakz` | func | `(i32) -> (i32)` |
| 158 | `re4E.onWy` | func | `(i32) -> (i32)` |
| 159 | `re4E.ygRc` | func | `() -> (i32)` |
| 160 | `re4E.CtKM` | func | `() -> (i32)` |
| 161 | `re4E.nGBH` | func | `() -> (i32)` |
| 162 | `re4E.IgEH` | func | `() -> (i32)` |
| 163 | `re4E.jXuL` | func | `(i32 i32) -> (i32)` |
| 164 | `re4E.nOiw` | func | `(i32) -> ()` |
| 165 | `re4E.plnk` | func | `(i32 i32) -> (i32)` |
| 166 | `re4E.lSrm` | func | `(i32) -> (i32)` |
| 167 | `re4E.Z1IU` | func | `(i32) -> (i32)` |
| 168 | `re4E.l26w` | func | `(i32 i32) -> ()` |
| 169 | `re4E.HELa` | func | `(i32) -> (i32)` |
| 170 | `re4E.m2tR` | func | `(i32 i32) -> ()` |
| 171 | `re4E.pXPR` | func | `(i32) -> (i32)` |
| 172 | `re4E.lr1m` | func | `(i32) -> (i32)` |
| 173 | `re4E.msuB` | func | `(i32) -> ()` |
| 174 | `re4E.QI1D` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `re4E.Rr4r` | func | `(i32) -> (i32)` |
| 176 | `re4E.N7fs` | func | `(i32) -> (i32)` |
| 177 | `re4E.rA8X` | func | `(i32 i32) -> (i32)` |
| 178 | `re4E.e97z` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `re4E.gjKH` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `re4E.l0VJ` | func | `(i32) -> (i32)` |
| 181 | `re4E.ZOE6` | func | `(i32) -> (i32)` |
| 182 | `re4E.wYqa` | func | `(i32) -> (i32)` |
| 183 | `re4E.wYzB` | func | `(i32) -> ()` |
| 184 | `re4E.Ibez` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `re4E.h6M2` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `re4E.Au1j` | func | `(i32 i32) -> ()` |
| 187 | `re4E.wJN4` | func | `(i32 i32 i32) -> ()` |
| 188 | `re4E.B3Qg` | func | `(i32 i32) -> ()` |
| 189 | `re4E.MNMV` | func | `(i32 i32 i32) -> ()` |
| 190 | `re4E.Jfdn` | func | `(i32 i32) -> ()` |
| 191 | `re4E.NxWg` | func | `(i32 i32) -> ()` |
| 192 | `re4E.VsYu` | func | `(i32 i32) -> ()` |
| 193 | `re4E.QpcT` | func | `(i32 i32) -> ()` |
| 194 | `re4E.roxg` | func | `(i32) -> (i32)` |
| 195 | `re4E.QEVO` | func | `(i32 i32) -> (i32)` |
| 196 | `re4E.FGMC` | func | `(i32) -> ()` |
| 197 | `re4E.gGjK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `re4E.XmBD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `re4E.KEfg` | func | `(i32 i32) -> ()` |
| 200 | `re4E.KeMR` | func | `(i32 i32) -> ()` |
| 201 | `re4E.vgsN` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `re4E.emMw` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `re4E.QUo9` | func | `(i32 f32) -> ()` |
| 204 | `re4E.bZ9u` | func | `(i32 f32) -> ()` |
| 205 | `re4E.X8ch` | func | `(i32 i32) -> ()` |
| 206 | `re4E.vwUP` | func | `(i32 i32) -> ()` |
| 207 | `re4E.HnEI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `re4E.t1Od` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `re4E.wRG7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `re4E.rJHQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `re4E.EkMt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `re4E.IcjF` | func | `(i32) -> (i32)` |
| 213 | `re4E.hPV7` | func | `(i32) -> (i32)` |
| 214 | `re4E.gAEh` | func | `(i32 i32 i32) -> ()` |
| 215 | `re4E.Cc0M` | func | `(i32 i32 i32) -> ()` |
| 216 | `re4E.NTkD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `re4E.Fz9U` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `re4E.ZkOC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `re4E.uDaW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `re4E.fEEJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `re4E.f7sU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `re4E.NWGA` | func | `(i32) -> (i32)` |
| 223 | `re4E.HmpK` | func | `(i32) -> (i32)` |
| 224 | `re4E.MsC6` | func | `(i32 i32) -> ()` |
| 225 | `re4E.NAkK` | func | `(i32 i32) -> ()` |
| 226 | `re4E.Rt5i` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `re4E.YY35` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `re4E.TsID` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `re4E.OqIt` | func | `(i32) -> (i32)` |
| 230 | `re4E.jBiG` | func | `(i32) -> (i32)` |
| 231 | `re4E.PeCD` | func | `(i32 i32) -> ()` |
| 232 | `re4E.fmAr` | func | `(i32 i32) -> ()` |
| 233 | `re4E.IwVr` | func | `(i32 i32 i32) -> ()` |
| 234 | `re4E.Su5W` | func | `(i32 i32 i32) -> ()` |
| 235 | `re4E.E0X3` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `re4E.f8Ve` | func | `(i32) -> (i32)` |
| 237 | `re4E.YZIe` | func | `(i32) -> (i32)` |
| 238 | `re4E.QYQL` | func | `(i32 i32) -> ()` |
| 239 | `re4E.FdLn` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `re4E.l8Xb` | func | `(i32 i32) -> ()` |
| 241 | `re4E.UGnf` | func | `(i32 i32) -> ()` |
| 242 | `re4E.h3Y9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `re4E.PTO5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `re4E.pOzd` | func | `(i32 i32 i32) -> ()` |
| 245 | `re4E.XQa4` | func | `(i32 i32 i32) -> ()` |
| 246 | `re4E.gxnZ` | func | `(i32 i32) -> ()` |
| 247 | `re4E.MaMY` | func | `(i32 i32) -> ()` |
| 248 | `re4E.f6Vt` | func | `(i32 i32) -> ()` |
| 249 | `re4E.jepZ` | func | `(i32 i32) -> ()` |
| 250 | `re4E.Jwbq` | func | `(i32 i32) -> ()` |
| 251 | `re4E.NQVN` | func | `(i32 i32) -> ()` |
| 252 | `re4E.MEs1` | func | `(i32 f32 f32) -> ()` |
| 253 | `re4E.J2u7` | func | `(i32 f32 f32) -> ()` |
| 254 | `re4E.iThs` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `re4E.Bbnh` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `re4E.z2Wx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `re4E.kTah` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `re4E.ZfTU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `re4E.Obgh` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `re4E.eYOH` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `re4E.WAoH` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `re4E.fvsx` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `re4E.u6ak` | func | `(i32 i32) -> ()` |
| 264 | `re4E.Z3dS` | func | `(i32 i32) -> ()` |
| 265 | `re4E.IIja` | func | `(i32 i32) -> ()` |
| 266 | `re4E.mjwq` | func | `(i32 i32) -> ()` |
| 267 | `re4E.BP5Y` | func | `(i32 i32) -> ()` |
| 268 | `re4E.MSHe` | func | `(i32 i32) -> ()` |
| 269 | `re4E.cHo2` | func | `(i32 i32) -> ()` |
| 270 | `re4E.iqC9` | func | `(i32 i32) -> ()` |
| 271 | `re4E.BSDv` | func | `(i32) -> (i32)` |
| 272 | `re4E.enq8` | func | `(i32) -> (i32)` |
| 273 | `re4E.sfhJ` | func | `(i32) -> (i32)` |
| 274 | `re4E.rZjz` | func | `(i32) -> (i32)` |
| 275 | `re4E.zoP8` | func | `(i32) -> ()` |
| 276 | `re4E.KgFc` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `re4E.nZC2` | func | `(i32) -> ()` |
| 278 | `re4E.vTe0` | func | `(i32 i32) -> ()` |
| 279 | `re4E.KbPP` | func | `(i32) -> ()` |
| 280 | `re4E.wZur` | func | `(i32 i32) -> ()` |
| 281 | `re4E.eLQ3` | func | `(i32) -> (i32)` |
| 282 | `re4E.MVpe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `re4E.VTBl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `re4E.cF1E` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `re4E.yLPB` | func | `(i32 i32) -> (i32)` |
| 286 | `re4E.rDx9` | func | `(i32 i32) -> (i32)` |
| 287 | `re4E.c77Y` | func | `(i32 i32) -> (i32)` |
| 288 | `re4E.ySJh` | func | `(f64) -> (i32)` |
| 289 | `re4E.n4Yx` | func | `(i32 i32) -> (i32)` |
| 290 | `re4E.MyT5` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `SUHb` | func | 3322 | `(i32 i32) -> ()` |
| `rD9A` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `AEgY` | func | 1672 | `(i32 i32 i32) -> (i32)` |
| `WaQD` | func | 2756 | `(i32) -> (i32)` |
| `Qxcd` | func | 2527 | `(i32 i32 i32 i32 i32) -> ()` |
| `LxTj` | func | 1504 | `(i32 f64 f64) -> (i32)` |
| `n2By` | func | 2279 | `(i32 i32) -> (i32)` |
| `GiOF` | func | 3558 | `() -> (i32)` |
| `R89H` | func | 955 | `(i32 i32) -> (i32)` |
| `DDjF` | func | 1576 | `() -> (i32)` |
| `iQK0` | func | 3080 | `(i32) -> (i32)` |
| `dBt4` | func | 3534 | `(i32) -> ()` |
| `Ueai` | func | 604 | `(i32 i32 i32) -> (i32)` |
| `xfyu` | func | 1510 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hvY4` | func | 2955 | `(i32 i32) -> ()` |
| `W47O` | func | 2786 | `(i32 i32) -> (i32)` |
| `Sr6S` | func | 2774 | `(i32 i32) -> ()` |
| `gatP` | func | 2498 | `(i32) -> (i32)` |
| `v51A` | func | 3409 | `(i32 i32 i32) -> ()` |
| `Y052` | func | 2278 | `(i32 i32) -> ()` |
| `nVO4` | func | 3116 | `(i32 f32 f32) -> ()` |
| `PvrM` | func | 2827 | `(i32 i32) -> ()` |
| `Jh6j` | func | 2653 | `(i32 i32 i32 i32) -> (i32)` |
| `Lxvi` | func | 2255 | `(i32 f64 f64 f64) -> (i32)` |
| `fxZN` | func | 3360 | `(i32) -> (i32 i32)` |
| `EnSX` | func | 2660 | `(i32) -> (f64)` |
| `GIYQ` | func | 1439 | `(i32 i32) -> (i32)` |
| `eFB1` | func | 2883 | `(i32 i32) -> ()` |
| `CoyA` | func | 1932 | `(i32 i32) -> (i32)` |
| `yV2e` | func | 2145 | `(i32) -> (i32)` |
| `r33b` | func | 3359 | `(i32) -> (i32 i32)` |
| `fyPJ` | func | 974 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `fmTF` | func | 2772 | `(i32) -> (i32)` |
| `yjfo` | func | 3357 | `(i32) -> (i32 i32)` |
| `wz3j` | func | 790 | `(i32 i32 i32 i32) -> (i32)` |
| `CJpS` | func | 3362 | `(i32) -> (i32 i32)` |
| `aKyY` | func | 2168 | `(i32 i32 i32 i32) -> ()` |
| `E7E8` | global | 2 | `` |
| `B17M` | func | 1989 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ja8F` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `iWWy` | func | 2063 | `(i32 i32) -> ()` |
| `jcAV` | func | 2762 | `(i32) -> (i32)` |
| `AVbT` | func | 2969 | `(i32 i32 i32) -> (i32)` |
| `YTUX` | func | 3559 | `() -> (i32)` |
| `JDuL` | func | 3375 | `() -> (i32 i32)` |
| `hvbB` | func | 2760 | `(i32) -> (i32)` |
| `WSXS` | func | 2002 | `(i32 f64) -> (f64)` |
| `jBNm` | func | 1372 | `(i32) -> (i32)` |
| `hgIZ` | func | 1409 | `(i32) -> ()` |
| `DOf0` | func | 2091 | `(i32) -> ()` |
| `A817` | func | 2770 | `(i32) -> ()` |
| `z6QY` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `Yhiu` | func | 998 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ebmD` | func | 956 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `U6Bc` | func | 2769 | `(i32 i32) -> ()` |
| `h4o9` | func | 2030 | `(i32 i32 i32 i32) -> (i32)` |
| `i5Ps` | func | 1599 | `(i32 i32 i32 i32) -> ()` |
| `f0Zf` | func | 2405 | `(i32 i32) -> (i32)` |
| `CK0S` | func | 929 | `(i32 i32) -> (i32)` |
| `BFSt` | func | 754 | `(f64) -> (f64)` |
| `nOud` | func | 419 | `(i32 f64 i32) -> (i32)` |
| `rGA0` | func | 2075 | `(i32 i32) -> (i32)` |
| `uM6E` | func | 3467 | `(i32 i32 i32) -> ()` |
| `cdvW` | func | 3286 | `() -> ()` |
| `wZQb` | func | 3533 | `(i32) -> (i32)` |
| `ySWK` | func | 1910 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aabV` | func | 2843 | `(i32) -> ()` |
| `peQF` | func | 2884 | `() -> (i32)` |
| `r1zm` | func | 1395 | `(i32) -> (i32)` |
| `F32Z` | func | 2001 | `() -> (i32)` |
| `txXr` | func | 813 | `(i32 i32 i32) -> (i32)` |
| `mdc5` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `e1LM` | func | 912 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YtWX` | func | 2366 | `(i32) -> (i32)` |
| `Qi1O` | func | 3150 | `(i32) -> (i32)` |
| `XgGm` | func | 2754 | `(i32) -> (f64)` |
| `X2YI` | func | 2703 | `(i32) -> (i32)` |
| `LKAh` | func | 1629 | `(i32 i32) -> (i32)` |
| `z0XX` | func | 2529 | `(i32 i32) -> ()` |
| `VjRY` | func | 2761 | `(i32) -> (i32)` |
| `f869` | func | 2394 | `(i32 f64) -> (i32)` |
| `o4Al` | func | 3528 | `() -> (f64)` |
| `ebZG` | func | 1616 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `voDH` | func | 3477 | `() -> ()` |
| `v84r` | func | 1824 | `(i32) -> ()` |
| `WGcU` | func | 2795 | `(i32) -> (i32)` |
| `VeTs` | func | 1743 | `(i32 f64 f64 f64) -> (i32)` |
| `hKJA` | func | 725 | `(i32 i32) -> (i32)` |
| `lj8o` | func | 1503 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nDdG` | func | 1351 | `(i32 i32 i32) -> ()` |
| `c05c` | func | 2684 | `(i32 i32 f64) -> ()` |
| `thkf` | func | 2639 | `(i32 i32) -> (i32)` |
| `iN7s` | func | 3123 | `(i32) -> ()` |
| `ytNS` | func | 1319 | `(i32 i32 i32 i32) -> (i32)` |
| `U8wH` | func | 2775 | `(i32) -> (i32)` |
| `fOjI` | global | 1 | `` |
| `fQhI` | func | 2749 | `() -> (i32)` |
| `GXXV` | func | 2757 | `(i32) -> (i32)` |
| `oDt3` | func | 2438 | `(i32 i32) -> (i32)` |
| `nR7f` | func | 1318 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `nbKy` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `kHXD` | func | 2464 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MMRu` | func | 3360 | `(i32) -> (i32 i32)` |
| `R0Cz` | func | 688 | `(i32) -> (i32)` |
| `TwXx` | func | 2736 | `(i32 i32) -> ()` |
| `TFLT` | func | 2557 | `(i32 i32) -> ()` |
| `cQUr` | func | 2864 | `(i32) -> ()` |
| `z17N` | func | 2388 | `(i32 i32) -> ()` |
| `ggZY` | func | 3087 | `(i32) -> (i32)` |
| `PRKl` | func | 715 | `(i32 i32) -> (i32)` |
| `Nv7G` | func | 2759 | `(i32) -> (i32)` |
| `JGLZ` | func | 2755 | `(i32) -> (i32)` |
| `WWDW` | func | 2167 | `(i32) -> (i32)` |
| `XCD8` | func | 1533 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `tydk` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `Yk27` | func | 2608 | `(i32 i32) -> (i32)` |
| `AwJT` | func | 3358 | `(i32) -> (i32 i32)` |
| `SDpC` | func | 3544 | `() -> (i32)` |
| `RSg8` | func | 3171 | `(i32) -> (f64)` |
| `YVVH` | func | 1660 | `(i32 i32) -> (i32)` |
| `JFgo` | func | 1371 | `(i32 i32 i32) -> (i32)` |
| `WOvQ` | func | 1775 | `(i32 i32 i32 i32 i32) -> ()` |
| `tjqI` | func | 1727 | `(i32 i32) -> (i32)` |
| `sYy9` | func | 3101 | `(i32) -> (i32)` |
| `obU0` | func | 1659 | `(i32 i32) -> (i32)` |
| `gPUa` | func | 2601 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `UkDr` | func | 3546 | `() -> (i32)` |
| `BL4H` | func | 2785 | `(i32 i32) -> (i32)` |
| `esiB` | func | 2580 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `GfHd` | func | 2008 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Kdow` | func | 2209 | `(i32 i32) -> ()` |
| `IvpM` | func | 3111 | `(i32) -> (i32)` |
| `VE5t` | func | 1793 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BvvT` | func | 1739 | `(i32 i32) -> ()` |
| `Ya3G` | func | 1697 | `(i32 i32 i32 i32) -> (i32)` |
| `eWzq` | func | 3348 | `(i32 i32) -> (i32 i32)` |
| `T8Oi` | func | 2796 | `(i32) -> (i32)` |
| `WSJh` | func | 2797 | `(i32 i32) -> ()` |
| `KCTV` | func | 3315 | `(i32 i32 i32 i32) -> (i32)` |
| `YPib` | func | 2306 | `(i32 i32 f64) -> ()` |
| `ZFri` | func | 1869 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Qhly` | func | 765 | `(i32 i32) -> (i32)` |
| `EAOE` | func | 2784 | `(i32) -> (i32)` |
| `G4si` | func | 2607 | `(i32 i32) -> (i32)` |
| `fNqR` | func | 2967 | `(i32 i32) -> ()` |
| `RkmH` | func | 1716 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PORc` | func | 1647 | `(i32 i32) -> (i32)` |
| `JCr8` | func | 3363 | `(i32) -> (i32 i32)` |
| `OiIl` | func | 1414 | `(i32 i32) -> (i32)` |
| `W9HD` | func | 728 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sUdN` | func | 2758 | `(i32) -> (i32)` |
| `ou2r` | func | 2737 | `(i32) -> (i32)` |
| `QOS2` | func | 2606 | `(i32 i32) -> (i32)` |
| `NUNP` | func | 1567 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `lIMG` | func | 3308 | `(i32 i32) -> (i32)` |
| `NIxR` | func | 2763 | `(i32) -> (i32)` |
| `s5bY` | func | 1454 | `(i32 i32 i32) -> (i32)` |
| `wrq3` | func | 2055 | `(i32 i32 f64 f64 f64) -> ()` |
| `Wxdj` | func | 3399 | `(i32 i32 i32 i32) -> ()` |
| `wLTc` | func | 3487 | `(i32) -> ()` |
| `YjRD` | func | 2084 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `w6Xv` | func | 1387 | `(i32) -> (i32)` |
| `gyKR` | func | 3373 | `() -> (i32 i32)` |
| `Doqx` | func | 2490 | `(i32 f64) -> (i32)` |
| `Ds9c` | func | 2238 | `(i32 f64) -> (i32)` |
| `R8gg` | func | 2683 | `(i32) -> (i32)` |
| `Vafl` | func | 2609 | `(i32 i32) -> (i32)` |
| `Q0I3` | func | 624 | `(i32 i32) -> (i32)` |
| `x2Zv` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `XZRC` | func | 1663 | `(i32 f64) -> (f64)` |
| `NDce` | func | 2773 | `(i32) -> (i32)` |
| `kdkS` | func | 1205 | `(i32 i32) -> ()` |
| `chay` | func | 1792 | `(i32 i32 i32 i32) -> (i32)` |
| `tYQ2` | func | 3410 | `(i32 i32) -> ()` |
| `zJEg` | func | 1530 | `(i32 i32) -> (i32)` |
| `VXco` | func | 3436 | `() -> (i32)` |
| `fBIM` | func | 3476 | `(i32) -> ()` |
| `hKaN` | func | 3374 | `() -> (i32 i32)` |
| `zBX6` | func | 1620 | `(i32 i32 i32 i32) -> (i32)` |
| `BylI` | func | 3361 | `(i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `Lsjo` | func | 3347 | `(i32 i32) -> (i32 i32)` |
| `Ie6v` | func | 2771 | `(i32 i32 i32) -> (i32)` |
| `q2ze` | func | 3485 | `(i32) -> ()` |
| `Nycl` | func | 2794 | `(i32) -> (i32)` |
| `xQCF` | func | 1917 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 829 · max 829
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245648, `i32` = i32.const 2246364

## Functions

- 3,278 bodies · 4,565,963 code bytes · avg 1.4 KB
- instruction scan: 3,278 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 121 |
| <= 128 bytes | 277 |
| <= 256 bytes | 415 |
| <= 512 bytes | 790 |
| <= 1024 bytes | 657 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 207 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 201,027 | 90,995 | local.get×26767, i32.const×9970, i32.load×5735, local.set×4983, local.tee×4716 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 137 | 69,131 | 31,168 | local.get×9107, i32.const×3841, local.set×1690, i32.add×1477, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 35,108 | 15,235 | local.get×4513, i32.const×1648, local.set×822, i32.add×698, local.tee×663 |
| 4 | `(i32 i32) -> ()` | 95 | 30,394 | 14,684 | local.get×4304, i32.const×1639, local.set×908, i32.load×861, local.tee×827 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1007, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32 i32 i32) -> ()` | 67 | 22,627 | 10,217 | local.get×2861, i32.const×1318, i32.load×596, local.tee×472, i32.add×464 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32) -> ()` | 10 | 20,977 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,167 | 9,625 | local.get×2761, i32.const×1204, local.set×565, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 95 | 20,281 | 8,985 | local.get×2411, i32.const×1564, local.set×508, end×417, call×336 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,396 | 9,186 | local.get×2577, i32.const×1156, local.set×452, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 67 | 32,069 | 14,586 | local.get×3928, i32.const×1784, local.set×756, i32.load×735, end×674 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 213 | `(i32 i32) -> ()` | 10 | 39,257 | 18,976 | local.get×6711, i32.load×1846, i32.const×1437, end×1202, i32.add×1085 |
| 237 | `(i32) -> ()` | 17 | 24,245 | 11,363 | local.get×2836, i32.load×1546, i32.const×1245, local.tee×1045, end×887 |
| 796 | `(i32 i32 i32 i32) -> ()` | 73 | 34,020 | 15,938 | local.get×4724, i32.const×1980, i32.load×1143, i32.add×942, local.set×864 |
| 1784 | `(i32 i32) -> (i32)` | 180 | 66,064 | 23,452 | local.get×8057, i32.const×2838, i64.store×2622, i64.load×1551, i64.const×1284 |
| 2255 | `(i32 i32) -> ()` | 108 | 43,008 | 19,106 | local.get×5574, i32.const×1793, local.set×1007, local.tee×828, end×735 |
| 2706 | `(i32 i32) -> ()` | 403 | 150,644 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3221 | `(i32 i32 i32 i32) -> ()` | 135 | 27,508 | 12,510 | local.get×3739, i32.const×1398, local.tee×629, br_if×588, local.set×581 |
| 3222 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3246 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
one-time initialization may not be performed recursively|meta||Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple 
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 609,051 |
| `i32.const` | 255,899 |
| `local.tee` | 110,804 |
| `local.set` | 107,175 |
| `i32.load` | 104,354 |
| `i32.add` | 97,787 |
| `end` | 89,460 |
| `br_if` | 73,712 |
| `i32.store` | 51,879 |
| `block` | 42,083 |
| `i64.store` | 37,111 |
| `i64.const` | 36,253 |
| `if` | 34,158 |
| `call` | 33,215 |
| `i64.load` | 27,227 |
| `i32.sub` | 27,003 |
| `br` | 26,266 |
| `i32.eqz` | 22,604 |
| `select` | 19,342 |
| `i32.and` | 19,339 |
| `i32.shl` | 18,456 |
| `i32.load8_u` | 18,206 |
| `i32.ne` | 18,096 |
| `i32.eq` | 16,126 |
| `i32.store8` | 14,353 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,278/3,278 (degraded: 0)
