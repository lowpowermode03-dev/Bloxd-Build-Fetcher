export const id = 399;
export const ids = [399];
export const modules = {
  56080: (CC, FC, zC) => {
    function IC(CC) {
      return Math.floor(CC / 8)
    }

    function wC(CC) {
      return 1 << CC % 8
    }
    zC.d(FC, {
      OptimizeIndices: () => gC
    });
    class cC {
      constructor(CC) {
        this.size = CC, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(CC) {
        if (CC >= this.size) throw new RangeError("Bit index out of range");
        const FC = IC(CC),
          zC = wC(CC);
        return 0 !== (this._byteArray[FC] & zC)
      }
      set(CC, FC) {
        if (CC >= this.size) throw new RangeError("Bit index out of range");
        const zC = IC(CC),
          cC = wC(CC);
        FC ? this._byteArray[zC] |= cC : this._byteArray[zC] &= ~cC
      }
    }

    function gC(CC) {
      const FC = [],
        zC = CC.length / 3;
      for (let cC = 0; cC < zC; cC++) FC.push([CC[3 * cC], CC[3 * cC + 1], CC[3 * cC + 2]]);
      const IC = new Map;
      for (let cC = 0; cC < FC.length; cC++) {
        const CC = FC[cC];
        for (const FC of CC) {
          let CC = IC.get(FC);
          CC || IC.set(FC, CC = []), CC.push(cC)
        }
      }
      const wC = new cC(zC),
        gC = [],
        yC = CC => {
          const zC = [CC];
          for (; zC.length > 0;) {
            const CC = zC.pop();
            if (!wC.get(CC)) {
              wC.set(CC, !0), gC.push(FC[CC]);
              for (const cC of FC[CC]) {
                const CC = IC.get(cC);
                if (!CC) return;
                for (const FC of CC) wC.get(FC) || zC.push(FC)
              }
            }
          }
        };
      for (let cC = 0; cC < zC; cC++) wC.get(cC) || yC(cC);
      let kC = 0;
      for (const cC of gC) CC[kC++] = cC[0], CC[kC++] = cC[1], CC[kC++] = cC[2]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);