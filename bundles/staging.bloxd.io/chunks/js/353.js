export const id = 353;
export const ids = [353];
export const modules = {
  45237: (UU, pU, aU) => {
    function EU(UU) {
      return "string" === typeof UU ? UU : UU.key
    }
    aU.d(pU, {
      d: () => cU,
      e: () => EU
    });
    class cU {
      constructor(UU, pU) {
        this.layout = pU, this.layers = new Map;
        const aU = UU.split("\n"),
          EU = pU.imagesPerAtlas.reduce(((UU, pU) => UU + pU), 0);
        aU.length === EU && pU.blockAtlasUrls.length === pU.imagesPerAtlas.length ? aU.forEach(((UU, pU) => {
          this.layers.set(UU, pU)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aU.length} texture names for the built atlas's ${EU} layers`)
      }
      cell(UU, pU) {
        const aU = this.layers.get(UU);
        if (void 0 === aU) return null;
        const {
          blockAtlasUrls: EU,
          imagesPerAtlas: cU,
          blockAtlasWidth: XU
        } = this.layout;
        let dU = 0,
          HU = aU;
        for (; HU >= cU[dU];) HU -= cU[dU], dU++;
        return {
          key: `atlas:${aU}`,
          sheetUrl: EU[dU],
          top: HU * XU,
          size: XU,
          fileUrl: pU
        }
      }
    }
  },
  45241: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      e: () => CU,
      f: () => bU,
      i: () => VU,
      k: () => KU,
      l: () => nU
    });
    const EU = 4,
      cU = 1e4;
    let XU = 0,
      dU = 0,
      HU = 0,
      sU = 0,
      hU = 0,
      DU = 0,
      vU = !1;
    const AU = [];

    function nU(UU) {
      AU.push(UU), MU()
    }

    function MU() {
      if (!vU) {
        vU = !0;
        try {
          for (; DU < EU && AU.length > 0;) {
            const UU = AU.shift();
            DU++;
            let pU = !1;
            const aU = () => {
                pU || (pU = !0, clearTimeout(EU), DU--, MU())
              },
              EU = setTimeout(aU, cU);
            UU(aU)
          }
        } finally {
          vU = !1
        }
      }
    }

    function KU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      XU += aU, dU += aU * UU, HU += aU * pU
    }

    function VU() {
      sU++
    }

    function bU() {
      hU++
    }

    function CU() {
      return {
        keptImages: XU,
        keptImageKiB: Math.round(dU / 1024),
        keptDecodedKiB: Math.round(HU / 1024),
        imageRedecodes: sU,
        imageRedecodeFailures: hU
      }
    }
  },
  45129: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => qU,
      g: () => nU,
      i: () => TU,
      j: () => WU,
      k: () => fU,
      l: () => lU
    });
    var EU = aU(926),
      cU = aU(28),
      XU = aU(31),
      dU = aU(6806),
      HU = aU(1715),
      sU = aU(40223),
      hU = aU(1007),
      DU = aU(106),
      vU = aU(924);

    function AU(UU, pU) {
      return {
        sampleCount: UU.antiAliasing ? 4 : 1,
        n: (0, dU.B)(UU.pixelScale, pU),
        pixelated: (0, dU.x)(UU.pixelSmoothing)
      }
    }

    function nU() {
      var UU;
      const pU = (0, dU.L)(),
        aU = AU(cU.e.get("clientEscMenuOptions"), pU);
      return aU.sampleCount > 1 && (0, sU.e)() && (aU.sampleCount = 1), aU.n = null !== (UU = (0, sU.z)()) && void 0 !== UU ? UU : aU.n, EU.g.includes((0, DU.getSoftwareRenderer)()) && (aU.sampleCount = 1, aU.n = Math.max(aU.n, (0, dU.B)(vU.p.pixelScale, pU))), aU
    }
    let MU = null,
      KU = null;
    const VU = new Set;
    let bU = null;

    function CU() {
      for (const UU of VU) UU()
    }

    function rU() {
      if (null === MU) {
        const UU = document.createElement("div");
        UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), KU = UU, MU = new dU.e(UU, CU)
      }
      return MU
    }

    function TU(UU) {
      const pU = (0, dU.m)(),
        [aU, EU] = rU().size(pU);
      return (0, dU.i)(aU, EU, pU, UU.n)
    }

    function fU(UU) {
      var pU, aU, EU, cU;
      const XU = (0, dU.m)(),
        [sU, hU] = rU().size(XU);
      if (sU <= 0 || hU <= 0) return null;
      const DU = (0, dU.i)(sU, hU, XU, nU().n);
      return (0, dU.g)(UU, DU), UU.style.left = `${null!==(pU=null===(aU=bU)||void 0===aU?void 0:aU.rect.left)&&void 0!==pU?pU:0}px`, UU.style.top = `${null!==(EU=null===(cU=bU)||void 0===cU?void 0:cU.rect.top)&&void 0!==EU?EU:0}px`, (0, HU.Nb)(UU.style, bU), DU
    }

    function WU(UU) {
      bU = UU, rU(), (0, HU.Db)(KU.style, UU, ""), CU()
    }

    function qU(UU, pU) {
      UU.style.imageRendering = (0, dU.M)(pU.pixelated)
    }

    function lU(UU, pU) {
      const aU = (0, XU.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          qU(UU, nU()), pU()
        })),
        EU = (0, sU.K)(pU),
        cU = (0, hU.p)(pU);
      return rU(), VU.add(pU), () => {
        aU(), EU(), cU(), VU.delete(pU)
      }
    }
  },
  45206: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => pp,
      B: () => dp,
      F: () => Hp,
      H: () => Up,
      d: () => rU,
      h: () => fU,
      k: () => JU,
      n: () => WU,
      p: () => Ep,
      r: () => RU,
      t: () => SU,
      x: () => ap
    });
    var EU = aU(4233),
      cU = aU(1718),
      XU = aU(45215),
      dU = aU(1297),
      HU = aU(871),
      sU = aU(45223),
      hU = aU(6684),
      DU = aU(6692),
      vU = aU(45241),
      AU = aU(40236);
    const nU = 8388608,
      MU = 65536;
    const KU = 1e3,
      VU = 3e4,
      bU = vU.c,
      CU = 2,
      rU = 6e4,
      TU = 2;
    class fU extends Error {
      constructor(UU, pU, aU) {
        super(`${"fetch"===UU?"fetching":"decoding"} ${pU} failed`, aU), this.stage = UU, this.source = pU, this.name = "ShellImageError"
      }
    }
    async function WU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU.J,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return FU(await qU(UU, pU), "string" === typeof UU ? UU : null, aU)
    }
    async function qU(UU, pU) {
      if ("string" !== typeof UU) return UU;
      try {
        return await pU(UU)
      } catch (aU) {
        throw new fU("fetch", UU, {
          cause: aU
        })
      }
    }
    let lU = null;

    function RU(UU) {
      lU = UU
    }
    async function FU(UU, pU, aU) {
      const EU = lU,
        cU = null === EU ? 0 : performance.now();
      let XU, dU = 0;
      try {
        const pU = new Blob([UU.slice()], {
            type: "image/png"
          }),
          cU = createImageBitmap(pU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: aU
          });
        dU = null === EU ? 0 : performance.now(), XU = await cU
      } catch (HU) {
        throw new fU("decode", null !== pU && void 0 !== pU ? pU : `${UU.byteLength} bytes`, {
          cause: HU
        })
      }
      if (null !== EU) try {
        EU({
          url: pU,
          bytes: UU.byteLength,
          width: XU.width,
          height: XU.height,
          startMs: cU,
          returnedMs: dU,
          resolvedMs: performance.now()
        })
      } catch (sU) {
        console.warn("an image decode listener threw", sU)
      }
      return XU
    }
    async function PU(UU, pU, aU) {
      const EU = URL.createObjectURL(new Blob([UU.slice()], {
        type: "image/png"
      }));
      try {
        const UU = new Image;
        return UU.src = EU, await UU.decode(), await createImageBitmap(UU, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: aU
        })
      } catch (cU) {
        throw new fU("decode", null !== pU && void 0 !== pU ? pU : `${UU.byteLength} bytes`, {
          cause: cU
        })
      } finally {
        URL.revokeObjectURL(EU)
      }
    }
    let IU = null;
    const ZU = new Map;
    let xU = 1;
    const zU = new Map;

    function BU(UU) {
      const pU = zU.get(UU);
      void 0 !== pU && (zU.delete(UU), (0, vU.k)(pU.bytes.byteLength, pU.decodedBytes, -1))
    }

    function uU(UU) {
      if ("undefined" === typeof window) return null;
      const pU = new URLSearchParams(window.location.search).get(UU);
      if (null !== pU) return pU;
      try {
        return window.localStorage.getItem(UU)
      } catch {
        return null
      }
    }

    function YU() {
      var UU;
      if (void 0 === (null === (UU = IU) || void 0 === UU ? void 0 : UU.TUU) || (0, DU.l)()) return !1;
      const pU = uU("labImageLevels");
      return "on" === pU || "off" === pU ? "on" === pU : (0, AU.c)()
    }
    let NU = !1;

    function LU(UU, pU) {
      NU || null === pU || (NU = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${UU} (said once a page)`), (0, cU.logClientLineFromEveryPage)("image_levels_missing", {
        ...(0, dU.c)(),
        why: UU,
        site: HU.siteUsed,
        ...pU.report((0, XU.g)())
      }))
    }
    async function GU(UU, pU, aU) {
      if (!YU()) return null;
      const EU = NU ? null : new sU.b,
        cU = await (0, XU.o)(UU, "flipY" === pU, aU.bleed, EU).catch((UU => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", UU), "not_sent")));
      return "string" === typeof cU ? (LU(cU, EU), null) : (null === EU || void 0 === EU || EU.end(), iU(cU))
    }

    function SU(UU) {
      return YU() ? iU(UU()) : null
    }

    function iU(UU) {
      var pU;
      let {
        width: aU,
        height: EU,
        texels: cU
      } = UU;
      if (void 0 === (null === (pU = IU) || void 0 === pU ? void 0 : pU.TUU)) return null;
      const XU = xU++;
      return IU.TUU(XU, aU, EU, cU), {
        id: XU,
        width: aU,
        height: EU
      }
    }
    const jU = new Map,
      eU = new Map;
    let QU = null;

    function tU() {
      if (null === QU) {
        if ("undefined" === typeof window) return !1;
        QU = "off" !== uU("labAtlasReuse")
      }
      return QU
    }

    function JU(UU) {
      var pU;
      if (IU = UU, null !== UU) {
        null === (pU = UU.uG) || void 0 === pU || pU.call(UU, oU), YU() && (0, XU.w)();
        for (const [pU, aU] of ZU) yU(UU, pU, aU);
        ZU.clear()
      }
    }

    function yU(UU, pU, aU) {
      zU.has(pU) && void 0 !== UU.JG ? UU.JG(pU, aU) : UU.YG(pU, aU)
    }

    function kU(UU, pU) {
      IU ? yU(IU, UU, pU) : ZU.set(UU, pU)
    }

    function oU(UU) {
      const pU = zU.get(UU);
      void 0 !== pU && (pU.wanted = !0, gU(UU, pU))
    }

    function gU(UU, pU) {
      if (pU.trying || !pU.wanted || zU.get(UU) !== pU) return;
      const aU = mU(pU);
      null !== aU ? (pU.trying = !0, (0, vU.l)((EU => {
        zU.get(UU) === pU && pU.wanted ? wU(UU, pU, aU, EU) : (pU.trying = !1, EU())
      }))) : pU.blocked = !0
    }

    function mU(UU) {
      const pU = null === UU.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
        aU = pU && UU.failures >= TU && UU.failures % 2 === 0 ? "image" : "blob";
      if (UU.unsettled[aU] < CU) return aU;
      const EU = "image" === aU ? "blob" : "image";
      return ("blob" === EU || pU) && UU.unsettled[EU] < CU ? EU : null
    }

    function wU(UU, pU, aU, EU) {
      pU.unsettled[aU]++;
      let cU = !1;
      const XU = setTimeout((() => {
          HU(new Error(`unsettled after ${bU} ms`))
        }), bU),
        dU = () => !cU && (cU = !0, clearTimeout(XU), pU.trying = !1, EU(), !0),
        HU = aU => {
          dU() && zU.get(UU) === pU && pU.wanted && (pU.failures++, (0, vU.f)(), 1 === pU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, aU), setTimeout((() => {
            gU(UU, pU)
          }), Math.min(KU * 2 ** (pU.failures - 1), VU)))
        };
      let sU = !0;
      const hU = () => {
          sU && (sU = !1, pU.unsettled[aU]--, pU.blocked && (pU.blocked = !1, gU(UU, pU)))
        },
        DU = setTimeout(hU, rU),
        AU = () => {
          clearTimeout(DU), hU()
        };
      OU(pU, aU).then((aU => {
        dU(), zU.get(UU) === pU && pU.wanted ? (pU.wanted = !1, pU.failures = 0, (0, vU.i)(), kU(UU, aU)) : aU.close(), AU()
      }), (UU => {
        HU(UU), AU()
      }))
    }
    async function OU(UU, pU) {
      return null !== UU.rederive ? UU.rederive() : ("image" === pU ? PU : FU)(UU.bytes, UU.url, UU.orientation)
    }

    function Up() {
      var UU;
      return "function" === typeof(null === (UU = IU) || void 0 === UU ? void 0 : UU.fUU)
    }

    function pp(UU, pU, aU) {
      const EU = IU;
      if (void 0 === (null === EU || void 0 === EU ? void 0 : EU.fUU)) return null;
      const cU = xU++;
      return EU.fUU(cU, pU, aU, UU), cU
    }

    function ap(UU, pU, aU, EU) {
      const cU = xU++;
      if ((0, DU.l)()) {
        const XU = UU.width * UU.height * 4;
        zU.set(cU, {
          bytes: pU,
          rederive: aU,
          decodedBytes: XU,
          url: EU,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, vU.k)(pU.byteLength, XU)
      }
      return kU(cU, UU), cU
    }
    async function Ep(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU.J,
        cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (XU && "string" === typeof pU && tU()) {
        const EU = cp(pU, aU, cU, UU);
        if (null !== EU) return EU
      }
      return Xp(pU, aU, cU, XU, dU)
    }

    function cp(UU, pU, aU, EU) {
      const cU = `${aU} ${UU}`,
        XU = jU.get(cU);
      if (void 0 === XU) {
        const XU = {
          key: cU,
          holders: new Set([EU]),
          loaded: Xp(UU, pU, aU, !0)
        };
        return jU.set(cU, XU), XU.loaded.then((UU => {
          eU.set(UU.id, XU)
        }), (() => {
          jU.get(cU) === XU && jU.delete(cU)
        })), XU.loaded
      }
      return XU.holders.has(EU) ? null : (XU.holders.add(EU), XU.loaded.catch((() => Xp(UU, pU, aU, !0))))
    }
    async function Xp(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const XU = "string" === typeof UU ? UU : null,
        dU = await qU(UU, pU),
        HU = null === cU ? null : await GU(dU, aU, cU);
      if (null !== HU) return HU;
      const sU = await FU(dU, XU, aU),
        {
          width: AU,
          height: KU
        } = sU,
        VU = xU++,
        bU = AU * KU * 4;
      if (EU && bU >= ((0, hU.h)() ? MU : nU) || (0, DU.l)()) {
        const UU = 0 === dU.byteOffset && dU.byteLength === dU.buffer.byteLength ? dU : dU.slice();
        zU.set(VU, {
          bytes: UU,
          rederive: null,
          decodedBytes: bU,
          url: XU,
          orientation: aU,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, vU.k)(UU.byteLength, bU)
      }
      return kU(VU, sU), {
        id: VU,
        width: AU,
        height: KU
      }
    }

    function dp(UU, pU) {
      const aU = eU.get(pU);
      void 0 !== aU && (!aU.holders.delete(UU) || aU.holders.size > 0) || sp(pU)
    }

    function Hp(UU) {
      const pU = eU.get(UU);
      void 0 !== pU && pU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : sp(UU)
    }

    function sp(UU) {
      var pU;
      const aU = eU.get(UU);
      void 0 !== aU && (eU.delete(UU), jU.get(aU.key) === aU && jU.delete(aU.key)), BU(UU);
      const EU = ZU.get(UU);
      if (EU) return EU.close(), void ZU.delete(UU);
      null === (pU = IU) || void 0 === pU || pU.mG(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);