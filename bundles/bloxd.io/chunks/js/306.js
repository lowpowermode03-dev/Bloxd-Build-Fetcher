export const id = 306;
export const ids = [306];
export const modules = {
  42027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      e: () => aK,
      h: () => AK
    });
    const pK = 1024,
      aK = 1024 * pK;

    function AK(KK) {
      return (KK / aK).toFixed(1)
    }
  },
  42339: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      d: () => WK,
      h: () => XK,
      l: () => aK,
      p: () => VK,
      q: () => QK
    });
    class pK extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aK(KK) {
      return KK instanceof RangeError && /call stack/i.test(KK.message) || KK instanceof Error && "InternalError" === KK.name && /recursion/i.test(KK.message)
    }
    const AK = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function XK(KK) {
      var wK;
      return KK instanceof WebAssembly.RuntimeError || KK instanceof pK || aK(KK) && AK.test(null !== (wK = KK.stack) && void 0 !== wK ? wK : "")
    }

    function VK(KK, wK) {
      if (XK(KK)) throw KK;
      console.error(wK, KK)
    }

    function rK(KK, wK, iK, aK, AK) {
      if (wK % aK !== 0 || wK + iK > KK.byteLength) throw new pK(`${AK}: ${iK} bytes at ${wK}, ${aK}-aligned, outside ${KK.byteLength} bytes of memory`)
    }

    function QK(KK, wK, iK, pK, aK) {
      return 0 === iK ? null : (rK(wK, iK, pK * KK.BYTES_PER_ELEMENT, KK.BYTES_PER_ELEMENT, aK), new KK(wK, iK, pK))
    }

    function WK(KK, wK, iK, pK, aK) {
      return 0 === wK ? null : (rK(KK, wK, iK, pK, aK), new DataView(KK, wK, iK))
    }
  },
  42387: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      g: () => cK,
      j: () => tK,
      m: () => RK,
      o: () => vK,
      q: () => sK,
      r: () => WK,
      t: () => UK,
      u: () => jK
    });
    class pK extends Error {
      constructor(KK) {
        super(`the join's code did not load: ${KK instanceof Error?KK.message:String(KK)}`, {
          cause: KK
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === KK || void 0 === KK ? void 0 : KK.request
      }
    }
    let aK = null,
      AK = null,
      XK = null;
    const VK = [];
    let rK = null;

    function QK(KK, wK) {
      try {
        KK(wK)
      } catch (iK) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", iK)
      }
    }

    function WK() {
      return rK
    }

    function UK(KK) {
      null === rK ? VK.push(KK) : QK(KK, rK)
    }

    function vK(KK) {
      return aK ??= Promise.all([iK.e(102), iK.e(139), iK.e(227), iK.e(106), iK.e(265), iK.e(308), iK.e(166), iK.e(291), iK.e(136), iK.e(347), iK.e(348), iK.e(312), iK.e(111), iK.e(113), iK.e(290), iK.e(170), iK.e(269), iK.e(60), iK.e(127), iK.e(349), iK.e(335), iK.e(322), iK.e(307), iK.e(82)]).then((() => iK(45786))).then((wK => {
        wK.loadAudio(KK), rK = wK;
        for (const KK of VK.splice(0)) QK(KK, wK);
        return wK
      })).catch((KK => {
        throw aK = null, KK
      })), aK
    }
    async function sK(KK, wK) {
      try {
        const iK = await vK(KK);
        await iK.loadClientGame(wK)
      } catch (iK) {
        throw new pK(iK)
      }
    }

    function jK(KK, wK) {
      AK = {
        running: KK,
        shell: wK
      }
    }

    function tK() {
      return XK
    }
    async function RK(KK) {
      const wK = AK;
      if ((null === wK || void 0 === wK ? void 0 : wK.running) !== KK) throw new Error("the core's session has ended");
      const iK = await vK(wK.shell.audio).catch((KK => {
        throw new pK(KK)
      }));
      if (null !== XK) return XK;
      if (AK !== wK || KK.isStopped) throw new Error("the core stopped while the game code loaded");
      if (XK = iK.startGameHost(KK, wK.shell), null === XK) throw new Error("the core's shared tables didn't read, so the game can't start");
      return XK
    }

    function cK() {
      null !== XK && (null !== rK ? rK.endGameHost(XK) : XK.closeGame()), XK = null, AK = null
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);