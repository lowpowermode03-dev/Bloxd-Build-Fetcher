export const id = 391;
export const ids = [391];
export const modules = {
  55478: (ii, ui, Ui) => {
    function ei(ii) {
      return Math.floor(ii / 8)
    }

    function Ri(ii) {
      return 1 << ii % 8
    }
    Ui.d(ui, {
      OptimizeIndices: () => mi
    });
    class Wi {
      constructor(ii) {
        this.size = ii, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ii) {
        if (ii >= this.size) throw new RangeError("Bit index out of range");
        const ui = ei(ii),
          Ui = Ri(ii);
        return 0 !== (this._byteArray[ui] & Ui)
      }
      set(ii, ui) {
        if (ii >= this.size) throw new RangeError("Bit index out of range");
        const Ui = ei(ii),
          Wi = Ri(ii);
        ui ? this._byteArray[Ui] |= Wi : this._byteArray[Ui] &= ~Wi
      }
    }

    function mi(ii) {
      const ui = [],
        Ui = ii.length / 3;
      for (let Wi = 0; Wi < Ui; Wi++) ui.push([ii[3 * Wi], ii[3 * Wi + 1], ii[3 * Wi + 2]]);
      const ei = new Map;
      for (let Wi = 0; Wi < ui.length; Wi++) {
        const ii = ui[Wi];
        for (const ui of ii) {
          let ii = ei.get(ui);
          ii || ei.set(ui, ii = []), ii.push(Wi)
        }
      }
      const Ri = new Wi(Ui),
        mi = [],
        li = ii => {
          const Ui = [ii];
          for (; Ui.length > 0;) {
            const ii = Ui.pop();
            if (!Ri.get(ii)) {
              Ri.set(ii, !0), mi.push(ui[ii]);
              for (const Wi of ui[ii]) {
                const ii = ei.get(Wi);
                if (!ii) return;
                for (const ui of ii) Ri.get(ui) || Ui.push(ui)
              }
            }
          }
        };
      for (let Wi = 0; Wi < Ui; Wi++) Ri.get(Wi) || li(Wi);
      let Gi = 0;
      for (const Wi of mi) ii[Gi++] = Wi[0], ii[Gi++] = Wi[1], ii[Gi++] = Wi[2]
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);