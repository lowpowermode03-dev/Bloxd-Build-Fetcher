export const id = 353;
export const ids = [353];
export const modules = {
  44986: (CC, FC, zC) => {
    function IC(CC) {
      return "string" === typeof CC ? CC : CC.key
    }
    zC.d(FC, {
      b: () => wC,
      c: () => IC
    });
    class wC {
      constructor(CC, FC) {
        this.layout = FC, this.layers = new Map;
        const zC = CC.split("\n"),
          IC = FC.imagesPerAtlas.reduce(((CC, FC) => CC + FC), 0);
        zC.length === IC && FC.blockAtlasUrls.length === FC.imagesPerAtlas.length ? zC.forEach(((CC, FC) => {
          this.layers.set(CC, FC)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${zC.length} texture names for the built atlas's ${IC} layers`)
      }
      cell(CC, FC) {
        const zC = this.layers.get(CC);
        if (void 0 === zC) return null;
        const {
          blockAtlasUrls: IC,
          imagesPerAtlas: wC,
          blockAtlasWidth: cC
        } = this.layout;
        let gC = 0,
          yC = zC;
        for (; yC >= wC[gC];) yC -= wC[gC], gC++;
        return {
          key: `atlas:${zC}`,
          sheetUrl: IC[gC],
          top: yC * cC,
          size: cC,
          fileUrl: FC
        }
      }
    }
  },
  44995: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      h: () => fC,
      k: () => JC,
      m: () => tC,
      q: () => iC,
      t: () => MC
    });
    const IC = 4,
      wC = 1e4;
    let cC = 0,
      gC = 0,
      yC = 0,
      kC = 0,
      GC = 0,
      vC = 0,
      pC = !1;
    const nC = [];

    function MC(CC) {
      nC.push(CC), NC()
    }

    function NC() {
      if (!pC) {
        pC = !0;
        try {
          for (; vC < IC && nC.length > 0;) {
            const CC = nC.shift();
            vC++;
            let FC = !1;
            const zC = () => {
                FC || (FC = !0, clearTimeout(IC), vC--, NC())
              },
              IC = setTimeout(zC, wC);
            CC(zC)
          }
        } finally {
          pC = !1
        }
      }
    }

    function iC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      cC += zC, gC += zC * CC, yC += zC * FC
    }

    function tC() {
      kC++
    }

    function JC() {
      GC++
    }

    function fC() {
      return {
        keptImages: cC,
        keptImageKiB: Math.round(gC / 1024),
        keptDecodedKiB: Math.round(yC / 1024),
        imageRedecodes: kC,
        imageRedecodeFailures: GC
      }
    }
  },
  44889: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => VC,
      f: () => MC,
      i: () => SC,
      l: () => WC,
      p: () => PC,
      t: () => aC
    });
    var IC = zC(968),
      wC = zC(29),
      cC = zC(37),
      gC = zC(6803),
      yC = zC(1701),
      kC = zC(39913),
      GC = zC(1046),
      vC = zC(119),
      pC = zC(965);

    function nC(CC, FC) {
      return {
        sampleCount: CC.antiAliasing ? 4 : 1,
        n: (0, gC.z)(CC.pixelScale, FC),
        pixelated: (0, gC.v)(CC.pixelSmoothing)
      }
    }

    function MC() {
      var CC;
      const FC = (0, gC.G)(),
        zC = nC(wC.b.get("clientEscMenuOptions"), FC);
      return zC.sampleCount > 1 && (0, kC.d)() && (zC.sampleCount = 1), zC.n = null !== (CC = (0, kC.A)()) && void 0 !== CC ? CC : zC.n, IC.m.includes((0, vC.getSoftwareRenderer)()) && (zC.sampleCount = 1, zC.n = Math.max(zC.n, (0, gC.z)(pC.n.pixelScale, FC))), zC
    }
    let NC = null,
      iC = null;
    const tC = new Set;
    let JC = null;

    function fC() {
      for (const CC of tC) CC()
    }

    function UC() {
      if (null === NC) {
        const CC = document.createElement("div");
        CC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", CC.setAttribute("aria-hidden", "true"), document.body.append(CC), iC = CC, NC = new gC.b(CC, fC)
      }
      return NC
    }

    function SC(CC) {
      const FC = (0, gC.h)(),
        [zC, IC] = UC().size(FC);
      return (0, gC.e)(zC, IC, FC, CC.n)
    }

    function PC(CC) {
      var FC, zC, IC, wC;
      const cC = (0, gC.h)(),
        [kC, GC] = UC().size(cC);
      if (kC <= 0 || GC <= 0) return null;
      const vC = (0, gC.e)(kC, GC, cC, MC().n);
      return (0, gC.c)(CC, vC), CC.style.left = `${null!==(FC=null===(zC=JC)||void 0===zC?void 0:zC.rect.left)&&void 0!==FC?FC:0}px`, CC.style.top = `${null!==(IC=null===(wC=JC)||void 0===wC?void 0:wC.rect.top)&&void 0!==IC?IC:0}px`, (0, yC.Hb)(CC.style, JC), vC
    }

    function WC(CC) {
      JC = CC, UC(), (0, yC.yb)(iC.style, CC, ""), fC()
    }

    function VC(CC, FC) {
      CC.style.imageRendering = (0, gC.J)(FC.pixelated)
    }

    function aC(CC, FC) {
      const zC = (0, cC.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          VC(CC, MC()), FC()
        })),
        IC = (0, kC.T)(FC),
        wC = (0, GC.r)(FC);
      return UC(), tC.add(FC), () => {
        zC(), IC(), wC(), tC.delete(FC)
      }
    }
  },
  44970: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => yF,
      C: () => CF,
      d: () => UC,
      g: () => PC,
      k: () => eC,
      l: () => WC,
      o: () => IF,
      p: () => HC,
      s: () => TC,
      v: () => zF,
      x: () => FF,
      y: () => gF
    });
    var IC = zC(4229),
      wC = zC(1707),
      cC = zC(44978),
      gC = zC(1324),
      yC = zC(921),
      kC = zC(44981),
      GC = zC(6678),
      vC = zC(6691),
      pC = zC(44995),
      nC = zC(39923);
    const MC = 8388608,
      NC = 65536;
    const iC = 1e3,
      tC = 3e4,
      JC = pC.d,
      fC = 2,
      UC = 6e4,
      SC = 2;
    class PC extends Error {
      constructor(CC, FC, zC) {
        super(`${"fetch"===CC?"fetching":"decoding"} ${FC} failed`, zC), this.stage = CC, this.source = FC, this.name = "ShellImageError"
      }
    }
    async function WC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IC.y,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return RC(await VC(CC, FC), "string" === typeof CC ? CC : null, zC)
    }
    async function VC(CC, FC) {
      if ("string" !== typeof CC) return CC;
      try {
        return await FC(CC)
      } catch (zC) {
        throw new PC("fetch", CC, {
          cause: zC
        })
      }
    }
    let aC = null;

    function HC(CC) {
      aC = CC
    }
    async function RC(CC, FC, zC) {
      const IC = aC,
        wC = null === IC ? 0 : performance.now();
      let cC, gC = 0;
      try {
        const FC = new Blob([CC.slice()], {
            type: "image/png"
          }),
          wC = createImageBitmap(FC, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: zC
          });
        gC = null === IC ? 0 : performance.now(), cC = await wC
      } catch (yC) {
        throw new PC("decode", null !== FC && void 0 !== FC ? FC : `${CC.byteLength} bytes`, {
          cause: yC
        })
      }
      if (null !== IC) try {
        IC({
          url: FC,
          bytes: CC.byteLength,
          width: cC.width,
          height: cC.height,
          startMs: wC,
          returnedMs: gC,
          resolvedMs: performance.now()
        })
      } catch (kC) {
        console.warn("an image decode listener threw", kC)
      }
      return cC
    }
    async function OC(CC, FC, zC) {
      const IC = URL.createObjectURL(new Blob([CC.slice()], {
        type: "image/png"
      }));
      try {
        const CC = new Image;
        return CC.src = IC, await CC.decode(), await createImageBitmap(CC, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: zC
        })
      } catch (wC) {
        throw new PC("decode", null !== FC && void 0 !== FC ? FC : `${CC.byteLength} bytes`, {
          cause: wC
        })
      } finally {
        URL.revokeObjectURL(IC)
      }
    }
    let bC = null;
    const xC = new Map;
    let ZC = 1;
    const EC = new Map;

    function QC(CC) {
      const FC = EC.get(CC);
      void 0 !== FC && (EC.delete(CC), (0, pC.q)(FC.bytes.byteLength, FC.decodedBytes, -1))
    }

    function DC(CC) {
      if ("undefined" === typeof window) return null;
      const FC = new URLSearchParams(window.location.search).get(CC);
      if (null !== FC) return FC;
      try {
        return window.localStorage.getItem(CC)
      } catch {
        return null
      }
    }

    function uC() {
      var CC;
      if (void 0 === (null === (CC = bC) || void 0 === CC ? void 0 : CC.wFC) || (0, vC.j)()) return !1;
      const FC = DC("labImageLevels");
      return "on" === FC || "off" === FC ? "on" === FC : (0, nC.i)()
    }
    let qC = !1;

    function dC(CC, FC) {
      qC || null === FC || (qC = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${CC} (said once a page)`), (0, wC.logClientLineFromEveryPage)("image_levels_missing", {
        ...(0, gC.c)(),
        why: CC,
        site: yC.siteUsed,
        ...FC.report((0, cC.l)())
      }))
    }
    async function hC(CC, FC, zC) {
      if (!uC()) return null;
      const IC = qC ? null : new kC.e,
        wC = await (0, cC.p)(CC, "flipY" === FC, zC.bleed, IC).catch((CC => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", CC), "not_sent")));
      return "string" === typeof wC ? (dC(wC, IC), null) : (null === IC || void 0 === IC || IC.end(), BC(wC))
    }

    function TC(CC) {
      return uC() ? BC(CC()) : null
    }

    function BC(CC) {
      var FC;
      let {
        width: zC,
        height: IC,
        texels: wC
      } = CC;
      if (void 0 === (null === (FC = bC) || void 0 === FC ? void 0 : FC.wFC)) return null;
      const cC = ZC++;
      return bC.wFC(cC, zC, IC, wC), {
        id: cC,
        width: zC,
        height: IC
      }
    }
    const XC = new Map,
      mC = new Map;
    let LC = null;

    function lC() {
      if (null === LC) {
        if ("undefined" === typeof window) return !1;
        LC = "off" !== DC("labAtlasReuse")
      }
      return LC
    }

    function eC(CC) {
      var FC;
      if (bC = CC, null !== CC) {
        null === (FC = CC.WK) || void 0 === FC || FC.call(CC, KC), uC() && (0, cC.t)();
        for (const [FC, zC] of xC) sC(CC, FC, zC);
        xC.clear()
      }
    }

    function sC(CC, FC, zC) {
      EC.has(FC) && void 0 !== CC.hK ? CC.hK(FC, zC) : CC.aK(FC, zC)
    }

    function jC(CC, FC) {
      bC ? sC(bC, CC, FC) : xC.set(CC, FC)
    }

    function KC(CC) {
      const FC = EC.get(CC);
      void 0 !== FC && (FC.wanted = !0, YC(CC, FC))
    }

    function YC(CC, FC) {
      if (FC.trying || !FC.wanted || EC.get(CC) !== FC) return;
      const zC = rC(FC);
      null !== zC ? (FC.trying = !0, (0, pC.t)((IC => {
        EC.get(CC) === FC && FC.wanted ? AC(CC, FC, zC, IC) : (FC.trying = !1, IC())
      }))) : FC.blocked = !0
    }

    function rC(CC) {
      const FC = null === CC.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
        zC = FC && CC.failures >= SC && CC.failures % 2 === 0 ? "image" : "blob";
      if (CC.unsettled[zC] < fC) return zC;
      const IC = "image" === zC ? "blob" : "image";
      return ("blob" === IC || FC) && CC.unsettled[IC] < fC ? IC : null
    }

    function AC(CC, FC, zC, IC) {
      FC.unsettled[zC]++;
      let wC = !1;
      const cC = setTimeout((() => {
          yC(new Error(`unsettled after ${JC} ms`))
        }), JC),
        gC = () => !wC && (wC = !0, clearTimeout(cC), FC.trying = !1, IC(), !0),
        yC = zC => {
          gC() && EC.get(CC) === FC && FC.wanted && (FC.failures++, (0, pC.k)(), 1 === FC.failures && console.warn(`shellImages: decoding image ${CC} again failed; trying again until it decodes`, zC), setTimeout((() => {
            YC(CC, FC)
          }), Math.min(iC * 2 ** (FC.failures - 1), tC)))
        };
      let kC = !0;
      const GC = () => {
          kC && (kC = !1, FC.unsettled[zC]--, FC.blocked && (FC.blocked = !1, YC(CC, FC)))
        },
        vC = setTimeout(GC, UC),
        nC = () => {
          clearTimeout(vC), GC()
        };
      oC(FC, zC).then((zC => {
        gC(), EC.get(CC) === FC && FC.wanted ? (FC.wanted = !1, FC.failures = 0, (0, pC.m)(), jC(CC, zC)) : zC.close(), nC()
      }), (CC => {
        yC(CC), nC()
      }))
    }
    async function oC(CC, FC) {
      return null !== CC.rederive ? CC.rederive() : ("image" === FC ? OC : RC)(CC.bytes, CC.url, CC.orientation)
    }

    function CF() {
      var CC;
      return "function" === typeof(null === (CC = bC) || void 0 === CC ? void 0 : CC.cFC)
    }

    function FF(CC, FC, zC) {
      const IC = bC;
      if (void 0 === (null === IC || void 0 === IC ? void 0 : IC.cFC)) return null;
      const wC = ZC++;
      return IC.cFC(wC, FC, zC, CC), wC
    }

    function zF(CC, FC, zC, IC) {
      const wC = ZC++;
      if ((0, vC.j)()) {
        const cC = CC.width * CC.height * 4;
        EC.set(wC, {
          bytes: FC,
          rederive: zC,
          decodedBytes: cC,
          url: IC,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, pC.q)(FC.byteLength, cC)
      }
      return jC(wC, CC), wC
    }
    async function IF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IC.y,
        wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        cC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (cC && "string" === typeof FC && lC()) {
        const IC = wF(FC, zC, wC, CC);
        if (null !== IC) return IC
      }
      return cF(FC, zC, wC, cC, gC)
    }

    function wF(CC, FC, zC, IC) {
      const wC = `${zC} ${CC}`,
        cC = XC.get(wC);
      if (void 0 === cC) {
        const cC = {
          key: wC,
          holders: new Set([IC]),
          loaded: cF(CC, FC, zC, !0)
        };
        return XC.set(wC, cC), cC.loaded.then((CC => {
          mC.set(CC.id, cC)
        }), (() => {
          XC.get(wC) === cC && XC.delete(wC)
        })), cC.loaded
      }
      return cC.holders.has(IC) ? null : (cC.holders.add(IC), cC.loaded.catch((() => cF(CC, FC, zC, !0))))
    }
    async function cF(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const cC = "string" === typeof CC ? CC : null,
        gC = await VC(CC, FC),
        yC = null === wC ? null : await hC(gC, zC, wC);
      if (null !== yC) return yC;
      const kC = await RC(gC, cC, zC),
        {
          width: nC,
          height: iC
        } = kC,
        tC = ZC++,
        JC = nC * iC * 4;
      if (IC && JC >= ((0, GC.h)() ? NC : MC) || (0, vC.j)()) {
        const CC = 0 === gC.byteOffset && gC.byteLength === gC.buffer.byteLength ? gC : gC.slice();
        EC.set(tC, {
          bytes: CC,
          rederive: null,
          decodedBytes: JC,
          url: cC,
          orientation: zC,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, pC.q)(CC.byteLength, JC)
      }
      return jC(tC, kC), {
        id: tC,
        width: nC,
        height: iC
      }
    }

    function gF(CC, FC) {
      const zC = mC.get(FC);
      void 0 !== zC && (!zC.holders.delete(CC) || zC.holders.size > 0) || kF(FC)
    }

    function yF(CC) {
      const FC = mC.get(CC);
      void 0 !== FC && FC.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${CC} is shared: releaseHeldImage releases it once its last holder does`) : kF(CC)
    }

    function kF(CC) {
      var FC;
      const zC = mC.get(CC);
      void 0 !== zC && (mC.delete(CC), XC.get(zC.key) === zC && XC.delete(zC.key)), QC(CC);
      const IC = xC.get(CC);
      if (IC) return IC.close(), void xC.delete(CC);
      null === (FC = bC) || void 0 === FC || FC.lK(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);