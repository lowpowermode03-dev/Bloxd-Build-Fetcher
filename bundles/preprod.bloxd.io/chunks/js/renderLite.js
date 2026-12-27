export const id = 67;
export const ids = [67];
export const modules = {
  55910: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      startRenderLite: () => TZ
    });
    var aZ = QZ(3416),
      sZ = QZ(2464),
      GZ = QZ(42420),
      pZ = QZ(796),
      yZ = QZ(8385),
      rZ = QZ(44893),
      NZ = QZ(8383),
      gZ = QZ(42254),
      IZ = QZ(42445),
      CZ = QZ(42371),
      KZ = QZ(44739),
      vZ = QZ(2275);
    var uZ = QZ(7422),
      qZ = QZ(55919);
    const zZ = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class hZ {
      constructor(ZZ) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = ZZ
      }
      line(ZZ, fZ) {
        const QZ = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === ZZ || ZZ === this.noted || fZ - this.atMs < QZ ? null : (this.noted = ZZ, this.lines++, this.atMs = fZ, `${this.label}: ${ZZ}`)
      }
    }
    class oZ {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new hZ("gl links"), this.programUse = new hZ("gl programs")
      }
      linkLines(ZZ) {
        if (!ZZ) return [];
        const [fZ, ...QZ] = ZZ.split("\n"), aZ = Number(fZ), sZ = aZ - this.linkLinesLogged, GZ = QZ.slice(Math.max(0, -sZ));
        return this.linkLinesLogged = aZ + QZ.length, sZ > 0 ? [`gl link lines: ${sZ} not logged`, ...GZ] : GZ
      }
      failures(ZZ) {
        const fZ = ZZ ? ZZ.split(" ") : [],
          QZ = fZ.slice(this.failuresLogged).map((ZZ => {
            var fZ;
            const [QZ, aZ] = ZZ.split(":"), sZ = null !== (fZ = zZ.get(QZ.slice(-1))) && void 0 !== fZ ? fZ : "";
            return `gl link failed: program row ${parseInt(QZ)}${sZ}, read ${aZ} ms after issue`
          }));
        return this.failuresLogged = fZ.length, QZ
      }
      heldAtBackstop(ZZ) {
        return this.heldLogged || void 0 === ZZ ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ZZ}`)
      }
      summaryLines(ZZ, fZ, QZ, aZ) {
        const sZ = this.links.line(ZZ, QZ);
        return [sZ && `${sZ}; tab ${(0,qZ.g)(aZ)}`, this.programUse.line(fZ, QZ)].filter((ZZ => null !== ZZ))
      }
    }
    var nZ = QZ(8105),
      JZ = QZ(13473);
    class cZ {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(ZZ) {
        this.lastEndMs = -1, this.afterVisibility = ZZ
      }
      frame(ZZ) {
        if (ZZ.nested) return "nested";
        const fZ = this.lastEndMs >= 0 ? ZZ.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = ZZ.coreEndMs, this.afterVisibility = !1, fZ
      }
    }

    function bZ(ZZ, fZ) {
      return "first" === ZZ ? "the first frame" : "visibility" === ZZ ? "the first frame since the tab was hidden or shown" : "nested" === ZZ ? "inside another frame's call" : `${(0,JZ.c)(ZZ)} ms since the last frame's call${fZ>0?` (${fZ} animation frames skipped)`:""}`
    }
    class AZ {
      constructor(ZZ, fZ) {
        this.max = ZZ, this.unlogged = fZ, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(ZZ) {
        return this.used++, this.used === this.max ? `${ZZ}; ${this.unlogged}` : ZZ
      }
    }
    class WZ {
      constructor() {
        this.firstMs = -1, this.gap = new cZ, this.lines = new AZ(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new AZ(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(ZZ, fZ) {
        this.viewMs < 0 && (this.viewMs = ZZ, this.hiddenAtViewMs = fZ)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(ZZ, fZ) {
        this.firstMs < 0 && (this.firstMs = ZZ.enteredMs, this.hiddenAtFirstMs = fZ.hiddenMs);
        const QZ = this.gap.frame(ZZ);
        if (fZ.hidden || ZZ.coreEndMs - ZZ.enteredMs < 100 && ("number" !== typeof QZ || QZ < 150)) return null;
        const aZ = this.viewMs >= 0 && ZZ.enteredMs >= this.viewMs ? ZZ.enteredMs - this.viewMs : null;
        if (null !== aZ && aZ - (fZ.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(SZ(ZZ, QZ, aZ)) : null;
        return ZZ.enteredMs - this.firstMs - (fZ.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(SZ(ZZ, QZ, aZ))
      }
    }

    function SZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const aZ = ZZ.coreReturnedMs - ZZ.coreStartMs,
        sZ = ZZ.tickUs / 1e3,
        GZ = ZZ.renderUs / 1e3,
        pZ = null === QZ ? "" : `, view +${Math.round(QZ)}`;
      return `slow frame +${Math.round(ZZ.enteredMs)} (${function(ZZ){switch(ZZ.caller){case"animationFrame":return ZZ.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ZZ)}, ${ZZ.kind}${pZ}): ${bZ(fZ,ZZ.skippedAnimationFrames)}; feeds ${(0,JZ.c)(ZZ.coreStartMs-ZZ.enteredMs)} ms, core ${(0,JZ.c)(aZ)} ms (before ticks ${(0,JZ.c)(Math.max(0,aZ-sZ-GZ))}, ${ZZ.ticks} ticks ${(0,JZ.c)(sZ)}, render ${(0,JZ.c)(GZ)}), events ${(0,JZ.c)(ZZ.coreEndMs-ZZ.coreReturnedMs)} ms; net ${(0,JZ.c)(ZZ.netUs/1e3)} ms, kept ${ZZ.netKept} B, streak ${ZZ.netStreak}${ZZ.netAll?", read all":""}` + function(ZZ) {
        if (0 === ZZ.renderUs) return "";
        const fZ = Math.max(0, ZZ.renderUs - ZZ.sendsUs - ZZ.prepUs - ZZ.drawUs - ZZ.emitUs);
        return `; render split: sends ${(0,JZ.c)(ZZ.sendsUs/1e3)}, prep ${(0,JZ.c)(ZZ.prepUs/1e3)}, gl ${(0,JZ.c)(ZZ.drawUs/1e3)}, emit ${(0,JZ.c)(ZZ.emitUs/1e3)}, other ${(0,JZ.c)(fZ/1e3)}`
      }(ZZ) + function(ZZ) {
        if (0 === ZZ.eventsReadMs) return "";
        const fZ = 0 === ZZ.afterWalkMs ? ZZ.coreEndMs : ZZ.afterWalkMs,
          QZ = ZZ.eventsReadMs - ZZ.coreReturnedMs;
        return `; events split: read ${(0,JZ.c)(QZ)}, walk ${(0,JZ.c)(fZ-ZZ.eventsReadMs)}, after ${(0,JZ.c)(ZZ.coreEndMs-fZ)}`
      }(ZZ)
    }
    const LZ = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      eZ = 2 ** 31;

    function MZ(ZZ, fZ) {
      const QZ = {};
      for (const aZ of LZ) {
        if (void 0 === fZ) {
          QZ[aZ] = ZZ[aZ];
          continue
        }
        const sZ = ZZ[aZ] - fZ[aZ] >>> 0;
        if (sZ >= eZ) return null;
        QZ[aZ] = sZ
      }
      return QZ
    }

    function XZ(ZZ) {
      return `${Math.round(ZZ/1024)} KB`
    }

    function dZ(ZZ) {
      const fZ = null === ZZ.draws ? "draws unread" : `${ZZ.draws} draws`;
      if (null === ZZ.gl) return `${ZZ.kind} ${fZ}, GL counts unread`;
      const QZ = ZZ.gl;
      return 0 === QZ.glCalls && null !== ZZ.draws && ZZ.draws > 0 ? `${ZZ.kind} ${fZ}` : `${ZZ.kind} ${fZ}, ${QZ.glCalls} GL calls, ${QZ.glBufferWrites} buffer writes ${XZ(QZ.glBufferBytes)}, ${QZ.glTextureUploads} texture uploads ${XZ(QZ.glTextureBytes)}, ${QZ.glPrograms} program switches`
    }
    class EZ {
      constructor() {
        this.gap = new cZ, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(ZZ, fZ) {
        const QZ = this.work(ZZ),
          aZ = this.gap.frame(ZZ);
        this.framesSeen = !0;
        let sZ = null;
        return ("number" === typeof aZ && aZ >= 1e3 || ZZ.coreEndMs - ZZ.enteredMs >= 1e3) && !fZ.hidden && this.lines < 10 && (this.lines++, sZ = function(ZZ, fZ, QZ, aZ) {
          const sZ = bZ(fZ, ZZ.skippedAnimationFrames),
            GZ = 0 === QZ.length ? "no frames before it seen" : QZ.map(dZ).join(" | ");
          return `stalled frame +${Math.round(ZZ.enteredMs)} (${ZZ.kind}): ${sZ}, call ${(0,JZ.c)(ZZ.coreEndMs-ZZ.enteredMs)} ms; the ${QZ.length} frames before, oldest first: ${GZ}; itself: ${dZ(aZ)}; ${function(ZZ){let fZ=0,QZ=0;for(const aZ of ZZ)fZ+=aZ.gpuTimed,QZ+=aZ.gpuUs;return 0===fZ?"gpu timer read none back":`gpu timer read ${fZ} back, mean ${(0,JZ.c)(QZ/fZ/1e3)} ms`}([...QZ,aZ])}`
        }(ZZ, aZ, this.before, QZ), 10 === this.lines && (sZ += "; later stalled frames unlogged")), this.before.push(QZ), this.before.length > 4 && this.before.shift(), sZ
      }
      work(ZZ) {
        const fZ = null === ZZ.census ? null : MZ(ZZ.census),
          QZ = null !== ZZ.census && null !== this.lastGl ? MZ(ZZ.census, this.lastGl) : null,
          aZ = null === this.lastGpuTimed ? 0 : ZZ.gpuTimed - this.lastGpuTimed >>> 0,
          sZ = null === this.lastGpuTimed ? 0 : ZZ.gpuUs - this.lastGpuUs >>> 0,
          GZ = aZ >= eZ || sZ >= eZ ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: aZ,
            gpuUs: sZ
          };
        return this.lastGl = fZ, this.lastGpuTimed = ZZ.gpuTimed, this.lastGpuUs = ZZ.gpuUs, {
          kind: ZZ.kind,
          draws: null === ZZ.census ? null : "drawn" === ZZ.kind ? (0, rZ.c)(ZZ.census) : 0,
          gl: QZ,
          ...GZ
        }
      }
    }
    class tZ {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(ZZ, fZ, QZ) {
        if ("none" !== fZ && (this.frames++, "paced" === fZ && this.paced++, "drawn" === fZ)) {
          if (this.drawn++, this.renderUs += QZ, this.renderUsMax = Math.max(this.renderUsMax, QZ), null !== this.lastDrawnMs) {
            const fZ = ZZ - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, fZ), fZ >= 50 && this.longGaps++
          }
          this.lastDrawnMs = ZZ
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const ZZ = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, ZZ
      }
    }

    function iZ(ZZ) {
      return (ZZ / 1048576).toFixed(1)
    }

    function HZ(ZZ, fZ) {
      const QZ = ZZ / fZ;
      return QZ >= 10 ? `${Math.round(QZ)}` : QZ.toFixed(1).replace(/\.0$/, "")
    }

    function PZ(ZZ, fZ) {
      return `${(ZZ/fZ/1024).toFixed(1)} KiB`
    }
    const UZ = [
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
      kZ = 2 ** 31;

    function VZ(ZZ, fZ) {
      const QZ = fZ.windowMs / 1e3,
        aZ = [`${Math.round(QZ)}s: ${ZZ.drawn} drawn (${(ZZ.drawn/QZ).toFixed(1)}/s), ${ZZ.paced} paced, ${ZZ.frames-ZZ.drawn-ZZ.paced} skipped`, `gap max ${Math.round(ZZ.gapMaxMs)} ms, ${ZZ.longGaps} over 50 ms`, `render cpu ${ZZ.drawn?(ZZ.renderUs/ZZ.drawn/1e3).toFixed(2):"-"} ms mean, ${(ZZ.renderUsMax/1e3).toFixed(1)} max`];
      null !== fZ.gpu && aZ.push(`gpu ${fZ.gpu.timed?(fZ.gpu.us/fZ.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${fZ.gpu.timed} timed`);
      const sZ = fZ.census;
      aZ.push(null === sZ ? "draws none yet" : `draws ${(0,rZ.c)(sZ)} (terrain ${sZ.terrainOpaque}+${sZ.terrainTransparent}, pack ${sZ.terrainPack}, meshes ${sZ.regular+sZ.thin+sZ.line+sZ.text} (${sZ.text} text, ${sZ.thin} thin, ${sZ.line} line), sky ${sZ.earthSky+sZ.skyMeshes}, particles ${sZ.particles})`), null !== sZ && sZ.ringCopiesMax > 0 && aZ.push(`frame rings ${sZ.ringCopiesMax} copies max, ${sZ.ringBusyWrites} busy writes so far`);
      const GZ = null !== sZ && null !== fZ.censusBefore ? function(ZZ, fZ, QZ) {
        const aZ = QZ => fZ[QZ] - ZZ[QZ] >>> 0,
          sZ = aZ("glCalls");
        if (QZ <= 0 || 0 === sZ || sZ >= kZ) return null;
        let GZ = sZ;
        const pZ = [];
        for (const [yZ, rZ, NZ] of UZ) {
          const ZZ = aZ(yZ),
            fZ = void 0 === NZ ? 0 : aZ(NZ);
          if (GZ -= ZZ, GZ < 0 || fZ >= kZ) return null;
          pZ.push(`${rZ} ${HZ(ZZ,QZ)}${void 0===NZ?"":` of ${PZ(fZ,QZ)}`}`)
        }
        return `gl calls ${HZ(sZ,QZ)} a drawn frame (${pZ.join(", ")}, other ${HZ(GZ,QZ)})`
      }(fZ.censusBefore, sZ, ZZ.drawn) : null;
      null !== GZ && aZ.push(GZ);
      const pZ = null === fZ.gpuBytesBefore ? "" : ` (${fZ.gpuBytes>=fZ.gpuBytesBefore?"+":"-"}${iZ(Math.abs(fZ.gpuBytes-fZ.gpuBytesBefore))})`;
      return aZ.push(`gpu mem ${iZ(fZ.gpuBytes)} MiB${pZ}`), aZ.push(`pending ${fZ.pending}`, "terrain " + (fZ.terrainDrawn ? "drawn" : "not drawn yet")), fZ.eventsUnlogged > 0 && aZ.push(`${fZ.eventsUnlogged} events unlogged`), aZ.join("; ")
    }
    class DZ {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(ZZ) {
        return this.logged >= 20 || this.seen.has(ZZ) ? (this.unlogged++, null) : (this.seen.add(ZZ), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ZZ}` : ZZ)
      }
      takeUnlogged() {
        const ZZ = this.unlogged;
        return this.unlogged = 0, ZZ
      }
    }

    function YZ(ZZ) {
      (0, vZ.i)("renderlite", ZZ)
    }
    class OZ {
      constructor(ZZ) {
        this.frames = new tZ, this.slowFrames = new WZ, this.stalls = new EZ, this.decodeLines = 0, this.events = new DZ, this.programLines = new oZ, this.compileSummary = new hZ("webgpu compiles"), this.hidden = new qZ.c, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = ZZ => {
          const fZ = this.decodeLines < 20 ? function(ZZ) {
            var fZ;
            const QZ = ZZ.returnedMs - ZZ.startMs;
            return QZ < 20 && ZZ.width * ZZ.height * 4 < 1048576 ? null : `image decode ${null===ZZ.url?"bytes":null!==(fZ=ZZ.url.split("?")[0].split("/").pop())&&void 0!==fZ?fZ:ZZ.url} ${ZZ.width}x${ZZ.height} (${Math.round(ZZ.bytes/1024)} KB PNG) +${Math.round(ZZ.startMs)}: call ${(0,JZ.c)(QZ)} ms, bitmap ${(0,JZ.c)(ZZ.resolvedMs-ZZ.returnedMs)} ms after`
          }(ZZ) : null;
          null !== fZ && (this.decodeLines++, YZ(fZ))
        }, this.visibilityChanged = () => {
          const ZZ = performance.now();
          this.hidden.changed(ZZ), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(ZZ)
        }, this.oC = () => {
          var ZZ, fZ;
          const QZ = this.session,
            sZ = (0, IZ.h)(),
            GZ = performance.now();
          var pZ;
          if (this.logLinks(GZ), this.logGrid(), null === QZ || QZ.isStopped || !0 !== (null === sZ || void 0 === sZ ? void 0 : sZ.isCoreRunning)) return null === (pZ = window.bloxdRenderDebug) || void 0 === pZ || delete pZ.meshMaterials, void this.restartWindow(GZ);
          if (document.hidden) return;
          if (GZ - this.windowStart < 2500) return;
          if (! function(ZZ) {
              return ZZ < 12 || (ZZ - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const NZ = QZ.headerWord(yZ.fb.GpuTimed),
            CZ = QZ.headerWord(yZ.fb.GpuFrameUs),
            KZ = this.sampled === QZ ? {
              timed: NZ - this.gpuTimed >>> 0,
              us: CZ - this.gpuUs >>> 0
            } : null,
            vZ = (0, rZ.g)(sZ.api),
            uZ = this.sampled === QZ ? this.censusAtStart : null;
          this.censusAtStart = vZ, this.sampled = QZ, this.gpuTimed = NZ, this.gpuUs = CZ;
          const qZ = null !== (ZZ = null === (fZ = (0, gZ.qb)((0, aZ.z)())) || void 0 === fZ ? void 0 : fZ.mY()) && void 0 !== ZZ ? ZZ : 0;
          YZ(VZ(this.frames.take(), {
            windowMs: GZ - this.windowStart,
            gpu: KZ,
            census: vZ,
            censusBefore: uZ,
            gpuBytes: qZ,
            gpuBytesBefore: this.gpuBytes,
            pending: QZ.headerWord(yZ.fb.RenderPending),
            terrainDrawn: 0 !== (QZ.headerWord(yZ.fb.LoadSteps) & yZ.rb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged()
          }));
          const zZ = window.bloxdRenderDebug;
          void 0 !== (null === zZ || void 0 === zZ ? void 0 : zZ.meshMaterials) && (YZ(`mesh materials ${zZ.meshMaterials}`), delete zZ.meshMaterials), this.gpuBytes = qZ, this.windowStart = GZ
        }, this.webGpu = "webgpu" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend), YZ(`${(0,nZ.c)(ZZ)}; client ${sZ.q.client} (${sZ.q.reason})`), setInterval(this.oC, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, KZ.r)(this.decoded)
      }
      frame(ZZ, fZ, QZ) {
        const aZ = performance.now();
        var sZ;
        this.session !== ZZ && (null === (sZ = window.bloxdRenderDebug) || void 0 === sZ || delete sZ.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), ZZ.timesEvents = !0);
        this.session = ZZ;
        const GZ = ZZ.headerWord(yZ.fb.RenderUs);
        this.frames.frame(QZ.coreStartMs, fZ, "drawn" === fZ ? GZ : 0);
        const pZ = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(aZ).hiddenMs
          },
          NZ = this.slowFrames.frame({
            ...QZ,
            coreReturnedMs: ZZ.coreReturnedMs,
            coreEndMs: aZ,
            tickUs: ZZ.headerWord(yZ.fb.TickUs),
            renderUs: GZ,
            ticks: ZZ.headerWord(yZ.fb.TicksRun),
            kind: fZ,
            netUs: ZZ.headerWord(yZ.fb.NetDrainUs),
            netKept: ZZ.headerWord(yZ.fb.NetInKept),
            netStreak: ZZ.headerWord(yZ.fb.NetKeptStreak),
            sendsUs: ZZ.headerWord(yZ.fb.RenderSendsUs),
            prepUs: ZZ.headerWord(yZ.fb.RenderPrepUs),
            drawUs: ZZ.headerWord(yZ.fb.RenderDrawUs),
            emitUs: ZZ.headerWord(yZ.fb.RenderEmitUs),
            eventsReadMs: ZZ.eventsReadMs,
            afterWalkMs: ZZ.afterWalkMs
          }, pZ);
        null !== NZ && YZ(NZ);
        const gZ = (0, IZ.h)(),
          CZ = this.stalls.frame({
            ...QZ,
            coreEndMs: aZ,
            kind: fZ,
            census: !0 === (null === gZ || void 0 === gZ ? void 0 : gZ.isCoreRunning) ? (0, rZ.g)(gZ.api) : null,
            gpuTimed: ZZ.headerWord(yZ.fb.GpuTimed),
            gpuUs: ZZ.headerWord(yZ.fb.GpuFrameUs)
          }, pZ);
        null !== CZ && YZ(CZ)
      }
      coreErrors(ZZ) {
        for (const {
            code: aZ,
            detail: sZ
          }
          of ZZ) {
          var fZ, QZ;
          if (aZ >= yZ.H.RenderDeviceLost && aZ <= yZ.H.RenderSerialLinks) this.event(`render error ${(0,NZ.te)(aZ)}${null!==(fZ=null===(QZ=(0,CZ.i)(aZ,sZ))||void 0===QZ?void 0:QZ.words)&&void 0!==fZ?fZ:""} (detail ${sZ})`)
        }
      }
      reload(ZZ, fZ, QZ, aZ) {
        this.censusAtStart = null, this.event(`render reload: ${ZZ?"webgpu":"gl"} ${QZ}, losses ${fZ}${void 0===aZ?"":`: ${aZ}`}`)
      }
      glContextLost(ZZ, fZ, QZ) {
        const aZ = null === fZ || void 0 === fZ ? void 0 : fZ.split(" "),
          sZ = 3 === (null === aZ || void 0 === aZ ? void 0 : aZ.length) ? `vertex arrays ${aZ[0]}, keyed draws peak ${aZ[1]} (sweep floor ${aZ[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${ZZ?"in game":"at home"}: ${sZ}, render distance ${null!==QZ&&void 0!==QZ?QZ:"none"}`)
      }
      playable(ZZ) {
        YZ(function(ZZ) {
          let {
            at: fZ,
            sinceBoundMs: QZ,
            rendererBound: aZ,
            shownBy: sZ
          } = ZZ;
          return `first view playable at ${fZ} ms, ${null===QZ?"player never bound":`${Math.round(QZ)} ms since the player was bound`}, ${null!==sZ?`by the ${sZ.backstop} backstop, ${sZ.cause}`:aZ?"drawn whole":"no renderer"}`
        }(ZZ)), this.slowFrames.viewed(ZZ.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(ZZ) {
        let {
          site: fZ,
          error: QZ,
          header: aZ
        } = ZZ;
        const sZ = null !== aZ && 0 !== aZ.lastError ? `, last error ${(0,NZ.te)(aZ.lastError)} (detail ${aZ.lastErrorDetail})` : "",
          GZ = QZ instanceof Error ? `${QZ.name}: ${QZ.message}` : null === QZ || void 0 === QZ ? "" : String(QZ);
        this.event(`core stopped at ${fZ}${sZ}${GZ&&`: ${GZ}`}`)
      }
      event(ZZ) {
        const fZ = this.events.admit(ZZ);
        null !== fZ && YZ(fZ)
      }
      restartWindow(ZZ) {
        this.frames.restart(), this.windowStart = ZZ;
        const fZ = this.session,
          QZ = (0, IZ.h)();
        this.censusAtStart = null === fZ || fZ.isStopped || !0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.isCoreRunning) ? null : (0, rZ.g)(QZ.api), null === fZ || fZ.isStopped ? this.sampled = null : (this.sampled = fZ, this.gpuTimed = fZ.headerWord(yZ.fb.GpuTimed), this.gpuUs = fZ.headerWord(yZ.fb.GpuFrameUs))
      }
      logLinks(ZZ) {
        const fZ = window.bloxdRenderDebug;
        for (const sZ of this.programLines.failures(null === fZ || void 0 === fZ ? void 0 : fZ.linkFailures)) this.event(sZ);
        for (const sZ of this.programLines.linkLines(null === fZ || void 0 === fZ ? void 0 : fZ.linkLines)) YZ(sZ);
        const QZ = this.programLines.heldAtBackstop(null === fZ || void 0 === fZ ? void 0 : fZ.heldAtBackstop);
        null !== QZ && YZ(QZ);
        for (const sZ of this.programLines.summaryLines(null === fZ || void 0 === fZ ? void 0 : fZ.links, null === fZ || void 0 === fZ ? void 0 : fZ.programUse, ZZ, this.hidden.totals(ZZ))) YZ(sZ);
        const aZ = this.compileSummary.line(null === fZ || void 0 === fZ ? void 0 : fZ.compiles, ZZ);
        if (null !== aZ && YZ(aZ), void 0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.prejoin) && fZ.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = fZ.prejoin;
          const ZZ = (0, GZ.f)();
          YZ(`prejoin ${fZ.prejoin}${null===ZZ?"":`; ${ZZ}`}`)
        }
        void 0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.underwaterPrewarm) && fZ.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = fZ.underwaterPrewarm, YZ(`underwater ${fZ.underwaterPrewarm}`))
      }
      logGrid() {
        var ZZ;
        const fZ = null === (ZZ = window.bloxdRenderDebug) || void 0 === ZZ ? void 0 : ZZ.gridFaces;
        this.gridLogged || void 0 === fZ || (this.gridLogged = !0, YZ(`gl1 grid ${fZ}`))
      }
      logRenderer() {
        var ZZ, fZ;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const QZ = window.bloxdRenderDebug,
          aZ = (0, pZ.B)(),
          sZ = void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ.parallelCompile) ? "" : `; parallel compile ${QZ.parallelCompile}`;
        YZ(`renderer gl ${aZ?`${aZ.vendor} / ${aZ.renderer}`:"(not read)"}; terrain fetch ${null!==(ZZ=null===QZ||void 0===QZ?void 0:QZ.fetch)&&void 0!==ZZ?ZZ:"(not noted)"}${sZ}`), YZ(`renderer caps ${null!==(fZ=null===QZ||void 0===QZ?void 0:QZ.caps)&&void 0!==fZ?fZ:"(not noted)"}`), (0, GZ.b)(this.webGpu) && YZ("prejoin held back: the Android app's hold asked no stage before the join")
      }
    }
    let FZ = null;

    function TZ(ZZ) {
      return (0, uZ.d)(), FZ ??= new OZ(ZZ), FZ
    }
  },
  8105: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ
    });
    var aZ = QZ(6322);

    function sZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, aZ.c)();
      if (null === ZZ) return "backend: none picked (no renderer build)";
      const sZ = ZZ.adapter ? `${ZZ.adapter.vendor}/${ZZ.adapter.architecture}` : "none",
        GZ = null !== (fZ = ZZ.featureLevel) && void 0 !== fZ ? fZ : ZZ.adapter ? "core" : "none",
        pZ = null === QZ ? "" : `, android_compat_webgpu_v1 ${QZ}`;
      return `backend ${ZZ.backend}: reason ${ZZ.reason}, source ${ZZ.source}, adapter ${sZ}, featureLevel ${GZ}${pZ}`
    }
  },
  55919: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return `hidden ${ZZ.changes} changes, ${Math.round(ZZ.hiddenMs)} ms`
    }
    QZ.d(fZ, {
      c: () => sZ,
      g: () => aZ
    });
    class sZ {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ZZ) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ZZ : this.hiddenSinceMs >= 0 && (this.hiddenMs += ZZ - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ZZ) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ZZ - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44893: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      g: () => GZ,
      k: () => yZ
    });
    var aZ = QZ(44456),
      sZ = QZ(42445);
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

    function GZ(ZZ) {
      if (ZZ.queries.drawCensus() < aZ.Bb.BYTES) return null;
      const fZ = ZZ.memoryData(ZZ.scratch(), aZ.Bb.BYTES, 4, "the draw census");
      return null === fZ ? null : {
        terrainOpaque: aZ.Bb.terrainOpaque(fZ, 0),
        terrainTransparent: aZ.Bb.terrainTransparent(fZ, 0),
        terrainPack: aZ.Bb.terrainPack(fZ, 0),
        earthSky: aZ.Bb.earthSky(fZ, 0),
        skyMeshes: aZ.Bb.skyMeshes(fZ, 0),
        regular: aZ.Bb.regular(fZ, 0),
        thin: aZ.Bb.thin(fZ, 0),
        line: aZ.Bb.line(fZ, 0),
        text: aZ.Bb.text(fZ, 0),
        particles: aZ.Bb.particles(fZ, 0),
        terrainParts: aZ.Bb.terrainParts(fZ, 0),
        terrainCompiling: aZ.Bb.terrainCompiling(fZ, 0),
        ringCopiesMax: aZ.Bb.ringCopiesMax(fZ, 0),
        ringBusyWrites: aZ.Bb.ringBusyWrites(fZ, 0),
        glCalls: aZ.Bb.glCalls(fZ, 0),
        glDraws: aZ.Bb.glDraws(fZ, 0),
        glBufferBinds: aZ.Bb.glBufferBinds(fZ, 0),
        glRangeBinds: aZ.Bb.glRangeBinds(fZ, 0),
        glAttributes: aZ.Bb.glAttributes(fZ, 0),
        glUniforms: aZ.Bb.glUniforms(fZ, 0),
        glBufferWrites: aZ.Bb.glBufferWrites(fZ, 0),
        glBufferBytes: aZ.Bb.glBufferBytes(fZ, 0),
        glTextureUploads: aZ.Bb.glTextureUploads(fZ, 0),
        glTextureBytes: aZ.Bb.glTextureBytes(fZ, 0),
        glPrograms: aZ.Bb.glPrograms(fZ, 0),
        glTextureBinds: aZ.Bb.glTextureBinds(fZ, 0)
      }
    }

    function pZ(ZZ) {
      const {
        terrainOpaque: fZ,
        terrainTransparent: QZ,
        earthSky: aZ,
        skyMeshes: sZ,
        regular: GZ,
        thin: pZ,
        line: yZ,
        text: rZ,
        particles: NZ
      } = ZZ;
      return fZ + QZ + aZ + sZ + GZ + pZ + yZ + rZ + NZ
    }

    function yZ() {
      const ZZ = (0, sZ.h)();
      return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isCoreRunning) ? function(ZZ) {
        const fZ = GZ(ZZ);
        if (null === fZ) return [];
        const {
          terrainOpaque: QZ,
          terrainTransparent: aZ,
          terrainPack: sZ,
          earthSky: yZ,
          skyMeshes: rZ,
          regular: NZ,
          thin: gZ,
          line: IZ,
          text: CZ,
          particles: KZ
        } = fZ;
        return [{
          label: "Drawn",
          value: `${pZ(fZ)}`
        }, {
          label: "Terrain",
          value: `${QZ} opaque / ${aZ} transparent (${sZ} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${NZ} / ${gZ}`
        }, {
          label: "Text / Lines",
          value: `${CZ} / ${IZ}`
        }, {
          label: "Sky / Particles",
          value: `${yZ+rZ} / ${KZ}`
        }]
      }(ZZ.api) : []
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);