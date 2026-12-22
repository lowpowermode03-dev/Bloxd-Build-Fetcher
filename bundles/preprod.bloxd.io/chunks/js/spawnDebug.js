export const id = 74;
export const ids = [74];
export const modules = {
  55357: (kk, mk, Gk) => {
    Gk.d(mk, {
      SpawnDebug: () => Hk
    });
    var Qk = Gk(1612);
    const hk = 6e4;

    function ck(kk) {
      return `${kk[0].toFixed(1)}, ${kk[1].toFixed(1)}, ${kk[2].toFixed(1)}`
    }

    function xk(kk) {
      return kk ? "stored" : "NOT stored"
    }
    class Hk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = kk, this.now = mk, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = kk, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Qk.m)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(kk) {
        return [this.source.chunkLoaded(kk[0], kk[1], kk[2]), this.source.chunkLoaded(kk[0], kk[1] - 1, kk[2])]
      }
      poll() {
        const kk = this.now(),
          mk = this.position,
          Gk = this.source.position(mk) && Number.isFinite(mk[0]) && Number.isFinite(mk[1]) && Number.isFinite(mk[2]);
        if (this.spawnMs < 0) {
          if (Gk) {
            this.spawnMs = kk;
            const [Gk, hk] = this.chunks(mk);
            (0, Qk.m)("spawn", `spawn at ${ck(mk)}, ${Math.round(kk-this.joinedMs)} ms after join: chunk ${xk(Gk)}, chunk under ${xk(hk)}`), Gk && hk && this.stop()
          } else kk - this.joinedMs >= hk && ((0, Qk.m)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [Hk, Jk] = Gk ? this.chunks(mk) : [!1, !1];
        if (Hk && Jk)(0, Qk.m)("spawn", `chunk and chunk under stored ${Math.round(kk-this.spawnMs)} ms after spawn, at ${ck(mk)}`), this.stop();
        else if (kk - this.spawnMs >= hk) {
          const kk = Gk ? `at ${ck(mk)}: chunk ${xk(Hk)}, chunk under ${xk(Jk)}` : "position unknown";
          (0, Qk.m)("spawn", `chunks still not both stored 60 s after spawn, ${kk}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);