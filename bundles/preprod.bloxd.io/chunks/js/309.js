export const id = 309;
export const ids = [309];
export const modules = {
  42514: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      i: () => XU
    });
    const EU = 1024,
      cU = 1024 * EU;

    function XU(UU) {
      return (UU / cU).toFixed(1)
    }
  },
  42873: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      g: () => DU,
      h: () => dU,
      l: () => cU,
      m: () => HU,
      o: () => hU
    });
    class EU extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function cU(UU) {
      return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
    }
    const XU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function dU(UU) {
      var pU;
      return UU instanceof WebAssembly.RuntimeError || UU instanceof EU || cU(UU) && XU.test(null !== (pU = UU.stack) && void 0 !== pU ? pU : "")
    }

    function HU(UU, pU) {
      if (dU(UU)) throw UU;
      console.error(pU, UU)
    }

    function sU(UU, pU, aU, cU, XU) {
      if (pU % cU !== 0 || pU + aU > UU.byteLength) throw new EU(`${XU}: ${aU} bytes at ${pU}, ${cU}-aligned, outside ${UU.byteLength} bytes of memory`)
    }

    function hU(UU, pU, aU, EU, cU) {
      return 0 === aU ? null : (sU(pU, aU, EU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, cU), new UU(pU, aU, EU))
    }

    function DU(UU, pU, aU, EU, cU) {
      return 0 === pU ? null : (sU(UU, pU, aU, EU, cU), new DataView(UU, pU, aU))
    }
  },
  42927: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => MU,
      d: () => EU,
      f: () => bU,
      j: () => KU,
      m: () => VU,
      q: () => AU,
      t: () => nU,
      x: () => DU,
      z: () => vU
    });
    class EU extends Error {
      constructor(UU) {
        super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
          cause: UU
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
      }
    }
    let cU = null,
      XU = null,
      dU = null;
    const HU = [];
    let sU = null;

    function hU(UU, pU) {
      try {
        UU(pU)
      } catch (aU) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", aU)
      }
    }

    function DU() {
      return sU
    }

    function vU(UU) {
      null === sU ? HU.push(UU) : hU(UU, sU)
    }

    function AU(UU) {
      return cU ??= Promise.all([aU.e(103), aU.e(102), aU.e(140), aU.e(230), aU.e(107), aU.e(268), aU.e(311), aU.e(166), aU.e(294), aU.e(137), aU.e(315), aU.e(293), aU.e(351), aU.e(352), aU.e(113), aU.e(114), aU.e(170), aU.e(272), aU.e(60), aU.e(128), aU.e(353), aU.e(339), aU.e(325), aU.e(310), aU.e(193), aU.e(82)]).then((() => aU(46344))).then((pU => {
        pU.loadAudio(UU), sU = pU;
        for (const UU of HU.splice(0)) hU(UU, pU);
        return pU
      })).catch((UU => {
        throw cU = null, UU
      })), cU
    }
    async function nU(UU, pU) {
      try {
        const aU = await AU(UU);
        await aU.loadClientGame(pU)
      } catch (aU) {
        throw new EU(aU)
      }
    }

    function MU(UU, pU) {
      XU = {
        running: UU,
        shell: pU
      }
    }

    function KU() {
      return dU
    }
    async function VU(UU) {
      const pU = XU;
      if ((null === pU || void 0 === pU ? void 0 : pU.running) !== UU) throw new Error("the core's session has ended");
      const aU = await AU(pU.shell.audio).catch((UU => {
        throw new EU(UU)
      }));
      if (null !== dU) return dU;
      if (XU !== pU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
      if (dU = aU.startGameHost(UU, pU.shell), null === dU) throw new Error("the core's shared tables didn't read, so the game can't start");
      return dU
    }

    function bU() {
      null !== dU && (null !== sU ? sU.endGameHost(dU) : dU.closeGame()), dU = null, XU = null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);