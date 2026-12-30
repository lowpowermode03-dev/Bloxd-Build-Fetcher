export const id = 52;
export const ids = [52];
export const modules = {
  66002: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      MADE_ON_ASK_PER_FRAME: () => AK,
      PacedItemSprites: () => XK,
      SLICE_MS: () => aK
    });
    var pK = iK(896);
    const aK = 4,
      AK = 8;
    class XK {
      constructor(KK) {
        this.sheet = KK, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(KK) {
        const wK = this.sheet.made(KK);
        if (null !== wK || this.madeThisFrame >= AK) return wK;
        const iK = this.sheet.make(KK);
        return null !== iK && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), iK
      }
      resume() {
        this.cancelIdle ??= (0, pK.f)((KK => {
          this.cancelIdle = null;
          const wK = !0 === KK.didTimeout ? aK : Math.min(aK, KK.timeRemaining()),
            iK = performance.now();
          let pK;
          do {
            pK = this.sheet.makeNext()
          } while (pK && performance.now() - iK < wK);
          pK && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var KK;
        null === (KK = this.cancelIdle) || void 0 === KK || KK.call(this), this.cancelIdle = null
      }
    }
  },
  65996: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      readItemSpriteSheet: () => rK
    });
    const pK = [137, 80, 78, 71, 13, 10, 26, 10],
      aK = Uint32Array.from({
        length: 256
      }, ((KK, wK) => {
        let iK = wK;
        for (let pK = 0; pK < 8; pK++) iK = 1 & iK ? 3988292384 ^ iK >>> 1 : iK >>> 1;
        return iK
      }));

    function AK(KK) {
      return [KK >>> 24, KK >>> 16 & 255, KK >>> 8 & 255, 255 & KK]
    }

    function XK(KK, wK, iK) {
      KK.push(...AK(iK.length));
      const pK = KK.length;
      for (let aK = 0; aK < wK.length; aK++) KK.push(wK.charCodeAt(aK));
      for (const aK of iK) KK.push(aK);
      let XK = 4294967295;
      for (let AK = pK; AK < KK.length; AK++) XK = aK[255 & (XK ^ KK[AK])] ^ XK >>> 8;
      KK.push(...AK((4294967295 ^ XK) >>> 0))
    }

    function VK(KK, wK) {
      let {
        width: iK,
        height: aK,
        colours: VK,
        srgb: rK,
        paletteAt: QK,
        pixelsAt: WK
      } = wK;
      const UK = [...pK];
      XK(UK, "IHDR", [...AK(iK), ...AK(aK), 8, 3, 0, 0, 0]), rK && XK(UK, "sRGB", [0]);
      const vK = [],
        sK = [];
      for (let pK = QK; pK < QK + 4 * VK; pK += 4) vK.push(KK[pK], KK[pK + 1], KK[pK + 2]), 255 !== KK[pK + 3] && sK.push(KK[pK + 3]);
      XK(UK, "PLTE", vK), sK.length > 0 && XK(UK, "tRNS", sK);
      const jK = [];
      for (let pK = 0; pK < aK; pK++) {
        jK.push(0);
        for (let wK = 0; wK < iK; wK++) jK.push(KK[WK + pK * iK + wK])
      }
      return XK(UK, "IDAT", function(KK) {
        let wK = 1,
          iK = 0;
        for (const aK of KK) wK = (wK + aK) % 65521, iK = (iK + wK) % 65521;
        const {
          length: pK
        } = KK;
        return [120, 1, 1, 255 & pK, pK >>> 8, 255 & ~pK, ~pK >>> 8 & 255, ...KK, ...AK((iK << 16 | wK) >>> 0)]
      }(jK)), XK(UK, "IEND", []), UK
    }

    function rK(KK) {
      const wK = 4 + new DataView(KK.buffer, KK.byteOffset).getUint32(0, !0),
        iK = (new TextDecoder).decode(KK.subarray(4, wK)).split("\n"),
        pK = new Map;
      let aK = wK + 4 * iK.length;
      for (const [VK, UK] of iK.entries()) {
        const [iK, AK, XK, rK] = KK.subarray(wK + 4 * VK);
        pK.set(UK, {
          width: iK,
          height: AK,
          colours: XK + 1,
          srgb: 1 === rK,
          paletteAt: aK,
          pixelsAt: 0
        }), aK += 4 * (XK + 1)
      }
      let AK = aK;
      for (const VK of pK.values()) VK.pixelsAt = AK, AK += VK.width * VK.height;
      if (AK !== KK.length) throw new Error(`the sheet's sprites end at ${AK} of its ${KK.length} bytes`);
      const XK = new Map;
      let rK = KK;
      const QK = KK => {
          const wK = pK.get(KK);
          var iK;
          if (void 0 === wK || null === rK) return null !== (iK = XK.get(KK)) && void 0 !== iK ? iK : null;
          const aK = `data:image/png;base64,${btoa(String.fromCharCode(...VK(rK,wK)))}`;
          return XK.set(KK, aK), pK.delete(KK), 0 === pK.size && (rK = null), aK
        },
        WK = pK.keys();
      return {
        made: KK => {
          var wK;
          return null !== (wK = XK.get(KK)) && void 0 !== wK ? wK : null
        },
        make: QK,
        makeNext: () => {
          const KK = WK.next();
          return !0 !== KK.done && QK(KK.value), pK.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);