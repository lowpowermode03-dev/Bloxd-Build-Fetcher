export const id = 68;
export const ids = [68];
export const modules = {
  55902: (mm, xm, Qm) => {
    Qm.d(xm, {
      startRenderLite: () => qm
    });
    var am = Qm(4168),
      Xm = Qm(2552),
      Om = Qm(6548),
      nm = Qm(785),
      gm = Qm(8532),
      Ym = Qm(44772),
      cm = Qm(8528),
      Km = Qm(42137),
      ym = Qm(42310),
      em = Qm(42251),
      Fm = Qm(44638),
      bm = Qm(2338);
    var Vm = Qm(7614),
      Dm = Qm(44652);
    const um = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Pm {
      constructor(mm) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = mm
      }
      line(mm, xm) {
        const Qm = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === mm || mm === this.noted || xm - this.atMs < Qm ? null : (this.noted = mm, this.lines++, this.atMs = xm, `${this.label}: ${mm}`)
      }
    }
    class tm {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(mm) {
        const xm = null === mm || void 0 === mm ? void 0 : mm.compilesRunning;
        if (void 0 === mm || void 0 === xm) return [];
        const Qm = xm === this.running && xm !== this.runningLogged && !xm.startsWith("running 0;");
        this.running = xm;
        const am = [];
        let Xm = "";
        const Om = mm => {
          "" !== Xm && this.text(`${Xm} ${mm}`, xm).length > 350 && (am.push(this.logged(Xm, xm)), Xm = ""), Xm += "" === Xm ? mm : ` ${mm}`
        };
        let nm = 0,
          gm = 0,
          Ym = 0;
        for (let ym = mm[`compileTime${this.entriesLogged}`]; void 0 !== ym; ym = mm[`compileTime${this.entriesLogged}`]) {
          var cm, Km;
          this.entriesLogged++;
          const mm = /:(\d+)(-\S+)?$/.exec(ym),
            xm = Number(null !== (cm = null === mm || void 0 === mm ? void 0 : mm[1]) && void 0 !== cm ? cm : 1 / 0),
            Qm = null !== (Km = null === mm || void 0 === mm ? void 0 : mm[2]) && void 0 !== Km ? Km : "";
          xm >= 250 || Qm.endsWith("-failed") ? Om(ym) : (nm++, "-blocking" === Qm && (gm++, Ym += xm))
        }
        return nm > 0 && Om(`+${nm} under 250 ms${gm>0?`, ${gm} blocking ${Ym} ms`:""}`), "" !== Xm ? am.push(this.logged(Xm, xm)) : Qm && this.stuckLines < 20 && (this.stuckLines++, am.push(this.logged("none ended", xm))), am
      }
      soFar(mm) {
        var xm, Qm;
        const am = null === mm || void 0 === mm ? void 0 : mm.compilesRunning;
        if (void 0 === am) return null;
        return `compiles running ${null!==(xm=null===(Qm=/^running (\d+)/.exec(am))||void 0===Qm?void 0:Qm[1])&&void 0!==xm?xm:"?"}${am.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(mm, xm) {
        return `webgpu compile times ${this.linesLogged+1}: ${mm}; ${xm}`
      }
      logged(mm, xm) {
        const Qm = this.text(mm, xm);
        return this.linesLogged++, this.runningLogged = xm, Qm
      }
    }
    class Jm {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Pm("gl links"), this.programUse = new Pm("gl programs")
      }
      linkLines(mm) {
        if (!mm) return [];
        const [xm, ...Qm] = mm.split("\n"), am = Number(xm), Xm = am - this.linkLinesLogged, Om = Qm.slice(Math.max(0, -Xm));
        return this.linkLinesLogged = am + Qm.length, Xm > 0 ? [`gl link lines: ${Xm} not logged`, ...Om] : Om
      }
      failures(mm) {
        const xm = mm ? mm.split(" ") : [],
          Qm = xm.slice(this.failuresLogged).map((mm => {
            var xm;
            const [Qm, am] = mm.split(":"), Xm = null !== (xm = um.get(Qm.slice(-1))) && void 0 !== xm ? xm : "";
            return `gl link failed: program row ${parseInt(Qm)}${Xm}, read ${am} ms after issue`
          }));
        return this.failuresLogged = xm.length, Qm
      }
      heldAtBackstop(mm) {
        return this.heldLogged || void 0 === mm ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${mm}`)
      }
      summaryLines(mm, xm, Qm, am) {
        const Xm = this.links.line(mm, Qm);
        return [Xm && `${Xm}; tab ${(0,Dm.g)(am)}`, this.programUse.line(xm, Qm)].filter((mm => null !== mm))
      }
    }
    var Am = Qm(8273),
      Zm = Qm(13624);
    class km {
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
        const xm = this.lastEndMs >= 0 ? mm.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = mm.coreEndMs, this.afterVisibility = !1, xm
      }
    }

    function om(mm, xm) {
      return "first" === mm ? "the first frame" : "visibility" === mm ? "the first frame since the tab was hidden or shown" : "nested" === mm ? "inside another frame's call" : `${(0,Zm.e)(mm)} ms since the last frame's call${xm>0?` (${xm} animation frames skipped)`:""}`
    }
    class Sm {
      constructor(mm, xm) {
        this.max = mm, this.unlogged = xm, this.used = 0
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
    class Tm {
      constructor() {
        this.firstMs = -1, this.gap = new km, this.lines = new Sm(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new Sm(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(mm, xm) {
        this.viewMs < 0 && (this.viewMs = mm, this.hiddenAtViewMs = xm)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(mm, xm) {
        this.firstMs < 0 && (this.firstMs = mm.enteredMs, this.hiddenAtFirstMs = xm.hiddenMs);
        const Qm = this.gap.frame(mm);
        if (xm.hidden || mm.coreEndMs - mm.enteredMs < 100 && ("number" !== typeof Qm || Qm < 150)) return null;
        const am = this.viewMs >= 0 && mm.enteredMs >= this.viewMs ? mm.enteredMs - this.viewMs : null;
        if (null !== am && am - (xm.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(rm(mm, Qm, am)) : null;
        return mm.enteredMs - this.firstMs - (xm.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(rm(mm, Qm, am))
      }
    }

    function rm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const am = mm.coreReturnedMs - mm.coreStartMs,
        Xm = mm.tickUs / 1e3,
        Om = mm.renderUs / 1e3,
        nm = null === Qm ? "" : `, view +${Math.round(Qm)}`;
      return `slow frame +${Math.round(mm.enteredMs)} (${function(mm){switch(mm.caller){case"animationFrame":return mm.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(mm)}, ${mm.kind}${nm}): ${om(xm,mm.skippedAnimationFrames)}; feeds ${(0,Zm.e)(mm.coreStartMs-mm.enteredMs)} ms, core ${(0,Zm.e)(am)} ms (before ticks ${(0,Zm.e)(Math.max(0,am-Xm-Om))}, ${mm.ticks} ticks ${(0,Zm.e)(Xm)}, render ${(0,Zm.e)(Om)}), events ${(0,Zm.e)(mm.coreEndMs-mm.coreReturnedMs)} ms; net ${(0,Zm.e)(mm.netUs/1e3)} ms, kept ${mm.netKept} B, streak ${mm.netStreak}${mm.netAll?", read all":""}` + function(mm) {
        if (0 === mm.renderUs) return "";
        const xm = Math.max(0, mm.renderUs - mm.sendsUs - mm.prepUs - mm.drawUs - mm.emitUs);
        return `; render split: sends ${(0,Zm.e)(mm.sendsUs/1e3)}, prep ${(0,Zm.e)(mm.prepUs/1e3)}, gl ${(0,Zm.e)(mm.drawUs/1e3)}, emit ${(0,Zm.e)(mm.emitUs/1e3)}, other ${(0,Zm.e)(xm/1e3)}`
      }(mm) + function(mm) {
        if (0 === mm.eventsReadMs) return "";
        const xm = 0 === mm.afterWalkMs ? mm.coreEndMs : mm.afterWalkMs,
          Qm = mm.eventsReadMs - mm.coreReturnedMs;
        return `; events split: read ${(0,Zm.e)(Qm)}, walk ${(0,Zm.e)(xm-mm.eventsReadMs)}, after ${(0,Zm.e)(mm.coreEndMs-xm)}`
      }(mm)
    }
    const dm = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      sm = 2 ** 31;

    function Gm(mm, xm) {
      const Qm = {};
      for (const am of dm) {
        if (void 0 === xm) {
          Qm[am] = mm[am];
          continue
        }
        const Xm = mm[am] - xm[am] >>> 0;
        if (Xm >= sm) return null;
        Qm[am] = Xm
      }
      return Qm
    }

    function fm(mm) {
      return `${Math.round(mm/1024)} KB`
    }

    function hm(mm) {
      const xm = null === mm.draws ? "draws unread" : `${mm.draws} draws`;
      if (null === mm.gl) return `${mm.kind} ${xm}, GL counts unread`;
      const Qm = mm.gl;
      return 0 === Qm.glCalls && null !== mm.draws && mm.draws > 0 ? `${mm.kind} ${xm}` : `${mm.kind} ${xm}, ${Qm.glCalls} GL calls, ${Qm.glBufferWrites} buffer writes ${fm(Qm.glBufferBytes)}, ${Qm.glTextureUploads} texture uploads ${fm(Qm.glTextureBytes)}, ${Qm.glPrograms} program switches`
    }
    class Um {
      constructor() {
        this.gap = new km, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(mm, xm) {
        const Qm = this.work(mm),
          am = this.gap.frame(mm);
        this.framesSeen = !0;
        let Xm = null;
        return ("number" === typeof am && am >= 1e3 || mm.coreEndMs - mm.enteredMs >= 1e3) && !xm.hidden && this.lines < 10 && (this.lines++, Xm = function(mm, xm, Qm, am) {
          const Xm = om(xm, mm.skippedAnimationFrames),
            Om = 0 === Qm.length ? "no frames before it seen" : Qm.map(hm).join(" | ");
          return `stalled frame +${Math.round(mm.enteredMs)} (${mm.kind}): ${Xm}, call ${(0,Zm.e)(mm.coreEndMs-mm.enteredMs)} ms; the ${Qm.length} frames before, oldest first: ${Om}; itself: ${hm(am)}; ${function(mm){let xm=0,Qm=0;for(const am of mm)xm+=am.gpuTimed,Qm+=am.gpuUs;return 0===xm?"gpu timer read none back":`gpu timer read ${xm} back, mean ${(0,Zm.e)(Qm/xm/1e3)} ms`}([...Qm,am])}`
        }(mm, am, this.before, Qm), 10 === this.lines && (Xm += "; later stalled frames unlogged")), this.before.push(Qm), this.before.length > 4 && this.before.shift(), Xm
      }
      work(mm) {
        const xm = null === mm.census ? null : Gm(mm.census),
          Qm = null !== mm.census && null !== this.lastGl ? Gm(mm.census, this.lastGl) : null,
          am = null === this.lastGpuTimed ? 0 : mm.gpuTimed - this.lastGpuTimed >>> 0,
          Xm = null === this.lastGpuTimed ? 0 : mm.gpuUs - this.lastGpuUs >>> 0,
          Om = am >= sm || Xm >= sm ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: am,
            gpuUs: Xm
          };
        return this.lastGl = xm, this.lastGpuTimed = mm.gpuTimed, this.lastGpuUs = mm.gpuUs, {
          kind: mm.kind,
          draws: null === mm.census ? null : "drawn" === mm.kind ? (0, Ym.e)(mm.census) : 0,
          gl: Qm,
          ...Om
        }
      }
    }
    class Nm {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(mm, xm, Qm) {
        if ("none" !== xm && (this.frames++, "paced" === xm && this.paced++, "drawn" === xm)) {
          if (this.drawn++, this.renderUs += Qm, this.renderUsMax = Math.max(this.renderUsMax, Qm), null !== this.lastDrawnMs) {
            const xm = mm - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, xm), xm >= 50 && this.longGaps++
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

    function wm(mm) {
      return (mm / 1048576).toFixed(1)
    }

    function Im(mm, xm) {
      const Qm = mm / xm;
      return Qm >= 10 ? `${Math.round(Qm)}` : Qm.toFixed(1).replace(/\.0$/, "")
    }

    function Em(mm, xm) {
      return `${(mm/xm/1024).toFixed(1)} KiB`
    }
    const Bm = [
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
      pm = 2 ** 31;

    function lm(mm, xm) {
      const Qm = xm.windowMs / 1e3,
        am = [`${Math.round(Qm)}s: ${mm.drawn} drawn (${(mm.drawn/Qm).toFixed(1)}/s), ${mm.paced} paced, ${mm.frames-mm.drawn-mm.paced} skipped`, `gap max ${Math.round(mm.gapMaxMs)} ms, ${mm.longGaps} over 50 ms`, ...null === xm.compiles ? [] : [xm.compiles], `render cpu ${mm.drawn?(mm.renderUs/mm.drawn/1e3).toFixed(2):"-"} ms mean, ${(mm.renderUsMax/1e3).toFixed(1)} max`];
      null !== xm.gpu && am.push(`gpu ${xm.gpu.timed?(xm.gpu.us/xm.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${xm.gpu.timed} timed`);
      const Xm = xm.census;
      am.push(null === Xm ? "draws none yet" : `draws ${(0,Ym.e)(Xm)} (terrain ${Xm.terrainOpaque}+${Xm.terrainTransparent}, pack ${Xm.terrainPack}, meshes ${Xm.regular+Xm.thin+Xm.line+Xm.text} (${Xm.text} text, ${Xm.thin} thin, ${Xm.line} line), sky ${Xm.earthSky+Xm.skyMeshes}, particles ${Xm.particles})`), null !== Xm && Xm.ringCopiesMax > 0 && am.push(`frame rings ${Xm.ringCopiesMax} copies max, ${Xm.ringBusyWrites} busy writes so far`);
      const Om = null !== Xm && null !== xm.censusBefore ? function(mm, xm, Qm) {
        const am = Qm => xm[Qm] - mm[Qm] >>> 0,
          Xm = am("glCalls");
        if (Qm <= 0 || 0 === Xm || Xm >= pm) return null;
        let Om = Xm;
        const nm = [];
        for (const [gm, Ym, cm] of Bm) {
          const mm = am(gm),
            xm = void 0 === cm ? 0 : am(cm);
          if (Om -= mm, Om < 0 || xm >= pm) return null;
          nm.push(`${Ym} ${Im(mm,Qm)}${void 0===cm?"":` of ${Em(xm,Qm)}`}`)
        }
        return `gl calls ${Im(Xm,Qm)} a drawn frame (${nm.join(", ")}, other ${Im(Om,Qm)})`
      }(xm.censusBefore, Xm, mm.drawn) : null;
      null !== Om && am.push(Om);
      const nm = null === xm.gpuBytesBefore ? "" : ` (${xm.gpuBytes>=xm.gpuBytesBefore?"+":"-"}${wm(Math.abs(xm.gpuBytes-xm.gpuBytesBefore))})`;
      return am.push(`gpu mem ${wm(xm.gpuBytes)} MiB${nm}`), am.push(`pending ${xm.pending}`, "terrain " + (xm.terrainDrawn ? "drawn" : "not drawn yet")), xm.eventsUnlogged > 0 && am.push(`${xm.eventsUnlogged} events unlogged`), am.join("; ")
    }
    class Mm {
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

    function im(mm) {
      (0, bm.j)("renderlite", mm)
    }
    class Wm {
      constructor(mm) {
        this.frames = new Nm, this.slowFrames = new Tm, this.stalls = new Um, this.decodeLines = 0, this.events = new Mm, this.programLines = new Jm, this.compileSummary = new Pm("webgpu compiles"), this.compileTimes = new tm, this.hidden = new Dm.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = mm => {
          const xm = this.decodeLines < 20 ? function(mm) {
            var xm;
            const Qm = mm.returnedMs - mm.startMs;
            return Qm < 20 && mm.width * mm.height * 4 < 1048576 ? null : `image decode ${null===mm.url?"bytes":null!==(xm=mm.url.split("?")[0].split("/").pop())&&void 0!==xm?xm:mm.url} ${mm.width}x${mm.height} (${Math.round(mm.bytes/1024)} KB PNG) +${Math.round(mm.startMs)}: call ${(0,Zm.e)(Qm)} ms, bitmap ${(0,Zm.e)(mm.resolvedMs-mm.returnedMs)} ms after`
          }(mm) : null;
          null !== xm && (this.decodeLines++, im(xm))
        }, this.visibilityChanged = () => {
          const mm = performance.now();
          this.hidden.changed(mm), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(mm)
        }, this.Py = () => {
          var mm, xm;
          const Qm = this.session,
            Xm = (0, ym.g)(),
            Om = performance.now();
          var nm;
          if (this.logLinks(Om), this.logGrid(), null === Qm || Qm.isStopped || !0 !== (null === Xm || void 0 === Xm ? void 0 : Xm.isCoreRunning)) return null === (nm = window.bloxdRenderDebug) || void 0 === nm || delete nm.meshMaterials, void this.restartWindow(Om);
          if (document.hidden) return;
          if (Om - this.windowStart < 2500) return;
          if (! function(mm) {
              return mm < 12 || (mm - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const cm = Qm.headerWord(gm.gb.GpuTimed),
            em = Qm.headerWord(gm.gb.GpuFrameUs),
            Fm = this.sampled === Qm ? {
              timed: cm - this.gpuTimed >>> 0,
              us: em - this.gpuUs >>> 0
            } : null,
            bm = (0, Ym.g)(Xm.api),
            Vm = this.sampled === Qm ? this.censusAtStart : null;
          this.censusAtStart = bm, this.sampled = Qm, this.gpuTimed = cm, this.gpuUs = em;
          const Dm = null !== (mm = null === (xm = (0, Km.ib)((0, am.A)())) || void 0 === xm ? void 0 : xm.Ip()) && void 0 !== mm ? mm : 0;
          im(lm(this.frames.take(), {
            windowMs: Om - this.windowStart,
            gpu: Fm,
            census: bm,
            censusBefore: Vm,
            gpuBytes: Dm,
            gpuBytesBefore: this.gpuBytes,
            pending: Qm.headerWord(gm.gb.RenderPending),
            terrainDrawn: 0 !== (Qm.headerWord(gm.gb.LoadSteps) & gm.wb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const um = window.bloxdRenderDebug;
          void 0 !== (null === um || void 0 === um ? void 0 : um.meshMaterials) && (im(`mesh materials ${um.meshMaterials}`), delete um.meshMaterials), this.gpuBytes = Dm, this.windowStart = Om
        }, this.webGpu = "webgpu" === (null === mm || void 0 === mm ? void 0 : mm.backend), im(`${(0,Am.d)(mm)}; client ${Xm.o.client} (${Xm.o.reason})`), setInterval(this.Py, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Fm.n)(this.decoded)
      }
      frame(mm, xm, Qm) {
        const am = performance.now();
        var Xm;
        this.session !== mm && (null === (Xm = window.bloxdRenderDebug) || void 0 === Xm || delete Xm.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), mm.timesEvents = !0);
        this.session = mm;
        const Om = mm.headerWord(gm.gb.RenderUs);
        this.frames.frame(Qm.coreStartMs, xm, "drawn" === xm ? Om : 0);
        const nm = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(am).hiddenMs
          },
          cm = this.slowFrames.frame({
            ...Qm,
            coreReturnedMs: mm.coreReturnedMs,
            coreEndMs: am,
            tickUs: mm.headerWord(gm.gb.TickUs),
            renderUs: Om,
            ticks: mm.headerWord(gm.gb.TicksRun),
            kind: xm,
            netUs: mm.headerWord(gm.gb.NetDrainUs),
            netKept: mm.headerWord(gm.gb.NetInKept),
            netStreak: mm.headerWord(gm.gb.NetKeptStreak),
            sendsUs: mm.headerWord(gm.gb.RenderSendsUs),
            prepUs: mm.headerWord(gm.gb.RenderPrepUs),
            drawUs: mm.headerWord(gm.gb.RenderDrawUs),
            emitUs: mm.headerWord(gm.gb.RenderEmitUs),
            eventsReadMs: mm.eventsReadMs,
            afterWalkMs: mm.afterWalkMs
          }, nm);
        null !== cm && im(cm);
        const Km = (0, ym.g)(),
          em = this.stalls.frame({
            ...Qm,
            coreEndMs: am,
            kind: xm,
            census: !0 === (null === Km || void 0 === Km ? void 0 : Km.isCoreRunning) ? (0, Ym.g)(Km.api) : null,
            gpuTimed: mm.headerWord(gm.gb.GpuTimed),
            gpuUs: mm.headerWord(gm.gb.GpuFrameUs)
          }, nm);
        null !== em && im(em)
      }
      coreErrors(mm) {
        for (const {
            code: am,
            detail: Xm
          }
          of mm) {
          var xm, Qm;
          if (am >= gm.I.RenderDeviceLost && am <= gm.I.RenderSerialLinks) this.event(`render error ${(0,cm.ne)(am)}${null!==(xm=null===(Qm=(0,em.h)(am,Xm))||void 0===Qm?void 0:Qm.words)&&void 0!==xm?xm:""} (detail ${Xm})`)
        }
      }
      reload(mm, xm, Qm, am) {
        this.censusAtStart = null, this.event(`render reload: ${mm?"webgpu":"gl"} ${Qm}, losses ${xm}${void 0===am?"":`: ${am}`}`)
      }
      glContextLost(mm, xm, Qm) {
        const am = null === xm || void 0 === xm ? void 0 : xm.split(" "),
          Xm = 3 === (null === am || void 0 === am ? void 0 : am.length) ? `vertex arrays ${am[0]}, keyed draws peak ${am[1]} (sweep floor ${am[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${mm?"in game":"at home"}: ${Xm}, render distance ${null!==Qm&&void 0!==Qm?Qm:"none"}`)
      }
      playable(mm) {
        im(function(mm) {
          let {
            at: xm,
            sinceBoundMs: Qm,
            rendererBound: am,
            shownBy: Xm
          } = mm;
          return `first view playable at ${xm} ms, ${null===Qm?"player never bound":`${Math.round(Qm)} ms since the player was bound`}, ${null!==Xm?`by the ${Xm.backstop} backstop, ${Xm.cause}`:am?"drawn whole":"no renderer"}`
        }(mm)), this.slowFrames.viewed(mm.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(mm) {
        let {
          site: xm,
          error: Qm,
          header: am
        } = mm;
        const Xm = null !== am && 0 !== am.lastError ? `, last error ${(0,cm.ne)(am.lastError)} (detail ${am.lastErrorDetail})` : "",
          Om = Qm instanceof Error ? `${Qm.name}: ${Qm.message}` : null === Qm || void 0 === Qm ? "" : String(Qm);
        this.event(`core stopped at ${xm}${Xm}${Om&&`: ${Om}`}`)
      }
      event(mm) {
        const xm = this.events.admit(mm);
        null !== xm && im(xm)
      }
      restartWindow(mm) {
        this.frames.restart(), this.windowStart = mm;
        const xm = this.session,
          Qm = (0, ym.g)();
        this.censusAtStart = null === xm || xm.isStopped || !0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.isCoreRunning) ? null : (0, Ym.g)(Qm.api), null === xm || xm.isStopped ? this.sampled = null : (this.sampled = xm, this.gpuTimed = xm.headerWord(gm.gb.GpuTimed), this.gpuUs = xm.headerWord(gm.gb.GpuFrameUs))
      }
      logLinks(mm) {
        const xm = window.bloxdRenderDebug;
        for (const Xm of this.programLines.failures(null === xm || void 0 === xm ? void 0 : xm.linkFailures)) this.event(Xm);
        for (const Xm of this.programLines.linkLines(null === xm || void 0 === xm ? void 0 : xm.linkLines)) im(Xm);
        const Qm = this.programLines.heldAtBackstop(null === xm || void 0 === xm ? void 0 : xm.heldAtBackstop);
        null !== Qm && im(Qm);
        for (const Xm of this.programLines.summaryLines(null === xm || void 0 === xm ? void 0 : xm.links, null === xm || void 0 === xm ? void 0 : xm.programUse, mm, this.hidden.totals(mm))) im(Xm);
        const am = this.compileSummary.line(null === xm || void 0 === xm ? void 0 : xm.compiles, mm);
        null !== am && im(am);
        for (const Xm of this.compileTimes.lines(xm)) im(Xm);
        if (void 0 !== (null === xm || void 0 === xm ? void 0 : xm.prejoin) && xm.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = xm.prejoin;
          const mm = (0, Om.g)();
          im(`prejoin ${xm.prejoin}${null===mm?"":`; ${mm}`}`)
        }
        void 0 !== (null === xm || void 0 === xm ? void 0 : xm.underwaterPrewarm) && xm.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = xm.underwaterPrewarm, im(`underwater ${xm.underwaterPrewarm}`))
      }
      logGrid() {
        var mm;
        const xm = null === (mm = window.bloxdRenderDebug) || void 0 === mm ? void 0 : mm.gridFaces;
        this.gridLogged || void 0 === xm || (this.gridLogged = !0, im(`gl1 grid ${xm}`))
      }
      logRenderer() {
        var mm, xm;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Qm = window.bloxdRenderDebug,
          am = (0, nm.v)(),
          Xm = void 0 === (null === Qm || void 0 === Qm ? void 0 : Qm.parallelCompile) ? "" : `; parallel compile ${Qm.parallelCompile}`;
        im(`renderer gl ${am?`${am.vendor} / ${am.renderer}`:"(not read)"}; terrain fetch ${null!==(mm=null===Qm||void 0===Qm?void 0:Qm.fetch)&&void 0!==mm?mm:"(not noted)"}${Xm}`), im(`renderer caps ${null!==(xm=null===Qm||void 0===Qm?void 0:Qm.caps)&&void 0!==xm?xm:"(not noted)"}`), (0, Om.c)(this.webGpu) && im("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let jm = null;

    function qm(mm) {
      return (0, Vm.f)(), jm ??= new Wm(mm), jm
    }
  },
  8273: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(6586);

    function Xm(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, am.h)();
      if (null === mm) return "backend: none picked (no renderer build)";
      const Xm = mm.adapter ? `${mm.adapter.vendor}/${mm.adapter.architecture}` : "none",
        Om = null !== (xm = mm.featureLevel) && void 0 !== xm ? xm : mm.adapter ? "core" : "none",
        nm = null === Qm ? "" : `, android_compat_webgpu_v1 ${Qm}`;
      return `backend ${mm.backend}: reason ${mm.reason}, source ${mm.source}, adapter ${Xm}, featureLevel ${Om}${nm}`
    }
  },
  44772: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => Om,
      i: () => gm
    });
    var am = Qm(44376),
      Xm = Qm(42310);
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

    function Om(mm) {
      if (mm.queries.drawCensus() < am.Ib.BYTES) return null;
      const xm = mm.memoryData(mm.scratch(), am.Ib.BYTES, 4, "the draw census");
      return null === xm ? null : {
        terrainOpaque: am.Ib.terrainOpaque(xm, 0),
        terrainTransparent: am.Ib.terrainTransparent(xm, 0),
        terrainPack: am.Ib.terrainPack(xm, 0),
        earthSky: am.Ib.earthSky(xm, 0),
        skyMeshes: am.Ib.skyMeshes(xm, 0),
        regular: am.Ib.regular(xm, 0),
        thin: am.Ib.thin(xm, 0),
        line: am.Ib.line(xm, 0),
        text: am.Ib.text(xm, 0),
        particles: am.Ib.particles(xm, 0),
        terrainParts: am.Ib.terrainParts(xm, 0),
        terrainCompiling: am.Ib.terrainCompiling(xm, 0),
        ringCopiesMax: am.Ib.ringCopiesMax(xm, 0),
        ringBusyWrites: am.Ib.ringBusyWrites(xm, 0),
        glCalls: am.Ib.glCalls(xm, 0),
        glDraws: am.Ib.glDraws(xm, 0),
        glBufferBinds: am.Ib.glBufferBinds(xm, 0),
        glRangeBinds: am.Ib.glRangeBinds(xm, 0),
        glAttributes: am.Ib.glAttributes(xm, 0),
        glUniforms: am.Ib.glUniforms(xm, 0),
        glBufferWrites: am.Ib.glBufferWrites(xm, 0),
        glBufferBytes: am.Ib.glBufferBytes(xm, 0),
        glTextureUploads: am.Ib.glTextureUploads(xm, 0),
        glTextureBytes: am.Ib.glTextureBytes(xm, 0),
        glPrograms: am.Ib.glPrograms(xm, 0),
        glTextureBinds: am.Ib.glTextureBinds(xm, 0)
      }
    }

    function nm(mm) {
      const {
        terrainOpaque: xm,
        terrainTransparent: Qm,
        earthSky: am,
        skyMeshes: Xm,
        regular: Om,
        thin: nm,
        line: gm,
        text: Ym,
        particles: cm
      } = mm;
      return xm + Qm + am + Xm + Om + nm + gm + Ym + cm
    }

    function gm() {
      const mm = (0, Xm.g)();
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.isCoreRunning) ? function(mm) {
        const xm = Om(mm);
        if (null === xm) return [];
        const {
          terrainOpaque: Qm,
          terrainTransparent: am,
          terrainPack: Xm,
          earthSky: gm,
          skyMeshes: Ym,
          regular: cm,
          thin: Km,
          line: ym,
          text: em,
          particles: Fm
        } = xm;
        return [{
          label: "Drawn",
          value: `${nm(xm)}`
        }, {
          label: "Terrain",
          value: `${Qm} opaque / ${am} transparent (${Xm} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${cm} / ${Km}`
        }, {
          label: "Text / Lines",
          value: `${em} / ${ym}`
        }, {
          label: "Sky / Particles",
          value: `${gm+Ym} / ${Fm}`
        }]
      }(mm.api) : []
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);