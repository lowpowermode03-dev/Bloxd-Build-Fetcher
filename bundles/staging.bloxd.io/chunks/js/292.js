export const id = 292;
export const ids = [292];
export const modules = {
  42369: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Qm,
      g: () => qm,
      j: () => Xm
    });
    var dm = Um(42356),
      xm = Um(7091),
      Am = Um(42375),
      Dm = Um(7094);
    const Bm = new(Um(42378).d)(new URL(Um.p + Um.u(43), Um.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Pm = Um(1120),
      Lm = Um(92);
    const Fm = 3e4,
      hm = 1e4;
    let bm = null,
      am = !1,
      km = 0;
    const Rm = new Map;
    const lm = !1;

    function Im() {
      return !am && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Lm.isWebKit)()
    }

    function Nm(mm) {
      var Hm;
      am || console.warn(`[loading-character] pictures are taken on the page, as their worker ${mm}`), am = !0, null === (Hm = bm) || void 0 === Hm || Hm.then((mm => {
        mm.terminate()
      }), (() => {})), bm = null;
      for (const Um of Rm.values()) Um("failed");
      Rm.clear()
    }

    function sm() {
      return bm ??= (async () => {
        const mm = await async function() {
          return await Bm.ready(), Bm.start()
        }(), Hm = new Promise(((Hm, Um) => {
          mm.onmessage = Um => {
            var dm;
            let {
              data: xm
            } = Um;
            "started" !== xm.type ? "failed" !== xm.type ? (null === (dm = Rm.get(xm.id)) || void 0 === dm || dm(xm.url), Rm.delete(xm.id)) : Nm(`failed a picture (${xm.message})`) : Hm(mm)
          }, mm.onerror = mm => {
            mm.preventDefault();
            const Hm = mm.message || "its script did not load or run";
            Nm(`stopped (${Hm})`), Um(new Error(Hm))
          }
        }));
        return (0, Pm.i)(Hm, Fm, `did not start in ${Fm/1e3} s`).catch((Hm => {
          throw mm.terminate(), Hm
        }))
      })(), bm
    }
    const pm = 480,
      Mm = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Km(mm, Hm) {
      try {
        performance.measure(mm, {
          start: Hm,
          end: performance.now()
        })
      } catch {}
    }

    function Qm(mm) {
      const Hm = Math.min(mm.width, Math.round(mm.height * xm.e));
      return {
        canvas: mm,
        x: Math.round((mm.width - Hm) / 2),
        width: Hm,
        y: 0,
        height: mm.height
      }
    }

    function qm(mm, Hm, Um, xm) {
      let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm.e;
      return new Promise((dm => {
        let Bm = !1;
        const Fm = xm => {
          Am((() => {
            if (!Hm() || !mm.isConnected) return void dm();
            const Am = Qm(mm),
              bm = cm(Am);
            if (null === bm) return void dm();
            if ("Gh" === Um.wanted(bm.height)) return Um.Gh(), void dm();
            const pm = (0, Dm.q)(),
              qm = () => {
                xm > 1 && Hm() ? Fm(xm - 1) : dm()
              },
              tm = mm => {
                const Hm = performance.now();
                Um.taken(mm, bm.height, pm), Km(Mm.keep, Hm)
              },
              jm = performance.now(),
              Zm = !Bm && lm && Im() ? function(mm, Hm) {
                const {
                  canvas: Um,
                  x: dm,
                  width: xm
                } = mm;
                try {
                  if ((0, Lm.isBlink)()) {
                    const mm = {
                      resizeWidth: Hm.width,
                      resizeHeight: Hm.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Um, dm, 0, xm, Um.height, mm).then((mm => ({
                      bitmap: mm,
                      crop: {
                        x: 0,
                        width: mm.width
                      }
                    })))
                  }
                  return createImageBitmap(Um).then((mm => ({
                    bitmap: mm,
                    crop: {
                      x: dm,
                      width: xm
                    }
                  })))
                } catch {
                  return null
                }
              }(Am, bm) : null;
            if (null === Zm) {
              const mm = Xm(Am);
              return Km(Mm.page, jm), null === mm ? void qm() : (tm(mm), void dm())
            }
            Km(Mm.snapshot, jm);
            (async () => {
              let mm;
              try {
                mm = await Zm
              } catch {
                return Bm = !0, void qm()
              }
              const Hm = await async function(mm, Hm, Um, dm) {
                let xm = null;
                if (!am) try {
                  xm = await sm()
                } catch (Fm) {
                  Nm(`did not start (${String(Fm)})`)
                }
                if (null === xm || am) return mm.close(), "failed";
                const Am = ++km,
                  Dm = new Promise((mm => {
                    Rm.set(Am, mm)
                  })),
                  Bm = {
                    type: "picture",
                    id: Am,
                    bitmap: mm,
                    crop: Hm,
                    width: Um,
                    height: dm
                  };
                try {
                  xm.postMessage(Bm, [mm])
                } catch (Fm) {
                  return Rm.delete(Am), mm.close(), Nm(`refused a picture (${String(Fm)})`), "failed"
                }
                const Lm = `did not answer in ${hm/1e3} s`;
                return (0, Pm.i)(Dm, hm, Lm).catch((() => (Nm(Lm), "failed")))
              }(mm.bitmap, mm.crop, bm.width, bm.height).catch((() => "failed"));
              Km(Mm.worker, jm), null !== Hm && "failed" !== Hm ? (tm(Hm), dm()) : qm()
            })()
          }))
        };
        Fm(xm)
      }))
    }

    function cm(mm) {
      let {
        width: Hm,
        height: Um
      } = mm;
      if (Hm <= 0 || Um <= 0) return null;
      const dm = Math.min(1, pm / Um);
      return {
        width: Math.max(1, Math.round(Hm * dm)),
        height: Math.max(1, Math.round(Um * dm))
      }
    }

    function Xm(mm) {
      const Hm = cm(mm);
      if (null === Hm) return null;
      const {
        canvas: Um,
        x: dm,
        width: xm,
        y: Dm,
        height: Bm
      } = mm, Pm = document.createElement("canvas");
      Pm.width = Hm.width, Pm.height = Hm.height;
      const Lm = Pm.getContext("2d", {
        willReadFrequently: !0
      });
      return Lm ? (Lm.drawImage(Um, dm, Dm, xm, Bm, 0, 0, Pm.width, Pm.height), (0, Am.d)(Lm.getImageData(0, 0, Pm.width, Pm.height).data) ? Pm.toDataURL("image/webp", .85) : null) : null
    }
  },
  42375: (mm, Hm, Um) => {
    function dm(mm) {
      for (let Hm = 3; Hm < mm.length; Hm += 4)
        if (0 !== mm[Hm]) return !0;
      return !1
    }
    Um.d(Hm, {
      d: () => dm
    })
  },
  40132: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => Lm
    });
    var dm = Um(2061),
      xm = Um(3784);

    function Am(mm) {
      var Hm;
      return {
        ...xm.c.store,
        yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
      }
    }

    function Dm(mm, Hm) {
      mm instanceof Promise ? mm.then(Hm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : Hm(mm)
    }
    class Bm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var Hm;
        this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
      }
      resize(mm, Hm) {
        var Um;
        this.size = {
          width: mm,
          height: Hm
        }, null === (Um = this.opened) || void 0 === Um || Um.resize(mm, Hm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Pm {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, Hm) {
        var Um;
        this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
      }
      setNametag(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
      }
      playEmote(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
      }
      setArmour(mm) {
        var Hm;
        this.armour = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setArmour(mm)
      }
      showScene(mm) {
        var Hm;
        this.sceneShown = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.showScene(mm)
      }
      setParked(mm) {
        var Hm;
        this.parked = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setParked(mm)
      }
      setStill(mm) {
        var Hm;
        this.still = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setStill(mm)
      }
      setOrbit(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var Hm;
        await this.ready, await (null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, Hm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm))
      }
      lastShown() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, Hm, Um;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, Hm, Um;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm || null === (Um = Hm.cantDraw) || void 0 === Um ? void 0 : Um.call(Hm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        this.size = Um, null === (mm = this.opened) || void 0 === mm || mm.resize(...Um)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const Lm = new class {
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
        return new Bm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new Bm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new Bm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, Hm) {
        return new Pm(this.current().openCharacter(mm, Hm))
      }
    }
  },
  40125: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm.e,
      e: () => Am,
      h: () => dm.h
    });
    var dm = Um(40132);
    class xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
          const Hm = dm.h.hostNow();
          if (Hm === this) throw new Error("the wasm client's previews set no host");
          return mm(Hm)
        }))
      }
      openMob(mm) {
        return this.open((Hm => Hm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((Hm => Hm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((Hm => Hm.openMobLineup(mm)))
      }
      openCharacter(mm, Hm) {
        return this.open((Um => Um.openCharacter(mm, Hm)))
      }
    }

    function Am(mm) {
      return dm.h.openMobLineup(mm)
    }
    dm.h.setDefaultHost((() => new xm))
  },
  42356: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => om,
      D: () => Xm,
      H: () => tm,
      L: () => Km,
      M: () => qm,
      e: () => nm,
      h: () => sm,
      j: () => Cm,
      n: () => cm,
      q: () => Mm,
      u: () => Qm,
      y: () => pm
    });
    var dm = Um(7810);
    const xm = 30,
      Am = 4,
      Dm = 10,
      Bm = 5,
      Pm = 3;
    let Lm = 0,
      Fm = [],
      hm = !1,
      bm = !1,
      am = null,
      km = !1,
      Rm = Number.NEGATIVE_INFINITY,
      lm = [],
      Im = [],
      Nm = [];

    function sm() {
      0 === Lm && (hm = !1, bm = !1, am = null, km = !1), Lm++;
      let mm = !1;
      return () => {
        mm || (mm = !0, Lm--)
      }
    }

    function pm() {
      var mm;
      let Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm,
        Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Lm + Fm.length === 0 && (hm = !1);
      const dm = {
        fps: Hm,
        costAware: null !== (mm = Um.costAware) && void 0 !== mm && mm
      };
      return dm.costAware && !Fm.some(jm) && (Im = []), Fm.push(dm), () => {
        const mm = Fm.indexOf(dm);
        mm >= 0 && Fm.splice(mm, 1)
      }
    }

    function Mm(mm) {
      mm && !bm && (bm = !0, am = performance.now())
    }

    function Km() {
      return am
    }

    function Qm(mm) {
      km = mm
    }

    function qm() {
      return km
    }

    function cm(mm) {
      hm = mm
    }

    function Xm() {
      return Lm > 0
    }

    function tm(mm) {
      if ((0, dm.c)(mm), Lm + Fm.length > 0) {
        const Hm = Zm() ? Im.length < Pm ? 0 : Math.min(...Im) : 0;
        if (hm || mm - Rm < function(mm, Hm) {
            return Math.max(1e3 / mm, Dm * Hm)
          }(Math.min(Lm > 0 ? xm : 1 / 0, ...Fm.map((mm => mm.fps))), Hm) - Am) return !1
      }
      return Rm = mm, !0
    }

    function jm(mm) {
      return mm.costAware
    }

    function Zm() {
      return 0 === Lm && Fm.length > 0 && Fm.every(jm)
    }

    function Cm() {
      const mm = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Nm.push(mm), () => (Nm = Nm.filter((Hm => Hm !== mm)), mm)
    }

    function nm(mm) {
      return lm.push(mm), () => {
        lm = lm.filter((Hm => Hm !== mm))
      }
    }

    function om(mm) {
      Zm() && (Im.push(mm), Im.length > Bm && Im.shift());
      for (const dm of Nm) dm.draws++, dm.costMs += mm, dm.maxMs = Math.max(dm.maxMs, mm);
      if (0 === lm.length) return;
      const Hm = lm;
      lm = [];
      for (const dm of Hm) try {
        dm()
      } catch (Um) {
        console.warn("[bloxd-previews] an after-draw callback threw", Um)
      }
    }
  },
  42378: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    const dm = {
      wait: function(mm) {
        return new Promise((Hm => {
          setTimeout(Hm, mm)
        }))
      },
      stallMs: 2e4
    };
    class xm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dm;
        this.url = mm, this.options = Hm, this.timing = Um, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
      }
      ready() {
        if (null === this.fetched) {
          const mm = new AbortController;
          this.fetchAbort = mm, this.fetched = this.fetchWithRetries(mm.signal).then((Hm => (this.fetchAbort === mm && (this.fetchAbort = null), Hm)))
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
        for (let Hm = 0;; Hm++) {
          const Um = new URL(this.url);
          if (Hm > 0 && Um.searchParams.set("cache-bust", `${Date.now()}-${Hm}`), await this.fetchWhole(Um, mm)) return this.scriptUrl = Um, !0;
          if (Hm >= 3 || mm.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Hm), mm.aborted) return !1
        }
      }
      async fetchWhole(mm, Hm) {
        const Um = new AbortController;
        let dm;
        const xm = () => {
            clearTimeout(dm), dm = setTimeout((() => {
              Um.abort()
            }), this.timing.stallMs)
          },
          Am = () => {
            Um.abort()
          };
        Hm.addEventListener("abort", Am, {
          once: !0
        }), xm();
        try {
          var Dm;
          const Hm = await fetch(mm, {
            signal: Um.signal
          });
          if (!Hm.ok) return !1;
          const dm = null === (Dm = Hm.body) || void 0 === Dm ? void 0 : Dm.getReader();
          if (!dm) return !1;
          for (;;) {
            const {
              done: mm
            } = await dm.read();
            if (mm) return !0;
            xm()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dm), Hm.removeEventListener("abort", Am)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);