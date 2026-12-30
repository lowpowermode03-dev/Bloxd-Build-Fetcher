export const id = 76;
export const ids = [76];
export const modules = {
  56167: (mm, Hm, Um) => {
    Um.d(Hm, {
      SpawnDebug: () => Bm
    });
    var dm = Um(2342);
    const xm = 6e4;

    function Am(mm) {
      return `${mm[0].toFixed(1)}, ${mm[1].toFixed(1)}, ${mm[2].toFixed(1)}`
    }

    function Dm(mm) {
      return mm ? "stored" : "NOT stored"
    }
    class Bm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = mm, this.now = Hm, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = mm, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, dm.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(mm) {
        return [this.source.chunkLoaded(mm[0], mm[1], mm[2]), this.source.chunkLoaded(mm[0], mm[1] - 1, mm[2])]
      }
      poll() {
        const mm = this.now(),
          Hm = this.position,
          Um = this.source.position(Hm) && Number.isFinite(Hm[0]) && Number.isFinite(Hm[1]) && Number.isFinite(Hm[2]);
        if (this.spawnMs < 0) {
          if (Um) {
            this.spawnMs = mm;
            const [Um, xm] = this.chunks(Hm);
            (0, dm.j)("spawn", `spawn at ${Am(Hm)}, ${Math.round(mm-this.joinedMs)} ms after join: chunk ${Dm(Um)}, chunk under ${Dm(xm)}`), Um && xm && this.stop()
          } else mm - this.joinedMs >= xm && ((0, dm.j)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [Bm, Pm] = Um ? this.chunks(Hm) : [!1, !1];
        if (Bm && Pm)(0, dm.j)("spawn", `chunk and chunk under stored ${Math.round(mm-this.spawnMs)} ms after spawn, at ${Am(Hm)}`), this.stop();
        else if (mm - this.spawnMs >= xm) {
          const mm = Um ? `at ${Am(Hm)}: chunk ${Dm(Bm)}, chunk under ${Dm(Pm)}` : "position unknown";
          (0, dm.j)("spawn", `chunks still not both stored 60 s after spawn, ${mm}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);