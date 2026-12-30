# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `f61kqq.249dffbe` · analyzed 2026-12-31T01:33:30+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.46d4bdbd4a7873b193fd.wasm
> 5,615,019 bytes (5.4 MB) · sha256 `8a769de1ef15ebe1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,609,609 → 5,615,019 bytes (+5,410)
- defined functions 3,244 → 3,253
- code bytes 4,549,084 → 4,555,352
- data bytes 1,005,572 → 1,004,673
- name-section module id `60982d4770ed5d74.11602` → `c2f86ac8b20e84de.11621`
- export signatures: +1 × `(i32 f32 f32) -> ()`
- export identifiers rotated by the obfuscator: 1/185 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `chunk size must be non-zeroES 1.00 programsthe shell's exclu`
- removed embedded strings: `ES 1.00 programsthe shell's exclusiona context restored afte`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,253 / 291 |
| Exports / imports | 185 / 292 |
| Code bytes (function bodies) | 4,555,352 (4.3 MB) |
| Total local variables | 34,681 |
| Instructions (scanable bodies) | 2,131,429 |
| Data segments / bytes | 4,621 / 1,004,673 |
| Element segments / entries | 1 / 814 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `c2f86ac8b20e84de.11621` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,612 | 188 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,315 | 3253 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,481 | 185 |
| 9 | element | 1,635 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,561,332 | 3253 |
| 11 | data | 1,042,030 | 4621 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `KYNj.yL6G` | memory | `[128..14648]` |
| 0 | `KYNj.fX82` | func | `(i32) -> (f64)` |
| 1 | `KYNj.y4tU` | func | `(i32 i32) -> (i32)` |
| 2 | `KYNj.yCmo` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `KYNj.kmgj` | func | `(i32) -> ()` |
| 4 | `KYNj.F0hy` | func | `(i32) -> (i32)` |
| 5 | `KYNj.mVnO` | func | `(i32 i32 i32) -> ()` |
| 6 | `KYNj.iCAq` | func | `(i32) -> (i32)` |
| 7 | `KYNj.oNdS` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `KYNj.ziUq` | func | `(i32) -> (i32)` |
| 9 | `KYNj.xoFK` | func | `(i32 i32) -> ()` |
| 10 | `KYNj.SDhM` | func | `(i32 i32) -> ()` |
| 11 | `KYNj.AnSV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `KYNj.D9Rs` | func | `(i32 i32) -> (i32)` |
| 13 | `KYNj.ZpsC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `KYNj.n4Xc` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `KYNj.J5s4` | func | `(i32) -> (i32)` |
| 16 | `KYNj.Icll` | func | `(i32 i32) -> (i32)` |
| 17 | `KYNj.u3nE` | func | `(i32 i32) -> (i32)` |
| 18 | `KYNj.oH4L` | func | `(i32 i32) -> ()` |
| 19 | `KYNj.MpvF` | func | `(i32) -> (i32)` |
| 20 | `KYNj.ya2e` | func | `(i32) -> (i32)` |
| 21 | `KYNj.kh7p` | func | `(i32) -> (i32)` |
| 22 | `KYNj.lxkM` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `KYNj.iO6N` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `KYNj.XI61` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `KYNj.QtGJ` | func | `(i32) -> ()` |
| 26 | `KYNj.L19k` | func | `(i32 i32) -> ()` |
| 27 | `KYNj.vsyK` | func | `(i32 i32) -> ()` |
| 28 | `KYNj.pKby` | func | `(i32 i32) -> (i32)` |
| 29 | `KYNj.PXL3` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `KYNj.dSdd` | func | `(i32) -> (i32)` |
| 31 | `KYNj.ooz6` | func | `(i32 i32) -> ()` |
| 32 | `KYNj.T6az` | func | `(i32) -> (i32)` |
| 33 | `KYNj.BO9U` | func | `(i32) -> (i32)` |
| 34 | `KYNj.Ohdj` | func | `() -> (f64)` |
| 35 | `KYNj.Yc7b` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `KYNj.rvpA` | func | `(i32) -> (i32)` |
| 37 | `KYNj.qn5z` | func | `(i32) -> (i32)` |
| 38 | `KYNj.dQwu` | func | `(i32) -> (i32)` |
| 39 | `KYNj.OGE3` | func | `(i32 i32) -> (i32)` |
| 40 | `KYNj.qpEe` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `KYNj.igui` | func | `(i32) -> (i32)` |
| 42 | `KYNj.nYUT` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `KYNj.vvbI` | func | `(i32) -> (i32)` |
| 44 | `KYNj.O8f6` | func | `(i32 i32) -> ()` |
| 45 | `KYNj.x3Wb` | func | `(i32 i32) -> (i32)` |
| 46 | `KYNj.x6GB` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `KYNj.Oywf` | func | `(i32) -> (i32)` |
| 48 | `KYNj.jvRZ` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `KYNj.sMb0` | func | `(i32) -> ()` |
| 50 | `KYNj.q0T4` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `KYNj.XEvF` | func | `() -> (i32)` |
| 52 | `KYNj.tl5Y` | func | `(i32 i32 i32) -> ()` |
| 53 | `KYNj.Ulbv` | func | `(i32 i32) -> ()` |
| 54 | `KYNj.GJPv` | func | `(i32 i32) -> ()` |
| 55 | `KYNj.Hupu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `KYNj.fFM0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `KYNj.zahM` | func | `(i32 f32 f32) -> ()` |
| 58 | `KYNj.rDSl` | func | `(i32 f32 f32) -> ()` |
| 59 | `KYNj.dfIS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `KYNj.mZ9B` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `KYNj.JgX4` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `KYNj.fiam` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `KYNj.P6IU` | func | `(i32 i32 i32) -> ()` |
| 64 | `KYNj.Mo7g` | func | `(i32 i32 i32) -> ()` |
| 65 | `KYNj.REjQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `KYNj.sejt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `KYNj.rHvo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `KYNj.HbQe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `KYNj.C6A0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `KYNj.VDG9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `KYNj.xtKU` | func | `(i32) -> (i32)` |
| 72 | `KYNj.Lvs3` | func | `(i32) -> ()` |
| 73 | `KYNj.eDnh` | func | `(i32) -> (i32)` |
| 74 | `KYNj.zStH` | func | `(i32 i32) -> (i32)` |
| 75 | `KYNj.qGDF` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `KYNj.c7Ry` | func | `(i32 i32 i32) -> ()` |
| 77 | `KYNj.P5dT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `KYNj.xT0D` | func | `() -> (f64)` |
| 79 | `KYNj.xpyq` | func | `() -> (f64)` |
| 80 | `KYNj.l3wL` | func | `(i32 i32) -> ()` |
| 81 | `KYNj.X25g` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `KYNj.YO5I` | func | `(i32 i32 i32) -> ()` |
| 83 | `KYNj.dIa4` | func | `(i32 i32 i32) -> ()` |
| 84 | `KYNj.KMGu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `KYNj.TGA6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `KYNj.BxZv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `KYNj.bQtN` | func | `(i32 i32) -> ()` |
| 88 | `KYNj.S7Gr` | func | `(i32 i32) -> ()` |
| 89 | `KYNj.qsW4` | func | `(i32 i32 i32) -> ()` |
| 90 | `KYNj.anbQ` | func | `(i32 i32 i32) -> ()` |
| 91 | `KYNj.sCwa` | func | `(i32) -> (i32)` |
| 92 | `KYNj.WXIk` | func | `(i32 i32) -> ()` |
| 93 | `KYNj.zaRu` | func | `(i32 i32) -> ()` |
| 94 | `KYNj.A9ab` | func | `(i32 i32 i32) -> ()` |
| 95 | `KYNj.yayj` | func | `(i32 i32 i32) -> ()` |
| 96 | `KYNj.otld` | func | `(i32) -> (i32)` |
| 97 | `KYNj.WTgg` | func | `(i32) -> (i32)` |
| 98 | `KYNj.sAX7` | func | `(i32 i32) -> (i32)` |
| 99 | `KYNj.MS9C` | func | `(i32 i32) -> (i32)` |
| 100 | `KYNj.Z1BW` | func | `(i32 i32) -> ()` |
| 101 | `KYNj.W9cf` | func | `(i32 i32) -> ()` |
| 102 | `KYNj.Mk3T` | func | `(i32 i32 i32) -> ()` |
| 103 | `KYNj.w4Af` | func | `(i32 i32 i32) -> ()` |
| 104 | `KYNj.EMTr` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `KYNj.UHjG` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `KYNj.wj0M` | func | `(i32 i32 f32) -> ()` |
| 107 | `KYNj.GLKB` | func | `(i32 i32 f32) -> ()` |
| 108 | `KYNj.pVmi` | func | `(i32 i32 i32) -> ()` |
| 109 | `KYNj.DtpL` | func | `(i32 i32 i32) -> ()` |
| 110 | `KYNj.SrFm` | func | `(i32 i32 i32) -> ()` |
| 111 | `KYNj.gdEi` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `KYNj.vJPU` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `KYNj.kAtB` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `KYNj.A0xG` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `KYNj.bLkU` | func | `(i32 i32) -> ()` |
| 116 | `KYNj.HLc3` | func | `(i32 i32) -> ()` |
| 117 | `KYNj.gCQ1` | func | `(i32 i32) -> ()` |
| 118 | `KYNj.uwCY` | func | `(i32 i32) -> ()` |
| 119 | `KYNj.QNkr` | func | `(i32) -> (i32)` |
| 120 | `KYNj.QtXu` | func | `(i32) -> (i32)` |
| 121 | `KYNj.HkO2` | func | `(i32) -> (i32)` |
| 122 | `KYNj.elj6` | func | `(i32) -> (i32)` |
| 123 | `KYNj.dd7t` | func | `(i32 i32) -> ()` |
| 124 | `KYNj.T0j1` | func | `(i32 i32) -> ()` |
| 125 | `KYNj.XWe9` | func | `(i32 i32) -> ()` |
| 126 | `KYNj.uu9X` | func | `(i32 i32) -> ()` |
| 127 | `KYNj.yU8p` | func | `(i32 i32) -> (i32)` |
| 128 | `KYNj.IRTE` | func | `(i32 i32) -> (i32)` |
| 129 | `KYNj.E1hZ` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `KYNj.mXvp` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `KYNj.cUfG` | func | `(i32) -> (i32)` |
| 132 | `KYNj.ULVA` | func | `(i32) -> (i32)` |
| 133 | `KYNj.euV1` | func | `(i32 i32) -> ()` |
| 134 | `KYNj.wjsd` | func | `(i32 i32) -> ()` |
| 135 | `KYNj.ML51` | func | `(i32) -> (i32)` |
| 136 | `KYNj.RsvE` | func | `(i32 i32) -> ()` |
| 137 | `KYNj.eitr` | func | `(i32 i32) -> ()` |
| 138 | `KYNj.io78` | func | `(i32 i32 i32) -> ()` |
| 139 | `KYNj.J5Dy` | func | `(i32 i32 i32) -> ()` |
| 140 | `KYNj.X6V6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `KYNj.rORG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `KYNj.GV1b` | func | `(i32 i32) -> ()` |
| 143 | `KYNj.L4uP` | func | `(i32 i32 i32) -> ()` |
| 144 | `KYNj.ZCcw` | func | `(i32 i32 i32) -> ()` |
| 145 | `KYNj.sQjj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `KYNj.Qbos` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `KYNj.bO9U` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `KYNj.RmC4` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `KYNj.gTFi` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `KYNj.DbjV` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `KYNj.w0Gk` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `KYNj.JTaK` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `KYNj.dSnw` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `KYNj.dgif` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `KYNj.ZHG0` | func | `(i32) -> (i32)` |
| 156 | `KYNj.DH0e` | func | `(i32) -> (i32)` |
| 157 | `KYNj.jrFD` | func | `(i32) -> (i32)` |
| 158 | `KYNj.sxji` | func | `(i32) -> (i32)` |
| 159 | `KYNj.fzqf` | func | `() -> (i32)` |
| 160 | `KYNj.XTzV` | func | `() -> (i32)` |
| 161 | `KYNj.Gj9z` | func | `() -> (i32)` |
| 162 | `KYNj.wRuv` | func | `() -> (i32)` |
| 163 | `KYNj.XwXv` | func | `(i32 i32) -> (i32)` |
| 164 | `KYNj.mpx4` | func | `(i32) -> ()` |
| 165 | `KYNj.afpT` | func | `(i32 i32) -> (i32)` |
| 166 | `KYNj.Sjgj` | func | `(i32) -> (i32)` |
| 167 | `KYNj.XCpY` | func | `(i32) -> (i32)` |
| 168 | `KYNj.TMCc` | func | `(i32 i32) -> ()` |
| 169 | `KYNj.HWPk` | func | `(i32) -> (i32)` |
| 170 | `KYNj.JFP6` | func | `(i32 i32) -> ()` |
| 171 | `KYNj.occk` | func | `(i32) -> (i32)` |
| 172 | `KYNj.dSEP` | func | `(i32) -> (i32)` |
| 173 | `KYNj.j4tj` | func | `(i32) -> ()` |
| 174 | `KYNj.i4U4` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `KYNj.tJx9` | func | `(i32) -> (i32)` |
| 176 | `KYNj.ijQ4` | func | `(i32) -> (i32)` |
| 177 | `KYNj.JcBi` | func | `(i32 i32) -> (i32)` |
| 178 | `KYNj.azOP` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `KYNj.TFqA` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `KYNj.b7Zv` | func | `(i32) -> (i32)` |
| 181 | `KYNj.mafy` | func | `(i32) -> (i32)` |
| 182 | `KYNj.WrIe` | func | `(i32) -> (i32)` |
| 183 | `KYNj.yug1` | func | `(i32) -> ()` |
| 184 | `KYNj.C6fi` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `KYNj.hKPQ` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `KYNj.GItE` | func | `(i32 i32) -> ()` |
| 187 | `KYNj.AWNN` | func | `(i32 i32 i32) -> ()` |
| 188 | `KYNj.QAWa` | func | `(i32 i32) -> ()` |
| 189 | `KYNj.PuOz` | func | `(i32 i32 i32) -> ()` |
| 190 | `KYNj.NAu4` | func | `(i32 i32) -> ()` |
| 191 | `KYNj.KLWC` | func | `(i32 i32) -> ()` |
| 192 | `KYNj.Opr5` | func | `(i32 i32) -> ()` |
| 193 | `KYNj.t4fL` | func | `(i32 i32) -> ()` |
| 194 | `KYNj.GPAy` | func | `(i32) -> (i32)` |
| 195 | `KYNj.mZQl` | func | `(i32 i32) -> (i32)` |
| 196 | `KYNj.Aisk` | func | `(i32) -> ()` |
| 197 | `KYNj.F1pY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `KYNj.g0em` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `KYNj.XpWq` | func | `(i32 i32) -> ()` |
| 200 | `KYNj.r4xU` | func | `(i32 i32) -> ()` |
| 201 | `KYNj.TOMU` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `KYNj.LMiR` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `KYNj.EFPM` | func | `(i32 f32) -> ()` |
| 204 | `KYNj.o0Fi` | func | `(i32 f32) -> ()` |
| 205 | `KYNj.bbMY` | func | `(i32 i32) -> ()` |
| 206 | `KYNj.XMUE` | func | `(i32 i32) -> ()` |
| 207 | `KYNj.pa7u` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `KYNj.ItAe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `KYNj.ISe4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `KYNj.d1Fv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `KYNj.u51M` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `KYNj.vNu2` | func | `(i32) -> (i32)` |
| 213 | `KYNj.FqM7` | func | `(i32) -> (i32)` |
| 214 | `KYNj.gXHz` | func | `(i32 i32 i32) -> ()` |
| 215 | `KYNj.jooL` | func | `(i32 i32 i32) -> ()` |
| 216 | `KYNj.UOjS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `KYNj.lpwQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `KYNj.Y0oc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `KYNj.iUKq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `KYNj.GRqE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `KYNj.XTad` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `KYNj.LzoF` | func | `(i32) -> (i32)` |
| 223 | `KYNj.Eg4R` | func | `(i32) -> (i32)` |
| 224 | `KYNj.EQRp` | func | `(i32 i32) -> ()` |
| 225 | `KYNj.uOiE` | func | `(i32 i32) -> ()` |
| 226 | `KYNj.ueHg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `KYNj.wWVI` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `KYNj.hs3i` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `KYNj.Oyo4` | func | `(i32) -> (i32)` |
| 230 | `KYNj.n4ED` | func | `(i32) -> (i32)` |
| 231 | `KYNj.A8HV` | func | `(i32 i32) -> ()` |
| 232 | `KYNj.MKRw` | func | `(i32 i32) -> ()` |
| 233 | `KYNj.z5s5` | func | `(i32 i32 i32) -> ()` |
| 234 | `KYNj.Auho` | func | `(i32 i32 i32) -> ()` |
| 235 | `KYNj.FL2b` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `KYNj.PgmL` | func | `(i32) -> (i32)` |
| 237 | `KYNj.JgNm` | func | `(i32) -> (i32)` |
| 238 | `KYNj.wHX4` | func | `(i32 i32) -> ()` |
| 239 | `KYNj.PKiq` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `KYNj.PTb3` | func | `(i32 i32) -> ()` |
| 241 | `KYNj.gAZm` | func | `(i32 i32) -> ()` |
| 242 | `KYNj.NlAJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `KYNj.ZK3l` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `KYNj.b5iM` | func | `(i32 i32 i32) -> ()` |
| 245 | `KYNj.HI0m` | func | `(i32 i32 i32) -> ()` |
| 246 | `KYNj.RcqK` | func | `(i32 i32) -> ()` |
| 247 | `KYNj.QVEc` | func | `(i32 i32) -> ()` |
| 248 | `KYNj.N4X7` | func | `(i32 i32) -> ()` |
| 249 | `KYNj.VG86` | func | `(i32 i32) -> ()` |
| 250 | `KYNj.BT4t` | func | `(i32 i32) -> ()` |
| 251 | `KYNj.kvI8` | func | `(i32 i32) -> ()` |
| 252 | `KYNj.LiT7` | func | `(i32 f32 f32) -> ()` |
| 253 | `KYNj.X2yE` | func | `(i32 f32 f32) -> ()` |
| 254 | `KYNj.Au73` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `KYNj.Ubjl` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `KYNj.MYp8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `KYNj.REac` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `KYNj.azns` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `KYNj.drD0` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `KYNj.bUAr` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `KYNj.dIZZ` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `KYNj.ZaZZ` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `KYNj.GtPe` | func | `(i32 i32) -> ()` |
| 264 | `KYNj.k14s` | func | `(i32 i32) -> ()` |
| 265 | `KYNj.U15U` | func | `(i32 i32) -> ()` |
| 266 | `KYNj.aVB6` | func | `(i32 i32) -> ()` |
| 267 | `KYNj.Y3Ov` | func | `(i32 i32) -> ()` |
| 268 | `KYNj.rmGZ` | func | `(i32 i32) -> ()` |
| 269 | `KYNj.I9DR` | func | `(i32 i32) -> ()` |
| 270 | `KYNj.tXtF` | func | `(i32 i32) -> ()` |
| 271 | `KYNj.KjHw` | func | `(i32) -> (i32)` |
| 272 | `KYNj.A182` | func | `(i32) -> (i32)` |
| 273 | `KYNj.HFpo` | func | `(i32) -> (i32)` |
| 274 | `KYNj.ckKP` | func | `(i32) -> (i32)` |
| 275 | `KYNj.F646` | func | `(i32) -> ()` |
| 276 | `KYNj.QPJp` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `KYNj.bvrK` | func | `(i32) -> ()` |
| 278 | `KYNj.SBnn` | func | `(i32 i32) -> ()` |
| 279 | `KYNj.jAUV` | func | `(i32) -> ()` |
| 280 | `KYNj.CFDD` | func | `(i32 i32) -> ()` |
| 281 | `KYNj.J2wI` | func | `(i32) -> (i32)` |
| 282 | `KYNj.jJcl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `KYNj.zFf1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `KYNj.GfV9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `KYNj.gWZN` | func | `(i32 i32) -> (i32)` |
| 286 | `KYNj.S9YS` | func | `(i32 i32) -> (i32)` |
| 287 | `KYNj.JScY` | func | `(i32 i32) -> (i32)` |
| 288 | `KYNj.zg7P` | func | `(f64) -> (i32)` |
| 289 | `KYNj.DXKt` | func | `(i32 i32) -> (i32)` |
| 290 | `KYNj.pa3w` | func | `(i32 i32) -> (i32)` |

## Exports

185 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Dkac` | func | 2864 | `() -> (i32)` |
| `YhuU` | func | 2510 | `(i32 i32) -> ()` |
| `ORA9` | func | 2561 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `YgtF` | func | 3262 | `() -> ()` |
| `qph7` | func | 2779 | `(i32 i32) -> ()` |
| `YSIb` | func | 2079 | `(i32) -> ()` |
| `eEFu` | func | 1729 | `(i32 i32) -> ()` |
| `zrgt` | func | 1706 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tzdJ` | func | 418 | `(i32 f64 i32) -> (i32)` |
| `YgMV` | func | 749 | `(f64) -> (f64)` |
| `OUEQ` | func | 2743 | `(i32) -> (i32)` |
| `kRUn` | func | 1860 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `VIy8` | func | 3067 | `(i32) -> (i32)` |
| `kX26` | func | 3336 | `(i32) -> (i32 i32)` |
| `NMBs` | func | 2753 | `(i32 i32 i32) -> (i32)` |
| `GxEg` | func | 2935 | `(i32 i32) -> ()` |
| `Zmaa` | func | 1378 | `(i32) -> (i32)` |
| `WVu8` | func | 2242 | `(i32 f64 f64 f64) -> (i32)` |
| `mqlF` | func | 3151 | `(i32) -> (f64)` |
| `D8u9` | func | 3460 | `(i32) -> ()` |
| `a3dc` | func | 2736 | `(i32) -> (f64)` |
| `mPfz` | func | 2744 | `(i32) -> (i32)` |
| `tFWB` | func | 3325 | `(i32 i32) -> (i32 i32)` |
| `lAP5` | func | 1363 | `(i32) -> (i32)` |
| `N9qQ` | func | 1687 | `(i32 i32 i32 i32) -> (i32)` |
| `aFPz` | func | 2621 | `(i32 i32) -> (i32)` |
| `ghqp` | func | 1815 | `(i32) -> ()` |
| `afrY` | func | 2745 | `(i32) -> (i32)` |
| `jo0t` | func | 2446 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VNq5` | func | 750 | `(i32) -> (i32)` |
| `gwar` | func | 2064 | `(i32 i32) -> (i32)` |
| `Wi6b` | global | 2 | `` |
| `yTJk` | func | 2044 | `(i32 i32 f64 f64 f64) -> ()` |
| `TaBO` | func | 3411 | `() -> (i32)` |
| `nDBr` | func | 3348 | `() -> (i32 i32)` |
| `JEI0` | func | 3333 | `(i32) -> (i32 i32)` |
| `Kewl` | func | 2019 | `(i32 i32 i32 i32) -> (i32)` |
| `g2ee` | func | 2741 | `(i32) -> (i32)` |
| `t1wJ` | func | 2754 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `P9DT` | func | 2052 | `(i32 i32) -> ()` |
| `NhRO` | func | 2472 | `(i32 f64) -> (i32)` |
| `QEfD` | func | 1605 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xPFc` | func | 2665 | `(i32) -> (i32)` |
| `ezv3` | func | 761 | `(i32 i32) -> (i32)` |
| `zKhr` | func | 1783 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `siw5` | func | 3521 | `() -> (i32)` |
| `deZK` | func | 2290 | `(i32 i32 f64) -> ()` |
| `ayq8` | func | 1609 | `(i32 i32 i32 i32) -> (i32)` |
| `hTjg` | func | 1901 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BRPQ` | func | 1717 | `(i32 i32) -> (i32)` |
| `Rz2X` | func | 3349 | `() -> (i32 i32)` |
| `Ex8R` | func | 3323 | `(i32 i32) -> (i32 i32)` |
| `Q1je` | func | 2863 | `(i32 i32) -> ()` |
| `bzbw` | func | 1386 | `(i32) -> (i32)` |
| `XXP9` | func | 2666 | `(i32 i32 f64) -> ()` |
| `xHVB` | func | 623 | `(i32 i32) -> (i32)` |
| `QvNZ` | func | 2767 | `(i32 i32) -> (i32)` |
| `Lwka` | func | 3316 | `(i32 i32 i32) -> (i32 i32)` |
| `nGty` | func | 3508 | `(i32) -> (i32)` |
| `BGR8` | func | 3291 | `(i32 i32 i32 i32) -> (i32)` |
| `n1X6` | func | 1565 | `() -> (i32)` |
| `uErQ` | func | 2685 | `(i32) -> (i32)` |
| `WViT` | func | 971 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `gi41` | func | 1907 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VIhv` | func | 3350 | `() -> (i32 i32)` |
| `j7K4` | func | 3533 | `() -> (i32)` |
| `Ac3F` | func | 2768 | `(i32 i32) -> (i32)` |
| `UmkI` | func | 3338 | `(i32) -> (i32 i32)` |
| `G5cf` | func | 3519 | `() -> (i32)` |
| `dxnk` | func | 3091 | `(i32) -> (i32)` |
| `wJRH` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `pjxM` | func | 3284 | `(i32 i32) -> (i32)` |
| `iDlH` | func | 2588 | `(i32 i32) -> (i32)` |
| `iMS1` | func | 2755 | `(i32) -> (i32)` |
| `Aekh` | func | 2582 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `AuaI` | func | 2719 | `(i32) -> (i32)` |
| `x9qC` | func | 2371 | `(i32 i32) -> ()` |
| `WogO` | func | 2947 | `(i32 i32) -> ()` |
| `wneS` | func | 1997 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `RVPW` | func | 1618 | `(i32 i32) -> (i32)` |
| `xsx4` | func | 3081 | `(i32) -> (i32)` |
| `KeSM` | func | 3335 | `(i32) -> (i32 i32)` |
| `eMta` | func | 2589 | `(i32 i32) -> (i32)` |
| `pWp3` | func | 2156 | `(i32 i32 i32 i32) -> ()` |
| `IFjf` | func | 1765 | `(i32 i32 i32 i32 i32) -> ()` |
| `jxJg` | func | 2731 | `() -> (i32)` |
| `Hlrl` | func | 2949 | `(i32 i32 i32) -> (i32)` |
| `Jlnz` | func | 3335 | `(i32) -> (i32 i32)` |
| `S6wc` | func | 712 | `(i32 i32) -> (i32)` |
| `idSr` | func | 2757 | `(i32) -> (i32)` |
| `mwLz` | func | 2740 | `(i32) -> (i32)` |
| `fCfY` | func | 1520 | `(i32 i32) -> (i32)` |
| `VNmY` | func | 2421 | `(i32 i32) -> (i32)` |
| `G6kk` | func | 3451 | `(i32) -> ()` |
| `l0qX` | func | 2825 | `(i32) -> ()` |
| `NON5` | func | 722 | `(i32 i32) -> (i32)` |
| `FiZU` | func | 2263 | `(i32 i32) -> ()` |
| `kfR6` | func | 2073 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `LELg` | func | 1342 | `(i32 i32 i32) -> ()` |
| `i5xe` | func | 3322 | `(i32 i32) -> (i32 i32)` |
| `ULCY` | func | 953 | `(i32 i32) -> (i32)` |
| `qkD0` | func | 2507 | `(i32 i32 i32 i32 i32) -> ()` |
| `KuPs` | func | 2737 | `(i32) -> (i32)` |
| `XgOp` | func | 2196 | `(i32 i32) -> ()` |
| `fVVs` | func | 3297 | `(i32 i32) -> ()` |
| `Neiu` | func | 2538 | `(i32 i32) -> ()` |
| `FmPV` | func | 3130 | `(i32) -> (i32)` |
| `iYkw` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `Xex4` | func | 1662 | `(i32 i32 i32) -> (i32)` |
| `Zvdz` | func | 3385 | `(i32 i32) -> ()` |
| `dBZD` | func | 2809 | `(i32 i32) -> ()` |
| `l9r6` | global | 1 | `` |
| `VWYd` | func | 1648 | `(i32 i32) -> (i32)` |
| `yucT` | func | 2155 | `(i32) -> (i32)` |
| `zoB6` | func | 1196 | `(i32 i32) -> ()` |
| `S2FK` | func | 3327 | `(i32 i32) -> (i32 i32)` |
| `hNCk` | func | 788 | `(i32 i32 i32 i32) -> (i32)` |
| `i7Wj` | func | 2776 | `(i32) -> (i32)` |
| `mG9r` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tO5u` | func | 3503 | `() -> (f64)` |
| `hIxM` | func | 3534 | `() -> (i32)` |
| `CLrB` | func | 1310 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `sEDV` | func | 1990 | `() -> (i32)` |
| `U8yF` | func | 2349 | `(i32) -> (i32)` |
| `YCkn` | func | 2751 | `(i32 i32) -> ()` |
| `HDuj` | func | 2718 | `(i32 i32) -> ()` |
| `IGqh` | func | 3334 | `(i32) -> (i32 i32)` |
| `zvrU` | func | 1311 | `(i32 i32 i32 i32) -> (i32)` |
| `CJq9` | func | 3060 | `(i32) -> (i32)` |
| `YIeK` | func | 1991 | `(i32 f64) -> (f64)` |
| `cbzc` | func | 995 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HRiL` | func | 3326 | `(i32 i32) -> (i32 i32)` |
| `ZPgo` | func | 2738 | `(i32) -> (i32)` |
| `NgU8` | func | 725 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `l9Td` | func | 809 | `(i32 i32 i32) -> (i32)` |
| `TROI` | func | 1922 | `(i32 i32) -> (i32)` |
| `o0t2` | func | 1636 | `(i32 i32) -> (i32)` |
| `I2ao` | func | 3337 | `(i32) -> (i32 i32)` |
| `hDNt` | func | 3096 | `(i32 f32 f32) -> ()` |
| `tEkv` | func | 604 | `(i32 i32 i32) -> (i32)` |
| `KCry` | func | 3452 | `() -> ()` |
| `M2lW` | func | 2635 | `(i32 i32 i32 i32) -> (i32)` |
| `ZgMG` | func | 3324 | `(i32 i32) -> (i32 i32)` |
| `Uleo` | func | 1733 | `(i32 f64 f64 f64) -> (i32)` |
| `uquv` | func | 954 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Pkzk` | func | 2133 | `(i32) -> (i32)` |
| `MGOi` | func | 2377 | `(i32 f64) -> (i32)` |
| `bYVf` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `ecAs` | func | 1445 | `(i32 i32 i32) -> (i32)` |
| `RX2U` | func | 3328 | `(i32 i32) -> (i32 i32)` |
| `INxe` | func | 1430 | `(i32 i32) -> (i32)` |
| `AkME` | func | 1782 | `(i32 i32 i32 i32) -> (i32)` |
| `gDP4` | func | 3103 | `(i32) -> ()` |
| `Xntx` | func | 2590 | `(i32 i32) -> (i32)` |
| `RGlo` | func | 1649 | `(i32 i32) -> (i32)` |
| `u6kz` | func | 2756 | `(i32 i32) -> ()` |
| `OwDz` | func | 1400 | `(i32) -> ()` |
| `oapo` | func | 1652 | `(i32 f64) -> (f64)` |
| `FvXF` | func | 1405 | `(i32 i32) -> (i32)` |
| `c560` | func | 2752 | `(i32) -> ()` |
| `Jqyf` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Wm23` | func | 3317 | `(i32 i32 i32) -> (i32 i32)` |
| `NRj4` | func | 2642 | `(i32) -> (f64)` |
| `ZxA7` | func | 2225 | `(i32 f64) -> (i32)` |
| `Z0sE` | func | 3462 | `(i32) -> ()` |
| `OxPM` | func | 2766 | `(i32) -> (i32)` |
| `TfTF` | func | 1978 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `x5de` | func | 2844 | `(i32) -> ()` |
| `Kw4m` | func | 2587 | `(i32 i32) -> (i32)` |
| `YRck` | func | 2778 | `(i32) -> (i32)` |
| `ZMdD` | func | 3442 | `(i32 i32 i32) -> ()` |
| `zlDm` | func | 3332 | `(i32) -> (i32 i32)` |
| `DqXH` | func | 2264 | `(i32 i32) -> (i32)` |
| `c4v8` | func | 2739 | `(i32) -> (i32)` |
| `jpqe` | func | 3384 | `(i32 i32 i32) -> ()` |
| `DABY` | func | 3509 | `(i32) -> ()` |
| `Onci` | func | 3374 | `(i32 i32 i32 i32) -> ()` |
| `m8LN` | func | 928 | `(i32 i32) -> (i32)` |
| `Okpr` | func | 2742 | `(i32) -> (i32)` |
| `EcAe` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `zLgb` | func | 911 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TL0O` | func | 2777 | `(i32) -> (i32)` |
| `wTh4` | func | 1562 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `uznA` | func | 2388 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 815 · max 815
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245088, `i32` = i32.const 2245804

## Functions

- 3,253 bodies · 4,555,352 code bytes · avg 1.4 KB
- instruction scan: 3,253 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 118 |
| <= 128 bytes | 275 |
| <= 256 bytes | 412 |
| <= 512 bytes | 784 |
| <= 1024 bytes | 653 |
| <= 2048 bytes | 458 |
| <= 4096 bytes | 205 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,599 | 90,830 | local.get×26719, i32.const×9964, i32.load×5725, local.set×4980, local.tee×4705 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,496 | 31,282 | local.get×9189, i32.const×3845, local.set×1729, i32.add×1482, local.tee×1426 |
| 3 | `(i32 i32) -> ()` | 105 | 46,583 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1007, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32 i32 i32) -> ()` | 67 | 22,627 | 10,217 | local.get×2861, i32.const×1318, i32.load×596, local.tee×472, i32.add×464 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32) -> ()` | 10 | 20,977 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,167 | 9,625 | local.get×2761, i32.const×1204, local.set×565, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 95 | 20,266 | 8,979 | local.get×2409, i32.const×1562, local.set×508, end×417, call×336 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,841 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 20,535 | 9,240 | local.get×2594, i32.const×1165, local.set×453, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 75 | 31,939 | 14,539 | local.get×3920, i32.const×1783, local.set×768, i32.load×720, end×671 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 38,770 | 18,737 | local.get×6634, i32.load×1828, i32.const×1403, end×1188, i32.add×1067 |
| 236 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 790 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1773 | `(i32 i32) -> (i32)` | 180 | 65,985 | 23,441 | local.get×8044, i32.const×2844, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2236 | `(i32 i32) -> ()` | 112 | 42,683 | 18,906 | local.get×5505, i32.const×1779, local.set×982, local.tee×809, end×734 |
| 2686 | `(i32 i32) -> ()` | 403 | 150,640 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3196 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3197 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3221 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
one-time initialization may not be performed recursively|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 607,307 |
| `i32.const` | 255,297 |
| `local.tee` | 110,510 |
| `local.set` | 107,010 |
| `i32.load` | 104,064 |
| `i32.add` | 97,492 |
| `end` | 89,304 |
| `br_if` | 73,592 |
| `i32.store` | 51,682 |
| `block` | 42,019 |
| `i64.store` | 37,027 |
| `i64.const` | 36,455 |
| `if` | 34,104 |
| `call` | 33,121 |
| `i64.load` | 27,159 |
| `i32.sub` | 26,924 |
| `br` | 26,252 |
| `i32.eqz` | 22,552 |
| `i32.and` | 19,320 |
| `select` | 19,217 |
| `i32.shl` | 18,475 |
| `i32.load8_u` | 18,135 |
| `i32.ne` | 18,046 |
| `i32.eq` | 16,099 |
| `i32.store8` | 14,289 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,253/3,253 (degraded: 0)
