export const id = 395;
export const ids = [395];
export const modules = {
  56114: (mm, Hm, Um) => {
    function dm(mm) {
      return Math.floor(mm / 8)
    }

    function xm(mm) {
      return 1 << mm % 8
    }
    Um.d(Hm, {
      OptimizeIndices: () => Dm
    });
    class Am {
      constructor(mm) {
        this.size = mm, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(mm) {
        if (mm >= this.size) throw new RangeError("Bit index out of range");
        const Hm = dm(mm),
          Um = xm(mm);
        return 0 !== (this._byteArray[Hm] & Um)
      }
      set(mm, Hm) {
        if (mm >= this.size) throw new RangeError("Bit index out of range");
        const Um = dm(mm),
          Am = xm(mm);
        Hm ? this._byteArray[Um] |= Am : this._byteArray[Um] &= ~Am
      }
    }

    function Dm(mm) {
      const Hm = [],
        Um = mm.length / 3;
      for (let Am = 0; Am < Um; Am++) Hm.push([mm[3 * Am], mm[3 * Am + 1], mm[3 * Am + 2]]);
      const dm = new Map;
      for (let Am = 0; Am < Hm.length; Am++) {
        const mm = Hm[Am];
        for (const Hm of mm) {
          let mm = dm.get(Hm);
          mm || dm.set(Hm, mm = []), mm.push(Am)
        }
      }
      const xm = new Am(Um),
        Dm = [],
        Bm = mm => {
          const Um = [mm];
          for (; Um.length > 0;) {
            const mm = Um.pop();
            if (!xm.get(mm)) {
              xm.set(mm, !0), Dm.push(Hm[mm]);
              for (const Am of Hm[mm]) {
                const mm = dm.get(Am);
                if (!mm) return;
                for (const Hm of mm) xm.get(Hm) || Um.push(Hm)
              }
            }
          }
        };
      for (let Am = 0; Am < Um; Am++) xm.get(Am) || Bm(Am);
      let Pm = 0;
      for (const Am of Dm) mm[Pm++] = Am[0], mm[Pm++] = Am[1], mm[Pm++] = Am[2]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);