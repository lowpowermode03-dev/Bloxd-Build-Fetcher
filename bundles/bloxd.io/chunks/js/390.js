export const id = 390;
export const ids = [390];
export const modules = {
  55324: (FF, LF, yF) => {
    function EF(FF) {
      return Math.floor(FF / 8)
    }

    function VF(FF) {
      return 1 << FF % 8
    }
    yF.d(LF, {
      OptimizeIndices: () => ZF
    });
    class UF {
      constructor(FF) {
        this.size = FF, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(FF) {
        if (FF >= this.size) throw new RangeError("Bit index out of range");
        const LF = EF(FF),
          yF = VF(FF);
        return 0 !== (this._byteArray[LF] & yF)
      }
      set(FF, LF) {
        if (FF >= this.size) throw new RangeError("Bit index out of range");
        const yF = EF(FF),
          UF = VF(FF);
        LF ? this._byteArray[yF] |= UF : this._byteArray[yF] &= ~UF
      }
    }

    function ZF(FF) {
      const LF = [],
        yF = FF.length / 3;
      for (let UF = 0; UF < yF; UF++) LF.push([FF[3 * UF], FF[3 * UF + 1], FF[3 * UF + 2]]);
      const EF = new Map;
      for (let UF = 0; UF < LF.length; UF++) {
        const FF = LF[UF];
        for (const LF of FF) {
          let FF = EF.get(LF);
          FF || EF.set(LF, FF = []), FF.push(UF)
        }
      }
      const VF = new UF(yF),
        ZF = [],
        pF = FF => {
          const yF = [FF];
          for (; yF.length > 0;) {
            const FF = yF.pop();
            if (!VF.get(FF)) {
              VF.set(FF, !0), ZF.push(LF[FF]);
              for (const UF of LF[FF]) {
                const FF = EF.get(UF);
                if (!FF) return;
                for (const LF of FF) VF.get(LF) || yF.push(LF)
              }
            }
          }
        };
      for (let UF = 0; UF < yF; UF++) VF.get(UF) || pF(UF);
      let uF = 0;
      for (const UF of ZF) FF[uF++] = UF[0], FF[uF++] = UF[1], FF[uF++] = UF[2]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);