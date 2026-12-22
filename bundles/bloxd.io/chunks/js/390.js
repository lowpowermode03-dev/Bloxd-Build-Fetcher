export const id = 390;
export const ids = [390];
export const modules = {
  55413: (II, LI, eI) => {
    function AI(II) {
      return Math.floor(II / 8)
    }

    function XI(II) {
      return 1 << II % 8
    }
    eI.d(LI, {
      OptimizeIndices: () => KI
    });
    class aI {
      constructor(II) {
        this.size = II, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(II) {
        if (II >= this.size) throw new RangeError("Bit index out of range");
        const LI = AI(II),
          eI = XI(II);
        return 0 !== (this._byteArray[LI] & eI)
      }
      set(II, LI) {
        if (II >= this.size) throw new RangeError("Bit index out of range");
        const eI = AI(II),
          aI = XI(II);
        LI ? this._byteArray[eI] |= aI : this._byteArray[eI] &= ~aI
      }
    }

    function KI(II) {
      const LI = [],
        eI = II.length / 3;
      for (let aI = 0; aI < eI; aI++) LI.push([II[3 * aI], II[3 * aI + 1], II[3 * aI + 2]]);
      const AI = new Map;
      for (let aI = 0; aI < LI.length; aI++) {
        const II = LI[aI];
        for (const LI of II) {
          let II = AI.get(LI);
          II || AI.set(LI, II = []), II.push(aI)
        }
      }
      const XI = new aI(eI),
        KI = [],
        SI = II => {
          const eI = [II];
          for (; eI.length > 0;) {
            const II = eI.pop();
            if (!XI.get(II)) {
              XI.set(II, !0), KI.push(LI[II]);
              for (const aI of LI[II]) {
                const II = AI.get(aI);
                if (!II) return;
                for (const LI of II) XI.get(LI) || eI.push(LI)
              }
            }
          }
        };
      for (let aI = 0; aI < eI; aI++) XI.get(aI) || SI(aI);
      let fI = 0;
      for (const aI of KI) II[fI++] = aI[0], II[fI++] = aI[1], II[fI++] = aI[2]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);