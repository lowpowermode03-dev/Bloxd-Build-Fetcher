export const id = 74;
export const ids = [74];
export const modules = {
  54786: (EE, mE, XE) => {
    XE.d(mE, {
      SpawnDebug: () => UE
    });
    var uE = XE(1726);
    const OE = 6e4;

    function pE(EE) {
      return `${EE[0].toFixed(1)}, ${EE[1].toFixed(1)}, ${EE[2].toFixed(1)}`
    }

    function lE(EE) {
      return EE ? "stored" : "NOT stored"
    }
    class UE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = EE, this.now = mE, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = EE, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, uE.f)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(EE) {
        return [this.source.chunkLoaded(EE[0], EE[1], EE[2]), this.source.chunkLoaded(EE[0], EE[1] - 1, EE[2])]
      }
      poll() {
        const EE = this.now(),
          mE = this.position,
          XE = this.source.position(mE) && Number.isFinite(mE[0]) && Number.isFinite(mE[1]) && Number.isFinite(mE[2]);
        if (this.spawnMs < 0) {
          if (XE) {
            this.spawnMs = EE;
            const [XE, OE] = this.chunks(mE);
            (0, uE.f)("spawn", `spawn at ${pE(mE)}, ${Math.round(EE-this.joinedMs)} ms after join: chunk ${lE(XE)}, chunk under ${lE(OE)}`), XE && OE && this.stop()
          } else EE - this.joinedMs >= OE && ((0, uE.f)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [UE, DE] = XE ? this.chunks(mE) : [!1, !1];
        if (UE && DE)(0, uE.f)("spawn", `chunk and chunk under stored ${Math.round(EE-this.spawnMs)} ms after spawn, at ${pE(mE)}`), this.stop();
        else if (EE - this.spawnMs >= OE) {
          const EE = XE ? `at ${pE(mE)}: chunk ${lE(UE)}, chunk under ${lE(DE)}` : "position unknown";
          (0, uE.f)("spawn", `chunks still not both stored 60 s after spawn, ${EE}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);