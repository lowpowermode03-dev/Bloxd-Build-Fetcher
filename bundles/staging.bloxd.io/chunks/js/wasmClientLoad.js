export const id = 84;
export const ids = [84];
export const modules = {
  14108: (ww, dw, xw) => {
    async function sw(ww) {
      const dw = await fetch(ww, {
        priority: "low"
      });
      if (!dw.ok) throw new Error(`Fetching ${ww} failed: HTTP ${dw.status}`);
      const xw = dw.body.getReader();
      for (; !(await xw.read()).done;);
    }
    xw.d(dw, {
      c: () => sw
    })
  },
  44536: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      prefetchWasmClient: () => Tw,
      probeWebgl2AheadOfJoin: () => Yw.gb,
      startJoinLoad: () => Ew,
      startLoadAheadOfJoin: () => Jw
    });
    var sw = xw(4179),
      Kw = xw(44588),
      ow = xw(1547),
      vw = xw(44565),
      Ow = xw(44542),
      Ww = xw(1696),
      Sw = xw(42294),
      Cw = (xw(42423), xw(44558)),
      Hw = xw(42775),
      bw = xw(14108),
      mw = xw(3325),
      Dw = xw(3243),
      Yw = xw(42291),
      tw = xw(44581),
      Mw = xw(42263);
    const nw = "[bloxd-wasm-client]";
    let Vw = null,
      Iw = null,
      Nw = null,
      Pw = null,
      yw = null;

    function Ew() {
      return Pw ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ww = await (0, Yw.db)();
        if (null === ww) return;
        if ((0, Sw.s)(ww)) return (0, Yw.ib)("none"), void fw("none");
        (0, Yw.ib)(ww.backend);
        const dw = await ww.load();
        fw(dw.name);
        const xw = "unloaded" === (0, sw.v)();
        if (xw && (0, Yw.q)(), !await (0, tw.c)(dw)) return void console.warn(`${nw} the join's early wasm load failed: the boot loads the client itself`);
        if (!xw) return;
        const ow = (0, Kw.l)(dw.name);
        void 0 !== ow ? (0, Ww.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(ow.ms)
        }, {
          path: ow.path,
          build: dw.name
        }) : console.warn(`${nw} the join's wasm load left no record of how it compiled ${dw.name}`)
      })().catch((ww => {
        console.warn(`${nw} the join's early wasm load did not start: the boot loads the client itself`, ww)
      })), Pw
    }

    function fw(ww) {
      null !== yw && (0, Ww.logClientMeasurement)("wasm_compile_ahead", {
        hit: yw.name === ww ? 1 : 0
      }, {
        guessed: yw.name,
        loaded: ww,
        basis: yw.first ? "first" : "recorded"
      })
    }

    function Jw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Nw) {
        var dw;
        const xw = performance.now();
        (0, Hw.e)({
          step: "start"
        });
        const sw = null !== (dw = ww.joinStarted) && void 0 !== dw ? dw : () => !1;
        let vw, Ow;
        if ((0, ow.c)()) {
          let dw = () => {};
          const xw = new Promise((ww => {
            dw = ww
          }));
          vw = pw(sw, "high", dw), Ow = Promise.race([xw, vw]).then((() => Tw(ww)))
        } else vw = pw(sw, "low"), Ow = Tw(ww);
        Nw = Promise.all([Ow, vw]).then((ww => {
          let [dw, sw] = ww;
          (0, Hw.e)({
            step: "finish",
            compile: sw,
            files: dw,
            ahead: (0, Kw.h)(),
            tookMs: performance.now() - xw
          })
        }))
      }
      return Nw
    }

    function pw(ww, dw, xw) {
      return Iw ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, mw.h)()) return "ios_low_memory";
        const ow = !(0, Yw.i)(),
          vw = await (0, Yw.m)();
        return null === vw ? "no_build" : ww() ? "join_first" : "unloaded" !== (0, sw.v)() ? "load_started" : (yw = {
          name: vw.name,
          first: ow
        }, await (0, Kw.c)([vw, Ow.e], dw, xw), vw.name)
      })().catch((ww => (console.warn(`${nw} the compile ahead of the join did not start: the join loads the client itself`, ww), "failed"))), Iw
    }

    function Tw() {
      let {
        joinStarted: ww = () => !1,
        language: dw = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Vw ??= async function(ww, dw) {
        const xw = await async function(ww) {
          if (ww()) return "join_first";
          let dw;
          try {
            var xw;
            const ww = await fetch((0, Dw.e)("static/js/damc28.wasmJoinFiles.json"), {
              ...Dw.b,
              priority: "low"
            });
            if (ww.ok && /\bno-store\b/.test(null !== (xw = ww.headers.get("Cache-Control")) && void 0 !== xw ? xw : "")) return "no_store";
            dw = await (0, Dw.f)(ww)
          } catch (Kw) {
            return console.warn(`${nw} the join's chunk list did not load: the join downloads its chunks itself`, Kw), ww() ? "join_first" : "list_failed"
          }
          if (ww()) return "join_first";
          const sw = document.createElement("link").relList.supports("prefetch");
          for (const ow of dw) {
            const ww = (0, Dw.e)(ow);
            sw ? Uw(ww) : (0, bw.c)(ww).catch((dw => {
              console.warn(`${nw} prefetching ${ww} failed`, dw)
            }))
          }
          return "done"
        }(ww);
        if ("done" !== xw && "list_failed" !== xw) return xw;
        const sw = [(0, bw.c)((0, Mw.f)())];
        (0, Mw.b)(dw) && sw.push((0, bw.c)((0, Mw.j)()));
        "undefined" !== typeof WebAssembly && ((0, Cw.h)(), sw.push((0, vw.k)(Ow.c)));
        return await Promise.all(sw), xw
      }(ww, dw).catch((ww => (console.warn(`${nw} the prefetch failed: the join downloads the client itself`, ww), "failed"))), Vw
    }

    function Uw(ww) {
      const dw = document.createElement("link");
      dw.rel = "prefetch", dw.href = ww, ww.endsWith(".js") && (dw.crossOrigin = "anonymous"), document.head.appendChild(dw)
    }
  },
  42775: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(1696);

    function Kw(ww) {
      const dw = Math.round(performance.now());
      if ("finish" === ww.step) {
        const {
          tookMs: xw,
          ...Kw
        } = ww;
        (0, sw.logClientMeasurement)("wasm_load_ahead", {
          ms: dw,
          took: Math.round(xw)
        }, Kw)
      } else(0, sw.logClientMeasurement)("wasm_load_ahead", {
        ms: dw
      }, ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);