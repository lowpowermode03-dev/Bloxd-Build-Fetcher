export const id = 84;
export const ids = [84];
export const modules = {
  45012: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      prefetchWasmClient: () => xU,
      probeWebgl2AheadOfJoin: () => bU.cb,
      startJoinLoad: () => FU,
      startLoadAheadOfJoin: () => IU
    });
    var EU = aU(4231),
      cU = aU(45064),
      XU = aU(1550),
      dU = aU(45033),
      HU = aU(45014),
      sU = aU(1718),
      hU = aU(42720),
      DU = (aU(42877), aU(45028)),
      vU = aU(43260),
      AU = aU(45046),
      nU = aU(1621),
      MU = aU(106),
      KU = aU(3351),
      VU = aU(3253),
      bU = aU(42715),
      CU = aU(45055),
      rU = aU(42682);
    const TU = "[bloxd-wasm-client]";
    let fU = null,
      WU = null,
      qU = null,
      lU = null,
      RU = null;

    function FU() {
      return lU ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const UU = await (0, bU.$)();
        if (null === UU) return;
        if ((0, hU.z)(UU)) return (0, bU.eb)("none"), void PU("none");
        (0, bU.eb)(UU.backend);
        const pU = await UU.load();
        PU(pU.name);
        const aU = "unloaded" === (0, EU.s)();
        if (aU && (0, bU.v)(), !await (0, CU.e)(pU)) return void console.warn(`${TU} the join's early wasm load failed: the boot loads the client itself`);
        if (!aU) return;
        const XU = (0, cU.m)(pU.name);
        void 0 !== XU ? (0, sU.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(XU.ms),
          ...void 0 !== XU.aloneMs && {
            alone_ms: Math.round(XU.aloneMs)
          }
        }, {
          path: XU.path,
          build: pU.name,
          fill: AU.c ? "any_cores" : "control"
        }) : console.warn(`${TU} the join's wasm load left no record of how it compiled ${pU.name}`)
      })().catch((UU => {
        console.warn(`${TU} the join's early wasm load did not start: the boot loads the client itself`, UU)
      })), lU
    }

    function PU(UU) {
      null !== RU && (0, sU.logClientMeasurement)("wasm_compile_ahead", {
        hit: RU.name === UU ? 1 : 0
      }, {
        guessed: RU.name,
        loaded: UU,
        basis: RU.first ? "first" : "recorded"
      })
    }

    function IU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === qU) {
        var pU;
        const aU = performance.now();
        (0, vU.d)({
          step: "start"
        });
        const EU = null !== (pU = UU.joinStarted) && void 0 !== pU ? pU : () => !1;
        let dU, HU;
        if ((0, XU.d)()) {
          let pU = () => {};
          const aU = new Promise((UU => {
            pU = UU
          }));
          dU = ZU(EU, "high", pU), HU = Promise.race([aU, dU]).then((() => xU(UU)))
        } else dU = ZU(EU, "low"), HU = xU(UU);
        qU = Promise.all([HU, dU]).then((UU => {
          let [pU, EU] = UU;
          (0, vU.d)({
            step: "finish",
            compile: EU,
            files: pU,
            ahead: (0, cU.k)(),
            tookMs: performance.now() - aU
          })
        }))
      }
      return qU
    }

    function ZU(UU, pU, aU) {
      return WU ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, KU.j)()) return "ios_low_memory";
        const XU = !(0, bU.l)(),
          dU = await (0, bU.o)();
        if (null === dU) return "no_build";
        if (UU()) return "join_first";
        if ("unloaded" !== (0, EU.s)()) return "load_started";
        RU = {
          name: dU.name,
          first: XU
        };
        const sU = "desktop" === (0, MU.getPlatformType)();
        return await (0, cU.e)([dU, HU.f], pU, {
          onProgress: aU,
          takeArriving: sU
        }), dU.name
      })().catch((UU => (console.warn(`${TU} the compile ahead of the join did not start: the join loads the client itself`, UU), "failed"))), WU
    }

    function xU() {
      let {
        joinStarted: UU = () => !1,
        language: pU = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return fU ??= zU(UU, pU).catch((UU => (console.warn(`${TU} the prefetch failed: the join downloads the client itself`, UU), "failed"))), fU
    }
    async function zU(UU, pU) {
      const aU = await BU(UU);
      if ("done" !== aU && "list_failed" !== aU) return aU;
      const EU = [(0, nU.e)((0, rU.e)())];
      return (0, rU.d)(pU) && EU.push((0, nU.e)((0, rU.h)())), "undefined" !== typeof WebAssembly && ((0, DU.c)(), EU.push((0, dU.h)(HU.d))), await Promise.all(EU), aU
    }
    async function BU(UU) {
      if (UU()) return "join_first";
      let pU;
      try {
        var aU;
        const UU = await fetch((0, VU.f)("static/js/emduab.wasmJoinFiles.json"), {
          ...VU.c,
          priority: "low"
        });
        if (UU.ok && /\bno-store\b/.test(null !== (aU = UU.headers.get("Cache-Control")) && void 0 !== aU ? aU : "")) return "no_store";
        pU = await (0, VU.i)(UU)
      } catch (cU) {
        return console.warn(`${TU} the join's chunk list did not load: the join downloads its chunks itself`, cU), UU() ? "join_first" : "list_failed"
      }
      if (UU()) return "join_first";
      const EU = document.createElement("link").relList.supports("prefetch");
      for (const XU of pU) {
        const UU = (0, VU.f)(XU);
        EU ? uU(UU) : (0, nU.e)(UU).catch((pU => {
          console.warn(`${TU} prefetching ${UU} failed`, pU)
        }))
      }
      return "done"
    }

    function uU(UU) {
      const pU = document.createElement("link");
      pU.rel = "prefetch", pU.href = UU, UU.endsWith(".js") && (pU.crossOrigin = "anonymous"), document.head.appendChild(pU)
    }
  },
  43260: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(1718);

    function cU(UU) {
      const pU = Math.round(performance.now());
      if ("finish" === UU.step) {
        const {
          tookMs: aU,
          ...cU
        } = UU;
        (0, EU.logClientMeasurement)("wasm_load_ahead", {
          ms: pU,
          took: Math.round(aU)
        }, cU)
      } else(0, EU.logClientMeasurement)("wasm_load_ahead", {
        ms: pU
      }, UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);