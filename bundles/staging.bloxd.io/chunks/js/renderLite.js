export const id = 67;
export const ids = [67];
export const modules = {
  55388: (tt, rt, Bt) => {
    Bt.d(rt, {
      startRenderLite: () => et
    });
    var kt = Bt(3299),
      St = Bt(2421),
      Nt = Bt(6064),
      gt = Bt(824),
      Lt = Bt(8095),
      Yt = Bt(44362),
      Dt = Bt(8087),
      dt = Bt(41808),
      xt = Bt(41968),
      nt = Bt(41907),
      Ut = Bt(44257),
      Mt = Bt(1652);
    var it = Bt(7088),
      Wt = Bt(55397);
    const ft = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Kt {
      constructor(tt) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = tt
      }
      line(tt, rt) {
        const Bt = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === tt || tt === this.noted || rt - this.atMs < Bt ? null : (this.noted = tt, this.lines++, this.atMs = rt, `${this.label}: ${tt}`)
      }
    }
    class Zt {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Kt("gl links"), this.programUse = new Kt("gl programs")
      }
      linkLines(tt) {
        if (!tt) return [];
        const [rt, ...Bt] = tt.split("\n"), kt = Number(rt), St = kt - this.linkLinesLogged, Nt = Bt.slice(Math.max(0, -St));
        return this.linkLinesLogged = kt + Bt.length, St > 0 ? [`gl link lines: ${St} not logged`, ...Nt] : Nt
      }
      failures(tt) {
        const rt = tt ? tt.split(" ") : [],
          Bt = rt.slice(this.failuresLogged).map((tt => {
            var rt;
            const [Bt, kt] = tt.split(":"), St = null !== (rt = ft.get(Bt.slice(-1))) && void 0 !== rt ? rt : "";
            return `gl link failed: program row ${parseInt(Bt)}${St}, read ${kt} ms after issue`
          }));
        return this.failuresLogged = rt.length, Bt
      }
      heldAtBackstop(tt) {
        return this.heldLogged || void 0 === tt ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${tt}`)
      }
      summaryLines(tt, rt, Bt, kt) {
        const St = this.links.line(tt, Bt);
        return [St && `${St}; tab ${(0,Wt.e)(kt)}`, this.programUse.line(rt, Bt)].filter((tt => null !== tt))
      }
    }
    var Xt = Bt(7811),
      Qt = Bt(13234);
    class wt {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(tt) {
        this.lastEndMs = -1, this.afterVisibility = tt
      }
      frame(tt) {
        if (tt.nested) return "nested";
        const rt = this.lastEndMs >= 0 ? tt.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = tt.coreEndMs, this.afterVisibility = !1, rt
      }
    }

    function ht(tt, rt) {
      return "first" === tt ? "the first frame" : "visibility" === tt ? "the first frame since the tab was hidden or shown" : "nested" === tt ? "inside another frame's call" : `${(0,Qt.b)(tt)} ms since the last frame's call${rt>0?` (${rt} animation frames skipped)`:""}`
    }
    class Ot {
      constructor(tt, rt) {
        this.max = tt, this.unlogged = rt, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(tt) {
        return this.used++, this.used === this.max ? `${tt}; ${this.unlogged}` : tt
      }
    }
    class jt {
      constructor() {
        this.firstMs = -1, this.gap = new wt, this.lines = new Ot(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new Ot(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(tt, rt) {
        this.viewMs < 0 && (this.viewMs = tt, this.hiddenAtViewMs = rt)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(tt, rt) {
        this.firstMs < 0 && (this.firstMs = tt.enteredMs, this.hiddenAtFirstMs = rt.hiddenMs);
        const Bt = this.gap.frame(tt);
        if (rt.hidden || tt.coreEndMs - tt.enteredMs < 100 && ("number" !== typeof Bt || Bt < 150)) return null;
        const kt = this.viewMs >= 0 && tt.enteredMs >= this.viewMs ? tt.enteredMs - this.viewMs : null;
        if (null !== kt && kt - (rt.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(Pt(tt, Bt, kt)) : null;
        return tt.enteredMs - this.firstMs - (rt.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(Pt(tt, Bt, kt))
      }
    }

    function Pt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kt = tt.coreReturnedMs - tt.coreStartMs,
        St = tt.tickUs / 1e3,
        Nt = tt.renderUs / 1e3,
        gt = null === Bt ? "" : `, view +${Math.round(Bt)}`;
      return `slow frame +${Math.round(tt.enteredMs)} (${function(tt){switch(tt.caller){case"animationFrame":return tt.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(tt)}, ${tt.kind}${gt}): ${ht(rt,tt.skippedAnimationFrames)}; feeds ${(0,Qt.b)(tt.coreStartMs-tt.enteredMs)} ms, core ${(0,Qt.b)(kt)} ms (before ticks ${(0,Qt.b)(Math.max(0,kt-St-Nt))}, ${tt.ticks} ticks ${(0,Qt.b)(St)}, render ${(0,Qt.b)(Nt)}), events ${(0,Qt.b)(tt.coreEndMs-tt.coreReturnedMs)} ms; net ${(0,Qt.b)(tt.netUs/1e3)} ms, kept ${tt.netKept} B, streak ${tt.netStreak}${tt.netAll?", read all":""}` + function(tt) {
        if (0 === tt.renderUs) return "";
        const rt = Math.max(0, tt.renderUs - tt.sendsUs - tt.prepUs - tt.drawUs - tt.emitUs);
        return `; render split: sends ${(0,Qt.b)(tt.sendsUs/1e3)}, prep ${(0,Qt.b)(tt.prepUs/1e3)}, gl ${(0,Qt.b)(tt.drawUs/1e3)}, emit ${(0,Qt.b)(tt.emitUs/1e3)}, other ${(0,Qt.b)(rt/1e3)}`
      }(tt) + function(tt) {
        if (0 === tt.eventsReadMs) return "";
        const rt = 0 === tt.afterWalkMs ? tt.coreEndMs : tt.afterWalkMs,
          Bt = tt.eventsReadMs - tt.coreReturnedMs;
        return `; events split: read ${(0,Qt.b)(Bt)}, walk ${(0,Qt.b)(rt-tt.eventsReadMs)}, after ${(0,Qt.b)(tt.coreEndMs-rt)}`
      }(tt)
    }
    const ct = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      bt = 2 ** 31;

    function mt(tt, rt) {
      const Bt = {};
      for (const kt of ct) {
        if (void 0 === rt) {
          Bt[kt] = tt[kt];
          continue
        }
        const St = tt[kt] - rt[kt] >>> 0;
        if (St >= bt) return null;
        Bt[kt] = St
      }
      return Bt
    }

    function yt(tt) {
      return `${Math.round(tt/1024)} KB`
    }

    function Ft(tt) {
      const rt = null === tt.draws ? "draws unread" : `${tt.draws} draws`;
      if (null === tt.gl) return `${tt.kind} ${rt}, GL counts unread`;
      const Bt = tt.gl;
      return 0 === Bt.glCalls && null !== tt.draws && tt.draws > 0 ? `${tt.kind} ${rt}` : `${tt.kind} ${rt}, ${Bt.glCalls} GL calls, ${Bt.glBufferWrites} buffer writes ${yt(Bt.glBufferBytes)}, ${Bt.glTextureUploads} texture uploads ${yt(Bt.glTextureBytes)}, ${Bt.glPrograms} program switches`
    }
    class pt {
      constructor() {
        this.gap = new wt, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(tt, rt) {
        const Bt = this.work(tt),
          kt = this.gap.frame(tt);
        this.framesSeen = !0;
        let St = null;
        return ("number" === typeof kt && kt >= 1e3 || tt.coreEndMs - tt.enteredMs >= 1e3) && !rt.hidden && this.lines < 10 && (this.lines++, St = function(tt, rt, Bt, kt) {
          const St = ht(rt, tt.skippedAnimationFrames),
            Nt = 0 === Bt.length ? "no frames before it seen" : Bt.map(Ft).join(" | ");
          return `stalled frame +${Math.round(tt.enteredMs)} (${tt.kind}): ${St}, call ${(0,Qt.b)(tt.coreEndMs-tt.enteredMs)} ms; the ${Bt.length} frames before, oldest first: ${Nt}; itself: ${Ft(kt)}; ${function(tt){let rt=0,Bt=0;for(const kt of tt)rt+=kt.gpuTimed,Bt+=kt.gpuUs;return 0===rt?"gpu timer read none back":`gpu timer read ${rt} back, mean ${(0,Qt.b)(Bt/rt/1e3)} ms`}([...Bt,kt])}`
        }(tt, kt, this.before, Bt), 10 === this.lines && (St += "; later stalled frames unlogged")), this.before.push(Bt), this.before.length > 4 && this.before.shift(), St
      }
      work(tt) {
        const rt = null === tt.census ? null : mt(tt.census),
          Bt = null !== tt.census && null !== this.lastGl ? mt(tt.census, this.lastGl) : null,
          kt = null === this.lastGpuTimed ? 0 : tt.gpuTimed - this.lastGpuTimed >>> 0,
          St = null === this.lastGpuTimed ? 0 : tt.gpuUs - this.lastGpuUs >>> 0,
          Nt = kt >= bt || St >= bt ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: kt,
            gpuUs: St
          };
        return this.lastGl = rt, this.lastGpuTimed = tt.gpuTimed, this.lastGpuUs = tt.gpuUs, {
          kind: tt.kind,
          draws: null === tt.census ? null : "drawn" === tt.kind ? (0, Yt.c)(tt.census) : 0,
          gl: Bt,
          ...Nt
        }
      }
    }
    class st {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(tt, rt, Bt) {
        if ("none" !== rt && (this.frames++, "paced" === rt && this.paced++, "drawn" === rt)) {
          if (this.drawn++, this.renderUs += Bt, this.renderUsMax = Math.max(this.renderUsMax, Bt), null !== this.lastDrawnMs) {
            const rt = tt - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, rt), rt >= 50 && this.longGaps++
          }
          this.lastDrawnMs = tt
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const tt = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, tt
      }
    }

    function Ct(tt) {
      return (tt / 1048576).toFixed(1)
    }

    function Vt(tt, rt) {
      const Bt = tt / rt;
      return Bt >= 10 ? `${Math.round(Bt)}` : Bt.toFixed(1).replace(/\.0$/, "")
    }

    function Tt(tt, rt) {
      return `${(tt/rt/1024).toFixed(1)} KiB`
    }
    const ut = [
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
      Jt = 2 ** 31;

    function At(tt, rt) {
      const Bt = rt.windowMs / 1e3,
        kt = [`${Math.round(Bt)}s: ${tt.drawn} drawn (${(tt.drawn/Bt).toFixed(1)}/s), ${tt.paced} paced, ${tt.frames-tt.drawn-tt.paced} skipped`, `gap max ${Math.round(tt.gapMaxMs)} ms, ${tt.longGaps} over 50 ms`, `render cpu ${tt.drawn?(tt.renderUs/tt.drawn/1e3).toFixed(2):"-"} ms mean, ${(tt.renderUsMax/1e3).toFixed(1)} max`];
      null !== rt.gpu && kt.push(`gpu ${rt.gpu.timed?(rt.gpu.us/rt.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${rt.gpu.timed} timed`);
      const St = rt.census;
      kt.push(null === St ? "draws none yet" : `draws ${(0,Yt.c)(St)} (terrain ${St.terrainOpaque}+${St.terrainTransparent}, pack ${St.terrainPack}, meshes ${St.regular+St.thin+St.line+St.text} (${St.text} text, ${St.thin} thin, ${St.line} line), sky ${St.earthSky+St.skyMeshes}, particles ${St.particles})`), null !== St && St.ringCopiesMax > 0 && kt.push(`frame rings ${St.ringCopiesMax} copies max, ${St.ringBusyWrites} busy writes so far`);
      const Nt = null !== St && null !== rt.censusBefore ? function(tt, rt, Bt) {
        const kt = Bt => rt[Bt] - tt[Bt] >>> 0,
          St = kt("glCalls");
        if (Bt <= 0 || 0 === St || St >= Jt) return null;
        let Nt = St;
        const gt = [];
        for (const [Lt, Yt, Dt] of ut) {
          const tt = kt(Lt),
            rt = void 0 === Dt ? 0 : kt(Dt);
          if (Nt -= tt, Nt < 0 || rt >= Jt) return null;
          gt.push(`${Yt} ${Vt(tt,Bt)}${void 0===Dt?"":` of ${Tt(rt,Bt)}`}`)
        }
        return `gl calls ${Vt(St,Bt)} a drawn frame (${gt.join(", ")}, other ${Vt(Nt,Bt)})`
      }(rt.censusBefore, St, tt.drawn) : null;
      null !== Nt && kt.push(Nt);
      const gt = null === rt.gpuBytesBefore ? "" : ` (${rt.gpuBytes>=rt.gpuBytesBefore?"+":"-"}${Ct(Math.abs(rt.gpuBytes-rt.gpuBytesBefore))})`;
      return kt.push(`gpu mem ${Ct(rt.gpuBytes)} MiB${gt}`), kt.push(`pending ${rt.pending}`, "terrain " + (rt.terrainDrawn ? "drawn" : "not drawn yet")), rt.eventsUnlogged > 0 && kt.push(`${rt.eventsUnlogged} events unlogged`), kt.join("; ")
    }
    class qt {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(tt) {
        return this.logged >= 20 || this.seen.has(tt) ? (this.unlogged++, null) : (this.seen.add(tt), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${tt}` : tt)
      }
      takeUnlogged() {
        const tt = this.unlogged;
        return this.unlogged = 0, tt
      }
    }

    function zt(tt) {
      (0, Mt.l)("renderlite", tt)
    }
    class lt {
      constructor(tt) {
        this.frames = new st, this.slowFrames = new jt, this.stalls = new pt, this.decodeLines = 0, this.events = new qt, this.programLines = new Zt, this.compileSummary = new Kt("webgpu compiles"), this.hidden = new Wt.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = tt => {
          const rt = this.decodeLines < 20 ? function(tt) {
            var rt;
            const Bt = tt.returnedMs - tt.startMs;
            return Bt < 20 && tt.width * tt.height * 4 < 1048576 ? null : `image decode ${null===tt.url?"bytes":null!==(rt=tt.url.split("?")[0].split("/").pop())&&void 0!==rt?rt:tt.url} ${tt.width}x${tt.height} (${Math.round(tt.bytes/1024)} KB PNG) +${Math.round(tt.startMs)}: call ${(0,Qt.b)(Bt)} ms, bitmap ${(0,Qt.b)(tt.resolvedMs-tt.returnedMs)} ms after`
          }(tt) : null;
          null !== rt && (this.decodeLines++, zt(rt))
        }, this.visibilityChanged = () => {
          const tt = performance.now();
          this.hidden.changed(tt), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(tt)
        }, this.kn = () => {
          var tt, rt;
          const Bt = this.session,
            St = (0, xt.l)(),
            Nt = performance.now();
          var gt;
          if (this.logLinks(Nt), this.logGrid(), null === Bt || Bt.isStopped || !0 !== (null === St || void 0 === St ? void 0 : St.isCoreRunning)) return null === (gt = window.bloxdRenderDebug) || void 0 === gt || delete gt.meshMaterials, void this.restartWindow(Nt);
          if (document.hidden) return;
          if (Nt - this.windowStart < 2500) return;
          if (! function(tt) {
              return tt < 12 || (tt - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Dt = Bt.headerWord(Lt.Z.GpuTimed),
            nt = Bt.headerWord(Lt.Z.GpuFrameUs),
            Ut = this.sampled === Bt ? {
              timed: Dt - this.gpuTimed >>> 0,
              us: nt - this.gpuUs >>> 0
            } : null,
            Mt = (0, Yt.d)(St.api),
            it = this.sampled === Bt ? this.censusAtStart : null;
          this.censusAtStart = Mt, this.sampled = Bt, this.gpuTimed = Dt, this.gpuUs = nt;
          const Wt = null !== (tt = null === (rt = (0, dt.kb)((0, kt.x)())) || void 0 === rt ? void 0 : rt.Aq()) && void 0 !== tt ? tt : 0;
          zt(At(this.frames.take(), {
            windowMs: Nt - this.windowStart,
            gpu: Ut,
            census: Mt,
            censusBefore: it,
            gpuBytes: Wt,
            gpuBytesBefore: this.gpuBytes,
            pending: Bt.headerWord(Lt.Z.RenderPending),
            terrainDrawn: 0 !== (Bt.headerWord(Lt.Z.LoadSteps) & Lt.pb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const ft = window.bloxdRenderDebug;
          void 0 !== (null === ft || void 0 === ft ? void 0 : ft.meshMaterials) && (zt(`mesh materials ${ft.meshMaterials}`), delete ft.meshMaterials), this.gpuBytes = Wt, this.windowStart = Nt
        }, this.webGpu = "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), zt(`${(0,Xt.e)(tt)}; client ${St.m.client} (${St.m.reason})`), setInterval(this.kn, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Ut.r)(this.decoded)
      }
      frame(tt, rt, Bt) {
        const kt = performance.now();
        var St;
        this.session !== tt && (null === (St = window.bloxdRenderDebug) || void 0 === St || delete St.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), tt.timesEvents = !0);
        this.session = tt;
        const Nt = tt.headerWord(Lt.Z.RenderUs);
        this.frames.frame(Bt.coreStartMs, rt, "drawn" === rt ? Nt : 0);
        const gt = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(kt).hiddenMs
          },
          Dt = this.slowFrames.frame({
            ...Bt,
            coreReturnedMs: tt.coreReturnedMs,
            coreEndMs: kt,
            tickUs: tt.headerWord(Lt.Z.TickUs),
            renderUs: Nt,
            ticks: tt.headerWord(Lt.Z.TicksRun),
            kind: rt,
            netUs: tt.headerWord(Lt.Z.NetDrainUs),
            netKept: tt.headerWord(Lt.Z.NetInKept),
            netStreak: tt.headerWord(Lt.Z.NetKeptStreak),
            sendsUs: tt.headerWord(Lt.Z.RenderSendsUs),
            prepUs: tt.headerWord(Lt.Z.RenderPrepUs),
            drawUs: tt.headerWord(Lt.Z.RenderDrawUs),
            emitUs: tt.headerWord(Lt.Z.RenderEmitUs),
            eventsReadMs: tt.eventsReadMs,
            afterWalkMs: tt.afterWalkMs
          }, gt);
        null !== Dt && zt(Dt);
        const dt = (0, xt.l)(),
          nt = this.stalls.frame({
            ...Bt,
            coreEndMs: kt,
            kind: rt,
            census: !0 === (null === dt || void 0 === dt ? void 0 : dt.isCoreRunning) ? (0, Yt.d)(dt.api) : null,
            gpuTimed: tt.headerWord(Lt.Z.GpuTimed),
            gpuUs: tt.headerWord(Lt.Z.GpuFrameUs)
          }, gt);
        null !== nt && zt(nt)
      }
      coreErrors(tt) {
        for (const {
            code: kt,
            detail: St
          }
          of tt) {
          var rt, Bt;
          if (kt >= Lt.D.RenderDeviceLost && kt <= Lt.D.RenderSerialLinks) this.event(`render error ${(0,Dt.me)(kt)}${null!==(rt=null===(Bt=(0,nt.h)(kt,St))||void 0===Bt?void 0:Bt.words)&&void 0!==rt?rt:""} (detail ${St})`)
        }
      }
      reload(tt, rt, Bt, kt) {
        this.censusAtStart = null, this.event(`render reload: ${tt?"webgpu":"gl"} ${Bt}, losses ${rt}${void 0===kt?"":`: ${kt}`}`)
      }
      glContextLost(tt, rt, Bt) {
        const kt = null === rt || void 0 === rt ? void 0 : rt.split(" "),
          St = 3 === (null === kt || void 0 === kt ? void 0 : kt.length) ? `vertex arrays ${kt[0]}, keyed draws peak ${kt[1]} (sweep floor ${kt[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${tt?"in game":"at home"}: ${St}, render distance ${null!==Bt&&void 0!==Bt?Bt:"none"}`)
      }
      playable(tt) {
        zt(function(tt) {
          let {
            at: rt,
            sinceBoundMs: Bt,
            rendererBound: kt,
            shownBy: St
          } = tt;
          return `first view playable at ${rt} ms, ${null===Bt?"player never bound":`${Math.round(Bt)} ms since the player was bound`}, ${null!==St?`by the ${St.backstop} backstop, ${St.cause}`:kt?"drawn whole":"no renderer"}`
        }(tt)), this.slowFrames.viewed(tt.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(tt) {
        let {
          site: rt,
          error: Bt,
          header: kt
        } = tt;
        const St = null !== kt && 0 !== kt.lastError ? `, last error ${(0,Dt.me)(kt.lastError)} (detail ${kt.lastErrorDetail})` : "",
          Nt = Bt instanceof Error ? `${Bt.name}: ${Bt.message}` : null === Bt || void 0 === Bt ? "" : String(Bt);
        this.event(`core stopped at ${rt}${St}${Nt&&`: ${Nt}`}`)
      }
      event(tt) {
        const rt = this.events.admit(tt);
        null !== rt && zt(rt)
      }
      restartWindow(tt) {
        this.frames.restart(), this.windowStart = tt;
        const rt = this.session,
          Bt = (0, xt.l)();
        this.censusAtStart = null === rt || rt.isStopped || !0 !== (null === Bt || void 0 === Bt ? void 0 : Bt.isCoreRunning) ? null : (0, Yt.d)(Bt.api), null === rt || rt.isStopped ? this.sampled = null : (this.sampled = rt, this.gpuTimed = rt.headerWord(Lt.Z.GpuTimed), this.gpuUs = rt.headerWord(Lt.Z.GpuFrameUs))
      }
      logLinks(tt) {
        const rt = window.bloxdRenderDebug;
        for (const St of this.programLines.failures(null === rt || void 0 === rt ? void 0 : rt.linkFailures)) this.event(St);
        for (const St of this.programLines.linkLines(null === rt || void 0 === rt ? void 0 : rt.linkLines)) zt(St);
        const Bt = this.programLines.heldAtBackstop(null === rt || void 0 === rt ? void 0 : rt.heldAtBackstop);
        null !== Bt && zt(Bt);
        for (const St of this.programLines.summaryLines(null === rt || void 0 === rt ? void 0 : rt.links, null === rt || void 0 === rt ? void 0 : rt.programUse, tt, this.hidden.totals(tt))) zt(St);
        const kt = this.compileSummary.line(null === rt || void 0 === rt ? void 0 : rt.compiles, tt);
        if (null !== kt && zt(kt), void 0 !== (null === rt || void 0 === rt ? void 0 : rt.prejoin) && rt.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = rt.prejoin;
          const tt = (0, Nt.j)();
          zt(`prejoin ${rt.prejoin}${null===tt?"":`; ${tt}`}`)
        }
        void 0 !== (null === rt || void 0 === rt ? void 0 : rt.underwaterPrewarm) && rt.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = rt.underwaterPrewarm, zt(`underwater ${rt.underwaterPrewarm}`))
      }
      logGrid() {
        var tt;
        const rt = null === (tt = window.bloxdRenderDebug) || void 0 === tt ? void 0 : tt.gridFaces;
        this.gridLogged || void 0 === rt || (this.gridLogged = !0, zt(`gl1 grid ${rt}`))
      }
      logRenderer() {
        var tt, rt;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Bt = window.bloxdRenderDebug,
          kt = (0, gt.A)(),
          St = void 0 === (null === Bt || void 0 === Bt ? void 0 : Bt.parallelCompile) ? "" : `; parallel compile ${Bt.parallelCompile}`;
        zt(`renderer gl ${kt?`${kt.vendor} / ${kt.renderer}`:"(not read)"}; terrain fetch ${null!==(tt=null===Bt||void 0===Bt?void 0:Bt.fetch)&&void 0!==tt?tt:"(not noted)"}${St}`), zt(`renderer caps ${null!==(rt=null===Bt||void 0===Bt?void 0:Bt.caps)&&void 0!==rt?rt:"(not noted)"}`), (0, Nt.e)(this.webGpu) && zt(`prejoin held back: ${(0,Nt.g)()?"the Android app's hold":"android_prejoin_warm_v1 off"} asked no stage before the join`)
      }
    }
    let ot = null;

    function et(tt) {
      return (0, it.f)(), ot ??= new lt(tt), ot
    }
  },
  7811: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St
    });
    var kt = Bt(6096);

    function St(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kt.e)();
      if (null === tt) return "backend: none picked (no renderer build)";
      const St = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none",
        Nt = null !== (rt = tt.featureLevel) && void 0 !== rt ? rt : tt.adapter ? "core" : "none",
        gt = null === Bt ? "" : `, android_compat_webgpu_v1 ${Bt}`;
      return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${St}, featureLevel ${Nt}${gt}`
    }
  },
  55397: (tt, rt, Bt) => {
    function kt(tt) {
      return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
    }
    Bt.d(rt, {
      b: () => St,
      e: () => kt
    });
    class St {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(tt) {
        this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(tt) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? tt - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44362: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      d: () => Nt,
      g: () => Lt
    });
    var kt = Bt(43977),
      St = Bt(41968);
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

    function Nt(tt) {
      if (tt.queries.drawCensus() < kt.Ab.BYTES) return null;
      const rt = tt.memoryData(tt.scratch(), kt.Ab.BYTES, 4, "the draw census");
      return null === rt ? null : {
        terrainOpaque: kt.Ab.terrainOpaque(rt, 0),
        terrainTransparent: kt.Ab.terrainTransparent(rt, 0),
        terrainPack: kt.Ab.terrainPack(rt, 0),
        earthSky: kt.Ab.earthSky(rt, 0),
        skyMeshes: kt.Ab.skyMeshes(rt, 0),
        regular: kt.Ab.regular(rt, 0),
        thin: kt.Ab.thin(rt, 0),
        line: kt.Ab.line(rt, 0),
        text: kt.Ab.text(rt, 0),
        particles: kt.Ab.particles(rt, 0),
        terrainParts: kt.Ab.terrainParts(rt, 0),
        terrainCompiling: kt.Ab.terrainCompiling(rt, 0),
        ringCopiesMax: kt.Ab.ringCopiesMax(rt, 0),
        ringBusyWrites: kt.Ab.ringBusyWrites(rt, 0),
        glCalls: kt.Ab.glCalls(rt, 0),
        glDraws: kt.Ab.glDraws(rt, 0),
        glBufferBinds: kt.Ab.glBufferBinds(rt, 0),
        glRangeBinds: kt.Ab.glRangeBinds(rt, 0),
        glAttributes: kt.Ab.glAttributes(rt, 0),
        glUniforms: kt.Ab.glUniforms(rt, 0),
        glBufferWrites: kt.Ab.glBufferWrites(rt, 0),
        glBufferBytes: kt.Ab.glBufferBytes(rt, 0),
        glTextureUploads: kt.Ab.glTextureUploads(rt, 0),
        glTextureBytes: kt.Ab.glTextureBytes(rt, 0),
        glPrograms: kt.Ab.glPrograms(rt, 0),
        glTextureBinds: kt.Ab.glTextureBinds(rt, 0)
      }
    }

    function gt(tt) {
      const {
        terrainOpaque: rt,
        terrainTransparent: Bt,
        earthSky: kt,
        skyMeshes: St,
        regular: Nt,
        thin: gt,
        line: Lt,
        text: Yt,
        particles: Dt
      } = tt;
      return rt + Bt + kt + St + Nt + gt + Lt + Yt + Dt
    }

    function Lt() {
      const tt = (0, St.l)();
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isCoreRunning) ? function(tt) {
        const rt = Nt(tt);
        if (null === rt) return [];
        const {
          terrainOpaque: Bt,
          terrainTransparent: kt,
          terrainPack: St,
          earthSky: Lt,
          skyMeshes: Yt,
          regular: Dt,
          thin: dt,
          line: xt,
          text: nt,
          particles: Ut
        } = rt;
        return [{
          label: "Drawn",
          value: `${gt(rt)}`
        }, {
          label: "Terrain",
          value: `${Bt} opaque / ${kt} transparent (${St} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Dt} / ${dt}`
        }, {
          label: "Text / Lines",
          value: `${nt} / ${xt}`
        }, {
          label: "Sky / Particles",
          value: `${Lt+Yt} / ${Ut}`
        }]
      }(tt.api) : []
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);