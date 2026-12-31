export const id = 57;
export const ids = [57];
export const modules = {
  8579: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      startMemoryDebug: () => FU
    });
    var EU = aU(4231),
      cU = aU(2387);
    const XU = 6e4,
      dU = 5,
      HU = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];

    function sU(UU) {
      let {
        client: pU,
        playedS: aU,
        hidden: EU,
        snapshot: cU
      } = UU;
      const XU = [`client=${null!==pU&&void 0!==pU?pU:"none"}`];
      null !== aU && XU.push(`playedS=${aU}`);
      const dU = cU.pageAgeS;
      "number" === typeof dU && XU.push(`pageAgeS=${dU}`), XU.push("hidden=" + (EU ? 1 : 0));
      for (const hU of HU) {
        const UU = cU[hU];
        "number" === typeof UU && Number.isFinite(UU) && XU.push(`${hU}=${UU}`)
      }
      const sU = cU.recState;
      return "string" === typeof sU && XU.push(`recState=${sU}`), XU.join(" ")
    }
    const hU = 900,
      DU = 30;

    function vU(UU) {
      let {
        client: pU,
        playedS: aU,
        hidden: EU,
        snapshot: cU
      } = UU;
      return "home" === pU && !0 === cU.afterJoin && !EU && null !== aU && aU < hU
    }
    const AU = 2e3,
      nU = 20,
      MU = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];

    function KU(UU, pU, aU, EU) {
      return EU.loading(pU) && !EU.loading(UU) ? aU ? "restart" : "start" : aU ? EU.inGame(pU) ? "inGame" : EU.loading(pU) ? null : "end" : null
    }
    class VU {
      constructor(UU) {
        this.startMs = UU, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(UU) {
        this.samples++;
        for (const aU of MU) {
          const EU = bU(UU[aU]);
          var pU;
          if (null !== EU) this.peak.set(aU, Math.max(null !== (pU = this.peak.get(aU)) && void 0 !== pU ? pU : EU, EU))
        }
      }
      inGame(UU, pU) {
        this.sample(pU), null === this.inGameMs && (this.inGameMs = UU, this.inGameFootprintMiB = bU(pU.footprintMiB), this.inGameGpuMiB = bU(pU.gpuMiB))
      }
      due(UU) {
        return null !== this.inGameMs ? UU - this.inGameMs >= 6e4 ? "settled" : null : UU - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(UU, pU) {
        const aU = [`join peak (${UU}): joinS=${CU(pU-this.startMs)}`];
        null !== this.inGameMs && aU.push(`inGameS=${CU(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && aU.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && aU.push(`inGameGpuMiB=${this.inGameGpuMiB}`), aU.push(`samples=${this.samples}`);
        for (const EU of MU) {
          const UU = this.peak.get(EU);
          void 0 !== UU && aU.push(`${EU}=${UU}`)
        }
        return aU.join(" ")
      }
    }

    function bU(UU) {
      return "number" === typeof UU && Number.isFinite(UU) ? UU : null
    }

    function CU(UU) {
      return Math.round(UU / 100) / 10
    }
    var rU = aU(28),
      TU = aU(1265),
      fU = aU(31);
    const WU = [];
    let qU = 0,
      lU = null,
      RU = 0;

    function FU() {
      (0, cU.o)() && (0, cU.t)(ZU), IU(), setInterval(IU, XU), xU()
    }

    function PU() {
      var UU;
      const {
        client: pU,
        playedS: aU,
        snapshot: EU
      } = (0, TU.r)(), cU = null !== (UU = EU.wasmMainMiB) && void 0 !== UU ? UU : YU();
      return {
        client: pU,
        playedS: aU,
        hidden: document.hidden,
        snapshot: {
          ...EU,
          wasmMainMiB: cU
        }
      }
    }

    function IU() {
      const UU = PU(),
        pU = sU(UU);
      if (!(0, cU.o)()) return void(0, cU.h)("memory", pU);
      WU.push(pU);
      const aU = qU < DU && vU(UU);
      aU && qU++, (aU || WU.length >= dU) && ZU()
    }

    function ZU() {
      for (const UU of WU.splice(0))(0, cU.h)("memory", UU)
    }

    function xU() {
      let UU = rU.e.get("gameState");
      (0, rU.j)(UU) && BU(), fU.n.subscribe("appManagerUpdated|gameState", (pU => {
        const aU = KU(UU, pU, null !== lU, zU);
        if (UU = pU, "restart" !== aU && "end" !== aU || uU("left"), "start" === aU || "restart" === aU) BU();
        else if ("inGame" === aU) {
          var EU;
          null === (EU = lU) || void 0 === EU || EU.peak.inGame(performance.now(), PU().snapshot)
        }
      }))
    }
    const zU = {
      loading: rU.j,
      inGame: UU => "inGame" === UU
    };

    function BU() {
      if (RU >= nU) return;
      const UU = new VU(performance.now());
      UU.sample(PU().snapshot);
      const pU = setInterval((() => {
        UU.sample(PU().snapshot);
        const pU = UU.due(performance.now());
        null !== pU && uU(pU)
      }), AU);
      lU = {
        peak: UU,
        timer: pU
      }
    }

    function uU(UU) {
      null !== lU && (clearInterval(lU.timer), RU++, (0, cU.h)("memory", lU.peak.line(UU, performance.now())), lU = null)
    }

    function YU() {
      try {
        return (0, TU.Z)((0, EU.p)().buffer.byteLength)
      } catch {
        return null
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);