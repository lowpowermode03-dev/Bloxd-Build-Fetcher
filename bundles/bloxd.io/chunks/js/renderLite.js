export const id = 68;
export const ids = [68];
export const modules = {
  56093: (KK, wK, iK) => {
    iK.d(wK, {
      startRenderLite: () => TK
    });
    var pK = iK(4146),
      aK = iK(2578),
      AK = iK(6497),
      XK = iK(746),
      VK = iK(8645),
      rK = iK(44858),
      QK = iK(8638),
      WK = iK(42202),
      UK = iK(42387),
      vK = iK(42303),
      sK = iK(44704),
      jK = iK(2373);
    var tK = iK(7649),
      RK = iK(44721);
    const cK = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class PK {
      constructor(KK) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = KK
      }
      line(KK, wK) {
        const iK = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === KK || KK === this.noted || wK - this.atMs < iK ? null : (this.noted = KK, this.lines++, this.atMs = wK, `${this.label}: ${KK}`)
      }
    }
    class uK {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(KK) {
        const wK = null === KK || void 0 === KK ? void 0 : KK.compilesRunning;
        if (void 0 === KK || void 0 === wK) return [];
        const iK = wK === this.running && wK !== this.runningLogged && !wK.startsWith("running 0;");
        this.running = wK;
        const pK = [];
        let aK = "";
        const AK = KK => {
          "" !== aK && this.text(`${aK} ${KK}`, wK).length > 350 && (pK.push(this.logged(aK, wK)), aK = ""), aK += "" === aK ? KK : ` ${KK}`
        };
        let XK = 0,
          VK = 0,
          rK = 0;
        for (let UK = KK[`compileTime${this.entriesLogged}`]; void 0 !== UK; UK = KK[`compileTime${this.entriesLogged}`]) {
          var QK, WK;
          this.entriesLogged++;
          const KK = /:(\d+)(-\S+)?$/.exec(UK),
            wK = Number(null !== (QK = null === KK || void 0 === KK ? void 0 : KK[1]) && void 0 !== QK ? QK : 1 / 0),
            iK = null !== (WK = null === KK || void 0 === KK ? void 0 : KK[2]) && void 0 !== WK ? WK : "";
          wK >= 250 || iK.endsWith("-failed") ? AK(UK) : (XK++, "-blocking" === iK && (VK++, rK += wK))
        }
        return XK > 0 && AK(`+${XK} under 250 ms${VK>0?`, ${VK} blocking ${rK} ms`:""}`), "" !== aK ? pK.push(this.logged(aK, wK)) : iK && this.stuckLines < 20 && (this.stuckLines++, pK.push(this.logged("none ended", wK))), pK
      }
      soFar(KK) {
        var wK, iK;
        const pK = null === KK || void 0 === KK ? void 0 : KK.compilesRunning;
        if (void 0 === pK) return null;
        return `compiles running ${null!==(wK=null===(iK=/^running (\d+)/.exec(pK))||void 0===iK?void 0:iK[1])&&void 0!==wK?wK:"?"}${pK.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(KK, wK) {
        return `webgpu compile times ${this.linesLogged+1}: ${KK}; ${wK}`
      }
      logged(KK, wK) {
        const iK = this.text(KK, wK);
        return this.linesLogged++, this.runningLogged = wK, iK
      }
    }
    class YK {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new PK("gl links"), this.programUse = new PK("gl programs")
      }
      linkLines(KK) {
        if (!KK) return [];
        const [wK, ...iK] = KK.split("\n"), pK = Number(wK), aK = pK - this.linkLinesLogged, AK = iK.slice(Math.max(0, -aK));
        return this.linkLinesLogged = pK + iK.length, aK > 0 ? [`gl link lines: ${aK} not logged`, ...AK] : AK
      }
      failures(KK) {
        const wK = KK ? KK.split(" ") : [],
          iK = wK.slice(this.failuresLogged).map((KK => {
            var wK;
            const [iK, pK] = KK.split(":"), aK = null !== (wK = cK.get(iK.slice(-1))) && void 0 !== wK ? wK : "";
            return `gl link failed: program row ${parseInt(iK)}${aK}, read ${pK} ms after issue`
          }));
        return this.failuresLogged = wK.length, iK
      }
      heldAtBackstop(KK) {
        return this.heldLogged || void 0 === KK ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${KK}`)
      }
      summaryLines(KK, wK, iK, pK) {
        const aK = this.links.line(KK, iK);
        return [aK && `${aK}; tab ${(0,RK.f)(pK)}`, this.programUse.line(wK, iK)].filter((KK => null !== KK))
      }
    }
    var qK = iK(8342),
      gK = iK(13854);
    class IK {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(KK) {
        this.lastEndMs = -1, this.afterVisibility = KK
      }
      frame(KK) {
        if (KK.nested) return "nested";
        const wK = this.lastEndMs >= 0 ? KK.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = KK.coreEndMs, this.afterVisibility = !1, wK
      }
    }

    function LK(KK, wK) {
      return "first" === KK ? "the first frame" : "visibility" === KK ? "the first frame since the tab was hidden or shown" : "nested" === KK ? "inside another frame's call" : `${(0,gK.b)(KK)} ms since the last frame's call${wK>0?` (${wK} animation frames skipped)`:""}`
    }
    class HK {
      constructor(KK, wK) {
        this.max = KK, this.unlogged = wK, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(KK) {
        return this.used++, this.used === this.max ? `${KK}; ${this.unlogged}` : KK
      }
    }
    class hK {
      constructor() {
        this.firstMs = -1, this.gap = new IK, this.lines = new HK(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new HK(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(KK, wK) {
        this.viewMs < 0 && (this.viewMs = KK, this.hiddenAtViewMs = wK)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(KK, wK) {
        this.firstMs < 0 && (this.firstMs = KK.enteredMs, this.hiddenAtFirstMs = wK.hiddenMs);
        const iK = this.gap.frame(KK);
        if (wK.hidden || KK.coreEndMs - KK.enteredMs < 100 && ("number" !== typeof iK || iK < 150)) return null;
        const pK = this.viewMs >= 0 && KK.enteredMs >= this.viewMs ? KK.enteredMs - this.viewMs : null;
        if (null !== pK && pK - (wK.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(NK(KK, iK, pK)) : null;
        return KK.enteredMs - this.firstMs - (wK.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(NK(KK, iK, pK))
      }
    }

    function NK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pK = KK.coreReturnedMs - KK.coreStartMs,
        aK = KK.tickUs / 1e3,
        AK = KK.renderUs / 1e3,
        XK = null === iK ? "" : `, view +${Math.round(iK)}`;
      return `slow frame +${Math.round(KK.enteredMs)} (${function(KK){switch(KK.caller){case"animationFrame":return KK.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(KK)}, ${KK.kind}${XK}): ${LK(wK,KK.skippedAnimationFrames)}; feeds ${(0,gK.b)(KK.coreStartMs-KK.enteredMs)} ms, core ${(0,gK.b)(pK)} ms (before ticks ${(0,gK.b)(Math.max(0,pK-aK-AK))}, ${KK.ticks} ticks ${(0,gK.b)(aK)}, render ${(0,gK.b)(AK)}), events ${(0,gK.b)(KK.coreEndMs-KK.coreReturnedMs)} ms; net ${(0,gK.b)(KK.netUs/1e3)} ms, kept ${KK.netKept} B, streak ${KK.netStreak}${KK.netAll?", read all":""}` + function(KK) {
        if (0 === KK.renderUs) return "";
        const wK = Math.max(0, KK.renderUs - KK.sendsUs - KK.prepUs - KK.drawUs - KK.emitUs);
        return `; render split: sends ${(0,gK.b)(KK.sendsUs/1e3)}, prep ${(0,gK.b)(KK.prepUs/1e3)}, gl ${(0,gK.b)(KK.drawUs/1e3)}, emit ${(0,gK.b)(KK.emitUs/1e3)}, other ${(0,gK.b)(wK/1e3)}`
      }(KK) + function(KK) {
        if (0 === KK.eventsReadMs) return "";
        const wK = 0 === KK.afterWalkMs ? KK.coreEndMs : KK.afterWalkMs,
          iK = KK.eventsReadMs - KK.coreReturnedMs;
        return `; events split: read ${(0,gK.b)(iK)}, walk ${(0,gK.b)(wK-KK.eventsReadMs)}, after ${(0,gK.b)(KK.coreEndMs-wK)}`
      }(KK)
    }
    const bK = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      CK = 2 ** 31;

    function DK(KK, wK) {
      const iK = {};
      for (const pK of bK) {
        if (void 0 === wK) {
          iK[pK] = KK[pK];
          continue
        }
        const aK = KK[pK] - wK[pK] >>> 0;
        if (aK >= CK) return null;
        iK[pK] = aK
      }
      return iK
    }

    function JK(KK) {
      return `${Math.round(KK/1024)} KB`
    }

    function MK(KK) {
      const wK = null === KK.draws ? "draws unread" : `${KK.draws} draws`;
      if (null === KK.gl) return `${KK.kind} ${wK}, GL counts unread`;
      const iK = KK.gl;
      return 0 === iK.glCalls && null !== KK.draws && KK.draws > 0 ? `${KK.kind} ${wK}` : `${KK.kind} ${wK}, ${iK.glCalls} GL calls, ${iK.glBufferWrites} buffer writes ${JK(iK.glBufferBytes)}, ${iK.glTextureUploads} texture uploads ${JK(iK.glTextureBytes)}, ${iK.glPrograms} program switches`
    }
    class OK {
      constructor() {
        this.gap = new IK, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(KK, wK) {
        const iK = this.work(KK),
          pK = this.gap.frame(KK);
        this.framesSeen = !0;
        let aK = null;
        return ("number" === typeof pK && pK >= 1e3 || KK.coreEndMs - KK.enteredMs >= 1e3) && !wK.hidden && this.lines < 10 && (this.lines++, aK = function(KK, wK, iK, pK) {
          const aK = LK(wK, KK.skippedAnimationFrames),
            AK = 0 === iK.length ? "no frames before it seen" : iK.map(MK).join(" | ");
          return `stalled frame +${Math.round(KK.enteredMs)} (${KK.kind}): ${aK}, call ${(0,gK.b)(KK.coreEndMs-KK.enteredMs)} ms; the ${iK.length} frames before, oldest first: ${AK}; itself: ${MK(pK)}; ${function(KK){let wK=0,iK=0;for(const pK of KK)wK+=pK.gpuTimed,iK+=pK.gpuUs;return 0===wK?"gpu timer read none back":`gpu timer read ${wK} back, mean ${(0,gK.b)(iK/wK/1e3)} ms`}([...iK,pK])}`
        }(KK, pK, this.before, iK), 10 === this.lines && (aK += "; later stalled frames unlogged")), this.before.push(iK), this.before.length > 4 && this.before.shift(), aK
      }
      work(KK) {
        const wK = null === KK.census ? null : DK(KK.census),
          iK = null !== KK.census && null !== this.lastGl ? DK(KK.census, this.lastGl) : null,
          pK = null === this.lastGpuTimed ? 0 : KK.gpuTimed - this.lastGpuTimed >>> 0,
          aK = null === this.lastGpuTimed ? 0 : KK.gpuUs - this.lastGpuUs >>> 0,
          AK = pK >= CK || aK >= CK ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: pK,
            gpuUs: aK
          };
        return this.lastGl = wK, this.lastGpuTimed = KK.gpuTimed, this.lastGpuUs = KK.gpuUs, {
          kind: KK.kind,
          draws: null === KK.census ? null : "drawn" === KK.kind ? (0, rK.e)(KK.census) : 0,
          gl: iK,
          ...AK
        }
      }
    }
    class dK {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(KK, wK, iK) {
        if ("none" !== wK && (this.frames++, "paced" === wK && this.paced++, "drawn" === wK)) {
          if (this.drawn++, this.renderUs += iK, this.renderUsMax = Math.max(this.renderUsMax, iK), null !== this.lastDrawnMs) {
            const wK = KK - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, wK), wK >= 50 && this.longGaps++
          }
          this.lastDrawnMs = KK
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const KK = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, KK
      }
    }

    function fK(KK) {
      return (KK / 1048576).toFixed(1)
    }

    function eK(KK, wK) {
      const iK = KK / wK;
      return iK >= 10 ? `${Math.round(iK)}` : iK.toFixed(1).replace(/\.0$/, "")
    }

    function oK(KK, wK) {
      return `${(KK/wK/1024).toFixed(1)} KiB`
    }
    const FK = [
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
      ZK = 2 ** 31;

    function xK(KK, wK) {
      const iK = wK.windowMs / 1e3,
        pK = [`${Math.round(iK)}s: ${KK.drawn} drawn (${(KK.drawn/iK).toFixed(1)}/s), ${KK.paced} paced, ${KK.frames-KK.drawn-KK.paced} skipped`, `gap max ${Math.round(KK.gapMaxMs)} ms, ${KK.longGaps} over 50 ms`, ...null === wK.compiles ? [] : [wK.compiles], `render cpu ${KK.drawn?(KK.renderUs/KK.drawn/1e3).toFixed(2):"-"} ms mean, ${(KK.renderUsMax/1e3).toFixed(1)} max`];
      null !== wK.gpu && pK.push(`gpu ${wK.gpu.timed?(wK.gpu.us/wK.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${wK.gpu.timed} timed`);
      const aK = wK.census;
      pK.push(null === aK ? "draws none yet" : `draws ${(0,rK.e)(aK)} (terrain ${aK.terrainOpaque}+${aK.terrainTransparent}, pack ${aK.terrainPack}, meshes ${aK.regular+aK.thin+aK.line+aK.text} (${aK.text} text, ${aK.thin} thin, ${aK.line} line), sky ${aK.earthSky+aK.skyMeshes}, particles ${aK.particles})`), null !== aK && aK.ringCopiesMax > 0 && pK.push(`frame rings ${aK.ringCopiesMax} copies max, ${aK.ringBusyWrites} busy writes so far`);
      const AK = null !== aK && null !== wK.censusBefore ? function(KK, wK, iK) {
        const pK = iK => wK[iK] - KK[iK] >>> 0,
          aK = pK("glCalls");
        if (iK <= 0 || 0 === aK || aK >= ZK) return null;
        let AK = aK;
        const XK = [];
        for (const [VK, rK, QK] of FK) {
          const KK = pK(VK),
            wK = void 0 === QK ? 0 : pK(QK);
          if (AK -= KK, AK < 0 || wK >= ZK) return null;
          XK.push(`${rK} ${eK(KK,iK)}${void 0===QK?"":` of ${oK(wK,iK)}`}`)
        }
        return `gl calls ${eK(aK,iK)} a drawn frame (${XK.join(", ")}, other ${eK(AK,iK)})`
      }(wK.censusBefore, aK, KK.drawn) : null;
      null !== AK && pK.push(AK);
      const XK = null === wK.gpuBytesBefore ? "" : ` (${wK.gpuBytes>=wK.gpuBytesBefore?"+":"-"}${fK(Math.abs(wK.gpuBytes-wK.gpuBytesBefore))})`;
      return pK.push(`gpu mem ${fK(wK.gpuBytes)} MiB${XK}`), pK.push(`pending ${wK.pending}`, "terrain " + (wK.terrainDrawn ? "drawn" : "not drawn yet")), wK.eventsUnlogged > 0 && pK.push(`${wK.eventsUnlogged} events unlogged`), pK.join("; ")
    }
    class yK {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(KK) {
        return this.logged >= 20 || this.seen.has(KK) ? (this.unlogged++, null) : (this.seen.add(KK), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${KK}` : KK)
      }
      takeUnlogged() {
        const KK = this.unlogged;
        return this.unlogged = 0, KK
      }
    }

    function zK(KK) {
      (0, jK.l)("renderlite", KK)
    }
    class SK {
      constructor(KK) {
        this.frames = new dK, this.slowFrames = new hK, this.stalls = new OK, this.decodeLines = 0, this.events = new yK, this.programLines = new YK, this.compileSummary = new PK("webgpu compiles"), this.compileTimes = new uK, this.hidden = new RK.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = KK => {
          const wK = this.decodeLines < 20 ? function(KK) {
            var wK;
            const iK = KK.returnedMs - KK.startMs;
            return iK < 20 && KK.width * KK.height * 4 < 1048576 ? null : `image decode ${null===KK.url?"bytes":null!==(wK=KK.url.split("?")[0].split("/").pop())&&void 0!==wK?wK:KK.url} ${KK.width}x${KK.height} (${Math.round(KK.bytes/1024)} KB PNG) +${Math.round(KK.startMs)}: call ${(0,gK.b)(iK)} ms, bitmap ${(0,gK.b)(KK.resolvedMs-KK.returnedMs)} ms after`
          }(KK) : null;
          null !== wK && (this.decodeLines++, zK(wK))
        }, this.visibilityChanged = () => {
          const KK = performance.now();
          this.hidden.changed(KK), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(KK)
        }, this.wv = () => {
          var KK, wK;
          const iK = this.session,
            aK = (0, UK.j)(),
            AK = performance.now();
          var XK;
          if (this.logLinks(AK), this.logGrid(), null === iK || iK.isStopped || !0 !== (null === aK || void 0 === aK ? void 0 : aK.isCoreRunning)) return null === (XK = window.bloxdRenderDebug) || void 0 === XK || delete XK.meshMaterials, void this.restartWindow(AK);
          if (document.hidden) return;
          if (AK - this.windowStart < 2500) return;
          if (! function(KK) {
              return KK < 12 || (KK - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const QK = iK.headerWord(VK.mb.GpuTimed),
            vK = iK.headerWord(VK.mb.GpuFrameUs),
            sK = this.sampled === iK ? {
              timed: QK - this.gpuTimed >>> 0,
              us: vK - this.gpuUs >>> 0
            } : null,
            jK = (0, rK.i)(aK.api),
            tK = this.sampled === iK ? this.censusAtStart : null;
          this.censusAtStart = jK, this.sampled = iK, this.gpuTimed = QK, this.gpuUs = vK;
          const RK = null !== (KK = null === (wK = (0, WK.ob)((0, pK.w)())) || void 0 === wK ? void 0 : wK.wG()) && void 0 !== KK ? KK : 0;
          zK(xK(this.frames.take(), {
            windowMs: AK - this.windowStart,
            gpu: sK,
            census: jK,
            censusBefore: tK,
            gpuBytes: RK,
            gpuBytesBefore: this.gpuBytes,
            pending: iK.headerWord(VK.mb.RenderPending),
            terrainDrawn: 0 !== (iK.headerWord(VK.mb.LoadSteps) & VK.xb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const cK = window.bloxdRenderDebug;
          void 0 !== (null === cK || void 0 === cK ? void 0 : cK.meshMaterials) && (zK(`mesh materials ${cK.meshMaterials}`), delete cK.meshMaterials), this.gpuBytes = RK, this.windowStart = AK
        }, this.webGpu = "webgpu" === (null === KK || void 0 === KK ? void 0 : KK.backend), zK(`${(0,qK.b)(KK)}; client ${aK.p.client} (${aK.p.reason})`), setInterval(this.wv, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, sK.m)(this.decoded)
      }
      frame(KK, wK, iK) {
        const pK = performance.now();
        var aK;
        this.session !== KK && (null === (aK = window.bloxdRenderDebug) || void 0 === aK || delete aK.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), KK.timesEvents = !0);
        this.session = KK;
        const AK = KK.headerWord(VK.mb.RenderUs);
        this.frames.frame(iK.coreStartMs, wK, "drawn" === wK ? AK : 0);
        const XK = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(pK).hiddenMs
          },
          QK = this.slowFrames.frame({
            ...iK,
            coreReturnedMs: KK.coreReturnedMs,
            coreEndMs: pK,
            tickUs: KK.headerWord(VK.mb.TickUs),
            renderUs: AK,
            ticks: KK.headerWord(VK.mb.TicksRun),
            kind: wK,
            netUs: KK.headerWord(VK.mb.NetDrainUs),
            netKept: KK.headerWord(VK.mb.NetInKept),
            netStreak: KK.headerWord(VK.mb.NetKeptStreak),
            sendsUs: KK.headerWord(VK.mb.RenderSendsUs),
            prepUs: KK.headerWord(VK.mb.RenderPrepUs),
            drawUs: KK.headerWord(VK.mb.RenderDrawUs),
            emitUs: KK.headerWord(VK.mb.RenderEmitUs),
            eventsReadMs: KK.eventsReadMs,
            afterWalkMs: KK.afterWalkMs
          }, XK);
        null !== QK && zK(QK);
        const WK = (0, UK.j)(),
          vK = this.stalls.frame({
            ...iK,
            coreEndMs: pK,
            kind: wK,
            census: !0 === (null === WK || void 0 === WK ? void 0 : WK.isCoreRunning) ? (0, rK.i)(WK.api) : null,
            gpuTimed: KK.headerWord(VK.mb.GpuTimed),
            gpuUs: KK.headerWord(VK.mb.GpuFrameUs)
          }, XK);
        null !== vK && zK(vK)
      }
      coreErrors(KK) {
        for (const {
            code: pK,
            detail: aK
          }
          of KK) {
          var wK, iK;
          if (pK >= VK.J.RenderDeviceLost && pK <= VK.J.RenderSerialLinks) this.event(`render error ${(0,QK.ze)(pK)}${null!==(wK=null===(iK=(0,vK.k)(pK,aK))||void 0===iK?void 0:iK.words)&&void 0!==wK?wK:""} (detail ${aK})`)
        }
      }
      reload(KK, wK, iK, pK) {
        this.censusAtStart = null, this.event(`render reload: ${KK?"webgpu":"gl"} ${iK}, losses ${wK}${void 0===pK?"":`: ${pK}`}`)
      }
      glContextLost(KK, wK, iK) {
        const pK = null === wK || void 0 === wK ? void 0 : wK.split(" "),
          aK = 3 === (null === pK || void 0 === pK ? void 0 : pK.length) ? `vertex arrays ${pK[0]}, keyed draws peak ${pK[1]} (sweep floor ${pK[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${KK?"in game":"at home"}: ${aK}, render distance ${null!==iK&&void 0!==iK?iK:"none"}`)
      }
      playable(KK) {
        zK(function(KK) {
          let {
            at: wK,
            sinceBoundMs: iK,
            rendererBound: pK,
            shownBy: aK
          } = KK;
          return `first view playable at ${wK} ms, ${null===iK?"player never bound":`${Math.round(iK)} ms since the player was bound`}, ${null!==aK?`by the ${aK.backstop} backstop, ${aK.cause}`:pK?"drawn whole":"no renderer"}`
        }(KK)), this.slowFrames.viewed(KK.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(KK) {
        let {
          site: wK,
          error: iK,
          header: pK
        } = KK;
        const aK = null !== pK && 0 !== pK.lastError ? `, last error ${(0,QK.ze)(pK.lastError)} (detail ${pK.lastErrorDetail})` : "",
          AK = iK instanceof Error ? `${iK.name}: ${iK.message}` : null === iK || void 0 === iK ? "" : String(iK);
        this.event(`core stopped at ${wK}${aK}${AK&&`: ${AK}`}`)
      }
      event(KK) {
        const wK = this.events.admit(KK);
        null !== wK && zK(wK)
      }
      restartWindow(KK) {
        this.frames.restart(), this.windowStart = KK;
        const wK = this.session,
          iK = (0, UK.j)();
        this.censusAtStart = null === wK || wK.isStopped || !0 !== (null === iK || void 0 === iK ? void 0 : iK.isCoreRunning) ? null : (0, rK.i)(iK.api), null === wK || wK.isStopped ? this.sampled = null : (this.sampled = wK, this.gpuTimed = wK.headerWord(VK.mb.GpuTimed), this.gpuUs = wK.headerWord(VK.mb.GpuFrameUs))
      }
      logLinks(KK) {
        const wK = window.bloxdRenderDebug;
        for (const aK of this.programLines.failures(null === wK || void 0 === wK ? void 0 : wK.linkFailures)) this.event(aK);
        for (const aK of this.programLines.linkLines(null === wK || void 0 === wK ? void 0 : wK.linkLines)) zK(aK);
        const iK = this.programLines.heldAtBackstop(null === wK || void 0 === wK ? void 0 : wK.heldAtBackstop);
        null !== iK && zK(iK);
        for (const aK of this.programLines.summaryLines(null === wK || void 0 === wK ? void 0 : wK.links, null === wK || void 0 === wK ? void 0 : wK.programUse, KK, this.hidden.totals(KK))) zK(aK);
        const pK = this.compileSummary.line(null === wK || void 0 === wK ? void 0 : wK.compiles, KK);
        null !== pK && zK(pK);
        for (const aK of this.compileTimes.lines(wK)) zK(aK);
        if (void 0 !== (null === wK || void 0 === wK ? void 0 : wK.prejoin) && wK.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = wK.prejoin;
          const KK = (0, AK.f)();
          zK(`prejoin ${wK.prejoin}${null===KK?"":`; ${KK}`}`)
        }
        void 0 !== (null === wK || void 0 === wK ? void 0 : wK.underwaterPrewarm) && wK.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = wK.underwaterPrewarm, zK(`underwater ${wK.underwaterPrewarm}`))
      }
      logGrid() {
        var KK;
        const wK = null === (KK = window.bloxdRenderDebug) || void 0 === KK ? void 0 : KK.gridFaces;
        this.gridLogged || void 0 === wK || (this.gridLogged = !0, zK(`gl1 grid ${wK}`))
      }
      logRenderer() {
        var KK, wK;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const iK = window.bloxdRenderDebug,
          pK = (0, XK.p)(),
          aK = void 0 === (null === iK || void 0 === iK ? void 0 : iK.parallelCompile) ? "" : `; parallel compile ${iK.parallelCompile}`;
        zK(`renderer gl ${pK?`${pK.vendor} / ${pK.renderer}`:"(not read)"}; terrain fetch ${null!==(KK=null===iK||void 0===iK?void 0:iK.fetch)&&void 0!==KK?KK:"(not noted)"}${aK}`), zK(`renderer caps ${null!==(wK=null===iK||void 0===iK?void 0:iK.caps)&&void 0!==wK?wK:"(not noted)"}`), (0, AK.e)(this.webGpu) && zK("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let mK = null;

    function TK(KK) {
      return (0, tK.f)(), mK ??= new SK(KK), mK
    }
  },
  8342: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(6533);

    function aK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, pK.c)();
      if (null === KK) return "backend: none picked (no renderer build)";
      const aK = KK.adapter ? `${KK.adapter.vendor}/${KK.adapter.architecture}` : "none",
        AK = null !== (wK = KK.featureLevel) && void 0 !== wK ? wK : KK.adapter ? "core" : "none",
        XK = null === iK ? "" : `, android_compat_webgpu_v1 ${iK}`;
      return `backend ${KK.backend}: reason ${KK.reason}, source ${KK.source}, adapter ${aK}, featureLevel ${AK}${XK}`
    }
  },
  44858: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      i: () => AK,
      j: () => VK
    });
    var pK = iK(44404),
      aK = iK(42387);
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

    function AK(KK) {
      if (KK.queries.drawCensus() < pK.yb.BYTES) return null;
      const wK = KK.memoryData(KK.scratch(), pK.yb.BYTES, 4, "the draw census");
      return null === wK ? null : {
        terrainOpaque: pK.yb.terrainOpaque(wK, 0),
        terrainTransparent: pK.yb.terrainTransparent(wK, 0),
        terrainPack: pK.yb.terrainPack(wK, 0),
        earthSky: pK.yb.earthSky(wK, 0),
        skyMeshes: pK.yb.skyMeshes(wK, 0),
        regular: pK.yb.regular(wK, 0),
        thin: pK.yb.thin(wK, 0),
        line: pK.yb.line(wK, 0),
        text: pK.yb.text(wK, 0),
        particles: pK.yb.particles(wK, 0),
        terrainParts: pK.yb.terrainParts(wK, 0),
        terrainCompiling: pK.yb.terrainCompiling(wK, 0),
        ringCopiesMax: pK.yb.ringCopiesMax(wK, 0),
        ringBusyWrites: pK.yb.ringBusyWrites(wK, 0),
        glCalls: pK.yb.glCalls(wK, 0),
        glDraws: pK.yb.glDraws(wK, 0),
        glBufferBinds: pK.yb.glBufferBinds(wK, 0),
        glRangeBinds: pK.yb.glRangeBinds(wK, 0),
        glAttributes: pK.yb.glAttributes(wK, 0),
        glUniforms: pK.yb.glUniforms(wK, 0),
        glBufferWrites: pK.yb.glBufferWrites(wK, 0),
        glBufferBytes: pK.yb.glBufferBytes(wK, 0),
        glTextureUploads: pK.yb.glTextureUploads(wK, 0),
        glTextureBytes: pK.yb.glTextureBytes(wK, 0),
        glPrograms: pK.yb.glPrograms(wK, 0),
        glTextureBinds: pK.yb.glTextureBinds(wK, 0)
      }
    }

    function XK(KK) {
      const {
        terrainOpaque: wK,
        terrainTransparent: iK,
        earthSky: pK,
        skyMeshes: aK,
        regular: AK,
        thin: XK,
        line: VK,
        text: rK,
        particles: QK
      } = KK;
      return wK + iK + pK + aK + AK + XK + VK + rK + QK
    }

    function VK() {
      const KK = (0, aK.j)();
      return !0 === (null === KK || void 0 === KK ? void 0 : KK.isCoreRunning) ? function(KK) {
        const wK = AK(KK);
        if (null === wK) return [];
        const {
          terrainOpaque: iK,
          terrainTransparent: pK,
          terrainPack: aK,
          earthSky: VK,
          skyMeshes: rK,
          regular: QK,
          thin: WK,
          line: UK,
          text: vK,
          particles: sK
        } = wK;
        return [{
          label: "Drawn",
          value: `${XK(wK)}`
        }, {
          label: "Terrain",
          value: `${iK} opaque / ${pK} transparent (${aK} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${QK} / ${WK}`
        }, {
          label: "Text / Lines",
          value: `${vK} / ${UK}`
        }, {
          label: "Sky / Particles",
          value: `${VK+rK} / ${sK}`
        }]
      }(KK.api) : []
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);