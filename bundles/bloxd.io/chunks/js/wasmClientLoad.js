export const id = 84;
export const ids = [84];
export const modules = {
  44766: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      prefetchWasmClient: () => ZC,
      probeWebgl2AheadOfJoin: () => JC.ab,
      startJoinLoad: () => RC,
      startLoadAheadOfJoin: () => bC
    });
    var IC = zC(4226),
      wC = zC(44816),
      cC = zC(1535),
      gC = zC(44789),
      yC = zC(44769),
      kC = zC(1707),
      GC = zC(42475),
      vC = (zC(42606), zC(44783)),
      pC = zC(42999),
      nC = zC(44800),
      MC = zC(1621),
      NC = zC(119),
      iC = zC(3357),
      tC = zC(3236),
      JC = zC(42471),
      fC = zC(44808),
      UC = zC(42447);
    const SC = "[bloxd-wasm-client]";
    let PC = null,
      WC = null,
      VC = null,
      aC = null,
      HC = null;

    function RC() {
      return aC ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const CC = await (0, JC._)();
        if (null === CC) return;
        if ((0, GC.C)(CC)) return (0, JC.bb)("none"), void OC("none");
        (0, JC.bb)(CC.backend);
        const FC = await CC.load();
        OC(FC.name);
        const zC = "unloaded" === (0, IC.r)();
        if (zC && (0, JC.z)(), !await (0, fC.c)(FC)) return void console.warn(`${SC} the join's early wasm load failed: the boot loads the client itself`);
        if (!zC) return;
        const cC = (0, wC.l)(FC.name);
        void 0 !== cC ? (0, kC.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(cC.ms),
          ...void 0 !== cC.aloneMs && {
            alone_ms: Math.round(cC.aloneMs)
          }
        }, {
          path: cC.path,
          build: FC.name,
          fill: nC.b ? "any_cores" : "control"
        }) : console.warn(`${SC} the join's wasm load left no record of how it compiled ${FC.name}`)
      })().catch((CC => {
        console.warn(`${SC} the join's early wasm load did not start: the boot loads the client itself`, CC)
      })), aC
    }

    function OC(CC) {
      null !== HC && (0, kC.logClientMeasurement)("wasm_compile_ahead", {
        hit: HC.name === CC ? 1 : 0
      }, {
        guessed: HC.name,
        loaded: CC,
        basis: HC.first ? "first" : "recorded"
      })
    }

    function bC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === VC) {
        var FC;
        const zC = performance.now();
        (0, pC.b)({
          step: "start"
        });
        const IC = null !== (FC = CC.joinStarted) && void 0 !== FC ? FC : () => !1;
        let gC, yC;
        if ((0, cC.e)()) {
          let FC = () => {};
          const zC = new Promise((CC => {
            FC = CC
          }));
          gC = xC(IC, "high", FC), yC = Promise.race([zC, gC]).then((() => ZC(CC)))
        } else gC = xC(IC, "low"), yC = ZC(CC);
        VC = Promise.all([yC, gC]).then((CC => {
          let [FC, IC] = CC;
          (0, pC.b)({
            step: "finish",
            compile: IC,
            files: FC,
            ahead: (0, wC.k)(),
            tookMs: performance.now() - zC
          })
        }))
      }
      return VC
    }

    function xC(CC, FC, zC) {
      return WC ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, iC.f)()) return "ios_low_memory";
        const cC = !(0, JC.m)(),
          gC = await (0, JC.s)();
        if (null === gC) return "no_build";
        if (CC()) return "join_first";
        if ("unloaded" !== (0, IC.r)()) return "load_started";
        HC = {
          name: gC.name,
          first: cC
        };
        const kC = "desktop" === (0, NC.getPlatformType)();
        return await (0, wC.f)([gC, yC.f], FC, {
          onProgress: zC,
          takeArriving: kC
        }), gC.name
      })().catch((CC => (console.warn(`${SC} the compile ahead of the join did not start: the join loads the client itself`, CC), "failed"))), WC
    }

    function ZC() {
      let {
        joinStarted: CC = () => !1,
        language: FC = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return PC ??= EC(CC, FC).catch((CC => (console.warn(`${SC} the prefetch failed: the join downloads the client itself`, CC), "failed"))), PC
    }
    async function EC(CC, FC) {
      const zC = await QC(CC);
      if ("done" !== zC && "list_failed" !== zC) return zC;
      const IC = [(0, MC.d)((0, UC.e)())];
      return (0, UC.c)(FC) && IC.push((0, MC.d)((0, UC.g)())), "undefined" !== typeof WebAssembly && ((0, vC.i)(), IC.push((0, gC.k)(yC.e))), await Promise.all(IC), zC
    }
    async function QC(CC) {
      if (CC()) return "join_first";
      let FC;
      try {
        var zC;
        const CC = await fetch((0, tC.f)("static/js/uvb2m.wasmJoinFiles.json"), {
          ...tC.d,
          priority: "low"
        });
        if (CC.ok && /\bno-store\b/.test(null !== (zC = CC.headers.get("Cache-Control")) && void 0 !== zC ? zC : "")) return "no_store";
        FC = await (0, tC.h)(CC)
      } catch (wC) {
        return console.warn(`${SC} the join's chunk list did not load: the join downloads its chunks itself`, wC), CC() ? "join_first" : "list_failed"
      }
      if (CC()) return "join_first";
      const IC = document.createElement("link").relList.supports("prefetch");
      for (const cC of FC) {
        const CC = (0, tC.f)(cC);
        IC ? DC(CC) : (0, MC.d)(CC).catch((FC => {
          console.warn(`${SC} prefetching ${CC} failed`, FC)
        }))
      }
      return "done"
    }

    function DC(CC) {
      const FC = document.createElement("link");
      FC.rel = "prefetch", FC.href = CC, CC.endsWith(".js") && (FC.crossOrigin = "anonymous"), document.head.appendChild(FC)
    }
  },
  42999: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(1707);

    function wC(CC) {
      const FC = Math.round(performance.now());
      if ("finish" === CC.step) {
        const {
          tookMs: zC,
          ...wC
        } = CC;
        (0, IC.logClientMeasurement)("wasm_load_ahead", {
          ms: FC,
          took: Math.round(zC)
        }, wC)
      } else(0, IC.logClientMeasurement)("wasm_load_ahead", {
        ms: FC
      }, CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);