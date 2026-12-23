# Changed — Bundle Modifications Report (Part 148 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `148 / 199` (**375** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 147](part-147.md) · [Part 149 →](part-149.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (187 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d)

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7237` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237) · [Before (L7237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237)

```diff
-           "--hold": `${null!==(mk=Gk.hold)&&void 0!==mk?mk:0}`
+           "--hold": `${null!==(GV=FV.hold)&&void 0!==GV?GV:0}`
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239) · [Before (L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239)

```diff
-         children: ["cop" === Gk.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", Gk.who, " ", Qk ? "PULL OVER!" : hk ? "ram" === hk.kind ? "RAM!" : "BOX-IN!" : "cop" === Gk.kind ? `${Gk.gap} m behind` : Gk.gap >= 0 ? `${Gk.gap} m ahead` : `you lead by ${-Gk.gap} m`]
+         children: ["cop" === FV.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", FV.who, " ", kV ? "PULL OVER!" : iV ? "ram" === iV.kind ? "RAM!" : "BOX-IN!" : "cop" === FV.kind ? `${FV.gap} m behind` : FV.gap >= 0 ? `${FV.gap} m ahead` : `you lead by ${-FV.gap} m`]
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266) · [Before (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266)

```diff
-                 className: `CdKeyPip${Gk}`
+                 className: `CdKeyPip${FV}`
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7272` → after: `L7272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272) · [Before (L7272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272)

```diff
-                 children: null !== (mk = Qk.label) && void 0 !== mk ? mk : "KEY"
+                 children: null !== (GV = kV.label) && void 0 !== GV ? GV : "KEY"
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7276` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276) · [Before (L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276)

```diff
-             className: `CdFuel${xk?" CdFuelCrit":hk<=.25?" CdFuelLow":hk<=.5&&hk>.4?" CdFuelHalf":""}${Gk.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${fV?" CdFuelCrit":iV<=.25?" CdFuelLow":iV<=.5&&iV>.4?" CdFuelHalf":""}${FV.fuelFast?" CdFuelFast":""}`,
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7283` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283) · [Before (L7283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283)

```diff
-                 "--p": `${Math.round(100*hk)}%`
+                 "--p": `${Math.round(100*iV)}%`
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7446` → after: `L7446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7446) · [Before (L7446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7446)

```diff
-       } = (0, ox.o)(["isTouchScreen"]);
+       } = (0, Af.l)(["isTouchScreen"]);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7491` → after: `L7491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7491) · [Before (L7491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7491)

```diff
-         xk = null !== (mk = Gk.finish) && void 0 !== mk ? mk : Gk.best;
+         fV = null !== (GV = FV.finish) && void 0 !== GV ? GV : FV.best;
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7499` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7499) · [Before (L7499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7499)

```diff
-           dk !== mk && hk.current && (mk = dk, hk.current.textContent = dk.toLocaleString(), hk.current.dataset.t = hk.current.textContent, null === (Zk = ck.current) || void 0 === Zk || Zk.style.setProperty("--p", `${Math.min(100,xk>0?dk/xk*100:0)}%`));
+           IV !== GV && iV.current && (GV = IV, iV.current.textContent = IV.toLocaleString(), iV.current.dataset.t = iV.current.textContent, null === (dV = lV.current) || void 0 === dV || dV.style.setProperty("--p", `${Math.min(100,fV>0?IV/fV*100:0)}%`));
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7555` → after: `L7555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7555) · [Before (L7555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7555)

```diff
-       const [xk, Hk] = (0, Mk.useState)([]), Jk = (0, Mk.useRef)(null), [dk, Zk] = (0, Mk.useState)(0), jk = (0, Mk.useRef)(null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.id) && void 0 !== mk ? mk : 0);
+       const [fV, KV] = (0, MV.useState)([]), yV = (0, MV.useRef)(null), [IV, dV] = (0, MV.useState)(0), XV = (0, MV.useRef)(null !== (GV = null === kV || void 0 === kV ? void 0 : kV.id) && void 0 !== GV ? GV : 0);
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7622` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7622) · [Before (L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7622)

```diff
-             transform: `translate(${Hk}px, ${Jk}px) scale(0.5)`,
+             transform: `translate(${KV}px, ${yV}px) scale(0.5)`,
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7625` → after: `L7625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7625) · [Before (L7625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7625)

```diff
-             transform: `translate(${Hk}px, ${Jk-70}px) scale(1.4)`,
+             transform: `translate(${KV}px, ${yV-70}px) scale(1.4)`,
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7630` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7630) · [Before (L7630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7630)

```diff
-             transform: `translate(${dk}px, ${Zk}px) scale(0.6)`,
+             transform: `translate(${IV}px, ${dV}px) scale(0.6)`,
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7701` → after: `L7701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7701) · [Before (L7701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7701)

```diff
-         ck = (0, Fh.e)(),
+         lV = (0, zi.d)(),
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7745` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7745) · [Before (L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7745)

```diff
-             }, `${Gk.result.kind}${Gk.result.metres}${Gk.result.coins}`), Qk && (0, kc.jsx)(xx, {
+             }, `${FV.result.kind}${FV.result.metres}${FV.result.coins}`), kV && (0, Gl.jsx)(yf, {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7865` → after: `L7865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7865) · [Before (L7865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7865)

```diff
-             mk && !(0, fh.isTypingInInput)() && (kk.stopPropagation(), kk.repeat || Qk || (0, yh.p)() || ("dir" in mk ? Gk.browse(mk.dir, !0) : (Gk.press(mk.button), Gk.takeTicket())))
+             GV && !(0, bi.isTypingInInput)() && (VV.stopPropagation(), VV.repeat || kV || (0, Ni.n)() || ("dir" in GV ? FV.browse(GV.dir, !0) : (FV.press(GV.button), FV.takeTicket())))
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7961` → after: `L7961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7961) · [Before (L7961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7961)

```diff
-           return null !== (kk = Lk) && void 0 !== kk && kk.readDrawnPosition(hk, Ik) ? Ik[0] - (null !== (mk = null === (Gk = ck) || void 0 === Gk ? void 0 : Gk.shiftAt(Ik[2])) && void 0 !== mk ? mk : 0) : null
+           return null !== (VV = AV) && void 0 !== VV && VV.readDrawnPosition(iV, cV) ? cV[0] - (null !== (GV = null === (FV = lV) || void 0 === FV ? void 0 : FV.shiftAt(cV[2])) && void 0 !== GV ? GV : 0) : null
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7997` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7997) · [Before (L7997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7997)

```diff
-               null === (mk = Ck) || void 0 === mk || mk.oM(kk)
+               null === (GV = OV) || void 0 === GV || GV.YM(VV)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7999` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7999) · [Before (L7999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7999)

```diff
-           }), ck.water = jk, kk.setCrosshairShown(!1), ik = (0, nk.S)((0, Mk.createElement)(Wx, {
+           }), lV.water = XV, VV.setCrosshairShown(!1), TV = (0, LV.Q)((0, MV.createElement)(sf, {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8066` → after: `L8066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8066) · [Before (L8066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8066)

```diff
-                   return null !== (kk = null === (mk = Xk) || void 0 === mk ? void 0 : mk.freightFront()) && void 0 !== kk ? kk : null
+                   return null !== (VV = null === (GV = RV) || void 0 === GV ? void 0 : GV.freightFront()) && void 0 !== VV ? VV : null
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8076` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8076) · [Before (L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8076)

```diff
-               if (null === (vk = Xk) || void 0 === vk || vk.GM(zk.x, zk.y, zk.z, zk.size, zk.growMs), zk.ball) null === (fk = pk) || void 0 === fk || fk.ball(zk.x, zk.y, zk.z, zk.size, zk.growMs, !0 === zk.lava, !0 === zk.meteor);
+               if (null === (aV = RV) || void 0 === aV || aV.nX(nV.x, nV.y, nV.z, nV.size, nV.growMs), nV.ball) null === (zV = wV) || void 0 === zV || zV.ball(nV.x, nV.y, nV.z, nV.size, nV.growMs, !0 === nV.lava, !0 === nV.meteor);
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8088` → after: `L8088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8088) · [Before (L8088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8088)

```diff
-               null === (ak = Ck) || void 0 === ak || ak.oM(zk), null === (Ek = Rk) || void 0 === Ek || Ek.oM(zk);
+               null === (CV = OV) || void 0 === CV || CV.YM(nV), null === (JV = tV) || void 0 === JV || JV.YM(nV);
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8091` → after: `L8091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8091) · [Before (L8091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8091)

```diff
-               null === (Yk = Rk) || void 0 === Yk || Yk.oM(zk);
+               null === (EV = tV) || void 0 === EV || EV.YM(nV);
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8094` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8094) · [Before (L8094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8094)

```diff
-               null === (Ok = Ck) || void 0 === Ok || Ok.setLights(zk.on, null !== (Kk = zk.shade) && void 0 !== Kk ? Kk : 1), null === (bk = ck) || void 0 === bk || bk.oM(zk);
+               null === (uV = OV) || void 0 === uV || uV.setLights(nV.on, null !== (rV = nV.shade) && void 0 !== rV ? rV : 1), null === (ZV = lV) || void 0 === ZV || ZV.YM(nV);
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8097` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8097) · [Before (L8097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8097)

```diff
-               wk.freight(null), null === (tk = Xk) || void 0 === tk || tk.clear(), null === (Bk = pk) || void 0 === Bk || Bk.clear(), null === (Nk = qk) || void 0 === Nk || Nk.clear(), null === (Wk = ck) || void 0 === Wk || Wk.oM(zk);
+               UV.freight(null), null === (WV = RV) || void 0 === WV || WV.clear(), null === (vV = wV) || void 0 === vV || vV.clear(), null === (SV = oV) || void 0 === SV || SV.clear(), null === (PV = lV) || void 0 === PV || PV.YM(nV);
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8106` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8106) · [Before (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8106)

```diff
-               null === (Vk = ck) || void 0 === Vk || Vk.oM(zk)
+               null === (HV = lV) || void 0 === HV || HV.YM(nV)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8109` → after: `L8109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8109) · [Before (L8109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8109)

```diff
-         kM: () => {
+         PX: () => {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8111` → after: `L8111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8111) · [Before (L8111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8111)

```diff
-           null === (kk = Rk) || void 0 === kk || kk.kM()
+           null === (VV = tV) || void 0 === VV || VV.PX()
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8119` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR8119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8119) · [Before (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8119)

```diff
-               vk = Math.abs(Gk) > 120 ? vk : vk + (Math.max(0, Gk) - vk) * Math.min(1, kk / 120)
+               aV = Math.abs(FV) > 120 ? aV : aV + (Math.max(0, FV) - aV) * Math.min(1, VV / 120)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   65532: (kk, mk, Gk) => {
+   65384: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var Qk = Gk(45244);
+     var kV = FV(45272);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const mk = null !== (kk = this.free.pop()) && void 0 !== kk ? kk : this.count++;
+         const GV = null !== (VV = this.free.pop()) && void 0 !== VV ? VV : this.count++;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28-L29) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28-L29)

```diff
-         } = this, Hk = kk * Qk.b;
-         ck[Hk] = mk - xk[0], ck[Hk + 1] = Gk - xk[1], ck[Hk + 2] = hk - xk[2], ck[Hk + Qk.f] = 0, this.pool.markDirty(kk)
+         } = this, KV = VV * kV.c;
+         lV[KV] = GV - fV[0], lV[KV + 1] = FV - fV[1], lV[KV + 2] = iV - fV[2], lV[KV + kV.g] = 0, this.pool.markDirty(VV)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32)

```diff
-         this.pool.records[kk * Qk.b + Qk.f] = 1, this.pool.markDirty(kk)
+         this.pool.records[VV * kV.c + kV.g] = 1, this.pool.markDirty(VV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   65561: (kk, mk, Gk) => {
+   65406: (VV, GV, FV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var xk = Gk(65532);
+     var fV = FV(65384);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90)

```diff
-         if (kk.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${kk.id} with < 2 waypoints`);
+         if (VV.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${VV.id} with < 2 waypoints`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92)

```diff
-         if (!mk) return void(this.unshown.has(kk.itemName) || (this.unshown.add(kk.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${kk.itemName}"`)));
+         if (!GV) return void(this.unshown.has(VV.itemName) || (this.unshown.add(VV.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${VV.itemName}"`)));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162)

```diff
-         null === (kk = this.pipeVisualizer) || void 0 === kk || kk.pC()
+         null === (VV = this.pipeVisualizer) || void 0 === VV || VV.Jw()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167)

```diff
-         const Jk = null === (Hk = this.api.zK(kk)) || void 0 === Hk ? void 0 : Hk.name;
+         const yV = null === (KV = this.api.uE(VV)) || void 0 === KV ? void 0 : KV.name;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171)

```diff
-     var jk = Gk(65569);
+     var XV = FV(65414);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L188-L189` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L188-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189) · [Before (L188-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189)

```diff
-         kM: () => {
-           Qk.pC()
+         PX: () => {
+           kV.Jw()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196)

```diff
-   65578: (kk, mk, Gk) => {
+   65417: (VV, GV, FV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L198) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L198)

```diff
-       c: () => ck,
+       d: () => lV,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200)

```diff
-       g: () => Hk
+       i: () => KV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202)

```diff
-     var Qk = Gk(65585),
+     var kV = FV(65426),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224) · [Before (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224)

```diff
-         } = Qk.c[ck];
-         this.Ij({
+         } = kV.d[lV];
+         this.wX({
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236)

```diff
-         const hk = Qk.j[mk];
+         const iV = kV.i[GV];
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             }), null === this.view.reward) this.Ij({
+             }), null === this.view.reward) this.wX({
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244)

```diff
-             reward: null !== (ck = this.queued.shift()) && void 0 !== ck ? ck : null
+             reward: null !== (lV = this.queued.shift()) && void 0 !== lV ? lV : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-           this.rewardTimer = null, this.Ij({
+           this.rewardTimer = null, this.wX({
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260)

```diff
-             reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
+             reward: null !== (VV = this.queued.shift()) && void 0 !== VV ? VV : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268)

```diff
-         this.view = kk, hk.l.Ij(ck, kk)
+         this.view = VV, iV.i.wX(lV, VV)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272)

```diff
-   65569: (kk, mk, Gk) => {
+   65414: (VV, GV, FV) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276)

```diff
-     var Qk = Gk(68);
+     var kV = FV(76);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283)

```diff
-     var Hk = Gk(2194),
-       Jk = Gk(4529),
-       dk = Gk(4287),
-       Zk = Gk(65578);
+     var KV = FV(2316),
+       yV = FV(4589),
+       IV = FV(4327),
+       dV = FV(65417);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291)

```diff
-           !kk || mk || Mk || "loading" === jk || (mk = !0, (0, Hk.h)({
+           !VV || GV || MV || "loading" === XV || (GV = !0, (0, KV.f)({
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L296)

```diff
-         ek = new Zk.g;
+         jV = new dV.i;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300)

```diff
-           Gk.e(225).then((() => Gk(68002))).then((kk => {
+           FV.e(226).then((() => FV(67914))).then((VV => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304)

```diff
-             Mk || (Xk = (0, dk.S)((0, Qk.createElement)(mk, {
+             MV || (RV = (0, IV.Q)((0, kV.createElement)(GV, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308) · [Before (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308)

```diff
-             Mk || (jk = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Jk.e)(kk) ? " (chunk load failed)" : ""), kk))
+             MV || (XV = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, yV.g)(VV) ? " (chunk load failed)" : ""), VV))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321) · [Before (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321)

```diff
-   65585: (kk, mk, Gk) => {
+   65426: (VV, GV, FV) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323) · [Before (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323)

```diff
-       c: () => ck,
+       d: () => lV,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L325) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L325)

```diff
-       j: () => Hk,
+       i: () => KV,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393)

```diff
-       text: `A free ${hk} is waiting for you`,
+       text: `A free ${iV} is waiting for you`,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397) · [Before (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397)

```diff
-       text: `Here's your ${hk}`,
+       text: `Here's your ${iV}`,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404) · [Before (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404)

```diff
-     Qk.flatMap((kk => [...ck[kk].steps.map((mk => `${kk}:${mk.key}`)), `${kk}:done`]))
+     kV.flatMap((VV => [...lV[VV].steps.map((GV => `${VV}:${GV.key}`)), `${VV}:done`]))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   65578: (kk, mk, Gk) => {
+   65417: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6)

```diff
-       c: () => ck,
+       d: () => lV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L8)

```diff
-       g: () => Hk
+       i: () => KV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10)

```diff
-     var Qk = Gk(65585),
+     var kV = FV(65426),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32)

```diff
-         } = Qk.c[ck];
-         this.Ij({
+         } = kV.d[lV];
+         this.wX({
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const hk = Qk.j[mk];
+         const iV = kV.i[GV];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.Ij({
+             }), null === this.view.reward) this.wX({
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (ck = this.queued.shift()) && void 0 !== ck ? ck : null
+             reward: null !== (lV = this.queued.shift()) && void 0 !== lV ? lV : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.Ij({
+           this.rewardTimer = null, this.wX({
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
+             reward: null !== (VV = this.queued.shift()) && void 0 !== VV ? VV : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = kk, hk.l.Ij(ck, kk)
+         this.view = VV, iV.i.wX(lV, VV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   65569: (kk, mk, Gk) => {
+   65414: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var Qk = Gk(68);
+     var kV = FV(76);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L88-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var Hk = Gk(2194),
-       Jk = Gk(4529),
-       dk = Gk(4287),
-       Zk = Gk(65578);
+     var KV = FV(2316),
+       yV = FV(4589),
+       IV = FV(4327),
+       dV = FV(65417);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !kk || mk || Mk || "loading" === jk || (mk = !0, (0, Hk.h)({
+           !VV || GV || MV || "loading" === XV || (GV = !0, (0, KV.f)({
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104)

```diff
-         ek = new Zk.g;
+         jV = new dV.i;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           Gk.e(225).then((() => Gk(68002))).then((kk => {
+           FV.e(226).then((() => FV(67914))).then((VV => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             Mk || (Xk = (0, dk.S)((0, Qk.createElement)(mk, {
+             MV || (RV = (0, IV.Q)((0, kV.createElement)(GV, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116)

```diff
-             Mk || (jk = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Jk.e)(kk) ? " (chunk load failed)" : ""), kk))
+             MV || (XV = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, yV.g)(VV) ? " (chunk load failed)" : ""), VV))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   65585: (kk, mk, Gk) => {
+   65426: (VV, GV, FV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L131)

```diff
-       c: () => ck,
+       d: () => lV,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L133)

```diff
-       j: () => Hk,
+       i: () => KV,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201)

```diff
-       text: `A free ${hk} is waiting for you`,
+       text: `A free ${iV} is waiting for you`,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205)

```diff
-       text: `Here's your ${hk}`,
+       text: `Here's your ${iV}`,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212)

```diff
-     Qk.flatMap((kk => [...ck[kk].steps.map((mk => `${kk}:${mk.key}`)), `${kk}:done`]))
+     kV.flatMap((VV => [...lV[VV].steps.map((GV => `${VV}:${GV.key}`)), `${VV}:done`]))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-49f17b0154508a09f05bb97c665a5cb2c3c0094c8dafc705d7b766acbe43a59d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-49f17b0154508a09f05bb97c665a5cb2c3c0094c8dafc705d7b766acbe43a59dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-49f17b0154508a09f05bb97c665a5cb2c3c0094c8dafc705d7b766acbe43a59d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4)

```diff
-   65592: (kk, mk, Gk) => {
+   65433: (VV, GV, FV) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (184 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4)

```diff
-   65603: (kk, mk, Gk) => {
+   65449: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L6-L27` → after: `L6-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L6-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6-L27) · [Before (L6-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6-L27)

```diff
-       "./breach-zero-uncaught.webp": 65610,
-       "./breach-zero.webp": 65612,
-       "./brood-father-uncaught.webp": 65618,
-       "./brood-father.webp": 65623,
-       "./carousel-uncaught.webp": 65630,
-       "./carousel.webp": 65638,
-       "./deadlock-uncaught.webp": 65642,
-       "./deadlock.webp": 65648,
-       "./doom-warlord-uncaught.webp": 65653,
-       "./doom-warlord.webp": 65658,
-       "./frost-revenant-uncaught.webp": 65661,
-       "./frost-revenant.webp": 65666,
-       "./hollow-choir-uncaught.webp": 65671,
-       "./hollow-choir.webp": 65675,
-       "./magma-warden-uncaught.webp": 65678,
-       "./magma-warden.webp": 65686,
- ... (6 more removed lines; see GitHub link above)
+       "./breach-zero-uncaught.webp": 65452,
+       "./breach-zero.webp": 65461,
+       "./brood-father-uncaught.webp": 65467,
+       "./brood-father.webp": 65472,
+       "./carousel-uncaught.webp": 65476,
+       "./carousel.webp": 65478,
+       "./deadlock-uncaught.webp": 65484,
+       "./deadlock.webp": 65489,
+       "./doom-warlord-uncaught.webp": 65497,
+       "./doom-warlord.webp": 65505,
+       "./frost-revenant-uncaught.webp": 65512,
+       "./frost-revenant.webp": 65517,
+       "./hollow-choir-uncaught.webp": 65522,
+       "./hollow-choir.webp": 65524,
+       "./magma-warden-uncaught.webp": 65531,
+       "./magma-warden.webp": 65538,
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L44)

```diff
-     }, hk.resolve = ck, kk.exports = hk, hk.id = 65603
+     }, iV.resolve = lV, VV.exports = iV, iV.id = 65449
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L46) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L46)

```diff
-   39166: (kk, mk, Gk) => {
+   39297: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L48)

```diff
-       c: () => xk
+       d: () => fV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L50)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L52)

```diff
-       ck = Gk(1322);
+       lV = FV(1444);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L71)

```diff
-   38892: (kk, mk, Gk) => {
+   39026: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L73-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L73-L76) · [Before (L73-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L73-L76)

```diff
-       b: () => Lk,
-       c: () => Rk,
-       e: () => Pk,
-       i: () => ek
+       d: () => AV,
+       h: () => tV,
+       i: () => qV,
+       k: () => jV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L80-L88` → after: `L80-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L80-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L80-L88) · [Before (L80-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L80-L88)

```diff
-       ck = Gk(68),
-       xk = Gk(87),
-       Hk = Gk(1778),
-       Jk = Gk(1913),
-       dk = Gk(1770),
-       Zk = Gk(1513),
-       jk = Gk(1424),
-       Mk = Gk(38899),
-       nk = Gk(1322);
+       lV = FV(76),
+       fV = FV(89),
+       KV = FV(1880),
+       yV = FV(1979),
+       IV = FV(1878),
+       dV = FV(1664),
+       XV = FV(1565),
+       MV = FV(39031),
+       LV = FV(1444);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L91-L93` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L91-L93) · [Before (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L91-L93)

```diff
-       const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
-       return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
-         Gk((0, Mk.o)(kk))
+       const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
+       return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
+         FV((0, MV.r)(VV))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L112)

```diff
-       const Gk = (0, Mk.p)(kk),
+       const FV = (0, MV.u)(VV),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L114)

```diff
-       return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
+       return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L124)

```diff
-       const Jk = mk && (0, Mk.u)(hk, ck),
+       const yV = GV && (0, MV.z)(iV, lV),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126)

```diff
-         jk = xk ? Qk : Gk;
+         XV = fV ? kV : FV;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L129)

```diff
-         null === Hk || void 0 === Hk || Hk(), (0, Mk.s)(hk, ck)
+         null === KV || void 0 === KV || KV(), (0, MV.w)(iV, lV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L131-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L131-L132) · [Before (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L131-L132)

```diff
-         (0, Mk.m)(hk)
-       }), (0, Zk.w)("popup", null !== jk && void 0 !== jk ? jk : Gk, nk, mk && null !== jk, null, Jk ? void 0 : "controller:menusSkipTutorial")
+         (0, MV.n)(iV)
+       }), (0, dV.v)("popup", null !== XV && void 0 !== XV ? XV : FV, LV, GV && null !== XV, null, yV ? void 0 : "controller:menusSkipTutorial")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L145) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L145)

```diff
-       } = (0, jk.F)(), Hk = gk(mk, Gk);
+       } = (0, XV.D)(), KV = gV(GV, FV);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L152) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L152)

```diff
-           children: [(0, Mk.u)(mk, Gk) && (0, nk.jsx)(Jk.f, {
+           children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L155)

```diff
-               null === ck || void 0 === ck || ck(), (0, Mk.s)(mk, Gk)
+               null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L161) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L161)

```diff
-               (0, Mk.e)(Gk)
+               (0, MV.i)(FV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L165) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L165)

```diff
-           }), !Hk && (0, nk.jsx)(Jk.f, {
+           }), !KV && (0, LV.jsx)(yV.e, {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L168)

```diff
-               (0, Mk.m)(mk)
+               (0, MV.n)(GV)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L239) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L239)

```diff
-       } = (0, Hk.e)({
+       } = (0, KV.c)({
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L299) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L299)

```diff
-       }), (0, dk.o)())
+       }), (0, IV.n)())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340)

```diff
-       }), (0, dk.o)()) : null
+       }), (0, IV.n)()) : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L343)

```diff
-   65720: (kk, mk, Gk) => {
+   65581: (VV, GV, FV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L345) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L345)

```diff
-       e: () => Qk
+       c: () => kV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L349-L350` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L349-L350) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L349-L350)

```diff
-         this.Ij = kk, this.beforeOpen = mk, this.afterClose = Gk, this.open = !1, this.Xe = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.Xe && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.wX = VV, this.beforeOpen = GV, this.afterClose = FV, this.open = !1, this.jj = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.jj && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L368) · [Before (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L368)

```diff
-         this.open = !1, this.emit(), this.Xe = !0
+         this.open = !1, this.emit(), this.jj = !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L374) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L374)

```diff
-         this.Xe || (this.snapshot = this.buildSnapshot(), this.Ij(this.snapshot))
+         this.jj || (this.snapshot = this.buildSnapshot(), this.wX(this.snapshot))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L378) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L378)

```diff
-   65600: (kk, mk, Gk) => {
+   65442: (VV, GV, FV) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L382-L384` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L384) · [Before (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L384)

```diff
-     var Qk = Gk(68);
-     var hk = Gk(19),
-       ck = Gk(2740),
+     var kV = FV(76);
+     var iV = FV(21),
+       lV = FV(2803),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L386-L387) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L386-L387)

```diff
-       Hk = Gk(4287),
-       Jk = Gk(1291),
+       KV = FV(4327),
+       yV = FV(1414),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L389-L399` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L389-L399) · [Before (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L389-L399)

```diff
-       Zk = Gk(1905),
-       jk = Gk(1424),
-       Mk = Gk(6948),
-       nk = Gk(1925),
-       ek = Gk(1913),
-       Xk = Gk(2748),
-       Uk = Gk(1770),
-       gk = Gk(2548),
-       lk = Gk(2629),
-       pk = Gk(151);
-     const qk = Gk(65603),
+       dV = FV(1966),
+       XV = FV(1565),
+       MV = FV(7017),
+       LV = FV(1990),
+       jV = FV(1979),
+       RV = FV(2812),
+       eV = FV(1878),
+       gV = FV(2605),
+       YV = FV(2696),
+       wV = FV(162);
+     const oV = FV(65449),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L404-L406` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L404-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L404-L406) · [Before (L404-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L404-L406)

```diff
-       const Gk = mk ? kk : `${kk}-uncaught`,
-         Qk = (0, pk.e)(Ck, Gk);
-       return void 0 !== Qk || Rk.has(Gk) || (Rk.add(Gk), console.warn(`Containment Breach has no mugshot ${Gk}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Qk
+       const FV = GV ? VV : `${VV}-uncaught`,
+         kV = (0, wV.d)(OV, FV);
+       return void 0 !== kV || tV.has(FV) || (tV.add(FV), console.warn(`Containment Breach has no mugshot ${FV}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), kV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408)

```diff
-     var Lk = Gk(1322);
+     var AV = FV(1444);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L424-L425) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L424-L425)

```diff
-       const jk = `${hk}Title`;
-       return (0, Lk.jsx)(Mk.b, {
+       const XV = `${iV}Title`;
+       return (0, AV.jsx)(MV.d, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L465) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L465)

```diff
-       return (0, Lk.jsx)(Xk.b, {
+       return (0, AV.jsx)(RV.e, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L477) · [Before (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L477)

```diff
-       return (0, nk.c)(hk, !Gk), (0, Lk.jsx)("span", {
+       return (0, LV.d)(iV, !FV), (0, AV.jsx)("span", {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L497)

```diff
-       return (0, Lk.jsx)(Uk.h, {
+       return (0, AV.jsx)(eV.i, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L531) · [Before (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L531)

```diff
-       } = (0, jk.F)(), xk = (0, lk.j)("itemInfo", (kk => kk[Gk])), {
+       } = (0, XV.D)(), fV = (0, YV.g)("itemInfo", (VV => VV[FV])), {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L557-L558` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L557-L558) · [Before (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L557-L558)

```diff
-           }), (0, Lk.jsx)(gk.d, {
-             text: null !== (mk = null === xk || void 0 === xk ? void 0 : xk.displayName) && void 0 !== mk ? mk : Gk,
+           }), (0, AV.jsx)(gV.c, {
+             text: null !== (GV = null === fV || void 0 === fV ? void 0 : fV.displayName) && void 0 !== GV ? GV : FV,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L563) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L563)

```diff
-           children: [void 0 !== Hk && (0, Lk.jsx)(gk.d, {
+           children: [void 0 !== KV && (0, AV.jsx)(gV.c, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L570) · [Before (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L570)

```diff
-               children: ck(`${ik}:chipDroppedBy`)
+               children: lV(`${TV}:chipDroppedBy`)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L579) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L579)

```diff
-             children: ck(`${ik}:chipYouHave`)
+             children: lV(`${TV}:chipYouHave`)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L585) · [Before (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L585)

```diff
-             }), ` / ${Qk.toLocaleString()}`]
+             }), ` / ${kV.toLocaleString()}`]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663) · [Before (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663)

```diff
-     var Ok = Gk(65720);
+     var uV = FV(65581);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L665) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L665)

```diff
-     class bk extends Ok.e {
+     class ZV extends uV.c {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L683-L685` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L683-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L683-L685) · [Before (L683-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L683-L685)

```diff
-         codexAnyDifficulty: `${ik}:codexNeedsAny`,
-         codexNormalOnly: `${ik}:codexNeedsNormal`,
-         codexHardOnly: `${ik}:codexNeedsHard`
+         codexAnyDifficulty: `${TV}:codexNeedsAny`,
+         codexNormalOnly: `${TV}:codexNeedsNormal`,
+         codexHardOnly: `${TV}:codexNeedsHard`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L693-L695` → after: `L693-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L693-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L693-L695) · [Before (L693-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L693-L695)

```diff
-         codexContained: `${ik}:codexContainedBadge`,
-         codexEncountered: `${ik}:codexEncounteredBadge`,
-         codexUnidentified: `${ik}:codexUnidentifiedBadge`
+         codexContained: `${TV}:codexContainedBadge`,
+         codexEncountered: `${TV}:codexEncounteredBadge`,
+         codexUnidentified: `${TV}:codexUnidentifiedBadge`
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L705) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L705)

```diff
-       } = (0, jk.F)();
+       } = (0, XV.D)();
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L715-L716` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L715-L716) · [Before (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L715-L716)

```diff
-       } = (0, jk.F)();
-       return "codexUnidentified" === kk.codexEntryState ? mk(`${ik}:codexUnidentifiedName`) : kk.codexEntryName
+       } = (0, XV.D)();
+       return "codexUnidentified" === VV.codexEntryState ? GV(`${TV}:codexUnidentifiedName`) : VV.codexEntryName
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L797) · [Before (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L797)

```diff
-       } = (0, jk.F)();
+       } = (0, XV.D)();
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L800)

```diff
-         children: [Qk(`${ik}:codexProgress`, {
+         children: [kV(`${TV}:codexProgress`, {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L821) · [Before (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L821)

```diff
-       } = (0, jk.F)(), hk = "codexContained" === mk.codexEntryState;
+       } = (0, XV.D)(), iV = "codexContained" === GV.codexEntryState;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L828) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L828)

```diff
-             children: Qk(`${ik}:codexFileNumber`, {
+             children: kV(`${TV}:codexFileNumber`, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L845) · [Before (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L845)

```diff
-               children: [Qk(`${ik}:codexContainments`, {
+               children: [kV(`${TV}:codexContainments`, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L853) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L853)

```diff
-               children: Qk(`${ik}:codexContainedBadge`)
+               children: kV(`${TV}:codexContainedBadge`)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L865) · [Before (L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L865)

```diff
-                 children: Qk(`${ik}:codexRedacted`)
+                 children: kV(`${TV}:codexRedacted`)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L870) · [Before (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L870)

```diff
-                 children: Qk(`${ik}:codexHintLabel`)
+                 children: kV(`${TV}:codexHintLabel`)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L887) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L887)

```diff
-       const Gk = (0, Zk.k)(Kk, mk.getSnapshot()),
+       const FV = (0, dV.f)(rV, GV.getSnapshot()),
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L890) · [Before (L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L890)

```diff
-         } = (0, jk.F)();
+         } = (0, XV.D)();
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L898) · [Before (L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L898)

```diff
-         title: Qk(`${ik}:codexTitle`),
+         title: kV(`${TV}:codexTitle`),
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L917-L919` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L917-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L917-L919) · [Before (L917-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L917-L919)

```diff
-     var km = Gk(450),
-       mm = Gk(39166);
-     class Gm extends Ok.e {
+     var QV = FV(169),
+       VG = FV(39297);
+     class GG extends uV.c {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1045` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1045) · [Before (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1045)

```diff
-         loadoutSlotOptions: mk.loadoutSlotOptions.map((kk => null !== Qk && kk.loadoutOptionId === Qk.loadoutOptionId ? Qk : kk))
+         loadoutSlotOptions: GV.loadoutSlotOptions.map((VV => null !== kV && VV.loadoutOptionId === kV.loadoutOptionId ? kV : VV))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1049) · [Before (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1049)

```diff
-         loadoutSlots: kk.loadoutSlots.map((kk => kk === mk ? hk : kk))
+         loadoutSlots: VV.loadoutSlots.map((VV => VV === GV ? iV : VV))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1056) · [Before (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1056)

```diff
-         loadoutPerks: kk.loadoutPerks.map((kk => kk.loadoutPerkId === mk.loadoutPerkId ? mk : kk))
+         loadoutPerks: VV.loadoutPerks.map((VV => VV.loadoutPerkId === GV.loadoutPerkId ? GV : VV))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1120) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1120)

```diff
-         return (null !== (Gk = mk.find((kk => kk.loadoutPerkEquipped))) && void 0 !== Gk ? Gk : mk[0]).loadoutPerkId
+         return (null !== (FV = GV.find((VV => VV.loadoutPerkEquipped))) && void 0 !== FV ? FV : GV[0]).loadoutPerkId
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1125-L1126` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1125-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1125-L1126) · [Before (L1125-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1125-L1126)

```diff
-     var lm = Gk(38892),
-       pm = Gk(1513);
+     var gG = FV(39026),
+       YG = FV(1664);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1128-L1133` → after: `L1128-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1128-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1128-L1133) · [Before (L1128-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1128-L1133)

```diff
-         loadoutPrimary: `${ik}:loadoutSlotPrimary`,
-         loadoutSecondary: `${ik}:loadoutSlotSecondary`,
-         loadoutOffensive: `${ik}:loadoutSlotOffensive`,
-         loadoutSelfHelp: `${ik}:loadoutSlotSelfHelp`,
-         loadoutArmour: `${ik}:loadoutSlotArmour`,
-         loadoutPerks: `${ik}:loadoutSlotPerks`
+         loadoutPrimary: `${TV}:loadoutSlotPrimary`,
+         loadoutSecondary: `${TV}:loadoutSlotSecondary`,
+         loadoutOffensive: `${TV}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${TV}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${TV}:loadoutSlotArmour`,
+         loadoutPerks: `${TV}:loadoutSlotPerks`
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1137` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1137) · [Before (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1137)

```diff
-         Ue: "bottom",
+         Rj: "bottom",
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1150) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1150)

```diff
-       return (Gk, Qk) => (null === kk || void 0 === kk ? void 0 : kk.kind) === Gk && kk.id === Qk ? mk : void 0
+       return (FV, kV) => (null === VV || void 0 === VV ? void 0 : VV.kind) === FV && VV.id === kV ? GV : void 0
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1173` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1173) · [Before (L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1173)

```diff
-       const [hk, ck] = kk(`${ik}:${mk}`, {
+       const [iV, lV] = VV(`${TV}:${GV}`, {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1192` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1192) · [Before (L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1192)

```diff
-       } = (0, jk.F)(), xk = mk.loadout, Hk = mk.open ? xk.loadoutWalkthrough.map((kk => ({
+       } = (0, XV.D)(), fV = GV.loadout, KV = GV.open ? fV.loadoutWalkthrough.map((VV => ({
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1212` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1212) · [Before (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1212)

```diff
-           kind: "Ue",
+           kind: "Rj",
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1220` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1220) · [Before (L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1220)

```diff
-           return `${kk.kind}:${kk.id}`
+           return `${VV.kind}:${VV.id}`
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1253-L1254` → after: `L1253-L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1253-L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1253-L1254) · [Before (L1253-L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1253-L1254)

```diff
-       } = (0, jk.F)(), Hk = (0, Qk.useRef)(mk);
-       return Hk.current = mk, (0, pm.w)("popup", Hk, hk), (0, Lk.jsxs)(lm.c, {
+       } = (0, XV.D)(), KV = (0, kV.useRef)(GV);
+       return KV.current = GV, (0, YG.v)("popup", KV, iV), (0, AV.jsxs)(gG.h, {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1268) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1268)

```diff
-             children: xk(`${ik}:operatorName`)
+             children: fV(`${TV}:operatorName`)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1271) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1271)

```diff
-             ariaLabel: xk(`${ik}:loadoutWalkthroughClose`),
+             ariaLabel: fV(`${TV}:loadoutWalkthroughClose`),
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1289` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1289) · [Before (L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1289)

```diff
-       } = (0, jk.F)();
+       } = (0, XV.D)();
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1292) · [Before (L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1292)

```diff
-         children: Qk(`${ik}:loadoutFree`)
+         children: kV(`${TV}:loadoutFree`)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1310-L1312` → after: `L1310-L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1310-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1310-L1312) · [Before (L1310-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1310-L1312)

```diff
-       loadoutStatFireRate: `${ik}:loadoutUnitPerMinute`,
-       loadoutStatReload: `${ik}:loadoutUnitSeconds`,
-       loadoutStatResupply: `${ik}:loadoutUnitSeconds`
+       loadoutStatFireRate: `${TV}:loadoutUnitPerMinute`,
+       loadoutStatReload: `${TV}:loadoutUnitSeconds`,
+       loadoutStatResupply: `${TV}:loadoutUnitSeconds`
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1316` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1316) · [Before (L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1316)

```diff
-       return "loadoutStatPotency" === kk.loadoutStatKind ? (0, km.D)(kk.loadoutStatValue) : String(kk.loadoutStatValue)
+       return "loadoutStatPotency" === VV.loadoutStatKind ? (0, QV.A)(VV.loadoutStatValue) : String(VV.loadoutStatValue)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1326) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1326)

```diff
-       } = (0, jk.F)(), hk = Gk.loadoutOptionTiers, ck = null === (mk = hk[0]) || void 0 === mk ? void 0 : mk.loadoutTierStats.map((kk => kk.loadoutStatKind));
+       } = (0, XV.D)(), iV = FV.loadoutOptionTiers, lV = null === (GV = iV[0]) || void 0 === GV ? void 0 : GV.loadoutTierStats.map((VV => VV.loadoutStatKind));
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1342-L1343` → after: `L1342-L1343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1342-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1342-L1343) · [Before (L1342-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1342-L1343)

```diff
-               children: Qk(`${ik}:loadoutTier`, {
-                 tier: (0, km.D)(mk + 1)
+               children: kV(`${TV}:loadoutTier`, {
+                 tier: (0, QV.A)(GV + 1)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1353) · [Before (L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1353)

```diff
-                 children: [Qk(`${ik}:${kk}`), mk && (0, Lk.jsx)("span", {
+                 children: [kV(`${TV}:${VV}`), GV && (0, AV.jsx)("span", {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1392` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1392) · [Before (L1392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1392)

```diff
-       } = (0, jk.F)(), xk = mk.loadout, Hk = hk.loadoutOptionOwnedTier, Jk = hk.loadoutOptionTiers.length, dk = Qk.loadoutSlotEquippedId === hk.loadoutOptionId, Zk = Hk < Jk ? hk.loadoutOptionTiers[Hk].loadoutTierCost : null, Mk = null !== Zk && Qm(xk, Zk), nk = hk.loadoutOptionI … [truncated]
+       } = (0, XV.D)(), fV = GV.loadout, KV = iV.loadoutOptionOwnedTier, yV = iV.loadoutOptionTiers.length, IV = kV.loadoutSlotEquippedId === iV.loadoutOptionId, dV = KV < yV ? iV.loadoutOptionTiers[KV].loadoutTierCost : null, MV = null !== dV && FG(fV, dV), LV = iV.loadoutOptionI … [truncated]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1397-L1398` → after: `L1397-L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1397-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1397-L1398) · [Before (L1397-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1397-L1398)

```diff
-           status: 0 === Hk ? ck(`${ik}:loadoutLocked`) : Jk > 1 ? ck(`${ik}:loadoutTier`, {
-             tier: (0, km.D)(Hk)
+           status: 0 === KV ? lV(`${TV}:loadoutLocked`) : yV > 1 ? lV(`${TV}:loadoutTier`, {
+             tier: (0, QV.A)(KV)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1415` → after: `L1415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1415) · [Before (L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1415)

```diff
-             }), (0, Lk.jsx)(ek.k, {
+             }), (0, AV.jsx)(jV.h, {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1420-L1421` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1420-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1420-L1421) · [Before (L1420-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1420-L1421)

```diff
-               children: 0 === Hk ? ck(`${ik}:loadoutUnlock`) : ck(`${ik}:loadoutUpgrade`, {
-                 tier: (0, km.D)(Hk + 1)
+               children: 0 === KV ? lV(`${TV}:loadoutUnlock`) : lV(`${TV}:loadoutUpgrade`, {
+                 tier: (0, QV.A)(KV + 1)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1426` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1426) · [Before (L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1426)

```diff
-             children: ck(`${ik}:loadoutMaxed`)
+             children: lV(`${TV}:loadoutMaxed`)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1432) · [Before (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1432)

```diff
-             children: ck(`${ik}:loadoutEquip`)
+             children: lV(`${TV}:loadoutEquip`)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1446` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1446) · [Before (L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1446)

```diff
-       } = (0, jk.F)(), ck = mk.loadout, xk = xm(ck), Hk = Qk.loadoutPerkId, Jk = Rm();
+       } = (0, XV.D)(), lV = GV.loadout, fV = lG(lV), KV = kV.loadoutPerkId, yV = tG();
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1451` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1451) · [Before (L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1451)

```diff
-           status: Qk.loadoutPerkOwned ? null : hk(`${ik}:loadoutLocked`),
+           status: kV.loadoutPerkOwned ? null : iV(`${TV}:loadoutLocked`),
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1465) · [Before (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1465)

```diff
-             }), (0, Lk.jsx)(ek.k, {
+             }), (0, AV.jsx)(jV.h, {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1470) · [Before (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1470)

```diff
-               children: hk(`${ik}:loadoutUnlock`)
+               children: iV(`${TV}:loadoutUnlock`)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1477) · [Before (L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1477)

```diff
-             children: hk(`${ik}:loadoutEquip`)
+             children: iV(`${TV}:loadoutEquip`)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1480-L1481` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1480-L1481) · [Before (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1480-L1481)

```diff
-             children: hk(`${ik}:loadoutSocketsFullHint`)
-           }), Qk.loadoutPerkEquipped && (0, Lk.jsx)(ek.ab, {
+             children: iV(`${TV}:loadoutSocketsFullHint`)
+           }), kV.loadoutPerkEquipped && (0, AV.jsx)(jV.W, {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1486) · [Before (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1486)

```diff
-             children: hk(`${ik}:loadoutUnequip`)
+             children: iV(`${TV}:loadoutUnequip`)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1502` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1502) · [Before (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1502)

```diff
-       } = (0, jk.F)();
+       } = (0, XV.D)();
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1515` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1515) · [Before (L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1515)

```diff
-           children: xk(`${ik}:loadoutEquippedBadge`)
+           children: fV(`${TV}:loadoutEquippedBadge`)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1557) · [Before (L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1557)

```diff
-       } = (0, jk.F)(), hk = mk.loadout, ck = Rm();
+       } = (0, XV.D)(), iV = GV.loadout, lV = tG();
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1560` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1560) · [Before (L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1560)

```diff
-         "aria-label": Qk(`${ik}:loadoutKit`),
+         "aria-label": kV(`${TV}:loadoutKit`),
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1584` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1584) · [Before (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1584)

```diff
-                 }), hk && (0, Lk.jsx)(mm.c, {
+                 }), iV && (0, AV.jsx)(VG.d, {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1608` → after: `L1608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1608) · [Before (L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1608)

```diff
-       } = (0, jk.F)(), hk = mk.loadout, ck = hk.loadoutPerks.filter((kk => kk.loadoutPerkEquipped)), xk = Rm();
+       } = (0, XV.D)(), iV = GV.loadout, lV = iV.loadoutPerks.filter((VV => VV.loadoutPerkEquipped)), fV = tG();
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1625` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1625) · [Before (L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1625)

```diff
-             children: Qk(`${ik}:loadoutPerkCount`, {
+             children: kV(`${TV}:loadoutPerkCount`, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1648) · [Before (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1648)

```diff
-                 children: Gk ? Gk.loadoutPerkName : Qk(`${ik}:loadoutPerkSocketEmpty`)
+                 children: FV ? FV.loadoutPerkName : kV(`${TV}:loadoutPerkSocketEmpty`)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1670) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1670)

```diff
-       } = (0, jk.F)();
+       } = (0, XV.D)();
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1682` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1682) · [Before (L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1682)

```diff
-           children: Zk(`${ik}:loadoutEquippedBadge`)
+           children: dV(`${TV}:loadoutEquippedBadge`)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1685-L1686` → after: `L1685-L1686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1685-L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1685-L1686) · [Before (L1685-L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1685-L1686)

```diff
-           children: Zk(`${ik}:loadoutLocked`)
-         }), !ck && (0, Lk.jsx)(mm.c, {
+           children: dV(`${TV}:loadoutLocked`)
+         }), !lV && (0, AV.jsx)(VG.d, {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1710)

```diff
-           buttonRef: hk("Ue", kk.loadoutPerkId),
+           buttonRef: iV("Rj", VV.loadoutPerkId),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1727` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1727) · [Before (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1727)

```diff
-           buttonRef: hk("Ue", kk.loadoutOptionId),
+           buttonRef: iV("Rj", VV.loadoutOptionId),
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1752` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1752) · [Before (L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1752)

```diff
-       const Gk = (0, Zk.k)(em, mk.getSnapshot()),
+       const FV = (0, dV.f)(LG, GV.getSnapshot()),
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1755` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1755) · [Before (L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1755)

```diff
-         } = (0, jk.F)();
+         } = (0, XV.D)();
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1764` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1764) · [Before (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1764)

```diff
-           title: Qk(`${ik}:loadoutTitle`),
+           title: kV(`${TV}:loadoutTitle`),
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1773-L1774` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1773-L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1773-L1774) · [Before (L1773-L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1773-L1774)

```diff
-               children: Qk(`${ik}:loadoutRadioBadge`)
-             }), null !== hk && Qk(`${ik}:${hk.loadoutNoticeKey}`, {
+               children: kV(`${TV}:loadoutRadioBadge`)
+             }), null !== iV && kV(`${TV}:${iV.loadoutNoticeKey}`, {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1776` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1776) · [Before (L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1776)

```diff
-               tier: (0, km.D)(hk.loadoutNoticeTier),
+               tier: (0, QV.A)(iV.loadoutNoticeTier),
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1828` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1828) · [Before (L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1828)

```diff
-           return kk.locatorEntryArmed === Gk ? kk : {
+           return VV.locatorEntryArmed === FV ? VV : {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1863` → after: `L1863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1863) · [Before (L1863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1863)

```diff
-         return (null !== (mk = Gk.find((kk => kk.locatorEntryArmed))) && void 0 !== mk ? mk : Gk[0]).locatorEntryId
+         return (null !== (GV = FV.find((VV => VV.locatorEntryArmed))) && void 0 !== GV ? GV : FV[0]).locatorEntryId
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1876-L1878` → after: `L1876-L1878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1876-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1876-L1878) · [Before (L1876-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1876-L1878)

```diff
-         locatorContained: `${ik}:locatorFlavourContained`,
-         locatorEncountered: `${ik}:locatorFlavourEncountered`,
-         locatorUnseen: `${ik}:locatorFlavourUnseen`
+         locatorContained: `${TV}:locatorFlavourContained`,
+         locatorEncountered: `${TV}:locatorFlavourEncountered`,
+         locatorUnseen: `${TV}:locatorFlavourUnseen`
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1882-L1883` → after: `L1882-L1883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1882-L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1882-L1883) · [Before (L1882-L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1882-L1883)

```diff
-         codexNormalOnly: `${ik}:locatorAttunedNormal`,
-         codexHardOnly: `${ik}:locatorAttunedHard`
+         codexNormalOnly: `${TV}:locatorAttunedNormal`,
+         codexHardOnly: `${TV}:locatorAttunedHard`
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1907` → after: `L1907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1907) · [Before (L1907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1907)

```diff
-       } = (0, jk.F)();
+       } = (0, XV.D)();
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1910` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1910) · [Before (L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1910)

```diff
-         children: Gk(`${ik}:locatorArmedBadge`)
+         children: FV(`${TV}:locatorArmedBadge`)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1913` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1913) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1913)

```diff
-         children: Gk(`${ik}:locatorOwnedBadge`)
+         children: FV(`${TV}:locatorOwnedBadge`)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1939) · [Before (L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1939)

```diff
-       } = (0, jk.F)(), ck = Qk.locatorEntryId, xk = mk.locators.locatorEntries.find((kk => kk.locatorEntryArmed && kk !== Qk));
+       } = (0, XV.D)(), lV = kV.locatorEntryId, fV = GV.locators.locatorEntries.find((VV => VV.locatorEntryArmed && VV !== kV));
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1942) · [Before (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1942)

```diff
-         children: [Qk.locatorEntryArmed && (0, Lk.jsx)(ek.ab, {
+         children: [kV.locatorEntryArmed && (0, AV.jsx)(jV.W, {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1947` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1947) · [Before (L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1947)

```diff
-           children: hk(`${ik}:locatorDisarm`)
+           children: iV(`${TV}:locatorDisarm`)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1953) · [Before (L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1953)

```diff
-           children: hk(`${ik}:locatorArm`)
+           children: iV(`${TV}:locatorArm`)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1959` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1959) · [Before (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1959)

```diff
-           }), (0, Lk.jsx)(ek.k, {
+           }), (0, AV.jsx)(jV.h, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1964) · [Before (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1964)

```diff
-             children: hk(`${ik}:locatorBuy`)
+             children: iV(`${TV}:locatorBuy`)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1968) · [Before (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1968)

```diff
-           children: hk(`${ik}:locatorReplacesHint`, {
+           children: iV(`${TV}:locatorReplacesHint`, {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1995` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1995) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1995)

```diff
-       } = (0, jk.F)(), ck = rm[Qk.locatorEntryDifficulty];
+       } = (0, XV.D)(), lV = zG[kV.locatorEntryDifficulty];
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2006) · [Before (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2006)

```diff
-             name: hk(`${ik}:locatorName`, {
+             name: iV(`${TV}:locatorName`, {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2014` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2014) · [Before (L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2014)

```diff
-             children: hk(Qk.locatorEntryArmed ? `${ik}:locatorFlavourArmed` : fm[Qk.locatorEntryStanding])
+             children: iV(kV.locatorEntryArmed ? `${TV}:locatorFlavourArmed` : NG[kV.locatorEntryStanding])
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2020` → after: `L2020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2020) · [Before (L2020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2020)

```diff
-             children: hk(`${ik}:locatorUsage`)
+             children: iV(`${TV}:locatorUsage`)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2034` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2034) · [Before (L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2034)

```diff
-       const Gk = (0, Zk.k)(ym, mk.getSnapshot()),
+       const FV = (0, dV.f)(xG, GV.getSnapshot()),
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2037)

```diff
-         } = (0, jk.F)(),
+         } = (0, XV.D)(),
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2045` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2045) · [Before (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2045)

```diff
-         title: Qk(`${ik}:locatorTitle`),
+         title: kV(`${TV}:locatorTitle`),
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2055-L2056` → after: `L2055-L2056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2055-L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2055-L2056) · [Before (L2055-L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2055-L2056)

```diff
-             children: Qk(`${ik}:locatorKeeperName`)
-           }), null !== xk && Qk(`${ik}:${xk.locatorNoticeKey}`, {
+             children: kV(`${TV}:locatorKeeperName`)
+           }), null !== fV && kV(`${TV}:${fV.locatorNoticeKey}`, {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2107` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2107) · [Before (L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2107)

```diff
-     var HG = Gk(45253);
+     var lF = FV(45286);
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2118` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2118) · [Before (L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2118)

```diff
-         }), HG.c), this.sendMessageToServer(kk), this.notify(), !0)
+         }), lF.b), this.sendMessageToServer(VV), this.notify(), !0)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2135` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2135) · [Before (L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2135)

```diff
-     var dG = Gk(65726);
+     var KF = FV(65585);
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2154) · [Before (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2154)

```diff
-           (0, Hk.E)()
+           (0, KV.C)()
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2157` → after: `L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2157) · [Before (L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2157)

```diff
-           kk && (0, Hk.r)()
+           VV && (0, KV.o)()
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2163` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2163) · [Before (L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2163)

```diff
-           xk.l.Ij(em, kk, !0)
+           fV.i.wX(LG, VV, !0)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2166` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2166) · [Before (L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2166)

```diff
-           xk.l.Ij(Kk, kk, !0)
+           fV.i.wX(rV, VV, !0)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2169` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2169) · [Before (L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2169)

```diff
-           xk.l.Ij(ym, kk, !0)
+           fV.i.wX(xG, VV, !0)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2174` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2174) · [Before (L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2174)

```diff
-           kk = mk, Gk = (0, Hk.S)(null, {
+           VV = GV, FV = (0, KV.Q)(null, {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2186` → after: `L2186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2186) · [Before (L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2186)

```diff
-           "containmentLoadout" === kk ? nk.fj(mk) : "containmentLoadoutClose" === kk ? nk.isOpen() && (nk.close(), (0, Hk.p)()) : "containmentCodex" === kk ? ek.fj(mk) : "containmentLocator" === kk && Xk.fj(mk)
+           "containmentLoadout" === VV ? LV.WX(GV) : "containmentLoadoutClose" === VV ? LV.isOpen() && (LV.close(), (0, KV.m)()) : "containmentCodex" === VV ? jV.WX(GV) : "containmentLocator" === VV && RV.WX(GV)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2188-L2189` → after: `L2188-L2189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2188-L2189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2188-L2189) · [Before (L2188-L2189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2188-L2189)

```diff
-         kM: () => {
-           mk || hk.b.get("loadingOverlayVisible") || (mk = !0, kk.sendMessageToServer("containmentEntered", null))
+         PX: () => {
+           GV || iV.e.get("loadingOverlayVisible") || (GV = !0, VV.sendMessageToServer("containmentEntered", null))
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2200` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2200) · [Before (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2200)

```diff
-   38899: (kk, mk, Gk) => {
+   39031: (VV, GV, FV) => {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2202-L2206` → after: `L2202-L2207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2202-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2202-L2207) · [Before (L2202-L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2202-L2206)

```diff
-       B: () => Yk,
-       E: () => Ok,
-       G: () => wk,
-       K: () => Kk,
-       c: () => Jk,
+       D: () => TV,
+       F: () => JV,
+       I: () => EV,
+       L: () => uV,
+       O: () => UV,
+       Q: () => rV,
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2210-L2212` → after: `L2211-L2212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2211-L2212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2211-L2212) · [Before (L2210-L2212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2210-L2212)

```diff
-       o: () => Ik,
-       p: () => Rk,
-       s: () => Dk,
+       n: () => CV,
+       r: () => cV,
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2217` → after: `L2217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2217) · [Before (L2217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2217)

```diff
-     var Qk = Gk(39);
+     var kV = FV(36);
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2259` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2259) · [Before (L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2259)

```diff
-           ..."object" === typeof kk && null !== kk ? kk : {}
+           ..."object" === typeof VV && null !== VV ? VV : {}
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2274` → after: `L2274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2274) · [Before (L2274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2274)

```diff
-       return "docsOverview" === kk ? ck : "aiHelperOverview" === kk ? xk : nk ? hk[nk] : []
+       return "docsOverview" === VV ? lV : "aiHelperOverview" === VV ? fV : LV ? iV[LV] : []
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2288` → after: `L2288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2288) · [Before (L2288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2288)

```diff
-           return Uk ? Uk.name === kk : "welcome" === kk
+           return eV ? eV.name === VV : "welcome" === VV
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2297` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2297) · [Before (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2297)

```diff
-       return null !== (mk = Rk(kk).find((mk => ik(kk, mk)))) && void 0 !== mk ? mk : null
+       return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2349` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2349) · [Before (L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2349)

```diff
-       const Gk = mk ? kk : nk === kk ? null : nk;
+       const FV = GV ? VV : LV === VV ? null : LV;
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2363` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2363) · [Before (L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2363)

```diff
-   65610: (kk, mk, Gk) => {
+   65452: (VV, GV, FV) => {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2366` → after: `L2366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2366) · [Before (L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2366)

```diff
-   65612: (kk, mk, Gk) => {
+   65461: (VV, GV, FV) => {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2369` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2369) · [Before (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2369)

```diff
-   65618: (kk, mk, Gk) => {
+   65467: (VV, GV, FV) => {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2372` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2372) · [Before (L2372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2372)

```diff
-   65623: (kk, mk, Gk) => {
+   65472: (VV, GV, FV) => {
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2375` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2375) · [Before (L2375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2375)

```diff
-   65630: (kk, mk, Gk) => {
+   65476: (VV, GV, FV) => {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2378) · [Before (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2378)

```diff
-   65638: (kk, mk, Gk) => {
+   65478: (VV, GV, FV) => {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2381` → after: `L2381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2381) · [Before (L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2381)

```diff
-   65642: (kk, mk, Gk) => {
+   65484: (VV, GV, FV) => {
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2384` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2384) · [Before (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2384)

```diff
-   65648: (kk, mk, Gk) => {
+   65489: (VV, GV, FV) => {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2387) · [Before (L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2387)

```diff
-   65653: (kk, mk, Gk) => {
+   65497: (VV, GV, FV) => {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2390` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2390) · [Before (L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2390)

```diff
-   65658: (kk, mk, Gk) => {
+   65505: (VV, GV, FV) => {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2393` → after: `L2393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2393) · [Before (L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2393)

```diff
-   65661: (kk, mk, Gk) => {
+   65512: (VV, GV, FV) => {
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2396` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2396) · [Before (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2396)

```diff
-   65666: (kk, mk, Gk) => {
+   65517: (VV, GV, FV) => {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2399` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2399) · [Before (L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2399)

```diff
-   65671: (kk, mk, Gk) => {
+   65522: (VV, GV, FV) => {
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2402) · [Before (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2402)

```diff
-   65675: (kk, mk, Gk) => {
+   65524: (VV, GV, FV) => {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2405` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2405) · [Before (L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2405)

```diff
-   65678: (kk, mk, Gk) => {
+   65531: (VV, GV, FV) => {
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2408` → after: `L2408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2408) · [Before (L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2408)

```diff
-   65686: (kk, mk, Gk) => {
+   65538: (VV, GV, FV) => {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2411` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2411) · [Before (L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2411)

```diff
-   65688: (kk, mk, Gk) => {
+   65544: (VV, GV, FV) => {
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2414` → after: `L2414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2414) · [Before (L2414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2414)

```diff
-   65691: (kk, mk, Gk) => {
+   65550: (VV, GV, FV) => {
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2417` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2417) · [Before (L2417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2417)

```diff
-   65700: (kk, mk, Gk) => {
+   65556: (VV, GV, FV) => {
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2420` → after: `L2420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2420) · [Before (L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2420)

```diff
-   65706: (kk, mk, Gk) => {
+   65565: (VV, GV, FV) => {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2423` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2423) · [Before (L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2423)

```diff
-   65709: (kk, mk, Gk) => {
+   65573: (VV, GV, FV) => {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2426` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2426) · [Before (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2426)

```diff
-   65715: (kk, mk, Gk) => {
+   65577: (VV, GV, FV) => {
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R2429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2429) · [Before (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2429)

```diff
-   65726: kk => {
+   65585: VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-53d3f1a139dcb86494bda2e385afa80f4d0a709a1d3aba17771b42f706bdd9a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-53d3f1a139dcb86494bda2e385afa80f4d0a709a1d3aba17771b42f706bdd9a6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-53d3f1a139dcb86494bda2e385afa80f4d0a709a1d3aba17771b42f706bdd9a6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4)

```diff
-   65734: (kk, mk, Gk) => {
+   65592: (VV, GV, FV) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e659a2823eafcce15a3c5a4cc4dcd3ce30e18d91e7504221a3d494c3555b387a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e659a2823eafcce15a3c5a4cc4dcd3ce30e18d91e7504221a3d494c3555b387aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e659a2823eafcce15a3c5a4cc4dcd3ce30e18d91e7504221a3d494c3555b387a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4)

```diff
-   65737: (kk, mk, Gk) => {
+   65601: (VV, GV, FV) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (125 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4)

```diff
-   42350: (kk, mk, Gk) => {
+   42367: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L7)

```diff
-       g: () => lk,
+       f: () => YV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L9-L10` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L9) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L9-L10)

```diff
-       j: () => qk,
-       l: () => Mk,
+       m: () => oV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L11-L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L12)

```diff
-       q: () => gk
+       q: () => wV,
+       t: () => gV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22)

```diff
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
-       Jk = Gk(6615),
-       dk = Gk(68),
-       Zk = Gk(87),
-       jk = Gk(1322);
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26-L27)

```diff
-       return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
-         children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37)

```diff
-       (0, Hk.k)(hk.f, (0, hk.D)());
-       const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L41)

```diff
-       }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L51)

```diff
-       return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
+       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61)

```diff
-         id: `clientGameHud-${mk}`,
+         id: `clientGameHud-${GV}`,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69)

```diff
-       return (0, Jk.i)(Xk(kk))
+       return (0, yV.f)(RV(VV))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L80)

```diff
-     const pk = new Jk.e;
+     const wV = new yV.b;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83)

```diff
-       const kk = (0, Jk.i)(pk);
+       const VV = (0, yV.f)(wV);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87)

```diff
-           "--top-hud-floor": `${kk}px`
+           "--top-hud-floor": `${VV}px`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95)

```diff
-   39111: (kk, mk, Gk) => {
+   39246: (VV, GV, FV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L97)

```diff
-       d: () => ck
+       b: () => lV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99-L100) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99-L100)

```diff
-     var Qk = Gk(6957),
-       hk = Gk(6946);
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111)

```diff
-       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L114)

```diff
-   13034: (kk, mk, Gk) => {
+   42374: (VV, GV, FV) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L287` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L117-L118) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L287)

```diff
-       g: () => ck
+       f: () => iV,
+       j: () => lV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L289` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L120) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L289)

```diff
-     var Qk = Gk(68);
+     var kV = FV(76);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L300` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L131) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L300)

```diff
-       return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
+       return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L309` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L140) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L309)

```diff
-           Gk((mk => (null === mk || void 0 === mk ? void 0 : mk.endsAt) === kk && mk.value === Qk ? mk : {
+           FV((GV => (null === GV || void 0 === GV ? void 0 : GV.endsAt) === VV && GV.value === kV ? GV : {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L328` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L159) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L328)

```diff
-   42393: (kk, mk, Gk) => {
+   42394: (VV, GV, FV) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L330` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L161) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L330)

```diff
-       c: () => hk
+       d: () => iV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L357` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L188) · [Before (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L357)

```diff
-   12767: (kk, mk, Gk) => {
+   12809: (VV, GV, FV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L359-L360` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L190-L191) · [Before (L359-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L359-L360)

```diff
-       e: () => ck,
-       g: () => hk
+       d: () => lV,
+       h: () => iV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L377` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L208) · [Before (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L377)

```diff
-   65756: (kk, mk, Gk) => {
+   65628: (VV, GV, FV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L383` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L214) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L383)

```diff
-       } = Gk, xk = null !== (Qk = kk.text) && void 0 !== Qk ? Qk : kk, Hk = (xk.x / 100 - .5) * hk, Jk = (xk.y / 100 - .5) * ck, dk = hk / 2 - mk.x;
+       } = FV, fV = null !== (kV = VV.text) && void 0 !== kV ? kV : VV, KV = (fV.x / 100 - .5) * iV, yV = (fV.y / 100 - .5) * lV, IV = iV / 2 - GV.x;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L388` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L219) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L388)

```diff
-       const Zk = Math.min(0 === Hk ? 1 / 0 : dk / Math.abs(Hk), Jk > 0 ? (ck / 2 - mk.bottom) / Jk : Jk < 0 ? (mk.top - ck / 2) / Jk : 1 / 0);
+       const dV = Math.min(0 === KV ? 1 / 0 : IV / Math.abs(KV), yV > 0 ? (lV / 2 - GV.bottom) / yV : yV < 0 ? (GV.top - lV / 2) / yV : 1 / 0);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L398` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L229) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L398)

```diff
-       e: () => Qk
+       c: () => kV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L401` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L232) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L401)

```diff
-   65416: (kk, mk, Gk) => {
+   65278: (VV, GV, FV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L403` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L234) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L403)

```diff
-       d: () => hk
+       e: () => iV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L409` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L240) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L409)

```diff
-       return 0 !== mk && Math.abs(Gk - mk) < Qk ? mk : Gk
+       return 0 !== GV && Math.abs(FV - GV) < kV ? GV : FV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L412` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L243) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L412)

```diff
-   65754: (kk, mk, Gk) => {
+   65625: (VV, GV, FV) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L414` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L245) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L414)

```diff
-       d: () => Jk
+       b: () => yV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L416-L420` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L247-L251) · [Before (L416-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L416-L420)

```diff
-     var Qk = Gk(42393),
-       hk = Gk(1424),
-       ck = Gk(1480),
-       xk = Gk(65519),
-       Hk = Gk(65756);
+     var kV = FV(42394),
+       iV = FV(1565),
+       lV = FV(1623),
+       fV = FV(65374),
+       KV = FV(65628);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L427` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L258) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L427)

```diff
-         }, this.render = null, this.Xe = !1, this.Aq = () => {
+         }, this.render = null, this.jj = !1, this.vY = () => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L432` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L263) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L432)

```diff
-         }, window.addEventListener("resize", this.Aq), null === (Gk = window.visualViewport) || void 0 === Gk || Gk.addEventListener("resize", this.Aq)
+         }, window.addEventListener("resize", this.vY), null === (FV = window.visualViewport) || void 0 === FV || FV.addEventListener("resize", this.vY)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L439` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L270) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L439)

```diff
-           null === (Qk = this.markers.get(kk)) || void 0 === Qk || Qk.stopObserving(), this.markers.delete(kk), mk && !this.Xe ? (this.markers.set(kk, this.mount(mk)), this.refs.set(kk, Gk)) : this.refs.delete(kk)
+           null === (kV = this.markers.get(VV)) || void 0 === kV || kV.stopObserving(), this.markers.delete(VV), GV && !this.jj ? (this.markers.set(VV, this.mount(GV)), this.refs.set(VV, FV)) : this.refs.delete(VV)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L451` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L282) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L451)

```diff
-         ck && (ck.target ??= [0, 0, 0], ck.target[0] = mk, ck.target[1] = Gk, ck.target[2] = Qk, this.place(ck), this.LQ(ck, hk && Math.hypot(mk - hk[0], Gk - hk[1], Qk - hk[2])))
+         lV && (lV.target ??= [0, 0, 0], lV.target[0] = GV, lV.target[1] = FV, lV.target[2] = kV, this.place(lV), this.Gf(lV, iV && Math.hypot(GV - iV[0], FV - iV[1], kV - iV[2])))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L459` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L459)

```diff
-         this.Xe = !0, window.removeEventListener("resize", this.Aq), null === (kk = window.visualViewport) || void 0 === kk || kk.removeEventListener("resize", this.Aq);
+         this.jj = !0, window.removeEventListener("resize", this.vY), null === (VV = window.visualViewport) || void 0 === VV || VV.removeEventListener("resize", this.vY);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L476-L477` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L307-L308) · [Before (L476-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L476-L477)

```diff
-           Jk = null !== ck && void 0 !== ck ? ck : mk.projectWorldPosToScreenPos(kk.target),
-           dk = (0, Hk.e)({
+           yV = null !== lV && void 0 !== lV ? lV : GV.projectWorldPosToScreenPos(VV.target),
+           IV = (0, KV.c)({
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L482` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L313) · [Before (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L482)

```diff
-         (0, xk.d)(kk.root, Math.round(100 * dk.x) / 100, Math.round(100 * dk.y) / 100)
+         (0, fV.e)(VV.root, Math.round(100 * IV.x) / 100, Math.round(100 * IV.y) / 100)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L487` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L318) · [Before (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L487)

```diff
-         (null === kk.metres || (0, Qk.c)(mk, kk.metres, kk.metresShownAt)) && (kk.metres = Math.round(mk), kk.metresShownAt = Gk, kk.distance.textContent = (0, hk.y)(ck.e.get().getCurrentLanguageCode(), this.distanceKey, {
+         (null === VV.metres || (0, kV.d)(GV, VV.metres, VV.metresShownAt)) && (VV.metres = Math.round(GV), VV.metresShownAt = FV, VV.distance.textContent = (0, iV.A)(lV.f.get().getCurrentLanguageCode(), this.distanceKey, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L522` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L353) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L522)

```diff
-   65740: (kk, mk, Gk) => {
+   65606: (VV, GV, FV) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L527-L532` → after: `L358-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L358-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358-L363) · [Before (L527-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L527-L532)

```diff
-     var hk = Gk(68),
-       ck = Gk(4287),
-       xk = Gk(65743),
-       Hk = Gk(9752),
-       Jk = Gk(42366),
-       dk = Gk(2300),
+     var iV = FV(76),
+       lV = FV(4327),
+       fV = FV(65613),
+       KV = FV(9791),
+       yV = FV(42376),
+       IV = FV(2423),
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L627` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L458) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L627)

```diff
-         for (let xk = 0; xk < 4; xk++) Gk.push((hk = xk * mk + .35, ck = (xk + 1) * mk - .35, Xk(`M${Mk+(Qk=6+kk)*Math.cos(hk)} ${Mk+Qk*Math.sin(hk)} A${Qk} ${Qk} 0 0 1 ${Mk+Qk*Math.cos(ck)} ${Mk+Qk*Math.sin(ck)}`, 2)));
+         for (let fV = 0; fV < 4; fV++) FV.push((iV = fV * GV + .35, lV = (fV + 1) * GV - .35, RV(`M${MV+(kV=6+VV)*Math.cos(iV)} ${MV+kV*Math.sin(iV)} A${kV} ${kV} 0 0 1 ${MV+kV*Math.cos(lV)} ${MV+kV*Math.sin(lV)}`, 2)));
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L632` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L463) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L632)

```diff
-       marksman: kk => [Xk(`M${26-kk/2} ${39+kk/2} L32 33 L${38+kk/2} ${39+kk/2}`, 2), nk(14 - kk, Mk, 24 - kk, Mk, 1.5), nk(40 + kk, Mk, 50 + kk, Mk, 1.5), nk(14 - kk, 30, 14 - kk, 34, 1.5), nk(50 + kk, 30, 50 + kk, 34, 1.5)],
+       marksman: VV => [RV(`M${26-VV/2} ${39+VV/2} L32 33 L${38+VV/2} ${39+VV/2}`, 2), LV(14 - VV, MV, 24 - VV, MV, 1.5), LV(40 + VV, MV, 50 + VV, MV, 1.5), LV(14 - VV, 30, 14 - VV, 34, 1.5), LV(50 + VV, 30, 50 + VV, 34, 1.5)],
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L641` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L472) · [Before (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L641)

```diff
-           ]) Gk.push(Xk(`M${Mk+Qk*mk} ${Mk+hk*(mk-5)} L${Mk+Qk*mk} ${Mk+hk*mk} L${Mk+Qk*(mk-5)} ${Mk+hk*mk}`, 2));
+           ]) FV.push(RV(`M${MV+kV*GV} ${MV+iV*(GV-5)} L${MV+kV*GV} ${MV+iV*GV} L${MV+kV*(GV-5)} ${MV+iV*GV}`, 2));
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L654-L656` → after: `L485-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L485-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L485-L487) · [Before (L654-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L654-L656)

```diff
-       } = kk, hk = `<${mk}`;
-       for (const [ck, xk] of Object.entries(Gk)) hk += ` ${ck}="${xk}"`;
-       return void 0 === Qk ? `${hk}/>` : `${hk}>${Qk}</${mk}>`
+       } = VV, iV = `<${GV}`;
+       for (const [lV, fV] of Object.entries(FV)) iV += ` ${lV}="${fV}"`;
+       return void 0 === kV ? `${iV}/>` : `${iV}>${kV}</${GV}>`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L664` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L495) · [Before (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L664)

```diff
-         }, this.tokens = [Zk.l.subscribe("aimingOverlay", (kk => {
+         }, this.tokens = [dV.i.subscribe("aimingOverlay", (VV => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L666` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L497) · [Before (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L666)

```diff
-         })), Zk.l.subscribe("mouseState", (kk => {
+         })), dV.i.subscribe("mouseState", (VV => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L681` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L512) · [Before (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L681)

```diff
-         } = this, ck = hk.isAlive(this.localPlayerId) && null !== (Gk = null === (Qk = hk.zK(this.localPlayerId)) || void 0 === Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : null, xk = (Hk = ck) && jk[Hk] || null;
+         } = this, lV = iV.isAlive(this.localPlayerId) && null !== (FV = null === (kV = iV.uE(this.localPlayerId)) || void 0 === kV ? void 0 : kV.name) && void 0 !== FV ? FV : null, fV = (KV = lV) && XV[KV] || null;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L691` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L522) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L691)

```diff
-           nk = null !== Jk && void 0 !== Jk ? Jk : 0;
+           LV = null !== yV && void 0 !== yV ? yV : 0;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L697` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L528) · [Before (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L697)

```diff
-         for (const kk of this.tokens) Zk.l.unsubscribe(kk);
+         for (const VV of this.tokens) dV.i.unsubscribe(VV);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L703-L704` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L534-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L534-L535) · [Before (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L703-L704)

```diff
-           return `<svg viewBox="0 0 64 64">${lk[kk](mk).map(pk).join("")}</svg>`
-         }(kk, mk), this.shapes = Array.from(null !== (Gk = null === (Qk = this.element.firstElementChild) || void 0 === Qk ? void 0 : Qk.children) && void 0 !== Gk ? Gk : [])) : mk !== this.drawnGap && (this.drawnGap = mk, function(kk, mk, Gk) {
+           return `<svg viewBox="0 0 64 64">${YV[VV](GV).map(wV).join("")}</svg>`
+         }(VV, GV), this.shapes = Array.from(null !== (FV = null === (kV = this.element.firstElementChild) || void 0 === kV ? void 0 : kV.children) && void 0 !== FV ? FV : [])) : GV !== this.drawnGap && (this.drawnGap = GV, function(VV, GV, FV) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L718` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L549) · [Before (L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L718)

```diff
-         const Gk = kk * Hk.c / 2;
+         const FV = VV * KV.e / 2;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L729` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L560) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L729)

```diff
-     var Ck = Gk(1291),
+     var OV = FV(1414),
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L731-L737` → after: `L562-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L562-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L562-L568) · [Before (L731-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L731-L737)

```diff
-       Pk = Gk(42350),
-       Lk = Gk(13034),
-       ik = Gk(1424),
-       Ik = Gk(1905),
-       Tk = Gk(42359),
-       vk = Gk(65752),
-       Sk = Gk(65416);
+       qV = FV(42367),
+       AV = FV(6669),
+       TV = FV(1565),
+       cV = FV(1966),
+       pV = FV(42374),
+       aV = FV(65618),
+       BV = FV(65278);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L754` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L585) · [Before (L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L754)

```diff
-         this.wire = kk, Zk.l.Ij(uk, kk, !0)
+         this.wire = VV, dV.i.wX(mV, VV, !0)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L757` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L588) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L757)

```diff
-         const mk = "scoreboard" === kk[0] ? (0, Sk.d)(kk[5], this.scoreboard.endsAt) : 0;
+         const GV = "scoreboard" === VV[0] ? (0, BV.e)(VV[5], this.scoreboard.endsAt) : 0;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L761` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L592) · [Before (L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L761)

```diff
-         }, Zk.l.Ij(Dk, this.scoreboard, !0)
+         }, dV.i.wX(DV, this.scoreboard, !0)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L764` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L595) · [Before (L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L764)

```diff
-     var wk = Gk(1322);
+     var UV = FV(1444);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L777` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L608) · [Before (L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L777)

```diff
-         className: Rk()(mk, `Owner-${hk||"None"}`, `Leader-${xk||"None"}`, {
+         className: tV()(GV, `Owner-${iV||"None"}`, `Leader-${fV||"None"}`, {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L787` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L618) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L787)

```diff
-             width: `${ck}%`
+             width: `${lV}%`
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L799` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L630) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L799)

```diff
-         } = (0, ik.F)();
+         } = (0, TV.D)();
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L813` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L644) · [Before (L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L813)

```diff
-                   className: Rk()("FrontlinePointMarkerHomeTurf", `Team-${hk}`),
+                   className: tV()("FrontlinePointMarkerHomeTurf", `Team-${iV}`),
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L846-L847` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L677-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L677-L678) · [Before (L846-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L846-L847)

```diff
-       const ck = (0, Ik.k)(uk, mk.getWire()),
-         xk = (0, Ik.k)(Dk, mk.getScoreboard());
+       const lV = (0, cV.f)(mV, GV.getWire()),
+         fV = (0, cV.f)(DV, GV.getScoreboard());
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L849` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L680) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L849)

```diff
-         children: [(0, wk.jsx)(vk.e, {
+         children: [(0, UV.jsx)(aV.c, {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L859` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L690) · [Before (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L859)

```diff
-         }), (0, wk.jsx)(Pk.g, {
+         }), (0, UV.jsx)(qV.f, {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L872` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L703) · [Before (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L872)

```diff
-         } = (0, ik.F)();
+         } = (0, TV.D)();
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L876` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L707) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L876)

```diff
-             className: Rk()("FrontlinePlate", `Status-${Qk}`, `Leader-${ck||"None"}`),
+             className: tV()("FrontlinePlate", `Status-${kV}`, `Leader-${lV||"None"}`),
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L910` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L741) · [Before (L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L910)

```diff
-             className: Rk()("FrontlinePlate", "FrontlineAlert", `Tone-${hk}`),
+             className: tV()("FrontlinePlate", "FrontlineAlert", `Tone-${iV}`),
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L928` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L759) · [Before (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L928)

```diff
-         } = (0, ik.F)(), Qk = (0, hk.useRef)(null), ck = function(kk, mk) {
+         } = (0, TV.D)(), kV = (0, iV.useRef)(null), lV = function(VV, GV) {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L933-L934` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L764-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L764-L765) · [Before (L933-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L933-L934)

```diff
-             const Gk = document.querySelector(Lk.y),
-               hk = document.querySelector(`.${Lk.A}`),
+             const FV = document.querySelector(AV.s),
+               iV = document.querySelector(`.${AV.w}`),
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L939` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L770) · [Before (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L939)

```diff
-                   Hk = mk.getBoundingClientRect().width - 2 * (null !== (kk = null === ck || void 0 === ck ? void 0 : ck.getBoundingClientRect().width) && void 0 !== kk ? kk : 0),
+                   KV = GV.getBoundingClientRect().width - 2 * (null !== (VV = null === lV || void 0 === lV ? void 0 : lV.getBoundingClientRect().width) && void 0 !== VV ? VV : 0),
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L943` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L774) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L943)

```diff
-                   Mk = Math.min(Jk - Zk, jk - Jk) - Lk.t - Hk / 2,
+                   MV = Math.min(yV - dV, XV - yV) - AV.n - KV / 2,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L945-L946` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L776-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L776-L777) · [Before (L945-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L945-L946)

```diff
-                   ek = nk ? (window.innerWidth - Hk) / 2 - Lk.t : Mk;
-                 mk.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(ek,14*xk)))}px`), Qk(nk)
+                   jV = LV ? (window.innerWidth - KV) / 2 - AV.n : MV;
+                 GV.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(jV,14*fV)))}px`), kV(LV)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1005` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L836) · [Before (L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1005)

```diff
-       } = (0, ik.F)(), xk = String(Gk).padStart(3, "0"), Hk = xk.search(/[1-9]/), Jk = -1 === Hk ? xk : xk.slice(0, Hk), dk = Math.min(20, Math.floor(Gk / Qk * 20));
+       } = (0, TV.D)(), fV = String(FV).padStart(3, "0"), KV = fV.search(/[1-9]/), yV = -1 === KV ? fV : fV.slice(0, KV), IV = Math.min(20, Math.floor(FV / kV * 20));
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1007` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L838) · [Before (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1007)

```diff
-         className: Rk()("FrontlineTeamScore", hk, `Team-${mk}`),
+         className: tV()("FrontlineTeamScore", iV, `Team-${GV}`),
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1048` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L879) · [Before (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1048)

```diff
-       const Gk = (0, Tk.g)(mk);
+       const FV = (0, pV.j)(GV);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1053` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L884) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1053)

```diff
-         children: (0, Tk.c)(Gk)
+         children: (0, pV.d)(FV)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1066` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L897) · [Before (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1066)

```diff
-     var yk = Gk(65754);
+     var sV = FV(65625);
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1069` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L900) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1069)

```diff
-         this.hud = kk, this.points = new yk.d({
+         this.hud = VV, this.points = new sV.b({
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1081-L1082` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L912-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L912-L913) · [Before (L1081-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1081-L1082)

```diff
-     var fk = Gk(9513),
-       rk = Gk(4529);
+     var zV = FV(9567),
+       bV = FV(4589);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1101` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L932) · [Before (L1101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1101)

```diff
-         }, Zk.l.Ij(sk, this.view, !0)
+         }, dV.i.wX(hV, this.view, !0)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1104-L1105` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L935-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L935-L936) · [Before (L1104-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1104-L1105)

```diff
-     var mm = Gk(3973);
-     const Gm = (0, hk.lazy)((() => (0, rk.b)(Promise.all([Gk.e(321), Gk.e(290)]).then((() => Gk(68007))), (kk => kk.FrontlineMvpLineup)))),
+     var VG = FV(4037);
+     const GG = (0, iV.lazy)((() => (0, bV.c)(Promise.all([FV.e(320), FV.e(289)]).then((() => FV(67917))), (VV => VV.FrontlineMvpLineup)))),
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1119-L1120` → after: `L950-L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L950-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L950-L951) · [Before (L1119-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1119-L1120)

```diff
-       const Gk = (0, Ik.k)(sk, mk.getView()),
-         Qk = (0, Tk.d)(Gk.endsAt);
+       const FV = (0, cV.f)(hV, GV.getView()),
+         kV = (0, pV.f)(FV.endsAt);
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1133-L1134` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L964-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L964-L965) · [Before (L1133-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1133-L1134)

```diff
-       } = (0, ik.F)();
-       (0, hk.useEffect)((() => (0, mm.g)()), []);
+       } = (0, TV.D)();
+       (0, iV.useEffect)((() => (0, VG.d)()), []);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1148` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L979) · [Before (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1148)

```diff
-         className: Rk()("FrontlineRoundEnd", `Result-${xk}`),
+         className: tV()("FrontlineRoundEnd", `Result-${fV}`),
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1162` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L993) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1162)

```diff
-             }), (ek = ck(cm[xk]), /\p{Script=Arabic}/u.test(ek) ? [ek] : (0, fk.c)(ek)).map(((kk, mk) => (0, wk.jsx)("span", {
+             }), (jV = lV(iG[fV]), /\p{Script=Arabic}/u.test(jV) ? [jV] : (0, zV.d)(jV)).map(((VV, GV) => (0, UV.jsx)("span", {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1217-L1218` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1048-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1048-L1049) · [Before (L1217-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1217-L1218)

```diff
-       } = (0, ik.F)(), [hk, ck, xk, Hk, Jk] = mk, [dk, Zk] = Qk(function(kk, mk) {
-         return 1 === mk && "damage" !== kk ? `frontlineRoundEnd:${kk}One` : `frontlineRoundEnd:${kk}`
+       } = (0, TV.D)(), [iV, lV, fV, KV, yV] = GV, [IV, dV] = kV(function(VV, GV) {
+         return 1 === GV && "damage" !== VV ? `frontlineRoundEnd:${VV}One` : `frontlineRoundEnd:${VV}`
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1224` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1055) · [Before (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1224)

```diff
-         className: Rk()("FrontlineMvpCard", `Place-${Gk+1}`, `Team-${ck}`),
+         className: tV()("FrontlineMvpCard", `Place-${FV+1}`, `Team-${lV}`),
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1226` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1057) · [Before (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1226)

```diff
-           "--revealMs": `${Qm[Gk]}ms`
+           "--revealMs": `${FG[FV]}ms`
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1262` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1093) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1262)

```diff
-         null === (kk = jk) || void 0 === kk || kk.pT(!Gk), null === (mk = Mk) || void 0 === mk || mk.pT(!Qk)
+         null === (VV = XV) || void 0 === VV || VV.Um(!FV), null === (GV = MV) || void 0 === GV || GV.Um(!kV)
```
