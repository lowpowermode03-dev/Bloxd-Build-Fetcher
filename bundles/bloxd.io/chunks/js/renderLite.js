export const id = 68;
export const ids = [68];
export const modules = {
  56038: (hh, bh, Bh) => {
    Bh.d(bh, {
      startRenderLite: () => Ph
    });
    var xh = Bh(4033),
      Vh = Bh(2510),
      kh = Bh(6334),
      Oh = Bh(777),
      vh = Bh(8393),
      Zh = Bh(44836),
      Rh = Bh(8389),
      nh = Bh(42209),
      oh = Bh(42390),
      Wh = Bh(42313),
      Th = Bh(44682),
      Hh = Bh(2275);
    var th = Bh(7456),
      fh = Bh(44696);
    const Xh = new Map([
      ["r", " retry"],
      ["f", " fallback"]
    ]);
    class Kh {
      constructor(hh) {
        this.label = void 0, this.noted = void 0, this.lines = 0, this.atMs = -1 / 0, this.label = hh
      }
      line(hh, bh) {
        const Bh = this.lines < 10 ? 6e4 : 6e5;
        return void 0 === hh || hh === this.noted || bh - this.atMs < Bh ? null : (this.noted = hh, this.lines++, this.atMs = bh, `${this.label}: ${hh}`)
      }
    }
    class mh {
      constructor() {
        this.entriesLogged = 0, this.linesLogged = 0, this.stuckLines = 0, this.running = void 0, this.runningLogged = void 0
      }
      lines(hh) {
        const bh = null === hh || void 0 === hh ? void 0 : hh.compilesRunning;
        if (void 0 === hh || void 0 === bh) return [];
        const Bh = bh === this.running && bh !== this.runningLogged && !bh.startsWith("running 0;");
        this.running = bh;
        const xh = [];
        let Vh = "";
        const kh = hh => {
          "" !== Vh && this.text(`${Vh} ${hh}`, bh).length > 350 && (xh.push(this.logged(Vh, bh)), Vh = ""), Vh += "" === Vh ? hh : ` ${hh}`
        };
        let Oh = 0,
          vh = 0,
          Zh = 0;
        for (let oh = hh[`compileTime${this.entriesLogged}`]; void 0 !== oh; oh = hh[`compileTime${this.entriesLogged}`]) {
          var Rh, nh;
          this.entriesLogged++;
          const hh = /:(\d+)(-\S+)?$/.exec(oh),
            bh = Number(null !== (Rh = null === hh || void 0 === hh ? void 0 : hh[1]) && void 0 !== Rh ? Rh : 1 / 0),
            Bh = null !== (nh = null === hh || void 0 === hh ? void 0 : hh[2]) && void 0 !== nh ? nh : "";
          bh >= 250 || Bh.endsWith("-failed") ? kh(oh) : (Oh++, "-blocking" === Bh && (vh++, Zh += bh))
        }
        return Oh > 0 && kh(`+${Oh} under 250 ms${vh>0?`, ${vh} blocking ${Zh} ms`:""}`), "" !== Vh ? xh.push(this.logged(Vh, bh)) : Bh && this.stuckLines < 20 && (this.stuckLines++, xh.push(this.logged("none ended", bh))), xh
      }
      soFar(hh) {
        var bh, Bh;
        const xh = null === hh || void 0 === hh ? void 0 : hh.compilesRunning;
        if (void 0 === xh) return null;
        return `compiles running ${null!==(bh=null===(Bh=/^running (\d+)/.exec(xh))||void 0===Bh?void 0:Bh[1])&&void 0!==bh?bh:"?"}${xh.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
      }
      text(hh, bh) {
        return `webgpu compile times ${this.linesLogged+1}: ${hh}; ${bh}`
      }
      logged(hh, bh) {
        const Bh = this.text(hh, bh);
        return this.linesLogged++, this.runningLogged = bh, Bh
      }
    }
    class wh {
      constructor() {
        this.failuresLogged = 0, this.linkLinesLogged = 0, this.heldLogged = !1, this.links = new Kh("gl links"), this.programUse = new Kh("gl programs")
      }
      linkLines(hh) {
        if (!hh) return [];
        const [bh, ...Bh] = hh.split("\n"), xh = Number(bh), Vh = xh - this.linkLinesLogged, kh = Bh.slice(Math.max(0, -Vh));
        return this.linkLinesLogged = xh + Bh.length, Vh > 0 ? [`gl link lines: ${Vh} not logged`, ...kh] : kh
      }
      failures(hh) {
        const bh = hh ? hh.split(" ") : [],
          Bh = bh.slice(this.failuresLogged).map((hh => {
            var bh;
            const [Bh, xh] = hh.split(":"), Vh = null !== (bh = Xh.get(Bh.slice(-1))) && void 0 !== bh ? bh : "";
            return `gl link failed: program row ${parseInt(Bh)}${Vh}, read ${xh} ms after issue`
          }));
        return this.failuresLogged = bh.length, Bh
      }
      heldAtBackstop(hh) {
        return this.heldLogged || void 0 === hh ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${hh}`)
      }
      summaryLines(hh, bh, Bh, xh) {
        const Vh = this.links.line(hh, Bh);
        return [Vh && `${Vh}; tab ${(0,fh.i)(xh)}`, this.programUse.line(bh, Bh)].filter((hh => null !== hh))
      }
    }
    var lh = Bh(8126),
      Ch = Bh(13590);
    class ih {
      constructor() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      restart() {
        this.lastEndMs = -1, this.afterVisibility = !1
      }
      visibilityChanged(hh) {
        this.lastEndMs = -1, this.afterVisibility = hh
      }
      frame(hh) {
        if (hh.nested) return "nested";
        const bh = this.lastEndMs >= 0 ? hh.enteredMs - this.lastEndMs : this.afterVisibility ? "visibility" : "first";
        return this.lastEndMs = hh.coreEndMs, this.afterVisibility = !1, bh
      }
    }

    function Yh(hh, bh) {
      return "first" === hh ? "the first frame" : "visibility" === hh ? "the first frame since the tab was hidden or shown" : "nested" === hh ? "inside another frame's call" : `${(0,Ch.b)(hh)} ms since the last frame's call${bh>0?` (${bh} animation frames skipped)`:""}`
    }
    class Qh {
      constructor(hh, bh) {
        this.max = hh, this.unlogged = bh, this.used = 0
      }
      restart() {
        this.used = 0
      }
      get left() {
        return this.used < this.max
      }
      take(hh) {
        return this.used++, this.used === this.max ? `${hh}; ${this.unlogged}` : hh
      }
    }
    class Lh {
      constructor() {
        this.firstMs = -1, this.gap = new ih, this.lines = new Qh(30, "later slow frames off the view's lines unlogged"), this.hiddenAtFirstMs = 0, this.viewMs = -1, this.hiddenAtViewMs = 0, this.viewLines = new Qh(60, "later slow frames in the view's window unlogged")
      }
      restart() {
        this.firstMs = -1, this.gap.restart(), this.lines.restart()
      }
      viewed(hh, bh) {
        this.viewMs < 0 && (this.viewMs = hh, this.hiddenAtViewMs = bh)
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.firstMs >= 0)
      }
      frame(hh, bh) {
        this.firstMs < 0 && (this.firstMs = hh.enteredMs, this.hiddenAtFirstMs = bh.hiddenMs);
        const Bh = this.gap.frame(hh);
        if (bh.hidden || hh.coreEndMs - hh.enteredMs < 100 && ("number" !== typeof Bh || Bh < 150)) return null;
        const xh = this.viewMs >= 0 && hh.enteredMs >= this.viewMs ? hh.enteredMs - this.viewMs : null;
        if (null !== xh && xh - (bh.hiddenMs - this.hiddenAtViewMs) <= 3e4) return this.viewLines.left ? this.viewLines.take(ph(hh, Bh, xh)) : null;
        return hh.enteredMs - this.firstMs - (bh.hiddenMs - this.hiddenAtFirstMs) > 6e4 || !this.lines.left ? null : this.lines.take(ph(hh, Bh, xh))
      }
    }

    function ph(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const xh = hh.coreReturnedMs - hh.coreStartMs,
        Vh = hh.tickUs / 1e3,
        kh = hh.renderUs / 1e3,
        Oh = null === Bh ? "" : `, view +${Math.round(Bh)}`;
      return `slow frame +${Math.round(hh.enteredMs)} (${function(hh){switch(hh.caller){case"animationFrame":return hh.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(hh)}, ${hh.kind}${Oh}): ${Yh(bh,hh.skippedAnimationFrames)}; feeds ${(0,Ch.b)(hh.coreStartMs-hh.enteredMs)} ms, core ${(0,Ch.b)(xh)} ms (before ticks ${(0,Ch.b)(Math.max(0,xh-Vh-kh))}, ${hh.ticks} ticks ${(0,Ch.b)(Vh)}, render ${(0,Ch.b)(kh)}), events ${(0,Ch.b)(hh.coreEndMs-hh.coreReturnedMs)} ms; net ${(0,Ch.b)(hh.netUs/1e3)} ms, kept ${hh.netKept} B, streak ${hh.netStreak}${hh.netAll?", read all":""}` + function(hh) {
        if (0 === hh.renderUs) return "";
        const bh = Math.max(0, hh.renderUs - hh.sendsUs - hh.prepUs - hh.drawUs - hh.emitUs);
        return `; render split: sends ${(0,Ch.b)(hh.sendsUs/1e3)}, prep ${(0,Ch.b)(hh.prepUs/1e3)}, gl ${(0,Ch.b)(hh.drawUs/1e3)}, emit ${(0,Ch.b)(hh.emitUs/1e3)}, other ${(0,Ch.b)(bh/1e3)}`
      }(hh) + function(hh) {
        if (0 === hh.eventsReadMs) return "";
        const bh = 0 === hh.afterWalkMs ? hh.coreEndMs : hh.afterWalkMs,
          Bh = hh.eventsReadMs - hh.coreReturnedMs;
        return `; events split: read ${(0,Ch.b)(Bh)}, walk ${(0,Ch.b)(bh-hh.eventsReadMs)}, after ${(0,Ch.b)(hh.coreEndMs-bh)}`
      }(hh)
    }
    const dh = ["glCalls", "glBufferWrites", "glBufferBytes", "glTextureUploads", "glTextureBytes", "glPrograms"],
      Ih = 2 ** 31;

    function Jh(hh, bh) {
      const Bh = {};
      for (const xh of dh) {
        if (void 0 === bh) {
          Bh[xh] = hh[xh];
          continue
        }
        const Vh = hh[xh] - bh[xh] >>> 0;
        if (Vh >= Ih) return null;
        Bh[xh] = Vh
      }
      return Bh
    }

    function Sh(hh) {
      return `${Math.round(hh/1024)} KB`
    }

    function ah(hh) {
      const bh = null === hh.draws ? "draws unread" : `${hh.draws} draws`;
      if (null === hh.gl) return `${hh.kind} ${bh}, GL counts unread`;
      const Bh = hh.gl;
      return 0 === Bh.glCalls && null !== hh.draws && hh.draws > 0 ? `${hh.kind} ${bh}` : `${hh.kind} ${bh}, ${Bh.glCalls} GL calls, ${Bh.glBufferWrites} buffer writes ${Sh(Bh.glBufferBytes)}, ${Bh.glTextureUploads} texture uploads ${Sh(Bh.glTextureBytes)}, ${Bh.glPrograms} program switches`
    }
    class Nh {
      constructor() {
        this.gap = new ih, this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.lastGpuUs = 0, this.before = []
      }
      restart() {
        this.gap.restart(), this.framesSeen = !1, this.lines = 0, this.lastGl = null, this.lastGpuTimed = null, this.before.length = 0
      }
      visibilityChanged() {
        this.gap.visibilityChanged(this.framesSeen)
      }
      frame(hh, bh) {
        const Bh = this.work(hh),
          xh = this.gap.frame(hh);
        this.framesSeen = !0;
        let Vh = null;
        return ("number" === typeof xh && xh >= 1e3 || hh.coreEndMs - hh.enteredMs >= 1e3) && !bh.hidden && this.lines < 10 && (this.lines++, Vh = function(hh, bh, Bh, xh) {
          const Vh = Yh(bh, hh.skippedAnimationFrames),
            kh = 0 === Bh.length ? "no frames before it seen" : Bh.map(ah).join(" | ");
          return `stalled frame +${Math.round(hh.enteredMs)} (${hh.kind}): ${Vh}, call ${(0,Ch.b)(hh.coreEndMs-hh.enteredMs)} ms; the ${Bh.length} frames before, oldest first: ${kh}; itself: ${ah(xh)}; ${function(hh){let bh=0,Bh=0;for(const xh of hh)bh+=xh.gpuTimed,Bh+=xh.gpuUs;return 0===bh?"gpu timer read none back":`gpu timer read ${bh} back, mean ${(0,Ch.b)(Bh/bh/1e3)} ms`}([...Bh,xh])}`
        }(hh, xh, this.before, Bh), 10 === this.lines && (Vh += "; later stalled frames unlogged")), this.before.push(Bh), this.before.length > 4 && this.before.shift(), Vh
      }
      work(hh) {
        const bh = null === hh.census ? null : Jh(hh.census),
          Bh = null !== hh.census && null !== this.lastGl ? Jh(hh.census, this.lastGl) : null,
          xh = null === this.lastGpuTimed ? 0 : hh.gpuTimed - this.lastGpuTimed >>> 0,
          Vh = null === this.lastGpuTimed ? 0 : hh.gpuUs - this.lastGpuUs >>> 0,
          kh = xh >= Ih || Vh >= Ih ? {
            gpuTimed: 0,
            gpuUs: 0
          } : {
            gpuTimed: xh,
            gpuUs: Vh
          };
        return this.lastGl = bh, this.lastGpuTimed = hh.gpuTimed, this.lastGpuUs = hh.gpuUs, {
          kind: hh.kind,
          draws: null === hh.census ? null : "drawn" === hh.kind ? (0, Zh.d)(hh.census) : 0,
          gl: Bh,
          ...kh
        }
      }
    }
    class gh {
      constructor() {
        this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, this.lastDrawnMs = null
      }
      frame(hh, bh, Bh) {
        if ("none" !== bh && (this.frames++, "paced" === bh && this.paced++, "drawn" === bh)) {
          if (this.drawn++, this.renderUs += Bh, this.renderUsMax = Math.max(this.renderUsMax, Bh), null !== this.lastDrawnMs) {
            const bh = hh - this.lastDrawnMs;
            this.gapMaxMs = Math.max(this.gapMaxMs, bh), bh >= 50 && this.longGaps++
          }
          this.lastDrawnMs = hh
        }
      }
      restart() {
        this.take(), this.lastDrawnMs = null
      }
      take() {
        const hh = {
          frames: this.frames,
          drawn: this.drawn,
          paced: this.paced,
          gapMaxMs: this.gapMaxMs,
          longGaps: this.longGaps,
          renderUs: this.renderUs,
          renderUsMax: this.renderUsMax
        };
        return this.frames = 0, this.drawn = 0, this.paced = 0, this.gapMaxMs = 0, this.longGaps = 0, this.renderUs = 0, this.renderUsMax = 0, hh
      }
    }

    function Fh(hh) {
      return (hh / 1048576).toFixed(1)
    }

    function sh(hh, bh) {
      const Bh = hh / bh;
      return Bh >= 10 ? `${Math.round(Bh)}` : Bh.toFixed(1).replace(/\.0$/, "")
    }

    function qh(hh, bh) {
      return `${(hh/bh/1024).toFixed(1)} KiB`
    }
    const zh = [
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
      ch = 2 ** 31;

    function Dh(hh, bh) {
      const Bh = bh.windowMs / 1e3,
        xh = [`${Math.round(Bh)}s: ${hh.drawn} drawn (${(hh.drawn/Bh).toFixed(1)}/s), ${hh.paced} paced, ${hh.frames-hh.drawn-hh.paced} skipped`, `gap max ${Math.round(hh.gapMaxMs)} ms, ${hh.longGaps} over 50 ms`, ...null === bh.compiles ? [] : [bh.compiles], `render cpu ${hh.drawn?(hh.renderUs/hh.drawn/1e3).toFixed(2):"-"} ms mean, ${(hh.renderUsMax/1e3).toFixed(1)} max`];
      null !== bh.gpu && xh.push(`gpu ${bh.gpu.timed?(bh.gpu.us/bh.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${bh.gpu.timed} timed`);
      const Vh = bh.census;
      xh.push(null === Vh ? "draws none yet" : `draws ${(0,Zh.d)(Vh)} (terrain ${Vh.terrainOpaque}+${Vh.terrainTransparent}, pack ${Vh.terrainPack}, meshes ${Vh.regular+Vh.thin+Vh.line+Vh.text} (${Vh.text} text, ${Vh.thin} thin, ${Vh.line} line), sky ${Vh.earthSky+Vh.skyMeshes}, particles ${Vh.particles})`), null !== Vh && Vh.ringCopiesMax > 0 && xh.push(`frame rings ${Vh.ringCopiesMax} copies max, ${Vh.ringBusyWrites} busy writes so far`);
      const kh = null !== Vh && null !== bh.censusBefore ? function(hh, bh, Bh) {
        const xh = Bh => bh[Bh] - hh[Bh] >>> 0,
          Vh = xh("glCalls");
        if (Bh <= 0 || 0 === Vh || Vh >= ch) return null;
        let kh = Vh;
        const Oh = [];
        for (const [vh, Zh, Rh] of zh) {
          const hh = xh(vh),
            bh = void 0 === Rh ? 0 : xh(Rh);
          if (kh -= hh, kh < 0 || bh >= ch) return null;
          Oh.push(`${Zh} ${sh(hh,Bh)}${void 0===Rh?"":` of ${qh(bh,Bh)}`}`)
        }
        return `gl calls ${sh(Vh,Bh)} a drawn frame (${Oh.join(", ")}, other ${sh(kh,Bh)})`
      }(bh.censusBefore, Vh, hh.drawn) : null;
      null !== kh && xh.push(kh);
      const Oh = null === bh.gpuBytesBefore ? "" : ` (${bh.gpuBytes>=bh.gpuBytesBefore?"+":"-"}${Fh(Math.abs(bh.gpuBytes-bh.gpuBytesBefore))})`;
      return xh.push(`gpu mem ${Fh(bh.gpuBytes)} MiB${Oh}`), xh.push(`pending ${bh.pending}`, "terrain " + (bh.terrainDrawn ? "drawn" : "not drawn yet")), bh.eventsUnlogged > 0 && xh.push(`${bh.eventsUnlogged} events unlogged`), xh.join("; ")
    }
    class jh {
      constructor() {
        this.logged = 0, this.seen = new Set, this.unlogged = 0
      }
      admit(hh) {
        return this.logged >= 20 || this.seen.has(hh) ? (this.unlogged++, null) : (this.seen.add(hh), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${hh}` : hh)
      }
      takeUnlogged() {
        const hh = this.unlogged;
        return this.unlogged = 0, hh
      }
    }

    function eh(hh) {
      (0, Hh.h)("renderlite", hh)
    }
    class Gh {
      constructor(hh) {
        this.frames = new gh, this.slowFrames = new Lh, this.stalls = new Nh, this.decodeLines = 0, this.events = new jh, this.programLines = new wh, this.compileSummary = new Kh("webgpu compiles"), this.compileTimes = new mh, this.hidden = new fh.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.censusAtStart = null, this.windowStart = performance.now(), this.windows = 0, this.rendererLogged = !1, this.gridLogged = !1, this.prejoinLogged = null, this.underwaterPrewarmLogged = null, this.webGpu = void 0, this.decoded = hh => {
          const bh = this.decodeLines < 20 ? function(hh) {
            var bh;
            const Bh = hh.returnedMs - hh.startMs;
            return Bh < 20 && hh.width * hh.height * 4 < 1048576 ? null : `image decode ${null===hh.url?"bytes":null!==(bh=hh.url.split("?")[0].split("/").pop())&&void 0!==bh?bh:hh.url} ${hh.width}x${hh.height} (${Math.round(hh.bytes/1024)} KB PNG) +${Math.round(hh.startMs)}: call ${(0,Ch.b)(Bh)} ms, bitmap ${(0,Ch.b)(hh.resolvedMs-hh.returnedMs)} ms after`
          }(hh) : null;
          null !== bh && (this.decodeLines++, eh(bh))
        }, this.visibilityChanged = () => {
          const hh = performance.now();
          this.hidden.changed(hh), this.slowFrames.visibilityChanged(), this.stalls.visibilityChanged(), this.restartWindow(hh)
        }, this.pW = () => {
          var hh, bh;
          const Bh = this.session,
            Vh = (0, oh.h)(),
            kh = performance.now();
          var Oh;
          if (this.logLinks(kh), this.logGrid(), null === Bh || Bh.isStopped || !0 !== (null === Vh || void 0 === Vh ? void 0 : Vh.isCoreRunning)) return null === (Oh = window.bloxdRenderDebug) || void 0 === Oh || delete Oh.meshMaterials, void this.restartWindow(kh);
          if (document.hidden) return;
          if (kh - this.windowStart < 2500) return;
          if (! function(hh) {
              return hh < 12 || (hh - 12) % 3 === 2
            }(this.windows++)) return;
          this.logRenderer();
          const Rh = Bh.headerWord(vh.Z.GpuTimed),
            Wh = Bh.headerWord(vh.Z.GpuFrameUs),
            Th = this.sampled === Bh ? {
              timed: Rh - this.gpuTimed >>> 0,
              us: Wh - this.gpuUs >>> 0
            } : null,
            Hh = (0, Zh.g)(Vh.api),
            th = this.sampled === Bh ? this.censusAtStart : null;
          this.censusAtStart = Hh, this.sampled = Bh, this.gpuTimed = Rh, this.gpuUs = Wh;
          const fh = null !== (hh = null === (bh = (0, nh.bb)((0, xh.v)())) || void 0 === bh ? void 0 : bh.Fy()) && void 0 !== hh ? hh : 0;
          eh(Dh(this.frames.take(), {
            windowMs: kh - this.windowStart,
            gpu: Th,
            census: Hh,
            censusBefore: th,
            gpuBytes: fh,
            gpuBytesBefore: this.gpuBytes,
            pending: Bh.headerWord(vh.Z.RenderPending),
            terrainDrawn: 0 !== (Bh.headerWord(vh.Z.LoadSteps) & vh.jb.TerrainDrawn),
            eventsUnlogged: this.events.takeUnlogged(),
            compiles: this.compileTimes.soFar(window.bloxdRenderDebug)
          }));
          const Xh = window.bloxdRenderDebug;
          void 0 !== (null === Xh || void 0 === Xh ? void 0 : Xh.meshMaterials) && (eh(`mesh materials ${Xh.meshMaterials}`), delete Xh.meshMaterials), this.gpuBytes = fh, this.windowStart = kh
        }, this.webGpu = "webgpu" === (null === hh || void 0 === hh ? void 0 : hh.backend), eh(`${(0,lh.e)(hh)}; client ${Vh.m.client} (${Vh.m.reason})`), setInterval(this.pW, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Th.q)(this.decoded)
      }
      frame(hh, bh, Bh) {
        const xh = performance.now();
        var Vh;
        this.session !== hh && (null === (Vh = window.bloxdRenderDebug) || void 0 === Vh || delete Vh.meshMaterials, this.slowFrames.restart(), this.stalls.restart(), hh.timesEvents = !0);
        this.session = hh;
        const kh = hh.headerWord(vh.Z.RenderUs);
        this.frames.frame(Bh.coreStartMs, bh, "drawn" === bh ? kh : 0);
        const Oh = {
            hidden: document.hidden,
            hiddenMs: this.hidden.totals(xh).hiddenMs
          },
          Rh = this.slowFrames.frame({
            ...Bh,
            coreReturnedMs: hh.coreReturnedMs,
            coreEndMs: xh,
            tickUs: hh.headerWord(vh.Z.TickUs),
            renderUs: kh,
            ticks: hh.headerWord(vh.Z.TicksRun),
            kind: bh,
            netUs: hh.headerWord(vh.Z.NetDrainUs),
            netKept: hh.headerWord(vh.Z.NetInKept),
            netStreak: hh.headerWord(vh.Z.NetKeptStreak),
            sendsUs: hh.headerWord(vh.Z.RenderSendsUs),
            prepUs: hh.headerWord(vh.Z.RenderPrepUs),
            drawUs: hh.headerWord(vh.Z.RenderDrawUs),
            emitUs: hh.headerWord(vh.Z.RenderEmitUs),
            eventsReadMs: hh.eventsReadMs,
            afterWalkMs: hh.afterWalkMs
          }, Oh);
        null !== Rh && eh(Rh);
        const nh = (0, oh.h)(),
          Wh = this.stalls.frame({
            ...Bh,
            coreEndMs: xh,
            kind: bh,
            census: !0 === (null === nh || void 0 === nh ? void 0 : nh.isCoreRunning) ? (0, Zh.g)(nh.api) : null,
            gpuTimed: hh.headerWord(vh.Z.GpuTimed),
            gpuUs: hh.headerWord(vh.Z.GpuFrameUs)
          }, Oh);
        null !== Wh && eh(Wh)
      }
      coreErrors(hh) {
        for (const {
            code: xh,
            detail: Vh
          }
          of hh) {
          var bh, Bh;
          if (xh >= vh.G.RenderDeviceLost && xh <= vh.G.RenderSerialLinks) this.event(`render error ${(0,Rh.oe)(xh)}${null!==(bh=null===(Bh=(0,Wh.g)(xh,Vh))||void 0===Bh?void 0:Bh.words)&&void 0!==bh?bh:""} (detail ${Vh})`)
        }
      }
      reload(hh, bh, Bh, xh) {
        this.censusAtStart = null, this.event(`render reload: ${hh?"webgpu":"gl"} ${Bh}, losses ${bh}${void 0===xh?"":`: ${xh}`}`)
      }
      glContextLost(hh, bh, Bh) {
        const xh = null === bh || void 0 === bh ? void 0 : bh.split(" "),
          Vh = 3 === (null === xh || void 0 === xh ? void 0 : xh.length) ? `vertex arrays ${xh[0]}, keyed draws peak ${xh[1]} (sweep floor ${xh[2]})` : "vertex arrays unnoted";
        this.censusAtStart = null, this.event(`gl context lost ${hh?"in game":"at home"}: ${Vh}, render distance ${null!==Bh&&void 0!==Bh?Bh:"none"}`)
      }
      playable(hh) {
        eh(function(hh) {
          let {
            at: bh,
            sinceBoundMs: Bh,
            rendererBound: xh,
            shownBy: Vh
          } = hh;
          return `first view playable at ${bh} ms, ${null===Bh?"player never bound":`${Math.round(Bh)} ms since the player was bound`}, ${null!==Vh?`by the ${Vh.backstop} backstop, ${Vh.cause}`:xh?"drawn whole":"no renderer"}`
        }(hh)), this.slowFrames.viewed(hh.at, this.hidden.totals(performance.now()).hiddenMs)
      }
      crashed(hh) {
        let {
          site: bh,
          error: Bh,
          header: xh
        } = hh;
        const Vh = null !== xh && 0 !== xh.lastError ? `, last error ${(0,Rh.oe)(xh.lastError)} (detail ${xh.lastErrorDetail})` : "",
          kh = Bh instanceof Error ? `${Bh.name}: ${Bh.message}` : null === Bh || void 0 === Bh ? "" : String(Bh);
        this.event(`core stopped at ${bh}${Vh}${kh&&`: ${kh}`}`)
      }
      event(hh) {
        const bh = this.events.admit(hh);
        null !== bh && eh(bh)
      }
      restartWindow(hh) {
        this.frames.restart(), this.windowStart = hh;
        const bh = this.session,
          Bh = (0, oh.h)();
        this.censusAtStart = null === bh || bh.isStopped || !0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.isCoreRunning) ? null : (0, Zh.g)(Bh.api), null === bh || bh.isStopped ? this.sampled = null : (this.sampled = bh, this.gpuTimed = bh.headerWord(vh.Z.GpuTimed), this.gpuUs = bh.headerWord(vh.Z.GpuFrameUs))
      }
      logLinks(hh) {
        const bh = window.bloxdRenderDebug;
        for (const Vh of this.programLines.failures(null === bh || void 0 === bh ? void 0 : bh.linkFailures)) this.event(Vh);
        for (const Vh of this.programLines.linkLines(null === bh || void 0 === bh ? void 0 : bh.linkLines)) eh(Vh);
        const Bh = this.programLines.heldAtBackstop(null === bh || void 0 === bh ? void 0 : bh.heldAtBackstop);
        null !== Bh && eh(Bh);
        for (const Vh of this.programLines.summaryLines(null === bh || void 0 === bh ? void 0 : bh.links, null === bh || void 0 === bh ? void 0 : bh.programUse, hh, this.hidden.totals(hh))) eh(Vh);
        const xh = this.compileSummary.line(null === bh || void 0 === bh ? void 0 : bh.compiles, hh);
        null !== xh && eh(xh);
        for (const Vh of this.compileTimes.lines(bh)) eh(Vh);
        if (void 0 !== (null === bh || void 0 === bh ? void 0 : bh.prejoin) && bh.prejoin !== this.prejoinLogged) {
          this.prejoinLogged = bh.prejoin;
          const hh = (0, kh.d)();
          eh(`prejoin ${bh.prejoin}${null===hh?"":`; ${hh}`}`)
        }
        void 0 !== (null === bh || void 0 === bh ? void 0 : bh.underwaterPrewarm) && bh.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = bh.underwaterPrewarm, eh(`underwater ${bh.underwaterPrewarm}`))
      }
      logGrid() {
        var hh;
        const bh = null === (hh = window.bloxdRenderDebug) || void 0 === hh ? void 0 : hh.gridFaces;
        this.gridLogged || void 0 === bh || (this.gridLogged = !0, eh(`gl1 grid ${bh}`))
      }
      logRenderer() {
        var hh, bh;
        if (this.rendererLogged) return;
        this.rendererLogged = !0;
        const Bh = window.bloxdRenderDebug,
          xh = (0, Oh.C)(),
          Vh = void 0 === (null === Bh || void 0 === Bh ? void 0 : Bh.parallelCompile) ? "" : `; parallel compile ${Bh.parallelCompile}`;
        eh(`renderer gl ${xh?`${xh.vendor} / ${xh.renderer}`:"(not read)"}; terrain fetch ${null!==(hh=null===Bh||void 0===Bh?void 0:Bh.fetch)&&void 0!==hh?hh:"(not noted)"}${Vh}`), eh(`renderer caps ${null!==(bh=null===Bh||void 0===Bh?void 0:Bh.caps)&&void 0!==bh?bh:"(not noted)"}`), (0, kh.c)(this.webGpu) && eh("prejoin held back: the Android app asked no stage before the join")
      }
    }
    let yh = null;

    function Ph(hh) {
      return (0, th.f)(), yh ??= new Gh(hh), yh
    }
  },
  8126: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(6377);

    function Vh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, xh.f)();
      if (null === hh) return "backend: none picked (no renderer build)";
      const Vh = hh.adapter ? `${hh.adapter.vendor}/${hh.adapter.architecture}` : "none",
        kh = null !== (bh = hh.featureLevel) && void 0 !== bh ? bh : hh.adapter ? "core" : "none",
        Oh = null === Bh ? "" : `, android_compat_webgpu_v1 ${Bh}`;
      return `backend ${hh.backend}: reason ${hh.reason}, source ${hh.source}, adapter ${Vh}, featureLevel ${kh}${Oh}`
    }
  },
  44836: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      g: () => kh,
      h: () => vh
    });
    var xh = Bh(44382),
      Vh = Bh(42390);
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

    function kh(hh) {
      if (hh.queries.drawCensus() < xh.qb.BYTES) return null;
      const bh = hh.memoryData(hh.scratch(), xh.qb.BYTES, 4, "the draw census");
      return null === bh ? null : {
        terrainOpaque: xh.qb.terrainOpaque(bh, 0),
        terrainTransparent: xh.qb.terrainTransparent(bh, 0),
        terrainPack: xh.qb.terrainPack(bh, 0),
        earthSky: xh.qb.earthSky(bh, 0),
        skyMeshes: xh.qb.skyMeshes(bh, 0),
        regular: xh.qb.regular(bh, 0),
        thin: xh.qb.thin(bh, 0),
        line: xh.qb.line(bh, 0),
        text: xh.qb.text(bh, 0),
        particles: xh.qb.particles(bh, 0),
        terrainParts: xh.qb.terrainParts(bh, 0),
        terrainCompiling: xh.qb.terrainCompiling(bh, 0),
        ringCopiesMax: xh.qb.ringCopiesMax(bh, 0),
        ringBusyWrites: xh.qb.ringBusyWrites(bh, 0),
        glCalls: xh.qb.glCalls(bh, 0),
        glDraws: xh.qb.glDraws(bh, 0),
        glBufferBinds: xh.qb.glBufferBinds(bh, 0),
        glRangeBinds: xh.qb.glRangeBinds(bh, 0),
        glAttributes: xh.qb.glAttributes(bh, 0),
        glUniforms: xh.qb.glUniforms(bh, 0),
        glBufferWrites: xh.qb.glBufferWrites(bh, 0),
        glBufferBytes: xh.qb.glBufferBytes(bh, 0),
        glTextureUploads: xh.qb.glTextureUploads(bh, 0),
        glTextureBytes: xh.qb.glTextureBytes(bh, 0),
        glPrograms: xh.qb.glPrograms(bh, 0),
        glTextureBinds: xh.qb.glTextureBinds(bh, 0)
      }
    }

    function Oh(hh) {
      const {
        terrainOpaque: bh,
        terrainTransparent: Bh,
        earthSky: xh,
        skyMeshes: Vh,
        regular: kh,
        thin: Oh,
        line: vh,
        text: Zh,
        particles: Rh
      } = hh;
      return bh + Bh + xh + Vh + kh + Oh + vh + Zh + Rh
    }

    function vh() {
      const hh = (0, Vh.h)();
      return !0 === (null === hh || void 0 === hh ? void 0 : hh.isCoreRunning) ? function(hh) {
        const bh = kh(hh);
        if (null === bh) return [];
        const {
          terrainOpaque: Bh,
          terrainTransparent: xh,
          terrainPack: Vh,
          earthSky: vh,
          skyMeshes: Zh,
          regular: Rh,
          thin: nh,
          line: oh,
          text: Wh,
          particles: Th
        } = bh;
        return [{
          label: "Drawn",
          value: `${Oh(bh)}`
        }, {
          label: "Terrain",
          value: `${Bh} opaque / ${xh} transparent (${Vh} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Rh} / ${nh}`
        }, {
          label: "Text / Lines",
          value: `${Wh} / ${oh}`
        }, {
          label: "Sky / Particles",
          value: `${vh+Zh} / ${Th}`
        }]
      }(hh.api) : []
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);