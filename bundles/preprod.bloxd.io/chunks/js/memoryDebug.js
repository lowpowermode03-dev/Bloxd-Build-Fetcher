export const id = 56;
export const ids = [56];
export const modules = {
  7998: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      startMemoryDebug: () => Ti
    });
    var ei = Ui(3390),
      Ri = Ui(1653);
    const Wi = 6e4,
      mi = 5,
      li = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Gi = 900,
      Ii = 30;
    const vi = 2e3,
      Si = 20,
      Pi = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Di {
      constructor(ii) {
        this.startMs = ii, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ii) {
        this.samples++;
        for (const Ui of Pi) {
          const ei = Zi(ii[Ui]);
          var ui;
          if (null !== ei) this.peak.set(Ui, Math.max(null !== (ui = this.peak.get(Ui)) && void 0 !== ui ? ui : ei, ei))
        }
      }
      inGame(ii, ui) {
        this.sample(ui), null === this.inGameMs && (this.inGameMs = ii, this.inGameFootprintMiB = Zi(ui.footprintMiB), this.inGameGpuMiB = Zi(ui.gpuMiB))
      }
      due(ii) {
        return null !== this.inGameMs ? ii - this.inGameMs >= 6e4 ? "settled" : null : ii - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ii, ui) {
        const Ui = [`join peak (${ii}): joinS=${Xi(ui-this.startMs)}`];
        null !== this.inGameMs && Ui.push(`inGameS=${Xi(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Ui.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Ui.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Ui.push(`samples=${this.samples}`);
        for (const ei of Pi) {
          const ii = this.peak.get(ei);
          void 0 !== ii && Ui.push(`${ei}=${ii}`)
        }
        return Ui.join(" ")
      }
    }

    function Zi(ii) {
      return "number" === typeof ii && Number.isFinite(ii) ? ii : null
    }

    function Xi(ii) {
      return Math.round(ii / 100) / 10
    }
    var Qi = Ui(22),
      zi = Ui(1194),
      Yi = Ui(31);
    const di = [];
    let si = 0,
      Oi = null,
      ti = 0;

    function Ti() {
      (0, Ri.u)() && (0, Ri.B)(ri), gi(), setInterval(gi, Wi),
        function() {
          let ii = Qi.c.get("gameState");
          (0, Qi.g)(ii) && ji();
          Yi.h.subscribe("appManagerUpdated|gameState", (ui => {
            const Ui = function(ii, ui, Ui, ei) {
              return ei.loading(ui) && !ei.loading(ii) ? Ui ? "restart" : "start" : Ui ? ei.inGame(ui) ? "inGame" : ei.loading(ui) ? null : "end" : null
            }(ii, ui, null !== Oi, ki);
            if (ii = ui, "restart" !== Ui && "end" !== Ui || ni("left"), "start" === Ui || "restart" === Ui) ji();
            else if ("inGame" === Ui) {
              var ei;
              null === (ei = Oi) || void 0 === ei || ei.peak.inGame(performance.now(), qi().snapshot)
            }
          }))
        }()
    }

    function qi() {
      var ii;
      const {
        client: ui,
        playedS: Ui,
        snapshot: Ri
      } = (0, zi.t)(), Wi = null !== (ii = Ri.wasmMainMiB) && void 0 !== ii ? ii : function() {
        try {
          return (0, zi.U)((0, ei.o)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: ui,
        playedS: Ui,
        hidden: document.hidden,
        snapshot: {
          ...Ri,
          wasmMainMiB: Wi
        }
      }
    }

    function gi() {
      const ii = qi(),
        ui = function(ii) {
          let {
            client: ui,
            playedS: Ui,
            hidden: ei,
            snapshot: Ri
          } = ii;
          const Wi = [`client=${null!==ui&&void 0!==ui?ui:"none"}`];
          null !== Ui && Wi.push(`playedS=${Ui}`);
          const mi = Ri.pageAgeS;
          "number" === typeof mi && Wi.push(`pageAgeS=${mi}`), Wi.push("hidden=" + (ei ? 1 : 0));
          for (const Ii of li) {
            const ii = Ri[Ii];
            "number" === typeof ii && Number.isFinite(ii) && Wi.push(`${Ii}=${ii}`)
          }
          const Gi = Ri.recState;
          return "string" === typeof Gi && Wi.push(`recState=${Gi}`), Wi.join(" ")
        }(ii);
      if (!(0, Ri.u)()) return void(0, Ri.m)("memory", ui);
      di.push(ui);
      const Ui = si < Ii && function(ii) {
        let {
          client: ui,
          playedS: Ui,
          hidden: ei,
          snapshot: Ri
        } = ii;
        return "home" === ui && !0 === Ri.afterJoin && !ei && null !== Ui && Ui < Gi
      }(ii);
      Ui && si++, (Ui || di.length >= mi) && ri()
    }

    function ri() {
      for (const ii of di.splice(0))(0, Ri.m)("memory", ii)
    }
    const ki = {
      loading: Qi.g,
      inGame: ii => "inGame" === ii
    };

    function ji() {
      if (ti >= Si) return;
      const ii = new Di(performance.now());
      ii.sample(qi().snapshot);
      const ui = setInterval((() => {
        ii.sample(qi().snapshot);
        const ui = ii.due(performance.now());
        null !== ui && ni(ui)
      }), vi);
      Oi = {
        peak: ii,
        timer: ui
      }
    }

    function ni(ii) {
      null !== Oi && (clearInterval(Oi.timer), ti++, (0, Ri.m)("memory", Oi.peak.line(ii, performance.now())), Oi = null)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);