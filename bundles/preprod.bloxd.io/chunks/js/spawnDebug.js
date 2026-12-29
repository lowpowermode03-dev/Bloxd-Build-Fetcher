export const id = 76;
export const ids = [76];
export const modules = {
  56049: (hh, bh, Bh) => {
    Bh.d(bh, {
      SpawnDebug: () => vh
    });
    var xh = Bh(2275);
    const Vh = 6e4;

    function kh(hh) {
      return `${hh[0].toFixed(1)}, ${hh[1].toFixed(1)}, ${hh[2].toFixed(1)}`
    }

    function Oh(hh) {
      return hh ? "stored" : "NOT stored"
    }
    class vh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = hh, this.now = bh, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = hh, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, xh.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(hh) {
        return [this.source.chunkLoaded(hh[0], hh[1], hh[2]), this.source.chunkLoaded(hh[0], hh[1] - 1, hh[2])]
      }
      poll() {
        const hh = this.now(),
          bh = this.position,
          Bh = this.source.position(bh) && Number.isFinite(bh[0]) && Number.isFinite(bh[1]) && Number.isFinite(bh[2]);
        if (this.spawnMs < 0) {
          if (Bh) {
            this.spawnMs = hh;
            const [Bh, Vh] = this.chunks(bh);
            (0, xh.h)("spawn", `spawn at ${kh(bh)}, ${Math.round(hh-this.joinedMs)} ms after join: chunk ${Oh(Bh)}, chunk under ${Oh(Vh)}`), Bh && Vh && this.stop()
          } else hh - this.joinedMs >= Vh && ((0, xh.h)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [vh, Zh] = Bh ? this.chunks(bh) : [!1, !1];
        if (vh && Zh)(0, xh.h)("spawn", `chunk and chunk under stored ${Math.round(hh-this.spawnMs)} ms after spawn, at ${kh(bh)}`), this.stop();
        else if (hh - this.spawnMs >= Vh) {
          const hh = Bh ? `at ${kh(bh)}: chunk ${Oh(vh)}, chunk under ${Oh(Zh)}` : "position unknown";
          (0, xh.h)("spawn", `chunks still not both stored 60 s after spawn, ${hh}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);