export const id = 289;
export const ids = [289];
export const modules = {
  41661: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ht,
      c: () => Ot,
      g: () => Pt
    });
    var kt = Bt(41648),
      St = Bt(6592),
      Nt = Bt(41664),
      gt = Bt(6595);
    const Lt = new(Bt(41667).e)(new URL(Bt.p + Bt.u(43), Bt.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Yt = Bt(1110),
      Dt = Bt(112);
    const dt = 3e4,
      xt = 1e4;
    let nt = null,
      Ut = !1,
      Mt = 0;
    const it = new Map;
    const Wt = !1;

    function ft() {
      return !Ut && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Dt.isWebKit)()
    }

    function Kt(tt) {
      var rt;
      Ut || console.warn(`[loading-character] pictures are taken on the page, as their worker ${tt}`), Ut = !0, null === (rt = nt) || void 0 === rt || rt.then((tt => {
        tt.terminate()
      }), (() => {})), nt = null;
      for (const Bt of it.values()) Bt("failed");
      it.clear()
    }

    function Zt() {
      return nt ??= (async () => {
        const tt = await async function() {
          return await Lt.ready(), Lt.start()
        }(), rt = new Promise(((rt, Bt) => {
          tt.onmessage = Bt => {
            var kt;
            let {
              data: St
            } = Bt;
            "started" !== St.type ? "failed" !== St.type ? (null === (kt = it.get(St.id)) || void 0 === kt || kt(St.url), it.delete(St.id)) : Kt(`failed a picture (${St.message})`) : rt(tt)
          }, tt.onerror = tt => {
            tt.preventDefault();
            const rt = tt.message || "its script did not load or run";
            Kt(`stopped (${rt})`), Bt(new Error(rt))
          }
        }));
        return (0, Yt.i)(rt, dt, `did not start in ${dt/1e3} s`).catch((rt => {
          throw tt.terminate(), rt
        }))
      })(), nt
    }
    const Xt = 480,
      Qt = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function wt(tt, rt) {
      try {
        performance.measure(tt, {
          start: rt,
          end: performance.now()
        })
      } catch {}
    }

    function ht(tt) {
      const rt = Math.min(tt.width, Math.round(tt.height * St.g));
      return {
        canvas: tt,
        x: Math.round((tt.width - rt) / 2),
        width: rt,
        y: 0,
        height: tt.height
      }
    }

    function Ot(tt, rt, Bt, St) {
      return new Promise((Nt => {
        let Lt = !1;
        const dt = St => {
          (0, kt.c)((() => {
            if (!rt() || !tt.isConnected) return void Nt();
            const kt = ht(tt),
              nt = jt(kt);
            if (null === nt) return void Nt();
            if ("Vx" === Bt.wanted(nt.height)) return Bt.Vx(), void Nt();
            const Xt = (0, gt.p)(),
              Ot = () => {
                St > 1 && rt() ? dt(St - 1) : Nt()
              },
              ct = tt => {
                const rt = performance.now();
                Bt.taken(tt, nt.height, Xt), wt(Qt.keep, rt)
              },
              bt = performance.now(),
              mt = !Lt && Wt && ft() ? function(tt, rt) {
                const {
                  canvas: Bt,
                  x: kt,
                  width: St
                } = tt;
                try {
                  if ((0, Dt.isBlink)()) {
                    const tt = {
                      resizeWidth: rt.width,
                      resizeHeight: rt.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Bt, kt, 0, St, Bt.height, tt).then((tt => ({
                      bitmap: tt,
                      crop: {
                        x: 0,
                        width: tt.width
                      }
                    })))
                  }
                  return createImageBitmap(Bt).then((tt => ({
                    bitmap: tt,
                    crop: {
                      x: kt,
                      width: St
                    }
                  })))
                } catch {
                  return null
                }
              }(kt, nt) : null;
            if (null === mt) {
              const tt = Pt(kt);
              return wt(Qt.page, bt), null === tt ? void Ot() : (ct(tt), void Nt())
            }
            wt(Qt.snapshot, bt);
            (async () => {
              let tt;
              try {
                tt = await mt
              } catch {
                return Lt = !0, void Ot()
              }
              const rt = await async function(tt, rt, Bt, kt) {
                let St = null;
                if (!Ut) try {
                  St = await Zt()
                } catch (dt) {
                  Kt(`did not start (${String(dt)})`)
                }
                if (null === St || Ut) return tt.close(), "failed";
                const Nt = ++Mt,
                  gt = new Promise((tt => {
                    it.set(Nt, tt)
                  })),
                  Lt = {
                    type: "picture",
                    id: Nt,
                    bitmap: tt,
                    crop: rt,
                    width: Bt,
                    height: kt
                  };
                try {
                  St.postMessage(Lt, [tt])
                } catch (dt) {
                  return it.delete(Nt), tt.close(), Kt(`refused a picture (${String(dt)})`), "failed"
                }
                const Dt = `did not answer in ${xt/1e3} s`;
                return (0, Yt.i)(gt, xt, Dt).catch((() => (Kt(Dt), "failed")))
              }(tt.bitmap, tt.crop, nt.width, nt.height).catch((() => "failed"));
              wt(Qt.worker, bt), null !== rt && "failed" !== rt ? (ct(rt), Nt()) : Ot()
            })()
          }))
        };
        dt(St)
      }))
    }

    function jt(tt) {
      let {
        width: rt,
        height: Bt
      } = tt;
      if (rt <= 0 || Bt <= 0) return null;
      const kt = Math.min(1, Xt / Bt);
      return {
        width: Math.max(1, Math.round(rt * kt)),
        height: Math.max(1, Math.round(Bt * kt))
      }
    }

    function Pt(tt) {
      const rt = jt(tt);
      if (null === rt) return null;
      const {
        canvas: Bt,
        x: kt,
        width: St,
        y: gt,
        height: Lt
      } = tt, Yt = document.createElement("canvas");
      Yt.width = rt.width, Yt.height = rt.height;
      const Dt = Yt.getContext("2d", {
        willReadFrequently: !0
      });
      return Dt ? (Dt.drawImage(Bt, kt, gt, St, Lt, 0, 0, Yt.width, Yt.height), (0, Nt.c)(Dt.getImageData(0, 0, Yt.width, Yt.height).data) ? Yt.toDataURL("image/webp", .85) : null) : null
    }
  },
  41664: (tt, rt, Bt) => {
    function kt(tt) {
      for (let rt = 3; rt < tt.length; rt += 4)
        if (0 !== tt[rt]) return !0;
      return !1
    }
    Bt.d(rt, {
      c: () => kt
    })
  },
  39436: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => Dt
    });
    var kt = Bt(2018),
      St = Bt(4675);

    function Nt(tt) {
      var rt;
      return {
        ...St.d.store,
        yaw: St.d.store.yaw + (null !== (rt = kt.c[tt].previewYaw) && void 0 !== rt ? rt : 0)
      }
    }

    function gt(tt, rt) {
      tt instanceof Promise ? tt.then(rt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : rt(tt)
    }
    class Lt {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var rt;
        this.view = tt, null === (rt = this.opened) || void 0 === rt || rt.show(tt)
      }
      resize(tt, rt) {
        var Bt;
        this.size = {
          width: tt,
          height: rt
        }, null === (Bt = this.opened) || void 0 === Bt || Bt.resize(tt, rt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Yt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), gt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [rt, Bt] of this.cosmetics) tt.setCosmetic(rt, Bt);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.sceneShown && tt.showScene(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, rt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt ? void 0 : rt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, rt) {
        var Bt;
        this.cosmetics.set(tt, rt), null === (Bt = this.opened) || void 0 === Bt || Bt.setCosmetic(tt, rt)
      }
      setNametag(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setNametag(tt)
      }
      playEmote(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.playEmote(tt)
      }
      setArmour(tt) {
        var rt;
        this.armour = tt, null === (rt = this.opened) || void 0 === rt || rt.setArmour(tt)
      }
      showScene(tt) {
        var rt;
        this.sceneShown = tt, null === (rt = this.opened) || void 0 === rt || rt.showScene(tt)
      }
      setParked(tt) {
        var rt;
        this.parked = tt, null === (rt = this.opened) || void 0 === rt || rt.setParked(tt)
      }
      setStill(tt) {
        var rt;
        this.still = tt, null === (rt = this.opened) || void 0 === rt || rt.setStill(tt)
      }
      setOrbit(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      setZoom(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setZoom(tt)
      }
      async untilDrawn(tt) {
        var rt;
        await this.ready, await (null === (rt = this.opened) || void 0 === rt ? void 0 : rt.untilDrawn(tt))
      }
      async untilShown() {
        var tt, rt;
        await this.ready, await (null === (tt = this.opened) || void 0 === tt || null === (rt = tt.untilShown) || void 0 === rt ? void 0 : rt.call(tt))
      }
      drawWaitState() {
        var tt, rt, Bt;
        return null === this.opened ? {
          opened: "false"
        } : null !== (tt = null === (rt = (Bt = this.opened).drawWaitState) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : {}
      }
      cantDraw() {
        var tt, rt, Bt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt || null === (Bt = rt.cantDraw) || void 0 === Bt ? void 0 : Bt.call(rt)) && void 0 !== tt && tt
      }
      resize() {
        for (var tt, rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        this.size = Bt, null === (tt = this.opened) || void 0 === tt || tt.resize(...Bt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Dt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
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
      openMob(tt) {
        return new Lt(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Lt(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Lt(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      openCharacter(tt, rt) {
        return new Yt(this.current().openCharacter(tt, rt))
      }
    }
  },
  39432: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt.e,
      e: () => Nt,
      h: () => kt.i
    });
    var kt = Bt(39436);
    class St {
      constructor() {
        this.client = "wasm"
      }
      open(tt) {
        return Bt.e(231).then((() => Bt(13360))).then((tt => tt.loadWasmPreviews())).then((() => {
          const rt = kt.i.hostNow();
          if (rt === this) throw new Error("the wasm client's previews set no host");
          return tt(rt)
        }))
      }
      openMob(tt) {
        return this.open((rt => rt.openMob(tt)))
      }
      openPet(tt) {
        return this.open((rt => rt.openPet(tt)))
      }
      openMobLineup(tt) {
        return this.open((rt => rt.openMobLineup(tt)))
      }
      openCharacter(tt, rt) {
        return this.open((Bt => Bt.openCharacter(tt, rt)))
      }
    }

    function Nt(tt) {
      return kt.i.openMobLineup(tt)
    }
    kt.i.setDefaultHost((() => new St))
  },
  41648: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Pt,
      D: () => ct,
      E: () => wt,
      I: () => Ot,
      c: () => Ft,
      e: () => Zt,
      f: () => yt,
      j: () => jt,
      m: () => Qt,
      o: () => ht,
      s: () => Xt,
      w: () => pt
    });
    var kt = Bt(7323);
    const St = 30,
      Nt = 4,
      gt = 10,
      Lt = 5,
      Yt = 3;
    let Dt = 0,
      dt = [],
      xt = !1,
      nt = !1,
      Ut = null,
      Mt = !1,
      it = Number.NEGATIVE_INFINITY,
      Wt = [],
      ft = [],
      Kt = [];

    function Zt() {
      0 === Dt && (xt = !1, nt = !1, Ut = null, Mt = !1), Dt++;
      let tt = !1;
      return () => {
        tt || (tt = !0, Dt--)
      }
    }

    function Xt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St,
        Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Dt + dt.length === 0 && (xt = !1);
      const kt = {
        fps: rt,
        costAware: null !== (tt = Bt.costAware) && void 0 !== tt && tt
      };
      return kt.costAware && !dt.some(bt) && (ft = []), dt.push(kt), () => {
        const tt = dt.indexOf(kt);
        tt >= 0 && dt.splice(tt, 1)
      }
    }

    function Qt(tt) {
      tt && !nt && (nt = !0, Ut = performance.now())
    }

    function wt() {
      return Ut
    }

    function ht(tt) {
      Mt = tt
    }

    function Ot() {
      return Mt
    }

    function jt(tt) {
      xt = tt
    }

    function Pt() {
      return Dt > 0
    }

    function ct(tt) {
      if ((0, kt.d)(tt), Dt + dt.length > 0) {
        const rt = mt() ? ft.length < Yt ? 0 : Math.min(...ft) : 0;
        if (xt || tt - it < function(tt, rt) {
            return Math.max(1e3 / tt, gt * rt)
          }(Math.min(Dt > 0 ? St : 1 / 0, ...dt.map((tt => tt.fps))), rt) - Nt) return !1
      }
      return it = tt, !0
    }

    function bt(tt) {
      return tt.costAware
    }

    function mt() {
      return 0 === Dt && dt.length > 0 && dt.every(bt)
    }

    function yt() {
      const tt = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Kt.push(tt), () => (Kt = Kt.filter((rt => rt !== tt)), tt)
    }

    function Ft(tt) {
      return Wt.push(tt), () => {
        Wt = Wt.filter((rt => rt !== tt))
      }
    }

    function pt(tt) {
      mt() && (ft.push(tt), ft.length > Lt && ft.shift());
      for (const kt of Kt) kt.draws++, kt.costMs += tt, kt.maxMs = Math.max(kt.maxMs, tt);
      if (0 === Wt.length) return;
      const rt = Wt;
      Wt = [];
      for (const kt of rt) try {
        kt()
      } catch (Bt) {
        console.warn("[bloxd-previews] an after-draw callback threw", Bt)
      }
    }
  },
  41667: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    const kt = {
      wait: function(tt) {
        return new Promise((rt => {
          setTimeout(rt, tt)
        }))
      },
      stallMs: 2e4
    };
    class St {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt;
        this.url = tt, this.options = rt, this.timing = Bt, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((rt => (this.fetchAbort === tt && (this.fetchAbort = null), rt)))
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
      async fetchWithRetries(tt) {
        for (let rt = 0;; rt++) {
          const Bt = new URL(this.url);
          if (rt > 0 && Bt.searchParams.set("cache-bust", `${Date.now()}-${rt}`), await this.fetchWhole(Bt, tt)) return this.scriptUrl = Bt, !0;
          if (rt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** rt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, rt) {
        const Bt = new AbortController;
        let kt;
        const St = () => {
            clearTimeout(kt), kt = setTimeout((() => {
              Bt.abort()
            }), this.timing.stallMs)
          },
          Nt = () => {
            Bt.abort()
          };
        rt.addEventListener("abort", Nt, {
          once: !0
        }), St();
        try {
          var gt;
          const rt = await fetch(tt, {
            signal: Bt.signal
          });
          if (!rt.ok) return !1;
          const kt = null === (gt = rt.body) || void 0 === gt ? void 0 : gt.getReader();
          if (!kt) return !1;
          for (;;) {
            const {
              done: tt
            } = await kt.read();
            if (tt) return !0;
            St()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kt), rt.removeEventListener("abort", Nt)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);