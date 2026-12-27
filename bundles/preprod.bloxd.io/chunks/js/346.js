export const id = 346;
export const ids = [346];
export const modules = {
  44760: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      e: () => hZ,
      f: () => zZ,
      j: () => qZ,
      m: () => uZ,
      n: () => KZ
    });
    const aZ = 4,
      sZ = 1e4;
    let GZ = 0,
      pZ = 0,
      yZ = 0,
      rZ = 0,
      NZ = 0,
      gZ = 0,
      IZ = !1;
    const CZ = [];

    function KZ(ZZ) {
      CZ.push(ZZ), vZ()
    }

    function vZ() {
      if (!IZ) {
        IZ = !0;
        try {
          for (; gZ < aZ && CZ.length > 0;) {
            const ZZ = CZ.shift();
            gZ++;
            let fZ = !1;
            const QZ = () => {
                fZ || (fZ = !0, clearTimeout(aZ), gZ--, vZ())
              },
              aZ = setTimeout(QZ, sZ);
            ZZ(QZ)
          }
        } finally {
          IZ = !1
        }
      }
    }

    function uZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      GZ += QZ, pZ += QZ * ZZ, yZ += QZ * fZ
    }

    function qZ() {
      rZ++
    }

    function zZ() {
      NZ++
    }

    function hZ() {
      return {
        keptImages: GZ,
        keptImageKiB: Math.round(pZ / 1024),
        keptDecodedKiB: Math.round(yZ / 1024),
        imageRedecodes: rZ,
        imageRedecodeFailures: NZ
      }
    }
  },
  44667: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => cZ,
      f: () => CZ,
      i: () => oZ,
      j: () => JZ,
      m: () => nZ,
      q: () => bZ
    });
    var aZ = QZ(885),
      sZ = QZ(20),
      GZ = QZ(23),
      pZ = QZ(6416),
      yZ = QZ(1614),
      rZ = QZ(39718),
      NZ = QZ(979),
      gZ = QZ(116),
      IZ = QZ(877);

    function CZ() {
      var ZZ;
      const fZ = (0, pZ.H)(),
        QZ = function(ZZ, fZ) {
          return {
            sampleCount: ZZ.antiAliasing ? 4 : 1,
            n: (0, pZ.y)(ZZ.pixelScale, fZ),
            pixelated: (0, pZ.u)(ZZ.pixelSmoothing)
          }
        }(sZ.e.get("clientEscMenuOptions"), fZ);
      return QZ.sampleCount > 1 && (0, rZ.d)() && (QZ.sampleCount = 1), QZ.n = null !== (ZZ = (0, rZ.v)()) && void 0 !== ZZ ? ZZ : QZ.n, aZ.h.includes((0, gZ.getSoftwareRenderer)()) && (QZ.sampleCount = 1, QZ.n = Math.max(QZ.n, (0, pZ.y)(IZ.s.pixelScale, fZ))), QZ
    }
    let KZ = null,
      vZ = null;
    const uZ = new Set;
    let qZ = null;

    function zZ() {
      for (const ZZ of uZ) ZZ()
    }

    function hZ() {
      if (null === KZ) {
        const ZZ = document.createElement("div");
        ZZ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ZZ.setAttribute("aria-hidden", "true"), document.body.append(ZZ), vZ = ZZ, KZ = new pZ.d(ZZ, zZ)
      }
      return KZ
    }

    function oZ(ZZ) {
      const fZ = (0, pZ.l)(),
        [QZ, aZ] = hZ().size(fZ);
      return (0, pZ.j)(QZ, aZ, fZ, ZZ.n)
    }

    function nZ(ZZ) {
      var fZ, QZ, aZ, sZ;
      const GZ = (0, pZ.l)(),
        [rZ, NZ] = hZ().size(GZ);
      if (rZ <= 0 || NZ <= 0) return null;
      const gZ = (0, pZ.j)(rZ, NZ, GZ, CZ().n);
      return (0, pZ.h)(ZZ, gZ), ZZ.style.left = `${null!==(fZ=null===(QZ=qZ)||void 0===QZ?void 0:QZ.rect.left)&&void 0!==fZ?fZ:0}px`, ZZ.style.top = `${null!==(aZ=null===(sZ=qZ)||void 0===sZ?void 0:sZ.rect.top)&&void 0!==aZ?aZ:0}px`, (0, yZ.Fb)(ZZ.style, qZ), gZ
    }

    function JZ(ZZ) {
      qZ = ZZ, hZ(), (0, yZ.wb)(vZ.style, ZZ, ""), zZ()
    }

    function cZ(ZZ, fZ) {
      ZZ.style.imageRendering = (0, pZ.I)(fZ.pixelated)
    }

    function bZ(ZZ, fZ) {
      const QZ = (0, GZ.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          cZ(ZZ, CZ()), fZ()
        })),
        aZ = (0, rZ.H)(fZ),
        sZ = (0, NZ.p)(fZ);
      return hZ(), uZ.add(fZ), () => {
        QZ(), aZ(), sZ(), uZ.delete(fZ)
      }
    }
  },
  44739: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => mZ,
      E: () => jZ,
      G: () => BZ,
      K: () => RZ,
      b: () => hZ,
      c: () => nZ,
      g: () => DZ,
      k: () => JZ,
      n: () => xZ,
      r: () => AZ,
      t: () => HZ,
      x: () => lZ
    });
    var aZ = QZ(3420),
      sZ = QZ(1621),
      GZ = QZ(44742),
      pZ = QZ(1247),
      yZ = QZ(826),
      rZ = QZ(6303),
      NZ = QZ(6314),
      gZ = QZ(44760),
      IZ = QZ(39726);
    const CZ = 8388608,
      KZ = 65536;
    const vZ = 1e3,
      uZ = 3e4,
      qZ = gZ.d,
      zZ = 2,
      hZ = 6e4,
      oZ = 2;
    class nZ extends Error {
      constructor(ZZ, fZ, QZ) {
        super(`${"fetch"===ZZ?"fetching":"decoding"} ${fZ} failed`, QZ), this.stage = ZZ, this.source = fZ, this.name = "ShellImageError"
      }
    }
    async function JZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aZ.v,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return WZ(await cZ(ZZ, fZ), "string" === typeof ZZ ? ZZ : null, QZ)
    }
    async function cZ(ZZ, fZ) {
      if ("string" !== typeof ZZ) return ZZ;
      try {
        return await fZ(ZZ)
      } catch (QZ) {
        throw new nZ("fetch", ZZ, {
          cause: QZ
        })
      }
    }
    let bZ = null;

    function AZ(ZZ) {
      bZ = ZZ
    }
    async function WZ(ZZ, fZ, QZ) {
      const aZ = bZ,
        sZ = null === aZ ? 0 : performance.now();
      let GZ, pZ = 0;
      try {
        const fZ = new Blob([ZZ.slice()], {
            type: "image/png"
          }),
          sZ = createImageBitmap(fZ, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: QZ
          });
        pZ = null === aZ ? 0 : performance.now(), GZ = await sZ
      } catch (yZ) {
        throw new nZ("decode", null !== fZ && void 0 !== fZ ? fZ : `${ZZ.byteLength} bytes`, {
          cause: yZ
        })
      }
      if (null !== aZ) try {
        aZ({
          url: fZ,
          bytes: ZZ.byteLength,
          width: GZ.width,
          height: GZ.height,
          startMs: sZ,
          returnedMs: pZ,
          resolvedMs: performance.now()
        })
      } catch (rZ) {
        console.warn("an image decode listener threw", rZ)
      }
      return GZ
    }
    async function SZ(ZZ, fZ, QZ) {
      const aZ = URL.createObjectURL(new Blob([ZZ.slice()], {
        type: "image/png"
      }));
      try {
        const ZZ = new Image;
        return ZZ.src = aZ, await ZZ.decode(), await createImageBitmap(ZZ, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: QZ
        })
      } catch (sZ) {
        throw new nZ("decode", null !== fZ && void 0 !== fZ ? fZ : `${ZZ.byteLength} bytes`, {
          cause: sZ
        })
      } finally {
        URL.revokeObjectURL(aZ)
      }
    }
    let LZ = null;
    const eZ = new Map;
    let MZ = 1;
    const XZ = new Map;

    function dZ(ZZ) {
      if ("undefined" === typeof window) return null;
      const fZ = new URLSearchParams(window.location.search).get(ZZ);
      if (null !== fZ) return fZ;
      try {
        return window.localStorage.getItem(ZZ)
      } catch {
        return null
      }
    }

    function EZ() {
      var ZZ;
      if (void 0 === (null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.SZZ) || (0, NZ.q)()) return !1;
      const fZ = dZ("labImageLevels");
      return "on" === fZ || "off" === fZ ? "on" === fZ : (0, IZ.c)()
    }
    let tZ = !1;
    async function iZ(ZZ, fZ, QZ) {
      if (!EZ()) return null;
      const aZ = await (0, GZ.j)(ZZ, "flipY" === fZ, QZ.bleed).catch((ZZ => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", ZZ), "not_sent")));
      return "string" === typeof aZ ? (rZ = aZ, tZ || (tZ = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${rZ} (said once a page)`), (0, sZ.logClientLineFromEveryPage)("image_levels_missing", {
        ...(0, pZ.d)(),
        why: rZ,
        site: yZ.siteUsed
      })), null) : PZ(aZ);
      var rZ
    }

    function HZ(ZZ) {
      return EZ() ? PZ(ZZ()) : null
    }

    function PZ(ZZ) {
      var fZ;
      let {
        width: QZ,
        height: aZ,
        texels: sZ
      } = ZZ;
      if (void 0 === (null === (fZ = LZ) || void 0 === fZ ? void 0 : fZ.SZZ)) return null;
      const GZ = MZ++;
      return LZ.SZZ(GZ, QZ, aZ, sZ), {
        id: GZ,
        width: QZ,
        height: aZ
      }
    }
    const UZ = new Map,
      kZ = new Map;
    let VZ = null;

    function DZ(ZZ) {
      var fZ;
      if (LZ = ZZ, null !== ZZ) {
        null === (fZ = ZZ.pT) || void 0 === fZ || fZ.call(ZZ, FZ), EZ() && (0, GZ.o)();
        for (const [fZ, QZ] of eZ) YZ(ZZ, fZ, QZ);
        eZ.clear()
      }
    }

    function YZ(ZZ, fZ, QZ) {
      XZ.has(fZ) && void 0 !== ZZ.lT ? ZZ.lT(fZ, QZ) : ZZ.rT(fZ, QZ)
    }

    function OZ(ZZ, fZ) {
      LZ ? YZ(LZ, ZZ, fZ) : eZ.set(ZZ, fZ)
    }

    function FZ(ZZ) {
      const fZ = XZ.get(ZZ);
      void 0 !== fZ && (fZ.wanted = !0, TZ(ZZ, fZ))
    }

    function TZ(ZZ, fZ) {
      if (fZ.trying || !fZ.wanted || XZ.get(ZZ) !== fZ) return;
      const QZ = function(ZZ) {
        const fZ = null === ZZ.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          QZ = fZ && ZZ.failures >= oZ && ZZ.failures % 2 === 0 ? "image" : "blob";
        if (ZZ.unsettled[QZ] < zZ) return QZ;
        const aZ = "image" === QZ ? "blob" : "image";
        return ("blob" === aZ || fZ) && ZZ.unsettled[aZ] < zZ ? aZ : null
      }(fZ);
      null !== QZ ? (fZ.trying = !0, (0, gZ.n)((aZ => {
        XZ.get(ZZ) === fZ && fZ.wanted ? function(ZZ, fZ, QZ, aZ) {
          fZ.unsettled[QZ]++;
          let sZ = !1;
          const GZ = setTimeout((() => {
              yZ(new Error(`unsettled after ${qZ} ms`))
            }), qZ),
            pZ = () => !sZ && (sZ = !0, clearTimeout(GZ), fZ.trying = !1, aZ(), !0),
            yZ = QZ => {
              pZ() && XZ.get(ZZ) === fZ && fZ.wanted && (fZ.failures++, (0, gZ.f)(), 1 === fZ.failures && console.warn(`shellImages: decoding image ${ZZ} again failed; trying again until it decodes`, QZ), setTimeout((() => {
                TZ(ZZ, fZ)
              }), Math.min(vZ * 2 ** (fZ.failures - 1), uZ)))
            };
          let rZ = !0;
          const NZ = () => {
              rZ && (rZ = !1, fZ.unsettled[QZ]--, fZ.blocked && (fZ.blocked = !1, TZ(ZZ, fZ)))
            },
            IZ = setTimeout(NZ, hZ),
            CZ = () => {
              clearTimeout(IZ), NZ()
            };
          (async function(ZZ, fZ) {
            if (null !== ZZ.rederive) return ZZ.rederive();
            return ("image" === fZ ? SZ : WZ)(ZZ.bytes, ZZ.url, ZZ.orientation)
          })(fZ, QZ).then((QZ => {
            pZ(), XZ.get(ZZ) === fZ && fZ.wanted ? (fZ.wanted = !1, fZ.failures = 0, (0, gZ.j)(), OZ(ZZ, QZ)) : QZ.close(), CZ()
          }), (ZZ => {
            yZ(ZZ), CZ()
          }))
        }(ZZ, fZ, QZ, aZ) : (fZ.trying = !1, aZ())
      }))) : fZ.blocked = !0
    }

    function RZ() {
      var ZZ;
      return "function" === typeof(null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.LZZ)
    }

    function mZ(ZZ, fZ, QZ) {
      const aZ = LZ;
      if (void 0 === (null === aZ || void 0 === aZ ? void 0 : aZ.LZZ)) return null;
      const sZ = MZ++;
      return aZ.LZZ(sZ, fZ, QZ, ZZ), sZ
    }

    function lZ(ZZ, fZ, QZ, aZ) {
      const sZ = MZ++;
      if ((0, NZ.q)()) {
        const GZ = ZZ.width * ZZ.height * 4;
        XZ.set(sZ, {
          bytes: fZ,
          rederive: QZ,
          decodedBytes: GZ,
          url: aZ,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, gZ.m)(fZ.byteLength, GZ)
      }
      return OZ(sZ, ZZ), sZ
    }
    async function xZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.v,
        sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (GZ && "string" === typeof fZ && function() {
          if (null === VZ) {
            if ("undefined" === typeof window) return !1;
            VZ = "off" !== dZ("labAtlasReuse")
          }
          return VZ
        }()) {
        const aZ = function(ZZ, fZ, QZ, aZ) {
          const sZ = `${QZ} ${ZZ}`,
            GZ = UZ.get(sZ);
          if (void 0 === GZ) {
            const GZ = {
              key: sZ,
              holders: new Set([aZ]),
              loaded: wZ(ZZ, fZ, QZ, !0)
            };
            return UZ.set(sZ, GZ), GZ.loaded.then((ZZ => {
              kZ.set(ZZ.id, GZ)
            }), (() => {
              UZ.get(sZ) === GZ && UZ.delete(sZ)
            })), GZ.loaded
          }
          if (GZ.holders.has(aZ)) return null;
          return GZ.holders.add(aZ), GZ.loaded.catch((() => wZ(ZZ, fZ, QZ, !0)))
        }(fZ, QZ, sZ, ZZ);
        if (null !== aZ) return aZ
      }
      return wZ(fZ, QZ, sZ, GZ, pZ)
    }
    async function wZ(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const GZ = "string" === typeof ZZ ? ZZ : null,
        pZ = await cZ(ZZ, fZ),
        yZ = null === sZ ? null : await iZ(pZ, QZ, sZ);
      if (null !== yZ) return yZ;
      const IZ = await WZ(pZ, GZ, QZ),
        {
          width: vZ,
          height: uZ
        } = IZ,
        qZ = MZ++,
        zZ = vZ * uZ * 4;
      if (aZ && zZ >= ((0, rZ.g)() ? KZ : CZ) || (0, NZ.q)()) {
        const ZZ = 0 === pZ.byteOffset && pZ.byteLength === pZ.buffer.byteLength ? pZ : pZ.slice();
        XZ.set(qZ, {
          bytes: ZZ,
          rederive: null,
          decodedBytes: zZ,
          url: GZ,
          orientation: QZ,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, gZ.m)(ZZ.byteLength, zZ)
      }
      return OZ(qZ, IZ), {
        id: qZ,
        width: vZ,
        height: uZ
      }
    }

    function jZ(ZZ, fZ) {
      const QZ = kZ.get(fZ);
      void 0 !== QZ && (!QZ.holders.delete(ZZ) || QZ.holders.size > 0) || Zf(fZ)
    }

    function BZ(ZZ) {
      const fZ = kZ.get(ZZ);
      void 0 !== fZ && fZ.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ZZ} is shared: releaseHeldImage releases it once its last holder does`) : Zf(ZZ)
    }

    function Zf(ZZ) {
      var fZ;
      const QZ = kZ.get(ZZ);
      void 0 !== QZ && (kZ.delete(ZZ), UZ.get(QZ.key) === QZ && UZ.delete(QZ.key)),
        function(ZZ) {
          const fZ = XZ.get(ZZ);
          void 0 !== fZ && (XZ.delete(ZZ), (0, gZ.m)(fZ.bytes.byteLength, fZ.decodedBytes, -1))
        }(ZZ);
      const aZ = eZ.get(ZZ);
      if (aZ) return aZ.close(), void eZ.delete(ZZ);
      null === (fZ = LZ) || void 0 === fZ || fZ.jT(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);