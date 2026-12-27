export const id = 56;
export const ids = [56];
export const modules = {
  8278: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      startMemoryDebug: () => bZ
    });
    var aZ = QZ(3416),
      sZ = QZ(2275);
    const GZ = 6e4,
      pZ = 5,
      yZ = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const rZ = 900,
      NZ = 30;
    const gZ = 2e3,
      IZ = 20,
      CZ = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class KZ {
      constructor(ZZ) {
        this.startMs = ZZ, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ZZ) {
        this.samples++;
        for (const QZ of CZ) {
          const aZ = vZ(ZZ[QZ]);
          var fZ;
          if (null !== aZ) this.peak.set(QZ, Math.max(null !== (fZ = this.peak.get(QZ)) && void 0 !== fZ ? fZ : aZ, aZ))
        }
      }
      inGame(ZZ, fZ) {
        this.sample(fZ), null === this.inGameMs && (this.inGameMs = ZZ, this.inGameFootprintMiB = vZ(fZ.footprintMiB), this.inGameGpuMiB = vZ(fZ.gpuMiB))
      }
      due(ZZ) {
        return null !== this.inGameMs ? ZZ - this.inGameMs >= 6e4 ? "settled" : null : ZZ - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ZZ, fZ) {
        const QZ = [`join peak (${ZZ}): joinS=${uZ(fZ-this.startMs)}`];
        null !== this.inGameMs && QZ.push(`inGameS=${uZ(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && QZ.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && QZ.push(`inGameGpuMiB=${this.inGameGpuMiB}`), QZ.push(`samples=${this.samples}`);
        for (const aZ of CZ) {
          const ZZ = this.peak.get(aZ);
          void 0 !== ZZ && QZ.push(`${aZ}=${ZZ}`)
        }
        return QZ.join(" ")
      }
    }

    function vZ(ZZ) {
      return "number" === typeof ZZ && Number.isFinite(ZZ) ? ZZ : null
    }

    function uZ(ZZ) {
      return Math.round(ZZ / 100) / 10
    }
    var qZ = QZ(20),
      zZ = QZ(1224),
      hZ = QZ(23);
    const oZ = [];
    let nZ = 0,
      JZ = null,
      cZ = 0;

    function bZ() {
      (0, sZ.m)() && (0, sZ.s)(SZ), WZ(), setInterval(WZ, GZ),
        function() {
          let ZZ = qZ.e.get("gameState");
          (0, qZ.k)(ZZ) && eZ();
          hZ.l.subscribe("appManagerUpdated|gameState", (fZ => {
            const QZ = function(ZZ, fZ, QZ, aZ) {
              return aZ.loading(fZ) && !aZ.loading(ZZ) ? QZ ? "restart" : "start" : QZ ? aZ.inGame(fZ) ? "inGame" : aZ.loading(fZ) ? null : "end" : null
            }(ZZ, fZ, null !== JZ, LZ);
            if (ZZ = fZ, "restart" !== QZ && "end" !== QZ || MZ("left"), "start" === QZ || "restart" === QZ) eZ();
            else if ("inGame" === QZ) {
              var aZ;
              null === (aZ = JZ) || void 0 === aZ || aZ.peak.inGame(performance.now(), AZ().snapshot)
            }
          }))
        }()
    }

    function AZ() {
      var ZZ;
      const {
        client: fZ,
        playedS: QZ,
        snapshot: sZ
      } = (0, zZ.v)(), GZ = null !== (ZZ = sZ.wasmMainMiB) && void 0 !== ZZ ? ZZ : function() {
        try {
          return (0, zZ.ab)((0, aZ.q)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: fZ,
        playedS: QZ,
        hidden: document.hidden,
        snapshot: {
          ...sZ,
          wasmMainMiB: GZ
        }
      }
    }

    function WZ() {
      const ZZ = AZ(),
        fZ = function(ZZ) {
          let {
            client: fZ,
            playedS: QZ,
            hidden: aZ,
            snapshot: sZ
          } = ZZ;
          const GZ = [`client=${null!==fZ&&void 0!==fZ?fZ:"none"}`];
          null !== QZ && GZ.push(`playedS=${QZ}`);
          const pZ = sZ.pageAgeS;
          "number" === typeof pZ && GZ.push(`pageAgeS=${pZ}`), GZ.push("hidden=" + (aZ ? 1 : 0));
          for (const NZ of yZ) {
            const ZZ = sZ[NZ];
            "number" === typeof ZZ && Number.isFinite(ZZ) && GZ.push(`${NZ}=${ZZ}`)
          }
          const rZ = sZ.recState;
          return "string" === typeof rZ && GZ.push(`recState=${rZ}`), GZ.join(" ")
        }(ZZ);
      if (!(0, sZ.m)()) return void(0, sZ.i)("memory", fZ);
      oZ.push(fZ);
      const QZ = nZ < NZ && function(ZZ) {
        let {
          client: fZ,
          playedS: QZ,
          hidden: aZ,
          snapshot: sZ
        } = ZZ;
        return "home" === fZ && !0 === sZ.afterJoin && !aZ && null !== QZ && QZ < rZ
      }(ZZ);
      QZ && nZ++, (QZ || oZ.length >= pZ) && SZ()
    }

    function SZ() {
      for (const ZZ of oZ.splice(0))(0, sZ.i)("memory", ZZ)
    }
    const LZ = {
      loading: qZ.k,
      inGame: ZZ => "inGame" === ZZ
    };

    function eZ() {
      if (cZ >= IZ) return;
      const ZZ = new KZ(performance.now());
      ZZ.sample(AZ().snapshot);
      const fZ = setInterval((() => {
        ZZ.sample(AZ().snapshot);
        const fZ = ZZ.due(performance.now());
        null !== fZ && MZ(fZ)
      }), gZ);
      JZ = {
        peak: ZZ,
        timer: fZ
      }
    }

    function MZ(ZZ) {
      null !== JZ && (clearInterval(JZ.timer), cZ++, (0, sZ.i)("memory", JZ.peak.line(ZZ, performance.now())), JZ = null)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);