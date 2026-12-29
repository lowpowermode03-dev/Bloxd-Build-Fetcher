# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `vzkonn.8dead62b` · analyzed 2026-12-30T02:01:14+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.08b74d09fab3b7db4129.wasm
> 6,945,762 bytes (6.6 MB) · sha256 `b36e61e9c24fb3af…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,935,119 → 6,945,762 bytes (+10,643)
- defined functions 3,402 → 3,409
- code bytes 4,746,803 → 4,757,148
- data bytes 2,110,737 → 2,110,762
- name-section module id `a884077d8bb74245.12193` → `2cb470e9fe501860.12196`
- export signatures: +1 × `(i32) -> (i32 i32)`; +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/189 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `heldAtBackstop0x | render-gpu (gl): AMD on Apple's OpenGL dr`
- removed embedded strings: `heldAtBackstop0x | render-gpu (gl): AMD on Apple's OpenGL dr`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,409 / 310 |
| Exports / imports | 189 / 311 |
| Code bytes (function bodies) | 4,757,148 (4.5 MB) |
| Total local variables | 36,216 |
| Instructions (scanable bodies) | 2,224,997 |
| Data segments / bytes | 7,364 / 2,110,762 |
| Element segments / entries | 1 / 840 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `2cb470e9fe501860.12196` |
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
| 11 | data | 2,170,110 | 7364 |
| 0 | custom:name | 30 | — |

## Types

199 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `wMqd.aulY` | memory | `[128..14648]` |
| 0 | `wMqd.JqBD` | func | `(i32) -> (f64)` |
| 1 | `wMqd.oenS` | func | `(i32 i32) -> (i32)` |
| 2 | `wMqd.QgX3` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `wMqd.SSie` | func | `(i32) -> ()` |
| 4 | `wMqd.YWdq` | func | `(i32) -> (i32)` |
| 5 | `wMqd.JNsC` | func | `(i32 i32 i32) -> ()` |
| 6 | `wMqd.GUu2` | func | `(i32) -> (i32)` |
| 7 | `wMqd.z2vb` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `wMqd.lalk` | func | `(i32) -> (i32)` |
| 9 | `wMqd.N5SM` | func | `(i32 i32) -> ()` |
| 10 | `wMqd.Uf1p` | func | `(i32 i32) -> ()` |
| 11 | `wMqd.Z4Mg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `wMqd.jMzb` | func | `(i32 i32) -> (i32)` |
| 13 | `wMqd.vMQ0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `wMqd.NVGQ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `wMqd.DA9L` | func | `(i32) -> (i32)` |
| 16 | `wMqd.HGkU` | func | `(i32 i32) -> (i32)` |
| 17 | `wMqd.nxTq` | func | `(i32 i32) -> (i32)` |
| 18 | `wMqd.ubDc` | func | `(i32 i32) -> ()` |
| 19 | `wMqd.ntua` | func | `(i32) -> (i32)` |
| 20 | `wMqd.Y4dM` | func | `(i32) -> (i32)` |
| 21 | `wMqd.vYaF` | func | `(i32) -> (i32)` |
| 22 | `wMqd.pPhJ` | func | `(i32) -> (i32)` |
| 23 | `wMqd.tD4V` | func | `(i32) -> ()` |
| 24 | `wMqd.g9OS` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `wMqd.k7Vw` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `wMqd.LyWB` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `wMqd.SAJh` | func | `(i32) -> ()` |
| 28 | `wMqd.fbdC` | func | `(i32 i32) -> ()` |
| 29 | `wMqd.sWm5` | func | `(i32 i32) -> ()` |
| 30 | `wMqd.sxj9` | func | `(i32 i32) -> (i32)` |
| 31 | `wMqd.zeuE` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `wMqd.pKLF` | func | `(i32) -> (i32)` |
| 33 | `wMqd.aY9u` | func | `(i32 i32) -> ()` |
| 34 | `wMqd.HFKS` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `wMqd.QYtV` | func | `(i32) -> (i32)` |
| 36 | `wMqd.Xpa5` | func | `(i32) -> (i32)` |
| 37 | `wMqd.cui9` | func | `(i32) -> (i32)` |
| 38 | `wMqd.mdps` | func | `() -> (f64)` |
| 39 | `wMqd.GKTX` | func | `(i32 i32) -> (i32)` |
| 40 | `wMqd.V5zL` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `wMqd.M3Qa` | func | `(i32) -> (i32)` |
| 42 | `wMqd.cbvz` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `wMqd.gm7L` | func | `(i32) -> (i32)` |
| 44 | `wMqd.Y7hj` | func | `(i32 i32) -> ()` |
| 45 | `wMqd.Im6r` | func | `(i32 i32) -> (i32)` |
| 46 | `wMqd.HrCP` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `wMqd.jg5N` | func | `(i32) -> (i32)` |
| 48 | `wMqd.thUp` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `wMqd.XsDs` | func | `(i32) -> ()` |
| 50 | `wMqd.Kobg` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `wMqd.lnSm` | func | `() -> (i32)` |
| 52 | `wMqd.DqFD` | func | `(i32) -> (i32)` |
| 53 | `wMqd.AGLb` | func | `(i32 i32 i32) -> ()` |
| 54 | `wMqd.bTln` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `wMqd.QQig` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `wMqd.E0nu` | func | `(i32 i32) -> ()` |
| 57 | `wMqd.iDcL` | func | `(i32 i32) -> ()` |
| 58 | `wMqd.tMqZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `wMqd.Cuwy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `wMqd.Peq5` | func | `(i32 f32 f32) -> ()` |
| 61 | `wMqd.CCyQ` | func | `(i32 f32 f32) -> ()` |
| 62 | `wMqd.wqtv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `wMqd.FNOJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `wMqd.gPTd` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `wMqd.Gdsh` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `wMqd.Ux0Q` | func | `(i32 i32 i32) -> ()` |
| 67 | `wMqd.SbT3` | func | `(i32 i32 i32) -> ()` |
| 68 | `wMqd.O25i` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `wMqd.JTDS` | func | `(i32 i32 i32) -> ()` |
| 70 | `wMqd.m98m` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `wMqd.UKaX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `wMqd.o6mp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `wMqd.l5oM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `wMqd.Dalx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `wMqd.fF8d` | func | `(i32) -> (i32)` |
| 76 | `wMqd.rKfL` | func | `(i32) -> ()` |
| 77 | `wMqd.csK8` | func | `(i32) -> ()` |
| 78 | `wMqd.Mkaz` | func | `(i32) -> ()` |
| 79 | `wMqd.ZrJE` | func | `(i32 i32) -> (i32)` |
| 80 | `wMqd.jyCt` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `wMqd.U9xS` | func | `(i32 i32 i32) -> ()` |
| 82 | `wMqd.DvNo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `wMqd.H59z` | func | `() -> (f64)` |
| 84 | `wMqd.VMYe` | func | `() -> (f64)` |
| 85 | `wMqd.jle6` | func | `(i32 i32) -> ()` |
| 86 | `wMqd.PO1o` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `wMqd.I39S` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `wMqd.hT22` | func | `(i32 i32 i32) -> ()` |
| 89 | `wMqd.sKYe` | func | `(i32 i32 i32) -> ()` |
| 90 | `wMqd.NiyX` | func | `(i32 i32) -> ()` |
| 91 | `wMqd.SveW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `wMqd.SkCJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `wMqd.f0Sj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `wMqd.xG8J` | func | `(i32 i32) -> ()` |
| 95 | `wMqd.wvW8` | func | `(i32 i32) -> ()` |
| 96 | `wMqd.AoXo` | func | `(i32) -> (i32)` |
| 97 | `wMqd.KCPd` | func | `(i32 i32 i32) -> ()` |
| 98 | `wMqd.hRtv` | func | `(i32 i32 i32) -> ()` |
| 99 | `wMqd.w8Uu` | func | `(i32) -> (i32)` |
| 100 | `wMqd.m7Y9` | func | `(i32) -> (i32)` |
| 101 | `wMqd.R6Sf` | func | `(i32 i32) -> ()` |
| 102 | `wMqd.VBSQ` | func | `(i32 i32) -> ()` |
| 103 | `wMqd.NeU9` | func | `(i32 i32) -> ()` |
| 104 | `wMqd.g4ci` | func | `(i32 i32) -> ()` |
| 105 | `wMqd.VCxd` | func | `(i32 i32 i32) -> ()` |
| 106 | `wMqd.XFzy` | func | `(i32 i32 i32) -> ()` |
| 107 | `wMqd.CZIm` | func | `(i32 i32 f32) -> ()` |
| 108 | `wMqd.c0o2` | func | `(i32 i32 f32) -> ()` |
| 109 | `wMqd.UN0t` | func | `(i32 i32 i32) -> ()` |
| 110 | `wMqd.FOOa` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `wMqd.eA9D` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `wMqd.cGAe` | func | `(i32 i32) -> ()` |
| 113 | `wMqd.O76s` | func | `(i32 i32) -> ()` |
| 114 | `wMqd.fRde` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `wMqd.alop` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `wMqd.q8jV` | func | `(i32 i32 i32) -> ()` |
| 117 | `wMqd.xHar` | func | `(i32 i32 i32) -> ()` |
| 118 | `wMqd.N04Z` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `wMqd.HY01` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `wMqd.VxMT` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `wMqd.sgQv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `wMqd.qNjM` | func | `(i32 i32) -> ()` |
| 123 | `wMqd.mhYG` | func | `(i32 i32) -> ()` |
| 124 | `wMqd.oubT` | func | `(i32 i32) -> (i32)` |
| 125 | `wMqd.MY4B` | func | `(i32 i32) -> (i32)` |
| 126 | `wMqd.bfuO` | func | `(i32) -> (i32)` |
| 127 | `wMqd.YapB` | func | `(i32) -> (i32)` |
| 128 | `wMqd.jHQQ` | func | `(i32 i32) -> ()` |
| 129 | `wMqd.EzU1` | func | `(i32 i32) -> ()` |
| 130 | `wMqd.u0XE` | func | `(i32) -> (i32)` |
| 131 | `wMqd.VhCa` | func | `(i32) -> (i32)` |
| 132 | `wMqd.b8bk` | func | `(i32) -> (i32)` |
| 133 | `wMqd.nWNK` | func | `(i32 i32) -> ()` |
| 134 | `wMqd.ddWR` | func | `(i32 i32) -> ()` |
| 135 | `wMqd.Lv0U` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `wMqd.ZIYZ` | func | `(i32 i32 i32) -> ()` |
| 137 | `wMqd.SZEB` | func | `(i32 i32 i32) -> ()` |
| 138 | `wMqd.Kbsv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `wMqd.wpHg` | func | `(i32 i32) -> ()` |
| 140 | `wMqd.ErS5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `wMqd.mbBf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `wMqd.HAtu` | func | `(i32) -> ()` |
| 143 | `wMqd.neJ5` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `wMqd.m94t` | func | `(i32 i32 i32) -> ()` |
| 145 | `wMqd.Ggwh` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `wMqd.vtE2` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `wMqd.PiZX` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `wMqd.bDBP` | func | `(i32 i32) -> ()` |
| 149 | `wMqd.zisk` | func | `(i32) -> (i32)` |
| 150 | `wMqd.A8QJ` | func | `(i32 i32) -> ()` |
| 151 | `wMqd.BT6R` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `wMqd.skoF` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `wMqd.pm6W` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `wMqd.P4kv` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `wMqd.Jr3n` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `wMqd.GFgP` | func | `(i32 i32) -> ()` |
| 157 | `wMqd.w3CY` | func | `(i32 i32) -> ()` |
| 158 | `wMqd.p34t` | func | `(i32 i32) -> ()` |
| 159 | `wMqd.LCLz` | func | `(i32 i32) -> ()` |
| 160 | `wMqd.PCoH` | func | `(i32) -> (i32)` |
| 161 | `wMqd.Xsvc` | func | `(i32) -> (i32)` |
| 162 | `wMqd.Px2W` | func | `(i32) -> (i32)` |
| 163 | `wMqd.myUp` | func | `(i32) -> (i32)` |
| 164 | `wMqd.PPPT` | func | `(i32) -> (i32)` |
| 165 | `wMqd.YTop` | func | `(i32) -> (i32)` |
| 166 | `wMqd.e9Rs` | func | `() -> (i32)` |
| 167 | `wMqd.l6Sv` | func | `() -> (i32)` |
| 168 | `wMqd.k1aS` | func | `() -> (i32)` |
| 169 | `wMqd.qxpc` | func | `() -> (i32)` |
| 170 | `wMqd.o5Oj` | func | `(i32 i32) -> (i32)` |
| 171 | `wMqd.OaSi` | func | `(i32) -> ()` |
| 172 | `wMqd.TN2u` | func | `(i32 i32) -> (i32)` |
| 173 | `wMqd.qDlJ` | func | `(i32) -> (i32)` |
| 174 | `wMqd.DXUg` | func | `(i32) -> (i32)` |
| 175 | `wMqd.StJk` | func | `(i32 i32) -> ()` |
| 176 | `wMqd.pnYa` | func | `(i32) -> (i32)` |
| 177 | `wMqd.uZ9g` | func | `(i32 i32) -> ()` |
| 178 | `wMqd.yJ7C` | func | `(i32) -> (i32)` |
| 179 | `wMqd.s7Mk` | func | `(i32) -> (i32)` |
| 180 | `wMqd.oiHr` | func | `(i32) -> ()` |
| 181 | `wMqd.GKjM` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `wMqd.O1px` | func | `(i32) -> (i32)` |
| 183 | `wMqd.Vm8n` | func | `(i32) -> (i32)` |
| 184 | `wMqd.HleN` | func | `(i32 i32) -> (i32)` |
| 185 | `wMqd.ke3p` | func | `(i32) -> ()` |
| 186 | `wMqd.Bbvf` | func | `(i32) -> (i32)` |
| 187 | `wMqd.fwx1` | func | `(i32 i32) -> (i32)` |
| 188 | `wMqd.LjnL` | func | `() -> (i32)` |
| 189 | `wMqd.mBWE` | func | `(i32 i32) -> (i32)` |
| 190 | `wMqd.nQFN` | func | `(i32 i32) -> ()` |
| 191 | `wMqd.HXKn` | func | `(i32 i32) -> ()` |
| 192 | `wMqd.LN8y` | func | `(i32 i32) -> ()` |
| 193 | `wMqd.sTfP` | func | `(i32 i32) -> ()` |
| 194 | `wMqd.tvpG` | func | `(i32 i32 i32) -> ()` |
| 195 | `wMqd.bCpU` | func | `(i32 i32 i32) -> ()` |
| 196 | `wMqd.BUOl` | func | `(i32 i32) -> ()` |
| 197 | `wMqd.go2Y` | func | `(i32 i32) -> ()` |
| 198 | `wMqd.PhpL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `wMqd.M471` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `wMqd.Lsju` | func | `(i32 i32) -> ()` |
| 201 | `wMqd.y5v0` | func | `(i32 i32) -> ()` |
| 202 | `wMqd.Tl9W` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `wMqd.teKI` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `wMqd.RhLF` | func | `(i32 f32) -> ()` |
| 205 | `wMqd.MTU3` | func | `(i32 f32) -> ()` |
| 206 | `wMqd.SM3x` | func | `(i32 i32) -> ()` |
| 207 | `wMqd.Npbq` | func | `(i32 i32) -> ()` |
| 208 | `wMqd.wjQL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `wMqd.Xolg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `wMqd.OI1J` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `wMqd.yFBb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `wMqd.xwAW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `wMqd.zNtz` | func | `(i32) -> (i32)` |
| 214 | `wMqd.bz8x` | func | `(i32) -> (i32)` |
| 215 | `wMqd.rKxy` | func | `(i32 i32 i32) -> ()` |
| 216 | `wMqd.nmpi` | func | `(i32 i32 i32) -> ()` |
| 217 | `wMqd.e7aF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `wMqd.cUhO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `wMqd.L2QU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `wMqd.y4OF` | func | `(i32) -> (i32)` |
| 221 | `wMqd.zFJA` | func | `(i32) -> (i32)` |
| 222 | `wMqd.buqf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `wMqd.pXDr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `wMqd.fgDe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `wMqd.gYZt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `wMqd.aF2N` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `wMqd.xeDj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `wMqd.pBtJ` | func | `(i32) -> (i32)` |
| 229 | `wMqd.y8vz` | func | `(i32) -> (i32)` |
| 230 | `wMqd.f28O` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `wMqd.RUej` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `wMqd.OKLt` | func | `(i32 i32 i32) -> ()` |
| 233 | `wMqd.gIPf` | func | `(i32 i32 i32) -> ()` |
| 234 | `wMqd.Uwf8` | func | `(i32 i32) -> ()` |
| 235 | `wMqd.FWYp` | func | `(i32 i32) -> ()` |
| 236 | `wMqd.H815` | func | `(i32 i32) -> ()` |
| 237 | `wMqd.TR1R` | func | `(i32 i32) -> ()` |
| 238 | `wMqd.Qmvr` | func | `(i32 i32) -> ()` |
| 239 | `wMqd.uyyd` | func | `(i32 i32) -> ()` |
| 240 | `wMqd.ipMX` | func | `(i32 f32 f32) -> ()` |
| 241 | `wMqd.ZRN0` | func | `(i32 f32 f32) -> ()` |
| 242 | `wMqd.egpH` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `wMqd.RZny` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `wMqd.wmSf` | func | `(i32 i32 i32) -> ()` |
| 245 | `wMqd.WXhS` | func | `(i32 i32) -> ()` |
| 246 | `wMqd.znFB` | func | `(i32 i32) -> ()` |
| 247 | `wMqd.t7T0` | func | `(i32 i32 i32) -> ()` |
| 248 | `wMqd.n9YZ` | func | `(i32 i32 i32) -> ()` |
| 249 | `wMqd.PTXf` | func | `(i32 i32 i32) -> ()` |
| 250 | `wMqd.SfY8` | func | `(i32 i32 i32) -> ()` |
| 251 | `wMqd.nxCn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `wMqd.YP3u` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `wMqd.t1Ry` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `wMqd.v1Vu` | func | `(i32 i32 i32) -> ()` |
| 255 | `wMqd.iGdv` | func | `(i32 i32 i32) -> ()` |
| 256 | `wMqd.TQjJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `wMqd.yWGw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `wMqd.HfLO` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `wMqd.YLsS` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `wMqd.QyRg` | func | `(i32) -> (i32)` |
| 261 | `wMqd.C694` | func | `(i32) -> (i32)` |
| 262 | `wMqd.LYHV` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `wMqd.Fboa` | func | `(i32 i32) -> ()` |
| 264 | `wMqd.KMld` | func | `(i32 i32) -> ()` |
| 265 | `wMqd.WLSK` | func | `(i32 i32) -> (i32)` |
| 266 | `wMqd.elAL` | func | `(i32 i32) -> (i32)` |
| 267 | `wMqd.zR2l` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `wMqd.E7MF` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `wMqd.gmUx` | func | `(i32 i32) -> ()` |
| 270 | `wMqd.Mq7D` | func | `(i32 i32) -> ()` |
| 271 | `wMqd.sh8b` | func | `(i32) -> (i32)` |
| 272 | `wMqd.srwD` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `wMqd.GUw2` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `wMqd.YVVK` | func | `(i32) -> ()` |
| 275 | `wMqd.jiSY` | func | `(i32 i32) -> ()` |
| 276 | `wMqd.cOOo` | func | `(i32 i32) -> ()` |
| 277 | `wMqd.qwMt` | func | `(i32 i32) -> ()` |
| 278 | `wMqd.uJLl` | func | `(i32 i32) -> ()` |
| 279 | `wMqd.qTnY` | func | `(i32 i32) -> ()` |
| 280 | `wMqd.bGvU` | func | `(i32 i32) -> ()` |
| 281 | `wMqd.Mwdd` | func | `(i32 i32) -> ()` |
| 282 | `wMqd.zbf9` | func | `(i32 i32) -> ()` |
| 283 | `wMqd.kpGb` | func | `(i32) -> (i32)` |
| 284 | `wMqd.v0Sd` | func | `(i32) -> (i32)` |
| 285 | `wMqd.fyRy` | func | `(i32) -> (i32)` |
| 286 | `wMqd.zuGq` | func | `(i32) -> (i32)` |
| 287 | `wMqd.Q8Se` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `wMqd.e2O3` | func | `(i32) -> ()` |
| 289 | `wMqd.GNaG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `wMqd.w6VD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `wMqd.Qhsg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `wMqd.qgPP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `wMqd.z1Ps` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `wMqd.zON5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `wMqd.iR8U` | func | `(i32 i32) -> ()` |
| 296 | `wMqd.kEve` | func | `(i32) -> ()` |
| 297 | `wMqd.htlQ` | func | `(i32 i32) -> ()` |
| 298 | `wMqd.Z9dG` | func | `(i32) -> (i32)` |
| 299 | `wMqd.UT9Y` | func | `(i32 i32) -> (i32)` |
| 300 | `wMqd.pe67` | func | `(i32 i32) -> (i32)` |
| 301 | `wMqd.x5jF` | func | `(i32 i32) -> (i32)` |
| 302 | `wMqd.AUkH` | func | `(f64) -> (i32)` |
| 303 | `wMqd.XEkv` | func | `(i32 i32) -> (i32)` |
| 304 | `wMqd.KKFQ` | func | `(i32 i32) -> (i32)` |
| 305 | `wMqd.ohYw` | func | `(i32 i32) -> (i32)` |
| 306 | `wMqd.LJHa` | func | `(i32 i32) -> (i32)` |
| 307 | `wMqd.c4PY` | func | `(i32 i32) -> (i32)` |
| 308 | `wMqd.M8Ei` | func | `(i32 i32) -> (i32)` |
| 309 | `wMqd.Ktnj` | func | `(i32 i32) -> (i32)` |

## Exports

189 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Dljf` | func | 2904 | `(i32) -> (i32)` |
| `p7Ge` | func | 2502 | `(i32 i32) -> (i32)` |
| `sG1Q` | func | 2916 | `(i32) -> (i32)` |
| `GY7k` | func | 3682 | `(i32) -> ()` |
| `zZ1c` | func | 945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `XnwY` | func | 2873 | `(i32) -> (i32)` |
| `E3G1` | func | 2248 | `(i32) -> (i32)` |
| `wZKv` | func | 818 | `(i32 i32 i32 i32) -> (i32)` |
| `BmyF` | func | 2954 | `(i32 i32) -> ()` |
| `S8Mp` | func | 3013 | `() -> (i32)` |
| `adkI` | func | 2175 | `(i32 i32) -> (i32)` |
| `qdi7` | func | 2879 | `(i32) -> (i32)` |
| `AUCC` | func | 2707 | `(i32 i32) -> (i32)` |
| `XxZS` | func | 1730 | `(i32 i32) -> (i32)` |
| `BzfE` | func | 3503 | `(i32) -> (i32 i32)` |
| `Ab1t` | func | 3249 | `(i32) -> (i32)` |
| `lUWC` | func | 3490 | `(i32 i32) -> (i32 i32)` |
| `nbQO` | func | 3260 | `(i32) -> ()` |
| `SUFn` | func | 1795 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `juM2` | func | 775 | `(f64) -> (f64)` |
| `cTQg` | func | 2878 | `(i32) -> (i32)` |
| `En4J` | func | 3504 | `(i32) -> (i32 i32)` |
| `AxgD` | func | 2791 | `(i32) -> (i32)` |
| `nVdH` | func | 2628 | `(i32 i32) -> ()` |
| `T94m` | func | 2816 | `(i32) -> (i32)` |
| `rSSl` | func | 1741 | `(i32 i32 i32) -> (i32)` |
| `QTph` | func | 2865 | `() -> (i32)` |
| `qjZz` | func | 3557 | `(i32 i32 i32) -> ()` |
| `r8AH` | func | 2163 | `(i32 i32) -> ()` |
| `xVT1` | func | 3633 | `(i32) -> ()` |
| `DhGC` | func | 1684 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CisF` | func | 1732 | `(i32 f64) -> (f64)` |
| `vUGQ` | func | 1854 | `(i32 i32 i32 i32 i32) -> ()` |
| `ih6H` | func | 2356 | `(i32 f64 f64 f64) -> (i32)` |
| `hiGw` | func | 3012 | `(i32 i32) -> ()` |
| `ur5w` | func | 3503 | `(i32) -> (i32 i32)` |
| `KLDa` | func | 3288 | `(i32) -> (i32)` |
| `AFNQ` | func | 3224 | `(i32) -> (i32)` |
| `iKBs` | func | 2128 | `(i32 i32 i32 i32) -> (i32)` |
| `iNd7` | func | 1571 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PViF` | func | 3676 | `() -> (f64)` |
| `BEwk` | func | 3445 | `(i32 i32) -> (i32)` |
| `PR07` | func | 2875 | `(i32) -> (i32)` |
| `f0BO` | func | 3681 | `(i32) -> (i32)` |
| `V903` | func | 446 | `(i32 f64 i32) -> (i32)` |
| `XA7R` | func | 2970 | `(i32) -> ()` |
| `Nh7T` | func | 2379 | `(i32 i32) -> ()` |
| `vpc9` | func | 2338 | `(i32 f64) -> (i32)` |
| `juc4` | func | 1694 | `(i32 i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `OqAc` | func | 1643 | `() -> (i32)` |
| `lCAa` | func | 3502 | `(i32) -> (i32 i32)` |
| `htlP` | func | 3558 | `(i32 i32) -> ()` |
| `mdMc` | func | 2101 | `() -> (i32)` |
| `NeD6` | func | 3492 | `(i32 i32) -> (i32 i32)` |
| `n2va` | func | 2746 | `(i32 i32) -> (i32)` |
| `txXH` | func | 1822 | `(i32 f64 f64 f64) -> (i32)` |
| `uvCM` | func | 3519 | `() -> (i32 i32)` |
| `B1WO` | func | 3521 | `() -> (i32 i32)` |
| `Rhf7` | func | 1593 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `cFSd` | func | 2853 | `(i32) -> (i32)` |
| `AKNW` | func | 2487 | `(i32 i32) -> ()` |
| `vsM0` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `B9hh` | func | 1590 | `(i32 i32) -> (i32)` |
| `KU5S` | func | 1717 | `(i32 i32) -> (i32)` |
| `Rg1l` | func | 1366 | `(i32 i32 i32 i32) -> (i32)` |
| `d2Su` | func | 3479 | `(i32 i32 i32) -> (i32 i32)` |
| `q0n2` | func | 2892 | `(i32) -> (i32)` |
| `BQIo` | func | 3309 | `(i32) -> (f64)` |
| `HSTs` | func | 1640 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `NXxs` | func | 3423 | `() -> ()` |
| `MicH` | func | 3501 | `(i32) -> (i32 i32)` |
| `aTia` | func | 788 | `(i32 i32) -> (i32)` |
| `mi1R` | func | 2586 | `(i32 f64) -> (i32)` |
| `Dyqh` | func | 2895 | `(i32) -> (i32)` |
| `dxb6` | func | 2624 | `(i32 i32 i32 i32 i32) -> ()` |
| `VViR` | func | 2767 | `(i32) -> (f64)` |
| `O235` | func | 739 | `(i32 i32) -> (i32)` |
| `Ix1J` | func | 2190 | `(i32) -> ()` |
| `dIzO` | func | 2492 | `(i32 f64) -> (i32)` |
| `U2Dr` | func | 3098 | `(i32 i32 i32) -> (i32)` |
| `K3zT` | func | 2893 | `(i32) -> (i32)` |
| `c7hO` | func | 2155 | `(i32 i32 f64 f64 f64) -> ()` |
| `OUJj` | func | 1445 | `(i32) -> (i32)` |
| `SVGI` | func | 3709 | `() -> (i32)` |
| `Tdlu` | func | 1873 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ayys` | func | 1872 | `(i32 i32 i32 i32) -> (i32)` |
| `pKY6` | func | 1565 | `(i32 f64 f64) -> (i32)` |
| `HLmP` | func | 1365 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `gUyA` | func | 2536 | `(i32 i32) -> (i32)` |
| `Ipfu` | func | 2792 | `(i32 i32 f64) -> ()` |
| `qeA7` | func | 3488 | `(i32 i32) -> (i32 i32)` |
| `WU8c` | func | 3458 | `(i32 i32) -> ()` |
| `Wkdt` | func | 1729 | `(i32 i32) -> (i32)` |
| `Khj1` | func | 3615 | `(i32 i32 i32) -> ()` |
| `Zg2w` | func | 2271 | `(i32) -> (i32)` |
| `XVgs` | func | 3693 | `() -> (i32)` |
| `lUGa` | func | 3451 | `(i32 i32 i32 i32) -> (i32)` |
| `bERb` | func | 2312 | `(i32 i32) -> ()` |
| `AVYc` | func | 2705 | `(i32 i32) -> (i32)` |
| `c0qB` | func | 1501 | `(i32 i32) -> (i32)` |
| `ZzXb` | func | 1453 | `(i32) -> (i32)` |
| `SVNv` | func | 751 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `V4ut` | func | 841 | `(i32 i32 i32) -> (i32)` |
| `aRRt` | func | 3216 | `(i32) -> (i32)` |
| `yNqo` | func | 1770 | `(i32 i32 i32 i32) -> (i32)` |
| `VsxI` | global | 1 | `` |
| `Ot2S` | func | 991 | `(i32 i32) -> (i32)` |
| `omLI` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `YTk9` | func | 2905 | `(i32 i32) -> (i32)` |
| `zUjR` | func | 2874 | `(i32) -> (i32)` |
| `upCH` | func | 1954 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `KG6a` | func | 3584 | `() -> (i32)` |
| `Nlly` | func | 1564 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ZKNJ` | func | 1425 | `(i32 i32 i32) -> (i32)` |
| `rZJ0` | func | 2463 | `(i32) -> (i32)` |
| `ibhd` | func | 2906 | `(i32 i32) -> (i32)` |
| `kWqX` | func | 1466 | `(i32) -> ()` |
| `SPXk` | func | 3486 | `(i32 i32) -> (i32 i32)` |
| `XhYv` | func | 1251 | `(i32 i32) -> ()` |
| `ciOX` | func | 3625 | `() -> ()` |
| `hZqR` | func | 2109 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `afTy` | func | 2989 | `(i32) -> ()` |
| `EYV9` | func | 2890 | `(i32 i32 i32) -> (i32)` |
| `NjLv` | func | 3487 | `(i32 i32) -> (i32 i32)` |
| `tBXq` | func | 2272 | `(i32 i32 i32 i32) -> ()` |
| `nZVt` | func | 2870 | `(i32) -> (f64)` |
| `Yj7a` | func | 2561 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `n6QW` | func | 652 | `(i32 i32) -> (i32)` |
| `XDAB` | func | 2089 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Q7vD` | func | 3489 | `(i32 i32) -> (i32 i32)` |
| `M5WK` | func | 3695 | `() -> (i32)` |
| `qiLO` | func | 2701 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `XBjo` | func | 2877 | `(i32) -> (i32)` |
| `S8YD` | func | 3520 | `() -> (i32 i32)` |
| `cGLW` | func | 3460 | `(i32) -> (i32)` |
| `Y6KF` | func | 2380 | `(i32 i32) -> (i32)` |
| `AvhG` | func | 2852 | `(i32 i32) -> ()` |
| `wGW6` | func | 2708 | `(i32 i32) -> (i32)` |
| `zJvc` | func | 3708 | `() -> (i32)` |
| `QoSy` | func | 1516 | `(i32 i32 i32) -> (i32)` |
| `vaNu` | func | 3467 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `giUv` | func | 962 | `(i32 i32) -> (i32)` |
| `yJxA` | func | 1480 | `(i32 i32 i32 i32) -> ()` |
| `t8pM` | func | 2614 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `knoe` | func | 2876 | `(i32) -> (i32)` |
| `OIV6` | func | 3624 | `(i32) -> ()` |
| `WrkZ` | func | 2915 | `(i32) -> (i32)` |
| `zBVT` | func | 2806 | `(i32 i32) -> ()` |
| `Xpij` | func | 992 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `IMQf` | func | 2871 | `(i32) -> (i32)` |
| `olS8` | func | 1426 | `(i32) -> (i32)` |
| `R5u8` | func | 3500 | `(i32) -> (i32 i32)` |
| `zaOq` | func | 3547 | `(i32 i32 i32 i32) -> ()` |
| `kdle` | func | 3506 | `(i32) -> (i32 i32)` |
| `wtXo` | func | 2917 | `(i32 i32) -> ()` |
| `EkPk` | func | 777 | `(i32) -> (i32)` |
| `n9qh` | func | 1689 | `(i32 i32 i32 i32) -> (i32)` |
| `U5id` | func | 2888 | `(i32 i32) -> ()` |
| `pOiL` | func | 1402 | `(i32 i32 i32) -> ()` |
| `ZK6s` | func | 2184 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `HJz3` | func | 2914 | `(i32) -> (i32)` |
| `GhkE` | func | 1666 | `(i32 i32 i32 i32) -> ()` |
| `bbO3` | func | 2760 | `(i32 i32 i32 i32) -> (i32)` |
| `C7SG` | func | 3480 | `(i32 i32 i32) -> (i32 i32)` |
| `ExZn` | global | 2 | `` |
| `l13C` | func | 1698 | `(i32 i32) -> (i32)` |
| `E4ej` | func | 3238 | `(i32) -> (i32)` |
| `PdPO` | func | 2805 | `(i32 i32) -> ()` |
| `vY7o` | func | 634 | `(i32 i32 i32) -> (i32)` |
| `VFwL` | func | 1828 | `(i32) -> ()` |
| `QxjF` | func | 2706 | `(i32 i32) -> (i32)` |
| `Tj69` | func | 1806 | `(i32 i32) -> (i32)` |
| `rJi0` | func | 2872 | `(i32) -> (i32)` |
| `Ttal` | func | 2407 | `(i32 i32 f64) -> ()` |
| `xY7N` | func | 2656 | `(i32 i32) -> ()` |
| `QMVq` | func | 3505 | `(i32) -> (i32 i32)` |
| `bphs` | func | 2102 | `(i32 f64) -> (f64)` |
| `xWlM` | func | 3635 | `(i32) -> ()` |
| `xNTD` | func | 1250 | `(i32 i32) -> (i32)` |
| `EBNF` | func | 2026 | `(i32 i32) -> (i32)` |
| `SGrd` | func | 3491 | `(i32 i32) -> (i32 i32)` |
| `kY0J` | func | 2010 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kgcn` | func | 3518 | `() -> (i32 i32)` |
| `xaPM` | func | 1818 | `(i32 i32) -> ()` |
| `Rf7N` | func | 2889 | `(i32) -> ()` |
| `Ee7N` | func | 2003 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `llKI` | func | 2894 | `(i32 i32) -> ()` |
| `BHtI` | func | 1471 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 841 · max 841
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3383416, `i32` = i32.const 3384244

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
