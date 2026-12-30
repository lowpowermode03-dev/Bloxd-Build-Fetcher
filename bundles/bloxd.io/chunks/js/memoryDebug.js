export const id = 57;
export const ids = [57];
export const modules = {
  8522: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      startMemoryDebug: () => IK
    });
    var pK = iK(4146),
      aK = iK(2373);
    const AK = 6e4,
      XK = 5,
      VK = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const rK = 900,
      QK = 30;
    const WK = 2e3,
      UK = 20,
      vK = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class sK {
      constructor(KK) {
        this.startMs = KK, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(KK) {
        this.samples++;
        for (const iK of vK) {
          const pK = jK(KK[iK]);
          var wK;
          if (null !== pK) this.peak.set(iK, Math.max(null !== (wK = this.peak.get(iK)) && void 0 !== wK ? wK : pK, pK))
        }
      }
      inGame(KK, wK) {
        this.sample(wK), null === this.inGameMs && (this.inGameMs = KK, this.inGameFootprintMiB = jK(wK.footprintMiB), this.inGameGpuMiB = jK(wK.gpuMiB))
      }
      due(KK) {
        return null !== this.inGameMs ? KK - this.inGameMs >= 6e4 ? "settled" : null : KK - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(KK, wK) {
        const iK = [`join peak (${KK}): joinS=${tK(wK-this.startMs)}`];
        null !== this.inGameMs && iK.push(`inGameS=${tK(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && iK.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && iK.push(`inGameGpuMiB=${this.inGameGpuMiB}`), iK.push(`samples=${this.samples}`);
        for (const pK of vK) {
          const KK = this.peak.get(pK);
          void 0 !== KK && iK.push(`${pK}=${KK}`)
        }
        return iK.join(" ")
      }
    }

    function jK(KK) {
      return "number" === typeof KK && Number.isFinite(KK) ? KK : null
    }

    function tK(KK) {
      return Math.round(KK / 100) / 10
    }
    var RK = iK(26),
      cK = iK(1190),
      PK = iK(29);
    const uK = [];
    let YK = 0,
      qK = null,
      gK = 0;

    function IK() {
      (0, aK.r)() && (0, aK.A)(hK), HK(), setInterval(HK, AK),
        function() {
          let KK = RK.e.get("gameState");
          (0, RK.l)(KK) && bK();
          PK.m.subscribe("appManagerUpdated|gameState", (wK => {
            const iK = function(KK, wK, iK, pK) {
              return pK.loading(wK) && !pK.loading(KK) ? iK ? "restart" : "start" : iK ? pK.inGame(wK) ? "inGame" : pK.loading(wK) ? null : "end" : null
            }(KK, wK, null !== qK, NK);
            if (KK = wK, "restart" !== iK && "end" !== iK || CK("left"), "start" === iK || "restart" === iK) bK();
            else if ("inGame" === iK) {
              var pK;
              null === (pK = qK) || void 0 === pK || pK.peak.inGame(performance.now(), LK().snapshot)
            }
          }))
        }()
    }

    function LK() {
      var KK;
      const {
        client: wK,
        playedS: iK,
        snapshot: aK
      } = (0, cK.s)(), AK = null !== (KK = aK.wasmMainMiB) && void 0 !== KK ? KK : function() {
        try {
          return (0, cK.Z)((0, pK.r)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: wK,
        playedS: iK,
        hidden: document.hidden,
        snapshot: {
          ...aK,
          wasmMainMiB: AK
        }
      }
    }

    function HK() {
      const KK = LK(),
        wK = function(KK) {
          let {
            client: wK,
            playedS: iK,
            hidden: pK,
            snapshot: aK
          } = KK;
          const AK = [`client=${null!==wK&&void 0!==wK?wK:"none"}`];
          null !== iK && AK.push(`playedS=${iK}`);
          const XK = aK.pageAgeS;
          "number" === typeof XK && AK.push(`pageAgeS=${XK}`), AK.push("hidden=" + (pK ? 1 : 0));
          for (const QK of VK) {
            const KK = aK[QK];
            "number" === typeof KK && Number.isFinite(KK) && AK.push(`${QK}=${KK}`)
          }
          const rK = aK.recState;
          return "string" === typeof rK && AK.push(`recState=${rK}`), AK.join(" ")
        }(KK);
      if (!(0, aK.r)()) return void(0, aK.l)("memory", wK);
      uK.push(wK);
      const iK = YK < QK && function(KK) {
        let {
          client: wK,
          playedS: iK,
          hidden: pK,
          snapshot: aK
        } = KK;
        return "home" === wK && !0 === aK.afterJoin && !pK && null !== iK && iK < rK
      }(KK);
      iK && YK++, (iK || uK.length >= XK) && hK()
    }

    function hK() {
      for (const KK of uK.splice(0))(0, aK.l)("memory", KK)
    }
    const NK = {
      loading: RK.l,
      inGame: KK => "inGame" === KK
    };

    function bK() {
      if (gK >= UK) return;
      const KK = new sK(performance.now());
      KK.sample(LK().snapshot);
      const wK = setInterval((() => {
        KK.sample(LK().snapshot);
        const wK = KK.due(performance.now());
        null !== wK && CK(wK)
      }), WK);
      qK = {
        peak: KK,
        timer: wK
      }
    }

    function CK(KK) {
      null !== qK && (clearInterval(qK.timer), gK++, (0, aK.l)("memory", qK.peak.line(KK, performance.now())), qK = null)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);