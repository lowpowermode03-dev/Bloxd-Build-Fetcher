export const id = 289;
export const ids = [289];
export const modules = {
  41600: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ti,
      g: () => qi,
      k: () => ri
    });
    var ei = Ui(41589),
      Ri = Ui(6763),
      Wi = Ui(41607),
      mi = Ui(6772);
    const li = new(Ui(41611).b)(new URL(Ui.p + Ui.u(43), Ui.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Gi = Ui(1129),
      Ii = Ui(121);
    const vi = 3e4,
      Si = 1e4;
    let Pi = null,
      Di = !1,
      Zi = 0;
    const Xi = new Map;
    const Qi = !1;

    function zi() {
      return !Di && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Ii.isWebKit)()
    }

    function Yi(ii) {
      var ui;
      Di || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ii}`), Di = !0, null === (ui = Pi) || void 0 === ui || ui.then((ii => {
        ii.terminate()
      }), (() => {})), Pi = null;
      for (const Ui of Xi.values()) Ui("failed");
      Xi.clear()
    }

    function di() {
      return Pi ??= (async () => {
        const ii = await async function() {
          return await li.ready(), li.start()
        }(), ui = new Promise(((ui, Ui) => {
          ii.onmessage = Ui => {
            var ei;
            let {
              data: Ri
            } = Ui;
            "started" !== Ri.type ? "failed" !== Ri.type ? (null === (ei = Xi.get(Ri.id)) || void 0 === ei || ei(Ri.url), Xi.delete(Ri.id)) : Yi(`failed a picture (${Ri.message})`) : ui(ii)
          }, ii.onerror = ii => {
            ii.preventDefault();
            const ui = ii.message || "its script did not load or run";
            Yi(`stopped (${ui})`), Ui(new Error(ui))
          }
        }));
        return (0, Gi.n)(ui, vi, `did not start in ${vi/1e3} s`).catch((ui => {
          throw ii.terminate(), ui
        }))
      })(), Pi
    }
    const si = 480,
      Oi = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function ti(ii, ui) {
      try {
        performance.measure(ii, {
          start: ui,
          end: performance.now()
        })
      } catch {}
    }

    function Ti(ii) {
      const ui = Math.min(ii.width, Math.round(ii.height * Ri.f));
      return {
        canvas: ii,
        x: Math.round((ii.width - ui) / 2),
        width: ui,
        y: 0,
        height: ii.height
      }
    }

    function qi(ii, ui, Ui, Ri) {
      return new Promise((Wi => {
        let li = !1;
        const vi = Ri => {
          (0, ei.e)((() => {
            if (!ui() || !ii.isConnected) return void Wi();
            const ei = Ti(ii),
              Pi = gi(ei);
            if (null === Pi) return void Wi();
            if ("OS" === Ui.wanted(Pi.height)) return Ui.OS(), void Wi();
            const si = (0, mi.s)(),
              qi = () => {
                Ri > 1 && ui() ? vi(Ri - 1) : Wi()
              },
              ki = ii => {
                const ui = performance.now();
                Ui.taken(ii, Pi.height, si), ti(Oi.keep, ui)
              },
              ji = performance.now(),
              ni = !li && Qi && zi() ? function(ii, ui) {
                const {
                  canvas: Ui,
                  x: ei,
                  width: Ri
                } = ii;
                try {
                  if ((0, Ii.isBlink)()) {
                    const ii = {
                      resizeWidth: ui.width,
                      resizeHeight: ui.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Ui, ei, 0, Ri, Ui.height, ii).then((ii => ({
                      bitmap: ii,
                      crop: {
                        x: 0,
                        width: ii.width
                      }
                    })))
                  }
                  return createImageBitmap(Ui).then((ii => ({
                    bitmap: ii,
                    crop: {
                      x: ei,
                      width: Ri
                    }
                  })))
                } catch {
                  return null
                }
              }(ei, Pi) : null;
            if (null === ni) {
              const ii = ri(ei);
              return ti(Oi.page, ji), null === ii ? void qi() : (ki(ii), void Wi())
            }
            ti(Oi.snapshot, ji);
            (async () => {
              let ii;
              try {
                ii = await ni
              } catch {
                return li = !0, void qi()
              }
              const ui = await async function(ii, ui, Ui, ei) {
                let Ri = null;
                if (!Di) try {
                  Ri = await di()
                } catch (vi) {
                  Yi(`did not start (${String(vi)})`)
                }
                if (null === Ri || Di) return ii.close(), "failed";
                const Wi = ++Zi,
                  mi = new Promise((ii => {
                    Xi.set(Wi, ii)
                  })),
                  li = {
                    type: "picture",
                    id: Wi,
                    bitmap: ii,
                    crop: ui,
                    width: Ui,
                    height: ei
                  };
                try {
                  Ri.postMessage(li, [ii])
                } catch (vi) {
                  return Xi.delete(Wi), ii.close(), Yi(`refused a picture (${String(vi)})`), "failed"
                }
                const Ii = `did not answer in ${Si/1e3} s`;
                return (0, Gi.n)(mi, Si, Ii).catch((() => (Yi(Ii), "failed")))
              }(ii.bitmap, ii.crop, Pi.width, Pi.height).catch((() => "failed"));
              ti(Oi.worker, ji), null !== ui && "failed" !== ui ? (ki(ui), Wi()) : qi()
            })()
          }))
        };
        vi(Ri)
      }))
    }

    function gi(ii) {
      let {
        width: ui,
        height: Ui
      } = ii;
      if (ui <= 0 || Ui <= 0) return null;
      const ei = Math.min(1, si / Ui);
      return {
        width: Math.max(1, Math.round(ui * ei)),
        height: Math.max(1, Math.round(Ui * ei))
      }
    }

    function ri(ii) {
      const ui = gi(ii);
      if (null === ui) return null;
      const {
        canvas: Ui,
        x: ei,
        width: Ri,
        y: mi,
        height: li
      } = ii, Gi = document.createElement("canvas");
      Gi.width = ui.width, Gi.height = ui.height;
      const Ii = Gi.getContext("2d", {
        willReadFrequently: !0
      });
      return Ii ? (Ii.drawImage(Ui, ei, mi, Ri, li, 0, 0, Gi.width, Gi.height), (0, Wi.b)(Ii.getImageData(0, 0, Gi.width, Gi.height).data) ? Gi.toDataURL("image/webp", .85) : null) : null
    }
  },
  41607: (ii, ui, Ui) => {
    function ei(ii) {
      for (let ui = 3; ui < ii.length; ui += 4)
        if (0 !== ii[ui]) return !0;
      return !1
    }
    Ui.d(ui, {
      b: () => ei
    })
  },
  39391: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ii
    });
    var ei = Ui(2067),
      Ri = Ui(4785);

    function Wi(ii) {
      var ui;
      return {
        ...Ri.e.store,
        yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
      }
    }

    function mi(ii, ui) {
      ii instanceof Promise ? ii.then(ui).catch((ii => {
        console.error("Couldn't open the preview", ii)
      })) : ui(ii)
    }
    class li {
      constructor(ii) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, mi(ii, (ii => {
          this.closed ? ii.close() : (this.opened = ii, null !== this.size && ii.resize(this.size.width, this.size.height), null !== this.view && ii.show(this.view))
        }))
      }
      show(ii) {
        var ui;
        this.view = ii, null === (ui = this.opened) || void 0 === ui || ui.show(ii)
      }
      resize(ii, ui) {
        var Ui;
        this.size = {
          width: ii,
          height: ui
        }, null === (Ui = this.opened) || void 0 === Ui || Ui.resize(ii, ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    class Gi {
      constructor(ii) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ii).then((ii => ii.ready)), mi(ii, (ii => {
          if (this.closed) ii.close();
          else {
            this.opened = ii, null !== this.size && ii.resize(...this.size);
            for (const [ui, Ui] of this.cosmetics) ii.setCosmetic(ui, Ui);
            null !== this.armour && ii.setArmour(this.armour), this.still && ii.setStill(!0), this.sceneShown && ii.showScene(!0), this.parked && ii.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ii, ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
      }
      setCosmetic(ii, ui) {
        var Ui;
        this.cosmetics.set(ii, ui), null === (Ui = this.opened) || void 0 === Ui || Ui.setCosmetic(ii, ui)
      }
      setNametag(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setNametag(ii)
      }
      playEmote(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.playEmote(ii)
      }
      setArmour(ii) {
        var ui;
        this.armour = ii, null === (ui = this.opened) || void 0 === ui || ui.setArmour(ii)
      }
      showScene(ii) {
        var ui;
        this.sceneShown = ii, null === (ui = this.opened) || void 0 === ui || ui.showScene(ii)
      }
      setParked(ii) {
        var ui;
        this.parked = ii, null === (ui = this.opened) || void 0 === ui || ui.setParked(ii)
      }
      setStill(ii) {
        var ui;
        this.still = ii, null === (ui = this.opened) || void 0 === ui || ui.setStill(ii)
      }
      setOrbit(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setOrbit(ii)
      }
      resetCamera() {
        var ii;
        null === (ii = this.opened) || void 0 === ii || ii.resetCamera()
      }
      setZoom(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setZoom(ii)
      }
      async untilDrawn(ii) {
        var ui;
        await this.ready, await (null === (ui = this.opened) || void 0 === ui ? void 0 : ui.untilDrawn(ii))
      }
      async untilShown() {
        var ii, ui;
        await this.ready, await (null === (ii = this.opened) || void 0 === ii || null === (ui = ii.untilShown) || void 0 === ui ? void 0 : ui.call(ii))
      }
      drawWaitState() {
        var ii, ui, Ui;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
      }
      cantDraw() {
        var ii, ui, Ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui || null === (Ui = ui.cantDraw) || void 0 === Ui ? void 0 : Ui.call(ui)) && void 0 !== ii && ii
      }
      resize() {
        for (var ii, ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        this.size = Ui, null === (ii = this.opened) || void 0 === ii || ii.resize(...Ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    const Ii = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ii) {
        this.host = ii
      }
      setDefaultHost(ii) {
        this.makeDefault = ii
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
      openMob(ii) {
        return new li(this.current().openMob(ii))
      }
      openPet(ii) {
        return new li(this.current().openPet(ii))
      }
      openMobLineup(ii) {
        return new li(this.current().openMobLineup(ii))
      }
      client() {
        return this.current().client
      }
      openCharacter(ii, ui) {
        return new Gi(this.current().openCharacter(ii, ui))
      }
    }
  },
  39387: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei.c,
      e: () => Wi,
      i: () => ei.e
    });
    var ei = Ui(39391);
    class Ri {
      constructor() {
        this.client = "wasm"
      }
      open(ii) {
        return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
          const ui = ei.e.hostNow();
          if (ui === this) throw new Error("the wasm client's previews set no host");
          return ii(ui)
        }))
      }
      openMob(ii) {
        return this.open((ui => ui.openMob(ii)))
      }
      openPet(ii) {
        return this.open((ui => ui.openPet(ii)))
      }
      openMobLineup(ii) {
        return this.open((ui => ui.openMobLineup(ii)))
      }
      openCharacter(ii, ui) {
        return this.open((Ui => Ui.openCharacter(ii, ui)))
      }
    }

    function Wi(ii) {
      return ei.e.openMobLineup(ii)
    }
    ei.e.setDefaultHost((() => new Ri))
  },
  41589: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => ti,
      E: () => qi,
      e: () => Hi,
      g: () => di,
      i: () => Vi,
      m: () => gi,
      n: () => Oi,
      q: () => Ti,
      r: () => si,
      s: () => Ei,
      t: () => ri,
      x: () => ki
    });
    var ei = Ui(7442);
    const Ri = 30,
      Wi = 4,
      mi = 10,
      li = 5,
      Gi = 3;
    let Ii = 0,
      vi = [],
      Si = !1,
      Pi = !1,
      Di = null,
      Zi = !1,
      Xi = Number.NEGATIVE_INFINITY,
      Qi = [],
      zi = [],
      Yi = [];

    function di() {
      0 === Ii && (Si = !1, Pi = !1, Di = null, Zi = !1), Ii++;
      let ii = !1;
      return () => {
        ii || (ii = !0, Ii--)
      }
    }

    function si() {
      var ii;
      let ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri,
        Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Ii + vi.length === 0 && (Si = !1);
      const ei = {
        fps: ui,
        costAware: null !== (ii = Ui.costAware) && void 0 !== ii && ii
      };
      return ei.costAware && !vi.some(ji) && (zi = []), vi.push(ei), () => {
        const ii = vi.indexOf(ei);
        ii >= 0 && vi.splice(ii, 1)
      }
    }

    function Oi(ii) {
      ii && !Pi && (Pi = !0, Di = performance.now())
    }

    function ti() {
      return Di
    }

    function Ti(ii) {
      Zi = ii
    }

    function qi() {
      return Zi
    }

    function gi(ii) {
      Si = ii
    }

    function ri() {
      return Ii > 0
    }

    function ki(ii) {
      if ((0, ei.b)(ii), Ii + vi.length > 0) {
        const ui = ni() ? zi.length < Gi ? 0 : Math.min(...zi) : 0;
        if (Si || ii - Xi < function(ii, ui) {
            return Math.max(1e3 / ii, mi * ui)
          }(Math.min(Ii > 0 ? Ri : 1 / 0, ...vi.map((ii => ii.fps))), ui) - Wi) return !1
      }
      return Xi = ii, !0
    }

    function ji(ii) {
      return ii.costAware
    }

    function ni() {
      return 0 === Ii && vi.length > 0 && vi.every(ji)
    }

    function Vi() {
      const ii = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Yi.push(ii), () => (Yi = Yi.filter((ui => ui !== ii)), ii)
    }

    function Hi(ii) {
      return Qi.push(ii), () => {
        Qi = Qi.filter((ui => ui !== ii))
      }
    }

    function Ei(ii) {
      ni() && (zi.push(ii), zi.length > li && zi.shift());
      for (const ei of Yi) ei.draws++, ei.costMs += ii, ei.maxMs = Math.max(ei.maxMs, ii);
      if (0 === Qi.length) return;
      const ui = Qi;
      Qi = [];
      for (const ei of ui) try {
        ei()
      } catch (Ui) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ui)
      }
    }
  },
  41611: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    const ei = {
      wait: function(ii) {
        return new Promise((ui => {
          setTimeout(ui, ii)
        }))
      },
      stallMs: 2e4
    };
    class Ri {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei;
        this.url = ii, this.options = ui, this.timing = Ui, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ii
      }
      ready() {
        if (null === this.fetched) {
          const ii = new AbortController;
          this.fetchAbort = ii, this.fetched = this.fetchWithRetries(ii.signal).then((ui => (this.fetchAbort === ii && (this.fetchAbort = null), ui)))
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
      async fetchWithRetries(ii) {
        for (let ui = 0;; ui++) {
          const Ui = new URL(this.url);
          if (ui > 0 && Ui.searchParams.set("cache-bust", `${Date.now()}-${ui}`), await this.fetchWhole(Ui, ii)) return this.scriptUrl = Ui, !0;
          if (ui >= 3 || ii.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ui), ii.aborted) return !1
        }
      }
      async fetchWhole(ii, ui) {
        const Ui = new AbortController;
        let ei;
        const Ri = () => {
            clearTimeout(ei), ei = setTimeout((() => {
              Ui.abort()
            }), this.timing.stallMs)
          },
          Wi = () => {
            Ui.abort()
          };
        ui.addEventListener("abort", Wi, {
          once: !0
        }), Ri();
        try {
          var mi;
          const ui = await fetch(ii, {
            signal: Ui.signal
          });
          if (!ui.ok) return !1;
          const ei = null === (mi = ui.body) || void 0 === mi ? void 0 : mi.getReader();
          if (!ei) return !1;
          for (;;) {
            const {
              done: ii
            } = await ei.read();
            if (ii) return !0;
            Ri()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(ei), ui.removeEventListener("abort", Wi)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);