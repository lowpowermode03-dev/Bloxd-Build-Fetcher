export const id = 44;
export const ids = [44];
export const modules = {
  65813: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      EXTRA_LINES_JOINS: () => Jx,
      FIRST_SUMMARIES_FOR_MS: () => Vx,
      FIRST_SUMMARY_MS: () => bx,
      FrameDebugLog: () => Tx,
      JOIN_EXTRA_LINES: () => tx,
      OUTLIER_BURST: () => ux,
      OUTLIER_MS: () => Dx,
      OUTLIER_REFILL_MS: () => Px,
      SUMMARY_MS: () => Fx,
      startFrameDebug: () => dx
    });
    var am = Qm(8532),
      Xm = Qm(8522),
      Om = Qm(13624),
      nm = Qm(2338),
      gm = Qm(8325),
      Ym = Qm(1361),
      cm = Qm(1351),
      Km = Qm(1672),
      ym = Qm(1670),
      em = Qm(23),
      Fm = Qm(44729);
    class bm {
      constructor(mm) {
        this.log = mm, this.unread = new Set
      }
      freeze(mm, xm) {
        for (const Xm of function(mm, xm) {
            const Qm = (0, Km.g)(mm),
              am = [`loaf split: render start ${mm.renderStart>0?`${Math.round(mm.renderStart-mm.startTime)} ms`:"none"}, first UI event ${null===Qm?"none":`${Qm} ms`}, scripts (start ms type)`];
            for (const Xm of (0, Km.s)(mm, xm, 40)) {
              const mm = `${am[am.length-1]}, ${Xm}`;
              mm.length <= 340 ? am[am.length - 1] = mm : am.push(`loaf split: ${Xm}`)
            }
            return am
          }(mm, xm)) this.log(Xm);
        const Qm = `loaf press (frame at ${Math.round(mm.startTime)} ms)`,
          am = new Km.e(mm, (mm => {
            this.unread.delete(am), mm.slice(0, 6).forEach((mm => {
              this.log(`${Qm}: ${mm}`)
            })), 0 === mm.length ? this.log(`${Qm}: none reported yet`) : mm.length > 6 && this.log(`${Qm}: ${mm.length-6} more`)
          }));
        this.unread.add(am)
      }
      hide() {
        for (const mm of this.unread) mm.read()
      }
    }
    const Vm = 9e4;

    function Dm(mm) {
      requestAnimationFrame((() => {
        setTimeout(mm, 0)
      }))
    }

    function um(mm) {
      return performance.getEntriesByName(mm, "mark").map((mm => mm.startTime))
    }

    function Pm(mm) {
      return function(mm) {
        if (mm.length <= 70) return mm;
        const xm = Math.floor(33.5);
        return `${mm.slice(0,xm)}...${mm.slice(mm.length-(67-xm))}`
      }(mm.replace(/^https?:\/\//, ""))
    }

    function tm(mm) {
      return {
        source: (0, ym.r)(mm.sourceURL, 1 / 0),
        invoker: (0, ym.h)(mm.invoker, mm.invokerType, 1 / 0)
      }
    }

    function Jm(mm) {
      const {
        source: xm,
        invoker: Qm
      } = tm(mm), am = [mm.invokerType || "-"];
      Qm !== xm && am.push(Pm(Qm)), am.push(`src ${""===xm?"-":Pm(xm)}`), mm.sourceCharPosition >= 0 && am.push(`@${mm.sourceCharPosition}`);
      const Xm = (0, ym.g)(mm.sourceFunctionName).slice(0, 70);
      return "" !== Xm && am.push(`fn ${Xm}`), am.join(" ")
    }

    function Am(mm) {
      const {
        source: xm,
        invoker: Qm
      } = tm(mm);
      return [mm.invokerType, Qm, xm, mm.sourceFunctionName, mm.sourceCharPosition].join("\n")
    }

    function Zm(mm, xm) {
      const Qm = xm.startTime + xm.duration;
      return Qm > mm.joinMs && Qm <= mm.untilMs && (null === mm.endedAtMs || xm.startTime <= mm.endedAtMs)
    }
    class km {
      constructor(mm) {
        var xm, Qm;
        this.deps = mm, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const mm = this.window;
          if (null === mm) return;
          mm.endedAtMs = performance.now();
          const xm = () => {
            this.window === mm && this.close()
          };
          mm.timer = setTimeout(xm, 15e3), this.afterNextFrame(xm)
        }, this.marks = null !== (xm = mm.marks) && void 0 !== xm ? xm : um, this.afterNextFrame = null !== (Qm = mm.afterNextFrame) && void 0 !== Qm ? Qm : Dm, this.freezes = new bm(mm.log)
      }
      onEntry(mm) {
        const xm = mm.startTime + mm.duration,
          Qm = this.window,
          am = this.cutWindow,
          Xm = this.loggedWindow;
        if (null !== am && Zm(am, mm) ? this.addToWindow(am, mm) : null !== Qm && Zm(Qm, mm) ? this.addToWindow(Qm, mm) : null !== Xm && Zm(Xm, mm) && Xm.lateFrames < 3 && (Xm.lateFrames++, this.logLateFrame(Xm, mm)), Math.max(mm.blockingDuration, (0, ym.p)(mm)) < 1e3) return;
        const Om = this.marks(Fm.i)[0];
        void 0 === Om || xm <= Om || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(mm)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(mm) {
        var xm;
        const Qm = null !== (xm = this.marks(Fm.i).at(-1)) && void 0 !== xm ? xm : mm;
        if (Qm === this.lastOpenedJoinMs) return;
        const am = this.window;
        this.open(Qm, mm, !1), null !== am && (clearTimeout(am.timer), am.untilMs = Qm, this.cutWindow = am, this.deps.drain(), this.cutWindow = null, this.logWindow(am, "cut by join"))
      }
      playable(mm) {
        const xm = this.window;
        if (null === xm || null !== xm.firstView || null !== xm.endedAtMs) return;
        const Qm = this.marks(Fm.e).at(-1);
        this.setFirstView(xm, void 0 !== Qm && Qm > xm.joinMs ? {
          atMs: Qm,
          anchor: "mark"
        } : {
          atMs: mm,
          anchor: "playable event"
        }, mm)
      }
      lateStart(mm) {
        const xm = this.marks(Fm.i).at(-1);
        if (void 0 === xm || xm === this.lastOpenedJoinMs || mm - xm >= Vm) return;
        const Qm = this.open(xm, mm, !0),
          am = this.marks(Fm.e).at(-1);
        void 0 !== am && am > xm && this.setFirstView(Qm, {
          atMs: am,
          anchor: "mark"
        }, mm)
      }
      hide() {
        const mm = this.window;
        null === mm || mm.hiddenLogged || (mm.hiddenLogged = !0, this.deps.drain(), this.logWindow(mm, "so far, tab hidden")), this.freezes.hide()
      }
      open(mm, xm, Qm) {
        this.lastOpenedJoinMs = mm;
        const am = {
          joinMs: mm,
          lateStart: Qm,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, mm + Vm - xm)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = am, am
      }
      setFirstView(mm, xm, Qm) {
        mm.firstView = xm, clearTimeout(mm.timer);
        const am = Math.min(xm.atMs + 2e4, mm.joinMs + Vm);
        mm.timer = setTimeout(this.timedOut, Math.max(0, am - Qm))
      }
      addToWindow(mm, xm) {
        mm.frames++, mm.durationMs += xm.duration, mm.blockingMs += xm.blockingDuration, mm.scriptMs += (0, ym.p)(xm);
        for (const Qm of xm.scripts) {
          const xm = Am(Qm),
            am = mm.keys.get(xm);
          void 0 !== am ? (am.ms += Qm.duration, am.count++) : mm.keys.size < 64 ? mm.keys.set(xm, {
            ms: Qm.duration,
            count: 1,
            names: Jm(Qm)
          }) : mm.otherMs += Qm.duration
        }
      }
      close() {
        this.deps.drain();
        const mm = this.window;
        null !== mm && (this.window = null, clearTimeout(mm.timer), this.logWindow(mm, null), this.loggedWindow = mm)
      }
      logLateFrame(mm, xm) {
        this.deps.log(`join late frame (window from ${Math.round(mm.joinMs)} ms): ${Math.round(xm.duration)} ms at ${Math.round(xm.startTime)} ms, blocking ${Math.round(xm.blockingDuration)}, script ${Math.round((0,ym.p)(xm))}`);
        const Qm = (0, Km.o)(xm.scripts)[0];
        void 0 !== Qm && this.deps.log(`join late s1 ${Math.round(Qm.duration)} ms ${Jm(Qm)}`)
      }
      logWindow(mm, xm) {
        var Qm;
        const am = null !== (Qm = mm.endedAtMs) && void 0 !== Qm ? Qm : performance.now(),
          Xm = [null === mm.firstView ? "no first view yet" : `first view +${((mm.firstView.atMs-mm.joinMs)/1e3).toFixed(1)} s (${mm.firstView.anchor})`, `window ${((am-mm.joinMs)/1e3).toFixed(1)} s`, `${mm.frames} frames ${Math.round(mm.durationMs)} ms, blocking ${Math.round(mm.blockingMs)}, script ${Math.round(mm.scriptMs)}`, `keys ${mm.keys.size} (other ${Math.round(mm.otherMs)} ms)`];
        null !== xm && Xm.push(xm), this.deps.log(`join loafs${mm.lateStart?" (late start)":""}: ${Xm.join(", ")}`);
        [...mm.keys.values()].sort(((mm, xm) => xm.ms - mm.ms)).slice(0, 5).forEach(((mm, xm) => {
          this.deps.log(`join s${xm+1} ${Math.round(mm.ms)} ms x${mm.count} ${mm.names}`)
        }))
      }
      logLongFrame(mm) {
        const xm = mm.startTime + mm.duration,
          Qm = mm.renderStart > 0 ? xm - mm.renderStart : 0,
          am = mm.styleAndLayoutStart > 0 ? xm - mm.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(mm.duration)} ms at ${Math.round(mm.startTime)} ms: blocking ${Math.round(mm.blockingDuration)}, script ${Math.round((0,ym.p)(mm))}, render ${Math.round(Qm)}, style/layout ${Math.round(am)}, ${mm.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, Km.o)(mm.scripts).slice(0, 3).forEach(((mm, xm) => {
          this.deps.log(`loaf s${xm+1} ${Math.round(mm.duration)} ms forced ${Math.round(mm.forcedStyleAndLayoutDuration)} ${Jm(mm)}`)
        })), (0, Km.j)(mm) && this.freezes.freeze(mm, 3)
      }
    }
    var om = Qm(1680);
    class Sm {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.scripts = [], this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = mm => {
          var xm;
          const Qm = mm;
          this.add(Qm.startTime, Qm.duration, Qm.blockingDuration, (0, ym.p)(Qm), Qm.scripts), null === (xm = this.listener) || void 0 === xm || xm.call(this, Qm)
        }, this.onLongTask = mm => {
          this.add(mm.startTime, mm.duration, 0, 0)
        }, this.loafObserver = (0, om.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, om.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(mm) {
        this.listener = mm
      }
      drain() {
        var mm;
        null === (mm = this.loafObserver) || void 0 === mm || mm.takeRecords().forEach(this.onLongFrame)
      }
      add(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
        this.scripts[this.next] = Xm, this.entries.set([mm, xm, Qm, am], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(mm, xm) {
        if (null === this.kind) return "long tasks n/a";
        let Qm = 0,
          am = 0,
          Xm = 0,
          Om = 0;
        for (let gm = 0; gm < this.size; gm++) {
          const nm = 4 * gm,
            Ym = this.entries[nm] + this.entries[nm + 1];
          Ym > mm && Ym <= xm + 2 && (Qm++, am += this.entries[nm + 1], Xm += this.entries[nm + 2], Om += this.entries[nm + 3])
        }
        const nm = "loaf" === this.kind && Qm > 0 ? ` (blocking ${Xm.toFixed(0)}, script ${Om.toFixed(0)})` : "";
        return `${Qm} ${this.kind} ${am.toFixed(0)} ms${nm}`
      }
      describeStraddler(mm, xm) {
        for (let Qm = 0; Qm < this.size; Qm++) {
          const am = 4 * Qm,
            Xm = this.entries[am],
            Om = this.entries[am + 1];
          if (Xm < xm && Xm + Om > xm + 2) {
            const am = xm - Math.max(Xm, mm);
            let nm = 0;
            for (const Xm of this.scripts[Qm]) nm += Math.max(0, Math.min(Xm.startTime + Xm.duration, xm) - Math.max(Xm.startTime, mm));
            const gm = "loaf" === this.kind ? ` (script ${nm.toFixed(0)})` : "";
            return `${this.kind} past end ${Om.toFixed(0)} ms, ${am.toFixed(0)} in it${gm}`
          }
        }
        return null
      }
    }
    var Tm = Qm(2695),
      rm = Qm(6955),
      dm = Qm(2884);
    const sm = ["cube", "model", "sprite"],
      Gm = 5e3;

    function fm(mm) {
      return sm.map((xm => {
        const Qm = mm.filter((mm => mm.kind === xm)).length;
        return `${xm} ${Qm}`
      })).join(", ")
    }
    class hm {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(mm, xm) {
        if (null === mm || 0 === mm.length) return null;
        this.icons = mm;
        for (const am of sm) {
          const Qm = mm.filter((mm => mm.kind === am));
          Qm.every((mm => {
            let {
              drawn: xm
            } = mm;
            return xm
          })) ? Qm.length > 0 && !this.doneMs.has(am) && this.doneMs.set(am, xm) : this.doneMs.delete(am)
        }
        if (this.blank().length > 0) return null;
        const Qm = [...this.doneMs].map((mm => {
          let [xm, Qm] = mm;
          return `${xm} ${Math.round(Qm)} ms`
        }));
        return `creative list open to all ${mm.length} visible icons drawn: ${Math.round(xm)} ms (${fm(mm)}; last ${Qm.join(", ")})`
      }
      closed(mm) {
        const xm = this.blank();
        return 0 === xm.length ? null : `creative list closed after ${Math.round(mm)} ms, ${xm.length} of ${this.icons.length} visible icons not drawn (${fm(xm)})`
      }
      blank() {
        return this.icons.filter((mm => {
          let {
            drawn: xm
          } = mm;
          return !xm
        }))
      }
    }
    const Um = new Map;

    function Nm(mm) {
      if (void 0 === Um.get(mm)) {
        Um.set(mm, mm.startsWith("data:"));
        const xm = new Image,
          Qm = () => {
            Um.set(mm, !0)
          };
        xm.onload = Qm, xm.onerror = Qm, xm.src = mm
      }
      return !0 === Um.get(mm)
    }

    function wm(mm, xm, Qm) {
      const am = new hm;
      let Xm = !1;
      const Om = () => {
        const gm = performance.now() - xm;
        if (!Qm()) {
          const mm = am.closed(gm);
          return void(null !== mm && (0, nm.j)("frame", mm))
        }
        const Ym = function(mm) {
          const xm = document.querySelector(".CreativeItemSlots");
          if (null === xm || !(0, dm.d)(xm)) return null;
          const Qm = xm.getBoundingClientRect(),
            am = Tm.gameBridge.latest("inventory").player.length,
            Xm = [];
          for (const Ym of xm.querySelectorAll(".LazyLoadedItemWrapper")) {
            var Om, nm, gm;
            const {
              top: xm,
              bottom: cm,
              height: Km
            } = Ym.getBoundingClientRect();
            if (0 === Km || cm <= Qm.top || xm >= Qm.bottom) continue;
            const ym = Ym.querySelector("[data-inven-idx]");
            if (null === ym) return null;
            const em = Tm.gameBridge.lookup("itemIcon", null !== (Om = (0, rm.f)(mm[Number(ym.dataset.invenIdx) - am])) && void 0 !== Om ? Om : ""),
              Fm = null !== (nm = null === (gm = ym.querySelector(".DrawnBlockIcon")) || void 0 === gm ? void 0 : gm.style.backgroundImage) && void 0 !== nm ? nm : "";
            "drawnBlock" === em.kind ? Xm.push({
              kind: "cube",
              drawn: "" !== Fm
            }) : "model" === em.kind ? Xm.push({
              kind: "model",
              drawn: "" !== Fm && !Fm.includes(em.url)
            }) : Xm.push({
              kind: "sprite",
              drawn: Nm(em.url)
            })
          }
          return Xm
        }(mm.creativeItemIds());
        Xm ||= null !== Ym;
        const cm = am.see(Ym, gm);
        null !== cm ? (0, nm.j)("frame", cm) : (Xm || gm < Gm) && requestAnimationFrame(Om)
      };
      Om()
    }
    let Im = !1;
    var Em = Qm(44661);
    const Bm = 1e4;

    function pm(mm) {
      return Math.round(mm).toString()
    }

    function lm(mm, xm) {
      return mm < 0 ? "not yet" : mm < xm ? "before the join" : `+${((mm-xm)/1e3).toFixed(1)} s`
    }
    let Mm = !1,
      im = null;

    function Wm(mm, xm, Qm) {
      (0, nm.j)("frame", function(mm, xm, Qm, am, Xm) {
        const Om = Qm.textureMs - xm.textureMs,
          nm = Qm.rasterMs - xm.rasterMs,
          gm = Qm.encodeMs - xm.encodeMs,
          Ym = Qm.modelMs - xm.modelMs,
          cm = Qm.pageDraws - xm.pageDraws,
          Km = Qm.modelPageDraws - xm.modelPageDraws;
        return `icons ${mm} (${lm(Xm,am)}): page ${cm+Km} drawn (models ${Km}), ${pm(Om+nm+gm+Ym)} ms main thread (textures ${pm(Om)}, raster ${pm(nm)}, encode ${pm(gm)}, models ${pm(Ym)}), longest piece ${pm(Qm.maxMs)} ms; worker ${Qm.workerDraws-xm.workerDraws} drawn, asked ${lm(Qm.workerAskedMs,am)}, started ${lm(Qm.workerStartedMs,am)}`
      }(mm, xm, (0, Em.b)(), Qm, performance.now()))
    }
    var jm = Qm(13611),
      qm = Qm(42728);
    const zm = 250,
      Lm = 40,
      Cm = 240,
      Rm = "ChatInput";
    let Hm = !1;

    function mx(mm) {
      let xm = 0;
      return Qm => {
        xm >= mm || (xm++, (0, nm.j)("frame", `${Qm}${xm===mm?" (last of these lines)":""}`))
      }
    }

    function xx() {
      if (Hm) return;
      Hm = !0;
      const mm = mx(Lm),
        xm = mx(Lm),
        Qm = mx(Cm);
      let am = 0,
        Xm = !1,
        nm = 0,
        gm = 0,
        Ym = 0,
        cm = 0,
        Km = null;

      function ym() {
        null !== Km && (clearTimeout(Km), Km = null), 0 !== Ym && (Qm(`chat keys ${Ym} in ${(0,Om.e)(performance.now()-cm)} ms from ${(0,Om.e)(cm)} ms`), Ym = 0, gm++)
      }

      function em() {
        let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        am = performance.now(), Xm = !1, nm = 0, gm = 0, mm(`chat ${xm?"already open":"opened"} at ${(0,Om.e)(am)} ms`)
      }(0, qm.i)((() => {
        (0, qm.c)() ? em(): function() {
          ym();
          const mm = performance.now();
          xm(`chat closed (${Xm?"sent":"not sent"}) at ${(0,Om.e)(mm)} ms: open ${(0,Om.e)(mm-am)} ms, ${nm} keys in ${gm} batches`)
        }()
      })), (0, qm.m)((() => {
        (0, qm.c)() && (Xm = !0)
      })), document.addEventListener("input", (mm => {
        (0, qm.c)() && mm.target instanceof HTMLElement && mm.target.classList.contains(Rm) && (nm++, 0 === Ym && (cm = performance.now(), Km = setTimeout(ym, zm)), Ym++)
      }), {
        capture: !0,
        passive: !0
      }), (0, qm.c)() && em(!0)
    }
    var Qx = Qm(44652),
      ax = Qm(54658);
    class Xx {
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
        }, this.lastMs = 0, this.hidden = new Qx.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(mm) {
        this.source = mm
      }
      start(mm) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = mm
      }
      take(mm) {
        var xm;
        const Qm = [];
        if (!0 === (null === (xm = this.source) || void 0 === xm ? void 0 : xm.call(this, this.now)) && (am = this.now, Xm = this.before, am.chunksReceived !== Xm.chunksReceived || am.chunksCancelled !== Xm.chunksCancelled || am.chunksStored !== Xm.chunksStored || am.jobsSent !== Xm.jobsSent || am.jobsDone !== Xm.jobsDone || am.jobsInFlight !== Xm.jobsInFlight || am.workersLive !== Xm.workersLive || am.workersRetired !== Xm.workersRetired)) {
          Qm.push(function(mm, xm) {
            const Qm = [`chunks +${(0,ax.c)(mm.chunksReceived,xm.chunksReceived)} got`, `+${(0,ax.c)(mm.chunksCancelled,xm.chunksCancelled)} cancelled`];
            mm.chunksStored >= 0 && Qm.push(`${mm.chunksStored} stored`);
            const am = `jobs +${(0,ax.c)(mm.jobsSent,xm.jobsSent)} sent, +${(0,ax.c)(mm.jobsDone,xm.jobsDone)} done, ${mm.jobsInFlight} in flight`;
            return `${Qm.join(", ")}; ${am}; workers ${mm.workersLive} live, ${mm.workersRetired} retired`
          }(this.now, this.before));
          const mm = this.before;
          this.before = this.now, this.now = mm
        }
        var am, Xm;
        const Om = this.hidden.totals(mm),
          nm = Om.changes - this.hiddenBefore.changes,
          gm = Om.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((nm > 0 || gm > 0) && (Qm.push((0, Qx.g)({
            changes: nm,
            hiddenMs: gm
          })), this.hiddenBefore = Om), 0 === Qm.length) return null;
        const Ym = `load ${Math.round((mm-this.lastMs)/1e3)}s: ${Qm.join("; ")}`;
        return this.lastMs = mm, Ym
      }
    }
    class Ox {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(mm, xm, Qm) {
        this.count++, "paced" === mm ? this.paced++ : "skipped" === mm && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = xm, this.longestAhead = Qm)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const mm = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${mm} other, longest ${this.longest} in ${(0,Om.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const nx = 4294967295,
      gx = 6e4;

    function Yx(mm) {
      return mm.total = -1, mm.images = -1, mm.largest = -1, mm.growth = -1, mm
    }

    function vx(mm) {
      return mm >= 0 ? Math.ceil(mm / 1024) : "n/a"
    }

    function cx(mm, xm, Qm) {
      null === xm ? (0, nm.j)("frame", mm) : mm.length + 2 + xm.length <= 360 ? (0, nm.j)("frame", `${mm}; ${xm}`) : ((0, nm.j)("frame", mm), (0, nm.j)("frame", `${Qm}: ${xm}`))
    }

    function Kx(mm) {
      return `uploaded ${mm.opened.total} bytes, frame before ${xm=mm.before.total,xm>=0?xm:"n/a"}`;
      var xm
    }

    function yx(mm) {
      const {
        opened: xm,
        before: Qm
      } = mm, am = mm.join > 0 ? `${Math.round(mm.sinceJoinMs)} ms into join ${mm.join}` : "join n/a";
      return `KiB images ${vx(xm.images)}+${vx(Qm.images)}, largest ${vx(Math.max(xm.largest,Qm.largest))}, growth ${vx(xm.growth)}+${vx(Qm.growth)}, after ${vx(mm.after)}; ${am}`
    }
    class ex {
      constructor() {
        this.current = Yx({}), this.before = Yx({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        return this.endJoin(mm), this.join++, this.joinedMs = xm, this.missedMs = mm - xm, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(mm) {
        return this.join > 0 && mm - this.joinedMs < gx
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = mm - this.joinedMs;
        if (this.joinOpen && !(xm && Qm < gx) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const mm = this.missedMs > 0 ? `, its first ${(0,Om.e)(this.missedMs/1e3)} s not counted` : "";
          (0, nm.j)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,Om.e)(Math.min(Qm,gx)/1e3)} s${mm}`)
        }
      }
      drawn(mm) {
        const xm = this.current;
        this.current = Yx(this.before), this.before = mm ? xm : Yx(xm), mm || (this.pause = null)
      }
      frame(mm, xm, Qm, Xm) {
        const Om = null === mm ? nx : mm.headerWord(am.gb.UploadBytes);
        if (null === mm || Om === nx) return;
        if (this.joinOpen && this.inJoinWindow(xm) && (this.joinBytes = Math.max(this.joinBytes, 0) + Om, Qm && this.joinFrames++), !Xm) return;
        const nm = this.current;
        nm.total = Math.max(nm.total, 0) + Om, nm.images = Math.max(nm.images, 0) + mm.headerWord(am.gb.UploadImageBytes), nm.largest = Math.max(nm.largest, mm.headerWord(am.gb.UploadLargestImage)), nm.growth = Math.max(nm.growth, 0) + mm.headerWord(am.gb.GrowthCopyBytes), null !== this.pause && (this.pause.after = nm.total)
      }
      closed(mm, xm) {
        this.pause = null;
        const {
          current: Qm,
          before: am
        } = this;
        if (mm >= 2e3 || Qm.total < 0 || am.total < 0 || !this.inJoinWindow(xm)) return;
        const Xm = (Qm.total + am.total) / 1048576;
        this.sizes[Xm < .5 ? 0 : Xm <= 2 ? 1 : Xm <= 4 ? 2 : Xm <= 8 ? 3 : 4]++
      }
      longFrame(mm, xm) {
        if (!this.counted()) return null;
        const Qm = Math.max(0, xm - mm - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: Qm
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: mm
        } = this, xm = mm.some((mm => mm > 0)) ? `upload MiB .5/2/4/8: ${mm.join("/")}` : null;
        return mm.fill(0), xm
      }
    }
    const Fx = 2e4,
      bx = 5e3,
      Vx = 6e4,
      Dx = 250,
      ux = 10,
      Px = 6e4,
      tx = 40,
      Jx = 2,
      Ax = 8192;

    function Zx(mm) {
      return mm.mainMs = 0, mm.renderMs = 0, mm.ticks = 0, mm.tickMs = 0, mm.rafs = 0, mm.pendingBefore = -1, mm.pendingMax = -1, mm.pendingAfter = -1, mm
    }

    function kx() {
      return Zx({})
    }
    class ox {
      constructor() {
        this.intervals = new Float64Array(Ax), this.totals = kx(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Ox, this.shown = 0, this.dropped = 0
      }
      reset() {
        Zx(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Sx() {
      var mm, xm;
      const Qm = cm.d.stack();
      return [null !== (mm = null === (xm = (0, gm.g)(Qm)) || void 0 === xm ? void 0 : xm.toLowerCase()) && void 0 !== mm ? mm : null, (0, Ym.B)(Qm)].filter((mm => null !== mm)).join("+") || "none"
    }
    class Tx {
      constructor() {
        this.longTasks = new Sm, this.loafScripts = function(mm, xm) {
          const Qm = new km({
            openMenus: xm,
            log: mm => {
              (0, nm.j)("frame", mm)
            },
            drain: () => {
              mm.drain()
            }
          });
          return "loaf" !== mm.kind || (mm.listen((mm => {
            Qm.onEntry(mm)
          })), em.k.subscribe("gameJoined", (() => {
            Qm.joined(performance.now())
          })), em.k.subscribe("gamePlayable", (() => {
            Qm.playable(performance.now())
          })), (0, nm.x)((() => {
            Qm.hide()
          })), Qm.lateStart(performance.now())), Qm
        }(this.longTasks, Sx), this.summary = new ox, this.current = kx(), this.uploads = new ex, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = ux, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Xx, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (mm, xm, Qm, Xm, Om, nm) => {
          this.ahead = mm.headerWord(am.gb.Pacing) & am.Db.AheadMask, this.frame(xm, Qm, Xm, Om, mm.headerWord(am.gb.RenderUs) / 1e3, mm.headerWord(am.gb.TicksRun), nm, mm.headerWord(am.gb.RenderPending), mm)
        }, this.wasmPeekPaced = mm => {
          const xm = performance.now();
          this.frame(xm, xm, "paced", mm, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (mm, xm, Qm) => {
          this.frame(mm, xm, "drawn", Qm, xm - mm, 0, 0, -1)
        }, this.jsTick = mm => {
          this.current.mainMs += mm, this.current.ticks++, this.current.tickMs += mm
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const mm = performance.now();
          let xm = 0;
          this.longTasks.drain();
          for (const Qm of this.waiting) {
            if (Qm.dueMs > mm) {
              this.waiting[xm++] = Qm;
              continue
            }
            const am = [`long frame ${(0,Om.e)(Qm.intervalMs)} ms ending at ${(0,Om.e)(Qm.endMs)} ms: main ${(0,Om.e)(Qm.mainMs)} (render ${(0,Om.e)(Qm.renderMs)}, ${Qm.ticks} ticks ${(0,Om.e)(Qm.tickMs)}), outside ${(0,Om.e)(Qm.intervalMs-Qm.mainMs)}`, `${Qm.rafs} rafs`];
            Qm.pendingBefore >= 0 && am.push(`pending ${Qm.pendingBefore} -> ${Qm.pendingAfter} (max ${Qm.pendingMax})`), am.push(this.longTasks.describe(Qm.endMs - Qm.intervalMs, Qm.endMs));
            const Xm = this.longTasks.describeStraddler(Qm.endMs - Qm.intervalMs, Qm.endMs);
            null !== Xm && am.push(Xm), null !== Qm.uploads && am.push(Kx(Qm.uploads)), cx(am.join("; "), Qm.uploads && yx(Qm.uploads), `long frame ending at ${(0,Om.e)(Qm.endMs)} ms`)
          }
          this.waiting.length = xm, xm > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - mm))
        }, this.flush = () => {
          this.flushTimer = null;
          const mm = performance.now(),
            xm = Math.round((mm - this.lastFlushMs) / 1e3);
          this.lastFlushMs = mm, this.scheduleFlush();
          if (this.logSummary(xm) || this.inGameSinceFlush) {
            const xm = this.loadLine.take(mm);
            null !== xm && (0, nm.j)("frame", xm)
          }
          this.uploads.endJoin(mm, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(mm, xm) {
        var Qm;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, nm.j)("frame", `start: ${mm} client, ${xm}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Qm=this.longTasks.kind)&&void 0!==Qm?Qm:"n/a"}; a summary each ${Fx/1e3} s in game (${bx/1e3} s for the first ${Vx/1e3} s), outliers over ${Dx} ms`)
      }
      setLoadCounts(mm) {
        this.loadLine.setSource(mm)
      }
      joined() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), mm && (this.joinLines = this.uploads.joined(this.startedMs, xm) <= Jx ? tx : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const mm = performance.now() - this.startedMs < Vx;
        this.flushTimer = setTimeout(this.flush, mm ? bx : Fx)
      }
      frame(mm, xm, Qm, am, Om, nm, gm, Ym) {
        let cm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const Km = (0, Xm.e)(Qm);
        if (!am) return this.uploads.frame(cm, mm, Km, !1), this.restart(), void(this.lastPending = Ym);
        const ym = this.current;
        if (Km) {
          const xm = this.lastDrawnStartMs >= 0;
          xm && (ym.pendingAfter = this.lastPending, this.closeInterval(mm - this.lastDrawnStartMs, mm)), this.lastDrawnStartMs = mm, Zx(ym).pendingBefore = this.lastPending, this.uploads.drawn(xm), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Qm, xm - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(cm, mm, Km, !0), ym.mainMs += xm - mm, ym.renderMs += Om, ym.ticks += nm, ym.tickMs += gm, ym.pendingMax = Math.max(ym.pendingMax, Ym), this.lastPending = Ym, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Ym)
      }
      closeInterval(mm, xm) {
        const Qm = this.summary,
          am = this.current;
        Qm.frames < Ax && (Qm.intervals[Qm.frames] = mm), Qm.frames++, Qm.maxMs = Math.max(Qm.maxMs, mm), (0, jm.A)(mm), this.uploads.closed(mm, xm);
        const Xm = Qm.totals;
        Xm.mainMs += am.mainMs, Xm.renderMs += am.renderMs, Xm.ticks += am.ticks, Xm.tickMs += am.tickMs, Xm.rafs += am.rafs, mm > 50 && Qm.slow++, mm > Dx && this.outlier(mm, xm)
      }
      outlier(mm, xm) {
        const Qm = Math.floor((xm - this.lastRefillMs) / Px);
        if (Qm > 0 && (this.tokens = Math.min(ux, this.tokens + Qm), this.lastRefillMs += Qm * Px), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(xm))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: xm,
          intervalMs: mm,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(mm, xm)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(mm) {
        const xm = this.summary,
          Qm = xm.totals;
        if (0 === xm.frames) return xm.undrawn.count > 0 && (0, nm.j)("frame", `${mm}s: no frames drawn, ${xm.undrawn.describe()}; pending max ${Qm.pendingMax}`), xm.undrawn.count > 0;
        const am = xm.intervals.subarray(0, Math.min(xm.frames, Ax)).sort(),
          Xm = [`${xm.frames} frames, median ${(0,Om.e)((0,Om.g)(am,.5))} p95 ${(0,Om.e)((0,Om.g)(am,.95))} max ${(0,Om.e)(xm.maxMs)} ms, ${xm.slow} over 50, ${xm.shown+xm.dropped} over ${Dx}`, `${Qm.rafs} rafs, ${xm.undrawn.describe()}`, `main ${(0,Om.e)(Qm.mainMs)} ms (render ${(0,Om.e)(Qm.renderMs)}, ${Qm.ticks} ticks ${(0,Om.e)(Qm.tickMs)})`];
        return Qm.pendingMax >= 0 && Xm.push(`pending max ${Qm.pendingMax}`), this.ahead >= 0 && Xm.push(`${this.ahead} frames ahead`), Xm.push(`outliers ${xm.shown} logged, ${xm.dropped} dropped`), this.loafScripts.dropped > 0 && Xm.push(`loaf lines dropped ${this.loafScripts.dropped}`), cx(`${mm}s: ${Xm.join("; ")}`, this.uploads.takeSizes(), `${mm}s`), !0
      }
    }
    let rx = null;

    function dx(mm, xm) {
      return rx ??= new Tx, (0, jm.J)(xm.split(",", 1)[0]), Mm || (Mm = !0, em.k.subscribe("gameJoined", (() => {
          null !== im && (clearTimeout(im), im = null)
        })), em.k.subscribe("gamePlayable", (() => {
          const mm = (0, Em.e)();
          null !== mm ? (Wm("at playable", mm.atJoin, mm.joinedMs), im = setTimeout((() => {
            im = null, Wm(Bm / 1e3 + " s after playable", mm.atJoin, mm.joinedMs)
          }), Bm)) : (0, nm.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (Im) return;
          Im = !0;
          let mm = 0,
            xm = !1;
          em.k.subscribe("appManagerUpdated|menuStack", (am => {
            const Xm = "inventory" === (0, Ym.B)(am);
            if (Xm && !xm) {
              const am = ++mm,
                Xm = performance.now();
              Promise.resolve().then((() => Qm(39771))).then((Qm => {
                wm(Qm, Xm, (() => xm && mm === am))
              }))
            }
            xm = Xm
          }))
        }(), (0, jm.K)(), xx(), rx.start(mm, xm), rx
    }
  },
  8325: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      g: () => cm,
      j: () => Fm
    });
    var am = Qm(1557),
      Xm = Qm(1361);
    const Om = 300,
      nm = 2e3,
      gm = 500,
      Ym = 40;

    function cm(mm) {
      const xm = mm.findLast((mm => "dialog" !== mm.kind));
      return void 0 === xm ? null : (0, Xm.z)(xm)
    }

    function Km(mm) {
      const xm = (null !== mm && void 0 !== mm ? mm : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Ym);
      return "" === xm ? "-" : xm
    }

    function ym(mm) {
      return mm ? "1" : "0"
    }

    function em(mm) {
      const xm = new Map;
      let Qm = 0,
        am = mm.everythingMenu(),
        Xm = mm.inGameMenu(),
        Ym = "inventory" === Xm && mm.chestOpen(),
        cm = null,
        em = !1;
      const Fm = am => {
        mm.defer((() => {
          (xm => {
            if (!em) {
              if (Qm === Om) return em = !0, void mm.log(`menu line cap reached: ${Om} lines logged this page load`);
              Qm++, mm.log(xm)
            }
          })(`${am} ${function(mm,xm){const Qm=[...mm].filter((mm=>{let[,Qm]=mm;return xm-Qm<=nm})).sort(((mm,xm)=>xm[1]-mm[1])).map((mm=>{let[Qm,am]=mm;return`
            $ {
              Qm
            }: $ {
              Math.max(0, Math.round(xm - am))
            }
            `}));return Qm.length>0?`
            recent = $ {
              Qm.join(",")
            }
            `:"via=programmatic"}(xm,mm.now())} ${(()=>{const xm=mm.page();return`locked=${ym(xm.locked)} hidden=${ym(xm.hidden)} focus=${ym(xm.focused)}`})()}`)
        }))
      };
      return {
        signal: Qm => {
          xm.set(Qm, mm.now())
        },
        everythingMenuChanged: mm => {
          const xm = am;
          am = mm, null === xm && null !== mm ? Fm(`menu open name=${Km(mm)}`) : null !== xm && null === mm && Fm(`menu close name=${Km(xm)}`)
        },
        inGameMenuChanged: xm => {
          const Qm = Xm;
          if (Xm = xm, "inventory" === xm) return void(Ym = mm.chestOpen() || null !== cm && mm.now() - cm <= gm);
          const am = "inventory" === Qm && (Ym || mm.chestOpen());
          Ym = !1, am && Fm(`chest close to=${Km(xm)} menu=${Km(mm.everythingMenu())} alive=${ym(mm.alive())}`)
        },
        chestToggled: Qm => {
          if (!Qm) return void xm.set("serverClose", mm.now());
          cm = mm.now();
          Fm(`chest open again=${ym("inventory"===Xm)}`)
        }
      }
    }

    function Fm(mm) {
      return "Escape" === mm.key ? "escape" : (0, am.f)(mm.target) ? null : "Tab" === mm.key ? "tab" : "key"
    }
  },
  44729: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => am
    });
    const am = "bloxd-wasm-joined",
      Xm = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);