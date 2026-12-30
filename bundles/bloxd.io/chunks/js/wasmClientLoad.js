export const id = 84;
export const ids = [84];
export const modules = {
  14101: (mm, xm, Qm) => {
    async function am(mm) {
      const xm = await fetch(mm, {
        priority: "low"
      });
      if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
      const Qm = xm.body.getReader();
      for (; !(await Qm.read()).done;);
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  44473: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      prefetchWasmClient: () => dm,
      probeWebgl2AheadOfJoin: () => Vm.T,
      startJoinLoad: () => om,
      startLoadAheadOfJoin: () => Tm
    });
    var am = Qm(4168),
      Xm = Qm(44513),
      Om = Qm(1448),
      nm = Qm(44496),
      gm = Qm(44475),
      Ym = Qm(1595),
      cm = Qm(42137),
      Km = (Qm(42279), Qm(44492)),
      ym = Qm(42633),
      em = Qm(14101),
      Fm = Qm(3265),
      bm = Qm(3148),
      Vm = Qm(42129),
      Dm = Qm(44511),
      um = Qm(42099);
    const Pm = "[bloxd-wasm-client]";
    let tm = null,
      Jm = null,
      Am = null,
      Zm = null,
      km = null;

    function om() {
      return Zm ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const mm = await (0, Vm.Q)();
        if (null === mm) return;
        if ((0, cm.y)(mm)) return (0, Vm.W)("none"), void Sm("none");
        (0, Vm.W)(mm.backend);
        const xm = await mm.load();
        Sm(xm.name);
        const Qm = "unloaded" === (0, am.y)();
        if (Qm && (0, Vm.r)(), !await (0, Dm.c)(xm)) return void console.warn(`${Pm} the join's early wasm load failed: the boot loads the client itself`);
        if (!Qm) return;
        const Om = (0, Xm.m)(xm.name);
        void 0 !== Om ? (0, Ym.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Om.ms)
        }, {
          path: Om.path,
          build: xm.name
        }) : console.warn(`${Pm} the join's wasm load left no record of how it compiled ${xm.name}`)
      })().catch((mm => {
        console.warn(`${Pm} the join's early wasm load did not start: the boot loads the client itself`, mm)
      })), Zm
    }

    function Sm(mm) {
      null !== km && (0, Ym.logClientMeasurement)("wasm_compile_ahead", {
        hit: km.name === mm ? 1 : 0
      }, {
        guessed: km.name,
        loaded: mm,
        basis: km.first ? "first" : "recorded"
      })
    }

    function Tm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Am) {
        var xm;
        const Qm = performance.now();
        (0, ym.d)({
          step: "start"
        });
        const am = null !== (xm = mm.joinStarted) && void 0 !== xm ? xm : () => !1;
        let nm, gm;
        if ((0, Om.d)()) {
          let xm = () => {};
          const Qm = new Promise((mm => {
            xm = mm
          }));
          nm = rm(am, "high", xm), gm = Promise.race([Qm, nm]).then((() => dm(mm)))
        } else nm = rm(am, "low"), gm = dm(mm);
        Am = Promise.all([gm, nm]).then((mm => {
          let [xm, am] = mm;
          (0, ym.d)({
            step: "finish",
            compile: am,
            files: xm,
            ahead: (0, Xm.k)(),
            tookMs: performance.now() - Qm
          })
        }))
      }
      return Am
    }

    function rm(mm, xm, Qm) {
      return Jm ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Fm.i)()) return "ios_low_memory";
        const Om = !(0, Vm.k)(),
          nm = await (0, Vm.n)();
        return null === nm ? "no_build" : mm() ? "join_first" : "unloaded" !== (0, am.y)() ? "load_started" : (km = {
          name: nm.name,
          first: Om
        }, await (0, Xm.e)([nm, gm.g], xm, Qm), nm.name)
      })().catch((mm => (console.warn(`${Pm} the compile ahead of the join did not start: the join loads the client itself`, mm), "failed"))), Jm
    }

    function dm() {
      let {
        joinStarted: mm = () => !1,
        language: xm = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return tm ??= async function(mm, xm) {
        const Qm = await async function(mm) {
          if (mm()) return "join_first";
          let xm;
          try {
            var Qm;
            const mm = await fetch((0, bm.d)("static/js/f61kqq.wasmJoinFiles.json"), {
              ...bm.b,
              priority: "low"
            });
            if (mm.ok && /\bno-store\b/.test(null !== (Qm = mm.headers.get("Cache-Control")) && void 0 !== Qm ? Qm : "")) return "no_store";
            xm = await (0, bm.h)(mm)
          } catch (Xm) {
            return console.warn(`${Pm} the join's chunk list did not load: the join downloads its chunks itself`, Xm), mm() ? "join_first" : "list_failed"
          }
          if (mm()) return "join_first";
          const am = document.createElement("link").relList.supports("prefetch");
          for (const Om of xm) {
            const mm = (0, bm.d)(Om);
            am ? sm(mm) : (0, em.b)(mm).catch((xm => {
              console.warn(`${Pm} prefetching ${mm} failed`, xm)
            }))
          }
          return "done"
        }(mm);
        if ("done" !== Qm && "list_failed" !== Qm) return Qm;
        const am = [(0, em.b)((0, um.h)())];
        (0, um.d)(xm) && am.push((0, em.b)((0, um.i)()));
        "undefined" !== typeof WebAssembly && ((0, Km.g)(), am.push((0, nm.h)(gm.c)));
        return await Promise.all(am), Qm
      }(mm, xm).catch((mm => (console.warn(`${Pm} the prefetch failed: the join downloads the client itself`, mm), "failed"))), tm
    }

    function sm(mm) {
      const xm = document.createElement("link");
      xm.rel = "prefetch", xm.href = mm, mm.endsWith(".js") && (xm.crossOrigin = "anonymous"), document.head.appendChild(xm)
    }
  },
  42633: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(1595);

    function Xm(mm) {
      const xm = Math.round(performance.now());
      if ("finish" === mm.step) {
        const {
          tookMs: Qm,
          ...Xm
        } = mm;
        (0, am.logClientMeasurement)("wasm_load_ahead", {
          ms: xm,
          took: Math.round(Qm)
        }, Xm)
      } else(0, am.logClientMeasurement)("wasm_load_ahead", {
        ms: xm
      }, mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);