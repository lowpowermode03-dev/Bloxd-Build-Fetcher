export const id = 66;
export const ids = [66];
export const modules = {
  55367: (FF, LF, yF) => {
    yF.d(LF, {
      startRenderLite: () => lF
    });
    var EF = yF(3363),
      VF = yF(2484),
      UF = yF(5887),
      ZF = yF(747),
      pF = yF(7760),
      uF = yF(44443),
      HF = yF(7751),
      NF = yF(41748),
      rF = yF(41917),
      AF = yF(41859),
      CF = yF(44311),
      JF = yF(1669);
    var GF = yF(6935),
      eF = yF(55374);
    const bF = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class vF {
      constructor(FF) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = FF
      }
      line(FF, LF) {
        const yF = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === FF || FF === this.noted || LF - this.atMs < yF ? null : (this.noted = FF, this.lines++, this.atMs = LF, `${this.label}: ${FF}`)
      }
    }
    class QF {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new vF("gl links"), this.programUse = new vF("gl programs")
      }
      linkLines(FF) {
        if (!FF) return [];
        const [LF, ...yF] = FF.split("\n"), EF = Number(LF), VF = EF - this.linkLinesLogged, UF = yF.slice(Math.max(0, -VF));
        return this.linkLinesLogged = EF + yF.length, VF > 0 ? [`gl link lines: ${VF} not logged`, ...UF] : UF
      }
      failures(FF) {
        const LF = FF ? FF.split(" ") : [],
          yF = LF.slice(this.failuresLogged).map((FF => {
            var LF;
            const [yF, EF] = FF.split(":"), VF = null !== (LF = bF.get(yF.slice(-1))) && void 0 !== LF ? LF : "";
            return `gl link failed: program row ${parseInt(yF)}${VF}, read ${EF} ms after issue`
          }));
        return this.failuresLogged = LF.length, yF
      }
      heldAtBackstop(FF) {
        return this.heldLogged || void 0 === FF ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${FF}`)
      }
      summaryLines(FF, LF, yF, EF) {
        const VF = this.links.line(FF, yF);
        return [VF && `${VF}; tab ${(0,eF.i)(EF)}`, this.programUse.line(LF, yF)].filter((FF => null !== FF))
      }
    }
    var MF = yF(7582),
      wF = yF(12905);
    class aF {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(FF) {
        this.lastEndMs = -1, this.afterVisibility = FF
      }
      frame(FF) {
        if (FF.nested) return "nested";
        const LF = this.lastEndMs >= 0 ? FF.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = FF.coreEndMs, this.afterVisibility = !1, LF
      }
    }

    function RF(FF, LF) {
      return "first" === FF ? "the first frame" : "visibility" === FF ? "the first frame since the tab was hidden or shown" : "nested" === FF ? "inside another frame's call" : `${(0,wF.b)(FF)} ms since the last frame's call${LF>0?` (${LF} animation frames skipped)`:""}`
    }
    class qF {
      constructor(FF, LF) {
        this.max = FF, this.unlogged = LF, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(FF) {
        return this.used++, this.used === this.max ? `${FF}; ${this.unlogged}` : FF
      }
    }
    class gF {
      constructor() {
        this.firstMs = -1, this.gap = new aF, this.lines = new qF(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new qF(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(FF, LF) {
        this.viewMs < 0 && (this.viewMs = FF, this.hiddenAtViewMs = LF)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(FF, LF) {
        this.firstMs < 0 && (this.firstMs = FF.enteredMs, this.hiddenAtFirstMs = LF.hiddenMs);
        const yF = this.gap.frame(FF);
        if (LF.hidden || FF.coreEndMs - FF.enteredMs < 100 && ("number" !== typeof yF || yF < 150)) return null;
        const EF = this.viewMs >= 0 && FF.enteredMs >= this.viewMs ? FF.enteredMs - this.viewMs : null;
        if (null !== EF && EF - (LF.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(fF(FF, yF, EF)) : null;
        return FF.enteredMs - this.firstMs - (LF.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(fF(FF, yF, EF))
      }
    }

    function fF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const EF = FF.coreReturnedMs - FF.coreStartMs,
        VF = FF.tickUs / 1e3,
        UF = FF.renderUs / 1e3,
        ZF = null === yF ? "" : `, view +${Math.round(yF)}`;
      return `slow frame +${Math.round(FF.enteredMs)} (${function(FF){switch(FF.caller){case"animationFrame":return FF.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(FF)}, ${FF.kind}${ZF}): ${RF(LF,FF.skippedAnimationFrames)}; feeds ${(0,wF.b)(FF.coreStartMs-FF.enteredMs)} ms, core ${(0,wF.b)(EF)} ms (before ticks ${(0,wF.b)(Math.max(0,EF-VF-UF))}, ${FF.ticks} ticks ${(0,wF.b)(VF)}, render ${(0,wF.b)(UF)}), events ${(0,wF.b)(FF.coreEndMs-FF.coreReturnedMs)} ms; net ${(0,wF.b)(FF.netUs/1e3)} ms, kept ${FF.netKept} B, streak ${FF.netStreak}${FF.netAll?", read all":""}` + function(FF) {
        if (0 === FF.renderUs) return "";
        const LF = Math.max(0, FF.renderUs - FF.sendsUs - FF.prepUs - FF.drawUs - FF.emitUs);
        return `; render split: sends ${(0,wF.b)(FF.sendsUs/1e3)}, prep ${(0,wF.b)(FF.prepUs/1e3)}, gl ${(0,wF.b)(FF.drawUs/1e3)}, emit ${(0,wF.b)(FF.emitUs/1e3)}, other ${(0,wF.b)(LF/1e3)}`
      }(FF) + function(FF) {
        if (0 === FF.eventsReadMs) return "";
        const LF = 0 === FF.afterWalkMs ? FF.coreEndMs : FF.afterWalkMs,
          yF = FF.eventsReadMs - FF.coreReturnedMs;
        return `; events split: read ${(0,wF.b)(yF)}, walk ${(0,wF.b)(LF-FF.eventsReadMs)}, after ${(0,wF.b)(FF.coreEndMs-LF)}`
      }(FF)
    }
    const tF = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      XF = 2 ** 31;

    function kF(FF, LF) {
      const yF = {};
      for (const EF of tF) {
        if (void 0 === LF) {
          yF[EF] = FF[EF];
          continue
        }
        const VF = FF[EF] - LF[EF] >>> 0;
        if (VF >= XF) return null;
        yF[EF] = VF
      }
      return yF
    }

    function PF(FF) {
      return `${Math.round(FF/1024)} KB`
    }

    function nF(FF) {
      const LF = null === FF.draws ? "draws unread" : `${FF.draws} draws`;
      if (null === FF.gl) return `${FF.kind} ${LF}, GL counts unread`;
      const yF = FF.gl;
      return 0 === yF.glCalls && null !== FF.draws && FF.draws > 0 ? `${FF.kind} ${LF}` : `${FF.kind} ${LF}, ${yF.glCalls} GL calls, ${yF.glBufferWrites} buffer writes ${PF(yF.glBufferBytes)}, ${yF.glTextureUploads} texture uploads ${PF(yF.glTextureBytes)}, ${yF.glPrograms} program switches`
    }
    class IF {
      constructor() {
        this.gap = new aF, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(FF, LF) {
        const yF = this.work(FF),
          EF = this.gap.frame(FF);
        this.framesSeen = !0;
        let VF = null;
        return ("number" === typeof EF && EF >= 1e3 || FF.coreEndMs - FF.enteredMs >= 1e3) && !LF.hidden && this.lines < 10 && (this.lines++, VF = function(FF, LF, yF, EF) {
          const VF = RF(LF, FF.skippedAnimationFrames),
            UF = 0 === yF.length ? "no frames before it seen" : yF.map(nF).join(" | ");
          return `stalled frame +${Math.round(FF.enteredMs)} (${FF.kind}): ${VF}, call ${(0,wF.b)(FF.coreEndMs-FF.enteredMs)} ms; the ${yF.length} frames before, oldest first: ${UF}; itself: ${nF(EF)}; ${function(FF){let LF=0,yF=0;for(const EF of FF)LF+=EF.gpuTimed,yF+=EF.gpuUs;return 0===LF?"gpu timer read none back":`gpu timer read ${LF} back, mean ${(0,wF.b)(yF/LF/1e3)} ms`}([...yF,EF])}`
        }(FF, EF, this.before, yF), 10 === this.lines && (VF += "; later stalled frames unlogged")), this.before.push(yF), this.before.length > 4 && this.before.shift(), VF
      }
      work(FF) {
        const LF = null === FF.census ? null : kF(FF.census),
          yF = null !== FF.census && null !== this.lastGl ? kF(FF.census, this.lastGl) : null,
          EF = null === this.lastGpuTimed ? 0 : FF.gpuTimed - this.lastGpuTimed >>> 0,
          VF = null === this.lastGpuTimed ? 0 : FF.gpuUs - this.lastGpuUs >>> 0,
          UF = EF >= XF || VF >= XF ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: EF,
            gpuUs: VF
          };
        return this.lastGl = LF, this.lastGpuTimed = FF.gpuTimed, this.lastGpuUs = FF.gpuUs, {
          kind: FF.kind,
          draws: null === FF.census ? null : "drawn" === FF.kind ? (0, uF.d)(FF.census) : 0,
          gl: yF,
          ...UF
        }
      }
    }
    class DF {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(FF, LF, yF) {
        if ("none" !== LF && (this.frames++, "paced" === LF && this.paced++, "drawn" === LF)) {
          if (this.drawn++, this.renderUs += yF, this.renderUsMax = Math.max(this.renderUsMax, yF), null !== this.lastDrawnMs) {
            const LF = FF - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, LF), LF >= 50 && this.longGaps++
          }
          this.lastDrawnMs = FF
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const FF = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, FF
      }
    }

    function WF(FF) {
      return (FF / 1048576).toFixed(1)
    }

    function KF(FF, LF) {
      const yF = FF / LF;
      return yF >= 10 ? `${Math.round(yF)}` : yF.toFixed(1).replace(/\.0$/, "")
    }

    function cF(FF, LF) {
      return `${(FF/LF/1024).toFixed(1)} KiB`
    }
    const mF = [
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
      hF = 2 ** 31;

    function zF(FF, LF) {
      const yF = LF.windowMs / 1e3,
        EF = [`${Math.round(yF)}s: ${FF.drawn} drawn (${(FF.drawn/yF).toFixed(1)}/s), ${FF.paced} paced, ${FF.frames-FF.drawn-FF.paced} skipped`, `gap max ${Math.round(FF.gapMaxMs)} ms, ${FF.longGaps} over 50 ms`, `render cpu ${FF.drawn?(FF.renderUs/FF.drawn/1e3).toFixed(2):"-"} ms mean, ${(FF.renderUsMax/1e3).toFixed(1)} max`];
      null !== LF.gpu && EF.push(`gpu ${LF.gpu.timed?(LF.gpu.us/LF.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${LF.gpu.timed} timed`);
      const VF = LF.census;
      EF.push(null === VF ? "draws none yet" : `draws ${(0,uF.d)(VF)} (terrain ${VF.terrainOpaque}+${VF.terrainTransparent}, pack ${VF.terrainPack}, meshes ${VF.regular+VF.thin+VF.line+VF.text} (${VF.text} text, ${VF.thin} thin, ${VF.line} line), sky ${VF.earthSky+VF.skyMeshes}, particles ${VF.particles})`), null !== VF && VF.ringCopiesMax > 0 && EF.push(`frame rings ${VF.ringCopiesMax} copies max, ${VF.ringBusyWrites} busy writes so far`);
      const UF = null !== VF && null !== LF.censusBefore ? function(FF, LF, yF) {
        const EF = yF => LF[yF] - FF[yF] >>> 0,
          VF = EF("glCalls");
        if (yF <= 0 || 0 === VF || VF >= hF) return null;
        let UF = VF;
        const ZF = [];
        for (const [pF, uF, HF] of mF) {
          const FF = EF(pF),
            LF = void 0 === HF ? 0 : EF(HF);
          if (UF -= FF, UF < 0 || LF >= hF) return null;
          ZF.push(`${uF} ${KF(FF,yF)}${void 0===HF?"":` of ${cF(LF,yF)}`}`)
        }
        return `gl calls ${KF(VF,yF)} a drawn frame (${ZF.join(", ")}, other ${KF(UF,yF)})`
      }(LF.censusBefore, VF, FF.drawn) : null;
      null !== UF && EF.push(UF);
      const ZF = null === LF.gpuBytesBefore ? "" : ` (${LF.gpuBytes>=LF.gpuBytesBefore?"+":"-"}${WF(Math.abs(LF.gpuBytes-LF.gpuBytesBefore))})`;
      return EF.push(`gpu mem ${WF(LF.gpuBytes)} MiB${ZF}`), EF.push(`pending ${LF.pending}`, "terrain " + (LF.terrainDrawn ? "drawn" : "not drawn yet")), LF.eventsUnlogged > 0 && EF.push(`${LF.eventsUnlogged} events unlogged`), EF.join("; ")
    }
    class BF {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(FF) {
        return this.logged >= 20 || this.seen.has(FF) ? (this.unlogged++, null) : (this.seen.add(FF), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${FF}` : FF)
      }
      takeUnlogged() {
        const FF = this.unlogged;
        return this.unlogged = 0, FF
      }
    }

    function oF(FF) {
      (0, JF.i)("renderlite", FF)
    }
    class sF {
      constructor(FF) {
        this.frames = new DF, this.slowFrames = new gF, this.stalls = new IF, this.decodeLines = 0, this.events = new BF, this.programLines = new QF, this.compileSummary = new vF("webgpu compiles"), this.hidden = new eF.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = FF => {
          const LF = this.decodeLines < 20 ? function(FF) {
            var LF;
            const yF = FF.returnedMs - FF.startMs;
            return yF < 20 && FF.width * FF.height * 4 < 1048576 ? null : `image decode ${null===FF.url?"bytes":null!==(LF=FF.url.split("?")[0].split("/").pop())&&void 0!==LF?LF:FF.url} ${FF.width}x${FF.height} (${Math.round(FF.bytes/1024)} KB PNG) +${Math.round(FF.startMs)}: call ${(0,wF.b)(yF)} ms, bitmap ${(0,wF.b)(FF.resolvedMs-FF.returnedMs)} ms after`
          }(FF) : null;
          null !== LF && (this.decodeLines++, oF(LF))
        }, this.visibilityChanged = () => {
          const FF = performance.now();
          this.hidden.changed(FF), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(FF)
        }, this.Kr = () => {
          var FF, LF;
          const yF = this.session,
            VF = (0, rF.h)(),
            UF = performance.now();
          var ZF;
          if (this.logLinks(UF), this.logGrid(), null === yF || yF.isStopped || !0 !== (null === VF || void 0 === VF ? void 0 : VF.isCoreRunning)) return null === (ZF = window.bloxdRenderDebug) || void 0 === ZF || delete ZF.meshMaterials, void this.restartWindow(UF);
          if (document.hidden) return;
          if (UF - this.windowStart < 2500) return;
          if (! function(FF) {
              return FF < 12 || (FF - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const HF = yF.headerWord(pF.M.GpuTimed),
            AF = yF.headerWord(pF.M.GpuFrameUs),
            CF = this.sampled === yF ? {
              timed: HF - this.gpuTimed >>> 0,
              us: AF - this.gpuUs >>> 0
            } : null,
            JF = (0, uF.h)(VF.api),
            GF = this.sampled === yF ? this.censusAtStart : null;
          this.censusAtStart = JF, this.sampled = yF, this.gpuTimed = HF, this.gpuUs = AF;
          const eF = null !== (FF = null === (LF = (0, NF.sb)((0, EF.z)())) || void 0 === LF ? void 0 : LF.lT()) && void 0 !== FF ? FF : 0;
          oF(zF(this.frames.take(), {
            windowMs: UF - this.windowStart,
            gpu: CF,
            census: JF,
            censusBefore: GF,
            gpuBytes: eF,
            gpuBytesBefore: this.gpuBytes,
            pending: yF.headerWord(pF.M.RenderPending),
            terrainDrawn: 0 !== (yF.headerWord(pF.M.LoadSteps) & pF.V.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const bF = window.bloxdRenderDebug;
          void 0 !== (null === bF || void 0 === bF ? void 0 : bF.meshMaterials) && (oF(`mesh materials ${bF.meshMaterials}`), delete bF.meshMaterials), this.gpuBytes = eF, this.windowStart = UF
        }, this.webGpu = "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), oF(`${(0,MF.e)(FF)}; client ${VF.p.client} (${VF.p.reason})`), setInterval(this.Kr, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, CF.q)(this.decoded)
      }
      frame(FF, LF, yF) {
        const EF = performance.now();
        var VF;
        this.session !== FF && (null === (VF = window.bloxdRenderDebug) || void 0 === VF || delete VF.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), FF.timesEvents = !0);
        this.session = FF;
        const UF = FF.headerWord(pF.M.RenderUs);
        this.frames.frame(yF.coreStartMs, LF, "drawn" === LF ? UF : 0);
        const ZF = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(EF).hiddenMs
          },
          HF = this.slowFrames.frame({
            ...yF,
            coreReturnedMs: FF.coreReturnedMs,
            coreEndMs: EF,
            tickUs: FF.headerWord(pF.M.TickUs),
            renderUs: UF,
            ticks: FF.headerWord(pF.M.TicksRun),
            kind: LF,
            netUs: FF.headerWord(pF.M.NetDrainUs),
            netKept: FF.headerWord(pF.M.NetInKept),
            netStreak: FF.headerWord(pF.M.NetKeptStreak),
            sendsUs: FF.headerWord(pF.M.RenderSendsUs),
            prepUs: FF.headerWord(pF.M.RenderPrepUs),
            drawUs: FF.headerWord(pF.M.RenderDrawUs),
            emitUs: FF.headerWord(pF.M.RenderEmitUs),
            eventsReadMs: FF.eventsReadMs,
            afterWalkMs: FF.afterWalkMs
          }, ZF);
        null !== HF && oF(HF);
        const NF = (0, rF.h)(),
          AF = this.stalls.frame({
            ...yF,
            coreEndMs: EF,
            kind: LF,
            census: !0 === (null === NF || void 0 === NF ? void 0 : NF.isCoreRunning) ? (0, uF.h)(NF.api) : null,
            gpuTimed: FF.headerWord(pF.M.GpuTimed),
            gpuUs: FF.headerWord(pF.M.GpuFrameUs)
          }, ZF);
        null !== AF && oF(AF)
      }
      coreErrors(FF) {
        for (const {
            code: EF,
            detail: VF
          }
          of FF) {
          var LF, yF;
          if (EF >= pF.w.RenderDeviceLost && EF <= pF.w.RenderSerialLinks) this.event(`render error ${(0,HF.xe)(EF)}${null!==(LF=null===(yF=(0,AF.h)(EF,VF))||void 0===yF?void 0:yF.words)&&void 0!==LF?LF:""} (detail ${VF})`)
        }
      }
      reload(FF, LF, yF, EF) {
        this.censusAtStart = null, this.event(`render reload: ${FF?"webgpu":"gl"} ${yF}, losses ${LF}${void 0===EF?"":`: ${EF}`}`)
      }
      glContextLost(FF, LF, yF) {
        const EF = null === LF || void 0 === LF ? void 0 : LF.split(" "),
          VF = 3 === (null === EF || void 0 === EF ? void 0 : EF.length) ? `vertex arrays ${EF[0]}, keyed draws peak ${EF[1]} (sweep floor ${EF[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${FF?"in game":"at home"}: ${VF}, render distance ${null!==yF&&void 0!==yF?yF:"none"}`)
      }
      playable(FF) {
        oF(function(FF) {
          let {
            at: LF,
            sinceBoundMs: yF,
            rendererBound: EF,
            shownBy: VF
          } = FF;
          return `first view playable at ${LF} ms, ${null===yF?"player never bound":`${Math.round(yF)} ms since the player was bound`}, ${null!==VF?`by the ${VF.backstop} backstop, ${VF.cause}`:EF?"drawn whole":"no renderer"}`
        }(FF)), this.slowFrames.viewed(FF.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(FF) {
        let {
          site: LF,
          error: yF,
          header: EF
        } = FF;
        const VF = null !== EF && 0 !== EF.lastError ? `, last error ${(0,HF.xe)(EF.lastError)} (detail ${EF.lastErrorDetail})` : "",
          UF = yF instanceof Error ? `${yF.name}: ${yF.message}` : null === yF || void 0 === yF ? "" : String(yF);
        this.event(`core stopped at ${LF}${VF}${UF&&`: ${UF}`}`)
      }
      event(FF) {
        const LF = this.events.admit(FF);
        null !== LF && oF(LF)
      }
      restartWindow(FF) {
        this.frames.restart(), this.windowStart = FF;
        const LF = this.session,
          yF = (0, rF.h)();
        this.censusAtStart = null === LF || LF.isStopped || !0 !== (null === yF || void 0 === yF ? void 0 : yF.isCoreRunning) ? null : (0, uF.h)(yF.api), null === LF || LF.isStopped ? this.sampled = null : (this.sampled = LF, this.gpuTimed = LF.headerWord(pF.M.GpuTimed), this.gpuUs = LF.headerWord(pF.M.GpuFrameUs))
      }
      logLinks(FF) {
        const LF = window.bloxdRenderDebug;
        for (const VF of this.programLines.failures(null === LF || void 0 === LF ? void 0 : LF.linkFailures)) this.event(VF);
        for (const VF of this.programLines.linkLines(null === LF || void 0 === LF ? void 0 : LF.linkLines)) oF(VF);
        const yF = this.programLines.heldAtBackstop(null === LF || void 0 === LF ? void 0 : LF.heldAtBackstop);
        null !== yF && oF(yF);
        for (const VF of this.programLines.summaryLines(null === LF || void 0 === LF ? void 0 : LF.links, null === LF || void 0 === LF ? void 0 : LF.programUse, FF, this.hidden.totals(FF))) oF(VF);
        const EF = this.compileSummary.line(null === LF || void 0 === LF ? void 0 : LF.compiles, FF);
        if (null !== EF && oF(EF), void 0 !== (null === LF || void 0 === LF ? void 0 : LF.prejoin) && LF.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = LF.prejoin;
          const FF = (0, UF.j)();
          oF(`prejoin ${LF.prejoin}${null===FF?"":`; ${FF}`}`)
        }
        void 0 !== (null === LF || void 0 === LF ? void 0 : LF.underwaterPrewarm) && LF.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = LF.underwaterPrewarm, oF(`underwater ${LF.underwaterPrewarm}`))
      }
      logGrid() {
        var FF;
        const LF = null === (FF = window.bloxdRenderDebug) || void 0 === FF ? void 0 : FF.gridFaces;
        this.gridLogged || void 0 === LF || (this.gridLogged = !0, oF(`gl1 grid ${LF}`))
      }
      logRenderer() {
        var FF, LF;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const yF = window.bloxdRenderDebug,
          EF = (0, ZF.t)(),
          VF = void 0 === (null === yF || void 0 === yF ? void 0 : yF.parallelCompile) ? "" : `; parallel compile ${yF.parallelCompile}`;
        oF(`renderer gl ${EF?`${EF.vendor} / ${EF.renderer}`:"(not read)"}; terrain fetch ${null!==(FF=null===yF||void 0===yF?void 0:yF.fetch)&&void 0!==FF?FF:"(not noted)"}${VF}`), oF(`renderer caps ${null!==(LF=null===yF||void 0===yF?void 0:yF.caps)&&void 0!==LF?LF:"(not noted)"}`), (0, UF.f)(this.webGpu) && oF(`prejoin held back: ${(0,UF.h)()?"the Android app's hold":"android_prejoin_warm_v1 off"} asked no stage before the join`)
      }
    }
    let SF = null;

    function lF(FF) {
      return (0, GF.g)(), SF ??= new sF(FF), SF
    }
  },
  7582: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF
    });
    var EF = yF(5924);

    function VF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EF.c)();
      if (null === FF) return "backend: none picked (no renderer build)";
      const VF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none",
        UF = null !== (LF = FF.featureLevel) && void 0 !== LF ? LF : FF.adapter ? "core" : "none",
        ZF = null === yF ? "" : `, android_compat_webgpu_v1 ${yF}`;
      return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${VF}, featureLevel ${UF}${ZF}`
    }
  },
  55374: (FF, LF, yF) => {
    function EF(FF) {
      return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
    }
    yF.d(LF, {
      e: () => VF,
      i: () => EF
    });
    class VF {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(FF) {
        this.changes++, document.hidden ? this.hiddenSinceMs = FF : this.hiddenSinceMs >= 0 && (this.hiddenMs += FF - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(FF) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? FF - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44443: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => UF,
      k: () => pF
    });
    var EF = yF(44048),
      VF = yF(41917);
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

    function UF(FF) {
      if (FF.queries.drawCensus() < EF.ub.BYTES) return null;
      const LF = FF.memoryData(FF.scratch(), EF.ub.BYTES, 4, "the draw census");
      return null === LF ? null : {
        terrainOpaque: EF.ub.terrainOpaque(LF, 0),
        terrainTransparent: EF.ub.terrainTransparent(LF, 0),
        terrainPack: EF.ub.terrainPack(LF, 0),
        earthSky: EF.ub.earthSky(LF, 0),
        skyMeshes: EF.ub.skyMeshes(LF, 0),
        regular: EF.ub.regular(LF, 0),
        thin: EF.ub.thin(LF, 0),
        line: EF.ub.line(LF, 0),
        text: EF.ub.text(LF, 0),
        particles: EF.ub.particles(LF, 0),
        terrainParts: EF.ub.terrainParts(LF, 0),
        terrainCompiling: EF.ub.terrainCompiling(LF, 0),
        ringCopiesMax: EF.ub.ringCopiesMax(LF, 0),
        ringBusyWrites: EF.ub.ringBusyWrites(LF, 0),
        glCalls: EF.ub.glCalls(LF, 0),
        glDraws: EF.ub.glDraws(LF, 0),
        glBufferBinds: EF.ub.glBufferBinds(LF, 0),
        glRangeBinds: EF.ub.glRangeBinds(LF, 0),
        glAttributes: EF.ub.glAttributes(LF, 0),
        glUniforms: EF.ub.glUniforms(LF, 0),
        glBufferWrites: EF.ub.glBufferWrites(LF, 0),
        glBufferBytes: EF.ub.glBufferBytes(LF, 0),
        glTextureUploads: EF.ub.glTextureUploads(LF, 0),
        glTextureBytes: EF.ub.glTextureBytes(LF, 0),
        glPrograms: EF.ub.glPrograms(LF, 0),
        glTextureBinds: EF.ub.glTextureBinds(LF, 0)
      }
    }

    function ZF(FF) {
      const {
        terrainOpaque: LF,
        terrainTransparent: yF,
        earthSky: EF,
        skyMeshes: VF,
        regular: UF,
        thin: ZF,
        line: pF,
        text: uF,
        particles: HF
      } = FF;
      return LF + yF + EF + VF + UF + ZF + pF + uF + HF
    }

    function pF() {
      const FF = (0, VF.h)();
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isCoreRunning) ? function(FF) {
        const LF = UF(FF);
        if (null === LF) return [];
        const {
          terrainOpaque: yF,
          terrainTransparent: EF,
          terrainPack: VF,
          earthSky: pF,
          skyMeshes: uF,
          regular: HF,
          thin: NF,
          line: rF,
          text: AF,
          particles: CF
        } = LF;
        return [{
          label: "Drawn",
          value: `${ZF(LF)}`
        }, {
          label: "Terrain",
          value: `${yF} opaque / ${EF} transparent (${VF} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${HF} / ${NF}`
        }, {
          label: "Text / Lines",
          value: `${AF} / ${rF}`
        }, {
          label: "Sky / Particles",
          value: `${pF+uF} / ${CF}`
        }]
      }(FF.api) : []
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);