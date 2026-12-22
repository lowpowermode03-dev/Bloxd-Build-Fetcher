export const id = 82;
export const ids = [82];
export const modules = {
  38930: (II, LI, eI) => {
    async function AI(II) {
      const LI = await fetch(II, {
        priority: "low"
      });
      if (!LI.ok) throw new Error(`Fetching ${II} failed: HTTP ${LI.status}`);
      const eI = LI.body.getReader();
      for (; !(await eI.read()).done;);
    }
    eI.d(LI, {
      d: () => AI
    })
  },
  43991: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      prefetchWasmClient: () => FI,
      probeWebgl2AheadOfJoin: () => cI.Y,
      startJoinLoad: () => mI,
      startLoadAheadOfJoin: () => sI
    });
    var AI = eI(3261),
      XI = eI(44036),
      aI = eI(1425),
      KI = eI(44019),
      SI = eI(43999),
      fI = eI(1584),
      GI = eI(41652),
      uI = (eI(41779), eI(44017)),
      yI = eI(42109),
      TI = eI(38930),
      HI = eI(3058),
      vI = eI(2969),
      cI = eI(41643),
      JI = eI(44033),
      BI = eI(41608);
    const hI = "[bloxd-wasm-client]";
    let pI = null,
      zI = null,
      dI = null,
      CI = null,
      wI = null;

    function mI() {
      return CI ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const II = await (0, cI.U)();
        if (null === II) return;
        if ((0, GI.D)(II)) return (0, cI.ab)("none"), void UI("none");
        (0, cI.ab)(II.backend);
        const LI = await II.load();
        UI(LI.name);
        const eI = "unloaded" === (0, AI.t)();
        if (eI && (0, cI.q)(), !await (0, JI.c)(LI)) return void console.warn(`${hI} the join's early wasm load failed: the boot loads the client itself`);
        if (!eI) return;
        const aI = (0, XI.j)(LI.name);
        void 0 !== aI ? (0, fI.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(aI.ms)
        }, {
          path: aI.path,
          build: LI.name
        }) : console.warn(`${hI} the join's wasm load left no record of how it compiled ${LI.name}`)
      })().catch((II => {
        console.warn(`${hI} the join's early wasm load did not start: the boot loads the client itself`, II)
      })), CI
    }

    function UI(II) {
      null !== wI && (0, fI.logClientMeasurement)("wasm_compile_ahead", {
        hit: wI.name === II ? 1 : 0
      }, {
        guessed: wI.name,
        loaded: II,
        basis: wI.first ? "first" : "recorded"
      })
    }

    function sI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === dI) {
        var LI;
        const eI = performance.now();
        (0, yI.c)({
          step: "start"
        });
        const AI = null !== (LI = II.joinStarted) && void 0 !== LI ? LI : () => !1;
        let KI, SI;
        if ((0, aI.e)()) {
          let LI = () => {};
          const eI = new Promise((II => {
            LI = II
          }));
          KI = WI(AI, "high", LI), SI = Promise.race([eI, KI]).then((() => FI(II)))
        } else KI = WI(AI, "low"), SI = FI(II);
        dI = Promise.all([SI, KI]).then((II => {
          let [LI, AI] = II;
          (0, yI.c)({
            step: "finish",
            compile: AI,
            files: LI,
            ahead: (0, XI.i)(),
            tookMs: performance.now() - eI
          })
        }))
      }
      return dI
    }

    function WI(II, LI, eI) {
      return zI ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, HI.k)()) return "ios_low_memory";
        const aI = !(0, cI.k)(),
          KI = await (0, cI.n)();
        return null === KI ? "no_build" : II() ? "join_first" : "unloaded" !== (0, AI.t)() ? "load_started" : (wI = {
          name: KI.name,
          first: aI
        }, await (0, XI.g)([KI, SI.h], LI, eI), KI.name)
      })().catch((II => (console.warn(`${hI} the compile ahead of the join did not start: the join loads the client itself`, II), "failed"))), zI
    }

    function FI() {
      let {
        joinStarted: II = () => !1,
        language: LI = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return pI ??= async function(II, LI) {
        const eI = await async function(II) {
          if (II()) return "join_first";
          let LI;
          try {
            var eI;
            const II = await fetch((0, vI.f)("static/js/72s1ex.wasmJoinFiles.json"), {
              ...vI.b,
              priority: "low"
            });
            if (II.ok && /\bno-store\b/.test(null !== (eI = II.headers.get("Cache-Control")) && void 0 !== eI ? eI : "")) return "no_store";
            LI = await (0, vI.i)(II)
          } catch (XI) {
            return console.warn(`${hI} the join's chunk list did not load: the join downloads its chunks itself`, XI), II() ? "join_first" : "list_failed"
          }
          if (II()) return "join_first";
          const AI = document.createElement("link").relList.supports("prefetch");
          for (const aI of LI) {
            const II = (0, vI.f)(aI);
            AI ? lI(II) : (0, TI.d)(II).catch((LI => {
              console.warn(`${hI} prefetching ${II} failed`, LI)
            }))
          }
          return "done"
        }(II);
        if ("done" !== eI && "list_failed" !== eI) return eI;
        const AI = [(0, TI.d)((0, BI.g)())];
        (0, BI.c)(LI) && AI.push((0, TI.d)((0, BI.k)()));
        "undefined" !== typeof WebAssembly && ((0, uI.c)(), AI.push((0, KI.g)(SI.e)));
        return await Promise.all(AI), eI
      }(II, LI).catch((II => (console.warn(`${hI} the prefetch failed: the join downloads the client itself`, II), "failed"))), pI
    }

    function lI(II) {
      const LI = document.createElement("link");
      LI.rel = "prefetch", LI.href = II, II.endsWith(".js") && (LI.crossOrigin = "anonymous"), document.head.appendChild(LI)
    }
  },
  42109: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    var AI = eI(1584);

    function XI(II) {
      const LI = Math.round(performance.now());
      if ("finish" === II.step) {
        const {
          tookMs: eI,
          ...XI
        } = II;
        (0, AI.logClientMeasurement)("wasm_load_ahead", {
          ms: LI,
          took: Math.round(eI)
        }, XI)
      } else(0, AI.logClientMeasurement)("wasm_load_ahead", {
        ms: LI
      }, II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);