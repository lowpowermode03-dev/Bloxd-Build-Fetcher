# Changed — Bundle Modifications Report (Part 053 / 140)

- **Updated at**: `2026-12-30T17:35 JST`
- **Part**: `53 / 140` (**404** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 052](part-052.md) · [Part 054 →](part-054.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (477 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 149. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2580` → after: `L2580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2580) · [Before (L2580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2580)

```diff
-         if (void 0 === KK.quality && void 0 === wK && !pK.k.includes(KK.codec) && "flac" !== KK.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
+         if (void 0 === ww.quality && void 0 === dw && !sw.n.includes(ww.codec) && "flac" !== ww.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
```

#### 150. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2601` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2601) · [Before (L2601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2601)

```diff
-         if (void 0 !== wK.fullCodecString && (0, pK.L)(wK.fullCodecString) !== KK) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${KK}).`)
+         if (void 0 !== dw.fullCodecString && (0, sw.Q)(dw.fullCodecString) !== ww) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ww}).`)
```

#### 151. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2606` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2606) · [Before (L2606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2606)

```diff
-           codec: KK.fullCodecString ?? (0, pK.v)(KK.codec, KK.numberOfChannels, KK.sampleRate),
+           codec: ww.fullCodecString ?? (0, sw.x)(ww.codec, ww.numberOfChannels, ww.sampleRate),
```

#### 152. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2611` → after: `L2611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2611) · [Before (L2611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2611)

```diff
-           ...(0, pK.G)(KK.codec)
+           ...(0, sw.K)(ww.codec)
```

#### 153. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2641` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2641) · [Before (L2641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2641)

```diff
-               if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${KK}'; must be between ${AK.min} and ${AK.max}.`)
+               if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ww}'; must be between ${ow.min} and ${ow.max}.`)
```

#### 154. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2643-L2644` → after: `L2643-L2644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2643-L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2643-L2644) · [Before (L2643-L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2643-L2644)

```diff
-           else if (void 0 === this._bitrate) throw new Error(`Codec '${KK}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
-         } else void 0 === this._bitrate && AK && !this._preferBitrate && ((0, aK.N)(void 0 !== this._quality), VK = (0, aK.bb)(Math.round((0, aK.sc)(AK.worst, AK.best, this._quality)), AK.min, AK.max));
+           else if (void 0 === this._bitrate) throw new Error(`Codec '${ww}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
+         } else void 0 === this._bitrate && ow && !this._preferBitrate && ((0, Kw.S)(void 0 !== this._quality), Ow = (0, Kw.eb)(Math.round((0, Kw.rc)(ow.worst, ow.best, this._quality)), ow.min, ow.max));
```

#### 155. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2648` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2648) · [Before (L2648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2648)

```diff
-           void 0 === pK && ((0, aK.N)(null !== VK && AK), pK = (0, aK.bb)((VK - AK.worst) / (AK.best - AK.worst), 0, 1)), XK = RK(KK, wK, iK, tK(pK))
+           void 0 === sw && ((0, Kw.S)(null !== Ow && ow), sw = (0, Kw.eb)((Ow - ow.worst) / (ow.best - ow.worst), 0, 1)), vw = tw(ww, dw, xw, Yw(sw))
```

#### 156. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2657` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2657) · [Before (L2657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2657)

```diff
-         return void 0 !== this._bitrate ? this._bitrate : ((0, aK.N)(void 0 !== this._quality), RK(KK, wK, iK, tK(this._quality)))
+         return void 0 !== this._bitrate ? this._bitrate : ((0, Kw.S)(void 0 !== this._quality), tw(ww, dw, xw, Yw(this._quality)))
```

#### 157. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2660) · [Before (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2660)

```diff
-         if (pK.k.includes(KK) || "flac" === KK) return;
+         if (sw.n.includes(ww) || "flac" === ww) return;
```

#### 158. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2673` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2673) · [Before (L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2673)

```diff
-         if (!iK) throw new Error(`Unhandled codec: ${KK}`);
+         if (!xw) throw new Error(`Unhandled codec: ${ww}`);
```

#### 159. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2676` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2676) · [Before (L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2676)

```diff
-           aK = [96e3, 128e3, 16e4, 192e3].reduce(((KK, wK) => Math.abs(wK - aK) < Math.abs(KK - aK) ? wK : KK))
+           Kw = [96e3, 128e3, 16e4, 192e3].reduce(((ww, dw) => Math.abs(dw - Kw) < Math.abs(ww - Kw) ? dw : ww))
```

#### 160. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2679) · [Before (L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2679)

```diff
-           aK = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((KK, wK) => Math.abs(wK - aK) < Math.abs(KK - aK) ? wK : KK))
+           Kw = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ww, dw) => Math.abs(dw - Kw) < Math.abs(ww - Kw) ? dw : ww))
```

#### 161. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2747-L2748` → after: `L2747-L2748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2747-L2748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2747-L2748) · [Before (L2747-L2748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2747-L2748)

```diff
-       } : void(0, aK.N)(!1),
-       PK = (KK, wK) => void 0 !== KK ? KK : void 0 !== wK ? wK instanceof vK ? wK : new vK({
+       } : void(0, Kw.S)(!1),
+       nw = (ww, dw) => void 0 !== ww ? ww : void 0 !== dw ? dw instanceof bw ? dw : new bw({
```

#### 162. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2752` → after: `L2752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2752) · [Before (L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2752)

```diff
-   43368: (KK, wK, iK) => {
+   43432: (ww, dw, xw) => {
```

#### 163. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2754` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2754) · [Before (L2754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2754)

```diff
-       c: () => AK
+       d: () => ow
```

#### 164. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2756` → after: `L2756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2756) · [Before (L2756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2756)

```diff
-     var pK, aK = iK(43325);
+     var sw, Kw = xw(43392);
```

#### 165. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2770` → after: `L2770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2770) · [Before (L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2770)

```diff
-         return AK._emitterInstance ??= new aK.h
+         return ow._emitterInstance ??= new Kw.n
```

#### 166. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2790` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2790) · [Before (L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2790)

```diff
-   43417: (KK, wK, iK) => {
+   43475: (ww, dw, xw) => {
```

#### 167. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2792-L2796` → after: `L2792-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2792-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2792-L2796) · [Before (L2792-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2792-L2796)

```diff
-       e: () => QK,
-       i: () => WK,
-       k: () => rK,
-       m: () => UK,
-       q: () => XK
+       c: () => Sw,
+       g: () => Cw,
+       j: () => Ww,
+       l: () => Hw,
+       o: () => vw
```

#### 168. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2798-L2803` → after: `L2798-L2803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2798-L2803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2798-L2803) · [Before (L2798-L2803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2798-L2803)

```diff
-     iK(43344);
-     var pK = iK(43360);
-     iK(43325), iK(43378);
-     var aK = iK(43402);
-     iK(43413), iK(43409);
-     iK(43366), iK(43368), "function" === typeof SuppressedError && SuppressedError;
+     xw(43409);
+     var sw = xw(43426);
+     xw(43392), xw(43436);
+     var Kw = xw(43458);
+     xw(43469), xw(43463);
+     xw(43429), xw(43432), "function" === typeof SuppressedError && SuppressedError;
```

#### 169. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2834` → after: `L2834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2834) · [Before (L2834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2834)

```diff
-         if (super(), !pK.o.includes(KK)) throw new TypeError(`Invalid video codec '${KK}'. Must be one of: ${pK.o.join(", ")}.`);
+         if (super(), !sw.t.includes(ww)) throw new TypeError(`Invalid video codec '${ww}'. Must be one of: ${sw.t.join(", ")}.`);
```

#### 170. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2846` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2846) · [Before (L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2846)

```diff
-         if (!(KK instanceof aK.d)) throw new TypeError("packet must be an EncodedPacket.");
+         if (!(ww instanceof Kw.b)) throw new TypeError("packet must be an EncodedPacket.");
```

#### 171. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2854` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2854) · [Before (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2854)

```diff
-         if (super(), !pK.b.includes(KK)) throw new TypeError(`Invalid audio codec '${KK}'. Must be one of: ${pK.b.join(", ")}.`);
+         if (super(), !sw.c.includes(ww)) throw new TypeError(`Invalid audio codec '${ww}'. Must be one of: ${sw.c.join(", ")}.`);
```

#### 172. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2863` → after: `L2863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2863) · [Before (L2863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2863)

```diff
-         if (!(KK instanceof aK.d)) throw new TypeError("packet must be an EncodedPacket.");
+         if (!(ww instanceof Kw.b)) throw new TypeError("packet must be an EncodedPacket.");
```

#### 173. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2871) · [Before (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2871)

```diff
-         if (super(), !pK.l.includes(KK)) throw new TypeError(`Invalid subtitle codec '${KK}'. Must be one of: ${pK.l.join(", ")}.`);
+         if (super(), !sw.p.includes(ww)) throw new TypeError(`Invalid subtitle codec '${ww}'. Must be one of: ${sw.p.join(", ")}.`);
```

#### 174. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2876` → after: `L2876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2876) · [Before (L2876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2876)

```diff
-   43332: (KK, wK, iK) => {
+   43399: (ww, dw, xw) => {
```

#### 175. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2883` → after: `L2882-L2883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2882-L2883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2882-L2883) · [Before (L2883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2883)

```diff
-       n: () => QK
+       o: () => vw,
+       r: () => Sw
```

#### 176. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2885` → after: `L2885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2885) · [Before (L2885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2885)

```diff
-     var pK = iK(43325);
+     var sw = xw(43392);
```

#### 177. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2928` → after: `L2928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2928) · [Before (L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2928)

```diff
-             if (null !== wK && "string" !== typeof wK && (!Array.isArray(wK) || !wK.every((KK => "string" === typeof KK))) && !(wK instanceof Uint8Array) && !(wK instanceof aK) && !(wK instanceof AK) && !(0, pK._b)(wK)) throw new TypeError("Each value in tags.raw must be a string … [truncated]
+             if (null !== dw && "string" !== typeof dw && (!Array.isArray(dw) || !dw.every((ww => "string" === typeof ww))) && !(dw instanceof Uint8Array) && !(dw instanceof Kw) && !(dw instanceof ow) && !(0, sw.cc)(dw)) throw new TypeError("Each value in tags.raw must be a string … [truncated]
```

#### 178. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2952) · [Before (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2952)

```diff
-   43325: (KK, wK, iK) => {
+   43392: (ww, dw, xw) => {
```

#### 179. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2958` → after: `L2961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2961) · [Before (L2958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2958)

```diff
-       C: () => kK,
+       Cb: () => Vd,
```

#### 180. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2960-L2961` → after: `L2963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2963) · [Before (L2960-L2961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2960-L2961)

```diff
-       Dc: () => XK,
-       Dd: () => qK,
+       D: () => fw,
```

#### 181. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2970` → after: `L2971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2971) · [Before (L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2970)

```diff
-       Kc: () => FK,
+       L: () => fd,
```

#### 182. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2972-L2975` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2973) · [Before (L2972-L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2972-L2975)

```diff
-       Mb: () => Ww,
-       Mc: () => YK,
-       N: () => pK,
-       Nc: () => eK,
+       O: () => Qw,
```

#### 183. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2977-L2978` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2975) · [Before (L2977-L2978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2977-L2978)

```diff
-       Qc: () => UK,
-       R: () => oK,
+       Oc: () => Hw,
```

#### 184. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2980` → after: `L2977-L2979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2977-L2979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2977-L2979) · [Before (L2980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2980)

```diff
-       T: () => qw,
+       Rc: () => gw,
+       S: () => sw,
+       Tb: () => Kd,
```

#### 185. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2983-L2988` → after: `L2982-L2985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2982-L2985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2982-L2985) · [Before (L2983-L2988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2983-L2988)

```diff
-       Vc: () => lK,
-       Wc: () => sK,
-       X: () => fK,
-       Yc: () => ow,
-       Zb: () => Lw,
-       _: () => rK,
+       W: () => rw,
+       Wb: () => nw,
+       Xc: () => mw,
+       Z: () => Id,
```

#### 186. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2990` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2987) · [Before (L2990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2990)

```diff
-       ad: () => SK,
+       _c: () => ld,
```

#### 187. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2996` → after: `L2991-L2993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2991-L2993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2991-L2993) · [Before (L2996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2996)

```diff
-       ec: () => rw,
+       db: () => Ww,
+       e: () => hw,
+       eb: () => Fw,
```

#### 188. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2998-L3002` → after: `L2995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L2995) · [Before (L2998-L3002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L2998-L3002)

```diff
-       f: () => CK,
-       fb: () => Fw,
-       g: () => Xw,
-       gb: () => Pw,
-       gd: () => bw,
+       gc: () => cd,
```

#### 189. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3006-L3007` → after: `L3002-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3002-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3002-L3004) · [Before (L3006-L3007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3006-L3007)

```diff
-       kb: () => MK,
-       l: () => VK,
+       k: () => Od,
+       kd: () => Jw,
+       lb: () => Md,
```

#### 190. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3014-L3015` → after: `L3013-L3014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3013-L3014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3013-L3014) · [Before (L3014-L3015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3014-L3015)

```diff
-       pb: () => QK,
-       pd: () => xw,
+       p: () => Ow,
+       pc: () => tw,
```

#### 191. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3017` → after: `L3016-L3017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3016-L3017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3016-L3017) · [Before (L3017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3017)

```diff
-       r: () => AK,
+       rc: () => Zw,
+       rd: () => Pw,
```

#### 192. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3019-L3020` → after: `L3019-L3020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3019-L3020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3019-L3020) · [Before (L3019-L3020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3019-L3020)

```diff
-       sc: () => GK,
-       sd: () => gK,
+       sb: () => Sw,
+       t: () => ow,
```

#### 193. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3022-L3023` → after: `L3022-L3024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3022-L3024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3022-L3024) · [Before (L3022-L3023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3022-L3023)

```diff
-       u: () => DK,
-       ud: () => gw,
+       td: () => Nd,
+       vc: () => Dd,
+       w: () => od,
```

#### 194. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3026-L3031` → after: `L3027-L3031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3027-L3031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3027-L3031) · [Before (L3026-L3031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3026-L3031)

```diff
-       xb: () => yK,
-       xd: () => Cw,
-       y: () => HK,
-       yb: () => Kw,
-       zc: () => EK,
-       zd: () => Zw
+       wd: () => Td,
+       yc: () => Dw,
+       yd: () => Qd,
+       zb: () => Rw,
+       zc: () => vw
```

#### 195. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3038` → after: `L3038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3038) · [Before (L3038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3038)

```diff
-         throw new Error(`Invalid rotation ${KK}.`)
+         throw new Error(`Invalid rotation ${ww}.`)
```

#### 196. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3046` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3046) · [Before (L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3046)

```diff
-         const [wK, iK] = KK, pK = Math.atan2(iK, WK(KK) ? -wK : wK);
+         const [dw, xw] = ww, sw = Math.atan2(xw, Cw(ww) ? -dw : dw);
```

#### 197. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3068` → after: `L3068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3068) · [Before (L3068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3068)

```diff
-         rotation: XK(KK + (wK ? -iK : iK)),
+         rotation: vw(ww + (dw ? -xw : xw)),
```

#### 198. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3092-L3093` → after: `L3092-L3093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3092-L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3092-L3093) · [Before (L3092-L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3092-L3093)

```diff
-       gK = KK => KK.constructor === Uint8Array ? KK : ArrayBuffer.isView(KK) ? new Uint8Array(KK.buffer, KK.byteOffset, KK.byteLength) : new Uint8Array(KK),
-       IK = KK => KK.constructor === DataView ? KK : ArrayBuffer.isView(KK) ? new DataView(KK.buffer, KK.byteOffset, KK.byteLength) : new DataView(KK),
+       Pw = ww => ww.constructor === Uint8Array ? ww : ArrayBuffer.isView(ww) ? new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength) : new Uint8Array(ww),
+       yw = ww => ww.constructor === DataView ? ww : ArrayBuffer.isView(ww) ? new DataView(ww.buffer, ww.byteOffset, ww.byteLength) : new DataView(ww),
```

#### 199. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3122` → after: `L3122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3122) · [Before (L3122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3122)

```diff
-             if ("utf-16be" !== wK) throw new RangeError(`The encoding label provided ('${KK}') is invalid.`);
+             if ("utf-16be" !== dw) throw new RangeError(`The encoding label provided ('${ww}') is invalid.`);
```

#### 200. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3252` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3252) · [Before (L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3252)

```diff
-         throw new Error(`Unexpected value: ${KK}`)
+         throw new Error(`Unexpected value: ${ww}`)
```

#### 201. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3320` → after: `L3320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3320) · [Before (L3320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3320)

```diff
-     const rw = () => null !== Vw ? Vw : Vw = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
+     const Sd = () => null !== Wd ? Wd : Wd = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
```

#### 202. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3322` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3322) · [Before (L3322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3322)

```diff
-     const Ww = () => null !== Qw ? Qw : Qw = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
+     const Hd = () => null !== Cd ? Cd : Cd = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
```

#### 203. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3324-L3325` → after: `L3324-L3325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3324-L3325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3324-L3325) · [Before (L3324-L3325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3324-L3325)

```diff
-     const vw = () => null !== Uw ? Uw : Uw = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
-     const sw = KK => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${KK} is not available in this environment.` : `${KK} is not available in this environment; this may be because this page is running in an insecure context. Try serving your pa … [truncated]
+     const md = () => null !== bd ? bd : bd = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
+     const Dd = ww => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ww} is not available in this environment.` : `${ww} is not available in this environment; this may be because this page is running in an insecure context. Try serving your pa … [truncated]
```

#### 204. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3329` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3329) · [Before (L3329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3329)

```diff
-       Pw = (KK, wK) => -1 !== KK ? KK : wK,
+       Md = (ww, dw) => -1 !== ww ? ww : dw,
```

#### 205. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3391` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3391) · [Before (L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3391)

```diff
-             iK = -1 === aK ? KK + wK : KK.slice(0, aK) + wK
+             xw = -1 === Kw ? ww + dw : ww.slice(0, Kw) + dw
```

#### 206. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3395` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3395) · [Before (L3395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3395)

```diff
-           iK = -1 === pK ? wK : KK.slice(0, pK + 1) + wK
+           xw = -1 === sw ? dw : ww.slice(0, sw + 1) + dw
```

#### 207. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3440-L3444` → after: `L3440-L3444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3440-L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3440-L3444) · [Before (L3440-L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3440-L3444)

```diff
-         if ("object" !== typeof KK || !KK) throw new TypeError(`${wK} must be an object.`);
-         if (!Number.isInteger(KK.left) || KK.left < 0) throw new TypeError(`${wK}.left must be a non-negative integer.`);
-         if (!Number.isInteger(KK.top) || KK.top < 0) throw new TypeError(`${wK}.top must be a non-negative integer.`);
-         if (!Number.isInteger(KK.width) || KK.width < 0) throw new TypeError(`${wK}.width must be a non-negative integer.`);
-         if (!Number.isInteger(KK.height) || KK.height < 0) throw new TypeError(`${wK}.height must be a non-negative integer.`)
+         if ("object" !== typeof ww || !ww) throw new TypeError(`${dw} must be an object.`);
+         if (!Number.isInteger(ww.left) || ww.left < 0) throw new TypeError(`${dw}.left must be a non-negative integer.`);
+         if (!Number.isInteger(ww.top) || ww.top < 0) throw new TypeError(`${dw}.top must be a non-negative integer.`);
+         if (!Number.isInteger(ww.width) || ww.width < 0) throw new TypeError(`${dw}.width must be a non-negative integer.`);
+         if (!Number.isInteger(ww.height) || ww.height < 0) throw new TypeError(`${dw}.height must be a non-negative integer.`)
```

#### 208. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3490) · [Before (L3490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3490)

```diff
-         const KK = `(${fw.toString()})();`,
+         const ww = `(${ud.toString()})();`,
```

#### 209. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3524) · [Before (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3524)

```diff
-       xw = KK => Array.isArray(KK) ? KK : [KK];
+       Rd = ww => Array.isArray(ww) ? ww : [ww];
```

#### 210. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3555` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3555) · [Before (L3555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3555)

```diff
-   43335: (KK, wK, iK) => {
+   43402: (ww, dw, xw) => {
```

#### 211. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3559-L3561` → after: `L3559-L3561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3559-L3561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3559-L3561) · [Before (L3559-L3561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3559-L3561)

```diff
-       i: () => oi,
-       j: () => fi,
-       l: () => yi
+       h: () => ux,
+       k: () => hx,
+       n: () => Qx
```

#### 212. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3563-L3564` → after: `L3563-L3564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3563-L3564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3563-L3564) · [Before (L3563-L3564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3563-L3564)

```diff
-     var pK = iK(43344),
-       aK = iK(43360);
+     var sw = xw(43409),
+       Kw = xw(43426);
```

#### 213. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3569-L3570` → after: `L3569-L3570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3569-L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3569-L3570) · [Before (L3569-L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3569-L3570)

```diff
-     var XK = iK(43368),
-       VK = iK(43325);
+     var vw = xw(43432),
+       Ow = xw(43392);
```

#### 214. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3600` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3600) · [Before (L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3600)

```diff
-         if (KK.filePos < KK.start || KK.filePos + wK > KK.end) throw new RangeError(`Tried reading [${KK.filePos}, ${KK.filePos+wK}), but slice is [${KK.start}, ${KK.end}). This is likely an internal error, please report it alongside the file that caused it.`)
+         if (ww.filePos < ww.start || ww.filePos + dw > ww.end) throw new RangeError(`Tried reading [${ww.filePos}, ${ww.filePos+dw}), but slice is [${ww.start}, ${ww.end}). This is likely an internal error, please report it alongside the file that caused it.`)
```

#### 215. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3614) · [Before (L3614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3614)

```diff
-     var sK = iK(43332);
+     var mw = xw(43399);
```

#### 216. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3617) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3617)

```diff
-         this.mutex = new VK.c, this.trackTimestampInfo = new WeakMap, this.output = KK
+         this.mutex = new Ow.e, this.trackTimestampInfo = new WeakMap, this.output = ww
```

#### 217. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3623` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3623) · [Before (L3623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3623)

```diff
-           if (iK && (pK.maxTimestampBeforeLastKeyPacket = pK.maxTimestamp), null !== pK.maxTimestampBeforeLastKeyPacket && wK < pK.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a ke … [truncated]
+           if (xw && (sw.maxTimestampBeforeLastKeyPacket = sw.maxTimestamp), null !== sw.maxTimestampBeforeLastKeyPacket && dw < sw.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a ke … [truncated]
```

#### 218. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3634-L3637` → after: `L3634-L3637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3634-L3637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3634-L3637) · [Before (L3634-L3637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3634-L3637)

```diff
-     var tK = iK(43366),
-       RK = iK(43351);
-     var cK = iK(43378),
-       PK = iK(43370);
+     var Yw = xw(43429),
+       tw = xw(43418);
+     var Mw = xw(43436),
+       nw = xw(43434);
```

#### 219. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3671` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3671) · [Before (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3671)

```diff
-         (0, VK.N)(void 0 !== wK);
+         (0, Ow.S)(void 0 !== dw);
```

#### 220. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3734-L3736` → after: `L3734-L3736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3734-L3736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3734-L3736) · [Before (L3734-L3736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3734-L3736)

```diff
-           aK = !(0, VK.cc)(KK) || !(0, VK.cc)(iK),
-           AK = aK ? bK : hK;
-         return oK("mvhd", +aK, 0, [AK(KK), AK(KK), hK(vi), AK(iK), JK(1), DK(1), Array(10).fill(0), fK(VK.l), Array(24).fill(0), hK(pK)])
+           Kw = !(0, Ow.ic)(ww) || !(0, Ow.ic)(xw),
+           ow = Kw ? Tw : Jw;
+         return rw("mvhd", +Kw, 0, [ow(ww), ow(ww), Jw(mx), ow(xw), aw(1), iw(1), Array(10).fill(0), qw(Ow.p), Array(24).fill(0), Jw(sw)])
```

#### 221. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3745-L3746` → after: `L3745-L3746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3745-L3746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3745-L3746) · [Before (L3745-L3746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3745-L3746)

```diff
-           pK = !(0, VK.cc)(wK) || !(0, VK.cc)(iK),
-           aK = pK ? bK : hK;
+           sw = !(0, Ow.ic)(dw) || !(0, Ow.ic)(xw),
+           Kw = sw ? Tw : Jw;
```

#### 222. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3753-L3755` → after: `L3753-L3755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3753-L3755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3753-L3755) · [Before (L3753-L3755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3753-L3755)

```diff
-           } = KK.track.metadata, pK = (0, VK.Cc)((0, VK.Qc)(wK ?? 0), (0, VK.Wc)(iK ? -1 : 1, 1));
-           AK = (0, VK._)(pK, KK.info.width, KK.info.height)
-         } else AK = VK.l;
+           } = ww.track.metadata, sw = (0, Ow.yc)((0, Ow.Oc)(dw ?? 0), (0, Ow.Xc)(xw ? -1 : 1, 1));
+           ow = (0, Ow.db)(sw, ww.info.width, ww.info.height)
+         } else ow = Ow.p;
```

#### 223. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3758` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3758) · [Before (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3758)

```diff
-         const rK = "video" === KK.type ? 0 : "audio" === KK.type ? 1 : "subtitle" === KK.type ? 2 : (0, VK.K)(KK);
+         const Ww = "video" === ww.type ? 0 : "audio" === ww.type ? 1 : "subtitle" === ww.type ? 2 : (0, Ow.O)(ww);
```

#### 224. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3763` → after: `L3763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3763) · [Before (L3763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3763)

```diff
-         if ((0, VK.N)(null !== wK), wK > 0) {
+         if ((0, Ow.S)(null !== dw), dw > 0) {
```

#### 225. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3766-L3768` → after: `L3766-L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3766-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3766-L3768) · [Before (L3766-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3766-L3768)

```diff
-             aK = !(0, VK.cc)(iK) || !(0, VK.cc)(pK),
-             AK = aK ? bK : hK,
-             XK = aK ? CK : NK;
+             Kw = !(0, Ow.ic)(xw) || !(0, Ow.ic)(sw),
+             ow = Kw ? Tw : Jw,
+             vw = Kw ? Uw : pw;
```

#### 226. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3773-L3775` → after: `L3773-L3775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3773-L3775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3773-L3775) · [Before (L3773-L3775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3773-L3775)

```diff
-             aK = !(0, VK.Vb)(iK) || !(0, VK.cc)(pK),
-             AK = aK ? bK : hK,
-             XK = aK ? CK : NK;
+             Kw = !(0, Ow.Wb)(xw) || !(0, Ow.ic)(sw),
+             ow = Kw ? Tw : Jw,
+             vw = Kw ? Uw : pw;
```

#### 227. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3782-L3784` → after: `L3782-L3784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3782-L3784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3782-L3784) · [Before (L3782-L3784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3782-L3784)

```diff
-           pK = !(0, VK.cc)(wK) || !(0, VK.cc)(iK),
-           aK = pK ? bK : hK;
-         return oK("mdhd", +pK, 0, [aK(wK), aK(wK), hK(KK.timescale), aK(iK), IK(ri(KK.track.metadata.languageCode ?? VK.C)), IK(0)])
+           sw = !(0, Ow.ic)(dw) || !(0, Ow.ic)(xw),
+           Kw = sw ? Tw : Jw;
+         return rw("mdhd", +sw, 0, [Kw(dw), Kw(dw), Jw(ww.timescale), Kw(xw), yw(Sx(ww.track.metadata.languageCode ?? Ow.E)), yw(0)])
```

#### 228. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3818) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3818)

```diff
-           (0, VK.N)(iK), wK = Uw(iK, KK)
+           (0, Ow.S)(xw), dw = bd(xw, ww)
```

#### 229. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3820` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3820) · [Before (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3820)

```diff
-         return (0, VK.N)(wK), oK("stsd", 0, 0, [hK(1)], [wK])
+         return (0, Ow.S)(dw), rw("stsd", 0, 0, [Jw(1)], [dw])
```

#### 230. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3822` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3822) · [Before (L3822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3822)

```diff
-       Xw = (KK, wK) => eK(KK, [Array(6).fill(0), IK(1), IK(0), IK(0), Array(12).fill(0), IK(wK.info.width), IK(wK.info.height), hK(4718592), hK(4718592), hK(0), IK(1), gK(PK.c.length), dK(PK.c), Array(31 - PK.c.length).fill(0), IK(wK.info.hasAlphaChannel ? 32 : 24), LK(65535)], [ … [truncated]
+       Od = (ww, dw) => uw(ww, [Array(6).fill(0), yw(1), yw(0), yw(0), Array(12).fill(0), yw(dw.info.width), yw(dw.info.height), Jw(4718592), Jw(4718592), Jw(0), yw(1), Pw(nw.e.length), hw(nw.e), Array(31 - nw.e.length).fill(0), yw(dw.info.hasAlphaChannel ? 32 : 24), Ew(65535)], [ … [truncated]
```

#### 231. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3827) · [Before (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3827)

```diff
-         return eK("colr", [dK(KK.muxer.isQuickTime ? "nclc" : "nclx"), IK(null != wK?.primaries ? VK.f[wK.primaries] : 2), IK(null != wK?.transfer ? VK.u[wK.transfer] : 2), IK(null != wK?.matrix ? VK.n[wK.matrix] : 2), KK.muxer.isQuickTime ? [] : gK((wK?.fullRange ? 1 : 0) << 7)] … [truncated]
+         return uw("colr", [hw(ww.muxer.isQuickTime ? "nclc" : "nclx"), yw(null != dw?.primaries ? Ow.h[dw.primaries] : 2), yw(null != dw?.transfer ? Ow.A[dw.transfer] : 2), yw(null != dw?.matrix ? Ow.s[dw.matrix] : 2), ww.muxer.isQuickTime ? [] : Pw((dw?.fullRange ? 1 : 0) << 7)] … [truncated]
```

#### 232. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3836-L3838` → after: `L3836-L3838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3836-L3838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3836-L3838) · [Before (L3836-L3838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3836-L3838)

```diff
-           XK = iK[5] ? Number(iK[5]) : wK.colorSpace?.primaries ? VK.f[wK.colorSpace.primaries] : 1,
-           rK = iK[6] ? Number(iK[6]) : wK.colorSpace?.transfer ? VK.u[wK.colorSpace.transfer] : 1,
-           QK = iK[7] ? Number(iK[7]) : wK.colorSpace?.matrix ? VK.n[wK.colorSpace.matrix] : 1;
+           vw = xw[5] ? Number(xw[5]) : dw.colorSpace?.primaries ? Ow.h[dw.colorSpace.primaries] : 1,
+           Ww = xw[6] ? Number(xw[6]) : dw.colorSpace?.transfer ? Ow.A[dw.colorSpace.transfer] : 1,
+           Sw = xw[7] ? Number(xw[7]) : dw.colorSpace?.matrix ? Ow.s[dw.colorSpace.matrix] : 1;
```

#### 233. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3844` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3844) · [Before (L3844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3844)

```diff
-         const XK = aK.k.includes(wK.track.source._codec);
+         const vw = Kw.n.includes(dw.track.source._codec);
```

#### 234. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3849` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3849) · [Before (L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3849)

```diff
-             } = (0, aK.P)(KK);
+             } = (0, Kw.S)(ww);
```

#### 235. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3872` → after: `L3872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3872) · [Before (L3872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3872)

```diff
-             throw new Error(`Unhandled audio codec: ${KK.track.source._codec}`)
+             throw new Error(`Unhandled audio codec: ${ww.track.source._codec}`)
```

#### 236. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3876` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3876) · [Before (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3876)

```diff
-           const wK = (0, VK.sd)(KK.info.decoderConfig.description);
+           const dw = (0, Ow.rd)(ww.info.decoderConfig.description);
```

#### 237. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3886` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3886) · [Before (L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3886)

```diff
-         } = (0, aK.P)(KK.track.source._codec);
+         } = (0, Kw.S)(ww.track.source._codec);
```

#### 238. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3898-L3900` → after: `L3898-L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3898-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3898-L3900) · [Before (L3898-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3898-L3900)

```diff
-           (0, VK.N)(rK.byteLength >= 18);
-           const KK = (0, VK.sd)(rK),
-             QK = (0, tK.jb)(KK);
+           (0, Ow.S)(Ww.byteLength >= 18);
+           const ww = (0, Ow.rd)(Ww),
+             Sw = (0, Yw.rb)(ww);
```

#### 239. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3907-L3908` → after: `L3907-L3908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3907-L3908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3907-L3908) · [Before (L3907-L3908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3907-L3908)

```diff
-         (0, VK.N)(wK);
-         const iK = (0, VK.sd)(wK);
+         (0, Ow.S)(dw);
+         const xw = (0, Ow.rd)(dw);
```

#### 240. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3915` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3915) · [Before (L3915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3915)

```diff
-         } = (0, aK.P)(KK.track.source._codec);
+         } = (0, Kw.S)(ww.track.source._codec);
```

#### 241. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3919-L3920` → after: `L3919-L3920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3919-L3920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3919-L3920) · [Before (L3919-L3920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3919-L3920)

```diff
-         (0, VK.N)(KK.info.primingPacket);
-         const wK = (0, tK._)(KK.info.primingPacket.data);
+         (0, Ow.S)(ww.info.primingPacket);
+         const dw = (0, Yw.ib)(ww.info.primingPacket.data);
```

#### 242. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3923` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3923) · [Before (L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3923)

```diff
-           pK = new RK.e(iK);
+           sw = new tw.b(xw);
```

#### 243. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3927-L3928` → after: `L3927-L3928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3927-L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3927-L3928) · [Before (L3927-L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3927-L3928)

```diff
-         (0, VK.N)(KK.info.primingPacket);
-         const wK = (0, tK.cb)(KK.info.primingPacket.data);
+         (0, Ow.S)(ww.info.primingPacket);
+         const dw = (0, Yw.nb)(ww.info.primingPacket.data);
```

#### 244. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3934` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3934) · [Before (L3934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3934)

```diff
-           AK = new RK.e(aK);
+           ow = new tw.b(Kw);
```

#### 245. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3940-L3941` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3940-L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3940-L3941) · [Before (L3940-L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3940-L3941)

```diff
-         (0, VK.N)(KK.info.primingPacket);
-         const wK = (0, tK.bb)(KK.info.primingPacket.data);
+         (0, Ow.S)(ww.info.primingPacket);
+         const dw = (0, Yw.jb)(ww.info.primingPacket.data);
```

#### 246. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3943` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3943) · [Before (L3943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3943)

```diff
-         return eK("ddts", [...(0, tK.q)(wK)])
+         return uw("ddts", [...(0, Yw.t)(dw)])
```

#### 247. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3963` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3963) · [Before (L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3963)

```diff
-           } = (0, aK.P)(KK.track.source._codec);
+           } = (0, Kw.S)(ww.track.source._codec);
```

#### 248. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3968` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3968) · [Before (L3968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3968)

```diff
-       bw = KK => KK.finalizedChunks.length > 0 && (0, VK.oc)(KK.finalizedChunks).offset >= 2 ** 32 ? oK("co64", 0, 0, [hK(KK.finalizedChunks.length), KK.finalizedChunks.map((KK => bK(KK.offset)))]) : oK("stco", 0, 0, [hK(KK.finalizedChunks.length), KK.finalizedChunks.map((KK => h … [truncated]
+       pd = ww => ww.finalizedChunks.length > 0 && (0, Ow.pc)(ww.finalizedChunks).offset >= 2 ** 32 ? rw("co64", 0, 0, [Jw(ww.finalizedChunks.length), ww.finalizedChunks.map((ww => Tw(ww.offset)))]) : rw("stco", 0, 0, [Jw(ww.finalizedChunks.length), ww.finalizedChunks.map((ww => J … [truncated]
```

#### 249. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3975` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3975) · [Before (L3975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3975)

```diff
-         (0, VK.N)(KK.compositionTimeOffsetTable.length > 0), (0, VK.N)(KK.samples.length > 0);
+         (0, Ow.S)(ww.compositionTimeOffsetTable.length > 0), (0, Ow.S)(ww.samples.length > 0);
```

#### 250. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3999` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L3999) · [Before (L3999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L3999)

```diff
-         (0, VK.N)(KK.currentChunk);
+         (0, Ow.S)(ww.currentChunk);
```

#### 251. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4010` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4010) · [Before (L4010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4010)

```diff
-       Fw = KK => ((0, VK.N)(KK.currentChunk), oK("tfdt", 1, 0, [bK(ji(KK.currentChunk.startTimestamp, KK.timescale))])),
+       kd = ww => ((0, Ow.S)(ww.currentChunk), rw("tfdt", 1, 0, [Tw(Yx(ww.currentChunk.startTimestamp, ww.timescale))])),
```

#### 252. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4012` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4012) · [Before (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4012)

```diff
-         (0, VK.N)(KK.currentChunk);
+         (0, Ow.S)(ww.currentChunk);
```

#### 253. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4032) · [Before (L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4032)

```diff
-       Sw = (KK, wK, iK, pK, aK) => eK("vttc", void 0, [null !== aK ? eK("vsid", [NK(aK)]) : null, null !== iK ? eK("iden", [...VK.ld.encode(iK)]) : null, null !== wK ? eK("ctim", [...VK.ld.encode((0, cK.h)(wK))]) : null, null !== pK ? eK("sttg", [...VK.ld.encode(pK)]) : null, eK( … [truncated]
+       Gd = (ww, dw, xw, sw, Kw) => uw("vttc", void 0, [null !== Kw ? uw("vsid", [pw(Kw)]) : null, null !== xw ? uw("iden", [...Ow.ld.encode(xw)]) : null, null !== dw ? uw("ctim", [...Ow.ld.encode((0, Mw.c)(dw))]) : null, null !== sw ? uw("sttg", [...Ow.ld.encode(sw)]) : null, uw( … [truncated]
```

#### 254. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4052` → after: `L4052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4052) · [Before (L4052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4052)

```diff
-           of(0, VK.lc)(wK)) switch (iK) {
+           of(0, Ow.oc)(dw)) switch (xw) {
```

#### 255. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4089` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4089) · [Before (L4089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4089)

```diff
-             (0, VK.K)(iK)
+             (0, Ow.O)(xw)
```

#### 256. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4112` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4112) · [Before (L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4112)

```diff
-           of(0, VK.lc)(KK)) switch (pK) {
+           of(0, Ow.oc)(ww)) switch (sw) {
```

#### 257. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4181` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4181) · [Before (L4181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4181)

```diff
-               const wK = void 0 !== KK.tracksTotal ? `${aK}/${KK.tracksTotal}` : aK.toString();
+               const dw = void 0 !== ww.tracksTotal ? `${Kw}/${ww.tracksTotal}` : Kw.toString();
```

#### 258. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4202` → after: `L4202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4202) · [Before (L4202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4202)

```diff
-             (0, VK.K)(pK)
+             (0, Ow.O)(sw)
```

#### 259. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4213` → after: `L4213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4213) · [Before (L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4213)

```diff
-             }) : aK instanceof sK.e && iK.push({
+             }) : Kw instanceof mw.i && xw.push({
```

#### 260. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4249-L4250` → after: `L4249-L4250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4249-L4250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4249-L4250) · [Before (L4249-L4250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4249-L4250)

```diff
-         avc: KK => KK.info.decoderConfig && eK("avcC", [...(0, VK.sd)(KK.info.decoderConfig.description)]),
-         hevc: KK => KK.info.decoderConfig && eK("hvcC", [...(0, VK.sd)(KK.info.decoderConfig.description)]),
+         avc: ww => ww.info.decoderConfig && uw("avcC", [...(0, Ow.rd)(ww.info.decoderConfig.description)]),
+         hevc: ww => ww.info.decoderConfig && uw("hvcC", [...(0, Ow.rd)(ww.info.decoderConfig.description)]),
```

#### 261. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4253` → after: `L4253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4253) · [Before (L4253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4253)

```diff
-         av1: KK => eK("av1C", (0, aK.A)(KK.info.decoderConfig.codec)),
+         av1: ww => uw("av1C", (0, Kw.F)(ww.info.decoderConfig.codec)),
```

#### 262. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4362` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4362) · [Before (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4362)

```diff
-         (0, VK.N)(3 === KK.length);
+         (0, Ow.S)(3 === ww.length);
```

#### 263. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4367-L4368` → after: `L4367-L4368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4367-L4368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4367-L4368) · [Before (L4367-L4368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4367-L4368)

```diff
-     var Qi = iK(43383),
-       Wi = iK(43392);
+     var Cx = xw(43441),
+       Hx = xw(43449);
```

#### 264. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4372` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4372) · [Before (L4372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4372)

```diff
-           pK = new RK.e(iK);
+           sw = new tw.b(xw);
```

#### 265. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4421` → after: `L4421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4421) · [Before (L4421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4421)

```diff
-         super(KK), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Wi.d, this.auxWriter = new Qi.d(this.auxTarget, !1), this.auxBoxWriter = new uK(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trac … [truncated]
+         super(ww), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Hx.c, this.auxWriter = new Cx.c(this.auxTarget, !1), this.auxBoxWriter = new Vw(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trac … [truncated]
```

#### 266. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4427` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4427) · [Before (L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4427)

```diff
-         if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((KK => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : KK instanceof Wi.d)), this.boxWriter = new uK(this. … [truncated]
+         if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ww => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ww instanceof Hx.c)), this.boxWriter = new Vw(this. … [truncated]
```

#### 267. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4430) · [Before (L4430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4430)

```diff
-             wK = new Qi.d(KK, !0);
+             dw = new Cx.c(ww, !0);
```

#### 268. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4436` → after: `L4436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4436) · [Before (L4436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4436)

```diff
-           if ((0, VK.N)(KK), this.formatOptions.onFtyp && KK.writer.startTrackingWrites(), KK.writeBox((KK => {
+           if ((0, Ow.S)(ww), this.formatOptions.onFtyp && ww.writer.startTrackingWrites(), ww.writeBox((ww => {
```

#### 269. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4457` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4457) · [Before (L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4457)

```diff
-         } else this.isFragmented || ((0, VK.N)(this.writer), (0, VK.N)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = xK(!0), this.boxWriter.writeBox(this.mdat));
+         } else this.isFragmented || ((0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Qw(!0), this.boxWriter.writeBox(this.mdat));
```

#### 270. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4482) · [Before (L4482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4482)

```diff
-           KK.codecStrings.length > 0 && (wK += `; codecs="${[...new Set(KK.codecStrings)].join(", ")}"`);
+           ww.codecStrings.length > 0 && (dw += `; codecs="${[...new Set(ww.codecStrings)].join(", ")}"`);
```

#### 271. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4494` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4494) · [Before (L4494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4494)

```diff
-         (0, aK.X)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig);
+         (0, Kw.Y)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig);
```

#### 272. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4498` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4498) · [Before (L4498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4498)

```diff
-         (0, VK.N)(void 0 !== AK.codedWidth), (0, VK.N)(void 0 !== AK.codedHeight);
+         (0, Ow.S)(void 0 !== ow.codedWidth), (0, Ow.S)(void 0 !== ow.codedHeight);
```

#### 273. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4503) · [Before (L4503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4503)

```diff
-             const KK = (0, tK.H)(wK.data);
+             const ww = (0, Yw.R)(dw.data);
```

#### 274. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4505) · [Before (L4505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4505)

```diff
-             AK.description = (0, tK.sb)(KK), XK = !0
+             ow.description = (0, Yw.ub)(ww), vw = !0
```

#### 275. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4509` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4509) · [Before (L4509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4509)

```diff
-           const KK = (0, tK.E)(wK.data);
+           const ww = (0, Yw.O)(dw.data);
```

#### 276. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4511` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4511) · [Before (L4511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4511)

```diff
-           AK.description = (0, tK.ob)(KK), XK = !0
+           ow.description = (0, Yw.tb)(ww), vw = !0
```

#### 277. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4519` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4519) · [Before (L4519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4519)

```diff
-           } : (0, VK.gd)({
+           } : (0, Ow.jd)({
```

#### 278. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4557` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4557) · [Before (L4557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4557)

```diff
-         (0, aK.T)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig);
+         (0, Kw.V)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig);
```

#### 279. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4567` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4567) · [Before (L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4567)

```diff
-             aK = pK.d[KK.channelConfiguration];
+             Kw = sw.e[ww.channelConfiguration];
```

#### 280. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4587` → after: `L4587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4587) · [Before (L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4587)

```diff
-             requiresPcmTransformation: !this.isFragmented && aK.k.includes(KK.source._codec),
+             requiresPcmTransformation: !this.isFragmented && Kw.n.includes(ww.source._codec),
```

#### 281. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4613` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4613) · [Before (L4613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4613)

```diff
-         (0, aK.U)(wK), (0, VK.N)(wK), (0, VK.N)(wK.config);
+         (0, Kw.X)(dw), (0, Ow.S)(dw), (0, Ow.S)(dw.config);
```

#### 282. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4649` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4649) · [Before (L4649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4649)

```diff
-             const KK = [...(0, tK.U)(aK)].map((KK => aK.subarray(KK.offset, KK.offset + KK.length)));
+             const ww = [...(0, Yw.cb)(Kw)].map((ww => Kw.subarray(ww.offset, ww.offset + ww.length)));
```

#### 283. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4651` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4651) · [Before (L4651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4651)

```diff
-             aK = (0, tK.v)(KK, 4)
+             Kw = (0, Yw.z)(ww, 4)
```

#### 284. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4675` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4675) · [Before (L4675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4675)

```diff
-             const KK = (0, aK.P)(pK.info.decoderConfig.codec).sampleSize * pK.info.numberOfChannels;
+             const ww = (0, Kw.S)(sw.info.decoderConfig.codec).sampleSize * sw.info.numberOfChannels;
```

#### 285. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4698` → after: `L4698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4698) · [Before (L4698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4698)

```diff
-           } = (0, aK.P)(KK.info.decoderConfig.codec), VK = pK * KK.info.numberOfChannels, rK = new Uint8Array(AK * VK).fill(XK), QK = this.createSampleForTrack(KK, new Uint8Array(rK.buffer), wK, iK, "key");
+           } = (0, Kw.S)(ww.info.decoderConfig.codec), Ow = sw * ww.info.numberOfChannels, Ww = new Uint8Array(ow * Ow).fill(vw), Sw = this.createSampleForTrack(ww, new Uint8Array(Ww.buffer), dw, xw, "key");
```

#### 286. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4716` → after: `L4716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4716) · [Before (L4716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4716)

```diff
-           for (const QK of KK.cueQueue)(0, VK.N)(QK.timestamp <= wK), (0, VK.N)(KK.lastCueEndTimestamp <= QK.timestamp + QK.duration), iK.add(Math.max(QK.timestamp, KK.lastCueEndTimestamp)), iK.add(QK.timestamp + QK.duration);
+           for (const Sw of ww.cueQueue)(0, Ow.S)(Sw.timestamp <= dw), (0, Ow.S)(ww.lastCueEndTimestamp <= Sw.timestamp + Sw.duration), xw.add(Math.max(Sw.timestamp, ww.lastCueEndTimestamp)), xw.add(Sw.timestamp + Sw.duration);
```

#### 287. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4733-L4734` → after: `L4733-L4734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4733-L4734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4733-L4734) · [Before (L4733-L4734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4733-L4734)

```diff
-             cK.j.lastIndex = 0;
-             const pK = cK.j.test(iK.text),
+             Mw.f.lastIndex = 0;
+             const sw = Mw.f.test(xw.text),
```

#### 288. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4741` → after: `L4741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4741) · [Before (L4741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4741)

```diff
-             const rK = Sw(iK.text, pK ? aK : null, iK.identifier ?? null, iK.settings ?? null, VK ?? null);
+             const Ww = Gd(xw.text, sw ? Kw : null, xw.identifier ?? null, xw.settings ?? null, Ow ?? null);
```

#### 289. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4763` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4763) · [Before (L4763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4763)

```diff
-           (0, VK.N)(!this.isFragmented), KK.startTimestampOffset ??= KK.timestampProcessingQueue[0].timestamp;
+           (0, Ow.S)(!this.isFragmented), ww.startTimestampOffset ??= ww.timestampProcessingQueue[0].timestamp;
```

#### 290. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4774` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4774) · [Before (L4774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4774)

```diff
-             (0, VK.oc)(KK.timeToSampleTable).sampleCount += wK
+             (0, Ow.pc)(ww.timeToSampleTable).sampleCount += dw
```

#### 291. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4786` → after: `L4786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4786) · [Before (L4786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4786)

```diff
-             (0, VK.N)(KK.lastSample);
+             (0, Ow.S)(ww.lastSample);
```

#### 292. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4789-L4791` → after: `L4789-L4791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4789-L4791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4789-L4791) · [Before (L4789-L4791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4789-L4791)

```diff
-             if ((0, VK.N)(pK >= 0), KK.lastTimescaleUnits += pK, KK.lastSample.timescaleUnitsToNextSample = pK, !this.isFragmented) {
-               let wK = (0, VK.oc)(KK.timeToSampleTable);
-               if ((0, VK.N)(wK), 1 === wK.sampleCount) {
+             if ((0, Ow.S)(sw >= 0), ww.lastTimescaleUnits += sw, ww.lastSample.timescaleUnitsToNextSample = sw, !this.isFragmented) {
+               let dw = (0, Ow.pc)(ww.timeToSampleTable);
+               if ((0, Ow.S)(dw), 1 === dw.sampleCount) {
```

#### 293. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4803-L4804` → after: `L4803-L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4803-L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4803-L4804) · [Before (L4803-L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4803-L4804)

```diff
-               const iK = (0, VK.oc)(KK.compositionTimeOffsetTable);
-               (0, VK.N)(iK), iK.sampleCompositionTimeOffset === aK ? iK.sampleCount++ : KK.compositionTimeOffsetTable.push({
+               const xw = (0, Ow.pc)(ww.compositionTimeOffsetTable);
+               (0, Ow.S)(xw), xw.sampleCompositionTimeOffset === Kw ? xw.sampleCount++ : ww.compositionTimeOffsetTable.push({
```

#### 294. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4818-L4819` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4818-L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4818-L4819) · [Before (L4818-L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4818-L4819)

```diff
-         if (KK.timestampProcessingQueue.length = 0, (0, VK.N)(KK.lastSample), (0, VK.N)(null !== KK.lastTimescaleUnits), void 0 !== wK && 0 === KK.lastSample.timescaleUnitsToNextSample) {
-           (0, VK.N)("key" === wK.type);
+         if (ww.timestampProcessingQueue.length = 0, (0, Ow.S)(ww.lastSample), (0, Ow.S)(null !== ww.lastTimescaleUnits), void 0 !== dw && 0 === ww.lastSample.timescaleUnitsToNextSample) {
+           (0, Ow.S)("key" === dw.type);
```

#### 295. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4831` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4831) · [Before (L4831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4831)

```diff
-           if ((0, VK.N)(void 0 !== wK), KK.samples.length > wK) throw new Error(`Track #${KK.track.id} has already reached the maximum packet count (${wK}). Either add less packets or increase the maximum packet count.`)
+           if ((0, Ow.S)(void 0 !== dw), ww.samples.length > dw) throw new Error(`Track #${ww.track.id} has already reached the maximum packet count (${dw}). Either add less packets or increase the maximum packet count.`)
```

#### 296. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4852` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4852) · [Before (L4852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4852)

```diff
-         }), (0, VK.N)(KK.currentChunk), KK.currentChunk.samples.push(wK), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, wK.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, wK.timestamp + wK.duration), this.minWr … [truncated]
+         }), (0, Ow.S)(ww.currentChunk), ww.currentChunk.samples.push(dw), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, dw.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, dw.timestamp + dw.duration), this.minWr … [truncated]
```

#### 297. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4855` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4855) · [Before (L4855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4855)

```diff
-         if ((0, VK.N)(!this.isFragmented), (0, VK.N)(this.writer), !KK.currentChunk) return;
+         if ((0, Ow.S)(!this.isFragmented), (0, Ow.S)(this.writer), !ww.currentChunk) return;
```

#### 298. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4858` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4858) · [Before (L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4858)

```diff
-         if ("audio" === KK.type && KK.info.requiresPcmTransformation && (wK = KK.currentChunk.samples.reduce(((wK, iK) => wK + ji(iK.duration, KK.timescale)), 0)), 0 !== KK.compactlyCodedChunkTable.length && (0, VK.oc)(KK.compactlyCodedChunkTable).samplesPerChunk === wK || KK.com … [truncated]
+         if ("audio" === ww.type && ww.info.requiresPcmTransformation && (dw = ww.currentChunk.samples.reduce(((dw, xw) => dw + Yx(xw.duration, ww.timescale)), 0)), 0 !== ww.compactlyCodedChunkTable.length && (0, Ow.pc)(ww.compactlyCodedChunkTable).samplesPerChunk === dw || ww.com … [truncated]
```

#### 299. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4863` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4863) · [Before (L4863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4863)

```diff
-           for (const wK of KK.currentChunk.samples)(0, VK.N)(wK.data), this.writer.write(wK.data), wK.data = null;
+           for (const dw of ww.currentChunk.samples)(0, Ow.S)(dw.data), this.writer.write(dw.data), dw.data = null;
```

#### 300. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4869` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4869) · [Before (L4869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4869)

```diff
-         if ((0, VK.N)(this.isFragmented), KK || this.allTracksAreKnown()) KK: for (;;) {
+         if ((0, Ow.S)(this.isFragmented), ww || this.allTracksAreKnown()) ww: for (;;) {
```

#### 301. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4883` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4883) · [Before (L4883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4883)

```diff
-         if ((0, VK.N)(this.isFragmented), !this.wroteFragmentedHeader) {
+         if ((0, Ow.S)(this.isFragmented), !this.wroteFragmentedHeader) {
```

#### 302. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4886` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4886) · [Before (L4886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4886)

```diff
-           (0, VK.N)(KK), this.formatOptions.onMoov && KK.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
+           (0, Ow.S)(ww), this.formatOptions.onMoov && ww.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
```

#### 303. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4896` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4896) · [Before (L4896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4896)

```diff
-             (0, VK.N)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new uK(this.writer);
+             (0, Ow.S)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Vw(this.writer);
```

#### 304. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4901` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4901) · [Before (L4901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4901)

```diff
-         }(0, VK.N)(this.writer), (0, VK.N)(this.boxWriter);
+         }(0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter);
```

#### 305. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4912` → after: `L4912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4912) · [Before (L4912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4912)

```diff
-           (0, VK.N)(KK.currentChunk), (0, VK.N)(null !== KK.startTimestampOffset), KK.currentChunk.offset = XK, KK.currentChunk.moofOffset = aK, KK.currentChunk.trafIndex = sK, KK.currentChunk.startTimestamp -= KK.startTimestampOffset;
+           (0, Ow.S)(ww.currentChunk), (0, Ow.S)(null !== ww.startTimestampOffset), ww.currentChunk.offset = vw, ww.currentChunk.moofOffset = Kw, ww.currentChunk.trafIndex = mw, ww.currentChunk.startTimestamp -= ww.startTimestampOffset;
```

#### 306. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4928) · [Before (L4928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4928)

```diff
-         }(0, VK.N)(this.writer.getPos() === AK), this.formatOptions.onMdat && this.writer.startTrackingWrites();
+         }(0, Ow.S)(this.writer.getPos() === ow), this.formatOptions.onMdat && this.writer.startTrackingWrites();
```

#### 307. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4947` → after: `L4947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4947) · [Before (L4947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4947)

```diff
-         (0, VK.N)(this.writer), (0, VK.N)(this.boxWriter), this.ensureOneEnabledTrack();
+         (0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter), this.ensureOneEnabledTrack();
```

#### 308. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4950) · [Before (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4950)

```diff
-         (0, VK.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize + wK), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = xK(!0), this.boxWriter.writeBox(this.mdat);
+         (0, Ow.S)(null !== this.ftypSize), this.writer.seek(this.ftypSize + dw), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Qw(!0), this.boxWriter.writeBox(this.mdat);
```

#### 309. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4957) · [Before (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4957)

```diff
-         (0, VK.N)("reserve" === this.fastStart);
+         (0, Ow.S)("reserve" === this.fastStart);
```

#### 310. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4961` → after: `L4961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4961) · [Before (L4961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4961)

```diff
-           (0, VK.N)(void 0 !== iK), KK += 8 * Math.ceil(2 / 3 * iK), KK += 4 * iK, KK += 8 * Math.ceil(2 / 3 * iK), KK += 12 * Math.ceil(2 / 3 * iK), KK += 4 * iK, KK += 8 * iK
+           (0, Ow.S)(void 0 !== xw), ww += 8 * Math.ceil(2 / 3 * xw), ww += 4 * xw, ww += 8 * Math.ceil(2 / 3 * xw), ww += 12 * Math.ceil(2 / 3 * xw), ww += 4 * xw, ww += 8 * xw
```

#### 311. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4984` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L4984) · [Before (L4984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L4984)

```diff
-         (0, VK.N)(this.isFragmented);
+         (0, Ow.S)(this.isFragmented);
```

#### 312. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5021` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5021) · [Before (L5021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5021)

```diff
-         if ((0, VK.N)(this.writer), (0, VK.N)(this.boxWriter), "in-memory" === this.fastStart) {
+         if ((0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter), "in-memory" === this.fastStart) {
```

#### 313. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5034) · [Before (L5034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5034)

```diff
-                 of aK.samples)(0, VK.N)(wK), pK += wK.byteLength, KK += wK.byteLength
+                 of Kw.samples)(0, Ow.S)(dw), sw += dw.byteLength, ww += dw.byteLength
```

#### 314. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5050` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5050) · [Before (L5050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5050)

```diff
-             for (const KK of iK.samples)(0, VK.N)(KK.data), this.writer.write(KK.data), KK.data = null;
+             for (const ww of xw.samples)(0, Ow.S)(ww.data), this.writer.write(ww.data), ww.data = null;
```

#### 315. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5070` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5070) · [Before (L5070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5070)

```diff
-           (0, VK.N)(this.mdat);
+           (0, Ow.S)(this.mdat);
```

#### 316. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5072) · [Before (L5072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5072)

```diff
-           (0, VK.N)(void 0 !== KK);
+           (0, Ow.S)(void 0 !== ww);
```

#### 317. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5083) · [Before (L5083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5083)

```diff
-             (0, VK.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(iK);
+             (0, Ow.S)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(xw);
```

#### 318. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5242` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5242) · [Before (L5242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5242)

```diff
-         } else(0, VK.K)(KK.data)
+         } else(0, Ow.O)(ww.data)
```

#### 319. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5278) · [Before (L5278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5278)

```diff
-         super(KK), this.trackDatas = [], this.allTracksKnown = (0, VK.Kc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this … [truncated]
+         super(ww), this.trackDatas = [], this.allTracksKnown = (0, Ow.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this … [truncated]
```

#### 320. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5401` → after: `L5401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5401) · [Before (L5401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5401)

```diff
-             data: PK.c
+             data: nw.e
```

#### 321. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5404` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5404) · [Before (L5404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5404)

```diff
-             data: PK.c
+             data: nw.e
```

#### 322. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5417) · [Before (L5417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5417)

```diff
-           (0, VK.N)(iK), "audio" === wK.type && "dts" === wK.track.source._codec && ("dtse" === wK.info.decoderConfig.codec ? iK = "A_DTS/EXPRESS" : "dtsl" === wK.info.decoderConfig.codec && (iK = "A_DTS/LOSSLESS"));
+           (0, Ow.S)(xw), "audio" === dw.type && "dts" === dw.track.source._codec && ("dtse" === dw.info.decoderConfig.codec ? xw = "A_DTS/EXPRESS" : "dtsl" === dw.info.decoderConfig.codec && (xw = "A_DTS/LOSSLESS"));
```

#### 323. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5423-L5425` → after: `L5423-L5425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5423-L5425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5423-L5425) · [Before (L5423-L5425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5423-L5425)

```diff
-               const wK = (0, VK.sd)(KK),
-                 iK = (0, tK.jb)(wK);
-               pK = Math.round(iK.preSkip / aK.g * 1e9)
+               const dw = (0, Ow.rd)(ww),
+                 xw = (0, Yw.rb)(dw);
+               sw = Math.round(xw.preSkip / Kw.l * 1e9)
```

#### 324. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5462) · [Before (L5462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5462)

```diff
-               data: wK.track.metadata.languageCode ?? VK.C
+               data: dw.track.metadata.languageCode ?? Ow.E
```

#### 325. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5468) · [Before (L5468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5468)

```diff
-               data: (0, VK.sd)(wK.codecPrivate)
+               data: (0, Ow.rd)(dw.codecPrivate)
```

#### 326. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5489-L5491` → after: `L5489-L5491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5489-L5491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5489-L5491) · [Before (L5489-L5491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5489-L5491)

```diff
-           aK = (0, VK.pb)(iK);
-           const KK = (0, VK.Cc)((0, VK.Qc)(-aK), iK);
-           AK = Math.sign(KK[0]), XK = Math.sign(KK[4]), -1 === XK && (XK = 1, AK = -AK, aK = (0, VK.Dc)(aK + 180))
+           Kw = (0, Ow.sb)(xw);
+           const ww = (0, Ow.yc)((0, Ow.Oc)(-Kw), xw);
+           ow = Math.sign(ww[0]), vw = Math.sign(ww[4]), -1 === vw && (vw = 1, ow = -ow, Kw = (0, Ow.zc)(Kw + 180))
```

#### 327. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5493-L5495` → after: `L5493-L5495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5493-L5495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5493-L5495) · [Before (L5493-L5495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5493-L5495)

```diff
-         const rK = aK ? (0, VK.Dc)(-1 === AK ? aK : -aK) : 0,
-           QK = Math.round(Math.acos(AK) * VK.r),
-           WK = Math.round(Math.acos(XK) * VK.r),
+         const Ww = Kw ? (0, Ow.zc)(-1 === ow ? Kw : -Kw) : 0,
+           Sw = Math.round(Math.acos(ow) * Ow.t),
+           Cw = Math.round(Math.acos(vw) * Ow.t),
```

#### 328. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5518` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5518) · [Before (L5518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5518)

```diff
-             } : null, (0, VK.kb)(vK) ? null : {
+             } : null, (0, Ow.mb)(bw) ? null : {
```

#### 329. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5522) · [Before (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5522)

```diff
-                 data: null != vK?.matrix ? VK.n[vK.matrix] : 2
+                 data: null != bw?.matrix ? Ow.s[bw.matrix] : 2
```

#### 330. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5525) · [Before (L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5525)

```diff
-                 data: null != vK?.transfer ? VK.u[vK.transfer] : 2
+                 data: null != bw?.transfer ? Ow.A[bw.transfer] : 2
```

#### 331. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5528) · [Before (L5528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5528)

```diff
-                 data: null != vK?.primaries ? VK.f[vK.primaries] : 2
+                 data: null != bw?.primaries ? Ow.h[bw.primaries] : 2
```

#### 332. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5553) · [Before (L5553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5553)

```diff
-         const wK = aK.k.includes(KK.track.source._codec) ? (0, aK.P)(KK.track.source._codec) : null;
+         const dw = Kw.n.includes(ww.track.source._codec) ? (0, Kw.S)(ww.track.source._codec) : null;
```

#### 333. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5594` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5594) · [Before (L5594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5594)

```diff
-           of(0, VK.lc)(iK)) switch (aK) {
+           of(0, Ow.oc)(xw)) switch (Kw) {
```

#### 334. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5626` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5626) · [Before (L5626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5626)

```diff
-             wK("PART_NUMBER", void 0 !== iK.tracksTotal ? `${AK}/${iK.tracksTotal}` : AK.toString()), pK.add("PART_NUMBER");
+             dw("PART_NUMBER", void 0 !== xw.tracksTotal ? `${ow}/${xw.tracksTotal}` : ow.toString()), sw.add("PART_NUMBER");
```

#### 335. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5629` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5629) · [Before (L5629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5629)

```diff
-             wK("DISC", void 0 !== iK.discsTotal ? `${AK}/${iK.discsTotal}` : AK.toString()), pK.add("DISC");
+             dw("DISC", void 0 !== xw.discsTotal ? `${ow}/${xw.discsTotal}` : ow.toString()), sw.add("DISC");
```

#### 336. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5637) · [Before (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5637)

```diff
-             (0, VK.K)(aK)
+             (0, Ow.O)(Kw)
```

#### 337. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5669` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5669) · [Before (L5669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5669)

```diff
-             pK = ("coverFront" === aK.kind ? "cover" : "coverBack" === aK.kind ? "back" : "image") + ((0, VK.Bb)(aK.mimeType) ?? "")
+             sw = ("coverFront" === Kw.kind ? "cover" : "coverBack" === Kw.kind ? "back" : "image") + ((0, Ow.Cb)(Kw.mimeType) ?? "")
```

#### 338. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5697-L5698` → after: `L5697-L5698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5697-L5698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5697-L5698) · [Before (L5697-L5698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5697-L5698)

```diff
-           if (!(AK instanceof sK.b)) continue;
-           /^\d+$/.test(aK) && (pK.find((KK => KK.mimeType === AK.mimeType && (0, VK.ud)(KK.data, AK.data))) || wK.push({
+           if (!(ow instanceof mw.e)) continue;
+           /^\d+$/.test(Kw) && (sw.find((ww => ww.mimeType === ow.mimeType && (0, Ow.td)(ww.data, ow.data))) || dw.push({
```

#### 339. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5745) · [Before (L5745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5745)

```diff
-         return (0, VK.N)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
+         return (0, Ow.S)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
```

#### 340. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5763` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5763) · [Before (L5763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5763)

```diff
-           KK.codecStrings.length > 0 && (wK += `; codecs="${[...new Set(KK.codecStrings.filter(Boolean))].join(", ")}"`);
+           ww.codecStrings.length > 0 && (dw += `; codecs="${[...new Set(ww.codecStrings.filter(Boolean))].join(", ")}"`);
```

#### 341. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5775) · [Before (L5775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5775)

```diff
-         (0, aK.X)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig), (0, VK.N)(void 0 !== iK.decoderConfig.codedWidth), (0, VK.N)(void 0 !== iK.decoderConfig.codedHeight);
+         (0, Kw.Y)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig), (0, Ow.S)(void 0 !== xw.decoderConfig.codedWidth), (0, Ow.S)(void 0 !== xw.decoderConfig.codedHeight);
```

#### 342. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5778` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5778) · [Before (L5778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5778)

```diff
-           rK = void 0 === AK || void 0 === XK ? null : (0, VK.gd)({
+           Ww = void 0 === ow || void 0 === vw ? null : (0, Ow.jd)({
```

#### 343. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5797` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5797) · [Before (L5797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5797)

```diff
-         return "vp9" === KK.source._codec ? QK.codecPrivate = new Uint8Array((0, aK.C)(QK.info.decoderConfig.codec)) : "av1" === KK.source._codec ? QK.codecPrivate = new Uint8Array((0, aK.A)(QK.info.decoderConfig.codec)) : "prores" === KK.source._codec && (QK.codecPrivate = VK.ld … [truncated]
+         return "vp9" === ww.source._codec ? Sw.codecPrivate = new Uint8Array((0, Kw.J)(Sw.info.decoderConfig.codec)) : "av1" === ww.source._codec ? Sw.codecPrivate = new Uint8Array((0, Kw.F)(Sw.info.decoderConfig.codec)) : "prores" === ww.source._codec && (Sw.codecPrivate = Ow.ld … [truncated]
```

#### 344. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5802) · [Before (L5802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5802)

```diff
-         (0, aK.T)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig);
+         (0, Kw.V)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig);
```

#### 345. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5812` → after: `L5812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5812) · [Before (L5812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5812)

```diff
-             aK = pK.d[KK.channelConfiguration];
+             Kw = sw.e[ww.channelConfiguration];
```

#### 346. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5839) · [Before (L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5839)

```diff
-         (0, aK.U)(wK), (0, VK.N)(wK), (0, VK.N)(wK.config);
+         (0, Kw.X)(dw), (0, Ow.S)(dw), (0, Ow.S)(dw.config);
```

#### 347. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5867` → after: `L5867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5867) · [Before (L5867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5867)

```diff
-           void 0 !== KK.metadata.frameRate && (XK = (0, VK.Uc)(XK, KK.metadata.frameRate), rK = (0, VK.Uc)(rK, KK.metadata.frameRate));
+           void 0 !== ww.metadata.frameRate && (vw = (0, Ow.Rc)(vw, ww.metadata.frameRate), Ww = (0, Ow.Rc)(Ww, ww.metadata.frameRate));
```

#### 348. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5901-L5903` → after: `L5901-L5903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5901-L5903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5901-L5903) · [Before (L5901-L5903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5901-L5903)

```diff
-           cK.j.lastIndex = 0, aK = aK.replace(cK.j, (KK => {
-             const wK = (0, cK.n)(KK.slice(1, -1)) - AK;
-             return `<${(0,cK.h)(wK)}>`
+           Mw.f.lastIndex = 0, Kw = Kw.replace(Mw.f, (ww => {
+             const dw = (0, Mw.h)(ww.slice(1, -1)) - ow;
+             return `<${(0,Mw.c)(dw)}>`
```

#### 349. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5906` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5906) · [Before (L5906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5906)

```diff
-             rK = `${wK.settings??""}\n${wK.identifier??""}\n${wK.notes??""}`,
+             Ww = `${dw.settings??""}\n${dw.identifier??""}\n${dw.notes??""}`,
```

#### 350. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5916` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5916) · [Before (L5916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5916)

```diff
-           KK: for (;;) {
+           ww: for (;;) {
```

#### 351. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5933` → after: `L5933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5933) · [Before (L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5933)

```diff
-         const iK = new RK.e(wK.data);
+         const xw = new tw.b(dw.data);
```

#### 352. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5949` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5949) · [Before (L5949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5949)

```diff
-         (0, VK.Dd)(wK.data, iK.pos, iK.pos + 3, AK)
+         (0, Ow.Ad)(dw.data, xw.pos, xw.pos + 3, ow)
```

#### 353. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5970` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5970) · [Before (L5970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5970)

```diff
-           (0, VK.N)(null !== this.currentClusterStartMsTimestamp), (0, VK.N)(null !== this.currentClusterMaxMsTimestamp);
+           (0, Ow.S)(null !== this.currentClusterStartMsTimestamp), (0, Ow.S)(null !== this.currentClusterMaxMsTimestamp);
```

#### 354. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5979` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L5979) · [Before (L5979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L5979)

```diff
-             XK.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${KK}.`), this.warnedAboutTooNegativeTimestamp = !0
+             vw.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ww}.`), this.warnedAboutTooNegativeTimestamp = !0
```

#### 355. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6037) · [Before (L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6037)

```diff
-         if ((0, VK.N)(this.currentCluster), !this.format._options.appendOnly) {
+         if ((0, Ow.S)(this.currentCluster), !this.format._options.appendOnly) {
```

#### 356. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6043` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6043) · [Before (L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6043)

```diff
-           (0, VK.N)(null !== this.currentClusterStartMsTimestamp);
+           (0, Ow.S)(null !== this.currentClusterStartMsTimestamp);
```

#### 357. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6056` → after: `L6056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6056) · [Before (L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6056)

```diff
-         for (const [pK, aK] of iK)(0, VK.N)(this.cues), this.cues.data.push({
+         for (const [sw, Kw] of xw)(0, Ow.S)(this.cues), this.cues.data.push({
```

#### 358. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6082` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6082) · [Before (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6082)

```diff
-         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, VK.N)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
+         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Ow.S)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
```

#### 359. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6086` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6086) · [Before (L6086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6086)

```diff
-           this.segmentDuration.data = new Pi(wK), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, VK.N)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
+           this.segmentDuration.data = new nx(dw), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Ow.S)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
```

#### 360. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6118` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6118) · [Before (L6118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6118)

```diff
-     iK(43402);
+     xw(43458);
```

#### 361. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6122` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6122) · [Before (L6122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6122)

```diff
-     iK(43409), iK(43417), iK(43320);
+     xw(43463), xw(43475), xw(43385);
```

#### 362. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6128` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6128) · [Before (L6128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6128)

```diff
-         return this.getSupportedCodecs().filter((KK => aK.o.includes(KK)))
+         return this.getSupportedCodecs().filter((ww => Kw.t.includes(ww)))
```

#### 363. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6131` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6131) · [Before (L6131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6131)

```diff
-         return this.getSupportedCodecs().filter((KK => aK.b.includes(KK)))
+         return this.getSupportedCodecs().filter((ww => Kw.c.includes(ww)))
```

#### 364. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6134) · [Before (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6134)

```diff
-         return this.getSupportedCodecs().filter((KK => aK.l.includes(KK)))
+         return this.getSupportedCodecs().filter((ww => Kw.p.includes(ww)))
```

#### 365. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6148` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6148) · [Before (L6148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6148)

```diff
-         if (void 0 !== KK.minimumFragmentDuration && (!(0, VK.Zb)(KK.minimumFragmentDuration) || KK.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
+         if (void 0 !== ww.minimumFragmentDuration && (!(0, Ow._b)(ww.minimumFragmentDuration) || ww.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
```

#### 366. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6207` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6207) · [Before (L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6207)

```diff
-         return [...aK.o, ...aK.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aK.l]
+         return [...Kw.t, ...Kw.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Kw.p]
```

#### 367. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6227` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6227) · [Before (L6227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6227)

```diff
-         return [...aK.o, ...aK.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aK.l]
+         return [...Kw.t, ...Kw.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Kw.p]
```

#### 368. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6244) · [Before (L6244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6244)

```diff
-         return [...aK.o, ...aK.b]
+         return [...Kw.t, ...Kw.c]
```

#### 369. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6255) · [Before (L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6255)

```diff
-         if (void 0 !== KK.minimumClusterDuration && (!(0, VK.Zb)(KK.minimumClusterDuration) || KK.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
+         if (void 0 !== ww.minimumClusterDuration && (!(0, Ow._b)(ww.minimumClusterDuration) || ww.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
```

#### 370. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6295` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6295) · [Before (L6295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6295)

```diff
-         return [...aK.o, ...aK.f, ...aK.k.filter((KK => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(KK))), ...aK.l]
+         return [...Kw.t, ...Kw.k, ...Kw.n.filter((ww => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ww))), ...Kw.p]
```

#### 371. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6312) · [Before (L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6312)

```diff
-         return [...aK.o.filter((KK => ["vp8", "vp9", "av1"].includes(KK))), ...aK.b.filter((KK => ["opus", "vorbis"].includes(KK))), ...aK.l]
+         return [...Kw.t.filter((ww => ["vp8", "vp9", "av1"].includes(ww))), ...Kw.c.filter((ww => ["opus", "vorbis"].includes(ww))), ...Kw.p]
```

#### 372. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6328` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6328) · [Before (L6328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6328)

```diff
-   43320: (KK, wK, iK) => {
+   43385: (ww, dw, xw) => {
```

#### 373. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6332-L6338` → after: `L6332-L6333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6332-L6333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6332-L6333) · [Before (L6332-L6338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6332-L6338)

```diff
-     var pK = iK(43325),
-       aK = iK(43332),
-       AK = iK(43335),
-       XK = iK(43417),
-       VK = iK(43392),
-       rK = iK(43383),
-       QK = iK(43368),
+     var sw = xw(43392),
+       Kw = xw(43399),
```

#### 374. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6340` → after: `L6335-L6340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6335-L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6335-L6340) · [Before (L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6340)

```diff
-       UK = iK(43360);
+       vw = xw(43475),
+       Ow = xw(43449),
+       Ww = xw(43441),
+       Sw = xw(43432),
+       Cw = xw(43458),
+       Hw = xw(43426);
```

#### 375. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6358-L6359` → after: `L6358-L6359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6358-L6359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6358-L6359) · [Before (L6358-L6359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6358-L6359)

```diff
-         const wK = (0, pK.pd)(this.metadata.group),
-           iK = (0, pK.pd)(KK.metadata.group);
+         const dw = (0, sw.nd)(this.metadata.group),
+           xw = (0, sw.nd)(ww.metadata.group);
```

#### 376. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6394` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6394) · [Before (L6394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6394)

```diff
-       if (void 0 !== KK.languageCode && !(0, pK.Ob)(KK.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
+       if (void 0 !== ww.languageCode && !(0, sw.Tb)(ww.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
```

#### 377. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6396` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6396) · [Before (L6396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6396)

```diff
-       if (void 0 !== KK.disposition && (0, aK.n)(KK.disposition), void 0 !== KK.maximumPacketCount && (!Number.isInteger(KK.maximumPacketCount) || KK.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
+       if (void 0 !== ww.disposition && (0, Kw.r)(ww.disposition), void 0 !== ww.maximumPacketCount && (!Number.isInteger(ww.maximumPacketCount) || ww.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
```

#### 378. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6401` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6401) · [Before (L6401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6401)

```diff
-     class uK extends pK.h {
+     class Vw extends sw.n {
```

#### 379. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6406) · [Before (L6406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6406)

```diff
-         if ((0, pK.bc)(wK)) throw new TypeError(KK);
+         if ((0, sw.gc)(dw)) throw new TypeError(ww);
```

#### 380. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6410-L6413` → after: `L6410-L6413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6410-L6413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6410-L6413) · [Before (L6410-L6413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6410-L6413)

```diff
-         if (super(), this.state = "pending", this.defaultTrackGroup = new cK, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
-         if (!(KK.format instanceof AK.j)) throw new TypeError("options.format must be an OutputFormat.");
-         if (!(KK.target instanceof VK.i || KK.target instanceof VK.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
-         if (KK.target instanceof VK.i && this._rememberTarget(KK.target), void 0 !== KK.initTarget && !(KK.initTarget instanceof VK.i) && "function" !== typeof KK.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
+         if (super(), this.state = "pending", this.defaultTrackGroup = new Mw, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
+         if (!(ww.format instanceof ow.k)) throw new TypeError("options.format must be an OutputFormat.");
+         if (!(ww.target instanceof Ow.g || ww.target instanceof Ow.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
+         if (ww.target instanceof Ow.g && this._rememberTarget(ww.target), void 0 !== ww.initTarget && !(ww.initTarget instanceof Ow.g) && "function" !== typeof ww.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
```

#### 381. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6415) · [Before (L6415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6415)

```diff
-         this.format = KK.format, this._target = KK.target, this._onFinalize = KK.onFinalize ?? null, this._initTarget = KK.initTarget ?? null, this._initTarget instanceof VK.i && this._rememberTarget(this._initTarget), this._muxer = KK.format._createMuxer(this)
+         this.format = ww.format, this._target = ww.target, this._onFinalize = ww.onFinalize ?? null, this._initTarget = ww.initTarget ?? null, this._initTarget instanceof Ow.g && this._rememberTarget(this._initTarget), this._muxer = ww.format._createMuxer(this)
```

#### 382. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6418` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6418) · [Before (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6418)

```diff
-         (0, pK.N)(this._target instanceof VK.g);
+         (0, sw.S)(this._target instanceof Ow.f);
```

#### 383. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6421` → after: `L6421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6421) · [Before (L6421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6421)

```diff
-             if (!(KK instanceof VK.i)) throw new TypeError("getTarget must return a Target.");
+             if (!(ww instanceof Ow.g)) throw new TypeError("getTarget must return a Target.");
```

#### 384. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6424` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6424) · [Before (L6424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6424)

```diff
-         return (0, pK.bc)(wK) ? wK.then(iK) : iK(wK)
+         return (0, sw.gc)(dw) ? dw.then(xw) : xw(dw)
```

#### 385. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6427) · [Before (L6427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6427)

```diff
-         (0, pK.N)(this._target instanceof VK.g);
+         (0, sw.S)(this._target instanceof Ow.f);
```

#### 386. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6441` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6441) · [Before (L6441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6441)

```diff
-         if ((0, pK.N)(null !== this._initTarget), this._initTarget instanceof VK.i) return this._initTarget;
+         if ((0, sw.S)(null !== this._initTarget), this._initTarget instanceof Ow.g) return this._initTarget;
```

#### 387. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6451` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6451) · [Before (L6451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6451)

```diff
-         if (this._target instanceof VK.i) return this._emit("target", {
+         if (this._target instanceof Ow.g) return this._emit("target", {
```

#### 388. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6467` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6467) · [Before (L6467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6467)

```diff
-         return (0, pK.bc)(wK) ? this._rootTargetPromise = wK.then(iK) : iK(wK)
+         return (0, sw.gc)(dw) ? this._rootTargetPromise = dw.then(xw) : xw(dw)
```

#### 389. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6472` → after: `L6472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6472) · [Before (L6472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6472)

```diff
-             iK = new rK.d(wK, "boolean" === typeof KK ? KK : KK(wK));
+             xw = new Ww.c(dw, "boolean" === typeof ww ? ww : ww(dw));
```

#### 390. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6478-L6479` → after: `L6478-L6479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6478-L6479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6478-L6479) · [Before (L6478-L6479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6478-L6479)

```diff
-         if (!(KK instanceof XK.q)) throw new TypeError("source must be a VideoSource.");
-         if (PK(wK), void 0 !== wK.rotation && ![0, 90, 180, 270].includes(wK.rotation)) throw new TypeError(`Invalid video rotation: ${wK.rotation}. Has to be 0, 90, 180 or 270.`);
+         if (!(ww instanceof vw.o)) throw new TypeError("source must be a VideoSource.");
+         if (nw(dw), void 0 !== dw.rotation && ![0, 90, 180, 270].includes(dw.rotation)) throw new TypeError(`Invalid video rotation: ${dw.rotation}. Has to be 0, 90, 180 or 270.`);
```

#### 391. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6482) · [Before (L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6482)

```diff
-         if (void 0 !== wK.frameRate && (!Number.isFinite(wK.frameRate) || wK.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${wK.frameRate}. Must be a positive number.`);
+         if (void 0 !== dw.frameRate && (!Number.isFinite(dw.frameRate) || dw.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${dw.frameRate}. Must be a positive number.`);
```

#### 392. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6485` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6485) · [Before (L6485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6485)

```diff
-         if (void 0 !== wK.decoderConfig && (0, UK.X)({
+         if (void 0 !== dw.decoderConfig && (0, Hw.Y)({
```

#### 393. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6488` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6488) · [Before (L6488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6488)

```diff
-           if (!(wK.primingPacket instanceof WK.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(dw.primingPacket instanceof Cw.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 394. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6498-L6499` → after: `L6498-L6499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6498-L6499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6498-L6499) · [Before (L6498-L6499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6498-L6499)

```diff
-         if (!(KK instanceof XK.e)) throw new TypeError("source must be an AudioSource.");
-         if (PK(wK), void 0 !== wK.decoderConfig && (0, UK.T)({
+         if (!(ww instanceof vw.c)) throw new TypeError("source must be an AudioSource.");
+         if (nw(dw), void 0 !== dw.decoderConfig && (0, Hw.V)({
```

#### 395. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6502` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6502) · [Before (L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6502)

```diff
-           if (!(wK.primingPacket instanceof WK.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(dw.primingPacket instanceof Cw.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 396. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6512) · [Before (L6512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6512)

```diff
-         if (!(KK instanceof XK.m)) throw new TypeError("source must be a SubtitleSource.");
+         if (!(ww instanceof vw.l)) throw new TypeError("source must be a SubtitleSource.");
```

#### 397. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6520) · [Before (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6520)

```diff
-         if ((0, aK.m)(KK), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
+         if ((0, Kw.o)(ww), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
```

#### 398. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6529` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6529) · [Before (L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6529)

```diff
-         if (iK === pK) throw new Error(0 === pK ? `${this.format._name} does not support ${KK.type} tracks.` : `${this.format._name} does not support more than ${pK} ${KK.type} track` + (1 === pK ? "" : "s") + ".");
+         if (xw === sw) throw new Error(0 === sw ? `${this.format._name} does not support ${ww.type} tracks.` : `${this.format._name} does not support more than ${sw} ${ww.type} track` + (1 === sw ? "" : "s") + ".");
```

#### 399. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6531` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6531) · [Before (L6531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6531)

```diff
-         if (this.tracks.length === aK) throw new Error(`${this.format._name} does not support more than ${aK} tracks` + (1 === aK ? "" : "s") + " in total.");
+         if (this.tracks.length === Kw) throw new Error(`${this.format._name} does not support more than ${Kw} tracks` + (1 === Kw ? "" : "s") + " in total.");
```

#### 400. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6535` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6535) · [Before (L6535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6535)

```diff
-           if (!wK.includes(KK.source._codec)) throw new Error(`Codec '${KK.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${wK.map((KK=>`'${KK}'`)).join(", ")}.` + this.format._codecUnsupportedHint(KK.source._codec))
+           if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
```

#### 401. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6539) · [Before (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6539)

```diff
-           if (!wK.includes(KK.source._codec)) throw new Error(`Codec '${KK.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${wK.map((KK=>`'${KK}'`)).join(", ")}.` + this.format._codecUnsupportedHint(KK.source._codec))
+           if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
```

#### 402. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6543` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6543) · [Before (L6543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6543)

```diff
-           if (!wK.includes(KK.source._codec)) throw new Error(`Codec '${KK.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${wK.map((KK=>`'${KK}'`)).join(", ")}.` + this.format._codecUnsupportedHint(KK.source._codec))
+           if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
```

#### 403. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6560) · [Before (L6560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6560)

```diff
-           if (wK < pK) throw new Error(pK === KK[iK].max ? `${this.format._name} requires exactly ${pK} ${iK} track${1===pK?"":"s"}.` : `${this.format._name} requires at least ${pK} ${iK} track${1===pK?"":"s"}.`)
+           if (dw < sw) throw new Error(sw === ww[xw].max ? `${this.format._name} requires exactly ${sw} ${xw} track${1===sw?"":"s"}.` : `${this.format._name} requires at least ${sw} ${xw} track${1===sw?"":"s"}.`)
```

#### 404. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6563` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6563) · [Before (L6563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6563)

```diff
-         if (this.tracks.length < wK) throw new Error(wK === KK.total.max ? `${this.format._name} requires exactly ${wK} track` + (1 === wK ? "" : "s") + "." : `${this.format._name} requires at least ${wK} track` + (1 === wK ? "" : "s") + ".");
+         if (this.tracks.length < dw) throw new Error(dw === ww.total.max ? `${this.format._name} requires exactly ${dw} track` + (1 === dw ? "" : "s") + "." : `${this.format._name} requires at least ${dw} track` + (1 === dw ? "" : "s") + ".");
```

#### 405. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6565` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6565) · [Before (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6565)

```diff
-         return this._startPromise ? (QK.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
+         return this._startPromise ? (Sw.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
```

#### 406. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6590` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6590) · [Before (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6590)

```diff
-         })() : void("finalized" === this.state && QK.c._warn("Output has already been finalized."))
+         })() : void("finalized" === this.state && Sw.d._warn("Output has already been finalized."))
```

#### 407. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6595` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6595) · [Before (L6595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6595)

```diff
-         return this._finalizePromise ? (QK.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
+         return this._finalizePromise ? (Sw.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
```

#### 408. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6614` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6614) · [Before (L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6614)

```diff
-   43402: (KK, wK, iK) => {
+   43458: (ww, dw, xw) => {
```

#### 409. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6616-L6617` → after: `L6616-L6617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6616-L6617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6616-L6617) · [Before (L6616-L6617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6616-L6617)

```diff
-       d: () => AK,
-       e: () => aK
+       b: () => ow,
+       d: () => Kw
```

#### 410. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6619) · [Before (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6619)

```diff
-     var pK = iK(43325);
+     var sw = xw(43392);
```

#### 411. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6642) · [Before (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6642)

```diff
-         return Math.trunc(pK.s * this.timestamp)
+         return Math.trunc(sw.w * this.timestamp)
```

#### 412. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6645` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6645) · [Before (L6645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6645)

```diff
-         return Math.trunc(pK.s * this.duration)
+         return Math.trunc(sw.w * this.duration)
```

#### 413. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6696) · [Before (L6696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6696)

```diff
-   43413: (KK, wK, iK) => {
+   43469: (ww, dw, xw) => {
```

#### 414. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6698-L6699` → after: `L6698-L6699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6698-L6699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6698-L6699) · [Before (L6698-L6699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6698-L6699)

```diff
-       d: () => JK,
-       g: () => sK,
+       e: () => aw,
+       h: () => mw,
```

#### 415. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6701` → after: `L6701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6701) · [Before (L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6701)

```diff
-       m: () => oK,
+       l: () => rw,
```

#### 416. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6704-L6705` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6704-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6704-L6705) · [Before (L6704-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6704-L6705)

```diff
-     var pK = iK(43325),
-       aK = iK(43368),
+     var sw = xw(43392),
+       Kw = xw(43432),
```

#### 417. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6761` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6761) · [Before (L6761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6761)

```diff
-     (0, pK.Fc)();
+     (0, sw.Ac)();
```

#### 418. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6767) · [Before (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6767)

```diff
-       "video" === KK.type ? (wK - VK >= 1e3 && (aK.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), VK = wK), "undefined" !== typeof V … [truncated]
+       "video" === ww.type ? (dw - Ow >= 1e3 && (Kw.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Ow = dw), "undefined" !== typeof V … [truncated]
```

#### 419. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6790) · [Before (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6790)

```diff
-         return Math.trunc(pK.s * this.timestamp)
+         return Math.trunc(sw.w * this.timestamp)
```

#### 420. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6793` → after: `L6793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6793) · [Before (L6793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6793)

```diff
-         return Math.trunc(pK.s * this.duration)
+         return Math.trunc(sw.w * this.duration)
```

#### 421. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6816` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6816) · [Before (L6816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6816)

```diff
-           if (void 0 !== wK.visibleRect && (0, pK.xd)(wK.visibleRect, "init.visibleRect"), void 0 !== wK.displayWidth && (!Number.isInteger(wK.displayWidth) || wK.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
+           if (void 0 !== dw.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), void 0 !== dw.displayWidth && (!Number.isInteger(dw.displayWidth) || dw.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
```

#### 422. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6837` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6837) · [Before (L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6837)

```diff
-           }, void 0 !== wK.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? wK.displayWidth : wK.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? wK.displayHeight : wK.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
+           }, void 0 !== dw.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? dw.displayWidth : dw.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? dw.displayHeight : dw.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
```

#### 423. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6843` → after: `L6843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6843) · [Before (L6843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6843)

```diff
-           void 0 !== wK?.visibleRect && (0, pK.xd)(wK.visibleRect, "init.visibleRect"), this._data = KK, this._layout = null, this.format = KK.format, this.visibleRect = {
+           void 0 !== dw?.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), this._data = ww, this._layout = null, this.format = ww.format, this.visibleRect = {
```

#### 424. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6855-L6857` → after: `L6855-L6857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6855-L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6855-L6857) · [Before (L6855-L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6855-L6857)

```diff
-           if (void 0 !== wK.visibleRect && (0, pK.xd)(wK.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new sK(new VideoFrame(KK, {
-             timestamp: Math.trunc(wK.timestamp * pK.s),
-             duration: Math.trunc((wK.duration ?? 0) * pK.s) || void 0,
+           if (void 0 !== dw.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new mw(new VideoFrame(ww, {
+             timestamp: Math.trunc(dw.timestamp * sw.w),
+             duration: Math.trunc((dw.duration ?? 0) * sw.w) || void 0,
```

#### 425. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6876` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6876) · [Before (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6876)

```diff
-               alpha: (0, pK.Mb)(),
+               alpha: (0, sw.Rb)(),
```

#### 426. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6910` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6910) · [Before (L6910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6910)

```diff
-         this.encodeOptions = wK?.encodeOptions ?? {}, this.pixelAspectRatio = (0, pK.gd)({
+         this.encodeOptions = dw?.encodeOptions ?? {}, this.pixelAspectRatio = (0, sw.jd)({
```

#### 427. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6920` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6920) · [Before (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6920)

```diff
-         return (0, pK.N)(null !== this._data), this._data instanceof WK ? new sK(this._data, {
+         return (0, sw.S)(null !== this._data), this._data instanceof Cw ? new mw(this._data, {
```

#### 428. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6932` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6932) · [Before (L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6932)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, pK.N)(this._layout), new sK(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, sw.S)(this._layout), new mw(this._data, {
```

#### 429. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6974` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6974) · [Before (L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6974)

```diff
-         if (!(0, pK.Eb)(KK)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, sw.Gb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 430. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6977) · [Before (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6977)

```diff
-         if ((0, pK.N)(null !== this._data), uK(this._data)) return this._data.copyTo(KK, wK);
+         if ((0, sw.S)(null !== this._data), Vw(this._data)) return this._data.copyTo(ww, dw);
```

#### 431. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6998` → after: `L6998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L6998) · [Before (L6998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L6998)

```diff
-               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(pK.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${pK.format}' instead.`);
+               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(sw.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${sw.format}' instead.`);
```

#### 432. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7008-L7010` → after: `L7008-L7010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7008-L7010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7008-L7010) · [Before (L7008-L7010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7008-L7010)

```diff
-         (0, pK.N)(this.format);
-         const aK = (0, pK.sd)(KK);
-         if (aK.byteLength < iK.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${iK.allocationSize}, Available: ${aK.byteLength}`);
+         (0, sw.S)(this.format);
+         const Kw = (0, sw.rd)(ww);
+         if (Kw.byteLength < xw.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${xw.allocationSize}, Available: ${Kw.byteLength}`);
```

#### 433. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7015` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7015) · [Before (L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7015)

```diff
-           if ((0, pK.bc)(KK) && (KK = await KK), !Array.isArray(KK) || KK.some((KK => !(KK.data instanceof Uint8Array) || !Number.isInteger(KK.stride) || KK.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           if ((0, sw.gc)(ww) && (ww = await ww), !Array.isArray(ww) || ww.some((ww => !(ww.data instanceof Uint8Array) || !Number.isInteger(ww.stride) || ww.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
```

#### 434. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7017` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7017) · [Before (L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7017)

```diff
-         } else if (this._data instanceof Uint8Array)(0, pK.N)(this._layout), (0, pK.N)(this._layout.length === VK.length), rK = this._layout.map(((KK, wK) => {
+         } else if (this._data instanceof Uint8Array)(0, sw.S)(this._layout), (0, sw.S)(this._layout.length === Ow.length), Ww = this._layout.map(((ww, dw) => {
```

#### 435. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7026) · [Before (L7026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7026)

```diff
-           (0, pK.N)(KK);
+           (0, sw.S)(ww);
```

#### 436. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7029` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7029) · [Before (L7029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7029)

```diff
-             data: (0, pK.sd)(wK.data),
+             data: (0, sw.rd)(dw.data),
```

#### 437. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7072` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7072) · [Before (L7072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7072)

```diff
-         if ((0, pK.N)(null !== this._data), this._data instanceof WK) {
+         if ((0, sw.S)(null !== this._data), this._data instanceof Cw) {
```

#### 438. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7075` → after: `L7075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7075) · [Before (L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7075)

```diff
-           if ((0, pK.bc)(KK)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
+           if ((0, sw.gc)(ww)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
```

#### 439. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7100) · [Before (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7100)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, pK.N)(this._layout), new VideoFrame(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, sw.S)(this._layout), new VideoFrame(this._data, {
```

#### 440. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7223` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7223) · [Before (L7223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7223)

```diff
-         if ((0, pK.N)(null !== this._data), this._data instanceof WK || this._data instanceof Uint8Array) {
+         if ((0, sw.S)(null !== this._data), this._data instanceof Cw || this._data instanceof Uint8Array) {
```

#### 441. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7249` → after: `L7249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7249) · [Before (L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7249)

```diff
-         void 0 !== KK.width && void 0 === KK.height ? (WK = KK.width, UK = WK / QK) : void 0 === KK.width && void 0 !== KK.height ? (UK = KK.height, WK = UK * QK) : void 0 !== KK.width && void 0 !== KK.height ? (WK = KK.width, UK = KK.height) : (WK = VK, UK = rK), WK = (0, pK.Vc) … [truncated]
+         void 0 !== ww.width && void 0 === ww.height ? (Cw = ww.width, Hw = Cw / Sw) : void 0 === ww.width && void 0 !== ww.height ? (Hw = ww.height, Cw = Hw * Sw) : void 0 !== ww.width && void 0 !== ww.height ? (Cw = ww.width, Hw = ww.height) : (Cw = Ow, Hw = Ww), Cw = (0, sw.Uc) … [truncated]
```

#### 442. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7266) · [Before (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7266)

```diff
-           if ((0, pK.bc)(KK) && (KK = await KK), null !== KK) return KK
+           if ((0, sw.gc)(ww) && (ww = await ww), null !== ww) return ww
```

#### 443. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7331) · [Before (L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7331)

```diff
-       return tK.length >= 3 && tK.splice((0, pK.I)(tK, (KK => KK.age)), 1), tK.push({
+       return Yw.length >= 3 && Yw.splice((0, sw.L)(Yw, (ww => ww.age)), 1), Yw.push({
```

#### 444. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7345-L7350` → after: `L7345-L7350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7345-L7350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7345-L7350) · [Before (L7345-L7350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7345-L7350)

```diff
-           const wK = Object.keys(pK.f);
-           if (null != KK.primaries && !wK.includes(KK.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${wK.join(", ")}.`);
-           const iK = Object.keys(pK.u);
-           if (null != KK.transfer && !iK.includes(KK.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${iK.join(", ")}.`);
-           const aK = Object.keys(pK.n);
-           if (null != KK.matrix && !aK.includes(KK.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${aK.join(", ")}.`);
+           const dw = Object.keys(sw.h);
+           if (null != ww.primaries && !dw.includes(ww.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${dw.join(", ")}.`);
+           const xw = Object.keys(sw.A);
+           if (null != ww.transfer && !xw.includes(ww.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${xw.join(", ")}.`);
+           const Kw = Object.keys(sw.s);
+           if (null != ww.matrix && !Kw.includes(ww.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Kw.join(", ")}.`);
```

#### 445. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7370` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7370) · [Before (L7370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7370)

```diff
-         return (0, pK.N)(XK >= 0), (0, pK.N)(VK >= 0), {
+         return (0, sw.S)(vw >= 0), (0, sw.S)(Ow >= 0), {
```

#### 446. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7492) · [Before (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7492)

```diff
-             (0, pK.K)(KK), (0, pK.N)(!1)
+             (0, sw.O)(ww), (0, sw.S)(!1)
```

#### 447. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7540` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7540) · [Before (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7540)

```diff
-         if (void 0 !== iK && iK.length !== aK) throw new TypeError(`Layout must have ${aK} planes.`);
+         if (void 0 !== xw && xw.length !== Kw) throw new TypeError(`Layout must have ${Kw} planes.`);
```

#### 448. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7559` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7559) · [Before (L7559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7559)

```diff
-             if (KK.stride < UK.sourceWidthBytes) throw new TypeError(`Stride for plane ${rK} is too small.`);
+             if (ww.stride < Hw.sourceWidthBytes) throw new TypeError(`Stride for plane ${Ww} is too small.`);
```

#### 449. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7584` → after: `L7584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7584) · [Before (L7584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7584)

```diff
-         return Math.trunc(pK.s * this.timestamp)
+         return Math.trunc(sw.w * this.timestamp)
```

#### 450. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7587` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7587) · [Before (L7587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7587)

```diff
-         return Math.trunc(pK.s * this.duration)
+         return Math.trunc(sw.w * this.duration)
```

#### 451. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7639` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7639) · [Before (L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7639)

```diff
-         return (AK ? pK : pK * this.numberOfChannels) * aK
+         return (ow ? sw : sw * this.numberOfChannels) * Kw
```

#### 452. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7642` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7642) · [Before (L7642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7642)

```diff
-         if (!(0, pK.Eb)(KK)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, sw.Gb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 453. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7663` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7663) · [Before (L7663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7663)

```diff
-         const vK = void 0 !== aK ? aK : QK - UK;
+         const bw = void 0 !== Kw ? Kw : Sw - Hw;
```

#### 454. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7669) · [Before (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7669)

```diff
-         const tK = (jK ? vK : vK * WK) * sK;
+         const Yw = (Dw ? bw : bw * Cw) * mw;
```

#### 455. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7674` → after: `L7674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7674) · [Before (L7674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7674)

```diff
-           if ((0, pK.ec)() && WK > 2 && rK !== VK) return void FK(this._data, RK, VK, rK, WK, XK, UK, vK);
+           if ((0, sw.jc)() && Cw > 2 && Ww !== Ow) return void lw(this._data, tw, Ow, Ww, Cw, vw, Hw, bw);
```

#### 456. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7696` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7696) · [Before (L7696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7696)

```diff
-             if (wK.byteLength !== iK) throw new TypeError(`Data plane ${KK} has invalid size. Expected exactly ${iK} bytes, got ${wK.byteLength} bytes.`);
+             if (dw.byteLength !== xw) throw new TypeError(`Data plane ${ww} has invalid size. Expected exactly ${xw} bytes, got ${dw.byteLength} bytes.`);
```

#### 457. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7710` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7710) · [Before (L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7710)

```diff
-         else if ((0, pK.N)("f32-planar" === VK), jK) qK = new Uint8Array(this._data.allocationSize({
+         else if ((0, sw.S)("f32-planar" === Ow), Dw) Nw = new Uint8Array(this._data.allocationSize({
```

#### 458. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7731` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7731) · [Before (L7731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7731)

```diff
-             KK = YK ? (XK * QK + (pK + UK)) * uK : ((pK + UK) * WK + XK) * uK;
+             ww = Iw ? (vw * Sw + (sw + Hw)) * Vw : ((sw + Hw) * Cw + vw) * Vw;
```

#### 459. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7736) · [Before (L7736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7736)

```diff
-               wK = YK ? (KK * QK + (pK + UK)) * uK : ((pK + UK) * WK + KK) * uK;
+               dw = Iw ? (ww * Sw + (sw + Hw)) * Vw : ((sw + Hw) * Cw + ww) * Vw;
```

#### 460. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7963) · [Before (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7963)

```diff
-             return (KK, wK, iK) => KK.setUint8(wK, (0, pK.bb)(Math.round(128 * iK) + 128, 0, 255));
+             return (ww, dw, xw) => ww.setUint8(dw, (0, sw.eb)(Math.round(128 * xw) + 128, 0, 255));
```

#### 461. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7966) · [Before (L7966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7966)

```diff
-             return (KK, wK, iK) => KK.setInt16(wK, (0, pK.bb)(Math.round(32768 * iK), -32768, 32767), !0);
+             return (ww, dw, xw) => ww.setInt16(dw, (0, sw.eb)(Math.round(32768 * xw), -32768, 32767), !0);
```

#### 462. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L7969) · [Before (L7969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L7969)

```diff
-             return (KK, wK, iK) => KK.setInt32(wK, (0, pK.bb)(Math.round(2147483648 * iK), -2147483648, 2147483647), !0);
+             return (ww, dw, xw) => ww.setInt32(dw, (0, sw.eb)(Math.round(2147483648 * xw), -2147483648, 2147483647), !0);
```

#### 463. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8071` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8071) · [Before (L8071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8071)

```diff
-   43378: (KK, wK, iK) => {
+   43436: (ww, dw, xw) => {
```

#### 464. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8073-L8076` → after: `L8073-L8076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8073-L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8073-L8076) · [Before (L8073-L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8073-L8076)

```diff
-       d: () => XK,
-       h: () => QK,
-       j: () => AK,
-       n: () => rK
+       b: () => vw,
+       c: () => Sw,
+       f: () => ow,
+       h: () => Ww
```

#### 465. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8134` → after: `L8134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8134) · [Before (L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8134)

```diff
-   43392: (KK, wK, iK) => {
+   43449: (ww, dw, xw) => {
```

#### 466. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8138-L8140` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8139-L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8139-L8140) · [Before (L8138-L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8138-L8140)

```diff
-       e: () => WK,
-       g: () => vK,
-       i: () => XK
+       f: () => bw,
+       g: () => vw
```

#### 467. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8142-L8143` → after: `L8142-L8143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8142-L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8142-L8143) · [Before (L8142-L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8142-L8143)

```diff
-     var aK = iK(43394),
-       AK = iK(43325);
+     var Kw = xw(43454),
+       ow = xw(43392);
```

#### 468. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8145` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8145) · [Before (L8145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8145)

```diff
-     class XK extends AK.h {
+     class vw extends ow.n {
```

#### 469. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8242` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8242) · [Before (L8242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8242)

```diff
-   43370: (KK, wK, iK) => {
+   43434: (ww, dw, xw) => {
```

#### 470. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8244` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8244) · [Before (L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8244)

```diff
-       c: () => pK
+       e: () => sw
```

#### 471. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8248` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8248) · [Before (L8248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8248)

```diff
-   43383: (KK, wK, iK) => {
+   43441: (ww, dw, xw) => {
```

#### 472. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8250` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8250) · [Before (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8250)

```diff
-       d: () => aK
+       c: () => Kw
```

#### 473. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8252` → after: `L8252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8252) · [Before (L8252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8252)

```diff
-     var pK = iK(43325);
+     var sw = xw(43392);
```

#### 474. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8259` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8259) · [Before (L8259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8259)

```diff
-         (0, pK.N)(!this.started), this.target._start(), this.started = !0
+         (0, sw.S)(!this.started), this.target._start(), this.started = !0
```

#### 475. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8262` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8262) · [Before (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8262)

```diff
-         (0, pK.N)(this.started && !this.finalized), this.maybeTrackWrites(KK), this.target._write(KK, this.pos), this.pos += KK.byteLength
+         (0, sw.S)(this.started && !this.finalized), this.maybeTrackWrites(ww), this.target._write(ww, this.pos), this.pos += ww.byteLength
```

#### 476. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8271` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8271) · [Before (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8271)

```diff
-         return (0, pK.N)(this.started && !this.finalized), this.target._flush()
+         return (0, sw.S)(this.started && !this.finalized), this.target._flush()
```

#### 477. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/302.js#L8274) · [Before (L8274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/302.js#L8274)

```diff
-         (0, pK.N)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+         (0, sw.S)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   44334: (KK, wK, iK) => {
+   44366: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/303.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/303.js#L8)

```diff
-     var pK = iK(42011),
+     var sw = xw(42081),
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/303.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/303.js#L12)

```diff
-       return aK()('/*! For license information please see replayMoments.worker.59cc45ea.worker.js.LICENSE.txt */\n(()=>{var KK={9:(KK,wK,iK)=>{var pK=iK(13),aK=iK(31);KK.exports={Protocol:pK.Service,assemble:pK.assembleProtocol},aK.copyOwnProperties(pK,KK.exports)},13:(KK,wK,iK)= … [truncated]
+       return Kw()('/*! For license information please see replayMoments.worker.cc94f0fb.worker.js.LICENSE.txt */\n(()=>{var ww={13:(ww,dw,xw)=>{var sw=xw(22),Kw=xw(44);ww.exports={Protocol:sw.Service,assemble:sw.assembleProtocol},Kw.copyOwnProperties(sw,ww.exports)},22:(ww,dw,xw) … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/303.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/303.js#L15)

```diff
-   42011: KK => {
+   42081: ww => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   42018: (KK, wK, iK) => {
+   42086: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/304.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/304.js#L12)

```diff
-     var pK = iK(2512);
+     var sw = xw(2606);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   42027: (KK, wK, iK) => {
+   42094: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L6)

```diff
-       d: () => pK,
+       b: () => sw,
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L8)

```diff
-       h: () => AK
+       g: () => ow
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L17)

```diff
-   42260: (KK, wK, iK) => {
+   42354: (ww, dw, xw) => {
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L19-L20` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L19) · [Before (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L19-L20)

```diff
-       d: () => CK,
-       e: () => GK,
+       b: () => Uw,
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L22-L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L23)

```diff
-       h: () => oK,
+       i: () => Gw,
+       j: () => rw,
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L25)

```diff
-       n: () => yK
+       o: () => Rw
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L27-L40` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L27-L40) · [Before (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L27-L40)

```diff
-     var pK = iK(866),
-       aK = iK(96),
-       AK = iK(775),
-       XK = iK(923),
-       VK = iK(6549),
-       rK = iK(7538),
-       QK = iK(1190),
-       WK = iK(1635),
-       UK = iK(7540),
-       vK = iK(3299),
-       sK = iK(7553),
-       jK = iK(42266),
-       tK = iK(42274),
-       RK = iK(42279);
+     var sw = xw(952),
+       Kw = xw(106),
+       ow = xw(879),
+       vw = xw(1019),
+       Ow = xw(6495),
+       Ww = xw(7471),
+       Sw = xw(1254),
+       Cw = xw(1708),
+       Hw = xw(7475),
+       bw = xw(3325),
+       mw = xw(7486),
+       Dw = xw(42360),
+       Yw = xw(42362),
+       tw = xw(42365);
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L61)

```diff
-       if ("ios" === iK) switch ((0, XK.h)(KK)) {
+       if ("ios" === xw) switch ((0, vw.e)(ww)) {
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L64)

```diff
-             footprintBytes: bK(jK.e, wK), basis: "ipad-m", namesLimit: !1
+             footprintBytes: Tw(Dw.c, dw), basis: "ipad-m", namesLimit: !1
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L81)

```diff
-         basis: `memory-${pK}`,
+         basis: `memory-${sw}`,
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L88)

```diff
-         footprintBytes: bK(jK.m, wK),
+         footprintBytes: Tw(Dw.o, dw),
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L96) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L96)

```diff
-       return uK + (0, tK.i)(null !== (wK = KK.jsFloor) && void 0 !== wK ? wK : null) - tK.g
+       return Vw + (0, Yw.g)(null !== (dw = ww.jsFloor) && void 0 !== dw ? dw : null) - Yw.d
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L115)

```diff
-       const iK = Math.min(KK, bK(jK.e, wK));
+       const xw = Math.min(ww, Tw(Dw.c, dw));
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L128)

```diff
-       iK && (tK = DK(tK, vK), RK += "+killed", cK = !0), null !== wK && bK(wK, vK) < tK && (tK = bK(wK, vK), RK += "+learned", cK = !0), RK += (0, sK.C)(null !== (aK = KK.x32) && void 0 !== aK ? aK : null) + (0, UK.h)(null !== (AK = KK.lowRam) && void 0 !== AK ? AK : null) + (0,  … [truncated]
+       xw && (Yw = iw(Yw, bw), tw += "+killed", Mw = !0), null !== dw && Tw(dw, bw) < Yw && (Yw = Tw(dw, bw), tw += "+learned", Mw = !0), tw += (0, mw.B)(null !== (Kw = ww.x32) && void 0 !== Kw ? Kw : null) + (0, Hw.h)(null !== (ow = ww.lowRam) && void 0 !== ow ? ow : null) + (0,  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L132)

```diff
-           return Math.min(jK.e, Math.max(jK.j, iK))
+           return Math.min(Dw.c, Math.max(Dw.k, xw))
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L134-L135` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L134-L135) · [Before (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L134-L135)

```diff
-         qK = cK && PK < jK.e ? Math.min(PK, jK.f) : PK,
-         IK = (0, jK.q)(qK);
+         Nw = Mw && nw < Dw.c ? Math.min(nw, Dw.g) : nw,
+         yw = (0, Dw.t)(Nw);
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L140-L141) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L140-L141)

```diff
-         maxHorizDistance: null !== (rK = null === IK || void 0 === IK ? void 0 : IK.horizontal) && void 0 !== rK ? rK : pK.k.maxChunkHorizAddDistance,
-         maxVertDistance: null !== (QK = null === IK || void 0 === IK ? void 0 : IK.vertical) && void 0 !== QK ? QK : pK.k.maxChunkVertAddDistance,
+         maxHorizDistance: null !== (Ww = null === yw || void 0 === yw ? void 0 : yw.horizontal) && void 0 !== Ww ? Ww : sw.f.maxChunkHorizAddDistance,
+         maxVertDistance: null !== (Sw = null === yw || void 0 === yw ? void 0 : yw.vertical) && void 0 !== Sw ? Sw : sw.f.maxChunkVertAddDistance,
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L154-L155) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L154-L155)

```diff
-         ...(0, XK.j)(),
-         oldIosLowMem: (0, vK.j)()
+         ...(0, vw.h)(),
+         oldIosLowMem: (0, bw.h)()
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L158-L169` → after: `L158-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L158-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L158-L169) · [Before (L158-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L158-L169)

```diff
-         x32: null !== (KK = (0, sK.y)()) && void 0 !== KK ? KK : void 0,
-         lowRam: null !== (wK = (0, UK.g)()) && void 0 !== wK ? wK : void 0,
-         jsFloor: null !== (iK = (0, VK.b)()) && void 0 !== iK ? iK : void 0
-       }
-     }
- 
-     function eK() {
-       return JK(fK(), (0, rK.g)(), (0, QK.V)("wasm").length > 0, yK())
-     }
- 
-     function oK() {
-       return dK ??= (0, RK.f)(JK(fK(), null, !1, yK()).chunkCap), dK
+         x32: null !== (ww = (0, mw.y)()) && void 0 !== ww ? ww : void 0,
+         lowRam: null !== (dw = (0, Hw.g)()) && void 0 !== dw ? dw : void 0,
+         jsFloor: null !== (xw = (0, Ow.b)()) && void 0 !== xw ? xw : void 0
+       }
+     }
+ 
+     function uw() {
+       return aw(qw(), (0, Ww.f)(), (0, Sw.eb)("wasm").length > 0, Rw())
+     }
+ 
+     function rw() {
+       return hw ??= (0, tw.h)(aw(qw(), null, !1, Rw()).chunkCap), hw
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L181)

```diff
-         KK = JSON.parse(null !== (wK = (0, WK.m)((0, WK.w)(), FK)) && void 0 !== wK ? wK : "null")
+         ww = JSON.parse(null !== (dw = (0, Cw.q)((0, Cw.A)(), lw)) && void 0 !== dw ? dw : "null")
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L191) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L191)

```diff
-         halvedAt: "number" === typeof iK && Number.isFinite(iK) ? iK : null,
+         halvedAt: "number" === typeof xw && Number.isFinite(xw) ? xw : null,
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L201) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L201)

```diff
-       const wK = (0, WK.w)(),
+       const dw = (0, Cw.A)(),
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L208)

```diff
-       return (0, WK.m)(wK, FK) === iK
+       return (0, Cw.q)(dw, lw) === xw
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L230) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L230)

```diff
-       return (null !== (KK = OK) && void 0 !== KK ? KK : eK()).basis
+       return (null !== (ww = jw) && void 0 !== ww ? ww : uw()).basis
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L237) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L237)

```diff
-   42274: (KK, wK, iK) => {
+   42362: (ww, dw, xw) => {
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L241-L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L242) · [Before (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L241-L242)

```diff
-       i: () => WK,
-       j: () => QK
+       k: () => Sw
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L244)

```diff
-     var pK = iK(42027);
+     var sw = xw(42094);
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L246) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L246)

```diff
-       AK = 92 * pK.d,
+       ow = 92 * sw.b,
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L253-L257` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L253-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L253-L257) · [Before (L253-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L253-L257)

```diff
-       return null !== (KK = null === (wK = performance.memory) || void 0 === wK ? void 0 : wK.oq) && void 0 !== KK ? KK : null
-     }
- 
-     function WK(KK) {
-       return "floor" === KK ? VK : XK
+       return null !== (ww = null === (dw = performance.memory) || void 0 === dw ? void 0 : dw.YV) && void 0 !== ww ? ww : null
+     }
+ 
+     function Cw(ww) {
+       return "floor" === ww ? Ow : vw
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L267) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L267)

```diff
-           XK = Math.max(null !== (wK = this.reads.jsHeapBytes()) && void 0 !== wK ? wK : 0, this.reads.jsHeapFloorBytes),
+           vw = Math.max(null !== (dw = this.reads.jsHeapBytes()) && void 0 !== dw ? dw : 0, this.reads.jsHeapFloorBytes),
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L293)

```diff
-         return null === KK ? null : `estimate ${(0,pK.h)(KK.totalBytes)} MiB of budget ${null===wK?"none":(0,pK.h)(wK)}: wasm ${(0,pK.h)(KK.wasmBytes)} js ${(0,pK.h)(KK.jsHeapBytes)} gpu ${(0,pK.h)(KK.gpuBytes)} chunks ${KK.storedChunks}`
+         return null === ww ? null : `estimate ${(0,sw.g)(ww.totalBytes)} MiB of budget ${null===dw?"none":(0,sw.g)(dw)}: wasm ${(0,sw.g)(ww.wasmBytes)} js ${(0,sw.g)(ww.jsHeapBytes)} gpu ${(0,sw.g)(ww.gpuBytes)} chunks ${ww.storedChunks}`
```

#### 33. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L302-L304` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L302-L304) · [Before (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L302-L304)

```diff
-             footprintMiB: Number((0, pK.h)(KK.totalBytes)),
-             footprintJsMiB: Number((0, pK.h)(KK.jsHeapBytes)),
-             gpuMiB: Number((0, pK.h)(KK.gpuBytes)),
+             footprintMiB: Number((0, sw.g)(ww.totalBytes)),
+             footprintJsMiB: Number((0, sw.g)(ww.jsHeapBytes)),
+             gpuMiB: Number((0, sw.g)(ww.gpuBytes)),
```

#### 34. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/305.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/305.js#L307)

```diff
-           footprintBudgetMiB: null === wK ? -1 : Number((0, pK.h)(wK))
+           footprintBudgetMiB: null === dw ? -1 : Number((0, sw.g)(dw))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   42027: (KK, wK, iK) => {
+   42094: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L6)

```diff
-       d: () => pK,
+       b: () => sw,
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L8)

```diff
-       h: () => AK
+       g: () => ow
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L17)

```diff
-   42339: (KK, wK, iK) => {
+   42417: (ww, dw, xw) => {
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L19-L24` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L19-L24) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L19-L24)

```diff
-       c: () => pK,
-       d: () => WK,
-       h: () => XK,
-       l: () => aK,
-       p: () => VK,
-       q: () => QK
+       e: () => sw,
+       f: () => Cw,
+       i: () => vw,
+       m: () => Kw,
+       q: () => Ow,
+       r: () => Sw
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L39)

```diff
-       return KK instanceof WebAssembly.RuntimeError || KK instanceof pK || aK(KK) && AK.test(null !== (wK = KK.stack) && void 0 !== wK ? wK : "")
+       return ww instanceof WebAssembly.RuntimeError || ww instanceof sw || Kw(ww) && ow.test(null !== (dw = ww.stack) && void 0 !== dw ? dw : "")
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L48)

```diff
-       if (wK % aK !== 0 || wK + iK > KK.byteLength) throw new pK(`${AK}: ${iK} bytes at ${wK}, ${aK}-aligned, outside ${KK.byteLength} bytes of memory`)
+       if (dw % Kw !== 0 || dw + xw > ww.byteLength) throw new sw(`${ow}: ${xw} bytes at ${dw}, ${Kw}-aligned, outside ${ww.byteLength} bytes of memory`)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L59)

```diff
-   42387: (KK, wK, iK) => {
+   42468: (ww, dw, xw) => {
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L63` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L61-L64) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L61-L63)

```diff
-       d: () => pK,
-       g: () => cK,
-       j: () => tK,
+       B: () => Dw,
+       c: () => sw,
+       f: () => Mw,
+       i: () => Yw,
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L66-L69` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L67-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L67-L69) · [Before (L66-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L66-L69)

```diff
-       q: () => sK,
-       r: () => WK,
-       t: () => UK,
-       u: () => jK
+       s: () => mw,
+       w: () => Cw,
+       x: () => Hw
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L73)

```diff
-         super(`the join's code did not load: ${KK instanceof Error?KK.message:String(KK)}`, {
+         super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/306.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/306.js#L101)

```diff
-       return aK ??= Promise.all([iK.e(102), iK.e(139), iK.e(227), iK.e(106), iK.e(265), iK.e(308), iK.e(166), iK.e(291), iK.e(136), iK.e(347), iK.e(348), iK.e(312), iK.e(111), iK.e(113), iK.e(290), iK.e(170), iK.e(269), iK.e(60), iK.e(127), iK.e(349), iK.e(335), iK.e(322), iK.e(3 … [truncated]
+       return Kw ??= Promise.all([xw.e(102), xw.e(139), xw.e(227), xw.e(106), xw.e(265), xw.e(308), xw.e(166), xw.e(291), xw.e(136), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(113), xw.e(290), xw.e(170), xw.e(269), xw.e(60), xw.e(127), xw.e(349), xw.e(335), xw.e(322), xw.e(3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L9` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L4-L9) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L4-L9)

```diff
-   44862: (KK, wK, iK) => {
-     iK.d(wK, {
-       c: () => AK,
-       e: () => XK
-     });
-     var pK = iK(2751);
+   44894: (ww, dw, xw) => {
+     xw.d(dw, {
+       e: () => ow,
+       h: () => vw
+     });
+     var sw = xw(2838);
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L17-L24` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L17-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L17-L24) · [Before (L17-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L17-L24)

```diff
-       aK && (aK = !1, (0, pK.b)())
-     }
-   },
-   42693: (KK, wK, iK) => {
-     iK.d(wK, {
-       b: () => AK,
-       c: () => XK,
-       g: () => VK
+       Kw && (Kw = !1, (0, sw.d)())
+     }
+   },
+   42768: (ww, dw, xw) => {
+     xw.d(dw, {
+       e: () => ow,
+       h: () => vw,
+       k: () => Ow
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L44-L45` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L44-L46) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L44-L45)

```diff
-   44858: (KK, wK, iK) => {
-     iK.d(wK, {
+   44885: (ww, dw, xw) => {
+     xw.d(dw, {
+       b: () => vw,
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L47-L51` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L48-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L48-L51) · [Before (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L47-L51)

```diff
-       i: () => AK,
-       j: () => VK
-     });
-     var pK = iK(44404),
-       aK = iK(42387);
+       h: () => Ow
+     });
+     var sw = xw(44435),
+       Kw = xw(42468);
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L68-L69) · [Before (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L68-L69)

```diff
-       if (KK.queries.drawCensus() < pK.yb.BYTES) return null;
-       const wK = KK.memoryData(KK.scratch(), pK.yb.BYTES, 4, "the draw census");
+       if (ww.queries.drawCensus() < sw.Cb.BYTES) return null;
+       const dw = ww.memoryData(ww.scratch(), sw.Cb.BYTES, 4, "the draw census");
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L71-L96` → after: `L71-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L71-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L71-L96) · [Before (L71-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L71-L96)

```diff
-         terrainOpaque: pK.yb.terrainOpaque(wK, 0),
-         terrainTransparent: pK.yb.terrainTransparent(wK, 0),
-         terrainPack: pK.yb.terrainPack(wK, 0),
-         earthSky: pK.yb.earthSky(wK, 0),
-         skyMeshes: pK.yb.skyMeshes(wK, 0),
-         regular: pK.yb.regular(wK, 0),
-         thin: pK.yb.thin(wK, 0),
-         line: pK.yb.line(wK, 0),
-         text: pK.yb.text(wK, 0),
-         particles: pK.yb.particles(wK, 0),
-         terrainParts: pK.yb.terrainParts(wK, 0),
-         terrainCompiling: pK.yb.terrainCompiling(wK, 0),
-         ringCopiesMax: pK.yb.ringCopiesMax(wK, 0),
-         ringBusyWrites: pK.yb.ringBusyWrites(wK, 0),
-         glCalls: pK.yb.glCalls(wK, 0),
-         glDraws: pK.yb.glDraws(wK, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: sw.Cb.terrainOpaque(dw, 0),
+         terrainTransparent: sw.Cb.terrainTransparent(dw, 0),
+         terrainPack: sw.Cb.terrainPack(dw, 0),
+         earthSky: sw.Cb.earthSky(dw, 0),
+         skyMeshes: sw.Cb.skyMeshes(dw, 0),
+         regular: sw.Cb.regular(dw, 0),
+         thin: sw.Cb.thin(dw, 0),
+         line: sw.Cb.line(dw, 0),
+         text: sw.Cb.text(dw, 0),
+         particles: sw.Cb.particles(dw, 0),
+         terrainParts: sw.Cb.terrainParts(dw, 0),
+         terrainCompiling: sw.Cb.terrainCompiling(dw, 0),
+         ringCopiesMax: sw.Cb.ringCopiesMax(dw, 0),
+         ringBusyWrites: sw.Cb.ringBusyWrites(dw, 0),
+         glCalls: sw.Cb.glCalls(dw, 0),
+         glDraws: sw.Cb.glDraws(dw, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L116)

```diff
-       const KK = (0, aK.j)();
+       const ww = (0, Kw.i)();
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L134)

```diff
-           value: `${XK(wK)}`
+           value: `${vw(dw)}`
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L137) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L137)

```diff
-           value: `${iK} opaque / ${pK} transparent (${aK} shader pack)`
+           value: `${xw} opaque / ${sw} transparent (${Kw} shader pack)`
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L140) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L140)

```diff
-           value: `${QK} / ${WK}`
+           value: `${Sw} / ${Cw}`
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L143)

```diff
-           value: `${vK} / ${UK}`
+           value: `${bw} / ${Hw}`
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L146)

```diff
-           value: `${VK+rK} / ${sK}`
+           value: `${Ow+Ww} / ${mw}`
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L151)

```diff
-   44829: (KK, wK, iK) => {
+   44855: (ww, dw, xw) => {
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L155-L164` → after: `L155-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L155-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L155-L164) · [Before (L155-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L155-L164)

```diff
-       g: () => sK
-     });
-     var pK = iK(2760),
-       aK = iK(13733),
-       AK = iK(1612),
-       XK = iK(44434),
-       VK = iK(44835),
-       rK = iK(44436),
-       QK = iK(44453);
-     const WK = new AK.b;
+       i: () => mw
+     });
+     var sw = xw(2844),
+       Kw = xw(13484),
+       ow = xw(1691),
+       vw = xw(44466),
+       Ow = xw(44862),
+       Ww = xw(44471),
+       Sw = xw(44487);
+     const Cw = new ow.e;
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L168)

```diff
-       UK || (UK = !0, (0, QK.g)(XK.m, (KK => {
+       Hw || (Hw = !0, (0, Sw.l)(vw.i, (ww => {
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L170-L171` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L170-L171) · [Before (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L170-L171)

```diff
-         const pK = (0, rK.g)(XK.m, KK);
-         if (!(0, rK.e)(pK)) return;
+         const sw = (0, Ww.d)(vw.i, ww);
+         if (!(0, Ww.b)(sw)) return;
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L173-L177` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L173-L177) · [Before (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L173-L177)

```diff
-         (0, aK.d)(AK.Wi, VK.d) && sK(AK.Ui, {
-           icon: AK.ji,
-           level: AK.Ri,
-           displayName: null !== (wK = AK.si) && void 0 !== wK ? wK : null,
-           durationMs: null !== (iK = AK.ti) && void 0 !== iK ? iK : null
+         (0, Kw.e)(ow.Mx, Ow.b) && mw(ow.nx, {
+           icon: ow.Ix,
+           level: ow.Px,
+           displayName: null !== (dw = ow.Vx) && void 0 !== dw ? dw : null,
+           durationMs: null !== (xw = ow.Nx) && void 0 !== xw ? xw : null
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L179-L181` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L179-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L179-L181) · [Before (L179-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L179-L181)

```diff
-       })), (0, QK.g)(XK.T, (KK => {
-         const wK = (0, rK.g)(XK.T, KK);
-         if (!(0, rK.e)(wK)) return;
+       })), (0, Sw.l)(vw.M, (ww => {
+         const dw = (0, Ww.d)(vw.M, ww);
+         if (!(0, Ww.b)(dw)) return;
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L183-L187` → after: `L183-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L183-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L183-L187) · [Before (L183-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L183-L187)

```diff
-         (0, aK.d)(iK.Wi, VK.d) && pK.c.remove(iK.Ui)
-       })), (0, QK.c)((() => {
-         pK.c.clear()
-       })), (0, aK.j)((() => {
-         pK.c.clear()
+         (0, Kw.e)(xw.Mx, Ow.b) && sw.e.remove(xw.nx)
+       })), (0, Sw.h)((() => {
+         sw.e.clear()
+       })), (0, Kw.p)((() => {
+         sw.e.clear()
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L192) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L192)

```diff
-       pK.c.update(KK, wK), WK.forEach((wK => {
+       sw.e.update(ww, dw), Cw.forEach((dw => {
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L202) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L202)

```diff
-   44837: (KK, wK, iK) => {
+   44864: (ww, dw, xw) => {
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L206-L211` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L206-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L206-L211) · [Before (L206-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L206-L211)

```diff
-     var pK = iK(8645),
-       aK = iK(8638),
-       AK = iK(44443),
-       XK = iK(44453);
-     const VK = new Set(pK.ob),
-       rK = pK.ob.map((KK => (new TextEncoder).encode(KK))),
+     var sw = xw(8527),
+       Kw = xw(8524),
+       ow = xw(44478),
+       vw = xw(44487);
+     const Ow = new Set(sw.nb),
+       Ww = sw.nb.map((ww => (new TextEncoder).encode(ww))),
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L217-L218` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/307.js#L217-L218) · [Before (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/307.js#L217-L218)

```diff
-     }(0, XK.g)(pK.Qc.NewOtherEntitySettings, (KK => {
-       KK.payloadKind === aK.Gc.Msgpack && rK.some((wK => function(KK, wK) {
+     }(0, vw.l)(sw.Wc.NewOtherEntitySettings, (ww => {
+       ww.payloadKind === Kw.Cc.Msgpack && Ww.some((dw => function(ww, dw) {
```
