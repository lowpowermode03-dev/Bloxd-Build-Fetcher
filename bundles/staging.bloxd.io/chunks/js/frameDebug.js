export const id = 44;
export const ids = [44];
export const modules = {
  66261: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      EXTRA_LINES_JOINS: () => WE,
      FIRST_SUMMARIES_FOR_MS: () => FE,
      FIRST_SUMMARY_MS: () => CE,
      FrameDebugLog: () => GE,
      JOIN_EXTRA_LINES: () => bE,
      OUTLIER_BURST: () => VE,
      OUTLIER_MS: () => jE,
      OUTLIER_REFILL_MS: () => eE,
      SUMMARY_MS: () => SE,
      startFrameDebug: () => KE
    });
    var cD = aD(8578),
      mD = aD(8568),
      kD = aD(13752),
      TD = aD(2381),
      vD = aD(8345),
      nD = aD(1415),
      sD = aD(1407),
      ID = aD(1729),
      uD = aD(1723),
      yD = aD(28),
      SD = aD(45150);
    class CD {
      constructor(DD) {
        this.log = DD, this.unread = new Set
      }
      freeze(DD, ED) {
        for (const mD of function(DD, ED) {
            const aD = (0, ID.d)(DD),
              cD = [`loaf split: render start ${DD.renderStart>0?`${Math.round(DD.renderStart-DD.startTime)} ms`:"none"}, first UI event ${null===aD?"none":`${aD} ms`}, scripts (start ms type)`];
            for (const mD of (0, ID.l)(DD, ED, 40)) {
              const DD = `${cD[cD.length-1]}, ${mD}`;
              DD.length <= 340 ? cD[cD.length - 1] = DD : cD.push(`loaf split: ${mD}`)
            }
            return cD
          }(DD, ED)) this.log(mD);
        const aD = `loaf press (frame at ${Math.round(DD.startTime)} ms)`,
          cD = new ID.b(DD, (DD => {
            this.unread.delete(cD), DD.slice(0, 6).forEach((DD => {
              this.log(`${aD}: ${DD}`)
            })), 0 === DD.length ? this.log(`${aD}: none reported yet`) : DD.length > 6 && this.log(`${aD}: ${DD.length-6} more`)
          }));
        this.unread.add(cD)
      }
      hide() {
        for (const DD of this.unread) DD.read()
      }
    }
    const FD = 9e4;

    function jD(DD) {
      requestAnimationFrame((() => {
        setTimeout(DD, 0)
      }))
    }

    function VD(DD) {
      return performance.getEntriesByName(DD, "mark").map((DD => DD.startTime))
    }

    function eD(DD) {
      return function(DD) {
        if (DD.length <= 70) return DD;
        const ED = Math.floor(33.5);
        return `${DD.slice(0,ED)}...${DD.slice(DD.length-(67-ED))}`
      }(DD.replace(/^https?:\/\//, ""))
    }

    function bD(DD) {
      return {
        source: (0, uD.p)(DD.sourceURL, 1 / 0),
        invoker: (0, uD.k)(DD.invoker, DD.invokerType, 1 / 0)
      }
    }

    function WD(DD) {
      const {
        source: ED,
        invoker: aD
      } = bD(DD), cD = [DD.invokerType || "-"];
      aD !== ED && cD.push(eD(aD)), cD.push(`src ${""===ED?"-":eD(ED)}`), DD.sourceCharPosition >= 0 && cD.push(`@${DD.sourceCharPosition}`);
      const mD = (0, uD.i)(DD.sourceFunctionName).slice(0, 70);
      return "" !== mD && cD.push(`fn ${mD}`), cD.join(" ")
    }

    function wD(DD) {
      const {
        source: ED,
        invoker: aD
      } = bD(DD);
      return [DD.invokerType, aD, ED, DD.sourceFunctionName, DD.sourceCharPosition].join("\n")
    }

    function MD(DD, ED) {
      const aD = ED.startTime + ED.duration;
      return aD > DD.joinMs && aD <= DD.untilMs && (null === DD.endedAtMs || ED.startTime <= DD.endedAtMs)
    }
    class AD {
      constructor(DD) {
        var ED, aD;
        this.deps = DD, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const DD = this.window;
          if (null === DD) return;
          DD.endedAtMs = performance.now();
          const ED = () => {
            this.window === DD && this.close()
          };
          DD.timer = setTimeout(ED, 15e3), this.afterNextFrame(ED)
        }, this.marks = null !== (ED = DD.marks) && void 0 !== ED ? ED : VD, this.afterNextFrame = null !== (aD = DD.afterNextFrame) && void 0 !== aD ? aD : jD, this.freezes = new CD(DD.log)
      }
      onEntry(DD) {
        const ED = DD.startTime + DD.duration,
          aD = this.window,
          cD = this.cutWindow,
          mD = this.loggedWindow;
        if (null !== cD && MD(cD, DD) ? this.addToWindow(cD, DD) : null !== aD && MD(aD, DD) ? this.addToWindow(aD, DD) : null !== mD && MD(mD, DD) && mD.lateFrames < 3 && (mD.lateFrames++, this.logLateFrame(mD, DD)), Math.max(DD.blockingDuration, (0, uD.n)(DD)) < 1e3) return;
        const kD = this.marks(SD.g)[0];
        void 0 === kD || ED <= kD || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(DD)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(DD) {
        var ED;
        const aD = null !== (ED = this.marks(SD.g).at(-1)) && void 0 !== ED ? ED : DD;
        if (aD === this.lastOpenedJoinMs) return;
        const cD = this.window;
        this.open(aD, DD, !1), null !== cD && (clearTimeout(cD.timer), cD.untilMs = aD, this.cutWindow = cD, this.deps.drain(), this.cutWindow = null, this.logWindow(cD, "cut by join"))
      }
      playable(DD) {
        const ED = this.window;
        if (null === ED || null !== ED.firstView || null !== ED.endedAtMs) return;
        const aD = this.marks(SD.d).at(-1);
        this.setFirstView(ED, void 0 !== aD && aD > ED.joinMs ? {
          atMs: aD,
          anchor: "mark"
        } : {
          atMs: DD,
          anchor: "playable event"
        }, DD)
      }
      lateStart(DD) {
        const ED = this.marks(SD.g).at(-1);
        if (void 0 === ED || ED === this.lastOpenedJoinMs || DD - ED >= FD) return;
        const aD = this.open(ED, DD, !0),
          cD = this.marks(SD.d).at(-1);
        void 0 !== cD && cD > ED && this.setFirstView(aD, {
          atMs: cD,
          anchor: "mark"
        }, DD)
      }
      hide() {
        const DD = this.window;
        null === DD || DD.hiddenLogged || (DD.hiddenLogged = !0, this.deps.drain(), this.logWindow(DD, "so far, tab hidden")), this.freezes.hide()
      }
      open(DD, ED, aD) {
        this.lastOpenedJoinMs = DD;
        const cD = {
          joinMs: DD,
          lateStart: aD,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, DD + FD - ED)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = cD, cD
      }
      setFirstView(DD, ED, aD) {
        DD.firstView = ED, clearTimeout(DD.timer);
        const cD = Math.min(ED.atMs + 2e4, DD.joinMs + FD);
        DD.timer = setTimeout(this.timedOut, Math.max(0, cD - aD))
      }
      addToWindow(DD, ED) {
        DD.frames++, DD.durationMs += ED.duration, DD.blockingMs += ED.blockingDuration, DD.scriptMs += (0, uD.n)(ED);
        for (const aD of ED.scripts) {
          const ED = wD(aD),
            cD = DD.keys.get(ED);
          void 0 !== cD ? (cD.ms += aD.duration, cD.count++) : DD.keys.size < 64 ? DD.keys.set(ED, {
            ms: aD.duration,
            count: 1,
            names: WD(aD)
          }) : DD.otherMs += aD.duration
        }
      }
      close() {
        this.deps.drain();
        const DD = this.window;
        null !== DD && (this.window = null, clearTimeout(DD.timer), this.logWindow(DD, null), this.loggedWindow = DD)
      }
      logLateFrame(DD, ED) {
        this.deps.log(`join late frame (window from ${Math.round(DD.joinMs)} ms): ${Math.round(ED.duration)} ms at ${Math.round(ED.startTime)} ms, blocking ${Math.round(ED.blockingDuration)}, script ${Math.round((0,uD.n)(ED))}`);
        const aD = (0, ID.k)(ED.scripts)[0];
        void 0 !== aD && this.deps.log(`join late s1 ${Math.round(aD.duration)} ms ${WD(aD)}`)
      }
      logWindow(DD, ED) {
        var aD;
        const cD = null !== (aD = DD.endedAtMs) && void 0 !== aD ? aD : performance.now(),
          mD = [null === DD.firstView ? "no first view yet" : `first view +${((DD.firstView.atMs-DD.joinMs)/1e3).toFixed(1)} s (${DD.firstView.anchor})`, `window ${((cD-DD.joinMs)/1e3).toFixed(1)} s`, `${DD.frames} frames ${Math.round(DD.durationMs)} ms, blocking ${Math.round(DD.blockingMs)}, script ${Math.round(DD.scriptMs)}`, `keys ${DD.keys.size} (other ${Math.round(DD.otherMs)} ms)`];
        null !== ED && mD.push(ED), this.deps.log(`join loafs${DD.lateStart?" (late start)":""}: ${mD.join(", ")}`);
        [...DD.keys.values()].sort(((DD, ED) => ED.ms - DD.ms)).slice(0, 5).forEach(((DD, ED) => {
          this.deps.log(`join s${ED+1} ${Math.round(DD.ms)} ms x${DD.count} ${DD.names}`)
        }))
      }
      logLongFrame(DD) {
        const ED = DD.startTime + DD.duration,
          aD = DD.renderStart > 0 ? ED - DD.renderStart : 0,
          cD = DD.styleAndLayoutStart > 0 ? ED - DD.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(DD.duration)} ms at ${Math.round(DD.startTime)} ms: blocking ${Math.round(DD.blockingDuration)}, script ${Math.round((0,uD.n)(DD))}, render ${Math.round(aD)}, style/layout ${Math.round(cD)}, ${DD.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, ID.k)(DD.scripts).slice(0, 3).forEach(((DD, ED) => {
          this.deps.log(`loaf s${ED+1} ${Math.round(DD.duration)} ms forced ${Math.round(DD.forcedStyleAndLayoutDuration)} ${WD(DD)}`)
        })), (0, ID.e)(DD) && this.freezes.freeze(DD, 3)
      }
    }
    var PD = aD(1734);
    class ND {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.scripts = [], this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = DD => {
          var ED;
          const aD = DD;
          this.add(aD.startTime, aD.duration, aD.blockingDuration, (0, uD.n)(aD), aD.scripts), null === (ED = this.listener) || void 0 === ED || ED.call(this, aD)
        }, this.onLongTask = DD => {
          this.add(DD.startTime, DD.duration, 0, 0)
        }, this.loafObserver = (0, PD.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, PD.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(DD) {
        this.listener = DD
      }
      drain() {
        var DD;
        null === (DD = this.loafObserver) || void 0 === DD || DD.takeRecords().forEach(this.onLongFrame)
      }
      add(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
        this.scripts[this.next] = mD, this.entries.set([DD, ED, aD, cD], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(DD, ED) {
        if (null === this.kind) return "long tasks n/a";
        let aD = 0,
          cD = 0,
          mD = 0,
          kD = 0;
        for (let vD = 0; vD < this.size; vD++) {
          const TD = 4 * vD,
            nD = this.entries[TD] + this.entries[TD + 1];
          nD > DD && nD <= ED + 2 && (aD++, cD += this.entries[TD + 1], mD += this.entries[TD + 2], kD += this.entries[TD + 3])
        }
        const TD = "loaf" === this.kind && aD > 0 ? ` (blocking ${mD.toFixed(0)}, script ${kD.toFixed(0)})` : "";
        return `${aD} ${this.kind} ${cD.toFixed(0)} ms${TD}`
      }
      describeStraddler(DD, ED) {
        for (let aD = 0; aD < this.size; aD++) {
          const cD = 4 * aD,
            mD = this.entries[cD],
            kD = this.entries[cD + 1];
          if (mD < ED && mD + kD > ED + 2) {
            const cD = ED - Math.max(mD, DD);
            let TD = 0;
            for (const mD of this.scripts[aD]) TD += Math.max(0, Math.min(mD.startTime + mD.duration, ED) - Math.max(mD.startTime, DD));
            const vD = "loaf" === this.kind ? ` (script ${TD.toFixed(0)})` : "";
            return `${this.kind} past end ${kD.toFixed(0)} ms, ${cD.toFixed(0)} in it${vD}`
          }
        }
        return null
      }
    }
    var GD = aD(2772),
      tD = aD(6974),
      KD = aD(2927);
    const HD = ["cube", "model", "sprite"],
      QD = 5e3;

    function rD(DD) {
      return HD.map((ED => {
        const aD = DD.filter((DD => DD.kind === ED)).length;
        return `${ED} ${aD}`
      })).join(", ")
    }
    class qD {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(DD, ED) {
        if (null === DD || 0 === DD.length) return null;
        this.icons = DD;
        for (const cD of HD) {
          const aD = DD.filter((DD => DD.kind === cD));
          aD.every((DD => {
            let {
              drawn: ED
            } = DD;
            return ED
          })) ? aD.length > 0 && !this.doneMs.has(cD) && this.doneMs.set(cD, ED) : this.doneMs.delete(cD)
        }
        if (this.blank().length > 0) return null;
        const aD = [...this.doneMs].map((DD => {
          let [ED, aD] = DD;
          return `${ED} ${Math.round(aD)} ms`
        }));
        return `creative list open to all ${DD.length} visible icons drawn: ${Math.round(ED)} ms (${rD(DD)}; last ${aD.join(", ")})`
      }
      closed(DD) {
        const ED = this.blank();
        return 0 === ED.length ? null : `creative list closed after ${Math.round(DD)} ms, ${ED.length} of ${this.icons.length} visible icons not drawn (${rD(ED)})`
      }
      blank() {
        return this.icons.filter((DD => {
          let {
            drawn: ED
          } = DD;
          return !ED
        }))
      }
    }
    const BD = new Map;

    function JD(DD) {
      if (void 0 === BD.get(DD)) {
        BD.set(DD, DD.startsWith("data:"));
        const ED = new Image,
          aD = () => {
            BD.set(DD, !0)
          };
        ED.onload = aD, ED.onerror = aD, ED.src = DD
      }
      return !0 === BD.get(DD)
    }

    function RD(DD, ED, aD) {
      const cD = new qD;
      let mD = !1;
      const kD = () => {
        const vD = performance.now() - ED;
        if (!aD()) {
          const DD = cD.closed(vD);
          return void(null !== DD && (0, TD.k)("frame", DD))
        }
        const nD = function(DD) {
          const ED = document.querySelector(".CreativeItemSlots");
          if (null === ED || !(0, KD.b)(ED)) return null;
          const aD = ED.getBoundingClientRect(),
            cD = GD.gameBridge.latest("inventory").player.length,
            mD = [];
          for (const nD of ED.querySelectorAll(".LazyLoadedItemWrapper")) {
            var kD, TD, vD;
            const {
              top: ED,
              bottom: sD,
              height: ID
            } = nD.getBoundingClientRect();
            if (0 === ID || sD <= aD.top || ED >= aD.bottom) continue;
            const uD = nD.querySelector("[data-inven-idx]");
            if (null === uD) return null;
            const yD = GD.gameBridge.lookup("itemIcon", null !== (kD = (0, tD.e)(DD[Number(uD.dataset.invenIdx) - cD])) && void 0 !== kD ? kD : ""),
              SD = null !== (TD = null === (vD = uD.querySelector(".DrawnBlockIcon")) || void 0 === vD ? void 0 : vD.style.backgroundImage) && void 0 !== TD ? TD : "";
            "drawnBlock" === yD.kind ? mD.push({
              kind: "cube",
              drawn: "" !== SD
            }) : "model" === yD.kind ? mD.push({
              kind: "model",
              drawn: "" !== SD && !SD.includes(yD.url)
            }) : mD.push({
              kind: "sprite",
              drawn: JD(yD.url)
            })
          }
          return mD
        }(DD.creativeItemIds());
        mD ||= null !== nD;
        const sD = cD.see(nD, vD);
        null !== sD ? (0, TD.k)("frame", sD) : (mD || vD < QD) && requestAnimationFrame(kD)
      };
      kD()
    }
    let XD = !1;
    var oD = aD(45091);
    const LD = 1e4;

    function xD(DD) {
      return Math.round(DD).toString()
    }

    function iD(DD, ED) {
      return DD < 0 ? "not yet" : DD < ED ? "before the join" : `+${((DD-ED)/1e3).toFixed(1)} s`
    }
    let zD = !1,
      fD = null;

    function lD(DD, ED, aD) {
      (0, TD.k)("frame", function(DD, ED, aD, cD, mD) {
        const kD = aD.textureMs - ED.textureMs,
          TD = aD.rasterMs - ED.rasterMs,
          vD = aD.encodeMs - ED.encodeMs,
          nD = aD.modelMs - ED.modelMs,
          sD = aD.pageDraws - ED.pageDraws,
          ID = aD.modelPageDraws - ED.modelPageDraws;
        return `icons ${DD} (${iD(mD,cD)}): page ${sD+ID} drawn (models ${ID}), ${xD(kD+TD+vD+nD)} ms main thread (textures ${xD(kD)}, raster ${xD(TD)}, encode ${xD(vD)}, models ${xD(nD)}), longest piece ${xD(aD.maxMs)} ms; worker ${aD.workerDraws-ED.workerDraws} drawn, asked ${iD(aD.workerAskedMs,cD)}, started ${iD(aD.workerStartedMs,cD)}`
      }(DD, ED, (0, oD.c)(), aD, performance.now()))
    }
    var hD = aD(13739),
      YD = aD(43089);
    const UD = 250,
      pD = 40,
      gD = 240,
      ZD = "ChatInput";
    let OD = !1;

    function dD(DD) {
      let ED = 0;
      return aD => {
        ED >= DD || (ED++, (0, TD.k)("frame", `${aD}${ED===DD?" (last of these lines)":""}`))
      }
    }

    function DE() {
      if (OD) return;
      OD = !0;
      const DD = dD(pD),
        ED = dD(pD),
        aD = dD(gD);
      let cD = 0,
        mD = !1,
        TD = 0,
        vD = 0,
        nD = 0,
        sD = 0,
        ID = null;

      function uD() {
        null !== ID && (clearTimeout(ID), ID = null), 0 !== nD && (aD(`chat keys ${nD} in ${(0,kD.c)(performance.now()-sD)} ms from ${(0,kD.c)(sD)} ms`), nD = 0, vD++)
      }

      function yD() {
        let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        cD = performance.now(), mD = !1, TD = 0, vD = 0, DD(`chat ${ED?"already open":"opened"} at ${(0,kD.c)(cD)} ms`)
      }(0, YD.i)((() => {
        (0, YD.e)() ? yD(): function() {
          uD();
          const DD = performance.now();
          ED(`chat closed (${mD?"sent":"not sent"}) at ${(0,kD.c)(DD)} ms: open ${(0,kD.c)(DD-cD)} ms, ${TD} keys in ${vD} batches`)
        }()
      })), (0, YD.k)((() => {
        (0, YD.e)() && (mD = !0)
      })), document.addEventListener("input", (DD => {
        (0, YD.e)() && DD.target instanceof HTMLElement && DD.target.classList.contains(ZD) && (TD++, 0 === nD && (sD = performance.now(), ID = setTimeout(uD, UD)), nD++)
      }), {
        capture: !0,
        passive: !0
      }), (0, YD.e)() && yD(!0)
    }
    var EE = aD(45086),
      aE = aD(55097);
    class cE {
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
        }, this.lastMs = 0, this.hidden = new EE.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(DD) {
        this.source = DD
      }
      start(DD) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = DD
      }
      take(DD) {
        var ED;
        const aD = [];
        if (!0 === (null === (ED = this.source) || void 0 === ED ? void 0 : ED.call(this, this.now)) && (cD = this.now, mD = this.before, cD.chunksReceived !== mD.chunksReceived || cD.chunksCancelled !== mD.chunksCancelled || cD.chunksStored !== mD.chunksStored || cD.jobsSent !== mD.jobsSent || cD.jobsDone !== mD.jobsDone || cD.jobsInFlight !== mD.jobsInFlight || cD.workersLive !== mD.workersLive || cD.workersRetired !== mD.workersRetired)) {
          aD.push(function(DD, ED) {
            const aD = [`chunks +${(0,aE.e)(DD.chunksReceived,ED.chunksReceived)} got`, `+${(0,aE.e)(DD.chunksCancelled,ED.chunksCancelled)} cancelled`];
            DD.chunksStored >= 0 && aD.push(`${DD.chunksStored} stored`);
            const cD = `jobs +${(0,aE.e)(DD.jobsSent,ED.jobsSent)} sent, +${(0,aE.e)(DD.jobsDone,ED.jobsDone)} done, ${DD.jobsInFlight} in flight`;
            return `${aD.join(", ")}; ${cD}; workers ${DD.workersLive} live, ${DD.workersRetired} retired`
          }(this.now, this.before));
          const DD = this.before;
          this.before = this.now, this.now = DD
        }
        var cD, mD;
        const kD = this.hidden.totals(DD),
          TD = kD.changes - this.hiddenBefore.changes,
          vD = kD.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((TD > 0 || vD > 0) && (aD.push((0, EE.f)({
            changes: TD,
            hiddenMs: vD
          })), this.hiddenBefore = kD), 0 === aD.length) return null;
        const nD = `load ${Math.round((DD-this.lastMs)/1e3)}s: ${aD.join("; ")}`;
        return this.lastMs = DD, nD
      }
    }
    class mE {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(DD, ED, aD) {
        this.count++, "paced" === DD ? this.paced++ : "skipped" === DD && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = ED, this.longestAhead = aD)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const DD = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${DD} other, longest ${this.longest} in ${(0,kD.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const kE = 4294967295,
      TE = 6e4;

    function vE(DD) {
      return DD.total = -1, DD.images = -1, DD.largest = -1, DD.growth = -1, DD
    }

    function nE(DD) {
      return DD >= 0 ? Math.ceil(DD / 1024) : "n/a"
    }

    function sE(DD, ED, aD) {
      null === ED ? (0, TD.k)("frame", DD) : DD.length + 2 + ED.length <= 360 ? (0, TD.k)("frame", `${DD}; ${ED}`) : ((0, TD.k)("frame", DD), (0, TD.k)("frame", `${aD}: ${ED}`))
    }

    function IE(DD) {
      return `uploaded ${DD.opened.total} bytes, frame before ${ED=DD.before.total,ED>=0?ED:"n/a"}`;
      var ED
    }

    function uE(DD) {
      const {
        opened: ED,
        before: aD
      } = DD, cD = DD.join > 0 ? `${Math.round(DD.sinceJoinMs)} ms into join ${DD.join}` : "join n/a";
      return `KiB images ${nE(ED.images)}+${nE(aD.images)}, largest ${nE(Math.max(ED.largest,aD.largest))}, growth ${nE(ED.growth)}+${nE(aD.growth)}, after ${nE(DD.after)}; ${cD}`
    }
    class yE {
      constructor() {
        this.current = vE({}), this.before = vE({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        return this.endJoin(DD), this.join++, this.joinedMs = ED, this.missedMs = DD - ED, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(DD) {
        return this.join > 0 && DD - this.joinedMs < TE
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = DD - this.joinedMs;
        if (this.joinOpen && !(ED && aD < TE) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const DD = this.missedMs > 0 ? `, its first ${(0,kD.c)(this.missedMs/1e3)} s not counted` : "";
          (0, TD.k)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,kD.c)(Math.min(aD,TE)/1e3)} s${DD}`)
        }
      }
      drawn(DD) {
        const ED = this.current;
        this.current = vE(this.before), this.before = DD ? ED : vE(ED), DD || (this.pause = null)
      }
      frame(DD, ED, aD, mD) {
        const kD = null === DD ? kE : DD.headerWord(cD.lb.UploadBytes);
        if (null === DD || kD === kE) return;
        if (this.joinOpen && this.inJoinWindow(ED) && (this.joinBytes = Math.max(this.joinBytes, 0) + kD, aD && this.joinFrames++), !mD) return;
        const TD = this.current;
        TD.total = Math.max(TD.total, 0) + kD, TD.images = Math.max(TD.images, 0) + DD.headerWord(cD.lb.UploadImageBytes), TD.largest = Math.max(TD.largest, DD.headerWord(cD.lb.UploadLargestImage)), TD.growth = Math.max(TD.growth, 0) + DD.headerWord(cD.lb.GrowthCopyBytes), null !== this.pause && (this.pause.after = TD.total)
      }
      closed(DD, ED) {
        this.pause = null;
        const {
          current: aD,
          before: cD
        } = this;
        if (DD >= 2e3 || aD.total < 0 || cD.total < 0 || !this.inJoinWindow(ED)) return;
        const mD = (aD.total + cD.total) / 1048576;
        this.sizes[mD < .5 ? 0 : mD <= 2 ? 1 : mD <= 4 ? 2 : mD <= 8 ? 3 : 4]++
      }
      longFrame(DD, ED) {
        if (!this.counted()) return null;
        const aD = Math.max(0, ED - DD - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: aD
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: DD
        } = this, ED = DD.some((DD => DD > 0)) ? `upload MiB .5/2/4/8: ${DD.join("/")}` : null;
        return DD.fill(0), ED
      }
    }
    const SE = 2e4,
      CE = 5e3,
      FE = 6e4,
      jE = 250,
      VE = 10,
      eE = 6e4,
      bE = 40,
      WE = 2,
      wE = 8192;

    function ME(DD) {
      return DD.mainMs = 0, DD.renderMs = 0, DD.ticks = 0, DD.tickMs = 0, DD.rafs = 0, DD.pendingBefore = -1, DD.pendingMax = -1, DD.pendingAfter = -1, DD
    }

    function AE() {
      return ME({})
    }
    class PE {
      constructor() {
        this.intervals = new Float64Array(wE), this.totals = AE(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new mE, this.shown = 0, this.dropped = 0
      }
      reset() {
        ME(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function NE() {
      var DD, ED;
      const aD = sD.f.stack();
      return [null !== (DD = null === (ED = (0, vD.c)(aD)) || void 0 === ED ? void 0 : ED.toLowerCase()) && void 0 !== DD ? DD : null, (0, nD.u)(aD)].filter((DD => null !== DD)).join("+") || "none"
    }
    class GE {
      constructor() {
        this.longTasks = new ND, this.loafScripts = function(DD, ED) {
          const aD = new AD({
            openMenus: ED,
            log: DD => {
              (0, TD.k)("frame", DD)
            },
            drain: () => {
              DD.drain()
            }
          });
          return "loaf" !== DD.kind || (DD.listen((DD => {
            aD.onEntry(DD)
          })), yD.l.subscribe("gameJoined", (() => {
            aD.joined(performance.now())
          })), yD.l.subscribe("gamePlayable", (() => {
            aD.playable(performance.now())
          })), (0, TD.v)((() => {
            aD.hide()
          })), aD.lateStart(performance.now())), aD
        }(this.longTasks, NE), this.summary = new PE, this.current = AE(), this.uploads = new yE, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = VE, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new cE, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (DD, ED, aD, mD, kD, TD) => {
          this.ahead = DD.headerWord(cD.lb.Pacing) & cD.Lb.AheadMask, this.frame(ED, aD, mD, kD, DD.headerWord(cD.lb.RenderUs) / 1e3, DD.headerWord(cD.lb.TicksRun), TD, DD.headerWord(cD.lb.RenderPending), DD)
        }, this.wasmPeekPaced = DD => {
          const ED = performance.now();
          this.frame(ED, ED, "paced", DD, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (DD, ED, aD) => {
          this.frame(DD, ED, "drawn", aD, ED - DD, 0, 0, -1)
        }, this.jsTick = DD => {
          this.current.mainMs += DD, this.current.ticks++, this.current.tickMs += DD
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const DD = performance.now();
          let ED = 0;
          this.longTasks.drain();
          for (const aD of this.waiting) {
            if (aD.dueMs > DD) {
              this.waiting[ED++] = aD;
              continue
            }
            const cD = [`long frame ${(0,kD.c)(aD.intervalMs)} ms ending at ${(0,kD.c)(aD.endMs)} ms: main ${(0,kD.c)(aD.mainMs)} (render ${(0,kD.c)(aD.renderMs)}, ${aD.ticks} ticks ${(0,kD.c)(aD.tickMs)}), outside ${(0,kD.c)(aD.intervalMs-aD.mainMs)}`, `${aD.rafs} rafs`];
            aD.pendingBefore >= 0 && cD.push(`pending ${aD.pendingBefore} -> ${aD.pendingAfter} (max ${aD.pendingMax})`), cD.push(this.longTasks.describe(aD.endMs - aD.intervalMs, aD.endMs));
            const mD = this.longTasks.describeStraddler(aD.endMs - aD.intervalMs, aD.endMs);
            null !== mD && cD.push(mD), null !== aD.uploads && cD.push(IE(aD.uploads)), sE(cD.join("; "), aD.uploads && uE(aD.uploads), `long frame ending at ${(0,kD.c)(aD.endMs)} ms`)
          }
          this.waiting.length = ED, ED > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - DD))
        }, this.flush = () => {
          this.flushTimer = null;
          const DD = performance.now(),
            ED = Math.round((DD - this.lastFlushMs) / 1e3);
          this.lastFlushMs = DD, this.scheduleFlush();
          if (this.logSummary(ED) || this.inGameSinceFlush) {
            const ED = this.loadLine.take(DD);
            null !== ED && (0, TD.k)("frame", ED)
          }
          this.uploads.endJoin(DD, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(DD, ED) {
        var aD;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, TD.k)("frame", `start: ${DD} client, ${ED}, dpr ${window.devicePixelRatio}, long tasks ${null!==(aD=this.longTasks.kind)&&void 0!==aD?aD:"n/a"}; a summary each ${SE/1e3} s in game (${CE/1e3} s for the first ${FE/1e3} s), outliers over ${jE} ms`)
      }
      setLoadCounts(DD) {
        this.loadLine.setSource(DD)
      }
      joined() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), DD && (this.joinLines = this.uploads.joined(this.startedMs, ED) <= WE ? bE : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const DD = performance.now() - this.startedMs < FE;
        this.flushTimer = setTimeout(this.flush, DD ? CE : SE)
      }
      frame(DD, ED, aD, cD, kD, TD, vD, nD) {
        let sD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const ID = (0, mD.c)(aD);
        if (!cD) return this.uploads.frame(sD, DD, ID, !1), this.restart(), void(this.lastPending = nD);
        const uD = this.current;
        if (ID) {
          const ED = this.lastDrawnStartMs >= 0;
          ED && (uD.pendingAfter = this.lastPending, this.closeInterval(DD - this.lastDrawnStartMs, DD)), this.lastDrawnStartMs = DD, ME(uD).pendingBefore = this.lastPending, this.uploads.drawn(ED), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(aD, ED - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(sD, DD, ID, !0), uD.mainMs += ED - DD, uD.renderMs += kD, uD.ticks += TD, uD.tickMs += vD, uD.pendingMax = Math.max(uD.pendingMax, nD), this.lastPending = nD, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, nD)
      }
      closeInterval(DD, ED) {
        const aD = this.summary,
          cD = this.current;
        aD.frames < wE && (aD.intervals[aD.frames] = DD), aD.frames++, aD.maxMs = Math.max(aD.maxMs, DD), (0, hD.w)(DD), this.uploads.closed(DD, ED);
        const mD = aD.totals;
        mD.mainMs += cD.mainMs, mD.renderMs += cD.renderMs, mD.ticks += cD.ticks, mD.tickMs += cD.tickMs, mD.rafs += cD.rafs, DD > 50 && aD.slow++, DD > jE && this.outlier(DD, ED)
      }
      outlier(DD, ED) {
        const aD = Math.floor((ED - this.lastRefillMs) / eE);
        if (aD > 0 && (this.tokens = Math.min(VE, this.tokens + aD), this.lastRefillMs += aD * eE), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(ED))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: ED,
          intervalMs: DD,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(DD, ED)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(DD) {
        const ED = this.summary,
          aD = ED.totals;
        if (0 === ED.frames) return ED.undrawn.count > 0 && (0, TD.k)("frame", `${DD}s: no frames drawn, ${ED.undrawn.describe()}; pending max ${aD.pendingMax}`), ED.undrawn.count > 0;
        const cD = ED.intervals.subarray(0, Math.min(ED.frames, wE)).sort(),
          mD = [`${ED.frames} frames, median ${(0,kD.c)((0,kD.f)(cD,.5))} p95 ${(0,kD.c)((0,kD.f)(cD,.95))} max ${(0,kD.c)(ED.maxMs)} ms, ${ED.slow} over 50, ${ED.shown+ED.dropped} over ${jE}`, `${aD.rafs} rafs, ${ED.undrawn.describe()}`, `main ${(0,kD.c)(aD.mainMs)} ms (render ${(0,kD.c)(aD.renderMs)}, ${aD.ticks} ticks ${(0,kD.c)(aD.tickMs)})`];
        return aD.pendingMax >= 0 && mD.push(`pending max ${aD.pendingMax}`), this.ahead >= 0 && mD.push(`${this.ahead} frames ahead`), mD.push(`outliers ${ED.shown} logged, ${ED.dropped} dropped`), this.loafScripts.dropped > 0 && mD.push(`loaf lines dropped ${this.loafScripts.dropped}`), sE(`${DD}s: ${mD.join("; ")}`, this.uploads.takeSizes(), `${DD}s`), !0
      }
    }
    let tE = null;

    function KE(DD, ED) {
      return tE ??= new GE, (0, hD.K)(ED.split(",", 1)[0]), zD || (zD = !0, yD.l.subscribe("gameJoined", (() => {
          null !== fD && (clearTimeout(fD), fD = null)
        })), yD.l.subscribe("gamePlayable", (() => {
          const DD = (0, oD.e)();
          null !== DD ? (lD("at playable", DD.atJoin, DD.joinedMs), fD = setTimeout((() => {
            fD = null, lD(LD / 1e3 + " s after playable", DD.atJoin, DD.joinedMs)
          }), LD)) : (0, TD.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (XD) return;
          XD = !0;
          let DD = 0,
            ED = !1;
          yD.l.subscribe("appManagerUpdated|menuStack", (cD => {
            const mD = "inventory" === (0, nD.u)(cD);
            if (mD && !ED) {
              const cD = ++DD,
                mD = performance.now();
              Promise.resolve().then((() => aD(40103))).then((aD => {
                RD(aD, mD, (() => ED && DD === cD))
              }))
            }
            ED = mD
          }))
        }(), (0, hD.M)(), DE(), tE.start(DD, ED), tE
    }
  },
  8345: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yD,
      c: () => sD,
      f: () => SD
    });
    var cD = aD(1618),
      mD = aD(1415);
    const kD = 300,
      TD = 2e3,
      vD = 500,
      nD = 40;

    function sD(DD) {
      const ED = DD.findLast((DD => "dialog" !== DD.kind));
      return void 0 === ED ? null : (0, mD.q)(ED)
    }

    function ID(DD) {
      const ED = (null !== DD && void 0 !== DD ? DD : "").trim().replace(/[\s=,:]+/g, ".").slice(0, nD);
      return "" === ED ? "-" : ED
    }

    function uD(DD) {
      return DD ? "1" : "0"
    }

    function yD(DD) {
      const ED = new Map;
      let aD = 0,
        cD = DD.everythingMenu(),
        mD = DD.inGameMenu(),
        nD = "inventory" === mD && DD.chestOpen(),
        sD = null,
        yD = !1;
      const SD = cD => {
        DD.defer((() => {
          (ED => {
            if (!yD) {
              if (aD === kD) return yD = !0, void DD.log(`menu line cap reached: ${kD} lines logged this page load`);
              aD++, DD.log(ED)
            }
          })(`${cD} ${function(DD,ED){const aD=[...DD].filter((DD=>{let[,aD]=DD;return ED-aD<=TD})).sort(((DD,ED)=>ED[1]-DD[1])).map((DD=>{let[aD,cD]=DD;return`
            $ {
              aD
            }: $ {
              Math.max(0, Math.round(ED - cD))
            }
            `}));return aD.length>0?`
            recent = $ {
              aD.join(",")
            }
            `:"via=programmatic"}(ED,DD.now())} ${(()=>{const ED=DD.page();return`locked=${uD(ED.locked)} hidden=${uD(ED.hidden)} focus=${uD(ED.focused)}`})()}`)
        }))
      };
      return {
        signal: aD => {
          ED.set(aD, DD.now())
        },
        everythingMenuChanged: DD => {
          const ED = cD;
          cD = DD, null === ED && null !== DD ? SD(`menu open name=${ID(DD)}`) : null !== ED && null === DD && SD(`menu close name=${ID(ED)}`)
        },
        inGameMenuChanged: ED => {
          const aD = mD;
          if (mD = ED, "inventory" === ED) return void(nD = DD.chestOpen() || null !== sD && DD.now() - sD <= vD);
          const cD = "inventory" === aD && (nD || DD.chestOpen());
          nD = !1, cD && SD(`chest close to=${ID(ED)} menu=${ID(DD.everythingMenu())} alive=${uD(DD.alive())}`)
        },
        chestToggled: aD => {
          if (!aD) return void ED.set("serverClose", DD.now());
          sD = DD.now();
          SD(`chest open again=${uD("inventory"===mD)}`)
        }
      }
    }

    function SD(DD) {
      return "Escape" === DD.key ? "escape" : (0, cD.e)(DD.target) ? null : "Tab" === DD.key ? "tab" : "key"
    }
  },
  45150: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => cD
    });
    const cD = "bloxd-wasm-joined",
      mD = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);