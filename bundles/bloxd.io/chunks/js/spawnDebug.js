export const id = 76;
export const ids = [76];
export const modules = {
  55937: (ww, dw, xw) => {
    xw.d(dw, {
      SpawnDebug: () => Ow
    });
    var sw = xw(2482);
    const Kw = 6e4;

    function ow(ww) {
      return `${ww[0].toFixed(1)}, ${ww[1].toFixed(1)}, ${ww[2].toFixed(1)}`
    }

    function vw(ww) {
      return ww ? "stored" : "NOT stored"
    }
    class Ow {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ww, this.now = dw, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ww, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, sw.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ww) {
        return [this.source.chunkLoaded(ww[0], ww[1], ww[2]), this.source.chunkLoaded(ww[0], ww[1] - 1, ww[2])]
      }
      poll() {
        const ww = this.now(),
          dw = this.position,
          xw = this.source.position(dw) && Number.isFinite(dw[0]) && Number.isFinite(dw[1]) && Number.isFinite(dw[2]);
        if (this.spawnMs < 0) {
          if (xw) {
            this.spawnMs = ww;
            const [xw, Kw] = this.chunks(dw);
            (0, sw.h)("spawn", `spawn at ${ow(dw)}, ${Math.round(ww-this.joinedMs)} ms after join: chunk ${vw(xw)}, chunk under ${vw(Kw)}`), xw && Kw && this.stop()
          } else ww - this.joinedMs >= Kw && ((0, sw.h)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [Ow, Ww] = xw ? this.chunks(dw) : [!1, !1];
        if (Ow && Ww)(0, sw.h)("spawn", `chunk and chunk under stored ${Math.round(ww-this.spawnMs)} ms after spawn, at ${ow(dw)}`), this.stop();
        else if (ww - this.spawnMs >= Kw) {
          const ww = xw ? `at ${ow(dw)}: chunk ${vw(Ow)}, chunk under ${vw(Ww)}` : "position unknown";
          (0, sw.h)("spawn", `chunks still not both stored 60 s after spawn, ${ww}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);