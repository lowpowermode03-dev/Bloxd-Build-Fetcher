# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `bh5xp.f7492d1c` · analyzed 2026-12-26T06:01:44+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.6954fe7291c72401d7a8.wasm
> 6,408,984 bytes (6.1 MB) · sha256 `328bc911e6c7b61e…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,408,056 → 6,408,984 bytes (+928)
- data bytes 1,500,401 → 1,501,329
- name-section module id `1c300f58f0098ca7.13371` → `d0f23a0cce700882.13371` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/186 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,452 / 397 |
| Exports / imports | 186 / 398 |
| Code bytes (function bodies) | 4,852,648 (4.6 MB) |
| Total local variables | 36,813 |
| Instructions (scanable bodies) | 2,267,891 |
| Data segments / bytes | 4,358 / 1,501,329 |
| Element segments / entries | 1 / 919 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `d0f23a0cce700882.13371` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,669 | 192 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,518 | 3452 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,489 | 186 |
| 9 | element | 1,845 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,858,977 | 3452 |
| 11 | data | 1,536,600 | 4358 |
| 0 | custom:name | 30 | — |

## Types

192 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `vzHR.HIvI` | memory | `[128..14648]` |
| 0 | `vzHR.tqHf` | func | `(i32) -> (i32)` |
| 1 | `vzHR.TC1U` | func | `(i32) -> (f64)` |
| 2 | `vzHR.Dojl` | func | `(i32) -> (i32)` |
| 3 | `vzHR.jRSr` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `vzHR.Cwc4` | func | `(i32) -> (i32)` |
| 5 | `vzHR.ObFc` | func | `(i32) -> ()` |
| 6 | `vzHR.eGFf` | func | `(i32 i32) -> ()` |
| 7 | `vzHR.naGp` | func | `(i32 i32) -> ()` |
| 8 | `vzHR.NJX2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `vzHR.Xxqz` | func | `(i32 i32) -> (i32)` |
| 10 | `vzHR.XQym` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `vzHR.q6hT` | func | `(i32 i32) -> (i32)` |
| 12 | `vzHR.Ld0x` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `vzHR.dmmW` | func | `(i32) -> (i32)` |
| 14 | `vzHR.JWxL` | func | `(i32 i32) -> (i32)` |
| 15 | `vzHR.HKcD` | func | `(i32 i32) -> (i32)` |
| 16 | `vzHR.JWpj` | func | `(i32 i32) -> ()` |
| 17 | `vzHR.CUmN` | func | `(i32) -> (i32)` |
| 18 | `vzHR.Ap8r` | func | `(i32) -> (i32)` |
| 19 | `vzHR.WoUn` | func | `(i32) -> (i32)` |
| 20 | `vzHR.E021` | func | `(i32 i32) -> (i32)` |
| 21 | `vzHR.jOIs` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `vzHR.DP4I` | func | `(i32 i32 i32) -> ()` |
| 23 | `vzHR.B5kH` | func | `(i32 i32) -> (i32)` |
| 24 | `vzHR.G1Ut` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `vzHR.ThSg` | func | `(i32) -> (i32)` |
| 26 | `vzHR.WQe9` | func | `(i32) -> (i32)` |
| 27 | `vzHR.A0qw` | func | `(i32) -> (i32)` |
| 28 | `vzHR.jQyf` | func | `(i32) -> (i32)` |
| 29 | `vzHR.MiNv` | func | `(i32) -> (i32)` |
| 30 | `vzHR.KvMk` | func | `(i32) -> (i32)` |
| 31 | `vzHR.vMHf` | func | `() -> (i32)` |
| 32 | `vzHR.DEgk` | func | `(i32 i32 i32) -> ()` |
| 33 | `vzHR.AI6e` | func | `(i32 i32) -> (i32)` |
| 34 | `vzHR.TsDB` | func | `(i32) -> (i32)` |
| 35 | `vzHR.IS6Z` | func | `(i32) -> (i32)` |
| 36 | `vzHR.VBLk` | func | `(i32) -> ()` |
| 37 | `vzHR.e93v` | func | `(i32) -> (i32)` |
| 38 | `vzHR.lUtm` | func | `(i32) -> (i32)` |
| 39 | `vzHR.oC9Q` | func | `(i32) -> ()` |
| 40 | `vzHR.sn1T` | func | `(i32) -> ()` |
| 41 | `vzHR.j4Rz` | func | `(i32 i32) -> ()` |
| 42 | `vzHR.ap3S` | func | `(i32 i32 i32) -> (i32)` |
| 43 | `vzHR.jG2P` | func | `(i32) -> ()` |
| 44 | `vzHR.JLiq` | func | `(i32) -> ()` |
| 45 | `vzHR.Quw4` | func | `() -> (i32)` |
| 46 | `vzHR.M3ty` | func | `(i32 i32) -> (i32)` |
| 47 | `vzHR.Klpt` | func | `(i32 i32) -> (i32)` |
| 48 | `vzHR.eeQO` | func | `(i32) -> (i32)` |
| 49 | `vzHR.BiVf` | func | `(i32) -> (i32)` |
| 50 | `vzHR.fYj2` | func | `(i32) -> (i32)` |
| 51 | `vzHR.nHWm` | func | `(i32 i32) -> ()` |
| 52 | `vzHR.Va09` | func | `(i32) -> (i32)` |
| 53 | `vzHR.gBxo` | func | `(i32) -> ()` |
| 54 | `vzHR.CIce` | func | `(i32 i32) -> (i32)` |
| 55 | `vzHR.b9qI` | func | `(i32) -> (i32)` |
| 56 | `vzHR.Z6E1` | func | `(i32 i32 i32 i32) -> ()` |
| 57 | `vzHR.M6pd` | func | `(i32) -> (i32)` |
| 58 | `vzHR.SmMx` | func | `(i32 i32) -> ()` |
| 59 | `vzHR.kc4r` | func | `(i32 i32) -> (i32)` |
| 60 | `vzHR.GNvk` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `vzHR.aO4Z` | func | `(i32 i32 i32) -> (i32)` |
| 62 | `vzHR.S8Vd` | func | `(i32 i32 i32) -> ()` |
| 63 | `vzHR.pBOp` | func | `(i32 i32) -> ()` |
| 64 | `vzHR.HqL8` | func | `(i32) -> (i32)` |
| 65 | `vzHR.T6rr` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `vzHR.LecQ` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `vzHR.Rj73` | func | `(i32) -> ()` |
| 68 | `vzHR.qRES` | func | `(i32 i32 i32) -> ()` |
| 69 | `vzHR.HkOd` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `vzHR.OXrf` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `vzHR.iPid` | func | `(i32 i32 f64) -> ()` |
| 72 | `vzHR.rUPw` | func | `(i32) -> (i32)` |
| 73 | `vzHR.rkBi` | func | `(i32 i32) -> ()` |
| 74 | `vzHR.eiWp` | func | `(i32 i32 i32) -> ()` |
| 75 | `vzHR.YgA3` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `vzHR.jiyr` | func | `(i32 i32) -> ()` |
| 77 | `vzHR.I1d4` | func | `(i32 i32 i32) -> ()` |
| 78 | `vzHR.KdHJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `vzHR.XL6y` | func | `(i32) -> ()` |
| 80 | `vzHR.sqS1` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `vzHR.FNNa` | func | `(i32 i32 i32) -> ()` |
| 82 | `vzHR.kG73` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `vzHR.iqdc` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `vzHR.ViWD` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `vzHR.y2V2` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `vzHR.N5mS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `vzHR.Zo1n` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `vzHR.y7ZN` | func | `(i32 i32 i32) -> ()` |
| 89 | `vzHR.xKIB` | func | `(i32) -> ()` |
| 90 | `vzHR.UUmC` | func | `(i32) -> (i32)` |
| 91 | `vzHR.Ibbq` | func | `(i32 i32) -> (i32)` |
| 92 | `vzHR.Bl0v` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `vzHR.q3Ot` | func | `(i32 i32 i32) -> ()` |
| 94 | `vzHR.hxFR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `vzHR.JBZG` | func | `() -> (f64)` |
| 96 | `vzHR.PAjj` | func | `() -> (f64)` |
| 97 | `vzHR.O40n` | func | `(i32 i32) -> ()` |
| 98 | `vzHR.yH0g` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `vzHR.clJP` | func | `(i32) -> (i32)` |
| 100 | `vzHR.bGDT` | func | `(i32) -> (i32)` |
| 101 | `vzHR.M5ry` | func | `(i32) -> (i32)` |
| 102 | `vzHR.DiY1` | func | `() -> (i32)` |
| 103 | `vzHR.bcq2` | func | `() -> (i32)` |
| 104 | `vzHR.sAuq` | func | `() -> (i32)` |
| 105 | `vzHR.zf72` | func | `() -> (i32)` |
| 106 | `vzHR.nNhT` | func | `(i32 i32) -> (i32)` |
| 107 | `vzHR.YeIc` | func | `(i32) -> ()` |
| 108 | `vzHR.iO8o` | func | `(i32 i32) -> (i32)` |
| 109 | `vzHR.hwyL` | func | `(i32) -> (i32)` |
| 110 | `vzHR.CnW2` | func | `() -> (f64)` |
| 111 | `vzHR.a2YG` | func | `(i32 i32) -> (i32)` |
| 112 | `vzHR.R7u1` | func | `(i32) -> (i32)` |
| 113 | `vzHR.Mx15` | func | `(i32 i32) -> ()` |
| 114 | `vzHR.VuVH` | func | `(i32 i32) -> ()` |
| 115 | `vzHR.Pxnu` | func | `(i32 i32) -> ()` |
| 116 | `vzHR.immW` | func | `(i32 f32) -> ()` |
| 117 | `vzHR.mISz` | func | `(i32 f32) -> ()` |
| 118 | `vzHR.MVwY` | func | `(i32 i32) -> ()` |
| 119 | `vzHR.NMi0` | func | `(i32 i32) -> ()` |
| 120 | `vzHR.t8e2` | func | `(i32 i32) -> ()` |
| 121 | `vzHR.Remf` | func | `(i32 i32) -> ()` |
| 122 | `vzHR.bSgc` | func | `(i32 i32 i32) -> ()` |
| 123 | `vzHR.sfv0` | func | `(i32 i32) -> (i32)` |
| 124 | `vzHR.cS4W` | func | `(i32 i32) -> (i32)` |
| 125 | `vzHR.BD43` | func | `(i32 i32) -> ()` |
| 126 | `vzHR.iCAK` | func | `(i32 i32) -> ()` |
| 127 | `vzHR.K8LL` | func | `(i32 i32) -> ()` |
| 128 | `vzHR.oUMA` | func | `(i32 i32) -> ()` |
| 129 | `vzHR.H1Br` | func | `(i32 f64) -> ()` |
| 130 | `vzHR.gF5K` | func | `(i32 f64) -> ()` |
| 131 | `vzHR.tqjm` | func | `(i32 i32) -> ()` |
| 132 | `vzHR.Brrj` | func | `(i32 i32 i32) -> ()` |
| 133 | `vzHR.rJnP` | func | `(i32 i32) -> ()` |
| 134 | `vzHR.b675` | func | `(i32 i32) -> (i32)` |
| 135 | `vzHR.G70k` | func | `(i32 i32 i32) -> ()` |
| 136 | `vzHR.loUk` | func | `(i32 i32 i32) -> ()` |
| 137 | `vzHR.atlc` | func | `(i32 i32) -> (i32)` |
| 138 | `vzHR.fAAQ` | func | `(i32 i32) -> (i32)` |
| 139 | `vzHR.bwnm` | func | `(i32 i32 i32) -> ()` |
| 140 | `vzHR.hv6Y` | func | `(i32 i32 i32) -> ()` |
| 141 | `vzHR.msRA` | func | `(i32 i32) -> (i32)` |
| 142 | `vzHR.BG88` | func | `(i32) -> (i32)` |
| 143 | `vzHR.wY46` | func | `(i32) -> (i32)` |
| 144 | `vzHR.sc6i` | func | `(i32 i32) -> ()` |
| 145 | `vzHR.jU0f` | func | `(i32 i32) -> ()` |
| 146 | `vzHR.I8mS` | func | `(i32 i32) -> ()` |
| 147 | `vzHR.UPZa` | func | `(i32 i32) -> ()` |
| 148 | `vzHR.K9K2` | func | `(i32 i32) -> ()` |
| 149 | `vzHR.IJE9` | func | `(i32 i32) -> ()` |
| 150 | `vzHR.e6EA` | func | `(i32 i32) -> ()` |
| 151 | `vzHR.NwMe` | func | `(i32 f64) -> ()` |
| 152 | `vzHR.mIrM` | func | `(i32 i32) -> ()` |
| 153 | `vzHR.vlKK` | func | `(i32 i32) -> ()` |
| 154 | `vzHR.sdct` | func | `(i32 i32) -> ()` |
| 155 | `vzHR.qUay` | func | `(i32 i32) -> ()` |
| 156 | `vzHR.loXX` | func | `(i32 i32) -> ()` |
| 157 | `vzHR.Hzms` | func | `(i32 i32) -> ()` |
| 158 | `vzHR.D35e` | func | `(i32 i32) -> ()` |
| 159 | `vzHR.bmOm` | func | `(i32 i32) -> ()` |
| 160 | `vzHR.U6p5` | func | `(i32 i32) -> ()` |
| 161 | `vzHR.dkKY` | func | `(i32 i32 i32) -> ()` |
| 162 | `vzHR.YhMi` | func | `(i32 i32 i32) -> ()` |
| 163 | `vzHR.uxrX` | func | `(i32 i32) -> (i32)` |
| 164 | `vzHR.S7NE` | func | `(i32 i32) -> ()` |
| 165 | `vzHR.XQTq` | func | `(i32 i32) -> ()` |
| 166 | `vzHR.nTEn` | func | `(i32 f64) -> ()` |
| 167 | `vzHR.Ns1y` | func | `(i32 i32) -> ()` |
| 168 | `vzHR.WRaU` | func | `(i32 i32) -> ()` |
| 169 | `vzHR.H9RQ` | func | `(i32 i32) -> ()` |
| 170 | `vzHR.VWb1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `vzHR.fiY7` | func | `(i32 i32) -> ()` |
| 172 | `vzHR.hF2o` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `vzHR.g1rY` | func | `(i32 f64) -> ()` |
| 174 | `vzHR.Tie6` | func | `(i32 f64) -> ()` |
| 175 | `vzHR.W2jM` | func | `(i32 f64) -> ()` |
| 176 | `vzHR.OZjS` | func | `(i32 f64) -> ()` |
| 177 | `vzHR.ouAp` | func | `(i32 i32) -> ()` |
| 178 | `vzHR.XiDq` | func | `(i32 i32) -> ()` |
| 179 | `vzHR.EXWK` | func | `(i32 i32) -> ()` |
| 180 | `vzHR.K8Ut` | func | `(i32 i32) -> ()` |
| 181 | `vzHR.kN9k` | func | `(i32 i32) -> ()` |
| 182 | `vzHR.r94V` | func | `(i32 i32 i32) -> ()` |
| 183 | `vzHR.boJS` | func | `(i32 i32) -> ()` |
| 184 | `vzHR.TU7a` | func | `(i32 f32) -> ()` |
| 185 | `vzHR.Uzz6` | func | `(i32 i32) -> ()` |
| 186 | `vzHR.eBHw` | func | `(i32 i32) -> ()` |
| 187 | `vzHR.ZOv8` | func | `(i32 i32) -> ()` |
| 188 | `vzHR.z3FF` | func | `(i32 i32) -> ()` |
| 189 | `vzHR.jnHE` | func | `(i32 i32) -> ()` |
| 190 | `vzHR.GEPH` | func | `(i32 i32) -> ()` |
| 191 | `vzHR.MkFg` | func | `(i32 i32) -> ()` |
| 192 | `vzHR.iuvq` | func | `(i32 i32) -> ()` |
| 193 | `vzHR.bbBy` | func | `(i32 i32) -> ()` |
| 194 | `vzHR.xh3J` | func | `(i32 i32) -> ()` |
| 195 | `vzHR.pl2l` | func | `(i32 i32) -> ()` |
| 196 | `vzHR.X4Bm` | func | `(i32 i32) -> ()` |
| 197 | `vzHR.LsbK` | func | `(i32 i32) -> (i32)` |
| 198 | `vzHR.bXrH` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `vzHR.NSlp` | func | `(i32 i32) -> ()` |
| 200 | `vzHR.WUTN` | func | `(i32 i32 i32) -> ()` |
| 201 | `vzHR.a7me` | func | `(i32 i32) -> (i32)` |
| 202 | `vzHR.k3Ph` | func | `(i32) -> (i32)` |
| 203 | `vzHR.tRmF` | func | `(i32 i32) -> ()` |
| 204 | `vzHR.JOvX` | func | `(i32 i32) -> ()` |
| 205 | `vzHR.IeFo` | func | `(i32 i32) -> ()` |
| 206 | `vzHR.q8Q3` | func | `(i32 i32) -> ()` |
| 207 | `vzHR.TKec` | func | `(i32 i32) -> ()` |
| 208 | `vzHR.oAgA` | func | `(i32 i32) -> ()` |
| 209 | `vzHR.KLU8` | func | `(i32 i32) -> ()` |
| 210 | `vzHR.xiHt` | func | `(i32 i32) -> ()` |
| 211 | `vzHR.Jq5P` | func | `(i32) -> (i32)` |
| 212 | `vzHR.VP8q` | func | `(i32 i32 i32) -> ()` |
| 213 | `vzHR.Ta34` | func | `(i32 i32) -> ()` |
| 214 | `vzHR.Hy9l` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `vzHR.FR5c` | func | `(i32 i32) -> ()` |
| 216 | `vzHR.FmaN` | func | `(i32) -> ()` |
| 217 | `vzHR.ApDl` | func | `(i32 i32) -> ()` |
| 218 | `vzHR.kIFz` | func | `(i32) -> (i32)` |
| 219 | `vzHR.iCer` | func | `(i32 i32 i32) -> ()` |
| 220 | `vzHR.yBIE` | func | `(i32 i32) -> ()` |
| 221 | `vzHR.rEBg` | func | `(i32 i32) -> ()` |
| 222 | `vzHR.n4Fc` | func | `(i32 i32) -> ()` |
| 223 | `vzHR.MLE5` | func | `(i32 i32) -> ()` |
| 224 | `vzHR.ADGn` | func | `(i32 i32) -> (i32)` |
| 225 | `vzHR.u4mm` | func | `(i32 i32) -> ()` |
| 226 | `vzHR.tcui` | func | `(i32 i32) -> ()` |
| 227 | `vzHR.O3Vv` | func | `(i32 i32) -> ()` |
| 228 | `vzHR.LikY` | func | `(i32 i32) -> ()` |
| 229 | `vzHR.l4Kv` | func | `(i32 i32) -> ()` |
| 230 | `vzHR.Qv66` | func | `(i32 i32) -> ()` |
| 231 | `vzHR.ctzR` | func | `(i32 i32) -> ()` |
| 232 | `vzHR.tE6Z` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `vzHR.ZkSr` | func | `(i32) -> (i32)` |
| 234 | `vzHR.ANGh` | func | `(i32) -> ()` |
| 235 | `vzHR.GdzR` | func | `(i32 f64) -> ()` |
| 236 | `vzHR.HRmj` | func | `(i32 i32) -> ()` |
| 237 | `vzHR.LVxI` | func | `(i32 i32) -> ()` |
| 238 | `vzHR.CXWz` | func | `(i32 i32 i32) -> ()` |
| 239 | `vzHR.hCX8` | func | `(i32 i32) -> (i32)` |
| 240 | `vzHR.lHhe` | func | `(i32 i32) -> ()` |
| 241 | `vzHR.Wtht` | func | `(i32 i32) -> ()` |
| 242 | `vzHR.FSjR` | func | `(i32 i32) -> ()` |
| 243 | `vzHR.h824` | func | `(i32 i32 i32) -> ()` |
| 244 | `vzHR.FwAU` | func | `(i32 i32) -> ()` |
| 245 | `vzHR.Kj48` | func | `(i32 i32) -> ()` |
| 246 | `vzHR.TzUs` | func | `(i32 i32) -> ()` |
| 247 | `vzHR.ejY0` | func | `(i32 i32 i32) -> ()` |
| 248 | `vzHR.O5Yl` | func | `(i32 i32) -> ()` |
| 249 | `vzHR.DkOu` | func | `(i32 i32) -> ()` |
| 250 | `vzHR.D1XZ` | func | `(i32 i32 i32) -> ()` |
| 251 | `vzHR.c89c` | func | `(i32 i32) -> (i32)` |
| 252 | `vzHR.lPNU` | func | `(i32 i32) -> ()` |
| 253 | `vzHR.QhMK` | func | `(i32 i32 i32) -> ()` |
| 254 | `vzHR.c2No` | func | `(i32 i32) -> ()` |
| 255 | `vzHR.grR7` | func | `(i32 f64) -> ()` |
| 256 | `vzHR.WBgG` | func | `(i32 i32) -> ()` |
| 257 | `vzHR.N4Cj` | func | `(i32 f64) -> ()` |
| 258 | `vzHR.P1IZ` | func | `(i32 i32 i32) -> ()` |
| 259 | `vzHR.GFby` | func | `(i32 i32) -> ()` |
| 260 | `vzHR.zO0g` | func | `(i32 i32 i32) -> ()` |
| 261 | `vzHR.jMRe` | func | `(i32 i32) -> ()` |
| 262 | `vzHR.SFRj` | func | `(i32 i32) -> ()` |
| 263 | `vzHR.egLh` | func | `(i32 i32) -> ()` |
| 264 | `vzHR.lXQ7` | func | `(i32 i32 i32) -> ()` |
| 265 | `vzHR.v1OJ` | func | `(i32 i32) -> ()` |
| 266 | `vzHR.z9B4` | func | `(i32 i32) -> ()` |
| 267 | `vzHR.ko5V` | func | `(i32 i32) -> ()` |
| 268 | `vzHR.jaXe` | func | `(i32 i32) -> ()` |
| 269 | `vzHR.R9D4` | func | `(i32 f32) -> ()` |
| 270 | `vzHR.Nmij` | func | `(i32 f32) -> ()` |
| 271 | `vzHR.xNoq` | func | `(i32 i32) -> ()` |
| 272 | `vzHR.BxRO` | func | `(i32 i32) -> ()` |
| 273 | `vzHR.od9y` | func | `(i32 i32) -> ()` |
| 274 | `vzHR.r3pu` | func | `(i32 i32) -> ()` |
| 275 | `vzHR.SQnx` | func | `(i32 i32) -> ()` |
| 276 | `vzHR.TTCD` | func | `(i32 i32) -> ()` |
| 277 | `vzHR.iP4N` | func | `(i32 i32) -> ()` |
| 278 | `vzHR.KRYs` | func | `(i32 i32) -> ()` |
| 279 | `vzHR.WQCm` | func | `(i32 i32) -> ()` |
| 280 | `vzHR.iLfI` | func | `(i32 i32) -> ()` |
| 281 | `vzHR.scav` | func | `(i32 i32) -> ()` |
| 282 | `vzHR.MaW3` | func | `(i32 i32) -> ()` |
| 283 | `vzHR.cDnb` | func | `(i32 i32) -> ()` |
| 284 | `vzHR.nOYo` | func | `(i32 i32) -> ()` |
| 285 | `vzHR.PG5T` | func | `(i32 i32) -> ()` |
| 286 | `vzHR.zdic` | func | `(i32 i32) -> ()` |
| 287 | `vzHR.fGZA` | func | `(i32 i32) -> ()` |
| 288 | `vzHR.DOHJ` | func | `(i32 i32) -> ()` |
| 289 | `vzHR.uiK2` | func | `(i32 i32 i32) -> ()` |
| 290 | `vzHR.BIOt` | func | `(i32 i32 i32) -> ()` |
| 291 | `vzHR.sfEh` | func | `(i32 i32) -> ()` |
| 292 | `vzHR.pIC4` | func | `(i32 i32) -> ()` |
| 293 | `vzHR.JDwe` | func | `(i32 i32) -> ()` |
| 294 | `vzHR.bklJ` | func | `(i32 i32) -> ()` |
| 295 | `vzHR.zSIw` | func | `(i32 i32) -> ()` |
| 296 | `vzHR.axXR` | func | `(i32 i32) -> ()` |
| 297 | `vzHR.j5FZ` | func | `(i32 i32) -> ()` |
| 298 | `vzHR.a9Ed` | func | `(i32 i32) -> ()` |
| 299 | `vzHR.JiT5` | func | `(i32 i32) -> ()` |
| 300 | `vzHR.TxaL` | func | `(i32 i32) -> ()` |
| 301 | `vzHR.Hicz` | func | `(i32 i32) -> ()` |
| 302 | `vzHR.qs9j` | func | `(i32 i32) -> (i32)` |
| 303 | `vzHR.vIzc` | func | `(i32 i32) -> ()` |
| 304 | `vzHR.FpvJ` | func | `(i32 i32 i32) -> ()` |
| 305 | `vzHR.EGJY` | func | `(i32 i32) -> ()` |
| 306 | `vzHR.VBrv` | func | `(i32 i32) -> ()` |
| 307 | `vzHR.Txyr` | func | `(i32 i32) -> ()` |
| 308 | `vzHR.If3s` | func | `(i32 i32 i32) -> ()` |
| 309 | `vzHR.tpLL` | func | `(i32 i32) -> (i32)` |
| 310 | `vzHR.dyzs` | func | `(i32 i32 i32) -> ()` |
| 311 | `vzHR.isWG` | func | `(i32 i32 i32) -> ()` |
| 312 | `vzHR.KsKB` | func | `(i32 i32) -> ()` |
| 313 | `vzHR.PwL9` | func | `(i32 i32) -> ()` |
| 314 | `vzHR.oV9R` | func | `(i32 i32) -> ()` |
| 315 | `vzHR.bxIP` | func | `(i32 i32) -> ()` |
| 316 | `vzHR.DzSx` | func | `(i32 i32) -> (i32)` |
| 317 | `vzHR.l1Pm` | func | `(i32) -> (i32)` |
| 318 | `vzHR.kOGS` | func | `(i32) -> (i32)` |
| 319 | `vzHR.SXl6` | func | `(i32) -> (i32)` |
| 320 | `vzHR.X6oJ` | func | `(i32) -> (i32)` |
| 321 | `vzHR.QWiI` | func | `(i32) -> (i32)` |
| 322 | `vzHR.b25k` | func | `(i32) -> (i32)` |
| 323 | `vzHR.Fgax` | func | `(i32) -> (i32)` |
| 324 | `vzHR.da5w` | func | `(i32) -> (i32)` |
| 325 | `vzHR.yMtS` | func | `(i32) -> (i32)` |
| 326 | `vzHR.FpAG` | func | `(i32) -> (i32)` |
| 327 | `vzHR.iaHB` | func | `(i32) -> (i32)` |
| 328 | `vzHR.Rp0K` | func | `(i32) -> (i32)` |
| 329 | `vzHR.F5fo` | func | `(i32) -> (i32)` |
| 330 | `vzHR.Os0Y` | func | `(i32) -> (i32)` |
| 331 | `vzHR.hZFT` | func | `(i32) -> (f64)` |
| 332 | `vzHR.IXM3` | func | `(i32) -> (f64)` |
| 333 | `vzHR.c0Ra` | func | `(i32) -> (i32)` |
| 334 | `vzHR.fyYU` | func | `(i32) -> (f64)` |
| 335 | `vzHR.yCz6` | func | `(i32) -> (i32)` |
| 336 | `vzHR.b3L1` | func | `(i32) -> (i32)` |
| 337 | `vzHR.vF2m` | func | `(i32) -> (i32)` |
| 338 | `vzHR.YORm` | func | `(i32) -> (i32)` |
| 339 | `vzHR.HGjq` | func | `(i32) -> (i32)` |
| 340 | `vzHR.jYBT` | func | `(i32) -> (i32)` |
| 341 | `vzHR.ezkN` | func | `(i32) -> (i32)` |
| 342 | `vzHR.G9ZE` | func | `(i32) -> (i32)` |
| 343 | `vzHR.RAKO` | func | `(i32) -> (i32)` |
| 344 | `vzHR.q1Wv` | func | `(i32) -> (i32)` |
| 345 | `vzHR.d493` | func | `(i32) -> (i32)` |
| 346 | `vzHR.dtjt` | func | `(i32) -> (i32)` |
| 347 | `vzHR.dRMt` | func | `(i32) -> (i32)` |
| 348 | `vzHR.tog4` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `vzHR.Yw0M` | func | `() -> (i32)` |
| 350 | `vzHR.Wf8N` | func | `(i32 i32) -> ()` |
| 351 | `vzHR.xoKM` | func | `(i32 i32 i32) -> ()` |
| 352 | `vzHR.NZ8m` | func | `(i32 i32 i32) -> ()` |
| 353 | `vzHR.PhYr` | func | `(i32 i32) -> (i32)` |
| 354 | `vzHR.TWR3` | func | `(i32) -> (i32)` |
| 355 | `vzHR.wkOW` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `vzHR.YdsX` | func | `(i32) -> ()` |
| 357 | `vzHR.ENRV` | func | `(i32) -> (i32)` |
| 358 | `vzHR.naqh` | func | `(i32 i32) -> ()` |
| 359 | `vzHR.gN7r` | func | `(i32) -> (i32)` |
| 360 | `vzHR.TBPg` | func | `(i32) -> (i32)` |
| 361 | `vzHR.a1RR` | func | `(i32) -> (i32)` |
| 362 | `vzHR.qeeM` | func | `(i32) -> (i32)` |
| 363 | `vzHR.tFai` | func | `(i32) -> (i32)` |
| 364 | `vzHR.Drs1` | func | `(i32 i32) -> ()` |
| 365 | `vzHR.oP2Y` | func | `(i32 i32) -> ()` |
| 366 | `vzHR.cE6W` | func | `(i32 i32) -> ()` |
| 367 | `vzHR.rQuZ` | func | `(i32 i32) -> ()` |
| 368 | `vzHR.upie` | func | `(i32 i32) -> ()` |
| 369 | `vzHR.rWFS` | func | `(i32 i32) -> ()` |
| 370 | `vzHR.O317` | func | `(i32 i32) -> ()` |
| 371 | `vzHR.v42M` | func | `(i32 i32 i32) -> ()` |
| 372 | `vzHR.XWJI` | func | `(i32 i32) -> ()` |
| 373 | `vzHR.eDix` | func | `(i32 i32) -> (i32)` |
| 374 | `vzHR.xQjj` | func | `(i32) -> (i32)` |
| 375 | `vzHR.sRhl` | func | `(i32) -> (i32)` |
| 376 | `vzHR.cKot` | func | `(i32 i32) -> ()` |
| 377 | `vzHR.t8F4` | func | `(i32) -> (i32)` |
| 378 | `vzHR.HJC7` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `vzHR.RgLf` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `vzHR.Z4GA` | func | `(i32 i32) -> ()` |
| 381 | `vzHR.zi7t` | func | `(i32) -> (i32)` |
| 382 | `vzHR.JAm1` | func | `(i32) -> (i32)` |
| 383 | `vzHR.edW7` | func | `(i32) -> (i32)` |
| 384 | `vzHR.sRT1` | func | `(i32) -> (i32)` |
| 385 | `vzHR.PxaV` | func | `(i32) -> (i32)` |
| 386 | `vzHR.xc5p` | func | `(i32) -> (i32)` |
| 387 | `vzHR.ZJSe` | func | `(i32 i32) -> ()` |
| 388 | `vzHR.zqDt` | func | `(i32 i32) -> (i32)` |
| 389 | `vzHR.YAaq` | func | `(i32 i32) -> (i32)` |
| 390 | `vzHR.t65J` | func | `(i32 i32) -> (i32)` |
| 391 | `vzHR.Dfig` | func | `(i32 i32) -> (i32)` |
| 392 | `vzHR.R3nq` | func | `(i32 i32) -> (i32)` |
| 393 | `vzHR.fKzC` | func | `(i32 i32) -> (i32)` |
| 394 | `vzHR.UQ8z` | func | `(f64) -> (i32)` |
| 395 | `vzHR.aw2q` | func | `(i32 i32) -> (i32)` |
| 396 | `vzHR.BG3x` | func | `(i32 i32) -> (i32)` |

## Exports

186 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `FZuO` | func | 2988 | `(i32) -> (i32)` |
| `DMF8` | func | 3672 | `(i32 i32 i32) -> (i32)` |
| `Kp8f` | func | 561 | `(i32 f64 i32) -> (i32)` |
| `XwF3` | func | 2297 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `tx9c` | func | 3619 | `(i32) -> (i32 i32)` |
| `tyJg` | func | 3661 | `(i32 i32 i32 i32) -> ()` |
| `h2OS` | func | 3399 | `(i32) -> (i32)` |
| `Lk9S` | func | 3757 | `(i32) -> ()` |
| `OCTI` | global | 1 | `` |
| `otfq` | func | 1797 | `(i32 i32 i32 i32) -> (i32)` |
| `VDCT` | func | 3830 | `() -> (i32)` |
| `toUp` | func | 3003 | `(i32 i32 i32) -> (i32)` |
| `WmpQ` | func | 3602 | `(i32 i32) -> (i32 i32)` |
| `CwUm` | func | 2588 | `(i32 f64) -> (i32)` |
| `C3iV` | func | 3632 | `() -> (i32 i32)` |
| `I7UG` | func | 2991 | `(i32) -> (i32)` |
| `fBRF` | func | 1358 | `(i32 i32) -> (i32)` |
| `RRoc` | func | 2990 | `(i32) -> (i32)` |
| `DtRY` | func | 3620 | `(i32) -> (i32 i32)` |
| `Nn0n` | func | 2022 | `(i32) -> ()` |
| `hv4D` | func | 3835 | `() -> (i32)` |
| `rIY7` | func | 3701 | `() -> (i32)` |
| `YFJc` | func | 2966 | `(i32) -> (i32)` |
| `pKNT` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `SMn1` | func | 3019 | `(i32 i32) -> (i32)` |
| `EKZi` | func | 3607 | `(i32 i32) -> (i32 i32)` |
| `TNx0` | func | 2203 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `WJYp` | func | 3603 | `(i32 i32) -> (i32 i32)` |
| `fPEL` | func | 3746 | `(i32) -> ()` |
| `nUWn` | func | 3573 | `(i32 i32) -> ()` |
| `jL7T` | func | 1667 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `h58F` | func | 915 | `(i32 i32 i32 i32) -> (i32)` |
| `jbix` | func | 3116 | `(i32 i32) -> ()` |
| `NZZ7` | func | 3006 | `(i32) -> (i32)` |
| `UGsZ` | func | 3325 | `(i32) -> (i32)` |
| `BLKG` | func | 3212 | `(i32 i32 i32) -> (i32)` |
| `YIs6` | func | 2717 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `LdLX` | func | 3836 | `() -> (i32)` |
| `zajA` | func | 3831 | `(f64) -> (f64)` |
| `QxpL` | func | 3194 | `(i32 i32) -> ()` |
| `rwGr` | func | 2905 | `(i32) -> (i32)` |
| `ddzS` | func | 3760 | `(i32) -> ()` |
| `DSmM` | func | 2223 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Xmsl` | func | 2965 | `(i32 i32) -> ()` |
| `VGiq` | func | 1986 | `(i32 i32 i32 i32) -> (i32)` |
| `zJY2` | func | 3604 | `(i32 i32) -> (i32 i32)` |
| `OCfy` | func | 3567 | `(i32 i32 i32 i32) -> (i32)` |
| `s5iJ` | func | 3117 | `() -> (i32)` |
| `iHAK` | func | 1104 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `HSdo` | func | 3028 | `(i32) -> (i32)` |
| `KUIn` | func | 2304 | `(i32) -> ()` |
| `LqLF` | func | 1133 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YHl8` | func | 2818 | `(i32 i32) -> (i32)` |
| `mG2S` | func | 1841 | `(i32 i32) -> (i32)` |
| `zp1i` | func | 2727 | `(i32 i32 i32 i32 i32) -> ()` |
| `eCpY` | func | 2122 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WpAr` | func | 3359 | `(i32) -> (i32)` |
| `orXO` | func | 3209 | `(i32 i32) -> ()` |
| `RKyK` | func | 3592 | `(i32 i32 i32) -> (i32 i32)` |
| `HM4Q` | func | 3007 | `(i32 i32) -> ()` |
| `FaHO` | func | 875 | `(i32) -> (i32)` |
| `ljuJ` | func | 1693 | `(i32 i32) -> (i32)` |
| `OwrS` | func | 2989 | `(i32) -> (i32)` |
| `mqw3` | func | 2385 | `(i32 i32 i32 i32) -> ()` |
| `dK6e` | func | 2635 | `(i32 i32) -> (i32)` |
| `QVav` | func | 2689 | `(i32 f64) -> (i32)` |
| `TmRg` | func | 3029 | `(i32) -> (i32)` |
| `wii5` | func | 1743 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `G1Gi` | func | 3420 | `(i32) -> (f64)` |
| `memory` | memory | 0 | `` |
| `g4kJ` | func | 2466 | `(i32 f64 f64 f64) -> (i32)` |
| `zbca` | global | 2 | `` |
| `u3de` | func | 3008 | `(i32) -> (i32)` |
| `oSsq` | func | 3799 | `() -> (f64)` |
| `t7dy` | func | 2288 | `(i32 i32) -> (i32)` |
| `Atoz` | func | 2730 | `(i32 i32) -> ()` |
| `boe7` | func | 1935 | `(i32 i32) -> ()` |
| `h7oN` | func | 3634 | `() -> (i32 i32)` |
| `d3Bb` | func | 2851 | `(i32 i32) -> (i32)` |
| `QSPM` | func | 3001 | `(i32 i32) -> ()` |
| `wbLU` | func | 3804 | `(i32) -> (i32)` |
| `WFxs` | func | 1922 | `(i32 i32) -> (i32)` |
| `C6j2` | func | 2215 | `() -> (i32)` |
| `cxZ2` | func | 2815 | `(i32 i32) -> (i32)` |
| `x7ta` | func | 3002 | `(i32) -> ()` |
| `Q3SA` | func | 2361 | `(i32) -> (i32)` |
| `q4OB` | func | 3821 | `() -> (i32)` |
| `REYv` | func | 1747 | `() -> (i32)` |
| `yseR` | func | 2488 | `(i32 i32) -> (i32)` |
| `oBZP` | func | 3674 | `(i32 i32 i32) -> ()` |
| `nejj` | func | 3017 | `(i32) -> (i32)` |
| `HaRY` | func | 3332 | `(i32) -> (i32)` |
| `esL7` | func | 1359 | `(i32 i32) -> ()` |
| `bet1` | func | 920 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `lwOB` | func | 2661 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bHSC` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `pnb4` | func | 3348 | `(i32) -> (i32)` |
| `JH17` | func | 3606 | `(i32 i32) -> (i32 i32)` |
| `Nxzp` | func | 3005 | `(i32) -> (i32)` |
| `U8Xf` | func | 1668 | `(i32 f64 f64) -> (i32)` |
| `XLvS` | func | 3559 | `(i32 i32) -> (i32)` |
| `ug7s` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `zKej` | func | 3618 | `(i32) -> (i32 i32)` |
| `DQ2u` | func | 2982 | `(i32) -> (f64)` |
| `ro32` | func | 1845 | `(i32 f64) -> (f64)` |
| `DtNA` | func | 2987 | `(i32) -> (i32)` |
| `Nbad` | func | 3537 | `() -> ()` |
| `psbN` | func | 833 | `(i32 i32) -> (i32)` |
| `Sr0v` | func | 3748 | `() -> ()` |
| `rMYf` | func | 726 | `(i32 i32 i32) -> (i32)` |
| `G6iT` | func | 846 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kiFX` | func | 1770 | `(i32 i32 i32 i32) -> ()` |
| `R6nl` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JfAx` | func | 1806 | `(i32 i32) -> (i32)` |
| `T9rD` | func | 1939 | `(i32 f64 f64 f64) -> (i32)` |
| `RFqu` | func | 2067 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `iF4J` | func | 3615 | `(i32) -> (i32 i32)` |
| `jqmL` | func | 1907 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TRWK` | func | 2139 | `(i32 i32) -> (i32)` |
| `HITN` | func | 1880 | `(i32 i32 i32 i32) -> (i32)` |
| `h4ws` | func | 1855 | `(i32 i32 i32) -> (i32)` |
| `cXpW` | func | 2112 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WY3f` | func | 1557 | `(i32) -> (i32)` |
| `gWH5` | func | 3030 | `(i32 i32) -> ()` |
| `x0FB` | func | 2274 | `(i32 i32) -> ()` |
| `svF0` | func | 1969 | `(i32 i32 i32 i32 i32) -> ()` |
| `B3qe` | func | 2977 | `() -> (i32)` |
| `G8GG` | func | 2986 | `(i32) -> (i32)` |
| `rDA3` | func | 3027 | `(i32) -> (i32)` |
| `TuDP` | func | 1508 | `(i32 i32 i32) -> ()` |
| `UZdz` | func | 2599 | `(i32 i32) -> (i32)` |
| `aHiM` | func | 1604 | `(i32 i32) -> (i32)` |
| `UMy3` | func | 3601 | `(i32 i32) -> (i32 i32)` |
| `WwMv` | func | 1826 | `(i32 i32) -> (i32)` |
| `jw0B` | func | 2423 | `(i32 i32) -> ()` |
| `kzaI` | func | 3605 | `(i32 i32) -> (i32 i32)` |
| `hCH8` | func | 2449 | `(i32 f64) -> (i32)` |
| `VVq4` | func | 1574 | `(i32 i32) -> (i32)` |
| `JGcx` | func | 1083 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Cgft` | func | 1081 | `(i32 i32) -> (i32)` |
| `kBnG` | func | 3735 | `(i32 i32 i32) -> ()` |
| `KkWd` | func | 2241 | `(i32 i32 i32 i32) -> (i32)` |
| `lvjK` | func | 2870 | `(i32 i32 i32 i32) -> (i32)` |
| `fnTv` | func | 1696 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `poPq` | func | 2759 | `(i32 i32) -> ()` |
| `LWy2` | func | 3593 | `(i32 i32 i32) -> (i32 i32)` |
| `JBdQ` | func | 3616 | `(i32) -> (i32 i32)` |
| `guLS` | func | 2816 | `(i32 i32) -> (i32)` |
| `sxY0` | func | 1570 | `(i32) -> ()` |
| `fwrm` | func | 2983 | `(i32) -> (i32)` |
| `OwUN` | func | 1842 | `(i32 i32) -> (i32)` |
| `pvNo` | func | 2562 | `(i32) -> (i32)` |
| `r3ks` | func | 933 | `(i32 i32 i32) -> (i32)` |
| `U1DJ` | func | 3018 | `(i32 i32) -> (i32)` |
| `RyQs` | func | 2268 | `(i32 i32 f64 f64 f64) -> ()` |
| `Yw2r` | func | 2216 | `(i32 f64) -> (f64)` |
| `S5K1` | func | 3370 | `(i32) -> ()` |
| `Nyp2` | func | 2384 | `(i32) -> (i32)` |
| `QA4V` | func | 1790 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qmYx` | func | 3076 | `(i32) -> ()` |
| `lqwV` | func | 3614 | `(i32) -> (i32 i32)` |
| `Vtlm` | func | 1475 | `(i32 i32 i32 i32) -> (i32)` |
| `FHYf` | func | 1987 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `X80w` | func | 2817 | `(i32 i32) -> (i32)` |
| `ns9r` | func | 1618 | `(i32 i32 i32) -> (i32)` |
| `RcHv` | func | 2927 | `(i32) -> (i32)` |
| `vKWd` | func | 1474 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `jWip` | func | 2512 | `(i32 i32 f64) -> ()` |
| `oP3A` | func | 1548 | `(i32) -> (i32)` |
| `o7y8` | func | 3094 | `(i32) -> ()` |
| `w386` | func | 885 | `(i32 i32) -> (i32)` |
| `bP80` | func | 1675 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jCKW` | func | 3058 | `(i32 i32) -> ()` |
| `oO85` | func | 2871 | `(i32 i32) -> ()` |
| `HF5a` | func | 1053 | `(i32 i32) -> (i32)` |
| `b9vr` | func | 2985 | `(i32) -> (i32)` |
| `uCtt` | func | 2984 | `(i32) -> (i32)` |
| `qfaw` | func | 3633 | `() -> (i32 i32)` |
| `mXtM` | func | 2880 | `(i32) -> (f64)` |
| `D3oi` | func | 2906 | `(i32 i32 f64) -> ()` |
| `y88g` | func | 1529 | `(i32 i32 i32) -> (i32)` |
| `KZnZ` | func | 2487 | `(i32 i32) -> ()` |
| `DA8Z` | func | 1701 | `(i32) -> (i32)` |
| `H5KP` | func | 3617 | `(i32) -> (i32 i32)` |
| `B343` | func | 743 | `(i32 i32) -> (i32)` |
| `qweH` | func | 3805 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 920 · max 920
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2736688, `i32` = i32.const 2737732

## Functions

- 3,452 bodies · 4,852,648 code bytes · avg 1.4 KB
- instruction scan: 3,452 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 192 |
| <= 64 bytes | 126 |
| <= 128 bytes | 301 |
| <= 256 bytes | 444 |
| <= 512 bytes | 800 |
| <= 1024 bytes | 708 |
| <= 2048 bytes | 484 |
| <= 4096 bytes | 211 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,619 | 90,787 | local.get×26727, i32.const×9992, i32.load×5713, local.set×4976, local.tee×4689 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,314 | 52,648 | local.get×14870, i32.const×6208, i32.add×3095, local.set×2951, i32.load×2929 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,976 | 47,719 | local.get×14428, i32.const×5740, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,715 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,136 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1045, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,893 | 16,491 | local.get×4675, i32.const×2270, i32.load×1018, i32.add×769, local.set×742 |
| 6 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 29,529 | 14,197 | local.get×3815, i32.const×1909, local.set×729, br_if×646, i32.load×595 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,397 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,338 | 9,100 | local.get×2550, i32.const×1158, local.set×438, local.tee×396, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,276 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 177 | 45,056 | 20,356 | local.get×5714, i32.const×2352, local.set×1152, i32.load×996, br_if×990 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 89 | `(i32 i32) -> (i32)` | 71 | 24,519 | 9,936 | local.get×2960, i32.const×1304, i64.store×566, local.set×561, i32.load×450 |
| 227 | `(i32 i32) -> ()` | 10 | 39,834 | 19,255 | local.get×6823, i32.load×1884, i32.const×1431, end×1223, i32.add×1095 |
| 255 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 840 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1891 | `(i32 i32) -> (i32)` | 180 | 63,304 | 22,492 | local.get×7822, i32.const×2653, i64.store×2608, i64.load×1554, i64.const×1274 |
| 2352 | `(i32 i32) -> ()` | 112 | 41,886 | 18,557 | local.get×5412, i32.const×1773, local.set×960, local.tee×787, end×712 |
| 2842 | `(i32 i32) -> ()` | 406 | 147,784 | 66,228 | local.get×18976, i32.const×8263, local.set×3927, i32.load×3205, end×2866 |
| 3387 | `(i32 i32 i32 i32) -> ()` | 135 | 27,190 | 12,374 | local.get×3692, i32.const×1392, local.tee×624, br_if×586, local.set×575 |
| 3388 | `(i32 i32) -> ()` | 81 | 38,666 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3412 | `(i32 i32) -> ()` | 157 | 35,390 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 648,368 |
| `i32.const` | 273,469 |
| `local.tee` | 117,857 |
| `local.set` | 114,194 |
| `i32.load` | 109,081 |
| `i32.add` | 103,831 |
| `end` | 94,511 |
| `br_if` | 76,758 |
| `i32.store` | 54,887 |
| `block` | 44,211 |
| `i64.store` | 40,273 |
| `i64.const` | 38,081 |
| `call` | 36,348 |
| `if` | 36,313 |
| `i64.load` | 29,681 |
| `i32.sub` | 28,645 |
| `br` | 27,515 |
| `i32.eqz` | 23,278 |
| `select` | 20,907 |
| `i32.and` | 20,104 |
| `i32.load8_u` | 20,000 |
| `i32.ne` | 19,112 |
| `i32.shl` | 19,110 |
| `i32.eq` | 16,787 |
| `i32.store8` | 15,807 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,452/3,452 (degraded: 0)
