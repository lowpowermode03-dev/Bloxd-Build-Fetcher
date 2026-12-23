export const id = 344;
export const ids = [344];
export const modules = {
  44201: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      d: () => YV,
      f: () => gV,
      j: () => eV,
      m: () => RV,
      n: () => LV
    });
    const kV = 4,
      iV = 1e4;
    let lV = 0,
      fV = 0,
      KV = 0,
      yV = 0,
      IV = 0,
      dV = 0,
      XV = !1;
    const MV = [];

    function LV(VV) {
      MV.push(VV), jV()
    }

    function jV() {
      if (!XV) {
        XV = !0;
        try {
          for (; dV < kV && MV.length > 0;) {
            const VV = MV.shift();
            dV++;
            let GV = !1;
            const FV = () => {
                GV || (GV = !0, clearTimeout(kV), dV--, jV())
              },
              kV = setTimeout(FV, iV);
            VV(FV)
          }
        } finally {
          XV = !1
        }
      }
    }

    function RV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      lV += FV, fV += FV * VV, KV += FV * GV
    }

    function eV() {
      yV++
    }

    function gV() {
      IV++
    }

    function YV() {
      return {
        keptImages: lV,
        keptImageKiB: Math.round(fV / 1024),
        keptDecodedKiB: Math.round(KV / 1024),
        imageRedecodes: yV,
        imageRedecodeFailures: IV
      }
    }
  },
  44142: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => tV,
      f: () => MV,
      g: () => wV,
      j: () => OV,
      m: () => oV,
      o: () => qV
    });
    var kV = FV(922),
      iV = FV(21),
      lV = FV(27),
      fV = FV(6031),
      KV = FV(1695),
      yV = FV(39167),
      IV = FV(1e3),
      dV = FV(116),
      XV = FV(913);

    function MV() {
      var VV;
      const GV = (0, fV.H)(),
        FV = function(VV, GV) {
          return {
            sampleCount: VV.antiAliasing ? 4 : 1,
            n: (0, fV.w)(VV.pixelScale, GV),
            pixelated: (0, fV.t)(VV.pixelSmoothing)
          }
        }(iV.e.get("clientEscMenuOptions"), GV);
      return FV.sampleCount > 1 && (0, yV.e)() && (FV.sampleCount = 1), FV.n = null !== (VV = (0, yV.t)()) && void 0 !== VV ? VV : FV.n, kV.h.includes((0, dV.getSoftwareRenderer)()) && (FV.sampleCount = 1, FV.n = Math.max(FV.n, (0, fV.w)(XV.s.pixelScale, GV))), FV
    }
    let LV = null,
      jV = null;
    const RV = new Set;
    let eV = null;

    function gV() {
      for (const VV of RV) VV()
    }

    function YV() {
      if (null === LV) {
        const VV = document.createElement("div");
        VV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", VV.setAttribute("aria-hidden", "true"), document.body.append(VV), jV = VV, LV = new fV.d(VV, gV)
      }
      return LV
    }

    function wV(VV) {
      const GV = (0, fV.j)(),
        [FV, kV] = YV().size(GV);
      return (0, fV.i)(FV, kV, GV, VV.n)
    }

    function oV(VV) {
      var GV, FV, kV, iV;
      const lV = (0, fV.j)(),
        [yV, IV] = YV().size(lV);
      if (yV <= 0 || IV <= 0) return null;
      const dV = (0, fV.i)(yV, IV, lV, MV().n);
      return (0, fV.g)(VV, dV), VV.style.left = `${null!==(GV=null===(FV=eV)||void 0===FV?void 0:FV.rect.left)&&void 0!==GV?GV:0}px`, VV.style.top = `${null!==(kV=null===(iV=eV)||void 0===iV?void 0:iV.rect.top)&&void 0!==kV?kV:0}px`, (0, KV.tb)(VV.style, eV), dV
    }

    function OV(VV) {
      eV = VV, YV(), (0, KV.nb)(jV.style, VV, ""), gV()
    }

    function tV(VV, GV) {
      VV.style.imageRendering = (0, fV.K)(GV.pixelated)
    }

    function qV(VV, GV) {
      const FV = (0, lV.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          tV(VV, MV()), GV()
        })),
        kV = (0, yV.F)(GV),
        iV = (0, IV.v)(GV);
      return YV(), RV.add(GV), () => {
        FV(), kV(), iV(), RV.delete(GV)
      }
    }
  },
  44198: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => vV,
      E: () => JV,
      c: () => LV,
      g: () => RV,
      h: () => BV,
      l: () => eV,
      n: () => rV,
      q: () => wV,
      u: () => uV,
      y: () => EV,
      z: () => WV
    });
    var kV = FV(3376),
      iV = FV(5913),
      lV = FV(5921),
      fV = FV(44201);
    const KV = 8388608,
      yV = 65536;
    const IV = 1e3,
      dV = 3e4,
      XV = fV.b,
      MV = 2,
      LV = 6e4,
      jV = 2;
    class RV extends Error {
      constructor(VV, GV, FV) {
        super(`${"fetch"===VV?"fetching":"decoding"} ${GV} failed`, FV), this.stage = VV, this.source = GV, this.name = "ShellImageError"
      }
    }
    async function eV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kV.L,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return oV(await gV(VV, GV), "string" === typeof VV ? VV : null, FV)
    }
    async function gV(VV, GV) {
      if ("string" !== typeof VV) return VV;
      try {
        return await GV(VV)
      } catch (FV) {
        throw new RV("fetch", VV, {
          cause: FV
        })
      }
    }
    let YV = null;

    function wV(VV) {
      YV = VV
    }
    async function oV(VV, GV, FV) {
      const kV = YV,
        iV = null === kV ? 0 : performance.now();
      let lV, fV = 0;
      try {
        const GV = new Blob([VV.slice()], {
            type: "image/png"
          }),
          iV = createImageBitmap(GV, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: FV
          });
        fV = null === kV ? 0 : performance.now(), lV = await iV
      } catch (KV) {
        throw new RV("decode", null !== GV && void 0 !== GV ? GV : `${VV.byteLength} bytes`, {
          cause: KV
        })
      }
      if (null !== kV) try {
        kV({
          url: GV,
          bytes: VV.byteLength,
          width: lV.width,
          height: lV.height,
          startMs: iV,
          returnedMs: fV,
          resolvedMs: performance.now()
        })
      } catch (yV) {
        console.warn("an image decode listener threw", yV)
      }
      return lV
    }
    async function OV(VV, GV, FV) {
      const kV = URL.createObjectURL(new Blob([VV.slice()], {
        type: "image/png"
      }));
      try {
        const VV = new Image;
        return VV.src = kV, await VV.decode(), await createImageBitmap(VV, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: FV
        })
      } catch (iV) {
        throw new RV("decode", null !== GV && void 0 !== GV ? GV : `${VV.byteLength} bytes`, {
          cause: iV
        })
      } finally {
        URL.revokeObjectURL(kV)
      }
    }
    let tV = null;
    const qV = new Map;
    let AV = 1;
    const TV = new Map;
    const cV = new Map,
      pV = new Map;
    let aV = null;

    function BV(VV) {
      var GV;
      if (tV = VV, null !== VV) {
        null === (GV = VV.fn) || void 0 === GV || GV.call(VV, CV);
        for (const [GV, FV] of qV) mV(VV, GV, FV);
        qV.clear()
      }
    }

    function mV(VV, GV, FV) {
      TV.has(GV) && void 0 !== VV.vx ? VV.vx(GV, FV) : VV.Rx(GV, FV)
    }

    function DV(VV, GV) {
      tV ? mV(tV, VV, GV) : qV.set(VV, GV)
    }

    function CV(VV) {
      const GV = TV.get(VV);
      void 0 !== GV && (GV.wanted = !0, UV(VV, GV))
    }

    function UV(VV, GV) {
      if (GV.trying || !GV.wanted || TV.get(VV) !== GV) return;
      const FV = function(VV) {
        const GV = null === VV.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          FV = GV && VV.failures >= jV && VV.failures % 2 === 0 ? "image" : "blob";
        if (VV.unsettled[FV] < MV) return FV;
        const kV = "image" === FV ? "blob" : "image";
        return ("blob" === kV || GV) && VV.unsettled[kV] < MV ? kV : null
      }(GV);
      null !== FV ? (GV.trying = !0, (0, fV.n)((kV => {
        TV.get(VV) === GV && GV.wanted ? function(VV, GV, FV, kV) {
          GV.unsettled[FV]++;
          let iV = !1;
          const lV = setTimeout((() => {
              yV(new Error(`unsettled after ${XV} ms`))
            }), XV),
            KV = () => !iV && (iV = !0, clearTimeout(lV), GV.trying = !1, kV(), !0),
            yV = FV => {
              KV() && TV.get(VV) === GV && GV.wanted && (GV.failures++, (0, fV.f)(), 1 === GV.failures && console.warn(`shellImages: decoding image ${VV} again failed; trying again until it decodes`, FV), setTimeout((() => {
                UV(VV, GV)
              }), Math.min(IV * 2 ** (GV.failures - 1), dV)))
            };
          let MV = !0;
          const jV = () => {
              MV && (MV = !1, GV.unsettled[FV]--, GV.blocked && (GV.blocked = !1, UV(VV, GV)))
            },
            RV = setTimeout(jV, LV),
            eV = () => {
              clearTimeout(RV), jV()
            };
          (async function(VV, GV) {
            if (null !== VV.rederive) return VV.rederive();
            return ("image" === GV ? OV : oV)(VV.bytes, VV.url, VV.orientation)
          })(GV, FV).then((FV => {
            KV(), TV.get(VV) === GV && GV.wanted ? (GV.wanted = !1, GV.failures = 0, (0, fV.j)(), DV(VV, FV)) : FV.close(), eV()
          }), (VV => {
            yV(VV), eV()
          }))
        }(VV, GV, FV, kV) : (GV.trying = !1, kV())
      }))) : GV.blocked = !0
    }

    function JV() {
      var VV;
      return "function" === typeof(null === (VV = tV) || void 0 === VV ? void 0 : VV.fGV)
    }

    function EV(VV, GV, FV) {
      const kV = tV;
      if (void 0 === (null === kV || void 0 === kV ? void 0 : kV.fGV)) return null;
      const iV = AV++;
      return kV.fGV(iV, GV, FV, VV), iV
    }

    function uV(VV, GV, FV, kV) {
      const iV = AV++;
      if ((0, lV.l)()) {
        const lV = VV.width * VV.height * 4;
        TV.set(iV, {
          bytes: GV,
          rederive: FV,
          decodedBytes: lV,
          url: kV,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, fV.m)(GV.byteLength, lV)
      }
      return DV(iV, VV), iV
    }
    async function rV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV.L,
        iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (lV && "string" === typeof GV && function() {
          if (null === aV) {
            if ("undefined" === typeof window) return !1;
            let VV = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === VV) try {
              VV = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            aV = "off" !== VV
          }
          return aV
        }()) {
        const kV = function(VV, GV, FV, kV) {
          const iV = `${FV} ${VV}`,
            lV = cV.get(iV);
          if (void 0 === lV) {
            const lV = {
              key: iV,
              holders: new Set([kV]),
              loaded: ZV(VV, GV, FV, !0)
            };
            return cV.set(iV, lV), lV.loaded.then((VV => {
              pV.set(VV.id, lV)
            }), (() => {
              cV.get(iV) === lV && cV.delete(iV)
            })), lV.loaded
          }
          if (lV.holders.has(kV)) return null;
          return lV.holders.add(kV), lV.loaded.catch((() => ZV(VV, GV, FV, !0)))
        }(GV, FV, iV, VV);
        if (null !== kV) return kV
      }
      return ZV(GV, FV, iV, lV)
    }
    async function ZV(VV, GV, FV, kV) {
      const IV = "string" === typeof VV ? VV : null,
        dV = await gV(VV, GV),
        XV = await oV(dV, IV, FV),
        {
          width: MV,
          height: LV
        } = XV,
        jV = AV++,
        RV = MV * LV * 4;
      if (kV && RV >= ((0, iV.h)() ? yV : KV) || (0, lV.l)()) {
        const VV = 0 === dV.byteOffset && dV.byteLength === dV.buffer.byteLength ? dV : dV.slice();
        TV.set(jV, {
          bytes: VV,
          rederive: null,
          decodedBytes: RV,
          url: IV,
          orientation: FV,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, fV.m)(VV.byteLength, RV)
      }
      return DV(jV, XV), {
        id: jV,
        width: MV,
        height: LV
      }
    }

    function WV(VV, GV) {
      const FV = pV.get(GV);
      void 0 !== FV && (!FV.holders.delete(VV) || FV.holders.size > 0) || SV(GV)
    }

    function vV(VV) {
      const GV = pV.get(VV);
      void 0 !== GV && GV.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${VV} is shared: releaseHeldImage releases it once its last holder does`) : SV(VV)
    }

    function SV(VV) {
      var GV;
      const FV = pV.get(VV);
      void 0 !== FV && (pV.delete(VV), cV.get(FV.key) === FV && cV.delete(FV.key)),
        function(VV) {
          const GV = TV.get(VV);
          void 0 !== GV && (TV.delete(VV), (0, fV.m)(GV.bytes.byteLength, GV.decodedBytes, -1))
        }(VV);
      const kV = qV.get(VV);
      if (kV) return kV.close(), void qV.delete(VV);
      null === (GV = tV) || void 0 === GV || GV.Nx(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);