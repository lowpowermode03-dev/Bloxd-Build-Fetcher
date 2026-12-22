export const id = 55;
export const ids = [55];
export const modules = {
  7657: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      startMemoryDebug: () => RF
    });
    var EF = yF(3363),
      VF = yF(1669);
    const UF = 6e4,
      ZF = 5,
      pF = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const uF = 900,
      HF = 30;
    const NF = 2e3,
      rF = 20,
      AF = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class CF {
      constructor(FF) {
        this.startMs = FF, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(FF) {
        this.samples++;
        for (const yF of AF) {
          const EF = JF(FF[yF]);
          var LF;
          if (null !== EF) this.peak.set(yF, Math.max(null !== (LF = this.peak.get(yF)) && void 0 !== LF ? LF : EF, EF))
        }
      }
      inGame(FF, LF) {
        this.sample(LF), null === this.inGameMs && (this.inGameMs = FF, this.inGameFootprintMiB = JF(LF.footprintMiB), this.inGameGpuMiB = JF(LF.gpuMiB))
      }
      due(FF) {
        return null !== this.inGameMs ? FF - this.inGameMs >= 6e4 ? "settled" : null : FF - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(FF, LF) {
        const yF = [`join peak (${FF}): joinS=${GF(LF-this.startMs)}`];
        null !== this.inGameMs && yF.push(`inGameS=${GF(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && yF.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && yF.push(`inGameGpuMiB=${this.inGameGpuMiB}`), yF.push(`samples=${this.samples}`);
        for (const EF of AF) {
          const FF = this.peak.get(EF);
          void 0 !== FF && yF.push(`${EF}=${FF}`)
        }
        return yF.join(" ")
      }
    }

    function JF(FF) {
      return "number" === typeof FF && Number.isFinite(FF) ? FF : null
    }

    function GF(FF) {
      return Math.round(FF / 100) / 10
    }
    var eF = yF(15),
      bF = yF(1149),
      vF = yF(22);
    const QF = [];
    let MF = 0,
      wF = null,
      aF = 0;

    function RF() {
      (0, VF.s)() && (0, VF.A)(fF), gF(), setInterval(gF, UF),
        function() {
          let FF = eF.b.get("gameState");
          (0, eF.g)(FF) && XF();
          vF.j.subscribe("appManagerUpdated|gameState", (LF => {
            const yF = function(FF, LF, yF, EF) {
              return EF.loading(LF) && !EF.loading(FF) ? yF ? "restart" : "start" : yF ? EF.inGame(LF) ? "inGame" : EF.loading(LF) ? null : "end" : null
            }(FF, LF, null !== wF, tF);
            if (FF = LF, "restart" !== yF && "end" !== yF || kF("left"), "start" === yF || "restart" === yF) XF();
            else if ("inGame" === yF) {
              var EF;
              null === (EF = wF) || void 0 === EF || EF.peak.inGame(performance.now(), qF().snapshot)
            }
          }))
        }()
    }

    function qF() {
      var FF;
      const {
        client: LF,
        playedS: yF,
        snapshot: VF
      } = (0, bF.x)(), UF = null !== (FF = VF.wasmMainMiB) && void 0 !== FF ? FF : function() {
        try {
          return (0, bF.mb)((0, EF.p)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: LF,
        playedS: yF,
        hidden: document.hidden,
        snapshot: {
          ...VF,
          wasmMainMiB: UF
        }
      }
    }

    function gF() {
      const FF = qF(),
        LF = function(FF) {
          let {
            client: LF,
            playedS: yF,
            hidden: EF,
            snapshot: VF
          } = FF;
          const UF = [`client=${null!==LF&&void 0!==LF?LF:"none"}`];
          null !== yF && UF.push(`playedS=${yF}`);
          const ZF = VF.pageAgeS;
          "number" === typeof ZF && UF.push(`pageAgeS=${ZF}`), UF.push("hidden=" + (EF ? 1 : 0));
          for (const HF of pF) {
            const FF = VF[HF];
            "number" === typeof FF && Number.isFinite(FF) && UF.push(`${HF}=${FF}`)
          }
          const uF = VF.recState;
          return "string" === typeof uF && UF.push(`recState=${uF}`), UF.join(" ")
        }(FF);
      if (!(0, VF.s)()) return void(0, VF.i)("memory", LF);
      QF.push(LF);
      const yF = MF < HF && function(FF) {
        let {
          client: LF,
          playedS: yF,
          hidden: EF,
          snapshot: VF
        } = FF;
        return "home" === LF && !0 === VF.afterJoin && !EF && null !== yF && yF < uF
      }(FF);
      yF && MF++, (yF || QF.length >= ZF) && fF()
    }

    function fF() {
      for (const FF of QF.splice(0))(0, VF.i)("memory", FF)
    }
    const tF = {
      loading: eF.g,
      inGame: FF => "inGame" === FF
    };

    function XF() {
      if (aF >= rF) return;
      const FF = new CF(performance.now());
      FF.sample(qF().snapshot);
      const LF = setInterval((() => {
        FF.sample(qF().snapshot);
        const LF = FF.due(performance.now());
        null !== LF && kF(LF)
      }), NF);
      wF = {
        peak: FF,
        timer: LF
      }
    }

    function kF(FF) {
      null !== wF && (clearInterval(wF.timer), aF++, (0, VF.i)("memory", wF.peak.line(FF, performance.now())), wF = null)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);