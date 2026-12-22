export const id = 289;
export const ids = [289];
export const modules = {
  41465: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Pk,
      e: () => Lk,
      g: () => Ik
    });
    var Qk = Gk(41450),
      hk = Gk(6444),
      ck = Gk(41471),
      xk = Gk(6449);
    const Hk = new(Gk(41477).b)(new URL(Gk.p + Gk.u(43), Gk.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Jk = Gk(1104),
      dk = Gk(110);
    const Zk = 3e4,
      jk = 1e4;
    let Mk = null,
      nk = !1,
      ek = 0;
    const Xk = new Map;
    const Uk = !1;

    function gk() {
      return !nk && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, dk.isWebKit)()
    }

    function lk(kk) {
      var mk;
      nk || console.warn(`[loading-character] pictures are taken on the page, as their worker ${kk}`), nk = !0, null === (mk = Mk) || void 0 === mk || mk.then((kk => {
        kk.terminate()
      }), (() => {})), Mk = null;
      for (const Gk of Xk.values()) Gk("failed");
      Xk.clear()
    }

    function pk() {
      return Mk ??= (async () => {
        const kk = await async function() {
          return await Hk.ready(), Hk.start()
        }(), mk = new Promise(((mk, Gk) => {
          kk.onmessage = Gk => {
            var Qk;
            let {
              data: hk
            } = Gk;
            "started" !== hk.type ? "failed" !== hk.type ? (null === (Qk = Xk.get(hk.id)) || void 0 === Qk || Qk(hk.url), Xk.delete(hk.id)) : lk(`failed a picture (${hk.message})`) : mk(kk)
          }, kk.onerror = kk => {
            kk.preventDefault();
            const mk = kk.message || "its script did not load or run";
            lk(`stopped (${mk})`), Gk(new Error(mk))
          }
        }));
        return (0, Jk.o)(mk, Zk, `did not start in ${Zk/1e3} s`).catch((mk => {
          throw kk.terminate(), mk
        }))
      })(), Mk
    }
    const qk = 480,
      Ck = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Rk(kk, mk) {
      try {
        performance.measure(kk, {
          start: mk,
          end: performance.now()
        })
      } catch {}
    }

    function Pk(kk) {
      const mk = Math.min(kk.width, Math.round(kk.height * hk.f));
      return {
        canvas: kk,
        x: Math.round((kk.width - mk) / 2),
        width: mk,
        y: 0,
        height: kk.height
      }
    }

    function Lk(kk, mk, Gk, hk) {
      return new Promise((ck => {
        let Hk = !1;
        const Zk = hk => {
          (0, Qk.d)((() => {
            if (!mk() || !kk.isConnected) return void ck();
            const Qk = Pk(kk),
              Mk = ik(Qk);
            if (null === Mk) return void ck();
            if ("Sj" === Gk.wanted(Mk.height)) return Gk.Sj(), void ck();
            const qk = (0, xk.m)(),
              Lk = () => {
                hk > 1 && mk() ? Zk(hk - 1) : ck()
              },
              Tk = kk => {
                const mk = performance.now();
                Gk.taken(kk, Mk.height, qk), Rk(Ck.keep, mk)
              },
              vk = performance.now(),
              Sk = !Hk && Uk && gk() ? function(kk, mk) {
                const {
                  canvas: Gk,
                  x: Qk,
                  width: hk
                } = kk;
                try {
                  if ((0, dk.isBlink)()) {
                    const kk = {
                      resizeWidth: mk.width,
                      resizeHeight: mk.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Gk, Qk, 0, hk, Gk.height, kk).then((kk => ({
                      bitmap: kk,
                      crop: {
                        x: 0,
                        width: kk.width
                      }
                    })))
                  }
                  return createImageBitmap(Gk).then((kk => ({
                    bitmap: kk,
                    crop: {
                      x: Qk,
                      width: hk
                    }
                  })))
                } catch {
                  return null
                }
              }(Qk, Mk) : null;
            if (null === Sk) {
              const kk = Ik(Qk);
              return Rk(Ck.page, vk), null === kk ? void Lk() : (Tk(kk), void ck())
            }
            Rk(Ck.snapshot, vk);
            (async () => {
              let kk;
              try {
                kk = await Sk
              } catch {
                return Hk = !0, void Lk()
              }
              const mk = await async function(kk, mk, Gk, Qk) {
                let hk = null;
                if (!nk) try {
                  hk = await pk()
                } catch (Zk) {
                  lk(`did not start (${String(Zk)})`)
                }
                if (null === hk || nk) return kk.close(), "failed";
                const ck = ++ek,
                  xk = new Promise((kk => {
                    Xk.set(ck, kk)
                  })),
                  Hk = {
                    type: "picture",
                    id: ck,
                    bitmap: kk,
                    crop: mk,
                    width: Gk,
                    height: Qk
                  };
                try {
                  hk.postMessage(Hk, [kk])
                } catch (Zk) {
                  return Xk.delete(ck), kk.close(), lk(`refused a picture (${String(Zk)})`), "failed"
                }
                const dk = `did not answer in ${jk/1e3} s`;
                return (0, Jk.o)(xk, jk, dk).catch((() => (lk(dk), "failed")))
              }(kk.bitmap, kk.crop, Mk.width, Mk.height).catch((() => "failed"));
              Rk(Ck.worker, vk), null !== mk && "failed" !== mk ? (Tk(mk), ck()) : Lk()
            })()
          }))
        };
        Zk(hk)
      }))
    }

    function ik(kk) {
      let {
        width: mk,
        height: Gk
      } = kk;
      if (mk <= 0 || Gk <= 0) return null;
      const Qk = Math.min(1, qk / Gk);
      return {
        width: Math.max(1, Math.round(mk * Qk)),
        height: Math.max(1, Math.round(Gk * Qk))
      }
    }

    function Ik(kk) {
      const mk = ik(kk);
      if (null === mk) return null;
      const {
        canvas: Gk,
        x: Qk,
        width: hk,
        y: xk,
        height: Hk
      } = kk, Jk = document.createElement("canvas");
      Jk.width = mk.width, Jk.height = mk.height;
      const dk = Jk.getContext("2d", {
        willReadFrequently: !0
      });
      return dk ? (dk.drawImage(Gk, Qk, xk, hk, Hk, 0, 0, Jk.width, Jk.height), (0, ck.d)(dk.getImageData(0, 0, Jk.width, Jk.height).data) ? Jk.toDataURL("image/webp", .85) : null) : null
    }
  },
  41471: (kk, mk, Gk) => {
    function Qk(kk) {
      for (let mk = 3; mk < kk.length; mk += 4)
        if (0 !== kk[mk]) return !0;
      return !1
    }
    Gk.d(mk, {
      d: () => Qk
    })
  },
  39223: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => dk
    });
    var Qk = Gk(2024),
      hk = Gk(4504);

    function ck(kk) {
      var mk;
      return {
        ...hk.e.store,
        yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
      }
    }

    function xk(kk, mk) {
      kk instanceof Promise ? kk.then(mk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : mk(kk)
    }
    class Hk {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var mk;
        this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
      }
      resize(kk, mk) {
        var Gk;
        this.size = {
          width: kk,
          height: mk
        }, null === (Gk = this.opened) || void 0 === Gk || Gk.resize(kk, mk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Jk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), xk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [mk, Gk] of this.cosmetics) kk.setCosmetic(mk, Gk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, mk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk ? void 0 : mk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, mk) {
        var Gk;
        this.cosmetics.set(kk, mk), null === (Gk = this.opened) || void 0 === Gk || Gk.setCosmetic(kk, mk)
      }
      setNametag(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setNametag(kk)
      }
      playEmote(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.playEmote(kk)
      }
      setArmour(kk) {
        var mk;
        this.armour = kk, null === (mk = this.opened) || void 0 === mk || mk.setArmour(kk)
      }
      showScene(kk) {
        var mk;
        this.sceneShown = kk, null === (mk = this.opened) || void 0 === mk || mk.showScene(kk)
      }
      setParked(kk) {
        var mk;
        this.parked = kk, null === (mk = this.opened) || void 0 === mk || mk.setParked(kk)
      }
      setStill(kk) {
        var mk;
        this.still = kk, null === (mk = this.opened) || void 0 === mk || mk.setStill(kk)
      }
      setOrbit(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var mk;
        await this.ready, await (null === (mk = this.opened) || void 0 === mk ? void 0 : mk.untilDrawn(kk))
      }
      async untilShown() {
        var kk, mk;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (mk = kk.untilShown) || void 0 === mk ? void 0 : mk.call(kk))
      }
      drawWaitState() {
        var kk, mk, Gk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, mk, Gk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk || null === (Gk = mk.cantDraw) || void 0 === Gk ? void 0 : Gk.call(mk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        this.size = Gk, null === (kk = this.opened) || void 0 === kk || kk.resize(...Gk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const dk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new Hk(this.current().openMob(kk))
      }
      openPet(kk) {
        return new Hk(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new Hk(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, mk) {
        return new Jk(this.current().openCharacter(kk, mk))
      }
    }
  },
  39215: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk.c,
      f: () => ck,
      g: () => Qk.d
    });
    var Qk = Gk(39223);
    class hk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
          const mk = Qk.d.hostNow();
          if (mk === this) throw new Error("the wasm client's previews set no host");
          return kk(mk)
        }))
      }
      openMob(kk) {
        return this.open((mk => mk.openMob(kk)))
      }
      openPet(kk) {
        return this.open((mk => mk.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((mk => mk.openMobLineup(kk)))
      }
      openCharacter(kk, mk) {
        return this.open((Gk => Gk.openCharacter(kk, mk)))
      }
    }

    function ck(kk) {
      return Qk.d.openMobLineup(kk)
    }
    Qk.d.setDefaultHost((() => new hk))
  },
  41450: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Ik,
      F: () => Tk,
      G: () => Rk,
      I: () => Lk,
      d: () => Dk,
      h: () => pk,
      k: () => uk,
      n: () => ik,
      q: () => Ck,
      t: () => Pk,
      v: () => qk,
      x: () => ak
    });
    var Qk = Gk(7163);
    const hk = 30,
      ck = 4,
      xk = 10,
      Hk = 5,
      Jk = 3;
    let dk = 0,
      Zk = [],
      jk = !1,
      Mk = !1,
      nk = null,
      ek = !1,
      Xk = Number.NEGATIVE_INFINITY,
      Uk = [],
      gk = [],
      lk = [];

    function pk() {
      0 === dk && (jk = !1, Mk = !1, nk = null, ek = !1), dk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, dk--)
      }
    }

    function qk() {
      var kk;
      let mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk,
        Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      dk + Zk.length === 0 && (jk = !1);
      const Qk = {
        fps: mk,
        costAware: null !== (kk = Gk.costAware) && void 0 !== kk && kk
      };
      return Qk.costAware && !Zk.some(vk) && (gk = []), Zk.push(Qk), () => {
        const kk = Zk.indexOf(Qk);
        kk >= 0 && Zk.splice(kk, 1)
      }
    }

    function Ck(kk) {
      kk && !Mk && (Mk = !0, nk = performance.now())
    }

    function Rk() {
      return nk
    }

    function Pk(kk) {
      ek = kk
    }

    function Lk() {
      return ek
    }

    function ik(kk) {
      jk = kk
    }

    function Ik() {
      return dk > 0
    }

    function Tk(kk) {
      if ((0, Qk.b)(kk), dk + Zk.length > 0) {
        const mk = Sk() ? gk.length < Jk ? 0 : Math.min(...gk) : 0;
        if (jk || kk - Xk < function(kk, mk) {
            return Math.max(1e3 / kk, xk * mk)
          }(Math.min(dk > 0 ? hk : 1 / 0, ...Zk.map((kk => kk.fps))), mk) - ck) return !1
      }
      return Xk = kk, !0
    }

    function vk(kk) {
      return kk.costAware
    }

    function Sk() {
      return 0 === dk && Zk.length > 0 && Zk.every(vk)
    }

    function uk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return lk.push(kk), () => (lk = lk.filter((mk => mk !== kk)), kk)
    }

    function Dk(kk) {
      return Uk.push(kk), () => {
        Uk = Uk.filter((mk => mk !== kk))
      }
    }

    function ak(kk) {
      Sk() && (gk.push(kk), gk.length > Hk && gk.shift());
      for (const Qk of lk) Qk.draws++, Qk.costMs += kk, Qk.maxMs = Math.max(Qk.maxMs, kk);
      if (0 === Uk.length) return;
      const mk = Uk;
      Uk = [];
      for (const Qk of mk) try {
        Qk()
      } catch (Gk) {
        console.warn("[bloxd-previews] an after-draw callback threw", Gk)
      }
    }
  },
  41477: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    const Qk = {
      wait: function(kk) {
        return new Promise((mk => {
          setTimeout(mk, kk)
        }))
      },
      stallMs: 2e4
    };
    class hk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk;
        this.url = kk, this.options = mk, this.timing = Gk, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((mk => (this.fetchAbort === kk && (this.fetchAbort = null), mk)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(kk) {
        for (let mk = 0;; mk++) {
          const Gk = new URL(this.url);
          if (mk > 0 && Gk.searchParams.set("cache-bust", `${Date.now()}-${mk}`), await this.fetchWhole(Gk, kk)) return this.scriptUrl = Gk, !0;
          if (mk >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** mk), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, mk) {
        const Gk = new AbortController;
        let Qk;
        const hk = () => {
            clearTimeout(Qk), Qk = setTimeout((() => {
              Gk.abort()
            }), this.timing.stallMs)
          },
          ck = () => {
            Gk.abort()
          };
        mk.addEventListener("abort", ck, {
          once: !0
        }), hk();
        try {
          var xk;
          const mk = await fetch(kk, {
            signal: Gk.signal
          });
          if (!mk.ok) return !1;
          const Qk = null === (xk = mk.body) || void 0 === xk ? void 0 : xk.getReader();
          if (!Qk) return !1;
          for (;;) {
            const {
              done: kk
            } = await Qk.read();
            if (kk) return !0;
            hk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Qk), mk.removeEventListener("abort", ck)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);