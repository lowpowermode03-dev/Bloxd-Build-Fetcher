export const id = 67;
export const ids = [67];
export const modules = {
  55517: (ii, ui, Ui) => {
    Ui.d(ui, {
      startRenderLite: () => bi
    });
    var ei = Ui(3390),
      Ri = Ui(2456),
      Wi = Ui(6197),
      mi = Ui(806),
      li = Ui(8128),
      Gi = Ui(44311),
      Ii = Ui(8120),
      vi = Ui(41759),
      Si = Ui(41913),
      Pi = Ui(41867),
      Di = Ui(44184),
      Zi = Ui(1653);
    var Xi = Ui(7254),
      Qi = Ui(55520);
    const zi = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Yi {
      constructor(ii) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ii
      }
      line(ii, ui) {
        const Ui = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ii || ii === this.noted || ui - this.atMs < Ui ? null : (this.noted = ii, this.lines++, this.atMs = ui, `${this.label}: ${ii}`)
      }
    }
    class di {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Yi("gl links"), this.programUse = new Yi("gl programs")
      }
      linkLines(ii) {
        if (!ii) return [];
        const [ui, ...Ui] = ii.split("\n"), ei = Number(ui), Ri = ei - this.linkLinesLogged, Wi = Ui.slice(Math.max(0, -Ri));
        return this.linkLinesLogged = ei + Ui.length, Ri > 0 ? [`gl link lines: ${Ri} not logged`, ...Wi] : Wi
      }
      failures(ii) {
        const ui = ii ? ii.split(" ") : [],
          Ui = ui.slice(this.failuresLogged).map((ii => {
            var ui;
            const [Ui, ei] = ii.split(":"), Ri = null !== (ui = zi.get(Ui.slice(-1))) && void 0 !== ui ? ui : "";
            return `gl link failed: program row ${parseInt(Ui)}${Ri}, read ${ei} ms after issue`
          }));
        return this.failuresLogged = ui.length, Ui
      }
      heldAtBackstop(ii) {
        return this.heldLogged || void 0 === ii ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ii}`)
      }
      summaryLines(ii, ui, Ui, ei) {
        const Ri = this.links.line(ii, Ui);
        return [Ri && `${Ri}; tab ${(0,Qi.h)(ei)}`, this.programUse.line(ui, Ui)].filter((ii => null !== ii))
      }
    }
    var si = Ui(7863),
      Oi = Ui(13335);
    class ti {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(ii) {
        this.lastEndMs = -1, this.afterVisibility = ii
      }
      frame(ii) {
        if (ii.nested) return "nested";
        const ui = this.lastEndMs >= 0 ? ii.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = ii.coreEndMs, this.afterVisibility = !1, ui
      }
    }

    function Ti(ii, ui) {
      return "first" === ii ? "the first frame" : "visibility" === ii ? "the first frame since the tab was hidden or shown" : "nested" === ii ? "inside another frame's call" : `${(0,Oi.e)(ii)} ms since the last frame's call${ui>0?` (${ui} animation frames skipped)`:""}`
    }
    class qi {
      constructor(ii, ui) {
        this.max = ii, this.unlogged = ui, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(ii) {
        return this.used++, this.used === this.max ? `${ii}; ${this.unlogged}` : ii
      }
    }
    class gi {
      constructor() {
        this.firstMs = -1, this.gap = new ti, this.lines = new qi(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new qi(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(ii, ui) {
        this.viewMs < 0 && (this.viewMs = ii, this.hiddenAtViewMs = ui)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(ii, ui) {
        this.firstMs < 0 && (this.firstMs = ii.enteredMs, this.hiddenAtFirstMs = ui.hiddenMs);
        const Ui = this.gap.frame(ii);
        if (ui.hidden || ii.coreEndMs - ii.enteredMs < 100 && ("number" !== typeof Ui || Ui < 150)) return null;
        const ei = this.viewMs >= 0 && ii.enteredMs >= this.viewMs ? ii.enteredMs - this.viewMs : null;
        if (null !== ei && ei - (ui.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(ri(ii, Ui, ei)) : null;
        return ii.enteredMs - this.firstMs - (ui.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(ri(ii, Ui, ei))
      }
    }

    function ri(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ei = ii.coreReturnedMs - ii.coreStartMs,
        Ri = ii.tickUs / 1e3,
        Wi = ii.renderUs / 1e3,
        mi = null === Ui ? "" : `, view +${Math.round(Ui)}`;
      return `slow frame +${Math.round(ii.enteredMs)} (${function(ii){switch(ii.caller){case"animationFrame":return ii.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ii)}, ${ii.kind}${mi}): ${Ti(ui,ii.skippedAnimationFrames)}; feeds ${(0,Oi.e)(ii.coreStartMs-ii.enteredMs)} ms, core ${(0,Oi.e)(ei)} ms (before ticks ${(0,Oi.e)(Math.max(0,ei-Ri-Wi))}, ${ii.ticks} ticks ${(0,Oi.e)(Ri)}, render ${(0,Oi.e)(Wi)}), events ${(0,Oi.e)(ii.coreEndMs-ii.coreReturnedMs)} ms; net ${(0,Oi.e)(ii.netUs/1e3)} ms, kept ${ii.netKept} B, streak ${ii.netStreak}${ii.netAll?", read all":""}` + function(ii) {
        if (0 === ii.renderUs) return "";
        const ui = Math.max(0, ii.renderUs - ii.sendsUs - ii.prepUs - ii.drawUs - ii.emitUs);
        return `; render split: sends ${(0,Oi.e)(ii.sendsUs/1e3)}, prep ${(0,Oi.e)(ii.prepUs/1e3)}, gl ${(0,Oi.e)(ii.drawUs/1e3)}, emit ${(0,Oi.e)(ii.emitUs/1e3)}, other ${(0,Oi.e)(ui/1e3)}`
      }(ii) + function(ii) {
        if (0 === ii.eventsReadMs) return "";
        const ui = 0 === ii.afterWalkMs ? ii.coreEndMs : ii.afterWalkMs,
          Ui = ii.eventsReadMs - ii.coreReturnedMs;
        return `; events split: read ${(0,Oi.e)(Ui)}, walk ${(0,Oi.e)(ui-ii.eventsReadMs)}, after ${(0,Oi.e)(ii.coreEndMs-ui)}`
      }(ii)
    }
    const ki = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      ji = 2 ** 31;

    function ni(ii, ui) {
      const Ui = {};
      for (const ei of ki) {
        if (void 0 === ui) {
          Ui[ei] = ii[ei];
          continue
        }
        const Ri = ii[ei] - ui[ei] >>> 0;
        if (Ri >= ji) return null;
        Ui[ei] = Ri
      }
      return Ui
    }

    function Vi(ii) {
      return `${Math.round(ii/1024)} KB`
    }

    function Hi(ii) {
      const ui = null === ii.draws ? "draws unread" : `${ii.draws} draws`;
      if (null === ii.gl) return `${ii.kind} ${ui}, GL counts unread`;
      const Ui = ii.gl;
      return 0 === Ui.glCalls && null !== ii.draws && ii.draws > 0 ? `${ii.kind} ${ui}` : `${ii.kind} ${ui}, ${Ui.glCalls} GL calls, ${Ui.glBufferWrites} buffer writes ${Vi(Ui.glBufferBytes)}, ${Ui.glTextureUploads} texture uploads ${Vi(Ui.glTextureBytes)}, ${Ui.glPrograms} program switches`
    }
    class Ei {
      constructor() {
        this.gap = new ti, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(ii, ui) {
        const Ui = this.work(ii),
          ei = this.gap.frame(ii);
        this.framesSeen = !0;
        let Ri = null;
        return ("number" === typeof ei && ei >= 1e3 || ii.coreEndMs - ii.enteredMs >= 1e3) && !ui.hidden && this.lines < 10 && (this.lines++, Ri = function(ii, ui, Ui, ei) {
          const Ri = Ti(ui, ii.skippedAnimationFrames),
            Wi = 0 === Ui.length ? "no frames before it seen" : Ui.map(Hi).join(" | ");
          return `stalled frame +${Math.round(ii.enteredMs)} (${ii.kind}): ${Ri}, call ${(0,Oi.e)(ii.coreEndMs-ii.enteredMs)} ms; the ${Ui.length} frames before, oldest first: ${Wi}; itself: ${Hi(ei)}; ${function(ii){let ui=0,Ui=0;for(const ei of ii)ui+=ei.gpuTimed,Ui+=ei.gpuUs;return 0===ui?"gpu timer read none back":`gpu timer read ${ui} back, mean ${(0,Oi.e)(Ui/ui/1e3)} ms`}([...Ui,ei])}`
        }(ii, ei, this.before, Ui), 10 === this.lines && (Ri += "; later stalled frames unlogged")), this.before.push(Ui), this.before.length > 4 && this.before.shift(), Ri
      }
      work(ii) {
        const ui = null === ii.census ? null : ni(ii.census),
          Ui = null !== ii.census && null !== this.lastGl ? ni(ii.census, this.lastGl) : null,
          ei = null === this.lastGpuTimed ? 0 : ii.gpuTimed - this.lastGpuTimed >>> 0,
          Ri = null === this.lastGpuTimed ? 0 : ii.gpuUs - this.lastGpuUs >>> 0,
          Wi = ei >= ji || Ri >= ji ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: ei,
            gpuUs: Ri
          };
        return this.lastGl = ui, this.lastGpuTimed = ii.gpuTimed, this.lastGpuUs = ii.gpuUs, {
          kind: ii.kind,
          draws: null === ii.census ? null : "drawn" === ii.kind ? (0, Gi.c)(ii.census) : 0,
          gl: Ui,
          ...Wi
        }
      }
    }
    class fi {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ii, ui, Ui) {
        if ("none" !== ui && (this.frames++, "paced" === ui && this.paced++, "drawn" === ui)) {
          if (this.drawn++, this.renderUs += Ui, this.renderUsMax = Math.max(this.renderUsMax, Ui), null !== this.lastDrawnMs) {
            const ui = ii - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, ui), ui >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ii
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ii = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ii
      }
    }

    function Ni(ii) {
      return (ii / 1048576).toFixed(1)
    }

    function yi(ii, ui) {
      const Ui = ii / ui;
      return Ui >= 10 ? `${Math.round(Ui)}` : Ui.toFixed(1).replace(/\.0$/, "")
    }

    function Ki(ii, ui) {
      return `${(ii/ui/1024).toFixed(1)} KiB`
    }
    const ci = [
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
      oi = 2 ** 31;

    function Fi(ii, ui) {
      const Ui = ui.windowMs / 1e3,
        ei = [`${Math.round(Ui)}s: ${ii.drawn} drawn (${(ii.drawn/Ui).toFixed(1)}/s), ${ii.paced} paced, ${ii.frames-ii.drawn-ii.paced} skipped`, `gap max ${Math.round(ii.gapMaxMs)} ms, ${ii.longGaps} over 50 ms`, `render cpu ${ii.drawn?(ii.renderUs/ii.drawn/1e3).toFixed(2):"-"} ms mean, ${(ii.renderUsMax/1e3).toFixed(1)} max`];
      null !== ui.gpu && ei.push(`gpu ${ui.gpu.timed?(ui.gpu.us/ui.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ui.gpu.timed} timed`);
      const Ri = ui.census;
      ei.push(null === Ri ? "draws none yet" : `draws ${(0,Gi.c)(Ri)} (terrain ${Ri.terrainOpaque}+${Ri.terrainTransparent}, pack ${Ri.terrainPack}, meshes ${Ri.regular+Ri.thin+Ri.line+Ri.text} (${Ri.text} text, ${Ri.thin} thin, ${Ri.line} line), sky ${Ri.earthSky+Ri.skyMeshes}, particles ${Ri.particles})`), null !== Ri && Ri.ringCopiesMax > 0 && ei.push(`frame rings ${Ri.ringCopiesMax} copies max, ${Ri.ringBusyWrites} busy writes so far`);
      const Wi = null !== Ri && null !== ui.censusBefore ? function(ii, ui, Ui) {
        const ei = Ui => ui[Ui] - ii[Ui] >>> 0,
          Ri = ei("glCalls");
        if (Ui <= 0 || 0 === Ri || Ri >= oi) return null;
        let Wi = Ri;
        const mi = [];
        for (const [li, Gi, Ii] of ci) {
          const ii = ei(li),
            ui = void 0 === Ii ? 0 : ei(Ii);
          if (Wi -= ii, Wi < 0 || ui >= oi) return null;
          mi.push(`${Gi} ${yi(ii,Ui)}${void 0===Ii?"":` of ${Ki(ui,Ui)}`}`)
        }
        return `gl calls ${yi(Ri,Ui)} a drawn frame (${mi.join(", ")}, other ${yi(Wi,Ui)})`
      }(ui.censusBefore, Ri, ii.drawn) : null;
      null !== Wi && ei.push(Wi);
      const mi = null === ui.gpuBytesBefore ? "" : ` (${ui.gpuBytes>=ui.gpuBytesBefore?"+":"-"}${Ni(Math.abs(ui.gpuBytes-ui.gpuBytesBefore))})`;
      return ei.push(`gpu mem ${Ni(ui.gpuBytes)} MiB${mi}`), ei.push(`pending ${ui.pending}`, "terrain " + (ui.terrainDrawn ? "drawn" : "not drawn yet")), ui.eventsUnlogged > 0 && ei.push(`${ui.eventsUnlogged} events unlogged`), ei.join("; ")
    }
    class xi {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ii) {
        return this.logged >= 20 || this.seen.has(ii) ? (this.unlogged++, null) : (this.seen.add(ii), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ii}` : ii)
      }
      takeUnlogged() {
        const ii = this.unlogged;
        return this.unlogged = 0, ii
      }
    }

    function ai(ii) {
      (0, Zi.m)("renderlite", ii)
    }
    class Ai {
      constructor(ii) {
        this.frames = new fi, this.slowFrames = new gi, this.stalls = new Ei, this.decodeLines = 0, this.events = new xi, this.programLines = new di, this.compileSummary = new Yi("webgpu compiles"), this.hidden = new Qi.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = ii => {
          const ui = this.decodeLines < 20 ? function(ii) {
            var ui;
            const Ui = ii.returnedMs - ii.startMs;
            return Ui < 20 && ii.width * ii.height * 4 < 1048576 ? null : `image decode ${null===ii.url?"bytes":null!==(ui=ii.url.split("?")[0].split("/").pop())&&void 0!==ui?ui:ii.url} ${ii.width}x${ii.height} (${Math.round(ii.bytes/1024)} KB PNG) +${Math.round(ii.startMs)}: call ${(0,Oi.e)(Ui)} ms, bitmap ${(0,Oi.e)(ii.resolvedMs-ii.returnedMs)} ms after`
          }(ii) : null;
          null !== ui && (this.decodeLines++, ai(ui))
        }, this.visibilityChanged = () => {
          const ii = performance.now();
          this.hidden.changed(ii), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(ii)
        }, this.xS = () => {
          var ii, ui;
          const Ui = this.session,
            Ri = (0, Si.k)(),
            Wi = performance.now();
          var mi;
          if (this.logLinks(Wi), this.logGrid(), null === Ui || Ui.isStopped || !0 !== (null === Ri || void 0 === Ri ? void 0 : Ri.isCoreRunning)) return null === (mi = window.bloxdRenderDebug) || void 0 === mi || delete mi.meshMaterials, void this.restartWindow(Wi);
          if (document.hidden) return;
          if (Wi - this.windowStart < 2500) return;
          if (! function(ii) {
              return ii < 12 || (ii - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Ii = Ui.headerWord(li._.GpuTimed),
            Pi = Ui.headerWord(li._.GpuFrameUs),
            Di = this.sampled === Ui ? {
              timed: Ii - this.gpuTimed >>> 0,
              us: Pi - this.gpuUs >>> 0
            } : null,
            Zi = (0, Gi.d)(Ri.api),
            Xi = this.sampled === Ui ? this.censusAtStart : null;
          this.censusAtStart = Zi, this.sampled = Ui, this.gpuTimed = Ii, this.gpuUs = Pi;
          const Qi = null !== (ii = null === (ui = (0, vi.mb)((0, ei.y)())) || void 0 === ui ? void 0 : ui.Bx()) && void 0 !== ii ? ii : 0;
          ai(Fi(this.frames.take(), {
            windowMs: Wi - this.windowStart,
            gpu: Di,
            census: Zi,
            censusBefore: Xi,
            gpuBytes: Qi,
            gpuBytesBefore: this.gpuBytes,
            pending: Ui.headerWord(li._.RenderPending),
            terrainDrawn: 0 !== (Ui.headerWord(li._.LoadSteps) & li.mb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const zi = window.bloxdRenderDebug;
          void 0 !== (null === zi || void 0 === zi ? void 0 : zi.meshMaterials) && (ai(`mesh materials ${zi.meshMaterials}`), delete zi.meshMaterials), this.gpuBytes = Qi, this.windowStart = Wi
        }, this.webGpu = "webgpu" === (null === ii || void 0 === ii ? void 0 : ii.backend), ai(`${(0,si.b)(ii)}; client ${Ri.r.client} (${Ri.r.reason})`), setInterval(this.xS, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Di.s)(this.decoded)
      }
      frame(ii, ui, Ui) {
        const ei = performance.now();
        var Ri;
        this.session !== ii && (null === (Ri = window.bloxdRenderDebug) || void 0 === Ri || delete Ri.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), ii.timesEvents = !0);
        this.session = ii;
        const Wi = ii.headerWord(li._.RenderUs);
        this.frames.frame(Ui.coreStartMs, ui, "drawn" === ui ? Wi : 0);
        const mi = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(ei).hiddenMs
          },
          Ii = this.slowFrames.frame({
            ...Ui,
            coreReturnedMs: ii.coreReturnedMs,
            coreEndMs: ei,
            tickUs: ii.headerWord(li._.TickUs),
            renderUs: Wi,
            ticks: ii.headerWord(li._.TicksRun),
            kind: ui,
            netUs: ii.headerWord(li._.NetDrainUs),
            netKept: ii.headerWord(li._.NetInKept),
            netStreak: ii.headerWord(li._.NetKeptStreak),
            sendsUs: ii.headerWord(li._.RenderSendsUs),
            prepUs: ii.headerWord(li._.RenderPrepUs),
            drawUs: ii.headerWord(li._.RenderDrawUs),
            emitUs: ii.headerWord(li._.RenderEmitUs),
            eventsReadMs: ii.eventsReadMs,
            afterWalkMs: ii.afterWalkMs
          }, mi);
        null !== Ii && ai(Ii);
        const vi = (0, Si.k)(),
          Pi = this.stalls.frame({
            ...Ui,
            coreEndMs: ei,
            kind: ui,
            census: !0 === (null === vi || void 0 === vi ? void 0 : vi.isCoreRunning) ? (0, Gi.d)(vi.api) : null,
            gpuTimed: ii.headerWord(li._.GpuTimed),
            gpuUs: ii.headerWord(li._.GpuFrameUs)
          }, mi);
        null !== Pi && ai(Pi)
      }
      coreErrors(ii) {
        for (const {
            code: ei,
            detail: Ri
          }
          of ii) {
          var ui, Ui;
          if (ei >= li.z.RenderDeviceLost && ei <= li.z.RenderSerialLinks) this.event(`render error ${(0,Ii.Fe)(ei)}${null!==(ui=null===(Ui=(0,Pi.g)(ei,Ri))||void 0===Ui?void 0:Ui.words)&&void 0!==ui?ui:""} (detail ${Ri})`)
        }
      }
      reload(ii, ui, Ui, ei) {
        this.censusAtStart = null, this.event(`render reload: ${ii?"webgpu":"gl"} ${Ui}, losses ${ui}${void 0===ei?"":`: ${ei}`}`)
      }
      glContextLost(ii, ui, Ui) {
        const ei = null === ui || void 0 === ui ? void 0 : ui.split(" "),
          Ri = 3 === (null === ei || void 0 === ei ? void 0 : ei.length) ? `vertex arrays ${ei[0]}, keyed draws peak ${ei[1]} (sweep floor ${ei[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ii?"in game":"at home"}: ${Ri}, render distance ${null!==Ui&&void 0!==Ui?Ui:"none"}`)
      }
      playable(ii) {
        ai(function(ii) {
          let {
            at: ui,
            sinceBoundMs: Ui,
            rendererBound: ei,
            shownBy: Ri
          } = ii;
          return `first view playable at ${ui} ms, ${null===Ui?"player never bound":`${Math.round(Ui)} ms since the player was bound`}, ${null!==Ri?`by the ${Ri.backstop} backstop, ${Ri.cause}`:ei?"drawn whole":"no renderer"}`
        }(ii)), this.slowFrames.viewed(ii.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(ii) {
        let {
          site: ui,
          error: Ui,
          header: ei
        } = ii;
        const Ri = null !== ei && 0 !== ei.lastError ? `, last error ${(0,Ii.Fe)(ei.lastError)} (detail ${ei.lastErrorDetail})` : "",
          Wi = Ui instanceof Error ? `${Ui.name}: ${Ui.message}` : null === Ui || void 0 === Ui ? "" : String(Ui);
        this.event(`core stopped at ${ui}${Ri}${Wi&&`: ${Wi}`}`)
      }
      event(ii) {
        const ui = this.events.admit(ii);
        null !== ui && ai(ui)
      }
      restartWindow(ii) {
        this.frames.restart(), this.windowStart = ii;
        const ui = this.session,
          Ui = (0, Si.k)();
        this.censusAtStart = null === ui || ui.isStopped || !0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.isCoreRunning) ? null : (0, Gi.d)(Ui.api), null === ui || ui.isStopped ? this.sampled = null : (this.sampled = ui, this.gpuTimed = ui.headerWord(li._.GpuTimed), this.gpuUs = ui.headerWord(li._.GpuFrameUs))
      }
      logLinks(ii) {
        const ui = window.bloxdRenderDebug;
        for (const Ri of this.programLines.failures(null === ui || void 0 === ui ? void 0 : ui.linkFailures)) this.event(Ri);
        for (const Ri of this.programLines.linkLines(null === ui || void 0 === ui ? void 0 : ui.linkLines)) ai(Ri);
        const Ui = this.programLines.heldAtBackstop(null === ui || void 0 === ui ? void 0 : ui.heldAtBackstop);
        null !== Ui && ai(Ui);
        for (const Ri of this.programLines.summaryLines(null === ui || void 0 === ui ? void 0 : ui.links, null === ui || void 0 === ui ? void 0 : ui.programUse, ii, this.hidden.totals(ii))) ai(Ri);
        const ei = this.compileSummary.line(null === ui || void 0 === ui ? void 0 : ui.compiles, ii);
        if (null !== ei && ai(ei), void 0 !== (null === ui || void 0 === ui ? void 0 : ui.prejoin) && ui.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = ui.prejoin;
          const ii = (0, Wi.m)();
          ai(`prejoin ${ui.prejoin}${null===ii?"":`; ${ii}`}`)
        }
        void 0 !== (null === ui || void 0 === ui ? void 0 : ui.underwaterPrewarm) && ui.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = ui.underwaterPrewarm, ai(`underwater ${ui.underwaterPrewarm}`))
      }
      logGrid() {
        var ii;
        const ui = null === (ii = window.bloxdRenderDebug) || void 0 === ii ? void 0 : ii.gridFaces;
        this.gridLogged || void 0 === ui || (this.gridLogged = !0, ai(`gl1 grid ${ui}`))
      }
      logRenderer() {
        var ii, ui;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Ui = window.bloxdRenderDebug,
          ei = (0, mi.t)(),
          Ri = void 0 === (null === Ui || void 0 === Ui ? void 0 : Ui.parallelCompile) ? "" : `; parallel compile ${Ui.parallelCompile}`;
        ai(`renderer gl ${ei?`${ei.vendor} / ${ei.renderer}`:"(not read)"}; terrain fetch ${null!==(ii=null===Ui||void 0===Ui?void 0:Ui.fetch)&&void 0!==ii?ii:"(not noted)"}${Ri}`), ai(`renderer caps ${null!==(ui=null===Ui||void 0===Ui?void 0:Ui.caps)&&void 0!==ui?ui:"(not noted)"}`), (0, Wi.i)(this.webGpu) && ai(`prejoin held back: ${(0,Wi.k)()?"the Android app's hold":"android_prejoin_warm_v1 off"} asked no stage before the join`)
      }
    }
    let Mi = null;

    function bi(ii) {
      return (0, Xi.g)(), Mi ??= new Ai(ii), Mi
    }
  },
  7863: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(6235);

    function Ri(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, ei.f)();
      if (null === ii) return "backend: none picked (no renderer build)";
      const Ri = ii.adapter ? `${ii.adapter.vendor}/${ii.adapter.architecture}` : "none",
        Wi = null !== (ui = ii.featureLevel) && void 0 !== ui ? ui : ii.adapter ? "core" : "none",
        mi = null === Ui ? "" : `, android_compat_webgpu_v1 ${Ui}`;
      return `backend ${ii.backend}: reason ${ii.reason}, source ${ii.source}, adapter ${Ri}, featureLevel ${Wi}${mi}`
    }
  },
  55520: (ii, ui, Ui) => {
    function ei(ii) {
      return `hidden ${ii.changes} changes, ${Math.round(ii.hiddenMs)} ms`
    }
    Ui.d(ui, {
      d: () => Ri,
      h: () => ei
    });
    class Ri {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ii) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ii : this.hiddenSinceMs >= 0 && (this.hiddenMs += ii - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ii) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ii - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44311: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Wi,
      g: () => li
    });
    var ei = Ui(43919),
      Ri = Ui(41913);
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

    function Wi(ii) {
      if (ii.queries.drawCensus() < ei.Db.BYTES) return null;
      const ui = ii.memoryData(ii.scratch(), ei.Db.BYTES, 4, "the draw census");
      return null === ui ? null : {
        terrainOpaque: ei.Db.terrainOpaque(ui, 0),
        terrainTransparent: ei.Db.terrainTransparent(ui, 0),
        terrainPack: ei.Db.terrainPack(ui, 0),
        earthSky: ei.Db.earthSky(ui, 0),
        skyMeshes: ei.Db.skyMeshes(ui, 0),
        regular: ei.Db.regular(ui, 0),
        thin: ei.Db.thin(ui, 0),
        line: ei.Db.line(ui, 0),
        text: ei.Db.text(ui, 0),
        particles: ei.Db.particles(ui, 0),
        terrainParts: ei.Db.terrainParts(ui, 0),
        terrainCompiling: ei.Db.terrainCompiling(ui, 0),
        ringCopiesMax: ei.Db.ringCopiesMax(ui, 0),
        ringBusyWrites: ei.Db.ringBusyWrites(ui, 0),
        glCalls: ei.Db.glCalls(ui, 0),
        glDraws: ei.Db.glDraws(ui, 0),
        glBufferBinds: ei.Db.glBufferBinds(ui, 0),
        glRangeBinds: ei.Db.glRangeBinds(ui, 0),
        glAttributes: ei.Db.glAttributes(ui, 0),
        glUniforms: ei.Db.glUniforms(ui, 0),
        glBufferWrites: ei.Db.glBufferWrites(ui, 0),
        glBufferBytes: ei.Db.glBufferBytes(ui, 0),
        glTextureUploads: ei.Db.glTextureUploads(ui, 0),
        glTextureBytes: ei.Db.glTextureBytes(ui, 0),
        glPrograms: ei.Db.glPrograms(ui, 0),
        glTextureBinds: ei.Db.glTextureBinds(ui, 0)
      }
    }

    function mi(ii) {
      const {
        terrainOpaque: ui,
        terrainTransparent: Ui,
        earthSky: ei,
        skyMeshes: Ri,
        regular: Wi,
        thin: mi,
        line: li,
        text: Gi,
        particles: Ii
      } = ii;
      return ui + Ui + ei + Ri + Wi + mi + li + Gi + Ii
    }

    function li() {
      const ii = (0, Ri.k)();
      return !0 === (null === ii || void 0 === ii ? void 0 : ii.isCoreRunning) ? function(ii) {
        const ui = Wi(ii);
        if (null === ui) return [];
        const {
          terrainOpaque: Ui,
          terrainTransparent: ei,
          terrainPack: Ri,
          earthSky: li,
          skyMeshes: Gi,
          regular: Ii,
          thin: vi,
          line: Si,
          text: Pi,
          particles: Di
        } = ui;
        return [{
          label: "Drawn",
          value: `${mi(ui)}`
        }, {
          label: "Terrain",
          value: `${Ui} opaque / ${ei} transparent (${Ri} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Ii} / ${vi}`
        }, {
          label: "Text / Lines",
          value: `${Pi} / ${Si}`
        }, {
          label: "Sky / Particles",
          value: `${li+Gi} / ${Di}`
        }]
      }(ii.api) : []
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);