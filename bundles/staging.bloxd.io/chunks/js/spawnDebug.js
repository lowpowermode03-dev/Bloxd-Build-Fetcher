export const id = 74;
export const ids = [74];
export const modules = {
  55238: (VV, GV, FV) => {
    FV.d(GV, {
      SpawnDebug: () => KV
    });
    var kV = FV(1754);
    const iV = 6e4;

    function lV(VV) {
      return `${VV[0].toFixed(1)}, ${VV[1].toFixed(1)}, ${VV[2].toFixed(1)}`
    }

    function fV(VV) {
      return VV ? "stored" : "NOT stored"
    }
    class KV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = VV, this.now = GV, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = VV, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, kV.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(VV) {
        return [this.source.chunkLoaded(VV[0], VV[1], VV[2]), this.source.chunkLoaded(VV[0], VV[1] - 1, VV[2])]
      }
      poll() {
        const VV = this.now(),
          GV = this.position,
          FV = this.source.position(GV) && Number.isFinite(GV[0]) && Number.isFinite(GV[1]) && Number.isFinite(GV[2]);
        if (this.spawnMs < 0) {
          if (FV) {
            this.spawnMs = VV;
            const [FV, iV] = this.chunks(GV);
            (0, kV.l)("spawn", `spawn at ${lV(GV)}, ${Math.round(VV-this.joinedMs)} ms after join: chunk ${fV(FV)}, chunk under ${fV(iV)}`), FV && iV && this.stop()
          } else VV - this.joinedMs >= iV && ((0, kV.l)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [KV, yV] = FV ? this.chunks(GV) : [!1, !1];
        if (KV && yV)(0, kV.l)("spawn", `chunk and chunk under stored ${Math.round(VV-this.spawnMs)} ms after spawn, at ${lV(GV)}`), this.stop();
        else if (VV - this.spawnMs >= iV) {
          const VV = FV ? `at ${lV(GV)}: chunk ${fV(KV)}, chunk under ${fV(yV)}` : "position unknown";
          (0, kV.l)("spawn", `chunks still not both stored 60 s after spawn, ${VV}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);