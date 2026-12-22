export const id = 345;
export const ids = [345];
export const modules = {
  44231: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      g: () => lk,
      k: () => gk,
      l: () => Uk,
      p: () => Xk,
      r: () => nk
    });
    const Qk = 4,
      hk = 1e4;
    let ck = 0,
      xk = 0,
      Hk = 0,
      Jk = 0,
      dk = 0,
      Zk = 0,
      jk = !1;
    const Mk = [];

    function nk(kk) {
      Mk.push(kk), ek()
    }

    function ek() {
      if (!jk) {
        jk = !0;
        try {
          for (; Zk < Qk && Mk.length > 0;) {
            const kk = Mk.shift();
            Zk++;
            let mk = !1;
            const Gk = () => {
                mk || (mk = !0, clearTimeout(Qk), Zk--, ek())
              },
              Qk = setTimeout(Gk, hk);
            kk(Gk)
          }
        } finally {
          jk = !1
        }
      }
    }

    function Xk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      ck += Gk, xk += Gk * kk, Hk += Gk * mk
    }

    function Uk() {
      Jk++
    }

    function gk() {
      dk++
    }

    function lk() {
      return {
        keptImages: ck,
        keptImageKiB: Math.round(xk / 1024),
        keptDecodedKiB: Math.round(Hk / 1024),
        imageRedecodes: Jk,
        imageRedecodeFailures: dk
      }
    }
  },
  44155: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Rk,
      g: () => Mk,
      h: () => pk,
      i: () => Ck,
      j: () => qk,
      n: () => Pk
    });
    var Qk = Gk(885),
      hk = Gk(19),
      ck = Gk(27),
      xk = Gk(6029),
      Hk = Gk(1553),
      Jk = Gk(39030),
      dk = Gk(960),
      Zk = Gk(110),
      jk = Gk(880);

    function Mk() {
      var kk;
      const mk = (0, xk.G)(),
        Gk = function(kk, mk) {
          return {
            sampleCount: kk.antiAliasing ? 4 : 1,
            n: (0, xk.A)(kk.pixelScale, mk),
            pixelated: (0, xk.x)(kk.pixelSmoothing)
          }
        }(hk.b.get("clientEscMenuOptions"), mk);
      return Gk.sampleCount > 1 && (0, Jk.e)() && (Gk.sampleCount = 1), Gk.n = null !== (kk = (0, Jk.s)()) && void 0 !== kk ? kk : Gk.n, Qk.k.includes((0, Zk.getSoftwareRenderer)()) && (Gk.sampleCount = 1, Gk.n = Math.max(Gk.n, (0, xk.A)(jk.m.pixelScale, mk))), Gk
    }
    let nk = null,
      ek = null;
    const Xk = new Set;
    let Uk = null;

    function gk() {
      for (const kk of Xk) kk()
    }

    function lk() {
      if (null === nk) {
        const kk = document.createElement("div");
        kk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", kk.setAttribute("aria-hidden", "true"), document.body.append(kk), ek = kk, nk = new xk.d(kk, gk)
      }
      return nk
    }

    function pk(kk) {
      const mk = (0, xk.k)(),
        [Gk, Qk] = lk().size(mk);
      return (0, xk.g)(Gk, Qk, mk, kk.n)
    }

    function qk(kk) {
      var mk, Gk, Qk, hk;
      const ck = (0, xk.k)(),
        [Jk, dk] = lk().size(ck);
      if (Jk <= 0 || dk <= 0) return null;
      const Zk = (0, xk.g)(Jk, dk, ck, Mk().n);
      return (0, xk.e)(kk, Zk), kk.style.left = `${null!==(mk=null===(Gk=Uk)||void 0===Gk?void 0:Gk.rect.left)&&void 0!==mk?mk:0}px`, kk.style.top = `${null!==(Qk=null===(hk=Uk)||void 0===hk?void 0:hk.rect.top)&&void 0!==Qk?Qk:0}px`, (0, Hk.ib)(kk.style, Uk), Zk
    }

    function Ck(kk) {
      Uk = kk, lk(), (0, Hk.ab)(ek.style, kk, ""), gk()
    }

    function Rk(kk, mk) {
      kk.style.imageRendering = (0, xk.I)(mk.pixelated)
    }

    function Pk(kk, mk) {
      const Gk = (0, ck.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          Rk(kk, Mk()), mk()
        })),
        Qk = (0, Jk.H)(mk),
        hk = (0, dk.q)(mk);
      return lk(), Xk.add(mk), () => {
        Gk(), Qk(), hk(), Xk.delete(mk)
      }
    }
  },
  44224: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => nk,
      f: () => Xk,
      i: () => Sk,
      k: () => Uk,
      l: () => Kk,
      m: () => pk,
      p: () => Ok,
      q: () => Yk,
      u: () => tk,
      y: () => Bk,
      z: () => Ek
    });
    var Qk = Gk(3363),
      hk = Gk(5919),
      ck = Gk(5934),
      xk = Gk(44231);
    const Hk = 8388608,
      Jk = 65536;
    const dk = 1e3,
      Zk = 3e4,
      jk = xk.d,
      Mk = 2,
      nk = 6e4,
      ek = 2;
    class Xk extends Error {
      constructor(kk, mk, Gk) {
        super(`${"fetch"===kk?"fetching":"decoding"} ${mk} failed`, Gk), this.stage = kk, this.source = mk, this.name = "ShellImageError"
      }
    }
    async function Uk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.H,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return qk(await gk(kk, mk), "string" === typeof kk ? kk : null, Gk)
    }
    async function gk(kk, mk) {
      if ("string" !== typeof kk) return kk;
      try {
        return await mk(kk)
      } catch (Gk) {
        throw new Xk("fetch", kk, {
          cause: Gk
        })
      }
    }
    let lk = null;

    function pk(kk) {
      lk = kk
    }
    async function qk(kk, mk, Gk) {
      const Qk = lk,
        hk = null === Qk ? 0 : performance.now();
      let ck, xk = 0;
      try {
        const mk = new Blob([kk.slice()], {
            type: "image/png"
          }),
          hk = createImageBitmap(mk, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Gk
          });
        xk = null === Qk ? 0 : performance.now(), ck = await hk
      } catch (Hk) {
        throw new Xk("decode", null !== mk && void 0 !== mk ? mk : `${kk.byteLength} bytes`, {
          cause: Hk
        })
      }
      if (null !== Qk) try {
        Qk({
          url: mk,
          bytes: kk.byteLength,
          width: ck.width,
          height: ck.height,
          startMs: hk,
          returnedMs: xk,
          resolvedMs: performance.now()
        })
      } catch (Jk) {
        console.warn("an image decode listener threw", Jk)
      }
      return ck
    }
    async function Ck(kk, mk, Gk) {
      const Qk = URL.createObjectURL(new Blob([kk.slice()], {
        type: "image/png"
      }));
      try {
        const kk = new Image;
        return kk.src = Qk, await kk.decode(), await createImageBitmap(kk, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Gk
        })
      } catch (hk) {
        throw new Xk("decode", null !== mk && void 0 !== mk ? mk : `${kk.byteLength} bytes`, {
          cause: hk
        })
      } finally {
        URL.revokeObjectURL(Qk)
      }
    }
    let Rk = null;
    const Pk = new Map;
    let Lk = 1;
    const ik = new Map;
    const Ik = new Map,
      Tk = new Map;
    let vk = null;

    function Sk(kk) {
      var mk;
      if (Rk = kk, null !== kk) {
        null === (mk = kk.cV) || void 0 === mk || mk.call(kk, ak);
        for (const [mk, Gk] of Pk) uk(kk, mk, Gk);
        Pk.clear()
      }
    }

    function uk(kk, mk, Gk) {
      ik.has(mk) && void 0 !== kk.YV ? kk.YV(mk, Gk) : kk.jV(mk, Gk)
    }

    function Dk(kk, mk) {
      Rk ? uk(Rk, kk, mk) : Pk.set(kk, mk)
    }

    function ak(kk) {
      const mk = ik.get(kk);
      void 0 !== mk && (mk.wanted = !0, wk(kk, mk))
    }

    function wk(kk, mk) {
      if (mk.trying || !mk.wanted || ik.get(kk) !== mk) return;
      const Gk = function(kk) {
        const mk = null === kk.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
          Gk = mk && kk.failures >= ek && kk.failures % 2 === 0 ? "image" : "blob";
        if (kk.unsettled[Gk] < Mk) return Gk;
        const Qk = "image" === Gk ? "blob" : "image";
        return ("blob" === Qk || mk) && kk.unsettled[Qk] < Mk ? Qk : null
      }(mk);
      null !== Gk ? (mk.trying = !0, (0, xk.r)((Qk => {
        ik.get(kk) === mk && mk.wanted ? function(kk, mk, Gk, Qk) {
          mk.unsettled[Gk]++;
          let hk = !1;
          const ck = setTimeout((() => {
              Jk(new Error(`unsettled after ${jk} ms`))
            }), jk),
            Hk = () => !hk && (hk = !0, clearTimeout(ck), mk.trying = !1, Qk(), !0),
            Jk = Gk => {
              Hk() && ik.get(kk) === mk && mk.wanted && (mk.failures++, (0, xk.k)(), 1 === mk.failures && console.warn(`shellImages: decoding image ${kk} again failed; trying again until it decodes`, Gk), setTimeout((() => {
                wk(kk, mk)
              }), Math.min(dk * 2 ** (mk.failures - 1), Zk)))
            };
          let Mk = !0;
          const ek = () => {
              Mk && (Mk = !1, mk.unsettled[Gk]--, mk.blocked && (mk.blocked = !1, wk(kk, mk)))
            },
            Xk = setTimeout(ek, nk),
            Uk = () => {
              clearTimeout(Xk), ek()
            };
          (async function(kk, mk) {
            if (null !== kk.rederive) return kk.rederive();
            return ("image" === mk ? Ck : qk)(kk.bytes, kk.url, kk.orientation)
          })(mk, Gk).then((Gk => {
            Hk(), ik.get(kk) === mk && mk.wanted ? (mk.wanted = !1, mk.failures = 0, (0, xk.l)(), Dk(kk, Gk)) : Gk.close(), Uk()
          }), (kk => {
            Jk(kk), Uk()
          }))
        }(kk, mk, Gk, Qk) : (mk.trying = !1, Qk())
      }))) : mk.blocked = !0
    }

    function Ek() {
      var kk;
      return "function" === typeof(null === (kk = Rk) || void 0 === kk ? void 0 : kk.kmk)
    }

    function Yk(kk, mk, Gk) {
      const Qk = Rk;
      if (void 0 === (null === Qk || void 0 === Qk ? void 0 : Qk.kmk)) return null;
      const hk = Lk++;
      return Qk.kmk(hk, mk, Gk, kk), hk
    }

    function Ok(kk, mk, Gk, Qk) {
      const hk = Lk++;
      if ((0, ck.j)()) {
        const ck = kk.width * kk.height * 4;
        ik.set(hk, {
          bytes: mk,
          rederive: Gk,
          decodedBytes: ck,
          url: Qk,
          orientation: "none",
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, xk.p)(mk.byteLength, ck)
      }
      return Dk(hk, kk), hk
    }
    async function Kk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk.H,
        hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        ck = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (ck && "string" === typeof mk && function() {
          if (null === vk) {
            if ("undefined" === typeof window) return !1;
            let kk = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === kk) try {
              kk = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            vk = "off" !== kk
          }
          return vk
        }()) {
        const Qk = function(kk, mk, Gk, Qk) {
          const hk = `${Gk} ${kk}`,
            ck = Ik.get(hk);
          if (void 0 === ck) {
            const ck = {
              key: hk,
              holders: new Set([Qk]),
              loaded: bk(kk, mk, Gk, !0)
            };
            return Ik.set(hk, ck), ck.loaded.then((kk => {
              Tk.set(kk.id, ck)
            }), (() => {
              Ik.get(hk) === ck && Ik.delete(hk)
            })), ck.loaded
          }
          if (ck.holders.has(Qk)) return null;
          return ck.holders.add(Qk), ck.loaded.catch((() => bk(kk, mk, Gk, !0)))
        }(mk, Gk, hk, kk);
        if (null !== Qk) return Qk
      }
      return bk(mk, Gk, hk, ck)
    }
    async function bk(kk, mk, Gk, Qk) {
      const dk = "string" === typeof kk ? kk : null,
        Zk = await gk(kk, mk),
        jk = await qk(Zk, dk, Gk),
        {
          width: Mk,
          height: nk
        } = jk,
        ek = Lk++,
        Xk = Mk * nk * 4;
      if (Qk && Xk >= ((0, hk.i)() ? Jk : Hk) || (0, ck.j)()) {
        const kk = 0 === Zk.byteOffset && Zk.byteLength === Zk.buffer.byteLength ? Zk : Zk.slice();
        ik.set(ek, {
          bytes: kk,
          rederive: null,
          decodedBytes: Xk,
          url: dk,
          orientation: Gk,
          wanted: !1,
          trying: !1,
          unsettled: {
            blob: 0,
            image: 0
          },
          blocked: !1,
          failures: 0
        }), (0, xk.p)(kk.byteLength, Xk)
      }
      return Dk(ek, jk), {
        id: ek,
        width: Mk,
        height: nk
      }
    }

    function tk(kk, mk) {
      const Gk = Tk.get(mk);
      void 0 !== Gk && (!Gk.holders.delete(kk) || Gk.holders.size > 0) || Nk(mk)
    }

    function Bk(kk) {
      const mk = Tk.get(kk);
      void 0 !== mk && mk.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${kk} is shared: releaseHeldImage releases it once its last holder does`) : Nk(kk)
    }

    function Nk(kk) {
      var mk;
      const Gk = Tk.get(kk);
      void 0 !== Gk && (Tk.delete(kk), Ik.get(Gk.key) === Gk && Ik.delete(Gk.key)),
        function(kk) {
          const mk = ik.get(kk);
          void 0 !== mk && (ik.delete(kk), (0, xk.p)(mk.bytes.byteLength, mk.decodedBytes, -1))
        }(kk);
      const Qk = Pk.get(kk);
      if (Qk) return Qk.close(), void Pk.delete(kk);
      null === (mk = Rk) || void 0 === mk || mk.tV(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);