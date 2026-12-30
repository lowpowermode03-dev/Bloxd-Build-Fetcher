export const id = 52;
export const ids = [52];
export const modules = {
  65573: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      MADE_ON_ASK_PER_FRAME: () => ow,
      PacedItemSprites: () => vw,
      SLICE_MS: () => Kw
    });
    var sw = xw(986);
    const Kw = 4,
      ow = 8;
    class vw {
      constructor(ww) {
        this.sheet = ww, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(ww) {
        const dw = this.sheet.made(ww);
        if (null !== dw || this.madeThisFrame >= ow) return dw;
        const xw = this.sheet.make(ww);
        return null !== xw && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), xw
      }
      resume() {
        this.cancelIdle ??= (0, sw.e)((ww => {
          this.cancelIdle = null;
          const dw = !0 === ww.didTimeout ? Kw : Math.min(Kw, ww.timeRemaining()),
            xw = performance.now();
          let sw;
          do {
            sw = this.sheet.makeNext()
          } while (sw && performance.now() - xw < dw);
          sw && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var ww;
        null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.cancelIdle = null
      }
    }
  },
  65570: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      readItemSpriteSheet: () => Ww
    });
    const sw = [137, 80, 78, 71, 13, 10, 26, 10],
      Kw = Uint32Array.from({
        length: 256
      }, ((ww, dw) => {
        let xw = dw;
        for (let sw = 0; sw < 8; sw++) xw = 1 & xw ? 3988292384 ^ xw >>> 1 : xw >>> 1;
        return xw
      }));

    function ow(ww) {
      return [ww >>> 24, ww >>> 16 & 255, ww >>> 8 & 255, 255 & ww]
    }

    function vw(ww, dw, xw) {
      ww.push(...ow(xw.length));
      const sw = ww.length;
      for (let Kw = 0; Kw < dw.length; Kw++) ww.push(dw.charCodeAt(Kw));
      for (const Kw of xw) ww.push(Kw);
      let vw = 4294967295;
      for (let ow = sw; ow < ww.length; ow++) vw = Kw[255 & (vw ^ ww[ow])] ^ vw >>> 8;
      ww.push(...ow((4294967295 ^ vw) >>> 0))
    }

    function Ow(ww, dw) {
      let {
        width: xw,
        height: Kw,
        colours: Ow,
        srgb: Ww,
        paletteAt: Sw,
        pixelsAt: Cw
      } = dw;
      const Hw = [...sw];
      vw(Hw, "IHDR", [...ow(xw), ...ow(Kw), 8, 3, 0, 0, 0]), Ww && vw(Hw, "sRGB", [0]);
      const bw = [],
        mw = [];
      for (let sw = Sw; sw < Sw + 4 * Ow; sw += 4) bw.push(ww[sw], ww[sw + 1], ww[sw + 2]), 255 !== ww[sw + 3] && mw.push(ww[sw + 3]);
      vw(Hw, "PLTE", bw), mw.length > 0 && vw(Hw, "tRNS", mw);
      const Dw = [];
      for (let sw = 0; sw < Kw; sw++) {
        Dw.push(0);
        for (let dw = 0; dw < xw; dw++) Dw.push(ww[Cw + sw * xw + dw])
      }
      return vw(Hw, "IDAT", function(ww) {
        let dw = 1,
          xw = 0;
        for (const Kw of ww) dw = (dw + Kw) % 65521, xw = (xw + dw) % 65521;
        const {
          length: sw
        } = ww;
        return [120, 1, 1, 255 & sw, sw >>> 8, 255 & ~sw, ~sw >>> 8 & 255, ...ww, ...ow((xw << 16 | dw) >>> 0)]
      }(Dw)), vw(Hw, "IEND", []), Hw
    }

    function Ww(ww) {
      const dw = 4 + new DataView(ww.buffer, ww.byteOffset).getUint32(0, !0),
        xw = (new TextDecoder).decode(ww.subarray(4, dw)).split("\n"),
        sw = new Map;
      let Kw = dw + 4 * xw.length;
      for (const [Ow, Hw] of xw.entries()) {
        const [xw, ow, vw, Ww] = ww.subarray(dw + 4 * Ow);
        sw.set(Hw, {
          width: xw,
          height: ow,
          colours: vw + 1,
          srgb: 1 === Ww,
          paletteAt: Kw,
          pixelsAt: 0
        }), Kw += 4 * (vw + 1)
      }
      let ow = Kw;
      for (const Ow of sw.values()) Ow.pixelsAt = ow, ow += Ow.width * Ow.height;
      if (ow !== ww.length) throw new Error(`the sheet's sprites end at ${ow} of its ${ww.length} bytes`);
      const vw = new Map;
      let Ww = ww;
      const Sw = ww => {
          const dw = sw.get(ww);
          var xw;
          if (void 0 === dw || null === Ww) return null !== (xw = vw.get(ww)) && void 0 !== xw ? xw : null;
          const Kw = `data:image/png;base64,${btoa(String.fromCharCode(...Ow(Ww,dw)))}`;
          return vw.set(ww, Kw), sw.delete(ww), 0 === sw.size && (Ww = null), Kw
        },
        Cw = sw.keys();
      return {
        made: ww => {
          var dw;
          return null !== (dw = vw.get(ww)) && void 0 !== dw ? dw : null
        },
        make: Sw,
        makeNext: () => {
          const ww = Cw.next();
          return !0 !== ww.done && Sw(ww.value), sw.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);