export const id = 55;
export const ids = [55];
export const modules = {
  7571: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      startMemoryDebug: () => wI
    });
    var AI = eI(3261),
      XI = eI(1615);
    const aI = 6e4,
      KI = 5,
      SI = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const fI = 900,
      GI = 30;
    const uI = 2e3,
      yI = 20,
      TI = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class HI {
      constructor(II) {
        this.startMs = II, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(II) {
        this.samples++;
        for (const eI of TI) {
          const AI = vI(II[eI]);
          var LI;
          if (null !== AI) this.peak.set(eI, Math.max(null !== (LI = this.peak.get(eI)) && void 0 !== LI ? LI : AI, AI))
        }
      }
      inGame(II, LI) {
        this.sample(LI), null === this.inGameMs && (this.inGameMs = II, this.inGameFootprintMiB = vI(LI.footprintMiB), this.inGameGpuMiB = vI(LI.gpuMiB))
      }
      due(II) {
        return null !== this.inGameMs ? II - this.inGameMs >= 6e4 ? "settled" : null : II - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(II, LI) {
        const eI = [`join peak (${II}): joinS=${cI(LI-this.startMs)}`];
        null !== this.inGameMs && eI.push(`inGameS=${cI(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && eI.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && eI.push(`inGameGpuMiB=${this.inGameGpuMiB}`), eI.push(`samples=${this.samples}`);
        for (const AI of TI) {
          const II = this.peak.get(AI);
          void 0 !== II && eI.push(`${AI}=${II}`)
        }
        return eI.join(" ")
      }
    }

    function vI(II) {
      return "number" === typeof II && Number.isFinite(II) ? II : null
    }

    function cI(II) {
      return Math.round(II / 100) / 10
    }
    var JI = eI(26),
      BI = eI(1182),
      hI = eI(29);
    const pI = [];
    let zI = 0,
      dI = null,
      CI = 0;

    function wI() {
      (0, XI.u)() && (0, XI.A)(sI), UI(), setInterval(UI, aI),
        function() {
          let II = JI.e.get("gameState");
          (0, JI.j)(II) && FI();
          hI.i.subscribe("appManagerUpdated|gameState", (LI => {
            const eI = function(II, LI, eI, AI) {
              return AI.loading(LI) && !AI.loading(II) ? eI ? "restart" : "start" : eI ? AI.inGame(LI) ? "inGame" : AI.loading(LI) ? null : "end" : null
            }(II, LI, null !== dI, WI);
            if (II = LI, "restart" !== eI && "end" !== eI || lI("left"), "start" === eI || "restart" === eI) FI();
            else if ("inGame" === eI) {
              var AI;
              null === (AI = dI) || void 0 === AI || AI.peak.inGame(performance.now(), mI().snapshot)
            }
          }))
        }()
    }

    function mI() {
      var II;
      const {
        client: LI,
        playedS: eI,
        snapshot: XI
      } = (0, BI.o)(), aI = null !== (II = XI.wasmMainMiB) && void 0 !== II ? II : function() {
        try {
          return (0, BI.R)((0, AI.o)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: LI,
        playedS: eI,
        hidden: document.hidden,
        snapshot: {
          ...XI,
          wasmMainMiB: aI
        }
      }
    }

    function UI() {
      const II = mI(),
        LI = function(II) {
          let {
            client: LI,
            playedS: eI,
            hidden: AI,
            snapshot: XI
          } = II;
          const aI = [`client=${null!==LI&&void 0!==LI?LI:"none"}`];
          null !== eI && aI.push(`playedS=${eI}`);
          const KI = XI.pageAgeS;
          "number" === typeof KI && aI.push(`pageAgeS=${KI}`), aI.push("hidden=" + (AI ? 1 : 0));
          for (const GI of SI) {
            const II = XI[GI];
            "number" === typeof II && Number.isFinite(II) && aI.push(`${GI}=${II}`)
          }
          const fI = XI.recState;
          return "string" === typeof fI && aI.push(`recState=${fI}`), aI.join(" ")
        }(II);
      if (!(0, XI.u)()) return void(0, XI.l)("memory", LI);
      pI.push(LI);
      const eI = zI < GI && function(II) {
        let {
          client: LI,
          playedS: eI,
          hidden: AI,
          snapshot: XI
        } = II;
        return "home" === LI && !0 === XI.afterJoin && !AI && null !== eI && eI < fI
      }(II);
      eI && zI++, (eI || pI.length >= KI) && sI()
    }

    function sI() {
      for (const II of pI.splice(0))(0, XI.l)("memory", II)
    }
    const WI = {
      loading: JI.j,
      inGame: II => "inGame" === II
    };

    function FI() {
      if (CI >= yI) return;
      const II = new HI(performance.now());
      II.sample(mI().snapshot);
      const LI = setInterval((() => {
        II.sample(mI().snapshot);
        const LI = II.due(performance.now());
        null !== LI && lI(LI)
      }), uI);
      dI = {
        peak: II,
        timer: LI
      }
    }

    function lI(II) {
      null !== dI && (clearInterval(dI.timer), CI++, (0, XI.l)("memory", dI.peak.line(II, performance.now())), dI = null)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);