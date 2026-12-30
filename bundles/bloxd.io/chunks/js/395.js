export const id = 395;
export const ids = [395];
export const modules = {
  55890: (ww, dw, xw) => {
    function sw(ww) {
      return Math.floor(ww / 8)
    }

    function Kw(ww) {
      return 1 << ww % 8
    }
    xw.d(dw, {
      OptimizeIndices: () => vw
    });
    class ow {
      constructor(ww) {
        this.size = ww, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ww) {
        if (ww >= this.size) throw new RangeError("Bit index out of range");
        const dw = sw(ww),
          xw = Kw(ww);
        return 0 !== (this._byteArray[dw] & xw)
      }
      set(ww, dw) {
        if (ww >= this.size) throw new RangeError("Bit index out of range");
        const xw = sw(ww),
          ow = Kw(ww);
        dw ? this._byteArray[xw] |= ow : this._byteArray[xw] &= ~ow
      }
    }

    function vw(ww) {
      const dw = [],
        xw = ww.length / 3;
      for (let ow = 0; ow < xw; ow++) dw.push([ww[3 * ow], ww[3 * ow + 1], ww[3 * ow + 2]]);
      const sw = new Map;
      for (let ow = 0; ow < dw.length; ow++) {
        const ww = dw[ow];
        for (const dw of ww) {
          let ww = sw.get(dw);
          ww || sw.set(dw, ww = []), ww.push(ow)
        }
      }
      const Kw = new ow(xw),
        vw = [],
        Ow = ww => {
          const xw = [ww];
          for (; xw.length > 0;) {
            const ww = xw.pop();
            if (!Kw.get(ww)) {
              Kw.set(ww, !0), vw.push(dw[ww]);
              for (const ow of dw[ww]) {
                const ww = sw.get(ow);
                if (!ww) return;
                for (const dw of ww) Kw.get(dw) || xw.push(dw)
              }
            }
          }
        };
      for (let ow = 0; ow < xw; ow++) Kw.get(ow) || Ow(ow);
      let Ww = 0;
      for (const ow of vw) ww[Ww++] = ow[0], ww[Ww++] = ow[1], ww[Ww++] = ow[2]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);