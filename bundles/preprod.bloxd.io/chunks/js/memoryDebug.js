export const id = 55;
export const ids = [55];
export const modules = {
  7748: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      startMemoryDebug: () => qV
    });
    var kV = FV(3374),
      iV = FV(1754);
    const lV = 6e4,
      fV = 5,
      KV = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const yV = 900,
      IV = 30;
    const dV = 2e3,
      XV = 20,
      MV = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class LV {
      constructor(VV) {
        this.startMs = VV, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(VV) {
        this.samples++;
        for (const FV of MV) {
          const kV = jV(VV[FV]);
          var GV;
          if (null !== kV) this.peak.set(FV, Math.max(null !== (GV = this.peak.get(FV)) && void 0 !== GV ? GV : kV, kV))
        }
      }
      inGame(VV, GV) {
        this.sample(GV), null === this.inGameMs && (this.inGameMs = VV, this.inGameFootprintMiB = jV(GV.footprintMiB), this.inGameGpuMiB = jV(GV.gpuMiB))
      }
      due(VV) {
        return null !== this.inGameMs ? VV - this.inGameMs >= 6e4 ? "settled" : null : VV - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(VV, GV) {
        const FV = [`join peak (${VV}): joinS=${RV(GV-this.startMs)}`];
        null !== this.inGameMs && FV.push(`inGameS=${RV(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && FV.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && FV.push(`inGameGpuMiB=${this.inGameGpuMiB}`), FV.push(`samples=${this.samples}`);
        for (const kV of MV) {
          const VV = this.peak.get(kV);
          void 0 !== VV && FV.push(`${kV}=${VV}`)
        }
        return FV.join(" ")
      }
    }

    function jV(VV) {
      return "number" === typeof VV && Number.isFinite(VV) ? VV : null
    }

    function RV(VV) {
      return Math.round(VV / 100) / 10
    }
    var eV = FV(21),
      gV = FV(1255),
      YV = FV(27);
    const wV = [];
    let oV = 0,
      OV = null,
      tV = 0;

    function qV() {
      (0, iV.s)() && (0, iV.y)(cV), TV(), setInterval(TV, lV),
        function() {
          let VV = eV.e.get("gameState");
          (0, eV.h)(VV) && aV();
          YV.i.subscribe("appManagerUpdated|gameState", (GV => {
            const FV = function(VV, GV, FV, kV) {
              return kV.loading(GV) && !kV.loading(VV) ? FV ? "restart" : "start" : FV ? kV.inGame(GV) ? "inGame" : kV.loading(GV) ? null : "end" : null
            }(VV, GV, null !== OV, pV);
            if (VV = GV, "restart" !== FV && "end" !== FV || BV("left"), "start" === FV || "restart" === FV) aV();
            else if ("inGame" === FV) {
              var kV;
              null === (kV = OV) || void 0 === kV || kV.peak.inGame(performance.now(), AV().snapshot)
            }
          }))
        }()
    }

    function AV() {
      var VV;
      const {
        client: GV,
        playedS: FV,
        snapshot: iV
      } = (0, gV.w)(), lV = null !== (VV = iV.wasmMainMiB) && void 0 !== VV ? VV : function() {
        try {
          return (0, gV.Z)((0, kV.v)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: GV,
        playedS: FV,
        hidden: document.hidden,
        snapshot: {
          ...iV,
          wasmMainMiB: lV
        }
      }
    }

    function TV() {
      const VV = AV(),
        GV = function(VV) {
          let {
            client: GV,
            playedS: FV,
            hidden: kV,
            snapshot: iV
          } = VV;
          const lV = [`client=${null!==GV&&void 0!==GV?GV:"none"}`];
          null !== FV && lV.push(`playedS=${FV}`);
          const fV = iV.pageAgeS;
          "number" === typeof fV && lV.push(`pageAgeS=${fV}`), lV.push("hidden=" + (kV ? 1 : 0));
          for (const IV of KV) {
            const VV = iV[IV];
            "number" === typeof VV && Number.isFinite(VV) && lV.push(`${IV}=${VV}`)
          }
          const yV = iV.recState;
          return "string" === typeof yV && lV.push(`recState=${yV}`), lV.join(" ")
        }(VV);
      if (!(0, iV.s)()) return void(0, iV.l)("memory", GV);
      wV.push(GV);
      const FV = oV < IV && function(VV) {
        let {
          client: GV,
          playedS: FV,
          hidden: kV,
          snapshot: iV
        } = VV;
        return "home" === GV && !0 === iV.afterJoin && !kV && null !== FV && FV < yV
      }(VV);
      FV && oV++, (FV || wV.length >= fV) && cV()
    }

    function cV() {
      for (const VV of wV.splice(0))(0, iV.l)("memory", VV)
    }
    const pV = {
      loading: eV.h,
      inGame: VV => "inGame" === VV
    };

    function aV() {
      if (tV >= XV) return;
      const VV = new LV(performance.now());
      VV.sample(AV().snapshot);
      const GV = setInterval((() => {
        VV.sample(AV().snapshot);
        const GV = VV.due(performance.now());
        null !== GV && BV(GV)
      }), dV);
      OV = {
        peak: VV,
        timer: GV
      }
    }

    function BV(VV) {
      null !== OV && (clearInterval(OV.timer), tV++, (0, iV.l)("memory", OV.peak.line(VV, performance.now())), OV = null)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);