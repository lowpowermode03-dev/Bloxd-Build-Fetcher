export const id = 44;
export const ids = [44];
export const modules = {
  66061: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      EXTRA_LINES_JOINS: () => qw,
      FIRST_SUMMARIES_FOR_MS: () => tw,
      FIRST_SUMMARY_MS: () => jw,
      FrameDebugLog: () => Nw,
      JOIN_EXTRA_LINES: () => Yw,
      OUTLIER_BURST: () => Pw,
      OUTLIER_MS: () => Rw,
      OUTLIER_REFILL_MS: () => uw,
      SUMMARY_MS: () => sw,
      startFrameDebug: () => Cw
    });
    var pK = iK(8645),
      aK = iK(8630),
      AK = iK(13854),
      XK = iK(2373),
      VK = iK(8405),
      rK = iK(1353),
      QK = iK(1342),
      WK = iK(1706),
      UK = iK(1698),
      vK = iK(29),
      sK = iK(44799);
    class jK {
      constructor(KK) {
        this.log = KK, this.unread = new Set
      }
      freeze(KK, wK) {
        for (const aK of function(KK, wK) {
            const iK = (0, WK.i)(KK),
              pK = [`loaf split: render start ${KK.renderStart>0?`${Math.round(KK.renderStart-KK.startTime)} ms`:"none"}, first UI event ${null===iK?"none":`${iK} ms`}, scripts (start ms type)`];
            for (const aK of (0, WK.s)(KK, wK, 40)) {
              const KK = `${pK[pK.length-1]}, ${aK}`;
              KK.length <= 340 ? pK[pK.length - 1] = KK : pK.push(`loaf split: ${aK}`)
            }
            return pK
          }(KK, wK)) this.log(aK);
        const iK = `loaf press (frame at ${Math.round(KK.startTime)} ms)`,
          pK = new WK.e(KK, (KK => {
            this.unread.delete(pK), KK.slice(0, 6).forEach((KK => {
              this.log(`${iK}: ${KK}`)
            })), 0 === KK.length ? this.log(`${iK}: none reported yet`) : KK.length > 6 && this.log(`${iK}: ${KK.length-6} more`)
          }));
        this.unread.add(pK)
      }
      hide() {
        for (const KK of this.unread) KK.read()
      }
    }
    const tK = 9e4;

    function RK(KK) {
      requestAnimationFrame((() => {
        setTimeout(KK, 0)
      }))
    }

    function cK(KK) {
      return performance.getEntriesByName(KK, "mark").map((KK => KK.startTime))
    }

    function PK(KK) {
      return function(KK) {
        if (KK.length <= 70) return KK;
        const wK = Math.floor(33.5);
        return `${KK.slice(0,wK)}...${KK.slice(KK.length-(67-wK))}`
      }(KK.replace(/^https?:\/\//, ""))
    }

    function uK(KK) {
      return {
        source: (0, UK.v)(KK.sourceURL, 1 / 0),
        invoker: (0, UK.j)(KK.invoker, KK.invokerType, 1 / 0)
      }
    }

    function YK(KK) {
      const {
        source: wK,
        invoker: iK
      } = uK(KK), pK = [KK.invokerType || "-"];
      iK !== wK && pK.push(PK(iK)), pK.push(`src ${""===wK?"-":PK(wK)}`), KK.sourceCharPosition >= 0 && pK.push(`@${KK.sourceCharPosition}`);
      const aK = (0, UK.g)(KK.sourceFunctionName).slice(0, 70);
      return "" !== aK && pK.push(`fn ${aK}`), pK.join(" ")
    }

    function qK(KK) {
      const {
        source: wK,
        invoker: iK
      } = uK(KK);
      return [KK.invokerType, iK, wK, KK.sourceFunctionName, KK.sourceCharPosition].join("\n")
    }

    function gK(KK, wK) {
      const iK = wK.startTime + wK.duration;
      return iK > KK.joinMs && iK <= KK.untilMs && (null === KK.endedAtMs || wK.startTime <= KK.endedAtMs)
    }
    class IK {
      constructor(KK) {
        var wK, iK;
        this.deps = KK, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const KK = this.window;
          if (null === KK) return;
          KK.endedAtMs = performance.now();
          const wK = () => {
            this.window === KK && this.close()
          };
          KK.timer = setTimeout(wK, 15e3), this.afterNextFrame(wK)
        }, this.marks = null !== (wK = KK.marks) && void 0 !== wK ? wK : cK, this.afterNextFrame = null !== (iK = KK.afterNextFrame) && void 0 !== iK ? iK : RK, this.freezes = new jK(KK.log)
      }
      onEntry(KK) {
        const wK = KK.startTime + KK.duration,
          iK = this.window,
          pK = this.cutWindow,
          aK = this.loggedWindow;
        if (null !== pK && gK(pK, KK) ? this.addToWindow(pK, KK) : null !== iK && gK(iK, KK) ? this.addToWindow(iK, KK) : null !== aK && gK(aK, KK) && aK.lateFrames < 3 && (aK.lateFrames++, this.logLateFrame(aK, KK)), Math.max(KK.blockingDuration, (0, UK.r)(KK)) < 1e3) return;
        const AK = this.marks(sK.g)[0];
        void 0 === AK || wK <= AK || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(KK)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(KK) {
        var wK;
        const iK = null !== (wK = this.marks(sK.g).at(-1)) && void 0 !== wK ? wK : KK;
        if (iK === this.lastOpenedJoinMs) return;
        const pK = this.window;
        this.open(iK, KK, !1), null !== pK && (clearTimeout(pK.timer), pK.untilMs = iK, this.cutWindow = pK, this.deps.drain(), this.cutWindow = null, this.logWindow(pK, "cut by join"))
      }
      playable(KK) {
        const wK = this.window;
        if (null === wK || null !== wK.firstView || null !== wK.endedAtMs) return;
        const iK = this.marks(sK.e).at(-1);
        this.setFirstView(wK, void 0 !== iK && iK > wK.joinMs ? {
          atMs: iK,
          anchor: "mark"
        } : {
          atMs: KK,
          anchor: "playable event"
        }, KK)
      }
      lateStart(KK) {
        const wK = this.marks(sK.g).at(-1);
        if (void 0 === wK || wK === this.lastOpenedJoinMs || KK - wK >= tK) return;
        const iK = this.open(wK, KK, !0),
          pK = this.marks(sK.e).at(-1);
        void 0 !== pK && pK > wK && this.setFirstView(iK, {
          atMs: pK,
          anchor: "mark"
        }, KK)
      }
      hide() {
        const KK = this.window;
        null === KK || KK.hiddenLogged || (KK.hiddenLogged = !0, this.deps.drain(), this.logWindow(KK, "so far, tab hidden")), this.freezes.hide()
      }
      open(KK, wK, iK) {
        this.lastOpenedJoinMs = KK;
        const pK = {
          joinMs: KK,
          lateStart: iK,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, KK + tK - wK)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = pK, pK
      }
      setFirstView(KK, wK, iK) {
        KK.firstView = wK, clearTimeout(KK.timer);
        const pK = Math.min(wK.atMs + 2e4, KK.joinMs + tK);
        KK.timer = setTimeout(this.timedOut, Math.max(0, pK - iK))
      }
      addToWindow(KK, wK) {
        KK.frames++, KK.durationMs += wK.duration, KK.blockingMs += wK.blockingDuration, KK.scriptMs += (0, UK.r)(wK);
        for (const iK of wK.scripts) {
          const wK = qK(iK),
            pK = KK.keys.get(wK);
          void 0 !== pK ? (pK.ms += iK.duration, pK.count++) : KK.keys.size < 64 ? KK.keys.set(wK, {
            ms: iK.duration,
            count: 1,
            names: YK(iK)
          }) : KK.otherMs += iK.duration
        }
      }
      close() {
        this.deps.drain();
        const KK = this.window;
        null !== KK && (this.window = null, clearTimeout(KK.timer), this.logWindow(KK, null), this.loggedWindow = KK)
      }
      logLateFrame(KK, wK) {
        this.deps.log(`join late frame (window from ${Math.round(KK.joinMs)} ms): ${Math.round(wK.duration)} ms at ${Math.round(wK.startTime)} ms, blocking ${Math.round(wK.blockingDuration)}, script ${Math.round((0,UK.r)(wK))}`);
        const iK = (0, WK.r)(wK.scripts)[0];
        void 0 !== iK && this.deps.log(`join late s1 ${Math.round(iK.duration)} ms ${YK(iK)}`)
      }
      logWindow(KK, wK) {
        var iK;
        const pK = null !== (iK = KK.endedAtMs) && void 0 !== iK ? iK : performance.now(),
          aK = [null === KK.firstView ? "no first view yet" : `first view +${((KK.firstView.atMs-KK.joinMs)/1e3).toFixed(1)} s (${KK.firstView.anchor})`, `window ${((pK-KK.joinMs)/1e3).toFixed(1)} s`, `${KK.frames} frames ${Math.round(KK.durationMs)} ms, blocking ${Math.round(KK.blockingMs)}, script ${Math.round(KK.scriptMs)}`, `keys ${KK.keys.size} (other ${Math.round(KK.otherMs)} ms)`];
        null !== wK && aK.push(wK), this.deps.log(`join loafs${KK.lateStart?" (late start)":""}: ${aK.join(", ")}`);
        [...KK.keys.values()].sort(((KK, wK) => wK.ms - KK.ms)).slice(0, 5).forEach(((KK, wK) => {
          this.deps.log(`join s${wK+1} ${Math.round(KK.ms)} ms x${KK.count} ${KK.names}`)
        }))
      }
      logLongFrame(KK) {
        const wK = KK.startTime + KK.duration,
          iK = KK.renderStart > 0 ? wK - KK.renderStart : 0,
          pK = KK.styleAndLayoutStart > 0 ? wK - KK.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(KK.duration)} ms at ${Math.round(KK.startTime)} ms: blocking ${Math.round(KK.blockingDuration)}, script ${Math.round((0,UK.r)(KK))}, render ${Math.round(iK)}, style/layout ${Math.round(pK)}, ${KK.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, WK.r)(KK.scripts).slice(0, 3).forEach(((KK, wK) => {
          this.deps.log(`loaf s${wK+1} ${Math.round(KK.duration)} ms forced ${Math.round(KK.forcedStyleAndLayoutDuration)} ${YK(KK)}`)
        })), (0, WK.k)(KK) && this.freezes.freeze(KK, 3)
      }
    }
    var LK = iK(1711);
    class HK {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = KK => {
          var wK;
          const iK = KK;
          this.add(iK.startTime, iK.duration, iK.blockingDuration, (0, UK.r)(iK)), null === (wK = this.listener) || void 0 === wK || wK.call(this, iK)
        }, this.onLongTask = KK => {
          this.add(KK.startTime, KK.duration, 0, 0)
        }, this.loafObserver = (0, LK.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, LK.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(KK) {
        this.listener = KK
      }
      drain() {
        var KK;
        null === (KK = this.loafObserver) || void 0 === KK || KK.takeRecords().forEach(this.onLongFrame)
      }
      add(KK, wK, iK, pK) {
        this.entries.set([KK, wK, iK, pK], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(KK, wK) {
        if (null === this.kind) return "long tasks n/a";
        let iK = 0,
          pK = 0,
          aK = 0,
          AK = 0;
        for (let VK = 0; VK < this.size; VK++) {
          const XK = 4 * VK,
            rK = this.entries[XK] + this.entries[XK + 1];
          rK > KK && rK <= wK + 2 && (iK++, pK += this.entries[XK + 1], aK += this.entries[XK + 2], AK += this.entries[XK + 3])
        }
        const XK = "loaf" === this.kind && iK > 0 ? ` (blocking ${aK.toFixed(0)}, script ${AK.toFixed(0)})` : "";
        return `${iK} ${this.kind} ${pK.toFixed(0)} ms${XK}`
      }
    }
    var hK = iK(2742),
      NK = iK(6918),
      bK = iK(2925);
    const CK = ["cube", "model", "sprite"],
      DK = 5e3;

    function JK(KK) {
      return CK.map((wK => {
        const iK = KK.filter((KK => KK.kind === wK)).length;
        return `${wK} ${iK}`
      })).join(", ")
    }
    class MK {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(KK, wK) {
        if (null === KK || 0 === KK.length) return null;
        this.icons = KK;
        for (const pK of CK) {
          const iK = KK.filter((KK => KK.kind === pK));
          iK.every((KK => {
            let {
              drawn: wK
            } = KK;
            return wK
          })) ? iK.length > 0 && !this.doneMs.has(pK) && this.doneMs.set(pK, wK) : this.doneMs.delete(pK)
        }
        if (this.blank().length > 0) return null;
        const iK = [...this.doneMs].map((KK => {
          let [wK, iK] = KK;
          return `${wK} ${Math.round(iK)} ms`
        }));
        return `creative list open to all ${KK.length} visible icons drawn: ${Math.round(wK)} ms (${JK(KK)}; last ${iK.join(", ")})`
      }
      closed(KK) {
        const wK = this.blank();
        return 0 === wK.length ? null : `creative list closed after ${Math.round(KK)} ms, ${wK.length} of ${this.icons.length} visible icons not drawn (${JK(wK)})`
      }
      blank() {
        return this.icons.filter((KK => {
          let {
            drawn: wK
          } = KK;
          return !wK
        }))
      }
    }
    const OK = new Map;

    function dK(KK) {
      if (void 0 === OK.get(KK)) {
        OK.set(KK, KK.startsWith("data:"));
        const wK = new Image,
          iK = () => {
            OK.set(KK, !0)
          };
        wK.onload = iK, wK.onerror = iK, wK.src = KK
      }
      return !0 === OK.get(KK)
    }

    function fK(KK, wK, iK) {
      const pK = new MK;
      let aK = !1;
      const AK = () => {
        const VK = performance.now() - wK;
        if (!iK()) {
          const KK = pK.closed(VK);
          return void(null !== KK && (0, XK.l)("frame", KK))
        }
        const rK = function(KK) {
          const wK = document.querySelector(".CreativeItemSlots");
          if (null === wK || !(0, bK.d)(wK)) return null;
          const iK = wK.getBoundingClientRect(),
            pK = hK.gameBridge.latest("inventory").player.length,
            aK = [];
          for (const rK of wK.querySelectorAll(".LazyLoadedItemWrapper")) {
            var AK, XK, VK;
            const {
              top: wK,
              bottom: QK,
              height: WK
            } = rK.getBoundingClientRect();
            if (0 === WK || QK <= iK.top || wK >= iK.bottom) continue;
            const UK = rK.querySelector("[data-inven-idx]");
            if (null === UK) return null;
            const vK = hK.gameBridge.lookup("itemIcon", null !== (AK = (0, NK.f)(KK[Number(UK.dataset.invenIdx) - pK])) && void 0 !== AK ? AK : ""),
              sK = null !== (XK = null === (VK = UK.querySelector(".DrawnBlockIcon")) || void 0 === VK ? void 0 : VK.style.backgroundImage) && void 0 !== XK ? XK : "";
            "drawnBlock" === vK.kind ? aK.push({
              kind: "cube",
              drawn: "" !== sK
            }) : "model" === vK.kind ? aK.push({
              kind: "model",
              drawn: "" !== sK && !sK.includes(vK.url)
            }) : aK.push({
              kind: "sprite",
              drawn: dK(vK.url)
            })
          }
          return aK
        }(KK.creativeItemIds());
        aK ||= null !== rK;
        const QK = pK.see(rK, VK);
        null !== QK ? (0, XK.l)("frame", QK) : (aK || VK < DK) && requestAnimationFrame(AK)
      };
      AK()
    }
    let eK = !1;
    var oK = iK(44734);
    const FK = 1e4;

    function ZK(KK) {
      return Math.round(KK).toString()
    }

    function xK(KK, wK) {
      return KK < 0 ? "not yet" : KK < wK ? "before the join" : `+${((KK-wK)/1e3).toFixed(1)} s`
    }
    let yK = !1,
      zK = null;

    function SK(KK, wK, iK) {
      (0, XK.l)("frame", function(KK, wK, iK, pK, aK) {
        const AK = iK.textureMs - wK.textureMs,
          XK = iK.rasterMs - wK.rasterMs,
          VK = iK.encodeMs - wK.encodeMs,
          rK = iK.modelMs - wK.modelMs,
          QK = iK.pageDraws - wK.pageDraws,
          WK = iK.modelPageDraws - wK.modelPageDraws;
        return `icons ${KK} (${xK(aK,pK)}): page ${QK+WK} drawn (models ${WK}), ${ZK(AK+XK+VK+rK)} ms main thread (textures ${ZK(AK)}, raster ${ZK(XK)}, encode ${ZK(VK)}, models ${ZK(rK)}), longest piece ${ZK(iK.maxMs)} ms; worker ${iK.workerDraws-wK.workerDraws} drawn, asked ${xK(iK.workerAskedMs,pK)}, started ${xK(iK.workerStartedMs,pK)}`
      }(KK, wK, (0, oK.e)(), iK, performance.now()))
    }
    var mK = iK(13844),
      TK = iK(42792);
    const GK = 250,
      EK = 40,
      kK = 240,
      lK = "ChatInput";
    let nK = !1;

    function BK(KK) {
      let wK = 0;
      return iK => {
        wK >= KK || (wK++, (0, XK.l)("frame", `${iK}${wK===KK?" (last of these lines)":""}`))
      }
    }

    function Kw() {
      if (nK) return;
      nK = !0;
      const KK = BK(EK),
        wK = BK(EK),
        iK = BK(kK);
      let pK = 0,
        aK = !1,
        XK = 0,
        VK = 0,
        rK = 0,
        QK = 0,
        WK = null;

      function UK() {
        null !== WK && (clearTimeout(WK), WK = null), 0 !== rK && (iK(`chat keys ${rK} in ${(0,AK.b)(performance.now()-QK)} ms from ${(0,AK.b)(QK)} ms`), rK = 0, VK++)
      }

      function vK() {
        let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        pK = performance.now(), aK = !1, XK = 0, VK = 0, KK(`chat ${wK?"already open":"opened"} at ${(0,AK.b)(pK)} ms`)
      }(0, TK.j)((() => {
        (0, TK.d)() ? vK(): function() {
          UK();
          const KK = performance.now();
          wK(`chat closed (${aK?"sent":"not sent"}) at ${(0,AK.b)(KK)} ms: open ${(0,AK.b)(KK-pK)} ms, ${XK} keys in ${VK} batches`)
        }()
      })), (0, TK.k)((() => {
        (0, TK.d)() && (aK = !0)
      })), document.addEventListener("input", (KK => {
        (0, TK.d)() && KK.target instanceof HTMLElement && KK.target.classList.contains(lK) && (XK++, 0 === rK && (QK = performance.now(), WK = setTimeout(UK, GK)), rK++)
      }), {
        capture: !0,
        passive: !0
      }), (0, TK.d)() && vK(!0)
    }
    var ww = iK(44721),
      iw = iK(54849);
    class pw {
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
        }, this.lastMs = 0, this.hidden = new ww.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(KK) {
        this.source = KK
      }
      start(KK) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = KK
      }
      take(KK) {
        var wK;
        const iK = [];
        if (!0 === (null === (wK = this.source) || void 0 === wK ? void 0 : wK.call(this, this.now)) && (pK = this.now, aK = this.before, pK.chunksReceived !== aK.chunksReceived || pK.chunksCancelled !== aK.chunksCancelled || pK.chunksStored !== aK.chunksStored || pK.jobsSent !== aK.jobsSent || pK.jobsDone !== aK.jobsDone || pK.jobsInFlight !== aK.jobsInFlight || pK.workersLive !== aK.workersLive || pK.workersRetired !== aK.workersRetired)) {
          iK.push(function(KK, wK) {
            const iK = [`chunks +${(0,iw.e)(KK.chunksReceived,wK.chunksReceived)} got`, `+${(0,iw.e)(KK.chunksCancelled,wK.chunksCancelled)} cancelled`];
            KK.chunksStored >= 0 && iK.push(`${KK.chunksStored} stored`);
            const pK = `jobs +${(0,iw.e)(KK.jobsSent,wK.jobsSent)} sent, +${(0,iw.e)(KK.jobsDone,wK.jobsDone)} done, ${KK.jobsInFlight} in flight`;
            return `${iK.join(", ")}; ${pK}; workers ${KK.workersLive} live, ${KK.workersRetired} retired`
          }(this.now, this.before));
          const KK = this.before;
          this.before = this.now, this.now = KK
        }
        var pK, aK;
        const AK = this.hidden.totals(KK),
          XK = AK.changes - this.hiddenBefore.changes,
          VK = AK.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((XK > 0 || VK > 0) && (iK.push((0, ww.f)({
            changes: XK,
            hiddenMs: VK
          })), this.hiddenBefore = AK), 0 === iK.length) return null;
        const rK = `load ${Math.round((KK-this.lastMs)/1e3)}s: ${iK.join("; ")}`;
        return this.lastMs = KK, rK
      }
    }
    class aw {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(KK, wK, iK) {
        this.count++, "paced" === KK ? this.paced++ : "skipped" === KK && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = wK, this.longestAhead = iK)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const KK = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${KK} other, longest ${this.longest} in ${(0,AK.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Aw = 4294967295,
      Xw = 6e4;

    function Vw(KK) {
      return KK.total = -1, KK.images = -1, KK.largest = -1, KK.growth = -1, KK
    }

    function rw(KK) {
      return KK >= 0 ? Math.ceil(KK / 1024) : "n/a"
    }

    function Qw(KK, wK, iK) {
      null === wK ? (0, XK.l)("frame", KK) : KK.length + 2 + wK.length <= 360 ? (0, XK.l)("frame", `${KK}; ${wK}`) : ((0, XK.l)("frame", KK), (0, XK.l)("frame", `${iK}: ${wK}`))
    }

    function Ww(KK) {
      return `uploaded ${KK.opened.total} bytes, frame before ${wK=KK.before.total,wK>=0?wK:"n/a"}`;
      var wK
    }

    function Uw(KK) {
      const {
        opened: wK,
        before: iK
      } = KK, pK = KK.join > 0 ? `${Math.round(KK.sinceJoinMs)} ms into join ${KK.join}` : "join n/a";
      return `KiB images ${rw(wK.images)}+${rw(iK.images)}, largest ${rw(Math.max(wK.largest,iK.largest))}, growth ${rw(wK.growth)}+${rw(iK.growth)}, after ${rw(KK.after)}; ${pK}`
    }
    class vw {
      constructor() {
        this.current = Vw({}), this.before = Vw({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        return this.endJoin(KK), this.join++, this.joinedMs = wK, this.missedMs = KK - wK, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(KK) {
        return this.join > 0 && KK - this.joinedMs < Xw
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = KK - this.joinedMs;
        if (this.joinOpen && !(wK && iK < Xw) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const KK = this.missedMs > 0 ? `, its first ${(0,AK.b)(this.missedMs/1e3)} s not counted` : "";
          (0, XK.l)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,AK.b)(Math.min(iK,Xw)/1e3)} s${KK}`)
        }
      }
      drawn(KK) {
        const wK = this.current;
        this.current = Vw(this.before), this.before = KK ? wK : Vw(wK), KK || (this.pause = null)
      }
      frame(KK, wK, iK, aK) {
        const AK = null === KK ? Aw : KK.headerWord(pK.mb.UploadBytes);
        if (null === KK || AK === Aw) return;
        if (this.joinOpen && this.inJoinWindow(wK) && (this.joinBytes = Math.max(this.joinBytes, 0) + AK, iK && this.joinFrames++), !aK) return;
        const XK = this.current;
        XK.total = Math.max(XK.total, 0) + AK, XK.images = Math.max(XK.images, 0) + KK.headerWord(pK.mb.UploadImageBytes), XK.largest = Math.max(XK.largest, KK.headerWord(pK.mb.UploadLargestImage)), XK.growth = Math.max(XK.growth, 0) + KK.headerWord(pK.mb.GrowthCopyBytes), null !== this.pause && (this.pause.after = XK.total)
      }
      closed(KK, wK) {
        this.pause = null;
        const {
          current: iK,
          before: pK
        } = this;
        if (KK >= 2e3 || iK.total < 0 || pK.total < 0 || !this.inJoinWindow(wK)) return;
        const aK = (iK.total + pK.total) / 1048576;
        this.sizes[aK < .5 ? 0 : aK <= 2 ? 1 : aK <= 4 ? 2 : aK <= 8 ? 3 : 4]++
      }
      longFrame(KK, wK) {
        if (!this.counted()) return null;
        const iK = Math.max(0, wK - KK - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: iK
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: KK
        } = this, wK = KK.some((KK => KK > 0)) ? `upload MiB .5/2/4/8: ${KK.join("/")}` : null;
        return KK.fill(0), wK
      }
    }
    const sw = 2e4,
      jw = 5e3,
      tw = 6e4,
      Rw = 250,
      Pw = 10,
      uw = 6e4,
      Yw = 40,
      qw = 2,
      gw = 8192;

    function Iw(KK) {
      return KK.mainMs = 0, KK.renderMs = 0, KK.ticks = 0, KK.tickMs = 0, KK.rafs = 0, KK.pendingBefore = -1, KK.pendingMax = -1, KK.pendingAfter = -1, KK
    }

    function Lw() {
      return Iw({})
    }
    class Hw {
      constructor() {
        this.intervals = new Float64Array(gw), this.totals = Lw(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new aw, this.shown = 0, this.dropped = 0
      }
      reset() {
        Iw(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function hw() {
      var KK, wK;
      const iK = QK.h.stack();
      return [null !== (KK = null === (wK = (0, VK.g)(iK)) || void 0 === wK ? void 0 : wK.toLowerCase()) && void 0 !== KK ? KK : null, (0, rK.z)(iK)].filter((KK => null !== KK)).join("+") || "none"
    }
    class Nw {
      constructor() {
        this.longTasks = new HK, this.loafScripts = function(KK, wK) {
          const iK = new IK({
            openMenus: wK,
            log: KK => {
              (0, XK.l)("frame", KK)
            },
            drain: () => {
              KK.drain()
            }
          });
          return "loaf" !== KK.kind || (KK.listen((KK => {
            iK.onEntry(KK)
          })), vK.m.subscribe("gameJoined", (() => {
            iK.joined(performance.now())
          })), vK.m.subscribe("gamePlayable", (() => {
            iK.playable(performance.now())
          })), (0, XK.A)((() => {
            iK.hide()
          })), iK.lateStart(performance.now())), iK
        }(this.longTasks, hw), this.summary = new Hw, this.current = Lw(), this.uploads = new vw, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Pw, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new pw, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (KK, wK, iK, aK, AK, XK) => {
          this.ahead = KK.headerWord(pK.mb.Pacing) & pK.Db.AheadMask, this.frame(wK, iK, aK, AK, KK.headerWord(pK.mb.RenderUs) / 1e3, KK.headerWord(pK.mb.TicksRun), XK, KK.headerWord(pK.mb.RenderPending), KK)
        }, this.wasmPeekPaced = KK => {
          const wK = performance.now();
          this.frame(wK, wK, "paced", KK, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (KK, wK, iK) => {
          this.frame(KK, wK, "drawn", iK, wK - KK, 0, 0, -1)
        }, this.jsTick = KK => {
          this.current.mainMs += KK, this.current.ticks++, this.current.tickMs += KK
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const KK = performance.now();
          let wK = 0;
          for (const iK of this.waiting) {
            if (iK.dueMs > KK) {
              this.waiting[wK++] = iK;
              continue
            }
            const pK = [`long frame ${(0,AK.b)(iK.intervalMs)} ms ending at ${(0,AK.b)(iK.endMs)} ms: main ${(0,AK.b)(iK.mainMs)} (render ${(0,AK.b)(iK.renderMs)}, ${iK.ticks} ticks ${(0,AK.b)(iK.tickMs)}), outside ${(0,AK.b)(iK.intervalMs-iK.mainMs)}`, `${iK.rafs} rafs`];
            iK.pendingBefore >= 0 && pK.push(`pending ${iK.pendingBefore} -> ${iK.pendingAfter} (max ${iK.pendingMax})`), pK.push(this.longTasks.describe(iK.endMs - iK.intervalMs, iK.endMs)), null !== iK.uploads && pK.push(Ww(iK.uploads)), Qw(pK.join("; "), iK.uploads && Uw(iK.uploads), `long frame ending at ${(0,AK.b)(iK.endMs)} ms`)
          }
          this.waiting.length = wK, wK > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - KK))
        }, this.flush = () => {
          this.flushTimer = null;
          const KK = performance.now(),
            wK = Math.round((KK - this.lastFlushMs) / 1e3);
          this.lastFlushMs = KK, this.scheduleFlush();
          if (this.logSummary(wK) || this.inGameSinceFlush) {
            const wK = this.loadLine.take(KK);
            null !== wK && (0, XK.l)("frame", wK)
          }
          this.uploads.endJoin(KK, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(KK, wK) {
        var iK;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, XK.l)("frame", `start: ${KK} client, ${wK}, dpr ${window.devicePixelRatio}, long tasks ${null!==(iK=this.longTasks.kind)&&void 0!==iK?iK:"n/a"}; a summary each ${sw/1e3} s in game (${jw/1e3} s for the first ${tw/1e3} s), outliers over ${Rw} ms`)
      }
      setLoadCounts(KK) {
        this.loadLine.setSource(KK)
      }
      joined() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), KK && (this.joinLines = this.uploads.joined(this.startedMs, wK) <= qw ? Yw : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const KK = performance.now() - this.startedMs < tw;
        this.flushTimer = setTimeout(this.flush, KK ? jw : sw)
      }
      frame(KK, wK, iK, pK, AK, XK, VK, rK) {
        let QK = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const WK = (0, aK.c)(iK);
        if (!pK) return this.uploads.frame(QK, KK, WK, !1), this.restart(), void(this.lastPending = rK);
        const UK = this.current;
        if (WK) {
          const wK = this.lastDrawnStartMs >= 0;
          wK && (UK.pendingAfter = this.lastPending, this.closeInterval(KK - this.lastDrawnStartMs, KK)), this.lastDrawnStartMs = KK, Iw(UK).pendingBefore = this.lastPending, this.uploads.drawn(wK), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(iK, wK - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(QK, KK, WK, !0), UK.mainMs += wK - KK, UK.renderMs += AK, UK.ticks += XK, UK.tickMs += VK, UK.pendingMax = Math.max(UK.pendingMax, rK), this.lastPending = rK, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, rK)
      }
      closeInterval(KK, wK) {
        const iK = this.summary,
          pK = this.current;
        iK.frames < gw && (iK.intervals[iK.frames] = KK), iK.frames++, iK.maxMs = Math.max(iK.maxMs, KK), (0, mK.x)(KK), this.uploads.closed(KK, wK);
        const aK = iK.totals;
        aK.mainMs += pK.mainMs, aK.renderMs += pK.renderMs, aK.ticks += pK.ticks, aK.tickMs += pK.tickMs, aK.rafs += pK.rafs, KK > 50 && iK.slow++, KK > Rw && this.outlier(KK, wK)
      }
      outlier(KK, wK) {
        const iK = Math.floor((wK - this.lastRefillMs) / uw);
        if (iK > 0 && (this.tokens = Math.min(Pw, this.tokens + iK), this.lastRefillMs += iK * uw), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(wK))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: wK,
          intervalMs: KK,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(KK, wK)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(KK) {
        const wK = this.summary,
          iK = wK.totals;
        if (0 === wK.frames) return wK.undrawn.count > 0 && (0, XK.l)("frame", `${KK}s: no frames drawn, ${wK.undrawn.describe()}; pending max ${iK.pendingMax}`), wK.undrawn.count > 0;
        const pK = wK.intervals.subarray(0, Math.min(wK.frames, gw)).sort(),
          aK = [`${wK.frames} frames, median ${(0,AK.b)((0,AK.e)(pK,.5))} p95 ${(0,AK.b)((0,AK.e)(pK,.95))} max ${(0,AK.b)(wK.maxMs)} ms, ${wK.slow} over 50, ${wK.shown+wK.dropped} over ${Rw}`, `${iK.rafs} rafs, ${wK.undrawn.describe()}`, `main ${(0,AK.b)(iK.mainMs)} ms (render ${(0,AK.b)(iK.renderMs)}, ${iK.ticks} ticks ${(0,AK.b)(iK.tickMs)})`];
        return iK.pendingMax >= 0 && aK.push(`pending max ${iK.pendingMax}`), this.ahead >= 0 && aK.push(`${this.ahead} frames ahead`), aK.push(`outliers ${wK.shown} logged, ${wK.dropped} dropped`), this.loafScripts.dropped > 0 && aK.push(`loaf lines dropped ${this.loafScripts.dropped}`), Qw(`${KK}s: ${aK.join("; ")}`, this.uploads.takeSizes(), `${KK}s`), !0
      }
    }
    let bw = null;

    function Cw(KK, wK) {
      return bw ??= new Nw, (0, mK.J)(wK.split(",", 1)[0]), yK || (yK = !0, vK.m.subscribe("gameJoined", (() => {
          null !== zK && (clearTimeout(zK), zK = null)
        })), vK.m.subscribe("gamePlayable", (() => {
          const KK = (0, oK.h)();
          null !== KK ? (SK("at playable", KK.atJoin, KK.joinedMs), zK = setTimeout((() => {
            zK = null, SK(FK / 1e3 + " s after playable", KK.atJoin, KK.joinedMs)
          }), FK)) : (0, XK.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (eK) return;
          eK = !0;
          let KK = 0,
            wK = !1;
          vK.m.subscribe("appManagerUpdated|menuStack", (pK => {
            const aK = "inventory" === (0, rK.z)(pK);
            if (aK && !wK) {
              const pK = ++KK,
                aK = performance.now();
              Promise.resolve().then((() => iK(39822))).then((iK => {
                fK(iK, aK, (() => wK && KK === pK))
              }))
            }
            wK = aK
          }))
        }(), (0, mK.L)(), Kw(), bw.start(KK, wK), bw
    }
  },
  8405: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      g: () => QK,
      h: () => sK
    });
    var pK = iK(7609),
      aK = iK(1353);
    const AK = 300,
      XK = 2e3,
      VK = 500,
      rK = 40;

    function QK(KK) {
      const wK = KK.findLast((KK => "dialog" !== KK.kind));
      return void 0 === wK ? null : (0, aK.v)(wK)
    }

    function WK(KK) {
      const wK = (null !== KK && void 0 !== KK ? KK : "").trim().replace(/[\s=,:]+/g, ".").slice(0, rK);
      return "" === wK ? "-" : wK
    }

    function UK(KK) {
      return KK ? "1" : "0"
    }

    function vK(KK) {
      const wK = new Map;
      let iK = 0,
        pK = KK.everythingMenu(),
        aK = KK.inGameMenu(),
        rK = "inventory" === aK && KK.chestOpen(),
        QK = null,
        vK = !1;
      const sK = pK => {
        KK.defer((() => {
          (wK => {
            if (!vK) {
              if (iK === AK) return vK = !0, void KK.log(`menu line cap reached: ${AK} lines logged this page load`);
              iK++, KK.log(wK)
            }
          })(`${pK} ${function(KK,wK){const iK=[...KK].filter((KK=>{let[,iK]=KK;return wK-iK<=XK})).sort(((KK,wK)=>wK[1]-KK[1])).map((KK=>{let[iK,pK]=KK;return`
            $ {
              iK
            }: $ {
              Math.max(0, Math.round(wK - pK))
            }
            `}));return iK.length>0?`
            recent = $ {
              iK.join(",")
            }
            `:"via=programmatic"}(wK,KK.now())} ${(()=>{const wK=KK.page();return`locked=${UK(wK.locked)} hidden=${UK(wK.hidden)} focus=${UK(wK.focused)}`})()}`)
        }))
      };
      return {
        signal: iK => {
          wK.set(iK, KK.now())
        },
        everythingMenuChanged: KK => {
          const wK = pK;
          pK = KK, null === wK && null !== KK ? sK(`menu open name=${WK(KK)}`) : null !== wK && null === KK && sK(`menu close name=${WK(wK)}`)
        },
        inGameMenuChanged: wK => {
          const iK = aK;
          if (aK = wK, "inventory" === wK) return void(rK = KK.chestOpen() || null !== QK && KK.now() - QK <= VK);
          const pK = "inventory" === iK && (rK || KK.chestOpen());
          rK = !1, pK && sK(`chest close to=${WK(wK)} menu=${WK(KK.everythingMenu())} alive=${UK(KK.alive())}`)
        },
        chestToggled: iK => {
          if (!iK) return void wK.set("serverClose", KK.now());
          QK = KK.now();
          sK(`chest open again=${UK("inventory"===aK)}`)
        }
      }
    }

    function sK(KK) {
      return "Escape" === KK.key ? "escape" : (0, pK.c)(KK.target) ? null : "Tab" === KK.key ? "tab" : "key"
    }
  },
  44799: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => pK
    });
    const pK = "bloxd-wasm-joined",
      aK = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);