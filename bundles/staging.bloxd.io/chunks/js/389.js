export const id = 389;
export const ids = [389];
export const modules = {
  55176: (VV, GV, FV) => {
    function kV(VV) {
      return Math.floor(VV / 8)
    }

    function iV(VV) {
      return 1 << VV % 8
    }
    FV.d(GV, {
      OptimizeIndices: () => fV
    });
    class lV {
      constructor(VV) {
        this.size = VV, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(VV) {
        if (VV >= this.size) throw new RangeError("Bit index out of range");
        const GV = kV(VV),
          FV = iV(VV);
        return 0 !== (this._byteArray[GV] & FV)
      }
      set(VV, GV) {
        if (VV >= this.size) throw new RangeError("Bit index out of range");
        const FV = kV(VV),
          lV = iV(VV);
        GV ? this._byteArray[FV] |= lV : this._byteArray[FV] &= ~lV
      }
    }

    function fV(VV) {
      const GV = [],
        FV = VV.length / 3;
      for (let lV = 0; lV < FV; lV++) GV.push([VV[3 * lV], VV[3 * lV + 1], VV[3 * lV + 2]]);
      const kV = new Map;
      for (let lV = 0; lV < GV.length; lV++) {
        const VV = GV[lV];
        for (const GV of VV) {
          let VV = kV.get(GV);
          VV || kV.set(GV, VV = []), VV.push(lV)
        }
      }
      const iV = new lV(FV),
        fV = [],
        KV = VV => {
          const FV = [VV];
          for (; FV.length > 0;) {
            const VV = FV.pop();
            if (!iV.get(VV)) {
              iV.set(VV, !0), fV.push(GV[VV]);
              for (const lV of GV[VV]) {
                const VV = kV.get(lV);
                if (!VV) return;
                for (const GV of VV) iV.get(GV) || FV.push(GV)
              }
            }
          }
        };
      for (let lV = 0; lV < FV; lV++) iV.get(lV) || KV(lV);
      let yV = 0;
      for (const lV of fV) VV[yV++] = lV[0], VV[yV++] = lV[1], VV[yV++] = lV[2]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);