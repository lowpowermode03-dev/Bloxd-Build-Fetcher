export const id = 76;
export const ids = [76];
export const modules = {
  55910: (mm, xm, Qm) => {
    Qm.d(xm, {
      SpawnDebug: () => gm
    });
    var am = Qm(2338);
    const Xm = 6e4;

    function Om(mm) {
      return `${mm[0].toFixed(1)}, ${mm[1].toFixed(1)}, ${mm[2].toFixed(1)}`
    }

    function nm(mm) {
      return mm ? "stored" : "NOT stored"
    }
    class gm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = mm, this.now = xm, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = mm, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, am.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(mm) {
        return [this.source.chunkLoaded(mm[0], mm[1], mm[2]), this.source.chunkLoaded(mm[0], mm[1] - 1, mm[2])]
      }
      poll() {
        const mm = this.now(),
          xm = this.position,
          Qm = this.source.position(xm) && Number.isFinite(xm[0]) && Number.isFinite(xm[1]) && Number.isFinite(xm[2]);
        if (this.spawnMs < 0) {
          if (Qm) {
            this.spawnMs = mm;
            const [Qm, Xm] = this.chunks(xm);
            (0, am.j)("spawn", `spawn at ${Om(xm)}, ${Math.round(mm-this.joinedMs)} ms after join: chunk ${nm(Qm)}, chunk under ${nm(Xm)}`), Qm && Xm && this.stop()
          } else mm - this.joinedMs >= Xm && ((0, am.j)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [gm, Ym] = Qm ? this.chunks(xm) : [!1, !1];
        if (gm && Ym)(0, am.j)("spawn", `chunk and chunk under stored ${Math.round(mm-this.spawnMs)} ms after spawn, at ${Om(xm)}`), this.stop();
        else if (mm - this.spawnMs >= Xm) {
          const mm = Qm ? `at ${Om(xm)}: chunk ${nm(gm)}, chunk under ${nm(Ym)}` : "position unknown";
          (0, am.j)("spawn", `chunks still not both stored 60 s after spawn, ${mm}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);