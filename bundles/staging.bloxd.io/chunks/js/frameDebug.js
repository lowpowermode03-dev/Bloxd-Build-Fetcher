export const id = 44;
export const ids = [44];
export const modules = {
  13234: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(rt * tt.length))]
    }

    function St(tt) {
      return tt.toFixed(1)
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    })
  },
  65201: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      FIRST_SUMMARIES_FOR_MS: () => Yr,
      FIRST_SUMMARY_MS: () => Lr,
      FrameDebugLog: () => fr,
      OUTLIER_BURST: () => dr,
      OUTLIER_MS: () => Dr,
      OUTLIER_REFILL_MS: () => xr,
      SUMMARY_MS: () => gr,
      startFrameDebug: () => Zr
    });
    var kt = Bt(8095),
      St = Bt(8083),
      Nt = Bt(13234),
      gt = Bt(1652),
      Lt = Bt(7857),
      Yt = Bt(1326),
      Dt = Bt(1316),
      dt = Bt(1671),
      xt = Bt(1664),
      nt = Bt(19),
      Ut = Bt(44335);
    class Mt {
      constructor(tt) {
        this.log = tt, this.unread = new Set
      }
      freeze(tt, rt) {
        for (const St of function(tt, rt) {
            const Bt = (0, dt.g)(tt),
              kt = [`loaf split: render start ${tt.renderStart>0?`${Math.round(tt.renderStart-tt.startTime)} ms`:"none"}, first UI event ${null===Bt?"none":`${Bt} ms`}, scripts (start ms type)`];
            for (const St of (0, dt.n)(tt, rt, 40)) {
              const tt = `${kt[kt.length-1]}, ${St}`;
              tt.length <= 340 ? kt[kt.length - 1] = tt : kt.push(`loaf split: ${St}`)
            }
            return kt
          }(tt, rt)) this.log(St);
        const Bt = `loaf press (frame at ${Math.round(tt.startTime)} ms)`,
          kt = new dt.d(tt, (tt => {
            this.unread.delete(kt), tt.slice(0, 6).forEach((tt => {
              this.log(`${Bt}: ${tt}`)
            })), 0 === tt.length ? this.log(`${Bt}: none reported yet`) : tt.length > 6 && this.log(`${Bt}: ${tt.length-6} more`)
          }));
        this.unread.add(kt)
      }
      hide() {
        for (const tt of this.unread) tt.read()
      }
    }
    const it = 9e4;

    function Wt(tt) {
      requestAnimationFrame((() => {
        setTimeout(tt, 0)
      }))
    }

    function ft(tt) {
      return performance.getEntriesByName(tt, "mark").map((tt => tt.startTime))
    }

    function Kt(tt) {
      return function(tt) {
        if (tt.length <= 70) return tt;
        const rt = Math.floor(33.5);
        return `${tt.slice(0,rt)}...${tt.slice(tt.length-(67-rt))}`
      }(tt.replace(/^https?:\/\//, ""))
    }

    function Zt(tt) {
      return {
        source: (0, xt.q)(tt.sourceURL, 1 / 0),
        invoker: (0, xt.k)(tt.invoker, tt.invokerType, 1 / 0)
      }
    }

    function Xt(tt) {
      const {
        source: rt,
        invoker: Bt
      } = Zt(tt), kt = [tt.invokerType || "-"];
      Bt !== rt && kt.push(Kt(Bt)), kt.push(`src ${""===rt?"-":Kt(rt)}`), tt.sourceCharPosition >= 0 && kt.push(`@${tt.sourceCharPosition}`);
      const St = (0, xt.j)(tt.sourceFunctionName).slice(0, 70);
      return "" !== St && kt.push(`fn ${St}`), kt.join(" ")
    }

    function Qt(tt) {
      const {
        source: rt,
        invoker: Bt
      } = Zt(tt);
      return [tt.invokerType, Bt, rt, tt.sourceFunctionName, tt.sourceCharPosition].join("\n")
    }

    function wt(tt, rt) {
      const Bt = rt.startTime + rt.duration;
      return Bt > tt.joinMs && Bt <= tt.untilMs && (null === tt.endedAtMs || rt.startTime <= tt.endedAtMs)
    }
    class ht {
      constructor(tt) {
        var rt, Bt;
        this.deps = tt, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const tt = this.window;
          if (null === tt) return;
          tt.endedAtMs = performance.now();
          const rt = () => {
            this.window === tt && this.close()
          };
          tt.timer = setTimeout(rt, 15e3), this.afterNextFrame(rt)
        }, this.marks = null !== (rt = tt.marks) && void 0 !== rt ? rt : ft, this.afterNextFrame = null !== (Bt = tt.afterNextFrame) && void 0 !== Bt ? Bt : Wt, this.freezes = new Mt(tt.log)
      }
      onEntry(tt) {
        const rt = tt.startTime + tt.duration,
          Bt = this.window,
          kt = this.cutWindow,
          St = this.loggedWindow;
        if (null !== kt && wt(kt, tt) ? this.addToWindow(kt, tt) : null !== Bt && wt(Bt, tt) ? this.addToWindow(Bt, tt) : null !== St && wt(St, tt) && St.lateFrames < 3 && (St.lateFrames++, this.logLateFrame(St, tt)), Math.max(tt.blockingDuration, (0, xt.o)(tt)) < 1e3) return;
        const Nt = this.marks(Ut.h)[0];
        void 0 === Nt || rt <= Nt || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(tt)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(tt) {
        var rt;
        const Bt = null !== (rt = this.marks(Ut.h).at(-1)) && void 0 !== rt ? rt : tt;
        if (Bt === this.lastOpenedJoinMs) return;
        const kt = this.window;
        this.open(Bt, tt, !1), null !== kt && (clearTimeout(kt.timer), kt.untilMs = Bt, this.cutWindow = kt, this.deps.drain(), this.cutWindow = null, this.logWindow(kt, "cut by join"))
      }
      playable(tt) {
        const rt = this.window;
        if (null === rt || null !== rt.firstView || null !== rt.endedAtMs) return;
        const Bt = this.marks(Ut.e).at(-1);
        this.setFirstView(rt, void 0 !== Bt && Bt > rt.joinMs ? {
          atMs: Bt,
          anchor: "mark"
        } : {
          atMs: tt,
          anchor: "playable event"
        }, tt)
      }
      lateStart(tt) {
        const rt = this.marks(Ut.h).at(-1);
        if (void 0 === rt || rt === this.lastOpenedJoinMs || tt - rt >= it) return;
        const Bt = this.open(rt, tt, !0),
          kt = this.marks(Ut.e).at(-1);
        void 0 !== kt && kt > rt && this.setFirstView(Bt, {
          atMs: kt,
          anchor: "mark"
        }, tt)
      }
      hide() {
        const tt = this.window;
        null === tt || tt.hiddenLogged || (tt.hiddenLogged = !0, this.deps.drain(), this.logWindow(tt, "so far, tab hidden")), this.freezes.hide()
      }
      open(tt, rt, Bt) {
        this.lastOpenedJoinMs = tt;
        const kt = {
          joinMs: tt,
          lateStart: Bt,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, tt + it - rt)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = kt, kt
      }
      setFirstView(tt, rt, Bt) {
        tt.firstView = rt, clearTimeout(tt.timer);
        const kt = Math.min(rt.atMs + 2e4, tt.joinMs + it);
        tt.timer = setTimeout(this.timedOut, Math.max(0, kt - Bt))
      }
      addToWindow(tt, rt) {
        tt.frames++, tt.durationMs += rt.duration, tt.blockingMs += rt.blockingDuration, tt.scriptMs += (0, xt.o)(rt);
        for (const Bt of rt.scripts) {
          const rt = Qt(Bt),
            kt = tt.keys.get(rt);
          void 0 !== kt ? (kt.ms += Bt.duration, kt.count++) : tt.keys.size < 64 ? tt.keys.set(rt, {
            ms: Bt.duration,
            count: 1,
            names: Xt(Bt)
          }) : tt.otherMs += Bt.duration
        }
      }
      close() {
        this.deps.drain();
        const tt = this.window;
        null !== tt && (this.window = null, clearTimeout(tt.timer), this.logWindow(tt, null), this.loggedWindow = tt)
      }
      logLateFrame(tt, rt) {
        this.deps.log(`join late frame (window from ${Math.round(tt.joinMs)} ms): ${Math.round(rt.duration)} ms at ${Math.round(rt.startTime)} ms, blocking ${Math.round(rt.blockingDuration)}, script ${Math.round((0,xt.o)(rt))}`);
        const Bt = (0, dt.l)(rt.scripts)[0];
        void 0 !== Bt && this.deps.log(`join late s1 ${Math.round(Bt.duration)} ms ${Xt(Bt)}`)
      }
      logWindow(tt, rt) {
        var Bt;
        const kt = null !== (Bt = tt.endedAtMs) && void 0 !== Bt ? Bt : performance.now(),
          St = [null === tt.firstView ? "no first view yet" : `first view +${((tt.firstView.atMs-tt.joinMs)/1e3).toFixed(1)} s (${tt.firstView.anchor})`, `window ${((kt-tt.joinMs)/1e3).toFixed(1)} s`, `${tt.frames} frames ${Math.round(tt.durationMs)} ms, blocking ${Math.round(tt.blockingMs)}, script ${Math.round(tt.scriptMs)}`, `keys ${tt.keys.size} (other ${Math.round(tt.otherMs)} ms)`];
        null !== rt && St.push(rt), this.deps.log(`join loafs${tt.lateStart?" (late start)":""}: ${St.join(", ")}`);
        [...tt.keys.values()].sort(((tt, rt) => rt.ms - tt.ms)).slice(0, 5).forEach(((tt, rt) => {
          this.deps.log(`join s${rt+1} ${Math.round(tt.ms)} ms x${tt.count} ${tt.names}`)
        }))
      }
      logLongFrame(tt) {
        const rt = tt.startTime + tt.duration,
          Bt = tt.renderStart > 0 ? rt - tt.renderStart : 0,
          kt = tt.styleAndLayoutStart > 0 ? rt - tt.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(tt.duration)} ms at ${Math.round(tt.startTime)} ms: blocking ${Math.round(tt.blockingDuration)}, script ${Math.round((0,xt.o)(tt))}, render ${Math.round(Bt)}, style/layout ${Math.round(kt)}, ${tt.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, dt.l)(tt.scripts).slice(0, 3).forEach(((tt, rt) => {
          this.deps.log(`loaf s${rt+1} ${Math.round(tt.duration)} ms forced ${Math.round(tt.forcedStyleAndLayoutDuration)} ${Xt(tt)}`)
        })), (0, dt.h)(tt) && this.freezes.freeze(tt, 3)
      }
    }
    var Ot = Bt(1679);
    class jt {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = tt => {
          var rt;
          const Bt = tt;
          this.add(Bt.startTime, Bt.duration, Bt.blockingDuration, (0, xt.o)(Bt)), null === (rt = this.listener) || void 0 === rt || rt.call(this, Bt)
        }, this.onLongTask = tt => {
          this.add(tt.startTime, tt.duration, 0, 0)
        }, this.loafObserver = (0, Ot.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Ot.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(tt) {
        this.listener = tt
      }
      drain() {
        var tt;
        null === (tt = this.loafObserver) || void 0 === tt || tt.takeRecords().forEach(this.onLongFrame)
      }
      add(tt, rt, Bt, kt) {
        this.entries.set([tt, rt, Bt, kt], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(tt, rt) {
        if (null === this.kind) return "long tasks n/a";
        let Bt = 0,
          kt = 0,
          St = 0,
          Nt = 0;
        for (let Lt = 0; Lt < this.size; Lt++) {
          const gt = 4 * Lt,
            Yt = this.entries[gt] + this.entries[gt + 1];
          Yt > tt && Yt <= rt + 2 && (Bt++, kt += this.entries[gt + 1], St += this.entries[gt + 2], Nt += this.entries[gt + 3])
        }
        const gt = "loaf" === this.kind && Bt > 0 ? ` (blocking ${St.toFixed(0)}, script ${Nt.toFixed(0)})` : "";
        return `${Bt} ${this.kind} ${kt.toFixed(0)} ms${gt}`
      }
    }
    var Pt = Bt(2571),
      ct = Bt(6439),
      bt = Bt(2771);
    const mt = ["cube", "model", "sprite"],
      yt = 5e3;

    function Ft(tt) {
      return mt.map((rt => {
        const Bt = tt.filter((tt => tt.kind === rt)).length;
        return `${rt} ${Bt}`
      })).join(", ")
    }
    class pt {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(tt, rt) {
        if (null === tt || 0 === tt.length) return null;
        this.icons = tt;
        for (const kt of mt) {
          const Bt = tt.filter((tt => tt.kind === kt));
          Bt.every((tt => {
            let {
              drawn: rt
            } = tt;
            return rt
          })) ? Bt.length > 0 && !this.doneMs.has(kt) && this.doneMs.set(kt, rt) : this.doneMs.delete(kt)
        }
        if (this.blank().length > 0) return null;
        const Bt = [...this.doneMs].map((tt => {
          let [rt, Bt] = tt;
          return `${rt} ${Math.round(Bt)} ms`
        }));
        return `creative list open to all ${tt.length} visible icons drawn: ${Math.round(rt)} ms (${Ft(tt)}; last ${Bt.join(", ")})`
      }
      closed(tt) {
        const rt = this.blank();
        return 0 === rt.length ? null : `creative list closed after ${Math.round(tt)} ms, ${rt.length} of ${this.icons.length} visible icons not drawn (${Ft(rt)})`
      }
      blank() {
        return this.icons.filter((tt => {
          let {
            drawn: rt
          } = tt;
          return !rt
        }))
      }
    }
    const st = new Map;

    function Ct(tt) {
      if (void 0 === st.get(tt)) {
        st.set(tt, tt.startsWith("data:"));
        const rt = new Image,
          Bt = () => {
            st.set(tt, !0)
          };
        rt.onload = Bt, rt.onerror = Bt, rt.src = tt
      }
      return !0 === st.get(tt)
    }

    function Vt(tt, rt, Bt) {
      const kt = new pt;
      let St = !1;
      const Nt = () => {
        const Lt = performance.now() - rt;
        if (!Bt()) {
          const tt = kt.closed(Lt);
          return void(null !== tt && (0, gt.l)("frame", tt))
        }
        const Yt = function(tt) {
          const rt = document.querySelector(".CreativeItemSlots");
          if (null === rt || !(0, bt.e)(rt)) return null;
          const Bt = rt.getBoundingClientRect(),
            kt = Pt.gameBridge.latest("inventory").player.length,
            St = [];
          for (const Yt of rt.querySelectorAll(".LazyLoadedItemWrapper")) {
            var Nt, gt, Lt;
            const {
              top: rt,
              bottom: Dt,
              height: dt
            } = Yt.getBoundingClientRect();
            if (0 === dt || Dt <= Bt.top || rt >= Bt.bottom) continue;
            const xt = Yt.querySelector("[data-inven-idx]");
            if (null === xt) return null;
            const nt = Pt.gameBridge.lookup("itemIcon", null !== (Nt = (0, ct.d)(tt[Number(xt.dataset.invenIdx) - kt])) && void 0 !== Nt ? Nt : ""),
              Ut = null !== (gt = null === (Lt = xt.querySelector(".DrawnBlockIcon")) || void 0 === Lt ? void 0 : Lt.style.backgroundImage) && void 0 !== gt ? gt : "";
            "drawnBlock" === nt.kind ? St.push({
              kind: "cube",
              drawn: "" !== Ut
            }) : "model" === nt.kind ? St.push({
              kind: "model",
              drawn: "" !== Ut && !Ut.includes(nt.url)
            }) : St.push({
              kind: "sprite",
              drawn: Ct(nt.url)
            })
          }
          return St
        }(tt.creativeItemIds());
        St ||= null !== Yt;
        const Dt = kt.see(Yt, Lt);
        null !== Dt ? (0, gt.l)("frame", Dt) : (St || Lt < yt) && requestAnimationFrame(Nt)
      };
      Nt()
    }
    let Tt = !1;
    var ut = Bt(44270);
    const Jt = 1e4;

    function At(tt) {
      return Math.round(tt).toString()
    }

    function qt(tt, rt) {
      return tt < 0 ? "not yet" : tt < rt ? "before the join" : `+${((tt-rt)/1e3).toFixed(1)} s`
    }
    let zt = !1,
      lt = null;

    function ot(tt, rt, Bt) {
      (0, gt.l)("frame", function(tt, rt, Bt, kt, St) {
        const Nt = Bt.textureMs - rt.textureMs,
          gt = Bt.rasterMs - rt.rasterMs,
          Lt = Bt.encodeMs - rt.encodeMs,
          Yt = Bt.modelMs - rt.modelMs,
          Dt = Bt.pageDraws - rt.pageDraws,
          dt = Bt.modelPageDraws - rt.modelPageDraws;
        return `icons ${tt} (${qt(St,kt)}): page ${Dt+dt} drawn (models ${dt}), ${At(Nt+gt+Lt+Yt)} ms main thread (textures ${At(Nt)}, raster ${At(gt)}, encode ${At(Lt)}, models ${At(Yt)}), longest piece ${At(Bt.maxMs)} ms; worker ${Bt.workerDraws-rt.workerDraws} drawn, asked ${qt(Bt.workerAskedMs,kt)}, started ${qt(Bt.workerStartedMs,kt)}`
      }(tt, rt, (0, ut.b)(), Bt, performance.now()))
    }
    var et = Bt(13220),
      Ht = Bt(42386);
    const vt = 250,
      It = 40,
      Gt = 240,
      Rt = "ChatInput";
    let Et = !1;

    function tr(tt) {
      let rt = 0;
      return Bt => {
        rt >= tt || (rt++, (0, gt.l)("frame", `${Bt}${rt===tt?" (last of these lines)":""}`))
      }
    }

    function rr() {
      if (Et) return;
      Et = !0;
      const tt = tr(It),
        rt = tr(It),
        Bt = tr(Gt);
      let kt = 0,
        St = !1,
        gt = 0,
        Lt = 0,
        Yt = 0,
        Dt = 0,
        dt = null;

      function xt() {
        null !== dt && (clearTimeout(dt), dt = null), 0 !== Yt && (Bt(`chat keys ${Yt} in ${(0,Nt.b)(performance.now()-Dt)} ms from ${(0,Nt.b)(Dt)} ms`), Yt = 0, Lt++)
      }

      function nt() {
        let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        kt = performance.now(), St = !1, gt = 0, Lt = 0, tt(`chat ${rt?"already open":"opened"} at ${(0,Nt.b)(kt)} ms`)
      }(0, Ht.g)((() => {
        (0, Ht.b)() ? nt(): function() {
          xt();
          const tt = performance.now();
          rt(`chat closed (${St?"sent":"not sent"}) at ${(0,Nt.b)(tt)} ms: open ${(0,Nt.b)(tt-kt)} ms, ${gt} keys in ${Lt} batches`)
        }()
      })), (0, Ht.i)((() => {
        (0, Ht.b)() && (St = !0)
      })), document.addEventListener("input", (tt => {
        (0, Ht.b)() && tt.target instanceof HTMLElement && tt.target.classList.contains(Rt) && (gt++, 0 === Yt && (Dt = performance.now(), dt = setTimeout(xt, vt)), Yt++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Ht.b)() && nt(!0)
    }
    var Br = Bt(55397),
      kr = Bt(54172);
    class Sr {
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
        }, this.lastMs = 0, this.hidden = new Br.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(tt) {
        this.source = tt
      }
      start(tt) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = tt
      }
      take(tt) {
        var rt;
        const Bt = [];
        if (!0 === (null === (rt = this.source) || void 0 === rt ? void 0 : rt.call(this, this.now)) && (kt = this.now, St = this.before, kt.chunksReceived !== St.chunksReceived || kt.chunksCancelled !== St.chunksCancelled || kt.chunksStored !== St.chunksStored || kt.jobsSent !== St.jobsSent || kt.jobsDone !== St.jobsDone || kt.jobsInFlight !== St.jobsInFlight || kt.workersLive !== St.workersLive || kt.workersRetired !== St.workersRetired)) {
          Bt.push(function(tt, rt) {
            const Bt = [`chunks +${(0,kr.b)(tt.chunksReceived,rt.chunksReceived)} got`, `+${(0,kr.b)(tt.chunksCancelled,rt.chunksCancelled)} cancelled`];
            tt.chunksStored >= 0 && Bt.push(`${tt.chunksStored} stored`);
            const kt = `jobs +${(0,kr.b)(tt.jobsSent,rt.jobsSent)} sent, +${(0,kr.b)(tt.jobsDone,rt.jobsDone)} done, ${tt.jobsInFlight} in flight`;
            return `${Bt.join(", ")}; ${kt}; workers ${tt.workersLive} live, ${tt.workersRetired} retired`
          }(this.now, this.before));
          const tt = this.before;
          this.before = this.now, this.now = tt
        }
        var kt, St;
        const Nt = this.hidden.totals(tt),
          gt = Nt.changes - this.hiddenBefore.changes,
          Lt = Nt.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((gt > 0 || Lt > 0) && (Bt.push((0, Br.e)({
            changes: gt,
            hiddenMs: Lt
          })), this.hiddenBefore = Nt), 0 === Bt.length) return null;
        const Yt = `load ${Math.round((tt-this.lastMs)/1e3)}s: ${Bt.join("; ")}`;
        return this.lastMs = tt, Yt
      }
    }
    class Nr {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(tt, rt, Bt) {
        this.count++, "paced" === tt ? this.paced++ : "skipped" === tt && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = rt, this.longestAhead = Bt)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const tt = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${tt} other, longest ${this.longest} in ${(0,Nt.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const gr = 2e4,
      Lr = 5e3,
      Yr = 6e4,
      Dr = 250,
      dr = 10,
      xr = 6e4,
      nr = 8192;

    function Ur(tt) {
      return tt.mainMs = 0, tt.renderMs = 0, tt.ticks = 0, tt.tickMs = 0, tt.rafs = 0, tt.pendingBefore = -1, tt.pendingMax = -1, tt.pendingAfter = -1, tt
    }

    function Mr() {
      return Ur({})
    }
    class ir {
      constructor() {
        this.intervals = new Float64Array(nr), this.totals = Mr(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Nr, this.shown = 0, this.dropped = 0
      }
      reset() {
        Ur(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Wr() {
      var tt, rt;
      const Bt = Dt.g.stack();
      return [null !== (tt = null === (rt = (0, Lt.h)(Bt)) || void 0 === rt ? void 0 : rt.toLowerCase()) && void 0 !== tt ? tt : null, (0, Yt.A)(Bt)].filter((tt => null !== tt)).join("+") || "none"
    }
    class fr {
      constructor() {
        this.longTasks = new jt, this.loafScripts = function(tt, rt) {
          const Bt = new ht({
            openMenus: rt,
            log: tt => {
              (0, gt.l)("frame", tt)
            },
            drain: () => {
              tt.drain()
            }
          });
          return "loaf" !== tt.kind || (tt.listen((tt => {
            Bt.onEntry(tt)
          })), nt.g.subscribe("gameJoined", (() => {
            Bt.joined(performance.now())
          })), nt.g.subscribe("gamePlayable", (() => {
            Bt.playable(performance.now())
          })), (0, gt.x)((() => {
            Bt.hide()
          })), Bt.lateStart(performance.now())), Bt
        }(this.longTasks, Wr), this.summary = new ir, this.current = Mr(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = dr, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Sr, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (tt, rt, Bt, St, Nt, gt) => {
          this.ahead = tt.headerWord(kt.Z.Pacing) & kt.xb.AheadMask, this.frame(rt, Bt, St, Nt, tt.headerWord(kt.Z.RenderUs) / 1e3, tt.headerWord(kt.Z.TicksRun), gt, tt.headerWord(kt.Z.RenderPending))
        }, this.wasmPeekPaced = tt => {
          const rt = performance.now();
          this.frame(rt, rt, "paced", tt, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (tt, rt, Bt) => {
          this.frame(tt, rt, "drawn", Bt, rt - tt, 0, 0, -1)
        }, this.jsTick = tt => {
          this.current.mainMs += tt, this.current.ticks++, this.current.tickMs += tt
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const tt = performance.now();
          let rt = 0;
          for (const Bt of this.waiting) {
            if (Bt.dueMs > tt) {
              this.waiting[rt++] = Bt;
              continue
            }
            const kt = [`long frame ${(0,Nt.b)(Bt.intervalMs)} ms ending at ${(0,Nt.b)(Bt.endMs)} ms: main ${(0,Nt.b)(Bt.mainMs)} (render ${(0,Nt.b)(Bt.renderMs)}, ${Bt.ticks} ticks ${(0,Nt.b)(Bt.tickMs)}), outside ${(0,Nt.b)(Bt.intervalMs-Bt.mainMs)}`, `${Bt.rafs} rafs`];
            Bt.pendingBefore >= 0 && kt.push(`pending ${Bt.pendingBefore} -> ${Bt.pendingAfter} (max ${Bt.pendingMax})`), kt.push(this.longTasks.describe(Bt.endMs - Bt.intervalMs, Bt.endMs)), (0, gt.l)("frame", kt.join("; "))
          }
          this.waiting.length = rt, rt > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - tt))
        }, this.flush = () => {
          this.flushTimer = null;
          const tt = performance.now(),
            rt = Math.round((tt - this.lastFlushMs) / 1e3);
          this.lastFlushMs = tt, this.scheduleFlush();
          if (this.logSummary(rt) || this.inGameSinceFlush) {
            const rt = this.loadLine.take(tt);
            null !== rt && (0, gt.l)("frame", rt)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(tt, rt) {
        var Bt;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, gt.l)("frame", `start: ${tt} client, ${rt}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Bt=this.longTasks.kind)&&void 0!==Bt?Bt:"n/a"}; a summary each ${gr/1e3} s in game (${Lr/1e3} s for the first ${Yr/1e3} s), outliers over ${Dr} ms`)
      }
      setLoadCounts(tt) {
        this.loadLine.setSource(tt)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const tt = performance.now() - this.startedMs < Yr;
        this.flushTimer = setTimeout(this.flush, tt ? Lr : gr)
      }
      frame(tt, rt, Bt, kt, Nt, gt, Lt, Yt) {
        if (!kt) return this.restart(), void(this.lastPending = Yt);
        const Dt = this.current;
        (0, St.d)(Bt) ? (this.lastDrawnStartMs >= 0 && (Dt.pendingAfter = this.lastPending, this.closeInterval(tt - this.lastDrawnStartMs, tt)), this.lastDrawnStartMs = tt, Ur(Dt).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Bt, rt - this.lastDrawnStartMs, this.ahead), Dt.mainMs += rt - tt, Dt.renderMs += Nt, Dt.ticks += gt, Dt.tickMs += Lt, Dt.pendingMax = Math.max(Dt.pendingMax, Yt), this.lastPending = Yt, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Yt)
      }
      closeInterval(tt, rt) {
        const Bt = this.summary,
          kt = this.current;
        Bt.frames < nr && (Bt.intervals[Bt.frames] = tt), Bt.frames++, Bt.maxMs = Math.max(Bt.maxMs, tt), (0, et.u)(tt);
        const St = Bt.totals;
        St.mainMs += kt.mainMs, St.renderMs += kt.renderMs, St.ticks += kt.ticks, St.tickMs += kt.tickMs, St.rafs += kt.rafs, tt > 50 && Bt.slow++, tt > Dr && this.outlier(tt, rt)
      }
      outlier(tt, rt) {
        const Bt = Math.floor((rt - this.lastRefillMs) / xr);
        Bt > 0 && (this.tokens = Math.min(dr, this.tokens + Bt), this.lastRefillMs += Bt * xr), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: rt,
          intervalMs: tt,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(tt) {
        const rt = this.summary,
          Bt = rt.totals;
        if (0 === rt.frames) return rt.undrawn.count > 0 && (0, gt.l)("frame", `${tt}s: no frames drawn, ${rt.undrawn.describe()}; pending max ${Bt.pendingMax}`), rt.undrawn.count > 0;
        const kt = rt.intervals.subarray(0, Math.min(rt.frames, nr)).sort(),
          St = [`${rt.frames} frames, median ${(0,Nt.b)((0,Nt.f)(kt,.5))} p95 ${(0,Nt.b)((0,Nt.f)(kt,.95))} max ${(0,Nt.b)(rt.maxMs)} ms, ${rt.slow} over 50, ${rt.shown+rt.dropped} over ${Dr}`, `${Bt.rafs} rafs, ${rt.undrawn.describe()}`, `main ${(0,Nt.b)(Bt.mainMs)} ms (render ${(0,Nt.b)(Bt.renderMs)}, ${Bt.ticks} ticks ${(0,Nt.b)(Bt.tickMs)})`];
        return Bt.pendingMax >= 0 && St.push(`pending max ${Bt.pendingMax}`), this.ahead >= 0 && St.push(`${this.ahead} frames ahead`), St.push(`outliers ${rt.shown} logged, ${rt.dropped} dropped`), this.loafScripts.dropped > 0 && St.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, gt.l)("frame", `${tt}s: ${St.join("; ")}`), !0
      }
    }
    let Kr = null;

    function Zr(tt, rt) {
      return Kr ??= new fr, (0, et.G)(rt.split(",", 1)[0]), zt || (zt = !0, nt.g.subscribe("gameJoined", (() => {
          null !== lt && (clearTimeout(lt), lt = null)
        })), nt.g.subscribe("gamePlayable", (() => {
          const tt = (0, ut.e)();
          null !== tt ? (ot("at playable", tt.atJoin, tt.joinedMs), lt = setTimeout((() => {
            lt = null, ot(Jt / 1e3 + " s after playable", tt.atJoin, tt.joinedMs)
          }), Jt)) : (0, gt.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (Tt) return;
          Tt = !0;
          let tt = 0,
            rt = !1;
          nt.g.subscribe("appManagerUpdated|menuStack", (kt => {
            const St = "inventory" === (0, Yt.A)(kt);
            if (St && !rt) {
              const kt = ++tt,
                St = performance.now();
              Promise.resolve().then((() => Bt(39372))).then((Bt => {
                Vt(Bt, St, (() => rt && tt === kt))
              }))
            }
            rt = St
          }))
        }(), (0, et.K)(), rr(), Kr.start(tt, rt), Kr
    }
  },
  13220: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Mt,
      G: () => mt,
      K: () => Ut,
      e: () => Wt,
      g: () => it,
      h: () => Xt,
      l: () => Ct,
      o: () => ft,
      p: () => Ft,
      t: () => st,
      u: () => Ot,
      y: () => Kt,
      z: () => Zt
    });
    var kt = Bt(19),
      St = Bt(13226),
      Nt = Bt(13234),
      gt = Bt(1652);
    const Lt = 40;
    let Yt = !1,
      Dt = null,
      dt = null,
      xt = 0;

    function nt() {
      let tt = 0;
      return rt => {
        tt >= Lt || (tt++, (0, gt.l)("frame", `${rt} at ${(0,Nt.b)(performance.now())} ms${tt===Lt?" (last of these lines)":""}`))
      }
    }

    function Ut() {
      if (xt = 0, Yt) return;
      Yt = !0, document.hidden && (Dt = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Dt = performance.now(), dt = null) : dt = performance.now()
      }));
      const tt = nt();
      kt.g.subscribe("cameraZoomSet", (rt => {
        0 === xt && rt > 0 ? tt(`zoom left first person (to ${rt.toFixed(1)})`) : xt > 0 && 0 === rt && tt("zoom back to first person"), xt = rt
      }));
      const rt = nt(),
        Bt = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [St, Nt] of Object.entries(Bt)) kt.g.subscribe(St, (() => {
        rt(`emote wheel asked for (${Nt})`)
      }))
    }

    function Mt(tt, rt, Bt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `${tt} prewarm ${rt} after ${Math.round(Bt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
    }

    function it(tt, rt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `chat effect prewarm scope ${tt}, worn in the room: [${rt.join(", ")}], at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Wt(tt, rt, Bt) {
      if ((0, gt.p)("frame")) {
        const kt = "menu" === Bt ? "for the menu's tiles" : "for a player present";
        (0, gt.l)("frame", `chat effect prewarm drew ${tt} ${kt} after ${Math.round(rt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
      }
    }

    function ft(tt, rt, Bt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `emote wheel drawn closed (opacity ${Bt}) ${tt} after ${Math.round(rt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Kt(tt, rt, Bt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `join wait prewarm ${tt} ${rt} after ${Math.round(Bt)} ms, at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Zt(tt) {
      (0, gt.p)("frame") && (0, gt.l)("frame", `join wait prewarm off (${tt}), at ${(0,Nt.b)(performance.now())} ms`)
    }

    function Xt() {
      (0, gt.p)("frame") && (0, gt.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Nt.b)(performance.now())} ms`)
    }
    const Qt = 1e3,
      wt = 5e3,
      ht = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Ot(tt) {
      var rt;
      ht.watching && (ht.frames++, ht.longestMs = Math.max(ht.longestMs, tt), null !== (rt = ct) && void 0 !== rt && rt.tailOver && pt())
    }
    let jt = "unknown",
      Pt = null,
      ct = null,
      bt = 0;

    function mt(tt) {
      jt = tt
    }

    function yt(tt) {
      return tt.join(",")
    }

    function Ft(tt, rt) {
      Pt = {
        atMs: performance.now(),
        by: tt,
        slots: yt(rt)
      }
    }

    function pt() {
      var tt;
      const rt = ct;
      if (null === rt) return;
      ct = null, null !== rt.timer && clearTimeout(rt.timer);
      const {
        longestMs: Bt,
        frames: kt
      } = ht;
      ht.watching = !1;
      const St = performance.now(),
        Yt = null !== (tt = rt.closedMs) && void 0 !== tt ? tt : St,
        Dt = `to ${Math.round(St-Yt)} ms after its close ${Math.round(Yt-rt.openedMs)} ms in`,
        dt = 0 === kt ? "no drawn frames counted" : `longest frame ${(0,Nt.b)(Bt)} ms of ${kt}`;
      bt++, (0, gt.l)("frame", `${rt.text}; ${dt} ${Dt}${bt===Lt?" (last of these lines)":""}`)
    }

    function st(tt, rt, Bt) {
      if (null !== ct && null === ct.closedMs) return;
      if (pt(), !(0, gt.p)("frame") || bt >= Lt) return;
      const kt = performance.now(),
        Yt = (0, St.d)(),
        xt = [`emote wheel opened (${tt}) at ${(0,Nt.b)(kt)} ms`];
      null === Pt ? xt.push("never drawn before", null === Yt ? "no render loss" : "a render loss before") : xt.push(`last drawn ${Math.round(kt-Pt.atMs)} ms before (${Pt.by})`, Pt.slots === yt(rt) ? "slots same" : "slots changed", null !== Yt && Yt >= Pt.atMs ? "a render loss since" : "no render loss since"), xt.push(Bt ? "face drawn afresh" : "face same", function(tt) {
        return null === Dt ? "page not hidden since the frame topic started" : null === dt ? `page hidden ${Math.round(tt-Dt)} ms before, not shown since` : `page last hidden ${Math.round(tt-Dt)} ms before (for ${Math.round(dt-Dt)} ms)`
      }(kt), `backend ${jt}`), ct = {
        openedMs: kt,
        closedMs: null,
        tailOver: !1,
        text: xt.join(", "),
        timer: null
      }, ht.longestMs = 0, ht.frames = 0, ht.watching = !0
    }

    function Ct(tt) {
      Ft("open", tt);
      const rt = ct;
      null !== rt && null === rt.closedMs && (rt.closedMs = performance.now(), rt.timer = setTimeout((() => {
        rt.tailOver = !0, rt.timer = setTimeout(pt, wt)
      }), Qt))
    }
  },
  7857: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt,
      h: () => Dt,
      l: () => Ut
    });
    var kt = Bt(7030),
      St = Bt(1326);
    const Nt = 300,
      gt = 2e3,
      Lt = 500,
      Yt = 40;

    function Dt(tt) {
      const rt = tt.findLast((tt => "dialog" !== tt.kind));
      return void 0 === rt ? null : (0, St.x)(rt)
    }

    function dt(tt) {
      const rt = (null !== tt && void 0 !== tt ? tt : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Yt);
      return "" === rt ? "-" : rt
    }

    function xt(tt) {
      return tt ? "1" : "0"
    }

    function nt(tt) {
      const rt = new Map;
      let Bt = 0,
        kt = tt.everythingMenu(),
        St = tt.inGameMenu(),
        Yt = "inventory" === St && tt.chestOpen(),
        Dt = null,
        nt = !1;
      const Ut = kt => {
        tt.defer((() => {
          (rt => {
            if (!nt) {
              if (Bt === Nt) return nt = !0, void tt.log(`menu line cap reached: ${Nt} lines logged this page load`);
              Bt++, tt.log(rt)
            }
          })(`${kt} ${function(tt,rt){const Bt=[...tt].filter((tt=>{let[,Bt]=tt;return rt-Bt<=gt})).sort(((tt,rt)=>rt[1]-tt[1])).map((tt=>{let[Bt,kt]=tt;return`
            $ {
              Bt
            }: $ {
              Math.max(0, Math.round(rt - kt))
            }
            `}));return Bt.length>0?`
            recent = $ {
              Bt.join(",")
            }
            `:"via=programmatic"}(rt,tt.now())} ${(()=>{const rt=tt.page();return`locked=${xt(rt.locked)} hidden=${xt(rt.hidden)} focus=${xt(rt.focused)}`})()}`)
        }))
      };
      return {
        signal: Bt => {
          rt.set(Bt, tt.now())
        },
        everythingMenuChanged: tt => {
          const rt = kt;
          kt = tt, null === rt && null !== tt ? Ut(`menu open name=${dt(tt)}`) : null !== rt && null === tt && Ut(`menu close name=${dt(rt)}`)
        },
        inGameMenuChanged: rt => {
          const Bt = St;
          if (St = rt, "inventory" === rt) return void(Yt = tt.chestOpen() || null !== Dt && tt.now() - Dt <= Lt);
          const kt = "inventory" === Bt && (Yt || tt.chestOpen());
          Yt = !1, kt && Ut(`chest close to=${dt(rt)} menu=${dt(tt.everythingMenu())} alive=${xt(tt.alive())}`)
        },
        chestToggled: Bt => {
          if (!Bt) return void rt.set("serverClose", tt.now());
          Dt = tt.now();
          Ut(`chest open again=${xt("inventory"===St)}`)
        }
      }
    }

    function Ut(tt) {
      return "Escape" === tt.key ? "escape" : (0, kt.f)(tt.target) ? null : "Tab" === tt.key ? "tab" : "key"
    }
  },
  55397: (tt, rt, Bt) => {
    function kt(tt) {
      return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
    }
    Bt.d(rt, {
      b: () => St,
      e: () => kt
    });
    class St {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(tt) {
        this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(tt) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? tt - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  13226: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => St
    });
    let kt = null;

    function St() {
      kt = performance.now()
    }

    function Nt() {
      return kt
    }
  },
  44335: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St,
      h: () => kt
    });
    const kt = "bloxd-wasm-joined",
      St = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);