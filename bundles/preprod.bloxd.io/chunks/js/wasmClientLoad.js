export const id = 82;
export const ids = [82];
export const modules = {
  38994: (VV, GV, FV) => {
    async function kV(VV) {
      const GV = await fetch(VV, {
        priority: "low"
      });
      if (!GV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${GV.status}`);
      const FV = GV.body.getReader();
      for (; !(await FV.read()).done;);
    }
    FV.d(GV, {
      c: () => kV
    })
  },
  44034: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      prefetchWasmClient: () => aV,
      probeWebgl2AheadOfJoin: () => RV.ab,
      startJoinLoad: () => AV,
      startLoadAheadOfJoin: () => cV
    });
    var kV = FV(3374),
      iV = FV(44090),
      lV = FV(1540),
      fV = FV(44064),
      KV = FV(44042),
      yV = FV(1699),
      IV = FV(41648),
      dV = (FV(41788), FV(44061)),
      XV = FV(42140),
      MV = FV(38994),
      LV = FV(3151),
      jV = FV(3047),
      RV = FV(41639),
      eV = FV(44086),
      gV = FV(41610);
    const YV = "[bloxd-wasm-client]";
    let wV = null,
      oV = null,
      OV = null,
      tV = null,
      qV = null;

    function AV() {
      return tV ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const VV = await (0, RV._)();
        if (null === VV) return;
        if ((0, IV.A)(VV)) return (0, RV.bb)("none"), void TV("none");
        (0, RV.bb)(VV.backend);
        const GV = await VV.load();
        TV(GV.name);
        const FV = "unloaded" === (0, kV.B)();
        if (FV && (0, RV.w)(), !await (0, eV.b)(GV)) return void console.warn(`${YV} the join's early wasm load failed: the boot loads the client itself`);
        if (!FV) return;
        const lV = (0, iV.n)(GV.name);
        void 0 !== lV ? (0, yV.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(lV.ms)
        }, {
          path: lV.path,
          build: GV.name
        }) : console.warn(`${YV} the join's wasm load left no record of how it compiled ${GV.name}`)
      })().catch((VV => {
        console.warn(`${YV} the join's early wasm load did not start: the boot loads the client itself`, VV)
      })), tV
    }

    function TV(VV) {
      null !== qV && (0, yV.logClientMeasurement)("wasm_compile_ahead", {
        hit: qV.name === VV ? 1 : 0
      }, {
        guessed: qV.name,
        loaded: VV,
        basis: qV.first ? "first" : "recorded"
      })
    }

    function cV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === OV) {
        var GV;
        const FV = performance.now();
        (0, XV.c)({
          step: "start"
        });
        const kV = null !== (GV = VV.joinStarted) && void 0 !== GV ? GV : () => !1;
        let fV, KV;
        if ((0, lV.b)()) {
          let GV = () => {};
          const FV = new Promise((VV => {
            GV = VV
          }));
          fV = pV(kV, "high", GV), KV = Promise.race([FV, fV]).then((() => aV(VV)))
        } else fV = pV(kV, "low"), KV = aV(VV);
        OV = Promise.all([KV, fV]).then((VV => {
          let [GV, kV] = VV;
          (0, XV.c)({
            step: "finish",
            compile: kV,
            files: GV,
            ahead: (0, iV.k)(),
            tookMs: performance.now() - FV
          })
        }))
      }
      return OV
    }

    function pV(VV, GV, FV) {
      return oV ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, LV.h)()) return "ios_low_memory";
        const lV = !(0, RV.k)(),
          fV = await (0, RV.p)();
        return null === fV ? "no_build" : VV() ? "join_first" : "unloaded" !== (0, kV.B)() ? "load_started" : (qV = {
          name: fV.name,
          first: lV
        }, await (0, iV.h)([fV, KV.f], GV, FV), fV.name)
      })().catch((VV => (console.warn(`${YV} the compile ahead of the join did not start: the join loads the client itself`, VV), "failed"))), oV
    }

    function aV() {
      let {
        joinStarted: VV = () => !1,
        language: GV = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return wV ??= async function(VV, GV) {
        const FV = await async function(VV) {
          if (VV()) return "join_first";
          let GV;
          try {
            var FV;
            const VV = await fetch((0, jV.f)("static/js/teh2lt.wasmJoinFiles.json"), {
              ...jV.c,
              priority: "low"
            });
            if (VV.ok && /\bno-store\b/.test(null !== (FV = VV.headers.get("Cache-Control")) && void 0 !== FV ? FV : "")) return "no_store";
            GV = await (0, jV.h)(VV)
          } catch (iV) {
            return console.warn(`${YV} the join's chunk list did not load: the join downloads its chunks itself`, iV), VV() ? "join_first" : "list_failed"
          }
          if (VV()) return "join_first";
          const kV = document.createElement("link").relList.supports("prefetch");
          for (const lV of GV) {
            const VV = (0, jV.f)(lV);
            kV ? BV(VV) : (0, MV.c)(VV).catch((GV => {
              console.warn(`${YV} prefetching ${VV} failed`, GV)
            }))
          }
          return "done"
        }(VV);
        if ("done" !== FV && "list_failed" !== FV) return FV;
        const kV = [(0, MV.c)((0, gV.h)())];
        (0, gV.d)(GV) && kV.push((0, MV.c)((0, gV.j)()));
        "undefined" !== typeof WebAssembly && ((0, dV.d)(), kV.push((0, fV.f)(KV.b)));
        return await Promise.all(kV), FV
      }(VV, GV).catch((VV => (console.warn(`${YV} the prefetch failed: the join downloads the client itself`, VV), "failed"))), wV
    }

    function BV(VV) {
      const GV = document.createElement("link");
      GV.rel = "prefetch", GV.href = VV, VV.endsWith(".js") && (GV.crossOrigin = "anonymous"), document.head.appendChild(GV)
    }
  },
  42140: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(1699);

    function iV(VV) {
      const GV = Math.round(performance.now());
      if ("finish" === VV.step) {
        const {
          tookMs: FV,
          ...iV
        } = VV;
        (0, kV.logClientMeasurement)("wasm_load_ahead", {
          ms: GV,
          took: Math.round(FV)
        }, iV)
      } else(0, kV.logClientMeasurement)("wasm_load_ahead", {
        ms: GV
      }, VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);