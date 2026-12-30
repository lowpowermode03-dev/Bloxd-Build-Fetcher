export const id = 395;
export const ids = [395];
export const modules = {
  56058: (KK, wK, iK) => {
    function pK(KK) {
      return Math.floor(KK / 8)
    }

    function aK(KK) {
      return 1 << KK % 8
    }
    iK.d(wK, {
      OptimizeIndices: () => XK
    });
    class AK {
      constructor(KK) {
        this.size = KK, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(KK) {
        if (KK >= this.size) throw new RangeError("Bit index out of range");
        const wK = pK(KK),
          iK = aK(KK);
        return 0 !== (this._byteArray[wK] & iK)
      }
      set(KK, wK) {
        if (KK >= this.size) throw new RangeError("Bit index out of range");
        const iK = pK(KK),
          AK = aK(KK);
        wK ? this._byteArray[iK] |= AK : this._byteArray[iK] &= ~AK
      }
    }

    function XK(KK) {
      const wK = [],
        iK = KK.length / 3;
      for (let AK = 0; AK < iK; AK++) wK.push([KK[3 * AK], KK[3 * AK + 1], KK[3 * AK + 2]]);
      const pK = new Map;
      for (let AK = 0; AK < wK.length; AK++) {
        const KK = wK[AK];
        for (const wK of KK) {
          let KK = pK.get(wK);
          KK || pK.set(wK, KK = []), KK.push(AK)
        }
      }
      const aK = new AK(iK),
        XK = [],
        VK = KK => {
          const iK = [KK];
          for (; iK.length > 0;) {
            const KK = iK.pop();
            if (!aK.get(KK)) {
              aK.set(KK, !0), XK.push(wK[KK]);
              for (const AK of wK[KK]) {
                const KK = pK.get(AK);
                if (!KK) return;
                for (const wK of KK) aK.get(wK) || iK.push(wK)
              }
            }
          }
        };
      for (let AK = 0; AK < iK; AK++) aK.get(AK) || VK(AK);
      let rK = 0;
      for (const AK of XK) KK[rK++] = AK[0], KK[rK++] = AK[1], KK[rK++] = AK[2]
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);