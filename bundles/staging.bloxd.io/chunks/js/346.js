export const id = 346;
export const ids = [346];
export const modules = {
  44277: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => Kt,
      g: () => ft,
      i: () => Wt,
      l: () => it,
      m: () => Ut
    });
    const kt = 4,
      St = 1e4;
    let Nt = 0,
      gt = 0,
      Lt = 0,
      Yt = 0,
      Dt = 0,
      dt = 0,
      xt = !1;
    const nt = [];

    function Ut(tt) {
      nt.push(tt), Mt()
    }

    function Mt() {
      if (!xt) {
        xt = !0;
        try {
          for (; dt < kt && nt.length > 0;) {
            const tt = nt.shift();
            dt++;
            let rt = !1;
            const Bt = () => {
                rt || (rt = !0, clearTimeout(kt), dt--, Mt())
              },
              kt = setTimeout(Bt, St);
            tt(Bt)
          }
        } finally {
          xt = !1
        }
      }
    }

    function it(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      Nt += Bt, gt += Bt * tt, Lt += Bt * rt
    }

    function Wt() {
      Yt++
    }

    function ft() {
      Dt++
    }

    function Kt() {
      return {
        keptImages: Nt,
        keptImageKiB: Math.round(gt / 1024),
        keptDecodedKiB: Math.round(Lt / 1024),
        imageRedecodes: Yt,
        imageRedecodeFailures: Dt
      }
    }
  },
  44181: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => wt,
      h: () => nt,
      j: () => Zt,
      m: () => Qt,
      n: () => Xt,
      o: () => ht
    });
    var kt = Bt(914),
      St = Bt(13),
      Nt = Bt(19),
      gt = Bt(6178),
      Lt = Bt(1590),
      Yt = Bt(39267),
      Dt = Bt(978),
      dt = Bt(112),
      xt = Bt(910);

    function nt() {
      var tt;
      const rt = (0, gt.G)(),
        Bt = function(tt, rt) {
          return {
            sampleCount: tt.antiAliasing ? 4 : 1,
            n: (0, gt.z)(tt.pixelScale, rt),
            pixelated: (0, gt.x)(tt.pixelSmoothing)
          }
        }(St.e.get("clientEscMenuOptions"), rt);
      return Bt.sampleCount > 1 && (0, Yt.e)() && (Bt.sampleCount = 1), Bt.n = null !== (tt = (0, Yt.C)()) && void 0 !== tt ? tt : Bt.n, kt.e.includes((0, dt.getSoftwareRenderer)()) && (Bt.sampleCount = 1, Bt.n = Math.max(Bt.n, (0, gt.z)(xt.r.pixelScale, rt))), Bt
    }
    let Ut = null,
      Mt = null;
    const it = new Set;
    let Wt = null;

    function ft() {
      for (const tt of it) tt()
    }

    function Kt() {
      if (null === Ut) {
        const tt = document.createElement("div");
        tt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", tt.setAttribute("aria-hidden", "true"), document.body.append(tt), Mt = tt, Ut = new gt.c(tt, ft)
      }
      return Ut
    }

    function Zt(tt) {
      const rt = (0, gt.l)(),
        [Bt, kt] = Kt().size(rt);
      return (0, gt.j)(Bt, kt, rt, tt.n)
    }

    function Xt(tt) {
      var rt, Bt, kt, St;
      const Nt = (0, gt.l)(),
        [Yt, Dt] = Kt().size(Nt);
      if (Yt <= 0 || Dt <= 0) return null;
      const dt = (0, gt.j)(Yt, Dt, Nt, nt().n);
      return (0, gt.f)(tt, dt), tt.style.left = `${null!==(rt=null===(Bt=Wt)||void 0===Bt?void 0:Bt.rect.left)&&void 0!==rt?rt:0}px`, tt.style.top = `${null!==(kt=null===(St=Wt)||void 0===St?void 0:St.rect.top)&&void 0!==kt?kt:0}px`, (0, Lt.Cb)(tt.style, Wt), dt
    }

    function Qt(tt) {
      Wt = tt, Kt(), (0, Lt.vb)(Mt.style, tt, ""), ft()
    }

    function wt(tt, rt) {
      tt.style.imageRendering = (0, gt.K)(rt.pixelated)
    }

    function ht(tt, rt) {
      const Bt = (0, Nt.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          wt(tt, nt()), rt()
        })),
        kt = (0, Yt.N)(rt),
        St = (0, Dt.s)(rt);
      return Kt(), it.add(rt), () => {
        Bt(), kt(), St(), it.delete(rt)
      }
    }
  },
  44257: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Et,
      E: () => tr,
      I: () => Ht,
      e: () => Kt,
      f: () => Xt,
      j: () => qt,
      m: () => Qt,
      q: () => Gt,
      r: () => Ot,
      u: () => Vt,
      x: () => It,
      z: () => vt
    });
    var kt = Bt(3304),
      St = Bt(1595),
      Nt = Bt(44262),
      gt = Bt(1203),
      Lt = Bt(855),
      Yt = Bt(6079),
      Dt = Bt(6089),
      dt = Bt(44277),
      xt = Bt(39279);
    const nt = 8388608,
      Ut = 65536;
    const Mt = 1e3,
      it = 3e4,
      Wt = dt.c,
      ft = 2,
      Kt = 6e4,
      Zt = 2;
    class Xt extends Error {
      constructor(tt, rt, Bt) {
        super(`${"fetch"===tt?"fetching":"decoding"} ${rt} failed`, Bt), this.stage = tt, this.source = rt, this.name = "ShellImageError"
      }
    }
    async function Qt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kt.I,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return jt(await wt(tt, rt), "string" === typeof tt ? tt : null, Bt)
    }
    async function wt(tt, rt) {
      if ("string" !== typeof tt) return tt;
      try {
        return await rt(tt)
      } catch (Bt) {
        throw new Xt("fetch", tt, {
          cause: Bt
        })
      }
    }
    let ht = null;

    function Ot(tt) {
      ht = tt
    }
    async function jt(tt, rt, Bt) {
      const kt = ht,
        St = null === kt ? 0 : performance.now();
      let Nt, gt = 0;
      try {
        const rt = new Blob([tt.slice()], {
            type: "image/png"
          }),
          St = createImageBitmap(rt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Bt
          });
        gt = null === kt ? 0 : performance.now(), Nt = await St
      } catch (Lt) {
        throw new Xt("decode", null !== rt && void 0 !== rt ? rt : `${tt.byteLength} bytes`, {
          cause: Lt
        })
      }
      if (null !== kt) try {
        kt({
          url: rt,
          bytes: tt.byteLength,
          width: Nt.width,
          height: Nt.height,
          startMs: St,
          returnedMs: gt,
          resolvedMs: performance.now()
        })
      } catch (Yt) {
        console.warn("an image decode listener threw", Yt)
      }
      return Nt
    }
    async function Pt(tt, rt, Bt) {
      const kt = URL.createObjectURL(new Blob([tt.slice()], {
        type: "image/png"
      }));
      try {
        const tt = new Image;
        return tt.src = kt, await tt.decode(), await createImageBitmap(tt, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Bt
        })
      } catch (St) {
        throw new Xt("decode", null !== rt && void 0 !== rt ? rt : `${tt.byteLength} bytes`, {
          cause: St
        })
      } finally {
        URL.revokeObjectURL(kt)
      }
    }
    let ct = null;
    const bt = new Map;
    let mt = 1;
    const yt = new Map;

    function Ft(tt) {
      if ("undefined" === typeof window) return null;
      const rt = new URLSearchParams(window.location.search).get(tt);
      if (null !== rt) return rt;
      try {
        return window.localStorage.getItem(tt)
      } catch {
        return null
      }
    }

    function pt() {
      var tt;
      if (void 0 === (null === (tt = ct) || void 0 === tt ? void 0 : tt.Jtt) || (0, Dt.i)()) return !1;
      const rt = Ft("labImageLevels");
      return "on" === rt || "off" === rt ? "on" === rt : (0, xt.h)()
    }
    let st = !1;
    async function Ct(tt, rt, Bt) {
      if (!pt()) return null;
      const kt = await (0, Nt.n)(tt, "flipY" === rt, Bt.bleed).catch((tt => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", tt), "not_sent")));
      return "string" === typeof kt ? (Yt = kt, st || (st = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${Yt} (said once a page)`), (0, St.logClientLineFromEveryPage)("image_levels_missing", {
        ...(0, gt.c)(),
        why: Yt,
        site: Lt.siteUsed
      })), null) : Tt(kt);
      var Yt
    }

    function Vt(tt) {
      return pt() ? Tt(tt()) : null
    }

    function Tt(tt) {
      var rt;
      let {
        width: Bt,
        height: kt,
        texels: St
      } = tt;
      if (void 0 === (null === (rt = ct) || void 0 === rt ? void 0 : rt.Jtt)) return null;
      const Nt = mt++;
      return ct.Jtt(Nt, Bt, kt, St), {
        id: Nt,
        width: Bt,
        height: kt
      }
    }
    const ut = new Map,
      Jt = new Map;
    let At = null;

    function qt(tt) {
      var rt;
      if (ct = tt, null !== tt) {
        null === (rt = tt.pI) || void 0 === rt || rt.call(tt, ot), pt() && (0, Nt.w)();
        for (const [rt, Bt] of bt) zt(tt, rt, Bt);
        bt.clear()
      }
    }

    function zt(tt, rt, Bt) {
      yt.has(rt) && void 0 !== tt.xG ? tt.xG(rt, Bt) : tt.zI(rt, Bt)
    }

    function lt(tt, rt) {
      ct ? zt(ct, tt, rt) : bt.set(tt, rt)
    }

    function ot(tt) {
      const rt = yt.get(tt);
      void 0 !== rt && (rt.wanted = !0, et(tt, rt))
    }

    function et(tt, rt) {
      if (rt.trying || !rt.wanted || yt.get(tt) !== rt) return;
      const Bt = function(tt) {
        const rt = null === tt.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          Bt = rt && tt.failures >= Zt && tt.failures % 2 === 0 ? "image" : "blob";
        if (tt.unsettled[Bt] < ft) return Bt;
        const kt = "image" === Bt ? "blob" : "image";
        return ("blob" === kt || rt) && tt.unsettled[kt] < ft ? kt : null
      }(rt);
      null !== Bt ? (rt.trying = !0, (0, dt.m)((kt => {
        yt.get(tt) === rt && rt.wanted ? function(tt, rt, Bt, kt) {
          rt.unsettled[Bt]++;
          let St = !1;
          const Nt = setTimeout((() => {
              Lt(new Error(`unsettled after ${Wt} ms`))
            }), Wt),
            gt = () => !St && (St = !0, clearTimeout(Nt), rt.trying = !1, kt(), !0),
            Lt = Bt => {
              gt() && yt.get(tt) === rt && rt.wanted && (rt.failures++, (0, dt.g)(), 1 === rt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, Bt), setTimeout((() => {
                et(tt, rt)
              }), Math.min(Mt * 2 ** (rt.failures - 1), it)))
            };
          let Yt = !0;
          const Dt = () => {
              Yt && (Yt = !1, rt.unsettled[Bt]--, rt.blocked && (rt.blocked = !1, et(tt, rt)))
            },
            xt = setTimeout(Dt, Kt),
            nt = () => {
              clearTimeout(xt), Dt()
            };
          (async function(tt, rt) {
            if (null !== tt.rederive) return tt.rederive();
            return ("image" === rt ? Pt : jt)(tt.bytes, tt.url, tt.orientation)
          })(rt, Bt).then((Bt => {
            gt(), yt.get(tt) === rt && rt.wanted ? (rt.wanted = !1, rt.failures = 0, (0, dt.i)(), lt(tt, Bt)) : Bt.close(), nt()
          }), (tt => {
            Lt(tt), nt()
          }))
        }(tt, rt, Bt, kt) : (rt.trying = !1, kt())
      }))) : rt.blocked = !0
    }

    function Ht() {
      var tt;
      return "function" === typeof(null === (tt = ct) || void 0 === tt ? void 0 : tt.Att)
    }

    function vt(tt, rt, Bt) {
      const kt = ct;
      if (void 0 === (null === kt || void 0 === kt ? void 0 : kt.Att)) return null;
      const St = mt++;
      return kt.Att(St, rt, Bt, tt), St
    }

    function It(tt, rt, Bt, kt) {
      const St = mt++;
      if ((0, Dt.i)()) {
        const Nt = tt.width * tt.height * 4;
        yt.set(St, {
          bytes: rt,
          rederive: Bt,
          decodedBytes: Nt,
          url: kt,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, dt.l)(rt.byteLength, Nt)
      }
      return lt(St, tt), St
    }
    async function Gt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt.I,
        St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Nt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      if (Nt && "string" === typeof rt && function() {
          if (null === At) {
            if ("undefined" === typeof window) return !1;
            At = "off" !== Ft("labAtlasReuse")
          }
          return At
        }()) {
        const kt = function(tt, rt, Bt, kt) {
          const St = `${Bt} ${tt}`,
            Nt = ut.get(St);
          if (void 0 === Nt) {
            const Nt = {
              key: St,
              holders: new Set([kt]),
              loaded: Rt(tt, rt, Bt, !0)
            };
            return ut.set(St, Nt), Nt.loaded.then((tt => {
              Jt.set(tt.id, Nt)
            }), (() => {
              ut.get(St) === Nt && ut.delete(St)
            })), Nt.loaded
          }
          if (Nt.holders.has(kt)) return null;
          return Nt.holders.add(kt), Nt.loaded.catch((() => Rt(tt, rt, Bt, !0)))
        }(rt, Bt, St, tt);
        if (null !== kt) return kt
      }
      return Rt(rt, Bt, St, Nt, gt)
    }
    async function Rt(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Nt = "string" === typeof tt ? tt : null,
        gt = await wt(tt, rt),
        Lt = null === St ? null : await Ct(gt, Bt, St);
      if (null !== Lt) return Lt;
      const xt = await jt(gt, Nt, Bt),
        {
          width: Mt,
          height: it
        } = xt,
        Wt = mt++,
        ft = Mt * it * 4;
      if (kt && ft >= ((0, Yt.g)() ? Ut : nt) || (0, Dt.i)()) {
        const tt = 0 === gt.byteOffset && gt.byteLength === gt.buffer.byteLength ? gt : gt.slice();
        yt.set(Wt, {
          bytes: tt,
          rederive: null,
          decodedBytes: ft,
          url: Nt,
          orientation: Bt,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, dt.l)(tt.byteLength, ft)
      }
      return lt(Wt, xt), {
        id: Wt,
        width: Mt,
        height: it
      }
    }

    function Et(tt, rt) {
      const Bt = Jt.get(rt);
      void 0 !== Bt && (!Bt.holders.delete(tt) || Bt.holders.size > 0) || rr(rt)
    }

    function tr(tt) {
      const rt = Jt.get(tt);
      void 0 !== rt && rt.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${tt} is shared: releaseHeldImage releases it once its last holder does`) : rr(tt)
    }

    function rr(tt) {
      var rt;
      const Bt = Jt.get(tt);
      void 0 !== Bt && (Jt.delete(tt), ut.get(Bt.key) === Bt && ut.delete(Bt.key)),
        function(tt) {
          const rt = yt.get(tt);
          void 0 !== rt && (yt.delete(tt), (0, dt.l)(rt.bytes.byteLength, rt.decodedBytes, -1))
        }(tt);
      const kt = bt.get(tt);
      if (kt) return kt.close(), void bt.delete(tt);
      null === (rt = ct) || void 0 === rt || rt.nG(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);