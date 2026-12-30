export const id = 84;
export const ids = [84];
export const modules = {
  14240: (DD, ED, aD) => {
    async function cD(DD) {
      const ED = await fetch(DD, {
        priority: "low"
      });
      if (!ED.ok) throw new Error(`Fetching ${DD} failed: HTTP ${ED.status}`);
      const aD = ED.body.getReader();
      for (; !(await aD.read()).done;);
    }
    aD.d(ED, {
      b: () => cD
    })
  },
  44858: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      prefetchWasmClient: () => KD,
      probeWebgl2AheadOfJoin: () => FD.R,
      startJoinLoad: () => PD,
      startLoadAheadOfJoin: () => GD
    });
    var cD = aD(4146),
      mD = aD(44916),
      kD = aD(1508),
      TD = aD(44896),
      vD = aD(44867),
      nD = aD(1665),
      sD = aD(42506),
      ID = (aD(42637), aD(44887)),
      uD = aD(43006),
      yD = aD(14240),
      SD = aD(3301),
      CD = aD(3192),
      FD = aD(42498),
      jD = aD(44913),
      VD = aD(42479);
    const eD = "[bloxd-wasm-client]";
    let bD = null,
      WD = null,
      wD = null,
      MD = null,
      AD = null;

    function PD() {
      return MD ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const DD = await (0, FD.O)();
        if (null === DD) return;
        if ((0, sD.C)(DD)) return (0, FD.V)("none"), void ND("none");
        (0, FD.V)(DD.backend);
        const ED = await DD.load();
        ND(ED.name);
        const aD = "unloaded" === (0, cD.x)();
        if (aD && (0, FD.l)(), !await (0, jD.c)(ED)) return void console.warn(`${eD} the join's early wasm load failed: the boot loads the client itself`);
        if (!aD) return;
        const kD = (0, mD.l)(ED.name);
        void 0 !== kD ? (0, nD.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(kD.ms)
        }, {
          path: kD.path,
          build: ED.name
        }) : console.warn(`${eD} the join's wasm load left no record of how it compiled ${ED.name}`)
      })().catch((DD => {
        console.warn(`${eD} the join's early wasm load did not start: the boot loads the client itself`, DD)
      })), MD
    }

    function ND(DD) {
      null !== AD && (0, nD.logClientMeasurement)("wasm_compile_ahead", {
        hit: AD.name === DD ? 1 : 0
      }, {
        guessed: AD.name,
        loaded: DD,
        basis: AD.first ? "first" : "recorded"
      })
    }

    function GD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === wD) {
        var ED;
        const aD = performance.now();
        (0, uD.c)({
          step: "start"
        });
        const cD = null !== (ED = DD.joinStarted) && void 0 !== ED ? ED : () => !1;
        let TD, vD;
        if ((0, kD.d)()) {
          let ED = () => {};
          const aD = new Promise((DD => {
            ED = DD
          }));
          TD = tD(cD, "high", ED), vD = Promise.race([aD, TD]).then((() => KD(DD)))
        } else TD = tD(cD, "low"), vD = KD(DD);
        wD = Promise.all([vD, TD]).then((DD => {
          let [ED, cD] = DD;
          (0, uD.c)({
            step: "finish",
            compile: cD,
            files: ED,
            ahead: (0, mD.k)(),
            tookMs: performance.now() - aD
          })
        }))
      }
      return wD
    }

    function tD(DD, ED, aD) {
      return WD ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, SD.j)()) return "ios_low_memory";
        const kD = !(0, FD.d)(),
          TD = await (0, FD.g)();
        return null === TD ? "no_build" : DD() ? "join_first" : "unloaded" !== (0, cD.x)() ? "load_started" : (AD = {
          name: TD.name,
          first: kD
        }, await (0, mD.i)([TD, vD.e], ED, aD), TD.name)
      })().catch((DD => (console.warn(`${eD} the compile ahead of the join did not start: the join loads the client itself`, DD), "failed"))), WD
    }

    function KD() {
      let {
        joinStarted: DD = () => !1,
        language: ED = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return bD ??= async function(DD, ED) {
        const aD = await async function(DD) {
          if (DD()) return "join_first";
          let ED;
          try {
            var aD;
            const DD = await fetch((0, CD.f)("static/js/1snwdh.wasmJoinFiles.json"), {
              ...CD.d,
              priority: "low"
            });
            if (DD.ok && /\bno-store\b/.test(null !== (aD = DD.headers.get("Cache-Control")) && void 0 !== aD ? aD : "")) return "no_store";
            ED = await (0, CD.j)(DD)
          } catch (mD) {
            return console.warn(`${eD} the join's chunk list did not load: the join downloads its chunks itself`, mD), DD() ? "join_first" : "list_failed"
          }
          if (DD()) return "join_first";
          const cD = document.createElement("link").relList.supports("prefetch");
          for (const kD of ED) {
            const DD = (0, CD.f)(kD);
            cD ? HD(DD) : (0, yD.b)(DD).catch((ED => {
              console.warn(`${eD} prefetching ${DD} failed`, ED)
            }))
          }
          return "done"
        }(DD);
        if ("done" !== aD && "list_failed" !== aD) return aD;
        const cD = [(0, yD.b)((0, VD.e)())];
        (0, VD.d)(ED) && cD.push((0, yD.b)((0, VD.h)()));
        "undefined" !== typeof WebAssembly && ((0, ID.f)(), cD.push((0, TD.i)(vD.c)));
        return await Promise.all(cD), aD
      }(DD, ED).catch((DD => (console.warn(`${eD} the prefetch failed: the join downloads the client itself`, DD), "failed"))), bD
    }

    function HD(DD) {
      const ED = document.createElement("link");
      ED.rel = "prefetch", ED.href = DD, DD.endsWith(".js") && (ED.crossOrigin = "anonymous"), document.head.appendChild(ED)
    }
  },
  43006: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(1665);

    function mD(DD) {
      const ED = Math.round(performance.now());
      if ("finish" === DD.step) {
        const {
          tookMs: aD,
          ...mD
        } = DD;
        (0, cD.logClientMeasurement)("wasm_load_ahead", {
          ms: ED,
          took: Math.round(aD)
        }, mD)
      } else(0, cD.logClientMeasurement)("wasm_load_ahead", {
        ms: ED
      }, DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);