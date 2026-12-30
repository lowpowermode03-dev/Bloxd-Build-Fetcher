export const id = 68;
export const ids = [68];
export const modules = {
  56157: (mm, Hm, Um) => {
    Um.d(Hm, {
      startRenderLite: () => Om
    });
    var dm = Um(4159),
      xm = Um(2544),
      Am = Um(6461),
      Dm = Um(812),
      Bm = Um(8576),
      Pm = Um(45170),
      Lm = Um(8570),
      Fm = Um(42528),
      hm = Um(42722),
      bm = Um(42644),
      am = Um(45013),
      km = Um(2342);
    var Rm = Um(7604),
      lm = Um(45031);
    const Im = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Nm {
      constructor(mm) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = mm
      }
      line(mm, Hm) {
        const Um = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === mm || mm === this.noted || Hm - this.atMs < Um ? null : (this.noted = mm, this.lines++, this.atMs = Hm, `${this.label}: ${mm}`)
      }
    }
    class sm {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(mm) {
        const Hm = null === mm || void 0 === mm ? void 0 : mm.compilesRunning;
        if (void 0 === mm || void 0 === Hm) return [];
        const Um = Hm === this.running && Hm !== this.runningLogged && !Hm.startsWith("running 0;");
        this.running = Hm;
        const dm = [];
        let xm = "";
        const Am = mm => {
          "" !== xm && this.text(`${xm} ${mm}`, Hm).length > 350 && (dm.push(this.logged(xm, Hm)), xm = ""), xm += "" === xm ? mm : ` ${mm}`
        };
        let Dm = 0,
          Bm = 0,
          Pm = 0;
        for (let hm = mm[`compileTime${this.entriesLogged}`]; void 0 !== hm; hm = mm[`compileTime${this.entriesLogged}`]) {
          var Lm, Fm;
          this.entriesLogged++;
          const mm = /:(\d+)(-\S+)?$/.exec(hm),
            Hm = Number(null !== (Lm = null === mm || void 0 === mm ? void 0 : mm[1]) && void 0 !== Lm ? Lm : 1 / 0),
            Um = null !== (Fm = null === mm || void 0 === mm ? void 0 : mm[2]) && void 0 !== Fm ? Fm : "";
          Hm >= 250 || Um.endsWith("-failed") ? Am(hm) : (Dm++, "-blocking" === Um && (Bm++, Pm += Hm))
        }
        return Dm > 0 && Am(`+${Dm} under 250 ms${Bm>0?`, ${Bm} blocking ${Pm} ms`:""}`), "" !== xm ? dm.push(this.logged(xm, Hm)) : Um && this.stuckLines < 20 && (this.stuckLines++, dm.push(this.logged("none ended", Hm))), dm
      }
      soFar(mm) {
        var Hm, Um;
        const dm = null === mm || void 0 === mm ? void 0 : mm.compilesRunning;
        if (void 0 === dm) return null;
        return `compiles running ${null!==(Hm=null===(Um=/^running (\d+)/.exec(dm))||void 0===Um?void 0:Um[1])&&void 0!==Hm?Hm:"?"}${dm.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(mm, Hm) {
        return `webgpu compile times ${this.linesLogged+1}: ${mm}; ${Hm}`
      }
      logged(mm, Hm) {
        const Um = this.text(mm, Hm);
        return this.linesLogged++, this.runningLogged = Hm, Um
      }
    }
    class pm {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Nm("gl links"), this.programUse = new Nm("gl programs")
      }
      linkLines(mm) {
        if (!mm) return [];
        const [Hm, ...Um] = mm.split("\n"), dm = Number(Hm), xm = dm - this.linkLinesLogged, Am = Um.slice(Math.max(0, -xm));
        return this.linkLinesLogged = dm + Um.length, xm > 0 ? [`gl link lines: ${xm} not logged`, ...Am] : Am
      }
      failures(mm) {
        const Hm = mm ? mm.split(" ") : [],
          Um = Hm.slice(this.failuresLogged).map((mm => {
            var Hm;
            const [Um, dm] = mm.split(":"), xm = null !== (Hm = Im.get(Um.slice(-1))) && void 0 !== Hm ? Hm : "";
            return `gl link failed: program row ${parseInt(Um)}${xm}, read ${dm} ms after issue`
          }));
        return this.failuresLogged = Hm.length, Um
      }
      heldAtBackstop(mm) {
        return this.heldLogged || void 0 === mm ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${mm}`)
      }
      summaryLines(mm, Hm, Um, dm) {
        const xm = this.links.line(mm, Um);
        return [xm && `${xm}; tab ${(0,lm.f)(dm)}`, this.programUse.line(Hm, Um)].filter((mm => null !== mm))
      }
    }
    var Mm = Um(8283),
      Km = Um(13726);
    class Qm {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(mm) {
        this.lastEndMs = -1, this.afterVisibility = mm
      }
      frame(mm) {
        if (mm.nested) return "nested";
        const Hm = this.lastEndMs >= 0 ? mm.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = mm.coreEndMs, this.afterVisibility = !1, Hm
      }
    }

    function qm(mm, Hm) {
      return "first" === mm ? "the first frame" : "visibility" === mm ? "the first frame since the tab was hidden or shown" : "nested" === mm ? "inside another frame's call" : `${(0,Km.e)(mm)} ms since the last frame's call${Hm>0?` (${Hm} animation frames skipped)`:""}`
    }
    class cm {
      constructor(mm, Hm) {
        this.max = mm, this.unlogged = Hm, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(mm) {
        return this.used++, this.used === this.max ? `${mm}; ${this.unlogged}` : mm
      }
    }
    class Xm {
      constructor() {
        this.firstMs = -1, this.gap = new Qm, this.lines = new cm(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new cm(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(mm, Hm) {
        this.viewMs < 0 && (this.viewMs = mm, this.hiddenAtViewMs = Hm)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(mm, Hm) {
        this.firstMs < 0 && (this.firstMs = mm.enteredMs, this.hiddenAtFirstMs = Hm.hiddenMs);
        const Um = this.gap.frame(mm);
        if (Hm.hidden || mm.coreEndMs - mm.enteredMs < 100 && ("number" !== typeof Um || Um < 150)) return null;
        const dm = this.viewMs >= 0 && mm.enteredMs >= this.viewMs ? mm.enteredMs - this.viewMs : null;
        if (null !== dm && dm - (Hm.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(tm(mm, Um, dm)) : null;
        return mm.enteredMs - this.firstMs - (Hm.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(tm(mm, Um, dm))
      }
    }

    function tm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dm = mm.coreReturnedMs - mm.coreStartMs,
        xm = mm.tickUs / 1e3,
        Am = mm.renderUs / 1e3,
        Dm = null === Um ? "" : `, view +${Math.round(Um)}`;
      return `slow frame +${Math.round(mm.enteredMs)} (${function(mm){switch(mm.caller){case"animationFrame":return mm.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(mm)}, ${mm.kind}${Dm}): ${qm(Hm,mm.skippedAnimationFrames)}; feeds ${(0,Km.e)(mm.coreStartMs-mm.enteredMs)} ms, core ${(0,Km.e)(dm)} ms (before ticks ${(0,Km.e)(Math.max(0,dm-xm-Am))}, ${mm.ticks} ticks ${(0,Km.e)(xm)}, render ${(0,Km.e)(Am)}), events ${(0,Km.e)(mm.coreEndMs-mm.coreReturnedMs)} ms; net ${(0,Km.e)(mm.netUs/1e3)} ms, kept ${mm.netKept} B, streak ${mm.netStreak}${mm.netAll?", read all":""}` + function(mm) {
        if (0 === mm.renderUs) return "";
        const Hm = Math.max(0, mm.renderUs - mm.sendsUs - mm.prepUs - mm.drawUs - mm.emitUs);
        return `; render split: sends ${(0,Km.e)(mm.sendsUs/1e3)}, prep ${(0,Km.e)(mm.prepUs/1e3)}, gl ${(0,Km.e)(mm.drawUs/1e3)}, emit ${(0,Km.e)(mm.emitUs/1e3)}, other ${(0,Km.e)(Hm/1e3)}`
      }(mm) + function(mm) {
        if (0 === mm.eventsReadMs) return "";
        const Hm = 0 === mm.afterWalkMs ? mm.coreEndMs : mm.afterWalkMs,
          Um = mm.eventsReadMs - mm.coreReturnedMs;
        return `; events split: read ${(0,Km.e)(Um)}, walk ${(0,Km.e)(Hm-mm.eventsReadMs)}, after ${(0,Km.e)(mm.coreEndMs-Hm)}`
      }(mm)
    }
    const jm = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      Zm = 2 ** 31;

    function Cm(mm, Hm) {
      const Um = {};
      for (const dm of jm) {
        if (void 0 === Hm) {
          Um[dm] = mm[dm];
          continue
        }
        const xm = mm[dm] - Hm[dm] >>> 0;
        if (xm >= Zm) return null;
        Um[dm] = xm
      }
      return Um
    }

    function nm(mm) {
      return `${Math.round(mm/1024)} KB`
    }

    function om(mm) {
      const Hm = null === mm.draws ? "draws unread" : `${mm.draws} draws`;
      if (null === mm.gl) return `${mm.kind} ${Hm}, GL counts unread`;
      const Um = mm.gl;
      return 0 === Um.glCalls && null !== mm.draws && mm.draws > 0 ? `${mm.kind} ${Hm}` : `${mm.kind} ${Hm}, ${Um.glCalls} GL calls, ${Um.glBufferWrites} buffer writes ${nm(Um.glBufferBytes)}, ${Um.glTextureUploads} texture uploads ${nm(Um.glTextureBytes)}, ${Um.glPrograms} program switches`
    }
    class zm {
      constructor() {
        this.gap = new Qm, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(mm, Hm) {
        const Um = this.work(mm),
          dm = this.gap.frame(mm);
        this.framesSeen = !0;
        let xm = null;
        return ("number" === typeof dm && dm >= 1e3 || mm.coreEndMs - mm.enteredMs >= 1e3) && !Hm.hidden && this.lines < 10 && (this.lines++, xm = function(mm, Hm, Um, dm) {
          const xm = qm(Hm, mm.skippedAnimationFrames),
            Am = 0 === Um.length ? "no frames before it seen" : Um.map(om).join(" | ");
          return `stalled frame +${Math.round(mm.enteredMs)} (${mm.kind}): ${xm}, call ${(0,Km.e)(mm.coreEndMs-mm.enteredMs)} ms; the ${Um.length} frames before, oldest first: ${Am}; itself: ${om(dm)}; ${function(mm){let Hm=0,Um=0;for(const dm of mm)Hm+=dm.gpuTimed,Um+=dm.gpuUs;return 0===Hm?"gpu timer read none back":`gpu timer read ${Hm} back, mean ${(0,Km.e)(Um/Hm/1e3)} ms`}([...Um,dm])}`
        }(mm, dm, this.before, Um), 10 === this.lines && (xm += "; later stalled frames unlogged")), this.before.push(Um), this.before.length > 4 && this.before.shift(), xm
      }
      work(mm) {
        const Hm = null === mm.census ? null : Cm(mm.census),
          Um = null !== mm.census && null !== this.lastGl ? Cm(mm.census, this.lastGl) : null,
          dm = null === this.lastGpuTimed ? 0 : mm.gpuTimed - this.lastGpuTimed >>> 0,
          xm = null === this.lastGpuTimed ? 0 : mm.gpuUs - this.lastGpuUs >>> 0,
          Am = dm >= Zm || xm >= Zm ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: dm,
            gpuUs: xm
          };
        return this.lastGl = Hm, this.lastGpuTimed = mm.gpuTimed, this.lastGpuUs = mm.gpuUs, {
          kind: mm.kind,
          draws: null === mm.census ? null : "drawn" === mm.kind ? (0, Pm.e)(mm.census) : 0,
          gl: Um,
          ...Am
        }
      }
    }
    class Jm {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(mm, Hm, Um) {
        if ("none" !== Hm && (this.frames++, "paced" === Hm && this.paced++, "drawn" === Hm)) {
          if (this.drawn++, this.renderUs += Um, this.renderUsMax = Math.max(this.renderUsMax, Um), null !== this.lastDrawnMs) {
            const Hm = mm - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, Hm), Hm >= 50 && this.longGaps++
          }
          this.lastDrawnMs = mm
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const mm = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, mm
      }
    }

    function um(mm) {
      return (mm / 1048576).toFixed(1)
    }

    function Tm(mm, Hm) {
      const Um = mm / Hm;
      return Um >= 10 ? `${Math.round(Um)}` : Um.toFixed(1).replace(/\.0$/, "")
    }

    function em(mm, Hm) {
      return `${(mm/Hm/1024).toFixed(1)} KiB`
    }
    const Sm = [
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
      rm = 2 ** 31;

    function gm(mm, Hm) {
      const Um = Hm.windowMs / 1e3,
        dm = [`${Math.round(Um)}s: ${mm.drawn} drawn (${(mm.drawn/Um).toFixed(1)}/s), ${mm.paced} paced, ${mm.frames-mm.drawn-mm.paced} skipped`, `gap max ${Math.round(mm.gapMaxMs)} ms, ${mm.longGaps} over 50 ms`, ...null === Hm.compiles ? [] : [Hm.compiles], `render cpu ${mm.drawn?(mm.renderUs/mm.drawn/1e3).toFixed(2):"-"} ms mean, ${(mm.renderUsMax/1e3).toFixed(1)} max`];
      null !== Hm.gpu && dm.push(`gpu ${Hm.gpu.timed?(Hm.gpu.us/Hm.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Hm.gpu.timed} timed`);
      const xm = Hm.census;
      dm.push(null === xm ? "draws none yet" : `draws ${(0,Pm.e)(xm)} (terrain ${xm.terrainOpaque}+${xm.terrainTransparent}, pack ${xm.terrainPack}, meshes ${xm.regular+xm.thin+xm.line+xm.text} (${xm.text} text, ${xm.thin} thin, ${xm.line} line), sky ${xm.earthSky+xm.skyMeshes}, particles ${xm.particles})`), null !== xm && xm.ringCopiesMax > 0 && dm.push(`frame rings ${xm.ringCopiesMax} copies max, ${xm.ringBusyWrites} busy writes so far`);
      const Am = null !== xm && null !== Hm.censusBefore ? function(mm, Hm, Um) {
        const dm = Um => Hm[Um] - mm[Um] >>> 0,
          xm = dm("glCalls");
        if (Um <= 0 || 0 === xm || xm >= rm) return null;
        let Am = xm;
        const Dm = [];
        for (const [Bm, Pm, Lm] of Sm) {
          const mm = dm(Bm),
            Hm = void 0 === Lm ? 0 : dm(Lm);
          if (Am -= mm, Am < 0 || Hm >= rm) return null;
          Dm.push(`${Pm} ${Tm(mm,Um)}${void 0===Lm?"":` of ${em(Hm,Um)}`}`)
        }
        return `gl calls ${Tm(xm,Um)} a drawn frame (${Dm.join(", ")}, other ${Tm(Am,Um)})`
      }(Hm.censusBefore, xm, mm.drawn) : null;
      null !== Am && dm.push(Am);
      const Dm = null === Hm.gpuBytesBefore ? "" : ` (${Hm.gpuBytes>=Hm.gpuBytesBefore?"+":"-"}${um(Math.abs(Hm.gpuBytes-Hm.gpuBytesBefore))})`;
      return dm.push(`gpu mem ${um(Hm.gpuBytes)} MiB${Dm}`), dm.push(`pending ${Hm.pending}`, "terrain " + (Hm.terrainDrawn ? "drawn" : "not drawn yet")), Hm.eventsUnlogged > 0 && dm.push(`${Hm.eventsUnlogged} events unlogged`), dm.join("; ")
    }
    class ym {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(mm) {
        return this.logged >= 20 || this.seen.has(mm) ? (this.unlogged++, null) : (this.seen.add(mm), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${mm}` : mm)
      }
      takeUnlogged() {
        const mm = this.unlogged;
        return this.unlogged = 0, mm
      }
    }

    function Em(mm) {
      (0, km.j)("renderlite", mm)
    }
    class Vm {
      constructor(mm) {
        this.frames = new Jm, this.slowFrames = new Xm, this.stalls = new zm, this.decodeLines = 0, this.events = new ym, this.programLines = new pm, this.compileSummary = new Nm("webgpu compiles"), this.compileTimes = new sm, this.hidden = new lm.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = mm => {
          const Hm = this.decodeLines < 20 ? function(mm) {
            var Hm;
            const Um = mm.returnedMs - mm.startMs;
            return Um < 20 && mm.width * mm.height * 4 < 1048576 ? null : `image decode ${null===mm.url?"bytes":null!==(Hm=mm.url.split("?")[0].split("/").pop())&&void 0!==Hm?Hm:mm.url} ${mm.width}x${mm.height} (${Math.round(mm.bytes/1024)} KB PNG) +${Math.round(mm.startMs)}: call ${(0,Km.e)(Um)} ms, bitmap ${(0,Km.e)(mm.resolvedMs-mm.returnedMs)} ms after`
          }(mm) : null;
          null !== Hm && (this.decodeLines++, Em(Hm))
        }, this.visibilityChanged = () => {
          const mm = performance.now();
          this.hidden.changed(mm), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(mm)
        }, this.Rb = () => {
          var mm, Hm;
          const Um = this.session,
            xm = (0, hm.h)(),
            Am = performance.now();
          var Dm;
          if (this.logLinks(Am), this.logGrid(), null === Um || Um.isStopped || !0 !== (null === xm || void 0 === xm ? void 0 : xm.isCoreRunning)) return null === (Dm = window.bloxdRenderDebug) || void 0 === Dm || delete Dm.meshMaterials, void this.restartWindow(Am);
          if (document.hidden) return;
          if (Am - this.windowStart < 2500) return;
          if (! function(mm) {
              return mm < 12 || (mm - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Lm = Um.headerWord(Bm.eb.GpuTimed),
            bm = Um.headerWord(Bm.eb.GpuFrameUs),
            am = this.sampled === Um ? {
              timed: Lm - this.gpuTimed >>> 0,
              us: bm - this.gpuUs >>> 0
            } : null,
            km = (0, Pm.i)(xm.api),
            Rm = this.sampled === Um ? this.censusAtStart : null;
          this.censusAtStart = km, this.sampled = Um, this.gpuTimed = Lm, this.gpuUs = bm;
          const lm = null !== (mm = null === (Hm = (0, Fm.ob)((0, dm.D)())) || void 0 === Hm ? void 0 : Hm.cW()) && void 0 !== mm ? mm : 0;
          Em(gm(this.frames.take(), {
            windowMs: Am - this.windowStart,
            gpu: am,
            census: km,
            censusBefore: Rm,
            gpuBytes: lm,
            gpuBytesBefore: this.gpuBytes,
            pending: Um.headerWord(Bm.eb.RenderPending),
            terrainDrawn: 0 !== (Um.headerWord(Bm.eb.LoadSteps) & Bm.vb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const Im = window.bloxdRenderDebug;
          void 0 !== (null === Im || void 0 === Im ? void 0 : Im.meshMaterials) && (Em(`mesh materials ${Im.meshMaterials}`), delete Im.meshMaterials), this.gpuBytes = lm, this.windowStart = Am
        }, this.webGpu = "webgpu" === (null === mm || void 0 === mm ? void 0 : mm.backend), Em(`${(0,Mm.b)(mm)}; client ${xm.p.client} (${xm.p.reason})`), setInterval(this.Rb, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, am.p)(this.decoded)
      }
      frame(mm, Hm, Um) {
        const dm = performance.now();
        var xm;
        this.session !== mm && (null === (xm = window.bloxdRenderDebug) || void 0 === xm || delete xm.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), mm.timesEvents = !0);
        this.session = mm;
        const Am = mm.headerWord(Bm.eb.RenderUs);
        this.frames.frame(Um.coreStartMs, Hm, "drawn" === Hm ? Am : 0);
        const Dm = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(dm).hiddenMs
          },
          Lm = this.slowFrames.frame({
            ...Um,
            coreReturnedMs: mm.coreReturnedMs,
            coreEndMs: dm,
            tickUs: mm.headerWord(Bm.eb.TickUs),
            renderUs: Am,
            ticks: mm.headerWord(Bm.eb.TicksRun),
            kind: Hm,
            netUs: mm.headerWord(Bm.eb.NetDrainUs),
            netKept: mm.headerWord(Bm.eb.NetInKept),
            netStreak: mm.headerWord(Bm.eb.NetKeptStreak),
            sendsUs: mm.headerWord(Bm.eb.RenderSendsUs),
            prepUs: mm.headerWord(Bm.eb.RenderPrepUs),
            drawUs: mm.headerWord(Bm.eb.RenderDrawUs),
            emitUs: mm.headerWord(Bm.eb.RenderEmitUs),
            eventsReadMs: mm.eventsReadMs,
            afterWalkMs: mm.afterWalkMs
          }, Dm);
        null !== Lm && Em(Lm);
        const Fm = (0, hm.h)(),
          bm = this.stalls.frame({
            ...Um,
            coreEndMs: dm,
            kind: Hm,
            census: !0 === (null === Fm || void 0 === Fm ? void 0 : Fm.isCoreRunning) ? (0, Pm.i)(Fm.api) : null,
            gpuTimed: mm.headerWord(Bm.eb.GpuTimed),
            gpuUs: mm.headerWord(Bm.eb.GpuFrameUs)
          }, Dm);
        null !== bm && Em(bm)
      }
      coreErrors(mm) {
        for (const {
            code: dm,
            detail: xm
          }
          of mm) {
          var Hm, Um;
          if (dm >= Bm.I.RenderDeviceLost && dm <= Bm.I.RenderSerialLinks) this.event(`render error ${(0,Lm.we)(dm)}${null!==(Hm=null===(Um=(0,bm.g)(dm,xm))||void 0===Um?void 0:Um.words)&&void 0!==Hm?Hm:""} (detail ${xm})`)
        }
      }
      reload(mm, Hm, Um, dm) {
        this.censusAtStart = null, this.event(`render reload: ${mm?"webgpu":"gl"} ${Um}, losses ${Hm}${void 0===dm?"":`: ${dm}`}`)
      }
      glContextLost(mm, Hm, Um) {
        const dm = null === Hm || void 0 === Hm ? void 0 : Hm.split(" "),
          xm = 3 === (null === dm || void 0 === dm ? void 0 : dm.length) ? `vertex arrays ${dm[0]}, keyed draws peak ${dm[1]} (sweep floor ${dm[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${mm?"in game":"at home"}: ${xm}, render distance ${null!==Um&&void 0!==Um?Um:"none"}`)
      }
      playable(mm) {
        Em(function(mm) {
          let {
            at: Hm,
            sinceBoundMs: Um,
            rendererBound: dm,
            shownBy: xm
          } = mm;
          return `first view playable at ${Hm} ms, ${null===Um?"player never bound":`${Math.round(Um)} ms since the player was bound`}, ${null!==xm?`by the ${xm.backstop} backstop, ${xm.cause}`:dm?"drawn whole":"no renderer"}`
        }(mm)), this.slowFrames.viewed(mm.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(mm) {
        let {
          site: Hm,
          error: Um,
          header: dm
        } = mm;
        const xm = null !== dm && 0 !== dm.lastError ? `, last error ${(0,Lm.we)(dm.lastError)} (detail ${dm.lastErrorDetail})` : "",
          Am = Um instanceof Error ? `${Um.name}: ${Um.message}` : null === Um || void 0 === Um ? "" : String(Um);
        this.event(`core stopped at ${Hm}${xm}${Am&&`: ${Am}`}`)
      }
      event(mm) {
        const Hm = this.events.admit(mm);
        null !== Hm && Em(Hm)
      }
      restartWindow(mm) {
        this.frames.restart(), this.windowStart = mm;
        const Hm = this.session,
          Um = (0, hm.h)();
        this.censusAtStart = null === Hm || Hm.isStopped || !0 !== (null === Um || void 0 === Um ? void 0 : Um.isCoreRunning) ? null : (0, Pm.i)(Um.api), null === Hm || Hm.isStopped ? this.sampled = null : (this.sampled = Hm, this.gpuTimed = Hm.headerWord(Bm.eb.GpuTimed), this.gpuUs = Hm.headerWord(Bm.eb.GpuFrameUs))
      }
      logLinks(mm) {
        const Hm = window.bloxdRenderDebug;
        for (const xm of this.programLines.failures(null === Hm || void 0 === Hm ? void 0 : Hm.linkFailures)) this.event(xm);
        for (const xm of this.programLines.linkLines(null === Hm || void 0 === Hm ? void 0 : Hm.linkLines)) Em(xm);
        const Um = this.programLines.heldAtBackstop(null === Hm || void 0 === Hm ? void 0 : Hm.heldAtBackstop);
        null !== Um && Em(Um);
        for (const xm of this.programLines.summaryLines(null === Hm || void 0 === Hm ? void 0 : Hm.links, null === Hm || void 0 === Hm ? void 0 : Hm.programUse, mm, this.hidden.totals(mm))) Em(xm);
        const dm = this.compileSummary.line(null === Hm || void 0 === Hm ? void 0 : Hm.compiles, mm);
        null !== dm && Em(dm);
        for (const xm of this.compileTimes.lines(Hm)) Em(xm);
        if (void 0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.prejoin) && Hm.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = Hm.prejoin;
          const mm = (0, Am.d)();
          Em(`prejoin ${Hm.prejoin}${null===mm?"":`; ${mm}`}`)
        }
        void 0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.underwaterPrewarm) && Hm.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Hm.underwaterPrewarm, Em(`underwater ${Hm.underwaterPrewarm}`))
      }
      logGrid() {
        var mm;
        const Hm = null === (mm = window.bloxdRenderDebug) || void 0 === mm ? void 0 : mm.gridFaces;
        this.gridLogged || void 0 === Hm || (this.gridLogged = !0, Em(`gl1 grid ${Hm}`))
      }
      logRenderer() {
        var mm, Hm;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Um = window.bloxdRenderDebug,
          dm = (0, Dm.B)(),
          xm = void 0 === (null === Um || void 0 === Um ? void 0 : Um.parallelCompile) ? "" : `; parallel compile ${Um.parallelCompile}`;
        Em(`renderer gl ${dm?`${dm.vendor} / ${dm.renderer}`:"(not read)"}; terrain fetch ${null!==(mm=null===Um||void 0===Um?void 0:Um.fetch)&&void 0!==mm?mm:"(not noted)"}${xm}`), Em(`renderer caps ${null!==(Hm=null===Um||void 0===Um?void 0:Um.caps)&&void 0!==Hm?Hm:"(not noted)"}`), (0, Am.c)(this.webGpu) && Em("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let Wm = null;

    function Om(mm) {
      return (0, Rm.c)(), Wm ??= new Vm(mm), Wm
    }
  },
  8283: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(6497);

    function xm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, dm.e)();
      if (null === mm) return "backend: none picked (no renderer build)";
      const xm = mm.adapter ? `${mm.adapter.vendor}/${mm.adapter.architecture}` : "none",
        Am = null !== (Hm = mm.featureLevel) && void 0 !== Hm ? Hm : mm.adapter ? "core" : "none",
        Dm = null === Um ? "" : `, android_compat_webgpu_v1 ${Um}`;
      return `backend ${mm.backend}: reason ${mm.reason}, source ${mm.source}, adapter ${xm}, featureLevel ${Am}${Dm}`
    }
  },
  45170: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      i: () => Am,
      k: () => Bm
    });
    var dm = Um(44727),
      xm = Um(42722);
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

    function Am(mm) {
      if (mm.queries.drawCensus() < dm.Cb.BYTES) return null;
      const Hm = mm.memoryData(mm.scratch(), dm.Cb.BYTES, 4, "the draw census");
      return null === Hm ? null : {
        terrainOpaque: dm.Cb.terrainOpaque(Hm, 0),
        terrainTransparent: dm.Cb.terrainTransparent(Hm, 0),
        terrainPack: dm.Cb.terrainPack(Hm, 0),
        earthSky: dm.Cb.earthSky(Hm, 0),
        skyMeshes: dm.Cb.skyMeshes(Hm, 0),
        regular: dm.Cb.regular(Hm, 0),
        thin: dm.Cb.thin(Hm, 0),
        line: dm.Cb.line(Hm, 0),
        text: dm.Cb.text(Hm, 0),
        particles: dm.Cb.particles(Hm, 0),
        terrainParts: dm.Cb.terrainParts(Hm, 0),
        terrainCompiling: dm.Cb.terrainCompiling(Hm, 0),
        ringCopiesMax: dm.Cb.ringCopiesMax(Hm, 0),
        ringBusyWrites: dm.Cb.ringBusyWrites(Hm, 0),
        glCalls: dm.Cb.glCalls(Hm, 0),
        glDraws: dm.Cb.glDraws(Hm, 0),
        glBufferBinds: dm.Cb.glBufferBinds(Hm, 0),
        glRangeBinds: dm.Cb.glRangeBinds(Hm, 0),
        glAttributes: dm.Cb.glAttributes(Hm, 0),
        glUniforms: dm.Cb.glUniforms(Hm, 0),
        glBufferWrites: dm.Cb.glBufferWrites(Hm, 0),
        glBufferBytes: dm.Cb.glBufferBytes(Hm, 0),
        glTextureUploads: dm.Cb.glTextureUploads(Hm, 0),
        glTextureBytes: dm.Cb.glTextureBytes(Hm, 0),
        glPrograms: dm.Cb.glPrograms(Hm, 0),
        glTextureBinds: dm.Cb.glTextureBinds(Hm, 0)
      }
    }

    function Dm(mm) {
      const {
        terrainOpaque: Hm,
        terrainTransparent: Um,
        earthSky: dm,
        skyMeshes: xm,
        regular: Am,
        thin: Dm,
        line: Bm,
        text: Pm,
        particles: Lm
      } = mm;
      return Hm + Um + dm + xm + Am + Dm + Bm + Pm + Lm
    }

    function Bm() {
      const mm = (0, xm.h)();
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.isCoreRunning) ? function(mm) {
        const Hm = Am(mm);
        if (null === Hm) return [];
        const {
          terrainOpaque: Um,
          terrainTransparent: dm,
          terrainPack: xm,
          earthSky: Bm,
          skyMeshes: Pm,
          regular: Lm,
          thin: Fm,
          line: hm,
          text: bm,
          particles: am
        } = Hm;
        return [{
          label: "Drawn",
          value: `${Dm(Hm)}`
        }, {
          label: "Terrain",
          value: `${Um} opaque / ${dm} transparent (${xm} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Lm} / ${Fm}`
        }, {
          label: "Text / Lines",
          value: `${bm} / ${hm}`
        }, {
          label: "Sky / Particles",
          value: `${Bm+Pm} / ${am}`
        }]
      }(mm.api) : []
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);