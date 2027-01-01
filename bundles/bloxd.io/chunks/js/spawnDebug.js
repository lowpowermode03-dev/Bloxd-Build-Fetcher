export const id = 76;
export const ids = [76];
export const modules = {
  56130: (CC, FC, zC) => {
    zC.d(FC, {
      SpawnDebug: () => yC
    });
    var IC = zC(2370);
    const wC = 6e4;

    function cC(CC) {
      return `${CC[0].toFixed(1)}, ${CC[1].toFixed(1)}, ${CC[2].toFixed(1)}`
    }

    function gC(CC) {
      return CC ? "stored" : "NOT stored"
    }
    class yC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = CC, this.now = FC, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = CC, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, IC.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(CC) {
        return [this.source.chunkLoaded(CC[0], CC[1], CC[2]), this.source.chunkLoaded(CC[0], CC[1] - 1, CC[2])]
      }
      poll() {
        const CC = this.now(),
          FC = this.position,
          zC = this.source.position(FC) && Number.isFinite(FC[0]) && Number.isFinite(FC[1]) && Number.isFinite(FC[2]);
        if (this.spawnMs < 0) {
          if (zC) {
            this.spawnMs = CC;
            const [zC, wC] = this.chunks(FC);
            (0, IC.l)("spawn", `spawn at ${cC(FC)}, ${Math.round(CC-this.joinedMs)} ms after join: chunk ${gC(zC)}, chunk under ${gC(wC)}`), zC && wC && this.stop()
          } else CC - this.joinedMs >= wC && ((0, IC.l)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [yC, kC] = zC ? this.chunks(FC) : [!1, !1];
        if (yC && kC)(0, IC.l)("spawn", `chunk and chunk under stored ${Math.round(CC-this.spawnMs)} ms after spawn, at ${cC(FC)}`), this.stop();
        else if (CC - this.spawnMs >= wC) {
          const CC = zC ? `at ${cC(FC)}: chunk ${gC(yC)}, chunk under ${gC(kC)}` : "position unknown";
          (0, IC.l)("spawn", `chunks still not both stored 60 s after spawn, ${CC}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);