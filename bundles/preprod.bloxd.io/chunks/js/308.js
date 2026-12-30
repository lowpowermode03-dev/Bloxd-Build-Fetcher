export const id = 308;
export const ids = [308];
export const modules = {
  41929: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Xm,
      l: () => Om
    });
    const am = 1024,
      Xm = 1024 * am;

    function Om(mm) {
      return (mm / Xm).toFixed(1)
    }
  },
  42277: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Km,
      k: () => nm,
      l: () => Xm,
      o: () => gm,
      p: () => cm
    });
    class am extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Xm(mm) {
      return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
    }
    const Om = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function nm(mm) {
      var xm;
      return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
    }

    function gm(mm, xm) {
      if (nm(mm)) throw mm;
      console.error(xm, mm)
    }

    function Ym(mm, xm, Qm, Xm, Om) {
      if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
    }

    function cm(mm, xm, Qm, am, Xm) {
      return 0 === Qm ? null : (Ym(xm, Qm, am * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, Xm), new mm(xm, Qm, am))
    }

    function Km(mm, xm, Qm, am, Xm) {
      return 0 === xm ? null : (Ym(mm, xm, Qm, am, Xm), new DataView(mm, xm, Qm))
    }
  },
  42310: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      f: () => um,
      g: () => Vm,
      h: () => Dm,
      l: () => em,
      m: () => Fm,
      q: () => Km,
      t: () => ym,
      x: () => bm
    });
    class am extends Error {
      constructor(mm) {
        super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
          cause: mm
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
      }
    }
    let Xm = null,
      Om = null,
      nm = null;
    const gm = [];
    let Ym = null;

    function cm(mm, xm) {
      try {
        mm(xm)
      } catch (Qm) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Qm)
      }
    }

    function Km() {
      return Ym
    }

    function ym(mm) {
      null === Ym ? gm.push(mm) : cm(mm, Ym)
    }

    function em(mm) {
      return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(324), Qm.e(309), Qm.e(82)]).then((() => Qm(45683))).then((xm => {
        xm.loadAudio(mm), Ym = xm;
        for (const mm of gm.splice(0)) cm(mm, xm);
        return xm
      })).catch((mm => {
        throw Xm = null, mm
      })), Xm
    }
    async function Fm(mm, xm) {
      try {
        const Qm = await em(mm);
        await Qm.loadClientGame(xm)
      } catch (Qm) {
        throw new am(Qm)
      }
    }

    function bm(mm, xm) {
      Om = {
        running: mm,
        shell: xm
      }
    }

    function Vm() {
      return nm
    }
    async function Dm(mm) {
      const xm = Om;
      if ((null === xm || void 0 === xm ? void 0 : xm.running) !== mm) throw new Error("the core's session has ended");
      const Qm = await em(xm.shell.audio).catch((mm => {
        throw new am(mm)
      }));
      if (null !== nm) return nm;
      if (Om !== xm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
      if (nm = Qm.startGameHost(mm, xm.shell), null === nm) throw new Error("the core's shared tables didn't read, so the game can't start");
      return nm
    }

    function um() {
      null !== nm && (null !== Ym ? Ym.endGameHost(nm) : nm.closeGame()), nm = null, Om = null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);