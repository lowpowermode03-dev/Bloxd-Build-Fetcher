export const id = 351;
export const ids = [351];
export const modules = {
  45089: (DD, ED, aD) => {
    function cD(DD) {
      return "string" === typeof DD ? DD : DD.key
    }
    aD.d(ED, {
      b: () => mD,
      c: () => cD
    });
    class mD {
      constructor(DD, ED) {
        this.layout = ED, this.layers = new Map;
        const aD = DD.split("\n"),
          cD = ED.imagesPerAtlas.reduce(((DD, ED) => DD + ED), 0);
        aD.length === cD && ED.blockAtlasUrls.length === ED.imagesPerAtlas.length ? aD.forEach(((DD, ED) => {
          this.layers.set(DD, ED)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aD.length} texture names for the built atlas's ${cD} layers`)
      }
      cell(DD, ED) {
        const aD = this.layers.get(DD);
        if (void 0 === aD) return null;
        const {
          blockAtlasUrls: cD,
          imagesPerAtlas: mD,
          blockAtlasWidth: kD
        } = this.layout;
        let TD = 0,
          vD = aD;
        for (; vD >= mD[TD];) vD -= mD[TD], TD++;
        return {
          key: `atlas:${aD}`,
          sheetUrl: cD[TD],
          top: vD * kD,
          size: kD,
          fileUrl: ED
        }
      }
    }
  },
  45094: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      f: () => eD,
      j: () => VD,
      k: () => jD,
      n: () => FD,
      r: () => SD
    });
    const cD = 4,
      mD = 1e4;
    let kD = 0,
      TD = 0,
      vD = 0,
      nD = 0,
      sD = 0,
      ID = 0,
      uD = !1;
    const yD = [];

    function SD(DD) {
      yD.push(DD), CD()
    }

    function CD() {
      if (!uD) {
        uD = !0;
        try {
          for (; ID < cD && yD.length > 0;) {
            const DD = yD.shift();
            ID++;
            let ED = !1;
            const aD = () => {
                ED || (ED = !0, clearTimeout(cD), ID--, CD())
              },
              cD = setTimeout(aD, mD);
            DD(aD)
          }
        } finally {
          uD = !1
        }
      }
    }

    function FD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      kD += aD, TD += aD * DD, vD += aD * ED
    }

    function jD() {
      nD++
    }

    function VD() {
      sD++
    }

    function eD() {
      return {
        keptImages: kD,
        keptImageKiB: Math.round(TD / 1024),
        keptDecodedKiB: Math.round(vD / 1024),
        imageRedecodes: nD,
        imageRedecodeFailures: sD
      }
    }
  },
  44979: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => MD,
      f: () => yD,
      g: () => bD,
      k: () => wD,
      o: () => WD,
      q: () => AD
    });
    var cD = aD(855),
      mD = aD(25),
      kD = aD(28),
      TD = aD(6678),
      vD = aD(1656),
      nD = aD(39954),
      sD = aD(944),
      ID = aD(104),
      uD = aD(847);

    function yD() {
      var DD;
      const ED = (0, TD.J)(),
        aD = function(DD, ED) {
          return {
            sampleCount: DD.antiAliasing ? 4 : 1,
            n: (0, TD.z)(DD.pixelScale, ED),
            pixelated: (0, TD.v)(DD.pixelSmoothing)
          }
        }(mD.d.get("clientEscMenuOptions"), ED);
      return aD.sampleCount > 1 && (0, nD.d)() && (aD.sampleCount = 1), aD.n = null !== (DD = (0, nD.E)()) && void 0 !== DD ? DD : aD.n, cD.j.includes((0, ID.getSoftwareRenderer)()) && (aD.sampleCount = 1, aD.n = Math.max(aD.n, (0, TD.z)(uD.x.pixelScale, ED))), aD
    }
    let SD = null,
      CD = null;
    const FD = new Set;
    let jD = null;

    function VD() {
      for (const DD of FD) DD()
    }

    function eD() {
      if (null === SD) {
        const DD = document.createElement("div");
        DD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", DD.setAttribute("aria-hidden", "true"), document.body.append(DD), CD = DD, SD = new TD.e(DD, VD)
      }
      return SD
    }

    function bD(DD) {
      const ED = (0, TD.m)(),
        [aD, cD] = eD().size(ED);
      return (0, TD.k)(aD, cD, ED, DD.n)
    }

    function WD(DD) {
      var ED, aD, cD, mD;
      const kD = (0, TD.m)(),
        [nD, sD] = eD().size(kD);
      if (nD <= 0 || sD <= 0) return null;
      const ID = (0, TD.k)(nD, sD, kD, yD().n);
      return (0, TD.h)(DD, ID), DD.style.left = `${null!==(ED=null===(aD=jD)||void 0===aD?void 0:aD.rect.left)&&void 0!==ED?ED:0}px`, DD.style.top = `${null!==(cD=null===(mD=jD)||void 0===mD?void 0:mD.rect.top)&&void 0!==cD?cD:0}px`, (0, vD.Ib)(DD.style, jD), ID
    }

    function wD(DD) {
      jD = DD, eD(), (0, vD.Bb)(CD.style, DD, ""), VD()
    }

    function MD(DD, ED) {
      DD.style.imageRendering = (0, TD.L)(ED.pixelated)
    }

    function AD(DD, ED) {
      const aD = (0, kD.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          MD(DD, yD()), ED()
        })),
        cD = (0, nD.R)(ED),
        mD = (0, sD.s)(ED);
      return eD(), FD.add(ED), () => {
        aD(), cD(), mD(), FD.delete(ED)
      }
    }
  },
  45070: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => DE,
      C: () => UD,
      c: () => bD,
      f: () => wD,
      g: () => zD,
      k: () => MD,
      l: () => ZD,
      o: () => ND,
      q: () => XD,
      r: () => gD,
      t: () => pD,
      w: () => dD
    });
    var cD = aD(4148),
      mD = aD(1665),
      kD = aD(45077),
      TD = aD(1276),
      vD = aD(806),
      nD = aD(45080),
      sD = aD(6563),
      ID = aD(6575),
      uD = aD(45094),
      yD = aD(39963);
    const SD = 8388608,
      CD = 65536;
    const FD = 1e3,
      jD = 3e4,
      VD = uD.d,
      eD = 2,
      bD = 6e4,
      WD = 2;
    class wD extends Error {
      constructor(DD, ED, aD) {
        super(`${"fetch"===DD?"fetching":"decoding"} ${ED} failed`, aD), this.stage = DD, this.source = ED, this.name = "ShellImageError"
      }
    }
    async function MD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cD.E,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return GD(await AD(DD, ED), "string" === typeof DD ? DD : null, aD)
    }
    async function AD(DD, ED) {
      if ("string" !== typeof DD) return DD;
      try {
        return await ED(DD)
      } catch (aD) {
        throw new wD("fetch", DD, {
          cause: aD
        })
      }
    }
    let PD = null;

    function ND(DD) {
      PD = DD
    }
    async function GD(DD, ED, aD) {
      const cD = PD,
        mD = null === cD ? 0 : performance.now();
      let kD, TD = 0;
      try {
        const ED = new Blob([DD.slice()], {
            type: "image/png"
          }),
          mD = createImageBitmap(ED, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: aD
          });
        TD = null === cD ? 0 : performance.now(), kD = await mD
      } catch (vD) {
        throw new wD("decode", null !== ED && void 0 !== ED ? ED : `${DD.byteLength} bytes`, {
          cause: vD
        })
      }
      if (null !== cD) try {
        cD({
          url: ED,
          bytes: DD.byteLength,
          width: kD.width,
          height: kD.height,
          startMs: mD,
          returnedMs: TD,
          resolvedMs: performance.now()
        })
      } catch (nD) {
        console.warn("an image decode listener threw", nD)
      }
      return kD
    }
    async function tD(DD, ED, aD) {
      const cD = URL.createObjectURL(new Blob([DD.slice()], {
        type: "image/png"
      }));
      try {
        const DD = new Image;
        return DD.src = cD, await DD.decode(), await createImageBitmap(DD, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: aD
        })
      } catch (mD) {
        throw new wD("decode", null !== ED && void 0 !== ED ? ED : `${DD.byteLength} bytes`, {
          cause: mD
        })
      } finally {
        URL.revokeObjectURL(cD)
      }
    }
    let KD = null;
    const HD = new Map;
    let QD = 1;
    const rD = new Map;

    function qD(DD) {
      if ("undefined" === typeof window) return null;
      const ED = new URLSearchParams(window.location.search).get(DD);
      if (null !== ED) return ED;
      try {
        return window.localStorage.getItem(DD)
      } catch {
        return null
      }
    }

    function BD() {
      var DD;
      if (void 0 === (null === (DD = KD) || void 0 === DD ? void 0 : DD.pDD) || (0, ID.f)()) return !1;
      const ED = qD("labImageLevels");
      return "on" === ED || "off" === ED ? "on" === ED : (0, yD.c)()
    }
    let JD = !1;
    async function RD(DD, ED, aD) {
      if (!BD()) return null;
      const cD = JD ? null : new nD.d,
        sD = await (0, kD.i)(DD, "flipY" === ED, aD.bleed, cD).catch((DD => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", DD), "not_sent")));
      return "string" === typeof sD ? (function(DD, ED) {
        JD || null === ED || (JD = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${DD} (said once a page)`), (0, mD.logClientLineFromEveryPage)("image_levels_missing", {
          ...(0, TD.c)(),
          why: DD,
          site: vD.siteUsed,
          ...ED.report((0, kD.e)())
        }))
      }(sD, cD), null) : (null === cD || void 0 === cD || cD.end(), oD(sD))
    }

    function XD(DD) {
      return BD() ? oD(DD()) : null
    }

    function oD(DD) {
      var ED;
      let {
        width: aD,
        height: cD,
        texels: mD
      } = DD;
      if (void 0 === (null === (ED = KD) || void 0 === ED ? void 0 : ED.pDD)) return null;
      const kD = QD++;
      return KD.pDD(kD, aD, cD, mD), {
        id: kD,
        width: aD,
        height: cD
      }
    }
    const LD = new Map,
      xD = new Map;
    let iD = null;

    function zD(DD) {
      var ED;
      if (KD = DD, null !== DD) {
        null === (ED = DD.FY) || void 0 === ED || ED.call(DD, hD), BD() && (0, kD.p)();
        for (const [ED, aD] of HD) fD(DD, ED, aD);
        HD.clear()
      }
    }

    function fD(DD, ED, aD) {
      rD.has(ED) && void 0 !== DD.rY ? DD.rY(ED, aD) : DD.VY(ED, aD)
    }

    function lD(DD, ED) {
      KD ? fD(KD, DD, ED) : HD.set(DD, ED)
    }

    function hD(DD) {
      const ED = rD.get(DD);
      void 0 !== ED && (ED.wanted = !0, YD(DD, ED))
    }

    function YD(DD, ED) {
      if (ED.trying || !ED.wanted || rD.get(DD) !== ED) return;
      const aD = function(DD) {
        const ED = null === DD.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          aD = ED && DD.failures >= WD && DD.failures % 2 === 0 ? "image" : "blob";
        if (DD.unsettled[aD] < eD) return aD;
        const cD = "image" === aD ? "blob" : "image";
        return ("blob" === cD || ED) && DD.unsettled[cD] < eD ? cD : null
      }(ED);
      null !== aD ? (ED.trying = !0, (0, uD.r)((cD => {
        rD.get(DD) === ED && ED.wanted ? function(DD, ED, aD, cD) {
          ED.unsettled[aD]++;
          let mD = !1;
          const kD = setTimeout((() => {
              vD(new Error(`unsettled after ${VD} ms`))
            }), VD),
            TD = () => !mD && (mD = !0, clearTimeout(kD), ED.trying = !1, cD(), !0),
            vD = aD => {
              TD() && rD.get(DD) === ED && ED.wanted && (ED.failures++, (0, uD.j)(), 1 === ED.failures && console.warn(`shellImages: decoding image ${DD} again failed; trying again until it decodes`, aD), setTimeout((() => {
                YD(DD, ED)
              }), Math.min(FD * 2 ** (ED.failures - 1), jD)))
            };
          let nD = !0;
          const sD = () => {
              nD && (nD = !1, ED.unsettled[aD]--, ED.blocked && (ED.blocked = !1, YD(DD, ED)))
            },
            ID = setTimeout(sD, bD),
            yD = () => {
              clearTimeout(ID), sD()
            };
          (async function(DD, ED) {
            if (null !== DD.rederive) return DD.rederive();
            return ("image" === ED ? tD : GD)(DD.bytes, DD.url, DD.orientation)
          })(ED, aD).then((aD => {
            TD(), rD.get(DD) === ED && ED.wanted ? (ED.wanted = !1, ED.failures = 0, (0, uD.k)(), lD(DD, aD)) : aD.close(), yD()
          }), (DD => {
            vD(DD), yD()
          }))
        }(DD, ED, aD, cD) : (ED.trying = !1, cD())
      }))) : ED.blocked = !0
    }

    function UD() {
      var DD;
      return "function" === typeof(null === (DD = KD) || void 0 === DD ? void 0 : DD.gDD)
    }

    function pD(DD, ED, aD) {
      const cD = KD;
      if (void 0 === (null === cD || void 0 === cD ? void 0 : cD.gDD)) return null;
      const mD = QD++;
      return cD.gDD(mD, ED, aD, DD), mD
    }

    function gD(DD, ED, aD, cD) {
      const mD = QD++;
      if ((0, ID.f)()) {
        const kD = DD.width * DD.height * 4;
        rD.set(mD, {
          bytes: ED,
          rederive: aD,
          decodedBytes: kD,
          url: cD,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, uD.n)(ED.byteLength, kD)
      }
      return lD(mD, DD), mD
    }
    async function ZD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD.E,
        mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        kD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (kD && "string" === typeof ED && function() {
          if (null === iD) {
            if ("undefined" === typeof window) return !1;
            iD = "off" !== qD("labAtlasReuse")
          }
          return iD
        }()) {
        const cD = function(DD, ED, aD, cD) {
          const mD = `${aD} ${DD}`,
            kD = LD.get(mD);
          if (void 0 === kD) {
            const kD = {
              key: mD,
              holders: new Set([cD]),
              loaded: OD(DD, ED, aD, !0)
            };
            return LD.set(mD, kD), kD.loaded.then((DD => {
              xD.set(DD.id, kD)
            }), (() => {
              LD.get(mD) === kD && LD.delete(mD)
            })), kD.loaded
          }
          if (kD.holders.has(cD)) return null;
          return kD.holders.add(cD), kD.loaded.catch((() => OD(DD, ED, aD, !0)))
        }(ED, aD, mD, DD);
        if (null !== cD) return cD
      }
      return OD(ED, aD, mD, kD, TD)
    }
    async function OD(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const kD = "string" === typeof DD ? DD : null,
        TD = await AD(DD, ED),
        vD = null === mD ? null : await RD(TD, aD, mD);
      if (null !== vD) return vD;
      const nD = await GD(TD, kD, aD),
        {
          width: yD,
          height: FD
        } = nD,
        jD = QD++,
        VD = yD * FD * 4;
      if (cD && VD >= ((0, sD.i)() ? CD : SD) || (0, ID.f)()) {
        const DD = 0 === TD.byteOffset && TD.byteLength === TD.buffer.byteLength ? TD : TD.slice();
        rD.set(jD, {
          bytes: DD,
          rederive: null,
          decodedBytes: VD,
          url: kD,
          orientation: aD,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, uD.n)(DD.byteLength, VD)
      }
      return lD(jD, nD), {
        id: jD,
        width: yD,
        height: FD
      }
    }

    function dD(DD, ED) {
      const aD = xD.get(ED);
      void 0 !== aD && (!aD.holders.delete(DD) || aD.holders.size > 0) || EE(ED)
    }

    function DE(DD) {
      const ED = xD.get(DD);
      void 0 !== ED && ED.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${DD} is shared: releaseHeldImage releases it once its last holder does`) : EE(DD)
    }

    function EE(DD) {
      var ED;
      const aD = xD.get(DD);
      void 0 !== aD && (xD.delete(DD), LD.get(aD.key) === aD && LD.delete(aD.key)),
        function(DD) {
          const ED = rD.get(DD);
          void 0 !== ED && (rD.delete(DD), (0, uD.n)(ED.bytes.byteLength, ED.decodedBytes, -1))
        }(DD);
      const cD = HD.get(DD);
      if (cD) return cD.close(), void HD.delete(DD);
      null === (ED = KD) || void 0 === ED || ED.JY(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);