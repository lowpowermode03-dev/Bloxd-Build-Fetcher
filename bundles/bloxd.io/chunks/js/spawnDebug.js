export const id = 75;
export const ids = [75];
export const modules = {
  55404: (tt, rt, Bt) => {
    Bt.d(rt, {
      SpawnDebug: () => Lt
    });
    var kt = Bt(1652);
    const St = 6e4;

    function Nt(tt) {
      return `${tt[0].toFixed(1)}, ${tt[1].toFixed(1)}, ${tt[2].toFixed(1)}`
    }

    function gt(tt) {
      return tt ? "stored" : "NOT stored"
    }
    class Lt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = tt, this.now = rt, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = tt, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, kt.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(tt) {
        return [this.source.chunkLoaded(tt[0], tt[1], tt[2]), this.source.chunkLoaded(tt[0], tt[1] - 1, tt[2])]
      }
      poll() {
        const tt = this.now(),
          rt = this.position,
          Bt = this.source.position(rt) && Number.isFinite(rt[0]) && Number.isFinite(rt[1]) && Number.isFinite(rt[2]);
        if (this.spawnMs < 0) {
          if (Bt) {
            this.spawnMs = tt;
            const [Bt, St] = this.chunks(rt);
            (0, kt.l)("spawn", `spawn at ${Nt(rt)}, ${Math.round(tt-this.joinedMs)} ms after join: chunk ${gt(Bt)}, chunk under ${gt(St)}`), Bt && St && this.stop()
          } else tt - this.joinedMs >= St && ((0, kt.l)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [Lt, Yt] = Bt ? this.chunks(rt) : [!1, !1];
        if (Lt && Yt)(0, kt.l)("spawn", `chunk and chunk under stored ${Math.round(tt-this.spawnMs)} ms after spawn, at ${Nt(rt)}`), this.stop();
        else if (tt - this.spawnMs >= St) {
          const tt = Bt ? `at ${Nt(rt)}: chunk ${gt(Lt)}, chunk under ${gt(Yt)}` : "position unknown";
          (0, kt.l)("spawn", `chunks still not both stored 60 s after spawn, ${tt}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);