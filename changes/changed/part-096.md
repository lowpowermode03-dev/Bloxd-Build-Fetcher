# Changed — Bundle Modifications Report (Part 096 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `96 / 182` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 095](part-095.md) · [Part 097 →](part-097.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 73. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17817-L17819` → after: `L1537-L1549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1537-L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1537-L1549) · [Before (L17817-L17819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17817-L17819)

```diff
-   function Zh(hh, bh) {
-     return ("" === bh ? hh : hh.split(bh).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
-   }
+     function em(mm) {
+       const xm = ym(mm);
+       return null === xm ? {
+         ...Km(mm.kind),
+         sku: mm.sku
+       } : {
+         sku: mm.sku,
+         name: xm.name,
+         description: xm.description,
+         icon: xm.icon,
+         price: String(xm.price)
+       }
+     }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17821-L17839` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1551-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1551-L1552) · [Before (L17821-L17839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17821-L17839)

```diff
-   function Rh(hh, bh) {
-     const Bh = "custom" === bh ? "That server" : kh.u[bh].shortName;
-     switch (hh) {
-       case "badKey":
-         return `${Bh} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-       case "busy":
-         return "Too many requests right now. Wait a minute and try again.";
-       case "noModel":
-         return `${Bh} can't find that model. Check its name.`;
-       case "unreachable":
-         return "anthropic" === bh ? "Claude didn't accept your key: check it, or make a new one." : "custom" === bh ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
-       case "noCredit":
-         return "custom" === bh ? "That server stopped your key for now: it has used all it can." : `${Bh} stopped your key for now: it has used all it can. Check it on ${Bh}'s website.`;
-       case "blocked":
-         return `${Bh} doesn't work from where you are.`;
-       case "timeout":
- ... (3 more removed lines; see GitHub link above)
+     function Fm(mm) {
+       return mm.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, am.z).replace(/_+$/, "")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17846-L17848` → after: `L1555-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1555-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1555-L1558) · [Before (L17846-L17848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17846-L17848)

```diff
-   function Th(hh) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${hh?` Your ${hh.name} call${hh.path?` for ${hh.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
-   }
+     function bm(mm) {
+       const xm = mm.replace(/\s/g, "");
+       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(xm) ? Number(xm.replace(/[,.']/g, "")) : NaN
+     }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17850-L17863` → after: `L1560-L1566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1560-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1560-L1566) · [Before (L17850-L17863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17850-L17863)

```diff
-   function Hh(hh) {
-     var bh;
-     const Bh = hh.at(-1);
-     if (!Bh || null !== (0, Oh.i)(Bh.name, Bh.args) || function(hh) {
-         try {
-           return JSON.parse(hh), !0
-         } catch {
-           return !1
-         }
-       }(Bh.args)) return;
-     const xh = null === (bh = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(Bh.args)) || void 0 === bh ? void 0 : bh[1];
-     return {
-       name: Bh.name || "write_file",
-       path: xh
+     function Vm(mm) {
+       return {
+         name: mm.name.trim(),
+         description: mm.description.trim(),
+         icon: mm.icon,
+         price: bm(mm.price)
+       }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17865-L17902` → after: `L1568-L1578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1568-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1568-L1578) · [Before (L17865-L17902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17865-L17902)

```diff
-   }
-   const th = 1e4,
-     fh = 3e5,
-     Xh = 16e3;
-   async function Kh(hh, bh, Bh, xh) {
-     if ("custom" !== hh && !(0, kh.k)(bh)) throw new Error(`AI key request to an unknown host for ${hh}`);
-     const Vh = await fetch(bh, {
-       ...Bh,
-       credentials: "omit",
-       referrerPolicy: "no-referrer",
-       signal: xh
-     });
-     if (!Vh.ok) {
-       const bh = await Vh.text().catch((() => ""));
-       throw console.warn(`AI key request: ${hh} answered ${Vh.status}`), new vh(function(hh, bh, Bh) {
-         const xh = !("gemini" === hh && 429 === bh) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(Bh);
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Dm(mm, xm, Qm) {
+       const Om = {};
+       null !== Qm && ((0, am.C)(xm.sku) ? Qm.some((mm => mm.sku === xm.sku)) && (Om.sku = "creatorMonetise:skuTaken") : Om.sku = "" === xm.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       const nm = xm.name.trim();
+       "" === nm ? Om.name = "creatorMonetise:nameMissing" : nm.length > am.u && (Om.name = "creatorMonetise:nameTooLong"), xm.description.trim().length > am.l && (Om.description = "creatorMonetise:descriptionTooLong");
+       const {
+         min: gm,
+         max: Ym
+       } = am.y[mm], cm = bm(xm.price);
+       return cm >= gm && cm <= Ym || (Om.price = `creatorMonetise:priceRange_${mm}`), (0, Xm.k)(xm.icon) || (Om.icon = "creatorMonetise:iconMissing"), Om
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17904-L17914` → after: `L1580-L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1580-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1580-L1583) · [Before (L17904-L17914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17904-L17914)

```diff
-     return Vh
-   }
-   async function mh(hh, bh, Bh) {
-     const Vh = (0, xh.k)(hh, bh);
-     try {
-       return await Bh(Vh.signal)
-     } catch (kh) {
-       if (kh instanceof vh || null !== bh && void 0 !== bh && bh.aborted) throw kh;
-       throw Vh.signal.aborted || console.warn("AI key request couldn't be read", kh), new vh(Vh.signal.aborted ? "timeout" : "unreachable")
-     } finally {
-       Vh.clear()
+ 
+     function um(mm, xm) {
+       const Qm = ym(mm);
+       return null !== Qm && 0 === (0, nm.g)(Qm, xm).length
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17918-L17934` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1586-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1586-L1588) · [Before (L17918-L17934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17918-L17934)

```diff
-   function wh(hh) {
-     let bh = hh.length;
-     const Bh = hh.lastIndexOf("<tool_call"); - 1 === Bh || hh.includes("</tool_call>", Bh) || (bh = Bh);
-     const xh = [...hh.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((bh => null === function(hh, bh) {
-       let Bh = 0,
-         xh = !1;
-       for (let Vh = bh; Vh < hh.length; Vh++) {
-         const bh = hh[Vh];
-         if (xh) "\\" === bh ? Vh++ : '"' === bh && (xh = !1);
-         else if ('"' === bh) xh = !0;
-         else if ("{" === bh) Bh++;
-         else if ("}" === bh && (Bh--, 0 === Bh)) return Vh + 1
-       }
-       return null
-     }(hh, bh.index)));
-     return xh && xh.index < bh && (bh = xh.index), hh.slice(0, bh).replace(/```[\w-]*\s*$/, "").trim()
- ... (1 more removed lines; see GitHub link above)
+     function Pm(mm, xm) {
+       return null !== mm && um(mm, Vm(xm))
+     }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17936-L17964` → after: `L1590-L1601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1590-L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1590-L1601) · [Before (L17936-L17964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17936-L17964)

```diff
-   function lh(hh, bh) {
-     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: kh,
-       reasoning: Oh,
-       dbh: Zh,
-       isCutShort: Rh,
-       nativeCalls: Th = []
-     } = bh, th = kh.replace(/<think>[\s\S]*?<\/think>/g, ""), fh = "" === xh ? th.trim() : function(hh, bh) {
-       var Bh, xh;
-       const Vh = bh.trimStart(),
-         kh = hh.trimStart();
-       if (kh.length >= nh && Vh.startsWith(kh.slice(0, Wh))) return Vh;
-       const Oh = null !== (Bh = null === (xh = hh.match(/```/g)) || void 0 === xh ? void 0 : xh.length) && void 0 !== Bh ? Bh : 0,
-         vh = wh(hh) !== hh.trim() || Oh % 2 === 1 ? oh : nh;
- ... (13 more removed lines; see GitHub link above)
+     function tm(mm) {
+       switch (mm.outcome) {
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${mm.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", mm), "creatorMonetise:saveFailed"
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17968-L18087` → after: `L1604-L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1604-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1604-L1621) · [Before (L17968-L18087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17968-L18087)

```diff
-   function Ch(hh) {
-     const bh = hh.findIndex((hh => "user" === hh.role));
-     return -1 === bh ? [] : hh.slice(bh)
-   }
- }, 55573: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     b: () => nh,
-     d: () => Zh,
-     h: () => Rh,
-     j: () => xh
-   });
-   const xh = {
-       fast: "Fast",
-       smart: "Smart",
-       smartest: "Smartest"
-     },
- ... (104 more removed lines; see GitHub link above)
+     function Jm(mm, xm) {
+       if ("invalid" === mm.outcome) switch (mm.problem) {
+         case "name":
+         case "description":
+         case "price":
+         case "icon":
+         case "sku":
+           return {
+             field: mm.problem, key: `creatorMonetise:invalid_${mm.problem}`
+           };
+         case "membershipPrice":
+           return {
+             field: "price", key: "creatorMonetise:membershipPriceLocked"
+           };
+         case "kindChange":
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18089-L18090` → after: `L1623-L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1623-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1623-L1637) · [Before (L18089-L18090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18089-L18090)

```diff
-     },
-     kh = 20;
+       return "conflict" === mm.outcome && xm ? {
+         field: "sku",
+         key: "creatorMonetise:skuTaken"
+       } : {
+         field: null,
+         key: tm(mm)
+       }
+     }
+   },
+   10383: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       f: () => Xm
+     });
+     var am = Qm(10392);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18092-L18094` → after: `L1639-L1641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1639-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1639-L1641) · [Before (L18092-L18094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18092-L18094)

```diff
-   function Oh(hh) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(hh) ? "mcp" : "simple"
-   }
+     function Xm(mm, xm) {
+       return mm.some((mm => mm.sku === xm.sku)) ? mm.map((mm => mm.sku === xm.sku ? xm : mm)) : [...mm, xm]
+     }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18096-L18098` → after: `L1643-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1643-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1643-L1658) · [Before (L18096-L18098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18096-L18098)

```diff
-   function vh(hh, bh) {
-     return "custom" !== hh && /claude-|gpt-|gemini-/.test(bh)
-   }
+     function Om(mm) {
+       return mm.reduce(((mm, xm) => mm + xm.products.filter(am.h).length), 0)
+     }
+   },
+   10408: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km,
+       e: () => Vm,
+       h: () => gm,
+       j: () => Ym,
+       m: () => um
+     });
+     var am = Qm(10417),
+       Xm = Qm(10422),
+       Om = Qm(10237);
+     const nm = 120;
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18100-L18107` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1660-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1660-L1661) · [Before (L18100-L18107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18100-L18107)

```diff
-   function Zh(hh, bh, Bh) {
-     var xh;
-     const Vh = Bh.find((hh => hh.id === bh));
-     return {
-       id: bh,
-       name: null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : bh,
-       callFormat: Oh(bh),
-       nativeTools: vh(hh, bh)
+     function gm(mm) {
+       return mm.replace(/-/g, " ")
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18111-L18125` → after: `L1664-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1664-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1664-L1666) · [Before (L18111-L18125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18111-L18125)

```diff
-   function Rh(hh, bh) {
-     return "custom" !== hh ? function(hh, bh) {
-       if ("custom" === hh) return [];
-       const Bh = new Set(bh.map((hh => hh.id))),
-         xh = Vh[hh];
-       return Object.keys(xh).flatMap((Vh => {
-         const kh = xh[Vh].find((hh => Bh.has(hh.id)));
-         return kh ? [{
-           ...Zh(hh, kh.id, bh),
-           name: kh.name,
-           tier: Vh
-         }] : []
-       }))
-     }(hh, bh) : bh.slice(0, kh).map((Bh => Zh(hh, Bh.id, bh)))
-   }
+     function Ym(mm) {
+       return gm(mm.toLowerCase()).replace(/\s+/g, " ").trim()
+     }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18127-L18176` → after: `L1668-L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1668-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1668-L1676) · [Before (L18127-L18176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18127-L18176)

```diff
-   function nh(hh) {
-     var bh;
-     return null !== (bh = hh.find((hh => "smart" === hh.tier))) && void 0 !== bh ? bh : hh[0]
-   }
- }, 55571: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     d: () => vh,
-     h: () => Zh,
-     k: () => Oh,
-     l: () => oh,
-     n: () => Rh,
-     r: () => nh,
-     s: () => Vh,
-     u: () => xh
-   });
-   const xh = {
- ... (34 more removed lines; see GitHub link above)
+     function cm(mm, xm) {
+       const Qm = [
+         [],
+         [],
+         []
+       ];
+       for (const am of mm) {
+         const mm = gm(am.toLowerCase()),
+           Xm = mm.indexOf(xm); - 1 !== Xm && Qm[mm === xm ? 0 : 0 === Xm || " " === mm[Xm - 1] ? 1 : 2].push(am)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18178-L18188` → after: `L1678-L1679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1678-L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1678-L1679) · [Before (L18178-L18188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18178-L18188)

```diff
-     },
-     Vh = ["openrouter", "anthropic", "openai", "gemini", "custom"],
-     kh = new Set(Object.values(xh).flatMap((hh => "" === hh.baseUrl ? [] : [new URL(hh.baseUrl).host])));
- 
-   function Oh(hh) {
-     return kh.has(new URL(hh).host)
-   }
- 
-   function vh(hh) {
-     return hh.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
-   }
+       return Qm
+     }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18190-L18192` → after: `L1681-L1701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1681-L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1681-L1701) · [Before (L18190-L18192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18190-L18192)

```diff
-   function Zh(hh) {
-     return hh.startsWith("sk-or-") ? "openrouter" : hh.startsWith("sk-ant-") ? "anthropic" : hh.startsWith("AIza") ? "gemini" : hh.startsWith("sk-") ? "openai" : null
-   }
+     function Km(mm, xm) {
+       if ("" === xm) {
+         const xm = "items" === mm ? (0, am.b)() : Xm.f;
+         return {
+           shown: "items" === mm ? xm.slice(0, nm) : xm,
+           total: xm.length
+         }
+       }
+       const Qm = cm((0, am.b)(), xm),
+         Om = cm(Xm.f, xm),
+         gm = [];
+       let Ym = nm;
+       for (let am = 0; am < Qm.length; am++) {
+         const mm = Qm[am].slice(0, Ym);
+         Ym -= mm.length, gm.push(...Om[am], ...mm)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18194-L18200` → after: `L1703-L1706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1703-L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1703-L1706) · [Before (L18194-L18200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18194-L18200)

```diff
-   function Rh(hh, bh) {
-     var Bh, xh;
-     if ("" === hh) return "no key needed";
-     if (hh.length <= 12) return "\u2022\u2022\u2022\u2022";
-     if ("custom" === bh) return `key \u2026${hh.slice(-4)}`;
-     return `${(null!==(Bh=null===(xh=/^[a-zA-Z]+-/.exec(hh))||void 0===xh?void 0:xh[0])&&void 0!==Bh?Bh:hh.slice(0,4)).slice(0,6)}\u2026${hh.slice(-4)}`
-   }
+     function ym(mm) {
+       return Ym(mm).split(" ").map((mm => mm.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+     }
+     const em = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18202-L18207` → after: `L1708-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1708-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1708-L1714) · [Before (L18202-L18207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18202-L18207)

```diff
-   function nh(hh) {
-     let bh;
-     try {
-       bh = new URL(hh.trim())
-     } catch {
-       return null
+     function Fm(mm) {
+       const xm = new Map;
+       for (const Qm of mm) {
+         const mm = ym(Qm).join(" ");
+         xm.has(mm) || xm.set(mm, Qm)
+       }
+       return xm
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18209-L18211` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1716) · [Before (L18209-L18211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18209-L18211)

```diff
-     const Bh = "localhost" === bh.hostname || "127.0.0.1" === bh.hostname;
-     return "https:" !== bh.protocol && ("http:" !== bh.protocol || !Bh) || bh.username || bh.password || bh.search ? null : `${bh.origin}${bh.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
+     let bm = null;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18213-L18229` → after: `L1718-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1718-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1718-L1723) · [Before (L18213-L18229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18213-L18229)

```diff
-   function oh(hh, bh) {
-     let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === hh && bh ? new URL(bh).host : Bh ? xh[hh].shortName : xh[hh].name
-   }
- }, 55553: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     b: () => Qh,
-     f: () => Hh,
-     h: () => th,
-     j: () => ih,
-     l: () => Ch,
-     m: () => lh
-   });
-   var xh = Bh(52),
-     Vh = Bh(55525),
-     kh = Bh(55562),
- ... (1 more removed lines; see GitHub link above)
+     function Vm() {
+       return bm ??= {
+         items: Fm((0, am.b)()),
+         symbols: Fm(Xm.f.filter((mm => em.has(mm))))
+       }, bm
+     }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18231-L18269` → after: `L1725-L1733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1725-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1725-L1733) · [Before (L18231-L18269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18231-L18269)

```diff
-   function vh(hh, bh) {
-     var Bh;
-     const xh = null !== (Bh = bh.tools) && void 0 !== Bh ? Bh : [];
-     if (0 === xh.length) return {};
-     switch (hh) {
-       case "openai":
-         return {
-           tools: (0, Vh.t)(xh)
-         };
-       case "anthropic":
-         return {
-           tools: xh.map((hh => ({
-             name: hh.name,
-             description: hh.description,
-             input_schema: hh.inputSchema
-           })))
- ... (23 more removed lines; see GitHub link above)
+     function Dm(mm, xm) {
+       for (let Qm = mm.length; Qm > 0; Qm--)
+         for (let am = mm.length - Qm; am >= 0; am--) {
+           const Xm = mm.slice(am, am + Qm),
+             nm = Xm[Qm - 1];
+           for (const mm of new Set([(0, Om.l)(nm), nm])) {
+             const Qm = xm.get([...Xm.slice(0, -1), mm].join(" "));
+             if (void 0 !== Qm) return Qm
+           }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18272-L18275` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1736-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1736-L1743) · [Before (L18272-L18275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18272-L18275)

```diff
-   }
-   class Zh {
-     constructor(hh, bh, Bh) {
-       this.provider = hh, this.baseUrl = bh, this.key = Bh
+ 
+     function um(mm) {
+       var xm, Qm;
+       const {
+         items: am,
+         symbols: Xm
+       } = Vm(), Om = ym(mm);
+       return null !== (xm = null !== (Qm = Dm(Om, am)) && void 0 !== Qm ? Qm : Dm(Om, Xm)) && void 0 !== xm ? xm : null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18277-L18289` → after: `L1745-L1763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1745-L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1745-L1763) · [Before (L18277-L18289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18277-L18289)

```diff
-     async check(hh) {
-       return (0, kh.z)(kh.o, hh, (async hh => {
-         var bh;
-         const Bh = await (0, kh.r)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, hh);
-         return {
-           models: (null !== (bh = (await Bh.json()).data) && void 0 !== bh ? bh : []).map((hh => ({
-             id: hh.id,
-             name: hh.name
-           })))
-         }
-       }))
+   },
+   10607: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Ym,
+       D: () => Fm,
+       e: () => cm,
+       g: () => Vm,
+       j: () => Xm,
+       n: () => ym,
+       p: () => Om,
+       t: () => Km,
+       w: () => gm,
+       x: () => nm
+     });
+     var am = Qm(10392);
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18291-L18333` → after: `L1765-L1767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1765-L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1765-L1767) · [Before (L18291-L18333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18291-L18333)

```diff
-     async ask(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, kh.z)(kh.n, Bh.signal, (async xh => {
-         var Oh;
-         const Zh = await (0, kh.r)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: hh,
-             messages: bh,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: kh.t,
-             stream: !0,
-             ...vh("openai", Bh)
-           })
-         }, xh);
-         let Rh = "",
- ... (27 more removed lines; see GitHub link above)
+ 
+     function Om(mm) {
+       return ("approved" === mm.status || "disabled" === mm.status) && null !== mm.rejectionReason
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18335-L18341` → after: `L1769-L1771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1769-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1769-L1771) · [Before (L18335-L18341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18335-L18341)

```diff
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
-         "Content-Type": "application/json"
-       }
+ 
+     function nm(mm) {
+       return null !== mm.rejectionReason
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18343-L18346` → after: `L1773-L1775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1773-L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1773-L1775) · [Before (L18343-L18346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18343-L18346)

```diff
-   }
-   class Rh {
-     constructor(hh) {
-       this.key = hh, this.chat = void 0, this.chat = new Zh("openrouter", Oh.u.openrouter.baseUrl, hh)
+ 
+     function gm(mm) {
+       return "disabled" === mm.status && !mm.disabledByDeveloper
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18348-L18353` → after: `L1777-L1779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1777-L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1777-L1779) · [Before (L18348-L18353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18348-L18353)

```diff
-     async check(hh) {
-       return await (0, kh.z)(kh.o, hh, (async hh => (0, kh.r)("openrouter", `${Oh.u.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, hh))), this.chat.check(hh)
+ 
+     function Ym(mm) {
+       return "disabled" === mm.status && mm.disabledByDeveloper
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18355-L18356` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1781-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1781-L1783) · [Before (L18355-L18356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18355-L18356)

```diff
-     ask(hh, bh, Bh) {
-       return this.chat.ask(hh, bh, Bh)
+ 
+     function cm(mm, xm) {
+       return xm ? Ym(mm) : gm(mm)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18358-L18361` → after: `L1785-L1787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1785-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1785-L1787) · [Before (L18358-L18361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18358-L18361)

```diff
-   }
-   class nh {
-     constructor(hh) {
-       this.key = hh, this.baseUrl = Oh.u.anthropic.baseUrl
+ 
+     function Km(mm, xm) {
+       return "approved" === mm.status || cm(mm, xm) || xm && gm(mm)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18363-L18374` → after: `L1789-L1806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1789-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1789-L1806) · [Before (L18363-L18374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18363-L18374)

```diff
-     async check(hh) {
-       return (0, kh.z)(kh.o, hh, (async hh => {
-         var bh;
-         const Bh = await (0, kh.r)("anthropic", `${this.baseUrl}/models?limit=1000`, {
-           headers: this.headers()
-         }, hh);
-         return {
-           models: (null !== (bh = (await Bh.json()).data) && void 0 !== bh ? bh : []).map((hh => ({
-             id: hh.id,
-             name: hh.display_name
-           })))
-         }
+ 
+     function ym(mm) {
+       return (0, am.h)(mm) || Km(mm, !0)
+     }
+     const em = {
+       rejected: 0,
+       pendingReview: 1,
+       approved: 2,
+       disabled: 3
+     };
+ 
+     function Fm(mm) {
+       return [...mm].sort(((mm, xm) => {
+         const Qm = nm(mm) ? 0 : 1,
+           Xm = nm(xm) ? 0 : 1,
+           Om = (0, am.h)(mm) ? 0 : 1,
+ ... (2 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18377-L18436` → after: `L1809-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1809-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1809-L1817) · [Before (L18377-L18436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18377-L18436)

```diff
-     async ask(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const xh = bh.filter((hh => "system" === hh.role)).map((hh => hh.content)).join("\n\n"),
-         Oh = (0, kh.l)(bh).map((hh => ({
-           role: hh.role,
-           content: hh.content
-         })));
-       return (0, kh.z)(kh.n, Bh.signal, (async bh => {
-         var Zh;
-         const Rh = await (0, kh.r)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: hh,
-             max_tokens: kh.t,
-             system: xh,
- ... (44 more removed lines; see GitHub link above)
+     const bm = Object.keys({
+       name: !0,
+       description: !0,
+       icon: !0,
+       price: !0
+     });
+ 
+     function Vm(mm, xm) {
+       return bm.filter((Qm => mm[Qm] !== xm[Qm]))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18438-L18444` → after: `L1819-L1845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1819-L1845) · [Before (L18438-L18444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18438-L18444)

```diff
-     headers() {
-       return {
-         "x-api-key": this.key,
-         "anthropic-version": "2023-06-01",
-         "anthropic-dangerous-direct-browser-access": "true",
-         "Content-Type": "application/json"
-       }
+   },
+   10378: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => Dm,
+       D: () => ym,
+       E: () => cm,
+       G: () => Ym,
+       H: () => km,
+       J: () => om,
+       K: () => Am,
+       L: () => bm,
+       d: () => Km,
+       g: () => Zm,
+       j: () => Pm,
+       k: () => Jm,
+       n: () => tm,
+ ... (11 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18446-L18449` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1847-L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1847-L1848) · [Before (L18446-L18449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18446-L18449)

```diff
-   }
-   class oh {
-     constructor(hh) {
-       this.key = hh, this.baseUrl = Oh.u.gemini.baseUrl
+     async function cm(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/set-enabled", mm, xm)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18451-L18466` → after: `L1850-L1851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1850-L1851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1850-L1851) · [Before (L18451-L18466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18451-L18466)

```diff
-     async check(hh) {
-       return (0, kh.z)(kh.o, hh, (async hh => {
-         var bh;
-         const Bh = await (0, kh.r)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, hh);
-         return {
-           models: (null !== (bh = (await Bh.json()).models) && void 0 !== bh ? bh : []).filter((hh => {
-             var bh, Bh;
-             return null === (bh = null === (Bh = hh.supportedGenerationMethods) || void 0 === Bh ? void 0 : Bh.includes("generateContent")) || void 0 === bh || bh
-           })).map((hh => ({
-             id: hh.name.replace(/^models\//, ""),
-             name: hh.displayName
-           })))
-         }
-       }))
+     async function Km(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/delete", mm, xm)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18468-L18530` → after: `L1853-L1854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1853-L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1853-L1854) · [Before (L18468-L18530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18468-L18530)

```diff
-     async ask(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const xh = bh.filter((hh => "system" === hh.role)).map((hh => ({
-           text: hh.content
-         }))),
-         Oh = (0, kh.l)(bh).map((hh => ({
-           role: "assistant" === hh.role ? "model" : "user",
-           parts: [{
-             text: hh.content
-           }]
-         })));
-       return (0, kh.z)(kh.n, Bh.signal, (async bh => {
-         var Zh;
-         const Rh = await (0, kh.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(hh)}:streamGenerateContent?alt=sse`, {
-           method: "POST",
-           headers: this.headers(),
- ... (47 more removed lines; see GitHub link above)
+     async function ym(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/review", mm, xm)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18532` → after: `L1856-L1862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1856-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1856-L1862) · [Before (L18532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18532)

```diff
-     headers() {
+     async function em(mm, xm) {
+       const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/review-queue", mm, {
+         cursor: xm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Qm.outcome) throw new Error(`Creator product review queue answered ${Qm.outcome}`);
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18534-L18535` → after: `L1864-L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1864-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1864-L1865) · [Before (L18534-L18535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18534-L18535)

```diff
-         "x-goog-api-key": this.key,
-         "Content-Type": "application/json"
+         items: Qm.items,
+         cursor: Qm.cursor
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18538-L18551` → after: `L1868-L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1868-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1868-L1882) · [Before (L18538-L18551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18538-L18551)

```diff
-   }
- 
-   function Wh(hh, bh, Bh) {
-     switch (hh) {
-       case "openrouter":
-         return new Rh(bh);
-       case "anthropic":
-         return new nh(bh);
-       case "gemini":
-         return new oh(bh);
-       case "openai":
-         return new Zh("openai", Oh.u.openai.baseUrl, bh);
-       case "custom":
-         return new Zh("custom", null !== Bh && void 0 !== Bh ? Bh : "", bh)
+     async function Fm(mm, xm, Qm) {
+       const am = await Xm.b.makeSocialApiRequest("/social/creator-products/on-sale", mm, void 0 === Qm ? {
+         cursor: xm
+       } : {
+         cursor: xm,
+         schematicId: Qm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== am.outcome) throw new Error(`Creator products on sale answered ${am.outcome}`);
+       return {
+         items: am.items,
+         gamesWithMore: am.gamesWithMore,
+         cursor: am.cursor
+       }
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18557-L18579` → after: `L1885-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1885-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1885-L1898) · [Before (L18557-L18579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18557-L18579)

```diff
-   function th(hh) {
-     var bh;
-     let Bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-     return null !== (bh = hh.name) && void 0 !== bh ? bh : (0, Oh.l)(hh.provider, hh.baseUrl, Bh)
-   }
-   const fh = "bloxdAiHelperKeys",
-     Xh = {
-       keys: [],
-       selected: null,
-       remember: !1
-     };
- 
-   function Kh(hh, bh) {
-     return hh.id === bh.id || "custom" === hh.provider && "custom" === bh.provider && hh.baseUrl === bh.baseUrl
-   }
- 
- ... (7 more removed lines; see GitHub link above)
+     function bm(mm) {
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Om.d)();
+       return (0, nm.f)((async () => {
+         const Qm = await Xm.b.makeSocialApiRequest("/social/creator-sales/summary", xm, {
+           schematicId: mm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Qm.outcome) throw new Error(`Creator sales summary answered ${Qm.outcome}`);
+         return Qm.summary
+       }), [xm, mm], !Qm, "Failed to load creator sales")
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18581-L18587` → after: `L1900-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1900-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1900-L1919) · [Before (L18581-L18587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18581-L18587)

```diff
-   }
- 
-   function wh(hh) {
-     try {
-       return "undefined" === typeof window ? null : window[hh]
-     } catch (bh) {
-       return console.warn(`AI Helper: no ${hh}`, bh), null
+     async function Vm(mm, xm, Qm) {
+       const am = await Xm.b.makeSocialApiRequest("/social/creator-sales/members", mm, {
+         schematicId: xm,
+         sku: Qm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== am.outcome) throw new Error(`Creator membership members answered ${am.outcome}`);
+       return am.members
+     }
+     async function Dm(mm, xm, Qm, am) {
+       const Om = await Xm.b.makeSocialApiRequest("/social/creator-sales/of-sku", mm, {
+         schematicId: xm,
+         sku: Qm,
+         before: am
+       }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18589-L18594` → after: `L1921-L1923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1921-L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1921-L1923) · [Before (L18589-L18594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18589-L18594)

```diff
-   }
-   const lh = new class {
-     constructor(hh, bh) {
-       var Bh;
-       this.session = hh, this.local = bh, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = hh => (this.listeners.add(hh), () => {
-         this.listeners.delete(hh)
+     async function um(mm, xm, Qm, am) {
+       const Om = await Xm.b.makeSocialApiRequest(xm, mm, Qm, {
+         retries: am
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18596-L18602` → after: `L1925-L1926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1925-L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1925-L1926) · [Before (L18596-L18602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18596-L18602)

```diff
-       for (const kh of [hh, bh]) null !== kh && void 0 !== kh && kh.getItem(fh) && !this.read(kh) && kh.removeItem(fh);
-       const xh = this.read(hh),
-         Vh = this.read(bh);
-       this.state = null !== xh && void 0 !== xh && xh.remember ? null !== Vh && void 0 !== Vh && Vh.remember ? Vh : {
-         ...xh,
-         remember: !1
-       } : null !== (Bh = null !== xh && void 0 !== xh ? xh : Vh) && void 0 !== Bh ? Bh : Xh, this.ownsRemembered = this.state.remember && null !== Vh
+       if ("ok" !== Om.outcome) throw new Error(`${xm} answered ${Om.outcome}`);
+       return Om
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18604-L18605` → after: `L1928-L1932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1928-L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1928-L1932) · [Before (L18604-L18605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18604-L18605)

```diff
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     async function Pm(mm, xm, Qm) {
+       return (await um(mm, "/social/creator-sales/of-game", {
+         schematicId: xm,
+         before: Qm
+       }, 2)).page
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18607-L18614` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1934-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1934-L1937) · [Before (L18607-L18614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18607-L18614)

```diff
-     activeKey() {
-       const hh = this.state.selected,
-         bh = hh ? this.state.keys.find((bh => bh.id === hh.keyId)) : void 0,
-         Bh = null === bh || void 0 === bh ? void 0 : bh.models.find((bh => bh.id === (null === hh || void 0 === hh ? void 0 : hh.modelId)));
-       return bh && Bh ? {
-         ...bh,
-         model: Bh
-       } : null
+     async function tm(mm, xm) {
+       return (await um(mm, "/social/creator-sales/counts", {
+         schematicIds: xm
+       }, 2)).games
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18616-L18643` → after: `L1939-L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1939-L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1939-L1942) · [Before (L18616-L18643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18616-L18643)

```diff
-     addKey(hh, bh, Bh) {
-       var xh, Vh, kh;
-       const Oh = this.state.keys.find((bh => "custom" === bh.provider && bh.baseUrl === hh.baseUrl)),
-         vh = "custom" !== hh.provider ? hh.provider : null !== (xh = null === Oh || void 0 === Oh ? void 0 : Oh.id) && void 0 !== xh ? xh : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         Zh = void 0 === bh ? (0, Th.b)(hh.models) : null !== (Vh = hh.models.find((hh => hh.id === bh))) && void 0 !== Vh ? Vh : hh.models[0],
-         Rh = this.state.keys.find((hh => hh.id === vh)),
-         nh = {
-           ...hh,
-           id: vh,
-           usedAt: this.nextUsedAt(),
-           ...Zh ? {
-             usedModelId: Zh.id
-           } : {},
-           ...null !== Rh && void 0 !== Rh && Rh.name && !hh.name ? {
-             name: Rh.name
-           } : {}
- ... (12 more removed lines; see GitHub link above)
+     async function Jm(mm, xm) {
+       return (await um(mm, "/social/creator-products/live-players", {
+         schematicIds: xm
+       }, 0)).games
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18645-L18659` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1944-L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1944-L1958) · [Before (L18645-L18659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18645-L18659)

```diff
-     renameKey(hh, bh) {
-       const Bh = bh.replace(/\s+/g, " ").trim().slice(0, Hh);
-       this.update({
-         keys: this.state.keys.map((bh => {
-           if (bh.id !== hh) return bh;
-           const {
-             name: xh,
-             ...Vh
-           } = bh;
-           return "" === Bh ? Vh : {
-             ...Vh,
-             name: Bh
-           }
-         }))
-       })
+ 
+     function Am(mm, xm) {
+       const {
+         userContext: Qm,
+         isUserContextUpdating: am
+       } = (0, Om.d)();
+       return (0, nm.f)((async () => {
+         const xm = await Xm.b.makeSocialApiRequest("/social/creator-payout/progress", Qm, void 0 === mm ? {} : {
+           ownerDbId: mm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== xm.outcome) throw new Error(`Creator payout progress answered ${xm.outcome}`);
+         return xm.progress
+       }), [Qm, mm], xm && !am, "Failed to load creator payout progress")
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18661-L18671` → after: `L1960-L1971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1960-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1960-L1971) · [Before (L18661-L18671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18661-L18671)

```diff
-     select(hh) {
-       const bh = this.nextUsedAt(),
-         Bh = null === hh ? this.state.keys : this.state.keys.map((Bh => Bh.id === hh.keyId ? {
-           ...Bh,
-           usedAt: bh,
-           usedModelId: hh.modelId
-         } : Bh));
-       this.update({
-         keys: Bh,
-         selected: hh
-       })
+     async function Zm(mm, xm) {
+       const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/list", mm, {
+         schematicId: xm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Qm.outcome) throw new Error(`Creator products answered ${Qm.outcome}`);
+       return {
+         schematicId: xm,
+         ownerDbId: Qm.ownerDbId,
+         products: Qm.products
+       }
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18673-L18678` → after: `L1973-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1973-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1973-L1984) · [Before (L18673-L18678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18673-L18678)

```diff
-     refreshModels(hh, bh, Bh) {
-       const xh = this.state.keys.find((bh => bh.id === hh));
-       if (!xh || Bh && (xh.key !== Bh.key || xh.baseUrl !== Bh.baseUrl)) return !1;
-       const Vh = [...bh.map((hh => {
-           const bh = xh.models.find((bh => bh.id === hh.id));
-           return {
+ 
+     function km(mm) {
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Om.d)(), [Xm, Ym] = (0, nm.g)((async () => await Zm(xm, mm)), [xm, mm], !Qm, "Failed to load creator products", {
+         keepOnReload: xm => xm.schematicId === mm
+       });
+       return {
+         state: Xm,
+         onProduct: (0, am.useCallback)((mm => {
+           Ym((xm => ({
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18680-L18700` → after: `L1986-L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1986-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1986-L1998) · [Before (L18680-L18700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18680-L18700)

```diff
-             ...!1 === (null === bh || void 0 === bh ? void 0 : bh.nativeTools) ? {
-               nativeTools: !1
-             } : {},
-             ...null !== bh && void 0 !== bh && bh.typed ? {
-               typed: !0
-             } : {}
-           }
-         })), ...xh.models.filter((hh => hh.typed && !bh.some((bh => bh.id === hh.id))))],
-         kh = this.state.selected,
-         Oh = (null === kh || void 0 === kh ? void 0 : kh.keyId) === hh && !Vh.some((hh => hh.id === kh.modelId)),
-         vh = (0, Th.b)(Vh);
-       return this.update({
-         keys: this.state.keys.map((bh => bh.id === hh ? {
-           ...bh,
-           models: Vh
-         } : bh)),
- ... (5 more removed lines; see GitHub link above)
+             products: (0, gm.f)(xm.products, mm)
+           })))
+         }), [Ym]),
+         onDeleted: (0, am.useCallback)((mm => {
+           Ym((xm => {
+             const Qm = xm.products.filter((xm => xm.sku !== mm.sku));
+             return {
+               ...xm,
+               products: Qm
+             }
+           }))
+         }), [Ym])
+       }
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18702-L18710` → after: `L2000-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2000-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2000-L2017) · [Before (L18702-L18710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18702-L18710)

```diff
-     stopNativeTools(hh, bh) {
-       this.update({
-         keys: this.state.keys.map((Bh => {
-           if (Bh.id !== hh) return Bh;
-           const xh = Bh.models.map((hh => hh.id === bh ? {
-             ...hh,
-             nativeTools: !1
-           } : hh));
-           return {
+ 
+     function om(mm, xm) {
+       const {
+         userContext: Qm,
+         isUserContextUpdating: Ym
+       } = (0, Om.d)(), [cm, Km] = (0, nm.g)((async () => await async function(mm, xm) {
+         const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/games", mm, void 0 === xm ? {} : {
+           ownerDbId: xm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Qm.outcome) throw new Error(`Creator product games answered ${Qm.outcome}`);
+         return Qm.games
+       }(Qm, mm)), [Qm, mm], xm && !Ym, "Failed to load creator products");
+       return {
+         state: cm,
+ ... (2 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18712-L18739` → after: `L2019-L2021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2019-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2019-L2021) · [Before (L18712-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18712-L18739)

```diff
-             models: xh
-           }
-         }))
-       })
-     }
-     removeKey(hh) {
-       var bh;
-       const Bh = this.state,
-         xh = Bh.keys.findIndex((bh => bh.id === hh)),
-         Vh = Bh.keys[xh];
-       if (!Vh) return () => {};
-       const kh = Bh.keys.filter((bh => bh.id !== hh)),
-         Oh = (null === (bh = Bh.selected) || void 0 === bh ? void 0 : bh.keyId) === hh ? null : Bh.selected;
-       return this.update({
-         keys: kh,
-         selected: Oh,
- ... (12 more removed lines; see GitHub link above)
+             products: (0, gm.f)(xm.products, mm)
+           }))))
+         }), [Km])
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18742-L18751` → after: `L2024-L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2024-L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2024-L2038) · [Before (L18742-L18751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18742-L18751)

```diff
-     removeAll() {
-       this.update(Xh), this.local && null !== this.local.getItem(fh) && (this.local.setItem(fh, JSON.stringify(Xh)), this.local.removeItem(fh))
-     }
-     setRemember(hh) {
-       var bh;
-       const Bh = hh && !this.ownsRemembered ? this.read(this.local) : null,
-         xh = (null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.keys) && void 0 !== bh ? bh : []).filter((hh => this.state.keys.every((bh => !Kh(bh, hh)))));
-       this.update({
-         remember: hh,
-         keys: [...xh, ...this.state.keys]
+   },
+   10653: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(1469);
+ 
+     function Xm(mm, xm) {
+       const Qm = new Date(xm).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
+       return (0, am.f)(mm, "creatorPayout:salesTitle", xm, {
+         day: "numeric",
+         month: "short",
+         year: Qm,
+         hour: "2-digit",
+         minute: "2-digit"
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18754-L18780` → after: `L2041-L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2041-L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2041-L2044) · [Before (L18754-L18780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18754-L18780)

```diff
-     otherTabChanged(hh) {
-       var bh;
-       if (!this.state.remember) return;
-       const Bh = hh ? this.parse(hh) : null;
-       Bh ? (this.state = Bh, this.ownsRemembered = Bh.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (bh = this.session) || void 0 === bh || bh.setItem(fh, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const hh of this.listeners) hh()
-     }
-     update(hh) {
-       var bh;
-       this.state = {
-         ...this.state,
- ... (11 more removed lines; see GitHub link above)
+   },
+   10626: (mm, xm, Qm) => {
+     function am(mm, xm, Qm, am) {
+       return Qm && am ? mm("creatorPayout:buyerYou") : null !== xm && void 0 !== xm ? xm : mm("creatorPayout:buyerDeleted")
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18782-L18784` → after: `L2046-L2068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2046-L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2046-L2068) · [Before (L18782-L18784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18782-L18784)

```diff
-     read(hh) {
-       const bh = null === hh || void 0 === hh ? void 0 : hh.getItem(fh);
-       return bh ? this.parse(bh) : null
+     Qm.d(xm, {
+       b: () => am
+     })
+   },
+   8555: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(54);
+     let Xm = null;
+ 
+     function Om() {
+       const [mm, xm] = (0, am.useState)(null);
+       return (0, am.useEffect)((() => {
+         let mm = !1;
+         return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(39), Qm.e(180)]).then((() => Qm(43434))), Xm.then((Qm => {
+ ... (7 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18786-L18794` → after: `L2070-L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2070-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2070-L2078) · [Before (L18786-L18794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18786-L18794)

```diff
-     parse(hh) {
-       try {
-         const bh = {
-           ...Xh,
-           ...JSON.parse(hh)
-         };
-         return Array.isArray(bh.keys) && bh.keys.every(mh) ? bh : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (bh) {
-         return console.warn("AI Helper: saved keys couldn't be read", bh instanceof Error ? bh.name : "error"), null
+   },
+   10431: (mm, xm, Qm) => {
+     function am(mm) {
+       let xm = Om[mm];
+       const Qm = mm.split(" ");
+       if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
+         const mm = Qm.join(" "),
+           am = Xm[mm];
+         am && (xm = am)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18797-L18819` → after: `L2082-L2102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2082-L2102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2082-L2102) · [Before (L18797-L18819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18797-L18819)

```diff
-   }(wh("sessionStorage"), wh("localStorage"));
- 
-   function Ch() {
-     const hh = function() {
-         const [hh, bh] = (0, xh.useState)(lh.getState);
-         return (0, xh.useEffect)((() => (bh(lh.getState()), lh.subscribe((() => {
-           bh(lh.getState())
-         })))), []), hh
-       }(),
-       bh = lh.activeKey();
-     return {
-       ...hh,
-       active: bh,
-       isSelected: Bh => {
-         return (xh = bh ? hh.selected : null) === (Vh = Bh) || null !== xh && null !== Vh && xh.keyId === Vh.keyId && xh.modelId === Vh.modelId;
-         var xh, Vh
- ... (7 more removed lines; see GitHub link above)
+     Qm.d(xm, {
+       e: () => Om,
+       f: () => am
+     });
+     const Xm = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+ ... (5 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18821-L18822` → after: `L2104-L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2104-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2104-L2109) · [Before (L18821-L18822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18821-L18822)

```diff
-       setRemember: hh => {
-         lh.setRemember(hh)
+       Om = {
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18824-L18872` → after: `L2111-L2272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2111-L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2111-L2272) · [Before (L18824-L18872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18824-L18872)

```diff
-     }
-   }
-   async function ih(hh, bh) {
-     var Bh;
-     let {
-       provider: xh,
-       key: Vh,
-       baseUrl: Oh,
-       modelName: vh
-     } = hh;
-     const Zh = null !== (Bh = null === vh || void 0 === vh ? void 0 : vh.trim()) && void 0 !== Bh ? Bh : "";
-     let Rh = [];
-     try {
-       Rh = (await Wh(xh, Vh, Oh).check(bh)).models
-     } catch (nh) {
-       if (!("custom" === xh && nh instanceof kh.b && ("failed" === nh.problem || "noModel" === nh.problem))) throw nh
- ... (33 more removed lines; see GitHub link above)
+   },
+   10594: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (146 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18890-L18902` → after: `L2275-L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2275-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2275-L2290) · [Before (L18890-L18902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18890-L18902)

```diff
-     var Rh, nh, oh
-   }
- }, 10138: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     e: () => oh,
-     f: () => Oh,
-     g: () => vh
-   });
-   Bh(10132);
-   var xh = Bh(52),
-     Vh = Bh(8343),
-     kh = Bh(1364);
-   const Oh = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+   },
+   10417: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Dm,
+       c: () => um,
+       g: () => bm,
+       h: () => ym,
+       k: () => em
+     });
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18904-L18906` → after: `L2292-L2295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2292-L2295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2292-L2295) · [Before (L18904-L18906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18904-L18906)

```diff
-   function vh(hh, bh) {
-     return hh === bh ? hh : `${hh} (${bh})`
-   }
+     function Km(mm) {
+       var xm;
+       return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
+     }
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18908-L18920` → after: `L2297-L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2297-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2297-L2298) · [Before (L18908-L18920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18908-L18920)

```diff
-   function Zh(hh) {
-     const bh = [];
-     let Bh = 0;
-     for (const xh of hh.matchAll(Oh)) {
-       xh.index > Bh && bh.push(hh.slice(Bh, xh.index));
-       const [, Vh, Oh, Zh, Rh, nh, oh] = xh;
-       void 0 !== Vh ? bh.push(vh(Vh, Oh)) : void 0 !== Zh || void 0 !== Rh ? bh.push((0, kh.jsx)("strong", {
-         children: null !== Zh && void 0 !== Zh ? Zh : Rh
-       }, xh.index)) : void 0 !== nh ? bh.push((0, kh.jsx)("em", {
-         children: nh
-       }, xh.index)) : bh.push((0, kh.jsx)("code", {
-         children: oh
-       }, xh.index)), Bh = xh.index + xh[0].length
+     function ym(mm) {
+       return cm.has(mm)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18925-L18936` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2301-L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2301-L2304) · [Before (L18925-L18936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18925-L18936)

```diff
-   function Rh(hh, bh) {
-     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const xh = hh.map(((hh, bh) => (0, kh.jsxs)("li", {
-       children: [Zh(hh.text), hh.children.length > 0 && Rh(hh.children, !1)]
-     }, bh)));
-     return bh ? (0, kh.jsx)("ol", {
-       start: Bh,
-       children: xh
-     }) : (0, kh.jsx)("ul", {
-       children: xh
-     })
-   }
+     function em(mm) {
+       return Km(mm) || ym(mm)
+     }
+     const Fm = ["SuperGem", "MemberCore"];
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18938-L18985` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2306-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2306-L2307) · [Before (L18938-L18985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18938-L18985)

```diff
-   function nh(hh, bh) {
-     switch (hh.kind) {
-       case "heading":
-         return hh.level <= 2 ? (0, kh.jsx)("h3", {
-           children: Zh(hh.text)
-         }, bh) : (0, kh.jsx)("h4", {
-           children: Zh(hh.text)
-         }, bh);
-       case "paragraph":
-         return (0, kh.jsx)("p", {
-           children: Zh(hh.text)
-         }, bh);
-       case "list":
-         return (0, kh.jsx)(xh.Fragment, {
-           children: Rh(hh.items, hh.ordered)
-         }, bh);
- ... (32 more removed lines; see GitHub link above)
+     function bm(mm) {
+       return Fm.includes(mm)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18987` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2309) · [Before (L18987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18987)

```diff
-   }
+     let Vm = null;
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18989-L19021` → after: `L2311-L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2311-L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2311-L2313) · [Before (L18989-L19021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L18989-L19021)

```diff
-   function oh(hh) {
-     let {
-       markdown: bh
-     } = hh, Bh = 0;
-     return (0, kh.jsx)("div", {
-       className: "StudioAiAnswerText",
-       children: (0, Vh.D)(bh).map(((hh, bh) => {
-         if ("list" !== hh.kind || !hh.ordered) return Bh = 0, nh(hh, bh);
-         const Vh = Bh + 1;
-         return Bh += hh.items.length, (0, kh.jsx)(xh.Fragment, {
-           children: Rh(hh.items, !0, Vh)
-         }, bh)
-       }))
-     })
-   }
- }, 8420: (hh, bh, Bh) => {
- ... (17 more removed lines; see GitHub link above)
+     function Dm() {
+       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
+     }
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19023-L19025` → after: `L2315-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2315-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2315-L2336) · [Before (L19023-L19025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L19023-L19025)

```diff
-   function vh(hh, bh) {
-     return `${hh.url}${encodeURIComponent(bh.toWellFormed())}`
-   }
+     function um(mm) {
+       var xm, Qm;
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
+     }
+   },
+   10392: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => bm,
+       C: () => Om,
+       c: () => Fm,
+       d: () => Vm,
+       h: () => em,
+       l: () => gm,
+       m: () => ym,
+       q: () => cm,
+       s: () => Km,
+ ... (6 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19027-L19034` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2338-L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2338-L2339) · [Before (L19027-L19034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L19027-L19034)

```diff
-   function Zh(hh) {
-     const bh = vh(Vh, hh);
-     return bh.length <= 3e4 ? {
-       url: bh,
-       sendsPrompt: !0
-     } : {
-       url: new URL(Vh.url).origin,
-       sendsPrompt: !1
+     function Om(mm) {
+       return "string" === typeof mm && Xm.test(mm)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19036-L19040` → after: `L2341-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2341-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2341-L2358) · [Before (L19036-L19040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L19036-L19040)

```diff
-   }
- }, 8428: (hh, bh, Bh) => {
-   function xh(hh) {
-     return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
-   }
+     const nm = 40,
+       gm = 200,
+       Ym = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       cm = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19042-L19062` → after: `L2360-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2360-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2360-L2362) · [Before (L19042-L19062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L19042-L19062)

```diff
-   function Vh(hh) {
-     return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
-   }
-   Bh.d(bh, {
-     e: () => Vh,
-     f: () => xh
-   })
- }, 55545: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     c: () => nh,
-     g: () => vh,
-     k: () => Vh,
-     o: () => xh,
-     q: () => Rh
-   });
-   const xh = 10,
- ... (5 more removed lines; see GitHub link above)
+     function em(mm) {
+       return void 0 !== mm.draft && null !== mm.draft && "rejected" !== mm.status
+     }
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19064-L19066` → after: `L2364-L2385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2364-L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2364-L2385) · [Before (L19064-L19066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L19064-L19066)

```diff
-   function Rh(hh) {
-     var bh, Bh, xh, Vh, Rh, nh, oh;
-     return hh.messages.length > Oh || hh.messages.some((hh => hh.content.length > vh)) || (null !== (bh = null === (Bh = hh.toolsJson) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) > Zh || (null !== (xh = null === (Vh = hh.request) || void 0 === Vh ? void 0 :  … [truncated]
+     function Fm(mm) {
+       return void 0 === mm.live || null === mm.live
+     }
+     const bm = 50,
+       Vm = 50
+   },
+   10422: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
+     });
+     const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10575: (mm, xm, Qm) => {
+     Qm.d(xm, {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130, 150];
+ export const ids = [130, 714];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L4)

```diff
-   13924: (hh, bh, Bh) => {
+   55420: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L6)

```diff
-       d: () => wh
+       e: () => Fm,
+       f: () => em,
+       i: () => ym,
+       l: () => cm,
+       m: () => nm,
+       q: () => Km,
+       u: () => gm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8-L240` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L14-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L14-L24) · [Before (L8-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L8-L240)

```diff
-     var xh = Bh(1546),
-       Vh = Bh(1320),
-       kh = Bh(1326),
-       Oh = Bh.n(kh),
-       vh = Bh(52),
-       Zh = Bh(1965),
-       Rh = Bh(5596),
-       nh = Bh(1467),
-       oh = Bh(3319),
-       Wh = Bh(1937),
-       Th = Bh(3306),
-       Hh = Bh(5287),
-       th = Bh(5662),
-       fh = Bh(1388),
-       Xh = Bh(1364);
-     const Kh = 15e3,
- ... (217 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(55384),
+       Om = Qm(55395);
+     const nm = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Xm.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (mm => {
+           this.setStatus(mm)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = mm => (this.listeners.add(mm), () => {
+           this.listeners.delete(mm)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L242-L243` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L26-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L26-L34) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L242-L243)

```diff
-       })
-     }
+       }
+       setStatus(mm) {
+         this.status = mm;
+         for (const xm of this.listeners) xm()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L245-L290` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L36-L40) · [Before (L245-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L245-L290)

```diff
-     function lh(hh) {
-       let {
-         event: bh,
-         progress: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, nh.D)(), Vh = null !== Bh && bh.prizeGoals.some(((hh, bh) => Bh[bh] >= hh.target));
-       let kh = 1 === bh.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return Vh && (kh = "gameEvents:prizeEarned"), (0, Xh.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, Xh.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: xh(kh)
-         }), (0, Xh.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function gm() {
+       const [mm, xm] = (0, am.useState)(nm.getStatus);
+       return (0, am.useEffect)((() => (xm(nm.getStatus()), nm.subscribe((() => {
+         xm(nm.getStatus())
+       })))), []), mm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L331-L426` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L43-L45) · [Before (L331-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L331-L426)

```diff
-     function sh(hh) {
-       let {
-         gameNameWithVariation: bh
-       } = hh;
-       const Bh = (0, Ih.F)(bh),
-         [xh, Vh] = (0, Xh.useState)(null);
-       if ((0, Xh.useEffect)((() => {
-           if (!Bh) return;
-           let hh = !0;
-           return Promise.all([(0, Jh.h)(Bh), (0, ah.g)()]).then((bh => {
-             let [Bh] = bh;
-             hh && Vh(Bh)
-           })).catch((hh => {
-             console.error(`Failed to load the page copy for ${Bh.name}`, hh)
-           })), () => {
-             hh = !1
- ... (80 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       const Qm = (0, Om.P)(mm.resetsAt, xm);
+       return null === Qm ? "" : ` ${Qm}.`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L490-L505` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L48-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L48-L60) · [Before (L490-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L490-L505)

```diff
-     function Dh() {
-       const hh = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zh].sort(((hh, bh) => hh.mmr - bh.mmr)),
-         bh = [];
-       for (let kh = 0; kh < hh.length; kh++) {
-         var Bh, xh, Vh;
-         const Oh = null !== (Bh = hh[kh].divisions) && void 0 !== Bh ? Bh : 1,
-           vh = hh[kh].mmr,
-           Zh = null !== (xh = null === (Vh = hh[kh + 1]) || void 0 === Vh ? void 0 : Vh.mmr) && void 0 !== xh ? xh : 1 / 0;
-         for (let Bh = 0; Bh < Oh; Bh++) bh.push({
-           name: 1 === Oh ? hh[kh].name : `${hh[kh].name} ${ch[Bh]}`,
-           shorthand: 1 === Oh ? "" : ch[Bh],
-           color: hh[kh].color,
-           icon: hh[kh].icon,
-           min: 1 === Oh ? vh : Math.round(vh + (Zh - vh) * Bh / Oh),
-           max: 1 === Oh ? Zh : Math.round(vh + (Zh - vh) * (Bh + 1) / Oh)
-         })
+     function cm(mm) {
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (mm.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,Om.g)((null!==(xm=mm.availableFrom)&&void 0!==xm?xm:Qm)-Qm)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Ym(mm,Qm)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L510-L519` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L64-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L64-L76) · [Before (L510-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L510-L519)

```diff
-     function jh() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dh();
-       const bh = [];
-       for (const Bh of hh) {
-         const hh = "" === Bh.shorthand ? Bh.name : Bh.name.slice(0, -(Bh.shorthand.length + 1)),
-           xh = bh[bh.length - 1];
-         (null === xh || void 0 === xh ? void 0 : xh.name) === hh ? xh.tiers.push(Bh) : bh.push({
-           name: hh,
-           tiers: [Bh]
-         })
+     function Km(mm) {
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (mm.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (xm = mm.availableFrom) && void 0 !== xm ? xm : 0) > Qm;
+         case "noUsageLeft":
+           return mm.resetsAt > Qm;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L595-L602` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L81) · [Before (L595-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L595-L602)

```diff
-       let {
-         icon: bh
-       } = hh;
-       return Object.hasOwn(Rb, bh) ? (0, Fh.jsx)(tb, {
-         icon: bh
-       }, bh) : (0, Fh.jsx)(fb, {
-         url: Zb[bh]
-       })
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Ym(mm,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L606-L632` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L85) · [Before (L606-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L606-L632)

```diff
-       let {
-         icon: bh
-       } = hh;
-       const [Bh, xh] = (0, Xh.useState)(null), [Vh, kh] = (0, Xh.useState)(!1);
-       return (0, Xh.useEffect)((() => {
-         let hh = !0;
-         return function(hh) {
-           let bh = Wb.get(hh);
-           return void 0 === bh && (bh = (0, Mh.d)().then((bh => {
-             let {
-               drawBlockIcon: Bh
-             } = bh;
-             return Bh(hh, nb, ob, (() => Rb[hh]))
-           })).then((hh => hh.toDataURL())), Wb.set(hh, bh), bh.catch((() => {
-             Wb.delete(hh)
-           }))), bh
- ... (11 more removed lines; see GitHub link above)
+       return "guest" === (null === mm || void 0 === mm ? void 0 : mm.availability) ? "Log in to use Bot.xd." : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L636-L648` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L89-L91) · [Before (L636-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L636-L648)

```diff
-       let {
-         url: bh,
-         smooth: Bh = !1
-       } = hh;
-       return (0, Fh.jsx)("span", {
-         className: th()("RankedTierIcon", {
-           RankedTierIconSmooth: Bh
-         }),
-         style: void 0 === bh ? void 0 : {
-           backgroundImage: `url("${bh}")`
-         },
-         "aria-hidden": "true"
-       })
+       var xm, Qm;
+       const am = null === mm ? "" : null !== (xm = cm(mm)) && void 0 !== xm ? xm : "ok" === mm.availability ? (0, Om.B)(mm) : "";
+       return null !== (Qm = em(mm)) && void 0 !== Qm ? Qm : `Bloxd's own AI. ${am}`.trim()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L652-L665` → after: `L151-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L151-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L151-L157) · [Before (L652-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L652-L665)

```diff
-       let {
-         name: bh,
-         color: Bh
-       } = hh;
-       const xh = bh === Tb;
-       return (0, Fh.jsx)("span", {
-         className: th()("RankedTierName", {
-           RankedTierNameTop: xh
-         }),
-         style: xh ? void 0 : {
-           color: (0, Ah.f)(Bh)
-         },
-         children: bh
-       })
+       return mm > 36e5
+     }
+ 
+     function nm(mm, xm) {
+       var Qm;
+       const am = null === (Qm = mm.headers.get(xm)) || void 0 === Qm ? void 0 : Qm.trim();
+       return void 0 !== am && /^\d+$/.test(am) ? Number(am) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L671-L675` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L161-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L161-L163) · [Before (L671-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L671-L675)

```diff
-       let {
-         min: bh,
-         max: Bh
-       } = hh;
-       return Bh === 1 / 0 ? `${bh}+` : `${bh}\u2013${Bh-1}`
+       var xm;
+       const Qm = null !== (xm = nm(mm, "retry-after")) && void 0 !== xm ? xm : nm(mm, "ratelimit-reset");
+       return null === Qm ? null : 1e3 * Qm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L678-L733` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L166-L167) · [Before (L678-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L678-L733)

```diff
-     function lb() {
-       const {
-         t: hh
-       } = (0, Rh.D)();
-       return (0, Fh.jsxs)(Fh.Fragment, {
-         children: [(0, Fh.jsx)(mb.e, {
-           children: hh("homePage:rankGuide")
-         }), (0, Fh.jsx)("div", {
-           className: "RankGuideScroller",
-           children: (0, Fh.jsxs)("table", {
-             className: "RankGuide",
-             children: [(0, Fh.jsx)("thead", {
-               children: (0, Fh.jsxs)("tr", {
-                 children: [(0, Fh.jsx)("th", {
-                   scope: "col",
-                   children: hh("homePage:rankGuideRank")
- ... (40 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       return `${function(mm){var xm;if("string"===typeof mm)return mm;if(429!==mm.status)return`http-${mm.status}`;if(Om(null!==(xm=gm(mm))&&void 0!==xm?xm:0))return"yearly-limit";const Qm=nm(mm,"retry-after");return null===Qm?"busy":`busy-ra${Qm}`}(xm)}__${mm.replace(/[^A-Za-z0- … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L735` → after: `L169-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L169-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L169-L189) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L735)

```diff
-     let Cb = !1;
+     new class {
+       constructor(mm) {
+         this.loadReporter = mm, this.reportedCodes = new Set
+       }
+       report(mm, xm) {
+         const Qm = Ym(mm, xm);
+         "undefined" === typeof window || this.reportedCodes.has(Qm) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Qm), this.loadReporter().then((xm => {
+           let {
+             reportCappedWasmFailure: am
+           } = xm;
+           am("ai_helper_failed", `World Code AI: ${mm} failed`, Qm)
+         })).catch((mm => {
+           console.error("World Code AI: couldn't report a failure", mm)
+         })))
+       }
+     }((() => Qm.e(306).then((() => Qm(41923)))));
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L737-L745` → after: `L191-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L191-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L191-L201) · [Before (L737-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L737-L745)

```diff
-     function ib() {
-       if (Cb) return;
-       Cb = !0;
-       Kb.NotificationProvider.showCustomPopup({
-         body: (0, Fh.jsx)(lb, {}),
-         middleScreenPopupClassName: "RankGuidePopup"
-       }).getResult().then((() => {
-         Cb = !1
-       }))
+     function bm(mm) {
+       var xm;
+       return {
+         format: null !== (xm = mm.callFormat) && void 0 !== xm ? xm : "simple",
+         nativeTools: !0 === mm.nativeTools
+       }
+     }
+     class Vm extends Error {
+       constructor(mm, xm) {
+         super(`World Code AI ${mm}`), this.reason = mm, this.why = xm
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L750` → after: `L205-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L205-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L205-L219) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L750)

```diff
-       return `rankedStandingLines:${hh}`
+       switch (mm) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L754-L756` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L223-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L223-L228) · [Before (L754-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L754-L756)

```diff
-       try {
-         localStorage.setItem(Qb(hh), String(bh))
-       } catch {}
+       var Qm, am, Xm, Om, nm;
+       const gm = mm[null !== (Qm = xm.index) && void 0 !== Qm ? Qm : 0] ??= {
+         name: "",
+         args: ""
+       };
+       gm.name += null !== (am = null === (Xm = xm.function) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== am ? am : "", gm.args += null !== (Om = null === (nm = xm.function) || void 0 === nm ? void 0 : nm.arguments) && void 0 !== Om ? Om : ""
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L760-L791` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L232) · [Before (L760-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L760-L791)

```diff
-       var bh;
-       let {
-         standing: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Rh.D)(), Vh = Yb.find((hh => {
-         let {
-           name: bh
-         } = hh;
-         return bh === Bh.tierName
-       }));
-       return (0, Fh.jsxs)("span", {
-         className: "RankedStanding",
-         children: [(0, Fh.jsx)(Uh.b, {
-           name: "pc" === Bh.inputClass ? "desktop" : "mobile-screen-button",
- ... (16 more removed lines; see GitHub link above)
+       return "mcp" === mm ? "simple" : mm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L794-L808` → after: `L235-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L235-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L235-L272) · [Before (L794-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L794-L808)

```diff
-     function db(hh) {
-       let {
-         gameNameWithVariation: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Rh.D)(), {
-         userContext: xh,
-         isUserContextUpdating: Vh
-       } = (0, Ch.e)(), kh = (0, eh.ob)(bh), Oh = (0, eh.wb)(bh) === Gh && function(hh) {
-         return yh.includes(hh)
-       }(kh), [vh, Zh] = (0, Xh.useState)(null), nh = `${xh.getPlayerName()}|${bh}`;
-       (0, Xh.useEffect)((() => {
-         let hh = !0;
-         return Oh && !Vh && async function(hh, bh) {
+     function tm(mm, xm, Qm, am) {
+       let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return Jm(mm, xm, Qm, Pm(am), Xm).answer
+     }
+ 
+     function Jm(mm, xm, Qm, Xm, Om) {
+       let nm = !1;
+       const gm = Qm.flatMap((mm => {
+         const xm = (0, em.l)(mm.name, mm.args);
+         return nm ||= null === xm && (0, em.t)(mm.name), null === xm ? [] : [(0, Fm.n)((0, am.b)(Xm), xm.name, xm.args)]
+       }));
+       let Ym = !1;
+       return 0 !== gm.length || 0 !== (0, em.m)(mm, Xm).length || mm.includes("```") || (gm.push(...Om ? [] : (0, em.e)(xm, Xm, cm.q)), Ym = gm.length > 0), {
+         answer: [mm, ...gm].join("\n\n").trim(),
+         hasCallsFromReasoning: Ym,
+         hasUnreadableEdit: nm
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L810-L840` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L274) · [Before (L810-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L810-L840)

```diff
-             const Bh = await (0, rh.postJsonWithMetricsCookiesAndJsonResponse)(`${Ph.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
-               variation: bh
-             }, {
-               retries: 1
-             }, hh.getMetricsCookies());
-             return Array.isArray(null === Bh || void 0 === Bh ? void 0 : Bh.standings) ? Bh.standings : null
-           } catch (Bh) {
-             return console.error("Failed to fetch ranked standing:", Bh), null
-           }
-         }(xh, kh).then((Bh => {
-           hh && null !== Bh && (Zh({
-             key: nh,
-             standings: Bh
-           }), 0 === Bh.length && Lb(bh, 0))
-         })), () => {
-           hh = !1
- ... (15 more removed lines; see GitHub link above)
+             am = JSON.parse(Qm)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L842-L848` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L276) · [Before (L842-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L842-L848)

```diff
-             return 0
-           }
-         }(bh);
-         return 0 === hh ? null : (0, Fh.jsx)("div", {
-           className: "RankedStandings",
-           style: {
-             "--ranked-standing-lines": hh
+             continue
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L850` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L278-L279) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L850)

```diff
-         })
+           xm(am)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L866-L891` → after: `L282-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L282-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L282-L328) · [Before (L866-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L866-L891)

```diff
-     var Ib = Bh(7724),
-       Jb = Bh(87),
-       Sb = Bh(1965),
-       ab = Bh(7666),
-       Nb = Bh(2190),
-       gb = Bh(1986),
-       Fb = Bh(1974),
-       sb = Bh(2080),
-       qb = Bh(1339),
-       zb = Bh(3121),
-       cb = Bh(3306),
-       Db = Bh(745),
-       jb = Bh(128),
-       eb = Bh(1305),
-       Gb = Bh(2007),
-       yb = Bh(1173),
- ... (10 more removed lines; see GitHub link above)
+ 
+     function Zm(mm) {
+       return mm.map((mm => ({
+         type: "function",
+         function: {
+           name: mm.name,
+           description: mm.description,
+           parameters: mm.inputSchema
+         }
+       })))
+     }
+ 
+     function km(mm, xm, Qm, am, Xm) {
+       var Om;
+       let nm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         gm = xm;
+ ... (31 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L895-L896` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L332-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L332-L335) · [Before (L895-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L895-L896)

```diff
-         preview: bh,
-         isBroken: Bh
+         words: xm,
+         isCutShort: Qm,
+         hasUnreadableEdit: am,
+         leavesCodeSame: Xm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L898-L913` → after: `L337-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L337-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L337-L371) · [Before (L898-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L898-L913)

```diff
-       const xh = null === bh ? null : (0, Oh.e)(bh, "small"),
-         Vh = (0, kh.f)(null !== xh && void 0 !== xh ? xh : Oh.m);
-       return null === bh ? (0, Fh.jsx)("div", {
-         className: th()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: Bh
-         }),
-         children: (0, Fh.jsx)(Uh.b, {
-           name: Bh ? "triangle-exclamation" : "star"
-         })
-       }) : (0, Fh.jsx)("div", {
-         className: th()("FeaturedGamesPopupSlotThumbnail", Zh.e),
-         style: (0, Zh.d)(Vh),
-         role: "img",
-         "aria-label": bh.name,
-         children: (0, Fh.jsx)(Zh.b, {
-           image: Vh
+       return !Qm && (!0 === am || Xm || Gm(xm) && !xm.includes("?"))
+     }
+   },
+   55377: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km
+     });
+     var am = Qm(55391),
+       Xm = Qm(55384);
+     const Om = 15e3,
+       nm = am.c;
+     let gm = [],
+       Ym = 0,
+       cm = null;
+ 
+     function Km() {
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L919-L929` → after: `L475-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L475-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L475-L514) · [Before (L919-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L919-L929)

```diff
-       let {
-         schematicId: bh,
-         gameName: Bh
-       } = hh;
-       const {
-         userContext: xh
-       } = (0, Ch.e)(), kh = (0, bB.b)(), [Oh, vh] = (0, Xh.useState)(null), [Zh, Rh] = (0, Xh.useState)(null), [nh, oh] = (0, Xh.useState)(!1), Wh = (0, Xh.useCallback)((() => {
-         Rh(null), Sb.c.getFeaturedGames(xh).then((hh => {
-           kh.current && vh(hh.slots)
-         })).catch((hh => {
-           console.error("Failed to get featured games", hh), kh.current && Rh("Failed to load featured games")
+       if ("deepseek" !== mm) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(em)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function bm() {
+       try {
+         window.localStorage.setItem(em, "1")
+       } catch {}
+     }
+ 
+     function Vm() {
+       try {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L931-L1025` → after: `L516-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L516-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L516-L596) · [Before (L931-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L931-L1025)

```diff
-       }), [xh, kh]);
-       (0, Xh.useEffect)((() => {
-         Wh()
-       }), [Wh]);
-       const Hh = (hh, bh) => {
-         nh || (oh(!0), Sb.c.setFeaturedGame(xh, hh, bh).then((() => {
-           kh.current && Wh()
-         })).catch((hh => {
-           console.error("Failed to set featured game", hh), kh.current && Rh("Failed to update the featured slot")
-         })).finally((() => {
-           kh.current && oh(!1)
-         })))
-       };
-       return (0, Fh.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, Fh.jsx)(mb.e, {
- ... (79 more removed lines; see GitHub link above)
+       }
+       isAnswering() {
+         var mm;
+         return this.state.picked && "ok" === (null === (mm = this.state.status) || void 0 === mm ? void 0 : mm.availability)
+       }
+       wF() {
+         Om.p.select(null), this.update({
+           picked: !0
+         })
+       }
+       unpick() {
+         this.update({
+           picked: !1
+         })
+       }
+       setStatus(mm) {
+ ... (65 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1034-L1037` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L606-L607) · [Before (L1034-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1034-L1037)

```diff
-         customLobbies: bh,
-         favouriteLobbies: Bh,
-         toggleLikeLobby: xh,
-         showReport: Vh
+         canBuySuperRank: am,
+         holdsSuperGems: Xm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1039-L1055` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L609) · [Before (L1039-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1039-L1055)

```diff
-       const [kh, Oh] = (0, Xh.useState)(vB);
-       return (0, Xh.useEffect)((() => {
-         if (kh >= bh.length) return;
-         let hh = !0;
-         return (0, ah.g)().then((() => {
-           hh && Oh(kh + ZB)
-         })), () => {
-           hh = !1
-         }
-       }), [kh, bh.length]), (0, Fh.jsx)(Fh.Fragment, {
-         children: bh.slice(0, kh).map((hh => (0, Fh.jsx)(OB.e, {
-           customLobby: hh,
-           favouriteLobbies: Bh,
-           toggleLikeLobby: xh,
-           showReport: Vh
-         }, hh.name)))
- ... (1 more removed lines; see GitHub link above)
+       return (!1 !== am || !0 === Xm) && (null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.usagePointsPerGem) && void 0 !== Qm ? Qm : 0) > 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1090-L1107` → after: `L613-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L613-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L613-L620) · [Before (L1090-L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1090-L1107)

```diff
-       const Bh = Mb.j[hh.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, Oh.e)(hh, "large"),
-         badges: (0, oh.filterBadges)(null === Bh || void 0 === Bh ? void 0 : Bh.badges),
-         category: hh.gameCategory,
-         title: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.title) ? bh(Bh.title) : hh.name,
-         variationTitle: null,
-         description: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.description) ? bh(Bh.description) : hh.description,
-         ownerSocialPreviewWithoutLocation: "owner" in hh ? hh.owner : null,
-         ccu: hh.ccu,
-         favourites: hh.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in hh ? hh.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       return Am(mm, xm) && ("noUsageLeft" === mm.availability || "guest" === mm.availability || "tooNew" === mm.availability)
+     }
+ 
+     function km(mm, xm) {
+       return "ok" === mm.availability || Zm(mm, {
+         ...xm,
+         holdsSuperGems: !1 !== xm.holdsSuperGems
+       }) || !1 !== xm.canBuySuperRank && Jm(mm)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1111-L1118` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L624) · [Before (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1111-L1118)

```diff
-       var bh, Bh, xh;
-       return null !== (bh = null !== (Bh = (0, mB.l)() ? function(hh) {
-         for (const [bh, Bh] of Object.entries(wB)) {
-           const xh = [bh, ...Bh.map((hh => (0, eh.sb)(bh, hh)))];
-           if (xh.includes(hh)) return xh
-         }
-         return null
-       }(hh) : null) && void 0 !== Bh ? Bh : null === (xh = Mb.e[hh]) || void 0 === xh ? void 0 : xh.listedVariations) && void 0 !== bh ? bh : null
+       return Zm(mm.status, mm) || !0 === mm.canBuySuperRank && Jm(mm.status)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1122-L1130` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L627-L628) · [Before (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1122-L1130)

```diff
-     function LB() {
-       const {
-         gameNameWithVariation: hh
-       } = (0, gb.t)();
-       if ((0, Xh.useEffect)(TB.u, []), hh && (0, Db.p)(hh)) return (0, Fh.jsx)(pB, {
-         urlId: hh
-       }, hh);
-       const bh = hh && (0, jb.i)(hh) ? hh : "firstParty";
-       return (0, Fh.jsx)(IB, {}, bh)
+     function Sm(mm) {
+       return om(mm) ? null : tm(mm.status)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1134-L1170` → after: `L632-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L632-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L632-L654) · [Before (L1134-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1134-L1170)

```diff
-       let {
-         urlId: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Rh.D)(), {
-         userContext: xh,
-         isUserContextUpdating: Vh
-       } = (0, Ch.e)(), kh = (0, Xh.useMemo)((() => (0, Nb.i)(bh)), [bh]);
-       (0, Xh.useMemo)((() => {
-         if (null === kh) return;
-         const hh = rh.userContextManager.peekCurrentUserContext();
-         (null !== hh ? Sb.c.getGame(hh, kh.schematicId) : rh.userContextManager.getCurrentUserContext().then((hh => Sb.c.getGame(hh, kh.schematicId)))).catch((hh => {
-           null === (0, Sb.j)(hh) && console.error(`Failed to get the custom game ${kh.schematicId}`, hh), (0, Nb.f)(bh)
-         }))
-       }), [kh, bh]);
- ... (21 more removed lines; see GitHub link above)
+       const xm = Zm(mm.status, mm) ? null : tm(mm.status);
+       return null !== xm && void 0 !== xm ? xm : `Bloxd's better AI. ${mm.status?fm(mm.status):""}`.trim()
+     }
+ 
+     function rm(mm) {
+       return null === mm.status || null === Sm(mm) ? mm.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : mm.status.isSuper || "unavailable" === mm.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+     }
+ 
+     function dm(mm) {
+       return mm.picked && null === Sm(mm)
+     }
+ 
+     function sm(mm) {
+       return mm.picked && om(mm)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1174` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L658) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1174)

```diff
-       (0, Fb.navigateToHomePage)(), (0, KB.g)(hh, bh)
+       return mm <= xm ? null : `Limit resets in ${(0,nm.c)(Math.ceil((mm-xm)/6e4))}`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1178-L1222` → after: `L662-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L662-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L662-L716) · [Before (L1178-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1178-L1222)

```diff
-       var bh, Bh, vh, Hh, Jh, Sh, ah, Nh;
-       let {
-         gameNameWithVariation: gh,
-         knownCustomGame: qh = null
-       } = hh;
-       const {
-         t: zh
-       } = (0, Rh.D)();
-       (0, Ub.k)();
-       const ch = (0, Ub.o)(),
-         {
-           userContext: Dh,
-           isUserContextUpdating: jh
-         } = (0, Ch.e)(),
-         Gh = (0, WB.h)(),
-         yh = (0, Fb.useNavigatePreserveSearch)(),
- ... (29 more removed lines; see GitHub link above)
+       const xm = Math.max(1, Math.ceil(mm / Xm.e));
+       return 1 === xm ? "1 day" : `${xm} days`
+     }
+     const Nm = ["busy", "tooLong", "tooLarge"];
+ 
+     function wm(mm) {
+       return Nm.includes(mm)
+     }
+ 
+     function Im(mm) {
+       switch (mm) {
+         case "busy":
+           return "Super Bot.xd is busy right now.";
+         case "tooLong":
+           return "That message is too big for your Super Bot.xd usage.";
+         case "tooLarge":
+ ... (39 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1224-L1255` → after: `L718-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L718-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L718-L767) · [Before (L1224-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1224-L1255)

```diff
-       uh = Ah.gameNameWithVariation, (0, Xh.useEffect)((() => {
-         if (!fB.c.has(uh)) return XB.d.setViewingGame(uh), () => {
-           XB.d.setViewingGame(null)
-         }
-       }), [uh]);
-       const [hb, bb] = (0, Xh.useState)(""), Bb = Xh.useRef(null), [xb, Vb] = (0, Xh.useState)(), kb = (0, jb.i)(Mh.gameNameWithVariation), Ob = (0, Xh.useMemo)((() => kb ? null : function(hh, bh, Bh) {
-         var xh, Vh;
-         const kh = Mb.e[hh];
-         return (0, lB.K)(kh) ? null : {
-           listedVariations: YB(hh),
-           backgroundImage: (0, Oh.i)(hh, (0, Oh.b)(kh)),
-           badges: (0, oh.filterBadges)(kh.badges),
-           category: kh.type,
-           title: Bh(kh.title),
-           variationTitle: kh.variationTitle ? Bh(kh.variationTitle) : null,
-           description: Bh(kh.description),
- ... (16 more removed lines; see GitHub link above)
+       const am = mm.getPropertiesOfType(mm.getNonNullableType(xm)),
+         Xm = null !== (Qm = am.find((mm => "color" === mm.name))) && void 0 !== Qm ? Qm : am[0];
+       if (!Xm) return;
+       const Om = mm.typeToString(mm.getNonNullableType(mm.getTypeOfSymbol(Xm))),
+         nm = "color" === Xm.name ? '"red"' : Om.includes("number") ? "1" : "boolean" === Om ? "true" : '"..."';
+       return `{ ${Xm.name}: ${nm} }`
+     }
+ 
+     function Km(mm) {
+       const xm = mm.replace(/\s+/g, " ");
+       return xm.length > 40 ? `${xm.slice(0,37)}...` : xm
+     }
+ 
+     function ym(mm) {
+       return mm.isUnion() ? mm.types.every((mm => 0 !== (mm.flags & Xm().TypeFlags.Object))) : 0 !== (mm.flags & Xm().TypeFlags.Object)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1257-L1399` → after: `L769-L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L769-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L769-L926) · [Before (L1257-L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1257-L1399)

```diff
-         const kh = hh => {
-             const Bh = (0, jb.s)(hh),
-               xh = bh.find((bh => "custom" === bh.type ? bh.schematicId === Bh : bh.gameNameWithVariation === hh));
-             return xh ? [...xh.recentLobbies] : []
-           },
-           Oh = (0, oh.getRecentGameNameWithVariationLobbiesKey)(hh),
-           vh = null !== (Vh = nh.e.getItem(Oh)) && void 0 !== Vh ? Vh : [],
-           Zh = [...kh(hh), ...vh],
-           Rh = [];
-         for (const nh of Zh)(0, ub.t)(nh) && !Rh.includes(nh) && Rh.push(nh);
-         let Wh = Zh;
-         if (Bh) {
-           const hh = kh("classic_worlds"),
-             bh = Zh.filter((bh => !hh.includes(bh)));
-           Wh = [...hh, ...bh]
-         }
- ... (127 more removed lines; see GitHub link above)
+         if (mm.getTypeOfSymbol(xm).flags & Xm().TypeFlags.Undefined) return !0;
+         const nm = Qm.getProperty(xm.name),
+           gm = nm ? mm.getTypeOfSymbol(nm) : null === (Om = mm.getIndexInfoOfType(Qm, Xm().IndexKind.String)) || void 0 === Om ? void 0 : Om.type;
+         return void 0 !== gm && am(mm.getTypeOfSymbol(xm), gm)
+       })) : Qm.isNumberLiteral() && xm.flags === Xm().TypeFlags.Number || Qm.isStringLiteral() && xm.flags === Xm().TypeFlags.String))
+     }
+ 
+     function bm(mm, xm) {
+       return Xm().isTypeReferenceNode(mm) && Xm().isIdentifier(mm.typeName) && xm.has(mm.typeName.text) || !!Xm().forEachChild(mm, (mm => bm(mm, xm) || void 0))
+     }
+ 
+     function Vm(mm, xm) {
+       const Qm = new Set,
+         am = Om => {
+           if (gm(Om, mm)) {
+             var nm, Ym, cm;
+ ... (142 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1401-L1404` → after: `L928-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L928-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L928-L1040) · [Before (L1401-L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1401-L1404)

```diff
-         })).catch((bh => {
-           console.error("Failed to get open custom lobbies", bh), hh && wb(!1)
-         }))), () => {
-           hh = !1
+         },
+         em = Ym(Om, xm);
+       for (const Xm of em)
+         for (const mm of Xm.arguments) ym(mm, 0);
+       if (gm.length > 0) {
+         const xm = Math.min(...gm.map((mm => mm.depth)));
+         return (0, nm.d)(mm, gm.flatMap((mm => mm.depth !== xm || mm.RK ? [] : [mm.edit])))
+       }
+       const Fm = em.flatMap((mm => {
+         const xm = mm.arguments.find((mm => Xm().isStringLiteral(mm) && mm.text === Qm));
+         return xm ? [cm(xm, am, Om)] : []
+       }));
+       return (0, nm.d)(mm, Fm)
+     }
+ 
+     function em(mm, xm, Qm) {
+ ... (97 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1406-L1414` → after: `L1042-L1107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1042-L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1042-L1107) · [Before (L1406-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1406-L1414)

```diff
-       }), [jh, Mh, Qb, Tb.showWorldsInsteadOfCustomLobbies, Tb.canCreateCustomLobbies, Dh]);
-       const wB = (0, Xh.useCallback)((async hh => {
-           try {
-             if (!ib) return;
-             ib.includes(hh) ? (Sb.c.unfavouriteLobby(Dh, hh), Yb(ib.filter((bh => bh !== hh)))) : (Sb.c.favouriteLobby(Dh, hh).catch((hh => {
-               console.error("Failed to favourite lobby", hh)
-             })), Yb([...ib, hh]))
-           } catch (bh) {
-             console.error("Failed to like lobby", bh)
+       return (0, nm.d)(mm, Om)
+     }
+ 
+     function rm(mm) {
+       return tm.flatMap((xm => Ym(mm, xm).flatMap((mm => mm.arguments.flatMap((xm => {
+         if (!Vm(mm, xm)) return [];
+         const Qm = Xm().isObjectLiteralExpression(xm) ? xm.properties.filter(Xm().isPropertyAssignment) : [];
+         return [{
+           value: xm,
+           texts: Qm.filter((mm => {
+             var xm;
+             return ["content", "subtitle"].includes(null !== (xm = (0, nm.m)(mm)) && void 0 !== xm ? xm : "")
+           }))
+         }]
+       }))))))
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1416-L1829` → after: `L1109-L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1109-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1109-L1134) · [Before (L1416-L1829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1416-L1829)

```diff
-         }), [Dh, ib]),
-         LB = (null === xb || void 0 === xb ? void 0 : xb.schematicId) === (0, jb.s)(Ah.gameNameWithVariation) ? xb : null,
-         pB = LB && (0, Ih.H)(Ah.gameNameWithVariation, (hh => zh(hh)), LB);
-       (0, sb.e)(LB && (0, Ih.y)(Ah.gameNameWithVariation, LB));
-       const IB = Jb.featureFlags.canUseCustomLobbies && !0 === Tb.canCreateCustomLobbies;
-       (0, Xh.useEffect)((() => {
-         IB && (0, zb.i)()
-       }), [IB]);
-       const SB = (0, Fh.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, Fh.jsx)(sh, {
-           gameNameWithVariation: Mh.gameNameWithVariation
-         })
-       });
-       return (0, Fh.jsx)(Fh.Fragment, {
-         children: (0, Fh.jsxs)("article", {
- ... (398 more removed lines; see GitHub link above)
+           const gm = Om.parent;
+           return !(!Xm().isCallExpression(gm) || gm.expression.getText(xm) !== Qm) && (Om === am ? !tm.includes(Qm) : Vm(gm, Om))
+         }(mm, am, xm)));
+       return ym ? (0, nm.d)(mm, Km.map((mm => ({
+         from: mm.parent.getStart(am),
+         to: mm.parent.getEnd(),
+         text: mm.getText(am)
+       })))) : mm
+     }
+     const Gm = new Map([
+       ["api.sendMessage", 1],
+       ["api.broadcastMessage", 0]
+     ]);
+ 
+     function fm(mm, xm) {
+       return Xm().isIdentifier(mm) ? mm.text === xm : mm.elements.some((mm => !Xm().isOmittedExpression(mm) && fm(mm.name, xm)))
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1833-L1836` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1138-L1139) · [Before (L1833-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1833-L1836)

```diff
-       let {
-         variation: bh,
-         isSelected: Bh,
-         children: Vh
+       const {
+         parent: xm
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1838-L1866` → after: `L1141-L1261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1141-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1141-L1261) · [Before (L1838-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1838-L1866)

```diff
-       const Rh = Mb.e[bh],
-         oh = (0, Oh.i)(bh, (0, Oh.k)(Rh)),
-         Wh = (0, kh.f)(oh),
-         Th = (0, vh.d)([(0, Oh.f)(bh, (0, Oh.b)(Rh))]);
-       return (0, Fh.jsxs)(xh.c, {
-         as: Fb.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, Ih.y)(bh),
-         replace: !0,
-         className: th()("GameInformationVariation", Zh.e, {
-           SelectedGameInformationVariation: Bh
-         }),
-         onClick: hh => {
-           if (!(0, qb.e)(hh)) return;
-           const Bh = (0, mh.r)(bh);
- ... (13 more removed lines; see GitHub link above)
+       return (Xm().isPropertyAccessExpression(xm) || Xm().isPropertyAssignment(xm) || Xm().isPropertySignature(xm) || Xm().isMethodSignature(xm) || Xm().isEnumMember(xm) || Xm().isMethodDeclaration(xm) || Xm().isPropertyDeclaration(xm) || Xm().isGetAccessorDeclaration(xm) || Xm() … [truncated]
+     }
+ 
+     function Nm(mm, xm, Qm, am) {
+       let Om, nm;
+       for (let Vm = mm; !Om; Vm = Vm.parent) {
+         if (Xm().isFunctionLike(Vm) || Xm().isSourceFile(Vm)) return;
+         const xm = Xm().isForStatement(Vm) || Xm().isForInStatement(Vm) || Xm().isForOfStatement(Vm) ? Vm.initializer : void 0;
+         if (void 0 !== xm && Xm().isVariableDeclarationList(xm) && xm.declarations.some((xm => fm(xm.name, mm.text))) || Xm().isCatchClause(Vm) && void 0 !== Vm.variableDeclaration && fm(Vm.variableDeclaration.name, mm.text)) return;
+         if (Xm().isBlock(Vm) || Xm().isCaseClause(Vm) || Xm().isDefaultClause(Vm)) {
+           const xm = hm(Vm.statements, mm.text);
+           if ("other" === xm || xm && !Xm().isBlock(Vm)) return;
+           xm && Xm().isBlock(Vm) && (Om = Vm, nm = xm)
+         }
+       }
+       const gm = nm;
+ ... (105 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1869` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1264) · [Before (L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1869)

```diff
-   10673: (hh, bh, Bh) => {
+   55324: (mm, xm, Qm) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1871-L1872` → after: `L1266-L1272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1266-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1266-L1272) · [Before (L1871-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1871-L1872)

```diff
-       e: () => Zh,
-       f: () => Rh
+       d: () => Rm,
+       f: () => mx,
+       j: () => Xx,
+       n: () => Qx,
+       r: () => ax,
+       s: () => xx,
+       v: () => Cm
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1874-L1878` → after: `L1274-L1323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1274-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1274-L1323) · [Before (L1874-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1874-L1878)

```diff
-     var xh = Bh(8428);
-     const Vh = "#35436e",
-       kh = 3,
-       Oh = "#35436e",
-       vh = 4.5;
+     var am = Qm(729),
+       Xm = Qm(55175),
+       Om = Qm.n(Xm),
+       nm = Qm(55272),
+       gm = Qm(55280),
+       Ym = Qm(55264),
+       cm = Qm(898);
+     const Km = "inbuiltLevel",
+       ym = new Set(["magnitude", "strength", "power", "potency"]),
+       em = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
+ 
+     function Fm(mm) {
+       const xm = void 0 !== mm && Om().isNumericLiteral(mm) ? Number(mm.text) : 0;
+       return Number.isInteger(xm) && xm >= 1 && xm <= cm.e
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1881` → after: `L1326-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1326-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1326-L1328) · [Before (L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1881)

```diff
-       return nh(hh, Vh, kh)
+       const [xm, Qm, am] = (0, tm.e)(4 === mm.length ? mm.replace(/[^#]/g, "$&$&") : mm), Xm = Math.max(xm, Qm, am), Om = Xm - Math.min(xm, Qm, am);
+       if (Om < Zm) return;
+       return (60 * (Xm === xm ? (Qm - am) / Om : Xm === Qm ? (am - xm) / Om + 2 : (xm - Qm) / Om + 4) + 360) % 360
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1884-L1885` → after: `L18628-L18634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18628-L18634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18628-L18634) · [Before (L1884-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1884-L1885)

```diff
-     function Rh(hh) {
-       return nh(hh, Oh, vh)
+   function tm(mm) {
+     if ("custom" !== mm.provider) return !0;
+     try {
+       var xm;
+       return new URL(null !== (xm = mm.baseUrl) && void 0 !== xm ? xm : "").protocol.startsWith("http")
+     } catch {
+       return !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1888-L1900` → after: `L18638-L18642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18638-L18642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18638-L18642) · [Before (L1888-L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1888-L1900)

```diff
-     function nh(hh, bh, Bh) {
-       const Vh = oh((0, xh.e)(bh)),
-         kh = hh => {
-           return bh = oh(hh), xh = Vh, (Math.max(bh, xh) + .05) / (Math.min(bh, xh) + .05) >= Bh;
-           var bh, xh
-         },
-         Oh = (0, xh.e)(hh);
-       if (kh(Oh)) return hh;
-       for (let vh = 5; vh < 100; vh += 5) {
-         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
-         if (kh(hh)) return (0, xh.f)(hh)
-       }
-       return "#ffffff"
+   function Jm(mm) {
+     try {
+       return "undefined" === typeof window ? null : window[mm]
+     } catch (xm) {
+       return console.warn(`AI Helper: no ${mm}`, xm), null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1902-L1908` → after: `L18644-L18657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18644-L18657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18644-L18657) · [Before (L1902-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1902-L1908)

```diff
- 
-     function oh(hh) {
-       const [bh, Bh, xh] = hh.map((hh => {
-         const bh = hh / 255;
-         return bh <= .03928 ? bh / 12.92 : ((bh + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * bh + .7152 * Bh + .0722 * xh
+   }
+   const Am = new class {
+     constructor(mm, xm) {
+       var Qm;
+       this.session = mm, this.local = xm, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), () => {
+         this.listeners.delete(mm)
+       });
+       for (const Om of [mm, xm]) null !== Om && void 0 !== Om && Om.getItem(Dm) && !this.read(Om) && Om.removeItem(Dm);
+       const am = this.read(mm),
+         Xm = this.read(xm);
+       this.state = null !== am && void 0 !== am && am.remember ? null !== Xm && void 0 !== Xm && Xm.remember ? Xm : {
+         ...am,
+         remember: !1
+       } : null !== (Qm = null !== am && void 0 !== am ? am : Xm) && void 0 !== Qm ? Qm : um, this.ownsRemembered = this.state.remember && null !== Xm
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1910-L1969` → after: `L18659-L18713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18659-L18713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18659-L18713) · [Before (L1910-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1910-L1969)

```diff
-   },
-   10168: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => mh
-     });
-     var xh = Bh(52),
-       Vh = Bh(1924),
-       kh = Bh(1965),
-       Oh = Bh(3026),
-       vh = Bh(1388),
-       Zh = Bh(1937),
-       Rh = Bh(1815),
-       nh = Bh(1835),
-       oh = Bh(1326),
-       Wh = Bh.n(oh),
-       Th = Bh(10163),
- ... (44 more removed lines; see GitHub link above)
+     nextUsedAt() {
+       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     }
+     activeKey() {
+       const mm = this.state.selected,
+         xm = mm ? this.state.keys.find((xm => xm.id === mm.keyId)) : void 0,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.models.find((xm => xm.id === (null === mm || void 0 === mm ? void 0 : mm.modelId)));
+       return xm && Qm ? {
+         ...xm,
+         model: Qm
+       } : null
+     }
+     addKey(mm, xm, Qm) {
+       var am, Xm, Om;
+       const nm = this.state.keys.find((xm => "custom" === xm.provider && xm.baseUrl === mm.baseUrl)),
+         gm = "custom" !== mm.provider ? mm.provider : null !== (am = null === nm || void 0 === nm ? void 0 : nm.id) && void 0 !== am ? am : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+ ... (39 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1972-L1983` → after: `L18716-L18725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18716-L18725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18716-L18725) · [Before (L1972-L1983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1972-L1983)

```diff
-     var fh = Bh(1467),
-       Xh = Bh(1804),
-       Kh = Bh(1569);
- 
-     function mh(hh) {
-       Xh.NotificationProvider.showCustomPopup({
-         body: () => (0, Hh.jsx)(wh, {
-           ...hh
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
+     select(mm) {
+       const xm = this.nextUsedAt(),
+         Qm = null === mm ? this.state.keys : this.state.keys.map((Qm => Qm.id === mm.keyId ? {
+           ...Qm,
+           usedAt: xm,
+           usedModelId: mm.modelId
+         } : Qm));
+       this.update({
+         keys: Qm,
+         selected: mm
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1986-L2001` → after: `L18728-L18768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18728-L18768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18728-L18768) · [Before (L1986-L2001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L1986-L2001)

```diff
- 
-     function wh(hh) {
-       let {
-         schematicId: bh,
-         canOverride: Bh,
-         onApprovalChanged: oh
-       } = hh;
-       const {
-         t: Wh
-       } = (0, fh.D)(), {
-         userContext: Th
-       } = (0, vh.e)(), Xh = (0, Oh.b)(), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(null), [ih, Yh] = (0, xh.useState)(!1), Qh = (0, xh.useCallback)((() => {
-         Ch(null), kh.c.getGameApprovalInfo(Th, bh).then((hh => {
-           Xh.current && wh(hh)
-         })).catch((hh => {
-           console.error("Failed to get game approval info", hh), Xh.current && Ch(Wh("studio:approvalLoadFailed"))
+     refreshModels(mm, xm, Qm) {
+       const am = this.state.keys.find((xm => xm.id === mm));
+       if (!am || Qm && (am.key !== Qm.key || am.baseUrl !== Qm.baseUrl)) return !1;
+       const Xm = [...xm.map((mm => {
+           const xm = am.models.find((xm => xm.id === mm.id));
+           return {
+             ...mm,
+             ...!1 === (null === xm || void 0 === xm ? void 0 : xm.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== xm && void 0 !== xm && xm.typed ? {
+               typed: !0
+             } : {}
+           }
+         })), ...am.models.filter((mm => mm.typed && !xm.some((xm => xm.id === mm.id))))],
+         Om = this.state.selected,
+ ... (25 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2080-L2174` → after: `L18772-L18794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18772-L18794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18772-L18794) · [Before (L2080-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2080-L2174)

```diff
-   },
-   10163: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => vh,
-       f: () => Oh
-     });
-     var xh = Bh(133),
-       Vh = Bh(1467);
-     const kh = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- ... (79 more removed lines; see GitHub link above)
+     removeKey(mm) {
+       var xm;
+       const Qm = this.state,
+         am = Qm.keys.findIndex((xm => xm.id === mm)),
+         Xm = Qm.keys[am];
+       if (!Xm) return () => {};
+       const Om = Qm.keys.filter((xm => xm.id !== mm)),
+         nm = (null === (xm = Qm.selected) || void 0 === xm ? void 0 : xm.keyId) === mm ? null : Qm.selected;
+       return this.update({
+         keys: Om,
+         selected: nm,
+         remember: Om.length > 0 && Qm.remember
+       }), () => {
+         var xm;
+         if (this.state.keys.some((mm => Pm(mm, Xm)))) return;
+         const Om = [...this.state.keys];
+ ... (7 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2177-L2179` → after: `L18797-L18798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18797-L18798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18797-L18798) · [Before (L2177-L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2177-L2179)

```diff
- 
-     function vh(hh) {
-       return null === hh.manualOverride && hh.rows.some((hh => "reportHold" === hh.kind && !hh.passed))
+     removeAll() {
+       this.update(um), this.local && null !== this.local.getItem(Dm) && (this.local.setItem(Dm, JSON.stringify(um)), this.local.removeItem(Dm))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2181-L2232` → after: `L18800-L18807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18800-L18807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18800-L18807) · [Before (L2181-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2181-L2232)

```diff
-   },
-   13702: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => fh,
-       g: () => Xh
-     });
-     var xh = Bh(395),
-       Vh = Bh(889),
-       kh = Bh(128),
-       Oh = Bh(1305),
-       vh = Bh(734),
-       Zh = Bh(2639),
-       Rh = Bh(3138),
-       nh = Bh(1965),
-       oh = Bh(1804),
-       Wh = Bh(1391),
- ... (36 more removed lines; see GitHub link above)
+     setRemember(mm) {
+       var xm;
+       const Qm = mm && !this.ownsRemembered ? this.read(this.local) : null,
+         am = (null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.keys) && void 0 !== xm ? xm : []).filter((mm => this.state.keys.every((xm => !Pm(xm, mm)))));
+       this.update({
+         remember: mm,
+         keys: [...am, ...this.state.keys]
+       })
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2234-L2238` → after: `L18809-L18816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18809-L18816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18809-L18816) · [Before (L2234-L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2234-L2238)

```diff
- 
-     function Xh(hh, bh) {
-       !0 !== (null === bh || void 0 === bh ? void 0 : bh.takenDown) ? lh(hh, hh("general:cantJoinThisGame"), Vh.e.customGameTakenDown.text) : mh(hh, "lock", hh("studio:gameTakenDownTitle", {
-         game: bh.name
-       }), hh("studio:viewInStudio"), bh.schematicId)
+     otherTabChanged(mm) {
+       var xm;
+       if (!this.state.remember) return;
+       const Qm = mm ? this.parse(mm) : null;
+       Qm ? (this.state = Qm, this.ownsRemembered = Qm.remember) : (this.ownsRemembered = !1, this.state = {
+         ...this.state,
+         remember: !1
+       }), null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, JSON.stringify(this.state)), this.notify()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2240-L2242` → after: `L18818-L18819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18818-L18819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18818-L18819) · [Before (L2240-L2242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2240-L2242)

```diff
- 
-     function Kh() {
-       return (0, kh.s)(Zh.gameBridge.latest("connectedGame").gameNameWithVariation)
+     notify() {
+       for (const mm of this.listeners) mm()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2244-L2250` → after: `L18821-L18835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18821-L18835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18821-L18835) · [Before (L2244-L2250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2244-L2250)

```diff
-     async function mh(hh, bh, Bh, xh, Vh) {
-       !0 === await oh.NotificationProvider.showPromptPopup({
-         icon: bh,
-         title: Bh,
-         confirmText: xh,
-         cancelText: hh("general:cancel")
-       }).getResult() && (0, Hh.navigatePreserveSearch)((0, th.l)((0, Oh.e)(Vh), "manage"))
+     update(mm) {
+       var xm;
+       this.state = {
+         ...this.state,
+         ...mm
+       };
+       const Qm = JSON.stringify(this.state);
+       var am;
+       if (null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, Qm), this.state.remember && this.state.keys.length > 0) null === (am = this.local) || void 0 === am || am.setItem(Dm, Qm), this.ownsRemembered = !0;
+       else if (this.ownsRemembered) {
+         var Xm, Om;
+         if (0 === this.state.keys.length) null === (Om = this.local) || void 0 === Om || Om.setItem(Dm, JSON.stringify(um));
+         null === (Xm = this.local) || void 0 === Xm || Xm.removeItem(Dm), this.ownsRemembered = !1
+       }
+       this.notify()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2252` → after: `L18837-L18841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18837-L18841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18837-L18841) · [Before (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2252)

```diff
-     async function wh(hh) {
+     read(mm) {
+       const xm = null === mm || void 0 === mm ? void 0 : mm.getItem(Dm);
+       return xm ? this.parse(xm) : null
+     }
+     parse(mm) {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2254` → after: `L18843-L18847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18843-L18847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18843-L18847) · [Before (L2254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2254)

```diff
-         return await nh.c.getGame(await Wh.userContextManager.getCurrentUserContext(), hh, !0)
+         const xm = {
+           ...um,
+           ...JSON.parse(mm)
+         };
+         return Array.isArray(xm.keys) && xm.keys.every(tm) ? xm : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2256` → after: `L18849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18849) · [Before (L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2256)

```diff
-         return (0, nh.f)(bh) || console.error(`Failed to get game ${hh}`, bh), null
+         return console.warn("AI Helper: saved keys couldn't be read", xm instanceof Error ? xm.name : "error"), null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2260-L2267` → after: `L18854-L18878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18854-L18878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18854-L18878) · [Before (L2260-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2260-L2267)

```diff
-     function lh(hh, bh, Bh) {
-       oh.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: bh,
-         subtitle: Bh,
-         confirmText: hh("general:ok"),
-         cancelText: ""
-       })
+   function Zm() {
+     const mm = function() {
+         const [mm, xm] = (0, am.useState)(Am.getState);
+         return (0, am.useEffect)((() => (xm(Am.getState()), Am.subscribe((() => {
+           xm(Am.getState())
+         })))), []), mm
+       }(),
+       xm = Am.activeKey();
+     return {
+       ...mm,
+       active: xm,
+       isSelected: Qm => {
+         return (am = xm ? mm.selected : null) === (Xm = Qm) || null !== am && null !== Xm && am.keyId === Xm.keyId && am.modelId === Xm.modelId;
+         var am, Xm
+       },
+       select: mm => {
+ ... (9 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2269-L2272` → after: `L18880-L18894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18880-L18894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18880-L18894) · [Before (L2269-L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2269-L2272)

```diff
-   },
-   8428: (hh, bh, Bh) => {
-     function xh(hh) {
-       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+   }
+   async function km(mm, xm) {
+     var Qm;
+     let {
+       provider: am,
+       key: Xm,
+       baseUrl: nm,
+       modelName: gm
+     } = mm;
+     const Ym = null !== (Qm = null === gm || void 0 === gm ? void 0 : gm.trim()) && void 0 !== Qm ? Qm : "";
+     let cm = [];
+     try {
+       cm = (await em(am, Xm, nm).check(xm)).models
+     } catch (Km) {
+       if (!("custom" === am && Km instanceof Om.c && ("failed" === Km.problem || "noModel" === Km.problem))) throw Km
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2274-L2276` → after: `L18896-L18943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18896-L18943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18896-L18943) · [Before (L2274-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2274-L2276)

```diff
- 
-     function Vh(hh) {
-       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+     if (null !== xm && void 0 !== xm && xm.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+     return "" !== Ym ? [{
+       ...(0, Fm.h)(am, Ym, cm),
+       typed: !0
+     }] : (0, Fm.i)(am, cm)
+   }
+   "undefined" !== typeof window && window.addEventListener("storage", (mm => {
+     mm.storageArea === Jm("localStorage") && mm.key === Dm && Am.otherTabChanged(mm.newValue)
+   }));
+   const om = 2e4;
+   async function Sm(mm, xm) {
+     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+     const am = em(mm.provider, mm.key, mm.baseUrl);
+     let Xm = {
+       ...Qm,
+       callFormat: mm.model.callFormat,
+ ... (32 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2278-L2294` → after: `L18945-L18957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18945-L18957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18945-L18957) · [Before (L2278-L2294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2278-L2294)

```diff
-     Bh.d(bh, {
-       e: () => Vh,
-       f: () => xh
-     })
-   },
-   13696: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => kh,
-       e: () => Zh,
-       i: () => Oh,
-       j: () => nh,
-       m: () => oh,
-       o: () => Th,
-       p: () => Wh
-     });
-     var xh = Bh(889),
- ... (1 more removed lines; see GitHub link above)
+     var cm, Km, ym
+   }
+ }, 10248: (mm, xm, Qm) => {
+   Qm.d(xm, {
+     b: () => ym,
+     d: () => nm,
+     e: () => gm
+   });
+   Qm(10243);
+   var am = Qm(54),
+     Xm = Qm(8487),
+     Om = Qm(1375);
+   const nm = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2296-L2298` → after: `L18959-L18961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18959-L18961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18959-L18961) · [Before (L2296-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2296-L2298)

```diff
-     function kh(hh) {
-       return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
-     }
+   function gm(mm, xm) {
+     return mm === xm ? mm : `${mm} (${xm})`
+   }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2300-L2301` → after: `L18963-L18975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18963-L18975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18963-L18975) · [Before (L2300-L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2300-L2301)

```diff
-     function Oh(hh) {
-       return "object" === typeof hh && null !== hh ? hh.code : void 0
+   function Ym(mm) {
+     const xm = [];
+     let Qm = 0;
+     for (const am of mm.matchAll(nm)) {
+       am.index > Qm && xm.push(mm.slice(Qm, am.index));
+       const [, Xm, nm, Ym, cm, Km, ym] = am;
+       void 0 !== Xm ? xm.push(gm(Xm, nm)) : void 0 !== Ym || void 0 !== cm ? xm.push((0, Om.jsx)("strong", {
+         children: null !== Ym && void 0 !== Ym ? Ym : cm
+       }, am.index)) : void 0 !== Km ? xm.push((0, Om.jsx)("em", {
+         children: Km
+       }, am.index)) : xm.push((0, Om.jsx)("code", {
+         children: ym
+       }, am.index)), Qm = am.index + am[0].length
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2303` → after: `L18977-L18978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18977-L18978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18977-L18978) · [Before (L2303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2303)

```diff
-     const vh = new Set([xh.e.failedConnectionArgs.code, xh.e.failedConnectionArgs2.code, xh.e.failedConnectionArgs4.code, xh.e.failedConnectionArgs5.code]);
+     return Qm < mm.length && xm.push(mm.slice(Qm)), xm
+   }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2305-L2308` → after: `L18980-L18991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18980-L18991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18980-L18991) · [Before (L2305-L2308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2305-L2308)

```diff
-     function Zh(hh) {
-       return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
-     }
-     let Rh = 0;
+   function cm(mm, xm) {
+     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+     const am = mm.map(((mm, xm) => (0, Om.jsxs)("li", {
+       children: [Ym(mm.text), mm.children.length > 0 && cm(mm.children, !1)]
+     }, xm)));
+     return xm ? (0, Om.jsx)("ol", {
+       start: Qm,
+       children: am
+     }) : (0, Om.jsx)("ul", {
+       children: am
+     })
+   }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2310-L2311` → after: `L18993-L19040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18993-L19040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18993-L19040) · [Before (L2310-L2311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2310-L2311)

```diff
-     function nh() {
-       return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+   function Km(mm, xm) {
+     switch (mm.kind) {
+       case "heading":
+         return mm.level <= 2 ? (0, Om.jsx)("h3", {
+           children: Ym(mm.text)
+         }, xm) : (0, Om.jsx)("h4", {
+           children: Ym(mm.text)
+         }, xm);
+       case "paragraph":
+         return (0, Om.jsx)("p", {
+           children: Ym(mm.text)
+         }, xm);
+       case "list":
+         return (0, Om.jsx)(am.Fragment, {
+           children: cm(mm.items, mm.ordered)
+         }, xm);
+ ... (32 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2314-L2317` → after: `L19044-L19076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19044-L19076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19044-L19076) · [Before (L2314-L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2314-L2317)

```diff
-     function oh(hh) {
-       var bh;
-       return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
-     }
+   function ym(mm) {
+     let {
+       markdown: xm
+     } = mm, Qm = 0;
+     return (0, Om.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, Xm.w)(xm).map(((mm, xm) => {
+         if ("list" !== mm.kind || !mm.ordered) return Qm = 0, Km(mm, xm);
+         const Xm = Qm + 1;
+         return Qm += mm.items.length, (0, Om.jsx)(am.Fragment, {
+           children: cm(mm.items, !0, Xm)
+         }, xm)
+       }))
+     })
+   }
+ }, 8560: (mm, xm, Qm) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2319-L2334` → after: `L19078-L19080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19078-L19080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19078-L19080) · [Before (L2319-L2334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2319-L2334)

```diff
-     function Wh(hh) {
-       return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Th = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   13929: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh
-     });
-     let xh = null,
-       Vh = null;
+   function gm(mm, xm) {
+     return `${mm.url}${encodeURIComponent(xm.toWellFormed())}`
+   }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2336-L2339` → after: `L19082-L19089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19082-L19089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19082-L19089) · [Before (L2336-L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2336-L2339)

```diff
-     function kh() {
-       return xh ??= Promise.all([Bh.e(312), Bh.e(1)]).then((() => Bh(44935))).then((hh => (Vh = hh, hh)), (hh => {
-         throw xh = null, hh
-       })), xh
+   function Ym(mm) {
+     const xm = gm(Xm, mm);
+     return xm.length <= 3e4 ? {
+       url: xm,
+       sendsPrompt: !0
+     } : {
+       url: new URL(Xm.url).origin,
+       sendsPrompt: !1
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2341-L2393` → after: `L19091-L19095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19091-L19095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19091-L19095) · [Before (L2341-L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2341-L2393)

```diff
-   },
-   13974: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh,
-       g: () => xh
-     });
-     const xh = "skyblockSkills",
-       Vh = "skills_test_gym"
-   },
-   8533: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       B: () => Hh,
-       C: () => th,
-       D: () => kh,
-       E: () => vh,
-       H: () => Rh,
- ... (37 more removed lines; see GitHub link above)
+   }
+ }, 8563: (mm, xm, Qm) => {
+   function am(mm) {
+     return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
+   }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2395-L2397` → after: `L19097-L19117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19097-L19117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19097-L19117) · [Before (L2395-L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2395-L2397)

```diff
-     function Hh(hh) {
-       return nh.includes(hh)
-     }
+   function Xm(mm) {
+     return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
+   }
+   Qm.d(xm, {
+     e: () => Xm,
+     g: () => am
+   })
+ }, 55391: (mm, xm, Qm) => {
+   Qm.d(xm, {
+     c: () => Km,
+     e: () => gm,
+     h: () => Xm,
+     i: () => am,
+     j: () => cm
+   });
+   const am = 10,
+ ... (5 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2399-L2426` → after: `L19119-L19121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19119-L19121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19119-L19121) · [Before (L2399-L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/130.js#L2399-L2426)

```diff
-     function th(hh) {
-       return oh.includes(hh)
-     }
-     const fh = ["global", "perLobby", "none"]
-   },
-   13937: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
-   },
-   13945: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
-   },
-   13954: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9 … [truncated]
-   },
-   10038: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
- ... (12 more removed lines; see GitHub link above)
+   function cm(mm) {
+     var xm, Qm, am, Xm, cm, Km, ym;
+     return mm.messages.length > nm || mm.messages.some((mm => mm.content.length > gm)) || (null !== (xm = null === (Qm = mm.toolsJson) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) > Ym || (null !== (am = null === (Xm = mm.request) || void 0 === Xm ? void 0 :  … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131];
+ export const ids = [131, 151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   10654: (hh, bh, Bh) => {
+   13907: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L6-L10)

```diff
-       d: () => th,
-       e: () => fh,
-       g: () => mh,
-       h: () => Hh,
-       k: () => Xh
+       e: () => Jm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L8-L10) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L12)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1523),
+       Xm = Qm(1346),
+       Om = Qm(1349),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L14-L22` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L12-L24) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L14-L22)

```diff
-       kh = Bh(1467),
-       Oh = Bh(2706),
-       vh = Bh(1835),
-       Zh = Bh(3636),
-       Rh = Bh(2601),
-       nh = Bh(10657),
-       oh = Bh(10666),
-       Wh = Bh(10673),
-       Th = Bh(1364);
+       gm = Qm(54),
+       Ym = Qm(1994),
+       cm = Qm(5862),
+       Km = Qm(1469),
+       ym = Qm(3400),
+       em = Qm(1949),
+       Fm = Qm(3392),
+       bm = Qm(5508),
+       Vm = Qm(5911),
+       Dm = Qm(1394),
+       um = Qm(1375);
+     const Pm = 15e3,
+       tm = 2500;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L27-L28` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L29-L31) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L27-L28)

```diff
-         report: Bh,
-         group: xh
+         eventName: Qm,
+         inPlace: Om = !1,
+         children: Jm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L30-L38` → after: `L33-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L33-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L33-L241) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L30-L38)

```diff
-       const Vh = null === (bh = Bh.teamLabels) || void 0 === bh ? void 0 : bh[xh.team];
-       return (0, Th.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === xh.colour ? void 0 : (0, Wh.e)(xh.colour)
-         },
-         children: [void 0 !== Vh && (0, Th.jsx)(Rh.c, {
-           text: Vh
-         }), void 0 === Vh && xh.team]
+       const {
+         t: Zm
+       } = (0, Km.A)(), km = Xm.f[Qm], [om, Sm] = (0, gm.useState)((() => Date.now() >= km.endsAt.getTime())), [Tm, rm] = (0, gm.useState)("overall"), dm = function(mm, xm) {
+         const {
+           userContext: Qm,
+           isUserContextUpdating: am
+         } = (0, Dm.d)(), Xm = `${mm}:${xm}`, [Om, nm] = (0, gm.useState)({
+           requestKey: Xm,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, gm.useEffect)((() => {
+           if (am) return;
+           let Om, gm = !1;
+           const cm = async () => {
+ ... (193 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L44` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L247-L248) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L44)

```diff
-         row: bh
+         event: xm,
+         progress: Qm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L252-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L252-L290) · [Before (L48-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L48-L52)

```diff
-       } = (0, kh.D)();
-       return bh.isMvp || bh.isSvp ? (0, Th.jsx)("span", {
-         className: Vh()("PostMatchTag", bh.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: Bh(bh.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, Km.A)(), Xm = null !== Qm && xm.prizeGoals.some(((mm, xm) => Qm[xm] >= mm.target));
+       let Om = 1 === xm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Xm && (Om = "gameEvents:prizeEarned"), (0, um.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, um.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: am(Om)
+         }), (0, um.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: xm.prizeGoals.map(((mm, xm) => {
+             const Xm = null === Qm ? null : Math.min(Qm[xm], mm.target);
+             return (0, um.jsxs)(gm.Fragment, {
+               children: [xm > 0 && (0, um.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: am("gameEvents:goalsOr")
+               }), (0, um.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L333) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L57)

```diff
-         row: bh
+         gameNameWithVariation: xm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L59-L64` → after: `L335-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L335-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L335-L425) · [Before (L59-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L59-L64)

```diff
-       const {
-         t: Bh
-       } = (0, kh.D)();
-       return !0 !== bh.left ? null : (0, Th.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: Bh("postMatch:left")
+       const Qm = (0, sm.z)(xm),
+         [am, Xm] = (0, um.useState)(null);
+       if ((0, um.useEffect)((() => {
+           if (!Qm) return;
+           let mm = !0;
+           return Promise.all([(0, Gm.g)(Qm), (0, hm.c)()]).then((xm => {
+             let [Qm] = xm;
+             mm && Xm(Qm)
+           })).catch((mm => {
+             console.error(`Failed to load the page copy for ${Qm.name}`, mm)
+           })), () => {
+             mm = !1
+           }
+         }), [Qm]), !Qm || !am || am.name !== Qm.name) return null;
+       const Om = (0, Gm.c)(am),
+         nm = new Set((0, fm.e)((0, Um.p)()).map((mm => (0, sm.t)(mm)))),
+ ... (75 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L70` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L596) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L70)

```diff
-         row: bh
+         icon: xm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L72-L78` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L598-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L598-L602) · [Before (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L72-L78)

```diff
-       const {
-         t: Bh
-       } = (0, kh.D)();
-       return bh.isViewer ? (0, Th.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: Bh("postMatch:you")
-       }) : null
+       return Object.hasOwn(cx, xm) ? (0, wm.jsx)(Vx, {
+         icon: xm
+       }, xm) : (0, wm.jsx)(Dx, {
+         url: vx[xm]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L84-L85` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L607) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L84-L85)

```diff
-         view: bh,
-         lobbyOutfits: Bh
+         icon: xm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L87-L109` → after: `L609-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L609-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L609-L642) · [Before (L87-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L87-L109)

```diff
-       const xh = bh.groups.flatMap((hh => {
-         if (bh.report.teams || hh.rows.length <= Kh) return [{
-           key: hh.team,
-           group: hh
-         }];
-         const Bh = Math.ceil(hh.rows.length / 2);
-         return [{
-           key: `${hh.team}-1`,
-           group: {
-             ...hh,
-             rows: hh.rows.slice(0, Bh)
-           }
-         }, {
-           key: `${hh.team}-2`,
-           group: {
-             ...hh,
- ... (7 more removed lines; see GitHub link above)
+       const [Qm, am] = (0, um.useState)(null), [Xm, Om] = (0, um.useState)(!1);
+       return (0, um.useEffect)((() => {
+         let mm = !0;
+         return function(mm) {
+           let xm = ex.get(mm);
+           return void 0 === xm && (xm = (0, Rm.e)().then((xm => {
+             let {
+               drawBlockIcon: Qm
+             } = xm;
+             return Qm(mm, Kx, yx, (() => cx[mm]))
+           })).then((mm => mm.toDataURL())), ex.set(mm, xm), xm.catch((() => {
+             ex.delete(mm)
+           }))), xm
+         }(xm).then((xm => {
+           mm && am(xm)
+         }), (Qm => {
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L111-L115` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L644-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L644-L647) · [Before (L111-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L111-L115)

```diff
-         children: xh.map((hh => (0, Th.jsx)(wh, {
-           view: bh,
-           group: hh.group,
-           lobbyOutfits: Bh
-         }, hh.key)))
+         style: void 0 === xm ? void 0 : {
+           backgroundImage: `url("${xm}")`
+         },
+         "aria-hidden": "true"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L122-L124` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L653-L654) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L122-L124)

```diff
-         view: Bh,
-         group: xh,
-         lobbyOutfits: Rh
+         name: xm,
+         color: Qm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L126-L133` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L656-L659) · [Before (L126-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L126-L133)

```diff
-       const {
-         t: Wh
-       } = (0, kh.D)(), Kh = (0, Oh.f)("players", nh.d), mh = Rh ? Kh : nh.d, {
-         columns: wh
-       } = Bh.report, lh = !Bh.report.teams;
-       return (0, Th.jsxs)("table", {
-         className: Vh()("PostMatchTable", {
-           Won: xh.won
+       const am = xm === Fx;
+       return (0, wm.jsx)("span", {
+         className: Vm()("RankedTierName", {
+           RankedTierNameTop: am
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L135-L136` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L661-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L661-L662) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (bh = xh.colour) && void 0 !== bh ? bh : void 0
+         style: am ? void 0 : {
+           color: (0, Cm.g)(Qm)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L138-L148` → after: `L664-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L664-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L664-L696) · [Before (L138-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L138-L148)

```diff
-         children: [(0, Th.jsx)("thead", {
-           children: (0, Th.jsxs)("tr", {
-             children: [(0, Th.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [lh && Wh("postMatch:player"), !lh && (0, Th.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, Th.jsx)(Hh, {
-                   report: Bh.report,
-                   group: xh
-                 }), xh.won && (0, Th.jsx)(vh.b, {
-                   name: "trophy"
+         children: xm
+       })
+     }
+     var Px = Qm(1805),
+       tx = Qm(1577);
+ 
+     function Jx(mm) {
+       let {
+         min: xm,
+         max: Qm
+       } = mm;
+       return Qm === 1 / 0 ? `${xm}+` : `${xm}\u2013${Qm-1}`
+     }
+ 
+     function Ax() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L155-L186` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L699-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L699-L726) · [Before (L155-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L155-L186)

```diff
-             }, hh.key)))]
-           })
-         }), (0, Th.jsx)("tbody", {
-           children: xh.rows.map((hh => {
-             const bh = (0, nh.q)(hh, mh.byId);
-             return (0, Th.jsxs)("tr", {
-               className: Vh()({
-                 IsLocal: hh.isLocal,
-                 Won: hh.won,
-                 Left: !0 === hh.left
-               }),
-               children: [(0, Th.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, Th.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [lh && (0, Th.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, wm.jsx)("tbody", {
+               children: Mm().reverse().map((mm => (0, wm.jsxs)("tr", {
+                 children: [(0, wm.jsx)("th", {
+                   scope: "row",
+                   children: (0, wm.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, wm.jsx)(bx, {
+                       icon: mm.icon
+                     }), (0, wm.jsx)(ux, {
+                       name: mm.name,
+                       color: mm.color
+                     })]
+                   })
+                 }), (0, wm.jsxs)("td", {
+                   children: [(0, wm.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L188-L196` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L728-L731) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L188-L196)

```diff
-                 })
-               }), wh.map((bh => {
-                 var Bh;
-                 return (0, Th.jsx)("td", {
-                   children: null !== (Bh = hh.stats[bh.key]) && void 0 !== Bh ? Bh : 0
-                 }, bh.key)
-               }))]
-             }, hh.index)
-           }))
+                 })]
+               }, mm.name)))
+             })]
+           })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L200-L208` → after: `L735-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L735-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L735-L747) · [Before (L200-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L200-L208)

```diff
-   },
-   10666: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Zh
-     });
-     var xh = Bh(1835),
-       Vh = Bh(2802),
-       kh = Bh(2601),
-       Oh = Bh(1364);
+     let Zx = !1;
+ 
+     function kx() {
+       if (Zx) return;
+       Zx = !0;
+       Px.NotificationProvider.showCustomPopup({
+         body: (0, wm.jsx)(Ax, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         Zx = !1
+       }))
+     }
+     const ox = lm();
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L211-L224` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L750-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L750-L756) · [Before (L211-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L211-L224)

```diff
-       let {
-         column: bh
-       } = hh;
-       const Bh = bh.icon;
-       return void 0 === Bh ? null : "item" in Bh ? (0, Oh.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, Oh.jsx)(Vh.e, {
-           itemName: Bh.item,
-           amount: 0
-         })
-       }) : (0, Oh.jsx)(xh.b, {
-         className: "PostMatchStatIcon",
-         name: Bh.icon
-       })
+       return `rankedStandingLines:${mm}`
+     }
+ 
+     function Tx(mm, xm) {
+       try {
+         localStorage.setItem(Sx(mm), String(xm))
+       } catch {}
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L229` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L762) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L229)

```diff
-         column: bh
+         standing: Qm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L232-L234` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L773-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L773-L776) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, Oh.jsx)(vh, {
-           column: bh
+         className: "RankedStanding",
+         children: [(0, wm.jsx)(Lm.d, {
+           name: "pc" === Qm.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L236-L239` → after: `L778-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L778-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L778-L789) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, Oh.jsx)(kh.c, {
-             text: bh.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === Qm.inputClass ? am("homePage:rankedOnPc") : am("homePage:rankedOnPhone")
+         }), Xm && (0, wm.jsx)(bx, {
+           icon: Xm.icon
+         }), null !== Qm.tierName && null !== Qm.tierColor ? (0, wm.jsx)(ux, {
+           name: Qm.tierName,
+           color: Qm.tierColor
+         }) : (0, wm.jsx)("span", {
+           children: am("homePage:rankedUnranked")
+         }), (0, wm.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (xm = Qm.mmr) && void 0 !== xm ? xm : `${Math.min(Qm.gamesPlayed,Em)}/${Em}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L264-L265` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L796) · [Before (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L264-L265)

```diff
-         view: bh,
-         lobbyOutfits: Bh
+         gameNameWithVariation: xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L267-L276` → after: `L798-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L798-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L798-L852) · [Before (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L267-L276)

```diff
-       const kh = (0, vh.f)("players", oh.d),
-         th = Bh ? kh : oh.d,
-         fh = bh.advanced,
-         [Xh, Kh] = (0, Vh.useState)((() => new Set)),
-         mh = bh.groups.flatMap((hh => hh.rows)),
-         wh = (0, Vh.useRef)(null),
-         {
-           after: lh
-         } = (0, Th.k)(wh, "x");
-       return (0, Hh.jsx)("div", {
+       const {
+         t: Qm
+       } = (0, cm.A)(), {
+         userContext: am,
+         isUserContextUpdating: Xm
+       } = (0, Zm.d)(), Om = (0, im.ob)(xm), nm = (0, im.qb)(xm) === Wm && function(mm) {
+         return jm.includes(mm)
+       }(Om), [gm, Ym] = (0, um.useState)(null), Km = `${am.getPlayerName()}|${xm}`;
+       (0, um.useEffect)((() => {
+         let mm = !0;
+         return nm && !Xm && async function(mm, xm) {
+           try {
+             const Qm = await (0, zm.postJsonWithMetricsCookiesAndJsonResponse)(`${qm.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: xm
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L278-L279` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L854-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L854-L902) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L278-L279)

```diff
-         className: Oh()("PostMatchAdvanced", {
-           MoreRight: lh
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: kx,
+         children: [(0, wm.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Qm("homePage:rankGuide")
+         }), ym.map((mm => (0, wm.jsx)(rx, {
+           standing: mm
+         }, mm.inputClass)))]
+       })
+     }
+     var sx = Qm(7907),
+       Gx = Qm(89),
+       fx = Qm(1994),
+       hx = Qm(7848),
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L904-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L904-L913) · [Before (L281-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L281-L361)

```diff
-         children: (0, Hh.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, Hh.jsx)("thead", {
-             children: (0, Hh.jsxs)("tr", {
-               children: [(0, Hh.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), mh.map((hh => {
-                 var bh;
-                 const Bh = (0, oh.q)(hh, th.byId);
-                 return (0, Hh.jsxs)("th", {
-                   className: Oh()("PostMatchAdvancedPlayer", {
-                     IsLocal: hh.isLocal,
-                     Left: !0 === hh.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (bh = hh.colour) && void 0 !== bh ? bh : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, wm.jsx)(Lm.d, {
+           name: Qm ? "triangle-exclamation" : "star"
+         })
+       }) : (0, wm.jsx)("div", {
+         className: Vm()("FeaturedGamesPopupSlotThumbnail", Ym.j),
+         style: (0, Ym.g)(Xm),
+         role: "img",
+         "aria-label": xm.name,
+         children: (0, wm.jsx)(Ym.c, {
+           image: Xm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L920-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L920-L921) · [Before (L375-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L375-L378)

```diff
-         report: bh,
-         view: Bh,
-         advancedOpen: Vh,
-         lobbyOutfits: kh = !0
+         schematicId: xm,
+         gameName: Qm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L945-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L945-L1023) · [Before (L381-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [Vh && (0, Hh.jsx)(th, {
-           view: Bh,
-           lobbyOutfits: kh
-         }), !Vh && bh.columns.length > 0 && (0, Hh.jsx)(xh.g, {
-           view: Bh,
-           lobbyOutfits: kh
+         className: "FeaturedGamesPopupBody",
+         children: [(0, wm.jsx)(tx.c, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !nm && !Ym && (0, wm.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, wm.jsx)(aQ.c, {})
+         }), Ym && (0, wm.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: Ym
+         }), nm && (0, wm.jsxs)(wm.Fragment, {
+           children: [(0, wm.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: nm.map((mm => {
+               const Qm = mm.schematicId === xm,
+ ... (63 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1027-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1027-L1030) · [Before (L391-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L391-L407)

```diff
-   },
-   10657: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => Oh,
-       d: () => oh,
-       e: () => fh,
-       f: () => Wh,
-       i: () => vh,
-       l: () => Rh,
-       n: () => nh,
-       q: () => Th,
-       u: () => Xh,
-       y: () => th
-     });
-     var xh = Bh(133),
-       Vh = Bh(7659);
- ... (1 more removed lines; see GitHub link above)
+     var nQ = Qm(7902),
+       gQ = Qm(7729);
+     const YQ = 8,
+       vQ = 12;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1033-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1033-L1055) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L410)

```diff
-       return Math.min(hh.winners.length, kh)
+       let {
+         customLobbies: xm,
+         favouriteLobbies: Qm,
+         toggleLikeLobby: am,
+         showReport: Xm
+       } = mm;
+       const [Om, nm] = (0, um.useState)(YQ);
+       return (0, um.useEffect)((() => {
+         if (Om >= xm.length) return;
+         let mm = !0;
+         return (0, hm.c)().then((() => {
+           mm && nm(Om + vQ)
+         })), () => {
+           mm = !1
+         }
+       }), [Om, xm.length]), (0, wm.jsx)(wm.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1090) · [Before (L414-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L414-L451)

```diff
-       var Bh;
-       let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const kh = new Set(hh.winnerIndices),
-         Oh = new Set(hh.svpIndices),
-         vh = hh.players.map(((Bh, vh) => {
-           var Zh;
-           return {
-             ...Bh,
-             index: vh,
-             isLocal: null !== bh && Bh.id === bh,
-             isViewer: null !== Vh && Vh !== bh && Bh.id === Vh,
-             won: kh.has(vh),
-             isMvp: hh.mvpIndex === vh,
-             isSvp: Oh.has(vh),
-             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const Qm = Rx.e[mm.schematicId];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L453-L473` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1092-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1092-L1106) · [Before (L453-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L453-L473)

```diff
-         report: hh,
-         result: Zh(hh, Rh),
-         rows: vh,
-         local: Rh,
-         groups: nh,
-         winners: vh.filter((hh => hh.won && !0 !== hh.left)),
-         winningGroup: hh.teams ? nh.find((hh => hh.won)) : void 0,
-         advanced: Hh(hh, vh)
-       }
-     }
- 
-     function Zh(hh, bh) {
-       switch (hh.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
- ... (5 more removed lines; see GitHub link above)
+         listedVariations: [],
+         backgroundImage: (0, nm.f)(mm, "large"),
+         badges: (0, ym.filterBadges)(null === Qm || void 0 === Qm ? void 0 : Qm.badges),
+         category: mm.gameCategory,
+         title: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.title) ? xm(Qm.title) : mm.name,
+         variationTitle: null,
+         description: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.description) ? xm(Qm.description) : mm.description,
+         ownerSocialPreviewWithoutLocation: "owner" in mm ? mm.owner : null,
+         ccu: mm.ccu,
+         favourites: mm.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in mm ? mm.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L478` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1111-L1118) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L478)

```diff
-       return hh.players.some((hh => null !== hh.place))
+       var xm, Qm, am;
+       return null !== (xm = null !== (Qm = (0, tQ.i)() ? function(mm) {
+         for (const [xm, Qm] of Object.entries(JQ)) {
+           const am = [xm, ...Qm.map((mm => (0, im.pb)(xm, mm)))];
+           if (am.includes(mm)) return am
+         }
+         return null
+       }(mm) : null) && void 0 !== Qm ? Qm : null === (am = Rx.c[mm]) || void 0 === am ? void 0 : am.listedVariations) && void 0 !== xm ? xm : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L481-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1122-L1130) · [Before (L481-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L481-L494)

```diff
-     function nh(hh) {
-       var bh;
-       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
-     }
-     const oh = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
- 
-     function Wh(hh, bh) {
-       var Bh, xh;
-       const kh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
-       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
+     function TQ() {
+       const {
+         gameNameWithVariation: mm
+       } = (0, Nx.C)();
+       if ((0, um.useEffect)(FQ.s, []), mm && (0, lx.r)(mm)) return (0, wm.jsx)(rQ, {
+         urlId: mm
+       }, mm);
+       const xm = mm && (0, Mx.g)(mm) ? mm : "firstParty";
+       return (0, wm.jsx)(sQ, {}, xm)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1133-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1133-L1170) · [Before (L497-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L497-L500)

```diff
-     function Th(hh, bh) {
-       var Bh;
-       const xh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
-       return xh || (void 0 !== hh.cosmetics ? Object.fromEntries(hh.cosmetics) : void 0)
+     function rQ(mm) {
+       let {
+         urlId: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, cm.A)(), {
+         userContext: am,
+         isUserContextUpdating: Xm
+       } = (0, Zm.d)(), Om = (0, um.useMemo)((() => (0, Ux.m)(xm)), [xm]);
+       (0, um.useMemo)((() => {
+         if (null === Om) return;
+         const mm = zm.userContextManager.peekCurrentUserContext();
+         (null !== mm ? fx.b.getGame(mm, Om.schematicId) : zm.userContextManager.getCurrentUserContext().then((mm => fx.b.getGame(mm, Om.schematicId)))).catch((mm => {
+           null === (0, fx.d)(mm) && console.error(`Failed to get the custom game ${Om.schematicId}`, mm), (0, Ux.i)(xm)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1174) · [Before (L504-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L504-L510)

```diff
-       return hh.advanced.map((hh => ({
-         ...hh,
-         columns: hh.columns.filter((hh => bh.some((bh => {
-           var Bh;
-           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
-         }))))
-       }))).filter((hh => hh.columns.length > 0))
+       (0, wx.replaceWithHomePage)(), (0, PQ.e)(mm, xm)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L515-L516` → after: `L1224-L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1224-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1224-L1830) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L515-L516)

```diff
-       const Bh = null === (bh = hh.winningGroup) || void 0 === bh ? void 0 : bh.rows;
-       return hh.groups.every((hh => 1 === hh.rows.length)) && 1 === (null === Bh || void 0 === Bh ? void 0 : Bh.length) && !0 !== Bh[0].left ? Bh[0] : void 0
+       mx = Cm.gameNameWithVariation, (0, um.useEffect)((() => {
+         if (!DQ.h.has(mx)) return uQ.d.setViewingGame(mx), () => {
+           uQ.d.setViewingGame(null)
+         }
+       }), [mx]);
+       const [xx, Qx] = (0, um.useState)(""), ax = um.useRef(null), [Xx, Ox] = (0, um.useState)(), nx = (0, Mx.g)(Rm.gameNameWithVariation), gx = (0, um.useMemo)((() => nx ? null : function(mm, xm, Qm) {
+         var am, Xm;
+         const Om = Rx.c[mm];
+         return (0, AQ.F)(Om) ? null : {
+           listedVariations: oQ(mm),
+           backgroundImage: (0, nm.j)(mm, (0, nm.d)(Om)),
+           badges: (0, ym.filterBadges)(Om.badges),
+           category: Om.type,
+           title: Qm(Om.title),
+           variationTitle: Om.variationTitle ? Qm(Om.variationTitle) : null,
+           description: Qm(Om.description),
+ ... (591 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L521` → after: `L1834-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1834-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1834-L1867) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L521)

```diff
-       return "coop" !== hh.outcome
+       let {
+         variation: xm,
+         isSelected: Qm,
+         children: Xm
+       } = mm;
+       const cm = Rx.c[xm],
+         ym = (0, nm.j)(xm, (0, nm.n)(cm)),
+         em = (0, Om.c)(ym),
+         Fm = (0, gm.f)([(0, nm.h)(xm, (0, nm.d)(cm))]);
+       return (0, wm.jsxs)(am.e, {
+         as: wx.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, sm.w)(xm),
+         replace: !0,
+         className: Vm()("GameInformationVariation", Ym.j, {
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L524` → after: `L1870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1870) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L524)

```diff
-   10673: (hh, bh, Bh) => {
+   10850: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L527` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1873) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L527)

```diff
-       f: () => Rh
+       g: () => cm
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L529` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1875) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L529)

```diff
-     var xh = Bh(8428);
+     var am = Qm(8563);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L552-L553` → after: `L1898-L1899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1898-L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1898-L1899) · [Before (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L552-L553)

```diff
-         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
-         if (kh(hh)) return (0, xh.f)(hh)
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L566` → after: `L1912-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1912-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1912-L2082) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L566)

```diff
-   10701: (hh, bh, Bh) => {
+   10288: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => tm
+     });
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(1994),
+       nm = Qm(3112),
+       gm = Qm(1394),
+       Ym = Qm(1949),
+       cm = Qm(1809),
+       Km = Qm(1835),
+       ym = Qm(1349),
+       em = Qm.n(ym),
+       Fm = Qm(10277),
+       bm = Qm(1375);
+ ... (155 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L571-L579` → after: `L2087-L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2087-L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2087-L2095) · [Before (L571-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L571-L579)

```diff
-     var xh = Bh(10688);
-     let Vh = {
-       open: async () => {
-         throw new Error(xh.d.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
+     var am = Qm(135),
+       Xm = Qm(1469);
+     const Om = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L583` → after: `L2180-L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2180-L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2180-L2239) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L583)

```diff
-       Vh = hh
+       return null === mm.manualOverride && mm.rows.some((mm => "reportHold" === mm.kind && !mm.passed))
+     }
+   },
+   13725: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Dm,
+       e: () => um
+     });
+     var am = Qm(433),
+       Xm = Qm(898),
+       Om = Qm(127),
+       nm = Qm(1319),
+       gm = Qm(715),
+       Ym = Qm(2695),
+       cm = Qm(3233),
+       Km = Qm(1994),
+ ... (44 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L587` → after: `L2243-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2243-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2243-L2277) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L587)

```diff
-       return Vh
+       return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function tm(mm, xm, Qm, am, Xm) {
+       !0 === await ym.NotificationProvider.showPromptPopup({
+         icon: xm,
+         title: Qm,
+         confirmText: am,
+         cancelText: mm("general:cancel")
+       }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
+     }
+     async function Jm(mm) {
+       try {
+         return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
+       } catch (xm) {
+         return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L590` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2284) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L590)

```diff
-   10688: (hh, bh, Bh) => {
+   13721: (mm, xm, Qm) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L595` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2292) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L595)

```diff
-       l: () => Zh
+       n: () => em
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L597-L709` → after: `L2294-L2295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2294-L2295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2294-L2295) · [Before (L597-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L597-L709)

```diff
-     var xh = Bh(23);
-     const Vh = 1500,
-       kh = 1e3,
-       Oh = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (97 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(8682);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L712` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2298) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L712)

```diff
-       return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
+       return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L716` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2302) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L716)

```diff
-       xh.i.OW("hideBottomMessage", hh.text)
+       return "object" === typeof mm && null !== mm ? mm.code : void 0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L720-L726` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2307) · [Before (L720-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L720-L726)

```diff
-       var bh;
-       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
-       xh.i.OW("showBottomMessage", {
-         message: hh.text,
-         timeoutLength: Bh,
-         type: hh.type
-       })
+       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L728-L729` → after: `L2309-L2314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2309-L2314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2309-L2314) · [Before (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L728-L729)

```diff
-   },
-   8428: (hh, bh, Bh) => {
+     let cm = 0;
+ 
+     function Km() {
+       return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L731` → after: `L2316-L2317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2316-L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2316-L2317) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L731)

```diff
-       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+       var xm;
+       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L735` → after: `L2321-L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2321-L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2321-L2340) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L735)

```diff
-       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Fm = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   13911: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om
+     });
+     let am = null,
+       Xm = null;
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L740` → after: `L2347-L2427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2347-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2347-L2427) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/131.js#L740)

```diff
-     })
+     });
+     const am = "skyblockSkills",
+       Xm = "skills_test_gym"
+   },
+   8682: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Vm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
+       e: () => nm,
+       f: () => Xm,
+       j: () => ym,
+       m: () => em,
+       q: () => Dm,
+       s: () => Ym,
+ ... (65 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L4)

```diff
-   10657: (hh, bh, Bh) => {
+   10837: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L13-L15` → after: `L400-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L400-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L400-L403) · [Before (L13-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L13-L15)

```diff
-       q: () => Th,
-       u: () => Xh,
-       y: () => th
+       r: () => Fm,
+       s: () => um,
+       v: () => Vm,
+       w: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L405-L406) · [Before (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L17-L18)

```diff
-     var xh = Bh(133),
-       Vh = Bh(7659);
+     var am = Qm(135),
+       Xm = Qm(7844);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L428) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L40)

```diff
-             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
+             colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L431) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L43)

```diff
-         Rh = null !== (Bh = vh.find((hh => hh.isLocal))) && void 0 !== Bh ? Bh : null,
+         cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L436) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L48)

```diff
-             const hh = null !== (Bh = xh.team) && void 0 !== Bh ? Bh : "";
+             const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L483) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L95)

```diff
-       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
+       return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L494) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L106)

```diff
-       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
+       return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L508) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L120)

```diff
-           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
+           return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L524) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L136)

```diff
-   10673: (hh, bh, Bh) => {
+   10850: (mm, xm, Qm) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L139` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L527) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L139)

```diff
-       f: () => Rh
+       g: () => cm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L141` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L529) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L141)

```diff
-     var xh = Bh(8428);
+     var am = Qm(8563);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L164-L165` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L552-L553) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L164-L165)

```diff
-         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
-         if (kh(hh)) return (0, xh.f)(hh)
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L178` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L566) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L178)

```diff
-   10770: (hh, bh, Bh) => {
+   10882: (mm, xm, Qm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L180-L181` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L568-L569) · [Before (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L180-L181)

```diff
-       f: () => oh,
-       e: () => Wh
+       d: () => nm,
+       g: () => Om
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L183-L238` → after: `L571-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L571-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L571-L587) · [Before (L183-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L183-L238)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(7724),
-       Oh = Bh(7726),
-       vh = Bh(1467),
-       Zh = Bh(1924),
-       Rh = Bh(7526),
-       nh = Bh(1364);
- 
-     function oh(hh) {
-       let {
-         title: bh,
-         owner: Bh,
-         goBack: xh,
-         children: oh
-       } = hh;
- ... (40 more removed lines; see GitHub link above)
+     var am = Qm(10867);
+     let Xm = {
+       open: async () => {
+         throw new Error(am.d.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function Om(mm) {
+       Xm = mm
+     }
+ 
+     function nm() {
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L241` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L590) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L241)

```diff
-   10782: (hh, bh, Bh) => {
+   10867: (mm, xm, Qm) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L708` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L716) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L708)

```diff
-       xh.i.OW("hideBottomMessage", hh.text)
+       am.k.LK("hideBottomMessage", mm.text)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L713-L714` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L721-L722) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L713-L714)

```diff
-       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
-       xh.i.OW("showBottomMessage", {
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L721-L723` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L729-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L729-L731) · [Before (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L721-L723)

```diff
-   8428: (hh, bh, Bh) => {
-     function xh(hh) {
-       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+   8563: (mm, xm, Qm) => {
+     function am(mm) {
+       return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L731` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L739) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/132.js#L731)

```diff
-       f: () => xh
+       g: () => am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L4)

```diff
-   8451: (hh, bh, Bh) => {
+   10845: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L6-L7` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L6-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L15) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L7)

```diff
-       d: () => Nh,
-       e: () => ah
+       c: () => ym,
+       e: () => Dm,
+       i: () => em,
+       k: () => gm,
+       l: () => cm,
+       n: () => Km,
+       r: () => Fm,
+       s: () => um,
+       v: () => Vm,
+       w: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L55` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L17-L19) · [Before (L9-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L55)

```diff
-     var xh = Bh(8454),
-       Vh = Bh(429);
-     const kh = 120,
-       Oh = 260,
-       vh = 1.15,
-       Zh = 1.2,
-       Rh = 2,
-       nh = 1.08,
-       oh = .8,
-       Wh = .95,
-       Th = 8,
-       Hh = "[\"')\\]\u300d\u300f\uff09]*",
-       th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
-       fh = new RegExp(`[?\uff1f]${Hh}$`),
-       Xh = new RegExp(`[!\uff01]${Hh}$`),
-       Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (31 more removed lines; see GitHub link above)
+     var am = Qm(135),
+       Xm = Qm(7844);
+     const Om = 4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L58-L59` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L22) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L58-L59)

```diff
-       const bh = hh.replace(/[^\p{L}]/gu, "");
-       return bh.length >= 2 && bh === bh.toUpperCase() && bh !== bh.toLowerCase()
+       return Math.min(mm.winners.length, Om)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L64-L139` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L27-L40) · [Before (L64-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L64-L139)

```diff
-       const Th = bh && (0, xh.j)(bh),
-         Hh = null !== (Bh = null === Th || void 0 === Th ? void 0 : Th.syllableMs) && void 0 !== Bh ? Bh : xh.e,
-         mh = function(hh) {
-           const bh = [];
-           for (const xh of (0, Vh.Hc)(hh))
-             if ("string" === typeof xh)
-               for (const hh of xh.split(/(\s+)/)) {
-                 if ("" === hh) continue;
-                 if (/^\s+$/.test(hh)) {
-                   bh.push({
-                     kind: "space",
-                     text: hh
-                   });
-                   continue
-                 }
-                 if (!wh.test(hh)) {
- ... (60 more removed lines; see GitHub link above)
+       let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Om = new Set(mm.winnerIndices),
+         nm = new Set(mm.svpIndices),
+         gm = mm.players.map(((Qm, gm) => {
+           var Ym;
+           return {
+             ...Qm,
+             index: gm,
+             isLocal: null !== xm && Qm.id === xm,
+             isViewer: null !== Xm && Xm !== xm && Qm.id === Xm,
+             won: Om.has(gm),
+             isMvp: mm.mvpIndex === gm,
+             isSvp: nm.has(gm),
+             colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L154` → after: `L43-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L43-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L43-L72) · [Before (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L154)

```diff
-         blips: dh
+         cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
+         Km = mm.teams ? function(mm) {
+           const xm = new Map;
+           for (const am of mm) {
+             var Qm;
+             const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
+             let Xm = xm.get(mm);
+             void 0 === Xm && (Xm = {
+               team: mm,
+               colour: am.colour,
+               won: !1,
+               rows: []
+             }, xm.set(mm, Xm)), Xm.won ||= am.won, Xm.rows.push(am)
+           }
+           return [...xm.values()]
+         }(gm) : [{
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L161-L164` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L76-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L76-L86) · [Before (L161-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L161-L164)

```diff
-     function Sh(hh) {
-       if ("string" === typeof hh) return hh;
-       const bh = Ih.f.get().getCurrentLanguageCode();
-       return (0, dh.u)(bh, hh.translationKey, (0, dh.t)(hh.params, Jh.e.shown))
+     function Ym(mm, xm) {
+       switch (mm.outcome) {
+         case "coop":
+           return "coop";
+         case "draw":
+           return "draw";
+         case "noWinner":
+           return "over";
+         case "teamWin":
+           return null === xm ? "over" : xm.won ? "victory" : "defeat"
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L168-L173` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L90) · [Before (L168-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L168-L173)

```diff
-       const bh = void 0 === hh.voice ? null : (0, xh.l)(hh.voice),
-         Bh = bh && (0, xh.j)(bh);
-       return {
-         plan: ph(Sh(hh.line), Bh),
-         synth: Bh
-       }
+       return mm.players.some((mm => null !== mm.place))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L177-L183` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L94-L95) · [Before (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L177-L183)

```diff
-       const bh = [];
-       let Bh = [];
-       for (const [Vh, kh] of hh.entries()) {
-         var xh;
-         "space" === kh.kind && (" " !== kh.text || "icon" !== (null === (xh = hh[Vh + 1]) || void 0 === xh ? void 0 : xh.kind)) ? (Bh.length > 0 && bh.push(Bh), bh.push([kh]), Bh = []) : Bh.push(kh)
-       }
-       return Bh.length > 0 && bh.push(Bh), bh
+       var xm;
+       return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L185-L230` → after: `L97-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L97-L101) · [Before (L185-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L185-L230)

```diff
-   },
-   65989: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Jb
-     });
-     var xh = Bh(44647),
-       Vh = Bh(4609),
-       kh = Bh(10379),
-       Oh = Bh(10287);
-     const vh = kh.s.map((hh => {
-         const bh = (0, kh.o)(hh.source, hh.reach).map((hh => Oh.l[hh].id)),
-           Bh = "water" === hh.family;
-         return Object.freeze({
-           name: hh.kind,
-           family: hh.family,
-           reach: hh.reach,
- ... (30 more removed lines; see GitHub link above)
+     const ym = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L233` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L104-L106) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L233)

```diff
-       return bh && "water" === hh ? 2 : 0
+       var Qm, am;
+       const Om = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
+       return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L236-L247` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L109) · [Before (L236-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L236-L247)

```diff
-     function Wh() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Th() + 1,
-         bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.h,
-         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kh.d;
-       const xh = new Uint8Array(hh);
-       for (const kh of vh) {
-         const Oh = ("water" === kh.family ? 1 : 2) << 4,
-           vh = bh && "water" === kh.family ? 128 : 0,
-           Rh = Oh | vh | oh(kh.family, bh);
-         for (const bh of [kh.stillId, kh.sourceId]) bh < hh && (xh[bh] = Rh);
-         for (const bh of [kh.fallingId, ...kh.flowingIds]) bh < hh && (xh[bh] = Bh ? Oh | vh | 64 | ("flowing" !== (Vh = Zh.get(bh)).state ? 0 : 2 + Math.round(12 * Vh.distance / Vh.kind.reach)) : Rh)
-       }
+     function Fm(mm, xm) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L249` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L111-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L111-L112) · [Before (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L249)

```diff
-       return xh
+       const am = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
+       return am || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L252-L326` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L115-L116) · [Before (L252-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L252-L326)

```diff
-     function Th() {
-       let hh = 0;
-       for (const bh of vh) hh = Math.max(hh, bh.stillId, bh.sourceId, bh.fallingId, ...bh.flowingIds);
-       return hh
-     }
-     var Hh = Bh(65985),
-       th = Bh(45776);
-     class fh {
-       constructor() {
-         this.bounds = new Int32Array(6 * th.g), this.next = new Float64Array(4 * th.g), this.sent = new Float64Array(4 * th.g), this.Iq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       wW(hh, bh, Bh, xh, Vh) {
-         this.midX = hh + xh / 2, this.midY = bh + Vh / 2, this.midZ = Bh + xh / 2;
-         const kh = this.bounds;
-         for (let Oh = 0; Oh < kh.length; Oh += 6) kh[Oh] = kh[Oh + 1] = kh[Oh + 2] = 2147483647, kh[Oh + 3] = kh[Oh + 4] = kh[Oh + 5] = -2147483648
-       }
- ... (59 more removed lines; see GitHub link above)
+     function bm(mm, xm) {
+       return mm.advanced.map((mm => ({
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L328-L331` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L118-L123) · [Before (L328-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L328-L331)

```diff
-         life: [mh, mh],
-         lift: -24,
-         hold: .7
-       };
+         columns: mm.columns.filter((mm => xm.some((xm => {
+           var Qm;
+           return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
+         }))))
+       }))).filter((mm => mm.columns.length > 0))
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L334` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L126-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L126-L128) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L334)

```diff
-       return Math.sqrt(2 * (hh / 4 - wh) / 24)
+       var xm;
+       const Qm = null === (xm = mm.winningGroup) || void 0 === xm ? void 0 : xm.rows;
+       return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Qm || void 0 === Qm ? void 0 : Qm.length) && !0 !== Qm[0].left ? Qm[0] : void 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L338-L339` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L133) · [Before (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L338-L339)

```diff
-       const bh = Oh.l[hh];
-       return 0 !== hh && !bh.model && !bh.DW && !bh.transTex
+       return "coop" !== mm.outcome
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L341-L352` → after: `L135-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L135-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L135-L145) · [Before (L341-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L341-L352)

```diff
-     const ph = [(0, Hh.k)(0, ...lh), (0, Hh.k)(.35, [228, 92, 24], [220, 84, 22]), (0, Hh.k)(.85, [206, 70, 18], [198, 64, 16]), (0, Hh.k)(1, [196, 62, 16], [188, 56, 14])],
-       dh = {
-         ...Ch,
-         ramp: ph,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       Ih = [0, 0, 0];
-     var Jh = function(hh) {
-       return hh[hh.Free = 0] = "Free", hh[hh.Hanging = 1] = "Hanging", hh[hh.Falling = 2] = "Falling", hh
-     }(Jh || {});
+   },
+   10850: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Ym,
+       g: () => cm
+     });
+     var am = Qm(8563);
+     const Xm = "#35436e",
+       Om = 3,
+       nm = "#35436e",
+       gm = 4.5;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L354-L539` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L147-L148) · [Before (L354-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L354-L539)

```diff
-     function Sh() {
-       return {
-         xs: new Int32Array(Kh),
-         ys: new Int32Array(Kh),
-         zs: new Int32Array(Kh),
-         ceilings: new Uint16Array(Kh)
-       }
-     }
-     class ah {
-       constructor(hh, bh) {
-         this.lava = hh, this.fluidColumn = bh, this.hang = new Hh.i(ih, 4, Ih), this.land = new Hh.i(dh, 4, Ih), this.falls = Array.from({
-           length: 33
-         }, ((hh, bh) => new Hh.i(function(hh) {
-           if (0 === hh) return Yh;
-           const bh = Qh(hh) + .05;
-           return {
- ... (170 more removed lines; see GitHub link above)
+     function Ym(mm) {
+       return Km(mm, Xm, Om)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L552-L674` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L151-L152) · [Before (L552-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L552-L674)

```diff
-     function rh(hh, bh, Bh, xh) {
-       const Vh = bh - hh[0],
-         kh = function(hh) {
-           const bh = Math.abs(hh);
-           return bh <= 3 ? bh : 3 + (bh - 3) * (hh > 0 ? jh : Dh)
-         }(Bh - hh[1]),
-         Oh = xh - hh[2];
-       return Vh * Vh + kh * kh + Oh * Oh
-     }
-     const Uh = new Uint8Array(65536);
-     for (const Sb of function(hh) {
-         return vh.filter((bh => bh.family === hh)).flatMap((hh => [hh.stillId, hh.sourceId, hh.fallingId, ...hh.flowingIds]))
-       }("lava")) Uh[Sb] = 1;
-     class Ah {
-       constructor(hh) {
-         this.ear = hh, this.cubes = new Int32Array(3 * Ph).fill(2147483647), this.versions = new Float64Array(Ph).fill(-1), this.readAt = new Float64Array(Ph).fill(-1 / 0), this.counts = new Uint8Array(Ph), this.tops = new Int8Array(Ph * eh).fill(-1), this.ids = new Uint16Array(e … [truncated]
- ... (107 more removed lines; see GitHub link above)
+     function cm(mm) {
+       return Km(mm, nm, gm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L676-L769` → after: `L154-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L154-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L154-L165) · [Before (L676-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L676-L769)

```diff
-     var Mh = Bh(14148);
-     const Eh = [.5, .75],
-       uh = [.9, 1.1],
-       hb = qh.l.DH * qh.l.playerEyeToHeightRatio;
-     class bb {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xb;
-         this.localPlayerId = hh, this.ambientLoops = bh, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
-           [0, 0, 0],
-           [0, 0, 0]
-         ], this.ear = [0, 0, 0], this.far = new Ah(this.ear), this.nearest = [0, 0, 0], this.nearestSq = ch, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], th … [truncated]
-           cell: [0, 0, 0],
-           id: 0
-         }, this.popAt = [0, 0, 0], this.popSettings = {
-           AB: this.popAt,
-           maxHearDist: 6,
- ... (78 more removed lines; see GitHub link above)
+ 
+     function Km(mm, xm, Qm) {
+       const Xm = ym((0, am.e)(xm)),
+         Om = mm => {
+           return xm = ym(mm), am = Xm, (Math.max(xm, am) + .05) / (Math.min(xm, am) + .05) >= Qm;
+           var xm, am
+         },
+         nm = (0, am.e)(mm);
+       if (Om(nm)) return mm;
+       for (let gm = 5; gm < 100; gm += 5) {
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L777-L778` → after: `L170-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L170-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L170-L175) · [Before (L777-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L777-L778)

```diff
-     function xb() {
-       return !0
+     function ym(mm) {
+       const [xm, Qm, am] = mm.map((mm => {
+         const xm = mm / 255;
+         return xm <= .03928 ? xm / 12.92 : ((xm + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * xm + .7152 * Qm + .0722 * am
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L781-L782` → after: `L192-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L192-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L192-L229) · [Before (L781-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L781-L782)

```diff
-     function Vb(hh, bh, Bh, xh) {
-       return (hh - xh[0]) ** 2 + (bh - xh[1]) ** 2 + (Bh - xh[2]) ** 2
+     function ym(mm) {
+       let {
+         title: xm,
+         owner: Qm,
+         goBack: am,
+         children: ym
+       } = mm;
+       const {
+         t: em
+       } = (0, gm.A)();
+       return (0, cm.c)(am), (0, Km.jsxs)("div", {
+         className: Xm()("MatchListPage", (0, Om.o)()),
+         children: [(0, Km.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, Km.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L785-L786` → after: `L232-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L232-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L232-L239) · [Before (L785-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L785-L786)

```diff
-     function kb(hh, bh) {
-       hh[0] = bh[0], hh[1] = bh[1], hh[2] = bh[2]
+     function em(mm) {
+       let {
+         children: xm
+       } = mm;
+       return (0, Km.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: xm
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L789-L790` → after: `L260-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L260-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L260-L292) · [Before (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L789-L790)

```diff
-     function Ob(hh, bh) {
-       vb(hh, bh[0] + .5, bh[1] + 1, bh[2] + .5)
+     function Fm(mm) {
+       let {
+         clips: xm,
+         saver: Qm,
+         goTo: nm,
+         openFullList: Ym
+       } = mm;
+       const {
+         t: cm
+       } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
+       if (0 === Fm.length) return null;
+       const Dm = Fm.length > Xm.d && !Km;
+       return (0, em.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, em.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L793-L794` → after: `L295-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L295-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L295-L299) · [Before (L793-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L793-L794)

```diff
-     function vb(hh, bh, Bh, xh) {
-       hh[0] = bh, hh[1] = Bh, hh[2] = xh
+     function bm(mm) {
+       const {
+         removed: xm
+       } = (0, Km.o)();
+       return mm.filter((mm => !xm.has(mm.key)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L798-L799` → after: `L303-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L303-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L303-L384) · [Before (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L798-L799)

```diff
-       let [bh, Bh] = hh;
-       return bh + Math.random() * (Bh - bh)
+       let {
+         clips: xm,
+         saver: Qm,
+         goTo: Xm
+       } = mm;
+       const {
+         t: Fm,
+         selectedLanguage: bm
+       } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
+       return (0, em.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: xm.map((mm => {
+           const xm = (0, ym.u)(mm.game);
+           return (0, em.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, em.jsxs)("button", {
+ ... (66 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L801-L862` → after: `L386-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L386-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L386-L410) · [Before (L801-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L801-L862)

```diff
-     const Rb = 17,
-       nb = Math.ceil(4.25),
-       ob = 64,
-       Wb = 6 - .3 * Math.SQRT2,
-       Tb = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   10956: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Zm
+     });
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(10926),
+       nm = Qm(2695),
+       gm = Qm(1351),
+       Ym = Qm(1469),
+       cm = Qm(1835),
+       Km = Qm(1949),
+       ym = Qm(2007),
+       em = Qm(1934),
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L864-L865` → after: `L412-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L412-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L412-L499) · [Before (L864-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L864-L865)

```diff
-     function lb(hh, bh) {
-       return Math.ceil((bh * hh.life[1] + 1) * hh.count)
+     function Zm() {
+       var mm;
+       const {
+         t: xm
+       } = (0, Ym.A)(), Qm = (0, ym.useNavigatePreserveSearch)(), Zm = (0, Xm.s)(), {
+         urlId: km = ""
+       } = (0, Xm.C)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, bm.d)(), [Tm, rm] = (0, am.useState)({
+         status: "loading"
+       }), [dm, sm] = (0, am.useState)(0), Gm = (0, Om.o)().version, fm = (0, am.useRef)(null);
+       (0, am.useEffect)((() => {
+         nm.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), gm.d.close({
+ ... (72 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L867-L870` → after: `L501-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L501-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L501-L517) · [Before (L867-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L867-L870)

```diff
-     const Cb = lb(Tb, 4),
-       ib = lb(Hb, .5),
-       Yb = lb(tb, .5),
-       Qb = lb(fb, .6);
+   },
+   10860: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Vm,
+       h: () => bm,
+       k: () => Fm,
+       n: () => ym,
+       p: () => em
+     });
+     var am = Qm(10870),
+       Xm = Qm(433),
+       Om = Qm(1994),
+       nm = Qm(102),
+       gm = Qm(1397),
+       Ym = Qm(10867);
+     const cm = "~potg",
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L872-L873` → after: `L519-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L519-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L519-L524) · [Before (L872-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L872-L873)

```diff
-     function Lb(hh, bh, Bh, xh, Vh, kh, Oh) {
-       hh.xs[bh] = Bh, hh.ys[bh] = xh, hh.zs[bh] = Vh, hh.blockIds[bh] = kh, hh.surfaceYs[bh] = Oh
+     function ym(mm, xm) {
+       const {
+         from: Qm,
+         followEntityId: Xm
+       } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
+       return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L877-L914` → after: `L528-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L528-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L528-L539) · [Before (L877-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L877-L914)

```diff
-       return {
-         xs: new Int32Array(ob),
-         ys: new Int32Array(ob),
-         zs: new Int32Array(ob),
-         blockIds: new Uint16Array(ob),
-         surfaceYs: new Float32Array(ob)
-       }
-     }
-     class db {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = hh, this.sounds = bh, this.lava = Uh, this.fluidColumn = Wh(), this.embers = new Hh.i(Tb, Cb, Xb), this.pops = new Hh.i(Hb, ib, Kb), this.popSmoke = new Hh.i(tb, Yb, mb), this.smoke = new Hh.i(fb, Qb, wb), this.drips = new ah(this.lava, this.fluidColu … [truncated]
-       }
-       get sourceCount() {
-         return this.count
-       }
- ... (22 more removed lines; see GitHub link above)
+       const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
+       return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
+         const xm = mm.includes(Km),
+           Qm = xm ? Km : cm,
+           Xm = mm.indexOf(Qm),
+           Om = Xm < 0 ? mm : mm.slice(0, Xm);
+         if (!(0, am.j)(Om)) return null;
+         if (Xm < 0) return {
+           key: Om,
+           start: {
+             from: "start",
+             followEntityId: null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L916-L962` → after: `L541-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L541-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L541-L547) · [Before (L916-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L916-L962)

```diff
-         }
-         const vh = Math.min(bh, 250) / 1e3;
-         this.emit(hh, vh, Bh), Vh && this.drips.update(hh, vh, this.frame)
-       }
-       dispose(hh) {
-         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(hh)
-       }
-       reset(hh) {
-         var bh, Bh;
-         this.lights.clear(hh), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (bh = this.eye) || void 0 === bh || bh … [truncated]
-       }
-       startSweep(hh) {
-         var bh;
-         this.x0 = Math.floor(hh[0]) - 8, this.y0 = Math.floor(hh[1]) - 5, this.z0 = Math.floor(hh[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = hh[0], this.ear[1] = hh[1] + hb, this.ear[2] = hh[2], this.feetY = hh[1], this.band = 0, this.lights.wW(t … [truncated]
-       }
-       sweepBand(hh) {
- ... (31 more removed lines; see GitHub link above)
+         };
+         const nm = mm.slice(Xm + Qm.length);
+         return "" === nm || nm.startsWith("~") ? {
+           key: Om,
+           start: {
+             from: xm ? "start" : "playOfTheGame",
+             followEntityId: am.e.test(nm.slice(1)) ? nm.slice(1) : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L964-L982` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L549-L550) · [Before (L964-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L964-L982)

```diff
-         }
-         var Th, Hh, th;
-         (this.band++, 4 === this.band) && (this.lights.finish(hh), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, ob), this.next = this.live, this.live = xh, this.nearCount = Math.min(this.nearSeen, ob), this.nearNext = this.nearLive, this.nearLive = Vh, this.dri … [truncated]
-       }
-       emit(hh, bh, Bh) {
-         const xh = this.count;
-         if (0 === xh) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
-         var Vh;
-         (this.emberBudget = Ib(this.emberBudget, xh, 3, 4, bh), this.popBudget = Ib(this.popBudget, this.nearCount, 14, .5, bh), this.smokeBudget = Ib(this.smokeBudget, xh, 6, .6, bh), Bh && this.emberBudget >= 1 && this.pickCell(hh, this.live, xh, 0) && this.embers.emit(hh, this … [truncated]
-       }
-       pickCell(hh, bh, Bh, xh) {
-         const Vh = Math.floor(Math.random() * Bh),
-           kh = bh.xs[Vh],
-           Oh = bh.ys[Vh],
-           vh = bh.zs[Vh];
-         if (hh.getBlockId(kh, Oh, vh) !== bh.blockIds[Vh] || 0 !== hh.getBlockId(kh, Oh + 1, vh)) return !1;
- ... (3 more removed lines; see GitHub link above)
+         } : null
+       }(mm))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L985-L986` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L553-L554) · [Before (L985-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L985-L986)

```diff
-     function Ib(hh, bh, Bh, xh, Vh) {
-       return Math.min(hh + Math.min(bh / Bh, xh) * Vh, 2)
+     function Fm() {
+       return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L989-L1000` → after: `L557-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L557-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L557-L571) · [Before (L989-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L989-L1000)

```diff
-     function Jb(hh, bh) {
-       let Bh;
-       const Vh = new db(hh, new bb(hh, bh));
-       return {
-         onCreate(hh) {
-           Bh = hh, (0, xh.c)() && Vh.drawNoParticles()
-         },
-         onAfterRender(hh) {
-           Vh.onAfterRender(Bh, hh)
-         },
-         onClose() {
-           Vh.dispose(Bh)
+     function bm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
+       if (null === xm) return mm;
+       const Qm = new URL(mm, window.location.origin);
+       return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
+     }
+     async function Vm(mm) {
+       (0, Ym.l)(Ym.d.matchDownloading);
+       try {
+         return {
+           bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
+           source: {
+             fileName: mm.slice(mm.lastIndexOf("/") + 1),
+             matchKey: mm
+           }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1005` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L583) · [Before (L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1005)

```diff
-   65985: (hh, bh, Bh) => {
+   10867: (mm, xm, Qm) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1007-L1009` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L585-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L585-L588) · [Before (L1007-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1007-L1009)

```diff
-       e: () => xh,
-       i: () => vh,
-       k: () => Vh
+       d: () => nm,
+       h: () => cm,
+       l: () => Km,
+       o: () => Ym
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1011` → after: `L590-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L590-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L590-L702) · [Before (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1011)

```diff
-     const xh = 1 / .6;
+     var am = Qm(23);
+     const Xm = 1500,
+       Om = 1e3,
+       nm = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1013-L1018` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L704-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L704-L705) · [Before (L1013-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1013-L1018)

```diff
-     function Vh(hh, bh, Bh) {
-       return {
-         at: hh,
-         colours: [bh, Bh],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function Ym(mm) {
+       return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1025-L1104` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L709) · [Before (L1025-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1025-L1104)

```diff
-       const [
-         [bh, Bh, xh],
-         [Vh, kh, Oh]
-       ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
-         minColor: [bh, Bh, xh, vh],
-         maxColor: [Vh, kh, Oh, Zh]
-       }, nh = [{
-         timeFraction: 0,
-         ...Rh
-       }];
-       return hh.hold && nh.push({
-         timeFraction: hh.hold,
-         ...Rh
-       }), nh.push({
-         timeFraction: 1,
-         minColor: [bh, Bh, xh, 0],
- ... (64 more removed lines; see GitHub link above)
+       am.k.LK("hideBottomMessage", mm.text)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1115-L1117` → after: `L712-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L712-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L712-L719) · [Before (L1115-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1115-L1117)

```diff
-     function Oh() {
-       return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
-       var hh, bh
+     function Km(mm) {
+       var xm;
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
+         message: mm.text,
+         timeoutLength: Qm,
+         type: mm.type
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1120-L1135` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L722) · [Before (L1120-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1120-L1135)

```diff
-   65994: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Zh,
-       h: () => vh
-     });
-     var xh = Bh(10287),
-       Vh = Bh(10330),
-       kh = Bh(10336);
-     const Oh = Vh.k.map((hh => {
-       let {
-         dx: bh,
-         dz: Bh
-       } = hh;
-       return [bh, 0, Bh]
-     }));
- 
+   8563: (mm, xm, Qm) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1137-L1138` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L724) · [Before (L1137-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1137-L1138)

```diff
-       const bh = xh.l[hh];
-       return !!bh && hh !== xh.d && !bh.model && !bh.DW && !1 !== bh.solid && !bh.QG
+       return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1140-L1164` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L726-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L726-L728) · [Before (L1140-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1140-L1164)

```diff
-     class Zh {
-       constructor(hh) {
-         this.model = hh, this.reshapeOffsets = [...Oh, [0, -1, 0]]
-       }
-       handles(hh) {
-         const bh = xh.l[hh];
-         return (null === bh || void 0 === bh ? void 0 : bh.model) === this.model && void 0 !== bh.attachedTop
-       }
-       affects(hh) {
-         return this.handles(hh) || vh(hh) || (0, kh.s)(xh.l[hh])
-       }
-       shape(hh, bh, Bh, Oh, Zh) {
-         let Rh = this.handles(hh(bh, Bh + 1, Oh)) ? Vh.h : 0;
-         return Vh.k.forEach(((Zh, nh) => {
-           let {
-             dx: oh,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Xm(mm) {
+       return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1167` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L735) · [Before (L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1167)

```diff
-   8454: (hh, bh, Bh) => {
+   10870: (mm, xm, Qm) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1171-L1173` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L740) · [Before (L1171-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1171-L1173)

```diff
-       i: () => kh,
-       j: () => Zh,
-       l: () => Oh
+       j: () => em
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1175-L1314` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L742-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L742-L744) · [Before (L1175-L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1175-L1314)

```diff
-     const xh = ["sine", "triangle", "square", "sawtooth"],
-       Vh = 55,
-       kh = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     const am = {
+       reason: "matchNotKept"
+     };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1317` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L747) · [Before (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1317)

```diff
-       return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
+       return "object" === typeof mm && null !== mm && mm.reason === am.reason
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1320-L1321` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L754-L755) · [Before (L1320-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1320-L1321)

```diff
-     function vh(hh, bh, Bh) {
-       return Math.min(Bh, Math.max(bh, hh))
+     function cm(mm) {
+       return "string" === typeof mm && Ym.test(mm)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1325-L1346` → after: `L762-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L762-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L762-L764) · [Before (L1325-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/133.js#L1325-L1346)

```diff
-       const bh = vh(hh.durationMs, 10, 500),
-         Bh = vh(hh.attackMs, 0, bh),
-         {
-           intonation: Vh
-         } = hh;
-       return {
-         waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
-         pitchHz: vh(hh.pitchHz, 20, 4e3),
-         glideSemitones: vh(hh.glideSemitones, -24, 24),
-         durationMs: bh,
-         attackMs: Bh,
-         releaseMs: vh(hh.releaseMs, 0, bh - Bh),
-         lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
-         volume: vh(hh.volume, 0, 2),
-         intonation: {
-           variationSemitones: vh(Vh.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       return cm(mm) || function(mm) {
+         return "string" === typeof mm && ym.test(mm)
+       }(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L7) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L13)

```diff
-   8465: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       Howl: () => Vh.Howl,
-       Howler: () => Vh.Howler,
-       howlerOutput: () => Zh,
-       howlerResumed: () => ih,
-       musicOutput: () => wh,
-       readyAudioContext: () => Qh,
-       resumeHowler: () => Ch,
-       whenAudioOutput: () => fh
+   8583: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Um,
+       i: () => hm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L9-L28) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L19)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
-     const vh = Vh.Howler,
-       Zh = vh;
+     var am = Qm(8591),
+       Xm = Qm(454);
+     const Om = 120,
+       nm = 260,
+       gm = 1.15,
+       Ym = 1.2,
+       cm = 2,
+       Km = 1.08,
+       ym = .8,
+       em = .95,
+       Fm = 8,
+       bm = "[\"')\\]\u300d\u300f\uff09]*",
+       Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
+       Dm = new RegExp(`[?\uff1f]${bm}$`),
+       um = new RegExp(`[!\uff01]${bm}$`),
+       Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L30-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L30-L207) · [Before (L21-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L21-L29)

```diff
-     function Rh() {
-       var hh, bh;
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
-       const Bh = navigator.audioSession;
-       let xh;
-       "auto" === (null === Bh || void 0 === Bh ? void 0 : Bh.type) && (Bh.type = "ambient");
-       try {
-         xh = new AudioContext({
-           sampleRate: 44100
+     function km(mm) {
+       let xm = 2166136261;
+       for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
+       return (xm >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function om(mm) {
+       var xm;
+       if (Jm.test(mm)) return 1;
+       const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         am = Qm.replace(/[^0-9]/g, "");
+       if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
+       const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
+       if (0 === Xm.length) {
+         var Om, nm;
+         const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L209-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L209-L246) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Ym = new Map;
+     for (const fx of gm) Ym.set(fx.sourceId, Object.freeze({
+       kind: fx,
+       state: "source",
+       distance: 0
+     })), Ym.set(fx.fallingId, Object.freeze({
+       kind: fx,
+       state: "falling",
+       distance: 0
+     })), fx.flowingIds.forEach(((mm, xm) => {
+       Ym.set(mm, Object.freeze({
+         kind: fx,
+         state: "flowing",
+         distance: xm + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L34-L35` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L248-L249) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L34-L35)

```diff
-       const Vh = xh.createGain();
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       var Xm;
+       return am
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L37-L47` → after: `L251-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L251-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L251-L774) · [Before (L37-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L37-L47)

```diff
-     vh._mobileUnloaded = !0;
-     const nh = vh.volume.bind(Vh.Howler);
-     vh.volume = function() {
-       return Rh(), nh(...arguments)
-     };
-     const oh = vh.mute.bind(Vh.Howler);
-     vh.mute = hh => (Rh(), oh(hh));
-     const Wh = Vh.Howl.prototype,
-       Th = Wh.init;
-     Wh.init = function(hh) {
-       return Rh(), Th.call(this, hh)
+ 
+     function Fm() {
+       let mm = 0;
+       for (const xm of gm) mm = Math.max(mm, xm.stillId, xm.sourceId, xm.fallingId, ...xm.flowingIds);
+       return mm
+     }
+     var bm = Qm(65747),
+       Vm = Qm(45687);
+     class Dm {
+       constructor() {
+         this.bounds = new Int32Array(6 * Vm.k), this.next = new Float64Array(4 * Vm.k), this.sent = new Float64Array(4 * Vm.k), this.dN = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       yy(mm, xm, Qm, am, Xm) {
+         this.midX = mm + am / 2, this.midY = xm + Xm / 2, this.midZ = Qm + am / 2;
+         const Om = this.bounds;
+         for (let nm = 0; nm < Om.length; nm += 6) Om[nm] = Om[nm + 1] = Om[nm + 2] = 2147483647, Om[nm + 3] = Om[nm + 4] = Om[nm + 5] = -2147483648
+ ... (508 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L49-L50` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L776-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L776-L795) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L49-L50)

```diff
-     let Hh = [];
-     const th = vh._setup;
+ 
+     function Xx() {
+       return !0
+     }
+ 
+     function Ox(mm, xm, Qm, am) {
+       return (mm - am[0]) ** 2 + (xm - am[1]) ** 2 + (Qm - am[2]) ** 2
+     }
+ 
+     function nx(mm, xm) {
+       mm[0] = xm[0], mm[1] = xm[1], mm[2] = xm[2]
+     }
+ 
+     function gx(mm, xm) {
+       Yx(mm, xm[0] + .5, xm[1] + 1, xm[2] + .5)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L53` → after: `L798-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L798-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L798-L873) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L53)

```diff
-       vh.ctx && vh.masterGain ? hh() : Hh.push(hh)
+       let [xm, Qm] = mm;
+       return xm + Math.random() * (Qm - xm)
+     }
+     const cx = 17,
+       Kx = Math.ceil(4.25),
+       yx = 64,
+       ex = 6 - .3 * Math.SQRT2,
+       Fx = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L57-L59` → after: `L877-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L877-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L877-L891) · [Before (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L57-L59)

```diff
-       for (; vh._html5AudioPool.length < vh.html5PoolSize;) {
-         const hh = new Audio;
-         hh._unlocked = !0, vh._releaseHtml5Audio(hh)
+       return {
+         xs: new Int32Array(yx),
+         ys: new Int32Array(yx),
+         zs: new Int32Array(yx),
+         blockIds: new Uint16Array(yx),
+         surfaceYs: new Float32Array(yx)
+       }
+     }
+     class dx {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = mm, this.sounds = xm, this.lava = Lm, this.fluidColumn = em(), this.embers = new bm.g(Fx, Zx, ux), this.pops = new bm.g(bx, kx, Px), this.popSmoke = new bm.g(Vx, ox, tx), this.smoke = new bm.g(Dx, Sx, Jx), this.drips = new hm(this.lava, this.fluidColu … [truncated]
+       }
+       get sourceCount() {
+         return this.count
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L61-L63` → after: `L893-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L893-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L893-L912) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L61-L63)

```diff
-       for (const bh of vh._howls)
-         if (!bh._webAudio)
-           for (const Bh of bh._getSoundIds()) {
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
+       }
+       onAfterRender(mm, xm) {
+         this.frame++;
+         const Qm = mm.particlesEnabled();
+         if (!Qm && !this.sounds) return void this.reset(mm);
+         const am = this.eye;
+         am && (this.lavaNear || am.busy) && am.update(mm, performance.now()) && (this.lastSweepMs = -1 / 0);
+         const Xm = Qm && this.drawsParticles;
+         if (this.dripping && !Xm && this.drips.reset(), this.dripping = Xm, this.band < 4) {
+           var Om;
+           if (this.sweepBand(mm), xm >= 50) null === (Om = this.sounds) || void 0 === Om || Om.readAhead(mm, performance.now())
+         } else {
+           const xm = performance.now();
+           if (xm - this.lastSweepMs >= 500) {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L65-L66` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L914) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L65-L66)

```diff
-             const xh = null === (hh = bh._soundById(Bh)) || void 0 === hh ? void 0 : hh._node;
-             xh && !xh._unlocked && (xh._unlocked = !0, xh.load())
+             null === (nm = this.sounds) || void 0 === nm || nm.readAhead(mm, xm)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L68-L87` → after: `L916-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L916-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L916-L943) · [Before (L68-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L68-L87)

```diff
-     }
-     vh._setup = function() {
-       if (null === th || void 0 === th || th.call(this), vh.ctx && vh.masterGain && Hh.length > 0) {
-         const bh = Hh;
-         Hh = [];
-         for (const Bh of bh) try {
-           Bh()
-         } catch (hh) {
-           console.error("Audio output waiter failed", hh)
-         }
-       }
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
-       const hh = vh.ctx;
-       if (vh._audioUnlocked || !hh) return;
-       vh.autoUnlock = !1;
-       const bh = hh.createBuffer(1, 1, 22050);
- ... (4 more removed lines; see GitHub link above)
+         }
+         const gm = Math.min(xm, 250) / 1e3;
+         this.emit(mm, gm, Qm), Xm && this.drips.update(mm, gm, this.frame)
+       }
+       dispose(mm) {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(mm)
+       }
+       reset(mm) {
+         var xm, Qm;
+         this.lights.clear(mm), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (xm = this.eye) || void 0 === xm || xm … [truncated]
+       }
+       startSweep(mm) {
+         var xm;
+         this.x0 = Math.floor(mm[0]) - 8, this.y0 = Math.floor(mm[1]) - 5, this.z0 = Math.floor(mm[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = mm[0], this.ear[1] = mm[1] + xx, this.ear[2] = mm[2], this.feetY = mm[1], this.band = 0, this.lights.yy(t … [truncated]
+       }
+       sweepBand(mm) {
+ ... (12 more added lines; see GitHub link above)
```
