export const id = 66;
export const ids = [66];
export const modules = {
  55459: (II, LI, eI) => {
    eI.d(LI, {
      startRenderLite: () => RI
    });
    var AI = eI(3261),
      XI = eI(2383),
      aI = eI(5746),
      KI = eI(784),
      SI = eI(7679),
      fI = eI(44307),
      GI = eI(7670),
      uI = eI(41652),
      yI = eI(41814),
      TI = eI(41760),
      HI = eI(44169),
      vI = eI(1615);
    var cI = eI(6790),
      JI = eI(55468);
    const BI = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class hI {
      constructor(II) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = II
      }
      line(II, LI) {
        const eI = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === II || II === this.noted || LI - this.atMs < eI ? null : (this.noted = II, this.lines++, this.atMs = LI, `${this.label}: ${II}`)
      }
    }
    class pI {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new hI("gl links"), this.programUse = new hI("gl programs")
      }
      linkLines(II) {
        if (!II) return [];
        const [LI, ...eI] = II.split("\n"), AI = Number(LI), XI = AI - this.linkLinesLogged, aI = eI.slice(Math.max(0, -XI));
        return this.linkLinesLogged = AI + eI.length, XI > 0 ? [`gl link lines: ${XI} not logged`, ...aI] : aI
      }
      failures(II) {
        const LI = II ? II.split(" ") : [],
          eI = LI.slice(this.failuresLogged).map((II => {
            var LI;
            const [eI, AI] = II.split(":"), XI = null !== (LI = BI.get(eI.slice(-1))) && void 0 !== LI ? LI : "";
            return `gl link failed: program row ${parseInt(eI)}${XI}, read ${AI} ms after issue`
          }));
        return this.failuresLogged = LI.length, eI
      }
      heldAtBackstop(II) {
        return this.heldLogged || void 0 === II ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${II}`)
      }
      summaryLines(II, LI, eI, AI) {
        const XI = this.links.line(II, eI);
        return [XI && `${XI}; tab ${(0,JI.g)(AI)}`, this.programUse.line(LI, eI)].filter((II => null !== II))
      }
    }
    var zI = eI(7481),
      dI = eI(12742);
    class CI {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(II) {
        this.lastEndMs = -1, this.afterVisibility = II
      }
      frame(II) {
        if (II.nested) return "nested";
        const LI = this.lastEndMs >= 0 ? II.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = II.coreEndMs, this.afterVisibility = !1, LI
      }
    }

    function wI(II, LI) {
      return "first" === II ? "the first frame" : "visibility" === II ? "the first frame since the tab was hidden or shown" : "nested" === II ? "inside another frame's call" : `${(0,dI.b)(II)} ms since the last frame's call${LI>0?` (${LI} animation frames skipped)`:""}`
    }
    class mI {
      constructor(II, LI) {
        this.max = II, this.unlogged = LI, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(II) {
        return this.used++, this.used === this.max ? `${II}; ${this.unlogged}` : II
      }
    }
    class UI {
      constructor() {
        this.firstMs = -1, this.gap = new CI, this.lines = new mI(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new mI(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(II, LI) {
        this.viewMs < 0 && (this.viewMs = II, this.hiddenAtViewMs = LI)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(II, LI) {
        this.firstMs < 0 && (this.firstMs = II.enteredMs, this.hiddenAtFirstMs = LI.hiddenMs);
        const eI = this.gap.frame(II);
        if (LI.hidden || II.coreEndMs - II.enteredMs < 100 && ("number" !== typeof eI || eI < 150)) return null;
        const AI = this.viewMs >= 0 && II.enteredMs >= this.viewMs ? II.enteredMs - this.viewMs : null;
        if (null !== AI && AI - (LI.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(sI(II, eI, AI)) : null;
        return II.enteredMs - this.firstMs - (LI.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(sI(II, eI, AI))
      }
    }

    function sI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AI = II.coreReturnedMs - II.coreStartMs,
        XI = II.tickUs / 1e3,
        aI = II.renderUs / 1e3,
        KI = null === eI ? "" : `, view +${Math.round(eI)}`;
      return `slow frame +${Math.round(II.enteredMs)} (${function(II){switch(II.caller){case"animationFrame":return II.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(II)}, ${II.kind}${KI}): ${wI(LI,II.skippedAnimationFrames)}; feeds ${(0,dI.b)(II.coreStartMs-II.enteredMs)} ms, core ${(0,dI.b)(AI)} ms (before ticks ${(0,dI.b)(Math.max(0,AI-XI-aI))}, ${II.ticks} ticks ${(0,dI.b)(XI)}, render ${(0,dI.b)(aI)}), events ${(0,dI.b)(II.coreEndMs-II.coreReturnedMs)} ms; net ${(0,dI.b)(II.netUs/1e3)} ms, kept ${II.netKept} B, streak ${II.netStreak}${II.netAll?", read all":""}` + function(II) {
        if (0 === II.renderUs) return "";
        const LI = Math.max(0, II.renderUs - II.sendsUs - II.prepUs - II.drawUs - II.emitUs);
        return `; render split: sends ${(0,dI.b)(II.sendsUs/1e3)}, prep ${(0,dI.b)(II.prepUs/1e3)}, gl ${(0,dI.b)(II.drawUs/1e3)}, emit ${(0,dI.b)(II.emitUs/1e3)}, other ${(0,dI.b)(LI/1e3)}`
      }(II) + function(II) {
        if (0 === II.eventsReadMs) return "";
        const LI = 0 === II.afterWalkMs ? II.coreEndMs : II.afterWalkMs,
          eI = II.eventsReadMs - II.coreReturnedMs;
        return `; events split: read ${(0,dI.b)(eI)}, walk ${(0,dI.b)(LI-II.eventsReadMs)}, after ${(0,dI.b)(II.coreEndMs-LI)}`
      }(II)
    }
    const WI = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      FI = 2 ** 31;

    function lI(II, LI) {
      const eI = {};
      for (const AI of WI) {
        if (void 0 === LI) {
          eI[AI] = II[AI];
          continue
        }
        const XI = II[AI] - LI[AI] >>> 0;
        if (XI >= FI) return null;
        eI[AI] = XI
      }
      return eI
    }

    function nI(II) {
      return `${Math.round(II/1024)} KB`
    }

    function DI(II) {
      const LI = null === II.draws ? "draws unread" : `${II.draws} draws`;
      if (null === II.gl) return `${II.kind} ${LI}, GL counts unread`;
      const eI = II.gl;
      return 0 === eI.glCalls && null !== II.draws && II.draws > 0 ? `${II.kind} ${LI}` : `${II.kind} ${LI}, ${eI.glCalls} GL calls, ${eI.glBufferWrites} buffer writes ${nI(eI.glBufferBytes)}, ${eI.glTextureUploads} texture uploads ${nI(eI.glTextureBytes)}, ${eI.glPrograms} program switches`
    }
    class OI {
      constructor() {
        this.gap = new CI, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(II, LI) {
        const eI = this.work(II),
          AI = this.gap.frame(II);
        this.framesSeen = !0;
        let XI = null;
        return ("number" === typeof AI && AI >= 1e3 || II.coreEndMs - II.enteredMs >= 1e3) && !LI.hidden && this.lines < 10 && (this.lines++, XI = function(II, LI, eI, AI) {
          const XI = wI(LI, II.skippedAnimationFrames),
            aI = 0 === eI.length ? "no frames before it seen" : eI.map(DI).join(" | ");
          return `stalled frame +${Math.round(II.enteredMs)} (${II.kind}): ${XI}, call ${(0,dI.b)(II.coreEndMs-II.enteredMs)} ms; the ${eI.length} frames before, oldest first: ${aI}; itself: ${DI(AI)}; ${function(II){let LI=0,eI=0;for(const AI of II)LI+=AI.gpuTimed,eI+=AI.gpuUs;return 0===LI?"gpu timer read none back":`gpu timer read ${LI} back, mean ${(0,dI.b)(eI/LI/1e3)} ms`}([...eI,AI])}`
        }(II, AI, this.before, eI), 10 === this.lines && (XI += "; later stalled frames unlogged")), this.before.push(eI), this.before.length > 4 && this.before.shift(), XI
      }
      work(II) {
        const LI = null === II.census ? null : lI(II.census),
          eI = null !== II.census && null !== this.lastGl ? lI(II.census, this.lastGl) : null,
          AI = null === this.lastGpuTimed ? 0 : II.gpuTimed - this.lastGpuTimed >>> 0,
          XI = null === this.lastGpuTimed ? 0 : II.gpuUs - this.lastGpuUs >>> 0,
          aI = AI >= FI || XI >= FI ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: AI,
            gpuUs: XI
          };
        return this.lastGl = LI, this.lastGpuTimed = II.gpuTimed, this.lastGpuUs = II.gpuUs, {
          kind: II.kind,
          draws: null === II.census ? null : "drawn" === II.kind ? (0, fI.d)(II.census) : 0,
          gl: eI,
          ...aI
        }
      }
    }
    class MI {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(II, LI, eI) {
        if ("none" !== LI && (this.frames++, "paced" === LI && this.paced++, "drawn" === LI)) {
          if (this.drawn++, this.renderUs += eI, this.renderUsMax = Math.max(this.renderUsMax, eI), null !== this.lastDrawnMs) {
            const LI = II - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, LI), LI >= 50 && this.longGaps++
          }
          this.lastDrawnMs = II
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const II = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, II
      }
    }

    function NI(II) {
      return (II / 1048576).toFixed(1)
    }

    function ZI(II, LI) {
      const eI = II / LI;
      return eI >= 10 ? `${Math.round(eI)}` : eI.toFixed(1).replace(/\.0$/, "")
    }

    function jI(II, LI) {
      return `${(II/LI/1024).toFixed(1)} KiB`
    }
    const QI = [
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
      iI = 2 ** 31;

    function VI(II, LI) {
      const eI = LI.windowMs / 1e3,
        AI = [`${Math.round(eI)}s: ${II.drawn} drawn (${(II.drawn/eI).toFixed(1)}/s), ${II.paced} paced, ${II.frames-II.drawn-II.paced} skipped`, `gap max ${Math.round(II.gapMaxMs)} ms, ${II.longGaps} over 50 ms`, `render cpu ${II.drawn?(II.renderUs/II.drawn/1e3).toFixed(2):"-"} ms mean, ${(II.renderUsMax/1e3).toFixed(1)} max`];
      null !== LI.gpu && AI.push(`gpu ${LI.gpu.timed?(LI.gpu.us/LI.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${LI.gpu.timed} timed`);
      const XI = LI.census;
      AI.push(null === XI ? "draws none yet" : `draws ${(0,fI.d)(XI)} (terrain ${XI.terrainOpaque}+${XI.terrainTransparent}, pack ${XI.terrainPack}, meshes ${XI.regular+XI.thin+XI.line+XI.text} (${XI.text} text, ${XI.thin} thin, ${XI.line} line), sky ${XI.earthSky+XI.skyMeshes}, particles ${XI.particles})`), null !== XI && XI.ringCopiesMax > 0 && AI.push(`frame rings ${XI.ringCopiesMax} copies max, ${XI.ringBusyWrites} busy writes so far`);
      const aI = null !== XI && null !== LI.censusBefore ? function(II, LI, eI) {
        const AI = eI => LI[eI] - II[eI] >>> 0,
          XI = AI("glCalls");
        if (eI <= 0 || 0 === XI || XI >= iI) return null;
        let aI = XI;
        const KI = [];
        for (const [SI, fI, GI] of QI) {
          const II = AI(SI),
            LI = void 0 === GI ? 0 : AI(GI);
          if (aI -= II, aI < 0 || LI >= iI) return null;
          KI.push(`${fI} ${ZI(II,eI)}${void 0===GI?"":` of ${jI(LI,eI)}`}`)
        }
        return `gl calls ${ZI(XI,eI)} a drawn frame (${KI.join(", ")}, other ${ZI(aI,eI)})`
      }(LI.censusBefore, XI, II.drawn) : null;
      null !== aI && AI.push(aI);
      const KI = null === LI.gpuBytesBefore ? "" : ` (${LI.gpuBytes>=LI.gpuBytesBefore?"+":"-"}${NI(Math.abs(LI.gpuBytes-LI.gpuBytesBefore))})`;
      return AI.push(`gpu mem ${NI(LI.gpuBytes)} MiB${KI}`), AI.push(`pending ${LI.pending}`, "terrain " + (LI.terrainDrawn ? "drawn" : "not drawn yet")), LI.eventsUnlogged > 0 && AI.push(`${LI.eventsUnlogged} events unlogged`), AI.join("; ")
    }
    class EI {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(II) {
        return this.logged >= 20 || this.seen.has(II) ? (this.unlogged++, null) : (this.seen.add(II), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${II}` : II)
      }
      takeUnlogged() {
        const II = this.unlogged;
        return this.unlogged = 0, II
      }
    }

    function xI(II) {
      (0, vI.l)("renderlite", II)
    }
    class YI {
      constructor(II) {
        this.frames = new MI, this.slowFrames = new UI, this.stalls = new OI, this.decodeLines = 0, this.events = new EI, this.programLines = new pI, this.compileSummary = new hI("webgpu compiles"), this.hidden = new JI.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = II => {
          const LI = this.decodeLines < 20 ? function(II) {
            var LI;
            const eI = II.returnedMs - II.startMs;
            return eI < 20 && II.width * II.height * 4 < 1048576 ? null : `image decode ${null===II.url?"bytes":null!==(LI=II.url.split("?")[0].split("/").pop())&&void 0!==LI?LI:II.url} ${II.width}x${II.height} (${Math.round(II.bytes/1024)} KB PNG) +${Math.round(II.startMs)}: call ${(0,dI.b)(eI)} ms, bitmap ${(0,dI.b)(II.resolvedMs-II.returnedMs)} ms after`
          }(II) : null;
          null !== LI && (this.decodeLines++, xI(LI))
        }, this.visibilityChanged = () => {
          const II = performance.now();
          this.hidden.changed(II), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(II)
        }, this.gy = () => {
          var II, LI;
          const eI = this.session,
            XI = (0, yI.l)(),
            aI = performance.now();
          var KI;
          if (this.logLinks(aI), this.logGrid(), null === eI || eI.isStopped || !0 !== (null === XI || void 0 === XI ? void 0 : XI.isCoreRunning)) return null === (KI = window.bloxdRenderDebug) || void 0 === KI || delete KI.meshMaterials, void this.restartWindow(aI);
          if (document.hidden) return;
          if (aI - this.windowStart < 2500) return;
          if (! function(II) {
              return II < 12 || (II - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const GI = eI.headerWord(SI.R.GpuTimed),
            TI = eI.headerWord(SI.R.GpuFrameUs),
            HI = this.sampled === eI ? {
              timed: GI - this.gpuTimed >>> 0,
              us: TI - this.gpuUs >>> 0
            } : null,
            vI = (0, fI.f)(XI.api),
            cI = this.sampled === eI ? this.censusAtStart : null;
          this.censusAtStart = vI, this.sampled = eI, this.gpuTimed = GI, this.gpuUs = TI;
          const JI = null !== (II = null === (LI = (0, uI.mb)((0, AI.u)())) || void 0 === LI ? void 0 : LI.fR()) && void 0 !== II ? II : 0;
          xI(VI(this.frames.take(), {
            windowMs: aI - this.windowStart,
            gpu: HI,
            census: vI,
            censusBefore: cI,
            gpuBytes: JI,
            gpuBytesBefore: this.gpuBytes,
            pending: eI.headerWord(SI.R.RenderPending),
            terrainDrawn: 0 !== (eI.headerWord(SI.R.LoadSteps) & SI.bb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const BI = window.bloxdRenderDebug;
          void 0 !== (null === BI || void 0 === BI ? void 0 : BI.meshMaterials) && (xI(`mesh materials ${BI.meshMaterials}`), delete BI.meshMaterials), this.gpuBytes = JI, this.windowStart = aI
        }, this.webGpu = "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), xI(`${(0,zI.b)(II)}; client ${XI.p.client} (${XI.p.reason})`), setInterval(this.gy, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, HI.l)(this.decoded)
      }
      frame(II, LI, eI) {
        const AI = performance.now();
        var XI;
        this.session !== II && (null === (XI = window.bloxdRenderDebug) || void 0 === XI || delete XI.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), II.timesEvents = !0);
        this.session = II;
        const aI = II.headerWord(SI.R.RenderUs);
        this.frames.frame(eI.coreStartMs, LI, "drawn" === LI ? aI : 0);
        const KI = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(AI).hiddenMs
          },
          GI = this.slowFrames.frame({
            ...eI,
            coreReturnedMs: II.coreReturnedMs,
            coreEndMs: AI,
            tickUs: II.headerWord(SI.R.TickUs),
            renderUs: aI,
            ticks: II.headerWord(SI.R.TicksRun),
            kind: LI,
            netUs: II.headerWord(SI.R.NetDrainUs),
            netKept: II.headerWord(SI.R.NetInKept),
            netStreak: II.headerWord(SI.R.NetKeptStreak),
            sendsUs: II.headerWord(SI.R.RenderSendsUs),
            prepUs: II.headerWord(SI.R.RenderPrepUs),
            drawUs: II.headerWord(SI.R.RenderDrawUs),
            emitUs: II.headerWord(SI.R.RenderEmitUs),
            eventsReadMs: II.eventsReadMs,
            afterWalkMs: II.afterWalkMs
          }, KI);
        null !== GI && xI(GI);
        const uI = (0, yI.l)(),
          TI = this.stalls.frame({
            ...eI,
            coreEndMs: AI,
            kind: LI,
            census: !0 === (null === uI || void 0 === uI ? void 0 : uI.isCoreRunning) ? (0, fI.f)(uI.api) : null,
            gpuTimed: II.headerWord(SI.R.GpuTimed),
            gpuUs: II.headerWord(SI.R.GpuFrameUs)
          }, KI);
        null !== TI && xI(TI)
      }
      coreErrors(II) {
        for (const {
            code: AI,
            detail: XI
          }
          of II) {
          var LI, eI;
          if (AI >= SI.v.RenderDeviceLost && AI <= SI.v.RenderSerialLinks) this.event(`render error ${(0,GI.$d)(AI)}${null!==(LI=null===(eI=(0,TI.i)(AI,XI))||void 0===eI?void 0:eI.words)&&void 0!==LI?LI:""} (detail ${XI})`)
        }
      }
      reload(II, LI, eI, AI) {
        this.censusAtStart = null, this.event(`render reload: ${II?"webgpu":"gl"} ${eI}, losses ${LI}${void 0===AI?"":`: ${AI}`}`)
      }
      glContextLost(II, LI, eI) {
        const AI = null === LI || void 0 === LI ? void 0 : LI.split(" "),
          XI = 3 === (null === AI || void 0 === AI ? void 0 : AI.length) ? `vertex arrays ${AI[0]}, keyed draws peak ${AI[1]} (sweep floor ${AI[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${II?"in game":"at home"}: ${XI}, render distance ${null!==eI&&void 0!==eI?eI:"none"}`)
      }
      playable(II) {
        xI(function(II) {
          let {
            at: LI,
            sinceBoundMs: eI,
            rendererBound: AI,
            shownBy: XI
          } = II;
          return `first view playable at ${LI} ms, ${null===eI?"player never bound":`${Math.round(eI)} ms since the player was bound`}, ${null!==XI?`by the ${XI.backstop} backstop, ${XI.cause}`:AI?"drawn whole":"no renderer"}`
        }(II)), this.slowFrames.viewed(II.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(II) {
        let {
          site: LI,
          error: eI,
          header: AI
        } = II;
        const XI = null !== AI && 0 !== AI.lastError ? `, last error ${(0,GI.$d)(AI.lastError)} (detail ${AI.lastErrorDetail})` : "",
          aI = eI instanceof Error ? `${eI.name}: ${eI.message}` : null === eI || void 0 === eI ? "" : String(eI);
        this.event(`core stopped at ${LI}${XI}${aI&&`: ${aI}`}`)
      }
      event(II) {
        const LI = this.events.admit(II);
        null !== LI && xI(LI)
      }
      restartWindow(II) {
        this.frames.restart(), this.windowStart = II;
        const LI = this.session,
          eI = (0, yI.l)();
        this.censusAtStart = null === LI || LI.isStopped || !0 !== (null === eI || void 0 === eI ? void 0 : eI.isCoreRunning) ? null : (0, fI.f)(eI.api), null === LI || LI.isStopped ? this.sampled = null : (this.sampled = LI, this.gpuTimed = LI.headerWord(SI.R.GpuTimed), this.gpuUs = LI.headerWord(SI.R.GpuFrameUs))
      }
      logLinks(II) {
        const LI = window.bloxdRenderDebug;
        for (const XI of this.programLines.failures(null === LI || void 0 === LI ? void 0 : LI.linkFailures)) this.event(XI);
        for (const XI of this.programLines.linkLines(null === LI || void 0 === LI ? void 0 : LI.linkLines)) xI(XI);
        const eI = this.programLines.heldAtBackstop(null === LI || void 0 === LI ? void 0 : LI.heldAtBackstop);
        null !== eI && xI(eI);
        for (const XI of this.programLines.summaryLines(null === LI || void 0 === LI ? void 0 : LI.links, null === LI || void 0 === LI ? void 0 : LI.programUse, II, this.hidden.totals(II))) xI(XI);
        const AI = this.compileSummary.line(null === LI || void 0 === LI ? void 0 : LI.compiles, II);
        if (null !== AI && xI(AI), void 0 !== (null === LI || void 0 === LI ? void 0 : LI.prejoin) && LI.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = LI.prejoin;
          const II = (0, aI.f)();
          xI(`prejoin ${LI.prejoin}${null===II?"":`; ${II}`}`)
        }
        void 0 !== (null === LI || void 0 === LI ? void 0 : LI.underwaterPrewarm) && LI.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = LI.underwaterPrewarm, xI(`underwater ${LI.underwaterPrewarm}`))
      }
      logGrid() {
        var II;
        const LI = null === (II = window.bloxdRenderDebug) || void 0 === II ? void 0 : II.gridFaces;
        this.gridLogged || void 0 === LI || (this.gridLogged = !0, xI(`gl1 grid ${LI}`))
      }
      logRenderer() {
        var II, LI;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const eI = window.bloxdRenderDebug,
          AI = (0, KI.A)(),
          XI = void 0 === (null === eI || void 0 === eI ? void 0 : eI.parallelCompile) ? "" : `; parallel compile ${eI.parallelCompile}`;
        xI(`renderer gl ${AI?`${AI.vendor} / ${AI.renderer}`:"(not read)"}; terrain fetch ${null!==(II=null===eI||void 0===eI?void 0:eI.fetch)&&void 0!==II?II:"(not noted)"}${XI}`), xI(`renderer caps ${null!==(LI=null===eI||void 0===eI?void 0:eI.caps)&&void 0!==LI?LI:"(not noted)"}`), (0, aI.d)(this.webGpu) && xI(`prejoin held back: ${(0,aI.e)()?"the Android app's hold":"android_prejoin_warm_v1 off"} asked no stage before the join`)
      }
    }
    let rI = null;

    function RI(II) {
      return (0, cI.f)(), rI ??= new YI(II), rI
    }
  },
  7481: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(5786);

    function XI(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, AI.g)();
      if (null === II) return "backend: none picked (no renderer build)";
      const XI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none",
        aI = null !== (LI = II.featureLevel) && void 0 !== LI ? LI : II.adapter ? "core" : "none",
        KI = null === eI ? "" : `, android_compat_webgpu_v1 ${eI}`;
      return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${XI}, featureLevel ${aI}${KI}`
    }
  },
  55468: (II, LI, eI) => {
    function AI(II) {
      return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
    }
    eI.d(LI, {
      e: () => XI,
      g: () => AI
    });
    class XI {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(II) {
        this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(II) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? II - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44307: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      f: () => aI,
      h: () => SI
    });
    var AI = eI(43890),
      XI = eI(41814);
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

    function aI(II) {
      if (II.queries.drawCensus() < AI.Db.BYTES) return null;
      const LI = II.memoryData(II.scratch(), AI.Db.BYTES, 4, "the draw census");
      return null === LI ? null : {
        terrainOpaque: AI.Db.terrainOpaque(LI, 0),
        terrainTransparent: AI.Db.terrainTransparent(LI, 0),
        terrainPack: AI.Db.terrainPack(LI, 0),
        earthSky: AI.Db.earthSky(LI, 0),
        skyMeshes: AI.Db.skyMeshes(LI, 0),
        regular: AI.Db.regular(LI, 0),
        thin: AI.Db.thin(LI, 0),
        line: AI.Db.line(LI, 0),
        text: AI.Db.text(LI, 0),
        particles: AI.Db.particles(LI, 0),
        terrainParts: AI.Db.terrainParts(LI, 0),
        terrainCompiling: AI.Db.terrainCompiling(LI, 0),
        ringCopiesMax: AI.Db.ringCopiesMax(LI, 0),
        ringBusyWrites: AI.Db.ringBusyWrites(LI, 0),
        glCalls: AI.Db.glCalls(LI, 0),
        glDraws: AI.Db.glDraws(LI, 0),
        glBufferBinds: AI.Db.glBufferBinds(LI, 0),
        glRangeBinds: AI.Db.glRangeBinds(LI, 0),
        glAttributes: AI.Db.glAttributes(LI, 0),
        glUniforms: AI.Db.glUniforms(LI, 0),
        glBufferWrites: AI.Db.glBufferWrites(LI, 0),
        glBufferBytes: AI.Db.glBufferBytes(LI, 0),
        glTextureUploads: AI.Db.glTextureUploads(LI, 0),
        glTextureBytes: AI.Db.glTextureBytes(LI, 0),
        glPrograms: AI.Db.glPrograms(LI, 0),
        glTextureBinds: AI.Db.glTextureBinds(LI, 0)
      }
    }

    function KI(II) {
      const {
        terrainOpaque: LI,
        terrainTransparent: eI,
        earthSky: AI,
        skyMeshes: XI,
        regular: aI,
        thin: KI,
        line: SI,
        text: fI,
        particles: GI
      } = II;
      return LI + eI + AI + XI + aI + KI + SI + fI + GI
    }

    function SI() {
      const II = (0, XI.l)();
      return !0 === (null === II || void 0 === II ? void 0 : II.isCoreRunning) ? function(II) {
        const LI = aI(II);
        if (null === LI) return [];
        const {
          terrainOpaque: eI,
          terrainTransparent: AI,
          terrainPack: XI,
          earthSky: SI,
          skyMeshes: fI,
          regular: GI,
          thin: uI,
          line: yI,
          text: TI,
          particles: HI
        } = LI;
        return [{
          label: "Drawn",
          value: `${KI(LI)}`
        }, {
          label: "Terrain",
          value: `${eI} opaque / ${AI} transparent (${XI} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${GI} / ${uI}`
        }, {
          label: "Text / Lines",
          value: `${TI} / ${yI}`
        }, {
          label: "Sky / Particles",
          value: `${SI+fI} / ${HI}`
        }]
      }(II.api) : []
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);