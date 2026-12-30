export const id = 57;
export const ids = [57];
export const modules = {
  8440: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      startMemoryDebug: () => Qm
    });
    var dm = Um(4159),
      xm = Um(2342);
    const Am = 6e4,
      Dm = 5,
      Bm = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Pm = 900,
      Lm = 30;
    const Fm = 2e3,
      hm = 20,
      bm = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class am {
      constructor(mm) {
        this.startMs = mm, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(mm) {
        this.samples++;
        for (const Um of bm) {
          const dm = km(mm[Um]);
          var Hm;
          if (null !== dm) this.peak.set(Um, Math.max(null !== (Hm = this.peak.get(Um)) && void 0 !== Hm ? Hm : dm, dm))
        }
      }
      inGame(mm, Hm) {
        this.sample(Hm), null === this.inGameMs && (this.inGameMs = mm, this.inGameFootprintMiB = km(Hm.footprintMiB), this.inGameGpuMiB = km(Hm.gpuMiB))
      }
      due(mm) {
        return null !== this.inGameMs ? mm - this.inGameMs >= 6e4 ? "settled" : null : mm - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(mm, Hm) {
        const Um = [`join peak (${mm}): joinS=${Rm(Hm-this.startMs)}`];
        null !== this.inGameMs && Um.push(`inGameS=${Rm(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Um.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Um.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Um.push(`samples=${this.samples}`);
        for (const dm of bm) {
          const mm = this.peak.get(dm);
          void 0 !== mm && Um.push(`${dm}=${mm}`)
        }
        return Um.join(" ")
      }
    }

    function km(mm) {
      return "number" === typeof mm && Number.isFinite(mm) ? mm : null
    }

    function Rm(mm) {
      return Math.round(mm / 100) / 10
    }
    var lm = Um(14),
      Im = Um(1191),
      Nm = Um(17);
    const sm = [];
    let pm = 0,
      Mm = null,
      Km = 0;

    function Qm() {
      (0, xm.s)() && (0, xm.C)(Xm), cm(), setInterval(cm, Am),
        function() {
          let mm = lm.d.get("gameState");
          (0, lm.i)(mm) && jm();
          Nm.l.subscribe("appManagerUpdated|gameState", (Hm => {
            const Um = function(mm, Hm, Um, dm) {
              return dm.loading(Hm) && !dm.loading(mm) ? Um ? "restart" : "start" : Um ? dm.inGame(Hm) ? "inGame" : dm.loading(Hm) ? null : "end" : null
            }(mm, Hm, null !== Mm, tm);
            if (mm = Hm, "restart" !== Um && "end" !== Um || Zm("left"), "start" === Um || "restart" === Um) jm();
            else if ("inGame" === Um) {
              var dm;
              null === (dm = Mm) || void 0 === dm || dm.peak.inGame(performance.now(), qm().snapshot)
            }
          }))
        }()
    }

    function qm() {
      var mm;
      const {
        client: Hm,
        playedS: Um,
        snapshot: xm
      } = (0, Im.A)(), Am = null !== (mm = xm.wasmMainMiB) && void 0 !== mm ? mm : function() {
        try {
          return (0, Im.bb)((0, dm.s)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Hm,
        playedS: Um,
        hidden: document.hidden,
        snapshot: {
          ...xm,
          wasmMainMiB: Am
        }
      }
    }

    function cm() {
      const mm = qm(),
        Hm = function(mm) {
          let {
            client: Hm,
            playedS: Um,
            hidden: dm,
            snapshot: xm
          } = mm;
          const Am = [`client=${null!==Hm&&void 0!==Hm?Hm:"none"}`];
          null !== Um && Am.push(`playedS=${Um}`);
          const Dm = xm.pageAgeS;
          "number" === typeof Dm && Am.push(`pageAgeS=${Dm}`), Am.push("hidden=" + (dm ? 1 : 0));
          for (const Lm of Bm) {
            const mm = xm[Lm];
            "number" === typeof mm && Number.isFinite(mm) && Am.push(`${Lm}=${mm}`)
          }
          const Pm = xm.recState;
          return "string" === typeof Pm && Am.push(`recState=${Pm}`), Am.join(" ")
        }(mm);
      if (!(0, xm.s)()) return void(0, xm.j)("memory", Hm);
      sm.push(Hm);
      const Um = pm < Lm && function(mm) {
        let {
          client: Hm,
          playedS: Um,
          hidden: dm,
          snapshot: xm
        } = mm;
        return "home" === Hm && !0 === xm.afterJoin && !dm && null !== Um && Um < Pm
      }(mm);
      Um && pm++, (Um || sm.length >= Dm) && Xm()
    }

    function Xm() {
      for (const mm of sm.splice(0))(0, xm.j)("memory", mm)
    }
    const tm = {
      loading: lm.i,
      inGame: mm => "inGame" === mm
    };

    function jm() {
      if (Km >= hm) return;
      const mm = new am(performance.now());
      mm.sample(qm().snapshot);
      const Hm = setInterval((() => {
        mm.sample(qm().snapshot);
        const Hm = mm.due(performance.now());
        null !== Hm && Zm(Hm)
      }), Fm);
      Mm = {
        peak: mm,
        timer: Hm
      }
    }

    function Zm(mm) {
      null !== Mm && (clearInterval(Mm.timer), Km++, (0, xm.j)("memory", Mm.peak.line(mm, performance.now())), Mm = null)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);