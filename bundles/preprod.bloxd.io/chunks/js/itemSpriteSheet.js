export const id = 52;
export const ids = [52];
export const modules = {
  65734: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      MADE_ON_ASK_PER_FRAME: () => Om,
      PacedItemSprites: () => nm,
      SLICE_MS: () => Xm
    });
    var am = Qm(922);
    const Xm = 4,
      Om = 8;
    class nm {
      constructor(mm) {
        this.sheet = mm, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(mm) {
        const xm = this.sheet.made(mm);
        if (null !== xm || this.madeThisFrame >= Om) return xm;
        const Qm = this.sheet.make(mm);
        return null !== Qm && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), Qm
      }
      resume() {
        this.cancelIdle ??= (0, am.d)((mm => {
          this.cancelIdle = null;
          const xm = !0 === mm.didTimeout ? Xm : Math.min(Xm, mm.timeRemaining()),
            Qm = performance.now();
          let am;
          do {
            am = this.sheet.makeNext()
          } while (am && performance.now() - Qm < xm);
          am && this.resume()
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
  65732: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      readItemSpriteSheet: () => Ym
    });
    const am = [137, 80, 78, 71, 13, 10, 26, 10],
      Xm = Uint32Array.from({
        length: 256
      }, ((mm, xm) => {
        let Qm = xm;
        for (let am = 0; am < 8; am++) Qm = 1 & Qm ? 3988292384 ^ Qm >>> 1 : Qm >>> 1;
        return Qm
      }));

    function Om(mm) {
      return [mm >>> 24, mm >>> 16 & 255, mm >>> 8 & 255, 255 & mm]
    }

    function nm(mm, xm, Qm) {
      mm.push(...Om(Qm.length));
      const am = mm.length;
      for (let Xm = 0; Xm < xm.length; Xm++) mm.push(xm.charCodeAt(Xm));
      for (const Xm of Qm) mm.push(Xm);
      let nm = 4294967295;
      for (let Om = am; Om < mm.length; Om++) nm = Xm[255 & (nm ^ mm[Om])] ^ nm >>> 8;
      mm.push(...Om((4294967295 ^ nm) >>> 0))
    }

    function gm(mm, xm) {
      let {
        width: Qm,
        height: Xm,
        colours: gm,
        srgb: Ym,
        paletteAt: cm,
        pixelsAt: Km
      } = xm;
      const ym = [...am];
      nm(ym, "IHDR", [...Om(Qm), ...Om(Xm), 8, 3, 0, 0, 0]), Ym && nm(ym, "sRGB", [0]);
      const em = [],
        Fm = [];
      for (let am = cm; am < cm + 4 * gm; am += 4) em.push(mm[am], mm[am + 1], mm[am + 2]), 255 !== mm[am + 3] && Fm.push(mm[am + 3]);
      nm(ym, "PLTE", em), Fm.length > 0 && nm(ym, "tRNS", Fm);
      const bm = [];
      for (let am = 0; am < Xm; am++) {
        bm.push(0);
        for (let xm = 0; xm < Qm; xm++) bm.push(mm[Km + am * Qm + xm])
      }
      return nm(ym, "IDAT", function(mm) {
        let xm = 1,
          Qm = 0;
        for (const Xm of mm) xm = (xm + Xm) % 65521, Qm = (Qm + xm) % 65521;
        const {
          length: am
        } = mm;
        return [120, 1, 1, 255 & am, am >>> 8, 255 & ~am, ~am >>> 8 & 255, ...mm, ...Om((Qm << 16 | xm) >>> 0)]
      }(bm)), nm(ym, "IEND", []), ym
    }

    function Ym(mm) {
      const xm = 4 + new DataView(mm.buffer, mm.byteOffset).getUint32(0, !0),
        Qm = (new TextDecoder).decode(mm.subarray(4, xm)).split("\n"),
        am = new Map;
      let Xm = xm + 4 * Qm.length;
      for (const [gm, ym] of Qm.entries()) {
        const [Qm, Om, nm, Ym] = mm.subarray(xm + 4 * gm);
        am.set(ym, {
          width: Qm,
          height: Om,
          colours: nm + 1,
          srgb: 1 === Ym,
          paletteAt: Xm,
          pixelsAt: 0
        }), Xm += 4 * (nm + 1)
      }
      let Om = Xm;
      for (const gm of am.values()) gm.pixelsAt = Om, Om += gm.width * gm.height;
      if (Om !== mm.length) throw new Error(`the sheet's sprites end at ${Om} of its ${mm.length} bytes`);
      const nm = new Map;
      let Ym = mm;
      const cm = mm => {
          const xm = am.get(mm);
          var Qm;
          if (void 0 === xm || null === Ym) return null !== (Qm = nm.get(mm)) && void 0 !== Qm ? Qm : null;
          const Xm = `data:image/png;base64,${btoa(String.fromCharCode(...gm(Ym,xm)))}`;
          return nm.set(mm, Xm), am.delete(mm), 0 === am.size && (Ym = null), Xm
        },
        Km = am.keys();
      return {
        made: mm => {
          var xm;
          return null !== (xm = nm.get(mm)) && void 0 !== xm ? xm : null
        },
        make: cm,
        makeNext: () => {
          const mm = Km.next();
          return !0 !== mm.done && cm(mm.value), am.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);