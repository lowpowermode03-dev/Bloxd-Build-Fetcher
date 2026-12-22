export const id = 55;
export const ids = [55];
export const modules = {
  7664: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      startMemoryDebug: () => Pk
    });
    var Qk = Gk(3358),
      hk = Gk(1612);
    const ck = 6e4,
      xk = 5,
      Hk = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Jk = 900,
      dk = 30;
    const Zk = 2e3,
      jk = 20,
      Mk = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class nk {
      constructor(kk) {
        this.startMs = kk, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(kk) {
        this.samples++;
        for (const Gk of Mk) {
          const Qk = ek(kk[Gk]);
          var mk;
          if (null !== Qk) this.peak.set(Gk, Math.max(null !== (mk = this.peak.get(Gk)) && void 0 !== mk ? mk : Qk, Qk))
        }
      }
      inGame(kk, mk) {
        this.sample(mk), null === this.inGameMs && (this.inGameMs = kk, this.inGameFootprintMiB = ek(mk.footprintMiB), this.inGameGpuMiB = ek(mk.gpuMiB))
      }
      due(kk) {
        return null !== this.inGameMs ? kk - this.inGameMs >= 6e4 ? "settled" : null : kk - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(kk, mk) {
        const Gk = [`join peak (${kk}): joinS=${Xk(mk-this.startMs)}`];
        null !== this.inGameMs && Gk.push(`inGameS=${Xk(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Gk.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Gk.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Gk.push(`samples=${this.samples}`);
        for (const Qk of Mk) {
          const kk = this.peak.get(Qk);
          void 0 !== kk && Gk.push(`${Qk}=${kk}`)
        }
        return Gk.join(" ")
      }
    }

    function ek(kk) {
      return "number" === typeof kk && Number.isFinite(kk) ? kk : null
    }

    function Xk(kk) {
      return Math.round(kk / 100) / 10
    }
    var Uk = Gk(19),
      gk = Gk(1155),
      lk = Gk(27);
    const pk = [];
    let qk = 0,
      Ck = null,
      Rk = 0;

    function Pk() {
      (0, hk.v)() && (0, hk.D)(Ik), ik(), setInterval(ik, ck),
        function() {
          let kk = Uk.b.get("gameState");
          (0, Uk.h)(kk) && vk();
          lk.l.subscribe("appManagerUpdated|gameState", (mk => {
            const Gk = function(kk, mk, Gk, Qk) {
              return Qk.loading(mk) && !Qk.loading(kk) ? Gk ? "restart" : "start" : Gk ? Qk.inGame(mk) ? "inGame" : Qk.loading(mk) ? null : "end" : null
            }(kk, mk, null !== Ck, Tk);
            if (kk = mk, "restart" !== Gk && "end" !== Gk || Sk("left"), "start" === Gk || "restart" === Gk) vk();
            else if ("inGame" === Gk) {
              var Qk;
              null === (Qk = Ck) || void 0 === Qk || Qk.peak.inGame(performance.now(), Lk().snapshot)
            }
          }))
        }()
    }

    function Lk() {
      var kk;
      const {
        client: mk,
        playedS: Gk,
        snapshot: hk
      } = (0, gk.t)(), ck = null !== (kk = hk.wasmMainMiB) && void 0 !== kk ? kk : function() {
        try {
          return (0, gk.W)((0, Qk.o)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: mk,
        playedS: Gk,
        hidden: document.hidden,
        snapshot: {
          ...hk,
          wasmMainMiB: ck
        }
      }
    }

    function ik() {
      const kk = Lk(),
        mk = function(kk) {
          let {
            client: mk,
            playedS: Gk,
            hidden: Qk,
            snapshot: hk
          } = kk;
          const ck = [`client=${null!==mk&&void 0!==mk?mk:"none"}`];
          null !== Gk && ck.push(`playedS=${Gk}`);
          const xk = hk.pageAgeS;
          "number" === typeof xk && ck.push(`pageAgeS=${xk}`), ck.push("hidden=" + (Qk ? 1 : 0));
          for (const dk of Hk) {
            const kk = hk[dk];
            "number" === typeof kk && Number.isFinite(kk) && ck.push(`${dk}=${kk}`)
          }
          const Jk = hk.recState;
          return "string" === typeof Jk && ck.push(`recState=${Jk}`), ck.join(" ")
        }(kk);
      if (!(0, hk.v)()) return void(0, hk.m)("memory", mk);
      pk.push(mk);
      const Gk = qk < dk && function(kk) {
        let {
          client: mk,
          playedS: Gk,
          hidden: Qk,
          snapshot: hk
        } = kk;
        return "home" === mk && !0 === hk.afterJoin && !Qk && null !== Gk && Gk < Jk
      }(kk);
      Gk && qk++, (Gk || pk.length >= xk) && Ik()
    }

    function Ik() {
      for (const kk of pk.splice(0))(0, hk.m)("memory", kk)
    }
    const Tk = {
      loading: Uk.h,
      inGame: kk => "inGame" === kk
    };

    function vk() {
      if (Rk >= jk) return;
      const kk = new nk(performance.now());
      kk.sample(Lk().snapshot);
      const mk = setInterval((() => {
        kk.sample(Lk().snapshot);
        const mk = kk.due(performance.now());
        null !== mk && Sk(mk)
      }), Zk);
      Ck = {
        peak: kk,
        timer: mk
      }
    }

    function Sk(kk) {
      null !== Ck && (clearInterval(Ck.timer), Rk++, (0, hk.m)("memory", Ck.peak.line(kk, performance.now())), Ck = null)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);