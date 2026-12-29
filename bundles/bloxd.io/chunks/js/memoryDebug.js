export const id = 57;
export const ids = [57];
export const modules = {
  8283: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      startMemoryDebug: () => ih
    });
    var xh = Bh(4033),
      Vh = Bh(2275);
    const kh = 6e4,
      Oh = 5,
      vh = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Zh = 900,
      Rh = 30;
    const nh = 2e3,
      oh = 20,
      Wh = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Th {
      constructor(hh) {
        this.startMs = hh, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(hh) {
        this.samples++;
        for (const Bh of Wh) {
          const xh = Hh(hh[Bh]);
          var bh;
          if (null !== xh) this.peak.set(Bh, Math.max(null !== (bh = this.peak.get(Bh)) && void 0 !== bh ? bh : xh, xh))
        }
      }
      inGame(hh, bh) {
        this.sample(bh), null === this.inGameMs && (this.inGameMs = hh, this.inGameFootprintMiB = Hh(bh.footprintMiB), this.inGameGpuMiB = Hh(bh.gpuMiB))
      }
      due(hh) {
        return null !== this.inGameMs ? hh - this.inGameMs >= 6e4 ? "settled" : null : hh - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(hh, bh) {
        const Bh = [`join peak (${hh}): joinS=${th(bh-this.startMs)}`];
        null !== this.inGameMs && Bh.push(`inGameS=${th(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Bh.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Bh.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Bh.push(`samples=${this.samples}`);
        for (const xh of Wh) {
          const hh = this.peak.get(xh);
          void 0 !== hh && Bh.push(`${xh}=${hh}`)
        }
        return Bh.join(" ")
      }
    }

    function Hh(hh) {
      return "number" === typeof hh && Number.isFinite(hh) ? hh : null
    }

    function th(hh) {
      return Math.round(hh / 100) / 10
    }
    var fh = Bh(19),
      Xh = Bh(1181),
      Kh = Bh(23);
    const mh = [];
    let wh = 0,
      lh = null,
      Ch = 0;

    function ih() {
      (0, Vh.o)() && (0, Vh.y)(Lh), Qh(), setInterval(Qh, kh),
        function() {
          let hh = fh.d.get("gameState");
          (0, fh.i)(hh) && dh();
          Kh.i.subscribe("appManagerUpdated|gameState", (bh => {
            const Bh = function(hh, bh, Bh, xh) {
              return xh.loading(bh) && !xh.loading(hh) ? Bh ? "restart" : "start" : Bh ? xh.inGame(bh) ? "inGame" : xh.loading(bh) ? null : "end" : null
            }(hh, bh, null !== lh, ph);
            if (hh = bh, "restart" !== Bh && "end" !== Bh || Ih("left"), "start" === Bh || "restart" === Bh) dh();
            else if ("inGame" === Bh) {
              var xh;
              null === (xh = lh) || void 0 === xh || xh.peak.inGame(performance.now(), Yh().snapshot)
            }
          }))
        }()
    }

    function Yh() {
      var hh;
      const {
        client: bh,
        playedS: Bh,
        snapshot: Vh
      } = (0, Xh.s)(), kh = null !== (hh = Vh.wasmMainMiB) && void 0 !== hh ? hh : function() {
        try {
          return (0, Xh.$)((0, xh.m)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: bh,
        playedS: Bh,
        hidden: document.hidden,
        snapshot: {
          ...Vh,
          wasmMainMiB: kh
        }
      }
    }

    function Qh() {
      const hh = Yh(),
        bh = function(hh) {
          let {
            client: bh,
            playedS: Bh,
            hidden: xh,
            snapshot: Vh
          } = hh;
          const kh = [`client=${null!==bh&&void 0!==bh?bh:"none"}`];
          null !== Bh && kh.push(`playedS=${Bh}`);
          const Oh = Vh.pageAgeS;
          "number" === typeof Oh && kh.push(`pageAgeS=${Oh}`), kh.push("hidden=" + (xh ? 1 : 0));
          for (const Rh of vh) {
            const hh = Vh[Rh];
            "number" === typeof hh && Number.isFinite(hh) && kh.push(`${Rh}=${hh}`)
          }
          const Zh = Vh.recState;
          return "string" === typeof Zh && kh.push(`recState=${Zh}`), kh.join(" ")
        }(hh);
      if (!(0, Vh.o)()) return void(0, Vh.h)("memory", bh);
      mh.push(bh);
      const Bh = wh < Rh && function(hh) {
        let {
          client: bh,
          playedS: Bh,
          hidden: xh,
          snapshot: Vh
        } = hh;
        return "home" === bh && !0 === Vh.afterJoin && !xh && null !== Bh && Bh < Zh
      }(hh);
      Bh && wh++, (Bh || mh.length >= Oh) && Lh()
    }

    function Lh() {
      for (const hh of mh.splice(0))(0, Vh.h)("memory", hh)
    }
    const ph = {
      loading: fh.i,
      inGame: hh => "inGame" === hh
    };

    function dh() {
      if (Ch >= oh) return;
      const hh = new Th(performance.now());
      hh.sample(Yh().snapshot);
      const bh = setInterval((() => {
        hh.sample(Yh().snapshot);
        const bh = hh.due(performance.now());
        null !== bh && Ih(bh)
      }), nh);
      lh = {
        peak: hh,
        timer: bh
      }
    }

    function Ih(hh) {
      null !== lh && (clearInterval(lh.timer), Ch++, (0, Vh.h)("memory", lh.peak.line(hh, performance.now())), lh = null)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);