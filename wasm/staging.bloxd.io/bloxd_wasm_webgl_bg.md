# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `txy4so.c1788b14` · analyzed 2026-12-23T03:01:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.0075b4104a79d5138cce.wasm
> 6,835,000 bytes (6.5 MB) · sha256 `acd870c5ded36570…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,834,225 → 6,835,000 bytes (+775)
- data bytes 2,048,556 → 2,049,331
- name-section module id `de8e78d4f2d03e5a.12043` → `5c197a77cef3edd1.12043` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/186 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,366 / 306 |
| Exports / imports | 186 / 307 |
| Code bytes (function bodies) | 4,708,441 (4.5 MB) |
| Total local variables | 35,824 |
| Instructions (scanable bodies) | 2,202,616 |
| Data segments / bytes | 7,317 / 2,049,331 |
| Element segments / entries | 1 / 825 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `5c197a77cef3edd1.12043` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,702 | 198 |
| 2 | import | 3,690 | 307 |
| 3 | function | 3,437 | 3366 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,657 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,714,635 | 3366 |
| 11 | data | 2,108,285 | 7317 |
| 0 | custom:name | 30 | — |

## Types

198 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `xMYB.U6KZ` | memory | `[128..14648]` |
| 0 | `xMYB.g4RO` | func | `(i32) -> (f64)` |
| 1 | `xMYB.RE3B` | func | `(i32) -> (i32)` |
| 2 | `xMYB.g2oS` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `xMYB.oXMi` | func | `(i32) -> (i32)` |
| 4 | `xMYB.rdGr` | func | `(i32) -> ()` |
| 5 | `xMYB.daPS` | func | `(i32 i32) -> ()` |
| 6 | `xMYB.DucA` | func | `(i32 i32) -> ()` |
| 7 | `xMYB.IiQy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `xMYB.QeWf` | func | `(i32 i32) -> (i32)` |
| 9 | `xMYB.OmWw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `xMYB.GeS1` | func | `(i32 i32) -> (i32)` |
| 11 | `xMYB.iBNZ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `xMYB.PsYd` | func | `(i32) -> (i32)` |
| 13 | `xMYB.DmNL` | func | `(i32 i32) -> (i32)` |
| 14 | `xMYB.jZU0` | func | `(i32 i32) -> (i32)` |
| 15 | `xMYB.dvLN` | func | `(i32 i32) -> ()` |
| 16 | `xMYB.ZEmx` | func | `(i32) -> (i32)` |
| 17 | `xMYB.qbIN` | func | `(i32) -> (i32)` |
| 18 | `xMYB.B7ak` | func | `(i32) -> (i32)` |
| 19 | `xMYB.oWWT` | func | `(i32) -> ()` |
| 20 | `xMYB.FGNZ` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `xMYB.DZAo` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `xMYB.DPs5` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `xMYB.DACe` | func | `(i32) -> ()` |
| 24 | `xMYB.K9VP` | func | `(i32 i32) -> ()` |
| 25 | `xMYB.r0VJ` | func | `(i32 i32) -> ()` |
| 26 | `xMYB.D4Zz` | func | `(i32 i32) -> (i32)` |
| 27 | `xMYB.ELKc` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `xMYB.lyvr` | func | `(i32) -> (i32)` |
| 29 | `xMYB.R48d` | func | `(i32 i32) -> ()` |
| 30 | `xMYB.k6Mw` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `xMYB.Z2Yp` | func | `(i32) -> (i32)` |
| 32 | `xMYB.fSTY` | func | `(i32) -> (i32)` |
| 33 | `xMYB.I8YQ` | func | `(i32) -> (i32)` |
| 34 | `xMYB.pis4` | func | `() -> (f64)` |
| 35 | `xMYB.umza` | func | `(i32 i32) -> (i32)` |
| 36 | `xMYB.IgdN` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `xMYB.NAKT` | func | `(i32) -> (i32)` |
| 38 | `xMYB.IP68` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `xMYB.sEMo` | func | `(i32) -> (i32)` |
| 40 | `xMYB.x7iH` | func | `(i32 i32) -> ()` |
| 41 | `xMYB.VE6h` | func | `(i32 i32) -> (i32)` |
| 42 | `xMYB.zcUY` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `xMYB.VPK9` | func | `(i32) -> (i32)` |
| 44 | `xMYB.Jd6I` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `xMYB.uqFJ` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `xMYB.VWO5` | func | `() -> (i32)` |
| 47 | `xMYB.XVHT` | func | `(i32) -> ()` |
| 48 | `xMYB.CNRJ` | func | `(i32) -> (i32)` |
| 49 | `xMYB.BaZ0` | func | `(i32 i32 i32) -> ()` |
| 50 | `xMYB.U8ww` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `xMYB.rdpy` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `xMYB.bSXU` | func | `(i32 i32) -> ()` |
| 53 | `xMYB.dp7j` | func | `(i32 i32) -> ()` |
| 54 | `xMYB.MFuH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `xMYB.IVM9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `xMYB.TdCg` | func | `(i32 f32 f32) -> ()` |
| 57 | `xMYB.DX67` | func | `(i32 f32 f32) -> ()` |
| 58 | `xMYB.axUK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `xMYB.zFwc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `xMYB.SQ7e` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `xMYB.Z6IL` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `xMYB.tHlT` | func | `(i32 i32 i32) -> ()` |
| 63 | `xMYB.gXVF` | func | `(i32 i32 i32) -> ()` |
| 64 | `xMYB.iMdl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `xMYB.qLS7` | func | `(i32 i32 i32) -> ()` |
| 66 | `xMYB.PNIl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `xMYB.KknH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `xMYB.yJYA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `xMYB.rv4r` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `xMYB.QnJN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `xMYB.ViVq` | func | `(i32) -> (i32)` |
| 72 | `xMYB.maxZ` | func | `(i32) -> ()` |
| 73 | `xMYB.OAu2` | func | `(i32) -> ()` |
| 74 | `xMYB.Oh7D` | func | `(i32) -> ()` |
| 75 | `xMYB.zVxL` | func | `(i32 i32) -> (i32)` |
| 76 | `xMYB.wAGb` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `xMYB.fjCI` | func | `(i32 i32 i32) -> ()` |
| 78 | `xMYB.jGM2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `xMYB.stb8` | func | `() -> (f64)` |
| 80 | `xMYB.TpQT` | func | `() -> (f64)` |
| 81 | `xMYB.K2OM` | func | `(i32 i32) -> ()` |
| 82 | `xMYB.Byxw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `xMYB.P4ne` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `xMYB.pXPM` | func | `(i32 i32 i32) -> ()` |
| 85 | `xMYB.LLkA` | func | `(i32 i32 i32) -> ()` |
| 86 | `xMYB.iHhu` | func | `(i32 i32) -> ()` |
| 87 | `xMYB.nPBF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `xMYB.ZUSM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `xMYB.nCDk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `xMYB.OwwY` | func | `(i32 i32) -> ()` |
| 91 | `xMYB.S12P` | func | `(i32 i32) -> ()` |
| 92 | `xMYB.fMJr` | func | `(i32) -> (i32)` |
| 93 | `xMYB.xUgA` | func | `(i32 i32 i32) -> ()` |
| 94 | `xMYB.IXNK` | func | `(i32 i32 i32) -> ()` |
| 95 | `xMYB.tcBK` | func | `(i32) -> (i32)` |
| 96 | `xMYB.v27k` | func | `(i32) -> (i32)` |
| 97 | `xMYB.U6CP` | func | `(i32 i32) -> ()` |
| 98 | `xMYB.H2OF` | func | `(i32 i32) -> ()` |
| 99 | `xMYB.sb2O` | func | `(i32 i32) -> ()` |
| 100 | `xMYB.EGuo` | func | `(i32 i32) -> ()` |
| 101 | `xMYB.TEmg` | func | `(i32 i32 i32) -> ()` |
| 102 | `xMYB.oxUA` | func | `(i32 i32 i32) -> ()` |
| 103 | `xMYB.bMi2` | func | `(i32 i32 f32) -> ()` |
| 104 | `xMYB.bdAm` | func | `(i32 i32 f32) -> ()` |
| 105 | `xMYB.Ig6S` | func | `(i32 i32 i32) -> ()` |
| 106 | `xMYB.itCP` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `xMYB.C9jq` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `xMYB.QWSF` | func | `(i32 i32) -> ()` |
| 109 | `xMYB.NHJx` | func | `(i32 i32) -> ()` |
| 110 | `xMYB.Y5od` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `xMYB.rova` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `xMYB.zCvL` | func | `(i32 i32 i32) -> ()` |
| 113 | `xMYB.HiVL` | func | `(i32 i32 i32) -> ()` |
| 114 | `xMYB.idTH` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `xMYB.ohM5` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `xMYB.nEZP` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `xMYB.JcIB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `xMYB.NWr5` | func | `(i32 i32) -> ()` |
| 119 | `xMYB.jrPw` | func | `(i32 i32) -> ()` |
| 120 | `xMYB.Tofs` | func | `(i32 i32) -> (i32)` |
| 121 | `xMYB.HAp2` | func | `(i32 i32) -> (i32)` |
| 122 | `xMYB.pXPg` | func | `(i32) -> (i32)` |
| 123 | `xMYB.zn1J` | func | `(i32) -> (i32)` |
| 124 | `xMYB.lA4e` | func | `(i32 i32) -> ()` |
| 125 | `xMYB.gVLa` | func | `(i32 i32) -> ()` |
| 126 | `xMYB.bbSU` | func | `(i32) -> (i32)` |
| 127 | `xMYB.cqnQ` | func | `(i32) -> (i32)` |
| 128 | `xMYB.NB4o` | func | `(i32) -> (i32)` |
| 129 | `xMYB.qY3Z` | func | `(i32 i32) -> ()` |
| 130 | `xMYB.wyoe` | func | `(i32 i32) -> ()` |
| 131 | `xMYB.C1mi` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `xMYB.qhC0` | func | `(i32 i32 i32) -> ()` |
| 133 | `xMYB.R7MA` | func | `(i32 i32 i32) -> ()` |
| 134 | `xMYB.rC8i` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `xMYB.rtBx` | func | `(i32 i32) -> ()` |
| 136 | `xMYB.VhU3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `xMYB.nSDW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `xMYB.PcJB` | func | `(i32) -> ()` |
| 139 | `xMYB.JNxS` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `xMYB.fSIh` | func | `(i32 i32 i32) -> ()` |
| 141 | `xMYB.Pfm8` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `xMYB.tOeI` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `xMYB.Cy65` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `xMYB.mSKV` | func | `(i32 i32) -> ()` |
| 145 | `xMYB.cOdu` | func | `(i32) -> (i32)` |
| 146 | `xMYB.UZRq` | func | `(i32 i32) -> ()` |
| 147 | `xMYB.mLJR` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `xMYB.P7dn` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `xMYB.eRiG` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `xMYB.LLsl` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `xMYB.YC4f` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `xMYB.nU12` | func | `(i32 i32) -> ()` |
| 153 | `xMYB.zDFb` | func | `(i32 i32) -> ()` |
| 154 | `xMYB.iSLt` | func | `(i32 i32) -> ()` |
| 155 | `xMYB.YhY0` | func | `(i32 i32) -> ()` |
| 156 | `xMYB.m6yk` | func | `(i32) -> (i32)` |
| 157 | `xMYB.YGgN` | func | `(i32) -> (i32)` |
| 158 | `xMYB.giEl` | func | `(i32) -> (i32)` |
| 159 | `xMYB.GCkI` | func | `(i32) -> (i32)` |
| 160 | `xMYB.JAIa` | func | `(i32) -> (i32)` |
| 161 | `xMYB.vi8Z` | func | `(i32) -> (i32)` |
| 162 | `xMYB.RnCx` | func | `() -> (i32)` |
| 163 | `xMYB.Nkyl` | func | `() -> (i32)` |
| 164 | `xMYB.pcpL` | func | `() -> (i32)` |
| 165 | `xMYB.CbHk` | func | `() -> (i32)` |
| 166 | `xMYB.qWcb` | func | `(i32 i32) -> (i32)` |
| 167 | `xMYB.ji7Z` | func | `(i32) -> ()` |
| 168 | `xMYB.fFIy` | func | `(i32 i32) -> (i32)` |
| 169 | `xMYB.UP3A` | func | `(i32) -> (i32)` |
| 170 | `xMYB.Vb3n` | func | `(i32) -> (i32)` |
| 171 | `xMYB.EQpF` | func | `(i32 i32) -> ()` |
| 172 | `xMYB.dIPh` | func | `(i32) -> (i32)` |
| 173 | `xMYB.T0oZ` | func | `(i32 i32) -> ()` |
| 174 | `xMYB.kIlm` | func | `(i32) -> (i32)` |
| 175 | `xMYB.GkX6` | func | `(i32) -> (i32)` |
| 176 | `xMYB.Wa1Q` | func | `(i32) -> ()` |
| 177 | `xMYB.QOle` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `xMYB.KatB` | func | `(i32) -> (i32)` |
| 179 | `xMYB.Q1Wh` | func | `(i32) -> (i32)` |
| 180 | `xMYB.wx6k` | func | `(i32 i32) -> (i32)` |
| 181 | `xMYB.uiE5` | func | `(i32) -> ()` |
| 182 | `xMYB.equZ` | func | `(i32) -> (i32)` |
| 183 | `xMYB.xvxi` | func | `(i32 i32) -> (i32)` |
| 184 | `xMYB.DPhq` | func | `() -> (i32)` |
| 185 | `xMYB.LrPT` | func | `(i32 i32) -> (i32)` |
| 186 | `xMYB.mSxX` | func | `(i32 i32) -> ()` |
| 187 | `xMYB.lGOH` | func | `(i32 i32) -> ()` |
| 188 | `xMYB.VVVe` | func | `(i32 i32) -> ()` |
| 189 | `xMYB.a2Bb` | func | `(i32 i32) -> ()` |
| 190 | `xMYB.pECt` | func | `(i32 i32 i32) -> ()` |
| 191 | `xMYB.tGIl` | func | `(i32 i32 i32) -> ()` |
| 192 | `xMYB.sAQ8` | func | `(i32 i32) -> ()` |
| 193 | `xMYB.YyZJ` | func | `(i32 i32) -> ()` |
| 194 | `xMYB.Gqni` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `xMYB.c5ET` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `xMYB.QAKP` | func | `(i32 i32) -> ()` |
| 197 | `xMYB.VR6i` | func | `(i32 i32) -> ()` |
| 198 | `xMYB.zzHw` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `xMYB.HfwF` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `xMYB.e72C` | func | `(i32 f32) -> ()` |
| 201 | `xMYB.y7uY` | func | `(i32 f32) -> ()` |
| 202 | `xMYB.Ms84` | func | `(i32 i32) -> ()` |
| 203 | `xMYB.iAaq` | func | `(i32 i32) -> ()` |
| 204 | `xMYB.AFJN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `xMYB.f7Ii` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `xMYB.QDtZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `xMYB.K5wg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `xMYB.yXkK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `xMYB.V8I2` | func | `(i32) -> (i32)` |
| 210 | `xMYB.DgQu` | func | `(i32) -> (i32)` |
| 211 | `xMYB.qEeU` | func | `(i32 i32 i32) -> ()` |
| 212 | `xMYB.hZl5` | func | `(i32 i32 i32) -> ()` |
| 213 | `xMYB.SwSP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `xMYB.nxkb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `xMYB.F9Cn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `xMYB.Pcor` | func | `(i32) -> (i32)` |
| 217 | `xMYB.frzp` | func | `(i32) -> (i32)` |
| 218 | `xMYB.e3Lb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `xMYB.SLcV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `xMYB.nTpd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `xMYB.ARg0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `xMYB.sjoJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `xMYB.AucM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `xMYB.ZXge` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 225 | `xMYB.vpeg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 226 | `xMYB.qydB` | func | `(i32 i32 i32) -> ()` |
| 227 | `xMYB.Lyy0` | func | `(i32 i32 i32) -> ()` |
| 228 | `xMYB.RNhM` | func | `(i32 i32) -> ()` |
| 229 | `xMYB.oGcV` | func | `(i32 i32) -> ()` |
| 230 | `xMYB.vpZe` | func | `(i32 i32) -> ()` |
| 231 | `xMYB.nspg` | func | `(i32 i32) -> ()` |
| 232 | `xMYB.GTQg` | func | `(i32 i32) -> ()` |
| 233 | `xMYB.f5Qj` | func | `(i32 i32) -> ()` |
| 234 | `xMYB.SEXs` | func | `(i32 f32 f32) -> ()` |
| 235 | `xMYB.RHAP` | func | `(i32 f32 f32) -> ()` |
| 236 | `xMYB.Mwpk` | func | `(i32 i32 i32 f32) -> ()` |
| 237 | `xMYB.tWL1` | func | `(i32 i32 i32 f32) -> ()` |
| 238 | `xMYB.KBlQ` | func | `(i32 i32 i32) -> ()` |
| 239 | `xMYB.Eg9s` | func | `(i32 i32) -> ()` |
| 240 | `xMYB.d6Ul` | func | `(i32 i32) -> ()` |
| 241 | `xMYB.Agri` | func | `(i32 i32 i32) -> ()` |
| 242 | `xMYB.EqkR` | func | `(i32 i32 i32) -> ()` |
| 243 | `xMYB.yCS1` | func | `(i32 i32 i32) -> ()` |
| 244 | `xMYB.xFBA` | func | `(i32 i32 i32) -> ()` |
| 245 | `xMYB.nlkd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `xMYB.UJqj` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `xMYB.KwqZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `xMYB.joX8` | func | `(i32 i32 i32) -> ()` |
| 249 | `xMYB.bVIA` | func | `(i32 i32 i32) -> ()` |
| 250 | `xMYB.qRPr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `xMYB.VWLz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `xMYB.iNN9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `xMYB.TamO` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `xMYB.zEW3` | func | `(i32) -> (i32)` |
| 255 | `xMYB.RDcF` | func | `(i32) -> (i32)` |
| 256 | `xMYB.MJGE` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `xMYB.QMgP` | func | `(i32 i32) -> ()` |
| 258 | `xMYB.Ewo6` | func | `(i32 i32) -> ()` |
| 259 | `xMYB.USdt` | func | `(i32 i32) -> (i32)` |
| 260 | `xMYB.IqXr` | func | `(i32 i32) -> (i32)` |
| 261 | `xMYB.Oi8Z` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `xMYB.XbqF` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `xMYB.t2ow` | func | `(i32 i32) -> ()` |
| 264 | `xMYB.pHad` | func | `(i32 i32) -> ()` |
| 265 | `xMYB.NeJB` | func | `(i32) -> (i32)` |
| 266 | `xMYB.tdPU` | func | `(i32 i32 i32 i32) -> ()` |
| 267 | `xMYB.jG2e` | func | `(i32 i32 i32 f32) -> ()` |
| 268 | `xMYB.aiGp` | func | `(i32) -> ()` |
| 269 | `xMYB.uDqE` | func | `(i32 i32) -> ()` |
| 270 | `xMYB.ugFW` | func | `(i32 i32) -> ()` |
| 271 | `xMYB.jnV8` | func | `(i32 i32) -> ()` |
| 272 | `xMYB.ab7c` | func | `(i32 i32) -> ()` |
| 273 | `xMYB.JGEi` | func | `(i32 i32) -> ()` |
| 274 | `xMYB.nLtS` | func | `(i32 i32) -> ()` |
| 275 | `xMYB.e0QE` | func | `(i32 i32) -> ()` |
| 276 | `xMYB.tN6f` | func | `(i32 i32) -> ()` |
| 277 | `xMYB.tGxv` | func | `(i32) -> (i32)` |
| 278 | `xMYB.RHmW` | func | `(i32) -> (i32)` |
| 279 | `xMYB.wyUZ` | func | `(i32) -> (i32)` |
| 280 | `xMYB.i41F` | func | `(i32) -> (i32)` |
| 281 | `xMYB.iKnA` | func | `(i32 i32 i32 i32) -> ()` |
| 282 | `xMYB.VHSM` | func | `(i32) -> ()` |
| 283 | `xMYB.DPY4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `xMYB.kv1w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `xMYB.DxQO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `xMYB.GhFT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `xMYB.HhZd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `xMYB.pndk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `xMYB.otCY` | func | `(i32) -> (i32)` |
| 290 | `xMYB.vwUd` | func | `(i32) -> (i32)` |
| 291 | `xMYB.R3rJ` | func | `(i32 i32) -> ()` |
| 292 | `xMYB.TOJY` | func | `(i32) -> ()` |
| 293 | `xMYB.Vq9T` | func | `(i32 i32) -> ()` |
| 294 | `xMYB.kgNc` | func | `(i32) -> (i32)` |
| 295 | `xMYB.KuPk` | func | `(i32 i32) -> (i32)` |
| 296 | `xMYB.c646` | func | `(i32 i32) -> (i32)` |
| 297 | `xMYB.KNQ8` | func | `(i32 i32) -> (i32)` |
| 298 | `xMYB.HgQY` | func | `(f64) -> (i32)` |
| 299 | `xMYB.qR4Y` | func | `(i32 i32) -> (i32)` |
| 300 | `xMYB.dsAx` | func | `(i32 i32) -> (i32)` |
| 301 | `xMYB.tM4e` | func | `(i32 i32) -> (i32)` |
| 302 | `xMYB.ngYC` | func | `(i32 i32) -> (i32)` |
| 303 | `xMYB.qOQi` | func | `(i32 i32) -> (i32)` |
| 304 | `xMYB.N5A2` | func | `(i32 i32) -> (i32)` |
| 305 | `xMYB.cUH7` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `fDpx` | func | 3418 | `(i32) -> (i32)` |
| `TzJw` | func | 1858 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bIXY` | func | 2829 | `() -> (i32)` |
| `LRrC` | func | 1352 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `DQPv` | func | 3511 | `(i32 i32 i32) -> ()` |
| `IXRU` | func | 1498 | `(i32 i32 i32) -> (i32)` |
| `kDmG` | func | 1714 | `(i32 i32 i32 i32) -> ()` |
| `IqD2` | func | 1449 | `(i32) -> ()` |
| `V8nn` | func | 3645 | `() -> (i32)` |
| `YZI8` | func | 812 | `(i32 i32 i32 i32) -> (i32)` |
| `VSfM` | func | 3202 | `(i32) -> (i32)` |
| `ldFH` | func | 2780 | `(i32) -> (i32)` |
| `U9mJ` | func | 2432 | `(i32) -> (i32)` |
| `i3Mx` | func | 2880 | `(i32) -> (i32)` |
| `VwD3` | func | 2107 | `(i32 i32 i32 i32) -> (i32)` |
| `sVAY` | func | 2840 | `(i32) -> (i32)` |
| `GZFj` | func | 2859 | `(i32) -> (i32)` |
| `xMMF` | func | 1838 | `(i32 i32 i32 i32 i32) -> ()` |
| `RI13` | func | 2883 | `(i32 i32) -> ()` |
| `m07e` | func | 1626 | `() -> (i32)` |
| `oAxQ` | func | 3449 | `(i32 i32) -> (i32 i32)` |
| `R8Md` | func | 1553 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `mw4X` | func | 2817 | `(i32) -> (i32)` |
| `clzt` | func | 1755 | `(i32 i32 i32 i32) -> (i32)` |
| `FUxz` | func | 2758 | `(i32 i32 f64) -> ()` |
| `cuuk` | func | 2135 | `(i32 i32 f64 f64 f64) -> ()` |
| `hAsi` | func | 1238 | `(i32 i32) -> (i32)` |
| `pVG5` | func | 1934 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `hJTL` | func | 3459 | `(i32) -> (i32 i32)` |
| `fVby` | func | 1353 | `(i32 i32 i32 i32) -> (i32)` |
| `wNPI` | func | 1454 | `(i32 i32) -> (i32)` |
| `FFVZ` | func | 1840 | `(i32) -> ()` |
| `T1Ev` | func | 1578 | `(i32) -> (i32)` |
| `PuSb` | func | 3577 | `() -> ()` |
| `teRN` | func | 3627 | `() -> (f64)` |
| `u2HQ` | func | 2576 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vp8G` | func | 1651 | `(i32 i32 i32 i32) -> ()` |
| `vjMM` | func | 1437 | `(i32) -> (i32)` |
| `gf6B` | func | 2711 | `(i32 i32) -> (i32)` |
| `oEs4` | func | 2326 | `(i32 f64 f64 f64) -> (i32)` |
| `q3fx` | func | 3538 | `() -> (i32)` |
| `TMeG` | func | 1700 | `(i32 i32) -> (i32)` |
| `O5sr` | func | 2593 | `(i32 i32) -> ()` |
| `LzIQ` | func | 2857 | `(i32 i32) -> ()` |
| `f6Co` | func | 3448 | `(i32 i32) -> (i32 i32)` |
| `pzyz` | func | 2858 | `(i32) -> (i32)` |
| `fToL` | func | 2666 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qgZF` | func | 2621 | `(i32 i32) -> ()` |
| `nPyY` | func | 3647 | `() -> (i32)` |
| `DU83` | func | 3064 | `(i32 i32 i32) -> (i32)` |
| `LOWp` | func | 1989 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hAZf` | func | 2068 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wx6y` | func | 3409 | `(i32 i32 i32 i32) -> (i32)` |
| `w3gh` | func | 3474 | `() -> (i32 i32)` |
| `bdtV` | func | 2005 | `(i32 i32) -> (i32)` |
| `bVYD` | func | 2853 | `(i32) -> ()` |
| `AanS` | func | 1680 | `(i32 i32) -> (i32)` |
| `U8DG` | func | 3181 | `(i32) -> (i32)` |
| `CnKj` | func | 2841 | `(i32) -> (i32)` |
| `xuRM` | func | 1547 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `e6Zt` | func | 3632 | `(i32) -> (i32)` |
| `LOIX` | func | 2882 | `(i32) -> (i32)` |
| `erpX` | func | 2080 | `() -> (i32)` |
| `iLB6` | func | 2837 | `(i32) -> (i32)` |
| `HcFP` | func | 3501 | `(i32 i32 i32 i32) -> ()` |
| `a7pG` | func | 2502 | `(i32 i32) -> (i32)` |
| `d8FN` | func | 1779 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mr3j` | func | 2283 | `(i32 i32) -> ()` |
| `hf6V` | func | 3425 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `CLbs` | func | 3213 | `(i32) -> (i32)` |
| `GReT` | global | 1 | `` |
| `DdqL` | func | 470 | `(i32 f64 i32) -> (i32)` |
| `zoDK` | func | 1673 | `(i32 i32 i32 i32) -> (i32)` |
| `yRJE` | func | 2220 | `(i32) -> (i32)` |
| `aOei` | func | 3462 | `(i32) -> (i32 i32)` |
| `Jr1j` | func | 2349 | `(i32 i32) -> (i32)` |
| `XZQp` | func | 3438 | `(i32 i32 i32) -> (i32 i32)` |
| `nzNu` | func | 2757 | `(i32) -> (i32)` |
| `KCpi` | func | 1791 | `(i32 i32) -> (i32)` |
| `rCxH` | func | 2671 | `(i32 i32) -> (i32)` |
| `rT4U` | func | 1388 | `(i32 i32 i32) -> ()` |
| `YR6V` | func | 782 | `(i32 i32) -> (i32)` |
| `y9dy` | func | 2836 | `(i32) -> (i32)` |
| `ccCx` | func | 2458 | `(i32 f64) -> (i32)` |
| `vhoA` | func | 3403 | `(i32 i32) -> (i32)` |
| `ixfR` | func | 3662 | `() -> (i32)` |
| `a0zq` | func | 735 | `(i32 i32) -> (i32)` |
| `IEH3` | func | 2920 | `(i32 i32) -> ()` |
| `lZTC` | func | 3461 | `(i32) -> (i32 i32)` |
| `e0fn` | func | 2242 | `(i32 i32 i32 i32) -> ()` |
| `MplT` | func | 2348 | `(i32 i32) -> ()` |
| `qQkj` | func | 1548 | `(i32 f64 f64) -> (i32)` |
| `nxQN` | func | 1239 | `(i32 i32) -> ()` |
| `j0tq` | func | 2241 | `(i32) -> (i32)` |
| `qEJ8` | func | 1803 | `(i32 i32) -> ()` |
| `UUbz` | func | 2551 | `(i32 f64) -> (i32)` |
| `LGV3` | func | 3450 | `(i32 i32) -> (i32 i32)` |
| `e7cR` | func | 2872 | `(i32 i32) -> (i32)` |
| `o1fI` | func | 2142 | `(i32 i32) -> ()` |
| `WOVL` | func | 2309 | `(i32 f64) -> (i32)` |
| `GVIR` | func | 2167 | `(i32) -> ()` |
| `z8ll` | func | 1712 | `(i32 i32) -> (i32)` |
| `Iu41` | func | 2725 | `(i32 i32 i32 i32) -> (i32)` |
| `uioZ` | func | 3661 | `() -> (i32)` |
| `NPAh` | func | 1572 | `(i32 i32) -> (i32)` |
| `uV8l` | func | 2954 | `(i32) -> ()` |
| `fQId` | func | 2854 | `(i32 i32 i32) -> (i32)` |
| `k1y6` | func | 2861 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `SVoi` | func | 2834 | `(i32) -> (f64)` |
| `z1JL` | func | 1623 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `f0xu` | func | 2977 | `(i32 i32) -> ()` |
| `Aggq` | func | 3512 | `(i32 i32) -> ()` |
| `ZrMz` | func | 746 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lHPv` | global | 2 | `` |
| `X4xI` | func | 1004 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `wQiW` | func | 2088 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `odFm` | func | 648 | `(i32 i32) -> (i32)` |
| `ymtI` | func | 3587 | `(i32) -> ()` |
| `tzEX` | func | 2860 | `(i32 i32) -> ()` |
| `eIo4` | func | 986 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pET7` | func | 2881 | `(i32) -> (i32)` |
| `h6oA` | func | 3633 | `(i32) -> ()` |
| `QEhT` | func | 940 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SFZm` | func | 774 | `(i32) -> (i32)` |
| `sj4c` | func | 3477 | `() -> (i32 i32)` |
| `tsGg` | func | 3585 | `(i32) -> ()` |
| `BbnO` | func | 987 | `(i32 i32) -> (i32)` |
| `eIwI` | func | 3476 | `() -> (i32 i32)` |
| `YeGr` | func | 2469 | `(i32 i32) -> (i32)` |
| `e5tS` | func | 3447 | `(i32 i32) -> (i32 i32)` |
| `kRRs` | func | 3576 | `(i32) -> ()` |
| `oHdN` | func | 2835 | `(i32) -> (i32)` |
| `UD2Y` | func | 1857 | `(i32 i32 i32 i32) -> (i32)` |
| `Rz2D` | func | 1668 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `y3hp` | func | 771 | `(f64) -> (f64)` |
| `cNoU` | func | 1029 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EW5m` | func | 2839 | `(i32) -> (i32)` |
| `YIk7` | func | 3460 | `(i32) -> (i32 i32)` |
| `yKx3` | func | 3383 | `() -> ()` |
| `Tf39` | func | 956 | `(i32 i32) -> (i32)` |
| `adBa` | func | 2852 | `(i32 i32) -> ()` |
| `vC0c` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `OHc2` | func | 2375 | `(i32 i32 f64) -> ()` |
| `tgPZ` | func | 1982 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mTO8` | func | 3445 | `(i32 i32) -> (i32 i32)` |
| `K1l5` | func | 2870 | `(i32) -> (i32)` |
| `yIfR` | func | 3458 | `(i32) -> (i32 i32)` |
| `Q6xO` | func | 3475 | `() -> (i32 i32)` |
| `zzIu` | func | 2672 | `(i32 i32) -> (i32)` |
| `j9R0` | func | 2161 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `xrKu` | func | 2856 | `(i32 i32) -> ()` |
| `i3mr` | func | 1725 | `(i32 i32 i32) -> (i32)` |
| `LU6m` | func | 834 | `(i32 i32 i32) -> (i32)` |
| `amyX` | func | 631 | `(i32 i32 i32) -> (i32)` |
| `RtP8` | func | 2154 | `(i32 i32) -> (i32)` |
| `T7Lt` | func | 2935 | `(i32) -> ()` |
| `XEz3` | func | 3437 | `(i32 i32 i32) -> (i32 i32)` |
| `zAN3` | func | 3568 | `(i32 i32 i32) -> ()` |
| `Qr3y` | func | 3251 | `(i32) -> (i32)` |
| `nuKc` | func | 2978 | `() -> (i32)` |
| `u3VY` | func | 3188 | `(i32) -> (i32)` |
| `bZb9` | func | 1715 | `(i32 f64) -> (f64)` |
| `r2Kj` | func | 1711 | `(i32 i32) -> (i32)` |
| `TPDe` | func | 1483 | `(i32 i32) -> (i32)` |
| `jNRg` | func | 2589 | `(i32 i32 i32 i32 i32) -> ()` |
| `EQWr` | func | 1429 | `(i32) -> (i32)` |
| `PukA` | func | 3416 | `(i32 i32) -> ()` |
| `gXCQ` | func | 2871 | `(i32 i32) -> (i32)` |
| `Cd49` | func | 3271 | `(i32) -> (f64)` |
| `YZoH` | func | 1575 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `uHMC` | func | 2726 | `(i32 i32) -> ()` |
| `nAyJ` | func | 2816 | `(i32 i32) -> ()` |
| `qfqV` | func | 2673 | `(i32 i32) -> (i32)` |
| `NnBG` | func | 3444 | `(i32 i32) -> (i32 i32)` |
| `h116` | func | 3446 | `(i32 i32) -> (i32 i32)` |
| `QWN5` | func | 1807 | `(i32 f64 f64 f64) -> (i32)` |
| `UYcC` | func | 3224 | `(i32) -> ()` |
| `I9y1` | func | 2733 | `(i32) -> (f64)` |
| `l1lt` | func | 2081 | `(i32 f64) -> (f64)` |
| `lIFB` | func | 2843 | `(i32) -> (i32)` |
| `hrrS` | func | 2842 | `(i32) -> (i32)` |
| `HWez` | func | 3461 | `(i32) -> (i32 i32)` |
| `LMcg` | func | 2674 | `(i32 i32) -> (i32)` |
| `hV9F` | func | 2526 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JeLZ` | func | 2838 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 826 · max 826
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3314296, `i32` = i32.const 3315116

## Functions

- 3,366 bodies · 4,708,441 code bytes · avg 1.4 KB
- instruction scan: 3,366 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 124 |
| <= 128 bytes | 282 |
| <= 256 bytes | 441 |
| <= 512 bytes | 793 |
| <= 1024 bytes | 683 |
| <= 2048 bytes | 476 |
| <= 4096 bytes | 206 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 199,715 | 90,378 | local.get×26611, i32.const×9972, i32.load×5690, local.set×4950, local.tee×4666 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,611 | 52,373 | local.get×14763, i32.const×6169, i32.add×3063, i32.load×2925, local.set×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,713 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 160 | 42,263 | 19,171 | local.get×5397, i32.const×2123, br_if×1044, local.set×1043, i32.load×942 |
| 25 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,386 | 7,580 | local.get×2591, i32.const×962, i64.store×816, i64.const×637, i32.store×517 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,265 | 11,213 | local.get×2704, i32.const×1748, local.set×746, end×609, block×467 |
| 59 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×699 |
| 225 | `(i32 i32) -> ()` | 10 | 39,640 | 19,159 | local.get×6794, i32.load×1878, i32.const×1413, end×1218, i32.add×1087 |
| 246 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 823 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1848 | `(i32 i32) -> (i32)` | 180 | 64,157 | 22,842 | local.get×7900, i32.const×2726, i64.store×2607, i64.load×1550, i64.const×1277 |
| 2303 | `(i32 i32) -> ()` | 112 | 41,734 | 18,495 | local.get×5391, i32.const×1766, local.set×960, local.tee×785, end×708 |
| 2788 | `(i32 i32) -> ()` | 405 | 145,357 | 65,131 | local.get×18688, i32.const×8115, local.set×3861, i32.load×3167, end×2828 |
| 3308 | `(i32 i32 i32 i32) -> ()` | 135 | 27,166 | 12,338 | local.get×3643, i32.const×1377, local.tee×618, br_if×591, local.set×584 |
| 3309 | `(i32 i32) -> ()` | 81 | 38,665 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3330 | `(i32 i32) -> ()` | 157 | 35,094 | 15,632 | local.get×4414, i32.const×2014, local.set×847, local.tee×741, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustb
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
terrain-single-lit-packed-tex-low-strict-terrainterrain-single-lit-packed-rest-inst-low-strict-terrainterrain-single-lit-packed-inst-low-strict-terrainterrain-single-test-packed-tex-low-strict-terrain
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 627,735 |
| `i32.const` | 264,620 |
| `local.tee` | 113,382 |
| `local.set` | 110,151 |
| `i32.load` | 107,660 |
| `i32.add` | 101,476 |
| `end` | 92,326 |
| `br_if` | 75,871 |
| `i32.store` | 53,844 |
| `block` | 43,397 |
| `i64.store` | 38,764 |
| `i64.const` | 37,692 |
| `if` | 35,308 |
| `call` | 34,789 |
| `i64.load` | 28,731 |
| `i32.sub` | 27,631 |
| `br` | 26,993 |
| `i32.eqz` | 23,312 |
| `i32.and` | 19,992 |
| `select` | 19,420 |
| `i32.load8_u` | 19,237 |
| `i32.ne` | 18,860 |
| `i32.shl` | 18,682 |
| `i32.eq` | 16,721 |
| `i32.store8` | 14,986 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,366/3,366 (degraded: 0)
