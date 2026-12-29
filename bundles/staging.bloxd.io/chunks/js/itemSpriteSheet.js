export const id = 52;
export const ids = [52];
export const modules = {
  65977: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      MADE_ON_ASK_PER_FRAME: () => kh,
      PacedItemSprites: () => Oh,
      SLICE_MS: () => Vh
    });
    var xh = Bh(913);
    const Vh = 4,
      kh = 8;
    class Oh {
      constructor(hh) {
        this.sheet = hh, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(hh) {
        const bh = this.sheet.made(hh);
        if (null !== bh || this.madeThisFrame >= kh) return bh;
        const Bh = this.sheet.make(hh);
        return null !== Bh && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), Bh
      }
      resume() {
        this.cancelIdle ??= (0, xh.h)((hh => {
          this.cancelIdle = null;
          const bh = !0 === hh.didTimeout ? Vh : Math.min(Vh, hh.timeRemaining()),
            Bh = performance.now();
          let xh;
          do {
            xh = this.sheet.makeNext()
          } while (xh && performance.now() - Bh < bh);
          xh && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var hh;
        null === (hh = this.cancelIdle) || void 0 === hh || hh.call(this), this.cancelIdle = null
      }
    }
  },
  65975: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      readItemSpriteSheet: () => Zh
    });
    const xh = [137, 80, 78, 71, 13, 10, 26, 10],
      Vh = Uint32Array.from({
        length: 256
      }, ((hh, bh) => {
        let Bh = bh;
        for (let xh = 0; xh < 8; xh++) Bh = 1 & Bh ? 3988292384 ^ Bh >>> 1 : Bh >>> 1;
        return Bh
      }));

    function kh(hh) {
      return [hh >>> 24, hh >>> 16 & 255, hh >>> 8 & 255, 255 & hh]
    }

    function Oh(hh, bh, Bh) {
      hh.push(...kh(Bh.length));
      const xh = hh.length;
      for (let Vh = 0; Vh < bh.length; Vh++) hh.push(bh.charCodeAt(Vh));
      for (const Vh of Bh) hh.push(Vh);
      let Oh = 4294967295;
      for (let kh = xh; kh < hh.length; kh++) Oh = Vh[255 & (Oh ^ hh[kh])] ^ Oh >>> 8;
      hh.push(...kh((4294967295 ^ Oh) >>> 0))
    }

    function vh(hh, bh) {
      let {
        width: Bh,
        height: Vh,
        colours: vh,
        srgb: Zh,
        paletteAt: Rh,
        pixelsAt: nh
      } = bh;
      const oh = [...xh];
      Oh(oh, "IHDR", [...kh(Bh), ...kh(Vh), 8, 3, 0, 0, 0]), Zh && Oh(oh, "sRGB", [0]);
      const Wh = [],
        Th = [];
      for (let xh = Rh; xh < Rh + 4 * vh; xh += 4) Wh.push(hh[xh], hh[xh + 1], hh[xh + 2]), 255 !== hh[xh + 3] && Th.push(hh[xh + 3]);
      Oh(oh, "PLTE", Wh), Th.length > 0 && Oh(oh, "tRNS", Th);
      const Hh = [];
      for (let xh = 0; xh < Vh; xh++) {
        Hh.push(0);
        for (let bh = 0; bh < Bh; bh++) Hh.push(hh[nh + xh * Bh + bh])
      }
      return Oh(oh, "IDAT", function(hh) {
        let bh = 1,
          Bh = 0;
        for (const Vh of hh) bh = (bh + Vh) % 65521, Bh = (Bh + bh) % 65521;
        const {
          length: xh
        } = hh;
        return [120, 1, 1, 255 & xh, xh >>> 8, 255 & ~xh, ~xh >>> 8 & 255, ...hh, ...kh((Bh << 16 | bh) >>> 0)]
      }(Hh)), Oh(oh, "IEND", []), oh
    }

    function Zh(hh) {
      const bh = 4 + new DataView(hh.buffer, hh.byteOffset).getUint32(0, !0),
        Bh = (new TextDecoder).decode(hh.subarray(4, bh)).split("\n"),
        xh = new Map;
      let Vh = bh + 4 * Bh.length;
      for (const [vh, oh] of Bh.entries()) {
        const [Bh, kh, Oh, Zh] = hh.subarray(bh + 4 * vh);
        xh.set(oh, {
          width: Bh,
          height: kh,
          colours: Oh + 1,
          srgb: 1 === Zh,
          paletteAt: Vh,
          pixelsAt: 0
        }), Vh += 4 * (Oh + 1)
      }
      let kh = Vh;
      for (const vh of xh.values()) vh.pixelsAt = kh, kh += vh.width * vh.height;
      if (kh !== hh.length) throw new Error(`the sheet's sprites end at ${kh} of its ${hh.length} bytes`);
      const Oh = new Map;
      let Zh = hh;
      const Rh = hh => {
          const bh = xh.get(hh);
          var Bh;
          if (void 0 === bh || null === Zh) return null !== (Bh = Oh.get(hh)) && void 0 !== Bh ? Bh : null;
          const Vh = `data:image/png;base64,${btoa(String.fromCharCode(...vh(Zh,bh)))}`;
          return Oh.set(hh, Vh), xh.delete(hh), 0 === xh.size && (Zh = null), Vh
        },
        nh = xh.keys();
      return {
        made: hh => {
          var bh;
          return null !== (bh = Oh.get(hh)) && void 0 !== bh ? bh : null
        },
        make: Rh,
        makeNext: () => {
          const hh = nh.next();
          return !0 !== hh.done && Rh(hh.value), xh.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);