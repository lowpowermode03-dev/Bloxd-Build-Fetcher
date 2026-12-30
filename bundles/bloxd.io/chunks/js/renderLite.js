export const id = 68;
export const ids = [68];
export const modules = {
  56308: (DD, ED, aD) => {
    aD.d(ED, {
      startRenderLite: () => YD
    });
    var cD = aD(4146),
      mD = aD(2606),
      kD = aD(6536),
      TD = aD(771),
      vD = aD(8578),
      nD = aD(45198),
      sD = aD(8576),
      ID = aD(42506),
      uD = aD(42683),
      yD = aD(42609),
      SD = aD(45070),
      CD = aD(2381);
    var FD = aD(7659),
      jD = aD(45086);
    const VD = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class eD {
      constructor(DD) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = DD
      }
      line(DD, ED) {
        const aD = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === DD || DD === this.noted || ED - this.atMs < aD ? null : (this.noted = DD, this.lines++, this.atMs = ED, `${this.label}: ${DD}`)
      }
    }
    class bD {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(DD) {
        const ED = null === DD || void 0 === DD ? void 0 : DD.compilesRunning;
        if (void 0 === DD || void 0 === ED) return [];
        const aD = ED === this.running && ED !== this.runningLogged && !ED.startsWith("running 0;");
        this.running = ED;
        const cD = [];
        let mD = "";
        const kD = DD => {
          "" !== mD && this.text(`${mD} ${DD}`, ED).length > 350 && (cD.push(this.logged(mD, ED)), mD = ""), mD += "" === mD ? DD : ` ${DD}`
        };
        let TD = 0,
          vD = 0,
          nD = 0;
        for (let uD = DD[`compileTime${this.entriesLogged}`]; void 0 !== uD; uD = DD[`compileTime${this.entriesLogged}`]) {
          var sD, ID;
          this.entriesLogged++;
          const DD = /:(\d+)(-\S+)?$/.exec(uD),
            ED = Number(null !== (sD = null === DD || void 0 === DD ? void 0 : DD[1]) && void 0 !== sD ? sD : 1 / 0),
            aD = null !== (ID = null === DD || void 0 === DD ? void 0 : DD[2]) && void 0 !== ID ? ID : "";
          ED >= 250 || aD.endsWith("-failed") ? kD(uD) : (TD++, "-blocking" === aD && (vD++, nD += ED))
        }
        return TD > 0 && kD(`+${TD} under 250 ms${vD>0?`, ${vD} blocking ${nD} ms`:""}`), "" !== mD ? cD.push(this.logged(mD, ED)) : aD && this.stuckLines < 20 && (this.stuckLines++, cD.push(this.logged("none ended", ED))), cD
      }
      soFar(DD) {
        var ED, aD;
        const cD = null === DD || void 0 === DD ? void 0 : DD.compilesRunning;
        if (void 0 === cD) return null;
        return `compiles running ${null!==(ED=null===(aD=/^running (\d+)/.exec(cD))||void 0===aD?void 0:aD[1])&&void 0!==ED?ED:"?"}${cD.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(DD, ED) {
        return `webgpu compile times ${this.linesLogged+1}: ${DD}; ${ED}`
      }
      logged(DD, ED) {
        const aD = this.text(DD, ED);
        return this.linesLogged++, this.runningLogged = ED, aD
      }
    }
    class WD {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new eD("gl links"), this.programUse = new eD("gl programs")
      }
      linkLines(DD) {
        if (!DD) return [];
        const [ED, ...aD] = DD.split("\n"), cD = Number(ED), mD = cD - this.linkLinesLogged, kD = aD.slice(Math.max(0, -mD));
        return this.linkLinesLogged = cD + aD.length, mD > 0 ? [`gl link lines: ${mD} not logged`, ...kD] : kD
      }
      failures(DD) {
        const ED = DD ? DD.split(" ") : [],
          aD = ED.slice(this.failuresLogged).map((DD => {
            var ED;
            const [aD, cD] = DD.split(":"), mD = null !== (ED = VD.get(aD.slice(-1))) && void 0 !== ED ? ED : "";
            return `gl link failed: program row ${parseInt(aD)}${mD}, read ${cD} ms after issue`
          }));
        return this.failuresLogged = ED.length, aD
      }
      heldAtBackstop(DD) {
        return this.heldLogged || void 0 === DD ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${DD}`)
      }
      summaryLines(DD, ED, aD, cD) {
        const mD = this.links.line(DD, aD);
        return [mD && `${mD}; tab ${(0,jD.f)(cD)}`, this.programUse.line(ED, aD)].filter((DD => null !== DD))
      }
    }
    var wD = aD(8284),
      MD = aD(13752);
    class AD {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(DD) {
        this.lastEndMs = -1, this.afterVisibility = DD
      }
      frame(DD) {
        if (DD.nested) return "nested";
        const ED = this.lastEndMs >= 0 ? DD.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = DD.coreEndMs, this.afterVisibility = !1, ED
      }
    }

    function PD(DD, ED) {
      return "first" === DD ? "the first frame" : "visibility" === DD ? "the first frame since the tab was hidden or shown" : "nested" === DD ? "inside another frame's call" : `${(0,MD.c)(DD)} ms since the last frame's call${ED>0?` (${ED} animation frames skipped)`:""}`
    }
    class ND {
      constructor(DD, ED) {
        this.max = DD, this.unlogged = ED, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(DD) {
        return this.used++, this.used === this.max ? `${DD}; ${this.unlogged}` : DD
      }
    }
    class GD {
      constructor() {
        this.firstMs = -1, this.gap = new AD, this.lines = new ND(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new ND(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(DD, ED) {
        this.viewMs < 0 && (this.viewMs = DD, this.hiddenAtViewMs = ED)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(DD, ED) {
        this.firstMs < 0 && (this.firstMs = DD.enteredMs, this.hiddenAtFirstMs = ED.hiddenMs);
        const aD = this.gap.frame(DD);
        if (ED.hidden || DD.coreEndMs - DD.enteredMs < 100 && ("number" !== typeof aD || aD < 150)) return null;
        const cD = this.viewMs >= 0 && DD.enteredMs >= this.viewMs ? DD.enteredMs - this.viewMs : null;
        if (null !== cD && cD - (ED.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(tD(DD, aD, cD)) : null;
        return DD.enteredMs - this.firstMs - (ED.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(tD(DD, aD, cD))
      }
    }

    function tD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const cD = DD.coreReturnedMs - DD.coreStartMs,
        mD = DD.tickUs / 1e3,
        kD = DD.renderUs / 1e3,
        TD = null === aD ? "" : `, view +${Math.round(aD)}`;
      return `slow frame +${Math.round(DD.enteredMs)} (${function(DD){switch(DD.caller){case"animationFrame":return DD.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(DD)}, ${DD.kind}${TD}): ${PD(ED,DD.skippedAnimationFrames)}; feeds ${(0,MD.c)(DD.coreStartMs-DD.enteredMs)} ms, core ${(0,MD.c)(cD)} ms (before ticks ${(0,MD.c)(Math.max(0,cD-mD-kD))}, ${DD.ticks} ticks ${(0,MD.c)(mD)}, render ${(0,MD.c)(kD)}), events ${(0,MD.c)(DD.coreEndMs-DD.coreReturnedMs)} ms; net ${(0,MD.c)(DD.netUs/1e3)} ms, kept ${DD.netKept} B, streak ${DD.netStreak}${DD.netAll?", read all":""}` + function(DD) {
        if (0 === DD.renderUs) return "";
        const ED = Math.max(0, DD.renderUs - DD.sendsUs - DD.prepUs - DD.drawUs - DD.emitUs);
        return `; render split: sends ${(0,MD.c)(DD.sendsUs/1e3)}, prep ${(0,MD.c)(DD.prepUs/1e3)}, gl ${(0,MD.c)(DD.drawUs/1e3)}, emit ${(0,MD.c)(DD.emitUs/1e3)}, other ${(0,MD.c)(ED/1e3)}`
      }(DD) + function(DD) {
        if (0 === DD.eventsReadMs) return "";
        const ED = 0 === DD.afterWalkMs ? DD.coreEndMs : DD.afterWalkMs,
          aD = DD.eventsReadMs - DD.coreReturnedMs;
        return `; events split: read ${(0,MD.c)(aD)}, walk ${(0,MD.c)(ED-DD.eventsReadMs)}, after ${(0,MD.c)(DD.coreEndMs-ED)}`
      }(DD)
    }
    const KD = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      HD = 2 ** 31;

    function QD(DD, ED) {
      const aD = {};
      for (const cD of KD) {
        if (void 0 === ED) {
          aD[cD] = DD[cD];
          continue
        }
        const mD = DD[cD] - ED[cD] >>> 0;
        if (mD >= HD) return null;
        aD[cD] = mD
      }
      return aD
    }

    function rD(DD) {
      return `${Math.round(DD/1024)} KB`
    }

    function qD(DD) {
      const ED = null === DD.draws ? "draws unread" : `${DD.draws} draws`;
      if (null === DD.gl) return `${DD.kind} ${ED}, GL counts unread`;
      const aD = DD.gl;
      return 0 === aD.glCalls && null !== DD.draws && DD.draws > 0 ? `${DD.kind} ${ED}` : `${DD.kind} ${ED}, ${aD.glCalls} GL calls, ${aD.glBufferWrites} buffer writes ${rD(aD.glBufferBytes)}, ${aD.glTextureUploads} texture uploads ${rD(aD.glTextureBytes)}, ${aD.glPrograms} program switches`
    }
    class BD {
      constructor() {
        this.gap = new AD, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(DD, ED) {
        const aD = this.work(DD),
          cD = this.gap.frame(DD);
        this.framesSeen = !0;
        let mD = null;
        return ("number" === typeof cD && cD >= 1e3 || DD.coreEndMs - DD.enteredMs >= 1e3) && !ED.hidden && this.lines < 10 && (this.lines++, mD = function(DD, ED, aD, cD) {
          const mD = PD(ED, DD.skippedAnimationFrames),
            kD = 0 === aD.length ? "no frames before it seen" : aD.map(qD).join(" | ");
          return `stalled frame +${Math.round(DD.enteredMs)} (${DD.kind}): ${mD}, call ${(0,MD.c)(DD.coreEndMs-DD.enteredMs)} ms; the ${aD.length} frames before, oldest first: ${kD}; itself: ${qD(cD)}; ${function(DD){let ED=0,aD=0;for(const cD of DD)ED+=cD.gpuTimed,aD+=cD.gpuUs;return 0===ED?"gpu timer read none back":`gpu timer read ${ED} back, mean ${(0,MD.c)(aD/ED/1e3)} ms`}([...aD,cD])}`
        }(DD, cD, this.before, aD), 10 === this.lines && (mD += "; later stalled frames unlogged")), this.before.push(aD), this.before.length > 4 && this.before.shift(), mD
      }
      work(DD) {
        const ED = null === DD.census ? null : QD(DD.census),
          aD = null !== DD.census && null !== this.lastGl ? QD(DD.census, this.lastGl) : null,
          cD = null === this.lastGpuTimed ? 0 : DD.gpuTimed - this.lastGpuTimed >>> 0,
          mD = null === this.lastGpuTimed ? 0 : DD.gpuUs - this.lastGpuUs >>> 0,
          kD = cD >= HD || mD >= HD ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: cD,
            gpuUs: mD
          };
        return this.lastGl = ED, this.lastGpuTimed = DD.gpuTimed, this.lastGpuUs = DD.gpuUs, {
          kind: DD.kind,
          draws: null === DD.census ? null : "drawn" === DD.kind ? (0, nD.d)(DD.census) : 0,
          gl: aD,
          ...kD
        }
      }
    }
    class JD {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(DD, ED, aD) {
        if ("none" !== ED && (this.frames++, "paced" === ED && this.paced++, "drawn" === ED)) {
          if (this.drawn++, this.renderUs += aD, this.renderUsMax = Math.max(this.renderUsMax, aD), null !== this.lastDrawnMs) {
            const ED = DD - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, ED), ED >= 50 && this.longGaps++
          }
          this.lastDrawnMs = DD
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const DD = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, DD
      }
    }

    function RD(DD) {
      return (DD / 1048576).toFixed(1)
    }

    function XD(DD, ED) {
      const aD = DD / ED;
      return aD >= 10 ? `${Math.round(aD)}` : aD.toFixed(1).replace(/\.0$/, "")
    }

    function oD(DD, ED) {
      return `${(DD/ED/1024).toFixed(1)} KiB`
    }
    const LD = [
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
      xD = 2 ** 31;

    function iD(DD, ED) {
      const aD = ED.windowMs / 1e3,
        cD = [`${Math.round(aD)}s: ${DD.drawn} drawn (${(DD.drawn/aD).toFixed(1)}/s), ${DD.paced} paced, ${DD.frames-DD.drawn-DD.paced} skipped`, `gap max ${Math.round(DD.gapMaxMs)} ms, ${DD.longGaps} over 50 ms`, ...null === ED.compiles ? [] : [ED.compiles], `render cpu ${DD.drawn?(DD.renderUs/DD.drawn/1e3).toFixed(2):"-"} ms mean, ${(DD.renderUsMax/1e3).toFixed(1)} max`];
      null !== ED.gpu && cD.push(`gpu ${ED.gpu.timed?(ED.gpu.us/ED.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ED.gpu.timed} timed`);
      const mD = ED.census;
      cD.push(null === mD ? "draws none yet" : `draws ${(0,nD.d)(mD)} (terrain ${mD.terrainOpaque}+${mD.terrainTransparent}, pack ${mD.terrainPack}, meshes ${mD.regular+mD.thin+mD.line+mD.text} (${mD.text} text, ${mD.thin} thin, ${mD.line} line), sky ${mD.earthSky+mD.skyMeshes}, particles ${mD.particles})`), null !== mD && mD.ringCopiesMax > 0 && cD.push(`frame rings ${mD.ringCopiesMax} copies max, ${mD.ringBusyWrites} busy writes so far`);
      const kD = null !== mD && null !== ED.censusBefore ? function(DD, ED, aD) {
        const cD = aD => ED[aD] - DD[aD] >>> 0,
          mD = cD("glCalls");
        if (aD <= 0 || 0 === mD || mD >= xD) return null;
        let kD = mD;
        const TD = [];
        for (const [vD, nD, sD] of LD) {
          const DD = cD(vD),
            ED = void 0 === sD ? 0 : cD(sD);
          if (kD -= DD, kD < 0 || ED >= xD) return null;
          TD.push(`${nD} ${XD(DD,aD)}${void 0===sD?"":` of ${oD(ED,aD)}`}`)
        }
        return `gl calls ${XD(mD,aD)} a drawn frame (${TD.join(", ")}, other ${XD(kD,aD)})`
      }(ED.censusBefore, mD, DD.drawn) : null;
      null !== kD && cD.push(kD);
      const TD = null === ED.gpuBytesBefore ? "" : ` (${ED.gpuBytes>=ED.gpuBytesBefore?"+":"-"}${RD(Math.abs(ED.gpuBytes-ED.gpuBytesBefore))})`;
      return cD.push(`gpu mem ${RD(ED.gpuBytes)} MiB${TD}`), cD.push(`pending ${ED.pending}`, "terrain " + (ED.terrainDrawn ? "drawn" : "not drawn yet")), ED.eventsUnlogged > 0 && cD.push(`${ED.eventsUnlogged} events unlogged`), cD.join("; ")
    }
    class zD {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(DD) {
        return this.logged >= 20 || this.seen.has(DD) ? (this.unlogged++, null) : (this.seen.add(DD), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${DD}` : DD)
      }
      takeUnlogged() {
        const DD = this.unlogged;
        return this.unlogged = 0, DD
      }
    }

    function fD(DD) {
      (0, CD.k)("renderlite", DD)
    }
    class lD {
      constructor(DD) {
        this.frames = new JD, this.slowFrames = new GD, this.stalls = new BD, this.decodeLines = 0, this.events = new zD, this.programLines = new WD, this.compileSummary = new eD("webgpu compiles"), this.compileTimes = new bD, this.hidden = new jD.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = DD => {
          const ED = this.decodeLines < 20 ? function(DD) {
            var ED;
            const aD = DD.returnedMs - DD.startMs;
            return aD < 20 && DD.width * DD.height * 4 < 1048576 ? null : `image decode ${null===DD.url?"bytes":null!==(ED=DD.url.split("?")[0].split("/").pop())&&void 0!==ED?ED:DD.url} ${DD.width}x${DD.height} (${Math.round(DD.bytes/1024)} KB PNG) +${Math.round(DD.startMs)}: call ${(0,MD.c)(aD)} ms, bitmap ${(0,MD.c)(DD.resolvedMs-DD.returnedMs)} ms after`
          }(DD) : null;
          null !== ED && (this.decodeLines++, fD(ED))
        }, this.visibilityChanged = () => {
          const DD = performance.now();
          this.hidden.changed(DD), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(DD)
        }, this.My = () => {
          var DD, ED;
          const aD = this.session,
            mD = (0, uD.e)(),
            kD = performance.now();
          var TD;
          if (this.logLinks(kD), this.logGrid(), null === aD || aD.isStopped || !0 !== (null === mD || void 0 === mD ? void 0 : mD.isCoreRunning)) return null === (TD = window.bloxdRenderDebug) || void 0 === TD || delete TD.meshMaterials, void this.restartWindow(kD);
          if (document.hidden) return;
          if (kD - this.windowStart < 2500) return;
          if (! function(DD) {
              return DD < 12 || (DD - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const sD = aD.headerWord(vD.lb.GpuTimed),
            yD = aD.headerWord(vD.lb.GpuFrameUs),
            SD = this.sampled === aD ? {
              timed: sD - this.gpuTimed >>> 0,
              us: yD - this.gpuUs >>> 0
            } : null,
            CD = (0, nD.g)(mD.api),
            FD = this.sampled === aD ? this.censusAtStart : null;
          this.censusAtStart = CD, this.sampled = aD, this.gpuTimed = sD, this.gpuUs = yD;
          const jD = null !== (DD = null === (ED = (0, ID.kb)((0, cD.y)())) || void 0 === ED ? void 0 : ED.pL()) && void 0 !== DD ? DD : 0;
          fD(iD(this.frames.take(), {
            windowMs: kD - this.windowStart,
            gpu: SD,
            census: CD,
            censusBefore: FD,
            gpuBytes: jD,
            gpuBytesBefore: this.gpuBytes,
            pending: aD.headerWord(vD.lb.RenderPending),
            terrainDrawn: 0 !== (aD.headerWord(vD.lb.LoadSteps) & vD.Cb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const VD = window.bloxdRenderDebug;
          void 0 !== (null === VD || void 0 === VD ? void 0 : VD.meshMaterials) && (fD(`mesh materials ${VD.meshMaterials}`), delete VD.meshMaterials), this.gpuBytes = jD, this.windowStart = kD
        }, this.webGpu = "webgpu" === (null === DD || void 0 === DD ? void 0 : DD.backend), fD(`${(0,wD.c)(DD)}; client ${mD.o.client} (${mD.o.reason})`), setInterval(this.My, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, SD.o)(this.decoded)
      }
      frame(DD, ED, aD) {
        const cD = performance.now();
        var mD;
        this.session !== DD && (null === (mD = window.bloxdRenderDebug) || void 0 === mD || delete mD.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), DD.timesEvents = !0);
        this.session = DD;
        const kD = DD.headerWord(vD.lb.RenderUs);
        this.frames.frame(aD.coreStartMs, ED, "drawn" === ED ? kD : 0);
        const TD = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(cD).hiddenMs
          },
          sD = this.slowFrames.frame({
            ...aD,
            coreReturnedMs: DD.coreReturnedMs,
            coreEndMs: cD,
            tickUs: DD.headerWord(vD.lb.TickUs),
            renderUs: kD,
            ticks: DD.headerWord(vD.lb.TicksRun),
            kind: ED,
            netUs: DD.headerWord(vD.lb.NetDrainUs),
            netKept: DD.headerWord(vD.lb.NetInKept),
            netStreak: DD.headerWord(vD.lb.NetKeptStreak),
            sendsUs: DD.headerWord(vD.lb.RenderSendsUs),
            prepUs: DD.headerWord(vD.lb.RenderPrepUs),
            drawUs: DD.headerWord(vD.lb.RenderDrawUs),
            emitUs: DD.headerWord(vD.lb.RenderEmitUs),
            eventsReadMs: DD.eventsReadMs,
            afterWalkMs: DD.afterWalkMs
          }, TD);
        null !== sD && fD(sD);
        const ID = (0, uD.e)(),
          yD = this.stalls.frame({
            ...aD,
            coreEndMs: cD,
            kind: ED,
            census: !0 === (null === ID || void 0 === ID ? void 0 : ID.isCoreRunning) ? (0, nD.g)(ID.api) : null,
            gpuTimed: DD.headerWord(vD.lb.GpuTimed),
            gpuUs: DD.headerWord(vD.lb.GpuFrameUs)
          }, TD);
        null !== yD && fD(yD)
      }
      coreErrors(DD) {
        for (const {
            code: cD,
            detail: mD
          }
          of DD) {
          var ED, aD;
          if (cD >= vD.E.RenderDeviceLost && cD <= vD.E.RenderSerialLinks) this.event(`render error ${(0,sD.Ge)(cD)}${null!==(ED=null===(aD=(0,yD.j)(cD,mD))||void 0===aD?void 0:aD.words)&&void 0!==ED?ED:""} (detail ${mD})`)
        }
      }
      reload(DD, ED, aD, cD) {
        this.censusAtStart = null, this.event(`render reload: ${DD?"webgpu":"gl"} ${aD}, losses ${ED}${void 0===cD?"":`: ${cD}`}`)
      }
      glContextLost(DD, ED, aD) {
        const cD = null === ED || void 0 === ED ? void 0 : ED.split(" "),
          mD = 3 === (null === cD || void 0 === cD ? void 0 : cD.length) ? `vertex arrays ${cD[0]}, keyed draws peak ${cD[1]} (sweep floor ${cD[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${DD?"in game":"at home"}: ${mD}, render distance ${null!==aD&&void 0!==aD?aD:"none"}`)
      }
      playable(DD) {
        fD(function(DD) {
          let {
            at: ED,
            sinceBoundMs: aD,
            rendererBound: cD,
            shownBy: mD
          } = DD;
          return `first view playable at ${ED} ms, ${null===aD?"player never bound":`${Math.round(aD)} ms since the player was bound`}, ${null!==mD?`by the ${mD.backstop} backstop, ${mD.cause}`:cD?"drawn whole":"no renderer"}`
        }(DD)), this.slowFrames.viewed(DD.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(DD) {
        let {
          site: ED,
          error: aD,
          header: cD
        } = DD;
        const mD = null !== cD && 0 !== cD.lastError ? `, last error ${(0,sD.Ge)(cD.lastError)} (detail ${cD.lastErrorDetail})` : "",
          kD = aD instanceof Error ? `${aD.name}: ${aD.message}` : null === aD || void 0 === aD ? "" : String(aD);
        this.event(`core stopped at ${ED}${mD}${kD&&`: ${kD}`}`)
      }
      event(DD) {
        const ED = this.events.admit(DD);
        null !== ED && fD(ED)
      }
      restartWindow(DD) {
        this.frames.restart(), this.windowStart = DD;
        const ED = this.session,
          aD = (0, uD.e)();
        this.censusAtStart = null === ED || ED.isStopped || !0 !== (null === aD || void 0 === aD ? void 0 : aD.isCoreRunning) ? null : (0, nD.g)(aD.api), null === ED || ED.isStopped ? this.sampled = null : (this.sampled = ED, this.gpuTimed = ED.headerWord(vD.lb.GpuTimed), this.gpuUs = ED.headerWord(vD.lb.GpuFrameUs))
      }
      logLinks(DD) {
        const ED = window.bloxdRenderDebug;
        for (const mD of this.programLines.failures(null === ED || void 0 === ED ? void 0 : ED.linkFailures)) this.event(mD);
        for (const mD of this.programLines.linkLines(null === ED || void 0 === ED ? void 0 : ED.linkLines)) fD(mD);
        const aD = this.programLines.heldAtBackstop(null === ED || void 0 === ED ? void 0 : ED.heldAtBackstop);
        null !== aD && fD(aD);
        for (const mD of this.programLines.summaryLines(null === ED || void 0 === ED ? void 0 : ED.links, null === ED || void 0 === ED ? void 0 : ED.programUse, DD, this.hidden.totals(DD))) fD(mD);
        const cD = this.compileSummary.line(null === ED || void 0 === ED ? void 0 : ED.compiles, DD);
        null !== cD && fD(cD);
        for (const mD of this.compileTimes.lines(ED)) fD(mD);
        if (void 0 !== (null === ED || void 0 === ED ? void 0 : ED.prejoin) && ED.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = ED.prejoin;
          const DD = (0, kD.e)();
          fD(`prejoin ${ED.prejoin}${null===DD?"":`; ${DD}`}`)
        }
        void 0 !== (null === ED || void 0 === ED ? void 0 : ED.underwaterPrewarm) && ED.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = ED.underwaterPrewarm, fD(`underwater ${ED.underwaterPrewarm}`))
      }
      logGrid() {
        var DD;
        const ED = null === (DD = window.bloxdRenderDebug) || void 0 === DD ? void 0 : DD.gridFaces;
        this.gridLogged || void 0 === ED || (this.gridLogged = !0, fD(`gl1 grid ${ED}`))
      }
      logRenderer() {
        var DD, ED;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const aD = window.bloxdRenderDebug,
          cD = (0, TD.q)(),
          mD = void 0 === (null === aD || void 0 === aD ? void 0 : aD.parallelCompile) ? "" : `; parallel compile ${aD.parallelCompile}`;
        fD(`renderer gl ${cD?`${cD.vendor} / ${cD.renderer}`:"(not read)"}; terrain fetch ${null!==(DD=null===aD||void 0===aD?void 0:aD.fetch)&&void 0!==DD?DD:"(not noted)"}${mD}`), fD(`renderer caps ${null!==(ED=null===aD||void 0===aD?void 0:aD.caps)&&void 0!==ED?ED:"(not noted)"}`), (0, kD.d)(this.webGpu) && fD("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let hD = null;

    function YD(DD) {
      return (0, FD.i)(), hD ??= new lD(DD), hD
    }
  },
  8284: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(6582);

    function mD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, cD.g)();
      if (null === DD) return "backend: none picked (no renderer build)";
      const mD = DD.adapter ? `${DD.adapter.vendor}/${DD.adapter.architecture}` : "none",
        kD = null !== (ED = DD.featureLevel) && void 0 !== ED ? ED : DD.adapter ? "core" : "none",
        TD = null === aD ? "" : `, android_compat_webgpu_v1 ${aD}`;
      return `backend ${DD.backend}: reason ${DD.reason}, source ${DD.source}, adapter ${mD}, featureLevel ${kD}${TD}`
    }
  },
  45198: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      g: () => kD,
      k: () => vD
    });
    var cD = aD(44745),
      mD = aD(42683);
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

    function kD(DD) {
      if (DD.queries.drawCensus() < cD.tb.BYTES) return null;
      const ED = DD.memoryData(DD.scratch(), cD.tb.BYTES, 4, "the draw census");
      return null === ED ? null : {
        terrainOpaque: cD.tb.terrainOpaque(ED, 0),
        terrainTransparent: cD.tb.terrainTransparent(ED, 0),
        terrainPack: cD.tb.terrainPack(ED, 0),
        earthSky: cD.tb.earthSky(ED, 0),
        skyMeshes: cD.tb.skyMeshes(ED, 0),
        regular: cD.tb.regular(ED, 0),
        thin: cD.tb.thin(ED, 0),
        line: cD.tb.line(ED, 0),
        text: cD.tb.text(ED, 0),
        particles: cD.tb.particles(ED, 0),
        terrainParts: cD.tb.terrainParts(ED, 0),
        terrainCompiling: cD.tb.terrainCompiling(ED, 0),
        ringCopiesMax: cD.tb.ringCopiesMax(ED, 0),
        ringBusyWrites: cD.tb.ringBusyWrites(ED, 0),
        glCalls: cD.tb.glCalls(ED, 0),
        glDraws: cD.tb.glDraws(ED, 0),
        glBufferBinds: cD.tb.glBufferBinds(ED, 0),
        glRangeBinds: cD.tb.glRangeBinds(ED, 0),
        glAttributes: cD.tb.glAttributes(ED, 0),
        glUniforms: cD.tb.glUniforms(ED, 0),
        glBufferWrites: cD.tb.glBufferWrites(ED, 0),
        glBufferBytes: cD.tb.glBufferBytes(ED, 0),
        glTextureUploads: cD.tb.glTextureUploads(ED, 0),
        glTextureBytes: cD.tb.glTextureBytes(ED, 0),
        glPrograms: cD.tb.glPrograms(ED, 0),
        glTextureBinds: cD.tb.glTextureBinds(ED, 0)
      }
    }

    function TD(DD) {
      const {
        terrainOpaque: ED,
        terrainTransparent: aD,
        earthSky: cD,
        skyMeshes: mD,
        regular: kD,
        thin: TD,
        line: vD,
        text: nD,
        particles: sD
      } = DD;
      return ED + aD + cD + mD + kD + TD + vD + nD + sD
    }

    function vD() {
      const DD = (0, mD.e)();
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.isCoreRunning) ? function(DD) {
        const ED = kD(DD);
        if (null === ED) return [];
        const {
          terrainOpaque: aD,
          terrainTransparent: cD,
          terrainPack: mD,
          earthSky: vD,
          skyMeshes: nD,
          regular: sD,
          thin: ID,
          line: uD,
          text: yD,
          particles: SD
        } = ED;
        return [{
          label: "Drawn",
          value: `${TD(ED)}`
        }, {
          label: "Terrain",
          value: `${aD} opaque / ${cD} transparent (${mD} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${sD} / ${ID}`
        }, {
          label: "Text / Lines",
          value: `${yD} / ${uD}`
        }, {
          label: "Sky / Particles",
          value: `${vD+nD} / ${SD}`
        }]
      }(DD.api) : []
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);