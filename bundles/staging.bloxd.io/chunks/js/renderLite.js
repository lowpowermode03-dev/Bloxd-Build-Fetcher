export const id = 68;
export const ids = [68];
export const modules = {
  55931: (ww, dw, xw) => {
    xw.d(dw, {
      startRenderLite: () => Fw
    });
    var sw = xw(4179),
      Kw = xw(2675),
      ow = xw(6447),
      vw = xw(850),
      Ow = xw(8527),
      Ww = xw(44885),
      Sw = xw(8524),
      Cw = xw(42294),
      Hw = xw(42468),
      bw = xw(42393),
      mw = xw(44721),
      Dw = xw(2482);
    var Yw = xw(7586),
      tw = xw(44746);
    const Mw = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class nw {
      constructor(ww) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ww
      }
      line(ww, dw) {
        const xw = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ww || ww === this.noted || dw - this.atMs < xw ? null : (this.noted = ww, this.lines++, this.atMs = dw, `${this.label}: ${ww}`)
      }
    }
    class Vw {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(ww) {
        const dw = null === ww || void 0 === ww ? void 0 : ww.compilesRunning;
        if (void 0 === ww || void 0 === dw) return [];
        const xw = dw === this.running && dw !== this.runningLogged && !dw.startsWith("running 0;");
        this.running = dw;
        const sw = [];
        let Kw = "";
        const ow = ww => {
          "" !== Kw && this.text(`${Kw} ${ww}`, dw).length > 350 && (sw.push(this.logged(Kw, dw)), Kw = ""), Kw += "" === Kw ? ww : ` ${ww}`
        };
        let vw = 0,
          Ow = 0,
          Ww = 0;
        for (let Hw = ww[`compileTime${this.entriesLogged}`]; void 0 !== Hw; Hw = ww[`compileTime${this.entriesLogged}`]) {
          var Sw, Cw;
          this.entriesLogged++;
          const ww = /:(\d+)(-\S+)?$/.exec(Hw),
            dw = Number(null !== (Sw = null === ww || void 0 === ww ? void 0 : ww[1]) && void 0 !== Sw ? Sw : 1 / 0),
            xw = null !== (Cw = null === ww || void 0 === ww ? void 0 : ww[2]) && void 0 !== Cw ? Cw : "";
          dw >= 250 || xw.endsWith("-failed") ? ow(Hw) : (vw++, "-blocking" === xw && (Ow++, Ww += dw))
        }
        return vw > 0 && ow(`+${vw} under 250 ms${Ow>0?`, ${Ow} blocking ${Ww} ms`:""}`), "" !== Kw ? sw.push(this.logged(Kw, dw)) : xw && this.stuckLines < 20 && (this.stuckLines++, sw.push(this.logged("none ended", dw))), sw
      }
      soFar(ww) {
        var dw, xw;
        const sw = null === ww || void 0 === ww ? void 0 : ww.compilesRunning;
        if (void 0 === sw) return null;
        return `compiles running ${null!==(dw=null===(xw=/^running (\d+)/.exec(sw))||void 0===xw?void 0:xw[1])&&void 0!==dw?dw:"?"}${sw.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(ww, dw) {
        return `webgpu compile times ${this.linesLogged+1}: ${ww}; ${dw}`
      }
      logged(ww, dw) {
        const xw = this.text(ww, dw);
        return this.linesLogged++, this.runningLogged = dw, xw
      }
    }
    class Iw {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new nw("gl links"), this.programUse = new nw("gl programs")
      }
      linkLines(ww) {
        if (!ww) return [];
        const [dw, ...xw] = ww.split("\n"), sw = Number(dw), Kw = sw - this.linkLinesLogged, ow = xw.slice(Math.max(0, -Kw));
        return this.linkLinesLogged = sw + xw.length, Kw > 0 ? [`gl link lines: ${Kw} not logged`, ...ow] : ow
      }
      failures(ww) {
        const dw = ww ? ww.split(" ") : [],
          xw = dw.slice(this.failuresLogged).map((ww => {
            var dw;
            const [xw, sw] = ww.split(":"), Kw = null !== (dw = Mw.get(xw.slice(-1))) && void 0 !== dw ? dw : "";
            return `gl link failed: program row ${parseInt(xw)}${Kw}, read ${sw} ms after issue`
          }));
        return this.failuresLogged = dw.length, xw
      }
      heldAtBackstop(ww) {
        return this.heldLogged || void 0 === ww ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ww}`)
      }
      summaryLines(ww, dw, xw, sw) {
        const Kw = this.links.line(ww, xw);
        return [Kw && `${Kw}; tab ${(0,tw.e)(sw)}`, this.programUse.line(dw, xw)].filter((ww => null !== ww))
      }
    }
    var Nw = xw(8251),
      Pw = xw(13611);
    class yw {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(ww) {
        this.lastEndMs = -1, this.afterVisibility = ww
      }
      frame(ww) {
        if (ww.nested) return "nested";
        const dw = this.lastEndMs >= 0 ? ww.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = ww.coreEndMs, this.afterVisibility = !1, dw
      }
    }

    function Ew(ww, dw) {
      return "first" === ww ? "the first frame" : "visibility" === ww ? "the first frame since the tab was hidden or shown" : "nested" === ww ? "inside another frame's call" : `${(0,Pw.c)(ww)} ms since the last frame's call${dw>0?` (${dw} animation frames skipped)`:""}`
    }
    class fw {
      constructor(ww, dw) {
        this.max = ww, this.unlogged = dw, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(ww) {
        return this.used++, this.used === this.max ? `${ww}; ${this.unlogged}` : ww
      }
    }
    class Jw {
      constructor() {
        this.firstMs = -1, this.gap = new yw, this.lines = new fw(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new fw(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(ww, dw) {
        this.viewMs < 0 && (this.viewMs = ww, this.hiddenAtViewMs = dw)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(ww, dw) {
        this.firstMs < 0 && (this.firstMs = ww.enteredMs, this.hiddenAtFirstMs = dw.hiddenMs);
        const xw = this.gap.frame(ww);
        if (dw.hidden || ww.coreEndMs - ww.enteredMs < 100 && ("number" !== typeof xw || xw < 150)) return null;
        const sw = this.viewMs >= 0 && ww.enteredMs >= this.viewMs ? ww.enteredMs - this.viewMs : null;
        if (null !== sw && sw - (dw.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(pw(ww, xw, sw)) : null;
        return ww.enteredMs - this.firstMs - (dw.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(pw(ww, xw, sw))
      }
    }

    function pw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const sw = ww.coreReturnedMs - ww.coreStartMs,
        Kw = ww.tickUs / 1e3,
        ow = ww.renderUs / 1e3,
        vw = null === xw ? "" : `, view +${Math.round(xw)}`;
      return `slow frame +${Math.round(ww.enteredMs)} (${function(ww){switch(ww.caller){case"animationFrame":return ww.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ww)}, ${ww.kind}${vw}): ${Ew(dw,ww.skippedAnimationFrames)}; feeds ${(0,Pw.c)(ww.coreStartMs-ww.enteredMs)} ms, core ${(0,Pw.c)(sw)} ms (before ticks ${(0,Pw.c)(Math.max(0,sw-Kw-ow))}, ${ww.ticks} ticks ${(0,Pw.c)(Kw)}, render ${(0,Pw.c)(ow)}), events ${(0,Pw.c)(ww.coreEndMs-ww.coreReturnedMs)} ms; net ${(0,Pw.c)(ww.netUs/1e3)} ms, kept ${ww.netKept} B, streak ${ww.netStreak}${ww.netAll?", read all":""}` + function(ww) {
        if (0 === ww.renderUs) return "";
        const dw = Math.max(0, ww.renderUs - ww.sendsUs - ww.prepUs - ww.drawUs - ww.emitUs);
        return `; render split: sends ${(0,Pw.c)(ww.sendsUs/1e3)}, prep ${(0,Pw.c)(ww.prepUs/1e3)}, gl ${(0,Pw.c)(ww.drawUs/1e3)}, emit ${(0,Pw.c)(ww.emitUs/1e3)}, other ${(0,Pw.c)(dw/1e3)}`
      }(ww) + function(ww) {
        if (0 === ww.eventsReadMs) return "";
        const dw = 0 === ww.afterWalkMs ? ww.coreEndMs : ww.afterWalkMs,
          xw = ww.eventsReadMs - ww.coreReturnedMs;
        return `; events split: read ${(0,Pw.c)(xw)}, walk ${(0,Pw.c)(dw-ww.eventsReadMs)}, after ${(0,Pw.c)(ww.coreEndMs-dw)}`
      }(ww)
    }
    const Tw = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      Uw = 2 ** 31;

    function iw(ww, dw) {
      const xw = {};
      for (const sw of Tw) {
        if (void 0 === dw) {
          xw[sw] = ww[sw];
          continue
        }
        const Kw = ww[sw] - dw[sw] >>> 0;
        if (Kw >= Uw) return null;
        xw[sw] = Kw
      }
      return xw
    }

    function aw(ww) {
      return `${Math.round(ww/1024)} KB`
    }

    function Aw(ww) {
      const dw = null === ww.draws ? "draws unread" : `${ww.draws} draws`;
      if (null === ww.gl) return `${ww.kind} ${dw}, GL counts unread`;
      const xw = ww.gl;
      return 0 === xw.glCalls && null !== ww.draws && ww.draws > 0 ? `${ww.kind} ${dw}` : `${ww.kind} ${dw}, ${xw.glCalls} GL calls, ${xw.glBufferWrites} buffer writes ${aw(xw.glBufferBytes)}, ${xw.glTextureUploads} texture uploads ${aw(xw.glTextureBytes)}, ${xw.glPrograms} program switches`
    }
    class jw {
      constructor() {
        this.gap = new yw, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(ww, dw) {
        const xw = this.work(ww),
          sw = this.gap.frame(ww);
        this.framesSeen = !0;
        let Kw = null;
        return ("number" === typeof sw && sw >= 1e3 || ww.coreEndMs - ww.enteredMs >= 1e3) && !dw.hidden && this.lines < 10 && (this.lines++, Kw = function(ww, dw, xw, sw) {
          const Kw = Ew(dw, ww.skippedAnimationFrames),
            ow = 0 === xw.length ? "no frames before it seen" : xw.map(Aw).join(" | ");
          return `stalled frame +${Math.round(ww.enteredMs)} (${ww.kind}): ${Kw}, call ${(0,Pw.c)(ww.coreEndMs-ww.enteredMs)} ms; the ${xw.length} frames before, oldest first: ${ow}; itself: ${Aw(sw)}; ${function(ww){let dw=0,xw=0;for(const sw of ww)dw+=sw.gpuTimed,xw+=sw.gpuUs;return 0===dw?"gpu timer read none back":`gpu timer read ${dw} back, mean ${(0,Pw.c)(xw/dw/1e3)} ms`}([...xw,sw])}`
        }(ww, sw, this.before, xw), 10 === this.lines && (Kw += "; later stalled frames unlogged")), this.before.push(xw), this.before.length > 4 && this.before.shift(), Kw
      }
      work(ww) {
        const dw = null === ww.census ? null : iw(ww.census),
          xw = null !== ww.census && null !== this.lastGl ? iw(ww.census, this.lastGl) : null,
          sw = null === this.lastGpuTimed ? 0 : ww.gpuTimed - this.lastGpuTimed >>> 0,
          Kw = null === this.lastGpuTimed ? 0 : ww.gpuUs - this.lastGpuUs >>> 0,
          ow = sw >= Uw || Kw >= Uw ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: sw,
            gpuUs: Kw
          };
        return this.lastGl = dw, this.lastGpuTimed = ww.gpuTimed, this.lastGpuUs = ww.gpuUs, {
          kind: ww.kind,
          draws: null === ww.census ? null : "drawn" === ww.kind ? (0, Ww.b)(ww.census) : 0,
          gl: xw,
          ...ow
        }
      }
    }
    class hw {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ww, dw, xw) {
        if ("none" !== dw && (this.frames++, "paced" === dw && this.paced++, "drawn" === dw)) {
          if (this.drawn++, this.renderUs += xw, this.renderUsMax = Math.max(this.renderUsMax, xw), null !== this.lastDrawnMs) {
            const dw = ww - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, dw), dw >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ww
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ww = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ww
      }
    }

    function qw(ww) {
      return (ww / 1048576).toFixed(1)
    }

    function uw(ww, dw) {
      const xw = ww / dw;
      return xw >= 10 ? `${Math.round(xw)}` : xw.toFixed(1).replace(/\.0$/, "")
    }

    function rw(ww, dw) {
      return `${(ww/dw/1024).toFixed(1)} KiB`
    }
    const lw = [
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
      kw = 2 ** 31;

    function Qw(ww, dw) {
      const xw = dw.windowMs / 1e3,
        sw = [`${Math.round(xw)}s: ${ww.drawn} drawn (${(ww.drawn/xw).toFixed(1)}/s), ${ww.paced} paced, ${ww.frames-ww.drawn-ww.paced} skipped`, `gap max ${Math.round(ww.gapMaxMs)} ms, ${ww.longGaps} over 50 ms`, ...null === dw.compiles ? [] : [dw.compiles], `render cpu ${ww.drawn?(ww.renderUs/ww.drawn/1e3).toFixed(2):"-"} ms mean, ${(ww.renderUsMax/1e3).toFixed(1)} max`];
      null !== dw.gpu && sw.push(`gpu ${dw.gpu.timed?(dw.gpu.us/dw.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${dw.gpu.timed} timed`);
      const Kw = dw.census;
      sw.push(null === Kw ? "draws none yet" : `draws ${(0,Ww.b)(Kw)} (terrain ${Kw.terrainOpaque}+${Kw.terrainTransparent}, pack ${Kw.terrainPack}, meshes ${Kw.regular+Kw.thin+Kw.line+Kw.text} (${Kw.text} text, ${Kw.thin} thin, ${Kw.line} line), sky ${Kw.earthSky+Kw.skyMeshes}, particles ${Kw.particles})`), null !== Kw && Kw.ringCopiesMax > 0 && sw.push(`frame rings ${Kw.ringCopiesMax} copies max, ${Kw.ringBusyWrites} busy writes so far`);
      const ow = null !== Kw && null !== dw.censusBefore ? function(ww, dw, xw) {
        const sw = xw => dw[xw] - ww[xw] >>> 0,
          Kw = sw("glCalls");
        if (xw <= 0 || 0 === Kw || Kw >= kw) return null;
        let ow = Kw;
        const vw = [];
        for (const [Ow, Ww, Sw] of lw) {
          const ww = sw(Ow),
            dw = void 0 === Sw ? 0 : sw(Sw);
          if (ow -= ww, ow < 0 || dw >= kw) return null;
          vw.push(`${Ww} ${uw(ww,xw)}${void 0===Sw?"":` of ${rw(dw,xw)}`}`)
        }
        return `gl calls ${uw(Kw,xw)} a drawn frame (${vw.join(", ")}, other ${uw(ow,xw)})`
      }(dw.censusBefore, Kw, ww.drawn) : null;
      null !== ow && sw.push(ow);
      const vw = null === dw.gpuBytesBefore ? "" : ` (${dw.gpuBytes>=dw.gpuBytesBefore?"+":"-"}${qw(Math.abs(dw.gpuBytes-dw.gpuBytesBefore))})`;
      return sw.push(`gpu mem ${qw(dw.gpuBytes)} MiB${vw}`), sw.push(`pending ${dw.pending}`, "terrain " + (dw.terrainDrawn ? "drawn" : "not drawn yet")), dw.eventsUnlogged > 0 && sw.push(`${dw.eventsUnlogged} events unlogged`), sw.join("; ")
    }
    class Rw {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ww) {
        return this.logged >= 20 || this.seen.has(ww) ? (this.unlogged++, null) : (this.seen.add(ww), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ww}` : ww)
      }
      takeUnlogged() {
        const ww = this.unlogged;
        return this.unlogged = 0, ww
      }
    }

    function zw(ww) {
      (0, Dw.h)("renderlite", ww)
    }
    class ew {
      constructor(ww) {
        this.frames = new hw, this.slowFrames = new Jw, this.stalls = new jw, this.decodeLines = 0, this.events = new Rw, this.programLines = new Iw, this.compileSummary = new nw("webgpu compiles"), this.compileTimes = new Vw, this.hidden = new tw.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = ww => {
          const dw = this.decodeLines < 20 ? function(ww) {
            var dw;
            const xw = ww.returnedMs - ww.startMs;
            return xw < 20 && ww.width * ww.height * 4 < 1048576 ? null : `image decode ${null===ww.url?"bytes":null!==(dw=ww.url.split("?")[0].split("/").pop())&&void 0!==dw?dw:ww.url} ${ww.width}x${ww.height} (${Math.round(ww.bytes/1024)} KB PNG) +${Math.round(ww.startMs)}: call ${(0,Pw.c)(xw)} ms, bitmap ${(0,Pw.c)(ww.resolvedMs-ww.returnedMs)} ms after`
          }(ww) : null;
          null !== dw && (this.decodeLines++, zw(dw))
        }, this.visibilityChanged = () => {
          const ww = performance.now();
          this.hidden.changed(ww), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(ww)
        }, this.rb = () => {
          var ww, dw;
          const xw = this.session,
            Kw = (0, Hw.i)(),
            ow = performance.now();
          var vw;
          if (this.logLinks(ow), this.logGrid(), null === xw || xw.isStopped || !0 !== (null === Kw || void 0 === Kw ? void 0 : Kw.isCoreRunning)) return null === (vw = window.bloxdRenderDebug) || void 0 === vw || delete vw.meshMaterials, void this.restartWindow(ow);
          if (document.hidden) return;
          if (ow - this.windowStart < 2500) return;
          if (! function(ww) {
              return ww < 12 || (ww - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Sw = xw.headerWord(Ow.jb.GpuTimed),
            bw = xw.headerWord(Ow.jb.GpuFrameUs),
            mw = this.sampled === xw ? {
              timed: Sw - this.gpuTimed >>> 0,
              us: bw - this.gpuUs >>> 0
            } : null,
            Dw = (0, Ww.e)(Kw.api),
            Yw = this.sampled === xw ? this.censusAtStart : null;
          this.censusAtStart = Dw, this.sampled = xw, this.gpuTimed = Sw, this.gpuUs = bw;
          const tw = null !== (ww = null === (dw = (0, Cw.bb)((0, sw.w)())) || void 0 === dw ? void 0 : dw.hG()) && void 0 !== ww ? ww : 0;
          zw(Qw(this.frames.take(), {
            windowMs: ow - this.windowStart,
            gpu: mw,
            census: Dw,
            censusBefore: Yw,
            gpuBytes: tw,
            gpuBytesBefore: this.gpuBytes,
            pending: xw.headerWord(Ow.jb.RenderPending),
            terrainDrawn: 0 !== (xw.headerWord(Ow.jb.LoadSteps) & Ow.xb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const Mw = window.bloxdRenderDebug;
          void 0 !== (null === Mw || void 0 === Mw ? void 0 : Mw.meshMaterials) && (zw(`mesh materials ${Mw.meshMaterials}`), delete Mw.meshMaterials), this.gpuBytes = tw, this.windowStart = ow
        }, this.webGpu = "webgpu" === (null === ww || void 0 === ww ? void 0 : ww.backend), zw(`${(0,Nw.c)(ww)}; client ${Kw.p.client} (${Kw.p.reason})`), setInterval(this.rb, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, mw.q)(this.decoded)
      }
      frame(ww, dw, xw) {
        const sw = performance.now();
        var Kw;
        this.session !== ww && (null === (Kw = window.bloxdRenderDebug) || void 0 === Kw || delete Kw.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), ww.timesEvents = !0);
        this.session = ww;
        const ow = ww.headerWord(Ow.jb.RenderUs);
        this.frames.frame(xw.coreStartMs, dw, "drawn" === dw ? ow : 0);
        const vw = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(sw).hiddenMs
          },
          Sw = this.slowFrames.frame({
            ...xw,
            coreReturnedMs: ww.coreReturnedMs,
            coreEndMs: sw,
            tickUs: ww.headerWord(Ow.jb.TickUs),
            renderUs: ow,
            ticks: ww.headerWord(Ow.jb.TicksRun),
            kind: dw,
            netUs: ww.headerWord(Ow.jb.NetDrainUs),
            netKept: ww.headerWord(Ow.jb.NetInKept),
            netStreak: ww.headerWord(Ow.jb.NetKeptStreak),
            sendsUs: ww.headerWord(Ow.jb.RenderSendsUs),
            prepUs: ww.headerWord(Ow.jb.RenderPrepUs),
            drawUs: ww.headerWord(Ow.jb.RenderDrawUs),
            emitUs: ww.headerWord(Ow.jb.RenderEmitUs),
            eventsReadMs: ww.eventsReadMs,
            afterWalkMs: ww.afterWalkMs
          }, vw);
        null !== Sw && zw(Sw);
        const Cw = (0, Hw.i)(),
          bw = this.stalls.frame({
            ...xw,
            coreEndMs: sw,
            kind: dw,
            census: !0 === (null === Cw || void 0 === Cw ? void 0 : Cw.isCoreRunning) ? (0, Ww.e)(Cw.api) : null,
            gpuTimed: ww.headerWord(Ow.jb.GpuTimed),
            gpuUs: ww.headerWord(Ow.jb.GpuFrameUs)
          }, vw);
        null !== bw && zw(bw)
      }
      coreErrors(ww) {
        for (const {
            code: sw,
            detail: Kw
          }
          of ww) {
          var dw, xw;
          if (sw >= Ow.I.RenderDeviceLost && sw <= Ow.I.RenderSerialLinks) this.event(`render error ${(0,Sw.Ie)(sw)}${null!==(dw=null===(xw=(0,bw.k)(sw,Kw))||void 0===xw?void 0:xw.words)&&void 0!==dw?dw:""} (detail ${Kw})`)
        }
      }
      reload(ww, dw, xw, sw) {
        this.censusAtStart = null, this.event(`render reload: ${ww?"webgpu":"gl"} ${xw}, losses ${dw}${void 0===sw?"":`: ${sw}`}`)
      }
      glContextLost(ww, dw, xw) {
        const sw = null === dw || void 0 === dw ? void 0 : dw.split(" "),
          Kw = 3 === (null === sw || void 0 === sw ? void 0 : sw.length) ? `vertex arrays ${sw[0]}, keyed draws peak ${sw[1]} (sweep floor ${sw[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ww?"in game":"at home"}: ${Kw}, render distance ${null!==xw&&void 0!==xw?xw:"none"}`)
      }
      playable(ww) {
        zw(function(ww) {
          let {
            at: dw,
            sinceBoundMs: xw,
            rendererBound: sw,
            shownBy: Kw
          } = ww;
          return `first view playable at ${dw} ms, ${null===xw?"player never bound":`${Math.round(xw)} ms since the player was bound`}, ${null!==Kw?`by the ${Kw.backstop} backstop, ${Kw.cause}`:sw?"drawn whole":"no renderer"}`
        }(ww)), this.slowFrames.viewed(ww.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(ww) {
        let {
          site: dw,
          error: xw,
          header: sw
        } = ww;
        const Kw = null !== sw && 0 !== sw.lastError ? `, last error ${(0,Sw.Ie)(sw.lastError)} (detail ${sw.lastErrorDetail})` : "",
          ow = xw instanceof Error ? `${xw.name}: ${xw.message}` : null === xw || void 0 === xw ? "" : String(xw);
        this.event(`core stopped at ${dw}${Kw}${ow&&`: ${ow}`}`)
      }
      event(ww) {
        const dw = this.events.admit(ww);
        null !== dw && zw(dw)
      }
      restartWindow(ww) {
        this.frames.restart(), this.windowStart = ww;
        const dw = this.session,
          xw = (0, Hw.i)();
        this.censusAtStart = null === dw || dw.isStopped || !0 !== (null === xw || void 0 === xw ? void 0 : xw.isCoreRunning) ? null : (0, Ww.e)(xw.api), null === dw || dw.isStopped ? this.sampled = null : (this.sampled = dw, this.gpuTimed = dw.headerWord(Ow.jb.GpuTimed), this.gpuUs = dw.headerWord(Ow.jb.GpuFrameUs))
      }
      logLinks(ww) {
        const dw = window.bloxdRenderDebug;
        for (const Kw of this.programLines.failures(null === dw || void 0 === dw ? void 0 : dw.linkFailures)) this.event(Kw);
        for (const Kw of this.programLines.linkLines(null === dw || void 0 === dw ? void 0 : dw.linkLines)) zw(Kw);
        const xw = this.programLines.heldAtBackstop(null === dw || void 0 === dw ? void 0 : dw.heldAtBackstop);
        null !== xw && zw(xw);
        for (const Kw of this.programLines.summaryLines(null === dw || void 0 === dw ? void 0 : dw.links, null === dw || void 0 === dw ? void 0 : dw.programUse, ww, this.hidden.totals(ww))) zw(Kw);
        const sw = this.compileSummary.line(null === dw || void 0 === dw ? void 0 : dw.compiles, ww);
        null !== sw && zw(sw);
        for (const Kw of this.compileTimes.lines(dw)) zw(Kw);
        if (void 0 !== (null === dw || void 0 === dw ? void 0 : dw.prejoin) && dw.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = dw.prejoin;
          const ww = (0, ow.g)();
          zw(`prejoin ${dw.prejoin}${null===ww?"":`; ${ww}`}`)
        }
        void 0 !== (null === dw || void 0 === dw ? void 0 : dw.underwaterPrewarm) && dw.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = dw.underwaterPrewarm, zw(`underwater ${dw.underwaterPrewarm}`))
      }
      logGrid() {
        var ww;
        const dw = null === (ww = window.bloxdRenderDebug) || void 0 === ww ? void 0 : ww.gridFaces;
        this.gridLogged || void 0 === dw || (this.gridLogged = !0, zw(`gl1 grid ${dw}`))
      }
      logRenderer() {
        var ww, dw;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const xw = window.bloxdRenderDebug,
          sw = (0, vw.t)(),
          Kw = void 0 === (null === xw || void 0 === xw ? void 0 : xw.parallelCompile) ? "" : `; parallel compile ${xw.parallelCompile}`;
        zw(`renderer gl ${sw?`${sw.vendor} / ${sw.renderer}`:"(not read)"}; terrain fetch ${null!==(ww=null===xw||void 0===xw?void 0:xw.fetch)&&void 0!==ww?ww:"(not noted)"}${Kw}`), zw(`renderer caps ${null!==(dw=null===xw||void 0===xw?void 0:xw.caps)&&void 0!==dw?dw:"(not noted)"}`), (0, ow.d)(this.webGpu) && zw("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let Gw = null;

    function Fw(ww) {
      return (0, Yw.f)(), Gw ??= new ew(ww), Gw
    }
  },
  8251: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(6474);

    function Kw(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, sw.e)();
      if (null === ww) return "backend: none picked (no renderer build)";
      const Kw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none",
        ow = null !== (dw = ww.featureLevel) && void 0 !== dw ? dw : ww.adapter ? "core" : "none",
        vw = null === xw ? "" : `, android_compat_webgpu_v1 ${xw}`;
      return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Kw}, featureLevel ${ow}${vw}`
    }
  },
  44885: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      e: () => ow,
      h: () => Ow
    });
    var sw = xw(44435),
      Kw = xw(42468);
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

    function ow(ww) {
      if (ww.queries.drawCensus() < sw.Cb.BYTES) return null;
      const dw = ww.memoryData(ww.scratch(), sw.Cb.BYTES, 4, "the draw census");
      return null === dw ? null : {
        terrainOpaque: sw.Cb.terrainOpaque(dw, 0),
        terrainTransparent: sw.Cb.terrainTransparent(dw, 0),
        terrainPack: sw.Cb.terrainPack(dw, 0),
        earthSky: sw.Cb.earthSky(dw, 0),
        skyMeshes: sw.Cb.skyMeshes(dw, 0),
        regular: sw.Cb.regular(dw, 0),
        thin: sw.Cb.thin(dw, 0),
        line: sw.Cb.line(dw, 0),
        text: sw.Cb.text(dw, 0),
        particles: sw.Cb.particles(dw, 0),
        terrainParts: sw.Cb.terrainParts(dw, 0),
        terrainCompiling: sw.Cb.terrainCompiling(dw, 0),
        ringCopiesMax: sw.Cb.ringCopiesMax(dw, 0),
        ringBusyWrites: sw.Cb.ringBusyWrites(dw, 0),
        glCalls: sw.Cb.glCalls(dw, 0),
        glDraws: sw.Cb.glDraws(dw, 0),
        glBufferBinds: sw.Cb.glBufferBinds(dw, 0),
        glRangeBinds: sw.Cb.glRangeBinds(dw, 0),
        glAttributes: sw.Cb.glAttributes(dw, 0),
        glUniforms: sw.Cb.glUniforms(dw, 0),
        glBufferWrites: sw.Cb.glBufferWrites(dw, 0),
        glBufferBytes: sw.Cb.glBufferBytes(dw, 0),
        glTextureUploads: sw.Cb.glTextureUploads(dw, 0),
        glTextureBytes: sw.Cb.glTextureBytes(dw, 0),
        glPrograms: sw.Cb.glPrograms(dw, 0),
        glTextureBinds: sw.Cb.glTextureBinds(dw, 0)
      }
    }

    function vw(ww) {
      const {
        terrainOpaque: dw,
        terrainTransparent: xw,
        earthSky: sw,
        skyMeshes: Kw,
        regular: ow,
        thin: vw,
        line: Ow,
        text: Ww,
        particles: Sw
      } = ww;
      return dw + xw + sw + Kw + ow + vw + Ow + Ww + Sw
    }

    function Ow() {
      const ww = (0, Kw.i)();
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.isCoreRunning) ? function(ww) {
        const dw = ow(ww);
        if (null === dw) return [];
        const {
          terrainOpaque: xw,
          terrainTransparent: sw,
          terrainPack: Kw,
          earthSky: Ow,
          skyMeshes: Ww,
          regular: Sw,
          thin: Cw,
          line: Hw,
          text: bw,
          particles: mw
        } = dw;
        return [{
          label: "Drawn",
          value: `${vw(dw)}`
        }, {
          label: "Terrain",
          value: `${xw} opaque / ${sw} transparent (${Kw} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Sw} / ${Cw}`
        }, {
          label: "Text / Lines",
          value: `${bw} / ${Hw}`
        }, {
          label: "Sky / Particles",
          value: `${Ow+Ww} / ${mw}`
        }]
      }(ww.api) : []
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);