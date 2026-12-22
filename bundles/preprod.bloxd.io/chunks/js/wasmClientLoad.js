export const id = 82;
export const ids = [82];
export const modules = {
  38866: (kk, mk, Gk) => {
    async function Qk(kk) {
      const mk = await fetch(kk, {
        priority: "low"
      });
      if (!mk.ok) throw new Error(`Fetching ${kk} failed: HTTP ${mk.status}`);
      const Gk = mk.body.getReader();
      for (; !(await Gk.read()).done;);
    }
    Gk.d(mk, {
      e: () => Qk
    })
  },
  44057: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      prefetchWasmClient: () => vk,
      probeWebgl2AheadOfJoin: () => Xk.W,
      startJoinLoad: () => Lk,
      startLoadAheadOfJoin: () => Ik
    });
    var Qk = Gk(3358),
      hk = Gk(44099),
      ck = Gk(1410),
      xk = Gk(44082),
      Hk = Gk(44061),
      Jk = Gk(1561),
      dk = Gk(41625),
      Zk = (Gk(41752), Gk(44075)),
      jk = Gk(42107),
      Mk = Gk(38866),
      nk = Gk(3121),
      ek = Gk(3015),
      Xk = Gk(41623),
      Uk = Gk(44096),
      gk = Gk(41596);
    const lk = "[bloxd-wasm-client]";
    let pk = null,
      qk = null,
      Ck = null,
      Rk = null,
      Pk = null;

    function Lk() {
      return Rk ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const kk = await (0, Xk.S)();
        if (null === kk) return;
        if ((0, dk.I)(kk)) return (0, Xk.X)("none"), void ik("none");
        (0, Xk.X)(kk.backend);
        const mk = await kk.load();
        ik(mk.name);
        const Gk = "unloaded" === (0, Qk.t)();
        if (Gk && (0, Xk.q)(), !await (0, Uk.d)(mk)) return void console.warn(`${lk} the join's early wasm load failed: the boot loads the client itself`);
        if (!Gk) return;
        const ck = (0, hk.n)(mk.name);
        void 0 !== ck ? (0, Jk.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(ck.ms)
        }, {
          path: ck.path,
          build: mk.name
        }) : console.warn(`${lk} the join's wasm load left no record of how it compiled ${mk.name}`)
      })().catch((kk => {
        console.warn(`${lk} the join's early wasm load did not start: the boot loads the client itself`, kk)
      })), Rk
    }

    function ik(kk) {
      null !== Pk && (0, Jk.logClientMeasurement)("wasm_compile_ahead", {
        hit: Pk.name === kk ? 1 : 0
      }, {
        guessed: Pk.name,
        loaded: kk,
        basis: Pk.first ? "first" : "recorded"
      })
    }

    function Ik() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Ck) {
        var mk;
        const Gk = performance.now();
        (0, jk.e)({
          step: "start"
        });
        const Qk = null !== (mk = kk.joinStarted) && void 0 !== mk ? mk : () => !1;
        let xk, Hk;
        if ((0, ck.c)()) {
          let mk = () => {};
          const Gk = new Promise((kk => {
            mk = kk
          }));
          xk = Tk(Qk, "high", mk), Hk = Promise.race([Gk, xk]).then((() => vk(kk)))
        } else xk = Tk(Qk, "low"), Hk = vk(kk);
        Ck = Promise.all([Hk, xk]).then((kk => {
          let [mk, Qk] = kk;
          (0, jk.e)({
            step: "finish",
            compile: Qk,
            files: mk,
            ahead: (0, hk.m)(),
            tookMs: performance.now() - Gk
          })
        }))
      }
      return Ck
    }

    function Tk(kk, mk, Gk) {
      return qk ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, nk.g)()) return "ios_low_memory";
        const ck = !(0, Xk.e)(),
          xk = await (0, Xk.k)();
        return null === xk ? "no_build" : kk() ? "join_first" : "unloaded" !== (0, Qk.t)() ? "load_started" : (Pk = {
          name: xk.name,
          first: ck
        }, await (0, hk.f)([xk, Hk.g], mk, Gk), xk.name)
      })().catch((kk => (console.warn(`${lk} the compile ahead of the join did not start: the join loads the client itself`, kk), "failed"))), qk
    }

    function vk() {
      let {
        joinStarted: kk = () => !1,
        language: mk = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return pk ??= async function(kk, mk) {
        const Gk = await async function(kk) {
          if (kk()) return "join_first";
          let mk;
          try {
            var Gk;
            const kk = await fetch((0, ek.g)("static/js/n07lhx.wasmJoinFiles.json"), {
              ...ek.c,
              priority: "low"
            });
            if (kk.ok && /\bno-store\b/.test(null !== (Gk = kk.headers.get("Cache-Control")) && void 0 !== Gk ? Gk : "")) return "no_store";
            mk = await (0, ek.h)(kk)
          } catch (hk) {
            return console.warn(`${lk} the join's chunk list did not load: the join downloads its chunks itself`, hk), kk() ? "join_first" : "list_failed"
          }
          if (kk()) return "join_first";
          const Qk = document.createElement("link").relList.supports("prefetch");
          for (const ck of mk) {
            const kk = (0, ek.g)(ck);
            Qk ? Sk(kk) : (0, Mk.e)(kk).catch((mk => {
              console.warn(`${lk} prefetching ${kk} failed`, mk)
            }))
          }
          return "done"
        }(kk);
        if ("done" !== Gk && "list_failed" !== Gk) return Gk;
        const Qk = [(0, Mk.e)((0, gk.i)())];
        (0, gk.e)(mk) && Qk.push((0, Mk.e)((0, gk.m)()));
        "undefined" !== typeof WebAssembly && ((0, Zk.e)(), Qk.push((0, xk.k)(Hk.c)));
        return await Promise.all(Qk), Gk
      }(kk, mk).catch((kk => (console.warn(`${lk} the prefetch failed: the join downloads the client itself`, kk), "failed"))), pk
    }

    function Sk(kk) {
      const mk = document.createElement("link");
      mk.rel = "prefetch", mk.href = kk, kk.endsWith(".js") && (mk.crossOrigin = "anonymous"), document.head.appendChild(mk)
    }
  },
  42107: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(1561);

    function hk(kk) {
      const mk = Math.round(performance.now());
      if ("finish" === kk.step) {
        const {
          tookMs: Gk,
          ...hk
        } = kk;
        (0, Qk.logClientMeasurement)("wasm_load_ahead", {
          ms: mk,
          took: Math.round(Gk)
        }, hk)
      } else(0, Qk.logClientMeasurement)("wasm_load_ahead", {
        ms: mk
      }, kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);