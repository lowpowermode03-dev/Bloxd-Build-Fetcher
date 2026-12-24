export const id = 307;
export const ids = [307];
export const modules = {
  44195: (ii, ui, Ui) => {
    function ei(ii) {
      return "string" === typeof ii ? ii : ii.key
    }
    Ui.d(ui, {
      d: () => Ri,
      e: () => ei
    });
    class Ri {
      constructor(ii, ui) {
        this.layout = ui, this.layers = new Map;
        const Ui = ii.split("\n"),
          ei = ui.imagesPerAtlas.reduce(((ii, ui) => ii + ui), 0);
        Ui.length === ei && ui.blockAtlasUrls.length === ui.imagesPerAtlas.length ? Ui.forEach(((ii, ui) => {
          this.layers.set(ii, ui)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Ui.length} texture names for the built atlas's ${ei} layers`)
      }
      cell(ii, ui) {
        const Ui = this.layers.get(ii);
        if (void 0 === Ui) return null;
        const {
          blockAtlasUrls: ei,
          imagesPerAtlas: Ri,
          blockAtlasWidth: Wi
        } = this.layout;
        let mi = 0,
          li = Ui;
        for (; li >= Ri[mi];) li -= Ri[mi], mi++;
        return {
          key: `atlas:${Ui}`,
          sheetUrl: ei[mi],
          top: li * Wi,
          size: Wi,
          fileUrl: ui
        }
      }
    }
  },
  44204: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Zi,
      i: () => Di,
      l: () => vi,
      m: () => Si,
      o: () => Gi,
      p: () => Ii,
      s: () => li
    });
    var ei = Ui(1653),
      Ri = Ui(31);
    const Wi = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function mi() {
      return (0, ei.q)("frame")
    }

    function li(ii, ui) {
      if (!mi()) return ui();
      const Ui = performance.now();
      try {
        return ui()
      } finally {
        const ui = performance.now() - Ui;
        Wi[ii] += ui, Wi.maxMs = Math.max(Wi.maxMs, ui)
      }
    }

    function Gi(ii) {
      mi() && (ii ? Wi.modelPageDraws++ : Wi.pageDraws++)
    }

    function Ii() {
      mi() && Wi.workerDraws++
    }

    function vi() {
      mi() && Wi.workerAskedMs < 0 && (Wi.workerAskedMs = performance.now())
    }

    function Si() {
      mi() && Wi.workerStartedMs < 0 && (Wi.workerStartedMs = performance.now())
    }
    let Pi = null;

    function Di() {
      return Pi
    }

    function Zi() {
      return {
        ...Wi
      }
    }
    Ri.h.subscribe("gameJoined", (() => {
      mi() && (Wi.maxMs = 0, Pi = {
        atJoin: Zi(),
        joinedMs: performance.now()
      })
    }))
  },
  44188: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => xi,
      g: () => ai,
      i: () => ni,
      l: () => Fi,
      m: () => ri,
      p: () => ki,
      t: () => Vi
    });
    var ei = Ui(812),
      Ri = Ui(121);
    const Wi = new(Ui(41611).b)(new URL(Ui.p + Ui.u(2), Ui.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var mi = Ui(1129),
      li = Ui(3047),
      Gi = Ui(44195),
      Ii = Ui(44204);
    const vi = 1e4,
      Si = 3e4,
      Pi = 2e3,
      Di = 1e4;
    let Zi = null,
      Xi = null,
      Qi = null,
      zi = 0,
      Yi = !1,
      di = 0;
    const si = new Map;
    let Oi = null;
    const ti = new Map,
      Ti = new Map,
      qi = new Map,
      gi = new Map;

    function ri(ii) {
      const ui = new Promise(((ui, Ui) => {
        const ei = new Image;
        ei.crossOrigin = "anonymous", ei.fetchPriority = "high", ei.onload = () => {
          ui(ei)
        }, ei.onerror = () => {
          Ui(new Error(`A block icon's texture did not load: ${ii.slice(0,100)}`))
        }, ei.src = ii
      }));
      return (0, li.h)(ui)
    }

    function ki(ii) {
      let ui = gi.get(ii);
      if (void 0 === ui) {
        ui = (0, mi.n)(ri(ii), Di, "the block atlas sheet timed out"), gi.set(ii, ui);
        const Ui = () => {
          gi.delete(ii)
        };
        ui.then(Ui, Ui)
      }
      return ui
    }

    function ji(ii) {
      var ui, Ui;
      Yi || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ii}`), Yi = !0, null === (ui = Zi) || void 0 === ui || ui.terminate(), Zi = null, Xi = null, ti.clear(), qi.clear(), Ti.clear();
      for (const ei of si.values()) ei(null);
      si.clear(), null === (Ui = Oi) || void 0 === Ui || Ui()
    }

    function ni() {
      return null !== Xi
    }

    function Vi() {
      return (0, Ii.l)(), Qi ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === ei.c.ios_icon_worker_v1 && (0, Ri.isWebKit)()) return;
        try {
          Zi = await async function() {
            return await Wi.ready(), Wi.start()
          }()
        } catch (li) {
          return void ji(`did not start (${String(li)})`)
        }
        let ii = () => {};
        const ui = new Promise((ui => {
          ii = ui
        }));
        Zi.onmessage = ui => {
          let {
            data: Ui
          } = ui;
          if ("started" === Ui.type) Xi = Zi, (0, Ii.m)(), ii();
          else if ("failed" === Ui.type) ji(`failed a draw (${Ui.message})`);
          else {
            var ei;
            const ii = si.get(Ui.id);
            ii && ("drawn" === Ui.type && (0, Ii.p)(), ii(Ui), si.delete(Ui.id)), null === (ei = Oi) || void 0 === ei || ei()
          }
        }, Zi.onerror = ui => {
          ui.preventDefault(), ji(`stopped (${ui.message||"its script did not load or run"})`), ii()
        };
        const Ui = `did not start in ${Si/1e3} s`;
        await (0, mi.n)(ui, Si, Ui).catch((() => {
          ji(Ui)
        }))
      }(), Qi
    }

    function Hi() {
      if (null !== Oi || 0 === si.size) return;
      const ii = new Promise((ii => {
          Oi = ii
        })),
        ui = `did not answer in ${vi/1e3} s`;
      (0, mi.n)(ii, vi, ui).then((() => {
        Oi = null, Hi()
      }), (() => {
        Oi = null, ji(ui)
      }))
    }

    function Ei(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ii.postMessage(ui, Ui)
    }

    function fi(ii, ui, Ui) {
      let ei = ii.get(ui);
      return void 0 === ei && (ei = Ui(), ei.catch((() => {
        ii.get(ui) === ei && ii.delete(ui)
      })), ii.set(ui, ei)), ei
    }
    async function Ni(ii, ui, Ui) {
      try {
        const ei = await createImageBitmap(ui);
        Ei(ii, Ui(ei), [ei])
      } catch (ei) {
        ji(`could not take an image (${String(ei)})`)
      }
    }

    function yi(ii, ui) {
      const Ui = (0, Gi.e)(ui);
      return fi(ti, Ui, (async () => {
        if ("string" !== typeof ui) try {
          return void await
          function(ii, ui) {
            let {
              sheetUrl: Ui,
              key: ei,
              top: Ri,
              size: Wi
            } = ui, mi = qi.get(Ui);
            if (void 0 === mi) {
              const ui = [];
              mi = {
                cells: ui,
                sent: Ki(ii, Ui, ui)
              }, qi.set(Ui, mi)
            }
            return mi.cells.push({
              key: ei,
              top: Ri,
              size: Wi
            }), mi.sent
          }(ii, ui)
        } catch {}
        const ei = await ri("string" === typeof ui ? ui : ui.fileUrl);
        await Ni(ii, ei, (ii => ({
          type: "texture",
          key: Ui,
          bitmap: ii
        })))
      }))
    }
    async function Ki(ii, ui, Ui) {
      try {
        const ei = await createImageBitmap(await ki(ui));
        Ei(ii, {
          type: "sheet",
          bitmap: ei,
          cells: Ui
        }, [ei])
      } finally {
        qi.delete(ui)
      }
    }
    async function ci(ii, ui) {
      Vi();
      const Ui = Xi;
      if (null === Ui) return null;
      if (await ii(Ui), Xi !== Ui) return null;
      const ei = await oi(Ui, ui);
      return "drawn" === (null === ei || void 0 === ei ? void 0 : ei.type) ? ei.url : null
    }

    function oi(ii, ui, Ui) {
      const ei = ++di;
      return new Promise((Ri => {
        si.set(ei, Ri), Ei(ii, ui(ei), Ui), Hi()
      }))
    }
    async function Fi(ii, ui, Ui) {
      const ei = Vi();
      if (Yi) return "no_worker";
      if (zi > 0) return "late";
      let Ri = !1;
      const Wi = (async () => {
        var Wi;
        if (null === Xi && await ei, null === Xi || Ri) return "no_worker";
        const mi = ii.slice(),
          li = await oi(Xi, (ii => ({
            type: "levels",
            id: ii,
            png: mi,
            flipY: ui,
            bleed: Ui
          })), [mi.buffer]);
        return "levels" !== (null === li || void 0 === li ? void 0 : li.type) ? "no_worker" : null !== (Wi = li.image) && void 0 !== Wi ? Wi : "unread"
      })();
      try {
        return await (0, mi.n)(Wi, Pi, `no levels in ${Pi/1e3} s`)
      } catch (li) {
        if (!(li instanceof mi.f)) throw li;
        Ri = !0, zi++;
        const ii = () => {
          zi--
        };
        return Wi.then(ii, ii), "late"
      }
    }

    function xi(ii, ui, Ui) {
      return ci((ui => Promise.all([ii.top, ii.left, ii.right].map((ii => yi(ui, ii))))), (ei => {
        const {
          top: Ri,
          left: Wi,
          right: mi,
          itemType: li
        } = ii;
        return {
          type: "draw",
          id: ei,
          top: (0, Gi.e)(Ri),
          left: (0, Gi.e)(Wi),
          right: (0, Gi.e)(mi),
          itemType: li,
          size: ui,
          outlineWidth: Ui
        }
      }))
    }

    function ai(ii, ui, Ui, ei) {
      return ci((Ui => function(ii, ui, Ui) {
        return fi(Ti, ui, (async () => {
          const {
            texture: ei,
            ...Ri
          } = await Ui();
          await Ni(ii, await ri(ei), (ii => ({
            type: "model",
            name: ui,
            bitmap: ii,
            geometry: Ri
          })))
        }))
      }(Ui, ii, ui)), (ui => ({
        type: "drawModel",
        id: ui,
        name: ii,
        size: Ui,
        outlineWidth: ei
      })))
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