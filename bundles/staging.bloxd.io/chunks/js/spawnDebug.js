export const id = 76;
export const ids = [76];
export const modules = {
  56322: (DD, ED, aD) => {
    aD.d(ED, {
      SpawnDebug: () => vD
    });
    var cD = aD(2381);
    const mD = 6e4;

    function kD(DD) {
      return `${DD[0].toFixed(1)}, ${DD[1].toFixed(1)}, ${DD[2].toFixed(1)}`
    }

    function TD(DD) {
      return DD ? "stored" : "NOT stored"
    }
    class vD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = DD, this.now = ED, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = DD, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, cD.k)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(DD) {
        return [this.source.chunkLoaded(DD[0], DD[1], DD[2]), this.source.chunkLoaded(DD[0], DD[1] - 1, DD[2])]
      }
      poll() {
        const DD = this.now(),
          ED = this.position,
          aD = this.source.position(ED) && Number.isFinite(ED[0]) && Number.isFinite(ED[1]) && Number.isFinite(ED[2]);
        if (this.spawnMs < 0) {
          if (aD) {
            this.spawnMs = DD;
            const [aD, mD] = this.chunks(ED);
            (0, cD.k)("spawn", `spawn at ${kD(ED)}, ${Math.round(DD-this.joinedMs)} ms after join: chunk ${TD(aD)}, chunk under ${TD(mD)}`), aD && mD && this.stop()
          } else DD - this.joinedMs >= mD && ((0, cD.k)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [vD, nD] = aD ? this.chunks(ED) : [!1, !1];
        if (vD && nD)(0, cD.k)("spawn", `chunk and chunk under stored ${Math.round(DD-this.spawnMs)} ms after spawn, at ${kD(ED)}`), this.stop();
        else if (DD - this.spawnMs >= mD) {
          const DD = aD ? `at ${kD(ED)}: chunk ${TD(vD)}, chunk under ${TD(nD)}` : "position unknown";
          (0, cD.k)("spawn", `chunks still not both stored 60 s after spawn, ${DD}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);