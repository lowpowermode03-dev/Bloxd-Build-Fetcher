export const id = 97;
export const ids = [97];
export const modules = {
  54846: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      f: () => OE
    });
    let uE = 0;

    function OE() {
      return uE
    }

    function pE(EE) {
      uE++;
      let mE = !1;
      const XE = EE.terminate.bind(EE);
      return EE.terminate = () => {
        mE || (mE = !0, uE--), XE()
      }, EE
    }
  },
  41141: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    const uE = {
      wait: function(EE) {
        return new Promise((mE => {
          setTimeout(mE, EE)
        }))
      },
      stallMs: 2e4
    };
    class OE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE;
        this.url = EE, this.options = mE, this.timing = XE, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = EE
      }
      ready() {
        if (null === this.fetched) {
          const EE = new AbortController;
          this.fetchAbort = EE, this.fetched = this.fetchWithRetries(EE.signal).then((mE => (this.fetchAbort === EE && (this.fetchAbort = null), mE)))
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
      async fetchWithRetries(EE) {
        for (let mE = 0;; mE++) {
          const XE = new URL(this.url);
          if (mE > 0 && XE.searchParams.set("cache-bust", `${Date.now()}-${mE}`), await this.fetchWhole(XE, EE)) return this.scriptUrl = XE, !0;
          if (mE >= 3 || EE.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** mE), EE.aborted) return !1
        }
      }
      async fetchWhole(EE, mE) {
        const XE = new AbortController;
        let uE;
        const OE = () => {
            clearTimeout(uE), uE = setTimeout((() => {
              XE.abort()
            }), this.timing.stallMs)
          },
          pE = () => {
            XE.abort()
          };
        mE.addEventListener("abort", pE, {
          once: !0
        }), OE();
        try {
          var lE;
          const mE = await fetch(EE, {
            signal: XE.signal
          });
          if (!mE.ok) return !1;
          const uE = null === (lE = mE.body) || void 0 === lE ? void 0 : lE.getReader();
          if (!uE) return !1;
          for (;;) {
            const {
              done: EE
            } = await uE.read();
            if (EE) return !0;
            OE()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(uE), mE.removeEventListener("abort", pE)
        }
      }
    }
  },
  54843: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      createWorldgenWorker: () => IE,
      prefetchWorldgenWorker: () => DE,
      stopWorldgenWorkerPrefetch: () => qE,
      worldgenWorkerReady: () => UE,
      worldgenWorkerScriptUrl: () => CE
    });
    var uE = XE(54846);
    const OE = new(XE(41141).c)(new URL(XE.p + XE.u(96), XE.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let pE = !1,
      lE = !1;

    function UE() {
      return pE = !0, OE.ready()
    }

    function DE() {
      OE.ready()
    }

    function qE() {
      pE || lE || (lE = !0, OE.cancel())
    }

    function CE() {
      return OE.href
    }

    function IE() {
      return (0, uE.c)(OE.start())
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);