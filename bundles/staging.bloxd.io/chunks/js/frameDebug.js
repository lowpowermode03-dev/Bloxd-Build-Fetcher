export const id = 44;
export const ids = [44];
export const modules = {
  65975: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      EXTRA_LINES_JOINS: () => OF,
      FIRST_SUMMARIES_FOR_MS: () => WF,
      FIRST_SUMMARY_MS: () => PF,
      FrameDebugLog: () => DF,
      JOIN_EXTRA_LINES: () => RF,
      OUTLIER_BURST: () => aF,
      OUTLIER_MS: () => VF,
      OUTLIER_REFILL_MS: () => HF,
      SUMMARY_MS: () => SF,
      startFrameDebug: () => qF
    });
    var IC = zC(8710),
      wC = zC(8702),
      cC = zC(13928),
      gC = zC(2370),
      yC = zC(8499),
      kC = zC(1435),
      GC = zC(1426),
      vC = zC(1762),
      pC = zC(1757),
      nC = zC(37),
      MC = zC(45059);

    function NC(CC, FC) {
      const zC = (0, vC.h)(CC),
        IC = [`loaf split: render start ${CC.renderStart>0?`${Math.round(CC.renderStart-CC.startTime)} ms`:"none"}, first UI event ${null===zC?"none":`${zC} ms`}, scripts (start ms type)`];
      for (const wC of (0, vC.q)(CC, FC, 40)) {
        const CC = `${IC[IC.length-1]}, ${wC}`;
        CC.length <= 340 ? IC[IC.length - 1] = CC : IC.push(`loaf split: ${wC}`)
      }
      return IC
    }
    class iC {
      constructor(CC) {
        this.log = CC, this.unread = new Set
      }
      freeze(CC, FC) {
        for (const wC of NC(CC, FC)) this.log(wC);
        const zC = `loaf press (frame at ${Math.round(CC.startTime)} ms)`,
          IC = new vC.e(CC, (CC => {
            this.unread.delete(IC), CC.slice(0, 6).forEach((CC => {
              this.log(`${zC}: ${CC}`)
            })), 0 === CC.length ? this.log(`${zC}: none reported yet`) : CC.length > 6 && this.log(`${zC}: ${CC.length-6} more`)
          }));
        this.unread.add(IC)
      }
      hide() {
        for (const CC of this.unread) CC.read()
      }
    }
    const tC = 9e4;

    function JC(CC) {
      requestAnimationFrame((() => {
        setTimeout(CC, 0)
      }))
    }

    function fC(CC) {
      return performance.getEntriesByName(CC, "mark").map((CC => CC.startTime))
    }

    function UC(CC) {
      if (CC.length <= 70) return CC;
      const FC = Math.floor(33.5);
      return `${CC.slice(0,FC)}...${CC.slice(CC.length-(67-FC))}`
    }

    function SC(CC) {
      return UC(CC.replace(/^https?:\/\//, ""))
    }

    function PC(CC) {
      return {
        source: (0, pC.o)(CC.sourceURL, 1 / 0),
        invoker: (0, pC.g)(CC.invoker, CC.invokerType, 1 / 0)
      }
    }

    function WC(CC) {
      const {
        source: FC,
        invoker: zC
      } = PC(CC), IC = [CC.invokerType || "-"];
      zC !== FC && IC.push(SC(zC)), IC.push(`src ${""===FC?"-":SC(FC)}`), CC.sourceCharPosition >= 0 && IC.push(`@${CC.sourceCharPosition}`);
      const wC = (0, pC.d)(CC.sourceFunctionName).slice(0, 70);
      return "" !== wC && IC.push(`fn ${wC}`), IC.join(" ")
    }

    function VC(CC) {
      const {
        source: FC,
        invoker: zC
      } = PC(CC);
      return [CC.invokerType, zC, FC, CC.sourceFunctionName, CC.sourceCharPosition].join("\n")
    }

    function aC(CC, FC) {
      const zC = FC.startTime + FC.duration;
      return zC > CC.joinMs && zC <= CC.untilMs && (null === CC.endedAtMs || FC.startTime <= CC.endedAtMs)
    }
    class HC {
      constructor(CC) {
        var FC, zC;
        this.deps = CC, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.freezes = void 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const CC = this.window;
          if (null === CC) return;
          CC.endedAtMs = performance.now();
          const FC = () => {
            this.window === CC && this.close()
          };
          CC.timer = setTimeout(FC, 15e3), this.afterNextFrame(FC)
        }, this.marks = null !== (FC = CC.marks) && void 0 !== FC ? FC : fC, this.afterNextFrame = null !== (zC = CC.afterNextFrame) && void 0 !== zC ? zC : JC, this.freezes = new iC(CC.log)
      }
      onEntry(CC) {
        const FC = CC.startTime + CC.duration,
          zC = this.window,
          IC = this.cutWindow,
          wC = this.loggedWindow;
        if (null !== IC && aC(IC, CC) ? this.addToWindow(IC, CC) : null !== zC && aC(zC, CC) ? this.addToWindow(zC, CC) : null !== wC && aC(wC, CC) && wC.lateFrames < 3 && (wC.lateFrames++, this.logLateFrame(wC, CC)), Math.max(CC.blockingDuration, (0, pC.k)(CC)) < 1e3) return;
        const cC = this.marks(MC.e)[0];
        void 0 === cC || FC <= cC || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(CC)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(CC) {
        var FC;
        const zC = null !== (FC = this.marks(MC.e).at(-1)) && void 0 !== FC ? FC : CC;
        if (zC === this.lastOpenedJoinMs) return;
        const IC = this.window;
        this.open(zC, CC, !1), null !== IC && (clearTimeout(IC.timer), IC.untilMs = zC, this.cutWindow = IC, this.deps.drain(), this.cutWindow = null, this.logWindow(IC, "cut by join"))
      }
      playable(CC) {
        const FC = this.window;
        if (null === FC || null !== FC.firstView || null !== FC.endedAtMs) return;
        const zC = this.marks(MC.c).at(-1);
        this.setFirstView(FC, void 0 !== zC && zC > FC.joinMs ? {
          atMs: zC,
          anchor: "mark"
        } : {
          atMs: CC,
          anchor: "playable event"
        }, CC)
      }
      lateStart(CC) {
        const FC = this.marks(MC.e).at(-1);
        if (void 0 === FC || FC === this.lastOpenedJoinMs || CC - FC >= tC) return;
        const zC = this.open(FC, CC, !0),
          IC = this.marks(MC.c).at(-1);
        void 0 !== IC && IC > FC && this.setFirstView(zC, {
          atMs: IC,
          anchor: "mark"
        }, CC)
      }
      hide() {
        const CC = this.window;
        null === CC || CC.hiddenLogged || (CC.hiddenLogged = !0, this.deps.drain(), this.logWindow(CC, "so far, tab hidden")), this.freezes.hide()
      }
      open(CC, FC, zC) {
        this.lastOpenedJoinMs = CC;
        const IC = {
          joinMs: CC,
          lateStart: zC,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, CC + tC - FC)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = IC, IC
      }
      setFirstView(CC, FC, zC) {
        CC.firstView = FC, clearTimeout(CC.timer);
        const IC = Math.min(FC.atMs + 2e4, CC.joinMs + tC);
        CC.timer = setTimeout(this.timedOut, Math.max(0, IC - zC))
      }
      addToWindow(CC, FC) {
        CC.frames++, CC.durationMs += FC.duration, CC.blockingMs += FC.blockingDuration, CC.scriptMs += (0, pC.k)(FC);
        for (const zC of FC.scripts) {
          const FC = VC(zC),
            IC = CC.keys.get(FC);
          void 0 !== IC ? (IC.ms += zC.duration, IC.count++) : CC.keys.size < 64 ? CC.keys.set(FC, {
            ms: zC.duration,
            count: 1,
            names: WC(zC)
          }) : CC.otherMs += zC.duration
        }
      }
      close() {
        this.deps.drain();
        const CC = this.window;
        null !== CC && (this.window = null, clearTimeout(CC.timer), this.logWindow(CC, null), this.loggedWindow = CC)
      }
      logLateFrame(CC, FC) {
        this.deps.log(`join late frame (window from ${Math.round(CC.joinMs)} ms): ${Math.round(FC.duration)} ms at ${Math.round(FC.startTime)} ms, blocking ${Math.round(FC.blockingDuration)}, script ${Math.round((0,pC.k)(FC))}`);
        const zC = (0, vC.p)(FC.scripts)[0];
        void 0 !== zC && this.deps.log(`join late s1 ${Math.round(zC.duration)} ms ${WC(zC)}`)
      }
      logWindow(CC, FC) {
        var zC;
        const IC = null !== (zC = CC.endedAtMs) && void 0 !== zC ? zC : performance.now(),
          wC = [null === CC.firstView ? "no first view yet" : `first view +${((CC.firstView.atMs-CC.joinMs)/1e3).toFixed(1)} s (${CC.firstView.anchor})`, `window ${((IC-CC.joinMs)/1e3).toFixed(1)} s`, `${CC.frames} frames ${Math.round(CC.durationMs)} ms, blocking ${Math.round(CC.blockingMs)}, script ${Math.round(CC.scriptMs)}`, `keys ${CC.keys.size} (other ${Math.round(CC.otherMs)} ms)`];
        null !== FC && wC.push(FC), this.deps.log(`join loafs${CC.lateStart?" (late start)":""}: ${wC.join(", ")}`);
        [...CC.keys.values()].sort(((CC, FC) => FC.ms - CC.ms)).slice(0, 5).forEach(((CC, FC) => {
          this.deps.log(`join s${FC+1} ${Math.round(CC.ms)} ms x${CC.count} ${CC.names}`)
        }))
      }
      logLongFrame(CC) {
        const FC = CC.startTime + CC.duration,
          zC = CC.renderStart > 0 ? FC - CC.renderStart : 0,
          IC = CC.styleAndLayoutStart > 0 ? FC - CC.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(CC.duration)} ms at ${Math.round(CC.startTime)} ms: blocking ${Math.round(CC.blockingDuration)}, script ${Math.round((0,pC.k)(CC))}, render ${Math.round(zC)}, style/layout ${Math.round(IC)}, ${CC.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        (0, vC.p)(CC.scripts).slice(0, 3).forEach(((CC, FC) => {
          this.deps.log(`loaf s${FC+1} ${Math.round(CC.duration)} ms forced ${Math.round(CC.forcedStyleAndLayoutDuration)} ${WC(CC)}`)
        })), (0, vC.k)(CC) && this.freezes.freeze(CC, 3)
      }
    }

    function RC(CC, FC) {
      const zC = new HC({
        openMenus: FC,
        log: CC => {
          (0, gC.l)("frame", CC)
        },
        drain: () => {
          CC.drain()
        }
      });
      return "loaf" !== CC.kind || (CC.listen((CC => {
        zC.onEntry(CC)
      })), nC.k.subscribe("gameJoined", (() => {
        zC.joined(performance.now())
      })), nC.k.subscribe("gamePlayable", (() => {
        zC.playable(performance.now())
      })), (0, gC.u)((() => {
        zC.hide()
      })), zC.lateStart(performance.now())), zC
    }
    var OC = zC(1765);
    class bC {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.scripts = [], this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = CC => {
          var FC;
          const zC = CC;
          this.add(zC.startTime, zC.duration, zC.blockingDuration, (0, pC.k)(zC), zC.scripts), null === (FC = this.listener) || void 0 === FC || FC.call(this, zC)
        }, this.onLongTask = CC => {
          this.add(CC.startTime, CC.duration, 0, 0)
        }, this.loafObserver = (0, OC.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, OC.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(CC) {
        this.listener = CC
      }
      drain() {
        var CC;
        null === (CC = this.loafObserver) || void 0 === CC || CC.takeRecords().forEach(this.onLongFrame)
      }
      add(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
        this.scripts[this.next] = wC, this.entries.set([CC, FC, zC, IC], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(CC, FC) {
        if (null === this.kind) return "long tasks n/a";
        let zC = 0,
          IC = 0,
          wC = 0,
          cC = 0;
        for (let yC = 0; yC < this.size; yC++) {
          const gC = 4 * yC,
            kC = this.entries[gC] + this.entries[gC + 1];
          kC > CC && kC <= FC + 2 && (zC++, IC += this.entries[gC + 1], wC += this.entries[gC + 2], cC += this.entries[gC + 3])
        }
        const gC = "loaf" === this.kind && zC > 0 ? ` (blocking ${wC.toFixed(0)}, script ${cC.toFixed(0)})` : "";
        return `${zC} ${this.kind} ${IC.toFixed(0)} ms${gC}`
      }
      describeStraddler(CC, FC) {
        for (let zC = 0; zC < this.size; zC++) {
          const IC = 4 * zC,
            wC = this.entries[IC],
            cC = this.entries[IC + 1];
          if (wC < FC && wC + cC > FC + 2) {
            const IC = FC - Math.max(wC, CC);
            let gC = 0;
            for (const wC of this.scripts[zC]) gC += Math.max(0, Math.min(wC.startTime + wC.duration, FC) - Math.max(wC.startTime, CC));
            const yC = "loaf" === this.kind ? ` (script ${gC.toFixed(0)})` : "";
            return `${this.kind} past end ${cC.toFixed(0)} ms, ${IC.toFixed(0)} in it${yC}`
          }
        }
        return null
      }
    }
    var xC = zC(2744),
      ZC = zC(7106),
      EC = zC(2946);
    const QC = ["cube", "model", "sprite"],
      DC = 5e3;

    function uC(CC) {
      return QC.map((FC => {
        const zC = CC.filter((CC => CC.kind === FC)).length;
        return `${FC} ${zC}`
      })).join(", ")
    }
    class qC {
      constructor() {
        this.icons = [], this.doneMs = new Map
      }
      see(CC, FC) {
        if (null === CC || 0 === CC.length) return null;
        this.icons = CC;
        for (const IC of QC) {
          const zC = CC.filter((CC => CC.kind === IC));
          zC.every((CC => {
            let {
              drawn: FC
            } = CC;
            return FC
          })) ? zC.length > 0 && !this.doneMs.has(IC) && this.doneMs.set(IC, FC) : this.doneMs.delete(IC)
        }
        if (this.blank().length > 0) return null;
        const zC = [...this.doneMs].map((CC => {
          let [FC, zC] = CC;
          return `${FC} ${Math.round(zC)} ms`
        }));
        return `creative list open to all ${CC.length} visible icons drawn: ${Math.round(FC)} ms (${uC(CC)}; last ${zC.join(", ")})`
      }
      closed(CC) {
        const FC = this.blank();
        return 0 === FC.length ? null : `creative list closed after ${Math.round(CC)} ms, ${FC.length} of ${this.icons.length} visible icons not drawn (${uC(FC)})`
      }
      blank() {
        return this.icons.filter((CC => {
          let {
            drawn: FC
          } = CC;
          return !FC
        }))
      }
    }
    const dC = new Map;

    function hC(CC) {
      if (void 0 === dC.get(CC)) {
        dC.set(CC, CC.startsWith("data:"));
        const FC = new Image,
          zC = () => {
            dC.set(CC, !0)
          };
        FC.onload = zC, FC.onerror = zC, FC.src = CC
      }
      return !0 === dC.get(CC)
    }

    function TC(CC) {
      const FC = document.querySelector(".CreativeItemSlots");
      if (null === FC || !(0, EC.d)(FC)) return null;
      const zC = FC.getBoundingClientRect(),
        IC = xC.gameBridge.latest("inventory").player.length,
        wC = [];
      for (const kC of FC.querySelectorAll(".LazyLoadedItemWrapper")) {
        var cC, gC, yC;
        const {
          top: FC,
          bottom: GC,
          height: vC
        } = kC.getBoundingClientRect();
        if (0 === vC || GC <= zC.top || FC >= zC.bottom) continue;
        const pC = kC.querySelector("[data-inven-idx]");
        if (null === pC) return null;
        const nC = xC.gameBridge.lookup("itemIcon", null !== (cC = (0, ZC.h)(CC[Number(pC.dataset.invenIdx) - IC])) && void 0 !== cC ? cC : ""),
          MC = null !== (gC = null === (yC = pC.querySelector(".DrawnBlockIcon")) || void 0 === yC ? void 0 : yC.style.backgroundImage) && void 0 !== gC ? gC : "";
        "drawnBlock" === nC.kind ? wC.push({
          kind: "cube",
          drawn: "" !== MC
        }) : "model" === nC.kind ? wC.push({
          kind: "model",
          drawn: "" !== MC && !MC.includes(nC.url)
        }) : wC.push({
          kind: "sprite",
          drawn: hC(nC.url)
        })
      }
      return wC
    }

    function BC(CC, FC, zC) {
      const IC = new qC;
      let wC = !1;
      const cC = () => {
        const yC = performance.now() - FC;
        if (!zC()) {
          const CC = IC.closed(yC);
          return void(null !== CC && (0, gC.l)("frame", CC))
        }
        const kC = TC(CC.creativeItemIds());
        wC ||= null !== kC;
        const GC = IC.see(kC, yC);
        null !== GC ? (0, gC.l)("frame", GC) : (wC || yC < DC) && requestAnimationFrame(cC)
      };
      cC()
    }
    let XC = !1;

    function mC() {
      if (XC) return;
      XC = !0;
      let CC = 0,
        FC = !1;
      nC.k.subscribe("appManagerUpdated|menuStack", (IC => {
        const wC = "inventory" === (0, kC.t)(IC);
        if (wC && !FC) {
          const IC = ++CC,
            wC = performance.now();
          Promise.resolve().then((() => zC(40069))).then((zC => {
            BC(zC, wC, (() => FC && CC === IC))
          }))
        }
        FC = wC
      }))
    }
    var LC = zC(44992);
    const lC = 1e4;

    function eC(CC) {
      return Math.round(CC).toString()
    }

    function sC(CC, FC) {
      return CC < 0 ? "not yet" : CC < FC ? "before the join" : `+${((CC-FC)/1e3).toFixed(1)} s`
    }

    function jC(CC, FC, zC, IC, wC) {
      const cC = zC.textureMs - FC.textureMs,
        gC = zC.rasterMs - FC.rasterMs,
        yC = zC.encodeMs - FC.encodeMs,
        kC = zC.modelMs - FC.modelMs,
        GC = zC.pageDraws - FC.pageDraws,
        vC = zC.modelPageDraws - FC.modelPageDraws;
      return `icons ${CC} (${sC(wC,IC)}): page ${GC+vC} drawn (models ${vC}), ${eC(cC+gC+yC+kC)} ms main thread (textures ${eC(cC)}, raster ${eC(gC)}, encode ${eC(yC)}, models ${eC(kC)}), longest piece ${eC(zC.maxMs)} ms; worker ${zC.workerDraws-FC.workerDraws} drawn, asked ${sC(zC.workerAskedMs,IC)}, started ${sC(zC.workerStartedMs,IC)}`
    }
    let KC = !1,
      YC = null;

    function rC(CC, FC, zC) {
      (0, gC.l)("frame", jC(CC, FC, (0, LC.b)(), zC, performance.now()))
    }
    var AC = zC(13921),
      oC = zC(3988);
    const CF = 250,
      FF = 40,
      zF = 240,
      IF = "ChatInput";
    let wF = !1;

    function cF(CC) {
      let FC = 0;
      return zC => {
        FC >= CC || (FC++, (0, gC.l)("frame", `${zC}${FC===CC?" (last of these lines)":""}`))
      }
    }

    function gF() {
      if (wF) return;
      wF = !0;
      const CC = cF(FF),
        FC = cF(FF),
        zC = cF(zF);
      let IC = 0,
        wC = !1,
        gC = 0,
        yC = 0,
        kC = 0,
        GC = 0,
        vC = null;

      function pC() {
        null !== vC && (clearTimeout(vC), vC = null), 0 !== kC && (zC(`chat keys ${kC} in ${(0,cC.b)(performance.now()-GC)} ms from ${(0,cC.b)(GC)} ms`), kC = 0, yC++)
      }

      function nC() {
        let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        IC = performance.now(), wC = !1, gC = 0, yC = 0, CC(`chat ${FC?"already open":"opened"} at ${(0,cC.b)(IC)} ms`)
      }

      function MC() {
        pC();
        const CC = performance.now();
        FC(`chat closed (${wC?"sent":"not sent"}) at ${(0,cC.b)(CC)} ms: open ${(0,cC.b)(CC-IC)} ms, ${gC} keys in ${yC} batches`)
      }(0, oC.g)((() => {
        (0, oC.b)() ? nC(): MC()
      })), (0, oC.i)((() => {
        (0, oC.b)() && (wC = !0)
      })), document.addEventListener("input", (CC => {
        (0, oC.b)() && CC.target instanceof HTMLElement && CC.target.classList.contains(IF) && (gC++, 0 === kC && (GC = performance.now(), vC = setTimeout(pC, CF)), kC++)
      }), {
        capture: !0,
        passive: !0
      }), (0, oC.b)() && nC(!0)
    }
    var yF = zC(44983),
      kF = zC(54931);

    function GF(CC, FC) {
      const zC = [`chunks +${(0,kF.d)(CC.chunksReceived,FC.chunksReceived)} got`, `+${(0,kF.d)(CC.chunksCancelled,FC.chunksCancelled)} cancelled`];
      CC.chunksStored >= 0 && zC.push(`${CC.chunksStored} stored`);
      const IC = `jobs +${(0,kF.d)(CC.jobsSent,FC.jobsSent)} sent, +${(0,kF.d)(CC.jobsDone,FC.jobsDone)} done, ${CC.jobsInFlight} in flight`;
      return `${zC.join(", ")}; ${IC}; workers ${CC.workersLive} live, ${CC.workersRetired} retired`
    }
    class vF {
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
        }, this.lastMs = 0, this.hidden = new yF.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(CC) {
        this.source = CC
      }
      start(CC) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = CC
      }
      take(CC) {
        var FC;
        const zC = [];
        if (!0 === (null === (FC = this.source) || void 0 === FC ? void 0 : FC.call(this, this.now)) && (IC = this.now, wC = this.before, IC.chunksReceived !== wC.chunksReceived || IC.chunksCancelled !== wC.chunksCancelled || IC.chunksStored !== wC.chunksStored || IC.jobsSent !== wC.jobsSent || IC.jobsDone !== wC.jobsDone || IC.jobsInFlight !== wC.jobsInFlight || IC.workersLive !== wC.workersLive || IC.workersRetired !== wC.workersRetired)) {
          zC.push(GF(this.now, this.before));
          const CC = this.before;
          this.before = this.now, this.now = CC
        }
        var IC, wC;
        const cC = this.hidden.totals(CC),
          gC = cC.changes - this.hiddenBefore.changes,
          yC = cC.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((gC > 0 || yC > 0) && (zC.push((0, yF.f)({
            changes: gC,
            hiddenMs: yC
          })), this.hiddenBefore = cC), 0 === zC.length) return null;
        const kC = `load ${Math.round((CC-this.lastMs)/1e3)}s: ${zC.join("; ")}`;
        return this.lastMs = CC, kC
      }
    }
    class pF {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(CC, FC, zC) {
        this.count++, "paced" === CC ? this.paced++ : "skipped" === CC && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = FC, this.longestAhead = zC)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const CC = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${CC} other, longest ${this.longest} in ${(0,cC.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const nF = 4294967295,
      MF = 6e4;

    function NF(CC) {
      return CC.total = -1, CC.images = -1, CC.largest = -1, CC.growth = -1, CC
    }

    function iF(CC) {
      return CC >= 0 ? Math.ceil(CC / 1024) : "n/a"
    }

    function tF(CC, FC, zC) {
      null === FC ? (0, gC.l)("frame", CC) : CC.length + 2 + FC.length <= 360 ? (0, gC.l)("frame", `${CC}; ${FC}`) : ((0, gC.l)("frame", CC), (0, gC.l)("frame", `${zC}: ${FC}`))
    }

    function JF(CC) {
      return `uploaded ${CC.opened.total} bytes, frame before ${FC=CC.before.total,FC>=0?FC:"n/a"}`;
      var FC
    }

    function fF(CC) {
      const {
        opened: FC,
        before: zC
      } = CC, IC = CC.join > 0 ? `${Math.round(CC.sinceJoinMs)} ms into join ${CC.join}` : "join n/a";
      return `KiB images ${iF(FC.images)}+${iF(zC.images)}, largest ${iF(Math.max(FC.largest,zC.largest))}, growth ${iF(FC.growth)}+${iF(zC.growth)}, after ${iF(CC.after)}; ${IC}`
    }
    class UF {
      constructor() {
        this.current = NF({}), this.before = NF({}), this.pause = null, this.sizes = [0, 0, 0, 0, 0], this.join = 0, this.joinedMs = 0, this.missedMs = 0, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !1
      }
      joined(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        return this.endJoin(CC), this.join++, this.joinedMs = FC, this.missedMs = CC - FC, this.joinBytes = -1, this.joinFrames = 0, this.joinOpen = !0, this.sizes.fill(0), this.join
      }
      inJoinWindow(CC) {
        return this.join > 0 && CC - this.joinedMs < MF
      }
      counted() {
        return this.current.total >= 0
      }
      endJoin(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = CC - this.joinedMs;
        if (this.joinOpen && !(FC && zC < MF) && (this.joinOpen = !1, this.joinBytes >= 0)) {
          const CC = this.missedMs > 0 ? `, its first ${(0,cC.b)(this.missedMs/1e3)} s not counted` : "";
          (0, gC.l)("frame", `join ${this.join} uploaded ${this.joinBytes} bytes in ${this.joinFrames} drawn frames, first ${(0,cC.b)(Math.min(zC,MF)/1e3)} s${CC}`)
        }
      }
      drawn(CC) {
        const FC = this.current;
        this.current = NF(this.before), this.before = CC ? FC : NF(FC), CC || (this.pause = null)
      }
      frame(CC, FC, zC, wC) {
        const cC = null === CC ? nF : CC.headerWord(IC.bb.UploadBytes);
        if (null === CC || cC === nF) return;
        if (this.joinOpen && this.inJoinWindow(FC) && (this.joinBytes = Math.max(this.joinBytes, 0) + cC, zC && this.joinFrames++), !wC) return;
        const gC = this.current;
        gC.total = Math.max(gC.total, 0) + cC, gC.images = Math.max(gC.images, 0) + CC.headerWord(IC.bb.UploadImageBytes), gC.largest = Math.max(gC.largest, CC.headerWord(IC.bb.UploadLargestImage)), gC.growth = Math.max(gC.growth, 0) + CC.headerWord(IC.bb.GrowthCopyBytes), null !== this.pause && (this.pause.after = gC.total)
      }
      closed(CC, FC) {
        this.pause = null;
        const {
          current: zC,
          before: IC
        } = this;
        if (CC >= 2e3 || zC.total < 0 || IC.total < 0 || !this.inJoinWindow(FC)) return;
        const wC = (zC.total + IC.total) / 1048576;
        this.sizes[wC < .5 ? 0 : wC <= 2 ? 1 : wC <= 4 ? 2 : wC <= 8 ? 3 : 4]++
      }
      longFrame(CC, FC) {
        if (!this.counted()) return null;
        const zC = Math.max(0, FC - CC - this.joinedMs);
        return this.pause = {
          opened: {
            ...this.current
          },
          before: {
            ...this.before
          },
          after: -1,
          join: this.join,
          sinceJoinMs: zC
        }, this.pause
      }
      takeSizes() {
        const {
          sizes: CC
        } = this, FC = CC.some((CC => CC > 0)) ? `upload MiB .5/2/4/8: ${CC.join("/")}` : null;
        return CC.fill(0), FC
      }
    }
    const SF = 2e4,
      PF = 5e3,
      WF = 6e4,
      VF = 250,
      aF = 10,
      HF = 6e4,
      RF = 40,
      OF = 2,
      bF = 8192;

    function xF(CC) {
      return CC.mainMs = 0, CC.renderMs = 0, CC.ticks = 0, CC.tickMs = 0, CC.rafs = 0, CC.pendingBefore = -1, CC.pendingMax = -1, CC.pendingAfter = -1, CC
    }

    function ZF() {
      return xF({})
    }
    class EF {
      constructor() {
        this.intervals = new Float64Array(bF), this.totals = ZF(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new pF, this.shown = 0, this.dropped = 0
      }
      reset() {
        xF(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function QF() {
      var CC, FC;
      const zC = GC.f.stack();
      return [null !== (CC = null === (FC = (0, yC.h)(zC)) || void 0 === FC ? void 0 : FC.toLowerCase()) && void 0 !== CC ? CC : null, (0, kC.t)(zC)].filter((CC => null !== CC)).join("+") || "none"
    }
    class DF {
      constructor() {
        this.longTasks = new bC, this.loafScripts = RC(this.longTasks, QF), this.summary = new EF, this.current = ZF(), this.uploads = new UF, this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = aF, this.joinLines = 0, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new vF, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (CC, FC, zC, wC, cC, gC) => {
          this.ahead = CC.headerWord(IC.bb.Pacing) & IC.ub.AheadMask, this.frame(FC, zC, wC, cC, CC.headerWord(IC.bb.RenderUs) / 1e3, CC.headerWord(IC.bb.TicksRun), gC, CC.headerWord(IC.bb.RenderPending), CC)
        }, this.wasmPeekPaced = CC => {
          const FC = performance.now();
          this.frame(FC, FC, "paced", CC, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (CC, FC, zC) => {
          this.frame(CC, FC, "drawn", zC, FC - CC, 0, 0, -1)
        }, this.jsTick = CC => {
          this.current.mainMs += CC, this.current.ticks++, this.current.tickMs += CC
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const CC = performance.now();
          let FC = 0;
          this.longTasks.drain();
          for (const zC of this.waiting) {
            if (zC.dueMs > CC) {
              this.waiting[FC++] = zC;
              continue
            }
            const IC = [`long frame ${(0,cC.b)(zC.intervalMs)} ms ending at ${(0,cC.b)(zC.endMs)} ms: main ${(0,cC.b)(zC.mainMs)} (render ${(0,cC.b)(zC.renderMs)}, ${zC.ticks} ticks ${(0,cC.b)(zC.tickMs)}), outside ${(0,cC.b)(zC.intervalMs-zC.mainMs)}`, `${zC.rafs} rafs`];
            zC.pendingBefore >= 0 && IC.push(`pending ${zC.pendingBefore} -> ${zC.pendingAfter} (max ${zC.pendingMax})`), IC.push(this.longTasks.describe(zC.endMs - zC.intervalMs, zC.endMs));
            const wC = this.longTasks.describeStraddler(zC.endMs - zC.intervalMs, zC.endMs);
            null !== wC && IC.push(wC), null !== zC.uploads && IC.push(JF(zC.uploads)), tF(IC.join("; "), zC.uploads && fF(zC.uploads), `long frame ending at ${(0,cC.b)(zC.endMs)} ms`)
          }
          this.waiting.length = FC, FC > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - CC))
        }, this.flush = () => {
          this.flushTimer = null;
          const CC = performance.now(),
            FC = Math.round((CC - this.lastFlushMs) / 1e3);
          this.lastFlushMs = CC, this.scheduleFlush();
          if (this.logSummary(FC) || this.inGameSinceFlush) {
            const FC = this.loadLine.take(CC);
            null !== FC && (0, gC.l)("frame", FC)
          }
          this.uploads.endJoin(CC, !0), this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(CC, FC) {
        var zC;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, gC.l)("frame", `start: ${CC} client, ${FC}, dpr ${window.devicePixelRatio}, long tasks ${null!==(zC=this.longTasks.kind)&&void 0!==zC?zC:"n/a"}; a summary each ${SF/1e3} s in game (${PF/1e3} s for the first ${WF/1e3} s), outliers over ${VF} ms`)
      }
      setLoadCounts(CC) {
        this.loadLine.setSource(CC)
      }
      joined() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.startedMs = performance.now(), CC && (this.joinLines = this.uploads.joined(this.startedMs, FC) <= OF ? RF : 0), this.scheduleFlush()
      }
      left() {
        this.uploads.endJoin(performance.now())
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const CC = performance.now() - this.startedMs < WF;
        this.flushTimer = setTimeout(this.flush, CC ? PF : SF)
      }
      frame(CC, FC, zC, IC, cC, gC, yC, kC) {
        let GC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
        const vC = (0, wC.b)(zC);
        if (!IC) return this.uploads.frame(GC, CC, vC, !1), this.restart(), void(this.lastPending = kC);
        const pC = this.current;
        if (vC) {
          const FC = this.lastDrawnStartMs >= 0;
          FC && (pC.pendingAfter = this.lastPending, this.closeInterval(CC - this.lastDrawnStartMs, CC)), this.lastDrawnStartMs = CC, xF(pC).pendingBefore = this.lastPending, this.uploads.drawn(FC), this.summary.undrawn.drawn()
        } else this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(zC, FC - this.lastDrawnStartMs, this.ahead);
        this.uploads.frame(GC, CC, vC, !0), pC.mainMs += FC - CC, pC.renderMs += cC, pC.ticks += gC, pC.tickMs += yC, pC.pendingMax = Math.max(pC.pendingMax, kC), this.lastPending = kC, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, kC)
      }
      closeInterval(CC, FC) {
        const zC = this.summary,
          IC = this.current;
        zC.frames < bF && (zC.intervals[zC.frames] = CC), zC.frames++, zC.maxMs = Math.max(zC.maxMs, CC), (0, AC.z)(CC), this.uploads.closed(CC, FC);
        const wC = zC.totals;
        wC.mainMs += IC.mainMs, wC.renderMs += IC.renderMs, wC.ticks += IC.ticks, wC.tickMs += IC.tickMs, wC.rafs += IC.rafs, CC > 50 && zC.slow++, CC > VF && this.outlier(CC, FC)
      }
      outlier(CC, FC) {
        const zC = Math.floor((FC - this.lastRefillMs) / HF);
        if (zC > 0 && (this.tokens = Math.min(aF, this.tokens + zC), this.lastRefillMs += zC * HF), this.tokens > 0) this.tokens--;
        else {
          if (!(this.joinLines > 0 && this.uploads.counted() && this.uploads.inJoinWindow(FC))) return void this.summary.dropped++;
          this.joinLines--
        }
        this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: FC,
          intervalMs: CC,
          dueMs: performance.now() + 1e3,
          uploads: this.uploads.longFrame(CC, FC)
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)
      }
      logSummary(CC) {
        const FC = this.summary,
          zC = FC.totals;
        if (0 === FC.frames) return FC.undrawn.count > 0 && (0, gC.l)("frame", `${CC}s: no frames drawn, ${FC.undrawn.describe()}; pending max ${zC.pendingMax}`), FC.undrawn.count > 0;
        const IC = FC.intervals.subarray(0, Math.min(FC.frames, bF)).sort(),
          wC = [`${FC.frames} frames, median ${(0,cC.b)((0,cC.c)(IC,.5))} p95 ${(0,cC.b)((0,cC.c)(IC,.95))} max ${(0,cC.b)(FC.maxMs)} ms, ${FC.slow} over 50, ${FC.shown+FC.dropped} over ${VF}`, `${zC.rafs} rafs, ${FC.undrawn.describe()}`, `main ${(0,cC.b)(zC.mainMs)} ms (render ${(0,cC.b)(zC.renderMs)}, ${zC.ticks} ticks ${(0,cC.b)(zC.tickMs)})`];
        return zC.pendingMax >= 0 && wC.push(`pending max ${zC.pendingMax}`), this.ahead >= 0 && wC.push(`${this.ahead} frames ahead`), wC.push(`outliers ${FC.shown} logged, ${FC.dropped} dropped`), this.loafScripts.dropped > 0 && wC.push(`loaf lines dropped ${this.loafScripts.dropped}`), tF(`${CC}s: ${wC.join("; ")}`, this.uploads.takeSizes(), `${CC}s`), !0
      }
    }
    let uF = null;

    function qF(CC, FC) {
      return uF ??= new DF, (0, AC.K)(FC.split(",", 1)[0]), KC || (KC = !0, nC.k.subscribe("gameJoined", (() => {
        null !== YC && (clearTimeout(YC), YC = null)
      })), nC.k.subscribe("gamePlayable", (() => {
        const CC = (0, LC.d)();
        null !== CC ? (rC("at playable", CC.atJoin, CC.joinedMs), YC = setTimeout((() => {
          YC = null, rC(lC / 1e3 + " s after playable", CC.atJoin, CC.joinedMs)
        }), lC)) : (0, gC.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), mC(), (0, AC.L)(), gF(), uF.start(CC, FC), uF
    }
  },
  8499: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => MC,
      h: () => GC,
      j: () => NC
    });
    var IC = zC(1670),
      wC = zC(1435);
    const cC = 300,
      gC = 2e3,
      yC = 500,
      kC = 40;

    function GC(CC) {
      const FC = CC.findLast((CC => "dialog" !== CC.kind));
      return void 0 === FC ? null : (0, wC.s)(FC)
    }

    function vC(CC) {
      const FC = (null !== CC && void 0 !== CC ? CC : "").trim().replace(/[\s=,:]+/g, ".").slice(0, kC);
      return "" === FC ? "-" : FC
    }

    function pC(CC, FC) {
      const zC = [...CC].filter((CC => {
        let [, zC] = CC;
        return FC - zC <= gC
      })).sort(((CC, FC) => FC[1] - CC[1])).map((CC => {
        let [zC, IC] = CC;
        return `${zC}:${Math.max(0,Math.round(FC-IC))}`
      }));
      return zC.length > 0 ? `recent=${zC.join(",")}` : "via=programmatic"
    }

    function nC(CC) {
      return CC ? "1" : "0"
    }

    function MC(CC) {
      const FC = new Map;
      let zC = 0,
        IC = CC.everythingMenu(),
        wC = CC.inGameMenu(),
        gC = "inventory" === wC && CC.chestOpen(),
        kC = null,
        GC = !1;
      const MC = FC => {
          if (!GC) {
            if (zC === cC) return GC = !0, void CC.log(`menu line cap reached: ${cC} lines logged this page load`);
            zC++, CC.log(FC)
          }
        },
        NC = () => {
          const FC = CC.page();
          return `locked=${nC(FC.locked)} hidden=${nC(FC.hidden)} focus=${nC(FC.focused)}`
        },
        iC = zC => {
          CC.defer((() => {
            MC(`${zC} ${pC(FC,CC.now())} ${NC()}`)
          }))
        };
      return {
        signal: zC => {
          FC.set(zC, CC.now())
        },
        everythingMenuChanged: CC => {
          const FC = IC;
          IC = CC, null === FC && null !== CC ? iC(`menu open name=${vC(CC)}`) : null !== FC && null === CC && iC(`menu close name=${vC(FC)}`)
        },
        inGameMenuChanged: FC => {
          const zC = wC;
          if (wC = FC, "inventory" === FC) return void(gC = CC.chestOpen() || null !== kC && CC.now() - kC <= yC);
          const IC = "inventory" === zC && (gC || CC.chestOpen());
          gC = !1, IC && iC(`chest close to=${vC(FC)} menu=${vC(CC.everythingMenu())} alive=${nC(CC.alive())}`)
        },
        chestToggled: zC => {
          if (!zC) return void FC.set("serverClose", CC.now());
          kC = CC.now();
          iC(`chest open again=${nC("inventory"===wC)}`)
        }
      }
    }

    function NC(CC) {
      return "Escape" === CC.key ? "escape" : (0, IC.i)(CC.target) ? null : "Tab" === CC.key ? "tab" : "key"
    }
  },
  45059: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      e: () => IC
    });
    const IC = "bloxd-wasm-joined",
      wC = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);