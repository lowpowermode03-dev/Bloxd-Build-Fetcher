export const id = 56;
export const ids = [56];
export const modules = {
  7974: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      startMemoryDebug: () => ht
    });
    var kt = Bt(3299),
      St = Bt(1652);
    const Nt = 6e4,
      gt = 5,
      Lt = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Yt = 900,
      Dt = 30;
    const dt = 2e3,
      xt = 20,
      nt = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Ut {
      constructor(tt) {
        this.startMs = tt, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(tt) {
        this.samples++;
        for (const Bt of nt) {
          const kt = Mt(tt[Bt]);
          var rt;
          if (null !== kt) this.peak.set(Bt, Math.max(null !== (rt = this.peak.get(Bt)) && void 0 !== rt ? rt : kt, kt))
        }
      }
      inGame(tt, rt) {
        this.sample(rt), null === this.inGameMs && (this.inGameMs = tt, this.inGameFootprintMiB = Mt(rt.footprintMiB), this.inGameGpuMiB = Mt(rt.gpuMiB))
      }
      due(tt) {
        return null !== this.inGameMs ? tt - this.inGameMs >= 6e4 ? "settled" : null : tt - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(tt, rt) {
        const Bt = [`join peak (${tt}): joinS=${it(rt-this.startMs)}`];
        null !== this.inGameMs && Bt.push(`inGameS=${it(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Bt.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Bt.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Bt.push(`samples=${this.samples}`);
        for (const kt of nt) {
          const tt = this.peak.get(kt);
          void 0 !== tt && Bt.push(`${kt}=${tt}`)
        }
        return Bt.join(" ")
      }
    }

    function Mt(tt) {
      return "number" === typeof tt && Number.isFinite(tt) ? tt : null
    }

    function it(tt) {
      return Math.round(tt / 100) / 10
    }
    var Wt = Bt(13),
      ft = Bt(1178),
      Kt = Bt(19);
    const Zt = [];
    let Xt = 0,
      Qt = null,
      wt = 0;

    function ht() {
      (0, St.q)() && (0, St.x)(Pt), jt(), setInterval(jt, Nt),
        function() {
          let tt = Wt.e.get("gameState");
          (0, Wt.h)(tt) && bt();
          Kt.g.subscribe("appManagerUpdated|gameState", (rt => {
            const Bt = function(tt, rt, Bt, kt) {
              return kt.loading(rt) && !kt.loading(tt) ? Bt ? "restart" : "start" : Bt ? kt.inGame(rt) ? "inGame" : kt.loading(rt) ? null : "end" : null
            }(tt, rt, null !== Qt, ct);
            if (tt = rt, "restart" !== Bt && "end" !== Bt || mt("left"), "start" === Bt || "restart" === Bt) bt();
            else if ("inGame" === Bt) {
              var kt;
              null === (kt = Qt) || void 0 === kt || kt.peak.inGame(performance.now(), Ot().snapshot)
            }
          }))
        }()
    }

    function Ot() {
      var tt;
      const {
        client: rt,
        playedS: Bt,
        snapshot: St
      } = (0, ft.w)(), Nt = null !== (tt = St.wasmMainMiB) && void 0 !== tt ? tt : function() {
        try {
          return (0, ft.bb)((0, kt.q)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: rt,
        playedS: Bt,
        hidden: document.hidden,
        snapshot: {
          ...St,
          wasmMainMiB: Nt
        }
      }
    }

    function jt() {
      const tt = Ot(),
        rt = function(tt) {
          let {
            client: rt,
            playedS: Bt,
            hidden: kt,
            snapshot: St
          } = tt;
          const Nt = [`client=${null!==rt&&void 0!==rt?rt:"none"}`];
          null !== Bt && Nt.push(`playedS=${Bt}`);
          const gt = St.pageAgeS;
          "number" === typeof gt && Nt.push(`pageAgeS=${gt}`), Nt.push("hidden=" + (kt ? 1 : 0));
          for (const Dt of Lt) {
            const tt = St[Dt];
            "number" === typeof tt && Number.isFinite(tt) && Nt.push(`${Dt}=${tt}`)
          }
          const Yt = St.recState;
          return "string" === typeof Yt && Nt.push(`recState=${Yt}`), Nt.join(" ")
        }(tt);
      if (!(0, St.q)()) return void(0, St.l)("memory", rt);
      Zt.push(rt);
      const Bt = Xt < Dt && function(tt) {
        let {
          client: rt,
          playedS: Bt,
          hidden: kt,
          snapshot: St
        } = tt;
        return "home" === rt && !0 === St.afterJoin && !kt && null !== Bt && Bt < Yt
      }(tt);
      Bt && Xt++, (Bt || Zt.length >= gt) && Pt()
    }

    function Pt() {
      for (const tt of Zt.splice(0))(0, St.l)("memory", tt)
    }
    const ct = {
      loading: Wt.h,
      inGame: tt => "inGame" === tt
    };

    function bt() {
      if (wt >= xt) return;
      const tt = new Ut(performance.now());
      tt.sample(Ot().snapshot);
      const rt = setInterval((() => {
        tt.sample(Ot().snapshot);
        const rt = tt.due(performance.now());
        null !== rt && mt(rt)
      }), dt);
      Qt = {
        peak: tt,
        timer: rt
      }
    }

    function mt(tt) {
      null !== Qt && (clearInterval(Qt.timer), wt++, (0, St.l)("memory", Qt.peak.line(tt, performance.now())), Qt = null)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);