export const id = 68;
export const ids = [68];
export const modules = {
  56122: (CC, FC, zC) => {
    zC.d(FC, {
      startRenderLite: () => zF
    });
    var IC = zC(4226),
      wC = zC(2593),
      cC = zC(6647),
      gC = zC(884),
      yC = zC(8710),
      kC = zC(45115),
      GC = zC(8707),
      vC = zC(42475),
      pC = zC(42653),
      nC = zC(42582),
      MC = zC(44970),
      NC = zC(2370);

    function iC(CC) {
      let {
        at: FC,
        sinceBoundMs: zC,
        rendererBound: IC,
        shownBy: wC
      } = CC;
      return `first view playable at ${FC} ms, ${null===zC?"player never bound":`${Math.round(zC)} ms since the player was bound`}, ${null!==wC?`by the ${wC.backstop} backstop, ${wC.cause}`:IC?"drawn whole":"no renderer"}`
    }
    var tC = zC(7799),
      JC = zC(44983);
    const fC = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class UC {
      constructor(CC) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = CC
      }
      line(CC, FC) {
        const zC = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === CC || CC === this.noted || FC - this.atMs < zC ? null : (this.noted = CC, this.lines++, this.atMs = FC, `${this.label}: ${CC}`)
      }
    }
    class SC {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(CC) {
        const FC = null === CC || void 0 === CC ? void 0 : CC.compilesRunning;
        if (void 0 === CC || void 0 === FC) return [];
        const zC = FC === this.running && FC !== this.runningLogged && !FC.startsWith("running 0;");
        this.running = FC;
        const IC = [];
        let wC = "";
        const cC = CC => {
          "" !== wC && this.text(`${wC} ${CC}`, FC).length > 350 && (IC.push(this.logged(wC, FC)), wC = ""), wC += "" === wC ? CC : ` ${CC}`
        };
        let gC = 0,
          yC = 0,
          kC = 0;
        for (let pC = CC[`compileTime${this.entriesLogged}`]; void 0 !== pC; pC = CC[`compileTime${this.entriesLogged}`]) {
          var GC, vC;
          this.entriesLogged++;
          const CC = /:(\d+)(-\S+)?$/.exec(pC),
            FC = Number(null !== (GC = null === CC || void 0 === CC ? void 0 : CC[1]) && void 0 !== GC ? GC : 1 / 0),
            zC = null !== (vC = null === CC || void 0 === CC ? void 0 : CC[2]) && void 0 !== vC ? vC : "";
          FC >= 250 || zC.endsWith("-failed") ? cC(pC) : (gC++, "-blocking" === zC && (yC++, kC += FC))
        }
        return gC > 0 && cC(`+${gC} under 250 ms${yC>0?`, ${yC} blocking ${kC} ms`:""}`), "" !== wC ? IC.push(this.logged(wC, FC)) : zC && this.stuckLines < 20 && (this.stuckLines++, IC.push(this.logged("none ended", FC))), IC
      }
      soFar(CC) {
        var FC, zC;
        const IC = null === CC || void 0 === CC ? void 0 : CC.compilesRunning;
        if (void 0 === IC) return null;
        return `compiles running ${null!==(FC=null===(zC=/^running (\d+)/.exec(IC))||void 0===zC?void 0:zC[1])&&void 0!==FC?FC:"?"}${IC.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(CC, FC) {
        return `webgpu compile times ${this.linesLogged+1}: ${CC}; ${FC}`
      }
      logged(CC, FC) {
        const zC = this.text(CC, FC);
        return this.linesLogged++, this.runningLogged = FC, zC
      }
    }
    class PC {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new UC("gl links"), this.programUse = new UC("gl programs")
      }
      linkLines(CC) {
        if (!CC) return [];
        const [FC, ...zC] = CC.split("\n"), IC = Number(FC), wC = IC - this.linkLinesLogged, cC = zC.slice(Math.max(0, -wC));
        return this.linkLinesLogged = IC + zC.length, wC > 0 ? [`gl link lines: ${wC} not logged`, ...cC] : cC
      }
      failures(CC) {
        const FC = CC ? CC.split(" ") : [],
          zC = FC.slice(this.failuresLogged).map((CC => {
            var FC;
            const [zC, IC] = CC.split(":"), wC = null !== (FC = fC.get(zC.slice(-1))) && void 0 !== FC ? FC : "";
            return `gl link failed: program row ${parseInt(zC)}${wC}, read ${IC} ms after issue`
          }));
        return this.failuresLogged = FC.length, zC
      }
      heldAtBackstop(CC) {
        return this.heldLogged || void 0 === CC ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${CC}`)
      }
      summaryLines(CC, FC, zC, IC) {
        const wC = this.links.line(CC, zC);
        return [wC && `${wC}; tab ${(0,JC.f)(IC)}`, this.programUse.line(FC, zC)].filter((CC => null !== CC))
      }
    }
    var WC = zC(8467),
      VC = zC(13928);
    class aC {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(CC) {
        this.lastEndMs = -1, this.afterVisibility = CC
      }
      frame(CC) {
        if (CC.nested) return "nested";
        const FC = this.lastEndMs >= 0 ? CC.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = CC.coreEndMs, this.afterVisibility = !1, FC
      }
    }

    function HC(CC, FC) {
      return "first" === CC ? "the first frame" : "visibility" === CC ? "the first frame since the tab was hidden or shown" : "nested" === CC ? "inside another frame's call" : `${(0,VC.b)(CC)} ms since the last frame's call${FC>0?` (${FC} animation frames skipped)`:""}`
    }
    class RC {
      constructor(CC, FC) {
        this.max = CC, this.unlogged = FC, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(CC) {
        return this.used++, this.used === this.max ? `${CC}; ${this.unlogged}` : CC
      }
    }
    class OC {
      constructor() {
        this.firstMs = -1, this.gap = new aC, this.lines = new RC(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new RC(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(CC, FC) {
        this.viewMs < 0 && (this.viewMs = CC, this.hiddenAtViewMs = FC)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(CC, FC) {
        this.firstMs < 0 && (this.firstMs = CC.enteredMs, this.hiddenAtFirstMs = FC.hiddenMs);
        const zC = this.gap.frame(CC);
        if (FC.hidden || CC.coreEndMs - CC.enteredMs < 100 && ("number" !== typeof zC || zC < 150)) return null;
        const IC = this.viewMs >= 0 && CC.enteredMs >= this.viewMs ? CC.enteredMs - this.viewMs : null;
        if (null !== IC && IC - (FC.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(ZC(CC, zC, IC)) : null;
        return CC.enteredMs - this.firstMs - (FC.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(ZC(CC, zC, IC))
      }
    }

    function bC(CC) {
      var FC;
      const zC = CC.returnedMs - CC.startMs;
      if (zC < 20 && CC.width * CC.height * 4 < 1048576) return null;
      return `image decode ${null===CC.url?"bytes":null!==(FC=CC.url.split("?")[0].split("/").pop())&&void 0!==FC?FC:CC.url} ${CC.width}x${CC.height} (${Math.round(CC.bytes/1024)} KB PNG) +${Math.round(CC.startMs)}: call ${(0,VC.b)(zC)} ms, bitmap ${(0,VC.b)(CC.resolvedMs-CC.returnedMs)} ms after`
    }

    function xC(CC) {
      switch (CC.caller) {
        case "animationFrame":
          return CC.nested ? "event's frame" : "animation frame";
        case "socket":
          return "socket's frame";
        case "starved":
          return "starved page's frame";
        case "other":
          return "event's frame"
      }
    }

    function ZC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const IC = CC.coreReturnedMs - CC.coreStartMs,
        wC = CC.tickUs / 1e3,
        cC = CC.renderUs / 1e3,
        gC = null === zC ? "" : `, view +${Math.round(zC)}`;
      return `slow frame +${Math.round(CC.enteredMs)} (${xC(CC)}, ${CC.kind}${gC}): ${HC(FC,CC.skippedAnimationFrames)}; feeds ${(0,VC.b)(CC.coreStartMs-CC.enteredMs)} ms, core ${(0,VC.b)(IC)} ms (before ticks ${(0,VC.b)(Math.max(0,IC-wC-cC))}, ${CC.ticks} ticks ${(0,VC.b)(wC)}, render ${(0,VC.b)(cC)}), events ${(0,VC.b)(CC.coreEndMs-CC.coreReturnedMs)} ms; net ${(0,VC.b)(CC.netUs/1e3)} ms, kept ${CC.netKept} B, streak ${CC.netStreak}${CC.netAll?", read all":""}` + EC(CC) + QC(CC)
    }

    function EC(CC) {
      if (0 === CC.renderUs) return "";
      const FC = Math.max(0, CC.renderUs - CC.sendsUs - CC.prepUs - CC.drawUs - CC.emitUs);
      return `; render split: sends ${(0,VC.b)(CC.sendsUs/1e3)}, prep ${(0,VC.b)(CC.prepUs/1e3)}, gl ${(0,VC.b)(CC.drawUs/1e3)}, emit ${(0,VC.b)(CC.emitUs/1e3)}, other ${(0,VC.b)(FC/1e3)}`
    }

    function QC(CC) {
      if (0 === CC.eventsReadMs) return "";
      const FC = 0 === CC.afterWalkMs ? CC.coreEndMs : CC.afterWalkMs,
        zC = CC.eventsReadMs - CC.coreReturnedMs;
      return `; events split: read ${(0,VC.b)(zC)}, walk ${(0,VC.b)(FC-CC.eventsReadMs)}, after ${(0,VC.b)(CC.coreEndMs-FC)}`
    }
    const DC = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      uC = 2 ** 31;

    function qC(CC, FC) {
      const zC = {};
      for (const IC of DC) {
        if (void 0 === FC) {
          zC[IC] = CC[IC];
          continue
        }
        const wC = CC[IC] - FC[IC] >>> 0;
        if (wC >= uC) return null;
        zC[IC] = wC
      }
      return zC
    }

    function dC(CC) {
      return `${Math.round(CC/1024)} KB`
    }

    function hC(CC) {
      const FC = null === CC.draws ? "draws unread" : `${CC.draws} draws`;
      if (null === CC.gl) return `${CC.kind} ${FC}, GL counts unread`;
      const zC = CC.gl;
      return 0 === zC.glCalls && null !== CC.draws && CC.draws > 0 ? `${CC.kind} ${FC}` : `${CC.kind} ${FC}, ${zC.glCalls} GL calls, ${zC.glBufferWrites} buffer writes ${dC(zC.glBufferBytes)}, ${zC.glTextureUploads} texture uploads ${dC(zC.glTextureBytes)}, ${zC.glPrograms} program switches`
    }

    function TC(CC) {
      let FC = 0,
        zC = 0;
      for (const IC of CC) FC += IC.gpuTimed, zC += IC.gpuUs;
      return 0 === FC ? "gpu timer read none back" : `gpu timer read ${FC} back, mean ${(0,VC.b)(zC/FC/1e3)} ms`
    }
    class BC {
      constructor() {
        this.gap = new aC, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(CC, FC) {
        const zC = this.work(CC),
          IC = this.gap.frame(CC);
        this.framesSeen = !0;
        let wC = null;
        return ("number" === typeof IC && IC >= 1e3 || CC.coreEndMs - CC.enteredMs >= 1e3) && !FC.hidden && this.lines < 10 && (this.lines++, wC = XC(CC, IC, this.before, zC), 10 === this.lines && (wC += "; later stalled frames unlogged")), this.before.push(zC), this.before.length > 4 && this.before.shift(), wC
      }
      work(CC) {
        const FC = null === CC.census ? null : qC(CC.census),
          zC = null !== CC.census && null !== this.lastGl ? qC(CC.census, this.lastGl) : null,
          IC = null === this.lastGpuTimed ? 0 : CC.gpuTimed - this.lastGpuTimed >>> 0,
          wC = null === this.lastGpuTimed ? 0 : CC.gpuUs - this.lastGpuUs >>> 0,
          cC = IC >= uC || wC >= uC ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: IC,
            gpuUs: wC
          };
        return this.lastGl = FC, this.lastGpuTimed = CC.gpuTimed, this.lastGpuUs = CC.gpuUs, {
          kind: CC.kind,
          draws: null === CC.census ? null : "drawn" === CC.kind ? (0, kC.c)(CC.census) : 0,
          gl: zC,
          ...cC
        }
      }
    }

    function XC(CC, FC, zC, IC) {
      const wC = HC(FC, CC.skippedAnimationFrames),
        cC = 0 === zC.length ? "no frames before it seen" : zC.map(hC).join(" | ");
      return `stalled frame +${Math.round(CC.enteredMs)} (${CC.kind}): ${wC}, call ${(0,VC.b)(CC.coreEndMs-CC.enteredMs)} ms; the ${zC.length} frames before, oldest first: ${cC}; itself: ${hC(IC)}; ${TC([...zC,IC])}`
    }

    function mC(CC) {
      return CC < 12 || (CC - 12) % 3 === 2
    }
    class LC {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(CC, FC, zC) {
        if ("none" !== FC && (this.frames++, "paced" === FC && this.paced++, "drawn" === FC)) {
          if (this.drawn++, this.renderUs += zC, this.renderUsMax = Math.max(this.renderUsMax, zC), null !== this.lastDrawnMs) {
            const FC = CC - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, FC), FC >= 50 && this.longGaps++
          }
          this.lastDrawnMs = CC
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const CC = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, CC
      }
    }

    function lC(CC) {
      return (CC / 1048576).toFixed(1)
    }

    function eC(CC, FC) {
      const zC = CC / FC;
      return zC >= 10 ? `${Math.round(zC)}` : zC.toFixed(1).replace(/\.0$/, "")
    }

    function sC(CC, FC) {
      return `${(CC/FC/1024).toFixed(1)} KiB`
    }
    const jC = [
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
      KC = 2 ** 31;

    function YC(CC, FC, zC) {
      const IC = zC => FC[zC] - CC[zC] >>> 0,
        wC = IC("glCalls");
      if (zC <= 0 || 0 === wC || wC >= KC) return null;
      let cC = wC;
      const gC = [];
      for (const [yC, kC, GC] of jC) {
        const CC = IC(yC),
          FC = void 0 === GC ? 0 : IC(GC);
        if (cC -= CC, cC < 0 || FC >= KC) return null;
        gC.push(`${kC} ${eC(CC,zC)}${void 0===GC?"":` of ${sC(FC,zC)}`}`)
      }
      return `gl calls ${eC(wC,zC)} a drawn frame (${gC.join(", ")}, other ${eC(cC,zC)})`
    }

    function rC(CC, FC) {
      const zC = FC.windowMs / 1e3,
        IC = [`${Math.round(zC)}s: ${CC.drawn} drawn (${(CC.drawn/zC).toFixed(1)}/s), ${CC.paced} paced, ${CC.frames-CC.drawn-CC.paced} skipped`, `gap max ${Math.round(CC.gapMaxMs)} ms, ${CC.longGaps} over 50 ms`, ...null === FC.compiles ? [] : [FC.compiles], `render cpu ${CC.drawn?(CC.renderUs/CC.drawn/1e3).toFixed(2):"-"} ms mean, ${(CC.renderUsMax/1e3).toFixed(1)} max`];
      null !== FC.gpu && IC.push(`gpu ${FC.gpu.timed?(FC.gpu.us/FC.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${FC.gpu.timed} timed`);
      const wC = FC.census;
      IC.push(null === wC ? "draws none yet" : `draws ${(0,kC.c)(wC)} (terrain ${wC.terrainOpaque}+${wC.terrainTransparent}, pack ${wC.terrainPack}, meshes ${wC.regular+wC.thin+wC.line+wC.text} (${wC.text} text, ${wC.thin} thin, ${wC.line} line), sky ${wC.earthSky+wC.skyMeshes}, particles ${wC.particles})`), null !== wC && wC.ringCopiesMax > 0 && IC.push(`frame rings ${wC.ringCopiesMax} copies max, ${wC.ringBusyWrites} busy writes so far`);
      const cC = null !== wC && null !== FC.censusBefore ? YC(FC.censusBefore, wC, CC.drawn) : null;
      null !== cC && IC.push(cC);
      const gC = null === FC.gpuBytesBefore ? "" : ` (${FC.gpuBytes>=FC.gpuBytesBefore?"+":"-"}${lC(Math.abs(FC.gpuBytes-FC.gpuBytesBefore))})`;
      return IC.push(`gpu mem ${lC(FC.gpuBytes)} MiB${gC}`), IC.push(`pending ${FC.pending}`, "terrain " + (FC.terrainDrawn ? "drawn" : "not drawn yet")), FC.eventsUnlogged > 0 && IC.push(`${FC.eventsUnlogged} events unlogged`), IC.join("; ")
    }
    class AC {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(CC) {
        return this.logged >= 20 || this.seen.has(CC) ? (this.unlogged++, null) : (this.seen.add(CC), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${CC}` : CC)
      }
      takeUnlogged() {
        const CC = this.unlogged;
        return this.unlogged = 0, CC
      }
    }

    function oC(CC) {
      (0, NC.l)("renderlite", CC)
    }
    class CF {
      constructor(CC) {
        this.frames = new LC, this.slowFrames = new OC, this.stalls = new BC, this.decodeLines = 0, this.events = new AC, this.programLines = new PC, this.compileSummary = new UC("webgpu compiles"), this.compileTimes = new SC, this.hidden = new JC.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = CC => {
          const FC = this.decodeLines < 20 ? bC(CC) : null;
          null !== FC && (this.decodeLines++, oC(FC))
        }, this.visibilityChanged = () => {
          const CC = performance.now();
          this.hidden.changed(CC), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(CC)
        }, this.tn = () => {
          var CC, FC;
          const zC = this.session,
            wC = (0, pC.h)(),
            cC = performance.now();
          var gC;
          if (this.logLinks(cC), this.logGrid(), null === zC || zC.isStopped || !0 !== (null === wC || void 0 === wC ? void 0 : wC.isCoreRunning)) return null === (gC = window.bloxdRenderDebug) || void 0 === gC || delete gC.meshMaterials, void this.restartWindow(cC);
          if (document.hidden) return;
          if (cC - this.windowStart < 2500) return;
          if (!mC(this.windows++)) return;
          this.logRenderer();
          const GC = zC.headerWord(yC.bb.GpuTimed),
            nC = zC.headerWord(yC.bb.GpuFrameUs),
            MC = this.sampled === zC ? {
              timed: GC - this.gpuTimed >>> 0,
              us: nC - this.gpuUs >>> 0
            } : null,
            NC = (0, kC.g)(wC.api),
            iC = this.sampled === zC ? this.censusAtStart : null;
          this.censusAtStart = NC, this.sampled = zC, this.gpuTimed = GC, this.gpuUs = nC;
          const tC = null !== (CC = null === (FC = (0, vC.mb)((0, IC.v)())) || void 0 === FC ? void 0 : FC.Wm()) && void 0 !== CC ? CC : 0;
          oC(rC(this.frames.take(), {
            windowMs: cC - this.windowStart,
            gpu: MC,
            census: NC,
            censusBefore: iC,
            gpuBytes: tC,
            gpuBytesBefore: this.gpuBytes,
            pending: zC.headerWord(yC.bb.RenderPending),
            terrainDrawn: 0 !== (zC.headerWord(yC.bb.LoadSteps) & yC.ob.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const JC = window.bloxdRenderDebug;
          void 0 !== (null === JC || void 0 === JC ? void 0 : JC.meshMaterials) && (oC(`mesh materials ${JC.meshMaterials}`), delete JC.meshMaterials), this.gpuBytes = tC, this.windowStart = cC
        }, this.webGpu = "webgpu" === (null === CC || void 0 === CC ? void 0 : CC.backend), oC(`${(0,WC.c)(CC)}; client ${wC.n.client} (${wC.n.reason})`), setInterval(this.tn, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, MC.p)(this.decoded)
      }
      frame(CC, FC, zC) {
        const IC = performance.now();
        var wC;
        this.session !== CC && (null === (wC = window.bloxdRenderDebug) || void 0 === wC || delete wC.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), CC.timesEvents = !0);
        this.session = CC;
        const cC = CC.headerWord(yC.bb.RenderUs);
        this.frames.frame(zC.coreStartMs, FC, "drawn" === FC ? cC : 0);
        const gC = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(IC).hiddenMs
          },
          GC = this.slowFrames.frame({
            ...zC,
            coreReturnedMs: CC.coreReturnedMs,
            coreEndMs: IC,
            tickUs: CC.headerWord(yC.bb.TickUs),
            renderUs: cC,
            ticks: CC.headerWord(yC.bb.TicksRun),
            kind: FC,
            netUs: CC.headerWord(yC.bb.NetDrainUs),
            netKept: CC.headerWord(yC.bb.NetInKept),
            netStreak: CC.headerWord(yC.bb.NetKeptStreak),
            sendsUs: CC.headerWord(yC.bb.RenderSendsUs),
            prepUs: CC.headerWord(yC.bb.RenderPrepUs),
            drawUs: CC.headerWord(yC.bb.RenderDrawUs),
            emitUs: CC.headerWord(yC.bb.RenderEmitUs),
            eventsReadMs: CC.eventsReadMs,
            afterWalkMs: CC.afterWalkMs
          }, gC);
        null !== GC && oC(GC);
        const vC = (0, pC.h)(),
          nC = this.stalls.frame({
            ...zC,
            coreEndMs: IC,
            kind: FC,
            census: !0 === (null === vC || void 0 === vC ? void 0 : vC.isCoreRunning) ? (0, kC.g)(vC.api) : null,
            gpuTimed: CC.headerWord(yC.bb.GpuTimed),
            gpuUs: CC.headerWord(yC.bb.GpuFrameUs)
          }, gC);
        null !== nC && oC(nC)
      }
      coreErrors(CC) {
        for (const {
            code: IC,
            detail: wC
          }
          of CC) {
          var FC, zC;
          if (IC >= yC.G.RenderDeviceLost && IC <= yC.G.RenderSerialLinks) this.event(`render error ${(0,GC.ne)(IC)}${null!==(FC=null===(zC=(0,nC.h)(IC,wC))||void 0===zC?void 0:zC.words)&&void 0!==FC?FC:""} (detail ${wC})`)
        }
      }
      reload(CC, FC, zC, IC) {
        this.censusAtStart = null, this.event(`render reload: ${CC?"webgpu":"gl"} ${zC}, losses ${FC}${void 0===IC?"":`: ${IC}`}`)
      }
      glContextLost(CC, FC, zC) {
        const IC = null === FC || void 0 === FC ? void 0 : FC.split(" "),
          wC = 3 === (null === IC || void 0 === IC ? void 0 : IC.length) ? `vertex arrays ${IC[0]}, keyed draws peak ${IC[1]} (sweep floor ${IC[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${CC?"in game":"at home"}: ${wC}, render distance ${null!==zC&&void 0!==zC?zC:"none"}`)
      }
      playable(CC) {
        oC(iC(CC)), this.slowFrames.viewed(CC.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(CC) {
        let {
          site: FC,
          error: zC,
          header: IC
        } = CC;
        const wC = null !== IC && 0 !== IC.lastError ? `, last error ${(0,GC.ne)(IC.lastError)} (detail ${IC.lastErrorDetail})` : "",
          cC = zC instanceof Error ? `${zC.name}: ${zC.message}` : null === zC || void 0 === zC ? "" : String(zC);
        this.event(`core stopped at ${FC}${wC}${cC&&`: ${cC}`}`)
      }
      event(CC) {
        const FC = this.events.admit(CC);
        null !== FC && oC(FC)
      }
      restartWindow(CC) {
        this.frames.restart(), this.windowStart = CC;
        const FC = this.session,
          zC = (0, pC.h)();
        this.censusAtStart = null === FC || FC.isStopped || !0 !== (null === zC || void 0 === zC ? void 0 : zC.isCoreRunning) ? null : (0, kC.g)(zC.api), null === FC || FC.isStopped ? this.sampled = null : (this.sampled = FC, this.gpuTimed = FC.headerWord(yC.bb.GpuTimed), this.gpuUs = FC.headerWord(yC.bb.GpuFrameUs))
      }
      logLinks(CC) {
        const FC = window.bloxdRenderDebug;
        for (const wC of this.programLines.failures(null === FC || void 0 === FC ? void 0 : FC.linkFailures)) this.event(wC);
        for (const wC of this.programLines.linkLines(null === FC || void 0 === FC ? void 0 : FC.linkLines)) oC(wC);
        const zC = this.programLines.heldAtBackstop(null === FC || void 0 === FC ? void 0 : FC.heldAtBackstop);
        null !== zC && oC(zC);
        for (const wC of this.programLines.summaryLines(null === FC || void 0 === FC ? void 0 : FC.links, null === FC || void 0 === FC ? void 0 : FC.programUse, CC, this.hidden.totals(CC))) oC(wC);
        const IC = this.compileSummary.line(null === FC || void 0 === FC ? void 0 : FC.compiles, CC);
        null !== IC && oC(IC);
        for (const wC of this.compileTimes.lines(FC)) oC(wC);
        if (void 0 !== (null === FC || void 0 === FC ? void 0 : FC.prejoin) && FC.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = FC.prejoin;
          const CC = (0, cC.d)();
          oC(`prejoin ${FC.prejoin}${null===CC?"":`; ${CC}`}`)
        }
        void 0 !== (null === FC || void 0 === FC ? void 0 : FC.underwaterPrewarm) && FC.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = FC.underwaterPrewarm, oC(`underwater ${FC.underwaterPrewarm}`))
      }
      logGrid() {
        var CC;
        const FC = null === (CC = window.bloxdRenderDebug) || void 0 === CC ? void 0 : CC.gridFaces;
        this.gridLogged || void 0 === FC || (this.gridLogged = !0, oC(`gl1 grid ${FC}`))
      }
      logRenderer() {
        var CC, FC;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const zC = window.bloxdRenderDebug,
          IC = (0, gC.x)(),
          wC = void 0 === (null === zC || void 0 === zC ? void 0 : zC.parallelCompile) ? "" : `; parallel compile ${zC.parallelCompile}`;
        oC(`renderer gl ${IC?`${IC.vendor} / ${IC.renderer}`:"(not read)"}; terrain fetch ${null!==(CC=null===zC||void 0===zC?void 0:zC.fetch)&&void 0!==CC?CC:"(not noted)"}${wC}`), oC(`renderer caps ${null!==(FC=null===zC||void 0===zC?void 0:zC.caps)&&void 0!==FC?FC:"(not noted)"}`), (0, cC.c)(this.webGpu) && oC("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let FF = null;

    function zF(CC) {
      return (0, tC.f)(), FF ??= new CF(CC), FF
    }
  },
  8467: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(6700);

    function wC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, IC.g)();
      if (null === CC) return "backend: none picked (no renderer build)";
      const wC = CC.adapter ? `${CC.adapter.vendor}/${CC.adapter.architecture}` : "none",
        cC = null !== (FC = CC.featureLevel) && void 0 !== FC ? FC : CC.adapter ? "core" : "none",
        gC = null === zC ? "" : `, android_compat_webgpu_v1 ${zC}`;
      return `backend ${CC.backend}: reason ${CC.reason}, source ${CC.source}, adapter ${wC}, featureLevel ${cC}${gC}`
    }
  },
  45115: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      g: () => cC,
      i: () => kC
    });
    var IC = zC(44675),
      wC = zC(42653);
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

    function cC(CC) {
      if (CC.queries.drawCensus() < IC.Eb.BYTES) return null;
      const FC = CC.memoryData(CC.scratch(), IC.Eb.BYTES, 4, "the draw census");
      return null === FC ? null : {
        terrainOpaque: IC.Eb.terrainOpaque(FC, 0),
        terrainTransparent: IC.Eb.terrainTransparent(FC, 0),
        terrainPack: IC.Eb.terrainPack(FC, 0),
        earthSky: IC.Eb.earthSky(FC, 0),
        skyMeshes: IC.Eb.skyMeshes(FC, 0),
        regular: IC.Eb.regular(FC, 0),
        thin: IC.Eb.thin(FC, 0),
        line: IC.Eb.line(FC, 0),
        text: IC.Eb.text(FC, 0),
        particles: IC.Eb.particles(FC, 0),
        terrainParts: IC.Eb.terrainParts(FC, 0),
        terrainCompiling: IC.Eb.terrainCompiling(FC, 0),
        ringCopiesMax: IC.Eb.ringCopiesMax(FC, 0),
        ringBusyWrites: IC.Eb.ringBusyWrites(FC, 0),
        glCalls: IC.Eb.glCalls(FC, 0),
        glDraws: IC.Eb.glDraws(FC, 0),
        glBufferBinds: IC.Eb.glBufferBinds(FC, 0),
        glRangeBinds: IC.Eb.glRangeBinds(FC, 0),
        glAttributes: IC.Eb.glAttributes(FC, 0),
        glUniforms: IC.Eb.glUniforms(FC, 0),
        glBufferWrites: IC.Eb.glBufferWrites(FC, 0),
        glBufferBytes: IC.Eb.glBufferBytes(FC, 0),
        glTextureUploads: IC.Eb.glTextureUploads(FC, 0),
        glTextureBytes: IC.Eb.glTextureBytes(FC, 0),
        glPrograms: IC.Eb.glPrograms(FC, 0),
        glTextureBinds: IC.Eb.glTextureBinds(FC, 0)
      }
    }

    function gC(CC) {
      const {
        terrainOpaque: FC,
        terrainTransparent: zC,
        earthSky: IC,
        skyMeshes: wC,
        regular: cC,
        thin: gC,
        line: yC,
        text: kC,
        particles: GC
      } = CC;
      return FC + zC + IC + wC + cC + gC + yC + kC + GC
    }

    function yC(CC) {
      const FC = cC(CC);
      if (null === FC) return [];
      const {
        terrainOpaque: zC,
        terrainTransparent: IC,
        terrainPack: wC,
        earthSky: yC,
        skyMeshes: kC,
        regular: GC,
        thin: vC,
        line: pC,
        text: nC,
        particles: MC
      } = FC;
      return [{
        label: "Drawn",
        value: `${gC(FC)}`
      }, {
        label: "Terrain",
        value: `${zC} opaque / ${IC} transparent (${wC} shader pack)`
      }, {
        label: "Meshes / Thin bases",
        value: `${GC} / ${vC}`
      }, {
        label: "Text / Lines",
        value: `${nC} / ${pC}`
      }, {
        label: "Sky / Particles",
        value: `${yC+kC} / ${MC}`
      }]
    }

    function kC() {
      const CC = (0, wC.h)();
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.isCoreRunning) ? yC(CC.api) : []
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);