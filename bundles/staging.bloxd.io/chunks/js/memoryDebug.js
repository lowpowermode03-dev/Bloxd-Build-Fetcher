export const id = 57;
export const ids = [57];
export const modules = {
  8597: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      startMemoryDebug: () => RC
    });
    var IC = zC(4226),
      wC = zC(2370);
    const cC = 6e4,
      gC = 5,
      yC = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];

    function kC(CC) {
      let {
        client: FC,
        playedS: zC,
        hidden: IC,
        snapshot: wC
      } = CC;
      const cC = [`client=${null!==FC&&void 0!==FC?FC:"none"}`];
      null !== zC && cC.push(`playedS=${zC}`);
      const gC = wC.pageAgeS;
      "number" === typeof gC && cC.push(`pageAgeS=${gC}`), cC.push("hidden=" + (IC ? 1 : 0));
      for (const GC of yC) {
        const CC = wC[GC];
        "number" === typeof CC && Number.isFinite(CC) && cC.push(`${GC}=${CC}`)
      }
      const kC = wC.recState;
      return "string" === typeof kC && cC.push(`recState=${kC}`), cC.join(" ")
    }
    const GC = 900,
      vC = 30;

    function pC(CC) {
      let {
        client: FC,
        playedS: zC,
        hidden: IC,
        snapshot: wC
      } = CC;
      return "home" === FC && !0 === wC.afterJoin && !IC && null !== zC && zC < GC
    }
    const nC = 2e3,
      MC = 20,
      NC = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];

    function iC(CC, FC, zC, IC) {
      return IC.loading(FC) && !IC.loading(CC) ? zC ? "restart" : "start" : zC ? IC.inGame(FC) ? "inGame" : IC.loading(FC) ? null : "end" : null
    }
    class tC {
      constructor(CC) {
        this.startMs = CC, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(CC) {
        this.samples++;
        for (const zC of NC) {
          const IC = JC(CC[zC]);
          var FC;
          if (null !== IC) this.peak.set(zC, Math.max(null !== (FC = this.peak.get(zC)) && void 0 !== FC ? FC : IC, IC))
        }
      }
      inGame(CC, FC) {
        this.sample(FC), null === this.inGameMs && (this.inGameMs = CC, this.inGameFootprintMiB = JC(FC.footprintMiB), this.inGameGpuMiB = JC(FC.gpuMiB))
      }
      due(CC) {
        return null !== this.inGameMs ? CC - this.inGameMs >= 6e4 ? "settled" : null : CC - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(CC, FC) {
        const zC = [`join peak (${CC}): joinS=${fC(FC-this.startMs)}`];
        null !== this.inGameMs && zC.push(`inGameS=${fC(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && zC.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && zC.push(`inGameGpuMiB=${this.inGameGpuMiB}`), zC.push(`samples=${this.samples}`);
        for (const IC of NC) {
          const CC = this.peak.get(IC);
          void 0 !== CC && zC.push(`${IC}=${CC}`)
        }
        return zC.join(" ")
      }
    }

    function JC(CC) {
      return "number" === typeof CC && Number.isFinite(CC) ? CC : null
    }

    function fC(CC) {
      return Math.round(CC / 100) / 10
    }
    var UC = zC(29),
      SC = zC(1310),
      PC = zC(37);
    const WC = [];
    let VC = 0,
      aC = null,
      HC = 0;

    function RC() {
      (0, wC.r)() && (0, wC.u)(xC), bC(), setInterval(bC, cC), ZC()
    }

    function OC() {
      var CC;
      const {
        client: FC,
        playedS: zC,
        snapshot: IC
      } = (0, SC.t)(), wC = null !== (CC = IC.wasmMainMiB) && void 0 !== CC ? CC : uC();
      return {
        client: FC,
        playedS: zC,
        hidden: document.hidden,
        snapshot: {
          ...IC,
          wasmMainMiB: wC
        }
      }
    }

    function bC() {
      const CC = OC(),
        FC = kC(CC);
      if (!(0, wC.r)()) return void(0, wC.l)("memory", FC);
      WC.push(FC);
      const zC = VC < vC && pC(CC);
      zC && VC++, (zC || WC.length >= gC) && xC()
    }

    function xC() {
      for (const CC of WC.splice(0))(0, wC.l)("memory", CC)
    }

    function ZC() {
      let CC = UC.b.get("gameState");
      (0, UC.i)(CC) && QC(), PC.k.subscribe("appManagerUpdated|gameState", (FC => {
        const zC = iC(CC, FC, null !== aC, EC);
        if (CC = FC, "restart" !== zC && "end" !== zC || DC("left"), "start" === zC || "restart" === zC) QC();
        else if ("inGame" === zC) {
          var IC;
          null === (IC = aC) || void 0 === IC || IC.peak.inGame(performance.now(), OC().snapshot)
        }
      }))
    }
    const EC = {
      loading: UC.i,
      inGame: CC => "inGame" === CC
    };

    function QC() {
      if (HC >= MC) return;
      const CC = new tC(performance.now());
      CC.sample(OC().snapshot);
      const FC = setInterval((() => {
        CC.sample(OC().snapshot);
        const FC = CC.due(performance.now());
        null !== FC && DC(FC)
      }), nC);
      aC = {
        peak: CC,
        timer: FC
      }
    }

    function DC(CC) {
      null !== aC && (clearInterval(aC.timer), HC++, (0, wC.l)("memory", aC.peak.line(CC, performance.now())), aC = null)
    }

    function uC() {
      try {
        return (0, SC.ab)((0, IC.j)().buffer.byteLength)
      } catch {
        return null
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);