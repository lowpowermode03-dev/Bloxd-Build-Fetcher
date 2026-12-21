export const id = 44;
export const ids = [44];
export const modules = {
  38548: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      h: () => eE,
      i: () => CE,
      m: () => UE,
      p: () => IE,
      q: () => ME,
      t: () => lE,
      x: () => LE
    });
    var uE = XE(2391);
    let OE = !1;
    const pE = [];

    function lE(EE) {
      if (EE !== OE) {
        OE = EE;
        for (const EE of pE) EE()
      }
    }

    function UE(EE) {
      pE.push(EE)
    }

    function DE() {
      return OE
    }
    const qE = new Set;

    function CE() {
      for (const EE of qE) EE()
    }

    function IE(EE) {
      return qE.add(EE), () => {
        qE.delete(EE)
      }
    }
    let cE = null;

    function LE(EE) {
      cE = EE
    }

    function ME() {
      null !== cE ? cE() : console.warn("Chat button tapped with no chat box mounted")
    }

    function eE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return OE || (0, uE.isTextEntry)(EE)
    }
  },
  12701: (EE, mE, XE) => {
    function uE(EE, mE) {
      return 0 === EE.length ? 0 : EE[Math.min(EE.length - 1, Math.floor(mE * EE.length))]
    }

    function OE(EE) {
      return EE.toFixed(1)
    }
    XE.d(mE, {
      b: () => OE,
      e: () => uE
    })
  },
  38533: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      FIRST_SUMMARIES_FOR_MS: () => kE,
      FIRST_SUMMARY_MS: () => YE,
      FrameDebugLog: () => um,
      OUTLIER_BURST: () => ZE,
      OUTLIER_MS: () => rE,
      OUTLIER_REFILL_MS: () => dE,
      SUMMARY_MS: () => VE,
      startFrameDebug: () => pm
    });
    var uE = XE(7849),
      OE = XE(7839),
      pE = XE(12701),
      lE = XE(1726),
      UE = XE(7693),
      DE = XE(1401),
      qE = XE(1394),
      CE = XE(1740),
      IE = XE(33),
      cE = XE(38538);
    const LE = 9e4;

    function ME(EE) {
      requestAnimationFrame((() => {
        setTimeout(EE, 0)
      }))
    }

    function eE(EE) {
      return performance.getEntriesByName(EE, "mark").map((EE => EE.startTime))
    }

    function AE(EE) {
      return function(EE) {
        if (EE.length <= 70) return EE;
        const mE = Math.floor(33.5);
        return `${EE.slice(0,mE)}...${EE.slice(EE.length-(67-mE))}`
      }(EE.replace(/^https?:\/\//, ""))
    }

    function PE(EE) {
      return {
        source: (0, CE.u)(EE.sourceURL, 1 / 0),
        invoker: (0, CE.l)(EE.invoker, EE.invokerType, 1 / 0)
      }
    }

    function oE(EE) {
      const {
        source: mE,
        invoker: XE
      } = PE(EE), uE = [EE.invokerType || "-"];
      XE !== mE && uE.push(AE(XE)), uE.push(`src ${""===mE?"-":AE(mE)}`), EE.sourceCharPosition >= 0 && uE.push(`@${EE.sourceCharPosition}`);
      const OE = (0, CE.k)(EE.sourceFunctionName).slice(0, 70);
      return "" !== OE && uE.push(`fn ${OE}`), uE.join(" ")
    }

    function JE(EE) {
      const {
        source: mE,
        invoker: XE
      } = PE(EE);
      return [EE.invokerType, XE, mE, EE.sourceFunctionName, EE.sourceCharPosition].join("\n")
    }

    function TE(EE, mE) {
      const XE = mE.startTime + mE.duration;
      return XE > EE.joinMs && XE <= EE.untilMs && (null === EE.endedAtMs || mE.startTime <= EE.endedAtMs)
    }
    class yE {
      constructor(EE) {
        var mE, XE;
        this.deps = EE, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const EE = this.window;
          if (null === EE) return;
          EE.endedAtMs = performance.now();
          const mE = () => {
            this.window === EE && this.close()
          };
          EE.timer = setTimeout(mE, 15e3), this.afterNextFrame(mE)
        }, this.marks = null !== (mE = EE.marks) && void 0 !== mE ? mE : eE, this.afterNextFrame = null !== (XE = EE.afterNextFrame) && void 0 !== XE ? XE : ME
      }
      onEntry(EE) {
        const mE = EE.startTime + EE.duration,
          XE = this.window,
          uE = this.cutWindow,
          OE = this.loggedWindow;
        if (null !== uE && TE(uE, EE) ? this.addToWindow(uE, EE) : null !== XE && TE(XE, EE) ? this.addToWindow(XE, EE) : null !== OE && TE(OE, EE) && OE.lateFrames < 3 && (OE.lateFrames++, this.logLateFrame(OE, EE)), Math.max(EE.blockingDuration, (0, CE.s)(EE)) < 1e3) return;
        const pE = this.marks(cE.e)[0];
        void 0 === pE || mE <= pE || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(EE)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(EE) {
        var mE;
        const XE = null !== (mE = this.marks(cE.e).at(-1)) && void 0 !== mE ? mE : EE;
        if (XE === this.lastOpenedJoinMs) return;
        const uE = this.window;
        this.open(XE, EE, !1), null !== uE && (clearTimeout(uE.timer), uE.untilMs = XE, this.cutWindow = uE, this.deps.drain(), this.cutWindow = null, this.logWindow(uE, "cut by join"))
      }
      playable(EE) {
        const mE = this.window;
        if (null === mE || null !== mE.firstView || null !== mE.endedAtMs) return;
        const XE = this.marks(cE.c).at(-1);
        this.setFirstView(mE, void 0 !== XE && XE > mE.joinMs ? {
          atMs: XE,
          anchor: "mark"
        } : {
          atMs: EE,
          anchor: "playable event"
        }, EE)
      }
      lateStart(EE) {
        const mE = this.marks(cE.e).at(-1);
        if (void 0 === mE || mE === this.lastOpenedJoinMs || EE - mE >= LE) return;
        const XE = this.open(mE, EE, !0),
          uE = this.marks(cE.c).at(-1);
        void 0 !== uE && uE > mE && this.setFirstView(XE, {
          atMs: uE,
          anchor: "mark"
        }, EE)
      }
      hide() {
        const EE = this.window;
        null === EE || EE.hiddenLogged || (EE.hiddenLogged = !0, this.deps.drain(), this.logWindow(EE, "so far, tab hidden"))
      }
      open(EE, mE, XE) {
        this.lastOpenedJoinMs = EE;
        const uE = {
          joinMs: EE,
          lateStart: XE,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, EE + LE - mE)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = uE, uE
      }
      setFirstView(EE, mE, XE) {
        EE.firstView = mE, clearTimeout(EE.timer);
        const uE = Math.min(mE.atMs + 2e4, EE.joinMs + LE);
        EE.timer = setTimeout(this.timedOut, Math.max(0, uE - XE))
      }
      addToWindow(EE, mE) {
        EE.frames++, EE.durationMs += mE.duration, EE.blockingMs += mE.blockingDuration, EE.scriptMs += (0, CE.s)(mE);
        for (const XE of mE.scripts) {
          const mE = JE(XE),
            uE = EE.keys.get(mE);
          void 0 !== uE ? (uE.ms += XE.duration, uE.count++) : EE.keys.size < 64 ? EE.keys.set(mE, {
            ms: XE.duration,
            count: 1,
            names: oE(XE)
          }) : EE.otherMs += XE.duration
        }
      }
      close() {
        this.deps.drain();
        const EE = this.window;
        null !== EE && (this.window = null, clearTimeout(EE.timer), this.logWindow(EE, null), this.loggedWindow = EE)
      }
      logLateFrame(EE, mE) {
        this.deps.log(`join late frame (window from ${Math.round(EE.joinMs)} ms): ${Math.round(mE.duration)} ms at ${Math.round(mE.startTime)} ms, blocking ${Math.round(mE.blockingDuration)}, script ${Math.round((0,CE.s)(mE))}`);
        const XE = [...mE.scripts].sort(((EE, mE) => mE.duration - EE.duration))[0];
        void 0 !== XE && this.deps.log(`join late s1 ${Math.round(XE.duration)} ms ${oE(XE)}`)
      }
      logWindow(EE, mE) {
        var XE;
        const uE = null !== (XE = EE.endedAtMs) && void 0 !== XE ? XE : performance.now(),
          OE = [null === EE.firstView ? "no first view yet" : `first view +${((EE.firstView.atMs-EE.joinMs)/1e3).toFixed(1)} s (${EE.firstView.anchor})`, `window ${((uE-EE.joinMs)/1e3).toFixed(1)} s`, `${EE.frames} frames ${Math.round(EE.durationMs)} ms, blocking ${Math.round(EE.blockingMs)}, script ${Math.round(EE.scriptMs)}`, `keys ${EE.keys.size} (other ${Math.round(EE.otherMs)} ms)`];
        null !== mE && OE.push(mE), this.deps.log(`join loafs${EE.lateStart?" (late start)":""}: ${OE.join(", ")}`);
        [...EE.keys.values()].sort(((EE, mE) => mE.ms - EE.ms)).slice(0, 5).forEach(((EE, mE) => {
          this.deps.log(`join s${mE+1} ${Math.round(EE.ms)} ms x${EE.count} ${EE.names}`)
        }))
      }
      logLongFrame(EE) {
        const mE = EE.startTime + EE.duration,
          XE = EE.renderStart > 0 ? mE - EE.renderStart : 0,
          uE = EE.styleAndLayoutStart > 0 ? mE - EE.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(EE.duration)} ms at ${Math.round(EE.startTime)} ms: blocking ${Math.round(EE.blockingDuration)}, script ${Math.round((0,CE.s)(EE))}, render ${Math.round(XE)}, style/layout ${Math.round(uE)}, ${EE.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...EE.scripts].sort(((EE, mE) => mE.duration - EE.duration)).slice(0, 3).forEach(((EE, mE) => {
          this.deps.log(`loaf s${mE+1} ${Math.round(EE.duration)} ms forced ${Math.round(EE.forcedStyleAndLayoutDuration)} ${oE(EE)}`)
        }))
      }
    }
    var bE = XE(1747);
    class HE {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = EE => {
          var mE;
          const XE = EE;
          this.add(XE.startTime, XE.duration, XE.blockingDuration, (0, CE.s)(XE)), null === (mE = this.listener) || void 0 === mE || mE.call(this, XE)
        }, this.onLongTask = EE => {
          this.add(EE.startTime, EE.duration, 0, 0)
        }, this.loafObserver = (0, bE.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, bE.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(EE) {
        this.listener = EE
      }
      drain() {
        var EE;
        null === (EE = this.loafObserver) || void 0 === EE || EE.takeRecords().forEach(this.onLongFrame)
      }
      add(EE, mE, XE, uE) {
        this.entries.set([EE, mE, XE, uE], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(EE, mE) {
        if (null === this.kind) return "long tasks n/a";
        let XE = 0,
          uE = 0,
          OE = 0,
          pE = 0;
        for (let UE = 0; UE < this.size; UE++) {
          const lE = 4 * UE,
            DE = this.entries[lE] + this.entries[lE + 1];
          DE > EE && DE <= mE + 2 && (XE++, uE += this.entries[lE + 1], OE += this.entries[lE + 2], pE += this.entries[lE + 3])
        }
        const lE = "loaf" === this.kind && XE > 0 ? ` (blocking ${OE.toFixed(0)}, script ${pE.toFixed(0)})` : "";
        return `${XE} ${this.kind} ${uE.toFixed(0)} ms${lE}`
      }
    }
    var hE = XE(38544);
    const jE = 1e4;

    function zE(EE) {
      return Math.round(EE).toString()
    }

    function QE(EE, mE) {
      return EE < 0 ? "not yet" : EE < mE ? "before the join" : `+${((EE-mE)/1e3).toFixed(1)} s`
    }
    let SE = !1,
      iE = null;

    function sE(EE, mE, XE) {
      (0, lE.f)("frame", function(EE, mE, XE, uE, OE) {
        const pE = XE.textureMs - mE.textureMs,
          lE = XE.rasterMs - mE.rasterMs,
          UE = XE.encodeMs - mE.encodeMs,
          DE = XE.modelMs - mE.modelMs,
          qE = XE.pageDraws - mE.pageDraws,
          CE = XE.modelPageDraws - mE.modelPageDraws;
        return `icons ${EE} (${QE(OE,uE)}): page ${qE+CE} drawn (models ${CE}), ${zE(pE+lE+UE+DE)} ms main thread (textures ${zE(pE)}, raster ${zE(lE)}, encode ${zE(UE)}, models ${zE(DE)}), longest piece ${zE(XE.maxMs)} ms; worker ${XE.workerDraws-mE.workerDraws} drawn, asked ${QE(XE.workerAskedMs,uE)}, started ${QE(XE.workerStartedMs,uE)}`
      }(EE, mE, (0, hE.b)(), XE, performance.now()))
    }
    var RE = XE(12689),
      BE = XE(38548);
    const fE = 250,
      KE = 40,
      gE = 240,
      WE = "ChatInput";
    let xE = !1;

    function NE(EE) {
      let mE = 0;
      return XE => {
        mE >= EE || (mE++, (0, lE.f)("frame", `${XE}${mE===EE?" (last of these lines)":""}`))
      }
    }

    function FE() {
      if (xE) return;
      xE = !0;
      const EE = NE(KE),
        mE = NE(KE),
        XE = NE(gE);
      let uE = 0,
        OE = !1,
        lE = 0,
        UE = 0,
        DE = 0,
        qE = 0,
        CE = null;

      function IE() {
        null !== CE && (clearTimeout(CE), CE = null), 0 !== DE && (XE(`chat keys ${DE} in ${(0,pE.b)(performance.now()-qE)} ms from ${(0,pE.b)(qE)} ms`), DE = 0, UE++)
      }

      function cE() {
        let mE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        uE = performance.now(), OE = !1, lE = 0, UE = 0, EE(`chat ${mE?"already open":"opened"} at ${(0,pE.b)(uE)} ms`)
      }(0, BE.m)((() => {
        (0, BE.e)() ? cE(): function() {
          IE();
          const EE = performance.now();
          mE(`chat closed (${OE?"sent":"not sent"}) at ${(0,pE.b)(EE)} ms: open ${(0,pE.b)(EE-uE)} ms, ${lE} keys in ${UE} batches`)
        }()
      })), (0, BE.p)((() => {
        (0, BE.e)() && (OE = !0)
      })), document.addEventListener("input", (EE => {
        (0, BE.e)() && EE.target instanceof HTMLElement && EE.target.classList.contains(WE) && (lE++, 0 === DE && (qE = performance.now(), CE = setTimeout(IE, fE)), DE++)
      }), {
        capture: !0,
        passive: !0
      }), (0, BE.e)() && cE(!0)
    }
    var wE = XE(38550),
      GE = XE(38554);
    class vE {
      constructor() {
        this.source = null, this.now = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = 0, this.hidden = new wE.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(EE) {
        this.source = EE
      }
      start(EE) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = EE
      }
      take(EE) {
        var mE;
        const XE = [];
        if (!0 === (null === (mE = this.source) || void 0 === mE ? void 0 : mE.call(this, this.now)) && (uE = this.now, OE = this.before, uE.chunksReceived !== OE.chunksReceived || uE.chunksCancelled !== OE.chunksCancelled || uE.chunksStored !== OE.chunksStored || uE.jobsSent !== OE.jobsSent || uE.jobsDone !== OE.jobsDone || uE.jobsInFlight !== OE.jobsInFlight || uE.workersLive !== OE.workersLive || uE.workersRetired !== OE.workersRetired)) {
          XE.push(function(EE, mE) {
            const XE = [`chunks +${(0,GE.c)(EE.chunksReceived,mE.chunksReceived)} got`, `+${(0,GE.c)(EE.chunksCancelled,mE.chunksCancelled)} cancelled`];
            EE.chunksStored >= 0 && XE.push(`${EE.chunksStored} stored`);
            const uE = `jobs +${(0,GE.c)(EE.jobsSent,mE.jobsSent)} sent, +${(0,GE.c)(EE.jobsDone,mE.jobsDone)} done, ${EE.jobsInFlight} in flight`;
            return `${XE.join(", ")}; ${uE}; workers ${EE.workersLive} live, ${EE.workersRetired} retired`
          }(this.now, this.before));
          const EE = this.before;
          this.before = this.now, this.now = EE
        }
        var uE, OE;
        const pE = this.hidden.totals(EE),
          lE = pE.changes - this.hiddenBefore.changes,
          UE = pE.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((lE > 0 || UE > 0) && (XE.push((0, wE.f)({
            changes: lE,
            hiddenMs: UE
          })), this.hiddenBefore = pE), 0 === XE.length) return null;
        const DE = `load ${Math.round((EE-this.lastMs)/1e3)}s: ${XE.join("; ")}`;
        return this.lastMs = EE, DE
      }
    }
    class nE {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(EE, mE, XE) {
        this.count++, "paced" === EE ? this.paced++ : "skipped" === EE && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = mE, this.longestAhead = XE)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const EE = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${EE} other, longest ${this.longest} in ${(0,pE.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const VE = 2e4,
      YE = 5e3,
      kE = 6e4,
      rE = 250,
      ZE = 10,
      dE = 6e4,
      aE = 8192;

    function tE(EE) {
      return EE.mainMs = 0, EE.renderMs = 0, EE.ticks = 0, EE.tickMs = 0, EE.rafs = 0, EE.pendingBefore = -1, EE.pendingMax = -1, EE.pendingAfter = -1, EE
    }

    function Em() {
      return tE({})
    }
    class mm {
      constructor() {
        this.intervals = new Float64Array(aE), this.totals = Em(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new nE, this.shown = 0, this.dropped = 0
      }
      reset() {
        tE(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Xm() {
      var EE, mE;
      const XE = qE.f.stack();
      return [null !== (EE = null === (mE = (0, UE.g)(XE)) || void 0 === mE ? void 0 : mE.toLowerCase()) && void 0 !== EE ? EE : null, (0, DE.u)(XE)].filter((EE => null !== EE)).join("+") || "none"
    }
    class um {
      constructor() {
        this.longTasks = new HE, this.loafScripts = function(EE, mE) {
          const XE = new yE({
            openMenus: mE,
            log: EE => {
              (0, lE.f)("frame", EE)
            },
            drain: () => {
              EE.drain()
            }
          });
          return "loaf" !== EE.kind || (EE.listen((EE => {
            XE.onEntry(EE)
          })), IE.n.subscribe("gameJoined", (() => {
            XE.joined(performance.now())
          })), IE.n.subscribe("gamePlayable", (() => {
            XE.playable(performance.now())
          })), (0, lE.x)((() => {
            XE.hide()
          })), XE.lateStart(performance.now())), XE
        }(this.longTasks, Xm), this.summary = new mm, this.current = Em(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = ZE, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new vE, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (EE, mE, XE, OE, pE, lE) => {
          this.ahead = EE.headerWord(uE.W.Pacing) & uE.mb.AheadMask, this.frame(mE, XE, OE, pE, EE.headerWord(uE.W.RenderUs) / 1e3, EE.headerWord(uE.W.TicksRun), lE, EE.headerWord(uE.W.RenderPending))
        }, this.wasmPeekPaced = EE => {
          const mE = performance.now();
          this.frame(mE, mE, "paced", EE, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (EE, mE, XE) => {
          this.frame(EE, mE, "drawn", XE, mE - EE, 0, 0, -1)
        }, this.jsTick = EE => {
          this.current.mainMs += EE, this.current.ticks++, this.current.tickMs += EE
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const EE = performance.now();
          let mE = 0;
          for (const XE of this.waiting) {
            if (XE.dueMs > EE) {
              this.waiting[mE++] = XE;
              continue
            }
            const uE = [`long frame ${(0,pE.b)(XE.intervalMs)} ms ending at ${(0,pE.b)(XE.endMs)} ms: main ${(0,pE.b)(XE.mainMs)} (render ${(0,pE.b)(XE.renderMs)}, ${XE.ticks} ticks ${(0,pE.b)(XE.tickMs)}), outside ${(0,pE.b)(XE.intervalMs-XE.mainMs)}`, `${XE.rafs} rafs`];
            XE.pendingBefore >= 0 && uE.push(`pending ${XE.pendingBefore} -> ${XE.pendingAfter} (max ${XE.pendingMax})`), uE.push(this.longTasks.describe(XE.endMs - XE.intervalMs, XE.endMs)), (0, lE.f)("frame", uE.join("; "))
          }
          this.waiting.length = mE, mE > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - EE))
        }, this.flush = () => {
          this.flushTimer = null;
          const EE = performance.now(),
            mE = Math.round((EE - this.lastFlushMs) / 1e3);
          this.lastFlushMs = EE, this.scheduleFlush();
          if (this.logSummary(mE) || this.inGameSinceFlush) {
            const mE = this.loadLine.take(EE);
            null !== mE && (0, lE.f)("frame", mE)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(EE, mE) {
        var XE;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, lE.f)("frame", `start: ${EE} client, ${mE}, dpr ${window.devicePixelRatio}, long tasks ${null!==(XE=this.longTasks.kind)&&void 0!==XE?XE:"n/a"}; a summary each ${VE/1e3} s in game (${YE/1e3} s for the first ${kE/1e3} s), outliers over ${rE} ms`)
      }
      setLoadCounts(EE) {
        this.loadLine.setSource(EE)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const EE = performance.now() - this.startedMs < kE;
        this.flushTimer = setTimeout(this.flush, EE ? YE : VE)
      }
      frame(EE, mE, XE, uE, pE, lE, UE, DE) {
        if (!uE) return this.restart(), void(this.lastPending = DE);
        const qE = this.current;
        (0, OE.d)(XE) ? (this.lastDrawnStartMs >= 0 && (qE.pendingAfter = this.lastPending, this.closeInterval(EE - this.lastDrawnStartMs, EE)), this.lastDrawnStartMs = EE, tE(qE).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(XE, mE - this.lastDrawnStartMs, this.ahead), qE.mainMs += mE - EE, qE.renderMs += pE, qE.ticks += lE, qE.tickMs += UE, qE.pendingMax = Math.max(qE.pendingMax, DE), this.lastPending = DE, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, DE)
      }
      closeInterval(EE, mE) {
        const XE = this.summary,
          uE = this.current;
        XE.frames < aE && (XE.intervals[XE.frames] = EE), XE.frames++, XE.maxMs = Math.max(XE.maxMs, EE), (0, RE.p)(EE);
        const OE = XE.totals;
        OE.mainMs += uE.mainMs, OE.renderMs += uE.renderMs, OE.ticks += uE.ticks, OE.tickMs += uE.tickMs, OE.rafs += uE.rafs, EE > 50 && XE.slow++, EE > rE && this.outlier(EE, mE)
      }
      outlier(EE, mE) {
        const XE = Math.floor((mE - this.lastRefillMs) / dE);
        XE > 0 && (this.tokens = Math.min(ZE, this.tokens + XE), this.lastRefillMs += XE * dE), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: mE,
          intervalMs: EE,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(EE) {
        const mE = this.summary,
          XE = mE.totals;
        if (0 === mE.frames) return mE.undrawn.count > 0 && (0, lE.f)("frame", `${EE}s: no frames drawn, ${mE.undrawn.describe()}; pending max ${XE.pendingMax}`), mE.undrawn.count > 0;
        const uE = mE.intervals.subarray(0, Math.min(mE.frames, aE)).sort(),
          OE = [`${mE.frames} frames, median ${(0,pE.b)((0,pE.e)(uE,.5))} p95 ${(0,pE.b)((0,pE.e)(uE,.95))} max ${(0,pE.b)(mE.maxMs)} ms, ${mE.slow} over 50, ${mE.shown+mE.dropped} over ${rE}`, `${XE.rafs} rafs, ${mE.undrawn.describe()}`, `main ${(0,pE.b)(XE.mainMs)} ms (render ${(0,pE.b)(XE.renderMs)}, ${XE.ticks} ticks ${(0,pE.b)(XE.tickMs)})`];
        return XE.pendingMax >= 0 && OE.push(`pending max ${XE.pendingMax}`), this.ahead >= 0 && OE.push(`${this.ahead} frames ahead`), OE.push(`outliers ${mE.shown} logged, ${mE.dropped} dropped`), this.loafScripts.dropped > 0 && OE.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, lE.f)("frame", `${EE}s: ${OE.join("; ")}`), !0
      }
    }
    let Om = null;

    function pm(EE, mE) {
      return Om ??= new um, (0, RE.A)(mE.split(",", 1)[0]), SE || (SE = !0, IE.n.subscribe("gameJoined", (() => {
        null !== iE && (clearTimeout(iE), iE = null)
      })), IE.n.subscribe("gamePlayable", (() => {
        const EE = (0, hE.f)();
        null !== EE ? (sE("at playable", EE.atJoin, EE.joinedMs), iE = setTimeout((() => {
          iE = null, sE(jE / 1e3 + " s after playable", EE.atJoin, EE.joinedMs)
        }), jE)) : (0, lE.f)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, RE.D)(), FE(), Om.start(EE, mE), Om
    }
  },
  12689: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => iE,
      D: () => LE,
      b: () => AE,
      f: () => eE,
      g: () => TE,
      j: () => KE,
      k: () => PE,
      m: () => RE,
      n: () => fE,
      p: () => hE,
      q: () => oE,
      u: () => JE,
      y: () => ME
    });
    var uE = XE(33),
      OE = XE(12698),
      pE = XE(12701),
      lE = XE(1726);
    const UE = 40;
    let DE = !1,
      qE = null,
      CE = null,
      IE = 0;

    function cE() {
      let EE = 0;
      return mE => {
        EE >= UE || (EE++, (0, lE.f)("frame", `${mE} at ${(0,pE.b)(performance.now())} ms${EE===UE?" (last of these lines)":""}`))
      }
    }

    function LE() {
      if (IE = 0, DE) return;
      DE = !0, document.hidden && (qE = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (qE = performance.now(), CE = null) : CE = performance.now()
      }));
      const EE = cE();
      uE.n.subscribe("cameraZoomSet", (mE => {
        0 === IE && mE > 0 ? EE(`zoom left first person (to ${mE.toFixed(1)})`) : IE > 0 && 0 === mE && EE("zoom back to first person"), IE = mE
      }));
      const mE = cE(),
        XE = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [OE, pE] of Object.entries(XE)) uE.n.subscribe(OE, (() => {
        mE(`emote wheel asked for (${pE})`)
      }))
    }

    function ME(EE, mE, XE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `${EE} prewarm ${mE} after ${Math.round(XE)} ms, at ${(0,pE.b)(performance.now())} ms`)
    }

    function eE(EE, mE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `chat effect prewarm scope ${EE}, worn in the room: [${mE.join(", ")}], at ${(0,pE.b)(performance.now())} ms`)
    }

    function AE(EE, mE, XE) {
      if ((0, lE.k)("frame")) {
        const uE = "menu" === XE ? "for the menu's tiles" : "for a player present";
        (0, lE.f)("frame", `chat effect prewarm drew ${EE} ${uE} after ${Math.round(mE)} ms, at ${(0,pE.b)(performance.now())} ms`)
      }
    }

    function PE(EE, mE, XE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `emote wheel drawn closed (opacity ${XE}) ${EE} after ${Math.round(mE)} ms, at ${(0,pE.b)(performance.now())} ms`)
    }

    function oE(EE, mE, XE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `join wait prewarm ${EE} ${mE} after ${Math.round(XE)} ms, at ${(0,pE.b)(performance.now())} ms`)
    }

    function JE(EE) {
      (0, lE.k)("frame") && (0, lE.f)("frame", `join wait prewarm off (${EE}), at ${(0,pE.b)(performance.now())} ms`)
    }

    function TE() {
      (0, lE.k)("frame") && (0, lE.f)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,pE.b)(performance.now())} ms`)
    }
    const yE = 1e3,
      bE = 5e3,
      HE = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function hE(EE) {
      var mE;
      HE.watching && (HE.frames++, HE.longestMs = Math.max(HE.longestMs, EE), null !== (mE = QE) && void 0 !== mE && mE.tailOver && BE())
    }
    let jE = "unknown",
      zE = null,
      QE = null,
      SE = 0;

    function iE(EE) {
      jE = EE
    }

    function sE(EE) {
      return EE.join(",")
    }

    function RE(EE, mE) {
      zE = {
        atMs: performance.now(),
        by: EE,
        slots: sE(mE)
      }
    }

    function BE() {
      var EE;
      const mE = QE;
      if (null === mE) return;
      QE = null, null !== mE.timer && clearTimeout(mE.timer);
      const {
        longestMs: XE,
        frames: uE
      } = HE;
      HE.watching = !1;
      const OE = performance.now(),
        DE = null !== (EE = mE.closedMs) && void 0 !== EE ? EE : OE,
        qE = `to ${Math.round(OE-DE)} ms after its close ${Math.round(DE-mE.openedMs)} ms in`,
        CE = 0 === uE ? "no drawn frames counted" : `longest frame ${(0,pE.b)(XE)} ms of ${uE}`;
      SE++, (0, lE.f)("frame", `${mE.text}; ${CE} ${qE}${SE===UE?" (last of these lines)":""}`)
    }

    function fE(EE, mE, XE) {
      if (null !== QE && null === QE.closedMs) return;
      if (BE(), !(0, lE.k)("frame") || SE >= UE) return;
      const uE = performance.now(),
        DE = (0, OE.c)(),
        IE = [`emote wheel opened (${EE}) at ${(0,pE.b)(uE)} ms`];
      null === zE ? IE.push("never drawn before", null === DE ? "no render loss" : "a render loss before") : IE.push(`last drawn ${Math.round(uE-zE.atMs)} ms before (${zE.by})`, zE.slots === sE(mE) ? "slots same" : "slots changed", null !== DE && DE >= zE.atMs ? "a render loss since" : "no render loss since"), IE.push(XE ? "face drawn afresh" : "face same", function(EE) {
        return null === qE ? "page not hidden since the frame topic started" : null === CE ? `page hidden ${Math.round(EE-qE)} ms before, not shown since` : `page last hidden ${Math.round(EE-qE)} ms before (for ${Math.round(CE-qE)} ms)`
      }(uE), `backend ${jE}`), QE = {
        openedMs: uE,
        closedMs: null,
        tailOver: !1,
        text: IE.join(", "),
        timer: null
      }, HE.longestMs = 0, HE.frames = 0, HE.watching = !0
    }

    function KE(EE) {
      RE("open", EE);
      const mE = QE;
      null !== mE && null === mE.closedMs && (mE.closedMs = performance.now(), mE.timer = setTimeout((() => {
        mE.tailOver = !0, mE.timer = setTimeout(BE, bE)
      }), yE))
    }
  },
  7693: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      g: () => qE,
      j: () => LE
    });
    var uE = XE(2394),
      OE = XE(1401);
    const pE = 300,
      lE = 2e3,
      UE = 500,
      DE = 40;

    function qE(EE) {
      const mE = EE.findLast((EE => "dialog" !== EE.kind));
      return void 0 === mE ? null : (0, OE.t)(mE)
    }

    function CE(EE) {
      const mE = (null !== EE && void 0 !== EE ? EE : "").trim().replace(/[\s=,:]+/g, ".").slice(0, DE);
      return "" === mE ? "-" : mE
    }

    function IE(EE) {
      return EE ? "1" : "0"
    }

    function cE(EE) {
      const mE = new Map;
      let XE = 0,
        uE = EE.everythingMenu(),
        OE = EE.inGameMenu(),
        DE = "inventory" === OE && EE.chestOpen(),
        qE = null,
        cE = !1;
      const LE = uE => {
        EE.defer((() => {
          (mE => {
            if (!cE) {
              if (XE === pE) return cE = !0, void EE.log(`menu line cap reached: ${pE} lines logged this page load`);
              XE++, EE.log(mE)
            }
          })(`${uE} ${function(EE,mE){const XE=[...EE].filter((EE=>{let[,XE]=EE;return mE-XE<=lE})).sort(((EE,mE)=>mE[1]-EE[1])).map((EE=>{let[XE,uE]=EE;return`
            $ {
              XE
            }: $ {
              Math.max(0, Math.round(mE - uE))
            }
            `}));return XE.length>0?`
            recent = $ {
              XE.join(",")
            }
            `:"via=programmatic"}(mE,EE.now())} ${(()=>{const mE=EE.page();return`locked=${IE(mE.locked)} hidden=${IE(mE.hidden)} focus=${IE(mE.focused)}`})()}`)
        }))
      };
      return {
        signal: XE => {
          mE.set(XE, EE.now())
        },
        everythingMenuChanged: EE => {
          const mE = uE;
          uE = EE, null === mE && null !== EE ? LE(`menu open name=${CE(EE)}`) : null !== mE && null === EE && LE(`menu close name=${CE(mE)}`)
        },
        inGameMenuChanged: mE => {
          const XE = OE;
          if (OE = mE, "inventory" === mE) return void(DE = EE.chestOpen() || null !== qE && EE.now() - qE <= UE);
          const uE = "inventory" === XE && (DE || EE.chestOpen());
          DE = !1, uE && LE(`chest close to=${CE(mE)} menu=${CE(EE.everythingMenu())} alive=${IE(EE.alive())}`)
        },
        chestToggled: XE => {
          if (!XE) return void mE.set("serverClose", EE.now());
          qE = EE.now();
          LE(`chest open again=${IE("inventory"===OE)}`)
        }
      }
    }

    function LE(EE) {
      return "Escape" === EE.key ? "escape" : (0, uE.f)(EE.target) ? null : "Tab" === EE.key ? "tab" : "key"
    }
  },
  38550: (EE, mE, XE) => {
    function uE(EE) {
      return `hidden ${EE.changes} changes, ${Math.round(EE.hiddenMs)} ms`
    }
    XE.d(mE, {
      c: () => OE,
      f: () => uE
    });
    class OE {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(EE) {
        this.changes++, document.hidden ? this.hiddenSinceMs = EE : this.hiddenSinceMs >= 0 && (this.hiddenMs += EE - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(EE) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? EE - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  38544: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME,
      f: () => LE,
      g: () => CE,
      j: () => IE,
      m: () => DE,
      q: () => qE,
      s: () => UE
    });
    var uE = XE(1726),
      OE = XE(33);
    const pE = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function lE() {
      return (0, uE.k)("frame")
    }

    function UE(EE, mE) {
      if (!lE()) return mE();
      const XE = performance.now();
      try {
        return mE()
      } finally {
        const mE = performance.now() - XE;
        pE[EE] += mE, pE.maxMs = Math.max(pE.maxMs, mE)
      }
    }

    function DE(EE) {
      lE() && (EE ? pE.modelPageDraws++ : pE.pageDraws++)
    }

    function qE() {
      lE() && pE.workerDraws++
    }

    function CE() {
      lE() && pE.workerAskedMs < 0 && (pE.workerAskedMs = performance.now())
    }

    function IE() {
      lE() && pE.workerStartedMs < 0 && (pE.workerStartedMs = performance.now())
    }
    let cE = null;

    function LE() {
      return cE
    }

    function ME() {
      return {
        ...pE
      }
    }
    OE.n.subscribe("gameJoined", (() => {
      lE() && (pE.maxMs = 0, cE = {
        atJoin: ME(),
        joinedMs: performance.now()
      })
    }))
  },
  38554: (EE, mE, XE) => {
    function uE(EE, mE) {
      return mE < 0 || EE < mE ? EE : EE - mE
    }
    XE.d(mE, {
      c: () => uE
    })
  },
  12698: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      g: () => OE
    });
    let uE = null;

    function OE() {
      uE = performance.now()
    }

    function pE() {
      return uE
    }
  },
  38538: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      e: () => uE
    });
    const uE = "bloxd-wasm-joined",
      OE = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);