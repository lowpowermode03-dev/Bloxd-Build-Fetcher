export const id = 55;
export const ids = [55];
export const modules = {
  7722: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      startMemoryDebug: () => HE
    });
    var uE = XE(3369),
      OE = XE(1726);
    const pE = 6e4,
      lE = 5,
      UE = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const DE = 900,
      qE = 30;
    const CE = 2e3,
      IE = 20,
      cE = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class LE {
      constructor(EE) {
        this.startMs = EE, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(EE) {
        this.samples++;
        for (const XE of cE) {
          const uE = ME(EE[XE]);
          var mE;
          if (null !== uE) this.peak.set(XE, Math.max(null !== (mE = this.peak.get(XE)) && void 0 !== mE ? mE : uE, uE))
        }
      }
      inGame(EE, mE) {
        this.sample(mE), null === this.inGameMs && (this.inGameMs = EE, this.inGameFootprintMiB = ME(mE.footprintMiB), this.inGameGpuMiB = ME(mE.gpuMiB))
      }
      due(EE) {
        return null !== this.inGameMs ? EE - this.inGameMs >= 6e4 ? "settled" : null : EE - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(EE, mE) {
        const XE = [`join peak (${EE}): joinS=${eE(mE-this.startMs)}`];
        null !== this.inGameMs && XE.push(`inGameS=${eE(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && XE.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && XE.push(`inGameGpuMiB=${this.inGameGpuMiB}`), XE.push(`samples=${this.samples}`);
        for (const uE of cE) {
          const EE = this.peak.get(uE);
          void 0 !== EE && XE.push(`${uE}=${EE}`)
        }
        return XE.join(" ")
      }
    }

    function ME(EE) {
      return "number" === typeof EE && Number.isFinite(EE) ? EE : null
    }

    function eE(EE) {
      return Math.round(EE / 100) / 10
    }
    var AE = XE(25),
      PE = XE(1244),
      oE = XE(33);
    const JE = [];
    let TE = 0,
      yE = null,
      bE = 0;

    function HE() {
      (0, OE.m)() && (0, OE.x)(zE), jE(), setInterval(jE, pE),
        function() {
          let EE = AE.e.get("gameState");
          (0, AE.k)(EE) && SE();
          oE.n.subscribe("appManagerUpdated|gameState", (mE => {
            const XE = function(EE, mE, XE, uE) {
              return uE.loading(mE) && !uE.loading(EE) ? XE ? "restart" : "start" : XE ? uE.inGame(mE) ? "inGame" : uE.loading(mE) ? null : "end" : null
            }(EE, mE, null !== yE, QE);
            if (EE = mE, "restart" !== XE && "end" !== XE || iE("left"), "start" === XE || "restart" === XE) SE();
            else if ("inGame" === XE) {
              var uE;
              null === (uE = yE) || void 0 === uE || uE.peak.inGame(performance.now(), hE().snapshot)
            }
          }))
        }()
    }

    function hE() {
      var EE;
      const {
        client: mE,
        playedS: XE,
        snapshot: OE
      } = (0, PE.w)(), pE = null !== (EE = OE.wasmMainMiB) && void 0 !== EE ? EE : function() {
        try {
          return (0, PE._)((0, uE.r)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: mE,
        playedS: XE,
        hidden: document.hidden,
        snapshot: {
          ...OE,
          wasmMainMiB: pE
        }
      }
    }

    function jE() {
      const EE = hE(),
        mE = function(EE) {
          let {
            client: mE,
            playedS: XE,
            hidden: uE,
            snapshot: OE
          } = EE;
          const pE = [`client=${null!==mE&&void 0!==mE?mE:"none"}`];
          null !== XE && pE.push(`playedS=${XE}`);
          const lE = OE.pageAgeS;
          "number" === typeof lE && pE.push(`pageAgeS=${lE}`), pE.push("hidden=" + (uE ? 1 : 0));
          for (const qE of UE) {
            const EE = OE[qE];
            "number" === typeof EE && Number.isFinite(EE) && pE.push(`${qE}=${EE}`)
          }
          const DE = OE.recState;
          return "string" === typeof DE && pE.push(`recState=${DE}`), pE.join(" ")
        }(EE);
      if (!(0, OE.m)()) return void(0, OE.f)("memory", mE);
      JE.push(mE);
      const XE = TE < qE && function(EE) {
        let {
          client: mE,
          playedS: XE,
          hidden: uE,
          snapshot: OE
        } = EE;
        return "home" === mE && !0 === OE.afterJoin && !uE && null !== XE && XE < DE
      }(EE);
      XE && TE++, (XE || JE.length >= lE) && zE()
    }

    function zE() {
      for (const EE of JE.splice(0))(0, OE.f)("memory", EE)
    }
    const QE = {
      loading: AE.k,
      inGame: EE => "inGame" === EE
    };

    function SE() {
      if (bE >= IE) return;
      const EE = new LE(performance.now());
      EE.sample(hE().snapshot);
      const mE = setInterval((() => {
        EE.sample(hE().snapshot);
        const mE = EE.due(performance.now());
        null !== mE && iE(mE)
      }), CE);
      yE = {
        peak: EE,
        timer: mE
      }
    }

    function iE(EE) {
      null !== yE && (clearInterval(yE.timer), bE++, (0, OE.f)("memory", yE.peak.line(EE, performance.now())), yE = null)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);