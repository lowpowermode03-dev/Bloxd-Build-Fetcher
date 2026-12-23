export const id = 66;
export const ids = [66];
export const modules = {
  55214: (VV, GV, FV) => {
    FV.d(GV, {
      startRenderLite: () => nV
    });
    var kV = FV(3374),
      iV = FV(2517),
      lV = FV(5897),
      fV = FV(829),
      KV = FV(7867),
      yV = FV(44326),
      IV = FV(7861),
      dV = FV(41648),
      XV = FV(41823),
      MV = FV(41760),
      LV = FV(44198),
      jV = FV(1754);
    var RV = FV(6982),
      eV = FV(55223);
    const gV = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class YV {
      constructor(VV) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = VV
      }
      line(VV, GV) {
        const FV = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === VV || VV === this.noted || GV - this.atMs < FV ? null : (this.noted = VV, this.lines++, this.atMs = GV, `${this.label}: ${VV}`)
      }
    }
    class wV {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new YV("gl links"), this.programUse = new YV("gl programs")
      }
      linkLines(VV) {
        if (!VV) return [];
        const [GV, ...FV] = VV.split("\n"), kV = Number(GV), iV = kV - this.linkLinesLogged, lV = FV.slice(Math.max(0, -iV));
        return this.linkLinesLogged = kV + FV.length, iV > 0 ? [`gl link lines: ${iV} not logged`, ...lV] : lV
      }
      failures(VV) {
        const GV = VV ? VV.split(" ") : [],
          FV = GV.slice(this.failuresLogged).map((VV => {
            var GV;
            const [FV, kV] = VV.split(":"), iV = null !== (GV = gV.get(FV.slice(-1))) && void 0 !== GV ? GV : "";
            return `gl link failed: program row ${parseInt(FV)}${iV}, read ${kV} ms after issue`
          }));
        return this.failuresLogged = GV.length, FV
      }
      heldAtBackstop(VV) {
        return this.heldLogged || void 0 === VV ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${VV}`)
      }
      summaryLines(VV, GV, FV, kV) {
        const iV = this.links.line(VV, FV);
        return [iV && `${iV}; tab ${(0,eV.d)(kV)}`, this.programUse.line(GV, FV)].filter((VV => null !== VV))
      }
    }
    var oV = FV(7674),
      OV = FV(12951);
    class tV {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(VV) {
        this.lastEndMs = -1, this.afterVisibility = VV
      }
      frame(VV) {
        if (VV.nested) return "nested";
        const GV = this.lastEndMs >= 0 ? VV.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = VV.coreEndMs, this.afterVisibility = !1, GV
      }
    }

    function qV(VV, GV) {
      return "first" === VV ? "the first frame" : "visibility" === VV ? "the first frame since the tab was hidden or shown" : "nested" === VV ? "inside another frame's call" : `${(0,OV.b)(VV)} ms since the last frame's call${GV>0?` (${GV} animation frames skipped)`:""}`
    }
    class AV {
      constructor(VV, GV) {
        this.max = VV, this.unlogged = GV, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(VV) {
        return this.used++, this.used === this.max ? `${VV}; ${this.unlogged}` : VV
      }
    }
    class TV {
      constructor() {
        this.firstMs = -1, this.gap = new tV, this.lines = new AV(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new AV(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(VV, GV) {
        this.viewMs < 0 && (this.viewMs = VV, this.hiddenAtViewMs = GV)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(VV, GV) {
        this.firstMs < 0 && (this.firstMs = VV.enteredMs, this.hiddenAtFirstMs = GV.hiddenMs);
        const FV = this.gap.frame(VV);
        if (GV.hidden || VV.coreEndMs - VV.enteredMs < 100 && ("number" !== typeof FV || FV < 150)) return null;
        const kV = this.viewMs >= 0 && VV.enteredMs >= this.viewMs ? VV.enteredMs - this.viewMs : null;
        if (null !== kV && kV - (GV.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(cV(VV, FV, kV)) : null;
        return VV.enteredMs - this.firstMs - (GV.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(cV(VV, FV, kV))
      }
    }

    function cV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kV = VV.coreReturnedMs - VV.coreStartMs,
        iV = VV.tickUs / 1e3,
        lV = VV.renderUs / 1e3,
        fV = null === FV ? "" : `, view +${Math.round(FV)}`;
      return `slow frame +${Math.round(VV.enteredMs)} (${function(VV){switch(VV.caller){case"animationFrame":return VV.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(VV)}, ${VV.kind}${fV}): ${qV(GV,VV.skippedAnimationFrames)}; feeds ${(0,OV.b)(VV.coreStartMs-VV.enteredMs)} ms, core ${(0,OV.b)(kV)} ms (before ticks ${(0,OV.b)(Math.max(0,kV-iV-lV))}, ${VV.ticks} ticks ${(0,OV.b)(iV)}, render ${(0,OV.b)(lV)}), events ${(0,OV.b)(VV.coreEndMs-VV.coreReturnedMs)} ms; net ${(0,OV.b)(VV.netUs/1e3)} ms, kept ${VV.netKept} B, streak ${VV.netStreak}${VV.netAll?", read all":""}` + function(VV) {
        if (0 === VV.renderUs) return "";
        const GV = Math.max(0, VV.renderUs - VV.sendsUs - VV.prepUs - VV.drawUs - VV.emitUs);
        return `; render split: sends ${(0,OV.b)(VV.sendsUs/1e3)}, prep ${(0,OV.b)(VV.prepUs/1e3)}, gl ${(0,OV.b)(VV.drawUs/1e3)}, emit ${(0,OV.b)(VV.emitUs/1e3)}, other ${(0,OV.b)(GV/1e3)}`
      }(VV) + function(VV) {
        if (0 === VV.eventsReadMs) return "";
        const GV = 0 === VV.afterWalkMs ? VV.coreEndMs : VV.afterWalkMs,
          FV = VV.eventsReadMs - VV.coreReturnedMs;
        return `; events split: read ${(0,OV.b)(FV)}, walk ${(0,OV.b)(GV-VV.eventsReadMs)}, after ${(0,OV.b)(VV.coreEndMs-GV)}`
      }(VV)
    }
    const pV = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      aV = 2 ** 31;

    function BV(VV, GV) {
      const FV = {};
      for (const kV of pV) {
        if (void 0 === GV) {
          FV[kV] = VV[kV];
          continue
        }
        const iV = VV[kV] - GV[kV] >>> 0;
        if (iV >= aV) return null;
        FV[kV] = iV
      }
      return FV
    }

    function mV(VV) {
      return `${Math.round(VV/1024)} KB`
    }

    function DV(VV) {
      const GV = null === VV.draws ? "draws unread" : `${VV.draws} draws`;
      if (null === VV.gl) return `${VV.kind} ${GV}, GL counts unread`;
      const FV = VV.gl;
      return 0 === FV.glCalls && null !== VV.draws && VV.draws > 0 ? `${VV.kind} ${GV}` : `${VV.kind} ${GV}, ${FV.glCalls} GL calls, ${FV.glBufferWrites} buffer writes ${mV(FV.glBufferBytes)}, ${FV.glTextureUploads} texture uploads ${mV(FV.glTextureBytes)}, ${FV.glPrograms} program switches`
    }
    class CV {
      constructor() {
        this.gap = new tV, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(VV, GV) {
        const FV = this.work(VV),
          kV = this.gap.frame(VV);
        this.framesSeen = !0;
        let iV = null;
        return ("number" === typeof kV && kV >= 1e3 || VV.coreEndMs - VV.enteredMs >= 1e3) && !GV.hidden && this.lines < 10 && (this.lines++, iV = function(VV, GV, FV, kV) {
          const iV = qV(GV, VV.skippedAnimationFrames),
            lV = 0 === FV.length ? "no frames before it seen" : FV.map(DV).join(" | ");
          return `stalled frame +${Math.round(VV.enteredMs)} (${VV.kind}): ${iV}, call ${(0,OV.b)(VV.coreEndMs-VV.enteredMs)} ms; the ${FV.length} frames before, oldest first: ${lV}; itself: ${DV(kV)}; ${function(VV){let GV=0,FV=0;for(const kV of VV)GV+=kV.gpuTimed,FV+=kV.gpuUs;return 0===GV?"gpu timer read none back":`gpu timer read ${GV} back, mean ${(0,OV.b)(FV/GV/1e3)} ms`}([...FV,kV])}`
        }(VV, kV, this.before, FV), 10 === this.lines && (iV += "; later stalled frames unlogged")), this.before.push(FV), this.before.length > 4 && this.before.shift(), iV
      }
      work(VV) {
        const GV = null === VV.census ? null : BV(VV.census),
          FV = null !== VV.census && null !== this.lastGl ? BV(VV.census, this.lastGl) : null,
          kV = null === this.lastGpuTimed ? 0 : VV.gpuTimed - this.lastGpuTimed >>> 0,
          iV = null === this.lastGpuTimed ? 0 : VV.gpuUs - this.lastGpuUs >>> 0,
          lV = kV >= aV || iV >= aV ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: kV,
            gpuUs: iV
          };
        return this.lastGl = GV, this.lastGpuTimed = VV.gpuTimed, this.lastGpuUs = VV.gpuUs, {
          kind: VV.kind,
          draws: null === VV.census ? null : "drawn" === VV.kind ? (0, yV.c)(VV.census) : 0,
          gl: FV,
          ...lV
        }
      }
    }
    class UV {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(VV, GV, FV) {
        if ("none" !== GV && (this.frames++, "paced" === GV && this.paced++, "drawn" === GV)) {
          if (this.drawn++, this.renderUs += FV, this.renderUsMax = Math.max(this.renderUsMax, FV), null !== this.lastDrawnMs) {
            const GV = VV - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, GV), GV >= 50 && this.longGaps++
          }
          this.lastDrawnMs = VV
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const VV = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, VV
      }
    }

    function JV(VV) {
      return (VV / 1048576).toFixed(1)
    }

    function EV(VV, GV) {
      const FV = VV / GV;
      return FV >= 10 ? `${Math.round(FV)}` : FV.toFixed(1).replace(/\.0$/, "")
    }

    function uV(VV, GV) {
      return `${(VV/GV/1024).toFixed(1)} KiB`
    }
    const rV = [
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
      ZV = 2 ** 31;

    function WV(VV, GV) {
      const FV = GV.windowMs / 1e3,
        kV = [`${Math.round(FV)}s: ${VV.drawn} drawn (${(VV.drawn/FV).toFixed(1)}/s), ${VV.paced} paced, ${VV.frames-VV.drawn-VV.paced} skipped`, `gap max ${Math.round(VV.gapMaxMs)} ms, ${VV.longGaps} over 50 ms`, `render cpu ${VV.drawn?(VV.renderUs/VV.drawn/1e3).toFixed(2):"-"} ms mean, ${(VV.renderUsMax/1e3).toFixed(1)} max`];
      null !== GV.gpu && kV.push(`gpu ${GV.gpu.timed?(GV.gpu.us/GV.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${GV.gpu.timed} timed`);
      const iV = GV.census;
      kV.push(null === iV ? "draws none yet" : `draws ${(0,yV.c)(iV)} (terrain ${iV.terrainOpaque}+${iV.terrainTransparent}, pack ${iV.terrainPack}, meshes ${iV.regular+iV.thin+iV.line+iV.text} (${iV.text} text, ${iV.thin} thin, ${iV.line} line), sky ${iV.earthSky+iV.skyMeshes}, particles ${iV.particles})`), null !== iV && iV.ringCopiesMax > 0 && kV.push(`frame rings ${iV.ringCopiesMax} copies max, ${iV.ringBusyWrites} busy writes so far`);
      const lV = null !== iV && null !== GV.censusBefore ? function(VV, GV, FV) {
        const kV = FV => GV[FV] - VV[FV] >>> 0,
          iV = kV("glCalls");
        if (FV <= 0 || 0 === iV || iV >= ZV) return null;
        let lV = iV;
        const fV = [];
        for (const [KV, yV, IV] of rV) {
          const VV = kV(KV),
            GV = void 0 === IV ? 0 : kV(IV);
          if (lV -= VV, lV < 0 || GV >= ZV) return null;
          fV.push(`${yV} ${EV(VV,FV)}${void 0===IV?"":` of ${uV(GV,FV)}`}`)
        }
        return `gl calls ${EV(iV,FV)} a drawn frame (${fV.join(", ")}, other ${EV(lV,FV)})`
      }(GV.censusBefore, iV, VV.drawn) : null;
      null !== lV && kV.push(lV);
      const fV = null === GV.gpuBytesBefore ? "" : ` (${GV.gpuBytes>=GV.gpuBytesBefore?"+":"-"}${JV(Math.abs(GV.gpuBytes-GV.gpuBytesBefore))})`;
      return kV.push(`gpu mem ${JV(GV.gpuBytes)} MiB${fV}`), kV.push(`pending ${GV.pending}`, "terrain " + (GV.terrainDrawn ? "drawn" : "not drawn yet")), GV.eventsUnlogged > 0 && kV.push(`${GV.eventsUnlogged} events unlogged`), kV.join("; ")
    }
    class vV {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(VV) {
        return this.logged >= 20 || this.seen.has(VV) ? (this.unlogged++, null) : (this.seen.add(VV), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${VV}` : VV)
      }
      takeUnlogged() {
        const VV = this.unlogged;
        return this.unlogged = 0, VV
      }
    }

    function SV(VV) {
      (0, jV.l)("renderlite", VV)
    }
    class PV {
      constructor(VV) {
        this.frames = new UV, this.slowFrames = new TV, this.stalls = new CV, this.decodeLines = 0, this.events = new vV, this.programLines = new wV, this.compileSummary = new YV("webgpu compiles"), this.hidden = new eV.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = VV => {
          const GV = this.decodeLines < 20 ? function(VV) {
            var GV;
            const FV = VV.returnedMs - VV.startMs;
            return FV < 20 && VV.width * VV.height * 4 < 1048576 ? null : `image decode ${null===VV.url?"bytes":null!==(GV=VV.url.split("?")[0].split("/").pop())&&void 0!==GV?GV:VV.url} ${VV.width}x${VV.height} (${Math.round(VV.bytes/1024)} KB PNG) +${Math.round(VV.startMs)}: call ${(0,OV.b)(FV)} ms, bitmap ${(0,OV.b)(VV.resolvedMs-VV.returnedMs)} ms after`
          }(VV) : null;
          null !== GV && (this.decodeLines++, SV(GV))
        }, this.visibilityChanged = () => {
          const VV = performance.now();
          this.hidden.changed(VV), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(VV)
        }, this.PX = () => {
          var VV, GV;
          const FV = this.session,
            iV = (0, XV.g)(),
            lV = performance.now();
          var fV;
          if (this.logLinks(lV), this.logGrid(), null === FV || FV.isStopped || !0 !== (null === iV || void 0 === iV ? void 0 : iV.isCoreRunning)) return null === (fV = window.bloxdRenderDebug) || void 0 === fV || delete fV.meshMaterials, void this.restartWindow(lV);
          if (document.hidden) return;
          if (lV - this.windowStart < 2500) return;
          if (! function(VV) {
              return VV < 12 || (VV - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const IV = FV.headerWord(KV.S.GpuTimed),
            MV = FV.headerWord(KV.S.GpuFrameUs),
            LV = this.sampled === FV ? {
              timed: IV - this.gpuTimed >>> 0,
              us: MV - this.gpuUs >>> 0
            } : null,
            jV = (0, yV.g)(iV.api),
            RV = this.sampled === FV ? this.censusAtStart : null;
          this.censusAtStart = jV, this.sampled = FV, this.gpuTimed = IV, this.gpuUs = MV;
          const eV = null !== (VV = null === (GV = (0, dV.hb)((0, kV.D)())) || void 0 === GV ? void 0 : GV.jH()) && void 0 !== VV ? VV : 0;
          SV(WV(this.frames.take(), {
            windowMs: lV - this.windowStart,
            gpu: LV,
            census: jV,
            censusBefore: RV,
            gpuBytes: eV,
            gpuBytesBefore: this.gpuBytes,
            pending: FV.headerWord(KV.S.RenderPending),
            terrainDrawn: 0 !== (FV.headerWord(KV.S.LoadSteps) & KV.bb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const gV = window.bloxdRenderDebug;
          void 0 !== (null === gV || void 0 === gV ? void 0 : gV.meshMaterials) && (SV(`mesh materials ${gV.meshMaterials}`), delete gV.meshMaterials), this.gpuBytes = eV, this.windowStart = lV
        }, this.webGpu = "webgpu" === (null === VV || void 0 === VV ? void 0 : VV.backend), SV(`${(0,oV.d)(VV)}; client ${iV.p.client} (${iV.p.reason})`), setInterval(this.PX, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, LV.q)(this.decoded)
      }
      frame(VV, GV, FV) {
        const kV = performance.now();
        var iV;
        this.session !== VV && (null === (iV = window.bloxdRenderDebug) || void 0 === iV || delete iV.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), VV.timesEvents = !0);
        this.session = VV;
        const lV = VV.headerWord(KV.S.RenderUs);
        this.frames.frame(FV.coreStartMs, GV, "drawn" === GV ? lV : 0);
        const fV = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(kV).hiddenMs
          },
          IV = this.slowFrames.frame({
            ...FV,
            coreReturnedMs: VV.coreReturnedMs,
            coreEndMs: kV,
            tickUs: VV.headerWord(KV.S.TickUs),
            renderUs: lV,
            ticks: VV.headerWord(KV.S.TicksRun),
            kind: GV,
            netUs: VV.headerWord(KV.S.NetDrainUs),
            netKept: VV.headerWord(KV.S.NetInKept),
            netStreak: VV.headerWord(KV.S.NetKeptStreak),
            sendsUs: VV.headerWord(KV.S.RenderSendsUs),
            prepUs: VV.headerWord(KV.S.RenderPrepUs),
            drawUs: VV.headerWord(KV.S.RenderDrawUs),
            emitUs: VV.headerWord(KV.S.RenderEmitUs),
            eventsReadMs: VV.eventsReadMs,
            afterWalkMs: VV.afterWalkMs
          }, fV);
        null !== IV && SV(IV);
        const dV = (0, XV.g)(),
          MV = this.stalls.frame({
            ...FV,
            coreEndMs: kV,
            kind: GV,
            census: !0 === (null === dV || void 0 === dV ? void 0 : dV.isCoreRunning) ? (0, yV.g)(dV.api) : null,
            gpuTimed: VV.headerWord(KV.S.GpuTimed),
            gpuUs: VV.headerWord(KV.S.GpuFrameUs)
          }, fV);
        null !== MV && SV(MV)
      }
      coreErrors(VV) {
        for (const {
            code: kV,
            detail: iV
          }
          of VV) {
          var GV, FV;
          if (kV >= KV.z.RenderDeviceLost && kV <= KV.z.RenderSerialLinks) this.event(`render error ${(0,IV.pe)(kV)}${null!==(GV=null===(FV=(0,MV.l)(kV,iV))||void 0===FV?void 0:FV.words)&&void 0!==GV?GV:""} (detail ${iV})`)
        }
      }
      reload(VV, GV, FV, kV) {
        this.censusAtStart = null, this.event(`render reload: ${VV?"webgpu":"gl"} ${FV}, losses ${GV}${void 0===kV?"":`: ${kV}`}`)
      }
      glContextLost(VV, GV, FV) {
        const kV = null === GV || void 0 === GV ? void 0 : GV.split(" "),
          iV = 3 === (null === kV || void 0 === kV ? void 0 : kV.length) ? `vertex arrays ${kV[0]}, keyed draws peak ${kV[1]} (sweep floor ${kV[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${VV?"in game":"at home"}: ${iV}, render distance ${null!==FV&&void 0!==FV?FV:"none"}`)
      }
      playable(VV) {
        SV(function(VV) {
          let {
            at: GV,
            sinceBoundMs: FV,
            rendererBound: kV,
            shownBy: iV
          } = VV;
          return `first view playable at ${GV} ms, ${null===FV?"player never bound":`${Math.round(FV)} ms since the player was bound`}, ${null!==iV?`by the ${iV.backstop} backstop, ${iV.cause}`:kV?"drawn whole":"no renderer"}`
        }(VV)), this.slowFrames.viewed(VV.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(VV) {
        let {
          site: GV,
          error: FV,
          header: kV
        } = VV;
        const iV = null !== kV && 0 !== kV.lastError ? `, last error ${(0,IV.pe)(kV.lastError)} (detail ${kV.lastErrorDetail})` : "",
          lV = FV instanceof Error ? `${FV.name}: ${FV.message}` : null === FV || void 0 === FV ? "" : String(FV);
        this.event(`core stopped at ${GV}${iV}${lV&&`: ${lV}`}`)
      }
      event(VV) {
        const GV = this.events.admit(VV);
        null !== GV && SV(GV)
      }
      restartWindow(VV) {
        this.frames.restart(), this.windowStart = VV;
        const GV = this.session,
          FV = (0, XV.g)();
        this.censusAtStart = null === GV || GV.isStopped || !0 !== (null === FV || void 0 === FV ? void 0 : FV.isCoreRunning) ? null : (0, yV.g)(FV.api), null === GV || GV.isStopped ? this.sampled = null : (this.sampled = GV, this.gpuTimed = GV.headerWord(KV.S.GpuTimed), this.gpuUs = GV.headerWord(KV.S.GpuFrameUs))
      }
      logLinks(VV) {
        const GV = window.bloxdRenderDebug;
        for (const iV of this.programLines.failures(null === GV || void 0 === GV ? void 0 : GV.linkFailures)) this.event(iV);
        for (const iV of this.programLines.linkLines(null === GV || void 0 === GV ? void 0 : GV.linkLines)) SV(iV);
        const FV = this.programLines.heldAtBackstop(null === GV || void 0 === GV ? void 0 : GV.heldAtBackstop);
        null !== FV && SV(FV);
        for (const iV of this.programLines.summaryLines(null === GV || void 0 === GV ? void 0 : GV.links, null === GV || void 0 === GV ? void 0 : GV.programUse, VV, this.hidden.totals(VV))) SV(iV);
        const kV = this.compileSummary.line(null === GV || void 0 === GV ? void 0 : GV.compiles, VV);
        if (null !== kV && SV(kV), void 0 !== (null === GV || void 0 === GV ? void 0 : GV.prejoin) && GV.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = GV.prejoin;
          const VV = (0, lV.k)();
          SV(`prejoin ${GV.prejoin}${null===VV?"":`; ${VV}`}`)
        }
        void 0 !== (null === GV || void 0 === GV ? void 0 : GV.underwaterPrewarm) && GV.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = GV.underwaterPrewarm, SV(`underwater ${GV.underwaterPrewarm}`))
      }
      logGrid() {
        var VV;
        const GV = null === (VV = window.bloxdRenderDebug) || void 0 === VV ? void 0 : VV.gridFaces;
        this.gridLogged || void 0 === GV || (this.gridLogged = !0, SV(`gl1 grid ${GV}`))
      }
      logRenderer() {
        var VV, GV;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const FV = window.bloxdRenderDebug,
          kV = (0, fV.B)(),
          iV = void 0 === (null === FV || void 0 === FV ? void 0 : FV.parallelCompile) ? "" : `; parallel compile ${FV.parallelCompile}`;
        SV(`renderer gl ${kV?`${kV.vendor} / ${kV.renderer}`:"(not read)"}; terrain fetch ${null!==(VV=null===FV||void 0===FV?void 0:FV.fetch)&&void 0!==VV?VV:"(not noted)"}${iV}`), SV(`renderer caps ${null!==(GV=null===FV||void 0===FV?void 0:FV.caps)&&void 0!==GV?GV:"(not noted)"}`), (0, lV.f)(this.webGpu) && SV(`prejoin held back: ${(0,lV.g)()?"the Android app's hold":"android_prejoin_warm_v1 off"} asked no stage before the join`)
      }
    }
    let HV = null;

    function nV(VV) {
      return (0, RV.g)(), HV ??= new PV(VV), HV
    }
  },
  7674: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    var kV = FV(5926);

    function iV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kV.e)();
      if (null === VV) return "backend: none picked (no renderer build)";
      const iV = VV.adapter ? `${VV.adapter.vendor}/${VV.adapter.architecture}` : "none",
        lV = null !== (GV = VV.featureLevel) && void 0 !== GV ? GV : VV.adapter ? "core" : "none",
        fV = null === FV ? "" : `, android_compat_webgpu_v1 ${FV}`;
      return `backend ${VV.backend}: reason ${VV.reason}, source ${VV.source}, adapter ${iV}, featureLevel ${lV}${fV}`
    }
  },
  55223: (VV, GV, FV) => {
    function kV(VV) {
      return `hidden ${VV.changes} changes, ${Math.round(VV.hiddenMs)} ms`
    }
    FV.d(GV, {
      b: () => iV,
      d: () => kV
    });
    class iV {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(VV) {
        this.changes++, document.hidden ? this.hiddenSinceMs = VV : this.hiddenSinceMs >= 0 && (this.hiddenMs += VV - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(VV) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? VV - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44326: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => lV,
      j: () => KV
    });
    var kV = FV(43945),
      iV = FV(41823);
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

    function lV(VV) {
      if (VV.queries.drawCensus() < kV.Cb.BYTES) return null;
      const GV = VV.memoryData(VV.scratch(), kV.Cb.BYTES, 4, "the draw census");
      return null === GV ? null : {
        terrainOpaque: kV.Cb.terrainOpaque(GV, 0),
        terrainTransparent: kV.Cb.terrainTransparent(GV, 0),
        terrainPack: kV.Cb.terrainPack(GV, 0),
        earthSky: kV.Cb.earthSky(GV, 0),
        skyMeshes: kV.Cb.skyMeshes(GV, 0),
        regular: kV.Cb.regular(GV, 0),
        thin: kV.Cb.thin(GV, 0),
        line: kV.Cb.line(GV, 0),
        text: kV.Cb.text(GV, 0),
        particles: kV.Cb.particles(GV, 0),
        terrainParts: kV.Cb.terrainParts(GV, 0),
        terrainCompiling: kV.Cb.terrainCompiling(GV, 0),
        ringCopiesMax: kV.Cb.ringCopiesMax(GV, 0),
        ringBusyWrites: kV.Cb.ringBusyWrites(GV, 0),
        glCalls: kV.Cb.glCalls(GV, 0),
        glDraws: kV.Cb.glDraws(GV, 0),
        glBufferBinds: kV.Cb.glBufferBinds(GV, 0),
        glRangeBinds: kV.Cb.glRangeBinds(GV, 0),
        glAttributes: kV.Cb.glAttributes(GV, 0),
        glUniforms: kV.Cb.glUniforms(GV, 0),
        glBufferWrites: kV.Cb.glBufferWrites(GV, 0),
        glBufferBytes: kV.Cb.glBufferBytes(GV, 0),
        glTextureUploads: kV.Cb.glTextureUploads(GV, 0),
        glTextureBytes: kV.Cb.glTextureBytes(GV, 0),
        glPrograms: kV.Cb.glPrograms(GV, 0),
        glTextureBinds: kV.Cb.glTextureBinds(GV, 0)
      }
    }

    function fV(VV) {
      const {
        terrainOpaque: GV,
        terrainTransparent: FV,
        earthSky: kV,
        skyMeshes: iV,
        regular: lV,
        thin: fV,
        line: KV,
        text: yV,
        particles: IV
      } = VV;
      return GV + FV + kV + iV + lV + fV + KV + yV + IV
    }

    function KV() {
      const VV = (0, iV.g)();
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.isCoreRunning) ? function(VV) {
        const GV = lV(VV);
        if (null === GV) return [];
        const {
          terrainOpaque: FV,
          terrainTransparent: kV,
          terrainPack: iV,
          earthSky: KV,
          skyMeshes: yV,
          regular: IV,
          thin: dV,
          line: XV,
          text: MV,
          particles: LV
        } = GV;
        return [{
          label: "Drawn",
          value: `${fV(GV)}`
        }, {
          label: "Terrain",
          value: `${FV} opaque / ${kV} transparent (${iV} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${IV} / ${dV}`
        }, {
          label: "Text / Lines",
          value: `${MV} / ${XV}`
        }, {
          label: "Sky / Particles",
          value: `${KV+yV} / ${LV}`
        }]
      }(VV.api) : []
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);