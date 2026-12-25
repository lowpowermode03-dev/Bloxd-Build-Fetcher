export const id = 83;
export const ids = [83];
export const modules = {
  39098: (tt, rt, Bt) => {
    async function kt(tt) {
      const rt = await fetch(tt, {
        priority: "low"
      });
      if (!rt.ok) throw new Error(`Fetching ${tt} failed: HTTP ${rt.status}`);
      const Bt = rt.body.getReader();
      for (; !(await Bt.read()).done;);
    }
    Bt.d(rt, {
      c: () => kt
    })
  },
  44073: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      prefetchWasmClient: () => bt,
      probeWebgl2AheadOfJoin: () => it.bb,
      startJoinLoad: () => Ot,
      startLoadAheadOfJoin: () => Pt
    });
    var kt = Bt(3299),
      St = Bt(44115),
      Nt = Bt(1436),
      gt = Bt(44092),
      Lt = Bt(44076),
      Yt = Bt(1595),
      Dt = Bt(41808),
      dt = (Bt(41935), Bt(44089)),
      xt = Bt(42315),
      nt = Bt(39098),
      Ut = Bt(3097),
      Mt = Bt(3006),
      it = Bt(41806),
      Wt = Bt(44113),
      ft = Bt(41778);
    const Kt = "[bloxd-wasm-client]";
    let Zt = null,
      Xt = null,
      Qt = null,
      wt = null,
      ht = null;

    function Ot() {
      return wt ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const tt = await (0, it.ab)();
        if (null === tt) return;
        if ((0, Dt.H)(tt)) return (0, it.db)("none"), void jt("none");
        (0, it.db)(tt.backend);
        const rt = await tt.load();
        jt(rt.name);
        const Bt = "unloaded" === (0, kt.v)();
        if (Bt && (0, it.s)(), !await (0, Wt.e)(rt)) return void console.warn(`${Kt} the join's early wasm load failed: the boot loads the client itself`);
        if (!Bt) return;
        const Nt = (0, St.p)(rt.name);
        void 0 !== Nt ? (0, Yt.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Nt.ms)
        }, {
          path: Nt.path,
          build: rt.name
        }) : console.warn(`${Kt} the join's wasm load left no record of how it compiled ${rt.name}`)
      })().catch((tt => {
        console.warn(`${Kt} the join's early wasm load did not start: the boot loads the client itself`, tt)
      })), wt
    }

    function jt(tt) {
      null !== ht && (0, Yt.logClientMeasurement)("wasm_compile_ahead", {
        hit: ht.name === tt ? 1 : 0
      }, {
        guessed: ht.name,
        loaded: tt,
        basis: ht.first ? "first" : "recorded"
      })
    }

    function Pt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Qt) {
        var rt;
        const Bt = performance.now();
        (0, xt.d)({
          step: "start"
        });
        const kt = null !== (rt = tt.joinStarted) && void 0 !== rt ? rt : () => !1;
        let gt, Lt;
        if ((0, Nt.c)()) {
          let rt = () => {};
          const Bt = new Promise((tt => {
            rt = tt
          }));
          gt = ct(kt, "high", rt), Lt = Promise.race([Bt, gt]).then((() => bt(tt)))
        } else gt = ct(kt, "low"), Lt = bt(tt);
        Qt = Promise.all([Lt, gt]).then((tt => {
          let [rt, kt] = tt;
          (0, xt.d)({
            step: "finish",
            compile: kt,
            files: rt,
            ahead: (0, St.n)(),
            tookMs: performance.now() - Bt
          })
        }))
      }
      return Qt
    }

    function ct(tt, rt, Bt) {
      return Xt ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Ut.e)()) return "ios_low_memory";
        const Nt = !(0, it.i)(),
          gt = await (0, it.m)();
        return null === gt ? "no_build" : tt() ? "join_first" : "unloaded" !== (0, kt.v)() ? "load_started" : (ht = {
          name: gt.name,
          first: Nt
        }, await (0, St.f)([gt, Lt.g], rt, Bt), gt.name)
      })().catch((tt => (console.warn(`${Kt} the compile ahead of the join did not start: the join loads the client itself`, tt), "failed"))), Xt
    }

    function bt() {
      let {
        joinStarted: tt = () => !1,
        language: rt = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Zt ??= async function(tt, rt) {
        const Bt = await async function(tt) {
          if (tt()) return "join_first";
          let rt;
          try {
            var Bt;
            const tt = await fetch((0, Mt.g)("static/js/bh5xp.wasmJoinFiles.json"), {
              ...Mt.c,
              priority: "low"
            });
            if (tt.ok && /\bno-store\b/.test(null !== (Bt = tt.headers.get("Cache-Control")) && void 0 !== Bt ? Bt : "")) return "no_store";
            rt = await (0, Mt.h)(tt)
          } catch (St) {
            return console.warn(`${Kt} the join's chunk list did not load: the join downloads its chunks itself`, St), tt() ? "join_first" : "list_failed"
          }
          if (tt()) return "join_first";
          const kt = document.createElement("link").relList.supports("prefetch");
          for (const Nt of rt) {
            const tt = (0, Mt.g)(Nt);
            kt ? mt(tt) : (0, nt.c)(tt).catch((rt => {
              console.warn(`${Kt} prefetching ${tt} failed`, rt)
            }))
          }
          return "done"
        }(tt);
        if ("done" !== Bt && "list_failed" !== Bt) return Bt;
        const kt = [(0, nt.c)((0, ft.h)())];
        (0, ft.e)(rt) && kt.push((0, nt.c)((0, ft.l)()));
        "undefined" !== typeof WebAssembly && ((0, dt.c)(), kt.push((0, gt.i)(Lt.c)));
        return await Promise.all(kt), Bt
      }(tt, rt).catch((tt => (console.warn(`${Kt} the prefetch failed: the join downloads the client itself`, tt), "failed"))), Zt
    }

    function mt(tt) {
      const rt = document.createElement("link");
      rt.rel = "prefetch", rt.href = tt, tt.endsWith(".js") && (rt.crossOrigin = "anonymous"), document.head.appendChild(rt)
    }
  },
  42315: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    var kt = Bt(1595);

    function St(tt) {
      const rt = Math.round(performance.now());
      if ("finish" === tt.step) {
        const {
          tookMs: Bt,
          ...St
        } = tt;
        (0, kt.logClientMeasurement)("wasm_load_ahead", {
          ms: rt,
          took: Math.round(Bt)
        }, St)
      } else(0, kt.logClientMeasurement)("wasm_load_ahead", {
        ms: rt
      }, tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);