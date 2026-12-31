export const id = 399;
export const ids = [399];
export const modules = {
  56543: (UU, pU, aU) => {
    function EU(UU) {
      return Math.floor(UU / 8)
    }

    function cU(UU) {
      return 1 << UU % 8
    }
    aU.d(pU, {
      OptimizeIndices: () => dU
    });
    class XU {
      constructor(UU) {
        this.size = UU, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(UU) {
        if (UU >= this.size) throw new RangeError("Bit index out of range");
        const pU = EU(UU),
          aU = cU(UU);
        return 0 !== (this._byteArray[pU] & aU)
      }
      set(UU, pU) {
        if (UU >= this.size) throw new RangeError("Bit index out of range");
        const aU = EU(UU),
          XU = cU(UU);
        pU ? this._byteArray[aU] |= XU : this._byteArray[aU] &= ~XU
      }
    }

    function dU(UU) {
      const pU = [],
        aU = UU.length / 3;
      for (let XU = 0; XU < aU; XU++) pU.push([UU[3 * XU], UU[3 * XU + 1], UU[3 * XU + 2]]);
      const EU = new Map;
      for (let XU = 0; XU < pU.length; XU++) {
        const UU = pU[XU];
        for (const pU of UU) {
          let UU = EU.get(pU);
          UU || EU.set(pU, UU = []), UU.push(XU)
        }
      }
      const cU = new XU(aU),
        dU = [],
        HU = UU => {
          const aU = [UU];
          for (; aU.length > 0;) {
            const UU = aU.pop();
            if (!cU.get(UU)) {
              cU.set(UU, !0), dU.push(pU[UU]);
              for (const XU of pU[UU]) {
                const UU = EU.get(XU);
                if (!UU) return;
                for (const pU of UU) cU.get(pU) || aU.push(pU)
              }
            }
          }
        };
      for (let XU = 0; XU < aU; XU++) cU.get(XU) || HU(XU);
      let sU = 0;
      for (const XU of dU) UU[sU++] = XU[0], UU[sU++] = XU[1], UU[sU++] = XU[2]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);