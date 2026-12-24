export const id = 44;
export const ids = [44];
export const modules = {
  13335: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return 0 === ii.length ? 0 : ii[Math.min(ii.length - 1, Math.floor(ui * ii.length))]
    }

    function Ri(ii) {
      return ii.toFixed(1)
    }
    Ui.d(ui, {
      e: () => Ri,
      g: () => ei
    })
  },
  65313: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      FIRST_SUMMARIES_FOR_MS: () => Iu,
      FIRST_SUMMARY_MS: () => Gu,
      FrameDebugLog: () => Yu,
      OUTLIER_BURST: () => Su,
      OUTLIER_MS: () => vu,
      OUTLIER_REFILL_MS: () => Pu,
      SUMMARY_MS: () => lu,
      startFrameDebug: () => su
    });
    var ei = Ui(8128),
      Ri = Ui(8113),
      Wi = Ui(13335),
      mi = Ui(1653),
      li = Ui(7901),
      Gi = Ui(1347),
      Ii = Ui(1329),
      vi = Ui(1682),
      Si = Ui(1673),
      Pi = Ui(31),
      Di = Ui(44259);
    class Zi {
      constructor(ii) {
        this.log = ii, this.unread = new Set
      }
      freeze(ii, ui) {
        for (const Ri of function(ii, ui) {
            const Ui = (0, vi.f)(ii),
              ei = [`loaf split: render start ${ii.renderStart>0?`${Math.round(ii.renderStart-ii.startTime)} ms`:"none"}, first UI event ${null===Ui?"none":`${Ui} ms`}, scripts (start ms type)`];
            for (const Ri of (0, vi.m)(ii, ui, 40)) {
              const ii = `${ei[ei.length-1]}, ${Ri}`;
              ii.length <= 340 ? ei[ei.length - 1] = ii : ei.push(`loaf split: ${Ri}`)
            }
            return ei
          }(ii, ui)) this.log(Ri);
        const Ui = `loaf press (frame at ${Math.round(ii.startTime)} ms)`,
          ei = new vi.d(ii, (ii => {
            this.unread.delete(ei), ii.slice(0, 6).forEach((ii => {
              this.log(`${Ui}: ${ii}`)
            })), 0 === ii.length ? this.log(`${Ui}: none reported yet`) : ii.length > 6 && this.log(`${Ui}: ${ii.length-6} more`)
          }));
        this.unread.add(ei)
      }
      hide() {
        for (const ii of this.unread) ii.read()
      }
    }
    const Xi = 9e4;

    function Qi(ii) {
      requestAnimationFrame((() => {
        setTimeout(ii, 0)
      }))
    }

    function zi(ii) {
      return performance.getEntriesByName(ii, "mark").map((ii => ii.startTime))
    }

    function Yi(ii) {
      return function(ii) {
        if (ii.length <= 70) return ii;
        const ui = Math.floor(33.5);
        return `${ii.slice(0,ui)}...${ii.slice(ii.length-(67-ui))}`
      }(ii.replace(/^https?:\/\//, ""))
    }

    function di(ii) {
      return {
        source: (0, Si.t)(ii.sourceURL, 1 / 0),
        invoker: (0, Si.l)(ii.invoker, ii.invokerType, 1 / 0)
      }
    }

    function si(ii) {
      const {
        source: ui,
        invoker: Ui
      } = di(ii), ei = [ii.invokerType || "-"];
      Ui !== ui && ei.push(Yi(Ui)), ei.push(`src ${""===ui?"-":Yi(ui)}`), ii.sourceCharPosition >= 0 && ei.push(`@${ii.sourceCharPosition}`);
      const Ri = (0, Si.k)(ii.sourceFunctionName).slice(0, 70);
      return "" !== Ri && ei.push(`fn ${Ri}`), ei.join(" ")
    }

    function Oi(ii) {
      const {
        source: ui,
        invoker: Ui
      } = di(ii);
      return [ii.invokerType, Ui, ui, ii.sourceFunctionName, ii.sourceCharPosition].join("\n")
    }

    function ti(ii, ui) {
      const Ui = ui.startTime + ui.duration;
      return Ui > ii.joinMs && Ui <= ii.untilMs && (null === ii.endedAtMs || ui.startTime <= ii.endedAtMs)
    }
    class Ti {
      constructor(ii) {
        var ui, Ui;
        this.deps = ii, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ii = this.window;
          if (null === ii) return;
          ii.endedAtMs = performance.now();
          const ui = () => {
            this.window === ii && this.close()
          };
          ii.timer = setTimeout(ui, 15e3), this.afterNextFrame(ui)
        }, this.marks = null !== (ui = ii.marks) && void 0 !== ui ? ui : zi, this.afterNextFrame = null !== (Ui = ii.afterNextFrame) && void 0 !== Ui ? Ui : Qi, this.freezes = new Zi(ii.log)
      }
      onEntry(ii) {
        const ui = ii.startTime + ii.duration,
          Ui = this.window,
          ei = this.cutWindow,
          Ri = this.loggedWindow;
        if (null !== ei && ti(ei, ii) ? this.addToWindow(ei, ii) : null !== Ui && ti(Ui, ii) ? this.addToWindow(Ui, ii) : null !== Ri && ti(Ri, ii) && Ri.lateFrames < 3 && (Ri.lateFrames++, this.logLateFrame(Ri, ii)), Math.max(ii.blockingDuration, (0, Si.r)(ii)) < 1e3) return;
        const Wi = this.marks(Di.g)[0];
        void 0 === Wi || ui <= Wi || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ii)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ii) {
        var ui;
        const Ui = null !== (ui = this.marks(Di.g).at(-1)) && void 0 !== ui ? ui : ii;
        if (Ui === this.lastOpenedJoinMs) return;
        const ei = this.window;
        this.open(Ui, ii, !1), null !== ei && (clearTimeout(ei.timer), ei.untilMs = Ui, this.cutWindow = ei, this.deps.drain(), this.cutWindow = null, this.logWindow(ei, "cut by join"))
      }
      playable(ii) {
        const ui = this.window;
        if (null === ui || null !== ui.firstView || null !== ui.endedAtMs) return;
        const Ui = this.marks(Di.d).at(-1);
        this.setFirstView(ui, void 0 !== Ui && Ui > ui.joinMs ? {
          atMs: Ui,
          anchor: "mark"
        } : {
          atMs: ii,
          anchor: "playable event"
        }, ii)
      }
      lateStart(ii) {
        const ui = this.marks(Di.g).at(-1);
        if (void 0 === ui || ui === this.lastOpenedJoinMs || ii - ui >= Xi) return;
        const Ui = this.open(ui, ii, !0),
          ei = this.marks(Di.d).at(-1);
        void 0 !== ei && ei > ui && this.setFirstView(Ui, {
          atMs: ei,
          anchor: "mark"
        }, ii)
      }
      hide() {
        const ii = this.window;
        null === ii || ii.hiddenLogged || (ii.hiddenLogged = !0, this.deps.drain(), this.logWindow(ii, "so far, tab hidden")), this.freezes.hide()
      }
      open(ii, ui, Ui) {
        this.lastOpenedJoinMs = ii;
        const ei = {
          joinMs: ii,
          lateStart: Ui,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ii + Xi - ui)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = ei, ei
      }
      setFirstView(ii, ui, Ui) {
        ii.firstView = ui, clearTimeout(ii.timer);
        const ei = Math.min(ui.atMs + 2e4, ii.joinMs + Xi);
        ii.timer = setTimeout(this.timedOut, Math.max(0, ei - Ui))
      }
      addToWindow(ii, ui) {
        ii.frames++, ii.durationMs += ui.duration, ii.blockingMs += ui.blockingDuration, ii.scriptMs += (0, Si.r)(ui);
        for (const Ui of ui.scripts) {
          const ui = Oi(Ui),
            ei = ii.keys.get(ui);
          void 0 !== ei ? (ei.ms += Ui.duration, ei.count++) : ii.keys.size < 64 ? ii.keys.set(ui, {
            ms: Ui.duration,
            count: 1,
            names: si(Ui)
          }) : ii.otherMs += Ui.duration
        }
      }
      close() {
        this.deps.drain();
        const ii = this.window;
        null !== ii && (this.window = null, clearTimeout(ii.timer), this.logWindow(ii, null), this.loggedWindow = ii)
      }
      logLateFrame(ii, ui) {
        this.deps.log(`join late frame (window from ${Math.round(ii.joinMs)} ms): ${Math.round(ui.duration)} ms at ${Math.round(ui.startTime)} ms, blocking ${Math.round(ui.blockingDuration)}, script ${Math.round((0,Si.r)(ui))}`);
        const Ui = (0, vi.l)(ui.scripts)[0];
        void 0 !== Ui && this.deps.log(`join late s1 ${Math.round(Ui.duration)} ms ${si(Ui)}`)
      }
      logWindow(ii, ui) {
        var Ui;
        const ei = null !== (Ui = ii.endedAtMs) && void 0 !== Ui ? Ui : performance.now(),
          Ri = [null === ii.firstView ? "no first view yet" : `first view +${((ii.firstView.atMs-ii.joinMs)/1e3).toFixed(1)} s (${ii.firstView.anchor})`, `window ${((ei-ii.joinMs)/1e3).toFixed(1)} s`, `${ii.frames} frames ${Math.round(ii.durationMs)} ms, blocking ${Math.round(ii.blockingMs)}, script ${Math.round(ii.scriptMs)}`, `keys ${ii.keys.size} (other ${Math.round(ii.otherMs)} ms)`];
        null !== ui && Ri.push(ui), this.deps.log(`join loafs${ii.lateStart?" (late start)":""}: ${Ri.join(", ")}`);
        [...ii.keys.values()].sort(((ii, ui) => ui.ms - ii.ms)).slice(0, 5).forEach(((ii, ui) => {
          this.deps.log(`join s${ui+1} ${Math.round(ii.ms)} ms x${ii.count} ${ii.names}`)
        }))
      }
      logLongFrame(ii) {
        const ui = ii.startTime + ii.duration,
          Ui = ii.renderStart > 0 ? ui - ii.renderStart : 0,
          ei = ii.styleAndLayoutStart > 0 ? ui - ii.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ii.duration)} ms at ${Math.round(ii.startTime)} ms: blocking ${Math.round(ii.blockingDuration)}, script ${Math.round((0,Si.r)(ii))}, render ${Math.round(Ui)}, style/layout ${Math.round(ei)}, ${ii.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, vi.l)(ii.scripts).slice(0, 3).forEach(((ii, ui) => {
          this.deps.log(`loaf s${ui+1} ${Math.round(ii.duration)} ms forced ${Math.round(ii.forcedStyleAndLayoutDuration)} ${si(ii)}`)
        })), (0, vi.i)(ii) && this.freezes.freeze(ii, 3)
      }
    }
    var qi = Ui(1686);
    class gi {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ii => {
          var ui;
          const Ui = ii;
          this.add(Ui.startTime, Ui.duration, Ui.blockingDuration, (0, Si.r)(Ui)), null === (ui = this.listener) || void 0 === ui || ui.call(this, Ui)
        }, this.onLongTask = ii => {
          this.add(ii.startTime, ii.duration, 0, 0)
        }, this.loafObserver = (0, qi.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, qi.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ii) {
        this.listener = ii
      }
      drain() {
        var ii;
        null === (ii = this.loafObserver) || void 0 === ii || ii.takeRecords().forEach(this.onLongFrame)
      }
      add(ii, ui, Ui, ei) {
        this.entries.set([ii, ui, Ui, ei], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ii, ui) {
        if (null === this.kind) return "long tasks n/a";
        let Ui = 0,
          ei = 0,
          Ri = 0,
          Wi = 0;
        for (let li = 0; li < this.size; li++) {
          const mi = 4 * li,
            Gi = this.entries[mi] + this.entries[mi + 1];
          Gi > ii && Gi <= ui + 2 && (Ui++, ei += this.entries[mi + 1], Ri += this.entries[mi + 2], Wi += this.entries[mi + 3])
        }
        const mi = "loaf" === this.kind && Ui > 0 ? ` (blocking ${Ri.toFixed(0)}, script ${Wi.toFixed(0)})` : "";
        return `${Ui} ${this.kind} ${ei.toFixed(0)} ms${mi}`
      }
    }
    var ri = Ui(2616),
      ki = Ui(6599),
      ji = Ui(2795);
    const ni = ["cube", "model", "sprite"],
      Vi = 5e3;

    function Hi(ii) {
      return ni.map((ui => {
        const Ui = ii.filter((ii => ii.kind === ui)).length;
        return `${ui} ${Ui}`
      })).join(", ")
    }
    class Ei {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(ii, ui) {
        if (null === ii || 0 === ii.length) return null;
        this.icons = ii;
        for (const ei of ni) {
          const Ui = ii.filter((ii => ii.kind === ei));
          Ui.every((ii => {
            let {
              drawn: ui
            } = ii;
            return ui
          })) ? Ui.length > 0 && !this.doneMs.has(ei) && this.doneMs.set(ei, ui) : this.doneMs.delete(ei)
        }
        if (this.blank().length > 0) return null;
        const Ui = [...this.doneMs].map((ii => {
          let [ui, Ui] = ii;
          return `${ui} ${Math.round(Ui)} ms`
        }));
        return `creative list open to all ${ii.length} visible icons drawn: ${Math.round(ui)} ms (${Hi(ii)}; last ${Ui.join(", ")})`
      }
      closed(ii) {
        const ui = this.blank();
        return 0 === ui.length ? null : `creative list closed after ${Math.round(ii)} ms, ${ui.length} of ${this.icons.length} visible icons not drawn (${Hi(ui)})`
      }
      blank() {
        return this.icons.filter((ii => {
          let {
            drawn: ui
          } = ii;
          return !ui
        }))
      }
    }
    const fi = new Map;

    function Ni(ii) {
      if (void 0 === fi.get(ii)) {
        fi.set(ii, ii.startsWith("data:"));
        const ui = new Image,
          Ui = () => {
            fi.set(ii, !0)
          };
        ui.onload = Ui, ui.onerror = Ui, ui.src = ii
      }
      return !0 === fi.get(ii)
    }

    function yi(ii, ui, Ui) {
      const ei = new Ei;
      let Ri = !1;
      const Wi = () => {
        const li = performance.now() - ui;
        if (!Ui()) {
          const ii = ei.closed(li);
          return void(null !== ii && (0, mi.m)("frame", ii))
        }
        const Gi = function(ii) {
          const ui = document.querySelector(".CreativeItemSlots");
          if (null === ui || !(0, ji.e)(ui)) return null;
          const Ui = ui.getBoundingClientRect(),
            ei = ri.gameBridge.latest("inventory").player.length,
            Ri = [];
          for (const Gi of ui.querySelectorAll(".LazyLoadedItemWrapper")) {
            var Wi, mi, li;
            const {
              top: ui,
              bottom: Ii,
              height: vi
            } = Gi.getBoundingClientRect();
            if (0 === vi || Ii <= Ui.top || ui >= Ui.bottom) continue;
            const Si = Gi.querySelector("[data-inven-idx]");
            if (null === Si) return null;
            const Pi = ri.gameBridge.lookup("itemIcon", null !== (Wi = (0, ki.d)(ii[Number(Si.dataset.invenIdx) - ei])) && void 0 !== Wi ? Wi : ""),
              Di = null !== (mi = null === (li = Si.querySelector(".DrawnBlockIcon")) || void 0 === li ? void 0 : li.style.backgroundImage) && void 0 !== mi ? mi : "";
            "drawnBlock" === Pi.kind ? Ri.push({
              kind: "cube",
              drawn: "" !== Di
            }) : "model" === Pi.kind ? Ri.push({
              kind: "model",
              drawn: "" !== Di && !Di.includes(Pi.url)
            }) : Ri.push({
              kind: "sprite",
              drawn: Ni(Pi.url)
            })
          }
          return Ri
        }(ii.creativeItemIds());
        Ri ||= null !== Gi;
        const Ii = ei.see(Gi, li);
        null !== Ii ? (0, mi.m)("frame", Ii) : (Ri || li < Vi) && requestAnimationFrame(Wi)
      };
      Wi()
    }
    let Ki = !1;
    var ci = Ui(44204);
    const oi = 1e4;

    function Fi(ii) {
      return Math.round(ii).toString()
    }

    function xi(ii, ui) {
      return ii < 0 ? "not yet" : ii < ui ? "before the join" : `+${((ii-ui)/1e3).toFixed(1)} s`
    }
    let ai = !1,
      Ai = null;

    function Mi(ii, ui, Ui) {
      (0, mi.m)("frame", function(ii, ui, Ui, ei, Ri) {
        const Wi = Ui.textureMs - ui.textureMs,
          mi = Ui.rasterMs - ui.rasterMs,
          li = Ui.encodeMs - ui.encodeMs,
          Gi = Ui.modelMs - ui.modelMs,
          Ii = Ui.pageDraws - ui.pageDraws,
          vi = Ui.modelPageDraws - ui.modelPageDraws;
        return `icons ${ii} (${xi(Ri,ei)}): page ${Ii+vi} drawn (models ${vi}), ${Fi(Wi+mi+li+Gi)} ms main thread (textures ${Fi(Wi)}, raster ${Fi(mi)}, encode ${Fi(li)}, models ${Fi(Gi)}), longest piece ${Fi(Ui.maxMs)} ms; worker ${Ui.workerDraws-ui.workerDraws} drawn, asked ${xi(Ui.workerAskedMs,ei)}, started ${xi(Ui.workerStartedMs,ei)}`
      }(ii, ui, (0, ci.e)(), Ui, performance.now()))
    }
    var bi = Ui(13321),
      Ji = Ui(42307);
    const wi = 250,
      Bi = 40,
      Li = 240,
      Ci = "ChatInput";
    let iu = !1;

    function uu(ii) {
      let ui = 0;
      return Ui => {
        ui >= ii || (ui++, (0, mi.m)("frame", `${Ui}${ui===ii?" (last of these lines)":""}`))
      }
    }

    function Uu() {
      if (iu) return;
      iu = !0;
      const ii = uu(Bi),
        ui = uu(Bi),
        Ui = uu(Li);
      let ei = 0,
        Ri = !1,
        mi = 0,
        li = 0,
        Gi = 0,
        Ii = 0,
        vi = null;

      function Si() {
        null !== vi && (clearTimeout(vi), vi = null), 0 !== Gi && (Ui(`chat keys ${Gi} in ${(0,Wi.e)(performance.now()-Ii)} ms from ${(0,Wi.e)(Ii)} ms`), Gi = 0, li++)
      }

      function Pi() {
        let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        ei = performance.now(), Ri = !1, mi = 0, li = 0, ii(`chat ${ui?"already open":"opened"} at ${(0,Wi.e)(ei)} ms`)
      }(0, Ji.g)((() => {
        (0, Ji.b)() ? Pi(): function() {
          Si();
          const ii = performance.now();
          ui(`chat closed (${Ri?"sent":"not sent"}) at ${(0,Wi.e)(ii)} ms: open ${(0,Wi.e)(ii-ei)} ms, ${mi} keys in ${li} batches`)
        }()
      })), (0, Ji.h)((() => {
        (0, Ji.b)() && (Ri = !0)
      })), document.addEventListener("input", (ii => {
        (0, Ji.b)() && ii.target instanceof HTMLElement && ii.target.classList.contains(Ci) && (mi++, 0 === Gi && (Ii = performance.now(), vi = setTimeout(Si, wi)), Gi++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Ji.b)() && Pi(!0)
    }
    var eu = Ui(55520),
      Ru = Ui(54322);
    class Wu {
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
        }, this.lastMs = 0, this.hidden = new eu.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(ii) {
        this.source = ii
      }
      start(ii) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = ii
      }
      take(ii) {
        var ui;
        const Ui = [];
        if (!0 === (null === (ui = this.source) || void 0 === ui ? void 0 : ui.call(this, this.now)) && (ei = this.now, Ri = this.before, ei.chunksReceived !== Ri.chunksReceived || ei.chunksCancelled !== Ri.chunksCancelled || ei.chunksStored !== Ri.chunksStored || ei.jobsSent !== Ri.jobsSent || ei.jobsDone !== Ri.jobsDone || ei.jobsInFlight !== Ri.jobsInFlight || ei.workersLive !== Ri.workersLive || ei.workersRetired !== Ri.workersRetired)) {
          Ui.push(function(ii, ui) {
            const Ui = [`chunks +${(0,Ru.d)(ii.chunksReceived,ui.chunksReceived)} got`, `+${(0,Ru.d)(ii.chunksCancelled,ui.chunksCancelled)} cancelled`];
            ii.chunksStored >= 0 && Ui.push(`${ii.chunksStored} stored`);
            const ei = `jobs +${(0,Ru.d)(ii.jobsSent,ui.jobsSent)} sent, +${(0,Ru.d)(ii.jobsDone,ui.jobsDone)} done, ${ii.jobsInFlight} in flight`;
            return `${Ui.join(", ")}; ${ei}; workers ${ii.workersLive} live, ${ii.workersRetired} retired`
          }(this.now, this.before));
          const ii = this.before;
          this.before = this.now, this.now = ii
        }
        var ei, Ri;
        const Wi = this.hidden.totals(ii),
          mi = Wi.changes - this.hiddenBefore.changes,
          li = Wi.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((mi > 0 || li > 0) && (Ui.push((0, eu.h)({
            changes: mi,
            hiddenMs: li
          })), this.hiddenBefore = Wi), 0 === Ui.length) return null;
        const Gi = `load ${Math.round((ii-this.lastMs)/1e3)}s: ${Ui.join("; ")}`;
        return this.lastMs = ii, Gi
      }
    }
    class mu {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ii, ui, Ui) {
        this.count++, "paced" === ii ? this.paced++ : "skipped" === ii && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = ui, this.longestAhead = Ui)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ii = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ii} other, longest ${this.longest} in ${(0,Wi.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const lu = 2e4,
      Gu = 5e3,
      Iu = 6e4,
      vu = 250,
      Su = 10,
      Pu = 6e4,
      Du = 8192;

    function Zu(ii) {
      return ii.mainMs = 0, ii.renderMs = 0, ii.ticks = 0, ii.tickMs = 0, ii.rafs = 0, ii.pendingBefore = -1, ii.pendingMax = -1, ii.pendingAfter = -1, ii
    }

    function Xu() {
      return Zu({})
    }
    class Qu {
      constructor() {
        this.intervals = new Float64Array(Du), this.totals = Xu(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new mu, this.shown = 0, this.dropped = 0
      }
      reset() {
        Zu(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function zu() {
      var ii, ui;
      const Ui = Ii.h.stack();
      return [null !== (ii = null === (ui = (0, li.i)(Ui)) || void 0 === ui ? void 0 : ui.toLowerCase()) && void 0 !== ii ? ii : null, (0, Gi.w)(Ui)].filter((ii => null !== ii)).join("+") || "none"
    }
    class Yu {
      constructor() {
        this.longTasks = new gi, this.loafScripts = function(ii, ui) {
          const Ui = new Ti({
            openMenus: ui,
            log: ii => {
              (0, mi.m)("frame", ii)
            },
            drain: () => {
              ii.drain()
            }
          });
          return "loaf" !== ii.kind || (ii.listen((ii => {
            Ui.onEntry(ii)
          })), Pi.h.subscribe("gameJoined", (() => {
            Ui.joined(performance.now())
          })), Pi.h.subscribe("gamePlayable", (() => {
            Ui.playable(performance.now())
          })), (0, mi.B)((() => {
            Ui.hide()
          })), Ui.lateStart(performance.now())), Ui
        }(this.longTasks, zu), this.summary = new Qu, this.current = Xu(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Su, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Wu, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ii, ui, Ui, Ri, Wi, mi) => {
          this.ahead = ii.headerWord(ei._.Pacing) & ei.tb.AheadMask, this.frame(ui, Ui, Ri, Wi, ii.headerWord(ei._.RenderUs) / 1e3, ii.headerWord(ei._.TicksRun), mi, ii.headerWord(ei._.RenderPending))
        }, this.wasmPeekPaced = ii => {
          const ui = performance.now();
          this.frame(ui, ui, "paced", ii, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ii, ui, Ui) => {
          this.frame(ii, ui, "drawn", Ui, ui - ii, 0, 0, -1)
        }, this.jsTick = ii => {
          this.current.mainMs += ii, this.current.ticks++, this.current.tickMs += ii
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ii = performance.now();
          let ui = 0;
          for (const Ui of this.waiting) {
            if (Ui.dueMs > ii) {
              this.waiting[ui++] = Ui;
              continue
            }
            const ei = [`long frame ${(0,Wi.e)(Ui.intervalMs)} ms ending at ${(0,Wi.e)(Ui.endMs)} ms: main ${(0,Wi.e)(Ui.mainMs)} (render ${(0,Wi.e)(Ui.renderMs)}, ${Ui.ticks} ticks ${(0,Wi.e)(Ui.tickMs)}), outside ${(0,Wi.e)(Ui.intervalMs-Ui.mainMs)}`, `${Ui.rafs} rafs`];
            Ui.pendingBefore >= 0 && ei.push(`pending ${Ui.pendingBefore} -> ${Ui.pendingAfter} (max ${Ui.pendingMax})`), ei.push(this.longTasks.describe(Ui.endMs - Ui.intervalMs, Ui.endMs)), (0, mi.m)("frame", ei.join("; "))
          }
          this.waiting.length = ui, ui > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ii))
        }, this.flush = () => {
          this.flushTimer = null;
          const ii = performance.now(),
            ui = Math.round((ii - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ii, this.scheduleFlush();
          if (this.logSummary(ui) || this.inGameSinceFlush) {
            const ui = this.loadLine.take(ii);
            null !== ui && (0, mi.m)("frame", ui)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ii, ui) {
        var Ui;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, mi.m)("frame", `start: ${ii} client, ${ui}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Ui=this.longTasks.kind)&&void 0!==Ui?Ui:"n/a"}; a summary each ${lu/1e3} s in game (${Gu/1e3} s for the first ${Iu/1e3} s), outliers over ${vu} ms`)
      }
      setLoadCounts(ii) {
        this.loadLine.setSource(ii)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const ii = performance.now() - this.startedMs < Iu;
        this.flushTimer = setTimeout(this.flush, ii ? Gu : lu)
      }
      frame(ii, ui, Ui, ei, Wi, mi, li, Gi) {
        if (!ei) return this.restart(), void(this.lastPending = Gi);
        const Ii = this.current;
        (0, Ri.d)(Ui) ? (this.lastDrawnStartMs >= 0 && (Ii.pendingAfter = this.lastPending, this.closeInterval(ii - this.lastDrawnStartMs, ii)), this.lastDrawnStartMs = ii, Zu(Ii).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Ui, ui - this.lastDrawnStartMs, this.ahead), Ii.mainMs += ui - ii, Ii.renderMs += Wi, Ii.ticks += mi, Ii.tickMs += li, Ii.pendingMax = Math.max(Ii.pendingMax, Gi), this.lastPending = Gi, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Gi)
      }
      closeInterval(ii, ui) {
        const Ui = this.summary,
          ei = this.current;
        Ui.frames < Du && (Ui.intervals[Ui.frames] = ii), Ui.frames++, Ui.maxMs = Math.max(Ui.maxMs, ii), (0, bi.u)(ii);
        const Ri = Ui.totals;
        Ri.mainMs += ei.mainMs, Ri.renderMs += ei.renderMs, Ri.ticks += ei.ticks, Ri.tickMs += ei.tickMs, Ri.rafs += ei.rafs, ii > 50 && Ui.slow++, ii > vu && this.outlier(ii, ui)
      }
      outlier(ii, ui) {
        const Ui = Math.floor((ui - this.lastRefillMs) / Pu);
        Ui > 0 && (this.tokens = Math.min(Su, this.tokens + Ui), this.lastRefillMs += Ui * Pu), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: ui,
          intervalMs: ii,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ii) {
        const ui = this.summary,
          Ui = ui.totals;
        if (0 === ui.frames) return ui.undrawn.count > 0 && (0, mi.m)("frame", `${ii}s: no frames drawn, ${ui.undrawn.describe()}; pending max ${Ui.pendingMax}`), ui.undrawn.count > 0;
        const ei = ui.intervals.subarray(0, Math.min(ui.frames, Du)).sort(),
          Ri = [`${ui.frames} frames, median ${(0,Wi.e)((0,Wi.g)(ei,.5))} p95 ${(0,Wi.e)((0,Wi.g)(ei,.95))} max ${(0,Wi.e)(ui.maxMs)} ms, ${ui.slow} over 50, ${ui.shown+ui.dropped} over ${vu}`, `${Ui.rafs} rafs, ${ui.undrawn.describe()}`, `main ${(0,Wi.e)(Ui.mainMs)} ms (render ${(0,Wi.e)(Ui.renderMs)}, ${Ui.ticks} ticks ${(0,Wi.e)(Ui.tickMs)})`];
        return Ui.pendingMax >= 0 && Ri.push(`pending max ${Ui.pendingMax}`), this.ahead >= 0 && Ri.push(`${this.ahead} frames ahead`), Ri.push(`outliers ${ui.shown} logged, ${ui.dropped} dropped`), this.loafScripts.dropped > 0 && Ri.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, mi.m)("frame", `${ii}s: ${Ri.join("; ")}`), !0
      }
    }
    let du = null;

    function su(ii, ui) {
      return du ??= new Yu, (0, bi.D)(ui.split(",", 1)[0]), ai || (ai = !0, Pi.h.subscribe("gameJoined", (() => {
          null !== Ai && (clearTimeout(Ai), Ai = null)
        })), Pi.h.subscribe("gamePlayable", (() => {
          const ii = (0, ci.i)();
          null !== ii ? (Mi("at playable", ii.atJoin, ii.joinedMs), Ai = setTimeout((() => {
            Ai = null, Mi(oi / 1e3 + " s after playable", ii.atJoin, ii.joinedMs)
          }), oi)) : (0, mi.m)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (Ki) return;
          Ki = !0;
          let ii = 0,
            ui = !1;
          Pi.h.subscribe("appManagerUpdated|menuStack", (ei => {
            const Ri = "inventory" === (0, Gi.w)(ei);
            if (Ri && !ui) {
              const ei = ++ii,
                Ri = performance.now();
              Promise.resolve().then((() => Ui(39328))).then((Ui => {
                yi(Ui, Ri, (() => ui && ii === ei))
              }))
            }
            ui = Ri
          }))
        }(), (0, bi.G)(), Uu(), du.start(ii, ui), du
    }
  },
  13321: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => di,
      B: () => Zi,
      D: () => ni,
      G: () => Di,
      d: () => Qi,
      g: () => Xi,
      i: () => si,
      m: () => Ni,
      n: () => zi,
      p: () => Hi,
      r: () => fi,
      u: () => qi,
      x: () => Yi
    });
    var ei = Ui(31),
      Ri = Ui(13329),
      Wi = Ui(13335),
      mi = Ui(1653);
    const li = 40;
    let Gi = !1,
      Ii = null,
      vi = null,
      Si = 0;

    function Pi() {
      let ii = 0;
      return ui => {
        ii >= li || (ii++, (0, mi.m)("frame", `${ui} at ${(0,Wi.e)(performance.now())} ms${ii===li?" (last of these lines)":""}`))
      }
    }

    function Di() {
      if (Si = 0, Gi) return;
      Gi = !0, document.hidden && (Ii = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Ii = performance.now(), vi = null) : vi = performance.now()
      }));
      const ii = Pi();
      ei.h.subscribe("cameraZoomSet", (ui => {
        0 === Si && ui > 0 ? ii(`zoom left first person (to ${ui.toFixed(1)})`) : Si > 0 && 0 === ui && ii("zoom back to first person"), Si = ui
      }));
      const ui = Pi(),
        Ui = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Ri, Wi] of Object.entries(Ui)) ei.h.subscribe(Ri, (() => {
        ui(`emote wheel asked for (${Wi})`)
      }))
    }

    function Zi(ii, ui, Ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `${ii} prewarm ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
    }

    function Xi(ii, ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `chat effect prewarm scope ${ii}, worn in the room: [${ui.join(", ")}], at ${(0,Wi.e)(performance.now())} ms`)
    }

    function Qi(ii, ui, Ui) {
      if ((0, mi.q)("frame")) {
        const ei = "menu" === Ui ? "for the menu's tiles" : "for a player present";
        (0, mi.m)("frame", `chat effect prewarm drew ${ii} ${ei} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
      }
    }

    function zi(ii, ui, Ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel drawn closed (opacity ${Ui}) ${ii} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
    }

    function Yi(ii, ui, Ui) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm ${ii} ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
    }

    function di(ii) {
      (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm off (${ii}), at ${(0,Wi.e)(performance.now())} ms`)
    }

    function si() {
      (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Wi.e)(performance.now())} ms`)
    }
    const Oi = 1e3,
      ti = 5e3,
      Ti = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function qi(ii) {
      var ui;
      Ti.watching && (Ti.frames++, Ti.longestMs = Math.max(Ti.longestMs, ii), null !== (ui = ki) && void 0 !== ui && ui.tailOver && Ei())
    }
    let gi = "unknown",
      ri = null,
      ki = null,
      ji = 0;

    function ni(ii) {
      gi = ii
    }

    function Vi(ii) {
      return ii.join(",")
    }

    function Hi(ii, ui) {
      ri = {
        atMs: performance.now(),
        by: ii,
        slots: Vi(ui)
      }
    }

    function Ei() {
      var ii;
      const ui = ki;
      if (null === ui) return;
      ki = null, null !== ui.timer && clearTimeout(ui.timer);
      const {
        longestMs: Ui,
        frames: ei
      } = Ti;
      Ti.watching = !1;
      const Ri = performance.now(),
        Gi = null !== (ii = ui.closedMs) && void 0 !== ii ? ii : Ri,
        Ii = `to ${Math.round(Ri-Gi)} ms after its close ${Math.round(Gi-ui.openedMs)} ms in`,
        vi = 0 === ei ? "no drawn frames counted" : `longest frame ${(0,Wi.e)(Ui)} ms of ${ei}`;
      ji++, (0, mi.m)("frame", `${ui.text}; ${vi} ${Ii}${ji===li?" (last of these lines)":""}`)
    }

    function fi(ii, ui, Ui) {
      if (null !== ki && null === ki.closedMs) return;
      if (Ei(), !(0, mi.q)("frame") || ji >= li) return;
      const ei = performance.now(),
        Gi = (0, Ri.d)(),
        Si = [`emote wheel opened (${ii}) at ${(0,Wi.e)(ei)} ms`];
      null === ri ? Si.push("never drawn before", null === Gi ? "no render loss" : "a render loss before") : Si.push(`last drawn ${Math.round(ei-ri.atMs)} ms before (${ri.by})`, ri.slots === Vi(ui) ? "slots same" : "slots changed", null !== Gi && Gi >= ri.atMs ? "a render loss since" : "no render loss since"), Si.push(Ui ? "face drawn afresh" : "face same", function(ii) {
        return null === Ii ? "page not hidden since the frame topic started" : null === vi ? `page hidden ${Math.round(ii-Ii)} ms before, not shown since` : `page last hidden ${Math.round(ii-Ii)} ms before (for ${Math.round(vi-Ii)} ms)`
      }(ei), `backend ${gi}`), ki = {
        openedMs: ei,
        closedMs: null,
        tailOver: !1,
        text: Si.join(", "),
        timer: null
      }, Ti.longestMs = 0, Ti.frames = 0, Ti.watching = !0
    }

    function Ni(ii) {
      Hi("open", ii);
      const ui = ki;
      null !== ui && null === ui.closedMs && (ui.closedMs = performance.now(), ui.timer = setTimeout((() => {
        ui.tailOver = !0, ui.timer = setTimeout(Ei, ti)
      }), Oi))
    }
  },
  7901: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Pi,
      i: () => Ii,
      k: () => Di
    });
    var ei = Ui(7205),
      Ri = Ui(1347);
    const Wi = 300,
      mi = 2e3,
      li = 500,
      Gi = 40;

    function Ii(ii) {
      const ui = ii.findLast((ii => "dialog" !== ii.kind));
      return void 0 === ui ? null : (0, Ri.v)(ui)
    }

    function vi(ii) {
      const ui = (null !== ii && void 0 !== ii ? ii : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Gi);
      return "" === ui ? "-" : ui
    }

    function Si(ii) {
      return ii ? "1" : "0"
    }

    function Pi(ii) {
      const ui = new Map;
      let Ui = 0,
        ei = ii.everythingMenu(),
        Ri = ii.inGameMenu(),
        Gi = "inventory" === Ri && ii.chestOpen(),
        Ii = null,
        Pi = !1;
      const Di = ei => {
        ii.defer((() => {
          (ui => {
            if (!Pi) {
              if (Ui === Wi) return Pi = !0, void ii.log(`menu line cap reached: ${Wi} lines logged this page load`);
              Ui++, ii.log(ui)
            }
          })(`${ei} ${function(ii,ui){const Ui=[...ii].filter((ii=>{let[,Ui]=ii;return ui-Ui<=mi})).sort(((ii,ui)=>ui[1]-ii[1])).map((ii=>{let[Ui,ei]=ii;return`
            $ {
              Ui
            }: $ {
              Math.max(0, Math.round(ui - ei))
            }
            `}));return Ui.length>0?`
            recent = $ {
              Ui.join(",")
            }
            `:"via=programmatic"}(ui,ii.now())} ${(()=>{const ui=ii.page();return`locked=${Si(ui.locked)} hidden=${Si(ui.hidden)} focus=${Si(ui.focused)}`})()}`)
        }))
      };
      return {
        signal: Ui => {
          ui.set(Ui, ii.now())
        },
        everythingMenuChanged: ii => {
          const ui = ei;
          ei = ii, null === ui && null !== ii ? Di(`menu open name=${vi(ii)}`) : null !== ui && null === ii && Di(`menu close name=${vi(ui)}`)
        },
        inGameMenuChanged: ui => {
          const Ui = Ri;
          if (Ri = ui, "inventory" === ui) return void(Gi = ii.chestOpen() || null !== Ii && ii.now() - Ii <= li);
          const ei = "inventory" === Ui && (Gi || ii.chestOpen());
          Gi = !1, ei && Di(`chest close to=${vi(ui)} menu=${vi(ii.everythingMenu())} alive=${Si(ii.alive())}`)
        },
        chestToggled: Ui => {
          if (!Ui) return void ui.set("serverClose", ii.now());
          Ii = ii.now();
          Di(`chest open again=${Si("inventory"===Ri)}`)
        }
      }
    }

    function Di(ii) {
      return "Escape" === ii.key ? "escape" : (0, ei.f)(ii.target) ? null : "Tab" === ii.key ? "tab" : "key"
    }
  },
  55520: (ii, ui, Ui) => {
    function ei(ii) {
      return `hidden ${ii.changes} changes, ${Math.round(ii.hiddenMs)} ms`
    }
    Ui.d(ui, {
      d: () => Ri,
      h: () => ei
    });
    class Ri {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ii) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ii : this.hiddenSinceMs >= 0 && (this.hiddenMs += ii - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ii) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ii - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  13329: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      f: () => Ri
    });
    let ei = null;

    function Ri() {
      ei = performance.now()
    }

    function Wi() {
      return ei
    }
  },
  44259: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => ei
    });
    const ei = "bloxd-wasm-joined",
      Ri = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);