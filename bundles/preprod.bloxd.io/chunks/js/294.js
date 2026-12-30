export const id = 294;
export const ids = [294];
export const modules = {
  41972: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => km,
      g: () => om,
      i: () => Tm
    });
    var am = Qm(41957),
      Xm = Qm(7114),
      Om = Qm(41980),
      nm = Qm(7117);
    const gm = new(Qm(41985).b)(new URL(Qm.p + Qm.u(43), Qm.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Ym = Qm(1123),
      cm = Qm(89);
    const Km = 3e4,
      ym = 1e4;
    let em = null,
      Fm = !1,
      bm = 0;
    const Vm = new Map;
    const Dm = !1;

    function um() {
      return !Fm && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, cm.isWebKit)()
    }

    function Pm(mm) {
      var xm;
      Fm || console.warn(`[loading-character] pictures are taken on the page, as their worker ${mm}`), Fm = !0, null === (xm = em) || void 0 === xm || xm.then((mm => {
        mm.terminate()
      }), (() => {})), em = null;
      for (const Qm of Vm.values()) Qm("failed");
      Vm.clear()
    }

    function tm() {
      return em ??= (async () => {
        const mm = await async function() {
          return await gm.ready(), gm.start()
        }(), xm = new Promise(((xm, Qm) => {
          mm.onmessage = Qm => {
            var am;
            let {
              data: Xm
            } = Qm;
            "started" !== Xm.type ? "failed" !== Xm.type ? (null === (am = Vm.get(Xm.id)) || void 0 === am || am(Xm.url), Vm.delete(Xm.id)) : Pm(`failed a picture (${Xm.message})`) : xm(mm)
          }, mm.onerror = mm => {
            mm.preventDefault();
            const xm = mm.message || "its script did not load or run";
            Pm(`stopped (${xm})`), Qm(new Error(xm))
          }
        }));
        return (0, Ym.m)(xm, Km, `did not start in ${Km/1e3} s`).catch((xm => {
          throw mm.terminate(), xm
        }))
      })(), em
    }
    const Jm = 480,
      Am = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Zm(mm, xm) {
      try {
        performance.measure(mm, {
          start: xm,
          end: performance.now()
        })
      } catch {}
    }

    function km(mm) {
      const xm = Math.min(mm.width, Math.round(mm.height * Xm.c));
      return {
        canvas: mm,
        x: Math.round((mm.width - xm) / 2),
        width: xm,
        y: 0,
        height: mm.height
      }
    }

    function om(mm, xm, Qm, Xm) {
      let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am.c;
      return new Promise((am => {
        let gm = !1;
        const Km = Xm => {
          Om((() => {
            if (!xm() || !mm.isConnected) return void am();
            const Om = km(mm),
              em = Sm(Om);
            if (null === em) return void am();
            if ("RK" === Qm.wanted(em.height)) return Qm.RK(), void am();
            const Jm = (0, nm.r)(),
              om = () => {
                Xm > 1 && xm() ? Km(Xm - 1) : am()
              },
              rm = mm => {
                const xm = performance.now();
                Qm.taken(mm, em.height, Jm), Zm(Am.keep, xm)
              },
              dm = performance.now(),
              sm = !gm && Dm && um() ? function(mm, xm) {
                const {
                  canvas: Qm,
                  x: am,
                  width: Xm
                } = mm;
                try {
                  if ((0, cm.isBlink)()) {
                    const mm = {
                      resizeWidth: xm.width,
                      resizeHeight: xm.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Qm, am, 0, Xm, Qm.height, mm).then((mm => ({
                      bitmap: mm,
                      crop: {
                        x: 0,
                        width: mm.width
                      }
                    })))
                  }
                  return createImageBitmap(Qm).then((mm => ({
                    bitmap: mm,
                    crop: {
                      x: am,
                      width: Xm
                    }
                  })))
                } catch {
                  return null
                }
              }(Om, em) : null;
            if (null === sm) {
              const mm = Tm(Om);
              return Zm(Am.page, dm), null === mm ? void om() : (rm(mm), void am())
            }
            Zm(Am.snapshot, dm);
            (async () => {
              let mm;
              try {
                mm = await sm
              } catch {
                return gm = !0, void om()
              }
              const xm = await async function(mm, xm, Qm, am) {
                let Xm = null;
                if (!Fm) try {
                  Xm = await tm()
                } catch (Km) {
                  Pm(`did not start (${String(Km)})`)
                }
                if (null === Xm || Fm) return mm.close(), "failed";
                const Om = ++bm,
                  nm = new Promise((mm => {
                    Vm.set(Om, mm)
                  })),
                  gm = {
                    type: "picture",
                    id: Om,
                    bitmap: mm,
                    crop: xm,
                    width: Qm,
                    height: am
                  };
                try {
                  Xm.postMessage(gm, [mm])
                } catch (Km) {
                  return Vm.delete(Om), mm.close(), Pm(`refused a picture (${String(Km)})`), "failed"
                }
                const cm = `did not answer in ${ym/1e3} s`;
                return (0, Ym.m)(nm, ym, cm).catch((() => (Pm(cm), "failed")))
              }(mm.bitmap, mm.crop, em.width, em.height).catch((() => "failed"));
              Zm(Am.worker, dm), null !== xm && "failed" !== xm ? (rm(xm), am()) : om()
            })()
          }))
        };
        Km(Xm)
      }))
    }

    function Sm(mm) {
      let {
        width: xm,
        height: Qm
      } = mm;
      if (xm <= 0 || Qm <= 0) return null;
      const am = Math.min(1, Jm / Qm);
      return {
        width: Math.max(1, Math.round(xm * am)),
        height: Math.max(1, Math.round(Qm * am))
      }
    }

    function Tm(mm) {
      const xm = Sm(mm);
      if (null === xm) return null;
      const {
        canvas: Qm,
        x: am,
        width: Xm,
        y: nm,
        height: gm
      } = mm, Ym = document.createElement("canvas");
      Ym.width = xm.width, Ym.height = xm.height;
      const cm = Ym.getContext("2d", {
        willReadFrequently: !0
      });
      return cm ? (cm.drawImage(Qm, am, nm, Xm, gm, 0, 0, Ym.width, Ym.height), (0, Om.c)(cm.getImageData(0, 0, Ym.width, Ym.height).data) ? Ym.toDataURL("image/webp", .85) : null) : null
    }
  },
  41980: (mm, xm, Qm) => {
    function am(mm) {
      for (let xm = 3; xm < mm.length; xm += 4)
        if (0 !== mm[xm]) return !0;
      return !1
    }
    Qm.d(xm, {
      c: () => am
    })
  },
  39837: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => cm
    });
    var am = Qm(2059),
      Xm = Qm(3804);

    function Om(mm) {
      var xm;
      return {
        ...Xm.c.store,
        yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
      }
    }

    function nm(mm, xm) {
      mm instanceof Promise ? mm.then(xm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : xm(mm)
    }
    class gm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var xm;
        this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
      }
      resize(mm, xm) {
        var Qm;
        this.size = {
          width: mm,
          height: xm
        }, null === (Qm = this.opened) || void 0 === Qm || Qm.resize(mm, xm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Ym {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), nm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [xm, Qm] of this.cosmetics) mm.setCosmetic(xm, Qm);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, xm) {
        var Qm;
        this.cosmetics.set(mm, xm), null === (Qm = this.opened) || void 0 === Qm || Qm.setCosmetic(mm, xm)
      }
      setNametag(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setNametag(mm)
      }
      playEmote(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.playEmote(mm)
      }
      setArmour(mm) {
        var xm;
        this.armour = mm, null === (xm = this.opened) || void 0 === xm || xm.setArmour(mm)
      }
      showScene(mm) {
        var xm;
        this.sceneShown = mm, null === (xm = this.opened) || void 0 === xm || xm.showScene(mm)
      }
      setParked(mm) {
        var xm;
        this.parked = mm, null === (xm = this.opened) || void 0 === xm || xm.setParked(mm)
      }
      setStill(mm) {
        var xm;
        this.still = mm, null === (xm = this.opened) || void 0 === xm || xm.setStill(mm)
      }
      setOrbit(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var xm;
        await this.ready, await (null === (xm = this.opened) || void 0 === xm ? void 0 : xm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, xm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (xm = mm.untilShown) || void 0 === xm ? void 0 : xm.call(mm))
      }
      lastShown() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, xm, Qm;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (xm = (Qm = this.opened).drawWaitState) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, xm, Qm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm || null === (Qm = xm.cantDraw) || void 0 === Qm ? void 0 : Qm.call(xm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        this.size = Qm, null === (mm = this.opened) || void 0 === mm || mm.resize(...Qm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const cm = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(mm) {
        this.host = mm
      }
      setDefaultHost(mm) {
        this.makeDefault = mm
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
      openMob(mm) {
        return new gm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new gm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new gm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, xm) {
        return new Ym(this.current().openCharacter(mm, xm))
      }
    }
  },
  39832: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am.e,
      d: () => Om,
      f: () => am.i
    });
    var am = Qm(39837);
    class Xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Qm.e(235).then((() => Qm(13729))).then((mm => mm.loadWasmPreviews())).then((() => {
          const xm = am.i.hostNow();
          if (xm === this) throw new Error("the wasm client's previews set no host");
          return mm(xm)
        }))
      }
      openMob(mm) {
        return this.open((xm => xm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((xm => xm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((xm => xm.openMobLineup(mm)))
      }
      openCharacter(mm, xm) {
        return this.open((Qm => Qm.openCharacter(mm, xm)))
      }
    }

    function Om(mm) {
      return am.i.openMobLineup(mm)
    }
    am.i.setDefaultHost((() => new Xm))
  },
  41957: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => rm,
      E: () => Zm,
      G: () => om,
      c: () => fm,
      g: () => tm,
      i: () => Gm,
      m: () => Sm,
      n: () => Am,
      o: () => km,
      s: () => Jm,
      w: () => hm,
      z: () => Tm
    });
    var am = Qm(7826);
    const Xm = 30,
      Om = 4,
      nm = 10,
      gm = 5,
      Ym = 3;
    let cm = 0,
      Km = [],
      ym = !1,
      em = !1,
      Fm = null,
      bm = !1,
      Vm = Number.NEGATIVE_INFINITY,
      Dm = [],
      um = [],
      Pm = [];

    function tm() {
      0 === cm && (ym = !1, em = !1, Fm = null, bm = !1), cm++;
      let mm = !1;
      return () => {
        mm || (mm = !0, cm--)
      }
    }

    function Jm() {
      var mm;
      let xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm,
        Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      cm + Km.length === 0 && (ym = !1);
      const am = {
        fps: xm,
        costAware: null !== (mm = Qm.costAware) && void 0 !== mm && mm
      };
      return am.costAware && !Km.some(dm) && (um = []), Km.push(am), () => {
        const mm = Km.indexOf(am);
        mm >= 0 && Km.splice(mm, 1)
      }
    }

    function Am(mm) {
      mm && !em && (em = !0, Fm = performance.now())
    }

    function Zm() {
      return Fm
    }

    function km(mm) {
      bm = mm
    }

    function om() {
      return bm
    }

    function Sm(mm) {
      ym = mm
    }

    function Tm() {
      return cm > 0
    }

    function rm(mm) {
      if ((0, am.c)(mm), cm + Km.length > 0) {
        const xm = sm() ? um.length < Ym ? 0 : Math.min(...um) : 0;
        if (ym || mm - Vm < function(mm, xm) {
            return Math.max(1e3 / mm, nm * xm)
          }(Math.min(cm > 0 ? Xm : 1 / 0, ...Km.map((mm => mm.fps))), xm) - Om) return !1
      }
      return Vm = mm, !0
    }

    function dm(mm) {
      return mm.costAware
    }

    function sm() {
      return 0 === cm && Km.length > 0 && Km.every(dm)
    }

    function Gm() {
      const mm = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Pm.push(mm), () => (Pm = Pm.filter((xm => xm !== mm)), mm)
    }

    function fm(mm) {
      return Dm.push(mm), () => {
        Dm = Dm.filter((xm => xm !== mm))
      }
    }

    function hm(mm) {
      sm() && (um.push(mm), um.length > gm && um.shift());
      for (const am of Pm) am.draws++, am.costMs += mm, am.maxMs = Math.max(am.maxMs, mm);
      if (0 === Dm.length) return;
      const xm = Dm;
      Dm = [];
      for (const am of xm) try {
        am()
      } catch (Qm) {
        console.warn("[bloxd-previews] an after-draw callback threw", Qm)
      }
    }
  },
  41985: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    const am = {
      wait: function(mm) {
        return new Promise((xm => {
          setTimeout(xm, mm)
        }))
      },
      stallMs: 2e4
    };
    class Xm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am;
        this.url = mm, this.options = xm, this.timing = Qm, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
      }
      ready() {
        if (null === this.fetched) {
          const mm = new AbortController;
          this.fetchAbort = mm, this.fetched = this.fetchWithRetries(mm.signal).then((xm => (this.fetchAbort === mm && (this.fetchAbort = null), xm)))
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
      async fetchWithRetries(mm) {
        for (let xm = 0;; xm++) {
          const Qm = new URL(this.url);
          if (xm > 0 && Qm.searchParams.set("cache-bust", `${Date.now()}-${xm}`), await this.fetchWhole(Qm, mm)) return this.scriptUrl = Qm, !0;
          if (xm >= 3 || mm.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** xm), mm.aborted) return !1
        }
      }
      async fetchWhole(mm, xm) {
        const Qm = new AbortController;
        let am;
        const Xm = () => {
            clearTimeout(am), am = setTimeout((() => {
              Qm.abort()
            }), this.timing.stallMs)
          },
          Om = () => {
            Qm.abort()
          };
        xm.addEventListener("abort", Om, {
          once: !0
        }), Xm();
        try {
          var nm;
          const xm = await fetch(mm, {
            signal: Qm.signal
          });
          if (!xm.ok) return !1;
          const am = null === (nm = xm.body) || void 0 === nm ? void 0 : nm.getReader();
          if (!am) return !1;
          for (;;) {
            const {
              done: mm
            } = await am.read();
            if (mm) return !0;
            Xm()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(am), xm.removeEventListener("abort", Om)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);