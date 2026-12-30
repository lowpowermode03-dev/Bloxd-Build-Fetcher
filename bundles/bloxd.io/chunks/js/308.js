export const id = 308;
export const ids = [308];
export const modules = {
  42308: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      g: () => kD
    });
    const cD = 1024,
      mD = 1024 * cD;

    function kD(DD) {
      return (DD / mD).toFixed(1)
    }
  },
  42634: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      h: () => ID,
      k: () => TD,
      o: () => mD,
      p: () => vD,
      q: () => sD
    });
    class cD extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function mD(DD) {
      return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
    }
    const kD = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function TD(DD) {
      var ED;
      return DD instanceof WebAssembly.RuntimeError || DD instanceof cD || mD(DD) && kD.test(null !== (ED = DD.stack) && void 0 !== ED ? ED : "")
    }

    function vD(DD, ED) {
      if (TD(DD)) throw DD;
      console.error(ED, DD)
    }

    function nD(DD, ED, aD, mD, kD) {
      if (ED % mD !== 0 || ED + aD > DD.byteLength) throw new cD(`${kD}: ${aD} bytes at ${ED}, ${mD}-aligned, outside ${DD.byteLength} bytes of memory`)
    }

    function sD(DD, ED, aD, cD, mD) {
      return 0 === aD ? null : (nD(ED, aD, cD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, mD), new DD(ED, aD, cD))
    }

    function ID(DD, ED, aD, cD, mD) {
      return 0 === ED ? null : (nD(DD, ED, aD, cD, mD), new DataView(DD, ED, aD))
    }
  },
  42683: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      d: () => VD,
      e: () => FD,
      g: () => jD,
      k: () => yD,
      n: () => SD,
      r: () => ID,
      s: () => uD,
      v: () => CD
    });
    class cD extends Error {
      constructor(DD) {
        super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
          cause: DD
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
      }
    }
    let mD = null,
      kD = null,
      TD = null;
    const vD = [];
    let nD = null;

    function sD(DD, ED) {
      try {
        DD(ED)
      } catch (aD) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", aD)
      }
    }

    function ID() {
      return nD
    }

    function uD(DD) {
      null === nD ? vD.push(DD) : sD(DD, nD)
    }

    function yD(DD) {
      return mD ??= Promise.all([aD.e(103), aD.e(102), aD.e(140), aD.e(228), aD.e(107), aD.e(267), aD.e(310), aD.e(167), aD.e(293), aD.e(137), aD.e(314), aD.e(349), aD.e(350), aD.e(112), aD.e(114), aD.e(292), aD.e(171), aD.e(271), aD.e(60), aD.e(128), aD.e(351), aD.e(337), aD.e(324), aD.e(309), aD.e(82)]).then((() => aD(46152))).then((ED => {
        ED.loadAudio(DD), nD = ED;
        for (const DD of vD.splice(0)) sD(DD, ED);
        return ED
      })).catch((DD => {
        throw mD = null, DD
      })), mD
    }
    async function SD(DD, ED) {
      try {
        const aD = await yD(DD);
        await aD.loadClientGame(ED)
      } catch (aD) {
        throw new cD(aD)
      }
    }

    function CD(DD, ED) {
      kD = {
        running: DD,
        shell: ED
      }
    }

    function FD() {
      return TD
    }
    async function jD(DD) {
      const ED = kD;
      if ((null === ED || void 0 === ED ? void 0 : ED.running) !== DD) throw new Error("the core's session has ended");
      const aD = await yD(ED.shell.audio).catch((DD => {
        throw new cD(DD)
      }));
      if (null !== TD) return TD;
      if (kD !== ED || DD.isStopped) throw new Error("the core stopped while the game code loaded");
      if (TD = aD.startGameHost(DD, ED.shell), null === TD) throw new Error("the core's shared tables didn't read, so the game can't start");
      return TD
    }

    function VD() {
      null !== TD && (null !== nD ? nD.endGameHost(TD) : TD.closeGame()), TD = null, kD = null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);