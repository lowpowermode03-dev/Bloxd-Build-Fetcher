export const id = 349;
export const ids = [349];
export const modules = {
  44712: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      f: () => Kh,
      i: () => Xh,
      k: () => fh,
      n: () => th,
      o: () => Th
    });
    const xh = 4,
      Vh = 1e4;
    let kh = 0,
      Oh = 0,
      vh = 0,
      Zh = 0,
      Rh = 0,
      nh = 0,
      oh = !1;
    const Wh = [];

    function Th(hh) {
      Wh.push(hh), Hh()
    }

    function Hh() {
      if (!oh) {
        oh = !0;
        try {
          for (; nh < xh && Wh.length > 0;) {
            const hh = Wh.shift();
            nh++;
            let bh = !1;
            const Bh = () => {
                bh || (bh = !0, clearTimeout(xh), nh--, Hh())
              },
              xh = setTimeout(Bh, Vh);
            hh(Bh)
          }
        } finally {
          oh = !1
        }
      }
    }

    function th(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      kh += Bh, Oh += Bh * hh, vh += Bh * bh
    }

    function fh() {
      Zh++
    }

    function Xh() {
      Rh++
    }

    function Kh() {
      return {
        keptImages: kh,
        keptImageKiB: Math.round(Oh / 1024),
        keptDecodedKiB: Math.round(vh / 1024),
        imageRedecodes: Zh,
        imageRedecodeFailures: Rh
      }
    }
  },
  44604: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Ch,
      f: () => Wh,
      j: () => mh,
      l: () => lh,
      p: () => wh,
      t: () => ih
    });
    var xh = Bh(872),
      Vh = Bh(19),
      kh = Bh(23),
      Oh = Bh(6490),
      vh = Bh(1594),
      Zh = Bh(39642),
      Rh = Bh(946),
      nh = Bh(87),
      oh = Bh(865);

    function Wh() {
      var hh;
      const bh = (0, Oh.D)(),
        Bh = function(hh, bh) {
          return {
            sampleCount: hh.antiAliasing ? 4 : 1,
            n: (0, Oh.y)(hh.pixelScale, bh),
            pixelated: (0, Oh.v)(hh.pixelSmoothing)
          }
        }(Vh.d.get("clientEscMenuOptions"), bh);
      return Bh.sampleCount > 1 && (0, Zh.d)() && (Bh.sampleCount = 1), Bh.n = null !== (hh = (0, Zh.B)()) && void 0 !== hh ? hh : Bh.n, xh.h.includes((0, nh.getSoftwareRenderer)()) && (Bh.sampleCount = 1, Bh.n = Math.max(Bh.n, (0, Oh.y)(oh.t.pixelScale, bh))), Bh
    }
    let Th = null,
      Hh = null;
    const th = new Set;
    let fh = null;

    function Xh() {
      for (const hh of th) hh()
    }

    function Kh() {
      if (null === Th) {
        const hh = document.createElement("div");
        hh.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", hh.setAttribute("aria-hidden", "true"), document.body.append(hh), Hh = hh, Th = new Oh.c(hh, Xh)
      }
      return Th
    }

    function mh(hh) {
      const bh = (0, Oh.j)(),
        [Bh, xh] = Kh().size(bh);
      return (0, Oh.h)(Bh, xh, bh, hh.n)
    }

    function wh(hh) {
      var bh, Bh, xh, Vh;
      const kh = (0, Oh.j)(),
        [Zh, Rh] = Kh().size(kh);
      if (Zh <= 0 || Rh <= 0) return null;
      const nh = (0, Oh.h)(Zh, Rh, kh, Wh().n);
      return (0, Oh.g)(hh, nh), hh.style.left = `${null!==(bh=null===(Bh=fh)||void 0===Bh?void 0:Bh.rect.left)&&void 0!==bh?bh:0}px`, hh.style.top = `${null!==(xh=null===(Vh=fh)||void 0===Vh?void 0:Vh.rect.top)&&void 0!==xh?xh:0}px`, (0, vh.Rb)(hh.style, fh), nh
    }

    function lh(hh) {
      fh = hh, Kh(), (0, vh.Lb)(Hh.style, hh, ""), Xh()
    }

    function Ch(hh, bh) {
      hh.style.imageRendering = (0, Oh.F)(bh.pixelated)
    }

    function ih(hh, bh) {
      const Bh = (0, kh.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          Ch(hh, Wh()), bh()
        })),
        xh = (0, Zh.M)(bh),
        Vh = (0, Rh.r)(bh);
      return Kh(), th.add(bh), () => {
        Bh(), xh(), Vh(), th.delete(bh)
      }
    }
  },
  44682: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => uh,
      D: () => hb,
      E: () => rh,
      d: () => mh,
      e: () => lh,
      i: () => jh,
      l: () => Ch,
      m: () => Mh,
      q: () => Qh,
      s: () => sh,
      v: () => Ah,
      x: () => Uh
    });
    var xh = Bh(4039),
      Vh = Bh(1600),
      kh = Bh(44691),
      Oh = Bh(1204),
      vh = Bh(810),
      Zh = Bh(44694),
      Rh = Bh(6360),
      nh = Bh(6369),
      oh = Bh(44712),
      Wh = Bh(39660);
    const Th = 8388608,
      Hh = 65536;
    const th = 1e3,
      fh = 3e4,
      Xh = oh.e,
      Kh = 2,
      mh = 6e4,
      wh = 2;
    class lh extends Error {
      constructor(hh, bh, Bh) {
        super(`${"fetch"===hh?"fetching":"decoding"} ${bh} failed`, Bh), this.stage = hh, this.source = bh, this.name = "ShellImageError"
      }
    }
    async function Ch(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xh.I,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Lh(await ih(hh, bh), "string" === typeof hh ? hh : null, Bh)
    }
    async function ih(hh, bh) {
      if ("string" !== typeof hh) return hh;
      try {
        return await bh(hh)
      } catch (Bh) {
        throw new lh("fetch", hh, {
          cause: Bh
        })
      }
    }
    let Yh = null;

    function Qh(hh) {
      Yh = hh
    }
    async function Lh(hh, bh, Bh) {
      const xh = Yh,
        Vh = null === xh ? 0 : performance.now();
      let kh, Oh = 0;
      try {
        const bh = new Blob([hh.slice()], {
            type: "image/png"
          }),
          Vh = createImageBitmap(bh, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Bh
          });
        Oh = null === xh ? 0 : performance.now(), kh = await Vh
      } catch (vh) {
        throw new lh("decode", null !== bh && void 0 !== bh ? bh : `${hh.byteLength} bytes`, {
          cause: vh
        })
      }
      if (null !== xh) try {
        xh({
          url: bh,
          bytes: hh.byteLength,
          width: kh.width,
          height: kh.height,
          startMs: Vh,
          returnedMs: Oh,
          resolvedMs: performance.now()
        })
      } catch (Zh) {
        console.warn("an image decode listener threw", Zh)
      }
      return kh
    }
    async function ph(hh, bh, Bh) {
      const xh = URL.createObjectURL(new Blob([hh.slice()], {
        type: "image/png"
      }));
      try {
        const hh = new Image;
        return hh.src = xh, await hh.decode(), await createImageBitmap(hh, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Bh
        })
      } catch (Vh) {
        throw new lh("decode", null !== bh && void 0 !== bh ? bh : `${hh.byteLength} bytes`, {
          cause: Vh
        })
      } finally {
        URL.revokeObjectURL(xh)
      }
    }
    let dh = null;
    const Ih = new Map;
    let Jh = 1;
    const Sh = new Map;

    function ah(hh) {
      if ("undefined" === typeof window) return null;
      const bh = new URLSearchParams(window.location.search).get(hh);
      if (null !== bh) return bh;
      try {
        return window.localStorage.getItem(hh)
      } catch {
        return null
      }
    }

    function Nh() {
      var hh;
      if (void 0 === (null === (hh = dh) || void 0 === hh ? void 0 : hh.mbh) || (0, nh.k)()) return !1;
      const bh = ah("labImageLevels");
      return "on" === bh || "off" === bh ? "on" === bh : (0, Wh.c)()
    }
    let gh = !1;
    async function Fh(hh, bh, Bh) {
      if (!Nh()) return null;
      const xh = gh ? null : new Zh.d,
        Rh = await (0, kh.m)(hh, "flipY" === bh, Bh.bleed, xh).catch((hh => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", hh), "not_sent")));
      return "string" === typeof Rh ? (function(hh, bh) {
        gh || null === bh || (gh = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${hh} (said once a page)`), (0, Vh.logClientLineFromEveryPage)("image_levels_missing", {
          ...(0, Oh.d)(),
          why: hh,
          site: vh.siteUsed,
          ...bh.report((0, kh.j)())
        }))
      }(Rh, xh), null) : (null === xh || void 0 === xh || xh.end(), qh(Rh))
    }

    function sh(hh) {
      return Nh() ? qh(hh()) : null
    }

    function qh(hh) {
      var bh;
      let {
        width: Bh,
        height: xh,
        texels: Vh
      } = hh;
      if (void 0 === (null === (bh = dh) || void 0 === bh ? void 0 : bh.mbh)) return null;
      const kh = Jh++;
      return dh.mbh(kh, Bh, xh, Vh), {
        id: kh,
        width: Bh,
        height: xh
      }
    }
    const zh = new Map,
      ch = new Map;
    let Dh = null;

    function jh(hh) {
      var bh;
      if (dh = hh, null !== hh) {
        null === (bh = hh.TE) || void 0 === bh || bh.call(hh, yh), Nh() && (0, kh.w)();
        for (const [bh, Bh] of Ih) eh(hh, bh, Bh);
        Ih.clear()
      }
    }

    function eh(hh, bh, Bh) {
      Sh.has(bh) && void 0 !== hh.yE ? hh.yE(bh, Bh) : hh.XE(bh, Bh)
    }

    function Gh(hh, bh) {
      dh ? eh(dh, hh, bh) : Ih.set(hh, bh)
    }

    function yh(hh) {
      const bh = Sh.get(hh);
      void 0 !== bh && (bh.wanted = !0, Ph(hh, bh))
    }

    function Ph(hh, bh) {
      if (bh.trying || !bh.wanted || Sh.get(hh) !== bh) return;
      const Bh = function(hh) {
        const bh = null === hh.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          Bh = bh && hh.failures >= wh && hh.failures % 2 === 0 ? "image" : "blob";
        if (hh.unsettled[Bh] < Kh) return Bh;
        const xh = "image" === Bh ? "blob" : "image";
        return ("blob" === xh || bh) && hh.unsettled[xh] < Kh ? xh : null
      }(bh);
      null !== Bh ? (bh.trying = !0, (0, oh.o)((xh => {
        Sh.get(hh) === bh && bh.wanted ? function(hh, bh, Bh, xh) {
          bh.unsettled[Bh]++;
          let Vh = !1;
          const kh = setTimeout((() => {
              vh(new Error(`unsettled after ${Xh} ms`))
            }), Xh),
            Oh = () => !Vh && (Vh = !0, clearTimeout(kh), bh.trying = !1, xh(), !0),
            vh = Bh => {
              Oh() && Sh.get(hh) === bh && bh.wanted && (bh.failures++, (0, oh.i)(), 1 === bh.failures && console.warn(`shellImages: decoding image ${hh} again failed; trying again until it decodes`, Bh), setTimeout((() => {
                Ph(hh, bh)
              }), Math.min(th * 2 ** (bh.failures - 1), fh)))
            };
          let Zh = !0;
          const Rh = () => {
              Zh && (Zh = !1, bh.unsettled[Bh]--, bh.blocked && (bh.blocked = !1, Ph(hh, bh)))
            },
            nh = setTimeout(Rh, mh),
            Wh = () => {
              clearTimeout(nh), Rh()
            };
          (async function(hh, bh) {
            if (null !== hh.rederive) return hh.rederive();
            return ("image" === bh ? ph : Lh)(hh.bytes, hh.url, hh.orientation)
          })(bh, Bh).then((Bh => {
            Oh(), Sh.get(hh) === bh && bh.wanted ? (bh.wanted = !1, bh.failures = 0, (0, oh.k)(), Gh(hh, Bh)) : Bh.close(), Wh()
          }), (hh => {
            vh(hh), Wh()
          }))
        }(hh, bh, Bh, xh) : (bh.trying = !1, xh())
      }))) : bh.blocked = !0
    }

    function rh() {
      var hh;
      return "function" === typeof(null === (hh = dh) || void 0 === hh ? void 0 : hh.wbh)
    }

    function Uh(hh, bh, Bh) {
      const xh = dh;
      if (void 0 === (null === xh || void 0 === xh ? void 0 : xh.wbh)) return null;
      const Vh = Jh++;
      return xh.wbh(Vh, bh, Bh, hh), Vh
    }

    function Ah(hh, bh, Bh, xh) {
      const Vh = Jh++;
      if ((0, nh.k)()) {
        const kh = hh.width * hh.height * 4;
        Sh.set(Vh, {
          bytes: bh,
          rederive: Bh,
          decodedBytes: kh,
          url: xh,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, oh.n)(bh.byteLength, kh)
      }
      return Gh(Vh, hh), Vh
    }
    async function Mh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh.I,
        Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (kh && "string" === typeof bh && function() {
          if (null === Dh) {
            if ("undefined" === typeof window) return !1;
            Dh = "off" !== ah("labAtlasReuse")
          }
          return Dh
        }()) {
        const xh = function(hh, bh, Bh, xh) {
          const Vh = `${Bh} ${hh}`,
            kh = zh.get(Vh);
          if (void 0 === kh) {
            const kh = {
              key: Vh,
              holders: new Set([xh]),
              loaded: Eh(hh, bh, Bh, !0)
            };
            return zh.set(Vh, kh), kh.loaded.then((hh => {
              ch.set(hh.id, kh)
            }), (() => {
              zh.get(Vh) === kh && zh.delete(Vh)
            })), kh.loaded
          }
          if (kh.holders.has(xh)) return null;
          return kh.holders.add(xh), kh.loaded.catch((() => Eh(hh, bh, Bh, !0)))
        }(bh, Bh, Vh, hh);
        if (null !== xh) return xh
      }
      return Eh(bh, Bh, Vh, kh, Oh)
    }
    async function Eh(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const kh = "string" === typeof hh ? hh : null,
        Oh = await ih(hh, bh),
        vh = null === Vh ? null : await Fh(Oh, Bh, Vh);
      if (null !== vh) return vh;
      const Zh = await Lh(Oh, kh, Bh),
        {
          width: Wh,
          height: th
        } = Zh,
        fh = Jh++,
        Xh = Wh * th * 4;
      if (xh && Xh >= ((0, Rh.e)() ? Hh : Th) || (0, nh.k)()) {
        const hh = 0 === Oh.byteOffset && Oh.byteLength === Oh.buffer.byteLength ? Oh : Oh.slice();
        Sh.set(fh, {
          bytes: hh,
          rederive: null,
          decodedBytes: Xh,
          url: kh,
          orientation: Bh,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, oh.n)(hh.byteLength, Xh)
      }
      return Gh(fh, Zh), {
        id: fh,
        width: Wh,
        height: th
      }
    }

    function uh(hh, bh) {
      const Bh = ch.get(bh);
      void 0 !== Bh && (!Bh.holders.delete(hh) || Bh.holders.size > 0) || bb(bh)
    }

    function hb(hh) {
      const bh = ch.get(hh);
      void 0 !== bh && bh.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${hh} is shared: releaseHeldImage releases it once its last holder does`) : bb(hh)
    }

    function bb(hh) {
      var bh;
      const Bh = ch.get(hh);
      void 0 !== Bh && (ch.delete(hh), zh.get(Bh.key) === Bh && zh.delete(Bh.key)),
        function(hh) {
          const bh = Sh.get(hh);
          void 0 !== bh && (Sh.delete(hh), (0, oh.n)(bh.bytes.byteLength, bh.decodedBytes, -1))
        }(hh);
      const xh = Ih.get(hh);
      if (xh) return xh.close(), void Ih.delete(hh);
      null === (bh = dh) || void 0 === bh || bh.f6(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);