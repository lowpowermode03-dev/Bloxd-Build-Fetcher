export const id = 66;
export const ids = [66];
export const modules = {
  55346: (kk, mk, Gk) => {
    Gk.d(mk, {
      startRenderLite: () => zk
    });
    var Qk = Gk(3358),
      hk = Gk(2418),
      ck = Gk(5900),
      xk = Gk(799),
      Hk = Gk(7791),
      Jk = Gk(44352),
      dk = Gk(7786),
      Zk = Gk(41625),
      jk = Gk(41787),
      Mk = Gk(41721),
      nk = Gk(44224),
      ek = Gk(1612);
    var Xk = Gk(6911),
      Uk = Gk(55351);
    const gk = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class lk {
      constructor(kk) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = kk
      }
      line(kk, mk) {
        const Gk = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === kk || kk === this.noted || mk - this.atMs < Gk ? null : (this.noted = kk, this.lines++, this.atMs = mk, `${this.label}: ${kk}`)
      }
    }
    class pk {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new lk("gl links"), this.programUse = new lk("gl programs")
      }
      linkLines(kk) {
        if (!kk) return [];
        const [mk, ...Gk] = kk.split("\n"), Qk = Number(mk), hk = Qk - this.linkLinesLogged, ck = Gk.slice(Math.max(0, -hk));
        return this.linkLinesLogged = Qk + Gk.length, hk > 0 ? [`gl link lines: ${hk} not logged`, ...ck] : ck
      }
      failures(kk) {
        const mk = kk ? kk.split(" ") : [],
          Gk = mk.slice(this.failuresLogged).map((kk => {
            var mk;
            const [Gk, Qk] = kk.split(":"), hk = null !== (mk = gk.get(Gk.slice(-1))) && void 0 !== mk ? mk : "";
            return `gl link failed: program row ${parseInt(Gk)}${hk}, read ${Qk} ms after issue`
          }));
        return this.failuresLogged = mk.length, Gk
      }
      heldAtBackstop(kk) {
        return this.heldLogged || void 0 === kk ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${kk}`)
      }
      summaryLines(kk, mk, Gk, Qk) {
        const hk = this.links.line(kk, Gk);
        return [hk && `${hk}; tab ${(0,Uk.f)(Qk)}`, this.programUse.line(mk, Gk)].filter((kk => null !== kk))
      }
    }
    var qk = Gk(7581),
      Ck = Gk(12923);
    class Rk {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(kk) {
        this.lastEndMs = -1, this.afterVisibility = kk
      }
      frame(kk) {
        if (kk.nested) return "nested";
        const mk = this.lastEndMs >= 0 ? kk.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = kk.coreEndMs, this.afterVisibility = !1, mk
      }
    }

    function Pk(kk, mk) {
      return "first" === kk ? "the first frame" : "visibility" === kk ? "the first frame since the tab was hidden or shown" : "nested" === kk ? "inside another frame's call" : `${(0,Ck.c)(kk)} ms since the last frame's call${mk>0?` (${mk} animation frames skipped)`:""}`
    }
    class Lk {
      constructor(kk, mk) {
        this.max = kk, this.unlogged = mk, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(kk) {
        return this.used++, this.used === this.max ? `${kk}; ${this.unlogged}` : kk
      }
    }
    class ik {
      constructor() {
        this.firstMs = -1, this.gap = new Rk, this.lines = new Lk(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new Lk(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(kk, mk) {
        this.viewMs < 0 && (this.viewMs = kk, this.hiddenAtViewMs = mk)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(kk, mk) {
        this.firstMs < 0 && (this.firstMs = kk.enteredMs, this.hiddenAtFirstMs = mk.hiddenMs);
        const Gk = this.gap.frame(kk);
        if (mk.hidden || kk.coreEndMs - kk.enteredMs < 100 && ("number" !== typeof Gk || Gk < 150)) return null;
        const Qk = this.viewMs >= 0 && kk.enteredMs >= this.viewMs ? kk.enteredMs - this.viewMs : null;
        if (null !== Qk && Qk - (mk.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(Ik(kk, Gk, Qk)) : null;
        return kk.enteredMs - this.firstMs - (mk.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(Ik(kk, Gk, Qk))
      }
    }

    function Ik(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Qk = kk.coreReturnedMs - kk.coreStartMs,
        hk = kk.tickUs / 1e3,
        ck = kk.renderUs / 1e3,
        xk = null === Gk ? "" : `, view +${Math.round(Gk)}`;
      return `slow frame +${Math.round(kk.enteredMs)} (${function(kk){switch(kk.caller){case"animationFrame":return kk.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(kk)}, ${kk.kind}${xk}): ${Pk(mk,kk.skippedAnimationFrames)}; feeds ${(0,Ck.c)(kk.coreStartMs-kk.enteredMs)} ms, core ${(0,Ck.c)(Qk)} ms (before ticks ${(0,Ck.c)(Math.max(0,Qk-hk-ck))}, ${kk.ticks} ticks ${(0,Ck.c)(hk)}, render ${(0,Ck.c)(ck)}), events ${(0,Ck.c)(kk.coreEndMs-kk.coreReturnedMs)} ms; net ${(0,Ck.c)(kk.netUs/1e3)} ms, kept ${kk.netKept} B, streak ${kk.netStreak}${kk.netAll?", read all":""}` + function(kk) {
        if (0 === kk.renderUs) return "";
        const mk = Math.max(0, kk.renderUs - kk.sendsUs - kk.prepUs - kk.drawUs - kk.emitUs);
        return `; render split: sends ${(0,Ck.c)(kk.sendsUs/1e3)}, prep ${(0,Ck.c)(kk.prepUs/1e3)}, gl ${(0,Ck.c)(kk.drawUs/1e3)}, emit ${(0,Ck.c)(kk.emitUs/1e3)}, other ${(0,Ck.c)(mk/1e3)}`
      }(kk) + function(kk) {
        if (0 === kk.eventsReadMs) return "";
        const mk = 0 === kk.afterWalkMs ? kk.coreEndMs : kk.afterWalkMs,
          Gk = kk.eventsReadMs - kk.coreReturnedMs;
        return `; events split: read ${(0,Ck.c)(Gk)}, walk ${(0,Ck.c)(mk-kk.eventsReadMs)}, after ${(0,Ck.c)(kk.coreEndMs-mk)}`
      }(kk)
    }
    const Tk = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      vk = 2 ** 31;

    function Sk(kk, mk) {
      const Gk = {};
      for (const Qk of Tk) {
        if (void 0 === mk) {
          Gk[Qk] = kk[Qk];
          continue
        }
        const hk = kk[Qk] - mk[Qk] >>> 0;
        if (hk >= vk) return null;
        Gk[Qk] = hk
      }
      return Gk
    }

    function uk(kk) {
      return `${Math.round(kk/1024)} KB`
    }

    function Dk(kk) {
      const mk = null === kk.draws ? "draws unread" : `${kk.draws} draws`;
      if (null === kk.gl) return `${kk.kind} ${mk}, GL counts unread`;
      const Gk = kk.gl;
      return 0 === Gk.glCalls && null !== kk.draws && kk.draws > 0 ? `${kk.kind} ${mk}` : `${kk.kind} ${mk}, ${Gk.glCalls} GL calls, ${Gk.glBufferWrites} buffer writes ${uk(Gk.glBufferBytes)}, ${Gk.glTextureUploads} texture uploads ${uk(Gk.glTextureBytes)}, ${Gk.glPrograms} program switches`
    }
    class ak {
      constructor() {
        this.gap = new Rk, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(kk, mk) {
        const Gk = this.work(kk),
          Qk = this.gap.frame(kk);
        this.framesSeen = !0;
        let hk = null;
        return ("number" === typeof Qk && Qk >= 1e3 || kk.coreEndMs - kk.enteredMs >= 1e3) && !mk.hidden && this.lines < 10 && (this.lines++, hk = function(kk, mk, Gk, Qk) {
          const hk = Pk(mk, kk.skippedAnimationFrames),
            ck = 0 === Gk.length ? "no frames before it seen" : Gk.map(Dk).join(" | ");
          return `stalled frame +${Math.round(kk.enteredMs)} (${kk.kind}): ${hk}, call ${(0,Ck.c)(kk.coreEndMs-kk.enteredMs)} ms; the ${Gk.length} frames before, oldest first: ${ck}; itself: ${Dk(Qk)}; ${function(kk){let mk=0,Gk=0;for(const Qk of kk)mk+=Qk.gpuTimed,Gk+=Qk.gpuUs;return 0===mk?"gpu timer read none back":`gpu timer read ${mk} back, mean ${(0,Ck.c)(Gk/mk/1e3)} ms`}([...Gk,Qk])}`
        }(kk, Qk, this.before, Gk), 10 === this.lines && (hk += "; later stalled frames unlogged")), this.before.push(Gk), this.before.length > 4 && this.before.shift(), hk
      }
      work(kk) {
        const mk = null === kk.census ? null : Sk(kk.census),
          Gk = null !== kk.census && null !== this.lastGl ? Sk(kk.census, this.lastGl) : null,
          Qk = null === this.lastGpuTimed ? 0 : kk.gpuTimed - this.lastGpuTimed >>> 0,
          hk = null === this.lastGpuTimed ? 0 : kk.gpuUs - this.lastGpuUs >>> 0,
          ck = Qk >= vk || hk >= vk ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: Qk,
            gpuUs: hk
          };
        return this.lastGl = mk, this.lastGpuTimed = kk.gpuTimed, this.lastGpuUs = kk.gpuUs, {
          kind: kk.kind,
          draws: null === kk.census ? null : "drawn" === kk.kind ? (0, Jk.c)(kk.census) : 0,
          gl: Gk,
          ...ck
        }
      }
    }
    class wk {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(kk, mk, Gk) {
        if ("none" !== mk && (this.frames++, "paced" === mk && this.paced++, "drawn" === mk)) {
          if (this.drawn++, this.renderUs += Gk, this.renderUsMax = Math.max(this.renderUsMax, Gk), null !== this.lastDrawnMs) {
            const mk = kk - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, mk), mk >= 50 && this.longGaps++
          }
          this.lastDrawnMs = kk
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const kk = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, kk
      }
    }

    function Ek(kk) {
      return (kk / 1048576).toFixed(1)
    }

    function Yk(kk, mk) {
      const Gk = kk / mk;
      return Gk >= 10 ? `${Math.round(Gk)}` : Gk.toFixed(1).replace(/\.0$/, "")
    }

    function Ok(kk, mk) {
      return `${(kk/mk/1024).toFixed(1)} KiB`
    }
    const Kk = [
        ["glDraws", "draws"],
        ["glBufferBinds", "bindBuffer"],
        ["glRangeBinds", "bindBufferRange"],
        ["glAttributes", "vertex arrays and attribs"],
        ["glUniforms", "uniforms"],
        ["glBufferWrites", "bufferSubData", "glBufferBytes"],
        ["glTextureUploads", "texture uploads", "glTextureBytes"],
        ["glPrograms", "useProgram"],
        ["glTextureBinds", "texture binds"]
      ],
      bk = 2 ** 31;

    function tk(kk, mk) {
      const Gk = mk.windowMs / 1e3,
        Qk = [`${Math.round(Gk)}s: ${kk.drawn} drawn (${(kk.drawn/Gk).toFixed(1)}/s), ${kk.paced} paced, ${kk.frames-kk.drawn-kk.paced} skipped`, `gap max ${Math.round(kk.gapMaxMs)} ms, ${kk.longGaps} over 50 ms`, `render cpu ${kk.drawn?(kk.renderUs/kk.drawn/1e3).toFixed(2):"-"} ms mean, ${(kk.renderUsMax/1e3).toFixed(1)} max`];
      null !== mk.gpu && Qk.push(`gpu ${mk.gpu.timed?(mk.gpu.us/mk.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${mk.gpu.timed} timed`);
      const hk = mk.census;
      Qk.push(null === hk ? "draws none yet" : `draws ${(0,Jk.c)(hk)} (terrain ${hk.terrainOpaque}+${hk.terrainTransparent}, pack ${hk.terrainPack}, meshes ${hk.regular+hk.thin+hk.line+hk.text} (${hk.text} text, ${hk.thin} thin, ${hk.line} line), sky ${hk.earthSky+hk.skyMeshes}, particles ${hk.particles})`), null !== hk && hk.ringCopiesMax > 0 && Qk.push(`frame rings ${hk.ringCopiesMax} copies max, ${hk.ringBusyWrites} busy writes so far`);
      const ck = null !== hk && null !== mk.censusBefore ? function(kk, mk, Gk) {
        const Qk = Gk => mk[Gk] - kk[Gk] >>> 0,
          hk = Qk("glCalls");
        if (Gk <= 0 || 0 === hk || hk >= bk) return null;
        let ck = hk;
        const xk = [];
        for (const [Hk, Jk, dk] of Kk) {
          const kk = Qk(Hk),
            mk = void 0 === dk ? 0 : Qk(dk);
          if (ck -= kk, ck < 0 || mk >= bk) return null;
          xk.push(`${Jk} ${Yk(kk,Gk)}${void 0===dk?"":` of ${Ok(mk,Gk)}`}`)
        }
        return `gl calls ${Yk(hk,Gk)} a drawn frame (${xk.join(", ")}, other ${Yk(ck,Gk)})`
      }(mk.censusBefore, hk, kk.drawn) : null;
      null !== ck && Qk.push(ck);
      const xk = null === mk.gpuBytesBefore ? "" : ` (${mk.gpuBytes>=mk.gpuBytesBefore?"+":"-"}${Ek(Math.abs(mk.gpuBytes-mk.gpuBytesBefore))})`;
      return Qk.push(`gpu mem ${Ek(mk.gpuBytes)} MiB${xk}`), Qk.push(`pending ${mk.pending}`, "terrain " + (mk.terrainDrawn ? "drawn" : "not drawn yet")), mk.eventsUnlogged > 0 && Qk.push(`${mk.eventsUnlogged} events unlogged`), Qk.join("; ")
    }
    class Bk {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(kk) {
        return this.logged >= 20 || this.seen.has(kk) ? (this.unlogged++, null) : (this.seen.add(kk), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${kk}` : kk)
      }
      takeUnlogged() {
        const kk = this.unlogged;
        return this.unlogged = 0, kk
      }
    }

    function Nk(kk) {
      (0, ek.m)("renderlite", kk)
    }
    class Wk {
      constructor(kk) {
        this.frames = new wk, this.slowFrames = new ik, this.stalls = new ak, this.decodeLines = 0, this.events = new Bk, this.programLines = new pk, this.compileSummary = new lk("webgpu compiles"), this.hidden = new Uk.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = kk => {
          const mk = this.decodeLines < 20 ? function(kk) {
            var mk;
            const Gk = kk.returnedMs - kk.startMs;
            return Gk < 20 && kk.width * kk.height * 4 < 1048576 ? null : `image decode ${null===kk.url?"bytes":null!==(mk=kk.url.split("?")[0].split("/").pop())&&void 0!==mk?mk:kk.url} ${kk.width}x${kk.height} (${Math.round(kk.bytes/1024)} KB PNG) +${Math.round(kk.startMs)}: call ${(0,Ck.c)(Gk)} ms, bitmap ${(0,Ck.c)(kk.resolvedMs-kk.returnedMs)} ms after`
          }(kk) : null;
          null !== mk && (this.decodeLines++, Nk(mk))
        }, this.visibilityChanged = () => {
          const kk = performance.now();
          this.hidden.changed(kk), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(kk)
        }, this.kM = () => {
          var kk, mk;
          const Gk = this.session,
            hk = (0, jk.i)(),
            ck = performance.now();
          var xk;
          if (this.logLinks(ck), this.logGrid(), null === Gk || Gk.isStopped || !0 !== (null === hk || void 0 === hk ? void 0 : hk.isCoreRunning)) return null === (xk = window.bloxdRenderDebug) || void 0 === xk || delete xk.meshMaterials, void this.restartWindow(ck);
          if (document.hidden) return;
          if (ck - this.windowStart < 2500) return;
          if (! function(kk) {
              return kk < 12 || (kk - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const dk = Gk.headerWord(Hk.R.GpuTimed),
            Mk = Gk.headerWord(Hk.R.GpuFrameUs),
            nk = this.sampled === Gk ? {
              timed: dk - this.gpuTimed >>> 0,
              us: Mk - this.gpuUs >>> 0
            } : null,
            ek = (0, Jk.d)(hk.api),
            Xk = this.sampled === Gk ? this.censusAtStart : null;
          this.censusAtStart = ek, this.sampled = Gk, this.gpuTimed = dk, this.gpuUs = Mk;
          const Uk = null !== (kk = null === (mk = (0, Zk.rb)((0, Qk.u)())) || void 0 === mk ? void 0 : mk.DW()) && void 0 !== kk ? kk : 0;
          Nk(tk(this.frames.take(), {
            windowMs: ck - this.windowStart,
            gpu: nk,
            census: ek,
            censusBefore: Xk,
            gpuBytes: Uk,
            gpuBytesBefore: this.gpuBytes,
            pending: Gk.headerWord(Hk.R.RenderPending),
            terrainDrawn: 0 !== (Gk.headerWord(Hk.R.LoadSteps) & Hk.cb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const gk = window.bloxdRenderDebug;
          void 0 !== (null === gk || void 0 === gk ? void 0 : gk.meshMaterials) && (Nk(`mesh materials ${gk.meshMaterials}`), delete gk.meshMaterials), this.gpuBytes = Uk, this.windowStart = ck
        }, this.webGpu = "webgpu" === (null === kk || void 0 === kk ? void 0 : kk.backend), Nk(`${(0,qk.e)(kk)}; client ${hk.p.client} (${hk.p.reason})`), setInterval(this.kM, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, nk.m)(this.decoded)
      }
      frame(kk, mk, Gk) {
        const Qk = performance.now();
        var hk;
        this.session !== kk && (null === (hk = window.bloxdRenderDebug) || void 0 === hk || delete hk.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), kk.timesEvents = !0);
        this.session = kk;
        const ck = kk.headerWord(Hk.R.RenderUs);
        this.frames.frame(Gk.coreStartMs, mk, "drawn" === mk ? ck : 0);
        const xk = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(Qk).hiddenMs
          },
          dk = this.slowFrames.frame({
            ...Gk,
            coreReturnedMs: kk.coreReturnedMs,
            coreEndMs: Qk,
            tickUs: kk.headerWord(Hk.R.TickUs),
            renderUs: ck,
            ticks: kk.headerWord(Hk.R.TicksRun),
            kind: mk,
            netUs: kk.headerWord(Hk.R.NetDrainUs),
            netKept: kk.headerWord(Hk.R.NetInKept),
            netStreak: kk.headerWord(Hk.R.NetKeptStreak),
            sendsUs: kk.headerWord(Hk.R.RenderSendsUs),
            prepUs: kk.headerWord(Hk.R.RenderPrepUs),
            drawUs: kk.headerWord(Hk.R.RenderDrawUs),
            emitUs: kk.headerWord(Hk.R.RenderEmitUs),
            eventsReadMs: kk.eventsReadMs,
            afterWalkMs: kk.afterWalkMs
          }, xk);
        null !== dk && Nk(dk);
        const Zk = (0, jk.i)(),
          Mk = this.stalls.frame({
            ...Gk,
            coreEndMs: Qk,
            kind: mk,
            census: !0 === (null === Zk || void 0 === Zk ? void 0 : Zk.isCoreRunning) ? (0, Jk.d)(Zk.api) : null,
            gpuTimed: kk.headerWord(Hk.R.GpuTimed),
            gpuUs: kk.headerWord(Hk.R.GpuFrameUs)
          }, xk);
        null !== Mk && Nk(Mk)
      }
      coreErrors(kk) {
        for (const {
            code: Qk,
            detail: hk
          }
          of kk) {
          var mk, Gk;
          if (Qk >= Hk.x.RenderDeviceLost && Qk <= Hk.x.RenderSerialLinks) this.event(`render error ${(0,dk.pe)(Qk)}${null!==(mk=null===(Gk=(0,Mk.k)(Qk,hk))||void 0===Gk?void 0:Gk.words)&&void 0!==mk?mk:""} (detail ${hk})`)
        }
      }
      reload(kk, mk, Gk, Qk) {
        this.censusAtStart = null, this.event(`render reload: ${kk?"webgpu":"gl"} ${Gk}, losses ${mk}${void 0===Qk?"":`: ${Qk}`}`)
      }
      glContextLost(kk, mk, Gk) {
        const Qk = null === mk || void 0 === mk ? void 0 : mk.split(" "),
          hk = 3 === (null === Qk || void 0 === Qk ? void 0 : Qk.length) ? `vertex arrays ${Qk[0]}, keyed draws peak ${Qk[1]} (sweep floor ${Qk[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${kk?"in game":"at home"}: ${hk}, render distance ${null!==Gk&&void 0!==Gk?Gk:"none"}`)
      }
      playable(kk) {
        Nk(function(kk) {
          let {
            at: mk,
            sinceBoundMs: Gk,
            rendererBound: Qk,
            shownBy: hk
          } = kk;
          return `first view playable at ${mk} ms, ${null===Gk?"player never bound":`${Math.round(Gk)} ms since the player was bound`}, ${null!==hk?`by the ${hk.backstop} backstop, ${hk.cause}`:Qk?"drawn whole":"no renderer"}`
        }(kk)), this.slowFrames.viewed(kk.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(kk) {
        let {
          site: mk,
          error: Gk,
          header: Qk
        } = kk;
        const hk = null !== Qk && 0 !== Qk.lastError ? `, last error ${(0,dk.pe)(Qk.lastError)} (detail ${Qk.lastErrorDetail})` : "",
          ck = Gk instanceof Error ? `${Gk.name}: ${Gk.message}` : null === Gk || void 0 === Gk ? "" : String(Gk);
        this.event(`core stopped at ${mk}${hk}${ck&&`: ${ck}`}`)
      }
      event(kk) {
        const mk = this.events.admit(kk);
        null !== mk && Nk(mk)
      }
      restartWindow(kk) {
        this.frames.restart(), this.windowStart = kk;
        const mk = this.session,
          Gk = (0, jk.i)();
        this.censusAtStart = null === mk || mk.isStopped || !0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.isCoreRunning) ? null : (0, Jk.d)(Gk.api), null === mk || mk.isStopped ? this.sampled = null : (this.sampled = mk, this.gpuTimed = mk.headerWord(Hk.R.GpuTimed), this.gpuUs = mk.headerWord(Hk.R.GpuFrameUs))
      }
      logLinks(kk) {
        const mk = window.bloxdRenderDebug;
        for (const hk of this.programLines.failures(null === mk || void 0 === mk ? void 0 : mk.linkFailures)) this.event(hk);
        for (const hk of this.programLines.linkLines(null === mk || void 0 === mk ? void 0 : mk.linkLines)) Nk(hk);
        const Gk = this.programLines.heldAtBackstop(null === mk || void 0 === mk ? void 0 : mk.heldAtBackstop);
        null !== Gk && Nk(Gk);
        for (const hk of this.programLines.summaryLines(null === mk || void 0 === mk ? void 0 : mk.links, null === mk || void 0 === mk ? void 0 : mk.programUse, kk, this.hidden.totals(kk))) Nk(hk);
        const Qk = this.compileSummary.line(null === mk || void 0 === mk ? void 0 : mk.compiles, kk);
        if (null !== Qk && Nk(Qk), void 0 !== (null === mk || void 0 === mk ? void 0 : mk.prejoin) && mk.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = mk.prejoin;
          const kk = (0, ck.k)();
          Nk(`prejoin ${mk.prejoin}${null===kk?"":`; ${kk}`}`)
        }
        void 0 !== (null === mk || void 0 === mk ? void 0 : mk.underwaterPrewarm) && mk.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = mk.underwaterPrewarm, Nk(`underwater ${mk.underwaterPrewarm}`))
      }
      logGrid() {
        var kk;
        const mk = null === (kk = window.bloxdRenderDebug) || void 0 === kk ? void 0 : kk.gridFaces;
        this.gridLogged || void 0 === mk || (this.gridLogged = !0, Nk(`gl1 grid ${mk}`))
      }
      logRenderer() {
        var kk, mk;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Gk = window.bloxdRenderDebug,
          Qk = (0, xk.D)(),
          hk = void 0 === (null === Gk || void 0 === Gk ? void 0 : Gk.parallelCompile) ? "" : `; parallel compile ${Gk.parallelCompile}`;
        Nk(`renderer gl ${Qk?`${Qk.vendor} / ${Qk.renderer}`:"(not read)"}; terrain fetch ${null!==(kk=null===Gk||void 0===Gk?void 0:Gk.fetch)&&void 0!==kk?kk:"(not noted)"}${hk}`), Nk(`renderer caps ${null!==(mk=null===Gk||void 0===Gk?void 0:Gk.caps)&&void 0!==mk?mk:"(not noted)"}`), (0, ck.e)(this.webGpu) && Nk(`prejoin held back: ${(0,ck.g)()?"the Android app's hold":"android_prejoin_warm_v1 off"} asked no stage before the join`)
      }
    }
    let Vk = null;

    function zk(kk) {
      return (0, Xk.h)(), Vk ??= new Wk(kk), Vk
    }
  },
  7581: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(5939);

    function hk(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Qk.e)();
      if (null === kk) return "backend: none picked (no renderer build)";
      const hk = kk.adapter ? `${kk.adapter.vendor}/${kk.adapter.architecture}` : "none",
        ck = null !== (mk = kk.featureLevel) && void 0 !== mk ? mk : kk.adapter ? "core" : "none",
        xk = null === Gk ? "" : `, android_compat_webgpu_v1 ${Gk}`;
      return `backend ${kk.backend}: reason ${kk.reason}, source ${kk.source}, adapter ${hk}, featureLevel ${ck}${xk}`
    }
  },
  55351: (kk, mk, Gk) => {
    function Qk(kk) {
      return `hidden ${kk.changes} changes, ${Math.round(kk.hiddenMs)} ms`
    }
    Gk.d(mk, {
      d: () => hk,
      f: () => Qk
    });
    class hk {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(kk) {
        this.changes++, document.hidden ? this.hiddenSinceMs = kk : this.hiddenSinceMs >= 0 && (this.hiddenMs += kk - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(kk) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? kk - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44352: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => ck,
      g: () => Hk
    });
    var Qk = Gk(43969),
      hk = Gk(41787);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function ck(kk) {
      if (kk.queries.drawCensus() < Qk.Eb.BYTES) return null;
      const mk = kk.memoryData(kk.scratch(), Qk.Eb.BYTES, 4, "the draw census");
      return null === mk ? null : {
        terrainOpaque: Qk.Eb.terrainOpaque(mk, 0),
        terrainTransparent: Qk.Eb.terrainTransparent(mk, 0),
        terrainPack: Qk.Eb.terrainPack(mk, 0),
        earthSky: Qk.Eb.earthSky(mk, 0),
        skyMeshes: Qk.Eb.skyMeshes(mk, 0),
        regular: Qk.Eb.regular(mk, 0),
        thin: Qk.Eb.thin(mk, 0),
        line: Qk.Eb.line(mk, 0),
        text: Qk.Eb.text(mk, 0),
        particles: Qk.Eb.particles(mk, 0),
        terrainParts: Qk.Eb.terrainParts(mk, 0),
        terrainCompiling: Qk.Eb.terrainCompiling(mk, 0),
        ringCopiesMax: Qk.Eb.ringCopiesMax(mk, 0),
        ringBusyWrites: Qk.Eb.ringBusyWrites(mk, 0),
        glCalls: Qk.Eb.glCalls(mk, 0),
        glDraws: Qk.Eb.glDraws(mk, 0),
        glBufferBinds: Qk.Eb.glBufferBinds(mk, 0),
        glRangeBinds: Qk.Eb.glRangeBinds(mk, 0),
        glAttributes: Qk.Eb.glAttributes(mk, 0),
        glUniforms: Qk.Eb.glUniforms(mk, 0),
        glBufferWrites: Qk.Eb.glBufferWrites(mk, 0),
        glBufferBytes: Qk.Eb.glBufferBytes(mk, 0),
        glTextureUploads: Qk.Eb.glTextureUploads(mk, 0),
        glTextureBytes: Qk.Eb.glTextureBytes(mk, 0),
        glPrograms: Qk.Eb.glPrograms(mk, 0),
        glTextureBinds: Qk.Eb.glTextureBinds(mk, 0)
      }
    }

    function xk(kk) {
      const {
        terrainOpaque: mk,
        terrainTransparent: Gk,
        earthSky: Qk,
        skyMeshes: hk,
        regular: ck,
        thin: xk,
        line: Hk,
        text: Jk,
        particles: dk
      } = kk;
      return mk + Gk + Qk + hk + ck + xk + Hk + Jk + dk
    }

    function Hk() {
      const kk = (0, hk.i)();
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
        const mk = ck(kk);
        if (null === mk) return [];
        const {
          terrainOpaque: Gk,
          terrainTransparent: Qk,
          terrainPack: hk,
          earthSky: Hk,
          skyMeshes: Jk,
          regular: dk,
          thin: Zk,
          line: jk,
          text: Mk,
          particles: nk
        } = mk;
        return [{
          label: "Drawn",
          value: `${xk(mk)}`
        }, {
          label: "Terrain",
          value: `${Gk} opaque / ${Qk} transparent (${hk} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${dk} / ${Zk}`
        }, {
          label: "Text / Lines",
          value: `${Mk} / ${jk}`
        }, {
          label: "Sky / Particles",
          value: `${Hk+Jk} / ${nk}`
        }]
      }(kk.api) : []
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);