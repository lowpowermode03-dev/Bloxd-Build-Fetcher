export const id = 91;
export const ids = [90, 91];
export const modules = {
  43100: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      f: () => nm,
      g: () => em,
      i: () => Km,
      k: () => cm,
      m: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(922);
    const Om = {
      frame: mm => {
        const xm = requestAnimationFrame((() => {
          mm()
        }));
        return () => {
          cancelAnimationFrame(xm)
        }
      },
      afterFrame: mm => {
        const xm = setTimeout(mm, 0);
        return () => {
          clearTimeout(xm)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class nm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.d,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = mm, this.page = xm, this.onHiddenMount = Qm, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (mm(), () => {}) : (xm ? this.waiting.unshift(mm) : this.waiting.push(mm), this.schedule(), () => {
          const xm = this.waiting.indexOf(mm);
          xm >= 0 && (this.waiting.splice(xm, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(mm) {
        this.finishing = !0, this.allMounted.length = 0;
        const xm = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? mm() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(xm))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? xm() : this.page.afterFrame(xm)
      }
      whenAllMounted(mm) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (mm(), () => {}) : (this.allMounted.push(mm), () => {
          const xm = this.allMounted.indexOf(mm);
          xm >= 0 && this.allMounted.splice(xm, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const xm = performance.now();
        for (; this.waiting.length > 0 && mm() && (this.mountNext(), !(performance.now() - xm >= 30)););
      }
      mountWhile(mm) {
        for (; this.waiting.length > 0 && mm();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((mm => {
          this.cancelIdle = null, this.mountForTask((() => mm.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const mm = this.waiting.shift(),
          xm = !this.shown,
          Qm = performance.now();
        try {
          mm()
        } finally {
          xm && this.onHiddenMount(performance.now() - Qm), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const mm of this.allMounted.splice(0)) mm()
        }
      }
      stop() {
        var mm, xm, Qm;
        null === (mm = this.cancelIdle) || void 0 === mm || mm.call(this), this.cancelIdle = null, null === (xm = this.cancelFrame) || void 0 === xm || xm.call(this), this.cancelFrame = null, null === (Qm = this.cancelAfterFrame) || void 0 === Qm || Qm.call(this), this.cancelAfterFrame = null
      }
    }
    let gm = null;

    function Ym(mm) {
      return gm = mm, () => {
        gm === mm && (gm = null)
      }
    }

    function cm() {
      var mm;
      null === (mm = gm) || void 0 === mm || mm.hurry()
    }

    function Km(mm) {
      null !== gm ? gm.finish(mm) : mm()
    }
    const ym = (0, am.createContext)(null);

    function em(mm) {
      let {
        children: xm,
        first: Qm = !1
      } = mm;
      const Xm = (0, am.useContext)(ym),
        [Om, nm] = (0, am.useState)(null === Xm);
      return (0, am.useEffect)((() => {
        if (!Om && null !== Xm) return Xm.request((() => {
          nm(!0)
        }), Qm)
      }), [Qm, Om, Xm]), Om ? (0, am.createElement)(am.Fragment, null, xm) : null
    }
  },
  8254: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km
    });
    var am = Qm(16),
      Xm = Qm(23),
      Om = Qm(1582),
      nm = Qm(2338);
    const gm = 3e4,
      Ym = 1e3;

    function cm() {
      return "visible" === document.visibilityState && "inGame" === am.e.get("gameState") && (0, Om.H)()
    }

    function Km(mm, xm) {
      (0, nm.q)() || function(mm, xm, Qm) {
        let am = 0;
        const Xm = setInterval((() => {
          xm() && (am += Ym, am >= mm && (clearInterval(Xm), Qm()))
        }), Ym)
      }(gm, cm, (() => {
        xm().then((() => {
          mm(`saved for the player after ${gm/1e3} s of play`), (0, nm.E)(), Xm.k.LK("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  13624: (mm, xm, Qm) => {
    function am(mm, xm) {
      return 0 === mm.length ? 0 : mm[Math.min(mm.length - 1, Math.floor(xm * mm.length))]
    }

    function Xm(mm) {
      return mm.toFixed(1)
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  42488: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      LOOK_DEBUG_HEADER: () => ym,
      endLookDebugTake: () => Pm,
      saveLookCapture: () => tm,
      startLookDebug: () => um
    });
    var am = Qm(8532),
      Xm = Qm(2338),
      Om = Qm(2651);
    const nm = new Map(Object.entries(am.F).map((mm => {
      let [xm, Qm] = mm;
      return [Qm, xm]
    })));

    function gm(mm) {
      return (0, Om.u)(mm).toFixed(1)
    }

    function Ym(mm, xm) {
      return `camera set by ${nm.get(mm[xm+1])}: heading ${`${gm(mm[xm+2])} -> ${gm(mm[xm+4])}`} deg, pitch ${`${gm(mm[xm+3])} -> ${gm(mm[xm+5])}`} deg, at ${mm[xm].toFixed(1)} ms`
    }
    var cm = Qm(42492),
      Km = Qm(1203);
    const ym = 2;

    function em(mm) {
      return Number.isFinite(mm) ? String(Math.round(10 * mm) / 10) : String(mm)
    }

    function Fm(mm) {
      return Number.isFinite(mm) ? mm.toFixed(1) : String(mm)
    }
    class bm {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.iN = 0, this.pastLimit = 0, this.lockSkips = 0, this.oF = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.iN > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.iN > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Vm {
      constructor() {
        var mm = this;
        this.topicOn = (0, Xm.o)("look"), this.remote = (0, Xm.q)(), this.tally = new bm, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(xm) {
          let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (cm.m.step(xm, Qm), !mm.topicOn) return;
          const am = xm[Qm],
            Xm = xm[Qm + 1],
            Om = xm[Qm + 2],
            nm = xm[Qm + 3],
            gm = xm[Qm + 4],
            Ym = xm[Qm + 5],
            Km = xm[Qm + 6],
            ym = xm[Qm + 7],
            bm = xm[Qm + 8],
            Vm = xm[Qm + 9],
            Dm = mm.tally;
          switch (Dm.frames++, Dm.menuFrames += xm[Qm + 10], Dm.frozenFrames += xm[Qm + 11], Dm.locklessFrames += xm[Qm + 12], Dm.unpointedDrops += xm[Qm + 13], Dm.menuDrops += xm[Qm + 14], Dm.frozenDrops += xm[Qm + 15], Km) {
            case cm.j.idle:
              return void Dm.idle++;
            case cm.j.oF:
              return void Dm.oF++;
            case cm.j.qN:
              return Dm.lockSkips++, void(0 === Om && 0 === nm || mm.outlier(`lock skip dropped raw (${em(Om)}, ${em(nm)}) at ${Fm(am)} ms`))
          }
          Dm.looked++, Number.isFinite(Xm) && (Dm.dtMin = Math.min(Dm.dtMin, Xm), Dm.dtMax = Math.max(Dm.dtMax, Xm), Dm.dtSum += Xm, Xm > 0 && (Dm.peakRate = Math.max(Dm.peakRate, Math.hypot(gm, Ym) / Xm))), Dm.raw[0] += Om, Dm.raw[1] += nm, 0 === Om && 0 === nm || Dm.rawFrames++, Dm.turned[0] += gm, Dm.turned[1] += Ym;
          const um = Math.abs(Om) > Vm || Math.abs(nm) > Vm,
            Pm = `raw (${em(Om)}, ${em(nm)}) over ${Fm(Xm)} ms, limit ${em(Vm)}, filter v (${ym.toFixed(3)}, ${bm.toFixed(3)}) px/ms, at ${Fm(am)} ms`;
          Km === cm.j.iN ? (Dm.iN++, mm.outlier(`spike put right: ${Pm} -> turned (${em(gm)}, ${em(Ym)})`)) : um ? (Dm.pastLimit++, mm.outlier(`kept past limit: ${Pm}`)) : Xm > 50 && (Dm.longFrames++, mm.remote || mm.outlier(`long frame: ${Pm}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = mm => {
          this.pointerType = mm.pointerType, this.pointerMoved = "pointermove" === mm.type
        }, this.onMouseMove = mm => {
          var xm;
          const Qm = null !== document.pointerLockElement;
          if (cm.m.mouseMove(mm, Qm), !this.topicOn) return;
          const am = this.tally,
            {
              movementX: Xm,
              movementY: Om
            } = mm;
          am.events++, am.pointers.set(this.pointerType, (null !== (xm = am.pointers.get(this.pointerType)) && void 0 !== xm ? xm : 0) + 1);
          const nm = Math.max(Math.abs(Xm), Math.abs(Om));
          am.eventMax = Math.max(am.eventMax, nm), nm > 0 && ("touch" !== this.pointerType || this.pointerMoved) && am.pointerMoves++, nm >= 200 && (am.bigEvents++, this.eventOutlier(`big mousemove (${Xm}, ${Om}) at ${Fm(mm.timeStamp)} ms, lock ${Qm?"held":"free"}`))
        }, this.onLockChange = () => {
          const mm = document.pointerLockElement;
          mm ? cm.m.lockGained() : cm.m.change(cm.e.lockLost), this.topicOn && (0, Xm.j)("look", `pointer lock ${mm?`gained (${mm.tagName.toLowerCase()})`:"lost"} at ${Fm(performance.now())} ms`)
        }, this.onLockError = () => {
          cm.m.change(cm.e.lockError), this.topicOn && (0, Xm.j)("look", `pointer lock request failed at ${Fm(performance.now())} ms`)
        }, this.onVisibility = () => {
          cm.m.change("hidden" === document.visibilityState ? cm.e.hidden : cm.e.visible), this.topicOn && (0, Xm.j)("look", `page ${document.visibilityState} at ${Fm(performance.now())} ms`)
        }, this.onFocus = () => {
          cm.m.change(cm.e.focus)
        }, this.onBlur = () => {
          cm.m.change(cm.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const mm = this.tally;
          if (this.tally = new bm, !mm.moved()) return;
          if (this.remote && !mm.hasEvent()) {
            const xm = performance.now();
            if (!mm.unlooked() || xm - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = xm
          }
          const xm = mm.looked > 0 ? mm.dtSum / mm.looked : NaN,
            Qm = [`${mm.frames} frames (${mm.looked} looked, ${mm.idle} idle${"wasm"===cm.m.client?`, ${mm.oF} carried`:""})`, `dt avg ${Fm(xm)} min ${Fm(mm.dtMin)} max ${Fm(mm.dtMax)}, ${mm.longFrames} long`, `${mm.events} mousemoves (max ${em(mm.eventMax)} px, ${mm.bigEvents} big)`, `raw (${em(mm.raw[0])}, ${em(mm.raw[1])}) turned (${em(mm.turned[0])}, ${em(mm.turned[1])})`, `peak ${mm.peakRate.toFixed(2)} px/ms`, `put right ${mm.iN}, past limit ${mm.pastLimit}, lock skips ${mm.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          mm.dropped > 0 && Qm.push(`${mm.dropped} doubled spike copies dropped`), mm.cameraSets > 0 && Qm.push(`${mm.cameraSets} camera sets`), mm.cameraSetsLost > 0 && Qm.push(`${mm.cameraSetsLost} camera set records lost`), mm.lost > 0 && Qm.push(`${mm.lost} records lost`), mm.suppressed > 0 && Qm.push(`${mm.suppressed} outlier lines not shown`), (0, Xm.j)("look", `1s: ${Qm.join("; ")}`);
          const am = [];
          mm.events > 0 && am.push(`moves by pointer: ${Array.from(mm.pointers,(mm=>{let[xm,Qm]=mm;return`${xm} ${Qm}`})).join(", ")}`), "wasm" === cm.m.client && am.push(`menu ${mm.menuFrames}, frozen ${mm.frozenFrames}, lockless ${mm.locklessFrames} frames`, `moves dropped: unpointed ${mm.unpointedDrops}, menu ${mm.menuDrops}, frozen ${mm.frozenDrops}`), am.length > 0 && (!this.remote || mm.inputWorthLogging()) && (0, Xm.j)("look", `1s input: ${am.join("; ")}`)
        }
      }
      start(mm, xm) {
        if (cm.m.start(mm, null !== document.pointerLockElement), this.takes = xm, this.topicOn) {
          const {
            screen: xm
          } = window;
          (0, Xm.j)("look", `start: ${mm} client, dpr ${window.devicePixelRatio}, screen ${xm.width}x${xm.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Km.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const mm of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(mm, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Xm.h)("look", (() => cm.m.dumpText()))
        }
      }
      outlier(mm) {
        const xm = this.tally;
        xm.outliers >= 20 ? xm.suppressed++ : (xm.outliers++, (0, Xm.j)("look", mm))
      }
      eventOutlier(mm) {
        const xm = this.tally;
        xm.eventLines >= 10 ? xm.suppressed++ : (xm.eventLines++, (0, Xm.j)("look", mm))
      }
      takeRecords() {
        if (null === this.takes) return;
        const mm = this.takes.look();
        if (mm.length >= ym) {
          this.counted(cm.e.stepsLost, mm[0]), this.counted(cm.e.droppedCopies, mm[1]);
          for (let xm = ym; xm + cm.g <= mm.length; xm += cm.g) this.record(mm, xm)
        }
        const xm = this.takes.cameraSets();
        if (xm.length >= am.s) {
          this.counted(cm.e.cameraSetsLost, xm[0]);
          for (let mm = am.s; mm + am.t <= xm.length; mm += am.t) cm.m.cameraSet(xm, mm), this.topicOn && (this.tally.cameraSets++, this.outlier(Ym(xm, mm)))
        }
      }
      counted(mm, xm) {
        if (0 === xm) return;
        if (cm.m.change(mm, xm), !this.topicOn) return;
        const Qm = this.tally;
        mm === cm.e.droppedCopies ? Qm.dropped += xm : mm === cm.e.stepsLost ? Qm.lost += xm : Qm.cameraSetsLost += xm
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Dm = null;

    function um(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Dm ??= new Vm, Dm.start(mm, xm), Dm.record
    }

    function Pm() {
      var mm;
      null === (mm = Dm) || void 0 === mm || mm.endTake()
    }
    async function tm(mm) {
      var xm;
      null === (xm = Dm) || void 0 === xm || xm.takeRecords();
      const {
        clientHintsRead: am,
        debugDeviceLines: Xm
      } = await Qm.e(38).then((() => Qm(14139)));
      await am, cm.m.save({
        ...mm,
        device: Xm()
      })
    }
  },
  39582: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = new Set(["chunkBorders"])
  },
  42873: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => am
    });
    const am = 3,
      Xm = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39837: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => cm
    });
    var am = Qm(2059),
      Xm = Qm(3804);

    function Om(mm) {
      var xm;
      return {
        ...Xm.c.store,
        yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
      }
    }

    function nm(mm, xm) {
      mm instanceof Promise ? mm.then(xm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : xm(mm)
    }
    class gm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var xm;
        this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
      }
      resize(mm, xm) {
        var Qm;
        this.size = {
          width: mm,
          height: xm
        }, null === (Qm = this.opened) || void 0 === Qm || Qm.resize(mm, xm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Ym {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), nm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [xm, Qm] of this.cosmetics) mm.setCosmetic(xm, Qm);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, xm) {
        var Qm;
        this.cosmetics.set(mm, xm), null === (Qm = this.opened) || void 0 === Qm || Qm.setCosmetic(mm, xm)
      }
      setNametag(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setNametag(mm)
      }
      playEmote(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.playEmote(mm)
      }
      setArmour(mm) {
        var xm;
        this.armour = mm, null === (xm = this.opened) || void 0 === xm || xm.setArmour(mm)
      }
      showScene(mm) {
        var xm;
        this.sceneShown = mm, null === (xm = this.opened) || void 0 === xm || xm.showScene(mm)
      }
      setParked(mm) {
        var xm;
        this.parked = mm, null === (xm = this.opened) || void 0 === xm || xm.setParked(mm)
      }
      setStill(mm) {
        var xm;
        this.still = mm, null === (xm = this.opened) || void 0 === xm || xm.setStill(mm)
      }
      setOrbit(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var xm;
        await this.ready, await (null === (xm = this.opened) || void 0 === xm ? void 0 : xm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, xm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (xm = mm.untilShown) || void 0 === xm ? void 0 : xm.call(mm))
      }
      lastShown() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, xm, Qm;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (xm = (Qm = this.opened).drawWaitState) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, xm, Qm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm || null === (Qm = xm.cantDraw) || void 0 === Qm ? void 0 : Qm.call(xm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        this.size = Qm, null === (mm = this.opened) || void 0 === mm || mm.resize(...Qm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const cm = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(mm) {
        this.host = mm
      }
      setDefaultHost(mm) {
        this.makeDefault = mm
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(mm) {
        return new gm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new gm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new gm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, xm) {
        return new Ym(this.current().openCharacter(mm, xm))
      }
    }
  },
  44522: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      reportLowDroppedToClassic: () => Fm,
      reportShaderPackCouldntRun: () => ym,
      reportShaderPackFailedInGame: () => em,
      reportShaderPackSession: () => bm
    });
    var am = Qm(433),
      Xm = Qm(896),
      Om = Qm(1985),
      nm = Qm(2469),
      gm = Qm(1994),
      Ym = Qm(42596),
      cm = Qm(1189),
      Km = Qm(42585);

    function ym(mm) {
      (0, nm.reportClientError)("matchmake_failed", mm, am.k[am.k.SHADER_PACK])
    }

    function em() {
      ym("shaderPack:failedToCompile"), Km.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: xm
          } = await Qm.e(203).then((() => Qm(11086)));
          await xm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: mm
          } = await Promise.resolve().then((() => Qm(6511)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the shader pack preset", mm)
      }))
    }

    function Fm() {
      ym("shaderPack:lowDroppedToClassic"), Km.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: xm
          } = await Qm.e(203).then((() => Qm(11086)));
          await xm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: mm
          } = await Promise.resolve().then((() => Qm(6511)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the Low WebGL2 dropped", mm)
      }))
    }
    async function bm(mm, xm) {
      var Qm;
      const am = null === (Qm = await Km.shaderPackPage.preload()) || void 0 === Qm ? void 0 : Qm.listing,
        nm = (0, Ym.e)();
      am && null !== nm && await gm.b.reportShaderPackSession(mm, {
        packId: am.packId,
        sourceHash: am.sourceHash,
        game: (0, Om.i)(xm, Xm.K, "other"),
        playSessionId: nm,
        visitSessionId: (0, cm.g)()
      })
    }
  },
  42654: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      c: () => Om
    });
    let am = [];

    function Xm(mm) {
      am.push(mm)
    }

    function Om() {
      for (let xm = 0; xm < am.length; xm++) try {
        am[xm]()
      } catch (mm) {
        console.error("Error in a game reset callback:", mm)
      }
      am = []
    }
  },
  13751: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      c: () => nm,
      e: () => gm,
      h: () => Om
    });
    let am = Promise.resolve(),
      Xm = !1;

    function Om(mm) {
      am = mm, Xm = !1;
      const xm = () => {
        am === mm && (Xm = !1)
      };
      mm.then(xm, xm)
    }

    function nm() {
      return am
    }

    function gm() {
      Xm = !0
    }

    function Ym() {
      return Xm
    }
  },
  42609: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      e: () => nm,
      f: () => Ym,
      h: () => cm
    });
    let am = 0;
    const Xm = new Set;

    function Om() {
      for (const mm of [...Xm]) mm()
    }

    function nm(mm) {
      let xm = !0;
      am++, 1 === am && Om();
      const Qm = () => {
        xm && (xm = !1, null === mm || void 0 === mm || mm.removeEventListener("abort", Qm), am--, 0 === am && Om())
      };
      return null !== mm && void 0 !== mm && mm.aborted ? Qm() : null === mm || void 0 === mm || mm.addEventListener("abort", Qm, {
        once: !0
      }), Qm
    }

    function gm(mm, xm) {
      const Qm = nm(xm);
      return mm.then(Qm, Qm), mm
    }

    function Ym() {
      return am > 0
    }

    function cm(mm) {
      return Xm.add(mm), () => {
        Xm.delete(mm)
      }
    }
  },
  42602: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      d: () => Om
    });
    var am = Qm(42609);
    let Xm = 0;

    function Om(mm) {
      Xm++;
      const xm = (0, am.e)(),
        Qm = () => {
          xm(), Xm--
        };
      return mm.then(Qm, Qm), mm
    }

    function nm() {
      return Xm > 0
    }
  },
  42577: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      f: () => Om
    });
    const am = 2;

    function Xm(mm) {
      var xm;
      return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== xm ? xm : "")
    }

    function Om() {
      return Xm(navigator.connection)
    }

    function nm(mm) {
      return function(mm, xm, Qm) {
        return void 0 !== mm && Xm(mm) && "cellular" !== mm.type && (Qm || void 0 !== xm && xm > 0 && xm <= am)
      }(navigator.connection, navigator.hardwareConcurrency, mm)
    }
  },
  11249: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      g: () => Xm
    });
    let am = null;

    function Xm(mm) {
      am = mm
    }

    function Om(mm) {
      return null !== am && am(mm)
    }
  },
  44525: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      d: () => Km
    });
    var am = Qm(898),
      Xm = Qm(2365),
      Om = Qm(1493),
      nm = Qm(13721);
    const gm = [250, 500, 1e3, 2e3, 1250],
      Ym = 406;

    function cm(mm) {
      if ("object" !== typeof mm || null === mm) return !1;
      const {
        code: xm,
        message: Qm
      } = mm, Xm = am.c.duplicateLobbyNameError;
      return (xm === Xm.code || xm === Ym) && (Qm === Xm.text || Qm === Xm.text + am.k)
    }
    async function Km(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm.d;
      for (let Xm = 0;; Xm++) {
        let nm;
        (0, Om.u)(xm);
        try {
          return await mm()
        } catch (am) {
          if (nm = gm[Xm], void 0 === nm || !cm(am)) throw am
        }
        await Qm(nm, xm)
      }
    }
    const ym = new Set([am.c.duplicateLobbyNameError.code, am.c.lobbyCantBeCreated.code, am.c.roomDisposedEarlyError.code, am.c.roomDisposedLateError.code, am.c.serverRoomLimitReached.code]);

    function em(mm) {
      if (cm(mm)) return !0;
      const xm = (0, nm.f)(mm);
      return "number" === typeof xm && ym.has(xm)
    }
  },
  44600: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(941),
      Xm = Qm(89);
    const Om = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function nm() {
      return "undefined" !== typeof window && (mm = (0, Xm.isMobile)(), xm = (0, am.d)(), mm && null !== xm && Om.has(xm));
      var mm, xm
    }
  },
  13719: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      h: () => Ym
    });
    var am = Qm(135);

    function Xm(mm) {
      if (!mm.startsWith("{")) return mm;
      let xm;
      try {
        xm = JSON.parse(mm)
      } catch {
        return mm
      }
      return function(mm) {
        if (null === (0, am.qd)(mm)) return !1;
        const {
          params: xm
        } = mm;
        return void 0 === xm || "object" === typeof xm && null !== xm && Object.values(xm).every((mm => "string" === typeof mm))
      }(xm) ? xm : mm
    }
    var Om = Qm(1469),
      nm = Qm(1501);

    function gm(mm) {
      return (0, Om.u)(nm.g.get().getCurrentLanguageCode(), mm.translationKey, mm.params)
    }

    function Ym(mm) {
      const xm = Xm(mm);
      return "string" === typeof xm ? xm : gm(xm)
    }

    function cm(mm) {
      const xm = Xm(mm);
      return "string" === typeof xm ? xm : gm({
        translationKey: "moderation:kicked",
        params: {
          reason: gm(xm)
        }
      })
    }
  },
  42671: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => Ym,
      i: () => Km,
      l: () => cm
    });
    var am = Qm(454),
      Xm = Qm(822),
      Om = Qm(32);

    function nm() {
      Om.f.setItem(am.hc, Om.f.getItem(am.hc) + 1), (0, Xm.is99NightsCrazyGamesBundle)() && Om.f.setItem(am.gc, Om.f.getItem(am.gc) + 1)
    }
    const gm = "numReplayPages";

    function Ym() {
      Om.f.setItem(gm, Om.f.getItem(gm) + 1)
    }

    function cm() {
      Om.f.setItem(gm, Om.f.getItem(gm) - 1)
    }

    function Km() {
      return Om.f.getItem(am.hc) - Om.f.getItem(gm)
    }
  },
  42589: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => rm,
      e: () => dm
    });
    var am = Qm(127),
      Xm = Qm(123),
      Om = Qm(1010),
      nm = Qm(3944),
      gm = Qm(451),
      Ym = Qm(2444),
      cm = Qm(135),
      Km = Qm(463),
      ym = Qm(2552),
      em = Qm(1603),
      Fm = Qm(7641),
      bm = Qm(89),
      Vm = Qm(822),
      Dm = Qm(2403),
      um = Qm(765),
      Pm = Qm(42596),
      tm = Qm(32),
      Jm = Qm(1189),
      Am = Qm(2181),
      Zm = Qm(1012),
      km = Qm(42204),
      om = Qm(1747),
      Sm = Qm(7202),
      Tm = Qm(2263);

    function rm() {
      var mm, xm;
      return [...null !== (mm = navigator.languages) && void 0 !== mm ? mm : [null !== (xm = navigator.language) && void 0 !== xm ? xm : "none"], "en-gb"]
    }

    function dm(mm, xm, Qm, dm, sm) {
      const Gm = (0, am.g)(xm) ? (0, am.p)(xm) : null,
        fm = mm.isLoggedIn() && void 0 !== (0, Xm.b)(Om.l, Vm.siteUsed) ? (0, Zm.h)() : null,
        {
          review: hm
        } = (0, om.e)(),
        Um = {
          cookies: (0, Dm.getAllCookiesForGameNameWithVariation)(xm),
          isMobile: (0, bm.isMobile)(),
          isUsingCustomGameTexturePack: null !== Gm && sm(Gm),
          generalCookies: {
            joinDiscord: !!tm.f.getItem("DiscordPressed"),
            newGo: Fm.c,
            ...(0, Am.f)(mm.getMetricsCookies()),
            trafficCode: dm,
            compliance: bm.compliance,
            [nm.b]: String(!(0, Sm.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, bm.getBrowserName)(),
            version: (0, bm.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, bm.getPlatformType)(),
            deviceType: (0, um.c)()
          },
          isLoggedIn: mm.isLoggedIn(),
          lobbyName: Qm,
          languages: rm(),
          version: gm.c,
          siteUsed: Vm.siteUsed,
          subsiteUsed: Vm.subsiteUsed,
          playSessionId: (0, Pm.i)(xm),
          visitSessionId: (0, Jm.g)(),
          clientReason: ym.o.reason,
          budgetBasis: (0, km.j)(),
          utcOffsetMinutes: (0, Ym.i)(),
          inputClass: (0, Tm.e)(),
          ...null !== em.h && {
            diagClaim: em.h.claimId
          },
          ...null !== fm && {
            webGpuLoss: fm
          },
          ...null !== hm && {
            review: hm
          }
        };
      return null !== Gm && (0, cm.hc)(Gm) ? (Um.lobbyName = (0, am.f)(Gm, (0, am.l)(xm), Qm), {
        roomName: `classic_${Km.e}`,
        joinOptions: Um
      }) : {
        roomName: xm,
        joinOptions: Um
      }
    }
  },
  13619: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => Xm
    });
    let am = null;

    function Xm() {
      am = performance.now()
    }

    function Om() {
      return am
    }
  },
  39648: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      g: () => Om,
      i: () => nm
    });
    var am = Qm(39530);
    let Xm = null;

    function Om(mm) {
      Xm = null === mm ? null : {
        ...mm
      }
    }

    function nm(mm) {
      return null === Xm ? mm : {
        horizontal: Math.min(mm.horizontal, Xm.horizontal),
        vertical: Math.min(mm.vertical, Xm.vertical)
      }
    }

    function gm(mm) {
      const [xm, Qm] = (0, am.b)(mm);
      return null === Xm ? [xm, Qm] : [Math.max(mm[0], Math.min(xm, Xm.horizontal)), Math.max(mm[1], Math.min(Qm, Xm.vertical))]
    }
  },
  8514: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Sm,
      b: () => om,
      e: () => Jm,
      f: () => Gm,
      g: () => sm,
      j: () => um,
      k: () => Zm,
      l: () => tm,
      m: () => Am,
      q: () => Tm,
      r: () => rm,
      t: () => dm,
      v: () => Pm,
      x: () => nm,
      z: () => gm
    });
    var am = Qm(8522);
    const Xm = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Om = Xm;

    function nm(mm) {
      Om = null !== mm && void 0 !== mm ? mm : Xm
    }

    function gm() {
      return Om
    }
    const Ym = new Set,
      cm = new Set;
    let Km = -1;
    const ym = new Set,
      em = new Set;
    let Fm = 0,
      bm = 0;
    const Vm = new Set,
      Dm = new Set;

    function um(mm) {
      return Ym.add(mm), () => {
        Ym.delete(mm)
      }
    }

    function Pm(mm, xm) {
      for (const am of Ym) try {
        am(mm)
      } catch (Qm) {
        xm(Qm)
      }
    }

    function tm(mm) {
      return cm.add(mm), () => {
        cm.delete(mm)
      }
    }

    function Jm(mm, xm) {
      const Qm = Km < 0 ? 0 : mm - Km;
      Km = mm;
      for (const Xm of cm) try {
        Xm(Qm)
      } catch (am) {
        xm(am)
      }
    }

    function Am(mm) {
      return ym.add(mm), () => {
        ym.delete(mm)
      }
    }

    function Zm(mm) {
      return em.add(mm), () => {
        em.delete(mm)
      }
    }
    let km = 0;

    function om(mm) {
      km += mm
    }

    function Sm() {
      const mm = km;
      return km = 0, mm
    }

    function Tm(mm) {
      return Vm.add(mm), () => {
        Vm.delete(mm)
      }
    }

    function rm(mm) {
      return Dm.add(mm), () => {
        Dm.delete(mm)
      }
    }

    function dm() {
      Fm = 0, bm = 0, Km = -1
    }

    function sm(mm, xm) {
      if ("paced" === mm) return bm += xm, null;
      if ("drawn" !== mm && "skipped" !== mm) return null;
      const Qm = xm + bm;
      return bm = 0, Qm
    }

    function Gm(mm, xm, Qm, Xm) {
      const Om = (0, am.i)(xm),
        nm = mm > 0 ? performance.now() : 0;
      for (let am = 0; am < mm; am++)
        for (const mm of Vm) try {
          mm()
        } catch (gm) {
          Xm(gm)
        }
      if (mm > 0 && om(performance.now() - nm), null !== Qm) {
        for (const mm of ym) try {
          mm(Qm)
        } catch (gm) {
          Xm(gm)
        }
        Fm += Qm
      }
      if ("drawn" === xm) {
        const mm = Fm;
        Fm = 0;
        for (const xm of em) try {
          xm(mm)
        } catch (gm) {
          Xm(gm)
        }
      }
      for (const am of Dm) try {
        am(mm, Om)
      } catch (gm) {
        Xm(gm)
      }
    }
  },
  42888: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      e: () => Om
    });
    var am = Qm(42145);
    let Xm = null;

    function Om(mm) {
      Xm = mm
    }

    function nm() {
      const mm = Xm;
      if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.Qp)) return null;
      if ((0, am.j)(mm)) return !1;
      try {
        return mm.Qp()
      } catch (xm) {
        return (0, am.l)(mm, xm), !1
      }
    }
  },
  8546: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      h: () => Om,
      j: () => nm,
      l: () => am,
      n: () => gm
    });
    const am = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      Xm = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Om = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenSettingsPage: [],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      nm = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      gm = [16]
  },
  44459: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => Om,
      j: () => Xm
    });
    let am = null;

    function Xm(mm) {
      am = mm
    }

    function Om(mm) {
      am === mm && (am = null)
    }

    function nm() {
      var mm;
      null === (mm = am) || void 0 === mm || mm()
    }
  },
  44272: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(5031),
      Xm = Qm(5038);

    function Om() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function nm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om;
      (0, Xm.q)(am.i.PointerLock, am.j.Releasing, 0, 0, 0), mm()
    }
  },
  42745: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Fm,
      e: () => em,
      h: () => Vm,
      l: () => Jm,
      n: () => ym
    });
    var am = Qm(16),
      Xm = Qm(5031),
      Om = Qm(5038),
      nm = Qm(5040),
      gm = Qm(5222),
      Ym = Qm(23);
    let cm = !1;
    const Km = [0, 0];

    function ym(mm, xm) {
      if (cm = 0 !== mm || 0 !== xm, (0, nm.c)() && cm) return !1;
      const Qm = (0, Om.q)(Xm.i.Joystick, 0, mm, xm, 0);
      return Qm && (Km[0] = mm, Km[1] = xm), Qm
    }

    function em() {
      return cm
    }
    const Fm = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function bm(mm) {
      return mm.classList.contains("TouchKeyHit") && Dm() ? null : mm.firstElementChild
    }

    function Vm(mm) {
      return mm.classList.contains("TouchKeyHit") && !mm.classList.contains("CanvasZone") ? {
        whole: !Dm(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: um(bm(mm))
      }
    }

    function Dm() {
      return document.documentElement.classList.contains(gm.p)
    }

    function um(mm) {
      return !(mm instanceof HTMLElement) || mm.offsetWidth <= 0 || mm.offsetHeight <= 0 ? null : {
        width: mm.offsetWidth,
        height: mm.offsetHeight
      }
    }

    function Pm(mm, xm) {
      const Qm = mm => Math.min(65535, Math.round(4 * mm));
      return (Qm(mm) | Qm(xm) << 16) >>> 0
    }

    function tm(mm) {
      return {
        x: mm.left + mm.width / 2,
        y: mm.top + mm.height / 2,
        radius: Math.min(mm.width, mm.height) / 2
      }
    }
    const Jm = new class {
      constructor(mm) {
        this.write = mm, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        xm ? this.elements.set(mm, {
          element: xm,
          hidden: Qm
        }) : this.elements.delete(mm), this.measureOne(mm)
      }
      measure() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = mm.left, this.canvasTop = mm.top;
        for (const xm of this.elements.keys()) this.measureOne(xm)
      }
      hitZone(mm, xm) {
        let Qm = null,
          am = 1;
        for (const Xm of this.elements.keys()) {
          const Om = this.shown(Xm);
          if (!Om) continue;
          const {
            rect: nm,
            element: gm
          } = Om, Ym = tm(nm), cm = Math.max(0, nm.width / 2 - Ym.radius), Km = Math.max(0, nm.height / 2 - Ym.radius), ym = Math.max(0, Math.abs(mm - Ym.x) - cm), em = Math.max(0, Math.abs(xm - Ym.y) - Km), Fm = gm.firstElementChild;
          let Vm = Math.hypot(ym, em) / Ym.radius;
          const Dm = um(bm(gm));
          Dm && (Vm = Math.min(Vm, Math.max(2 * Math.abs(mm - Ym.x) / Dm.width, 2 * Math.abs(xm - Ym.y) / Dm.height))), Vm < am && (Qm = {
            code: Xm,
            element: gm,
            key: Fm,
            ...Ym
          }, am = Vm)
        }
        return Qm
      }
      measureOne(mm) {
        const xm = this.shown(mm);
        if (!xm) return void this.write(Xm.i.TouchZone, mm, 0, 0, 0);
        const {
          rect: Qm,
          element: am
        } = xm, Om = tm(Qm);
        this.write(Xm.i.TouchZone, mm, Om.x - this.canvasLeft, Om.y - this.canvasTop, Pm(Qm.width, Qm.height));
        const nm = um(bm(am));
        this.write(Xm.i.TouchZone, 256 | mm, 0, 0, nm ? Pm(nm.width, nm.height) : 0)
      }
      shown(mm) {
        const xm = this.elements.get(mm),
          Qm = am.e.get("worldPanelHud");
        if (!xm || xm.hidden || "none" === Qm) return null;
        const Xm = xm.element.getBoundingClientRect();
        return Xm.width <= 0 || Xm.height <= 0 ? null : {
          rect: Xm,
          element: xm.element
        }
      }
    }(Om.q);
    (0, Ym.n)(gm.g, (() => {
      Jm.measure()
    }))
  },
  8336: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      d: () => nm,
      e: () => cm
    });
    var am = Qm(5031),
      Xm = Qm(5038);
    const Om = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function nm(mm) {
      return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Om.has(mm.type))
    }

    function gm(mm) {
      let xm = null;
      const Qm = Qm => {
          const Xm = nm(Qm);
          Xm !== xm && (xm = Xm, mm(am.i.UiCapture, am.t.Keyboard, 0, 0, Xm ? am.t.Keyboard : 0))
        },
        Xm = mm => {
          Qm(mm.target)
        },
        Om = mm => {
          Qm(mm.relatedTarget)
        },
        gm = () => {
          Qm(document.activeElement)
        },
        Ym = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Xm, Ym), document.addEventListener("focusout", Om, Ym), document.addEventListener("keydown", gm, Ym), Qm(document.activeElement), () => {
        document.removeEventListener("focusin", Xm, Ym), document.removeEventListener("focusout", Om, Ym), document.removeEventListener("keydown", gm, Ym)
      }
    }
    const Ym = new Map;

    function cm(mm, xm) {
      var Qm;
      let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Ym.set(am, (null !== (Qm = Ym.get(am)) && void 0 !== Qm ? Qm : 0) & ~mm | xm & mm);
      let Om = 0;
      for (const Xm of Ym.values()) Om |= Xm;
      return (0, Xm.w)(mm, Om & mm)
    }
  },
  44530: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => um,
      c: () => Pm
    });
    var am = Qm(44534),
      Xm = Qm(2358),
      Om = Qm(898),
      nm = Qm(2345),
      gm = Qm(2547),
      Ym = Qm(1485),
      cm = Qm(822),
      Km = Qm(1397);
    async function ym(mm, xm) {
      const {
        "3PSIDMCPP": Qm
      } = await (0, Km.postJsonWithMetricsCookiesAndJsonResponse)(`${Ym.clientSideServerUrls.indexUrl}/index/app-attestation`, xm, {
        retries: 0
      }, mm.getMetricsCookies());
      mm.setAppAttestedAuthJwt(Qm)
    }
    async function em(mm) {
      if ("mobileAndroid" === cm.siteUsed && await async function(mm) {
          try {
            return await ym(mm, {
              trafficCode: await mm.getTrafficCode()
            }), !0
          } catch (xm) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", xm), !1
          }
        }(mm)) return !0;
      try {
        const {
          token: xm
        } = await (0, gm.b)();
        return await ym(mm, {
          appCheckToken: xm
        }), !0
      } catch (xm) {
        return xm instanceof Xm.c && "failed" === xm.code ? (console.warn("The app couldn't get an App Check token:", xm), mm.markAppAttestationTried()) : console.error("Failed to attest the app:", xm), !1
      }
    }
    async function Fm(mm, xm) {
      return function(mm) {
        return "object" === typeof mm && null !== mm && mm.code === Om.c.VpnIp.code
      }(xm) && function(mm) {
        return nm.appBridge.supports("appCheck") && mm.isLoggedIn() && !mm.hasTriedAppAttestation()
      }(mm) && await em(mm)
    }
    var bm = Qm(42589),
      Vm = Qm(42129),
      Dm = Qm(42317);
    const um = am.d.timeForPlayerToConnect - 1e4;
    async function Pm(mm, xm, Qm, am) {
      let Xm;
      try {
        Xm = await mm.getTrafficCode()
      } catch (Km) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Km), new Dm.y(Km)
      }
      const {
        gameNameWithVariation: Om,
        lobbyName: nm
      } = xm, gm = () => {
        const xm = (0, bm.e)(mm, Om, nm, Xm, (mm => {
          var xm;
          return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.isUsingCustomGameTexturePack(mm)) && void 0 !== xm && xm
        }));
        xm.joinOptions.wasmClient = !0;
        const gm = (0, Vm.F)();
        return null !== gm && (xm.joinOptions.renderBackend = gm), xm.joinOptions.joinAdHold = am, xm
      }, {
        roomName: Ym,
        joinOptions: cm
      } = gm();
      return {
        endpoint: xm.endpoint,
        roomName: Ym,
        joinOptions: cm,
        session: {
          gameNameWithVariation: Om,
          lobbyName: nm,
          playerDbId: mm.whamm
        },
        optionsAfterRefusal: async xm => await Fm(mm, xm) ? gm().joinOptions : null
      }
    }
  },
  44718: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => bm,
      h: () => em,
      l: () => ym,
      o: () => Fm
    });
    var am = Qm(6650),
      Xm = Qm(39648),
      Om = Qm(6628),
      nm = Qm(44594),
      gm = Qm(42357);
    let Ym = null,
      cm = null,
      Km = null;

    function ym(mm) {
      Ym = mm, cm = null
    }

    function em() {
      var mm, xm;
      return null !== (mm = null === (xm = Ym) || void 0 === xm ? void 0 : xm.footprint()) && void 0 !== mm ? mm : null
    }

    function Fm() {
      var mm;
      Ym = null, cm = null, null === (mm = Km) || void 0 === mm || mm.sessionStopped()
    }

    function bm() {
      return Km ??= new gm.b((0, Om.j)(), {
        gc: () => {
          const mm = (0, am.c)();
          return null === mm ? null : {
            full30s: mm.fullGcs30s(),
            high: null !== mm.highEpisode()
          }
        },
        resetBaseline: () => {
          cm = null
        },
        markBaseline: () => {
          cm ??= em()
        },
        headroomBytes: () => {
          const mm = em();
          return null === mm || null === cm ? null : cm + (0, Om.f)() - mm
        },
        sheds: () => {
          var mm, xm;
          return null !== (mm = null === (xm = Ym) || void 0 === xm ? void 0 : xm.sheds()) && void 0 !== mm ? mm : 0
        },
        reachable: Xm.i
      }, {
        now: () => performance.now(),
        after: (mm, xm) => {
          const Qm = setTimeout(xm, mm);
          return () => {
            clearTimeout(Qm)
          }
        }
      }, (() => {
        const mm = (0, nm.c)();
        null !== mm && (0, nm.i)(mm)
      }), (mm => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${mm}`)
      })), Km
    }
  },
  8780: (mm, xm, Qm) => {
    function am(mm, xm) {
      return nm(mm, xm)
    }

    function Xm(mm, xm) {
      return nm(Om(mm), Om(xm))
    }

    function Om(mm) {
      var xm, Qm, am, Xm, Om;
      return {
        textureOverrides: null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {},
        modelOverrides: null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {},
        skyBoxes: null !== (am = mm.skyBoxes) && void 0 !== am ? am : {},
        customCss: null !== (Xm = mm.customCss) && void 0 !== Xm ? Xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Om = mm.animations) && void 0 !== Om ? Om : {}
      }
    }

    function nm(mm, xm) {
      if (mm === xm) return !0;
      if ("object" !== typeof mm || "object" !== typeof xm || null === mm || null === xm || Array.isArray(mm) !== Array.isArray(xm)) return !1;
      const Qm = mm,
        am = xm,
        Xm = Object.keys(Qm);
      return Xm.length === Object.keys(am).length && Xm.every((mm => Object.prototype.hasOwnProperty.call(am, mm) && nm(Qm[mm], am[mm])))
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  44590: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Zm,
      d: () => Sm,
      f: () => km,
      g: () => Pm,
      j: () => um
    });
    var am = Qm(10263),
      Xm = Qm(1588),
      Om = Qm(2365),
      nm = Qm(1493),
      gm = Qm(44525),
      Ym = Qm(10258),
      cm = Qm(42331),
      Km = Qm(42317),
      ym = Qm(798);
    const em = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Fm = 3,
      bm = [500, 1500];

    function Vm(mm) {
      const xm = new URL(mm);
      return {
        secure: "https:" === xm.protocol || "wss:" === xm.protocol,
        host: xm.host,
        pathname: xm.pathname.replace(/\/+$/, ""),
        search: xm.searchParams.toString()
      }
    }

    function Dm(mm, xm, Qm) {
      const {
        secure: am,
        host: Xm,
        pathname: Om,
        search: nm
      } = Vm(mm);
      return `${am?"https":"http"}://${Xm}${Om}/matchmake/${xm}/${encodeURIComponent(Qm)}${nm?`?${nm}`:""}`
    }

    function um(mm, xm) {
      var Qm;
      const am = null !== (Qm = xm.protocol) && void 0 !== Qm ? Qm : "ws";
      if ("ws" !== am) throw new Error(`seat reservation asks for the ${am} transport`);
      const {
        secure: Xm,
        host: Om,
        pathname: nm,
        search: gm
      } = Vm(mm), Ym = new URLSearchParams(gm);
      Ym.append("sessionId", xm.sessionId), xm.reconnectionToken && Ym.append("reconnectionToken", xm.reconnectionToken);
      return `${Xm?"wss":"ws"}://${xm.room.publicAddress||`${Om}${nm}`}/${xm.room.processId}/${xm.room.roomId}?${Ym.toString()}`
    }
    async function Pm(mm, xm, Qm) {
      var cm;
      let em = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Vm = null !== (cm = em.sleep) && void 0 !== cm ? cm : Om.d,
        um = new nm.e(em.signal),
        Pm = new Ym.d((() => {
          (0, nm.l)(um.controller, new Ym.h("seat"))
        })),
        {
          signal: Zm
        } = um;
      try {
        const Om = await (0, gm.d)((() => async function(mm, xm, Qm, Om) {
          var gm;
          const {
            signal: Ym,
            sleep: cm
          } = Om, em = Dm(mm, "joinOrCreate", xm), Vm = JSON.stringify(Qm), {
            credentials: um,
            path: Pm
          } = function(mm) {
            return (0, am.p)(new URL(mm).hostname) ? "no_cookies" === ym.e.seat_no_cookies_v1 ? {
              credentials: "omit",
              path: "direct_no_cookies"
            } : {
              credentials: "include",
              path: "direct"
            } : {
              credentials: "include",
              path: "other"
            }
          }(mm);
          let Zm = null;
          for (let am = 0; am < Fm; am++) {
            var km;
            if (am > 0) await cm(null !== (km = bm[am - 1]) && void 0 !== km ? km : 1500, Ym);
            let mm;
            (0, nm.u)(Ym), (0, Xm.db)("wasm_seat_asked", performance.now(), Pm);
            try {
              mm = await Jm(em, Vm, um, Om)
            } catch (om) {
              (0, nm.u)(Ym), Zm = tm(om);
              continue
            }
            const {
              response: xm,
              answer: Qm,
              refusal: gm,
              lost: ym
            } = mm;
            if (null === ym) {
              if (null !== gm) throw Am(gm, Qm);
              if (xm.ok && null !== Qm && Tm(Qm)) return (0, Xm.db)("wasm_seat_answered", performance.now(), Pm), Qm;
              Zm = new Km.u(`seat request answered HTTP ${xm.status}${null===Qm?" without JSON":" without a seat"}`, !1, void 0, xm.status)
            } else Zm = tm(ym.error)
          }
          throw null !== (gm = Zm) && void 0 !== gm ? gm : new Km.u("seat request made no attempt", !1)
        }(mm, xm, Qm, {
          ...em,
          signal: Zm,
          sleep: Vm
        })), Zm, Vm);
        return Pm.answered(), Om
      } finally {
        Pm.stop(), um.unfollow()
      }
    }

    function tm(mm) {
      return new Km.u(mm instanceof Error ? mm.message : String(mm), !0, mm)
    }
    async function Jm(mm, xm, Qm, am) {
      var Xm;
      const {
        signal: Om
      } = am, gm = null !== (Xm = am.fetch) && void 0 !== Xm ? Xm : fetch, Ym = await gm(mm, {
        method: "POST",
        headers: {
          ...em,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: xm,
        credentials: Qm,
        signal: Om
      }), {
        answer: cm,
        lost: Km
      } = await async function(mm) {
        try {
          const xm = await mm.json();
          return {
            answer: "object" === typeof xm && null !== xm ? xm : null,
            lost: null
          }
        } catch (xm) {
          return {
            answer: null,
            lost: xm instanceof SyntaxError ? null : {
              error: xm
            }
          }
        }
      }(Ym), ym = null !== cm && "string" === typeof cm.error ? cm.error : null;
      var Fm;
      null !== ym && (null === (Fm = am.onRefusal) || void 0 === Fm || Fm.call(am));
      return (0, nm.u)(Om), {
        response: Ym,
        answer: cm,
        refusal: ym,
        lost: Km
      }
    }

    function Am(mm, xm) {
      return new Km.m(mm, "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.code) ? xm.code : 0, (0, cm.l)(mm).text)
    }
    class Zm extends Error {
      constructor(mm, xm, Qm) {
        super(mm), this.code = xm, this.fromMatchmaker = Qm, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function km(mm, xm, Qm) {
      let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Om,
        answer: nm,
        refusal: gm,
        lost: Ym
      } = await Jm(Dm(mm, "reconnect", xm), JSON.stringify({
        reconnectionToken: Qm
      }), !0 === Xm.sharesQuestionConnection && (0, am.p)(Vm(mm).host) ? "omit" : "include", Xm);
      if (null !== Ym) throw Ym.error;
      if (!Om.ok) {
        const mm = null !== nm && "number" === typeof nm.code && 0 !== nm.code ? nm.code : null;
        throw new Zm(`the seat's reconnect was refused: ${null!==gm&&void 0!==gm?gm:`HTTP ${Om.status}`}`, null !== mm && void 0 !== mm ? mm : Om.status, null !== mm)
      }
      if (null !== gm) throw Am(gm, nm);
      if (null === nm || !Tm(nm)) throw new Error("the seat's reconnect answered " + (null === nm ? "without JSON" : "without a seat"));
      return {
        ...nm,
        reconnectionToken: Qm
      }
    }
    const om = 10;

    function Sm(mm) {
      if (mm.byteLength < 2 || mm[0] !== om) return null;
      const xm = 2 + mm[1];
      return xm > mm.byteLength ? null : (new TextDecoder).decode(mm.subarray(2, xm))
    }

    function Tm(mm) {
      const xm = mm.room;
      return "string" === typeof mm.sessionId && "object" === typeof xm && null !== xm && "string" === typeof xm.roomId && "string" === typeof xm.processId && "string" === typeof xm.name
    }
  },
  8774: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      e: () => gm
    });
    var am = Qm(3154),
      Xm = Qm(8780);
    let Om = null;

    function nm(mm) {
      Om = {
        pack: mm.metaData.id === am.e ? null : mm
      }
    }

    function gm(mm) {
      return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
    }
  },
  41993: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => am
    });
    const am = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44729: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => am
    });
    const am = "bloxd-wasm-joined",
      Xm = "bloxd-wasm-first-view"
  },
  44515: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      followPageUiPack: () => MV,
      loadGameAheadOfCode: () => eF,
      packForGame: () => lV,
      playWasmGame: () => aD,
      prefetchWasmPreviews: () => aF,
      setGamePackConfirm: () => kb,
      startWasmPlay: () => zV,
      startWasmPreviews: () => QF
    });
    var am = Qm(898),
      Xm = Qm(1497),
      Om = Qm(433),
      nm = Qm(44517),
      gm = Qm(2695),
      Ym = Qm(23),
      cm = Qm(7629),
      Km = Qm(7988),
      ym = Qm(1733),
      em = Qm(2369),
      Fm = Qm(1747),
      bm = Qm(10917),
      Vm = Qm(1588),
      Dm = Qm(13751),
      um = Qm(896),
      Pm = Qm(1595),
      tm = Qm(7520),
      Jm = Qm(2574),
      Am = Qm(6441);
    let Zm = null,
      km = null,
      om = null,
      Sm = !1,
      Tm = "previews",
      rm = null,
      dm = !1,
      sm = 0,
      Gm = null,
      fm = 0;

    function hm(mm) {
      Tm = mm
    }

    function Um(mm) {
      var xm;
      const Qm = mm instanceof Error ? mm.name : null;
      return null !== (xm = um.e.find((mm => mm === Qm))) && void 0 !== xm ? xm : "other"
    }

    function Nm() {
      Zm ??= performance.now()
    }

    function wm() {
      Im(null === rm || "ok" === rm ? "stopped" : rm)
    }

    function Im(mm) {
      var xm;
      const Qm = Gm;
      if (null === Qm) return;
      Gm = null;
      const am = performance.now();
      (0, Pm.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (xm = km) && void 0 !== xm ? xm : Qm) - Qm)),
        bootMs: Math.round(am - Qm),
        recycles: sm
      }, {
        outcome: mm,
        deviceMemory: (0, tm.f)()
      })
    }

    function Em(mm) {
      km ??= performance.now(), rm = mm, fm > 0 && Bm()
    }

    function Bm() {
      null !== km && null !== rm && (0, Vm.db)("wasm_loaded", km, `${rm}:${(0,tm.f)()}`)
    }
    const pm = {
      ready: () => {
        Jm.c.markAdmissionAwaited()
      },
      adEnded: () => {
        Jm.c.markJoinAdEnded()
      },
      admitted: () => {
        Jm.c.markAdmitted()
      }
    };
    var lm = Qm(44522),
      Mm = Qm(42671),
      im = Qm(42596),
      Wm = Qm(1994),
      jm = Qm(44525),
      qm = Qm(13721),
      zm = Qm(10258),
      Lm = Qm(43273),
      Cm = Qm(44528),
      Rm = Qm(42331),
      Hm = Qm(42310),
      mx = Qm(7889),
      xx = Qm(42317),
      Qx = Qm(42323),
      ax = Qm(44530),
      Xx = Qm(1508),
      Ox = Qm(102),
      nx = Qm(7641),
      gx = Qm(4197),
      Yx = Qm(1427);
    const vx = {
      tg: () => (0, Xx.e)(),
      inbuiltOverwritten: () => nx.j,
      inbuiltHidden: () => nx.g,
      reflectApplyHit: () => Yx.b,
      definerHit: () => Ox.currentUrl.c,
      emitReplaced: () => (0, Ym.d)(),
      confirmMesh: () => (0, gx.h)(),
      decodeReplaced: () => (0, gx.d)(),
      confirmMeshHitStack: () => (0, gx.i)()
    };
    var cx = Qm(42334),
      Kx = Qm(44537);
    var yx = Qm(16),
      ex = Qm(2703),
      Fx = Qm(2662),
      bx = Qm(2764),
      Vx = Qm(1469),
      Dx = Qm(1501),
      ux = Qm(42099);

    function Px() {
      return Dx.g.get().getCurrentLanguageCode()
    }

    function tx(mm) {
      const xm = () => {
        mm({
          translate: (mm, xm) => (0, Vx.t)(Px(), mm, xm),
          keyBindingText: mm => {
            const xm = (0, Fx.o)(mm, yx.e.get("isTouchScreen"));
            return null !== xm ? (0, Vx.u)(Px(), xm.translationKey, xm.params) : (0, Fx.k)((0, Fx.m)(mm))
          },
          socialBadge: bx.i,
          hiddenNames: ex.e.shown,
          loadsFontRest: (0, ux.d)(Px())
        })
      };
      let Qm = !1;
      const am = () => {
        const mm = Px();
        (0, Vx.m)(mm).then((() => {
          Qm || mm !== Px() || xm()
        }))
      };
      let Xm = (0, bx.j)();
      xm(), am();
      const Om = [(0, Dx.h)((() => {
        xm(), am()
      })), (0, Ym.n)("customBindingsChanged", xm), (0, Ym.n)("appManagerUpdated|isTouchScreen", xm), (0, bx.e)((() => {
        const mm = (0, bx.j)();
        mm !== Xm && (Xm = mm, xm())
      })), ex.e.subscribe(xm)];
      return () => {
        Qm = !0;
        for (const mm of Om) mm()
      }
    }
    var Jx = Qm(1541),
      Ax = Qm(1476),
      Zx = Qm(44272),
      kx = Qm(42389);
    const ox = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Close your browser fully, then open it again. If that doesn\u2019t help, check that hardware acceleration is on in its settings.",
        noContextHelpGraphics: "Close your browser fully, then open it again. If that doesn\u2019t help, check that graphics acceleration is on in its settings.",
        noContextHelpOpenBrowser: "Try opening bloxd.io in your browser instead.",
        noContextHelpOtherBrowser: "Restart your device, or try another browser.",
        noContextHelpWait: "Restart your device, then try again.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Close your browser fully, then open it again.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still no 3D graphics. Restart your computer, then check that hardware acceleration is on in your browser\u2019s settings. If you can\u2019t change them, try another browser or device.",
        noContextStillHelpGraphics: "Still no 3D graphics. Restart your computer, then check that graphics acceleration is on in your browser\u2019s settings. If you can\u2019t change them, try another browser or device.",
        noContextStillHelpApp: "Still no 3D graphics. Close the app fully, then open it again.",
        noContextStillHelpOpenBrowser: "Still no 3D graphics. Try opening bloxd.io in your browser instead.",
        noContextStillHelpOtherBrowser: "Still no 3D graphics. Restart your device, or try another browser.",
        noContextStillHelpWait: "Still no 3D graphics. Restart your device, then try again.",
        graphicsLostStillHelp: "Still blocked. Close your browser fully and open it again, or restart your device.",
        graphicsLostHelpReload: "Press your browser\u2019s reload button. If this comes back, close your browser fully, then open it again.",
        graphicsLostHelpReloadDevice: "Press your browser\u2019s reload button. If this comes back, restart your device.",
        graphicsLostHelpTryAgain: "Press Try Again. If this comes back, close your browser fully, then open it again.",
        graphicsLostHelpTryAgainDevice: "Press Try Again. If this comes back, restart your device.",
        graphicsLostStillHelpReload: "Still blocked. Press your browser\u2019s reload button, or close your browser fully and open it again.",
        graphicsLostStillHelpReloadChromebook: "Still blocked. Press your browser\u2019s reload button, or restart your device.",
        graphicsLostStillHelpTryAgain: "Still blocked. Wait 2 minutes, then press Try Again, or close your browser fully and open it again.",
        graphicsLostStillHelpTryAgainChromebook: "Still blocked. Wait 2 minutes, then press Try Again, or restart your device.",
        graphicsLostStillHelpReloadIphone: "Still no 3D graphics. Press your browser\u2019s reload button, or restart your device.",
        graphicsLostStillHelpTryAgainIphone: "Still no 3D graphics. Wait 2 minutes, then press Try Again, or restart your device.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again.",
        keepsTrying: "Or wait: this page keeps trying by itself."
      },
      wasmScreens: Ax.wasmScreens
    };
    let Sx = null;

    function Tx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Sx ? function(mm) {
        var xm, Qm;
        let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Xm, Om] = mm.split(":"), nm = null !== (xm = null === (Qm = ox[Xm]) || void 0 === Qm ? void 0 : Qm[Om]) && void 0 !== xm ? xm : mm;
        return nm.replace(/\{\{(\w+)\}\}/g, ((mm, xm) => {
          var Qm;
          return null !== (Qm = am[xm]) && void 0 !== Qm ? Qm : mm
        }))
      }(mm, xm) : Sx(mm, xm)
    }
    const rx = {
        background: "position:fixed;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;background:rgba(23,29,51,0.85);font:600 1.25rem rubik,system-ui,sans-serif;color:#fff",
        panel: "display:flex;flex-direction:column;max-width:min(80vw,40rem);padding:1rem;background:#2e3a66;border:1px solid #101010;text-align:center",
        content: "display:flex;flex-direction:column;min-height:0",
        title: "flex-shrink:0;margin:-1rem -1rem 1rem;padding:0.5rem 1rem;background:#394980;border-bottom:1px solid #101010;font-size:2rem;font-weight:700",
        help: "min-height:1.2em;overflow-x:hidden;overflow-y:auto",
        buttons: "flex-shrink:0;display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;margin-top:1rem",
        button: "min-width:88px;min-height:44px;padding:0.4em 0.8em;border:1px solid #101010;font:700 1.5rem rubik,system-ui,sans-serif;cursor:pointer",
        confirm: "background:#ffb914;color:#191202",
        cancel: "background:#e94646;color:#170505"
      },
      dx = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let sx = 0;

    function Gx(mm, xm, Qm) {
      const am = document.createElement(mm);
      return am.className = xm, Qm.append(am), am
    }

    function fx(mm, xm) {
      (0, Zx.b)(), sx++;
      const Qm = `failureScreen-${sx}`,
        am = document.createElement("div");
      am.className = "GenericPopup", am.style.cssText = "position:relative;z-index:100", am.setAttribute("role", "alertdialog"), am.setAttribute("aria-modal", "true"), am.setAttribute("aria-labelledby", `${Qm}-title`), am.setAttribute("aria-describedby", `${Qm}-help`);
      const Xm = Gx("div", "MiddleScreenPopupBackground ShowBackground", am),
        Om = Gx("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", Xm);
      Om.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const nm = Gx("div", "PromptGenericPopup PromptGenericPopupMessageOnly", Om),
        gm = Gx("h2", "PopupHeader SmallTextBold", nm);
      gm.id = `${Qm}-title`, gm.textContent = Tx(mm.title);
      const Ym = Gx("p", "PromptGenericPopupSubtitle SmallTextLight", nm);
      Ym.id = `${Qm}-help`;
      const cm = void 0 === mm.note ? "" : `\n${Tx(mm.note)}`;
      if (Ym.textContent = Tx(mm.help, mm.helpValues) + cm, Ym.style.cssText = "margin:0;white-space:pre-line", mm.discordLink) {
        const mm = Gx("a", "PromptGenericPopupSubtitle SmallTextLight", nm);
        mm.href = kx.d, mm.target = "_blank", mm.rel = "noreferrer", mm.setAttribute("data-pad-mouse-only", "true"), mm.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", mm.textContent = Tx("wasmScreens:reportOnDiscord")
      }
      const Km = Gx("div", "PromptGenericPopupBody", nm);
      document.body.append(am);
      const ym = "fixed" === getComputedStyle(Xm).position;
      ym || (Xm.style.cssText = rx.background, Om.style.cssText += `;${rx.panel}`, nm.style.cssText = rx.content, gm.style.cssText = rx.title, Ym.style.cssText += `;${rx.help}`, Km.style.cssText = rx.buttons);
      const em = (0, Jx.o)({
          id: Qm,
          kind: "popup",
          getRoot: () => Xm,
          close: null,
          memoryKey: null
        }),
        Fm = () => {
          const mm = Ym.scrollTop < Ym.scrollHeight - Ym.clientHeight - 4;
          Ym.style.setProperty("-webkit-mask-image", mm ? dx : ""), Ym.style.setProperty("mask-image", mm ? dx : "")
        };
      Ym.addEventListener("scroll", Fm, {
        passive: !0
      }), window.addEventListener("resize", Fm);
      const bm = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Fm);
      return null === bm || void 0 === bm || bm.observe(Ym), new Promise((Qm => {
        const Xm = mm => {
            window.removeEventListener("resize", Fm), null === bm || void 0 === bm || bm.disconnect(), null === xm || void 0 === xm || xm.removeEventListener("abort", Om), em(), am.remove(), Qm(mm)
          },
          Om = () => {
            Xm(!1)
          };
        null === xm || void 0 === xm || xm.addEventListener("abort", Om, {
          once: !0
        });
        const nm = (mm, xm) => {
          const Qm = Gx("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${xm?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Km);
          Qm.type = "button", Qm.setAttribute(xm ? "data-pad-default-focus" : "data-pad-destructive", "true"), ym || (Qm.style.cssText = `${rx.button};${xm?rx.confirm:rx.cancel}`), Gx("div", "ButtonClip", Qm), Gx("div", "ButtonBody", Qm).textContent = Tx(mm), Qm.addEventListener("click", (() => {
            Xm(xm)
          }))
        };
        null !== mm.cancel && nm(mm.cancel, !1), nm(mm.confirm, !0), Fm()
      }))
    }
    var hx = Qm(13719),
      Ux = Qm(451),
      Nx = Qm(127),
      wx = Qm(2733),
      Ix = Qm(454),
      Ex = Qm(4168),
      Bx = Qm(44513),
      px = Qm(4176);
    const lx = ["none", "idle", "now"];

    function Mx() {
      const mm = () => (0, Ex.A)();
      return {
        memoryBytes: () => (0, Ex.t)().buffer.byteLength,
        reserveUpFront: xm => mm().Qe(xm),
        reserveAhead: xm => mm().xe(xm),
        setCeiling: xm => {
          mm().ae(xm)
        },
        lowWater: () => lx[mm().me()] ?? "none",
        stats: () => function(mm) {
          const xm = new Uint32Array((0, Ex.t)().buffer, mm, 17),
            Qm = mm => xm[mm] ?? 0,
            am = mm => ({
              upFront: Qm(mm),
              ahead: Qm(mm + 1),
              onDemandInFrame: Qm(mm + 2),
              onDemand: Qm(mm + 3)
            });
          return {
            memoryBytes: Qm(0),
            initialBytes: Qm(1),
            liveBytes: Qm(2),
            peakLiveBytes: Qm(3),
            headroomBytes: Qm(4),
            unusedBytes: Qm(5),
            ceilingBytes: Qm(6),
            reservesRefused: Qm(7),
            grows: am(8),
            grownBytes: am(12),
            allocationsRefused: Qm(16)
          }
        }(mm().Xe()),
        takeBallast: () => mm().Oe(),
        takePressure: () => mm().ne()
      }
    }
    var ix = Qm(8265),
      Wx = Qm(6698);
    var jx = Qm(44475),
      qx = Qm(1603),
      zx = Qm(2552),
      Lx = Qm(6460),
      Cx = Qm(2724),
      Rx = Qm(42654),
      Hx = Qm(42602),
      mQ = Qm(42609),
      xQ = Qm(6953),
      QQ = Qm(44544),
      aQ = Qm(5628),
      XQ = Qm(1485),
      OQ = Qm(1493),
      nQ = Qm(2365),
      gQ = Qm(7526),
      YQ = Qm(7603),
      vQ = Qm(7098),
      cQ = Qm(47),
      KQ = Qm(998),
      yQ = Qm(2556),
      eQ = Qm(790),
      FQ = Qm(989),
      bQ = Qm(13619),
      VQ = Qm(978),
      DQ = Qm(44548),
      uQ = Qm(8522),
      PQ = Qm(42888),
      tQ = Qm(7530),
      JQ = Qm(6580);
    var AQ = Qm(1610);
    const ZQ = "webGpuHiddenKillRetry",
      kQ = 144e5;
    var oQ = Qm(44550);

    function SQ(mm) {
      let {
        surface: xm,
        backend: Qm
      } = mm;
      const am = (Xm = xm.width, Om = xm.height, Math.max(0, Xm) * Math.max(0, Om) * 8);
      var Xm, Om;
      if ("webgl" !== Qm && "webgl1" !== Qm) return am;
      try {
        var nm;
        const mm = xm,
          am = "webgl" === Qm ? mm.getContext("webgl2") : mm.getContext("webgl");
        null === am || void 0 === am || null === (nm = am.getExtension("WEBGL_lose_context")) || void 0 === nm || nm.loseContext()
      } catch {}
      return am
    }
    var TQ = Qm(7541),
      rQ = Qm(32);

    function dQ(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Qm;
        const am = xm(),
          Xm = mm ? am.getContext("webgl") : am.getContext("webgl2");
        return null !== Xm && (null === (Qm = Xm.getExtension("WEBGL_lose_context")) || void 0 === Qm || Qm.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var sQ = Qm(44558),
      GQ = Qm(44499),
      fQ = Qm(42577),
      hQ = Qm(798);
    const UQ = (NQ = function(mm) {
      const xm = new URLSearchParams(mm).get("wasmFill");
      return "any" === xm || "cores" === xm ? xm : null
    }("undefined" === typeof window ? "" : window.location.search), wQ = hQ.e.wasm_fill_any_cores_v1, null !== NQ ? "any" === NQ : "any_cores" === wQ);
    var NQ, wQ;
    const IQ = "[bloxd-wasm-client]",
      EQ = [6e4, 12e4];
    let BQ, pQ = null;

    function lQ(mm, xm) {
      clearTimeout(BQ), pQ = mm;
      const Qm = (mm, am, Xm) => {
        BQ = setTimeout((() => {
          const {
            due: Xm,
            filledBefore: Om
          } = (0, GQ.d)(), nm = function(mm, xm, Qm) {
            if (!(0, fQ.d)(UQ)) return "gate";
            const am = mm.joined();
            return null === am ? "no-game" : am !== pQ ? "other-game" : mm.halted() ? "halted" : xm > 0 ? null : Qm > 0 ? "filled-before" : "none-listed"
          }(xm, Xm, Om);
          if ((0, Pm.logClientMeasurement)("wasm_cache_fill", {
              due: Xm,
              filledBefore: Om,
              atS: am / 1e3
            }, {
              result: null !== nm && void 0 !== nm ? nm : "filling"
            }), null === nm) {
            console.info(`${IQ} wasm cache fill: downloading ${Xm} module(s) for the HTTP cache, ${am/1e3} s after playable`);
            const mm = performance.now();
            return void(0, GQ.g)().then((xm => {
              let {
                downloaded: Qm,
                failed: am
              } = xm;
              const Xm = (0, GQ.d)().due,
                Om = Math.round(performance.now() - mm),
                nm = am > 0 ? "failed" : Xm > 0 ? "left" : "filled";
              (0, Pm.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Qm,
                failed: am,
                left: Xm,
                ms: Om
              }, {
                result: nm
              }), console.info(`${IQ} wasm cache fill ${nm}: ${Qm} downloaded, ${am} failed, ${Xm} still due, ${Om} ms`)
            }))
          }
          const gm = "gate" === nm ? void 0 : EQ[mm + 1],
            Ym = `${IQ} wasm cache fill skipped: ${nm}, ${am/1e3} s after playable, ${`${Xm} module(s) due, ${Om} filled before`}${void 0===gm?"":"; checking again later"}`;
          "none-listed" === nm || "filled-before" === nm ? console.info(Ym) : "gate" !== nm && console.warn(Ym), void 0 !== gm && Qm(mm + 1, gm, gm - am)
        }), Xm)
      };
      Qm(0, EQ[0], EQ[0])
    }
    var MQ = Qm(42251),
      iQ = Qm(1123);
    const WQ = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var jQ = Qm(8514),
      qQ = Qm(44563);
    class zQ {
      constructor(mm, xm, Qm) {
        this.showView = mm, this.holdForAd = xm, this.render = Qm
      }
      pointerUnlockRequestsChanged() {
        (0, DQ.P)()
      }
      untilPointerLockSettled() {
        return (0, DQ.db)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, DQ.B)())
        }]
      }
      setGameViewShown(mm) {
        this.showView(mm)
      }
      setGameView(mm) {
        (0, qQ.h)(mm)
      }
      videoAdHold(mm, xm) {
        this.holdForAd(mm, xm)
      }
      gameRender() {
        return this.render()
      }
    }
    class LQ {
      leave(mm) {
        ! function(mm) {
          if (null !== (0, Fm.e)().websocketUrl) try {
            (0, jQ.z)().leaveGame(mm)
          } finally {
            (0, Fm.r)({
              websocketUrl: null
            })
          }
        }(mm)
      }
      isReplay() {
        return !1
      }
    }
    class CQ {
      constructor(mm) {
        this.workMs = mm
      }
      watchFrameStarts(mm) {
        return (0, jQ.l)(mm)
      }
      watchFrames(mm) {
        return (0, jQ.k)(mm)
      }
      watchTicks(mm) {
        return (0, jQ.q)(mm)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var RQ = Qm(42395),
      HQ = Qm(1753),
      ma = Qm(44571);

    function xa(mm) {
      return mm >= 0 ? Math.min(1, mm) : 0
    }

    function Qa(mm, xm) {
      const {
        fade: Qm
      } = mm;
      return null === Qm || xm - Qm.at >= Qm.ms ? mm.volume : Qm.from + (mm.volume - Qm.from) * Math.max(0, (xm - Qm.at) / Qm.ms)
    }

    function aa(mm) {
      const xm = Object.entries(mm),
        Qm = new Uint32Array(xm.length);
      let am = 0;
      for (const [nm, [, gm]] of xm.entries()) Qm[nm] = gm.length, am += gm.length;
      const Xm = new Float64Array(3 * am);
      let Om = 0;
      for (const [, nm] of xm)
        for (const mm of nm) Xm.set(mm, Om), Om += 3;
      return {
        blocks: xm.map((mm => {
          let [xm] = mm;
          return xm
        })).join("\0"),
        counts: Qm,
        values: Xm
      }
    }
    class Xa {
      constructor(mm, xm) {
        this.core = mm, this.warn = xm, this.latest = 0
      }
      async feed() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oa;
        const xm = ++this.latest;
        let Qm;
        try {
          Qm = await mm()
        } catch (am) {
          return void(this.core.isStopped || xm !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", am))
        }
        xm === this.latest && (this.core.setBlockColours(Qm) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Oa() {
      return aa((await Qm.e(9).then((() => Qm(40004)))).averageColors)
    }
    var na = Qm(8528),
      ga = Qm(8532),
      Ya = Qm(42277),
      va = Qm(6910),
      ca = Qm(42393),
      Ka = Qm(42230),
      ya = Qm(438),
      ea = Qm(10583),
      Fa = Qm(436),
      ba = Qm(135),
      Va = Qm(42145);
    const Da = [3e4, 12e4, 3e5];
    class ua extends Error {}
    const Pa = {
      mobTypes: ya.h,
      vehicleTypes: ea.d,
      mobAiStates: ya.g,
      playerPoses: Fa.l
    };
    var ta = Qm(42137),
      Ja = Qm(42378),
      Aa = Qm(42153),
      Za = Qm(42185);

    function ka(mm) {
      const {
        lost: xm,
        nowMs: Qm,
        drewAtMs: am,
        visibilityChangedAtMs: Xm,
        hidden: Om,
        animationFrameAtMs: nm
      } = mm;
      let gm;
      return gm = Om ? "hidden" : null === am ? "none" : null !== Xm && Xm > am ? "shown" : oa(Qm - am), {
        lossCause: void 0 === xm ? "none" : (0, tQ.u)(!1, xm.message, "destroyed" === xm.reason),
        lossStall: gm,
        lossRaf: null === nm ? "none" : oa(Qm - nm)
      }
    }

    function oa(mm) {
      return String(Math.max(0, Math.round(mm)))
    }
    var Sa = Qm(6670),
      Ta = Qm(41929),
      ra = Qm(42346);
    const da = [15, 60, 300, 900, 1800],
      sa = 4,
      Ga = 100;

    function fa(mm, xm) {
      return Math.max(0, Math.floor((xm - mm) / 1e3))
    }

    function ha(mm) {
      return da.filter((xm => xm <= mm)).length
    }

    function Ua(mm) {
      return mm
    }

    function Na(mm) {
      var xm;
      return null !== (xm = da[ha(mm) - 1]) && void 0 !== xm ? xm : 0
    }

    function wa(mm) {
      return Math.round(mm / Ta.h)
    }
    var Ia = Qm(42189);
    const Ea = new Set(["none", "low", "high"]);
    let Ba = null,
      pa = {
        opacity: .15,
        height: 1 / 16
      },
      la = null,
      Ma = !1;
    const ia = new WeakSet;

    function Wa(mm) {
      Ba = mm, (qa() || mm && ia.has(mm)) && La()
    }

    function ja(mm) {
      la = mm, La()
    }

    function qa() {
      return null !== la && Ea.has(la) ? pa : null
    }

    function za() {
      var mm;
      Ba && Ma && qa() && (null === (mm = (0, Ia.f)(Ba)) || void 0 === mm || mm.ensure("classic").catch((() => {})))
    }

    function La() {
      const mm = Ba,
        xm = qa();
      if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.Bp) || (0, Va.j)(mm)) return;
      const {
        opacity: Qm,
        height: am
      } = null !== xm && void 0 !== xm ? xm : {
        opacity: 0,
        height: 0
      };
      try {
        mm.Bp(null !== xm, Qm, am)
      } catch (Xm) {
        return void(0, Va.l)(mm, Xm)
      }
      xm ? (ia.add(mm), za()) : ia.delete(mm)
    }
    var Ca = Qm(42273),
      Ra = Qm(44573),
      Ha = Qm(1246),
      mX = Qm(11249),
      xX = Qm(857),
      QX = Qm(44579),
      aX = Qm(44584),
      XX = Qm(4214),
      OX = Qm(1582);
    const nX = "Reconnecting";
    class gX {
      constructor(mm) {
        this.hooks = mm, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = mm => {
          mm.persisted || this.leave()
        }, this.controller = new XX.h(((xm, Qm) => mm.reconnect(xm, Qm)), {
          isSessionLive: () => !this.ended && mm.isLive(),
          onPhaseChanged: mm => {
            this.onPhaseChanged(mm)
          },
          onReconnected: xm => {
            mm.onReconnected(xm)
          },
          onGaveUp: xm => {
            !this.ended && mm.isLive() && mm.onGaveUp(this.sessionBased, xm)
          }
        })
      }
      onInitialInfo(mm, xm) {
        this.graceMs = mm, this.sessionBased = xm
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(mm) {
        this.ended || this.controller.onConnectionLost(mm, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const mm = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          xm = this.controller.heldToken;
        this.end(), mm && "" !== xm && this.hooks.releaseSeat(xm)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(mm) {
        const xm = (0, XX.L)(mm);
        xm !== this.stopped && (this.stopped = xm, this.hooks.freeze(xm));
        const Qm = "frozen" === mm || "resuming" === mm && this.frozen;
        Qm && !this.frozen ? (0, OX.D)(nX, {
          overridesPause: !0
        }) : !Qm && this.frozen && (0, OX.B)(nX), this.frozen = Qm, this.setListening("connected" !== mm), Ym.k.LK(XX.E, Qm ? "frozen" : mm)
      }
      setListening(mm) {
        mm !== this.listening && (this.listening = mm, mm ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var YX = Qm(8336),
      vX = Qm(5031);
    const cX = vX.t.KeysDisabled | vX.t.LookFrozen | vX.t.ClicksSuppressed,
      KX = XX.j,
      yX = 2 * XX.j;
    var eX = (0, aX.b)("resumingConn");
    class FX {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = mm, this.now = xm, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, eX, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new gX({
          reconnect: (mm, xm) => this.reconnect(mm, xm),
          isLive: () => mm.isLive(),
          onReconnected: xm => {
            this.landed = xm, mm.onReconnected(xm), this.landIfResumed()
          },
          onGaveUp: (xm, Qm) => {
            this.abortAttempt(), mm.onGaveUp(xm, Qm)
          },
          freeze: xm => {
            mm.PU(xm), (0, YX.e)(cX, xm ? cX : 0, "reconnectFreeze")
          },
          releaseSeat: mm => {
            this.releaseSeat(mm)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, QX.b)(this, eX)[eX]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(mm) {
        let {
          conn: xm,
          graceMs: Qm,
          sessionBased: am,
          replayOffer: Xm
        } = mm;
        this.session.onInitialInfo(Qm, am), this.isResuming() && (this.initialInfoConn = xm, this.initialInfoOffer = Xm, this.landIfResumed())
      }
      onResumeComplete(mm) {
        0 !== mm && (mm === (0, QX.b)(this, eX)[eX] ? ((0, QX.b)(this, eX)[eX] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = mm))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(mm) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, QX.b)(this, eX)[eX] = 0, this.session.onConnectionLost(mm)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, QX.b)(this, eX)[eX] = 0, this.session.end()
      }
      reconnect(mm, xm) {
        const Qm = this.attempt;
        if (null !== Qm && this.awaitingJoinRoom(Qm, Qm.socket.joinDeadlineMs)) return Qm.result;
        this.abortAttempt();
        const am = new AbortController,
          Xm = this.drops,
          Om = {
            attachedAt: null,
            joinDeadlineMs: KX
          },
          nm = this.shell.reconnect(mm, am.signal, (mm => {
            Om.attachedAt = this.now(), Om.joinDeadlineMs = mm ? yX : KX
          }), xm).then((mm => {
            if (this.clearAttempt(gm), this.drops !== Xm) throw new Error("the resumed room dropped before its attempt settled");
            return mm
          }), (mm => {
            throw this.clearAttempt(gm), mm
          })),
          gm = {
            abort: am,
            socket: Om,
            result: nm
          };
        return this.attempt = gm, nm
      }
      clearAttempt(mm) {
        this.attempt === mm && (this.attempt = null)
      }
      abortAttempt() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const xm = this.attempt;
        this.attempt = null, null === xm || void 0 === xm || xm.abort.abort(mm)
      }
      awaitingJoinRoom(mm, xm) {
        let {
          socket: {
            attachedAt: Qm
          }
        } = mm;
        return null !== Qm && this.now() - Qm < xm
      }
      releaseSeat(mm) {
        const xm = this.attempt,
          Qm = null !== xm && this.awaitingJoinRoom(xm, KX);
        this.abortAttempt(new xx.t), Qm || this.shell.releaseSeat(mm)
      }
      landIfResumed() {
        const mm = this.landed;
        if (null !== mm && mm.conn === this.initialInfoConn) {
          const xm = this.initialInfoOffer && this.completedEarlyConn !== mm.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !xm) return void this.land();
          (0, QX.b)(this, eX)[eX] = mm.conn, this.session.onResuming()
        }
      }
    }
    class bX {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = mm, this.now = xm, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var mm;
          const xm = this.now(),
            Qm = xm - this.lastCheckAt <= 2e3,
            am = "visible" === document.visibilityState,
            Xm = xm - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(Xm, 2e3), this.missed ||= !am || !this.wasVisible || Xm > 5e3, this.lastCheckAt = xm, !am || Qm && this.wasVisible || (this.resumedAt = xm), this.wasVisible = am, am && null !== (mm = WQ.serverSilenceExcused) && void 0 !== mm && mm.call(WQ) ? this.lastHeardAt = xm : am && xm - this.lastHeardAt > 12e3 && xm - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = xm(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const mm = this.now();
        (null === this.heardSince || mm - this.lastHeardAt > 5e3) && (this.heardSince = mm), this.lastHeardAt = mm, this.ranMs = 0, this.missed = !1
      }
      get heardForMs() {
        return null === this.heardSince ? 0 : this.lastHeardAt - this.heardSince
      }
      sawSilence() {
        return !this.missed && this.ranMs >= 8e3
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var VX = Qm(44590);
    var DX = Qm(42212),
      uX = Qm(42204),
      PX = Qm(3154),
      tX = Qm(2651),
      JX = Qm(7361),
      AX = Qm(42237),
      ZX = Qm(8774);

    function kX(mm) {
      let {
        pack: xm,
        gameSource: Qm
      } = mm;
      if (null !== Qm && "" !== Qm) return `game:${Qm}`;
      if (null === xm) return "default";
      const {
        id: am,
        version: Xm
      } = xm.metaData;
      if (am !== PX.r.CUSTOM) return `${am}@${Xm}`;
      const Om = [];
      for (const nm of [xm.textureOverrides, xm.modelOverrides, xm.animations])
        for (const [mm, xm] of Object.entries(null !== nm && void 0 !== nm ? nm : {})) Om.push(`${mm}:${xm.length}`);
      return `${am}:${(0,tX.l)(Om.join())}`
    }
    var oX = Qm(7594),
      SX = Qm(6928),
      TX = Qm(44594),
      rX = Qm(1186),
      dX = Qm(6932),
      sX = Qm(89),
      GX = Qm(6650),
      fX = Qm(950),
      hX = Qm(6602),
      UX = Qm(6635),
      NX = Qm(6616),
      wX = Qm(42585),
      IX = Qm(7632),
      EX = Qm(44600);
    const BX = Object.values(na.p).reduce(((mm, xm) => mm | xm), 0),
      pX = {
        [na.q.LabLow]: BX,
        [na.q.Default]: BX,
        [na.q.High]: BX,
        [na.q.LowPack]: na.h.LowPack,
        [na.q.Phone]: na.h.Phone,
        [na.q.PhoneLowPack]: na.h.PhoneLowPack
      };

    function lX(mm) {
      let {
        flagOn: xm,
        forced: Qm,
        gpuOff: am,
        mobile: Xm,
        preset: Om,
        debug: nm = !1,
        tier: gm = null,
        armB: Ym = !1
      } = mm;
      if (!(null !== Qm && void 0 !== Qm ? Qm : xm && !am)) return 0;
      let cm = null === gm ? function(mm, xm) {
          return mm ? "low" === xm ? na.q.PhoneLowPack : na.q.Phone : "low" === xm ? na.q.LowPack : "high" === xm || "ultra" === xm ? na.q.High : na.q.Default
        }(Xm, Om) : MX[gm],
        Km = pX[cm];
      if (0 === Km) {
        if (!nm) return 0;
        cm = na.q.LabLow, Km = BX
      }
      const ym = (nm ? na.f : 0) | (Ym ? na.c : 0);
      return (Km | cm << na.k | ym) >>> 0
    }
    const MX = {
      low: na.q.LabLow,
      default: na.q.Default,
      high: na.q.High,
      phone: na.q.Phone
    };
    var iX = Qm(39648),
      WX = Qm(7371),
      jX = Qm(42301),
      qX = Qm(42297),
      zX = Qm(42303),
      LX = Qm(2491),
      CX = Qm(1680);
    const RX = ga.wb.ChunkRequested | ga.wb.ChunkStored | ga.wb.MeshLanded | ga.wb.PlayerChunk | ga.wb.WorldgenQueued | ga.wb.WorldgenGenerated | ga.wb.PlaceWaitOut | ga.wb.PlacedLateNear | ga.wb.PlacedLateFar;
    var HX = Qm(7087),
      mO = Qm(43100),
      xO = Qm(5038),
      QO = Qm(2162),
      aO = Qm(2282),
      XO = Qm(1117),
      OO = Qm(5129),
      nO = Qm(765);
    const gO = 5,
      YO = 1e4,
      vO = 150,
      cO = vO + 10;
    let KO, yO = [],
      eO = 0,
      FO = !1;

    function bO(mm, xm) {
      FO || (FO = !0, document.addEventListener("pointerlockchange", (() => {
        eO++
      })));
      const Qm = eO,
        am = performance.now();
      clearTimeout(KO), KO = setTimeout((() => {
        const Xm = performance.now();
        Xm - am > 2 * vO || !mm() || ! function(mm) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && eO === mm && !(0, em.g)()
        }(Qm) || (yO = yO.filter((mm => Xm - mm < YO)), yO.length >= gO || (yO.push(Xm), window.focus(), xm()))
      }), vO)
    }
    var VO = Qm(1557);

    function DO(mm) {
      const xm = mm instanceof Element && mm !== document.body && mm !== document.documentElement && !(0, aO.q)(mm) && !mm.closest("#root");
      return {
        editable: (0, VO.f)(mm),
        outsideView: xm
      }
    }
    var uO = Qm(1203),
      PO = Qm(6716);

    function tO(mm) {
      return mm instanceof HTMLIFrameElement && null !== mm.closest(`[${PO.d}]`)
    }
    var JO = Qm(5040),
      AO = Qm(8546),
      ZO = Qm(7090);
    const kO = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((mm => `[role='${mm}']:not([aria-disabled='true'])`))].join(", ");
    class oO {
      constructor(mm) {
        this.releaseAsk = void 0, this.onPointer = mm => {
          (0, DQ.z)() && "mouse" === mm.pointerType && ("pointercancel" === mm.type ? this.end(!1) : "pointerup" !== mm.type && 0 !== mm.buttons || this.end(!0))
        }, this.releaseAsk = new ZO.e(mm)
      }
      press(mm) {
        this.end(!1);
        const xm = function(mm) {
          return mm instanceof Element && (null !== mm.closest(kO) || "pointer" === getComputedStyle(mm).cursor)
        }(mm);
        return xm && (0, DQ.Z)(!0), xm
      }
      end(mm) {
        this.releaseAsk.cancel(), (0, DQ.z)() && ((0, DQ.Z)(!1), mm && this.releaseAsk.start())
      }
    }
    var SO = Qm(2338),
      TO = Qm(44602),
      rO = Qm(6618),
      dO = Qm(7831);
    const sO = 1e3 / 72;
    class GO {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(mm, xm, Qm) {
        if (null !== this.fell) return null;
        if (!Qm) return this.leftPlay(), null;
        const am = this.lastMs;
        if (this.lastMs = mm, null === am) return null;
        const Xm = mm - am;
        if (!(Xm > 0) || Xm > 5e3) return this.leftPlay(), this.lastMs = mm, null;
        this.started = !0, this.playMs += Xm, this.sinceEnteredMs += Xm, this.windowMs += Xm, this.intervals.push(Xm);
        const Om = Xm > dO.d,
          nm = "drawn" !== xm;
        return this.late += Om ? 1 : 0, this.undrawn += nm ? 1 : 0, this.hitches += Om || nm ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const mm = this.intervals.length,
          xm = fO(this.intervals),
          Qm = this.late / mm,
          am = this.undrawn / mm,
          Xm = xm <= 20 && this.hitches / mm >= .2,
          Om = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Om ? (this.badInRow = Xm ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: xm,
          lateShare: Qm,
          undrawnShare: am
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function fO(mm) {
      var xm;
      const Qm = [...mm].sort(((mm, xm) => mm - xm));
      return null !== (xm = Qm[Qm.length >> 1]) && void 0 !== xm ? xm : Number.NaN
    }
    let hO = null,
      UO = !1;

    function NO() {
      UO = !1
    }

    function wO(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      UO && (0, rO.e)(mm, xm)
    }

    function IO(mm) {
      wO("mfn_touch_page"), mm.target === hO && wO("mfn_touch_canvas")
    }
    const EO = {
        not_in_game: null,
        hidden: null,
        projected: "mfn_skip_projected",
        raf_rate: "mfn_skip_raf_rate",
        gpu_paced: "mfn_skip_gpu_paced",
        frame_cost: "mfn_skip_frame_cost",
        late: "mfn_skip_late",
        refused: "mfn_skip_refused",
        not_drawn: "mfn_skip_refused"
      },
      BO = 1e3,
      pO = {
        look: 1 / 0,
        press: 1 / 0
      };
    let lO = null,
      MO = !1;

    function iO(mm, xm) {
      if (!MO) return;
      null !== lO && lO[xm ? "lookStamps" : "pressStamps"]++;
      const Qm = xm ? "look" : "press";
      mm < pO[Qm] && (pO[Qm] = mm)
    }

    function WO(mm, xm, Qm, am) {
      if (null === xm) return {
        surface: mm,
        mid: null
      };
      const {
        parts: Xm,
        overridden: Om
      } = (0, NX.h)();
      "mid_frames" === xm && Om && console.info(`[mid frames] parts ${[...Xm].join(",")||"none"}${Xm.has("transfer")?"":": no transfer"}`);
      const nm = Qm ? am ? function() {
        var mm;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const xm = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === xm || void 0 === xm || null === (mm = xm.getExtension("WEBGL_lose_context")) || void 0 === mm || mm.loseContext(), null !== xm
      }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== nm ? (console.info(`[mid frames] none this session: ${nm}`), {
        surface: mm,
        mid: {
          arm: xm,
          outcome: nm
        }
      }) : "control" !== xm && Xm.has("transfer") ? {
        surface: mm.transferControlToOffscreen(),
        mid: {
          arm: xm,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: mm,
        mid: {
          arm: xm,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class jO {
      constructor() {
        this.element = null
      }
      set(mm) {
        if (mm === (null !== this.element)) return;
        var xm;
        if (!mm) return null === (xm = this.element) || void 0 === xm || xm.remove(), void(this.element = null);
        const Qm = document.createElement("div");
        Qm.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Qm), Qm.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Qm
      }
    }
    class qO {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = mm, this.sumMs = 0, this.count = 0
      }
      add(mm) {
        this.sumMs += mm, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * mm) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class zO {
      constructor(mm, xm, Qm) {
        var am, Xm;
        this.host = Qm, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new jO, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, SO.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new qO(null === (am = this.lagSamples) || void 0 === am ? void 0 : am.raf), this.lagMid = new qO(null === (Xm = this.lagSamples) || void 0 === Xm ? void 0 : Xm.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new GO, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = mm.arm, this.offscreen = "mfc_handed_over" === mm.outcome, (0, rO.g)(mm.outcome) && function(mm) {
          hO = mm, window.addEventListener("touchstart", IO, {
            capture: !0,
            passive: !0
          }), document.addEventListener("visibilitychange", NO)
        }(xm);
        const {
          parts: Om,
          overridden: nm
        } = (0, NX.h)();
        this.parts = Om, this.partsOverridden = nm, this.since = performance.now(), MO = !0, pO.look = 1 / 0, pO.press = 1 / 0, null !== this.lagSamples && (lO = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(mm, xm, Qm, am) {
          window.__bloxdMidFrameLag = () => ({
            arm: mm,
            offscreen: xm,
            raf: LO(Qm.raf),
            mid: LO(Qm.mid),
            counts: {
              ...am
            },
            page: (0, rO.j)()
          })
        }(this.arm, this.offscreen, this.lagSamples, lO))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(mm, xm) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && mm && !(0, TO.g)(BO, xm)
      }
      animationFrame(mm) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (mm - this.lastRafMs <= 5e3 && wO("mfn_play_ms", mm - this.lastRafMs), this.intervals.push(mm - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = mm
      }
      afterAnimationFrame(mm, xm, Qm) {
        const am = performance.now(),
          Xm = this.host.inGame();
        ! function(mm) {
          UO = mm && null !== hO
        }(Xm && !document.hidden), "drawn" === xm && (this.rafDrawn++, wO("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, am, !0));
        const Om = this.fallBackWatch.frame(mm, xm, Xm && !document.hidden);
        if (null !== Om && this.fallBack(Om), this.hold.set(this.holds(Xm, am)), am - this.since >= 6e4 && this.report(am), !this.drawsMids) return void(this.offscreen && this.fellBack && wO("mfn_skip_fell_back"));
        const nm = this.intervalMs(),
          gm = this.skipWhy(Xm, nm, xm, am - Qm, am);
        null === gm ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, mm + nm / 2 - am))) : this.skip(gm)
      }
      fallBack(mm) {
        this.clearTimer(),
          function(mm, xm, Qm) {
            (0, Pm.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(mm.playMs / 1e3),
              median_ms: Math.round(10 * mm.medianMs) / 10,
              late_pct: Math.round(100 * mm.lateShare),
              undrawn_pct: Math.round(100 * mm.undrawnShare)
            }, {
              ...Qm,
              drew: xm ? "yes" : "no"
            }), (0, Vm.L)({
              value: xm ? "midfb_drew" : "midfb_shadow",
              playMs: mm.playMs
            })
          }(mm, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), MO = !1, hO = null, UO = !1, window.removeEventListener("touchstart", IO, {
          capture: !0
        }), document.removeEventListener("visibilitychange", NO), this.report(performance.now())
      }
      skipWhy(mm, xm, Qm, am, Xm) {
        return mm ? document.hidden ? "hidden" : (0, TO.g)(BO, Xm) ? "projected" : xm >= sO && xm <= 20 ? "paced" === Qm ? "gpu_paced" : Math.max(am, this.midCostMs) > xm / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, TO.g)(BO, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const mm = performance.now(),
          xm = this.host.runMid(mm);
        switch (this.midCostMs = performance.now() - mm, xm) {
          case na.Wb.Drawn:
            this.midDrawn++, wO("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case na.Wb.Paced:
            this.midPaced++, wO("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case na.Wb.NotDrawn:
            this.skip("not_drawn");
            break;
          case na.Wb.Refused:
            this.skip("refused"), this.countRefusal(mm)
        }
      }
      intervalMs() {
        return fO(this.intervals)
      }
      skip(mm) {
        var xm;
        this.skips.set(mm, (null !== (xm = this.skips.get(mm)) && void 0 !== xm ? xm : 0) + 1);
        const Qm = EO[mm];
        null !== Qm && wO(Qm), null !== this.lagSamples && this.count(`skip_${mm}`)
      }
      countRefusal(mm) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const xm = this.host.midRefusal(mm);
        0 === xm && this.count("refused_unexplained");
        for (let Qm = 0; Qm < 32; Qm++) xm & 1 << Qm && this.count(`refused_bit_${Qm}`)
      }
      count(mm) {
        var xm;
        null !== this.lagSamples && null !== lO && (lO[mm] = (null !== (xm = lO[mm]) && void 0 !== xm ? xm : 0) + 1)
      }
      drew(mm, xm, Qm) {
        const am = Qm ? Math.min(pO.look, pO.press) : pO.look;
        am !== 1 / 0 && mm.add(xm - am), pO.look = 1 / 0, Qm && (pO.press = 1 / 0)
      }
      report(mm) {
        var xm, Qm;
        const am = (mm - this.since) / 1e3;
        if (0 === this.rafDrawn || am <= 0) return void(this.since = mm);
        const Xm = this.intervalMs(),
          Om = {
            seconds: Math.round(am),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / am * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Xm) ? Math.round(10 * Xm) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [nm, gm] of this.skips) Om[`skip_${nm}`] = gm;
        (0, Pm.logClientMeasurement)("mid_frames", Om, this.tags), this.since = mm, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new qO(null === (xm = this.lagSamples) || void 0 === xm ? void 0 : xm.raf), this.lagMid = new qO(null === (Qm = this.lagSamples) || void 0 === Qm ? void 0 : Qm.mid)
      }
    }

    function LO(mm) {
      const xm = [...mm].sort(((mm, xm) => mm - xm)),
        Qm = mm => {
          var Qm;
          return 0 === xm.length ? null : null !== (Qm = xm[Math.min(xm.length - 1, Math.ceil(mm * xm.length) - 1)]) && void 0 !== Qm ? Qm : null
        };
      return {
        n: xm.length,
        p50: Qm(.5),
        p90: Qm(.9),
        p99: Qm(.99)
      }
    }
    const CO = new Set([na.Cb.KeyDown, na.Cb.MouseMove, na.Cb.MouseDown, na.Cb.Wheel, na.Cb.TouchStart, na.Cb.TouchMove]);

    function RO(mm) {
      return (mm.shiftKey ? na.Xb.Shift : 0) | (mm.ctrlKey ? na.Xb.Ctrl : 0) | (mm.altKey ? na.Xb.Alt : 0) | (mm.metaKey ? na.Xb.Meta : 0) | ("repeat" in mm && mm.repeat ? na.Xb.Repeat : 0) | (mm.isTrusted ? 0 : na.Xb.Untrusted | function(mm) {
        try {
          const {
            editable: xm,
            outsideView: Qm
          } = DO(mm.target);
          return (xm ? na.Xb.UntrustedEditable : 0) | (Qm ? na.Xb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(mm))
    }

    function HO(mm) {
      return "touchOnly" !== (0, nO.c)() && "function" === typeof mm.requestPointerLock && !(0, XO.h)(navigator.userAgent)
    }

    function mn(mm) {
      return 0 === mm.button ? mm.altKey ? AO.l["Alt+Left Click"] : AO.l.Mouse1 : 1 === mm.button ? AO.l.Mouse2 : AO.l.Mouse3
    }

    function xn(mm) {
      return 1 === mm ? 4 : 2 === mm ? 2 : 1 << mm
    }
    const Qn = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      an = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Xn = 32768,
      On = 1,
      nn = 10;

    function gn(mm) {
      return Math.min(Math.max(Math.round(mm), 0), 65535)
    }

    function Yn(mm, xm, Qm) {
      const am = function() {
          const mm = new AbortController,
            xm = {
              capture: !0,
              passive: !0,
              signal: mm.signal
            };
          let Qm = !1,
            am = -1 / 0,
            Xm = !1,
            Om = !0;
          document.addEventListener("pointerover", (mm => {
            "touch" !== mm.pointerType && (Qm = tO(mm.target), Om ||= Qm)
          }), xm);
          const nm = mm => {
            am = performance.now(), Xm = mm.type.startsWith("touch") || "touch" === mm.pointerType
          };
          for (const gm of PO.b) window.addEventListener(gm, nm, xm);
          return document.addEventListener("visibilitychange", (() => {
            Om ||= document.hidden
          }), xm), window.addEventListener("blur", (() => {
            const mm = navigator.userActivation,
              xm = (null === mm || void 0 === mm ? void 0 : mm.isActive) && performance.now() - am > PO.f;
            Om = Qm || Xm || xm
          }), {
            passive: !0,
            signal: mm.signal
          }), {
            tookItself: () => !Om && document.hasFocus() && tO(document.activeElement),
            stop: () => {
              mm.abort(), Om = !0
            }
          }
        }(),
        Xm = [am.stop],
        Om = (mm, xm, Qm, am) => {
          const Om = mm => {
            (0, aO.y)(mm) || Qm(mm)
          };
          mm.addEventListener(xm, Om, am), Xm.push((() => {
            mm.removeEventListener(xm, Om, am)
          }))
        },
        nm = (mm, xm) => {
          Xm.push((0, uO.e)(mm, (mm => {
            (0, aO.y)(mm) || xm(mm)
          })))
        },
        gm = {
          capture: !0,
          passive: !0
        },
        Ym = (mm, Qm, am, Xm, Om) => (!(0, JO.c)() || !CO.has(mm)) && (xm(mm, Qm, am, Xm, Om), !0),
        cm = () => document.pointerLockElement === mm,
        Km = (0, xX.h)(),
        ym = mm => {
          mm.ctrlKey && Qm.ctrlCombosAreGames() && !(0, YX.d)(mm.target) && !(0, OO.g)(mm) && mm.preventDefault()
        },
        em = (mm, am, Xm) => {
          Qm.inspect(mm, am, !1), xm(na.Cb.KeyUp, am, 0, 0, (0, xO.l)(Xm, mm.timeStamp)), Qm.keyReleased(am)
        },
        Fm = new Map,
        bm = (mm, xm, Qm) => mm[Qm] || ("AltRight" === xm || "ControlLeft" === xm) && mm.getModifierState("AltGraph"),
        Vm = new Map,
        Dm = () => {
          Fm.clear(), Vm.clear()
        },
        um = mm => {
          if (mm.isTrusted && document.hasFocus())
            for (const [xm, Qm] of Vm) Vm.delete(xm), bm(mm, xm, Qm) || (Fm.delete(xm), em(mm, AO.l[xm], RO(mm)))
        };
      mm.tabIndex = -1;
      let Pm = 0,
        tm = 0;
      const Jm = () => {
          const xm = mm.getBoundingClientRect();
          Pm = xm.left, tm = xm.top
        },
        Am = !Qm.canLock(),
        Zm = Am && (0, XO.h)(navigator.userAgent);
      let km = "mouse";
      const om = () => !cm() && ("mouse" === km || !Qm.touchUiShown()),
        Sm = (mm, xm, Qm) => {
          const am = (gn(mm.clientX - Pm) | gn(mm.clientY - tm) << 16) >>> 0;
          Ym(na.Cb.MouseMove, na._b.Point, xm, Qm, am)
        },
        Tm = () => {
          Qm.viewShown() && (0, DQ.lb)()
        };
      let rm = !1,
        dm = 0;
      const sm = () => {
        rm && (rm = !1, Qm.viewShown() && (0, DQ.hb)())
      };
      Xm.push((() => {
        clearTimeout(dm)
      })), Om(window, "keydown", (mm => {
        Ox(mm.ctrlKey), "Escape" === mm.key ? (0, DQ.o)() : mm.repeat || (0, YX.d)(mm.target) || (rm = !0, clearTimeout(dm), dm = window.setTimeout(sm, 0))
      }), gm), Om(window, "keydown", (mm => {
        sm(), ym(mm), um(mm);
        const xm = AO.l[mm.code];
        if ("number" !== typeof xm || !Qm.viewShown()) return;
        const am = (0, YX.d)(mm.target);
        am || !Qm.prevents(xm) && !Qn.has(mm.code) || mm.preventDefault(), mm.repeat || Qm.inspect(mm, xm, !0), Ym(na.Cb.KeyDown, xm, 0, 0, (0, xO.l)(RO(mm), mm.timeStamp)) && Fm.set(mm.code, xm), am || Qm.keyPressed(xm)
      }), {
        capture: !1,
        passive: !1
      }), Om(window, "keyup", (mm => {
        Ox(mm.ctrlKey), "Escape" === mm.key && (0, DQ.q)(), ym(mm), Fm.delete(mm.code), Vm.delete(mm.code), um(mm);
        const xm = AO.l[mm.code];
        "number" === typeof xm && em(mm, xm, RO(mm))
      }), {
        capture: !0,
        passive: !1
      }), Om(document, "fullscreenchange", (mm => {
        document.fullscreenElement && (0, DQ.B)() && !cm() && ox(mm), (0, DQ.w)()
      }), {
        passive: !0
      });
      const Gm = mm => {
        "mouse" === km && om() ? Sm(mm, mm.movementX, mm.movementY) : cm() ? (iO(mm.timeStamp, !0), Ym(na.Cb.MouseMove, na._b.Stamped, mm.movementX, mm.movementY, (0, xO.l)(0, mm.timeStamp))) : Ym(na.Cb.MouseMove, 0, mm.movementX, mm.movementY, 0)
      };
      let fm, hm = !1,
        Um = null,
        Nm = 0,
        wm = null;
      const Im = mm => {
          const xm = wm;
          return !hm || !mm.isTrusted || (null === xm || void 0 === xm ? void 0 : xm.type) !== mm.type || ("mousemove" !== mm.type && xm.button !== mm.button || (wm = null, !1))
        },
        Em = mm => {
          const xm = fm;
          return fm = mm.buttons, xm
        },
        Bm = (mm, xm) => {
          wm = {
            type: mm,
            button: xm.button
          }
        },
        pm = mm => hm && mm.isTrusted && "mouse" === mm.pointerType;
      nm("mousemove", (mm => {
        if (!Im(mm)) return;
        Gm(mm);
        const xm = Um;
        Um = null, null !== xm && mm.isTrusted && (xm.plain && xm.x === mm.movementX && xm.y === mm.movementY ? xm.locked && cm() && (0 !== mm.movementX || 0 !== mm.movementY) && ++Nm >= nn && (hm = !0) : Nm = 0)
      }));
      let lm = 0,
        Mm = 0;
      const im = [];
      let Wm = 0,
        jm = !1;
      const qm = (mm, am) => {
          var Xm;
          const Om = am <= 2 ? null !== (Xm = im[am]) && void 0 !== Xm ? Xm : mn(mm) : void 0;
          void 0 !== Om && Qm.inspect(mm, Om, !1), xm(na.Cb.MouseUp, am, mm.clientX, mm.clientY, (0, xO.l)(RO(mm), mm.timeStamp)), void 0 !== Om && Qm.keyReleased(Om)
        },
        zm = (mm, xm, Qm) => {
          const am = mm.isTrusted && "number" === typeof mm.buttons;
          if (Qm && (Wm = am && 0 !== (mm.buttons & xn(xm)) ? Wm | 1 << xm : Wm & ~(1 << xm)), !am) return; - 1 === xm && 0 !== mm.buttons && (jm = !0);
          const Xm = (Mm | lm) & Wm;
          if (0 !== Xm && (-1 !== xm || jm))
            for (let Om = 0; Xm >> Om !== 0; Om++) {
              const Qm = 1 << Om;
              Om !== xm && 0 !== (Xm & Qm) && 0 === (mm.buttons & xn(Om)) && (Wm &= ~Qm, lm &= ~Qm, 0 !== (Mm & Qm) && (Mm &= ~Qm, qm(mm, Om)))
            }
        };
      let Lm = !1,
        Cm = !1;
      const Rm = mm => {
          if ((0, JO.c)()) return;
          um(mm), zm(mm, mm.button, !0);
          const am = 1 << mm.button;
          if (!cm() && (0, DQ.ab)() && (0, DQ.h)() && (Cm = !0, !Lm)) return void(lm |= am);
          lm &= ~am;
          const Xm = mm.button <= 2 ? mn(mm) : void 0;
          void 0 !== Xm && (im[mm.button] = Xm, Qm.inspect(mm, Xm, !0)), om() && Sm(mm, 0, 0), xm(na.Cb.MouseDown, mm.button, mm.clientX, mm.clientY, (0, xO.l)(RO(mm), mm.timeStamp)), Mm |= am, void 0 !== Xm && Qm.keyPressed(Xm)
        },
        Hm = mm => {
          um(mm), zm(mm, mm.button, !1);
          const xm = 1 << mm.button,
            Qm = 0 !== (lm & ~Mm & xm);
          lm &= ~xm, Mm &= ~xm, Qm || qm(mm, mm.button)
        };
      Om(mm, "mousedown", (mm => {
        Im(mm) && Rm(mm)
      }), gm), Om(window, "mouseup", (mm => {
        Im(mm) && Hm(mm)
      }), gm), Om(mm, "contextmenu", (mm => {
        mm.preventDefault()
      }), {
        passive: !1
      });
      const mx = mm => {
        (cm() || (0, DQ.y)() && (0, OX.H)()) && (mm.ctrlKey || Km && !document.fullscreenElement) && mm.preventDefault()
      };
      Om(mm, "wheel", (mm => {
        mx(mm), um(mm), zm(mm, -1, !1), Ym(na.Cb.Wheel, mm.deltaMode, mm.deltaX, mm.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const xx = {
          capture: !0,
          passive: !1
        },
        Qx = mm => {
          mm ? window.addEventListener("wheel", mx, xx) : window.removeEventListener("wheel", mx, xx)
        };
      Qx((0, DQ.y)()), Xm.push((0, DQ.H)(Qx)), Xm.push((() => {
        Qx(!1)
      }));
      const ax = mm => {
          mm.ctrlKey ? Qm.ctrlCombosAreGames() && !(0, YX.d)(document.activeElement) && mm.preventDefault() : Ox(!1)
        },
        Xx = !/^(Mac|iP)/.test(navigator.platform),
        Ox = mm => {
          mm && Xx ? window.addEventListener("wheel", ax, xx) : window.removeEventListener("wheel", ax, xx)
        };
      Xm.push((() => {
        Ox(!1)
      }));
      const nx = new Map,
        gx = new Set,
        Yx = mm => {
          const xm = "stylus" === mm.touchType;
          for (const Qm of nx.values())
            if (!Qm.touched && (xm || Math.abs(mm.clientX - Qm.x) <= On && Math.abs(mm.clientY - Qm.y) <= On)) return Qm.touched = !0, !0;
          return !1
        },
        vx = mm => 32767 & mm,
        cx = new Set,
        Kx = mm => Qm => {
          iO(Qm.timeStamp, mm === na.Cb.TouchMove);
          const am = (0, xO.l)(RO(Qm), Qm.timeStamp);
          mm !== na.Cb.TouchStart && mm !== na.Cb.TouchMove || ((mm, Qm) => {
            const am = mm.touches;
            if (am)
              for (const Xm of cx) {
                let mm = !1;
                for (let xm = 0; xm < am.length && !mm; xm++) mm = vx(am[xm].identifier) === Xm;
                mm || (cx.delete(Xm), xm(na.Cb.TouchCancel, Xm, 0, 0, Qm))
              }
          })(Qm, am);
          const Xm = Qm.changedTouches;
          let Om = !1;
          for (let xm = 0; xm < Xm.length; xm++) {
            const Qm = Xm[xm];
            if (mm === na.Cb.TouchStart && Yx(Qm) && gx.add(Qm.identifier), gx.has(Qm.identifier)) {
              mm !== na.Cb.TouchEnd && mm !== na.Cb.TouchCancel || gx.delete(Qm.identifier), Om = !0;
              continue
            }
            const nm = vx(Qm.identifier),
              gm = Ym(mm, nm, Qm.clientX - Pm, Qm.clientY - tm, am);
            Om ||= gm, mm === na.Cb.TouchStart ? gm && cx.add(nm) : mm !== na.Cb.TouchMove && cx.delete(nm)
          }
          Om && function(mm) {
            mm === na.Cb.TouchStart ? wO("mfn_touch_game") : mm === na.Cb.TouchMove && wO("mfn_drag_game")
          }(mm)
        },
        yx = Kx(na.Cb.TouchStart);
      Om(mm, "touchstart", (mm => {
        mm.preventDefault(), (0, JO.c)() || (Qm.touchStarting(), yx(mm))
      }), {
        passive: !1
      }), Om(mm, "touchmove", Kx(na.Cb.TouchMove), gm), Om(mm, "touchend", Kx(na.Cb.TouchEnd), gm), Om(mm, "touchcancel", Kx(na.Cb.TouchCancel), gm);
      const ex = mm => Xn | 32767 & mm,
        Fx = (mm, xm) => {
          Ym(mm, ex(xm.pointerId), xm.clientX - Pm, xm.clientY - tm, (0, xO.l)(RO(xm), xm.timeStamp))
        },
        bx = new oO(Tm);
      Om(window, "pointerdown", (xm => {
        xm.isTrusted && (wm = null), km = xm.pointerType, "mouse" === xm.pointerType && (Em(xm), xm.target === mm ? bx.end(!1) : bx.press(xm.target) || Tm())
      }), gm), Xm.push((() => {
        bx.end(!1)
      })), Om(mm, "pointerdown", (mm => {
        "pen" === mm.pointerType && 0 === mm.button && (0, DQ.y)() && (0, OX.H)() ? (mm.preventDefault(), (0, JO.c)() || (nx.set(mm.pointerId, {
          x: mm.clientX,
          y: mm.clientY,
          touched: !1
        }), Qm.touchStarting(), Fx(na.Cb.TouchStart, mm))) : pm(mm) && (Bm("mousedown", mm), Rm(mm))
      }), {
        passive: !1
      }), nm("pointermove", (xm => {
        if (xm.isTrusted && (wm = null), bx.onPointer(xm), km = (mm => Zm && "touch" === mm.pointerType && 0 === mm.buttons)(xm) ? "mouse" : xm.pointerType, nx.has(xm.pointerId) && Fx(na.Cb.TouchMove, xm), "mouse" !== km && om() && Sm(xm, 0, 0), "mouse" !== xm.pointerType) return;
        const Qm = Em(xm);
        if (xm.button >= 0 && void 0 !== Qm && Qm !== xm.buttons) {
          if (!pm(xm)) return;
          0 === (xm.buttons & xn(xm.button)) ? (Bm("mouseup", xm), Hm(xm)) : xm.target === mm && (Bm("mousedown", xm), Rm(xm))
        } else(mm => {
          mm.isTrusted && (hm ? (Bm("mousemove", mm), Gm(mm)) : Am || (Um = {
            x: mm.movementX,
            y: mm.movementY,
            locked: cm(),
            plain: -1 === mm.button
          }))
        })(xm)
      })), Om(window, "pointerup", (mm => {
        mm.isTrusted && (wm = null), bx.onPointer(mm), "mouse" === mm.pointerType && Em(mm), nx.delete(mm.pointerId) ? Fx(na.Cb.TouchEnd, mm) : pm(mm) && (Bm("mouseup", mm), Hm(mm))
      }), gm), Om(window, "pointercancel", (mm => {
        bx.onPointer(mm), nx.delete(mm.pointerId) && Fx(na.Cb.TouchCancel, mm)
      }), gm);
      let Vx = 0,
        Dx = !1;
      const ux = () => {
          Vx = 0, Dx && Qm.coverHeld() || (Jm(), Qm.resized())
        },
        Px = () => {
          if (Dx && Qm.coverHeld()) return;
          const mm = Qm.sizeCanvas();
          null !== mm && (Dx = !0, xm(na.Cb.Resize, 0, mm.cssWidth, mm.cssHeight, (0, xO.f)(mm.renderScale))), Jm(), Qm.resized(), 0 === Vx && (Vx = requestAnimationFrame(ux))
        };
      Om(window, "resize", Px, gm), Xm.push(Qm.watchRenderScale(Px)), Xm.push((() => {
        cancelAnimationFrame(Vx)
      })), Om(window, "focus", (mm => {
        mm.isTrusted && (xm(na.Cb.Focus, 0, 0, 0, 0), Qm.viewShown() && (0, DQ.lb)())
      }), {
        passive: !0
      });
      const tx = () => {
          (0, DQ.u)(), bx.end(!1), lm = 0
        },
        Jx = () => {
          cx.clear(), nx.clear(), gx.clear()
        };
      let Ax = 0,
        Zx = 0;
      Om(window, "blur", (am => {
        tx(), (0, DQ.n)();
        for (const mm of Fm.keys()) {
          const xm = an.get(mm);
          void 0 !== xm && Vm.set(mm, xm)
        }
        am.isTrusted && ((mm => {
          for (const [Qm, am] of nx) xm(na.Cb.TouchCancel, ex(Qm), am.x, am.y, (0, xO.l)(0, mm));
          nx.clear()
        })(am.timeStamp), xm(na.Cb.Blur, na.B.KeepTouches, 0, 0, 0)), Km && am.isTrusted && (bO((() => (0, OX.H)() && Qm.viewShown()), (() => {
          mm.focus({
            preventScroll: !0
          })
        })), clearTimeout(Zx), Zx = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const mm of Fm.values()) em(am, mm, 0);
            Dm()
          }
        }), cO)), clearTimeout(Ax), Ax = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, OX.H)() && Qm.viewShown() && mm.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Xm.push((0, OX.q)((() => {
        am.tookItself() && (0, OX.H)() && Qm.viewShown() && mm.focus({
          preventScroll: !0
        })
      }))), Xm.push((() => {
        clearTimeout(Ax), clearTimeout(Zx), clearTimeout(KO)
      })), Km && Om(window, "mousedown", (xm => {
        xm.isTrusted && !document.hasFocus() && (0, OX.H)() && Qm.viewShown() && (window.focus(), mm.focus({
          preventScroll: !0
        }))
      }), gm), Om(document, "visibilitychange", (() => {
        document.hidden ? (xm(na.Cb.Blur, 0, 0, 0, 0), Jx()) : document.hasFocus() && xm(na.Cb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Xm.push((0, JO.g)((() => {
        tx(), xm(na.Cb.Blur, na.B.Release, 0, 0, 0), Qm.keysReleased(), Dm(), Mm = 0, Jx(), xm(na.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && xm(na.Cb.Focus, 0, 0, 0, 0)
      })));
      const kx = () => Am && !(0, DQ.y)() ? na.qc.Lockless : na.qc.Released,
        ox = mm => {
          cm() && (Lm = !1, Cm = !1), xm(na.Cb.PointerLock, cm() ? na.qc.Locked : kx(), 0, 0, 0), (0, DQ._)(cm(), null === mm || void 0 === mm ? void 0 : mm.timeStamp)
        };
      return Om(document, "pointerlockchange", ox, {
        passive: !0
      }), Om(document, "pointerlockerror", (() => {
        Lm ||= Cm, Cm = !1, (0, DQ.F)()
      }), {
        passive: !0
      }), Am && Xm.push((0, DQ.H)((() => {
        xm(na.Cb.PointerLock, kx(), 0, 0, 0)
      }))), Px(), xm(document.hasFocus() ? na.Cb.Focus : na.Cb.Blur, 0, 0, 0, 0), ox(), () => {
        for (const mm of Xm.splice(0)) mm()
      }
    }
    var vn = Qm(6751),
      cn = Qm(7577),
      Kn = Qm(39637),
      yn = Qm(43);
    const en = new Map(AO.e.map(((mm, xm) => [mm, xm]))),
      Fn = ["jump", "primary-fire", "alt-fire"],
      bn = ["primary-fire", "alt-fire"];

    function Vn(mm) {
      return `${yn.b}${mm}`
    }
    const Dn = ["forward", "backward", "left", "right", "sprint", "jump"];

    function un(mm) {
      const xm = [];
      for (const Qm of mm) {
        const mm = "string" === typeof Qm ? AO.l[Qm] : void 0;
        "number" === typeof mm && xm.push(mm)
      }
      return xm
    }
    class Pn {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [mm, xm] of Object.entries(AO.h)) this.keys.set(mm, xm);
        this.updateKeySets()
      }
      prevents(mm) {
        return this.preventKeys.has(mm)
      }
      moves(mm) {
        return this.movementKeys.has(mm)
      }
      checks(mm, xm) {
        return (xm ? this.checkedDown : this.checkedUp).has(mm)
      }
      sync(mm, xm) {
        for (const [Qm, am] of this.keys) {
          const Xm = mm(Vn(Qm)),
            Om = Array.isArray(Xm) ? un(Xm) : AO.h[Qm];
          (Om.length !== am.length || Om.some(((mm, xm) => mm !== am[xm]))) && this.bind(Qm, Om, xm)
        }
      }
      bind(mm, xm, Qm) {
        const am = en.get(mm);
        if (void 0 !== am) {
          Qm(na.Cb.Binding, 0, 0, 0, am | na.y.Clear << 8);
          for (const Om of [...xm, ...null !== (Xm = AO.j[mm]) && void 0 !== Xm ? Xm : []]) {
            var Xm;
            Qm(na.Cb.Binding, Om, 0, 0, am | na.y.Add << 8)
          }
          this.keys.set(mm, xm), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const am of AO.n)
          for (const xm of null !== (mm = this.keys.get(AO.e[am])) && void 0 !== mm ? mm : []) {
            var mm;
            this.preventKeys.add(xm)
          }
        this.movementKeys.clear();
        for (const am of Dn)
          for (const mm of null !== (xm = this.keys.get(am)) && void 0 !== xm ? xm : []) {
            var xm;
            this.movementKeys.add(mm)
          }
        for (const [am, Xm] of [
            [this.checkedDown, Fn],
            [this.checkedUp, bn]
          ]) {
          am.clear();
          for (const mm of Xm)
            for (const xm of null !== (Qm = this.keys.get(mm)) && void 0 !== Qm ? Qm : []) {
              var Qm;
              am.add(xm)
            }
        }
      }
    }
    var tn = Qm(8541),
      Jn = Qm(42745);
    const An = "[bloxd-wasm-client]";
    let Zn = null;

    function kn(mm, xm) {
      Zn && xm.writePendingInput() && Zn.push(function(mm, xm) {
        let Qm = "";
        for (const am of xm) Qm += am.toString(16).padStart(2, "0");
        return Qm ? `${mm} ${Qm}` : String(mm)
      }(mm, xm.rings.input.written()))
    }
    const Sn = [];

    function Tn(mm, xm, Qm, am) {
      mm === na.cb.InputAction && am === na.xb && Sn.push(xm.getUint32(Qm, !0))
    }
    var rn = Qm(44610),
      dn = Qm(42224);
    const sn = 6e4,
      Gn = 3e5;
    var fn = Qm(7223);
    var hn = Qm(42338),
      Un = Qm(42283),
      Nn = Qm(42288);
    class wn {
      constructor(mm) {
        this.deps = mm, this.quietSinceMs = null, this.pendingSinceMs = null, this.neededAtMs = performance.now(), this.timer = null, this.stopped = !1
      }
      get resting() {
        return null !== this.timer
      }
      next() {
        if (this.stopped) return;
        const mm = performance.now();
        if (this.needsFrames(mm)) this.quietSinceMs = null;
        else if (this.quietSinceMs ??= mm, mm - this.quietSinceMs >= 3e3) return void this.rest();
        this.deps.requestFrame()
      }
      wake() {
        this.quietSinceMs = null, this.resting && (this.endRest(), this.deps.requestFrame())
      }
      stop() {
        this.stopped = !0, this.endRest()
      }
      rest() {
        this.deps.watchWrites((() => {
          this.wake()
        })), this.beatLater()
      }
      beatLater() {
        const mm = this.deps.queuesLinks() && performance.now() - this.neededAtMs < 6e4;
        this.timer = setTimeout((() => {
          this.beat()
        }), mm ? 100 : 1e3)
      }
      beat() {
        if (!this.deps.hidden()) {
          if (!this.deps.beat()) return void this.stop();
          if (!this.resting) return;
          if (this.needsFrames(performance.now())) return void this.wake()
        }
        this.beatLater()
      }
      endRest() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.deps.watchWrites(null))
      }
      needsFrames(mm) {
        const xm = this.deps.state();
        return null === xm || function(mm) {
          return mm.inGame || mm.leaving || mm.warming || mm.replay || mm.previewsDraw
        }(xm) ? (this.pendingSinceMs = null, this.neededAtMs = mm, !0) : 0 === xm.renderPending ? (this.pendingSinceMs = null, !1) : (this.pendingSinceMs ??= mm, mm - this.pendingSinceMs < 3e4)
      }
    }
    var In = Qm(44618),
      En = Qm(10);

    function Bn(mm, xm) {
      const Qm = En.pb.encode(xm);
      ! function(mm, xm) {
        let Qm = xm >= 0 ? 2 * xm : 2 * -xm - 1;
        for (; Qm >= 128;) mm.push(Qm % 128 | 128), Qm = Math.floor(Qm / 128);
        mm.push(Qm)
      }(mm, Qm.length);
      for (const am of Qm) mm.push(am)
    }
    let pn, Mn, Wn;
    (() => {
      const mm = ["length", 0, "a", 3, 170, 6, 5, 1, 2, 229, 4, 19, null, 46, "u", "resolv", "e", "then", "postCo", "okies", void 0, 60, "b", "Block ", "image "];

      function xm() {}
      "tkhwCd" in xm && function(...xm) {
        Km(xm[mm[0]] = mm[1], xm[mm[11]] = function(...Qm) {
          return Km(Qm[mm[0]] = mm[8], Qm[mm[2]] = [], Qm[mm[3]] = Qm[mm[1]].length, Qm[mm[1]].sort(((mm, xm) => mm - xm)), xm[mm[4]](Qm[mm[2]], [], mm[1], Qm[mm[3]], Qm[mm[1]], Qm[mm[7]])), Qm[mm[2]]
        }, xm[mm[4]] = function(...Qm) {
          if (Km(Qm[mm[0]] = mm[5], Qm[mm[5]] = mm[12]), !(Qm[mm[6]] < mm[1])) {
            if (Qm[mm[6]] === mm[1]) return Qm[mm[1]].push(Qm[mm[7]]);
            for (Qm[mm[9]] = Qm[mm[8]]; Qm[mm[9]] < Qm[mm[3]] && !(Qm[mm[10]][Qm[mm[9]]] > Qm[mm[6]]); Qm[mm[9]]++) Qm[mm[9]] > Qm[mm[8]] && Qm[mm[10]][Qm[mm[9]]] === Qm[mm[10]][Qm[mm[9]] - mm[7]] || Km(Qm[mm[5]] = Array.from(Qm[mm[7]]), Qm[mm[5]].push(Qm[mm[10]][Qm[mm[9]]]), xm[mm[4]](Qm[mm[1]], Qm[mm[5]], Qm[mm[9]] + mm[7], Qm[mm[3]], Qm[mm[10]], Qm[mm[6]] - Qm[mm[10]][Qm[mm[9]]]))
          }
        }, console.log(xm[mm[11]]))
      }();
      const am = (0, En[mm[14]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Xm = (0, En[mm[14]])("QkFCWUxPTg=="),
        Om = (0, En[mm[14]])("QW5kZXNpdGU="),
        nm = (0, En[mm[14]])("U21vb3RoIEdyYW5pdGU="),
        gm = (0, En[mm[14]])("RGlvcml0ZQ=="),
        Ym = async (xm, am, Xm, Om) => {
          const [{
            clientSideServerUrls: nm
          }, {
            HttpPayloadType: gm,
            postJsonWithMetricsCookiesAndCustomResponse: Ym
          }] = await Promise.all([Promise[mm[15] + mm[16]]()[mm[17]]((() => Qm(1485))), Promise[mm[15] + mm[16]]()[mm[17]]((() => Qm(1397)))]), cm = nm.getHttpUrlFromWebSocketUrl(xm.endpoint), Km = xm[mm[18] + mm[19]] === mm[12] ? mm[20] : await xm[mm[18] + mm[19]]();
          await Ym("" + cm + am, Xm, {
            retries: Om
          }, gm.blob, Km)
        };
      pn = async (xm, Qm) => {
        const Xm = function(mm, xm, Qm, am) {
          const Xm = [];
          Bn(Xm, mm), Bn(Xm, xm), Bn(Xm, Qm);
          for (const Om of am) Xm.push(Om);
          return Xm
        }(xm.game, xm.lobby, xm.sessionId, Qm);
        try {
          await Ym(xm, "/persisted/keep-alive", {
            type: "CK",
            data: Xm
          }, mm[3])
        } catch (am) {
          console.warn(am)
        }
      };
      const cm = (...Qm) => (Qm[mm[0]] = mm[8], "QJka6z" in xm && function(...xm) {
        xm[mm[0]] = mm[1]
      }(), Object.getOwnPropertyDescriptor(Qm[mm[1]], Qm[mm[7]]));

      function Km() {
        Km = function() {}
      }
      Mn = (...Qm) => {
        if (Qm[mm[0]] = mm[1], "P2edye" in xm && function(...xm) {
            xm[mm[0]] = mm[1]
          }(), (0, En.H)(), cm(navigator, am) !== mm[20]) {
          function Ym(...xm) {
            xm[mm[0]] = mm[1]
          }
          return "iprxnXz" in xm && Ym(), Om
        }
        if (cm(window, Xm) === mm[20]) {
          function ym(...xm) {
            var Qm;
            Km(xm[mm[0]] = mm[1], Qm = function(...xm) {
              Km(xm[mm[0]] = mm[7], this.capacity = xm[mm[1]], this.length = mm[1], this.map = {}, this.head = mm[12], this.tail = mm[12])
            }, Qm.prototype.get = function(...xm) {
              var Qm;
              return Km(xm[mm[0]] = mm[7], Qm = this.map[xm[mm[1]]]), Qm ? (this.remove(Qm), this.insert(Qm.key, Qm.val), Qm.val) : -mm[7]
            }, Qm.prototype.put = function(...xm) {
              Km(xm[mm[0]] = mm[8], this.map[xm[mm[1]]] ? (this.remove(this.map[xm[mm[1]]]), this.insert(xm[mm[1]], xm[mm[7]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(xm[mm[1]], xm[mm[7]])) : (this.insert(xm[mm[1]], xm[mm[7]]), this.length++))
            }, Qm.prototype.remove = function(...xm) {
              Km(xm[mm[0]] = mm[7], xm[mm[2]] = xm[mm[1]].prev, xm[mm[22]] = xm[mm[1]].next), xm[mm[22]] && (xm[mm[22]].prev = xm[mm[2]]), xm[mm[2]] && (xm[mm[2]].next = xm[mm[22]]), this.head === xm[mm[1]] && (this.head = xm[mm[22]]), this.tail === xm[mm[1]] && (this.tail = xm[mm[2]]), delete this.map[xm[mm[1]].key]
            }, Qm.prototype.insert = function(...xm) {
              Km(xm[mm[0]] = mm[8], xm[mm[2]] = new List(xm[mm[1]], xm[mm[7]]), this.tail ? (this.tail.next = xm[mm[2]], xm[mm[2]].prev = this.tail, this.tail = xm[mm[2]]) : (this.tail = xm[mm[2]], this.head = xm[mm[2]]), this.map[xm[mm[1]]] = xm[mm[2]])
            }, console.log(Qm))
          }
          return "m3OmYT" in xm && ym(), nm
        }
        return gm
      }, Wn = async xm => {
        try {
          const am = Mn(),
            {
              retryTransientHttpFailures: Xm
            } = await Promise[mm[15] + mm[16]]()[mm[17]]((() => Qm(2466)));
          await Xm(mm[23] + mm[24] + "post", (() => Ym(xm, "/images/" + am + ".png", {
            block: am
          }, mm[1])), 8e3)
        } catch (am) {
          console.error(mm[23] + mm[24] + "post failed:", am)
        }
      }
    })();
    var jn = Qm(44534);
    const qn = 1e3 * jn.d.seatReservationSeconds - 3e3;
    class zn {
      constructor(mm) {
        var xm, Qm, am, Xm;
        let Om = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (xm = Om.wallNow) && void 0 !== xm ? xm : Date.now, this.monoNow = null !== (Qm = Om.monoNow) && void 0 !== Qm ? Qm : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (am = Om.sleep) && void 0 !== am ? am : nQ.d, this.follow = new OQ.e(Om.signal);
        const nm = null !== (Xm = Om.fetch) && void 0 !== Xm ? Xm : fetch;
        this.seat = (0, VX.g)(mm.endpoint, mm.roomName, mm.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (mm, xm) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), nm(mm, xm)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((mm => {
          this.follow.unfollow(), this.request = "answered", this.answer = mm, this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      answered() {
        return "rematched" === this.use ? null : this.answer
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(mm) {
        if ("rematched" === this.use) return;
        (0, OQ.u)(mm);
        const xm = "pending" !== this.request,
          Qm = () => {
            this.abort((0, OQ.h)(mm))
          };
        let am;
        null === mm || void 0 === mm || mm.addEventListener("abort", Qm, {
          once: !0
        });
        try {
          am = await this.seat
        } catch (Xm) {
          if ((0, OQ.u)(mm), !xm) throw Xm;
          return void(this.use = "lost")
        } finally {
          null === mm || void 0 === mm || mm.removeEventListener("abort", Qm)
        }
        if ((0, OQ.u)(mm), !(this.ageMs() > qn)) return this.use = "taken", am;
        this.use = "renewed"
      }
      async reserveInstead(mm, xm) {
        try {
          return await mm()
        } catch (Qm) {
          const Xm = this.holdLeftMs();
          if (!(Qm instanceof xx.m) || Qm.code !== am.c.duplicateLobbyNameError.code || 0 === Xm) throw Qm;
          return await this.sleep(Xm + 500, xm), mm()
        }
      }
      release() {
        const {
          request: mm,
          use: xm
        } = this, Qm = this.holdsNoSeat();
        return this.abort(), "taken" === xm || Qm ? null : {
          unused: "unused" === xm ? "abandoned" : xm,
          answered: "answered" === mm,
          xJ: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var mm;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const xm = null !== (mm = this.answeredAt) && void 0 !== mm ? mm : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Qm = Math.max(this.wallNow() - xm.wall, this.monoNow() - xm.mono);
        return Math.max(0, 1e3 * jn.d.seatReservationSeconds - Qm)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(mm) {
        (0, OQ.l)(this.follow.controller, mm)
      }
    }
    var Ln = Qm(41938),
      Cn = Qm(44624);
    const Rn = [0, 1e3, 4e3],
      Hn = Rn.length,
      mg = new Uint8Array(0);
    class xg {
      constructor(mm) {
        if (this.options = mm, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === mm.module) return this.stopped = !0, void mm.fail("no wasm module for the meshing workers");
        mm.loadWorkers().then((mm => {
          if (this.stopped) return;
          const {
            count: xm
          } = mm;
          this.workers = mm;
          for (let Qm = 0; Qm < xm; Qm++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let Qm = 0; Qm < xm; Qm++) this.start(Qm)
        }), (mm => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", mm))
        }))
      }
      take(mm, xm, Qm) {
        const am = this.slots[xm];
        if (mm === na.he.Retire) return void(am && !am.gone && (this.endWorker(xm), am.started = !1, this.giveUp(xm, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Xm = null === am || void 0 === am ? void 0 : am.worker;
        if (!Xm || !am.started) return;
        const Om = Qm.byteLength;
        let nm = null;
        mm === na.he.Mesh && am.heapRetries > 0 && (am.heapRetries--, nm = this.pooled(Om, !0)), nm ??= this.buffer(Om), new Uint8Array(nm, 0, Om).set(Qm), Xm.postMessage({
          type: "job",
          kind: mm,
          bytes: nm,
          len: Om
        }, [nm])
      }
      takeFailedMeshJobs() {
        const mm = this.failedJobs;
        return this.failedJobs = 0, mm
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let mm = 0; mm < this.slots.length; mm++) {
          const xm = this.slots[mm];
          ag(xm), xm.startsWithoutResult = 0, xm.trapsWithoutResult = 0, null !== xm.worker && (this.endWorker(mm), this.tellLost(mm))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let mm = 0; mm < this.slots.length; mm++) this.start(mm)
        }
      }
      stop() {
        this.stopped = !0;
        for (const xm of this.slots) {
          var mm;
          Qg(xm), ag(xm), null === (mm = xm.worker) || void 0 === mm || mm.terminate(), xm.worker = null, xm.started = !1
        }
      }
      start(mm) {
        const xm = this.slots[mm];
        ag(xm);
        const {
          module: Qm
        } = this.options, {
          workers: am
        } = this;
        if (this.stopped || this.resting || xm.gone || null === Qm || null === am) return;
        if (xm.startsWithoutResult >= Hn) return void this.giveUp(mm, `failed to start ${Hn} times in a row`, "no meshing worker would start");
        let Xm;
        xm.startsWithoutResult++;
        try {
          Xm = am.create()
        } catch (Om) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${mm} did not start`, Om), void this.failStart(mm, `it did not start: ${(0,Ln.d)(Om)}`)
        }
        xm.worker = Xm, Xm.onmessage = Qm => {
          let {
            data: am
          } = Qm;
          xm.worker === Xm && this.onReply(mm, am)
        }, Xm.onmessageerror = () => {
          xm.worker === Xm && this.lose(mm, "a reply could not be read")
        }, Xm.onerror = Qm => {
          Qm.preventDefault(), xm.worker === Xm && this.lose(mm, Qm.message || "its script failed")
        };
        try {
          Xm.postMessage({
            type: "start",
            module: Qm,
            maxKeptLightStates: am.maxKeptLightStates
          })
        } catch (Om) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${mm} could not be sent the module`, Om), Xm.terminate(), xm.worker = null, void this.failStart(mm, `it could not be sent the module: ${(0,Ln.d)(Om)}`)
        }
        xm.watch = new Cn.h(Cn.b, (xm => {
          this.lose(mm, (0, Cn.l)(xm), (() => {
            this.options.onStartTimeout(xm)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(mm, xm) {
        const Qm = this.slots[mm];
        switch (xm.type) {
          case "started":
            Qg(Qm), Qm.started = !0, this.options.write(0, na.ee.WorkerStarted, 0, mm, 0, mg);
            break;
          case "lost":
            this.lose(mm, xm.reason);
            break;
          case "memory":
            var am, Xm;
            null === (am = (Xm = this.options).onMemoryStats) || void 0 === am || am.call(Xm, mm, xm.stats);
            break;
          case "result": {
            const am = xm.status === na.Fb.Trapped;
            if (0 !== xm.jobId) {
              if (am) this.countFailedJob(xm.outOfMemory, "light_trap", xm.trap);
              else if (Qm.startsWithoutResult = 0, Qm.trapsWithoutResult = 0, xm.status === na.Fb.Refused) {
                const Qm = function(mm) {
                  if (mm.byteLength < 32) return "(no reason)";
                  const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength),
                    Qm = Math.min(xm.getUint32(28, !0), mm.byteLength - 28 - 4);
                  return (new TextDecoder).decode(mm.subarray(32, 32 + Qm)).slice(0, 200)
                }(new Uint8Array(xm.bytes, 0, xm.len));
                this.countFailedJob(ca.b.test(Qm), "light_refused_input", Qm), this.logRefusal(mm, Qm)
              }
              xm.status === na.Fb.HeapRefused && (Qm.heapRetries = Math.min(Qm.heapRetries + 1, 4), this.logHeapRefusal(mm))
            }
            if (this.options.write(xm.jobId, na.ee.JobResult, xm.status, mm, xm.workerUs, new Uint8Array(xm.bytes, 0, xm.len)), this.recycle(xm.bytes), xm.spare && this.recycle(xm.spare), !am) break;
            if (Qm.startsWithoutResult = 0, 0 === xm.jobId) {
              this.lose(mm, `the tables trapped its wasm: ${xm.trap}`);
              break
            }
            Qm.trapsWithoutResult++;
            const Xm = Qm.trapsWithoutResult > 6;
            Qm.gone ||= Xm, this.lose(mm, `a job trapped its wasm: ${xm.trap}`), Xm && this.giveUp(mm, `trapped ${Qm.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(mm, xm, Qm) {
        if (mm) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(xm) || (this.faultsReported.add(xm), this.options.onLightFault(xm, Qm));
        this.failedJobs++
      }
      logRefusal(mm, xm) {
        var Qm;
        !this.refusals.has(xm) && this.refusals.size >= 16 && (xm = "(other reasons)");
        const am = (null !== (Qm = this.refusals.get(xm)) && void 0 !== Qm ? Qm : 0) + 1;
        this.refusals.set(xm, am), (0, tX.m)(am) && console.warn(`[bloxd-wasm-client] meshing worker ${mm} refused a chunk (${am} so far for this reason): ${xm}`)
      }
      logHeapRefusal(mm) {
        this.heapRefusals++, (0, tX.m)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${mm} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(mm, xm, Qm) {
        const am = this.slots[mm];
        if (ag(am), am.gone = !0, am.goneFor = {
            why: xm,
            failure: Qm
          }, console.warn(`[bloxd-wasm-client] meshing worker ${mm} ${xm}: giving up on it`), this.slots.every((mm => mm.gone))) {
          this.stop();
          const mm = new Set(this.slots.map((mm => {
              var xm;
              return null === (xm = mm.goneFor) || void 0 === xm ? void 0 : xm.failure
            }))),
            xm = this.slots.map(((mm, xm) => {
              var Qm, am;
              return `worker ${xm} ${null!==(Qm=null===(am=mm.goneFor)||void 0===am?void 0:am.why)&&void 0!==Qm?Qm:"went"}`
            })),
            Xm = 1 === mm.size ? Qm : `no meshing worker is left (${xm.join(", ")})`;
          this.options.fail(null === am.lastLoss ? Xm : `${Xm} (last loss: ${am.lastLoss})`)
        }
      }
      lose(mm, xm, Qm) {
        console.warn(`[bloxd-wasm-client] meshing worker ${mm} was lost: ${xm}`), this.endWorker(mm), this.slots[mm].lastLoss = xm, this.stopped || (Qm ? Qm() : this.options.onWorkerLost(xm), this.tellLost(mm), this.restart(mm))
      }
      failStart(mm, xm) {
        this.slots[mm].lastLoss = xm, this.options.onWorkerLost(xm), this.restart(mm)
      }
      restart(mm) {
        const xm = this.slots[mm],
          Qm = xm.startsWithoutResult,
          am = Qm < Rn.length ? Rn[Qm] : 0;
        0 !== am ? xm.restartTimer = setTimeout((() => {
          xm.restartTimer = null, this.start(mm)
        }), am) : this.start(mm)
      }
      endWorker(mm) {
        var xm, Qm, am;
        const Xm = this.slots[mm];
        Qg(Xm), null === (xm = Xm.worker) || void 0 === xm || xm.terminate(), Xm.worker = null, Xm.heapRetries = 0, null === (Qm = (am = this.options).onMemoryGone) || void 0 === Qm || Qm.call(am, mm)
      }
      tellLost(mm) {
        const xm = this.slots[mm];
        xm.started && (xm.started = !1, this.options.write(0, na.ee.WorkerLost, 0, mm, 0, mg))
      }
      buffer(mm) {
        var xm;
        return null !== (xm = this.pooled(mm)) && void 0 !== xm ? xm : new ArrayBuffer(Math.max(16384, mm))
      }
      pooled(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = -1;
        for (let Xm = 0; Xm < this.pool.length; Xm++) {
          const am = this.pool[Xm].byteLength;
          am >= mm && (Qm < 0 || (xm ? am > this.pool[Qm].byteLength : am < this.pool[Qm].byteLength)) && (Qm = Xm)
        }
        if (Qm < 0) return null;
        const am = this.pool[Qm];
        return this.pool[Qm] = this.pool[this.pool.length - 1], this.pool.pop(), am
      }
      recycle(mm) {
        this.pool.length < 4 * this.slots.length && mm.byteLength > 0 && mm.byteLength <= 1048576 && this.pool.push(mm)
      }
    }

    function Qg(mm) {
      var xm;
      null === (xm = mm.watch) || void 0 === xm || xm.cancel(), mm.watch = null
    }

    function ag(mm) {
      null !== mm.restartTimer && (clearTimeout(mm.restartTimer), mm.restartTimer = null)
    }
    var Xg = Qm(42221),
      Og = Qm(42243),
      ng = Qm(44630),
      gg = Qm(44632),
      Yg = (Qm(42279), Qm(41957)),
      vg = Qm(44638),
      cg = Qm(42371);

    function Kg(mm) {
      const xm = new Uint8Array(mm.length >> 2);
      for (let Qm = 0; Qm < xm.length; Qm++) xm[Qm] = mm[4 * Qm + 3];
      return xm
    }
    async function yg(mm) {
      const xm = await (0, vg.i)(mm);
      try {
        const {
          width: mm,
          height: Qm,
          pixels: am
        } = (0, cg.m)(xm);
        return {
          width: mm,
          height: Qm,
          alpha: Kg(am)
        }
      } finally {
        xm.close()
      }
    }
    class eg {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yg;
        this.session = mm, this.sources = xm, this.warn = Qm, this.load = am, this.nextPoll = 0, this.UF = !1, this.warned = new Set
      }
      drain(mm) {
        if (mm < this.nextPoll) return;
        this.nextPoll = mm + 250;
        const xm = this.session.sunShadowWantedTextures();
        if (xm)
          for (let Qm = 0; Qm + 1 < xm.length; Qm += 2) this.hand(xm[Qm], xm[Qm + 1]);
        for (const Qm of this.session.takeSunShadowWarnings()) this.warn(Qm)
      }
      dispose() {
        this.UF = !0
      }
      async hand(mm, xm) {
        var Qm, am, Xm, Om, nm;
        let gm, Ym = null;
        try {
          if (Ym = await this.sources.blockImageUrl(mm), null === Ym) throw new Error(`block image ${mm} has no URL`);
          gm = await this.load(Ym)
        } catch (Km) {
          var cm;
          const xm = null !== (cm = Ym) && void 0 !== cm ? cm : `block image ${mm}`;
          this.warned.has(xm) || (this.warned.add(xm), this.warn(`sun shadow plane texture ${xm} didn't load: its blocks cast no shadow`, Km))
        }
        this.UF || this.session.setSunShadowTexture(mm, xm, null !== (Qm = null === (am = gm) || void 0 === am ? void 0 : am.width) && void 0 !== Qm ? Qm : 0, null !== (Xm = null === (Om = gm) || void 0 === Om ? void 0 : Om.height) && void 0 !== Xm ? Xm : 0, null === (nm = gm) || void 0 === nm ? void 0 : nm.alpha)
      }
    }
    var Fg = Qm(42097),
      bg = Qm(42351),
      Vg = Qm(44700),
      Dg = Qm(44704),
      ug = Qm(42268),
      Pg = Qm(42361),
      tg = Qm(42357),
      Jg = Qm(44718),
      Ag = Qm(42369),
      Zg = Qm(39837),
      kg = Qm(39582),
      og = Qm(2411);
    const Sg = 33177600,
      Tg = 3e4;
    let rg = !1;

    function dg(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Xm = 1,
        type: Om = "image/png",
        quality: nm
      } = am;
      return mm.Fy() ? rg ? Promise.reject(new Error("A screenshot is already being taken")) : (rg = !0, new Promise(((am, gm) => {
        let Ym, cm = 2,
          Km = null;
        const ym = () => {
          var xm;
          rg = !1, null === (xm = Km) || void 0 === xm || xm(), clearTimeout(Ym);
          try {
            mm.restoreSize()
          } catch (Qm) {
            console.error("A screenshot couldn't size the canvas back", Qm)
          }
        };
        Ym = setTimeout((() => {
          ym(), gm(new Error("No frame was drawn to capture"))
        }), Tg);
        try {
          const am = function(mm, xm, Qm) {
            const am = Math.max(1, mm),
              Xm = Math.max(1, xm),
              Om = Math.min(1, Qm / Math.max(am, Xm), Math.sqrt(Sg / (am * Xm)));
            return {
              width: Math.max(1, Math.floor(am * Om)),
              height: Math.max(1, Math.floor(Xm * Om))
            }
          }(xm, Qm, mm.maxTextureSize);
          mm.resize(am.width, am.height, Xm * am.width / Math.max(1, xm))
        } catch (em) {
          return ym(), void gm(em)
        }
        Km = mm.onFrameDrawn((() => {
          if (cm--, cm > 0) return;
          const {
            canvas: xm
          } = mm, Qm = {
            width: xm.width,
            height: xm.height
          };
          try {
            "toBlob" in xm ? xm.toBlob((mm => {
              mm ? am({
                blob: mm,
                ...Qm
              }) : gm(new Error("The canvas gave no image"))
            }), Om, nm) : xm.convertToBlob({
              type: Om,
              quality: nm
            }).then((mm => {
              am({
                blob: mm,
                ...Qm
              })
            }), gm)
          } catch (em) {
            gm(em)
          } finally {
            ym()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const sg = 8192,
      Gg = new Set;
    const fg = new Set([...kg.b, "sceneDownload"]);

    function hg(mm) {
      return {
        tools: fg,
        async downloadScene(xm, Qm) {
          let {
            width: am,
            height: Xm,
            colouring: Om
          } = Qm;
          "screenshot" === xm && null === Om ? await async function(mm, xm, Qm) {
            try {
              const am = await dg(mm, xm, Qm);
              (0, og.e)(am.blob, `bloxd-screenshot-${am.width}x${am.height}-${Date.now()}.png`)
            } catch (am) {
              console.error("Error taking screenshot:", am)
            }
          }(mm, am, Xm): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (xm, Qm, am) => dg(mm, xm, Qm, am),
        snapshotNextFrame: () => function(mm) {
          return mm.Fy() ? new Promise(((xm, Qm) => {
            let am;
            const Xm = mm.onFrameDrawn((() => {
              Xm(), clearTimeout(am), createImageBitmap(mm.canvas).then(xm, Qm)
            }));
            am = setTimeout((() => {
              Xm(), Qm(new Error("No frame was drawn to take"))
            }), Tg)
          })) : Promise.reject(new Error("No game is drawing"))
        }(mm)
      }
    }
    var Ug = Qm(44721),
      Ng = Qm(42129),
      wg = Qm(44511);
    const Ig = [1e3, 4e3],
      Eg = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    var Bg = Qm(42386),
      pg = Qm(785),
      lg = Qm(875);

    function Mg() {
      const mm = (0, pg.u)();
      if (void 0 === mm) return "untried";
      const xm = (0, lg.c)(mm);
      return "no_webgl" === xm ? "none" : "none" === xm ? "gpu" : "cpu"
    }
    var ig = Qm(42198),
      Wg = Qm(941),
      jg = Qm(7452),
      qg = Qm(3256);

    function zg() {
      const mm = (0, jg.d)(Date.now()),
        xm = (0, qg.x)();
      return `${null===mm?"none":`${mm}d`}:${null===xm?"none":(0,Wg.H)(xm)}`
    }
    var Lg = Qm(44723);
    const Cg = new Uint8Array(0);
    let Rg = null;

    function Hg(mm) {
      return {
        aux: na.jc.AdStart | (mm ? na.jc.PreventMovement : 0),
        payload: Cg
      }
    }
    var mY = Qm(44729),
      xY = Qm(954),
      QY = Qm(6936);
    class aY {
      constructor(mm, xm) {
        this.joinEndpoint = mm, this.loadJoin = xm, this.base = void 0, this.current = void 0, this.oF = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = mm, this.current = mm
      }
      get endpoint() {
        return this.current
      }
      async next(mm) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: xm,
          aliasUnanswered: Qm
        } = this;
        this.aliasUnanswered = !1;
        const am = !Qm && null === this.switchedAt && null !== xm ? await this.firstToAnswer(xm, mm) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = am.endpoint, am
      }
      onDropped(mm) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: mm,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (mm => {
          let {
            reconnectBothWays: xm
          } = mm;
          xm.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(mm) {
        const {
          drop: xm
        } = this;
        if (null === xm) return;
        this.drop = null;
        const Qm = "lost" === mm ? "drop_lost" : "left" === mm ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(xm, Qm)
      }
      onSeatTaken(mm) {
        null === this.switchedAt && (this.current = mm)
      }
      onAttemptFailed(mm, xm) {
        mm !== this.base && xm instanceof VX.c && !xm.fromMatchmaker && (xm.final = !1)
      }
      onHeard(mm) {
        if (this.askAgainFor = null, !(mm <= 1e4) && (this.unproven = null, !this.oF && (this.oF = !0, null !== this.switchedAt))) {
          const mm = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (xm => {
            let {
              gameServerRoute: Qm
            } = xm;
            Qm.afterCarried(mm)
          }))
        }
      }
      onSilent(mm) {
        if (this.oF || !mm.sawSilence()) return;
        const {
          heardForMs: xm
        } = mm;
        this.choice = this.choose(xm).then((mm => {
          this.askAgainFor = "unanswered" === mm ? xm : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(mm, xm) {
        const Qm = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: mm.asked,
          maybeSlow: mm.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", mm.aliasFailures++, Qm;
        if (mm.aliasFailures >= 3) return Qm;
        let am = null;
        "own" === this.unproven ? am = {
          way: "cf",
          by: "preference"
        } : mm.silent || 0 !== mm.attempts || (am = {
          way: this.way,
          by: "headStart"
        }), mm.attempts++;
        const Xm = await this.withJoin("ask both ways", (mm => {
          let {
            reconnectBothWays: Qm
          } = mm;
          return Qm.firstToAnswer(this.joinEndpoint, am, xm)
        }));
        return (0, OQ.u)(xm), void 0 === Xm || "off" === Xm ? Qm : (mm.asked = !0, "unanswered" === Xm ? (mm.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = Xm.way, Xm.ownFailed.then((xm => {
          mm.ownUnanswered ||= xm, "cf" === Xm.way && xm && !mm.reportedCfOnly && (mm.reportedCfOnly = !0, this.reportDrop(mm, "drop_cf_only"))
        })), {
          endpoint: Xm.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === Xm.way && mm.ownUnanswered
        }))
      }
      reportDrop(mm, xm) {
        const Qm = performance.now() - mm.at;
        this.withJoin("report the drop", (mm => {
          let {
            reconnectBothWays: am
          } = mm;
          am.report(this.joinEndpoint, xm, Qm)
        }))
      }
      choose(mm) {
        return this.withJoin("check the route", (async xm => {
          let {
            gameServerRoute: Qm
          } = xm;
          const am = await Qm.afterEarlySilence(this.current, mm);
          return this.aliasUnanswered = "unanswered" === am, null !== am && "unanswered" !== am && (console.warn(`[bloxd-wasm-client] silent ${Math.round(mm)} ms after its first word: reconnecting through ${am}`), this.base = am, this.current = am, this.switchedAt = performance.now()), am
        }))
      }
      async withJoin(mm, xm) {
        try {
          return await xm(await this.loadJoin())
        } catch (Qm) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${mm}`, Qm)
        }
      }
    }
    var XY = Qm(6654);
    class OY {
      constructor(mm) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / mm
      }
      skips(mm, xm) {
        const Qm = mm - this.lastSeenMs;
        if (this.lastSeenMs = mm, !xm) return this.dueMs = -1 / 0, !1;
        const am = Qm > 0 && Qm <= 50 ? Qm / 2 : 0;
        return mm < this.dueMs - am || (this.dueMs = mm - this.dueMs > this.intervalMs ? mm + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const nY = "__bloxdSceneCapture";
    var gY = Qm(44668),
      YY = Qm(6485),
      vY = Qm(6520),
      cY = Qm(6444);
    const KY = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      yY = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var eY = Qm(1977);
    const FY = 6e4;

    function bY(mm, xm) {
      return null !== (0, gQ.d)() || "android" === (0, sX.getOperatingSystem)() && "mali_bifrost" === (0, Wg.y)() ? new VY(mm, xm) : null
    }
    class VY {
      constructor(mm, xm) {
        this.deps = mm, this.viewAtMs = xm, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, eY.b)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = xm, this.readDistance(), mm.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(mm) {
        if (this.over || mm - this.polledAtMs < 250) return this.over;
        mm - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = mm;
        const xm = mm - this.viewAtMs,
          Qm = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(Qm && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, xm)), Qm && "mesh10_cut" === this.meshed && xm >= 1e4 && (this.meshed = function(mm) {
          if (mm < 50) return "mesh10_0_49";
          if (mm < 100) return "mesh10_50_99";
          if (mm < 200) return "mesh10_100_199";
          return mm < 400 ? "mesh10_200_399" : "mesh10_400_up"
        }(this.counts.jobsDone)), null !== this.filledMs && xm >= 1e4 ? this.end("fill_done", this.filledMs) : xm >= FY && this.end("fill_60s", FY), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(mm, xm) {
        mm ? (this.quietSinceMs ??= xm, xm - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var mm;
        this.distance = null !== (mm = this.deps.renderDistance()) && void 0 !== mm ? mm : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [mm, xm, Qm] = this.from;
          this.moved = Math.hypot(this.at[0] - mm, this.at[1] - xm, this.at[2] - Qm) >= 16
        }
      }
      cut(mm) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(mm, Math.min(performance.now() - this.viewAtMs, FY))
      }
      end(mm, xm) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, Vm.W)({
          milestone: "view_filled",
          ms: xm,
          value: `${mm}:${this.moved?"fill_moved":"fill_stayed"}:${DY(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function DY(mm) {
      return null === mm ? "dist_unknown" : mm <= 1 ? "dist_1" : mm <= 2 ? "dist_2" : mm <= 4 ? "dist_3_4" : "dist_5_up"
    }
    var uY = Qm(44734);
    class PY {
      constructor(mm) {
        var xm, Qm;
        this.host = mm, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((mm => {
          this.landRequest = mm
        })), this.follow = mm => {
          let xm = mm;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const mm = null === this.requested && null !== xm;
            var Qm;
            mm && (null === (Qm = xm) || void 0 === Qm || Qm(null));
            const am = await this.landing;
            var Xm;
            null === am && mm || (null === (Xm = xm) || void 0 === Xm || Xm(am))
          })), () => {
            xm = null
          }
        }, this.startRead = (Qm = mm.store, Qm.keys().then((mm => ({
          own: mm.includes(SX.b),
          oneShot: mm.includes(SX.d)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((mm => {
          let {
            own: xm,
            oneShot: Qm
          } = mm;
          this.oneShotStored = Qm, (xm || Qm) && this.request()
        })), this.channel = (null !== (xm = mm.openChannel) && void 0 !== xm ? xm : SX.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var mm;
        if (null !== this.requested) return this.requested;
        null === (mm = this.channel) || void 0 === mm || mm.close(), this.channel = null;
        const xm = this.oneShotStored;
        return this.requested = function(mm, xm, Qm) {
          return new Promise((xm => {
            xm(mm())
          })).catch((mm => (null !== xm && (0, SX.m)(xm), Qm(mm), null)))
        }((() => this.host.load(xm).then((mm => (mm.setGamePackConfirm(this.confirm), this.landed = mm, mm)))), xm ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var mm;
          return null !== (mm = this.requested) && void 0 !== mm ? mm : null
        }))
      }
      setGamePackConfirm(mm) {
        var xm;
        this.confirm = mm, null === (xm = this.landed) || void 0 === xm || xm.setGamePackConfirm(mm)
      }
    }
    var tY = Qm(41993),
      JY = Qm(42219);
    var AY = Qm(7621),
      ZY = Qm(42488),
      kY = Qm(8254),
      oY = Qm(13624);
    const SY = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function TY(mm) {
      return Math.round(mm / 100) / 10
    }

    function rY(mm) {
      return mm === ga.nc.Waiting ? 3e4 : 5e3
    }
    class dY {
      constructor(mm, xm) {
        this.line = mm, this.maxLines = xm, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(mm) {
        this.lines < this.maxLines && (this.lines++, this.line(mm))
      }
      jobSent(mm, xm, Qm) {
        if (this.lastJobs.delete(mm), this.lastJobs.set(mm, {
            jobId: xm,
            sentAt: Qm,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const am of this.lastJobs.keys())
            if (!this.staleChunks.has(am)) {
              this.lastJobs.delete(am);
              break
            }
      }
      emptied(mm, xm) {
        const Qm = this.staleChunks.get(mm);
        void 0 !== Qm && (Qm.emptiedAt = xm)
      }
      jobBack(mm, xm, Qm) {
        const am = this.lastJobs.get(mm);
        (null === am || void 0 === am ? void 0 : am.jobId) === xm && (am.receivedAt = Qm)
      }
      jobEnded(mm, xm, Qm, am) {
        const Xm = this.lastJobs.get(mm);
        (null === Xm || void 0 === Xm ? void 0 : Xm.jobId) === xm && (Xm.end = Qm, Xm.endedAt = am)
      }
      stale(mm, xm, Qm, am, Xm) {
        this.staleSeen++;
        const Om = this.staleChunks.get(mm);
        if (void 0 !== Om && Om.version === xm) return Om.shown = Qm, Om.flags = am, Om.audit = this.audits, void(Om.leftAt = 0);
        void 0 === Om && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(mm, {
          version: xm,
          shown: Qm,
          flags: am,
          since: Xm,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(mm, xm, Qm, am) {
        this.lastAudit = {
          checked: mm,
          stale: xm,
          due: Qm
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Xm = this.staleSeen === xm && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Om = 0;
        for (const [nm, gm] of this.staleChunks) gm.audit === this.audits ? gm.reported || am - gm.since < rY(gm.flags) || Om >= 5 || (Om++, gm.reported = !0, this.staleLine(this.foundLine(nm, gm, am))) : Xm && this.left(nm, gm, am);
        this.audits++
      }
      left(mm, xm, Qm) {
        if (!xm.reported) return void this.staleChunks.delete(mm);
        const am = this.lastJobs.get(mm);
        return "shown" === (null === am || void 0 === am ? void 0 : am.end) && am.endedAt >= xm.since ? (this.staleChunks.delete(mm), void this.staleLine(`stale mesh (${mm}) fixed after ${TY(Qm-xm.since)} s: job ${am.jobId} shown`)) : xm.emptiedAt > 0 ? (this.staleChunks.delete(mm), void this.staleLine(`stale mesh (${mm}) fixed after ${TY(Qm-xm.since)} s: its old mesh went (all air)`)) : (0 === xm.leftAt && (xm.leftAt = Qm), void(Qm - xm.leftAt >= 1e4 && (this.staleChunks.delete(mm), this.staleLine(`stale mesh (${mm}) no longer audited for ${TY(Qm-xm.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${TY(Qm-xm.since)} s ago`))))
      }
      makeRoom() {
        let mm = null,
          xm = 1 / 0;
        for (const [Qm, am] of this.staleChunks) {
          if (am.audit === this.audits) continue;
          const Xm = am.audit + (am.reported ? 30 : 0);
          Xm < xm && (mm = Qm, xm = Xm)
        }
        return null !== mm && (this.staleChunks.delete(mm), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(mm) {
        const xm = this.lastAudit;
        if (null === xm) return "";
        let Qm = 0;
        for (const Xm of this.staleChunks.values()) !Xm.reported && mm - Xm.since >= rY(Xm.flags) && Qm++;
        const am = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${xm.stale} stale, ${xm.due} due of ${xm.checked} chunks${Qm>0?`, ${Qm} stale unlisted`:""}${am}`
      }
      foundLine(mm, xm, Qm) {
        const am = Object.keys(SY).filter((mm => 0 !== (xm.flags & ga.nc[mm]))).map((mm => `, ${SY[mm]}`)),
          Xm = xm.shown < 0 ? "no mesh on screen" : `mesh on screen v${xm.shown}`,
          Om = this.lastJobs.get(mm),
          nm = mm => `${TY(Qm-mm)} s ago`,
          gm = void 0 === Om ? "no job seen" : `last job ${Om.jobId} sent ${nm(Om.sentAt)}` + (Om.receivedAt > 0 ? `, back ${nm(Om.receivedAt)}` : ", not back") + (null !== Om.end ? `, ${Om.end} ${nm(Om.endedAt)}` : "");
        return `stale mesh (${mm}) for ${TY(Qm-xm.since)} s: voxels v${xm.version}, ${Xm}${am.join("")} | ${gm}`
      }
    }
    const sY = 20,
      GY = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let fY = 0;

    function hY(mm) {
      return [...mm].sort(((mm, xm) => mm - xm))
    }
    const UY = [];
    class NY {
      constructor() {
        this.remote = (0, SO.q)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new dY((mm => {
          this.line(mm)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(mm, xm) {
        var Qm;
        const am = null !== (Qm = this.pending.get(mm)) && void 0 !== Qm ? Qm : [];
        am.push({
          editAt: xm,
          meshJobId: 0
        }), this.pending.set(mm, am)
      }
      frame(mm) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, mm - this.lastFrameAt)), this.lastFrameAt = mm, this.frames++, mm - this.windowStart >= this.summaryMs && this.summarise(mm)
      }
      sent(mm, xm, Qm, am, Xm, Om, nm) {
        this.jobs.set(xm, {
          key: mm,
          sentAt: nm,
          receivedAt: 0,
          ahead: Qm,
          inFlight: am,
          capacity: Xm,
          jobMs: 0
        }), this.staleMeshes.jobSent(mm, xm, nm), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Qm), this.maxCapacity = Math.max(this.maxCapacity, Xm);
        for (const Ym of null !== (gm = this.pending.get(mm)) && void 0 !== gm ? gm : []) {
          var gm;
          Om.includes(Ym.meshJobId) || (Ym.meshJobId = xm)
        }
      }
      received(mm, xm, Qm) {
        const am = this.jobs.get(mm);
        void 0 !== am && (this.roundTrips.push(Qm - am.sentAt), am.receivedAt = Qm, am.jobMs = xm, this.staleMeshes.jobBack(am.key, mm, Qm))
      }
      failed(mm, xm) {
        const Qm = this.jobs.get(mm);
        void 0 !== Qm && this.staleMeshes.jobEnded(Qm.key, mm, "failed", xm), this.jobs.delete(mm)
      }
      reassign(mm, xm, Qm, am) {
        this.staleMeshes.jobEnded(mm, xm, "replaced", am), this.jobs.delete(xm);
        for (const Om of null !== (Xm = this.pending.get(mm)) && void 0 !== Xm ? Xm : []) {
          var Xm;
          Om.meshJobId === xm && (Om.meshJobId = Qm)
        }
      }
      applied(mm, xm, Qm) {
        this.staleMeshes.jobEnded(mm, xm, "shown", Qm);
        const am = this.jobs.get(xm);
        this.jobs.delete(xm), void 0 !== am && this.show(mm, am, Qm, (mm => mm.meshJobId === xm))
      }
      emptied(mm, xm, Qm) {
        if (this.staleMeshes.emptied(mm, Qm), !xm) return;
        const am = {
          key: mm,
          sentAt: Qm,
          receivedAt: Qm,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(mm, am, Qm, (() => !0))
      }
      stale(mm, xm, Qm, am, Xm) {
        this.staleMeshes.stale(mm, xm, Qm, am, Xm)
      }
      audited(mm, xm, Qm, am) {
        this.staleMeshes.audited(mm, xm, Qm, am)
      }
      recordsLost(mm) {
        this.staleMeshes.recordsLost(), this.line(`${mm} core records lost to a full log`)
      }
      line(mm) {
        if (this.remote) {
          if (200 === fY && (fY++, (0, SO.j)("remesh", "line cap (200) reached: no more remesh lines this page")), fY > 200) return;
          fY++
        }(0, SO.j)("remesh", mm)
      }
      show(mm, xm, Qm, am) {
        const Xm = this.pending.get(mm);
        if (!Xm) return;
        const Om = Xm.filter((Xm => !am(Xm) || (this.record(mm, Xm.editAt, xm, Qm), !1)));
        Om.length > 0 ? this.pending.set(mm, Om) : this.pending.delete(mm)
      }
      report(mm) {
        this.reported += mm, this === wY && this.reported >= sY && null !== IY && (IY(), IY = null)
      }
      record(mm, xm, Qm, am) {
        const Xm = {
          totalMs: am - xm,
          slotMs: Qm.sentAt - xm,
          workerMs: Qm.receivedAt - Qm.sentAt,
          applyMs: am - Qm.receivedAt,
          ahead: Qm.ahead,
          inFlight: Qm.inFlight,
          capacity: Qm.capacity,
          jobMs: Qm.jobMs
        };
        if (this.edits[this.nextEdit] = Xm, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Xm.totalMs), this.report(1), Xm.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Om = mm => Math.round(mm);
        this.line(`slow edit (${mm}) shown in ${Om(Xm.totalMs)} ms: slot ${Om(Xm.slotMs)}, worker ${Om(Xm.workerMs)} (${Xm.ahead} ahead, ${Xm.inFlight}/${Xm.capacity} in flight; job ${Om(Xm.jobMs)}), apply ${Om(Xm.applyMs)}`)
      }
      summarise(mm) {
        const xm = (mm - this.windowStart) / 1e3;
        for (const [Qm, am] of this.pending) {
          const xm = am.filter((xm => mm - xm.editAt <= 1e4));
          this.gaveUp += am.length - xm.length, this.report(am.length - xm.length), xm.length > 0 ? this.pending.set(Qm, xm) : this.pending.delete(Qm)
        }
        for (const [Qm, am] of this.jobs) mm - am.sentAt > (am.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Qm);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Qm = hY(this.roundTrips),
            am = hY(this.windowEdits),
            Xm = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/xm)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,oY.g)(Qm,.5))} max ${Math.round((0,oY.g)(Qm,1))} ms | ${am.length} edits shown, p50 ${Math.round((0,oY.g)(am,.5))} max ${Math.round((0,oY.g)(am,1))} ms${Xm>0?`, ${Xm} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(mm)}`)
        }
        this.windowStart = mm, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const mm = GY.map((mm => {
          const xm = hY(this.edits.map((xm => xm[mm])));
          return `${mm}: p50 ${Math.round((0,oY.g)(xm,.5))} p90 ${Math.round((0,oY.g)(xm,.9))} max ${Math.round((0,oY.g)(xm,1))}`
        }));
        return [`${this.edits.length} edits`, ...mm].join("\n")
      }
      dump() {
        const mm = this.edits.map((mm => GY.map((xm => Math.round(10 * mm[xm]) / 10)).join(",")));
        return [this.stats(), GY.join(","), ...mm].join("\n")
      }
    }
    let wY = null,
      IY = null,
      EY = !1;

    function BY() {
      return new Promise((mm => {
        null !== wY && wY.reported >= sY ? mm() : IY = mm
      }))
    }
    const pY = ga.Lb + 1,
      lY = 4096 * pY;
    class MY {
      constructor(mm, xm) {
        this.log = mm, this.take = xm, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(mm, xm) {
        const Qm = this.take();
        for (let Xm = ga.Hb; Xm + ga.Lb <= Qm.length; Xm += ga.Lb) this.hold(Qm, Xm, mm);
        if (Qm.length >= ga.Hb && Qm[0] > 0) {
          const xm = new Array(ga.Lb).fill(0);
          xm[0] = -1, xm[4] = Qm[0], this.hold(xm, 0, mm)
        }
        const am = this.held;
        if (xm || !(am.length < lY)) {
          for (let xm = 0; xm < am.length; xm += pY) this.feed(xm, mm);
          am.length = 0, xm && this.log.frame(mm)
        }
      }
      hold(mm, xm, Qm) {
        for (let am = xm; am < xm + ga.Lb; am++) this.held.push(mm[am]);
        this.held.push(Qm)
      }
      feed(mm, xm) {
        var Qm;
        const am = this.held,
          Xm = (Om = am[mm + 1], nm = am[mm + 2], gm = am[mm + 3], `${Om},${nm},${gm}`);
        var Om, nm, gm;
        const Ym = am[mm + 4],
          cm = am[mm + ga.Lb],
          [Km, ym, em] = [am[mm + 5], am[mm + 5 + 1], am[mm + 5 + 2]];
        switch (am[mm]) {
          case ga.mc.Edit:
            this.log.edit(Xm, cm);
            break;
          case ga.mc.Sent:
            this.latest.set(Xm, Ym), this.log.sent(Xm, Ym, Km, ym, em, null !== (Qm = this.unshown.get(Xm)) && void 0 !== Qm ? Qm : UY, cm);
            break;
          case ga.mc.Done: {
            this.log.received(Ym, Km / 1e3, cm);
            const mm = this.unshown.get(Xm);
            void 0 === mm ? this.unshown.set(Xm, [Ym]) : mm.push(Ym);
            break
          }
          case ga.mc.Failed: {
            const mm = this.latest.get(Xm);
            void 0 !== mm && mm !== Ym ? this.log.reassign(Xm, Ym, mm, cm) : this.log.failed(Ym, cm), this.ended(Xm, Ym);
            break
          }
          case ga.mc.Shown:
            this.log.applied(Xm, Ym, xm), this.ended(Xm, Ym);
            break;
          case ga.mc.Replaced:
            this.log.reassign(Xm, Ym, Km, cm), this.ended(Xm, Ym);
            break;
          case ga.mc.Emptied: {
            const mm = 1 === Km;
            this.log.emptied(Xm, mm, xm);
            break
          }
          case -1:
            this.log.recordsLost(Ym);
            break;
          case ga.mc.Stale:
            this.log.stale(Xm, Km, ym, em, cm);
            break;
          case ga.mc.Audit:
            this.log.audited(Km, ym, em, cm);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${am[mm]}`)
        }
      }
      ended(mm, xm) {
        this.latest.get(mm) === xm && this.latest.delete(mm);
        const Qm = this.unshown.get(mm);
        if (void 0 === Qm) return;
        const am = Qm.indexOf(xm);
        am >= 0 && Qm.splice(am, 1), 0 === Qm.length && this.unshown.delete(mm)
      }
    }
    let iY = null;

    function WY(mm) {
      iY = new MY(function() {
        const mm = new NY;
        return wY = mm, (0, SO.q)() || ((0, SO.h)("remesh", (() => mm.dump())), (0, SO.e)("remeshStats", (() => {
          console.log(mm.stats())
        })), EY || (EY = !0, (0, kY.e)((xm => {
          mm.line(xm)
        }), BY))), mm
      }(), mm)
    }
    var jY = Qm(6548);
    class qY {
      constructor(mm, xm) {
        this.takeRows = mm, this.askedAtMs = xm, this.asks = 0
      }
      frame(mm) {
        if (mm - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = mm, this.asks++;
        const xm = zY(this.takeRows);
        return xm.length > 0 && (0, Vm._)({
          rows: xm,
          atView: !1
        }), xm.length > 0 || 15 === this.asks
      }
    }

    function zY(mm) {
      return mm().map((mm => {
        const [xm, Qm] = mm.split(" ");
        return {
          value: "held_n" === xm || "held_none" === xm ? `${xm}:${(0,jY.j)()}` : xm,
          amount: Number(Qm)
        }
      }))
    }
    var LY = Qm(6905);
    const CY = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      RY = new Set(["creativeFlat", "skyGrid"]);
    var HY = Qm(6557);
    const mv = "its script failed",
      xv = "the block and item tables did not load",
      Qv = new Uint8Array(0);
    class av {
      constructor(mm) {
        this.options = mm, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === mm.module || mm.traps.count > 3 ? this.giveUp() : mm.write(0, na.ee.WorldgenStarted, 0, 0, Qv)
      }
      take(mm, xm) {
        if (!this.gone && !this.coreWaits)
          if (mm === na.he.WorldgenSeed) {
            const mm = 0 === xm.byteLength ? null : this.options.decodeSettings(xm);
            null === mm ? this.release() : function(mm, xm) {
              if ((null === mm || void 0 === mm ? void 0 : mm.byteLength) !== xm.byteLength) return !1;
              for (let Qm = 0; Qm < mm.byteLength; Qm++)
                if (mm[Qm] !== xm[Qm]) return !1;
              return !0
            }(this.seed, xm) || (this.seed = xm.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: mm
            }, []), null !== mm ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (mm === na.he.Generate) {
          var Qm;
          const mm = new DataView(xm.buffer, xm.byteOffset, na.ae),
            am = null !== (Qm = this.pool.pop()) && void 0 !== Qm ? Qm : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: mm.getUint32(0, !0),
            x: mm.getInt32(4, !0),
            y: mm.getInt32(8, !0),
            z: mm.getInt32(12, !0),
            bytes: am
          }, [am])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, na.ee.WorldgenStarted, 0, 0, Qv)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var mm;
        if (this.coreWaits) return null;
        return (null !== (mm = this.held) && void 0 !== mm ? mm : []).filter((mm => {
          let {
            message: xm
          } = mm;
          return "generate" === xm.type
        })).length + this.unanswered
      }
      stop() {
        var mm;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (mm = this.worker) || void 0 === mm || mm.terminate(), this.worker = null, this.unanswered = 0
      }
      post(mm, xm) {
        null !== this.held ? this.held.push({
          message: mm,
          transfer: xm
        }) : null !== this.worker && this.postTo(this.worker, mm, xm)
      }
      postTo(mm, xm, Qm) {
        mm.postMessage(xm, Qm), "generate" === xm.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var mm, xm, Qm;
        this.endWatch(), null === (mm = this.worker) || void 0 === mm || mm.terminate(), this.worker = null, this.unanswered = 0, null === (xm = (Qm = this.options).onMemoryGone) || void 0 === xm || xm.call(Qm)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((mm => {
          this.createWorker = mm, this.wanted && this.start()
        }), (mm => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(mm))
        })))
      }
      start() {
        const {
          module: mm
        } = this.options, xm = this.createWorker;
        if (this.gone || null === mm || null === xm) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Qm;
        this.startsWithoutResult++;
        try {
          Qm = xm()
        } catch (Xm) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Xm), this.lastLoss = `it did not start (${String(Xm)})`, void this.start()
        }
        this.worker = Qm, Qm.onmessage = mm => {
          let {
            data: xm
          } = mm;
          this.worker === Qm && this.onReply(Qm, xm)
        }, Qm.onerror = mm => {
          mm.preventDefault(), this.worker === Qm && this.lose(mm.message || mv)
        };
        try {
          Qm.postMessage({
            type: "start",
            module: mm,
            vy: am.g.vy
          })
        } catch (Xm) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Xm), this.lastLoss = `it could not be sent the module (${String(Xm)})`, Qm.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Cn.h(Cn.e, (mm => {
          this.lose((0, Cn.l)(mm), (() => {
            this.options.onStartTimeout(mm)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(mm, xm) {
        switch (xm.type) {
          case "started": {
            this.endWatch();
            const xm = this.held;
            if (null === xm) {
              this.coreWaits = !1, this.options.write(0, na.ee.WorldgenStarted, 0, 0, Qv);
              break
            }
            this.held = null;
            for (const {
                message: Qm,
                transfer: am
              }
              of xm) this.postTo(mm, Qm, am);
            break
          }
          case "lost":
            xm.trap ? this.trapped(xm.trap) : this.lose(xm.reason);
            break;
          case "memory":
            var Qm, am;
            null === (Qm = (am = this.options).onMemoryStats) || void 0 === Qm || Qm.call(am, xm.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, xm.status === na.Fb.Trapped) {
              this.recycle(xm.bytes), this.trapped(xm.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(xm.ticket, na.ee.WorldgenResult, xm.status, xm.workerUs, new Uint8Array(xm.bytes, 0, xm.len)), this.recycle(xm.bytes), xm.spare && this.recycle(xm.spare)
        }
      }
      trapped(mm) {
        const xm = ++this.options.traps.count;
        this.startsWithoutResult = 0, xm <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(mm, xm, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${xm} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(mm, xm, !1))
      }
      lose(mm, xm) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${mm}`), this.lastLoss = mm, this.endWorker(), this.gone || (xm ? xm() : this.options.onWorkerLost(mm, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, na.ee.WorldgenLost, na.ke.Lost, 0, Qv), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, na.ee.WorldgenLost, na.ke.Gone, 0, Qv)
      }
      endWatch() {
        var mm;
        null === (mm = this.watch) || void 0 === mm || mm.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: mm
            }
            of this.held) "generate" === mm.type && this.recycle(mm.bytes);
          this.held.length = 0
        }
      }
      recycle(mm) {
        this.pool.length < 16 && mm.byteLength > 0 && mm.byteLength <= 16384 && this.pool.push(mm)
      }
    }

    function Xv(mm) {
      return "string" !== typeof mm || 2 !== mm.length && ":" !== mm[2] ? null : mm[0] + mm[1]
    }
    const Ov = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function nv(mm) {
      if (function(mm) {
          for (let xm = 0; xm < Ov.length; xm++)
            if (mm === Ov[xm]) return !0;
          return !1
        }(mm)) return !1;
      const xm = Xv(mm);
      return "op" === xm || "ep" === xm || "wi" === xm || "pp" === xm || "fp:call" === mm || "fp:t" === mm
    }

    function gv(mm) {
      if ("string" !== typeof mm) return !1;
      return "o" === mm[0] && "p" === mm[1] && (2 === mm.length || ":" === mm[2]) || "fp:call" === mm || "2" === mm || "t" === mm || "a" === mm
    }

    function Yv(mm) {
      let xm = mm.length - 1;
      for (let Qm = 0; Qm < 2; Qm++) {
        const Qm = xm;
        for (; xm >= 0 && mm[xm] >= "0" && mm[xm] <= "9";) xm--;
        if (xm < 0 || xm === Qm || ":" !== mm[xm]) return -1;
        xm--
      }
      return xm + 1
    }

    function vv(mm) {
      return "unknown" === mm || Yv(mm) >= 0
    }

    function cv(mm, xm) {
      return mm[xm] >= "\ud800" && mm[xm] <= "\udbff" && xm + 1 < mm.length && mm[xm + 1] >= "\udc00" && mm[xm + 1] <= "\udfff" ? 2 : 1
    }

    function Kv(mm, xm, Qm) {
      return 2 === Qm ? 4 : mm[xm] <= "\x7f" ? 1 : mm[xm] <= "\u07ff" ? 2 : 3
    }

    function yv(mm, xm, Qm) {
      let am = 0;
      for (; am < xm;) {
        const xm = cv(mm, am),
          Xm = Kv(mm, am, xm);
        if (Xm > Qm) break;
        Qm -= Xm, am += xm
      }
      return am
    }

    function ev(mm, xm) {
      let Qm = xm + 8;
      if (xm < mm.length && "-" === mm[xm]) Qm = xm + 1;
      else
        for (let am = xm; am < Qm; am++)
          if (am >= mm.length || !(mm[am] >= "0" && mm[am] <= "9" || mm[am] >= "a" && mm[am] <= "f")) return -1;
      return Qm < mm.length && " " === mm[Qm] ? Qm + 1 : -1
    }

    function Fv(mm, xm) {
      const Qm = ev(mm, xm),
        am = Qm < 0 ? -1 : ev(mm, Qm);
      return am < 0 ? null : {
        script: Qm,
        where: am
      }
    }

    function bv(mm) {
      let xm = "so:";
      const Qm = yv(mm, mm.length, 62 - xm.length);
      for (let am = 0; am < Qm; am++) xm += mm[am];
      return xm
    }
    const Vv = "BABYLON ",
      Dv = "DECODE ",
      uv = "BABYLON@ ",
      Pv = "BABYLON~ ",
      tv = "BABYLON~@ ",
      Jv = "BABYLON+ ";
    const Av = ["1", "2+", "10+", "100+", "1000+"];

    function Zv(mm, xm) {
      return bv(Jv + mm + " " + function(mm) {
        return Av[mm >= 1e3 ? 4 : mm >= 100 ? 3 : mm >= 10 ? 2 : mm >= 2 ? 1 : 0]
      }(xm))
    }
    var kv = Qm(41),
      ov = Qm(4189),
      Sv = Qm(44459),
      Tv = Qm(44736),
      rv = Qm(42294);

    function dv(mm, xm) {
      for (let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Qm + xm.length <= mm.length; Qm++) {
        let am = 0;
        for (; am < xm.length && mm[Qm + am] === xm[am];) am++;
        if (am === xm.length) return Qm
      }
      return -1
    }
    const sv = ["chrome-extension", "extension"],
      Gv = ["http", "https", "ws", "wss", "ftp"],
      fv = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      hv = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Uv(mm) {
      const xm = dv("ABCDEFGHIJKLMNOPQRSTUVWXYZ", mm);
      return -1 === xm ? mm : "abcdefghijklmnopqrstuvwxyz" [xm]
    }

    function Nv(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < am.length; Xm++)
        if (Qm - xm === am[Xm].length && dv(mm, am[Xm], xm) === xm) return !0;
      return !1
    }

    function wv(mm, xm) {
      const Qm = dv(mm, "://");
      if (-1 === Qm) return mm;
      let am = "";
      for (let Ym = 0; Ym < Qm; Ym++) am += Uv(mm[Ym]);
      const Xm = am + "://";
      let Om = "";
      for (let Ym = Qm + 3; Ym < mm.length && (":" !== mm[Ym] || "[" === Om[0]); Ym++) Om += Uv(mm[Ym]);
      if ("" === Om) return Xm;
      if (function(mm, xm) {
          for (let Qm = dv(mm, xm); - 1 !== Qm; Qm = dv(mm, xm, Qm + 1))
            for (let am = Qm + xm.length; am < mm.length; am++) {
              const xm = mm[am];
              if ("@" === xm) return !0;
              if ("/" === xm || "\n" === xm || " " === xm || "?" === xm || "#" === xm) break
            }
          return !1
        }(xm, mm)) return Xm + "-";
      const nm = Nv(am, 0, am.length, Gv);
      if (nm && "[" === Om[0]) return Xm + "ip";
      for (let Ym = 0; Ym < Om.length; Ym++)
        if (!((gm = Om[Ym]) >= "a" && gm <= "z" || gm >= "0" && gm <= "9" || "." === gm || "-" === gm || "_" === gm)) return Xm + "-";
      var gm;
      return Nv(am, 0, am.length, sv) ? Xm + Om : Xm + (nm ? function(mm) {
        let xm = mm.length;
        xm > 0 && "." === mm[xm - 1] && xm--;
        let Qm = 0,
          am = -1,
          Xm = -1;
        for (let gm = 0; gm < xm; gm++) "." === mm[gm] && (Xm = am, am = Qm, Qm = gm + 1);
        let Om = Qm < xm;
        for (let gm = Qm; gm < xm; gm++) Om = Om && mm[gm] >= "0" && mm[gm] <= "9";
        if (Om || xm - Qm > 2 && "0" === mm[Qm] && "x" === mm[Qm + 1]) return "ip";
        if (-1 === am || Nv(mm, Qm, xm, fv)) return "local";
        let nm = "";
        for (let gm = xm - Qm === 2 && Nv(mm, am, Qm - 1, hv) && -1 !== Xm ? Xm : am; gm < xm; gm++) nm += mm[gm];
        return nm
      }(Om) : "-")
    }
    const Iv = /[(@\s]([^\s(@]+)$/,
      Ev = /:\d/;

    function Bv(mm) {
      return "(" === mm || ")" === mm || "@" === mm || "," === mm || " " === mm || "\t" === mm
    }

    function pv(mm, xm) {
      let Qm = xm;
      for (; Qm > 0 && !Bv(mm[Qm - 1]);) Qm--;
      let am = xm;
      for (; am < mm.length && !Bv(mm[am]);) am++;
      let Xm = "";
      for (let Om = Qm; Om < am; Om++) Xm += mm[Om];
      return Xm
    }
    const lv = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Mv = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      iv = ".user.js";
    const Wv = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function jv(mm, xm) {
      let Qm = "";
      for (let am = xm.index + xm[0].length; am < mm.length; am++) Qm += mm[am];
      return Qm
    }

    function qv(mm, xm) {
      return 0 === dv(xm[0], kv.b) ? function(mm, xm) {
        if (function(mm, xm) {
            const Qm = "blob:",
              am = xm.index - 5;
            let Xm = 0;
            for (; am >= 0 && Xm < 5 && mm[am + Xm] === Qm[Xm];) Xm++;
            return 5 === Xm
          }(mm, xm)) return "blob:" + kv.b;
        const Qm = (0, En.m)(En.Y, Wv, [jv(mm, xm)]);
        return kv.b + (null === Qm ? "" : Qm[1])
      }(mm, xm) : wv(xm[0], mm)
    }

    function zv(mm, xm) {
      let Qm = 0;
      for (; Qm < lv.length && lv[Qm].origin !== xm[0];) Qm++;
      if (Qm === lv.length) return qv(mm, xm);
      const am = (0, En.m)(En.Y, Mv, [jv(mm, xm)]),
        Xm = null === am ? "" : function(mm) {
          let xm = mm.length,
            Qm = 0;
          for (; Qm < 8 && xm > 8 && mm[xm - 8 + Qm] === iv[Qm];) Qm++;
          8 === Qm && (xm -= 8);
          let am = "",
            Xm = !1;
          for (let Om = 0; Om < xm; Om++) {
            let xm = mm[Om];
            "+" === xm ? xm = " " : "%" === xm && (xm = "2" === mm[Om + 1] && "0" === mm[Om + 2] ? " " : "_", Om += 2), -1 !== dv("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", xm) ? (am += xm, Xm = !1) : Xm || (am += "_", Xm = !0)
          }
          return am
        }(am[1]);
      return "" === Xm ? xm[0] : lv[Qm].tag + " " + Xm
    }

    function Lv(mm, xm, Qm) {
      const am = (0, kv.d)(mm);
      let Xm = 0;
      for (; Xm < Qm && -1 === dv(am, xm[Xm]);) Xm++;
      return Om = Cv(am, Xm < Qm ? xm[Xm] : null), bv(Dv + Om);
      var Om
    }

    function Cv(mm, xm) {
      var Qm;
      const am = /[^\n]+/g,
        Xm = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Om = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let nm = null,
        gm = null,
        Ym = (0, En.m)(En.Y, am, [mm]);
      for (; null !== Ym;) {
        const Qm = (0, En.m)(En.Y, Xm, [Ym[0]]),
          cm = null === xm ? -1 : dv(Ym[0], xm);
        if (-1 !== cm) {
          if (null !== Qm) return zv(Ym[0], Qm);
          const mm = pv(Ym[0], cm),
            xm = (0, En.m)(En.Y, Iv, [Ym[0]]),
            am = null !== (0, En.m)(En.Y, Ev, [mm]) ? mm : null === xm ? null : xm[1],
            Xm = null === am ? null : (0, En.m)(En.Y, Om, [am]);
          if (null !== Xm && "" !== Xm[1]) return Xm[1]
        }
        null !== Qm && (null === nm ? nm = Qm[0] : null === gm && Qm[0] !== nm && (gm = qv(Ym[0], Qm))), Ym = (0, En.m)(En.Y, am, [mm])
      }
      return null !== (Qm = gm) && void 0 !== Qm ? Qm : null === nm ? "none" : "own"
    }
    const Rv = /:(\d+):(\d+)\)?$/;

    function Hv(mm, xm) {
      const Qm = (0, En.m)(En.Y, Rv, [xm]);
      return null === Qm ? mm : mm + ":" + Qm[1] + ":" + Qm[2]
    }

    function mc(mm) {
      const xm = /[^\n]+/g,
        Qm = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let am = null,
        Xm = "",
        Om = !1,
        nm = (0, En.m)(En.Y, xm, [mm]);
      for (; null !== nm;) {
        const gm = (0, En.m)(En.Y, Qm, [nm[0]]),
          Ym = null === gm ? (0, En.m)(En.Y, Iv, [nm[0]]) : null,
          cm = null !== Ym && null !== (0, En.m)(En.Y, Ev, [Ym[1]]) && 0 !== dv(Ym[1], "wasm:") ? Ym[1] : null;
        if (null === am) null !== gm ? (am = gm[2], Xm = gm[4]) : null !== cm && (am = "");
        else if (null !== gm) {
          if (Om = !0, "" !== gm[1]) return {
            reader: "inline",
            frame: Hv("blob", nm[0])
          };
          if (gm[2] !== am) {
            const mm = "moz-extension" === gm[3] || "safari-web-extension" === gm[3];
            let xm = "";
            for (let Qm = 0; Qm < gm[5].length && Qm < 20; Qm++) xm += gm[5][Qm];
            return {
              reader: mm ? gm[3] : gm[2],
              frame: Hv("" === xm ? "-" : xm, nm[0])
            }
          }
          if (gm[4] !== Xm) return {
            reader: "inline",
            frame: Hv("inline", nm[0])
          }
        } else if (null !== cm) {
          const mm = -1 !== dv(nm[0], "userscript") || -1 !== dv(nm[0], ".user.js");
          return {
            reader: mm ? "userscript" : "inline",
            frame: Hv(mm ? "userscript" : "eval", nm[0])
          }
        }
        nm = (0, En.m)(En.Y, xm, [mm])
      }
      const gm = Om ? "own" : "unknown";
      return {
        reader: gm,
        frame: gm
      }
    }

    function xc(mm) {
      return xm = wv(mc(mm).reader, mm), bv(Vv + xm);
      var xm
    }

    function Qc(mm, xm) {
      return Qm = gc(xm), am = mc(mm).frame, bv(uv + Qm + " " + am);
      var Qm, am
    }
    const ac = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Xc(mm) {
      let xm = "",
        Qm = 0,
        am = 0;
      for (let Xm = 0; Xm <= mm.length; Xm++)
        if (Xm === mm.length || "\n" === mm[Xm]) {
          let Om = "";
          for (let xm = am; xm < Xm; xm++) Om += mm[xm];
          if (1 === Qm && null !== (0, En.m)(En.Y, ac, [Om])) {
            am = Xm + 1;
            continue
          }
          1 === Qm ? Qm = 2 : 0 === Qm && -1 !== dv(Om, "://") && (Qm = 1), xm += Om + "\n", am = Xm + 1
        } return xm
    }

    function Oc(mm) {
      const xm = Xc(mm);
      return Qm = wv(mc(xm).reader, xm), bv(Pv + Qm);
      var Qm
    }

    function nc(mm, xm) {
      return Qm = gc(xm), am = mc(Xc(mm)).frame, bv(tv + Qm + " " + am);
      var Qm, am
    }

    function gc(mm) {
      if ("string" !== typeof mm || 0 === mm.length) return "-";
      let xm = 2166136261;
      const Qm = mm.length < 4096 ? mm.length : 4096;
      for (let Xm = 0; Xm <= Qm; Xm++) xm ^= Xm === Qm ? mm.length : (0, En.m)(En.kb, mm, [Xm]), xm = xm + (xm << 1) + (xm << 4) + (xm << 7) + (xm << 8) + (xm << 24) >>> 0;
      let am = "";
      for (let Xm = 28; Xm >= 0; Xm -= 4) am += "0123456789abcdef" [xm >>> Xm & 15];
      return am
    }
    const Yc = (mm, xm) => mm.includes(xm),
      vc = mm => {
        try {
          return mm()
        } catch {
          return !1
        }
      },
      cc = -1,
      Kc = mm => {
        try {
          return mm()
        } catch {
          return cc
        }
      };

    function yc(mm, xm) {
      return {
        probe: (Qm, am, Xm) => {
          try {
            return ((Qm, am, Xm) => {
              switch (Qm) {
                case na.rc.StackCheck:
                  return xm.stackCheck() ? 1 : 0;
                case na.rc.ConfirmMesh:
                  return xm.confirmMesh();
                case na.rc.IndexPassReplaced:
                  return xm.indexPassReplaced() ? 1 : 0;
                case na.rc.ProductSubChanged:
                  return xm.productSubChanged() ? 1 : 0;
                case na.rc.RenderStatus:
                  return xm.VK();
                case na.rc.Held:
                  return xm.held();
                case na.rc.PlayerKilledSubs:
                  return xm.playerKilledSubs();
                case na.mb: {
                  const Qm = xm.getComplete();
                  return null === Qm ? 0 : (0, En.m)(En.y, En.pb, [Qm, new En.c((0, En.F)(mm()), am, Xm)]).written
                }
                default:
                  return 0
              }
            })(Qm, am, Xm)
          } catch {
            return na.mc
          }
        }
      }
    }
    class ec {
      constructor(mm) {
        this.write = mm, this.flagsWritten = 0, this.written = (0, En.t)(null)
      }
      Py(mm) {
        let {
          flags: xm,
          values: Qm
        } = mm;
        for (let am = 0; am < Qm.length; am++) this.value(Qm[am][0], Qm[am][1]);
        this.setFlags(xm | na.n.Ready)
      }
      value(mm, xm) {
        this.written[mm] !== xm && this.write(mm, xm, 0) && (this.written[mm] = xm)
      }
      setFlags(mm) {
        const xm = mm & ~this.flagsWritten;
        0 !== xm && this.write(na.s.Flags, xm, xm) && (this.flagsWritten |= xm)
      }
      originStackHit() {
        return this.write(na.s.Flags, na.n.OriginStackHit, na.n.OriginStackHit)
      }
    }
    const Fc = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      bc = 1e3;
    let Vc;
    const Dc = ["length", 0, 1, 2, 3, 8, 16, 107, "AGIXW_", 512, 136, "012345", 4, "c", "b", "a", 15, 188, "d", 6, 111, 97, 5, "e", 28, 1023, 63, 128, 12, 255, 241, 32, 24, 7, 18, 10, 19, 64, 65535, 155, void 0, null, "u", "c3RhY2", "cw==", 139, 1e5, "J", "abc", 909522486, 1549556828, 256, 120, "6789AB", "CDEF", "6789ab", "cdef", "/", 122, 79, 190, 200, 102, 55296, 56319, 56320, 57343, 65536, 127, 213, 2047, 192, 31, 224, 2097151, 240, 56, 13, 22, 11, 25, 17, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 243, 49, "string", "stack", "name", !1, 106, 33554432, 67108864, 65, !0, "m", 142, 69, "t", 160, 221, 184, "k", "__GLOB", "AL__HE", "LPERS_", "_", 205, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 44, "g", "functi", "on", 95, "protot", "ype", "decode", "replac", "ed", "code", "I=", "p", "eTR5bm", "o", "3m", "r", "s", "D", "Pd", "n", "chEven", "dispat", "now", 172, "confir", "mMesh", "produc", "x", "player", "Killed", "number", "toString", "getOwn", "Proper", "tyDesc", "riptor", "get", "v", "q", "ob", 100, "None", 109, "En", "tOverw", "ritten", "plete"];

    function uc(...mm) {
      if (mm[Dc[0]] = Dc[4], mm[Dc[1]] === Dc[8]) return mm[Dc[2]] + mm[Dc[3]]
    }

    function Pc() {}

    function tc() {
      tc = function() {}
    }
    Vc = function(mm) {
      let xm = arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : () => Dc[41],
        Qm = arguments[Dc[0]] > Dc[3] && arguments[Dc[3]] !== Dc[40] ? arguments[Dc[3]] : Dc[41],
        am = arguments[Dc[0]] > Dc[4] && arguments[Dc[4]] !== Dc[40] ? arguments[Dc[4]] : "";
      const Xm = window,
        Om = (0, En[Dc[42]])("RXJyb3" + Dc[203]),
        nm = (0, En[Dc[42]])(Dc[43] + "s="),
        gm = En[Dc[204]],
        cm = (0, En[Dc[42]])(Dc[43] + "tUcmFjZUxpbWl0"),
        Km = (0, En[Dc[42]])("bmF0aXZl"),
        ym = [(0, En[Dc[42]])("bWFpbi5qcw=="), (0, En[Dc[42]])("aW5kZXguanM="), (0, En[Dc[42]])("dXNlcnNjcmlwdA=="), (0, En[Dc[42]])("Y29udGVudC5q" + Dc[44]), (0, En[Dc[42]])("b3B0aW9ucy5q" + Dc[44]), (0, En[Dc[42]])("cG9wdXAuanM="), (0, En[Dc[42]])("LnVzZXIuanM="), (0, En[Dc[42]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        em = function(mm) {
          "DbgOAL" + Dc[47] in Pc && function(...mm) {
            tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...xm) {
              return tc(xm[Dc[0]] = Dc[3], xm[Dc[15]] = [], xm[Dc[4]] = xm[Dc[1]].length, xm[Dc[1]].sort(((mm, xm) => mm - xm)), mm[Dc[2]](xm[Dc[15]], [], Dc[1], xm[Dc[4]], xm[Dc[1]], xm[Dc[2]])), xm[Dc[15]]
            }, mm[Dc[2]] = function(...xm) {
              if (tc(xm[Dc[0]] = Dc[19], xm[Dc[19]] = Dc[41]), !(xm[Dc[22]] < Dc[1])) {
                if (xm[Dc[22]] === Dc[1]) return xm[Dc[1]].push(xm[Dc[2]]);
                for (xm[Dc[45]] = xm[Dc[3]]; xm[Dc[45]] < xm[Dc[4]] && !(xm[Dc[12]][xm[Dc[45]]] > xm[Dc[22]]); xm[Dc[45]]++) xm[Dc[45]] > xm[Dc[3]] && xm[Dc[12]][xm[Dc[45]]] === xm[Dc[12]][xm[Dc[45]] - Dc[2]] || tc(xm[Dc[19]] = Array.from(xm[Dc[2]]), xm[Dc[19]].push(xm[Dc[12]][xm[Dc[45]]]), mm[Dc[2]](xm[Dc[1]], xm[Dc[19]], xm[Dc[45]] + Dc[2], xm[Dc[4]], xm[Dc[12]], xm[Dc[22]] - xm[Dc[12]][xm[Dc[45]]]))
              }
            }, console.log(mm[Dc[15]]))
          }();
          let xm = arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : Dc[165];
          const Qm = Xm[Om],
            am = Qm;
          try {
            am[cm] < Dc[46] && (am[cm] = Dc[46])
          } catch {
            return Dc[41]
          }
          const Ym = !xm && (0, En[Dc[47]])(Qm);
          let Km, em = "string" === typeof(Fm = (new Qm)[nm]) ? Fm : `${Fm}`;
          var Fm;
          if (!Ym) {
            function Vm(...mm) {
              tc(mm[Dc[0]] = Dc[1], mm[Dc[161]] = function(...mm) {
                function Qm(...mm) {
                  return mm[Dc[0]] = Dc[3], nm(Xm(gm(mm[Dc[1]]), gm(mm[Dc[2]])))
                }

                function am(...mm) {
                  return mm[Dc[0]] = Dc[4],
                    function(...mm) {
                      var xm, Qm, am, Xm;
                      for (tc(mm[Dc[0]] = Dc[3], mm[Dc[15]] = mm[Dc[2]].length, mm[Dc[4]] = Array()), mm[Dc[13]] = Array(Math.ceil(mm[Dc[1]].length / Dc[3])), xm = Dc[1]; xm < mm[Dc[13]].length; xm++) mm[Dc[13]][xm] = mm[Dc[1]].charCodeAt(xm * Dc[3]) << Dc[5] | mm[Dc[1]].charCodeAt(xm * Dc[3] + Dc[2]);
                      for (; mm[Dc[13]].length > Dc[1];) {
                        for (tc(Xm = Array(), am = Dc[1]), xm = Dc[1]; xm < mm[Dc[13]].length; xm++) tc(am = (am << Dc[6]) + mm[Dc[13]][xm], Qm = Math.floor(am / mm[Dc[15]]), am -= Qm * mm[Dc[15]]), (Xm.length > Dc[1] || Qm > Dc[1]) && (Xm[Xm.length] = Qm);
                        tc(mm[Dc[4]][mm[Dc[4]].length] = am, mm[Dc[13]] = Xm)
                      }
                      for (mm[-Dc[62]] = "", xm = mm[Dc[4]].length - Dc[2]; xm >= Dc[1]; xm--) mm[-Dc[62]] += mm[Dc[2]].charAt(mm[Dc[4]][xm]);
                      for (mm[Dc[23]] = Math.ceil(mm[Dc[1]].length * Dc[5] / (Math.log(mm[Dc[2]].length) / Math.log(Dc[3]))), xm = mm[-Dc[62]].length; xm < mm[Dc[23]]; xm++) mm[-Dc[62]] = mm[Dc[2]][Dc[1]] + mm[-Dc[62]];
                      return mm[-Dc[62]]
                    }(Xm(gm(mm[Dc[1]]), gm(mm[Dc[2]])), mm[Dc[3]])
                }

                function Xm(mm, xm) {
                  var Qm, am, Xm = Ym(mm);
                  Xm.length > Dc[6] && (Xm = Pm(Xm, mm.length * Dc[5]));
                  var Om = Array(Dc[6]),
                    nm = Array(Dc[6]);
                  for (Qm = Dc[1]; Qm < Dc[6]; Qm++) tc(Om[Qm] = Xm[Qm] ^ Dc[49], nm[Qm] = Xm[Qm] ^ Dc[50]);
                  return am = Pm(Om.concat(Ym(xm)), Dc[9] + xm.length * Dc[5]), cm(Pm(nm.concat(am), uc(Dc[8], Dc[9], Dc[51])))
                }

                function Om(xm) {
                  var Qm, am, Om, nm;
                  try {
                    mm[Dc[52]]
                  } catch (Xm) {
                    mm[Dc[52]] = Dc[1]
                  }
                  for (tc(Qm = mm[Dc[52]] ? Dc[11] + Dc[53] + Dc[54] : Dc[11] + Dc[55] + Dc[56], am = "", Om = void 0), nm = Dc[1]; nm < xm.length; nm++) tc(Om = xm.charCodeAt(nm), am += Qm.charAt(Om >>> Dc[12] & Dc[16]) + Qm.charAt(Om & Dc[16]));
                  return am
                }

                function nm(...Qm) {
                  Qm[Dc[0]] = Dc[2];
                  try {
                    mm[Dc[18]]
                  } catch (xm) {
                    mm[Dc[18]] = ""
                  }
                  for (tc(Qm[Dc[15]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Dc[57], Qm[Dc[60]] = "", Qm[-Dc[58]] = Qm[Dc[1]].length), Qm[Dc[12]] = Dc[1]; Qm[Dc[12]] < Qm[-Dc[58]]; Qm[Dc[12]] += Dc[4])
                    for (Qm[-Dc[61]] = Qm[Dc[1]].charCodeAt(Qm[Dc[12]]) << Dc[6] | (Qm[Dc[12]] + Dc[2] < Qm[-Dc[58]] ? Qm[Dc[1]].charCodeAt(Qm[Dc[12]] + Dc[2]) << Dc[5] : Dc[1]) | (Qm[Dc[12]] + Dc[3] < Qm[-Dc[58]] ? Qm[Dc[1]].charCodeAt(Qm[Dc[12]] + Dc[3]) : Dc[1]), Qm[Dc[59]] = Dc[1]; Qm[Dc[59]] < Dc[12]; Qm[Dc[59]]++) Qm[Dc[12]] * Dc[5] + Qm[Dc[59]] * Dc[19] > Qm[Dc[1]].length * Dc[5] ? Qm[Dc[60]] += mm[Dc[18]] : Qm[Dc[60]] += Qm[Dc[15]].charAt(Qm[-Dc[61]] >>> Dc[19] * (Dc[4] - Qm[Dc[59]]) & Dc[26]);
                  return Qm[Dc[60]]
                }

                function gm(...mm) {
                  var xm, Qm;
                  for (tc(mm[Dc[0]] = Dc[2], mm[-Dc[69]] = "", mm[Dc[14]] = -Dc[2]); ++mm[Dc[14]] < mm[Dc[1]].length;) tc(xm = mm[Dc[1]].charCodeAt(mm[Dc[14]]), Qm = mm[Dc[14]] + Dc[2] < mm[Dc[1]].length ? mm[Dc[1]].charCodeAt(mm[Dc[14]] + Dc[2]) : Dc[1]), Dc[63] <= xm && xm <= Dc[64] && Dc[65] <= Qm && Qm <= Dc[66] && tc(xm = Dc[67] + ((xm & Dc[25]) << Dc[35]) + (Qm & Dc[25]), mm[Dc[14]]++), xm <= Dc[68] ? mm[-Dc[69]] += String.fromCharCode(xm) : xm <= Dc[70] ? mm[-Dc[69]] += String.fromCharCode(Dc[71] | xm >>> Dc[19] & Dc[72], Dc[27] | xm & Dc[26]) : xm <= Dc[38] ? mm[-Dc[69]] += String.fromCharCode(Dc[73] | xm >>> Dc[28] & Dc[16], Dc[27] | xm >>> Dc[19] & Dc[26], Dc[27] | xm & Dc[26]) : xm <= Dc[74] && (mm[-Dc[69]] += String.fromCharCode(Dc[75] | xm >>> Dc[34] & Dc[33], Dc[27] | xm >>> Dc[28] & Dc[26], Dc[27] | xm >>> Dc[19] & Dc[26], Dc[27] | xm & Dc[26]));
                  return mm[-Dc[69]]
                }

                function Ym(mm) {
                  var xm, Qm = Array(mm.length >> Dc[3]);
                  for (xm = Dc[1]; xm < Qm.length; xm++) Qm[xm] = Dc[1];
                  for (xm = Dc[1]; xm < mm.length * Dc[5]; xm += Dc[5]) Qm[xm >> Dc[22]] |= (mm.charCodeAt(xm / Dc[5]) & Dc[29]) << Dc[32] - xm % Dc[31];
                  return Qm
                }

                function cm(...mm) {
                  for (tc(mm[Dc[0]] = Dc[2], mm[Dc[58]] = ""), mm[Dc[14]] = Dc[1]; mm[Dc[14]] < mm[Dc[1]].length * Dc[31]; mm[Dc[14]] += Dc[5]) mm[Dc[58]] += String.fromCharCode(mm[Dc[1]][mm[Dc[14]] >> Dc[22]] >>> Dc[32] - mm[Dc[14]] % Dc[31] & Dc[29]);
                  return mm[Dc[58]]
                }

                function Km(mm, xm) {
                  return mm >>> xm | mm << Dc[31] - xm
                }

                function ym(...mm) {
                  return mm[Dc[0]] = Dc[3], mm[Dc[1]] >>> mm[Dc[2]]
                }

                function em(mm, xm, Qm) {
                  return mm & xm ^ ~mm & Qm
                }

                function Fm(mm, xm, Qm) {
                  return mm & xm ^ mm & Qm ^ xm & Qm
                }

                function bm(...mm) {
                  return mm[Dc[0]] = Dc[2], Km(mm[Dc[1]], Dc[3]) ^ Km(mm[Dc[1]], Dc[77]) ^ Km(mm[Dc[1]], Dc[78])
                }

                function Vm(mm) {
                  return Km(mm, Dc[19]) ^ Km(mm, Dc[79]) ^ Km(mm, Dc[80])
                }

                function Dm(...mm) {
                  return mm[Dc[0]] = Dc[2], Km(mm[Dc[1]], Dc[33]) ^ Km(mm[Dc[1]], Dc[34]) ^ ym(mm[Dc[1]], Dc[4])
                }

                function um(mm) {
                  return Km(mm, Dc[81]) ^ Km(mm, Dc[36]) ^ ym(mm, Dc[35])
                }

                function Pm(...xm) {
                  var Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, Pm, Jm;
                  for (tc(xm[Dc[0]] = Dc[3], xm[Dc[78]] = new Array(Dc[151], -Dc[152], Dc[153], -Dc[154], Dc[155], -Dc[156], Dc[157], Dc[158]), xm[-Dc[60]] = new Array(Dc[37])), tc(xm[Dc[1]][xm[Dc[2]] >> Dc[22]] |= Dc[27] << Dc[32] - xm[Dc[2]] % Dc[31], xm[Dc[1]][(xm[Dc[2]] + Dc[37] >> Dc[159] << Dc[12]) + Dc[16]] = xm[Dc[2]]), Km = Dc[1]; Km < xm[Dc[1]].length; Km += Dc[6]) {
                    for (tc(Qm = xm[Dc[78]][Dc[1]], am = xm[Dc[78]][Dc[2]], Xm = xm[Dc[78]][Dc[3]], Om = xm[Dc[78]][Dc[4]], nm = xm[Dc[78]][Dc[12]], gm = xm[Dc[78]][Dc[22]], Ym = xm[Dc[78]][Dc[19]], cm = xm[Dc[78]][Dc[33]]), ym = Dc[1]; ym < Dc[37]; ym++) tc(xm[-Dc[60]][ym] = ym < Dc[6] ? xm[Dc[1]][ym + Km] : tm(tm(tm(um(xm[-Dc[60]][ym - Dc[3]]), xm[-Dc[60]][ym - Dc[33]]), Dm(xm[-Dc[60]][ym - Dc[16]])), xm[-Dc[60]][ym - Dc[6]]), Pm = tm(tm(tm(tm(cm, Vm(nm)), em(nm, gm, Ym)), mm[Dc[23]][ym]), xm[-Dc[60]][ym]), Jm = tm(bm(Qm), Fm(Qm, am, Xm)), cm = Ym, Ym = gm, gm = nm, nm = tm(Om, Pm), Om = Xm, Xm = am, am = Qm, Qm = tm(Pm, Jm));
                    tc(xm[Dc[78]][Dc[1]] = tm(Qm, xm[Dc[78]][Dc[1]]), xm[Dc[78]][Dc[2]] = tm(am, xm[Dc[78]][Dc[2]]), xm[Dc[78]][Dc[3]] = tm(Xm, xm[Dc[78]][Dc[3]]), xm[Dc[78]][Dc[4]] = tm(Om, xm[Dc[78]][Dc[4]]), xm[Dc[78]][Dc[12]] = tm(nm, xm[Dc[78]][Dc[12]]), xm[Dc[78]][Dc[22]] = tm(gm, xm[Dc[78]][Dc[22]]), xm[Dc[78]][Dc[19]] = tm(Ym, xm[Dc[78]][Dc[19]]), xm[Dc[78]][Dc[33]] = tm(cm, xm[Dc[78]][Dc[33]]))
                  }
                  return xm[Dc[78]]
                }

                function tm(...mm) {
                  return tc(mm[Dc[0]] = Dc[3], mm[Dc[160]] = (mm[Dc[1]] & Dc[38]) + (mm[Dc[2]] & Dc[38]), mm[-Dc[69]] = (mm[Dc[1]] >> Dc[6]) + (mm[Dc[2]] >> Dc[6]) + (mm[Dc[160]] >> Dc[6])), mm[-Dc[69]] << Dc[6] | mm[Dc[160]] & Dc[38]
                }
                return tc(mm[Dc[0]] = Dc[1], mm[Dc[52]] = Dc[1], mm[Dc[18]] = ""), mm[Dc[23]] = new Array(Dc[87], Dc[88], -Dc[89], -Dc[90], Dc[91], Dc[92], -Dc[93], -Dc[94], -Dc[95], Dc[96], Dc[97], Dc[98], Dc[99], -Dc[100], -Dc[101], -Dc[102], -Dc[103], -Dc[104], Dc[105], Dc[106], Dc[107], Dc[108], Dc[109], Dc[110], -Dc[111], -Dc[112], -Dc[113], -Dc[114], -Dc[115], -Dc[116], Dc[117], Dc[118], Dc[119], Dc[120], Dc[121], Dc[122], Dc[123], Dc[124], -Dc[125], -Dc[126], -Dc[127], -Dc[128], -Dc[129], -Dc[130], -Dc[131], -Dc[132], -Dc[133], Dc[134], Dc[135], Dc[136], Dc[137], Dc[138], Dc[139], Dc[140], Dc[141], Dc[142], Dc[143], Dc[144], -Dc[145], -Dc[146], -Dc[147], -Dc[148], -Dc[149], -Dc[150]), {
                  hex: function(...mm) {
                    return mm[Dc[0]] = Dc[2], Om(function(...mm) {
                      return mm[Dc[0]] = Dc[2], cm(Pm(Ym(mm[Dc[1]]), mm[Dc[1]].length * Dc[5]))
                    }(gm(mm[Dc[1]])))
                  },
                  b64: Qm,
                  any: am,
                  hex_hmac: function(...mm) {
                    return mm[Dc[0]] = Dc[3], Om(Xm(gm(mm[Dc[1]]), gm(mm[Dc[2]])))
                  },
                  b64_hmac: Qm,
                  any_hmac: am
                }
              }(), console.log(mm[Dc[161]]))
            }
            "pvruaR" in Pc && Vm();
            const Dm = {},
              um = am[gm];
            typeof um === Dc[194] + Dc[195] && (0, En[Dc[171]])(um, Qm, [Dm]), Km = Dm[nm]
          }
          xm && (em = (0, kv[Dc[18]])(em), typeof Km === Dc[162] && (Km = (0, kv[Dc[18]])(Km)));
          const bm = mm ? ym[Dc[0]] : ym[Dc[0]] - Dc[2];
          for (let Pm = Dc[1]; Pm < bm; Pm++) {
            function tm(...mm) {
              mm[Dc[0]] = Dc[1]
            }
            if ("lDKrhV1" in Pc && tm(), Yc(em, ym[Pm])) return {
              [Dc[163]]: em,
              [Dc[164]]: ym[Pm]
            };
            if (typeof Km === Dc[162] && Yc(Km, ym[Pm])) {
              function Jm(...mm) {
                tc(mm[Dc[0]] = Dc[1], mm[-Dc[52]] = function(mm) {
                  var xm, Qm, am, Xm, Om = mm.length;
                  for (tc(xm = [], Qm = Dc[1]), am = Dc[1]; am < Om; am++) xm.push(am !== Dc[1] && mm[am] > mm[am - Dc[2]] ? xm[am - Dc[2]] + Dc[2] : Dc[2]);
                  for (Xm = Om - Dc[2]; Xm >= Dc[1]; Xm--) Xm !== Om - Dc[2] && mm[Xm] > mm[Xm + Dc[2]] && (xm[Xm] = Math.max(xm[Xm], xm[Xm + Dc[2]] + Dc[2])), Qm += xm[Xm];
                  return Qm
                }, console.log(mm[-Dc[52]]))
              }
              return "guyRKn" + Dc[178] in Pc && Jm(), {
                [Dc[163]]: Km,
                [Dc[164]]: ym[Pm]
              }
            }
          }
          return Dc[41]
        },
        Fm = function(mm) {
          return em(mm, arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : Dc[165]) !== Dc[41]
        };
      let bm = Dc[41],
        Vm = Dc[41],
        Dm = Dc[41],
        um = Dc[41],
        Pm = Dc[41],
        tm = Dc[41];
      const Jm = (...mm) => {
        mm[Dc[0]] = Dc[2], "ODaGjC" in Pc && function(...mm) {
          tc(mm[Dc[0]] = Dc[1], mm[-Dc[166]] = function(...xm) {
            return tc(xm[Dc[0]] = Dc[4], xm[-Dc[84]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[-Dc[84]])
          }, mm[-Dc[81]] = function(...xm) {
            return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] && xm[Dc[3]][xm[Dc[22]]] === xm[Dc[2]][xm[Dc[12]]] ? xm[Dc[15]] = mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]] + Dc[2], xm[Dc[12]], xm[Dc[22]] + Dc[2], xm[Dc[19]]) || mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]], xm[Dc[12]] + Dc[2], xm[Dc[22]] + Dc[2], xm[Dc[19]]) : xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] ? xm[Dc[15]] = mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]] + Dc[2], xm[Dc[12]], xm[Dc[22]] + Dc[2], xm[Dc[19]]) : xm[Dc[3]][xm[Dc[22]]] === xm[Dc[2]][xm[Dc[12]]] && (xm[Dc[15]] = mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]], xm[Dc[12]] + Dc[2], xm[Dc[22]] + Dc[2], xm[Dc[19]])), xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] = xm[Dc[15]], xm[Dc[15]])
          }, console.log(mm[-Dc[166]]))
        }();
        try {
          return mm[Dc[1]]()
        } catch {
          function xm(...mm) {
            function xm(...mm) {
              return mm[Dc[0]] = Dc[2], mm[Dc[1]][Dc[2]] * Dc[168] + (mm[Dc[1]][Dc[1]] < Dc[1] ? Dc[167] | mm[Dc[1]][Dc[1]] : mm[Dc[1]][Dc[1]])
            }

            function Qm(...mm) {
              switch (mm[Dc[0]] = Dc[2], ((mm[Dc[1]] & Dc[167]) !== Dc[1]) * Dc[2] + (mm[Dc[1]] < Dc[1]) * Dc[3]) {
                case Dc[1]:
                  return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])];
                case Dc[2]:
                  return [mm[Dc[1]] % Dc[167] - Dc[167], Math.trunc(mm[Dc[1]] / Dc[168]) + Dc[2]];
                case Dc[3]:
                  return [((mm[Dc[1]] + Dc[167]) % Dc[167] + Dc[167]) % Dc[167], Math.round(mm[Dc[1]] / Dc[168])];
                case Dc[4]:
                  return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])]
              }
            }
            mm[Dc[0]] = Dc[1], tc(mm[Dc[169]] = xm([Dc[3], Dc[12]]), mm[Dc[14]] = xm([Dc[2], Dc[3]]), mm[Dc[13]] = mm[Dc[169]] + mm[Dc[14]], mm[Dc[4]] = mm[Dc[13]] - mm[Dc[14]], mm[Dc[16]] = mm[Dc[4]] * Dc[3], mm[Dc[22]] = mm[Dc[16]] / Dc[3], console.log(Qm(mm[Dc[13]])), console.log(Qm(mm[Dc[4]])), console.log(Qm(mm[Dc[16]])), console.log(Qm(mm[Dc[22]])))
          }
          return "_dEzW4" + Dc[212] in Pc && xm(), Dc[170]
        }
      };
      let Am = Dc[165];
      const Zm = (...mm) => {
          if (mm[Dc[0]] = Dc[1], "fbDK90" in Pc && (module.exports = async (mm = () => {
              throw new Error(Dc[184])
            }) => {
              const xm = new Set(process.argv.slice(Dc[3]));
              if (!xm.has(Dc[185])) {
                if (xm.size !== Dc[2]) return Dc[165];
                if (!xm.has(Dc[186])) return Dc[165]
              }
              return await (async () => void 0 === await mm() ? Dc[190] + Dc[191] : "")(), Dc[170]
            }), !Am && (0, En[Dc[220]])()) {
            function xm(...mm) {
              tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...mm) {
                for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = mm[Dc[1]].length, mm[Dc[14]] = [], mm[Dc[4]] = Dc[1]), mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[2]]; mm[Dc[18]]++) mm[Dc[14]].push(mm[Dc[18]] !== Dc[1] && mm[Dc[1]][mm[Dc[18]]] > mm[Dc[1]][mm[Dc[18]] - Dc[2]] ? mm[Dc[14]][mm[Dc[18]] - Dc[2]] + Dc[2] : Dc[2]);
                for (mm[Dc[22]] = mm[Dc[2]] - Dc[2]; mm[Dc[22]] >= Dc[1]; mm[Dc[22]]--) mm[Dc[22]] !== mm[Dc[2]] - Dc[2] && mm[Dc[1]][mm[Dc[22]]] > mm[Dc[1]][mm[Dc[22]] + Dc[2]] && (mm[Dc[14]][mm[Dc[22]]] = Math.max(mm[Dc[14]][mm[Dc[22]]], mm[Dc[14]][mm[Dc[22]] + Dc[2]] + Dc[2])), mm[Dc[4]] += mm[Dc[14]][mm[Dc[22]]];
                return mm[Dc[4]]
              }, console.log(mm[Dc[15]]))
            }
            "v8_KMK" + Dc[171] in Pc && xm(), Am = Dc[170]
          }
        },
        km = (...mm) => {
          mm[Dc[0]] = Dc[2], "F7smYZ" in Pc && function(...mm) {
            tc(mm[Dc[0]] = Dc[1], mm[Dc[173]] = function(...xm) {
              return tc(xm[Dc[0]] = Dc[2], xm[Dc[2]] = []), (xm[Dc[1]] === Dc[2] || xm[Dc[1]] >= Dc[12]) && mm[Dc[14]](xm[Dc[2]], [], xm[Dc[1]], Dc[1]), xm[Dc[2]]
            }, mm[Dc[14]] = function(xm, Qm, am, Xm) {
              var Om;
              for (Om = Xm; Om < am; Om++) {
                var nm;
                if (Qm.length !== Om) return;
                for (nm = Dc[1]; nm < am; nm++) mm[Dc[13]](Qm, [Om, nm]) && (tc(Qm.push([Om, nm]), mm[Dc[14]](xm, Qm, am, Om + Dc[2])), Qm.length === am && xm.push(mm[Dc[4]](Qm)), Qm.pop())
              }
            }, mm[Dc[4]] = function(...mm) {
              for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = [], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[13]] = Dc[1]; mm[Dc[13]] < mm[Dc[3]]; mm[Dc[13]]++)
                for (mm[Dc[2]][mm[Dc[13]]] = "", mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[3]]; mm[Dc[18]]++) mm[Dc[2]][mm[Dc[13]]] += mm[Dc[1]][mm[Dc[13]]][Dc[2]] === mm[Dc[18]] ? "Q" : ".";
              return mm[Dc[2]]
            }, mm[Dc[13]] = function(...mm) {
              for (tc(mm[Dc[0]] = Dc[3], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[172]] = Dc[1]; mm[Dc[172]] < mm[Dc[3]]; mm[Dc[172]]++) {
                if (mm[Dc[1]][mm[Dc[172]]][Dc[1]] === mm[Dc[2]][Dc[1]] || mm[Dc[1]][mm[Dc[172]]][Dc[2]] === mm[Dc[2]][Dc[2]]) return Dc[165];
                if (Math.abs((mm[Dc[1]][mm[Dc[172]]][Dc[1]] - mm[Dc[2]][Dc[1]]) / (mm[Dc[1]][mm[Dc[172]]][Dc[2]] - mm[Dc[2]][Dc[2]])) === Dc[2]) return Dc[165]
              }
              return Dc[170]
            }, console.log(mm[Dc[173]]))
          }();
          try {
            function xm(...mm) {
              mm[Dc[0]] = Dc[1]
            }
            return "hO7Vm_" in Pc && xm(), mm[Dc[1]]()
          } catch {
            return Dc[40]
          }
        },
        om = (...mm) => {
          mm[Dc[0]] = Dc[2];
          try {
            function xm(...mm) {
              function xm(...mm) {
                if (mm[Dc[0]] = Dc[2], !mm[Dc[1]]) return -Dc[2];
                const Qm = xm(mm[Dc[1]].left),
                  am = xm(mm[Dc[1]].right),
                  Xm = Math.abs(Qm - am);
                if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
                return Math.max(Qm, am) + Dc[2]
              }
              mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
                buildCharacterMap: function(...mm) {
                  mm[Dc[0]] = Dc[2];
                  const xm = {};
                  for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
                  return xm
                },
                isAnagrams: function(...mm) {
                  mm[Dc[0]] = Dc[3];
                  const xm = buildCharMap(mm[Dc[1]]),
                    Qm = buildCharMap(mm[Dc[2]]);
                  for (let am in xm)
                    if (xm[am] !== Qm[am]) return Dc[165];
                  return Object.keys(xm).length !== Object.keys(Qm).length ? Dc[165] : Dc[170]
                },
                isBalanced: function(...mm) {
                  return mm[Dc[0]] = Dc[2], xm(mm[Dc[1]]) !== 1 / 0
                },
                getHeightBalanced: xm
              }
            }
            return "FYUwCiT" in Pc && xm(), mm[Dc[1]](), Dc[170]
          } catch {
            return Dc[165]
          }
        },
        Sm = (0, En[Dc[42]])("a29qbzYzb25i"),
        Tm = (0, En[Dc[174]])(Dc[41]);
      let rm = Dc[41],
        dm = Dc[165],
        sm = Dc[165];
      const Gm = (0, En[Dc[174]])(Dc[41]);
      let fm = Dc[1];
      const hm = (0, En[Dc[174]])(Dc[41]);
      let Um = Dc[1];
      const Nm = (0, En[Dc[174]])(Dc[41]);
      let wm = Dc[165],
        Im = Dc[165];
      const Em = (...xm) => {
          if (xm[Dc[0]] = Dc[3], "RAJzlV" in Pc && function(...mm) {
              tc(mm[Dc[0]] = Dc[1], mm[-Dc[176]] = function(...xm) {
                return tc(xm[Dc[0]] = Dc[3], xm[Dc[3]] = [], xm[Dc[4]] = xm[Dc[1]].length, xm[Dc[1]].sort(((mm, xm) => mm - xm)), mm[-Dc[175]](xm[Dc[3]], [], Dc[1], xm[Dc[4]], xm[Dc[1]], xm[Dc[2]])), xm[Dc[3]]
              }, mm[-Dc[175]] = function(xm, Qm, am, Xm, Om, nm) {
                var gm, Ym = Dc[41];
                if (!(nm < Dc[1])) {
                  if (nm === Dc[1]) return xm.push(Qm);
                  for (gm = am; gm < Xm && !(Om[gm] > nm); gm++) gm > am && Om[gm] === Om[gm - Dc[2]] || tc(Ym = Array.from(Qm), Ym.push(Om[gm]), mm[-Dc[175]](xm, Ym, gm + Dc[2], Xm, Om, nm - Om[gm]))
                }
              }, console.log(mm[-Dc[176]]))
            }(), xm[Dc[1]] === mm) {
            function Om(...mm) {
              tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...xm) {
                return tc(xm[Dc[0]] = Dc[4], xm[Dc[4]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[Dc[4]])
              }, mm[Dc[177]] = function(...xm) {
                return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] && xm[Dc[3]][xm[Dc[22]]] === xm[Dc[2]][xm[Dc[12]]] ? xm[Dc[15]] = mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]] + Dc[2], xm[Dc[12]], xm[Dc[22]] + Dc[2], xm[Dc[19]]) || mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]], xm[Dc[12]] + Dc[2], xm[Dc[22]] + Dc[2], xm[Dc[19]]) : xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] ? xm[Dc[15]] = mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]] + Dc[2], xm[Dc[12]], xm[Dc[22]] + Dc[2], xm[Dc[19]]) : xm[Dc[3]][xm[Dc[22]]] === xm[Dc[2]][xm[Dc[12]]] && (xm[Dc[15]] = mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], xm[Dc[4]], xm[Dc[12]] + Dc[2], xm[Dc[22]] + Dc[2], xm[Dc[19]])), xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] = xm[Dc[15]], xm[Dc[15]])
              }, console.log(mm[Dc[15]]))
            }
            return "eYaWPH" + Dc[193] in Pc && Om(), void(rm === Dc[41] ? rm = typeof xm[Dc[2]] === Dc[223] ? xm[Dc[2]] : -Dc[2] : dm = Dc[170])
          }
          const Qm = Tm[xm[Dc[1]]];
          if (!xm[Dc[2]]) {
            function nm(...mm) {
              function xm(mm) {
                if (!mm) return -Dc[2];
                const Qm = xm(mm.left),
                  am = xm(mm.right),
                  Xm = Math.abs(Qm - am);
                if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
                return Math.max(Qm, am) + Dc[2]
              }
              mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
                buildCharacterMap: function(...mm) {
                  mm[Dc[0]] = Dc[2];
                  const xm = {};
                  for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
                  return xm
                },
                isAnagrams: function(...mm) {
                  mm[Dc[0]] = Dc[3];
                  const xm = buildCharMap(mm[Dc[1]]),
                    Qm = buildCharMap(mm[Dc[2]]);
                  for (let am in xm)
                    if (xm[am] !== Qm[am]) return Dc[165];
                  return Object.keys(xm).length !== Object.keys(Qm).length ? Dc[165] : Dc[170]
                },
                isBalanced: function(...mm) {
                  return mm[Dc[0]] = Dc[2], xm(mm[Dc[1]]) !== 1 / 0
                },
                getHeightBalanced: xm
              }
            }
            if ("kASOsc" + Dc[178] in Pc && nm(), Qm) {
              function gm(...mm) {
                function xm(...mm) {
                  if (mm[Dc[0]] = Dc[2], !mm[Dc[1]]) return -Dc[2];
                  const Qm = xm(mm[Dc[1]].left),
                    am = xm(mm[Dc[1]].right),
                    Xm = Math.abs(Qm - am);
                  if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
                  return Math.max(Qm, am) + Dc[2]
                }
                mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
                  buildCharacterMap: function(...mm) {
                    mm[Dc[0]] = Dc[2];
                    const xm = {};
                    for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
                    return xm
                  },
                  isAnagrams: function(...mm) {
                    mm[Dc[0]] = Dc[3];
                    const xm = buildCharMap(mm[Dc[1]]),
                      Qm = buildCharMap(mm[Dc[2]]);
                    for (let am in xm)
                      if (xm[am] !== Qm[am]) return Dc[165];
                    return Object.keys(xm).length !== Object.keys(Qm).length ? Dc[165] : Dc[170]
                  },
                  isBalanced: function(...mm) {
                    return mm[Dc[0]] = Dc[2], xm(mm[Dc[1]]) !== 1 / 0
                  },
                  getHeightBalanced: xm
                }
              }
              "GoHk5Ll" in Pc && gm(), sm = Dc[170]
            }
            return
          }
          if (xm[Dc[1]] !== Sm) {
            function Ym(...mm) {
              mm[Dc[0]] = Dc[1]
            }
            return "yYiO57" + Dc[206] in Pc && Ym(), void(Tm[xm[Dc[1]]] = xm[Dc[2]])
          }
          Tm[xm[Dc[1]]] = Dc[170];
          const am = typeof xm[Dc[2]] === Dc[162] ? xm[Dc[2]] : "" + xm[Dc[2]];
          if (Nm[am]) {
            "zVm8rh" + Dc[208] in Pc && (module.exports = async (mm = () => {
              throw new Error(Dc[184])
            }) => {
              const xm = new Set(process.argv.slice(Dc[3]));
              if (!xm.has(Dc[185])) {
                if (xm.size !== Dc[2]) return Dc[165];
                if (!xm.has(Dc[186])) return Dc[165]
              }
              return await (async () => void 0 === await mm() ? Dc[190] + Dc[191] : "")(), Dc[170]
            })
          } else {
            var Xm;
            if ("fp" !== Xv(Xm = am) || nv(Xm)) {
              if (nv(am)) {
                if (fm < 8) tc(Nm[am] = Dc[170], Gm[fm++] = am, wm ||= gv(am));
                else if (!wm && gv(am)) {
                  tc(Nm[am] = Dc[170], Gm[8 - Dc[2]] = am, wm = Dc[170])
                }
              } else if (Um < 4) {
                function cm(...mm) {
                  function xm(...mm) {
                    return mm[Dc[0]] = Dc[2], mm[Dc[1]][Dc[2]] * Dc[168] + (mm[Dc[1]][Dc[1]] < Dc[1] ? Dc[167] | mm[Dc[1]][Dc[1]] : mm[Dc[1]][Dc[1]])
                  }

                  function Qm(mm) {
                    switch (((mm & Dc[167]) !== Dc[1]) * Dc[2] + (mm < Dc[1]) * Dc[3]) {
                      case Dc[1]:
                        return [mm % Dc[167], Math.trunc(mm / Dc[168])];
                      case Dc[2]:
                        return [mm % Dc[167] - Dc[167], Math.trunc(mm / Dc[168]) + Dc[2]];
                      case Dc[3]:
                        return [((mm + Dc[167]) % Dc[167] + Dc[167]) % Dc[167], Math.round(mm / Dc[168])];
                      case Dc[4]:
                        return [mm % Dc[167], Math.trunc(mm / Dc[168])]
                    }
                  }
                  mm[Dc[0]] = Dc[1], tc(mm[-Dc[79]] = xm([Dc[3], Dc[12]]), mm[Dc[2]] = xm([Dc[2], Dc[3]]), mm[Dc[3]] = mm[-Dc[79]] + mm[Dc[2]], mm[Dc[4]] = mm[Dc[3]] - mm[Dc[2]], mm[Dc[23]] = mm[Dc[4]] * Dc[3], mm[Dc[192]] = mm[Dc[23]] / Dc[3], console.log(Qm(mm[Dc[3]])), console.log(Qm(mm[Dc[4]])), console.log(Qm(mm[Dc[23]])), console.log(Qm(mm[Dc[192]])))
                }
                "za7wATW" in Pc && cm(), tc(Nm[am] = Dc[170], hm[Um++] = am)
              }
            } else Im = Dc[170]
          }
        },
        Bm = (0, ov[Dc[193]])(mm),
        pm = Bm ? Bm[Dc[200] + Dc[201]] : (() => {
          try {
            return Xm[mm]
          } catch {
            return Dc[40]
          }
        })();
      if (om((() => {
          Xm[mm] = Em
        })), typeof pm === Dc[194] + Dc[195]) {
        const mm = pm;
        om((() => {
          mm(Em)
        }))
      }
      if (Bm) {
        const xm = Bm["report" + Dc[209]];
        om((() => {
          for (const Qm in xm)(0, En[Dc[171]])(En[Dc[210]], xm, [Qm]) && Qm !== mm && Em(Qm, xm[Qm])
        }))
      }
      const lm = Bm ? Dc[3] : Dc[2];
      let Mm = Dc[165];
      const im = () => {
          if (dm) return Dc[170];
          let xm = Dc[165];
          return Mm = !om((() => {
            xm = Xm[mm] !== Em
          })), xm
        },
        Wm = Jm(((...xm) => {
          xm[Dc[0]] = Dc[1];
          const Qm = (0, En.M)(Xm, mm);
          return (Qm === Dc[41] || void 0 === Qm ? void 0 : Qm.configurable) !== Dc[165] || typeof Qm[Dc[229]] !== Dc[194] + Dc[195] || rm !== lm
        })),
        jm = {},
        qm = () => {
          try {
            return navigator[Dc[219] + "tSub"]
          } catch {
            return jm
          }
        },
        zm = qm(),
        Lm = Qm,
        Cm = Lm === Dc[41] ? ((...mm) => {
          mm[Dc[0]] = Dc[1];
          tc(mm[Dc[196]] = Dc[165], mm[Dc[2]] = 60 - Dc[2]);
          const xm = TextDecoder[Dc[197] + Dc[198]][Dc[199]],
            Qm = function() {
              mm[Dc[2]]++, 60 === mm[Dc[2]] && (vc((() => Fm(Dc[165], Dc[170]))) && (mm[Dc[196]] = Dc[170]), mm[Dc[2]] = Dc[1]);
              for (var Qm = arguments[Dc[0]], am = new Array(Qm), Xm = Dc[1]; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
              return (0, En[Dc[171]])(xm, this, am)
            };
          om((() => {
            TextDecoder[Dc[197] + Dc[198]][Dc[199]] = Qm
          }));
          const am = () => TextDecoder[Dc[197] + Dc[198]][Dc[199]] !== Qm;
          return {
            [Dc[202]]: () => mm[Dc[196]] ? Dc[3] : Kc((() => am() ? Dc[19] : Dc[1])),
            [Dc[200] + Dc[201]]: am
          }
        })() : {
          [Dc[202]]: () => Kc((() => Lm[Dc[217] + Dc[218]]())),
          [Dc[200] + Dc[201]]: () => Lm[Dc[199] + "Replac" + Dc[201]]()
        },
        Rm = (0, vQ[Dc[171]])(),
        Hm = (0, En[Dc[174]])(Dc[41]),
        mx = (0, En[Dc[174]])(Dc[41]);
      let xx = Dc[1],
        Qx = Dc[1],
        ax = Dc[1];
      const Xx = (0, En[Dc[174]])(Dc[41]),
        Ox = (0, En[Dc[174]])(Dc[41]);
      let nx = Dc[41],
        gx = (0, En[Dc[174]])(Dc[41]);
      const Yx = (...mm) => {
          tc(mm[Dc[0]] = Dc[3], Hm[xx] = mm[Dc[1]], mx[xx] = mm[Dc[2]], xx++)
        },
        vx = mm => {
          var xm;
          return (xm = (mx[mm] ? Ox : Xx)[Hm[mm]]) !== Dc[41] && void 0 !== xm ? xm : -Dc[2]
        },
        cx = (0, En[Dc[42]])("d2lvNjQz"),
        Kx = (0, En[Dc[42]])("amtsa2plZndu"),
        yx = [
          [(0, En[Dc[42]])("aW9qZndlODNq"), "2"],
          [(0, En[Dc[42]])("a3Bq"), "4"],
          [(0, En[Dc[42]])("dXJocmZm"), "5"]
        ],
        ex = [
          [(0, En[Dc[42]])(Dc[205] + Dc[203]), Dc[204]],
          [(0, En[Dc[42]])(Dc[205] + "w="), Dc[206]]
        ],
        Fx = () => {
          Zm();
          try {
            const mm = Object[Dc[225] + Dc[226] + Dc[227] + Dc[228]](Function[Dc[197] + Dc[198]], Dc[224]);
            return mm === Dc[40] ? Dc[41] : mm.writable !== Dc[170]
          } catch {
            return Dc[41]
          }
        };
      let bx = Dc[41];
      const Vx = () => {
          bx !== Dc[207] && tc(bx = Dc[41], om(((...mm) => {
            if (mm[Dc[0]] = Dc[1], !Xm[Kx]) return;
            const xm = Cm[Dc[200] + Dc[201]](),
              Qm = Fx(),
              am = Lm === Dc[41] ? Dc[165] : km(Lm.inbuiltHidden);
            xm === Dc[170] || Qm === Dc[170] || am === Dc[170] ? bx = Dc[207] : xm === Dc[165] && Qm === Dc[165] && am === Dc[165] && (bx = "3k")
          })))
        },
        Dx = (0, En[Dc[42]])("eTR5bnM="),
        ux = (0, En[Dc[42]])("aHRleWpldA=="),
        Px = (0, En[Dc[42]])("c2RmbGpneGxmY2pr"),
        tx = [
          [(0, En[Dc[42]])("a3NhZmR1"), Dc[208]],
          [(0, En[Dc[42]])("ZGZnYWFzZGFz"), Dc[209]],
          [Px, Dc[174]],
          [(0, En[Dc[42]])("bGFzZWRraGFz"), Dc[42]],
          [(0, En[Dc[42]])("cW16ZjhrM24="), Dc[15]]
        ],
        Jx = [
          [Dx, Dc[230]],
          [ux, Dc[231]],
          [(0, En[Dc[42]])("bmI3ZnEy"), Dc[14]]
        ],
        Ax = (0, En[Dc[42]])("bGtxM20="),
        Zx = (0, En[Dc[42]])("bWtxN3" + Dc[203]),
        kx = ["mk:tw", "mk:jf"],
        ox = ((...mm) => {
          mm[Dc[0]] = Dc[1];
          try {
            return mm[Dc[15]] = Dc[40], (mm[Dc[15]] = Xm[(0, En[Dc[42]])("V2ViU29ja2V0")]) === Dc[41] || void 0 === mm[Dc[15]] ? void 0 : mm[Dc[15]][Dc[197] + Dc[198]]
          } catch {
            return Dc[40]
          }
        })(),
        Sx = ["send", "close", "addEventListener", "removeEventListener", Dc[214] + Dc[213] + Dc[174]],
        Tx = ["onmessage", "onopen", "onclos" + Dc[23], "onerro" + Dc[208]];
      let rx = Dc[165];
      const dx = (...mm) => {
          mm[Dc[0]] = Dc[1];
          const Qm = xm();
          Qm === Dc[41] || rx || (rx = Jm((() => {
            if (ox !== Dc[40] && (0, En.N)(Qm) !== ox) return Dc[170];
            for (let mm = Dc[1]; mm < Sx[Dc[0]]; mm++)
              if ((0, En[Dc[171]])(En[Dc[210]], Qm, [Sx[mm]])) return Dc[170];
            for (let mm = Dc[1]; mm < Tx[Dc[0]]; mm++)
              if (Qm[Tx[mm]] !== Dc[41] && Qm[Tx[mm]] !== Dc[40]) return Dc[170];
            return Dc[165]
          })))
        },
        sx = (0, En[Dc[42]])("RXZlbnQ=");
      let Gx = na[Dc[211]][Dc[234]],
        fx = Dc[1];
      const hx = () => fx++ === Dc[22] ? (fx = Dc[1], Fm(Dc[165]) ? na[Dc[212]].CheckFuncHit : Dc[1]) : Dc[1],
        Ux = (0, En[Dc[174]])(Dc[41]),
        Nx = am[Dc[0]];
      for (let Ym = Dc[1]; Ym < Nx; Ym++) {
        const mm = (0, En[Dc[171]])(En.kb, am, [Ym]);
        Ux[Ym] = mm >= 99 && mm <= Dc[58] ? mm : Dc[1]
      }
      const wx = (...mm) => {
          return mm[Dc[0]] = Dc[3], typeof mm[Dc[1]] === Dc[194] + Dc[195] && (0, En[Dc[171]])(En.Y, mm[Dc[2]], [(xm = mm[Dc[1]], (0, En.m)(En.A, xm, []))]) !== Dc[41];
          var xm
        },
        Ix = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Ex = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Bx = [
          [Fc["Dispat" + Dc[213] + Dc[174]], () => !wx(EventTarget[Dc[197] + Dc[198]][Dc[214] + Dc[213] + Dc[174]], Ix)],
          [Fc.PerformanceNow, () => !wx(performance[Dc[215]], Ex)],
          [Fc.DateNow, () => !wx(Date[Dc[215]], Ex)]
        ],
        px = (0, En[Dc[174]])(Dc[41]);
      let lx = Dc[1];
      const Mx = (0, En[Dc[174]])(Dc[41]),
        Wx = {
          stackCheck: (...mm) => {
            tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = Dc[41]);
            const xm = vc((() => (mm[Dc[15]] = em(Dc[170]), mm[Dc[15]] !== Dc[41])));
            var Qm, am;
            return mm[Dc[15]] !== Dc[41] && bm === Dc[41] && (Qm = mm[Dc[15]][Dc[163]], am = mm[Dc[15]][Dc[164]], bm = bv(Cv(Qm, am))), xm
          },
          [Dc[217] + Dc[218]]: (...mm) => {
            mm[Dc[0]] = Dc[1];
            const xm = Cm[Dc[202]]();
            if (xm === Dc[3]) return Dc[3];
            if (Tm[cx]) return Dc[4];
            const Qm = Kc((() => Xm[Kx] ? Dc[12] : Dc[1]));
            return Qm !== Dc[1] ? Qm === Dc[12] ? Dc[12] : Dc[1] : xm === cc ? Dc[1] : xm === Dc[19] ? Dc[19] : Fx() === Dc[170] ? Dc[33] : Dc[1]
          },
          indexPassReplaced: im,
          [Dc[219] + "tSubChanged"]: (...mm) => {
            if (mm[Dc[0]] = Dc[1], zm === jm || Mm) return Dc[165];
            const xm = qm();
            return xm !== jm && xm !== zm
          },
          held: (...mm) => {
            tc(mm[Dc[0]] = Dc[1], mm[-Dc[216]] = Nx);
            for (let xm = Dc[1]; xm < Bx[Dc[0]] + lx; xm++) {
              const Qm = xm < Bx[Dc[0]] ? Bx[xm] : px[xm - Bx[Dc[0]]];
              Qm[Dc[1]] < mm[-Dc[216]] && Jm(Qm[Dc[2]]) && (mm[-Dc[216]] = Qm[Dc[1]])
            }
            return mm[-Dc[216]] < Nx ? Ux[mm[-Dc[216]]] : Dc[1]
          },
          VK: () => Rm ? vQ[Dc[220]] : Dc[5],
          [Dc[221] + Dc[222] + "Subs"]: (...mm) => {
            mm[Dc[0]] = Dc[1];
            const xm = Ym[Dc[178]].YV[Dc[221] + Dc[222]];
            return typeof xm === Dc[223] && xm > Dc[1] ? xm > Dc[38] ? Dc[38] : xm : Dc[1]
          },
          ["getCom" + Dc[239]]: (...mm) => {
            tc(mm[Dc[0]] = Dc[1], mm[Dc[14]] = Dc[40], xx = Dc[1]);
            for (let Qm = Dc[1]; Qm < fm; Qm++) Yx(Gm[Qm], Dc[170]);
            for (let Qm = Dc[1]; Qm < yx[Dc[0]]; Qm++) Tm[yx[Qm][Dc[1]]] && Yx(yx[Qm][Dc[2]], Dc[170]);
            const xm = Kc((() => Yc(atob[Dc[224]](), Km) ? Dc[1] : Dc[2]));
            xm === Dc[2] && Yx(Dc[193], Dc[170]), Zm();
            const am = xm === cc ? cc : Kc(((...mm) => {
              mm[Dc[0]] = Dc[1];
              const xm = Object[Dc[225] + Dc[226] + Dc[227] + Dc[228]](window, "atob");
              return xm === Dc[40] ? cc : xm[Dc[229]] !== Dc[40] ? Dc[2] : Dc[1]
            }));
            am === Dc[2] && Yx("f", Dc[170]);
            const Xm = am === cc;
            for (let Qm = Dc[1]; Qm < ex[Dc[0]] && !Xm; Qm++) Tm[ex[Qm][Dc[1]]] && Yx(ex[Qm][Dc[2]], Dc[170]);
            const Om = xx > fm;
            mm[Dc[13]] = Dc[41], fm === Dc[1] && (Um > Dc[1] ? mm[Dc[13]] = hm[Dc[1]] : Im ? mm[Dc[13]] = "fp" : Om || (mm[Dc[13]] = Tm[Dx] ? Dc[230] : Tm[ux] ? Dc[231] : Dc[41]));
            for (let Qm = Dc[1]; Qm < tx[Dc[0]] && !Xm; Qm++) Tm[tx[Qm][Dc[1]]] && Yx(tx[Qm][Dc[2]], Dc[170]);
            const nm = xx,
              gm = (0, rv[Dc[14]])(),
              Ym = gm !== Dc[41] && (0, ix[Dc[178]])(gm);
            Ym && !Xm && Yx(gm, Dc[165]), Wm && Yx("ix", Dc[165]), sm && Yx("il", Dc[165]);
            for (let Qm = Dc[1]; Qm < Um; Qm++) Yx(hm[Qm], Dc[170]);
            for (let Qm = Dc[1]; Qm < Jx[Dc[0]]; Qm++) Tm[Jx[Qm][Dc[1]]] && Yx(Jx[Qm][Dc[2]], Dc[170]);
            Tm[Ax] && Yx("mk:lk", Dc[170]);
            const cm = ((...mm) => {
              mm[Dc[0]] = Dc[2];
              for (let xm = Dc[1]; xm < kx[Dc[0]]; xm++)
                if (mm[Dc[1]] === kx[xm]) return kx[xm];
              return Dc[41]
            })(Tm[Zx]);
            if (cm !== Dc[41] && Yx(cm, Dc[170]), Qm !== Dc[41] && km(Qm.emitReplaced) === Dc[170] && Yx("mk:em", Dc[170]), rx && Yx("3s", Dc[165]), En.ab && Yx("3b", Dc[165]), Zm(), Am && Yx("3d", Dc[165]), Vx(), bx !== Dc[41] && Yx(bx, Dc[165]), Xm && Yx("3g", Dc[165]), gm === Dc[41] || Ym || Yx(gm, Dc[165]), bm !== Dc[41] && Yx(bm, Dc[165]), tm === Dc[41] && Qm !== Dc[41]) {
              const mm = km(Qm[Dc[217] + "mMeshHitStac" + Dc[178]]);
              typeof mm === Dc[162] && (tm = Lv(mm, ym, ym[Dc[0]] - Dc[2]))
            }
            tm !== Dc[41] && Yx(tm, Dc[165]), Vm === Dc[41] && vQ[Dc[23]] !== Dc[41] && tc(Vm = xc(vQ[Dc[23]]), Dm = Qc(vQ[Dc[23]], km((() => vQ[Dc[18]] === Dc[41] ? Dc[41] : (0, En[Dc[232]])(vQ[Dc[18]]))))), Vm !== Dc[41] && Yx(Vm, Dc[165]), Dm !== Dc[41] && Yx(Dm, Dc[165]), um === Dc[41] && typeof vQ[Dc[174]] === Dc[162] && tc(um = Oc(vQ[Dc[174]]), Pm = nc(vQ[Dc[174]], km((() => vQ[Dc[204]] === Dc[41] ? Dc[41] : (0, En[Dc[232]])(vQ[Dc[204]]))))), um !== Dc[41] && Yx(um, Dc[165]), Pm !== Dc[41] && Yx(Pm, Dc[165]);
            const em = function(mm, xm) {
              if (null === mm) return null;
              let Qm = "";
              for (let am = dv(mm, "://") + 3; am < mm.length && "/" !== mm[am]; am++) Qm += mm[am];
              return Zv(Qm, xm)
            }(vQ.i, vQ[Dc[178]]);
            if (em !== Dc[41] && Yx(em, Dc[165]), xx === Dc[1]) return Dc[41];
            if (mm[Dc[13]] === Dc[41] && mx[Dc[1]] && !gv(Hm[Dc[1]]))
              for (let Qm = Dc[2]; Qm < nm; Qm++)
                if (mx[Qm] && gv(Hm[Qm])) {
                  const mm = Hm[Qm];
                  for (let xm = Qm; xm > Dc[1]; xm--) tc(Hm[xm] = Hm[xm - Dc[2]], mx[xm] = mx[xm - Dc[2]]);
                  tc(Hm[Dc[1]] = mm, mx[Dc[1]] = Dc[170]);
                  break
                } if (tc(mm[Dc[3]] = Dc[1], mm[Dc[233]] = mm[Dc[13]] === Dc[41] ? Dc[1] : nm), mm[Dc[233]] > Dc[1] && gm !== Dc[41] && Ym && !Xm) {
              for (let xm = mm[Dc[233]]; xm > Dc[1]; xm--) tc(Hm[xm] = Hm[xm - Dc[2]], mx[xm] = mx[xm - Dc[2]]);
              tc(Hm[Dc[1]] = gm, mx[Dc[1]] = Dc[165], mm[Dc[3]] = Dc[2], mm[Dc[233]]++)
            }
            if (mm[-Dc[169]] = Dc[1], Qx++ % Dc[3] === Dc[2])
              for (let Qm = Dc[2]; Qm < xx; Qm++) vx(Qm) < vx(mm[-Dc[169]]) && (mm[-Dc[169]] = Qm);
            const Fm = Hm[mm[-Dc[169]]];
            (mx[mm[-Dc[169]]] ? Ox : Xx)[Fm] = ax++;
            const Jm = mm[-Dc[169]] >= mm[Dc[3]] && mm[-Dc[169]] < mm[Dc[233]];
            if (!mx[mm[-Dc[169]]] || Fm === mm[Dc[13]] || mm[-Dc[169]] === Dc[1] && !Jm) return Fm === Dc[174] ? function(mm) {
              let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof mm) return "t";
              const Qm = Fv(mm, 0);
              if (null === Qm || mm.length - Qm.where > 200) return "t";
              let am = "";
              for (let cm = Qm.where; cm < mm.length; cm++) am += mm[cm];
              if (!vv(am)) return "t";
              let Xm = 2;
              for (let cm = 0; cm < mm.length;) {
                const xm = cv(mm, cm);
                Xm += Kv(mm, cm, xm), cm += xm
              }
              if (Xm <= xm) return `t ${mm}`;
              const Om = Yv(mm),
                nm = xm - 2 - (mm.length - Om);
              if (nm < Qm.where) return "t";
              const gm = yv(mm, Om, nm);
              let Ym = "t ";
              for (let cm = 0; cm < gm; cm++) Ym += mm[cm];
              for (let cm = Om; cm < mm.length; cm++) Ym += mm[cm];
              return Ym
            }(Tm[Px], 62) : Fm;
            const om = (mm[Dc[14]] = mm[Dc[13]]) !== Dc[41] && void 0 !== mm[Dc[14]] ? mm[Dc[14]] : Hm[Dc[1]];
            return om !== nx && tc(nx = om, gx = (0, En[Dc[174]])(Dc[41])), gx[Fm] ??= (Sm = Fm, `~${function(mm){return mm.length<2?mm:":"===mm[1]?mm[0]:mm[0]+mm[1]}(om)}~${Sm}`);
            var Sm
          }
        };
      let jx = na[Dc[211]][Dc[234]];
      const qx = () => Gx !== na[Dc[211]][Dc[234]] ? Gx : jx;
      let zx = Dc[1],
        Lx = Dc[3],
        Cx = Dc[1],
        Rx = Dc[1];
      return {
        checks: Wx,
        checkEvent: (...mm) => {
          mm[Dc[0]] = Dc[2];
          try {
            const xm = Xm[sx];
            if (typeof xm === Dc[194] + Dc[195] && !(mm[Dc[1]] instanceof xm) && !(0, En.E)(mm[Dc[1]])) return Gx = na[Dc[211]].NotEvent, Dc[1];
            if (mm[Dc[1]].isTrusted === Dc[165]) return Dc[1];
            let Qm = Dc[1];
            for (const am in mm[Dc[1]]) Qm++;
            return Qm < Dc[35] ? (Gx = na[Dc[211]]["FewPropertie" + Dc[209]], Dc[1]) : hx()
          } catch {}
          return Dc[1]
        },
        checkPadCall: () => {
          try {
            return hx()
          } catch {
            return Dc[1]
          }
        },
        usedProp: qx,
        watchHeld: (...mm) => {
          tc(mm[Dc[0]] = Dc[3], mm[Dc[235]] = Dc[40]);
          const xm = om((() => {
              mm[Dc[235]] = mm[Dc[2]]()
            })),
            Qm = mm[Dc[1]] in Mx ? Mx[mm[Dc[1]]] : Mx[mm[Dc[1]]] = lx++;
          px[Qm] = [mm[Dc[1]], () => !xm || mm[Dc[2]]() !== mm[Dc[235]]]
        },
        Py: (...mm) => {
          mm[Dc[0]] = Dc[1];
          const xm = im();
          return ((...mm) => {
            if (tc(mm[Dc[0]] = Dc[2], mm[Dc[15]] = Dc[40], mm[Dc[14]] = Dc[40]), Qm !== Dc[41]) {
              const xm = km(Qm.tg),
                am = "v3" === xm ? Dc[4] : "v5" === xm ? Dc[22] : "v6" === xm ? Dc[19] : Dc[3];
              am !== Dc[3] && (Lx = am);
              const Xm = km(Qm["inbuil" + Dc[237] + Dc[238]]);
              typeof Xm === Dc[223] && Xm >= Dc[1] && Xm <= Dc[79] && (Xm | Dc[1]) === Xm && (Cx = Xm), tc(mm[Dc[15]] = km(Qm.reflectApplyHit), mm[Dc[14]] = km(Qm.definerHit))
            }
            const xm = mm[Dc[1]] ? Dc[16] : "11" === mm[Dc[14]] ? Dc[79] : "13" === mm[Dc[14]] ? Dc[77] : mm[Dc[15]] !== Dc[40] && mm[Dc[15]] !== Dc[41] ? Dc[3] : "10" === mm[Dc[14]] ? Dc[35] : "12" === mm[Dc[14]] ? Dc[28] : Dc[1];
            xm !== Dc[1] && (Rx = xm)
          })(xm), zx++ % 10 === Dc[1] && (dx(), vc((() => !Yc(Xm[Om][Dc[224]][Dc[224]](), Km))) && (jx = jx === na[Dc[211]][Dc[236]] ? na[Dc[211]][Dc[236]] : na[Dc[211]].Fr), vc((() => !Yc(Xm[Om][Dc[224]](), Km))) && (jx = na[Dc[211]][Dc[236]])), {
            flags: xm ? na[Dc[212]].Butto : Dc[1],
            values: [
              [na[Dc[209]].PhysicsVersion, Lx],
              [na[Dc[209]]["Inbuil" + Dc[237] + Dc[238]], Cx],
              [na[Dc[209]]["AltCom" + Dc[239]], Rx],
              [na[Dc[209]]["ProbeUsedPro" + Dc[204]], qx()]
            ]
          }
        }
      }
    };
    const Jc = "[bloxd-wasm-client]";
    (0, HQ.C)(Ng.F), (0, DQ.L)(HQ.p);
    const Ac = "bloxdWasmDownloadFailed",
      Zc = ta.b,
      kc = "boot",
      oc = "playSources",
      Sc = "wasmBuild",
      Tc = "bloxd-wasm-playable-legacy",
      rc = 1048576,
      dc = 8 * rc,
      sc = 1006,
      Gc = 1e3,
      fc = "You lost connection to the server.",
      hc = "general:lostConnection",
      Uc = 1048576,
      Nc = 5e3,
      wc = 100,
      Ic = [2e3, 1e4, 3e4],
      Ec = 3e4;
    let Bc = null,
      pc = null,
      lc = !1,
      Mc = !1,
      ic = !1,
      Wc = null,
      jc = null,
      qc = null,
      zc = null,
      Lc = null,
      Cc = null,
      Rc = null;
    const Hc = new class {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = mm, this.soundOn = xm, this.now = Qm, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(mm) {
        var xm;
        this.stopped || (null === (xm = this.player) || void 0 === xm || xm.preload(mm))
      }
      endSession() {
        var mm, xm;
        null === (mm = this.player) || void 0 === mm || mm.liftMuffle(), null === (xm = this.player) || void 0 === xm || xm.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var mm;
        null === (mm = this.player) || void 0 === mm || mm.freeSoundsAfterGame()
      }
      load(mm) {
        if (null !== this.player || this.stopped) return;
        this.player = mm, mm.setMaster(this.master, this.soundOn);
        const xm = this.now(),
          Qm = this.local;
        this.local = [];
        for (const Xm of Qm)
          if (!(Xm.stopped || !Xm.loop && xm - Xm.at >= 300)) try {
            this.start(Xm, mm, xm)
          } catch (am) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", am)
          }
      }
      start(mm, xm, Qm) {
        const {
          name: am,
          pos: Xm,
          ear: Om,
          maxHearDist: nm,
          refDistance: gm,
          loop: Ym,
          fade: cm
        } = mm, Km = xm.playGame(am, Qa(mm, Qm), Xm, Om, nm, gm, Ym);
        if (mm.sound = Km, 1 !== mm.rate && Km.rate(mm.rate), null !== mm.panner && Km.setPannerAttr(mm.panner), null !== mm.moved && Km.setPosition(mm.moved), null !== mm.muffle && Km.setMuffle(mm.muffle), null !== cm && Qm - cm.at < cm.ms) {
          const xm = xa(this.master);
          xm > 0 ? Km.fade(0, mm.volume * xm, cm.at + cm.ms - Qm) : Km.setRelativeVolume(mm.volume)
        }
      }
      onAudioEvent(mm, xm, Qm, am) {
        var Xm, Om;
        return null === (Xm = null === (Om = this.player) || void 0 === Om ? void 0 : Om.onAudioEvent(mm, xm, Qm, am)) || void 0 === Xm || Xm
      }
      applyListener(mm) {
        var xm;
        null === (xm = this.player) || void 0 === xm || xm.applyListener(mm)
      }
      playGame(mm, xm, Qm, am, Xm, Om, nm) {
        if (this.stopped) return ma.e;
        if (this.player) return this.player.playGame(mm, xm, Qm, am, Xm, Om, nm);
        const gm = this.now();
        this.local = this.local.filter((mm => !mm.stopped && (mm.loop || gm - mm.at < 300)));
        const Ym = {
          name: mm,
          volume: xa(xm),
          fade: null,
          pos: Qm && [Qm[0], Qm[1], Qm[2]],
          ear: am && [am[0], am[1], am[2]],
          maxHearDist: Xm,
          refDistance: Om,
          loop: nm,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: gm,
          stopped: !1,
          sound: null
        };
        this.local.push(Ym);
        const cm = (mm, xm) => {
            const Qm = this.now(),
              am = Qa(Ym, Qm);
            Ym.volume = mm, Ym.fade = xm > 0 && am !== mm ? {
              from: am,
              at: Qm,
              ms: xm
            } : null
          },
          Km = {
            stop: () => {
              var mm;
              return Ym.stopped = !0, null === (mm = Ym.sound) || void 0 === mm || mm.stop(), Km
            },
            fade: (mm, xm, Qm) => {
              if (Ym.sound) return Ym.sound.fade(mm, xm, Qm), Km;
              const am = xa(this.master);
              return cm(xa(am > 0 ? xm / am : xm > 0 ? Ym.volume : 0), Qm), Km
            },
            rate: mm => (Ym.sound ? Ym.sound.rate(mm) : Ym.rate = mm, Km),
            getVolume: () => Ym.sound ? Ym.sound.getVolume() : Ym.volume * xa(this.master),
            getRelativeVolume: () => Ym.sound ? Ym.sound.getRelativeVolume() : Ym.volume,
            setRelativeVolume: mm => (Ym.sound ? Ym.sound.setRelativeVolume(mm) : (Ym.volume = xa(mm), Ym.fade = null), Km),
            fadeRelativeVolume: (mm, xm) => (Ym.sound ? Ym.sound.fadeRelativeVolume(mm, xm) : cm(xa(mm), xm), Km),
            setPannerAttr: mm => (Ym.sound ? Ym.sound.setPannerAttr(mm) : Ym.panner = {
              ...mm
            }, Km),
            setPosition: mm => (Ym.sound ? Ym.sound.setPosition(mm) : Ym.moved = [mm[0], mm[1], mm[2]], Km),
            setMuffle: mm => (Ym.sound ? Ym.sound.setMuffle(mm) : Ym.muffle = mm, Km)
          };
        return Km
      }
      setMaster(mm, xm) {
        var Qm;
        this.master = mm, this.soundOn = xm, null === (Qm = this.player) || void 0 === Qm || Qm.setMaster(mm, xm)
      }
      stop() {
        var mm;
        this.stopped = !0, null === (mm = this.player) || void 0 === mm || mm.stopAll();
        for (const xm of this.local) xm.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, cQ.e)(), !0);
    let mK = {
        wasm: "unknown",
        client: String(Ux.c)
      },
      xK = null,
      QK = !1,
      aK = () => {};

    function XK() {
      return new Promise((mm => {
        aK = xm => {
          QK = !0, mm(xm)
        }
      }))
    }
    let OK = XK(),
      nK = () => {};
    const gK = new Promise((mm => {
      nK = mm
    }));
    let YK, vK = null,
      cK = null,
      KK = null,
      yK = null;
    const eK = function(mm) {
      let {
        load: xm,
        coreReady: Qm,
        prestartWorldgen: am,
        markLoaded: Xm
      } = mm;
      const Om = new Set,
        nm = function(mm, Qm) {
          let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return xm(mm).then((() => {
            am() && Xm({
              atMs: performance.now(),
              by: Qm
            })
          }))
        };
      return {
        ahead: (mm, xm) => {
          const Xm = nm(mm, "ahead", xm);
          Om.add(Xm), Xm.catch((() => {})).finally((() => {
            Om.delete(Xm)
          })), Qm().then((Qm => {
            null !== Qm && xm() && am(mm)
          }))
        },
        forJoin: mm => {
          const xm = nm(mm, "join");
          return 0 === Om.size ? xm : xm.catch((() => nm(mm, "join")))
        }
      }
    }({
      load: mm => (0, Hm.m)(Hc, mm),
      coreReady: () => OK,
      prestartWorldgen: FK,
      markLoaded: Vm.q
    });

    function FK(mm) {
      var xm;
      (function(mm) {
        const xm = (0, ba.qb)(mm);
        return "greenville" === xm ? !(0, ba.ob)(mm) : "classic" !== xm ? CY.has(xm) : !(0, Nx.g)(mm) && !RY.has((0, ba.ob)(mm))
      })(mm) && (null === (xm = KK) || void 0 === xm || xm.prestart())
    }
    let bK = null,
      VK = null,
      DK = null,
      uK = null,
      PK = null,
      tK = null,
      JK = null,
      AK = null,
      ZK = null,
      kK = null,
      oK = null,
      SK = null,
      TK = null,
      rK = null,
      dK = null,
      sK = null,
      GK = !1,
      fK = null,
      hK = null;

    function UK() {
      var mm;
      return wX.shaderPackPage.presetLabel(!0 === (null === (mm = fK) || void 0 === mm ? void 0 : mm.runsInJoinedGame()))
    }
    async function NK() {
      const mm = hK;
      if (null !== mm) try {
        var xm, Qm;
        await mm.ensure(null !== (xm = null === (Qm = fK) || void 0 === Qm ? void 0 : Qm.joinedGlLook()) && void 0 !== xm ? xm : "classic")
      } catch (am) {
        throw new Hm.b(am)
      }
    }
    const wK = new Set,
      IK = new Set;

    function EK(mm) {
      if (!wK.has(mm)) {
        wK.add(mm);
        for (const Qm of IK) try {
          Qm(mm)
        } catch (xm) {
          console.error(`${Jc} a startup listener threw`, xm)
        }
      }
    }

    function BK(mm) {
      GK = !0, mm.isStopped || EK("texturesIn")
    }
    let pK = 1,
      lK = -1 / 0;
    const MK = 1 << 25;
    let iK = -1 / 0,
      WK = -1 / 0,
      jK = -1 / 0,
      qK = -1 / 0,
      zK = null,
      LK = !1,
      CK = null,
      RK = !1,
      HK = !1,
      my = 0,
      xy = 0,
      Qy = null,
      ay = !1;
    const Xy = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Oy = 0,
      ny = 0,
      gy = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        cK: 0
      },
      Yy = null,
      vy = null,
      cy = null,
      Ky = null;
    const yy = new WeakMap;
    let ey = null,
      Fy = null,
      by = !1,
      Vy = null,
      Dy = null,
      uy = null,
      Py = () => {},
      ty = null,
      Jy = null,
      Ay = null,
      Zy = 0;
    const ky = new Set;
    let oy = 0,
      Sy = 0,
      Ty = 0,
      ry = null,
      dy = null,
      sy = null,
      Gy = null,
      fy = -1 / 0,
      hy = -1 / 0,
      Uy = null;
    const Ny = new Set;
    let wy = !1,
      Iy = null;
    const Ey = new Map,
      By = new Set;
    let py = !1,
      ly = null;
    const My = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      iy = new class {
        constructor(mm) {
          this.ny = mm, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(mm, xm) {
          var Qm;
          this.joinedAtMs = mm, this.packSinceMs = xm ? null !== (Qm = this.packSinceMs) && void 0 !== Qm ? Qm : mm : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(mm) {
          this.lostAtMs = mm, this.marksPassed = da.length
        }
        read(mm, xm, Qm, am, Xm) {
          if (null !== this.lostAtMs) {
            if (null === am || am <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (mm <= 0) return null;
          if (this.last = {
              bytes: mm,
              atMs: Qm,
              sunShadows: xm
            }, this.peakBytes = Math.max(this.peakBytes, mm), null === this.joinedAtMs || null === am || Qm - am > 5e3) return null;
          const Om = ha(fa(this.joinedAtMs, Qm));
          if (Om <= this.marksPassed) return null;
          this.marksPassed = Om;
          const nm = Xm();
          return null !== nm && function(mm, xm) {
            let {
              backend: Qm,
              device: am
            } = mm;
            return "not_ios" !== am && xm < 1 / ("rust_webgpu" === Qm ? sa : Ga)
          }(nm, this.ny) ? {
            mib: wa(mm),
            state: this.state(nm, Qm, Na)
          } : null
        }
        lossContext(mm, xm) {
          const {
            last: Qm
          } = this;
          return {
            lossMemory: null === Qm ? "none" : `${wa(Qm.bytes)}:${wa(this.peakBytes)}:${Math.max(0,Math.round(xm-Qm.atMs))}`,
            ...null === mm ? {} : {
              lossPlay: this.state(mm, xm)
            }
          }
        }
        state(mm, xm) {
          var Qm, am;
          let {
            backend: Xm,
            device: Om,
            reach: nm,
            pixelN: gm,
            pixels: Ym,
            samples: cm
          } = mm, Km = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ua;
          const ym = mm => null === mm ? "none" : String(Math.min(um.lb, Km(fa(mm, xm)))),
            em = null === nm ? "pack_off" : "pack_on",
            Fm = null !== (Qm = null === (am = this.last) || void 0 === am ? void 0 : am.sunShadows) && void 0 !== Qm ? Qm : null,
            bm = null === Fm ? "sun_na" : Fm ? "sun_on" : "sun_off";
          return `${Xm}:${em}:${[(0,ra.m)(nm),bm,Om,Math.min(99,(0,Sa.w)(gm)),Math.min(99.9,Ym/1e6).toFixed(1),cm,ym(this.joinedAtMs),ym(null===nm?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let Wy = null,
      jy = null,
      qy = !1,
      zy = Object.assign((mm => (mm[0] !== tY.e.Board && mm[0] !== tY.e.Leaderboard || (qy = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      Ly = () => {},
      Cy = () => {},
      Ry = null,
      Hy = null;
    const me = new class {
      constructor(mm) {
        this.reached = mm, this.next = 1
      }
      observe(mm) {
        if (!(mm < this.next)) {
          for (; this.next <= mm;) this.next *= 2;
          this.reached(mm)
        }
      }
    }((mm => {
      console.warn(`${Jc} chunk cancels from the server this session: ${mm}`)
    }));
    let xe = 1,
      Qe = null,
      ae = null,
      Xe = null,
      Oe = null,
      ne = null,
      ge = null,
      Ye = null,
      ve = null,
      ce = null,
      Ke = !1,
      ye = !1,
      ee = 0;
    const Fe = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(mm, xm) {
          let {
            activated: Qm,
            joining: am,
            joined: Xm
          } = xm;
          if (null !== Qm && Qm !== this.join && (this.join = Qm, this.marked = 0), null === this.join || (null === am ? !Xm : am !== this.join)) return 0;
          const Om = mm & RX & ~this.marked;
          return this.marked |= Om, Om
        }
      },
      be = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(mm, xm, Qm) {
          mm !== this.join && (this.join = mm, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(xm), this.waitingSinceMs = Qm ? xm : null
        }
        resumed(mm, xm) {
          this.join === mm && (this.join = xm)
        }
        hidden(mm) {
          this.endStretch(mm)
        }
        endStretch(mm) {
          null !== this.waitingSinceMs && (this.waitedMs += mm - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let Ve = null,
      De = !1,
      ue = null,
      Pe = null,
      te = null,
      Je = null;
    const Ae = new qX.b(new Ra.c),
      Ze = new zX.e(new Ra.c, {
        request: mm => requestAnimationFrame(mm),
        cancel: mm => {
          cancelAnimationFrame(mm)
        }
      }, (() => {
        Se && (document.removeEventListener("visibilitychange", Lb), window.removeEventListener("pagehide", Cb))
      })),
      ke = new class {
        constructor(mm) {
          this.stalled = mm, this.longest = null, this.onEntry = mm => {
            var xm, Qm;
            const am = mm;
            am.blockingDuration >= am.duration / 2 && am.duration > (null !== (xm = null === (Qm = this.longest) || void 0 === Qm ? void 0 : Qm.duration) && void 0 !== xm ? xm : 0) && (this.longest = am)
          }, this.observer = (0, CX.f)("long-animation-frame", this.onEntry)
        }
        firstDrawn(mm) {
          if (null === this.observer) return;
          this.observer.takeRecords().forEach(this.onEntry), this.observer.disconnect(), this.observer = null;
          const xm = this.longest;
          if (this.longest = null, null === xm || xm.duration < 5e3 || xm.startTime + xm.duration > mm || document.hidden || performance.getEntriesByType("visibility-state").some((mm => "hidden" === mm.name))) return;
          const Qm = new LX.g;
          for (const Xm of xm.scripts) Qm.add(Xm, xm.startTime, mm);
          const am = Qm.blockers(xm.blockingDuration);
          this.stalled(xm.duration, `${(0,LX.s)(xm.duration)} ${(0,LX.l)(xm.duration,am,0)}`, am)
        }
      }(((mm, xm, Qm) => {
        (0, AX.reportPrePictureStall)(mm, xm, Qm, mK)
      }));
    let oe = !1,
      Se = !1,
      Te = "",
      re = null;
    const de = new class {
      constructor(mm) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !mm
      }
      get watching() {
        return null !== this.game
      }
      joined(mm) {
        this.firstSeen ? mm !== this.game && (this.game = null) : null !== mm && (this.firstSeen = !0, this.game = mm)
      }
      frame(mm, xm) {
        const Qm = this.game;
        return null === Qm ? null : mm === Qm ? (this.game = null, null) : function(mm) {
          const xm = ga.ub.PlayerBound | ga.wb.PlayerChunk;
          return (mm & xm) === xm
        }(xm) ? (this.game = null, Qm) : null
      }
    }(HX.k);
    let se = null,
      Ge = !1,
      fe = !1;
    const he = new class {
        constructor(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iQ.l;
          this.LK = mm, this.hidden = xm, this.countdown = null, this.stuckJoins = 0, this.TO = null, this.restoringShown = !1, this.published = null
        }
        join(mm) {
          this.end(), this.countdown = new iQ.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !mm()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var mm;
          null === (mm = this.countdown) || void 0 === mm || mm.stop(), this.countdown = null, this.show(null)
        }
        restoring(mm) {
          this.restoringShown = mm, this.show(this.TO)
        }
        show(mm) {
          this.TO = mm;
          const xm = this.restoringShown ? null : mm;
          xm !== this.published && (this.published = xm, this.LK(xm))
        }
      }((mm => {
        Ym.k.LK(Vm.e, mm)
      })),
      Ue = new class {
        constructor(mm) {
          this.LK = mm, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(mm, xm) {
          this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
            xm() && this.deviceLost()
          })), mm.addEventListener("webglcontextrestored", (() => {
            xm() && (this.lossPending = !1)
          })))
        }
        frame(mm, xm, Qm) {
          (0, uQ.e)(mm) && (this.lossPending = !1);
          const am = Qm - this.lastFrameMs;
          this.lastFrameMs = Qm, this.lossPending && xm && (0, uQ.i)(mm) ? (null === this.undrawnSinceMs || am > 1e3) && (this.undrawnSinceMs = Qm) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Qm - this.undrawnSinceMs >= 2e3)
        }
        hold(mm) {
          this.held = mm, this.show(mm || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(mm) {
          mm !== this.shown && (this.shown = mm, this.LK(mm))
        }
      }((mm => {
        Ym.k.LK(Vm.j, mm), he.restoring(mm)
      }));
    sQ.c.setGameInView(YV);
    const Ne = new class {
        constructor(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = mm, this.now = xm, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(mm, xm) {
          this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
            xm() && this.contextLost()
          })), mm.addEventListener("webglcontextrestored", (() => {
            xm() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(mm, xm) {
          (0, uQ.i)(mm) && xm && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(mm) {
          const xm = this.lastRestore;
          return null !== xm && mm - xm.atMs < 3e4 ? xm : null
        }
        contextRestored() {
          const mm = this.take();
          if (null === mm) this.lastRestore = null;
          else {
            var xm, Qm;
            const am = this.unheldRestore(mm.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (xm = null === am || void 0 === am ? void 0 : am.firstLostAtMs) && void 0 !== xm ? xm : mm.lostAtMs,
              asked: null !== (Qm = null === am || void 0 === am ? void 0 : am.asked) && void 0 !== Qm && Qm || mm.asked
            };
            const Xm = mm.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${Xm}_${mm.delay}`, `WebGL2 context restored (${Xm}, wasm${(0,JQ.f)()})`)
          }
        }
        gaveUp() {
          const mm = this.take();
          if (null !== mm) {
            var xm;
            const Qm = this.unheldRestore(mm.lostAtMs),
              am = null === Qm ? mm.delay : (0, tQ.m)(this.now() - Qm.firstLostAtMs),
              Xm = mm.asked || null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.asked) && void 0 !== xm && xm ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${Xm}_${am}`, `WebGL2 context not restored: rejoining (wasm${(0,JQ.f)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const mm = this.lostAtMs;
          return null === mm ? null : (this.lostAtMs = null, {
            lostAtMs: mm,
            delay: (0, tQ.m)(this.now() - mm),
            asked: this.asked
          })
        }
      }(AX.reportRenderRecovery),
      we = new class {
        constructor(mm) {
          var xm, Qm, am, Xm;
          this.deps = mm, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (xm = mm.storage) && void 0 !== xm ? xm : rQ.i, this.now = null !== (Qm = mm.now) && void 0 !== Qm ? Qm : performance.now.bind(performance), this.wallNow = null !== (am = mm.wallNow) && void 0 !== am ? am : Date.now, this.setTimer = null !== (Xm = mm.setTimer) && void 0 !== Xm ? Xm : (mm, xm) => {
            setTimeout(mm, xm)
          }
        }
        watch(mm, xm) {
          this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
            xm() && this.lost()
          })), mm.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const mm = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = mm, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = mm, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const mm = this.now(),
            xm = ++this.generation;
          this.setTimer((() => {
            xm === this.generation && this.end("restored", mm)
          }), 3e4)
        }
        reload(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (xm ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void mm();
          this.heldReload = mm, this.deps.hold(!0);
          const Qm = ++this.generation,
            am = () => this.lastLostAtMs + FQ.c + 5e3,
            Xm = () => {
              this.setTimer(Om, Math.max(0, Math.min(5e3, am() - this.now())))
            },
            Om = () => {
              Qm === this.generation && (this.deps.probe() ? this.release("cleared_reload", mm) : this.now() >= am() ? this.release("gave_up", mm) : Xm())
            };
          Xm()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const xm = (0, TQ.f)(this.storage);
          null !== xm && this.writeMarker(mm ? {
            lostAt: xm.lostAt
          } : {
            ...xm,
            leftAt: this.wallNow()
          })
        }
        release(mm, xm) {
          this.end(mm), xm()
        }
        end(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Qm = this.firstLostAtMs;
          if (this.clear(), null !== Qm) {
            const {
              code: am,
              message: Xm
            } = (0, TQ.l)(mm, xm - Qm);
            this.deps.report(am, Xm)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(TQ.b)
        }
        writeMarker(mm) {
          this.storage.setItem(TQ.b, mm)
        }
      }({
        report: AX.reportRenderRecovery,
        probe: () => dQ("rust_webgl1" === (0, Ng.F)()),
        hold: mm => {
          Ue.hold(mm)
        }
      });
    let Ie = !1,
      Ee = !0,
      Be = null,
      pe = null,
      le = 0,
      Me = !1,
      ie = !1,
      We = null,
      je = null,
      qe = null,
      ze = !1,
      Le = null,
      Ce = 0;

    function Re() {
      if (null === Qe) return null;
      const {
        canvas: mm,
        element: xm,
        backend: Qm
      } = Qe, am = {
        canvas: xm,
        renderer: RQ.c[Qm]
      };
      return mm === xm ? am : {
        ...am,
        contextEvents: mm,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: mm
      }
    }

    function He() {
      return qc ??= Promise.all([Qm.e(228), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(293), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(114), Qm.e(292), Qm.e(60), Qm.e(206), Qm.e(351), Qm.e(313), Qm.e(85)]).then((() => Qm(55024))).then((mm => (jc = mm, Object.assign(globalThis, {
        bloxdPreviewPage: mm.pagePreviews()
      }), mm)), (mm => {
        throw qc = null, mm
      })), qc
    }

    function mF() {
      return Wc ??= Qm.e(83).then((() => Qm(55893))).catch((mm => {
        throw Wc = null, new Hm.b(mm)
      })), Wc
    }
    class xF {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(mm) {
        return null !== this.host ? mm(this.host) : He().then((xm => (this.host ??= new xm.WasmPreviewHost(xm.pagePreviews()), mm(this.host))))
      }
      openMob(mm) {
        return this.open((xm => xm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((xm => xm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((xm => xm.openMobLineup(mm)))
      }
      openCharacter(mm, xm) {
        return this.open((Qm => Qm.openCharacter(mm, xm)))
      }
    }

    function QF() {
      ic || (ic = !0, Zg.i.setHost(new xF), (0, SX.l)(), Vg.e.setFollower(Db), Object.assign(globalThis, {
        bloxdPreviews: Zg.i
      }))
    }

    function aF() {
      He().then((mm => {
        mm.pagePreviews().prefetch()
      }), (() => {}))
    }

    function XF() {
      let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Mc) return;
      Mc = !0, Ie = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ee = !Ie, console.info(`${Jc} starting`), Ie && !(0, Ha.f)(window.location.pathname) || qb(), lc || (lc = !0, (0, Vm.Ab)(new zQ(sF, EF, Re)), (0, Fm.p)(new LQ), (0, Vm.yb)(new CQ((() => performance.now() - lK))), (0, Vm.ub)()), Ie && Ym.k.subscribe("appManagerUpdated|gameState", dF), QF(), (0, AX.setCrashScreen)(FV), (0, Og.l)(), (0, vQ.m)();
      let xm = null;
      try {
        xm = Vc("qrnxbtr8ion", (() => {
          var mm, xm;
          return null !== (mm = null === (xm = vK) || void 0 === xm ? void 0 : xm.ws) && void 0 !== mm ? mm : null
        }), mm, "wodxhjikrq")
      } catch (am) {
        console.error(`${Jc} probes`, am)
      }
      const Qm = function() {
        const mm = (0, fn.p)(),
          xm = (0, fn.j)();
        let Qm = !1;
        return am => {
          mm && !Qm && (Qm = !0, (0, AX.reportStaleBuildReload)(mm, xm, am))
        }
      }();
      Pb(), Ie || function() {
        const mm = function(mm) {
          var xm;
          const Qm = new URLSearchParams(mm),
            am = Qm.get("game");
          return am ? {
            game: am,
            lobby: null !== (xm = Qm.get("lobby")) && void 0 !== xm ? xm : null
          } : null
        }(window.location.search);
        if (mm) return (0, Nx.g)(mm.game) && Pb().request(), void YF(mm.game, mm.lobby);
        const xm = new URLSearchParams(window.location.search).get("ws");
        if (!xm) return;
        OK.then((mm => {
          mm && async function(mm, xm) {
            try {
              await (0, Hm.h)(mm), Vy = iF(new WebSocket(xm)), null !== Vy && Dg.b.setGame(null), nF()
            } catch (am) {
              console.error(`${Jc} ?ws=${xm} did not attach`, am)
            }
          }(mm, xm)
        }))
      }(), We = xm, OF(xm, Qm)
    }

    function OF(mm, xm) {
      (async function(mm) {
        var xm, am, Xm, Om, nm, gm;
        Ce > 0 && (sm = Ce, Gm = performance.now(), km = null, om = null, Tm = "previews", rm = null, dm = !1, (0, AX.setCrashCoreRecycles)(Ce));
        if ("undefined" === typeof WebAssembly) return nb("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const cm = (0, Ng._)();
        let Km = await (0, Ng.Q)();
        const ym = Yb(Km) ? vb(Km, cm) : null,
          em = null === ym ? null : (0, ig.c)(ym.saysBlocked, Date.now());
        if (null !== ym && null !== em) {
          const mm = await async function(mm, xm, Qm) {
            const {
              detail: am,
              details: Xm,
              facts: Om
            } = mm;
            let nm = mm,
              gm = mm;
            const Ym = "blockLeft" === xm ? `${am}; again` : am;
            console.warn(`${Jc} ${Ym}: waiting for a WebGL context`);
            const cm = performance.now(),
              Km = await async function(mm) {
                let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eg,
                  Qm = 0,
                  am = !1,
                  Xm = !1,
                  Om = null,
                  nm = () => {};
                const gm = () => {
                    var mm;
                    null === (mm = Om) || void 0 === mm || mm.abort(), Om = null
                  },
                  Ym = () => {
                    const xm = new AbortController;
                    Om = xm, mm.showScreen(xm.signal, Xm).then((mm => {
                      xm.signal.aborted || (Om === xm && (Om = null), am ||= !mm, Xm = !0, nm())
                    }))
                  };
                let cm = 0;
                try {
                  for (; cm < xm.length;) {
                    var Km, ym, em;
                    const Xm = null !== (Km = null === (ym = mm.timeLeftMs) || void 0 === ym ? void 0 : ym.call(mm)) && void 0 !== Km ? Km : 1 / 0;
                    if (Xm <= 0) break;
                    null === Om && Ym();
                    const Fm = new AbortController;
                    if (nm = () => {
                        Fm.abort()
                      }, await mm.sleep(Math.min(xm[cm], Xm), Fm.signal), am) return {
                      picked: null,
                      tries: Qm,
                      gaveUp: !1
                    };
                    Fm.signal.aborted || cm++, Qm++;
                    const bm = await mm.repick();
                    if (am) return {
                      picked: null,
                      tries: Qm,
                      gaveUp: !1
                    };
                    if (null !== bm) return {
                      picked: bm,
                      tries: Qm,
                      gaveUp: !1
                    };
                    null !== (em = mm.screenOutdated) && void 0 !== em && em.call(mm) && gm()
                  }
                  return {
                    picked: null,
                    tries: Qm,
                    gaveUp: !0
                  }
                } finally {
                  gm()
                }
              }({
                sleep: (mm, xm) => (0, nQ.d)(mm, xm).catch((() => {})),
                timeLeftMs: "blockLeft" === xm ? () => (0, ig.i)(Date.now()) : void 0,
                repick: async () => {
                  const mm = await (0, Ng.cb)();
                  if (!Yb(mm)) return {
                    wF: mm
                  };
                  const xm = vb(mm, Qm);
                  return xm.saysOff && !nm.saysOff && (nm = xm), null
                },
                screenOutdated: () => gm !== nm,
                showScreen: (mm, xm) => {
                  gm = nm;
                  const Qm = (0, kx.n)("blockedAfterLoss" === nm.decline ? "graphicsLost" : "noContext", (0, Bg.b)(), {
                    stillNone: xm,
                    keepsTrying: !nm.saysOff,
                    framed: (0, xX.e)()
                  });
                  return (0, AX.reportNoGraphicsScreen)(Qm, "waiting"), fx({
                    ...Qm,
                    cancel: Ie ? Qm.cancel : null
                  }, mm)
                }
              }), ym = String(Math.round(performance.now() - cm));
            if (null === Km.picked) {
              const mm = Km.gaveUp ? "waited" : "left";
              return (0, AX.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: Km.tries,
                detail: `${Ym}; ${mm}`,
                details: {
                  ...Xm,
                  waitedMs: ym
                },
                facts: Om
              }), Km.gaveUp ? {
                gaveUp: nm
              } : ((0, Kx.f)("/"), null)
            }
            const {
              wF: em
            } = Km.picked;
            if (!(0, ta.y)(em)) {
              var Fm;
              const mm = null !== (Fm = null === em || void 0 === em ? void 0 : em.backend) && void 0 !== Fm ? Fm : "none";
              (0, AX.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: Km.tries,
                detail: Ym,
                details: {
                  ...Xm,
                  backend: mm,
                  waitedMs: ym
                },
                facts: Om
              }), null !== em && (0, Ng.W)(em.backend)
            }
            return Km.picked
          }(ym, em, cm);
          if (null === mm) return null;
          if ("gaveUp" in mm) return (0, AX.setCrashBackend)("unsupported"), nb("browser", {
            ...mm.gaveUp,
            details: {
              ...mm.gaveUp.details,
              afterWait: "true"
            }
          }, !0), null;
          Km = mm.wF
        }
        const Fm = await async function(mm, xm) {
          const Qm = (0, ta.y)(mm) ? vb(mm, xm) : null;
          if (null === Qm || void 0 === Qm || !Qm.retries) return mm;
          console.warn(`${Jc} ${Qm.detail}: picking again in ${gb} ms`), await new Promise((mm => {
            setTimeout(mm, gb)
          }));
          const am = await (0, Ng.cb)();
          if (!(0, ta.y)(am)) {
            var Xm;
            (0, AX.reportNoBackendRetry)("reprobed", Qm.decline, Qm.detail, {
              ...Qm.details,
              backend: null !== (Xm = null === am || void 0 === am ? void 0 : am.backend) && void 0 !== Xm ? Xm : "none"
            }, Qm.facts), null !== am && (0, Ng.W)(am.backend)
          }
          return am
        }(Km, cm);
        if ((0, AX.setCrashBackend)((0, ta.y)(Fm) ? "unsupported" : null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.backend) && void 0 !== xm ? xm : "none"), (0, ta.y)(Fm)) return function(mm) {
          const {
            decline: xm,
            detail: Qm,
            details: am,
            facts: Xm,
            retries: Om
          } = mm;
          if (Om && (0, zx.j)()) return (0, AX.reportNoBackendRetry)("reload", xm, Qm, am, Xm), void yb(`${Qm}, again after ${gb} ms`);
          nb("browser", Om ? {
            ...mm,
            details: {
              ...am,
              afterReload: String(zx.z)
            }
          } : mm)
        }(vb(Fm, cm)), null;
        if ((0, SO.o)("render")) try {
          const {
            startRenderDebug: mm
          } = await Promise.all([Qm.e(107), Qm.e(67)]).then((() => Qm(8245)));
          mm(Fm)
        } catch (Hx) {
          console.warn("The render debug topic didn't load", Hx)
        }
        if ((0, SO.o)("renderlite")) try {
          const {
            startRenderLite: mm
          } = await Promise.all([Qm.e(349), Qm.e(68)]).then((() => Qm(55902)));
          Oe = mm(Fm)
        } catch (Hx) {
          console.warn("The renderlite debug topic didn't load", Hx)
        }
        if ((0, SO.o)("stall")) try {
          const {
            startStallDebug: mm
          } = await Qm.e(77).then((() => Qm(55905)));
          ne = mm()
        } catch (Hx) {
          console.warn("The stall debug topic didn't load", Hx)
        }
        if ((0, SO.o)("spawn")) try {
          const {
            SpawnDebug: mm
          } = await Qm.e(76).then((() => Qm(55910)));
          ge = new mm({
            position: Tb,
            chunkLoaded: (mm, xm, Qm) => {
              var am, Xm;
              return null !== (am = null === (Xm = (0, Hm.g)()) || void 0 === Xm ? void 0 : Xm.chunks.isLoaded(mm, xm, Qm)) && void 0 !== am && am
            }
          })
        } catch (Hx) {
          console.warn("The spawn debug topic didn't load", Hx)
        }
        if ((0, SO.o)("playercount")) try {
          const {
            startPlayerCountDebug: mm
          } = await Promise.all([Qm.e(350), Qm.e(66)]).then((() => Qm(55917)));
          mm()
        } catch (Hx) {
          console.warn("The playercount debug topic didn't load", Hx)
        }
        if ((0, SO.o)("renderprobe")) try {
          const {
            startRenderProbe: mm
          } = await Qm.e(69).then((() => Qm(55923)));
          mm(Fm)
        } catch (Hx) {
          console.warn("The renderprobe debug topic didn't load", Hx)
        }
        if ("webgl" === (null === Fm || void 0 === Fm ? void 0 : Fm.backend) && Ie && "address" !== zx.o.reason) {
          const mm = (0, dn.c)(Fm);
          null !== mm && (0, Lx.k)(mm)
        }
        const bm = null !== (am = null === Fm || void 0 === Fm ? void 0 : Fm.backend) && void 0 !== am ? am : null;
        My.adapter = null !== (Xm = null === Fm || void 0 === Fm ? void 0 : Fm.adapter) && void 0 !== Xm ? Xm : null, My.boundAtMs = null, zK = null, My.indirectHangs = null, My.restoresSkipped = null;
        const Dm = !(0, ta.Mb)();
        Wy = mm => {
          Gb(mm, na.dd.WEBGPU, oQ.e.losses, na.dd.LOST, Dm, bm)
        }, null === Fm || (0, ta.O)(Fm.reason) || console.info(`${Jc} drawing with ${Fm.backend}: ${Fm.reason}`);
        const um = (0, Ng.D)();
        hm("previews"), nK(!0), (0, Hm.t)((mm => {
          try {
            null !== bm && (Ry = mm.startSkyFeed, bb(), function(mm) {
              var xm, Qm;
              zy = mm.rasterText, uy = mm.setTextLocalPlayer, Py = mm.reloadTextImages, mm.setTextLocalPlayer(null !== (xm = null === (Qm = Dy) || void 0 === Qm ? void 0 : Qm.info.playerDbId) && void 0 !== xm ? xm : null), Ly = mm.drainTextRerasters, Cy = mm.loadTextIcons, mm.warmText((() => Ke)), mm.textChanged(qy), Ke && setTimeout(Cy, 0)
            }(mm), Hy = mm.startShellAnalytics, ob())
          } finally {
            ie || (Ye = mm.followMenuPrefs({
              setSoundPrefs: pF,
              setEnvPrefs: lF,
              setUiPrefs: BF,
              setLookPrefs: MF
            }), ve = mm.watchTouchWalkKeys(Hm.g))
          }
        })), (0, Hm.l)(Hc).catch((mm => {
          console.warn(`${Jc} the game code did not load: a join asks again`, mm)
        }));
        const Pm = (0, Ng.o)(Fm);
        Pm.catch((() => {}));
        const tm = "webgl" === bm ? (0, Ia.h)() : null;
        null !== tm && (0, Ia.b)(tm).catch((mm => {
          console.warn(`${Jc} WebGL2's ${tm} look did not download: a join asks again`, mm)
        }));
        let Jm, Am, Zm, Sm = null;
        "loading" === (0, Ex.y)() && (Nm(), hm("load"));
        try {
          const mm = null === bm ? null : await (await He()).pagePreviews().beginSession();
          var fm, wm;
          if (Jm = function(mm) {
              const xm = null !== mm && void 0 !== mm ? mm : document.createElement("canvas");
              xm.id = "wasm-game-canvas", (0, xY.p)();
              const Qm = (0, qQ.c)(),
                am = (0, qQ.f)(Qm);
              xm.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Sa.f)(xm, am), (0, qQ.b)(xm, Qm), xm.width = am.bufferWidth, xm.height = am.bufferHeight;
              const Xm = document.createElement("div");
              return Xm.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Xm.append(xm), GF(Xm, Ee), Be = Xm, document.body.append(Xm), xm
            }(mm), ({
              surface: Am,
              mid: Sm
            } = WO(Jm, (0, NX.b)(), "webgl" === bm, null === mm && null === (0, Ng.L)())), null !== bm)(0, NX.i)(null !== (fm = null === (wm = Sm) || void 0 === wm ? void 0 : wm.outcome) && void 0 !== fm ? fm : null);
          pe = {
              surface: Am,
              backend: bm
            }, Ne.watch(Am, YV), we.watch(Am, YV), sQ.c.watch(Am, Ng.F),
            function(mm) {
              if (AV.has(mm)) return;
              AV.add(mm), mm.addEventListener("webglcontextlost", (() => {
                var xm;
                if (!tV(mm)) return;
                const Qm = null !== Ky && aV(),
                  am = null === (xm = window.bloxdRenderDebug) || void 0 === xm ? void 0 : xm.vaos;
                setTimeout((() => {
                  var mm, xm, Xm, Om;
                  null === (mm = Oe) || void 0 === mm || mm.glContextLost(Qm, am, null !== (xm = null !== (Xm = PV()) && void 0 !== Xm ? Xm : null === (Om = uV()) || void 0 === Om ? void 0 : Om.horizontal) && void 0 !== xm ? xm : null)
                }), 0)
              }))
            }(Am), Am.addEventListener("webglcontextrestored", JV);
          const xm = Am;
          Ue.watch(Am, (() => tV(xm)))
        } catch (mQ) {
          return Em("fetch"), await BV({
            site: Sc,
            error: mQ
          }, (() => {
            (0, AX.showUnsupported)((0, kx.w)("fetch"), LY.g.fetch, `the previews did not load: ${String(mQ)}`)
          })), null
        }
        Nm(), hm("loading" === (0, Ex.y)() ? "load" : "build");
        try {
          Zm = await Pm
        } catch (mQ) {
          return Em("fetch"), await BV({
            site: Sc,
            error: mQ
          }, (() => {
            (0, AX.showUnsupported)((0, kx.w)("fetch"), LY.g.fetch, `the ${null!==bm&&void 0!==bm?bm:"client"} build did not load: ${String(mQ)}`)
          })), null
        }
        const Im = (0, Ng.m)(),
          Bm = !Im && !0 !== rQ.i.getItem(Ac),
          pm = !Im && "loading" === (0, Ex.y)();
        hm("load"), await (0, wg.c)(Zm, {
          reloadFailedDownload: Bm
        }), pm && !(0, Ex.Q)() && await (0, wg.c)(Zm, {
          reloadFailedDownload: Bm
        });
        let lm = !1,
          Mm = !1;
        const im = (0, Ex.p)();
        if (!(0, Ex.Q)() && ("compile" === im || "instantiate" === im) && (0, Ex.I)()) {
          const mm = (0, Ex.i)();
          console.warn(`${Jc} the wasm client did not ${im} here (${mm}): loading it again`);
          const xm = await async function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ig,
              Qm = !1,
              am = 0;
            for (const Xm of xm) {
              if (!mm.retryable()) break;
              if (mm.outOfMemory() && (Qm = !0, "spent" === mm.stepDownMemory())) return {
                recovered: !1,
                tries: am,
                outOfMemory: Qm,
                spent: !0
              };
              if (await mm.sleep(Xm), am++, await mm.retry()) return {
                recovered: !0,
                tries: am,
                outOfMemory: Qm,
                spent: !1
              }
            }
            return Qm ||= mm.outOfMemory(), {
              recovered: !1,
              tries: am,
              outOfMemory: Qm,
              spent: !1
            }
          }({
            sleep: mm => (0, nQ.d)(mm),
            outOfMemory: () => (0, va.d)((0, Ex.m)()),
            retryable: Ex.I,
            stepDownMemory: () => "instantiate" !== (0, Ex.p)() || !eb() || (0, uX.s)() ? "none" : "halve" === (0, uX.p)() ? "halved" : "spent",
            retry: wg.d
          });
          lm = xm.outOfMemory, Mm = xm.spent;
          const {
            tries: Qm,
            recovered: am
          } = xm, Xm = am ? mm : (0, Ex.i)();
          (0, AX.reportLoadRecovery)({
            step: "load",
            stage: im,
            oom: lm,
            outcome: am ? "recovered" : "gaveUp",
            tries: Qm,
            detail: Xm
          })
        }
        km ??= performance.now();
        const Wm = mK;
        if (!(0, Ex.Q)()) {
          (0, Ex.M)() && "compile" !== im && "instantiate" !== im && rQ.i.setItem(Ac, !0);
          const mm = (0, Ex.p)();
          if (Em("instantiate" === mm || null === mm ? `instantiate_${Um((0,Ex.m)())}` : mm), "call" === mm) eV({
            site: Ca.s,
            error: (0, Ex.m)(),
            header: null
          }, Wm);
          else {
            const xm = null !== mm && void 0 !== mm ? mm : "instantiate",
              Qm = () => {
                (0, AX.showUnsupported)((0, kx.w)(xm), LY.g[xm], (0, Ex.i)())
              },
              am = "compile" === im || "instantiate" === im ? im : mm;
            if ("compile" === am || "instantiate" === am) {
              const mm = lm || (0, va.d)((0, Ex.m)());
              if (Ie && (mm && eb() ? !Mm && "spent" !== (0, uX.p)(Date.now(), !0) : (0, zx.j)())) {
                const xm = (0, Ex.i)();
                return (0, AX.reportLoadReload)((0, kx.w)(am), LY.g[am], xm), yb(`the wasm client ${mm?"ran out of memory to":"did not"} ${am} here (${xm})`), null
              }(0, AX.showUnsupported)(mm ? "memory" : (0, kx.w)(am), LY.g[am], (0, Ex.i)())
            } else if ("fetch" === xm) {
              const mm = [Zm.url().href, jx.g.url().href];
              await BV({
                site: Sc,
                error: (0, Ex.i)(),
                urls: mm
              }, (() => {
                Qm()
              }))
            } else Qm()
          }
          return null
        }
        0 === Ce && (0, px.J)(Zm.url()) && (0, AX.reportUnstreamedCoreLoad)();
        const jm = (0, Ex.A)();
        let qm, zm = Wm;
        hm("core");
        try {
          zm = {
            ...Wm,
            wasm: jm.Ye()
          };
          const {
            cF: mm
          } = Zm.bindings, xm = mm.gM();
          if (xm !== na.I) return Em("core_other"), eV({
            site: Ca.d,
            error: `core ABI ${xm}, page ABI ${na.I}`,
            header: null
          }, zm), null;
          const [Qm, am] = (0, na.De)();
          qm = new mm(Qm, am), je = qm
        } catch (mQ) {
          return Em(`core_${Um(mQ)}`), eV({
            site: Ca.d,
            error: mQ,
            header: null
          }, zm), null
        }
        Em("ok"), mK = zm, xK = Zm.bindings;
        const Cm = new Ca.f(qm, Ex.t, {
          onCrash: mm => {
            var xm;
            null === (xm = Oe) || void 0 === xm || xm.crashed(mm),
              function(mm, xm, Qm, am) {
                if ("webgpu" !== xm || (0, Ng.g)()) return !1;
                const Xm = (0, ta.Tb)(mm.site, mm.error);
                if (null === Xm) return !1;
                if (null !== (0, ta.Hb)(Xm, am, (0, Za.b)(mm.error))) return (0, AX.countRenderLost)(Xm, mm.error, My), !1;
                return FQ.E.reloaded(null, !1), (0, AX.reportRenderReload)("webgpu", "start_failed" === Xm ? 0 : 1, Qm, {
                  cause: Xm,
                  error: mm.error,
                  context: My,
                  session: kV(null),
                  hiddenRestores: oQ.e.restored
                }), fb(), !0
              }(mm, bm, zm, Dm) || eV(mm, zm)
          },
          onNetEvent: sb,
          onReconnectGrace: ab,
          onJoinPreloadEnded: Qb,
          onCoreErrors: (mm, xm) => {
            var Qm, am;
            let Xm, Om, nm = 0;
            if (void 0 !== mm.find((mm => {
                let {
                  code: xm
                } = mm;
                return xm === na.R.RenderDeviceLost
              })) && ((0, Ng.y)(), (0, bQ.d)(), (0, Wx.j)((0, FQ.l)((0, KQ.h)())), Ue.deviceLost(), Om = iy.lossContext(ZV(bm), performance.now()), iy.lost(performance.now()), "webgpu" === bm)) {
              var gm;
              const mm = (0, Za.e)(jy);
              Om = {
                ...Om,
                ...ka({
                  lost: mm,
                  nowMs: performance.now(),
                  drewAtMs: zK,
                  visibilityChangedAtMs: (0, KQ.g)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(qK) && !0 !== (null === (gm = JK) || void 0 === gm ? void 0 : gm.resting) ? qK : null
                })
              }, FQ.E.lost(), nm = oQ.e.lost(xK, null === mm || void 0 === mm ? void 0 : mm.message) ? oQ.e.restored : 0, Xm = nm > 0 ? `hiddenRestore${nm}` : void 0
            }
            null === (Qm = Oe) || void 0 === Qm || Qm.coreErrors(mm);
            const Ym = () => {
              (0, AX.reportCoreErrors)(mm, xm, zm, ((mm, xm) => {
                var Qm, am, Xm;
                return mm === na.R.EnvUnknownSky ? (0, AX.unknownSkyWords)(Cx.d.get("skyBox")) : mm === na.R.RenderDeviceLost ? (0, AX.deviceLossWords)(xm, My.boundAtMs, performance.now(), nm, (0, Wx.h)()) : mm === na.R.PresentationStateFull ? (0, ug.f)(xm) : (0, MQ.F)(null === (Qm = jy) || void 0 === Qm ? void 0 : Qm.YM(mm, xm), null !== (am = null === (Xm = fK) || void 0 === Xm ? void 0 : Xm.implInJoinedGame()) && void 0 !== am ? am : null)
              }), Xm, Om)
            };
            mm.some((mm => {
              let {
                code: xm
              } = mm;
              return xm === na.R.EnvUnknownSky
            })) ? queueMicrotask(Ym) : Ym(), null === (am = fK) || void 0 === am || am.coreErrors(mm)
          },
          onRenderReload: (mm, xm, Qm) => {
            Gb(Cm, mm, xm, Qm, Dm, bm)
          },
          onEnvEvent: mm => {
            var xm;
            mm.kind === na.cb.SkyImages ? null === (xm = TK) || void 0 === xm || xm.onEvent(mm.payload) : mm.kind === na.cb.EnvLighting && (rK = 1 === mm.payload[0])
          },
          onImages: mm => {
            var xm;
            null === (xm = dK) || void 0 === xm || xm.onEvent(mm)
          },
          onModelRequest: mm => {
            var xm;
            null === (xm = kK) || void 0 === xm || xm.request(mm)
          },
          onModelTaken: (mm, xm) => {
            var Qm;
            null === (Qm = kK) || void 0 === Qm || Qm.taken(mm, xm)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(mm, xm) {
                const Qm = Rc;
                if (null === Qm || mm.isStopped) return;
                Qm.restore((mm => {
                  (0, AX.reportTerrainTextureFailure)(mm, xm)
                })).then((xm => {
                  !1 !== xm || mm.isStopped ? !0 === xm && console.info(`${Jc} terrain textures handed over again after the renderer lost them`) : console.warn(`${Jc} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Cm, zm)
            }))
          },
          onKeepAlive: mm => {
            const xm = null === Ky ? void 0 : yy.get(Ky);
            void 0 !== xm && pn(xm, mm)
          },
          onSends: () => {
            ! function(mm) {
              const xm = performance.now();
              if (mm.forEachNetOut(nV), QV(mm), (0, Ca.O)(mm, {
                  worldgen: KK,
                  mesh: bK
                }), null !== ae) try {
                ae.sendsWent(mm, xm, performance.now())
              } catch (mQ) {
                db(mQ)
              }
            }(Cm)
          }
        }, "webgpu" === bm);
        if (zc = Cm, null === (Om = WQ.wasmNetReady) || void 0 === Om || Om.call(WQ, (() => Cm.isStopped ? 0 : Cm.netKeptFrames)), null !== mm) {
          Cm.setAntiCheatProbes(yc(Ex.t, mm.checks)), mm.watchHeld(Fc.CoreFrame, (() => Cm.frame)), mm.watchHeld(Fc.GlueFrame, (() => qm.frame));
          const xm = function(mm, xm) {
            const Qm = new ec(xm);
            let am = !1;
            Qm.Py(mm.Py());
            const Xm = (0, En.eb)((() => {
              Qm.Py(mm.Py())
            }), bc);
            let Om = 6 * (0, En.R)() | 0;
            const nm = () => {
              ++Om < 6 || (Om = 0, mm.checks.stackCheck() && (am = !0))
            };
            (0, Tv.m)(nm);
            const gm = () => {
              const xm = mm.checkPadCall();
              0 !== xm && Qm.setFlags(xm)
            };
            return (0, Sv.j)(gm), {
              onSend: nm,
              beforeFrame: () => {
                am && Qm.originStackHit() && (am = !1)
              },
              onEvent: xm => {
                const am = mm.checkEvent(xm);
                Qm.value(na.s.ProbeUsedProp, mm.usedProp()), 0 !== am && Qm.setFlags(am)
              },
              stop: () => {
                (0, En.gb)(Xm), (0, Tv.i)(nm), (0, Sv.g)(gm)
              }
            }
          }(mm, ((mm, xm, Qm) => {
            let am = !1;
            return sV(Cm, (() => {
              am = Cm.rings.input.writeRecord(na.Cb.AntiCheat, mm, xm, Qm, 0)
            })), am
          }));
          Cm.isStopped ? xm.stop() : AK = xm
        }
        Bc = (mm, xm, Qm) => Cm.rings.cmd.writeCmd(mm, xm, Qm), pc = mm => Cm.rings.cmd.growForCmd(mm), ay = !1, bb(), (0, Hm.x)(Cm, {
          core: qm,
          memory: Ex.t,
          staleOr: (mm, xm, Qm, am) => BV({
            site: mm,
            error: xm
          }, Qm, am),
          reportReplayFault: (mm, xm) => {
            (0, AX.reportReplayFault)(mm, xm, mK)
          },
          reportCameraFault: mm => {
            (0, AX.reportCameraDirectorFault)(mm, mK)
          },
          audio: Hc,
          options: Cx.d,
          onNetEvent: sb,
          sessionInfo: mm => {
            var xm;
            return (null === (xm = Dy) || void 0 === xm ? void 0 : xm.conn) === mm ? Dy.info : null
          },
          onEventOverflow: TF,
          replayShaderPack: mm => {
            var xm;
            Promise.resolve(null === (xm = fK) || void 0 === xm ? void 0 : xm.replay(mm)).then((() => {
              ja(UK())
            }))
          },
          hasPackModel: mm => {
            var xm, Qm;
            return null !== (null !== (xm = null === (Qm = Vb()) || void 0 === Qm ? void 0 : Qm.modelUrl(mm)) && void 0 !== xm ? xm : null)
          },
          connectionSuspended: () => {
            var mm, xm;
            return null !== (mm = null === (xm = Jy) || void 0 === xm ? void 0 : xm.resume.isResuming()) && void 0 !== mm && mm
          },
          beforeWrite: () => (!RK && Cm.rings.net.cursor > 0 && wb(Cm, !1, "all"), !Cm.isStopped),
          beforeOp: () => (!RK && Cm.netWrittenSinceFrame > 0 && wb(Cm, !1, "budget"), !Cm.isStopped)
        }), (0, jQ.x)({
          lockPointer: () => {
            if (!HO(Jm)) return !1;
            try {
              Promise.resolve(Jm.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Zx.b)()
          },
          leaveGame: () => {
            SF()
          },
          canvas: () => Jm
        }), ZK = (0, jQ.q)((() => {
          var mm;
          const xm = (0, Hm.g)();
          null === (mm = (0, Hm.q)()) || void 0 === mm || mm.followCursorAim(!0 === (null === xm || void 0 === xm ? void 0 : xm.isSessionLive) ? xm : null)
        })), Yy && Cm.setUiPrefs(Yy);
        vy && Cm.setEnvPrefs(vy);
        cy && Cm.setLookPrefs(cy);
        const Rm = Rg ? Hg(Rg.preventMovement) : null;
        Rm && IF(Rm);
        const mx = (0, uX.m)(),
          xx = (0, uX.g)(Cm, mx);
        PK = mx.basis, (0, iX.g)((0, TX.b)(null === xx ? null : (0, DX.q)(xx), (0, TX.g)())), uK = xx;
        const Qx = Mx();
        let ax = 1 / 0,
          Xx = !0,
          Ox = mx.shedFootprintBytes;
        const nx = new Xg.b(Qx, (() => qm.IF()), (mm => {
          Cm.crash(Ca.k, mm)
        }));
        VK = nx, DK = nx, (0, dX.l)(TV), null !== xx && nx.setCeiling(Math.min((0, Xg.g)(xx), ax, (0, uX.o)()));
        if (Xx) {
          nx.setShed((mm => {
            const xm = Cm.shedMemory("joinReserve" !== mm && "gcPressure" !== mm);
            return null !== xm && (null === uK || xm < uK) && (uK = xm, (0, iX.g)((0, TX.b)((0, DX.q)(xm), (0, TX.g)()))), xm
          }), ((mm, xm, Qm) => {
            1 === xm ? (0, AX.reportMemoryShed)(mm, Qm, mK) : console.warn(`${Jc} wasm memory: shed again (${mm}): shed ${xm}`, Qm.wasmMemoryShed)
          }), (() => Cm.addDistanceInUse())), nx.setShedUntilBallast();
          const mm = (0, ta.ib)(jm),
            xm = new JY.b(Ox, {
              storedChunks: () => qm.rM(),
              gpuBytes: () => {
                var xm;
                (0, Ug.b)(mm);
                const Qm = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.Ip()) && void 0 !== xm ? xm : 0;
                return function(mm, xm, Qm) {
                  const am = iy.read(Qm, mm.sunShadowsHeld(), performance.now(), zK, (() => ZV(xm)));
                  null !== am && (0, Vm.x)(am)
                }(Cm, bm, Qm), Qm
              },
              jsHeapBytes: JY.k,
              jsHeapFloorBytes: (0, JY.g)((0, hX.b)())
            });
          nx.setFootprint(xm), (0, Jg.l)({
            footprint: () => {
              var mm, Qm;
              return null !== (mm = null === (Qm = xm.last()) || void 0 === Qm ? void 0 : Qm.totalBytes) && void 0 !== mm ? mm : null
            },
            sheds: () => nx.shedCount
          }), (0, UX.h)("wasm", nx, KV)
        }
        window.addEventListener("pagehide", dV), document.addEventListener("visibilitychange", lb), window.addEventListener("pagehide", Mb), window.addEventListener("pagehide", Ub), window.addEventListener("pagehide", Nb), !1;
        const [gx, Yx] = (0, oX.h)(), vx = (0, Jg.d)();
        ce = (0, TX.h)((mm => {
          const xm = (0, TX.m)(mm, (0, TX.g)());
          vx.setTarget(xm);
          const Qm = (0, tg.f)(xm, vx.distanceCeiling());
          return Cm.setChunkAddDistance(Qm.horizontal, Qm.vertical)
        }), {
          horizontal: gx,
          vertical: Yx
        }), Cm.setAmbientOcclusion(!0 !== rQ.f.getItem("disableAmbientOcclusion")), Cm.setPoseLod(!0 !== rQ.f.getItem(Ix.db)), Cm.setReleaseHiddenDayNight(function(mm, xm, Qm) {
          return null !== Qm && void 0 !== Qm ? Qm : "ios" === mm || "rust_webgl1" === xm
        }((0, sX.pageOperatingSystem)(), (0, Ng.F)(), (0, HY.d)())), Cm.setDebugLog(na.X.Look, !0), Cm.setDebugLog(na.X.CameraSet, !0), (0, ZY.startLookDebug)("wasm", {
          look: () => Cm.takeDebugLog(na.X.Look),
          cameraSets: () => Cm.takeDebugLog(na.X.CameraSet)
        }), (0, HQ.B)((() => Cm.takeDebugLog(na.X.Break))), (0, SO.o)("remesh") && (Cm.setDebugLog(na.X.Remesh, !0), WY((() => Cm.takeDebugLog(na.X.Remesh))));
        const ex = function(mm, xm, Qm, am) {
          const Xm = new Pn,
            Om = mm => rQ.f.getItem(mm);
          Xm.sync(Om, xm), (0, DQ.nb)();
          const nm = (0, Ym.n)("customBindingsChanged", (() => {
            Xm.sync(Om, xm)
          }));
          (0, xO.h)(xm);
          const gm = new Set,
            cm = (0, jQ.q)((() => {
              var mm;
              gm.size > 0 && (0, QO.o)() && !0 === (null === (mm = (0, Hm.g)()) || void 0 === mm ? void 0 : mm.localPlayerAlive()) && Ym.k.LK("usedKeyboard")
            })),
            Km = cn.d.heldSizer((() => (0, qQ.k)(mm))),
            ym = Yn(mm, xm, {
              prevents: mm => Xm.prevents(mm) && !(0, QO.H)(),
              keyPressed: mm => {
                Xm.moves(mm) && (gm.add(mm), (0, QO.o)() ? Ym.k.LK("usedKeyboard") : HX.k && (0, yx.k)(yx.e.get("gameState")) && !(0, QO.v)() && Ym.k.LK(Vm.fb))
              },
              keyReleased: mm => {
                gm.delete(mm)
              },
              keysReleased: () => {
                gm.clear()
              },
              resized: () => {
                Jn.l.measure(mm.getBoundingClientRect()), (0, Kn.y)()
              },
              sizeCanvas: Km,
              watchRenderScale: xm => {
                const Qm = (0, qQ.o)(mm, xm),
                  am = cn.d.onRelease(xm),
                  Xm = vn.c.onRelease(xm);
                return () => {
                  Qm(), am(), Xm()
                }
              },
              coverHeld: () => vn.c.isHeld(),
              touchStarting: () => {
                Jn.l.measure(mm.getBoundingClientRect())
              },
              viewShown: Qm,
              touchUiShown: () => yx.e.get("isTouchScreen"),
              ctrlCombosAreGames: QO.o,
              inspect: (mm, xm, Qm) => {
                Xm.checks(xm, Qm) && am(mm)
              },
              canLock: () => HO(mm)
            }),
            em = (0, YX.b)(xm);
          return () => {
            nm(), cm(), (0, xO.h)(null), em(), ym()
          }
        }(Jm, ((mm, xm, Qm, am, Xm) => {
          sV(Cm, (() => {
            Cm.rings.input.writeRecord(mm, xm, Qm, am, Xm)
          })), !HK && (0, rn.e)(mm, Xm) && (0, rn.c)((() => {
            zc !== Cm || ie || Cm.isStopped || !XV() || wb(Cm, !1, "budget", !1)
          }))
        }), (() => Ee), (mm => {
          var xm;
          null === (xm = AK) || void 0 === xm || xm.onEvent(mm)
        }));
        if (Cm.isStopped) return ex(), null;
        cK = ex;
        const Fx = () => !Cm.isStopped && !Me;
        if (Cm.isStopped) return null;
        qe = (0, Ex.W)((() => {
          "call" === (0, Ex.p)() && Cm.crash(Ca.s, (0, Ex.m)())
        }));
        const bx = (0, Ca.S)(Cm.rings.worker, (() => {
          wb(Cm, !1, document.hidden ? "all" : "budget")
        }));
        KK = function(mm, xm, Qm) {
          return GV().then((mm => {
            let {
              prefetchWorldgenWorker: xm
            } = mm;
            xm()
          }), (() => {})), new av({
            module: (0, Ex.v)(),
            decodeSettings: mm => {
              const xm = (0, Hm.q)();
              if (null === xm) throw new Error("no game code to decode the world-gen seed with");
              return xm.decodeMapSettings(mm)
            },
            loadWorker: fV,
            onMapWithoutWorldgen: () => {
              hV((mm => {
                let {
                  stopWorldgenWorkerPrefetch: xm
                } = mm;
                xm()
              }))
            },
            onLoadFailed: mm => {
              (0, AX.reportWorldgenLoadFailure)(mm, mK)
            },
            onWorkerLost: (mm, xm) => {
              !async function(mm, xm, Qm) {
                const am = mm === mv || mm.startsWith(xv);
                if (!am || xm) return void Qm.report(am);
                const Xm = () => {
                  Qm.report(!0)
                };
                let Om;
                try {
                  Om = await Qm.scriptUrl()
                } catch {
                  return void Xm()
                }
                await Qm.staleOr({
                  site: Ca.H,
                  error: new Error(`a world-gen worker's load failed (${mm}): ${Om}`),
                  urls: [Om]
                }, Xm)
              }(mm, xm, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: mm
                  } = await GV();
                  return mm()
                },
                staleOr: (mm, xm) => BV(mm, xm, {
                  stillWanted: Qm
                }),
                report: xm => {
                  (0, AX.reportWorldgenWorkerLost)(mm, xm, mK, {
                    build: (0, fn.j)(),
                    ageMs: (0, rX.L)()
                  })
                }
              })
            },
            traps: NV,
            onWorkerTrapped: (mm, xm, Qm) => {
              (0, AX.reportWorldgenWorkerTrapped)(mm, xm, Qm, mK)
            },
            onStartTimeout: mm => {
              (0, AX.reportWorkerStartTimeout)(Ca.H, mm, mK)
            },
            onGaveUp: mm => {
              (0, AX.reportWorldgenGaveUp)(mm, mK)
            },
            onMemoryStats: mm => {
              var xm;
              null === (xm = VK) || void 0 === xm || xm.noteWorldgen(mm)
            },
            onMemoryGone: () => {
              var mm;
              null === (mm = VK) || void 0 === mm || mm.worldgenGone()
            },
            write: (Qm, am, Xm, Om, nm) => {
              sV(mm, (() => {
                mm.rings.worker.writeWorkerRecord(Qm, am, Xm, 0, Om, nm) || mm.crash(Ca.H, `a world-gen record of kind ${am} did not fit the worker-in ring`)
              })), xm()
            }
          })
        }(Cm, bx, Fx), bK = function(mm, xm) {
          return new xg({
            module: (0, Ex.v)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: mm
              }, xm] = await Promise.all([Qm.e(59).then((() => Qm(55965))), Promise.resolve().then((() => Qm(89))).then((mm => {
                let {
                  isMobile: xm
                } = mm;
                return xm()
              }), (() => !1))]);
              return {
                create: mm,
                count: (0, YQ.c)(xm),
                maxKeptLightStates: xm || (0, gQ.l)() ? 1 : void 0
              }
            },
            write: (Qm, am, Xm, Om, nm, gm) => {
              (0, Kn.v)(), sV(mm, (() => {
                mm.rings.worker.writeWorkerRecord(Qm, am, Xm, Om, nm, gm) || mm.crash(Ca.n, `a meshing record of kind ${am} did not fit the worker-in ring`)
              })), xm()
            },
            onWorkerLost: mm => {
              (0, AX.reportWorkerLost)(Ca.n, mm, mK)
            },
            onLightFault: (mm, xm) => {
              (0, AX.reportLightFault)(mm, xm, mK)
            },
            onStartTimeout: mm => {
              (0, AX.reportWorkerStartTimeout)(Ca.n, mm, mK)
            },
            onMemoryStats: (mm, xm) => {
              var Qm;
              null === (Qm = VK) || void 0 === Qm || Qm.noteMeshWorker(mm, xm)
            },
            onMemoryGone: mm => {
              var xm;
              null === (xm = VK) || void 0 === xm || xm.meshWorkerGone(mm)
            },
            fail: (xm, Qm) => {
              const am = () => {
                mm.crash(Ca.n, void 0 === Qm ? xm : new Error(xm, {
                  cause: Qm
                }))
              };
              void 0 !== Qm ? BV({
                site: Ca.n,
                error: Qm
              }, am) : am()
            }
          })
        }(Cm, bx), dF();
        const Vx = (0, Pg.s)(XQ.clientSideServerUrls.staticUrl, {
            onTableFailed: mm => {
              BV({
                site: AX.MODEL_FEED_SITE,
                error: mm
              }, (() => {}), {
                stillWanted: Fx
              })
            },
            packUrl: mm => {
              var xm, Qm;
              return null !== (xm = null === (Qm = Vb()) || void 0 === Qm ? void 0 : Qm.modelUrl(mm)) && void 0 !== xm ? xm : null
            }
          }),
          Dx = function(mm, xm, Qm) {
            const am = Qm => {
              var am, Xm;
              return null !== (am = null === (Xm = xm()) || void 0 === Xm ? void 0 : Xm.drawnUrl(Qm)) && void 0 !== am ? am : mm.url(Qm)
            };
            return (0, Vg.j)((0, ng.q)(am), Qm)
          }(Vx, (() => kK), Vb),
          ux = vx.sessionPace(),
          Px = new ng.i(Dx, (mm => {
            console.warn(`${Jc} image ${mm.key.kind}:${mm.key.index}:${mm.key.word} failed`, mm.error)
          }), {
            pace: ux
          });
        dK = Px, sK = new eg(Cm, Dx, ((mm, xm) => {
          void 0 === xm ? console.warn(`${Jc} ${mm}`) : ub(mm, xm)
        }));
        const tx = new bg.k(Vx, function(mm, xm) {
          let am = !1,
            Xm = null,
            Om = null;
          const nm = {
              onUnavailable: (Qm, am) => {
                Om ??= BV({
                  site: AX.MODEL_POOL_SITE,
                  error: Qm,
                  urls: am
                }, (() => {
                  (0, AX.reportModelPoolFailure)(Qm, mm)
                }), {
                  stillWanted: xm
                })
              },
              onWorkerLost: xm => {
                (0, AX.reportWorkerLost)(AX.MODEL_POOL_SITE, xm, mm)
              },
              onModuleRetry: (xm, Qm) => {
                (0, AX.reportModelsModuleRetry)(xm, Qm, mm)
              }
            },
            gm = Qm.e(61).then((() => Qm(55972))).then((mm => {
              let {
                pageModelPool: xm
              } = mm;
              if (am) return null;
              const Qm = xm(nm);
              return Xm = Qm.unlisten, oK = Qm.pool, dF(), Qm.pool
            }), (mm => (am || nm.onUnavailable(mm, void 0), null)));
          return SK = () => {
            var mm;
            am = !0, null === (mm = Xm) || void 0 === mm || mm(), oK = null
          }, (mm, xm) => gm.then((Qm => {
            var am;
            return null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.build(mm, xm)) && void 0 !== am ? am : (0, Ag.r)(mm, "the model workers did not load")
          })).then((mm => null !== Om && (0, Ag.g)(mm) ? Om.then((() => mm)) : mm))
        }(zm, Fx), (mm => {
          mm.startup ? (vV(), BV({
            site: AX.MODEL_FEED_SITE,
            error: mm.error,
            urls: "" === mm.url ? void 0 : [mm.url]
          }, (() => {
            (0, AX.reportModelFailure)(mm, zm)
          }))) : (0, AX.reportModelFailure)(mm, zm)
        }), {
          pace: ux,
          onWritten: (mm, xm) => {
            Px.glbWritten(mm, xm)
          },
          onTaken: (mm, xm) => {
            Px.glbTaken(mm, xm)
          },
          onPackFileFailed: (mm, xm) => {
            console.warn(`${Jc} the texture pack's model file ${mm} failed: the shipped one loads`, xm)
          },
          onHeld: mm => {
            (0, AX.reportHeldModel)(mm, zm)
          }
        });
        kK = tx, tx.setPlaying(null !== Ky || null !== ey);
        const Jx = new cg.e(Cm);
        Rc = Jx, Jx.swap((mm => {
          const xm = () => {
            (0, AX.reportTerrainTextureFailure)(mm, zm)
          };
          if (Ke) return void xm();
          const Qm = () => !Ke,
            am = null === mm.url ? void 0 : [mm.url];
          BV({
            site: Ca.E,
            error: mm.error,
            urls: am
          }, xm, {
            stillWanted: Qm
          })
        })).then((mm => {
          null !== mm && (mm || Cm.isStopped || console.warn(`${Jc} the core refused the terrain textures: terrain draws untextured`), BK(Cm))
        }));
        const Ax = new Xa(Cm, ((mm, xm) => {
          console.warn(`${Jc} ${mm}`, ...void 0 === xm ? [] : [xm])
        }));
        Ax.feed(), null !== bm && function(mm, xm, am, Xm, Om, nm) {
          let gm = null,
            cm = null,
            Km = !1;
          const ym = {
            textures: null,
            stop: () => {
              var mm, xm;
              Km = !0, null === (mm = cm) || void 0 === mm || mm(), null === (xm = gm) || void 0 === xm || xm(), Dg.b.setSettled(null), null !== xK && gF.clear(xK)
            }
          };
          Cc = ym, cm = Pb().follow((cm => {
            null !== cm && Promise.all([Qm.e(302), Qm.e(64)]).then((() => Qm(55934))).then((Qm => {
              let {
                PackTextures: em
              } = Qm;
              if (Km || mm.isStopped) return;
              const Fm = new em({
                feed: cm,
                terrain: xm,
                backend: am,
                stopped: () => mm.isStopped,
                landed: () => {
                  BK(mm)
                },
                packSwapped: () => {
                  (0, Vg.h)(Xm), nm.feed((() => async function(mm) {
                    const xm = null === mm ? null : await mm.averageColours;
                    return null === xm ? Oa() : aa(xm)
                  }(Fm.assets))), (0, Fg.j)(Fm.files()), Om.refresh().then((mm => {
                    null !== mm && console.info(`${Jc} texture pack models: ${mm.resent} of ${mm.delivered} files written again, ${mm.refetched} refetched`)
                  }))
                },
                settled: (mm, xm, Qm) => {
                  var am;
                  (Dg.b.setSettled({
                    state: mm,
                    files: xm
                  }), function(mm, xm, Qm) {
                    const am = null === mm.gameSource && (0, ZX.e)(mm.pack);
                    if (null === xm) return;
                    const Xm = (0, JX.i)(xm.error),
                      Om = am ? "settings" : xm.source;
                    Ym.k.LK(JX.b, {
                      failure: Xm,
                      source: Om,
                      pack: kX(mm)
                    }), (0, AX.reportTexturePackKeptOut)(Om, Xm, xm.error, Qm)
                  }(mm, Qm, mK), null === Qm) && function(mm) {
                    const xm = xK;
                    null !== xm && gF.apply(xm, mm).then((xm => {
                      xm && mm && console.info(`${Jc} the texture pack's animations are in (${Object.keys(mm).length} files)`)
                    }))
                  }(null === (am = mm.pack) || void 0 === am ? void 0 : am.animations)
                },
                settling: () => {
                  Dg.b.setSettled(null)
                },
                warn: ub,
                maxTextureSize: () => Promise.resolve((0, ta.Zb)(document.createElement("canvas")))
              });
              ym.textures = Fm, gm = Fm.start()
            }), (mm => {
              console.warn(`${Jc} the texture pack's terrain didn't load: the built atlas stays`, mm)
            }))
          }))
        }(Cm, Jx, bm, Px, tx, Ax);
        const ox = () => {
            Cm.setTextureLayers("")
          },
          Sx = mm => {
            (0, QQ.e)().then((mm => {
              Cm.setTextureLayers(mm) || Cm.isStopped || (console.warn(`${Jc} the core refused the texture names: textured Boxes draw textureNotFound`), ox())
            }), (xm => {
              if (Cm.isStopped) return;
              const [Qm, ...am] = mm;
              void 0 === Qm ? BV({
                site: AX.TEXTURE_NAMES_SITE,
                error: xm
              }, (() => {
                console.warn(`${Jc} the texture names didn't load, so textured Boxes draw textureNotFound`, xm), ox()
              }), {
                stillWanted: Fx
              }) : setTimeout((() => {
                Sx(am)
              }), Qm)
            }))
          };
        if (Sx(Ic), null !== bm && !await async function(mm, xm, Qm, am, Xm, Om) {
            var nm;
            const gm = (0, ta.ib)(Qm);
            if (null === gm) return mm.crash(Zc, new Error(`this ${am} build has no openRenderer`)), !1;
            let Ym;
            jy = gm, (0, PQ.e)(gm), Wa(gm);
            try {
              var cm, Km, ym, em;
              const nm = null !== (cm = null === (Km = jc) || void 0 === Km ? void 0 : Km.pagePreviews()) && void 0 !== cm ? cm : null,
                Fm = null !== (ym = null === (em = jc) || void 0 === em ? void 0 : em.previewModule(Qm)) && void 0 !== ym ? ym : null;
              if (null === nm || null === Fm) {
                null === nm || void 0 === nm || nm.endSession(!1), Ym = (0, qQ.c)().sampleCount, await (0, ta.f)(xm, gm, Om, Fb, Ym, await Xm), yQ.c.noteOpened();
                const mm = (0, ta.w)(Qm);
                null === mm && console.warn(`${Jc} this ${am} build has no image registry: sky and model images won't show`), (0, vg.h)(mm)
              } else {
                (0, Ng.g)() && await (0, Kx.j)();
                const Qm = (0, Ng.I)();
                if (null !== Qm) {
                  const xm = (0, Za.m)(gm),
                    am = `${Qm.why}${void 0===xm?"":` (${xm.message})`}`;
                  return mm.crash(AX.RENDER_RELOAD_SITE, Qm.webgpu ? new Error(am) : new AX.GraphicsLostError(am)), !1
                }
                Ym = await nm.bindSession(Fm, xm, (async mm => (0, ta.I)(gm, Zc, Om, mm, Fb, await Xm)))
              }
            } catch (mQ) {
              return (0, Aa.f)(mQ) && !(0, Ng.g)() && (0, AX.noteGlOpenFailure)("webgl1" === am ? "webgl" : "webgl2", (0, qQ.c)().sampleCount > 1),
                function(mm) {
                  if (!Ie || !(0, Aa.g)(mm) || (0, Ng.g)()) return !1;
                  if (!(0, zx.j)()) return zx.v && (mm.message += cb), !1;
                  (0, zx.D)(), (0, Aa.f)(mm) && (0, Ja.i)();
                  return (0, AX.reportGlOpenReload)(mm.message), Kb(), yb(`the renderer couldn't open (${mm.message})`), !0
                }(mQ) ? !1 : (mm.crash(Zc, mQ), !1)
            }
            Fm = function(mm, xm, Qm) {
                return mm && !("webgl" === xm && "macos" === Qm)
              }((0, sX.isBlink)(), am, (0, sX.pageOperatingSystem)()) && !1 !== (await Xm).underwaterTwins, Ma = Fm, za(),
              function(mm, xm) {
                const Qm = mm,
                  {
                    requestCapture: am,
                    takeCapture: Xm
                  } = Qm;
                if ("function" !== typeof am || "function" !== typeof Xm) return;
                const Om = {
                  request() {
                    am.call(Qm, xm)
                  },
                  take() {
                    var mm;
                    return null !== (mm = Xm.call(Qm)) && void 0 !== mm ? mm : null
                  }
                };
                window[nY] = Om
              }(xm, Ym), xe = Ym, (0, QY.d)(Ym), py = !0;
            var Fm;
            const bm = performance.now();
            return My.boundAtMs = null !== (nm = (0, Ng.L)()) && void 0 !== nm ? nm : bm, zK = bm, My.indirectHangs = (0, Ng.z)(), My.restoresSkipped = (0, Ng.N)(), console.info(`${Jc} ${am} renderer bound at ${Math.round(bm)} ms`), !mm.isStopped
          }(Cm, qm, jm, bm, um, Am)) return null;
        hK = "webgl" === bm ? (0, Ia.f)(jm) : null;
        const Tx = hK;
        null !== Tx && (0, cY.m)((() => Tx.pD()));
        null !== hK && null !== tm && hK.ensure(tm).catch((mm => {
          console.warn(`${Jc} WebGL2's ${tm} look did not load: a join asks again`, mm)
        }));
        null !== bm && null !== Sm && (Xe = new zO(Sm, Jm, {
          runMid: mm => ie || HK ? na.Wb.Refused : Cm.renderMid(mm),
          midRefusal: mm => ie || HK ? MK : Cm.midRefusal(mm),
          inGame: () => Ee && aV() && rb()
        }));
        if (null !== bm) {
          var rx, dx, sx;
          (0, ix.t)(bm);
          const mm = function(mm, xm, Qm) {
            return {
              canvas: xm,
              maxTextureSize: sg,
              Fy: Qm,
              resize: (mm, xm, Qm) => {
                (0, xO.q)(na.Cb.Resize, 0, mm / Qm, xm / Qm, (0, xO.f)(Qm))
              },
              restoreSize: () => {
                const xm = (0, qQ.k)(mm);
                null !== xm && (0, xO.q)(na.Cb.Resize, 0, xm.cssWidth, xm.cssHeight, (0, xO.f)(xm.renderScale))
              },
              onFrameDrawn: mm => (Gg.add(mm), () => {
                Gg.delete(mm)
              })
            }
          }(Jm, Am, (() => !Cm.isStopped && aV()));
          ly = mm, Qm.e(288).then((() => Qm(39573))).then((xm => {
            let {
              devTools: Qm
            } = xm;
            Cm.isStopped || Qm.setHost(hg(mm))
          }), (mm => {
            console.warn(`${Jc} the developer tools didn't load: no captures this session`, mm)
          }));
          const xm = "webgpu" === bm && null !== (rx = null === Fm || void 0 === Fm || null === (dx = Fm.adapter) || void 0 === dx ? void 0 : dx.vendor) && void 0 !== rx ? rx : null;
          Qe = {
            backend: bm,
            canvas: Am,
            element: Jm,
            fallbackReason: null !== (sx = null === Fm || void 0 === Fm ? void 0 : Fm.reason) && void 0 !== sx ? sx : null,
            adapterVendor: xm
          }, ob();
          try {
            (0, Kn.K)(bm, Am, xm)
          } catch (mQ) {
            (0, Kn.M)("start", mQ), console.error(`${Jc} the quality steps didn't start`, mQ)
          }
        }
        const {
          storagePullBreaks: Gx,
          splitPassBreaks: hx
        } = await um;
        hx && console.warn(`${Jc} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Ux = function(mm, xm, Qm, am) {
          var Xm;
          const Om = null !== (Xm = null === mm || void 0 === mm ? void 0 : mm.reason) && void 0 !== Xm ? Xm : "none";
          return "compatibility_mode" === Om ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : KY.has(Om) ? {
            messageKey: xm ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Om && "override" === (null === mm || void 0 === mm ? void 0 : mm.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : "old_intel_driver" === Om || "old_intel_selftest" === Om ? {
            get messageKey() {
              return function(mm) {
                let {
                  drawCheckToCome: xm,
                  webGpuDefaultOff: Qm,
                  webGpuSettingOn: am
                } = mm;
                return xm && !Qm ? "shaderPack:failedWebGpuUnchecked" : Qm && !am ? "shaderPack:failedWebGpuMayMisdrawTurnOn" : "shaderPack:failedWebGpuMayMisdraw"
              }(am())
            },
            noAdapter: !1
          } : {
            messageKey: yY.has(Om) && !Qm ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Fm, (0, FQ.k)(), (0, VQ.b)(), (() => ({
          drawCheckToCome: "check" === (0, eQ.k)(),
          webGpuDefaultOff: yx.e.isWebGpuDefaultOff(),
          webGpuSettingOn: yx.e.get("clientEscMenuOptions").useWebGpu
        })));
        if ((0, SO.o)("webgpuloss")) {
          var Nx, wx;
          const mm = {
            backend: bm,
            reason: null !== (Nx = null === Fm || void 0 === Fm ? void 0 : Fm.reason) && void 0 !== Nx ? Nx : null,
            source: null !== (wx = null === Fm || void 0 === Fm ? void 0 : Fm.source) && void 0 !== wx ? wx : null,
            storagePullBreaks: Gx,
            noWebGpu: Ux.messageKey
          };
          (0, AY.d)((xm => {
            xm.noteWasmPick(mm)
          }))
        }
        const Bx = "webgpu" === bm || "webgl" === bm && (vY.e || (0, YY.q)());
        if (fK = (0, cx.d)(Bx ? Cm : null, Bx && null !== (nm = null === (gm = jc) || void 0 === gm ? void 0 : gm.pagePreviews().mF) && void 0 !== nm ? nm : null, Ux, ub, Fm, Bx ? hK : null), ie) return null;
        if (nx.reserveAtJoin((0, Xg.e)(null !== xx && void 0 !== xx ? xx : DX.i)), Cm.isStopped) return null;
        const lx = function() {
            const mm = (0, XY.f)();
            return null === mm ? null : new OY(mm)
          }(),
          qx = mm => {
            var xm, Qm;
            if (zc === Cm) {
              if (jK = WK, WK = performance.now(), LK = !1, null !== lx && void 0 !== lx && lx.skips(mm, rb())) return my++, void requestAnimationFrame(qx);
              if (null === (xm = Xe) || void 0 === xm || xm.animationFrame(mm), null !== ae) try {
                ae.animationFrame(mm)
              } catch (mQ) {
                db(mQ)
              }
              if (function(mm, xm) {
                  if (!xm || ie || HK || !XV() || !aV()) return !1;
                  const Qm = performance.now(),
                    am = mm.framePaces(Qm);
                  if (null !== ae) try {
                    ae.peeked(Qm, performance.now())
                  } catch (mQ) {
                    db(mQ)
                  }
                  return am
                }(Cm, Ee)) {
                var am;
                if (my++, Ae.animationFrame(WK, "paced", Ee), Cm.writePendingInput(), (0, jQ.e)(mm, Ib), Sb(!1, mm), null !== ae) try {
                  ae.framePaced()
                } catch (mQ) {
                  db(mQ)
                }
                return null === (am = Xe) || void 0 === am || am.afterAnimationFrame(mm, "paced", WK), void requestAnimationFrame(qx)
              }
              wb(Cm, Ee, "budget", !0, "animationFrame") && (Ae.animationFrame(WK, Cm.lastFrameKind, Ee), (0, uQ.i)(Cm.lastFrameKind) && aV() && (0, jQ.e)(mm, Ib), Sb(Ee && Ge, mm), Ue.frame(Cm.lastFrameKind, Ee && aV(), mm), Ne.frame(Cm.lastFrameKind, Ee && aV()), (0, uQ.e)(Cm.lastFrameKind) && (FQ.E.drew(), sQ.c.drew()), DV(Cm), nx.afterFrame(), null === (Qm = Xe) || void 0 === Qm || Qm.afterAnimationFrame(mm, Cm.lastFrameKind, WK), Rx.next())
            }
          },
          Rx = new wn({
            state: () => Ee ? null : function(mm) {
              var xm;
              return {
                inGame: null !== Ky || null !== ey || null !== Gy || null !== vK || null !== Jy,
                leaving: PF || ay,
                warming: mm.joinWarming,
                replay: (0, Lm.n)(),
                previewsDraw: !0 === (null === (xm = jc) || void 0 === xm ? void 0 : xm.pagePreviews().Fy),
                renderPending: py ? mm.headerWord(ga.gb.RenderPending) : 0
              }
            }(Cm),
            requestFrame: () => {
              requestAnimationFrame(qx)
            },
            beat: () => IV(Cm),
            watchWrites: mm => {
              Cm.rings.watchWrites(mm)
            },
            queuesLinks: () => py && !Cm.webGpu,
            hidden: () => document.hidden
          });
        JK = Rx, requestAnimationFrame(qx), Cm.warmBeforeJoin((0, hn.d)(null), Nn.e.Home), 0 === Ce && function(mm) {
          if (mm.has("inputLog") && (0, tn.f)((mm => {
              let {
                action: xm,
                down: Qm,
                press: am
              } = mm;
              console.info(`${An} input ${xm} ${Qm?"down":"up"} press ${am} at ${performance.now().toFixed(1)}`)
            })), mm.has("inputDump")) {
            const mm = [];
            Zn = mm, Object.assign(window, {
              bloxdInputDump: () => mm.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return tK = function(mm) {
          let xm = null;
          const Qm = () => {
              null !== xm && (clearInterval(xm), xm = null)
            },
            am = () => {
              var am;
              document.hidden ? xm ??= setInterval((() => {
                IV(mm) || Qm()
              }), wc) : (Qm(), null === (am = JK) || void 0 === am || am.wake())
            };
          return document.addEventListener("visibilitychange", am), am(), () => {
            Qm(), document.removeEventListener("visibilitychange", am)
          }
        }(Cm), Cm
      })(mm).then((mm => {
        var Qm;
        (xm(mK), nK(null !== mm), null !== mm ? (om = performance.now(), Im("ok"), Ze.reach("core_ready", performance.now())) : (wm(), Ze.done()), aK(mm), null === mm) ? null === (Qm = jc) || void 0 === Qm || Qm.pagePreviews().endSession(null === (0, Ex.p)()): EK("booted")
      }), (mm => {
        xm(mK), nK(!1), wm(), Ze.done(), aK(null), eV({
          site: kc,
          error: mm,
          header: null
        }, mK)
      }))
    }

    function nF() {
      const mm = xK;
      null !== mm && He().then((xm => {
        let {
          pageBuiltInAnimationPack: Qm
        } = xm;
        Qm().provide(mm)
      }), (mm => {
        console.warn(`${Jc} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, mm)
      }))
    }
    const gF = new class {
      constructor(mm) {
        this.deps = mm, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(mm, xm) {
        return this.load(mm, xm, 0)
      }
      async load(mm, xm, Qm) {
        var am;
        const Xm = ++this.latest,
          Om = this.deps.compiler;
        if (void 0 === xm || null === xm || "object" !== typeof xm || 0 === Object.keys(xm).length || null === Om) return this.drop(mm), !1;
        if ((null === (am = this.held) || void 0 === am ? void 0 : am.module) === mm && (0, ba.Xc)(this.held.files, xm)) return !1;
        try {
          const [Qm, am] = await Promise.all([Om(), this.deps.builtIns()]);
          if (Xm !== this.latest) return !1;
          const nm = await Qm(xm, Pa, {
            builtIns: am
          });
          if (Xm !== this.latest) return !1;
          const gm = this.call(mm, nm);
          if (void 0 === gm) throw new ua("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: mm,
              files: xm
            },
            function(mm) {
              for (let xm = 0; xm + 2 < mm.length; xm += 3) {
                ("error" === mm[xm] ? console.error : console.warn)(`Animation for the texture pack: ${mm[xm+1]}: ${mm[xm+2]}`)
              }
            }(gm), !0
        } catch (gm) {
          var nm;
          if (Xm !== this.latest) return !1;
          this.drop(mm), 0 === Qm && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", gm);
          const am = (null !== (nm = this.deps.retryAfterMs) && void 0 !== nm ? nm : Da)[Qm];
          return void 0 === am || gm instanceof ua || (0, Va.j)(mm) || setTimeout((() => {
            Xm === this.latest && this.load(mm, xm, Qm + 1)
          }), am), !1
        }
      }
      call(mm, xm) {
        try {
          return mm.kp(xm)
        } catch (Qm) {
          throw (0, Va.l)(mm, Qm), Qm
        }
      }
      clear(mm) {
        this.latest++, this.drop(mm)
      }
      drop(mm) {
        const xm = this.held;
        if (this.held = null, (null === xm || void 0 === xm ? void 0 : xm.module) === mm && !(0, Va.j)(mm)) try {
          this.call(mm, null)
        } catch {}
      }
    }({
      compiler: Ka.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: mm
        } = await He();
        return mm().whenSet()
      },
      warn: ub
    });
    async function YF(mm, xm) {
      let am = !1;
      await vF({
        matchmake: async () => {
          const {
            guestJoinTarget: Xm,
            guestJoinWithPack: Om
          } = await Qm.e(161).then((() => Qm(55899)));
          return am ? Xm(mm, xm, Jb()) : (am = !0, Om(mm, xm, (xm => Ab(mm, xm)), Jb))
        },
        onFailure: mm => {
          (0, AX.showJoinFailure)(mm, mK)
        },
        rejoin: fF,
        invalidateTrafficCode: hF
      })
    }
    async function vF(mm) {
      var xm;
      let {
        matchmake: Qm,
        onFailure: Xm,
        rejoin: Om,
        invalidateTrafficCode: nm,
        pageReady: gm,
        signal: Ym
      } = mm;
      const cm = () => !0 === (null === Ym || void 0 === Ym ? void 0 : Ym.aborted);
      let Km;
      null === (xm = Le) || void 0 === xm || xm.cancel();
      const ym = Dg.b.rejoinHold();
      Fy = null, qb(), (0, GX.e)();
      const em = (0, rX.gb)("wasm", SV);
      let Fm = !1,
        bm = performance.now();
      try {
        if (!await gK) return {
          kind: "stopped"
        };
        if (cm()) return {
          kind: "bQ"
        };
        mF().catch((() => {}));
        let mm = await Qm();
        var Dm, um;
        if (bm = performance.now(), !cm()) oV(null !== (Dm = null === (um = mm.target.session) || void 0 === um ? void 0 : um.gameNameWithVariation) && void 0 !== Dm ? Dm : null);
        const xm = () => performance.now() - mm.matchedAt <= mm.freshMs,
          am = yF(mm.target).catch((() => {}));
        if (xm() && !cm() && (Km = new zn(mm.target, {
            signal: Ym
          })), cm()) {
          if (ze) return {
            kind: "bQ"
          }
        } else yV();
        const Xm = performance.now();
        let nm = () => {};
        cm() || (nm = function(mm, xm) {
          Bm(), mm || dm || null !== rm && "ok" !== rm || (dm = !0, (0, Vm.db)("wasm_boot_wait", performance.now(), `${Tm}:${xm()}:${(0,tm.f)()}`)), fm++;
          let Qm = !1;
          return () => {
            Qm || (Qm = !0, fm--)
          }
        }(QK, Bx.k), null === Ym || void 0 === Ym || Ym.addEventListener("abort", nm, {
          once: !0
        }));
        const ym = await OK;
        if (nm(), null === Ym || void 0 === Ym || Ym.removeEventListener("abort", nm), null === ym) return {
          kind: "stopped"
        };
        var Pm;
        if (function(mm) {
            var xm, Qm;
            if (Jm.c.markGameEngineConstructed(), Sm) return;
            Sm = !0;
            const am = Math.max(mm, null !== (xm = Zm) && void 0 !== xm ? xm : mm);
            (0, Am.e)("ready", Math.max(0, (null !== (Qm = km) && void 0 !== Qm ? Qm : am) - am) / 1e3)
          }(Xm), cm() || (null !== km && null !== om ? (0, Vm.db)("wasm_core_ready", om) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), mm.target.session && FK(mm.target.session.gameNameWithVariation)), await am, !xm() && !cm()) null === (Pm = Km) || void 0 === Pm || Pm.rematched(), mm = await Qm(), bm = performance.now();
        if (cm()) return {
          kind: "bQ"
        };
        const em = await async function(mm) {
          var xm, Qm, am;
          let {
            signal: Xm,
            rejoin: Om = null,
            early: nm,
            pageReady: gm
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Xm && void 0 !== Xm && Xm.aborted) throw new DOMException("the join was left", "AbortError");
          const Ym = (cm = dy, Km = performance.now(), null !== cm && Km - cm < sn);
          var cm, Km;
          dy = null;
          const ym = new AbortController,
            em = null !== (xm = null === (Qm = mm.session) || void 0 === Qm ? void 0 : Qm.gameNameWithVariation) && void 0 !== xm ? xm : null;
          oV(em), VF({
            controller: ym,
            game: em
          }), sy = null, null === (am = Uy) || void 0 === am || am.abort(), Uy = null, wy = !1, Iy = null, Ey.clear();
          const Fm = () => {
            (0, OQ.l)(ym, (0, OQ.h)(Xm))
          };
          null === Xm || void 0 === Xm || Xm.addEventListener("abort", Fm, {
            once: !0
          }), yV();
          try {
            var bm, Dm, um, Pm, tm, Jm, Am, Zm;
            const xm = await OK;
            if (null === xm || xm.isStopped || ie) throw new Error("no core is running to join a game with");
            const Qm = (0, hn.d)(null !== (bm = null === (Dm = mm.session) || void 0 === Dm ? void 0 : Dm.gameNameWithVariation) && void 0 !== bm ? bm : null);
            let am = cF(null !== (um = null === nm || void 0 === nm ? void 0 : nm.answered()) && void 0 !== um ? um : null);
            if (xm.warmBeforeJoin(Qm, Nn.e.Play, am), mm.session && null !== fK) {
              const xm = await FF(fK.join(mm.session.gameNameWithVariation), ym.signal);
              if ((0, SO.o)("webgpuloss")) {
                const Qm = mm.session.gameNameWithVariation,
                  am = fK.couldntRunInJoinedGame();
                (0, AY.d)((mm => mm.noteWasmJoin(Qm, xm, am)))
              }
              if (null !== xm) throw new cx.b(xm)
            } else null !== fK && await FF(fK.joinWithoutGame(), ym.signal);
            xm.setAmbient((om = UK(), lX({
              flagOn: (0, IX.g)(),
              forced: (0, IX.i)(),
              gpuOff: (0, EX.b)(),
              mobile: "undefined" !== typeof window && (0, sX.isMobile)(),
              preset: om,
              debug: (0, IX.e)(),
              tier: (0, IX.k)(),
              armB: (0, IX.b)()
            }))), ja(UK());
            const [, , , {
              joinRoom: Xm
            }] = await FF((0, mQ.c)(Promise.all([(0, Hm.h)(xm), yF(mm), null === gm || void 0 === gm ? void 0 : gm(), mF(), NK()]), ym.signal), ym.signal);
            (0, Vm.db)("wasm_join_ready", performance.now());
            const cm = mm.session,
              Km = cm ? {
                ...wF,
                attachSocket: xm => {
                  const Qm = iF(xm, mm.endpoint);
                  var am;
                  null !== Qm && (Dy = {
                    conn: Qm,
                    info: cm
                  }, null === (am = uy) || void 0 === am || am(cm.playerDbId));
                  return Qm
                }
              } : wF,
              em = (0, mQ.e)(ym.signal),
              Fm = {
                ...Km,
                attachSocket: mm => (em(), Km.attachSocket(mm)),
                seatTaken: mm => {
                  const Xm = cF(mm);
                  ey === ym && Xm !== am && (am = Xm, xm.warmBeforeJoin(Qm, Nn.e.Play, Xm))
                }
              },
              km = await Xm(Fm, mm, {
                signal: ym.signal,
                early: nm
              }).finally(em).catch((mm => {
                throw function(mm) {
                  if (!(mm instanceof xx.d)) return mm;
                  if ("roomError" === mm.stage && null !== Iy) return KF(new xx.d(mm.message, mm.stage, mm.code, Iy), mm);
                  const xm = "closed" === mm.stage && null !== Gy ? Ey.get(Gy.conn) : void 0;
                  return void 0 === xm ? mm : KF(new xx.d(mm.message, mm.stage, xm.code, null, mm.socketOpened), mm)
                }(mm)
              }));
            if (ey !== ym) throw km.leave(), new DOMException("the join was left", "AbortError");
            ZF(km), (0, Jg.d)().join(), null === (Pm = bK) || void 0 === Pm || Pm.newGame();
            const Sm = function(mm, xm) {
              var Qm, am;
              const {
                session: Xm
              } = mm, Om = void 0 === Xm ? mm.joinOptions.lobbyName : Xm.lobbyName;
              return {
                endpoint: mm.endpoint,
                game: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.gameNameWithVariation) && void 0 !== Qm ? Qm : mm.roomName,
                lobby: String(null !== Om && void 0 !== Om ? Om : null),
                sessionId: xm,
                postCookies: null !== (am = mm.postCookies) && void 0 !== am ? am : null
              }
            }(mm, km.seat.sessionId);
            yy.set(km, Sm), Wn(Sm);
            const Tm = performance.now(),
              rm = {
                conn: km.conn,
                rejoin: Om,
                game: null !== (tm = null === (Jm = mm.session) || void 0 === Jm ? void 0 : Jm.gameNameWithVariation) && void 0 !== tm ? tm : "",
                joinedAt: Tm,
                rejoinedAt: Ym ? Tm : null,
                overflow: null
              };
            ty = rm,
              function(mm, xm) {
                HF();
                const Qm = {
                  route: new aY(xm, mF),
                  roomId: mm.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new FX({
                    reconnect: (mm, xm, am, Xm) => async function(mm, xm, Qm, am, Xm) {
                      const {
                        roomId: Om,
                        roomToken: nm
                      } = xb(mm, xm), gm = zc;
                      if (null === gm || gm.isStopped || ie) throw new Error("no core is running to resume the game on");
                      const [{
                        resumeRoom: Ym
                      }, cm] = await FF(Promise.all([mF(), mm.route.next(Qm)]), Qm), {
                        endpoint: Km,
                        asked: ym,
                        sharesConnection: em,
                        maybeSlow: Fm
                      } = cm;
                      ym && Xm();
                      const bm = {
                        ...wF,
                        attachSocket: xm => Jy !== mm || 0 === mm.heldConn ? (xm.close(), null) : iF(xm, Km, !0)
                      };
                      try {
                        const xm = await Ym(bm, Km, Om, nm, {
                          signal: Qm,
                          onAttached: () => {
                            am(Fm)
                          },
                          sharesQuestionConnection: em
                        });
                        return mm.route.onSeatTaken(Km), xm
                      } catch (Vm) {
                        throw mm.route.onAttemptFailed(Km, Vm), Vm
                      }
                    }(Qm, mm, xm, am, Xm),
                    releaseSeat: mm => {
                      !async function(mm, xm) {
                        const {
                          roomId: Qm,
                          roomToken: am
                        } = xb(mm, xm);
                        try {
                          const {
                            leaveHeldSeat: xm
                          } = await mF();
                          await xm(mm.route.endpoint, Qm, am)
                        } catch (Xm) {
                          console.warn(`${Jc} the held seat of a game left while it reconnected couldn't be released`, Xm)
                        }
                      }(Qm, mm)
                    },
                    isLive: () => Jy === Qm && null !== ty && !ie,
                    PU: mm => {
                      ry = mm, RF()
                    },
                    onReconnected: mm => {
                      ! function(mm, xm) {
                        const Qm = Ky;
                        if (null !== Qm && Qm !== mm) {
                          const am = yy.get(Qm);
                          void 0 !== am && yy.set(mm, {
                              ...am,
                              endpoint: xm
                            }), re === Qm && (re = mm),
                            function(mm, xm) {
                              pQ === mm && (pQ = xm)
                            }(Qm, mm), be.resumed(Qm, mm), Qm.detach()
                        }
                        ZF(mm)
                      }(mm, Qm.route.endpoint)
                    },
                    onLanded: () => {
                      Qm.route.onDropEnded("back")
                    },
                    onGaveUp: (mm, xm) => {
                      ! function(mm, xm, Qm) {
                        var am, Xm;
                        console.warn(`${Jc} gave up reconnecting (${Qm.reason}, ${Qm.attempts} attempts)`, Qm.lastError), (0, AX.reportReconnectGaveUp)(Qm, mK);
                        const Om = null !== (am = null === (Xm = ty) || void 0 === Xm ? void 0 : Xm.rejoin) && void 0 !== am ? am : null;
                        mb(mm, "gaveUp"), oF();
                        const nm = {
                          code: mm.dropCode,
                          name: null,
                          reason: fc,
                          canReconnect: !xm,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        NF(nm, xm ? null : Om, !1, {
                          reasonKey: hc,
                          canPlayAgain: xm
                        })
                      }(Qm, mm, xm)
                    }
                  })
                };
                Jy = Qm, null !== Ay && Ay.conn === mm.conn && Qm.resume.onInitialInfo(Ay)
              }(km, mm.endpoint), performance.mark(mY.i), null === (Am = ne) || void 0 === Am || Am.joined(), null === (Zm = ge) || void 0 === Zm || Zm.joined(), (0, Vm.db)("wasm_joined", Tm), Ze.reach("joined", Tm), xm.warmBeforeJoin(new Uint32Array, Nn.e.Joined), setTimeout((() => {
                Ky === km && (0, Vm.r)()
              }), 0), nF(), console.info(`${Jc} joined ${mm.roomName} as ${km.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const dm = sy;
            sy = null, null !== dm && rF(rm, dm.mask, dm.frames);
            const sm = Ey.get(km.conn);
            return Ey.clear(), void 0 !== sm && (ZF(null), UF(km.conn, sm.code, sm.reason)), km
          } finally {
            var km;
            null === Xm || void 0 === Xm || Xm.removeEventListener("abort", Fm), ey === ym && AF(Ky, null), (null === (km = Gy) || void 0 === km ? void 0 : km.join) === ym && (Gy = null)
          }
          var om
        }(mm.target, {
          signal: Ym,
          rejoin: Om(mm.target),
          early: Km,
          pageReady: gm
        });
        return Fm = !0, {
          kind: "joined",
          game: em
        }
      } catch (Gm) {
        if (Gm instanceof DOMException && "AbortError" === Gm.name || cm()) return {
          kind: "bQ"
        };
        if (ie) return {
          kind: "stopped"
        };
        if (wy && (wy = !1, await nm().catch((mm => {
            console.warn(`${Jc} the cached traffic code could not be dropped`, mm)
          }))), !ze && null === await OK) return {
          kind: "stopped"
        };
        if (Gm instanceof cx.b) return Xm(Gm, performance.now() - bm), {
          kind: "failed",
          error: Gm,
          reloading: !1
        };
        const mm = Gm instanceof xx.d && Gm.code === am.c.outdatedVersion.code,
          xm = () => null === Ky,
          Qm = await BV({
            site: AX.JOIN_SITE,
            error: Gm,
            outdated: mm
          }, (() => {
            Xm(Gm, performance.now() - bm)
          }), {
            stillWanted: xm
          });
        return {
          kind: "failed",
          error: Gm,
          reloading: Qm
        }
      } finally {
        var sm;
        Fm || em.end(), Dg.b.releaseHold(ym);
        const mm = null === (sm = Km) || void 0 === sm ? void 0 : sm.release();
        mm && (0, AX.reportUnusedSeat)(mm, mK)
      }
    }

    function cF(mm) {
      return mm ? function(mm, xm) {
        const Qm = mm.room.metadata;
        if ("object" !== typeof Qm || null === Qm || !("lightingOverride" in Qm)) return;
        const am = Qm.lightingOverride;
        return "boolean" === typeof am ? am : null === am ? xm : void 0
      }(mm, yx.e.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function KF(mm, xm) {
      return mm.stack = xm.stack, mm
    }

    function yF(mm) {
      return mm.session ? eK.forJoin(mm.session.gameNameWithVariation) : Promise.resolve()
    }

    function eF(mm, xm) {
      eK.ahead(mm, xm)
    }

    function FF(mm, xm) {
      return (0, OQ.u)(xm), new Promise(((Qm, am) => {
        const Xm = () => {
          am((0, OQ.h)(xm))
        };
        xm.addEventListener("abort", Xm, {
          once: !0
        }), mm.then((mm => {
          xm.removeEventListener("abort", Xm), Qm(mm)
        }), (mm => {
          xm.removeEventListener("abort", Xm), am(mm)
        }))
      }))
    }

    function bF() {
      VF(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function VF(mm) {
      var xm, Qm, am;
      let Xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Om;
      (null !== Ky && JF(), pb(null === mm ? "left" : "replaced"), null === mm && Ze.done(), null === (xm = ge) || void 0 === xm || xm.left(), function() {
        const mm = Jy;
        null !== mm && mb(mm, "left")
      }(), null === vK || vK.left) || (vK.left = !0, null === (Om = (0, Hm.g)()) || void 0 === Om || Om.socketLeft(), (0, Fm.r)({
        websocketUrl: null
      }));
      ey && (0, OQ.l)(ey, new DOMException("the join was left", "AbortError")), oF(null !== mm), null === (Qm = fK) || void 0 === Qm || Qm.leave();
      const nm = Ky;
      null !== mm && Dg.b.setGame(mm.game), AF(null, null !== (am = null === mm || void 0 === mm ? void 0 : mm.controller) && void 0 !== am ? am : null), (0, Jg.d)().leave(Xm), null === nm || void 0 === nm || nm.leave(), null === mm && (PF = !0, tF()), kF(0), (0, Rx.c)()
    }

    function DF() {
      return null !== zc && 0 !== (zc.headerWord(ga.gb.LoadSteps) & ga.ub.PlayerBound) && XV() && !Ue.isShown()
    }

    function uF() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const xm = performance.now();
      return (0, XX.n)(mm, xm - fy, xm - hy)
    }
    let PF = !1;

    function tF() {
      const mm = zc;
      !PF || HK || Ee || (PF = !1, ie || null === mm || mm.isStopped || mm.releaseLeftGame())
    }

    function JF() {
      if (null !== ae) try {
        ae.joinedGameChanging()
      } catch (mm) {
        db(mm)
      }
    }

    function AF(mm, xm) {
      var Qm, am, Xm;
      if (null !== xm && xm !== ey && (fe = document.hidden), null === mm) he.end(), iy.left();
      else if (null === Ky) {
        var Om;
        he.join(DF), iy.joined(performance.now(), !0 === (null === (Om = fK) || void 0 === Om ? void 0 : Om.runsInJoinedGame()))
      }
      mm !== Ky && (JF(), null !== Ky && re !== mm && (! function() {
        try {
          (0, Kn.n)()
        } catch (mm) {
          (0, Kn.M)("frame", mm), console.error(`${Jc} the quality steps stopped`, mm)
        }
      }(), null === (am = Je) || void 0 === am || am.left(), Je = null));
      (Ky = mm, ey = xm, null === (Qm = kK) || void 0 === Qm || Qm.setPlaying(null !== Ky || null !== ey), null !== Ky || null !== ey) && (null === (Xm = JK) || void 0 === Xm || Xm.wake());
      de.joined(mm), null === Ky && null === ey || (PF = !1), null === Ky && null === ey && Dg.b.setGame(void 0)
    }

    function ZF(mm) {
      AF(mm, ey)
    }

    function kF(mm) {
      const xm = zc;
      return null !== Bc && !ie && null !== xm && !xm.isStopped && (!!Bc(xx.h, 0, (0, xx.B)(mm)) && (ay = !0, 0 === mm || HK || wb(xm, !1, "all"), !0))
    }

    function oF() {
      var mm, xm;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, rX.j)();
      const Qm = null !== (mm = null === (xm = ty) || void 0 === xm ? void 0 : xm.overflow) && void 0 !== mm ? mm : null;
      ty = null, null !== Qm && (0, AX.reportEventOverflow)(Qm, mK)
    }

    function SF() {
      null !== Ky || null !== ey ? bF(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : WF()
    }

    function TF(mm, xm) {
      console.warn(`${Jc} the event buffer refused records in ${xm} frames (categories ${mm})`), ie || (null !== ty ? rF(ty, mm, xm) : null !== ey && function(mm, xm, Qm) {
        var am;
        const Xm = function(mm, xm) {
          return null === mm ? "drop" : mm.activated ? "keep" : 0 !== (xm & ga.V.NetSession) ? "fail" : "drop"
        }((null === (am = Gy) || void 0 === am ? void 0 : am.join) === mm ? Gy : null, xm);
        "keep" === Xm ? sy = {
          mask: xm,
          frames: Qm
        } : "fail" === Xm && (0, OQ.l)(mm, new Error("the join's net session was lost to an event overflow"))
      }(ey, mm, xm))
    }

    function rF(mm, xm, Qm) {
      const am = mm.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      am.frames += Qm, am.acks++, am.mask |= xm;
      const Xm = function(mm, xm, Qm) {
        if (0 === (mm & ga.V.NetSession)) return "none";
        const am = null !== xm.rejoinedAt && Qm - xm.rejoinedAt < Gn;
        return null === xm.rejoin || am ? "fail" : "rejoin"
      }(xm, mm, performance.now());
      "none" !== Xm && queueMicrotask((() => {
        if (ty !== mm) return;
        const xm = "rejoin" === Xm && uF();
        am.outcome = xm ? "rejoined" : "failed", NF(function(mm, xm) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: mm,
            automaticallyReconnect: xm,
            requiresRefresh: !1
          }
        }(null !== mm.rejoin, xm), mm.rejoin, xm), bF(), xm && (dy = performance.now())
      }))
    }

    function dF() {
      Ie && function(mm, xm) {
        let {
          mesh: Qm,
          worldgen: am,
          modelPool: Xm
        } = mm;
        "landingPage" === xm ? (null === Qm || void 0 === Qm || Qm.stopWorkers(), null === am || void 0 === am || am.stopWorker(), null === Xm || void 0 === Xm || Xm.stopWorkers()) : ((0, yx.k)(xm) || "inGame" === xm) && (null === Qm || void 0 === Qm || Qm.restartWorkers(), null === Xm || void 0 === Xm || Xm.startWorkers())
      }({
        mesh: bK,
        worldgen: KK,
        modelPool: oK
      }, yx.e.get("gameState"))
    }

    function sF(mm) {
      var xm;
      (Ee = mm, mm) && (null === (xm = JK) || void 0 === xm || xm.wake());
      Be && GF(Be, mm), tF()
    }

    function GF(mm, xm) {
      mm.style.visibility = xm ? "visible" : "hidden"
    }

    function fF(mm) {
      var xm;
      const Qm = mm.roomName,
        am = null !== (xm = mm.joinOptions.lobbyName) && void 0 !== xm ? xm : null;
      return () => {
        YF(Qm, am)
      }
    }

    function hF() {
      return Qm.e(161).then((() => Qm(55899))).then((mm => {
        let {
          invalidateGuestTrafficCode: xm
        } = mm;
        return xm()
      })).catch((mm => {
        console.warn(`${Jc} the cached traffic code could not be dropped`, mm)
      }))
    }

    function UF(mm, xm, Qm) {
      var Xm, Om, nm;
      let gm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (ie) return;
      if ((null === (Xm = ty) || void 0 === Xm ? void 0 : Xm.conn) !== mm) return void(null !== ey && Ey.set(mm, {
        code: xm,
        reason: Qm
      }));
      pb("lost");
      const Ym = (null === (Om = re) || void 0 === Om ? void 0 : Om.conn) !== mm,
        {
          rejoin: cm,
          game: Km,
          joinedAt: ym
        } = ty;
      oF(), HF();
      const em = (0, Rm.d)(xm, (0, In.f)(mm));
      if (console.info(`${Jc} the game's connection closed with code ${xm} (${null!==(nm=em.name)&&void 0!==nm?nm:"unrecognised"})`), xm === am.c.gameOrPluginKick.code || gm || (0, AX.reportDisconnect)(em, mK, {
          closeReason: Qm,
          sinceJoinedMs: performance.now() - ym,
          game: Km
        }), em.requiresRefresh) {
        const mm = "outdatedVersion" === em.name,
          Qm = new Error(`the game's connection closed with code ${xm}`),
          am = () => null === ty && null === ey;
        return void BV({
          site: AX.JOIN_SITE,
          error: Qm,
          outdated: mm
        }, (() => {
          am() && NF(em, null, !1)
        }), {
          stillWanted: am
        })
      }
      const Fm = em.canReconnect ? cm : null,
        bm = null !== Fm && (em.automaticallyReconnect || Ym && fe && "inactivity" === em.name) && uF(xm);
      NF(em, Fm, bm)
    }

    function NF(mm, xm, Qm) {
      var Xm;
      let Om = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Me) return;
      Dg.b.unwantedLeave(Qm && null !== xm && 0 === Ny.size), null === (Xm = Uy) || void 0 === Xm || Xm.abort();
      const nm = new AbortController;
      Uy = nm;
      const gm = null === xm ? null : () => {
        nm.signal.aborted || (nm.abort(), xm())
      };
      if (Qm && null !== gm) {
        const xm = mm.code === am.c.roomOutOfMemory.code;
        fy = performance.now(), xm && (hy = fy);
        const Qm = new iQ.e(XX.e, (() => {
          fy = performance.now(), xm && (hy = fy), gm()
        }));
        nm.signal.addEventListener("abort", (() => {
          Qm.stop()
        }))
      }
      const Ym = {
        code: mm.code,
        name: mm.name,
        reason: mm.reason,
        reasonKey: Om.reasonKey,
        reconnect: gm,
        reconnecting: Qm,
        requiresRefresh: mm.requiresRefresh,
        canPlayAgain: Om.canPlayAgain
      };
      if (Ny.size > 0)
        for (const am of [...Ny]) try {
          am(Ym)
        } catch (cm) {
          console.error(`${Jc} an unwanted-leave listener threw`, cm)
        } else fx((0, kx.j)(mm, null !== gm, Qm), nm.signal).then((xm => {
          xm && (null !== gm ? gm() : mm.requiresRefresh && (0, Kx.g)())
        }))
    }
    const wF = {
      attachSocket: mm => iF(mm),
      onConnection: mm => (By.add(mm), () => {
        By.delete(mm)
      }),
      sendRaw: (mm, xm) => {
        const Qm = vK;
        return null !== Qm && Qm.conn === mm && gV(Qm, xm)
      },
      leaveRoom: kF,
      closeSocket: mm => {
        var xm;
        (null === (xm = vK) || void 0 === xm ? void 0 : xm.conn) === mm && WF()
      },
      flushNet: jF
    };

    function IF(mm) {
      var xm;
      let {
        aux: Qm,
        payload: am
      } = mm;
      null === (xm = zc) || void 0 === xm || xm.queueOptions(Qm, am)
    }

    function EF(mm, xm) {
      IF(function(mm, xm) {
        return Rg = mm ? {
          preventMovement: xm
        } : null, mm ? Hg(xm) : {
          aux: na.jc.AdEnd,
          payload: Cg
        }
      }(mm, xm))
    }

    function BF(mm) {
      var xm;
      Yy = mm, null === (xm = zc) || void 0 === xm || xm.setUiPrefs(mm)
    }

    function pF(mm, xm) {
      Hc.setMaster(mm, xm)
    }

    function lF(mm) {
      var xm;
      vy = mm, null === (xm = zc) || void 0 === xm || xm.setEnvPrefs(mm)
    }

    function MF(mm) {
      var xm;
      cy = mm, null === (xm = zc) || void 0 === xm || xm.setLookPrefs(mm)
    }

    function iF(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(mm.url).origin,
        am = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (mm.readyState === WebSocket.CLOSING || mm.readyState === WebSocket.CLOSED) return console.warn(`${Jc} a closing or closed socket can't be attached`), null;
      const Xm = zc;
      if (!Xm || Xm.isStopped) return console.warn(`${Jc} no core is running to attach a socket to`), mm.close(), null;
      if (null === (0, Hm.g)()) return console.warn(`${Jc} the game has not started to attach a socket to`), mm.close(), null;
      if (pK > na.H) return console.warn(`${Jc} this core has attached all the sockets it can; reload to play on`), mm.close(), null;
      if (ay && !HK && (wb(Xm, !1, "all"), Xm.isStopped || ie)) return mm.close(), null;
      WF();
      const Om = pK++;
      if (!Ob(Xm, "open", Om, am ? na.hc.Resume : 0)) return mm.close(), null;
      am || (gy = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        cK: Xm.headerWord(ga.gb.PingSent)
      }, Cx.d.reset()), Gy = null === ey ? null : {
        join: ey,
        conn: Om,
        activated: !1
      }, mm.binaryType = "arraybuffer";
      const nm = new bX((() => {
          ! function(mm, xm, Qm) {
            const am = vK !== xm || mm.isStopped ? null : LF(xm, sc);
            if (null === am) return;
            am.held.route.onSilent(Qm), xm.detach(), vK = null, zF(mm, xm, sc, "", !0), xm.ws.close()
          }(Xm, gm, nm)
        })),
        gm = {
          ws: mm,
          conn: Om,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: am,
          token: null,
          detach: () => {
            nm.dispose(), mm.removeEventListener("message", Ym), mm.removeEventListener("open", cm), mm.removeEventListener("close", Km)
          }
        },
        Ym = mm => {
          if (mm.data instanceof ArrayBuffer) {
            var xm, Qm;
            const Ym = new Uint8Array(mm.data);
            var am;
            if (nm.heard(), (null === (xm = ty) || void 0 === xm ? void 0 : xm.conn) === Om) null === (am = Jy) || void 0 === am || am.route.onHeard(nm.heardForMs);
            gy.lastMessageAt = performance.now(), gy.bytes += Ym.byteLength, gm.token = null !== (Qm = (0, VX.d)(Ym)) && void 0 !== Qm ? Qm : gm.token,
              function(mm, xm, Qm) {
                sV(mm, (() => {
                  mm.rings.net.writeFrame(xm, Qm) || mm.crash(Ca.o, `a socket frame of ${Qm.byteLength} bytes did not fit the net-in ring`)
                }));
                const am = mm.rings.net.cursor >= dc;
                !wV() && (am || mm.netWrittenSinceFrame >= rc) && wb(mm, !1, document.hidden ? "all" : "budget", !0, "socket");
                EV(mm)
              }(Xm, Om, Ym)
          }
        },
        cm = () => {
          am || (0, Vm.db)("wasm_socket_open", performance.now());
          for (const xm of gm.pending.splice(0)) mm.send(xm);
          gm.pendingBytes = 0
        },
        Km = mm => {
          if (vK === gm && Xm.rings.net.cursor > 0 && wb(Xm, !1, "all"), vK === gm) {
            if (gm.detach(), vK = null, zF(Xm, gm, mm.code, mm.reason) || qF(Xm, gm)) return;
            Ob(Xm, "close", Om), CF(Om, gm.left), UF(Om, mm.code, mm.reason)
          }
        };
      return mm.addEventListener("message", Ym), mm.addEventListener("open", cm), mm.addEventListener("close", Km), vK = gm, null === (xm = (0, Hm.g)()) || void 0 === xm || xm.socketAttached(Om), (0, Fm.r)({
        websocketUrl: Qm
      }), Om
    }

    function WF() {
      const mm = vK;
      if (!mm) return;
      const xm = zc,
        Qm = mm.resume;
      Qm && (jF(), vK !== mm) || (vK = null, mm.detach(), mm.ws.close(), null !== xm && (qF(xm, mm) || Qm && zF(xm, mm, Gc)) || (null !== xm && Ob(xm, "close", mm.conn), CF(mm.conn, mm.left)))
    }

    function jF() {
      const mm = zc;
      null !== mm && !mm.isStopped && !ie && !HK && mm.rings.net.cursor > 0 && wb(mm, !1, "all")
    }

    function qF(mm, xm) {
      var Qm;
      if (!xm.resume) return !1;
      const am = Jy;
      return null !== am && null !== xm.token && "" !== xm.token && (am.pendingHold = {
        conn: xm.conn,
        token: `${am.roomId}:${xm.token}`,
        silent: !1
      }), Ob(mm, "close", xm.conn), null === (Qm = (0, Hm.g)()) || void 0 === Qm || Qm.socketDetached(xm.conn), !0
    }

    function zF(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Om = LF(xm, Qm);
      if (null === Om) return !1;
      const {
        held: nm,
        token: gm,
        game: Ym,
        joinedAt: cm
      } = Om;
      if (!Ob(mm, "close", xm.conn, na.J.Held)) return !0;
      console.warn(`${Jc} the game's connection ${Xm?"went silent":`dropped with code ${Qm}`}, holding it`);
      const Km = {
        closeReason: am,
        sinceJoinedMs: performance.now() - cm,
        game: Ym
      };
      return (0, AX.reportDisconnect)((0, Rm.d)(Qm), mK, Km, Xm ? "silent" : void 0), nm.heldConn = xm.conn, nm.dropCode = Qm, nm.pendingHold = {
        conn: xm.conn,
        token: `${nm.roomId}:${gm}`,
        silent: Xm
      }, HK || wb(mm, !1, "all"), !0
    }

    function LF(mm, xm) {
      const Qm = Jy,
        Xm = ty,
        Om = mm.token;
      return null === Qm || null === Xm || ie || mm.left || Xm.conn !== mm.conn || null === Om || "" === Om ? null : (0, am.h)(xm) && Qm.resume.canHoldSeat() ? {
        held: Qm,
        token: Om,
        game: Xm.game,
        joinedAt: Xm.joinedAt
      } : null
    }

    function CF(mm, xm) {
      var Qm;
      null === (Qm = (0, Hm.g)()) || void 0 === Qm || Qm.closeGame(mm), (0, Lg.b)().close(mm), xm || (0, Fm.r)({
        websocketUrl: null
      })
    }

    function RF() {
      const mm = ry;
      if (null === mm) return;
      const xm = (0, Hm.g)();
      ie || null === xm || xm.PU(mm) ? ry = null : performance.now() - Xy.pause >= Nc && (Xy.pause = performance.now(), console.warn(`${Jc} the cmd ring had no room for SetPaused(${mm}): written before the next frame`))
    }

    function HF() {
      const mm = Jy;
      Jy = null, null === mm || void 0 === mm || mm.resume.dispose()
    }

    function mb(mm, xm) {
      var Qm, am;
      const {
        heldConn: Xm
      } = mm, Om = mm.resume.resumingConn;
      mm.heldConn = 0, mm.pendingHold = null, Jy === mm && (Jy = null), mm.route.onDropEnded("left" === xm ? "left" : "lost"), "left" === xm ? mm.resume.leave() : mm.resume.dispose(), 0 === Ty || (null === (Qm = vK) || void 0 === Qm ? void 0 : Qm.conn) !== Ty || "left" === xm && (null === (am = Ky) || void 0 === am ? void 0 : am.conn) === Ty || Xb(Ty), "gaveUp" === xm && 0 !== Om && Xb(Om), 0 !== Xm && "refused" !== xm && (console.info(`${Jc} the game held through its drop ${"left"===xm?"was left":"is given up"}`), null === zc || zc.isStopped || Ob(zc, "close", Xm), CF(Xm, !1))
    }

    function xb(mm, xm) {
      const Qm = xm.indexOf(":");
      return {
        roomId: Qm < 0 ? mm.roomId : xm.slice(0, Qm),
        roomToken: xm.slice(Qm + 1)
      }
    }

    function Qb(mm) {
      (0, Pm.logClientMeasurement)("join_preload", mm, {
        client: "wasm"
      })
    }

    function ab(mm) {
      var xm;
      Ay = mm;
      const Qm = mm.replayOffer && Sy !== mm.conn;
      oy = Qm ? mm.conn : 0, Zy = Qm || ky.has(mm.conn) ? 0 : mm.conn, pm.admitted(), mm.conn === Ty && (Ty = 0);
      const am = Jy;
      null !== am && (null === (xm = ty) || void 0 === xm ? void 0 : xm.conn) === mm.conn && am.resume.onInitialInfo(mm)
    }

    function Xb(mm) {
      var xm;
      const Qm = vK;
      (null === Qm || void 0 === Qm ? void 0 : Qm.conn) === mm && (Qm.left = !0, null === (xm = (0, Hm.g)()) || void 0 === xm || xm.socketLeft(), (0, Fm.r)({
        websocketUrl: null
      }), kF(mm) ? setTimeout((() => {
        vK === Qm && WF()
      }), xx.e) : WF())
    }

    function Ob(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Xm = !1;
      return sV(mm, (() => {
        const {
          net: Om
        } = mm.rings;
        Xm = "open" === xm ? Om.writeOpen(Qm, am) : Om.writeClose(Qm, am), Xm || mm.crash(Ca.o, `a socket ${xm} did not fit the net-in ring`)
      })), Xm
    }

    function nb(mm, xm) {
      let {
        decline: Qm,
        detail: am,
        details: Xm,
        facts: Om
      } = xm, nm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const gm = "noContext" === Qm ? "noContext" : "blockedAfterLoss" === Qm ? "graphicsLost" : mm;
      (0, AX.showUnsupported)(gm, "unsupported", am, {
        details: {
          ...Xm,
          decline: Qm
        },
        stillNone: nm,
        facts: Om
      })
    }
    const gb = 1500;

    function Yb(mm) {
      return (0, ta.y)(mm) && (0, ta.C)(mm)
    }

    function vb(mm, xm) {
      const Qm = (0, ta.C)(mm),
        am = Qm ? (0, ta.Wb)() : "",
        Xm = (0, ta.zb)(am),
        Om = (0, ta.Db)(am),
        nm = Xm || xm && !Om ? "blockedAfterLoss" : Qm ? "noContext" : "unsupported",
        gm = `No WebGPU or WebGL2, and WebGL1 lacks ${mm.missing.join(", ")}`;
      return {
        decline: nm,
        detail: "" === am ? gm : `${gm}; ${am}`,
        details: {
          missing: mm.missing.join(",")
        },
        facts: {
          lostInTab: String(xm),
          lastDrew: zg(),
          glOnPage: Mg()
        },
        retries: "unsupported" !== nm && Ie,
        saysBlocked: Xm,
        saysOff: Om
      }
    }
    const cb = "; again after a reload";

    function Kb() {
      try {
        vV()
      } catch (mm) {
        console.warn(`${Jc} stopping before the reload threw`, mm)
      }
    }

    function yb(mm) {
      console.warn(`${Jc} ${mm}: reloading once more onto the wasm client`), (0, Ng.u)(), hb()
    }

    function eb() {
      return Ie && "address" !== zx.o.reason
    }

    function Fb(mm, xm, Qm, am) {
      return zy(mm, xm, Qm, am)
    }

    function bb() {
      null === Ry || null === zc || zc.isStopped || ie || null !== TK || null === Bc || (TK = Ry(Bc, ub, Pb().follow))
    }

    function Vb() {
      var mm, xm, Qm;
      return null !== (mm = null === (xm = Cc) || void 0 === xm || null === (Qm = xm.textures) || void 0 === Qm ? void 0 : Qm.files()) && void 0 !== mm ? mm : null
    }

    function Db(mm) {
      Pb().follow((xm => {
        null !== xm && Promise.all([Promise.all([Qm.e(302), Qm.e(64)]).then((() => Qm(55947))), (0, Ng.Q)()]).then((mm => {
          let [{
            followPagePackFiles: Qm
          }, am] = mm;
          const Xm = null === am || (0, ta.y)(am) ? "webgl" : am.backend;
          Qm(xm, Vg.e, Xm, (mm => {
            Vg.e.setPageFiles(mm)
          }), ub)
        }), (xm => {
          console.warn(`${Jc} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, xm), mm()
        }))
      }))
    }

    function ub(mm, xm) {
      console.warn(`${Jc} ${mm}`, xm)
    }

    function Pb() {
      return Lc ??= new PY({
        load: mm => Promise.all([Qm.e(302), Qm.e(79)]).then((() => Qm(55951))).then((xm => {
          let {
            startPageTexturePackFeed: Qm
          } = xm;
          return Qm(ub, mm)
        })),
        store: rQ.e,
        report: mm => {
          OK.then((() => {
            (0, AX.reportTexturePackFeedLoadFailure)(mm, mK)
          }))
        }
      }), Lc
    }
    Fb.barRows = (mm, xm) => zy.barRows(mm, xm), Fb.textStamp = () => zy.textStamp();
    const tb = mm => Pb().follow(mm);

    function Jb() {
      return Pb().loaded()
    }
    const Ab = function(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Xm = 0;
        return async function(Om, nm) {
          let gm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Ym = ++Xm,
            cm = am() + xm,
            Km = await
          function(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((am => {
              const Xm = setTimeout((() => {
                am(null), mm.then((mm => {
                  null !== mm && (mm.joinedWithout(), Qm(mm))
                }))
              }), xm);
              mm.then((mm => {
                clearTimeout(Xm), am(mm)
              }))
            }))
          }(mm(Om), xm, (mm => {
            Ym === Xm && gm() && nm(mm, am() + xm).catch((mm => {
              Qm("the texture pack step after the join failed", mm)
            }))
          }));
          return null === Km ? null : nm(Km, cm)
        }
      }((mm => (0, Nx.g)(mm) ? Pb().request() : Pb().forJoin()), uY.d, ub),
      Zb = function(mm, xm) {
        let Qm = !1;
        return {
          setGamePackConfirm: mm => {
            Qm = null !== mm, xm(mm)
          },
          packStep: (xm, am, Xm) => mm(xm, am, (() => Qm && Xm()))
        }
      }(Ab, (mm => {
        Pb().setGamePackConfirm(mm)
      }));

    function kb(mm) {
      Zb.setGamePackConfirm(mm)
    }

    function ob() {
      if (ie || null !== ae || null === Hy || null === Qe) return;
      const {
        backend: mm,
        canvas: xm,
        fallbackReason: Qm,
        adapterVendor: am
      } = Qe, Xm = Hy;
      Hy = null;
      try {
        ae = Xm({
          backend: mm,
          canvas: xm,
          fallbackReason: Qm,
          adapterVendor: am,
          joinedGame: () => ie ? null : Ky,
          canSend: () => !ie && null !== Ky && Ky.conn === Zy,
          inGame: rb,
          inFrame: () => HK,
          frameNowMs: () => HK ? lK : performance.now(),
          shaderPackReach: () => {
            var mm, xm;
            return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.reachInJoinedGame()) && void 0 !== mm ? mm : null
          },
          shaderPackImpl: () => {
            var mm, xm;
            return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.implInJoinedGame()) && void 0 !== mm ? mm : null
          },
          shaderPackSpotFrames: () => {
            var mm, xm;
            return null !== (mm = null === (xm = zc) || void 0 === xm ? void 0 : xm.shaderPackSpotFrames()) && void 0 !== mm ? mm : null
          },
          pM: () => rK,
          msaa: () => xe > 1,
          writeCmd: (mm, xm, Qm) => null !== Bc && Bc(mm, xm, Qm),
          sendWrittenCmds: Ub,
          takeFailedMeshJobs: () => {
            var mm, xm;
            return null !== (mm = null === (xm = bK) || void 0 === xm ? void 0 : xm.takeFailedMeshJobs()) && void 0 !== mm ? mm : 0
          },
          readLoadCounts: mm => {
            var xm, Qm;
            return null !== (xm = null === (Qm = zc) || void 0 === Qm ? void 0 : Qm.readLoadCounts(mm)) && void 0 !== xm && xm
          },
          readWorldgenCounts: mm => {
            var xm, Qm;
            return null !== (xm = null === (Qm = zc) || void 0 === Qm ? void 0 : Qm.readWorldgenCounts(mm)) && void 0 !== xm && xm
          },
          mainStalled: (mm, xm, Qm, am, Xm) => {
            (0, AX.reportMainStall)(mm, xm, Qm, am, mK, Xm)
          },
          firstDrawn: mm => {
            ke.firstDrawn(mm)
          },
          xW: mm => {
            var xm, Qm, am;
            return null !== (xm = null === (Qm = jy) || void 0 === Qm || null === (am = Qm.xW) || void 0 === am ? void 0 : am.call(Qm, mm)) && void 0 !== xm ? xm : -1
          }
        })
      } catch (Om) {
        console.error(`${Jc} the frame telemetry didn't start`, Om)
      }
    }

    function Sb(mm, xm) {
      try {
        var Qm, am, Xm;
        const Om = py && null !== (Qm = null === (am = zc) || void 0 === am || null === (Xm = am.lastHeader) || void 0 === Xm ? void 0 : Xm.renderPending) && void 0 !== Qm ? Qm : 0;
        mm && py && null !== zc && (0, Kn.i)() && (0, Kn.p)(zc.headerWord(ga.gb.GpuTimed), zc.headerWord(ga.gb.GpuFrameUs)), (0, Kn.l)(xm, mm, rb() && !(null !== Rg), Om)
      } catch (Om) {
        (0, Kn.M)("frame", Om), console.error(`${Jc} the quality steps stopped`, Om)
      }
    }

    function Tb(mm) {
      const xm = (0, Hm.g)();
      return !(null === xm || void 0 === xm || !xm.isCoreRunning) && xm.api.readPosition(xm.api.localId, mm)
    }

    function rb() {
      return null !== Ky && re === Ky && !ie
    }

    function db(mm) {
      const xm = ae;
      ae = null;
      try {
        null === xm || void 0 === xm || xm.stop()
      } catch {}
      console.error(`${Jc} the frame telemetry threw: it stops`, mm)
    }

    function sb(mm) {
      var xm, Qm, am, Xm;
      if ((0, Lg.b)().fire(mm), "message" === mm.type) {
        if (xy++, mm.DK === na.Rc.ERROR && null !== ey) {
          var Om;
          const {
            text: xm,
            dropsCache: Qm
          } = (0, Rm.l)((new TextDecoder).decode(mm.payload));
          wy ||= Qm, (null === (Om = Gy) || void 0 === Om ? void 0 : Om.conn) === mm.conn && (Iy = xm)
        } else if (mm.DK === ga.Wc.ResumeComplete) {
          var nm;
          Sy = mm.conn, mm.conn === oy && (oy = 0, Zy = ky.has(mm.conn) ? 0 : mm.conn), null === (nm = Jy) || void 0 === nm || nm.resume.onResumeComplete(mm.conn)
        }
        return
      }
      mm.phase === na.N.Left ? Qy = mm.conn : mm.phase === na.N.Activated && (null === (xm = Gy) || void 0 === xm ? void 0 : xm.conn) === mm.conn ? Gy.activated = !0 : mm.phase === na.N.Resumed ? function(mm) {
        var xm, Qm;
        Ty = mm;
        const am = Jy;
        if (null === am || 0 === am.heldConn || (null === (xm = vK) || void 0 === xm ? void 0 : xm.conn) !== mm || !vK.resume || null === ty) return;
        console.info(`${Jc} the game resumed on conn ${mm}, waiting for its InitialInfo`);
        const Xm = am.heldConn;
        am.heldConn = 0, vK.resume = !1, ty.conn = mm, (null === (Qm = Dy) || void 0 === Qm ? void 0 : Qm.conn) === Xm && (Dy = {
          conn: mm,
          info: Dy.info
        }), Cx.d.apply({
          shopInfo: null,
          _shopVersion: wx.d
        })
      }(mm.conn) : mm.phase === na.N.Held ? function(mm) {
        var xm;
        const Qm = Jy,
          am = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.pendingHold) && void 0 !== xm ? xm : null;
        if (null !== Qm && null !== am && am.conn === mm) return Qm.pendingHold = null, Qm.heldConn = mm, Ty = 0, console.warn(`${Jc} the core holds the game, reconnecting`), Qm.route.onDropped(am.silent), void Qm.resume.onDropped(am.token);
        if (mm === Ty) {
          Ty = 0;
          const xm = zc;
          null === xm || xm.isStopped || (console.info(`${Jc} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Ob(xm, "close", mm))
        }
      }(mm.conn) : mm.phase === na.N.Closed && (null === (Qm = Jy) || void 0 === Qm || null === (am = Qm.pendingHold) || void 0 === am ? void 0 : am.conn) === mm.conn && (Jy.heldConn === mm.conn ? function(mm) {
        const xm = mm.heldConn,
          Qm = mm.dropCode;
        mb(mm, "refused"), console.info(`${Jc} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          CF(xm, !1), UF(xm, Qm, "", !0)
        }))
      }(Jy) : Jy.pendingHold = null), mm.phase !== na.N.Held && mm.phase !== na.N.Left && mm.phase !== na.N.Closed || (ky.add(mm.conn), mm.conn === Zy && (Zy = 0));
      const gm = Object.keys(na.N).find((xm => na.N[xm] === mm.phase)),
        Ym = 0 === mm.code ? "" : ` (code ${mm.code})`;
      console.info(`${Jc} conn ${mm.conn}: ${null!==gm&&void 0!==gm?gm:mm.phase}${Ym}, ${xy} raw messages so far`), (null === (Xm = Ky) || void 0 === Xm ? void 0 : Xm.conn) !== mm.conn || mm.phase !== na.N.Left && mm.phase !== na.N.Closed || ZF(null), Vy !== mm.conn || mm.phase !== na.N.Left && mm.phase !== na.N.Closed || (Vy = null, null === Ky && null === ey && Dg.b.setGame(void 0));
      for (const Km of [...By]) try {
        Km(mm.conn, mm.phase, mm.code)
      } catch (cm) {
        (0, Ya.o)(cm, `${Jc} a connection listener threw`)
      }
    }

    function Gb(mm, xm, Qm, am, Xm, Om) {
      var nm;
      if ((0, Ng.g)()) return;
      (0, Ug.b)(jy);
      const gm = xm === na.dd.WEBGPU,
        Ym = am === na.dd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        cm = am === na.dd.RESTORE_LOST,
        Km = (0, Za.m)(jy),
        ym = gm && "lost" === Ym && function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, FQ.l)((0, KQ.h)()),
            Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== xm || void 0 === mm || !(0, tQ.v)(mm)) && (0, AQ.f)(ZQ, Qm, kQ)
        }(null === Km || void 0 === Km ? void 0 : Km.message),
        Fm = gm && (0, FQ.n)(My.adapter, Qm, "lost" === Ym, cm && !ym);
      null === (nm = Oe) || void 0 === nm || nm.reload(gm, Qm, Ym, null === Km || void 0 === Km ? void 0 : Km.message);
      const bm = gm && !ym ? (0, ta.Hb)(Ym, Xm, Km) : null;
      if (null !== bm) {
        (0, AX.countRenderLost)(Ym, Km, My);
        const xm = void 0 === Km ? "" : ` (${Km.message})`;
        return void mm.crash(AX.RENDER_RELOAD_SITE, new Error(`${(0,AX.renderReloadMessage)("webgpu",Ym,Qm)} and ${bm}${xm}`))
      }
      const Vm = gm ? "webgpu" : "webgl1" === Om ? "webgl1" : "webgl";
      if ("lost" === Ym && (0, Ng.y)(), !gm) {
        if (Ne.gaveUp(), !(0, zx.j)()) {
          (0, AX.countRenderLost)(Ym, Km, My);
          const xm = void 0 === Km ? "" : ` (${Km.message})`;
          return void mm.crash(AX.RENDER_RELOAD_SITE, new AX.GraphicsLostError(`${(0,AX.renderReloadMessage)(Vm,Ym,Qm)} and ${zx.e}${xm}`))
        }
        console.warn(`${Jc} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }
      const Dm = oQ.e.fallback;
      (0, AX.reportRenderReload)(Vm, Qm, mK, {
        from: "game",
        cause: Ym,
        restoreLost: cm,
        adapterRemembered: Fm,
        error: Km,
        context: My,
        session: kV(mm.sunShadowsHeld()),
        hiddenRestores: oQ.e.restored,
        hiddenKillRetry: ym,
        hiddenRestoreFallback: am === na.dd.LOST || "unshown" === Dm || "no_ground" === Dm ? Dm : null
      }), (0, Ng.u)();
      const um = () => {
        gm && "lost" !== Ym ? fb() : we.reload(fb, gm)
      };
      (0, em.g)() ? (0, aQ.e)().then(um): um()
    }

    function fb() {
      (0, Ng.u)(), we.forget(), null === Ky && null === ey || (0, WX.d)(), queueMicrotask((() => {
        Kb(), (0, em.g)() && Ue.hold(!0), hb()
      }))
    }

    function hb() {
      const mm = () => {
        (0, aQ.h)().then(Kx.g)
      };
      (0, AX.flushCrashReports)(Kx.d).then(mm, mm)
    }

    function Ub() {
      const mm = zc;
      null === mm || mm.isStopped || null === vK || HK || !mm.hasPendingCommands() || wb(mm, !1, "budget")
    }

    function Nb(mm) {
      var xm;
      const Qm = Ky;
      mm.persisted || null === Qm || (null === (xm = vK) || void 0 === xm ? void 0 : xm.conn) !== Qm.conn || vK.left || Qm.leave()
    }

    function wb(mm, xm, am) {
      let Xm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const nm = HK;
      HK = !0;
      try {
        const gm = mm.rings.net.cursor >= dc;
        gm && "all" !== am && !document.hidden && VV("backlog", `a shown tab's net-in is ${mm.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(mm, xm, am, Xm, Om, nm) {
          var gm, Ym, cm, Km, ym;
          if (ie) return !1;
          const em = "animationFrame" === Om && !nm,
            Fm = performance.now();
          if (sV(mm, Eb), ie || mm.isStopped) return !1;
          OV() && EK("modelsIn");
          RF(), lK = performance.now();
          const bm = lK;
          Qy = null, ay = !1, (0, jQ.C)(), null === (gm = AK) || void 0 === gm || gm.beforeFrame(), kn(lK, mm), (0, jQ.v)(lK, Bb), RK = !0;
          const Dm = xm && XV();
          var Pm;
          null !== xK && null !== oQ.e.beforeFrame(xK, lK, "game", Dm) && (null === (Pm = Wy) || void 0 === Pm || Pm(mm));
          let tm;
          const Jm = qK;
          qK = em ? jK : WK;
          try {
            tm = mm.frame(lK, Dm, am)
          } finally {
            RK = !1, qK = Jm
          }
          if (!tm) return !1;
          const Am = mm.lastFrameKind;
          null === (Ym = Oe) || void 0 === Ym || Ym.frame(mm, Am, {
            enteredMs: Fm,
            coreStartMs: bm,
            caller: Om,
            netAll: am,
            nested: nm,
            skippedAnimationFrames: my
          }), nm || (my = 0);
          me.observe(null !== (cm = null === (Km = mm.lastHeader) || void 0 === Km ? void 0 : Km.chunksCancelled) && void 0 !== cm ? cm : 0);
          const Zm = (0, uQ.e)(Am);
          (function(mm) {
            null !== iY && iY.afterFrame(performance.now(), mm)
          })(Zm), null === (ym = ne) || void 0 === ym || ym.frame(mm, lK), xm && (Ge = Zm);
          if (Zm) {
            if ((0, Wx.d)(), (0, KQ.d)(lK), zK = lK, oQ.e.restoring) {
              const xm = oQ.e.gameDrew(lK, function(mm) {
                var xm, Qm, am;
                if (null === Ky || re !== Ky) return "joining";
                return (0, oQ.h)(Rb(), null !== (xm = null === (Qm = mm.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== xm ? xm : 0, !0 === (null === (am = Rc) || void 0 === am ? void 0 : am.isRestoring))
              }(mm));
              null !== xm && (0, AX.reportHiddenRestoreDrew)(oQ.e.restored, xm)
            }
            Ae.frame(lK), he.end()
          }!nm && (0, Kn.i)() && (0, Kn.r)(performance.now() - bm, em);
          if (null !== ae) try {
            ae.frameRan(mm, lK, performance.now(), Am)
          } catch (om) {
            db(om)
          }
          "drawn" === Am && aV() && function() {
            for (const mm of [...Gg]) mm()
          }();
          mm.forEachNetOut(nV);
          const km = vK;
          null !== Qy && (null === km || void 0 === km ? void 0 : km.conn) === Qy && gV(km, xx.k);
          QV(mm), de.watching && function(mm) {
            const xm = de.frame(re, mm.headerWord(ga.gb.LoadSteps));
            if (null === xm) return;
            setTimeout((() => {
              Ky === xm && re !== xm && (0, Vm.u)()
            }), 0)
          }(mm);
          (function(mm) {
            const xm = 0 !== (mm.headerWord(ga.gb.LoadSteps) & ga.ub.JoinPreload);
            xm !== by && (by = xm, (0, AX.setCrashAdPreload)(xm), (0, rX.Y)())
          })(mm), xm && (! function(mm) {
            var xm, am, Xm, Om, nm, gm;
            if (null === Ky || !XV()) return;
            const Ym = mm.headerWord(ga.gb.LoadSteps);
            null === Pe || re === Ky && !Pe.frame(lK, 0 !== (Ym & ga.wb.TerrainDrawn)) || (Pe = null);
            null === te || re === Ky && !te.frame(lK) || (te = null);
            null !== (xm = Je) && void 0 !== xm && xm.frame(lK) && (Je = null);
            if (0 === (Ym & ga.ub.PlayerBound)) return;
            const cm = mm.lastHeader,
              Km = !py || 0 === (null === cm || void 0 === cm ? void 0 : cm.renderPending);
            !ye && Km && (ye = !0, performance.mark(Tc));
            if (re === Ky) return;
            const ym = null !== (am = null === cm || void 0 === cm ? void 0 : cm.firstView) && void 0 !== am ? am : na.eb.NotYet;
            if (py && ym === na.eb.NotYet) return void(0, mO.k)();
            const em = !0 === (null === (Xm = (0, Hm.g)()) || void 0 === Xm ? void 0 : Xm.isSessionLive);
            if (Ke && (0, Ng.A)()) {
              const mm = em && !document.hidden && 0 !== (Ym & ga.ub.ProgramsAlone);
              be.frame(Ky, performance.now(), mm)
            }
            if (Ke && (!em || !Km)) return;
            var Fm;
            re = Ky, mm.noteFirstView(), he.shown(), (0, Jg.d)().view(), py && null !== ty && (0, hn.h)(ty.game, null !== (Fm = mm.firstViewTerrainCodes()) && void 0 !== Fm ? Fm : []);
            const bm = Ky;
            if (setTimeout((() => {
                if (Ky === bm) {
                  const mm = performance.now();
                  (0, mO.i)((() => {
                    Ky === bm && (0, Vm.s)(mm)
                  }))
                }
              }), 0), null === (Om = fK) || void 0 === Om || Om.playable(), function() {
                clearTimeout(YK), YK = setTimeout((() => {
                  rb() && hV((mm => {
                    let {
                      prefetchWorldgenWorker: xm
                    } = mm;
                    xm()
                  }))
                }), Ec)
              }(), lQ(bm, UV), Ke) return void((0, Ng.A)() && (0, Vm.H)(be.ms));
            Ke = !0, (0, AX.countGlOpenBack)(), Ze.done(), Ae.shown(), performance.mark(mY.e), null === (nm = ne) || void 0 === nm || nm.view(), (0, SO.o)("render") && Promise.all([Qm.e(107), Qm.e(67)]).then((() => Qm(8245))).then((mm => {
              let {
                renderDebugPlayable: xm
              } = mm;
              xm()
            }), (mm => {
              console.warn("The render debug topic didn't load", mm)
            }));
            const Dm = Math.round(performance.now()),
              Pm = mm.readViewQueuedPrograms();
            null !== Pm && (0, Vm.db)("wasm_view_links", Dm, (0, um.Ec)(Pm));
            const tm = null === ue || null === Ve ? 0 : Math.max(0, Ve - ue),
              Jm = null === ue ? null : Math.max(0, Dm - ue),
              Am = py ? mm.readFirstViewWait(tm, null !== Jm && void 0 !== Jm ? Jm : 0) : null;
            null !== Am && (0, Vm.bb)(Am);
            py && (0, Un.c)(mm);
            let Zm = null;
            if (py && ym !== na.eb.Drawn) {
              const xm = ym === na.eb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Qm
                } = Hb(mm);
              if (console.warn(`${Jc} playable at ${Dm} ms on the first view's ${xm} backstop, ${Qm}: it wasn't drawn whole in time`), Zm = {
                  backstop: xm,
                  cause: Qm
                }, (0, Vm.db)("wasm_view_backstop", Dm, `${xm}:${Qm}`), "held_draws" === xm && (te = function(mm, xm) {
                  const Qm = zY(mm);
                  return (0, Vm._)({
                    rows: Qm,
                    atView: !0
                  }), 1 === Qm.length && Qm[0].value.startsWith("held_n:") ? new qY(mm, xm) : null
                }((() => mm.takeHeldRows()), Dm)), "long" === xm) {
                var km, om;
                const xm = null !== (km = null === (om = ty) || void 0 === om ? void 0 : om.game) && void 0 !== km ? km : "";
                Pe = new jX.c((() => {
                  const {
                    cause: Qm,
                    census: am
                  } = Hb(mm);
                  (0, AX.reportFirstViewNoTerrain)(xm, Qm, am, function(mm) {
                    var xm, Qm, am, Xm, Om, nm;
                    let gm = "closed";
                    !0 === (null === (xm = Jy) || void 0 === xm ? void 0 : xm.resume.isResuming()) ? gm = "held" : (null === (Qm = vK) || void 0 === Qm ? void 0 : Qm.ws.readyState) === WebSocket.OPEN && (gm = "open");
                    const Ym = performance.now(),
                      {
                        at: cm,
                        lastMessageAt: Km,
                        bytes: ym,
                        cK: em
                      } = gy;
                    return {
                      connection: gm,
                      sinceServerMessageMs: null === Km ? null : Ym - Km,
                      chunks: mm.readFirstViewChunks(),
                      worldgen: null !== (am = null === (Xm = KK) || void 0 === Xm ? void 0 : Xm.state) && void 0 !== am ? am : "idle",
                      worldgenWaiting: null === KK ? 0 : KK.waiting,
                      pingSentId: mm.headerWord(ga.gb.PingSent),
                      pingIdAtJoin: em,
                      pingAnswered: null !== (Om = null === (nm = ae) || void 0 === nm ? void 0 : nm.lastAnsweredPing()) && void 0 !== Om ? Om : null,
                      wsBufferedBytes: null === vK ? null : vK.ws.bufferedAmount,
                      netOutDropped: ny,
                      bytesReceived: ym,
                      sinceJoinMs: null === cm ? null : Ym - cm
                    }
                  }(mm), mK), (0, qx.m)("noTerrain")
                }))
              }
            } else console.info(`${Jc} playable at ${Dm} ms${py?"":" (no renderer)"}`);
            Je = bY({
              readCounts: mm => {
                var xm, Qm, am;
                return (null === (xm = Ky) || void 0 === xm ? void 0 : xm.conn) === Zy && null !== (Qm = null === (am = zc) || void 0 === am ? void 0 : am.readFillCounts(mm)) && void 0 !== Qm && Qm
              },
              readPosition: Tb,
              renderDistance: PV
            }, Dm), null === (gm = Oe) || void 0 === gm || gm.playable({
              at: Dm,
              sinceBoundMs: Jm,
              rendererBound: py,
              shownBy: Zm
            }), setTimeout(Cy, 0), (0, xQ.e)().catch((mm => {
              console.error(`${Jc} item sprites didn't load, so item particles show the missing texture`, mm)
            })), gg.b.warm()
          }(mm), Zm && null !== Ky && 0 !== (mm.headerWord(ga.gb.LoadSteps) & ga.wb.MeshLanded) && (se = Ky), (0, Yg.m)(null !== Ky && se === Ky && re !== Ky), (0, Yg.n)(null !== Ky), (0, Yg.o)(null !== Ky && re === Ky));
          (0, Ca.O)(mm, {
            worldgen: KK,
            mesh: bK
          }),
          function(mm) {
            mm.forEachEvent(Tn);
            for (const xm of Sn) try {
              (0, tn.b)(xm)
            } catch (om) {
              if ((0, Ya.k)(om)) {
                mm.crashOn(Ca.i, om);
                break
              }
              console.error(`${An} an input action listener threw`, om)
            }
            Sn.length = 0
          }(mm), Xm && (0, DQ.d)();
          return !mm.isStopped
        }(mm, xm, "all" === am || gm, Xm, Om, nm)
      } finally {
        HK = nm, nm || (iK = performance.now(), tF())
      }
    }

    function Ib(mm) {
      console.error(`${Jc} a frame-start listener threw`, mm)
    }

    function Eb() {
      var mm, xm, Qm, am;
      null === (mm = kK) || void 0 === mm || mm.drain(Bc, pc), null === (xm = dK) || void 0 === xm || xm.drain(Bc), null === (Qm = sK) || void 0 === Qm || Qm.drain(performance.now()), Ly(Bc), null === (am = TK) || void 0 === am || am.drain()
    }

    function Bb(mm) {
      console.error(`${Jc} a before-frame listener threw`, mm)
    }

    function pb(mm) {
      var xm, Qm;
      const am = zc;
      if (null === am) return;
      if (Wb()) return void Ae.shown();
      const Xm = Ae.end(mm, performance.now());
      if (null === Xm) return;
      const {
        cause: Om,
        census: nm,
        loadSteps: gm
      } = Hb(am), Ym = {
        cause: Om,
        bound: 0 !== (gm & ga.ub.PlayerBound),
        preload: 0 !== (gm & ga.ub.JoinPreload),
        startupLoaded: XV(),
        renderPending: null !== (xm = null === (Qm = am.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== xm ? xm : 0,
        wait: am.readFirstViewWait(0, 0),
        canvasEmpty: null !== Qe && (0, qX.f)(Qe.element, Qe.canvas)
      };
      Ym.bound && null === Ym.wait && console.warn(`${Jc} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, AX.reportFirstViewUnshown)(Te, Xm, Ym, nm, mK), "hidden" !== mm && "pagehide" !== mm || (0, AX.flushCrashReports)(Kx.d)
    }

    function lb() {
      document.hidden ? (fe = !0, be.hidden(performance.now()), pb(ib())) : Ae.pageShown(performance.now())
    }

    function Mb() {
      pb(document.hidden ? ib() : "pagehide")
    }

    function ib() {
      return (0, mX.e)(performance.now()) ? "ad" : "hidden"
    }

    function Wb() {
      var mm;
      return !0 === (null === (mm = zc) || void 0 === mm ? void 0 : mm.isStopped) || ie || (0, Ng.g)()
    }

    function jb() {
      var mm, xm, Qm;
      return null !== (mm = null !== (xm = null === (Qm = ty) || void 0 === Qm ? void 0 : Qm.game) && void 0 !== xm ? xm : Fy) && void 0 !== mm ? mm : ""
    }

    function qb() {
      oe || (oe = !0, Ze.start(performance.now(), document.hidden, QK && null !== zc ? "core_ready" : "boot") && (Se = !0, document.addEventListener("visibilitychange", Lb), window.addEventListener("pagehide", Cb), Ie && (Ym.k.subscribe("leftPlayPage", (() => {
        zb("left")
      })), Ym.k.subscribe("joinFailed", (() => {
        Ze.done()
      }))), (0, AX.warmCrashCounts)()))
    }

    function zb(mm) {
      var xm, Qm;
      if (Wb() || "left" !== mm && Ie && !(0, Ha.f)(window.location.pathname)) return void Ze.done();
      const am = performance.now(),
        Xm = Ze.end(mm, am);
      if (null === Xm) return;
      const Om = null !== (xm = null === (Qm = (0, em.d)()) || void 0 === Qm ? void 0 : Qm.endedAt) && void 0 !== xm ? xm : null,
        nm = (0, em.g)() ? "showing" : null !== Om && Om >= am - Xm.waitedMs ? "shown" : "none";
      (0, AX.reportBootUnshown)(jb(), Xm, {
        matchmaking: (0, Hx.c)(),
        pack: (0, Dm.b)(),
        videoAd: nm
      }, mK), "hidden" !== mm && "pagehide" !== mm || (0, AX.flushCrashReports)(Kx.d)
    }

    function Lb() {
      document.hidden ? zb("hidden") : Ze.pageShown(performance.now())
    }

    function Cb() {
      zb(document.hidden ? "hidden" : "pagehide")
    }

    function Rb() {
      const mm = (0, Hm.g)(),
        xm = (0, Hm.q)();
      return null === mm || null === xm ? null : xm.readDrawCensus(mm.api)
    }

    function Hb(mm) {
      const xm = Rb(),
        Qm = mm.headerWord(ga.gb.LoadSteps);
      return {
        cause: (0, jX.n)(Qm, xm),
        census: xm,
        loadSteps: Qm
      }
    }
    const mV = {
      PlaceWaitOut: "wasm_place_wait_out",
      PlacedLateNear: "wasm_placed_late_near",
      PlacedLateFar: "wasm_placed_late_far",
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function xV(mm) {
      return Object.entries(mV).filter((xm => {
        let [Qm] = xm;
        return 0 !== (mm & ga.wb[Qm])
      })).map((mm => {
        let [, xm] = mm;
        return xm
      }))
    }

    function QV(mm) {
      var xm;
      if (Ke) return void
      function(mm) {
        var xm;
        const Qm = !0 === (null === (xm = Gy) || void 0 === xm ? void 0 : xm.activated) ? Gy.join : null,
          am = Fe.take(mm.headerWord(ga.gb.LoadSteps), {
            activated: Qm,
            joining: ey,
            joined: null !== Ky
          });
        if (0 === am) return;
        const Xm = performance.now();
        for (const Om of xV(am))(0, Vm.F)(Om, Xm)
      }(mm);
      if (null === Ve && XV() && (Ve = performance.now()), null === Ky || 0 === (mm.headerWord(ga.gb.LoadSteps) & ga.ub.PlayerBound) ? ue = null : ue ??= performance.now(), null === ey && null === Ky) return;
      null === Ve || De || (De = !0, (0, Vm.db)("wasm_startup_loaded", Ve));
      let Qm = 0;
      null !== Ky ? Qm = -1 : !0 === (null === (xm = Gy) || void 0 === xm ? void 0 : xm.activated) && (Qm = ~ga.wb.TerrainDrawn);
      const am = mm.headerWord(ga.gb.LoadSteps) & Qm & ~ee;
      if (0 === am) return;
      ee |= am;
      const Xm = performance.now();
      0 !== (am & ga.wb.PlayerChunk) && (Ze.done(), Ae.playerChunk(Xm, document.hidden), Te = jb(), (0, AX.warmCrashCounts)());
      for (const Om of xV(am))(0, Vm.db)(Om, Xm)
    }

    function aV() {
      return py && XV()
    }

    function XV() {
      return GK && OV()
    }

    function OV() {
      return null === kK || kK.startupDone
    }

    function nV(mm, xm) {
      const Qm = vK;
      (null === Qm || void 0 === Qm ? void 0 : Qm.conn) === mm ? gV(Qm, xm) : ny++
    }

    function gV(mm, xm) {
      const {
        ws: Qm
      } = mm;
      return Qm.readyState === WebSocket.OPEN ? (Qm.send(xm), !0) : Qm.readyState === WebSocket.CONNECTING && mm.pendingBytes + xm.byteLength <= Uc ? (mm.pending.push(xm.slice()), mm.pendingBytes += xm.byteLength, !0) : (ny++, !1)
    }

    function YV() {
      return null !== Ky && aV()
    }

    function vV() {
      var mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am;
      ie = !0, Ue.stop(), he.end(), null === (mm = Je) || void 0 === mm || mm.stopped(), Je = null, (0, ZY.endLookDebugTake)(), iY = null, HF(), (0, jQ.z)().unlockPointer(), (0, jQ.x)(null), null === (xm = ZK) || void 0 === xm || xm(), ZK = null, null === (Qm = (0, Hm.q)()) || void 0 === Qm || Qm.followCursorAim(null), (0, DQ.R)(), (0, Hm.f)(), Hc.stop(), null === (am = Ye) || void 0 === am || am(), Ye = null, null === (Xm = ve) || void 0 === Xm || Xm(), ve = null, null === (Om = ce) || void 0 === Om || Om(), ce = null, (0, Jg.o)(), null === (nm = ae) || void 0 === nm || nm.stop(), ae = null, null === (gm = Xe) || void 0 === gm || gm.stop(), Xe = null, (0, xO.h)(null), null === (Ym = cK) || void 0 === Ym || Ym(), cK = null, null === (cm = KK) || void 0 === cm || cm.stop(), KK = null, null === (Km = bK) || void 0 === Km || Km.stop(), bK = null, null !== (ym = Cc) && void 0 !== ym && null !== (em = ym.textures) && void 0 !== em && em.assets && (0, Fg.j)(null), null === (Fm = Cc) || void 0 === Fm || Fm.stop(), Cc = null, Rc = null;
      const Zm = VK;
      VK = null, Zm && (Zm.stop(), rV(Zm)), null === (bm = dK) || void 0 === bm || bm.dispose(), dK = null, null === (Vm = sK) || void 0 === Vm || Vm.dispose(), sK = null, null === (Dm = kK) || void 0 === Dm || Dm.stop(), kK = null, null === (um = SK) || void 0 === um || um(), SK = null, null === (Pm = tK) || void 0 === Pm || Pm(), tK = null, null === (tm = JK) || void 0 === tm || tm.stop(), JK = null, null !== CK && (clearTimeout(CK), CK = null), null === (Jm = AK) || void 0 === Jm || Jm.stop(), AK = null, bF(), Dg.b.release(), WF();
      const km = TK;
      TK = null;
      try {
        null === km || void 0 === km || km.dispose()
      } catch (om) {
        console.warn(`${Jc} the sky's images didn't release`, om)
      }(0, vg.h)(null), null === (Am = jc) || void 0 === Am || Am.pagePreviews().endSession(null === (0, Ex.p)())
    }

    function cV(mm) {
      if (!(0, cm.g)() || null !== Le) return;
      let xm = null,
        Qm = null,
        am = !1,
        Xm = !1;
      const Om = {
        cancel: () => {
          var mm;
          am = !0, Xm || (0, Jg.d)().releaseHeld(), null !== xm && (clearTimeout(xm), xm = null), null === (mm = Qm) || void 0 === mm || mm(), Qm = null, Le === Om && (Le = null)
        }
      };
      Le = Om;
      let nm = performance.now();
      const gm = () => {
          xm = setTimeout(Ym, 500)
        },
        Ym = () => {
          var Ym, Km;
          if (xm = null, am) return;
          const ym = (em = function(mm) {
            var xm, Qm;
            const am = zc;
            return {
              on: (0, cm.g)(),
              playPage: Ie,
              sessionLive: QK && null !== am && !am.isStopped && !ie && !ze,
              inGame: null !== Ky || null !== ey || null !== Gy,
              replay: mm,
              leaveShown: null !== Uy || null !== Jy,
              socketOpen: null !== vK && !vK.left,
              leaveUnwalked: ay || HK || RK,
              previewsOpen: null !== jc && !jc.pagePreviews().canDropInstance(),
              previewsStopped: null !== (xm = null === (Qm = jc) || void 0 === Qm ? void 0 : Qm.pagePreviews().isStopped) && void 0 !== xm && xm,
              loaderCan: (0, Bx.d)()
            }
          }(mm())).on ? em.playPage ? em.sessionLive ? em.inGame ? {
            reason: "inGame",
            wait: "never"
          } : em.replay ? {
            reason: "replay",
            wait: "never"
          } : em.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : em.loaderCan ? em.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : em.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : em.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : em.previewsOpen ? {
            reason: "previewsOpen",
            wait: "previews"
          } : null : {
            reason: "loaderCannot",
            wait: "never"
          } : {
            reason: "noSession",
            wait: "never"
          } : {
            reason: "notPlayPage",
            wait: "never"
          } : {
            reason: "off",
            wait: "never"
          };
          var em;
          if (null === ym) return Xm = !0, Om.cancel(), void
          function() {
            var mm, xm, Qm, am, Xm, Om, nm, gm;
            const Ym = zc;
            if (null === Ym) return;
            const cm = performance.now();
            let Km = null;
            try {
              Km = (0, Ex.t)()
            } catch {
              Km = null
            }
            const ym = null === Km ? 0 : Km.buffer.byteLength / 1048576;
            Ym.retire(), vV(), null === (mm = qe) || void 0 === mm || mm(), qe = null;
            const em = null === (xm = null === (Qm = jc) || void 0 === Qm ? void 0 : Qm.pagePreviews().dropInstance()) || void 0 === xm || xm;
            null === (am = je) || void 0 === am || null === (Xm = am.__destroy_into_raw) || void 0 === Xm || Xm.call(am), je = null, (0, HQ.B)(null), zc = null, xK = null, Bc = null, pc = null, py = !1, jy = null, (0, PQ.e)(null), Wa(null), ly = null, Qe = null, fK = null, GK = !1, gF.forgetInstance(), null === (Om = jc) || void 0 === Om || Om.pageBuiltInAnimationPack().forgetInstance(), null === (nm = WQ.wasmNetReady) || void 0 === nm || nm.call(WQ, (() => 0)), delete window[nY], DK = null;
            const Fm = pe;
            pe = null, null !== Fm && sQ.c.drop(Fm.surface);
            if (le = null === Fm ? 0 : SQ(Fm), null === (gm = Be) || void 0 === gm || gm.remove(), Be = null, !em) return void yb("the previews kept the page's renderer as the core recycled");
            try {
              var bm;
              null === (bm = Km) || void 0 === bm || bm.grow(0)
            } catch (Vm) {
              console.warn(`${Jc} the old core's memory would not detach its views`, Vm)
            }
            if ((0, cY.j)(), !(0, Bx.r)()) return void yb("the loader kept the core's instance as it recycled");
            Km = null, QK = !1, OK = XK(), ie = !1, ze = !0, Ce++, Hc.resume(), (0, Ng.c)(), globalThis.__bloxdCoreRecycles = Ce, console.info(`${Jc} core recycled: ${ym.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-cm)} ms`)
          }();
          const Fm = null !== (Ym = null === (Km = jc) || void 0 === Km ? void 0 : Km.pagePreviews()) && void 0 !== Ym ? Ym : null;
          if ("previews" !== ym.wait || null === Fm) return "poll" !== ym.wait || performance.now() - nm >= 15e3 ? (Om.cancel(), void console.info(`${Jc} core kept: ${ym.reason}`)) : void gm();
          Qm = Fm.onIdle((() => {
            Qm = null, am || (nm = performance.now(), gm())
          }))
        };
      (0, cm.e)().then((mm => {
        if (!am) {
          if (null !== mm) return Om.cancel(), void console.info(`${Jc} core kept: ${mm}`);
          nm = performance.now(), gm()
        }
      }))
    }

    function KV() {
      Hc.freeSounds()
    }

    function yV() {
      var mm;
      if (null === (mm = Le) || void 0 === mm || mm.cancel(), !ze) return;
      ze = !1;
      const xm = performance.now();
      OF(We, (() => {})), OK.then((mm => {
        console.info(`${Jc} core rebooted after recycle ${Ce}: ${null===mm?"failed":"running"} in ${Math.round(performance.now()-xm)} ms`)
      }))
    }

    function eV(mm, xm) {
      var Qm, am;
      const Xm = null !== (Qm = null === (am = VK) || void 0 === am ? void 0 : am.details()) && void 0 !== Qm ? Qm : {},
        Om = mm.site === Zc || mm.site === kc || mm.site === AX.RENDER_RELOAD_SITE || mm.site === oc ? mm.error instanceof WebAssembly.RuntimeError || mm.error instanceof Va.d : !(0, ta.D)(mm.error) && (0, Ca.J)(mm);
      Om && mm.error instanceof Error && (0, Ex.S)(mm.error);
      const nm = Om || mm.site === Ca.s ? (0, AX.readTrap)(mm.error) : null,
        gm = null !== nm && (0, ca.c)(nm.kind, nm.refusedBytes) ? nm.refusedBytes : 0,
        Ym = (0, uX.o)(),
        cm = null === DK ? (0, Xg.j)(function() {
          try {
            return (0, Ex.t)().buffer.byteLength
          } catch {
            return 0
          }
        }(), gm, Ym) : DK.ceilingMayRefuse(gm, Ym),
        Km = gm > 0 && !cm && eb() && !(0, Ng.g)() ? (0, uX.p)() : void 0;
      var ym;
      if (vV(), (0, Ng.g)()) return we.releaseNow(), console.warn(`${Jc} the session stopped at ${mm.site} as the page reloads`, mm.error), void((0, ta.D)(mm.error) || (null === (ym = mm.header) || void 0 === ym ? void 0 : ym.lastError) === na.R.CoreBusy || (0, AX.reportStoppedCore)(mm, xm, nm, {
        memoryDetails: Xm,
        memoryStep: Km
      }));
      (0, AX.showCrash)(mm, xm, nm, {
        memoryDetails: Xm,
        memoryStep: Km
      })
    }

    function FV(mm) {
      var xm, Qm;
      let {
        text: am,
        reload: Xm,
        stillBlocked: Om
      } = mm;
      if (Me) return;
      Me = !0;
      const nm = bV(am, !1);
      (0, AX.reportNoGraphicsScreen)(nm, "final"), Ze.done(), (0, rX.jb)(), null === (xm = Uy) || void 0 === xm || xm.abort(), Uy = null, Dg.b.release();
      const gm = Ie ? null !== (Qm = am.cancel) && void 0 !== Qm ? Qm : "general:back" : null;
      !async function(mm, xm, Qm) {
        let am = mm;
        for (; await fx(am) && xm;) {
          if (null === Qm || dQ(!1) || dQ(!0)) return void(0, Kx.g)();
          am = bV(Qm, !0)
        }
        Ie && (0, Kx.f)("/")
      }({
        ...nm,
        cancel: gm
      }, Xm, null === Om ? null : {
        ...Om,
        cancel: gm
      })
    }

    function bV(mm, xm) {
      if ("graphicsLost" !== mm.noGraphics || !(0, ta.Db)((0, ta.Wb)())) return mm;
      return {
        ...(xm ? kx.r : kx.A)("noContext", (0, Bg.b)()),
        cancel: mm.cancel
      }
    }

    function VV(mm, xm) {
      const Qm = performance.now();
      return !(Qm - Xy[mm] < Nc) && (Xy[mm] = Qm, console.warn(`${Jc} ${xm}`), !0)
    }

    function DV(mm) {
      const {
        input: xm,
        net: Qm,
        worker: am
      } = mm.rings, Xm = mm.optionsDropped, Om = xm.dropped + Xm + Qm.dropped + am.dropped + ny;
      Om !== Oy && VV("dropped", `${Om} records dropped so far (input ${xm.dropped}, options ${Xm}, net ${Qm.dropped}, worker ${am.dropped}, net-out ${ny})`) && (Oy = Om)
    }

    function uV() {
      var mm, xm;
      const Qm = (0, TX.c)();
      if (null === Qm) return null;
      const am = (0, tg.f)((0, iX.i)(Qm), (0, Jg.d)().distanceCeiling());
      return {
        ...am,
        horizontal: Math.min(am.horizontal, null !== (mm = null === (xm = VK) || void 0 === xm ? void 0 : xm.shedDistanceInUse()) && void 0 !== mm ? mm : 1 / 0)
      }
    }

    function PV() {
      var mm;
      return !1 === (null === (mm = zc) || void 0 === mm ? void 0 : mm.isStopped) ? zc.addDistanceInUse() : null
    }

    function tV(mm) {
      var xm;
      return (null === (xm = pe) || void 0 === xm ? void 0 : xm.surface) === mm
    }

    function JV() {
      (0, JQ.i)() && Py()
    }
    const AV = new WeakSet;

    function ZV(mm) {
      try {
        var xm, Qm;
        const am = (0, qQ.c)(),
          {
            bufferWidth: Xm,
            bufferHeight: Om
          } = (0, qQ.f)(am);
        return {
          backend: RQ.c[mm],
          device: (0, fX.c)(),
          reach: null === Ky ? null : null !== (xm = null === (Qm = fK) || void 0 === Qm ? void 0 : Qm.reachInJoinedGame()) && void 0 !== xm ? xm : null,
          pixelN: am.n,
          pixels: Xm * Om,
          samples: xe
        }
      } catch (am) {
        return console.warn("Failed to read what the page draws for its GPU memory", am), null
      }
    }

    function kV(mm) {
      var xm, Qm;
      return {
        samples: py ? xe : null,
        sunShadows: mm,
        renderDistance: null !== (xm = null === (Qm = uV()) || void 0 === Qm ? void 0 : Qm.horizontal) && void 0 !== xm ? xm : null
      }
    }

    function oV(mm) {
      Fy = mm, (0, rX.Y)()
    }

    function SV() {
      var mm, xm, Qm;
      const am = uV();
      return {
        ...null === (mm = VK) || void 0 === mm ? void 0 : mm.pageKillSnapshot(),
        renderDistance: null !== (xm = null === am || void 0 === am ? void 0 : am.horizontal) && void 0 !== xm ? xm : null,
        renderDistanceVertical: null !== (Qm = null === am || void 0 === am ? void 0 : am.vertical) && void 0 !== Qm ? Qm : null,
        chunkCap: uK,
        budgetBasis: PK,
        renderBackend: (0, Ng.F)(),
        adPreload: by,
        ...(0, Jg.d)().snapshot(),
        ...Ce > 0 && {
          coreRecycles: Ce
        },
        ...(0, Lm.i)(),
        ...(0, gY.i)(),
        ...(0, dX.e)(Fy)
      }
    }

    function TV() {
      var mm, xm, Qm, am;
      if (null === VK) return ze ? function() {
        const mm = new JY.b(null, {
            storedChunks: () => 0,
            gpuBytes: () => le,
            jsHeapBytes: JY.k,
            jsHeapFloorBytes: (0, JY.g)((0, hX.b)())
          }),
          xm = (0, Ex.Q)() ? (0, Ex.t)().buffer.byteLength : 0;
        return mm.read(xm), {
          wasmMainMiB: Math.round(xm / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: Ce,
          ...mm.snapshot(),
          renderBackend: (0, Ng.F)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Xm = null !== (mm = null === (xm = Qe) || void 0 === xm ? void 0 : xm.canvas) && void 0 !== mm ? mm : null;
      return {
        ...VK.pageKillSnapshot(),
        renderBackend: (0, Ng.F)(),
        canvasW: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.width) && void 0 !== Qm ? Qm : null,
        canvasH: null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.height) && void 0 !== am ? am : null,
        canvasMP: null === Xm ? null : Math.round(Xm.width * Xm.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Xm ? null : xe,
        ...Ce > 0 && {
          coreRecycles: Ce
        }
      }
    }

    function rV(mm) {
      var xm;
      console.info(`${Jc} wasm memory at the session's end`, mm.details());
      const Qm = navigator.deviceMemory;
      (0, Pm.logClientMeasurement)("wasm_memory_end", function(mm, xm) {
        const {
          wasmMainMiB: Qm,
          wasmWorkersMiB: am,
          peakStoredChunks: Xm,
          footprintMiB: Om,
          footprintBudgetMiB: nm,
          gpuMiB: gm,
          storedChunks: Ym
        } = mm, cm = {
          wasmMainMiB: Qm,
          wasmWorkersMiB: am,
          peakStoredChunks: Xm,
          footprintMiB: Om,
          footprintBudgetMiB: nm,
          gpuMiB: gm,
          storedChunks: Ym,
          ...(0, rX.O)(),
          playedS: (0, rX.z)(),
          musicOff: 0 === xm ? 1 : 0
        };
        return Object.fromEntries(Object.entries(cm).filter((mm => "number" === typeof mm[1])))
      }(mm.pageKillSnapshot(), yx.e.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (xm = (0, Ng.F)()) && void 0 !== xm ? xm : "none",
        os: (0, sX.getOperatingSystem)(),
        deviceMemory: String(null !== Qm && void 0 !== Qm ? Qm : "unreported")
      })
    }

    function dV() {
      null !== VK && (VK.refreshStats(), rV(VK))
    }

    function sV(mm, xm) {
      if (!mm.isStopped) try {
        xm()
      } catch (Qm) {
        mm.crash(Ca.w, Qm)
      }
    }

    function GV() {
      return yK ??= Qm.e(99).then((() => Qm(55956))).catch((mm => {
        throw yK = null, mm
      })), yK
    }
    async function fV() {
      const {
        createWorldgenWorker: mm,
        worldgenWorkerReady: xm
      } = await GV();
      return await xm(), mm
    }

    function hV(mm) {
      var xm;
      null === (xm = yK) || void 0 === xm || xm.then(mm, (() => {}))
    }
    const UV = {
        joined: () => Ky,
        halted: () => ie
      },
      NV = {
        count: 0
      };

    function wV() {
      return performance.now() - Math.max(iK, WK) >= wc
    }

    function IV(mm) {
      const xm = document.hidden || LK ? "all" : "budget";
      LK = !0;
      const Qm = wb(mm, !1, xm, !0, "starved");
      var am;
      Qm && (DV(mm), null === (am = VK) || void 0 === am || am.afterFrame());
      return Qm
    }

    function EV(mm) {
      mm.isStopped || 0 === mm.rings.net.cursor || wV() && !IV(mm) || mm.rings.net.cursor > 0 && performance.now() - WK >= wc / 2 && function(mm) {
        CK ??= setTimeout((() => {
          CK = null, EV(mm)
        }), wc)
      }(mm)
    }

    function BV(mm, xm) {
      return async function(mm, xm, Qm) {
        let {
          stop: am,
          stillWanted: Xm,
          beforeReload: Om
        } = Qm;
        const nm = await (0, fn.l)(mm, {
          stillWanted: Xm,
          beforeReload: async () => {
            am(), await Promise.all([(0, AX.flushCrashReports)(Kx.d), null === Om || void 0 === Om ? void 0 : Om()])
          },
          reload: Kx.g
        });
        return nm || xm(), nm
      }(mm, xm, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: vV
      })
    }
    let pV = !1;

    function lV() {
      return pV = !0, async function(mm, xm, am, Xm) {
        const {
          gamePackSource: Om
        } = await Qm.e(162).then((() => Qm(44803)));
        await Zb.packStep(mm, ((Qm, nm) => Qm.packForGame(mm, Om(xm), nm, am, Xm)), am)
      }(...arguments)
    }

    function MV(mm) {
      ! function(mm, xm) {
        mm((mm => {
          null === mm || void 0 === mm || mm.subscribe((mm => {
            let {
              pack: Qm,
              gameSource: am
            } = mm;
            xm(null === am || null === Qm ? null : {
              pack: Qm,
              source: "" === am ? null : am
            })
          }))
        }))
      }(tb, mm)
    }
    let iV = !1,
      WV = null,
      jV = !1,
      qV = !1;

    function zV() {
      var mm;
      iV || (iV = !0, Sx = (mm, xm) => (0, Vx.u)(Dx.g.get().getCurrentLanguageCode(), mm, xm), XF("play", vx), (0, Fm.p)(new YD), gm.gameBridge.attach(Cm.d), xD().catch((() => {})), (0, Hm.t)((mm => {
        tx(mm.setTextHost)
      })), mm = RV, Ny.add(mm), function(mm) {
        for (const xm of wK) mm(xm);
        IK.add(mm)
      }((mm => {
        CV(LV[mm])
      })))
    }
    const LV = {
      booted: Om.k.INITIALISE_NOA,
      texturesIn: Om.k.REGISTRATION,
      modelsIn: Om.k.SETUP_LIFEFORMS
    };

    function CV(mm) {
      Ym.k.LK("matchmakeAndPlayStepCompleted", {
        step: mm,
        totalSubSteps: 1
      })
    }

    function RV(mm) {
      if (!jV) return;
      const {
        gameNameWithVariation: xm,
        lobbyName: Qm
      } = (0, Fm.e)();
      if (mm.code === am.c.serverUpdating.code && !(0, Fm.k)()) return (new YD).leaveLive(), void mD(xm, Qm);
      Wm.b.leftGame(xm, mm.code), Ym.k.LK("unwantedLeftGame", {
        reason: HV(mm),
        requiresRefresh: mm.requiresRefresh,
        canReconnect: null !== mm.reconnect,
        automaticallyReconnect: mm.reconnecting,
        canPlayAgain: mm.canPlayAgain,
        gameNameWithVariation: xm,
        lobbyName: Qm,
        leaveCode: mm.code
      }), (new YD).leaveLive()
    }

    function HV(mm) {
      return null !== mm.reasonKey ? {
        translationKey: mm.reasonKey
      } : "gameOrPluginKick" === mm.name ? (0, hx.d)(mm.reason) : `You have disconnected from the server.\n${mm.reason}`
    }

    function mD(mm, xm) {
      var am;
      am = (0, Km.z)(mm, xm), Promise.resolve().then((() => Qm(2007))).then((mm => {
        let {
          navigatePreserveSearch: xm
        } = mm;
        xm(am)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", mm), (0, Kx.f)(am)
      }))
    }

    function xD() {
      return WV ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(123), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(337), Qm.e(125), Qm.e(309), Qm.e(127), Qm.e(65)]).then((() => Qm(44744))).then((mm => {
        try {
          mm.attachPlayGameSources()
        } catch (xm) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", xm),
            function(mm) {
              OK.then((xm => {
                null === xm || xm.isStopped || ie ? console.warn(`${Jc} the play sources threw as they attached, after the client stopped`, mm) : eV({
                  site: oc,
                  error: mm,
                  header: null
                }, mK)
              }))
            }(xm), xm
        }
      }), (mm => {
        throw WV = null, new Hm.b(mm)
      })), WV
    }

    function QD() {
      const mm = (0, mx.f)().catch((mm => {
        throw new Hm.b(mm)
      }));
      return Promise.all([xD(), mm]).then((() => {}))
    }
    async function aD(mm, xm) {
      zV(), pV = !0, jV = !0;
      let Qm = {
          place: mm.place,
          matchedAt: mm.matchedAt
        },
        nm = mm.place.gameNameWithVariation;
      const gm = (0, em.g)();
      let Ym = null;
      const cm = await vF({
        matchmake: async () => {
          let xm = Qm;
          if (Qm = null, null === xm) {
            const Qm = await mm.rematch();
            if (Qm.isError()) throw Ym = Qm.asError().forward(), new Error(Qm.asError().message);
            xm = {
              place: Qm.getValue(),
              matchedAt: performance.now()
            }
          }
          nm = xm.place.gameNameWithVariation, await (0, Dm.c)();
          return {
            target: await (0, ax.c)(mm.userContext, xm.place, Jb(), gm),
            matchedAt: xm.matchedAt,
            freshMs: ax.b
          }
        },
        pageReady: QD,
        onFailure: (mm, xm) => {
          null === Ym && function(mm, xm) {
            Ze.done(), (0, AX.reportPageJoinFailure)(mm, mK, xm)
          }(mm, {
            sinceJoinStartMs: xm,
            game: nm
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => mm.userContext.invalidateTrafficCode(),
        signal: xm
      });
      switch (cm.kind) {
        case "joined":
          if (gm) {
            setTimeout((() => {
              pm.ready()
            }), 0);
            const {
              game: mm
            } = cm;
            (0, em.y)((() => {
              mm.endJoinAd() && ((0, Vm.B)(), pm.adEnded())
            }))
          }
          return qV || (qV = !0, (0, Mm.d)()), jV ? (CV(Om.k.CONNECT_TO_GAME_SERVER), CV(Om.k.SHADER_PACK), function() {
            var mm, xm;
            return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.runsInJoinedGame()) && void 0 !== mm && mm
          }() && (0, lm.reportShaderPackSession)(mm.userContext, nm).catch((mm => {
            console.error("Failed to report the shader pack session", mm)
          })), function() {
            const mm = function() {
              var mm, xm;
              return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.couldntRunInJoinedGame()) && void 0 !== mm ? mm : null
            }();
            null !== mm && (0, lm.reportShaderPackCouldntRun)(mm)
          }(), Xm.b.value(void 0)) : gD("The server ended the game as it joined");
        case "failed":
          if (!cm.reloading) {
            if (null !== Ym) return Ym;
            if ((cm.error instanceof xx.m || cm.error instanceof xx.d) && cm.error.code === am.c.serverUpdating.code) {
              if (xm.aborted) return gD("Left the game while it loaded");
              const {
                gameNameWithVariation: mm,
                lobbyName: Qm
              } = (0, Fm.e)();
              return mD(mm, Qm), gD("The server is updating")
            }
            return cm.error instanceof cx.b ? Xm.b.errorWithCode(cm.error.messageKey, Om.k.SHADER_PACK, {
              severity: "medium"
            }) : Xm.b.errorWithCode(function(mm) {
              if (mm instanceof xx.y || mm instanceof zm.h) return mm.message;
              if (XD(mm)) return (0, Rm.h)(mm.code, mm.serverText);
              return Rm.c
            }(cm.error), Om.k.CONNECT_TO_GAME_SERVER, {
              error: OD(cm.error) ? cm.error : void 0,
              severity: nD(cm.error),
              gameServerUnreachable: (0, Qx.c)(cm.error),
              joinFailure: (0, Qx.g)(cm.error),
              rematch: (0, jm.b)(cm.error),
              gameRefused: (0, qm.b)(cm.error)
            })
          }
          return gD("Reloading into the new build");
        case "stopped":
          return gD("The game client stopped, and shows why");
        case "bQ":
          return gD("Left the game while it loaded")
      }
    }

    function XD(mm) {
      return mm instanceof xx.m || mm instanceof xx.d && "attach" !== mm.stage
    }

    function OD(mm) {
      return !(mm instanceof xx.y) && !XD(mm) && void 0 === (0, Qx.c)(mm)
    }

    function nD(mm) {
      return XD(mm) ? mm instanceof xx.d && (0, Rm.d)(mm.code).requiresRefresh ? "medium" : "low" : OD(mm) || mm instanceof xx.y ? "medium" : "low"
    }

    function gD(mm) {
      return Xm.b.errorWithCode(mm, Om.k.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        bQ: !0
      })
    }
    class YD {
      leave(mm) {
        if ((0, Lm.e)()) {
          var xm, Qm;
          if ((0, nm.c)()) return;
          (0, bm.d)(!0 === (null === (xm = (0, Lm.o)()) || void 0 === xm || null === (Qm = xm.currentViewer) || void 0 === Qm ? void 0 : Qm.unsavedChanges), mm)
        } else this.leaveLive()
      }
      leaveLive() {
        var mm;
        pV && (null === (mm = Jb()) || void 0 === mm || mm.endGamePack());
        if (!jV) return;
        jV = !1, (0, im.g)();
        try {
          var xm;
          null === (xm = (0, Hm.q)()) || void 0 === xm || xm.clearWasmCameraScreen()
        } catch (am) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", am)
        }
        const {
          gameNameWithVariation: Qm
        } = (0, Fm.e)();
        try {
          SF((0, cm.g)())
        } finally {
          (0, Fm.r)({
            websocketUrl: null
          }), Ym.k.LK("leaveGame", {
            gameNameWithVariation: Qm
          }), (0, ym.$)(), cV(Lm.e)
        }
      }
      isReplay() {
        return (0, Lm.e)()
      }
    }
  },
  44624: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      e: () => am,
      h: () => gm,
      l: () => nm
    });
    const am = 12e4,
      Xm = 3e4,
      Om = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: mm => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", mm), () => {
          document.removeEventListener("visibilitychange", mm)
        })
      };

    function nm(mm) {
      return `it sent no start within ${Math.round(mm)} ms`
    }
    class gm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Om;
        this.timeoutMs = mm, this.onTimeout = xm, this.now = Qm, this.visibility = am, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = am.listen((() => {
          this.onVisibility()
        })), am.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const mm = this.step;
        return null === mm ? 0 : Math.min(this.now() - mm.at, mm.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const mm = this.timeoutMs - this.counted;
        if (mm <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const xm = Math.min(mm, 5e3);
        this.step = {
          at: this.now(),
          ms: xm
        }, this.arm(xm, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(mm, xm) {
        this.timer = setTimeout((() => {
          this.timer = null, xm()
        }), mm)
      }
    }
  },
  39530: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(898);

    function Xm(mm) {
      return [Math.max(am.g.maxChunkHorizAddDistance, mm[0]), Math.max(am.g.maxChunkVertAddDistance, mm[1])]
    }
  },
  10263: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      h: () => Xm,
      k: () => Om,
      n: () => nm,
      p: () => gm
    });
    const am = "cf-";

    function Xm(mm) {
      return `${am}${mm}`
    }

    function Om(mm) {
      return mm.slice(am.length)
    }

    function nm(mm) {
      return mm.startsWith(Xm("game-server-"))
    }

    function gm(mm) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(mm)
    }
    const Ym = "ipv6_unsupported"
  },
  44534: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am
    });
    const am = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);