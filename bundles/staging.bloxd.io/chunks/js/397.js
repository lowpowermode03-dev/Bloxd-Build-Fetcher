export const id = 397;
export const ids = [397];
export const modules = {
  56258: (DD, ED, aD) => {
    function cD(DD) {
      return Math.floor(DD / 8)
    }

    function mD(DD) {
      return 1 << DD % 8
    }
    aD.d(ED, {
      OptimizeIndices: () => TD
    });
    class kD {
      constructor(DD) {
        this.size = DD, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(DD) {
        if (DD >= this.size) throw new RangeError("Bit index out of range");
        const ED = cD(DD),
          aD = mD(DD);
        return 0 !== (this._byteArray[ED] & aD)
      }
      set(DD, ED) {
        if (DD >= this.size) throw new RangeError("Bit index out of range");
        const aD = cD(DD),
          kD = mD(DD);
        ED ? this._byteArray[aD] |= kD : this._byteArray[aD] &= ~kD
      }
    }

    function TD(DD) {
      const ED = [],
        aD = DD.length / 3;
      for (let kD = 0; kD < aD; kD++) ED.push([DD[3 * kD], DD[3 * kD + 1], DD[3 * kD + 2]]);
      const cD = new Map;
      for (let kD = 0; kD < ED.length; kD++) {
        const DD = ED[kD];
        for (const ED of DD) {
          let DD = cD.get(ED);
          DD || cD.set(ED, DD = []), DD.push(kD)
        }
      }
      const mD = new kD(aD),
        TD = [],
        vD = DD => {
          const aD = [DD];
          for (; aD.length > 0;) {
            const DD = aD.pop();
            if (!mD.get(DD)) {
              mD.set(DD, !0), TD.push(ED[DD]);
              for (const kD of ED[DD]) {
                const DD = cD.get(kD);
                if (!DD) return;
                for (const ED of DD) mD.get(ED) || aD.push(ED)
              }
            }
          }
        };
      for (let kD = 0; kD < aD; kD++) mD.get(kD) || vD(kD);
      let nD = 0;
      for (const kD of TD) DD[nD++] = kD[0], DD[nD++] = kD[1], DD[nD++] = kD[2]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);