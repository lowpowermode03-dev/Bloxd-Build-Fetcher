export const id = 97;
export const ids = [97];
export const modules = {
  55403: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      i: () => hk
    });
    let Qk = 0;

    function hk() {
      return Qk
    }

    function ck(kk) {
      Qk++;
      let mk = !1;
      const Gk = kk.terminate.bind(kk);
      return kk.terminate = () => {
        mk || (mk = !0, Qk--), Gk()
      }, kk
    }
  },
  41477: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    const Qk = {
      wait: function(kk) {
        return new Promise((mk => {
          setTimeout(mk, kk)
        }))
      },
      stallMs: 2e4
    };
    class hk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk;
        this.url = kk, this.options = mk, this.timing = Gk, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((mk => (this.fetchAbort === kk && (this.fetchAbort = null), mk)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(kk) {
        for (let mk = 0;; mk++) {
          const Gk = new URL(this.url);
          if (mk > 0 && Gk.searchParams.set("cache-bust", `${Date.now()}-${mk}`), await this.fetchWhole(Gk, kk)) return this.scriptUrl = Gk, !0;
          if (mk >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** mk), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, mk) {
        const Gk = new AbortController;
        let Qk;
        const hk = () => {
            clearTimeout(Qk), Qk = setTimeout((() => {
              Gk.abort()
            }), this.timing.stallMs)
          },
          ck = () => {
            Gk.abort()
          };
        mk.addEventListener("abort", ck, {
          once: !0
        }), hk();
        try {
          var xk;
          const mk = await fetch(kk, {
            signal: Gk.signal
          });
          if (!mk.ok) return !1;
          const Qk = null === (xk = mk.body) || void 0 === xk ? void 0 : xk.getReader();
          if (!Qk) return !1;
          for (;;) {
            const {
              done: kk
            } = await Qk.read();
            if (kk) return !0;
            hk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Qk), mk.removeEventListener("abort", ck)
        }
      }
    }
  },
  55400: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      createWorldgenWorker: () => jk,
      prefetchWorldgenWorker: () => Jk,
      stopWorldgenWorkerPrefetch: () => dk,
      worldgenWorkerReady: () => Hk,
      worldgenWorkerScriptUrl: () => Zk
    });
    var Qk = Gk(55403);
    const hk = new(Gk(41477).b)(new URL(Gk.p + Gk.u(96), Gk.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let ck = !1,
      xk = !1;

    function Hk() {
      return ck = !0, hk.ready()
    }

    function Jk() {
      hk.ready()
    }

    function dk() {
      ck || xk || (xk = !0, hk.cancel())
    }

    function Zk() {
      return hk.href
    }

    function jk() {
      return (0, Qk.e)(hk.start())
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);