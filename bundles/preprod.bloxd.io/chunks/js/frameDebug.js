export const id = 44;
export const ids = [44];
export const modules = {
  66031: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      FIRST_SUMMARIES_FOR_MS: () => yf,
      FIRST_SUMMARY_MS: () => pf,
      FrameDebugLog: () => qf,
      OUTLIER_BURST: () => Nf,
      OUTLIER_MS: () => rf,
      OUTLIER_REFILL_MS: () => gf,
      SUMMARY_MS: () => Gf,
      startFrameDebug: () => hf
    });
    var aZ = QZ(8385),
      sZ = QZ(8376),
      GZ = QZ(13473),
      pZ = QZ(2275),
      yZ = QZ(8158),
      rZ = QZ(1381),
      NZ = QZ(1364),
      gZ = QZ(1681),
      IZ = QZ(1678),
      CZ = QZ(23),
      KZ = QZ(44831);
    class vZ {
      constructor(ZZ) {
        this.log = ZZ, this.unread = new Set
      }
      freeze(ZZ, fZ) {
        for (const sZ of function(ZZ, fZ) {
            const QZ = (0, gZ.g)(ZZ),
              aZ = [`loaf split: render start ${ZZ.renderStart>0?`${Math.round(ZZ.renderStart-ZZ.startTime)} ms`:"none"}, first UI event ${null===QZ?"none":`${QZ} ms`}, scripts (start ms type)`];
            for (const sZ of (0, gZ.o)(ZZ, fZ, 40)) {
              const ZZ = `${aZ[aZ.length-1]}, ${sZ}`;
              ZZ.length <= 340 ? aZ[aZ.length - 1] = ZZ : aZ.push(`loaf split: ${sZ}`)
            }
            return aZ
          }(ZZ, fZ)) this.log(sZ);
        const QZ = `loaf press (frame at ${Math.round(ZZ.startTime)} ms)`,
          aZ = new gZ.c(ZZ, (ZZ => {
            this.unread.delete(aZ), ZZ.slice(0, 6).forEach((ZZ => {
              this.log(`${QZ}: ${ZZ}`)
            })), 0 === ZZ.length ? this.log(`${QZ}: none reported yet`) : ZZ.length > 6 && this.log(`${QZ}: ${ZZ.length-6} more`)
          }));
        this.unread.add(aZ)
      }
      hide() {
        for (const ZZ of this.unread) ZZ.read()
      }
    }
    const uZ = 9e4;

    function qZ(ZZ) {
      requestAnimationFrame((() => {
        setTimeout(ZZ, 0)
      }))
    }

    function zZ(ZZ) {
      return performance.getEntriesByName(ZZ, "mark").map((ZZ => ZZ.startTime))
    }

    function hZ(ZZ) {
      return function(ZZ) {
        if (ZZ.length <= 70) return ZZ;
        const fZ = Math.floor(33.5);
        return `${ZZ.slice(0,fZ)}...${ZZ.slice(ZZ.length-(67-fZ))}`
      }(ZZ.replace(/^https?:\/\//, ""))
    }

    function oZ(ZZ) {
      return {
        source: (0, IZ.o)(ZZ.sourceURL, 1 / 0),
        invoker: (0, IZ.h)(ZZ.invoker, ZZ.invokerType, 1 / 0)
      }
    }

    function nZ(ZZ) {
      const {
        source: fZ,
        invoker: QZ
      } = oZ(ZZ), aZ = [ZZ.invokerType || "-"];
      QZ !== fZ && aZ.push(hZ(QZ)), aZ.push(`src ${""===fZ?"-":hZ(fZ)}`), ZZ.sourceCharPosition >= 0 && aZ.push(`@${ZZ.sourceCharPosition}`);
      const sZ = (0, IZ.g)(ZZ.sourceFunctionName).slice(0, 70);
      return "" !== sZ && aZ.push(`fn ${sZ}`), aZ.join(" ")
    }

    function JZ(ZZ) {
      const {
        source: fZ,
        invoker: QZ
      } = oZ(ZZ);
      return [ZZ.invokerType, QZ, fZ, ZZ.sourceFunctionName, ZZ.sourceCharPosition].join("\n")
    }

    function cZ(ZZ, fZ) {
      const QZ = fZ.startTime + fZ.duration;
      return QZ > ZZ.joinMs && QZ <= ZZ.untilMs && (null === ZZ.endedAtMs || fZ.startTime <= ZZ.endedAtMs)
    }
    class bZ {
      constructor(ZZ) {
        var fZ, QZ;
        this.deps = ZZ, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ZZ = this.window;
          if (null === ZZ) return;
          ZZ.endedAtMs = performance.now();
          const fZ = () => {
            this.window === ZZ && this.close()
          };
          ZZ.timer = setTimeout(fZ, 15e3), this.afterNextFrame(fZ)
        }, this.marks = null !== (fZ = ZZ.marks) && void 0 !== fZ ? fZ : zZ, this.afterNextFrame = null !== (QZ = ZZ.afterNextFrame) && void 0 !== QZ ? QZ : qZ, this.freezes = new vZ(ZZ.log)
      }
      onEntry(ZZ) {
        const fZ = ZZ.startTime + ZZ.duration,
          QZ = this.window,
          aZ = this.cutWindow,
          sZ = this.loggedWindow;
        if (null !== aZ && cZ(aZ, ZZ) ? this.addToWindow(aZ, ZZ) : null !== QZ && cZ(QZ, ZZ) ? this.addToWindow(QZ, ZZ) : null !== sZ && cZ(sZ, ZZ) && sZ.lateFrames < 3 && (sZ.lateFrames++, this.logLateFrame(sZ, ZZ)), Math.max(ZZ.blockingDuration, (0, IZ.m)(ZZ)) < 1e3) return;
        const GZ = this.marks(KZ.i)[0];
        void 0 === GZ || fZ <= GZ || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ZZ)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ZZ) {
        var fZ;
        const QZ = null !== (fZ = this.marks(KZ.i).at(-1)) && void 0 !== fZ ? fZ : ZZ;
        if (QZ === this.lastOpenedJoinMs) return;
        const aZ = this.window;
        this.open(QZ, ZZ, !1), null !== aZ && (clearTimeout(aZ.timer), aZ.untilMs = QZ, this.cutWindow = aZ, this.deps.drain(), this.cutWindow = null, this.logWindow(aZ, "cut by join"))
      }
      playable(ZZ) {
        const fZ = this.window;
        if (null === fZ || null !== fZ.firstView || null !== fZ.endedAtMs) return;
        const QZ = this.marks(KZ.e).at(-1);
        this.setFirstView(fZ, void 0 !== QZ && QZ > fZ.joinMs ? {
          atMs: QZ,
          anchor: "mark"
        } : {
          atMs: ZZ,
          anchor: "playable event"
        }, ZZ)
      }
      lateStart(ZZ) {
        const fZ = this.marks(KZ.i).at(-1);
        if (void 0 === fZ || fZ === this.lastOpenedJoinMs || ZZ - fZ >= uZ) return;
        const QZ = this.open(fZ, ZZ, !0),
          aZ = this.marks(KZ.e).at(-1);
        void 0 !== aZ && aZ > fZ && this.setFirstView(QZ, {
          atMs: aZ,
          anchor: "mark"
        }, ZZ)
      }
      hide() {
        const ZZ = this.window;
        null === ZZ || ZZ.hiddenLogged || (ZZ.hiddenLogged = !0, this.deps.drain(), this.logWindow(ZZ, "so far, tab hidden")), this.freezes.hide()
      }
      open(ZZ, fZ, QZ) {
        this.lastOpenedJoinMs = ZZ;
        const aZ = {
          joinMs: ZZ,
          lateStart: QZ,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ZZ + uZ - fZ)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = aZ, aZ
      }
      setFirstView(ZZ, fZ, QZ) {
        ZZ.firstView = fZ, clearTimeout(ZZ.timer);
        const aZ = Math.min(fZ.atMs + 2e4, ZZ.joinMs + uZ);
        ZZ.timer = setTimeout(this.timedOut, Math.max(0, aZ - QZ))
      }
      addToWindow(ZZ, fZ) {
        ZZ.frames++, ZZ.durationMs += fZ.duration, ZZ.blockingMs += fZ.blockingDuration, ZZ.scriptMs += (0, IZ.m)(fZ);
        for (const QZ of fZ.scripts) {
          const fZ = JZ(QZ),
            aZ = ZZ.keys.get(fZ);
          void 0 !== aZ ? (aZ.ms += QZ.duration, aZ.count++) : ZZ.keys.size < 64 ? ZZ.keys.set(fZ, {
            ms: QZ.duration,
            count: 1,
            names: nZ(QZ)
          }) : ZZ.otherMs += QZ.duration
        }
      }
      close() {
        this.deps.drain();
        const ZZ = this.window;
        null !== ZZ && (this.window = null, clearTimeout(ZZ.timer), this.logWindow(ZZ, null), this.loggedWindow = ZZ)
      }
      logLateFrame(ZZ, fZ) {
        this.deps.log(`join late frame (window from ${Math.round(ZZ.joinMs)} ms): ${Math.round(fZ.duration)} ms at ${Math.round(fZ.startTime)} ms, blocking ${Math.round(fZ.blockingDuration)}, script ${Math.round((0,IZ.m)(fZ))}`);
        const QZ = (0, gZ.m)(fZ.scripts)[0];
        void 0 !== QZ && this.deps.log(`join late s1 ${Math.round(QZ.duration)} ms ${nZ(QZ)}`)
      }
      logWindow(ZZ, fZ) {
        var QZ;
        const aZ = null !== (QZ = ZZ.endedAtMs) && void 0 !== QZ ? QZ : performance.now(),
          sZ = [null === ZZ.firstView ? "no first view yet" : `first view +${((ZZ.firstView.atMs-ZZ.joinMs)/1e3).toFixed(1)} s (${ZZ.firstView.anchor})`, `window ${((aZ-ZZ.joinMs)/1e3).toFixed(1)} s`, `${ZZ.frames} frames ${Math.round(ZZ.durationMs)} ms, blocking ${Math.round(ZZ.blockingMs)}, script ${Math.round(ZZ.scriptMs)}`, `keys ${ZZ.keys.size} (other ${Math.round(ZZ.otherMs)} ms)`];
        null !== fZ && sZ.push(fZ), this.deps.log(`join loafs${ZZ.lateStart?" (late start)":""}: ${sZ.join(", ")}`);
        [...ZZ.keys.values()].sort(((ZZ, fZ) => fZ.ms - ZZ.ms)).slice(0, 5).forEach(((ZZ, fZ) => {
          this.deps.log(`join s${fZ+1} ${Math.round(ZZ.ms)} ms x${ZZ.count} ${ZZ.names}`)
        }))
      }
      logLongFrame(ZZ) {
        const fZ = ZZ.startTime + ZZ.duration,
          QZ = ZZ.renderStart > 0 ? fZ - ZZ.renderStart : 0,
          aZ = ZZ.styleAndLayoutStart > 0 ? fZ - ZZ.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ZZ.duration)} ms at ${Math.round(ZZ.startTime)} ms: blocking ${Math.round(ZZ.blockingDuration)}, script ${Math.round((0,IZ.m)(ZZ))}, render ${Math.round(QZ)}, style/layout ${Math.round(aZ)}, ${ZZ.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, gZ.m)(ZZ.scripts).slice(0, 3).forEach(((ZZ, fZ) => {
          this.deps.log(`loaf s${fZ+1} ${Math.round(ZZ.duration)} ms forced ${Math.round(ZZ.forcedStyleAndLayoutDuration)} ${nZ(ZZ)}`)
        })), (0, gZ.h)(ZZ) && this.freezes.freeze(ZZ, 3)
      }
    }
    var AZ = QZ(1683);
    class WZ {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ZZ => {
          var fZ;
          const QZ = ZZ;
          this.add(QZ.startTime, QZ.duration, QZ.blockingDuration, (0, IZ.m)(QZ)), null === (fZ = this.listener) || void 0 === fZ || fZ.call(this, QZ)
        }, this.onLongTask = ZZ => {
          this.add(ZZ.startTime, ZZ.duration, 0, 0)
        }, this.loafObserver = (0, AZ.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, AZ.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ZZ) {
        this.listener = ZZ
      }
      drain() {
        var ZZ;
        null === (ZZ = this.loafObserver) || void 0 === ZZ || ZZ.takeRecords().forEach(this.onLongFrame)
      }
      add(ZZ, fZ, QZ, aZ) {
        this.entries.set([ZZ, fZ, QZ, aZ], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ZZ, fZ) {
        if (null === this.kind) return "long tasks n/a";
        let QZ = 0,
          aZ = 0,
          sZ = 0,
          GZ = 0;
        for (let yZ = 0; yZ < this.size; yZ++) {
          const pZ = 4 * yZ,
            rZ = this.entries[pZ] + this.entries[pZ + 1];
          rZ > ZZ && rZ <= fZ + 2 && (QZ++, aZ += this.entries[pZ + 1], sZ += this.entries[pZ + 2], GZ += this.entries[pZ + 3])
        }
        const pZ = "loaf" === this.kind && QZ > 0 ? ` (blocking ${sZ.toFixed(0)}, script ${GZ.toFixed(0)})` : "";
        return `${QZ} ${this.kind} ${aZ.toFixed(0)} ms${pZ}`
      }
    }
    var SZ = QZ(2637),
      LZ = QZ(6709),
      eZ = QZ(2828);
    const MZ = ["cube", "model", "sprite"],
      XZ = 5e3;

    function dZ(ZZ) {
      return MZ.map((fZ => {
        const QZ = ZZ.filter((ZZ => ZZ.kind === fZ)).length;
        return `${fZ} ${QZ}`
      })).join(", ")
    }
    class EZ {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(ZZ, fZ) {
        if (null === ZZ || 0 === ZZ.length) return null;
        this.icons = ZZ;
        for (const aZ of MZ) {
          const QZ = ZZ.filter((ZZ => ZZ.kind === aZ));
          QZ.every((ZZ => {
            let {
              drawn: fZ
            } = ZZ;
            return fZ
          })) ? QZ.length > 0 && !this.doneMs.has(aZ) && this.doneMs.set(aZ, fZ) : this.doneMs.delete(aZ)
        }
        if (this.blank().length > 0) return null;
        const QZ = [...this.doneMs].map((ZZ => {
          let [fZ, QZ] = ZZ;
          return `${fZ} ${Math.round(QZ)} ms`
        }));
        return `creative list open to all ${ZZ.length} visible icons drawn: ${Math.round(fZ)} ms (${dZ(ZZ)}; last ${QZ.join(", ")})`
      }
      closed(ZZ) {
        const fZ = this.blank();
        return 0 === fZ.length ? null : `creative list closed after ${Math.round(ZZ)} ms, ${fZ.length} of ${this.icons.length} visible icons not drawn (${dZ(fZ)})`
      }
      blank() {
        return this.icons.filter((ZZ => {
          let {
            drawn: fZ
          } = ZZ;
          return !fZ
        }))
      }
    }
    const tZ = new Map;

    function iZ(ZZ) {
      if (void 0 === tZ.get(ZZ)) {
        tZ.set(ZZ, ZZ.startsWith("data:"));
        const fZ = new Image,
          QZ = () => {
            tZ.set(ZZ, !0)
          };
        fZ.onload = QZ, fZ.onerror = QZ, fZ.src = ZZ
      }
      return !0 === tZ.get(ZZ)
    }

    function HZ(ZZ, fZ, QZ) {
      const aZ = new EZ;
      let sZ = !1;
      const GZ = () => {
        const yZ = performance.now() - fZ;
        if (!QZ()) {
          const ZZ = aZ.closed(yZ);
          return void(null !== ZZ && (0, pZ.i)("frame", ZZ))
        }
        const rZ = function(ZZ) {
          const fZ = document.querySelector(".CreativeItemSlots");
          if (null === fZ || !(0, eZ.c)(fZ)) return null;
          const QZ = fZ.getBoundingClientRect(),
            aZ = SZ.gameBridge.latest("inventory").player.length,
            sZ = [];
          for (const rZ of fZ.querySelectorAll(".LazyLoadedItemWrapper")) {
            var GZ, pZ, yZ;
            const {
              top: fZ,
              bottom: NZ,
              height: gZ
            } = rZ.getBoundingClientRect();
            if (0 === gZ || NZ <= QZ.top || fZ >= QZ.bottom) continue;
            const IZ = rZ.querySelector("[data-inven-idx]");
            if (null === IZ) return null;
            const CZ = SZ.gameBridge.lookup("itemIcon", null !== (GZ = (0, LZ.g)(ZZ[Number(IZ.dataset.invenIdx) - aZ])) && void 0 !== GZ ? GZ : ""),
              KZ = null !== (pZ = null === (yZ = IZ.querySelector(".DrawnBlockIcon")) || void 0 === yZ ? void 0 : yZ.style.backgroundImage) && void 0 !== pZ ? pZ : "";
            "drawnBlock" === CZ.kind ? sZ.push({
              kind: "cube",
              drawn: "" !== KZ
            }) : "model" === CZ.kind ? sZ.push({
              kind: "model",
              drawn: "" !== KZ && !KZ.includes(CZ.url)
            }) : sZ.push({
              kind: "sprite",
              drawn: iZ(CZ.url)
            })
          }
          return sZ
        }(ZZ.creativeItemIds());
        sZ ||= null !== rZ;
        const NZ = aZ.see(rZ, yZ);
        null !== NZ ? (0, pZ.i)("frame", NZ) : (sZ || yZ < XZ) && requestAnimationFrame(GZ)
      };
      GZ()
    }
    let PZ = !1;
    var UZ = QZ(44752);
    const kZ = 1e4;

    function VZ(ZZ) {
      return Math.round(ZZ).toString()
    }

    function DZ(ZZ, fZ) {
      return ZZ < 0 ? "not yet" : ZZ < fZ ? "before the join" : `+${((ZZ-fZ)/1e3).toFixed(1)} s`
    }
    let YZ = !1,
      OZ = null;

    function FZ(ZZ, fZ, QZ) {
      (0, pZ.i)("frame", function(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = QZ.textureMs - fZ.textureMs,
          pZ = QZ.rasterMs - fZ.rasterMs,
          yZ = QZ.encodeMs - fZ.encodeMs,
          rZ = QZ.modelMs - fZ.modelMs,
          NZ = QZ.pageDraws - fZ.pageDraws,
          gZ = QZ.modelPageDraws - fZ.modelPageDraws;
        return `icons ${ZZ} (${DZ(sZ,aZ)}): page ${NZ+gZ} drawn (models ${gZ}), ${VZ(GZ+pZ+yZ+rZ)} ms main thread (textures ${VZ(GZ)}, raster ${VZ(pZ)}, encode ${VZ(yZ)}, models ${VZ(rZ)}), longest piece ${VZ(QZ.maxMs)} ms; worker ${QZ.workerDraws-fZ.workerDraws} drawn, asked ${DZ(QZ.workerAskedMs,aZ)}, started ${DZ(QZ.workerStartedMs,aZ)}`
      }(ZZ, fZ, (0, UZ.c)(), QZ, performance.now()))
    }
    var TZ = QZ(13464),
      RZ = QZ(42852);
    const mZ = 250,
      lZ = 40,
      xZ = 240,
      wZ = "ChatInput";
    let jZ = !1;

    function BZ(ZZ) {
      let fZ = 0;
      return QZ => {
        fZ >= ZZ || (fZ++, (0, pZ.i)("frame", `${QZ}${fZ===ZZ?" (last of these lines)":""}`))
      }
    }

    function Zf() {
      if (jZ) return;
      jZ = !0;
      const ZZ = BZ(lZ),
        fZ = BZ(lZ),
        QZ = BZ(xZ);
      let aZ = 0,
        sZ = !1,
        pZ = 0,
        yZ = 0,
        rZ = 0,
        NZ = 0,
        gZ = null;

      function IZ() {
        null !== gZ && (clearTimeout(gZ), gZ = null), 0 !== rZ && (QZ(`chat keys ${rZ} in ${(0,GZ.c)(performance.now()-NZ)} ms from ${(0,GZ.c)(NZ)} ms`), rZ = 0, yZ++)
      }

      function CZ() {
        let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        aZ = performance.now(), sZ = !1, pZ = 0, yZ = 0, ZZ(`chat ${fZ?"already open":"opened"} at ${(0,GZ.c)(aZ)} ms`)
      }(0, RZ.i)((() => {
        (0, RZ.c)() ? CZ(): function() {
          IZ();
          const ZZ = performance.now();
          fZ(`chat closed (${sZ?"sent":"not sent"}) at ${(0,GZ.c)(ZZ)} ms: open ${(0,GZ.c)(ZZ-aZ)} ms, ${pZ} keys in ${yZ} batches`)
        }()
      })), (0, RZ.l)((() => {
        (0, RZ.c)() && (sZ = !0)
      })), document.addEventListener("input", (ZZ => {
        (0, RZ.c)() && ZZ.target instanceof HTMLElement && ZZ.target.classList.contains(wZ) && (pZ++, 0 === rZ && (NZ = performance.now(), gZ = setTimeout(IZ, mZ)), rZ++)
      }), {
        capture: !0,
        passive: !0
      }), (0, RZ.c)() && CZ(!0)
    }
    var ff = QZ(55919),
      Qf = QZ(54694);
    class af {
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
        }, this.lastMs = 0, this.hidden = new ff.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(ZZ) {
        this.source = ZZ
      }
      start(ZZ) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = ZZ
      }
      take(ZZ) {
        var fZ;
        const QZ = [];
        if (!0 === (null === (fZ = this.source) || void 0 === fZ ? void 0 : fZ.call(this, this.now)) && (aZ = this.now, sZ = this.before, aZ.chunksReceived !== sZ.chunksReceived || aZ.chunksCancelled !== sZ.chunksCancelled || aZ.chunksStored !== sZ.chunksStored || aZ.jobsSent !== sZ.jobsSent || aZ.jobsDone !== sZ.jobsDone || aZ.jobsInFlight !== sZ.jobsInFlight || aZ.workersLive !== sZ.workersLive || aZ.workersRetired !== sZ.workersRetired)) {
          QZ.push(function(ZZ, fZ) {
            const QZ = [`chunks +${(0,Qf.b)(ZZ.chunksReceived,fZ.chunksReceived)} got`, `+${(0,Qf.b)(ZZ.chunksCancelled,fZ.chunksCancelled)} cancelled`];
            ZZ.chunksStored >= 0 && QZ.push(`${ZZ.chunksStored} stored`);
            const aZ = `jobs +${(0,Qf.b)(ZZ.jobsSent,fZ.jobsSent)} sent, +${(0,Qf.b)(ZZ.jobsDone,fZ.jobsDone)} done, ${ZZ.jobsInFlight} in flight`;
            return `${QZ.join(", ")}; ${aZ}; workers ${ZZ.workersLive} live, ${ZZ.workersRetired} retired`
          }(this.now, this.before));
          const ZZ = this.before;
          this.before = this.now, this.now = ZZ
        }
        var aZ, sZ;
        const GZ = this.hidden.totals(ZZ),
          pZ = GZ.changes - this.hiddenBefore.changes,
          yZ = GZ.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((pZ > 0 || yZ > 0) && (QZ.push((0, ff.g)({
            changes: pZ,
            hiddenMs: yZ
          })), this.hiddenBefore = GZ), 0 === QZ.length) return null;
        const rZ = `load ${Math.round((ZZ-this.lastMs)/1e3)}s: ${QZ.join("; ")}`;
        return this.lastMs = ZZ, rZ
      }
    }
    class sf {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ZZ, fZ, QZ) {
        this.count++, "paced" === ZZ ? this.paced++ : "skipped" === ZZ && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = fZ, this.longestAhead = QZ)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ZZ = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ZZ} other, longest ${this.longest} in ${(0,GZ.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Gf = 2e4,
      pf = 5e3,
      yf = 6e4,
      rf = 250,
      Nf = 10,
      gf = 6e4,
      If = 8192;

    function Cf(ZZ) {
      return ZZ.mainMs = 0, ZZ.renderMs = 0, ZZ.ticks = 0, ZZ.tickMs = 0, ZZ.rafs = 0, ZZ.pendingBefore = -1, ZZ.pendingMax = -1, ZZ.pendingAfter = -1, ZZ
    }

    function Kf() {
      return Cf({})
    }
    class vf {
      constructor() {
        this.intervals = new Float64Array(If), this.totals = Kf(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new sf, this.shown = 0, this.dropped = 0
      }
      reset() {
        Cf(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function uf() {
      var ZZ, fZ;
      const QZ = NZ.f.stack();
      return [null !== (ZZ = null === (fZ = (0, yZ.g)(QZ)) || void 0 === fZ ? void 0 : fZ.toLowerCase()) && void 0 !== ZZ ? ZZ : null, (0, rZ.x)(QZ)].filter((ZZ => null !== ZZ)).join("+") || "none"
    }
    class qf {
      constructor() {
        this.longTasks = new WZ, this.loafScripts = function(ZZ, fZ) {
          const QZ = new bZ({
            openMenus: fZ,
            log: ZZ => {
              (0, pZ.i)("frame", ZZ)
            },
            drain: () => {
              ZZ.drain()
            }
          });
          return "loaf" !== ZZ.kind || (ZZ.listen((ZZ => {
            QZ.onEntry(ZZ)
          })), CZ.l.subscribe("gameJoined", (() => {
            QZ.joined(performance.now())
          })), CZ.l.subscribe("gamePlayable", (() => {
            QZ.playable(performance.now())
          })), (0, pZ.s)((() => {
            QZ.hide()
          })), QZ.lateStart(performance.now())), QZ
        }(this.longTasks, uf), this.summary = new vf, this.current = Kf(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Nf, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new af, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ZZ, fZ, QZ, sZ, GZ, pZ) => {
          this.ahead = ZZ.headerWord(aZ.fb.Pacing) & aZ.wb.AheadMask, this.frame(fZ, QZ, sZ, GZ, ZZ.headerWord(aZ.fb.RenderUs) / 1e3, ZZ.headerWord(aZ.fb.TicksRun), pZ, ZZ.headerWord(aZ.fb.RenderPending))
        }, this.wasmPeekPaced = ZZ => {
          const fZ = performance.now();
          this.frame(fZ, fZ, "paced", ZZ, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ZZ, fZ, QZ) => {
          this.frame(ZZ, fZ, "drawn", QZ, fZ - ZZ, 0, 0, -1)
        }, this.jsTick = ZZ => {
          this.current.mainMs += ZZ, this.current.ticks++, this.current.tickMs += ZZ
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ZZ = performance.now();
          let fZ = 0;
          for (const QZ of this.waiting) {
            if (QZ.dueMs > ZZ) {
              this.waiting[fZ++] = QZ;
              continue
            }
            const aZ = [`long frame ${(0,GZ.c)(QZ.intervalMs)} ms ending at ${(0,GZ.c)(QZ.endMs)} ms: main ${(0,GZ.c)(QZ.mainMs)} (render ${(0,GZ.c)(QZ.renderMs)}, ${QZ.ticks} ticks ${(0,GZ.c)(QZ.tickMs)}), outside ${(0,GZ.c)(QZ.intervalMs-QZ.mainMs)}`, `${QZ.rafs} rafs`];
            QZ.pendingBefore >= 0 && aZ.push(`pending ${QZ.pendingBefore} -> ${QZ.pendingAfter} (max ${QZ.pendingMax})`), aZ.push(this.longTasks.describe(QZ.endMs - QZ.intervalMs, QZ.endMs)), (0, pZ.i)("frame", aZ.join("; "))
          }
          this.waiting.length = fZ, fZ > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ZZ))
        }, this.flush = () => {
          this.flushTimer = null;
          const ZZ = performance.now(),
            fZ = Math.round((ZZ - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ZZ, this.scheduleFlush();
          if (this.logSummary(fZ) || this.inGameSinceFlush) {
            const fZ = this.loadLine.take(ZZ);
            null !== fZ && (0, pZ.i)("frame", fZ)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ZZ, fZ) {
        var QZ;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, pZ.i)("frame", `start: ${ZZ} client, ${fZ}, dpr ${window.devicePixelRatio}, long tasks ${null!==(QZ=this.longTasks.kind)&&void 0!==QZ?QZ:"n/a"}; a summary each ${Gf/1e3} s in game (${pf/1e3} s for the first ${yf/1e3} s), outliers over ${rf} ms`)
      }
      setLoadCounts(ZZ) {
        this.loadLine.setSource(ZZ)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const ZZ = performance.now() - this.startedMs < yf;
        this.flushTimer = setTimeout(this.flush, ZZ ? pf : Gf)
      }
      frame(ZZ, fZ, QZ, aZ, GZ, pZ, yZ, rZ) {
        if (!aZ) return this.restart(), void(this.lastPending = rZ);
        const NZ = this.current;
        (0, sZ.b)(QZ) ? (this.lastDrawnStartMs >= 0 && (NZ.pendingAfter = this.lastPending, this.closeInterval(ZZ - this.lastDrawnStartMs, ZZ)), this.lastDrawnStartMs = ZZ, Cf(NZ).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(QZ, fZ - this.lastDrawnStartMs, this.ahead), NZ.mainMs += fZ - ZZ, NZ.renderMs += GZ, NZ.ticks += pZ, NZ.tickMs += yZ, NZ.pendingMax = Math.max(NZ.pendingMax, rZ), this.lastPending = rZ, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, rZ)
      }
      closeInterval(ZZ, fZ) {
        const QZ = this.summary,
          aZ = this.current;
        QZ.frames < If && (QZ.intervals[QZ.frames] = ZZ), QZ.frames++, QZ.maxMs = Math.max(QZ.maxMs, ZZ), (0, TZ.p)(ZZ);
        const sZ = QZ.totals;
        sZ.mainMs += aZ.mainMs, sZ.renderMs += aZ.renderMs, sZ.ticks += aZ.ticks, sZ.tickMs += aZ.tickMs, sZ.rafs += aZ.rafs, ZZ > 50 && QZ.slow++, ZZ > rf && this.outlier(ZZ, fZ)
      }
      outlier(ZZ, fZ) {
        const QZ = Math.floor((fZ - this.lastRefillMs) / gf);
        QZ > 0 && (this.tokens = Math.min(Nf, this.tokens + QZ), this.lastRefillMs += QZ * gf), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: fZ,
          intervalMs: ZZ,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ZZ) {
        const fZ = this.summary,
          QZ = fZ.totals;
        if (0 === fZ.frames) return fZ.undrawn.count > 0 && (0, pZ.i)("frame", `${ZZ}s: no frames drawn, ${fZ.undrawn.describe()}; pending max ${QZ.pendingMax}`), fZ.undrawn.count > 0;
        const aZ = fZ.intervals.subarray(0, Math.min(fZ.frames, If)).sort(),
          sZ = [`${fZ.frames} frames, median ${(0,GZ.c)((0,GZ.d)(aZ,.5))} p95 ${(0,GZ.c)((0,GZ.d)(aZ,.95))} max ${(0,GZ.c)(fZ.maxMs)} ms, ${fZ.slow} over 50, ${fZ.shown+fZ.dropped} over ${rf}`, `${QZ.rafs} rafs, ${fZ.undrawn.describe()}`, `main ${(0,GZ.c)(QZ.mainMs)} ms (render ${(0,GZ.c)(QZ.renderMs)}, ${QZ.ticks} ticks ${(0,GZ.c)(QZ.tickMs)})`];
        return QZ.pendingMax >= 0 && sZ.push(`pending max ${QZ.pendingMax}`), this.ahead >= 0 && sZ.push(`${this.ahead} frames ahead`), sZ.push(`outliers ${fZ.shown} logged, ${fZ.dropped} dropped`), this.loafScripts.dropped > 0 && sZ.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, pZ.i)("frame", `${ZZ}s: ${sZ.join("; ")}`), !0
      }
    }
    let zf = null;

    function hf(ZZ, fZ) {
      return zf ??= new qf, (0, TZ.B)(fZ.split(",", 1)[0]), YZ || (YZ = !0, CZ.l.subscribe("gameJoined", (() => {
          null !== OZ && (clearTimeout(OZ), OZ = null)
        })), CZ.l.subscribe("gamePlayable", (() => {
          const ZZ = (0, UZ.d)();
          null !== ZZ ? (FZ("at playable", ZZ.atJoin, ZZ.joinedMs), OZ = setTimeout((() => {
            OZ = null, FZ(kZ / 1e3 + " s after playable", ZZ.atJoin, ZZ.joinedMs)
          }), kZ)) : (0, pZ.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (PZ) return;
          PZ = !0;
          let ZZ = 0,
            fZ = !1;
          CZ.l.subscribe("appManagerUpdated|menuStack", (aZ => {
            const sZ = "inventory" === (0, rZ.x)(aZ);
            if (sZ && !fZ) {
              const aZ = ++ZZ,
                sZ = performance.now();
              Promise.resolve().then((() => QZ(39836))).then((QZ => {
                HZ(QZ, sZ, (() => fZ && ZZ === aZ))
              }))
            }
            fZ = sZ
          }))
        }(), (0, TZ.D)(), Zf(), zf.start(ZZ, fZ), zf
    }
  },
  8158: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      g: () => NZ,
      i: () => KZ
    });
    var aZ = QZ(7364),
      sZ = QZ(1381);
    const GZ = 300,
      pZ = 2e3,
      yZ = 500,
      rZ = 40;

    function NZ(ZZ) {
      const fZ = ZZ.findLast((ZZ => "dialog" !== ZZ.kind));
      return void 0 === fZ ? null : (0, sZ.w)(fZ)
    }

    function gZ(ZZ) {
      const fZ = (null !== ZZ && void 0 !== ZZ ? ZZ : "").trim().replace(/[\s=,:]+/g, ".").slice(0, rZ);
      return "" === fZ ? "-" : fZ
    }

    function IZ(ZZ) {
      return ZZ ? "1" : "0"
    }

    function CZ(ZZ) {
      const fZ = new Map;
      let QZ = 0,
        aZ = ZZ.everythingMenu(),
        sZ = ZZ.inGameMenu(),
        rZ = "inventory" === sZ && ZZ.chestOpen(),
        NZ = null,
        CZ = !1;
      const KZ = aZ => {
        ZZ.defer((() => {
          (fZ => {
            if (!CZ) {
              if (QZ === GZ) return CZ = !0, void ZZ.log(`menu line cap reached: ${GZ} lines logged this page load`);
              QZ++, ZZ.log(fZ)
            }
          })(`${aZ} ${function(ZZ,fZ){const QZ=[...ZZ].filter((ZZ=>{let[,QZ]=ZZ;return fZ-QZ<=pZ})).sort(((ZZ,fZ)=>fZ[1]-ZZ[1])).map((ZZ=>{let[QZ,aZ]=ZZ;return`
            $ {
              QZ
            }: $ {
              Math.max(0, Math.round(fZ - aZ))
            }
            `}));return QZ.length>0?`
            recent = $ {
              QZ.join(",")
            }
            `:"via=programmatic"}(fZ,ZZ.now())} ${(()=>{const fZ=ZZ.page();return`locked=${IZ(fZ.locked)} hidden=${IZ(fZ.hidden)} focus=${IZ(fZ.focused)}`})()}`)
        }))
      };
      return {
        signal: QZ => {
          fZ.set(QZ, ZZ.now())
        },
        everythingMenuChanged: ZZ => {
          const fZ = aZ;
          aZ = ZZ, null === fZ && null !== ZZ ? KZ(`menu open name=${gZ(ZZ)}`) : null !== fZ && null === ZZ && KZ(`menu close name=${gZ(fZ)}`)
        },
        inGameMenuChanged: fZ => {
          const QZ = sZ;
          if (sZ = fZ, "inventory" === fZ) return void(rZ = ZZ.chestOpen() || null !== NZ && ZZ.now() - NZ <= yZ);
          const aZ = "inventory" === QZ && (rZ || ZZ.chestOpen());
          rZ = !1, aZ && KZ(`chest close to=${gZ(fZ)} menu=${gZ(ZZ.everythingMenu())} alive=${IZ(ZZ.alive())}`)
        },
        chestToggled: QZ => {
          if (!QZ) return void fZ.set("serverClose", ZZ.now());
          NZ = ZZ.now();
          KZ(`chest open again=${IZ("inventory"===sZ)}`)
        }
      }
    }

    function KZ(ZZ) {
      return "Escape" === ZZ.key ? "escape" : (0, aZ.g)(ZZ.target) ? null : "Tab" === ZZ.key ? "tab" : "key"
    }
  },
  55919: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return `hidden ${ZZ.changes} changes, ${Math.round(ZZ.hiddenMs)} ms`
    }
    QZ.d(fZ, {
      c: () => sZ,
      g: () => aZ
    });
    class sZ {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ZZ) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ZZ : this.hiddenSinceMs >= 0 && (this.hiddenMs += ZZ - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ZZ) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ZZ - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44831: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ,
      i: () => aZ
    });
    const aZ = "bloxd-wasm-joined",
      sZ = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);