export const id = 306;
export const ids = [306];
export const modules = {
  42335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      e: () => xm,
      h: () => Am
    });
    const dm = 1024,
      xm = 1024 * dm;

    function Am(mm) {
      return (mm / xm).toFixed(1)
    }
  },
  42680: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Fm,
      g: () => Dm,
      j: () => xm,
      l: () => Bm,
      m: () => Lm
    });
    class dm extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function xm(mm) {
      return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
    }
    const Am = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Dm(mm) {
      var Hm;
      return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
    }

    function Bm(mm, Hm) {
      if (Dm(mm)) throw mm;
      console.error(Hm, mm)
    }

    function Pm(mm, Hm, Um, xm, Am) {
      if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
    }

    function Lm(mm, Hm, Um, dm, xm) {
      return 0 === Um ? null : (Pm(Hm, Um, dm * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, xm), new mm(Hm, Um, dm))
    }

    function Fm(mm, Hm, Um, dm, xm) {
      return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
    }
  },
  42722: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Im,
      h: () => Rm,
      l: () => lm,
      n: () => bm,
      q: () => am,
      t: () => Fm,
      u: () => hm,
      x: () => km
    });
    class dm extends Error {
      constructor(mm) {
        super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
          cause: mm
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
      }
    }
    let xm = null,
      Am = null,
      Dm = null;
    const Bm = [];
    let Pm = null;

    function Lm(mm, Hm) {
      try {
        mm(Hm)
      } catch (Um) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Um)
      }
    }

    function Fm() {
      return Pm
    }

    function hm(mm) {
      null === Pm ? Bm.push(mm) : Lm(mm, Pm)
    }

    function bm(mm) {
      return xm ??= Promise.all([Um.e(102), Um.e(139), Um.e(227), Um.e(106), Um.e(265), Um.e(308), Um.e(166), Um.e(291), Um.e(136), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(113), Um.e(290), Um.e(170), Um.e(269), Um.e(60), Um.e(127), Um.e(349), Um.e(335), Um.e(322), Um.e(307), Um.e(82)]).then((() => Um(46116))).then((Hm => {
        Hm.loadAudio(mm), Pm = Hm;
        for (const mm of Bm.splice(0)) Lm(mm, Hm);
        return Hm
      })).catch((mm => {
        throw xm = null, mm
      })), xm
    }
    async function am(mm, Hm) {
      try {
        const Um = await bm(mm);
        await Um.loadClientGame(Hm)
      } catch (Um) {
        throw new dm(Um)
      }
    }

    function km(mm, Hm) {
      Am = {
        running: mm,
        shell: Hm
      }
    }

    function Rm() {
      return Dm
    }
    async function lm(mm) {
      const Hm = Am;
      if ((null === Hm || void 0 === Hm ? void 0 : Hm.running) !== mm) throw new Error("the core's session has ended");
      const Um = await bm(Hm.shell.audio).catch((mm => {
        throw new dm(mm)
      }));
      if (null !== Dm) return Dm;
      if (Am !== Hm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Dm = Um.startGameHost(mm, Hm.shell), null === Dm) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Dm
    }

    function Im() {
      null !== Dm && (null !== Pm ? Pm.endGameHost(Dm) : Dm.closeGame()), Dm = null, Am = null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);