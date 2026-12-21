export const id = 66;
export const ids = [66];
export const modules = {
  54777: (EE, mE, XE) => {
    XE.d(mE, {
      startRenderLite: () => VE
    });
    var uE = XE(3369),
      OE = XE(2501),
      pE = XE(5918),
      lE = XE(817),
      UE = XE(7849),
      DE = XE(43906),
      qE = XE(7843),
      CE = XE(41268),
      IE = XE(41428),
      cE = XE(41371),
      LE = XE(43797),
      ME = XE(1726);
    var eE = XE(6978),
      AE = XE(38550);
    const PE = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class oE {
      constructor(EE) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = EE
      }
      line(EE, mE) {
        const XE = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === EE || EE === this.noted || mE - this.atMs < XE ? null : (this.noted = EE, this.lines++, this.atMs = mE, `${this.label}: ${EE}`)
      }
    }
    class JE {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new oE("gl links"), this.programUse = new oE("gl programs")
      }
      linkLines(EE) {
        if (!EE) return [];
        const [mE, ...XE] = EE.split("\n"), uE = Number(mE), OE = uE - this.linkLinesLogged, pE = XE.slice(Math.max(0, -OE));
        return this.linkLinesLogged = uE + XE.length, OE > 0 ? [`gl link lines: ${OE} not logged`, ...pE] : pE
      }
      failures(EE) {
        const mE = EE ? EE.split(" ") : [],
          XE = mE.slice(this.failuresLogged).map((EE => {
            var mE;
            const [XE, uE] = EE.split(":"), OE = null !== (mE = PE.get(XE.slice(-1))) && void 0 !== mE ? mE : "";
            return `gl link failed: program row ${parseInt(XE)}${OE}, read ${uE} ms after issue`
          }));
        return this.failuresLogged = mE.length, XE
      }
      heldAtBackstop(EE) {
        return this.heldLogged || void 0 === EE ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${EE}`)
      }
      summaryLines(EE, mE, XE, uE) {
        const OE = this.links.line(EE, XE);
        return [OE && `${OE}; tab ${(0,AE.f)(uE)}`, this.programUse.line(mE, XE)].filter((EE => null !== EE))
      }
    }
    var TE = XE(7634),
      yE = XE(12701);
    class bE {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(EE) {
        this.lastEndMs = -1, this.afterVisibility = EE
      }
      frame(EE) {
        if (EE.nested) return "nested";
        const mE = this.lastEndMs >= 0 ? EE.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = EE.coreEndMs, this.afterVisibility = !1, mE
      }
    }

    function HE(EE, mE) {
      return "first" === EE ? "the first frame" : "visibility" === EE ? "the first frame since the tab was hidden or shown" : "nested" === EE ? "inside another frame's call" : `${(0,yE.b)(EE)} ms since the last frame's call${mE>0?` (${mE} animation frames skipped)`:""}`
    }
    class hE {
      constructor(EE, mE) {
        this.max = EE, this.unlogged = mE, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(EE) {
        return this.used++, this.used === this.max ? `${EE}; ${this.unlogged}` : EE
      }
    }
    class jE {
      constructor() {
        this.firstMs = -1, this.gap = new bE, this.lines = new hE(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new hE(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(EE, mE) {
        this.viewMs < 0 && (this.viewMs = EE, this.hiddenAtViewMs = mE)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(EE, mE) {
        this.firstMs < 0 && (this.firstMs = EE.enteredMs, this.hiddenAtFirstMs = mE.hiddenMs);
        const XE = this.gap.frame(EE);
        if (mE.hidden || EE.coreEndMs - EE.enteredMs < 100 && ("number" !== typeof XE || XE < 150)) return null;
        const uE = this.viewMs >= 0 && EE.enteredMs >= this.viewMs ? EE.enteredMs - this.viewMs : null;
        if (null !== uE && uE - (mE.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(zE(EE, XE, uE)) : null;
        return EE.enteredMs - this.firstMs - (mE.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(zE(EE, XE, uE))
      }
    }

    function zE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const uE = EE.coreReturnedMs - EE.coreStartMs,
        OE = EE.tickUs / 1e3,
        pE = EE.renderUs / 1e3,
        lE = null === XE ? "" : `, view +${Math.round(XE)}`;
      return `slow frame +${Math.round(EE.enteredMs)} (${function(EE){switch(EE.caller){case"animationFrame":return EE.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(EE)}, ${EE.kind}${lE}): ${HE(mE,EE.skippedAnimationFrames)}; feeds ${(0,yE.b)(EE.coreStartMs-EE.enteredMs)} ms, core ${(0,yE.b)(uE)} ms (before ticks ${(0,yE.b)(Math.max(0,uE-OE-pE))}, ${EE.ticks} ticks ${(0,yE.b)(OE)}, render ${(0,yE.b)(pE)}), events ${(0,yE.b)(EE.coreEndMs-EE.coreReturnedMs)} ms; net ${(0,yE.b)(EE.netUs/1e3)} ms, kept ${EE.netKept} B, streak ${EE.netStreak}${EE.netAll?", read all":""}` + function(EE) {
        if (0 === EE.renderUs) return "";
        const mE = Math.max(0, EE.renderUs - EE.sendsUs - EE.prepUs - EE.drawUs - EE.emitUs);
        return `; render split: sends ${(0,yE.b)(EE.sendsUs/1e3)}, prep ${(0,yE.b)(EE.prepUs/1e3)}, gl ${(0,yE.b)(EE.drawUs/1e3)}, emit ${(0,yE.b)(EE.emitUs/1e3)}, other ${(0,yE.b)(mE/1e3)}`
      }(EE) + function(EE) {
        if (0 === EE.eventsReadMs) return "";
        const mE = 0 === EE.afterWalkMs ? EE.coreEndMs : EE.afterWalkMs,
          XE = EE.eventsReadMs - EE.coreReturnedMs;
        return `; events split: read ${(0,yE.b)(XE)}, walk ${(0,yE.b)(mE-EE.eventsReadMs)}, after ${(0,yE.b)(EE.coreEndMs-mE)}`
      }(EE)
    }
    const QE = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      SE = 2 ** 31;

    function iE(EE, mE) {
      const XE = {};
      for (const uE of QE) {
        if (void 0 === mE) {
          XE[uE] = EE[uE];
          continue
        }
        const OE = EE[uE] - mE[uE] >>> 0;
        if (OE >= SE) return null;
        XE[uE] = OE
      }
      return XE
    }

    function sE(EE) {
      return `${Math.round(EE/1024)} KB`
    }

    function RE(EE) {
      const mE = null === EE.draws ? "draws unread" : `${EE.draws} draws`;
      if (null === EE.gl) return `${EE.kind} ${mE}, GL counts unread`;
      const XE = EE.gl;
      return 0 === XE.glCalls && null !== EE.draws && EE.draws > 0 ? `${EE.kind} ${mE}` : `${EE.kind} ${mE}, ${XE.glCalls} GL calls, ${XE.glBufferWrites} buffer writes ${sE(XE.glBufferBytes)}, ${XE.glTextureUploads} texture uploads ${sE(XE.glTextureBytes)}, ${XE.glPrograms} program switches`
    }
    class BE {
      constructor() {
        this.gap = new bE, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(EE, mE) {
        const XE = this.work(EE),
          uE = this.gap.frame(EE);
        this.framesSeen = !0;
        let OE = null;
        return ("number" === typeof uE && uE >= 1e3 || EE.coreEndMs - EE.enteredMs >= 1e3) && !mE.hidden && this.lines < 10 && (this.lines++, OE = function(EE, mE, XE, uE) {
          const OE = HE(mE, EE.skippedAnimationFrames),
            pE = 0 === XE.length ? "no frames before it seen" : XE.map(RE).join(" | ");
          return `stalled frame +${Math.round(EE.enteredMs)} (${EE.kind}): ${OE}, call ${(0,yE.b)(EE.coreEndMs-EE.enteredMs)} ms; the ${XE.length} frames before, oldest first: ${pE}; itself: ${RE(uE)}; ${function(EE){let mE=0,XE=0;for(const uE of EE)mE+=uE.gpuTimed,XE+=uE.gpuUs;return 0===mE?"gpu timer read none back":`gpu timer read ${mE} back, mean ${(0,yE.b)(XE/mE/1e3)} ms`}([...XE,uE])}`
        }(EE, uE, this.before, XE), 10 === this.lines && (OE += "; later stalled frames unlogged")), this.before.push(XE), this.before.length > 4 && this.before.shift(), OE
      }
      work(EE) {
        const mE = null === EE.census ? null : iE(EE.census),
          XE = null !== EE.census && null !== this.lastGl ? iE(EE.census, this.lastGl) : null,
          uE = null === this.lastGpuTimed ? 0 : EE.gpuTimed - this.lastGpuTimed >>> 0,
          OE = null === this.lastGpuTimed ? 0 : EE.gpuUs - this.lastGpuUs >>> 0,
          pE = uE >= SE || OE >= SE ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: uE,
            gpuUs: OE
          };
        return this.lastGl = mE, this.lastGpuTimed = EE.gpuTimed, this.lastGpuUs = EE.gpuUs, {
          kind: EE.kind,
          draws: null === EE.census ? null : "drawn" === EE.kind ? (0, DE.e)(EE.census) : 0,
          gl: XE,
          ...pE
        }
      }
    }
    class fE {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(EE, mE, XE) {
        if ("none" !== mE && (this.frames++, "paced" === mE && this.paced++, "drawn" === mE)) {
          if (this.drawn++, this.renderUs += XE, this.renderUsMax = Math.max(this.renderUsMax, XE), null !== this.lastDrawnMs) {
            const mE = EE - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, mE), mE >= 50 && this.longGaps++
          }
          this.lastDrawnMs = EE
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const EE = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, EE
      }
    }

    function KE(EE) {
      return (EE / 1048576).toFixed(1)
    }

    function gE(EE, mE) {
      const XE = EE / mE;
      return XE >= 10 ? `${Math.round(XE)}` : XE.toFixed(1).replace(/\.0$/, "")
    }

    function WE(EE, mE) {
      return `${(EE/mE/1024).toFixed(1)} KiB`
    }
    const xE = [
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
      NE = 2 ** 31;

    function FE(EE, mE) {
      const XE = mE.windowMs / 1e3,
        uE = [`${Math.round(XE)}s: ${EE.drawn} drawn (${(EE.drawn/XE).toFixed(1)}/s), ${EE.paced} paced, ${EE.frames-EE.drawn-EE.paced} skipped`, `gap max ${Math.round(EE.gapMaxMs)} ms, ${EE.longGaps} over 50 ms`, `render cpu ${EE.drawn?(EE.renderUs/EE.drawn/1e3).toFixed(2):"-"} ms mean, ${(EE.renderUsMax/1e3).toFixed(1)} max`];
      null !== mE.gpu && uE.push(`gpu ${mE.gpu.timed?(mE.gpu.us/mE.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${mE.gpu.timed} timed`);
      const OE = mE.census;
      uE.push(null === OE ? "draws none yet" : `draws ${(0,DE.e)(OE)} (terrain ${OE.terrainOpaque}+${OE.terrainTransparent}, pack ${OE.terrainPack}, meshes ${OE.regular+OE.thin+OE.line+OE.text} (${OE.text} text, ${OE.thin} thin, ${OE.line} line), sky ${OE.earthSky+OE.skyMeshes}, particles ${OE.particles})`), null !== OE && OE.ringCopiesMax > 0 && uE.push(`frame rings ${OE.ringCopiesMax} copies max, ${OE.ringBusyWrites} busy writes so far`);
      const pE = null !== OE && null !== mE.censusBefore ? function(EE, mE, XE) {
        const uE = XE => mE[XE] - EE[XE] >>> 0,
          OE = uE("glCalls");
        if (XE <= 0 || 0 === OE || OE >= NE) return null;
        let pE = OE;
        const lE = [];
        for (const [UE, DE, qE] of xE) {
          const EE = uE(UE),
            mE = void 0 === qE ? 0 : uE(qE);
          if (pE -= EE, pE < 0 || mE >= NE) return null;
          lE.push(`${DE} ${gE(EE,XE)}${void 0===qE?"":` of ${WE(mE,XE)}`}`)
        }
        return `gl calls ${gE(OE,XE)} a drawn frame (${lE.join(", ")}, other ${gE(pE,XE)})`
      }(mE.censusBefore, OE, EE.drawn) : null;
      null !== pE && uE.push(pE);
      const lE = null === mE.gpuBytesBefore ? "" : ` (${mE.gpuBytes>=mE.gpuBytesBefore?"+":"-"}${KE(Math.abs(mE.gpuBytes-mE.gpuBytesBefore))})`;
      return uE.push(`gpu mem ${KE(mE.gpuBytes)} MiB${lE}`), uE.push(`pending ${mE.pending}`, "terrain " + (mE.terrainDrawn ? "drawn" : "not drawn yet")), mE.eventsUnlogged > 0 && uE.push(`${mE.eventsUnlogged} events unlogged`), uE.join("; ")
    }
    class wE {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(EE) {
        return this.logged >= 20 || this.seen.has(EE) ? (this.unlogged++, null) : (this.seen.add(EE), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${EE}` : EE)
      }
      takeUnlogged() {
        const EE = this.unlogged;
        return this.unlogged = 0, EE
      }
    }

    function GE(EE) {
      (0, ME.f)("renderlite", EE)
    }
    class vE {
      constructor(EE) {
        this.frames = new fE, this.slowFrames = new jE, this.stalls = new BE, this.decodeLines = 0, this.events = new wE, this.programLines = new JE, this.compileSummary = new oE("webgpu compiles"), this.hidden = new AE.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = EE => {
          const mE = this.decodeLines < 20 ? function(EE) {
            var mE;
            const XE = EE.returnedMs - EE.startMs;
            return XE < 20 && EE.width * EE.height * 4 < 1048576 ? null : `image decode ${null===EE.url?"bytes":null!==(mE=EE.url.split("?")[0].split("/").pop())&&void 0!==mE?mE:EE.url} ${EE.width}x${EE.height} (${Math.round(EE.bytes/1024)} KB PNG) +${Math.round(EE.startMs)}: call ${(0,yE.b)(XE)} ms, bitmap ${(0,yE.b)(EE.resolvedMs-EE.returnedMs)} ms after`
          }(EE) : null;
          null !== mE && (this.decodeLines++, GE(mE))
        }, this.visibilityChanged = () => {
          const EE = performance.now();
          this.hidden.changed(EE), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(EE)
        }, this.KI = () => {
          var EE, mE;
          const XE = this.session,
            OE = (0, IE.f)(),
            pE = performance.now();
          var lE;
          if (this.logLinks(pE), this.logGrid(), null === XE || XE.isStopped || !0 !== (null === OE || void 0 === OE ? void 0 : OE.isCoreRunning)) return null === (lE = window.bloxdRenderDebug) || void 0 === lE || delete lE.meshMaterials, void this.restartWindow(pE);
          if (document.hidden) return;
          if (pE - this.windowStart < 2500) return;
          if (! function(EE) {
              return EE < 12 || (EE - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const qE = XE.headerWord(UE.W.GpuTimed),
            cE = XE.headerWord(UE.W.GpuFrameUs),
            LE = this.sampled === XE ? {
              timed: qE - this.gpuTimed >>> 0,
              us: cE - this.gpuUs >>> 0
            } : null,
            ME = (0, DE.h)(OE.api),
            eE = this.sampled === XE ? this.censusAtStart : null;
          this.censusAtStart = ME, this.sampled = XE, this.gpuTimed = qE, this.gpuUs = cE;
          const AE = null !== (EE = null === (mE = (0, CE.lb)((0, uE.C)())) || void 0 === mE ? void 0 : mE.wZ()) && void 0 !== EE ? EE : 0;
          GE(FE(this.frames.take(), {
            windowMs: pE - this.windowStart,
            gpu: LE,
            census: ME,
            censusBefore: eE,
            gpuBytes: AE,
            gpuBytesBefore: this.gpuBytes,
            pending: XE.headerWord(UE.W.RenderPending),
            terrainDrawn: 0 !== (XE.headerWord(UE.W.LoadSteps) & UE.fb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const PE = window.bloxdRenderDebug;
          void 0 !== (null === PE || void 0 === PE ? void 0 : PE.meshMaterials) && (GE(`mesh materials ${PE.meshMaterials}`), delete PE.meshMaterials), this.gpuBytes = AE, this.windowStart = pE
        }, this.webGpu = "webgpu" === (null === EE || void 0 === EE ? void 0 : EE.backend), GE(`${(0,TE.c)(EE)}; client ${OE.m.client} (${OE.m.reason})`), setInterval(this.KI, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, LE.l)(this.decoded)
      }
      frame(EE, mE, XE) {
        const uE = performance.now();
        var OE;
        this.session !== EE && (null === (OE = window.bloxdRenderDebug) || void 0 === OE || delete OE.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), EE.timesEvents = !0);
        this.session = EE;
        const pE = EE.headerWord(UE.W.RenderUs);
        this.frames.frame(XE.coreStartMs, mE, "drawn" === mE ? pE : 0);
        const lE = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(uE).hiddenMs
          },
          qE = this.slowFrames.frame({
            ...XE,
            coreReturnedMs: EE.coreReturnedMs,
            coreEndMs: uE,
            tickUs: EE.headerWord(UE.W.TickUs),
            renderUs: pE,
            ticks: EE.headerWord(UE.W.TicksRun),
            kind: mE,
            netUs: EE.headerWord(UE.W.NetDrainUs),
            netKept: EE.headerWord(UE.W.NetInKept),
            netStreak: EE.headerWord(UE.W.NetKeptStreak),
            sendsUs: EE.headerWord(UE.W.RenderSendsUs),
            prepUs: EE.headerWord(UE.W.RenderPrepUs),
            drawUs: EE.headerWord(UE.W.RenderDrawUs),
            emitUs: EE.headerWord(UE.W.RenderEmitUs),
            eventsReadMs: EE.eventsReadMs,
            afterWalkMs: EE.afterWalkMs
          }, lE);
        null !== qE && GE(qE);
        const CE = (0, IE.f)(),
          cE = this.stalls.frame({
            ...XE,
            coreEndMs: uE,
            kind: mE,
            census: !0 === (null === CE || void 0 === CE ? void 0 : CE.isCoreRunning) ? (0, DE.h)(CE.api) : null,
            gpuTimed: EE.headerWord(UE.W.GpuTimed),
            gpuUs: EE.headerWord(UE.W.GpuFrameUs)
          }, lE);
        null !== cE && GE(cE)
      }
      coreErrors(EE) {
        for (const {
            code: uE,
            detail: OE
          }
          of EE) {
          var mE, XE;
          if (uE >= UE.E.RenderDeviceLost && uE <= UE.E.RenderSerialLinks) this.event(`render error ${(0,qE.oe)(uE)}${null!==(mE=null===(XE=(0,cE.k)(uE,OE))||void 0===XE?void 0:XE.words)&&void 0!==mE?mE:""} (detail ${OE})`)
        }
      }
      reload(EE, mE, XE, uE) {
        this.censusAtStart = null, this.event(`render reload: ${EE?"webgpu":"gl"} ${XE}, losses ${mE}${void 0===uE?"":`: ${uE}`}`)
      }
      glContextLost(EE, mE, XE) {
        const uE = null === mE || void 0 === mE ? void 0 : mE.split(" "),
          OE = 3 === (null === uE || void 0 === uE ? void 0 : uE.length) ? `vertex arrays ${uE[0]}, keyed draws peak ${uE[1]} (sweep floor ${uE[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${EE?"in game":"at home"}: ${OE}, render distance ${null!==XE&&void 0!==XE?XE:"none"}`)
      }
      playable(EE) {
        GE(function(EE) {
          let {
            at: mE,
            sinceBoundMs: XE,
            rendererBound: uE,
            shownBy: OE
          } = EE;
          return `first view playable at ${mE} ms, ${null===XE?"player never bound":`${Math.round(XE)} ms since the player was bound`}, ${null!==OE?`by the ${OE.backstop} backstop, ${OE.cause}`:uE?"drawn whole":"no renderer"}`
        }(EE)), this.slowFrames.viewed(EE.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(EE) {
        let {
          site: mE,
          error: XE,
          header: uE
        } = EE;
        const OE = null !== uE && 0 !== uE.lastError ? `, last error ${(0,qE.oe)(uE.lastError)} (detail ${uE.lastErrorDetail})` : "",
          pE = XE instanceof Error ? `${XE.name}: ${XE.message}` : null === XE || void 0 === XE ? "" : String(XE);
        this.event(`core stopped at ${mE}${OE}${pE&&`: ${pE}`}`)
      }
      event(EE) {
        const mE = this.events.admit(EE);
        null !== mE && GE(mE)
      }
      restartWindow(EE) {
        this.frames.restart(), this.windowStart = EE;
        const mE = this.session,
          XE = (0, IE.f)();
        this.censusAtStart = null === mE || mE.isStopped || !0 !== (null === XE || void 0 === XE ? void 0 : XE.isCoreRunning) ? null : (0, DE.h)(XE.api), null === mE || mE.isStopped ? this.sampled = null : (this.sampled = mE, this.gpuTimed = mE.headerWord(UE.W.GpuTimed), this.gpuUs = mE.headerWord(UE.W.GpuFrameUs))
      }
      logLinks(EE) {
        const mE = window.bloxdRenderDebug;
        for (const OE of this.programLines.failures(null === mE || void 0 === mE ? void 0 : mE.linkFailures)) this.event(OE);
        for (const OE of this.programLines.linkLines(null === mE || void 0 === mE ? void 0 : mE.linkLines)) GE(OE);
        const XE = this.programLines.heldAtBackstop(null === mE || void 0 === mE ? void 0 : mE.heldAtBackstop);
        null !== XE && GE(XE);
        for (const OE of this.programLines.summaryLines(null === mE || void 0 === mE ? void 0 : mE.links, null === mE || void 0 === mE ? void 0 : mE.programUse, EE, this.hidden.totals(EE))) GE(OE);
        const uE = this.compileSummary.line(null === mE || void 0 === mE ? void 0 : mE.compiles, EE);
        if (null !== uE && GE(uE), void 0 !== (null === mE || void 0 === mE ? void 0 : mE.prejoin) && mE.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = mE.prejoin;
          const EE = (0, pE.l)();
          GE(`prejoin ${mE.prejoin}${null===EE?"":`; ${EE}`}`)
        }
        void 0 !== (null === mE || void 0 === mE ? void 0 : mE.underwaterPrewarm) && mE.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = mE.underwaterPrewarm, GE(`underwater ${mE.underwaterPrewarm}`))
      }
      logGrid() {
        var EE;
        const mE = null === (EE = window.bloxdRenderDebug) || void 0 === EE ? void 0 : EE.gridFaces;
        this.gridLogged || void 0 === mE || (this.gridLogged = !0, GE(`gl1 grid ${mE}`))
      }
      logRenderer() {
        var EE, mE;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const XE = window.bloxdRenderDebug,
          uE = (0, lE.q)(),
          OE = void 0 === (null === XE || void 0 === XE ? void 0 : XE.parallelCompile) ? "" : `; parallel compile ${XE.parallelCompile}`;
        GE(`renderer gl ${uE?`${uE.vendor} / ${uE.renderer}`:"(not read)"}; terrain fetch ${null!==(EE=null===XE||void 0===XE?void 0:XE.fetch)&&void 0!==EE?EE:"(not noted)"}${OE}`), GE(`renderer caps ${null!==(mE=null===XE||void 0===XE?void 0:XE.caps)&&void 0!==mE?mE:"(not noted)"}`), (0, pE.i)(this.webGpu) && GE(`prejoin held back: ${(0,pE.j)()?"the Android app's hold":"android_prejoin_warm_v1 off"} asked no stage before the join`)
      }
    }
    let nE = null;

    function VE(EE) {
      return (0, eE.d)(), nE ??= new vE(EE), nE
    }
  },
  7634: (EE, mE, XE) => {
    function uE(EE) {
      if (null === EE) return "backend: none picked (no renderer build)";
      const mE = EE.adapter ? `${EE.adapter.vendor}/${EE.adapter.architecture}` : "none";
      return `backend ${EE.backend}: reason ${EE.reason}, source ${EE.source}, adapter ${mE}`
    }
    XE.d(mE, {
      c: () => uE
    })
  },
  38550: (EE, mE, XE) => {
    function uE(EE) {
      return `hidden ${EE.changes} changes, ${Math.round(EE.hiddenMs)} ms`
    }
    XE.d(mE, {
      c: () => OE,
      f: () => uE
    });
    class OE {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(EE) {
        this.changes++, document.hidden ? this.hiddenSinceMs = EE : this.hiddenSinceMs >= 0 && (this.hiddenMs += EE - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(EE) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? EE - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  43906: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE,
      k: () => UE
    });
    var uE = XE(43524),
      OE = XE(41428);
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

    function pE(EE) {
      if (EE.queries.drawCensus() < uE.yb.BYTES) return null;
      const mE = EE.memoryData(EE.scratch(), uE.yb.BYTES, 4, "the draw census");
      return null === mE ? null : {
        terrainOpaque: uE.yb.terrainOpaque(mE, 0),
        terrainTransparent: uE.yb.terrainTransparent(mE, 0),
        terrainPack: uE.yb.terrainPack(mE, 0),
        earthSky: uE.yb.earthSky(mE, 0),
        skyMeshes: uE.yb.skyMeshes(mE, 0),
        regular: uE.yb.regular(mE, 0),
        thin: uE.yb.thin(mE, 0),
        line: uE.yb.line(mE, 0),
        text: uE.yb.text(mE, 0),
        particles: uE.yb.particles(mE, 0),
        terrainParts: uE.yb.terrainParts(mE, 0),
        terrainCompiling: uE.yb.terrainCompiling(mE, 0),
        ringCopiesMax: uE.yb.ringCopiesMax(mE, 0),
        ringBusyWrites: uE.yb.ringBusyWrites(mE, 0),
        glCalls: uE.yb.glCalls(mE, 0),
        glDraws: uE.yb.glDraws(mE, 0),
        glBufferBinds: uE.yb.glBufferBinds(mE, 0),
        glRangeBinds: uE.yb.glRangeBinds(mE, 0),
        glAttributes: uE.yb.glAttributes(mE, 0),
        glUniforms: uE.yb.glUniforms(mE, 0),
        glBufferWrites: uE.yb.glBufferWrites(mE, 0),
        glBufferBytes: uE.yb.glBufferBytes(mE, 0),
        glTextureUploads: uE.yb.glTextureUploads(mE, 0),
        glTextureBytes: uE.yb.glTextureBytes(mE, 0),
        glPrograms: uE.yb.glPrograms(mE, 0),
        glTextureBinds: uE.yb.glTextureBinds(mE, 0)
      }
    }

    function lE(EE) {
      const {
        terrainOpaque: mE,
        terrainTransparent: XE,
        earthSky: uE,
        skyMeshes: OE,
        regular: pE,
        thin: lE,
        line: UE,
        text: DE,
        particles: qE
      } = EE;
      return mE + XE + uE + OE + pE + lE + UE + DE + qE
    }

    function UE() {
      const EE = (0, OE.f)();
      return !0 === (null === EE || void 0 === EE ? void 0 : EE.isCoreRunning) ? function(EE) {
        const mE = pE(EE);
        if (null === mE) return [];
        const {
          terrainOpaque: XE,
          terrainTransparent: uE,
          terrainPack: OE,
          earthSky: UE,
          skyMeshes: DE,
          regular: qE,
          thin: CE,
          line: IE,
          text: cE,
          particles: LE
        } = mE;
        return [{
          label: "Drawn",
          value: `${lE(mE)}`
        }, {
          label: "Terrain",
          value: `${XE} opaque / ${uE} transparent (${OE} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${qE} / ${CE}`
        }, {
          label: "Text / Lines",
          value: `${cE} / ${IE}`
        }, {
          label: "Sky / Particles",
          value: `${UE+DE} / ${LE}`
        }]
      }(EE.api) : []
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);