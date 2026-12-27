export const id = 75;
export const ids = [75];
export const modules = {
  55929: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      SpawnDebug: () => yZ
    });
    var aZ = QZ(2275);
    const sZ = 6e4;

    function GZ(ZZ) {
      return `${ZZ[0].toFixed(1)}, ${ZZ[1].toFixed(1)}, ${ZZ[2].toFixed(1)}`
    }

    function pZ(ZZ) {
      return ZZ ? "stored" : "NOT stored"
    }
    class yZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ZZ, this.now = fZ, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ZZ, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, aZ.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ZZ) {
        return [this.source.chunkLoaded(ZZ[0], ZZ[1], ZZ[2]), this.source.chunkLoaded(ZZ[0], ZZ[1] - 1, ZZ[2])]
      }
      poll() {
        const ZZ = this.now(),
          fZ = this.position,
          QZ = this.source.position(fZ) && Number.isFinite(fZ[0]) && Number.isFinite(fZ[1]) && Number.isFinite(fZ[2]);
        if (this.spawnMs < 0) {
          if (QZ) {
            this.spawnMs = ZZ;
            const [QZ, sZ] = this.chunks(fZ);
            (0, aZ.i)("spawn", `spawn at ${GZ(fZ)}, ${Math.round(ZZ-this.joinedMs)} ms after join: chunk ${pZ(QZ)}, chunk under ${pZ(sZ)}`), QZ && sZ && this.stop()
          } else ZZ - this.joinedMs >= sZ && ((0, aZ.i)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [yZ, rZ] = QZ ? this.chunks(fZ) : [!1, !1];
        if (yZ && rZ)(0, aZ.i)("spawn", `chunk and chunk under stored ${Math.round(ZZ-this.spawnMs)} ms after spawn, at ${GZ(fZ)}`), this.stop();
        else if (ZZ - this.spawnMs >= sZ) {
          const ZZ = QZ ? `at ${GZ(fZ)}: chunk ${pZ(yZ)}, chunk under ${pZ(rZ)}` : "position unknown";
          (0, aZ.i)("spawn", `chunks still not both stored 60 s after spawn, ${ZZ}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);