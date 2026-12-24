export const id = 75;
export const ids = [75];
export const modules = {
  55538: (ii, ui, Ui) => {
    Ui.d(ui, {
      SpawnDebug: () => li
    });
    var ei = Ui(1653);
    const Ri = 6e4;

    function Wi(ii) {
      return `${ii[0].toFixed(1)}, ${ii[1].toFixed(1)}, ${ii[2].toFixed(1)}`
    }

    function mi(ii) {
      return ii ? "stored" : "NOT stored"
    }
    class li {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ii, this.now = ui, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ii, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, ei.m)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ii) {
        return [this.source.chunkLoaded(ii[0], ii[1], ii[2]), this.source.chunkLoaded(ii[0], ii[1] - 1, ii[2])]
      }
      poll() {
        const ii = this.now(),
          ui = this.position,
          Ui = this.source.position(ui) && Number.isFinite(ui[0]) && Number.isFinite(ui[1]) && Number.isFinite(ui[2]);
        if (this.spawnMs < 0) {
          if (Ui) {
            this.spawnMs = ii;
            const [Ui, Ri] = this.chunks(ui);
            (0, ei.m)("spawn", `spawn at ${Wi(ui)}, ${Math.round(ii-this.joinedMs)} ms after join: chunk ${mi(Ui)}, chunk under ${mi(Ri)}`), Ui && Ri && this.stop()
          } else ii - this.joinedMs >= Ri && ((0, ei.m)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [li, Gi] = Ui ? this.chunks(ui) : [!1, !1];
        if (li && Gi)(0, ei.m)("spawn", `chunk and chunk under stored ${Math.round(ii-this.spawnMs)} ms after spawn, at ${Wi(ui)}`), this.stop();
        else if (ii - this.spawnMs >= Ri) {
          const ii = Ui ? `at ${Wi(ui)}: chunk ${mi(li)}, chunk under ${mi(Gi)}` : "position unknown";
          (0, ei.m)("spawn", `chunks still not both stored 60 s after spawn, ${ii}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);