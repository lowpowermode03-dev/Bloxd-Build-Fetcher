export const id = 309;
export const ids = [309];
export const modules = {
  42280: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      d: () => wC,
      g: () => cC
    });
    const IC = 1024,
      wC = 1024 * IC;

    function cC(CC) {
      return (CC / wC).toFixed(1)
    }
  },
  42602: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => vC,
      i: () => gC,
      k: () => wC,
      m: () => yC,
      p: () => GC
    });
    class IC extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function wC(CC) {
      return CC instanceof RangeError && /call stack/i.test(CC.message) || CC instanceof Error && "InternalError" === CC.name && /recursion/i.test(CC.message)
    }
    const cC = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function gC(CC) {
      var FC;
      return CC instanceof WebAssembly.RuntimeError || CC instanceof IC || wC(CC) && cC.test(null !== (FC = CC.stack) && void 0 !== FC ? FC : "")
    }

    function yC(CC, FC) {
      if (gC(CC)) throw CC;
      console.error(FC, CC)
    }

    function kC(CC, FC, zC, wC, cC) {
      if (FC % wC !== 0 || FC + zC > CC.byteLength) throw new IC(`${cC}: ${zC} bytes at ${FC}, ${wC}-aligned, outside ${CC.byteLength} bytes of memory`)
    }

    function GC(CC, FC, zC, IC, wC) {
      return 0 === zC ? null : (kC(FC, zC, IC * CC.BYTES_PER_ELEMENT, CC.BYTES_PER_ELEMENT, wC), new CC(FC, zC, IC))
    }

    function vC(CC, FC, zC, IC, wC) {
      return 0 === FC ? null : (kC(CC, FC, zC, IC, wC), new DataView(CC, FC, zC))
    }
  },
  42653: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      g: () => JC,
      h: () => iC,
      k: () => tC,
      l: () => nC,
      m: () => MC,
      n: () => vC,
      q: () => pC,
      r: () => NC
    });
    class IC extends Error {
      constructor(CC) {
        super(`the join's code did not load: ${CC instanceof Error?CC.message:String(CC)}`, {
          cause: CC
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === CC || void 0 === CC ? void 0 : CC.request
      }
    }
    let wC = null,
      cC = null,
      gC = null;
    const yC = [];
    let kC = null;

    function GC(CC, FC) {
      try {
        CC(FC)
      } catch (zC) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", zC)
      }
    }

    function vC() {
      return kC
    }

    function pC(CC) {
      null === kC ? yC.push(CC) : GC(CC, kC)
    }

    function nC(CC) {
      return wC ??= Promise.all([zC.e(103), zC.e(102), zC.e(140), zC.e(230), zC.e(107), zC.e(268), zC.e(311), zC.e(166), zC.e(294), zC.e(137), zC.e(315), zC.e(293), zC.e(351), zC.e(352), zC.e(113), zC.e(114), zC.e(170), zC.e(272), zC.e(60), zC.e(128), zC.e(353), zC.e(339), zC.e(325), zC.e(310), zC.e(193), zC.e(82)]).then((() => zC(46013))).then((FC => {
        FC.loadAudio(CC), kC = FC;
        for (const CC of yC.splice(0)) GC(CC, FC);
        return FC
      })).catch((CC => {
        throw wC = null, CC
      })), wC
    }
    async function MC(CC, FC) {
      try {
        const zC = await nC(CC);
        await zC.loadClientGame(FC)
      } catch (zC) {
        throw new IC(zC)
      }
    }

    function NC(CC, FC) {
      cC = {
        running: CC,
        shell: FC
      }
    }

    function iC() {
      return gC
    }
    async function tC(CC) {
      const FC = cC;
      if ((null === FC || void 0 === FC ? void 0 : FC.running) !== CC) throw new Error("the core's session has ended");
      const zC = await nC(FC.shell.audio).catch((CC => {
        throw new IC(CC)
      }));
      if (null !== gC) return gC;
      if (cC !== FC || CC.isStopped) throw new Error("the core stopped while the game code loaded");
      if (gC = zC.startGameHost(CC, FC.shell), null === gC) throw new Error("the core's shared tables didn't read, so the game can't start");
      return gC
    }

    function JC() {
      null !== gC && (null !== kC ? kC.endGameHost(gC) : gC.closeGame()), gC = null, cC = null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);