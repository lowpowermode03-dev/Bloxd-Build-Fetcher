export const id = 57;
export const ids = [57];
export const modules = {
  8401: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      startMemoryDebug: () => yw
    });
    var sw = xw(4179),
      Kw = xw(2482);
    const ow = 6e4,
      vw = 5,
      Ow = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Ww = 900,
      Sw = 30;
    const Cw = 2e3,
      Hw = 20,
      bw = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class mw {
      constructor(ww) {
        this.startMs = ww, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ww) {
        this.samples++;
        for (const xw of bw) {
          const sw = Dw(ww[xw]);
          var dw;
          if (null !== sw) this.peak.set(xw, Math.max(null !== (dw = this.peak.get(xw)) && void 0 !== dw ? dw : sw, sw))
        }
      }
      inGame(ww, dw) {
        this.sample(dw), null === this.inGameMs && (this.inGameMs = ww, this.inGameFootprintMiB = Dw(dw.footprintMiB), this.inGameGpuMiB = Dw(dw.gpuMiB))
      }
      due(ww) {
        return null !== this.inGameMs ? ww - this.inGameMs >= 6e4 ? "settled" : null : ww - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ww, dw) {
        const xw = [`join peak (${ww}): joinS=${Yw(dw-this.startMs)}`];
        null !== this.inGameMs && xw.push(`inGameS=${Yw(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && xw.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && xw.push(`inGameGpuMiB=${this.inGameGpuMiB}`), xw.push(`samples=${this.samples}`);
        for (const sw of bw) {
          const ww = this.peak.get(sw);
          void 0 !== ww && xw.push(`${sw}=${ww}`)
        }
        return xw.join(" ")
      }
    }

    function Dw(ww) {
      return "number" === typeof ww && Number.isFinite(ww) ? ww : null
    }

    function Yw(ww) {
      return Math.round(ww / 100) / 10
    }
    var tw = xw(14),
      Mw = xw(1254),
      nw = xw(17);
    const Vw = [];
    let Iw = 0,
      Nw = null,
      Pw = 0;

    function yw() {
      (0, Kw.p)() && (0, Kw.z)(Jw), fw(), setInterval(fw, ow),
        function() {
          let ww = tw.c.get("gameState");
          (0, tw.i)(ww) && Tw();
          nw.m.subscribe("appManagerUpdated|gameState", (dw => {
            const xw = function(ww, dw, xw, sw) {
              return sw.loading(dw) && !sw.loading(ww) ? xw ? "restart" : "start" : xw ? sw.inGame(dw) ? "inGame" : sw.loading(dw) ? null : "end" : null
            }(ww, dw, null !== Nw, pw);
            if (ww = dw, "restart" !== xw && "end" !== xw || Uw("left"), "start" === xw || "restart" === xw) Tw();
            else if ("inGame" === xw) {
              var sw;
              null === (sw = Nw) || void 0 === sw || sw.peak.inGame(performance.now(), Ew().snapshot)
            }
          }))
        }()
    }

    function Ew() {
      var ww;
      const {
        client: dw,
        playedS: xw,
        snapshot: Kw
      } = (0, Mw.y)(), ow = null !== (ww = Kw.wasmMainMiB) && void 0 !== ww ? ww : function() {
        try {
          return (0, Mw.hb)((0, sw.p)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: dw,
        playedS: xw,
        hidden: document.hidden,
        snapshot: {
          ...Kw,
          wasmMainMiB: ow
        }
      }
    }

    function fw() {
      const ww = Ew(),
        dw = function(ww) {
          let {
            client: dw,
            playedS: xw,
            hidden: sw,
            snapshot: Kw
          } = ww;
          const ow = [`client=${null!==dw&&void 0!==dw?dw:"none"}`];
          null !== xw && ow.push(`playedS=${xw}`);
          const vw = Kw.pageAgeS;
          "number" === typeof vw && ow.push(`pageAgeS=${vw}`), ow.push("hidden=" + (sw ? 1 : 0));
          for (const Sw of Ow) {
            const ww = Kw[Sw];
            "number" === typeof ww && Number.isFinite(ww) && ow.push(`${Sw}=${ww}`)
          }
          const Ww = Kw.recState;
          return "string" === typeof Ww && ow.push(`recState=${Ww}`), ow.join(" ")
        }(ww);
      if (!(0, Kw.p)()) return void(0, Kw.h)("memory", dw);
      Vw.push(dw);
      const xw = Iw < Sw && function(ww) {
        let {
          client: dw,
          playedS: xw,
          hidden: sw,
          snapshot: Kw
        } = ww;
        return "home" === dw && !0 === Kw.afterJoin && !sw && null !== xw && xw < Ww
      }(ww);
      xw && Iw++, (xw || Vw.length >= vw) && Jw()
    }

    function Jw() {
      for (const ww of Vw.splice(0))(0, Kw.h)("memory", ww)
    }
    const pw = {
      loading: tw.i,
      inGame: ww => "inGame" === ww
    };

    function Tw() {
      if (Pw >= Hw) return;
      const ww = new mw(performance.now());
      ww.sample(Ew().snapshot);
      const dw = setInterval((() => {
        ww.sample(Ew().snapshot);
        const dw = ww.due(performance.now());
        null !== dw && Uw(dw)
      }), Cw);
      Nw = {
        peak: ww,
        timer: dw
      }
    }

    function Uw(ww) {
      null !== Nw && (clearInterval(Nw.timer), Pw++, (0, Kw.h)("memory", Nw.peak.line(ww, performance.now())), Nw = null)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);