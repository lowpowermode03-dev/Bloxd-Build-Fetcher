export const id = 52;
export const ids = [52];
export const modules = {
  65893: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      MADE_ON_ASK_PER_FRAME: () => cC,
      PacedItemSprites: () => gC,
      SLICE_MS: () => wC
    });
    var IC = zC(1021);
    const wC = 4,
      cC = 8;
    class gC {
      constructor(CC) {
        this.sheet = CC, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(CC) {
        const FC = this.sheet.made(CC);
        if (null !== FC || this.madeThisFrame >= cC) return FC;
        const zC = this.sheet.make(CC);
        return null !== zC && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), zC
      }
      resume() {
        this.cancelIdle ??= (0, IC.g)((CC => {
          this.cancelIdle = null;
          const FC = !0 === CC.didTimeout ? wC : Math.min(wC, CC.timeRemaining()),
            zC = performance.now();
          let IC;
          do {
            IC = this.sheet.makeNext()
          } while (IC && performance.now() - zC < FC);
          IC && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var CC;
        null === (CC = this.cancelIdle) || void 0 === CC || CC.call(this), this.cancelIdle = null
      }
    }
  },
  65889: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      readItemSpriteSheet: () => GC
    });
    const IC = [137, 80, 78, 71, 13, 10, 26, 10],
      wC = Uint32Array.from({
        length: 256
      }, ((CC, FC) => {
        let zC = FC;
        for (let IC = 0; IC < 8; IC++) zC = 1 & zC ? 3988292384 ^ zC >>> 1 : zC >>> 1;
        return zC
      }));

    function cC(CC) {
      return [CC >>> 24, CC >>> 16 & 255, CC >>> 8 & 255, 255 & CC]
    }

    function gC(CC, FC, zC) {
      CC.push(...cC(zC.length));
      const IC = CC.length;
      for (let wC = 0; wC < FC.length; wC++) CC.push(FC.charCodeAt(wC));
      for (const wC of zC) CC.push(wC);
      let gC = 4294967295;
      for (let cC = IC; cC < CC.length; cC++) gC = wC[255 & (gC ^ CC[cC])] ^ gC >>> 8;
      CC.push(...cC((4294967295 ^ gC) >>> 0))
    }

    function yC(CC) {
      let FC = 1,
        zC = 0;
      for (const wC of CC) FC = (FC + wC) % 65521, zC = (zC + FC) % 65521;
      const {
        length: IC
      } = CC;
      return [120, 1, 1, 255 & IC, IC >>> 8, 255 & ~IC, ~IC >>> 8 & 255, ...CC, ...cC((zC << 16 | FC) >>> 0)]
    }

    function kC(CC, FC) {
      let {
        width: zC,
        height: wC,
        colours: kC,
        srgb: GC,
        paletteAt: vC,
        pixelsAt: pC
      } = FC;
      const nC = [...IC];
      gC(nC, "IHDR", [...cC(zC), ...cC(wC), 8, 3, 0, 0, 0]), GC && gC(nC, "sRGB", [0]);
      const MC = [],
        NC = [];
      for (let IC = vC; IC < vC + 4 * kC; IC += 4) MC.push(CC[IC], CC[IC + 1], CC[IC + 2]), 255 !== CC[IC + 3] && NC.push(CC[IC + 3]);
      gC(nC, "PLTE", MC), NC.length > 0 && gC(nC, "tRNS", NC);
      const iC = [];
      for (let IC = 0; IC < wC; IC++) {
        iC.push(0);
        for (let FC = 0; FC < zC; FC++) iC.push(CC[pC + IC * zC + FC])
      }
      return gC(nC, "IDAT", yC(iC)), gC(nC, "IEND", []), nC
    }

    function GC(CC) {
      const FC = 4 + new DataView(CC.buffer, CC.byteOffset).getUint32(0, !0),
        zC = (new TextDecoder).decode(CC.subarray(4, FC)).split("\n"),
        IC = new Map;
      let wC = FC + 4 * zC.length;
      for (const [kC, pC] of zC.entries()) {
        const [zC, cC, gC, yC] = CC.subarray(FC + 4 * kC);
        IC.set(pC, {
          width: zC,
          height: cC,
          colours: gC + 1,
          srgb: 1 === yC,
          paletteAt: wC,
          pixelsAt: 0
        }), wC += 4 * (gC + 1)
      }
      let cC = wC;
      for (const kC of IC.values()) kC.pixelsAt = cC, cC += kC.width * kC.height;
      if (cC !== CC.length) throw new Error(`the sheet's sprites end at ${cC} of its ${CC.length} bytes`);
      const gC = new Map;
      let yC = CC;
      const GC = CC => {
          const FC = IC.get(CC);
          var zC;
          if (void 0 === FC || null === yC) return null !== (zC = gC.get(CC)) && void 0 !== zC ? zC : null;
          const wC = `data:image/png;base64,${btoa(String.fromCharCode(...kC(yC,FC)))}`;
          return gC.set(CC, wC), IC.delete(CC), 0 === IC.size && (yC = null), wC
        },
        vC = IC.keys();
      return {
        made: CC => {
          var FC;
          return null !== (FC = gC.get(CC)) && void 0 !== FC ? FC : null
        },
        make: GC,
        makeNext: () => {
          const CC = vC.next();
          return !0 !== CC.done && GC(CC.value), IC.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);