export const id = 82;
export const ids = [82];
export const modules = {
  39009: (FF, LF, yF) => {
    async function EF(FF) {
      const LF = await fetch(FF, {
        priority: "low"
      });
      if (!LF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${LF.status}`);
      const yF = LF.body.getReader();
      for (; !(await yF.read()).done;);
    }
    yF.d(LF, {
      b: () => EF
    })
  },
  44129: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      prefetchWasmClient: () => XF,
      probeWebgl2AheadOfJoin: () => GF.$,
      startJoinLoad: () => qF,
      startLoadAheadOfJoin: () => fF
    });
    var EF = yF(3363),
      VF = yF(44183),
      UF = yF(1450),
      ZF = yF(44165),
      pF = yF(44138),
      uF = yF(1616),
      HF = yF(41748),
      NF = (yF(41885), yF(44157)),
      rF = yF(42228),
      AF = yF(39009),
      CF = yF(3133),
      JF = yF(3026),
      GF = yF(41740),
      eF = yF(44175),
      bF = yF(41715);
    const vF = "[bloxd-wasm-client]";
    let QF = null,
      MF = null,
      wF = null,
      aF = null,
      RF = null;

    function qF() {
      return aF ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const FF = await (0, GF.Z)();
        if (null === FF) return;
        if ((0, HF.L)(FF)) return (0, GF.ab)("none"), void gF("none");
        (0, GF.ab)(FF.backend);
        const LF = await FF.load();
        gF(LF.name);
        const yF = "unloaded" === (0, EF.x)();
        if (yF && (0, GF.t)(), !await (0, eF.b)(LF)) return void console.warn(`${vF} the join's early wasm load failed: the boot loads the client itself`);
        if (!yF) return;
        const UF = (0, VF.l)(LF.name);
        void 0 !== UF ? (0, uF.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(UF.ms)
        }, {
          path: UF.path,
          build: LF.name
        }) : console.warn(`${vF} the join's wasm load left no record of how it compiled ${LF.name}`)
      })().catch((FF => {
        console.warn(`${vF} the join's early wasm load did not start: the boot loads the client itself`, FF)
      })), aF
    }

    function gF(FF) {
      null !== RF && (0, uF.logClientMeasurement)("wasm_compile_ahead", {
        hit: RF.name === FF ? 1 : 0
      }, {
        guessed: RF.name,
        loaded: FF,
        basis: RF.first ? "first" : "recorded"
      })
    }

    function fF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === wF) {
        var LF;
        const yF = performance.now();
        (0, rF.c)({
          step: "start"
        });
        const EF = null !== (LF = FF.joinStarted) && void 0 !== LF ? LF : () => !1;
        let ZF, pF;
        if ((0, UF.d)()) {
          let LF = () => {};
          const yF = new Promise((FF => {
            LF = FF
          }));
          ZF = tF(EF, "high", LF), pF = Promise.race([yF, ZF]).then((() => XF(FF)))
        } else ZF = tF(EF, "low"), pF = XF(FF);
        wF = Promise.all([pF, ZF]).then((FF => {
          let [LF, EF] = FF;
          (0, rF.c)({
            step: "finish",
            compile: EF,
            files: LF,
            ahead: (0, VF.j)(),
            tookMs: performance.now() - yF
          })
        }))
      }
      return wF
    }

    function tF(FF, LF, yF) {
      return MF ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, CF.g)()) return "ios_low_memory";
        const UF = !(0, GF.f)(),
          ZF = await (0, GF.m)();
        return null === ZF ? "no_build" : FF() ? "join_first" : "unloaded" !== (0, EF.x)() ? "load_started" : (RF = {
          name: ZF.name,
          first: UF
        }, await (0, VF.f)([ZF, pF.e], LF, yF), ZF.name)
      })().catch((FF => (console.warn(`${vF} the compile ahead of the join did not start: the join loads the client itself`, FF), "failed"))), MF
    }

    function XF() {
      let {
        joinStarted: FF = () => !1,
        language: LF = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return QF ??= async function(FF, LF) {
        const yF = await async function(FF) {
          if (FF()) return "join_first";
          let LF;
          try {
            var yF;
            const FF = await fetch((0, JF.e)("static/js/txy4so.wasmJoinFiles.json"), {
              ...JF.d,
              priority: "low"
            });
            if (FF.ok && /\bno-store\b/.test(null !== (yF = FF.headers.get("Cache-Control")) && void 0 !== yF ? yF : "")) return "no_store";
            LF = await (0, JF.g)(FF)
          } catch (VF) {
            return console.warn(`${vF} the join's chunk list did not load: the join downloads its chunks itself`, VF), FF() ? "join_first" : "list_failed"
          }
          if (FF()) return "join_first";
          const EF = document.createElement("link").relList.supports("prefetch");
          for (const UF of LF) {
            const FF = (0, JF.e)(UF);
            EF ? kF(FF) : (0, AF.b)(FF).catch((LF => {
              console.warn(`${vF} prefetching ${FF} failed`, LF)
            }))
          }
          return "done"
        }(FF);
        if ("done" !== yF && "list_failed" !== yF) return yF;
        const EF = [(0, AF.b)((0, bF.e)())];
        (0, bF.d)(LF) && EF.push((0, AF.b)((0, bF.h)()));
        "undefined" !== typeof WebAssembly && ((0, NF.g)(), EF.push((0, ZF.g)(pF.c)));
        return await Promise.all(EF), yF
      }(FF, LF).catch((FF => (console.warn(`${vF} the prefetch failed: the join downloads the client itself`, FF), "failed"))), QF
    }

    function kF(FF) {
      const LF = document.createElement("link");
      LF.rel = "prefetch", LF.href = FF, FF.endsWith(".js") && (LF.crossOrigin = "anonymous"), document.head.appendChild(LF)
    }
  },
  42228: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(1616);

    function VF(FF) {
      const LF = Math.round(performance.now());
      if ("finish" === FF.step) {
        const {
          tookMs: yF,
          ...VF
        } = FF;
        (0, EF.logClientMeasurement)("wasm_load_ahead", {
          ms: LF,
          took: Math.round(yF)
        }, VF)
      } else(0, EF.logClientMeasurement)("wasm_load_ahead", {
        ms: LF
      }, FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);