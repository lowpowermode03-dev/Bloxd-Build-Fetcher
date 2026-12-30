export const id = 397;
export const ids = [397];
export const modules = {
  55855: (mm, xm, Qm) => {
    function am(mm) {
      return Math.floor(mm / 8)
    }

    function Xm(mm) {
      return 1 << mm % 8
    }
    Qm.d(xm, {
      OptimizeIndices: () => nm
    });
    class Om {
      constructor(mm) {
        this.size = mm, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(mm) {
        if (mm >= this.size) throw new RangeError("Bit index out of range");
        const xm = am(mm),
          Qm = Xm(mm);
        return 0 !== (this._byteArray[xm] & Qm)
      }
      set(mm, xm) {
        if (mm >= this.size) throw new RangeError("Bit index out of range");
        const Qm = am(mm),
          Om = Xm(mm);
        xm ? this._byteArray[Qm] |= Om : this._byteArray[Qm] &= ~Om
      }
    }

    function nm(mm) {
      const xm = [],
        Qm = mm.length / 3;
      for (let Om = 0; Om < Qm; Om++) xm.push([mm[3 * Om], mm[3 * Om + 1], mm[3 * Om + 2]]);
      const am = new Map;
      for (let Om = 0; Om < xm.length; Om++) {
        const mm = xm[Om];
        for (const xm of mm) {
          let mm = am.get(xm);
          mm || am.set(xm, mm = []), mm.push(Om)
        }
      }
      const Xm = new Om(Qm),
        nm = [],
        gm = mm => {
          const Qm = [mm];
          for (; Qm.length > 0;) {
            const mm = Qm.pop();
            if (!Xm.get(mm)) {
              Xm.set(mm, !0), nm.push(xm[mm]);
              for (const Om of xm[mm]) {
                const mm = am.get(Om);
                if (!mm) return;
                for (const xm of mm) Xm.get(xm) || Qm.push(xm)
              }
            }
          }
        };
      for (let Om = 0; Om < Qm; Om++) Xm.get(Om) || gm(Om);
      let Ym = 0;
      for (const Om of nm) mm[Ym++] = Om[0], mm[Ym++] = Om[1], mm[Ym++] = Om[2]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);