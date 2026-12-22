export const id = 390;
export const ids = [390];
export const modules = {
  55297: (kk, mk, Gk) => {
    function Qk(kk) {
      return Math.floor(kk / 8)
    }

    function hk(kk) {
      return 1 << kk % 8
    }
    Gk.d(mk, {
      OptimizeIndices: () => xk
    });
    class ck {
      constructor(kk) {
        this.size = kk, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(kk) {
        if (kk >= this.size) throw new RangeError("Bit index out of range");
        const mk = Qk(kk),
          Gk = hk(kk);
        return 0 !== (this._byteArray[mk] & Gk)
      }
      set(kk, mk) {
        if (kk >= this.size) throw new RangeError("Bit index out of range");
        const Gk = Qk(kk),
          ck = hk(kk);
        mk ? this._byteArray[Gk] |= ck : this._byteArray[Gk] &= ~ck
      }
    }

    function xk(kk) {
      const mk = [],
        Gk = kk.length / 3;
      for (let ck = 0; ck < Gk; ck++) mk.push([kk[3 * ck], kk[3 * ck + 1], kk[3 * ck + 2]]);
      const Qk = new Map;
      for (let ck = 0; ck < mk.length; ck++) {
        const kk = mk[ck];
        for (const mk of kk) {
          let kk = Qk.get(mk);
          kk || Qk.set(mk, kk = []), kk.push(ck)
        }
      }
      const hk = new ck(Gk),
        xk = [],
        Hk = kk => {
          const Gk = [kk];
          for (; Gk.length > 0;) {
            const kk = Gk.pop();
            if (!hk.get(kk)) {
              hk.set(kk, !0), xk.push(mk[kk]);
              for (const ck of mk[kk]) {
                const kk = Qk.get(ck);
                if (!kk) return;
                for (const mk of kk) hk.get(mk) || Gk.push(mk)
              }
            }
          }
        };
      for (let ck = 0; ck < Gk; ck++) hk.get(ck) || Hk(ck);
      let Jk = 0;
      for (const ck of xk) kk[Jk++] = ck[0], kk[Jk++] = ck[1], kk[Jk++] = ck[2]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);