export const id = 76;
export const ids = [76];
export const modules = {
  56603: (UU, pU, aU) => {
    aU.d(pU, {
      SpawnDebug: () => HU
    });
    var EU = aU(2387);
    const cU = 6e4;

    function XU(UU) {
      return `${UU[0].toFixed(1)}, ${UU[1].toFixed(1)}, ${UU[2].toFixed(1)}`
    }

    function dU(UU) {
      return UU ? "stored" : "NOT stored"
    }
    class HU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = UU, this.now = pU, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = UU, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, EU.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(UU) {
        return [this.source.chunkLoaded(UU[0], UU[1], UU[2]), this.source.chunkLoaded(UU[0], UU[1] - 1, UU[2])]
      }
      poll() {
        const UU = this.now(),
          pU = this.position,
          aU = this.source.position(pU) && Number.isFinite(pU[0]) && Number.isFinite(pU[1]) && Number.isFinite(pU[2]);
        if (this.spawnMs < 0) {
          if (aU) {
            this.spawnMs = UU;
            const [aU, cU] = this.chunks(pU);
            (0, EU.h)("spawn", `spawn at ${XU(pU)}, ${Math.round(UU-this.joinedMs)} ms after join: chunk ${dU(aU)}, chunk under ${dU(cU)}`), aU && cU && this.stop()
          } else UU - this.joinedMs >= cU && ((0, EU.h)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [HU, sU] = aU ? this.chunks(pU) : [!1, !1];
        if (HU && sU)(0, EU.h)("spawn", `chunk and chunk under stored ${Math.round(UU-this.spawnMs)} ms after spawn, at ${XU(pU)}`), this.stop();
        else if (UU - this.spawnMs >= cU) {
          const UU = aU ? `at ${XU(pU)}: chunk ${dU(HU)}, chunk under ${dU(sU)}` : "position unknown";
          (0, EU.h)("spawn", `chunks still not both stored 60 s after spawn, ${UU}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);