export const id = 349;
export const ids = [349];
export const modules = {
  44757: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      f: () => nw,
      j: () => Mw,
      m: () => tw,
      q: () => Yw,
      u: () => mw
    });
    const sw = 4,
      Kw = 1e4;
    let ow = 0,
      vw = 0,
      Ow = 0,
      Ww = 0,
      Sw = 0,
      Cw = 0,
      Hw = !1;
    const bw = [];

    function mw(ww) {
      bw.push(ww), Dw()
    }

    function Dw() {
      if (!Hw) {
        Hw = !0;
        try {
          for (; Cw < sw && bw.length > 0;) {
            const ww = bw.shift();
            Cw++;
            let dw = !1;
            const xw = () => {
                dw || (dw = !0, clearTimeout(sw), Cw--, Dw())
              },
              sw = setTimeout(xw, Kw);
            ww(xw)
          }
        } finally {
          Hw = !1
        }
      }
    }

    function Yw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      ow += xw, vw += xw * ww, Ow += xw * dw
    }

    function tw() {
      Ww++
    }

    function Mw() {
      Sw++
    }

    function nw() {
      return {
        keptImages: ow,
        keptImageKiB: Math.round(vw / 1024),
        keptDecodedKiB: Math.round(Ow / 1024),
        imageRedecodes: Ww,
        imageRedecodeFailures: Sw
      }
    }
  },
  44651: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Pw,
      f: () => bw,
      g: () => Vw,
      k: () => Nw,
      n: () => Iw,
      q: () => yw
    });
    var sw = xw(933),
      Kw = xw(14),
      ow = xw(17),
      vw = xw(6561),
      Ow = xw(1693),
      Ww = xw(39771),
      Sw = xw(1023),
      Cw = xw(106),
      Hw = xw(924);

    function bw() {
      var ww;
      const dw = (0, vw.O)(),
        xw = function(ww, dw) {
          return {
            sampleCount: ww.antiAliasing ? 4 : 1,
            n: (0, vw.C)(ww.pixelScale, dw),
            pixelated: (0, vw.B)(ww.pixelSmoothing)
          }
        }(Kw.c.get("clientEscMenuOptions"), dw);
      return xw.sampleCount > 1 && (0, Ww.c)() && (xw.sampleCount = 1), xw.n = null !== (ww = (0, Ww.w)()) && void 0 !== ww ? ww : xw.n, sw.j.includes((0, Cw.getSoftwareRenderer)()) && (xw.sampleCount = 1, xw.n = Math.max(xw.n, (0, vw.C)(Hw.o.pixelScale, dw))), xw
    }
    let mw = null,
      Dw = null;
    const Yw = new Set;
    let tw = null;

    function Mw() {
      for (const ww of Yw) ww()
    }

    function nw() {
      if (null === mw) {
        const ww = document.createElement("div");
        ww.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ww.setAttribute("aria-hidden", "true"), document.body.append(ww), Dw = ww, mw = new vw.e(ww, Mw)
      }
      return mw
    }

    function Vw(ww) {
      const dw = (0, vw.q)(),
        [xw, sw] = nw().size(dw);
      return (0, vw.m)(xw, sw, dw, ww.n)
    }

    function Iw(ww) {
      var dw, xw, sw, Kw;
      const ow = (0, vw.q)(),
        [Ww, Sw] = nw().size(ow);
      if (Ww <= 0 || Sw <= 0) return null;
      const Cw = (0, vw.m)(Ww, Sw, ow, bw().n);
      return (0, vw.i)(ww, Cw), ww.style.left = `${null!==(dw=null===(xw=tw)||void 0===xw?void 0:xw.rect.left)&&void 0!==dw?dw:0}px`, ww.style.top = `${null!==(sw=null===(Kw=tw)||void 0===Kw?void 0:Kw.rect.top)&&void 0!==sw?sw:0}px`, (0, Ow.Kb)(ww.style, tw), Cw
    }

    function Nw(ww) {
      tw = ww, nw(), (0, Ow.Db)(Dw.style, ww, ""), Mw()
    }

    function Pw(ww, dw) {
      ww.style.imageRendering = (0, vw.S)(dw.pixelated)
    }

    function yw(ww, dw) {
      const xw = (0, ow.q)("appManagerUpdated|clientEscMenuOptions", (() => {
          Pw(ww, bw()), dw()
        })),
        sw = (0, Ww.H)(dw),
        Kw = (0, Sw.n)(dw);
      return nw(), Yw.add(dw), () => {
        xw(), sw(), Kw(), Yw.delete(dw)
      }
    }
  },
  44721: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => dd,
      E: () => Zw,
      c: () => Vw,
      g: () => Nw,
      j: () => Rw,
      m: () => Pw,
      p: () => Lw,
      q: () => fw,
      r: () => uw,
      v: () => Bw,
      y: () => Xw,
      z: () => wd
    });
    var sw = xw(4181),
      Kw = xw(1696),
      ow = xw(44728),
      vw = xw(1279),
      Ow = xw(879),
      Ww = xw(44737),
      Sw = xw(6464),
      Cw = xw(6472),
      Hw = xw(44757),
      bw = xw(39785);
    const mw = 8388608,
      Dw = 65536;
    const Yw = 1e3,
      tw = 3e4,
      Mw = Hw.e,
      nw = 2,
      Vw = 6e4,
      Iw = 2;
    class Nw extends Error {
      constructor(ww, dw, xw) {
        super(`${"fetch"===ww?"fetching":"decoding"} ${dw} failed`, xw), this.stage = ww, this.source = dw, this.name = "ShellImageError"
      }
    }
    async function Pw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sw.C,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Jw(await yw(ww, dw), "string" === typeof ww ? ww : null, xw)
    }
    async function yw(ww, dw) {
      if ("string" !== typeof ww) return ww;
      try {
        return await dw(ww)
      } catch (xw) {
        throw new Nw("fetch", ww, {
          cause: xw
        })
      }
    }
    let Ew = null;

    function fw(ww) {
      Ew = ww
    }
    async function Jw(ww, dw, xw) {
      const sw = Ew,
        Kw = null === sw ? 0 : performance.now();
      let ow, vw = 0;
      try {
        const dw = new Blob([ww.slice()], {
            type: "image/png"
          }),
          Kw = createImageBitmap(dw, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: xw
          });
        vw = null === sw ? 0 : performance.now(), ow = await Kw
      } catch (Ow) {
        throw new Nw("decode", null !== dw && void 0 !== dw ? dw : `${ww.byteLength} bytes`, {
          cause: Ow
        })
      }
      if (null !== sw) try {
        sw({
          url: dw,
          bytes: ww.byteLength,
          width: ow.width,
          height: ow.height,
          startMs: Kw,
          returnedMs: vw,
          resolvedMs: performance.now()
        })
      } catch (Ww) {
        console.warn("an image decode listener threw", Ww)
      }
      return ow
    }
    async function pw(ww, dw, xw) {
      const sw = URL.createObjectURL(new Blob([ww.slice()], {
        type: "image/png"
      }));
      try {
        const ww = new Image;
        return ww.src = sw, await ww.decode(), await createImageBitmap(ww, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: xw
        })
      } catch (Kw) {
        throw new Nw("decode", null !== dw && void 0 !== dw ? dw : `${ww.byteLength} bytes`, {
          cause: Kw
        })
      } finally {
        URL.revokeObjectURL(sw)
      }
    }
    let Tw = null;
    const Uw = new Map;
    let iw = 1;
    const aw = new Map;

    function Aw(ww) {
      if ("undefined" === typeof window) return null;
      const dw = new URLSearchParams(window.location.search).get(ww);
      if (null !== dw) return dw;
      try {
        return window.localStorage.getItem(ww)
      } catch {
        return null
      }
    }

    function jw() {
      var ww;
      if (void 0 === (null === (ww = Tw) || void 0 === ww ? void 0 : ww.mdw) || (0, Cw.n)()) return !1;
      const dw = Aw("labImageLevels");
      return "on" === dw || "off" === dw ? "on" === dw : (0, bw.h)()
    }
    let hw = !1;
    async function qw(ww, dw, xw) {
      if (!jw()) return null;
      const sw = hw ? null : new Ww.b,
        Sw = await (0, ow.g)(ww, "flipY" === dw, xw.bleed, sw).catch((ww => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", ww), "not_sent")));
      return "string" === typeof Sw ? (function(ww, dw) {
        hw || null === dw || (hw = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${ww} (said once a page)`), (0, Kw.logClientLineFromEveryPage)("image_levels_missing", {
          ...(0, vw.d)(),
          why: ww,
          site: Ow.siteUsed,
          ...dw.report((0, ow.e)())
        }))
      }(Sw, sw), null) : (null === sw || void 0 === sw || sw.end(), rw(Sw))
    }

    function uw(ww) {
      return jw() ? rw(ww()) : null
    }

    function rw(ww) {
      var dw;
      let {
        width: xw,
        height: sw,
        texels: Kw
      } = ww;
      if (void 0 === (null === (dw = Tw) || void 0 === dw ? void 0 : dw.mdw)) return null;
      const ow = iw++;
      return Tw.mdw(ow, xw, sw, Kw), {
        id: ow,
        width: xw,
        height: sw
      }
    }
    const lw = new Map,
      kw = new Map;
    let Qw = null;

    function Rw(ww) {
      var dw;
      if (Tw = ww, null !== ww) {
        null === (dw = ww.bZ) || void 0 === dw || dw.call(ww, Gw), jw() && (0, ow.n)();
        for (const [dw, xw] of Uw) zw(ww, dw, xw);
        Uw.clear()
      }
    }

    function zw(ww, dw, xw) {
      aw.has(dw) && void 0 !== ww.uZ ? ww.uZ(dw, xw) : ww.nZ(dw, xw)
    }

    function ew(ww, dw) {
      Tw ? zw(Tw, ww, dw) : Uw.set(ww, dw)
    }

    function Gw(ww) {
      const dw = aw.get(ww);
      void 0 !== dw && (dw.wanted = !0, Fw(ww, dw))
    }

    function Fw(ww, dw) {
      if (dw.trying || !dw.wanted || aw.get(ww) !== dw) return;
      const xw = function(ww) {
        const dw = null === ww.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          xw = dw && ww.failures >= Iw && ww.failures % 2 === 0 ? "image" : "blob";
        if (ww.unsettled[xw] < nw) return xw;
        const sw = "image" === xw ? "blob" : "image";
        return ("blob" === sw || dw) && ww.unsettled[sw] < nw ? sw : null
      }(dw);
      null !== xw ? (dw.trying = !0, (0, Hw.u)((sw => {
        aw.get(ww) === dw && dw.wanted ? function(ww, dw, xw, sw) {
          dw.unsettled[xw]++;
          let Kw = !1;
          const ow = setTimeout((() => {
              Ow(new Error(`unsettled after ${Mw} ms`))
            }), Mw),
            vw = () => !Kw && (Kw = !0, clearTimeout(ow), dw.trying = !1, sw(), !0),
            Ow = xw => {
              vw() && aw.get(ww) === dw && dw.wanted && (dw.failures++, (0, Hw.j)(), 1 === dw.failures && console.warn(`shellImages: decoding image ${ww} again failed; trying again until it decodes`, xw), setTimeout((() => {
                Fw(ww, dw)
              }), Math.min(Yw * 2 ** (dw.failures - 1), tw)))
            };
          let Ww = !0;
          const Sw = () => {
              Ww && (Ww = !1, dw.unsettled[xw]--, dw.blocked && (dw.blocked = !1, Fw(ww, dw)))
            },
            Cw = setTimeout(Sw, Vw),
            bw = () => {
              clearTimeout(Cw), Sw()
            };
          (async function(ww, dw) {
            if (null !== ww.rederive) return ww.rederive();
            return ("image" === dw ? pw : Jw)(ww.bytes, ww.url, ww.orientation)
          })(dw, xw).then((xw => {
            vw(), aw.get(ww) === dw && dw.wanted ? (dw.wanted = !1, dw.failures = 0, (0, Hw.m)(), ew(ww, xw)) : xw.close(), bw()
          }), (ww => {
            Ow(ww), bw()
          }))
        }(ww, dw, xw, sw) : (dw.trying = !1, sw())
      }))) : dw.blocked = !0
    }

    function Zw() {
      var ww;
      return "function" === typeof(null === (ww = Tw) || void 0 === ww ? void 0 : ww.Ddw)
    }

    function Xw(ww, dw, xw) {
      const sw = Tw;
      if (void 0 === (null === sw || void 0 === sw ? void 0 : sw.Ddw)) return null;
      const Kw = iw++;
      return sw.Ddw(Kw, dw, xw, ww), Kw
    }

    function Bw(ww, dw, xw, sw) {
      const Kw = iw++;
      if ((0, Cw.n)()) {
        const ow = ww.width * ww.height * 4;
        aw.set(Kw, {
          bytes: dw,
          rederive: xw,
          decodedBytes: ow,
          url: sw,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, Hw.q)(dw.byteLength, ow)
      }
      return ew(Kw, ww), Kw
    }
    async function Lw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sw.C,
        Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        ow = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (ow && "string" === typeof dw && function() {
          if (null === Qw) {
            if ("undefined" === typeof window) return !1;
            Qw = "off" !== Aw("labAtlasReuse")
          }
          return Qw
        }()) {
        const sw = function(ww, dw, xw, sw) {
          const Kw = `${xw} ${ww}`,
            ow = lw.get(Kw);
          if (void 0 === ow) {
            const ow = {
              key: Kw,
              holders: new Set([sw]),
              loaded: gw(ww, dw, xw, !0)
            };
            return lw.set(Kw, ow), ow.loaded.then((ww => {
              kw.set(ww.id, ow)
            }), (() => {
              lw.get(Kw) === ow && lw.delete(Kw)
            })), ow.loaded
          }
          if (ow.holders.has(sw)) return null;
          return ow.holders.add(sw), ow.loaded.catch((() => gw(ww, dw, xw, !0)))
        }(dw, xw, Kw, ww);
        if (null !== sw) return sw
      }
      return gw(dw, xw, Kw, ow, vw)
    }
    async function gw(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const ow = "string" === typeof ww ? ww : null,
        vw = await yw(ww, dw),
        Ow = null === Kw ? null : await qw(vw, xw, Kw);
      if (null !== Ow) return Ow;
      const Ww = await Jw(vw, ow, xw),
        {
          width: bw,
          height: Yw
        } = Ww,
        tw = iw++,
        Mw = bw * Yw * 4;
      if (sw && Mw >= ((0, Sw.h)() ? Dw : mw) || (0, Cw.n)()) {
        const ww = 0 === vw.byteOffset && vw.byteLength === vw.buffer.byteLength ? vw : vw.slice();
        aw.set(tw, {
          bytes: ww,
          rederive: null,
          decodedBytes: Mw,
          url: ow,
          orientation: xw,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, Hw.q)(ww.byteLength, Mw)
      }
      return ew(tw, Ww), {
        id: tw,
        width: bw,
        height: Yw
      }
    }

    function wd(ww, dw) {
      const xw = kw.get(dw);
      void 0 !== xw && (!xw.holders.delete(ww) || xw.holders.size > 0) || xd(dw)
    }

    function dd(ww) {
      const dw = kw.get(ww);
      void 0 !== dw && dw.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ww} is shared: releaseHeldImage releases it once its last holder does`) : xd(ww)
    }

    function xd(ww) {
      var dw;
      const xw = kw.get(ww);
      void 0 !== xw && (kw.delete(ww), lw.get(xw.key) === xw && lw.delete(xw.key)),
        function(ww) {
          const dw = aw.get(ww);
          void 0 !== dw && (aw.delete(ww), (0, Hw.q)(dw.bytes.byteLength, dw.decodedBytes, -1))
        }(ww);
      const sw = Uw.get(ww);
      if (sw) return sw.close(), void Uw.delete(ww);
      null === (dw = Tw) || void 0 === dw || dw.FX(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);