export const id = 57;
export const ids = [57];
export const modules = {
  8427: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      startMemoryDebug: () => km
    });
    var am = Qm(4168),
      Xm = Qm(2338);
    const Om = 6e4,
      nm = 5,
      gm = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Ym = 900,
      cm = 30;
    const Km = 2e3,
      ym = 20,
      em = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Fm {
      constructor(mm) {
        this.startMs = mm, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(mm) {
        this.samples++;
        for (const Qm of em) {
          const am = bm(mm[Qm]);
          var xm;
          if (null !== am) this.peak.set(Qm, Math.max(null !== (xm = this.peak.get(Qm)) && void 0 !== xm ? xm : am, am))
        }
      }
      inGame(mm, xm) {
        this.sample(xm), null === this.inGameMs && (this.inGameMs = mm, this.inGameFootprintMiB = bm(xm.footprintMiB), this.inGameGpuMiB = bm(xm.gpuMiB))
      }
      due(mm) {
        return null !== this.inGameMs ? mm - this.inGameMs >= 6e4 ? "settled" : null : mm - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(mm, xm) {
        const Qm = [`join peak (${mm}): joinS=${Vm(xm-this.startMs)}`];
        null !== this.inGameMs && Qm.push(`inGameS=${Vm(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Qm.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Qm.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Qm.push(`samples=${this.samples}`);
        for (const am of em) {
          const mm = this.peak.get(am);
          void 0 !== mm && Qm.push(`${am}=${mm}`)
        }
        return Qm.join(" ")
      }
    }

    function bm(mm) {
      return "number" === typeof mm && Number.isFinite(mm) ? mm : null
    }

    function Vm(mm) {
      return Math.round(mm / 100) / 10
    }
    var Dm = Qm(16),
      um = Qm(1186),
      Pm = Qm(23);
    const tm = [];
    let Jm = 0,
      Am = null,
      Zm = 0;

    function km() {
      (0, Xm.q)() && (0, Xm.x)(Tm), Sm(), setInterval(Sm, Om),
        function() {
          let mm = Dm.e.get("gameState");
          (0, Dm.k)(mm) && dm();
          Pm.k.subscribe("appManagerUpdated|gameState", (xm => {
            const Qm = function(mm, xm, Qm, am) {
              return am.loading(xm) && !am.loading(mm) ? Qm ? "restart" : "start" : Qm ? am.inGame(xm) ? "inGame" : am.loading(xm) ? null : "end" : null
            }(mm, xm, null !== Am, rm);
            if (mm = xm, "restart" !== Qm && "end" !== Qm || sm("left"), "start" === Qm || "restart" === Qm) dm();
            else if ("inGame" === Qm) {
              var am;
              null === (am = Am) || void 0 === am || am.peak.inGame(performance.now(), om().snapshot)
            }
          }))
        }()
    }

    function om() {
      var mm;
      const {
        client: xm,
        playedS: Qm,
        snapshot: Xm
      } = (0, um.v)(), Om = null !== (mm = Xm.wasmMainMiB) && void 0 !== mm ? mm : function() {
        try {
          return (0, um.ab)((0, am.t)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: xm,
        playedS: Qm,
        hidden: document.hidden,
        snapshot: {
          ...Xm,
          wasmMainMiB: Om
        }
      }
    }

    function Sm() {
      const mm = om(),
        xm = function(mm) {
          let {
            client: xm,
            playedS: Qm,
            hidden: am,
            snapshot: Xm
          } = mm;
          const Om = [`client=${null!==xm&&void 0!==xm?xm:"none"}`];
          null !== Qm && Om.push(`playedS=${Qm}`);
          const nm = Xm.pageAgeS;
          "number" === typeof nm && Om.push(`pageAgeS=${nm}`), Om.push("hidden=" + (am ? 1 : 0));
          for (const cm of gm) {
            const mm = Xm[cm];
            "number" === typeof mm && Number.isFinite(mm) && Om.push(`${cm}=${mm}`)
          }
          const Ym = Xm.recState;
          return "string" === typeof Ym && Om.push(`recState=${Ym}`), Om.join(" ")
        }(mm);
      if (!(0, Xm.q)()) return void(0, Xm.j)("memory", xm);
      tm.push(xm);
      const Qm = Jm < cm && function(mm) {
        let {
          client: xm,
          playedS: Qm,
          hidden: am,
          snapshot: Xm
        } = mm;
        return "home" === xm && !0 === Xm.afterJoin && !am && null !== Qm && Qm < Ym
      }(mm);
      Qm && Jm++, (Qm || tm.length >= nm) && Tm()
    }

    function Tm() {
      for (const mm of tm.splice(0))(0, Xm.j)("memory", mm)
    }
    const rm = {
      loading: Dm.k,
      inGame: mm => "inGame" === mm
    };

    function dm() {
      if (Zm >= ym) return;
      const mm = new Fm(performance.now());
      mm.sample(om().snapshot);
      const xm = setInterval((() => {
        mm.sample(om().snapshot);
        const xm = mm.due(performance.now());
        null !== xm && sm(xm)
      }), Km);
      Am = {
        peak: mm,
        timer: xm
      }
    }

    function sm(mm) {
      null !== Am && (clearInterval(Am.timer), Zm++, (0, Xm.j)("memory", Am.peak.line(mm, performance.now())), Am = null)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);