export const id = 68;
export const ids = [68];
export const modules = {
  56592: (UU, pU, aU) => {
    aU.d(pU, {
      startRenderLite: () => ap
    });
    var EU = aU(4231),
      cU = aU(2597),
      XU = aU(6653),
      dU = aU(840),
      HU = aU(8673),
      sU = aU(45358),
      hU = aU(8668),
      DU = aU(42720),
      vU = aU(42927),
      AU = aU(42833),
      nU = aU(45206),
      MU = aU(2387);

    function KU(UU) {
      let {
        at: pU,
        sinceBoundMs: aU,
        rendererBound: EU,
        shownBy: cU
      } = UU;
      return `first view playable at ${pU} ms, ${null===aU?"player never bound":`${Math.round(aU)} ms since the player was bound`}, ${null!==cU?`by the ${cU.backstop} backstop, ${cU.cause}`:EU?"drawn whole":"no renderer"}`
    }
    var VU = aU(7771),
      bU = aU(45232);
    const CU = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class rU {
      constructor(UU) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = UU
      }
      line(UU, pU) {
        const aU = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === UU || UU === this.noted || pU - this.atMs < aU ? null : (this.noted = UU, this.lines++, this.atMs = pU, `${this.label}: ${UU}`)
      }
    }
    class TU {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(UU) {
        const pU = null === UU || void 0 === UU ? void 0 : UU.compilesRunning;
        if (void 0 === UU || void 0 === pU) return [];
        const aU = pU === this.running && pU !== this.runningLogged && !pU.startsWith("running 0;");
        this.running = pU;
        const EU = [];
        let cU = "";
        const XU = UU => {
          "" !== cU && this.text(`${cU} ${UU}`, pU).length > 350 && (EU.push(this.logged(cU, pU)), cU = ""), cU += "" === cU ? UU : ` ${UU}`
        };
        let dU = 0,
          HU = 0,
          sU = 0;
        for (let vU = UU[`compileTime${this.entriesLogged}`]; void 0 !== vU; vU = UU[`compileTime${this.entriesLogged}`]) {
          var hU, DU;
          this.entriesLogged++;
          const UU = /:(\d+)(-\S+)?$/.exec(vU),
            pU = Number(null !== (hU = null === UU || void 0 === UU ? void 0 : UU[1]) && void 0 !== hU ? hU : 1 / 0),
            aU = null !== (DU = null === UU || void 0 === UU ? void 0 : UU[2]) && void 0 !== DU ? DU : "";
          pU >= 250 || aU.endsWith("-failed") ? XU(vU) : (dU++, "-blocking" === aU && (HU++, sU += pU))
        }
        return dU > 0 && XU(`+${dU} under 250 ms${HU>0?`, ${HU} blocking ${sU} ms`:""}`), "" !== cU ? EU.push(this.logged(cU, pU)) : aU && this.stuckLines < 20 && (this.stuckLines++, EU.push(this.logged("none ended", pU))), EU
      }
      soFar(UU) {
        var pU, aU;
        const EU = null === UU || void 0 === UU ? void 0 : UU.compilesRunning;
        if (void 0 === EU) return null;
        return `compiles running ${null!==(pU=null===(aU=/^running (\d+)/.exec(EU))||void 0===aU?void 0:aU[1])&&void 0!==pU?pU:"?"}${EU.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(UU, pU) {
        return `webgpu compile times ${this.linesLogged+1}: ${UU}; ${pU}`
      }
      logged(UU, pU) {
        const aU = this.text(UU, pU);
        return this.linesLogged++, this.runningLogged = pU, aU
      }
    }
    class fU {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new rU("gl links"), this.programUse = new rU("gl programs")
      }
      linkLines(UU) {
        if (!UU) return [];
        const [pU, ...aU] = UU.split("\n"), EU = Number(pU), cU = EU - this.linkLinesLogged, XU = aU.slice(Math.max(0, -cU));
        return this.linkLinesLogged = EU + aU.length, cU > 0 ? [`gl link lines: ${cU} not logged`, ...XU] : XU
      }
      failures(UU) {
        const pU = UU ? UU.split(" ") : [],
          aU = pU.slice(this.failuresLogged).map((UU => {
            var pU;
            const [aU, EU] = UU.split(":"), cU = null !== (pU = CU.get(aU.slice(-1))) && void 0 !== pU ? pU : "";
            return `gl link failed: program row ${parseInt(aU)}${cU}, read ${EU} ms after issue`
          }));
        return this.failuresLogged = pU.length, aU
      }
      heldAtBackstop(UU) {
        return this.heldLogged || void 0 === UU ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${UU}`)
      }
      summaryLines(UU, pU, aU, EU) {
        const cU = this.links.line(UU, aU);
        return [cU && `${cU}; tab ${(0,bU.f)(EU)}`, this.programUse.line(pU, aU)].filter((UU => null !== UU))
      }
    }
    var WU = aU(8433),
      qU = aU(13939);
    class lU {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(UU) {
        this.lastEndMs = -1, this.afterVisibility = UU
      }
      frame(UU) {
        if (UU.nested) return "nested";
        const pU = this.lastEndMs >= 0 ? UU.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = UU.coreEndMs, this.afterVisibility = !1, pU
      }
    }

    function RU(UU, pU) {
      return "first" === UU ? "the first frame" : "visibility" === UU ? "the first frame since the tab was hidden or shown" : "nested" === UU ? "inside another frame's call" : `${(0,qU.b)(UU)} ms since the last frame's call${pU>0?` (${pU} animation frames skipped)`:""}`
    }
    class FU {
      constructor(UU, pU) {
        this.max = UU, this.unlogged = pU, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(UU) {
        return this.used++, this.used === this.max ? `${UU}; ${this.unlogged}` : UU
      }
    }
    class PU {
      constructor() {
        this.firstMs = -1, this.gap = new lU, this.lines = new FU(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new FU(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(UU, pU) {
        this.viewMs < 0 && (this.viewMs = UU, this.hiddenAtViewMs = pU)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(UU, pU) {
        this.firstMs < 0 && (this.firstMs = UU.enteredMs, this.hiddenAtFirstMs = pU.hiddenMs);
        const aU = this.gap.frame(UU);
        if (pU.hidden || UU.coreEndMs - UU.enteredMs < 100 && ("number" !== typeof aU || aU < 150)) return null;
        const EU = this.viewMs >= 0 && UU.enteredMs >= this.viewMs ? UU.enteredMs - this.viewMs : null;
        if (null !== EU && EU - (pU.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(xU(UU, aU, EU)) : null;
        return UU.enteredMs - this.firstMs - (pU.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(xU(UU, aU, EU))
      }
    }

    function IU(UU) {
      var pU;
      const aU = UU.returnedMs - UU.startMs;
      if (aU < 20 && UU.width * UU.height * 4 < 1048576) return null;
      return `image decode ${null===UU.url?"bytes":null!==(pU=UU.url.split("?")[0].split("/").pop())&&void 0!==pU?pU:UU.url} ${UU.width}x${UU.height} (${Math.round(UU.bytes/1024)} KB PNG) +${Math.round(UU.startMs)}: call ${(0,qU.b)(aU)} ms, bitmap ${(0,qU.b)(UU.resolvedMs-UU.returnedMs)} ms after`
    }

    function ZU(UU) {
      switch (UU.caller) {
        case "animationFrame":
          return UU.nested ? "event's frame" : "animation frame";
        case "socket":
          return "socket's frame";
        case "starved":
          return "starved page's frame";
        case "other":
          return "event's frame"
      }
    }

    function xU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const EU = UU.coreReturnedMs - UU.coreStartMs,
        cU = UU.tickUs / 1e3,
        XU = UU.renderUs / 1e3,
        dU = null === aU ? "" : `, view +${Math.round(aU)}`;
      return `slow frame +${Math.round(UU.enteredMs)} (${ZU(UU)}, ${UU.kind}${dU}): ${RU(pU,UU.skippedAnimationFrames)}; feeds ${(0,qU.b)(UU.coreStartMs-UU.enteredMs)} ms, core ${(0,qU.b)(EU)} ms (before ticks ${(0,qU.b)(Math.max(0,EU-cU-XU))}, ${UU.ticks} ticks ${(0,qU.b)(cU)}, render ${(0,qU.b)(XU)}), events ${(0,qU.b)(UU.coreEndMs-UU.coreReturnedMs)} ms; net ${(0,qU.b)(UU.netUs/1e3)} ms, kept ${UU.netKept} B, streak ${UU.netStreak}${UU.netAll?", read all":""}` + zU(UU) + BU(UU)
    }

    function zU(UU) {
      if (0 === UU.renderUs) return "";
      const pU = Math.max(0, UU.renderUs - UU.sendsUs - UU.prepUs - UU.drawUs - UU.emitUs);
      return `; render split: sends ${(0,qU.b)(UU.sendsUs/1e3)}, prep ${(0,qU.b)(UU.prepUs/1e3)}, gl ${(0,qU.b)(UU.drawUs/1e3)}, emit ${(0,qU.b)(UU.emitUs/1e3)}, other ${(0,qU.b)(pU/1e3)}`
    }

    function BU(UU) {
      if (0 === UU.eventsReadMs) return "";
      const pU = 0 === UU.afterWalkMs ? UU.coreEndMs : UU.afterWalkMs,
        aU = UU.eventsReadMs - UU.coreReturnedMs;
      return `; events split: read ${(0,qU.b)(aU)}, walk ${(0,qU.b)(pU-UU.eventsReadMs)}, after ${(0,qU.b)(UU.coreEndMs-pU)}`
    }
    const uU = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      YU = 2 ** 31;

    function NU(UU, pU) {
      const aU = {};
      for (const EU of uU) {
        if (void 0 === pU) {
          aU[EU] = UU[EU];
          continue
        }
        const cU = UU[EU] - pU[EU] >>> 0;
        if (cU >= YU) return null;
        aU[EU] = cU
      }
      return aU
    }

    function LU(UU) {
      return `${Math.round(UU/1024)} KB`
    }

    function GU(UU) {
      const pU = null === UU.draws ? "draws unread" : `${UU.draws} draws`;
      if (null === UU.gl) return `${UU.kind} ${pU}, GL counts unread`;
      const aU = UU.gl;
      return 0 === aU.glCalls && null !== UU.draws && UU.draws > 0 ? `${UU.kind} ${pU}` : `${UU.kind} ${pU}, ${aU.glCalls} GL calls, ${aU.glBufferWrites} buffer writes ${LU(aU.glBufferBytes)}, ${aU.glTextureUploads} texture uploads ${LU(aU.glTextureBytes)}, ${aU.glPrograms} program switches`
    }

    function SU(UU) {
      let pU = 0,
        aU = 0;
      for (const EU of UU) pU += EU.gpuTimed, aU += EU.gpuUs;
      return 0 === pU ? "gpu timer read none back" : `gpu timer read ${pU} back, mean ${(0,qU.b)(aU/pU/1e3)} ms`
    }
    class iU {
      constructor() {
        this.gap = new lU, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(UU, pU) {
        const aU = this.work(UU),
          EU = this.gap.frame(UU);
        this.framesSeen = !0;
        let cU = null;
        return ("number" === typeof EU && EU >= 1e3 || UU.coreEndMs - UU.enteredMs >= 1e3) && !pU.hidden && this.lines < 10 && (this.lines++, cU = jU(UU, EU, this.before, aU), 10 === this.lines && (cU += "; later stalled frames unlogged")), this.before.push(aU), this.before.length > 4 && this.before.shift(), cU
      }
      work(UU) {
        const pU = null === UU.census ? null : NU(UU.census),
          aU = null !== UU.census && null !== this.lastGl ? NU(UU.census, this.lastGl) : null,
          EU = null === this.lastGpuTimed ? 0 : UU.gpuTimed - this.lastGpuTimed >>> 0,
          cU = null === this.lastGpuTimed ? 0 : UU.gpuUs - this.lastGpuUs >>> 0,
          XU = EU >= YU || cU >= YU ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: EU,
            gpuUs: cU
          };
        return this.lastGl = pU, this.lastGpuTimed = UU.gpuTimed, this.lastGpuUs = UU.gpuUs, {
          kind: UU.kind,
          draws: null === UU.census ? null : "drawn" === UU.kind ? (0, sU.c)(UU.census) : 0,
          gl: aU,
          ...XU
        }
      }
    }

    function jU(UU, pU, aU, EU) {
      const cU = RU(pU, UU.skippedAnimationFrames),
        XU = 0 === aU.length ? "no frames before it seen" : aU.map(GU).join(" | ");
      return `stalled frame +${Math.round(UU.enteredMs)} (${UU.kind}): ${cU}, call ${(0,qU.b)(UU.coreEndMs-UU.enteredMs)} ms; the ${aU.length} frames before, oldest first: ${XU}; itself: ${GU(EU)}; ${SU([...aU,EU])}`
    }

    function eU(UU) {
      return UU < 12 || (UU - 12) % 3 === 2
    }
    class QU {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(UU, pU, aU) {
        if ("none" !== pU && (this.frames++, "paced" === pU && this.paced++, "drawn" === pU)) {
          if (this.drawn++, this.renderUs += aU, this.renderUsMax = Math.max(this.renderUsMax, aU), null !== this.lastDrawnMs) {
            const pU = UU - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, pU), pU >= 50 && this.longGaps++
          }
          this.lastDrawnMs = UU
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const UU = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, UU
      }
    }

    function tU(UU) {
      return (UU / 1048576).toFixed(1)
    }

    function JU(UU, pU) {
      const aU = UU / pU;
      return aU >= 10 ? `${Math.round(aU)}` : aU.toFixed(1).replace(/\.0$/, "")
    }

    function yU(UU, pU) {
      return `${(UU/pU/1024).toFixed(1)} KiB`
    }
    const kU = [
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
      oU = 2 ** 31;

    function gU(UU, pU, aU) {
      const EU = aU => pU[aU] - UU[aU] >>> 0,
        cU = EU("glCalls");
      if (aU <= 0 || 0 === cU || cU >= oU) return null;
      let XU = cU;
      const dU = [];
      for (const [HU, sU, hU] of kU) {
        const UU = EU(HU),
          pU = void 0 === hU ? 0 : EU(hU);
        if (XU -= UU, XU < 0 || pU >= oU) return null;
        dU.push(`${sU} ${JU(UU,aU)}${void 0===hU?"":` of ${yU(pU,aU)}`}`)
      }
      return `gl calls ${JU(cU,aU)} a drawn frame (${dU.join(", ")}, other ${JU(XU,aU)})`
    }

    function mU(UU, pU) {
      const aU = pU.windowMs / 1e3,
        EU = [`${Math.round(aU)}s: ${UU.drawn} drawn (${(UU.drawn/aU).toFixed(1)}/s), ${UU.paced} paced, ${UU.frames-UU.drawn-UU.paced} skipped`, `gap max ${Math.round(UU.gapMaxMs)} ms, ${UU.longGaps} over 50 ms`, ...null === pU.compiles ? [] : [pU.compiles], `render cpu ${UU.drawn?(UU.renderUs/UU.drawn/1e3).toFixed(2):"-"} ms mean, ${(UU.renderUsMax/1e3).toFixed(1)} max`];
      null !== pU.gpu && EU.push(`gpu ${pU.gpu.timed?(pU.gpu.us/pU.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${pU.gpu.timed} timed`);
      const cU = pU.census;
      EU.push(null === cU ? "draws none yet" : `draws ${(0,sU.c)(cU)} (terrain ${cU.terrainOpaque}+${cU.terrainTransparent}, pack ${cU.terrainPack}, meshes ${cU.regular+cU.thin+cU.line+cU.text} (${cU.text} text, ${cU.thin} thin, ${cU.line} line), sky ${cU.earthSky+cU.skyMeshes}, particles ${cU.particles})`), null !== cU && cU.ringCopiesMax > 0 && EU.push(`frame rings ${cU.ringCopiesMax} copies max, ${cU.ringBusyWrites} busy writes so far`);
      const XU = null !== cU && null !== pU.censusBefore ? gU(pU.censusBefore, cU, UU.drawn) : null;
      null !== XU && EU.push(XU);
      const dU = null === pU.gpuBytesBefore ? "" : ` (${pU.gpuBytes>=pU.gpuBytesBefore?"+":"-"}${tU(Math.abs(pU.gpuBytes-pU.gpuBytesBefore))})`;
      return EU.push(`gpu mem ${tU(pU.gpuBytes)} MiB${dU}`), EU.push(`pending ${pU.pending}`, "terrain " + (pU.terrainDrawn ? "drawn" : "not drawn yet")), pU.eventsUnlogged > 0 && EU.push(`${pU.eventsUnlogged} events unlogged`), EU.join("; ")
    }
    class wU {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(UU) {
        return this.logged >= 20 || this.seen.has(UU) ? (this.unlogged++, null) : (this.seen.add(UU), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${UU}` : UU)
      }
      takeUnlogged() {
        const UU = this.unlogged;
        return this.unlogged = 0, UU
      }
    }

    function OU(UU) {
      (0, MU.h)("renderlite", UU)
    }
    class Up {
      constructor(UU) {
        this.frames = new QU, this.slowFrames = new PU, this.stalls = new iU, this.decodeLines = 0, this.events = new wU, this.programLines = new fU, this.compileSummary = new rU("webgpu compiles"), this.compileTimes = new TU, this.hidden = new bU.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = UU => {
          const pU = this.decodeLines < 20 ? IU(UU) : null;
          null !== pU && (this.decodeLines++, OU(pU))
        }, this.visibilityChanged = () => {
          const UU = performance.now();
          this.hidden.changed(UU), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(UU)
        }, this.rA = () => {
          var UU, pU;
          const aU = this.session,
            cU = (0, vU.j)(),
            XU = performance.now();
          var dU;
          if (this.logLinks(XU), this.logGrid(), null === aU || aU.isStopped || !0 !== (null === cU || void 0 === cU ? void 0 : cU.isCoreRunning)) return null === (dU = window.bloxdRenderDebug) || void 0 === dU || delete dU.meshMaterials, void this.restartWindow(XU);
          if (document.hidden) return;
          if (XU - this.windowStart < 2500) return;
          if (!eU(this.windows++)) return;
          this.logRenderer();
          const hU = aU.headerWord(HU.mb.GpuTimed),
            AU = aU.headerWord(HU.mb.GpuFrameUs),
            nU = this.sampled === aU ? {
              timed: hU - this.gpuTimed >>> 0,
              us: AU - this.gpuUs >>> 0
            } : null,
            MU = (0, sU.g)(cU.api),
            KU = this.sampled === aU ? this.censusAtStart : null;
          this.censusAtStart = MU, this.sampled = aU, this.gpuTimed = hU, this.gpuUs = AU;
          const VU = null !== (UU = null === (pU = (0, DU.hb)((0, EU.t)())) || void 0 === pU ? void 0 : pU.qL()) && void 0 !== UU ? UU : 0;
          OU(mU(this.frames.take(), {
            windowMs: XU - this.windowStart,
            gpu: nU,
            census: MU,
            censusBefore: KU,
            gpuBytes: VU,
            gpuBytesBefore: this.gpuBytes,
            pending: aU.headerWord(HU.mb.RenderPending),
            terrainDrawn: 0 !== (aU.headerWord(HU.mb.LoadSteps) & HU.Gb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const bU = window.bloxdRenderDebug;
          void 0 !== (null === bU || void 0 === bU ? void 0 : bU.meshMaterials) && (OU(`mesh materials ${bU.meshMaterials}`), delete bU.meshMaterials), this.gpuBytes = VU, this.windowStart = XU
        }, this.webGpu = "webgpu" === (null === UU || void 0 === UU ? void 0 : UU.backend), OU(`${(0,WU.c)(UU)}; client ${cU.n.client} (${cU.n.reason})`), setInterval(this.rA, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, nU.r)(this.decoded)
      }
      frame(UU, pU, aU) {
        const EU = performance.now();
        var cU;
        this.session !== UU && (null === (cU = window.bloxdRenderDebug) || void 0 === cU || delete cU.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), UU.timesEvents = !0);
        this.session = UU;
        const XU = UU.headerWord(HU.mb.RenderUs);
        this.frames.frame(aU.coreStartMs, pU, "drawn" === pU ? XU : 0);
        const dU = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(EU).hiddenMs
          },
          hU = this.slowFrames.frame({
            ...aU,
            coreReturnedMs: UU.coreReturnedMs,
            coreEndMs: EU,
            tickUs: UU.headerWord(HU.mb.TickUs),
            renderUs: XU,
            ticks: UU.headerWord(HU.mb.TicksRun),
            kind: pU,
            netUs: UU.headerWord(HU.mb.NetDrainUs),
            netKept: UU.headerWord(HU.mb.NetInKept),
            netStreak: UU.headerWord(HU.mb.NetKeptStreak),
            sendsUs: UU.headerWord(HU.mb.RenderSendsUs),
            prepUs: UU.headerWord(HU.mb.RenderPrepUs),
            drawUs: UU.headerWord(HU.mb.RenderDrawUs),
            emitUs: UU.headerWord(HU.mb.RenderEmitUs),
            eventsReadMs: UU.eventsReadMs,
            afterWalkMs: UU.afterWalkMs
          }, dU);
        null !== hU && OU(hU);
        const DU = (0, vU.j)(),
          AU = this.stalls.frame({
            ...aU,
            coreEndMs: EU,
            kind: pU,
            census: !0 === (null === DU || void 0 === DU ? void 0 : DU.isCoreRunning) ? (0, sU.g)(DU.api) : null,
            gpuTimed: UU.headerWord(HU.mb.GpuTimed),
            gpuUs: UU.headerWord(HU.mb.GpuFrameUs)
          }, dU);
        null !== AU && OU(AU)
      }
      coreErrors(UU) {
        for (const {
            code: EU,
            detail: cU
          }
          of UU) {
          var pU, aU;
          if (EU >= HU.M.RenderDeviceLost && EU <= HU.M.RenderSerialLinks) this.event(`render error ${(0,hU.Le)(EU)}${null!==(pU=null===(aU=(0,AU.g)(EU,cU))||void 0===aU?void 0:aU.words)&&void 0!==pU?pU:""} (detail ${cU})`)
        }
      }
      reload(UU, pU, aU, EU) {
        this.censusAtStart = null, this.event(`render reload: ${UU?"webgpu":"gl"} ${aU}, losses ${pU}${void 0===EU?"":`: ${EU}`}`)
      }
      glContextLost(UU, pU, aU) {
        const EU = null === pU || void 0 === pU ? void 0 : pU.split(" "),
          cU = 3 === (null === EU || void 0 === EU ? void 0 : EU.length) ? `vertex arrays ${EU[0]}, keyed draws peak ${EU[1]} (sweep floor ${EU[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${UU?"in game":"at home"}: ${cU}, render distance ${null!==aU&&void 0!==aU?aU:"none"}`)
      }
      playable(UU) {
        OU(KU(UU)), this.slowFrames.viewed(UU.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(UU) {
        let {
          site: pU,
          error: aU,
          header: EU
        } = UU;
        const cU = null !== EU && 0 !== EU.lastError ? `, last error ${(0,hU.Le)(EU.lastError)} (detail ${EU.lastErrorDetail})` : "",
          XU = aU instanceof Error ? `${aU.name}: ${aU.message}` : null === aU || void 0 === aU ? "" : String(aU);
        this.event(`core stopped at ${pU}${cU}${XU&&`: ${XU}`}`)
      }
      event(UU) {
        const pU = this.events.admit(UU);
        null !== pU && OU(pU)
      }
      restartWindow(UU) {
        this.frames.restart(), this.windowStart = UU;
        const pU = this.session,
          aU = (0, vU.j)();
        this.censusAtStart = null === pU || pU.isStopped || !0 !== (null === aU || void 0 === aU ? void 0 : aU.isCoreRunning) ? null : (0, sU.g)(aU.api), null === pU || pU.isStopped ? this.sampled = null : (this.sampled = pU, this.gpuTimed = pU.headerWord(HU.mb.GpuTimed), this.gpuUs = pU.headerWord(HU.mb.GpuFrameUs))
      }
      logLinks(UU) {
        const pU = window.bloxdRenderDebug;
        for (const cU of this.programLines.failures(null === pU || void 0 === pU ? void 0 : pU.linkFailures)) this.event(cU);
        for (const cU of this.programLines.linkLines(null === pU || void 0 === pU ? void 0 : pU.linkLines)) OU(cU);
        const aU = this.programLines.heldAtBackstop(null === pU || void 0 === pU ? void 0 : pU.heldAtBackstop);
        null !== aU && OU(aU);
        for (const cU of this.programLines.summaryLines(null === pU || void 0 === pU ? void 0 : pU.links, null === pU || void 0 === pU ? void 0 : pU.programUse, UU, this.hidden.totals(UU))) OU(cU);
        const EU = this.compileSummary.line(null === pU || void 0 === pU ? void 0 : pU.compiles, UU);
        null !== EU && OU(EU);
        for (const cU of this.compileTimes.lines(pU)) OU(cU);
        if (void 0 !== (null === pU || void 0 === pU ? void 0 : pU.prejoin) && pU.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = pU.prejoin;
          const UU = (0, XU.f)();
          OU(`prejoin ${pU.prejoin}${null===UU?"":`; ${UU}`}`)
        }
        void 0 !== (null === pU || void 0 === pU ? void 0 : pU.underwaterPrewarm) && pU.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = pU.underwaterPrewarm, OU(`underwater ${pU.underwaterPrewarm}`))
      }
      logGrid() {
        var UU;
        const pU = null === (UU = window.bloxdRenderDebug) || void 0 === UU ? void 0 : UU.gridFaces;
        this.gridLogged || void 0 === pU || (this.gridLogged = !0, OU(`gl1 grid ${pU}`))
      }
      logRenderer() {
        var UU, pU;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const aU = window.bloxdRenderDebug,
          EU = (0, dU.u)(),
          cU = void 0 === (null === aU || void 0 === aU ? void 0 : aU.parallelCompile) ? "" : `; parallel compile ${aU.parallelCompile}`;
        OU(`renderer gl ${EU?`${EU.vendor} / ${EU.renderer}`:"(not read)"}; terrain fetch ${null!==(UU=null===aU||void 0===aU?void 0:aU.fetch)&&void 0!==UU?UU:"(not noted)"}${cU}`), OU(`renderer caps ${null!==(pU=null===aU||void 0===aU?void 0:aU.caps)&&void 0!==pU?pU:"(not noted)"}`), (0, XU.e)(this.webGpu) && OU("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let pp = null;

    function ap(UU) {
      return (0, VU.e)(), pp ??= new Up(UU), pp
    }
  },
  8433: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU
    });
    var EU = aU(6698);

    function cU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EU.f)();
      if (null === UU) return "backend: none picked (no renderer build)";
      const cU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none",
        XU = null !== (pU = UU.featureLevel) && void 0 !== pU ? pU : UU.adapter ? "core" : "none",
        dU = null === aU ? "" : `, android_compat_webgpu_v1 ${aU}`;
      return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${cU}, featureLevel ${XU}${dU}`
    }
  },
  45358: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      g: () => XU,
      k: () => sU
    });
    var EU = aU(44920),
      cU = aU(42927);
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

    function XU(UU) {
      if (UU.queries.drawCensus() < EU.yb.BYTES) return null;
      const pU = UU.memoryData(UU.scratch(), EU.yb.BYTES, 4, "the draw census");
      return null === pU ? null : {
        terrainOpaque: EU.yb.terrainOpaque(pU, 0),
        terrainTransparent: EU.yb.terrainTransparent(pU, 0),
        terrainPack: EU.yb.terrainPack(pU, 0),
        earthSky: EU.yb.earthSky(pU, 0),
        skyMeshes: EU.yb.skyMeshes(pU, 0),
        regular: EU.yb.regular(pU, 0),
        thin: EU.yb.thin(pU, 0),
        line: EU.yb.line(pU, 0),
        text: EU.yb.text(pU, 0),
        particles: EU.yb.particles(pU, 0),
        terrainParts: EU.yb.terrainParts(pU, 0),
        terrainCompiling: EU.yb.terrainCompiling(pU, 0),
        ringCopiesMax: EU.yb.ringCopiesMax(pU, 0),
        ringBusyWrites: EU.yb.ringBusyWrites(pU, 0),
        glCalls: EU.yb.glCalls(pU, 0),
        glDraws: EU.yb.glDraws(pU, 0),
        glBufferBinds: EU.yb.glBufferBinds(pU, 0),
        glRangeBinds: EU.yb.glRangeBinds(pU, 0),
        glAttributes: EU.yb.glAttributes(pU, 0),
        glUniforms: EU.yb.glUniforms(pU, 0),
        glBufferWrites: EU.yb.glBufferWrites(pU, 0),
        glBufferBytes: EU.yb.glBufferBytes(pU, 0),
        glTextureUploads: EU.yb.glTextureUploads(pU, 0),
        glTextureBytes: EU.yb.glTextureBytes(pU, 0),
        glPrograms: EU.yb.glPrograms(pU, 0),
        glTextureBinds: EU.yb.glTextureBinds(pU, 0)
      }
    }

    function dU(UU) {
      const {
        terrainOpaque: pU,
        terrainTransparent: aU,
        earthSky: EU,
        skyMeshes: cU,
        regular: XU,
        thin: dU,
        line: HU,
        text: sU,
        particles: hU
      } = UU;
      return pU + aU + EU + cU + XU + dU + HU + sU + hU
    }

    function HU(UU) {
      const pU = XU(UU);
      if (null === pU) return [];
      const {
        terrainOpaque: aU,
        terrainTransparent: EU,
        terrainPack: cU,
        earthSky: HU,
        skyMeshes: sU,
        regular: hU,
        thin: DU,
        line: vU,
        text: AU,
        particles: nU
      } = pU;
      return [{
        label: "Drawn",
        value: `${dU(pU)}`
      }, {
        label: "Terrain",
        value: `${aU} opaque / ${EU} transparent (${cU} shader pack)`
      }, {
        label: "Meshes / Thin bases",
        value: `${hU} / ${DU}`
      }, {
        label: "Text / Lines",
        value: `${AU} / ${vU}`
      }, {
        label: "Sky / Particles",
        value: `${HU+sU} / ${nU}`
      }]
    }

    function sU() {
      const UU = (0, cU.j)();
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? HU(UU.api) : []
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);