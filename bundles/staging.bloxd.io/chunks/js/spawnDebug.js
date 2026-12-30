export const id = 76;
export const ids = [76];
export const modules = {
  56100: (KK, wK, iK) => {
    iK.d(wK, {
      SpawnDebug: () => VK
    });
    var pK = iK(2373);
    const aK = 6e4;

    function AK(KK) {
      return `${KK[0].toFixed(1)}, ${KK[1].toFixed(1)}, ${KK[2].toFixed(1)}`
    }

    function XK(KK) {
      return KK ? "stored" : "NOT stored"
    }
    class VK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = KK, this.now = wK, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = KK, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, pK.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(KK) {
        return [this.source.chunkLoaded(KK[0], KK[1], KK[2]), this.source.chunkLoaded(KK[0], KK[1] - 1, KK[2])]
      }
      poll() {
        const KK = this.now(),
          wK = this.position,
          iK = this.source.position(wK) && Number.isFinite(wK[0]) && Number.isFinite(wK[1]) && Number.isFinite(wK[2]);
        if (this.spawnMs < 0) {
          if (iK) {
            this.spawnMs = KK;
            const [iK, aK] = this.chunks(wK);
            (0, pK.l)("spawn", `spawn at ${AK(wK)}, ${Math.round(KK-this.joinedMs)} ms after join: chunk ${XK(iK)}, chunk under ${XK(aK)}`), iK && aK && this.stop()
          } else KK - this.joinedMs >= aK && ((0, pK.l)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [VK, rK] = iK ? this.chunks(wK) : [!1, !1];
        if (VK && rK)(0, pK.l)("spawn", `chunk and chunk under stored ${Math.round(KK-this.spawnMs)} ms after spawn, at ${AK(wK)}`), this.stop();
        else if (KK - this.spawnMs >= aK) {
          const KK = iK ? `at ${AK(wK)}: chunk ${XK(VK)}, chunk under ${XK(rK)}` : "position unknown";
          (0, pK.l)("spawn", `chunks still not both stored 60 s after spawn, ${KK}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);