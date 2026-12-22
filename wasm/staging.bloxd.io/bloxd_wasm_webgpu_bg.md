# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `txy4so.c1788b14` · analyzed 2026-12-23T03:01:36+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.4e0c071d91b48a92eb56.wasm
> 6,311,978 bytes (6.0 MB) · sha256 `8963a5ae4256c1f8…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,311,038 → 6,311,978 bytes (+940)
- data bytes 1,435,912 → 1,436,852
- name-section module id `a286092a8ce548ff.13296` → `a1cd055629fcfba1.13296` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/185 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,425 / 397 |
| Exports / imports | 185 / 398 |
| Code bytes (function bodies) | 4,820,399 (4.6 MB) |
| Total local variables | 36,565 |
| Instructions (scanable bodies) | 2,252,765 |
| Data segments / bytes | 4,341 / 1,436,852 |
| Element segments / entries | 1 / 911 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `a1cd055629fcfba1.13296` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,647 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,489 | 3425 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,481 | 185 |
| 9 | element | 1,829 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,826,680 | 3425 |
| 11 | data | 1,471,966 | 4341 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ba0a.WAoG` | memory | `[128..14648]` |
| 0 | `ba0a.J4W7` | func | `(i32) -> (i32)` |
| 1 | `ba0a.eOYM` | func | `(i32) -> (f64)` |
| 2 | `ba0a.vPzk` | func | `(i32) -> (i32)` |
| 3 | `ba0a.Tn2p` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `ba0a.IRgC` | func | `(i32) -> (i32)` |
| 5 | `ba0a.Eu2A` | func | `(i32) -> ()` |
| 6 | `ba0a.aums` | func | `(i32 i32) -> ()` |
| 7 | `ba0a.fDLo` | func | `(i32 i32) -> ()` |
| 8 | `ba0a.h6Ko` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `ba0a.zAAn` | func | `(i32 i32) -> (i32)` |
| 10 | `ba0a.HANz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `ba0a.Qyrs` | func | `(i32 i32) -> (i32)` |
| 12 | `ba0a.uN8X` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `ba0a.DsAz` | func | `(i32) -> (i32)` |
| 14 | `ba0a.RfHU` | func | `(i32 i32) -> (i32)` |
| 15 | `ba0a.nk8W` | func | `(i32 i32) -> (i32)` |
| 16 | `ba0a.WpX8` | func | `(i32 i32) -> ()` |
| 17 | `ba0a.RzdS` | func | `(i32) -> (i32)` |
| 18 | `ba0a.dnAI` | func | `(i32) -> (i32)` |
| 19 | `ba0a.Yiti` | func | `(i32) -> (i32)` |
| 20 | `ba0a.AjaH` | func | `(i32 i32) -> (i32)` |
| 21 | `ba0a.kNX2` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `ba0a.F3ex` | func | `(i32 i32 i32) -> ()` |
| 23 | `ba0a.zKGb` | func | `(i32 i32) -> (i32)` |
| 24 | `ba0a.FR8h` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `ba0a.lcgX` | func | `(i32) -> (i32)` |
| 26 | `ba0a.UmpP` | func | `(i32) -> (i32)` |
| 27 | `ba0a.wZpg` | func | `(i32) -> (i32)` |
| 28 | `ba0a.PtpT` | func | `(i32) -> (i32)` |
| 29 | `ba0a.xMwr` | func | `(i32) -> (i32)` |
| 30 | `ba0a.mUnW` | func | `(i32) -> (i32)` |
| 31 | `ba0a.r2Om` | func | `() -> (i32)` |
| 32 | `ba0a.SDKl` | func | `(i32 i32 i32) -> ()` |
| 33 | `ba0a.vqbi` | func | `(i32 i32) -> (i32)` |
| 34 | `ba0a.nOEQ` | func | `(i32) -> (i32)` |
| 35 | `ba0a.Lmwx` | func | `(i32) -> (i32)` |
| 36 | `ba0a.BoX8` | func | `(i32) -> ()` |
| 37 | `ba0a.nBn0` | func | `(i32) -> (i32)` |
| 38 | `ba0a.ZSV2` | func | `(i32) -> (i32)` |
| 39 | `ba0a.S5GM` | func | `(i32) -> ()` |
| 40 | `ba0a.df4i` | func | `(i32 i32) -> ()` |
| 41 | `ba0a.uroS` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `ba0a.iAL4` | func | `(i32) -> ()` |
| 43 | `ba0a.VaPq` | func | `(i32) -> ()` |
| 44 | `ba0a.tUF4` | func | `() -> (i32)` |
| 45 | `ba0a.Q6nU` | func | `(i32 i32) -> (i32)` |
| 46 | `ba0a.fZg6` | func | `(i32 i32) -> (i32)` |
| 47 | `ba0a.LC9r` | func | `(i32) -> (i32)` |
| 48 | `ba0a.QXpe` | func | `(i32) -> (i32)` |
| 49 | `ba0a.Bw1G` | func | `(i32) -> (i32)` |
| 50 | `ba0a.dp4F` | func | `(i32 i32) -> ()` |
| 51 | `ba0a.wtPD` | func | `(i32) -> (i32)` |
| 52 | `ba0a.gaFQ` | func | `(i32) -> ()` |
| 53 | `ba0a.UwE5` | func | `(i32 i32) -> (i32)` |
| 54 | `ba0a.Czfk` | func | `(i32) -> (i32)` |
| 55 | `ba0a.WWXQ` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `ba0a.EkY9` | func | `(i32) -> (i32)` |
| 57 | `ba0a.u0rB` | func | `(i32 i32) -> ()` |
| 58 | `ba0a.s757` | func | `(i32 i32) -> (i32)` |
| 59 | `ba0a.qXF5` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `ba0a.kThu` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `ba0a.audo` | func | `(i32) -> ()` |
| 62 | `ba0a.IqN8` | func | `(i32 i32 i32) -> ()` |
| 63 | `ba0a.S2l9` | func | `(i32 i32) -> ()` |
| 64 | `ba0a.pFeN` | func | `(i32) -> (i32)` |
| 65 | `ba0a.pTgC` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `ba0a.voJV` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `ba0a.EN9w` | func | `(i32) -> ()` |
| 68 | `ba0a.T0zg` | func | `(i32 i32 i32) -> ()` |
| 69 | `ba0a.OWDt` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `ba0a.oh4R` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `ba0a.Bgkx` | func | `(i32 i32 f64) -> ()` |
| 72 | `ba0a.Uikx` | func | `(i32) -> (i32)` |
| 73 | `ba0a.MqEV` | func | `(i32 i32) -> ()` |
| 74 | `ba0a.Rl7Y` | func | `(i32 i32 i32) -> ()` |
| 75 | `ba0a.o9Nz` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `ba0a.LYp4` | func | `(i32 i32) -> ()` |
| 77 | `ba0a.n698` | func | `(i32 i32 i32) -> ()` |
| 78 | `ba0a.pxBO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `ba0a.QsTQ` | func | `(i32) -> ()` |
| 80 | `ba0a.FdI3` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `ba0a.GjKb` | func | `(i32 i32 i32) -> ()` |
| 82 | `ba0a.XQG5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `ba0a.ahyr` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `ba0a.Czwu` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `ba0a.S6vs` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `ba0a.yZUL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `ba0a.xa5J` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `ba0a.zL1y` | func | `(i32 i32 i32) -> ()` |
| 89 | `ba0a.fNFY` | func | `(i32) -> ()` |
| 90 | `ba0a.MavP` | func | `(i32) -> (i32)` |
| 91 | `ba0a.NBaB` | func | `(i32 i32) -> (i32)` |
| 92 | `ba0a.iyYO` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `ba0a.XlAs` | func | `(i32 i32 i32) -> ()` |
| 94 | `ba0a.YCIs` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `ba0a.A0Qp` | func | `() -> (f64)` |
| 96 | `ba0a.qzZc` | func | `() -> (f64)` |
| 97 | `ba0a.k7Wr` | func | `(i32 i32) -> ()` |
| 98 | `ba0a.q4sb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `ba0a.xj5G` | func | `(i32) -> (i32)` |
| 100 | `ba0a.W1BE` | func | `(i32) -> (i32)` |
| 101 | `ba0a.ugFe` | func | `(i32) -> (i32)` |
| 102 | `ba0a.UGhY` | func | `() -> (i32)` |
| 103 | `ba0a.qsZq` | func | `() -> (i32)` |
| 104 | `ba0a.PuNQ` | func | `() -> (i32)` |
| 105 | `ba0a.EYCG` | func | `() -> (i32)` |
| 106 | `ba0a.Gm3H` | func | `(i32 i32) -> (i32)` |
| 107 | `ba0a.a3r9` | func | `(i32) -> ()` |
| 108 | `ba0a.TaAx` | func | `(i32 i32) -> (i32)` |
| 109 | `ba0a.pP9o` | func | `(i32) -> (i32)` |
| 110 | `ba0a.ujxi` | func | `() -> (f64)` |
| 111 | `ba0a.wwRg` | func | `(i32 i32) -> (i32)` |
| 112 | `ba0a.eXL6` | func | `(i32) -> (i32)` |
| 113 | `ba0a.qnJx` | func | `(i32 i32) -> ()` |
| 114 | `ba0a.ily0` | func | `(i32 i32) -> ()` |
| 115 | `ba0a.VUeD` | func | `(i32 i32) -> ()` |
| 116 | `ba0a.AxMZ` | func | `(i32 f32) -> ()` |
| 117 | `ba0a.SImU` | func | `(i32 f32) -> ()` |
| 118 | `ba0a.RDcZ` | func | `(i32 i32) -> ()` |
| 119 | `ba0a.i0Bp` | func | `(i32 i32) -> ()` |
| 120 | `ba0a.rsMs` | func | `(i32 i32) -> ()` |
| 121 | `ba0a.teA1` | func | `(i32 i32) -> ()` |
| 122 | `ba0a.EtSg` | func | `(i32 i32 i32) -> ()` |
| 123 | `ba0a.jpCg` | func | `(i32 i32) -> (i32)` |
| 124 | `ba0a.vJRy` | func | `(i32 i32) -> (i32)` |
| 125 | `ba0a.mDEO` | func | `(i32 i32) -> ()` |
| 126 | `ba0a.MhKU` | func | `(i32 i32) -> ()` |
| 127 | `ba0a.tDPV` | func | `(i32 i32) -> ()` |
| 128 | `ba0a.p0tb` | func | `(i32 i32) -> ()` |
| 129 | `ba0a.eHSC` | func | `(i32 f64) -> ()` |
| 130 | `ba0a.awKx` | func | `(i32 f64) -> ()` |
| 131 | `ba0a.lnEu` | func | `(i32 i32) -> ()` |
| 132 | `ba0a.EMgu` | func | `(i32 i32 i32) -> ()` |
| 133 | `ba0a.JHvU` | func | `(i32 i32) -> ()` |
| 134 | `ba0a.pgSY` | func | `(i32 i32) -> (i32)` |
| 135 | `ba0a.eN4Q` | func | `(i32 i32 i32) -> ()` |
| 136 | `ba0a.HVB6` | func | `(i32 i32 i32) -> ()` |
| 137 | `ba0a.upZW` | func | `(i32 i32) -> (i32)` |
| 138 | `ba0a.xMTc` | func | `(i32 i32) -> (i32)` |
| 139 | `ba0a.f8eQ` | func | `(i32 i32 i32) -> ()` |
| 140 | `ba0a.Q21B` | func | `(i32 i32 i32) -> ()` |
| 141 | `ba0a.f51u` | func | `(i32 i32) -> (i32)` |
| 142 | `ba0a.pZab` | func | `(i32) -> (i32)` |
| 143 | `ba0a.qAFY` | func | `(i32) -> (i32)` |
| 144 | `ba0a.wexP` | func | `(i32 i32) -> ()` |
| 145 | `ba0a.ke50` | func | `(i32 i32) -> ()` |
| 146 | `ba0a.UXO1` | func | `(i32 i32) -> ()` |
| 147 | `ba0a.HMNV` | func | `(i32 i32) -> ()` |
| 148 | `ba0a.dkF7` | func | `(i32 i32) -> ()` |
| 149 | `ba0a.Yj6W` | func | `(i32 i32) -> ()` |
| 150 | `ba0a.l3vY` | func | `(i32 i32) -> ()` |
| 151 | `ba0a.ep7n` | func | `(i32 f64) -> ()` |
| 152 | `ba0a.Z2vI` | func | `(i32 i32) -> ()` |
| 153 | `ba0a.XQI3` | func | `(i32 i32) -> ()` |
| 154 | `ba0a.XCdk` | func | `(i32 i32) -> ()` |
| 155 | `ba0a.FyC6` | func | `(i32 i32) -> ()` |
| 156 | `ba0a.a5Ck` | func | `(i32 i32) -> ()` |
| 157 | `ba0a.lKiw` | func | `(i32 i32) -> ()` |
| 158 | `ba0a.MFT1` | func | `(i32 i32) -> ()` |
| 159 | `ba0a.gX7F` | func | `(i32 i32) -> ()` |
| 160 | `ba0a.zLMu` | func | `(i32 i32) -> ()` |
| 161 | `ba0a.DemG` | func | `(i32 i32 i32) -> ()` |
| 162 | `ba0a.DMHu` | func | `(i32 i32 i32) -> ()` |
| 163 | `ba0a.Zo0U` | func | `(i32 i32) -> (i32)` |
| 164 | `ba0a.Gd4l` | func | `(i32 i32) -> ()` |
| 165 | `ba0a.HwFw` | func | `(i32 i32) -> ()` |
| 166 | `ba0a.XqP0` | func | `(i32 f64) -> ()` |
| 167 | `ba0a.mvLI` | func | `(i32 i32) -> ()` |
| 168 | `ba0a.bpEP` | func | `(i32 i32) -> ()` |
| 169 | `ba0a.wRcd` | func | `(i32 i32) -> ()` |
| 170 | `ba0a.IIvo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `ba0a.SKgR` | func | `(i32 i32) -> ()` |
| 172 | `ba0a.a7Pe` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `ba0a.Kpi6` | func | `(i32 f64) -> ()` |
| 174 | `ba0a.VHVb` | func | `(i32 f64) -> ()` |
| 175 | `ba0a.YoZ3` | func | `(i32 f64) -> ()` |
| 176 | `ba0a.F6Qw` | func | `(i32 f64) -> ()` |
| 177 | `ba0a.nVro` | func | `(i32 i32) -> ()` |
| 178 | `ba0a.uJQv` | func | `(i32 i32) -> ()` |
| 179 | `ba0a.m3IT` | func | `(i32 i32) -> ()` |
| 180 | `ba0a.jT3B` | func | `(i32 i32) -> ()` |
| 181 | `ba0a.UyMD` | func | `(i32 i32) -> ()` |
| 182 | `ba0a.BrlH` | func | `(i32 i32 i32) -> ()` |
| 183 | `ba0a.SSdq` | func | `(i32 i32) -> ()` |
| 184 | `ba0a.zetK` | func | `(i32 f32) -> ()` |
| 185 | `ba0a.MPVn` | func | `(i32 i32) -> ()` |
| 186 | `ba0a.l0q4` | func | `(i32 i32) -> ()` |
| 187 | `ba0a.j0Fe` | func | `(i32 i32) -> ()` |
| 188 | `ba0a.RSqy` | func | `(i32 i32) -> ()` |
| 189 | `ba0a.b7Og` | func | `(i32 i32) -> ()` |
| 190 | `ba0a.OfGK` | func | `(i32 i32) -> ()` |
| 191 | `ba0a.AjlY` | func | `(i32 i32) -> ()` |
| 192 | `ba0a.cYwS` | func | `(i32 i32) -> ()` |
| 193 | `ba0a.PaNZ` | func | `(i32 i32) -> ()` |
| 194 | `ba0a.bHFQ` | func | `(i32 i32) -> ()` |
| 195 | `ba0a.Pi5d` | func | `(i32 i32) -> ()` |
| 196 | `ba0a.hM3A` | func | `(i32 i32) -> ()` |
| 197 | `ba0a.SwM0` | func | `(i32 i32) -> (i32)` |
| 198 | `ba0a.EEX1` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `ba0a.ktVk` | func | `(i32 i32) -> ()` |
| 200 | `ba0a.fLJh` | func | `(i32 i32 i32) -> ()` |
| 201 | `ba0a.z1qP` | func | `(i32 i32) -> (i32)` |
| 202 | `ba0a.Vt6p` | func | `(i32) -> (i32)` |
| 203 | `ba0a.CTdN` | func | `(i32 i32) -> ()` |
| 204 | `ba0a.VdvQ` | func | `(i32 i32) -> ()` |
| 205 | `ba0a.E8lt` | func | `(i32 i32) -> ()` |
| 206 | `ba0a.R1wv` | func | `(i32 i32) -> ()` |
| 207 | `ba0a.ePzk` | func | `(i32 i32) -> ()` |
| 208 | `ba0a.iv0m` | func | `(i32 i32) -> ()` |
| 209 | `ba0a.M4WB` | func | `(i32 i32) -> ()` |
| 210 | `ba0a.VfcT` | func | `(i32 i32) -> ()` |
| 211 | `ba0a.mS7s` | func | `(i32) -> (i32)` |
| 212 | `ba0a.czoO` | func | `(i32 i32 i32) -> ()` |
| 213 | `ba0a.mojN` | func | `(i32 i32) -> ()` |
| 214 | `ba0a.CLkX` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `ba0a.NLMe` | func | `(i32 i32) -> ()` |
| 216 | `ba0a.MPIu` | func | `(i32) -> ()` |
| 217 | `ba0a.nqqw` | func | `(i32 i32) -> ()` |
| 218 | `ba0a.Z4Ov` | func | `(i32) -> (i32)` |
| 219 | `ba0a.wTbZ` | func | `(i32 i32 i32) -> ()` |
| 220 | `ba0a.zZxU` | func | `(i32 i32) -> ()` |
| 221 | `ba0a.cwC3` | func | `(i32 i32) -> ()` |
| 222 | `ba0a.coo7` | func | `(i32 i32) -> ()` |
| 223 | `ba0a.EqV7` | func | `(i32 i32) -> ()` |
| 224 | `ba0a.rrHx` | func | `(i32 i32) -> (i32)` |
| 225 | `ba0a.iWRB` | func | `(i32 i32) -> ()` |
| 226 | `ba0a.xr6T` | func | `(i32 i32) -> ()` |
| 227 | `ba0a.f9lE` | func | `(i32 i32) -> ()` |
| 228 | `ba0a.ZlGL` | func | `(i32 i32) -> ()` |
| 229 | `ba0a.bJHl` | func | `(i32 i32) -> ()` |
| 230 | `ba0a.ePsb` | func | `(i32 i32) -> ()` |
| 231 | `ba0a.uFUj` | func | `(i32 i32) -> ()` |
| 232 | `ba0a.qfVB` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `ba0a.AxAj` | func | `(i32) -> (i32)` |
| 234 | `ba0a.Zloc` | func | `(i32) -> ()` |
| 235 | `ba0a.F95D` | func | `(i32 f64) -> ()` |
| 236 | `ba0a.JIkk` | func | `(i32 i32) -> ()` |
| 237 | `ba0a.pNUD` | func | `(i32 i32) -> ()` |
| 238 | `ba0a.bzhk` | func | `(i32 i32 i32) -> ()` |
| 239 | `ba0a.DJlM` | func | `(i32 i32) -> (i32)` |
| 240 | `ba0a.Pw1N` | func | `(i32 i32) -> ()` |
| 241 | `ba0a.dJnR` | func | `(i32 i32) -> ()` |
| 242 | `ba0a.B7hQ` | func | `(i32 i32) -> ()` |
| 243 | `ba0a.PVpt` | func | `(i32 i32 i32) -> ()` |
| 244 | `ba0a.kPQN` | func | `(i32 i32) -> ()` |
| 245 | `ba0a.OV7C` | func | `(i32 i32) -> ()` |
| 246 | `ba0a.Ti77` | func | `(i32 i32) -> ()` |
| 247 | `ba0a.YhRv` | func | `(i32 i32 i32) -> ()` |
| 248 | `ba0a.I8yX` | func | `(i32 i32) -> ()` |
| 249 | `ba0a.zhVX` | func | `(i32 i32) -> ()` |
| 250 | `ba0a.eWVe` | func | `(i32 i32 i32) -> ()` |
| 251 | `ba0a.D7od` | func | `(i32 i32) -> (i32)` |
| 252 | `ba0a.rlle` | func | `(i32 i32) -> ()` |
| 253 | `ba0a.YV5h` | func | `(i32 i32 i32) -> ()` |
| 254 | `ba0a.xiK2` | func | `(i32 i32) -> ()` |
| 255 | `ba0a.e43A` | func | `(i32 f64) -> ()` |
| 256 | `ba0a.U556` | func | `(i32 i32) -> ()` |
| 257 | `ba0a.kWKP` | func | `(i32 f64) -> ()` |
| 258 | `ba0a.Mbvo` | func | `(i32 i32 i32) -> ()` |
| 259 | `ba0a.RCMt` | func | `(i32 i32) -> ()` |
| 260 | `ba0a.xcAJ` | func | `(i32 i32 i32) -> ()` |
| 261 | `ba0a.h87V` | func | `(i32 i32) -> ()` |
| 262 | `ba0a.o3p5` | func | `(i32 i32) -> ()` |
| 263 | `ba0a.G1LP` | func | `(i32 i32) -> ()` |
| 264 | `ba0a.pNJ5` | func | `(i32 i32 i32) -> ()` |
| 265 | `ba0a.M3TX` | func | `(i32 i32) -> ()` |
| 266 | `ba0a.EXjO` | func | `(i32 i32) -> ()` |
| 267 | `ba0a.y1Wi` | func | `(i32 i32) -> ()` |
| 268 | `ba0a.PcIW` | func | `(i32 i32) -> ()` |
| 269 | `ba0a.p2cb` | func | `(i32 f32) -> ()` |
| 270 | `ba0a.cx4K` | func | `(i32 f32) -> ()` |
| 271 | `ba0a.pjgH` | func | `(i32 i32) -> ()` |
| 272 | `ba0a.j8JK` | func | `(i32 i32) -> ()` |
| 273 | `ba0a.dvyP` | func | `(i32 i32) -> ()` |
| 274 | `ba0a.Psld` | func | `(i32 i32) -> ()` |
| 275 | `ba0a.b8T1` | func | `(i32 i32) -> ()` |
| 276 | `ba0a.QRpU` | func | `(i32 i32) -> ()` |
| 277 | `ba0a.qUWf` | func | `(i32 i32) -> ()` |
| 278 | `ba0a.os12` | func | `(i32 i32) -> ()` |
| 279 | `ba0a.KY72` | func | `(i32 i32) -> ()` |
| 280 | `ba0a.OHbP` | func | `(i32 i32) -> ()` |
| 281 | `ba0a.WEAd` | func | `(i32 i32) -> ()` |
| 282 | `ba0a.MZYC` | func | `(i32 i32) -> ()` |
| 283 | `ba0a.Yau3` | func | `(i32 i32) -> ()` |
| 284 | `ba0a.Zane` | func | `(i32 i32) -> ()` |
| 285 | `ba0a.XO7Y` | func | `(i32 i32) -> ()` |
| 286 | `ba0a.fHZz` | func | `(i32 i32) -> ()` |
| 287 | `ba0a.KPdq` | func | `(i32 i32) -> ()` |
| 288 | `ba0a.WCcs` | func | `(i32 i32) -> ()` |
| 289 | `ba0a.qzh0` | func | `(i32 i32 i32) -> ()` |
| 290 | `ba0a.tw8Z` | func | `(i32 i32 i32) -> ()` |
| 291 | `ba0a.ljp1` | func | `(i32 i32) -> ()` |
| 292 | `ba0a.UklK` | func | `(i32 i32) -> ()` |
| 293 | `ba0a.odBa` | func | `(i32 i32) -> ()` |
| 294 | `ba0a.hGek` | func | `(i32 i32) -> ()` |
| 295 | `ba0a.FwiX` | func | `(i32 i32) -> ()` |
| 296 | `ba0a.MA7I` | func | `(i32 i32) -> ()` |
| 297 | `ba0a.hirI` | func | `(i32 i32) -> ()` |
| 298 | `ba0a.YuKr` | func | `(i32 i32) -> ()` |
| 299 | `ba0a.Ihhb` | func | `(i32 i32) -> ()` |
| 300 | `ba0a.h9Td` | func | `(i32 i32) -> ()` |
| 301 | `ba0a.vhXA` | func | `(i32 i32) -> ()` |
| 302 | `ba0a.Oy8D` | func | `(i32 i32) -> (i32)` |
| 303 | `ba0a.qQvB` | func | `(i32 i32) -> ()` |
| 304 | `ba0a.qK4r` | func | `(i32 i32 i32) -> ()` |
| 305 | `ba0a.SrTr` | func | `(i32 i32) -> ()` |
| 306 | `ba0a.L1hW` | func | `(i32 i32) -> ()` |
| 307 | `ba0a.sC3A` | func | `(i32 i32) -> ()` |
| 308 | `ba0a.qbKW` | func | `(i32 i32 i32) -> ()` |
| 309 | `ba0a.k2G8` | func | `(i32 i32) -> (i32)` |
| 310 | `ba0a.O62U` | func | `(i32 i32 i32) -> ()` |
| 311 | `ba0a.lSuk` | func | `(i32 i32 i32) -> ()` |
| 312 | `ba0a.uycJ` | func | `(i32 i32) -> ()` |
| 313 | `ba0a.HQEc` | func | `(i32 i32) -> ()` |
| 314 | `ba0a.KCTL` | func | `(i32 i32) -> ()` |
| 315 | `ba0a.FBri` | func | `(i32 i32) -> ()` |
| 316 | `ba0a.CQVx` | func | `(i32 i32) -> (i32)` |
| 317 | `ba0a.bJXd` | func | `(i32) -> (i32)` |
| 318 | `ba0a.Ho0f` | func | `(i32) -> (i32)` |
| 319 | `ba0a.T51D` | func | `(i32) -> (i32)` |
| 320 | `ba0a.MNa4` | func | `(i32) -> (i32)` |
| 321 | `ba0a.gE0q` | func | `(i32) -> (i32)` |
| 322 | `ba0a.ksRg` | func | `(i32) -> (i32)` |
| 323 | `ba0a.vQAT` | func | `(i32) -> (i32)` |
| 324 | `ba0a.IZ3j` | func | `(i32) -> (i32)` |
| 325 | `ba0a.yWTN` | func | `(i32) -> (i32)` |
| 326 | `ba0a.c91T` | func | `(i32) -> (i32)` |
| 327 | `ba0a.Eu44` | func | `(i32) -> (i32)` |
| 328 | `ba0a.gpQ2` | func | `(i32) -> (i32)` |
| 329 | `ba0a.ukLv` | func | `(i32) -> (i32)` |
| 330 | `ba0a.zm3q` | func | `(i32) -> (i32)` |
| 331 | `ba0a.zFsD` | func | `(i32) -> (f64)` |
| 332 | `ba0a.Cx6G` | func | `(i32) -> (f64)` |
| 333 | `ba0a.qDYy` | func | `(i32) -> (i32)` |
| 334 | `ba0a.rYU3` | func | `(i32) -> (f64)` |
| 335 | `ba0a.ofQ8` | func | `(i32) -> (i32)` |
| 336 | `ba0a.JU7m` | func | `(i32) -> (i32)` |
| 337 | `ba0a.ZHNG` | func | `(i32) -> (i32)` |
| 338 | `ba0a.VnmM` | func | `(i32) -> (i32)` |
| 339 | `ba0a.ZNj5` | func | `(i32) -> (i32)` |
| 340 | `ba0a.vHqM` | func | `(i32) -> (i32)` |
| 341 | `ba0a.sCNQ` | func | `(i32) -> (i32)` |
| 342 | `ba0a.tXN0` | func | `(i32) -> (i32)` |
| 343 | `ba0a.CgZG` | func | `(i32) -> (i32)` |
| 344 | `ba0a.AOae` | func | `(i32) -> (i32)` |
| 345 | `ba0a.Y19B` | func | `(i32) -> (i32)` |
| 346 | `ba0a.K2gM` | func | `(i32) -> (i32)` |
| 347 | `ba0a.mNxd` | func | `(i32) -> (i32)` |
| 348 | `ba0a.RbB0` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `ba0a.tRSx` | func | `() -> (i32)` |
| 350 | `ba0a.g2Z7` | func | `(i32 i32) -> ()` |
| 351 | `ba0a.uy47` | func | `(i32 i32 i32) -> ()` |
| 352 | `ba0a.sswQ` | func | `(i32 i32 i32) -> ()` |
| 353 | `ba0a.CUXz` | func | `(i32 i32) -> (i32)` |
| 354 | `ba0a.b7p4` | func | `(i32) -> (i32)` |
| 355 | `ba0a.SUWJ` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `ba0a.Nxzc` | func | `(i32) -> ()` |
| 357 | `ba0a.x1gS` | func | `(i32) -> (i32)` |
| 358 | `ba0a.Xff0` | func | `(i32 i32) -> ()` |
| 359 | `ba0a.yEZB` | func | `(i32) -> (i32)` |
| 360 | `ba0a.HS6X` | func | `(i32) -> (i32)` |
| 361 | `ba0a.JO6L` | func | `(i32) -> (i32)` |
| 362 | `ba0a.MnQj` | func | `(i32) -> (i32)` |
| 363 | `ba0a.onXK` | func | `(i32) -> (i32)` |
| 364 | `ba0a.pmDl` | func | `(i32 i32) -> ()` |
| 365 | `ba0a.gLjL` | func | `(i32 i32) -> ()` |
| 366 | `ba0a.ZdtZ` | func | `(i32 i32) -> ()` |
| 367 | `ba0a.N0CJ` | func | `(i32 i32) -> ()` |
| 368 | `ba0a.m3Th` | func | `(i32 i32) -> ()` |
| 369 | `ba0a.T59h` | func | `(i32 i32) -> ()` |
| 370 | `ba0a.S8gq` | func | `(i32 i32) -> ()` |
| 371 | `ba0a.ihLK` | func | `(i32 i32 i32) -> ()` |
| 372 | `ba0a.LCMj` | func | `(i32 i32) -> ()` |
| 373 | `ba0a.OcJd` | func | `(i32 i32) -> (i32)` |
| 374 | `ba0a.hLYg` | func | `(i32) -> (i32)` |
| 375 | `ba0a.oVk3` | func | `(i32) -> (i32)` |
| 376 | `ba0a.BTTu` | func | `(i32 i32) -> ()` |
| 377 | `ba0a.hyDk` | func | `(i32) -> (i32)` |
| 378 | `ba0a.bplc` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `ba0a.ibIj` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `ba0a.clEE` | func | `(i32 i32) -> ()` |
| 381 | `ba0a.t4nj` | func | `(i32) -> (i32)` |
| 382 | `ba0a.EA43` | func | `(i32) -> (i32)` |
| 383 | `ba0a.nBPZ` | func | `(i32) -> (i32)` |
| 384 | `ba0a.HFWr` | func | `(i32) -> (i32)` |
| 385 | `ba0a.xRaL` | func | `(i32) -> (i32)` |
| 386 | `ba0a.SCBU` | func | `(i32) -> (i32)` |
| 387 | `ba0a.Njlf` | func | `(i32 i32) -> ()` |
| 388 | `ba0a.aVo8` | func | `(i32 i32) -> (i32)` |
| 389 | `ba0a.hBSK` | func | `(i32 i32) -> (i32)` |
| 390 | `ba0a.m1tT` | func | `(i32 i32) -> (i32)` |
| 391 | `ba0a.ik3u` | func | `(i32 i32) -> (i32)` |
| 392 | `ba0a.ox4E` | func | `(i32 i32) -> (i32)` |
| 393 | `ba0a.KDx9` | func | `(i32 i32) -> (i32)` |
| 394 | `ba0a.faYA` | func | `(f64) -> (i32)` |
| 395 | `ba0a.xE9D` | func | `(i32 i32) -> (i32)` |
| 396 | `ba0a.Jsk6` | func | `(i32 i32) -> (i32)` |

## Exports

185 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `YarL` | func | 2984 | `(i32) -> (i32)` |
| `piK5` | func | 3591 | `(i32) -> (i32 i32)` |
| `o58k` | func | 3535 | `(i32 i32) -> (i32)` |
| `SpAq` | func | 2126 | `(i32 i32) -> (i32)` |
| `wh7x` | func | 2963 | `(i32) -> (i32)` |
| `SrRx` | func | 2830 | `(i32 i32) -> (i32)` |
| `sLDs` | func | 1978 | `(i32 i32 i32 i32) -> (i32)` |
| `itXL` | func | 1050 | `(i32 i32) -> (i32)` |
| `fgOT` | func | 2967 | `(i32) -> (i32)` |
| `bLr1` | func | 2945 | `(i32) -> (i32)` |
| `OLdT` | func | 3007 | `(i32) -> (i32)` |
| `pFVi` | func | 1522 | `(i32 i32 i32) -> (i32)` |
| `SmR5` | func | 1830 | `(i32 i32) -> (i32)` |
| `ZFxt` | func | 2794 | `(i32 i32) -> (i32)` |
| `vcJY` | func | 2110 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `S8OT` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `PXXR` | func | 740 | `(i32 i32) -> (i32)` |
| `EDA7` | func | 1660 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `kIR9` | func | 2987 | `(i32) -> (i32)` |
| `QpeS` | func | 2981 | `(i32) -> ()` |
| `HLU7` | func | 2996 | `(i32) -> (i32)` |
| `zUQh` | func | 1100 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `V0KE` | func | 3037 | `(i32 i32) -> ()` |
| `I0NH` | func | 2362 | `(i32) -> (i32)` |
| `tY1h` | func | 2492 | `(i32 i32 f64) -> ()` |
| `M8LE` | func | 1931 | `(i32 f64 f64 f64) -> (i32)` |
| `ViAH` | func | 2200 | `(i32 f64) -> (f64)` |
| `shaD` | func | 3608 | `() -> (i32 i32)` |
| `OAEn` | func | 3009 | `(i32 i32) -> ()` |
| `HSla` | func | 1501 | `(i32 i32 i32) -> ()` |
| `phUE` | func | 3582 | `(i32 i32) -> (i32 i32)` |
| `JI8y` | func | 2226 | `(i32 i32 i32 i32) -> (i32)` |
| `tiZU` | func | 1564 | `(i32) -> ()` |
| `w3zO` | func | 2969 | `(i32) -> (i32)` |
| `rXYX` | func | 3549 | `(i32 i32) -> ()` |
| `xgjY` | func | 3771 | `() -> (f64)` |
| `gU9v` | func | 1871 | `(i32 i32 i32 i32) -> (i32)` |
| `CTiK` | func | 1597 | `(i32 i32) -> (i32)` |
| `VQYI` | func | 2980 | `(i32 i32) -> ()` |
| `Ggh2` | func | 1129 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KqX7` | func | 3732 | `(i32) -> ()` |
| `ZpvO` | func | 1684 | `(i32 i32) -> (i32)` |
| `qf2K` | func | 1687 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `QmQP` | func | 3777 | `(i32) -> ()` |
| `WP2q` | func | 1469 | `(i32 i32 i32 i32) -> (i32)` |
| `PRu0` | func | 3793 | `() -> (i32)` |
| `WElX` | func | 1468 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `KkUu` | func | 3804 | `(f64) -> (f64)` |
| `OLOt` | func | 3803 | `() -> (i32)` |
| `sB87` | func | 1762 | `(i32 i32 i32 i32) -> ()` |
| `EyOd` | func | 3729 | `(i32) -> ()` |
| `dXkX` | func | 2956 | `() -> (i32)` |
| `Uug3` | func | 2468 | `(i32 i32) -> (i32)` |
| `zYf4` | func | 1788 | `(i32 i32 i32 i32) -> (i32)` |
| `QUvG` | func | 3579 | `(i32 i32) -> (i32 i32)` |
| `EdKF` | func | 3328 | `(i32) -> (i32)` |
| `FU0L` | func | 2187 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NZUo` | func | 1781 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `moy1` | func | 1816 | `(i32 i32) -> (i32)` |
| `k6Eb` | func | 1831 | `(i32 i32) -> (i32)` |
| `Vxuq` | func | 1834 | `(i32 f64) -> (f64)` |
| `EeD8` | func | 3568 | `(i32 i32 i32) -> (i32 i32)` |
| `XkL2` | func | 840 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ng0x` | func | 2542 | `(i32) -> (i32)` |
| `ZYuc` | func | 3073 | `(i32) -> ()` |
| `RwHc` | func | 1795 | `(i32 i32) -> (i32)` |
| `HfWX` | func | 1568 | `(i32 i32) -> (i32)` |
| `GxlP` | func | 1661 | `(i32 f64 f64) -> (i32)` |
| `Id3n` | func | 2962 | `(i32) -> (i32)` |
| `Fe9m` | func | 3192 | `(i32 i32 i32) -> (i32)` |
| `AhLA` | func | 3776 | `(i32) -> (i32)` |
| `k6my` | func | 2430 | `(i32 f64) -> (i32)` |
| `td3u` | func | 2280 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `sC2z` | func | 3673 | `() -> (i32)` |
| `wY1d` | func | 913 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `rbwn` | func | 3647 | `(i32 i32 i32) -> ()` |
| `K8aa` | func | 2965 | `(i32) -> (i32)` |
| `njzw` | func | 3607 | `() -> (i32 i32)` |
| `vPa7` | func | 2885 | `(i32 i32 f64) -> ()` |
| `osvs` | func | 2795 | `(i32 i32) -> (i32)` |
| `RTRG` | func | 878 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `kdU8` | func | 3006 | `(i32) -> (i32)` |
| `A3Fj` | func | 2667 | `(i32 f64) -> (i32)` |
| `QGhV` | func | 1927 | `(i32 i32) -> ()` |
| `OHW5` | func | 3174 | `(i32 i32) -> ()` |
| `Afmw` | func | 2944 | `(i32 i32) -> ()` |
| `V3Q4` | func | 1961 | `(i32 i32 i32 i32 i32) -> ()` |
| `h51S` | func | 2709 | `(i32 i32) -> ()` |
| `FkmX` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `O62F` | func | 1732 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `f1Cx` | func | 2884 | `(i32) -> (i32)` |
| `OXQn` | func | 3720 | `() -> ()` |
| `X83Z` | func | 2968 | `(i32) -> (i32)` |
| `UEzP` | func | 3055 | `(i32) -> ()` |
| `JMvt` | func | 2341 | `(i32) -> (i32)` |
| `xG0z` | func | 3645 | `(i32 i32 i32) -> (i32)` |
| `SqHS` | func | 1692 | `(i32) -> (i32)` |
| `uuWc` | func | 2199 | `() -> (i32)` |
| `LxRi` | func | 3595 | `(i32) -> (i32 i32)` |
| `oWTE` | func | 2578 | `(i32 i32) -> (i32)` |
| `Drs2` | func | 2964 | `(i32) -> (i32)` |
| `CwIH` | func | 1845 | `(i32 i32 i32) -> (i32)` |
| `ywum` | func | 1078 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bmFG` | func | 926 | `(i32 i32 i32) -> (i32)` |
| `lLDv` | func | 2696 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `XfAh` | func | 2285 | `(i32) -> ()` |
| `cwtT` | func | 2970 | `(i32) -> (i32)` |
| `jT7U` | func | 2447 | `(i32 f64 f64 f64) -> (i32)` |
| `xd54` | func | 2706 | `(i32 i32 i32 i32 i32) -> ()` |
| `jgV7` | func | 2738 | `(i32 i32) -> ()` |
| `whjS` | func | 1542 | `(i32) -> (i32)` |
| `a4Fo` | func | 2966 | `(i32) -> (i32)` |
| `kdqA` | func | 3577 | `(i32 i32) -> (i32 i32)` |
| `Y34w` | func | 2639 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dQfF` | func | 3095 | `(i32 i32) -> ()` |
| `uYoZ` | func | 3634 | `(i32 i32 i32 i32) -> ()` |
| `RiDw` | func | 3580 | `(i32 i32) -> (i32 i32)` |
| `EI8F` | func | 3581 | `(i32 i32) -> (i32 i32)` |
| `GJSB` | func | 2797 | `(i32 i32) -> (i32)` |
| `UG19` | func | 561 | `(i32 f64 i32) -> (i32)` |
| `K7lb` | func | 723 | `(i32 i32 i32) -> (i32)` |
| `xMXA` | func | 2985 | `(i32) -> (i32)` |
| `KUGE` | func | 1667 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KKdW` | func | 2982 | `(i32 i32 i32) -> (i32)` |
| `RGSb` | func | 3379 | `(i32) -> (i32)` |
| `ojx4` | func | 1914 | `(i32 i32) -> (i32)` |
| `zQPU` | func | 828 | `(i32 i32) -> (i32)` |
| `FDpw` | func | 3592 | `(i32) -> (i32 i32)` |
| `jZnv` | func | 3707 | `(i32 i32 i32) -> ()` |
| `YbCJ` | func | 2906 | `(i32) -> (i32)` |
| `qjTL` | func | 1353 | `(i32 i32) -> ()` |
| `QWLP` | func | 1737 | `() -> (i32)` |
| `zbpC` | func | 3593 | `(i32) -> (i32 i32)` |
| `JQ5A` | func | 2998 | `(i32 i32) -> (i32)` |
| `QPZj` | func | 3339 | `(i32) -> (i32)` |
| `r28L` | func | 1079 | `(i32 i32) -> (i32)` |
| `qvnN` | func | 3350 | `(i32) -> ()` |
| `EGul` | func | 3590 | `(i32) -> (i32 i32)` |
| `rAG9` | func | 1979 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ap0B` | func | 2614 | `(i32 i32) -> (i32)` |
| `GTve` | func | 2850 | `(i32 i32) -> ()` |
| `mqNq` | func | 3312 | `(i32) -> (i32)` |
| `kzWN` | global | 1 | `` |
| `xHWO` | func | 2986 | `(i32 i32) -> ()` |
| `yIxe` | func | 1032 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ROln` | func | 2859 | `(i32) -> (f64)` |
| `pXgw` | func | 2259 | `(i32 i32) -> ()` |
| `aMoB` | func | 2402 | `(i32 i32) -> ()` |
| `xzue` | func | 2467 | `(i32 i32) -> ()` |
| `Ny7U` | func | 3583 | `(i32 i32) -> (i32 i32)` |
| `ray4` | func | 3718 | `(i32) -> ()` |
| `ZtIN` | func | 2997 | `(i32 i32) -> (i32)` |
| `KUyB` | func | 2253 | `(i32 i32 f64 f64 f64) -> ()` |
| `zARk` | func | 1352 | `(i32 i32) -> (i32)` |
| `E6s1` | func | 2849 | `(i32 i32 i32 i32) -> (i32)` |
| `Oy39` | func | 3578 | `(i32 i32) -> (i32 i32)` |
| `WTpL` | func | 2566 | `(i32 f64) -> (i32)` |
| `M07w` | func | 2207 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Ije5` | func | 3543 | `(i32 i32 i32 i32) -> (i32)` |
| `UbEN` | func | 3609 | `() -> (i32 i32)` |
| `s8es` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `Aww5` | func | 908 | `(i32 i32 i32 i32) -> (i32)` |
| `R8Gk` | func | 3809 | `() -> (i32)` |
| `wqvd` | func | 2057 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Osev` | func | 3594 | `(i32) -> (i32 i32)` |
| `lfNA` | func | 870 | `(i32) -> (i32)` |
| `kxPz` | func | 3514 | `() -> ()` |
| `MRLR` | func | 1611 | `(i32 i32 i32) -> (i32)` |
| `pcTD` | func | 3008 | `(i32) -> (i32)` |
| `GWNm` | func | 1551 | `(i32) -> (i32)` |
| `IqLQ` | func | 2961 | `(i32) -> (f64)` |
| `bu9b` | func | 2013 | `(i32) -> ()` |
| `nXG6` | func | 1899 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `W9nn` | func | 3096 | `() -> (i32)` |
| `Xmev` | func | 3305 | `(i32) -> (i32)` |
| `jS9r` | func | 3808 | `() -> (i32)` |
| `KrPV` | func | 3569 | `(i32 i32 i32) -> (i32 i32)` |
| `kFRE` | func | 2273 | `(i32 i32) -> (i32)` |
| `rdbj` | func | 3399 | `(i32) -> (f64)` |
| `leoF` | func | 2796 | `(i32 i32) -> (i32)` |
| `HmcK` | func | 2363 | `(i32 i32 i32 i32) -> ()` |
| `s5E8` | func | 3189 | `(i32 i32) -> ()` |
| `OkDe` | global | 2 | `` |
| `J7ZC` | func | 2100 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 912 · max 912
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2664776, `i32` = i32.const 2665812

## Functions

- 3,425 bodies · 4,820,399 code bytes · avg 1.4 KB
- instruction scan: 3,425 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 192 |
| <= 64 bytes | 123 |
| <= 128 bytes | 298 |
| <= 256 bytes | 445 |
| <= 512 bytes | 787 |
| <= 1024 bytes | 705 |
| <= 2048 bytes | 482 |
| <= 4096 bytes | 206 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 42 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 199,661 | 90,358 | local.get×26607, i32.const×9964, i32.load×5690, local.set×4950, local.tee×4665 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,294 | 52,641 | local.get×14865, i32.const×6208, i32.add×3096, local.set×2951, i32.load×2929 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 106,976 | 47,719 | local.get×14428, i32.const×5740, local.set×2644, local.tee×2209, i32.load×2188 |
| 3 | `(i32 i32) -> ()` | 105 | 46,713 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,136 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1045, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,674 | 16,389 | local.get×4649, i32.const×2253, i32.load×1015, i32.add×768, local.set×735 |
| 6 | `(i32 i32) -> ()` | 92 | 28,708 | 13,885 | local.get×4052, i32.const×1569, local.set×854, i32.load×812, local.tee×768 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 76 | 29,529 | 14,197 | local.get×3815, i32.const×1909, local.set×729, br_if×646, i32.load×595 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,422 | 10,624 | local.get×2572, i32.load×1250, i32.const×1130, local.tee×1059, end×795 |
| 10 | `(i32 i32) -> ()` | 86 | 38,157 | 17,155 | local.get×5896, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 141 | 27,761 | 10,291 | local.get×3851, i64.store×1153, i32.const×1140, i32.store×707, i64.const×617 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,142 | 9,036 | local.get×2531, i32.const×1146, local.set×437, local.tee×392, i32.load×386 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,265 | 11,213 | local.get×2704, i32.const×1748, local.set×746, end×609, block×467 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 176 | 41,437 | 18,601 | local.get×5261, i32.const×2117, local.set×1038, br_if×937, i32.load×918 |
| 59 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×701 |
| 89 | `(i32 i32) -> (i32)` | 71 | 24,519 | 9,936 | local.get×2960, i32.const×1304, i64.store×566, local.set×561, i32.load×450 |
| 225 | `(i32 i32) -> ()` | 10 | 39,640 | 19,159 | local.get×6794, i32.load×1878, i32.const×1413, end×1218, i32.add×1087 |
| 252 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 836 | `(i32 i32 i32 i32) -> ()` | 73 | 32,637 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1876 | `(i32 i32) -> (i32)` | 180 | 63,206 | 22,466 | local.get×7809, i32.const×2653, i64.store×2603, i64.load×1550, i64.const×1273 |
| 2331 | `(i32 i32) -> ()` | 112 | 41,734 | 18,495 | local.get×5391, i32.const×1766, local.set×960, local.tee×785, end×708 |
| 2822 | `(i32 i32) -> ()` | 405 | 145,357 | 65,131 | local.get×18688, i32.const×8115, local.set×3861, i32.load×3167, end×2828 |
| 3359 | `(i32 i32 i32 i32) -> ()` | 135 | 27,166 | 12,338 | local.get×3643, i32.const×1377, local.tee×618, br_if×591, local.set×584 |
| 3360 | `(i32 i32) -> ()` | 81 | 38,665 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3384 | `(i32 i32) -> ()` | 157 | 35,193 | 15,682 | local.get×4427, i32.const×2017, local.set×851, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustb
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 644,359 |
| `i32.const` | 271,547 |
| `local.tee` | 117,143 |
| `local.set` | 113,238 |
| `i32.load` | 108,553 |
| `i32.add` | 103,175 |
| `end` | 93,760 |
| `br_if` | 76,262 |
| `i32.store` | 54,533 |
| `block` | 43,907 |
| `i64.store` | 40,097 |
| `i64.const` | 37,667 |
| `call` | 36,062 |
| `if` | 35,976 |
| `i64.load` | 29,474 |
| `i32.sub` | 28,415 |
| `br` | 27,306 |
| `i32.eqz` | 23,096 |
| `select` | 20,775 |
| `i32.and` | 19,979 |
| `i32.load8_u` | 19,872 |
| `i32.ne` | 18,994 |
| `i32.shl` | 18,975 |
| `i32.eq` | 16,673 |
| `i32.store8` | 15,739 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,425/3,425 (degraded: 0)
