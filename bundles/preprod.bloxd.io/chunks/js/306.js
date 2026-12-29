export const id = 306;
export const ids = [306];
export const modules = {
  41996: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => Vh,
      f: () => kh
    });
    const xh = 1024,
      Vh = 1024 * xh;

    function kh(hh) {
      return (hh / Vh).toFixed(1)
    }
  },
  42340: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => nh,
      g: () => Oh,
      k: () => Vh,
      m: () => vh,
      q: () => Rh
    });
    class xh extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Vh(hh) {
      return hh instanceof RangeError && /call stack/i.test(hh.message) || hh instanceof Error && "InternalError" === hh.name && /recursion/i.test(hh.message)
    }
    const kh = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Oh(hh) {
      var bh;
      return hh instanceof WebAssembly.RuntimeError || hh instanceof xh || Vh(hh) && kh.test(null !== (bh = hh.stack) && void 0 !== bh ? bh : "")
    }

    function vh(hh, bh) {
      if (Oh(hh)) throw hh;
      console.error(bh, hh)
    }

    function Zh(hh, bh, Bh, Vh, kh) {
      if (bh % Vh !== 0 || bh + Bh > hh.byteLength) throw new xh(`${kh}: ${Bh} bytes at ${bh}, ${Vh}-aligned, outside ${hh.byteLength} bytes of memory`)
    }

    function Rh(hh, bh, Bh, xh, Vh) {
      return 0 === Bh ? null : (Zh(bh, Bh, xh * hh.BYTES_PER_ELEMENT, hh.BYTES_PER_ELEMENT, Vh), new hh(bh, Bh, xh))
    }

    function nh(hh, bh, Bh, xh, Vh) {
      return 0 === bh ? null : (Zh(hh, bh, Bh, xh, Vh), new DataView(hh, bh, Bh))
    }
  },
  42390: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      f: () => Xh,
      h: () => th,
      j: () => fh,
      m: () => Wh,
      n: () => Th,
      q: () => nh,
      u: () => oh,
      w: () => Hh
    });
    class xh extends Error {
      constructor(hh) {
        super(`the join's code did not load: ${hh instanceof Error?hh.message:String(hh)}`, {
          cause: hh
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === hh || void 0 === hh ? void 0 : hh.request
      }
    }
    let Vh = null,
      kh = null,
      Oh = null;
    const vh = [];
    let Zh = null;

    function Rh(hh, bh) {
      try {
        hh(bh)
      } catch (Bh) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Bh)
      }
    }

    function nh() {
      return Zh
    }

    function oh(hh) {
      null === Zh ? vh.push(hh) : Rh(hh, Zh)
    }

    function Wh(hh) {
      return Vh ??= Promise.all([Bh.e(102), Bh.e(139), Bh.e(227), Bh.e(106), Bh.e(265), Bh.e(308), Bh.e(166), Bh.e(291), Bh.e(136), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(113), Bh.e(290), Bh.e(170), Bh.e(269), Bh.e(60), Bh.e(127), Bh.e(349), Bh.e(335), Bh.e(322), Bh.e(307), Bh.e(82)]).then((() => Bh(45768))).then((bh => {
        bh.loadAudio(hh), Zh = bh;
        for (const hh of vh.splice(0)) Rh(hh, bh);
        return bh
      })).catch((hh => {
        throw Vh = null, hh
      })), Vh
    }
    async function Th(hh, bh) {
      try {
        const Bh = await Wh(hh);
        await Bh.loadClientGame(bh)
      } catch (Bh) {
        throw new xh(Bh)
      }
    }

    function Hh(hh, bh) {
      kh = {
        running: hh,
        shell: bh
      }
    }

    function th() {
      return Oh
    }
    async function fh(hh) {
      const bh = kh;
      if ((null === bh || void 0 === bh ? void 0 : bh.running) !== hh) throw new Error("the core's session has ended");
      const Bh = await Wh(bh.shell.audio).catch((hh => {
        throw new xh(hh)
      }));
      if (null !== Oh) return Oh;
      if (kh !== bh || hh.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Oh = Bh.startGameHost(hh, bh.shell), null === Oh) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Oh
    }

    function Xh() {
      null !== Oh && (null !== Zh ? Zh.endGameHost(Oh) : Oh.closeGame()), Oh = null, kh = null
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);