export const id = 391;
export const ids = [391];
export const modules = {
  55343: (tt, rt, Bt) => {
    function kt(tt) {
      return Math.floor(tt / 8)
    }

    function St(tt) {
      return 1 << tt % 8
    }
    Bt.d(rt, {
      OptimizeIndices: () => gt
    });
    class Nt {
      constructor(tt) {
        this.size = tt, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(tt) {
        if (tt >= this.size) throw new RangeError("Bit index out of range");
        const rt = kt(tt),
          Bt = St(tt);
        return 0 !== (this._byteArray[rt] & Bt)
      }
      set(tt, rt) {
        if (tt >= this.size) throw new RangeError("Bit index out of range");
        const Bt = kt(tt),
          Nt = St(tt);
        rt ? this._byteArray[Bt] |= Nt : this._byteArray[Bt] &= ~Nt
      }
    }

    function gt(tt) {
      const rt = [],
        Bt = tt.length / 3;
      for (let Nt = 0; Nt < Bt; Nt++) rt.push([tt[3 * Nt], tt[3 * Nt + 1], tt[3 * Nt + 2]]);
      const kt = new Map;
      for (let Nt = 0; Nt < rt.length; Nt++) {
        const tt = rt[Nt];
        for (const rt of tt) {
          let tt = kt.get(rt);
          tt || kt.set(rt, tt = []), tt.push(Nt)
        }
      }
      const St = new Nt(Bt),
        gt = [],
        Lt = tt => {
          const Bt = [tt];
          for (; Bt.length > 0;) {
            const tt = Bt.pop();
            if (!St.get(tt)) {
              St.set(tt, !0), gt.push(rt[tt]);
              for (const Nt of rt[tt]) {
                const tt = kt.get(Nt);
                if (!tt) return;
                for (const rt of tt) St.get(rt) || Bt.push(rt)
              }
            }
          }
        };
      for (let Nt = 0; Nt < Bt; Nt++) St.get(Nt) || Lt(Nt);
      let Yt = 0;
      for (const Nt of gt) tt[Yt++] = Nt[0], tt[Yt++] = Nt[1], tt[Yt++] = Nt[2]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);