export const id = 97;
export const ids = [97];
export const modules = {
  41513: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = {
      wait: function(VV) {
        return new Promise((GV => {
          setTimeout(GV, VV)
        }))
      },
      stallMs: 2e4
    };
    class iV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV;
        this.url = VV, this.options = GV, this.timing = FV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((GV => (this.fetchAbort === VV && (this.fetchAbort = null), GV)))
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
      async fetchWithRetries(VV) {
        for (let GV = 0;; GV++) {
          const FV = new URL(this.url);
          if (GV > 0 && FV.searchParams.set("cache-bust", `${Date.now()}-${GV}`), await this.fetchWhole(FV, VV)) return this.scriptUrl = FV, !0;
          if (GV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** GV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, GV) {
        const FV = new AbortController;
        let kV;
        const iV = () => {
            clearTimeout(kV), kV = setTimeout((() => {
              FV.abort()
            }), this.timing.stallMs)
          },
          lV = () => {
            FV.abort()
          };
        GV.addEventListener("abort", lV, {
          once: !0
        }), iV();
        try {
          var fV;
          const GV = await fetch(VV, {
            signal: FV.signal
          });
          if (!GV.ok) return !1;
          const kV = null === (fV = GV.body) || void 0 === fV ? void 0 : fV.getReader();
          if (!kV) return !1;
          for (;;) {
            const {
              done: VV
            } = await kV.read();
            if (VV) return !0;
            iV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kV), GV.removeEventListener("abort", lV)
        }
      }
    }
  },
  55282: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      createWorldgenWorker: () => dV,
      prefetchWorldgenWorker: () => KV,
      stopWorldgenWorkerPrefetch: () => yV,
      worldgenWorkerReady: () => fV,
      worldgenWorkerScriptUrl: () => IV
    });
    const kV = new(FV(41513).d)(new URL(FV.p + FV.u(96), FV.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let iV = !1,
      lV = !1;

    function fV() {
      return iV = !0, kV.ready()
    }

    function KV() {
      kV.ready()
    }

    function yV() {
      iV || lV || (lV = !0, kV.cancel())
    }

    function IV() {
      return kV.href
    }

    function dV() {
      return kV.start()
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);