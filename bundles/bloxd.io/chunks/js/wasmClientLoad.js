export const id = 83;
export const ids = [83];
export const modules = {
  39037: (ii, ui, Ui) => {
    async function ei(ii) {
      const ui = await fetch(ii, {
        priority: "low"
      });
      if (!ui.ok) throw new Error(`Fetching ${ii} failed: HTTP ${ui.status}`);
      const Ui = ui.body.getReader();
      for (; !(await Ui.read()).done;);
    }
    Ui.d(ui, {
      c: () => ei
    })
  },
  44004: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      prefetchWasmClient: () => ji,
      probeWebgl2AheadOfJoin: () => Xi.U,
      startJoinLoad: () => qi,
      startLoadAheadOfJoin: () => ri
    });
    var ei = Ui(3390),
      Ri = Ui(44058),
      Wi = Ui(1449),
      mi = Ui(44040),
      li = Ui(44012),
      Gi = Ui(1612),
      Ii = Ui(41759),
      vi = (Ui(41891), Ui(44031)),
      Si = Ui(42240),
      Pi = Ui(39037),
      Di = Ui(3144),
      Zi = Ui(3053),
      Xi = Ui(41756),
      Qi = Ui(44055),
      zi = Ui(41730);
    const Yi = "[bloxd-wasm-client]";
    let di = null,
      si = null,
      Oi = null,
      ti = null,
      Ti = null;

    function qi() {
      return ti ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ii = await (0, Xi.Q)();
        if (null === ii) return;
        if ((0, Ii.G)(ii)) return (0, Xi.V)("none"), void gi("none");
        (0, Xi.V)(ii.backend);
        const ui = await ii.load();
        gi(ui.name);
        const Ui = "unloaded" === (0, ei.u)();
        if (Ui && (0, Xi.r)(), !await (0, Qi.e)(ui)) return void console.warn(`${Yi} the join's early wasm load failed: the boot loads the client itself`);
        if (!Ui) return;
        const Wi = (0, Ri.k)(ui.name);
        void 0 !== Wi ? (0, Gi.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Wi.ms)
        }, {
          path: Wi.path,
          build: ui.name
        }) : console.warn(`${Yi} the join's wasm load left no record of how it compiled ${ui.name}`)
      })().catch((ii => {
        console.warn(`${Yi} the join's early wasm load did not start: the boot loads the client itself`, ii)
      })), ti
    }

    function gi(ii) {
      null !== Ti && (0, Gi.logClientMeasurement)("wasm_compile_ahead", {
        hit: Ti.name === ii ? 1 : 0
      }, {
        guessed: Ti.name,
        loaded: ii,
        basis: Ti.first ? "first" : "recorded"
      })
    }

    function ri() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Oi) {
        var ui;
        const Ui = performance.now();
        (0, Si.b)({
          step: "start"
        });
        const ei = null !== (ui = ii.joinStarted) && void 0 !== ui ? ui : () => !1;
        let mi, li;
        if ((0, Wi.c)()) {
          let ui = () => {};
          const Ui = new Promise((ii => {
            ui = ii
          }));
          mi = ki(ei, "high", ui), li = Promise.race([Ui, mi]).then((() => ji(ii)))
        } else mi = ki(ei, "low"), li = ji(ii);
        Oi = Promise.all([li, mi]).then((ii => {
          let [ui, ei] = ii;
          (0, Si.b)({
            step: "finish",
            compile: ei,
            files: ui,
            ahead: (0, Ri.i)(),
            tookMs: performance.now() - Ui
          })
        }))
      }
      return Oi
    }

    function ki(ii, ui, Ui) {
      return si ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Di.i)()) return "ios_low_memory";
        const Wi = !(0, Xi.h)(),
          mi = await (0, Xi.o)();
        return null === mi ? "no_build" : ii() ? "join_first" : "unloaded" !== (0, ei.u)() ? "load_started" : (Ti = {
          name: mi.name,
          first: Wi
        }, await (0, Ri.e)([mi, li.f], ui, Ui), mi.name)
      })().catch((ii => (console.warn(`${Yi} the compile ahead of the join did not start: the join loads the client itself`, ii), "failed"))), si
    }

    function ji() {
      let {
        joinStarted: ii = () => !1,
        language: ui = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return di ??= async function(ii, ui) {
        const Ui = await async function(ii) {
          if (ii()) return "join_first";
          let ui;
          try {
            var Ui;
            const ii = await fetch((0, Zi.f)("static/js/4rici8.wasmJoinFiles.json"), {
              ...Zi.e,
              priority: "low"
            });
            if (ii.ok && /\bno-store\b/.test(null !== (Ui = ii.headers.get("Cache-Control")) && void 0 !== Ui ? Ui : "")) return "no_store";
            ui = await (0, Zi.h)(ii)
          } catch (Ri) {
            return console.warn(`${Yi} the join's chunk list did not load: the join downloads its chunks itself`, Ri), ii() ? "join_first" : "list_failed"
          }
          if (ii()) return "join_first";
          const ei = document.createElement("link").relList.supports("prefetch");
          for (const Wi of ui) {
            const ii = (0, Zi.f)(Wi);
            ei ? ni(ii) : (0, Pi.c)(ii).catch((ui => {
              console.warn(`${Yi} prefetching ${ii} failed`, ui)
            }))
          }
          return "done"
        }(ii);
        if ("done" !== Ui && "list_failed" !== Ui) return Ui;
        const ei = [(0, Pi.c)((0, zi.c)())];
        (0, zi.b)(ui) && ei.push((0, Pi.c)((0, zi.e)()));
        "undefined" !== typeof WebAssembly && ((0, vi.c)(), ei.push((0, mi.f)(li.b)));
        return await Promise.all(ei), Ui
      }(ii, ui).catch((ii => (console.warn(`${Yi} the prefetch failed: the join downloads the client itself`, ii), "failed"))), di
    }

    function ni(ii) {
      const ui = document.createElement("link");
      ui.rel = "prefetch", ui.href = ii, ii.endsWith(".js") && (ui.crossOrigin = "anonymous"), document.head.appendChild(ui)
    }
  },
  42240: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(1612);

    function Ri(ii) {
      const ui = Math.round(performance.now());
      if ("finish" === ii.step) {
        const {
          tookMs: Ui,
          ...Ri
        } = ii;
        (0, ei.logClientMeasurement)("wasm_load_ahead", {
          ms: ui,
          took: Math.round(Ui)
        }, Ri)
      } else(0, ei.logClientMeasurement)("wasm_load_ahead", {
        ms: ui
      }, ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);