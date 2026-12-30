# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `49qi7v.a32b8f7a` · analyzed 2026-12-30T13:01:59+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.98979e85d60d583aeba0.wasm
> 5,609,609 bytes (5.3 MB) · sha256 `a2cabf975acedfd1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,608,811 → 5,609,609 bytes (+798)
- data bytes 1,004,774 → 1,005,572
- name-section module id `f9bb19563c6bcc82.11602` → `01b84e412de6d636.11602` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/184 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,244 / 291 |
| Exports / imports | 184 / 292 |
| Code bytes (function bodies) | 4,549,084 (4.3 MB) |
| Total local variables | 34,635 |
| Instructions (scanable bodies) | 2,128,513 |
| Data segments / bytes | 4,620 / 1,005,572 |
| Element segments / entries | 1 / 813 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `01b84e412de6d636.11602` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,612 | 188 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,306 | 3244 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,473 | 184 |
| 9 | element | 1,633 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,555,051 | 3244 |
| 11 | data | 1,042,920 | 4620 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `XCmN.tXcF` | memory | `[128..14648]` |
| 0 | `XCmN.UELg` | func | `(i32) -> (f64)` |
| 1 | `XCmN.TO6P` | func | `(i32 i32) -> (i32)` |
| 2 | `XCmN.bQHJ` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `XCmN.YB2a` | func | `(i32) -> ()` |
| 4 | `XCmN.hOIW` | func | `(i32) -> (i32)` |
| 5 | `XCmN.t8q0` | func | `(i32 i32 i32) -> ()` |
| 6 | `XCmN.m7s3` | func | `(i32) -> (i32)` |
| 7 | `XCmN.ANmV` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `XCmN.Ya1T` | func | `(i32) -> (i32)` |
| 9 | `XCmN.LSuP` | func | `(i32 i32) -> ()` |
| 10 | `XCmN.sKAM` | func | `(i32 i32) -> ()` |
| 11 | `XCmN.t5tf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `XCmN.oB9V` | func | `(i32 i32) -> (i32)` |
| 13 | `XCmN.rcUG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `XCmN.yfQw` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `XCmN.ZGu4` | func | `(i32) -> (i32)` |
| 16 | `XCmN.XPBl` | func | `(i32 i32) -> (i32)` |
| 17 | `XCmN.F3Je` | func | `(i32 i32) -> (i32)` |
| 18 | `XCmN.hC5Z` | func | `(i32 i32) -> ()` |
| 19 | `XCmN.qGbR` | func | `(i32) -> (i32)` |
| 20 | `XCmN.ZnOi` | func | `(i32) -> (i32)` |
| 21 | `XCmN.aJlI` | func | `(i32) -> (i32)` |
| 22 | `XCmN.rEMg` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `XCmN.U9kN` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `XCmN.KeCu` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `XCmN.iqHn` | func | `(i32) -> ()` |
| 26 | `XCmN.JbEl` | func | `(i32 i32) -> ()` |
| 27 | `XCmN.sASa` | func | `(i32 i32) -> ()` |
| 28 | `XCmN.yhjH` | func | `(i32 i32) -> (i32)` |
| 29 | `XCmN.IgT0` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `XCmN.KyEh` | func | `(i32) -> (i32)` |
| 31 | `XCmN.eW19` | func | `() -> (f64)` |
| 32 | `XCmN.gfVf` | func | `(i32 i32) -> ()` |
| 33 | `XCmN.VXzN` | func | `(i32) -> (i32)` |
| 34 | `XCmN.BKw8` | func | `(i32) -> (i32)` |
| 35 | `XCmN.nWWS` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `XCmN.iDoH` | func | `(i32) -> (i32)` |
| 37 | `XCmN.VYby` | func | `(i32) -> (i32)` |
| 38 | `XCmN.MD0j` | func | `(i32) -> (i32)` |
| 39 | `XCmN.pcET` | func | `(i32 i32) -> (i32)` |
| 40 | `XCmN.Ca7q` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `XCmN.R8YB` | func | `(i32) -> (i32)` |
| 42 | `XCmN.CLQq` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `XCmN.Be6k` | func | `(i32) -> (i32)` |
| 44 | `XCmN.WY5w` | func | `(i32 i32) -> ()` |
| 45 | `XCmN.MnmN` | func | `(i32 i32) -> (i32)` |
| 46 | `XCmN.o4uM` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `XCmN.tptU` | func | `(i32) -> (i32)` |
| 48 | `XCmN.oOzm` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `XCmN.ebbF` | func | `(i32) -> ()` |
| 50 | `XCmN.cTBQ` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `XCmN.IKvM` | func | `() -> (i32)` |
| 52 | `XCmN.oQpc` | func | `(i32 i32 i32) -> ()` |
| 53 | `XCmN.OPVq` | func | `(i32 i32) -> ()` |
| 54 | `XCmN.k421` | func | `(i32 i32) -> ()` |
| 55 | `XCmN.bUUV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `XCmN.WzSf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `XCmN.RXt9` | func | `(i32 f32 f32) -> ()` |
| 58 | `XCmN.VXQQ` | func | `(i32 f32 f32) -> ()` |
| 59 | `XCmN.ADsG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `XCmN.nCNj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `XCmN.nAIg` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `XCmN.wFsF` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `XCmN.sg0C` | func | `(i32 i32 i32) -> ()` |
| 64 | `XCmN.gDeN` | func | `(i32 i32 i32) -> ()` |
| 65 | `XCmN.cVIa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `XCmN.E4T2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `XCmN.lTxa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `XCmN.oobg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `XCmN.aU7C` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `XCmN.UGn6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `XCmN.KPdr` | func | `(i32) -> (i32)` |
| 72 | `XCmN.uI1Q` | func | `(i32) -> ()` |
| 73 | `XCmN.x4UD` | func | `(i32) -> (i32)` |
| 74 | `XCmN.v0nh` | func | `(i32 i32) -> (i32)` |
| 75 | `XCmN.yRV3` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `XCmN.Jy0J` | func | `(i32 i32 i32) -> ()` |
| 77 | `XCmN.nIQ5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `XCmN.AkTk` | func | `() -> (f64)` |
| 79 | `XCmN.fDvZ` | func | `() -> (f64)` |
| 80 | `XCmN.uuuU` | func | `(i32 i32) -> ()` |
| 81 | `XCmN.Zohk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `XCmN.p50X` | func | `(i32 i32 i32) -> ()` |
| 83 | `XCmN.MJsu` | func | `(i32 i32 i32) -> ()` |
| 84 | `XCmN.H7to` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `XCmN.fu5Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `XCmN.y99q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `XCmN.y5eW` | func | `(i32 i32) -> ()` |
| 88 | `XCmN.KRj6` | func | `(i32 i32) -> ()` |
| 89 | `XCmN.rwoC` | func | `(i32 i32 i32) -> ()` |
| 90 | `XCmN.zThO` | func | `(i32 i32 i32) -> ()` |
| 91 | `XCmN.hU4X` | func | `(i32) -> (i32)` |
| 92 | `XCmN.qQaA` | func | `(i32 i32) -> ()` |
| 93 | `XCmN.EJvB` | func | `(i32 i32) -> ()` |
| 94 | `XCmN.sVnb` | func | `(i32 i32 i32) -> ()` |
| 95 | `XCmN.jg3q` | func | `(i32 i32 i32) -> ()` |
| 96 | `XCmN.YLGU` | func | `(i32) -> (i32)` |
| 97 | `XCmN.JoBd` | func | `(i32) -> (i32)` |
| 98 | `XCmN.MG3Q` | func | `(i32 i32) -> (i32)` |
| 99 | `XCmN.FK5c` | func | `(i32 i32) -> (i32)` |
| 100 | `XCmN.MzwF` | func | `(i32 i32) -> ()` |
| 101 | `XCmN.ioL6` | func | `(i32 i32) -> ()` |
| 102 | `XCmN.ickX` | func | `(i32 i32 i32) -> ()` |
| 103 | `XCmN.tBmF` | func | `(i32 i32 i32) -> ()` |
| 104 | `XCmN.b6X9` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `XCmN.Qspf` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `XCmN.hwXR` | func | `(i32 i32 f32) -> ()` |
| 107 | `XCmN.MBs5` | func | `(i32 i32 f32) -> ()` |
| 108 | `XCmN.kF89` | func | `(i32 i32 i32) -> ()` |
| 109 | `XCmN.Sz5R` | func | `(i32 i32 i32) -> ()` |
| 110 | `XCmN.REWw` | func | `(i32 i32 i32) -> ()` |
| 111 | `XCmN.d3ZE` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `XCmN.J1XH` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `XCmN.ITx6` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `XCmN.cwj2` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `XCmN.vO78` | func | `(i32 i32) -> ()` |
| 116 | `XCmN.xFAM` | func | `(i32 i32) -> ()` |
| 117 | `XCmN.PqFV` | func | `(i32 i32) -> ()` |
| 118 | `XCmN.hy6C` | func | `(i32 i32) -> ()` |
| 119 | `XCmN.s0Nz` | func | `(i32) -> (i32)` |
| 120 | `XCmN.egrt` | func | `(i32) -> (i32)` |
| 121 | `XCmN.tpcU` | func | `(i32) -> (i32)` |
| 122 | `XCmN.YCJq` | func | `(i32) -> (i32)` |
| 123 | `XCmN.xBwy` | func | `(i32 i32) -> ()` |
| 124 | `XCmN.eYZu` | func | `(i32 i32) -> ()` |
| 125 | `XCmN.ItwS` | func | `(i32 i32) -> ()` |
| 126 | `XCmN.fmQ5` | func | `(i32 i32) -> ()` |
| 127 | `XCmN.tac9` | func | `(i32 i32) -> (i32)` |
| 128 | `XCmN.HP49` | func | `(i32 i32) -> (i32)` |
| 129 | `XCmN.qxHg` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `XCmN.muzx` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `XCmN.Rv1f` | func | `(i32) -> (i32)` |
| 132 | `XCmN.hqLX` | func | `(i32) -> (i32)` |
| 133 | `XCmN.VOcp` | func | `(i32 i32) -> ()` |
| 134 | `XCmN.rR1j` | func | `(i32 i32) -> ()` |
| 135 | `XCmN.b1ff` | func | `(i32) -> (i32)` |
| 136 | `XCmN.WvXd` | func | `(i32 i32) -> ()` |
| 137 | `XCmN.zJR3` | func | `(i32 i32) -> ()` |
| 138 | `XCmN.d09H` | func | `(i32 i32 i32) -> ()` |
| 139 | `XCmN.GCFd` | func | `(i32 i32 i32) -> ()` |
| 140 | `XCmN.RaSC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `XCmN.Egwh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `XCmN.ox7N` | func | `(i32 i32) -> ()` |
| 143 | `XCmN.I7rq` | func | `(i32 i32 i32) -> ()` |
| 144 | `XCmN.dc6X` | func | `(i32 i32 i32) -> ()` |
| 145 | `XCmN.nRW8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `XCmN.x13p` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `XCmN.PwxQ` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `XCmN.vRrS` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `XCmN.fiwS` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `XCmN.q0Dn` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `XCmN.V2fk` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `XCmN.co1h` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `XCmN.i2D8` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `XCmN.YtVB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `XCmN.Wnp6` | func | `(i32) -> (i32)` |
| 156 | `XCmN.ZuPq` | func | `(i32) -> (i32)` |
| 157 | `XCmN.HLCd` | func | `(i32) -> (i32)` |
| 158 | `XCmN.upeW` | func | `(i32) -> (i32)` |
| 159 | `XCmN.IXGs` | func | `() -> (i32)` |
| 160 | `XCmN.bcpy` | func | `() -> (i32)` |
| 161 | `XCmN.po44` | func | `() -> (i32)` |
| 162 | `XCmN.hROY` | func | `() -> (i32)` |
| 163 | `XCmN.Pon5` | func | `(i32 i32) -> (i32)` |
| 164 | `XCmN.czPF` | func | `(i32) -> ()` |
| 165 | `XCmN.qU1Z` | func | `(i32 i32) -> (i32)` |
| 166 | `XCmN.omOD` | func | `(i32) -> (i32)` |
| 167 | `XCmN.Ozt9` | func | `(i32) -> (i32)` |
| 168 | `XCmN.R3lg` | func | `(i32 i32) -> ()` |
| 169 | `XCmN.R2fh` | func | `(i32) -> (i32)` |
| 170 | `XCmN.jS2S` | func | `(i32 i32) -> ()` |
| 171 | `XCmN.D5SG` | func | `(i32) -> (i32)` |
| 172 | `XCmN.uSAh` | func | `(i32) -> (i32)` |
| 173 | `XCmN.OigB` | func | `(i32) -> ()` |
| 174 | `XCmN.lnZX` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `XCmN.Zgtz` | func | `(i32) -> (i32)` |
| 176 | `XCmN.b4zX` | func | `(i32) -> (i32)` |
| 177 | `XCmN.sToG` | func | `(i32 i32) -> (i32)` |
| 178 | `XCmN.xELs` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `XCmN.KnGH` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `XCmN.Sn65` | func | `(i32) -> (i32)` |
| 181 | `XCmN.u2tE` | func | `(i32) -> (i32)` |
| 182 | `XCmN.X8Rs` | func | `(i32) -> (i32)` |
| 183 | `XCmN.Tm1J` | func | `(i32) -> ()` |
| 184 | `XCmN.hQDG` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `XCmN.DKS3` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `XCmN.YNTg` | func | `(i32 i32) -> ()` |
| 187 | `XCmN.hSke` | func | `(i32 i32 i32) -> ()` |
| 188 | `XCmN.kfHF` | func | `(i32 i32) -> ()` |
| 189 | `XCmN.FKx4` | func | `(i32 i32 i32) -> ()` |
| 190 | `XCmN.qVqP` | func | `(i32 i32) -> ()` |
| 191 | `XCmN.geRA` | func | `(i32 i32) -> ()` |
| 192 | `XCmN.nEdv` | func | `(i32 i32) -> ()` |
| 193 | `XCmN.RKmM` | func | `(i32 i32) -> ()` |
| 194 | `XCmN.V5kI` | func | `(i32) -> (i32)` |
| 195 | `XCmN.B0Pp` | func | `(i32 i32) -> (i32)` |
| 196 | `XCmN.UEZQ` | func | `(i32) -> ()` |
| 197 | `XCmN.d5HU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `XCmN.dKi4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `XCmN.qc90` | func | `(i32 i32) -> ()` |
| 200 | `XCmN.KGLA` | func | `(i32 i32) -> ()` |
| 201 | `XCmN.G6j0` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `XCmN.MgE6` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `XCmN.wajy` | func | `(i32 f32) -> ()` |
| 204 | `XCmN.q98O` | func | `(i32 f32) -> ()` |
| 205 | `XCmN.CvAM` | func | `(i32 i32) -> ()` |
| 206 | `XCmN.O2em` | func | `(i32 i32) -> ()` |
| 207 | `XCmN.ZdBn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `XCmN.BDux` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `XCmN.L50d` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `XCmN.yOvJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `XCmN.wRRB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `XCmN.YE1C` | func | `(i32) -> (i32)` |
| 213 | `XCmN.NxcG` | func | `(i32) -> (i32)` |
| 214 | `XCmN.Bz7r` | func | `(i32 i32 i32) -> ()` |
| 215 | `XCmN.CtF7` | func | `(i32 i32 i32) -> ()` |
| 216 | `XCmN.IMm8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `XCmN.FPno` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `XCmN.zIXM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `XCmN.uOGn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `XCmN.cMJb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `XCmN.VfOb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `XCmN.Nnh3` | func | `(i32) -> (i32)` |
| 223 | `XCmN.DugX` | func | `(i32) -> (i32)` |
| 224 | `XCmN.EENV` | func | `(i32 i32) -> ()` |
| 225 | `XCmN.WBXN` | func | `(i32 i32) -> ()` |
| 226 | `XCmN.wRDP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `XCmN.iNnl` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `XCmN.V1UM` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `XCmN.apHn` | func | `(i32) -> (i32)` |
| 230 | `XCmN.YtOh` | func | `(i32) -> (i32)` |
| 231 | `XCmN.ZWEp` | func | `(i32 i32) -> ()` |
| 232 | `XCmN.qKsB` | func | `(i32 i32) -> ()` |
| 233 | `XCmN.QyVY` | func | `(i32 i32 i32) -> ()` |
| 234 | `XCmN.UDQm` | func | `(i32 i32 i32) -> ()` |
| 235 | `XCmN.fxOa` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `XCmN.zeWq` | func | `(i32) -> (i32)` |
| 237 | `XCmN.Nn1q` | func | `(i32) -> (i32)` |
| 238 | `XCmN.KVzV` | func | `(i32 i32) -> ()` |
| 239 | `XCmN.osu8` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `XCmN.F3DQ` | func | `(i32 i32) -> ()` |
| 241 | `XCmN.hS03` | func | `(i32 i32) -> ()` |
| 242 | `XCmN.JRPG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `XCmN.BGtB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `XCmN.Nk4u` | func | `(i32 i32 i32) -> ()` |
| 245 | `XCmN.g04l` | func | `(i32 i32 i32) -> ()` |
| 246 | `XCmN.ACTQ` | func | `(i32 i32) -> ()` |
| 247 | `XCmN.ZbVT` | func | `(i32 i32) -> ()` |
| 248 | `XCmN.UWjw` | func | `(i32 i32) -> ()` |
| 249 | `XCmN.eZSP` | func | `(i32 i32) -> ()` |
| 250 | `XCmN.BwNS` | func | `(i32 i32) -> ()` |
| 251 | `XCmN.FTTL` | func | `(i32 i32) -> ()` |
| 252 | `XCmN.xdVf` | func | `(i32 f32 f32) -> ()` |
| 253 | `XCmN.PPFW` | func | `(i32 f32 f32) -> ()` |
| 254 | `XCmN.MN0e` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `XCmN.wQzY` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `XCmN.ekS6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `XCmN.GiPB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `XCmN.RuhQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `XCmN.Torc` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `XCmN.pwuh` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `XCmN.E1WF` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `XCmN.rj7u` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `XCmN.CiXw` | func | `(i32 i32) -> ()` |
| 264 | `XCmN.FZ3V` | func | `(i32 i32) -> ()` |
| 265 | `XCmN.NpyR` | func | `(i32 i32) -> ()` |
| 266 | `XCmN.PIC8` | func | `(i32 i32) -> ()` |
| 267 | `XCmN.W9cR` | func | `(i32 i32) -> ()` |
| 268 | `XCmN.yi1y` | func | `(i32 i32) -> ()` |
| 269 | `XCmN.YJyN` | func | `(i32 i32) -> ()` |
| 270 | `XCmN.p4x2` | func | `(i32 i32) -> ()` |
| 271 | `XCmN.VWT5` | func | `(i32) -> (i32)` |
| 272 | `XCmN.tGkN` | func | `(i32) -> (i32)` |
| 273 | `XCmN.oMWu` | func | `(i32) -> (i32)` |
| 274 | `XCmN.IJ5n` | func | `(i32) -> (i32)` |
| 275 | `XCmN.oLMI` | func | `(i32) -> ()` |
| 276 | `XCmN.MSfU` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `XCmN.zA2N` | func | `(i32) -> ()` |
| 278 | `XCmN.XPRu` | func | `(i32 i32) -> ()` |
| 279 | `XCmN.AnOM` | func | `(i32) -> ()` |
| 280 | `XCmN.z3a1` | func | `(i32 i32) -> ()` |
| 281 | `XCmN.VRst` | func | `(i32) -> (i32)` |
| 282 | `XCmN.UNXq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `XCmN.F8ZU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `XCmN.Uaw6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `XCmN.g44L` | func | `(i32 i32) -> (i32)` |
| 286 | `XCmN.Lp4L` | func | `(i32 i32) -> (i32)` |
| 287 | `XCmN.pJ1G` | func | `(i32 i32) -> (i32)` |
| 288 | `XCmN.Fk8F` | func | `(f64) -> (i32)` |
| 289 | `XCmN.TolH` | func | `(i32 i32) -> (i32)` |
| 290 | `XCmN.PqMj` | func | `(i32 i32) -> (i32)` |

## Exports

184 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `hYdL` | func | 2773 | `(i32) -> (i32)` |
| `ux5x` | func | 3341 | `() -> (i32 i32)` |
| `z2jj` | func | 1636 | `(i32 i32) -> (i32)` |
| `NiWE` | func | 1648 | `(i32 i32) -> (i32)` |
| `fTop` | func | 2662 | `(i32) -> (i32)` |
| `OlOX` | func | 1363 | `(i32) -> (i32)` |
| `irQh` | func | 1732 | `(i32 f64 f64 f64) -> (i32)` |
| `t2AA` | func | 603 | `(i32 i32 i32) -> (i32)` |
| `NDpq` | func | 2258 | `(i32 i32) -> ()` |
| `zfqK` | func | 3315 | `(i32 i32) -> (i32 i32)` |
| `mqKn` | func | 2383 | `(i32 i32) -> (i32)` |
| `kCFr` | func | 1196 | `(i32 i32) -> ()` |
| `tMAN` | func | 3510 | `() -> (i32)` |
| `ZSvV` | func | 2742 | `(i32) -> (i32)` |
| `HV0X` | func | 3339 | `() -> (i32 i32)` |
| `DB2G` | func | 3326 | `(i32) -> (i32 i32)` |
| `uA3S` | func | 785 | `(i32 i32 i32 i32) -> (i32)` |
| `pkrV` | func | 1705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `q7GP` | func | 2754 | `(i32) -> (i32)` |
| `VHGV` | func | 1812 | `(i32) -> ()` |
| `akF7` | func | 2841 | `(i32) -> ()` |
| `c432` | func | 2579 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SYzE` | func | 3324 | `(i32) -> (i32 i32)` |
| `HiyV` | func | 3329 | `(i32) -> (i32 i32)` |
| `K9iM` | func | 3319 | `(i32 i32) -> (i32 i32)` |
| `V6aN` | func | 1762 | `(i32 i32 i32 i32 i32) -> ()` |
| `FbKG` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `r3AW` | func | 3282 | `(i32 i32 i32 i32) -> (i32)` |
| `miCO` | func | 3326 | `(i32) -> (i32 i32)` |
| `xWIK` | func | 2440 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EVee` | func | 3340 | `() -> (i32 i32)` |
| `HNcl` | func | 2070 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `bjVb` | func | 3451 | `(i32) -> ()` |
| `cgjW` | func | 2558 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `E4uu` | func | 3325 | `(i32) -> (i32 i32)` |
| `X35l` | func | 2366 | `(i32 i32) -> ()` |
| `av6h` | func | 1779 | `(i32 i32 i32 i32) -> (i32)` |
| `zy6h` | func | 3327 | `(i32) -> (i32 i32)` |
| `MnwW` | func | 3123 | `(i32) -> (i32)` |
| `NdPH` | func | 757 | `(i32 i32) -> (i32)` |
| `X4Cr` | func | 1399 | `(i32) -> ()` |
| `qqnc` | func | 926 | `(i32 i32) -> (i32)` |
| `ZR31` | func | 2806 | `(i32 i32) -> ()` |
| `Y2AU` | func | 3500 | `(i32) -> ()` |
| `sbap` | func | 2584 | `(i32 i32) -> (i32)` |
| `OJ4V` | func | 1686 | `(i32 i32 i32 i32) -> (i32)` |
| `Ypcg` | func | 3254 | `() -> ()` |
| `yFlW` | func | 1386 | `(i32) -> (i32)` |
| `COBw` | func | 419 | `(i32 f64 i32) -> (i32)` |
| `rRJM` | func | 2049 | `(i32 i32) -> ()` |
| `QRrc` | func | 3365 | `(i32 i32 i32 i32) -> ()` |
| `vmpT` | func | 1560 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Yre0` | func | 1728 | `(i32 i32) -> ()` |
| `BxmJ` | func | 2945 | `(i32 i32 i32) -> (i32)` |
| `p3mB` | func | 993 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IGvt` | func | 2285 | `(i32 i32 f64) -> ()` |
| `oaVp` | func | 2734 | `(i32) -> (i32)` |
| `JbUw` | func | 3375 | `(i32 i32 i32) -> ()` |
| `JBgi` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `VDSJ` | func | 3433 | `(i32 i32 i32) -> ()` |
| `pc5K` | func | 1309 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `oCbs` | func | 2716 | `(i32) -> (i32)` |
| `O1Eu` | func | 2753 | `(i32 i32) -> ()` |
| `k9ne` | func | 3096 | `(i32) -> ()` |
| `r100` | func | 2587 | `(i32 i32) -> (i32)` |
| `SZ5K` | func | 2763 | `(i32) -> (i32)` |
| `hdyT` | func | 3443 | `() -> ()` |
| `Ighi` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `E47V` | func | 2220 | `(i32 f64) -> (i32)` |
| `vRgQ` | func | 3308 | `(i32 i32 i32) -> (i32 i32)` |
| `Yqgz` | func | 1404 | `(i32 i32) -> (i32)` |
| `mrXl` | func | 2775 | `(i32) -> (i32)` |
| `xwtr` | func | 2737 | `(i32) -> (i32)` |
| `FdXP` | func | 968 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `PVrY` | func | 2736 | `(i32) -> (i32)` |
| `WB8g` | func | 3524 | `() -> (i32)` |
| `ZPOL` | func | 3525 | `() -> (i32)` |
| `dmvE` | func | 1975 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Etj8` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `nybs` | func | 2076 | `(i32) -> ()` |
| `RiqV` | func | 710 | `(i32 i32) -> (i32)` |
| `yWUd` | func | 3323 | `(i32) -> (i32 i32)` |
| `Pdnu` | func | 3314 | `(i32 i32) -> (i32 i32)` |
| `TgzN` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sQ1F` | func | 3307 | `(i32 i32 i32) -> (i32 i32)` |
| `HrWT` | func | 2931 | `(i32 i32) -> ()` |
| `mQSK` | func | 807 | `(i32 i32 i32) -> (i32)` |
| `dQno` | func | 1919 | `(i32 i32) -> (i32)` |
| `tz8V` | func | 2415 | `(i32 i32) -> (i32)` |
| `bjho` | func | 746 | `(i32) -> (i32)` |
| `U464` | func | 2533 | `(i32 i32) -> ()` |
| `e4ja` | func | 2618 | `(i32 i32) -> (i32)` |
| `UfIW` | func | 1378 | `(i32) -> (i32)` |
| `VHub` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `PW4a` | func | 2061 | `(i32 i32) -> (i32)` |
| `pjVX` | func | 1994 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `k9lQ` | func | 3494 | `() -> (f64)` |
| `JIYJ` | func | 3318 | `(i32 i32) -> (i32 i32)` |
| `B9Ut` | func | 1662 | `(i32 i32 i32) -> (i32)` |
| `sJaa` | func | 2748 | `(i32 i32) -> ()` |
| `i7he` | func | 2152 | `(i32 i32 i32 i32) -> ()` |
| `cxXf` | func | 2765 | `(i32 i32) -> (i32)` |
| `emb8` | func | 2192 | `(i32 i32) -> ()` |
| `SMAv` | func | 2585 | `(i32 i32) -> (i32)` |
| `EaCR` | global | 1 | `` |
| `STA7` | func | 2505 | `(i32 i32) -> ()` |
| `cqtx` | func | 1988 | `(i32 f64) -> (f64)` |
| `ilWv` | func | 2733 | `(i32) -> (f64)` |
| `OyNL` | func | 1604 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cmut` | func | 2663 | `(i32 i32 f64) -> ()` |
| `jPH2` | func | 2735 | `(i32) -> (i32)` |
| `BKWw` | func | 2739 | `(i32) -> (i32)` |
| `jnJu` | func | 2372 | `(i32 f64) -> (i32)` |
| `T4mv` | func | 3512 | `() -> (i32)` |
| `aWTH` | func | 3313 | `(i32 i32) -> (i32 i32)` |
| `VB7t` | func | 2682 | `(i32) -> (i32)` |
| `SK9s` | func | 3317 | `(i32 i32) -> (i32 i32)` |
| `qOru` | func | 3499 | `(i32) -> (i32)` |
| `Q6Wm` | func | 2129 | `(i32) -> (i32)` |
| `DITh` | func | 1342 | `(i32 i32 i32) -> ()` |
| `PGou` | func | 3442 | `(i32) -> ()` |
| `Daef` | func | 3276 | `(i32 i32) -> (i32)` |
| `Cizd` | func | 2728 | `() -> (i32)` |
| `uFUH` | func | 745 | `(f64) -> (f64)` |
| `cW2H` | func | 1904 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `snsZ` | func | 2752 | `(i32) -> (i32)` |
| `zzjZ` | func | 1446 | `(i32 i32 i32) -> (i32)` |
| `RhYC` | func | 2776 | `(i32 i32) -> ()` |
| `nO2i` | func | 1618 | `(i32 i32) -> (i32)` |
| `bJFs` | func | 1987 | `() -> (i32)` |
| `GTNk` | func | 1520 | `(i32 i32) -> (i32)` |
| `y243` | func | 3085 | `(i32) -> (i32)` |
| `XWdF` | func | 3288 | `(i32 i32) -> ()` |
| `nD0M` | global | 2 | `` |
| `pgxq` | func | 1898 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UK57` | func | 3402 | `() -> (i32)` |
| `EIH8` | func | 2151 | `(i32) -> (i32)` |
| `Q5Rq` | func | 1716 | `(i32 i32) -> (i32)` |
| `bL2f` | func | 2749 | `(i32) -> ()` |
| `nTJo` | func | 2750 | `(i32 i32 i32) -> (i32)` |
| `NrV2` | func | 1195 | `(i32 i32) -> (i32)` |
| `Penu` | func | 2586 | `(i32 i32) -> (i32)` |
| `exAp` | func | 1855 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `OOCM` | func | 1652 | `(i32 f64) -> (f64)` |
| `pnke` | func | 2774 | `(i32) -> (i32)` |
| `e2zD` | func | 2015 | `(i32 i32 i32 i32) -> (i32)` |
| `h7pE` | func | 2633 | `(i32 i32 i32 i32) -> (i32)` |
| `bFKq` | func | 1310 | `(i32 i32 i32 i32) -> (i32)` |
| `ltaa` | func | 1563 | `() -> (i32)` |
| `UfNY` | func | 2259 | `(i32 i32) -> (i32)` |
| `si4Z` | func | 3061 | `(i32) -> (i32)` |
| `umE1` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `u87Z` | func | 3316 | `(i32 i32) -> (i32 i32)` |
| `Dxnw` | func | 2943 | `(i32 i32) -> ()` |
| `JIFO` | func | 908 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Vuzi` | func | 2041 | `(i32 i32 f64 f64 f64) -> ()` |
| `hfgF` | func | 2715 | `(i32 i32) -> ()` |
| `ag15` | func | 3054 | `(i32) -> (i32)` |
| `bcEX` | func | 2502 | `(i32 i32 i32 i32 i32) -> ()` |
| `lK2j` | func | 2237 | `(i32 f64 f64 f64) -> (i32)` |
| `uZ5X` | func | 2860 | `(i32 i32) -> ()` |
| `dsDo` | func | 1649 | `(i32 i32) -> (i32)` |
| `H1IZ` | func | 3453 | `(i32) -> ()` |
| `UkSh` | func | 950 | `(i32 i32) -> (i32)` |
| `sfeC` | func | 3143 | `(i32) -> (f64)` |
| `memory` | memory | 0 | `` |
| `Fu9Z` | func | 1608 | `(i32 i32 i32 i32) -> (i32)` |
| `Sq75` | func | 1431 | `(i32 i32) -> (i32)` |
| `mbso` | func | 621 | `(i32 i32) -> (i32)` |
| `Pjcz` | func | 2822 | `(i32) -> ()` |
| `zZoZ` | func | 722 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `drrC` | func | 2740 | `(i32) -> (i32)` |
| `tIiH` | func | 2764 | `(i32 i32) -> (i32)` |
| `Nv4s` | func | 2741 | `(i32) -> (i32)` |
| `mvgT` | func | 2344 | `(i32) -> (i32)` |
| `RepF` | func | 3075 | `(i32) -> (i32)` |
| `TT6O` | func | 2751 | `(i32) -> (i32)` |
| `mAAy` | func | 3376 | `(i32 i32) -> ()` |
| `kb1Q` | func | 2738 | `(i32) -> (i32)` |
| `kAJI` | func | 3328 | `(i32) -> (i32 i32)` |
| `UoIC` | func | 2466 | `(i32 f64) -> (i32)` |
| `YGtn` | func | 2640 | `(i32) -> (f64)` |
| `piRl` | func | 2861 | `() -> (i32)` |
| `KyoK` | func | 951 | `(i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 814 · max 814
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245960, `i32` = i32.const 2246660

## Functions

- 3,244 bodies · 4,549,084 code bytes · avg 1.4 KB
- instruction scan: 3,244 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 117 |
| <= 128 bytes | 271 |
| <= 256 bytes | 411 |
| <= 512 bytes | 782 |
| <= 1024 bytes | 655 |
| <= 2048 bytes | 456 |
| <= 4096 bytes | 203 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 20,759 | 9,870 | local.get×2830, i32.const×1204, local.set×570, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 95 | 19,795 | 8,768 | local.get×2355, i32.const×1524, local.set×490, end×405, call×328 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 75 | 31,700 | 14,456 | local.get×3909, i32.const×1763, local.set×788, i32.load×745, end×675 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 236 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1770 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2231 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2681 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3187 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3188 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3212 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 606,552 |
| `i32.const` | 254,878 |
| `local.tee` | 110,238 |
| `local.set` | 106,830 |
| `i32.load` | 104,061 |
| `i32.add` | 97,439 |
| `end` | 89,223 |
| `br_if` | 73,531 |
| `i32.store` | 51,643 |
| `block` | 41,993 |
| `i64.store` | 36,958 |
| `i64.const` | 36,373 |
| `if` | 34,086 |
| `call` | 33,077 |
| `i64.load` | 27,107 |
| `i32.sub` | 26,848 |
| `br` | 26,278 |
| `i32.eqz` | 22,469 |
| `i32.and` | 19,270 |
| `select` | 19,183 |
| `i32.shl` | 18,395 |
| `i32.load8_u` | 18,236 |
| `i32.ne` | 18,194 |
| `i32.eq` | 16,128 |
| `i32.store8` | 14,245 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,244/3,244 (degraded: 0)
