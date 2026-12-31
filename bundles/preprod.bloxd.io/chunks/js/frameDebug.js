export const id = 44;
export const ids = [44];
export const modules = {
  66648: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      EXTRA_LINES_JOINS: () => Pp,
      FIRST_SUMMARIES_FOR_MS: () => Wp,
      FIRST_SUMMARY_MS: () => fp,
      FrameDebugLog: () => Yp,
      JOIN_EXTRA_LINES: () => Fp,
      OUTLIER_BURST: () => lp,
      OUTLIER_MS: () => qp,
      OUTLIER_REFILL_MS: () => Rp,
      SUMMARY_MS: () => Tp,
      startFrameDebug: () => Lp
    });
    var EU = aU(8673),
      cU = aU(8662),
      XU = aU(13939),
      dU = aU(2387),
      HU = aU(8471),
      sU = aU(1436),
      hU = aU(1428),
      DU = aU(1787),
      vU = aU(1784),
      AU = aU(31),
      nU = aU(45303);

    function MU(UU, pU) {
      const aU = (0, DU.f)(UU),
        EU = [`loaf split: render start ${UU.renderStart>0?`${Math.round(UU.renderStart-UU.startTime)} ms`:"none"}, first UI event ${null===aU?"none":`${aU} ms`}, scripts (start ms type)`];
      for (const cU of (0, DU.n)(UU, pU, 40)) {
        const UU = `${EU[EU.length-1]}, ${cU}`;
        UU.length <= 340 ? EU[EU.length - 1] = UU : EU.push(`loaf split: ${cU}`)
      }
      return EU
    }
    class KU {
      constructor(UU) {
        this.log = UU, this.unread = new Set
      }
      freeze(UU, pU) {
        for (const cU of MU(UU, pU)) this.log(cU);
        const aU = `loaf press (frame at ${Math.round(UU.startTime)} ms)`,
          EU = new DU.d(UU, (UU => {
            this.unread.delete(EU), UU.slice(0, 6).forEach((UU => {
              this.log(`${aU}: ${UU}`)
            })), 0 === UU.length ? this.log(`${aU}: none reported yet`) : UU.length > 6 && this.log(`${aU}: ${UU.length-6} more`)
          }));
        this.unread.add(EU)
      }
      hide() {
        for (const UU of this.unread) UU.read()
      }
    }
    const VU = 9e4;

    function bU(UU) {
      requestAnimationFrame((() => {
        setTimeout(UU, 0)
      }))
    }

    function CU(UU) {
      return performance.getEntriesByName(UU, "mark").map((UU => UU.startTime))
    }

    function rU(UU) {
      if (UU.length <= 70) return UU;
      const pU = Math.floor(33.5);
      return `${UU.slice(0,pU)}...${UU.slice(UU.length-(67-pU))}`
    }

    function TU(UU) {
      return rU(UU.replace(/^https?:\/\//, ""))
    }

    function fU(UU) {
      return {
        source: (0, vU.v)(UU.sourceURL, 1 / 0),
        invoker: (0, vU.n)(UU.invoker, UU.invokerType, 1 / 0)
      }
    }

    function WU(UU) {
      const {
        source: pU,
        invoker: aU
      } = fU(UU), EU = [UU.invokerType || "-"];
      aU !== pU && EU.push(TU(aU)), EU.push(`src ${""===pU?"-":TU(pU)}`), UU.sourceCharPosition >= 0 && EU.push(`@${UU.sourceCharPosition}`);
      const cU = (0, vU.j)(UU.sourceFunctionName).slice(0, 70);
      return "" !== cU && EU.push(`fn ${cU}`), EU.join(" ")
    }

    function qU(UU) {
      const {
        source: pU,
        invoker: aU
      } = fU(UU);
      return [UU.invokerType, aU, pU, UU.sourceFunctionName, UU.sourceCharPosition].join("\n")
    }

    function lU(UU, pU) {
      const aU = pU.startTime + pU.duration;
      return aU > UU.joinMs && aU <= UU.untilMs && (null === UU.endedAtMs || pU.startTime <= UU.endedAtMs)
    }
    class RU {
      constructor(UU) {
        var pU, aU;
        this.deps = UU, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const UU = this.window;
          if (null === UU) return;
          UU.endedAtMs = performance.now();
          const pU = () => {
            this.window === UU && this.close()
          };
          UU.timer = setTimeout(pU, 15e3), this.afterNextFrame(pU)
        }, this.marks = null !== (pU = UU.marks) && void 0 !== pU ? pU : CU, this.afterNextFrame = null !== (aU = UU.afterNextFrame) && void 0 !== aU ? aU : bU, this.freezes = new KU(UU.log)
      }
      onEntry(UU) {
        const pU = UU.startTime + UU.duration,
          aU = this.window,
          EU = this.cutWindow,
          cU = this.loggedWindow;
        if (null !== EU && lU(EU, UU) ? this.addToWindow(EU, UU) : null !== aU && lU(aU, UU) ? this.addToWindow(aU, UU) : null !== cU && lU(cU, UU) && cU.lateFrames < 3 && (cU.lateFrames++, this.logLateFrame(cU, UU)), Math.max(UU.blockingDuration, (0, vU.s)(UU)) < 1e3) return;
        const XU = this.marks(nU.f)[0];
        void 0 === XU || pU <= XU || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(UU)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(UU) {
        var pU;
        const aU = null !== (pU = this.marks(nU.f).at(-1)) && void 0 !== pU ? pU : UU;
        if (aU === this.lastOpenedJoinMs) return;
        const EU = this.window;
        this.open(aU, UU, !1), null !== EU && (clearTimeout(EU.timer), EU.untilMs = aU, this.cutWindow = EU, this.deps.drain(), this.cutWindow = null, this.logWindow(EU, "cut by join"))
      }
      playable(UU) {
        const pU = this.window;
        if (null === pU || null !== pU.firstView || null !== pU.endedAtMs) return;
        const aU = this.marks(nU.c).at(-1);
        this.setFirstView(pU, void 0 !== aU && aU > pU.joinMs ? {
          atMs: aU,
          anchor: "mark"
        } : {
          atMs: UU,
          anchor: "playable event"
        }, UU)
      }
      lateStart(UU) {
        const pU = this.marks(nU.f).at(-1);
        if (void 0 === pU || pU === this.lastOpenedJoinMs || UU - pU >= VU) return;
        const aU = this.open(pU, UU, !0),
          EU = this.marks(nU.c).at(-1);
        void 0 !== EU && EU > pU && this.setFirstView(aU, {
          atMs: EU,
          anchor: "mark"
        }, UU)
      }
      hide() {
        const UU = this.window;
        null === UU || UU.hiddenLogged || (UU.hiddenLogged = !0, this.deps.drain(), this.logWindow(UU, "so far, tab hidden")), this.freezes.hide()
      }
      open(UU, pU, aU) {
        this.lastOpenedJoinMs = UU;
        const EU = {
          joinMs: UU,
          lateStart: aU,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, UU + VU - pU)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = EU, EU
      }
      setFirstView(UU, pU, aU) {
        UU.firstView = pU, clearTimeout(UU.timer);
        const EU = Math.min(pU.atMs + 2e4, UU.joinMs + VU);
        UU.timer = setTimeout(this.timedOut, Math.max(0, EU - aU))
      }
      addToWindow(UU, pU) {
        UU.frames++, UU.durationMs += pU.duration, UU.blockingMs += pU.blockingDuration, UU.scriptMs += (0, vU.s)(pU);
        for (const aU of pU.scripts) {
          const pU = qU(aU),
            EU = UU.keys.get(pU);
          void 0 !== EU ? (EU.ms += aU.duration, EU.count++) : UU.keys.size < 64 ? UU.keys.set(pU, {
            ms: aU.duration,
            count: 1,
            names: WU(aU)
          }) : UU.otherMs += aU.duration
        }
      }
      close() {
        this.deps.drain();
        const UU = this.window;
        null !== UU && (this.window = null, clearTimeout(UU.timer), this.logWindow(UU, null), this.loggedWindow = UU)
      }
      logLateFrame(UU, pU) {
        this.deps.log(`join late frame (window from ${Math.round(UU.joinMs)} ms): ${Math.round(pU.duration)} ms at ${Math.round(pU.startTime)} ms, blocking ${Math.round(pU.blockingDuration)}, script ${Math.round((0,vU.s)(pU))}`);
        const aU = (0, DU.m)(pU.scripts)[0];
        void 0 !== aU && this.deps.log(`join late s1 ${Math.round(aU.duration)} ms ${WU(aU)}`)
      }
      logWindow(UU, pU) {
        var aU;
        const EU = null !== (aU = UU.endedAtMs) && void 0 !== aU ? aU : performance.now(),
          cU = [null === UU.firstView ? "no first view yet" : `first view +${((UU.firstView.atMs-UU.joinMs)/1e3).toFixed(1)} s (${UU.firstView.anchor})`, `window ${((EU-UU.joinMs)/1e3).toFixed(1)} s`, `${UU.frames} frames ${Math.round(UU.durationMs)} ms, blocking ${Math.round(UU.blockingMs)}, script ${Math.round(UU.scriptMs)}`, `keys ${UU.keys.size} (other ${Math.round(UU.otherMs)} ms)`];
        null !== pU && cU.push(pU), this.deps.log(`join loafs${UU.lateStart?" (late start)":""}: ${cU.join(", ")}`);
        [...UU.keys.values()].sort(((UU, pU) => pU.ms - UU.ms)).slice(0, 5).forEach(((UU, pU) => {
          this.deps.log(`join s${pU+1} ${Math.round(UU.ms)} ms x${UU.count} ${UU.names}`)
        }))
      }
      logLongFrame(UU) {
        const pU = UU.startTime + UU.duration,
          aU = UU.renderStart > 0 ? pU - UU.renderStart : 0,
          EU = UU.styleAndLayoutStart > 0 ? pU - UU.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(UU.duration)} ms at ${Math.round(UU.startTime)} ms: blocking ${Math.round(UU.blockingDuration)}, script ${Math.round((0,vU.s)(UU))}, render ${Math.round(aU)}, style/layout ${Math.round(EU)}, ${UU.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, DU.m)(UU.scripts).slice(0, 3).forEach(((UU, pU) => {
          this.deps.log(`loaf s${pU+1} ${Math.round(UU.duration)} ms forced ${Math.round(UU.forcedStyleAndLayoutDuration)} ${WU(UU)}`)
        })), (0, DU.j)(UU) && this.freezes.freeze(UU, 3)
      }
    }

    function FU(UU, pU) {
      const aU = new RU({
        openMenus: pU,
        log: UU => {
          (0, dU.h)("frame", UU)
        },
        drain: () => {
          UU.drain()
        }
      });
      return "loaf" !== UU.kind || (UU.listen((UU => {
        aU.onEntry(UU)
      })), AU.n.subscribe("gameJoined", (() => {
        aU.joined(performance.now())
      })), AU.n.subscribe("gamePlayable", (() => {
        aU.playable(performance.now())
      })), (0, dU.t)((() => {
        aU.hide()
      })), aU.lateStart(performance.now())), aU
    }
    var PU = aU(1790);
    class IU {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.scripts = [], this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = UU => {
          var pU;
          const aU = UU;
          this.add(aU.startTime, aU.duration, aU.blockingDuration, (0, vU.s)(aU), aU.scripts), null === (pU = this.listener) || void 0 === pU || pU.call(this, aU)
        }, this.onLongTask = UU => {
          this.add(UU.startTime, UU.duration, 0, 0)
        }, this.loafObserver = (0, PU.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, PU.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(UU) {
        this.listener = UU
      }
      drain() {
        var UU;
        null === (UU = this.loafObserver) || void 0 === UU || UU.takeRecords().forEach(this.onLongFrame)
      }
      add(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
        this.scripts[this.next] = cU, this.entries.set([UU, pU, aU, EU], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(UU, pU) {
        if (null === this.kind) return "long tasks n/a";
        let aU = 0,
          EU = 0,
          cU = 0,
          XU = 0;
        for (let HU = 0; HU < this.size; HU++) {
          const dU = 4 * HU,
            sU = this.entries[dU] + this.entries[dU + 1];
          sU > UU && sU <= pU + 2 && (aU++, EU += this.entries[dU + 1], cU += this.entries[dU + 2], XU += this.entries[dU + 3])
        }
        const dU = "loaf" === this.kind && aU > 0 ? ` (blocking ${cU.toFixed(0)}, script ${XU.toFixed(0)})` : "";
        return `${aU} ${this.kind} ${EU.toFixed(0)} ms${dU}`
      }
      describeStraddler(UU, pU) {
        for (let aU = 0; aU < this.size; aU++) {
          const EU = 4 * aU,
            cU = this.entries[EU],
            XU = this.entries[EU + 1];
          if (cU < pU && cU + XU > pU + 2) {
            const EU = pU - Math.max(cU, UU);
            let dU = 0;
            for (const cU of this.scripts[aU]) dU += Math.max(0, Math.min(cU.startTime + cU.duration, pU) - Math.max(cU.startTime, UU));
            const HU = "loaf" === this.kind ? ` (script ${dU.toFixed(0)})` : "";
            return `${this.kind} past end ${XU.toFixed(0)} ms, ${EU.toFixed(0)} in it${HU}`
          }
        }
        return null
      }
    }
    var ZU = aU(2760),
      xU = aU(7096),
      zU = aU(2938);
    const BU = ["cube", "model", "sprite"],
      uU = 5e3;

    function YU(UU) {
      return BU.map((pU => {
        const aU = UU.filter((UU => UU.kind === pU)).length;
        return `${pU} ${aU}`
      })).join(", ")
    }
    class NU {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(UU, pU) {
        if (null === UU || 0 === UU.length) return null;
        this.icons = UU;
        for (const EU of BU) {
          const aU = UU.filter((UU => UU.kind === EU));
          aU.every((UU => {
            let {
              drawn: pU
            } = UU;
            return pU
          })) ? aU.length > 0 && !this.doneMs.has(EU) && this.doneMs.set(EU, pU) : this.doneMs.delete(EU)
        }
        if (this.blank().length > 0) return null;
        const aU = [...this.doneMs].map((UU => {
          let [pU, aU] = UU;
          return `${pU} ${Math.round(aU)} ms`
        }));
        return `creative list open to all ${UU.length} visible icons drawn: ${Math.round(pU)} ms (${YU(UU)}; last ${aU.join(", ")})`
      }
      closed(UU) {
        const pU = this.blank();
        return 0 === pU.length ? null : `creative list closed after ${Math.round(UU)} ms, ${pU.length} of ${this.icons.length} visible icons not drawn (${YU(pU)})`
      }
      blank() {
        return this.icons.filter((UU => {
          let {
            drawn: pU
          } = UU;
          return !pU
        }))
      }
    }
    const LU = new Map;

    function GU(UU) {
      if (void 0 === LU.get(UU)) {
        LU.set(UU, UU.startsWith("data:"));
        const pU = new Image,
          aU = () => {
            LU.set(UU, !0)
          };
        pU.onload = aU, pU.onerror = aU, pU.src = UU
      }
      return !0 === LU.get(UU)
    }

    function SU(UU) {
      const pU = document.querySelector(".CreativeItemSlots");
      if (null === pU || !(0, zU.b)(pU)) return null;
      const aU = pU.getBoundingClientRect(),
        EU = ZU.gameBridge.latest("inventory").player.length,
        cU = [];
      for (const sU of pU.querySelectorAll(".LazyLoadedItemWrapper")) {
        var XU, dU, HU;
        const {
          top: pU,
          bottom: hU,
          height: DU
        } = sU.getBoundingClientRect();
        if (0 === DU || hU <= aU.top || pU >= aU.bottom) continue;
        const vU = sU.querySelector("[data-inven-idx]");
        if (null === vU) return null;
        const AU = ZU.gameBridge.lookup("itemIcon", null !== (XU = (0, xU.h)(UU[Number(vU.dataset.invenIdx) - EU])) && void 0 !== XU ? XU : ""),
          nU = null !== (dU = null === (HU = vU.querySelector(".DrawnBlockIcon")) || void 0 === HU ? void 0 : HU.style.backgroundImage) && void 0 !== dU ? dU : "";
        "drawnBlock" === AU.kind ? cU.push({
          kind: "cube",
          drawn: "" !== nU
        }) : "model" === AU.kind ? cU.push({
          kind: "model",
          drawn: "" !== nU && !nU.includes(AU.url)
        }) : cU.push({
          kind: "sprite",
          drawn: GU(AU.url)
        })
      }
      return cU
    }

    function iU(UU, pU, aU) {
      const EU = new NU;
      let cU = !1;
      const XU = () => {
        const HU = performance.now() - pU;
        if (!aU()) {
          const UU = EU.closed(HU);
          return void(null !== UU && (0, dU.h)("frame", UU))
        }
        const sU = SU(UU.creativeItemIds());
        cU ||= null !== sU;
        const hU = EU.see(sU, HU);
        null !== hU ? (0, dU.h)("frame", hU) : (cU || HU < uU) && requestAnimationFrame(XU)
      };
      XU()
    }
    let jU = !1;

    function eU() {
      if (jU) return;
      jU = !0;
      let UU = 0,
        pU = !1;
      AU.n.subscribe("appManagerUpdated|menuStack", (EU => {
        const cU = "inventory" === (0, sU.y)(EU);
        if (cU && !pU) {
          const EU = ++UU,
            cU = performance.now();
          Promise.resolve().then((() => aU(40373))).then((aU => {
            iU(aU, cU, (() => pU && UU === EU))
          }))
        }
        pU = cU
      }))
    }
    var QU = aU(45239);
    const tU = 1e4;

    function JU(UU) {
      return Math.round(UU).toString()
    }

    function yU(UU, pU) {
      return UU < 0 ? "not yet" : UU < pU ? "before the join" : `+${((UU-pU)/1e3).toFixed(1)} s`
    }

    function kU(UU, pU, aU, EU, cU) {
      const XU = aU.textureMs - pU.textureMs,
        dU = aU.rasterMs - pU.rasterMs,
        HU = aU.encodeMs - pU.encodeMs,
        sU = aU.modelMs - pU.modelMs,
        hU = aU.pageDraws - pU.pageDraws,
        DU = aU.modelPageDraws - pU.modelPageDraws;
      return `icons ${UU} (${yU(cU,EU)}): page ${hU+DU} drawn (models ${DU}), ${JU(XU+dU+HU+sU)} ms main thread (textures ${JU(XU)}, raster ${JU(dU)}, encode ${JU(HU)}, models ${JU(sU)}), longest piece ${JU(aU.maxMs)} ms; worker ${aU.workerDraws-pU.workerDraws} drawn, asked ${yU(aU.workerAskedMs,EU)}, started ${yU(aU.workerStartedMs,EU)}`
    }
    let oU = !1,
      gU = null;

    function mU(UU, pU, aU) {
      (0, dU.h)("frame", kU(UU, pU, (0, QU.d)(), aU, performance.now()))
    }
    var wU = aU(13921),
      OU = aU(3971);
    const Up = 250,
      pp = 40,
      ap = 240,
      Ep = "ChatInput";
    let cp = !1;

    function Xp(UU) {
      let pU = 0;
      return aU => {
        pU >= UU || (pU++, (0, dU.h)("frame", `${aU}${pU===UU?" (last of these lines)":""}`))
      }
    }

    function dp() {
      if (cp) return;
      cp = !0;
      const UU = Xp(pp),
        pU = Xp(pp),
        aU = Xp(ap);
      let EU = 0,
        cU = !1,
        dU = 0,
        HU = 0,
        sU = 0,
        hU = 0,
        DU = null;

      function vU() {
        null !== DU && (clearTimeout(DU), DU = null), 0 !== sU && (aU(`chat keys ${sU} in ${(0,XU.b)(performance.now()-hU)} ms from ${(0,XU.b)(hU)} ms`), sU = 0, HU++)
      }

      function AU() {
        let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        EU = performance.now(), cU = !1, dU = 0, HU = 0, UU(`chat ${pU?"already open":"opened"} at ${(0,XU.b)(EU)} ms`)
      }

      function nU() {
        vU();
        const UU = performance.now();
        pU(`chat closed (${cU?"sent":"not sent"}) at ${(0,XU.b)(UU)} ms: open ${(0,XU.b)(UU-EU)} ms, ${dU} keys in ${HU} batches`)
      }(0, OU.m)((() => {
        (0, OU.d)() ? AU(): nU()
      })), (0, OU.o)((() => {
        (0, OU.d)() && (cU = !0)
      })), document.addEventListener("input", (UU => {
        (0, OU.d)() && UU.target instanceof HTMLElement && UU.target.classList.contains(Ep) && (dU++, 0 === sU && (hU = performance.now(), DU = setTimeout(vU, Up)), sU++)
      }), {
        capture: !0,
        passive: !0
      }), (0, OU.d)() && AU(!0)
    }
    var Hp = aU(45232),
      sp = aU(55282);

    function hp(UU, pU) {
      const aU = [`chunks +${(0,sp.b)(UU.chunksReceived,pU.chunksReceived)} got`, `+${(0,sp.b)(UU.chunksCancelled,pU.chunksCancelled)} cancelled`];
      UU.chunksStored >= 0 && aU.push(`${UU.chunksStored} stored`);
      const EU = `jobs +${(0,sp.b)(UU.jobsSent,pU.jobsSent)} sent, +${(0,sp.b)(UU.jobsDone,pU.jobsDone)} done, ${UU.jobsInFlight} in flight`;
      return `${aU.join(", ")}; ${EU}; workers ${UU.workersLive} live, ${UU.workersRetired} retired`
    }
    class Dp {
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
        }, this.lastMs = 0, this.hidden = new Hp.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(UU) {
        this.source = UU
      }
      start(UU) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = UU
      }
      take(UU) {
        var pU;
        const aU = [];
        if (!0 === (null === (pU = this.source) || void 0 === pU ? void 0 : pU.call(this, this.now)) && (EU = this.now, cU = this.before, EU.chunksReceived !== cU.chunksReceived || EU.chunksCancelled !== cU.chunksCancelled || EU.chunksStored !== cU.chunksStored || EU.jobsSent !== cU.jobsSent || EU.jobsDone !== cU.jobsDone || EU.jobsInFlight !== cU.jobsInFlight || EU.workersLive !== cU.workersLive || EU.workersRetired !== cU.workersRetired)) {
          aU.push(hp(this.now, this.before));
          const UU = this.before;
          this.before = this.now, this.now = UU
        }
        var EU, cU;
        const XU = this.hidden.totals(UU),
          dU = XU.changes - this.hiddenBefore.changes,
          HU = XU.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((dU > 0 || HU > 0) && (aU.push((0, Hp.f)({
            changes: dU,
            hiddenMs: HU
          })), this.hiddenBefore = XU), 0 === aU.length) return null;
        const sU = `load ${Math.round((UU-this.lastMs)/1e3)}s: ${aU.join("; ")}`;
        return this.lastMs = UU, sU
      }
    }
    class vp {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(UU, pU, aU) {
        this.count++, "paced" === UU ? this.paced++ : "skipped" === UU && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = pU, this.longestAhead = aU)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const UU = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${UU} other, longest ${this.longest} in ${(0,XU.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Ap = 4294967295,
      np = 6e4;

    function Mp(UU) {
      return UU.total = -1, UU.images = -1, UU.largest = -1, UU.growth = -1, UU
    }

    function Kp(UU) {
      return UU >= 0 ? Math.ceil(UU / 1024) : "n/a"
    }

    function Vp(UU, pU, aU) {
      null === pU ? (0, dU.h)("frame", UU) : UU.length + 2 + pU.length <= 360 ? (0, dU.h)("frame", `${UU}; ${pU}`) : ((0, dU.h)("frame", UU), (0, dU.h)("frame", `${aU}: ${pU}`))
    }

    function bp(UU) {
      return `uploaded ${UU.opened.total} bytes, frame before ${pU=UU.before.total,pU>=0?pU:"n/a"}`;
      var pU
    }

    function Cp(UU) {
      const {
        opened: pU,
        before: aU
      } = UU, EU = UU.join > 0 ? `${Math.round(UU.sinceJoinMs)} ms into join ${UU.join}` : "join n/a";
      return `KiB images ${Kp(pU.images)}+${Kp(aU.images)}, largest ${Kp(Math.max(pU.largest,aU.largest))}, growth ${Kp(pU.growth)}+${Kp(aU.growth)}, after ${Kp(UU.after)}; ${EU}`
    }
    class rp {
      constructor() {
        this.current = Mp({}), this.before = Mp({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        return this.endJoin(UU), this.join++, this.joinedMs = pU, this.missedMs = UU - pU, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(UU) {
        return this.join > 0 && UU - this.joinedMs < np
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = UU - this.joinedMs;
        if (this.joinOpen && !(pU && aU < np) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const UU = this.missedMs > 0 ? `, its first ${(0,XU.b)(this.missedMs/1e3)} s not counted` : "";
          (0, dU.h)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,XU.b)(Math.min(aU,np)/1e3)} s${UU}`)
        }
      }
      drawn(UU) {
        const pU = this.current;
        this.current = Mp(this.before), this.before = UU ? pU : Mp(pU), UU || (this.pause = null)
      }
      frame(UU, pU, aU, cU) {
        const XU = null === UU ? Ap : UU.headerWord(EU.mb.UploadBytes);
        if (null === UU || XU === Ap) return;
        if (this.joinOpen && this.inJoinWindow(pU) && (this.joinBytes = Math.max(this.joinBytes, 0) + XU, aU && this.joinFrames++), !cU) return;
        const dU = this.current;
        dU.total = Math.max(dU.total, 0) + XU, dU.images = Math.max(dU.images, 0) + UU.headerWord(EU.mb.UploadImageBytes), dU.largest = Math.max(dU.largest, UU.headerWord(EU.mb.UploadLargestImage)), dU.growth = Math.max(dU.growth, 0) + UU.headerWord(EU.mb.GrowthCopyBytes), null !== this.pause && (this.pause.after = dU.total)
      }
      closed(UU, pU) {
        this.pause = null;
        const {
          current: aU,
          before: EU
        } = this;
        if (UU >= 2e3 || aU.total < 0 || EU.total < 0 || !this.inJoinWindow(pU)) return;
        const cU = (aU.total + EU.total) / 1048576;
        this.sizes[cU < .5 ? 0 : cU <= 2 ? 1 : cU <= 4 ? 2 : cU <= 8 ? 3 : 4]++
      }
      longFrame(UU, pU) {
        if (!this.counted()) return null;
        const aU = Math.max(0, pU - UU - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: aU
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: UU
        } = this, pU = UU.some((UU => UU > 0)) ? `upload MiB .5/2/4/8: ${UU.join("/")}` : null;
        return UU.fill(0), pU
      }
    }
    const Tp = 2e4,
      fp = 5e3,
      Wp = 6e4,
      qp = 250,
      lp = 10,
      Rp = 6e4,
      Fp = 40,
      Pp = 2,
      Ip = 8192;

    function Zp(UU) {
      return UU.mainMs = 0, UU.renderMs = 0, UU.ticks = 0, UU.tickMs = 0, UU.rafs = 0, UU.pendingBefore = -1, UU.pendingMax = -1, UU.pendingAfter = -1, UU
    }

    function xp() {
      return Zp({})
    }
    class zp {
      constructor() {
        this.intervals = new Float64Array(Ip), this.totals = xp(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new vp, this.shown = 0, this.dropped = 0
      }
      reset() {
        Zp(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Bp() {
      var UU, pU;
      const aU = hU.d.stack();
      return [null !== (UU = null === (pU = (0, HU.g)(aU)) || void 0 === pU ? void 0 : pU.toLowerCase()) && void 0 !== UU ? UU : null, (0, sU.y)(aU)].filter((UU => null !== UU)).join("+") || "none"
    }
    class Yp {
      constructor() {
        this.longTasks = new IU, this.loafScripts = FU(this.longTasks, Bp), this.summary = new zp, this.current = xp(), this.uploads = new rp, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = lp, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Dp, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (UU, pU, aU, cU, XU, dU) => {
          this.ahead = UU.headerWord(EU.mb.Pacing) & EU.Qb.AheadMask, this.frame(pU, aU, cU, XU, UU.headerWord(EU.mb.RenderUs) / 1e3, UU.headerWord(EU.mb.TicksRun), dU, UU.headerWord(EU.mb.RenderPending), UU)
        }, this.wasmPeekPaced = UU => {
          const pU = performance.now();
          this.frame(pU, pU, "paced", UU, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (UU, pU, aU) => {
          this.frame(UU, pU, "drawn", aU, pU - UU, 0, 0, -1)
        }, this.jsTick = UU => {
          this.current.mainMs += UU, this.current.ticks++, this.current.tickMs += UU
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const UU = performance.now();
          let pU = 0;
          this.longTasks.drain();
          for (const aU of this.waiting) {
            if (aU.dueMs > UU) {
              this.waiting[pU++] = aU;
              continue
            }
            const EU = [`long frame ${(0,XU.b)(aU.intervalMs)} ms ending at ${(0,XU.b)(aU.endMs)} ms: main ${(0,XU.b)(aU.mainMs)} (render ${(0,XU.b)(aU.renderMs)}, ${aU.ticks} ticks ${(0,XU.b)(aU.tickMs)}), outside ${(0,XU.b)(aU.intervalMs-aU.mainMs)}`, `${aU.rafs} rafs`];
            aU.pendingBefore >= 0 && EU.push(`pending ${aU.pendingBefore} -> ${aU.pendingAfter} (max ${aU.pendingMax})`), EU.push(this.longTasks.describe(aU.endMs - aU.intervalMs, aU.endMs));
            const cU = this.longTasks.describeStraddler(aU.endMs - aU.intervalMs, aU.endMs);
            null !== cU && EU.push(cU), null !== aU.uploads && EU.push(bp(aU.uploads)), Vp(EU.join("; "), aU.uploads && Cp(aU.uploads), `long frame ending at ${(0,XU.b)(aU.endMs)} ms`)
          }
          this.waiting.length = pU, pU > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - UU))
        }, this.flush = () => {
          this.flushTimer = null;
          const UU = performance.now(),
            pU = Math.round((UU - this.lastFlushMs) / 1e3);
          this.lastFlushMs = UU, this.scheduleFlush();
          if (this.logSummary(pU) || this.inGameSinceFlush) {
            const pU = this.loadLine.take(UU);
            null !== pU && (0, dU.h)("frame", pU)
          }
          this.uploads.endJoin(UU, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(UU, pU) {
        var aU;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, dU.h)("frame", `start: ${UU} client, ${pU}, dpr ${window.devicePixelRatio}, long tasks ${null!==(aU=this.longTasks.kind)&&void 0!==aU?aU:"n/a"}; a summary each ${Tp/1e3} s in game (${fp/1e3} s for the first ${Wp/1e3} s), outliers over ${qp} ms`)
      }
      setLoadCounts(UU) {
        this.loadLine.setSource(UU)
      }
      joined() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), UU && (this.joinLines = this.uploads.joined(this.startedMs, pU) <= Pp ? Fp : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const UU = performance.now() - this.startedMs < Wp;
        this.flushTimer = setTimeout(this.flush, UU ? fp : Tp)
      }
      frame(UU, pU, aU, EU, XU, dU, HU, sU) {
        let hU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const DU = (0, cU.e)(aU);
        if (!EU) return this.uploads.frame(hU, UU, DU, !1), this.restart(), void(this.lastPending = sU);
        const vU = this.current;
        if (DU) {
          const pU = this.lastDrawnStartMs >= 0;
          pU && (vU.pendingAfter = this.lastPending, this.closeInterval(UU - this.lastDrawnStartMs, UU)), this.lastDrawnStartMs = UU, Zp(vU).pendingBefore = this.lastPending, this.uploads.drawn(pU), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(aU, pU - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(hU, UU, DU, !0), vU.mainMs += pU - UU, vU.renderMs += XU, vU.ticks += dU, vU.tickMs += HU, vU.pendingMax = Math.max(vU.pendingMax, sU), this.lastPending = sU, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, sU)
      }
      closeInterval(UU, pU) {
        const aU = this.summary,
          EU = this.current;
        aU.frames < Ip && (aU.intervals[aU.frames] = UU), aU.frames++, aU.maxMs = Math.max(aU.maxMs, UU), (0, wU.v)(UU), this.uploads.closed(UU, pU);
        const cU = aU.totals;
        cU.mainMs += EU.mainMs, cU.renderMs += EU.renderMs, cU.ticks += EU.ticks, cU.tickMs += EU.tickMs, cU.rafs += EU.rafs, UU > 50 && aU.slow++, UU > qp && this.outlier(UU, pU)
      }
      outlier(UU, pU) {
        const aU = Math.floor((pU - this.lastRefillMs) / Rp);
        if (aU > 0 && (this.tokens = Math.min(lp, this.tokens + aU), this.lastRefillMs += aU * Rp), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(pU))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: pU,
          intervalMs: UU,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(UU, pU)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(UU) {
        const pU = this.summary,
          aU = pU.totals;
        if (0 === pU.frames) return pU.undrawn.count > 0 && (0, dU.h)("frame", `${UU}s: no frames drawn, ${pU.undrawn.describe()}; pending max ${aU.pendingMax}`), pU.undrawn.count > 0;
        const EU = pU.intervals.subarray(0, Math.min(pU.frames, Ip)).sort(),
          cU = [`${pU.frames} frames, median ${(0,XU.b)((0,XU.d)(EU,.5))} p95 ${(0,XU.b)((0,XU.d)(EU,.95))} max ${(0,XU.b)(pU.maxMs)} ms, ${pU.slow} over 50, ${pU.shown+pU.dropped} over ${qp}`, `${aU.rafs} rafs, ${pU.undrawn.describe()}`, `main ${(0,XU.b)(aU.mainMs)} ms (render ${(0,XU.b)(aU.renderMs)}, ${aU.ticks} ticks ${(0,XU.b)(aU.tickMs)})`];
        return aU.pendingMax >= 0 && cU.push(`pending max ${aU.pendingMax}`), this.ahead >= 0 && cU.push(`${this.ahead} frames ahead`), cU.push(`outliers ${pU.shown} logged, ${pU.dropped} dropped`), this.loafScripts.dropped > 0 && cU.push(`loaf lines dropped ${this.loafScripts.dropped}`), Vp(`${UU}s: ${cU.join("; ")}`, this.uploads.takeSizes(), `${UU}s`), !0
      }
    }
    let Np = null;

    function Lp(UU, pU) {
      return Np ??= new Yp, (0, wU.J)(pU.split(",", 1)[0]), oU || (oU = !0, AU.n.subscribe("gameJoined", (() => {
        null !== gU && (clearTimeout(gU), gU = null)
      })), AU.n.subscribe("gamePlayable", (() => {
        const UU = (0, QU.g)();
        null !== UU ? (mU("at playable", UU.atJoin, UU.joinedMs), gU = setTimeout((() => {
          gU = null, mU(tU / 1e3 + " s after playable", UU.atJoin, UU.joinedMs)
        }), tU)) : (0, dU.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), eU(), (0, wU.L)(), dp(), Np.start(UU, pU), Np
    }
  },
  8471: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => nU,
      g: () => hU,
      j: () => MU
    });
    var EU = aU(1685),
      cU = aU(1436);
    const XU = 300,
      dU = 2e3,
      HU = 500,
      sU = 40;

    function hU(UU) {
      const pU = UU.findLast((UU => "dialog" !== UU.kind));
      return void 0 === pU ? null : (0, cU.x)(pU)
    }

    function DU(UU) {
      const pU = (null !== UU && void 0 !== UU ? UU : "").trim().replace(/[\s=,:]+/g, ".").slice(0, sU);
      return "" === pU ? "-" : pU
    }

    function vU(UU, pU) {
      const aU = [...UU].filter((UU => {
        let [, aU] = UU;
        return pU - aU <= dU
      })).sort(((UU, pU) => pU[1] - UU[1])).map((UU => {
        let [aU, EU] = UU;
        return `${aU}:${Math.max(0,Math.round(pU-EU))}`
      }));
      return aU.length > 0 ? `recent=${aU.join(",")}` : "via=programmatic"
    }

    function AU(UU) {
      return UU ? "1" : "0"
    }

    function nU(UU) {
      const pU = new Map;
      let aU = 0,
        EU = UU.everythingMenu(),
        cU = UU.inGameMenu(),
        dU = "inventory" === cU && UU.chestOpen(),
        sU = null,
        hU = !1;
      const nU = pU => {
          if (!hU) {
            if (aU === XU) return hU = !0, void UU.log(`menu line cap reached: ${XU} lines logged this page load`);
            aU++, UU.log(pU)
          }
        },
        MU = () => {
          const pU = UU.page();
          return `locked=${AU(pU.locked)} hidden=${AU(pU.hidden)} focus=${AU(pU.focused)}`
        },
        KU = aU => {
          UU.defer((() => {
            nU(`${aU} ${vU(pU,UU.now())} ${MU()}`)
          }))
        };
      return {
        signal: aU => {
          pU.set(aU, UU.now())
        },
        everythingMenuChanged: UU => {
          const pU = EU;
          EU = UU, null === pU && null !== UU ? KU(`menu open name=${DU(UU)}`) : null !== pU && null === UU && KU(`menu close name=${DU(pU)}`)
        },
        inGameMenuChanged: pU => {
          const aU = cU;
          if (cU = pU, "inventory" === pU) return void(dU = UU.chestOpen() || null !== sU && UU.now() - sU <= HU);
          const EU = "inventory" === aU && (dU || UU.chestOpen());
          dU = !1, EU && KU(`chest close to=${DU(pU)} menu=${DU(UU.everythingMenu())} alive=${AU(UU.alive())}`)
        },
        chestToggled: aU => {
          if (!aU) return void pU.set("serverClose", UU.now());
          sU = UU.now();
          KU(`chest open again=${AU("inventory"===cU)}`)
        }
      }
    }

    function MU(UU) {
      return "Escape" === UU.key ? "escape" : (0, EU.h)(UU.target) ? null : "Tab" === UU.key ? "tab" : "key"
    }
  },
  45303: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      f: () => EU
    });
    const EU = "bloxd-wasm-joined",
      cU = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);