export const id = 97;
export const ids = [97];
export const modules = {
  55434: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      h: () => VF
    });
    let EF = 0;

    function VF() {
      return EF
    }

    function UF(FF) {
      EF++;
      let LF = !1;
      const yF = FF.terminate.bind(FF);
      return FF.terminate = () => {
        LF || (LF = !0, EF--), yF()
      }, FF
    }
  },
  41620: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    const EF = {
      wait: function(FF) {
        return new Promise((LF => {
          setTimeout(LF, FF)
        }))
      },
      stallMs: 2e4
    };
    class VF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EF;
        this.url = FF, this.options = LF, this.timing = yF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((LF => (this.fetchAbort === FF && (this.fetchAbort = null), LF)))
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
      async fetchWithRetries(FF) {
        for (let LF = 0;; LF++) {
          const yF = new URL(this.url);
          if (LF > 0 && yF.searchParams.set("cache-bust", `${Date.now()}-${LF}`), await this.fetchWhole(yF, FF)) return this.scriptUrl = yF, !0;
          if (LF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** LF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, LF) {
        const yF = new AbortController;
        let EF;
        const VF = () => {
            clearTimeout(EF), EF = setTimeout((() => {
              yF.abort()
            }), this.timing.stallMs)
          },
          UF = () => {
            yF.abort()
          };
        LF.addEventListener("abort", UF, {
          once: !0
        }), VF();
        try {
          var ZF;
          const LF = await fetch(FF, {
            signal: yF.signal
          });
          if (!LF.ok) return !1;
          const EF = null === (ZF = LF.body) || void 0 === ZF ? void 0 : ZF.getReader();
          if (!EF) return !1;
          for (;;) {
            const {
              done: FF
            } = await EF.read();
            if (FF) return !0;
            VF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(EF), LF.removeEventListener("abort", UF)
        }
      }
    }
  },
  55425: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      createWorldgenWorker: () => rF,
      prefetchWorldgenWorker: () => uF,
      stopWorldgenWorkerPrefetch: () => HF,
      worldgenWorkerReady: () => pF,
      worldgenWorkerScriptUrl: () => NF
    });
    var EF = yF(55434);
    const VF = new(yF(41620).d)(new URL(yF.p + yF.u(96), yF.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let UF = !1,
      ZF = !1;

    function pF() {
      return UF = !0, VF.ready()
    }

    function uF() {
      VF.ready()
    }

    function HF() {
      UF || ZF || (ZF = !0, VF.cancel())
    }

    function NF() {
      return VF.href
    }

    function rF() {
      return (0, EF.e)(VF.start())
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);