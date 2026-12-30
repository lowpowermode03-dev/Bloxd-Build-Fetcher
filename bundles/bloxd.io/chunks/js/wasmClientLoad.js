export const id = 84;
export const ids = [84];
export const modules = {
  14203: (mm, Hm, Um) => {
    async function dm(mm) {
      const Hm = await fetch(mm, {
        priority: "low"
      });
      if (!Hm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${Hm.status}`);
      const Um = Hm.body.getReader();
      for (; !(await Um.read()).done;);
    }
    Um.d(Hm, {
      c: () => dm
    })
  },
  44817: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      prefetchWasmClient: () => jm,
      probeWebgl2AheadOfJoin: () => Rm.jb,
      startJoinLoad: () => qm,
      startLoadAheadOfJoin: () => Xm
    });
    var dm = Um(4159),
      xm = Um(44873),
      Am = Um(1448),
      Dm = Um(44848),
      Bm = Um(44822),
      Pm = Um(1607),
      Lm = Um(42528),
      Fm = (Um(42682), Um(44843)),
      hm = Um(43052),
      bm = Um(14203),
      am = Um(3289),
      km = Um(3177),
      Rm = Um(42521),
      lm = Um(44866),
      Im = Um(42488);
    const Nm = "[bloxd-wasm-client]";
    let sm = null,
      pm = null,
      Mm = null,
      Km = null,
      Qm = null;

    function qm() {
      return Km ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const mm = await (0, Rm.hb)();
        if (null === mm) return;
        if ((0, Lm.D)(mm)) return (0, Rm.nb)("none"), void cm("none");
        (0, Rm.nb)(mm.backend);
        const Hm = await mm.load();
        cm(Hm.name);
        const Um = "unloaded" === (0, dm.z)();
        if (Um && (0, Rm.w)(), !await (0, lm.e)(Hm)) return void console.warn(`${Nm} the join's early wasm load failed: the boot loads the client itself`);
        if (!Um) return;
        const Am = (0, xm.l)(Hm.name);
        void 0 !== Am ? (0, Pm.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Am.ms)
        }, {
          path: Am.path,
          build: Hm.name
        }) : console.warn(`${Nm} the join's wasm load left no record of how it compiled ${Hm.name}`)
      })().catch((mm => {
        console.warn(`${Nm} the join's early wasm load did not start: the boot loads the client itself`, mm)
      })), Km
    }

    function cm(mm) {
      null !== Qm && (0, Pm.logClientMeasurement)("wasm_compile_ahead", {
        hit: Qm.name === mm ? 1 : 0
      }, {
        guessed: Qm.name,
        loaded: mm,
        basis: Qm.first ? "first" : "recorded"
      })
    }

    function Xm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Mm) {
        var Hm;
        const Um = performance.now();
        (0, hm.b)({
          step: "start"
        });
        const dm = null !== (Hm = mm.joinStarted) && void 0 !== Hm ? Hm : () => !1;
        let Dm, Bm;
        if ((0, Am.d)()) {
          let Hm = () => {};
          const Um = new Promise((mm => {
            Hm = mm
          }));
          Dm = tm(dm, "high", Hm), Bm = Promise.race([Um, Dm]).then((() => jm(mm)))
        } else Dm = tm(dm, "low"), Bm = jm(mm);
        Mm = Promise.all([Bm, Dm]).then((mm => {
          let [Hm, dm] = mm;
          (0, hm.b)({
            step: "finish",
            compile: dm,
            files: Hm,
            ahead: (0, xm.j)(),
            tookMs: performance.now() - Um
          })
        }))
      }
      return Mm
    }

    function tm(mm, Hm, Um) {
      return pm ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, am.e)()) return "ios_low_memory";
        const Am = !(0, Rm.j)(),
          Dm = await (0, Rm.o)();
        return null === Dm ? "no_build" : mm() ? "join_first" : "unloaded" !== (0, dm.z)() ? "load_started" : (Qm = {
          name: Dm.name,
          first: Am
        }, await (0, xm.g)([Dm, Bm.f], Hm, Um), Dm.name)
      })().catch((mm => (console.warn(`${Nm} the compile ahead of the join did not start: the join loads the client itself`, mm), "failed"))), pm
    }

    function jm() {
      let {
        joinStarted: mm = () => !1,
        language: Hm = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return sm ??= async function(mm, Hm) {
        const Um = await async function(mm) {
          if (mm()) return "join_first";
          let Hm;
          try {
            var Um;
            const mm = await fetch((0, km.f)("static/js/sc9uua.wasmJoinFiles.json"), {
              ...km.c,
              priority: "low"
            });
            if (mm.ok && /\bno-store\b/.test(null !== (Um = mm.headers.get("Cache-Control")) && void 0 !== Um ? Um : "")) return "no_store";
            Hm = await (0, km.g)(mm)
          } catch (xm) {
            return console.warn(`${Nm} the join's chunk list did not load: the join downloads its chunks itself`, xm), mm() ? "join_first" : "list_failed"
          }
          if (mm()) return "join_first";
          const dm = document.createElement("link").relList.supports("prefetch");
          for (const Am of Hm) {
            const mm = (0, km.f)(Am);
            dm ? Zm(mm) : (0, bm.c)(mm).catch((Hm => {
              console.warn(`${Nm} prefetching ${mm} failed`, Hm)
            }))
          }
          return "done"
        }(mm);
        if ("done" !== Um && "list_failed" !== Um) return Um;
        const dm = [(0, bm.c)((0, Im.h)())];
        (0, Im.e)(Hm) && dm.push((0, bm.c)((0, Im.l)()));
        "undefined" !== typeof WebAssembly && ((0, Fm.h)(), dm.push((0, Dm.h)(Bm.d)));
        return await Promise.all(dm), Um
      }(mm, Hm).catch((mm => (console.warn(`${Nm} the prefetch failed: the join downloads the client itself`, mm), "failed"))), sm
    }

    function Zm(mm) {
      const Hm = document.createElement("link");
      Hm.rel = "prefetch", Hm.href = mm, mm.endsWith(".js") && (Hm.crossOrigin = "anonymous"), document.head.appendChild(Hm)
    }
  },
  43052: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(1607);

    function xm(mm) {
      const Hm = Math.round(performance.now());
      if ("finish" === mm.step) {
        const {
          tookMs: Um,
          ...xm
        } = mm;
        (0, dm.logClientMeasurement)("wasm_load_ahead", {
          ms: Hm,
          took: Math.round(Um)
        }, xm)
      } else(0, dm.logClientMeasurement)("wasm_load_ahead", {
        ms: Hm
      }, mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);