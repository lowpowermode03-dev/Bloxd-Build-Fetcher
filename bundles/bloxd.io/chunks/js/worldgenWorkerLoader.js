export const id = 97;
export const ids = [97];
export const modules = {
  55537: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      e: () => XI
    });
    let AI = 0;

    function XI() {
      return AI
    }

    function aI(II) {
      AI++;
      let LI = !1;
      const eI = II.terminate.bind(II);
      return II.terminate = () => {
        LI || (LI = !0, AI--), eI()
      }, II
    }
  },
  41488: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    const AI = {
      wait: function(II) {
        return new Promise((LI => {
          setTimeout(LI, II)
        }))
      },
      stallMs: 2e4
    };
    class XI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI;
        this.url = II, this.options = LI, this.timing = eI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((LI => (this.fetchAbort === II && (this.fetchAbort = null), LI)))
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
      async fetchWithRetries(II) {
        for (let LI = 0;; LI++) {
          const eI = new URL(this.url);
          if (LI > 0 && eI.searchParams.set("cache-bust", `${Date.now()}-${LI}`), await this.fetchWhole(eI, II)) return this.scriptUrl = eI, !0;
          if (LI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** LI), II.aborted) return !1
        }
      }
      async fetchWhole(II, LI) {
        const eI = new AbortController;
        let AI;
        const XI = () => {
            clearTimeout(AI), AI = setTimeout((() => {
              eI.abort()
            }), this.timing.stallMs)
          },
          aI = () => {
            eI.abort()
          };
        LI.addEventListener("abort", aI, {
          once: !0
        }), XI();
        try {
          var KI;
          const LI = await fetch(II, {
            signal: eI.signal
          });
          if (!LI.ok) return !1;
          const AI = null === (KI = LI.body) || void 0 === KI ? void 0 : KI.getReader();
          if (!AI) return !1;
          for (;;) {
            const {
              done: II
            } = await AI.read();
            if (II) return !0;
            XI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(AI), LI.removeEventListener("abort", aI)
        }
      }
    }
  },
  55528: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      createWorldgenWorker: () => yI,
      prefetchWorldgenWorker: () => fI,
      stopWorldgenWorkerPrefetch: () => GI,
      worldgenWorkerReady: () => SI,
      worldgenWorkerScriptUrl: () => uI
    });
    var AI = eI(55537);
    const XI = new(eI(41488).c)(new URL(eI.p + eI.u(96), eI.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let aI = !1,
      KI = !1;

    function SI() {
      return aI = !0, XI.ready()
    }

    function fI() {
      XI.ready()
    }

    function GI() {
      aI || KI || (KI = !0, XI.cancel())
    }

    function uI() {
      return XI.href
    }

    function yI() {
      return (0, AI.d)(XI.start())
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);