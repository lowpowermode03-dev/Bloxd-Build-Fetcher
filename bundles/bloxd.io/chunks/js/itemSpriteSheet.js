export const id = 52;
export const ids = [52];
export const modules = {
  66028: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      MADE_ON_ASK_PER_FRAME: () => Am,
      PacedItemSprites: () => Dm,
      SLICE_MS: () => xm
    });
    var dm = Um(930);
    const xm = 4,
      Am = 8;
    class Dm {
      constructor(mm) {
        this.sheet = mm, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(mm) {
        const Hm = this.sheet.made(mm);
        if (null !== Hm || this.madeThisFrame >= Am) return Hm;
        const Um = this.sheet.make(mm);
        return null !== Um && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), Um
      }
      resume() {
        this.cancelIdle ??= (0, dm.e)((mm => {
          this.cancelIdle = null;
          const Hm = !0 === mm.didTimeout ? xm : Math.min(xm, mm.timeRemaining()),
            Um = performance.now();
          let dm;
          do {
            dm = this.sheet.makeNext()
          } while (dm && performance.now() - Um < Hm);
          dm && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var mm;
        null === (mm = this.cancelIdle) || void 0 === mm || mm.call(this), this.cancelIdle = null
      }
    }
  },
  66025: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      readItemSpriteSheet: () => Pm
    });
    const dm = [137, 80, 78, 71, 13, 10, 26, 10],
      xm = Uint32Array.from({
        length: 256
      }, ((mm, Hm) => {
        let Um = Hm;
        for (let dm = 0; dm < 8; dm++) Um = 1 & Um ? 3988292384 ^ Um >>> 1 : Um >>> 1;
        return Um
      }));

    function Am(mm) {
      return [mm >>> 24, mm >>> 16 & 255, mm >>> 8 & 255, 255 & mm]
    }

    function Dm(mm, Hm, Um) {
      mm.push(...Am(Um.length));
      const dm = mm.length;
      for (let xm = 0; xm < Hm.length; xm++) mm.push(Hm.charCodeAt(xm));
      for (const xm of Um) mm.push(xm);
      let Dm = 4294967295;
      for (let Am = dm; Am < mm.length; Am++) Dm = xm[255 & (Dm ^ mm[Am])] ^ Dm >>> 8;
      mm.push(...Am((4294967295 ^ Dm) >>> 0))
    }

    function Bm(mm, Hm) {
      let {
        width: Um,
        height: xm,
        colours: Bm,
        srgb: Pm,
        paletteAt: Lm,
        pixelsAt: Fm
      } = Hm;
      const hm = [...dm];
      Dm(hm, "IHDR", [...Am(Um), ...Am(xm), 8, 3, 0, 0, 0]), Pm && Dm(hm, "sRGB", [0]);
      const bm = [],
        am = [];
      for (let dm = Lm; dm < Lm + 4 * Bm; dm += 4) bm.push(mm[dm], mm[dm + 1], mm[dm + 2]), 255 !== mm[dm + 3] && am.push(mm[dm + 3]);
      Dm(hm, "PLTE", bm), am.length > 0 && Dm(hm, "tRNS", am);
      const km = [];
      for (let dm = 0; dm < xm; dm++) {
        km.push(0);
        for (let Hm = 0; Hm < Um; Hm++) km.push(mm[Fm + dm * Um + Hm])
      }
      return Dm(hm, "IDAT", function(mm) {
        let Hm = 1,
          Um = 0;
        for (const xm of mm) Hm = (Hm + xm) % 65521, Um = (Um + Hm) % 65521;
        const {
          length: dm
        } = mm;
        return [120, 1, 1, 255 & dm, dm >>> 8, 255 & ~dm, ~dm >>> 8 & 255, ...mm, ...Am((Um << 16 | Hm) >>> 0)]
      }(km)), Dm(hm, "IEND", []), hm
    }

    function Pm(mm) {
      const Hm = 4 + new DataView(mm.buffer, mm.byteOffset).getUint32(0, !0),
        Um = (new TextDecoder).decode(mm.subarray(4, Hm)).split("\n"),
        dm = new Map;
      let xm = Hm + 4 * Um.length;
      for (const [Bm, hm] of Um.entries()) {
        const [Um, Am, Dm, Pm] = mm.subarray(Hm + 4 * Bm);
        dm.set(hm, {
          width: Um,
          height: Am,
          colours: Dm + 1,
          srgb: 1 === Pm,
          paletteAt: xm,
          pixelsAt: 0
        }), xm += 4 * (Dm + 1)
      }
      let Am = xm;
      for (const Bm of dm.values()) Bm.pixelsAt = Am, Am += Bm.width * Bm.height;
      if (Am !== mm.length) throw new Error(`the sheet's sprites end at ${Am} of its ${mm.length} bytes`);
      const Dm = new Map;
      let Pm = mm;
      const Lm = mm => {
          const Hm = dm.get(mm);
          var Um;
          if (void 0 === Hm || null === Pm) return null !== (Um = Dm.get(mm)) && void 0 !== Um ? Um : null;
          const xm = `data:image/png;base64,${btoa(String.fromCharCode(...Bm(Pm,Hm)))}`;
          return Dm.set(mm, xm), dm.delete(mm), 0 === dm.size && (Pm = null), xm
        },
        Fm = dm.keys();
      return {
        made: mm => {
          var Hm;
          return null !== (Hm = Dm.get(mm)) && void 0 !== Hm ? Hm : null
        },
        make: Lm,
        makeNext: () => {
          const mm = Fm.next();
          return !0 !== mm.done && Lm(mm.value), dm.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);