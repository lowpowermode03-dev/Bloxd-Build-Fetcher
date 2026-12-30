export const id = 44;
export const ids = [44];
export const modules = {
  65655: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      EXTRA_LINES_JOINS: () => Id,
      FIRST_SUMMARIES_FOR_MS: () => td,
      FIRST_SUMMARY_MS: () => Yd,
      FrameDebugLog: () => Jd,
      JOIN_EXTRA_LINES: () => Vd,
      OUTLIER_BURST: () => Md,
      OUTLIER_MS: () => cd,
      OUTLIER_REFILL_MS: () => nd,
      SUMMARY_MS: () => Dd,
      startFrameDebug: () => Td
    });
    var sw = xw(8527),
      Kw = xw(8516),
      ow = xw(13611),
      vw = xw(2482),
      Ow = xw(8292),
      Ww = xw(1428),
      Sw = xw(1417),
      Cw = xw(1765),
      Hw = xw(1760),
      bw = xw(17),
      mw = xw(44824);
    class Dw {
      constructor(ww) {
        this.log = ww, this.unread = new Set
      }
      freeze(ww, dw) {
        for (const Kw of function(ww, dw) {
            const xw = (0, Cw.c)(ww),
              sw = [`loaf split: render start ${ww.renderStart>0?`${Math.round(ww.renderStart-ww.startTime)} ms`:"none"}, first UI event ${null===xw?"none":`${xw} ms`}, scripts (start ms type)`];
            for (const Kw of (0, Cw.l)(ww, dw, 40)) {
              const ww = `${sw[sw.length-1]}, ${Kw}`;
              ww.length <= 340 ? sw[sw.length - 1] = ww : sw.push(`loaf split: ${Kw}`)
            }
            return sw
          }(ww, dw)) this.log(Kw);
        const xw = `loaf press (frame at ${Math.round(ww.startTime)} ms)`,
          sw = new Cw.b(ww, (ww => {
            this.unread.delete(sw), ww.slice(0, 6).forEach((ww => {
              this.log(`${xw}: ${ww}`)
            })), 0 === ww.length ? this.log(`${xw}: none reported yet`) : ww.length > 6 && this.log(`${xw}: ${ww.length-6} more`)
          }));
        this.unread.add(sw)
      }
      hide() {
        for (const ww of this.unread) ww.read()
      }
    }
    const Yw = 9e4;

    function tw(ww) {
      requestAnimationFrame((() => {
        setTimeout(ww, 0)
      }))
    }

    function Mw(ww) {
      return performance.getEntriesByName(ww, "mark").map((ww => ww.startTime))
    }

    function nw(ww) {
      return function(ww) {
        if (ww.length <= 70) return ww;
        const dw = Math.floor(33.5);
        return `${ww.slice(0,dw)}...${ww.slice(ww.length-(67-dw))}`
      }(ww.replace(/^https?:\/\//, ""))
    }

    function Vw(ww) {
      return {
        source: (0, Hw.p)(ww.sourceURL, 1 / 0),
        invoker: (0, Hw.g)(ww.invoker, ww.invokerType, 1 / 0)
      }
    }

    function Iw(ww) {
      const {
        source: dw,
        invoker: xw
      } = Vw(ww), sw = [ww.invokerType || "-"];
      xw !== dw && sw.push(nw(xw)), sw.push(`src ${""===dw?"-":nw(dw)}`), ww.sourceCharPosition >= 0 && sw.push(`@${ww.sourceCharPosition}`);
      const Kw = (0, Hw.f)(ww.sourceFunctionName).slice(0, 70);
      return "" !== Kw && sw.push(`fn ${Kw}`), sw.join(" ")
    }

    function Nw(ww) {
      const {
        source: dw,
        invoker: xw
      } = Vw(ww);
      return [ww.invokerType, xw, dw, ww.sourceFunctionName, ww.sourceCharPosition].join("\n")
    }

    function Pw(ww, dw) {
      const xw = dw.startTime + dw.duration;
      return xw > ww.joinMs && xw <= ww.untilMs && (null === ww.endedAtMs || dw.startTime <= ww.endedAtMs)
    }
    class yw {
      constructor(ww) {
        var dw, xw;
        this.deps = ww, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ww = this.window;
          if (null === ww) return;
          ww.endedAtMs = performance.now();
          const dw = () => {
            this.window === ww && this.close()
          };
          ww.timer = setTimeout(dw, 15e3), this.afterNextFrame(dw)
        }, this.marks = null !== (dw = ww.marks) && void 0 !== dw ? dw : Mw, this.afterNextFrame = null !== (xw = ww.afterNextFrame) && void 0 !== xw ? xw : tw, this.freezes = new Dw(ww.log)
      }
      onEntry(ww) {
        const dw = ww.startTime + ww.duration,
          xw = this.window,
          sw = this.cutWindow,
          Kw = this.loggedWindow;
        if (null !== sw && Pw(sw, ww) ? this.addToWindow(sw, ww) : null !== xw && Pw(xw, ww) ? this.addToWindow(xw, ww) : null !== Kw && Pw(Kw, ww) && Kw.lateFrames < 3 && (Kw.lateFrames++, this.logLateFrame(Kw, ww)), Math.max(ww.blockingDuration, (0, Hw.m)(ww)) < 1e3) return;
        const ow = this.marks(mw.f)[0];
        void 0 === ow || dw <= ow || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ww)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ww) {
        var dw;
        const xw = null !== (dw = this.marks(mw.f).at(-1)) && void 0 !== dw ? dw : ww;
        if (xw === this.lastOpenedJoinMs) return;
        const sw = this.window;
        this.open(xw, ww, !1), null !== sw && (clearTimeout(sw.timer), sw.untilMs = xw, this.cutWindow = sw, this.deps.drain(), this.cutWindow = null, this.logWindow(sw, "cut by join"))
      }
      playable(ww) {
        const dw = this.window;
        if (null === dw || null !== dw.firstView || null !== dw.endedAtMs) return;
        const xw = this.marks(mw.b).at(-1);
        this.setFirstView(dw, void 0 !== xw && xw > dw.joinMs ? {
          atMs: xw,
          anchor: "mark"
        } : {
          atMs: ww,
          anchor: "playable event"
        }, ww)
      }
      lateStart(ww) {
        const dw = this.marks(mw.f).at(-1);
        if (void 0 === dw || dw === this.lastOpenedJoinMs || ww - dw >= Yw) return;
        const xw = this.open(dw, ww, !0),
          sw = this.marks(mw.b).at(-1);
        void 0 !== sw && sw > dw && this.setFirstView(xw, {
          atMs: sw,
          anchor: "mark"
        }, ww)
      }
      hide() {
        const ww = this.window;
        null === ww || ww.hiddenLogged || (ww.hiddenLogged = !0, this.deps.drain(), this.logWindow(ww, "so far, tab hidden")), this.freezes.hide()
      }
      open(ww, dw, xw) {
        this.lastOpenedJoinMs = ww;
        const sw = {
          joinMs: ww,
          lateStart: xw,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ww + Yw - dw)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = sw, sw
      }
      setFirstView(ww, dw, xw) {
        ww.firstView = dw, clearTimeout(ww.timer);
        const sw = Math.min(dw.atMs + 2e4, ww.joinMs + Yw);
        ww.timer = setTimeout(this.timedOut, Math.max(0, sw - xw))
      }
      addToWindow(ww, dw) {
        ww.frames++, ww.durationMs += dw.duration, ww.blockingMs += dw.blockingDuration, ww.scriptMs += (0, Hw.m)(dw);
        for (const xw of dw.scripts) {
          const dw = Nw(xw),
            sw = ww.keys.get(dw);
          void 0 !== sw ? (sw.ms += xw.duration, sw.count++) : ww.keys.size < 64 ? ww.keys.set(dw, {
            ms: xw.duration,
            count: 1,
            names: Iw(xw)
          }) : ww.otherMs += xw.duration
        }
      }
      close() {
        this.deps.drain();
        const ww = this.window;
        null !== ww && (this.window = null, clearTimeout(ww.timer), this.logWindow(ww, null), this.loggedWindow = ww)
      }
      logLateFrame(ww, dw) {
        this.deps.log(`join late frame (window from ${Math.round(ww.joinMs)} ms): ${Math.round(dw.duration)} ms at ${Math.round(dw.startTime)} ms, blocking ${Math.round(dw.blockingDuration)}, script ${Math.round((0,Hw.m)(dw))}`);
        const xw = (0, Cw.j)(dw.scripts)[0];
        void 0 !== xw && this.deps.log(`join late s1 ${Math.round(xw.duration)} ms ${Iw(xw)}`)
      }
      logWindow(ww, dw) {
        var xw;
        const sw = null !== (xw = ww.endedAtMs) && void 0 !== xw ? xw : performance.now(),
          Kw = [null === ww.firstView ? "no first view yet" : `first view +${((ww.firstView.atMs-ww.joinMs)/1e3).toFixed(1)} s (${ww.firstView.anchor})`, `window ${((sw-ww.joinMs)/1e3).toFixed(1)} s`, `${ww.frames} frames ${Math.round(ww.durationMs)} ms, blocking ${Math.round(ww.blockingMs)}, script ${Math.round(ww.scriptMs)}`, `keys ${ww.keys.size} (other ${Math.round(ww.otherMs)} ms)`];
        null !== dw && Kw.push(dw), this.deps.log(`join loafs${ww.lateStart?" (late start)":""}: ${Kw.join(", ")}`);
        [...ww.keys.values()].sort(((ww, dw) => dw.ms - ww.ms)).slice(0, 5).forEach(((ww, dw) => {
          this.deps.log(`join s${dw+1} ${Math.round(ww.ms)} ms x${ww.count} ${ww.names}`)
        }))
      }
      logLongFrame(ww) {
        const dw = ww.startTime + ww.duration,
          xw = ww.renderStart > 0 ? dw - ww.renderStart : 0,
          sw = ww.styleAndLayoutStart > 0 ? dw - ww.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ww.duration)} ms at ${Math.round(ww.startTime)} ms: blocking ${Math.round(ww.blockingDuration)}, script ${Math.round((0,Hw.m)(ww))}, render ${Math.round(xw)}, style/layout ${Math.round(sw)}, ${ww.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, Cw.j)(ww.scripts).slice(0, 3).forEach(((ww, dw) => {
          this.deps.log(`loaf s${dw+1} ${Math.round(ww.duration)} ms forced ${Math.round(ww.forcedStyleAndLayoutDuration)} ${Iw(ww)}`)
        })), (0, Cw.g)(ww) && this.freezes.freeze(ww, 3)
      }
    }
    var Ew = xw(1767);
    class fw {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ww => {
          var dw;
          const xw = ww;
          this.add(xw.startTime, xw.duration, xw.blockingDuration, (0, Hw.m)(xw)), null === (dw = this.listener) || void 0 === dw || dw.call(this, xw)
        }, this.onLongTask = ww => {
          this.add(ww.startTime, ww.duration, 0, 0)
        }, this.loafObserver = (0, Ew.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Ew.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ww) {
        this.listener = ww
      }
      drain() {
        var ww;
        null === (ww = this.loafObserver) || void 0 === ww || ww.takeRecords().forEach(this.onLongFrame)
      }
      add(ww, dw, xw, sw) {
        this.entries.set([ww, dw, xw, sw], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ww, dw) {
        if (null === this.kind) return "long tasks n/a";
        let xw = 0,
          sw = 0,
          Kw = 0,
          ow = 0;
        for (let Ow = 0; Ow < this.size; Ow++) {
          const vw = 4 * Ow,
            Ww = this.entries[vw] + this.entries[vw + 1];
          Ww > ww && Ww <= dw + 2 && (xw++, sw += this.entries[vw + 1], Kw += this.entries[vw + 2], ow += this.entries[vw + 3])
        }
        const vw = "loaf" === this.kind && xw > 0 ? ` (blocking ${Kw.toFixed(0)}, script ${ow.toFixed(0)})` : "";
        return `${xw} ${this.kind} ${sw.toFixed(0)} ms${vw}`
      }
    }
    var Jw = xw(2826),
      pw = xw(6864),
      Tw = xw(3009);
    const Uw = ["cube", "model", "sprite"],
      iw = 5e3;

    function aw(ww) {
      return Uw.map((dw => {
        const xw = ww.filter((ww => ww.kind === dw)).length;
        return `${dw} ${xw}`
      })).join(", ")
    }
    class Aw {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(ww, dw) {
        if (null === ww || 0 === ww.length) return null;
        this.icons = ww;
        for (const sw of Uw) {
          const xw = ww.filter((ww => ww.kind === sw));
          xw.every((ww => {
            let {
              drawn: dw
            } = ww;
            return dw
          })) ? xw.length > 0 && !this.doneMs.has(sw) && this.doneMs.set(sw, dw) : this.doneMs.delete(sw)
        }
        if (this.blank().length > 0) return null;
        const xw = [...this.doneMs].map((ww => {
          let [dw, xw] = ww;
          return `${dw} ${Math.round(xw)} ms`
        }));
        return `creative list open to all ${ww.length} visible icons drawn: ${Math.round(dw)} ms (${aw(ww)}; last ${xw.join(", ")})`
      }
      closed(ww) {
        const dw = this.blank();
        return 0 === dw.length ? null : `creative list closed after ${Math.round(ww)} ms, ${dw.length} of ${this.icons.length} visible icons not drawn (${aw(dw)})`
      }
      blank() {
        return this.icons.filter((ww => {
          let {
            drawn: dw
          } = ww;
          return !dw
        }))
      }
    }
    const jw = new Map;

    function hw(ww) {
      if (void 0 === jw.get(ww)) {
        jw.set(ww, ww.startsWith("data:"));
        const dw = new Image,
          xw = () => {
            jw.set(ww, !0)
          };
        dw.onload = xw, dw.onerror = xw, dw.src = ww
      }
      return !0 === jw.get(ww)
    }

    function qw(ww, dw, xw) {
      const sw = new Aw;
      let Kw = !1;
      const ow = () => {
        const Ow = performance.now() - dw;
        if (!xw()) {
          const ww = sw.closed(Ow);
          return void(null !== ww && (0, vw.h)("frame", ww))
        }
        const Ww = function(ww) {
          const dw = document.querySelector(".CreativeItemSlots");
          if (null === dw || !(0, Tw.e)(dw)) return null;
          const xw = dw.getBoundingClientRect(),
            sw = Jw.gameBridge.latest("inventory").player.length,
            Kw = [];
          for (const Ww of dw.querySelectorAll(".LazyLoadedItemWrapper")) {
            var ow, vw, Ow;
            const {
              top: dw,
              bottom: Sw,
              height: Cw
            } = Ww.getBoundingClientRect();
            if (0 === Cw || Sw <= xw.top || dw >= xw.bottom) continue;
            const Hw = Ww.querySelector("[data-inven-idx]");
            if (null === Hw) return null;
            const bw = Jw.gameBridge.lookup("itemIcon", null !== (ow = (0, pw.e)(ww[Number(Hw.dataset.invenIdx) - sw])) && void 0 !== ow ? ow : ""),
              mw = null !== (vw = null === (Ow = Hw.querySelector(".DrawnBlockIcon")) || void 0 === Ow ? void 0 : Ow.style.backgroundImage) && void 0 !== vw ? vw : "";
            "drawnBlock" === bw.kind ? Kw.push({
              kind: "cube",
              drawn: "" !== mw
            }) : "model" === bw.kind ? Kw.push({
              kind: "model",
              drawn: "" !== mw && !mw.includes(bw.url)
            }) : Kw.push({
              kind: "sprite",
              drawn: hw(bw.url)
            })
          }
          return Kw
        }(ww.creativeItemIds());
        Kw ||= null !== Ww;
        const Sw = sw.see(Ww, Ow);
        null !== Sw ? (0, vw.h)("frame", Sw) : (Kw || Ow < iw) && requestAnimationFrame(ow)
      };
      ow()
    }
    let uw = !1;
    var rw = xw(44752);
    const lw = 1e4;

    function kw(ww) {
      return Math.round(ww).toString()
    }

    function Qw(ww, dw) {
      return ww < 0 ? "not yet" : ww < dw ? "before the join" : `+${((ww-dw)/1e3).toFixed(1)} s`
    }
    let Rw = !1,
      zw = null;

    function ew(ww, dw, xw) {
      (0, vw.h)("frame", function(ww, dw, xw, sw, Kw) {
        const ow = xw.textureMs - dw.textureMs,
          vw = xw.rasterMs - dw.rasterMs,
          Ow = xw.encodeMs - dw.encodeMs,
          Ww = xw.modelMs - dw.modelMs,
          Sw = xw.pageDraws - dw.pageDraws,
          Cw = xw.modelPageDraws - dw.modelPageDraws;
        return `icons ${ww} (${Qw(Kw,sw)}): page ${Sw+Cw} drawn (models ${Cw}), ${kw(ow+vw+Ow+Ww)} ms main thread (textures ${kw(ow)}, raster ${kw(vw)}, encode ${kw(Ow)}, models ${kw(Ww)}), longest piece ${kw(xw.maxMs)} ms; worker ${xw.workerDraws-dw.workerDraws} drawn, asked ${Qw(xw.workerAskedMs,sw)}, started ${Qw(xw.workerStartedMs,sw)}`
      }(ww, dw, (0, rw.c)(), xw, performance.now()))
    }
    var Gw = xw(13603),
      Fw = xw(42846);
    const Zw = 250,
      Xw = 40,
      Bw = 240,
      Lw = "ChatInput";
    let gw = !1;

    function wd(ww) {
      let dw = 0;
      return xw => {
        dw >= ww || (dw++, (0, vw.h)("frame", `${xw}${dw===ww?" (last of these lines)":""}`))
      }
    }

    function dd() {
      if (gw) return;
      gw = !0;
      const ww = wd(Xw),
        dw = wd(Xw),
        xw = wd(Bw);
      let sw = 0,
        Kw = !1,
        vw = 0,
        Ow = 0,
        Ww = 0,
        Sw = 0,
        Cw = null;

      function Hw() {
        null !== Cw && (clearTimeout(Cw), Cw = null), 0 !== Ww && (xw(`chat keys ${Ww} in ${(0,ow.c)(performance.now()-Sw)} ms from ${(0,ow.c)(Sw)} ms`), Ww = 0, Ow++)
      }

      function bw() {
        let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        sw = performance.now(), Kw = !1, vw = 0, Ow = 0, ww(`chat ${dw?"already open":"opened"} at ${(0,ow.c)(sw)} ms`)
      }(0, Fw.o)((() => {
        (0, Fw.e)() ? bw(): function() {
          Hw();
          const ww = performance.now();
          dw(`chat closed (${Kw?"sent":"not sent"}) at ${(0,ow.c)(ww)} ms: open ${(0,ow.c)(ww-sw)} ms, ${vw} keys in ${Ow} batches`)
        }()
      })), (0, Fw.p)((() => {
        (0, Fw.e)() && (Kw = !0)
      })), document.addEventListener("input", (ww => {
        (0, Fw.e)() && ww.target instanceof HTMLElement && ww.target.classList.contains(Lw) && (vw++, 0 === Ww && (Sw = performance.now(), Cw = setTimeout(Hw, Zw)), Ww++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Fw.e)() && bw(!0)
    }
    var xd = xw(44746),
      sd = xw(54741);
    class Kd {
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
        }, this.lastMs = 0, this.hidden = new xd.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(ww) {
        this.source = ww
      }
      start(ww) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = ww
      }
      take(ww) {
        var dw;
        const xw = [];
        if (!0 === (null === (dw = this.source) || void 0 === dw ? void 0 : dw.call(this, this.now)) && (sw = this.now, Kw = this.before, sw.chunksReceived !== Kw.chunksReceived || sw.chunksCancelled !== Kw.chunksCancelled || sw.chunksStored !== Kw.chunksStored || sw.jobsSent !== Kw.jobsSent || sw.jobsDone !== Kw.jobsDone || sw.jobsInFlight !== Kw.jobsInFlight || sw.workersLive !== Kw.workersLive || sw.workersRetired !== Kw.workersRetired)) {
          xw.push(function(ww, dw) {
            const xw = [`chunks +${(0,sd.b)(ww.chunksReceived,dw.chunksReceived)} got`, `+${(0,sd.b)(ww.chunksCancelled,dw.chunksCancelled)} cancelled`];
            ww.chunksStored >= 0 && xw.push(`${ww.chunksStored} stored`);
            const sw = `jobs +${(0,sd.b)(ww.jobsSent,dw.jobsSent)} sent, +${(0,sd.b)(ww.jobsDone,dw.jobsDone)} done, ${ww.jobsInFlight} in flight`;
            return `${xw.join(", ")}; ${sw}; workers ${ww.workersLive} live, ${ww.workersRetired} retired`
          }(this.now, this.before));
          const ww = this.before;
          this.before = this.now, this.now = ww
        }
        var sw, Kw;
        const ow = this.hidden.totals(ww),
          vw = ow.changes - this.hiddenBefore.changes,
          Ow = ow.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((vw > 0 || Ow > 0) && (xw.push((0, xd.e)({
            changes: vw,
            hiddenMs: Ow
          })), this.hiddenBefore = ow), 0 === xw.length) return null;
        const Ww = `load ${Math.round((ww-this.lastMs)/1e3)}s: ${xw.join("; ")}`;
        return this.lastMs = ww, Ww
      }
    }
    class od {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ww, dw, xw) {
        this.count++, "paced" === ww ? this.paced++ : "skipped" === ww && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = dw, this.longestAhead = xw)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ww = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ww} other, longest ${this.longest} in ${(0,ow.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const vd = 4294967295,
      Od = 6e4;

    function Wd(ww) {
      return ww.total = -1, ww.images = -1, ww.largest = -1, ww.growth = -1, ww
    }

    function Sd(ww) {
      return ww >= 0 ? Math.ceil(ww / 1024) : "n/a"
    }

    function Cd(ww, dw, xw) {
      null === dw ? (0, vw.h)("frame", ww) : ww.length + 2 + dw.length <= 360 ? (0, vw.h)("frame", `${ww}; ${dw}`) : ((0, vw.h)("frame", ww), (0, vw.h)("frame", `${xw}: ${dw}`))
    }

    function Hd(ww) {
      return `uploaded ${ww.opened.total} bytes, frame before ${dw=ww.before.total,dw>=0?dw:"n/a"}`;
      var dw
    }

    function bd(ww) {
      const {
        opened: dw,
        before: xw
      } = ww, sw = ww.join > 0 ? `${Math.round(ww.sinceJoinMs)} ms into join ${ww.join}` : "join n/a";
      return `KiB images ${Sd(dw.images)}+${Sd(xw.images)}, largest ${Sd(Math.max(dw.largest,xw.largest))}, growth ${Sd(dw.growth)}+${Sd(xw.growth)}, after ${Sd(ww.after)}; ${sw}`
    }
    class md {
      constructor() {
        this.current = Wd({}), this.before = Wd({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        return this.endJoin(ww), this.join++, this.joinedMs = dw, this.missedMs = ww - dw, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(ww) {
        return this.join > 0 && ww - this.joinedMs < Od
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = ww - this.joinedMs;
        if (this.joinOpen && !(dw && xw < Od) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const ww = this.missedMs > 0 ? `, its first ${(0,ow.c)(this.missedMs/1e3)} s not counted` : "";
          (0, vw.h)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,ow.c)(Math.min(xw,Od)/1e3)} s${ww}`)
        }
      }
      drawn(ww) {
        const dw = this.current;
        this.current = Wd(this.before), this.before = ww ? dw : Wd(dw), ww || (this.pause = null)
      }
      frame(ww, dw, xw, Kw) {
        const ow = null === ww ? vd : ww.headerWord(sw.jb.UploadBytes);
        if (null === ww || ow === vd) return;
        if (this.joinOpen && this.inJoinWindow(dw) && (this.joinBytes = Math.max(this.joinBytes, 0) + ow, xw && this.joinFrames++), !Kw) return;
        const vw = this.current;
        vw.total = Math.max(vw.total, 0) + ow, vw.images = Math.max(vw.images, 0) + ww.headerWord(sw.jb.UploadImageBytes), vw.largest = Math.max(vw.largest, ww.headerWord(sw.jb.UploadLargestImage)), vw.growth = Math.max(vw.growth, 0) + ww.headerWord(sw.jb.GrowthCopyBytes), null !== this.pause && (this.pause.after = vw.total)
      }
      closed(ww, dw) {
        this.pause = null;
        const {
          current: xw,
          before: sw
        } = this;
        if (ww >= 2e3 || xw.total < 0 || sw.total < 0 || !this.inJoinWindow(dw)) return;
        const Kw = (xw.total + sw.total) / 1048576;
        this.sizes[Kw < .5 ? 0 : Kw <= 2 ? 1 : Kw <= 4 ? 2 : Kw <= 8 ? 3 : 4]++
      }
      longFrame(ww, dw) {
        if (!this.counted()) return null;
        const xw = Math.max(0, dw - ww - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: xw
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: ww
        } = this, dw = ww.some((ww => ww > 0)) ? `upload MiB .5/2/4/8: ${ww.join("/")}` : null;
        return ww.fill(0), dw
      }
    }
    const Dd = 2e4,
      Yd = 5e3,
      td = 6e4,
      cd = 250,
      Md = 10,
      nd = 6e4,
      Vd = 40,
      Id = 2,
      Nd = 8192;

    function Pd(ww) {
      return ww.mainMs = 0, ww.renderMs = 0, ww.ticks = 0, ww.tickMs = 0, ww.rafs = 0, ww.pendingBefore = -1, ww.pendingMax = -1, ww.pendingAfter = -1, ww
    }

    function yd() {
      return Pd({})
    }
    class Ed {
      constructor() {
        this.intervals = new Float64Array(Nd), this.totals = yd(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new od, this.shown = 0, this.dropped = 0
      }
      reset() {
        Pd(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function fd() {
      var ww, dw;
      const xw = Sw.f.stack();
      return [null !== (ww = null === (dw = (0, Ow.h)(xw)) || void 0 === dw ? void 0 : dw.toLowerCase()) && void 0 !== ww ? ww : null, (0, Ww.C)(xw)].filter((ww => null !== ww)).join("+") || "none"
    }
    class Jd {
      constructor() {
        this.longTasks = new fw, this.loafScripts = function(ww, dw) {
          const xw = new yw({
            openMenus: dw,
            log: ww => {
              (0, vw.h)("frame", ww)
            },
            drain: () => {
              ww.drain()
            }
          });
          return "loaf" !== ww.kind || (ww.listen((ww => {
            xw.onEntry(ww)
          })), bw.m.subscribe("gameJoined", (() => {
            xw.joined(performance.now())
          })), bw.m.subscribe("gamePlayable", (() => {
            xw.playable(performance.now())
          })), (0, vw.z)((() => {
            xw.hide()
          })), xw.lateStart(performance.now())), xw
        }(this.longTasks, fd), this.summary = new Ed, this.current = yd(), this.uploads = new md, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Md, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Kd, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ww, dw, xw, Kw, ow, vw) => {
          this.ahead = ww.headerWord(sw.jb.Pacing) & sw.Fb.AheadMask, this.frame(dw, xw, Kw, ow, ww.headerWord(sw.jb.RenderUs) / 1e3, ww.headerWord(sw.jb.TicksRun), vw, ww.headerWord(sw.jb.RenderPending), ww)
        }, this.wasmPeekPaced = ww => {
          const dw = performance.now();
          this.frame(dw, dw, "paced", ww, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ww, dw, xw) => {
          this.frame(ww, dw, "drawn", xw, dw - ww, 0, 0, -1)
        }, this.jsTick = ww => {
          this.current.mainMs += ww, this.current.ticks++, this.current.tickMs += ww
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ww = performance.now();
          let dw = 0;
          for (const xw of this.waiting) {
            if (xw.dueMs > ww) {
              this.waiting[dw++] = xw;
              continue
            }
            const sw = [`long frame ${(0,ow.c)(xw.intervalMs)} ms ending at ${(0,ow.c)(xw.endMs)} ms: main ${(0,ow.c)(xw.mainMs)} (render ${(0,ow.c)(xw.renderMs)}, ${xw.ticks} ticks ${(0,ow.c)(xw.tickMs)}), outside ${(0,ow.c)(xw.intervalMs-xw.mainMs)}`, `${xw.rafs} rafs`];
            xw.pendingBefore >= 0 && sw.push(`pending ${xw.pendingBefore} -> ${xw.pendingAfter} (max ${xw.pendingMax})`), sw.push(this.longTasks.describe(xw.endMs - xw.intervalMs, xw.endMs)), null !== xw.uploads && sw.push(Hd(xw.uploads)), Cd(sw.join("; "), xw.uploads && bd(xw.uploads), `long frame ending at ${(0,ow.c)(xw.endMs)} ms`)
          }
          this.waiting.length = dw, dw > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ww))
        }, this.flush = () => {
          this.flushTimer = null;
          const ww = performance.now(),
            dw = Math.round((ww - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ww, this.scheduleFlush();
          if (this.logSummary(dw) || this.inGameSinceFlush) {
            const dw = this.loadLine.take(ww);
            null !== dw && (0, vw.h)("frame", dw)
          }
          this.uploads.endJoin(ww, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ww, dw) {
        var xw;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, vw.h)("frame", `start: ${ww} client, ${dw}, dpr ${window.devicePixelRatio}, long tasks ${null!==(xw=this.longTasks.kind)&&void 0!==xw?xw:"n/a"}; a summary each ${Dd/1e3} s in game (${Yd/1e3} s for the first ${td/1e3} s), outliers over ${cd} ms`)
      }
      setLoadCounts(ww) {
        this.loadLine.setSource(ww)
      }
      joined() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), ww && (this.joinLines = this.uploads.joined(this.startedMs, dw) <= Id ? Vd : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const ww = performance.now() - this.startedMs < td;
        this.flushTimer = setTimeout(this.flush, ww ? Yd : Dd)
      }
      frame(ww, dw, xw, sw, ow, vw, Ow, Ww) {
        let Sw = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const Cw = (0, Kw.e)(xw);
        if (!sw) return this.uploads.frame(Sw, ww, Cw, !1), this.restart(), void(this.lastPending = Ww);
        const Hw = this.current;
        if (Cw) {
          const dw = this.lastDrawnStartMs >= 0;
          dw && (Hw.pendingAfter = this.lastPending, this.closeInterval(ww - this.lastDrawnStartMs, ww)), this.lastDrawnStartMs = ww, Pd(Hw).pendingBefore = this.lastPending, this.uploads.drawn(dw), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(xw, dw - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(Sw, ww, Cw, !0), Hw.mainMs += dw - ww, Hw.renderMs += ow, Hw.ticks += vw, Hw.tickMs += Ow, Hw.pendingMax = Math.max(Hw.pendingMax, Ww), this.lastPending = Ww, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Ww)
      }
      closeInterval(ww, dw) {
        const xw = this.summary,
          sw = this.current;
        xw.frames < Nd && (xw.intervals[xw.frames] = ww), xw.frames++, xw.maxMs = Math.max(xw.maxMs, ww), (0, Gw.t)(ww), this.uploads.closed(ww, dw);
        const Kw = xw.totals;
        Kw.mainMs += sw.mainMs, Kw.renderMs += sw.renderMs, Kw.ticks += sw.ticks, Kw.tickMs += sw.tickMs, Kw.rafs += sw.rafs, ww > 50 && xw.slow++, ww > cd && this.outlier(ww, dw)
      }
      outlier(ww, dw) {
        const xw = Math.floor((dw - this.lastRefillMs) / nd);
        if (xw > 0 && (this.tokens = Math.min(Md, this.tokens + xw), this.lastRefillMs += xw * nd), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(dw))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: dw,
          intervalMs: ww,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(ww, dw)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(ww) {
        const dw = this.summary,
          xw = dw.totals;
        if (0 === dw.frames) return dw.undrawn.count > 0 && (0, vw.h)("frame", `${ww}s: no frames drawn, ${dw.undrawn.describe()}; pending max ${xw.pendingMax}`), dw.undrawn.count > 0;
        const sw = dw.intervals.subarray(0, Math.min(dw.frames, Nd)).sort(),
          Kw = [`${dw.frames} frames, median ${(0,ow.c)((0,ow.g)(sw,.5))} p95 ${(0,ow.c)((0,ow.g)(sw,.95))} max ${(0,ow.c)(dw.maxMs)} ms, ${dw.slow} over 50, ${dw.shown+dw.dropped} over ${cd}`, `${xw.rafs} rafs, ${dw.undrawn.describe()}`, `main ${(0,ow.c)(xw.mainMs)} ms (render ${(0,ow.c)(xw.renderMs)}, ${xw.ticks} ticks ${(0,ow.c)(xw.tickMs)})`];
        return xw.pendingMax >= 0 && Kw.push(`pending max ${xw.pendingMax}`), this.ahead >= 0 && Kw.push(`${this.ahead} frames ahead`), Kw.push(`outliers ${dw.shown} logged, ${dw.dropped} dropped`), this.loafScripts.dropped > 0 && Kw.push(`loaf lines dropped ${this.loafScripts.dropped}`), Cd(`${ww}s: ${Kw.join("; ")}`, this.uploads.takeSizes(), `${ww}s`), !0
      }
    }
    let pd = null;

    function Td(ww, dw) {
      return pd ??= new Jd, (0, Gw.H)(dw.split(",", 1)[0]), Rw || (Rw = !0, bw.m.subscribe("gameJoined", (() => {
          null !== zw && (clearTimeout(zw), zw = null)
        })), bw.m.subscribe("gamePlayable", (() => {
          const ww = (0, rw.g)();
          null !== ww ? (ew("at playable", ww.atJoin, ww.joinedMs), zw = setTimeout((() => {
            zw = null, ew(lw / 1e3 + " s after playable", ww.atJoin, ww.joinedMs)
          }), lw)) : (0, vw.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (uw) return;
          uw = !0;
          let ww = 0,
            dw = !1;
          bw.m.subscribe("appManagerUpdated|menuStack", (sw => {
            const Kw = "inventory" === (0, Ww.C)(sw);
            if (Kw && !dw) {
              const sw = ++ww,
                Kw = performance.now();
              Promise.resolve().then((() => xw(39904))).then((xw => {
                qw(xw, Kw, (() => dw && ww === sw))
              }))
            }
            dw = Kw
          }))
        }(), (0, Gw.I)(), dd(), pd.start(ww, dw), pd
    }
  },
  8292: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      h: () => Sw,
      l: () => mw
    });
    var sw = xw(7539),
      Kw = xw(1428);
    const ow = 300,
      vw = 2e3,
      Ow = 500,
      Ww = 40;

    function Sw(ww) {
      const dw = ww.findLast((ww => "dialog" !== ww.kind));
      return void 0 === dw ? null : (0, Kw.z)(dw)
    }

    function Cw(ww) {
      const dw = (null !== ww && void 0 !== ww ? ww : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Ww);
      return "" === dw ? "-" : dw
    }

    function Hw(ww) {
      return ww ? "1" : "0"
    }

    function bw(ww) {
      const dw = new Map;
      let xw = 0,
        sw = ww.everythingMenu(),
        Kw = ww.inGameMenu(),
        Ww = "inventory" === Kw && ww.chestOpen(),
        Sw = null,
        bw = !1;
      const mw = sw => {
        ww.defer((() => {
          (dw => {
            if (!bw) {
              if (xw === ow) return bw = !0, void ww.log(`menu line cap reached: ${ow} lines logged this page load`);
              xw++, ww.log(dw)
            }
          })(`${sw} ${function(ww,dw){const xw=[...ww].filter((ww=>{let[,xw]=ww;return dw-xw<=vw})).sort(((ww,dw)=>dw[1]-ww[1])).map((ww=>{let[xw,sw]=ww;return`
            $ {
              xw
            }: $ {
              Math.max(0, Math.round(dw - sw))
            }
            `}));return xw.length>0?`
            recent = $ {
              xw.join(",")
            }
            `:"via=programmatic"}(dw,ww.now())} ${(()=>{const dw=ww.page();return`locked=${Hw(dw.locked)} hidden=${Hw(dw.hidden)} focus=${Hw(dw.focused)}`})()}`)
        }))
      };
      return {
        signal: xw => {
          dw.set(xw, ww.now())
        },
        everythingMenuChanged: ww => {
          const dw = sw;
          sw = ww, null === dw && null !== ww ? mw(`menu open name=${Cw(ww)}`) : null !== dw && null === ww && mw(`menu close name=${Cw(dw)}`)
        },
        inGameMenuChanged: dw => {
          const xw = Kw;
          if (Kw = dw, "inventory" === dw) return void(Ww = ww.chestOpen() || null !== Sw && ww.now() - Sw <= Ow);
          const sw = "inventory" === xw && (Ww || ww.chestOpen());
          Ww = !1, sw && mw(`chest close to=${Cw(dw)} menu=${Cw(ww.everythingMenu())} alive=${Hw(ww.alive())}`)
        },
        chestToggled: xw => {
          if (!xw) return void dw.set("serverClose", ww.now());
          Sw = ww.now();
          mw(`chest open again=${Hw("inventory"===Kw)}`)
        }
      }
    }

    function mw(ww) {
      return "Escape" === ww.key ? "escape" : (0, sw.d)(ww.target) ? null : "Tab" === ww.key ? "tab" : "key"
    }
  },
  44824: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      f: () => sw
    });
    const sw = "bloxd-wasm-joined",
      Kw = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);