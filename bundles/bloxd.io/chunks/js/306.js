export const id = 306;
export const ids = [306];
export const modules = {
  42094: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 1024,
      Kw = 1024 * sw;

    function ow(ww) {
      return (ww / Kw).toFixed(1)
    }
  },
  42417: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      f: () => Cw,
      i: () => vw,
      m: () => Kw,
      q: () => Ow,
      r: () => Sw
    });
    class sw extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Kw(ww) {
      return ww instanceof RangeError && /call stack/i.test(ww.message) || ww instanceof Error && "InternalError" === ww.name && /recursion/i.test(ww.message)
    }
    const ow = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function vw(ww) {
      var dw;
      return ww instanceof WebAssembly.RuntimeError || ww instanceof sw || Kw(ww) && ow.test(null !== (dw = ww.stack) && void 0 !== dw ? dw : "")
    }

    function Ow(ww, dw) {
      if (vw(ww)) throw ww;
      console.error(dw, ww)
    }

    function Ww(ww, dw, xw, Kw, ow) {
      if (dw % Kw !== 0 || dw + xw > ww.byteLength) throw new sw(`${ow}: ${xw} bytes at ${dw}, ${Kw}-aligned, outside ${ww.byteLength} bytes of memory`)
    }

    function Sw(ww, dw, xw, sw, Kw) {
      return 0 === xw ? null : (Ww(dw, xw, sw * ww.BYTES_PER_ELEMENT, ww.BYTES_PER_ELEMENT, Kw), new ww(dw, xw, sw))
    }

    function Cw(ww, dw, xw, sw, Kw) {
      return 0 === dw ? null : (Ww(ww, dw, xw, sw, Kw), new DataView(ww, dw, xw))
    }
  },
  42468: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Dw,
      c: () => sw,
      f: () => Mw,
      i: () => Yw,
      m: () => tw,
      o: () => bw,
      s: () => mw,
      w: () => Cw,
      x: () => Hw
    });
    class sw extends Error {
      constructor(ww) {
        super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
          cause: ww
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ww || void 0 === ww ? void 0 : ww.request
      }
    }
    let Kw = null,
      ow = null,
      vw = null;
    const Ow = [];
    let Ww = null;

    function Sw(ww, dw) {
      try {
        ww(dw)
      } catch (xw) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", xw)
      }
    }

    function Cw() {
      return Ww
    }

    function Hw(ww) {
      null === Ww ? Ow.push(ww) : Sw(ww, Ww)
    }

    function bw(ww) {
      return Kw ??= Promise.all([xw.e(102), xw.e(139), xw.e(227), xw.e(106), xw.e(265), xw.e(308), xw.e(166), xw.e(291), xw.e(136), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(113), xw.e(290), xw.e(170), xw.e(269), xw.e(60), xw.e(127), xw.e(349), xw.e(335), xw.e(322), xw.e(307), xw.e(82)]).then((() => xw(45825))).then((dw => {
        dw.loadAudio(ww), Ww = dw;
        for (const ww of Ow.splice(0)) Sw(ww, dw);
        return dw
      })).catch((ww => {
        throw Kw = null, ww
      })), Kw
    }
    async function mw(ww, dw) {
      try {
        const xw = await bw(ww);
        await xw.loadClientGame(dw)
      } catch (xw) {
        throw new sw(xw)
      }
    }

    function Dw(ww, dw) {
      ow = {
        running: ww,
        shell: dw
      }
    }

    function Yw() {
      return vw
    }
    async function tw(ww) {
      const dw = ow;
      if ((null === dw || void 0 === dw ? void 0 : dw.running) !== ww) throw new Error("the core's session has ended");
      const xw = await bw(dw.shell.audio).catch((ww => {
        throw new sw(ww)
      }));
      if (null !== vw) return vw;
      if (ow !== dw || ww.isStopped) throw new Error("the core stopped while the game code loaded");
      if (vw = xw.startGameHost(ww, dw.shell), null === vw) throw new Error("the core's shared tables didn't read, so the game can't start");
      return vw
    }

    function Mw() {
      null !== vw && (null !== Ww ? Ww.endGameHost(vw) : vw.closeGame()), vw = null, ow = null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);