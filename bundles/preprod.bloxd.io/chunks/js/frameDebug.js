export const id = 44;
export const ids = [44];
export const modules = {
  66047: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      EXTRA_LINES_JOINS: () => wb,
      FIRST_SUMMARIES_FOR_MS: () => tb,
      FIRST_SUMMARY_MS: () => Hb,
      FrameDebugLog: () => Lb,
      JOIN_EXTRA_LINES: () => mb,
      OUTLIER_BURST: () => Xb,
      OUTLIER_MS: () => fb,
      OUTLIER_REFILL_MS: () => Kb,
      SUMMARY_MS: () => Tb,
      startFrameDebug: () => db
    });
    var xh = Bh(8393),
      Vh = Bh(8387),
      kh = Bh(13590),
      Oh = Bh(2275),
      vh = Bh(8170),
      Zh = Bh(1342),
      Rh = Bh(1334),
      nh = Bh(1673),
      oh = Bh(1668),
      Wh = Bh(23),
      Th = Bh(44775);
    class Hh {
      constructor(hh) {
        this.log = hh, this.unread = new Set
      }
      freeze(hh, bh) {
        for (const Vh of function(hh, bh) {
            const Bh = (0, nh.g)(hh),
              xh = [`loaf split: render start ${hh.renderStart>0?`${Math.round(hh.renderStart-hh.startTime)} ms`:"none"}, first UI event ${null===Bh?"none":`${Bh} ms`}, scripts (start ms type)`];
            for (const Vh of (0, nh.q)(hh, bh, 40)) {
              const hh = `${xh[xh.length-1]}, ${Vh}`;
              hh.length <= 340 ? xh[xh.length - 1] = hh : xh.push(`loaf split: ${Vh}`)
            }
            return xh
          }(hh, bh)) this.log(Vh);
        const Bh = `loaf press (frame at ${Math.round(hh.startTime)} ms)`,
          xh = new nh.d(hh, (hh => {
            this.unread.delete(xh), hh.slice(0, 6).forEach((hh => {
              this.log(`${Bh}: ${hh}`)
            })), 0 === hh.length ? this.log(`${Bh}: none reported yet`) : hh.length > 6 && this.log(`${Bh}: ${hh.length-6} more`)
          }));
        this.unread.add(xh)
      }
      hide() {
        for (const hh of this.unread) hh.read()
      }
    }
    const th = 9e4;

    function fh(hh) {
      requestAnimationFrame((() => {
        setTimeout(hh, 0)
      }))
    }

    function Xh(hh) {
      return performance.getEntriesByName(hh, "mark").map((hh => hh.startTime))
    }

    function Kh(hh) {
      return function(hh) {
        if (hh.length <= 70) return hh;
        const bh = Math.floor(33.5);
        return `${hh.slice(0,bh)}...${hh.slice(hh.length-(67-bh))}`
      }(hh.replace(/^https?:\/\//, ""))
    }

    function mh(hh) {
      return {
        source: (0, oh.n)(hh.sourceURL, 1 / 0),
        invoker: (0, oh.k)(hh.invoker, hh.invokerType, 1 / 0)
      }
    }

    function wh(hh) {
      const {
        source: bh,
        invoker: Bh
      } = mh(hh), xh = [hh.invokerType || "-"];
      Bh !== bh && xh.push(Kh(Bh)), xh.push(`src ${""===bh?"-":Kh(bh)}`), hh.sourceCharPosition >= 0 && xh.push(`@${hh.sourceCharPosition}`);
      const Vh = (0, oh.i)(hh.sourceFunctionName).slice(0, 70);
      return "" !== Vh && xh.push(`fn ${Vh}`), xh.join(" ")
    }

    function lh(hh) {
      const {
        source: bh,
        invoker: Bh
      } = mh(hh);
      return [hh.invokerType, Bh, bh, hh.sourceFunctionName, hh.sourceCharPosition].join("\n")
    }

    function Ch(hh, bh) {
      const Bh = bh.startTime + bh.duration;
      return Bh > hh.joinMs && Bh <= hh.untilMs && (null === hh.endedAtMs || bh.startTime <= hh.endedAtMs)
    }
    class ih {
      constructor(hh) {
        var bh, Bh;
        this.deps = hh, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const hh = this.window;
          if (null === hh) return;
          hh.endedAtMs = performance.now();
          const bh = () => {
            this.window === hh && this.close()
          };
          hh.timer = setTimeout(bh, 15e3), this.afterNextFrame(bh)
        }, this.marks = null !== (bh = hh.marks) && void 0 !== bh ? bh : Xh, this.afterNextFrame = null !== (Bh = hh.afterNextFrame) && void 0 !== Bh ? Bh : fh, this.freezes = new Hh(hh.log)
      }
      onEntry(hh) {
        const bh = hh.startTime + hh.duration,
          Bh = this.window,
          xh = this.cutWindow,
          Vh = this.loggedWindow;
        if (null !== xh && Ch(xh, hh) ? this.addToWindow(xh, hh) : null !== Bh && Ch(Bh, hh) ? this.addToWindow(Bh, hh) : null !== Vh && Ch(Vh, hh) && Vh.lateFrames < 3 && (Vh.lateFrames++, this.logLateFrame(Vh, hh)), Math.max(hh.blockingDuration, (0, oh.m)(hh)) < 1e3) return;
        const kh = this.marks(Th.f)[0];
        void 0 === kh || bh <= kh || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(hh)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(hh) {
        var bh;
        const Bh = null !== (bh = this.marks(Th.f).at(-1)) && void 0 !== bh ? bh : hh;
        if (Bh === this.lastOpenedJoinMs) return;
        const xh = this.window;
        this.open(Bh, hh, !1), null !== xh && (clearTimeout(xh.timer), xh.untilMs = Bh, this.cutWindow = xh, this.deps.drain(), this.cutWindow = null, this.logWindow(xh, "cut by join"))
      }
      playable(hh) {
        const bh = this.window;
        if (null === bh || null !== bh.firstView || null !== bh.endedAtMs) return;
        const Bh = this.marks(Th.e).at(-1);
        this.setFirstView(bh, void 0 !== Bh && Bh > bh.joinMs ? {
          atMs: Bh,
          anchor: "mark"
        } : {
          atMs: hh,
          anchor: "playable event"
        }, hh)
      }
      lateStart(hh) {
        const bh = this.marks(Th.f).at(-1);
        if (void 0 === bh || bh === this.lastOpenedJoinMs || hh - bh >= th) return;
        const Bh = this.open(bh, hh, !0),
          xh = this.marks(Th.e).at(-1);
        void 0 !== xh && xh > bh && this.setFirstView(Bh, {
          atMs: xh,
          anchor: "mark"
        }, hh)
      }
      hide() {
        const hh = this.window;
        null === hh || hh.hiddenLogged || (hh.hiddenLogged = !0, this.deps.drain(), this.logWindow(hh, "so far, tab hidden")), this.freezes.hide()
      }
      open(hh, bh, Bh) {
        this.lastOpenedJoinMs = hh;
        const xh = {
          joinMs: hh,
          lateStart: Bh,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, hh + th - bh)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = xh, xh
      }
      setFirstView(hh, bh, Bh) {
        hh.firstView = bh, clearTimeout(hh.timer);
        const xh = Math.min(bh.atMs + 2e4, hh.joinMs + th);
        hh.timer = setTimeout(this.timedOut, Math.max(0, xh - Bh))
      }
      addToWindow(hh, bh) {
        hh.frames++, hh.durationMs += bh.duration, hh.blockingMs += bh.blockingDuration, hh.scriptMs += (0, oh.m)(bh);
        for (const Bh of bh.scripts) {
          const bh = lh(Bh),
            xh = hh.keys.get(bh);
          void 0 !== xh ? (xh.ms += Bh.duration, xh.count++) : hh.keys.size < 64 ? hh.keys.set(bh, {
            ms: Bh.duration,
            count: 1,
            names: wh(Bh)
          }) : hh.otherMs += Bh.duration
        }
      }
      close() {
        this.deps.drain();
        const hh = this.window;
        null !== hh && (this.window = null, clearTimeout(hh.timer), this.logWindow(hh, null), this.loggedWindow = hh)
      }
      logLateFrame(hh, bh) {
        this.deps.log(`join late frame (window from ${Math.round(hh.joinMs)} ms): ${Math.round(bh.duration)} ms at ${Math.round(bh.startTime)} ms, blocking ${Math.round(bh.blockingDuration)}, script ${Math.round((0,oh.m)(bh))}`);
        const Bh = (0, nh.m)(bh.scripts)[0];
        void 0 !== Bh && this.deps.log(`join late s1 ${Math.round(Bh.duration)} ms ${wh(Bh)}`)
      }
      logWindow(hh, bh) {
        var Bh;
        const xh = null !== (Bh = hh.endedAtMs) && void 0 !== Bh ? Bh : performance.now(),
          Vh = [null === hh.firstView ? "no first view yet" : `first view +${((hh.firstView.atMs-hh.joinMs)/1e3).toFixed(1)} s (${hh.firstView.anchor})`, `window ${((xh-hh.joinMs)/1e3).toFixed(1)} s`, `${hh.frames} frames ${Math.round(hh.durationMs)} ms, blocking ${Math.round(hh.blockingMs)}, script ${Math.round(hh.scriptMs)}`, `keys ${hh.keys.size} (other ${Math.round(hh.otherMs)} ms)`];
        null !== bh && Vh.push(bh), this.deps.log(`join loafs${hh.lateStart?" (late start)":""}: ${Vh.join(", ")}`);
        [...hh.keys.values()].sort(((hh, bh) => bh.ms - hh.ms)).slice(0, 5).forEach(((hh, bh) => {
          this.deps.log(`join s${bh+1} ${Math.round(hh.ms)} ms x${hh.count} ${hh.names}`)
        }))
      }
      logLongFrame(hh) {
        const bh = hh.startTime + hh.duration,
          Bh = hh.renderStart > 0 ? bh - hh.renderStart : 0,
          xh = hh.styleAndLayoutStart > 0 ? bh - hh.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(hh.duration)} ms at ${Math.round(hh.startTime)} ms: blocking ${Math.round(hh.blockingDuration)}, script ${Math.round((0,oh.m)(hh))}, render ${Math.round(Bh)}, style/layout ${Math.round(xh)}, ${hh.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, nh.m)(hh.scripts).slice(0, 3).forEach(((hh, bh) => {
          this.deps.log(`loaf s${bh+1} ${Math.round(hh.duration)} ms forced ${Math.round(hh.forcedStyleAndLayoutDuration)} ${wh(hh)}`)
        })), (0, nh.i)(hh) && this.freezes.freeze(hh, 3)
      }
    }
    var Yh = Bh(1681);
    class Qh {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = hh => {
          var bh;
          const Bh = hh;
          this.add(Bh.startTime, Bh.duration, Bh.blockingDuration, (0, oh.m)(Bh)), null === (bh = this.listener) || void 0 === bh || bh.call(this, Bh)
        }, this.onLongTask = hh => {
          this.add(hh.startTime, hh.duration, 0, 0)
        }, this.loafObserver = (0, Yh.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Yh.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(hh) {
        this.listener = hh
      }
      drain() {
        var hh;
        null === (hh = this.loafObserver) || void 0 === hh || hh.takeRecords().forEach(this.onLongFrame)
      }
      add(hh, bh, Bh, xh) {
        this.entries.set([hh, bh, Bh, xh], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(hh, bh) {
        if (null === this.kind) return "long tasks n/a";
        let Bh = 0,
          xh = 0,
          Vh = 0,
          kh = 0;
        for (let vh = 0; vh < this.size; vh++) {
          const Oh = 4 * vh,
            Zh = this.entries[Oh] + this.entries[Oh + 1];
          Zh > hh && Zh <= bh + 2 && (Bh++, xh += this.entries[Oh + 1], Vh += this.entries[Oh + 2], kh += this.entries[Oh + 3])
        }
        const Oh = "loaf" === this.kind && Bh > 0 ? ` (blocking ${Vh.toFixed(0)}, script ${kh.toFixed(0)})` : "";
        return `${Bh} ${this.kind} ${xh.toFixed(0)} ms${Oh}`
      }
    }
    var Lh = Bh(2639),
      ph = Bh(6797),
      dh = Bh(2811);
    const Ih = ["cube", "model", "sprite"],
      Jh = 5e3;

    function Sh(hh) {
      return Ih.map((bh => {
        const Bh = hh.filter((hh => hh.kind === bh)).length;
        return `${bh} ${Bh}`
      })).join(", ")
    }
    class ah {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(hh, bh) {
        if (null === hh || 0 === hh.length) return null;
        this.icons = hh;
        for (const xh of Ih) {
          const Bh = hh.filter((hh => hh.kind === xh));
          Bh.every((hh => {
            let {
              drawn: bh
            } = hh;
            return bh
          })) ? Bh.length > 0 && !this.doneMs.has(xh) && this.doneMs.set(xh, bh) : this.doneMs.delete(xh)
        }
        if (this.blank().length > 0) return null;
        const Bh = [...this.doneMs].map((hh => {
          let [bh, Bh] = hh;
          return `${bh} ${Math.round(Bh)} ms`
        }));
        return `creative list open to all ${hh.length} visible icons drawn: ${Math.round(bh)} ms (${Sh(hh)}; last ${Bh.join(", ")})`
      }
      closed(hh) {
        const bh = this.blank();
        return 0 === bh.length ? null : `creative list closed after ${Math.round(hh)} ms, ${bh.length} of ${this.icons.length} visible icons not drawn (${Sh(bh)})`
      }
      blank() {
        return this.icons.filter((hh => {
          let {
            drawn: bh
          } = hh;
          return !bh
        }))
      }
    }
    const Nh = new Map;

    function gh(hh) {
      if (void 0 === Nh.get(hh)) {
        Nh.set(hh, hh.startsWith("data:"));
        const bh = new Image,
          Bh = () => {
            Nh.set(hh, !0)
          };
        bh.onload = Bh, bh.onerror = Bh, bh.src = hh
      }
      return !0 === Nh.get(hh)
    }

    function Fh(hh, bh, Bh) {
      const xh = new ah;
      let Vh = !1;
      const kh = () => {
        const vh = performance.now() - bh;
        if (!Bh()) {
          const hh = xh.closed(vh);
          return void(null !== hh && (0, Oh.h)("frame", hh))
        }
        const Zh = function(hh) {
          const bh = document.querySelector(".CreativeItemSlots");
          if (null === bh || !(0, dh.c)(bh)) return null;
          const Bh = bh.getBoundingClientRect(),
            xh = Lh.gameBridge.latest("inventory").player.length,
            Vh = [];
          for (const Zh of bh.querySelectorAll(".LazyLoadedItemWrapper")) {
            var kh, Oh, vh;
            const {
              top: bh,
              bottom: Rh,
              height: nh
            } = Zh.getBoundingClientRect();
            if (0 === nh || Rh <= Bh.top || bh >= Bh.bottom) continue;
            const oh = Zh.querySelector("[data-inven-idx]");
            if (null === oh) return null;
            const Wh = Lh.gameBridge.lookup("itemIcon", null !== (kh = (0, ph.d)(hh[Number(oh.dataset.invenIdx) - xh])) && void 0 !== kh ? kh : ""),
              Th = null !== (Oh = null === (vh = oh.querySelector(".DrawnBlockIcon")) || void 0 === vh ? void 0 : vh.style.backgroundImage) && void 0 !== Oh ? Oh : "";
            "drawnBlock" === Wh.kind ? Vh.push({
              kind: "cube",
              drawn: "" !== Th
            }) : "model" === Wh.kind ? Vh.push({
              kind: "model",
              drawn: "" !== Th && !Th.includes(Wh.url)
            }) : Vh.push({
              kind: "sprite",
              drawn: gh(Wh.url)
            })
          }
          return Vh
        }(hh.creativeItemIds());
        Vh ||= null !== Zh;
        const Rh = xh.see(Zh, vh);
        null !== Rh ? (0, Oh.h)("frame", Rh) : (Vh || vh < Jh) && requestAnimationFrame(kh)
      };
      kh()
    }
    let sh = !1;
    var qh = Bh(44703);
    const zh = 1e4;

    function ch(hh) {
      return Math.round(hh).toString()
    }

    function Dh(hh, bh) {
      return hh < 0 ? "not yet" : hh < bh ? "before the join" : `+${((hh-bh)/1e3).toFixed(1)} s`
    }
    let jh = !1,
      eh = null;

    function Gh(hh, bh, Bh) {
      (0, Oh.h)("frame", function(hh, bh, Bh, xh, Vh) {
        const kh = Bh.textureMs - bh.textureMs,
          Oh = Bh.rasterMs - bh.rasterMs,
          vh = Bh.encodeMs - bh.encodeMs,
          Zh = Bh.modelMs - bh.modelMs,
          Rh = Bh.pageDraws - bh.pageDraws,
          nh = Bh.modelPageDraws - bh.modelPageDraws;
        return `icons ${hh} (${Dh(Vh,xh)}): page ${Rh+nh} drawn (models ${nh}), ${ch(kh+Oh+vh+Zh)} ms main thread (textures ${ch(kh)}, raster ${ch(Oh)}, encode ${ch(vh)}, models ${ch(Zh)}), longest piece ${ch(Bh.maxMs)} ms; worker ${Bh.workerDraws-bh.workerDraws} drawn, asked ${Dh(Bh.workerAskedMs,xh)}, started ${Dh(Bh.workerStartedMs,xh)}`
      }(hh, bh, (0, qh.b)(), Bh, performance.now()))
    }
    var yh = Bh(13577),
      Ph = Bh(42804);
    const rh = 250,
      Uh = 40,
      Ah = 240,
      Mh = "ChatInput";
    let Eh = !1;

    function uh(hh) {
      let bh = 0;
      return Bh => {
        bh >= hh || (bh++, (0, Oh.h)("frame", `${Bh}${bh===hh?" (last of these lines)":""}`))
      }
    }

    function hb() {
      if (Eh) return;
      Eh = !0;
      const hh = uh(Uh),
        bh = uh(Uh),
        Bh = uh(Ah);
      let xh = 0,
        Vh = !1,
        Oh = 0,
        vh = 0,
        Zh = 0,
        Rh = 0,
        nh = null;

      function oh() {
        null !== nh && (clearTimeout(nh), nh = null), 0 !== Zh && (Bh(`chat keys ${Zh} in ${(0,kh.b)(performance.now()-Rh)} ms from ${(0,kh.b)(Rh)} ms`), Zh = 0, vh++)
      }

      function Wh() {
        let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        xh = performance.now(), Vh = !1, Oh = 0, vh = 0, hh(`chat ${bh?"already open":"opened"} at ${(0,kh.b)(xh)} ms`)
      }(0, Ph.j)((() => {
        (0, Ph.c)() ? Wh(): function() {
          oh();
          const hh = performance.now();
          bh(`chat closed (${Vh?"sent":"not sent"}) at ${(0,kh.b)(hh)} ms: open ${(0,kh.b)(hh-xh)} ms, ${Oh} keys in ${vh} batches`)
        }()
      })), (0, Ph.n)((() => {
        (0, Ph.c)() && (Vh = !0)
      })), document.addEventListener("input", (hh => {
        (0, Ph.c)() && hh.target instanceof HTMLElement && hh.target.classList.contains(Mh) && (Oh++, 0 === Zh && (Rh = performance.now(), nh = setTimeout(oh, rh)), Zh++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Ph.c)() && Wh(!0)
    }
    var bb = Bh(44696),
      Bb = Bh(54815);
    class xb {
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
        }, this.lastMs = 0, this.hidden = new bb.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(hh) {
        this.source = hh
      }
      start(hh) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = hh
      }
      take(hh) {
        var bh;
        const Bh = [];
        if (!0 === (null === (bh = this.source) || void 0 === bh ? void 0 : bh.call(this, this.now)) && (xh = this.now, Vh = this.before, xh.chunksReceived !== Vh.chunksReceived || xh.chunksCancelled !== Vh.chunksCancelled || xh.chunksStored !== Vh.chunksStored || xh.jobsSent !== Vh.jobsSent || xh.jobsDone !== Vh.jobsDone || xh.jobsInFlight !== Vh.jobsInFlight || xh.workersLive !== Vh.workersLive || xh.workersRetired !== Vh.workersRetired)) {
          Bh.push(function(hh, bh) {
            const Bh = [`chunks +${(0,Bb.c)(hh.chunksReceived,bh.chunksReceived)} got`, `+${(0,Bb.c)(hh.chunksCancelled,bh.chunksCancelled)} cancelled`];
            hh.chunksStored >= 0 && Bh.push(`${hh.chunksStored} stored`);
            const xh = `jobs +${(0,Bb.c)(hh.jobsSent,bh.jobsSent)} sent, +${(0,Bb.c)(hh.jobsDone,bh.jobsDone)} done, ${hh.jobsInFlight} in flight`;
            return `${Bh.join(", ")}; ${xh}; workers ${hh.workersLive} live, ${hh.workersRetired} retired`
          }(this.now, this.before));
          const hh = this.before;
          this.before = this.now, this.now = hh
        }
        var xh, Vh;
        const kh = this.hidden.totals(hh),
          Oh = kh.changes - this.hiddenBefore.changes,
          vh = kh.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Oh > 0 || vh > 0) && (Bh.push((0, bb.i)({
            changes: Oh,
            hiddenMs: vh
          })), this.hiddenBefore = kh), 0 === Bh.length) return null;
        const Zh = `load ${Math.round((hh-this.lastMs)/1e3)}s: ${Bh.join("; ")}`;
        return this.lastMs = hh, Zh
      }
    }
    class Vb {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(hh, bh, Bh) {
        this.count++, "paced" === hh ? this.paced++ : "skipped" === hh && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = bh, this.longestAhead = Bh)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const hh = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${hh} other, longest ${this.longest} in ${(0,kh.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const kb = 4294967295,
      Ob = 6e4;

    function vb(hh) {
      return hh.total = -1, hh.images = -1, hh.largest = -1, hh.growth = -1, hh
    }

    function Zb(hh) {
      return hh >= 0 ? Math.ceil(hh / 1024) : "n/a"
    }

    function Rb(hh, bh, Bh) {
      null === bh ? (0, Oh.h)("frame", hh) : hh.length + 2 + bh.length <= 360 ? (0, Oh.h)("frame", `${hh}; ${bh}`) : ((0, Oh.h)("frame", hh), (0, Oh.h)("frame", `${Bh}: ${bh}`))
    }

    function nb(hh) {
      return `uploaded ${hh.opened.total} bytes, frame before ${bh=hh.before.total,bh>=0?bh:"n/a"}`;
      var bh
    }

    function ob(hh) {
      const {
        opened: bh,
        before: Bh
      } = hh, xh = hh.join > 0 ? `${Math.round(hh.sinceJoinMs)} ms into join ${hh.join}` : "join n/a";
      return `KiB images ${Zb(bh.images)}+${Zb(Bh.images)}, largest ${Zb(Math.max(bh.largest,Bh.largest))}, growth ${Zb(bh.growth)}+${Zb(Bh.growth)}, after ${Zb(hh.after)}; ${xh}`
    }
    class Wb {
      constructor() {
        this.current = vb({}), this.before = vb({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        return this.endJoin(hh), this.join++, this.joinedMs = bh, this.missedMs = hh - bh, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(hh) {
        return this.join > 0 && hh - this.joinedMs < Ob
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = hh - this.joinedMs;
        if (this.joinOpen && !(bh && Bh < Ob) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const hh = this.missedMs > 0 ? `, its first ${(0,kh.b)(this.missedMs/1e3)} s not counted` : "";
          (0, Oh.h)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,kh.b)(Math.min(Bh,Ob)/1e3)} s${hh}`)
        }
      }
      drawn(hh) {
        const bh = this.current;
        this.current = vb(this.before), this.before = hh ? bh : vb(bh), hh || (this.pause = null)
      }
      frame(hh, bh, Bh, Vh) {
        const kh = null === hh ? kb : hh.headerWord(xh.Z.UploadBytes);
        if (null === hh || kh === kb) return;
        if (this.joinOpen && this.inJoinWindow(bh) && (this.joinBytes = Math.max(this.joinBytes, 0) + kh, Bh && this.joinFrames++), !Vh) return;
        const Oh = this.current;
        Oh.total = Math.max(Oh.total, 0) + kh, Oh.images = Math.max(Oh.images, 0) + hh.headerWord(xh.Z.UploadImageBytes), Oh.largest = Math.max(Oh.largest, hh.headerWord(xh.Z.UploadLargestImage)), Oh.growth = Math.max(Oh.growth, 0) + hh.headerWord(xh.Z.GrowthCopyBytes), null !== this.pause && (this.pause.after = Oh.total)
      }
      closed(hh, bh) {
        this.pause = null;
        const {
          current: Bh,
          before: xh
        } = this;
        if (hh >= 2e3 || Bh.total < 0 || xh.total < 0 || !this.inJoinWindow(bh)) return;
        const Vh = (Bh.total + xh.total) / 1048576;
        this.sizes[Vh < .5 ? 0 : Vh <= 2 ? 1 : Vh <= 4 ? 2 : Vh <= 8 ? 3 : 4]++
      }
      longFrame(hh, bh) {
        if (!this.counted()) return null;
        const Bh = Math.max(0, bh - hh - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: Bh
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: hh
        } = this, bh = hh.some((hh => hh > 0)) ? `upload MiB .5/2/4/8: ${hh.join("/")}` : null;
        return hh.fill(0), bh
      }
    }
    const Tb = 2e4,
      Hb = 5e3,
      tb = 6e4,
      fb = 250,
      Xb = 10,
      Kb = 6e4,
      mb = 40,
      wb = 2,
      lb = 8192;

    function Cb(hh) {
      return hh.mainMs = 0, hh.renderMs = 0, hh.ticks = 0, hh.tickMs = 0, hh.rafs = 0, hh.pendingBefore = -1, hh.pendingMax = -1, hh.pendingAfter = -1, hh
    }

    function ib() {
      return Cb({})
    }
    class Yb {
      constructor() {
        this.intervals = new Float64Array(lb), this.totals = ib(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Vb, this.shown = 0, this.dropped = 0
      }
      reset() {
        Cb(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Qb() {
      var hh, bh;
      const Bh = Rh.f.stack();
      return [null !== (hh = null === (bh = (0, vh.g)(Bh)) || void 0 === bh ? void 0 : bh.toLowerCase()) && void 0 !== hh ? hh : null, (0, Zh.w)(Bh)].filter((hh => null !== hh)).join("+") || "none"
    }
    class Lb {
      constructor() {
        this.longTasks = new Qh, this.loafScripts = function(hh, bh) {
          const Bh = new ih({
            openMenus: bh,
            log: hh => {
              (0, Oh.h)("frame", hh)
            },
            drain: () => {
              hh.drain()
            }
          });
          return "loaf" !== hh.kind || (hh.listen((hh => {
            Bh.onEntry(hh)
          })), Wh.i.subscribe("gameJoined", (() => {
            Bh.joined(performance.now())
          })), Wh.i.subscribe("gamePlayable", (() => {
            Bh.playable(performance.now())
          })), (0, Oh.y)((() => {
            Bh.hide()
          })), Bh.lateStart(performance.now())), Bh
        }(this.longTasks, Qb), this.summary = new Yb, this.current = ib(), this.uploads = new Wb, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Xb, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new xb, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (hh, bh, Bh, Vh, kh, Oh) => {
          this.ahead = hh.headerWord(xh.Z.Pacing) & xh.tb.AheadMask, this.frame(bh, Bh, Vh, kh, hh.headerWord(xh.Z.RenderUs) / 1e3, hh.headerWord(xh.Z.TicksRun), Oh, hh.headerWord(xh.Z.RenderPending), hh)
        }, this.wasmPeekPaced = hh => {
          const bh = performance.now();
          this.frame(bh, bh, "paced", hh, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (hh, bh, Bh) => {
          this.frame(hh, bh, "drawn", Bh, bh - hh, 0, 0, -1)
        }, this.jsTick = hh => {
          this.current.mainMs += hh, this.current.ticks++, this.current.tickMs += hh
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const hh = performance.now();
          let bh = 0;
          for (const Bh of this.waiting) {
            if (Bh.dueMs > hh) {
              this.waiting[bh++] = Bh;
              continue
            }
            const xh = [`long frame ${(0,kh.b)(Bh.intervalMs)} ms ending at ${(0,kh.b)(Bh.endMs)} ms: main ${(0,kh.b)(Bh.mainMs)} (render ${(0,kh.b)(Bh.renderMs)}, ${Bh.ticks} ticks ${(0,kh.b)(Bh.tickMs)}), outside ${(0,kh.b)(Bh.intervalMs-Bh.mainMs)}`, `${Bh.rafs} rafs`];
            Bh.pendingBefore >= 0 && xh.push(`pending ${Bh.pendingBefore} -> ${Bh.pendingAfter} (max ${Bh.pendingMax})`), xh.push(this.longTasks.describe(Bh.endMs - Bh.intervalMs, Bh.endMs)), null !== Bh.uploads && xh.push(nb(Bh.uploads)), Rb(xh.join("; "), Bh.uploads && ob(Bh.uploads), `long frame ending at ${(0,kh.b)(Bh.endMs)} ms`)
          }
          this.waiting.length = bh, bh > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - hh))
        }, this.flush = () => {
          this.flushTimer = null;
          const hh = performance.now(),
            bh = Math.round((hh - this.lastFlushMs) / 1e3);
          this.lastFlushMs = hh, this.scheduleFlush();
          if (this.logSummary(bh) || this.inGameSinceFlush) {
            const bh = this.loadLine.take(hh);
            null !== bh && (0, Oh.h)("frame", bh)
          }
          this.uploads.endJoin(hh, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(hh, bh) {
        var Bh;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Oh.h)("frame", `start: ${hh} client, ${bh}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Bh=this.longTasks.kind)&&void 0!==Bh?Bh:"n/a"}; a summary each ${Tb/1e3} s in game (${Hb/1e3} s for the first ${tb/1e3} s), outliers over ${fb} ms`)
      }
      setLoadCounts(hh) {
        this.loadLine.setSource(hh)
      }
      joined() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), hh && (this.joinLines = this.uploads.joined(this.startedMs, bh) <= wb ? mb : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const hh = performance.now() - this.startedMs < tb;
        this.flushTimer = setTimeout(this.flush, hh ? Hb : Tb)
      }
      frame(hh, bh, Bh, xh, kh, Oh, vh, Zh) {
        let Rh = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const nh = (0, Vh.d)(Bh);
        if (!xh) return this.uploads.frame(Rh, hh, nh, !1), this.restart(), void(this.lastPending = Zh);
        const oh = this.current;
        if (nh) {
          const bh = this.lastDrawnStartMs >= 0;
          bh && (oh.pendingAfter = this.lastPending, this.closeInterval(hh - this.lastDrawnStartMs, hh)), this.lastDrawnStartMs = hh, Cb(oh).pendingBefore = this.lastPending, this.uploads.drawn(bh), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Bh, bh - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(Rh, hh, nh, !0), oh.mainMs += bh - hh, oh.renderMs += kh, oh.ticks += Oh, oh.tickMs += vh, oh.pendingMax = Math.max(oh.pendingMax, Zh), this.lastPending = Zh, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Zh)
      }
      closeInterval(hh, bh) {
        const Bh = this.summary,
          xh = this.current;
        Bh.frames < lb && (Bh.intervals[Bh.frames] = hh), Bh.frames++, Bh.maxMs = Math.max(Bh.maxMs, hh), (0, yh.p)(hh), this.uploads.closed(hh, bh);
        const Vh = Bh.totals;
        Vh.mainMs += xh.mainMs, Vh.renderMs += xh.renderMs, Vh.ticks += xh.ticks, Vh.tickMs += xh.tickMs, Vh.rafs += xh.rafs, hh > 50 && Bh.slow++, hh > fb && this.outlier(hh, bh)
      }
      outlier(hh, bh) {
        const Bh = Math.floor((bh - this.lastRefillMs) / Kb);
        if (Bh > 0 && (this.tokens = Math.min(Xb, this.tokens + Bh), this.lastRefillMs += Bh * Kb), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(bh))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: bh,
          intervalMs: hh,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(hh, bh)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(hh) {
        const bh = this.summary,
          Bh = bh.totals;
        if (0 === bh.frames) return bh.undrawn.count > 0 && (0, Oh.h)("frame", `${hh}s: no frames drawn, ${bh.undrawn.describe()}; pending max ${Bh.pendingMax}`), bh.undrawn.count > 0;
        const xh = bh.intervals.subarray(0, Math.min(bh.frames, lb)).sort(),
          Vh = [`${bh.frames} frames, median ${(0,kh.b)((0,kh.d)(xh,.5))} p95 ${(0,kh.b)((0,kh.d)(xh,.95))} max ${(0,kh.b)(bh.maxMs)} ms, ${bh.slow} over 50, ${bh.shown+bh.dropped} over ${fb}`, `${Bh.rafs} rafs, ${bh.undrawn.describe()}`, `main ${(0,kh.b)(Bh.mainMs)} ms (render ${(0,kh.b)(Bh.renderMs)}, ${Bh.ticks} ticks ${(0,kh.b)(Bh.tickMs)})`];
        return Bh.pendingMax >= 0 && Vh.push(`pending max ${Bh.pendingMax}`), this.ahead >= 0 && Vh.push(`${this.ahead} frames ahead`), Vh.push(`outliers ${bh.shown} logged, ${bh.dropped} dropped`), this.loafScripts.dropped > 0 && Vh.push(`loaf lines dropped ${this.loafScripts.dropped}`), Rb(`${hh}s: ${Vh.join("; ")}`, this.uploads.takeSizes(), `${hh}s`), !0
      }
    }
    let pb = null;

    function db(hh, bh) {
      return pb ??= new Lb, (0, yh.G)(bh.split(",", 1)[0]), jh || (jh = !0, Wh.i.subscribe("gameJoined", (() => {
          null !== eh && (clearTimeout(eh), eh = null)
        })), Wh.i.subscribe("gamePlayable", (() => {
          const hh = (0, qh.c)();
          null !== hh ? (Gh("at playable", hh.atJoin, hh.joinedMs), eh = setTimeout((() => {
            eh = null, Gh(zh / 1e3 + " s after playable", hh.atJoin, hh.joinedMs)
          }), zh)) : (0, Oh.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (sh) return;
          sh = !0;
          let hh = 0,
            bh = !1;
          Wh.i.subscribe("appManagerUpdated|menuStack", (xh => {
            const Vh = "inventory" === (0, Zh.w)(xh);
            if (Vh && !bh) {
              const xh = ++hh,
                Vh = performance.now();
              Promise.resolve().then((() => Bh(39790))).then((Bh => {
                Fh(Bh, Vh, (() => bh && hh === xh))
              }))
            }
            bh = Vh
          }))
        }(), (0, yh.J)(), hb(), pb.start(hh, bh), pb
    }
  },
  8170: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      g: () => Rh,
      h: () => Th
    });
    var xh = Bh(7411),
      Vh = Bh(1342);
    const kh = 300,
      Oh = 2e3,
      vh = 500,
      Zh = 40;

    function Rh(hh) {
      const bh = hh.findLast((hh => "dialog" !== hh.kind));
      return void 0 === bh ? null : (0, Vh.s)(bh)
    }

    function nh(hh) {
      const bh = (null !== hh && void 0 !== hh ? hh : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Zh);
      return "" === bh ? "-" : bh
    }

    function oh(hh) {
      return hh ? "1" : "0"
    }

    function Wh(hh) {
      const bh = new Map;
      let Bh = 0,
        xh = hh.everythingMenu(),
        Vh = hh.inGameMenu(),
        Zh = "inventory" === Vh && hh.chestOpen(),
        Rh = null,
        Wh = !1;
      const Th = xh => {
        hh.defer((() => {
          (bh => {
            if (!Wh) {
              if (Bh === kh) return Wh = !0, void hh.log(`menu line cap reached: ${kh} lines logged this page load`);
              Bh++, hh.log(bh)
            }
          })(`${xh} ${function(hh,bh){const Bh=[...hh].filter((hh=>{let[,Bh]=hh;return bh-Bh<=Oh})).sort(((hh,bh)=>bh[1]-hh[1])).map((hh=>{let[Bh,xh]=hh;return`
            $ {
              Bh
            }: $ {
              Math.max(0, Math.round(bh - xh))
            }
            `}));return Bh.length>0?`
            recent = $ {
              Bh.join(",")
            }
            `:"via=programmatic"}(bh,hh.now())} ${(()=>{const bh=hh.page();return`locked=${oh(bh.locked)} hidden=${oh(bh.hidden)} focus=${oh(bh.focused)}`})()}`)
        }))
      };
      return {
        signal: Bh => {
          bh.set(Bh, hh.now())
        },
        everythingMenuChanged: hh => {
          const bh = xh;
          xh = hh, null === bh && null !== hh ? Th(`menu open name=${nh(hh)}`) : null !== bh && null === hh && Th(`menu close name=${nh(bh)}`)
        },
        inGameMenuChanged: bh => {
          const Bh = Vh;
          if (Vh = bh, "inventory" === bh) return void(Zh = hh.chestOpen() || null !== Rh && hh.now() - Rh <= vh);
          const xh = "inventory" === Bh && (Zh || hh.chestOpen());
          Zh = !1, xh && Th(`chest close to=${nh(bh)} menu=${nh(hh.everythingMenu())} alive=${oh(hh.alive())}`)
        },
        chestToggled: Bh => {
          if (!Bh) return void bh.set("serverClose", hh.now());
          Rh = hh.now();
          Th(`chest open again=${oh("inventory"===Vh)}`)
        }
      }
    }

    function Th(hh) {
      return "Escape" === hh.key ? "escape" : (0, xh.i)(hh.target) ? null : "Tab" === hh.key ? "tab" : "key"
    }
  },
  44775: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      f: () => xh
    });
    const xh = "bloxd-wasm-joined",
      Vh = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);