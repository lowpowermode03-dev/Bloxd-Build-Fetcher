export const id = 52;
export const ids = [52];
export const modules = {
  66189: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      MADE_ON_ASK_PER_FRAME: () => kD,
      PacedItemSprites: () => TD,
      SLICE_MS: () => mD
    });
    var cD = aD(905);
    const mD = 4,
      kD = 8;
    class TD {
      constructor(DD) {
        this.sheet = DD, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(DD) {
        const ED = this.sheet.made(DD);
        if (null !== ED || this.madeThisFrame >= kD) return ED;
        const aD = this.sheet.make(DD);
        return null !== aD && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), aD
      }
      resume() {
        this.cancelIdle ??= (0, cD.f)((DD => {
          this.cancelIdle = null;
          const ED = !0 === DD.didTimeout ? mD : Math.min(mD, DD.timeRemaining()),
            aD = performance.now();
          let cD;
          do {
            cD = this.sheet.makeNext()
          } while (cD && performance.now() - aD < ED);
          cD && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var DD;
        null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.cancelIdle = null
      }
    }
  },
  66180: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      readItemSpriteSheet: () => nD
    });
    const cD = [137, 80, 78, 71, 13, 10, 26, 10],
      mD = Uint32Array.from({
        length: 256
      }, ((DD, ED) => {
        let aD = ED;
        for (let cD = 0; cD < 8; cD++) aD = 1 & aD ? 3988292384 ^ aD >>> 1 : aD >>> 1;
        return aD
      }));

    function kD(DD) {
      return [DD >>> 24, DD >>> 16 & 255, DD >>> 8 & 255, 255 & DD]
    }

    function TD(DD, ED, aD) {
      DD.push(...kD(aD.length));
      const cD = DD.length;
      for (let mD = 0; mD < ED.length; mD++) DD.push(ED.charCodeAt(mD));
      for (const mD of aD) DD.push(mD);
      let TD = 4294967295;
      for (let kD = cD; kD < DD.length; kD++) TD = mD[255 & (TD ^ DD[kD])] ^ TD >>> 8;
      DD.push(...kD((4294967295 ^ TD) >>> 0))
    }

    function vD(DD, ED) {
      let {
        width: aD,
        height: mD,
        colours: vD,
        srgb: nD,
        paletteAt: sD,
        pixelsAt: ID
      } = ED;
      const uD = [...cD];
      TD(uD, "IHDR", [...kD(aD), ...kD(mD), 8, 3, 0, 0, 0]), nD && TD(uD, "sRGB", [0]);
      const yD = [],
        SD = [];
      for (let cD = sD; cD < sD + 4 * vD; cD += 4) yD.push(DD[cD], DD[cD + 1], DD[cD + 2]), 255 !== DD[cD + 3] && SD.push(DD[cD + 3]);
      TD(uD, "PLTE", yD), SD.length > 0 && TD(uD, "tRNS", SD);
      const CD = [];
      for (let cD = 0; cD < mD; cD++) {
        CD.push(0);
        for (let ED = 0; ED < aD; ED++) CD.push(DD[ID + cD * aD + ED])
      }
      return TD(uD, "IDAT", function(DD) {
        let ED = 1,
          aD = 0;
        for (const mD of DD) ED = (ED + mD) % 65521, aD = (aD + ED) % 65521;
        const {
          length: cD
        } = DD;
        return [120, 1, 1, 255 & cD, cD >>> 8, 255 & ~cD, ~cD >>> 8 & 255, ...DD, ...kD((aD << 16 | ED) >>> 0)]
      }(CD)), TD(uD, "IEND", []), uD
    }

    function nD(DD) {
      const ED = 4 + new DataView(DD.buffer, DD.byteOffset).getUint32(0, !0),
        aD = (new TextDecoder).decode(DD.subarray(4, ED)).split("\n"),
        cD = new Map;
      let mD = ED + 4 * aD.length;
      for (const [vD, uD] of aD.entries()) {
        const [aD, kD, TD, nD] = DD.subarray(ED + 4 * vD);
        cD.set(uD, {
          width: aD,
          height: kD,
          colours: TD + 1,
          srgb: 1 === nD,
          paletteAt: mD,
          pixelsAt: 0
        }), mD += 4 * (TD + 1)
      }
      let kD = mD;
      for (const vD of cD.values()) vD.pixelsAt = kD, kD += vD.width * vD.height;
      if (kD !== DD.length) throw new Error(`the sheet's sprites end at ${kD} of its ${DD.length} bytes`);
      const TD = new Map;
      let nD = DD;
      const sD = DD => {
          const ED = cD.get(DD);
          var aD;
          if (void 0 === ED || null === nD) return null !== (aD = TD.get(DD)) && void 0 !== aD ? aD : null;
          const mD = `data:image/png;base64,${btoa(String.fromCharCode(...vD(nD,ED)))}`;
          return TD.set(DD, mD), cD.delete(DD), 0 === cD.size && (nD = null), mD
        },
        ID = cD.keys();
      return {
        made: DD => {
          var ED;
          return null !== (ED = TD.get(DD)) && void 0 !== ED ? ED : null
        },
        make: sD,
        makeNext: () => {
          const DD = ID.next();
          return !0 !== DD.done && sD(DD.value), cD.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);