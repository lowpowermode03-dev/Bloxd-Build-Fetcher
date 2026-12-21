export const id = 383;
export const ids = [383];
export const modules = {
  54733: (EE, mE, XE) => {
    function uE(EE) {
      return Math.floor(EE / 8)
    }

    function OE(EE) {
      return 1 << EE % 8
    }
    XE.d(mE, {
      OptimizeIndices: () => lE
    });
    class pE {
      constructor(EE) {
        this.size = EE, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(EE) {
        if (EE >= this.size) throw new RangeError("Bit index out of range");
        const mE = uE(EE),
          XE = OE(EE);
        return 0 !== (this._byteArray[mE] & XE)
      }
      set(EE, mE) {
        if (EE >= this.size) throw new RangeError("Bit index out of range");
        const XE = uE(EE),
          pE = OE(EE);
        mE ? this._byteArray[XE] |= pE : this._byteArray[XE] &= ~pE
      }
    }

    function lE(EE) {
      const mE = [],
        XE = EE.length / 3;
      for (let pE = 0; pE < XE; pE++) mE.push([EE[3 * pE], EE[3 * pE + 1], EE[3 * pE + 2]]);
      const uE = new Map;
      for (let pE = 0; pE < mE.length; pE++) {
        const EE = mE[pE];
        for (const mE of EE) {
          let EE = uE.get(mE);
          EE || uE.set(mE, EE = []), EE.push(pE)
        }
      }
      const OE = new pE(XE),
        lE = [],
        UE = EE => {
          const XE = [EE];
          for (; XE.length > 0;) {
            const EE = XE.pop();
            if (!OE.get(EE)) {
              OE.set(EE, !0), lE.push(mE[EE]);
              for (const pE of mE[EE]) {
                const EE = uE.get(pE);
                if (!EE) return;
                for (const mE of EE) OE.get(mE) || XE.push(mE)
              }
            }
          }
        };
      for (let pE = 0; pE < XE; pE++) OE.get(pE) || UE(pE);
      let DE = 0;
      for (const pE of lE) EE[DE++] = pE[0], EE[DE++] = pE[1], EE[DE++] = pE[2]
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);