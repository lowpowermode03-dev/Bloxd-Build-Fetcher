export const id = 57;
export const ids = [57];
export const modules = {
  8451: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      startMemoryDebug: () => AD
    });
    var cD = aD(4146),
      mD = aD(2381);
    const kD = 6e4,
      TD = 5,
      vD = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const nD = 900,
      sD = 30;
    const ID = 2e3,
      uD = 20,
      yD = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class SD {
      constructor(DD) {
        this.startMs = DD, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(DD) {
        this.samples++;
        for (const aD of yD) {
          const cD = CD(DD[aD]);
          var ED;
          if (null !== cD) this.peak.set(aD, Math.max(null !== (ED = this.peak.get(aD)) && void 0 !== ED ? ED : cD, cD))
        }
      }
      inGame(DD, ED) {
        this.sample(ED), null === this.inGameMs && (this.inGameMs = DD, this.inGameFootprintMiB = CD(ED.footprintMiB), this.inGameGpuMiB = CD(ED.gpuMiB))
      }
      due(DD) {
        return null !== this.inGameMs ? DD - this.inGameMs >= 6e4 ? "settled" : null : DD - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(DD, ED) {
        const aD = [`join peak (${DD}): joinS=${FD(ED-this.startMs)}`];
        null !== this.inGameMs && aD.push(`inGameS=${FD(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && aD.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && aD.push(`inGameGpuMiB=${this.inGameGpuMiB}`), aD.push(`samples=${this.samples}`);
        for (const cD of yD) {
          const DD = this.peak.get(cD);
          void 0 !== DD && aD.push(`${cD}=${DD}`)
        }
        return aD.join(" ")
      }
    }

    function CD(DD) {
      return "number" === typeof DD && Number.isFinite(DD) ? DD : null
    }

    function FD(DD) {
      return Math.round(DD / 100) / 10
    }
    var jD = aD(25),
      VD = aD(1250),
      eD = aD(28);
    const bD = [];
    let WD = 0,
      wD = null,
      MD = 0;

    function AD() {
      (0, mD.o)() && (0, mD.v)(GD), ND(), setInterval(ND, kD),
        function() {
          let DD = jD.d.get("gameState");
          (0, jD.i)(DD) && KD();
          eD.l.subscribe("appManagerUpdated|gameState", (ED => {
            const aD = function(DD, ED, aD, cD) {
              return cD.loading(ED) && !cD.loading(DD) ? aD ? "restart" : "start" : aD ? cD.inGame(ED) ? "inGame" : cD.loading(ED) ? null : "end" : null
            }(DD, ED, null !== wD, tD);
            if (DD = ED, "restart" !== aD && "end" !== aD || HD("left"), "start" === aD || "restart" === aD) KD();
            else if ("inGame" === aD) {
              var cD;
              null === (cD = wD) || void 0 === cD || cD.peak.inGame(performance.now(), PD().snapshot)
            }
          }))
        }()
    }

    function PD() {
      var DD;
      const {
        client: ED,
        playedS: aD,
        snapshot: mD
      } = (0, VD.w)(), kD = null !== (DD = mD.wasmMainMiB) && void 0 !== DD ? DD : function() {
        try {
          return (0, VD._)((0, cD.q)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: ED,
        playedS: aD,
        hidden: document.hidden,
        snapshot: {
          ...mD,
          wasmMainMiB: kD
        }
      }
    }

    function ND() {
      const DD = PD(),
        ED = function(DD) {
          let {
            client: ED,
            playedS: aD,
            hidden: cD,
            snapshot: mD
          } = DD;
          const kD = [`client=${null!==ED&&void 0!==ED?ED:"none"}`];
          null !== aD && kD.push(`playedS=${aD}`);
          const TD = mD.pageAgeS;
          "number" === typeof TD && kD.push(`pageAgeS=${TD}`), kD.push("hidden=" + (cD ? 1 : 0));
          for (const sD of vD) {
            const DD = mD[sD];
            "number" === typeof DD && Number.isFinite(DD) && kD.push(`${sD}=${DD}`)
          }
          const nD = mD.recState;
          return "string" === typeof nD && kD.push(`recState=${nD}`), kD.join(" ")
        }(DD);
      if (!(0, mD.o)()) return void(0, mD.k)("memory", ED);
      bD.push(ED);
      const aD = WD < sD && function(DD) {
        let {
          client: ED,
          playedS: aD,
          hidden: cD,
          snapshot: mD
        } = DD;
        return "home" === ED && !0 === mD.afterJoin && !cD && null !== aD && aD < nD
      }(DD);
      aD && WD++, (aD || bD.length >= TD) && GD()
    }

    function GD() {
      for (const DD of bD.splice(0))(0, mD.k)("memory", DD)
    }
    const tD = {
      loading: jD.i,
      inGame: DD => "inGame" === DD
    };

    function KD() {
      if (MD >= uD) return;
      const DD = new SD(performance.now());
      DD.sample(PD().snapshot);
      const ED = setInterval((() => {
        DD.sample(PD().snapshot);
        const ED = DD.due(performance.now());
        null !== ED && HD(ED)
      }), ID);
      wD = {
        peak: DD,
        timer: ED
      }
    }

    function HD(DD) {
      null !== wD && (clearInterval(wD.timer), MD++, (0, mD.k)("memory", wD.peak.line(DD, performance.now())), wD = null)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);