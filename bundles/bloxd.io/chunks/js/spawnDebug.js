export const id = 74;
export const ids = [74];
export const modules = {
  55382: (FF, LF, yF) => {
    yF.d(LF, {
      SpawnDebug: () => pF
    });
    var EF = yF(1669);
    const VF = 6e4;

    function UF(FF) {
      return `${FF[0].toFixed(1)}, ${FF[1].toFixed(1)}, ${FF[2].toFixed(1)}`
    }

    function ZF(FF) {
      return FF ? "stored" : "NOT stored"
    }
    class pF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = FF, this.now = LF, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = FF, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, EF.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(FF) {
        return [this.source.chunkLoaded(FF[0], FF[1], FF[2]), this.source.chunkLoaded(FF[0], FF[1] - 1, FF[2])]
      }
      poll() {
        const FF = this.now(),
          LF = this.position,
          yF = this.source.position(LF) && Number.isFinite(LF[0]) && Number.isFinite(LF[1]) && Number.isFinite(LF[2]);
        if (this.spawnMs < 0) {
          if (yF) {
            this.spawnMs = FF;
            const [yF, VF] = this.chunks(LF);
            (0, EF.i)("spawn", `spawn at ${UF(LF)}, ${Math.round(FF-this.joinedMs)} ms after join: chunk ${ZF(yF)}, chunk under ${ZF(VF)}`), yF && VF && this.stop()
          } else FF - this.joinedMs >= VF && ((0, EF.i)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [pF, uF] = yF ? this.chunks(LF) : [!1, !1];
        if (pF && uF)(0, EF.i)("spawn", `chunk and chunk under stored ${Math.round(FF-this.spawnMs)} ms after spawn, at ${UF(LF)}`), this.stop();
        else if (FF - this.spawnMs >= VF) {
          const FF = yF ? `at ${UF(LF)}: chunk ${ZF(pF)}, chunk under ${ZF(uF)}` : "position unknown";
          (0, EF.i)("spawn", `chunks still not both stored 60 s after spawn, ${FF}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);