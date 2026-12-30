export const id = 84;
export const ids = [84];
export const modules = {
  14371: (KK, wK, iK) => {
    async function pK(KK) {
      const wK = await fetch(KK, {
        priority: "low"
      });
      if (!wK.ok) throw new Error(`Fetching ${KK} failed: HTTP ${wK.status}`);
      const iK = wK.body.getReader();
      for (; !(await iK.read()).done;);
    }
    iK.d(wK, {
      d: () => pK
    })
  },
  44496: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      prefetchWasmClient: () => bK,
      probeWebgl2AheadOfJoin: () => tK.W,
      startJoinLoad: () => LK,
      startLoadAheadOfJoin: () => hK
    });
    var pK = iK(4146),
      aK = iK(44559),
      AK = iK(1478),
      XK = iK(44533),
      VK = iK(44505),
      rK = iK(1625),
      QK = iK(42202),
      WK = (iK(42343), iK(44528)),
      UK = iK(42700),
      vK = iK(14371),
      sK = iK(3299),
      jK = iK(3189),
      tK = iK(42197),
      RK = iK(44551),
      cK = iK(42168);
    const PK = "[bloxd-wasm-client]";
    let uK = null,
      YK = null,
      qK = null,
      gK = null,
      IK = null;

    function LK() {
      return gK ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const KK = await (0, tK.S)();
        if (null === KK) return;
        if ((0, QK.E)(KK)) return (0, tK.X)("none"), void HK("none");
        (0, tK.X)(KK.backend);
        const wK = await KK.load();
        HK(wK.name);
        const iK = "unloaded" === (0, pK.v)();
        if (iK && (0, tK.o)(), !await (0, RK.e)(wK)) return void console.warn(`${PK} the join's early wasm load failed: the boot loads the client itself`);
        if (!iK) return;
        const AK = (0, aK.m)(wK.name);
        void 0 !== AK ? (0, rK.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(AK.ms)
        }, {
          path: AK.path,
          build: wK.name
        }) : console.warn(`${PK} the join's wasm load left no record of how it compiled ${wK.name}`)
      })().catch((KK => {
        console.warn(`${PK} the join's early wasm load did not start: the boot loads the client itself`, KK)
      })), gK
    }

    function HK(KK) {
      null !== IK && (0, rK.logClientMeasurement)("wasm_compile_ahead", {
        hit: IK.name === KK ? 1 : 0
      }, {
        guessed: IK.name,
        loaded: KK,
        basis: IK.first ? "first" : "recorded"
      })
    }

    function hK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === qK) {
        var wK;
        const iK = performance.now();
        (0, UK.b)({
          step: "start"
        });
        const pK = null !== (wK = KK.joinStarted) && void 0 !== wK ? wK : () => !1;
        let XK, VK;
        if ((0, AK.b)()) {
          let wK = () => {};
          const iK = new Promise((KK => {
            wK = KK
          }));
          XK = NK(pK, "high", wK), VK = Promise.race([iK, XK]).then((() => bK(KK)))
        } else XK = NK(pK, "low"), VK = bK(KK);
        qK = Promise.all([VK, XK]).then((KK => {
          let [wK, pK] = KK;
          (0, UK.b)({
            step: "finish",
            compile: pK,
            files: wK,
            ahead: (0, aK.l)(),
            tookMs: performance.now() - iK
          })
        }))
      }
      return qK
    }

    function NK(KK, wK, iK) {
      return YK ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, sK.j)()) return "ios_low_memory";
        const AK = !(0, tK.e)(),
          XK = await (0, tK.h)();
        return null === XK ? "no_build" : KK() ? "join_first" : "unloaded" !== (0, pK.v)() ? "load_started" : (IK = {
          name: XK.name,
          first: AK
        }, await (0, aK.e)([XK, VK.f], wK, iK), XK.name)
      })().catch((KK => (console.warn(`${PK} the compile ahead of the join did not start: the join loads the client itself`, KK), "failed"))), YK
    }

    function bK() {
      let {
        joinStarted: KK = () => !1,
        language: wK = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return uK ??= async function(KK, wK) {
        const iK = await async function(KK) {
          if (KK()) return "join_first";
          let wK;
          try {
            var iK;
            const KK = await fetch((0, jK.d)("static/js/49qi7v.wasmJoinFiles.json"), {
              ...jK.b,
              priority: "low"
            });
            if (KK.ok && /\bno-store\b/.test(null !== (iK = KK.headers.get("Cache-Control")) && void 0 !== iK ? iK : "")) return "no_store";
            wK = await (0, jK.g)(KK)
          } catch (aK) {
            return console.warn(`${PK} the join's chunk list did not load: the join downloads its chunks itself`, aK), KK() ? "join_first" : "list_failed"
          }
          if (KK()) return "join_first";
          const pK = document.createElement("link").relList.supports("prefetch");
          for (const AK of wK) {
            const KK = (0, jK.d)(AK);
            pK ? CK(KK) : (0, vK.d)(KK).catch((wK => {
              console.warn(`${PK} prefetching ${KK} failed`, wK)
            }))
          }
          return "done"
        }(KK);
        if ("done" !== iK && "list_failed" !== iK) return iK;
        const pK = [(0, vK.d)((0, cK.i)())];
        (0, cK.e)(wK) && pK.push((0, vK.d)((0, cK.k)()));
        "undefined" !== typeof WebAssembly && ((0, WK.e)(), pK.push((0, XK.g)(VK.b)));
        return await Promise.all(pK), iK
      }(KK, wK).catch((KK => (console.warn(`${PK} the prefetch failed: the join downloads the client itself`, KK), "failed"))), uK
    }

    function CK(KK) {
      const wK = document.createElement("link");
      wK.rel = "prefetch", wK.href = KK, KK.endsWith(".js") && (wK.crossOrigin = "anonymous"), document.head.appendChild(wK)
    }
  },
  42700: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(1625);

    function aK(KK) {
      const wK = Math.round(performance.now());
      if ("finish" === KK.step) {
        const {
          tookMs: iK,
          ...aK
        } = KK;
        (0, pK.logClientMeasurement)("wasm_load_ahead", {
          ms: wK,
          took: Math.round(iK)
        }, aK)
      } else(0, pK.logClientMeasurement)("wasm_load_ahead", {
        ms: wK
      }, KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);