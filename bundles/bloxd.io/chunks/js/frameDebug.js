export const id = 44;
export const ids = [44];
export const modules = {
  66097: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      EXTRA_LINES_JOINS: () => MH,
      FIRST_SUMMARIES_FOR_MS: () => lH,
      FIRST_SUMMARY_MS: () => RH,
      FrameDebugLog: () => XH,
      JOIN_EXTRA_LINES: () => pH,
      OUTLIER_BURST: () => NH,
      OUTLIER_MS: () => IH,
      OUTLIER_REFILL_MS: () => sH,
      SUMMARY_MS: () => kH,
      startFrameDebug: () => jH
    });
    var dm = Um(8576),
      xm = Um(8564),
      Am = Um(13726),
      Dm = Um(2342),
      Bm = Um(8334),
      Pm = Um(1336),
      Lm = Um(1321),
      Fm = Um(1671),
      hm = Um(1669),
      bm = Um(17),
      am = Um(45107);
    class km {
      constructor(mm) {
        this.log = mm, this.unread = new Set
      }
      freeze(mm, Hm) {
        for (const xm of function(mm, Hm) {
            const Um = (0, Fm.f)(mm),
              dm = [`loaf split: render start ${mm.renderStart>0?`${Math.round(mm.renderStart-mm.startTime)} ms`:"none"}, first UI event ${null===Um?"none":`${Um} ms`}, scripts (start ms type)`];
            for (const xm of (0, Fm.k)(mm, Hm, 40)) {
              const mm = `${dm[dm.length-1]}, ${xm}`;
              mm.length <= 340 ? dm[dm.length - 1] = mm : dm.push(`loaf split: ${xm}`)
            }
            return dm
          }(mm, Hm)) this.log(xm);
        const Um = `loaf press (frame at ${Math.round(mm.startTime)} ms)`,
          dm = new Fm.b(mm, (mm => {
            this.unread.delete(dm), mm.slice(0, 6).forEach((mm => {
              this.log(`${Um}: ${mm}`)
            })), 0 === mm.length ? this.log(`${Um}: none reported yet`) : mm.length > 6 && this.log(`${Um}: ${mm.length-6} more`)
          }));
        this.unread.add(dm)
      }
      hide() {
        for (const mm of this.unread) mm.read()
      }
    }
    const Rm = 9e4;

    function lm(mm) {
      requestAnimationFrame((() => {
        setTimeout(mm, 0)
      }))
    }

    function Im(mm) {
      return performance.getEntriesByName(mm, "mark").map((mm => mm.startTime))
    }

    function Nm(mm) {
      return function(mm) {
        if (mm.length <= 70) return mm;
        const Hm = Math.floor(33.5);
        return `${mm.slice(0,Hm)}...${mm.slice(mm.length-(67-Hm))}`
      }(mm.replace(/^https?:\/\//, ""))
    }

    function sm(mm) {
      return {
        source: (0, hm.o)(mm.sourceURL, 1 / 0),
        invoker: (0, hm.j)(mm.invoker, mm.invokerType, 1 / 0)
      }
    }

    function pm(mm) {
      const {
        source: Hm,
        invoker: Um
      } = sm(mm), dm = [mm.invokerType || "-"];
      Um !== Hm && dm.push(Nm(Um)), dm.push(`src ${""===Hm?"-":Nm(Hm)}`), mm.sourceCharPosition >= 0 && dm.push(`@${mm.sourceCharPosition}`);
      const xm = (0, hm.i)(mm.sourceFunctionName).slice(0, 70);
      return "" !== xm && dm.push(`fn ${xm}`), dm.join(" ")
    }

    function Mm(mm) {
      const {
        source: Hm,
        invoker: Um
      } = sm(mm);
      return [mm.invokerType, Um, Hm, mm.sourceFunctionName, mm.sourceCharPosition].join("\n")
    }

    function Km(mm, Hm) {
      const Um = Hm.startTime + Hm.duration;
      return Um > mm.joinMs && Um <= mm.untilMs && (null === mm.endedAtMs || Hm.startTime <= mm.endedAtMs)
    }
    class Qm {
      constructor(mm) {
        var Hm, Um;
        this.deps = mm, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const mm = this.window;
          if (null === mm) return;
          mm.endedAtMs = performance.now();
          const Hm = () => {
            this.window === mm && this.close()
          };
          mm.timer = setTimeout(Hm, 15e3), this.afterNextFrame(Hm)
        }, this.marks = null !== (Hm = mm.marks) && void 0 !== Hm ? Hm : Im, this.afterNextFrame = null !== (Um = mm.afterNextFrame) && void 0 !== Um ? Um : lm, this.freezes = new km(mm.log)
      }
      onEntry(mm) {
        const Hm = mm.startTime + mm.duration,
          Um = this.window,
          dm = this.cutWindow,
          xm = this.loggedWindow;
        if (null !== dm && Km(dm, mm) ? this.addToWindow(dm, mm) : null !== Um && Km(Um, mm) ? this.addToWindow(Um, mm) : null !== xm && Km(xm, mm) && xm.lateFrames < 3 && (xm.lateFrames++, this.logLateFrame(xm, mm)), Math.max(mm.blockingDuration, (0, hm.n)(mm)) < 1e3) return;
        const Am = this.marks(am.f)[0];
        void 0 === Am || Hm <= Am || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(mm)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(mm) {
        var Hm;
        const Um = null !== (Hm = this.marks(am.f).at(-1)) && void 0 !== Hm ? Hm : mm;
        if (Um === this.lastOpenedJoinMs) return;
        const dm = this.window;
        this.open(Um, mm, !1), null !== dm && (clearTimeout(dm.timer), dm.untilMs = Um, this.cutWindow = dm, this.deps.drain(), this.cutWindow = null, this.logWindow(dm, "cut by join"))
      }
      playable(mm) {
        const Hm = this.window;
        if (null === Hm || null !== Hm.firstView || null !== Hm.endedAtMs) return;
        const Um = this.marks(am.e).at(-1);
        this.setFirstView(Hm, void 0 !== Um && Um > Hm.joinMs ? {
          atMs: Um,
          anchor: "mark"
        } : {
          atMs: mm,
          anchor: "playable event"
        }, mm)
      }
      lateStart(mm) {
        const Hm = this.marks(am.f).at(-1);
        if (void 0 === Hm || Hm === this.lastOpenedJoinMs || mm - Hm >= Rm) return;
        const Um = this.open(Hm, mm, !0),
          dm = this.marks(am.e).at(-1);
        void 0 !== dm && dm > Hm && this.setFirstView(Um, {
          atMs: dm,
          anchor: "mark"
        }, mm)
      }
      hide() {
        const mm = this.window;
        null === mm || mm.hiddenLogged || (mm.hiddenLogged = !0, this.deps.drain(), this.logWindow(mm, "so far, tab hidden")), this.freezes.hide()
      }
      open(mm, Hm, Um) {
        this.lastOpenedJoinMs = mm;
        const dm = {
          joinMs: mm,
          lateStart: Um,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, mm + Rm - Hm)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = dm, dm
      }
      setFirstView(mm, Hm, Um) {
        mm.firstView = Hm, clearTimeout(mm.timer);
        const dm = Math.min(Hm.atMs + 2e4, mm.joinMs + Rm);
        mm.timer = setTimeout(this.timedOut, Math.max(0, dm - Um))
      }
      addToWindow(mm, Hm) {
        mm.frames++, mm.durationMs += Hm.duration, mm.blockingMs += Hm.blockingDuration, mm.scriptMs += (0, hm.n)(Hm);
        for (const Um of Hm.scripts) {
          const Hm = Mm(Um),
            dm = mm.keys.get(Hm);
          void 0 !== dm ? (dm.ms += Um.duration, dm.count++) : mm.keys.size < 64 ? mm.keys.set(Hm, {
            ms: Um.duration,
            count: 1,
            names: pm(Um)
          }) : mm.otherMs += Um.duration
        }
      }
      close() {
        this.deps.drain();
        const mm = this.window;
        null !== mm && (this.window = null, clearTimeout(mm.timer), this.logWindow(mm, null), this.loggedWindow = mm)
      }
      logLateFrame(mm, Hm) {
        this.deps.log(`join late frame (window from ${Math.round(mm.joinMs)} ms): ${Math.round(Hm.duration)} ms at ${Math.round(Hm.startTime)} ms, blocking ${Math.round(Hm.blockingDuration)}, script ${Math.round((0,hm.n)(Hm))}`);
        const Um = (0, Fm.j)(Hm.scripts)[0];
        void 0 !== Um && this.deps.log(`join late s1 ${Math.round(Um.duration)} ms ${pm(Um)}`)
      }
      logWindow(mm, Hm) {
        var Um;
        const dm = null !== (Um = mm.endedAtMs) && void 0 !== Um ? Um : performance.now(),
          xm = [null === mm.firstView ? "no first view yet" : `first view +${((mm.firstView.atMs-mm.joinMs)/1e3).toFixed(1)} s (${mm.firstView.anchor})`, `window ${((dm-mm.joinMs)/1e3).toFixed(1)} s`, `${mm.frames} frames ${Math.round(mm.durationMs)} ms, blocking ${Math.round(mm.blockingMs)}, script ${Math.round(mm.scriptMs)}`, `keys ${mm.keys.size} (other ${Math.round(mm.otherMs)} ms)`];
        null !== Hm && xm.push(Hm), this.deps.log(`join loafs${mm.lateStart?" (late start)":""}: ${xm.join(", ")}`);
        [...mm.keys.values()].sort(((mm, Hm) => Hm.ms - mm.ms)).slice(0, 5).forEach(((mm, Hm) => {
          this.deps.log(`join s${Hm+1} ${Math.round(mm.ms)} ms x${mm.count} ${mm.names}`)
        }))
      }
      logLongFrame(mm) {
        const Hm = mm.startTime + mm.duration,
          Um = mm.renderStart > 0 ? Hm - mm.renderStart : 0,
          dm = mm.styleAndLayoutStart > 0 ? Hm - mm.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(mm.duration)} ms at ${Math.round(mm.startTime)} ms: blocking ${Math.round(mm.blockingDuration)}, script ${Math.round((0,hm.n)(mm))}, render ${Math.round(Um)}, style/layout ${Math.round(dm)}, ${mm.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, Fm.j)(mm.scripts).slice(0, 3).forEach(((mm, Hm) => {
          this.deps.log(`loaf s${Hm+1} ${Math.round(mm.duration)} ms forced ${Math.round(mm.forcedStyleAndLayoutDuration)} ${pm(mm)}`)
        })), (0, Fm.h)(mm) && this.freezes.freeze(mm, 3)
      }
    }
    var qm = Um(1673);
    class cm {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = mm => {
          var Hm;
          const Um = mm;
          this.add(Um.startTime, Um.duration, Um.blockingDuration, (0, hm.n)(Um)), null === (Hm = this.listener) || void 0 === Hm || Hm.call(this, Um)
        }, this.onLongTask = mm => {
          this.add(mm.startTime, mm.duration, 0, 0)
        }, this.loafObserver = (0, qm.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, qm.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(mm) {
        this.listener = mm
      }
      drain() {
        var mm;
        null === (mm = this.loafObserver) || void 0 === mm || mm.takeRecords().forEach(this.onLongFrame)
      }
      add(mm, Hm, Um, dm) {
        this.entries.set([mm, Hm, Um, dm], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(mm, Hm) {
        if (null === this.kind) return "long tasks n/a";
        let Um = 0,
          dm = 0,
          xm = 0,
          Am = 0;
        for (let Bm = 0; Bm < this.size; Bm++) {
          const Dm = 4 * Bm,
            Pm = this.entries[Dm] + this.entries[Dm + 1];
          Pm > mm && Pm <= Hm + 2 && (Um++, dm += this.entries[Dm + 1], xm += this.entries[Dm + 2], Am += this.entries[Dm + 3])
        }
        const Dm = "loaf" === this.kind && Um > 0 ? ` (blocking ${xm.toFixed(0)}, script ${Am.toFixed(0)})` : "";
        return `${Um} ${this.kind} ${dm.toFixed(0)} ms${Dm}`
      }
    }
    var Xm = Um(2704),
      tm = Um(6897),
      jm = Um(2911);
    const Zm = ["cube", "model", "sprite"],
      Cm = 5e3;

    function nm(mm) {
      return Zm.map((Hm => {
        const Um = mm.filter((mm => mm.kind === Hm)).length;
        return `${Hm} ${Um}`
      })).join(", ")
    }
    class om {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(mm, Hm) {
        if (null === mm || 0 === mm.length) return null;
        this.icons = mm;
        for (const dm of Zm) {
          const Um = mm.filter((mm => mm.kind === dm));
          Um.every((mm => {
            let {
              drawn: Hm
            } = mm;
            return Hm
          })) ? Um.length > 0 && !this.doneMs.has(dm) && this.doneMs.set(dm, Hm) : this.doneMs.delete(dm)
        }
        if (this.blank().length > 0) return null;
        const Um = [...this.doneMs].map((mm => {
          let [Hm, Um] = mm;
          return `${Hm} ${Math.round(Um)} ms`
        }));
        return `creative list open to all ${mm.length} visible icons drawn: ${Math.round(Hm)} ms (${nm(mm)}; last ${Um.join(", ")})`
      }
      closed(mm) {
        const Hm = this.blank();
        return 0 === Hm.length ? null : `creative list closed after ${Math.round(mm)} ms, ${Hm.length} of ${this.icons.length} visible icons not drawn (${nm(Hm)})`
      }
      blank() {
        return this.icons.filter((mm => {
          let {
            drawn: Hm
          } = mm;
          return !Hm
        }))
      }
    }
    const zm = new Map;

    function Jm(mm) {
      if (void 0 === zm.get(mm)) {
        zm.set(mm, mm.startsWith("data:"));
        const Hm = new Image,
          Um = () => {
            zm.set(mm, !0)
          };
        Hm.onload = Um, Hm.onerror = Um, Hm.src = mm
      }
      return !0 === zm.get(mm)
    }

    function um(mm, Hm, Um) {
      const dm = new om;
      let xm = !1;
      const Am = () => {
        const Bm = performance.now() - Hm;
        if (!Um()) {
          const mm = dm.closed(Bm);
          return void(null !== mm && (0, Dm.j)("frame", mm))
        }
        const Pm = function(mm) {
          const Hm = document.querySelector(".CreativeItemSlots");
          if (null === Hm || !(0, jm.c)(Hm)) return null;
          const Um = Hm.getBoundingClientRect(),
            dm = Xm.gameBridge.latest("inventory").player.length,
            xm = [];
          for (const Pm of Hm.querySelectorAll(".LazyLoadedItemWrapper")) {
            var Am, Dm, Bm;
            const {
              top: Hm,
              bottom: Lm,
              height: Fm
            } = Pm.getBoundingClientRect();
            if (0 === Fm || Lm <= Um.top || Hm >= Um.bottom) continue;
            const hm = Pm.querySelector("[data-inven-idx]");
            if (null === hm) return null;
            const bm = Xm.gameBridge.lookup("itemIcon", null !== (Am = (0, tm.i)(mm[Number(hm.dataset.invenIdx) - dm])) && void 0 !== Am ? Am : ""),
              am = null !== (Dm = null === (Bm = hm.querySelector(".DrawnBlockIcon")) || void 0 === Bm ? void 0 : Bm.style.backgroundImage) && void 0 !== Dm ? Dm : "";
            "drawnBlock" === bm.kind ? xm.push({
              kind: "cube",
              drawn: "" !== am
            }) : "model" === bm.kind ? xm.push({
              kind: "model",
              drawn: "" !== am && !am.includes(bm.url)
            }) : xm.push({
              kind: "sprite",
              drawn: Jm(bm.url)
            })
          }
          return xm
        }(mm.creativeItemIds());
        xm ||= null !== Pm;
        const Lm = dm.see(Pm, Bm);
        null !== Lm ? (0, Dm.j)("frame", Lm) : (xm || Bm < Cm) && requestAnimationFrame(Am)
      };
      Am()
    }
    let Tm = !1;
    var em = Um(45042);
    const Sm = 1e4;

    function rm(mm) {
      return Math.round(mm).toString()
    }

    function gm(mm, Hm) {
      return mm < 0 ? "not yet" : mm < Hm ? "before the join" : `+${((mm-Hm)/1e3).toFixed(1)} s`
    }
    let ym = !1,
      Em = null;

    function Vm(mm, Hm, Um) {
      (0, Dm.j)("frame", function(mm, Hm, Um, dm, xm) {
        const Am = Um.textureMs - Hm.textureMs,
          Dm = Um.rasterMs - Hm.rasterMs,
          Bm = Um.encodeMs - Hm.encodeMs,
          Pm = Um.modelMs - Hm.modelMs,
          Lm = Um.pageDraws - Hm.pageDraws,
          Fm = Um.modelPageDraws - Hm.modelPageDraws;
        return `icons ${mm} (${gm(xm,dm)}): page ${Lm+Fm} drawn (models ${Fm}), ${rm(Am+Dm+Bm+Pm)} ms main thread (textures ${rm(Am)}, raster ${rm(Dm)}, encode ${rm(Bm)}, models ${rm(Pm)}), longest piece ${rm(Um.maxMs)} ms; worker ${Um.workerDraws-Hm.workerDraws} drawn, asked ${gm(Um.workerAskedMs,dm)}, started ${gm(Um.workerStartedMs,dm)}`
      }(mm, Hm, (0, em.b)(), Um, performance.now()))
    }
    var Wm = Um(13708),
      Om = Um(43124);
    const fm = 250,
      Gm = 40,
      wm = 240,
      Ym = "ChatInput";
    let im = !1;

    function mH(mm) {
      let Hm = 0;
      return Um => {
        Hm >= mm || (Hm++, (0, Dm.j)("frame", `${Um}${Hm===mm?" (last of these lines)":""}`))
      }
    }

    function HH() {
      if (im) return;
      im = !0;
      const mm = mH(Gm),
        Hm = mH(Gm),
        Um = mH(wm);
      let dm = 0,
        xm = !1,
        Dm = 0,
        Bm = 0,
        Pm = 0,
        Lm = 0,
        Fm = null;

      function hm() {
        null !== Fm && (clearTimeout(Fm), Fm = null), 0 !== Pm && (Um(`chat keys ${Pm} in ${(0,Am.e)(performance.now()-Lm)} ms from ${(0,Am.e)(Lm)} ms`), Pm = 0, Bm++)
      }

      function bm() {
        let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        dm = performance.now(), xm = !1, Dm = 0, Bm = 0, mm(`chat ${Hm?"already open":"opened"} at ${(0,Am.e)(dm)} ms`)
      }(0, Om.j)((() => {
        (0, Om.e)() ? bm(): function() {
          hm();
          const mm = performance.now();
          Hm(`chat closed (${xm?"sent":"not sent"}) at ${(0,Am.e)(mm)} ms: open ${(0,Am.e)(mm-dm)} ms, ${Dm} keys in ${Bm} batches`)
        }()
      })), (0, Om.l)((() => {
        (0, Om.e)() && (xm = !0)
      })), document.addEventListener("input", (mm => {
        (0, Om.e)() && mm.target instanceof HTMLElement && mm.target.classList.contains(Ym) && (Dm++, 0 === Pm && (Lm = performance.now(), Fm = setTimeout(hm, fm)), Pm++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Om.e)() && bm(!0)
    }
    var UH = Um(45031),
      dH = Um(54923);
    class xH {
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
        }, this.lastMs = 0, this.hidden = new UH.e, this.hiddenBefore = {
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
        var Hm;
        const Um = [];
        if (!0 === (null === (Hm = this.source) || void 0 === Hm ? void 0 : Hm.call(this, this.now)) && (dm = this.now, xm = this.before, dm.chunksReceived !== xm.chunksReceived || dm.chunksCancelled !== xm.chunksCancelled || dm.chunksStored !== xm.chunksStored || dm.jobsSent !== xm.jobsSent || dm.jobsDone !== xm.jobsDone || dm.jobsInFlight !== xm.jobsInFlight || dm.workersLive !== xm.workersLive || dm.workersRetired !== xm.workersRetired)) {
          Um.push(function(mm, Hm) {
            const Um = [`chunks +${(0,dH.b)(mm.chunksReceived,Hm.chunksReceived)} got`, `+${(0,dH.b)(mm.chunksCancelled,Hm.chunksCancelled)} cancelled`];
            mm.chunksStored >= 0 && Um.push(`${mm.chunksStored} stored`);
            const dm = `jobs +${(0,dH.b)(mm.jobsSent,Hm.jobsSent)} sent, +${(0,dH.b)(mm.jobsDone,Hm.jobsDone)} done, ${mm.jobsInFlight} in flight`;
            return `${Um.join(", ")}; ${dm}; workers ${mm.workersLive} live, ${mm.workersRetired} retired`
          }(this.now, this.before));
          const mm = this.before;
          this.before = this.now, this.now = mm
        }
        var dm, xm;
        const Am = this.hidden.totals(mm),
          Dm = Am.changes - this.hiddenBefore.changes,
          Bm = Am.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Dm > 0 || Bm > 0) && (Um.push((0, UH.f)({
            changes: Dm,
            hiddenMs: Bm
          })), this.hiddenBefore = Am), 0 === Um.length) return null;
        const Pm = `load ${Math.round((mm-this.lastMs)/1e3)}s: ${Um.join("; ")}`;
        return this.lastMs = mm, Pm
      }
    }
    class AH {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(mm, Hm, Um) {
        this.count++, "paced" === mm ? this.paced++ : "skipped" === mm && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Hm, this.longestAhead = Um)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const mm = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${mm} other, longest ${this.longest} in ${(0,Am.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const DH = 4294967295,
      BH = 6e4;

    function PH(mm) {
      return mm.total = -1, mm.images = -1, mm.largest = -1, mm.growth = -1, mm
    }

    function LH(mm) {
      return mm >= 0 ? Math.ceil(mm / 1024) : "n/a"
    }

    function FH(mm, Hm, Um) {
      null === Hm ? (0, Dm.j)("frame", mm) : mm.length + 2 + Hm.length <= 360 ? (0, Dm.j)("frame", `${mm}; ${Hm}`) : ((0, Dm.j)("frame", mm), (0, Dm.j)("frame", `${Um}: ${Hm}`))
    }

    function hH(mm) {
      return `uploaded ${mm.opened.total} bytes, frame before ${Hm=mm.before.total,Hm>=0?Hm:"n/a"}`;
      var Hm
    }

    function bH(mm) {
      const {
        opened: Hm,
        before: Um
      } = mm, dm = mm.join > 0 ? `${Math.round(mm.sinceJoinMs)} ms into join ${mm.join}` : "join n/a";
      return `KiB images ${LH(Hm.images)}+${LH(Um.images)}, largest ${LH(Math.max(Hm.largest,Um.largest))}, growth ${LH(Hm.growth)}+${LH(Um.growth)}, after ${LH(mm.after)}; ${dm}`
    }
    class aH {
      constructor() {
        this.current = PH({}), this.before = PH({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        return this.endJoin(mm), this.join++, this.joinedMs = Hm, this.missedMs = mm - Hm, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(mm) {
        return this.join > 0 && mm - this.joinedMs < BH
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = mm - this.joinedMs;
        if (this.joinOpen && !(Hm && Um < BH) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const mm = this.missedMs > 0 ? `, its first ${(0,Am.e)(this.missedMs/1e3)} s not counted` : "";
          (0, Dm.j)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,Am.e)(Math.min(Um,BH)/1e3)} s${mm}`)
        }
      }
      drawn(mm) {
        const Hm = this.current;
        this.current = PH(this.before), this.before = mm ? Hm : PH(Hm), mm || (this.pause = null)
      }
      frame(mm, Hm, Um, xm) {
        const Am = null === mm ? DH : mm.headerWord(dm.eb.UploadBytes);
        if (null === mm || Am === DH) return;
        if (this.joinOpen && this.inJoinWindow(Hm) && (this.joinBytes = Math.max(this.joinBytes, 0) + Am, Um && this.joinFrames++), !xm) return;
        const Dm = this.current;
        Dm.total = Math.max(Dm.total, 0) + Am, Dm.images = Math.max(Dm.images, 0) + mm.headerWord(dm.eb.UploadImageBytes), Dm.largest = Math.max(Dm.largest, mm.headerWord(dm.eb.UploadLargestImage)), Dm.growth = Math.max(Dm.growth, 0) + mm.headerWord(dm.eb.GrowthCopyBytes), null !== this.pause && (this.pause.after = Dm.total)
      }
      closed(mm, Hm) {
        this.pause = null;
        const {
          current: Um,
          before: dm
        } = this;
        if (mm >= 2e3 || Um.total < 0 || dm.total < 0 || !this.inJoinWindow(Hm)) return;
        const xm = (Um.total + dm.total) / 1048576;
        this.sizes[xm < .5 ? 0 : xm <= 2 ? 1 : xm <= 4 ? 2 : xm <= 8 ? 3 : 4]++
      }
      longFrame(mm, Hm) {
        if (!this.counted()) return null;
        const Um = Math.max(0, Hm - mm - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: Um
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: mm
        } = this, Hm = mm.some((mm => mm > 0)) ? `upload MiB .5/2/4/8: ${mm.join("/")}` : null;
        return mm.fill(0), Hm
      }
    }
    const kH = 2e4,
      RH = 5e3,
      lH = 6e4,
      IH = 250,
      NH = 10,
      sH = 6e4,
      pH = 40,
      MH = 2,
      KH = 8192;

    function QH(mm) {
      return mm.mainMs = 0, mm.renderMs = 0, mm.ticks = 0, mm.tickMs = 0, mm.rafs = 0, mm.pendingBefore = -1, mm.pendingMax = -1, mm.pendingAfter = -1, mm
    }

    function qH() {
      return QH({})
    }
    class cH {
      constructor() {
        this.intervals = new Float64Array(KH), this.totals = qH(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new AH, this.shown = 0, this.dropped = 0
      }
      reset() {
        QH(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function vH() {
      var mm, Hm;
      const Um = Lm.d.stack();
      return [null !== (mm = null === (Hm = (0, Bm.c)(Um)) || void 0 === Hm ? void 0 : Hm.toLowerCase()) && void 0 !== mm ? mm : null, (0, Pm.D)(Um)].filter((mm => null !== mm)).join("+") || "none"
    }
    class XH {
      constructor() {
        this.longTasks = new cm, this.loafScripts = function(mm, Hm) {
          const Um = new Qm({
            openMenus: Hm,
            log: mm => {
              (0, Dm.j)("frame", mm)
            },
            drain: () => {
              mm.drain()
            }
          });
          return "loaf" !== mm.kind || (mm.listen((mm => {
            Um.onEntry(mm)
          })), bm.l.subscribe("gameJoined", (() => {
            Um.joined(performance.now())
          })), bm.l.subscribe("gamePlayable", (() => {
            Um.playable(performance.now())
          })), (0, Dm.C)((() => {
            Um.hide()
          })), Um.lateStart(performance.now())), Um
        }(this.longTasks, vH), this.summary = new cH, this.current = qH(), this.uploads = new aH, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = NH, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new xH, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (mm, Hm, Um, xm, Am, Dm) => {
          this.ahead = mm.headerWord(dm.eb.Pacing) & dm.Bb.AheadMask, this.frame(Hm, Um, xm, Am, mm.headerWord(dm.eb.RenderUs) / 1e3, mm.headerWord(dm.eb.TicksRun), Dm, mm.headerWord(dm.eb.RenderPending), mm)
        }, this.wasmPeekPaced = mm => {
          const Hm = performance.now();
          this.frame(Hm, Hm, "paced", mm, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (mm, Hm, Um) => {
          this.frame(mm, Hm, "drawn", Um, Hm - mm, 0, 0, -1)
        }, this.jsTick = mm => {
          this.current.mainMs += mm, this.current.ticks++, this.current.tickMs += mm
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const mm = performance.now();
          let Hm = 0;
          for (const Um of this.waiting) {
            if (Um.dueMs > mm) {
              this.waiting[Hm++] = Um;
              continue
            }
            const dm = [`long frame ${(0,Am.e)(Um.intervalMs)} ms ending at ${(0,Am.e)(Um.endMs)} ms: main ${(0,Am.e)(Um.mainMs)} (render ${(0,Am.e)(Um.renderMs)}, ${Um.ticks} ticks ${(0,Am.e)(Um.tickMs)}), outside ${(0,Am.e)(Um.intervalMs-Um.mainMs)}`, `${Um.rafs} rafs`];
            Um.pendingBefore >= 0 && dm.push(`pending ${Um.pendingBefore} -> ${Um.pendingAfter} (max ${Um.pendingMax})`), dm.push(this.longTasks.describe(Um.endMs - Um.intervalMs, Um.endMs)), null !== Um.uploads && dm.push(hH(Um.uploads)), FH(dm.join("; "), Um.uploads && bH(Um.uploads), `long frame ending at ${(0,Am.e)(Um.endMs)} ms`)
          }
          this.waiting.length = Hm, Hm > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - mm))
        }, this.flush = () => {
          this.flushTimer = null;
          const mm = performance.now(),
            Hm = Math.round((mm - this.lastFlushMs) / 1e3);
          this.lastFlushMs = mm, this.scheduleFlush();
          if (this.logSummary(Hm) || this.inGameSinceFlush) {
            const Hm = this.loadLine.take(mm);
            null !== Hm && (0, Dm.j)("frame", Hm)
          }
          this.uploads.endJoin(mm, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(mm, Hm) {
        var Um;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Dm.j)("frame", `start: ${mm} client, ${Hm}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Um=this.longTasks.kind)&&void 0!==Um?Um:"n/a"}; a summary each ${kH/1e3} s in game (${RH/1e3} s for the first ${lH/1e3} s), outliers over ${IH} ms`)
      }
      setLoadCounts(mm) {
        this.loadLine.setSource(mm)
      }
      joined() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), mm && (this.joinLines = this.uploads.joined(this.startedMs, Hm) <= MH ? pH : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const mm = performance.now() - this.startedMs < lH;
        this.flushTimer = setTimeout(this.flush, mm ? RH : kH)
      }
      frame(mm, Hm, Um, dm, Am, Dm, Bm, Pm) {
        let Lm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const Fm = (0, xm.e)(Um);
        if (!dm) return this.uploads.frame(Lm, mm, Fm, !1), this.restart(), void(this.lastPending = Pm);
        const hm = this.current;
        if (Fm) {
          const Hm = this.lastDrawnStartMs >= 0;
          Hm && (hm.pendingAfter = this.lastPending, this.closeInterval(mm - this.lastDrawnStartMs, mm)), this.lastDrawnStartMs = mm, QH(hm).pendingBefore = this.lastPending, this.uploads.drawn(Hm), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Um, Hm - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(Lm, mm, Fm, !0), hm.mainMs += Hm - mm, hm.renderMs += Am, hm.ticks += Dm, hm.tickMs += Bm, hm.pendingMax = Math.max(hm.pendingMax, Pm), this.lastPending = Pm, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Pm)
      }
      closeInterval(mm, Hm) {
        const Um = this.summary,
          dm = this.current;
        Um.frames < KH && (Um.intervals[Um.frames] = mm), Um.frames++, Um.maxMs = Math.max(Um.maxMs, mm), (0, Wm.u)(mm), this.uploads.closed(mm, Hm);
        const xm = Um.totals;
        xm.mainMs += dm.mainMs, xm.renderMs += dm.renderMs, xm.ticks += dm.ticks, xm.tickMs += dm.tickMs, xm.rafs += dm.rafs, mm > 50 && Um.slow++, mm > IH && this.outlier(mm, Hm)
      }
      outlier(mm, Hm) {
        const Um = Math.floor((Hm - this.lastRefillMs) / sH);
        if (Um > 0 && (this.tokens = Math.min(NH, this.tokens + Um), this.lastRefillMs += Um * sH), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(Hm))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Hm,
          intervalMs: mm,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(mm, Hm)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(mm) {
        const Hm = this.summary,
          Um = Hm.totals;
        if (0 === Hm.frames) return Hm.undrawn.count > 0 && (0, Dm.j)("frame", `${mm}s: no frames drawn, ${Hm.undrawn.describe()}; pending max ${Um.pendingMax}`), Hm.undrawn.count > 0;
        const dm = Hm.intervals.subarray(0, Math.min(Hm.frames, KH)).sort(),
          xm = [`${Hm.frames} frames, median ${(0,Am.e)((0,Am.g)(dm,.5))} p95 ${(0,Am.e)((0,Am.g)(dm,.95))} max ${(0,Am.e)(Hm.maxMs)} ms, ${Hm.slow} over 50, ${Hm.shown+Hm.dropped} over ${IH}`, `${Um.rafs} rafs, ${Hm.undrawn.describe()}`, `main ${(0,Am.e)(Um.mainMs)} ms (render ${(0,Am.e)(Um.renderMs)}, ${Um.ticks} ticks ${(0,Am.e)(Um.tickMs)})`];
        return Um.pendingMax >= 0 && xm.push(`pending max ${Um.pendingMax}`), this.ahead >= 0 && xm.push(`${this.ahead} frames ahead`), xm.push(`outliers ${Hm.shown} logged, ${Hm.dropped} dropped`), this.loafScripts.dropped > 0 && xm.push(`loaf lines dropped ${this.loafScripts.dropped}`), FH(`${mm}s: ${xm.join("; ")}`, this.uploads.takeSizes(), `${mm}s`), !0
      }
    }
    let tH = null;

    function jH(mm, Hm) {
      return tH ??= new XH, (0, Wm.H)(Hm.split(",", 1)[0]), ym || (ym = !0, bm.l.subscribe("gameJoined", (() => {
          null !== Em && (clearTimeout(Em), Em = null)
        })), bm.l.subscribe("gamePlayable", (() => {
          const mm = (0, em.c)();
          null !== mm ? (Vm("at playable", mm.atJoin, mm.joinedMs), Em = setTimeout((() => {
            Em = null, Vm(Sm / 1e3 + " s after playable", mm.atJoin, mm.joinedMs)
          }), Sm)) : (0, Dm.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (Tm) return;
          Tm = !0;
          let mm = 0,
            Hm = !1;
          bm.l.subscribe("appManagerUpdated|menuStack", (dm => {
            const xm = "inventory" === (0, Pm.D)(dm);
            if (xm && !Hm) {
              const dm = ++mm,
                xm = performance.now();
              Promise.resolve().then((() => Um(40051))).then((Um => {
                um(Um, xm, (() => Hm && mm === dm))
              }))
            }
            Hm = xm
          }))
        }(), (0, Wm.J)(), HH(), tH.start(mm, Hm), tH
    }
  },
  8334: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm,
      c: () => Lm,
      e: () => am
    });
    var dm = Um(7555),
      xm = Um(1336);
    const Am = 300,
      Dm = 2e3,
      Bm = 500,
      Pm = 40;

    function Lm(mm) {
      const Hm = mm.findLast((mm => "dialog" !== mm.kind));
      return void 0 === Hm ? null : (0, xm.A)(Hm)
    }

    function Fm(mm) {
      const Hm = (null !== mm && void 0 !== mm ? mm : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Pm);
      return "" === Hm ? "-" : Hm
    }

    function hm(mm) {
      return mm ? "1" : "0"
    }

    function bm(mm) {
      const Hm = new Map;
      let Um = 0,
        dm = mm.everythingMenu(),
        xm = mm.inGameMenu(),
        Pm = "inventory" === xm && mm.chestOpen(),
        Lm = null,
        bm = !1;
      const am = dm => {
        mm.defer((() => {
          (Hm => {
            if (!bm) {
              if (Um === Am) return bm = !0, void mm.log(`menu line cap reached: ${Am} lines logged this page load`);
              Um++, mm.log(Hm)
            }
          })(`${dm} ${function(mm,Hm){const Um=[...mm].filter((mm=>{let[,Um]=mm;return Hm-Um<=Dm})).sort(((mm,Hm)=>Hm[1]-mm[1])).map((mm=>{let[Um,dm]=mm;return`
            $ {
              Um
            }: $ {
              Math.max(0, Math.round(Hm - dm))
            }
            `}));return Um.length>0?`
            recent = $ {
              Um.join(",")
            }
            `:"via=programmatic"}(Hm,mm.now())} ${(()=>{const Hm=mm.page();return`locked=${hm(Hm.locked)} hidden=${hm(Hm.hidden)} focus=${hm(Hm.focused)}`})()}`)
        }))
      };
      return {
        signal: Um => {
          Hm.set(Um, mm.now())
        },
        everythingMenuChanged: mm => {
          const Hm = dm;
          dm = mm, null === Hm && null !== mm ? am(`menu open name=${Fm(mm)}`) : null !== Hm && null === mm && am(`menu close name=${Fm(Hm)}`)
        },
        inGameMenuChanged: Hm => {
          const Um = xm;
          if (xm = Hm, "inventory" === Hm) return void(Pm = mm.chestOpen() || null !== Lm && mm.now() - Lm <= Bm);
          const dm = "inventory" === Um && (Pm || mm.chestOpen());
          Pm = !1, dm && am(`chest close to=${Fm(Hm)} menu=${Fm(mm.everythingMenu())} alive=${hm(mm.alive())}`)
        },
        chestToggled: Um => {
          if (!Um) return void Hm.set("serverClose", mm.now());
          Lm = mm.now();
          am(`chest open again=${hm("inventory"===xm)}`)
        }
      }
    }

    function am(mm) {
      return "Escape" === mm.key ? "escape" : (0, dm.f)(mm.target) ? null : "Tab" === mm.key ? "tab" : "key"
    }
  },
  45107: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    });
    const dm = "bloxd-wasm-joined",
      xm = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);