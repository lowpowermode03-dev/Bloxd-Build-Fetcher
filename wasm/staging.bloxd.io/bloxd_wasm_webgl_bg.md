# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `72s1ex.6adffc56` · analyzed 2026-12-23T05:01:45+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.8cf5c30dcec8ae9083db.wasm
> 6,835,000 bytes (6.5 MB) · sha256 `aa9b1155bcfef182…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `5c197a77cef3edd1.12043` → `1e4576d4909d6c7d.12043` (numeric version suffix unchanged — same module version, re-randomized prefix)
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
| name-section module id | `1e4576d4909d6c7d.12043` |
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
| 0 | `UabY.GEds` | memory | `[128..14648]` |
| 0 | `UabY.C5Fa` | func | `(i32) -> (f64)` |
| 1 | `UabY.WXgo` | func | `(i32) -> (i32)` |
| 2 | `UabY.GY09` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `UabY.uDat` | func | `(i32) -> (i32)` |
| 4 | `UabY.GbSu` | func | `(i32) -> ()` |
| 5 | `UabY.M0zl` | func | `(i32 i32) -> ()` |
| 6 | `UabY.myDI` | func | `(i32 i32) -> ()` |
| 7 | `UabY.xz6k` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `UabY.BlCw` | func | `(i32 i32) -> (i32)` |
| 9 | `UabY.FJDT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `UabY.rlt8` | func | `(i32 i32) -> (i32)` |
| 11 | `UabY.ruA9` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `UabY.kSTQ` | func | `(i32) -> (i32)` |
| 13 | `UabY.SGl5` | func | `(i32 i32) -> (i32)` |
| 14 | `UabY.NEwC` | func | `(i32 i32) -> (i32)` |
| 15 | `UabY.TrHi` | func | `(i32 i32) -> ()` |
| 16 | `UabY.ZKxe` | func | `(i32) -> (i32)` |
| 17 | `UabY.bqgZ` | func | `(i32) -> (i32)` |
| 18 | `UabY.rjtN` | func | `(i32) -> (i32)` |
| 19 | `UabY.wcVl` | func | `(i32) -> ()` |
| 20 | `UabY.QROL` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `UabY.hHA6` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `UabY.C1SR` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `UabY.tACN` | func | `(i32) -> ()` |
| 24 | `UabY.mGL4` | func | `(i32 i32) -> ()` |
| 25 | `UabY.DAKb` | func | `(i32 i32) -> ()` |
| 26 | `UabY.LVWh` | func | `(i32 i32) -> (i32)` |
| 27 | `UabY.hChu` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `UabY.pSkt` | func | `(i32) -> (i32)` |
| 29 | `UabY.IXMJ` | func | `(i32 i32) -> ()` |
| 30 | `UabY.qPNN` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `UabY.En61` | func | `(i32) -> (i32)` |
| 32 | `UabY.Bx0N` | func | `(i32) -> (i32)` |
| 33 | `UabY.JSzD` | func | `(i32) -> (i32)` |
| 34 | `UabY.su7T` | func | `() -> (f64)` |
| 35 | `UabY.PrIb` | func | `(i32 i32) -> (i32)` |
| 36 | `UabY.SZKG` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `UabY.KDeG` | func | `(i32) -> (i32)` |
| 38 | `UabY.VNnL` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `UabY.H3Yj` | func | `(i32) -> (i32)` |
| 40 | `UabY.gCAv` | func | `(i32 i32) -> ()` |
| 41 | `UabY.vKVQ` | func | `(i32 i32) -> (i32)` |
| 42 | `UabY.rqdL` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `UabY.jw7h` | func | `(i32) -> (i32)` |
| 44 | `UabY.syxp` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `UabY.AAHj` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `UabY.H6jb` | func | `() -> (i32)` |
| 47 | `UabY.VmTp` | func | `(i32) -> ()` |
| 48 | `UabY.V3ox` | func | `(i32) -> (i32)` |
| 49 | `UabY.jcD0` | func | `(i32 i32 i32) -> ()` |
| 50 | `UabY.Lyca` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `UabY.iab5` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `UabY.QNIk` | func | `(i32 i32) -> ()` |
| 53 | `UabY.TePD` | func | `(i32 i32) -> ()` |
| 54 | `UabY.CIKA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `UabY.JiQT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `UabY.oS6x` | func | `(i32 f32 f32) -> ()` |
| 57 | `UabY.cakH` | func | `(i32 f32 f32) -> ()` |
| 58 | `UabY.L5fC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `UabY.BotO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `UabY.WSel` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `UabY.MKoZ` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `UabY.H79s` | func | `(i32 i32 i32) -> ()` |
| 63 | `UabY.QDQW` | func | `(i32 i32 i32) -> ()` |
| 64 | `UabY.a874` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `UabY.qcRb` | func | `(i32 i32 i32) -> ()` |
| 66 | `UabY.ggZw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `UabY.DC5W` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `UabY.KydG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `UabY.kQZs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `UabY.cwPh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `UabY.YCBY` | func | `(i32) -> (i32)` |
| 72 | `UabY.cLMN` | func | `(i32) -> ()` |
| 73 | `UabY.HgbO` | func | `(i32) -> ()` |
| 74 | `UabY.rBBL` | func | `(i32) -> ()` |
| 75 | `UabY.wW2o` | func | `(i32 i32) -> (i32)` |
| 76 | `UabY.Xb12` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `UabY.izyI` | func | `(i32 i32 i32) -> ()` |
| 78 | `UabY.u2SG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `UabY.eLUn` | func | `() -> (f64)` |
| 80 | `UabY.bHKc` | func | `() -> (f64)` |
| 81 | `UabY.SkN0` | func | `(i32 i32) -> ()` |
| 82 | `UabY.ArWP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `UabY.Puo5` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `UabY.SyKD` | func | `(i32 i32 i32) -> ()` |
| 85 | `UabY.rDWE` | func | `(i32 i32 i32) -> ()` |
| 86 | `UabY.lHVY` | func | `(i32 i32) -> ()` |
| 87 | `UabY.WIq4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `UabY.QrqZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `UabY.SGry` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `UabY.yTZZ` | func | `(i32 i32) -> ()` |
| 91 | `UabY.sLgs` | func | `(i32 i32) -> ()` |
| 92 | `UabY.S9dl` | func | `(i32) -> (i32)` |
| 93 | `UabY.qoga` | func | `(i32 i32 i32) -> ()` |
| 94 | `UabY.LtX4` | func | `(i32 i32 i32) -> ()` |
| 95 | `UabY.SWtj` | func | `(i32) -> (i32)` |
| 96 | `UabY.LCUD` | func | `(i32) -> (i32)` |
| 97 | `UabY.Bxz1` | func | `(i32 i32) -> ()` |
| 98 | `UabY.tZ8S` | func | `(i32 i32) -> ()` |
| 99 | `UabY.mZqD` | func | `(i32 i32) -> ()` |
| 100 | `UabY.bzZ6` | func | `(i32 i32) -> ()` |
| 101 | `UabY.ANgQ` | func | `(i32 i32 i32) -> ()` |
| 102 | `UabY.sC7V` | func | `(i32 i32 i32) -> ()` |
| 103 | `UabY.Lsvq` | func | `(i32 i32 f32) -> ()` |
| 104 | `UabY.RQHl` | func | `(i32 i32 f32) -> ()` |
| 105 | `UabY.MrSG` | func | `(i32 i32 i32) -> ()` |
| 106 | `UabY.XPol` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `UabY.DDyX` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `UabY.YstV` | func | `(i32 i32) -> ()` |
| 109 | `UabY.ZN2i` | func | `(i32 i32) -> ()` |
| 110 | `UabY.C2Jh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `UabY.JLMp` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `UabY.D6bc` | func | `(i32 i32 i32) -> ()` |
| 113 | `UabY.SNKJ` | func | `(i32 i32 i32) -> ()` |
| 114 | `UabY.vS5Z` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `UabY.wjYG` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `UabY.r8rc` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `UabY.vdVd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `UabY.vCGB` | func | `(i32 i32) -> ()` |
| 119 | `UabY.qC6E` | func | `(i32 i32) -> ()` |
| 120 | `UabY.NJa6` | func | `(i32 i32) -> (i32)` |
| 121 | `UabY.TkpQ` | func | `(i32 i32) -> (i32)` |
| 122 | `UabY.RbHi` | func | `(i32) -> (i32)` |
| 123 | `UabY.cjQK` | func | `(i32) -> (i32)` |
| 124 | `UabY.BxUc` | func | `(i32 i32) -> ()` |
| 125 | `UabY.Uuez` | func | `(i32 i32) -> ()` |
| 126 | `UabY.oQbm` | func | `(i32) -> (i32)` |
| 127 | `UabY.NEpt` | func | `(i32) -> (i32)` |
| 128 | `UabY.a4HC` | func | `(i32) -> (i32)` |
| 129 | `UabY.RdlG` | func | `(i32 i32) -> ()` |
| 130 | `UabY.RsqZ` | func | `(i32 i32) -> ()` |
| 131 | `UabY.kyag` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `UabY.AMLt` | func | `(i32 i32 i32) -> ()` |
| 133 | `UabY.qHw8` | func | `(i32 i32 i32) -> ()` |
| 134 | `UabY.uaDh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `UabY.VURL` | func | `(i32 i32) -> ()` |
| 136 | `UabY.wbyD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `UabY.oIkF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `UabY.uijd` | func | `(i32) -> ()` |
| 139 | `UabY.ZDFL` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `UabY.E9Be` | func | `(i32 i32 i32) -> ()` |
| 141 | `UabY.OAWy` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `UabY.HTuo` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `UabY.YHAR` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `UabY.MLRT` | func | `(i32 i32) -> ()` |
| 145 | `UabY.ubdF` | func | `(i32) -> (i32)` |
| 146 | `UabY.A4c0` | func | `(i32 i32) -> ()` |
| 147 | `UabY.Za3I` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `UabY.mC4u` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `UabY.CGy4` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `UabY.MW6n` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `UabY.sM5x` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `UabY.nusi` | func | `(i32 i32) -> ()` |
| 153 | `UabY.sEl7` | func | `(i32 i32) -> ()` |
| 154 | `UabY.Vuze` | func | `(i32 i32) -> ()` |
| 155 | `UabY.nQhD` | func | `(i32 i32) -> ()` |
| 156 | `UabY.bPPF` | func | `(i32) -> (i32)` |
| 157 | `UabY.tzpI` | func | `(i32) -> (i32)` |
| 158 | `UabY.Gs06` | func | `(i32) -> (i32)` |
| 159 | `UabY.DA4W` | func | `(i32) -> (i32)` |
| 160 | `UabY.C2f2` | func | `(i32) -> (i32)` |
| 161 | `UabY.mDui` | func | `(i32) -> (i32)` |
| 162 | `UabY.d1tO` | func | `() -> (i32)` |
| 163 | `UabY.vbxF` | func | `() -> (i32)` |
| 164 | `UabY.tIzg` | func | `() -> (i32)` |
| 165 | `UabY.xv8u` | func | `() -> (i32)` |
| 166 | `UabY.IaRG` | func | `(i32 i32) -> (i32)` |
| 167 | `UabY.wbyh` | func | `(i32) -> ()` |
| 168 | `UabY.CLL0` | func | `(i32 i32) -> (i32)` |
| 169 | `UabY.ZAiA` | func | `(i32) -> (i32)` |
| 170 | `UabY.GxCB` | func | `(i32) -> (i32)` |
| 171 | `UabY.DdQY` | func | `(i32 i32) -> ()` |
| 172 | `UabY.gfWc` | func | `(i32) -> (i32)` |
| 173 | `UabY.OW7M` | func | `(i32 i32) -> ()` |
| 174 | `UabY.UrLm` | func | `(i32) -> (i32)` |
| 175 | `UabY.f6JY` | func | `(i32) -> (i32)` |
| 176 | `UabY.wTPx` | func | `(i32) -> ()` |
| 177 | `UabY.kjPh` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `UabY.CatK` | func | `(i32) -> (i32)` |
| 179 | `UabY.the8` | func | `(i32) -> (i32)` |
| 180 | `UabY.VdMJ` | func | `(i32 i32) -> (i32)` |
| 181 | `UabY.bm8b` | func | `(i32) -> ()` |
| 182 | `UabY.W85l` | func | `(i32) -> (i32)` |
| 183 | `UabY.XYKj` | func | `(i32 i32) -> (i32)` |
| 184 | `UabY.hZEi` | func | `() -> (i32)` |
| 185 | `UabY.yJUM` | func | `(i32 i32) -> (i32)` |
| 186 | `UabY.olKD` | func | `(i32 i32) -> ()` |
| 187 | `UabY.YvWa` | func | `(i32 i32) -> ()` |
| 188 | `UabY.gscn` | func | `(i32 i32) -> ()` |
| 189 | `UabY.FK5q` | func | `(i32 i32) -> ()` |
| 190 | `UabY.GwA1` | func | `(i32 i32 i32) -> ()` |
| 191 | `UabY.lwqg` | func | `(i32 i32 i32) -> ()` |
| 192 | `UabY.rBJ9` | func | `(i32 i32) -> ()` |
| 193 | `UabY.Igig` | func | `(i32 i32) -> ()` |
| 194 | `UabY.OeJq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `UabY.STPf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `UabY.mkif` | func | `(i32 i32) -> ()` |
| 197 | `UabY.G6W4` | func | `(i32 i32) -> ()` |
| 198 | `UabY.aCnB` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `UabY.Pg2K` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `UabY.QQp2` | func | `(i32 f32) -> ()` |
| 201 | `UabY.Yvez` | func | `(i32 f32) -> ()` |
| 202 | `UabY.iXZM` | func | `(i32 i32) -> ()` |
| 203 | `UabY.AUU7` | func | `(i32 i32) -> ()` |
| 204 | `UabY.UxW0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `UabY.f488` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `UabY.tTau` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `UabY.XBZY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `UabY.TOP0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `UabY.freY` | func | `(i32) -> (i32)` |
| 210 | `UabY.omZc` | func | `(i32) -> (i32)` |
| 211 | `UabY.U2sP` | func | `(i32 i32 i32) -> ()` |
| 212 | `UabY.k5yb` | func | `(i32 i32 i32) -> ()` |
| 213 | `UabY.xuHx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `UabY.gNEq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `UabY.GfTZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `UabY.AMwk` | func | `(i32) -> (i32)` |
| 217 | `UabY.WjEH` | func | `(i32) -> (i32)` |
| 218 | `UabY.aO2A` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `UabY.sM5e` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `UabY.E4JH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `UabY.s0Tv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `UabY.CkFB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `UabY.Mkm2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `UabY.Qe7U` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 225 | `UabY.KdNZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 226 | `UabY.asfj` | func | `(i32 i32 i32) -> ()` |
| 227 | `UabY.Hi6j` | func | `(i32 i32 i32) -> ()` |
| 228 | `UabY.aeQP` | func | `(i32 i32) -> ()` |
| 229 | `UabY.Fiti` | func | `(i32 i32) -> ()` |
| 230 | `UabY.fNgk` | func | `(i32 i32) -> ()` |
| 231 | `UabY.F0cn` | func | `(i32 i32) -> ()` |
| 232 | `UabY.Eu4j` | func | `(i32 i32) -> ()` |
| 233 | `UabY.ItW6` | func | `(i32 i32) -> ()` |
| 234 | `UabY.syoq` | func | `(i32 f32 f32) -> ()` |
| 235 | `UabY.opfc` | func | `(i32 f32 f32) -> ()` |
| 236 | `UabY.bX63` | func | `(i32 i32 i32 f32) -> ()` |
| 237 | `UabY.Ts75` | func | `(i32 i32 i32 f32) -> ()` |
| 238 | `UabY.Z0ri` | func | `(i32 i32 i32) -> ()` |
| 239 | `UabY.IUEG` | func | `(i32 i32) -> ()` |
| 240 | `UabY.wdiN` | func | `(i32 i32) -> ()` |
| 241 | `UabY.CNpi` | func | `(i32 i32 i32) -> ()` |
| 242 | `UabY.IfEw` | func | `(i32 i32 i32) -> ()` |
| 243 | `UabY.pYTJ` | func | `(i32 i32 i32) -> ()` |
| 244 | `UabY.bp8k` | func | `(i32 i32 i32) -> ()` |
| 245 | `UabY.FwKm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `UabY.SCb6` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `UabY.iRCR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `UabY.RFXz` | func | `(i32 i32 i32) -> ()` |
| 249 | `UabY.Wvu1` | func | `(i32 i32 i32) -> ()` |
| 250 | `UabY.jDIJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `UabY.RiJT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `UabY.YoMl` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `UabY.Dxoe` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `UabY.H5YE` | func | `(i32) -> (i32)` |
| 255 | `UabY.kcwI` | func | `(i32) -> (i32)` |
| 256 | `UabY.nkMM` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `UabY.HRAz` | func | `(i32 i32) -> ()` |
| 258 | `UabY.q5Zf` | func | `(i32 i32) -> ()` |
| 259 | `UabY.MGV1` | func | `(i32 i32) -> (i32)` |
| 260 | `UabY.u8B2` | func | `(i32 i32) -> (i32)` |
| 261 | `UabY.oY4M` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `UabY.yMEu` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `UabY.IjnY` | func | `(i32 i32) -> ()` |
| 264 | `UabY.cO0G` | func | `(i32 i32) -> ()` |
| 265 | `UabY.yZOw` | func | `(i32) -> (i32)` |
| 266 | `UabY.nHLb` | func | `(i32 i32 i32 i32) -> ()` |
| 267 | `UabY.Ep2q` | func | `(i32 i32 i32 f32) -> ()` |
| 268 | `UabY.sPn3` | func | `(i32) -> ()` |
| 269 | `UabY.oaKT` | func | `(i32 i32) -> ()` |
| 270 | `UabY.KOMX` | func | `(i32 i32) -> ()` |
| 271 | `UabY.QD4m` | func | `(i32 i32) -> ()` |
| 272 | `UabY.ad5u` | func | `(i32 i32) -> ()` |
| 273 | `UabY.ZToj` | func | `(i32 i32) -> ()` |
| 274 | `UabY.gYGC` | func | `(i32 i32) -> ()` |
| 275 | `UabY.Eb64` | func | `(i32 i32) -> ()` |
| 276 | `UabY.Ozmv` | func | `(i32 i32) -> ()` |
| 277 | `UabY.MAex` | func | `(i32) -> (i32)` |
| 278 | `UabY.aQP8` | func | `(i32) -> (i32)` |
| 279 | `UabY.Ajqg` | func | `(i32) -> (i32)` |
| 280 | `UabY.yCB3` | func | `(i32) -> (i32)` |
| 281 | `UabY.gYVm` | func | `(i32 i32 i32 i32) -> ()` |
| 282 | `UabY.v13K` | func | `(i32) -> ()` |
| 283 | `UabY.HTBM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `UabY.NatN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `UabY.Acce` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `UabY.TYF6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `UabY.ABoE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `UabY.TTnR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `UabY.tP4h` | func | `(i32) -> (i32)` |
| 290 | `UabY.f64I` | func | `(i32) -> (i32)` |
| 291 | `UabY.Vzqg` | func | `(i32 i32) -> ()` |
| 292 | `UabY.KdeA` | func | `(i32) -> ()` |
| 293 | `UabY.HOg1` | func | `(i32 i32) -> ()` |
| 294 | `UabY.Eczx` | func | `(i32) -> (i32)` |
| 295 | `UabY.Sgzk` | func | `(i32 i32) -> (i32)` |
| 296 | `UabY.GGZc` | func | `(i32 i32) -> (i32)` |
| 297 | `UabY.lpDH` | func | `(i32 i32) -> (i32)` |
| 298 | `UabY.GqSl` | func | `(f64) -> (i32)` |
| 299 | `UabY.PBJj` | func | `(i32 i32) -> (i32)` |
| 300 | `UabY.Lmor` | func | `(i32 i32) -> (i32)` |
| 301 | `UabY.FaJl` | func | `(i32 i32) -> (i32)` |
| 302 | `UabY.mz0J` | func | `(i32 i32) -> (i32)` |
| 303 | `UabY.bc6M` | func | `(i32 i32) -> (i32)` |
| 304 | `UabY.PZwH` | func | `(i32 i32) -> (i32)` |
| 305 | `UabY.yhok` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `vn96` | func | 834 | `(i32 i32 i32) -> (i32)` |
| `sHon` | func | 735 | `(i32 i32) -> (i32)` |
| `fJhj` | global | 1 | `` |
| `wJCZ` | func | 3475 | `() -> (i32 i32)` |
| `KTp2` | func | 2671 | `(i32 i32) -> (i32)` |
| `ddEc` | func | 2733 | `(i32) -> (f64)` |
| `MPUn` | func | 3474 | `() -> (i32 i32)` |
| `hiDs` | func | 3418 | `(i32) -> (i32)` |
| `rENe` | func | 2837 | `(i32) -> (i32)` |
| `pNSr` | func | 2242 | `(i32 i32 i32 i32) -> ()` |
| `OBRj` | func | 3587 | `(i32) -> ()` |
| `kqZr` | func | 2859 | `(i32) -> (i32)` |
| `lIps` | func | 3461 | `(i32) -> (i32 i32)` |
| `ysSm` | func | 3568 | `(i32 i32 i32) -> ()` |
| `WvPy` | func | 2551 | `(i32 f64) -> (i32)` |
| `die7` | func | 2326 | `(i32 f64 f64 f64) -> (i32)` |
| `lyKW` | func | 2348 | `(i32 i32) -> ()` |
| `v3qG` | func | 2871 | `(i32 i32) -> (i32)` |
| `Faac` | func | 2882 | `(i32) -> (i32)` |
| `atMh` | func | 2672 | `(i32 i32) -> (i32)` |
| `XVbQ` | func | 1840 | `(i32) -> ()` |
| `rHR9` | func | 2725 | `(i32 i32 i32 i32) -> (i32)` |
| `Ifx8` | func | 2977 | `(i32 i32) -> ()` |
| `h0NI` | func | 2711 | `(i32 i32) -> (i32)` |
| `FqF0` | func | 3224 | `(i32) -> ()` |
| `WhlR` | func | 2081 | `(i32 f64) -> (f64)` |
| `ldql` | func | 3647 | `() -> (i32)` |
| `p8K7` | func | 2576 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TiYJ` | func | 3576 | `(i32) -> ()` |
| `HHFW` | func | 1791 | `(i32 i32) -> (i32)` |
| `sLyF` | func | 2469 | `(i32 i32) -> (i32)` |
| `l9OW` | func | 782 | `(i32 i32) -> (i32)` |
| `jrXy` | func | 3383 | `() -> ()` |
| `PITr` | func | 987 | `(i32 i32) -> (i32)` |
| `KOdB` | func | 1578 | `(i32) -> (i32)` |
| `LVx1` | func | 2080 | `() -> (i32)` |
| `jR8Y` | func | 1548 | `(i32 f64 f64) -> (i32)` |
| `K2YV` | func | 3447 | `(i32 i32) -> (i32 i32)` |
| `uXUq` | func | 1700 | `(i32 i32) -> (i32)` |
| `gwHX` | func | 648 | `(i32 i32) -> (i32)` |
| `q3FA` | func | 2088 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Rd85` | func | 940 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `p2FG` | func | 3511 | `(i32 i32 i32) -> ()` |
| `Ottx` | func | 1352 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `riuM` | func | 2309 | `(i32 f64) -> (i32)` |
| `Bz71` | func | 1934 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `PeJf` | func | 1623 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `M0TV` | func | 2135 | `(i32 i32 f64 f64 f64) -> ()` |
| `Cbnl` | func | 2375 | `(i32 i32 f64) -> ()` |
| `YEXQ` | func | 2068 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `byN9` | func | 3538 | `() -> (i32)` |
| `wUmT` | func | 3462 | `(i32) -> (i32 i32)` |
| `cyXA` | func | 3403 | `(i32 i32) -> (i32)` |
| `Zoi0` | func | 1858 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VVMP` | func | 2167 | `(i32) -> ()` |
| `d03h` | func | 774 | `(i32) -> (i32)` |
| `IJ0y` | func | 2842 | `(i32) -> (i32)` |
| `Qnrx` | func | 1483 | `(i32 i32) -> (i32)` |
| `juqJ` | func | 470 | `(i32 f64 i32) -> (i32)` |
| `jjKD` | func | 3064 | `(i32 i32 i32) -> (i32)` |
| `IWpI` | func | 3512 | `(i32 i32) -> ()` |
| `aOyl` | func | 3188 | `(i32) -> (i32)` |
| `hdeE` | func | 2839 | `(i32) -> (i32)` |
| `XQ02` | func | 2241 | `(i32) -> (i32)` |
| `APOQ` | func | 2107 | `(i32 i32 i32 i32) -> (i32)` |
| `eimq` | func | 1454 | `(i32 i32) -> (i32)` |
| `QJHX` | func | 986 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YR8X` | func | 2857 | `(i32 i32) -> ()` |
| `P4x7` | func | 3460 | `(i32) -> (i32 i32)` |
| `WxxR` | func | 1715 | `(i32 f64) -> (f64)` |
| `llug` | func | 2666 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `eViL` | func | 2593 | `(i32 i32) -> ()` |
| `ittv` | func | 3213 | `(i32) -> (i32)` |
| `su5p` | func | 2870 | `(i32) -> (i32)` |
| `eyLD` | func | 1437 | `(i32) -> (i32)` |
| `uNCg` | func | 2860 | `(i32 i32) -> ()` |
| `uh4m` | func | 2005 | `(i32 i32) -> (i32)` |
| `oziw` | func | 2829 | `() -> (i32)` |
| `afKZ` | func | 2854 | `(i32 i32 i32) -> (i32)` |
| `m4Fs` | func | 2458 | `(i32 f64) -> (i32)` |
| `t9U3` | func | 1714 | `(i32 i32 i32 i32) -> ()` |
| `p4Gv` | func | 2726 | `(i32 i32) -> ()` |
| `nUSo` | func | 3450 | `(i32 i32) -> (i32 i32)` |
| `yN0g` | func | 1575 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `eXE7` | func | 2835 | `(i32) -> (i32)` |
| `EXPG` | func | 2220 | `(i32) -> (i32)` |
| `p77T` | func | 2757 | `(i32) -> (i32)` |
| `olw3` | func | 3181 | `(i32) -> (i32)` |
| `CSCM` | func | 1838 | `(i32 i32 i32 i32 i32) -> ()` |
| `dBnP` | func | 812 | `(i32 i32 i32 i32) -> (i32)` |
| `tRsT` | func | 2861 | `(i32) -> (i32)` |
| `UhlS` | func | 3425 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `CaRq` | func | 1353 | `(i32 i32 i32 i32) -> (i32)` |
| `tVJ0` | func | 3662 | `() -> (i32)` |
| `eYlX` | func | 2935 | `(i32) -> ()` |
| `V8GG` | func | 3458 | `(i32) -> (i32 i32)` |
| `ekSh` | func | 3445 | `(i32 i32) -> (i32 i32)` |
| `Bbd4` | func | 1807 | `(i32 f64 f64 f64) -> (i32)` |
| `XWi7` | func | 1029 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `d8kg` | func | 3409 | `(i32 i32 i32 i32) -> (i32)` |
| `RqUn` | func | 1982 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NpEx` | func | 2843 | `(i32) -> (i32)` |
| `DOus` | func | 2840 | `(i32) -> (i32)` |
| `rZrd` | func | 1388 | `(i32 i32 i32) -> ()` |
| `ueAW` | func | 746 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qzGI` | func | 2674 | `(i32 i32) -> (i32)` |
| `hBlj` | func | 3461 | `(i32) -> (i32 i32)` |
| `ln0u` | func | 2526 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Xzlp` | func | 2817 | `(i32) -> (i32)` |
| `kLo2` | func | 3444 | `(i32 i32) -> (i32 i32)` |
| `hV3W` | func | 2834 | `(i32) -> (f64)` |
| `Jfbf` | func | 2621 | `(i32 i32) -> ()` |
| `geNf` | func | 1572 | `(i32 i32) -> (i32)` |
| `LJmQ` | func | 3477 | `() -> (i32 i32)` |
| `rWge` | func | 771 | `(f64) -> (f64)` |
| `U7Qx` | func | 3449 | `(i32 i32) -> (i32 i32)` |
| `skfu` | func | 2349 | `(i32 i32) -> (i32)` |
| `MC9N` | func | 3271 | `(i32) -> (f64)` |
| `p9bs` | func | 3501 | `(i32 i32 i32 i32) -> ()` |
| `KlGj` | func | 2858 | `(i32) -> (i32)` |
| `tLnR` | func | 3251 | `(i32) -> (i32)` |
| `NbRd` | func | 1239 | `(i32 i32) -> ()` |
| `XlSF` | func | 2283 | `(i32 i32) -> ()` |
| `PTiU` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `UegL` | func | 1680 | `(i32 i32) -> (i32)` |
| `tU2n` | func | 2673 | `(i32 i32) -> (i32)` |
| `wODa` | func | 3661 | `() -> (i32)` |
| `ORGm` | func | 2154 | `(i32 i32) -> (i32)` |
| `JDWC` | func | 2816 | `(i32 i32) -> ()` |
| `liJr` | func | 2853 | `(i32) -> ()` |
| `KRWA` | func | 2883 | `(i32 i32) -> ()` |
| `PVrp` | func | 2881 | `(i32) -> (i32)` |
| `H6ZE` | func | 3202 | `(i32) -> (i32)` |
| `nswg` | func | 3459 | `(i32) -> (i32 i32)` |
| `sl4F` | func | 2880 | `(i32) -> (i32)` |
| `miMU` | func | 2502 | `(i32 i32) -> (i32)` |
| `jrL1` | func | 2838 | `(i32) -> (i32)` |
| `JSoB` | func | 3633 | `(i32) -> ()` |
| `PQFd` | func | 1857 | `(i32 i32 i32 i32) -> (i32)` |
| `Fbyv` | global | 2 | `` |
| `oEHd` | func | 2758 | `(i32 i32 f64) -> ()` |
| `yATR` | func | 3645 | `() -> (i32)` |
| `pnHm` | func | 1668 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KGXQ` | func | 1498 | `(i32 i32 i32) -> (i32)` |
| `HJKQ` | func | 2856 | `(i32 i32) -> ()` |
| `wyxn` | func | 3627 | `() -> (f64)` |
| `C4Al` | func | 1547 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Vmvi` | func | 1779 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pHMZ` | func | 1626 | `() -> (i32)` |
| `F1nJ` | func | 3585 | `(i32) -> ()` |
| `Sw4c` | func | 1238 | `(i32 i32) -> (i32)` |
| `OFuD` | func | 2872 | `(i32 i32) -> (i32)` |
| `Kf3u` | func | 3438 | `(i32 i32 i32) -> (i32 i32)` |
| `j7nP` | func | 631 | `(i32 i32 i32) -> (i32)` |
| `sMeD` | func | 3632 | `(i32) -> (i32)` |
| `ENZC` | func | 3577 | `() -> ()` |
| `D7FQ` | func | 1755 | `(i32 i32 i32 i32) -> (i32)` |
| `Gf8T` | func | 3448 | `(i32 i32) -> (i32 i32)` |
| `U0A8` | func | 3416 | `(i32 i32) -> ()` |
| `cufG` | func | 2852 | `(i32 i32) -> ()` |
| `bjXT` | func | 2780 | `(i32) -> (i32)` |
| `viKu` | func | 2589 | `(i32 i32 i32 i32 i32) -> ()` |
| `wlAg` | func | 1004 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `mAwB` | func | 1673 | `(i32 i32 i32 i32) -> (i32)` |
| `nNKt` | func | 1725 | `(i32 i32 i32) -> (i32)` |
| `jsR1` | func | 2432 | `(i32) -> (i32)` |
| `kEE8` | func | 1429 | `(i32) -> (i32)` |
| `HukZ` | func | 2161 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ZZ3F` | func | 3437 | `(i32 i32 i32) -> (i32 i32)` |
| `yPxw` | func | 2978 | `() -> (i32)` |
| `Tt0W` | func | 2920 | `(i32 i32) -> ()` |
| `gGlC` | func | 1553 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `zMLr` | func | 1711 | `(i32 i32) -> (i32)` |
| `MvCg` | func | 1803 | `(i32 i32) -> ()` |
| `e5c0` | func | 3476 | `() -> (i32 i32)` |
| `ne6Y` | func | 2954 | `(i32) -> ()` |
| `khp4` | func | 2142 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `cs6l` | func | 1989 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZJR6` | func | 2836 | `(i32) -> (i32)` |
| `wVoU` | func | 1712 | `(i32 i32) -> (i32)` |
| `BV9Z` | func | 2841 | `(i32) -> (i32)` |
| `oori` | func | 3446 | `(i32 i32) -> (i32 i32)` |
| `Rbhc` | func | 1449 | `(i32) -> ()` |
| `YWqd` | func | 1651 | `(i32 i32 i32 i32) -> ()` |
| `qvVJ` | func | 956 | `(i32 i32) -> (i32)` |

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
