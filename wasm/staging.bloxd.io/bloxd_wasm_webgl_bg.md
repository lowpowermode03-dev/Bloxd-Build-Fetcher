# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `emduab.0f45d2ca` · analyzed 2027-01-01T01:02:41+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.2c71c550e48927a248ec.wasm
> 6,989,133 bytes (6.7 MB) · sha256 `5db9a26c4257ceb4…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,980,774 → 6,989,133 bytes (+8,359)
- defined functions 3,421 → 3,446
- code bytes 4,781,288 → 4,791,885
- data bytes 2,121,510 → 2,119,071
- name-section module id `150fd0d9b453e792.12219` → `567c015cfd5a06dd.12310`
- export signatures: +1 × `(i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/191 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `|meta||Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAsp`
- removed embedded strings: `|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Woo`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,446 / 310 |
| Exports / imports | 191 / 311 |
| Code bytes (function bodies) | 4,791,885 (4.6 MB) |
| Total local variables | 36,626 |
| Instructions (scanable bodies) | 2,241,155 |
| Data segments / bytes | 7,382 / 2,119,071 |
| Element segments / entries | 1 / 855 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `567c015cfd5a06dd.12310` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,737 | 202 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,521 | 3446 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,529 | 191 |
| 9 | element | 1,717 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,798,220 | 3446 |
| 11 | data | 2,178,566 | 7382 |
| 0 | custom:name | 30 | — |

## Types

202 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `dVro.fmlP` | memory | `[128..14648]` |
| 0 | `dVro.g5G7` | func | `(i32) -> (f64)` |
| 1 | `dVro.OAiU` | func | `(i32 i32) -> (i32)` |
| 2 | `dVro.Z9iK` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `dVro.sRK0` | func | `(i32) -> ()` |
| 4 | `dVro.H0R0` | func | `(i32) -> (i32)` |
| 5 | `dVro.dv0W` | func | `(i32 i32 i32) -> ()` |
| 6 | `dVro.GN4X` | func | `(i32) -> (i32)` |
| 7 | `dVro.TP0H` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `dVro.j17A` | func | `(i32) -> (i32)` |
| 9 | `dVro.sEZA` | func | `(i32 i32) -> ()` |
| 10 | `dVro.nLmJ` | func | `(i32 i32) -> ()` |
| 11 | `dVro.Ygt3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `dVro.LrRc` | func | `(i32 i32) -> (i32)` |
| 13 | `dVro.gJle` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `dVro.oKAZ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `dVro.EXmx` | func | `(i32) -> (i32)` |
| 16 | `dVro.lOo5` | func | `(i32 i32) -> (i32)` |
| 17 | `dVro.g5O3` | func | `(i32 i32) -> (i32)` |
| 18 | `dVro.aCLP` | func | `(i32 i32) -> ()` |
| 19 | `dVro.HA61` | func | `(i32) -> (i32)` |
| 20 | `dVro.KkTf` | func | `(i32) -> (i32)` |
| 21 | `dVro.r59v` | func | `(i32) -> (i32)` |
| 22 | `dVro.VKGx` | func | `(i32) -> (i32)` |
| 23 | `dVro.KAuK` | func | `(i32) -> ()` |
| 24 | `dVro.KdMw` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `dVro.S6N0` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `dVro.xljS` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `dVro.lt8r` | func | `(i32) -> ()` |
| 28 | `dVro.qnw2` | func | `(i32 i32) -> ()` |
| 29 | `dVro.tMSe` | func | `(i32 i32) -> ()` |
| 30 | `dVro.QrPo` | func | `(i32 i32) -> (i32)` |
| 31 | `dVro.nAaA` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `dVro.V2rN` | func | `(i32) -> (i32)` |
| 33 | `dVro.Gs0U` | func | `(i32 i32) -> ()` |
| 34 | `dVro.A5SD` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `dVro.wugT` | func | `(i32) -> (i32)` |
| 36 | `dVro.jhZf` | func | `(i32) -> (i32)` |
| 37 | `dVro.YwpM` | func | `(i32) -> (i32)` |
| 38 | `dVro.KYLt` | func | `() -> (f64)` |
| 39 | `dVro.NzWZ` | func | `(i32 i32) -> (i32)` |
| 40 | `dVro.VU2G` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `dVro.UQH3` | func | `(i32) -> (i32)` |
| 42 | `dVro.wAPc` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `dVro.nwUp` | func | `(i32) -> (i32)` |
| 44 | `dVro.TG4B` | func | `(i32 i32) -> ()` |
| 45 | `dVro.CJiG` | func | `(i32 i32) -> (i32)` |
| 46 | `dVro.DwWZ` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `dVro.LH1N` | func | `(i32) -> (i32)` |
| 48 | `dVro.z4D0` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `dVro.hU10` | func | `(i32) -> ()` |
| 50 | `dVro.Ks8c` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `dVro.YSzz` | func | `() -> (i32)` |
| 52 | `dVro.MyTF` | func | `(i32) -> (i32)` |
| 53 | `dVro.Xrt3` | func | `(i32 i32 i32) -> ()` |
| 54 | `dVro.w3xd` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `dVro.iN54` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `dVro.qeY2` | func | `(i32 i32) -> ()` |
| 57 | `dVro.aIla` | func | `(i32 i32) -> ()` |
| 58 | `dVro.Ounp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `dVro.VhCD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `dVro.IwaO` | func | `(i32 f32 f32) -> ()` |
| 61 | `dVro.ZWUY` | func | `(i32 f32 f32) -> ()` |
| 62 | `dVro.fPeI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `dVro.Rool` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `dVro.HAPK` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `dVro.xKYc` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `dVro.PXbM` | func | `(i32 i32 i32) -> ()` |
| 67 | `dVro.pqLZ` | func | `(i32 i32 i32) -> ()` |
| 68 | `dVro.SY55` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `dVro.vTAi` | func | `(i32 i32 i32) -> ()` |
| 70 | `dVro.NAcj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `dVro.AoLq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `dVro.ioBO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `dVro.SN9S` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `dVro.dx50` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `dVro.Dpig` | func | `(i32) -> (i32)` |
| 76 | `dVro.qWUi` | func | `(i32) -> ()` |
| 77 | `dVro.bUjR` | func | `(i32) -> ()` |
| 78 | `dVro.puIu` | func | `(i32) -> ()` |
| 79 | `dVro.Gvb0` | func | `(i32 i32) -> (i32)` |
| 80 | `dVro.ZI80` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `dVro.fkwQ` | func | `(i32 i32 i32) -> ()` |
| 82 | `dVro.PLfm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `dVro.pgWr` | func | `() -> (f64)` |
| 84 | `dVro.ceal` | func | `() -> (f64)` |
| 85 | `dVro.OLBM` | func | `(i32 i32) -> ()` |
| 86 | `dVro.yo8v` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `dVro.GaHW` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `dVro.HgBq` | func | `(i32 i32 i32) -> ()` |
| 89 | `dVro.kVdf` | func | `(i32 i32 i32) -> ()` |
| 90 | `dVro.uWYP` | func | `(i32 i32) -> ()` |
| 91 | `dVro.h6o2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `dVro.fWKr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `dVro.HtDW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `dVro.Ga2E` | func | `(i32 i32) -> ()` |
| 95 | `dVro.Kt3J` | func | `(i32 i32) -> ()` |
| 96 | `dVro.ZoUo` | func | `(i32) -> (i32)` |
| 97 | `dVro.nEtC` | func | `(i32 i32 i32) -> ()` |
| 98 | `dVro.bsBQ` | func | `(i32 i32 i32) -> ()` |
| 99 | `dVro.wEto` | func | `(i32) -> (i32)` |
| 100 | `dVro.gLZP` | func | `(i32) -> (i32)` |
| 101 | `dVro.iF9R` | func | `(i32 i32) -> ()` |
| 102 | `dVro.nHio` | func | `(i32 i32) -> ()` |
| 103 | `dVro.PDHD` | func | `(i32 i32) -> ()` |
| 104 | `dVro.VxxK` | func | `(i32 i32) -> ()` |
| 105 | `dVro.eCS7` | func | `(i32 i32 i32) -> ()` |
| 106 | `dVro.B5EV` | func | `(i32 i32 i32) -> ()` |
| 107 | `dVro.Fpbb` | func | `(i32 i32 f32) -> ()` |
| 108 | `dVro.s0Do` | func | `(i32 i32 f32) -> ()` |
| 109 | `dVro.OFIF` | func | `(i32 i32 i32) -> ()` |
| 110 | `dVro.at1J` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `dVro.BqC4` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `dVro.umne` | func | `(i32 i32) -> ()` |
| 113 | `dVro.g81v` | func | `(i32 i32) -> ()` |
| 114 | `dVro.jZzT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `dVro.yc1I` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `dVro.pagT` | func | `(i32 i32 i32) -> ()` |
| 117 | `dVro.gybA` | func | `(i32 i32 i32) -> ()` |
| 118 | `dVro.WQN4` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `dVro.fJXD` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `dVro.iSVc` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `dVro.sMiK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `dVro.fIur` | func | `(i32 i32) -> ()` |
| 123 | `dVro.sifM` | func | `(i32 i32) -> ()` |
| 124 | `dVro.fDdh` | func | `(i32 i32) -> (i32)` |
| 125 | `dVro.HHBf` | func | `(i32 i32) -> (i32)` |
| 126 | `dVro.DXbB` | func | `(i32) -> (i32)` |
| 127 | `dVro.oBOw` | func | `(i32) -> (i32)` |
| 128 | `dVro.roIb` | func | `(i32 i32) -> ()` |
| 129 | `dVro.DXdv` | func | `(i32 i32) -> ()` |
| 130 | `dVro.qdB7` | func | `(i32) -> (i32)` |
| 131 | `dVro.i8yS` | func | `(i32) -> (i32)` |
| 132 | `dVro.lEdf` | func | `(i32) -> (i32)` |
| 133 | `dVro.ySUh` | func | `(i32 i32) -> ()` |
| 134 | `dVro.pvSY` | func | `(i32 i32) -> ()` |
| 135 | `dVro.SxMp` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `dVro.ujG7` | func | `(i32 i32 i32) -> ()` |
| 137 | `dVro.WEha` | func | `(i32 i32 i32) -> ()` |
| 138 | `dVro.ZnCe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `dVro.XqiH` | func | `(i32 i32) -> ()` |
| 140 | `dVro.IVtT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `dVro.MTPF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `dVro.rNA5` | func | `(i32) -> ()` |
| 143 | `dVro.FCws` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `dVro.hiVE` | func | `(i32 i32 i32) -> ()` |
| 145 | `dVro.gOMc` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `dVro.vOJj` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `dVro.YRuE` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `dVro.YuSj` | func | `(i32 i32) -> ()` |
| 149 | `dVro.KNMR` | func | `(i32) -> (i32)` |
| 150 | `dVro.VrR5` | func | `(i32 i32) -> ()` |
| 151 | `dVro.riUL` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `dVro.KLB8` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `dVro.MPgS` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `dVro.NGsH` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `dVro.xbwt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `dVro.jGzO` | func | `(i32 i32) -> ()` |
| 157 | `dVro.hFug` | func | `(i32 i32) -> ()` |
| 158 | `dVro.sjAK` | func | `(i32 i32) -> ()` |
| 159 | `dVro.koFC` | func | `(i32 i32) -> ()` |
| 160 | `dVro.JAzV` | func | `(i32) -> (i32)` |
| 161 | `dVro.mKRq` | func | `(i32) -> (i32)` |
| 162 | `dVro.lvZr` | func | `(i32) -> (i32)` |
| 163 | `dVro.PXny` | func | `(i32) -> (i32)` |
| 164 | `dVro.nCa4` | func | `(i32) -> (i32)` |
| 165 | `dVro.VFYQ` | func | `(i32) -> (i32)` |
| 166 | `dVro.D8n5` | func | `() -> (i32)` |
| 167 | `dVro.DHPN` | func | `() -> (i32)` |
| 168 | `dVro.rv6l` | func | `() -> (i32)` |
| 169 | `dVro.gBGe` | func | `() -> (i32)` |
| 170 | `dVro.uxKH` | func | `(i32 i32) -> (i32)` |
| 171 | `dVro.fPiK` | func | `(i32) -> ()` |
| 172 | `dVro.N1kG` | func | `(i32 i32) -> (i32)` |
| 173 | `dVro.flO1` | func | `(i32) -> (i32)` |
| 174 | `dVro.fbtq` | func | `(i32) -> (i32)` |
| 175 | `dVro.maCK` | func | `(i32 i32) -> ()` |
| 176 | `dVro.AXly` | func | `(i32) -> (i32)` |
| 177 | `dVro.NZLq` | func | `(i32 i32) -> ()` |
| 178 | `dVro.AUJ9` | func | `(i32) -> (i32)` |
| 179 | `dVro.fj1p` | func | `(i32) -> (i32)` |
| 180 | `dVro.LBFq` | func | `(i32) -> ()` |
| 181 | `dVro.F09m` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `dVro.JLTW` | func | `(i32) -> (i32)` |
| 183 | `dVro.L2UU` | func | `(i32) -> (i32)` |
| 184 | `dVro.O1X9` | func | `(i32 i32) -> (i32)` |
| 185 | `dVro.hZGv` | func | `(i32) -> ()` |
| 186 | `dVro.TZAk` | func | `(i32) -> (i32)` |
| 187 | `dVro.ReSV` | func | `(i32 i32) -> (i32)` |
| 188 | `dVro.tIHX` | func | `() -> (i32)` |
| 189 | `dVro.SSxs` | func | `(i32 i32) -> (i32)` |
| 190 | `dVro.iPaw` | func | `(i32 i32) -> ()` |
| 191 | `dVro.igeb` | func | `(i32 i32) -> ()` |
| 192 | `dVro.vPgl` | func | `(i32 i32) -> ()` |
| 193 | `dVro.mAh6` | func | `(i32 i32) -> ()` |
| 194 | `dVro.SDLN` | func | `(i32 i32 i32) -> ()` |
| 195 | `dVro.w8rC` | func | `(i32 i32 i32) -> ()` |
| 196 | `dVro.LNKI` | func | `(i32 i32) -> ()` |
| 197 | `dVro.IDFd` | func | `(i32 i32) -> ()` |
| 198 | `dVro.iS0g` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `dVro.Bcr6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `dVro.SYWw` | func | `(i32 i32) -> ()` |
| 201 | `dVro.aT9K` | func | `(i32 i32) -> ()` |
| 202 | `dVro.DTq5` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `dVro.anCc` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `dVro.xkIy` | func | `(i32 f32) -> ()` |
| 205 | `dVro.jD35` | func | `(i32 f32) -> ()` |
| 206 | `dVro.ALbL` | func | `(i32 i32) -> ()` |
| 207 | `dVro.jLoj` | func | `(i32 i32) -> ()` |
| 208 | `dVro.Q7fT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `dVro.Siiz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `dVro.CP7a` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `dVro.Gka1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `dVro.TD3a` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `dVro.zlsC` | func | `(i32) -> (i32)` |
| 214 | `dVro.YYxT` | func | `(i32) -> (i32)` |
| 215 | `dVro.yuFL` | func | `(i32 i32 i32) -> ()` |
| 216 | `dVro.jgYg` | func | `(i32 i32 i32) -> ()` |
| 217 | `dVro.P0GT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `dVro.L4Dz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `dVro.cJxI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `dVro.bGmE` | func | `(i32) -> (i32)` |
| 221 | `dVro.Yek0` | func | `(i32) -> (i32)` |
| 222 | `dVro.lQkx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `dVro.bDaD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `dVro.IS9F` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `dVro.pubR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `dVro.CI1u` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `dVro.uU9m` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `dVro.tH09` | func | `(i32) -> (i32)` |
| 229 | `dVro.q0qh` | func | `(i32) -> (i32)` |
| 230 | `dVro.SMLs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `dVro.sRbb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `dVro.hfoa` | func | `(i32 i32 i32) -> ()` |
| 233 | `dVro.TdCb` | func | `(i32 i32 i32) -> ()` |
| 234 | `dVro.oglk` | func | `(i32 i32) -> ()` |
| 235 | `dVro.pFs9` | func | `(i32 i32) -> ()` |
| 236 | `dVro.Fr1M` | func | `(i32 i32) -> ()` |
| 237 | `dVro.wCvd` | func | `(i32 i32) -> ()` |
| 238 | `dVro.I8U8` | func | `(i32 i32) -> ()` |
| 239 | `dVro.xc78` | func | `(i32 i32) -> ()` |
| 240 | `dVro.bX3A` | func | `(i32 f32 f32) -> ()` |
| 241 | `dVro.oGb6` | func | `(i32 f32 f32) -> ()` |
| 242 | `dVro.LbUl` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `dVro.FYUM` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `dVro.DmKV` | func | `(i32 i32 i32) -> ()` |
| 245 | `dVro.HqZP` | func | `(i32 i32) -> ()` |
| 246 | `dVro.ReYk` | func | `(i32 i32) -> ()` |
| 247 | `dVro.qD2k` | func | `(i32 i32 i32) -> ()` |
| 248 | `dVro.rOXR` | func | `(i32 i32 i32) -> ()` |
| 249 | `dVro.W6ow` | func | `(i32 i32 i32) -> ()` |
| 250 | `dVro.EN7a` | func | `(i32 i32 i32) -> ()` |
| 251 | `dVro.qwoE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `dVro.rsz8` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `dVro.CyRL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `dVro.Pn0i` | func | `(i32 i32 i32) -> ()` |
| 255 | `dVro.gNtO` | func | `(i32 i32 i32) -> ()` |
| 256 | `dVro.S4b3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `dVro.mcmw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `dVro.nnL9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `dVro.KXyN` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `dVro.Ehvo` | func | `(i32) -> (i32)` |
| 261 | `dVro.tBQA` | func | `(i32) -> (i32)` |
| 262 | `dVro.I78s` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `dVro.h4GO` | func | `(i32 i32) -> ()` |
| 264 | `dVro.Y0wu` | func | `(i32 i32) -> ()` |
| 265 | `dVro.T6Ad` | func | `(i32 i32) -> (i32)` |
| 266 | `dVro.zQHc` | func | `(i32 i32) -> (i32)` |
| 267 | `dVro.UwjX` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `dVro.BL12` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `dVro.A3dR` | func | `(i32 i32) -> ()` |
| 270 | `dVro.w2js` | func | `(i32 i32) -> ()` |
| 271 | `dVro.OCim` | func | `(i32) -> (i32)` |
| 272 | `dVro.KjvQ` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `dVro.EEX2` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `dVro.sCq0` | func | `(i32) -> ()` |
| 275 | `dVro.gWuf` | func | `(i32 i32) -> ()` |
| 276 | `dVro.nHGW` | func | `(i32 i32) -> ()` |
| 277 | `dVro.u3YQ` | func | `(i32 i32) -> ()` |
| 278 | `dVro.sdWF` | func | `(i32 i32) -> ()` |
| 279 | `dVro.N6CK` | func | `(i32 i32) -> ()` |
| 280 | `dVro.sD0R` | func | `(i32 i32) -> ()` |
| 281 | `dVro.v57u` | func | `(i32 i32) -> ()` |
| 282 | `dVro.sqCu` | func | `(i32 i32) -> ()` |
| 283 | `dVro.xNOi` | func | `(i32) -> (i32)` |
| 284 | `dVro.sgaD` | func | `(i32) -> (i32)` |
| 285 | `dVro.DZ6h` | func | `(i32) -> (i32)` |
| 286 | `dVro.vFfy` | func | `(i32) -> (i32)` |
| 287 | `dVro.Hpzq` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `dVro.A2F8` | func | `(i32) -> ()` |
| 289 | `dVro.lUID` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `dVro.nIZ8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `dVro.OuBD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `dVro.WVea` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `dVro.DQlt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `dVro.XQre` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `dVro.VUNq` | func | `(i32 i32) -> ()` |
| 296 | `dVro.ahig` | func | `(i32) -> ()` |
| 297 | `dVro.h9iI` | func | `(i32 i32) -> ()` |
| 298 | `dVro.X0l9` | func | `(i32) -> (i32)` |
| 299 | `dVro.iTvU` | func | `(i32 i32) -> (i32)` |
| 300 | `dVro.sCnk` | func | `(i32 i32) -> (i32)` |
| 301 | `dVro.Rmi4` | func | `(i32 i32) -> (i32)` |
| 302 | `dVro.eYmr` | func | `(f64) -> (i32)` |
| 303 | `dVro.hWHU` | func | `(i32 i32) -> (i32)` |
| 304 | `dVro.EriE` | func | `(i32 i32) -> (i32)` |
| 305 | `dVro.swQ5` | func | `(i32 i32) -> (i32)` |
| 306 | `dVro.NbH3` | func | `(i32 i32) -> (i32)` |
| 307 | `dVro.Lq9s` | func | `(i32 i32) -> (i32)` |
| 308 | `dVro.iGqv` | func | `(i32 i32) -> (i32)` |
| 309 | `dVro.AKHX` | func | `(i32 i32) -> (i32)` |

## Exports

191 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `JYBg` | func | 3517 | `(i32 i32 i32) -> (i32 i32)` |
| `YSsZ` | func | 1889 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IJjb` | func | 3015 | `(i32) -> ()` |
| `Or2v` | func | 3458 | `() -> ()` |
| `vtKx` | func | 1020 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `AmQZ` | func | 2208 | `(i32) -> ()` |
| `dQad` | func | 2180 | `(i32 i32) -> ()` |
| `HFp6` | func | 2900 | `(i32) -> (i32)` |
| `LlSk` | func | 723 | `(i32) -> (i32)` |
| `B9x4` | func | 2918 | `(i32 i32) -> ()` |
| `noP1` | func | 658 | `(i32 i32) -> (i32)` |
| `m5yr` | func | 3278 | `(i32) -> (i32)` |
| `sEe9` | func | 3719 | `(i32) -> ()` |
| `xhsS` | func | 1440 | `(i32) -> (i32)` |
| `zAFJ` | func | 2940 | `(i32) -> (i32)` |
| `S64b` | func | 2681 | `(i32 i32) -> ()` |
| `lp25` | func | 3543 | `(i32) -> (i32 i32)` |
| `jgCs` | func | 2916 | `(i32) -> (i32)` |
| `yMMn` | func | 761 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DJUs` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `mRPe` | func | 3525 | `(i32 i32) -> (i32 i32)` |
| `x0v1` | func | 3662 | `() -> ()` |
| `Lvx1` | func | 3340 | `(i32) -> (f64)` |
| `EMVJ` | func | 2375 | `(i32 f64 f64 f64) -> (i32)` |
| `hKI0` | func | 1810 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lGer` | func | 1746 | `(i32 i32) -> (i32)` |
| `jaW1` | func | 2830 | `(i32 i32) -> ()` |
| `DE7C` | func | 2357 | `(i32 f64) -> (i32)` |
| `m5pP` | func | 1749 | `(i32 f64) -> (f64)` |
| `UBPz` | func | 1834 | `(i32 i32) -> ()` |
| `d80z` | func | 2902 | `(i32) -> (i32)` |
| `H9BG` | func | 1710 | `(i32 i32 i32 i32) -> ()` |
| `aKTk` | func | 2172 | `(i32 i32 f64 f64 f64) -> ()` |
| `ojLN` | func | 2401 | `(i32 i32) -> (i32)` |
| `KoLP` | func | 3529 | `(i32 i32) -> (i32 i32)` |
| `Izfk` | func | 1000 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `i4Ht` | func | 3267 | `(i32) -> (i32)` |
| `PRo5` | func | 2898 | `(i32) -> (i32)` |
| `U4O2` | func | 1660 | `() -> (i32)` |
| `p5kI` | func | 2994 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `MJAu` | func | 3528 | `(i32 i32) -> (i32 i32)` |
| `aQrU` | func | 2729 | `(i32 i32) -> (i32)` |
| `wQtv` | func | 2941 | `(i32 i32) -> ()` |
| `mTl9` | func | 2725 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `lQj0` | func | 3504 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `cP3v` | func | 2560 | `(i32 i32) -> (i32)` |
| `c9HW` | func | 2919 | `(i32) -> (i32)` |
| `dvb0` | func | 2044 | `(i32 i32) -> (i32)` |
| `a02r` | func | 2525 | `(i32 i32) -> (i32)` |
| `LVyQ` | func | 3584 | `(i32 i32 i32 i32) -> ()` |
| `eRn4` | func | 1579 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nj2p` | func | 2939 | `(i32) -> (i32)` |
| `FQoJ` | func | 1486 | `(i32 i32) -> (i32)` |
| `Kgj3` | func | 1494 | `(i32 i32 i32 i32) -> ()` |
| `JSn7` | func | 2899 | `(i32) -> (i32)` |
| `K1b5` | func | 2653 | `(i32 i32) -> ()` |
| `ahP9` | func | 3283 | `(i32 f32 f32) -> ()` |
| `tvIy` | func | 1822 | `(i32 i32) -> (i32)` |
| `DT75` | func | 1838 | `(i32 f64 f64 f64) -> (i32)` |
| `NjBy` | func | 3538 | `(i32) -> (i32 i32)` |
| `NNak` | func | 3730 | `() -> (i32)` |
| `InbQ` | func | 999 | `(i32 i32) -> (i32)` |
| `OMeC` | func | 2815 | `(i32) -> (i32)` |
| `meC1` | func | 3245 | `(i32) -> (i32)` |
| `tP5O` | func | 969 | `(i32 i32) -> (i32)` |
| `YAMd` | func | 3539 | `(i32) -> (i32 i32)` |
| `tul2` | func | 2201 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Jfn5` | func | 2586 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LRRz` | func | 3672 | `(i32) -> ()` |
| `Lrwe` | func | 2118 | `() -> (i32)` |
| `ja6w` | func | 1733 | `(i32 i32) -> (i32)` |
| `WYD5` | func | 3621 | `() -> (i32)` |
| `DX35` | func | 3732 | `() -> (i32)` |
| `dEA2` | func | 1264 | `(i32 i32) -> ()` |
| `F97n` | func | 2829 | `(i32 i32) -> ()` |
| `TB7o` | func | 826 | `(i32 i32 i32 i32) -> (i32)` |
| `ceRi` | func | 1459 | `(i32) -> (i32)` |
| `WITe` | func | 952 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xn1Q` | func | 1045 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oRxo` | func | 2510 | `(i32 i32) -> ()` |
| `JiQe` | func | 850 | `(i32 i32 i32) -> (i32)` |
| `dwx8` | func | 2652 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `LfmL` | func | 2913 | `(i32) -> ()` |
| `F5Dz` | func | 1888 | `(i32 i32 i32 i32) -> (i32)` |
| `rB3h` | func | 1651 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `NvQt` | func | 3670 | `(i32) -> ()` |
| `Ez7z` | func | 1481 | `(i32) -> ()` |
| `aa8Z` | global | 1 | `` |
| `YvXI` | func | 3745 | `() -> (i32)` |
| `TCkw` | func | 3524 | `(i32 i32) -> (i32 i32)` |
| `vinL` | func | 1786 | `(i32 i32 i32 i32) -> (i32)` |
| `IRQq` | func | 2897 | `(i32) -> (i32)` |
| `QM8S` | func | 2429 | `(i32 i32 f64) -> ()` |
| `kFMV` | func | 2930 | `(i32 i32) -> (i32)` |
| `okPX` | func | 1467 | `(i32) -> (i32)` |
| `SZBT` | func | 3497 | `(i32) -> (i32)` |
| `uQFL` | func | 2791 | `(i32) -> (f64)` |
| `FW4m` | func | 1974 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `cPp9` | func | 2784 | `(i32 i32 i32 i32) -> (i32)` |
| `W2ar` | func | 1747 | `(i32 i32) -> (i32)` |
| `kuhG` | func | 2896 | `(i32) -> (i32)` |
| `rieT` | func | 2877 | `(i32) -> (i32)` |
| `ObHj` | global | 2 | `` |
| `D5mn` | func | 1606 | `(i32 i32) -> (i32)` |
| `kLi8` | func | 1439 | `(i32 i32 i32) -> (i32)` |
| `KdSo` | func | 2619 | `(i32) -> (i32)` |
| `uS2r` | func | 3516 | `(i32 i32 i32) -> (i32 i32)` |
| `ROqe` | func | 2107 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bGCD` | func | 3542 | `(i32) -> (i32 i32)` |
| `tkeK` | func | 3713 | `() -> (f64)` |
| `gbQn` | func | 3527 | `(i32 i32) -> (i32 i32)` |
| `bu40` | func | 3038 | `(i32 i32) -> ()` |
| `t2Sb` | func | 3253 | `(i32) -> (i32)` |
| `Al5t` | func | 2769 | `(i32 i32) -> (i32)` |
| `XBqc` | func | 1871 | `(i32 i32 i32 i32 i32) -> ()` |
| `Rw0a` | func | 2730 | `(i32 i32) -> (i32)` |
| `Z0s1` | func | 2917 | `(i32) -> (i32)` |
| `BIHB` | func | 2914 | `(i32 i32 i32) -> (i32)` |
| `RyJ1` | func | 3594 | `(i32 i32 i32) -> ()` |
| `K9po` | func | 1378 | `(i32 i32 i32 i32) -> (i32)` |
| `PnaW` | func | 2266 | `(i32) -> (i32)` |
| `omr5` | func | 1609 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `cmzs` | func | 2929 | `(i32 i32) -> (i32)` |
| `JLUn` | func | 787 | `(f64) -> (f64)` |
| `gRZO` | func | 2330 | `(i32 i32) -> ()` |
| `M0jo` | func | 756 | `(i32 i32) -> (i32)` |
| `HBWR` | func | 2119 | `(i32 f64) -> (f64)` |
| `piY5` | func | 3718 | `(i32) -> (i32)` |
| `q9bc` | func | 3558 | `() -> (i32 i32)` |
| `ykDG` | func | 449 | `(i32 f64 i32) -> (i32)` |
| `BbIq` | func | 1683 | `(i32 i32 i32 i32) -> ()` |
| `qYFe` | func | 637 | `(i32 i32 i32) -> (i32)` |
| `eToz` | func | 2928 | `(i32) -> (i32)` |
| `zdye` | func | 2649 | `(i32 i32 i32 i32 i32) -> ()` |
| `qJYc` | func | 2028 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `klyx` | func | 2912 | `(i32 i32) -> ()` |
| `MVAA` | func | 2938 | `(i32) -> (i32)` |
| `Vco1` | func | 2816 | `(i32 i32 f64) -> ()` |
| `SGqK` | func | 1528 | `(i32 i32 i32) -> (i32)` |
| `A3iX` | func | 3290 | `(i32) -> ()` |
| `TnAB` | func | 1513 | `(i32 i32) -> (i32)` |
| `SGJZ` | func | 3039 | `() -> (i32)` |
| `TiRl` | func | 3661 | `(i32) -> ()` |
| `z6FH` | func | 1844 | `(i32) -> ()` |
| `of0m` | func | 1705 | `(i32 i32 i32 i32) -> (i32)` |
| `AbCw` | func | 3495 | `(i32 i32) -> ()` |
| `WDwD` | func | 3540 | `(i32) -> (i32 i32)` |
| `Z7xY` | func | 2894 | `(i32) -> (f64)` |
| `uxUe` | func | 2289 | `(i32 i32 i32 i32) -> ()` |
| `sK4Y` | func | 3487 | `(i32 i32 i32 i32) -> (i32)` |
| `Keq6` | func | 3125 | `(i32 i32 i32) -> (i32)` |
| `OgUW` | func | 1586 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rQD2` | func | 1714 | `(i32 i32) -> (i32)` |
| `gpVD` | func | 1757 | `(i32 i32 i32) -> (i32)` |
| `Ed42` | func | 1377 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `q8E1` | func | 3595 | `(i32 i32) -> ()` |
| `KcJC` | func | 3557 | `() -> (i32 i32)` |
| `JVHH` | func | 2515 | `(i32 f64) -> (i32)` |
| `vIjX` | func | 3318 | `(i32) -> (i32)` |
| `U6WQ` | func | 746 | `(i32 i32) -> (i32)` |
| `a1X2` | func | 2731 | `(i32 i32) -> (i32)` |
| `FSDY` | func | 3537 | `(i32) -> (i32 i32)` |
| `wTQh` | func | 3652 | `(i32 i32 i32) -> ()` |
| `I2YE` | func | 3523 | `(i32 i32) -> (i32 i32)` |
| `aXI5` | func | 2192 | `(i32 i32) -> (i32)` |
| `qdpO` | func | 3555 | `() -> (i32 i32)` |
| `YeDI` | func | 2903 | `(i32) -> (i32)` |
| `c6zc` | func | 1416 | `(i32 i32 i32) -> ()` |
| `Kn3w` | func | 2126 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `cCu9` | func | 3480 | `(i32 i32) -> (i32)` |
| `Xuz9` | func | 2840 | `(i32) -> (i32)` |
| `n3YO` | func | 2732 | `(i32 i32) -> (i32)` |
| `nCCe` | func | 2901 | `(i32) -> (i32)` |
| `IuAP` | func | 1580 | `(i32 f64 f64) -> (i32)` |
| `MiaR` | func | 2145 | `(i32 i32 i32 i32) -> (i32)` |
| `S1Dn` | func | 3556 | `() -> (i32 i32)` |
| `VDaw` | func | 3541 | `(i32) -> (i32 i32)` |
| `PEUr` | func | 2400 | `(i32 i32) -> ()` |
| `KgpD` | func | 2978 | `(i32 i32) -> ()` |
| `lp5T` | func | 2486 | `(i32) -> (i32)` |
| `G0ph` | func | 2889 | `() -> (i32)` |
| `bcKe` | func | 2876 | `(i32 i32) -> ()` |
| `UFbN` | func | 2288 | `(i32) -> (i32)` |
| `wrkZ` | func | 2611 | `(i32 f64) -> (i32)` |
| `HLkN` | func | 2020 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Mymr` | func | 2895 | `(i32) -> (i32)` |
| `cjHg` | func | 3540 | `(i32) -> (i32 i32)` |
| `F7dm` | func | 1700 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rQow` | func | 3746 | `() -> (i32)` |
| `LNUt` | func | 799 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 856 · max 856
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3391952, `i32` = i32.const 3392796

## Functions

- 3,446 bodies · 4,791,885 code bytes · avg 1.4 KB
- instruction scan: 3,446 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 134 |
| <= 128 bytes | 290 |
| <= 256 bytes | 447 |
| <= 512 bytes | 818 |
| <= 1024 bytes | 692 |
| <= 2048 bytes | 490 |
| <= 4096 bytes | 212 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 201,027 | 90,995 | local.get×26767, i32.const×9970, i32.load×5735, local.set×4983, local.tee×4716 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 140 | 82,804 | 37,562 | local.get×10861, i32.const×4608, local.set×2083, i32.add×1839, local.tee×1769 |
| 3 | `(i32 i32) -> ()` | 105 | 35,108 | 15,235 | local.get×4513, i32.const×1648, local.set×822, i32.add×698, local.tee×663 |
| 4 | `(i32 i32) -> ()` | 95 | 30,245 | 14,604 | local.get×4278, i32.const×1634, local.set×906, i32.load×855, local.tee×817 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 78 | 28,697 | 13,533 | local.get×3834, i32.const×1557, i32.load×1019, local.set×680, br_if×596 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,396 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 10 | `(i32 i32 i32) -> ()` | 52 | 21,709 | 9,721 | local.get×2716, i32.const×1189, i32.load×583, local.tee×440, i32.add×440 |
| 12 | `(i32 i32 i32 i32) -> ()` | 96 | 20,896 | 9,097 | local.get×2565, i32.const×1495, local.set×506, i64.store×407, end×389 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,841 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,396 | 9,186 | local.get×2577, i32.const×1156, local.set×452, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 44,531 | 20,223 | local.get×5609, i32.const×2270, br_if×1122, local.set×1085, i32.load×1009 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 104 | 20,471 | 7,612 | local.get×2602, i32.const×968, i64.store×816, i64.const×637, i32.store×520 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,257 | 18,976 | local.get×6711, i32.load×1846, i32.const×1437, end×1202, i32.add×1085 |
| 249 | `(i32) -> ()` | 17 | 24,245 | 11,363 | local.get×2836, i32.load×1546, i32.const×1245, local.tee×1045, end×887 |
| 838 | `(i32 i32 i32 i32) -> ()` | 73 | 34,020 | 15,938 | local.get×4724, i32.const×1980, i32.load×1143, i32.add×942, local.set×864 |
| 1882 | `(i32 i32) -> (i32)` | 180 | 66,064 | 23,452 | local.get×8057, i32.const×2838, i64.store×2622, i64.load×1551, i64.const×1284 |
| 2359 | `(i32 i32) -> ()` | 108 | 43,008 | 19,106 | local.get×5574, i32.const×1793, local.set×1007, local.tee×828, end×735 |
| 2846 | `(i32 i32) -> ()` | 403 | 150,644 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3389 | `(i32 i32 i32 i32) -> ()` | 135 | 27,508 | 12,510 | local.get×3739, i32.const×1398, local.tee×629, br_if×588, local.set×581 |
| 3390 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3412 | `(i32 i32) -> ()` | 157 | 35,405 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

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
| `local.get` | 638,436 |
| `i32.const` | 269,877 |
| `local.tee` | 115,538 |
| `local.set` | 112,067 |
| `i32.load` | 109,107 |
| `i32.add` | 103,133 |
| `end` | 93,709 |
| `br_if` | 77,556 |
| `i32.store` | 54,774 |
| `block` | 44,112 |
| `i64.store` | 39,321 |
| `i64.const` | 37,868 |
| `if` | 35,743 |
| `call` | 35,274 |
| `i64.load` | 29,130 |
| `i32.sub` | 28,219 |
| `br` | 27,332 |
| `i32.eqz` | 23,890 |
| `i32.and` | 20,512 |
| `select` | 19,870 |
| `i32.load8_u` | 19,819 |
| `i32.ne` | 19,183 |
| `i32.shl` | 18,903 |
| `i32.eq` | 16,979 |
| `i32.store8` | 15,393 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,446/3,446 (degraded: 0)
