export const id = 44;
export const ids = [44];
export const modules = {
  42183: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      f: () => Xk,
      g: () => Zk,
      h: () => Hk,
      i: () => jk,
      m: () => ek,
      o: () => xk,
      p: () => nk
    });
    var Qk = Gk(2300);
    let hk = !1;
    const ck = [];

    function xk(kk) {
      if (kk !== hk) {
        hk = kk;
        for (const kk of ck) kk()
      }
    }

    function Hk(kk) {
      ck.push(kk)
    }

    function Jk() {
      return hk
    }
    const dk = new Set;

    function Zk() {
      for (const kk of dk) kk()
    }

    function jk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }
    let Mk = null;

    function nk(kk) {
      Mk = kk
    }

    function ek() {
      null !== Mk ? Mk() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Xk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return hk || (0, Qk.isTextEntry)(kk)
    }
  },
  12923: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(mk * kk.length))]
    }

    function hk(kk) {
      return kk.toFixed(1)
    }
    Gk.d(mk, {
      c: () => hk,
      d: () => Qk
    })
  },
  65352: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      FIRST_SUMMARIES_FOR_MS: () => yk,
      FIRST_SUMMARY_MS: () => Ak,
      FrameDebugLog: () => hm,
      OUTLIER_BURST: () => fk,
      OUTLIER_MS: () => Fk,
      OUTLIER_REFILL_MS: () => rk,
      SUMMARY_MS: () => zk,
      startFrameDebug: () => xm
    });
    var Qk = Gk(7791),
      hk = Gk(7777),
      ck = Gk(12923),
      xk = Gk(1612),
      Hk = Gk(7625),
      Jk = Gk(1307),
      dk = Gk(1298),
      Zk = Gk(1633),
      jk = Gk(27),
      Mk = Gk(44292);
    const nk = 9e4;

    function ek(kk) {
      requestAnimationFrame((() => {
        setTimeout(kk, 0)
      }))
    }

    function Xk(kk) {
      return performance.getEntriesByName(kk, "mark").map((kk => kk.startTime))
    }

    function Uk(kk) {
      return function(kk) {
        if (kk.length <= 70) return kk;
        const mk = Math.floor(33.5);
        return `${kk.slice(0,mk)}...${kk.slice(kk.length-(67-mk))}`
      }(kk.replace(/^https?:\/\//, ""))
    }

    function gk(kk) {
      return {
        source: (0, Zk.t)(kk.sourceURL, 1 / 0),
        invoker: (0, Zk.l)(kk.invoker, kk.invokerType, 1 / 0)
      }
    }

    function lk(kk) {
      const {
        source: mk,
        invoker: Gk
      } = gk(kk), Qk = [kk.invokerType || "-"];
      Gk !== mk && Qk.push(Uk(Gk)), Qk.push(`src ${""===mk?"-":Uk(mk)}`), kk.sourceCharPosition >= 0 && Qk.push(`@${kk.sourceCharPosition}`);
      const hk = (0, Zk.h)(kk.sourceFunctionName).slice(0, 70);
      return "" !== hk && Qk.push(`fn ${hk}`), Qk.join(" ")
    }

    function pk(kk) {
      const {
        source: mk,
        invoker: Gk
      } = gk(kk);
      return [kk.invokerType, Gk, mk, kk.sourceFunctionName, kk.sourceCharPosition].join("\n")
    }

    function qk(kk, mk) {
      const Gk = mk.startTime + mk.duration;
      return Gk > kk.joinMs && Gk <= kk.untilMs && (null === kk.endedAtMs || mk.startTime <= kk.endedAtMs)
    }
    class Ck {
      constructor(kk) {
        var mk, Gk;
        this.deps = kk, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const kk = this.window;
          if (null === kk) return;
          kk.endedAtMs = performance.now();
          const mk = () => {
            this.window === kk && this.close()
          };
          kk.timer = setTimeout(mk, 15e3), this.afterNextFrame(mk)
        }, this.marks = null !== (mk = kk.marks) && void 0 !== mk ? mk : Xk, this.afterNextFrame = null !== (Gk = kk.afterNextFrame) && void 0 !== Gk ? Gk : ek
      }
      onEntry(kk) {
        const mk = kk.startTime + kk.duration,
          Gk = this.window,
          Qk = this.cutWindow,
          hk = this.loggedWindow;
        if (null !== Qk && qk(Qk, kk) ? this.addToWindow(Qk, kk) : null !== Gk && qk(Gk, kk) ? this.addToWindow(Gk, kk) : null !== hk && qk(hk, kk) && hk.lateFrames < 3 && (hk.lateFrames++, this.logLateFrame(hk, kk)), Math.max(kk.blockingDuration, (0, Zk.q)(kk)) < 1e3) return;
        const ck = this.marks(Mk.g)[0];
        void 0 === ck || mk <= ck || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(kk)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(kk) {
        var mk;
        const Gk = null !== (mk = this.marks(Mk.g).at(-1)) && void 0 !== mk ? mk : kk;
        if (Gk === this.lastOpenedJoinMs) return;
        const Qk = this.window;
        this.open(Gk, kk, !1), null !== Qk && (clearTimeout(Qk.timer), Qk.untilMs = Gk, this.cutWindow = Qk, this.deps.drain(), this.cutWindow = null, this.logWindow(Qk, "cut by join"))
      }
      playable(kk) {
        const mk = this.window;
        if (null === mk || null !== mk.firstView || null !== mk.endedAtMs) return;
        const Gk = this.marks(Mk.e).at(-1);
        this.setFirstView(mk, void 0 !== Gk && Gk > mk.joinMs ? {
          atMs: Gk,
          anchor: "mark"
        } : {
          atMs: kk,
          anchor: "playable event"
        }, kk)
      }
      lateStart(kk) {
        const mk = this.marks(Mk.g).at(-1);
        if (void 0 === mk || mk === this.lastOpenedJoinMs || kk - mk >= nk) return;
        const Gk = this.open(mk, kk, !0),
          Qk = this.marks(Mk.e).at(-1);
        void 0 !== Qk && Qk > mk && this.setFirstView(Gk, {
          atMs: Qk,
          anchor: "mark"
        }, kk)
      }
      hide() {
        const kk = this.window;
        null === kk || kk.hiddenLogged || (kk.hiddenLogged = !0, this.deps.drain(), this.logWindow(kk, "so far, tab hidden"))
      }
      open(kk, mk, Gk) {
        this.lastOpenedJoinMs = kk;
        const Qk = {
          joinMs: kk,
          lateStart: Gk,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, kk + nk - mk)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Qk, Qk
      }
      setFirstView(kk, mk, Gk) {
        kk.firstView = mk, clearTimeout(kk.timer);
        const Qk = Math.min(mk.atMs + 2e4, kk.joinMs + nk);
        kk.timer = setTimeout(this.timedOut, Math.max(0, Qk - Gk))
      }
      addToWindow(kk, mk) {
        kk.frames++, kk.durationMs += mk.duration, kk.blockingMs += mk.blockingDuration, kk.scriptMs += (0, Zk.q)(mk);
        for (const Gk of mk.scripts) {
          const mk = pk(Gk),
            Qk = kk.keys.get(mk);
          void 0 !== Qk ? (Qk.ms += Gk.duration, Qk.count++) : kk.keys.size < 64 ? kk.keys.set(mk, {
            ms: Gk.duration,
            count: 1,
            names: lk(Gk)
          }) : kk.otherMs += Gk.duration
        }
      }
      close() {
        this.deps.drain();
        const kk = this.window;
        null !== kk && (this.window = null, clearTimeout(kk.timer), this.logWindow(kk, null), this.loggedWindow = kk)
      }
      logLateFrame(kk, mk) {
        this.deps.log(`join late frame (window from ${Math.round(kk.joinMs)} ms): ${Math.round(mk.duration)} ms at ${Math.round(mk.startTime)} ms, blocking ${Math.round(mk.blockingDuration)}, script ${Math.round((0,Zk.q)(mk))}`);
        const Gk = [...mk.scripts].sort(((kk, mk) => mk.duration - kk.duration))[0];
        void 0 !== Gk && this.deps.log(`join late s1 ${Math.round(Gk.duration)} ms ${lk(Gk)}`)
      }
      logWindow(kk, mk) {
        var Gk;
        const Qk = null !== (Gk = kk.endedAtMs) && void 0 !== Gk ? Gk : performance.now(),
          hk = [null === kk.firstView ? "no first view yet" : `first view +${((kk.firstView.atMs-kk.joinMs)/1e3).toFixed(1)} s (${kk.firstView.anchor})`, `window ${((Qk-kk.joinMs)/1e3).toFixed(1)} s`, `${kk.frames} frames ${Math.round(kk.durationMs)} ms, blocking ${Math.round(kk.blockingMs)}, script ${Math.round(kk.scriptMs)}`, `keys ${kk.keys.size} (other ${Math.round(kk.otherMs)} ms)`];
        null !== mk && hk.push(mk), this.deps.log(`join loafs${kk.lateStart?" (late start)":""}: ${hk.join(", ")}`);
        [...kk.keys.values()].sort(((kk, mk) => mk.ms - kk.ms)).slice(0, 5).forEach(((kk, mk) => {
          this.deps.log(`join s${mk+1} ${Math.round(kk.ms)} ms x${kk.count} ${kk.names}`)
        }))
      }
      logLongFrame(kk) {
        const mk = kk.startTime + kk.duration,
          Gk = kk.renderStart > 0 ? mk - kk.renderStart : 0,
          Qk = kk.styleAndLayoutStart > 0 ? mk - kk.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(kk.duration)} ms at ${Math.round(kk.startTime)} ms: blocking ${Math.round(kk.blockingDuration)}, script ${Math.round((0,Zk.q)(kk))}, render ${Math.round(Gk)}, style/layout ${Math.round(Qk)}, ${kk.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...kk.scripts].sort(((kk, mk) => mk.duration - kk.duration)).slice(0, 3).forEach(((kk, mk) => {
          this.deps.log(`loaf s${mk+1} ${Math.round(kk.duration)} ms forced ${Math.round(kk.forcedStyleAndLayoutDuration)} ${lk(kk)}`)
        }))
      }
    }
    var Rk = Gk(1636);
    class Pk {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = kk => {
          var mk;
          const Gk = kk;
          this.add(Gk.startTime, Gk.duration, Gk.blockingDuration, (0, Zk.q)(Gk)), null === (mk = this.listener) || void 0 === mk || mk.call(this, Gk)
        }, this.onLongTask = kk => {
          this.add(kk.startTime, kk.duration, 0, 0)
        }, this.loafObserver = (0, Rk.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Rk.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(kk) {
        this.listener = kk
      }
      drain() {
        var kk;
        null === (kk = this.loafObserver) || void 0 === kk || kk.takeRecords().forEach(this.onLongFrame)
      }
      add(kk, mk, Gk, Qk) {
        this.entries.set([kk, mk, Gk, Qk], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(kk, mk) {
        if (null === this.kind) return "long tasks n/a";
        let Gk = 0,
          Qk = 0,
          hk = 0,
          ck = 0;
        for (let Hk = 0; Hk < this.size; Hk++) {
          const xk = 4 * Hk,
            Jk = this.entries[xk] + this.entries[xk + 1];
          Jk > kk && Jk <= mk + 2 && (Gk++, Qk += this.entries[xk + 1], hk += this.entries[xk + 2], ck += this.entries[xk + 3])
        }
        const xk = "loaf" === this.kind && Gk > 0 ? ` (blocking ${hk.toFixed(0)}, script ${ck.toFixed(0)})` : "";
        return `${Gk} ${this.kind} ${Qk.toFixed(0)} ms${xk}`
      }
    }
    var Lk = Gk(44350);
    const ik = 1e4;

    function Ik(kk) {
      return Math.round(kk).toString()
    }

    function Tk(kk, mk) {
      return kk < 0 ? "not yet" : kk < mk ? "before the join" : `+${((kk-mk)/1e3).toFixed(1)} s`
    }
    let vk = !1,
      Sk = null;

    function uk(kk, mk, Gk) {
      (0, xk.m)("frame", function(kk, mk, Gk, Qk, hk) {
        const ck = Gk.textureMs - mk.textureMs,
          xk = Gk.rasterMs - mk.rasterMs,
          Hk = Gk.encodeMs - mk.encodeMs,
          Jk = Gk.modelMs - mk.modelMs,
          dk = Gk.pageDraws - mk.pageDraws,
          Zk = Gk.modelPageDraws - mk.modelPageDraws;
        return `icons ${kk} (${Tk(hk,Qk)}): page ${dk+Zk} drawn (models ${Zk}), ${Ik(ck+xk+Hk+Jk)} ms main thread (textures ${Ik(ck)}, raster ${Ik(xk)}, encode ${Ik(Hk)}, models ${Ik(Jk)}), longest piece ${Ik(Gk.maxMs)} ms; worker ${Gk.workerDraws-mk.workerDraws} drawn, asked ${Tk(Gk.workerAskedMs,Qk)}, started ${Tk(Gk.workerStartedMs,Qk)}`
      }(kk, mk, (0, Lk.d)(), Gk, performance.now()))
    }
    var Dk = Gk(12910),
      ak = Gk(42183);
    const wk = 250,
      Ek = 40,
      Yk = 240,
      Ok = "ChatInput";
    let Kk = !1;

    function bk(kk) {
      let mk = 0;
      return Gk => {
        mk >= kk || (mk++, (0, xk.m)("frame", `${Gk}${mk===kk?" (last of these lines)":""}`))
      }
    }

    function tk() {
      if (Kk) return;
      Kk = !0;
      const kk = bk(Ek),
        mk = bk(Ek),
        Gk = bk(Yk);
      let Qk = 0,
        hk = !1,
        xk = 0,
        Hk = 0,
        Jk = 0,
        dk = 0,
        Zk = null;

      function jk() {
        null !== Zk && (clearTimeout(Zk), Zk = null), 0 !== Jk && (Gk(`chat keys ${Jk} in ${(0,ck.c)(performance.now()-dk)} ms from ${(0,ck.c)(dk)} ms`), Jk = 0, Hk++)
      }

      function Mk() {
        let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Qk = performance.now(), hk = !1, xk = 0, Hk = 0, kk(`chat ${mk?"already open":"opened"} at ${(0,ck.c)(Qk)} ms`)
      }(0, ak.h)((() => {
        (0, ak.e)() ? Mk(): function() {
          jk();
          const kk = performance.now();
          mk(`chat closed (${hk?"sent":"not sent"}) at ${(0,ck.c)(kk)} ms: open ${(0,ck.c)(kk-Qk)} ms, ${xk} keys in ${Hk} batches`)
        }()
      })), (0, ak.i)((() => {
        (0, ak.e)() && (hk = !0)
      })), document.addEventListener("input", (kk => {
        (0, ak.e)() && kk.target instanceof HTMLElement && kk.target.classList.contains(Ok) && (xk++, 0 === Jk && (dk = performance.now(), Zk = setTimeout(jk, wk)), Jk++)
      }), {
        capture: !0,
        passive: !0
      }), (0, ak.e)() && Mk(!0)
    }
    var Bk = Gk(55351),
      Nk = Gk(54220);
    class Wk {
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
        }, this.lastMs = 0, this.hidden = new Bk.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(kk) {
        this.source = kk
      }
      start(kk) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = kk
      }
      take(kk) {
        var mk;
        const Gk = [];
        if (!0 === (null === (mk = this.source) || void 0 === mk ? void 0 : mk.call(this, this.now)) && (Qk = this.now, hk = this.before, Qk.chunksReceived !== hk.chunksReceived || Qk.chunksCancelled !== hk.chunksCancelled || Qk.chunksStored !== hk.chunksStored || Qk.jobsSent !== hk.jobsSent || Qk.jobsDone !== hk.jobsDone || Qk.jobsInFlight !== hk.jobsInFlight || Qk.workersLive !== hk.workersLive || Qk.workersRetired !== hk.workersRetired)) {
          Gk.push(function(kk, mk) {
            const Gk = [`chunks +${(0,Nk.b)(kk.chunksReceived,mk.chunksReceived)} got`, `+${(0,Nk.b)(kk.chunksCancelled,mk.chunksCancelled)} cancelled`];
            kk.chunksStored >= 0 && Gk.push(`${kk.chunksStored} stored`);
            const Qk = `jobs +${(0,Nk.b)(kk.jobsSent,mk.jobsSent)} sent, +${(0,Nk.b)(kk.jobsDone,mk.jobsDone)} done, ${kk.jobsInFlight} in flight`;
            return `${Gk.join(", ")}; ${Qk}; workers ${kk.workersLive} live, ${kk.workersRetired} retired`
          }(this.now, this.before));
          const kk = this.before;
          this.before = this.now, this.now = kk
        }
        var Qk, hk;
        const ck = this.hidden.totals(kk),
          xk = ck.changes - this.hiddenBefore.changes,
          Hk = ck.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((xk > 0 || Hk > 0) && (Gk.push((0, Bk.f)({
            changes: xk,
            hiddenMs: Hk
          })), this.hiddenBefore = ck), 0 === Gk.length) return null;
        const Jk = `load ${Math.round((kk-this.lastMs)/1e3)}s: ${Gk.join("; ")}`;
        return this.lastMs = kk, Jk
      }
    }
    class Vk {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(kk, mk, Gk) {
        this.count++, "paced" === kk ? this.paced++ : "skipped" === kk && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = mk, this.longestAhead = Gk)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const kk = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${kk} other, longest ${this.longest} in ${(0,ck.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const zk = 2e4,
      Ak = 5e3,
      yk = 6e4,
      Fk = 250,
      fk = 10,
      rk = 6e4,
      sk = 8192;

    function km(kk) {
      return kk.mainMs = 0, kk.renderMs = 0, kk.ticks = 0, kk.tickMs = 0, kk.rafs = 0, kk.pendingBefore = -1, kk.pendingMax = -1, kk.pendingAfter = -1, kk
    }

    function mm() {
      return km({})
    }
    class Gm {
      constructor() {
        this.intervals = new Float64Array(sk), this.totals = mm(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Vk, this.shown = 0, this.dropped = 0
      }
      reset() {
        km(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Qm() {
      var kk, mk;
      const Gk = dk.f.stack();
      return [null !== (kk = null === (mk = (0, Hk.c)(Gk)) || void 0 === mk ? void 0 : mk.toLowerCase()) && void 0 !== kk ? kk : null, (0, Jk.p)(Gk)].filter((kk => null !== kk)).join("+") || "none"
    }
    class hm {
      constructor() {
        this.longTasks = new Pk, this.loafScripts = function(kk, mk) {
          const Gk = new Ck({
            openMenus: mk,
            log: kk => {
              (0, xk.m)("frame", kk)
            },
            drain: () => {
              kk.drain()
            }
          });
          return "loaf" !== kk.kind || (kk.listen((kk => {
            Gk.onEntry(kk)
          })), jk.l.subscribe("gameJoined", (() => {
            Gk.joined(performance.now())
          })), jk.l.subscribe("gamePlayable", (() => {
            Gk.playable(performance.now())
          })), (0, xk.D)((() => {
            Gk.hide()
          })), Gk.lateStart(performance.now())), Gk
        }(this.longTasks, Qm), this.summary = new Gm, this.current = mm(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = fk, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Wk, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (kk, mk, Gk, hk, ck, xk) => {
          this.ahead = kk.headerWord(Qk.R.Pacing) & Qk.hb.AheadMask, this.frame(mk, Gk, hk, ck, kk.headerWord(Qk.R.RenderUs) / 1e3, kk.headerWord(Qk.R.TicksRun), xk, kk.headerWord(Qk.R.RenderPending))
        }, this.wasmPeekPaced = kk => {
          const mk = performance.now();
          this.frame(mk, mk, "paced", kk, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (kk, mk, Gk) => {
          this.frame(kk, mk, "drawn", Gk, mk - kk, 0, 0, -1)
        }, this.jsTick = kk => {
          this.current.mainMs += kk, this.current.ticks++, this.current.tickMs += kk
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const kk = performance.now();
          let mk = 0;
          for (const Gk of this.waiting) {
            if (Gk.dueMs > kk) {
              this.waiting[mk++] = Gk;
              continue
            }
            const Qk = [`long frame ${(0,ck.c)(Gk.intervalMs)} ms ending at ${(0,ck.c)(Gk.endMs)} ms: main ${(0,ck.c)(Gk.mainMs)} (render ${(0,ck.c)(Gk.renderMs)}, ${Gk.ticks} ticks ${(0,ck.c)(Gk.tickMs)}), outside ${(0,ck.c)(Gk.intervalMs-Gk.mainMs)}`, `${Gk.rafs} rafs`];
            Gk.pendingBefore >= 0 && Qk.push(`pending ${Gk.pendingBefore} -> ${Gk.pendingAfter} (max ${Gk.pendingMax})`), Qk.push(this.longTasks.describe(Gk.endMs - Gk.intervalMs, Gk.endMs)), (0, xk.m)("frame", Qk.join("; "))
          }
          this.waiting.length = mk, mk > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - kk))
        }, this.flush = () => {
          this.flushTimer = null;
          const kk = performance.now(),
            mk = Math.round((kk - this.lastFlushMs) / 1e3);
          this.lastFlushMs = kk, this.scheduleFlush();
          if (this.logSummary(mk) || this.inGameSinceFlush) {
            const mk = this.loadLine.take(kk);
            null !== mk && (0, xk.m)("frame", mk)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(kk, mk) {
        var Gk;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, xk.m)("frame", `start: ${kk} client, ${mk}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Gk=this.longTasks.kind)&&void 0!==Gk?Gk:"n/a"}; a summary each ${zk/1e3} s in game (${Ak/1e3} s for the first ${yk/1e3} s), outliers over ${Fk} ms`)
      }
      setLoadCounts(kk) {
        this.loadLine.setSource(kk)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const kk = performance.now() - this.startedMs < yk;
        this.flushTimer = setTimeout(this.flush, kk ? Ak : zk)
      }
      frame(kk, mk, Gk, Qk, ck, xk, Hk, Jk) {
        if (!Qk) return this.restart(), void(this.lastPending = Jk);
        const dk = this.current;
        (0, hk.e)(Gk) ? (this.lastDrawnStartMs >= 0 && (dk.pendingAfter = this.lastPending, this.closeInterval(kk - this.lastDrawnStartMs, kk)), this.lastDrawnStartMs = kk, km(dk).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Gk, mk - this.lastDrawnStartMs, this.ahead), dk.mainMs += mk - kk, dk.renderMs += ck, dk.ticks += xk, dk.tickMs += Hk, dk.pendingMax = Math.max(dk.pendingMax, Jk), this.lastPending = Jk, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Jk)
      }
      closeInterval(kk, mk) {
        const Gk = this.summary,
          Qk = this.current;
        Gk.frames < sk && (Gk.intervals[Gk.frames] = kk), Gk.frames++, Gk.maxMs = Math.max(Gk.maxMs, kk), (0, Dk.y)(kk);
        const hk = Gk.totals;
        hk.mainMs += Qk.mainMs, hk.renderMs += Qk.renderMs, hk.ticks += Qk.ticks, hk.tickMs += Qk.tickMs, hk.rafs += Qk.rafs, kk > 50 && Gk.slow++, kk > Fk && this.outlier(kk, mk)
      }
      outlier(kk, mk) {
        const Gk = Math.floor((mk - this.lastRefillMs) / rk);
        Gk > 0 && (this.tokens = Math.min(fk, this.tokens + Gk), this.lastRefillMs += Gk * rk), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: mk,
          intervalMs: kk,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(kk) {
        const mk = this.summary,
          Gk = mk.totals;
        if (0 === mk.frames) return mk.undrawn.count > 0 && (0, xk.m)("frame", `${kk}s: no frames drawn, ${mk.undrawn.describe()}; pending max ${Gk.pendingMax}`), mk.undrawn.count > 0;
        const Qk = mk.intervals.subarray(0, Math.min(mk.frames, sk)).sort(),
          hk = [`${mk.frames} frames, median ${(0,ck.c)((0,ck.d)(Qk,.5))} p95 ${(0,ck.c)((0,ck.d)(Qk,.95))} max ${(0,ck.c)(mk.maxMs)} ms, ${mk.slow} over 50, ${mk.shown+mk.dropped} over ${Fk}`, `${Gk.rafs} rafs, ${mk.undrawn.describe()}`, `main ${(0,ck.c)(Gk.mainMs)} ms (render ${(0,ck.c)(Gk.renderMs)}, ${Gk.ticks} ticks ${(0,ck.c)(Gk.tickMs)})`];
        return Gk.pendingMax >= 0 && hk.push(`pending max ${Gk.pendingMax}`), this.ahead >= 0 && hk.push(`${this.ahead} frames ahead`), hk.push(`outliers ${mk.shown} logged, ${mk.dropped} dropped`), this.loafScripts.dropped > 0 && hk.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, xk.m)("frame", `${kk}s: ${hk.join("; ")}`), !0
      }
    }
    let cm = null;

    function xm(kk, mk) {
      return cm ??= new hm, (0, Dk.M)(mk.split(",", 1)[0]), vk || (vk = !0, jk.l.subscribe("gameJoined", (() => {
        null !== Sk && (clearTimeout(Sk), Sk = null)
      })), jk.l.subscribe("gamePlayable", (() => {
        const kk = (0, Lk.e)();
        null !== kk ? (uk("at playable", kk.atJoin, kk.joinedMs), Sk = setTimeout((() => {
          Sk = null, uk(ik / 1e3 + " s after playable", kk.atJoin, kk.joinedMs)
        }), ik)) : (0, xk.m)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Dk.O)(), tk(), cm.start(kk, mk), cm
    }
  },
  12910: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => lk,
      F: () => pk,
      I: () => ek,
      M: () => Sk,
      O: () => nk,
      b: () => Uk,
      d: () => Xk,
      h: () => qk,
      l: () => Ek,
      o: () => gk,
      r: () => Dk,
      v: () => wk,
      y: () => Lk
    });
    var Qk = Gk(27),
      hk = Gk(12919),
      ck = Gk(12923),
      xk = Gk(1612);
    const Hk = 40;
    let Jk = !1,
      dk = null,
      Zk = null,
      jk = 0;

    function Mk() {
      let kk = 0;
      return mk => {
        kk >= Hk || (kk++, (0, xk.m)("frame", `${mk} at ${(0,ck.c)(performance.now())} ms${kk===Hk?" (last of these lines)":""}`))
      }
    }

    function nk() {
      if (jk = 0, Jk) return;
      Jk = !0, document.hidden && (dk = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (dk = performance.now(), Zk = null) : Zk = performance.now()
      }));
      const kk = Mk();
      Qk.l.subscribe("cameraZoomSet", (mk => {
        0 === jk && mk > 0 ? kk(`zoom left first person (to ${mk.toFixed(1)})`) : jk > 0 && 0 === mk && kk("zoom back to first person"), jk = mk
      }));
      const mk = Mk(),
        Gk = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [hk, ck] of Object.entries(Gk)) Qk.l.subscribe(hk, (() => {
        mk(`emote wheel asked for (${ck})`)
      }))
    }

    function ek(kk, mk, Gk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `${kk} prewarm ${mk} after ${Math.round(Gk)} ms, at ${(0,ck.c)(performance.now())} ms`)
    }

    function Xk(kk, mk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `chat effect prewarm scope ${kk}, worn in the room: [${mk.join(", ")}], at ${(0,ck.c)(performance.now())} ms`)
    }

    function Uk(kk, mk, Gk) {
      if ((0, xk.u)("frame")) {
        const Qk = "menu" === Gk ? "for the menu's tiles" : "for a player present";
        (0, xk.m)("frame", `chat effect prewarm drew ${kk} ${Qk} after ${Math.round(mk)} ms, at ${(0,ck.c)(performance.now())} ms`)
      }
    }

    function gk(kk, mk, Gk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `emote wheel drawn closed (opacity ${Gk}) ${kk} after ${Math.round(mk)} ms, at ${(0,ck.c)(performance.now())} ms`)
    }

    function lk(kk, mk, Gk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `join wait prewarm ${kk} ${mk} after ${Math.round(Gk)} ms, at ${(0,ck.c)(performance.now())} ms`)
    }

    function pk(kk) {
      (0, xk.u)("frame") && (0, xk.m)("frame", `join wait prewarm off (${kk}), at ${(0,ck.c)(performance.now())} ms`)
    }

    function qk() {
      (0, xk.u)("frame") && (0, xk.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ck.c)(performance.now())} ms`)
    }
    const Ck = 1e3,
      Rk = 5e3,
      Pk = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Lk(kk) {
      var mk;
      Pk.watching && (Pk.frames++, Pk.longestMs = Math.max(Pk.longestMs, kk), null !== (mk = Tk) && void 0 !== mk && mk.tailOver && ak())
    }
    let ik = "unknown",
      Ik = null,
      Tk = null,
      vk = 0;

    function Sk(kk) {
      ik = kk
    }

    function uk(kk) {
      return kk.join(",")
    }

    function Dk(kk, mk) {
      Ik = {
        atMs: performance.now(),
        by: kk,
        slots: uk(mk)
      }
    }

    function ak() {
      var kk;
      const mk = Tk;
      if (null === mk) return;
      Tk = null, null !== mk.timer && clearTimeout(mk.timer);
      const {
        longestMs: Gk,
        frames: Qk
      } = Pk;
      Pk.watching = !1;
      const hk = performance.now(),
        Jk = null !== (kk = mk.closedMs) && void 0 !== kk ? kk : hk,
        dk = `to ${Math.round(hk-Jk)} ms after its close ${Math.round(Jk-mk.openedMs)} ms in`,
        Zk = 0 === Qk ? "no drawn frames counted" : `longest frame ${(0,ck.c)(Gk)} ms of ${Qk}`;
      vk++, (0, xk.m)("frame", `${mk.text}; ${Zk} ${dk}${vk===Hk?" (last of these lines)":""}`)
    }

    function wk(kk, mk, Gk) {
      if (null !== Tk && null === Tk.closedMs) return;
      if (ak(), !(0, xk.u)("frame") || vk >= Hk) return;
      const Qk = performance.now(),
        Jk = (0, hk.c)(),
        jk = [`emote wheel opened (${kk}) at ${(0,ck.c)(Qk)} ms`];
      null === Ik ? jk.push("never drawn before", null === Jk ? "no render loss" : "a render loss before") : jk.push(`last drawn ${Math.round(Qk-Ik.atMs)} ms before (${Ik.by})`, Ik.slots === uk(mk) ? "slots same" : "slots changed", null !== Jk && Jk >= Ik.atMs ? "a render loss since" : "no render loss since"), jk.push(Gk ? "face drawn afresh" : "face same", function(kk) {
        return null === dk ? "page not hidden since the frame topic started" : null === Zk ? `page hidden ${Math.round(kk-dk)} ms before, not shown since` : `page last hidden ${Math.round(kk-dk)} ms before (for ${Math.round(Zk-dk)} ms)`
      }(Qk), `backend ${ik}`), Tk = {
        openedMs: Qk,
        closedMs: null,
        tailOver: !1,
        text: jk.join(", "),
        timer: null
      }, Pk.longestMs = 0, Pk.frames = 0, Pk.watching = !0
    }

    function Ek(kk) {
      Dk("open", kk);
      const mk = Tk;
      null !== mk && null === mk.closedMs && (mk.closedMs = performance.now(), mk.timer = setTimeout((() => {
        mk.tailOver = !0, mk.timer = setTimeout(ak, Rk)
      }), Ck))
    }
  },
  7625: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Mk,
      c: () => dk,
      d: () => nk
    });
    var Qk = Gk(2308),
      hk = Gk(1307);
    const ck = 300,
      xk = 2e3,
      Hk = 500,
      Jk = 40;

    function dk(kk) {
      const mk = kk.findLast((kk => "dialog" !== kk.kind));
      return void 0 === mk ? null : (0, hk.o)(mk)
    }

    function Zk(kk) {
      const mk = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Jk);
      return "" === mk ? "-" : mk
    }

    function jk(kk) {
      return kk ? "1" : "0"
    }

    function Mk(kk) {
      const mk = new Map;
      let Gk = 0,
        Qk = kk.everythingMenu(),
        hk = kk.inGameMenu(),
        Jk = "inventory" === hk && kk.chestOpen(),
        dk = null,
        Mk = !1;
      const nk = Qk => {
        kk.defer((() => {
          (mk => {
            if (!Mk) {
              if (Gk === ck) return Mk = !0, void kk.log(`menu line cap reached: ${ck} lines logged this page load`);
              Gk++, kk.log(mk)
            }
          })(`${Qk} ${function(kk,mk){const Gk=[...kk].filter((kk=>{let[,Gk]=kk;return mk-Gk<=xk})).sort(((kk,mk)=>mk[1]-kk[1])).map((kk=>{let[Gk,Qk]=kk;return`
            $ {
              Gk
            }: $ {
              Math.max(0, Math.round(mk - Qk))
            }
            `}));return Gk.length>0?`
            recent = $ {
              Gk.join(",")
            }
            `:"via=programmatic"}(mk,kk.now())} ${(()=>{const mk=kk.page();return`locked=${jk(mk.locked)} hidden=${jk(mk.hidden)} focus=${jk(mk.focused)}`})()}`)
        }))
      };
      return {
        signal: Gk => {
          mk.set(Gk, kk.now())
        },
        everythingMenuChanged: kk => {
          const mk = Qk;
          Qk = kk, null === mk && null !== kk ? nk(`menu open name=${Zk(kk)}`) : null !== mk && null === kk && nk(`menu close name=${Zk(mk)}`)
        },
        inGameMenuChanged: mk => {
          const Gk = hk;
          if (hk = mk, "inventory" === mk) return void(Jk = kk.chestOpen() || null !== dk && kk.now() - dk <= Hk);
          const Qk = "inventory" === Gk && (Jk || kk.chestOpen());
          Jk = !1, Qk && nk(`chest close to=${Zk(mk)} menu=${Zk(kk.everythingMenu())} alive=${jk(kk.alive())}`)
        },
        chestToggled: Gk => {
          if (!Gk) return void mk.set("serverClose", kk.now());
          dk = kk.now();
          nk(`chest open again=${jk("inventory"===hk)}`)
        }
      }
    }

    function nk(kk) {
      return "Escape" === kk.key ? "escape" : (0, Qk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
    }
  },
  55351: (kk, mk, Gk) => {
    function Qk(kk) {
      return `hidden ${kk.changes} changes, ${Math.round(kk.hiddenMs)} ms`
    }
    Gk.d(mk, {
      d: () => hk,
      f: () => Qk
    });
    class hk {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(kk) {
        this.changes++, document.hidden ? this.hiddenSinceMs = kk : this.hiddenSinceMs >= 0 && (this.hiddenMs += kk - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(kk) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? kk - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44350: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ek,
      e: () => nk,
      f: () => Zk,
      i: () => jk,
      m: () => Jk,
      p: () => dk,
      s: () => Hk
    });
    var Qk = Gk(1612),
      hk = Gk(27);
    const ck = {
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

    function xk() {
      return (0, Qk.u)("frame")
    }

    function Hk(kk, mk) {
      if (!xk()) return mk();
      const Gk = performance.now();
      try {
        return mk()
      } finally {
        const mk = performance.now() - Gk;
        ck[kk] += mk, ck.maxMs = Math.max(ck.maxMs, mk)
      }
    }

    function Jk(kk) {
      xk() && (kk ? ck.modelPageDraws++ : ck.pageDraws++)
    }

    function dk() {
      xk() && ck.workerDraws++
    }

    function Zk() {
      xk() && ck.workerAskedMs < 0 && (ck.workerAskedMs = performance.now())
    }

    function jk() {
      xk() && ck.workerStartedMs < 0 && (ck.workerStartedMs = performance.now())
    }
    let Mk = null;

    function nk() {
      return Mk
    }

    function ek() {
      return {
        ...ck
      }
    }
    hk.l.subscribe("gameJoined", (() => {
      xk() && (ck.maxMs = 0, Mk = {
        atJoin: ek(),
        joinedMs: performance.now()
      })
    }))
  },
  12919: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => hk
    });
    let Qk = null;

    function hk() {
      Qk = performance.now()
    }

    function ck() {
      return Qk
    }
  },
  44292: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk,
      g: () => Qk
    });
    const Qk = "bloxd-wasm-joined",
      hk = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);