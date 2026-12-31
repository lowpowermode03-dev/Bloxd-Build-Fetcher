# Changed — Bundle Modifications Report (Part 015 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `15 / 210` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (646 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 152. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1615-L1619` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1659) · [Before (L1615-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1615-L1619)

```diff
-         if ("call" === mD || "variable" === mD) return function(DD, ED, aD, cD) {
-           const mD = (0, vD.l)(DD).file,
-             TD = DE(mD, ED).filter((DD => !cD || kD().isCallExpression(DD.parent) && DD.parent.expression === DD));
-           return (0, vD.d)(DD, TD.map((DD => EE(DD, aD, mD))))
-         }(DD, aD, cD, "call" === mD);
+         if ("call" === cU || "variable" === cU) return hp(UU, aU, EU, "call" === cU);
```

#### 153. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1621-L1622` → after: `L1661-L1662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1661-L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1661-L1662) · [Before (L1621-L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1621-L1622)

```diff
-           const ED = `(["'])${function(DD){return DD.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(aD)}\\1`;
-           return ("comparedBlock" === mD ? [`\\b\\w*[Bb]lock\\w*\\s*[!=]==?\\s*${ED}`, `${ED}\\s*[!=]==?\\s*\\w*[Bb]lock\\w*\\b`] : [`[!=]==?\\s*${ED}`, `${ED}\\s*[!=]==?`, `\\bcase\\s+${ED}\\s*:`, `\\.includes\\(\\s*${ED}\\s*\\)`]).reduce(((DD, ED) => DD.replace(new RegExp(ED, " … [truncated]
+           const pU = `(["'])${cp(aU)}\\1`;
+           return ("comparedBlock" === cU ? [`\\b\\w*[Bb]lock\\w*\\s*[!=]==?\\s*${pU}`, `${pU}\\s*[!=]==?\\s*\\w*[Bb]lock\\w*\\b`] : [`[!=]==?\\s*${pU}`, `${pU}\\s*[!=]==?`, `\\bcase\\s+${pU}\\s*:`, `\\.includes\\(\\s*${pU}\\s*\\)`]).reduce(((UU, pU) => UU.replace(new RegExp(pU, " … [truncated]
```

#### 154. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1632` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1672) · [Before (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1632)

```diff
-       return "export" === DD.kind ? 'The "global." lines are gone: World Code finds your callbacks by their names.' : "customAttributes" === DD.kind ? `The enchantment given to ${DD.method} is now in { customAttributes: ... }.` : "content" === DD.kind ? `The text given to ${DD.me … [truncated]
+       return "export" === UU.kind ? 'The "global." lines are gone: World Code finds your callbacks by their names.' : "customAttributes" === UU.kind ? `The enchantment given to ${UU.method} is now in { customAttributes: ... }.` : "content" === UU.kind ? `The text given to ${UU.me … [truncated]
```

#### 155. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1635` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1675) · [Before (L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1635)

```diff
-   55737: (DD, ED, aD) => {
+   55967: (UU, pU, aU) => {
```

#### 156. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1637` → after: `L1677-L1680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1677-L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1677-L1680) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1637)

```diff
-       A: () => fD,
+       C: () => BU,
+       D: () => jU,
+       G: () => QU,
+       J: () => tU,
```

#### 157. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1644-L1649` → after: `L1685-L1689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1685-L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1685-L1689) · [Before (L1644-L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1644-L1649)

```diff
-       n: () => AD,
-       p: () => QD,
-       q: () => YD,
-       r: () => rD,
-       u: () => xD,
-       x: () => zD
+       o: () => eU,
+       s: () => gU,
+       t: () => qU,
+       w: () => zU,
+       z: () => kU
```

#### 158. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1651-L1652` → after: `L1691-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1691-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1691-L1692) · [Before (L1651-L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1651-L1652)

```diff
-     var cD = aD(55597),
-       mD = aD(55606),
+     var EU = aU(55793),
+       cU = aU(55810),
```

#### 159. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1654-L1663` → after: `L1694-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1694-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1694-L1703) · [Before (L1654-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1654-L1663)

```diff
-       TD = aD(140),
-       vD = aD(8535),
-       nD = aD(55582),
-       sD = aD(55590),
-       ID = aD(55584),
-       uD = aD(55702),
-       yD = aD(43381),
-       SD = aD(55746),
-       CD = aD(55720),
-       FD = aD(55694);
+       dU = aU(139),
+       HU = aU(8649),
+       sU = aU(55777),
+       hU = aU(55786),
+       DU = aU(55780),
+       vU = aU(55928),
+       AU = aU(43612),
+       nU = aU(55970),
+       MU = aU(55947),
+       KU = aU(55919);
```

#### 160. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1682` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1722) · [Before (L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1682)

```diff
-             ["/globals.d.ts", nD.d],
+             ["/globals.d.ts", sU.c],
```

#### 161. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1687` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1727) · [Before (L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1687)

```diff
-             ["/globals.d.ts", ID.d],
+             ["/globals.d.ts", DU.c],
```

#### 162. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1690` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1730) · [Before (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1690)

```diff
-         aD = cD.f(cD.b(TD), [...TD.keys()], kD(), {
+         aU = EU.c(EU.b(dU), [...dU.keys()], XU(), {
```

#### 163. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1722` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1762) · [Before (L1722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1722)

```diff
-       return mD(DD), cD && (0, CD.g)(cD, DD) ? cD : void 0
+       return cU(UU), EU && (0, MU.h)(EU, UU) ? EU : void 0
```

#### 164. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1741` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1781) · [Before (L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1741)

```diff
-       if (cD) return `"${cD}"`;
+       if (EU) return `"${EU}"`;
```

#### 165. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1746` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1786) · [Before (L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1746)

```diff
-       if (mD.length > 0) return mD.slice(0, 2).map((DD => `"${DD}"`)).join(" or ");
+       if (cU.length > 0) return cU.slice(0, 2).map((UU => `"${UU}"`)).join(" or ");
```

#### 166. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1756` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1796) · [Before (L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1756)

```diff
-       return TD ? `"${TD.option}"` : void 0
+       return dU ? `"${dU.option}"` : void 0
```

#### 167. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1820-L1821` → after: `L1869-L1870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1869-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1869-L1870) · [Before (L1820-L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1820-L1821)

```diff
-           aD = null !== (ID = null === (uD = DD.split("\n")[ED]) || void 0 === uD ? void 0 : uD.trim()) && void 0 !== ID ? ID : "",
-           cD = aD.length > 40 ? `${aD.slice(0,37)}...` : aD,
+           aU = null !== (DU = null === (vU = UU.split("\n")[pU]) || void 0 === vU ? void 0 : vU.trim()) && void 0 !== DU ? DU : "",
+           EU = aU.length > 40 ? `${aU.slice(0,37)}...` : aU,
```

#### 168. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1823` → after: `L1872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1872) · [Before (L1823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1823)

```diff
-         nD.add(`Line ${ED+1} stops all of this code from running: "${cD}" (${TD}).`)
+         sU.add(`Line ${pU+1} stops all of this code from running: "${EU}" (${dU}).`)
```

#### 169. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1826-L1833` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1875) · [Before (L1826-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1826-L1833)

```diff
-         FD = function(DD) {
-           const ED = new Set,
-             aD = DD => {
-               kD().isParenthesizedExpression(DD) ? aD(DD.expression) : kD().isBinaryExpression(DD) && DD.operatorToken.kind === kD().SyntaxKind.CommaToken ? (aD(DD.left), aD(DD.right)) : kD().isBinaryExpression(DD) && DD.operatorToken.kind === kD().SyntaxKind.EqualsToken && kD(). … [truncated]
-             };
-           for (const cD of DD.statements) kD().isExpressionStatement(cD) && aD(cD.expression);
-           return ED
-         }(mD);
+         KU = ZU(cU);
```

#### 170. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1839-L1841` → after: `L1881-L1883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1881-L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1881-L1883) · [Before (L1839-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1839-L1841)

```diff
-             aD = null !== (JD = null === (RD = DD.split("\n")[ED]) || void 0 === RD ? void 0 : RD.trim()) && void 0 !== JD ? JD : "",
-             cD = aD.length > 40 ? `${aD.slice(0,37)}...` : aD;
-           nD.add(`Line ${ED+1} never runs: "${cD}" comes after a return, which ends the function first.`);
+             aU = null !== (NU = null === (LU = UU.split("\n")[pU]) || void 0 === LU ? void 0 : LU.trim()) && void 0 !== NU ? NU : "",
+             EU = aU.length > 40 ? `${aU.slice(0,37)}...` : aU;
+           sU.add(`Line ${pU+1} never runs: "${EU}" comes after a return, which ends the function first.`);
```

#### 171. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1846` → after: `L1888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1888) · [Before (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1846)

```diff
-           const ED = qD.start + (null !== (XD = qD.length) && void 0 !== XD ? XD : 0),
+           const pU = ZU.start + (null !== (GU = ZU.length) && void 0 !== GU ? GU : 0),
```

#### 172. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1849` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1891) · [Before (L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1849)

```diff
-             TD = new RegExp(`^${aD.replaceAll("$","\\$")}\\s*=[^=]`, "m").test(DD) || FD.has(aD),
+             dU = new RegExp(`^${aU.replaceAll("$","\\$")}\\s*=[^=]`, "m").test(UU) || KU.has(aU),
```

#### 173. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1852-L1853` → after: `L1894-L1895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1894-L1895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1894-L1895) · [Before (L1852-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1852-L1853)

```diff
-             uD = new RegExp(`//\\s*(?:const|let|var)\\s+${aD.replaceAll("$","\\$")}\\b`).test(DD),
-             SD = new RegExp(`typeof\\s+${aD.replaceAll("$","\\$")}\\b`).test(DD);
+             vU = new RegExp(`//\\s*(?:const|let|var)\\s+${aU.replaceAll("$","\\$")}\\b`).test(UU),
+             nU = new RegExp(`typeof\\s+${aU.replaceAll("$","\\$")}\\b`).test(UU);
```

#### 174. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1858` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1900) · [Before (L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1858)

```diff
-           nD.add(jD ? `Line ${CD+1} uses "${aD}", which is never set, so it throws there. Did you mean "${jD}"?` : `Line ${CD+1} uses "${aD}", which isn't set there, so it throws when that line runs.`);
+           sU.add(VU ? `Line ${MU+1} uses "${aU}", which is never set, so it throws there. Did you mean "${VU}"?` : `Line ${MU+1} uses "${aU}", which isn't set there, so it throws when that line runs.`);
```

#### 175. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1864` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1906) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1864)

```diff
-         const aD = qD.start + (null !== (jD = qD.length) && void 0 !== jD ? jD : 0),
+         const aU = ZU.start + (null !== (VU = ZU.length) && void 0 !== VU ? VU : 0),
```

#### 176. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1875-L1877` → after: `L1917-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1917-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1917-L1919) · [Before (L1875-L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1875-L1877)

```diff
-             aD = null !== (LD = null === DD || void 0 === DD || null === (xD = DD[1]) || void 0 === xD ? void 0 : xD.replace("-", " to ")) && void 0 !== LD ? LD : "a different number of",
-             mD = Number(null !== (iD = null === DD || void 0 === DD ? void 0 : DD[2]) && void 0 !== iD ? iD : cD.arguments.length);
-           nD.add(`${uD} needs ${aD} ${"1"===aD?"value":"values"}, but this line gives it ${mD}.`);
+             aU = null !== (iU = null === UU || void 0 === UU || null === (jU = UU[1]) || void 0 === jU ? void 0 : jU.replace("-", " to ")) && void 0 !== iU ? iU : "a different number of",
+             cU = Number(null !== (eU = null === UU || void 0 === UU ? void 0 : UU[2]) && void 0 !== eU ? eU : EU.arguments.length);
+           sU.add(`${vU} needs ${aU} ${"1"===aU?"value":"values"}, but this line gives it ${cU}.`);
```

#### 177. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1886` → after: `L1928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1928) · [Before (L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1886)

```diff
-             sD = (null !== (zD = null === DD || void 0 === DD ? void 0 : DD.properties) && void 0 !== zD ? zD : []).flatMap((DD => DD.name && (kD().isIdentifier(DD.name) || kD().isStringLiteral(DD.name)) ? [{
+             hU = (null !== (QU = null === UU || void 0 === UU ? void 0 : UU.properties) && void 0 !== QU ? QU : []).flatMap((UU => UU.name && (XU().isIdentifier(UU.name) || XU().isStringLiteral(UU.name)) ? [{
```

#### 178. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1890` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1932) · [Before (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1890)

```diff
-             yD = null !== (fD = null === (lD = ED.match(/'([^']*)' does not exist/)) || void 0 === lD ? void 0 : lD[1]) && void 0 !== fD ? fD : gD,
+             AU = null !== (tU = null === (JU = pU.match(/'([^']*)' does not exist/)) || void 0 === JU ? void 0 : JU[1]) && void 0 !== tU ? tU : gU,
```

#### 179. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1892` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1934) · [Before (L1892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1892)

```diff
-             jD = FD.length > 0 ? FD : [{
+             VU = KU.length > 0 ? KU : [{
```

#### 180. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1896` → after: `L1938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1938) · [Before (L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1896)

```diff
-             VD = aD ? ` It takes ${(0,CD.c)(vD,aD)}.` : " Check the Docs for its settings.";
+             bU = aU ? ` It takes ${(0,MU.b)(HU,aU)}.` : " Check the Docs for its settings.";
```

#### 181. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1902-L1903` → after: `L1944-L1945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1944-L1945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1944-L1945) · [Before (L1902-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1902-L1903)

```diff
-             const DD = (0, TD.b)(SD.h, ED),
-               aD = void 0 !== DD && mD.includes(DD) && !sD.some((aD => aD.name === DD || aD.name !== ED && (0, TD.b)(SD.h, aD.name) === DD));
+             const UU = (0, dU.c)(nU.d, pU),
+               aU = void 0 !== UU && cU.includes(UU) && !hU.some((aU => aU.name === UU || aU.name !== pU && (0, dU.c)(nU.d, aU.name) === UU));
```

#### 182. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1905` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1947) · [Before (L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1905)

```diff
-             void 0 !== kD && vD.getTypeAtLocation(kD).getCallSignatures().length > 0 || mD.includes(ED) || (cD = aD ? `"${DD}"` : tD(ED, mD)), nD.add(`${uD} has no setting called "${ED}".${cD?` Did you mean ${cD}?`:VD}`)
+             void 0 !== XU && HU.getTypeAtLocation(XU).getCallSignatures().length > 0 || cU.includes(pU) || (EU = aU ? `"${UU}"` : PU(pU, cU)), sU.add(`${vU} has no setting called "${pU}".${EU?` Did you mean ${EU}?`:bU}`)
```

#### 183. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1909` → after: `L1951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1951) · [Before (L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1909)

```diff
-         const ZD = null !== (wD = null === UD || void 0 === UD ? void 0 : UD.initializer) && void 0 !== wD ? wD : ID,
+         const mU = null !== (fU = null === uU || void 0 === uU ? void 0 : uU.initializer) && void 0 !== fU ? fU : DU,
```

#### 184. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1911-L1912` → after: `L1953-L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1953-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1953-L1954) · [Before (L1911-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1911-L1912)

```diff
-         if (ZD && (0, CD.l)(ZD, OD, mD, vD)) continue;
-         const dD = (0, CD.J)(OD),
+         if (mU && (0, MU.p)(mU, wU, cU, HU)) continue;
+         const OU = (0, MU.M)(wU),
```

#### 185. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1914` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1956) · [Before (L1914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1914)

```diff
-           EE = null !== (MD = null === ZD || void 0 === ZD ? void 0 : ZD.getText(mD)) && void 0 !== MD ? MD : pD,
+           pp = null !== (WU = null === mU || void 0 === mU ? void 0 : mU.getText(cU)) && void 0 !== WU ? WU : oU,
```

#### 186. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1918` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1960) · [Before (L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1918)

```diff
-           const ED = null === (hD = new RegExp(`(?:^|[{,])\\s*${aE.replaceAll("$","\\$")}\\s*:\\s*(["'])([^"'\\n]*)\\1`, "m").exec(DD)) || void 0 === hD ? void 0 : hD[2];
+           const pU = null === (yU = new RegExp(`(?:^|[{,])\\s*${ap.replaceAll("$","\\$")}\\s*:\\s*(["'])([^"'\\n]*)\\1`, "m").exec(UU)) || void 0 === yU ? void 0 : yU[2];
```

#### 187. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1921` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1963) · [Before (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1921)

```diff
-             nD.add(`${uD} has no ${DE} called "${ED}" (${EE}).${DD?` Did you mean ${DD}?`:""}`)
+             sU.add(`${vU} has no ${Up} called "${pU}" (${pp}).${UU?` Did you mean ${UU}?`:""}`)
```

#### 188. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1925` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1967) · [Before (L1925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1925)

```diff
-         if (OD && ZD && (0, CD.e)(vD, vD.getTypeAtLocation(ZD), OD)) continue;
+         if (wU && mU && (0, MU.f)(HU, HU.getTypeAtLocation(mU), wU)) continue;
```

#### 189. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1927` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1969) · [Before (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1927)

```diff
-           const DD = ZD && kD().isStringLiteral(ZD) ? ZD : void 0,
+           const UU = mU && XU().isStringLiteral(mU) ? mU : void 0,
```

#### 190. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1929-L1930` → after: `L1971-L1972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1971-L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1971-L1972) · [Before (L1929-L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1929-L1930)

```diff
-             aD = DD && !UD ? `${uD} has no ${DE} called ${YD=gD,YD.startsWith('"')?YD:`"${YD}"`}.` : `${uD} can't take ${gD} there.`;
-           nD.add(`${aD}${ED?` Did you mean ${ED}?`:" Check the Docs for what it takes."}`);
+             aU = UU && !uU ? `${vU} has no ${Up} called ${kU=gU,kU.startsWith('"')?kU:`"${kU}"`}.` : `${vU} can't take ${gU} there.`;
+           sU.add(`${aU}${pU?` Did you mean ${pU}?`:" Check the Docs for what it takes."}`);
```

#### 191. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1935` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1977) · [Before (L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1935)

```diff
-           nD.add(`${uD} needs ${cE} in ${gD}: it takes ${(0,CD.c)(vD,OD)}.`);
+           sU.add(`${vU} needs ${Ep} in ${gU}: it takes ${(0,MU.b)(HU,wU)}.`);
```

#### 192. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1938-L1939` → after: `L1980-L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1980-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1980-L1981) · [Before (L1938-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1938-L1939)

```diff
-         if (OD && ZD && (0, CD.h)(vD.getTypeAtLocation(ZD))) {
-           nD.add(`${uD} can't take ${gD} there: it takes ${(0,CD.c)(vD,OD)}.`);
+         if (wU && mU && (0, MU.l)(HU.getTypeAtLocation(mU))) {
+           sU.add(`${vU} can't take ${gU} there: it takes ${(0,MU.b)(HU,wU)}.`);
```

#### 193. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1943-L1945` → after: `L1985-L1987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1985-L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1985-L1987) · [Before (L1943-L1945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1943-L1945)

```diff
-         if (mE && (0, CD.h)(mE) && !vD.isArrayType(mE) && !vD.isTupleType(mE)) {
-           const DD = (0, CD.H)(vD, OD);
-           nD.add(`${uD} needs settings in { } there${DD?`, like ${DD}`:""}, not ${gD}.`);
+         if (cp && (0, MU.l)(cp) && !HU.isArrayType(cp) && !HU.isTupleType(cp)) {
+           const UU = (0, MU.I)(HU, wU);
+           sU.add(`${vU} needs settings in { } there${UU?`, like ${UU}`:""}, not ${gU}.`);
```

#### 194. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1950` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1992) · [Before (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1950)

```diff
-           vE = null !== (QD = null === (rD = vD.getResolvedSignature(cD)) || void 0 === rD || null === (BD = rD.parameters[TE]) || void 0 === BD ? void 0 : BD.name) && void 0 !== QD ? QD : "that part",
+           Hp = null !== (zU = null === (BU = HU.getResolvedSignature(EU)) || void 0 === BU || null === (YU = BU.parameters[dp]) || void 0 === YU ? void 0 : YU.name) && void 0 !== zU ? zU : "that part",
```

#### 195. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1953` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1995) · [Before (L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1953)

```diff
-         "string" === kE ? nD.add(`${uD} needs ${vE} as text, but ${gD} is ${sE} here.`) : "number" === kE ? nD.add(`${uD} needs ${vE} as a number, but ${gD} is ${sE} here.`) : nD.add(`${uD} can't take ${gD} there${OD?`: it takes ${(0,CD.c)(vD,OD)}`:". Check the Docs for what it t … [truncated]
+         "string" === Xp ? sU.add(`${vU} needs ${Hp} as text, but ${gU} is ${hp} here.`) : "number" === Xp ? sU.add(`${vU} needs ${Hp} as a number, but ${gU} is ${hp} here.`) : sU.add(`${vU} can't take ${gU} there${wU?`: it takes ${(0,MU.b)(HU,wU)}`:". Check the Docs for what it t … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1956` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L1998) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1956)

```diff
-       return [...nD, ...(0, CD.F)(mD, vD), ...(0, CD.C)(mD, vD)]
+       return [...sU, ...(0, MU.E)(cU, HU), ...(0, MU.A)(cU, HU)]
```

#### 197. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1993` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2035) · [Before (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1993)

```diff
-           kD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD[1]) && void 0 !== aD ? aD : null === DD || void 0 === DD ? void 0 : DD[2];
+           XU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU[1]) && void 0 !== aU ? aU : null === UU || void 0 === UU ? void 0 : UU[2];
```

#### 198. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1995` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2037) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1995)

```diff
-         if (kD) ED.set(kD, (null !== (cD = ED.get(kD)) && void 0 !== cD ? cD : 0) + 1)
+         if (XU) pU.set(XU, (null !== (EU = pU.get(XU)) && void 0 !== EU ? EU : 0) + 1)
```

#### 199. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1999` → after: `L2041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2041) · [Before (L1999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L1999)

```diff
-         return aD > 1 ? [`${ED} is in the code ${aD} times, so only the last one runs. Put them together in one ${ED}.`] : []
+         return aU > 1 ? [`${pU} is in the code ${aU} times, so only the last one runs. Put them together in one ${pU}.`] : []
```

#### 200. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2008` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2050) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2008)

```diff
-           const cD = null !== (ED = null === (aD = TD[DD]) || void 0 === aD ? void 0 : aD.trim()) && void 0 !== ED ? ED : "";
+           const EU = null !== (pU = null === (aU = dU[UU]) || void 0 === aU ? void 0 : aU.trim()) && void 0 !== pU ? pU : "";
```

#### 201. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2011` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2053) · [Before (L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2011)

```diff
-             text: cD.length > 50 ? `${cD.slice(0,47)}...` : cD
+             text: EU.length > 50 ? `${EU.slice(0,47)}...` : EU
```

#### 202. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2019` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2061) · [Before (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2019)

```diff
-           ED = new RegExp(`^(?:async\\s+)?function\\s*\\*?\\s*${DD}\\s*\\(|^${DD}\\s*=`),
+           pU = new RegExp(`^(?:async\\s+)?function\\s*\\*?\\s*${UU}\\s*\\(|^${UU}\\s*=`),
```

#### 203. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2023` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2065) · [Before (L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2023)

```diff
-       const ID = null !== (aD = null === (cD = /"([^"]+)"/.exec(DD)) || void 0 === cD ? void 0 : cD[1]) && void 0 !== aD ? aD : null === (mD = /^api\.[\w$]+/.exec(DD)) || void 0 === mD ? void 0 : mD[0];
+       const DU = null !== (aU = null === (EU = /"([^"]+)"/.exec(UU)) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : null === (cU = /^api\.[\w$]+/.exec(UU)) || void 0 === cU ? void 0 : cU[0];
```

#### 204. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2027` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2069) · [Before (L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2027)

```diff
-         SD = null !== (kD = yD.find((DD => !uD.has(TD[DD])))) && void 0 !== kD ? kD : yD[0];
+         nU = null !== (XU = AU.find((UU => !vU.has(dU[UU])))) && void 0 !== XU ? XU : AU[0];
```

#### 205. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2072` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2114) · [Before (L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2072)

```diff
-         return [`Line ${ED.getLineAndCharacterOfPosition(DD.at).line+1} uses "CONFIG.${DD.name}", but CONFIG has no ${DD.name}, so it is undefined there. Add ${DD.name} to CONFIG.`]
+         return [`Line ${pU.getLineAndCharacterOfPosition(UU.at).line+1} uses "CONFIG.${UU.name}", but CONFIG has no ${UU.name}, so it is undefined there. Add ${UU.name} to CONFIG.`]
```

#### 206. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2078` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2120) · [Before (L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2078)

```diff
-       const cD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== ED.path && (0, yD.f)(ED.path)),
+       const EU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== pU.path && (0, AU.g)(pU.path)),
```

#### 207. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2083-L2112` → after: `L2125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2125) · [Before (L2083-L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2083-L2112)

```diff
-         sD = vD.some(iD) ? function(DD, ED) {
-           const aD = function(DD, ED) {
-               const aD = (0, uD.E)(DD, ED),
-                 cD = new Set,
-                 mD = DD => {
-                   var ED;
-                   const aD = null !== (ED = (0, FD.i)(DD)) && void 0 !== ED ? ED : kD().isFunctionExpression(DD) || kD().isClassExpression(DD) ? DD.name : void 0;
-                   aD ? cD.add(aD.text) : !kD().isIdentifier(DD) || !(0, CD.s)(DD) || kD().isPrefixUnaryExpression(DD.parent) || kD().isPostfixUnaryExpression(DD.parent) || kD().isBinaryExpression(DD.parent) && DD.parent.left === DD && DD.parent.operatorToken.kind !== kD().SyntaxK … [truncated]
-                 };
-               return mD(aD), cD
-             }(DD.before, ED),
-             cD = DD => {
-               const ED = new Map;
-               for (const cD of DD.split("\n")) {
-                 var aD;
-                 const DD = cD.trim();
- ... (14 more removed lines; see GitHub link above)
+         sU = dU.some(eU) ? wU(pU, cU) : void 0;
```

#### 208. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2127` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2173) · [Before (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2127)

```diff
-   10999: (DD, ED, aD) => {
+   11128: (UU, pU, aU) => {
```

#### 209. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2129` → after: `L2175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2175) · [Before (L2129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2129)

```diff
-       c: () => mD
+       e: () => cU
```

#### 210. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2131` → after: `L2177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2177) · [Before (L2131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2131)

```diff
-     var cD = aD(1435);
+     var EU = aU(1455);
```

#### 211. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2150` → after: `L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2196) · [Before (L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2150)

```diff
-   55870: (DD, ED, aD) => {
+   56111: (UU, pU, aU) => {
```

#### 212. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2158-L2159` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2204-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2204-L2205) · [Before (L2158-L2159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2158-L2159)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 213. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2161-L2170` → after: `L2207-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2207-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2207-L2216) · [Before (L2161-L2170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2161-L2170)

```diff
-       TD = aD(55819),
-       vD = aD(55862),
-       nD = aD(55849),
-       sD = aD(43329),
-       ID = aD(55858),
-       uD = aD(55841),
-       yD = aD(55839),
-       SD = aD(55823),
-       CD = aD(1618),
-       FD = (aD(55875), aD(1435));
+       dU = aU(56061),
+       HU = aU(56106),
+       sU = aU(56091),
+       hU = aU(43568),
+       DU = aU(56099),
+       vU = aU(56088),
+       AU = aU(56086),
+       nU = aU(56068),
+       MU = aU(1685),
+       KU = (aU(56114), aU(1455));
```

#### 214. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2210` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2273) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2210)

```diff
-           maxLength: SD.f,
+           maxLength: nU.h,
```

#### 215. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2217` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2280) · [Before (L2217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2217)

```diff
-             DD.stopPropagation(), "Escape" !== DD.key || (0, CD.c)(DD.nativeEvent) || (DD.preventDefault(), mD(null))
+             UU.stopPropagation(), "Escape" !== UU.key || (0, MU.f)(UU.nativeEvent) || (UU.preventDefault(), cU(null))
```

#### 216. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2241-L2242` → after: `L2304-L2305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2304-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2304-L2305) · [Before (L2241-L2242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2241-L2242)

```diff
-       const kD = (0, SD.i)(ED),
-         TD = (0, yD.l)(ED.provider, ED.baseUrl, !0),
+       const XU = (0, nU.k)(pU),
+         dU = (0, AU.j)(pU.provider, pU.baseUrl, !0),
```

#### 217. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2264` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2327) · [Before (L2264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2264)

```diff
-             "aria-label": `Edit ${kD} key`,
+             "aria-label": `Edit ${XU} key`,
```

#### 218. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2269` → after: `L2332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2332) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2269)

```diff
-             "aria-label": `Rename ${kD} key`,
+             "aria-label": `Rename ${XU} key`,
```

#### 219. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2291` → after: `L2354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2354) · [Before (L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2291)

```diff
-         eD = `${yD}-${null!==(ED=null===ID||void 0===ID?void 0:ID.keyId)&&void 0!==ED?ED:"botxd"}-${null!==(aD=null===ID||void 0===ID?void 0:ID.modelId)&&void 0!==aD?aD:"botxd"}`.replace(/[^\w-]/g, "_"),
+         CU = `${AU}-${null!==(pU=null===DU||void 0===DU?void 0:DU.keyId)&&void 0!==pU?pU:"botxd"}-${null!==(aU=null===DU||void 0===DU?void 0:DU.modelId)&&void 0!==aU?aU:"botxd"}`.replace(/[^\w-]/g, "_"),
```

#### 220. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2295-L2297` → after: `L2358-L2360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2358-L2360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2358-L2360) · [Before (L2295-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2295-L2297)

```diff
-         "data-key-id": null !== (mD = null === ID || void 0 === ID ? void 0 : ID.keyId) && void 0 !== mD ? mD : "botxd",
-         "data-model-id": null !== (TD = null === ID || void 0 === ID ? void 0 : ID.modelId) && void 0 !== TD ? TD : "botxd",
-         title: null !== jD && void 0 !== jD ? jD : void 0,
+         "data-key-id": null !== (cU = null === DU || void 0 === DU ? void 0 : DU.keyId) && void 0 !== cU ? cU : "botxd",
+         "data-model-id": null !== (dU = null === DU || void 0 === DU ? void 0 : DU.modelId) && void 0 !== dU ? dU : "botxd",
+         title: null !== VU && void 0 !== VU ? VU : void 0,
```

#### 221. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2305` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2368) · [Before (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2305)

```diff
-           "aria-describedby": nD ? eD : void 0,
+           "aria-describedby": sU ? CU : void 0,
```

#### 222. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2332` → after: `L2395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2395) · [Before (L2332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2332)

```diff
-         RH: sD,
+         zI: hU,
```

#### 223. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2342` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2405) · [Before (L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2342)

```diff
-       } = (0, SD.o)(), QD = (0, TD.R)(), rD = (0, nD.r)();
+       } = (0, nU.m)(), xU = (0, dU.Z)(), zU = (0, sU.r)();
```

#### 224. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2344` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2407) · [Before (L2344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2344)

```diff
-         TD.Q.refresh(), nD.k.refresh(), (0, ID.h)()
+         dU.V.refresh(), sU.m.refresh(), (0, DU.i)()
```

#### 225. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2346` → after: `L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2409) · [Before (L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2346)

```diff
-       const qD = (0, TD.D)(QD),
+       const BU = (0, dU.N)(xU),
```

#### 226. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2350-L2365` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2413) · [Before (L2350-L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2350-L2365)

```diff
-         [xD] = (0, cD.useState)((() => function(DD) {
-           const ED = DD.map(((DD, ED) => {
-             var aD;
-             return {
-               id: DD.id,
-               at: null !== (aD = DD.usedAt) && void 0 !== aD ? aD : 0,
-               i: ED
-             }
-           })).sort(((DD, ED) => ED.at - DD.at || ED.i - DD.i));
-           return new Set(ED.slice(0, bD).map((DD => {
-             let {
-               id: ED
-             } = DD;
-             return ED
-           })))
-         }(ND))),
+         [iU] = (0, EU.useState)((() => TU(RU))),
```

#### 227. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2378` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2426) · [Before (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2378)

```diff
-         hD = `${ED}-model`,
+         JU = `${pU}-model`,
```

#### 228. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2389` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2437) · [Before (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2389)

```diff
-               KD(cD), TD.Q.unpick()
+               PU(EU), dU.V.unpick()
```

#### 229. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2393` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2441) · [Before (L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2393)

```diff
-           }, null !== (mD = null === cD || void 0 === cD ? void 0 : cD.modelId) && void 0 !== mD ? mD : "botxd")
+           }, null !== (cU = null === EU || void 0 === EU ? void 0 : EU.modelId) && void 0 !== cU ? cU : "botxd")
```

#### 230. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2399-L2402` → after: `L2447-L2450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2447-L2450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2447-L2450) · [Before (L2399-L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2399-L2402)

```diff
-         children: [YD("Bot.xd (free)", (0, nD.e)(rD), null, (0, nD.f)(rD)), (0, FD.jsx)(AD, {
-           name: TD.x,
-           hint: (0, TD.n)(QD),
-           hintAction: null === qD && (0, FD.jsx)(vD.c, {
+         children: [yU("Bot.xd (free)", (0, sU.b)(zU), null, (0, sU.d)(zU)), (0, KU.jsx)(lU, {
+           name: dU.F,
+           hint: (0, dU.o)(xU),
+           hintAction: null === BU && (0, KU.jsx)(HU.e, {
```

#### 231. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2410` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2458) · [Before (L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2410)

```diff
-             (0, TD.f)(null !== (DD = null === (ED = QD.status) || void 0 === ED ? void 0 : ED.provider) && void 0 !== DD ? DD : "ovh") && TD.Q.OC()
+             (0, dU.h)(null !== (UU = null === (pU = xU.status) || void 0 === pU ? void 0 : pU.provider) && void 0 !== UU ? UU : "ovh") && dU.V.mM()
```

#### 232. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2420` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2468) · [Before (L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2420)

```diff
-           const nD = (0, SD.i)(DD),
+           const sU = (0, nU.k)(UU),
```

#### 233. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2422-L2423` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2470-L2471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2470-L2471) · [Before (L2422-L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2422-L2423)

```diff
-             jD = ID ? null !== (ED = DD.models.find((ED => ED.id === DD.usedModelId))) && void 0 !== ED ? ED : (0, uD.d)(DD.models) : void 0,
-             bD = null !== (aD = null === (cD = oD[DD.id]) || void 0 === cD ? void 0 : cD.trim().toLowerCase()) && void 0 !== aD ? aD : "",
+             VU = DU ? null !== (pU = UU.models.find((pU => pU.id === UU.usedModelId))) && void 0 !== pU ? pU : (0, vU.c)(UU.models) : void 0,
+             TU = null !== (aU = null === (EU = GU[UU.id]) || void 0 === EU ? void 0 : EU.trim().toLowerCase()) && void 0 !== aU ? aU : "",
```

#### 234. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2436-L2437` → after: `L2484-L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2484-L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2484-L2485) · [Before (L2436-L2437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2436-L2437)

```diff
-                 keyName: null !== (TD = DD.name) && void 0 !== TD ? TD : "",
-                 placeholder: (0, yD.l)(DD.provider, DD.baseUrl),
+                 keyName: null !== (dU = UU.name) && void 0 !== dU ? dU : "",
+                 placeholder: (0, AU.j)(UU.provider, UU.baseUrl),
```

#### 235. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2452` → after: `L2500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2500) · [Before (L2452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2452)

```diff
-                 "aria-label": `Check ${nD} for new models`,
+                 "aria-label": `Check ${sU} for new models`,
```

#### 236. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2460` → after: `L2508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2508) · [Before (L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2460)

```diff
-                 "aria-label": `Remove ${nD} key`,
+                 "aria-label": `Remove ${sU} key`,
```

#### 237. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2468` → after: `L2516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2516) · [Before (L2468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2468)

```diff
-                 "aria-label": `Remove ${nD} key?`,
+                 "aria-label": `Remove ${sU} key?`,
```

#### 238. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2474` → after: `L2522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2522) · [Before (L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2474)

```diff
-                   "aria-label": `Yes, remove ${nD} key`,
+                   "aria-label": `Yes, remove ${sU} key`,
```

#### 239. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2481` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2529) · [Before (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2481)

```diff
-                   "aria-label": `No, keep ${nD} key`,
+                   "aria-label": `No, keep ${sU} key`,
```

#### 240. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2495-L2497` → after: `L2543-L2545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2543-L2545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2543-L2545) · [Before (L2495-L2497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2495-L2497)

```diff
-               "aria-label": `Find a model from ${nD}`,
-               placeholder: `Find a model (${DD.models.length})`,
-               value: null !== (vD = oD[DD.id]) && void 0 !== vD ? vD : "",
+               "aria-label": `Find a model from ${sU}`,
+               placeholder: `Find a model (${UU.models.length})`,
+               value: null !== (HU = GU[UU.id]) && void 0 !== HU ? HU : "",
```

#### 241. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2508` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2556) · [Before (L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2508)

```diff
-             }), AD.map((ED => YD(ED.name, ED.tier ? uD.n[ED.tier] : "", {
+             }), lU.map((pU => yU(pU.name, pU.tier ? vU.i[pU.tier] : "", {
```

#### 242. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2513` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2561) · [Before (L2513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2513)

```diff
-               "aria-label": `Show all ${nD} models`,
+               "aria-label": `Show all ${sU} models`,
```

#### 243. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2527` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2575) · [Before (L2527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2527)

```diff
-     const ND = new sD.c(TD.b, {
+     const FU = new hU.b(dU.c, {
```

#### 244. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2533` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2581) · [Before (L2533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2533)

```diff
-         } = await aD.e(194).then((() => aD(10996)));
+         } = await aU.e(195).then((() => aU(11125)));
```

#### 245. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2543` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2591) · [Before (L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2543)

```diff
-       return !(!(0, TD.f)(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.provider) && void 0 !== ED ? ED : "ovh") && !await ND.ask()) && (TD.Q.OC(), !0)
+       return !(!(0, dU.h)(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.provider) && void 0 !== pU ? pU : "ovh") && !await FU.ask()) && (dU.V.mM(), !0)
```

#### 246. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2546` → after: `L2594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2594) · [Before (L2546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2546)

```diff
-   55666: (DD, ED, aD) => {
+   55893: (UU, pU, aU) => {
```

#### 247. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2551-L2552` → after: `L2599-L2600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2599-L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2599-L2600) · [Before (L2551-L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2551-L2552)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 248. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2554` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2602) · [Before (L2554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2554)

```diff
-       TD = aD(1435);
+       dU = aU(1455);
```

#### 249. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2568` → after: `L2616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2616) · [Before (L2568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2568)

```diff
-       const [SD, CD] = (0, cD.useState)(sD), FD = null !== ID && void 0 !== ID ? ID : SD, jD = void 0 !== aD && !FD;
+       const [nU, MU] = (0, EU.useState)(hU), KU = null !== DU && void 0 !== DU ? DU : nU, VU = void 0 !== aU && !KU;
```

#### 250. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2583` → after: `L2631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2631) · [Before (L2583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2583)

```diff
-             children: `${ED}: ${aD}`
+             children: `${pU}: ${aU}`
```

#### 251. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2591-L2607` → after: `L2639-L2655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2639-L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2639-L2655) · [Before (L2591-L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2591-L2607)

```diff
-     var nD = aD(55817),
-       sD = aD(43269),
-       ID = aD(10332),
-       uD = aD(1583),
-       yD = aD(2012),
-       SD = aD(7544),
-       CD = aD(43343),
-       FD = aD(1911),
-       jD = aD(8492),
-       VD = aD(43335),
-       eD = aD(43381),
-       bD = aD(55672),
-       WD = aD(140),
-       wD = aD(55679),
-       MD = aD(55750),
-       AD = aD(45212),
- ... (1 more removed lines; see GitHub link above)
+     var sU = aU(56057),
+       hU = aU(43521),
+       DU = aU(10417),
+       vU = aU(1651),
+       AU = aU(2018),
+       nU = aU(7609),
+       MU = aU(43580),
+       KU = aU(1932),
+       VU = aU(8622),
+       bU = aU(43570),
+       CU = aU(43612),
+       rU = aU(55902),
+       TU = aU(139),
+       fU = aU(55904),
+       WU = aU(55978),
+       qU = aU(45374),
+ ... (1 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2616` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2664) · [Before (L2616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2616)

```diff
-           return null !== (ED = vD.path) && void 0 !== ED ? ED : "a file";
+           return null !== (pU = HU.path) && void 0 !== pU ? pU : "a file";
```

#### 253. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2620` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2668) · [Before (L2620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2620)

```diff
-           return vD.position ? `the blocks near ${null!==(aD=null===(cD=(0,AD.f)(vD.position))||void 0===cD?void 0:cD.map(Math.floor).join(", "))&&void 0!==aD?aD:vD.position}` : "the blocks around you";
+           return HU.position ? `the blocks near ${null!==(aU=null===(EU=(0,qU.h)(HU.position))||void 0===EU?void 0:EU.map(Math.floor).join(", "))&&void 0!==aU?aU:HU.position}` : "the blocks around you";
```

#### 254. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2624` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2672) · [Before (L2624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2624)

```diff
-           return vD.name ? `the docs for ${vD.name}` : `the list of ${tD(null!==(mD=vD.list)&&void 0!==mD?mD:GD)}`;
+           return HU.name ? `the docs for ${HU.name}` : `the list of ${xU(null!==(cU=HU.list)&&void 0!==cU?cU:ZU)}`;
```

#### 255. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2626-L2630` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2674) · [Before (L2626-L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2626-L2630)

```diff
-           return function(DD) {
-             const ED = void 0 === DD ? null : (0, bD.m)(DD);
-             if (null === ED) return null !== DD && void 0 !== DD ? DD : "a docs page";
-             return (0, bD.f)(ED) ? "the list of docs pages" : `the docs page ${(0,bD.i)(ED)}`
-           }(vD.url);
+           return IU(HU.url);
```

#### 256. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2632` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2676) · [Before (L2632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2632)

```diff
-           return `names for "${null!==(kD=vD.words)&&void 0!==kD?kD:""}"`;
+           return `names for "${null!==(XU=HU.words)&&void 0!==XU?XU:""}"`;
```

#### 257. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2636` → after: `L2680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2680) · [Before (L2636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2636)

```diff
-           return vD.category ? `the ready-made ${vD.category} games` : "the ready-made games";
+           return HU.category ? `the ready-made ${HU.category} games` : "the ready-made games";
```

#### 258. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2638` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2682) · [Before (L2638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2638)

```diff
-           return `the ready-made ${null!==(TD=vD.name)&&void 0!==TD?TD:"game"}`
+           return `the ready-made ${null!==(dU=HU.name)&&void 0!==dU?dU:"game"}`
```

#### 259. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2650-L2651` → after: `L2710-L2722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2710-L2722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2710-L2722) · [Before (L2650-L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2650-L2651)

```diff
-     async function HD(DD, ED) {
-       var aD;
+ 
+     function BU(UU, pU, aU) {
+       if (void 0 === UU) {
+         const UU = (0, TU.c)(WU.i, xU(null !== pU && void 0 !== pU ? pU : ZU));
+         return void 0 === UU ? `There is no list called ${pU}: ask for ${WU.h}.` : aU.index(UU)
+       }
+       const EU = aU.section(UU);
+       if (EU) return EU.text;
+       const cU = aU.find(UU, "", 3).map((UU => UU.name)).join(", ");
+       return `Nothing is called ${UU}.${""===cU?"":` The closest names are: ${cU}.`}`
+     }
+     async function uU(UU, pU) {
+       var aU;
```

#### 260. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2662` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2733) · [Before (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2662)

```diff
-           return mD((vD = DD.args.path, nD = ED.files, void 0 === vD ? "No path was given: give the path of a file from the list." : Object.hasOwn(nD, vD) ? "" === nD[vD] ? `${vD} is empty.` : nD[vD] : `There is no file called ${vD}. Their files are: ${Object.keys(nD).join(", ")} … [truncated]
+           return cU((HU = UU.args.path, sU = pU.files, void 0 === HU ? "No path was given: give the path of a file from the list." : Object.hasOwn(sU, HU) ? "" === sU[HU] ? `${HU} is empty.` : sU[HU] : `There is no file called ${HU}. Their files are: ${Object.keys(sU).join(", ")} … [truncated]
```

#### 261. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2667-L2669` → after: `L2738-L2740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2738-L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2738-L2740) · [Before (L2667-L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2667-L2669)

```diff
-             cD = Object.fromEntries(aD.map((ED => [`${eD.j}${ED}`, DD[ED]]))),
-             kD = aD.map((ED => `${eD.j}${ED}:\n${""===DD[ED]?"(empty)":DD[ED]}`)).join("\n\n"),
-             TD = aD.length > 1 ? `\n\n${(0,wD.v)(aD,eD.j)}` : "";
+             EU = Object.fromEntries(aU.map((pU => [`${CU.i}${pU}`, UU[pU]]))),
+             XU = aU.map((pU => `${CU.i}${pU}:\n${""===UU[pU]?"(empty)":UU[pU]}`)).join("\n\n"),
+             dU = aU.length > 1 ? `\n\n${(0,fU.t)(aU,CU.i)}` : "";
```

#### 262. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2671` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2742) · [Before (L2671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2671)

```diff
-             ...mD("" === kD ? `World Code has no code yet: ${eD.j}index.js is empty.` : `${kD}${TD}`),
+             ...cU("" === XU ? `World Code has no code yet: ${CU.i}index.js is empty.` : `${XU}${dU}`),
```

#### 263. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2676` → after: `L2747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2747) · [Before (L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2676)

```diff
-           return mD(await ED.viewChunk((0, AD.f)(DD.args.position)));
+           return cU(await pU.viewChunk((0, qU.h)(UU.args.position)));
```

#### 264. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2680-L2689` → after: `L2751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2751) · [Before (L2680-L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2680-L2689)

```diff
-           return mD(function(DD, ED, aD) {
-             if (void 0 === DD) {
-               const DD = (0, WD.b)(MD.n, tD(null !== ED && void 0 !== ED ? ED : GD));
-               return void 0 === DD ? `There is no list called ${ED}: ask for ${MD.m}.` : aD.index(DD)
-             }
-             const cD = aD.section(DD);
-             if (cD) return cD.text;
-             const mD = aD.find(DD, "", 3).map((DD => DD.name)).join(", ");
-             return `Nothing is called ${DD}.${""===mD?"":` The closest names are: ${mD}.`}`
-           }(DD.args.name, DD.args.list, ED.docs));
+           return cU(BU(UU.args.name, UU.args.list, pU.docs));
```

#### 265. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2691` → after: `L2753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2753) · [Before (L2691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2691)

```diff
-           return mD(await ED.fetchDocsPage(null !== (aD = DD.args.url) && void 0 !== aD ? aD : ""));
+           return cU(await pU.fetchDocsPage(null !== (aU = UU.args.url) && void 0 !== aU ? aU : ""));
```

#### 266. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2694-L2695` → after: `L2756-L2757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2756-L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2756-L2757) · [Before (L2694-L2695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2694-L2695)

```diff
-           const aD = ED.docs.searchNames(null !== (kD = DD.args.words) && void 0 !== kD ? kD : "", 20);
-           return mD(aD.length > 0 ? aD.join(", ") : `No block, item or mob name has any of the words "${null!==(TD=DD.args.words)&&void 0!==TD?TD:""}".`)
+           const aU = pU.docs.searchNames(null !== (XU = UU.args.words) && void 0 !== XU ? XU : "", 20);
+           return cU(aU.length > 0 ? aU.join(", ") : `No block, item or mob name has any of the words "${null!==(dU=UU.args.words)&&void 0!==dU?dU:""}".`)
```

#### 267. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2700` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2762) · [Before (L2700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2700)

```diff
-           return mD((0, PD.o)(DD.args.category));
+           return cU((0, lU.l)(UU.args.category));
```

#### 268. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2702-L2705` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2764) · [Before (L2702-L2705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2702-L2705)

```diff
-           return mD(function(DD, ED) {
-             const aD = void 0 === DD ? null : (0, PD.m)(DD);
-             return aD ? (0, PD.k)(aD, ED) : `There is no prefab called ${null!==DD&&void 0!==DD?DD:"that"}.\n${(0,PD.o)()}`
-           }(DD.args.name, !0 === ED.showPrefabCode))
+           return cU(FU(UU.args.name, !0 === pU.showPrefabCode))
```

#### 269. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2709-L2712` → after: `L2768-L2787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2768-L2787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2768-L2787) · [Before (L2709-L2712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2709-L2712)

```diff
-     var QD = aD(55806),
-       rD = aD(43284),
-       qD = aD(43325);
-     const BD = new qD.e("aiHelperDataSharing");
+     async function YU(UU, pU) {
+       const aU = [];
+       let EU = null;
+       for (const XU of UU) {
+         var cU;
+         const UU = await uU(XU, pU);
+         aU.push(XU.call ? {
+           ...UU.result,
+           call: XU.call
+         } : UU.result), EU = null !== (cU = UU.worldCodeFiles) && void 0 !== cU ? cU : EU
+       }
+       return {
+         results: aU,
+         worldCodeFiles: EU
+       }
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2722` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2802) · [Before (L2722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2722)

```diff
-       const aD = `\n[... ${DD.length-ED} more characters cut]`;
+       const aU = `\n[... ${UU.length-pU} more characters cut]`;
```

#### 271. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2727-L2728` → after: `L2807-L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2807-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2807-L2814) · [Before (L2727-L2728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2727-L2728)

```diff
-     var zD = aD(436),
-       fD = aD(7572);
+ 
+     function oU(UU) {
+       let pU = 2166136261;
+       for (let aU = 0; aU < UU.length; aU++) pU ^= UU.charCodeAt(aU), pU = Math.imul(pU, 16777619);
+       return (pU >>> 0).toString(16).padStart(8, "0")
+     }
+     var gU = aU(463),
+       mU = aU(7642);
```

#### 272. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2732-L2736` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2818) · [Before (L2732-L2736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2732-L2736)

```diff
-       return "system" === (null === (ED = DD[0]) || void 0 === ED ? void 0 : ED.role) ? function(DD) {
-         let ED = 2166136261;
-         for (let aD = 0; aD < DD.length; aD++) ED ^= DD.charCodeAt(aD), ED = Math.imul(ED, 16777619);
-         return (ED >>> 0).toString(16).padStart(8, "0")
-       }(DD[0].content.split("\n\n## ")[0]) : ""
+       return "system" === (null === (pU = UU[0]) || void 0 === pU ? void 0 : pU.role) ? oU(UU[0].content.split("\n\n## ")[0]) : ""
```

#### 273. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2751` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2833) · [Before (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2751)

```diff
-         clientVersion: String(zD.d),
+         clientVersion: String(gU.b),
```

#### 274. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2755` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2837) · [Before (L2755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2755)

```diff
-         safetyScores: null !== (mD = ED.safetyScores) && void 0 !== mD ? mD : []
+         safetyScores: null !== (cU = pU.safetyScores) && void 0 !== cU ? cU : []
```

#### 275. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2768` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2854) · [Before (L2768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2768)

```diff
-         this.report = DD, this.chatId = (0, fD.d)(12), this.open = new Map
+         this.report = UU, this.chatId = (0, mU.c)(12), this.open = new Map
```

#### 276. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2799-L2801` → after: `L2885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2885) · [Before (L2799-L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2799-L2801)

```diff
-         (function(DD) {
-           return (new TextEncoder).encode(JSON.stringify(DD)).length <= xD
-         })(DD) && this.report(DD)
+         Up(UU) && this.report(UU)
```

#### 277. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2812-L2818` → after: `L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2896) · [Before (L2812-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2812-L2818)

```diff
-         "yes" === ED ? await DE([DD]) : null === ED && null !== aD && function(DD, ED) {
-           ZD || (ZD = !0, BD.subscribe(dD));
-           pD.push({
-             player: DD,
-             report: ED
-           }), pD.length > gD && pD.shift()
-         }(aD, DD)
+         "yes" === pU ? await hp([UU]) : null === pU && null !== aU && Hp(aU, UU)
```

#### 278. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2830` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2915) · [Before (L2830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2830)

```diff
-       const ED = Promise.resolve().then((() => aD(55813)));
+       const pU = Promise.resolve().then((() => aU(56050)));
```

#### 279. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2840-L2843` → after: `L2925-L2928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2925-L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2925-L2928) · [Before (L2840-L2843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2840-L2843)

```diff
-     var EE = aD(55819),
-       aE = aD(412),
-       cE = aD(55813),
-       mE = aD(55849);
+     var Dp = aU(56061),
+       vp = aU(434),
+       Ap = aU(56050),
+       np = aU(56091);
```

#### 280. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2856` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2941) · [Before (L2856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2856)

```diff
-       const cD = DD => new QD.b("unavailable", aD ? `${DD} ${aD}` : DD);
+       const EU = UU => new NU.e("unavailable", aU ? `${UU} ${aU}` : UU);
```

#### 281. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2859-L2860` → after: `L2944-L2945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2944-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2944-L2945) · [Before (L2859-L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2859-L2860)

```diff
-           const DD = ED ? (0, mE.j)(ED) : null;
-           return null === DD ? new QD.b("unavailable") : "noUsageLeft" === (null === ED || void 0 === ED ? void 0 : ED.availability) ? cD(DD) : new QD.b("unavailable", DD)
+           const UU = pU ? (0, np.k)(pU) : null;
+           return null === UU ? new NU.e("unavailable") : "noUsageLeft" === (null === pU || void 0 === pU ? void 0 : pU.availability) ? EU(UU) : new NU.e("unavailable", UU)
```

#### 282. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2863` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2948) · [Before (L2863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2863)

```diff
-           return new QD.b("busy");
+           return new NU.e("busy");
```

#### 283. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2865` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2950) · [Before (L2865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2865)

```diff
-           return new QD.b("checkUnavailable");
+           return new NU.e("checkUnavailable");
```

#### 284. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2867` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2952) · [Before (L2867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2867)

```diff
-           return ED ? cD((0, mE.i)(ED)) : new QD.b("tooLarge");
+           return pU ? EU((0, np.h)(pU)) : new NU.e("tooLarge");
```

#### 285. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2869` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2954) · [Before (L2869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2869)

```diff
-           return new QD.b("tooLarge");
+           return new NU.e("tooLarge");
```

#### 286. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2871` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2956) · [Before (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2871)

```diff
-           return new QD.b("failed")
+           return new NU.e("failed")
```

#### 287. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2881` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L2966) · [Before (L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2881)

```diff
-         if (cD instanceof aE.e && 413 === cD.httpCode) return {
+         if (EU instanceof vp.c && 413 === EU.httpCode) return {
```

#### 288. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2899-L2902` → after: `L3086-L3089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3086-L3089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3086-L3089) · [Before (L2899-L2902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2899-L2902)

```diff
-     var IE = aD(55858),
-       uE = aD(55862),
-       yE = aD(8662),
-       SE = aD(55746);
+     var Tp = aU(56099),
+       fp = aU(56106),
+       Wp = aU(8745),
+       qp = aU(55970);
```

#### 289. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2973` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3160) · [Before (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2973)

```diff
-       return DD.length > 4 && DD.endsWith("ies") ? `${DD.slice(0,-3)}y` : DD.length > 3 && DD.endsWith("s") && !DD.endsWith("ss") ? DD.slice(0, -1) : DD
+       return UU.length > 4 && UU.endsWith("ies") ? `${UU.slice(0,-3)}y` : UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU
```

#### 290. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2989` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3176) · [Before (L2989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2989)

```diff
-         mD = WE(ED ? DD : (0, yE.v)(DD, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, yE.l, (() => "projectRequire"))),
+         cU = xp(pU ? UU : (0, Wp.x)(UU, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, Wp.n, (() => "projectRequire"))),
```

#### 291. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2992` → after: `L3179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3179) · [Before (L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L2992)

```diff
-         for (const mD of (0, yE.g)(DD, /(global|window|document|process|require)\b\s*[.([]/g, yE.l)) cD.has(mD[1]) || kD.has(mD[1]) || (cD.add(mD[1]), aD.push(`Line ${ED+1} uses "${mD[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
+         for (const cU of (0, Wp.e)(UU, /(global|window|document|process|require)\b\s*[.([]/g, Wp.n)) EU.has(cU[1]) || XU.has(cU[1]) || (EU.add(cU[1]), aU.push(`Line ${pU+1} uses "${cU[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
```

#### 292. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3007` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3194) · [Before (L3007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3007)

```diff
-         const SD = [null !== (kD = ED[cD - 2]) && void 0 !== kD ? kD : "", null !== (TD = ED[cD - 1]) && void 0 !== TD ? TD : "", DD.slice(0, sD)].join(" ");
+         const nU = [null !== (XU = pU[EU - 2]) && void 0 !== XU ? XU : "", null !== (dU = pU[EU - 1]) && void 0 !== dU ? dU : "", UU.slice(0, hU)].join(" ");
```

#### 293. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3009-L3010` → after: `L3196-L3197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3196-L3197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3196-L3197) · [Before (L3009-L3010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3009-L3010)

```diff
-         const CD = null !== (vD = null === (nD = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(uD)) || void 0 === nD ? void 0 : nD[1]) && void 0 !== vD ? vD : "coins";
-         aD.push(`Line ${cD+1} sets the saved "${CD}" back to ${yD} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${CD}") is null.`)
+         const MU = null !== (HU = null === (sU = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(vU)) || void 0 === sU ? void 0 : sU[1]) && void 0 !== HU ? HU : "coins";
+         aU.push(`Line ${EU+1} sets the saved "${MU}" back to ${AU} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${MU}") is null.`)
```

#### 294. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3016` → after: `L3229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3229) · [Before (L3016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3016)

```diff
-       const cD = null !== (ED = null === (aD = DD.split("### Parameters:")[1]) || void 0 === aD ? void 0 : aD.split("###")[0]) && void 0 !== ED ? ED : "",
+       const EU = null !== (pU = null === (aU = UU.split("### Parameters:")[1]) || void 0 === aU ? void 0 : aU.split("###")[0]) && void 0 !== pU ? pU : "",
```

#### 295. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3064-L3066` → after: `L3277-L3292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3277-L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3277-L3292) · [Before (L3064-L3066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3064-L3066)

```diff
-         mD = `\\((?:[^()]*[\\s,])?${cD}(?![\\w$])[^()]*\\)`,
-         kD = new RegExp(`(?:const|let|var)\\s+${cD}(?![\\w$])|${cD}\\s*(?:\\+?=(?![=>])|=>)|${mD}\\s*=>|function\\s*[\\w$]*\\s*${mD}`, "g");
-       return 1 === (0, yE.g)(DD, kD, yE.l).length ? null === (aD = new RegExp(`\\b(?:const|let|var)\\s+${cD}\\s*=\\s*${NE}\\s*(?:;|//|$)`, "m").exec(DD)) || void 0 === aD ? void 0 : aD[1] : void 0
+         cU = `\\((?:[^()]*[\\s,])?${EU}(?![\\w$])[^()]*\\)`,
+         XU = new RegExp(`(?:const|let|var)\\s+${EU}(?![\\w$])|${EU}\\s*(?:\\+?=(?![=>])|=>)|${cU}\\s*=>|function\\s*[\\w$]*\\s*${cU}`, "g");
+       return 1 === (0, Wp.e)(UU, XU, Wp.n).length ? null === (aU = new RegExp(`\\b(?:const|let|var)\\s+${EU}\\s*=\\s*${Sp}\\s*(?:;|//|$)`, "m").exec(UU)) || void 0 === aU ? void 0 : aU[1] : void 0
+     }
+ 
+     function ep(UU) {
+       const pU = UU.split("\n").slice(1).map((UU => UU.trim())).find((UU => "" !== UU && !UU.startsWith("#") && !UU.startsWith("|") && !UU.startsWith("**") && !UU.startsWith("```")));
+       if (!pU) return "";
+       const aU = pU.search(/\.\s/),
+         EU = -1 === aU ? pU : pU.slice(0, aU + 1);
+       return EU.length > 110 ? `${EU.slice(0,107)}...` : EU
+     }
+ 
+     function Qp(UU) {
+       var pU, aU;
+       return null !== (pU = null === (aU = /\*\*Type:\*\*\s*`([^`]+)`/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : ""
```

#### 296. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3071-L3216` → after: `L3297-L3314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3297-L3314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3297-L3314) · [Before (L3071-L3216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3071-L3216)

```diff
-       const mD = function(DD) {
-         const ED = DD.split("\n").slice(1).map((DD => DD.trim())).find((DD => "" !== DD && !DD.startsWith("#") && !DD.startsWith("|") && !DD.startsWith("**") && !DD.startsWith("```")));
-         if (!ED) return "";
-         const aD = ED.search(/\.\s/),
-           cD = -1 === aD ? ED : ED.slice(0, aD + 1);
-         return cD.length > 110 ? `${cD.slice(0,107)}...` : cD
-       }(aD);
-       return cD = "api" === DD ? `api.${ED}(${PE(aD).join(", ")})${mD?` \u2014 ${mD}`:""}` : "callback" === DD ? `${ED}(${PE(aD).join(", ")})${mD?` \u2014 ${mD}`:""}` : "clientOption" === DD ? `${ED}: ${function(DD){var ED,aD;return null!==(ED=null===(aD=/\*\*Type:\*\*\s*`([^`]+) … [truncated]
-       Did you mean $ {
-         ED.map((DD => `"${DD}"`)).join(" or ")
-       } ? `:`
-       The closest name is "${ED[0]}", which may be something
-       else.
-       `}function qE(DD){return DD.split("\n").slice(1).map((DD=>DD.replace(/\s*\[[A-Z]+(?:,[A-Z]+)*\]\s*$/,"").trim())).filter((DD=>""!==DD&&!DD.startsWith("#")))}class BE{constructor(DD){this.sections=void 0,this.mobTypes=void 0,this.byName=new Map,this.itemAndBlockNames=void 0, … [truncated]
-       # # $ {
-         cD
- ... (130 more removed lines; see GitHub link above)
+       const cU = ep(aU);
+       return EU = "api" === UU ? `api.${pU}(${Gp(aU).join(", ")})${cU?` \u2014 ${cU}`:""}` : "callback" === UU ? `${pU}(${Gp(aU).join(", ")})${cU?` \u2014 ${cU}`:""}` : "clientOption" === UU ? `${pU}: ${Qp(aU)}${cU?` \u2014 ${cU}`:""}` : pU, {
+         kind: UU,
+         name: pU,
+         text: aU,
+         line: EU,
+         nameWords: Ip(pU),
+         textWords: Ip(aU)
+       }
+     }
+ 
+     function Jp(UU) {
+       return UU.toLowerCase().split(/[^a-z0-9]+/).filter((UU => "" !== UU && "of" !== UU && "the" !== UU)).sort().join(" ")
+     }
+     const yp = new Set(["block", "item"]);
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3218-L3241` → after: `L3316-L3363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3316-L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3316-L3363) · [Before (L3218-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3218-L3241)

```diff
-         isSure: 1 === ED.length,
-         isDecided: !0
-       } : cD.names.length > 0 || cD.isDecided ? cD : {
-         names: aD.length <= 2 ? aD : [],
-         isSure: 1 === aD.length,
-         isDecided: !1
-       };
-     return `"${DD}" isn't a block or item name, so comparing a block with it is never true.${rE(mD)}`
-   }))
- }
- madeUpStopValues(DD) {
-   const ED = new Set;
-   for (const {
-       name: aD,
-       body: cD
-     }
- ... (8 more removed lines; see GitHub link above)
+         isSure: aU
+       } = UU;
+       return 0 === pU.length ? "" : 1 !== pU.length || aU ? ` Did you mean ${pU.map((UU=>`"${UU}"`)).join(" or ")}?` : ` The closest name is "${pU[0]}", which may be something else.`
+     }
+ 
+     function op(UU) {
+       return UU.split("\n").slice(1).map((UU => UU.replace(/\s*\[[A-Z]+(?:,[A-Z]+)*\]\s*$/, "").trim())).filter((UU => "" !== UU && !UU.startsWith("#")))
+     }
+ 
+     function gp(UU) {
+       var pU, aU;
+       const EU = null !== (pU = null === (aU = UU.split("## Mob Variations")[1]) || void 0 === aU ? void 0 : aU.split("```")[1]) && void 0 !== pU ? pU : "",
+         cU = [];
+       for (const XU of EU.split("\n")) {
+         const UU = /^([A-Z][\w ]*?):\s*"/.exec(XU.trim());
+         UU && cU.push(UU[1])
+ ... (32 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3243-L3746` → after: `L3365-L3397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3365-L3397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3365-L3397) · [Before (L3243-L3746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3243-L3746)

```diff
-       }))
-     }(DD)) {
-     const DD = this.byName.get(aD);
-     if ("callback" === (null === DD || void 0 === DD ? void 0 : DD.kind))
-       for (const mD of cD.matchAll(/\breturn\s+["']((?:[Pp]revent|[Cc]ancel|[Ss]top|[Bb]lock|[Dd]eny)\w*)["']/g)) {
-         const cD = mD[1];
-         if (DD.text.includes(`"${cD}"`)) continue;
-         const kD = [...new Set([...DD.text.matchAll(/Return "(prevent[A-Za-z]*)"/g)].map((DD => DD[1])))],
-           TD = kD.length > 0 ? `Did you mean ${kD.map((DD=>`"${DD}"`)).join(" or ")}?` : /Return false/i.test(DD.text) ? `To stop it, return false instead of "${cD}".` : "Check the Docs for what it can return.";
-         ED.add(`${aD} can't use "${cD}" to stop anything. ${TD}`)
-       }
-   }
-   return [...ED]
- }
- codeWarnings(DD) {
-   let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (488 more removed lines; see GitHub link above)
+         this.itemAndBlockNames = [...new Set([...op(UU.itemNames), ...op(UU.blockNames)])], this.blockNames = new Set(op(UU.blockNames)), this.namesByLowerCase = new Map(this.itemAndBlockNames.map((UU => [UU.toLowerCase(), UU]))), this.mobTypes = gp(UU.mobSettings)
+       }
+       index(UU) {
+         return this.sections.filter((pU => pU.kind === UU)).map((UU => UU.line)).join("\n")
+       }
+       callbackNames() {
+         return this.sections.filter((UU => "callback" === UU.kind)).map((UU => UU.name))
+       }
+       get(UU) {
+         return this.byName.get(UU)
+       }
+       unprefixedApiCalls(UU) {
+         const pU = xp(UU),
+           aU = pU.join("\n"),
+           EU = new Set([...aU.matchAll(/\b(?:function\s+|(?:const|let|var)\s+)([\w$]+)|^([\w$]+)\s*=/gm)].map((UU => {
+             var pU;
+ ... (17 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3748-L3756` → after: `L3399-L3431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3399-L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3399-L3431) · [Before (L3748-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3748-L3756)

```diff
-           const aD = (null === (ED = pE.q.activeKey()) || void 0 === ED ? void 0 : ED.id) === DD.id,
-             cD = nD(DD.id);
-           ID({
-             name: (0, pE.i)(DD, !0),
-             label: (0, UE.l)(DD.provider, DD.baseUrl, !0),
-             keyPage: UE.s[DD.provider].keyPage,
-             wasInUse: aD,
-             undo: cD
-           })
+           return "api" !== (null === (pU = this.byName.get(UU)) || void 0 === pU ? void 0 : pU.kind)
+         })).map((UU => {
+           const pU = this.find(UU.replace(/([a-z])([A-Z])/g, "$1 $2"), "", 20).filter((UU => "api" === UU.kind)).slice(0, 2).map((UU => `api.${UU.name}`));
+           return `api.${UU} doesn't exist.${pU.length?` Did you mean ${pU.join(" or ")}?`:""}`
+         }))
+       }
+       unknownItemNames(UU) {
+         const pU = new Set([...this.itemAndBlockNames, "Air"]),
+           aU = new Set;
+         for (const EU of UU.matchAll(/\bapi\.([A-Za-z_$][\w$]*)\(/g)) {
+           const cU = this.byName.get(EU[1]);
+           if ("api" !== (null === cU || void 0 === cU ? void 0 : cU.kind)) continue;
+           const XU = Lp(cU.text).map((UU => {
+               let {
+                 type: pU
+               } = UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3758-L3810` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3433) · [Before (L3758-L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3758-L3810)

```diff
-       })]
-     }), (0, TD.jsx)(Ea, {
-       allowEdits: ED,
-       onAllowEditsChange: aD && (DD => {
-         ID(null), aD(DD)
-       })
-     })]
-   })
- }
- var ma = aD(55841);
- const ka = ["anthropic", "openai", "gemini", "openrouter"];
- 
- function Ta(DD) {
-   let {
-     provider: ED,
-     children: aD
- ... (37 more removed lines; see GitHub link above)
+         return [...aU].map((UU => `"${UU}" isn't an item or block name.${kp(this.suggestNames(UU))}`))
```

#### 301. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3812-L3963` → after: `L3435-L3442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3435-L3442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3435-L3442) · [Before (L3812-L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3812-L3963)

```diff
-     }), [mD]), "custom" === aD) return (0, TD.jsx)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: (0, TD.jsx)("p", {
-       className: "WorldCodeAiAiSettingsNote",
-       children: "Paste the key for that server, or leave it empty if it doesn't need one. It goes only to that server, never to Bloxd."
-     })
-   });
-   const nD = aD ? UE.s[aD] : null;
-   return (0, TD.jsxs)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: [(0, TD.jsxs)("ul", {
-       ref: vD,
-       id: "WorldCodeAiKeyExplainerLines",
-       className: "WorldCodeAiKeyExplainerLines",
-       children: [(0, TD.jsx)("li", {
-         children: nD ? `An API key works like a password for ${nD.shortName}'s AI (it isn't your ${nD.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
- ... (136 more removed lines; see GitHub link above)
+       aliasedItemNames(UU) {
+         const pU = new Set(this.itemAndBlockNames),
+           aU = new Map,
+           EU = /(?:[[,:]|(?:^|[^=!<>])=)\s*(["'])([A-Z][a-z]+(?: [A-Z][a-z]+)+)\1(?=\s*(?:[,\]});]|\/\/|$))/gm;
+         for (const cU of UU.matchAll(EU)) {
+           const UU = cU[2],
+             EU = pU.has(UU) ? void 0 : this.suggestNames(UU);
+           null !== EU && void 0 !== EU && EU.isDecided && EU.isSure && aU.set(UU, EU.names[0])
```

#### 302. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3965-L4081` → after: `L3444-L3468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3444-L3468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3444-L3468) · [Before (L3965-L4081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L3965-L4081)

```diff
-       })()
-     },
-     children: [(0, TD.jsxs)("label", {
-       className: "WorldCodeAiAddKeyField",
-       children: [(0, TD.jsx)("span", {
-         children: "Company"
-       }), (0, TD.jsxs)("select", {
-         className: "WorldCodeAiAddKeyInput WorldCodeAiAddKeyCompany",
-         value: null !== yD && void 0 !== yD ? yD : "",
-         onChange: DD => {
-           SD(DD.target.value), FD(!0), rD(!1), UD()
-         },
-         onKeyDown: Ia,
-         children: [null === yD && (0, TD.jsx)("option", {
-           value: "",
-           disabled: !0,
- ... (101 more removed lines; see GitHub link above)
+         return [...aU].map((UU => {
+           let [pU, aU] = UU;
+           return `"${pU}" isn't an item or block name, so giving or selling it fails. Did you mean "${aU}"?`
+         }))
+       }
+       reorderedComparedNames(UU) {
+         const pU = new Set([...this.itemAndBlockNames, "Air", "Unloaded"]),
+           aU = new Map(this.itemAndBlockNames.map((UU => [Jp(UU), UU]))),
+           EU = new Map,
+           cU = [/[!=]==?\s*(["'])([^"'\n]{3,40})\1/g, /(["'])([^"'\n]{3,40})\1\s*[!=]==?/g, /\bcase\s+(["'])([^"'\n]{3,40})\1\s*:/g, /\.includes\(\s*(["'])([^"'\n]{3,40})\1\s*\)/g];
+         for (const HU of cU)
+           for (const cU of UU.matchAll(HU)) {
+             const UU = cU[2],
+               XU = pU.has(UU) || !/\s/.test(UU.trim()) ? void 0 : aU.get(Jp(UU));
+             XU && EU.set(UU, XU)
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4083-L4119` → after: `L3470-L3512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3470-L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3470-L3512) · [Before (L4083-L4119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4083-L4119)

```diff
-       }, DD.id))), (0, TD.jsx)("button", {
-         type: "button",
-         className: "WorldCodeAiKeyLearnMore",
-         onClick: () => {
-           rD(!0), UD()
-         },
-         children: "Type a model name yourself"
-       })]
-     }), qD && (0, TD.jsxs)("label", {
-       className: "WorldCodeAiAddKeyField",
-       children: [(0, TD.jsx)("span", {
-         children: "Name it (optional)"
-       }), (0, TD.jsx)("input", {
-         className: "WorldCodeAiAddKeyInput WorldCodeAiAddKeyName",
-         value: KD,
-         maxLength: pE.f,
- ... (21 more removed lines; see GitHub link above)
+         return [...XU, ...[...dU].map((UU => {
+           let [pU, aU] = UU;
+           return `"${pU}" is an item, not a block, so no block is ever called that. Did you mean "${aU}"?`
+         }))]
+       }
+       unknownComparedBlockNames(UU) {
+         const pU = new Set([...this.itemAndBlockNames, "Air", "Unloaded"]),
+           aU = new Set(this.itemAndBlockNames.map((UU => Jp(UU)))),
+           EU = new Set;
+         for (const cU of UU.matchAll(/\b\w*block(?:name|type)?\s*[!=]==?\s*(["'])([^"'\n]+)\1/gi)) EU.add(cU[2]);
+         for (const cU of UU.matchAll(/(["'])([^"'\n]+)\1\s*[!=]==?\s*\w*block(?:name|type)?\b/gi)) EU.add(cU[2]);
+         return [...EU].filter((UU => !pU.has(UU) && !(/\s/.test(UU.trim()) && aU.has(Jp(UU))))).map((UU => {
+           const pU = this.itemAndBlockNames.filter((pU => Jp(pU) === Jp(UU))),
+             aU = this.itemAndBlockNames.filter((pU => Fp(pU).includes(UU.toLowerCase()))),
+             EU = this.suggestNames(UU),
+             cU = pU.length > 0 ? {
+ ... (27 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4121-L4233` → after: `L3514-L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3514-L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3514-L3524) · [Before (L4121-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4121-L4233)

```diff
-       }), (0, TD.jsx)("button", {
-         type: "submit",
-         className: "WorldCodeAiPrimaryButton WorldCodeAiAddKeySave",
-         disabled: XD,
-         children: XD ? fD ? "Testing the connection\u2026" : "Testing your key\u2026" : pD ? `Save and use ${pD.name}` : fD ? "Test connection" : "Test key"
-       })]
-     })]
-   })
- }
- var ya = aD(39829),
-   Sa = aD(39822);
- 
- function Ca(DD) {
-   let {
-     step: ED,
-     placement: aD = "left",
- ... (97 more removed lines; see GitHub link above)
+         return [...pU]
+       }
+       codeWarnings(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const aU = this.unknownItemNames(UU);
+         return [...this.unknownApiMethods(UU), ...this.unprefixedApiCalls(UU), ...aU, ...this.aliasedItemNames(UU).filter((UU => {
+           const pU = UU.slice(0, UU.indexOf('" ') + 1);
+           return !aU.some((UU => UU.startsWith(`${pU} `)))
+         })), ...this.reorderedComparedNames(UU), ...this.unknownComparedBlockNames(UU), ...this.madeUpStopValues(UU), ...Bp(UU), ...zp(UU, pU)]
+       }
+       suggestNames(UU) {
```

#### 305. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4235-L4295` → after: `L3526-L3533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3526-L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3526-L3533) · [Before (L4235-L4295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4235-L4295)

```diff
-         null !== (ED = FD.current) && void 0 !== ED && ED.contains(DD.target) || CD(!1)
-       },
-       vD = DD => {
-         "Escape" !== DD.key || (0, Fa.c)(DD) || (DD.stopPropagation(), DD.preventDefault(), (0, gE.dismissSuperBotXdNotice)() || (0, IE.d)() || eD())
-       };
-     return document.addEventListener("pointerdown", TD), document.addEventListener("keydown", vD, !0), () => {
-       null === cD || void 0 === cD || cD.removeEventListener("scroll", kD), document.removeEventListener("pointerdown", TD), document.removeEventListener("keydown", vD, !0)
-     }
-   }), [SD]);
-   const bD = mD && null !== sD,
-     WD = bD ? "Bot.xd (free) \xb7 once" : sD ? ea(sD) : yD ? EE.x : "Bot.xd (free)";
-   return (0, TD.jsxs)("div", {
-     ref: FD,
-     className: "WorldCodeAiModelChipRow",
-     onBlur: DD => {
-       var ED;
- ... (45 more removed lines; see GitHub link above)
+         const aU = UU.trim().toLowerCase().replace(/\s+/g, " "),
+           EU = Object.hasOwn(qp.b, aU) ? qp.b[aU] : void 0;
+         if (EU) {
+           const UU = EU.filter((UU => this.namesByLowerCase.has(UU.toLowerCase())));
+           return {
+             names: UU,
+             isSure: 1 === UU.length,
+             isDecided: !0
```

#### 306. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4676-L4853` → after: `L3536-L3569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3536-L3569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3536-L3569) · [Before (L4676-L4853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4676-L4853)

```diff
-       }), (0, TD.jsx)("button", {
-         className: "WorldCodeAiSecondaryButton",
-         type: "submit",
-         disabled: "" === vD.trim() || uD,
-         children: uD ? "Adding\u2026" : "Add"
-       })]
-     }), SD && (0, TD.jsxs)("p", {
-       className: "WorldCodeAiHint",
-       children: ["That's ", Ja.m, " notes, the most it keeps: delete one to add another."]
-     }), sD && (0, TD.jsx)("p", {
-       className: "WorldCodeAiAboutError",
-       children: sD
-     }), (0, TD.jsx)("p", {
-       className: "WorldCodeAiAboutHeading",
-       children: "In your code now"
-     }), CD ? (0, TD.jsxs)("ul", {
- ... (162 more removed lines; see GitHub link above)
+         const cU = UU.trim().replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/\s+/).map((UU => Object.hasOwn(qp.c, UU) ? qp.c[UU] : UU)).filter(Boolean).join(" "),
+           XU = null !== (pU = this.namesByLowerCase.get(aU)) && void 0 !== pU ? pU : this.namesByLowerCase.get(cU);
+         if (XU) return {
+           names: [XU],
+           isSure: !0,
+           isDecided: !0
+         };
+         const dU = this.closestItemAndBlockNames(cU),
+           HU = UU => Fp(UU).filter((UU => !Rp.has(UU) && !yp.has(UU))).map(Pp),
+           sU = 1 === dU.length ? HU(dU[0]) : [];
+         return {
+           names: dU,
+           isSure: 1 === dU.length && HU(cU).every((UU => sU.includes(UU))),
+           isDecided: !1
+         }
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 307. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4855-L4856` → after: `L3571-L3589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3571-L3589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3571-L3589) · [Before (L4855-L4856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4855-L4856)

```diff
-           onKeyDown: DD => {
-             DD.stopPropagation()
+           XU = Fp(UU),
+           dU = XU.filter((UU => !Rp.has(UU)));
+         for (const vU of XU)
+           for (const UU of Object.hasOwn(lp, vU) ? lp[vU] : []) cU(this.byName.get(UU), 6);
+         for (const vU of `${UU}\n${pU}`.matchAll(/\bapi\.(\w+)|\b(on[A-Z]\w+|tick|playerCommand)\b|"(\w+)"/g)) {
+           var HU, sU;
+           cU(this.byName.get(null !== (HU = null !== (sU = vU[1]) && void 0 !== sU ? sU : vU[2]) && void 0 !== HU ? HU : vU[3]), vU[1] || vU[2] ? 4 : 2)
+         }
+         for (const vU of (0, Wp.e)(pU, /([A-Za-z_$][\w$]*)\s*\(/g, Wp.n)) {
+           const UU = this.byName.get(vU[1]);
+           "helper" === (null === UU || void 0 === UU ? void 0 : UU.kind) && cU(UU, 3)
+         }
+         const hU = new Set(dU.map(Pp));
+         for (const vU of this.sections) {
+           let UU = 0;
+           for (const pU of hU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4858-L4943` → after: `L3591-L3599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3591-L3599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3591-L3599) · [Before (L4858-L4943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4858-L4943)

```diff
-         }), (0, TD.jsx)("button", {
-           className: "WorldCodeAiSecondaryButton",
-           type: "submit",
-           disabled: "" === kD.trim(),
-           children: "Send"
-         })]
-       }), (0, TD.jsx)("button", {
-         ...oE.e,
-         className: "WorldCodeAiSecondaryButton WorldCodeAiQuestionAiPicks",
-         onClick: () => {
-           aD(null, !1)
-         },
-         children: "Let the AI pick"
-       })]
-     })]
-   })
- ... (70 more removed lines; see GitHub link above)
+           cU(vU, UU)
+         }
+         return [...EU.entries()].filter((UU => {
+           let [pU, aU] = UU;
+           return aU > .5 && "prefab" !== pU.kind
+         })).sort(((UU, pU) => pU[1] - UU[1])).slice(0, aU).map((UU => {
+           let [pU] = UU;
+           return pU
+         }))
```

#### 309. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4945-L4965` → after: `L3601-L3605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3601-L3605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3601-L3605) · [Before (L4945-L4965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4945-L4965)

```diff
-       const TD = mD;
-       if ("/" === ED && "/" === DD[mD + 1]) {
-         const ED = DD.indexOf("\n", mD);
-         mD = -1 === ED ? DD.length : ED, aD.push({
-           type: "comment",
-           text: DD.slice(TD + 2, mD).trim(),
-           start: TD,
-           end: mD
-         });
-         continue
-       }
-       if ("/" === ED && "*" === DD[mD + 1]) {
-         const ED = DD.indexOf("*/", mD + 2);
-         if (-1 === ED) return null;
-         mD = ED + 2, aD.push({
-           type: "comment",
- ... (5 more removed lines; see GitHub link above)
+       section(UU) {
+         var pU, aU;
+         const EU = UU.trim().replace(/^api\./, "").replace(/\(.*$/, ""),
+           cU = EU.toLowerCase();
+         return null !== (pU = null !== (aU = this.byName.get(EU)) && void 0 !== aU ? aU : this.sections.find((UU => UU.name.toLowerCase() === cU))) && void 0 !== pU ? pU : null
```

#### 310. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4967-L4980` → after: `L3607-L3620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3607-L3620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3607-L3620) · [Before (L4967-L4980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4967-L4980)

```diff
-       if ('"' === ED || "'" === ED || "`" === ED) {
-         for (mD++; mD < DD.length && DD[mD] !== ED;) {
-           if ("\\" === DD[mD]) mD++;
-           else if ("\n" === DD[mD] && "`" !== ED) return null;
-           mD++
-         }
-         if (mD >= DD.length) return null;
-         mD++, aD.push({
-           type: "`" === ED ? "template" : "string",
-           text: DD.slice(TD, mD),
-           start: TD,
-           end: mD
-         });
-         continue
+       searchNames(UU, pU) {
+         const aU = Fp(UU).filter((UU => !Rp.has(UU))).map(Pp);
+         if (0 === aU.length) return [];
+         const EU = [...this.itemAndBlockNames, ...this.mobTypes].flatMap((UU => {
+             const pU = new Set(Fp(UU).map(Pp)),
+               EU = aU.filter((UU => pU.has(UU))).length;
+             return 0 === EU ? [] : [{
+               name: UU,
+               found: EU,
+               length: pU.size
+             }]
+           })),
+           cU = Math.max(0, ...EU.map((UU => UU.found)));
+         return [...new Set(EU.filter((UU => UU.found === cU)).sort(((UU, pU) => UU.length - pU.length || UU.name.localeCompare(pU.name))).map((UU => UU.name)))].slice(0, pU)
```

#### 311. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4982-L4990` → after: `L3622-L3632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3622-L3632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3622-L3632) · [Before (L4982-L4990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L4982-L4990)

```diff
-       const vD = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(DD.slice(mD, mD + 40));
-       if (vD && ("-" !== ED || ":" === (null === (kD = aD[aD.length - 1]) || void 0 === kD ? void 0 : kD.text))) {
-         mD += vD[0].length, aD.push({
-           type: "number",
-           text: vD[0],
-           start: TD,
-           end: mD
-         });
-         continue
+       matchItemAndBlockNames(UU, pU) {
+         const aU = new Set(Fp(UU).map(Pp)),
+           EU = [];
+         for (const cU of this.itemAndBlockNames) {
+           const UU = Fp(cU).filter((UU => !Rp.has(UU))).map(Pp);
+           UU.length > 0 && UU.every((UU => aU.has(UU))) && EU.push({
+             name: cU,
+             length: UU.length
+           })
+         }
+         return EU.sort(((UU, pU) => pU.length - UU.length)).slice(0, pU).map((UU => UU.name))
```

#### 312. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5023-L5054` → after: `L3635-L3651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3635-L3651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3635-L3651) · [Before (L5023-L5054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5023-L5054)

```diff
-     const yD = ED,
-       SD = "word" === yD.type ? yD.text : "string" === yD.type ? ha(yD.text) : null;
-     if (null === SD || ":" !== (null === (TD = aD[kD + 1]) || void 0 === TD ? void 0 : TD.text)) return [];
-     let CD = kD + 2,
-       FD = 0;
-     const jD = [];
-     for (; CD < aD.length - 1;) {
-       const DD = aD[CD];
-       if (0 === FD && "," === DD.text) break;
-       "punct" === DD.type && "{[(".includes(DD.text) ? FD++ : "punct" === DD.type && "}])".includes(DD.text) && FD--, "comment" !== DD.type && jD.push(DD), CD++
-     }
-     const VD = jD.at(-1),
-       eD = "," === (null === (vD = aD[CD]) || void 0 === vD ? void 0 : vD.text) ? aD[CD + 1] : aD.slice(kD + 2, CD).find((DD => "comment" === DD.type && void 0 !== VD && DD.start >= VD.end)),
-       bD = "comment" !== (null === eD || void 0 === eD ? void 0 : eD.type) || void 0 === VD || DD.slice(VD.end, eD.start).includes("\n") ? void 0 : eD.text,
-       WD = 1 === jD.length ? jD[0] : void 0,
-       wD = null !== bD && void 0 !== bD ? bD : mD;
- ... (16 more removed lines; see GitHub link above)
+     var wp = aU(55912),
+       Op = aU(43590),
+       Ua = aU(55983),
+       pa = aU(55879);
+ 
+     function aa() {
+       return (0, dU.jsxs)("svg", {
+         className: "WorldCodeAiKeyIcon",
+         viewBox: "0 0 16 16",
+         "aria-hidden": "true",
+         children: [(0, dU.jsx)("circle", {
+           cx: "4.5",
+           cy: "8",
+           r: "3"
+         }), (0, dU.jsx)("path", {
+           d: "M7.5 8h7.5M12.5 8v3M15 8v2.5"
+ ... (1 more added lines; see GitHub link above)
```

#### 313. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5056-L5061` → after: `L3653-L3669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3653-L3669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3653-L3669) · [Before (L5056-L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5056-L5061)

```diff
-     } else if ("string" === (null === WD || void 0 === WD ? void 0 : WD.type)) {
-       const DD = ha(WD.text);
-       null !== DD && cD.push({
-         ...MD,
-         kind: "string",
-         value: DD
+     }
+ 
+     function Ea(UU) {
+       let {
+         detail: pU,
+         onOpen: aU
+       } = UU;
+       return (0, dU.jsxs)("details", {
+         className: "WorldCodeAiKeyDetails",
+         onToggle: UU => {
+           UU.currentTarget.open && (null === aU || void 0 === aU || aU())
+         },
+         children: [(0, dU.jsx)("summary", {
+           children: "Details"
+         }), (0, dU.jsx)("p", {
+           children: pU
+ ... (1 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5287-L5419` → after: `L3672-L3714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3672-L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3672-L3714) · [Before (L5287-L5419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5287-L5419)

```diff
-     cD.push({
-       removed: [],
-       added: aD[kD++].lines
-     })
-   }
-   const vD = [];
-   for (const nD of cD) {
-     const DD = vD[vD.length - 1],
-       ED = [...nD.removed, ...nD.added].every(sc);
-     DD && (ED || [...DD.removed, ...DD.added].every(sc)) ? vD[vD.length - 1] = {
-       removed: [...DD.removed, ...nD.removed],
-       added: [...DD.added, ...nD.added]
-     } : vD.push(nD)
-   }
-   return vD.every((DD => Ic(DD.removed) && Ic(DD.added))) ? vD : [DD]
- }
- ... (117 more removed lines; see GitHub link above)
+ 
+     function ca(UU) {
+       let {
+         answeredBy: pU
+       } = UU;
+       return "free" === pU ? (0, dU.jsx)("div", {
+         className: "WorldCodeAiAnsweredBy",
+         children: "Bot.xd (free)"
+       }) : "pastedFromChatGpt" === pU ? (0, dU.jsx)("div", {
+         className: "WorldCodeAiAnsweredBy",
+         children: "From ChatGPT \xb7 pasted by you"
+       }) : (0, dU.jsxs)("div", {
+         className: pU.isSuperBot ? "WorldCodeAiAnsweredBy" : "WorldCodeAiAnsweredBy WorldCodeAiAnsweredBy-key",
+         children: [!pU.isSuperBot && (0, dU.jsx)(aa, {}), pU.model]
+       })
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5421-L5557` → after: `L3716-L3718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3716-L3718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3716-L3718) · [Before (L5421-L5557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5421-L5557)

```diff
-       const TD = function(DD, ED, aD) {
-           const cD = Vc(DD.added),
-             mD = Vc(DD.removed),
-             kD = cD.filter((DD => mD.includes(DD))),
-             TD = cD.filter((DD => !kD.includes(DD))),
-             vD = mD.filter((DD => !kD.includes(DD))),
-             nD = new Map([...jc(DD.removed), ...jc(DD.added)]),
-             sD = [...kD, ...TD].filter((DD => nD.has(DD))),
-             ID = (ED, aD) => {
-               return {
-                 names: ED,
-                 configKeys: ED.includes("CONFIG") ? (cD = DD.added, cD.flatMap((DD => {
-                   const ED = /^\s+(\w+)\s*:/.exec(DD);
-                   return ED ? [ED[1]] : []
-                 }))) : [],
-                 plainWords: ED.flatMap((DD => {
- ... (121 more removed lines; see GitHub link above)
+     }
+ 
+     function da(UU) {
```

#### 316. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5559-L5563` → after: `L3720-L3722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3720-L3722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3720-L3722) · [Before (L5559-L5563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5559-L5563)

```diff
-         named: aD,
-         codeNames: cD,
-         isPlain: mD,
-         about: kD,
-         ...nD
+         notice: pU,
+         model: aU,
+         company: EU
```

#### 317. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5565-L5578` → after: `L3724-L3742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3724-L3742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3724-L3742) · [Before (L5565-L5578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5565-L5578)

```diff
-       const sD = void 0 !== nD.why && 1 === TD.filter((DD => DD.why === nD.why)).length && nD.why ? nD.why.charAt(0).toUpperCase() + nD.why.slice(1) : void 0,
-         ID = !mD && sD ? sD : aD,
-         uD = vD[ED],
-         yD = uD ? ID.replace(/ \u2014 (added|changed|taken out)$/, "") : ID;
-       return {
-         ...nD,
-         label: yD,
-         codeNames: cD,
-         ...mD && sD ? {
-           detail: sD
-         } : {},
-         ...uD ? {
-           also: uD
-         } : {}
+       switch (pU) {
+         case "badKey":
+           return `Not answered: ${EU} didn't accept your key.`;
+         case "noModel":
+           return `Not answered: ${EU} couldn't find ${aU}.`;
+         case "noCredit":
+           return `Not answered: ${EU} stopped your key for now.`;
+         case "busy":
+           return `Not answered: too many requests to ${aU}.`;
+         case "timeout":
+           return `Not answered: ${aU} took too long.`;
+         case "unreachable":
+           return `Not answered: couldn't reach ${EU}.`;
+         case "blocked":
+           return `Not answered: ${EU} doesn't work from where you are.`;
+         case "unchecked":
+ ... (3 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5645-L5685` → after: `L3745-L3747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3745-L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3745-L3747) · [Before (L5645-L5685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5645-L5685)

```diff
-   }
-   for (const kD of DD.matchAll(/\bnow ([a-z]{2,}s)\b/g)) {
-     const ED = Math.max(DD.lastIndexOf(".", kD.index), DD.lastIndexOf("\n", kD.index)) + 1,
-       TD = /[.!?](?=\s|$)|\n/.exec(DD.slice(kD.index)),
-       vD = DD.slice(ED, TD ? kD.index + TD.index : DD.length),
-       nD = cD.some((DD => kD.index < DD.at + DD.length && DD.at < kD.index + kD[0].length)),
-       sD = tc.test(DD.slice(ED, kD.index));
-     Gc.has(kD[1]) || sD || aD(kD.index) || Qc.test(vD) || nD || cD.push({
-       at: kD.index,
-       length: kD[0].length,
-       words: `will ${mD=kD[1],"has"===mD?"have":mD.endsWith("ies")?`${mD.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(mD)?mD.slice(0,-2):mD.slice(0,-1)}`
-     })
-   }
-   var mD;
-   return cD.sort(((DD, ED) => ED.at - DD.at)).reduce(((DD, ED) => DD.slice(0, ED.at) + ED.words + DD.slice(ED.at + ED.length)), DD)
- }
- ... (25 more removed lines; see GitHub link above)
+ 
+     function Ha(UU) {
+       return "busy" === UU || "timeout" === UU || "failed" === UU || "unchecked" === UU
```

#### 319. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5687-L5792` → after: `L3749-L3760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3749-L3760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3749-L3760) · [Before (L5687-L5792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5687-L5792)

```diff
-   }, VD = () => {
-     if (null !== vD)
-       if ("number" === aD.kind) {
-         const DD = Number(vD.trim());
-         if ("" === vD.trim() || !Number.isFinite(DD)) return ID("That needs to be a number."), void nD(null);
-         jD(DD)
-       } else jD(vD)
-   }, eD = `WorldCodeAiSetting-${ED}-${aD.key}`;
-   return (0, TD.jsxs)("li", {
-     ref: FD,
-     className: "WorldCodeAiSetting",
-     children: [(0, TD.jsxs)("label", {
-       className: "WorldCodeAiSettingLabel",
-       htmlFor: eD,
-       children: [uD, aD.comment && (0, TD.jsx)("code", {
-         children: aD.key
- ... (90 more removed lines; see GitHub link above)
+ 
+     function sa(UU) {
+       let {
+         notice: pU,
+         onRetry: aU,
+         onUseFree: EU,
+         onCheckKey: cU
+       } = UU;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiKeyNoticeActions",
+         children: [(0, dU.jsx)("button", {
+           ...pa.f,
```

#### 320. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5795-L5797` → after: `L3763-L3769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3763-L3769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3763-L3769) · [Before (L5795-L5797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5795-L5797)

```diff
-           children: "Try it in my world"
-         }), mD && (0, TD.jsx)("button", {
-           className: "WorldCodeAiLinkButton",
+           children: "Use Bot.xd for this one"
+         }), Ha(pU) && (0, dU.jsx)("button", {
+           className: "WorldCodeAiSecondaryButton",
+           onClick: aU,
+           children: "Try again"
+         }), "unchecked" !== pU && (0, dU.jsx)("button", {
+           className: "WorldCodeAiSecondaryButton",
```

#### 321. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5799` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3771) · [Before (L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5799)

```diff
-           children: "Undo these changes"
+           children: "Open AI settings"
```

#### 322. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5801-L5852` → after: `L3773-L3774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3773-L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3773-L3774) · [Before (L5801-L5852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5801-L5852)

```diff
-       }), vD.map((DD => {
-         let {
-           path: ED,
-           fields: cD
-         } = DD;
-         return (0, TD.jsxs)("div", {
-           children: [vD.length > 1 && (0, TD.jsx)("p", {
-             className: "WorldCodeAiAboutHeading",
-             children: ED
-           }), (0, TD.jsx)("ul", {
-             className: "WorldCodeAiSettingList",
-             children: cD.map((DD => {
-               const cD = void 0 === (null === kD || void 0 === kD ? void 0 : kD[ED]) ? void 0 : Ya(kD[ED]).find((ED => ED.key === DD.key));
-               return (0, TD.jsx)(Jc, {
-                 isChanged: !!kD && (null === cD || void 0 === cD ? void 0 : cD.value) !== DD.value,
-                 path: ED,
- ... (36 more removed lines; see GitHub link above)
+       })
+     }
```

#### 323. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5854-L6178` → after: `L3776-L3789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3776-L3789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3776-L3789) · [Before (L5854-L6178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L5854-L6178)

```diff
- function zc(DD) {
-   return DD.includes("selfharm")
- }
- 
- function fc(DD, ED) {
-   return ED.map((ED => {
-     const aD = (0, WD.b)(ic, ED);
-     return void 0 === aD ? ED.replaceAll("_", " ") : DD(aD)
-   })).join(", ")
- }
- 
- function lc(DD, ED) {
-   let {
-     safety: aD,
-     categories: cD
-   } = ED;
- ... (309 more removed lines; see GitHub link above)
+     function ha(UU) {
+       let {
+         hasCode: pU,
+         canFinish: aU,
+         onFinish: EU
+       } = UU;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiCutShort",
+         children: [(0, dU.jsx)("p", {
+           children: pU ? "The answer was cut short because it was too long." : "The answer was cut short before its code because it was too long."
+         }), aU && (0, dU.jsx)("button", {
+           className: "WorldCodeAiSecondaryButton",
+           onClick: EU,
+           children: "Finish the answer"
```

#### 324. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6180-L6318` → after: `L3791-L3803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3791-L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3791-L3803) · [Before (L6180-L6318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6180-L6318)

```diff
-       })]
-     })]
-   })
- }
- var Wm = aD(55879),
-   wm = aD(43389);
- 
- function Mm(DD, ED) {
-   const aD = DD.split("\n"),
-     cD = ED.split("\n"),
-     mD = cD.findIndex(((DD, ED) => DD !== aD[ED]));
-   return (-1 === mD ? Math.min(aD.length, cD.length) - 1 : mD) + 1
- }
- 
- function Am(DD, ED) {
-   return DD.filter((DD => DD.path !== ED)).map((DD => ({
- ... (123 more removed lines; see GitHub link above)
+       })
+     }
+     var Da = aU(56077),
+       va = aU(56086),
+       Aa = aU(56068);
+ 
+     function na(UU, pU, aU) {
+       return {
+         request: aU,
+         written: pU.written,
+         cutCall: pU.cutCall,
+         keyId: UU.id,
+         modelId: UU.model.id
```

#### 325. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6321-L6324` → after: `L3806-L3814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3806-L3814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3806-L3814) · [Before (L6321-L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6321-L6324)

```diff
-   }(wa.d),
-   Xm = new class {
-     constructor(DD, ED) {
-       this.store = DD, this.signal = ED, this.Dy = new Map
+ 
+     function Ma(UU, pU) {
+       return "refused" === UU.problem ? null : {
+         notice: UU.problem,
+         model: pU.model.name,
+         company: (0, va.j)(pU.provider, pU.baseUrl, !0),
+         isServer: "custom" === pU.provider,
+         detail: UU.detail && (0, Da.z)(UU.detail, pU.key)
+       }
```

#### 326. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6326-L6370` → after: `L3816-L3817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3816-L3817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3816-L3817) · [Before (L6326-L6370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6326-L6370)

```diff
-     watch(DD, ED) {
-       var aD, cD;
-       return null !== (aD = null === (cD = this.signal) || void 0 === cD ? void 0 : cD.listen((aD => {
-         if (aD !== DD) return;
-         const cD = this.load(DD).then((async ED => Ka(ED, await this.read(DD))));
-         this.Dy.set(DD, cD), cD.then(ED)
-       }))) && void 0 !== aD ? aD : () => {}
-     }
-     list(DD) {
-       return this.load(DD)
-     }
-     async add(DD, ED, aD) {
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now(),
-         mD = arguments.length > 4 ? arguments[4] : void 0;
-       const kD = (DD, kD) => {
-           const TD = Ka(DD, kD),
- ... (29 more removed lines; see GitHub link above)
+ 
+     function Ka(UU) {
```

#### 327. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6372-L6385` → after: `L3819-L3824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3819-L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3819-L3824) · [Before (L6372-L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6372-L6385)

```diff
-       nD && (null === (sD = this.signal) || void 0 === sD || sD.post(DD));
-       return vD
-     }
-     async relabel(DD, ED, aD) {
-       const cD = this.load(DD).then((async cD => this.save(DD, (DD => Ka(cD, DD).map((DD => DD.id === ED ? {
-         ...DD,
-         label: aD
-       } : DD))))));
-       this.Dy.set(DD, cD.then((DD => {
-         let {
-           snapshots: ED
-         } = DD;
-         return ED
-       })));
+       let {
+         entries: aU,
+         busy: EU,
+         send: cU,
+         onCheckKey: XU
+       } = UU;
```

#### 328. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6387-L6401` → after: `L3826-L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3826-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3826-L3827) · [Before (L6387-L6401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6387-L6401)

```diff
-         snapshots: mD,
-         isSaved: kD
-       } = await cD;
-       var TD;
-       kD && (null === (TD = this.signal) || void 0 === TD || TD.post(DD));
-       return mD
-     }
-     async save(DD, ED) {
-       if (this.store.update) try {
-         return {
-           snapshots: await this.store.update(this.storeKey(DD), (DD => ED(ta(DD) ? DD : null))),
-           isSaved: !0
-         }
-       } catch {}
-       const aD = ED(await this.read(DD));
+         active: dU
+       } = (0, Aa.m)(), HU = null === (pU = aU.findLast((UU => "assistant" === UU.role && !UU.isNotice))) || void 0 === pU ? void 0 : pU.id;
```

#### 329. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6403-L6404` → after: `L3829-L3853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3829-L3853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3829-L3853) · [Before (L6403-L6404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6403-L6404)

```diff
-         snapshots: aD,
-         isSaved: await this.store.setItem(this.storeKey(DD), aD).catch((() => !1))
+         activeKey: dU,
+         cutShortActions: (UU, pU) => ({
+           canFinish: !EU && UU === HU && (null === dU || void 0 === dU ? void 0 : dU.id) === pU.keyId && dU.model.id === pU.modelId,
+           onFinish: () => {
+             cU(pU.request, {
+               retryOf: UU,
+               continueFrom: pU.written
+             })
+           }
+         }),
+         noticeActions: (UU, pU, aU) => ({
+           notice: aU.notice,
+           onRetry: () => {
+             cU(pU, {
+               retryOf: UU
+             })
+ ... (9 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6407-L6419` → after: `L3856-L3859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3856-L3859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3856-L3859) · [Before (L6407-L6419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6407-L6419)

```diff
-     read(DD) {
-       return this.store.getItem(this.storeKey(DD)).then((DD => ta(DD) ? DD : null)).catch((() => null))
-     }
-     load(DD) {
-       let ED = this.Dy.get(DD);
-       return ED || (ED = this.store.getItem(this.storeKey(DD)).then((DD => ta(DD) ? DD : [])).catch((() => [])), this.Dy.set(DD, ED)), ED
-     }
-     storeKey(DD) {
-       return `worldCodeAiHistory:${DD}`
-     }
-   }(Rm, Ga("bloxd-worldCodeAiHistory")),
-   om = new Ja.b(Rm, Ga("bloxd-worldCodeAiNotes"));
- const Lm = ["Next in line", "2nd in line", "3rd in line"];
+     var Va = aU(56111),
+       ba = aU(1609),
+       Ca = aU(43578),
+       ra = aU(43556);
```

#### 331. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6421-L6424` → after: `L3861-L3885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3861-L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3861-L3885) · [Before (L6421-L6424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6421-L6424)

```diff
- function xm(DD) {
-   return void 0 === DD || "free" === DD ? "botXd" : "object" === typeof DD && !0 === DD.isSuperBot ? "superBotXd" : null
- }
- let im = null;
+     function Ta(UU) {
+       let {
+         checked: pU,
+         onChange: aU,
+         title: EU,
+         onNote: cU,
+         offNote: XU
+       } = UU;
+       return (0, dU.jsxs)("label", {
+         className: "WorldCodeAiSettingSwitch",
+         children: [(0, dU.jsx)(nU.b, {
+           ariaLabel: EU,
+           checked: pU,
+           onChange: UU => {
+             aU(UU.target.checked)
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6426-L6655` → after: `L3887-L4021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3887-L4021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3887-L4021) · [Before (L6426-L6655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6426-L6655)

```diff
- function zm() {
-   if (!im) {
-     var DD, ED, aD, cD;
-     const mD = DD => jD.c.find((ED => ED.id === DD)),
-       kD = DD => {
-         var ED, aD;
-         return null !== (ED = null === (aD = mD(DD)) || void 0 === aD ? void 0 : aD.content) && void 0 !== ED ? ED : ""
-       };
-     im = new BE({
-       apiReference: kD("apiReference"),
-       callbacks: kD("callbacks"),
-       clientOptions: kD("clientOptions"),
-       snippets: kD("snippets"),
-       howTo: kD("howTo"),
-       itemNames: null !== (DD = null === (ED = mD("itemNames")) || void 0 === ED ? void 0 : ED.raw) && void 0 !== DD ? DD : "",
-       blockNames: null !== (aD = null === (cD = mD("blockNames")) || void 0 === cD ? void 0 : cD.raw) && void 0 !== aD ? aD : "",
- ... (214 more removed lines; see GitHub link above)
+     function fa(UU) {
+       let {
+         allowEdits: pU,
+         onAllowEditsChange: aU
+       } = UU;
+       const {
+         t: EU
+       } = (0, ba.J)(), {
+         answer: cU,
+         hasPlayer: XU
+       } = (0, GU.c)(SU), {
+         answer: HU,
+         hasPlayer: sU
+       } = (0, GU.c)(ra.i), [hU] = (0, bU.v)(bU.g);
+       return aU || XU || sU || bU.g.canChange ? (0, dU.jsxs)("div", {
+         className: "WorldCodeAiAiSettingsSection",
+ ... (119 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6657-L6664` → after: `L4023-L4049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4023-L4049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4023-L4049) · [Before (L6657-L6664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6657-L6664)

```diff
-                 className: "WorldCodeAiChangePath",
-                 children: DD.path
-               }), cD > 0 && (0, TD.jsx)("span", {
-                 className: "WorldCodeAiAdded",
-                 children: 1 === cD ? "1 line added" : `${cD} lines added`
-               }), mD > 0 && (0, TD.jsxs)("span", {
-                 className: "WorldCodeAiRemoved",
-                 children: [mD, " removed"]
+                 "aria-hidden": "true",
+                 children: "+ "
+               }), "Add API key"]
+             })]
+           }), 0 === HU.length && (0, dU.jsx)("p", {
+             className: "WorldCodeAiAiSettingsNote",
+             children: "Use a stronger AI with your own key."
+           }), (0, dU.jsx)(Wa, {}), HU.length > 0 && (0, dU.jsx)("p", {
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiForgetAll",
+             children: vU ? (0, dU.jsxs)("span", {
+               className: "WorldCodeAiKeyConfirm",
+               role: "group",
+               "aria-label": "Forget all keys?",
+               onKeyDown: UU => {
+                 "Escape" === UU.key && (UU.stopPropagation(), UU.preventDefault(), bU())
+               },
+ ... (11 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6666-L6708` → after: `L4051-L4053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4051-L4053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4051-L4053) · [Before (L6666-L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6666-L6708)

```diff
-             }), ZD && (0, TD.jsx)("ul", {
-               className: "WorldCodeAiHunks",
-               children: kD.map((ED => {
-                 const aD = `${DD.path}:${ED.index}`,
-                   cD = [ED.added.length > 0 ? `+${ED.added.length}` : "", ED.removed.length > 0 ? `\u2212${ED.removed.length}` : ""].filter(Boolean).join(" "),
-                   mD = [ED.added.length > 0 ? `${ED.added.length} ${1===ED.added.length?"line":"lines"} added` : "", ED.removed.length > 0 ? `${ED.removed.length} taken out` : ""].filter(Boolean).join(", ");
-                 return (0, TD.jsx)("li", {
-                   children: (0, TD.jsxs)("label", {
-                     children: [(0, TD.jsx)(SD.d, {
-                       checked: !lD.has(aD),
-                       onChange: DD => {
-                         const ED = new Set(lD);
-                         DD.target.checked ? ED.delete(aD) : ED.add(aD), hD(ED)
-                       }
-                     }), (0, TD.jsxs)("span", {
-                       children: [ED.also && (0, TD.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+             }) : (0, dU.jsx)("button", {
+               ref: VU,
+               className: "WorldCodeAiKeyLearnMore",
```

#### 335. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6710` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4055) · [Before (L6710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6710)

```diff
-                 dD(!OD)
+                 AU(!0)
```

#### 336. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6712-L6743` → after: `L4057-L4080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4057-L4080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4057-L4080) · [Before (L6712-L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6712-L6743)

```diff
-               children: OD ? `Hide the ${kD.length} parts` : `Show the ${kD.length} parts that went in`
-             }), DE && OD && (0, TD.jsx)("ul", {
-               className: "WorldCodeAiHunks WorldCodeAiHunks-done",
-               children: kD.map((ED => (0, TD.jsx)("li", {
-                 children: (0, TD.jsxs)("span", {
-                   children: [ED.label, ED.codeNames.length > 0 && (0, TD.jsx)("code", {
-                     className: "WorldCodeAiHunkCode",
-                     children: ED.codeNames.join(", ")
-                   }), ED.detail && (0, TD.jsx)("span", {
-                     className: "WorldCodeAiHunkDetail",
-                     children: ED.detail
-                   })]
-                 })
-               }, `${DD.path}:${ED.index}`)))
-             }), DD.why && !ZD && !(DE && OD) && (0, TD.jsx)("ul", {
-               className: "WorldCodeAiChangeWhy",
- ... (16 more removed lines; see GitHub link above)
+               children: "Forget all keys"
+             })
+           }), 0 === HU.length && nU && (0, dU.jsx)("p", {
+             ref: KU,
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiKeyRemoved",
+             tabIndex: -1,
+             children: "All keys forgotten in this browser. Bot.xd answers now. To stop a key working everywhere, delete it on its company's website."
+           }), hU && (0, dU.jsxs)("p", {
+             ref: KU,
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiKeyRemoved",
+             tabIndex: -1,
+             children: [hU.name, " removed.", hU.wasInUse && " Bot.xd answers now.", hU.keyPage && (0, dU.jsxs)(dU.Fragment, {
+               children: [" ", "To stop it working everywhere, delete it on", " ", (0, dU.jsxs)("a", {
+                 href: hU.keyPage,
+                 target: "_blank",
+                 rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6745-L6756` → after: `L4082-L4111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4082-L4111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4082-L4111) · [Before (L6745-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6745-L6756)

```diff
-           }, DD.path)
-         }))
-       })
-     }), TE && (0, TD.jsxs)("div", {
-       className: kD()("WorldCodeAiChangeActions", bD && "WorldCodeAiChangeActions-sticky"),
-       children: [cE.length > 0 && (0, TD.jsxs)("div", {
-         className: "WorldCodeAiWarning",
-         children: [(0, TD.jsx)("p", {
-           className: "WorldCodeAiWarningTitle",
-           children: "Leaving that part out breaks this:"
-         }), (0, TD.jsx)("p", {
-           children: cE[0]
+           }), (0, dU.jsx)(Va.WorldCodeAiModelList, {
+             labelledBy: "WorldCodeAiModelTitle",
+             onPicked: () => {
+               DU(null), fU(null)
+             },
+             canRename: !0,
+             onEdit: XU,
+             refreshingIds: CU,
+             keyNote: TU,
+             onRefresh: UU => {
+               WU(UU)
+             },
+             zI: UU => {
+               var pU;
+               const aU = (null === (pU = Aa.p.activeKey()) || void 0 === pU ? void 0 : pU.id) === UU.id,
+                 EU = sU(UU.id);
+ ... (14 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6758-L6774` → after: `L4113-L4138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4113-L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4113-L4138) · [Before (L6758-L6774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6758-L6774)

```diff
-       }), RD && (0, TD.jsxs)("div", {
-         className: "WorldCodeAiWarning",
-         children: [(0, TD.jsx)("p", {
-           className: "WorldCodeAiWarningTitle",
-           children: LD ? 1 === iD ? `${zD?`Line ${zD.line}`:"This line"} ${XD?"will":"would"} never work:` : `${iD} lines ${XD?"will":"would"} never work:` : 1 === iD ? `${zD?`Line ${zD.line}`:"This line"} ${XD?"will":"would"} break:` : `${iD} lines ${XD?"will":"would"} break:`
-         }), (qD ? JD : JD.slice(0, 1)).map(((DD, ED, aD) => {
-           var mD;
-           const kD = xD.get(DD),
-             vD = ED > 0 && void 0 !== kD && (null === (mD = xD.get(aD[ED - 1])) || void 0 === mD ? void 0 : mD.line) === kD.line;
-           return (0, TD.jsxs)(cD.Fragment, {
-             children: [kD && !(0, Qm.x)(DD) && !vD && (0, TD.jsxs)("p", {
-               className: "WorldCodeAiWarningWhere",
-               children: [iD > 1 && `Line ${kD.line}: `, (0, TD.jsx)("code", {
-                 children: kD.text
-               })]
-             }), (0, TD.jsx)("p", {
- ... (1 more removed lines; see GitHub link above)
+       })
+     }
+     var la = aU(56088);
+     const Ra = ["anthropic", "openai", "gemini", "openrouter"];
+ 
+     function Fa(UU) {
+       let {
+         provider: pU,
+         children: aU
+       } = UU;
+       return (0, dU.jsx)("a", {
+         href: va.w[pU].keyPage,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: aU
+       })
+ ... (10 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6777-L6778` → after: `L4141-L4213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4141-L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4141-L4213) · [Before (L6777-L6778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6777-L6778)

```diff
-         })), !qD && JD.length > 1 && (0, TD.jsxs)("button", {
-           className: "WorldCodeAiLinkButton",
+         })), "'s website"]
+       })
+     }
+ 
+     function Ia(UU) {
+       var pU;
+       let {
+         provider: aU
+       } = UU;
+       const [cU, XU] = (0, EU.useState)(!1), HU = (0, EU.useRef)(null);
+       if ((0, EU.useEffect)((() => {
+           if (cU) {
+             var UU, pU, aU;
+             const EU = null === (UU = HU.current) || void 0 === UU || null === (pU = UU.closest("form")) || void 0 === pU ? void 0 : pU.querySelector(".WorldCodeAiAddKeyActions");
+             null === (aU = null !== EU && void 0 !== EU ? EU : HU.current) || void 0 === aU || aU.scrollIntoView({
+               block: "nearest",
+ ... (57 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6780` → after: `L4215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4215) · [Before (L6780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6780)

```diff
-             BD(!0)
+             pU(!UU)
```

#### 341. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6782-L6819` → after: `L4217-L4220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4217-L4220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4217-L4220) · [Before (L6782-L6819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6782-L6819)

```diff
-           children: ["Show ", JD.length - 1, " more"]
-         })]
-       }), RD && (0, TD.jsx)("button", {
-         ...fD ? {} : oE.e,
-         className: "WorldCodeAiPrimaryButton",
-         disabled: AD,
-         onClick: wD,
-         children: 1 === (null === (uD = yD.warnings) || void 0 === uD ? void 0 : uD.length) ? "Fix this line" : "Fix these lines"
-       }), "offered" === HD && FD && !mE && (0, TD.jsx)("button", {
-         className: RD ? "WorldCodeAiLinkButton" : "WorldCodeAiPrimaryButton",
-         disabled: ZD && 0 === EE || !!tD && AD,
-         title: tD && AD ? "You can apply it once the AI is done." : void 0,
-         onClick: () => {
-           jD(aE)
-         },
-         children: tD ? tD.codeBlock ? "Apply in that code block" : "Apply in World Code" : ZD && EE < gD ? `Apply ${EE} of ${gD} changes` : RD ? "Apply anyway" : "Apply to my code"
- ... (22 more removed lines; see GitHub link above)
+           children: UU ? "Hide tips" : "Server tips"
+         }), UU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiServerTips",
+           children: "Use https://, or http:// for one on this computer, like http://localhost:1234/v1. It must allow web pages to use it: in LM Studio turn on CORS; for Ollama see its help."
```

#### 342. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6877-L6968` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4223) · [Before (L6877-L6968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6877-L6968)

```diff
-     }), (0, TD.jsxs)("div", {
-       className: "WorldCodeAiChangeActions",
-       children: [(0, TD.jsx)("span", {
-         className: "WorldCodeAiHint",
-         children: "A code block only runs when clicked, so this part goes in World Code."
-       }), aD && (0, TD.jsx)("button", {
-         className: "WorldCodeAiPrimaryButton",
-         onClick: aD,
-         children: "Switch to World Code"
-       }), (0, TD.jsx)("button", {
-         className: "WorldCodeAiLinkButton",
-         onClick: () => {
-           (0, Wa.j)(ED).then((() => {
-             sD(!0)
-           })).catch((() => {}))
-         },
- ... (76 more removed lines; see GitHub link above)
+     }
```

#### 343. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6970-L7078` → after: `L4225-L4252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4225-L4252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4225-L4252) · [Before (L6970-L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L6970-L7078)

```diff
- function Fk(DD) {
-   return DD.keyNotice ? function(DD) {
-     let {
-       notice: ED,
-       model: aD,
-       company: cD
-     } = DD;
-     switch (ED) {
-       case "badKey":
-         return `Not answered: ${cD} didn't accept your key.`;
-       case "noModel":
-         return `Not answered: ${cD} couldn't find ${aD}.`;
-       case "noCredit":
-         return `Not answered: ${cD} stopped your key for now.`;
-       case "busy":
-         return `Not answered: too many requests to ${aD}.`;
- ... (93 more removed lines; see GitHub link above)
+     function xa(UU) {
+       UU.stopPropagation()
+     }
+ 
+     function za(UU) {
+       var pU, aU, cU, XU, HU;
+       let {
+         editing: sU,
+         onAdded: hU,
+         onOpenSettings: DU
+       } = UU;
+       const {
+         remember: vU
+       } = (0, Aa.m)(), [AU, nU] = (0, EU.useState)(null !== (pU = null === sU || void 0 === sU ? void 0 : sU.provider) && void 0 !== pU ? pU : null), [MU, KU] = (0, EU.useState)(!!sU), [VU, bU] = (0, EU.useState)(""), CU = null !== (aU = null === sU || void 0 === sU ? void 0 : sU … [truncated]
+         var pU, aU;
+         return UU === (null === sU || void 0 === sU ? void 0 : sU.provider) && ("custom" !== UU || (null !== (pU = (0, va.q)(fU)) && void 0 !== pU ? pU : "") === (null !== (aU = sU.baseUrl) && void 0 !== aU ? aU : ""))
+ ... (12 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7080-L7146` → after: `L4254-L4255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4254-L4255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4254-L4255) · [Before (L7080-L7146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7080-L7146)

```diff
-         const ED = JSON.parse(null !== (DD = localStorage.getItem(Tm)) && void 0 !== DD ? DD : "{}");
-         return "object" !== typeof ED || null === ED ? {} : Object.fromEntries(Object.entries(ED).filter((DD => {
-           let [, ED] = DD;
-           return Array.isArray(ED) && ED.every((DD => "number" === typeof DD))
-         })))
-       } catch {
-         return {}
-       }
-     }()), [Va, Wa] = (0, cD.useState)(oc), wa = (0, cD.useRef)(Va);
-     wa.current = Va;
-     const Ma = Va && xD,
-       Aa = (0, cD.useRef)(!1),
-       [Na, Ga] = (0, cD.useState)(null),
-       [ta, Ka] = (0, cD.useState)(""),
-       [Ha, ra] = (0, cD.useState)([]),
-       [qa, Xa] = (0, cD.useState)(null),
- ... (51 more removed lines; see GitHub link above)
+         null === (UU = tU.current) || void 0 === UU || UU.abort()
+       }), []), (0, EU.useEffect)((() => {
```

#### 345. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7148-L7164` → after: `L4257-L4297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4257-L4297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4257-L4297) · [Before (L7148-L7164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7148-L7164)

```diff
-         const aD = DD.getBoundingClientRect().top,
-           cD = ED => DD.scrollTop + ED.getBoundingClientRect().top - aD;
-         let mD = cD(kD);
-         const vD = kD.querySelector(".WorldCodeAiDiff-added, .WorldCodeAiDiff-removed"),
-           nD = kD.querySelector(".WorldCodeAiChangeHeader"),
-           sD = kD.querySelector(".WorldCodeAiChangeActions-sticky");
-         if (null !== (TD = ED.warnings) && void 0 !== TD && TD.length && vD && nD && sD) {
-           const ED = kD.querySelector(".WorldCodeAiDiff-marked"),
-             aD = vD.getBoundingClientRect().height,
-             TD = ED ? cD(ED) + 2 * aD + sD.offsetHeight - DD.clientHeight : cD(vD) + 3 * aD + sD.offsetHeight - DD.clientHeight;
-           mD = Math.max(mD, Math.min(TD, ED ? cD(ED) - aD : cD(nD)))
-         } else if (nD && sD) {
-           const ED = kD.querySelectorAll(".WorldCodeAiChangeWhy li"),
-             aD = ED[ED.length - 1];
-           if (aD) {
-             const ED = cD(aD) + aD.getBoundingClientRect().height + sD.offsetHeight - DD.clientHeight;
- ... (1 more removed lines; see GitHub link above)
+         SU && (null === (UU = yU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [SU]);
+       const kU = () => {
+           var UU;
+           null === (UU = tU.current) || void 0 === UU || UU.abort(), GU(!1), uU(null), iU(null), eU(null)
+         },
+         oU = async () => {
+           const UU = (0, va.e)(VU);
+           bU(UU), eU(null);
+           const pU = null !== AU && void 0 !== AU ? AU : (0, va.h)(UU),
+             aU = RU(pU, UU);
+           if ("" === aU && "custom" !== pU) return void iU("Paste your key first.");
+           if (!pU) return void iU("Pick the company your key is from.");
+           const EU = "custom" === pU ? (0, va.q)(fU) : null;
+ ... (25 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7166-L7180` → after: `L4299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4299) · [Before (L7166-L7180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7166-L7180)

```diff
-         }
-         DD.scrollTo({
-           top: mD
-         })
-       } else 0 === AE.length ? DD.scrollTo({
-         top: 0
-       }) : DD.scrollTo({
-         top: DD.scrollHeight
-       })
-     }), [ME, AE, tE, rE, wE, aa]), (0, cD.useEffect)((() => {
-       ME.entries = AE, ME.dismissedErrorCounts.set(ZD.key, ha)
-     }), [ME, AE, ha, ZD.key]), (0, cD.useEffect)((() => () => {
-       var DD;
-       null === (DD = cc.current) || void 0 === DD || DD.abort(), Fc(),
-         function() {
+         }, gU = () => {
```

#### 347. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7182-L7238` → after: `L4301-L4429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4301-L4429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4301-L4429) · [Before (L7182-L7238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7182-L7238)

```diff
-           null === (DD = JD) || void 0 === DD || DD.tearDownNotification()
-         }(), dE.f.close(), jm.close()
-     }), []), (0, cD.useEffect)((() => {
-       var DD;
-       FE && (FE.send ? CE && (null === jE || void 0 === jE || jE(), ym.current(FE.text, FE.text, {
-         check: !1,
-         useFree: !1
-       })) : (Ka(FE.text), null === (DD = Vc.current) || void 0 === DD || DD.focus(), null === jE || void 0 === jE || jE()))
-     }), [FE, jE, CE]), (0, cD.useEffect)((() => (0, Qm.n)(WE)), [WE]), (0, cD.useEffect)((() => {
-       let DD = !0;
-       Xm.list(dD).then((ED => {
-         DD && QE(ED)
-       })).catch((DD => {
-         console.error("World Code AI: couldn't read the version history", DD)
-       }));
-       const ED = Xm.watch(dD, QE);
- ... (41 more removed lines; see GitHub link above)
+           if (!AU || !BU) return;
+           const pU = Aa.p.addKey({
+             provider: AU,
+             key: RU(AU),
+             baseUrl: "custom" === AU && null !== (UU = (0, va.q)(fU)) && void 0 !== UU ? UU : void 0,
+             models: BU
+           }, YU, null === sU || void 0 === sU ? void 0 : sU.id);
+           ("" !== IU.trim() || sU) && Aa.p.renameKey(pU, IU), hU()
+         }, mU = null === BU || void 0 === BU ? void 0 : BU.find((UU => UU.id === YU));
+       return (0, dU.jsxs)("form", {
+         className: "WorldCodeAiAddKey",
+         onSubmit: UU => {
+           UU.preventDefault(), BU ? gU() : oU()
+         },
+         children: [(0, dU.jsxs)("label", {
+           className: "WorldCodeAiAddKeyField",
+ ... (113 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7240-L7267` → after: `L4431-L4479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4431-L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4431-L4479) · [Before (L7240-L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7240-L7267)

```diff
-           }
-         }
-         return null !== (aD = cD) && void 0 !== aD ? aD : (0, RE.d)(DD)
-       }(tc, oD) : {
-         text: ""
-       }), [tc, oD]),
-       Hc = function(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZD;
-         const aD = ec();
-         return qE(!1), OE(!1), GE((cD => [...cD, {
-           ...DD,
-           id: aD,
-           target: ED
-         }])), aD
-       },
-       Qc = DD => DD.target.key === ZD.key,
- ... (12 more removed lines; see GitHub link above)
+           }, UU.id))), (0, dU.jsx)("button", {
+             type: "button",
+             className: "WorldCodeAiKeyLearnMore",
+             onClick: () => {
+               zU(!0), kU()
+             },
+             children: "Type a model name yourself"
+           })]
+         }), BU && (0, dU.jsxs)("label", {
+           className: "WorldCodeAiAddKeyField",
+           children: [(0, dU.jsx)("span", {
+             children: "Name it (optional)"
+           }), (0, dU.jsx)("input", {
+             className: "WorldCodeAiAddKeyInput WorldCodeAiAddKeyName",
+             value: IU,
+             maxLength: Aa.h,
+ ... (33 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7269-L7275` → after: `L4481-L4498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4481-L4498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4481-L4498) · [Before (L7269-L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7269-L7275)

```diff
-     function Yc(DD, ED) {
-       return !!(0, EE.t)(EE.Q.getState()) && ((0, IE.k)({
-         ask: DD,
-         askChatGpt: ED
-       }).then((ED => {
-         ED || DD()
-       })), !0)
+     function Ya(UU) {
+       let {
+         step: pU,
+         placement: aU = "left",
+         onPrevious: EU,
+         children: cU
+       } = UU;
+       const {
+         t: XU
+       } = (0, ba.J)();
+       return (0, dU.jsx)(ua.g, {
+         tutorial: "aiHelperOverview",
+         step: pU,
+         text: XU(`codeEditorAiTutorial:${pU}`),
+         placement: aU,
+         onPrevious: EU,
+ ... (2 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7277-L7289` → after: `L4500-L4502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4500-L4502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4500-L4502) · [Before (L7277-L7289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7277-L7289)

```diff
-     const Uc = DD => {
-         !ka && Yc((() => {
-           DD(!1)
-         }), (0, Wm.e)({
-           hasKey: null !== vT
-         }) ? () => {
-           DD(!0)
-         } : void 0) || DD(!1)
-       },
-       pc = DD => ({
-         request: DD,
-         files: Wc.current,
-         activePath: LD,
+ 
+     function Na(UU) {
+       let {
```

#### 351. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7291-L7328` → after: `L4504-L4528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4504-L4528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4504-L4528) · [Before (L7291-L7328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7291-L7328)

```diff
-         canChangeWorldCode: Ak(Lc(wa.current))
-       }),
-       Zc = async function(DD, ED) {
-         var cD;
-         let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const {
-           check: kD = void 0 === ED,
-           about: TD = (null !== ED && void 0 !== ED ? ED : DD.trim()),
-           planStep: vD,
-           wordsOnly: sD = !1,
-           asked: ID,
-           failedEdits: uD,
-           isAutoFix: yD = !1,
-           autoFixRound: SD = 0,
-           useFree: CD,
-           retryOf: FD,
- ... (22 more removed lines; see GitHub link above)
+         hasSettings: aU,
+         canEdit: cU
+       } = UU;
+       return (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiNotes", !pU)
+       }), [pU]), (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiGameSettings", aU)
+       }), [aU]), (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiEdits", cU)
+       }), [cU]), (0, ua.j)("aiHelperOverview")
+     }
+     var La = aU(1685);
+ 
+     function Ga(UU, pU) {
+       const aU = UU.getBoundingClientRect(),
+         EU = Math.max(aU.top, ...Array.from(UU.querySelectorAll(".WorldCodeAiModelGroupHeader"), (UU => {
+ ... (9 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7330-L7417` → after: `L4530-L4540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4530-L4540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4530-L4540) · [Before (L7330-L7417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7330-L7417)

```diff
-         const OD = !ZD;
-         OD || null !== BD.get() || RD || (RD = !0, (async () => {
-           try {
-             if (null !== await BD.refresh() || null === BD.getPlayer()) return;
-             const {
-               NotificationProvider: DD
-             } = await Promise.resolve().then((() => aD(1870)));
-             JD = DD.showPromptPopup({
-               title: "aiHelperDataSharing:title",
-               subtitle: "aiHelperDataSharing:subtitle",
-               confirmText: "aiHelperDataSharing:yes",
-               cancelText: "aiHelperDataSharing:no",
-               middleScreenPopupContainerClassName: rD.e
-             });
-             const ED = await JD.getResult();
-             "notificationTornDown" !== ED && BD.set(ED ? "yes" : "no")
- ... (72 more removed lines; see GitHub link above)
+       if (!dU || dU === pU) return;
+       const HU = UU.scrollTop;
+       UU.scrollTop -= EU + XU - dU.getBoundingClientRect().top, pU.getBoundingClientRect().bottom > aU.bottom && (UU.scrollTop = HU, UU.scrollTop += Math.max(0, dU.getBoundingClientRect().bottom - EU))
+     }
+ 
+     function Sa(UU, pU) {
+       if (UU.scrollHeight <= UU.clientHeight + 1) ia(UU);
+       else {
+         if (!(0, Va.scrollKeyNameToTop)(UU, pU)) {
+           const aU = pU.getBoundingClientRect().bottom - UU.getBoundingClientRect().bottom;
+           aU > 0 && (UU.scrollTop += aU), Ga(UU, pU)
```

#### 353. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7419-L7442` → after: `L4542-L4599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4542-L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4542-L4599) · [Before (L7419-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7419-L7442)

```diff
-         const rE = {
-             lookups: bD,
-             lookupRound: WD,
-             worldCodeFiles: MD,
-             viewedPaths: AD
-           },
-           qE = {
-             retry: XD,
-             retryShown: ED,
-             chatGpt: null === NE || void 0 === NE ? void 0 : NE.chatGpt,
-             retryOptions: {
-               check: yE,
-               about: TD,
-               planStep: vD,
-               wordsOnly: sD,
-               useFree: oD,
- ... (8 more removed lines; see GitHub link above)
+         ia(UU)
+       }
+     }
+ 
+     function ia(UU) {
+       const pU = UU.getBoundingClientRect().top;
+       for (const aU of Array.from(UU.querySelectorAll(".WorldCodeAiModelGroup"))) {
+         const UU = aU.querySelector(".WorldCodeAiModelGroupHeader");
+         if (!UU) continue;
+         const EU = pU + UU.offsetHeight,
+           cU = Array.from(aU.querySelectorAll(".WorldCodeAiModelRow")).some((UU => UU.getBoundingClientRect().bottom > EU + 2));
+         UU.classList.toggle("Unpinned", !cU)
+       }
+     }
+ 
+     function ja(UU) {
+ ... (42 more added lines; see GitHub link above)
```

#### 354. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7445-L7448` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4602) · [Before (L7445-L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7445-L7448)

```diff
-             var ED;
-             return null !== (ED = qE.chatGpt) && void 0 !== ED ? ED : DD ? {
-               reply: ""
-             } : void 0
+             "Escape" !== UU.key || (0, La.f)(UU) || (UU.stopPropagation(), UU.preventDefault(), (0, Va.dismissSuperBotXdNotice)() || (0, Tp.e)() || CU())
```

#### 355. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7450-L7479` → after: `L4604-L4605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4604-L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4604-L4605) · [Before (L7450-L7479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7450-L7479)

```diff
-         if (qD) {
-           var oE;
-           Jc(QE, {
-             isNotice: !0
-           });
-           const DD = Hc({
-             role: "assistant",
-             text: "You're asking ChatGPT this one, as you have no Super Bot.xd usage left.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0,
-             ...qE,
-             chatGpt: null !== (oE = qE.chatGpt) && void 0 !== oE ? oE : {
-               reply: ""
-             }
- ... (14 more removed lines; see GitHub link above)
+         return document.addEventListener("pointerdown", dU), document.addEventListener("keydown", HU, !0), () => {
+           null === EU || void 0 === EU || EU.removeEventListener("scroll", XU), document.removeEventListener("pointerdown", dU), document.removeEventListener("keydown", HU, !0)
```

#### 356. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7481-L7562` → after: `L4607-L4659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4607-L4659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4607-L4659) · [Before (L7481-L7562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7481-L7562)

```diff
-         if (OD) return Jc(QE, {
-           isNotice: !0
-         }), void Hc({
-           role: "assistant",
-           text: `${fD?ea(fD):FE?EE.x:"Bot.xd"} can't be used without the safety check.`,
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           ...qE,
-           needsSafetyCheck: !0,
-           chatGpt: RE(dD)
-         });
-         const LE = new AbortController;
-         cc.current = LE;
-         const xE = ME.turns;
-         xE.requestStarted(QE, void 0 !== PD);
- ... (66 more removed lines; see GitHub link above)
+       }), [nU]);
+       const rU = cU && null !== hU,
+         TU = rU ? "Bot.xd (free) \xb7 once" : hU ? ja(hU) : AU ? Dp.F : "Bot.xd (free)";
+       return (0, dU.jsxs)("div", {
+         ref: KU,
+         className: "WorldCodeAiModelChipRow",
+         onBlur: UU => {
+           var pU;
+           !nU || !UU.relatedTarget || null !== (pU = KU.current) && void 0 !== pU && pU.contains(UU.relatedTarget) || MU(!1)
+         },
+         children: [(0, dU.jsxs)("button", {
+           ref: VU,
+           className: XU()("WorldCodeAiModelChip", nU && "Open"),
+           "aria-expanded": nU,
+           "aria-label": `AI model: ${TU}`,
+           title: "Change AI model",
+ ... (37 more added lines; see GitHub link above)
```

#### 357. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7564-L7600` → after: `L4661-L4814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4661-L4814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4661-L4814) · [Before (L7564-L7600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7564-L7600)

```diff
-             };
-           let HD = null;
-           if (fD && !UD && !YD) {
-             const DD = Date.now();
-             ac(DD), KE({
-               phase: "checking",
-               startedAt: DD,
-               playingThrough: aD,
-               keyModel: cD
-             });
-             const ED = await mm({
-               ...yE ? {
-                 request: XD
-               } : {},
-               code: (0, wD.i)(VD, (0, QD.n)(fD.model.callFormat)),
-               schematicId: DE
- ... (21 more removed lines; see GitHub link above)
+             })
+           }), (0, dU.jsxs)("div", {
+             className: "WorldCodeAiModelMenuActions",
+             children: [(0, dU.jsxs)("button", {
+               className: "WorldCodeAiSecondaryButton WorldCodeAiAddKeyButton",
+               onClick: () => {
+                 MU(!1), pU()
+               },
+               children: [(0, dU.jsx)("span", {
+                 "aria-hidden": "true",
+                 children: "+ "
+               }), "Add API key"]
+             }), hU && (0, dU.jsxs)("span", {
+               className: "WorldCodeAiModelMenuBotxd",
+               children: [HU && (rU ? (0, dU.jsxs)("button", {
+                 className: "WorldCodeAiKeyLearnMore",
+ ... (138 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7602-L7621` → after: `L4816-L4951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4816-L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4816-L4951) · [Before (L7602-L7621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7602-L7621)

```diff
-           const rD = new Map,
-             qD = DD => {
-               var ED;
-               const aD = `${DD.format} ${DD.nativeTools}`,
-                 cD = null !== (ED = rD.get(aD)) && void 0 !== ED ? ED : (0, wD.e)(zm(), VD, DD);
-               return rD.set(aD, cD), cD
-             },
-             BD = (0, wD.j)(VD),
-             JD = (0, EE.w)(null === (fE = EE.Q.getState().status) || void 0 === fE ? void 0 : fE.provider),
-             RD = (DD, ED) => {
-               mc.current = null, null !== ED && xE.refused(QE, ED, "unsafe" === DD.safety ? "answerUnsafe" : "answerUnchecked"), Jc(QE, {
-                 isNotice: !0
-               }), Hc({
-                 role: "assistant",
-                 text: "unsafe" === DD.safety ? hc(bE, DD.categories) : "Bloxd's safety check couldn't look at that answer, so it isn't shown. Try again in a minute.",
-                 changes: [],
- ... (4 more removed lines; see GitHub link above)
+         }
+       }
+     }
+ 
+     function Oa(UU) {
+       return Array.isArray(UU) && UU.every((UU => {
+         if ("object" !== typeof UU || null === UU || !("id" in UU) || !("at" in UU) || !("label" in UU) || !("files" in UU)) return !1;
+         const pU = UU.files;
+         return "object" === typeof pU && null !== pU && Object.values(pU).every((UU => "string" === typeof UU))
+       }))
+     }
+ 
+     function UE(UU, pU) {
+       const aU = Object.keys(UU);
+       return aU.length === Object.keys(pU).length && aU.every((aU => UU[aU] === pU[aU]))
+     }
+ ... (120 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7623-L7767` → after: `L4953-L4977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4953-L4977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4953-L4977) · [Before (L7623-L7767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7623-L7767)

```diff
-             LD = async DD => {
-               var ED;
-               const cD = "superBotXd" === DD ? JD : TE,
-                 mD = Date.now();
-               ac(mD), KE({
-                 phase: "thinking",
-                 startedAt: mD,
-                 playingThrough: aD,
-                 isSuperBot: "superBotXd" === DD,
-                 model: cD.name
-               });
-               const kD = jE < 0 ? AE : AE.slice(0, jE),
-                 TD = kD.findLastIndex((DD => "assistant" === DD.role && !DD.isNotice && !DD.leftOut && Qc(DD))),
-                 vD = kD[TD],
-                 yD = kD.findIndex((DD => DD.id === PD)),
-                 SD = kD.slice(0, Math.max(0, TD)).findLastIndex((DD => "user" === DD.role)),
- ... (129 more removed lines; see GitHub link above)
+             children: hU ? "Hide" : "Compare"
+           }), qU.length > 0 && sU && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             onClick: sU,
+             children: "Go back to this code"
+           }), 0 === qU.length && (0, dU.jsx)("span", {
+             className: "WorldCodeAiSnapshotNow",
+             children: "Same as your code now"
+           })]
+         }), hU && (0, dU.jsxs)("div", {
+           className: "WorldCodeAiChanges",
+           children: [(0, dU.jsx)("p", {
+             className: "WorldCodeAiSnapshotCompareNote",
+             children: "What changed since then:"
+           }), (0, dU.jsx)("div", {
+             ref: rU,
+ ... (9 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7769-L7839` → after: `L4979-L5015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4979-L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4979-L5015) · [Before (L7769-L7839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7769-L7839)

```diff
-               } catch (AD) {
-                 if (LE.signal.aborted) throw AD;
-                 console.warn(`AI Helper: ${cD.name} couldn't be reached`, AD), MD = {
-                   kind: "failed"
-                 }
-               }
-               if ("answered" === MD.kind || "refused" === MD.kind || "blocked" === MD.kind) {
-                 const ED = {
-                   input: VD,
-                   responder: "superBotXd" === DD ? "super_bot_xd" : "bot_xd",
-                   model: cD.name,
-                   promptVersion: lD(eD),
-                   safetyScores: MD.scores
-                 };
-                 if ("answered" === MD.kind) {
-                   const DD = "" === MD.reply.answer;
- ... (55 more removed lines; see GitHub link above)
+               }), (0, dU.jsx)(ma, {
+                 change: UU
+               })]
+             }, UU.path)))
+           })]
+         })]
+       })
+     }
+ 
+     function sE(UU) {
+       let {
+         snapshots: pU,
+         files: aU,
+         now: EU,
+         onRestore: cU
+       } = UU;
+ ... (21 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7841-L7913` → after: `L5017-L5080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5017-L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5017-L5080) · [Before (L7841-L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7841-L7913)

```diff
-             };
-             try {
-               const DD = await (0, pE.c)(fD, mD, {
-                 signal: LE.signal,
-                 onProgress: kD,
-                 tools: BD,
-                 continueFrom: jD
-               });
-               ZD = DD, ME = {
-                 model: fD.name ? `${fD.name} \xb7 ${fD.model.name}` : fD.model.name
-               }, DD.isCutShort && (uE = function(DD, ED, aD) {
-                 return {
-                   request: aD,
-                   written: ED.written,
-                   cutCall: ED.cutCall,
-                   keyId: DD.id,
- ... (57 more removed lines; see GitHub link above)
+             }, UU.id)
+           }))
+         })]
+       })
+     }
+     var hE = aU(55955);
+ 
+     function DE(UU) {
+       let {
+         notes: pU,
+         outline: aU,
+         uF: cU,
+         onDelete: XU
+       } = UU;
+       const [HU, sU] = (0, EU.useState)(""), [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(!1), nU = pU.length >= hE.m, MU = aU.callbacks.length + aU.commands.length + aU.functions.length > 0;
+       return (0, dU.jsxs)("div", {
+ ... (48 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7915-L7945` → after: `L5082-L5158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5082-L5158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5082-L5158) · [Before (L7915-L7945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7915-L7945)

```diff
-             NE = !0
-           }
-           const tE = zm(),
-             oE = (0, JE.k)(ZD.answer, OD, CD, cE, tE.callbackNames(), WE ? eD.c : void 0, iE, new Set([(0, wD.z)(CD, cE, WE), cE, ...AD, ...Object.keys(null !== MD && void 0 !== MD ? MD : {})].filter((DD => null !== DD))), tE.realName),
-             dE = sD ? {
-               ...oE,
-               changes: [],
-               failedEdits: [],
-               inPlace: !1,
-               worldCode: [],
-               plan: [],
-               actions: []
-             } : oE;
-           if (!NE && !pD) {
-             const DD = Date.now();
-             ac(DD), KE({
- ... (15 more removed lines; see GitHub link above)
+           }), (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             type: "submit",
+             disabled: "" === HU.trim() || vU,
+             children: vU ? "Adding\u2026" : "Add"
+           })]
+         }), nU && (0, dU.jsxs)("p", {
+           className: "WorldCodeAiHint",
+           children: ["That's ", hE.m, " notes, the most it keeps: delete one to add another."]
+         }), hU && (0, dU.jsx)("p", {
+           className: "WorldCodeAiAboutError",
+           children: hU
+         }), (0, dU.jsx)("p", {
+           className: "WorldCodeAiAboutHeading",
+           children: "In your code now"
+         }), MU ? (0, dU.jsxs)("ul", {
+ ... (61 more added lines; see GitHub link above)
```

#### 363. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7947-L7999` → after: `L5160-L5241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5160-L5241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5160-L5241) · [Before (L7947-L7999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L7947-L7999)

```diff
-             aa = Ea(dE.changes),
-             ca = "direct" === iE ? (0, XE.e)(aa) : [],
-             ma = ca.length > 0 ? {
-               ...dE,
-               changes: dE.changes.map((DD => ({
-                 ...DD,
-                 after: (0, XE.q)(DD.after, ca)
-               })))
-             } : dE,
-             ka = ma.changes.filter((DD => WE && (0, eD.f)(DD.path))).map((DD => ({
-               ...DD,
-               path: (0, eD.g)(DD.path)
-             }))),
-             Ta = ma.changes.filter((DD => !WE || !(0, eD.f)(DD.path))),
-             va = ka.length > 0 ? {
-               ...ma,
- ... (37 more removed lines; see GitHub link above)
+             children: "Yes, remember it"
+           }), (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             onClick: () => {
+               EU(!1)
+             },
+             children: "No"
+           })]
+         })]
+       })
+     }
+     var nE = aU(55962);
+ 
+     function ME(UU) {
+       let {
+         steps: pU,
+ ... (66 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8002-L8053` → after: `L5252-L5274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5252-L5274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5252-L5274) · [Before (L8002-L8053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8002-L8053)

```diff
-             Na = 0 === va.changes.length && 0 === va.worldCode.length,
-             Ga = Ma.length > 0 && ("direct" === iE || hD && Na && Ma.every(KD)),
-             ta = UD ? [] : va.notes,
-             Ka = UD ? [] : va.plan,
-             Ha = Ga && Na && 0 === ta.length,
-             Qa = eE ? va.question : null,
-             qa = ZD.isCutShort ? va.text.replace(/(<tool_call|<function=|<\|channel\||\{\s*"jsonrpc")[\s\S]*$/, "").trim() : va.text,
-             Ba = ZD.isCutShort && !uE ? "\n\nThe answer got too long and was cut off, so part of it is missing. Try asking for one thing at a time." : "",
-             Ra = Va.length > 0 && va.changes.length > 0 && !ZD.isCutShort ? "\n\nPart of this answer couldn't go in, so it isn't in the change." : "",
-             Xa = 0 === va.changes.length && 0 === Va.length && 0 === Ca.length && 0 === ka.length && 0 === va.worldCode.length,
-             oa = () => va.changes.length > 0 ? "Here's a change for your code." : ka.length > 0 ? "This changes your World Code." : va.worldCode.length > 0 ? "This needs World Code." : Ca.length > 0 ? `I'll put it into ${Ca.map((DD=>DD.path)).join(" and ")}.` : Qa ? "Quick questi … [truncated]
-             La = Xa && 0 === Ma.length && null === Qa && 0 === Ka.length && 0 === ta.length && 0 === va.actions.length,
-             xa = "botXd" === xm(ME) && !sD && La && (0, QD.i)({
-               ...ZD,
-               words: qa,
-               leavesCodeSame: va.leavesCodeSame
- ... (36 more removed lines; see GitHub link above)
+             children: [(0, dU.jsx)("input", {
+               className: "WorldCodeAiInput",
+               value: XU,
+               maxLength: 200,
+               placeholder: "Or type your own answer",
+               "aria-label": "Your own answer",
+               onChange: UU => {
+                 HU(UU.target.value)
+               },
+               onKeyDown: UU => {
+                 UU.stopPropagation()
+               }
+             }), (0, dU.jsx)("button", {
+               className: "WorldCodeAiSecondaryButton",
+               type: "submit",
+               disabled: "" === XU.trim(),
+ ... (7 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8055-L8078` → after: `L5276-L5330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5276-L5330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5276-L5330) · [Before (L8055-L8078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8055-L8078)

```diff
-             za = PE && void 0 !== FD ? (ZE = FD, OE = ia, GE((DD => DD.map((DD => DD.id === ZE ? {
-               ...OE,
-               id: ZE,
-               target: DD.target
-             } : DD)))), ZE) : Hc(ia),
-             fa = va.inPlace && xD && !Ia && !ZD.isCutShort && !ZD.hasCallsFromReasoning,
-             la = fa && await Fm({
-               id: za,
-               changes: va.changes
-             }, TD);
-           if (!va.inPlace || Ia || la || Jc(za, {
-               editedInPlace: void 0
-             }), ua && void 0 !== ia.note && ((la || Ia || Xa) && !LE.signal.aborted ? Yk({
-               id: za,
-               note: ia.note,
-               changes: [],
- ... (8 more removed lines; see GitHub link above)
+             children: "Let the AI pick"
+           })]
+         })]
+       })
+     }
+     const bE = /^(?:const|let|var)\s+CONFIG\s*=\s*\{/gm;
+ 
+     function CE(UU, pU) {
+       let aU = 0;
+       for (; aU < pU;) {
+         const EU = UU[aU],
+           cU = UU[aU + 1];
+         let XU = aU + 1;
+         if ("/" === EU && "/" === cU) {
+           const pU = UU.indexOf("\n", aU);
+           XU = -1 === pU ? UU.length : pU
+ ... (39 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8080-L8104` → after: `L5332-L5341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5332-L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5332-L5341) · [Before (L8080-L8104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8080-L8104)

```diff
-           Ia && (Jc(za, {
-             warningsSentBack: !0
-           }), ra((DD => [{
-             id: ec(),
-             text: (0, Pa.u)(sa),
-             shown: "Fix this line",
-             check: !1,
-             isAutoFix: !0,
-             autoFixRound: kE + 1
-           }, ...DD]))), la && Am(va.changes, cE).forEach(((DD, ED) => {
-             const aD = () => {
-               Hc({
-                 role: "assistant",
-                 text: Pm(DD.path),
-                 changes: [],
-                 status: "offered",
- ... (9 more removed lines; see GitHub link above)
+           continue
+         }
+         if ("/" === pU && "*" === UU[cU + 1]) {
+           const pU = UU.indexOf("*/", cU + 2);
+           if (-1 === pU) return null;
+           cU = pU + 2, aU.push({
+             type: "comment",
+             text: UU.slice(dU + 2, pU).trim(),
+             start: dU,
+             end: cU
```

#### 367. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8106-L8125` → after: `L5343-L5349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5343-L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5343-L5349) · [Before (L8106-L8125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8106-L8125)

```diff
-           const Ya = 0 === Ma.length ? va.actions.find((DD => "switchToWorldCode" === DD.kind)) : void 0,
-             Ua = va.changes.length > 0 && !la && xD,
-             pa = la ? va.changes.map((DD => ({
-               path: DD.path,
-               text: DD.before
-             }))) : void 0,
-             ga = ka.length > 0 && ua && !!SE,
-             Za = ga && !Ua;
-           if (ka.length > 0) {
-             const DD = Hc({
-               role: "assistant",
-               text: "This is the part of the change that goes in World Code.",
-               changes: ka,
-               status: "offered",
-               warnings: Ea(ka, !1),
-               answeredBy: ME,
- ... (4 more removed lines; see GitHub link above)
+           continue
+         }
+         if ('"' === pU || "'" === pU || "`" === pU) {
+           for (cU++; cU < UU.length && UU[cU] !== pU;) {
+             if ("\\" === UU[cU]) cU++;
+             else if ("\n" === UU[cU] && "`" !== pU) return null;
+             cU++
```

#### 368. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8127-L8166` → after: `L5351-L5356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5351-L5356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5351-L5356) · [Before (L8127-L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8127-L8166)

```diff
-           if ("stopped" === (Ga ? await Nk(Ma, Aa, {
-               replaced: pa,
-               signal: LE.signal
-             }) : "none")) return void Hc({
-             role: "assistant",
-             text: "Stopped.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0
-           });
-           Ca.length > 0 && ra((DD => [...Ca.map((DD => ({
-             id: ec(),
-             text: dm(XD, DD.path, DD.code),
-             shown: "Put the code in",
-             followUp: {
- ... (24 more removed lines; see GitHub link above)
+           if (cU >= UU.length) return null;
+           cU++, aU.push({
+             type: "`" === pU ? "template" : "string",
+             text: UU.slice(dU, cU),
+             start: dU,
+             end: cU
```

#### 369. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8168-L8229` → after: `L5358-L5366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5358-L5366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5358-L5366) · [Before (L8168-L8229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8168-L8229)

```diff
-           else if (Oa) {
-             const DD = va.worldCode.join("\n\n"),
-               ED = "switchToWorldCode" === (null === Ya || void 0 === Ya ? void 0 : Ya.kind) ? Ya.request : null,
-               aD = ba ? function(DD, ED) {
-                 return `In a code block, they asked: "${DD}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never de … [truncated]
-               }(XD, DD) : null;
-             Pk(null !== aD && void 0 !== aD ? aD : ED ? function(DD) {
-               return `In a code block, they asked for this in World Code, which is open now: ${DD}`
-             }(ED) : null, {
-               check: pD,
-               about: TD,
-               useFree: oD,
-               lookupOf: QE
-             }, ba ? DD : void 0)
-           }
-           const da = !!aE && 0 === ka.length && !Oa && ("switchToWorldCode" === (null === Ya || void 0 === Ya ? void 0 : Ya.kind) || ua && va.worldCode.length > 0);
- ... (46 more removed lines; see GitHub link above)
+           continue
+         }
+         const HU = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(UU.slice(cU, cU + 40));
+         if (HU && ("-" !== pU || ":" === (null === (XU = aU[aU.length - 1]) || void 0 === XU ? void 0 : XU.text))) {
+           cU += HU[0].length, aU.push({
+             type: "number",
+             text: HU[0],
+             start: dU,
+             end: cU
```

#### 370. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8231-L8251` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5368) · [Before (L8231-L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8231-L8251)

```diff
-           else {
-             const DD = Da instanceof QD.b ? Da.reason : "failed",
-               ED = Da instanceof QD.b ? Da.why : void 0,
-               aD = "unavailable" === DD && null === zD && void 0 === ED ? (0, EE.B)(EE.Q.getState()) : null,
-               cD = Wm.h[DD] && dD,
-               mD = null !== ED && void 0 !== ED ? ED : !cD || "busy" !== DD && "unavailable" !== DD ? (0, QD.v)(DD) : "Bot.xd doesn't seem to be working right now.";
-             Hc({
-               role: "assistant",
-               text: null === aD ? mD : `${mD} ${aD}`,
-               changes: [],
-               status: "offered",
-               isNotice: !0,
-               ...qE,
-               isFreeUnavailable: "unavailable" === DD || void 0,
-               isCheckUnavailable: "checkUnavailable" === DD || void 0,
-               chatGpt: RE(cD),
- ... (5 more removed lines; see GitHub link above)
+           continue
```

#### 371. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8253-L8273` → after: `L5370-L5375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5370-L5375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5370-L5375) · [Before (L8253-L8273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8253-L8273)

```diff
-         var ZE, OE
-       }, Oc = (DD, ED, aD, cD) => {
-         const mD = function(DD, ED) {
-           return "refused" === DD.problem ? null : {
-             notice: DD.problem,
-             model: ED.model.name,
-             company: (0, UE.l)(ED.provider, ED.baseUrl, !0),
-             isServer: "custom" === ED.provider,
-             detail: DD.detail && (0, YE.A)(DD.detail, ED.key)
-           }
-         }(DD, ED);
-         if (!mD) return (DD => {
-           Jc(DD, {
-             leftOut: !0
-           })
-         })(aD), void Hc({
- ... (5 more removed lines; see GitHub link above)
+         const sU = /^[A-Za-z_$][\w$]*/.exec(UU.slice(cU, cU + 80));
+         if (sU) cU += sU[0].length, aU.push({
+           type: "word",
+           text: sU[0],
+           start: dU,
+           end: cU
```

#### 372. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8275-L8280` → after: `L5377-L5473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5377-L5473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5377-L5473) · [Before (L8275-L8280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8275-L8280)

```diff
-         Hc({
-           role: "assistant",
-           text: "",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
+         else if (cU++, aU.push({
+             type: "punct",
+             text: pU,
+             start: dU,
+             end: cU
+           }), "{[(".includes(pU)) EU++;
+         else if ("}])".includes(pU) && (EU--, 0 === EU)) return aU
+       }
+       return null
+     }
+ 
+     function fE(UU) {
+       const pU = UU.slice(1, -1);
+       let aU = "";
+       for (let EU = 0; EU < pU.length; EU++) {
+         if ("\\" !== pU[EU]) {
+ ... (81 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8282-L8293` → after: `L5475-L5476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5475-L5476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5475-L5476) · [Before (L8282-L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8282-L8293)

```diff
-           keyNotice: mD
-         })
-       }, dc = function() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ED = ta.trim();
-         if ("" === ED || tE && Ha.length >= 3) return;
-         const aD = ka && null !== vT;
-         if (!(!aD && null !== vT && !VD.e.get()) && null === dE.h.get()) return void(0, dE.c)().then((DD => {
-           null !== DD && Dm.current()
-         }));
-         const cD = (0, Wm.e)({
-           hasKey: null !== vT
+           kind: "boolean",
+           value: "true" === TU.text
```

#### 374. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8295-L8346` → after: `L5478-L5481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5478-L5481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5478-L5481) · [Before (L8295-L8346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8295-L8346)

```diff
-         if (tE || aD || DD || !Yc((() => {
-             Dm.current()
-           }), cD ? () => {
-             Dm.current(!0)
-           } : void 0)) {
-           if (Ta(!1), qa) {
-             const cD = tm(qa, ED),
-               mD = Km(qa, ED),
-               kD = {
-                 check: !0,
-                 useFree: aD,
-                 isSelfContained: !0
-               };
-             return DD && !tE ? Zc(cD, mD, {
-               ...kD,
-               viaChatGpt: DD
- ... (36 more removed lines; see GitHub link above)
+         XU = MU, rU && "," === (null === (vU = aU[XU]) || void 0 === vU ? void 0 : vU.text) && (XU += 2)
+       }
+       return EU.slice(0, 30)
+     }
```

#### 375. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8349-L8350` → after: `L5484-L5512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5484-L5512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5484-L5512) · [Before (L8349-L8350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8349-L8350)

```diff
-       if (tE) {
-         if (Ha.length < 3) {
+       const EU = WE(UU).find((UU => UU.key === pU.key));
+       if (!EU || EU.kind !== pU.kind || EU.raw !== pU.raw) return null;
+       let cU;
+       if ("number" === pU.kind) {
+         if ("number" !== typeof aU || !Number.isFinite(aU)) return null;
+         cU = String(Number(aU.toPrecision(12)))
+       } else if ("boolean" === pU.kind) {
+         if ("boolean" !== typeof aU) return null;
+         cU = aU ? "true" : "false"
+       } else {
+         if ("string" !== typeof aU) return null;
+         const UU = pU.raw.startsWith("'") ? "'" : '"',
+           EU = "'" === UU ? '"' : "'";
+         XU = aU, cU = `${dU=aU.includes(UU)&&!aU.includes(EU)?EU:UU}${XU.slice(0,200).replace(/\\/g,"\\\\").replace('"'===dU?/"/g:/'/g,`\\${dU}`).replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029").replace(/[\u0 … [truncated]
+       }
+       var XU, dU;
+ ... (13 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8352-L8359` → after: `L5514-L5515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5514-L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5514-L5515) · [Before (L8352-L8359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8352-L8359)

```diff
-           const mD = null !== (cD = aD.useFree) && void 0 !== cD ? cD : ka && null !== vT;
-           mD && Ta(!1), ra([...Ha, {
-             id: ec(),
-             text: DD,
-             shown: ED,
-             ...aD,
-             useFree: mD
-           }])
+           const pU = WE(hU).find((pU => pU.key === UU));
+           pU && pU.value !== aU && sU.get(UU) === pU.value && (hU = null !== (DU = qE(hU, pU, aU)) && void 0 !== DU ? DU : hU)
```

#### 377. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8361-L8375` → after: `L5517-L5525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5517-L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5517-L5525) · [Before (L8361-L8375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8361-L8375)

```diff
-       } else Zc(DD, ED, aD)
-     }(0, cD.useEffect)((() => {
-       var DD, ED, aD;
-       const [cD, ...mD] = Ha;
-       if (tE || !cD || Tc > 0) return;
-       const kD = null === (DD = cD.followUp) || void 0 === DD ? void 0 : DD.lookupOf;
-       if (void 0 !== kD && !AE.some((DD => DD.id === kD))) return void ra(mD);
-       if (null === (ED = cD.replaced) || void 0 === ED ? void 0 : ED.some((DD => {
-           var ED;
-           let {
-             path: aD,
-             text: cD
-           } = DD;
-           return (null !== (ED = oD[aD]) && void 0 !== ED ? ED : "") === cD
-         }))) {
+         return hU === dU ? [] : [{
+           path: cU,
+           text: hU
+         }]
+       }))
+     }
+ 
+     function RE(UU) {
+       if (!Number.isInteger(UU)) {
```

#### 378. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8377-L8384` → after: `L5527-L5528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5527-L5528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5527-L5528) · [Before (L8377-L8384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8377-L8384)

```diff
-         const DD = (null !== (TD = cD.until) && void 0 !== TD ? TD : 0) - Date.now();
-         if (DD <= 0) return void ra(mD);
-         const ED = setTimeout((() => {
-           ra((DD => [...DD]))
-         }), DD);
-         return () => {
-           clearTimeout(ED)
-         }
+         const aU = Math.min(3, (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length);
+         return 10 ** -Math.max(1, aU)
```

#### 379. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8386-L8407` → after: `L5530-L5572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5530-L5572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5530-L5572) · [Before (L8386-L8407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8386-L8407)

```diff
-       if (void 0 !== cD.opensPath && cD.opensPath !== LD) {
-         var vD;
-         (null === (vD = cm.current) || void 0 === vD ? void 0 : vD.id) !== cD.id && (cm.current = {
-           id: cD.id,
-           until: Date.now() + 3e3
-         }, am.current({
-           role: "assistant",
-           text: Pm(cD.opensPath),
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), gD(cD.opensPath, 1));
-         const DD = cm.current.until - Date.now();
-         if (DD > 0) {
-           const ED = setTimeout((() => {
- ... (6 more removed lines; see GitHub link above)
+       const aU = Math.abs(UU);
+       return aU >= 100 ? 10 ** (Math.floor(Math.log10(aU)) - 1) : 1
+     }
+ 
+     function FE(UU) {
+       return UU.comment ? UU.comment.charAt(0).toUpperCase() + UU.comment.slice(1) : xE(UU.key)
+     }
+ 
+     function PE(UU) {
+       return "boolean" === typeof UU ? UU ? "on" : "off" : "number" === typeof UU ? String(UU) : UU.length > 20 ? `\u201c${UU.slice(0,19)}\u2026\u201d` : `\u201c${UU}\u201d`
+     }
+ 
+     function IE(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "changing";
+       if (0 === UU.length) return `Before ${pU} settings`;
+       const aU = 3 === UU.length ? 3 : 2,
+ ... (27 more added lines; see GitHub link above)
```

#### 380. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8409-L8441` → after: `L5574-L5620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5574-L5620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5574-L5620) · [Before (L8409-L8441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8409-L8441)

```diff
-       const nD = null !== (aD = cD.followUp) && void 0 !== aD ? aD : {
-         ...void 0 === cD.shown ? {} : {
-           check: cD.check,
-           wordsOnly: cD.wordsOnly,
-           isSelfContained: cD.isSelfContained,
-           isAutoFix: cD.isAutoFix,
-           autoFixRound: cD.autoFixRound
-         },
-         useFree: cD.useFree
-       };
-       if (Om(nD) && (0, EE.t)(EE.Q.getState())) {
-         if (nm !== cD.id) {
-           sm(cD.id);
-           const DD = (0, Wm.e)({
-             hasKey: null !== pE.q.activeKey(),
-             shown: cD.shown,
- ... (17 more removed lines; see GitHub link above)
+       return pU
+     }
+ 
+     function uE(UU, pU) {
+       const aU = BE(pU);
+       return [...BE(UU)].filter((UU => !aU.has(UU)))
+     }
+     const YE = new Map([
+         ["tick", ["second", "minute", "timer", "time", "every", "countdown", "wave", "always", "clock"]],
+         ["playerCommand", ["command", "/"]],
+         ["onPlayerJoin", ["join", "start", "welcome", "spawn", "enter", "arrive"]],
+         ["onPlayerLeave", ["leave", "left", "goodbye", "bye", "quit"]],
+         ["onPlayerChat", ["chat", "message", "say", "type"]],
+         ["onPlayerJump", ["jump"]],
+         ["onPlayerClick", ["click", "tap"]],
+         ["onPlayerAttack", ["attack", "hit", "swing"]],
+ ... (31 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8443-L8491` → after: `L5622-L5631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5622-L5631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5622-L5631) · [Before (L8443-L8491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8443-L8491)

```diff
-         if (null === eE || void 0 === eE || eE(), "change" === VE.action) return Xa(VE), void(null === (DD = Vc.current) || void 0 === DD || DD.focus());
-         Xa(null), ym.current(tm(VE), Km(VE), {
-           check: !1,
-           wordsOnly: "explain" === VE.action,
-           isSelfContained: !0
-         })
-       }
-     }), [VE, eE]);
-     const Sm = (DD, ED, aD) => {
-         Xm.add(dD, DD, ED, Date.now(), aD).then(QE).catch((DD => {
-           console.error("World Code AI: couldn't keep a version of the code", DD)
-         }))
-       },
-       Cm = (0, cD.useRef)(new Set),
-       Fm = async function(DD, ED) {
-         let {
- ... (33 more removed lines; see GitHub link above)
+         const XU = null !== (cU = YE.get(pU)) && void 0 !== cU ? cU : [];
+         return !!(EU.includes(pU.toLowerCase()) || XU.includes("/") && EU.includes("/")) || SE(aU, [...XU.flatMap(LE), ...LE(UU.plainWords.join(" ")), ...UU.configKeys.flatMap(LE)])
+       }))
+     }
+ 
+     function jE(UU, pU) {
+       const aU = pU ? LE(pU) : [];
+       if (!pU || 0 === aU.length) return UU.map((() => {}));
+       const EU = UU.map((UU => iE(UU, pU, aU) || void 0 !== UU.why && SE(aU, LE(UU.why)))),
+         cU = new Set(UU.flatMap(((UU, pU) => {
```

#### 382. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8493-L8510` → after: `L5633-L5635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5633-L5635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5633-L5635) · [Before (L8493-L8510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8493-L8510)

```diff
-           const cD = null === (aD = ED.findLast((ED => "user" === ED.role && ED.id < DD.id))) || void 0 === aD ? void 0 : aD.planStep;
-           return cD ? ED.map((DD => {
-             var ED;
-             return DD.id === cD.planId ? {
-               ...DD,
-               planDone: Math.max(null !== (ED = DD.planDone) && void 0 !== ED ? ED : 0, cD.index + 1)
-             } : DD
-           })) : ED
-         })), bc.current = Date.now(), !0
-       }, Vm = !tE && 0 === Tc && (0 === Ha.length || Ha[0].id === nm), Gm = (0, cD.useRef)((() => Promise.resolve(!0)));
-     Gm.current = async () => {
-       var DD;
-       const ED = ME.pendingApply;
-       if (!ED || ED.targetKey !== ZD.key) return !0;
-       const aD = AE.find((DD => DD.id === ED.entryId));
-       if (!aD || "offered" !== aD.status) return ME.pendingApply = void 0, !0;
- ... (2 more removed lines; see GitHub link above)
+           return EU[pU] && null !== (aU = UU.uses) && void 0 !== aU ? aU : []
+         }))),
+         XU = UU.map(((UU, pU) => {
```

#### 383. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8512` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5637) · [Before (L8512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8512)

```diff
-           return (null !== (ED = Wc.current[DD.path]) && void 0 !== ED ? ED : "") === DD.before
+           return EU[pU] || (null !== (aU = UU.uses) && void 0 !== aU ? aU : []).some((UU => cU.has(UU)))
```

#### 384. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8514-L8565` → after: `L5639-L5648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5639-L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5639-L5648) · [Before (L8514-L8565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8514-L8565)

```diff
-       if (Date.now() > ED.until) return ME.pendingApply = void 0, mD && Hc({
-         role: "assistant",
-         text: "That change couldn't go in. Press Apply to try again.",
-         changes: [],
-         status: "offered",
-         isNotice: !0
-       }), !0;
-       if (!mD || Cm.current.has(aD.id)) return !1;
-       const kD = await Fm({
-         id: aD.id,
-         changes: cD,
-         isPartial: void 0 !== ED.picked
-       }, gk(aD.id), {
-         tryAgainLater: !0
-       });
-       kD && ME.pendingApply === ED && (ME.pendingApply = void 0), kD && ED.byItself && Jc(aD.id, {
- ... (36 more removed lines; see GitHub link above)
+       if (!EU.includes(!0)) return UU.map((() => {}));
+       const dU = new Set(UU.flatMap((UU => UU.names)));
+       return UU.map(((UU, EU) => {
+         if (0 === UU.names.length) {
+           var HU, sU;
+           const EU = (null !== (HU = UU.takesOut) && void 0 !== HU ? HU : []).filter((UU => ("CONFIG" === UU || YE.has(UU)) && !dU.has(UU)));
+           return 0 === EU.length || iE({
+             ...UU,
+             names: EU
+           }, pU, aU) || void 0 !== UU.why && SE(aU, LE(UU.why)) || (null !== (sU = UU.removedUses) && void 0 !== sU ? sU : []).some((UU => cU.has(UU))) ? void 0 : "takesOut"
```

#### 385. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8567-L8568` → after: `L5650-L5699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5650-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5650-L5699) · [Before (L8567-L8568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8567-L8568)

```diff
-       }, ...ED])), !0)
-     }, (0, cD.useEffect)((() => {
+         if (!XU[EU]) return UU.onlyAdds ? "adds" : "changes"
+       }))
+     }
+     const eE = new Map([
+       ["tick", "Runs all the time"],
+       ["playerCommand", "Chat commands like /help"],
+       ["onPlayerJoin", "When a player joins"],
+       ["onPlayerLeave", "When a player leaves"],
+       ["onPlayerChat", "Chat messages"],
+       ["onPlayerJump", "When a player jumps"],
+       ["onPlayerClick", "When a player clicks"],
+       ["onPlayerAttack", "When a player attacks"],
+       ["onPlayerKilledOtherPlayer", "When someone gets a kill"],
+       ["onPlayerDamagingOtherPlayer", "When players hit each other"],
+       ["onPlayerKilledMob", "When a player kills a mob"],
+       ["onPlayerDamagingMob", "When a player hits a mob"],
+ ... (34 more added lines; see GitHub link above)
```

#### 386. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8570-L8749` → after: `L5701-L5723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5701-L5723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5701-L5723) · [Before (L8570-L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8570-L8749)

```diff
-       if ((null === (DD = ME.pendingInsert) || void 0 === DD ? void 0 : DD.targetKey) !== ZD.key) return;
-       const ED = setInterval((() => {
-         Rm.current() && clearInterval(ED)
-       }), 250);
-       return () => {
-         clearInterval(ED)
-       }
-     }), [ME, ZD.key, CE, oD]);
-     const im = DD => {
-         Cc((() => {
-           (0, sD.d)()
-         }), Math.max(0, bc.current + 600 - Date.now())), Hc({
-           role: "assistant",
-           text: DD ? "Saving your game with //export, without this change. Apply it and ask me to save again to keep it too." : "Saving your game with //export. The chat says when it's saved.",
-           changes: [],
-           status: "offered",
- ... (164 more removed lines; see GitHub link above)
+       return null !== (pU = eE.get(UU)) && void 0 !== pU ? pU : "CONFIG" === UU ? "Settings" : void 0
+     }
+     eE.keys();
+     const tE = /^(?:export\s+)?(?:async\s+)?function\b|^(?:(?:const|let|var)\s+)?\w+\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|\w+\s*=>)/;
+ 
+     function JE(UU) {
+       const pU = UU.trim();
+       return "" === pU || /^(?:\/\/|\/\*|\*)/.test(pU)
+     }
+ 
+     function yE(UU) {
+       const pU = UU.map((UU => UU.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "").replace(/\/\/.*$/, ""))).join("\n");
+       return ["{}", "()", "[]"].every((UU => {
+         let [aU, EU] = UU;
+         return pU.split(aU).length === pU.split(EU).length
+       }))
+ ... (7 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8751` → after: `L5725-L5729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5725-L5729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5725-L5729) · [Before (L8751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8751)

```diff
-           LE(await om.remove(dD, ED))
+           const XU = UU.slice(aU, EU).find((UU => tE.test(UU)));
+           pU.push({
+             name: void 0 === XU ? null : null !== (cU = mE(XU)) && void 0 !== cU ? cU : null,
+             lines: UU.slice(aU, EU)
+           }), aU = EU
```

#### 388. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8753-L8821` → after: `L5731-L5755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5731-L5755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5731-L5755) · [Before (L8753-L8821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8753-L8821)

```diff
-       } catch (cD) {
-         console.error("World Code AI: couldn't forget a note", cD), Jc(DD.id, {
-           forgetStatus: void 0
-         })
-       }
-     }, Qk = (0, cD.useCallback)((DD => DD.flatMap((DD => (0, Qm.q)(zm(), DD, WE)))), [WE]), rk = (0, cD.useRef)({}), qk = (0, cD.useRef)({}), Bk = (0, cD.useRef)(Promise.resolve()), Jk = (0, cD.useRef)([]), Rk = (0, cD.useRef)(new Map), Xk = (0, cD.useRef)(new Map), Lk = (0, cD.u … [truncated]
-       Aa.current = !1, Jk.current = [], Rk.current = new Map, Xk.current = new Map, Lk.current = null, rk.current = {}, qk.current = {}, Ga(null)
-     }, ik = async () => {
-       if (!Na) return;
-       const DD = Wc.current,
-         ED = function(DD, ED, aD) {
-           return Object.entries(ED).flatMap((ED => {
-             var cD;
-             let [mD, kD] = ED;
-             const TD = aD[mD];
-             if (void 0 === TD) return [];
- ... (53 more removed lines; see GitHub link above)
+       };
+       for (let cU = 1; cU < UU.length; cU++)
+         if (tE.test(UU[cU])) {
+           let pU = cU;
+           for (; pU > aU && JE(UU[pU - 1]);) pU--;
+           EU(pU)
+         } return EU(UU.length), pU
+     }
+ 
+     function oE(UU) {
+       const pU = kE(UU.removed),
+         aU = kE(UU.added);
+       if (pU.length + aU.length <= 1) return [UU];
+       const EU = [];
+       let cU = 0,
+         XU = 0;
+ ... (9 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8823-L8825` → after: `L5757-L5767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5757-L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5757-L5767) · [Before (L8823-L8825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8823-L8825)

```diff
-       return "unchecked" === aD.safety ? jk : "ok" !== aD.safety ? function(DD, ED) {
-         return zc(ED) ? DD("aiHelperRefusal:noteRefused") : DD("aiHelperRefusal:noteFlagged", {
-           categories: fc(DD, ED)
+       else {
+         if (!(XU < aU.length) || dU(aU[XU].name, pU, cU)) {
+           EU.push({
+             removed: pU.slice(cU).flatMap((UU => UU.lines)),
+             added: aU.slice(XU).flatMap((UU => UU.lines))
+           });
+           break
+         }
+         EU.push({
+           removed: [],
+           added: aU[XU++].lines
```

#### 390. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8827-L8841` → after: `L5769-L5810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5769-L5810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5769-L5810) · [Before (L8827-L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8827-L8841)

```diff
-       }(bE, aD.categories) : (LE(await om.add(dD, ED)), null)
-     }, hk = (DD, ED) => {
-       Jc(DD, {
-         noteStatus: ED
-       })
-     }, Yk = async (DD, ED) => {
-       if (ED && void 0 !== DD.note)
-         if (DD.changes.length > 0 && "offered" === DD.status) hk(DD.id, "pending");
-         else {
-           hk(DD.id, "checking");
-           try {
-             const ED = await lk(DD.note);
-             hk(DD.id, null === ED ? "saved" : ED === jk ? "unchecked" : "refused")
-           } catch (aD) {
-             console.error("World Code AI: couldn't keep a note", aD), hk(DD.id, "asked")
+       }
+       const HU = [];
+       for (const sU of EU) {
+         const UU = HU[HU.length - 1],
+           pU = [...sU.removed, ...sU.added].every(JE);
+         UU && (pU || [...UU.removed, ...UU.added].every(JE)) ? HU[HU.length - 1] = {
+           removed: [...UU.removed, ...sU.removed],
+           added: [...UU.added, ...sU.added]
+         } : HU.push(sU)
+       }
+       return HU.every((UU => yE(UU.removed) && yE(UU.added))) ? HU : [UU]
+     }
+ 
+     function gE(UU, pU) {
+       const aU = [];
+       for (const XU of (0, wp.d)(UU, pU)) {
+ ... (26 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8844-L8852` → after: `L5818-L5828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5818-L5828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5818-L5828) · [Before (L8844-L8852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8844-L8852)

```diff
-       else hk(DD.id, "declined")
-     }, Uk = DD => {
-       var ED;
-       const aD = null === (ED = AE.find((ED => ED.id === DD))) || void 0 === ED ? void 0 : ED.target.key;
-       return AE.findLast((ED => "user" === ED.role && ED.id < DD && ED.target.key === aD))
-     }, pk = DD => {
-       var ED;
-       return null === (ED = Uk(DD)) || void 0 === ED ? void 0 : ED.asked
-     }, gk = DD => {
+         for (const aU of pU) EU.push({
+           kind: "hunk",
+           index: cU++,
+           removed: aU.removed,
+           added: aU.added
+         })
+       }
+       return EU
+     }
+ 
+     function mE(UU) {
```

#### 392. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8855-L8871` → after: `L5836-L5857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5836-L5857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5836-L5857) · [Before (L8855-L8871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8855-L8871)

```diff
-       return null !== (ED = null !== (aD = null === cD || void 0 === cD ? void 0 : cD.about) && void 0 !== aD ? aD : null === cD || void 0 === cD ? void 0 : cD.text) && void 0 !== ED ? ED : "a change"
-     }, Zk = AE.filter(Qc), Ok = null === (jD = Zk[Zk.length - 1]) || void 0 === jD ? void 0 : jD.id, dk = null !== (WD = null === (MD = Zk.findLast((DD => "user" === DD.role))) || void 0 === MD ? void 0 : MD.id) && void 0 !== WD ? WD : 0, DT = Zk.length < AE.length, ET = Zk[Zk.le … [truncated]
-       var aD;
-       Zc(null !== (aD = DD.retry) && void 0 !== aD ? aD : "", DD.retryShown, {
-         ...DD.retryOptions,
-         retryOf: DD.id,
-         ...ED
-       })
-     }, mT = (0, cD.useRef)(!1), kT = () => {
-       mT.current = !0, ma("settings")
-     }, TT = () => {
-       qE(!1), OE(!1), Ea(!1), na.current = null, Ia(null), ma("addKey")
-     }, {
-       activeKey: vT,
-       cutShortActions: nT,
-       noticeActions: sT
- ... (1 more removed lines; see GitHub link above)
+       if (!pU || /^\s/.test(UU)) return;
+       return /^(?:export\s+)?(?:async\s+)?function\b/.test(UU) || /=\s*(?:async\s+)?(?:function\b|\(|\w+\s*=>)/.test(UU) || "CONFIG" === pU ? QE(pU) : void 0
+     }
+ 
+     function OE(UU) {
+       const pU = new Map;
+       for (const aU of UU) {
+         const UU = wE(aU),
+           EU = mE(aU);
+         UU && EU && pU.set(EU, UU)
+       }
+       return pU
+     }
+ 
+     function Uc(UU) {
+       return [...new Set(UU.flatMap((UU => {
+ ... (6 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8873-L8881` → after: `L5859-L5963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5859-L5963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5859-L5963) · [Before (L8873-L8881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8873-L8881)

```diff
-       let {
-         entries: aD,
-         busy: cD,
-         send: mD,
-         onCheckKey: kD
-       } = DD;
-       const {
-         active: TD
-       } = (0, pE.o)(), vD = null === (ED = aD.findLast((DD => "assistant" === DD.role && !DD.isNotice))) || void 0 === ED ? void 0 : ED.id;
+       return UU.length <= 1 ? null !== (pU = UU[0]) && void 0 !== pU ? pU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
+     }
+ 
+     function ac(UU) {
+       return UU.replace(/_/g, " ").replace(/([a-z\d])([A-Z])/g, "$1 $2").trim().toLowerCase()
+     }
+ 
+     function Ec(UU) {
+       return UU.charAt(0).toUpperCase() + UU.slice(1)
+     }
+     const cc = new Set("api const let var function return if else for of in new true false null undefined this typeof while break continue playerId attacker killed damaged command ms Math Date JSON String Number Object Array console length push".split(" "));
+ 
+     function Xc(UU) {
+       return [...new Set(UU.flatMap((UU => {
+         const pU = UU.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "");
+         return (0, Wp.e)(pU, /[A-Za-z_$][\w$]{2,}(?!\s*:(?!:))/g, Wp.n).map((UU => UU[0])).filter((UU => !cc.has(UU)))
+ ... (89 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8883-L8889` → after: `L5965-L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5965-L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5965-L5991) · [Before (L8883-L8889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8883-L8889)

```diff
-         activeKey: TD,
-         cutShortActions: (DD, ED) => ({
-           canFinish: !cD && DD === vD && (null === TD || void 0 === TD ? void 0 : TD.id) === ED.keyId && TD.model.id === ED.modelId,
-           onFinish: () => {
-             mD(ED.request, {
-               retryOf: DD,
-               continueFrom: ED.written
+         named: 0 === UU.added.length ? `Takes out lines from line ${aU}` : `Changes line ${aU}`,
+         codeNames: [],
+         takesOut: [],
+         isPlain: !1,
+         about: DU([], !1)
+       }
+     }
+ 
+     function Hc(UU, pU) {
+       var aU;
+       const EU = (null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => {
+           return {
+             why: UU.why,
+             lines: (pU = UU.code, new Set(pU.split("\n").map((UU => UU.trim())).filter((UU => UU.length > 1))))
+           };
+           var pU
+ ... (11 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8892-L8912` → after: `L5994-L6041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5994-L6041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5994-L6041) · [Before (L8892-L8912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8892-L8912)

```diff
-         }),
-         noticeActions: (DD, ED, aD) => ({
-           notice: aD.notice,
-           onRetry: () => {
-             mD(ED, {
-               retryOf: DD
-             })
-           },
-           onUseFree: () => {
-             mD(ED, {
-               useFree: !0,
-               retryOf: DD
-             })
-           },
-           onCheckKey: kD
-         })
- ... (5 more removed lines; see GitHub link above)
+           const dU = dc(UU, cU.slice(0, pU), XU),
+             HU = XU;
+           return XU += UU.added.length, [{
+             index: UU.index,
+             removed: UU.removed,
+             added: UU.added,
+             line: HU,
+             ...dU,
+             ...aU ? {
+               why: aU.why
+             } : {}
+           }]
+         })),
+         HU = jE(dU.map((UU => ({
+           ...UU.about,
+           ...UU.why ? {
+ ... (32 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8914-L8916` → after: `L6043-L6044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6043-L6044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6043-L6044) · [Before (L8914-L8916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8914-L8916)

```diff
-           useFree: aD,
-           retryOf: cD,
-           continueFrom: mD
+           line: pU,
+           ...aU
```

#### 397. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8918-L8924` → after: `L6046-L6070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6046-L6070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6046-L6070) · [Before (L8918-L8924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8918-L8924)

```diff
-         const kD = AE.find((DD => DD.id === cD));
-         return Zc(DD, null === kD || void 0 === kD ? void 0 : kD.retryShown, {
-           ...null === kD || void 0 === kD ? void 0 : kD.retryOptions,
-           useFree: aD,
-           retryOf: cD,
-           continueFrom: mD
-         })
+         return sU.filter((UU => hU(UU) === hU(aU))).length > 1 ? {
+           ...aU,
+           label: `${aU.label} (line ${pU})`
+         } : aU
+       }))
+     }
+ 
+     function sc(UU, pU) {
+       const aU = gE(UU.before, UU.after),
+         EU = aU.flatMap((UU => "same" === UU.kind ? [UU.text] : pU.has(UU.index) ? UU.added : UU.removed));
+       if (0 === EU.length) return "";
+       const cU = (aU.every((UU => "same" === UU.kind || pU.has(UU.index))) ? UU.after : UU.before).endsWith("\n") ? "\n" : "";
+       return `${EU.join("\n")}${cU}`
+     }
+     const hc = {
+         added: "adds",
+ ... (9 more added lines; see GitHub link above)
```

#### 398. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8926-L8963` → after: `L6072-L6109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6072-L6109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6072-L6109) · [Before (L8926-L8963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8926-L8963)

```diff
-       onCheckKey: kT
-     }), IT = (0, EE.q)(ic) ? ic.status : null, uT = (0, mE.r)(), yT = function(DD, ED) {
-       return DD ? {
-         status: DD,
-         store: EE.Q,
-         resetsAt: DD.isSuper ? DD.resetsAt : null
-       } : "ok" === (null === ED || void 0 === ED ? void 0 : ED.availability) || "noUsageLeft" === (null === ED || void 0 === ED ? void 0 : ED.availability) ? {
-         status: ED,
-         store: mE.k,
-         resetsAt: ED.resetsAt
-       } : null
-     }(IT, vT ? null : uT), ST = null !== (PD = null === yT || void 0 === yT ? void 0 : yT.resetsAt) && void 0 !== PD ? PD : null, CT = null !== (GD = null === yT || void 0 === yT ? void 0 : yT.store) && void 0 !== GD ? GD : null, FT = (0, cD.useRef)({
-       store: null,
-       resetsAt: 0,
-       count: 0,
-       nextAt: 0
- ... (22 more removed lines; see GitHub link above)
+       Dc = Object.keys(hc).join("|"),
+       vc = new Set(["is", "its", "this", "was", "as", "us", "always", "less", "plus", "across", "yours", "theirs"]),
+       Ac = /(?:^|[,;:(]|\b(?:and|so|but|or|then|right|because|until|since|just|even))\s*$/i;
+     const nc = /```[\s\S]*?(?:```|$)|`[^`\n]*`|"[^"\n]*"|\u201c[^\u201d\n]*\u201d|['\u2018][^'\u2019\n]*['\u2019](?![\w])/g;
+ 
+     function Mc(UU) {
+       return !/^['\u2018]/.test(UU[0]) || !(0, Wp.c)(UU, "\\w\u2019'")
+     }
+ 
+     function Kc(UU) {
+       return (0, Wp.e)(UU, nc, Mc).map((UU => [UU.index, UU.index + UU[0].length]))
+     }
+     const Vc = /\b(?:last time|before|earlier|previous(?:ly)?|already|in my last|a mistake|an error|wrong)\b/i;
+ 
+     function bc(UU) {
+       const pU = Kc(UU),
+ ... (22 more added lines; see GitHub link above)
```

#### 399. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8966-L9000` → after: `L6112-L6122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6112-L6122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6112-L6122) · [Before (L8966-L9000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L8966-L9000)

```diff
-       const DD = setTimeout((() => {
-         ac(Date.now())
-       }), Math.max(0, (ST - Ec - 1) % 6e4 + 1 - (Date.now() - Ec)));
-       return () => {
-         clearTimeout(DD)
-       }
-     }), [ST, CT, Ec]);
-     const jT = vT ? `${vT.id}/${vT.model.id}` : null;
-     (0, cD.useEffect)((() => {
-       Ta(!1)
-     }), [jT]);
-     const VT = Object.values(oD).some((DD => "" !== DD.trim())),
-       eT = rE || fE || Da || null !== aa,
-       bT = "aiAnswer" === fk || ("aiNotes" === fk || "aiGameSettings" === fk || "aiGear" === fk) && eT ? fk : "aiPanel",
-       WT = (0, cD.useRef)(null),
-       wT = (0, cD.useRef)(null),
- ... (19 more removed lines; see GitHub link above)
+       for (const XU of UU.matchAll(/\bnow ([a-z]{2,}s)\b/g)) {
+         const pU = Math.max(UU.lastIndexOf(".", XU.index), UU.lastIndexOf("\n", XU.index)) + 1,
+           dU = /[.!?](?=\s|$)|\n/.exec(UU.slice(XU.index)),
+           HU = UU.slice(pU, dU ? XU.index + dU.index : UU.length),
+           sU = EU.some((UU => XU.index < UU.at + UU.length && UU.at < XU.index + XU[0].length)),
+           hU = Ac.test(UU.slice(pU, XU.index));
+         vc.has(XU[1]) || hU || aU(XU.index) || Vc.test(HU) || sU || EU.push({
+           at: XU.index,
+           length: XU[0].length,
+           words: `will ${cU=XU[1],"has"===cU?"have":cU.endsWith("ies")?`${cU.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(cU)?cU.slice(0,-2):cU.slice(0,-1)}`
+         })
```

#### 400. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9041-L9072` → after: `L6125-L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6125-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6125-L6168) · [Before (L9041-L9072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9041-L9072)

```diff
-       ra([]), null === (DD = cc.current) || void 0 === DD || DD.abort(), Fc()
-     }, tT = (0, TD.jsxs)("div", {
-       className: kD()("WorldCodeAiPanel", aa && "WorldCodeAiPanel-aiView"),
-       children: [(0, TD.jsxs)("div", {
-         className: "WorldCodeAiHeader",
-         "data-panel-drag": !0,
-         children: [(0, TD.jsx)("span", {
-           className: "WorldCodeAiTitle",
-           children: "AI Helper"
-         }), (0, TD.jsx)("span", {
-           ref: AT,
-           className: "WorldCodeAiDisclosure",
-           title: "AI can be wrong. Check its changes.",
-           children: "AI can be wrong."
-         }), eT && (0, TD.jsx)("button", {
-           ref: WT,
- ... (16 more removed lines; see GitHub link above)
+       return EU.sort(((UU, pU) => pU.at - UU.at)).reduce(((UU, pU) => UU.slice(0, pU.at) + pU.words + UU.slice(pU.at + pU.length)), UU)
+     }
+ 
+     function Cc(UU) {
+       return UU.replace(/^(?:xml|html|text|plaintext)[ \t]*\n+(?=```|<tool_call\b)/gm, "")
+     }
+     var rc = aU(56043);
+ 
+     function Tc(UU) {
+       let {
+         path: pU,
+         field: aU,
+         onWrite: cU,
+         isChanged: XU
+       } = UU;
+       const [HU, sU] = (0, EU.useState)(null), [hU, DU] = (0, EU.useState)(null), vU = FE(aU), [AU, MU] = (0, EU.useState)(!1), KU = (0, EU.useRef)(null), VU = async UU => {
+ ... (28 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9074-L9083` → after: `L6170-L6187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6170-L6187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6170-L6187) · [Before (L9074-L9083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9074-L9083)

```diff
-         }), eT && tE && (0, TD.jsx)("button", {
-           className: "WorldCodeAiStop WorldCodeAiHeaderStop",
-           onClick: GT,
-           children: "Stop answer"
-         }), !eT && !WE && (0, TD.jsx)(Ca, {
-           step: "aiNotes",
-           placement: "bottom",
-           children: (0, TD.jsx)("button", {
-             className: kD()("WorldCodeAiLinkButton", fE && "WorldCodeAiLinkButton-active"),
-             "aria-pressed": fE,
+         }), "boolean" === aU.kind ? (0, dU.jsxs)("label", {
+           className: "WorldCodeAiSwitch",
+           children: [(0, dU.jsx)(nU.b, {
+             id: CU,
+             checked: !0 === aU.value,
+             disabled: !cU,
+             onChange: UU => {
+               VU(UU.target.checked)
+             }
+           }), (0, dU.jsx)("span", {
+             children: aU.value ? "On" : "Off"
+           })]
+         }) : (0, dU.jsxs)("div", {
+           className: "WorldCodeAiSettingControl",
+           children: ["number" === aU.kind && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
+ ... (2 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9085` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6189) · [Before (L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9085)

```diff
-               qE(!1), Ea(!1), OE(!fE)
+               VU(aU.value - RE(aU.value))
```

#### 403. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9087-L9096` → after: `L6191-L6201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6191-L6201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6191-L6201) · [Before (L9087-L9096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9087-L9096)

```diff
-             children: "AI notes"
-           })
-         }), !eT && zk && (0, TD.jsx)(Ca, {
-           step: "aiGameSettings",
-           placement: "bottom",
-           children: (0, TD.jsx)("button", {
-             className: kD()("WorldCodeAiLinkButton", Da && "WorldCodeAiLinkButton-active"),
-             "aria-pressed": Da,
-             onClick: () => {
-               xk(), qE(!1), OE(!1), Ea(!Da)
+             children: "\u2212"
+           }), (0, dU.jsx)("input", {
+             id: CU,
+             className: "WorldCodeAiInput WorldCodeAiSettingInput",
+             type: "number" === aU.kind ? "number" : "text",
+             inputMode: "number" === aU.kind ? "decimal" : void 0,
+             maxLength: "string" === aU.kind ? 200 : void 0,
+             value: null !== HU && void 0 !== HU ? HU : String(aU.value),
+             disabled: !cU,
+             onChange: UU => {
+               sU(UU.target.value)
```

#### 404. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9098-L9121` → after: `L6203-L6210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6203-L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6203-L6210) · [Before (L9098-L9121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9098-L9121)

```diff
-             children: "Game settings"
-           })
-         }), !eT && HE.length > 0 && (0, TD.jsx)("button", {
-           className: kD()("WorldCodeAiLinkButton", rE && "WorldCodeAiLinkButton-active"),
-           "aria-pressed": rE,
-           onClick: () => {
-             ac(Date.now()), OE(!1), Ea(!1), qE(!rE)
-           },
-           children: "History"
-         }), !eT && AE.length > 0 && (0, TD.jsx)("button", {
-           className: "WorldCodeAiLinkButton",
-           disabled: !!tE,
-           onClick: () => {
-             Kk(), ra([]), GE([]), ME.turns = new UD
-           },
-           children: "New chat"
- ... (8 more removed lines; see GitHub link above)
+             onBlur: bU,
+             onKeyDown: UU => {
+               UU.stopPropagation(), (0, La.f)(UU.nativeEvent) || ("Enter" === UU.key ? bU() : "Escape" === UU.key && sU(null))
+             }
+           }), "number" === aU.kind && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
+             "aria-label": `More ${vU}`,
+             disabled: !cU,
```

#### 405. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9123` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6212) · [Before (L9123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9123)

```diff
-               mT.current = !1, ma("settings")
+               VU(aU.value + RE(aU.value))
```

#### 406. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9125-L9132` → after: `L6214-L6221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6214-L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6214-L6221) · [Before (L9125-L9132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9125-L9132)

```diff
-             children: [(0, TD.jsx)(FD.e, {
-               name: "gear"
-             }), NT && (0, TD.jsx)("span", {
-               ref: PT,
-               className: "WorldCodeAiGearLabel",
-               children: "Settings"
-             })]
-           })
+             children: "+"
+           })]
+         }), hU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiAboutError",
+           children: hU
+         }), XU && !hU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiSettingDone",
+           children: "\u2713 Changed in your code"
```

#### 407. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9134-L9738` → after: `L6223-L6252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6223-L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6223-L6252) · [Before (L9134-L9738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9134-L9738)

```diff
-       }), (0, TD.jsxs)("div", {
-         className: "WorldCodeAiMessages",
-         ref: jc,
-         role: eT ? void 0 : "log",
-         "aria-live": eT ? void 0 : "polite",
-         children: [rE && (0, TD.jsx)(Ba, {
-           snapshots: HE,
-           files: oD,
-           now: Ec,
-           onRestore: xD && !tE ? DD => {
-             (async DD => {
-               const ED = Wc.current,
-                 aD = Qa(DD, ED);
-               if (0 === aD.length) return;
-               if (!await fD(aD)) return;
-               Sm("Before going back", ED), qE(!1), null !== nc && Kk();
- ... (589 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function fc(UU) {
+       let {
+         files: pU,
+         onWrite: aU,
+         onTryIt: EU,
+         onUndo: cU,
+         before: XU
+       } = UU;
+       const HU = Object.entries(pU).flatMap((UU => {
+         let [pU, aU] = UU;
+         const EU = WE(aU);
+         return EU.length > 0 ? [{
+           path: pU,
+ ... (14 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9740-L9742` → after: `L6254-L6257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6254-L6257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6254-L6257) · [Before (L9740-L9742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9740-L9742)

```diff
-             children: WE ? "What should happen when someone clicks this block? Ask in your own words." : "What do you want your world to do? Ask in your own words."
-           }), (0, TD.jsxs)("div", {
-             className: "WorldCodeAiChips",
+             className: "WorldCodeAiAboutNote",
+             children: "Changes go into your code straight away. Try them in your world."
+           }), (EU || cU) && (0, dU.jsxs)("div", {
+             className: "WorldCodeAiSettingActions",
```

#### 409. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9744-L9796` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6259) · [Before (L9744-L9796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9744-L9796)

```diff
-               ...oE.e,
-               className: "WorldCodeAiChip",
-               onClick: () => {
-                 Zc("Explain what my code does")
-               },
-               children: "Explain my code"
-             }), VT && !WE && !zk && xD && (0, TD.jsx)("button", {
-               ...oE.e,
-               className: "WorldCodeAiChip",
-               onClick: () => {
-                 Zc("Put the numbers and messages in my code that I might want to change (times, amounts, messages) in CONFIG settings at the top, and use them from there. Change nothing else.", "Make settings I can change")
-               },
-               children: "Make settings I can change"
-             }), (xD ? WE ? lm : fm : []).map((DD => (0, cD.createElement)("button", {
-               ...oE.e,
-               key: DD,
- ... (37 more removed lines; see GitHub link above)
+               className: "WorldCodeAiPrimaryButton",
```

#### 410. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9798-L9819` → after: `L6261-L6263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6261-L6263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6261-L6263) · [Before (L9798-L9819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9798-L9819)

```diff
-               children: "Stop"
-             })]
-           })
-         }), !eT && !tE && Sc && (0, TD.jsx)("div", {
-           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
-           children: (0, TD.jsxs)("div", {
-             className: "WorldCodeAiBusy",
-             role: "status",
-             children: [(0, TD.jsx)("span", {
-               className: "WorldCodeAiSpinner"
-             }), (0, TD.jsx)("span", {
-               className: "WorldCodeAiBusyText",
-               children: (0, TD.jsx)(vD, {
-                 title: "Testing\u2026",
-                 isCalm: !0,
-                 children: (0, TD.jsx)("span", {
- ... (6 more removed lines; see GitHub link above)
+               children: "Try it in my world"
+             }), cU && (0, dU.jsx)("button", {
+               className: "WorldCodeAiLinkButton",
```

#### 411. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9821` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6265) · [Before (L9821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9821)

```diff
-               children: "Stop"
+               children: "Undo these changes"
```

#### 412. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9823-L9837` → after: `L6267-L6286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6267-L6286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6267-L6286) · [Before (L9823-L9837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9823-L9837)

```diff
-           })
-         }), !eT && Im.map(((DD, ED) => {
-           var aD, cD;
-           return (0, TD.jsxs)("div", {
-             className: "WorldCodeAiEntry WorldCodeAiEntry-user WorldCodeAiQueued",
-             children: [(0, TD.jsx)("p", {
-               children: null !== (aD = DD.shown) && void 0 !== aD ? aD : DD.text
-             }), (0, TD.jsxs)("span", {
-               className: "WorldCodeAiQueuedNote",
-               children: [DD.id === nm ? "Pick Bot.xd to send it" : null !== (cD = Lm[ED]) && void 0 !== cD ? cD : "In line", (0, TD.jsx)("button", {
-                 className: "WorldCodeAiLinkButton",
-                 onClick: () => {
-                   ra((ED => ED.filter((ED => ED.id !== DD.id))))
-                 },
-                 children: "Delete"
+           }), HU.map((UU => {
+             let {
+               path: pU,
+               fields: EU
+             } = UU;
+             return (0, dU.jsxs)("div", {
+               children: [HU.length > 1 && (0, dU.jsx)("p", {
+                 className: "WorldCodeAiAboutHeading",
+                 children: pU
+               }), (0, dU.jsx)("ul", {
+                 className: "WorldCodeAiSettingList",
+                 children: EU.map((UU => {
+                   const EU = void 0 === (null === XU || void 0 === XU ? void 0 : XU[pU]) ? void 0 : WE(XU[pU]).find((pU => pU.key === UU.key));
+                   return (0, dU.jsx)(Tc, {
+                     isChanged: !!XU && (null === EU || void 0 === EU ? void 0 : EU.value) !== UU.value,
+                     path: pU,
+ ... (4 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9839-L9910` → after: `L6288-L6289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6288-L6289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6288-L6289) · [Before (L9839-L9910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9839-L9910)

```diff
-             })]
-           }, DD.id)
-         }))]
-       }), tc && !tE && (0, TD.jsxs)("div", {
-         className: "WorldCodeAiErrorBanner",
-         children: [(0, TD.jsxs)("div", {
-           className: "WorldCodeAiErrorPlain",
-           children: [void 0 !== Kc.line && (0, TD.jsxs)(TD.Fragment, {
-             children: [(0, TD.jsxs)("button", {
-               className: "WorldCodeAiLinkButton",
-               title: "Show this line in your code",
-               onClick: () => {
-                 var DD, ED;
-                 gD(null !== (DD = Kc.path) && void 0 !== DD ? DD : LD, null !== (ED = Kc.line) && void 0 !== ED ? ED : 1), (0, CD.e)() && pD()
-               },
-               children: [Kc.path && Kc.path !== LD ? `${Kc.path} line` : "Line", " ", Kc.line]
- ... (56 more removed lines; see GitHub link above)
+             }, pU)
+           }))]
```

#### 414. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9912-L10061` → after: `L6291-L6323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6291-L6323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6291-L6323) · [Before (L9912-L10061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L9912-L10061)

```diff
-       }), (0, TD.jsx)(Ca, {
-         step: "aiAskBox",
-         children: (0, TD.jsx)("form", {
-           className: "WorldCodeAiInputRow",
-           onSubmit: DD => {
-             DD.preventDefault(), dc()
-           },
-           children: (0, TD.jsxs)(uD.c, {
-             level: 3,
-             surface: "panel",
-             className: "WorldCodeAiAsk",
-             children: [(0, TD.jsx)("textarea", {
-               ref: Vc,
-               className: "WorldCodeAiAskInput",
-               value: ta,
-               maxLength: 1e3,
- ... (134 more removed lines; see GitHub link above)
+       })
+     }
+     const Wc = "worldCodeAiAllowEdits";
+ 
+     function qc() {
+       try {
+         return "false" !== localStorage.getItem(Wc)
+       } catch {
+         return !0
+       }
+     }
+ 
+     function lc(UU) {
+       try {
+         localStorage.setItem(Wc, String(UU))
+       } catch {}
+ ... (17 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10064-L10093` → after: `L6326-L6337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6326-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6326-L6337) · [Before (L10064-L10093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10064-L10093)

```diff
-   function vD(DD) {
-     let {
-       hasKey: ED,
-       shown: aD,
-       isSelfContained: mD = !1,
-       lookupOf: kD
-     } = DD;
-     return !ED && (void 0 === aD || mD) && void 0 === kD && cD.featureFlags.isOwnTopLevelSite
-   }
- }, 55858: (DD, ED, aD) => {
-   aD.d(ED, {
-     d: () => wD,
-     h: () => CD,
-     k: () => AD,
-     m: () => MD
-   });
- ... (14 more removed lines; see GitHub link above)
+     function Ic(UU) {
+       return UU.includes("selfharm")
+     }
+ 
+     function Zc(UU, pU) {
+       return pU.map((pU => {
+         const aU = (0, TU.c)(Pc, pU);
+         return void 0 === aU ? pU.replaceAll("_", " ") : UU(aU)
+       })).join(", ")
+     }
+ 
+     function xc(UU, pU) {
```

#### 416. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10095` → after: `L6339-L6340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6339-L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6339-L6340) · [Before (L10095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10095)

```diff
-         purchasesAllowed: ED
+         safety: aU,
+         categories: EU
```

#### 417. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10097-L10281` → after: `L6342-L6346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6342-L6346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6342-L6346) · [Before (L10097-L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10097-L10281)

```diff
-       const mD = ED();
-       cD.Q.setCanBuySuperRank(mD), mD || (FD ??= Promise.resolve().then((() => aD(5435))).then((DD => {
-         let {
-           getPremiumCurrencyWallet: ED,
-           premiumCurrencyWalletStore: aD
-         } = DD;
-         const mD = () => {
-           const DD = aD.getState().data;
-           cD.Q.setHoldsSuperGems(null === DD ? null : DD.balance > 0)
-         };
-         aD.subscribe(mD), ED().then(mD)
-       }), (DD => {
-         FD = null, console.warn("AI Helper: couldn't find out whether the player holds SuperGems", DD)
-       })))
-     }), (DD => {
-       SD = null, console.warn("AI Helper: couldn't find out whether Super rank is sold here", DD)
- ... (169 more removed lines; see GitHub link above)
+       if (Ic(EU)) return UU("unsafeContext" === aU ? "aiHelperRefusal:codeRefused" : "aiHelperRefusal:questionRefused");
+       const cU = {
+         categories: Zc(UU, EU)
+       };
+       return UU("unsafeContext" === aU ? "aiHelperRefusal:codeFlagged" : "personalInfo" === aU ? "aiHelperRefusal:questionFlaggedPersonalInfo" : "aiHelperRefusal:questionFlagged", cU)
```

#### 418. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10285-L10287` → after: `L6349-L6354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6349-L6354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6349-L6354) · [Before (L10285-L10287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10285-L10287)

```diff
-   function nD(DD) {
-     return DD.replace(/\\(["\\nt])/g, ((DD, ED) => "n" === ED ? "\n" : "t" === ED ? "\t" : ED))
-   }
+     function zc(UU, pU) {
+       return {
+         text: xc(UU, pU),
+         showsHelpline: "unsafeContext" !== pU.safety && Ic(pU.categories)
+       }
+     }
```

#### 419. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10289-L10294` → after: `L6356-L6359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6356-L6359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6356-L6359) · [Before (L10289-L10294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10289-L10294)

```diff
-   function sD(DD) {
-     let ED = null !== DD && void 0 !== DD ? DD : {};
-     if ("string" === typeof ED) try {
-       ED = JSON.parse("" === ED ? "{}" : ED)
-     } catch {
-       return null
+     function Bc(UU, pU) {
+       return pU.length > 0 && !Ic(pU) ? UU("aiHelperRefusal:answerFlagged", {
+         categories: Zc(UU, pU)
+       }) : UU("aiHelperRefusal:answerFailedCheck")
```

#### 420. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10302-L10367` → after: `L6362-L6365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6362-L6365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6362-L6365) · [Before (L10302-L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10302-L10367)

```diff
-   function ID(DD, ED) {
-     let aD = 0,
-       cD = !1;
-     for (let mD = ED; mD < DD.length; mD++) {
-       const ED = DD[mD];
-       if (cD) "\\" === ED ? mD++ : '"' === ED && (cD = !1);
-       else if ('"' === ED) cD = !0;
-       else if ("{" === ED) aD++;
-       else if ("}" === ED && (aD--, 0 === aD)) return mD + 1
-     }
-     return null
-   }
- 
-   function uD(DD, ED) {
-     let aD = DD;
-     for (const {
- ... (50 more removed lines; see GitHub link above)
+     function uc(UU, pU) {
+       return Ic(pU) ? UU("aiHelperRefusal:noteRefused") : UU("aiHelperRefusal:noteFlagged", {
+         categories: Zc(UU, pU)
+       })
```

#### 421. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10369-L10382` → after: `L6367-L6371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6367-L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6367-L6371) · [Before (L10369-L10382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10369-L10382)

```diff
-     return ED
-   }
- 
-   function sD(DD) {
-     var ED, aD, cD, kD;
-     let TD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-     if ("object" !== typeof DD || null === DD) return [];
-     const vD = DD;
-     if (Array.isArray(vD.tool_calls)) return vD.tool_calls.flatMap((DD => sD(DD, !0)));
-     if (void 0 !== vD.tool_call) return sD(vD.tool_call, !0);
-     if (void 0 !== vD.function) return sD(vD.function, !0);
-     const nD = null !== (ED = null !== (aD = null !== (cD = null !== (kD = vD.arguments) && void 0 !== kD ? kD : vD.params) && void 0 !== cD ? cD : vD.param) && void 0 !== aD ? aD : vD.args) && void 0 !== ED ? ED : vD.input,
-       ID = (0, mD.n)(vD.tool);
-     if (null !== ID) {
+     var Yc = aU(3995),
+       Nc = aU(2376),
+       Lc = aU(11128);
+ 
+     function Gc() {
```

#### 422. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10384-L10547` → after: `L6373-L6379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6373-L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6373-L6379) · [Before (L10384-L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10384-L10547)

```diff
-         tool: DD,
-         ...ED
-       } = vD, aD = (0, mD.g)(null !== nD && void 0 !== nD ? nD : ED);
-       return null === aD ? [] : [{
-         name: ID,
-         args: aD
-       }]
-     }
-     if (!TD && void 0 === nD) return [];
-     const uD = (0, mD.n)(vD.name),
-       yD = (0, mD.g)(nD);
-     return null === uD || null === yD ? [] : [{
-       name: uD,
-       args: yD
-     }]
-   }
- ... (148 more removed lines; see GitHub link above)
+         t: UU
+       } = (0, ba.J)(), [pU, aU] = (0, Nc.d)(UU, "aiHelperRefusal:helpline", "site");
+       return (0, dU.jsxs)("p", {
+         children: [pU, (0, dU.jsx)(Lc.e, {
+           href: `https://${Yc.h}`,
+           children: Yc.h
+         }), aU]
```

#### 423. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10550-L10585` → after: `L6382-L6385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6382-L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6382-L6385) · [Before (L10550-L10585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10550-L10585)

```diff
-     const yD = uD.filter((DD => "" !== DD.boxes));
-     0 === yD.length && ID.push("It is all air.");
-     let SD = ID.join("\n").length;
-     for (const cD of yD) {
-       const DD = `y${TD(cD.from,cD.to)}: ${cD.boxes}`;
-       if (SD += DD.length + 1, SD > kD) {
-         ID.push(`Cut short: the layers from y${cD.from} up aren't shown, as there are too many blocks.`);
-         break
-       }
-       ID.push(DD)
-     }
-     return ID.join("\n")
-   }
- }, 55672: (DD, ED, aD) => {
-   aD.d(ED, {
-     e: () => yD,
- ... (20 more removed lines; see GitHub link above)
+ 
+     function Sc(UU) {
+       const pU = [];
+       return Qc(UU, 0, !1, pU), pU.map((UU => UU.trim())).filter((UU => "" !== UU))
```

#### 424. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10587-L10662` → after: `L6387-L6395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6387-L6395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6387-L6395) · [Before (L10587-L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10587-L10662)

```diff
-     if ("https:" !== aD.protocol && "http:" !== aD.protocol || aD.host !== vD && aD.host !== `www.${vD}`) return null;
-     const kD = aD.pathname.toLowerCase();
-     return sD(kD) || null !== (0, mD.B)(kD) ? kD : (0, mD.A)(kD)
-   }
- 
-   function sD(DD) {
-     return DD === mD.f || DD === mD.o
-   }
- 
-   function ID(DD) {
-     const ED = nD(DD);
-     return null === ED ? DD : `${cD.d}${ED}`
-   }
- 
-   function uD(DD) {
-     const ED = (0, mD.B)(DD);
- ... (60 more removed lines; see GitHub link above)
+     const ic = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
+ 
+     function jc(UU, pU) {
+       let aU = pU - 1;
+       for (; aU >= 0 && /\s/.test(UU[aU]);) aU--;
+       if (aU < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(UU[aU])) return !0;
+       let EU = aU;
+       for (; EU > 0 && /[\w$]/.test(UU[EU - 1]);) EU--;
+       return ic.has(UU.slice(EU, aU + 1))
```

#### 425. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10664-L10675` → after: `L6397-L6410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6397-L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6397-L6410) · [Before (L10664-L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10664-L10675)

```diff
-     const TD = sD(DD),
-       ID = new Set(sD(aD)),
-       uD = [];
-     let yD = DD;
-     for (const sD of TD) {
-       var SD;
-       if (cD.has(sD) || ID.has(sD) || !/^(on|player)[A-Z]/.test(sD)) continue;
-       const DD = null !== (SD = mD.get(nD(sD))) && void 0 !== SD ? SD : [];
-       1 !== DD.length || TD.includes(DD[0]) || (yD = (0, vD.v)(yD, new RegExp(`${sD}(?![\\w$])`, "g"), vD.l, (() => DD[0])), uD.push({
-         from: sD,
-         to: DD[0]
-       }))
+ 
+     function ec(UU, pU) {
+       let aU = !1;
+       for (let EU = pU + 1; EU < UU.length; EU++) {
+         const pU = UU[EU];
+         if ("\\" === pU) EU++;
+         else {
+           if ("\n" === pU) break;
+           if (aU) aU = "]" !== pU;
+           else if ("[" === pU) aU = !0;
+           else if ("/" === pU) return EU + 1
+         }
+       }
+       return pU + 1
```

#### 426. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10677-L10834` → after: `L6412-L6438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6412-L6438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6412-L6438) · [Before (L10677-L10834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10677-L10834)

```diff
-     return {
-       code: yD,
-       renames: uD
-     }
-   }
-   const uD = String.raw`(?:clear(?:s|ing)?|(?:remov|delet|eras|wip)(?:e|es|ing)|empt(?:y|ies|ying))`,
-     yD = String.raw`(?:world\s+code(?:\s+file)?|code(?:\s+file)?|file|script|everything)`,
-     SD = String.raw`all\s+(?:of\s+)?`,
-     CD = String.raw`(?:(?:the|your|this)\s+)?`,
-     FD = String.raw`(?:${SD})?${CD}(?:(?:whole|entire|current|existing|old)\s+)?${yD}`,
-     jD = String.raw`${SD}${CD}(?:pasted|custom)\s+${yD}`,
-     VD = String.raw`^\s*${uD}(?:\s+out)?\s+`,
-     eD = String.raw`(?:\s+so\s+you\s+can\s+start\s+(?:fresh|over|again))?\s*\.?\s*$`,
-     bD = new RegExp(`${VD}(?:${FD}|${jD})${eD}`, "i"),
-     WD = String.raw`(?:${SD}(?:(?:the|your)\s+)?(?:(?:current|existing)\s+)?(?:world\s+)?code|(?:(?:the|your)\s+)?(?:whole|entire)\s+(?:world\s+)?code|everything)`,
-     wD = new RegExp(String.raw`${VD}${WD}\s+(?:from|in)\s+(?:(?:the|this)\s+file|${"`"}?(?<file>[^${"`"}\s]+?)${"`"}?)${eD}`,"i");const MD=/\b(?:clear(?:s|ed|ing)?|(?:delet|remov|eras|wip)(?:e|es|ed|ing))\s+(?:out\s+)?(?:all\s+(?:of\s+)?(?:the\s+|your\s+)?(?:current\s+|existing\s … [truncated]
- ... (142 more removed lines; see GitHub link above)
+ 
+     function Qc(UU, pU, aU, EU) {
+       let cU = pU,
+         XU = 0;
+       for (; cU < UU.length;) {
+         const pU = UU[cU],
+           dU = UU[cU + 1];
+         if ("/" === pU && "/" === dU) {
+           const pU = UU.indexOf("\n", cU);
+           EU.push(UU.slice(cU + 2, -1 === pU ? UU.length : pU)), cU = -1 === pU ? UU.length : pU
+         } else if ("/" === pU && "*" === dU) {
+           const pU = UU.indexOf("*/", cU + 2);
+           EU.push(UU.slice(cU + 2, -1 === pU ? UU.length : pU)), cU = -1 === pU ? UU.length : pU + 2
+         } else if ("/" === pU && jc(UU, cU)) cU = ec(UU, cU);
+         else if ('"' === pU || "'" === pU || "`" === pU) {
+           const aU = EU.length;
+ ... (11 more added lines; see GitHub link above)
```

#### 427. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10836-L10856` → after: `L6440-L6453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6440-L6453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6440-L6453) · [Before (L10836-L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10836-L10856)

```diff
-         AE().forEachChild(aD, nD)
-       };
-     return nD(cD), (0, PE.d)(DD, vD)
-   }
- 
-   function ma(DD, ED, aD) {
-     const cD = DD => ("string" === typeof DD ? DD.split("\n") : DD).map((DD => DD.trim())),
-       mD = (DD, ED) => ED > 0 ? `${DD[ED-1]}\n${DD[ED]}` : DD[ED],
-       kD = cD(ED),
-       TD = new Map,
-       vD = new Set;
-     cD(aD).forEach(((DD, ED) => {
-       DD === kD[ED] ? vD.add(DD) : (TD.set(kD[ED], DD), TD.set(mD(kD, ED), DD))
-     }));
-     const nD = cD(DD);
-     return DD.split("\n").map(((DD, ED) => {
- ... (5 more removed lines; see GitHub link above)
+       }
+       return cU
+     }
+ 
+     function tc(UU, pU) {
+       const aU = new Map;
+       for (const cU of Sc(UU)) {
+         var EU;
+         aU.set(cU, (null !== (EU = aU.get(cU)) && void 0 !== EU ? EU : 0) + 1)
+       }
+       return Sc(pU).filter((UU => {
+         var pU;
+         const EU = null !== (pU = aU.get(UU)) && void 0 !== pU ? pU : 0;
+         return aU.set(UU, EU - 1), EU <= 0
```

#### 428. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10858-L10895` → after: `L6455-L6482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6455-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6455-L6482) · [Before (L10858-L10895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10858-L10895)

```diff
-     })).join("\n")
-   }
- 
-   function ka(DD) {
-     const ED = Ta(DD);
-     let aD = 0;
-     for (const cD of [...ED, {
-         from: DD.length,
-         to: DD.length,
-         isOpen: !1
-       }]) {
-       if (cD.isOpen || /\S/.test(DD.slice(aD, cD.from))) return null;
-       aD = cD.to
-     }
-     return ED
-   }
- ... (22 more removed lines; see GitHub link above)
+     }
+ 
+     function Jc(UU) {
+       return [UU.text, ...UU.question ? [UU.question.question, ...UU.question.choices] : [], ...UU.plan, ...UU.notes, ...UU.actions.flatMap((UU => "switchToWorldCode" === UU.kind && UU.request ? [UU.request] : [])), ...UU.lookups.flatMap((UU => Object.values(UU.args).filter((UU = … [truncated]
+         var pU, aU;
+         return [...null !== (pU = UU.why) && void 0 !== pU ? pU : [], ...(null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => UU.why)), ...tc(UU.before, UU.after)]
+       })), ...UU.worldCode.flatMap((UU => Sc(UU)))].map((UU => UU.trim())).filter((UU => "" !== UU)).join("\n")
+     }
+     async function yc(UU, pU, aU, EU) {
+       try {
+         return await (0, Ap.postToGameServer)(UU, pU, EU)
+       } catch (cU) {
+         if (null !== EU && void 0 !== EU && EU.aborted) throw cU;
+         return console.warn("AI Helper: the safety check couldn't be reached", cU), aU
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 429. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10897-L10899` → after: `L6484-L6490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6484-L6490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6484-L6490) · [Before (L10897-L10899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10897-L10899)

```diff
-     return cD(ED), aD
-   }
-   const va = /[sSdDwWb]/;
+       return yc("/ai-helper/check/answer", {
+         text: aU
+       }, {
+         safety: "unchecked"
+       }, pU)
+     }
+     const gc = "worldCodeAiAnswerTimes";
```

#### 430. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10901-L10904` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6492) · [Before (L10901-L10904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10901-L10904)

```diff
-   function na(DD) {
-     let ED = "",
-       aD = !1;
-     for (let mD = 0; mD < DD.length; mD++) {
+     function mc(UU, pU, aU) {
```

#### 431. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10906-L10909` → after: `L6494-L6496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6494-L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6494-L6496) · [Before (L10906-L10909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10906-L10909)

```diff
-       const kD = DD[mD];
-       if ("\\" !== kD) {
-         "[" === kD ? aD = !0 : "]" === kD && (aD = !1), ED += kD;
-         continue
+       return !Number.isFinite(aU) || aU <= 0 ? UU : {
+         ...UU,
+         [pU]: [...null !== (EU = UU[pU]) && void 0 !== EU ? EU : [], aU].slice(-10)
```

#### 432. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10932-L10944` → after: `L6500-L6503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6500-L6503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6500-L6503) · [Before (L10932-L10944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10932-L10944)

```diff
-   function Ia(DD, ED, aD) {
-     if (!DD.includes("\\\\")) return DD;
-     let cD = DD;
-     for (const mD of function(DD, ED) {
-         const aD = [],
-           cD = DD => {
-             DD.kind === AE().SyntaxKind.RegularExpressionLiteral && aD.push(DD), AE().forEachChild(DD, cD)
-           };
-         return cD((0, NE.E)(DD, ED)), aD
-       }(DD, aD).reverse()) {
-       const DD = mD.getText(),
-         aD = na(DD);
-       aD !== DD && !ED.includes(DD) && sa(aD) && (cD = `${cD.slice(0,mD.getStart())}${aD}${cD.slice(mD.getEnd())}`)
+     function wc(UU) {
+       const pU = [...UU].sort(((UU, pU) => UU - pU)),
+         aU = Math.floor(pU.length / 2);
+       return pU.length % 2 === 1 ? pU[aU] : (pU[aU - 1] + pU[aU]) / 2
```

#### 433. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10950-L10978` → after: `L6506-L6514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6506-L6514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6506-L6514) · [Before (L10950-L10978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10950-L10978)

```diff
-   function ya(DD) {
-     const ED = [],
-       aD = DD => {
-         ED.push(DD), AE().forEachChild(DD, aD)
-       };
-     return aD(DD), ED
-   }
- 
-   function Sa(DD, ED) {
-     const aD = ED.text.slice(0, DD.getStart(ED)).trimEnd(),
-       cD = ED.text.slice(DD.getEnd()).trimStart(),
-       mD = cD.indexOf("\n");
-     return `${aD.slice(aD.lastIndexOf("\n")+1).trim()}\n${(mD<0?cD:cD.slice(0,mD)).trim()}`
-   }
- 
-   function Ca(DD) {
- ... (13 more removed lines; see GitHub link above)
+     function Oc(UU) {
+       const pU = Math.max(5, 5 * Math.round(UU / 5e3));
+       if (pU < 60) return `about ${pU} seconds`;
+       const aU = 10 * Math.round(UU / 1e4),
+         EU = Math.floor(aU / 60),
+         cU = aU % 60,
+         XU = `${EU} ${1===EU?"minute":"minutes"}`;
+       return 0 === cU ? `about ${XU}` : `about ${XU} ${cU} seconds`
+     }
```

#### 434. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10980-L11179` → after: `L6516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6516) · [Before (L10980-L11179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L10980-L11179)

```diff
-   function Fa(DD) {
-     return ya(DD).flatMap((DD => {
-       var ED, aD;
-       return null !== (ED = null === (aD = (0, mD.i)(DD)) || void 0 === aD ? void 0 : aD.text) && void 0 !== ED ? ED : []
-     }))
-   }
- 
-   function ja(DD, ED) {
-     return AE().findAncestor(DD, (DD => (0, ua.g)(DD, ED)))
-   }
- 
-   function Va(DD, ED) {
-     return ya(DD).some((DD => AE().isPropertyAccessExpression(DD) && (0, NE.z)(DD.expression) && DD.name.text === ED))
-   }
- 
-   function ea(DD, ED) {
- ... (184 more removed lines; see GitHub link above)
+     function UX(UU, pU) {
```

#### 435. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11181-L11284` → after: `L6518-L6521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6518-L6521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6518-L6521) · [Before (L11181-L11284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11181-L11284)

```diff
-       const [, cD, kD] = DD.arguments;
-       if (!cD || !AE().isStringLiteralLike(cD) || !kD || !AE().isObjectLiteralExpression(kD)) return [];
-       const TD = kD.properties.filter((DD => "style" !== (0, PE.p)(DD))),
-         [vD] = TD;
-       if (1 !== TD.length || !AE().isPropertyAssignment(vD) || !["text", "str"].includes(null !== (aD = (0, PE.p)(vD)) && void 0 !== aD ? aD : "")) return [];
-       const nD = [(0, mD.D)(vD.name, "str", ED)];
-       return [{
-         object: kD,
-         item: kD,
-         text: vD.initializer,
-         isNamed: !0,
-         properties: kD.properties,
-         renames: nD
-       }]
-     }(DD, TD))), ...(0, mD.X)(TD).flatMap((DD => {
-       let {
- ... (88 more removed lines; see GitHub link above)
+       const EU = pU && null !== (aU = UU[pU]) && void 0 !== aU ? aU : [],
+         cU = EU.length >= 2 ? EU : Object.values(UU).flat();
+       return cU.length < 2 ? "Usually under a minute." : `Usually ${Oc(wc(cU))}.`
+     }
```

#### 436. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11286-L11528` → after: `L6523-L6524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6523-L6524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6523-L6524) · [Before (L11286-L11528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11286-L11528)

```diff
-   function La(DD, ED) {
-     return !oa.has(DD.text) && !ED.has(DD.text) && !AE().isPartOfTypeNode(DD) && ! function(DD) {
-       return void 0 !== AE().findAncestor(ja(DD, DD.text), AE().isFunctionLike)
-     }(DD)
-   }
- 
-   function xa(DD) {
-     return DD.replace(/[_$]|players?/gi, "").replace(/^(?:last|current)(?![a-z])|(?:Last|Current)(?![a-z])/g, "").replace(/s$/i, "").toLowerCase()
-   }
- 
-   function ia(DD, ED) {
-     const aD = [xa(DD), xa(ED)],
-       cD = aD.includes("") ? [DD.toLowerCase(), ED.toLowerCase()] : aD,
-       [mD, kD] = cD.sort(((DD, ED) => DD.length - ED.length));
-     if (mD.length < 2) return mD === kD;
-     const TD = Math.min(4, mD.length);
- ... (227 more removed lines; see GitHub link above)
+     function pX() {
+       try {
```

#### 437. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11530-L11553` → after: `L6526-L6532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6526-L6532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6526-L6532) · [Before (L11530-L11553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11530-L11553)

```diff
-         return AE().isPropertyAccessExpression(DD) && AE().isIdentifier(DD.expression) && "CONFIG" === DD.expression.text && null !== (ED = aD.get(DD.name.text)) && void 0 !== ED ? ED : DD.getText()
-       },
-       TD = DD => DD && (AE().isStringLiteral(DD) || AE().isNoSubstitutionTemplateLiteral(DD)) ? DD.text : DD && AE().isObjectLiteralExpression(DD) ? DD.properties.flatMap((DD => AE().isPropertyAssignment(DD) && (AE().isIdentifier(DD.name) || AE().isStringLiteral(DD.name)) ? [`${D … [truncated]
-     for (const vD of ED.statements) {
-       const DD = AE().isExpressionStatement(vD) ? vD.expression : null;
-       if (!DD || !AE().isCallExpression(DD) || !AE().isIdentifier(DD.expression) || !/^use_?prefab$/i.test(DD.expression.text)) continue;
-       const [ED, aD] = DD.arguments;
-       if (ED && (AE().isStringLiteral(ED) || AE().isNoSubstitutionTemplateLiteral(ED))) cD.push({
-         name: ED.text,
-         settings: TD(aD)
-       });
-       else {
-         if (!ED || !AE().isObjectLiteralExpression(ED)) continue;
-         {
-           const DD = DD => {
-               var aD;
- ... (8 more removed lines; see GitHub link above)
+         const pU = JSON.parse(null !== (UU = localStorage.getItem(gc)) && void 0 !== UU ? UU : "{}");
+         return "object" !== typeof pU || null === pU ? {} : Object.fromEntries(Object.entries(pU).filter((UU => {
+           let [, pU] = UU;
+           return Array.isArray(pU) && pU.every((UU => "number" === typeof UU))
+         })))
+       } catch {
+         return {}
```

#### 438. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11560-L11562` → after: `L6535-L6539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6535-L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6535-L6539) · [Before (L11560-L11562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11560-L11562)

```diff
-     return {
-       code: (0, PE.d)(DD, mD),
-       calls: cD
+ 
+     function aX(UU) {
+       try {
+         localStorage.setItem(gc, JSON.stringify(UU))
+       } catch {}
```

#### 439. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11564` → after: `L6541-L6545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6541-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6541-L6545) · [Before (L11564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11564)

```diff
-   }
+     var EX = aU(2038),
+       cX = aU(8691),
+       XX = aU(56005),
+       dX = aU(55928),
+       HX = aU(56029);
```

#### 440. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11566-L11579` → after: `L6547-L6613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6547-L6613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6547-L6613) · [Before (L11566-L11579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11566-L11579)

```diff
-   function Ic(DD) {
-     if (!/=\s*(?:on[A-Z]\w*|tick|playerCommand)\b/.test(DD)) return DD;
-     const ED = vc(DD),
-       aD = new Set(ED.statements.flatMap((DD => AE().isFunctionDeclaration(DD) && DD.name ? [DD.name.text] : []))),
-       cD = [];
-     for (const mD of ED.statements)
-       if (AE().isExpressionStatement(mD) && AE().isBinaryExpression(mD.expression) && mD.expression.operatorToken.kind === AE().SyntaxKind.EqualsToken && AE().isIdentifier(mD.expression.left) && aD.add(mD.expression.left.text), AE().isVariableStatement(mD))
-         for (const DD of mD.declarationList.declarations) {
-           const ED = DD.initializer;
-           ED && AE().isIdentifier(ED) && (0, PE.h)(ED.text) && !aD.has(ED.text) && cD.push({
-             from: ED.getStart(),
-             to: ED.getEnd(),
-             text: "function () {}"
-           }), ED && AE().isIdentifier(DD.name) && aD.add(DD.name.text)
+     function sX(UU) {
+       var pU;
+       const aU = !0 === UU.codeBlock,
+         EU = aU ? Object.fromEntries(Object.entries(UU.files).filter((UU => {
+           let [pU] = UU;
+           return !(0, CU.g)(pU)
+         }))) : UU.files,
+         cU = Object.keys(EU),
+         XU = cU.length > 1 && cU.some((UU => "" !== EU[UU].trim())),
+         dU = (0, fU.u)(cU),
+         HU = XU && cU.includes(dU) && (0, fU.A)(EU, UU.activePath, !1) !== dU,
+         sU = {
+           ...UU,
+           files: EU,
+           errors: [],
+           history: [],
+ ... (51 more added lines; see GitHub link above)
```

#### 441. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11581-L11582` → after: `L6615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6615) · [Before (L11581-L11582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11581-L11582)

```diff
-     return (0, PE.d)(DD, cD)
-   }
+       };
```

#### 442. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11584-L11598` → after: `L6617-L6638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6617-L6638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6617-L6638) · [Before (L11584-L11598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11584-L11598)

```diff
-   function uc(DD, ED) {
-     if (!DD.includes("api.setBlockRect(")) return DD;
-     const aD = vc(DD);
-     if (aD.statements.some((DD => {
-         var ED;
-         return AE().isFunctionDeclaration(DD) && "fillBox" === (null === (ED = DD.name) || void 0 === ED ? void 0 : ED.text) && 3 !== DD.parameters.length
-       }))) return DD;
-     const cD = [],
-       mD = DD => {
-         var kD;
-         AE().isFunctionDeclaration(DD) && "fillBox" === (null === (kD = DD.name) || void 0 === kD ? void 0 : kD.text) || ((0, HE.g)(DD, aD) && "setBlockRect" === DD.expression.name.text && 3 === DD.arguments.length && !ED.includes(DD.getText()) && cD.push({
-           from: DD.expression.getStart(),
-           to: DD.expression.getEnd(),
-           text: "fillBox"
-         }), AE().forEachChild(DD, mD))
+     function nX(UU, pU) {
+       const aU = () => {
+         const aU = UU(),
+           EU = sX(aU),
+           {
+             url: cU,
+             sendsPrompt: XU
+           } = (0, cX.i)(EU),
+           dU = UU => {
+             pU({
+               how: UU,
+               link: cU,
+               files: aU.files,
+               openPath: aU.activePath
+             })
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 443. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11600-L11699` → after: `L6640-L6730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6640-L6730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6640-L6730) · [Before (L11600-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11600-L11699)

```diff
-     return mD(aD), (0, PE.d)(DD, cD)
-   }
-   var yc = aD(55791);
-   const Sc = 4,
-     Cc = 4,
-     Fc = /\byour\s+(?:real\s+|full\s+|first\s+|last\s+)?(?:name|age|school|address|email|phone|birthday)\b|\bhow old\b|\bwhere (?:do )?you live\b|\be-?mail\b|\bphone number\b|\bpassword\b/i;
- 
-   function jc(DD) {
-     var ED, aD, cD, mD, kD, TD;
-     const vD = function(DD) {
-         var ED, aD;
-         const cD = null === (ED = DD.questions) || void 0 === ED ? void 0 : ED.trim();
-         if (null !== (aD = DD.question) && void 0 !== aD && aD.trim() || !cD) return DD;
-         const mD = {
-           ...DD,
-           question: cD
- ... (84 more removed lines; see GitHub link above)
+       !0 !== Ja.g.getItem(DX) ? vX.ask().then((UU => {
+         UU && aU()
+       })) : aU()
+     }
+ 
+     function MX(UU) {
+       let {
+         paste: pU,
+         onChange: aU,
+         request: EU,
+         onPaste: cU
+       } = UU;
+       const {
+         opened: XU,
+         reply: HU
+       } = pU;
+ ... (75 more added lines; see GitHub link above)
```

#### 444. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11703-L11705` → after: `L6733-L6735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6733-L6735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6733-L6735) · [Before (L11703-L11705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11703-L11705)

```diff
-   function rc(DD) {
-     return DD.trim().replace(/^\.?\//, "")
-   }
+     function rX(UU) {
+       return `Moving to ${UU} code\u2026`
+     }
```

#### 445. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11707-L11709` → after: `L6737-L6739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6737-L6739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6737-L6739) · [Before (L11707-L11709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11707-L11709)

```diff
-   function qc(DD) {
-     return DD.replace(Gc, "function $1$2")
-   }
+     function TX(UU) {
+       return UU.fromLine === UU.toLine ? `line ${UU.fromLine}` : `lines ${UU.fromLine}-${UU.toLine}`
+     }
```

#### 446. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11711-L11713` → after: `L6741-L6744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6741-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6741-L6744) · [Before (L11711-L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11711-L11713)

```diff
-   function Bc(DD) {
-     return DD.replace(/\bif\s*\(\s*(\/\*(?:(?!\*\/)[^])*\*\/)\s*\)/g, "if (false $1)")
-   }
+     function fX(UU) {
+       const pU = UU.text.length > 4e3 ? `${UU.text.slice(0,4e3)}\n...` : UU.text;
+       return `The part I picked (${UU.path}, ${TX(UU)}):\n\`\`\`\n${pU}\n\`\`\``
+     }
```

#### 447. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11715-L11717` → after: `L6746-L6756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6746-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6746-L6756) · [Before (L11715-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11715-L11717)

```diff
-   function Jc(DD) {
-     return DD.replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")
-   }
+     function WX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       switch (UU.action) {
+         case "explain":
+           return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${fX(UU)}`;
+         case "fix":
+           return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${fX(UU)}`;
+         case "change":
+           return `${pU.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${fX(UU)}`
+       }
+     }
```

#### 448. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11719-L11737` → after: `L6758-L6775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6758-L6775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6758-L6775) · [Before (L11719-L11737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11719-L11737)

```diff
-   function Rc(DD, ED, aD, vD) {
-     let nD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [],
-       sD = arguments.length > 5 ? arguments[5] : void 0,
-       uD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "offer",
-       yD = arguments.length > 7 ? arguments[7] : void 0,
-       SD = arguments.length > 8 ? arguments[8] : void 0;
-     const CD = {
-         ...aD
-       },
-       FD = new Set,
-       jD = [];
-     let VD;
-     const eD = (DD, ED, aD, cD) => {
-       jD.push({
-         tool: DD,
-         path: ED,
- ... (3 more removed lines; see GitHub link above)
+     function qX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const aU = TX(UU);
+       switch (UU.action) {
+         case "explain":
+           return `Explain ${aU}`;
+         case "fix":
+           return `Fix ${aU}`;
+         case "change":
+           return `${pU.trim()} (${aU})`
+       }
+     }
+     var lX = aU(56026),
+       RX = aU(55967);
+     const FX = "Looking up";
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 449. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11739-L11762` → after: `L6777-L6848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6777-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6777-L6848) · [Before (L11739-L11762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/130.js#L11739-L11762)

```diff
-         ...VD ? {
-           call: VD
-         } : {}
-       })
-     };
-     let WD = DD;
-     const AD = Object.keys(aD).some(Tc.f),
-       PD = DD => null !== DD && AD && (0, Tc.f)(DD),
-       ND = DD => PD(DD) ? `${Tc.j}${(0,Tc.g)(DD)}` : null !== sD && void 0 !== sD ? sD : rc(DD),
-       GD = DD => void 0 === sD || PD(DD),
-       tD = DD => void 0 !== yD && !yD.has(DD),
-       KD = new Set,
-       HD = DD => JSON.stringify({
-         name: DD.name,
-         args: DD.args
-       }),
- ... (8 more removed lines; see GitHub link above)
+         call: void 0
+       }
+     }
+     const IX = 15e3,
+       ZX = new Map;
+ 
+     function xX(UU, pU) {
+       var aU;
+       let EU;
+       for (const [cU, XU] of Object.entries(pU)) {
+         const {
+           text: pU,
+           line: aU
+         } = (0, Op.b)(UU, XU);
+         if (void 0 !== aU) {
+           if (EU) return (0, Op.b)(UU);
+ ... (56 more added lines; see GitHub link above)
```
