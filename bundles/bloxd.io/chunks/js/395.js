export const id = 395;
export const ids = [395];
export const modules = {
  55986: (hh, bh, Bh) => {
    function xh(hh) {
      return Math.floor(hh / 8)
    }

    function Vh(hh) {
      return 1 << hh % 8
    }
    Bh.d(bh, {
      OptimizeIndices: () => Oh
    });
    class kh {
      constructor(hh) {
        this.size = hh, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(hh) {
        if (hh >= this.size) throw new RangeError("Bit index out of range");
        const bh = xh(hh),
          Bh = Vh(hh);
        return 0 !== (this._byteArray[bh] & Bh)
      }
      set(hh, bh) {
        if (hh >= this.size) throw new RangeError("Bit index out of range");
        const Bh = xh(hh),
          kh = Vh(hh);
        bh ? this._byteArray[Bh] |= kh : this._byteArray[Bh] &= ~kh
      }
    }

    function Oh(hh) {
      const bh = [],
        Bh = hh.length / 3;
      for (let kh = 0; kh < Bh; kh++) bh.push([hh[3 * kh], hh[3 * kh + 1], hh[3 * kh + 2]]);
      const xh = new Map;
      for (let kh = 0; kh < bh.length; kh++) {
        const hh = bh[kh];
        for (const bh of hh) {
          let hh = xh.get(bh);
          hh || xh.set(bh, hh = []), hh.push(kh)
        }
      }
      const Vh = new kh(Bh),
        Oh = [],
        vh = hh => {
          const Bh = [hh];
          for (; Bh.length > 0;) {
            const hh = Bh.pop();
            if (!Vh.get(hh)) {
              Vh.set(hh, !0), Oh.push(bh[hh]);
              for (const kh of bh[hh]) {
                const hh = xh.get(kh);
                if (!hh) return;
                for (const bh of hh) Vh.get(bh) || Bh.push(bh)
              }
            }
          }
        };
      for (let kh = 0; kh < Bh; kh++) Vh.get(kh) || vh(kh);
      let Zh = 0;
      for (const kh of Oh) hh[Zh++] = kh[0], hh[Zh++] = kh[1], hh[Zh++] = kh[2]
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);