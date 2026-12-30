# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `sc9uua.5741bbec` · analyzed 2026-12-30T21:02:10+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.fc91870492307846ef7b.wasm
> 6,946,579 bytes (6.6 MB) · sha256 `08abfb1b89cb5fe1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,945,762 → 6,946,579 bytes (+817)
- data bytes 2,110,762 → 2,111,571
- name-section module id `3e01fc2c4288936e.12196` → `18b4c154a38173d2.12196` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/189 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,409 / 310 |
| Exports / imports | 189 / 311 |
| Code bytes (function bodies) | 4,757,148 (4.5 MB) |
| Total local variables | 36,216 |
| Instructions (scanable bodies) | 2,224,997 |
| Data segments / bytes | 7,365 / 2,111,571 |
| Element segments / entries | 1 / 840 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `18b4c154a38173d2.12196` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,709 | 199 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,481 | 3409 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,513 | 189 |
| 9 | element | 1,687 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,763,419 | 3409 |
| 11 | data | 2,170,927 | 7365 |
| 0 | custom:name | 30 | — |

## Types

199 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `bxHc.cz5J` | memory | `[128..14648]` |
| 0 | `bxHc.MTxg` | func | `(i32) -> (f64)` |
| 1 | `bxHc.cwUc` | func | `(i32 i32) -> (i32)` |
| 2 | `bxHc.ZHuk` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `bxHc.JFgU` | func | `(i32) -> ()` |
| 4 | `bxHc.D3hd` | func | `(i32) -> (i32)` |
| 5 | `bxHc.MDp8` | func | `(i32 i32 i32) -> ()` |
| 6 | `bxHc.OfBq` | func | `(i32) -> (i32)` |
| 7 | `bxHc.xW77` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `bxHc.KgL6` | func | `(i32) -> (i32)` |
| 9 | `bxHc.JH6M` | func | `(i32 i32) -> ()` |
| 10 | `bxHc.j6Fx` | func | `(i32 i32) -> ()` |
| 11 | `bxHc.MZ6M` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `bxHc.acts` | func | `(i32 i32) -> (i32)` |
| 13 | `bxHc.RAF4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `bxHc.D21T` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `bxHc.GDAq` | func | `(i32) -> (i32)` |
| 16 | `bxHc.yqGq` | func | `(i32 i32) -> (i32)` |
| 17 | `bxHc.VfPR` | func | `(i32 i32) -> (i32)` |
| 18 | `bxHc.s1QW` | func | `(i32 i32) -> ()` |
| 19 | `bxHc.AmWi` | func | `(i32) -> (i32)` |
| 20 | `bxHc.M5Z5` | func | `(i32) -> (i32)` |
| 21 | `bxHc.ycsp` | func | `(i32) -> (i32)` |
| 22 | `bxHc.w8qF` | func | `(i32) -> (i32)` |
| 23 | `bxHc.dD8z` | func | `(i32) -> ()` |
| 24 | `bxHc.zrw1` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `bxHc.p7Ij` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `bxHc.hllh` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `bxHc.WyQe` | func | `(i32) -> ()` |
| 28 | `bxHc.k9MM` | func | `(i32 i32) -> ()` |
| 29 | `bxHc.koWJ` | func | `(i32 i32) -> ()` |
| 30 | `bxHc.AiER` | func | `(i32 i32) -> (i32)` |
| 31 | `bxHc.DAkn` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `bxHc.at3b` | func | `(i32) -> (i32)` |
| 33 | `bxHc.WaZ3` | func | `(i32 i32) -> ()` |
| 34 | `bxHc.sBOX` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `bxHc.hfDM` | func | `(i32) -> (i32)` |
| 36 | `bxHc.xoSJ` | func | `(i32) -> (i32)` |
| 37 | `bxHc.FaWX` | func | `(i32) -> (i32)` |
| 38 | `bxHc.QqCV` | func | `() -> (f64)` |
| 39 | `bxHc.Bfo4` | func | `(i32 i32) -> (i32)` |
| 40 | `bxHc.LEWw` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `bxHc.K1X7` | func | `(i32) -> (i32)` |
| 42 | `bxHc.vYcg` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `bxHc.N0XX` | func | `(i32) -> (i32)` |
| 44 | `bxHc.fkM2` | func | `(i32 i32) -> ()` |
| 45 | `bxHc.fA84` | func | `(i32 i32) -> (i32)` |
| 46 | `bxHc.mHTL` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `bxHc.hfzF` | func | `(i32) -> (i32)` |
| 48 | `bxHc.wBh9` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `bxHc.G8Io` | func | `(i32) -> ()` |
| 50 | `bxHc.w4Rv` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `bxHc.cCJK` | func | `() -> (i32)` |
| 52 | `bxHc.ieUu` | func | `(i32) -> (i32)` |
| 53 | `bxHc.vuGc` | func | `(i32 i32 i32) -> ()` |
| 54 | `bxHc.foNM` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `bxHc.crpw` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `bxHc.HDqW` | func | `(i32 i32) -> ()` |
| 57 | `bxHc.xMqJ` | func | `(i32 i32) -> ()` |
| 58 | `bxHc.GPuH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `bxHc.PpmT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `bxHc.Q5oP` | func | `(i32 f32 f32) -> ()` |
| 61 | `bxHc.fN5r` | func | `(i32 f32 f32) -> ()` |
| 62 | `bxHc.RVxg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `bxHc.QRY9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `bxHc.sUep` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `bxHc.qVQI` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `bxHc.DilE` | func | `(i32 i32 i32) -> ()` |
| 67 | `bxHc.dBDa` | func | `(i32 i32 i32) -> ()` |
| 68 | `bxHc.TswS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `bxHc.hk5T` | func | `(i32 i32 i32) -> ()` |
| 70 | `bxHc.Egjf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `bxHc.UvhX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `bxHc.a3B0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `bxHc.QeFd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `bxHc.dWcO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `bxHc.B9pK` | func | `(i32) -> (i32)` |
| 76 | `bxHc.lAgn` | func | `(i32) -> ()` |
| 77 | `bxHc.Ezk8` | func | `(i32) -> ()` |
| 78 | `bxHc.TTtC` | func | `(i32) -> ()` |
| 79 | `bxHc.FaAJ` | func | `(i32 i32) -> (i32)` |
| 80 | `bxHc.Zt04` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `bxHc.MHQj` | func | `(i32 i32 i32) -> ()` |
| 82 | `bxHc.VQIc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `bxHc.al05` | func | `() -> (f64)` |
| 84 | `bxHc.g8Vo` | func | `() -> (f64)` |
| 85 | `bxHc.SqXD` | func | `(i32 i32) -> ()` |
| 86 | `bxHc.WF67` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `bxHc.kUkY` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `bxHc.rPIJ` | func | `(i32 i32 i32) -> ()` |
| 89 | `bxHc.La3v` | func | `(i32 i32 i32) -> ()` |
| 90 | `bxHc.ZuHK` | func | `(i32 i32) -> ()` |
| 91 | `bxHc.Htm2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `bxHc.JiGq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `bxHc.fb5t` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `bxHc.KwOw` | func | `(i32 i32) -> ()` |
| 95 | `bxHc.Z0yU` | func | `(i32 i32) -> ()` |
| 96 | `bxHc.euIi` | func | `(i32) -> (i32)` |
| 97 | `bxHc.pLJO` | func | `(i32 i32 i32) -> ()` |
| 98 | `bxHc.FSdF` | func | `(i32 i32 i32) -> ()` |
| 99 | `bxHc.FMjV` | func | `(i32) -> (i32)` |
| 100 | `bxHc.N88o` | func | `(i32) -> (i32)` |
| 101 | `bxHc.IUr4` | func | `(i32 i32) -> ()` |
| 102 | `bxHc.pDFZ` | func | `(i32 i32) -> ()` |
| 103 | `bxHc.YSDA` | func | `(i32 i32) -> ()` |
| 104 | `bxHc.FPgt` | func | `(i32 i32) -> ()` |
| 105 | `bxHc.CRbI` | func | `(i32 i32 i32) -> ()` |
| 106 | `bxHc.WHYW` | func | `(i32 i32 i32) -> ()` |
| 107 | `bxHc.cPgX` | func | `(i32 i32 f32) -> ()` |
| 108 | `bxHc.fnXq` | func | `(i32 i32 f32) -> ()` |
| 109 | `bxHc.bzVw` | func | `(i32 i32 i32) -> ()` |
| 110 | `bxHc.Wadi` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `bxHc.D9PG` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `bxHc.qQsh` | func | `(i32 i32) -> ()` |
| 113 | `bxHc.jMi0` | func | `(i32 i32) -> ()` |
| 114 | `bxHc.JT6M` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `bxHc.Xymj` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `bxHc.MYq0` | func | `(i32 i32 i32) -> ()` |
| 117 | `bxHc.bdHO` | func | `(i32 i32 i32) -> ()` |
| 118 | `bxHc.qtos` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `bxHc.tvOt` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `bxHc.ghBb` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `bxHc.A9yV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `bxHc.n8zH` | func | `(i32 i32) -> ()` |
| 123 | `bxHc.EjIn` | func | `(i32 i32) -> ()` |
| 124 | `bxHc.AUra` | func | `(i32 i32) -> (i32)` |
| 125 | `bxHc.KsFJ` | func | `(i32 i32) -> (i32)` |
| 126 | `bxHc.jVib` | func | `(i32) -> (i32)` |
| 127 | `bxHc.S9mS` | func | `(i32) -> (i32)` |
| 128 | `bxHc.TyQS` | func | `(i32 i32) -> ()` |
| 129 | `bxHc.GBfv` | func | `(i32 i32) -> ()` |
| 130 | `bxHc.ZYuX` | func | `(i32) -> (i32)` |
| 131 | `bxHc.Vttg` | func | `(i32) -> (i32)` |
| 132 | `bxHc.a6wR` | func | `(i32) -> (i32)` |
| 133 | `bxHc.NV85` | func | `(i32 i32) -> ()` |
| 134 | `bxHc.sFFp` | func | `(i32 i32) -> ()` |
| 135 | `bxHc.WVRS` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `bxHc.yoXZ` | func | `(i32 i32 i32) -> ()` |
| 137 | `bxHc.bRnM` | func | `(i32 i32 i32) -> ()` |
| 138 | `bxHc.EZSL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `bxHc.B2Ll` | func | `(i32 i32) -> ()` |
| 140 | `bxHc.hsrv` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `bxHc.p0c5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `bxHc.uSy2` | func | `(i32) -> ()` |
| 143 | `bxHc.lfSy` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `bxHc.HQhY` | func | `(i32 i32 i32) -> ()` |
| 145 | `bxHc.xdSu` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `bxHc.As65` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `bxHc.Ica0` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `bxHc.QbrW` | func | `(i32 i32) -> ()` |
| 149 | `bxHc.FVIz` | func | `(i32) -> (i32)` |
| 150 | `bxHc.LY5E` | func | `(i32 i32) -> ()` |
| 151 | `bxHc.pqP1` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `bxHc.QiCL` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `bxHc.wGKb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `bxHc.jqnE` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `bxHc.k4Jh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `bxHc.UF5x` | func | `(i32 i32) -> ()` |
| 157 | `bxHc.iDy4` | func | `(i32 i32) -> ()` |
| 158 | `bxHc.Nt3m` | func | `(i32 i32) -> ()` |
| 159 | `bxHc.wJ9D` | func | `(i32 i32) -> ()` |
| 160 | `bxHc.L5JP` | func | `(i32) -> (i32)` |
| 161 | `bxHc.mF8I` | func | `(i32) -> (i32)` |
| 162 | `bxHc.iSXw` | func | `(i32) -> (i32)` |
| 163 | `bxHc.mXXc` | func | `(i32) -> (i32)` |
| 164 | `bxHc.TfSH` | func | `(i32) -> (i32)` |
| 165 | `bxHc.YmDh` | func | `(i32) -> (i32)` |
| 166 | `bxHc.LyhI` | func | `() -> (i32)` |
| 167 | `bxHc.gm3I` | func | `() -> (i32)` |
| 168 | `bxHc.TgCI` | func | `() -> (i32)` |
| 169 | `bxHc.YQJb` | func | `() -> (i32)` |
| 170 | `bxHc.p1In` | func | `(i32 i32) -> (i32)` |
| 171 | `bxHc.WQZd` | func | `(i32) -> ()` |
| 172 | `bxHc.xUcW` | func | `(i32 i32) -> (i32)` |
| 173 | `bxHc.UGL2` | func | `(i32) -> (i32)` |
| 174 | `bxHc.Puqg` | func | `(i32) -> (i32)` |
| 175 | `bxHc.iLeI` | func | `(i32 i32) -> ()` |
| 176 | `bxHc.Qatm` | func | `(i32) -> (i32)` |
| 177 | `bxHc.snVM` | func | `(i32 i32) -> ()` |
| 178 | `bxHc.G1oC` | func | `(i32) -> (i32)` |
| 179 | `bxHc.vdwg` | func | `(i32) -> (i32)` |
| 180 | `bxHc.JSj6` | func | `(i32) -> ()` |
| 181 | `bxHc.VBqb` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `bxHc.UhWj` | func | `(i32) -> (i32)` |
| 183 | `bxHc.aLdY` | func | `(i32) -> (i32)` |
| 184 | `bxHc.dz4k` | func | `(i32 i32) -> (i32)` |
| 185 | `bxHc.armx` | func | `(i32) -> ()` |
| 186 | `bxHc.lWmi` | func | `(i32) -> (i32)` |
| 187 | `bxHc.gopp` | func | `(i32 i32) -> (i32)` |
| 188 | `bxHc.Dz3E` | func | `() -> (i32)` |
| 189 | `bxHc.XSLl` | func | `(i32 i32) -> (i32)` |
| 190 | `bxHc.xiOD` | func | `(i32 i32) -> ()` |
| 191 | `bxHc.YsrV` | func | `(i32 i32) -> ()` |
| 192 | `bxHc.NPam` | func | `(i32 i32) -> ()` |
| 193 | `bxHc.I6K6` | func | `(i32 i32) -> ()` |
| 194 | `bxHc.ogSQ` | func | `(i32 i32 i32) -> ()` |
| 195 | `bxHc.TRNe` | func | `(i32 i32 i32) -> ()` |
| 196 | `bxHc.UdEt` | func | `(i32 i32) -> ()` |
| 197 | `bxHc.vC8o` | func | `(i32 i32) -> ()` |
| 198 | `bxHc.sJ7U` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `bxHc.K9sX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `bxHc.hgTi` | func | `(i32 i32) -> ()` |
| 201 | `bxHc.YUFE` | func | `(i32 i32) -> ()` |
| 202 | `bxHc.e9sp` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `bxHc.KBbY` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `bxHc.qpW1` | func | `(i32 f32) -> ()` |
| 205 | `bxHc.cIQq` | func | `(i32 f32) -> ()` |
| 206 | `bxHc.VdrG` | func | `(i32 i32) -> ()` |
| 207 | `bxHc.Y2qJ` | func | `(i32 i32) -> ()` |
| 208 | `bxHc.JEMU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `bxHc.xJkh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `bxHc.MoT7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `bxHc.tHWP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `bxHc.zLhB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `bxHc.hHU9` | func | `(i32) -> (i32)` |
| 214 | `bxHc.O3p0` | func | `(i32) -> (i32)` |
| 215 | `bxHc.SrrG` | func | `(i32 i32 i32) -> ()` |
| 216 | `bxHc.NR2K` | func | `(i32 i32 i32) -> ()` |
| 217 | `bxHc.kIPn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `bxHc.RGKl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `bxHc.T1CD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `bxHc.bJkS` | func | `(i32) -> (i32)` |
| 221 | `bxHc.HMPk` | func | `(i32) -> (i32)` |
| 222 | `bxHc.brhH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `bxHc.BQKY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `bxHc.xvc9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `bxHc.Nmoz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `bxHc.uk7w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `bxHc.X1if` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `bxHc.agYG` | func | `(i32) -> (i32)` |
| 229 | `bxHc.N8VJ` | func | `(i32) -> (i32)` |
| 230 | `bxHc.td5o` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `bxHc.ZH8M` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `bxHc.f2g6` | func | `(i32 i32 i32) -> ()` |
| 233 | `bxHc.kqyV` | func | `(i32 i32 i32) -> ()` |
| 234 | `bxHc.FNmN` | func | `(i32 i32) -> ()` |
| 235 | `bxHc.xGHx` | func | `(i32 i32) -> ()` |
| 236 | `bxHc.zhuv` | func | `(i32 i32) -> ()` |
| 237 | `bxHc.giJB` | func | `(i32 i32) -> ()` |
| 238 | `bxHc.lClf` | func | `(i32 i32) -> ()` |
| 239 | `bxHc.ShO5` | func | `(i32 i32) -> ()` |
| 240 | `bxHc.VwOo` | func | `(i32 f32 f32) -> ()` |
| 241 | `bxHc.CaBS` | func | `(i32 f32 f32) -> ()` |
| 242 | `bxHc.ndkO` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `bxHc.IklV` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `bxHc.sFHN` | func | `(i32 i32 i32) -> ()` |
| 245 | `bxHc.cUAY` | func | `(i32 i32) -> ()` |
| 246 | `bxHc.aV1u` | func | `(i32 i32) -> ()` |
| 247 | `bxHc.WFNL` | func | `(i32 i32 i32) -> ()` |
| 248 | `bxHc.zIF4` | func | `(i32 i32 i32) -> ()` |
| 249 | `bxHc.BJpg` | func | `(i32 i32 i32) -> ()` |
| 250 | `bxHc.QGRX` | func | `(i32 i32 i32) -> ()` |
| 251 | `bxHc.x6nw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `bxHc.dCD0` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `bxHc.IWEk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `bxHc.dIPt` | func | `(i32 i32 i32) -> ()` |
| 255 | `bxHc.LaRu` | func | `(i32 i32 i32) -> ()` |
| 256 | `bxHc.tkCF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `bxHc.QPrL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `bxHc.mDYu` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `bxHc.sQQH` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `bxHc.SZzE` | func | `(i32) -> (i32)` |
| 261 | `bxHc.RFDA` | func | `(i32) -> (i32)` |
| 262 | `bxHc.mg79` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `bxHc.XVIU` | func | `(i32 i32) -> ()` |
| 264 | `bxHc.C2Fg` | func | `(i32 i32) -> ()` |
| 265 | `bxHc.HjRn` | func | `(i32 i32) -> (i32)` |
| 266 | `bxHc.e3ho` | func | `(i32 i32) -> (i32)` |
| 267 | `bxHc.Pshf` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `bxHc.hIia` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `bxHc.ddTD` | func | `(i32 i32) -> ()` |
| 270 | `bxHc.TVFM` | func | `(i32 i32) -> ()` |
| 271 | `bxHc.mNNa` | func | `(i32) -> (i32)` |
| 272 | `bxHc.n01s` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `bxHc.vP0h` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `bxHc.sgNL` | func | `(i32) -> ()` |
| 275 | `bxHc.gOgf` | func | `(i32 i32) -> ()` |
| 276 | `bxHc.B8I4` | func | `(i32 i32) -> ()` |
| 277 | `bxHc.b4FS` | func | `(i32 i32) -> ()` |
| 278 | `bxHc.p6Zl` | func | `(i32 i32) -> ()` |
| 279 | `bxHc.nAPR` | func | `(i32 i32) -> ()` |
| 280 | `bxHc.JmIi` | func | `(i32 i32) -> ()` |
| 281 | `bxHc.FRiP` | func | `(i32 i32) -> ()` |
| 282 | `bxHc.pHMS` | func | `(i32 i32) -> ()` |
| 283 | `bxHc.MxIU` | func | `(i32) -> (i32)` |
| 284 | `bxHc.vaLV` | func | `(i32) -> (i32)` |
| 285 | `bxHc.YzLg` | func | `(i32) -> (i32)` |
| 286 | `bxHc.AG8A` | func | `(i32) -> (i32)` |
| 287 | `bxHc.bJAi` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `bxHc.s1g2` | func | `(i32) -> ()` |
| 289 | `bxHc.wpci` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `bxHc.juxR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `bxHc.AAnI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `bxHc.rIzh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `bxHc.AWky` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `bxHc.iU6e` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `bxHc.dXSE` | func | `(i32 i32) -> ()` |
| 296 | `bxHc.llkU` | func | `(i32) -> ()` |
| 297 | `bxHc.FyZ8` | func | `(i32 i32) -> ()` |
| 298 | `bxHc.tBhx` | func | `(i32) -> (i32)` |
| 299 | `bxHc.FJwz` | func | `(i32 i32) -> (i32)` |
| 300 | `bxHc.RHV0` | func | `(i32 i32) -> (i32)` |
| 301 | `bxHc.rz9l` | func | `(i32 i32) -> (i32)` |
| 302 | `bxHc.Q7x5` | func | `(f64) -> (i32)` |
| 303 | `bxHc.K0NS` | func | `(i32 i32) -> (i32)` |
| 304 | `bxHc.xZO5` | func | `(i32 i32) -> (i32)` |
| 305 | `bxHc.b4g0` | func | `(i32 i32) -> (i32)` |
| 306 | `bxHc.eC7n` | func | `(i32 i32) -> (i32)` |
| 307 | `bxHc.FXCE` | func | `(i32 i32) -> (i32)` |
| 308 | `bxHc.Aio7` | func | `(i32 i32) -> (i32)` |
| 309 | `bxHc.n9zy` | func | `(i32 i32) -> (i32)` |

## Exports

189 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `xdR3` | func | 2872 | `(i32) -> (i32)` |
| `L1uf` | func | 3615 | `(i32 i32 i32) -> ()` |
| `QLdf` | func | 3633 | `(i32) -> ()` |
| `N2j1` | func | 962 | `(i32 i32) -> (i32)` |
| `CKUZ` | func | 634 | `(i32 i32 i32) -> (i32)` |
| `PiKj` | func | 1445 | `(i32) -> (i32)` |
| `ayl9` | func | 2163 | `(i32 i32) -> ()` |
| `ta5C` | func | 1501 | `(i32 i32) -> (i32)` |
| `tcXC` | func | 2128 | `(i32 i32 i32 i32) -> (i32)` |
| `ZREY` | func | 3521 | `() -> (i32 i32)` |
| `kLlm` | func | 2792 | `(i32 i32 f64) -> ()` |
| `n1Xo` | func | 1471 | `(i32 i32) -> (i32)` |
| `SBGH` | func | 3486 | `(i32 i32) -> (i32 i32)` |
| `e3xx` | func | 2904 | `(i32) -> (i32)` |
| `odQL` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `igA9` | func | 2003 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `a5gs` | func | 1365 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `vNjZ` | func | 777 | `(i32) -> (i32)` |
| `fH4B` | func | 1426 | `(i32) -> (i32)` |
| `xGby` | func | 1795 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rlNa` | global | 2 | `` |
| `mfoE` | func | 2026 | `(i32 i32) -> (i32)` |
| `j1d1` | func | 1684 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZUOo` | func | 1643 | `() -> (i32)` |
| `qOl9` | func | 2492 | `(i32 f64) -> (i32)` |
| `nuYW` | func | 3520 | `() -> (i32 i32)` |
| `CLhI` | func | 3445 | `(i32 i32) -> (i32)` |
| `qVEd` | func | 3460 | `(i32) -> (i32)` |
| `wGxV` | func | 3501 | `(i32) -> (i32 i32)` |
| `p08W` | func | 3506 | `(i32) -> (i32 i32)` |
| `qs2L` | func | 1954 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `CUry` | func | 2875 | `(i32) -> (i32)` |
| `F97G` | func | 1564 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `zBpL` | func | 2463 | `(i32) -> (i32)` |
| `in3U` | func | 818 | `(i32 i32 i32 i32) -> (i32)` |
| `I3C6` | func | 1689 | `(i32 i32 i32 i32) -> (i32)` |
| `kmSB` | func | 2708 | `(i32 i32) -> (i32)` |
| `pWxh` | func | 2746 | `(i32 i32) -> (i32)` |
| `VsdQ` | func | 841 | `(i32 i32 i32) -> (i32)` |
| `i5w7` | func | 3098 | `(i32 i32 i32) -> (i32)` |
| `SPHq` | func | 1694 | `(i32 i32 i32 i32) -> ()` |
| `vu86` | func | 2970 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `VjHK` | func | 3708 | `() -> (i32)` |
| `Nepq` | func | 446 | `(i32 f64 i32) -> (i32)` |
| `yzqH` | func | 2312 | `(i32 i32) -> ()` |
| `dwGO` | func | 2895 | `(i32) -> (i32)` |
| `oIb9` | func | 2894 | `(i32 i32) -> ()` |
| `ZBBC` | func | 1730 | `(i32 i32) -> (i32)` |
| `c0yC` | func | 2656 | `(i32 i32) -> ()` |
| `d0WO` | func | 2767 | `(i32) -> (f64)` |
| `q0BF` | func | 3500 | `(i32) -> (i32 i32)` |
| `UsIV` | func | 2870 | `(i32) -> (f64)` |
| `Xhgn` | func | 2853 | `(i32) -> (i32)` |
| `s8IQ` | func | 1741 | `(i32 i32 i32) -> (i32)` |
| `BKEz` | func | 2878 | `(i32) -> (i32)` |
| `R1gy` | func | 1732 | `(i32 f64) -> (f64)` |
| `AczR` | func | 2190 | `(i32) -> ()` |
| `iD2R` | func | 3467 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `mtMp` | func | 3260 | `(i32) -> ()` |
| `r1TY` | func | 3224 | `(i32) -> (i32)` |
| `yg9F` | func | 3503 | `(i32) -> (i32 i32)` |
| `vniX` | func | 2701 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dpEM` | func | 1717 | `(i32 i32) -> (i32)` |
| `VyLj` | func | 2356 | `(i32 f64 f64 f64) -> (i32)` |
| `UXpD` | func | 2914 | `(i32) -> (i32)` |
| `K52I` | func | 3695 | `() -> (i32)` |
| `P6xm` | func | 1516 | `(i32 i32 i32) -> (i32)` |
| `qXFs` | func | 2624 | `(i32 i32 i32 i32 i32) -> ()` |
| `LjsN` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bYms` | func | 945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TFL8` | func | 1818 | `(i32 i32) -> ()` |
| `oBqA` | func | 3479 | `(i32 i32 i32) -> (i32 i32)` |
| `fhiV` | func | 1593 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `eCQ5` | func | 3709 | `() -> (i32)` |
| `rmyH` | func | 1366 | `(i32 i32 i32 i32) -> (i32)` |
| `hAN3` | func | 3518 | `() -> (i32 i32)` |
| `yDPq` | func | 3423 | `() -> ()` |
| `x9Mf` | func | 1698 | `(i32 i32) -> (i32)` |
| `ofkn` | func | 2892 | `(i32) -> (i32)` |
| `NaOf` | func | 3693 | `() -> (i32)` |
| `WNo2` | func | 2893 | `(i32) -> (i32)` |
| `f1sU` | func | 3682 | `(i32) -> ()` |
| `hopC` | func | 3635 | `(i32) -> ()` |
| `oKpf` | func | 2705 | `(i32 i32) -> (i32)` |
| `seQQ` | func | 3491 | `(i32 i32) -> (i32 i32)` |
| `XlTC` | func | 2628 | `(i32 i32) -> ()` |
| `Q1Jn` | func | 2101 | `() -> (i32)` |
| `rRtv` | func | 2889 | `(i32) -> ()` |
| `NRRa` | func | 1822 | `(i32 f64 f64 f64) -> (i32)` |
| `K87T` | func | 3558 | `(i32 i32) -> ()` |
| `aCh6` | func | 2102 | `(i32 f64) -> (f64)` |
| `tVzZ` | func | 1250 | `(i32 i32) -> (i32)` |
| `uWbh` | func | 2010 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `B1cY` | func | 1729 | `(i32 i32) -> (i32)` |
| `hl8w` | func | 3624 | `(i32) -> ()` |
| `BhPZ` | func | 2760 | `(i32 i32 i32 i32) -> (i32)` |
| `LeXV` | func | 2184 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `chQd` | func | 1806 | `(i32 i32) -> (i32)` |
| `mXAj` | func | 2879 | `(i32) -> (i32)` |
| `FgSD` | func | 3458 | `(i32 i32) -> ()` |
| `Z62d` | func | 788 | `(i32 i32) -> (i32)` |
| `eIqE` | func | 2876 | `(i32) -> (i32)` |
| `cwmQ` | func | 3502 | `(i32) -> (i32 i32)` |
| `dEXN` | func | 2380 | `(i32 i32) -> (i32)` |
| `b0Xm` | func | 3490 | `(i32 i32) -> (i32 i32)` |
| `jYvX` | func | 3238 | `(i32) -> (i32)` |
| `wJVl` | func | 3676 | `() -> (f64)` |
| `JPGK` | func | 739 | `(i32 i32) -> (i32)` |
| `LRqP` | func | 1571 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Z9I5` | func | 3681 | `(i32) -> (i32)` |
| `kNnI` | func | 1872 | `(i32 i32 i32 i32) -> (i32)` |
| `CR1l` | func | 3013 | `() -> (i32)` |
| `F7Do` | func | 3557 | `(i32 i32 i32) -> ()` |
| `shdC` | func | 2155 | `(i32 i32 f64 f64 f64) -> ()` |
| `xt0X` | func | 3584 | `() -> (i32)` |
| `Uxki` | func | 1402 | `(i32 i32 i32) -> ()` |
| `yAsI` | func | 2871 | `(i32) -> (i32)` |
| `xu5t` | func | 1873 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RI1L` | func | 2874 | `(i32) -> (i32)` |
| `iaAY` | func | 2890 | `(i32 i32 i32) -> (i32)` |
| `F6ID` | func | 3480 | `(i32 i32 i32) -> (i32 i32)` |
| `jFL6` | func | 991 | `(i32 i32) -> (i32)` |
| `oPpn` | func | 652 | `(i32 i32) -> (i32)` |
| `Mrge` | func | 2888 | `(i32 i32) -> ()` |
| `QIEU` | func | 2109 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `wX0d` | func | 1466 | `(i32) -> ()` |
| `YebO` | func | 3216 | `(i32) -> (i32)` |
| `RnCV` | func | 751 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `H1Fy` | func | 3503 | `(i32) -> (i32 i32)` |
| `rOtI` | func | 1565 | `(i32 f64 f64) -> (i32)` |
| `mBAQ` | func | 2248 | `(i32) -> (i32)` |
| `jLtj` | func | 1640 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `zO9n` | func | 3489 | `(i32 i32) -> (i32 i32)` |
| `zHEo` | func | 2852 | `(i32 i32) -> ()` |
| `tLCZ` | func | 2536 | `(i32 i32) -> (i32)` |
| `jIZT` | func | 2272 | `(i32 i32 i32 i32) -> ()` |
| `HpVz` | func | 2586 | `(i32 f64) -> (i32)` |
| `O9Vz` | func | 775 | `(f64) -> (f64)` |
| `GDcy` | func | 2805 | `(i32 i32) -> ()` |
| `AmAM` | func | 1453 | `(i32) -> (i32)` |
| `nJSn` | func | 3625 | `() -> ()` |
| `xjeY` | func | 1425 | `(i32 i32 i32) -> (i32)` |
| `t4vH` | func | 3519 | `() -> (i32 i32)` |
| `hcaG` | func | 2614 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `eTri` | func | 3249 | `(i32) -> (i32)` |
| `rrsi` | func | 2379 | `(i32 i32) -> ()` |
| `ulc5` | func | 2791 | `(i32) -> (i32)` |
| `IBG4` | func | 3012 | `(i32 i32) -> ()` |
| `FVzx` | func | 2877 | `(i32) -> (i32)` |
| `kj0C` | func | 2502 | `(i32 i32) -> (i32)` |
| `gfYW` | func | 2338 | `(i32 f64) -> (i32)` |
| `HkzD` | func | 1828 | `(i32) -> ()` |
| `FjKI` | func | 2915 | `(i32) -> (i32)` |
| `e33N` | func | 3451 | `(i32 i32 i32 i32) -> (i32)` |
| `nQmM` | func | 1666 | `(i32 i32 i32 i32) -> ()` |
| `U8Ve` | func | 3288 | `(i32) -> (i32)` |
| `lRDY` | func | 3309 | `(i32) -> (f64)` |
| `dgIq` | func | 2916 | `(i32) -> (i32)` |
| `HSt1` | func | 2873 | `(i32) -> (i32)` |
| `WFZp` | func | 3488 | `(i32 i32) -> (i32 i32)` |
| `GXnb` | func | 2707 | `(i32 i32) -> (i32)` |
| `zJZW` | func | 2407 | `(i32 i32 f64) -> ()` |
| `XvNn` | global | 1 | `` |
| `CSrk` | func | 3504 | `(i32) -> (i32 i32)` |
| `ad1J` | func | 3492 | `(i32 i32) -> (i32 i32)` |
| `HBpl` | func | 1854 | `(i32 i32 i32 i32 i32) -> ()` |
| `kKpt` | func | 3505 | `(i32) -> (i32 i32)` |
| `kvmT` | func | 2561 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uIME` | func | 3547 | `(i32 i32 i32 i32) -> ()` |
| `PJVK` | func | 992 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `lfZA` | func | 2271 | `(i32) -> (i32)` |
| `eGiQ` | func | 2865 | `() -> (i32)` |
| `nhR0` | func | 1480 | `(i32 i32 i32 i32) -> ()` |
| `k13m` | func | 2487 | `(i32 i32) -> ()` |
| `RK42` | func | 2905 | `(i32 i32) -> (i32)` |
| `x8Xq` | func | 2706 | `(i32 i32) -> (i32)` |
| `XbHd` | func | 2089 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MpKJ` | func | 2175 | `(i32 i32) -> (i32)` |
| `o5WJ` | func | 3487 | `(i32 i32) -> (i32 i32)` |
| `Rcag` | func | 1251 | `(i32 i32) -> ()` |
| `zPc4` | func | 1770 | `(i32 i32 i32 i32) -> (i32)` |
| `TXmD` | func | 2806 | `(i32 i32) -> ()` |
| `KQ7b` | func | 2816 | `(i32) -> (i32)` |
| `fx1q` | func | 1590 | `(i32 i32) -> (i32)` |
| `ZweU` | func | 2989 | `(i32) -> ()` |
| `Ufdi` | func | 2954 | `(i32 i32) -> ()` |
| `AOq6` | func | 2917 | `(i32 i32) -> ()` |
| `pMqU` | func | 2906 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 841 · max 841
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3384232, `i32` = i32.const 3385060

## Functions

- 3,409 bodies · 4,757,148 code bytes · avg 1.4 KB
- instruction scan: 3,409 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 130 |
| <= 128 bytes | 284 |
| <= 256 bytes | 441 |
| <= 512 bytes | 815 |
| <= 1024 bytes | 687 |
| <= 2048 bytes | 482 |
| <= 4096 bytes | 207 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,063 | 13,563 | local.get×3989, i32.const×1527, local.set×841, i32.load×800, local.tee×747 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 11 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 12 | `(i32 i32 i32 i32) -> ()` | 95 | 20,424 | 8,891 | local.get×2505, i32.const×1461, local.set×481, i64.store×398, end×378 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 42,531 | 19,275 | local.get×5423, i32.const×2133, local.set×1048, br_if×1045, i32.load×946 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,404 | 7,583 | local.get×2592, i32.const×963, i64.store×816, i64.const×637, i32.store×518 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 247 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 827 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1865 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2334 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2818 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3352 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3353 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3375 | `(i32 i32) -> ()` | 157 | 35,406 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 634,056 |
| `i32.const` | 267,404 |
| `local.tee` | 114,513 |
| `local.set` | 111,218 |
| `i32.load` | 108,605 |
| `i32.add` | 102,342 |
| `end` | 93,189 |
| `br_if` | 76,779 |
| `i32.store` | 54,455 |
| `block` | 43,847 |
| `i64.store` | 39,120 |
| `i64.const` | 37,972 |
| `if` | 35,607 |
| `call` | 35,096 |
| `i64.load` | 28,962 |
| `i32.sub` | 27,925 |
| `br` | 27,286 |
| `i32.eqz` | 23,569 |
| `i32.and` | 20,273 |
| `select` | 19,675 |
| `i32.load8_u` | 19,558 |
| `i32.ne` | 19,107 |
| `i32.shl` | 18,807 |
| `i32.eq` | 16,889 |
| `i32.store8` | 15,152 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,409/3,409 (degraded: 0)
