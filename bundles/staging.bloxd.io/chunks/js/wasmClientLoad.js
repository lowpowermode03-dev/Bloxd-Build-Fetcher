export const id = 84;
export const ids = [84];
export const modules = {
  14125: (hh, bh, Bh) => {
    async function xh(hh) {
      const bh = await fetch(hh, {
        priority: "low"
      });
      if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
      const Bh = bh.body.getReader();
      for (; !(await Bh.read()).done;);
    }
    Bh.d(bh, {
      c: () => xh
    })
  },
  44473: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      prefetchWasmClient: () => dh,
      probeWebgl2AheadOfJoin: () => th.$,
      startJoinLoad: () => Yh,
      startLoadAheadOfJoin: () => Lh
    });
    var xh = Bh(4033),
      Vh = Bh(44525),
      kh = Bh(1445),
      Oh = Bh(44504),
      vh = Bh(44481),
      Zh = Bh(1600),
      Rh = Bh(42209),
      nh = (Bh(42348), Bh(44495)),
      oh = Bh(42730),
      Wh = Bh(14125),
      Th = Bh(3171),
      Hh = Bh(3062),
      th = Bh(42200),
      fh = Bh(44519),
      Xh = Bh(42176);
    const Kh = "[bloxd-wasm-client]";
    let mh = null,
      wh = null,
      lh = null,
      Ch = null,
      ih = null;

    function Yh() {
      return Ch ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const hh = await (0, th.Z)();
        if (null === hh) return;
        if ((0, Rh.y)(hh)) return (0, th.bb)("none"), void Qh("none");
        (0, th.bb)(hh.backend);
        const bh = await hh.load();
        Qh(bh.name);
        const Bh = "unloaded" === (0, xh.s)();
        if (Bh && (0, th.n)(), !await (0, fh.d)(bh)) return void console.warn(`${Kh} the join's early wasm load failed: the boot loads the client itself`);
        if (!Bh) return;
        const kh = (0, Vh.n)(bh.name);
        void 0 !== kh ? (0, Zh.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(kh.ms)
        }, {
          path: kh.path,
          build: bh.name
        }) : console.warn(`${Kh} the join's wasm load left no record of how it compiled ${bh.name}`)
      })().catch((hh => {
        console.warn(`${Kh} the join's early wasm load did not start: the boot loads the client itself`, hh)
      })), Ch
    }

    function Qh(hh) {
      null !== ih && (0, Zh.logClientMeasurement)("wasm_compile_ahead", {
        hit: ih.name === hh ? 1 : 0
      }, {
        guessed: ih.name,
        loaded: hh,
        basis: ih.first ? "first" : "recorded"
      })
    }

    function Lh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === lh) {
        var bh;
        const Bh = performance.now();
        (0, oh.d)({
          step: "start"
        });
        const xh = null !== (bh = hh.joinStarted) && void 0 !== bh ? bh : () => !1;
        let Oh, vh;
        if ((0, kh.b)()) {
          let bh = () => {};
          const Bh = new Promise((hh => {
            bh = hh
          }));
          Oh = ph(xh, "high", bh), vh = Promise.race([Bh, Oh]).then((() => dh(hh)))
        } else Oh = ph(xh, "low"), vh = dh(hh);
        lh = Promise.all([vh, Oh]).then((hh => {
          let [bh, xh] = hh;
          (0, oh.d)({
            step: "finish",
            compile: xh,
            files: bh,
            ahead: (0, Vh.j)(),
            tookMs: performance.now() - Bh
          })
        }))
      }
      return lh
    }

    function ph(hh, bh, Bh) {
      return wh ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Th.j)()) return "ios_low_memory";
        const kh = !(0, th.f)(),
          Oh = await (0, th.k)();
        return null === Oh ? "no_build" : hh() ? "join_first" : "unloaded" !== (0, xh.s)() ? "load_started" : (ih = {
          name: Oh.name,
          first: kh
        }, await (0, Vh.e)([Oh, vh.f], bh, Bh), Oh.name)
      })().catch((hh => (console.warn(`${Kh} the compile ahead of the join did not start: the join loads the client itself`, hh), "failed"))), wh
    }

    function dh() {
      let {
        joinStarted: hh = () => !1,
        language: bh = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return mh ??= async function(hh, bh) {
        const Bh = await async function(hh) {
          if (hh()) return "join_first";
          let bh;
          try {
            var Bh;
            const hh = await fetch((0, Hh.g)("static/js/vzkonn.wasmJoinFiles.json"), {
              ...Hh.d,
              priority: "low"
            });
            if (hh.ok && /\bno-store\b/.test(null !== (Bh = hh.headers.get("Cache-Control")) && void 0 !== Bh ? Bh : "")) return "no_store";
            bh = await (0, Hh.j)(hh)
          } catch (Vh) {
            return console.warn(`${Kh} the join's chunk list did not load: the join downloads its chunks itself`, Vh), hh() ? "join_first" : "list_failed"
          }
          if (hh()) return "join_first";
          const xh = document.createElement("link").relList.supports("prefetch");
          for (const kh of bh) {
            const hh = (0, Hh.g)(kh);
            xh ? Ih(hh) : (0, Wh.c)(hh).catch((bh => {
              console.warn(`${Kh} prefetching ${hh} failed`, bh)
            }))
          }
          return "done"
        }(hh);
        if ("done" !== Bh && "list_failed" !== Bh) return Bh;
        const xh = [(0, Wh.c)((0, Xh.d)())];
        (0, Xh.c)(bh) && xh.push((0, Wh.c)((0, Xh.f)()));
        "undefined" !== typeof WebAssembly && ((0, nh.d)(), xh.push((0, Oh.i)(vh.c)));
        return await Promise.all(xh), Bh
      }(hh, bh).catch((hh => (console.warn(`${Kh} the prefetch failed: the join downloads the client itself`, hh), "failed"))), mh
    }

    function Ih(hh) {
      const bh = document.createElement("link");
      bh.rel = "prefetch", bh.href = hh, hh.endsWith(".js") && (bh.crossOrigin = "anonymous"), document.head.appendChild(bh)
    }
  },
  42730: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(1600);

    function Vh(hh) {
      const bh = Math.round(performance.now());
      if ("finish" === hh.step) {
        const {
          tookMs: Bh,
          ...Vh
        } = hh;
        (0, xh.logClientMeasurement)("wasm_load_ahead", {
          ms: bh,
          took: Math.round(Bh)
        }, Vh)
      } else(0, xh.logClientMeasurement)("wasm_load_ahead", {
        ms: bh
      }, hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);