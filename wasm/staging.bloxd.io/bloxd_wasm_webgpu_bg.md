# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `uvb2m.710711b0` · analyzed 2027-01-01T22:02:11+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.d0635dde7756e5b54805.wasm
> 6,467,231 bytes (6.2 MB) · sha256 `6204341f4722b299…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `5d6cc01091909768.13603` → `3c8c26046baa0179.13603` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/190 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,511 / 403 |
| Exports / imports | 190 / 404 |
| Code bytes (function bodies) | 4,911,967 (4.7 MB) |
| Total local variables | 37,408 |
| Instructions (scanable bodies) | 2,294,988 |
| Data segments / bytes | 4,403 / 1,499,558 |
| Element segments / entries | 1 / 942 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3c8c26046baa0179.13603` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,689 | 195 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,580 | 3511 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,521 | 190 |
| 9 | element | 1,891 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,918,401 | 3511 |
| 11 | data | 1,535,191 | 4403 |
| 0 | custom:name | 30 | — |

## Types

195 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `oi05.v4u2` | memory | `[128..14648]` |
| 0 | `oi05.RNWx` | func | `(i32) -> (i32)` |
| 1 | `oi05.SoK0` | func | `(i32) -> (f64)` |
| 2 | `oi05.oGSg` | func | `(i32 i32) -> (i32)` |
| 3 | `oi05.Ifv1` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `oi05.BbSm` | func | `(i32) -> ()` |
| 5 | `oi05.drz8` | func | `(i32) -> (i32)` |
| 6 | `oi05.xQ0k` | func | `(i32 i32 i32) -> ()` |
| 7 | `oi05.I6xM` | func | `(i32) -> (i32)` |
| 8 | `oi05.zOfp` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `oi05.Yv9U` | func | `(i32) -> (i32)` |
| 10 | `oi05.DdV7` | func | `(i32 i32) -> ()` |
| 11 | `oi05.r8KD` | func | `(i32 i32) -> ()` |
| 12 | `oi05.dBpo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `oi05.OVzE` | func | `(i32 i32) -> (i32)` |
| 14 | `oi05.F2MH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `oi05.qYnz` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `oi05.HPp7` | func | `(i32) -> (i32)` |
| 17 | `oi05.QJA9` | func | `(i32 i32) -> (i32)` |
| 18 | `oi05.CxRC` | func | `(i32 i32) -> (i32)` |
| 19 | `oi05.pqf0` | func | `(i32 i32) -> ()` |
| 20 | `oi05.j9fq` | func | `(i32) -> (i32)` |
| 21 | `oi05.t2hI` | func | `(i32) -> (i32)` |
| 22 | `oi05.nZ9M` | func | `(i32) -> (i32)` |
| 23 | `oi05.eVmq` | func | `(i32 i32 i32) -> ()` |
| 24 | `oi05.qtuB` | func | `(i32) -> (i32)` |
| 25 | `oi05.ccLN` | func | `(i32 i32) -> (i32)` |
| 26 | `oi05.Mot0` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `oi05.lEda` | func | `(i32 i32) -> (i32)` |
| 28 | `oi05.dBlq` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `oi05.WGN3` | func | `(i32) -> (i32)` |
| 30 | `oi05.YRFC` | func | `(i32) -> (i32)` |
| 31 | `oi05.bS7G` | func | `(i32) -> (i32)` |
| 32 | `oi05.hMd1` | func | `(i32) -> (i32)` |
| 33 | `oi05.qm9A` | func | `(i32) -> (i32)` |
| 34 | `oi05.Lcyv` | func | `(i32) -> (i32)` |
| 35 | `oi05.gDIx` | func | `() -> (i32)` |
| 36 | `oi05.n7Rg` | func | `(i32 i32 i32) -> ()` |
| 37 | `oi05.EQp8` | func | `(i32 i32) -> (i32)` |
| 38 | `oi05.Pcql` | func | `(i32) -> (i32)` |
| 39 | `oi05.kook` | func | `(i32) -> (i32)` |
| 40 | `oi05.ikpP` | func | `(i32) -> ()` |
| 41 | `oi05.wvWC` | func | `(i32) -> (i32)` |
| 42 | `oi05.Jts2` | func | `(i32) -> (i32)` |
| 43 | `oi05.SNnm` | func | `(i32) -> ()` |
| 44 | `oi05.v7uH` | func | `(i32) -> ()` |
| 45 | `oi05.JDjY` | func | `(i32 i32) -> ()` |
| 46 | `oi05.d3B8` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `oi05.jFNq` | func | `(i32) -> ()` |
| 48 | `oi05.CQ0C` | func | `(i32) -> ()` |
| 49 | `oi05.G3S7` | func | `() -> (i32)` |
| 50 | `oi05.IHDL` | func | `(i32 i32) -> (i32)` |
| 51 | `oi05.GGGi` | func | `(i32 i32) -> (i32)` |
| 52 | `oi05.p3om` | func | `(i32) -> (i32)` |
| 53 | `oi05.vaVH` | func | `(i32) -> (i32)` |
| 54 | `oi05.EAOT` | func | `(i32) -> (i32)` |
| 55 | `oi05.tOYl` | func | `(i32 i32) -> ()` |
| 56 | `oi05.baLH` | func | `(i32) -> (i32)` |
| 57 | `oi05.gcIO` | func | `(i32) -> ()` |
| 58 | `oi05.pQqb` | func | `(i32 i32) -> (i32)` |
| 59 | `oi05.sjzT` | func | `(i32) -> (i32)` |
| 60 | `oi05.CVqD` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `oi05.TeB8` | func | `(i32) -> (i32)` |
| 62 | `oi05.Os5k` | func | `(i32 i32) -> ()` |
| 63 | `oi05.pWUm` | func | `(i32 i32) -> (i32)` |
| 64 | `oi05.MLfu` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `oi05.FVYA` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `oi05.uxjE` | func | `(i32) -> (i32)` |
| 67 | `oi05.fLaB` | func | `(i32 i32) -> (i32)` |
| 68 | `oi05.LWoq` | func | `(i32 i32 i32) -> ()` |
| 69 | `oi05.M33B` | func | `(i32 i32) -> ()` |
| 70 | `oi05.ADcN` | func | `(i32) -> (i32)` |
| 71 | `oi05.Mij0` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `oi05.nCFa` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `oi05.wDRb` | func | `(i32) -> ()` |
| 74 | `oi05.mopZ` | func | `(i32 i32 i32) -> ()` |
| 75 | `oi05.wmG1` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `oi05.fntM` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `oi05.jo76` | func | `(i32 i32 f64) -> ()` |
| 78 | `oi05.OuNY` | func | `(i32) -> (i32)` |
| 79 | `oi05.H1GK` | func | `(i32 i32) -> ()` |
| 80 | `oi05.K0Ks` | func | `(i32 i32 i32) -> ()` |
| 81 | `oi05.K51d` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `oi05.FchA` | func | `(i32 i32) -> ()` |
| 83 | `oi05.mmBS` | func | `(i32 i32 i32) -> ()` |
| 84 | `oi05.NBn3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `oi05.xYAa` | func | `(i32) -> ()` |
| 86 | `oi05.QRYF` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `oi05.OMFv` | func | `(i32 i32 i32) -> ()` |
| 88 | `oi05.uzHL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `oi05.hPQe` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `oi05.hddv` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `oi05.Ycbi` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `oi05.K1rF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `oi05.rCAY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `oi05.XxXq` | func | `(i32 i32 i32) -> ()` |
| 95 | `oi05.Oin4` | func | `(i32) -> ()` |
| 96 | `oi05.PjU3` | func | `(i32) -> (i32)` |
| 97 | `oi05.d6Lw` | func | `(i32 i32) -> (i32)` |
| 98 | `oi05.utYf` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `oi05.L7EI` | func | `(i32 i32 i32) -> ()` |
| 100 | `oi05.ZkOe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `oi05.FQLh` | func | `() -> (f64)` |
| 102 | `oi05.wKKu` | func | `() -> (f64)` |
| 103 | `oi05.Dd7A` | func | `(i32 i32) -> ()` |
| 104 | `oi05.X956` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `oi05.BGeX` | func | `(i32) -> (i32)` |
| 106 | `oi05.ahlD` | func | `(i32) -> (i32)` |
| 107 | `oi05.SCjJ` | func | `(i32) -> (i32)` |
| 108 | `oi05.BmQ2` | func | `() -> (i32)` |
| 109 | `oi05.uYgM` | func | `() -> (i32)` |
| 110 | `oi05.HHqB` | func | `() -> (i32)` |
| 111 | `oi05.mZqw` | func | `() -> (i32)` |
| 112 | `oi05.kfyo` | func | `(i32 i32) -> (i32)` |
| 113 | `oi05.iFKz` | func | `(i32) -> ()` |
| 114 | `oi05.XYET` | func | `(i32 i32) -> (i32)` |
| 115 | `oi05.me8V` | func | `(i32) -> (i32)` |
| 116 | `oi05.IkFP` | func | `() -> (f64)` |
| 117 | `oi05.f6SI` | func | `(i32 i32) -> (i32)` |
| 118 | `oi05.sMau` | func | `(i32) -> (i32)` |
| 119 | `oi05.R3kj` | func | `(i32 i32) -> ()` |
| 120 | `oi05.eX73` | func | `(i32 i32) -> ()` |
| 121 | `oi05.e2k6` | func | `(i32 i32) -> ()` |
| 122 | `oi05.sct9` | func | `(i32 f32) -> ()` |
| 123 | `oi05.ucSS` | func | `(i32 f32) -> ()` |
| 124 | `oi05.DAjX` | func | `(i32 i32) -> ()` |
| 125 | `oi05.JPz3` | func | `(i32 i32) -> ()` |
| 126 | `oi05.HW3h` | func | `(i32 i32) -> ()` |
| 127 | `oi05.omG7` | func | `(i32 i32) -> ()` |
| 128 | `oi05.FSEK` | func | `(i32 i32 i32) -> ()` |
| 129 | `oi05.hfDg` | func | `(i32 i32) -> (i32)` |
| 130 | `oi05.IFxW` | func | `(i32 i32) -> (i32)` |
| 131 | `oi05.skLh` | func | `(i32 i32) -> ()` |
| 132 | `oi05.i63Z` | func | `(i32 i32) -> ()` |
| 133 | `oi05.mnis` | func | `(i32 i32) -> ()` |
| 134 | `oi05.O0su` | func | `(i32 i32) -> ()` |
| 135 | `oi05.ky8y` | func | `(i32 f64) -> ()` |
| 136 | `oi05.EStc` | func | `(i32 f64) -> ()` |
| 137 | `oi05.Bn7l` | func | `(i32 i32) -> ()` |
| 138 | `oi05.UOQV` | func | `(i32 i32 i32) -> ()` |
| 139 | `oi05.Oihb` | func | `(i32 i32) -> ()` |
| 140 | `oi05.Kb87` | func | `(i32 i32) -> (i32)` |
| 141 | `oi05.Rm23` | func | `(i32 i32 i32) -> ()` |
| 142 | `oi05.ORI5` | func | `(i32 i32 i32) -> ()` |
| 143 | `oi05.cu6h` | func | `(i32 i32) -> (i32)` |
| 144 | `oi05.zxyi` | func | `(i32 i32) -> (i32)` |
| 145 | `oi05.RIWg` | func | `(i32 i32 i32) -> ()` |
| 146 | `oi05.jFmc` | func | `(i32 i32 i32) -> ()` |
| 147 | `oi05.nmyV` | func | `(i32 i32) -> (i32)` |
| 148 | `oi05.rqqm` | func | `(i32 i32) -> (i32)` |
| 149 | `oi05.dJFA` | func | `(i32) -> (i32)` |
| 150 | `oi05.e3VH` | func | `(i32) -> (i32)` |
| 151 | `oi05.VyLU` | func | `(i32 i32) -> ()` |
| 152 | `oi05.xb9o` | func | `(i32 i32) -> ()` |
| 153 | `oi05.Vofc` | func | `(i32 i32) -> ()` |
| 154 | `oi05.i6EP` | func | `(i32 i32) -> ()` |
| 155 | `oi05.y440` | func | `(i32 i32) -> ()` |
| 156 | `oi05.OkXB` | func | `(i32 i32) -> ()` |
| 157 | `oi05.JTWu` | func | `(i32 i32) -> ()` |
| 158 | `oi05.JN9s` | func | `(i32 f64) -> ()` |
| 159 | `oi05.wq3C` | func | `(i32 i32) -> ()` |
| 160 | `oi05.CwmM` | func | `(i32 i32) -> ()` |
| 161 | `oi05.h3lY` | func | `(i32 i32) -> ()` |
| 162 | `oi05.DDke` | func | `(i32 i32) -> ()` |
| 163 | `oi05.DhOg` | func | `(i32 i32) -> ()` |
| 164 | `oi05.lnQJ` | func | `(i32 i32) -> ()` |
| 165 | `oi05.dA4w` | func | `(i32 i32) -> ()` |
| 166 | `oi05.Q9uT` | func | `(i32 i32) -> ()` |
| 167 | `oi05.Gzwo` | func | `(i32 i32) -> ()` |
| 168 | `oi05.A59u` | func | `(i32 i32 i32) -> ()` |
| 169 | `oi05.Ad4S` | func | `(i32 i32 i32) -> ()` |
| 170 | `oi05.dyDy` | func | `(i32 i32) -> (i32)` |
| 171 | `oi05.b9UM` | func | `(i32 i32) -> ()` |
| 172 | `oi05.T8Ps` | func | `(i32 i32) -> ()` |
| 173 | `oi05.LBKE` | func | `(i32 f64) -> ()` |
| 174 | `oi05.tFqs` | func | `(i32 i32) -> ()` |
| 175 | `oi05.CcBa` | func | `(i32 i32) -> ()` |
| 176 | `oi05.XOas` | func | `(i32 i32) -> ()` |
| 177 | `oi05.EZ6q` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `oi05.kSFc` | func | `(i32 i32) -> ()` |
| 179 | `oi05.SbqZ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `oi05.I5VC` | func | `(i32 f64) -> ()` |
| 181 | `oi05.CaZk` | func | `(i32 f64) -> ()` |
| 182 | `oi05.KXrl` | func | `(i32 f64) -> ()` |
| 183 | `oi05.uICO` | func | `(i32 f64) -> ()` |
| 184 | `oi05.V6As` | func | `(i32 i32) -> ()` |
| 185 | `oi05.qpwT` | func | `(i32 i32) -> ()` |
| 186 | `oi05.M6Ch` | func | `(i32 i32) -> ()` |
| 187 | `oi05.aWGy` | func | `(i32 i32) -> ()` |
| 188 | `oi05.PMuk` | func | `(i32 i32) -> ()` |
| 189 | `oi05.M9HK` | func | `(i32 i32 i32) -> ()` |
| 190 | `oi05.WEk6` | func | `(i32 i32) -> ()` |
| 191 | `oi05.EAQR` | func | `(i32 f32) -> ()` |
| 192 | `oi05.bzsw` | func | `(i32 i32) -> ()` |
| 193 | `oi05.Ln9h` | func | `(i32 i32) -> ()` |
| 194 | `oi05.liOz` | func | `(i32 i32) -> ()` |
| 195 | `oi05.YCMu` | func | `(i32 i32) -> ()` |
| 196 | `oi05.gF0X` | func | `(i32 i32) -> ()` |
| 197 | `oi05.Gimw` | func | `(i32 i32) -> ()` |
| 198 | `oi05.zErZ` | func | `(i32 i32) -> ()` |
| 199 | `oi05.nPdo` | func | `(i32 i32) -> ()` |
| 200 | `oi05.DvKj` | func | `(i32 i32) -> ()` |
| 201 | `oi05.zr9t` | func | `(i32 i32) -> ()` |
| 202 | `oi05.UoXj` | func | `(i32 i32) -> ()` |
| 203 | `oi05.nNxq` | func | `(i32 i32) -> ()` |
| 204 | `oi05.ZLt0` | func | `(i32 i32) -> (i32)` |
| 205 | `oi05.nxK2` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `oi05.hpWW` | func | `(i32 i32) -> ()` |
| 207 | `oi05.va7Z` | func | `(i32 i32 i32) -> ()` |
| 208 | `oi05.dHBn` | func | `(i32 i32) -> (i32)` |
| 209 | `oi05.Adao` | func | `(i32) -> (i32)` |
| 210 | `oi05.TwdC` | func | `(i32 i32) -> ()` |
| 211 | `oi05.yz8x` | func | `(i32 i32) -> ()` |
| 212 | `oi05.RsHh` | func | `(i32 i32) -> ()` |
| 213 | `oi05.PZBQ` | func | `(i32 i32) -> ()` |
| 214 | `oi05.oVMJ` | func | `(i32 i32) -> ()` |
| 215 | `oi05.YDk7` | func | `(i32 i32) -> ()` |
| 216 | `oi05.hyKv` | func | `(i32 i32) -> ()` |
| 217 | `oi05.Ema7` | func | `(i32 i32) -> ()` |
| 218 | `oi05.jx8m` | func | `(i32) -> (i32)` |
| 219 | `oi05.t3DO` | func | `(i32 i32 i32) -> ()` |
| 220 | `oi05.ItEj` | func | `(i32 i32) -> ()` |
| 221 | `oi05.aSzK` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `oi05.wbxc` | func | `(i32 i32) -> ()` |
| 223 | `oi05.cFF5` | func | `(i32) -> ()` |
| 224 | `oi05.YO6y` | func | `(i32 i32) -> ()` |
| 225 | `oi05.fPMi` | func | `(i32) -> (i32)` |
| 226 | `oi05.NyJy` | func | `(i32 i32 i32) -> ()` |
| 227 | `oi05.aZck` | func | `(i32 i32) -> ()` |
| 228 | `oi05.hgXz` | func | `(i32 i32) -> ()` |
| 229 | `oi05.EhuC` | func | `(i32 i32) -> ()` |
| 230 | `oi05.KvM7` | func | `(i32 i32) -> ()` |
| 231 | `oi05.I8OP` | func | `(i32 i32) -> (i32)` |
| 232 | `oi05.Fqsp` | func | `(i32 i32) -> ()` |
| 233 | `oi05.uiuW` | func | `(i32 i32) -> ()` |
| 234 | `oi05.vHXu` | func | `(i32 i32) -> ()` |
| 235 | `oi05.ZEwO` | func | `(i32 i32) -> ()` |
| 236 | `oi05.BVf7` | func | `(i32 i32) -> ()` |
| 237 | `oi05.uuDI` | func | `(i32 i32) -> ()` |
| 238 | `oi05.va4x` | func | `(i32 i32) -> ()` |
| 239 | `oi05.HSSz` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `oi05.pWAc` | func | `(i32) -> (i32)` |
| 241 | `oi05.aW1D` | func | `(i32) -> ()` |
| 242 | `oi05.oIfy` | func | `(i32 f64) -> ()` |
| 243 | `oi05.mdjh` | func | `(i32 i32) -> ()` |
| 244 | `oi05.ayIU` | func | `(i32 i32) -> ()` |
| 245 | `oi05.mTlE` | func | `(i32 i32 i32) -> ()` |
| 246 | `oi05.KO5k` | func | `(i32 i32) -> (i32)` |
| 247 | `oi05.MEBk` | func | `(i32 i32) -> ()` |
| 248 | `oi05.crLO` | func | `(i32 i32) -> ()` |
| 249 | `oi05.aRqj` | func | `(i32 i32) -> ()` |
| 250 | `oi05.iyrR` | func | `(i32 i32 i32) -> ()` |
| 251 | `oi05.LoUC` | func | `(i32 i32) -> ()` |
| 252 | `oi05.Cl8j` | func | `(i32 i32) -> ()` |
| 253 | `oi05.KKtM` | func | `(i32 i32) -> ()` |
| 254 | `oi05.Py0W` | func | `(i32 i32 i32) -> ()` |
| 255 | `oi05.LB6k` | func | `(i32 i32) -> ()` |
| 256 | `oi05.lbED` | func | `(i32 i32) -> ()` |
| 257 | `oi05.w49k` | func | `(i32 i32 i32) -> ()` |
| 258 | `oi05.X7sl` | func | `(i32 i32) -> (i32)` |
| 259 | `oi05.FLcj` | func | `(i32 i32) -> ()` |
| 260 | `oi05.qwYQ` | func | `(i32 i32 i32) -> ()` |
| 261 | `oi05.QDYY` | func | `(i32 i32) -> ()` |
| 262 | `oi05.uIfi` | func | `(i32 f64) -> ()` |
| 263 | `oi05.OE6N` | func | `(i32 i32) -> ()` |
| 264 | `oi05.OlDd` | func | `(i32 f64) -> ()` |
| 265 | `oi05.idFu` | func | `(i32 i32 i32) -> ()` |
| 266 | `oi05.tcOL` | func | `(i32 i32) -> ()` |
| 267 | `oi05.sOxD` | func | `(i32 i32 i32) -> ()` |
| 268 | `oi05.uRm5` | func | `(i32 i32) -> ()` |
| 269 | `oi05.qg4a` | func | `(i32 i32) -> ()` |
| 270 | `oi05.HRJL` | func | `(i32 i32) -> ()` |
| 271 | `oi05.bnUM` | func | `(i32 i32 i32) -> ()` |
| 272 | `oi05.UeDf` | func | `(i32 i32) -> ()` |
| 273 | `oi05.V9T7` | func | `(i32 i32) -> ()` |
| 274 | `oi05.lv7v` | func | `(i32 i32) -> ()` |
| 275 | `oi05.x62w` | func | `(i32 i32) -> ()` |
| 276 | `oi05.dz8o` | func | `(i32 f32) -> ()` |
| 277 | `oi05.tkTd` | func | `(i32 f32) -> ()` |
| 278 | `oi05.y47m` | func | `(i32 i32) -> ()` |
| 279 | `oi05.JzP1` | func | `(i32 i32) -> ()` |
| 280 | `oi05.PVcu` | func | `(i32 i32) -> ()` |
| 281 | `oi05.hepG` | func | `(i32 i32) -> ()` |
| 282 | `oi05.agvz` | func | `(i32 i32) -> ()` |
| 283 | `oi05.ZywF` | func | `(i32 i32) -> ()` |
| 284 | `oi05.zXuG` | func | `(i32 i32) -> ()` |
| 285 | `oi05.iOcL` | func | `(i32 i32) -> ()` |
| 286 | `oi05.sAbN` | func | `(i32 i32) -> ()` |
| 287 | `oi05.MKlC` | func | `(i32 i32) -> ()` |
| 288 | `oi05.kjXL` | func | `(i32 i32) -> ()` |
| 289 | `oi05.xX9d` | func | `(i32 i32) -> ()` |
| 290 | `oi05.tdmQ` | func | `(i32 i32) -> ()` |
| 291 | `oi05.ei3W` | func | `(i32 i32) -> ()` |
| 292 | `oi05.BzDc` | func | `(i32 i32) -> ()` |
| 293 | `oi05.aBTA` | func | `(i32 i32) -> ()` |
| 294 | `oi05.puK8` | func | `(i32 i32) -> ()` |
| 295 | `oi05.ShD3` | func | `(i32 i32) -> ()` |
| 296 | `oi05.r6tj` | func | `(i32 i32 i32) -> ()` |
| 297 | `oi05.wpqb` | func | `(i32 i32 i32) -> ()` |
| 298 | `oi05.Kgi2` | func | `(i32 i32) -> ()` |
| 299 | `oi05.PRMf` | func | `(i32 i32) -> ()` |
| 300 | `oi05.UnCh` | func | `(i32 i32) -> ()` |
| 301 | `oi05.KCik` | func | `(i32 i32) -> ()` |
| 302 | `oi05.iVNn` | func | `(i32 i32) -> ()` |
| 303 | `oi05.vZ16` | func | `(i32 i32) -> ()` |
| 304 | `oi05.Abt8` | func | `(i32 i32) -> ()` |
| 305 | `oi05.mQTV` | func | `(i32 i32) -> ()` |
| 306 | `oi05.avZN` | func | `(i32 i32) -> ()` |
| 307 | `oi05.q3iC` | func | `(i32 i32) -> ()` |
| 308 | `oi05.KRxb` | func | `(i32 i32) -> ()` |
| 309 | `oi05.caRl` | func | `(i32 i32) -> (i32)` |
| 310 | `oi05.Mxpg` | func | `(i32 i32) -> ()` |
| 311 | `oi05.IQaL` | func | `(i32 i32 i32) -> ()` |
| 312 | `oi05.i8Kr` | func | `(i32 i32) -> ()` |
| 313 | `oi05.QveD` | func | `(i32 i32) -> ()` |
| 314 | `oi05.J6Nv` | func | `(i32 i32) -> ()` |
| 315 | `oi05.vpG6` | func | `(i32 i32 i32) -> ()` |
| 316 | `oi05.Sqke` | func | `(i32 i32) -> (i32)` |
| 317 | `oi05.HHi4` | func | `(i32 i32 i32) -> ()` |
| 318 | `oi05.m9Nx` | func | `(i32 i32 i32) -> ()` |
| 319 | `oi05.dWHB` | func | `(i32 i32) -> ()` |
| 320 | `oi05.w5qT` | func | `(i32 i32) -> ()` |
| 321 | `oi05.HIHy` | func | `(i32 i32) -> ()` |
| 322 | `oi05.jJv8` | func | `(i32 i32) -> ()` |
| 323 | `oi05.XYGh` | func | `(i32 i32) -> (i32)` |
| 324 | `oi05.pzk0` | func | `(i32) -> (i32)` |
| 325 | `oi05.qNPx` | func | `(i32) -> (i32)` |
| 326 | `oi05.FyHx` | func | `(i32) -> (i32)` |
| 327 | `oi05.yWaB` | func | `(i32) -> (i32)` |
| 328 | `oi05.RhX9` | func | `(i32) -> (i32)` |
| 329 | `oi05.bY2P` | func | `(i32) -> (i32)` |
| 330 | `oi05.y03a` | func | `(i32) -> (i32)` |
| 331 | `oi05.rAAS` | func | `(i32) -> (i32)` |
| 332 | `oi05.Mt78` | func | `(i32) -> (i32)` |
| 333 | `oi05.lNsH` | func | `(i32) -> (i32)` |
| 334 | `oi05.K7KM` | func | `(i32) -> (i32)` |
| 335 | `oi05.D8mv` | func | `(i32) -> (i32)` |
| 336 | `oi05.Egki` | func | `(i32) -> (i32)` |
| 337 | `oi05.lgGT` | func | `(i32) -> (i32)` |
| 338 | `oi05.UCxQ` | func | `(i32) -> (f64)` |
| 339 | `oi05.MoH3` | func | `(i32) -> (f64)` |
| 340 | `oi05.W48h` | func | `(i32) -> (i32)` |
| 341 | `oi05.fV1g` | func | `(i32) -> (f64)` |
| 342 | `oi05.H2Jb` | func | `(i32) -> (i32)` |
| 343 | `oi05.tReL` | func | `(i32) -> (i32)` |
| 344 | `oi05.ANB7` | func | `(i32) -> (i32)` |
| 345 | `oi05.Tb7u` | func | `(i32) -> (i32)` |
| 346 | `oi05.PTlu` | func | `(i32) -> (i32)` |
| 347 | `oi05.DgDY` | func | `(i32) -> (i32)` |
| 348 | `oi05.kj6B` | func | `(i32) -> (i32)` |
| 349 | `oi05.aLGj` | func | `(i32) -> (i32)` |
| 350 | `oi05.JGUW` | func | `(i32) -> (i32)` |
| 351 | `oi05.xuCC` | func | `(i32) -> (i32)` |
| 352 | `oi05.KbOa` | func | `(i32) -> (i32)` |
| 353 | `oi05.EML1` | func | `(i32) -> (i32)` |
| 354 | `oi05.ZiJp` | func | `(i32) -> (i32)` |
| 355 | `oi05.lj5N` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `oi05.PDvw` | func | `() -> (i32)` |
| 357 | `oi05.BwoG` | func | `(i32 i32) -> ()` |
| 358 | `oi05.QdKr` | func | `(i32 i32 i32) -> ()` |
| 359 | `oi05.Rgak` | func | `(i32 i32 i32) -> ()` |
| 360 | `oi05.vyfd` | func | `(i32 i32) -> (i32)` |
| 361 | `oi05.xdof` | func | `(i32) -> (i32)` |
| 362 | `oi05.BGVI` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `oi05.ptIE` | func | `(i32) -> ()` |
| 364 | `oi05.ghOd` | func | `(i32) -> (i32)` |
| 365 | `oi05.NkGA` | func | `(i32 i32) -> ()` |
| 366 | `oi05.SJBt` | func | `(i32) -> (i32)` |
| 367 | `oi05.LC2Q` | func | `(i32) -> (i32)` |
| 368 | `oi05.VjLz` | func | `(i32) -> (i32)` |
| 369 | `oi05.QJxI` | func | `(i32) -> (i32)` |
| 370 | `oi05.c83y` | func | `(i32 i32) -> ()` |
| 371 | `oi05.X8jA` | func | `(i32 i32) -> ()` |
| 372 | `oi05.TpAt` | func | `(i32 i32) -> ()` |
| 373 | `oi05.ngmi` | func | `(i32 i32) -> ()` |
| 374 | `oi05.Rfmv` | func | `(i32 i32) -> ()` |
| 375 | `oi05.yR0G` | func | `(i32 i32) -> ()` |
| 376 | `oi05.rEug` | func | `(i32 i32) -> ()` |
| 377 | `oi05.RHSb` | func | `(i32 i32 i32) -> ()` |
| 378 | `oi05.Cs59` | func | `(i32 i32) -> ()` |
| 379 | `oi05.n1bf` | func | `(i32 i32) -> (i32)` |
| 380 | `oi05.C3zU` | func | `(i32) -> (i32)` |
| 381 | `oi05.EYYI` | func | `(i32) -> (i32)` |
| 382 | `oi05.amEj` | func | `(i32 i32) -> ()` |
| 383 | `oi05.htSm` | func | `(i32) -> (i32)` |
| 384 | `oi05.fhj8` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `oi05.uoaE` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `oi05.QP9F` | func | `(i32 i32) -> ()` |
| 387 | `oi05.BuLb` | func | `(i32) -> (i32)` |
| 388 | `oi05.pidA` | func | `(i32) -> (i32)` |
| 389 | `oi05.Zppq` | func | `(i32) -> (i32)` |
| 390 | `oi05.LNkR` | func | `(i32) -> (i32)` |
| 391 | `oi05.izjI` | func | `(i32) -> (i32)` |
| 392 | `oi05.YvKq` | func | `(i32) -> (i32)` |
| 393 | `oi05.bqt0` | func | `(i32 i32) -> ()` |
| 394 | `oi05.sE24` | func | `(i32 i32) -> (i32)` |
| 395 | `oi05.Ra14` | func | `(i32 i32) -> (i32)` |
| 396 | `oi05.D42P` | func | `(i32 i32) -> (i32)` |
| 397 | `oi05.wbDI` | func | `(i32 i32) -> (i32)` |
| 398 | `oi05.M94W` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

190 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `vDYH` | func | 2503 | `(i32 f64 f64 f64) -> (i32)` |
| `kDBn` | func | 2951 | `(i32) -> (i32)` |
| `CDBU` | func | 2337 | `(i32) -> ()` |
| `La24` | func | 3146 | `(i32) -> ()` |
| `BTsa` | func | 3739 | `(i32 i32 i32) -> ()` |
| `isRy` | func | 3811 | `(i32) -> ()` |
| `GAeo` | func | 1554 | `(i32) -> (i32)` |
| `DCgP` | func | 3052 | `(i32) -> (i32)` |
| `UA6x` | func | 2952 | `(i32 i32 f64) -> ()` |
| `ZNQT` | func | 3864 | `() -> (f64)` |
| `g2ch` | func | 3685 | `(i32) -> (i32 i32)` |
| `Y7hO` | func | 3687 | `(i32) -> (i32 i32)` |
| `yoHl` | func | 3766 | `() -> (i32)` |
| `XUYJ` | func | 3702 | `() -> (i32 i32)` |
| `v3Ye` | func | 3682 | `(i32) -> (i32 i32)` |
| `eqgv` | func | 3054 | `(i32 i32) -> ()` |
| `t7Yb` | func | 3066 | `(i32 i32) -> (i32)` |
| `dJ7F` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `Lene` | func | 3011 | `(i32 i32) -> ()` |
| `t3sw` | func | 935 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `BTYA` | func | 2272 | `(i32 i32 i32 i32) -> (i32)` |
| `syFq` | func | 1835 | `(i32 i32) -> (i32)` |
| `x1zy` | func | 2153 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `egwj` | func | 3078 | `(i32 i32) -> ()` |
| `tTXO` | func | 857 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KCeA` | func | 3699 | `() -> (i32 i32)` |
| `lfhO` | global | 1 | `` |
| `txlz` | func | 2776 | `(i32 i32 i32 i32 i32) -> ()` |
| `XJnh` | func | 753 | `(i32 i32) -> (i32)` |
| `xKdx` | func | 3034 | `(i32) -> (i32)` |
| `OCio` | func | 1996 | `(i32 i32 i32 i32 i32) -> ()` |
| `iXNe` | func | 1596 | `(i32) -> ()` |
| `cPPX` | func | 3669 | `(i32 i32) -> (i32 i32)` |
| `Xej5` | func | 3680 | `(i32) -> (i32 i32)` |
| `RvMz` | func | 1095 | `(i32 i32) -> (i32)` |
| `BWWa` | func | 823 | `(i32) -> (i32)` |
| `F2Rc` | func | 2526 | `(i32 i32) -> ()` |
| `B8iC` | func | 1496 | `(i32 i32 i32 i32) -> (i32)` |
| `tM11` | func | 3077 | `(i32) -> (i32)` |
| `a07F` | func | 1572 | `(i32) -> (i32)` |
| `WRHP` | func | 3382 | `(i32) -> (i32)` |
| `V3Qs` | func | 1949 | `(i32 i32) -> (i32)` |
| `RoQX` | func | 2681 | `(i32 i32) -> (i32)` |
| `GYMj` | func | 3048 | `(i32) -> ()` |
| `ukId` | func | 2527 | `(i32 i32) -> (i32)` |
| `CBkK` | func | 3673 | `(i32 i32) -> (i32 i32)` |
| `T7lQ` | func | 854 | `(i32 i32) -> (i32)` |
| `qT0O` | func | 1377 | `(i32 i32) -> ()` |
| `qa6a` | func | 2778 | `(i32 i32) -> ()` |
| `v43k` | func | 1966 | `(i32 f64 f64 f64) -> (i32)` |
| `tvbp` | func | 3670 | `(i32 i32) -> (i32 i32)` |
| `T6iH` | func | 2862 | `(i32 i32) -> (i32)` |
| `h5Eo` | func | 3031 | `(i32) -> (i32)` |
| `BjLC` | func | 2246 | `(i32 f64) -> (f64)` |
| `rhFd` | func | 3049 | `(i32 i32 i32) -> (i32)` |
| `kAtH` | func | 1642 | `(i32 i32 i32) -> (i32)` |
| `LDlv` | func | 2863 | `(i32 i32) -> (i32)` |
| `Bzd1` | func | 2864 | `(i32 i32) -> (i32)` |
| `Befc` | func | 2245 | `() -> (i32)` |
| `nQPN` | func | 3886 | `() -> (i32)` |
| `InRf` | func | 2459 | `(i32 i32) -> ()` |
| `WkIv` | func | 3033 | `(i32) -> (i32)` |
| `FrcM` | func | 3030 | `(i32) -> (i32)` |
| `TCKB` | func | 1627 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `ST0p` | func | 2552 | `(i32 i32 f64) -> ()` |
| `Kfpn` | func | 3684 | `(i32) -> (i32 i32)` |
| `Uiwy` | func | 3168 | `() -> (i32)` |
| `Y9OU` | func | 1695 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tvin` | func | 1067 | `(i32 i32) -> (i32)` |
| `ZzEK` | func | 3244 | `(i32 i32) -> ()` |
| `FURK` | func | 3036 | `(i32) -> (i32)` |
| `SWe3` | func | 3701 | `() -> (i32 i32)` |
| `l1RJ` | func | 1881 | `(i32 i32 i32) -> (i32)` |
| `gVCR` | func | 3029 | `(i32) -> (f64)` |
| `ykS1` | func | 1052 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `nKMh` | func | 3414 | `(i32 f32 f32) -> ()` |
| `FYSq` | func | 3896 | `(f64) -> (f64)` |
| `vDET` | func | 2418 | `(i32) -> (i32)` |
| `QqUF` | func | 2926 | `(i32) -> (f64)` |
| `dJnj` | func | 3813 | `() -> ()` |
| `TaWo` | func | 3900 | `() -> (i32)` |
| `l5Pa` | func | 3737 | `(i32 i32 i32) -> (i32)` |
| `INXN` | func | 2485 | `(i32 f64) -> (i32)` |
| `u6cf` | func | 3420 | `(i32) -> ()` |
| `bLOS` | func | 3901 | `() -> (i32)` |
| `H9Wz` | func | 3657 | `(i32 i32 i32) -> (i32 i32)` |
| `jFu6` | func | 3681 | `(i32) -> (i32 i32)` |
| `E9ug` | func | 3408 | `(i32) -> (i32)` |
| `sc5B` | func | 2708 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZBJz` | func | 3259 | `(i32 i32) -> ()` |
| `kvpE` | func | 3686 | `(i32) -> (i32 i32)` |
| `SS4h` | func | 3047 | `(i32 i32) -> ()` |
| `dWN5` | func | 1096 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `u9Sg` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `J7AP` | func | 3125 | `(i32) -> ()` |
| `SvxC` | func | 3107 | `(i32 i32) -> ()` |
| `Iwv3` | func | 1868 | `(i32 i32) -> (i32)` |
| `qXgZ` | func | 2306 | `(i32 i32) -> ()` |
| `FQ8h` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `eZAw` | func | 734 | `(i32 i32 i32) -> (i32)` |
| `x1bc` | func | 949 | `(i32 i32 i32) -> (i32)` |
| `UfE2` | func | 1115 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `e2mW` | func | 1869 | `(i32 i32) -> (i32)` |
| `JYrs` | func | 3825 | `(i32) -> ()` |
| `jQDE` | func | 1855 | `(i32 i32) -> (i32)` |
| `CWJ7` | global | 2 | `` |
| `BQ3I` | func | 929 | `(i32 i32 i32 i32) -> (i32)` |
| `XZ2B` | func | 3375 | `(i32) -> (i32)` |
| `rSu2` | func | 2632 | `(i32 f64) -> (i32)` |
| `xAOS` | func | 3262 | `(i32 i32 i32) -> (i32)` |
| `lNL6` | func | 1819 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v9NH` | func | 3012 | `(i32) -> (i32)` |
| `nCZk` | func | 1767 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Spvw` | func | 1726 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lZcb` | func | 2916 | `(i32 i32 i32 i32) -> (i32)` |
| `EtxB` | func | 3667 | `(i32 i32) -> (i32 i32)` |
| `BDBi` | func | 3869 | `(i32) -> (i32)` |
| `TAqD` | func | 2014 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `u2bT` | func | 1495 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `oBj7` | func | 2299 | `(i32 i32 f64 f64 f64) -> ()` |
| `TLPK` | func | 1872 | `(i32 f64) -> (f64)` |
| `hNRS` | func | 2329 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `KATY` | func | 2896 | `(i32 i32) -> (i32)` |
| `Gurb` | func | 2643 | `(i32 i32) -> (i32)` |
| `LAUS` | func | 3055 | `(i32) -> (i32)` |
| `SLqW` | func | 2973 | `(i32) -> (i32)` |
| `V8ci` | func | 846 | `(i32 i32) -> (i32)` |
| `eABV` | func | 1553 | `(i32 i32 i32) -> (i32)` |
| `LWRQ` | func | 3076 | `(i32) -> (i32)` |
| `O3ne` | func | 3700 | `() -> (i32 i32)` |
| `i0En` | func | 3472 | `(i32) -> (f64)` |
| `cHvs` | func | 3067 | `(i32 i32) -> (i32)` |
| `aolV` | func | 3672 | `(i32 i32) -> (i32 i32)` |
| `rlhm` | func | 2395 | `(i32) -> (i32)` |
| `fPZc` | func | 1530 | `(i32 i32 i32) -> ()` |
| `RwnJ` | func | 2742 | `(i32) -> (i32)` |
| `rcop` | func | 3636 | `(i32 i32) -> ()` |
| `i96y` | func | 1704 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `WGIg` | func | 1600 | `(i32 i32) -> (i32)` |
| `Isgw` | func | 2320 | `(i32 i32) -> (i32)` |
| `Ahed` | func | 3023 | `() -> (i32)` |
| `DY3a` | func | 3658 | `(i32 i32 i32) -> (i32 i32)` |
| `Ha24` | func | 3065 | `(i32) -> (i32)` |
| `vjkA` | func | 3053 | `(i32) -> (i32)` |
| `o1BV` | func | 1935 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PwLB` | func | 3038 | `(i32) -> (i32)` |
| `ma4l` | func | 3800 | `(i32 i32 i32) -> ()` |
| `SyXq` | func | 1826 | `(i32 i32 i32 i32) -> (i32)` |
| `DSvl` | func | 2419 | `(i32 i32 i32 i32) -> ()` |
| `oOTh` | func | 3167 | `(i32 i32) -> ()` |
| `ssHt` | func | 1962 | `(i32 i32) -> ()` |
| `nizu` | func | 2734 | `(i32 f64) -> (i32)` |
| `MYEx` | func | 2013 | `(i32 i32 i32 i32) -> (i32)` |
| `LWp0` | func | 2782 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `W4u1` | func | 2806 | `(i32 i32) -> ()` |
| `WszK` | func | 1723 | `(i32 i32) -> (i32)` |
| `BFk6` | func | 3668 | `(i32 i32) -> (i32 i32)` |
| `UF30` | func | 3598 | `() -> ()` |
| `o29g` | func | 3035 | `(i32) -> (i32)` |
| `texO` | func | 3895 | `() -> (i32)` |
| `tJvB` | func | 3032 | `(i32) -> (i32)` |
| `chqv` | func | 3621 | `(i32 i32) -> (i32)` |
| `Yowb` | func | 3629 | `(i32 i32 i32 i32) -> (i32)` |
| `r6k7` | func | 3870 | `(i32) -> ()` |
| `CIYY` | func | 3075 | `(i32) -> (i32)` |
| `DYE6` | func | 1142 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KfP6` | func | 1906 | `(i32 i32 i32 i32) -> (i32)` |
| `N5Pc` | func | 1581 | `(i32) -> (i32)` |
| `msyJ` | func | 2233 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jseY` | func | 1777 | `() -> (i32)` |
| `oOa0` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `ECY9` | func | 898 | `(i32 i32) -> (i32)` |
| `ZG5L` | func | 2253 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `h7Qp` | func | 2098 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `pp8K` | func | 2628 | `(i32 i32) -> ()` |
| `MOKJ` | func | 2141 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Jsy8` | func | 3037 | `(i32) -> (i32)` |
| `ZWXo` | func | 3398 | `(i32) -> (i32)` |
| `uUsT` | func | 3822 | `(i32) -> ()` |
| `C02d` | func | 2861 | `(i32 i32) -> (i32)` |
| `BX1W` | func | 3671 | `(i32 i32) -> (i32 i32)` |
| `voa5` | func | 3683 | `(i32) -> (i32 i32)` |
| `gDgC` | func | 2048 | `(i32) -> ()` |
| `g2qp` | func | 3728 | `(i32 i32 i32 i32) -> ()` |
| `pMK7` | func | 1696 | `(i32 f64 f64) -> (i32)` |
| `uchx` | func | 2603 | `(i32) -> (i32)` |
| `Gj4w` | func | 1800 | `(i32 i32 i32 i32) -> ()` |
| `JYZc` | func | 2169 | `(i32 i32) -> (i32)` |
| `JR6c` | func | 3450 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 943 · max 943
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2735360, `i32` = i32.const 2736464

## Functions

- 3,511 bodies · 4,911,967 code bytes · avg 1.4 KB
- instruction scan: 3,511 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 189 |
| <= 64 bytes | 136 |
| <= 128 bytes | 307 |
| <= 256 bytes | 448 |
| <= 512 bytes | 817 |
| <= 1024 bytes | 717 |
| <= 2048 bytes | 494 |
| <= 4096 bytes | 216 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 200,973 | 90,975 | local.get×26763, i32.const×9962, i32.load×5735, local.set×4983, local.tee×4715 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,447 | 55,052 | local.get×15615, i32.const×6517, i32.add×3218, i32.load×3084, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 170 | 106,642 | 47,699 | local.get×14362, i32.const×5741, local.set×2605, local.tee×2216, i32.load×2208 |
| 3 | `(i32 i32 i32) -> ()` | 72 | 39,002 | 17,455 | local.get×4958, i32.const×2400, i32.load×1052, i32.add×829, local.set×799 |
| 4 | `(i32 i32) -> ()` | 105 | 35,108 | 15,235 | local.get×4513, i32.const×1648, local.set×822, i32.add×698, local.tee×663 |
| 5 | `(i32 i32) -> ()` | 95 | 30,394 | 14,684 | local.get×4304, i32.const×1639, local.set×908, i32.load×861, local.tee×827 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 82 | 30,042 | 14,388 | local.get×3895, i32.const×1894, local.set×740, br_if×659, i32.load×644 |
| 7 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,357 | 20,367 | local.get×5453, i32.const×2289, local.tee×1206, i32.add×1046, local.set×1032 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,585 | 10,699 | local.get×2592, i32.load×1260, i32.const×1135, local.tee×1069, end×800 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,563 | 11,061 | local.get×3068, i32.const×1562, local.set×742, i32.add×626, local.tee×528 |
| 12 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 142 | 26,905 | 10,015 | local.get×3726, i32.const×1154, i64.store×1082, i32.store×710, i64.const×582 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,744 | 12,385 | local.get×3698, i32.const×1558, local.set×971, i32.add×645, i32.load×637 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 20,396 | 9,186 | local.get×2577, i32.const×1156, local.set×452, local.tee×400, i32.load×396 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 29 | `(i32 i32 i32 i32) -> (i32)` | 177 | 47,098 | 21,320 | local.get×5932, i32.const×2499, local.set×1225, br_if×1103, i32.load×1065 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 84 | `(i32 i32) -> (i32)` | 75 | 24,912 | 10,122 | local.get×3027, i32.const×1314, i64.store×599, local.set×563, i32.load×460 |
| 227 | `(i32 i32) -> ()` | 10 | 39,257 | 18,976 | local.get×6711, i32.load×1846, i32.const×1437, end×1202, i32.add×1085 |
| 258 | `(i32) -> ()` | 17 | 24,245 | 11,363 | local.get×2836, i32.load×1546, i32.const×1245, local.tee×1045, end×887 |
| 851 | `(i32 i32 i32 i32) -> ()` | 73 | 34,020 | 15,938 | local.get×4724, i32.const×1980, i32.load×1143, i32.add×942, local.set×864 |
| 1917 | `(i32 i32) -> (i32)` | 180 | 65,181 | 23,092 | local.get×7967, i32.const×2772, i64.store×2618, i64.load×1551, i64.const×1280 |
| 2393 | `(i32 i32) -> ()` | 108 | 43,015 | 19,106 | local.get×5574, i32.const×1793, local.set×1007, local.tee×828, end×735 |
| 2885 | `(i32 i32) -> ()` | 403 | 150,646 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3446 | `(i32 i32 i32 i32) -> ()` | 135 | 27,508 | 12,510 | local.get×3739, i32.const×1398, local.tee×629, br_if×588, local.set×581 |
| 3447 | `(i32 i32) -> ()` | 81 | 38,632 | 18,599 | local.get×5435, i32.const×2273, i32.load×1313, local.set×1178, i32.add×1069 |
| 3471 | `(i32 i32) -> ()` | 157 | 35,504 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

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
| `local.get` | 656,566 |
| `i32.const` | 276,510 |
| `local.tee` | 119,407 |
| `local.set` | 115,494 |
| `i32.load` | 110,542 |
| `i32.add` | 104,980 |
| `end` | 95,488 |
| `br_if` | 77,821 |
| `i32.store` | 55,718 |
| `block` | 44,684 |
| `i64.store` | 40,856 |
| `i64.const` | 38,296 |
| `call` | 36,878 |
| `if` | 36,639 |
| `i64.load` | 30,088 |
| `i32.sub` | 29,126 |
| `br` | 27,689 |
| `i32.eqz` | 23,718 |
| `select` | 21,303 |
| `i32.and` | 20,410 |
| `i32.load8_u` | 20,106 |
| `i32.ne` | 19,254 |
| `i32.shl` | 19,229 |
| `i32.eq` | 16,886 |
| `i32.store8` | 16,142 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,511/3,511 (degraded: 0)
