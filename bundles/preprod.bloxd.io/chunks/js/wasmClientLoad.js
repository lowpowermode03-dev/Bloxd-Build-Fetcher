export const id = 82;
export const ids = [82];
export const modules = {
  38432: (EE, mE, XE) => {
    async function uE(EE) {
      const mE = await fetch(EE, {
        priority: "low"
      });
      if (!mE.ok) throw new Error(`Fetching ${EE} failed: HTTP ${mE.status}`);
      const XE = mE.body.getReader();
      for (; !(await XE.read()).done;);
    }
    XE.d(mE, {
      d: () => uE
    })
  },
  43604: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      prefetchWasmClient: () => SE,
      probeWebgl2AheadOfJoin: () => eE.$,
      startJoinLoad: () => hE,
      startLoadAheadOfJoin: () => zE
    });
    var uE = XE(3369),
      OE = XE(43671),
      pE = XE(1510),
      lE = XE(43647),
      UE = XE(43613),
      DE = XE(1663),
      qE = XE(41268),
      CE = (XE(41396), XE(43639)),
      IE = XE(41720),
      cE = XE(38432),
      LE = XE(3109),
      ME = XE(3001),
      eE = XE(41261),
      AE = XE(43664),
      PE = XE(41229);
    const oE = "[bloxd-wasm-client]";
    let JE = null,
      TE = null,
      yE = null,
      bE = null,
      HE = null;

    function hE() {
      return bE ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const EE = await (0, eE.Z)();
        if (null === EE) return;
        if ((0, qE.x)(EE)) return (0, eE.bb)("none"), void jE("none");
        (0, eE.bb)(EE.backend);
        const mE = await EE.load();
        jE(mE.name);
        const XE = "unloaded" === (0, uE.y)();
        if (XE && (0, eE.s)(), !await (0, AE.b)(mE)) return void console.warn(`${oE} the join's early wasm load failed: the boot loads the client itself`);
        if (!XE) return;
        const pE = (0, OE.k)(mE.name);
        void 0 !== pE ? (0, DE.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(pE.ms)
        }, {
          path: pE.path,
          build: mE.name
        }) : console.warn(`${oE} the join's wasm load left no record of how it compiled ${mE.name}`)
      })().catch((EE => {
        console.warn(`${oE} the join's early wasm load did not start: the boot loads the client itself`, EE)
      })), bE
    }

    function jE(EE) {
      null !== HE && (0, DE.logClientMeasurement)("wasm_compile_ahead", {
        hit: HE.name === EE ? 1 : 0
      }, {
        guessed: HE.name,
        loaded: EE,
        basis: HE.first ? "first" : "recorded"
      })
    }

    function zE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === yE) {
        var mE;
        const XE = performance.now();
        (0, IE.d)({
          step: "start"
        });
        const uE = null !== (mE = EE.joinStarted) && void 0 !== mE ? mE : () => !1;
        let lE, UE;
        if ((0, pE.d)()) {
          let mE = () => {};
          const XE = new Promise((EE => {
            mE = EE
          }));
          lE = QE(uE, "high", mE), UE = Promise.race([XE, lE]).then((() => SE(EE)))
        } else lE = QE(uE, "low"), UE = SE(EE);
        yE = Promise.all([UE, lE]).then((EE => {
          let [mE, uE] = EE;
          (0, IE.d)({
            step: "finish",
            compile: uE,
            files: mE,
            ahead: (0, OE.h)(),
            tookMs: performance.now() - XE
          })
        }))
      }
      return yE
    }

    function QE(EE, mE, XE) {
      return TE ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, LE.g)()) return "ios_low_memory";
        const pE = !(0, eE.j)(),
          lE = await (0, eE.o)();
        return null === lE ? "no_build" : EE() ? "join_first" : "unloaded" !== (0, uE.y)() ? "load_started" : (HE = {
          name: lE.name,
          first: pE
        }, await (0, OE.e)([lE, UE.h], mE, XE), lE.name)
      })().catch((EE => (console.warn(`${oE} the compile ahead of the join did not start: the join loads the client itself`, EE), "failed"))), TE
    }

    function SE() {
      let {
        joinStarted: EE = () => !1,
        language: mE = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JE ??= async function(EE, mE) {
        const XE = await async function(EE) {
          if (EE()) return "join_first";
          let mE;
          try {
            var XE;
            const EE = await fetch((0, ME.i)("static/js/6mv4m.wasmJoinFiles.json"), {
              ...ME.e,
              priority: "low"
            });
            if (EE.ok && /\bno-store\b/.test(null !== (XE = EE.headers.get("Cache-Control")) && void 0 !== XE ? XE : "")) return "no_store";
            mE = await (0, ME.l)(EE)
          } catch (OE) {
            return console.warn(`${oE} the join's chunk list did not load: the join downloads its chunks itself`, OE), EE() ? "join_first" : "list_failed"
          }
          if (EE()) return "join_first";
          const uE = document.createElement("link").relList.supports("prefetch");
          for (const pE of mE) {
            const EE = (0, ME.i)(pE);
            uE ? iE(EE) : (0, cE.d)(EE).catch((mE => {
              console.warn(`${oE} prefetching ${EE} failed`, mE)
            }))
          }
          return "done"
        }(EE);
        if ("done" !== XE && "list_failed" !== XE) return XE;
        const uE = [(0, cE.d)((0, PE.f)())];
        (0, PE.b)(mE) && uE.push((0, cE.d)((0, PE.j)()));
        "undefined" !== typeof WebAssembly && ((0, CE.g)(), uE.push((0, lE.j)(UE.d)));
        return await Promise.all(uE), XE
      }(EE, mE).catch((EE => (console.warn(`${oE} the prefetch failed: the join downloads the client itself`, EE), "failed"))), JE
    }

    function iE(EE) {
      const mE = document.createElement("link");
      mE.rel = "prefetch", mE.href = EE, EE.endsWith(".js") && (mE.crossOrigin = "anonymous"), document.head.appendChild(mE)
    }
  },
  41720: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(1663);

    function OE(EE) {
      const mE = Math.round(performance.now());
      if ("finish" === EE.step) {
        const {
          tookMs: XE,
          ...OE
        } = EE;
        (0, uE.logClientMeasurement)("wasm_load_ahead", {
          ms: mE,
          took: Math.round(XE)
        }, OE)
      } else(0, uE.logClientMeasurement)("wasm_load_ahead", {
        ms: mE
      }, EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);