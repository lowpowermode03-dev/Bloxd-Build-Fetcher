export const id = 74;
export const ids = [74];
export const modules = {
  55480: (II, LI, eI) => {
    eI.d(LI, {
      SpawnDebug: () => SI
    });
    var AI = eI(1615);
    const XI = 6e4;

    function aI(II) {
      return `${II[0].toFixed(1)}, ${II[1].toFixed(1)}, ${II[2].toFixed(1)}`
    }

    function KI(II) {
      return II ? "stored" : "NOT stored"
    }
    class SI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = II, this.now = LI, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = II, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, AI.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(II) {
        return [this.source.chunkLoaded(II[0], II[1], II[2]), this.source.chunkLoaded(II[0], II[1] - 1, II[2])]
      }
      poll() {
        const II = this.now(),
          LI = this.position,
          eI = this.source.position(LI) && Number.isFinite(LI[0]) && Number.isFinite(LI[1]) && Number.isFinite(LI[2]);
        if (this.spawnMs < 0) {
          if (eI) {
            this.spawnMs = II;
            const [eI, XI] = this.chunks(LI);
            (0, AI.l)("spawn", `spawn at ${aI(LI)}, ${Math.round(II-this.joinedMs)} ms after join: chunk ${KI(eI)}, chunk under ${KI(XI)}`), eI && XI && this.stop()
          } else II - this.joinedMs >= XI && ((0, AI.l)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [SI, fI] = eI ? this.chunks(LI) : [!1, !1];
        if (SI && fI)(0, AI.l)("spawn", `chunk and chunk under stored ${Math.round(II-this.spawnMs)} ms after spawn, at ${aI(LI)}`), this.stop();
        else if (II - this.spawnMs >= XI) {
          const II = eI ? `at ${aI(LI)}: chunk ${KI(SI)}, chunk under ${KI(fI)}` : "position unknown";
          (0, AI.l)("spawn", `chunks still not both stored 60 s after spawn, ${II}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);