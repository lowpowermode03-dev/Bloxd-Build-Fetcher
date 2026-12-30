export const id = 91;
export const ids = [90, 91];
export const modules = {
  43469: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      e: () => Dm,
      i: () => bm,
      k: () => Fm,
      n: () => Lm,
      q: () => Pm
    });
    var dm = Um(50),
      xm = Um(930);
    const Am = {
      frame: mm => {
        const Hm = requestAnimationFrame((() => {
          mm()
        }));
        return () => {
          cancelAnimationFrame(Hm)
        }
      },
      afterFrame: mm => {
        const Hm = setTimeout(mm, 0);
        return () => {
          clearTimeout(Hm)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Dm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm.e,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = mm, this.page = Hm, this.onHiddenMount = Um, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (mm(), () => {}) : (Hm ? this.waiting.unshift(mm) : this.waiting.push(mm), this.schedule(), () => {
          const Hm = this.waiting.indexOf(mm);
          Hm >= 0 && (this.waiting.splice(Hm, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(mm) {
        this.finishing = !0, this.allMounted.length = 0;
        const Hm = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? mm() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Hm))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Hm() : this.page.afterFrame(Hm)
      }
      whenAllMounted(mm) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (mm(), () => {}) : (this.allMounted.push(mm), () => {
          const Hm = this.allMounted.indexOf(mm);
          Hm >= 0 && this.allMounted.splice(Hm, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Hm = performance.now();
        for (; this.waiting.length > 0 && mm() && (this.mountNext(), !(performance.now() - Hm >= 30)););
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
          Hm = !this.shown,
          Um = performance.now();
        try {
          mm()
        } finally {
          Hm && this.onHiddenMount(performance.now() - Um), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const mm of this.allMounted.splice(0)) mm()
        }
      }
      stop() {
        var mm, Hm, Um;
        null === (mm = this.cancelIdle) || void 0 === mm || mm.call(this), this.cancelIdle = null, null === (Hm = this.cancelFrame) || void 0 === Hm || Hm.call(this), this.cancelFrame = null, null === (Um = this.cancelAfterFrame) || void 0 === Um || Um.call(this), this.cancelAfterFrame = null
      }
    }
    let Bm = null;

    function Pm(mm) {
      return Bm = mm, () => {
        Bm === mm && (Bm = null)
      }
    }

    function Lm() {
      var mm;
      null === (mm = Bm) || void 0 === mm || mm.hurry()
    }

    function Fm(mm) {
      null !== Bm ? Bm.finish(mm) : mm()
    }
    const hm = (0, dm.createContext)(null);

    function bm(mm) {
      let {
        children: Hm,
        first: Um = !1
      } = mm;
      const xm = (0, dm.useContext)(hm),
        [Am, Dm] = (0, dm.useState)(null === xm);
      return (0, dm.useEffect)((() => {
        if (!Am && null !== xm) return xm.request((() => {
          Dm(!0)
        }), Um)
      }), [Um, Am, xm]), Am ? (0, dm.createElement)(dm.Fragment, null, Hm) : null
    }
  },
  8266: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm
    });
    var dm = Um(14),
      xm = Um(17),
      Am = Um(1592),
      Dm = Um(2342);
    const Bm = 3e4,
      Pm = 1e3;

    function Lm() {
      return "visible" === document.visibilityState && "inGame" === dm.d.get("gameState") && (0, Am.A)()
    }

    function Fm(mm, Hm) {
      (0, Dm.s)() || function(mm, Hm, Um) {
        let dm = 0;
        const xm = setInterval((() => {
          Hm() && (dm += Pm, dm >= mm && (clearInterval(xm), Um()))
        }), Pm)
      }(Bm, Lm, (() => {
        Hm().then((() => {
          mm(`saved for the player after ${Bm/1e3} s of play`), (0, Dm.F)(), xm.l.Oh("chat", {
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
  13726: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return 0 === mm.length ? 0 : mm[Math.min(mm.length - 1, Math.floor(Hm * mm.length))]
    }

    function xm(mm) {
      return mm.toFixed(1)
    }
    Um.d(Hm, {
      e: () => xm,
      g: () => dm
    })
  },
  42908: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      LOOK_DEBUG_HEADER: () => hm,
      endLookDebugTake: () => Nm,
      saveLookCapture: () => sm,
      startLookDebug: () => Im
    });
    var dm = Um(8576),
      xm = Um(2342),
      Am = Um(2658);
    const Dm = new Map(Object.entries(dm.E).map((mm => {
      let [Hm, Um] = mm;
      return [Um, Hm]
    })));

    function Bm(mm) {
      return (0, Am.v)(mm).toFixed(1)
    }

    function Pm(mm, Hm) {
      return `camera set by ${Dm.get(mm[Hm+1])}: heading ${`${Bm(mm[Hm+2])} -> ${Bm(mm[Hm+4])}`} deg, pitch ${`${Bm(mm[Hm+3])} -> ${Bm(mm[Hm+5])}`} deg, at ${mm[Hm].toFixed(1)} ms`
    }
    var Lm = Um(42915),
      Fm = Um(1203);
    const hm = 2;

    function bm(mm) {
      return Number.isFinite(mm) ? String(Math.round(10 * mm) / 10) : String(mm)
    }

    function am(mm) {
      return Number.isFinite(mm) ? mm.toFixed(1) : String(mm)
    }
    class km {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.Fy = 0, this.pastLimit = 0, this.lockSkips = 0, this.ak = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Fy > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.Fy > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Rm {
      constructor() {
        var mm = this;
        this.topicOn = (0, xm.q)("look"), this.remote = (0, xm.s)(), this.tally = new km, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Hm) {
          let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Lm.m.step(Hm, Um), !mm.topicOn) return;
          const dm = Hm[Um],
            xm = Hm[Um + 1],
            Am = Hm[Um + 2],
            Dm = Hm[Um + 3],
            Bm = Hm[Um + 4],
            Pm = Hm[Um + 5],
            Fm = Hm[Um + 6],
            hm = Hm[Um + 7],
            km = Hm[Um + 8],
            Rm = Hm[Um + 9],
            lm = mm.tally;
          switch (lm.frames++, lm.menuFrames += Hm[Um + 10], lm.frozenFrames += Hm[Um + 11], lm.locklessFrames += Hm[Um + 12], lm.unpointedDrops += Hm[Um + 13], lm.menuDrops += Hm[Um + 14], lm.frozenDrops += Hm[Um + 15], Fm) {
            case Lm.i.idle:
              return void lm.idle++;
            case Lm.i.ak:
              return void lm.ak++;
            case Lm.i.Iy:
              return lm.lockSkips++, void(0 === Am && 0 === Dm || mm.outlier(`lock skip dropped raw (${bm(Am)}, ${bm(Dm)}) at ${am(dm)} ms`))
          }
          lm.looked++, Number.isFinite(xm) && (lm.dtMin = Math.min(lm.dtMin, xm), lm.dtMax = Math.max(lm.dtMax, xm), lm.dtSum += xm, xm > 0 && (lm.peakRate = Math.max(lm.peakRate, Math.hypot(Bm, Pm) / xm))), lm.raw[0] += Am, lm.raw[1] += Dm, 0 === Am && 0 === Dm || lm.rawFrames++, lm.turned[0] += Bm, lm.turned[1] += Pm;
          const Im = Math.abs(Am) > Rm || Math.abs(Dm) > Rm,
            Nm = `raw (${bm(Am)}, ${bm(Dm)}) over ${am(xm)} ms, limit ${bm(Rm)}, filter v (${hm.toFixed(3)}, ${km.toFixed(3)}) px/ms, at ${am(dm)} ms`;
          Fm === Lm.i.Fy ? (lm.Fy++, mm.outlier(`spike put right: ${Nm} -> turned (${bm(Bm)}, ${bm(Pm)})`)) : Im ? (lm.pastLimit++, mm.outlier(`kept past limit: ${Nm}`)) : xm > 50 && (lm.longFrames++, mm.remote || mm.outlier(`long frame: ${Nm}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = mm => {
          this.pointerType = mm.pointerType, this.pointerMoved = "pointermove" === mm.type
        }, this.onMouseMove = mm => {
          var Hm;
          const Um = null !== document.pointerLockElement;
          if (Lm.m.mouseMove(mm, Um), !this.topicOn) return;
          const dm = this.tally,
            {
              movementX: xm,
              movementY: Am
            } = mm;
          dm.events++, dm.pointers.set(this.pointerType, (null !== (Hm = dm.pointers.get(this.pointerType)) && void 0 !== Hm ? Hm : 0) + 1);
          const Dm = Math.max(Math.abs(xm), Math.abs(Am));
          dm.eventMax = Math.max(dm.eventMax, Dm), Dm > 0 && ("touch" !== this.pointerType || this.pointerMoved) && dm.pointerMoves++, Dm >= 200 && (dm.bigEvents++, this.eventOutlier(`big mousemove (${xm}, ${Am}) at ${am(mm.timeStamp)} ms, lock ${Um?"held":"free"}`))
        }, this.onLockChange = () => {
          const mm = document.pointerLockElement;
          mm ? Lm.m.lockGained() : Lm.m.change(Lm.c.lockLost), this.topicOn && (0, xm.j)("look", `pointer lock ${mm?`gained (${mm.tagName.toLowerCase()})`:"lost"} at ${am(performance.now())} ms`)
        }, this.onLockError = () => {
          Lm.m.change(Lm.c.lockError), this.topicOn && (0, xm.j)("look", `pointer lock request failed at ${am(performance.now())} ms`)
        }, this.onVisibility = () => {
          Lm.m.change("hidden" === document.visibilityState ? Lm.c.hidden : Lm.c.visible), this.topicOn && (0, xm.j)("look", `page ${document.visibilityState} at ${am(performance.now())} ms`)
        }, this.onFocus = () => {
          Lm.m.change(Lm.c.focus)
        }, this.onBlur = () => {
          Lm.m.change(Lm.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const mm = this.tally;
          if (this.tally = new km, !mm.moved()) return;
          if (this.remote && !mm.hasEvent()) {
            const Hm = performance.now();
            if (!mm.unlooked() || Hm - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Hm
          }
          const Hm = mm.looked > 0 ? mm.dtSum / mm.looked : NaN,
            Um = [`${mm.frames} frames (${mm.looked} looked, ${mm.idle} idle${"wasm"===Lm.m.client?`, ${mm.ak} carried`:""})`, `dt avg ${am(Hm)} min ${am(mm.dtMin)} max ${am(mm.dtMax)}, ${mm.longFrames} long`, `${mm.events} mousemoves (max ${bm(mm.eventMax)} px, ${mm.bigEvents} big)`, `raw (${bm(mm.raw[0])}, ${bm(mm.raw[1])}) turned (${bm(mm.turned[0])}, ${bm(mm.turned[1])})`, `peak ${mm.peakRate.toFixed(2)} px/ms`, `put right ${mm.Fy}, past limit ${mm.pastLimit}, lock skips ${mm.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          mm.dropped > 0 && Um.push(`${mm.dropped} doubled spike copies dropped`), mm.cameraSets > 0 && Um.push(`${mm.cameraSets} camera sets`), mm.cameraSetsLost > 0 && Um.push(`${mm.cameraSetsLost} camera set records lost`), mm.lost > 0 && Um.push(`${mm.lost} records lost`), mm.suppressed > 0 && Um.push(`${mm.suppressed} outlier lines not shown`), (0, xm.j)("look", `1s: ${Um.join("; ")}`);
          const dm = [];
          mm.events > 0 && dm.push(`moves by pointer: ${Array.from(mm.pointers,(mm=>{let[Hm,Um]=mm;return`${Hm} ${Um}`})).join(", ")}`), "wasm" === Lm.m.client && dm.push(`menu ${mm.menuFrames}, frozen ${mm.frozenFrames}, lockless ${mm.locklessFrames} frames`, `moves dropped: unpointed ${mm.unpointedDrops}, menu ${mm.menuDrops}, frozen ${mm.frozenDrops}`), dm.length > 0 && (!this.remote || mm.inputWorthLogging()) && (0, xm.j)("look", `1s input: ${dm.join("; ")}`)
        }
      }
      start(mm, Hm) {
        if (Lm.m.start(mm, null !== document.pointerLockElement), this.takes = Hm, this.topicOn) {
          const {
            screen: Hm
          } = window;
          (0, xm.j)("look", `start: ${mm} client, dpr ${window.devicePixelRatio}, screen ${Hm.width}x${Hm.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Fm.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const mm of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(mm, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, xm.h)("look", (() => Lm.m.dumpText()))
        }
      }
      outlier(mm) {
        const Hm = this.tally;
        Hm.outliers >= 20 ? Hm.suppressed++ : (Hm.outliers++, (0, xm.j)("look", mm))
      }
      eventOutlier(mm) {
        const Hm = this.tally;
        Hm.eventLines >= 10 ? Hm.suppressed++ : (Hm.eventLines++, (0, xm.j)("look", mm))
      }
      takeRecords() {
        if (null === this.takes) return;
        const mm = this.takes.look();
        if (mm.length >= hm) {
          this.counted(Lm.c.stepsLost, mm[0]), this.counted(Lm.c.droppedCopies, mm[1]);
          for (let Hm = hm; Hm + Lm.d <= mm.length; Hm += Lm.d) this.record(mm, Hm)
        }
        const Hm = this.takes.cameraSets();
        if (Hm.length >= dm.s) {
          this.counted(Lm.c.cameraSetsLost, Hm[0]);
          for (let mm = dm.s; mm + dm.v <= Hm.length; mm += dm.v) Lm.m.cameraSet(Hm, mm), this.topicOn && (this.tally.cameraSets++, this.outlier(Pm(Hm, mm)))
        }
      }
      counted(mm, Hm) {
        if (0 === Hm) return;
        if (Lm.m.change(mm, Hm), !this.topicOn) return;
        const Um = this.tally;
        mm === Lm.c.droppedCopies ? Um.dropped += Hm : mm === Lm.c.stepsLost ? Um.lost += Hm : Um.cameraSetsLost += Hm
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let lm = null;

    function Im(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return lm ??= new Rm, lm.start(mm, Hm), lm.record
    }

    function Nm() {
      var mm;
      null === (mm = lm) || void 0 === mm || mm.endTake()
    }
    async function sm(mm) {
      var Hm;
      null === (Hm = lm) || void 0 === Hm || Hm.takeRecords();
      const {
        clientHintsRead: dm,
        debugDeviceLines: xm
      } = await Um.e(38).then((() => Um(14247)));
      await dm, Lm.m.save({
        ...mm,
        device: xm()
      })
    }
  },
  39866: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = new Set(["chunkBorders"])
  },
  43242: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => dm
    });
    const dm = 3,
      xm = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40132: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => Lm
    });
    var dm = Um(2061),
      xm = Um(3784);

    function Am(mm) {
      var Hm;
      return {
        ...xm.c.store,
        yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
      }
    }

    function Dm(mm, Hm) {
      mm instanceof Promise ? mm.then(Hm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : Hm(mm)
    }
    class Bm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var Hm;
        this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
      }
      resize(mm, Hm) {
        var Um;
        this.size = {
          width: mm,
          height: Hm
        }, null === (Um = this.opened) || void 0 === Um || Um.resize(mm, Hm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Pm {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, Hm) {
        var Um;
        this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
      }
      setNametag(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
      }
      playEmote(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
      }
      setArmour(mm) {
        var Hm;
        this.armour = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setArmour(mm)
      }
      showScene(mm) {
        var Hm;
        this.sceneShown = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.showScene(mm)
      }
      setParked(mm) {
        var Hm;
        this.parked = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setParked(mm)
      }
      setStill(mm) {
        var Hm;
        this.still = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setStill(mm)
      }
      setOrbit(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var Hm;
        await this.ready, await (null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, Hm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm))
      }
      lastShown() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, Hm, Um;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, Hm, Um;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm || null === (Um = Hm.cantDraw) || void 0 === Um ? void 0 : Um.call(Hm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        this.size = Um, null === (mm = this.opened) || void 0 === mm || mm.resize(...Um)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const Lm = new class {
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
        return new Bm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new Bm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new Bm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, Hm) {
        return new Pm(this.current().openCharacter(mm, Hm))
      }
    }
  },
  44886: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      reportLowDroppedToClassic: () => am,
      reportShaderPackCouldntRun: () => hm,
      reportShaderPackFailedInGame: () => bm,
      reportShaderPackSession: () => km
    });
    var dm = Um(454),
      xm = Um(906),
      Am = Um(1976),
      Dm = Um(2483),
      Bm = Um(1988),
      Pm = Um(43027),
      Lm = Um(1197),
      Fm = Um(43023);

    function hm(mm) {
      (0, Dm.reportClientError)("matchmake_failed", mm, dm.n[dm.n.SHADER_PACK])
    }

    function bm() {
      hm("shaderPack:failedToCompile"), Fm.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: Hm
          } = await Um.e(202).then((() => Um(11102)));
          await Hm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: mm
          } = await Promise.resolve().then((() => Um(6431)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the shader pack preset", mm)
      }))
    }

    function am() {
      hm("shaderPack:lowDroppedToClassic"), Fm.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: Hm
          } = await Um.e(202).then((() => Um(11102)));
          await Hm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: mm
          } = await Promise.resolve().then((() => Um(6431)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the Low WebGL2 dropped", mm)
      }))
    }
    async function km(mm, Hm) {
      var Um;
      const dm = null === (Um = await Fm.shaderPackPage.preload()) || void 0 === Um ? void 0 : Um.listing,
        Dm = (0, Pm.d)();
      dm && null !== Dm && await Bm.d.reportShaderPackSession(mm, {
        packId: dm.packId,
        sourceHash: dm.sourceHash,
        game: (0, Am.g)(Hm, xm.H, "other"),
        playSessionId: Dm,
        visitSessionId: (0, Lm.f)()
      })
    }
  },
  43067: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      e: () => Am
    });
    let dm = [];

    function xm(mm) {
      dm.push(mm)
    }

    function Am() {
      for (let Hm = 0; Hm < dm.length; Hm++) try {
        dm[Hm]()
      } catch (mm) {
        console.error("Error in a game reset callback:", mm)
      }
      dm = []
    }
  },
  13869: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      c: () => Dm,
      f: () => Bm,
      i: () => Am
    });
    let dm = Promise.resolve(),
      xm = !1;

    function Am(mm) {
      dm = mm, xm = !1;
      const Hm = () => {
        dm === mm && (xm = !1)
      };
      mm.then(Hm, Hm)
    }

    function Dm() {
      return dm
    }

    function Bm() {
      xm = !0
    }

    function Pm() {
      return xm
    }
  },
  43038: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Dm,
      g: () => Pm,
      j: () => Lm
    });
    let dm = 0;
    const xm = new Set;

    function Am() {
      for (const mm of [...xm]) mm()
    }

    function Dm(mm) {
      let Hm = !0;
      dm++, 1 === dm && Am();
      const Um = () => {
        Hm && (Hm = !1, null === mm || void 0 === mm || mm.removeEventListener("abort", Um), dm--, 0 === dm && Am())
      };
      return null !== mm && void 0 !== mm && mm.aborted ? Um() : null === mm || void 0 === mm || mm.addEventListener("abort", Um, {
        once: !0
      }), Um
    }

    function Bm(mm, Hm) {
      const Um = Dm(Hm);
      return mm.then(Um, Um), mm
    }

    function Pm() {
      return dm > 0
    }

    function Lm(mm) {
      return xm.add(mm), () => {
        xm.delete(mm)
      }
    }
  },
  43031: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Am
    });
    var dm = Um(43038);
    let xm = 0;

    function Am(mm) {
      xm++;
      const Hm = (0, dm.f)(),
        Um = () => {
          Hm(), xm--
        };
      return mm.then(Um, Um), mm
    }

    function Dm() {
      return xm > 0
    }
  },
  43020: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      d: () => Am
    });
    const dm = 2;

    function xm(mm) {
      var Hm;
      return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== Hm ? Hm : "")
    }

    function Am() {
      return xm(navigator.connection)
    }

    function Dm(mm) {
      return function(mm, Hm, Um) {
        return void 0 !== mm && xm(mm) && "cellular" !== mm.type && (Um || void 0 !== Hm && Hm > 0 && Hm <= dm)
      }(navigator.connection, navigator.hardwareConcurrency, mm)
    }
  },
  11249: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      d: () => xm
    });
    let dm = null;

    function xm(mm) {
      dm = mm
    }

    function Am(mm) {
      return null !== dm && dm(mm)
    }
  },
  44890: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      f: () => Fm
    });
    var dm = Um(911),
      xm = Um(2400),
      Am = Um(1493),
      Dm = Um(13827);
    const Bm = [250, 500, 1e3, 2e3, 1250],
      Pm = 406;

    function Lm(mm) {
      if ("object" !== typeof mm || null === mm) return !1;
      const {
        code: Hm,
        message: Um
      } = mm, xm = dm.d.duplicateLobbyNameError;
      return (Hm === xm.code || Hm === Pm) && (Um === xm.text || Um === xm.text + dm.n)
    }
    async function Fm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.c;
      for (let xm = 0;; xm++) {
        let Dm;
        (0, Am.A)(Hm);
        try {
          return await mm()
        } catch (dm) {
          if (Dm = Bm[xm], void 0 === Dm || !Lm(dm)) throw dm
        }
        await Um(Dm, Hm)
      }
    }
    const hm = new Set([dm.d.duplicateLobbyNameError.code, dm.d.lobbyCantBeCreated.code, dm.d.roomDisposedEarlyError.code, dm.d.roomDisposedLateError.code, dm.d.serverRoomLimitReached.code]);

    function bm(mm) {
      if (Lm(mm)) return !0;
      const Hm = (0, Dm.h)(mm);
      return "number" === typeof Hm && hm.has(Hm)
    }
  },
  44978: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(936),
      xm = Um(92);
    const Am = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function Dm() {
      return "undefined" !== typeof window && (mm = (0, xm.isMobile)(), Hm = (0, dm.d)(), mm && null !== Hm && Am.has(Hm));
      var mm, Hm
    }
  },
  13820: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      c: () => Pm
    });
    var dm = Um(151);

    function xm(mm) {
      if (!mm.startsWith("{")) return mm;
      let Hm;
      try {
        Hm = JSON.parse(mm)
      } catch {
        return mm
      }
      return function(mm) {
        if (null === (0, dm.id)(mm)) return !1;
        const {
          params: Hm
        } = mm;
        return void 0 === Hm || "object" === typeof Hm && null !== Hm && Object.values(Hm).every((mm => "string" === typeof mm))
      }(Hm) ? Hm : mm
    }
    var Am = Um(1471),
      Dm = Um(1511);

    function Bm(mm) {
      return (0, Am.F)(Dm.f.get().getCurrentLanguageCode(), mm.translationKey, mm.params)
    }

    function Pm(mm) {
      const Hm = xm(mm);
      return "string" === typeof Hm ? Hm : Bm(Hm)
    }

    function Lm(mm) {
      const Hm = xm(mm);
      return "string" === typeof Hm ? Hm : Bm({
        translationKey: "moderation:kicked",
        params: {
          reason: Bm(Hm)
        }
      })
    }
  },
  43025: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => tm,
      d: () => jm
    });
    var dm = Um(144),
      xm = Um(135),
      Am = Um(998),
      Dm = Um(3931),
      Bm = Um(478),
      Pm = Um(4691),
      Lm = Um(151),
      Fm = Um(492),
      hm = Um(2544),
      bm = Um(1612),
      am = Um(7629),
      km = Um(92),
      Rm = Um(843),
      lm = Um(2438),
      Im = Um(801),
      Nm = Um(43027),
      sm = Um(25),
      pm = Um(1197),
      Mm = Um(2194),
      Km = Um(1005),
      Qm = Um(42589),
      qm = Um(1762),
      cm = Um(7181),
      Xm = Um(2273);

    function tm() {
      var mm, Hm;
      return [...null !== (mm = navigator.languages) && void 0 !== mm ? mm : [null !== (Hm = navigator.language) && void 0 !== Hm ? Hm : "none"], "En-Gb"]
    }

    function jm(mm, Hm, Um, jm, Zm) {
      const Cm = (0, dm.i)(Hm) ? (0, dm.r)(Hm) : null,
        nm = mm.isLoggedIn() && void 0 !== (0, xm.c)(Am.j, Rm.siteUsed) ? (0, Km.d)() : null,
        {
          review: om
        } = (0, qm.b)(),
        zm = {
          cookies: (0, lm.getAllCookiesForGameNameWithVariation)(Hm),
          isMobile: (0, km.isMobile)(),
          isUsingCustomGameTexturePack: null !== Cm && Zm(Cm),
          generalCookies: {
            joinDiscord: !!sm.f.getItem("DiscordPressed"),
            newGo: am.c,
            ...(0, Mm.c)(mm.getMetricsCookies()),
            trafficCode: jm,
            compliance: km.compliance,
            [Dm.e]: String(!(0, cm.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, km.getBrowserName)(),
            version: (0, km.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, km.getPlatformType)(),
            deviceType: (0, Im.c)()
          },
          isLoggedIn: mm.isLoggedIn(),
          lobbyName: Um,
          languages: tm(),
          version: Bm.d,
          siteUsed: Rm.siteUsed,
          subsiteUsed: Rm.subsiteUsed,
          playSessionId: (0, Nm.h)(Hm),
          visitSessionId: (0, pm.f)(),
          clientReason: hm.p.reason,
          budgetBasis: (0, Qm.h)(),
          utcOffsetMinutes: (0, Pm.f)(),
          inputClass: (0, Xm.e)(),
          ...null !== bm.n && {
            diagClaim: bm.n.claimId
          },
          ...null !== nm && {
            webGpuLoss: nm
          },
          ...null !== om && {
            review: om
          }
        };
      return null !== Cm && (0, Lm.rc)(Cm) ? (zm.lobbyName = (0, dm.h)(Cm, (0, dm.q)(Hm), Um), {
        roomName: `classic_${Fm.i}`,
        joinOptions: zm
      }) : {
        roomName: Hm,
        joinOptions: zm
      }
    }
  },
  13717: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      f: () => xm
    });
    let dm = null;

    function xm() {
      dm = performance.now()
    }

    function Am() {
      return dm
    }
  },
  39942: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(39817);
    let xm = null;

    function Am(mm) {
      xm = null === mm ? null : {
        ...mm
      }
    }

    function Dm(mm) {
      return null === xm ? mm : {
        horizontal: Math.min(mm.horizontal, xm.horizontal),
        vertical: Math.min(mm.vertical, xm.vertical)
      }
    }

    function Bm(mm) {
      const [Hm, Um] = (0, dm.d)(mm);
      return null === xm ? [Hm, Um] : [Math.max(mm[0], Math.min(Hm, xm.horizontal)), Math.max(mm[1], Math.min(Um, xm.vertical))]
    }
  },
  8555: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => tm,
      E: () => jm,
      H: () => Nm,
      I: () => Dm,
      K: () => Bm,
      O: () => cm,
      c: () => qm,
      e: () => pm,
      g: () => Cm,
      k: () => Zm,
      o: () => Im,
      p: () => Km,
      t: () => sm,
      v: () => Mm,
      z: () => Xm
    });
    var dm = Um(8564);
    const xm = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Am = xm;

    function Dm(mm) {
      Am = null !== mm && void 0 !== mm ? mm : xm
    }

    function Bm() {
      return Am
    }
    const Pm = new Set,
      Lm = new Set;
    let Fm = -1;
    const hm = new Set,
      bm = new Set;
    let am = 0,
      km = 0;
    const Rm = new Set,
      lm = new Set;

    function Im(mm) {
      return Pm.add(mm), () => {
        Pm.delete(mm)
      }
    }

    function Nm(mm, Hm) {
      for (const dm of Pm) try {
        dm(mm)
      } catch (Um) {
        Hm(Um)
      }
    }

    function sm(mm) {
      return Lm.add(mm), () => {
        Lm.delete(mm)
      }
    }

    function pm(mm, Hm) {
      const Um = Fm < 0 ? 0 : mm - Fm;
      Fm = mm;
      for (const xm of Lm) try {
        xm(Um)
      } catch (dm) {
        Hm(dm)
      }
    }

    function Mm(mm) {
      return hm.add(mm), () => {
        hm.delete(mm)
      }
    }

    function Km(mm) {
      return bm.add(mm), () => {
        bm.delete(mm)
      }
    }
    let Qm = 0;

    function qm(mm) {
      Qm += mm
    }

    function cm() {
      const mm = Qm;
      return Qm = 0, mm
    }

    function Xm(mm) {
      return Rm.add(mm), () => {
        Rm.delete(mm)
      }
    }

    function tm(mm) {
      return lm.add(mm), () => {
        lm.delete(mm)
      }
    }

    function jm() {
      am = 0, km = 0, Fm = -1
    }

    function Zm(mm, Hm) {
      if ("paced" === mm) return km += Hm, null;
      if ("drawn" !== mm && "skipped" !== mm) return null;
      const Um = Hm + km;
      return km = 0, Um
    }

    function Cm(mm, Hm, Um, xm) {
      const Am = (0, dm.i)(Hm),
        Dm = mm > 0 ? performance.now() : 0;
      for (let dm = 0; dm < mm; dm++)
        for (const mm of Rm) try {
          mm()
        } catch (Bm) {
          xm(Bm)
        }
      if (mm > 0 && qm(performance.now() - Dm), null !== Um) {
        for (const mm of hm) try {
          mm(Um)
        } catch (Bm) {
          xm(Bm)
        }
        am += Um
      }
      if ("drawn" === Hm) {
        const mm = am;
        am = 0;
        for (const Hm of bm) try {
          Hm(mm)
        } catch (Bm) {
          xm(Bm)
        }
      }
      for (const dm of lm) try {
        dm(mm, Am)
      } catch (Bm) {
        xm(Bm)
      }
    }
  },
  43265: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Am
    });
    var dm = Um(42539);
    let xm = null;

    function Am(mm) {
      xm = mm
    }

    function Dm() {
      const mm = xm;
      if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.xW)) return null;
      if ((0, dm.i)(mm)) return !1;
      try {
        return mm.xW()
      } catch (Hm) {
        return (0, dm.j)(mm, Hm), !1
      }
    }
  },
  8588: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => Am,
      j: () => Dm,
      k: () => dm,
      l: () => Bm
    });
    const dm = {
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
      xm = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Am = {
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
      Dm = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Bm = [16]
  },
  44808: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      f: () => Am,
      j: () => xm
    });
    let dm = null;

    function xm(mm) {
      dm = mm
    }

    function Am(mm) {
      dm === mm && (dm = null)
    }

    function Dm() {
      var mm;
      null === (mm = dm) || void 0 === mm || mm()
    }
  },
  44627: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(4938),
      xm = Um(4943);

    function Am() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Dm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Am;
      (0, xm.m)(dm.j.PointerLock, dm.l.Releasing, 0, 0, 0), mm()
    }
  },
  43141: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => am,
      h: () => bm,
      k: () => Rm,
      m: () => pm,
      n: () => hm
    });
    var dm = Um(14),
      xm = Um(4938),
      Am = Um(4943),
      Dm = Um(4947),
      Bm = Um(5096),
      Pm = Um(17);
    let Lm = !1;
    const Fm = [0, 0];

    function hm(mm, Hm) {
      if (Lm = 0 !== mm || 0 !== Hm, (0, Dm.c)() && Lm) return !1;
      const Um = (0, Am.m)(xm.j.Joystick, 0, mm, Hm, 0);
      return Um && (Fm[0] = mm, Fm[1] = Hm), Um
    }

    function bm() {
      return Lm
    }
    const am = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function km(mm) {
      return mm.classList.contains("TouchKeyHit") && lm() ? null : mm.firstElementChild
    }

    function Rm(mm) {
      return mm.classList.contains("TouchKeyHit") && !mm.classList.contains("CanvasZone") ? {
        whole: !lm(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Im(km(mm))
      }
    }

    function lm() {
      return document.documentElement.classList.contains(Bm.o)
    }

    function Im(mm) {
      return !(mm instanceof HTMLElement) || mm.offsetWidth <= 0 || mm.offsetHeight <= 0 ? null : {
        width: mm.offsetWidth,
        height: mm.offsetHeight
      }
    }

    function Nm(mm, Hm) {
      const Um = mm => Math.min(65535, Math.round(4 * mm));
      return (Um(mm) | Um(Hm) << 16) >>> 0
    }

    function sm(mm) {
      return {
        x: mm.left + mm.width / 2,
        y: mm.top + mm.height / 2,
        radius: Math.min(mm.width, mm.height) / 2
      }
    }
    const pm = new class {
      constructor(mm) {
        this.write = mm, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Hm ? this.elements.set(mm, {
          element: Hm,
          hidden: Um
        }) : this.elements.delete(mm), this.measureOne(mm)
      }
      measure() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = mm.left, this.canvasTop = mm.top;
        for (const Hm of this.elements.keys()) this.measureOne(Hm)
      }
      hitZone(mm, Hm) {
        let Um = null,
          dm = 1;
        for (const xm of this.elements.keys()) {
          const Am = this.shown(xm);
          if (!Am) continue;
          const {
            rect: Dm,
            element: Bm
          } = Am, Pm = sm(Dm), Lm = Math.max(0, Dm.width / 2 - Pm.radius), Fm = Math.max(0, Dm.height / 2 - Pm.radius), hm = Math.max(0, Math.abs(mm - Pm.x) - Lm), bm = Math.max(0, Math.abs(Hm - Pm.y) - Fm), am = Bm.firstElementChild;
          let Rm = Math.hypot(hm, bm) / Pm.radius;
          const lm = Im(km(Bm));
          lm && (Rm = Math.min(Rm, Math.max(2 * Math.abs(mm - Pm.x) / lm.width, 2 * Math.abs(Hm - Pm.y) / lm.height))), Rm < dm && (Um = {
            code: xm,
            element: Bm,
            key: am,
            ...Pm
          }, dm = Rm)
        }
        return Um
      }
      measureOne(mm) {
        const Hm = this.shown(mm);
        if (!Hm) return void this.write(xm.j.TouchZone, mm, 0, 0, 0);
        const {
          rect: Um,
          element: dm
        } = Hm, Am = sm(Um);
        this.write(xm.j.TouchZone, mm, Am.x - this.canvasLeft, Am.y - this.canvasTop, Nm(Um.width, Um.height));
        const Dm = Im(km(dm));
        this.write(xm.j.TouchZone, 256 | mm, 0, 0, Dm ? Nm(Dm.width, Dm.height) : 0)
      }
      shown(mm) {
        const Hm = this.elements.get(mm),
          Um = dm.d.get("worldPanelHud");
        if (!Hm || Hm.hidden || "none" === Um) return null;
        const xm = Hm.element.getBoundingClientRect();
        return xm.width <= 0 || xm.height <= 0 ? null : {
          rect: xm,
          element: Hm.element
        }
      }
    }(Am.m);
    (0, Pm.p)(Bm.f, (() => {
      pm.measure()
    }))
  },
  8343: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Dm,
      j: () => Lm
    });
    var dm = Um(4938),
      xm = Um(4943);
    const Am = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Dm(mm) {
      return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Am.has(mm.type))
    }

    function Bm(mm) {
      let Hm = null;
      const Um = Um => {
          const xm = Dm(Um);
          xm !== Hm && (Hm = xm, mm(dm.j.UiCapture, dm.z.Keyboard, 0, 0, xm ? dm.z.Keyboard : 0))
        },
        xm = mm => {
          Um(mm.target)
        },
        Am = mm => {
          Um(mm.relatedTarget)
        },
        Bm = () => {
          Um(document.activeElement)
        },
        Pm = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", xm, Pm), document.addEventListener("focusout", Am, Pm), document.addEventListener("keydown", Bm, Pm), Um(document.activeElement), () => {
        document.removeEventListener("focusin", xm, Pm), document.removeEventListener("focusout", Am, Pm), document.removeEventListener("keydown", Bm, Pm)
      }
    }
    const Pm = new Map;

    function Lm(mm, Hm) {
      var Um;
      let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Pm.set(dm, (null !== (Um = Pm.get(dm)) && void 0 !== Um ? Um : 0) & ~mm | Hm & mm);
      let Am = 0;
      for (const xm of Pm.values()) Am |= xm;
      return (0, xm.r)(mm, Am & mm)
    }
  },
  44895: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Im,
      g: () => Nm
    });
    var dm = Um(44899),
      xm = Um(2388),
      Am = Um(911),
      Dm = Um(2347),
      Bm = Um(2538),
      Pm = Um(1478),
      Lm = Um(843),
      Fm = Um(1385);
    async function hm(mm, Hm) {
      const {
        "3PSIDMCPP": Um
      } = await (0, Fm.postJsonWithMetricsCookiesAndJsonResponse)(`${Pm.clientSideServerUrls.indexUrl}/index/app-attestation`, Hm, {
        retries: 0
      }, mm.getMetricsCookies());
      mm.setAppAttestedAuthJwt(Um)
    }
    async function bm(mm) {
      if ("mobileAndroid" === Lm.siteUsed && await async function(mm) {
          try {
            return await hm(mm, {
              trafficCode: await mm.getTrafficCode()
            }), !0
          } catch (Hm) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Hm), !1
          }
        }(mm)) return !0;
      try {
        const {
          token: Hm
        } = await (0, Bm.b)();
        return await hm(mm, {
          appCheckToken: Hm
        }), !0
      } catch (Hm) {
        return Hm instanceof xm.c && "failed" === Hm.code ? (console.warn("The app couldn't get an App Check token:", Hm), mm.markAppAttestationTried()) : console.error("Failed to attest the app:", Hm), !1
      }
    }
    async function am(mm, Hm) {
      return function(mm) {
        return "object" === typeof mm && null !== mm && mm.code === Am.d.VpnIp.code
      }(Hm) && function(mm) {
        return Dm.appBridge.supports("appCheck") && mm.isLoggedIn() && !mm.hasTriedAppAttestation()
      }(mm) && await bm(mm)
    }
    var km = Um(43025),
      Rm = Um(42521),
      lm = Um(42729);
    const Im = dm.c.timeForPlayerToConnect - 1e4;
    async function Nm(mm, Hm, Um, dm) {
      let xm;
      try {
        xm = await mm.getTrafficCode()
      } catch (Fm) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Fm), new lm.z(Fm)
      }
      const {
        gameNameWithVariation: Am,
        lobbyName: Dm
      } = Hm, Bm = () => {
        const Hm = (0, km.d)(mm, Am, Dm, xm, (mm => {
          var Hm;
          return null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.isUsingCustomGameTexturePack(mm)) && void 0 !== Hm && Hm
        }));
        Hm.joinOptions.wasmClient = !0;
        const Bm = (0, Rm.T)();
        return null !== Bm && (Hm.joinOptions.renderBackend = Bm), Hm.joinOptions.joinAdHold = dm, Hm
      }, {
        roomName: Pm,
        joinOptions: Lm
      } = Bm();
      return {
        endpoint: Hm.endpoint,
        roomName: Pm,
        joinOptions: Lm,
        session: {
          gameNameWithVariation: Am,
          lobbyName: Dm,
          playerDbId: mm.whamm
        },
        optionsAfterRefusal: async Hm => await am(mm, Hm) ? Bm().joinOptions : null
      }
    }
  },
  45091: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => km,
      g: () => bm,
      k: () => hm,
      o: () => am
    });
    var dm = Um(6582),
      xm = Um(39942),
      Am = Um(6553),
      Dm = Um(44969),
      Bm = Um(42777);
    let Pm = null,
      Lm = null,
      Fm = null;

    function hm(mm) {
      Pm = mm, Lm = null
    }

    function bm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Pm) || void 0 === Hm ? void 0 : Hm.footprint()) && void 0 !== mm ? mm : null
    }

    function am() {
      var mm;
      Pm = null, Lm = null, null === (mm = Fm) || void 0 === mm || mm.sessionStopped()
    }

    function km() {
      return Fm ??= new Bm.d((0, Am.l)(), {
        gc: () => {
          const mm = (0, dm.d)();
          return null === mm ? null : {
            full30s: mm.fullGcs30s(),
            high: null !== mm.highEpisode()
          }
        },
        resetBaseline: () => {
          Lm = null
        },
        markBaseline: () => {
          Lm ??= bm()
        },
        headroomBytes: () => {
          const mm = bm();
          return null === mm || null === Lm ? null : Lm + (0, Am.k)() - mm
        },
        sheds: () => {
          var mm, Hm;
          return null !== (mm = null === (Hm = Pm) || void 0 === Hm ? void 0 : Hm.sheds()) && void 0 !== mm ? mm : 0
        },
        reachable: xm.f
      }, {
        now: () => performance.now(),
        after: (mm, Hm) => {
          const Um = setTimeout(Hm, mm);
          return () => {
            clearTimeout(Um)
          }
        }
      }, (() => {
        const mm = (0, Dm.f)();
        null !== mm && (0, Dm.m)(mm)
      }), (mm => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${mm}`)
      })), Fm
    }
  },
  8830: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return Dm(mm, Hm)
    }

    function xm(mm, Hm) {
      return Dm(Am(mm), Am(Hm))
    }

    function Am(mm) {
      var Hm, Um, dm, xm, Am;
      return {
        textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
        modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
        skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
        customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
      }
    }

    function Dm(mm, Hm) {
      if (mm === Hm) return !0;
      if ("object" !== typeof mm || "object" !== typeof Hm || null === mm || null === Hm || Array.isArray(mm) !== Array.isArray(Hm)) return !1;
      const Um = mm,
        dm = Hm,
        xm = Object.keys(Um);
      return xm.length === Object.keys(dm).length && xm.every((mm => Object.prototype.hasOwnProperty.call(dm, mm) && Dm(Um[mm], dm[mm])))
    }
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    })
  },
  44964: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Km,
      g: () => cm,
      j: () => Qm,
      n: () => Nm,
      q: () => Im
    });
    var dm = Um(10313),
      xm = Um(1603),
      Am = Um(2400),
      Dm = Um(1493),
      Bm = Um(44890),
      Pm = Um(10306),
      Lm = Um(42741),
      Fm = Um(42729),
      hm = Um(825);
    const bm = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      am = 3,
      km = [500, 1500];

    function Rm(mm) {
      const Hm = new URL(mm);
      return {
        secure: "https:" === Hm.protocol || "wss:" === Hm.protocol,
        host: Hm.host,
        pathname: Hm.pathname.replace(/\/+$/, ""),
        search: Hm.searchParams.toString()
      }
    }

    function lm(mm, Hm, Um) {
      const {
        secure: dm,
        host: xm,
        pathname: Am,
        search: Dm
      } = Rm(mm);
      return `${dm?"https":"http"}://${xm}${Am}/matchmake/${Hm}/${encodeURIComponent(Um)}${Dm?`?${Dm}`:""}`
    }

    function Im(mm, Hm) {
      var Um;
      const dm = null !== (Um = Hm.protocol) && void 0 !== Um ? Um : "ws";
      if ("ws" !== dm) throw new Error(`seat reservation asks for the ${dm} transport`);
      const {
        secure: xm,
        host: Am,
        pathname: Dm,
        search: Bm
      } = Rm(mm), Pm = new URLSearchParams(Bm);
      Pm.append("sessionId", Hm.sessionId), Hm.reconnectionToken && Pm.append("reconnectionToken", Hm.reconnectionToken);
      return `${xm?"wss":"ws"}://${Hm.room.publicAddress||`${Am}${Dm}`}/${Hm.room.processId}/${Hm.room.roomId}?${Pm.toString()}`
    }
    async function Nm(mm, Hm, Um) {
      var Lm;
      let bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Rm = null !== (Lm = bm.sleep) && void 0 !== Lm ? Lm : Am.c,
        Im = new Dm.e(bm.signal),
        Nm = new Pm.c((() => {
          (0, Dm.l)(Im.controller, new Pm.d("seat"))
        })),
        {
          signal: Km
        } = Im;
      try {
        const Am = await (0, Bm.f)((() => async function(mm, Hm, Um, Am) {
          var Bm;
          const {
            signal: Pm,
            sleep: Lm
          } = Am, bm = lm(mm, "joinOrCreate", Hm), Rm = JSON.stringify(Um), {
            credentials: Im,
            path: Nm
          } = function(mm) {
            return (0, dm.r)(new URL(mm).hostname) ? "no_cookies" === hm.d.seat_no_cookies_v1 ? {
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
          let Km = null;
          for (let dm = 0; dm < am; dm++) {
            var Qm;
            if (dm > 0) await Lm(null !== (Qm = km[dm - 1]) && void 0 !== Qm ? Qm : 1500, Pm);
            let mm;
            (0, Dm.A)(Pm), (0, xm.eb)("wasm_seat_asked", performance.now(), Nm);
            try {
              mm = await pm(bm, Rm, Im, Am)
            } catch (qm) {
              (0, Dm.A)(Pm), Km = sm(qm);
              continue
            }
            const {
              response: Hm,
              answer: Um,
              refusal: Bm,
              lost: hm
            } = mm;
            if (null === hm) {
              if (null !== Bm) throw Mm(Bm, Um);
              if (Hm.ok && null !== Um && Xm(Um)) return (0, xm.eb)("wasm_seat_answered", performance.now(), Nm), Um;
              Km = new Fm.x(`seat request answered HTTP ${Hm.status}${null===Um?" without JSON":" without a seat"}`, !1, void 0, Hm.status)
            } else Km = sm(hm.error)
          }
          throw null !== (Bm = Km) && void 0 !== Bm ? Bm : new Fm.x("seat request made no attempt", !1)
        }(mm, Hm, Um, {
          ...bm,
          signal: Km,
          sleep: Rm
        })), Km, Rm);
        return Nm.answered(), Am
      } finally {
        Nm.stop(), Im.unfollow()
      }
    }

    function sm(mm) {
      return new Fm.x(mm instanceof Error ? mm.message : String(mm), !0, mm)
    }
    async function pm(mm, Hm, Um, dm) {
      var xm;
      const {
        signal: Am
      } = dm, Bm = null !== (xm = dm.fetch) && void 0 !== xm ? xm : fetch, Pm = await Bm(mm, {
        method: "POST",
        headers: {
          ...bm,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Hm,
        credentials: Um,
        signal: Am
      }), {
        answer: Lm,
        lost: Fm
      } = await async function(mm) {
        try {
          const Hm = await mm.json();
          return {
            answer: "object" === typeof Hm && null !== Hm ? Hm : null,
            lost: null
          }
        } catch (Hm) {
          return {
            answer: null,
            lost: Hm instanceof SyntaxError ? null : {
              error: Hm
            }
          }
        }
      }(Pm), hm = null !== Lm && "string" === typeof Lm.error ? Lm.error : null;
      var am;
      null !== hm && (null === (am = dm.onRefusal) || void 0 === am || am.call(dm));
      return (0, Dm.A)(Am), {
        response: Pm,
        answer: Lm,
        refusal: hm,
        lost: Fm
      }
    }

    function Mm(mm, Hm) {
      return new Fm.l(mm, "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.code) ? Hm.code : 0, (0, Lm.p)(mm).text)
    }
    class Km extends Error {
      constructor(mm, Hm, Um) {
        super(mm), this.code = Hm, this.fromMatchmaker = Um, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function Qm(mm, Hm, Um) {
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Am,
        answer: Dm,
        refusal: Bm,
        lost: Pm
      } = await pm(lm(mm, "reconnect", Hm), JSON.stringify({
        reconnectionToken: Um
      }), !0 === xm.sharesQuestionConnection && (0, dm.r)(Rm(mm).host) ? "omit" : "include", xm);
      if (null !== Pm) throw Pm.error;
      if (!Am.ok) {
        const mm = null !== Dm && "number" === typeof Dm.code && 0 !== Dm.code ? Dm.code : null;
        throw new Km(`the seat's reconnect was refused: ${null!==Bm&&void 0!==Bm?Bm:`HTTP ${Am.status}`}`, null !== mm && void 0 !== mm ? mm : Am.status, null !== mm)
      }
      if (null !== Bm) throw Mm(Bm, Dm);
      if (null === Dm || !Xm(Dm)) throw new Error("the seat's reconnect answered " + (null === Dm ? "without JSON" : "without a seat"));
      return {
        ...Dm,
        reconnectionToken: Um
      }
    }
    const qm = 10;

    function cm(mm) {
      if (mm.byteLength < 2 || mm[0] !== qm) return null;
      const Hm = 2 + mm[1];
      return Hm > mm.byteLength ? null : (new TextDecoder).decode(mm.subarray(2, Hm))
    }

    function Xm(mm) {
      const Hm = mm.room;
      return "string" === typeof mm.sessionId && "object" === typeof Hm && null !== Hm && "string" === typeof Hm.roomId && "string" === typeof Hm.processId && "string" === typeof Hm.name
    }
  },
  8826: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Bm
    });
    var dm = Um(3181),
      xm = Um(8830);
    let Am = null;

    function Dm(mm) {
      Am = {
        pack: mm.metaData.id === dm.e ? null : mm
      }
    }

    function Bm(mm) {
      return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
    }
  },
  42386: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  45107: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    });
    const dm = "bloxd-wasm-joined",
      xm = "bloxd-wasm-first-view"
  },
  44875: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      followPageUiPack: () => Ql,
      loadGameAheadOfCode: () => Oa,
      packForGame: () => Kl,
      playWasmGame: () => ul,
      prefetchWasmPreviews: () => ua,
      setGamePackConfirm: () => DR,
      startWasmPlay: () => tl,
      startWasmPreviews: () => Ja
    });
    var dm = Um(911),
      xm = Um(1506),
      Am = Um(454),
      Dm = Um(44879),
      Bm = Um(2704),
      Pm = Um(17),
      Lm = Um(7614),
      Fm = Um(7971),
      hm = Um(1748),
      bm = Um(2404),
      am = Um(1762),
      km = Um(10930),
      Rm = Um(1603),
      lm = Um(13869),
      Im = Um(906),
      Nm = Um(1607),
      sm = Um(7469),
      pm = Um(2573),
      Mm = Um(6355);
    let Km = null,
      Qm = null,
      qm = null,
      cm = !1,
      Xm = "previews",
      tm = null,
      jm = !1,
      Zm = 0,
      Cm = null,
      nm = 0;

    function om(mm) {
      Xm = mm
    }

    function zm(mm) {
      var Hm;
      const Um = mm instanceof Error ? mm.name : null;
      return null !== (Hm = Im.h.find((mm => mm === Um))) && void 0 !== Hm ? Hm : "other"
    }

    function Jm() {
      Km ??= performance.now()
    }

    function um() {
      Tm(null === tm || "ok" === tm ? "stopped" : tm)
    }

    function Tm(mm) {
      var Hm;
      const Um = Cm;
      if (null === Um) return;
      Cm = null;
      const dm = performance.now();
      (0, Nm.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (Hm = Qm) && void 0 !== Hm ? Hm : Um) - Um)),
        bootMs: Math.round(dm - Um),
        recycles: Zm
      }, {
        outcome: mm,
        deviceMemory: (0, sm.g)()
      })
    }

    function em(mm) {
      Qm ??= performance.now(), tm = mm, nm > 0 && Sm()
    }

    function Sm() {
      null !== Qm && null !== tm && (0, Rm.eb)("wasm_loaded", Qm, `${tm}:${(0,sm.g)()}`)
    }
    const rm = {
      ready: () => {
        pm.c.markAdmissionAwaited()
      },
      adEnded: () => {
        pm.c.markJoinAdEnded()
      },
      admitted: () => {
        pm.c.markAdmitted()
      }
    };
    var gm = Um(44886),
      ym = Um(483),
      Em = Um(843),
      Vm = Um(25);
    var Wm = Um(43027),
      Om = Um(1988),
      fm = Um(44890),
      Gm = Um(13827),
      wm = Um(10306),
      Ym = Um(43633),
      im = Um(44893),
      mH = Um(42741),
      HH = Um(42722),
      UH = Um(7881),
      dH = Um(42729),
      xH = Um(42736),
      AH = Um(44895),
      DH = Um(1520),
      BH = Um(106),
      PH = Um(7629),
      LH = Um(4187),
      FH = Um(1423);
    const hH = {
      HB: () => (0, DH.e)(),
      inbuiltOverwritten: () => PH.h,
      inbuiltHidden: () => PH.f,
      reflectApplyHit: () => FH.b,
      definerHit: () => BH.currentUrl.c,
      emitReplaced: () => (0, Pm.b)(),
      confirmMesh: () => (0, LH.h)(),
      decodeReplaced: () => (0, LH.e)(),
      confirmMeshHitStack: () => (0, LH.l)()
    };
    var bH = Um(42747),
      aH = Um(44901);
    var kH = Um(14),
      RH = Um(2711),
      lH = Um(2672),
      IH = Um(2764),
      NH = Um(1471),
      sH = Um(1511),
      pH = Um(42488);

    function MH() {
      return sH.f.get().getCurrentLanguageCode()
    }

    function KH(mm) {
      const Hm = () => {
        mm({
          translate: (mm, Hm) => (0, NH.B)(MH(), mm, Hm),
          keyBindingText: mm => {
            const Hm = (0, lH.t)(mm, kH.d.get("isTouchScreen"));
            return null !== Hm ? (0, NH.F)(MH(), Hm.translationKey, Hm.params) : (0, lH.m)((0, lH.p)(mm))
          },
          socialBadge: IH.h,
          hiddenNames: RH.d.shown,
          loadsFontRest: (0, pH.e)(MH())
        })
      };
      let Um = !1;
      const dm = () => {
        const mm = MH();
        (0, NH.o)(mm).then((() => {
          Um || mm !== MH() || Hm()
        }))
      };
      let xm = (0, IH.i)();
      Hm(), dm();
      const Am = [(0, sH.g)((() => {
        Hm(), dm()
      })), (0, Pm.p)("customBindingsChanged", Hm), (0, Pm.p)("appManagerUpdated|isTouchScreen", Hm), (0, IH.c)((() => {
        const mm = (0, IH.i)();
        mm !== xm && (xm = mm, Hm())
      })), RH.d.subscribe(Hm)];
      return () => {
        Um = !0;
        for (const mm of Am) mm()
      }
    }
    var QH = Um(1559),
      qH = Um(1473),
      cH = Um(44627),
      vH = Um(42812);
    const XH = {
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
      wasmScreens: qH.wasmScreens
    };
    let tH = null;

    function jH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === tH ? function(mm) {
        var Hm, Um;
        let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [xm, Am] = mm.split(":"), Dm = null !== (Hm = null === (Um = XH[xm]) || void 0 === Um ? void 0 : Um[Am]) && void 0 !== Hm ? Hm : mm;
        return Dm.replace(/\{\{(\w+)\}\}/g, ((mm, Hm) => {
          var Um;
          return null !== (Um = dm[Hm]) && void 0 !== Um ? Um : mm
        }))
      }(mm, Hm) : tH(mm, Hm)
    }
    const ZH = {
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
      CH = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let nH = 0;

    function oH(mm, Hm, Um) {
      const dm = document.createElement(mm);
      return dm.className = Hm, Um.append(dm), dm
    }

    function zH(mm, Hm) {
      (0, cH.c)(), nH++;
      const Um = `failureScreen-${nH}`,
        dm = document.createElement("div");
      dm.className = "GenericPopup", dm.style.cssText = "position:relative;z-index:100", dm.setAttribute("role", "alertdialog"), dm.setAttribute("aria-modal", "true"), dm.setAttribute("aria-labelledby", `${Um}-title`), dm.setAttribute("aria-describedby", `${Um}-help`);
      const xm = oH("div", "MiddleScreenPopupBackground ShowBackground", dm),
        Am = oH("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", xm);
      Am.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const Dm = oH("div", "PromptGenericPopup PromptGenericPopupMessageOnly", Am),
        Bm = oH("h2", "PopupHeader SmallTextBold", Dm);
      Bm.id = `${Um}-title`, Bm.textContent = jH(mm.title);
      const Pm = oH("p", "PromptGenericPopupSubtitle SmallTextLight", Dm);
      Pm.id = `${Um}-help`;
      const Lm = void 0 === mm.note ? "" : `\n${jH(mm.note)}`;
      if (Pm.textContent = jH(mm.help, mm.helpValues) + Lm, Pm.style.cssText = "margin:0;white-space:pre-line", mm.discordLink) {
        const mm = oH("a", "PromptGenericPopupSubtitle SmallTextLight", Dm);
        mm.href = vH.c, mm.target = "_blank", mm.rel = "noreferrer", mm.setAttribute("data-pad-mouse-only", "true"), mm.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", mm.textContent = jH("wasmScreens:reportOnDiscord")
      }
      const Fm = oH("div", "PromptGenericPopupBody", Dm);
      document.body.append(dm);
      const hm = "fixed" === getComputedStyle(xm).position;
      hm || (xm.style.cssText = ZH.background, Am.style.cssText += `;${ZH.panel}`, Dm.style.cssText = ZH.content, Bm.style.cssText = ZH.title, Pm.style.cssText += `;${ZH.help}`, Fm.style.cssText = ZH.buttons);
      const bm = (0, QH.o)({
          id: Um,
          kind: "popup",
          getRoot: () => xm,
          close: null,
          memoryKey: null
        }),
        am = () => {
          const mm = Pm.scrollTop < Pm.scrollHeight - Pm.clientHeight - 4;
          Pm.style.setProperty("-webkit-mask-image", mm ? CH : ""), Pm.style.setProperty("mask-image", mm ? CH : "")
        };
      Pm.addEventListener("scroll", am, {
        passive: !0
      }), window.addEventListener("resize", am);
      const km = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(am);
      return null === km || void 0 === km || km.observe(Pm), new Promise((Um => {
        const xm = mm => {
            window.removeEventListener("resize", am), null === km || void 0 === km || km.disconnect(), null === Hm || void 0 === Hm || Hm.removeEventListener("abort", Am), bm(), dm.remove(), Um(mm)
          },
          Am = () => {
            xm(!1)
          };
        null === Hm || void 0 === Hm || Hm.addEventListener("abort", Am, {
          once: !0
        });
        const Dm = (mm, Hm) => {
          const Um = oH("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${Hm?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Fm);
          Um.type = "button", Um.setAttribute(Hm ? "data-pad-default-focus" : "data-pad-destructive", "true"), hm || (Um.style.cssText = `${ZH.button};${Hm?ZH.confirm:ZH.cancel}`), oH("div", "ButtonClip", Um), oH("div", "ButtonBody", Um).textContent = jH(mm), Um.addEventListener("click", (() => {
            xm(Hm)
          }))
        };
        null !== mm.cancel && Dm(mm.cancel, !1), Dm(mm.confirm, !0), am()
      }))
    }
    var JH = Um(13820),
      uH = Um(478),
      TH = Um(144),
      eH = Um(2734),
      SH = Um(4159),
      rH = Um(44873),
      gH = Um(4164);
    const yH = ["none", "idle", "now"];

    function EH() {
      const mm = () => (0, SH.D)();
      return {
        memoryBytes: () => (0, SH.s)().buffer.byteLength,
        reserveUpFront: Hm => mm().fb(Hm),
        reserveAhead: Hm => mm().Ob(Hm),
        setCeiling: Hm => {
          mm().Gb(Hm)
        },
        lowWater: () => yH[mm().Wb()] ?? "none",
        stats: () => function(mm) {
          const Hm = new Uint32Array((0, SH.s)().buffer, mm, 17),
            Um = mm => Hm[mm] ?? 0,
            dm = mm => ({
              upFront: Um(mm),
              ahead: Um(mm + 1),
              onDemandInFrame: Um(mm + 2),
              onDemand: Um(mm + 3)
            });
          return {
            memoryBytes: Um(0),
            initialBytes: Um(1),
            liveBytes: Um(2),
            peakLiveBytes: Um(3),
            headroomBytes: Um(4),
            unusedBytes: Um(5),
            ceilingBytes: Um(6),
            reservesRefused: Um(7),
            grows: dm(8),
            grownBytes: dm(12),
            allocationsRefused: Um(16)
          }
        }(mm().wb()),
        takeBallast: () => mm().Yb(),
        takePressure: () => mm().ib()
      }
    }
    var VH = Um(8276),
      WH = Um(6631);
    var OH = Um(44822),
      fH = Um(1612),
      GH = Um(2544),
      wH = Um(6383),
      YH = Um(2727),
      iH = Um(43067),
      mU = Um(43031),
      HU = Um(43038),
      UU = Um(6894),
      dU = Um(44909),
      xU = Um(5455),
      AU = Um(1478),
      DU = Um(1493),
      BU = Um(2400),
      PU = Um(7479),
      LU = Um(7592),
      FU = Um(7078),
      hU = Um(45),
      bU = Um(986),
      aU = Um(2550),
      kU = Um(977),
      RU = Um(13717),
      lU = Um(966),
      IU = Um(44914),
      NU = Um(8564),
      sU = Um(43265),
      pU = Um(7503),
      MU = Um(6489);
    var KU = Um(1616);
    const QU = "webGpuHiddenKillRetry",
      qU = 144e5;
    var cU = Um(44921);

    function vU(mm) {
      let {
        surface: Hm,
        backend: Um
      } = mm;
      const dm = (xm = Hm.width, Am = Hm.height, Math.max(0, xm) * Math.max(0, Am) * 8);
      var xm, Am;
      if ("webgl" !== Um && "webgl1" !== Um) return dm;
      try {
        var Dm;
        const mm = Hm,
          dm = "webgl" === Um ? mm.getContext("webgl2") : mm.getContext("webgl");
        null === dm || void 0 === dm || null === (Dm = dm.getExtension("WEBGL_lose_context")) || void 0 === Dm || Dm.loseContext()
      } catch {}
      return dm
    }
    var XU = Um(7516);

    function tU(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Um;
        const dm = Hm(),
          xm = mm ? dm.getContext("webgl") : dm.getContext("webgl2");
        return null !== xm && (null === (Um = xm.getExtension("WEBGL_lose_context")) || void 0 === Um || Um.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var jU = Um(44928),
      ZU = Um(44857),
      CU = Um(43020),
      nU = Um(825);
    const oU = (zU = function(mm) {
      const Hm = new URLSearchParams(mm).get("wasmFill");
      return "any" === Hm || "cores" === Hm ? Hm : null
    }("undefined" === typeof window ? "" : window.location.search), JU = nU.d.wasm_fill_any_cores_v1, null !== zU ? "any" === zU : "any_cores" === JU);
    var zU, JU;
    const uU = "[bloxd-wasm-client]",
      TU = [6e4, 12e4];
    let eU, SU = null;

    function rU(mm, Hm) {
      clearTimeout(eU), SU = mm;
      const Um = (mm, dm, xm) => {
        eU = setTimeout((() => {
          const {
            due: xm,
            filledBefore: Am
          } = (0, ZU.d)(), Dm = function(mm, Hm, Um) {
            if (!(0, CU.c)(oU)) return "gate";
            const dm = mm.joined();
            return null === dm ? "no-game" : dm !== SU ? "other-game" : mm.halted() ? "halted" : Hm > 0 ? null : Um > 0 ? "filled-before" : "none-listed"
          }(Hm, xm, Am);
          if ((0, Nm.logClientMeasurement)("wasm_cache_fill", {
              due: xm,
              filledBefore: Am,
              atS: dm / 1e3
            }, {
              result: null !== Dm && void 0 !== Dm ? Dm : "filling"
            }), null === Dm) {
            console.info(`${uU} wasm cache fill: downloading ${xm} module(s) for the HTTP cache, ${dm/1e3} s after playable`);
            const mm = performance.now();
            return void(0, ZU.h)().then((Hm => {
              let {
                downloaded: Um,
                failed: dm
              } = Hm;
              const xm = (0, ZU.d)().due,
                Am = Math.round(performance.now() - mm),
                Dm = dm > 0 ? "failed" : xm > 0 ? "left" : "filled";
              (0, Nm.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Um,
                failed: dm,
                left: xm,
                ms: Am
              }, {
                result: Dm
              }), console.info(`${uU} wasm cache fill ${Dm}: ${Um} downloaded, ${dm} failed, ${xm} still due, ${Am} ms`)
            }))
          }
          const Bm = "gate" === Dm ? void 0 : TU[mm + 1],
            Pm = `${uU} wasm cache fill skipped: ${Dm}, ${dm/1e3} s after playable, ${`${xm} module(s) due, ${Am} filled before`}${void 0===Bm?"":"; checking again later"}`;
          "none-listed" === Dm || "filled-before" === Dm ? console.info(Pm) : "gate" !== Dm && console.warn(Pm), void 0 !== Bm && Um(mm + 1, Bm, Bm - dm)
        }), xm)
      };
      Um(0, TU[0], TU[0])
    }
    var gU = Um(42644),
      yU = Um(1120);
    const EU = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var VU = Um(8555),
      WU = Um(44935);
    class OU {
      constructor(mm, Hm, Um) {
        this.showView = mm, this.holdForAd = Hm, this.render = Um
      }
      pointerUnlockRequestsChanged() {
        (0, IU.O)()
      }
      untilPointerLockSettled() {
        return (0, IU.Y)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, IU.D)())
        }]
      }
      setGameViewShown(mm) {
        this.showView(mm)
      }
      setGameView(mm) {
        (0, WU.k)(mm)
      }
      videoAdHold(mm, Hm) {
        this.holdForAd(mm, Hm)
      }
      gameRender() {
        return this.render()
      }
    }
    class fU {
      leave(mm) {
        ! function(mm) {
          if (null !== (0, am.b)().websocketUrl) try {
            (0, VU.K)().leaveGame(mm)
          } finally {
            (0, am.u)({
              websocketUrl: null
            })
          }
        }(mm)
      }
      isReplay() {
        return !1
      }
    }
    class GU {
      constructor(mm) {
        this.workMs = mm
      }
      watchFrameStarts(mm) {
        return (0, VU.t)(mm)
      }
      watchFrames(mm) {
        return (0, VU.p)(mm)
      }
      watchTicks(mm) {
        return (0, VU.z)(mm)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var wU = Um(42829),
      YU = Um(1764),
      iU = Um(44940);

    function md(mm) {
      return mm >= 0 ? Math.min(1, mm) : 0
    }

    function Hd(mm, Hm) {
      const {
        fade: Um
      } = mm;
      return null === Um || Hm - Um.at >= Um.ms ? mm.volume : Um.from + (mm.volume - Um.from) * Math.max(0, (Hm - Um.at) / Um.ms)
    }

    function Ud(mm) {
      const Hm = Object.entries(mm),
        Um = new Uint32Array(Hm.length);
      let dm = 0;
      for (const [Dm, [, Bm]] of Hm.entries()) Um[Dm] = Bm.length, dm += Bm.length;
      const xm = new Float64Array(3 * dm);
      let Am = 0;
      for (const [, Dm] of Hm)
        for (const mm of Dm) xm.set(mm, Am), Am += 3;
      return {
        blocks: Hm.map((mm => {
          let [Hm] = mm;
          return Hm
        })).join("\0"),
        counts: Um,
        values: xm
      }
    }
    class dd {
      constructor(mm, Hm) {
        this.core = mm, this.warn = Hm, this.latest = 0
      }
      async feed() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xd;
        const Hm = ++this.latest;
        let Um;
        try {
          Um = await mm()
        } catch (dm) {
          return void(this.core.isStopped || Hm !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", dm))
        }
        Hm === this.latest && (this.core.setBlockColours(Um) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function xd() {
      return Ud((await Um.e(9).then((() => Um(40298)))).averageColors)
    }
    var Ad = Um(8570),
      Dd = Um(8576),
      Bd = Um(42680),
      Pd = Um(6850),
      Ld = Um(42820),
      Fd = Um(42627),
      hd = Um(462),
      bd = Um(10602),
      kd = Um(456),
      Rd = Um(151),
      ld = Um(42539);
    const Id = [3e4, 12e4, 3e5];
    class Nd extends Error {}
    const sd = {
      mobTypes: hd.n,
      vehicleTypes: bd.b,
      mobAiStates: hd.j,
      playerPoses: kd.q
    };
    var pd = Um(42528),
      Md = Um(42803),
      Kd = Um(42546),
      Qd = Um(42572);

    function qd(mm) {
      const {
        lost: Hm,
        nowMs: Um,
        drewAtMs: dm,
        visibilityChangedAtMs: xm,
        hidden: Am,
        animationFrameAtMs: Dm
      } = mm;
      let Bm;
      return Bm = Am ? "hidden" : null === dm ? "none" : null !== xm && xm > dm ? "shown" : cd(Um - dm), {
        lossCause: void 0 === Hm ? "none" : (0, pU.r)(!1, Hm.message, "destroyed" === Hm.reason),
        lossStall: Bm,
        lossRaf: null === Dm ? "none" : cd(Um - Dm)
      }
    }

    function cd(mm) {
      return String(Math.max(0, Math.round(mm)))
    }
    var vd = Um(6606),
      Xd = Um(42335),
      td = Um(42764);
    const jd = [15, 60, 300, 900, 1800],
      Zd = 4,
      Cd = 100;

    function nd(mm, Hm) {
      return Math.max(0, Math.floor((Hm - mm) / 1e3))
    }

    function od(mm) {
      return jd.filter((Hm => Hm <= mm)).length
    }

    function zd(mm) {
      return mm
    }

    function Jd(mm) {
      var Hm;
      return null !== (Hm = jd[od(mm) - 1]) && void 0 !== Hm ? Hm : 0
    }

    function ud(mm) {
      return Math.round(mm / Xd.e)
    }
    var Td = Um(42671),
      ed = Um(44945),
      Sd = Um(1231),
      rd = Um(11249),
      gd = Um(876),
      yd = Um(44949),
      Ed = Um(44955),
      Vd = Um(4208),
      Wd = Um(1592);
    const Od = "Reconnecting";
    class fd {
      constructor(mm) {
        this.hooks = mm, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = mm => {
          mm.persisted || this.leave()
        }, this.controller = new Vd.f(((Hm, Um) => mm.reconnect(Hm, Um)), {
          isSessionLive: () => !this.ended && mm.isLive(),
          onPhaseChanged: mm => {
            this.onPhaseChanged(mm)
          },
          onReconnected: Hm => {
            mm.onReconnected(Hm)
          },
          onGaveUp: Hm => {
            !this.ended && mm.isLive() && mm.onGaveUp(this.sessionBased, Hm)
          }
        })
      }
      onInitialInfo(mm, Hm) {
        this.graceMs = mm, this.sessionBased = Hm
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
          Hm = this.controller.heldToken;
        this.end(), mm && "" !== Hm && this.hooks.releaseSeat(Hm)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(mm) {
        const Hm = (0, Vd.C)(mm);
        Hm !== this.stopped && (this.stopped = Hm, this.hooks.freeze(Hm));
        const Um = "frozen" === mm || "resuming" === mm && this.frozen;
        Um && !this.frozen ? (0, Wd.x)(Od, {
          overridesPause: !0
        }) : !Um && this.frozen && (0, Wd.u)(Od), this.frozen = Um, this.setListening("connected" !== mm), Pm.l.Oh(Vd.x, Um ? "frozen" : mm)
      }
      setListening(mm) {
        mm !== this.listening && (this.listening = mm, mm ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Gd = Um(8343),
      wd = Um(4938);
    const Yd = wd.z.KeysDisabled | wd.z.LookFrozen | wd.z.ClicksSuppressed,
      mx = Vd.h,
      Hx = 2 * Vd.h;
    var Ux = (0, Ed.e)("resumingConn");
    class dx {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = mm, this.now = Hm, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Ux, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new fd({
          reconnect: (mm, Hm) => this.reconnect(mm, Hm),
          isLive: () => mm.isLive(),
          onReconnected: Hm => {
            this.landed = Hm, mm.onReconnected(Hm), this.landIfResumed()
          },
          onGaveUp: (Hm, Um) => {
            this.abortAttempt(), mm.onGaveUp(Hm, Um)
          },
          freeze: Hm => {
            mm.dJ(Hm), (0, Gd.j)(Yd, Hm ? Yd : 0, "reconnectFreeze")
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
        return (0, yd.c)(this, Ux)[Ux]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(mm) {
        let {
          conn: Hm,
          graceMs: Um,
          sessionBased: dm,
          replayOffer: xm
        } = mm;
        this.session.onInitialInfo(Um, dm), this.isResuming() && (this.initialInfoConn = Hm, this.initialInfoOffer = xm, this.landIfResumed())
      }
      onResumeComplete(mm) {
        0 !== mm && (mm === (0, yd.c)(this, Ux)[Ux] ? ((0, yd.c)(this, Ux)[Ux] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = mm))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(mm) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, yd.c)(this, Ux)[Ux] = 0, this.session.onConnectionLost(mm)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, yd.c)(this, Ux)[Ux] = 0, this.session.end()
      }
      reconnect(mm, Hm) {
        const Um = this.attempt;
        if (null !== Um && this.awaitingJoinRoom(Um, Um.socket.joinDeadlineMs)) return Um.result;
        this.abortAttempt();
        const dm = new AbortController,
          xm = this.drops,
          Am = {
            attachedAt: null,
            joinDeadlineMs: mx
          },
          Dm = this.shell.reconnect(mm, dm.signal, (mm => {
            Am.attachedAt = this.now(), Am.joinDeadlineMs = mm ? Hx : mx
          }), Hm).then((mm => {
            if (this.clearAttempt(Bm), this.drops !== xm) throw new Error("the resumed room dropped before its attempt settled");
            return mm
          }), (mm => {
            throw this.clearAttempt(Bm), mm
          })),
          Bm = {
            abort: dm,
            socket: Am,
            result: Dm
          };
        return this.attempt = Bm, Dm
      }
      clearAttempt(mm) {
        this.attempt === mm && (this.attempt = null)
      }
      abortAttempt() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Hm = this.attempt;
        this.attempt = null, null === Hm || void 0 === Hm || Hm.abort.abort(mm)
      }
      awaitingJoinRoom(mm, Hm) {
        let {
          socket: {
            attachedAt: Um
          }
        } = mm;
        return null !== Um && this.now() - Um < Hm
      }
      releaseSeat(mm) {
        const Hm = this.attempt,
          Um = null !== Hm && this.awaitingJoinRoom(Hm, mx);
        this.abortAttempt(new dH.t), Um || this.shell.releaseSeat(mm)
      }
      landIfResumed() {
        const mm = this.landed;
        if (null !== mm && mm.conn === this.initialInfoConn) {
          const Hm = this.initialInfoOffer && this.completedEarlyConn !== mm.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Hm) return void this.land();
          (0, yd.c)(this, Ux)[Ux] = mm.conn, this.session.onResuming()
        }
      }
    }
    class xx {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = mm, this.now = Hm, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var mm;
          const Hm = this.now(),
            Um = Hm - this.lastCheckAt <= 2e3,
            dm = "visible" === document.visibilityState,
            xm = Hm - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(xm, 2e3), this.missed ||= !dm || !this.wasVisible || xm > 5e3, this.lastCheckAt = Hm, !dm || Um && this.wasVisible || (this.resumedAt = Hm), this.wasVisible = dm, dm && null !== (mm = EU.serverSilenceExcused) && void 0 !== mm && mm.call(EU) ? this.lastHeardAt = Hm : dm && Hm - this.lastHeardAt > 12e3 && Hm - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Hm(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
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
    var Ax = Um(44964);
    var Dx = Um(42595),
      Bx = Um(42589),
      Px = Um(3181),
      Lx = Um(2658),
      Fx = Um(7329),
      hx = Um(42636),
      bx = Um(8826);

    function ax(mm) {
      let {
        pack: Hm,
        gameSource: Um
      } = mm;
      if (null !== Um && "" !== Um) return `game:${Um}`;
      if (null === Hm) return "default";
      const {
        id: dm,
        version: xm
      } = Hm.metaData;
      if (dm !== Px.n.CUSTOM) return `${dm}@${xm}`;
      const Am = [];
      for (const Dm of [Hm.textureOverrides, Hm.modelOverrides, Hm.animations])
        for (const [mm, Hm] of Object.entries(null !== Dm && void 0 !== Dm ? Dm : {})) Am.push(`${mm}:${Hm.length}`);
      return `${dm}:${(0,Lx.n)(Am.join())}`
    }
    var kx = Um(7589),
      Rx = Um(6866),
      lx = Um(44969),
      Ix = Um(1191),
      Nx = Um(6870),
      sx = Um(92),
      px = Um(6582),
      Mx = Um(945),
      Kx = Um(6519),
      Qx = Um(6564),
      qx = Um(6532),
      cx = Um(43023),
      vx = Um(7622),
      Xx = Um(44978);
    const tx = Object.values(Ad.q).reduce(((mm, Hm) => mm | Hm), 0),
      jx = {
        [Ad.r.LabLow]: tx,
        [Ad.r.Default]: tx,
        [Ad.r.High]: tx,
        [Ad.r.LowPack]: Ad.g.LowPack,
        [Ad.r.Phone]: Ad.g.Phone,
        [Ad.r.PhoneLowPack]: Ad.g.PhoneLowPack
      };

    function Zx(mm) {
      let {
        flagOn: Hm,
        forced: Um,
        gpuOff: dm,
        mobile: xm,
        preset: Am,
        debug: Dm = !1,
        tier: Bm = null,
        armB: Pm = !1
      } = mm;
      if (!(null !== Um && void 0 !== Um ? Um : Hm && !dm)) return 0;
      let Lm = null === Bm ? function(mm, Hm) {
          return mm ? "low" === Hm ? Ad.r.PhoneLowPack : Ad.r.Phone : "low" === Hm ? Ad.r.LowPack : "high" === Hm || "ultra" === Hm ? Ad.r.High : Ad.r.Default
        }(xm, Am) : Cx[Bm],
        Fm = jx[Lm];
      if (0 === Fm) {
        if (!Dm) return 0;
        Lm = Ad.r.LabLow, Fm = tx
      }
      const hm = (Dm ? Ad.c : 0) | (Pm ? Ad.b : 0);
      return (Fm | Lm << Ad.h | hm) >>> 0
    }
    const Cx = {
      low: Ad.r.LabLow,
      default: Ad.r.Default,
      high: Ad.r.High,
      phone: Ad.r.Phone
    };
    var nx = Um(39942),
      ox = Um(7338),
      zx = Um(42714),
      Jx = Um(42708),
      ux = Um(42717);
    const Tx = Dd.vb.ChunkRequested | Dd.vb.ChunkStored | Dd.vb.MeshLanded | Dd.vb.PlayerChunk | Dd.vb.WorldgenQueued | Dd.vb.WorldgenGenerated | Dd.vb.PlaceWaitOut | Dd.vb.PlacedLateNear | Dd.vb.PlacedLateFar;
    var ex = Um(7071),
      Sx = Um(43469),
      rx = Um(4943),
      gx = Um(2179),
      yx = Um(2297),
      Ex = Um(1116),
      Vx = Um(6100),
      Wx = Um(801);
    const Ox = 5,
      fx = 1e4,
      Gx = 150,
      wx = Gx + 10;
    let Yx, ix = [],
      mA = 0,
      HA = !1;

    function UA(mm, Hm) {
      HA || (HA = !0, document.addEventListener("pointerlockchange", (() => {
        mA++
      })));
      const Um = mA,
        dm = performance.now();
      clearTimeout(Yx), Yx = setTimeout((() => {
        const xm = performance.now();
        xm - dm > 2 * Gx || !mm() || ! function(mm) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && mA === mm && !(0, bm.e)()
        }(Um) || (ix = ix.filter((mm => xm - mm < fx)), ix.length >= Ox || (ix.push(xm), window.focus(), Hm()))
      }), Gx)
    }
    var dA = Um(7555);

    function xA(mm) {
      const Hm = mm instanceof Element && mm !== document.body && mm !== document.documentElement && !(0, yx.q)(mm) && !mm.closest("#root");
      return {
        editable: (0, dA.f)(mm),
        outsideView: Hm
      }
    }
    var AA = Um(1203),
      DA = Um(6657);

    function BA(mm) {
      return mm instanceof HTMLIFrameElement && null !== mm.closest(`[${DA.h}]`)
    }
    var PA = Um(4947),
      LA = Um(8588),
      FA = Um(7074);
    const hA = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((mm => `[role='${mm}']:not([aria-disabled='true'])`))].join(", ");
    class bA {
      constructor(mm) {
        this.releaseAsk = void 0, this.onPointer = mm => {
          (0, IU.z)() && "mouse" === mm.pointerType && ("pointercancel" === mm.type ? this.end(!1) : "pointerup" !== mm.type && 0 !== mm.buttons || this.end(!0))
        }, this.releaseAsk = new FA.c(mm)
      }
      press(mm) {
        this.end(!1);
        const Hm = function(mm) {
          return mm instanceof Element && (null !== mm.closest(hA) || "pointer" === getComputedStyle(mm).cursor)
        }(mm);
        return Hm && (0, IU.V)(!0), Hm
      }
      end(mm) {
        this.releaseAsk.cancel(), (0, IU.z)() && ((0, IU.V)(!1), mm && this.releaseAsk.start())
      }
    }
    var aA = Um(2342),
      kA = Um(44985),
      RA = Um(6536),
      lA = Um(7814);
    const IA = 1e3 / 72;
    class NA {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(mm, Hm, Um) {
        if (null !== this.fell) return null;
        if (!Um) return this.leftPlay(), null;
        const dm = this.lastMs;
        if (this.lastMs = mm, null === dm) return null;
        const xm = mm - dm;
        if (!(xm > 0) || xm > 5e3) return this.leftPlay(), this.lastMs = mm, null;
        this.started = !0, this.playMs += xm, this.sinceEnteredMs += xm, this.windowMs += xm, this.intervals.push(xm);
        const Am = xm > lA.c,
          Dm = "drawn" !== Hm;
        return this.late += Am ? 1 : 0, this.undrawn += Dm ? 1 : 0, this.hitches += Am || Dm ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const mm = this.intervals.length,
          Hm = sA(this.intervals),
          Um = this.late / mm,
          dm = this.undrawn / mm,
          xm = Hm <= 20 && this.hitches / mm >= .2,
          Am = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Am ? (this.badInRow = xm ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Hm,
          lateShare: Um,
          undrawnShare: dm
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function sA(mm) {
      var Hm;
      const Um = [...mm].sort(((mm, Hm) => mm - Hm));
      return null !== (Hm = Um[Um.length >> 1]) && void 0 !== Hm ? Hm : Number.NaN
    }
    let pA = null,
      MA = !1;

    function KA() {
      MA = !1
    }

    function QA(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      MA && (0, RA.e)(mm, Hm)
    }

    function qA(mm) {
      QA("mfn_touch_page"), mm.target === pA && QA("mfn_touch_canvas")
    }
    const cA = {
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
      vA = 1e3,
      XA = {
        look: 1 / 0,
        press: 1 / 0
      };
    let tA = null,
      jA = !1;

    function ZA(mm, Hm) {
      if (!jA) return;
      null !== tA && tA[Hm ? "lookStamps" : "pressStamps"]++;
      const Um = Hm ? "look" : "press";
      mm < XA[Um] && (XA[Um] = mm)
    }

    function CA(mm, Hm, Um, dm) {
      if (null === Hm) return {
        surface: mm,
        mid: null
      };
      const {
        parts: xm,
        overridden: Am
      } = (0, qx.m)();
      "mid_frames" === Hm && Am && console.info(`[mid frames] parts ${[...xm].join(",")||"none"}${xm.has("transfer")?"":": no transfer"}`);
      const Dm = Um ? dm ? function() {
        var mm;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Hm = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Hm || void 0 === Hm || null === (mm = Hm.getExtension("WEBGL_lose_context")) || void 0 === mm || mm.loseContext(), null !== Hm
      }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== Dm ? (console.info(`[mid frames] none this session: ${Dm}`), {
        surface: mm,
        mid: {
          arm: Hm,
          outcome: Dm
        }
      }) : "control" !== Hm && xm.has("transfer") ? {
        surface: mm.transferControlToOffscreen(),
        mid: {
          arm: Hm,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: mm,
        mid: {
          arm: Hm,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class nA {
      constructor() {
        this.element = null
      }
      set(mm) {
        if (mm === (null !== this.element)) return;
        var Hm;
        if (!mm) return null === (Hm = this.element) || void 0 === Hm || Hm.remove(), void(this.element = null);
        const Um = document.createElement("div");
        Um.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Um), Um.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Um
      }
    }
    class oA {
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
    class zA {
      constructor(mm, Hm, Um) {
        var dm, xm;
        this.host = Um, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new nA, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, aA.q)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new oA(null === (dm = this.lagSamples) || void 0 === dm ? void 0 : dm.raf), this.lagMid = new oA(null === (xm = this.lagSamples) || void 0 === xm ? void 0 : xm.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new NA, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = mm.arm, this.offscreen = "mfc_handed_over" === mm.outcome, (0, RA.i)(mm.outcome) && function(mm) {
          pA = mm, window.addEventListener("touchstart", qA, {
            capture: !0,
            passive: !0
          }), document.addEventListener("visibilitychange", KA)
        }(Hm);
        const {
          parts: Am,
          overridden: Dm
        } = (0, qx.m)();
        this.parts = Am, this.partsOverridden = Dm, this.since = performance.now(), jA = !0, XA.look = 1 / 0, XA.press = 1 / 0, null !== this.lagSamples && (tA = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(mm, Hm, Um, dm) {
          window.__bloxdMidFrameLag = () => ({
            arm: mm,
            offscreen: Hm,
            raf: JA(Um.raf),
            mid: JA(Um.mid),
            counts: {
              ...dm
            },
            page: (0, RA.l)()
          })
        }(this.arm, this.offscreen, this.lagSamples, tA))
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
      holds(mm, Hm) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && mm && !(0, kA.f)(vA, Hm)
      }
      animationFrame(mm) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (mm - this.lastRafMs <= 5e3 && QA("mfn_play_ms", mm - this.lastRafMs), this.intervals.push(mm - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = mm
      }
      afterAnimationFrame(mm, Hm, Um) {
        const dm = performance.now(),
          xm = this.host.inGame();
        ! function(mm) {
          MA = mm && null !== pA
        }(xm && !document.hidden), "drawn" === Hm && (this.rafDrawn++, QA("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, dm, !0));
        const Am = this.fallBackWatch.frame(mm, Hm, xm && !document.hidden);
        if (null !== Am && this.fallBack(Am), this.hold.set(this.holds(xm, dm)), dm - this.since >= 6e4 && this.report(dm), !this.drawsMids) return void(this.offscreen && this.fellBack && QA("mfn_skip_fell_back"));
        const Dm = this.intervalMs(),
          Bm = this.skipWhy(xm, Dm, Hm, dm - Um, dm);
        null === Bm ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, mm + Dm / 2 - dm))) : this.skip(Bm)
      }
      fallBack(mm) {
        this.clearTimer(),
          function(mm, Hm, Um) {
            (0, Nm.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(mm.playMs / 1e3),
              median_ms: Math.round(10 * mm.medianMs) / 10,
              late_pct: Math.round(100 * mm.lateShare),
              undrawn_pct: Math.round(100 * mm.undrawnShare)
            }, {
              ...Um,
              drew: Hm ? "yes" : "no"
            }), (0, Rm.O)({
              value: Hm ? "midfb_drew" : "midfb_shadow",
              playMs: mm.playMs
            })
          }(mm, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), jA = !1, pA = null, MA = !1, window.removeEventListener("touchstart", qA, {
          capture: !0
        }), document.removeEventListener("visibilitychange", KA), this.report(performance.now())
      }
      skipWhy(mm, Hm, Um, dm, xm) {
        return mm ? document.hidden ? "hidden" : (0, kA.f)(vA, xm) ? "projected" : Hm >= IA && Hm <= 20 ? "paced" === Um ? "gpu_paced" : Math.max(dm, this.midCostMs) > Hm / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, kA.f)(vA, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const mm = performance.now(),
          Hm = this.host.runMid(mm);
        switch (this.midCostMs = performance.now() - mm, Hm) {
          case Ad.Vb.Drawn:
            this.midDrawn++, QA("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Ad.Vb.Paced:
            this.midPaced++, QA("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case Ad.Vb.NotDrawn:
            this.skip("not_drawn");
            break;
          case Ad.Vb.Refused:
            this.skip("refused"), this.countRefusal(mm)
        }
      }
      intervalMs() {
        return sA(this.intervals)
      }
      skip(mm) {
        var Hm;
        this.skips.set(mm, (null !== (Hm = this.skips.get(mm)) && void 0 !== Hm ? Hm : 0) + 1);
        const Um = cA[mm];
        null !== Um && QA(Um), null !== this.lagSamples && this.count(`skip_${mm}`)
      }
      countRefusal(mm) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Hm = this.host.midRefusal(mm);
        0 === Hm && this.count("refused_unexplained");
        for (let Um = 0; Um < 32; Um++) Hm & 1 << Um && this.count(`refused_bit_${Um}`)
      }
      count(mm) {
        var Hm;
        null !== this.lagSamples && null !== tA && (tA[mm] = (null !== (Hm = tA[mm]) && void 0 !== Hm ? Hm : 0) + 1)
      }
      drew(mm, Hm, Um) {
        const dm = Um ? Math.min(XA.look, XA.press) : XA.look;
        dm !== 1 / 0 && mm.add(Hm - dm), XA.look = 1 / 0, Um && (XA.press = 1 / 0)
      }
      report(mm) {
        var Hm, Um;
        const dm = (mm - this.since) / 1e3;
        if (0 === this.rafDrawn || dm <= 0) return void(this.since = mm);
        const xm = this.intervalMs(),
          Am = {
            seconds: Math.round(dm),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / dm * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(xm) ? Math.round(10 * xm) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Dm, Bm] of this.skips) Am[`skip_${Dm}`] = Bm;
        (0, Nm.logClientMeasurement)("mid_frames", Am, this.tags), this.since = mm, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new oA(null === (Hm = this.lagSamples) || void 0 === Hm ? void 0 : Hm.raf), this.lagMid = new oA(null === (Um = this.lagSamples) || void 0 === Um ? void 0 : Um.mid)
      }
    }

    function JA(mm) {
      const Hm = [...mm].sort(((mm, Hm) => mm - Hm)),
        Um = mm => {
          var Um;
          return 0 === Hm.length ? null : null !== (Um = Hm[Math.min(Hm.length - 1, Math.ceil(mm * Hm.length) - 1)]) && void 0 !== Um ? Um : null
        };
      return {
        n: Hm.length,
        p50: Um(.5),
        p90: Um(.9),
        p99: Um(.99)
      }
    }
    const uA = new Set([Ad.Db.KeyDown, Ad.Db.MouseMove, Ad.Db.MouseDown, Ad.Db.Wheel, Ad.Db.TouchStart, Ad.Db.TouchMove]);

    function TA(mm) {
      return (mm.shiftKey ? Ad.Zb.Shift : 0) | (mm.ctrlKey ? Ad.Zb.Ctrl : 0) | (mm.altKey ? Ad.Zb.Alt : 0) | (mm.metaKey ? Ad.Zb.Meta : 0) | ("repeat" in mm && mm.repeat ? Ad.Zb.Repeat : 0) | (mm.isTrusted ? 0 : Ad.Zb.Untrusted | function(mm) {
        try {
          const {
            editable: Hm,
            outsideView: Um
          } = xA(mm.target);
          return (Hm ? Ad.Zb.UntrustedEditable : 0) | (Um ? Ad.Zb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(mm))
    }

    function eA(mm) {
      return "touchOnly" !== (0, Wx.c)() && "function" === typeof mm.requestPointerLock && !(0, Ex.h)(navigator.userAgent)
    }

    function SA(mm) {
      return 0 === mm.button ? mm.altKey ? LA.k["Alt+Left Click"] : LA.k.Mouse1 : 1 === mm.button ? LA.k.Mouse2 : LA.k.Mouse3
    }

    function rA(mm) {
      return 1 === mm ? 4 : 2 === mm ? 2 : 1 << mm
    }
    const gA = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      yA = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      EA = 32768,
      VA = 1,
      WA = 10;

    function OA(mm) {
      return Math.min(Math.max(Math.round(mm), 0), 65535)
    }

    function fA(mm, Hm, Um) {
      const dm = function() {
          const mm = new AbortController,
            Hm = {
              capture: !0,
              passive: !0,
              signal: mm.signal
            };
          let Um = !1,
            dm = -1 / 0,
            xm = !1,
            Am = !0;
          document.addEventListener("pointerover", (mm => {
            "touch" !== mm.pointerType && (Um = BA(mm.target), Am ||= Um)
          }), Hm);
          const Dm = mm => {
            dm = performance.now(), xm = mm.type.startsWith("touch") || "touch" === mm.pointerType
          };
          for (const Bm of DA.d) window.addEventListener(Bm, Dm, Hm);
          return document.addEventListener("visibilitychange", (() => {
            Am ||= document.hidden
          }), Hm), window.addEventListener("blur", (() => {
            const mm = navigator.userActivation,
              Hm = (null === mm || void 0 === mm ? void 0 : mm.isActive) && performance.now() - dm > DA.j;
            Am = Um || xm || Hm
          }), {
            passive: !0,
            signal: mm.signal
          }), {
            tookItself: () => !Am && document.hasFocus() && BA(document.activeElement),
            stop: () => {
              mm.abort(), Am = !0
            }
          }
        }(),
        xm = [dm.stop],
        Am = (mm, Hm, Um, dm) => {
          const Am = mm => {
            (0, yx.v)(mm) || Um(mm)
          };
          mm.addEventListener(Hm, Am, dm), xm.push((() => {
            mm.removeEventListener(Hm, Am, dm)
          }))
        },
        Dm = (mm, Hm) => {
          xm.push((0, AA.d)(mm, (mm => {
            (0, yx.v)(mm) || Hm(mm)
          })))
        },
        Bm = {
          capture: !0,
          passive: !0
        },
        Pm = (mm, Um, dm, xm, Am) => (!(0, PA.c)() || !uA.has(mm)) && (Hm(mm, Um, dm, xm, Am), !0),
        Lm = () => document.pointerLockElement === mm,
        Fm = (0, gd.i)(),
        hm = mm => {
          mm.ctrlKey && Um.ctrlCombosAreGames() && !(0, Gd.i)(mm.target) && !(0, Vx.d)(mm) && mm.preventDefault()
        },
        bm = (mm, dm, xm) => {
          Um.inspect(mm, dm, !1), Hm(Ad.Db.KeyUp, dm, 0, 0, (0, rx.j)(xm, mm.timeStamp)), Um.keyReleased(dm)
        },
        am = new Map,
        km = (mm, Hm, Um) => mm[Um] || ("AltRight" === Hm || "ControlLeft" === Hm) && mm.getModifierState("AltGraph"),
        Rm = new Map,
        lm = () => {
          am.clear(), Rm.clear()
        },
        Im = mm => {
          if (mm.isTrusted && document.hasFocus())
            for (const [Hm, Um] of Rm) Rm.delete(Hm), km(mm, Hm, Um) || (am.delete(Hm), bm(mm, LA.k[Hm], TA(mm)))
        };
      mm.tabIndex = -1;
      let Nm = 0,
        sm = 0;
      const pm = () => {
          const Hm = mm.getBoundingClientRect();
          Nm = Hm.left, sm = Hm.top
        },
        Mm = !Um.canLock(),
        Km = Mm && (0, Ex.h)(navigator.userAgent);
      let Qm = "mouse";
      const qm = () => !Lm() && ("mouse" === Qm || !Um.touchUiShown()),
        cm = (mm, Hm, Um) => {
          const dm = (OA(mm.clientX - Nm) | OA(mm.clientY - sm) << 16) >>> 0;
          Pm(Ad.Db.MouseMove, Ad.bc.Point, Hm, Um, dm)
        },
        Xm = () => {
          Um.viewShown() && (0, IU._)()
        };
      let tm = !1,
        jm = 0;
      const Zm = () => {
        tm && (tm = !1, Um.viewShown() && (0, IU.Z)())
      };
      xm.push((() => {
        clearTimeout(jm)
      })), Am(window, "keydown", (mm => {
        "Escape" === mm.key ? (0, IU.p)() : mm.repeat || (0, Gd.i)(mm.target) || (tm = !0, clearTimeout(jm), jm = window.setTimeout(Zm, 0))
      }), Bm), Am(window, "keydown", (mm => {
        Zm(), hm(mm), Im(mm);
        const Hm = LA.k[mm.code];
        if ("number" !== typeof Hm || !Um.viewShown()) return;
        const dm = (0, Gd.i)(mm.target);
        dm || !Um.prevents(Hm) && !gA.has(mm.code) || mm.preventDefault(), mm.repeat || Um.inspect(mm, Hm, !0), Pm(Ad.Db.KeyDown, Hm, 0, 0, (0, rx.j)(TA(mm), mm.timeStamp)) && am.set(mm.code, Hm), dm || Um.keyPressed(Hm)
      }), {
        capture: !1,
        passive: !1
      }), Am(window, "keyup", (mm => {
        "Escape" === mm.key && (0, IU.r)(), hm(mm), am.delete(mm.code), Rm.delete(mm.code), Im(mm);
        const Hm = LA.k[mm.code];
        "number" === typeof Hm && bm(mm, Hm, TA(mm))
      }), {
        capture: !0,
        passive: !1
      }), Am(document, "fullscreenchange", (mm => {
        document.fullscreenElement && (0, IU.D)() && !Lm() && KH(mm), (0, IU.x)()
      }), {
        passive: !0
      });
      const Cm = mm => {
        "mouse" === Qm && qm() ? cm(mm, mm.movementX, mm.movementY) : Lm() ? (ZA(mm.timeStamp, !0), Pm(Ad.Db.MouseMove, Ad.bc.Stamped, mm.movementX, mm.movementY, (0, rx.j)(0, mm.timeStamp))) : Pm(Ad.Db.MouseMove, 0, mm.movementX, mm.movementY, 0)
      };
      let nm, om = !1,
        zm = null,
        Jm = 0,
        um = null;
      const Tm = mm => {
          const Hm = um;
          return !om || !mm.isTrusted || (null === Hm || void 0 === Hm ? void 0 : Hm.type) !== mm.type || ("mousemove" !== mm.type && Hm.button !== mm.button || (um = null, !1))
        },
        em = mm => {
          const Hm = nm;
          return nm = mm.buttons, Hm
        },
        Sm = (mm, Hm) => {
          um = {
            type: mm,
            button: Hm.button
          }
        },
        rm = mm => om && mm.isTrusted && "mouse" === mm.pointerType;
      Dm("mousemove", (mm => {
        if (!Tm(mm)) return;
        Cm(mm);
        const Hm = zm;
        zm = null, null !== Hm && mm.isTrusted && (Hm.plain && Hm.x === mm.movementX && Hm.y === mm.movementY ? Hm.locked && Lm() && (0 !== mm.movementX || 0 !== mm.movementY) && ++Jm >= WA && (om = !0) : Jm = 0)
      }));
      let gm = 0,
        ym = 0;
      const Em = [];
      let Vm = 0,
        Wm = !1;
      const Om = (mm, dm) => {
          var xm;
          const Am = dm <= 2 ? null !== (xm = Em[dm]) && void 0 !== xm ? xm : SA(mm) : void 0;
          void 0 !== Am && Um.inspect(mm, Am, !1), Hm(Ad.Db.MouseUp, dm, mm.clientX, mm.clientY, (0, rx.j)(TA(mm), mm.timeStamp)), void 0 !== Am && Um.keyReleased(Am)
        },
        fm = (mm, Hm, Um) => {
          const dm = mm.isTrusted && "number" === typeof mm.buttons;
          if (Um && (Vm = dm && 0 !== (mm.buttons & rA(Hm)) ? Vm | 1 << Hm : Vm & ~(1 << Hm)), !dm) return; - 1 === Hm && 0 !== mm.buttons && (Wm = !0);
          const xm = (ym | gm) & Vm;
          if (0 !== xm && (-1 !== Hm || Wm))
            for (let Am = 0; xm >> Am !== 0; Am++) {
              const Um = 1 << Am;
              Am !== Hm && 0 !== (xm & Um) && 0 === (mm.buttons & rA(Am)) && (Vm &= ~Um, gm &= ~Um, 0 !== (ym & Um) && (ym &= ~Um, Om(mm, Am)))
            }
        };
      let Gm = !1,
        wm = !1;
      const Ym = mm => {
          if ((0, PA.c)()) return;
          Im(mm), fm(mm, mm.button, !0);
          const dm = 1 << mm.button;
          if (!Lm() && (0, IU.X)() && (0, IU.f)() && (wm = !0, !Gm)) return void(gm |= dm);
          gm &= ~dm;
          const xm = mm.button <= 2 ? SA(mm) : void 0;
          void 0 !== xm && (Em[mm.button] = xm, Um.inspect(mm, xm, !0)), qm() && cm(mm, 0, 0), Hm(Ad.Db.MouseDown, mm.button, mm.clientX, mm.clientY, (0, rx.j)(TA(mm), mm.timeStamp)), ym |= dm, void 0 !== xm && Um.keyPressed(xm)
        },
        im = mm => {
          Im(mm), fm(mm, mm.button, !1);
          const Hm = 1 << mm.button,
            Um = 0 !== (gm & ~ym & Hm);
          gm &= ~Hm, ym &= ~Hm, Um || Om(mm, mm.button)
        };
      Am(mm, "mousedown", (mm => {
        Tm(mm) && Ym(mm)
      }), Bm), Am(window, "mouseup", (mm => {
        Tm(mm) && im(mm)
      }), Bm), Am(mm, "contextmenu", (mm => {
        mm.preventDefault()
      }), {
        passive: !1
      });
      const mH = mm => {
        (Lm() || (0, IU.y)() && (0, Wd.A)()) && (mm.ctrlKey || Fm && !document.fullscreenElement) && mm.preventDefault()
      };
      Am(mm, "wheel", (mm => {
        mH(mm), Im(mm), fm(mm, -1, !1), Pm(Ad.Db.Wheel, mm.deltaMode, mm.deltaX, mm.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const HH = {
          capture: !0,
          passive: !1
        },
        UH = mm => {
          mm ? window.addEventListener("wheel", mH, HH) : window.removeEventListener("wheel", mH, HH)
        };
      UH((0, IU.y)()), xm.push((0, IU.G)(UH)), xm.push((() => {
        UH(!1)
      }));
      const dH = new Map,
        xH = new Set,
        AH = mm => {
          const Hm = "stylus" === mm.touchType;
          for (const Um of dH.values())
            if (!Um.touched && (Hm || Math.abs(mm.clientX - Um.x) <= VA && Math.abs(mm.clientY - Um.y) <= VA)) return Um.touched = !0, !0;
          return !1
        },
        DH = mm => 32767 & mm,
        BH = new Set,
        PH = mm => Um => {
          ZA(Um.timeStamp, mm === Ad.Db.TouchMove);
          const dm = (0, rx.j)(TA(Um), Um.timeStamp);
          mm !== Ad.Db.TouchStart && mm !== Ad.Db.TouchMove || ((mm, Um) => {
            const dm = mm.touches;
            if (dm)
              for (const xm of BH) {
                let mm = !1;
                for (let Hm = 0; Hm < dm.length && !mm; Hm++) mm = DH(dm[Hm].identifier) === xm;
                mm || (BH.delete(xm), Hm(Ad.Db.TouchCancel, xm, 0, 0, Um))
              }
          })(Um, dm);
          const xm = Um.changedTouches;
          let Am = !1;
          for (let Hm = 0; Hm < xm.length; Hm++) {
            const Um = xm[Hm];
            if (mm === Ad.Db.TouchStart && AH(Um) && xH.add(Um.identifier), xH.has(Um.identifier)) {
              mm !== Ad.Db.TouchEnd && mm !== Ad.Db.TouchCancel || xH.delete(Um.identifier), Am = !0;
              continue
            }
            const Dm = DH(Um.identifier),
              Bm = Pm(mm, Dm, Um.clientX - Nm, Um.clientY - sm, dm);
            Am ||= Bm, mm === Ad.Db.TouchStart ? Bm && BH.add(Dm) : mm !== Ad.Db.TouchMove && BH.delete(Dm)
          }
          Am && function(mm) {
            mm === Ad.Db.TouchStart ? QA("mfn_touch_game") : mm === Ad.Db.TouchMove && QA("mfn_drag_game")
          }(mm)
        },
        LH = PH(Ad.Db.TouchStart);
      Am(mm, "touchstart", (mm => {
        mm.preventDefault(), (0, PA.c)() || (Um.touchStarting(), LH(mm))
      }), {
        passive: !1
      }), Am(mm, "touchmove", PH(Ad.Db.TouchMove), Bm), Am(mm, "touchend", PH(Ad.Db.TouchEnd), Bm), Am(mm, "touchcancel", PH(Ad.Db.TouchCancel), Bm);
      const FH = mm => EA | 32767 & mm,
        hH = (mm, Hm) => {
          Pm(mm, FH(Hm.pointerId), Hm.clientX - Nm, Hm.clientY - sm, (0, rx.j)(TA(Hm), Hm.timeStamp))
        },
        bH = new bA(Xm);
      Am(window, "pointerdown", (Hm => {
        Hm.isTrusted && (um = null), Qm = Hm.pointerType, "mouse" === Hm.pointerType && (em(Hm), Hm.target === mm ? bH.end(!1) : bH.press(Hm.target) || Xm())
      }), Bm), xm.push((() => {
        bH.end(!1)
      })), Am(mm, "pointerdown", (mm => {
        "pen" === mm.pointerType && 0 === mm.button && (0, IU.y)() && (0, Wd.A)() ? (mm.preventDefault(), (0, PA.c)() || (dH.set(mm.pointerId, {
          x: mm.clientX,
          y: mm.clientY,
          touched: !1
        }), Um.touchStarting(), hH(Ad.Db.TouchStart, mm))) : rm(mm) && (Sm("mousedown", mm), Ym(mm))
      }), {
        passive: !1
      }), Dm("pointermove", (Hm => {
        if (Hm.isTrusted && (um = null), bH.onPointer(Hm), Qm = (mm => Km && "touch" === mm.pointerType && 0 === mm.buttons)(Hm) ? "mouse" : Hm.pointerType, dH.has(Hm.pointerId) && hH(Ad.Db.TouchMove, Hm), "mouse" !== Qm && qm() && cm(Hm, 0, 0), "mouse" !== Hm.pointerType) return;
        const Um = em(Hm);
        if (Hm.button >= 0 && void 0 !== Um && Um !== Hm.buttons) {
          if (!rm(Hm)) return;
          0 === (Hm.buttons & rA(Hm.button)) ? (Sm("mouseup", Hm), im(Hm)) : Hm.target === mm && (Sm("mousedown", Hm), Ym(Hm))
        } else(mm => {
          mm.isTrusted && (om ? (Sm("mousemove", mm), Cm(mm)) : Mm || (zm = {
            x: mm.movementX,
            y: mm.movementY,
            locked: Lm(),
            plain: -1 === mm.button
          }))
        })(Hm)
      })), Am(window, "pointerup", (mm => {
        mm.isTrusted && (um = null), bH.onPointer(mm), "mouse" === mm.pointerType && em(mm), dH.delete(mm.pointerId) ? hH(Ad.Db.TouchEnd, mm) : rm(mm) && (Sm("mouseup", mm), im(mm))
      }), Bm), Am(window, "pointercancel", (mm => {
        bH.onPointer(mm), dH.delete(mm.pointerId) && hH(Ad.Db.TouchCancel, mm)
      }), Bm);
      let aH = 0,
        kH = !1;
      const RH = () => {
          aH = 0, kH && Um.coverHeld() || (pm(), Um.resized())
        },
        lH = () => {
          if (kH && Um.coverHeld()) return;
          const mm = Um.sizeCanvas();
          null !== mm && (kH = !0, Hm(Ad.Db.Resize, 0, mm.cssWidth, mm.cssHeight, (0, rx.f)(mm.renderScale))), pm(), Um.resized(), 0 === aH && (aH = requestAnimationFrame(RH))
        };
      Am(window, "resize", lH, Bm), xm.push(Um.watchRenderScale(lH)), xm.push((() => {
        cancelAnimationFrame(aH)
      })), Am(window, "focus", (mm => {
        mm.isTrusted && (Hm(Ad.Db.Focus, 0, 0, 0, 0), Um.viewShown() && (0, IU._)())
      }), {
        passive: !0
      });
      const IH = () => {
          (0, IU.v)(), bH.end(!1), gm = 0
        },
        NH = () => {
          BH.clear(), dH.clear(), xH.clear()
        };
      let sH = 0,
        pH = 0;
      Am(window, "blur", (dm => {
        IH(), (0, IU.l)();
        for (const mm of am.keys()) {
          const Hm = yA.get(mm);
          void 0 !== Hm && Rm.set(mm, Hm)
        }
        dm.isTrusted && ((mm => {
          for (const [Um, dm] of dH) Hm(Ad.Db.TouchCancel, FH(Um), dm.x, dm.y, (0, rx.j)(0, mm));
          dH.clear()
        })(dm.timeStamp), Hm(Ad.Db.Blur, Ad.x.KeepTouches, 0, 0, 0)), Fm && dm.isTrusted && (UA((() => (0, Wd.A)() && Um.viewShown()), (() => {
          mm.focus({
            preventScroll: !0
          })
        })), clearTimeout(pH), pH = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const mm of am.values()) bm(dm, mm, 0);
            lm()
          }
        }), wx)), clearTimeout(sH), sH = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Wd.A)() && Um.viewShown() && mm.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), xm.push((0, Wd.m)((() => {
        dm.tookItself() && (0, Wd.A)() && Um.viewShown() && mm.focus({
          preventScroll: !0
        })
      }))), xm.push((() => {
        clearTimeout(sH), clearTimeout(pH), clearTimeout(Yx)
      })), Fm && Am(window, "mousedown", (Hm => {
        Hm.isTrusted && !document.hasFocus() && (0, Wd.A)() && Um.viewShown() && (window.focus(), mm.focus({
          preventScroll: !0
        }))
      }), Bm), Am(document, "visibilitychange", (() => {
        document.hidden ? (Hm(Ad.Db.Blur, 0, 0, 0, 0), NH()) : document.hasFocus() && Hm(Ad.Db.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), xm.push((0, PA.k)((() => {
        IH(), Hm(Ad.Db.Blur, Ad.x.Release, 0, 0, 0), Um.keysReleased(), lm(), ym = 0, NH(), Hm(Ad.Db.Joystick, 0, 0, 0, 0), document.hasFocus() && Hm(Ad.Db.Focus, 0, 0, 0, 0)
      })));
      const MH = () => Mm && !(0, IU.y)() ? Ad.Bc.Lockless : Ad.Bc.Released,
        KH = mm => {
          Lm() && (Gm = !1, wm = !1), Hm(Ad.Db.PointerLock, Lm() ? Ad.Bc.Locked : MH(), 0, 0, 0), (0, IU.W)(Lm(), null === mm || void 0 === mm ? void 0 : mm.timeStamp)
        };
      return Am(document, "pointerlockchange", KH, {
        passive: !0
      }), Am(document, "pointerlockerror", (() => {
        Gm ||= wm, wm = !1, (0, IU.F)()
      }), {
        passive: !0
      }), Mm && xm.push((0, IU.G)((() => {
        Hm(Ad.Db.PointerLock, MH(), 0, 0, 0)
      }))), lH(), Hm(document.hasFocus() ? Ad.Db.Focus : Ad.Db.Blur, 0, 0, 0, 0), KH(), () => {
        for (const mm of xm.splice(0)) mm()
      }
    }
    var GA = Um(6704),
      wA = Um(7559),
      YA = Um(39925),
      iA = Um(36);
    const mD = new Map(LA.e.map(((mm, Hm) => [mm, Hm]))),
      HD = ["jump", "primary-fire", "alt-fire"],
      UD = ["primary-fire", "alt-fire"];

    function dD(mm) {
      return `${iA.c}${mm}`
    }
    const xD = ["forward", "backward", "left", "right", "sprint", "jump"];

    function AD(mm) {
      const Hm = [];
      for (const Um of mm) {
        const mm = "string" === typeof Um ? LA.k[Um] : void 0;
        "number" === typeof mm && Hm.push(mm)
      }
      return Hm
    }
    class DD {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [mm, Hm] of Object.entries(LA.g)) this.keys.set(mm, Hm);
        this.updateKeySets()
      }
      prevents(mm) {
        return this.preventKeys.has(mm)
      }
      moves(mm) {
        return this.movementKeys.has(mm)
      }
      checks(mm, Hm) {
        return (Hm ? this.checkedDown : this.checkedUp).has(mm)
      }
      sync(mm, Hm) {
        for (const [Um, dm] of this.keys) {
          const xm = mm(dD(Um)),
            Am = Array.isArray(xm) ? AD(xm) : LA.g[Um];
          (Am.length !== dm.length || Am.some(((mm, Hm) => mm !== dm[Hm]))) && this.bind(Um, Am, Hm)
        }
      }
      bind(mm, Hm, Um) {
        const dm = mD.get(mm);
        if (void 0 !== dm) {
          Um(Ad.Db.Binding, 0, 0, 0, dm | Ad.w.Clear << 8);
          for (const Am of [...Hm, ...null !== (xm = LA.j[mm]) && void 0 !== xm ? xm : []]) {
            var xm;
            Um(Ad.Db.Binding, Am, 0, 0, dm | Ad.w.Add << 8)
          }
          this.keys.set(mm, Hm), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const dm of LA.l)
          for (const Hm of null !== (mm = this.keys.get(LA.e[dm])) && void 0 !== mm ? mm : []) {
            var mm;
            this.preventKeys.add(Hm)
          }
        this.movementKeys.clear();
        for (const dm of xD)
          for (const mm of null !== (Hm = this.keys.get(dm)) && void 0 !== Hm ? Hm : []) {
            var Hm;
            this.movementKeys.add(mm)
          }
        for (const [dm, xm] of [
            [this.checkedDown, HD],
            [this.checkedUp, UD]
          ]) {
          dm.clear();
          for (const mm of xm)
            for (const Hm of null !== (Um = this.keys.get(mm)) && void 0 !== Um ? Um : []) {
              var Um;
              dm.add(Hm)
            }
        }
      }
    }
    var BD = Um(8582),
      PD = Um(43141);
    const LD = "[bloxd-wasm-client]";
    let FD = null;

    function hD(mm, Hm) {
      FD && Hm.writePendingInput() && FD.push(function(mm, Hm) {
        let Um = "";
        for (const dm of Hm) Um += dm.toString(16).padStart(2, "0");
        return Um ? `${mm} ${Um}` : String(mm)
      }(mm, Hm.rings.input.written()))
    }
    const bD = [];

    function aD(mm, Hm, Um, dm) {
      mm === Ad.gb.InputAction && dm === Ad.yb && bD.push(Hm.getUint32(Um, !0))
    }
    var kD = Um(44994),
      RD = Um(42618);
    const lD = 6e4,
      ID = 3e5;
    var ND = Um(7201);
    var sD = Um(42755),
      pD = Um(42687),
      MD = Um(42696),
      KD = Um(45e3),
      QD = Um(8);

    function qD(mm, Hm) {
      const Um = QD.qb.encode(Hm);
      ! function(mm, Hm) {
        let Um = Hm >= 0 ? 2 * Hm : 2 * -Hm - 1;
        for (; Um >= 128;) mm.push(Um % 128 | 128), Um = Math.floor(Um / 128);
        mm.push(Um)
      }(mm, Um.length);
      for (const dm of Um) mm.push(dm)
    }
    let cD, vD, XD;
    (() => {
      const mm = ["length", 0, 1, 2, 3, 17, 8, 16, 31, "N9foHP", "Y", 512, "012345", 135, 145, "b", 104, 15, 4, 6, 32, 87, 5, 92, "e", "a", 29, 1023, 63, 128, 12, 186, 255, 120, 24, 7, 18, 10, 19, 64, 65535, "u", void 0, "resolv", "then", "postCo", "okies", !1, "Block ", "image "];

      function Hm() {}
      "YPHdk9" in Hm && function(...Hm) {
        Fm(Hm[mm[0]] = mm[1], Hm[mm[25]] = function() {
          var Hm, Um, dm = mm[1];

          function xm(...Hm) {
            return Hm[mm[0]] = mm[2], hm(Pm(km(Hm[mm[1]])))
          }

          function Am(mm, Hm) {
            return hm(Lm(km(mm), km(Hm)))
          }

          function Dm(...Hm) {
            return Hm[mm[0]] = mm[3], bm(Lm(km(Hm[mm[1]]), km(Hm[mm[2]])))
          }

          function Bm(...Hm) {
            return Hm[mm[0]] = mm[4], am(Lm(km(Hm[mm[1]]), km(Hm[mm[2]])), Hm[mm[3]])
          }

          function Pm(...Hm) {
            return Hm[mm[0]] = mm[2], lm(cm(Rm(Hm[mm[1]]), Hm[mm[1]].length * mm[6]))
          }

          function Lm(...Hm) {
            Fm(Hm[mm[0]] = mm[3], Hm[-mm[5]] = Rm(Hm[mm[1]])), Hm[-mm[5]].length > mm[7] && (Hm[-mm[5]] = cm(Hm[-mm[5]], Hm[mm[1]].length * mm[6]));
            var Um = Array(mm[7]),
              dm = Array(mm[7]);
            for (Hm[mm[4]] = mm[1]; Hm[mm[4]] < mm[7]; Hm[mm[4]]++) Fm(Um[Hm[mm[4]]] = 909522486 ^ Hm[-mm[5]][Hm[mm[4]]], dm[Hm[mm[4]]] = 1549556828 ^ Hm[-mm[5]][Hm[mm[4]]]);
            return Hm[mm[8]] = cm(Um.concat(Rm(Hm[mm[2]])), mm[11] + Hm[mm[2]].length * mm[6]), lm(cm(dm.concat(Hm[mm[8]]), function(...Hm) {
              if (Hm[mm[0]] = mm[4], Hm[mm[1]] === mm[9] + mm[10]) return Hm[mm[2]] + Hm[mm[3]]
            }(mm[9] + mm[10], mm[11], 256)))
          }

          function hm(...Hm) {
            for (Hm[mm[0]] = mm[2], Fm(Hm[-mm[16]] = dm ? mm[12] + "6789ABCDEF" : mm[12] + "6789abcdef", Hm[mm[15]] = "", Hm[-mm[14]] = mm[42]), Hm[mm[13]] = mm[1]; Hm[mm[13]] < Hm[mm[1]].length; Hm[mm[13]]++) Fm(Hm[-mm[14]] = Hm[mm[1]].charCodeAt(Hm[mm[13]]), Hm[mm[15]] += Hm[-mm[16]].charAt(Hm[-mm[14]] >>> mm[18] & mm[17]) + Hm[-mm[16]].charAt(Hm[-mm[14]] & mm[17]));
            return Hm[mm[15]]
          }

          function bm(...Um) {
            for (Um[mm[0]] = mm[2], Fm(Um[-mm[21]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Um[-mm[20]] = "", Um[mm[4]] = Um[mm[1]].length), Um[mm[18]] = mm[1]; Um[mm[18]] < Um[mm[4]]; Um[mm[18]] += mm[4])
              for (Um[mm[22]] = Um[mm[1]].charCodeAt(Um[mm[18]]) << mm[7] | (Um[mm[18]] + mm[2] < Um[mm[4]] ? Um[mm[1]].charCodeAt(Um[mm[18]] + mm[2]) << mm[6] : mm[1]) | (Um[mm[18]] + mm[3] < Um[mm[4]] ? Um[mm[1]].charCodeAt(Um[mm[18]] + mm[3]) : mm[1]), Um[mm[19]] = mm[1]; Um[mm[19]] < mm[18]; Um[mm[19]]++) Um[mm[18]] * mm[6] + Um[mm[19]] * mm[19] > Um[mm[1]].length * mm[6] ? Um[-mm[20]] += Hm : Um[-mm[20]] += Um[-mm[21]].charAt(Um[mm[22]] >>> mm[19] * (mm[4] - Um[mm[19]]) & mm[28]);
            return Um[-mm[20]]
          }

          function am(...Hm) {
            var Um, dm, xm, Am;
            for (Fm(Hm[mm[0]] = mm[3], Hm[mm[23]] = Hm[mm[2]].length, Hm[mm[4]] = Array()), Hm[mm[18]] = Array(Math.ceil(Hm[mm[1]].length / mm[3])), Um = mm[1]; Um < Hm[mm[18]].length; Um++) Hm[mm[18]][Um] = Hm[mm[1]].charCodeAt(Um * mm[3]) << mm[6] | Hm[mm[1]].charCodeAt(Um * mm[3] + mm[2]);
            for (; Hm[mm[18]].length > mm[1];) {
              for (Fm(Am = Array(), xm = mm[1]), Um = mm[1]; Um < Hm[mm[18]].length; Um++) Fm(xm = (xm << mm[7]) + Hm[mm[18]][Um], dm = Math.floor(xm / Hm[mm[23]]), xm -= dm * Hm[mm[23]]), (Am.length > mm[1] || dm > mm[1]) && (Am[Am.length] = dm);
              Fm(Hm[mm[4]][Hm[mm[4]].length] = xm, Hm[mm[18]] = Am)
            }
            for (Hm[mm[22]] = "", Um = Hm[mm[4]].length - mm[2]; Um >= mm[1]; Um--) Hm[mm[22]] += Hm[mm[2]].charAt(Hm[mm[4]][Um]);
            for (Hm[mm[24]] = Math.ceil(Hm[mm[1]].length * mm[6] / (Math.log(Hm[mm[2]].length) / Math.log(mm[3]))), Um = Hm[mm[22]].length; Um < Hm[mm[24]]; Um++) Hm[mm[22]] = Hm[mm[2]][mm[1]] + Hm[mm[22]];
            return Hm[mm[22]]
          }

          function km(...Hm) {
            var Um, dm;
            for (Fm(Hm[mm[0]] = mm[2], Hm[mm[25]] = "", Hm[mm[26]] = -mm[2]); ++Hm[mm[26]] < Hm[mm[1]].length;) Fm(Um = Hm[mm[1]].charCodeAt(Hm[mm[26]]), dm = Hm[mm[26]] + mm[2] < Hm[mm[1]].length ? Hm[mm[1]].charCodeAt(Hm[mm[26]] + mm[2]) : mm[1]), 55296 <= Um && Um <= 56319 && 56320 <= dm && dm <= 57343 && Fm(Um = 65536 + ((Um & mm[27]) << mm[37]) + (dm & mm[27]), Hm[mm[26]]++), Um <= 127 ? Hm[mm[25]] += String.fromCharCode(Um) : Um <= 2047 ? Hm[mm[25]] += String.fromCharCode(192 | Um >>> mm[19] & mm[8], mm[29] | Um & mm[28]) : Um <= mm[40] ? Hm[mm[25]] += String.fromCharCode(224 | Um >>> mm[30] & mm[17], mm[29] | Um >>> mm[19] & mm[28], mm[29] | Um & mm[28]) : Um <= 2097151 && (Hm[mm[25]] += String.fromCharCode(240 | Um >>> mm[36] & mm[35], mm[29] | Um >>> mm[30] & mm[28], mm[29] | Um >>> mm[19] & mm[28], mm[29] | Um & mm[28]));
            return Hm[mm[25]]
          }

          function Rm(...Hm) {
            for (Fm(Hm[mm[0]] = mm[2], Hm[mm[2]] = Array(Hm[mm[1]].length >> mm[3])), Hm[mm[15]] = mm[1]; Hm[mm[15]] < Hm[mm[2]].length; Hm[mm[15]]++) Hm[mm[2]][Hm[mm[15]]] = mm[1];
            for (Hm[mm[15]] = mm[1]; Hm[mm[15]] < Hm[mm[1]].length * mm[6]; Hm[mm[15]] += mm[6]) Hm[mm[2]][Hm[mm[15]] >> mm[22]] |= (Hm[mm[1]].charCodeAt(Hm[mm[15]] / mm[6]) & mm[32]) << mm[34] - Hm[mm[15]] % mm[20];
            return Hm[mm[2]]
          }

          function lm(...Hm) {
            for (Fm(Hm[mm[0]] = mm[2], Hm[-mm[33]] = ""), Hm[mm[3]] = mm[1]; Hm[mm[3]] < Hm[mm[1]].length * mm[20]; Hm[mm[3]] += mm[6]) Hm[-mm[33]] += String.fromCharCode(Hm[mm[1]][Hm[mm[3]] >> mm[22]] >>> mm[34] - Hm[mm[3]] % mm[20] & mm[32]);
            return Hm[-mm[33]]
          }

          function Im(...Hm) {
            return Hm[mm[0]] = mm[3], Hm[mm[1]] >>> Hm[mm[2]] | Hm[mm[1]] << mm[20] - Hm[mm[2]]
          }

          function Nm(...Hm) {
            return Hm[mm[0]] = mm[3], Hm[mm[1]] >>> Hm[mm[2]]
          }

          function sm(...Hm) {
            return Hm[mm[0]] = mm[4], Hm[mm[1]] & Hm[mm[2]] ^ ~Hm[mm[1]] & Hm[mm[3]]
          }

          function pm(...Hm) {
            return Hm[mm[0]] = mm[4], Hm[mm[1]] & Hm[mm[2]] ^ Hm[mm[1]] & Hm[mm[3]] ^ Hm[mm[2]] & Hm[mm[3]]
          }

          function Mm(...Hm) {
            return Hm[mm[0]] = mm[2], Im(Hm[mm[1]], mm[3]) ^ Im(Hm[mm[1]], 13) ^ Im(Hm[mm[1]], 22)
          }

          function Km(...Hm) {
            return Hm[mm[0]] = mm[2], Im(Hm[mm[1]], mm[19]) ^ Im(Hm[mm[1]], 11) ^ Im(Hm[mm[1]], 25)
          }

          function Qm(Hm) {
            return Im(Hm, mm[35]) ^ Im(Hm, mm[36]) ^ Nm(Hm, mm[4])
          }

          function qm(...Hm) {
            return Hm[mm[0]] = mm[2], Im(Hm[mm[1]], mm[5]) ^ Im(Hm[mm[1]], mm[38]) ^ Nm(Hm[mm[1]], mm[37])
          }

          function cm(...Hm) {
            var dm, xm, Am, Dm, Bm, Pm, Lm, hm, bm, am, km, Rm;
            for (Fm(Hm[mm[0]] = mm[3], Hm[mm[25]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Hm[mm[15]] = new Array(mm[39])), Fm(Hm[mm[1]][Hm[mm[2]] >> mm[22]] |= mm[29] << mm[34] - Hm[mm[2]] % mm[20], Hm[mm[1]][(Hm[mm[2]] + mm[39] >> 9 << mm[18]) + mm[17]] = Hm[mm[2]]), bm = mm[1]; bm < Hm[mm[1]].length; bm += mm[7]) {
              for (Fm(dm = Hm[mm[25]][mm[1]], xm = Hm[mm[25]][mm[2]], Am = Hm[mm[25]][mm[3]], Dm = Hm[mm[25]][mm[4]], Bm = Hm[mm[25]][mm[18]], Pm = Hm[mm[25]][mm[22]], Lm = Hm[mm[25]][mm[19]], hm = Hm[mm[25]][mm[35]]), am = mm[1]; am < mm[39]; am++) Fm(am < mm[7] ? Hm[mm[15]][am] = Hm[mm[1]][am + bm] : Hm[mm[15]][am] = Xm(Xm(Xm(qm(Hm[mm[15]][am - mm[3]]), Hm[mm[15]][am - mm[35]]), Qm(Hm[mm[15]][am - mm[17]])), Hm[mm[15]][am - mm[7]]), km = Xm(Xm(Xm(Xm(hm, Km(Bm)), sm(Bm, Pm, Lm)), Um[am]), Hm[mm[15]][am]), Rm = Xm(Mm(dm), pm(dm, xm, Am)), hm = Lm, Lm = Pm, Pm = Bm, Bm = Xm(Dm, km), Dm = Am, Am = xm, xm = dm, dm = Xm(km, Rm));
              Fm(Hm[mm[25]][mm[1]] = Xm(dm, Hm[mm[25]][mm[1]]), Hm[mm[25]][mm[2]] = Xm(xm, Hm[mm[25]][mm[2]]), Hm[mm[25]][mm[3]] = Xm(Am, Hm[mm[25]][mm[3]]), Hm[mm[25]][mm[4]] = Xm(Dm, Hm[mm[25]][mm[4]]), Hm[mm[25]][mm[18]] = Xm(Bm, Hm[mm[25]][mm[18]]), Hm[mm[25]][mm[22]] = Xm(Pm, Hm[mm[25]][mm[22]]), Hm[mm[25]][mm[19]] = Xm(Lm, Hm[mm[25]][mm[19]]), Hm[mm[25]][mm[35]] = Xm(hm, Hm[mm[25]][mm[35]]))
            }
            return Hm[mm[25]]
          }

          function Xm(...Hm) {
            return Fm(Hm[mm[0]] = mm[3], Hm[mm[25]] = (Hm[mm[1]] & mm[40]) + (Hm[mm[2]] & mm[40]), Hm[mm[4]] = (Hm[mm[1]] >> mm[7]) + (Hm[mm[2]] >> mm[7]) + (Hm[mm[25]] >> mm[7])), Hm[mm[4]] << mm[7] | Hm[mm[25]] & mm[40]
          }
          return Hm = "", Um = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: xm,
            b64: Dm,
            any: Bm,
            hex_hmac: Am,
            b64_hmac: Dm,
            any_hmac: Bm
          }
        }(), console.log(Hm[mm[25]]))
      }();
      const dm = (mm[1], QD[mm[41]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        xm = (mm[1], QD[mm[41]])("QkFCWUxPTg=="),
        Am = (mm[1], QD[mm[41]])("QW5kZXNpdGU="),
        Dm = (mm[1], QD[mm[41]])("U21vb3RoIEdyYW5pdGU="),
        Bm = (mm[1], QD[mm[41]])("RGlvcml0ZQ=="),
        Pm = async (dm, xm, Am, Dm) => {
          "uxJMUR" in Hm && function(...Hm) {
            Hm[mm[0]] = mm[1]
          }();
          const [{
            clientSideServerUrls: Bm
          }, {
            HttpPayloadType: Pm,
            ["postJsonWithMetricsCookiesAndCustomRespons" + mm[24]]: Lm
          }] = await Promise.all([Promise[mm[43] + mm[24]]()[mm[44]]((() => Um(1478))), Promise[mm[43] + mm[24]]()[mm[44]]((() => Um(1385)))]), Fm = Bm.getHttpUrlFromWebSocketUrl(dm.endpoint), hm = null === dm[mm[45] + mm[46]] ? mm[42] : await dm[mm[45] + mm[46]]();
          await Lm("" + Fm + xm, Am, {
            retries: Dm
          }, Pm.blob, hm)
        };
      cD = async (Hm, Um) => {
        const dm = function(mm, Hm, Um, dm) {
          const xm = [];
          qD(xm, mm), qD(xm, Hm), qD(xm, Um);
          for (const Am of dm) xm.push(Am);
          return xm
        }(Hm.game, Hm.lobby, Hm.sessionId, Um);
        try {
          await Pm(Hm, "/persisted/keep-alive", {
            type: "fh",
            data: dm
          }, mm[4])
        } catch (xm) {
          console.warn(xm)
        }
      };
      const Lm = (...Hm) => (Hm[mm[0]] = mm[3], Object.getOwnPropertyDescriptor(Hm[mm[1]], Hm[mm[2]]));

      function Fm() {
        Fm = function() {}
      }
      vD = () => ((mm[1], QD.P)(), Lm(navigator, dm) !== mm[42] ? Am : Lm(window, xm) === mm[42] ? Dm : Bm), XD = async xm => {
        try {
          const dm = vD(),
            {
              retryTransientHttpFailures: Am
            } = await Promise[mm[43] + mm[24]]()[mm[44]](((...dm) => (dm[mm[0]] = mm[1], "bm1DGu" in Hm && function(...Hm) {
              function Um(...Hm) {
                Hm[mm[0]] = mm[2];
                const Um = {};
                for (let dm of Hm[mm[1]].replace(/[^w]/g, "").toLowerCase()) Um[dm] = Um[dm] + mm[2] || mm[2];
                return Um
              }

              function dm(Hm, Um) {
                const dm = buildCharMap(Hm),
                  xm = buildCharMap(Um);
                for (let Am in dm)
                  if (dm[Am] !== xm[Am]) return mm[47];
                return Object.keys(dm).length === Object.keys(xm).length || mm[47]
              }

              function xm(...Hm) {
                Hm[mm[0]] = mm[2];
                return Am(Hm[mm[1]]) !== 1 / 0
              }

              function Am(Hm) {
                if (!Hm) return -mm[2];
                const Um = Am(Hm.left),
                  dm = Am(Hm.right),
                  xm = Math.abs(Um - dm);
                if (Um === 1 / 0 || dm === 1 / 0 || xm > mm[2]) return 1 / 0;
                return Math.max(Um, dm) + mm[2]
              }
              Hm[mm[0]] = mm[1], window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: Um,
                isAnagrams: dm,
                isBalanced: xm,
                getHeightBalanced: Am
              }
            }(), Um(2479))));
          await Am(mm[48] + mm[49] + "post", (() => Pm(xm, "/images/" + dm + ".png", {
            block: dm
          }, mm[1])), 8e3)
        } catch (dm) {
          console.error(mm[48] + mm[49] + "post failed:", dm)
        }
      }
    })();
    var tD = Um(44899);
    const jD = 1e3 * tD.c.seatReservationSeconds - 3e3;
    class ZD {
      constructor(mm) {
        var Hm, Um, dm, xm;
        let Am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (Hm = Am.wallNow) && void 0 !== Hm ? Hm : Date.now, this.monoNow = null !== (Um = Am.monoNow) && void 0 !== Um ? Um : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (dm = Am.sleep) && void 0 !== dm ? dm : BU.c, this.follow = new DU.e(Am.signal);
        const Dm = null !== (xm = Am.fetch) && void 0 !== xm ? xm : fetch;
        this.seat = (0, Ax.n)(mm.endpoint, mm.roomName, mm.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (mm, Hm) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Dm(mm, Hm)),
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
        (0, DU.A)(mm);
        const Hm = "pending" !== this.request,
          Um = () => {
            this.abort((0, DU.i)(mm))
          };
        let dm;
        null === mm || void 0 === mm || mm.addEventListener("abort", Um, {
          once: !0
        });
        try {
          dm = await this.seat
        } catch (xm) {
          if ((0, DU.A)(mm), !Hm) throw xm;
          return void(this.use = "lost")
        } finally {
          null === mm || void 0 === mm || mm.removeEventListener("abort", Um)
        }
        if ((0, DU.A)(mm), !(this.ageMs() > jD)) return this.use = "taken", dm;
        this.use = "renewed"
      }
      async reserveInstead(mm, Hm) {
        try {
          return await mm()
        } catch (Um) {
          const xm = this.holdLeftMs();
          if (!(Um instanceof dH.l) || Um.code !== dm.d.duplicateLobbyNameError.code || 0 === xm) throw Um;
          return await this.sleep(xm + 500, Hm), mm()
        }
      }
      release() {
        const {
          request: mm,
          use: Hm
        } = this, Um = this.holdsNoSeat();
        return this.abort(), "taken" === Hm || Um ? null : {
          unused: "unused" === Hm ? "abandoned" : Hm,
          answered: "answered" === mm,
          vN: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var mm;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Hm = null !== (mm = this.answeredAt) && void 0 !== mm ? mm : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Um = Math.max(this.wallNow() - Hm.wall, this.monoNow() - Hm.mono);
        return Math.max(0, 1e3 * tD.c.seatReservationSeconds - Um)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(mm) {
        (0, DU.l)(this.follow.controller, mm)
      }
    }
    var CD = Um(42338),
      nD = Um(45002);
    const oD = [0, 1e3, 4e3],
      zD = oD.length,
      JD = new Uint8Array(0);
    class uD {
      constructor(mm) {
        if (this.options = mm, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === mm.module) return this.stopped = !0, void mm.fail("no wasm module for the meshing workers");
        mm.loadWorkers().then((mm => {
          if (this.stopped) return;
          const {
            count: Hm
          } = mm;
          this.workers = mm;
          for (let Um = 0; Um < Hm; Um++) this.slots.push({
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
          for (let Um = 0; Um < Hm; Um++) this.start(Um)
        }), (mm => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", mm))
        }))
      }
      take(mm, Hm, Um) {
        const dm = this.slots[Hm];
        if (mm === Ad.me.Retire) return void(dm && !dm.gone && (this.endWorker(Hm), dm.started = !1, this.giveUp(Hm, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const xm = null === dm || void 0 === dm ? void 0 : dm.worker;
        if (!xm || !dm.started) return;
        const Am = Um.byteLength;
        let Dm = null;
        mm === Ad.me.Mesh && dm.heapRetries > 0 && (dm.heapRetries--, Dm = this.pooled(Am, !0)), Dm ??= this.buffer(Am), new Uint8Array(Dm, 0, Am).set(Um), xm.postMessage({
          type: "job",
          kind: mm,
          bytes: Dm,
          len: Am
        }, [Dm])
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
          const Hm = this.slots[mm];
          eD(Hm), Hm.startsWithoutResult = 0, Hm.trapsWithoutResult = 0, null !== Hm.worker && (this.endWorker(mm), this.tellLost(mm))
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
        for (const Hm of this.slots) {
          var mm;
          TD(Hm), eD(Hm), null === (mm = Hm.worker) || void 0 === mm || mm.terminate(), Hm.worker = null, Hm.started = !1
        }
      }
      start(mm) {
        const Hm = this.slots[mm];
        eD(Hm);
        const {
          module: Um
        } = this.options, {
          workers: dm
        } = this;
        if (this.stopped || this.resting || Hm.gone || null === Um || null === dm) return;
        if (Hm.startsWithoutResult >= zD) return void this.giveUp(mm, `failed to start ${zD} times in a row`, "no meshing worker would start");
        let xm;
        Hm.startsWithoutResult++;
        try {
          xm = dm.create()
        } catch (Am) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${mm} did not start`, Am), void this.failStart(mm, `it did not start: ${(0,CD.g)(Am)}`)
        }
        Hm.worker = xm, xm.onmessage = Um => {
          let {
            data: dm
          } = Um;
          Hm.worker === xm && this.onReply(mm, dm)
        }, xm.onmessageerror = () => {
          Hm.worker === xm && this.lose(mm, "a reply could not be read")
        }, xm.onerror = Um => {
          Um.preventDefault(), Hm.worker === xm && this.lose(mm, Um.message || "its script failed")
        };
        try {
          xm.postMessage({
            type: "start",
            module: Um,
            maxKeptLightStates: dm.maxKeptLightStates
          })
        } catch (Am) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${mm} could not be sent the module`, Am), xm.terminate(), Hm.worker = null, void this.failStart(mm, `it could not be sent the module: ${(0,CD.g)(Am)}`)
        }
        Hm.watch = new nD.h(nD.b, (Hm => {
          this.lose(mm, (0, nD.i)(Hm), (() => {
            this.options.onStartTimeout(Hm)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(mm, Hm) {
        const Um = this.slots[mm];
        switch (Hm.type) {
          case "started":
            TD(Um), Um.started = !0, this.options.write(0, Ad.ke.WorkerStarted, 0, mm, 0, JD);
            break;
          case "lost":
            this.lose(mm, Hm.reason);
            break;
          case "memory":
            var dm, xm;
            null === (dm = (xm = this.options).onMemoryStats) || void 0 === dm || dm.call(xm, mm, Hm.stats);
            break;
          case "result": {
            const dm = Hm.status === Ad.Fb.Trapped;
            if (0 !== Hm.jobId) {
              if (dm) this.countFailedJob(Hm.outOfMemory, "light_trap", Hm.trap);
              else if (Um.startsWithoutResult = 0, Um.trapsWithoutResult = 0, Hm.status === Ad.Fb.Refused) {
                const Um = function(mm) {
                  if (mm.byteLength < 32) return "(no reason)";
                  const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength),
                    Um = Math.min(Hm.getUint32(28, !0), mm.byteLength - 28 - 4);
                  return (new TextDecoder).decode(mm.subarray(32, 32 + Um)).slice(0, 200)
                }(new Uint8Array(Hm.bytes, 0, Hm.len));
                this.countFailedJob(Ld.b.test(Um), "light_refused_input", Um), this.logRefusal(mm, Um)
              }
              Hm.status === Ad.Fb.HeapRefused && (Um.heapRetries = Math.min(Um.heapRetries + 1, 4), this.logHeapRefusal(mm))
            }
            if (this.options.write(Hm.jobId, Ad.ke.JobResult, Hm.status, mm, Hm.workerUs, new Uint8Array(Hm.bytes, 0, Hm.len)), this.recycle(Hm.bytes), Hm.spare && this.recycle(Hm.spare), !dm) break;
            if (Um.startsWithoutResult = 0, 0 === Hm.jobId) {
              this.lose(mm, `the tables trapped its wasm: ${Hm.trap}`);
              break
            }
            Um.trapsWithoutResult++;
            const xm = Um.trapsWithoutResult > 6;
            Um.gone ||= xm, this.lose(mm, `a job trapped its wasm: ${Hm.trap}`), xm && this.giveUp(mm, `trapped ${Um.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(mm, Hm, Um) {
        if (mm) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Hm) || (this.faultsReported.add(Hm), this.options.onLightFault(Hm, Um));
        this.failedJobs++
      }
      logRefusal(mm, Hm) {
        var Um;
        !this.refusals.has(Hm) && this.refusals.size >= 16 && (Hm = "(other reasons)");
        const dm = (null !== (Um = this.refusals.get(Hm)) && void 0 !== Um ? Um : 0) + 1;
        this.refusals.set(Hm, dm), (0, Lx.q)(dm) && console.warn(`[bloxd-wasm-client] meshing worker ${mm} refused a chunk (${dm} so far for this reason): ${Hm}`)
      }
      logHeapRefusal(mm) {
        this.heapRefusals++, (0, Lx.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${mm} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(mm, Hm, Um) {
        const dm = this.slots[mm];
        if (eD(dm), dm.gone = !0, dm.goneFor = {
            why: Hm,
            failure: Um
          }, console.warn(`[bloxd-wasm-client] meshing worker ${mm} ${Hm}: giving up on it`), this.slots.every((mm => mm.gone))) {
          this.stop();
          const mm = new Set(this.slots.map((mm => {
              var Hm;
              return null === (Hm = mm.goneFor) || void 0 === Hm ? void 0 : Hm.failure
            }))),
            Hm = this.slots.map(((mm, Hm) => {
              var Um, dm;
              return `worker ${Hm} ${null!==(Um=null===(dm=mm.goneFor)||void 0===dm?void 0:dm.why)&&void 0!==Um?Um:"went"}`
            })),
            xm = 1 === mm.size ? Um : `no meshing worker is left (${Hm.join(", ")})`;
          this.options.fail(null === dm.lastLoss ? xm : `${xm} (last loss: ${dm.lastLoss})`)
        }
      }
      lose(mm, Hm, Um) {
        console.warn(`[bloxd-wasm-client] meshing worker ${mm} was lost: ${Hm}`), this.endWorker(mm), this.slots[mm].lastLoss = Hm, this.stopped || (Um ? Um() : this.options.onWorkerLost(Hm), this.tellLost(mm), this.restart(mm))
      }
      failStart(mm, Hm) {
        this.slots[mm].lastLoss = Hm, this.options.onWorkerLost(Hm), this.restart(mm)
      }
      restart(mm) {
        const Hm = this.slots[mm],
          Um = Hm.startsWithoutResult,
          dm = Um < oD.length ? oD[Um] : 0;
        0 !== dm ? Hm.restartTimer = setTimeout((() => {
          Hm.restartTimer = null, this.start(mm)
        }), dm) : this.start(mm)
      }
      endWorker(mm) {
        var Hm, Um, dm;
        const xm = this.slots[mm];
        TD(xm), null === (Hm = xm.worker) || void 0 === Hm || Hm.terminate(), xm.worker = null, xm.heapRetries = 0, null === (Um = (dm = this.options).onMemoryGone) || void 0 === Um || Um.call(dm, mm)
      }
      tellLost(mm) {
        const Hm = this.slots[mm];
        Hm.started && (Hm.started = !1, this.options.write(0, Ad.ke.WorkerLost, 0, mm, 0, JD))
      }
      buffer(mm) {
        var Hm;
        return null !== (Hm = this.pooled(mm)) && void 0 !== Hm ? Hm : new ArrayBuffer(Math.max(16384, mm))
      }
      pooled(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = -1;
        for (let xm = 0; xm < this.pool.length; xm++) {
          const dm = this.pool[xm].byteLength;
          dm >= mm && (Um < 0 || (Hm ? dm > this.pool[Um].byteLength : dm < this.pool[Um].byteLength)) && (Um = xm)
        }
        if (Um < 0) return null;
        const dm = this.pool[Um];
        return this.pool[Um] = this.pool[this.pool.length - 1], this.pool.pop(), dm
      }
      recycle(mm) {
        this.pool.length < 4 * this.slots.length && mm.byteLength > 0 && mm.byteLength <= 1048576 && this.pool.push(mm)
      }
    }

    function TD(mm) {
      var Hm;
      null === (Hm = mm.watch) || void 0 === Hm || Hm.cancel(), mm.watch = null
    }

    function eD(mm) {
      null !== mm.restartTimer && (clearTimeout(mm.restartTimer), mm.restartTimer = null)
    }
    var SD = Um(42611),
      rD = Um(42638),
      gD = Um(45007),
      yD = Um(45010),
      ED = (Um(42682), Um(42356)),
      VD = Um(45013),
      WD = Um(42796);

    function OD(mm) {
      const Hm = new Uint8Array(mm.length >> 2);
      for (let Um = 0; Um < Hm.length; Um++) Hm[Um] = mm[4 * Um + 3];
      return Hm
    }
    async function fD(mm) {
      const Hm = await (0, VD.l)(mm);
      try {
        const {
          width: mm,
          height: Um,
          pixels: dm
        } = (0, WD.n)(Hm);
        return {
          width: mm,
          height: Um,
          alpha: OD(dm)
        }
      } finally {
        Hm.close()
      }
    }
    class GD {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fD;
        this.session = mm, this.sources = Hm, this.warn = Um, this.load = dm, this.nextPoll = 0, this.pk = !1, this.warned = new Set
      }
      drain(mm) {
        if (mm < this.nextPoll) return;
        this.nextPoll = mm + 250;
        const Hm = this.session.sunShadowWantedTextures();
        if (Hm)
          for (let Um = 0; Um + 1 < Hm.length; Um += 2) this.hand(Hm[Um], Hm[Um + 1]);
        for (const Um of this.session.takeSunShadowWarnings()) this.warn(Um)
      }
      dispose() {
        this.pk = !0
      }
      async hand(mm, Hm) {
        var Um, dm, xm, Am, Dm;
        let Bm, Pm = null;
        try {
          if (Pm = await this.sources.blockImageUrl(mm), null === Pm) throw new Error(`block image ${mm} has no URL`);
          Bm = await this.load(Pm)
        } catch (Fm) {
          var Lm;
          const Hm = null !== (Lm = Pm) && void 0 !== Lm ? Lm : `block image ${mm}`;
          this.warned.has(Hm) || (this.warned.add(Hm), this.warn(`sun shadow plane texture ${Hm} didn't load: its blocks cast no shadow`, Fm))
        }
        this.pk || this.session.setSunShadowTexture(mm, Hm, null !== (Um = null === (dm = Bm) || void 0 === dm ? void 0 : dm.width) && void 0 !== Um ? Um : 0, null !== (xm = null === (Am = Bm) || void 0 === Am ? void 0 : Am.height) && void 0 !== xm ? xm : 0, null === (Dm = Bm) || void 0 === Dm ? void 0 : Dm.alpha)
      }
    }
    var wD = Um(42483),
      YD = Um(42773),
      iD = Um(45078),
      mB = Um(45085),
      HB = Um(42662),
      UB = Um(42783),
      dB = Um(42777),
      xB = Um(45091),
      AB = Um(42787),
      DB = Um(40132),
      BB = Um(39866),
      PB = Um(2446);
    const LB = 33177600,
      FB = 3e4;
    let hB = !1;

    function bB(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: xm = 1,
        type: Am = "image/png",
        quality: Dm
      } = dm;
      return mm.hb() ? hB ? Promise.reject(new Error("A screenshot is already being taken")) : (hB = !0, new Promise(((dm, Bm) => {
        let Pm, Lm = 2,
          Fm = null;
        const hm = () => {
          var Hm;
          hB = !1, null === (Hm = Fm) || void 0 === Hm || Hm(), clearTimeout(Pm);
          try {
            mm.restoreSize()
          } catch (Um) {
            console.error("A screenshot couldn't size the canvas back", Um)
          }
        };
        Pm = setTimeout((() => {
          hm(), Bm(new Error("No frame was drawn to capture"))
        }), FB);
        try {
          const dm = function(mm, Hm, Um) {
            const dm = Math.max(1, mm),
              xm = Math.max(1, Hm),
              Am = Math.min(1, Um / Math.max(dm, xm), Math.sqrt(LB / (dm * xm)));
            return {
              width: Math.max(1, Math.floor(dm * Am)),
              height: Math.max(1, Math.floor(xm * Am))
            }
          }(Hm, Um, mm.maxTextureSize);
          mm.resize(dm.width, dm.height, xm * dm.width / Math.max(1, Hm))
        } catch (bm) {
          return hm(), void Bm(bm)
        }
        Fm = mm.onFrameDrawn((() => {
          if (Lm--, Lm > 0) return;
          const {
            canvas: Hm
          } = mm, Um = {
            width: Hm.width,
            height: Hm.height
          };
          try {
            "toBlob" in Hm ? Hm.toBlob((mm => {
              mm ? dm({
                blob: mm,
                ...Um
              }) : Bm(new Error("The canvas gave no image"))
            }), Am, Dm) : Hm.convertToBlob({
              type: Am,
              quality: Dm
            }).then((mm => {
              dm({
                blob: mm,
                ...Um
              })
            }), Bm)
          } catch (bm) {
            Bm(bm)
          } finally {
            hm()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const aB = 8192,
      kB = new Set;
    const RB = new Set([...BB.b, "sceneDownload"]);

    function lB(mm) {
      return {
        tools: RB,
        async downloadScene(Hm, Um) {
          let {
            width: dm,
            height: xm,
            colouring: Am
          } = Um;
          "screenshot" === Hm && null === Am ? await async function(mm, Hm, Um) {
            try {
              const dm = await bB(mm, Hm, Um);
              (0, PB.b)(dm.blob, `bloxd-screenshot-${dm.width}x${dm.height}-${Date.now()}.png`)
            } catch (dm) {
              console.error("Error taking screenshot:", dm)
            }
          }(mm, dm, xm): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (Hm, Um, dm) => bB(mm, Hm, Um, dm),
        snapshotNextFrame: () => function(mm) {
          return mm.hb() ? new Promise(((Hm, Um) => {
            let dm;
            const xm = mm.onFrameDrawn((() => {
              xm(), clearTimeout(dm), createImageBitmap(mm.canvas).then(Hm, Um)
            }));
            dm = setTimeout((() => {
              xm(), Um(new Error("No frame was drawn to take"))
            }), FB)
          })) : Promise.reject(new Error("No game is drawing"))
        }(mm)
      }
    }
    var IB = Um(45100),
      NB = Um(42521),
      sB = Um(44866);
    const pB = [1e3, 4e3],
      MB = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    var KB = Um(42810),
      QB = Um(812),
      qB = Um(888);

    function cB() {
      const mm = (0, QB.x)();
      if (void 0 === mm) return "untried";
      const Hm = (0, qB.b)(mm);
      return "no_webgl" === Hm ? "none" : "none" === Hm ? "gpu" : "cpu"
    }
    var vB = Um(42582),
      XB = Um(936),
      tB = Um(7414),
      jB = Um(3280);

    function ZB() {
      const mm = (0, tB.f)(Date.now()),
        Hm = (0, jB.p)();
      return `${null===mm?"none":`${mm}d`}:${null===Hm?"none":(0,XB.F)(Hm)}`
    }
    var CB = Um(45104);
    const nB = new Uint8Array(0);
    let oB = null;

    function zB(mm) {
      return {
        aux: Ad.sc.AdStart | (mm ? Ad.sc.PreventMovement : 0),
        payload: nB
      }
    }
    var JB = Um(45107),
      uB = Um(950),
      TB = Um(6878);
    class eB {
      constructor(mm, Hm) {
        this.joinEndpoint = mm, this.loadJoin = Hm, this.base = void 0, this.current = void 0, this.ak = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = mm, this.current = mm
      }
      get endpoint() {
        return this.current
      }
      async next(mm) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: Hm,
          aliasUnanswered: Um
        } = this;
        this.aliasUnanswered = !1;
        const dm = !Um && null === this.switchedAt && null !== Hm ? await this.firstToAnswer(Hm, mm) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = dm.endpoint, dm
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
            reconnectBothWays: Hm
          } = mm;
          Hm.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(mm) {
        const {
          drop: Hm
        } = this;
        if (null === Hm) return;
        this.drop = null;
        const Um = "lost" === mm ? "drop_lost" : "left" === mm ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(Hm, Um)
      }
      onSeatTaken(mm) {
        null === this.switchedAt && (this.current = mm)
      }
      onAttemptFailed(mm, Hm) {
        mm !== this.base && Hm instanceof Ax.c && !Hm.fromMatchmaker && (Hm.final = !1)
      }
      onHeard(mm) {
        if (this.askAgainFor = null, !(mm <= 1e4) && (this.unproven = null, !this.ak && (this.ak = !0, null !== this.switchedAt))) {
          const mm = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (Hm => {
            let {
              gameServerRoute: Um
            } = Hm;
            Um.afterCarried(mm)
          }))
        }
      }
      onSilent(mm) {
        if (this.ak || !mm.sawSilence()) return;
        const {
          heardForMs: Hm
        } = mm;
        this.choice = this.choose(Hm).then((mm => {
          this.askAgainFor = "unanswered" === mm ? Hm : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(mm, Hm) {
        const Um = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: mm.asked,
          maybeSlow: mm.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", mm.aliasFailures++, Um;
        if (mm.aliasFailures >= 3) return Um;
        let dm = null;
        "own" === this.unproven ? dm = {
          way: "cf",
          by: "preference"
        } : mm.silent || 0 !== mm.attempts || (dm = {
          way: this.way,
          by: "headStart"
        }), mm.attempts++;
        const xm = await this.withJoin("ask both ways", (mm => {
          let {
            reconnectBothWays: Um
          } = mm;
          return Um.firstToAnswer(this.joinEndpoint, dm, Hm)
        }));
        return (0, DU.A)(Hm), void 0 === xm || "off" === xm ? Um : (mm.asked = !0, "unanswered" === xm ? (mm.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = xm.way, xm.ownFailed.then((Hm => {
          mm.ownUnanswered ||= Hm, "cf" === xm.way && Hm && !mm.reportedCfOnly && (mm.reportedCfOnly = !0, this.reportDrop(mm, "drop_cf_only"))
        })), {
          endpoint: xm.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === xm.way && mm.ownUnanswered
        }))
      }
      reportDrop(mm, Hm) {
        const Um = performance.now() - mm.at;
        this.withJoin("report the drop", (mm => {
          let {
            reconnectBothWays: dm
          } = mm;
          dm.report(this.joinEndpoint, Hm, Um)
        }))
      }
      choose(mm) {
        return this.withJoin("check the route", (async Hm => {
          let {
            gameServerRoute: Um
          } = Hm;
          const dm = await Um.afterEarlySilence(this.current, mm);
          return this.aliasUnanswered = "unanswered" === dm, null !== dm && "unanswered" !== dm && (console.warn(`[bloxd-wasm-client] silent ${Math.round(mm)} ms after its first word: reconnecting through ${dm}`), this.base = dm, this.current = dm, this.switchedAt = performance.now()), dm
        }))
      }
      async withJoin(mm, Hm) {
        try {
          return await Hm(await this.loadJoin())
        } catch (Um) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${mm}`, Um)
        }
      }
    }
    var SB = Um(6584);
    class rB {
      constructor(mm) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / mm
      }
      skips(mm, Hm) {
        const Um = mm - this.lastSeenMs;
        if (this.lastSeenMs = mm, !Hm) return this.dueMs = -1 / 0, !1;
        const dm = Um > 0 && Um <= 50 ? Um / 2 : 0;
        return mm < this.dueMs - dm || (this.dueMs = mm - this.dueMs > this.intervalMs ? mm + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const gB = "__bloxdSceneCapture";
    var yB = Um(45044),
      EB = Um(6413),
      VB = Um(6435),
      WB = Um(42576),
      OB = Um(6359);
    const fB = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      GB = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var wB = Um(1974);
    const YB = 6e4;

    function iB(mm, Hm) {
      return null !== (0, PU.g)() || "android" === (0, sx.getOperatingSystem)() && "mali_bifrost" === (0, XB.x)() ? new mP(mm, Hm) : null
    }
    class mP {
      constructor(mm, Hm) {
        this.deps = mm, this.viewAtMs = Hm, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, wB.c)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = Hm, this.readDistance(), mm.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(mm) {
        if (this.over || mm - this.polledAtMs < 250) return this.over;
        mm - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = mm;
        const Hm = mm - this.viewAtMs,
          Um = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(Um && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, Hm)), Um && "mesh10_cut" === this.meshed && Hm >= 1e4 && (this.meshed = function(mm) {
          if (mm < 50) return "mesh10_0_49";
          if (mm < 100) return "mesh10_50_99";
          if (mm < 200) return "mesh10_100_199";
          return mm < 400 ? "mesh10_200_399" : "mesh10_400_up"
        }(this.counts.jobsDone)), null !== this.filledMs && Hm >= 1e4 ? this.end("fill_done", this.filledMs) : Hm >= YB && this.end("fill_60s", YB), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(mm, Hm) {
        mm ? (this.quietSinceMs ??= Hm, Hm - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var mm;
        this.distance = null !== (mm = this.deps.renderDistance()) && void 0 !== mm ? mm : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [mm, Hm, Um] = this.from;
          this.moved = Math.hypot(this.at[0] - mm, this.at[1] - Hm, this.at[2] - Um) >= 16
        }
      }
      cut(mm) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(mm, Math.min(performance.now() - this.viewAtMs, YB))
      }
      end(mm, Hm) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, Rm.X)({
          milestone: "view_filled",
          ms: Hm,
          value: `${mm}:${this.moved?"fill_moved":"fill_stayed"}:${HP(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function HP(mm) {
      return null === mm ? "dist_unknown" : mm <= 1 ? "dist_1" : mm <= 2 ? "dist_2" : mm <= 4 ? "dist_3_4" : "dist_5_up"
    }
    var UP = Um(45113);
    class dP {
      constructor(mm) {
        var Hm, Um;
        this.host = mm, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((mm => {
          this.landRequest = mm
        })), this.follow = mm => {
          let Hm = mm;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const mm = null === this.requested && null !== Hm;
            var Um;
            mm && (null === (Um = Hm) || void 0 === Um || Um(null));
            const dm = await this.landing;
            var xm;
            null === dm && mm || (null === (xm = Hm) || void 0 === xm || xm(dm))
          })), () => {
            Hm = null
          }
        }, this.startRead = (Um = mm.store, Um.keys().then((mm => ({
          own: mm.includes(Rx.c),
          oneShot: mm.includes(Rx.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((mm => {
          let {
            own: Hm,
            oneShot: Um
          } = mm;
          this.oneShotStored = Um, (Hm || Um) && this.request()
        })), this.channel = (null !== (Hm = mm.openChannel) && void 0 !== Hm ? Hm : Rx.q)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var mm;
        if (null !== this.requested) return this.requested;
        null === (mm = this.channel) || void 0 === mm || mm.close(), this.channel = null;
        const Hm = this.oneShotStored;
        return this.requested = function(mm, Hm, Um) {
          return new Promise((Hm => {
            Hm(mm())
          })).catch((mm => (null !== Hm && (0, Rx.m)(Hm), Um(mm), null)))
        }((() => this.host.load(Hm).then((mm => (mm.setGamePackConfirm(this.confirm), this.landed = mm, mm)))), Hm ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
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
        var Hm;
        this.confirm = mm, null === (Hm = this.landed) || void 0 === Hm || Hm.setGamePackConfirm(mm)
      }
    }
    var xP = Um(42386),
      AP = Um(42602);
    var DP = Um(7607),
      BP = Um(42908),
      PP = Um(8266),
      LP = Um(13726);
    const FP = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function hP(mm) {
      return Math.round(mm / 100) / 10
    }

    function bP(mm) {
      return mm === Dd.gc.Waiting ? 3e4 : 5e3
    }
    class aP {
      constructor(mm, Hm) {
        this.line = mm, this.maxLines = Hm, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(mm) {
        this.lines < this.maxLines && (this.lines++, this.line(mm))
      }
      jobSent(mm, Hm, Um) {
        if (this.lastJobs.delete(mm), this.lastJobs.set(mm, {
            jobId: Hm,
            sentAt: Um,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const dm of this.lastJobs.keys())
            if (!this.staleChunks.has(dm)) {
              this.lastJobs.delete(dm);
              break
            }
      }
      emptied(mm, Hm) {
        const Um = this.staleChunks.get(mm);
        void 0 !== Um && (Um.emptiedAt = Hm)
      }
      jobBack(mm, Hm, Um) {
        const dm = this.lastJobs.get(mm);
        (null === dm || void 0 === dm ? void 0 : dm.jobId) === Hm && (dm.receivedAt = Um)
      }
      jobEnded(mm, Hm, Um, dm) {
        const xm = this.lastJobs.get(mm);
        (null === xm || void 0 === xm ? void 0 : xm.jobId) === Hm && (xm.end = Um, xm.endedAt = dm)
      }
      stale(mm, Hm, Um, dm, xm) {
        this.staleSeen++;
        const Am = this.staleChunks.get(mm);
        if (void 0 !== Am && Am.version === Hm) return Am.shown = Um, Am.flags = dm, Am.audit = this.audits, void(Am.leftAt = 0);
        void 0 === Am && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(mm, {
          version: Hm,
          shown: Um,
          flags: dm,
          since: xm,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(mm, Hm, Um, dm) {
        this.lastAudit = {
          checked: mm,
          stale: Hm,
          due: Um
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const xm = this.staleSeen === Hm && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Am = 0;
        for (const [Dm, Bm] of this.staleChunks) Bm.audit === this.audits ? Bm.reported || dm - Bm.since < bP(Bm.flags) || Am >= 5 || (Am++, Bm.reported = !0, this.staleLine(this.foundLine(Dm, Bm, dm))) : xm && this.left(Dm, Bm, dm);
        this.audits++
      }
      left(mm, Hm, Um) {
        if (!Hm.reported) return void this.staleChunks.delete(mm);
        const dm = this.lastJobs.get(mm);
        return "shown" === (null === dm || void 0 === dm ? void 0 : dm.end) && dm.endedAt >= Hm.since ? (this.staleChunks.delete(mm), void this.staleLine(`stale mesh (${mm}) fixed after ${hP(Um-Hm.since)} s: job ${dm.jobId} shown`)) : Hm.emptiedAt > 0 ? (this.staleChunks.delete(mm), void this.staleLine(`stale mesh (${mm}) fixed after ${hP(Um-Hm.since)} s: its old mesh went (all air)`)) : (0 === Hm.leftAt && (Hm.leftAt = Um), void(Um - Hm.leftAt >= 1e4 && (this.staleChunks.delete(mm), this.staleLine(`stale mesh (${mm}) no longer audited for ${hP(Um-Hm.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${hP(Um-Hm.since)} s ago`))))
      }
      makeRoom() {
        let mm = null,
          Hm = 1 / 0;
        for (const [Um, dm] of this.staleChunks) {
          if (dm.audit === this.audits) continue;
          const xm = dm.audit + (dm.reported ? 30 : 0);
          xm < Hm && (mm = Um, Hm = xm)
        }
        return null !== mm && (this.staleChunks.delete(mm), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(mm) {
        const Hm = this.lastAudit;
        if (null === Hm) return "";
        let Um = 0;
        for (const xm of this.staleChunks.values()) !xm.reported && mm - xm.since >= bP(xm.flags) && Um++;
        const dm = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${Hm.stale} stale, ${Hm.due} due of ${Hm.checked} chunks${Um>0?`, ${Um} stale unlisted`:""}${dm}`
      }
      foundLine(mm, Hm, Um) {
        const dm = Object.keys(FP).filter((mm => 0 !== (Hm.flags & Dd.gc[mm]))).map((mm => `, ${FP[mm]}`)),
          xm = Hm.shown < 0 ? "no mesh on screen" : `mesh on screen v${Hm.shown}`,
          Am = this.lastJobs.get(mm),
          Dm = mm => `${hP(Um-mm)} s ago`,
          Bm = void 0 === Am ? "no job seen" : `last job ${Am.jobId} sent ${Dm(Am.sentAt)}` + (Am.receivedAt > 0 ? `, back ${Dm(Am.receivedAt)}` : ", not back") + (null !== Am.end ? `, ${Am.end} ${Dm(Am.endedAt)}` : "");
        return `stale mesh (${mm}) for ${hP(Um-Hm.since)} s: voxels v${Hm.version}, ${xm}${dm.join("")} | ${Bm}`
      }
    }
    const kP = 20,
      RP = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let lP = 0;

    function IP(mm) {
      return [...mm].sort(((mm, Hm) => mm - Hm))
    }
    const NP = [];
    class sP {
      constructor() {
        this.remote = (0, aA.s)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new aP((mm => {
          this.line(mm)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(mm, Hm) {
        var Um;
        const dm = null !== (Um = this.pending.get(mm)) && void 0 !== Um ? Um : [];
        dm.push({
          editAt: Hm,
          meshJobId: 0
        }), this.pending.set(mm, dm)
      }
      frame(mm) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, mm - this.lastFrameAt)), this.lastFrameAt = mm, this.frames++, mm - this.windowStart >= this.summaryMs && this.summarise(mm)
      }
      sent(mm, Hm, Um, dm, xm, Am, Dm) {
        this.jobs.set(Hm, {
          key: mm,
          sentAt: Dm,
          receivedAt: 0,
          ahead: Um,
          inFlight: dm,
          capacity: xm,
          jobMs: 0
        }), this.staleMeshes.jobSent(mm, Hm, Dm), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Um), this.maxCapacity = Math.max(this.maxCapacity, xm);
        for (const Pm of null !== (Bm = this.pending.get(mm)) && void 0 !== Bm ? Bm : []) {
          var Bm;
          Am.includes(Pm.meshJobId) || (Pm.meshJobId = Hm)
        }
      }
      received(mm, Hm, Um) {
        const dm = this.jobs.get(mm);
        void 0 !== dm && (this.roundTrips.push(Um - dm.sentAt), dm.receivedAt = Um, dm.jobMs = Hm, this.staleMeshes.jobBack(dm.key, mm, Um))
      }
      failed(mm, Hm) {
        const Um = this.jobs.get(mm);
        void 0 !== Um && this.staleMeshes.jobEnded(Um.key, mm, "failed", Hm), this.jobs.delete(mm)
      }
      reassign(mm, Hm, Um, dm) {
        this.staleMeshes.jobEnded(mm, Hm, "replaced", dm), this.jobs.delete(Hm);
        for (const Am of null !== (xm = this.pending.get(mm)) && void 0 !== xm ? xm : []) {
          var xm;
          Am.meshJobId === Hm && (Am.meshJobId = Um)
        }
      }
      applied(mm, Hm, Um) {
        this.staleMeshes.jobEnded(mm, Hm, "shown", Um);
        const dm = this.jobs.get(Hm);
        this.jobs.delete(Hm), void 0 !== dm && this.show(mm, dm, Um, (mm => mm.meshJobId === Hm))
      }
      emptied(mm, Hm, Um) {
        if (this.staleMeshes.emptied(mm, Um), !Hm) return;
        const dm = {
          key: mm,
          sentAt: Um,
          receivedAt: Um,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(mm, dm, Um, (() => !0))
      }
      stale(mm, Hm, Um, dm, xm) {
        this.staleMeshes.stale(mm, Hm, Um, dm, xm)
      }
      audited(mm, Hm, Um, dm) {
        this.staleMeshes.audited(mm, Hm, Um, dm)
      }
      recordsLost(mm) {
        this.staleMeshes.recordsLost(), this.line(`${mm} core records lost to a full log`)
      }
      line(mm) {
        if (this.remote) {
          if (200 === lP && (lP++, (0, aA.j)("remesh", "line cap (200) reached: no more remesh lines this page")), lP > 200) return;
          lP++
        }(0, aA.j)("remesh", mm)
      }
      show(mm, Hm, Um, dm) {
        const xm = this.pending.get(mm);
        if (!xm) return;
        const Am = xm.filter((xm => !dm(xm) || (this.record(mm, xm.editAt, Hm, Um), !1)));
        Am.length > 0 ? this.pending.set(mm, Am) : this.pending.delete(mm)
      }
      report(mm) {
        this.reported += mm, this === pP && this.reported >= kP && null !== MP && (MP(), MP = null)
      }
      record(mm, Hm, Um, dm) {
        const xm = {
          totalMs: dm - Hm,
          slotMs: Um.sentAt - Hm,
          workerMs: Um.receivedAt - Um.sentAt,
          applyMs: dm - Um.receivedAt,
          ahead: Um.ahead,
          inFlight: Um.inFlight,
          capacity: Um.capacity,
          jobMs: Um.jobMs
        };
        if (this.edits[this.nextEdit] = xm, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(xm.totalMs), this.report(1), xm.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Am = mm => Math.round(mm);
        this.line(`slow edit (${mm}) shown in ${Am(xm.totalMs)} ms: slot ${Am(xm.slotMs)}, worker ${Am(xm.workerMs)} (${xm.ahead} ahead, ${xm.inFlight}/${xm.capacity} in flight; job ${Am(xm.jobMs)}), apply ${Am(xm.applyMs)}`)
      }
      summarise(mm) {
        const Hm = (mm - this.windowStart) / 1e3;
        for (const [Um, dm] of this.pending) {
          const Hm = dm.filter((Hm => mm - Hm.editAt <= 1e4));
          this.gaveUp += dm.length - Hm.length, this.report(dm.length - Hm.length), Hm.length > 0 ? this.pending.set(Um, Hm) : this.pending.delete(Um)
        }
        for (const [Um, dm] of this.jobs) mm - dm.sentAt > (dm.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Um);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Um = IP(this.roundTrips),
            dm = IP(this.windowEdits),
            xm = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/Hm)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,LP.g)(Um,.5))} max ${Math.round((0,LP.g)(Um,1))} ms | ${dm.length} edits shown, p50 ${Math.round((0,LP.g)(dm,.5))} max ${Math.round((0,LP.g)(dm,1))} ms${xm>0?`, ${xm} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(mm)}`)
        }
        this.windowStart = mm, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const mm = RP.map((mm => {
          const Hm = IP(this.edits.map((Hm => Hm[mm])));
          return `${mm}: p50 ${Math.round((0,LP.g)(Hm,.5))} p90 ${Math.round((0,LP.g)(Hm,.9))} max ${Math.round((0,LP.g)(Hm,1))}`
        }));
        return [`${this.edits.length} edits`, ...mm].join("\n")
      }
      dump() {
        const mm = this.edits.map((mm => RP.map((Hm => Math.round(10 * mm[Hm]) / 10)).join(",")));
        return [this.stats(), RP.join(","), ...mm].join("\n")
      }
    }
    let pP = null,
      MP = null,
      KP = !1;

    function QP() {
      return new Promise((mm => {
        null !== pP && pP.reported >= kP ? mm() : MP = mm
      }))
    }
    const qP = Dd.Fb + 1,
      cP = 4096 * qP;
    class vP {
      constructor(mm, Hm) {
        this.log = mm, this.take = Hm, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(mm, Hm) {
        const Um = this.take();
        for (let xm = Dd.Cb; xm + Dd.Fb <= Um.length; xm += Dd.Fb) this.hold(Um, xm, mm);
        if (Um.length >= Dd.Cb && Um[0] > 0) {
          const Hm = new Array(Dd.Fb).fill(0);
          Hm[0] = -1, Hm[4] = Um[0], this.hold(Hm, 0, mm)
        }
        const dm = this.held;
        if (Hm || !(dm.length < cP)) {
          for (let Hm = 0; Hm < dm.length; Hm += qP) this.feed(Hm, mm);
          dm.length = 0, Hm && this.log.frame(mm)
        }
      }
      hold(mm, Hm, Um) {
        for (let dm = Hm; dm < Hm + Dd.Fb; dm++) this.held.push(mm[dm]);
        this.held.push(Um)
      }
      feed(mm, Hm) {
        var Um;
        const dm = this.held,
          xm = (Am = dm[mm + 1], Dm = dm[mm + 2], Bm = dm[mm + 3], `${Am},${Dm},${Bm}`);
        var Am, Dm, Bm;
        const Pm = dm[mm + 4],
          Lm = dm[mm + Dd.Fb],
          [Fm, hm, bm] = [dm[mm + 5], dm[mm + 5 + 1], dm[mm + 5 + 2]];
        switch (dm[mm]) {
          case Dd.fc.Edit:
            this.log.edit(xm, Lm);
            break;
          case Dd.fc.Sent:
            this.latest.set(xm, Pm), this.log.sent(xm, Pm, Fm, hm, bm, null !== (Um = this.unshown.get(xm)) && void 0 !== Um ? Um : NP, Lm);
            break;
          case Dd.fc.Done: {
            this.log.received(Pm, Fm / 1e3, Lm);
            const mm = this.unshown.get(xm);
            void 0 === mm ? this.unshown.set(xm, [Pm]) : mm.push(Pm);
            break
          }
          case Dd.fc.Failed: {
            const mm = this.latest.get(xm);
            void 0 !== mm && mm !== Pm ? this.log.reassign(xm, Pm, mm, Lm) : this.log.failed(Pm, Lm), this.ended(xm, Pm);
            break
          }
          case Dd.fc.Shown:
            this.log.applied(xm, Pm, Hm), this.ended(xm, Pm);
            break;
          case Dd.fc.Replaced:
            this.log.reassign(xm, Pm, Fm, Lm), this.ended(xm, Pm);
            break;
          case Dd.fc.Emptied: {
            const mm = 1 === Fm;
            this.log.emptied(xm, mm, Hm);
            break
          }
          case -1:
            this.log.recordsLost(Pm);
            break;
          case Dd.fc.Stale:
            this.log.stale(xm, Fm, hm, bm, Lm);
            break;
          case Dd.fc.Audit:
            this.log.audited(Fm, hm, bm, Lm);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${dm[mm]}`)
        }
      }
      ended(mm, Hm) {
        this.latest.get(mm) === Hm && this.latest.delete(mm);
        const Um = this.unshown.get(mm);
        if (void 0 === Um) return;
        const dm = Um.indexOf(Hm);
        dm >= 0 && Um.splice(dm, 1), 0 === Um.length && this.unshown.delete(mm)
      }
    }
    let XP = null;

    function tP(mm) {
      XP = new vP(function() {
        const mm = new sP;
        return pP = mm, (0, aA.s)() || ((0, aA.h)("remesh", (() => mm.dump())), (0, aA.d)("remeshStats", (() => {
          console.log(mm.stats())
        })), KP || (KP = !0, (0, PP.e)((Hm => {
          mm.line(Hm)
        }), QP))), mm
      }(), mm)
    }
    var jP = Um(6461);
    class ZP {
      constructor(mm, Hm) {
        this.takeRows = mm, this.askedAtMs = Hm, this.asks = 0
      }
      frame(mm) {
        if (mm - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = mm, this.asks++;
        const Hm = CP(this.takeRows);
        return Hm.length > 0 && (0, Rm.bb)({
          rows: Hm,
          atView: !1
        }), Hm.length > 0 || 15 === this.asks
      }
    }

    function CP(mm) {
      return mm().map((mm => {
        const [Hm, Um] = mm.split(" ");
        return {
          value: "held_n" === Hm || "held_none" === Hm ? `${Hm}:${(0,jP.g)()}` : Hm,
          amount: Number(Um)
        }
      }))
    }
    var nP = Um(6848);
    const oP = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      zP = new Set(["creativeFlat", "skyGrid"]);
    var JP = Um(6472);
    const uP = "its script failed",
      TP = "the block and item tables did not load",
      eP = new Uint8Array(0);
    class SP {
      constructor(mm) {
        this.options = mm, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === mm.module || mm.traps.count > 3 ? this.giveUp() : mm.write(0, Ad.ke.WorldgenStarted, 0, 0, eP)
      }
      take(mm, Hm) {
        if (!this.gone && !this.coreWaits)
          if (mm === Ad.me.WorldgenSeed) {
            const mm = 0 === Hm.byteLength ? null : this.options.decodeSettings(Hm);
            null === mm ? this.release() : function(mm, Hm) {
              if ((null === mm || void 0 === mm ? void 0 : mm.byteLength) !== Hm.byteLength) return !1;
              for (let Um = 0; Um < mm.byteLength; Um++)
                if (mm[Um] !== Hm[Um]) return !1;
              return !0
            }(this.seed, Hm) || (this.seed = Hm.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: mm
            }, []), null !== mm ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (mm === Ad.me.Generate) {
          var Um;
          const mm = new DataView(Hm.buffer, Hm.byteOffset, Ad.ge),
            dm = null !== (Um = this.pool.pop()) && void 0 !== Um ? Um : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: mm.getUint32(0, !0),
            x: mm.getInt32(4, !0),
            y: mm.getInt32(8, !0),
            z: mm.getInt32(12, !0),
            bytes: dm
          }, [dm])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Ad.ke.WorldgenStarted, 0, 0, eP)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var mm;
        if (this.coreWaits) return null;
        return (null !== (mm = this.held) && void 0 !== mm ? mm : []).filter((mm => {
          let {
            message: Hm
          } = mm;
          return "generate" === Hm.type
        })).length + this.unanswered
      }
      stop() {
        var mm;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (mm = this.worker) || void 0 === mm || mm.terminate(), this.worker = null, this.unanswered = 0
      }
      post(mm, Hm) {
        null !== this.held ? this.held.push({
          message: mm,
          transfer: Hm
        }) : null !== this.worker && this.postTo(this.worker, mm, Hm)
      }
      postTo(mm, Hm, Um) {
        mm.postMessage(Hm, Um), "generate" === Hm.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var mm, Hm, Um;
        this.endWatch(), null === (mm = this.worker) || void 0 === mm || mm.terminate(), this.worker = null, this.unanswered = 0, null === (Hm = (Um = this.options).onMemoryGone) || void 0 === Hm || Hm.call(Um)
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
        } = this.options, Hm = this.createWorker;
        if (this.gone || null === mm || null === Hm) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Um;
        this.startsWithoutResult++;
        try {
          Um = Hm()
        } catch (xm) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", xm), this.lastLoss = `it did not start (${String(xm)})`, void this.start()
        }
        this.worker = Um, Um.onmessage = mm => {
          let {
            data: Hm
          } = mm;
          this.worker === Um && this.onReply(Um, Hm)
        }, Um.onerror = mm => {
          mm.preventDefault(), this.worker === Um && this.lose(mm.message || uP)
        };
        try {
          Um.postMessage({
            type: "start",
            module: mm,
            Bb: dm.h.Bb
          })
        } catch (xm) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", xm), this.lastLoss = `it could not be sent the module (${String(xm)})`, Um.terminate(), this.worker = null, void this.start()
        }
        this.watch = new nD.h(nD.e, (mm => {
          this.lose((0, nD.i)(mm), (() => {
            this.options.onStartTimeout(mm)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(mm, Hm) {
        switch (Hm.type) {
          case "started": {
            this.endWatch();
            const Hm = this.held;
            if (null === Hm) {
              this.coreWaits = !1, this.options.write(0, Ad.ke.WorldgenStarted, 0, 0, eP);
              break
            }
            this.held = null;
            for (const {
                message: Um,
                transfer: dm
              }
              of Hm) this.postTo(mm, Um, dm);
            break
          }
          case "lost":
            Hm.trap ? this.trapped(Hm.trap) : this.lose(Hm.reason);
            break;
          case "memory":
            var Um, dm;
            null === (Um = (dm = this.options).onMemoryStats) || void 0 === Um || Um.call(dm, Hm.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, Hm.status === Ad.Fb.Trapped) {
              this.recycle(Hm.bytes), this.trapped(Hm.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(Hm.ticket, Ad.ke.WorldgenResult, Hm.status, Hm.workerUs, new Uint8Array(Hm.bytes, 0, Hm.len)), this.recycle(Hm.bytes), Hm.spare && this.recycle(Hm.spare)
        }
      }
      trapped(mm) {
        const Hm = ++this.options.traps.count;
        this.startsWithoutResult = 0, Hm <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(mm, Hm, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${Hm} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(mm, Hm, !1))
      }
      lose(mm, Hm) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${mm}`), this.lastLoss = mm, this.endWorker(), this.gone || (Hm ? Hm() : this.options.onWorkerLost(mm, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Ad.ke.WorldgenLost, Ad.oe.Lost, 0, eP), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Ad.ke.WorldgenLost, Ad.oe.Gone, 0, eP)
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

    function rP(mm) {
      return "string" !== typeof mm || 2 !== mm.length && ":" !== mm[2] ? null : mm[0] + mm[1]
    }
    const gP = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function yP(mm) {
      if (function(mm) {
          for (let Hm = 0; Hm < gP.length; Hm++)
            if (mm === gP[Hm]) return !0;
          return !1
        }(mm)) return !1;
      const Hm = rP(mm);
      return "op" === Hm || "ep" === Hm || "wi" === Hm || "pp" === Hm || "fp:call" === mm || "fp:t" === mm
    }

    function EP(mm) {
      if ("string" !== typeof mm) return !1;
      return "o" === mm[0] && "p" === mm[1] && (2 === mm.length || ":" === mm[2]) || "fp:call" === mm || "2" === mm || "t" === mm || "a" === mm
    }

    function VP(mm) {
      let Hm = mm.length - 1;
      for (let Um = 0; Um < 2; Um++) {
        const Um = Hm;
        for (; Hm >= 0 && mm[Hm] >= "0" && mm[Hm] <= "9";) Hm--;
        if (Hm < 0 || Hm === Um || ":" !== mm[Hm]) return -1;
        Hm--
      }
      return Hm + 1
    }

    function WP(mm) {
      return "unknown" === mm || VP(mm) >= 0
    }

    function OP(mm, Hm) {
      return mm[Hm] >= "\ud800" && mm[Hm] <= "\udbff" && Hm + 1 < mm.length && mm[Hm + 1] >= "\udc00" && mm[Hm + 1] <= "\udfff" ? 2 : 1
    }

    function fP(mm, Hm, Um) {
      return 2 === Um ? 4 : mm[Hm] <= "\x7f" ? 1 : mm[Hm] <= "\u07ff" ? 2 : 3
    }

    function GP(mm, Hm, Um) {
      let dm = 0;
      for (; dm < Hm;) {
        const Hm = OP(mm, dm),
          xm = fP(mm, dm, Hm);
        if (xm > Um) break;
        Um -= xm, dm += Hm
      }
      return dm
    }

    function wP(mm, Hm) {
      let Um = Hm + 8;
      if (Hm < mm.length && "-" === mm[Hm]) Um = Hm + 1;
      else
        for (let dm = Hm; dm < Um; dm++)
          if (dm >= mm.length || !(mm[dm] >= "0" && mm[dm] <= "9" || mm[dm] >= "a" && mm[dm] <= "f")) return -1;
      return Um < mm.length && " " === mm[Um] ? Um + 1 : -1
    }

    function YP(mm, Hm) {
      const Um = wP(mm, Hm),
        dm = Um < 0 ? -1 : wP(mm, Um);
      return dm < 0 ? null : {
        script: Um,
        where: dm
      }
    }

    function iP(mm) {
      let Hm = "so:";
      const Um = GP(mm, mm.length, 62 - Hm.length);
      for (let dm = 0; dm < Um; dm++) Hm += mm[dm];
      return Hm
    }
    const mL = "BABYLON ",
      HL = "DECODE ",
      UL = "BABYLON@ ",
      dL = "BABYLON~ ",
      xL = "BABYLON~@ ",
      AL = "BABYLON+ ";
    const DL = ["1", "2+", "10+", "100+", "1000+"];

    function BL(mm, Hm) {
      return iP(AL + mm + " " + function(mm) {
        return DL[mm >= 1e3 ? 4 : mm >= 100 ? 3 : mm >= 10 ? 2 : mm >= 2 ? 1 : 0]
      }(Hm))
    }
    var PL = Um(34),
      LL = Um(4180),
      FL = Um(44808),
      hL = Um(45122),
      bL = Um(42704);

    function aL(mm, Hm) {
      for (let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Um + Hm.length <= mm.length; Um++) {
        let dm = 0;
        for (; dm < Hm.length && mm[Um + dm] === Hm[dm];) dm++;
        if (dm === Hm.length) return Um
      }
      return -1
    }
    const kL = ["chrome-extension", "extension"],
      RL = ["http", "https", "ws", "wss", "ftp"],
      lL = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      IL = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function NL(mm) {
      const Hm = aL("ABCDEFGHIJKLMNOPQRSTUVWXYZ", mm);
      return -1 === Hm ? mm : "abcdefghijklmnopqrstuvwxyz" [Hm]
    }

    function sL(mm, Hm, Um, dm) {
      for (let xm = 0; xm < dm.length; xm++)
        if (Um - Hm === dm[xm].length && aL(mm, dm[xm], Hm) === Hm) return !0;
      return !1
    }

    function pL(mm, Hm) {
      const Um = aL(mm, "://");
      if (-1 === Um) return mm;
      let dm = "";
      for (let Pm = 0; Pm < Um; Pm++) dm += NL(mm[Pm]);
      const xm = dm + "://";
      let Am = "";
      for (let Pm = Um + 3; Pm < mm.length && (":" !== mm[Pm] || "[" === Am[0]); Pm++) Am += NL(mm[Pm]);
      if ("" === Am) return xm;
      if (function(mm, Hm) {
          for (let Um = aL(mm, Hm); - 1 !== Um; Um = aL(mm, Hm, Um + 1))
            for (let dm = Um + Hm.length; dm < mm.length; dm++) {
              const Hm = mm[dm];
              if ("@" === Hm) return !0;
              if ("/" === Hm || "\n" === Hm || " " === Hm || "?" === Hm || "#" === Hm) break
            }
          return !1
        }(Hm, mm)) return xm + "-";
      const Dm = sL(dm, 0, dm.length, RL);
      if (Dm && "[" === Am[0]) return xm + "ip";
      for (let Pm = 0; Pm < Am.length; Pm++)
        if (!((Bm = Am[Pm]) >= "a" && Bm <= "z" || Bm >= "0" && Bm <= "9" || "." === Bm || "-" === Bm || "_" === Bm)) return xm + "-";
      var Bm;
      return sL(dm, 0, dm.length, kL) ? xm + Am : xm + (Dm ? function(mm) {
        let Hm = mm.length;
        Hm > 0 && "." === mm[Hm - 1] && Hm--;
        let Um = 0,
          dm = -1,
          xm = -1;
        for (let Bm = 0; Bm < Hm; Bm++) "." === mm[Bm] && (xm = dm, dm = Um, Um = Bm + 1);
        let Am = Um < Hm;
        for (let Bm = Um; Bm < Hm; Bm++) Am = Am && mm[Bm] >= "0" && mm[Bm] <= "9";
        if (Am || Hm - Um > 2 && "0" === mm[Um] && "x" === mm[Um + 1]) return "ip";
        if (-1 === dm || sL(mm, Um, Hm, lL)) return "local";
        let Dm = "";
        for (let Bm = Hm - Um === 2 && sL(mm, dm, Um - 1, IL) && -1 !== xm ? xm : dm; Bm < Hm; Bm++) Dm += mm[Bm];
        return Dm
      }(Am) : "-")
    }
    const ML = /[(@\s]([^\s(@]+)$/,
      KL = /:\d/;

    function QL(mm) {
      return "(" === mm || ")" === mm || "@" === mm || "," === mm || " " === mm || "\t" === mm
    }

    function qL(mm, Hm) {
      let Um = Hm;
      for (; Um > 0 && !QL(mm[Um - 1]);) Um--;
      let dm = Hm;
      for (; dm < mm.length && !QL(mm[dm]);) dm++;
      let xm = "";
      for (let Am = Um; Am < dm; Am++) xm += mm[Am];
      return xm
    }
    const cL = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      vL = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      XL = ".user.js";
    const tL = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function jL(mm, Hm) {
      let Um = "";
      for (let dm = Hm.index + Hm[0].length; dm < mm.length; dm++) Um += mm[dm];
      return Um
    }

    function ZL(mm, Hm) {
      return 0 === aL(Hm[0], PL.d) ? function(mm, Hm) {
        if (function(mm, Hm) {
            const Um = "blob:",
              dm = Hm.index - 5;
            let xm = 0;
            for (; dm >= 0 && xm < 5 && mm[dm + xm] === Um[xm];) xm++;
            return 5 === xm
          }(mm, Hm)) return "blob:" + PL.d;
        const Um = (0, QD.m)(QD.ab, tL, [jL(mm, Hm)]);
        return PL.d + (null === Um ? "" : Um[1])
      }(mm, Hm) : pL(Hm[0], mm)
    }

    function CL(mm, Hm) {
      let Um = 0;
      for (; Um < cL.length && cL[Um].origin !== Hm[0];) Um++;
      if (Um === cL.length) return ZL(mm, Hm);
      const dm = (0, QD.m)(QD.ab, vL, [jL(mm, Hm)]),
        xm = null === dm ? "" : function(mm) {
          let Hm = mm.length,
            Um = 0;
          for (; Um < 8 && Hm > 8 && mm[Hm - 8 + Um] === XL[Um];) Um++;
          8 === Um && (Hm -= 8);
          let dm = "",
            xm = !1;
          for (let Am = 0; Am < Hm; Am++) {
            let Hm = mm[Am];
            "+" === Hm ? Hm = " " : "%" === Hm && (Hm = "2" === mm[Am + 1] && "0" === mm[Am + 2] ? " " : "_", Am += 2), -1 !== aL("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", Hm) ? (dm += Hm, xm = !1) : xm || (dm += "_", xm = !0)
          }
          return dm
        }(dm[1]);
      return "" === xm ? Hm[0] : cL[Um].tag + " " + xm
    }

    function nL(mm, Hm, Um) {
      const dm = (0, PL.f)(mm);
      let xm = 0;
      for (; xm < Um && -1 === aL(dm, Hm[xm]);) xm++;
      return Am = oL(dm, xm < Um ? Hm[xm] : null), iP(HL + Am);
      var Am
    }

    function oL(mm, Hm) {
      var Um;
      const dm = /[^\n]+/g,
        xm = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Am = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Dm = null,
        Bm = null,
        Pm = (0, QD.m)(QD.ab, dm, [mm]);
      for (; null !== Pm;) {
        const Um = (0, QD.m)(QD.ab, xm, [Pm[0]]),
          Lm = null === Hm ? -1 : aL(Pm[0], Hm);
        if (-1 !== Lm) {
          if (null !== Um) return CL(Pm[0], Um);
          const mm = qL(Pm[0], Lm),
            Hm = (0, QD.m)(QD.ab, ML, [Pm[0]]),
            dm = null !== (0, QD.m)(QD.ab, KL, [mm]) ? mm : null === Hm ? null : Hm[1],
            xm = null === dm ? null : (0, QD.m)(QD.ab, Am, [dm]);
          if (null !== xm && "" !== xm[1]) return xm[1]
        }
        null !== Um && (null === Dm ? Dm = Um[0] : null === Bm && Um[0] !== Dm && (Bm = ZL(Pm[0], Um))), Pm = (0, QD.m)(QD.ab, dm, [mm])
      }
      return null !== (Um = Bm) && void 0 !== Um ? Um : null === Dm ? "none" : "own"
    }
    const zL = /:(\d+):(\d+)\)?$/;

    function JL(mm, Hm) {
      const Um = (0, QD.m)(QD.ab, zL, [Hm]);
      return null === Um ? mm : mm + ":" + Um[1] + ":" + Um[2]
    }

    function uL(mm) {
      const Hm = /[^\n]+/g,
        Um = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let dm = null,
        xm = "",
        Am = !1,
        Dm = (0, QD.m)(QD.ab, Hm, [mm]);
      for (; null !== Dm;) {
        const Bm = (0, QD.m)(QD.ab, Um, [Dm[0]]),
          Pm = null === Bm ? (0, QD.m)(QD.ab, ML, [Dm[0]]) : null,
          Lm = null !== Pm && null !== (0, QD.m)(QD.ab, KL, [Pm[1]]) && 0 !== aL(Pm[1], "wasm:") ? Pm[1] : null;
        if (null === dm) null !== Bm ? (dm = Bm[2], xm = Bm[4]) : null !== Lm && (dm = "");
        else if (null !== Bm) {
          if (Am = !0, "" !== Bm[1]) return {
            reader: "inline",
            frame: JL("blob", Dm[0])
          };
          if (Bm[2] !== dm) {
            const mm = "moz-extension" === Bm[3] || "safari-web-extension" === Bm[3];
            let Hm = "";
            for (let Um = 0; Um < Bm[5].length && Um < 20; Um++) Hm += Bm[5][Um];
            return {
              reader: mm ? Bm[3] : Bm[2],
              frame: JL("" === Hm ? "-" : Hm, Dm[0])
            }
          }
          if (Bm[4] !== xm) return {
            reader: "inline",
            frame: JL("inline", Dm[0])
          }
        } else if (null !== Lm) {
          const mm = -1 !== aL(Dm[0], "userscript") || -1 !== aL(Dm[0], ".user.js");
          return {
            reader: mm ? "userscript" : "inline",
            frame: JL(mm ? "userscript" : "eval", Dm[0])
          }
        }
        Dm = (0, QD.m)(QD.ab, Hm, [mm])
      }
      const Bm = Am ? "own" : "unknown";
      return {
        reader: Bm,
        frame: Bm
      }
    }

    function TL(mm) {
      return Hm = pL(uL(mm).reader, mm), iP(mL + Hm);
      var Hm
    }

    function eL(mm, Hm) {
      return Um = EL(Hm), dm = uL(mm).frame, iP(UL + Um + " " + dm);
      var Um, dm
    }
    const SL = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function rL(mm) {
      let Hm = "",
        Um = 0,
        dm = 0;
      for (let xm = 0; xm <= mm.length; xm++)
        if (xm === mm.length || "\n" === mm[xm]) {
          let Am = "";
          for (let Hm = dm; Hm < xm; Hm++) Am += mm[Hm];
          if (1 === Um && null !== (0, QD.m)(QD.ab, SL, [Am])) {
            dm = xm + 1;
            continue
          }
          1 === Um ? Um = 2 : 0 === Um && -1 !== aL(Am, "://") && (Um = 1), Hm += Am + "\n", dm = xm + 1
        } return Hm
    }

    function gL(mm) {
      const Hm = rL(mm);
      return Um = pL(uL(Hm).reader, Hm), iP(dL + Um);
      var Um
    }

    function yL(mm, Hm) {
      return Um = EL(Hm), dm = uL(rL(mm)).frame, iP(xL + Um + " " + dm);
      var Um, dm
    }

    function EL(mm) {
      if ("string" !== typeof mm || 0 === mm.length) return "-";
      let Hm = 2166136261;
      const Um = mm.length < 4096 ? mm.length : 4096;
      for (let xm = 0; xm <= Um; xm++) Hm ^= xm === Um ? mm.length : (0, QD.m)(QD.lb, mm, [xm]), Hm = Hm + (Hm << 1) + (Hm << 4) + (Hm << 7) + (Hm << 8) + (Hm << 24) >>> 0;
      let dm = "";
      for (let xm = 28; xm >= 0; xm -= 4) dm += "0123456789abcdef" [Hm >>> xm & 15];
      return dm
    }
    const VL = (mm, Hm) => mm.includes(Hm),
      WL = mm => {
        try {
          return mm()
        } catch {
          return !1
        }
      },
      OL = -1,
      fL = mm => {
        try {
          return mm()
        } catch {
          return OL
        }
      };

    function GL(mm, Hm) {
      return {
        probe: (Um, dm, xm) => {
          try {
            return ((Um, dm, xm) => {
              switch (Um) {
                case Ad.Cc.StackCheck:
                  return Hm.stackCheck() ? 1 : 0;
                case Ad.Cc.ConfirmMesh:
                  return Hm.confirmMesh();
                case Ad.Cc.IndexPassReplaced:
                  return Hm.indexPassReplaced() ? 1 : 0;
                case Ad.Cc.ProductSubChanged:
                  return Hm.productSubChanged() ? 1 : 0;
                case Ad.Cc.RenderStatus:
                  return Hm.qB();
                case Ad.Cc.Held:
                  return Hm.held();
                case Ad.Cc.PlayerKilledSubs:
                  return Hm.playerKilledSubs();
                case Ad.pb: {
                  const Um = Hm.getComplete();
                  return null === Um ? 0 : (0, QD.m)(QD.A, QD.qb, [Um, new QD.b((0, QD.L)(mm()), dm, xm)]).written
                }
                default:
                  return 0
              }
            })(Um, dm, xm)
          } catch {
            return Ad.wc
          }
        }
      }
    }
    class wL {
      constructor(mm) {
        this.write = mm, this.flagsWritten = 0, this.written = (0, QD.r)(null)
      }
      Rb(mm) {
        let {
          flags: Hm,
          values: Um
        } = mm;
        for (let dm = 0; dm < Um.length; dm++) this.value(Um[dm][0], Um[dm][1]);
        this.setFlags(Hm | Ad.o.Ready)
      }
      value(mm, Hm) {
        this.written[mm] !== Hm && this.write(mm, Hm, 0) && (this.written[mm] = Hm)
      }
      setFlags(mm) {
        const Hm = mm & ~this.flagsWritten;
        0 !== Hm && this.write(Ad.t.Flags, Hm, Hm) && (this.flagsWritten |= Hm)
      }
      originStackHit() {
        return this.write(Ad.t.Flags, Ad.o.OriginStackHit, Ad.o.OriginStackHit)
      }
    }
    const YL = {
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
      iL = 1e3;
    let mF;
    const HF = ["length", 0, 1, void 0, 2, 7, 6, 109, 212, "h", 194, "a", 126, null, 3, "u", "cw==", 152, 148, "c", 25, 84, 5, 134, 1e5, 131, 240, 62, "b", 8, 16, 4, "F7j14D", 512, "012345", 145, 15, 11, 35, 10, 1023, 63, 128, 12, 90, 216, 255, 246, 32, 210, 24, 18, 19, 64, 118, 72, 65535, "f", 33554432, 67108864, !1, "string", "stack", "name", !0, "_", 28, 237, 60, 96, 247, "d", "e", 95, "g", 103, 112, 218, 220, "O", 55296, 56319, 56320, 65536, 153, 140, 57343, 31, 192, 224, 124, 102, 14, "Invalid byte index", 23, "Invalid continuation byte", "r", 88, "abc", 232, 909522486, 1549556828, 256, "6789AB", "CDEF", "6789ab", "cdef", 50, 225, 163, 127, 2047, 2097151, 133, 160, 13, 22, 17, 34, 39, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 120, 156, "functi", "on", "m", "protot", "ype", "decode", "replac", "ed", "code", "I=", "p", "eTR5bm", "o", "3m", "s", "t", "G", "J", "Td", "chEven", "dispat", "w", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "q", "l", "pb", "None", 151, "En", "tOverw", "ritten", "plete"];

    function UF(...mm) {
      if (mm[HF[0]] = HF[14], mm[HF[1]] === HF[32]) return mm[HF[2]] + mm[HF[4]]
    }

    function dF() {}

    function xF() {
      xF = function() {}
    }
    mF = function(mm) {
      let Hm = arguments[HF[0]] > HF[2] && arguments[HF[2]] !== HF[3] ? arguments[HF[2]] : () => ("sdDjQL" + HF[28] in dF && function(...mm) {
          xF(mm[HF[0]] = HF[1], mm[-HF[12]] = function(...mm) {
            for (xF(mm[HF[0]] = HF[2], mm[HF[11]] = HF[1], mm[HF[4]] = {}, mm[HF[7]] = HF[1], mm[HF[8]] = HF[1], mm[HF[10]] = HF[1], mm[HF[6]] = mm[HF[1]].length), mm[HF[5]] = HF[1]; mm[HF[5]] < mm[HF[6]]; mm[HF[5]]++) {
              for (xF(mm[HF[4]] = {}, mm[HF[7]] = HF[1], mm[HF[8]] = HF[2]), mm[HF[9]] = mm[HF[5]] + HF[2]; mm[HF[9]] < mm[HF[6]]; mm[HF[9]]++) mm[HF[1]][mm[HF[5]]].x !== mm[HF[1]][mm[HF[9]]].x || mm[HF[1]][mm[HF[5]]].y !== mm[HF[1]][mm[HF[9]]].y ? (mm[HF[1]][mm[HF[5]]].y === mm[HF[1]][mm[HF[9]]].y ? mm[HF[10]] = Number.MAX_SAFE_INTEGER : mm[HF[10]] = (mm[HF[1]][mm[HF[5]]].x - mm[HF[1]][mm[HF[9]]].x) / (mm[HF[1]][mm[HF[5]]].y - mm[HF[1]][mm[HF[9]]].y), mm[HF[4]][mm[HF[10]]] || (mm[HF[4]][mm[HF[10]]] = HF[1]), xF(mm[HF[4]][mm[HF[10]]]++, mm[HF[7]] = Math.max(mm[HF[7]], mm[HF[4]][mm[HF[10]]]))) : mm[HF[8]]++;
              xF(mm[HF[7]] += mm[HF[8]], mm[HF[11]] = Math.max(mm[HF[11]], mm[HF[7]]))
            }
            return mm[HF[11]]
          }, console.log(mm[-HF[12]]))
        }(), HF[13]),
        Um = arguments[HF[0]] > HF[4] && arguments[HF[4]] !== HF[3] ? arguments[HF[4]] : HF[13],
        dm = arguments[HF[0]] > HF[14] && arguments[HF[14]] !== HF[3] ? arguments[HF[14]] : "";
      const xm = window,
        Am = (0, QD[HF[15]])("RXJyb3" + HF[206]),
        Dm = (0, QD[HF[15]])("c3RhY2s="),
        Bm = QD[HF[207]],
        Lm = (0, QD[HF[15]])("c3RhY2tUcmFjZUxpbWl0"),
        Fm = (0, QD[HF[15]])("bmF0aXZl"),
        hm = [(0, QD[HF[15]])("bWFpbi5qcw=="), (0, QD[HF[15]])("aW5kZXguanM="), (0, QD[HF[15]])("dXNlcnNjcmlwdA=="), (0, QD[HF[15]])("Y29udGVudC5q" + HF[16]), (0, QD[HF[15]])("b3B0aW9ucy5q" + HF[16]), (0, QD[HF[15]])("cG9wdXAuanM="), (0, QD[HF[15]])("LnVzZXIuanM="), (0, QD[HF[15]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        bm = function(mm) {
          "zKHORzI" in dF && function(...mm) {
            xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
              for (xF(mm[HF[0]] = HF[2], mm[HF[23]] = HF[1], mm[HF[18]] = {}, mm[HF[19]] = HF[1], mm[HF[20]] = HF[1], mm[HF[22]] = HF[1], mm[-HF[17]] = mm[HF[1]].length), mm[HF[5]] = HF[1]; mm[HF[5]] < mm[-HF[17]]; mm[HF[5]]++) {
                for (xF(mm[HF[18]] = {}, mm[HF[19]] = HF[1], mm[HF[20]] = HF[2]), mm[HF[21]] = mm[HF[5]] + HF[2]; mm[HF[21]] < mm[-HF[17]]; mm[HF[21]]++) mm[HF[1]][mm[HF[5]]].x !== mm[HF[1]][mm[HF[21]]].x || mm[HF[1]][mm[HF[5]]].y !== mm[HF[1]][mm[HF[21]]].y ? (mm[HF[1]][mm[HF[5]]].y === mm[HF[1]][mm[HF[21]]].y ? mm[HF[22]] = Number.MAX_SAFE_INTEGER : mm[HF[22]] = (mm[HF[1]][mm[HF[5]]].x - mm[HF[1]][mm[HF[21]]].x) / (mm[HF[1]][mm[HF[5]]].y - mm[HF[1]][mm[HF[21]]].y), mm[HF[18]][mm[HF[22]]] || (mm[HF[18]][mm[HF[22]]] = HF[1]), xF(mm[HF[18]][mm[HF[22]]]++, mm[HF[19]] = Math.max(mm[HF[19]], mm[HF[18]][mm[HF[22]]]))) : mm[HF[20]]++;
                xF(mm[HF[19]] += mm[HF[20]], mm[HF[23]] = Math.max(mm[HF[23]], mm[HF[19]]))
              }
              return mm[HF[23]]
            }, console.log(mm[HF[11]]))
          }();
          let Hm = arguments[HF[0]] > HF[2] && arguments[HF[2]] !== HF[3] ? arguments[HF[2]] : HF[60];
          const Um = xm[Am],
            dm = Um;
          try {
            dm[Lm] < HF[24] && (dm[Lm] = HF[24])
          } catch {
            function Rm(...mm) {
              xF(mm[HF[0]] = HF[1], mm[-HF[27]] = function(...mm) {
                for (xF(mm[HF[0]] = HF[2], mm[-HF[25]] = mm[HF[1]].length, mm[-HF[26]] = [], mm[HF[14]] = HF[1], mm[-HF[18]] = HF[1], mm[HF[1]].sort(((mm, Hm) => mm - Hm))), mm[HF[22]] = HF[1]; mm[HF[22]] < mm[-HF[25]]; mm[HF[22]]++)
                  if (!(mm[HF[22]] > HF[1] && mm[HF[1]][mm[HF[22]]] === mm[HF[1]][mm[HF[22]] - HF[2]]))
                    for (xF(mm[HF[14]] = mm[HF[22]] + HF[2], mm[-HF[18]] = mm[-HF[25]] - HF[2]); mm[HF[14]] < mm[-HF[18]];)
                      if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[14]]] + mm[HF[1]][mm[-HF[18]]] < HF[1]) mm[HF[14]]++;
                      else if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[14]]] + mm[HF[1]][mm[-HF[18]]] > HF[1]) mm[-HF[18]]--;
                else {
                  for (mm[-HF[26]].push([mm[HF[1]][mm[HF[22]]], mm[HF[1]][mm[HF[14]]], mm[HF[1]][mm[-HF[18]]]]); mm[HF[14]] < mm[-HF[18]] && mm[HF[1]][mm[HF[14]]] === mm[HF[1]][mm[HF[14]] + HF[2]];) mm[HF[14]]++;
                  for (; mm[HF[14]] < mm[-HF[18]] && mm[HF[1]][mm[-HF[18]]] === mm[HF[1]][mm[-HF[18]] - HF[2]];) mm[-HF[18]]--;
                  xF(mm[HF[14]]++, mm[-HF[18]]--)
                }
                return mm[-HF[26]]
              }, console.log(mm[-HF[27]]))
            }
            return "qb6ycu" + HF[209] in dF && Rm(), HF[13]
          }
          const Pm = !Hm && (0, QD.T)(Um);
          let Fm, bm = "string" === typeof(am = (new Um)[Dm]) ? am : `${am}`;
          var am;
          if (!Pm) {
            const lm = {},
              Im = dm[Bm];
            typeof Im === HF[197] + HF[198] && (0, QD[HF[199]])(Im, Um, [lm]), Fm = lm[Dm]
          }
          if (Hm && (bm = (0, PL[HF[57]])(bm), typeof Fm === HF[61])) {
            function Nm(...mm) {
              xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
                function Um(mm, Hm) {
                  return Dm(xm(Bm(mm), Bm(Hm)))
                }

                function dm(...mm) {
                  return mm[HF[0]] = HF[14],
                    function(...mm) {
                      var Hm, Um, dm, xm;
                      for (xF(mm[HF[0]] = HF[4], mm[HF[11]] = mm[HF[2]].length, mm[HF[14]] = Array()), mm[HF[31]] = Array(Math.ceil(mm[HF[1]].length / HF[4])), Hm = HF[1]; Hm < mm[HF[31]].length; Hm++) mm[HF[31]][Hm] = mm[HF[1]].charCodeAt(Hm * HF[4]) << HF[29] | mm[HF[1]].charCodeAt(Hm * HF[4] + HF[2]);
                      for (; mm[HF[31]].length > HF[1];) {
                        for (xF(xm = Array(), dm = HF[1]), Hm = HF[1]; Hm < mm[HF[31]].length; Hm++) xF(dm = (dm << HF[30]) + mm[HF[31]][Hm], Um = Math.floor(dm / mm[HF[11]]), dm -= Um * mm[HF[11]]), (xm.length > HF[1] || Um > HF[1]) && (xm[xm.length] = Um);
                        xF(mm[HF[14]][mm[HF[14]].length] = dm, mm[HF[31]] = xm)
                      }
                      for (mm[HF[22]] = "", Hm = mm[HF[14]].length - HF[2]; Hm >= HF[1]; Hm--) mm[HF[22]] += mm[HF[2]].charAt(mm[HF[14]][Hm]);
                      for (mm[HF[39]] = Math.ceil(mm[HF[1]].length * HF[29] / (Math.log(mm[HF[2]].length) / Math.log(HF[4]))), Hm = mm[HF[22]].length; Hm < mm[HF[39]]; Hm++) mm[HF[22]] = mm[HF[2]][HF[1]] + mm[HF[22]];
                      return mm[HF[22]]
                    }(xm(Bm(mm[HF[1]]), Bm(mm[HF[2]])), mm[HF[4]])
                }

                function xm(...mm) {
                  xF(mm[HF[0]] = HF[4], mm[HF[4]] = Pm(mm[HF[1]])), mm[HF[4]].length > HF[30] && (mm[HF[4]] = Nm(mm[HF[4]], mm[HF[1]].length * HF[29]));
                  var Hm = Array(HF[30]),
                    Um = Array(HF[30]);
                  for (mm[HF[14]] = HF[1]; mm[HF[14]] < HF[30]; mm[HF[14]]++) xF(Hm[mm[HF[14]]] = mm[HF[4]][mm[HF[14]]] ^ HF[100], Um[mm[HF[14]]] = mm[HF[4]][mm[HF[14]]] ^ HF[101]);
                  return mm[HF[31]] = Nm(Hm.concat(Pm(mm[HF[2]])), HF[33] + mm[HF[2]].length * HF[29]), Lm(Nm(Um.concat(mm[HF[31]]), UF(HF[32], HF[33], HF[102])))
                }

                function Am(...Um) {
                  Um[HF[0]] = HF[2];
                  try {
                    mm[HF[11]]
                  } catch (Hm) {
                    mm[HF[11]] = HF[1]
                  }
                  for (xF(Um[HF[11]] = mm[HF[11]] ? HF[34] + HF[103] + HF[104] : HF[34] + HF[105] + HF[106], Um[HF[4]] = "", Um[HF[19]] = HF[3]), Um[-HF[35]] = HF[1]; Um[-HF[35]] < Um[HF[1]].length; Um[-HF[35]]++) xF(Um[HF[19]] = Um[HF[1]].charCodeAt(Um[-HF[35]]), Um[HF[4]] += Um[HF[11]].charAt(Um[HF[19]] >>> HF[31] & HF[36]) + Um[HF[11]].charAt(Um[HF[19]] & HF[36]));
                  return Um[HF[4]]
                }

                function Dm(...Um) {
                  Um[HF[0]] = HF[2];
                  try {
                    mm[HF[28]]
                  } catch (Hm) {
                    mm[HF[28]] = ""
                  }
                  for (xF(Um[-HF[38]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Um[HF[28]] = "", Um[HF[19]] = Um[HF[1]].length), Um[HF[31]] = HF[1]; Um[HF[31]] < Um[HF[19]]; Um[HF[31]] += HF[14])
                    for (Um[HF[4]] = Um[HF[1]].charCodeAt(Um[HF[31]]) << HF[30] | (Um[HF[31]] + HF[2] < Um[HF[19]] ? Um[HF[1]].charCodeAt(Um[HF[31]] + HF[2]) << HF[29] : HF[1]) | (Um[HF[31]] + HF[4] < Um[HF[19]] ? Um[HF[1]].charCodeAt(Um[HF[31]] + HF[4]) : HF[1]), Um[HF[37]] = HF[1]; Um[HF[37]] < HF[31]; Um[HF[37]]++) Um[HF[31]] * HF[29] + Um[HF[37]] * HF[6] > Um[HF[1]].length * HF[29] ? Um[HF[28]] += mm[HF[28]] : Um[HF[28]] += Um[-HF[38]].charAt(Um[HF[4]] >>> HF[6] * (HF[14] - Um[HF[37]]) & HF[41]);
                  return Um[HF[28]]
                }

                function Bm(...mm) {
                  var Hm, Um;
                  for (xF(mm[HF[0]] = HF[2], mm[HF[2]] = "", mm[HF[28]] = -HF[2]); ++mm[HF[28]] < mm[HF[1]].length;) xF(Hm = mm[HF[1]].charCodeAt(mm[HF[28]]), Um = mm[HF[28]] + HF[2] < mm[HF[1]].length ? mm[HF[1]].charCodeAt(mm[HF[28]] + HF[2]) : HF[1]), HF[80] <= Hm && Hm <= HF[81] && HF[82] <= Um && Um <= HF[86] && xF(Hm = HF[83] + ((Hm & HF[40]) << HF[39]) + (Um & HF[40]), mm[HF[28]]++), Hm <= HF[110] ? mm[HF[2]] += String.fromCharCode(Hm) : Hm <= HF[111] ? mm[HF[2]] += String.fromCharCode(HF[88] | Hm >>> HF[6] & HF[87], HF[42] | Hm & HF[41]) : Hm <= HF[56] ? mm[HF[2]] += String.fromCharCode(HF[89] | Hm >>> HF[43] & HF[36], HF[42] | Hm >>> HF[6] & HF[41], HF[42] | Hm & HF[41]) : Hm <= HF[112] && (mm[HF[2]] += String.fromCharCode(HF[26] | Hm >>> HF[51] & HF[5], HF[42] | Hm >>> HF[43] & HF[41], HF[42] | Hm >>> HF[6] & HF[41], HF[42] | Hm & HF[41]));
                  return mm[HF[2]]
                }

                function Pm(mm) {
                  var Hm, Um = Array(mm.length >> HF[4]);
                  for (Hm = HF[1]; Hm < Um.length; Hm++) Um[Hm] = HF[1];
                  for (Hm = HF[1]; Hm < mm.length * HF[29]; Hm += HF[29]) Um[Hm >> HF[22]] |= (mm.charCodeAt(Hm / HF[29]) & HF[46]) << HF[50] - Hm % HF[48];
                  return Um
                }

                function Lm(...mm) {
                  for (xF(mm[HF[0]] = HF[2], mm[HF[49]] = ""), mm[HF[28]] = HF[1]; mm[HF[28]] < mm[HF[1]].length * HF[48]; mm[HF[28]] += HF[29]) mm[HF[49]] += String.fromCharCode(mm[HF[1]][mm[HF[28]] >> HF[22]] >>> HF[50] - mm[HF[28]] % HF[48] & HF[46]);
                  return mm[HF[49]]
                }

                function Fm(...mm) {
                  return mm[HF[0]] = HF[4], mm[HF[1]] >>> mm[HF[2]] | mm[HF[1]] << HF[48] - mm[HF[2]]
                }

                function hm(...mm) {
                  return mm[HF[0]] = HF[4], mm[HF[1]] >>> mm[HF[2]]
                }

                function bm(...mm) {
                  return mm[HF[0]] = HF[14], mm[HF[1]] & mm[HF[2]] ^ ~mm[HF[1]] & mm[HF[4]]
                }

                function am(...mm) {
                  return mm[HF[0]] = HF[14], mm[HF[1]] & mm[HF[2]] ^ mm[HF[1]] & mm[HF[4]] ^ mm[HF[2]] & mm[HF[4]]
                }

                function km(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[4]) ^ Fm(mm[HF[1]], HF[115]) ^ Fm(mm[HF[1]], HF[116])
                }

                function Rm(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[6]) ^ Fm(mm[HF[1]], HF[37]) ^ Fm(mm[HF[1]], HF[20])
                }

                function lm(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[5]) ^ Fm(mm[HF[1]], HF[51]) ^ hm(mm[HF[1]], HF[14])
                }

                function Im(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[117]) ^ Fm(mm[HF[1]], HF[52]) ^ hm(mm[HF[1]], HF[39])
                }

                function Nm(...Hm) {
                  var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, Nm, pm;
                  for (xF(Hm[HF[0]] = HF[4], Hm[HF[4]] = new Array(HF[186], -HF[187], HF[188], -HF[189], HF[190], -HF[191], HF[192], HF[193]), Hm[HF[54]] = new Array(HF[53])), xF(Hm[HF[1]][Hm[HF[2]] >> HF[22]] |= HF[42] << HF[50] - Hm[HF[2]] % HF[48], Hm[HF[1]][(Hm[HF[2]] + HF[53] >> HF[194] << HF[31]) + HF[36]] = Hm[HF[2]]), Fm = HF[1]; Fm < Hm[HF[1]].length; Fm += HF[30]) {
                    for (xF(Um = Hm[HF[4]][HF[1]], dm = Hm[HF[4]][HF[2]], xm = Hm[HF[4]][HF[4]], Am = Hm[HF[4]][HF[14]], Dm = Hm[HF[4]][HF[31]], Bm = Hm[HF[4]][HF[22]], Pm = Hm[HF[4]][HF[6]], Lm = Hm[HF[4]][HF[5]]), hm = HF[1]; hm < HF[53]; hm++) xF(Hm[HF[54]][hm] = hm < HF[30] ? Hm[HF[1]][hm + Fm] : sm(sm(sm(Im(Hm[HF[54]][hm - HF[4]]), Hm[HF[54]][hm - HF[5]]), lm(Hm[HF[54]][hm - HF[36]])), Hm[HF[54]][hm - HF[30]]), Nm = sm(sm(sm(sm(Lm, Rm(Dm)), bm(Dm, Bm, Pm)), mm[HF[55]][hm]), Hm[HF[54]][hm]), pm = sm(km(Um), am(Um, dm, xm)), Lm = Pm, Pm = Bm, Bm = Dm, Dm = sm(Am, Nm), Am = xm, xm = dm, dm = Um, Um = sm(Nm, pm));
                    xF(Hm[HF[4]][HF[1]] = sm(Um, Hm[HF[4]][HF[1]]), Hm[HF[4]][HF[2]] = sm(dm, Hm[HF[4]][HF[2]]), Hm[HF[4]][HF[4]] = sm(xm, Hm[HF[4]][HF[4]]), Hm[HF[4]][HF[14]] = sm(Am, Hm[HF[4]][HF[14]]), Hm[HF[4]][HF[31]] = sm(Dm, Hm[HF[4]][HF[31]]), Hm[HF[4]][HF[22]] = sm(Bm, Hm[HF[4]][HF[22]]), Hm[HF[4]][HF[6]] = sm(Pm, Hm[HF[4]][HF[6]]), Hm[HF[4]][HF[5]] = sm(Lm, Hm[HF[4]][HF[5]]))
                  }
                  return Hm[HF[4]]
                }

                function sm(mm, Hm) {
                  var Um = (mm & HF[56]) + (Hm & HF[56]);
                  return (mm >> HF[30]) + (Hm >> HF[30]) + (Um >> HF[30]) << HF[30] | Um & HF[56]
                }
                return xF(mm[HF[0]] = HF[1], mm[HF[11]] = HF[1], mm[HF[28]] = ""), mm[HF[55]] = new Array(HF[122], HF[123], -HF[124], -HF[125], HF[126], HF[127], -HF[128], -HF[129], -HF[130], HF[131], HF[132], HF[133], HF[134], -HF[135], -HF[136], -HF[137], -HF[138], -HF[139], HF[140], HF[141], HF[142], HF[143], HF[144], HF[145], -HF[146], -HF[147], -HF[148], -HF[149], -HF[150], -HF[151], HF[152], HF[153], HF[154], HF[155], HF[156], HF[157], HF[158], HF[159], -HF[160], -HF[161], -HF[162], -HF[163], -HF[164], -HF[165], -HF[166], -HF[167], -HF[168], HF[169], HF[170], HF[171], HF[172], HF[173], HF[174], HF[175], HF[176], HF[177], HF[178], HF[179], -HF[180], -HF[181], -HF[182], -HF[183], -HF[184], -HF[185]), {
                  hex: function(...mm) {
                    return mm[HF[0]] = HF[2], Am(function(...mm) {
                      return mm[HF[0]] = HF[2], Lm(Nm(Pm(mm[HF[1]]), mm[HF[1]].length * HF[29]))
                    }(Bm(mm[HF[1]])))
                  },
                  b64: Um,
                  any: dm,
                  hex_hmac: function(...mm) {
                    return mm[HF[0]] = HF[4], Am(xm(Bm(mm[HF[1]]), Bm(mm[HF[2]])))
                  },
                  b64_hmac: Um,
                  any_hmac: dm
                }
              }(), console.log(mm[HF[11]]))
            }
            "nyMthL" in dF && Nm(), Fm = (0, PL[HF[57]])(Fm)
          }
          const km = mm ? hm[HF[0]] : hm[HF[0]] - HF[2];
          for (let sm = HF[1]; sm < km; sm++) {
            function pm() {
              function mm(...mm) {
                return mm[HF[0]] = HF[2], mm[HF[1]][HF[2]] * HF[59] + (mm[HF[1]][HF[1]] < HF[1] ? HF[58] | mm[HF[1]][HF[1]] : mm[HF[1]][HF[1]])
              }

              function Hm(...mm) {
                switch (mm[HF[0]] = HF[2], ((mm[HF[1]] & HF[58]) !== HF[1]) * HF[2] + (mm[HF[1]] < HF[1]) * HF[4]) {
                  case HF[1]:
                    return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])];
                  case HF[2]:
                    return [mm[HF[1]] % HF[58] - HF[58], Math.trunc(mm[HF[1]] / HF[59]) + HF[2]];
                  case HF[4]:
                    return [((mm[HF[1]] + HF[58]) % HF[58] + HF[58]) % HF[58], Math.round(mm[HF[1]] / HF[59])];
                  case HF[14]:
                    return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])]
                }
              }
              let Um = mm([HF[4], HF[31]]),
                dm = mm([HF[2], HF[4]]),
                xm = Um + dm,
                Am = xm - dm,
                Dm = Am * HF[4],
                Bm = Dm / HF[4];
              xF(console.log(Hm(xm)), console.log(Hm(Am)), console.log(Hm(Dm)), console.log(Hm(Bm)))
            }
            if ("J_dpha" in dF && pm(), VL(bm, hm[sm])) {
              function Mm(...mm) {
                mm[HF[0]] = HF[1]
              }
              return "Y7JwUr" in dF && Mm(), {
                [HF[62]]: bm,
                [HF[63]]: hm[sm]
              }
            }
            if (typeof Fm === HF[61] && VL(Fm, hm[sm])) return {
              [HF[62]]: Fm,
              [HF[63]]: hm[sm]
            }
          }
          return HF[13]
        },
        am = function(mm) {
          return "He2CSi" in dF && function(...mm) {
            function Hm(...mm) {
              mm[HF[0]] = HF[2];
              const Hm = {};
              for (let Um of mm[HF[1]].replace(/[^w]/g, "").toLowerCase()) Hm[Um] = Hm[Um] + HF[2] || HF[2];
              return Hm
            }

            function Um(...mm) {
              mm[HF[0]] = HF[4];
              const Hm = buildCharMap(mm[HF[1]]),
                Um = buildCharMap(mm[HF[2]]);
              for (let dm in Hm)
                if (Hm[dm] !== Um[dm]) return HF[60];
              return Object.keys(Hm).length !== Object.keys(Um).length ? HF[60] : HF[64]
            }

            function dm(...mm) {
              mm[HF[0]] = HF[2];
              return xm(mm[HF[1]]) !== 1 / 0
            }

            function xm(...mm) {
              if (mm[HF[0]] = HF[2], !mm[HF[1]]) return -HF[2];
              const Hm = xm(mm[HF[1]].left),
                Um = xm(mm[HF[1]].right),
                dm = Math.abs(Hm - Um);
              if (Hm === 1 / 0 || Um === 1 / 0 || dm > HF[2]) return 1 / 0;
              return Math.max(Hm, Um) + HF[2]
            }
            mm[HF[0]] = HF[1], window["__GLOBAL__HELPERS_" + HF[65]] = {
              buildCharacterMap: Hm,
              isAnagrams: Um,
              isBalanced: dm,
              getHeightBalanced: xm
            }
          }(), bm(mm, arguments[HF[0]] > HF[2] && arguments[HF[2]] !== HF[3] ? arguments[HF[2]] : HF[60]) !== HF[13]
        };
      let km = HF[13],
        Rm = HF[13],
        lm = HF[13],
        Im = HF[13],
        Nm = HF[13],
        sm = HF[13];
      const pm = (...mm) => {
        mm[HF[0]] = HF[2];
        try {
          return mm[HF[1]]()
        } catch {
          return HF[64]
        }
      };
      let Mm = HF[60];
      const Km = () => {
          if ("a1Jkri" + HF[65] in dF && function(...mm) {
              xF(mm[HF[0]] = HF[1], mm[-HF[66]] = function(...Hm) {
                return xF(Hm[HF[0]] = HF[4], Hm[HF[4]] = [], Hm[-HF[39]] = Hm[HF[1]].length, Hm[HF[1]].sort(((mm, Hm) => mm - Hm)), mm[HF[2]](Hm[HF[4]], [], HF[1], Hm[-HF[39]], Hm[HF[1]], Hm[HF[2]])), Hm[HF[4]]
              }, mm[HF[2]] = function(...Hm) {
                if (xF(Hm[HF[0]] = HF[6], Hm[-HF[67]] = HF[13]), !(Hm[HF[22]] < HF[1])) {
                  if (Hm[HF[22]] === HF[1]) return Hm[HF[1]].push(Hm[HF[2]]);
                  for (Hm[-HF[25]] = Hm[HF[4]]; Hm[-HF[25]] < Hm[HF[14]] && !(Hm[HF[31]][Hm[-HF[25]]] > Hm[HF[22]]); Hm[-HF[25]]++) Hm[-HF[25]] > Hm[HF[4]] && Hm[HF[31]][Hm[-HF[25]]] === Hm[HF[31]][Hm[-HF[25]] - HF[2]] || xF(Hm[-HF[67]] = Array.from(Hm[HF[2]]), Hm[-HF[67]].push(Hm[HF[31]][Hm[-HF[25]]]), mm[HF[2]](Hm[HF[1]], Hm[-HF[67]], Hm[-HF[25]] + HF[2], Hm[HF[14]], Hm[HF[31]], Hm[HF[22]] - Hm[HF[31]][Hm[-HF[25]]]))
                }
              }, console.log(mm[-HF[66]]))
            }(), !Mm && (0, QD[HF[218]])()) {
            function mm(...mm) {
              mm[HF[0]] = HF[1]
            }
            "mKvjFT" + HF[79] in dF && mm(), Mm = HF[64]
          }
        },
        Qm = (...mm) => {
          mm[HF[0]] = HF[2];
          try {
            function Hm(...mm) {
              function Hm(mm) {
                return mm[HF[2]] * HF[59] + (mm[HF[1]] < HF[1] ? HF[58] | mm[HF[1]] : mm[HF[1]])
              }

              function Um(...mm) {
                switch (mm[HF[0]] = HF[2], ((mm[HF[1]] & HF[58]) !== HF[1]) * HF[2] + (mm[HF[1]] < HF[1]) * HF[4]) {
                  case HF[1]:
                    return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])];
                  case HF[2]:
                    return [mm[HF[1]] % HF[58] - HF[58], Math.trunc(mm[HF[1]] / HF[59]) + HF[2]];
                  case HF[4]:
                    return [((mm[HF[1]] + HF[58]) % HF[58] + HF[58]) % HF[58], Math.round(mm[HF[1]] / HF[59])];
                  case HF[14]:
                    return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])]
                }
              }
              mm[HF[0]] = HF[1], xF(mm[-HF[70]] = Hm([HF[4], HF[31]]), mm[HF[28]] = Hm([HF[2], HF[4]]), mm[HF[4]] = mm[-HF[70]] + mm[HF[28]], mm[HF[71]] = mm[HF[4]] - mm[HF[28]], mm[HF[72]] = mm[HF[71]] * HF[4], mm[HF[73]] = mm[HF[72]] / HF[4], console.log(Um(mm[HF[4]])), console.log(Um(mm[HF[71]])), console.log(Um(mm[HF[72]])), console.log(Um(mm[HF[73]])))
            }
            return "T2R93MZ" in dF && Hm(), mm[HF[1]]()
          } catch {
            function Um(...mm) {
              xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
                for (xF(mm[HF[0]] = HF[2], mm[-HF[78]] = HF[1], mm[HF[76]] = {}, mm[HF[19]] = HF[1], mm[-HF[77]] = HF[1], mm[HF[72]] = HF[1], mm[-HF[75]] = mm[HF[1]].length), mm[HF[74]] = HF[1]; mm[HF[74]] < mm[-HF[75]]; mm[HF[74]]++) {
                  for (xF(mm[HF[76]] = {}, mm[HF[19]] = HF[1], mm[-HF[77]] = HF[2]), mm[HF[9]] = mm[HF[74]] + HF[2]; mm[HF[9]] < mm[-HF[75]]; mm[HF[9]]++) mm[HF[1]][mm[HF[74]]].x !== mm[HF[1]][mm[HF[9]]].x || mm[HF[1]][mm[HF[74]]].y !== mm[HF[1]][mm[HF[9]]].y ? (mm[HF[1]][mm[HF[74]]].y === mm[HF[1]][mm[HF[9]]].y ? mm[HF[72]] = Number.MAX_SAFE_INTEGER : mm[HF[72]] = (mm[HF[1]][mm[HF[74]]].x - mm[HF[1]][mm[HF[9]]].x) / (mm[HF[1]][mm[HF[74]]].y - mm[HF[1]][mm[HF[9]]].y), mm[HF[76]][mm[HF[72]]] || (mm[HF[76]][mm[HF[72]]] = HF[1]), xF(mm[HF[76]][mm[HF[72]]]++, mm[HF[19]] = Math.max(mm[HF[19]], mm[HF[76]][mm[HF[72]]]))) : mm[-HF[77]]++;
                  xF(mm[HF[19]] += mm[-HF[77]], mm[-HF[78]] = Math.max(mm[-HF[78]], mm[HF[19]]))
                }
                return mm[-HF[78]]
              }, console.log(mm[HF[11]]))
            }
            return "mx_7eT" in dF && Um(), HF[3]
          }
        },
        qm = (...mm) => {
          mm[HF[0]] = HF[2], "j4U4f3" + HF[79] in dF && function() {
            ! function(...mm) {
              function Hm(mm) {
                var Hm, Um, dm, xm, Am = [];
                for (xF(Hm = HF[1], Um = mm.length, dm = void 0, xm = void 0); Hm < Um;) xF(dm = mm.charCodeAt(Hm++), dm >= HF[80] && dm <= HF[81] && Hm < Um ? (64512 & (xm = mm.charCodeAt(Hm++))) == HF[82] ? Am.push(((dm & HF[40]) << HF[39]) + (xm & HF[40]) + HF[83]) : (Am.push(dm), Hm--) : Am.push(dm));
                return Am
              }

              function Um(...Hm) {
                for (xF(Hm[HF[0]] = HF[2], Hm[HF[2]] = Hm[HF[1]].length, Hm[HF[4]] = -HF[2], Hm[HF[84]] = HF[3], Hm[-HF[85]] = ""); ++Hm[HF[4]] < Hm[HF[2]];) Hm[HF[84]] = Hm[HF[1]][Hm[HF[4]]], Hm[HF[84]] > HF[56] && xF(Hm[HF[84]] -= HF[83], Hm[-HF[85]] += mm[HF[11]](Hm[HF[84]] >>> HF[39] & HF[40] | HF[80]), Hm[HF[84]] = HF[82] | Hm[HF[84]] & HF[40]), Hm[-HF[85]] += mm[HF[11]](Hm[HF[84]]);
                return Hm[-HF[85]]
              }

              function dm(...mm) {
                if (mm[HF[0]] = HF[2], mm[HF[1]] >= HF[80] && mm[HF[1]] <= HF[86]) throw Error("Lone surrogate U+" + mm[HF[1]].toString(HF[30]).toUpperCase() + " is not a scalar value")
              }

              function xm(...Hm) {
                return Hm[HF[0]] = HF[4], mm[HF[11]](Hm[HF[1]] >> Hm[HF[2]] & HF[41] | HF[42])
              }

              function Am(...Hm) {
                return Hm[HF[0]] = HF[2], (4294967168 & Hm[HF[1]]) == HF[1] ? mm[HF[11]](Hm[HF[1]]) : (Hm[HF[11]] = "", (4294965248 & Hm[HF[1]]) == HF[1] ? Hm[HF[11]] = mm[HF[11]](Hm[HF[1]] >> HF[6] & HF[87] | HF[88]) : (4294901760 & Hm[HF[1]]) == HF[1] ? xF(dm(Hm[HF[1]]), Hm[HF[11]] = mm[HF[11]](Hm[HF[1]] >> HF[43] & HF[36] | HF[89]), Hm[HF[11]] += xm(Hm[HF[1]], HF[6])) : (4292870144 & Hm[HF[1]]) == HF[1] && xF(Hm[HF[11]] = mm[HF[11]](Hm[HF[1]] >> HF[51] & HF[5] | HF[26]), Hm[HF[11]] += xm(Hm[HF[1]], HF[43]), Hm[HF[11]] += xm(Hm[HF[1]], HF[6])), Hm[HF[11]] += mm[HF[11]](Hm[HF[1]] & HF[41] | HF[42]), Hm[HF[11]])
              }

              function Dm(...mm) {
                for (xF(mm[HF[0]] = HF[2], mm[HF[11]] = Hm(mm[HF[1]]), mm[HF[28]] = mm[HF[11]].length, mm[HF[90]] = -HF[2], mm[HF[71]] = HF[3], mm[HF[91]] = ""); ++mm[HF[90]] < mm[HF[28]];) xF(mm[HF[71]] = mm[HF[11]][mm[HF[90]]], mm[HF[91]] += Am(mm[HF[71]]));
                return mm[HF[91]]
              }

              function Bm() {
                var Hm;
                if (mm[HF[73]] >= mm[-HF[69]]) throw Error(HF[93]);
                if (xF(Hm = mm[HF[31]][mm[HF[73]]] & HF[46], mm[HF[73]]++), (Hm & HF[88]) == HF[42]) return Hm & HF[41];
                throw Error(HF[95])
              }

              function Pm(...Hm) {
                if (xF(Hm[HF[0]] = HF[1], Hm[-HF[94]] = HF[3], Hm[HF[19]] = HF[3], Hm[HF[4]] = HF[3], Hm[HF[72]] = HF[3], Hm[-HF[92]] = HF[3]), mm[HF[73]] > mm[-HF[69]]) throw Error(HF[93]);
                if (mm[HF[73]] == mm[-HF[69]]) return HF[60];
                if (xF(Hm[-HF[94]] = mm[HF[31]][mm[HF[73]]] & HF[46], mm[HF[73]]++), (Hm[-HF[94]] & HF[42]) == HF[1]) return Hm[-HF[94]];
                if ((Hm[-HF[94]] & HF[89]) == HF[88]) {
                  if (xF(Hm[HF[19]] = Bm(), Hm[-HF[92]] = (Hm[-HF[94]] & HF[87]) << HF[6] | Hm[HF[19]]), Hm[-HF[92]] >= HF[42]) return Hm[-HF[92]];
                  throw Error(HF[95])
                }
                if ((Hm[-HF[94]] & HF[26]) == HF[89]) {
                  if (xF(Hm[HF[19]] = Bm(), Hm[HF[4]] = Bm(), Hm[-HF[92]] = (Hm[-HF[94]] & HF[36]) << HF[43] | Hm[HF[19]] << HF[6] | Hm[HF[4]]), Hm[-HF[92]] >= 2048) return dm(Hm[-HF[92]]), Hm[-HF[92]];
                  throw Error(HF[95])
                }
                if ((248 & Hm[-HF[94]]) == HF[26] && (xF(Hm[HF[19]] = Bm(), Hm[HF[4]] = Bm(), Hm[HF[72]] = Bm(), Hm[-HF[92]] = (Hm[-HF[94]] & HF[5]) << HF[51] | Hm[HF[19]] << HF[43] | Hm[HF[4]] << HF[6] | Hm[HF[72]]), Hm[-HF[92]] >= HF[83] && Hm[-HF[92]] <= 1114111)) return Hm[-HF[92]];
                throw Error("Invalid UTF-8 detected")
              }

              function Lm(...dm) {
                for (xF(dm[HF[0]] = HF[2], mm[HF[31]] = Hm(dm[HF[1]]), mm[-HF[69]] = mm[HF[31]].length, mm[HF[73]] = HF[1], dm[HF[2]] = [], dm[HF[27]] = HF[3]);
                  (dm[HF[27]] = Pm()) !== HF[60];) dm[HF[2]].push(dm[HF[27]]);
                return Um(dm[HF[2]])
              }
              xF(mm[HF[0]] = HF[2], mm[HF[11]] = String.fromCharCode), xF(mm[HF[31]] = HF[3], mm[-HF[69]] = HF[3], mm[HF[73]] = HF[3]), xF(mm[HF[1]].version = "3.0.0", mm[HF[1]].encode = Dm, mm[HF[1]].decode = Lm)
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }();
          try {
            return mm[HF[1]](), HF[64]
          } catch {
            return HF[60]
          }
        },
        cm = (0, QD[HF[15]])("a29qbzYzb25i"),
        Xm = (0, QD[HF[96]])(HF[13]);
      let tm = HF[13],
        jm = HF[60],
        Zm = HF[60];
      const Cm = (0, QD[HF[96]])(HF[13]);
      let nm = HF[1];
      const om = (0, QD[HF[96]])(HF[13]);
      let zm = HF[1];
      const Jm = (0, QD[HF[96]])(HF[13]);
      let um = HF[60],
        Tm = HF[60];
      const em = (Hm, Um) => {
          if (Hm === mm) {
            if (tm === HF[13]) {
              function Bm() {
                var mm;
                xF(mm = function(...Hm) {
                  if (xF(Hm[HF[0]] = HF[6], Hm[-HF[97]] = HF[13]), !(Hm[HF[22]] < HF[1])) {
                    if (Hm[HF[22]] === HF[1]) return Hm[HF[1]].push(Hm[HF[2]]);
                    for (Hm[HF[39]] = Hm[HF[4]]; Hm[HF[39]] < Hm[HF[14]] && !(Hm[HF[31]][Hm[HF[39]]] > Hm[HF[22]]); Hm[HF[39]]++) Hm[HF[39]] > Hm[HF[4]] && Hm[HF[31]][Hm[HF[39]]] === Hm[HF[31]][Hm[HF[39]] - HF[2]] || xF(Hm[-HF[97]] = Array.from(Hm[HF[2]]), Hm[-HF[97]].push(Hm[HF[31]][Hm[HF[39]]]), mm(Hm[HF[1]], Hm[-HF[97]], Hm[HF[39]] + HF[2], Hm[HF[14]], Hm[HF[31]], Hm[HF[22]] - Hm[HF[31]][Hm[HF[39]]]))
                  }
                }, console.log((function(...Hm) {
                  return xF(Hm[HF[0]] = HF[4], Hm[HF[4]] = [], Hm[HF[14]] = Hm[HF[1]].length, Hm[HF[1]].sort(((mm, Hm) => mm - Hm)), mm(Hm[HF[4]], [], HF[1], Hm[HF[14]], Hm[HF[1]], Hm[HF[2]])), Hm[HF[4]]
                })))
              }
              "RLVlNUM" in dF && Bm(), tm = typeof Um === HF[225] ? Um : -HF[2]
            } else jm = HF[64];
            return
          }
          const xm = Xm[Hm];
          if (!Um) {
            if (xm) {
              function Pm(...mm) {
                xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
                  for (xF(mm[HF[0]] = HF[2], mm[HF[2]] = mm[HF[1]].length, mm[HF[28]] = [], mm[HF[19]] = HF[1], mm[HF[31]] = HF[1], mm[HF[1]].sort(((mm, Hm) => mm - Hm))), mm[HF[22]] = HF[1]; mm[HF[22]] < mm[HF[2]]; mm[HF[22]]++)
                    if (!(mm[HF[22]] > HF[1] && mm[HF[1]][mm[HF[22]]] === mm[HF[1]][mm[HF[22]] - HF[2]]))
                      for (xF(mm[HF[19]] = mm[HF[22]] + HF[2], mm[HF[31]] = mm[HF[2]] - HF[2]); mm[HF[19]] < mm[HF[31]];)
                        if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[19]]] + mm[HF[1]][mm[HF[31]]] < HF[1]) mm[HF[19]]++;
                        else if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[19]]] + mm[HF[1]][mm[HF[31]]] > HF[1]) mm[HF[31]]--;
                  else {
                    for (mm[HF[28]].push([mm[HF[1]][mm[HF[22]]], mm[HF[1]][mm[HF[19]]], mm[HF[1]][mm[HF[31]]]]); mm[HF[19]] < mm[HF[31]] && mm[HF[1]][mm[HF[19]]] === mm[HF[1]][mm[HF[19]] + HF[2]];) mm[HF[19]]++;
                    for (; mm[HF[19]] < mm[HF[31]] && mm[HF[1]][mm[HF[31]]] === mm[HF[1]][mm[HF[31]] - HF[2]];) mm[HF[31]]--;
                    xF(mm[HF[19]]++, mm[HF[31]]--)
                  }
                  return mm[HF[28]]
                }, console.log(mm[HF[11]]))
              }
              "LlbI0l" + HF[71] in dF && Pm(), Zm = HF[64]
            }
            return
          }
          if (Hm !== cm) {
            function Lm(...mm) {
              function Hm() {}
              mm[HF[0]] = HF[1], xF(mm[HF[91]] = function(mm, Um) {
                var dm, xm, Am, Dm, Bm, Pm = HF[1];
                for (xF(dm = HF[1], xm = new Hm(HF[1]), Am = xm, Dm = mm, Bm = Um); Dm !== HF[13] || Bm !== HF[13];) xF(dm = (Dm ? Dm.val : HF[1]) + (Bm ? Bm.val : HF[1]) + Pm, Pm = Math.floor(dm / HF[39]), Am.next = new Hm(dm % HF[39]), Am = Am.next, Dm = Dm ? Dm.next : HF[13], Bm = Bm ? Bm.next : HF[13]);
                return Pm && (Am.next = new Hm(Pm)), xm.next
              }, console.log(mm[HF[91]]))
            }
            return "B5Q6ZU" + HF[214] in dF && Lm(), void(Xm[Hm] = Um)
          }
          Xm[Hm] = HF[64];
          const Am = typeof Um === HF[61] ? Um : "" + Um;
          if (Jm[Am]) {
            function Fm(...mm) {
              xF(mm[HF[0]] = HF[1], mm[-HF[196]] = function(...mm) {
                function Hm(...mm) {
                  return mm[HF[0]] = HF[4], Dm(xm(Bm(mm[HF[1]]), Bm(mm[HF[2]])))
                }

                function Um(mm, Hm, Um) {
                  return function(mm, Hm) {
                    var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm = Hm.length;
                    for (Um = Array(), dm = Array(Math.ceil(mm.length / HF[4])), Dm = HF[1]; Dm < dm.length; Dm++) dm[Dm] = mm.charCodeAt(Dm * HF[4]) << HF[29] | mm.charCodeAt(Dm * HF[4] + HF[2]);
                    for (; dm.length > HF[1];) {
                      for (xF(Lm = Array(), Pm = HF[1]), Dm = HF[1]; Dm < dm.length; Dm++) xF(Pm = (Pm << HF[30]) + dm[Dm], Bm = Math.floor(Pm / Fm), Pm -= Bm * Fm), (Lm.length > HF[1] || Bm > HF[1]) && (Lm[Lm.length] = Bm);
                      xF(Um[Um.length] = Pm, dm = Lm)
                    }
                    for (xm = "", Dm = Um.length - HF[2]; Dm >= HF[1]; Dm--) xm += Hm.charAt(Um[Dm]);
                    for (Am = Math.ceil(mm.length * HF[29] / (Math.log(Hm.length) / Math.log(HF[4]))), Dm = xm.length; Dm < Am; Dm++) xm = Hm[HF[1]] + xm;
                    return xm
                  }(xm(Bm(mm), Bm(Hm)), Um)
                }

                function xm(...mm) {
                  xF(mm[HF[0]] = HF[4], mm[HF[4]] = Pm(mm[HF[1]])), mm[HF[4]].length > HF[30] && (mm[HF[4]] = Nm(mm[HF[4]], mm[HF[1]].length * HF[29]));
                  var Hm = Array(HF[30]),
                    Um = Array(HF[30]);
                  for (mm[HF[99]] = HF[1]; mm[HF[99]] < HF[30]; mm[HF[99]]++) xF(Hm[mm[HF[99]]] = mm[HF[4]][mm[HF[99]]] ^ HF[100], Um[mm[HF[99]]] = mm[HF[4]][mm[HF[99]]] ^ HF[101]);
                  return mm[HF[19]] = Nm(Hm.concat(Pm(mm[HF[2]])), HF[33] + mm[HF[2]].length * HF[29]), Lm(Nm(Um.concat(mm[HF[19]]), UF(HF[32], HF[33], HF[102])))
                }

                function Am(...Hm) {
                  Hm[HF[0]] = HF[2];
                  try {
                    mm[HF[11]]
                  } catch (dm) {
                    mm[HF[11]] = HF[1]
                  }
                  for (xF(Hm[HF[11]] = mm[HF[11]] ? HF[34] + HF[103] + HF[104] : HF[34] + HF[105] + HF[106], Hm[HF[4]] = "", Hm[-HF[108]] = HF[3]), Hm[-HF[107]] = HF[1]; Hm[-HF[107]] < Hm[HF[1]].length; Hm[-HF[107]]++) xF(Hm[-HF[108]] = Hm[HF[1]].charCodeAt(Hm[-HF[107]]), Hm[HF[4]] += Hm[HF[11]].charAt(Hm[-HF[108]] >>> HF[31] & HF[36]) + Hm[HF[11]].charAt(Hm[-HF[108]] & HF[36]));
                  return Hm[HF[4]]
                }

                function Dm(...Hm) {
                  Hm[HF[0]] = HF[2];
                  try {
                    mm[HF[2]]
                  } catch (dm) {
                    mm[HF[2]] = ""
                  }
                  for (xF(Hm[-HF[109]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Hm[HF[4]] = "", Hm[HF[19]] = Hm[HF[1]].length), Hm[HF[71]] = HF[1]; Hm[HF[71]] < Hm[HF[19]]; Hm[HF[71]] += HF[14])
                    for (Hm[HF[22]] = Hm[HF[1]].charCodeAt(Hm[HF[71]]) << HF[30] | (Hm[HF[71]] + HF[2] < Hm[HF[19]] ? Hm[HF[1]].charCodeAt(Hm[HF[71]] + HF[2]) << HF[29] : HF[1]) | (Hm[HF[71]] + HF[4] < Hm[HF[19]] ? Hm[HF[1]].charCodeAt(Hm[HF[71]] + HF[4]) : HF[1]), Hm[HF[57]] = HF[1]; Hm[HF[57]] < HF[31]; Hm[HF[57]]++) Hm[HF[71]] * HF[29] + Hm[HF[57]] * HF[6] > Hm[HF[1]].length * HF[29] ? Hm[HF[4]] += mm[HF[2]] : Hm[HF[4]] += Hm[-HF[109]].charAt(Hm[HF[22]] >>> HF[6] * (HF[14] - Hm[HF[57]]) & HF[41]);
                  return Hm[HF[4]]
                }

                function Bm(...mm) {
                  var Hm, Um;
                  for (xF(mm[HF[0]] = HF[2], mm[HF[2]] = "", mm[HF[4]] = -HF[2]); ++mm[HF[4]] < mm[HF[1]].length;) xF(Hm = mm[HF[1]].charCodeAt(mm[HF[4]]), Um = mm[HF[4]] + HF[2] < mm[HF[1]].length ? mm[HF[1]].charCodeAt(mm[HF[4]] + HF[2]) : HF[1]), HF[80] <= Hm && Hm <= HF[81] && HF[82] <= Um && Um <= HF[86] && xF(Hm = HF[83] + ((Hm & HF[40]) << HF[39]) + (Um & HF[40]), mm[HF[4]]++), Hm <= HF[110] ? mm[HF[2]] += String.fromCharCode(Hm) : Hm <= HF[111] ? mm[HF[2]] += String.fromCharCode(HF[88] | Hm >>> HF[6] & HF[87], HF[42] | Hm & HF[41]) : Hm <= HF[56] ? mm[HF[2]] += String.fromCharCode(HF[89] | Hm >>> HF[43] & HF[36], HF[42] | Hm >>> HF[6] & HF[41], HF[42] | Hm & HF[41]) : Hm <= HF[112] && (mm[HF[2]] += String.fromCharCode(HF[26] | Hm >>> HF[51] & HF[5], HF[42] | Hm >>> HF[43] & HF[41], HF[42] | Hm >>> HF[6] & HF[41], HF[42] | Hm & HF[41]));
                  return mm[HF[2]]
                }

                function Pm(...mm) {
                  for (xF(mm[HF[0]] = HF[2], mm[HF[11]] = Array(mm[HF[1]].length >> HF[4])), mm[HF[114]] = HF[1]; mm[HF[114]] < mm[HF[11]].length; mm[HF[114]]++) mm[HF[11]][mm[HF[114]]] = HF[1];
                  for (mm[HF[114]] = HF[1]; mm[HF[114]] < mm[HF[1]].length * HF[29]; mm[HF[114]] += HF[29]) mm[HF[11]][mm[HF[114]] >> HF[22]] |= (mm[HF[1]].charCodeAt(mm[HF[114]] / HF[29]) & HF[46]) << HF[50] - mm[HF[114]] % HF[48];
                  return mm[HF[11]]
                }

                function Lm(...mm) {
                  for (xF(mm[HF[0]] = HF[2], mm[HF[2]] = ""), mm[HF[4]] = HF[1]; mm[HF[4]] < mm[HF[1]].length * HF[48]; mm[HF[4]] += HF[29]) mm[HF[2]] += String.fromCharCode(mm[HF[1]][mm[HF[4]] >> HF[22]] >>> HF[50] - mm[HF[4]] % HF[48] & HF[46]);
                  return mm[HF[2]]
                }

                function Fm(...mm) {
                  return mm[HF[0]] = HF[4], mm[HF[1]] >>> mm[HF[2]] | mm[HF[1]] << HF[48] - mm[HF[2]]
                }

                function hm(...mm) {
                  return mm[HF[0]] = HF[4], mm[HF[1]] >>> mm[HF[2]]
                }

                function bm(...mm) {
                  return mm[HF[0]] = HF[14], mm[HF[1]] & mm[HF[2]] ^ ~mm[HF[1]] & mm[HF[4]]
                }

                function am(...mm) {
                  return mm[HF[0]] = HF[14], mm[HF[1]] & mm[HF[2]] ^ mm[HF[1]] & mm[HF[4]] ^ mm[HF[2]] & mm[HF[4]]
                }

                function km(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[4]) ^ Fm(mm[HF[1]], HF[115]) ^ Fm(mm[HF[1]], HF[116])
                }

                function Rm(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[6]) ^ Fm(mm[HF[1]], HF[37]) ^ Fm(mm[HF[1]], HF[20])
                }

                function lm(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[5]) ^ Fm(mm[HF[1]], HF[51]) ^ hm(mm[HF[1]], HF[14])
                }

                function Im(...mm) {
                  return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[117]) ^ Fm(mm[HF[1]], HF[52]) ^ hm(mm[HF[1]], HF[39])
                }

                function Nm(...Hm) {
                  var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, Nm, pm;
                  for (xF(Hm[HF[0]] = HF[4], Hm[HF[4]] = new Array(HF[186], -HF[187], HF[188], -HF[189], HF[190], -HF[191], HF[192], HF[193]), Hm[HF[14]] = new Array(HF[53])), xF(Hm[HF[1]][Hm[HF[2]] >> HF[22]] |= HF[42] << HF[50] - Hm[HF[2]] % HF[48], Hm[HF[1]][(Hm[HF[2]] + HF[53] >> HF[194] << HF[31]) + HF[36]] = Hm[HF[2]]), Fm = HF[1]; Fm < Hm[HF[1]].length; Fm += HF[30]) {
                    for (xF(Um = Hm[HF[4]][HF[1]], dm = Hm[HF[4]][HF[2]], xm = Hm[HF[4]][HF[4]], Am = Hm[HF[4]][HF[14]], Dm = Hm[HF[4]][HF[31]], Bm = Hm[HF[4]][HF[22]], Pm = Hm[HF[4]][HF[6]], Lm = Hm[HF[4]][HF[5]]), hm = HF[1]; hm < HF[53]; hm++) xF(Hm[HF[14]][hm] = hm < HF[30] ? Hm[HF[1]][hm + Fm] : sm(sm(sm(Im(Hm[HF[14]][hm - HF[4]]), Hm[HF[14]][hm - HF[5]]), lm(Hm[HF[14]][hm - HF[36]])), Hm[HF[14]][hm - HF[30]]), Nm = sm(sm(sm(sm(Lm, Rm(Dm)), bm(Dm, Bm, Pm)), mm[HF[195]][hm]), Hm[HF[14]][hm]), pm = sm(km(Um), am(Um, dm, xm)), Lm = Pm, Pm = Bm, Bm = Dm, Dm = sm(Am, Nm), Am = xm, xm = dm, dm = Um, Um = sm(Nm, pm));
                    xF(Hm[HF[4]][HF[1]] = sm(Um, Hm[HF[4]][HF[1]]), Hm[HF[4]][HF[2]] = sm(dm, Hm[HF[4]][HF[2]]), Hm[HF[4]][HF[4]] = sm(xm, Hm[HF[4]][HF[4]]), Hm[HF[4]][HF[14]] = sm(Am, Hm[HF[4]][HF[14]]), Hm[HF[4]][HF[31]] = sm(Dm, Hm[HF[4]][HF[31]]), Hm[HF[4]][HF[22]] = sm(Bm, Hm[HF[4]][HF[22]]), Hm[HF[4]][HF[6]] = sm(Pm, Hm[HF[4]][HF[6]]), Hm[HF[4]][HF[5]] = sm(Lm, Hm[HF[4]][HF[5]]))
                  }
                  return Hm[HF[4]]
                }

                function sm(...mm) {
                  return xF(mm[HF[0]] = HF[4], mm[HF[4]] = (mm[HF[1]] & HF[56]) + (mm[HF[2]] & HF[56]), mm[HF[14]] = (mm[HF[1]] >> HF[30]) + (mm[HF[2]] >> HF[30]) + (mm[HF[4]] >> HF[30])), mm[HF[14]] << HF[30] | mm[HF[4]] & HF[56]
                }
                return xF(mm[HF[0]] = HF[1], mm[HF[11]] = HF[1], mm[HF[2]] = ""), mm[HF[195]] = new Array(HF[122], HF[123], -HF[124], -HF[125], HF[126], HF[127], -HF[128], -HF[129], -HF[130], HF[131], HF[132], HF[133], HF[134], -HF[135], -HF[136], -HF[137], -HF[138], -HF[139], HF[140], HF[141], HF[142], HF[143], HF[144], HF[145], -HF[146], -HF[147], -HF[148], -HF[149], -HF[150], -HF[151], HF[152], HF[153], HF[154], HF[155], HF[156], HF[157], HF[158], HF[159], -HF[160], -HF[161], -HF[162], -HF[163], -HF[164], -HF[165], -HF[166], -HF[167], -HF[168], HF[169], HF[170], HF[171], HF[172], HF[173], HF[174], HF[175], HF[176], HF[177], HF[178], HF[179], -HF[180], -HF[181], -HF[182], -HF[183], -HF[184], -HF[185]), {
                  hex: function(...mm) {
                    return mm[HF[0]] = HF[2], Am(function(...mm) {
                      return mm[HF[0]] = HF[2], Lm(Nm(Pm(mm[HF[1]]), mm[HF[1]].length * HF[29]))
                    }(Bm(mm[HF[1]])))
                  },
                  b64: Hm,
                  any: Um,
                  hex_hmac: function(...mm) {
                    return mm[HF[0]] = HF[4], Am(xm(Bm(mm[HF[1]]), Bm(mm[HF[2]])))
                  },
                  b64_hmac: Hm,
                  any_hmac: Um
                }
              }(), console.log(mm[-HF[196]]))
            }
            "BwmKMBn" in dF && Fm()
          } else {
            if ("fp" === rP(Dm = Am) && !yP(Dm)) {
              function hm(...mm) {
                mm[HF[0]] = HF[1];
                const Hm = require("big-integer");
                xF(mm[HF[11]] = class {
                  static randomPrime(...mm) {
                    mm[HF[0]] = HF[2];
                    const Um = Hm.one.shiftLeft(mm[HF[1]] - HF[2]),
                      dm = Hm.one.shiftLeft(mm[HF[1]]).prev();
                    for (; HF[64];) {
                      let mm = Hm.randBetween(Um, dm);
                      if (mm.isProbablePrime(HF[102])) return mm
                    }
                  }
                  static generate(...mm) {
                    mm[HF[0]] = HF[2];
                    const Um = Hm(65537);
                    let dm, xm;
                    mm[HF[2]] = HF[3];
                    do {
                      xF(dm = this.randomPrime(mm[HF[1]] / HF[4]), xm = this.randomPrime(mm[HF[1]] / HF[4]), mm[HF[2]] = Hm.lcm(dm.prev(), xm.prev()))
                    } while (Hm.gcd(Um, mm[HF[2]]).notEquals(HF[2]) || dm.minus(xm).abs().shiftRight(mm[HF[1]] / HF[4] - 100).isZero());
                    return {
                      e: Um,
                      n: dm.multiply(xm),
                      d: Um.modInv(mm[HF[2]])
                    }
                  }
                  static encrypt(...mm) {
                    return mm[HF[0]] = HF[14], Hm(mm[HF[1]]).modPow(mm[HF[4]], mm[HF[2]])
                  }
                  static decrypt(...mm) {
                    return mm[HF[0]] = HF[14], Hm(mm[HF[1]]).modPow(mm[HF[2]], mm[HF[4]])
                  }
                  static encode(...mm) {
                    mm[HF[0]] = HF[2];
                    const Um = mm[HF[1]].split("").map((mm => mm.charCodeAt())).join("");
                    return Hm(Um)
                  }
                  static decode(...mm) {
                    mm[HF[0]] = HF[2];
                    const Hm = mm[HF[1]].toString();
                    mm[-HF[45]] = "";
                    for (let Um = HF[1]; Um < Hm.length; Um += HF[4]) {
                      let dm = Number(Hm.substr(Um, HF[4]));
                      dm <= 30 ? (mm[-HF[45]] += String.fromCharCode(Number(Hm.substr(Um, HF[14]))), Um++) : mm[-HF[45]] += String.fromCharCode(dm)
                    }
                    return mm[-HF[45]]
                  }
                }, module.exports = mm[HF[11]])
              }
              return "KE3XD5" in dF && hm(), void(Tm = HF[64])
            }
            var Dm;
            if (yP(Am)) {
              if (nm < 8) xF(Jm[Am] = HF[64], Cm[nm++] = Am, um ||= EP(Am));
              else if (!um && EP(Am)) {
                function bm() {
                  var mm = function(...mm) {
                    xF(mm[HF[0]] = HF[2], this.capacity = mm[HF[1]], this.length = HF[1], this.map = {}, this.head = HF[13], this.tail = HF[13])
                  };
                  xF(mm.prototype.get = function(mm) {
                    var Hm = this.map[mm];
                    return Hm ? (this.remove(Hm), this.insert(Hm.key, Hm.val), Hm.val) : -HF[2]
                  }, mm.prototype.put = function(...mm) {
                    xF(mm[HF[0]] = HF[4], this.map[mm[HF[1]]] ? (this.remove(this.map[mm[HF[1]]]), this.insert(mm[HF[1]], mm[HF[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(mm[HF[1]], mm[HF[2]])) : (this.insert(mm[HF[1]], mm[HF[2]]), this.length++))
                  }, mm.prototype.remove = function(...mm) {
                    xF(mm[HF[0]] = HF[2], mm[HF[11]] = mm[HF[1]].prev, mm[HF[28]] = mm[HF[1]].next), mm[HF[28]] && (mm[HF[28]].prev = mm[HF[11]]), mm[HF[11]] && (mm[HF[11]].next = mm[HF[28]]), this.head === mm[HF[1]] && (this.head = mm[HF[28]]), this.tail === mm[HF[1]] && (this.tail = mm[HF[11]]), delete this.map[mm[HF[1]].key]
                  }, mm.prototype.insert = function(...mm) {
                    xF(mm[HF[0]] = HF[4], mm[HF[4]] = new List(mm[HF[1]], mm[HF[2]]), this.tail ? (this.tail.next = mm[HF[4]], mm[HF[4]].prev = this.tail, this.tail = mm[HF[4]]) : (this.tail = mm[HF[4]], this.head = mm[HF[4]]), this.map[mm[HF[1]]] = mm[HF[4]])
                  }, console.log(mm))
                }
                "PJFhOo" + HF[96] in dF && bm(), xF(Jm[Am] = HF[64], Cm[8 - HF[2]] = Am, um = HF[64])
              }
            } else zm < 4 && xF(Jm[Am] = HF[64], om[zm++] = Am)
          }
        },
        Sm = (0, LL[HF[9]])(mm),
        rm = Sm ? Sm[HF[203] + HF[204]] : (() => {
          try {
            return xm[mm]
          } catch {
            return HF[3]
          }
        })();
      if (qm((() => {
          xm[mm] = em
        })), typeof rm === HF[197] + HF[198]) {
        const mm = rm;
        qm((() => {
          mm(em)
        }))
      }
      if (Sm) {
        const Hm = Sm["report" + HF[211]];
        qm((() => {
          for (const Um in Hm)(0, QD[HF[199]])(QD[HF[213]], Hm, [Um]) && Um !== mm && em(Um, Hm[Um])
        }))
      }
      const gm = Sm ? HF[4] : HF[2];
      let ym = HF[60];
      const Em = () => {
          if (jm) return HF[64];
          let Hm = HF[60];
          return ym = !qm((() => {
            Hm = xm[mm] !== em
          })), Hm
        },
        Vm = pm(((...Hm) => {
          Hm[HF[0]] = HF[1];
          const Um = (0, QD.V)(xm, mm);
          return (Um === HF[13] || void 0 === Um ? void 0 : Um.configurable) !== HF[60] || typeof Um[HF[227]] !== HF[197] + HF[198] || tm !== gm
        })),
        Wm = {},
        Om = () => {
          try {
            return navigator[HF[222] + "tSub"]
          } catch {
            return Wm
          }
        },
        fm = Om(),
        Gm = Um,
        wm = Gm === HF[13] ? ((...mm) => {
          mm[HF[0]] = HF[1];
          const Hm = HF[68];
          xF(mm[HF[19]] = HF[60], mm[HF[2]] = Hm - HF[2]);
          const Um = TextDecoder[HF[200] + HF[201]][HF[202]],
            dm = function() {
              mm[HF[2]]++, mm[HF[2]] === Hm && (WL((() => am(HF[60], HF[64]))) && (mm[HF[19]] = HF[64]), mm[HF[2]] = HF[1]);
              for (var dm = arguments[HF[0]], xm = new Array(dm), Am = HF[1]; Am < dm; Am++) xm[Am] = arguments[Am];
              return (0, QD[HF[199]])(Um, this, xm)
            };
          qm((() => {
            TextDecoder[HF[200] + HF[201]][HF[202]] = dm
          }));
          const xm = () => TextDecoder[HF[200] + HF[201]][HF[202]] !== dm;
          return {
            [HF[205]]: () => mm[HF[19]] ? HF[4] : fL((() => xm() ? HF[6] : HF[1])),
            [HF[203] + HF[204]]: xm
          }
        })() : {
          [HF[205]]: () => fL((() => Gm[HF[220] + HF[221]]())),
          [HF[203] + HF[204]]: () => Gm[HF[202] + "Replac" + HF[204]]()
        },
        Ym = (0, FU.j)(),
        im = (0, QD[HF[96]])(HF[13]),
        mH = (0, QD[HF[96]])(HF[13]);
      let HH = HF[1],
        UH = HF[1],
        dH = HF[1];
      const xH = (0, QD[HF[96]])(HF[13]),
        AH = (0, QD[HF[96]])(HF[13]);
      let DH = HF[13],
        BH = (0, QD[HF[96]])(HF[13]);
      const PH = (...mm) => {
          xF(mm[HF[0]] = HF[4], im[HH] = mm[HF[1]], mH[HH] = mm[HF[2]], HH++)
        },
        LH = (...mm) => (xF(mm[HF[0]] = HF[2], mm[HF[11]] = HF[3]), (mm[HF[11]] = (mH[mm[HF[1]]] ? AH : xH)[im[mm[HF[1]]]]) !== HF[13] && void 0 !== mm[HF[11]] ? mm[HF[11]] : -HF[2]),
        FH = (0, QD[HF[15]])("d2lvNjQz"),
        hH = (0, QD[HF[15]])("amtsa2plZndu"),
        bH = [
          [(0, QD[HF[15]])("aW9qZndlODNq"), "2"],
          [(0, QD[HF[15]])("a3Bq"), "4"],
          [(0, QD[HF[15]])("dXJocmZm"), "5"]
        ],
        aH = [
          [(0, QD[HF[15]])(HF[208] + HF[206]), HF[207]],
          [(0, QD[HF[15]])(HF[208] + "w="), HF[209]]
        ],
        kH = () => {
          Km();
          try {
            const mm = Object.getOwnPropertyDescriptor(Function[HF[200] + HF[201]], HF[226]);
            return mm === HF[3] ? HF[13] : mm.writable !== HF[64]
          } catch {
            return HF[13]
          }
        };
      let RH = HF[13];
      const lH = () => {
          RH !== HF[210] && xF(RH = HF[13], qm(((...mm) => {
            if (mm[HF[0]] = HF[1], !xm[hH]) return;
            const Hm = wm[HF[203] + HF[204]](),
              Um = kH(),
              dm = Gm === HF[13] ? HF[60] : Qm(Gm.inbuiltHidden);
            Hm === HF[64] || Um === HF[64] || dm === HF[64] ? RH = HF[210] : Hm === HF[60] && Um === HF[60] && dm === HF[60] && (RH = "3k")
          })))
        },
        IH = (0, QD[HF[15]])("eTR5bnM="),
        NH = (0, QD[HF[15]])("aHRleWpldA=="),
        sH = (0, QD[HF[15]])("c2RmbGpneGxmY2pr"),
        pH = [
          [(0, QD[HF[15]])("a3NhZmR1"), HF[96]],
          [(0, QD[HF[15]])("ZGZnYWFzZGFz"), HF[211]],
          [sH, HF[212]],
          [(0, QD[HF[15]])("bGFzZWRraGFz"), HF[15]],
          [(0, QD[HF[15]])("cW16ZjhrM24="), HF[11]]
        ],
        MH = [
          [IH, HF[228]],
          [NH, HF[229]],
          [(0, QD[HF[15]])("bmI3ZnEy"), HF[28]]
        ],
        KH = (0, QD[HF[15]])("bGtxM20="),
        QH = (0, QD[HF[15]])("bWtxN3" + HF[206]),
        qH = ["mk:tw", "mk:jf"],
        cH = ((...mm) => {
          mm[HF[0]] = HF[1];
          try {
            return mm[HF[11]] = HF[3], (mm[HF[11]] = xm[(0, QD[HF[15]])("V2ViU29ja2V0")]) === HF[13] || void 0 === mm[HF[11]] ? void 0 : mm[HF[11]][HF[200] + HF[201]]
          } catch {
            return HF[3]
          }
        })(),
        vH = ["send", "close", "addEventListener", "removeEventListener", HF[217] + HF[216] + HF[212]],
        XH = ["onmessage", "onopen", "onclos" + HF[72], "onerro" + HF[96]];
      let tH = HF[60];
      const jH = () => {
          const mm = Hm();
          mm === HF[13] || tH || (tH = pm((() => {
            if (cH !== HF[3] && (0, QD.W)(mm) !== cH) return HF[64];
            for (let Hm = HF[1]; Hm < vH[HF[0]]; Hm++)
              if ((0, QD[HF[199]])(QD[HF[213]], mm, [vH[Hm]])) return HF[64];
            for (let Hm = HF[1]; Hm < XH[HF[0]]; Hm++)
              if (mm[XH[Hm]] !== HF[13] && mm[XH[Hm]] !== HF[3]) return HF[64];
            return HF[60]
          })))
        },
        ZH = (0, QD[HF[15]])("RXZlbnQ=");
      let CH = Ad[HF[215]][HF[232]],
        nH = HF[1];
      const oH = () => nH++ === HF[22] ? (nH = HF[1], am(HF[60]) ? Ad[HF[209]].CheckFuncHit : HF[1]) : HF[1],
        zH = (0, QD[HF[96]])(HF[13]),
        JH = dm[HF[0]];
      for (let Pm = HF[1]; Pm < JH; Pm++) {
        const mm = (0, QD[HF[199]])(QD.lb, dm, [Pm]);
        zH[Pm] = mm >= 99 && mm <= 122 ? mm : HF[1]
      }
      const uH = (...mm) => {
          return mm[HF[0]] = HF[4], typeof mm[HF[1]] === HF[197] + HF[198] && (0, QD[HF[199]])(QD.ab, mm[HF[2]], [(Hm = mm[HF[1]], (0, QD.m)(QD.C, Hm, []))]) !== HF[13];
          var Hm
        },
        TH = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        eH = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        SH = [
          [YL["Dispat" + HF[216] + HF[212]], () => !uH(EventTarget[HF[200] + HF[201]][HF[217] + HF[216] + HF[212]], TH)],
          [YL.PerformanceNow, () => !uH(performance[HF[219]], eH)],
          [YL["DateNo" + HF[218]], () => !uH(Date[HF[219]], eH)]
        ],
        rH = (0, QD[HF[96]])(HF[13]);
      let gH = HF[1];
      const yH = (0, QD[HF[96]])(HF[13]),
        EH = {
          stackCheck: (...mm) => {
            xF(mm[HF[0]] = HF[1], mm[HF[28]] = HF[13]);
            const Hm = WL((() => (mm[HF[28]] = bm(HF[64]), mm[HF[28]] !== HF[13])));
            var Um, dm;
            return mm[HF[28]] !== HF[13] && km === HF[13] && (Um = mm[HF[28]][HF[62]], dm = mm[HF[28]][HF[63]], km = iP(oL(Um, dm))), Hm
          },
          [HF[220] + HF[221]]: (...mm) => {
            mm[HF[0]] = HF[1];
            const Hm = wm[HF[205]]();
            if (Hm === HF[4]) return HF[4];
            if (Xm[FH]) return HF[14];
            const Um = fL((() => xm[hH] ? HF[31] : HF[1]));
            return Um !== HF[1] ? Um === HF[31] ? HF[31] : HF[1] : Hm === OL ? HF[1] : Hm === HF[6] ? HF[6] : kH() === HF[64] ? HF[5] : HF[1]
          },
          indexPassReplaced: Em,
          [HF[222] + "tSubChanged"]: () => {
            if (fm === Wm || ym) return HF[60];
            const mm = Om();
            return mm !== Wm && mm !== fm
          },
          held: (...mm) => {
            xF(mm[HF[0]] = HF[1], mm[HF[11]] = JH);
            for (let Hm = HF[1]; Hm < SH[HF[0]] + gH; Hm++) {
              const Um = Hm < SH[HF[0]] ? SH[Hm] : rH[Hm - SH[HF[0]]];
              Um[HF[1]] < mm[HF[11]] && pm(Um[HF[2]]) && (mm[HF[11]] = Um[HF[1]])
            }
            return mm[HF[11]] < JH ? zH[mm[HF[11]]] : HF[1]
          },
          qB: () => Ym ? FU[HF[211]] : HF[29],
          [HF[223] + HF[224] + "Subs"]: (...mm) => {
            mm[HF[0]] = HF[1];
            const Hm = Pm[HF[230]].Vk[HF[223] + HF[224]];
            return typeof Hm === HF[225] && Hm > HF[1] ? Hm > HF[56] ? HF[56] : Hm : HF[1]
          },
          ["getCom" + HF[237]]: () => {
            var mm;
            HH = HF[1];
            for (let Um = HF[1]; Um < nm; Um++) PH(Cm[Um], HF[64]);
            for (let Um = HF[1]; Um < bH[HF[0]]; Um++) Xm[bH[Um][HF[1]]] && PH(bH[Um][HF[2]], HF[64]);
            const Hm = fL((() => VL(atob[HF[226]](), Fm) ? HF[1] : HF[2]));
            Hm === HF[2] && PH(HF[74], HF[64]), Km();
            const dm = Hm === OL ? OL : fL(((...mm) => {
              mm[HF[0]] = HF[1];
              const Hm = Object.getOwnPropertyDescriptor(window, "atob");
              return Hm === HF[3] ? OL : Hm[HF[227]] !== HF[3] ? HF[2] : HF[1]
            }));
            dm === HF[2] && PH(HF[57], HF[64]);
            const xm = dm === OL;
            for (let Um = HF[1]; Um < aH[HF[0]] && !xm; Um++) Xm[aH[Um][HF[1]]] && PH(aH[Um][HF[2]], HF[64]);
            const Am = HH > nm;
            let Dm = HF[13];
            nm === HF[1] && (zm > HF[1] ? Dm = om[HF[1]] : Tm ? Dm = "fp" : Am || (Dm = Xm[IH] ? HF[228] : Xm[NH] ? HF[229] : HF[13]));
            for (let Um = HF[1]; Um < pH[HF[0]] && !xm; Um++) Xm[pH[Um][HF[1]]] && PH(pH[Um][HF[2]], HF[64]);
            const Bm = HH,
              Pm = (0, bL[HF[71]])(),
              Lm = Pm !== HF[13] && (0, VH[HF[230]])(Pm);
            Lm && !xm && PH(Pm, HF[60]), Vm && PH("ix", HF[60]), Zm && PH("il", HF[60]);
            for (let Um = HF[1]; Um < zm; Um++) PH(om[Um], HF[64]);
            for (let Um = HF[1]; Um < MH[HF[0]]; Um++) Xm[MH[Um][HF[1]]] && PH(MH[Um][HF[2]], HF[64]);
            Xm[KH] && PH("mk:lk", HF[64]);
            const bm = (mm => {
              for (let Hm = HF[1]; Hm < qH[HF[0]]; Hm++)
                if (mm === qH[Hm]) return qH[Hm];
              return HF[13]
            })(Xm[QH]);
            if (bm !== HF[13] && PH(bm, HF[64]), Um !== HF[13] && Qm(Um.emitReplaced) === HF[64] && PH("mk:em", HF[64]), tH && PH("3s", HF[60]), QD.cb && PH("3b", HF[60]), Km(), Mm && PH("3d", HF[60]), lH(), RH !== HF[13] && PH(RH, HF[60]), xm && PH("3g", HF[60]), Pm === HF[13] || Lm || PH(Pm, HF[60]), km !== HF[13] && PH(km, HF[60]), sm === HF[13] && Um !== HF[13]) {
              const mm = Qm(Um[HF[220] + "mMeshHitStack"]);
              typeof mm === HF[61] && (sm = nL(mm, hm, hm[HF[0]] - HF[2]))
            }
            sm !== HF[13] && PH(sm, HF[60]), Rm === HF[13] && FU[HF[71]] !== HF[13] && xF(Rm = TL(FU[HF[71]]), lm = eL(FU[HF[71]], Qm((() => FU[HF[28]] === HF[13] ? HF[13] : (0, QD[HF[231]])(FU[HF[28]]))))), Rm !== HF[13] && PH(Rm, HF[60]), lm !== HF[13] && PH(lm, HF[60]), Im === HF[13] && typeof FU[HF[209]] === HF[61] && xF(Im = gL(FU[HF[209]]), Nm = yL(FU[HF[209]], Qm((() => FU[HF[199]] === HF[13] ? HF[13] : (0, QD[HF[231]])(FU[HF[199]]))))), Im !== HF[13] && PH(Im, HF[60]), Nm !== HF[13] && PH(Nm, HF[60]);
            const am = function(mm, Hm) {
              if (null === mm) return null;
              let Um = "";
              for (let dm = aL(mm, "://") + 3; dm < mm.length && "/" !== mm[dm]; dm++) Um += mm[dm];
              return BL(Um, Hm)
            }(FU[HF[9]], FU.i);
            if (am !== HF[13] && PH(am, HF[60]), HH === HF[1]) return HF[13];
            if (Dm === HF[13] && mH[HF[1]] && !EP(im[HF[1]]))
              for (let Um = HF[2]; Um < Bm; Um++)
                if (mH[Um] && EP(im[Um])) {
                  const mm = im[Um];
                  for (let Hm = Um; Hm > HF[1]; Hm--) xF(im[Hm] = im[Hm - HF[2]], mH[Hm] = mH[Hm - HF[2]]);
                  xF(im[HF[1]] = mm, mH[HF[1]] = HF[64]);
                  break
                } let pm = HF[1],
              qm = Dm === HF[13] ? HF[1] : Bm;
            if (qm > HF[1] && Pm !== HF[13] && Lm && !xm) {
              for (let mm = qm; mm > HF[1]; mm--) xF(im[mm] = im[mm - HF[2]], mH[mm] = mH[mm - HF[2]]);
              xF(im[HF[1]] = Pm, mH[HF[1]] = HF[60], pm = HF[2], qm++)
            }
            let cm = HF[1];
            if (UH++ % HF[4] === HF[2])
              for (let Um = HF[2]; Um < HH; Um++) LH(Um) < LH(cm) && (cm = Um);
            const tm = im[cm];
            (mH[cm] ? AH : xH)[tm] = dH++;
            const jm = cm >= pm && cm < qm;
            if (!mH[cm] || tm === Dm || cm === HF[1] && !jm) return tm === HF[212] ? function(mm) {
              let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof mm) return "t";
              const Um = YP(mm, 0);
              if (null === Um || mm.length - Um.where > 200) return "t";
              let dm = "";
              for (let Lm = Um.where; Lm < mm.length; Lm++) dm += mm[Lm];
              if (!WP(dm)) return "t";
              let xm = 2;
              for (let Lm = 0; Lm < mm.length;) {
                const Hm = OP(mm, Lm);
                xm += fP(mm, Lm, Hm), Lm += Hm
              }
              if (xm <= Hm) return `t ${mm}`;
              const Am = VP(mm),
                Dm = Hm - 2 - (mm.length - Am);
              if (Dm < Um.where) return "t";
              const Bm = GP(mm, Am, Dm);
              let Pm = "t ";
              for (let Lm = 0; Lm < Bm; Lm++) Pm += mm[Lm];
              for (let Lm = Am; Lm < mm.length; Lm++) Pm += mm[Lm];
              return Pm
            }(Xm[sH], 62) : tm;
            const Jm = (mm = Dm) !== HF[13] && void 0 !== mm ? mm : im[HF[1]];
            return Jm !== DH && xF(DH = Jm, BH = (0, QD[HF[96]])(HF[13])), BH[tm] ??= (um = tm, `~${function(mm){return mm.length<2?mm:":"===mm[1]?mm[0]:mm[0]+mm[1]}(Jm)}~${um}`);
            var um
          }
        };
      let WH = Ad[HF[215]][HF[232]];
      const OH = () => CH !== Ad[HF[215]][HF[232]] ? CH : WH;
      let fH = HF[1],
        GH = HF[4],
        wH = HF[1],
        YH = HF[1];
      return {
        checks: EH,
        checkEvent: (...mm) => {
          mm[HF[0]] = HF[2];
          try {
            const Hm = xm[ZH];
            if (typeof Hm === HF[197] + HF[198] && !(mm[HF[1]] instanceof Hm) && !(0, QD[HF[214]])(mm[HF[1]])) return CH = Ad[HF[215]].NotEvent, HF[1];
            if (mm[HF[1]].isTrusted === HF[60]) return HF[1];
            let Um = HF[1];
            for (const dm in mm[HF[1]]) Um++;
            return Um < HF[39] ? (CH = Ad[HF[215]]["FewPropertie" + HF[211]], HF[1]) : oH()
          } catch {}
          return HF[1]
        },
        checkPadCall: () => {
          try {
            return oH()
          } catch {
            return HF[1]
          }
        },
        usedProp: OH,
        watchHeld: (...mm) => {
          xF(mm[HF[0]] = HF[4], mm[-HF[233]] = HF[3]);
          const Hm = qm((() => {
              mm[-HF[233]] = mm[HF[2]]()
            })),
            Um = mm[HF[1]] in yH ? yH[mm[HF[1]]] : yH[mm[HF[1]]] = gH++;
          rH[Um] = [mm[HF[1]], () => !Hm || mm[HF[2]]() !== mm[-HF[233]]]
        },
        Rb: (...mm) => {
          mm[HF[0]] = HF[1];
          const Hm = Em();
          return ((...mm) => {
            if (xF(mm[HF[0]] = HF[2], mm[HF[11]] = HF[3], mm[HF[4]] = HF[3]), Um !== HF[13]) {
              const Hm = Qm(Um.HB),
                dm = "v3" === Hm ? HF[14] : "v5" === Hm ? HF[22] : "v6" === Hm ? HF[6] : HF[4];
              dm !== HF[4] && (GH = dm);
              const xm = Qm(Um["inbuil" + HF[235] + HF[236]]);
              typeof xm === HF[225] && xm >= HF[1] && xm <= HF[37] && (xm | HF[1]) === xm && (wH = xm), xF(mm[HF[11]] = Qm(Um.reflectApplyHit), mm[HF[4]] = Qm(Um.definerHit))
            }
            const Hm = mm[HF[1]] ? HF[36] : "11" === mm[HF[4]] ? HF[37] : "13" === mm[HF[4]] ? HF[115] : mm[HF[11]] !== HF[3] && mm[HF[11]] !== HF[13] ? HF[4] : "10" === mm[HF[4]] ? HF[39] : "12" === mm[HF[4]] ? HF[43] : HF[1];
            Hm !== HF[1] && (YH = Hm)
          })(Hm), fH++ % 10 === HF[1] && (jH(), WL((() => !VL(xm[Am][HF[226]][HF[226]](), Fm))) && (WH = WH === Ad[HF[215]][HF[234]] ? Ad[HF[215]][HF[234]] : Ad[HF[215]].Fr), WL((() => !VL(xm[Am][HF[226]](), Fm))) && (WH = Ad[HF[215]][HF[234]])), {
            flags: Hm ? Ad[HF[209]].Butto : HF[1],
            values: [
              [Ad[HF[212]].PhysicsVersion, GH],
              [Ad[HF[212]]["Inbuil" + HF[235] + HF[236]], wH],
              [Ad[HF[212]]["AltCom" + HF[237]], YH],
              [Ad[HF[212]]["ProbeUsedPro" + HF[207]], OH()]
            ]
          }
        }
      }
    };
    const AF = "[bloxd-wasm-client]";
    (0, YU.A)(NB.T), (0, IU.K)(YU.l);
    const DF = "bloxdWasmDownloadFailed",
      BF = pd.e,
      PF = "boot",
      LF = "playSources",
      FF = "wasmBuild",
      hF = "bloxd-wasm-playable-legacy",
      bF = 1048576,
      aF = 8 * bF,
      kF = 1006,
      RF = 1e3,
      lF = "You lost connection to the server.",
      IF = "general:lostConnection",
      NF = 1048576,
      sF = 5e3,
      pF = 100,
      MF = [2e3, 1e4, 3e4],
      KF = 3e4;
    let QF = null,
      qF = null,
      cF = !1,
      vF = !1,
      XF = !1,
      tF = null,
      jF = null,
      ZF = null,
      CF = null,
      nF = null,
      oF = null,
      zF = null;
    const JF = new class {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = mm, this.soundOn = Hm, this.now = Um, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(mm) {
        var Hm;
        this.stopped || (null === (Hm = this.player) || void 0 === Hm || Hm.preload(mm))
      }
      endSession() {
        var mm, Hm;
        null === (mm = this.player) || void 0 === mm || mm.liftMuffle(), null === (Hm = this.player) || void 0 === Hm || Hm.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var mm;
        null === (mm = this.player) || void 0 === mm || mm.freeSoundsAfterGame()
      }
      load(mm) {
        if (null !== this.player || this.stopped) return;
        this.player = mm, mm.setMaster(this.master, this.soundOn);
        const Hm = this.now(),
          Um = this.local;
        this.local = [];
        for (const xm of Um)
          if (!(xm.stopped || !xm.loop && Hm - xm.at >= 300)) try {
            this.start(xm, mm, Hm)
          } catch (dm) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", dm)
          }
      }
      start(mm, Hm, Um) {
        const {
          name: dm,
          pos: xm,
          ear: Am,
          maxHearDist: Dm,
          refDistance: Bm,
          loop: Pm,
          fade: Lm
        } = mm, Fm = Hm.playGame(dm, Hd(mm, Um), xm, Am, Dm, Bm, Pm);
        if (mm.sound = Fm, 1 !== mm.rate && Fm.rate(mm.rate), null !== mm.panner && Fm.setPannerAttr(mm.panner), null !== mm.moved && Fm.setPosition(mm.moved), null !== mm.muffle && Fm.setMuffle(mm.muffle), null !== Lm && Um - Lm.at < Lm.ms) {
          const Hm = md(this.master);
          Hm > 0 ? Fm.fade(0, mm.volume * Hm, Lm.at + Lm.ms - Um) : Fm.setRelativeVolume(mm.volume)
        }
      }
      onAudioEvent(mm, Hm, Um, dm) {
        var xm, Am;
        return null === (xm = null === (Am = this.player) || void 0 === Am ? void 0 : Am.onAudioEvent(mm, Hm, Um, dm)) || void 0 === xm || xm
      }
      applyListener(mm) {
        var Hm;
        null === (Hm = this.player) || void 0 === Hm || Hm.applyListener(mm)
      }
      playGame(mm, Hm, Um, dm, xm, Am, Dm) {
        if (this.stopped) return iU.e;
        if (this.player) return this.player.playGame(mm, Hm, Um, dm, xm, Am, Dm);
        const Bm = this.now();
        this.local = this.local.filter((mm => !mm.stopped && (mm.loop || Bm - mm.at < 300)));
        const Pm = {
          name: mm,
          volume: md(Hm),
          fade: null,
          pos: Um && [Um[0], Um[1], Um[2]],
          ear: dm && [dm[0], dm[1], dm[2]],
          maxHearDist: xm,
          refDistance: Am,
          loop: Dm,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Bm,
          stopped: !1,
          sound: null
        };
        this.local.push(Pm);
        const Lm = (mm, Hm) => {
            const Um = this.now(),
              dm = Hd(Pm, Um);
            Pm.volume = mm, Pm.fade = Hm > 0 && dm !== mm ? {
              from: dm,
              at: Um,
              ms: Hm
            } : null
          },
          Fm = {
            stop: () => {
              var mm;
              return Pm.stopped = !0, null === (mm = Pm.sound) || void 0 === mm || mm.stop(), Fm
            },
            fade: (mm, Hm, Um) => {
              if (Pm.sound) return Pm.sound.fade(mm, Hm, Um), Fm;
              const dm = md(this.master);
              return Lm(md(dm > 0 ? Hm / dm : Hm > 0 ? Pm.volume : 0), Um), Fm
            },
            rate: mm => (Pm.sound ? Pm.sound.rate(mm) : Pm.rate = mm, Fm),
            getVolume: () => Pm.sound ? Pm.sound.getVolume() : Pm.volume * md(this.master),
            getRelativeVolume: () => Pm.sound ? Pm.sound.getRelativeVolume() : Pm.volume,
            setRelativeVolume: mm => (Pm.sound ? Pm.sound.setRelativeVolume(mm) : (Pm.volume = md(mm), Pm.fade = null), Fm),
            fadeRelativeVolume: (mm, Hm) => (Pm.sound ? Pm.sound.fadeRelativeVolume(mm, Hm) : Lm(md(mm), Hm), Fm),
            setPannerAttr: mm => (Pm.sound ? Pm.sound.setPannerAttr(mm) : Pm.panner = {
              ...mm
            }, Fm),
            setPosition: mm => (Pm.sound ? Pm.sound.setPosition(mm) : Pm.moved = [mm[0], mm[1], mm[2]], Fm),
            setMuffle: mm => (Pm.sound ? Pm.sound.setMuffle(mm) : Pm.muffle = mm, Fm)
          };
        return Fm
      }
      setMaster(mm, Hm) {
        var Um;
        this.master = mm, this.soundOn = Hm, null === (Um = this.player) || void 0 === Um || Um.setMaster(mm, Hm)
      }
      stop() {
        var mm;
        this.stopped = !0, null === (mm = this.player) || void 0 === mm || mm.stopAll();
        for (const Hm of this.local) Hm.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, hU.c)(), !0);
    let uF = {
        wasm: "unknown",
        client: String(uH.d)
      },
      TF = null,
      eF = !1,
      SF = () => {};

    function rF() {
      return new Promise((mm => {
        SF = Hm => {
          eF = !0, mm(Hm)
        }
      }))
    }
    let gF = rF(),
      yF = () => {};
    const EF = new Promise((mm => {
      yF = mm
    }));
    let VF, WF = null,
      OF = null,
      fF = null,
      GF = null;
    const wF = function(mm) {
      let {
        load: Hm,
        coreReady: Um,
        prestartWorldgen: dm,
        markLoaded: xm
      } = mm;
      const Am = new Set,
        Dm = function(mm, Um) {
          let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Hm(mm).then((() => {
            dm() && xm({
              atMs: performance.now(),
              by: Um
            })
          }))
        };
      return {
        ahead: (mm, Hm) => {
          const xm = Dm(mm, "ahead", Hm);
          Am.add(xm), xm.catch((() => {})).finally((() => {
            Am.delete(xm)
          })), Um().then((Um => {
            null !== Um && Hm() && dm(mm)
          }))
        },
        forJoin: mm => {
          const Hm = Dm(mm, "join");
          return 0 === Am.size ? Hm : Hm.catch((() => Dm(mm, "join")))
        }
      }
    }({
      load: mm => (0, HH.q)(JF, mm),
      coreReady: () => gF,
      prestartWorldgen: YF,
      markLoaded: Rm.r
    });

    function YF(mm) {
      var Hm;
      (function(mm) {
        const Hm = (0, Rd.Db)(mm);
        return "greenville" === Hm ? !(0, Rd.xb)(mm) : "classic" !== Hm ? oP.has(Hm) : !(0, TH.i)(mm) && !zP.has((0, Rd.xb)(mm))
      })(mm) && (null === (Hm = fF) || void 0 === Hm || Hm.prestart())
    }
    let iF = null,
      mh = null,
      Hh = null,
      Uh = null,
      dh = null,
      xh = null,
      Ah = null,
      Dh = null,
      Bh = null,
      Ph = null,
      Lh = null,
      Fh = null,
      hh = null,
      bh = null,
      ah = null,
      kh = !1,
      Rh = null,
      lh = null;
    async function Ih() {
      const mm = lh;
      if (null !== mm) try {
        var Hm, Um;
        await mm.ensure(null !== (Hm = null === (Um = Rh) || void 0 === Um ? void 0 : Um.joinedGlLook()) && void 0 !== Hm ? Hm : "classic")
      } catch (dm) {
        throw new HH.b(dm)
      }
    }
    const Nh = new Set,
      sh = new Set;

    function ph(mm) {
      if (!Nh.has(mm)) {
        Nh.add(mm);
        for (const Um of sh) try {
          Um(mm)
        } catch (Hm) {
          console.error(`${AF} a startup listener threw`, Hm)
        }
      }
    }

    function Mh(mm) {
      kh = !0, mm.isStopped || ph("texturesIn")
    }
    let Kh = 1,
      Qh = -1 / 0;
    const qh = 1 << 25;
    let ch = -1 / 0,
      vh = -1 / 0,
      Xh = -1 / 0,
      th = -1 / 0,
      jh = null,
      Zh = !1,
      Ch = null,
      nh = !1,
      oh = !1,
      zh = 0,
      Jh = 0,
      uh = null,
      Th = !1;
    const eh = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Sh = 0,
      rh = 0,
      gh = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        yP: 0
      },
      yh = null,
      Eh = null,
      Vh = null,
      Wh = null;
    const Oh = new WeakMap;
    let fh = null,
      Gh = null,
      wh = !1,
      Yh = null,
      ih = null,
      mb = null,
      Hb = () => {},
      Ub = null,
      db = null,
      xb = null,
      Ab = 0;
    const Db = new Set;
    let Bb = 0,
      Pb = 0,
      Lb = 0,
      Fb = null,
      hb = null,
      bb = null,
      ab = null,
      kb = -1 / 0,
      Rb = -1 / 0,
      lb = null;
    const Ib = new Set;
    let Nb = !1,
      sb = null;
    const pb = new Map,
      Mb = new Set;
    let Kb = !1,
      Qb = null;
    const qb = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      cb = new class {
        constructor(mm) {
          this.xb = mm, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(mm, Hm) {
          var Um;
          this.joinedAtMs = mm, this.packSinceMs = Hm ? null !== (Um = this.packSinceMs) && void 0 !== Um ? Um : mm : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(mm) {
          this.lostAtMs = mm, this.marksPassed = jd.length
        }
        read(mm, Hm, Um, dm, xm) {
          if (null !== this.lostAtMs) {
            if (null === dm || dm <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (mm <= 0) return null;
          if (this.last = {
              bytes: mm,
              atMs: Um,
              sunShadows: Hm
            }, this.peakBytes = Math.max(this.peakBytes, mm), null === this.joinedAtMs || null === dm || Um - dm > 5e3) return null;
          const Am = od(nd(this.joinedAtMs, Um));
          if (Am <= this.marksPassed) return null;
          this.marksPassed = Am;
          const Dm = xm();
          return null !== Dm && function(mm, Hm) {
            let {
              backend: Um,
              device: dm
            } = mm;
            return "not_ios" !== dm && Hm < 1 / ("rust_webgpu" === Um ? Zd : Cd)
          }(Dm, this.xb) ? {
            mib: ud(mm),
            state: this.state(Dm, Um, Jd)
          } : null
        }
        lossContext(mm, Hm) {
          const {
            last: Um
          } = this;
          return {
            lossMemory: null === Um ? "none" : `${ud(Um.bytes)}:${ud(this.peakBytes)}:${Math.max(0,Math.round(Hm-Um.atMs))}`,
            ...null === mm ? {} : {
              lossPlay: this.state(mm, Hm)
            }
          }
        }
        state(mm, Hm) {
          var Um, dm;
          let {
            backend: xm,
            device: Am,
            reach: Dm,
            pixelN: Bm,
            pixels: Pm,
            samples: Lm
          } = mm, Fm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zd;
          const hm = mm => null === mm ? "none" : String(Math.min(Im.eb, Fm(nd(mm, Hm)))),
            bm = null === Dm ? "pack_off" : "pack_on",
            am = null !== (Um = null === (dm = this.last) || void 0 === dm ? void 0 : dm.sunShadows) && void 0 !== Um ? Um : null,
            km = null === am ? "sun_na" : am ? "sun_on" : "sun_off";
          return `${xm}:${bm}:${[(0,td.l)(Dm),km,Am,Math.min(99,(0,vd.H)(Bm)),Math.min(99.9,Pm/1e6).toFixed(1),Lm,hm(this.joinedAtMs),hm(null===Dm?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let vb = null,
      Xb = null,
      tb = !1,
      jb = Object.assign((mm => (mm[0] !== xP.c.Board && mm[0] !== xP.c.Leaderboard || (tb = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      Zb = () => {},
      Cb = () => {},
      nb = null,
      ob = null;
    const zb = new class {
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
      console.warn(`${AF} chunk cancels from the server this session: ${mm}`)
    }));
    let Jb = 1,
      ub = null,
      Tb = null,
      eb = null,
      Sb = null,
      rb = null,
      gb = null,
      yb = null,
      Eb = null,
      Vb = null,
      Wb = !1,
      Ob = !1,
      fb = 0;
    const Gb = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(mm, Hm) {
          let {
            activated: Um,
            joining: dm,
            joined: xm
          } = Hm;
          if (null !== Um && Um !== this.join && (this.join = Um, this.marked = 0), null === this.join || (null === dm ? !xm : dm !== this.join)) return 0;
          const Am = mm & Tx & ~this.marked;
          return this.marked |= Am, Am
        }
      },
      wb = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(mm, Hm, Um) {
          mm !== this.join && (this.join = mm, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(Hm), this.waitingSinceMs = Um ? Hm : null
        }
        resumed(mm, Hm) {
          this.join === mm && (this.join = Hm)
        }
        hidden(mm) {
          this.endStretch(mm)
        }
        endStretch(mm) {
          null !== this.waitingSinceMs && (this.waitedMs += mm - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let Yb = null,
      ib = !1,
      ma = null,
      Ha = null,
      Ua = null,
      da = null;
    const xa = new Jx.b(new ed.d),
      Aa = new ux.d(new ed.d, {
        request: mm => requestAnimationFrame(mm),
        cancel: mm => {
          cancelAnimationFrame(mm)
        }
      }, (() => {
        Ba && (document.removeEventListener("visibilitychange", ZR), window.removeEventListener("pagehide", CR))
      }));
    let Da = !1,
      Ba = !1,
      Pa = "",
      La = null;
    const Fa = new class {
      constructor(mm) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !mm
      }
      get watching() {
        return null !== this.game
      }
      joined(mm) {
        this.firstSeen ? mm !== this.game && (this.game = null) : null !== mm && (this.firstSeen = !0, this.game = mm)
      }
      frame(mm, Hm) {
        const Um = this.game;
        return null === Um ? null : mm === Um ? (this.game = null, null) : function(mm) {
          const Hm = Dd.sb.PlayerBound | Dd.vb.PlayerChunk;
          return (mm & Hm) === Hm
        }(Hm) ? (this.game = null, Um) : null
      }
    }(ex.e);
    let ha = null,
      ba = !1,
      aa = !1;
    const ka = new class {
        constructor(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yU.h;
          this.Oh = mm, this.hidden = Hm, this.countdown = null, this.stuckJoins = 0, this.KB = null, this.restoringShown = !1, this.published = null
        }
        join(mm) {
          this.end(), this.countdown = new yU.c(15e3, (() => {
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
          this.restoringShown = mm, this.show(this.KB)
        }
        show(mm) {
          this.KB = mm;
          const Hm = this.restoringShown ? null : mm;
          Hm !== this.published && (this.published = Hm, this.Oh(Hm))
        }
      }((mm => {
        Pm.l.Oh(Rm.e, mm)
      })),
      Ra = new class {
        constructor(mm) {
          this.Oh = mm, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(mm, Hm) {
          this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
            Hm() && this.deviceLost()
          })), mm.addEventListener("webglcontextrestored", (() => {
            Hm() && (this.lossPending = !1)
          })))
        }
        frame(mm, Hm, Um) {
          (0, NU.e)(mm) && (this.lossPending = !1);
          const dm = Um - this.lastFrameMs;
          this.lastFrameMs = Um, this.lossPending && Hm && (0, NU.i)(mm) ? (null === this.undrawnSinceMs || dm > 1e3) && (this.undrawnSinceMs = Um) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Um - this.undrawnSinceMs >= 2e3)
        }
        hold(mm) {
          this.held = mm, this.show(mm || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(mm) {
          mm !== this.shown && (this.shown = mm, this.Oh(mm))
        }
      }((mm => {
        Pm.l.Oh(Rm.l, mm), ka.restoring(mm)
      }));
    jU.d.setGameInView(gR);
    const la = new class {
        constructor(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = mm, this.now = Hm, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(mm, Hm) {
          this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
            Hm() && this.contextLost()
          })), mm.addEventListener("webglcontextrestored", (() => {
            Hm() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(mm, Hm) {
          (0, NU.i)(mm) && Hm && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(mm) {
          const Hm = this.lastRestore;
          return null !== Hm && mm - Hm.atMs < 3e4 ? Hm : null
        }
        contextRestored() {
          const mm = this.take();
          if (null === mm) this.lastRestore = null;
          else {
            var Hm, Um;
            const dm = this.unheldRestore(mm.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.firstLostAtMs) && void 0 !== Hm ? Hm : mm.lostAtMs,
              asked: null !== (Um = null === dm || void 0 === dm ? void 0 : dm.asked) && void 0 !== Um && Um || mm.asked
            };
            const xm = mm.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${xm}_${mm.delay}`, `WebGL2 context restored (${xm}, wasm${(0,MU.f)()})`)
          }
        }
        gaveUp() {
          const mm = this.take();
          if (null !== mm) {
            var Hm;
            const Um = this.unheldRestore(mm.lostAtMs),
              dm = null === Um ? mm.delay : (0, pU.l)(this.now() - Um.firstLostAtMs),
              xm = mm.asked || null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.asked) && void 0 !== Hm && Hm ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${xm}_${dm}`, `WebGL2 context not restored: rejoining (wasm${(0,MU.f)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const mm = this.lostAtMs;
          return null === mm ? null : (this.lostAtMs = null, {
            lostAtMs: mm,
            delay: (0, pU.l)(this.now() - mm),
            asked: this.asked
          })
        }
      }(hx.reportRenderRecovery),
      Ia = new class {
        constructor(mm) {
          var Hm, Um, dm, xm;
          this.deps = mm, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Hm = mm.storage) && void 0 !== Hm ? Hm : Vm.i, this.now = null !== (Um = mm.now) && void 0 !== Um ? Um : performance.now.bind(performance), this.wallNow = null !== (dm = mm.wallNow) && void 0 !== dm ? dm : Date.now, this.setTimer = null !== (xm = mm.setTimer) && void 0 !== xm ? xm : (mm, Hm) => {
            setTimeout(mm, Hm)
          }
        }
        watch(mm, Hm) {
          this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
            Hm() && this.lost()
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
            Hm = ++this.generation;
          this.setTimer((() => {
            Hm === this.generation && this.end("restored", mm)
          }), 3e4)
        }
        reload(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Hm ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void mm();
          this.heldReload = mm, this.deps.hold(!0);
          const Um = ++this.generation,
            dm = () => this.lastLostAtMs + kU.b + 5e3,
            xm = () => {
              this.setTimer(Am, Math.max(0, Math.min(5e3, dm() - this.now())))
            },
            Am = () => {
              Um === this.generation && (this.deps.probe() ? this.release("cleared_reload", mm) : this.now() >= dm() ? this.release("gave_up", mm) : xm())
            };
          xm()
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
          const Hm = (0, XU.e)(this.storage);
          null !== Hm && this.writeMarker(mm ? {
            lostAt: Hm.lostAt
          } : {
            ...Hm,
            leftAt: this.wallNow()
          })
        }
        release(mm, Hm) {
          this.end(mm), Hm()
        }
        end(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Um = this.firstLostAtMs;
          if (this.clear(), null !== Um) {
            const {
              code: dm,
              message: xm
            } = (0, XU.h)(mm, Hm - Um);
            this.deps.report(dm, xm)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(XU.c)
        }
        writeMarker(mm) {
          this.storage.setItem(XU.c, mm)
        }
      }({
        report: hx.reportRenderRecovery,
        probe: () => tU("rust_webgl1" === (0, NB.T)()),
        hold: mm => {
          Ra.hold(mm)
        }
      });
    let Na = !1,
      sa = !0,
      pa = null,
      Ma = null,
      Ka = 0,
      Qa = !1,
      qa = !1,
      ca = null,
      va = null,
      Xa = null,
      ta = !1,
      ja = null,
      Za = 0;

    function Ca() {
      if (null === ub) return null;
      const {
        canvas: mm,
        element: Hm,
        backend: Um
      } = ub, dm = {
        canvas: Hm,
        renderer: wU.c[Um]
      };
      return mm === Hm ? dm : {
        ...dm,
        contextEvents: mm,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: mm
      }
    }

    function na() {
      return ZF ??= Promise.all([Um.e(227), Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(291), Um.e(123), Um.e(316), Um.e(312), Um.e(113), Um.e(290), Um.e(60), Um.e(205), Um.e(349), Um.e(311), Um.e(85)]).then((() => Um(55324))).then((mm => (jF = mm, Object.assign(globalThis, {
        bloxdPreviewPage: mm.pagePreviews()
      }), mm)), (mm => {
        throw ZF = null, mm
      })), ZF
    }

    function oa() {
      return tF ??= Um.e(83).then((() => Um(56146))).catch((mm => {
        throw tF = null, new HH.b(mm)
      })), tF
    }
    class za {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(mm) {
        return null !== this.host ? mm(this.host) : na().then((Hm => (this.host ??= new Hm.WasmPreviewHost(Hm.pagePreviews()), mm(this.host))))
      }
      openMob(mm) {
        return this.open((Hm => Hm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((Hm => Hm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((Hm => Hm.openMobLineup(mm)))
      }
      openCharacter(mm, Hm) {
        return this.open((Um => Um.openCharacter(mm, Hm)))
      }
    }

    function Ja() {
      XF || (XF = !0, DB.h.setHost(new za), (0, Rx.l)(), iD.h.setFollower(ik), Object.assign(globalThis, {
        bloxdPreviews: DB.h
      }))
    }

    function ua() {
      na().then((mm => {
        mm.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Ta() {
      let mm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (vF) return;
      vF = !0, Na = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), sa = !Na, console.info(`${AF} starting`), Na && !(0, Sd.f)(window.location.pathname) || tR(), cF || (cF = !0, (0, Rm.Eb)(new OU(hk, sk, Ca)), (0, am.r)(new fU), (0, Rm.Ab)(new GU((() => performance.now() - Qh))), (0, Rm.sb)()), Na && Pm.l.subscribe("appManagerUpdated|gameState", Fk), Ja(), (0, hx.setCrashScreen)(fR), (0, rD.m)(), (0, FU.j)();
      let Hm = null;
      try {
        Hm = mF("kuum971n04", (() => {
          var mm, Hm;
          return null !== (mm = null === (Hm = WF) || void 0 === Hm ? void 0 : Hm.ws) && void 0 !== mm ? mm : null
        }), mm, "phrgqyitjf")
      } catch (dm) {
        console.error(`${AF} probes`, dm)
      }
      const Um = function() {
        const mm = (0, ND.o)(),
          Hm = (0, ND.k)();
        let Um = !1;
        return dm => {
          mm && !Um && (Um = !0, (0, hx.reportStaleBuildReload)(mm, Hm, dm))
        }
      }();
      HR(), Na || function() {
        const mm = function(mm) {
          var Hm;
          const Um = new URLSearchParams(mm),
            dm = Um.get("game");
          return dm ? {
            game: dm,
            lobby: null !== (Hm = Um.get("lobby")) && void 0 !== Hm ? Hm : null
          } : null
        }(window.location.search);
        if (mm) return (0, TH.i)(mm.game) && HR().request(), void ga(mm.game, mm.lobby);
        const Hm = new URLSearchParams(window.location.search).get("ws");
        if (!Hm) return;
        gF.then((mm => {
          mm && async function(mm, Hm) {
            try {
              await (0, HH.l)(mm), Yh = qk(new WebSocket(Hm)), null !== Yh && mB.e.setGame(null), Sa()
            } catch (dm) {
              console.error(`${AF} ?ws=${Hm} did not attach`, dm)
            }
          }(mm, Hm)
        }))
      }(), ca = Hm, ea(Hm, Um)
    }

    function ea(mm, Hm) {
      (async function(mm) {
        var Hm, dm, xm, Am, Dm, Bm;
        Za > 0 && (Zm = Za, Cm = performance.now(), Qm = null, qm = null, Xm = "previews", tm = null, jm = !1, (0, hx.setCrashCoreRecycles)(Za));
        if ("undefined" === typeof WebAssembly) return rk("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const Lm = (0, NB.ob)();
        let Fm = await (0, NB.hb)();
        const hm = yk(Fm) ? Ek(Fm, Lm) : null,
          bm = null === hm ? null : (0, vB.d)(hm.saysBlocked, Date.now());
        if (null !== hm && null !== bm) {
          const mm = await async function(mm, Hm, Um) {
            const {
              detail: dm,
              details: xm,
              facts: Am
            } = mm;
            let Dm = mm,
              Bm = mm;
            const Pm = "blockLeft" === Hm ? `${dm}; again` : dm;
            console.warn(`${AF} ${Pm}: waiting for a WebGL context`);
            const Lm = performance.now(),
              Fm = await async function(mm) {
                let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MB,
                  Um = 0,
                  dm = !1,
                  xm = !1,
                  Am = null,
                  Dm = () => {};
                const Bm = () => {
                    var mm;
                    null === (mm = Am) || void 0 === mm || mm.abort(), Am = null
                  },
                  Pm = () => {
                    const Hm = new AbortController;
                    Am = Hm, mm.showScreen(Hm.signal, xm).then((mm => {
                      Hm.signal.aborted || (Am === Hm && (Am = null), dm ||= !mm, xm = !0, Dm())
                    }))
                  };
                let Lm = 0;
                try {
                  for (; Lm < Hm.length;) {
                    var Fm, hm, bm;
                    const xm = null !== (Fm = null === (hm = mm.timeLeftMs) || void 0 === hm ? void 0 : hm.call(mm)) && void 0 !== Fm ? Fm : 1 / 0;
                    if (xm <= 0) break;
                    null === Am && Pm();
                    const am = new AbortController;
                    if (Dm = () => {
                        am.abort()
                      }, await mm.sleep(Math.min(Hm[Lm], xm), am.signal), dm) return {
                      picked: null,
                      tries: Um,
                      gaveUp: !1
                    };
                    am.signal.aborted || Lm++, Um++;
                    const km = await mm.repick();
                    if (dm) return {
                      picked: null,
                      tries: Um,
                      gaveUp: !1
                    };
                    if (null !== km) return {
                      picked: km,
                      tries: Um,
                      gaveUp: !1
                    };
                    null !== (bm = mm.screenOutdated) && void 0 !== bm && bm.call(mm) && Bm()
                  }
                  return {
                    picked: null,
                    tries: Um,
                    gaveUp: !0
                  }
                } finally {
                  Bm()
                }
              }({
                sleep: (mm, Hm) => (0, BU.c)(mm, Hm).catch((() => {})),
                timeLeftMs: "blockLeft" === Hm ? () => (0, vB.k)(Date.now()) : void 0,
                repick: async () => {
                  const mm = await (0, NB.qb)();
                  if (!yk(mm)) return {
                    Mk: mm
                  };
                  const Hm = Ek(mm, Um);
                  return Hm.saysOff && !Dm.saysOff && (Dm = Hm), null
                },
                screenOutdated: () => Bm !== Dm,
                showScreen: (mm, Hm) => {
                  Bm = Dm;
                  const Um = (0, vH.m)("blockedAfterLoss" === Dm.decline ? "graphicsLost" : "noContext", (0, KB.c)(), {
                    stillNone: Hm,
                    keepsTrying: !Dm.saysOff,
                    framed: (0, gd.e)()
                  });
                  return (0, hx.reportNoGraphicsScreen)(Um, "waiting"), zH({
                    ...Um,
                    cancel: Na ? Um.cancel : null
                  }, mm)
                }
              }), hm = String(Math.round(performance.now() - Lm));
            if (null === Fm.picked) {
              const mm = Fm.gaveUp ? "waited" : "left";
              return (0, hx.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: Fm.tries,
                detail: `${Pm}; ${mm}`,
                details: {
                  ...xm,
                  waitedMs: hm
                },
                facts: Am
              }), Fm.gaveUp ? {
                gaveUp: Dm
              } : ((0, aH.h)("/"), null)
            }
            const {
              Mk: bm
            } = Fm.picked;
            if (!(0, pd.D)(bm)) {
              var am;
              const mm = null !== (am = null === bm || void 0 === bm ? void 0 : bm.backend) && void 0 !== am ? am : "none";
              (0, hx.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: Fm.tries,
                detail: Pm,
                details: {
                  ...xm,
                  backend: mm,
                  waitedMs: hm
                },
                facts: Am
              }), null !== bm && (0, NB.nb)(bm.backend)
            }
            return Fm.picked
          }(hm, bm, Lm);
          if (null === mm) return null;
          if ("gaveUp" in mm) return (0, hx.setCrashBackend)("unsupported"), rk("browser", {
            ...mm.gaveUp,
            details: {
              ...mm.gaveUp.details,
              afterWait: "true"
            }
          }, !0), null;
          Fm = mm.Mk
        }
        const am = await async function(mm, Hm) {
          const Um = (0, pd.D)(mm) ? Ek(mm, Hm) : null;
          if (null === Um || void 0 === Um || !Um.retries) return mm;
          console.warn(`${AF} ${Um.detail}: picking again in ${gk} ms`), await new Promise((mm => {
            setTimeout(mm, gk)
          }));
          const dm = await (0, NB.qb)();
          if (!(0, pd.D)(dm)) {
            var xm;
            (0, hx.reportNoBackendRetry)("reprobed", Um.decline, Um.detail, {
              ...Um.details,
              backend: null !== (xm = null === dm || void 0 === dm ? void 0 : dm.backend) && void 0 !== xm ? xm : "none"
            }, Um.facts), null !== dm && (0, NB.nb)(dm.backend)
          }
          return dm
        }(Fm, Lm);
        if ((0, hx.setCrashBackend)((0, pd.D)(am) ? "unsupported" : null !== (Hm = null === am || void 0 === am ? void 0 : am.backend) && void 0 !== Hm ? Hm : "none"), (0, pd.D)(am)) return function(mm) {
          const {
            decline: Hm,
            detail: Um,
            details: dm,
            facts: xm,
            retries: Am
          } = mm;
          if (Am && (0, GH.k)()) return (0, hx.reportNoBackendRetry)("reload", Hm, Um, dm, xm), void Ok(`${Um}, again after ${gk} ms`);
          rk("browser", Am ? {
            ...mm,
            details: {
              ...dm,
              afterReload: String(GH.A)
            }
          } : mm)
        }(Ek(am, Lm)), null;
        if ((0, aA.q)("render")) try {
          const {
            startRenderDebug: mm
          } = await Promise.all([Um.e(106), Um.e(67)]).then((() => Um(8259)));
          mm(am)
        } catch (fH) {
          console.warn("The render debug topic didn't load", fH)
        }
        if ((0, aA.q)("renderlite")) try {
          const {
            startRenderLite: mm
          } = await Promise.all([Um.e(347), Um.e(68)]).then((() => Um(56157)));
          Sb = mm(am)
        } catch (fH) {
          console.warn("The renderlite debug topic didn't load", fH)
        }
        if ((0, aA.q)("stall")) try {
          const {
            startStallDebug: mm
          } = await Um.e(77).then((() => Um(56163)));
          rb = mm()
        } catch (fH) {
          console.warn("The stall debug topic didn't load", fH)
        }
        if ((0, aA.q)("spawn")) try {
          const {
            SpawnDebug: mm
          } = await Um.e(76).then((() => Um(56167)));
          gb = new mm({
            position: LR,
            chunkLoaded: (mm, Hm, Um) => {
              var dm, xm;
              return null !== (dm = null === (xm = (0, HH.h)()) || void 0 === xm ? void 0 : xm.chunks.isLoaded(mm, Hm, Um)) && void 0 !== dm && dm
            }
          })
        } catch (fH) {
          console.warn("The spawn debug topic didn't load", fH)
        }
        if ((0, aA.q)("playercount")) try {
          const {
            startPlayerCountDebug: mm
          } = await Promise.all([Um.e(348), Um.e(66)]).then((() => Um(56173)));
          mm()
        } catch (fH) {
          console.warn("The playercount debug topic didn't load", fH)
        }
        if ((0, aA.q)("renderprobe")) try {
          const {
            startRenderProbe: mm
          } = await Um.e(69).then((() => Um(56177)));
          mm(am)
        } catch (fH) {
          console.warn("The renderprobe debug topic didn't load", fH)
        }
        if ("webgl" === (null === am || void 0 === am ? void 0 : am.backend) && Na && "address" !== GH.p.reason) {
          const mm = (0, RD.b)(am);
          null !== mm && (0, wH.i)(mm)
        }
        const km = null !== (dm = null === am || void 0 === am ? void 0 : am.backend) && void 0 !== dm ? dm : null;
        qb.adapter = null !== (xm = null === am || void 0 === am ? void 0 : am.adapter) && void 0 !== xm ? xm : null, qb.boundAtMs = null, jh = null, qb.indirectHangs = null, qb.restoresSkipped = null;
        const lm = !(0, pd.Rb)();
        vb = mm => {
          aR(mm, Ad.id.WEBGPU, cU.c.losses, Ad.id.LOST, lm, km)
        }, null === am || (0, pd.W)(am.reason) || console.info(`${AF} drawing with ${am.backend}: ${am.reason}`);
        const Im = (0, NB.R)();
        om("previews"), yF(!0), (0, HH.u)((mm => {
          try {
            null !== km && (nb = mm.startSkyFeed, wk(), function(mm) {
              var Hm, Um;
              jb = mm.rasterText, mb = mm.setTextLocalPlayer, Hb = mm.reloadTextImages, mm.setTextLocalPlayer(null !== (Hm = null === (Um = ih) || void 0 === Um ? void 0 : Um.info.playerDbId) && void 0 !== Hm ? Hm : null), Zb = mm.drainTextRerasters, Cb = mm.loadTextIcons, mm.warmText((() => Wb)), mm.textChanged(tb), Wb && setTimeout(Cb, 0)
            }(mm), ob = mm.startShellAnalytics, BR())
          } finally {
            qa || (yb = mm.followMenuPrefs({
              setSoundPrefs: Mk,
              setEnvPrefs: Kk,
              setUiPrefs: pk,
              setLookPrefs: Qk
            }), Eb = mm.watchTouchWalkKeys(HH.h))
          }
        })), (0, HH.n)(JF).catch((mm => {
          console.warn(`${AF} the game code did not load: a join asks again`, mm)
        }));
        const Nm = (0, NB.s)(am);
        Nm.catch((() => {}));
        const sm = "webgl" === km ? (0, WB.f)() : null;
        null !== sm && (0, WB.c)(sm).catch((mm => {
          console.warn(`${AF} WebGL2's ${sm} look did not download: a join asks again`, mm)
        }));
        let pm, Mm, Km, cm = null;
        "loading" === (0, SH.z)() && (Jm(), om("load"));
        try {
          const mm = null === km ? null : await (await na()).pagePreviews().beginSession();
          var nm, um;
          if (pm = function(mm) {
              const Hm = null !== mm && void 0 !== mm ? mm : document.createElement("canvas");
              Hm.id = "wasm-game-canvas", (0, uB.l)();
              const Um = (0, WU.f)(),
                dm = (0, WU.h)(Um);
              Hm.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, vd.g)(Hm, dm), (0, WU.e)(Hm, Um), Hm.width = dm.bufferWidth, Hm.height = dm.bufferHeight;
              const xm = document.createElement("div");
              return xm.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", xm.append(Hm), bk(xm, sa), pa = xm, document.body.append(xm), Hm
            }(mm), ({
              surface: Mm,
              mid: cm
            } = CA(pm, (0, qx.e)(), "webgl" === km, null === mm && null === (0, NB.Z)())), null !== km)(0, qx.p)(null !== (nm = null === (um = cm) || void 0 === um ? void 0 : um.outcome) && void 0 !== nm ? nm : null);
          Ma = {
              surface: Mm,
              backend: km
            }, la.watch(Mm, gR), Ia.watch(Mm, gR), jU.d.watch(Mm, NB.T),
            function(mm) {
              if (dl.has(mm)) return;
              dl.add(mm), mm.addEventListener("webglcontextlost", (() => {
                var Hm;
                if (!Hl(mm)) return;
                const Um = null !== Wh && uR(),
                  dm = null === (Hm = window.bloxdRenderDebug) || void 0 === Hm ? void 0 : Hm.vaos;
                setTimeout((() => {
                  var mm, Hm, xm, Am;
                  null === (mm = Sb) || void 0 === mm || mm.glContextLost(Um, dm, null !== (Hm = null !== (xm = ml()) && void 0 !== xm ? xm : null === (Am = iR()) || void 0 === Am ? void 0 : Am.horizontal) && void 0 !== Hm ? Hm : null)
                }), 0)
              }))
            }(Mm), Mm.addEventListener("webglcontextrestored", Ul);
          const Hm = Mm;
          Ra.watch(Mm, (() => Hl(Hm)))
        } catch (iH) {
          return em("fetch"), await pl({
            site: FF,
            error: iH
          }, (() => {
            (0, hx.showUnsupported)((0, vH.q)("fetch"), nP.g.fetch, `the previews did not load: ${String(iH)}`)
          })), null
        }
        Jm(), om("loading" === (0, SH.z)() ? "load" : "build");
        try {
          Km = await Nm
        } catch (iH) {
          return em("fetch"), await pl({
            site: FF,
            error: iH
          }, (() => {
            (0, hx.showUnsupported)((0, vH.q)("fetch"), nP.g.fetch, `the ${null!==km&&void 0!==km?km:"client"} build did not load: ${String(iH)}`)
          })), null
        }
        const Tm = (0, NB.l)(),
          Sm = !Tm && !0 !== Vm.i.getItem(DF),
          rm = !Tm && "loading" === (0, SH.z)();
        om("load"), await (0, sB.e)(Km, {
          reloadFailedDownload: Sm
        }), rm && !(0, SH.V)() && await (0, sB.e)(Km, {
          reloadFailedDownload: Sm
        });
        let gm = !1,
          Em = !1;
        const Wm = (0, SH.p)();
        if (!(0, SH.V)() && ("compile" === Wm || "instantiate" === Wm) && (0, SH.Q)()) {
          const mm = (0, SH.f)();
          console.warn(`${AF} the wasm client did not ${Wm} here (${mm}): loading it again`);
          const Hm = await async function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pB,
              Um = !1,
              dm = 0;
            for (const xm of Hm) {
              if (!mm.retryable()) break;
              if (mm.outOfMemory() && (Um = !0, "spent" === mm.stepDownMemory())) return {
                recovered: !1,
                tries: dm,
                outOfMemory: Um,
                spent: !0
              };
              if (await mm.sleep(xm), dm++, await mm.retry()) return {
                recovered: !0,
                tries: dm,
                outOfMemory: Um,
                spent: !1
              }
            }
            return Um ||= mm.outOfMemory(), {
              recovered: !1,
              tries: dm,
              outOfMemory: Um,
              spent: !1
            }
          }({
            sleep: mm => (0, BU.c)(mm),
            outOfMemory: () => (0, Pd.d)((0, SH.l)()),
            retryable: SH.Q,
            stepDownMemory: () => "instantiate" !== (0, SH.p)() || !fk() || (0, Bx.t)() ? "none" : "halve" === (0, Bx.r)() ? "halved" : "spent",
            retry: sB.h
          });
          gm = Hm.outOfMemory, Em = Hm.spent;
          const {
            tries: Um,
            recovered: dm
          } = Hm, xm = dm ? mm : (0, SH.f)();
          (0, hx.reportLoadRecovery)({
            step: "load",
            stage: Wm,
            oom: gm,
            outcome: dm ? "recovered" : "gaveUp",
            tries: Um,
            detail: xm
          })
        }
        Qm ??= performance.now();
        const Om = uF;
        if (!(0, SH.V)()) {
          (0, SH.R)() && "compile" !== Wm && "instantiate" !== Wm && Vm.i.setItem(DF, !0);
          const mm = (0, SH.p)();
          if (em("instantiate" === mm || null === mm ? `instantiate_${zm((0,SH.l)())}` : mm), "call" === mm) OR({
            site: Td.s,
            error: (0, SH.l)(),
            header: null
          }, Om);
          else {
            const Hm = null !== mm && void 0 !== mm ? mm : "instantiate",
              Um = () => {
                (0, hx.showUnsupported)((0, vH.q)(Hm), nP.g[Hm], (0, SH.f)())
              },
              dm = "compile" === Wm || "instantiate" === Wm ? Wm : mm;
            if ("compile" === dm || "instantiate" === dm) {
              const mm = gm || (0, Pd.d)((0, SH.l)());
              if (Na && (mm && fk() ? !Em && "spent" !== (0, Bx.r)(Date.now(), !0) : (0, GH.k)())) {
                const Hm = (0, SH.f)();
                return (0, hx.reportLoadReload)((0, vH.q)(dm), nP.g[dm], Hm), Ok(`the wasm client ${mm?"ran out of memory to":"did not"} ${dm} here (${Hm})`), null
              }(0, hx.showUnsupported)(mm ? "memory" : (0, vH.q)(dm), nP.g[dm], (0, SH.f)())
            } else if ("fetch" === Hm) {
              const mm = [Km.url().href, OH.f.url().href];
              await pl({
                site: FF,
                error: (0, SH.f)(),
                urls: mm
              }, (() => {
                Um()
              }))
            } else Um()
          }
          return null
        }
        0 === Za && (0, gH.Q)(Km.url()) && (0, hx.reportUnstreamedCoreLoad)();
        const fm = (0, SH.D)();
        let Gm, wm = Om;
        om("core");
        try {
          wm = {
            ...Om,
            wasm: fm.Ha()
          };
          const {
            mk: mm
          } = Km.bindings, Hm = mm.zW();
          if (Hm !== Ad.E) return em("core_other"), OR({
            site: Td.c,
            error: `core ABI ${Hm}, page ABI ${Ad.E}`,
            header: null
          }, wm), null;
          const [Um, dm] = (0, Ad.Ne)();
          Gm = new mm(Um, dm), va = Gm
        } catch (iH) {
          return em(`core_${zm(iH)}`), OR({
            site: Td.c,
            error: iH,
            header: null
          }, wm), null
        }
        em("ok"), uF = wm, TF = Km.bindings;
        const Ym = new Td.f(Gm, SH.s, {
          onCrash: mm => {
            var Hm;
            null === (Hm = Sb) || void 0 === Hm || Hm.crashed(mm),
              function(mm, Hm, Um, dm) {
                if ("webgpu" !== Hm || (0, NB.g)()) return !1;
                const xm = (0, pd.Xb)(mm.site, mm.error);
                if (null === xm) return !1;
                if (null !== (0, pd.Jb)(xm, dm, (0, Qd.b)(mm.error))) return (0, hx.countRenderLost)(xm, mm.error, qb), !1;
                return kU.G.reloaded(null, !1), (0, hx.reportRenderReload)("webgpu", "start_failed" === xm ? 0 : 1, Um, {
                  cause: xm,
                  error: mm.error,
                  context: qb,
                  session: Al(null),
                  hiddenRestores: cU.c.restored
                }), kR(), !0
              }(mm, km, wm, lm) || OR(mm, wm)
          },
          onNetEvent: bR,
          onReconnectGrace: Tk,
          onJoinPreloadEnded: uk,
          onCoreErrors: (mm, Hm) => {
            var Um, dm;
            let xm, Am, Dm = 0;
            if (void 0 !== mm.find((mm => {
                let {
                  code: Hm
                } = mm;
                return Hm === Ad.Q.RenderDeviceLost
              })) && ((0, NB.H)(), (0, RU.f)(), (0, WH.i)((0, kU.j)((0, bU.i)())), Ra.deviceLost(), Am = cb.lossContext(xl(km), performance.now()), cb.lost(performance.now()), "webgpu" === km)) {
              const mm = (0, Qd.f)(Xb);
              Am = {
                ...Am,
                ...qd({
                  lost: mm,
                  nowMs: performance.now(),
                  drewAtMs: jh,
                  visibilityChangedAtMs: (0, bU.f)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(th) ? th : null
                })
              }, kU.G.lost(), Dm = cU.c.lost(TF, null === mm || void 0 === mm ? void 0 : mm.message) ? cU.c.restored : 0, xm = Dm > 0 ? `hiddenRestore${Dm}` : void 0
            }
            null === (Um = Sb) || void 0 === Um || Um.coreErrors(mm);
            const Bm = () => {
              (0, hx.reportCoreErrors)(mm, Hm, wm, ((mm, Hm) => {
                var Um, dm, xm;
                return mm === Ad.Q.EnvUnknownSky ? (0, hx.unknownSkyWords)(YH.c.get("skyBox")) : mm === Ad.Q.RenderDeviceLost ? (0, hx.deviceLossWords)(Hm, qb.boundAtMs, performance.now(), Dm, (0, WH.f)()) : mm === Ad.Q.PresentationStateFull ? (0, HB.f)(Hm) : (0, gU.A)(null === (Um = Xb) || void 0 === Um ? void 0 : Um.eW(mm, Hm), null !== (dm = null === (xm = Rh) || void 0 === xm ? void 0 : xm.implInJoinedGame()) && void 0 !== dm ? dm : null)
              }), xm, Am)
            };
            mm.some((mm => {
              let {
                code: Hm
              } = mm;
              return Hm === Ad.Q.EnvUnknownSky
            })) ? queueMicrotask(Bm) : Bm(), null === (dm = Rh) || void 0 === dm || dm.coreErrors(mm)
          },
          onRenderReload: (mm, Hm, Um) => {
            aR(Ym, mm, Hm, Um, lm, km)
          },
          onEnvEvent: mm => {
            var Hm;
            mm.kind === Ad.gb.SkyImages ? null === (Hm = Fh) || void 0 === Hm || Hm.onEvent(mm.payload) : mm.kind === Ad.gb.EnvLighting && (hh = 1 === mm.payload[0])
          },
          onImages: mm => {
            var Hm;
            null === (Hm = bh) || void 0 === Hm || Hm.onEvent(mm)
          },
          onModelRequest: mm => {
            var Hm;
            null === (Hm = Bh) || void 0 === Hm || Hm.request(mm)
          },
          onModelTaken: (mm, Hm) => {
            var Um;
            null === (Um = Bh) || void 0 === Um || Um.taken(mm, Hm)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(mm, Hm) {
                const Um = zF;
                if (null === Um || mm.isStopped) return;
                Um.restore((mm => {
                  (0, hx.reportTerrainTextureFailure)(mm, Hm)
                })).then((Hm => {
                  !1 !== Hm || mm.isStopped ? !0 === Hm && console.info(`${AF} terrain textures handed over again after the renderer lost them`) : console.warn(`${AF} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ym, wm)
            }))
          },
          onKeepAlive: mm => {
            const Hm = null === Wh ? void 0 : Oh.get(Wh);
            void 0 !== Hm && cD(Hm, mm)
          },
          onSends: () => {
            ! function(mm) {
              const Hm = performance.now();
              if (mm.forEachNetOut(SR), JR(mm), (0, Td.N)(mm, {
                  worldgen: fF,
                  mesh: iF
                }), null !== Tb) try {
                Tb.sendsWent(mm, Hm, performance.now())
              } catch (iH) {
                hR(iH)
              }
            }(Ym)
          }
        }, "webgpu" === km);
        if (CF = Ym, null === (Am = EU.wasmNetReady) || void 0 === Am || Am.call(EU, (() => Ym.isStopped ? 0 : Ym.netKeptFrames)), null !== mm) {
          Ym.setAntiCheatProbes(GL(SH.s, mm.checks)), mm.watchHeld(YL.CoreFrame, (() => Ym.frame)), mm.watchHeld(YL.GlueFrame, (() => Gm.frame));
          const Hm = function(mm, Hm) {
            const Um = new wL(Hm);
            let dm = !1;
            Um.Rb(mm.Rb());
            const xm = (0, QD.fb)((() => {
              Um.Rb(mm.Rb())
            }), iL);
            let Am = 6 * (0, QD.Y)() | 0;
            const Dm = () => {
              ++Am < 6 || (Am = 0, mm.checks.stackCheck() && (dm = !0))
            };
            (0, hL.i)(Dm);
            const Bm = () => {
              const Hm = mm.checkPadCall();
              0 !== Hm && Um.setFlags(Hm)
            };
            return (0, FL.j)(Bm), {
              onSend: Dm,
              beforeFrame: () => {
                dm && Um.originStackHit() && (dm = !1)
              },
              onEvent: Hm => {
                const dm = mm.checkEvent(Hm);
                Um.value(Ad.t.ProbeUsedProp, mm.usedProp()), 0 !== dm && Um.setFlags(dm)
              },
              stop: () => {
                (0, QD.hb)(xm), (0, hL.e)(Dm), (0, FL.f)(Bm)
              }
            }
          }(mm, ((mm, Hm, Um) => {
            let dm = !1;
            return hl(Ym, (() => {
              dm = Ym.rings.input.writeRecord(Ad.Db.AntiCheat, mm, Hm, Um, 0)
            })), dm
          }));
          Ym.isStopped ? Hm.stop() : Ah = Hm
        }
        QF = (mm, Hm, Um) => Ym.rings.cmd.writeCmd(mm, Hm, Um), qF = mm => Ym.rings.cmd.growForCmd(mm), Th = !1, wk(), (0, HH.x)(Ym, {
          core: Gm,
          memory: SH.s,
          staleOr: (mm, Hm, Um, dm) => pl({
            site: mm,
            error: Hm
          }, Um, dm),
          reportReplayFault: (mm, Hm) => {
            (0, hx.reportReplayFault)(mm, Hm, uF)
          },
          reportCameraFault: mm => {
            (0, hx.reportCameraDirectorFault)(mm, uF)
          },
          audio: JF,
          options: YH.c,
          onNetEvent: bR,
          sessionInfo: mm => {
            var Hm;
            return (null === (Hm = ih) || void 0 === Hm ? void 0 : Hm.conn) === mm ? ih.info : null
          },
          onEventOverflow: Pk,
          replayShaderPack: mm => {
            var Hm;
            null === (Hm = Rh) || void 0 === Hm || Hm.replay(mm)
          },
          hasPackModel: mm => {
            var Hm, Um;
            return null !== (null !== (Hm = null === (Um = Yk()) || void 0 === Um ? void 0 : Um.modelUrl(mm)) && void 0 !== Hm ? Hm : null)
          },
          connectionSuspended: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = db) || void 0 === Hm ? void 0 : Hm.resume.isResuming()) && void 0 !== mm && mm
          },
          beforeWrite: () => (!nh && Ym.rings.net.cursor > 0 && NR(Ym, !1, "all"), !Ym.isStopped),
          beforeOp: () => (!nh && Ym.netWrittenSinceFrame > 0 && NR(Ym, !1, "budget"), !Ym.isStopped)
        }), (0, VU.I)({
          lockPointer: () => {
            if (!eA(pm)) return !1;
            try {
              Promise.resolve(pm.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, cH.c)()
          },
          leaveGame: () => {
            Bk()
          },
          canvas: () => pm
        }), Dh = (0, VU.z)((() => {
          var mm;
          const Hm = (0, HH.h)();
          null === (mm = (0, HH.t)()) || void 0 === mm || mm.followCursorAim(!0 === (null === Hm || void 0 === Hm ? void 0 : Hm.isSessionLive) ? Hm : null)
        })), yh && Ym.setUiPrefs(yh);
        Eh && Ym.setEnvPrefs(Eh);
        Vh && Ym.setLookPrefs(Vh);
        const im = oB ? zB(oB.preventMovement) : null;
        im && Nk(im);
        const mH = (0, Bx.l)(),
          UH = (0, Bx.f)(Ym, mH);
        dh = mH.basis, (0, nx.d)((0, lx.e)(null === UH ? null : (0, Dx.k)(UH), (0, lx.g)())), Uh = UH;
        const dH = EH();
        let xH = 1 / 0,
          AH = !0,
          DH = mH.shedFootprintBytes;
        const BH = new SD.e(dH, (() => Gm.Kk()), (mm => {
          Ym.crash(Td.k, mm)
        }));
        mh = BH, Hh = BH, (0, Nx.k)(Pl), null !== UH && BH.setCeiling(Math.min((0, SD.h)(UH), xH, (0, Bx.n)()));
        if (AH) {
          BH.setShed((mm => {
            const Hm = Ym.shedMemory("joinReserve" !== mm && "gcPressure" !== mm);
            return null !== Hm && (null === Uh || Hm < Uh) && (Uh = Hm, (0, nx.d)((0, lx.e)((0, Dx.k)(Hm), (0, lx.g)()))), Hm
          }), ((mm, Hm, Um) => {
            1 === Hm ? (0, hx.reportMemoryShed)(mm, Um, uF) : console.warn(`${AF} wasm memory: shed again (${mm}): shed ${Hm}`, Um.wasmMemoryShed)
          }), (() => Ym.addDistanceInUse())), BH.setShedUntilBallast();
          const mm = (0, pd.ob)(fm),
            Hm = new AP.c(DH, {
              storedChunks: () => Gm.wW(),
              gpuBytes: () => {
                var Hm;
                (0, IB.b)(mm);
                const Um = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.cW()) && void 0 !== Hm ? Hm : 0;
                return function(mm, Hm, Um) {
                  const dm = cb.read(Um, mm.sunShadowsHeld(), performance.now(), jh, (() => xl(Hm)));
                  null !== dm && (0, Rm.y)(dm)
                }(Ym, km, Um), Um
              },
              jsHeapBytes: AP.i,
              jsHeapFloorBytes: (0, AP.g)((0, Kx.b)())
            });
          BH.setFootprint(Hm), (0, xB.k)({
            footprint: () => {
              var mm, Um;
              return null !== (mm = null === (Um = Hm.last()) || void 0 === Um ? void 0 : Um.totalBytes) && void 0 !== mm ? mm : null
            },
            sheds: () => BH.shedCount
          }), (0, Qx.i)("wasm", BH, VR)
        }
        window.addEventListener("pagehide", Fl), document.addEventListener("visibilitychange", QR), window.addEventListener("pagehide", qR), window.addEventListener("pagehide", lR), window.addEventListener("pagehide", IR), !1;
        const [PH, LH] = (0, kx.h)(), FH = (0, xB.d)();
        Vb = (0, lx.k)((mm => {
          const Hm = (0, lx.n)(mm, (0, lx.g)());
          FH.setTarget(Hm);
          const Um = (0, dB.j)(Hm, FH.distanceCeiling());
          return Ym.setChunkAddDistance(Um.horizontal, Um.vertical)
        }), {
          horizontal: PH,
          vertical: LH
        }), Ym.setAmbientOcclusion(!0 !== Vm.f.getItem("disableAmbientOcclusion")), Ym.setPoseLod(!0 !== Vm.f.getItem(ym.eb)), Ym.setReleaseHiddenDayNight(function(mm, Hm, Um) {
          return null !== Um && void 0 !== Um ? Um : "ios" === mm || "rust_webgl1" === Hm
        }((0, sx.pageOperatingSystem)(), (0, NB.T)(), (0, JP.d)())), Ym.setDebugLog(Ad.W.Look, !0), Ym.setDebugLog(Ad.W.CameraSet, !0), (0, BP.startLookDebug)("wasm", {
          look: () => Ym.takeDebugLog(Ad.W.Look),
          cameraSets: () => Ym.takeDebugLog(Ad.W.CameraSet)
        }), (0, YU.y)((() => Ym.takeDebugLog(Ad.W.Break))), (0, aA.q)("remesh") && (Ym.setDebugLog(Ad.W.Remesh, !0), tP((() => Ym.takeDebugLog(Ad.W.Remesh))));
        const hH = function(mm, Hm, Um, dm) {
          const xm = new DD,
            Am = mm => Vm.f.getItem(mm);
          xm.sync(Am, Hm), (0, IU.$)();
          const Dm = (0, Pm.p)("customBindingsChanged", (() => {
            xm.sync(Am, Hm)
          }));
          (0, rx.g)(Hm);
          const Bm = new Set,
            Lm = (0, VU.z)((() => {
              var mm;
              Bm.size > 0 && (0, gx.h)() && !0 === (null === (mm = (0, HH.h)()) || void 0 === mm ? void 0 : mm.localPlayerAlive()) && Pm.l.Oh("usedKeyboard")
            })),
            Fm = wA.c.heldSizer((() => (0, WU.l)(mm))),
            hm = fA(mm, Hm, {
              prevents: mm => xm.prevents(mm) && !(0, gx.G)(),
              keyPressed: mm => {
                xm.moves(mm) && (Bm.add(mm), (0, gx.h)() ? Pm.l.Oh("usedKeyboard") : ex.e && (0, kH.i)(kH.d.get("gameState")) && !(0, gx.q)() && Pm.l.Oh(Rm.fb))
              },
              keyReleased: mm => {
                Bm.delete(mm)
              },
              keysReleased: () => {
                Bm.clear()
              },
              resized: () => {
                PD.m.measure(mm.getBoundingClientRect()), (0, YA.y)()
              },
              sizeCanvas: Fm,
              watchRenderScale: Hm => {
                const Um = (0, WU.p)(mm, Hm),
                  dm = wA.c.onRelease(Hm),
                  xm = GA.b.onRelease(Hm);
                return () => {
                  Um(), dm(), xm()
                }
              },
              coverHeld: () => GA.b.isHeld(),
              touchStarting: () => {
                PD.m.measure(mm.getBoundingClientRect())
              },
              viewShown: Um,
              touchUiShown: () => kH.d.get("isTouchScreen"),
              ctrlCombosAreGames: gx.h,
              inspect: (mm, Hm, Um) => {
                xm.checks(Hm, Um) && dm(mm)
              },
              canLock: () => eA(mm)
            }),
            bm = (0, Gd.e)(Hm);
          return () => {
            Dm(), Lm(), (0, rx.g)(null), bm(), hm()
          }
        }(pm, ((mm, Hm, Um, dm, xm) => {
          hl(Ym, (() => {
            Ym.rings.input.writeRecord(mm, Hm, Um, dm, xm)
          })), !oh && (0, kD.f)(mm, xm) && (0, kD.b)((() => {
            CF !== Ym || qa || Ym.isStopped || !TR() || NR(Ym, !1, "budget", !1)
          }))
        }), (() => sa), (mm => {
          var Hm;
          null === (Hm = Ah) || void 0 === Hm || Hm.onEvent(mm)
        }));
        if (Ym.isStopped) return hH(), null;
        OF = hH;
        const RH = () => !Ym.isStopped && !Qa;
        if (Ym.isStopped) return null;
        Xa = (0, SH.$)((() => {
          "call" === (0, SH.p)() && Ym.crash(Td.s, (0, SH.l)())
        }));
        const lH = (0, Td.P)(Ym.rings.worker, (() => {
          NR(Ym, !1, document.hidden ? "all" : "budget")
        }));
        fF = function(mm, Hm, Um) {
          return bl().then((mm => {
            let {
              prefetchWorldgenWorker: Hm
            } = mm;
            Hm()
          }), (() => {})), new SP({
            module: (0, SH.w)(),
            decodeSettings: mm => {
              const Hm = (0, HH.t)();
              if (null === Hm) throw new Error("no game code to decode the world-gen seed with");
              return Hm.decodeMapSettings(mm)
            },
            loadWorker: al,
            onMapWithoutWorldgen: () => {
              kl((mm => {
                let {
                  stopWorldgenWorkerPrefetch: Hm
                } = mm;
                Hm()
              }))
            },
            onLoadFailed: mm => {
              (0, hx.reportWorldgenLoadFailure)(mm, uF)
            },
            onWorkerLost: (mm, Hm) => {
              !async function(mm, Hm, Um) {
                const dm = mm === uP || mm.startsWith(TP);
                if (!dm || Hm) return void Um.report(dm);
                const xm = () => {
                  Um.report(!0)
                };
                let Am;
                try {
                  Am = await Um.scriptUrl()
                } catch {
                  return void xm()
                }
                await Um.staleOr({
                  site: Td.D,
                  error: new Error(`a world-gen worker's load failed (${mm}): ${Am}`),
                  urls: [Am]
                }, xm)
              }(mm, Hm, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: mm
                  } = await bl();
                  return mm()
                },
                staleOr: (mm, Hm) => pl(mm, Hm, {
                  stillWanted: Um
                }),
                report: Hm => {
                  (0, hx.reportWorldgenWorkerLost)(mm, Hm, uF, {
                    build: (0, ND.k)(),
                    ageMs: (0, Ix.P)()
                  })
                }
              })
            },
            traps: ll,
            onWorkerTrapped: (mm, Hm, Um) => {
              (0, hx.reportWorldgenWorkerTrapped)(mm, Hm, Um, uF)
            },
            onStartTimeout: mm => {
              (0, hx.reportWorkerStartTimeout)(Td.D, mm, uF)
            },
            onGaveUp: mm => {
              (0, hx.reportWorldgenGaveUp)(mm, uF)
            },
            onMemoryStats: mm => {
              var Hm;
              null === (Hm = mh) || void 0 === Hm || Hm.noteWorldgen(mm)
            },
            onMemoryGone: () => {
              var mm;
              null === (mm = mh) || void 0 === mm || mm.worldgenGone()
            },
            write: (Um, dm, xm, Am, Dm) => {
              hl(mm, (() => {
                mm.rings.worker.writeWorkerRecord(Um, dm, xm, 0, Am, Dm) || mm.crash(Td.D, `a world-gen record of kind ${dm} did not fit the worker-in ring`)
              })), Hm()
            }
          })
        }(Ym, lH, RH), iF = function(mm, Hm) {
          return new uD({
            module: (0, SH.w)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: mm
              }, Hm] = await Promise.all([Um.e(59).then((() => Um(56211))), Promise.resolve().then((() => Um(92))).then((mm => {
                let {
                  isMobile: Hm
                } = mm;
                return Hm()
              }), (() => !1))]);
              return {
                create: mm,
                count: (0, LU.d)(Hm),
                maxKeptLightStates: Hm || (0, PU.j)() ? 1 : void 0
              }
            },
            write: (Um, dm, xm, Am, Dm, Bm) => {
              (0, YA.v)(), hl(mm, (() => {
                mm.rings.worker.writeWorkerRecord(Um, dm, xm, Am, Dm, Bm) || mm.crash(Td.n, `a meshing record of kind ${dm} did not fit the worker-in ring`)
              })), Hm()
            },
            onWorkerLost: mm => {
              (0, hx.reportWorkerLost)(Td.n, mm, uF)
            },
            onLightFault: (mm, Hm) => {
              (0, hx.reportLightFault)(mm, Hm, uF)
            },
            onStartTimeout: mm => {
              (0, hx.reportWorkerStartTimeout)(Td.n, mm, uF)
            },
            onMemoryStats: (mm, Hm) => {
              var Um;
              null === (Um = mh) || void 0 === Um || Um.noteMeshWorker(mm, Hm)
            },
            onMemoryGone: mm => {
              var Hm;
              null === (Hm = mh) || void 0 === Hm || Hm.meshWorkerGone(mm)
            },
            fail: (Hm, Um) => {
              const dm = () => {
                mm.crash(Td.n, void 0 === Um ? Hm : new Error(Hm, {
                  cause: Um
                }))
              };
              void 0 !== Um ? pl({
                site: Td.n,
                error: Um
              }, dm) : dm()
            }
          })
        }(Ym, lH), Fk();
        const IH = (0, UB.q)(AU.clientSideServerUrls.staticUrl, {
            onTableFailed: mm => {
              pl({
                site: hx.MODEL_FEED_SITE,
                error: mm
              }, (() => {}), {
                stillWanted: RH
              })
            },
            packUrl: mm => {
              var Hm, Um;
              return null !== (Hm = null === (Um = Yk()) || void 0 === Um ? void 0 : Um.modelUrl(mm)) && void 0 !== Hm ? Hm : null
            }
          }),
          NH = function(mm, Hm, Um) {
            const dm = Um => {
              var dm, xm;
              return null !== (dm = null === (xm = Hm()) || void 0 === xm ? void 0 : xm.drawnUrl(Um)) && void 0 !== dm ? dm : mm.url(Um)
            };
            return (0, iD.m)((0, gD.p)(dm), Um)
          }(IH, (() => Bh), Yk),
          sH = FH.sessionPace(),
          pH = new gD.h(NH, (mm => {
            console.warn(`${AF} image ${mm.key.kind}:${mm.key.index}:${mm.key.word} failed`, mm.error)
          }), {
            pace: sH
          });
        bh = pH, ah = new GD(Ym, NH, ((mm, Hm) => {
          void 0 === Hm ? console.warn(`${AF} ${mm}`) : mR(mm, Hm)
        }));
        const MH = new YD.i(IH, function(mm, Hm) {
          let dm = !1,
            xm = null,
            Am = null;
          const Dm = {
              onUnavailable: (Um, dm) => {
                Am ??= pl({
                  site: hx.MODEL_POOL_SITE,
                  error: Um,
                  urls: dm
                }, (() => {
                  (0, hx.reportModelPoolFailure)(Um, mm)
                }), {
                  stillWanted: Hm
                })
              },
              onWorkerLost: Hm => {
                (0, hx.reportWorkerLost)(hx.MODEL_POOL_SITE, Hm, mm)
              },
              onModuleRetry: (Hm, Um) => {
                (0, hx.reportModelsModuleRetry)(Hm, Um, mm)
              }
            },
            Bm = Um.e(61).then((() => Um(56220))).then((mm => {
              let {
                pageModelPool: Hm
              } = mm;
              if (dm) return null;
              const Um = Hm(Dm);
              return xm = Um.unlisten, Ph = Um.pool, Fk(), Um.pool
            }), (mm => (dm || Dm.onUnavailable(mm, void 0), null)));
          return Lh = () => {
            var mm;
            dm = !0, null === (mm = xm) || void 0 === mm || mm(), Ph = null
          }, (mm, Hm) => Bm.then((Um => {
            var dm;
            return null !== (dm = null === Um || void 0 === Um ? void 0 : Um.build(mm, Hm)) && void 0 !== dm ? dm : (0, AB.t)(mm, "the model workers did not load")
          })).then((mm => null !== Am && (0, AB.m)(mm) ? Am.then((() => mm)) : mm))
        }(wm, RH), (mm => {
          mm.startup ? (yR(), pl({
            site: hx.MODEL_FEED_SITE,
            error: mm.error,
            urls: "" === mm.url ? void 0 : [mm.url]
          }, (() => {
            (0, hx.reportModelFailure)(mm, wm)
          }))) : (0, hx.reportModelFailure)(mm, wm)
        }), {
          pace: sH,
          onWritten: (mm, Hm) => {
            pH.glbWritten(mm, Hm)
          },
          onTaken: (mm, Hm) => {
            pH.glbTaken(mm, Hm)
          },
          onPackFileFailed: (mm, Hm) => {
            console.warn(`${AF} the texture pack's model file ${mm} failed: the shipped one loads`, Hm)
          }
        });
        Bh = MH;
        const KH = new WD.e(Ym);
        zF = KH, KH.swap((mm => {
          const Hm = () => {
            (0, hx.reportTerrainTextureFailure)(mm, wm)
          };
          if (Wb) return void Hm();
          const Um = () => !Wb,
            dm = null === mm.url ? void 0 : [mm.url];
          pl({
            site: Td.B,
            error: mm.error,
            urls: dm
          }, Hm, {
            stillWanted: Um
          })
        })).then((mm => {
          null !== mm && (mm || Ym.isStopped || console.warn(`${AF} the core refused the terrain textures: terrain draws untextured`), Mh(Ym))
        }));
        const QH = new dd(Ym, ((mm, Hm) => {
          console.warn(`${AF} ${mm}`, ...void 0 === Hm ? [] : [Hm])
        }));
        QH.feed(), null !== km && function(mm, Hm, dm, xm, Am, Dm) {
          let Bm = null,
            Lm = null,
            Fm = !1;
          const hm = {
            textures: null,
            stop: () => {
              var mm, Hm;
              Fm = !0, null === (mm = Lm) || void 0 === mm || mm(), null === (Hm = Bm) || void 0 === Hm || Hm(), mB.e.setSettled(null), null !== TF && ra.clear(TF)
            }
          };
          oF = hm, Lm = HR().follow((Lm => {
            null !== Lm && Promise.all([Um.e(300), Um.e(64)]).then((() => Um(56185))).then((Um => {
              let {
                PackTextures: bm
              } = Um;
              if (Fm || mm.isStopped) return;
              const am = new bm({
                feed: Lm,
                terrain: Hm,
                backend: dm,
                stopped: () => mm.isStopped,
                landed: () => {
                  Mh(mm)
                },
                packSwapped: () => {
                  (0, iD.i)(xm), Dm.feed((() => async function(mm) {
                    const Hm = null === mm ? null : await mm.averageColours;
                    return null === Hm ? xd() : Ud(Hm)
                  }(am.assets))), (0, wD.g)(am.files()), Am.refresh().then((mm => {
                    null !== mm && console.info(`${AF} texture pack models: ${mm.resent} of ${mm.delivered} files written again, ${mm.refetched} refetched`)
                  }))
                },
                settled: (mm, Hm, Um) => {
                  var dm;
                  (mB.e.setSettled({
                    state: mm,
                    files: Hm
                  }), function(mm, Hm, Um) {
                    const dm = null === mm.gameSource && (0, bx.g)(mm.pack);
                    if (null === Hm) return;
                    const xm = (0, Fx.h)(Hm.error),
                      Am = dm ? "settings" : Hm.source;
                    Pm.l.Oh(Fx.b, {
                      failure: xm,
                      source: Am,
                      pack: ax(mm)
                    }), (0, hx.reportTexturePackKeptOut)(Am, xm, Hm.error, Um)
                  }(mm, Um, uF), null === Um) && function(mm) {
                    const Hm = TF;
                    null !== Hm && ra.apply(Hm, mm).then((Hm => {
                      Hm && mm && console.info(`${AF} the texture pack's animations are in (${Object.keys(mm).length} files)`)
                    }))
                  }(null === (dm = mm.pack) || void 0 === dm ? void 0 : dm.animations)
                },
                settling: () => {
                  mB.e.setSettled(null)
                },
                warn: mR,
                maxTextureSize: () => Promise.resolve((0, pd.bc)(document.createElement("canvas")))
              });
              hm.textures = am, Bm = am.start()
            }), (mm => {
              console.warn(`${AF} the texture pack's terrain didn't load: the built atlas stays`, mm)
            }))
          }))
        }(Ym, KH, km, pH, MH, QH);
        const qH = () => {
            Ym.setTextureLayers("")
          },
          XH = mm => {
            (0, dU.c)().then((mm => {
              Ym.setTextureLayers(mm) || Ym.isStopped || (console.warn(`${AF} the core refused the texture names: textured Boxes draw textureNotFound`), qH())
            }), (Hm => {
              if (Ym.isStopped) return;
              const [Um, ...dm] = mm;
              void 0 === Um ? pl({
                site: hx.TEXTURE_NAMES_SITE,
                error: Hm
              }, (() => {
                console.warn(`${AF} the texture names didn't load, so textured Boxes draw textureNotFound`, Hm), qH()
              }), {
                stillWanted: RH
              }) : setTimeout((() => {
                XH(dm)
              }), Um)
            }))
          };
        if (XH(MF), null !== km && !await async function(mm, Hm, Um, dm, xm, Am) {
            var Dm;
            const Bm = (0, pd.ob)(Um);
            if (null === Bm) return mm.crash(BF, new Error(`this ${dm} build has no openRenderer`)), !1;
            let Pm;
            Xb = Bm, (0, sU.g)(Bm);
            try {
              var Lm, Fm, hm, bm;
              const Dm = null !== (Lm = null === (Fm = jF) || void 0 === Fm ? void 0 : Fm.pagePreviews()) && void 0 !== Lm ? Lm : null,
                am = null !== (hm = null === (bm = jF) || void 0 === bm ? void 0 : bm.previewModule(Um)) && void 0 !== hm ? hm : null;
              if (null === Dm || null === am) {
                null === Dm || void 0 === Dm || Dm.endSession(!1), Pm = (0, WU.f)().sampleCount, await (0, pd.k)(Hm, Bm, Am, Gk, Pm, await xm), aU.b.noteOpened();
                const mm = (0, pd.C)(Um);
                null === mm && console.warn(`${AF} this ${dm} build has no image registry: sky and model images won't show`), (0, VD.i)(mm)
              } else {
                (0, NB.g)() && await (0, aH.m)();
                const Um = (0, NB.V)();
                if (null !== Um) {
                  const Hm = (0, Qd.j)(Bm),
                    dm = `${Um.why}${void 0===Hm?"":` (${Hm.message})`}`;
                  return mm.crash(hx.RENDER_RELOAD_SITE, Um.webgpu ? new Error(dm) : new hx.GraphicsLostError(dm)), !1
                }
                Pm = await Dm.bindSession(am, Hm, (async mm => (0, pd.Q)(Bm, BF, Am, mm, Gk, await xm)))
              }
            } catch (iH) {
              return (0, Kd.j)(iH) && !(0, NB.g)() && (0, hx.noteGlOpenFailure)("webgl1" === dm ? "webgl" : "webgl2", (0, WU.f)().sampleCount > 1),
                function(mm) {
                  if (!Na || !(0, Kd.k)(mm) || (0, NB.g)()) return !1;
                  if (!(0, GH.k)()) return GH.w && (mm.message += Vk), !1;
                  (0, GH.C)(), (0, Kd.j)(mm) && (0, Md.f)();
                  return (0, hx.reportGlOpenReload)(mm.message), Wk(), Ok(`the renderer couldn't open (${mm.message})`), !0
                }(iH) ? !1 : (mm.crash(BF, iH), !1)
            }(function(mm, Hm) {
              const Um = mm,
                {
                  requestCapture: dm,
                  takeCapture: xm
                } = Um;
              if ("function" !== typeof dm || "function" !== typeof xm) return;
              const Am = {
                request() {
                  dm.call(Um, Hm)
                },
                take() {
                  var mm;
                  return null !== (mm = xm.call(Um)) && void 0 !== mm ? mm : null
                }
              };
              window[gB] = Am
            })(Hm, Pm), Jb = Pm, (0, TB.e)(Pm), Kb = !0;
            const am = performance.now();
            return qb.boundAtMs = null !== (Dm = (0, NB.Z)()) && void 0 !== Dm ? Dm : am, jh = am, qb.indirectHangs = (0, NB.J)(), qb.restoresSkipped = (0, NB.db)(), console.info(`${AF} ${dm} renderer bound at ${Math.round(am)} ms`), !mm.isStopped
          }(Ym, Gm, fm, km, Im, Mm)) return null;
        lh = "webgl" === km ? (0, WB.e)(fm) : null;
        const tH = lh;
        null !== tH && (0, OB.m)((() => tH.mN()));
        null !== lh && null !== sm && lh.ensure(sm).catch((mm => {
          console.warn(`${AF} WebGL2's ${sm} look did not load: a join asks again`, mm)
        }));
        null !== km && null !== cm && (eb = new zA(cm, pm, {
          runMid: mm => qa || oh ? Ad.Vb.Refused : Ym.renderMid(mm),
          midRefusal: mm => qa || oh ? qh : Ym.midRefusal(mm),
          inGame: () => sa && uR() && FR()
        }));
        if (null !== km) {
          var jH, ZH, CH;
          (0, VH.v)(km);
          const mm = function(mm, Hm, Um) {
            return {
              canvas: Hm,
              maxTextureSize: aB,
              hb: Um,
              resize: (mm, Hm, Um) => {
                (0, rx.m)(Ad.Db.Resize, 0, mm / Um, Hm / Um, (0, rx.f)(Um))
              },
              restoreSize: () => {
                const Hm = (0, WU.l)(mm);
                null !== Hm && (0, rx.m)(Ad.Db.Resize, 0, Hm.cssWidth, Hm.cssHeight, (0, rx.f)(Hm.renderScale))
              },
              onFrameDrawn: mm => (kB.add(mm), () => {
                kB.delete(mm)
              })
            }
          }(pm, Mm, (() => !Ym.isStopped && uR()));
          Qb = mm, Um.e(286).then((() => Um(39861))).then((Hm => {
            let {
              devTools: Um
            } = Hm;
            Ym.isStopped || Um.setHost(lB(mm))
          }), (mm => {
            console.warn(`${AF} the developer tools didn't load: no captures this session`, mm)
          }));
          const Hm = "webgpu" === km && null !== (jH = null === am || void 0 === am || null === (ZH = am.adapter) || void 0 === ZH ? void 0 : ZH.vendor) && void 0 !== jH ? jH : null;
          ub = {
            backend: km,
            canvas: Mm,
            element: pm,
            fallbackReason: null !== (CH = null === am || void 0 === am ? void 0 : am.reason) && void 0 !== CH ? CH : null,
            adapterVendor: Hm
          }, BR();
          try {
            (0, YA.E)(km, Mm, Hm)
          } catch (iH) {
            (0, YA.G)("start", iH), console.error(`${AF} the quality steps didn't start`, iH)
          }
        }
        const {
          storagePullBreaks: nH,
          splitPassBreaks: oH
        } = await Im;
        oH && console.warn(`${AF} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const JH = function(mm, Hm, Um) {
          var dm;
          const xm = null !== (dm = null === mm || void 0 === mm ? void 0 : mm.reason) && void 0 !== dm ? dm : "none";
          return "compatibility_mode" === xm ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : fB.has(xm) ? {
            messageKey: Hm ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === xm && "override" === (null === mm || void 0 === mm ? void 0 : mm.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: GB.has(xm) && !Um ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(am, (0, kU.f)(), (0, lU.c)());
        if ((0, aA.q)("webgpuloss")) {
          var uH, TH;
          const mm = {
            backend: km,
            reason: null !== (uH = null === am || void 0 === am ? void 0 : am.reason) && void 0 !== uH ? uH : null,
            source: null !== (TH = null === am || void 0 === am ? void 0 : am.source) && void 0 !== TH ? TH : null,
            storagePullBreaks: nH,
            noWebGpu: JH.messageKey
          };
          (0, DP.b)((Hm => {
            Hm.noteWasmPick(mm)
          }))
        }
        const eH = "webgpu" === km || "webgl" === km && (VB.c || (0, EB.t)());
        if (Rh = (0, bH.e)(eH ? Ym : null, eH && null !== (Dm = null === (Bm = jF) || void 0 === Bm ? void 0 : Bm.pagePreviews().ya) && void 0 !== Dm ? Dm : null, JH, mR, am, eH ? lh : null), qa) return null;
        if (BH.reserveAtJoin((0, SD.g)(null !== UH && void 0 !== UH ? UH : Dx.e)), Ym.isStopped) return null;
        const rH = function() {
            const mm = (0, SB.h)();
            return null === mm ? null : new rB(mm)
          }(),
          yH = mm => {
            var Hm, Um;
            if (CF === Ym) {
              if (Xh = vh, vh = performance.now(), Zh = !1, null !== rH && void 0 !== rH && rH.skips(mm, FR())) return zh++, void requestAnimationFrame(yH);
              if (null === (Hm = eb) || void 0 === Hm || Hm.animationFrame(mm), null !== Tb) try {
                Tb.animationFrame(mm)
              } catch (iH) {
                hR(iH)
              }
              if (function(mm, Hm) {
                  return Hm && !qa && !oh && TR() && uR() && mm.framePaces(performance.now())
                }(Ym, sa)) {
                var dm;
                if (zh++, xa.animationFrame(vh, "paced", sa), Ym.writePendingInput(), (0, VU.e)(mm, sR), PR(!1, mm), null !== Tb) try {
                  Tb.framePaced()
                } catch (iH) {
                  hR(iH)
                }
                return null === (dm = eb) || void 0 === dm || dm.afterAnimationFrame(mm, "paced", vh), void requestAnimationFrame(yH)
              }
              NR(Ym, sa, "budget", !0, "animationFrame") && (xa.animationFrame(vh, Ym.lastFrameKind, sa), (0, NU.i)(Ym.lastFrameKind) && uR() && (0, VU.e)(mm, sR), PR(sa && ba, mm), Ra.frame(Ym.lastFrameKind, sa && uR(), mm), la.frame(Ym.lastFrameKind, sa && uR()), (0, NU.e)(Ym.lastFrameKind) && (kU.G.drew(), jU.d.drew()), YR(Ym), BH.afterFrame(), null === (Um = eb) || void 0 === Um || Um.afterAnimationFrame(mm, Ym.lastFrameKind, vh), requestAnimationFrame(yH))
            }
          };
        requestAnimationFrame(yH), Ym.warmBeforeJoin((0, sD.c)(null), MD.d.Home), 0 === Za && function(mm) {
          if (mm.has("inputLog") && (0, BD.f)((mm => {
              let {
                action: Hm,
                down: Um,
                press: dm
              } = mm;
              console.info(`${LD} input ${Hm} ${Um?"down":"up"} press ${dm} at ${performance.now().toFixed(1)}`)
            })), mm.has("inputDump")) {
            const mm = [];
            FD = mm, Object.assign(window, {
              bloxdInputDump: () => mm.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return xh = function(mm) {
          let Hm = null;
          const Um = () => {
              null !== Hm && (clearInterval(Hm), Hm = null)
            },
            dm = () => {
              document.hidden ? Hm ??= setInterval((() => {
                Nl(mm) || Um()
              }), pF) : Um()
            };
          return document.addEventListener("visibilitychange", dm), dm(), () => {
            Um(), document.removeEventListener("visibilitychange", dm)
          }
        }(Ym), Ym
      })(mm).then((mm => {
        var Um;
        (Hm(uF), yF(null !== mm), null !== mm ? (qm = performance.now(), Tm("ok"), Aa.reach("core_ready", performance.now())) : (um(), Aa.done()), SF(mm), null === mm) ? null === (Um = jF) || void 0 === Um || Um.pagePreviews().endSession(null === (0, SH.p)()): ph("booted")
      }), (mm => {
        Hm(uF), yF(!1), um(), Aa.done(), SF(null), OR({
          site: PF,
          error: mm,
          header: null
        }, uF)
      }))
    }

    function Sa() {
      const mm = TF;
      null !== mm && na().then((Hm => {
        let {
          pageBuiltInAnimationPack: Um
        } = Hm;
        Um().provide(mm)
      }), (mm => {
        console.warn(`${AF} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, mm)
      }))
    }
    const ra = new class {
      constructor(mm) {
        this.deps = mm, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(mm, Hm) {
        return this.load(mm, Hm, 0)
      }
      async load(mm, Hm, Um) {
        var dm;
        const xm = ++this.latest,
          Am = this.deps.compiler;
        if (void 0 === Hm || null === Hm || "object" !== typeof Hm || 0 === Object.keys(Hm).length || null === Am) return this.drop(mm), !1;
        if ((null === (dm = this.held) || void 0 === dm ? void 0 : dm.module) === mm && (0, Rd.Vc)(this.held.files, Hm)) return !1;
        try {
          const [Um, dm] = await Promise.all([Am(), this.deps.builtIns()]);
          if (xm !== this.latest) return !1;
          const Dm = await Um(Hm, sd, {
            builtIns: dm
          });
          if (xm !== this.latest) return !1;
          const Bm = this.call(mm, Dm);
          if (void 0 === Bm) throw new Nd("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: mm,
              files: Hm
            },
            function(mm) {
              for (let Hm = 0; Hm + 2 < mm.length; Hm += 3) {
                ("error" === mm[Hm] ? console.error : console.warn)(`Animation for the texture pack: ${mm[Hm+1]}: ${mm[Hm+2]}`)
              }
            }(Bm), !0
        } catch (Bm) {
          var Dm;
          if (xm !== this.latest) return !1;
          this.drop(mm), 0 === Um && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Bm);
          const dm = (null !== (Dm = this.deps.retryAfterMs) && void 0 !== Dm ? Dm : Id)[Um];
          return void 0 === dm || Bm instanceof Nd || (0, ld.i)(mm) || setTimeout((() => {
            xm === this.latest && this.load(mm, Hm, Um + 1)
          }), dm), !1
        }
      }
      call(mm, Hm) {
        try {
          return mm.qW(Hm)
        } catch (Um) {
          throw (0, ld.j)(mm, Um), Um
        }
      }
      clear(mm) {
        this.latest++, this.drop(mm)
      }
      drop(mm) {
        const Hm = this.held;
        if (this.held = null, (null === Hm || void 0 === Hm ? void 0 : Hm.module) === mm && !(0, ld.i)(mm)) try {
          this.call(mm, null)
        } catch {}
      }
    }({
      compiler: Fd.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: mm
        } = await na();
        return mm().whenSet()
      },
      warn: mR
    });
    async function ga(mm, Hm) {
      let dm = !1;
      await ya({
        matchmake: async () => {
          const {
            guestJoinTarget: xm,
            guestJoinWithPack: Am
          } = await Um.e(160).then((() => Um(56149)));
          return dm ? xm(mm, Hm, dR()) : (dm = !0, Am(mm, Hm, (Hm => xR(mm, Hm)), dR))
        },
        onFailure: mm => {
          (0, hx.showJoinFailure)(mm, uF)
        },
        rejoin: ak,
        invalidateTrafficCode: kk
      })
    }
    async function ya(mm) {
      var Hm;
      let {
        matchmake: Um,
        onFailure: xm,
        rejoin: Am,
        invalidateTrafficCode: Dm,
        pageReady: Bm,
        signal: Pm
      } = mm;
      const Lm = () => !0 === (null === Pm || void 0 === Pm ? void 0 : Pm.aborted);
      let Fm;
      null === (Hm = ja) || void 0 === Hm || Hm.cancel();
      const hm = mB.e.rejoinHold();
      Gh = null, tR(), (0, px.f)();
      const bm = (0, Ix.kb)("wasm", Bl);
      let am = !1,
        km = performance.now();
      try {
        if (!await EF) return {
          kind: "stopped"
        };
        if (Lm()) return {
          kind: "Pm"
        };
        oa().catch((() => {}));
        let mm = await Um();
        var lm, Im;
        if (km = performance.now(), !Lm()) Dl(null !== (lm = null === (Im = mm.target.session) || void 0 === Im ? void 0 : Im.gameNameWithVariation) && void 0 !== lm ? lm : null);
        const Hm = () => performance.now() - mm.matchedAt <= mm.freshMs,
          dm = Wa(mm.target).catch((() => {}));
        if (Hm() && !Lm() && (Fm = new ZD(mm.target, {
            signal: Pm
          })), Lm()) {
          if (ta) return {
            kind: "Pm"
          }
        } else WR();
        const xm = performance.now();
        let Dm = () => {};
        Lm() || (Dm = function(mm, Hm) {
          Sm(), mm || jm || null !== tm && "ok" !== tm || (jm = !0, (0, Rm.eb)("wasm_boot_wait", performance.now(), `${Xm}:${Hm()}:${(0,sm.g)()}`)), nm++;
          let Um = !1;
          return () => {
            Um || (Um = !0, nm--)
          }
        }(eF, rH.j), null === Pm || void 0 === Pm || Pm.addEventListener("abort", Dm, {
          once: !0
        }));
        const hm = await gF;
        if (Dm(), null === Pm || void 0 === Pm || Pm.removeEventListener("abort", Dm), null === hm) return {
          kind: "stopped"
        };
        var Nm;
        if (function(mm) {
            var Hm, Um;
            if (pm.c.markGameEngineConstructed(), cm) return;
            cm = !0;
            const dm = Math.max(mm, null !== (Hm = Km) && void 0 !== Hm ? Hm : mm);
            (0, Mm.e)("ready", Math.max(0, (null !== (Um = Qm) && void 0 !== Um ? Um : dm) - dm) / 1e3)
          }(xm), Lm() || (null !== Qm && null !== qm ? (0, Rm.eb)("wasm_core_ready", qm) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), mm.target.session && YF(mm.target.session.gameNameWithVariation)), await dm, !Hm() && !Lm()) null === (Nm = Fm) || void 0 === Nm || Nm.rematched(), mm = await Um(), km = performance.now();
        if (Lm()) return {
          kind: "Pm"
        };
        const bm = await async function(mm) {
          var Hm, Um, dm;
          let {
            signal: xm,
            rejoin: Am = null,
            early: Dm,
            pageReady: Bm
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== xm && void 0 !== xm && xm.aborted) throw new DOMException("the join was left", "AbortError");
          const Pm = (Lm = hb, Fm = performance.now(), null !== Lm && Fm - Lm < lD);
          var Lm, Fm;
          hb = null;
          const hm = new AbortController,
            bm = null !== (Hm = null === (Um = mm.session) || void 0 === Um ? void 0 : Um.gameNameWithVariation) && void 0 !== Hm ? Hm : null;
          Dl(bm), wa({
            controller: hm,
            game: bm
          }), bb = null, null === (dm = lb) || void 0 === dm || dm.abort(), lb = null, Nb = !1, sb = null, pb.clear();
          const am = () => {
            (0, DU.l)(hm, (0, DU.i)(xm))
          };
          null === xm || void 0 === xm || xm.addEventListener("abort", am, {
            once: !0
          }), WR();
          try {
            var km, lm, Im, Nm, sm, pm, Mm, Km, Qm;
            const Hm = await gF;
            if (null === Hm || Hm.isStopped || qa) throw new Error("no core is running to join a game with");
            const Um = (0, sD.c)(null !== (km = null === (lm = mm.session) || void 0 === lm ? void 0 : lm.gameNameWithVariation) && void 0 !== km ? km : null);
            let dm = Ea(null !== (Im = null === Dm || void 0 === Dm ? void 0 : Dm.answered()) && void 0 !== Im ? Im : null);
            if (Hm.warmBeforeJoin(Um, MD.d.Play, dm), mm.session && null !== Rh) {
              const Hm = await fa(Rh.join(mm.session.gameNameWithVariation), hm.signal);
              if ((0, aA.q)("webgpuloss")) {
                const Um = mm.session.gameNameWithVariation,
                  dm = Rh.couldntRunInJoinedGame();
                (0, DP.b)((mm => mm.noteWasmJoin(Um, Hm, dm)))
              }
              if (null !== Hm) throw new bH.c(Hm)
            } else null !== Rh && await fa(Rh.joinWithoutGame(), hm.signal);
            Hm.setAmbient((cm = cx.shaderPackPage.presetLabel(!0 === (null === (Nm = Rh) || void 0 === Nm ? void 0 : Nm.runsInJoinedGame())), Zx({
              flagOn: (0, vx.h)(),
              forced: (0, vx.l)(),
              gpuOff: (0, Xx.e)(),
              mobile: "undefined" !== typeof window && (0, sx.isMobile)(),
              preset: cm,
              debug: (0, vx.f)(),
              tier: (0, vx.m)(),
              armB: (0, vx.b)()
            })));
            const [, , , {
              joinRoom: xm
            }] = await fa((0, HU.d)(Promise.all([(0, HH.l)(Hm), Wa(mm), null === Bm || void 0 === Bm ? void 0 : Bm(), oa(), Ih()]), hm.signal), hm.signal);
            (0, Rm.eb)("wasm_join_ready", performance.now());
            const Lm = mm.session,
              Fm = Lm ? {
                ...Ik,
                attachSocket: Hm => {
                  const Um = qk(Hm, mm.endpoint);
                  var dm;
                  null !== Um && (ih = {
                    conn: Um,
                    info: Lm
                  }, null === (dm = mb) || void 0 === dm || dm(Lm.playerDbId));
                  return Um
                }
              } : Ik,
              bm = (0, HU.f)(hm.signal),
              am = {
                ...Fm,
                attachSocket: mm => (bm(), Fm.attachSocket(mm)),
                seatTaken: mm => {
                  const xm = Ea(mm);
                  fh === hm && xm !== dm && (dm = xm, Hm.warmBeforeJoin(Um, MD.d.Play, xm))
                }
              },
              qm = await xm(am, mm, {
                signal: hm.signal,
                early: Dm
              }).finally(bm).catch((mm => {
                throw function(mm) {
                  if (!(mm instanceof dH.c)) return mm;
                  if ("roomError" === mm.stage && null !== sb) return Va(new dH.c(mm.message, mm.stage, mm.code, sb), mm);
                  const Hm = "closed" === mm.stage && null !== ab ? pb.get(ab.conn) : void 0;
                  return void 0 === Hm ? mm : Va(new dH.c(mm.message, mm.stage, Hm.code, null, mm.socketOpened), mm)
                }(mm)
              }));
            if (fh !== hm) throw qm.leave(), new DOMException("the join was left", "AbortError");
            xk(qm), (0, xB.d)().join(), null === (sm = iF) || void 0 === sm || sm.newGame();
            const Xm = function(mm, Hm) {
              var Um, dm;
              const {
                session: xm
              } = mm, Am = void 0 === xm ? mm.joinOptions.lobbyName : xm.lobbyName;
              return {
                endpoint: mm.endpoint,
                game: null !== (Um = null === xm || void 0 === xm ? void 0 : xm.gameNameWithVariation) && void 0 !== Um ? Um : mm.roomName,
                lobby: String(null !== Am && void 0 !== Am ? Am : null),
                sessionId: Hm,
                postCookies: null !== (dm = mm.postCookies) && void 0 !== dm ? dm : null
              }
            }(mm, qm.seat.sessionId);
            Oh.set(qm, Xm), XD(Xm);
            const tm = performance.now(),
              jm = {
                conn: qm.conn,
                rejoin: Am,
                game: null !== (pm = null === (Mm = mm.session) || void 0 === Mm ? void 0 : Mm.gameNameWithVariation) && void 0 !== pm ? pm : "",
                joinedAt: tm,
                rejoinedAt: Pm ? tm : null,
                overflow: null
              };
            Ub = jm,
              function(mm, Hm) {
                nk();
                const Um = {
                  route: new eB(Hm, oa),
                  roomId: mm.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new dx({
                    reconnect: (mm, Hm, dm, xm) => async function(mm, Hm, Um, dm, xm) {
                      const {
                        roomId: Am,
                        roomToken: Dm
                      } = Jk(mm, Hm), Bm = CF;
                      if (null === Bm || Bm.isStopped || qa) throw new Error("no core is running to resume the game on");
                      const [{
                        resumeRoom: Pm
                      }, Lm] = await fa(Promise.all([oa(), mm.route.next(Um)]), Um), {
                        endpoint: Fm,
                        asked: hm,
                        sharesConnection: bm,
                        maybeSlow: am
                      } = Lm;
                      hm && xm();
                      const km = {
                        ...Ik,
                        attachSocket: Hm => db !== mm || 0 === mm.heldConn ? (Hm.close(), null) : qk(Hm, Fm, !0)
                      };
                      try {
                        const Hm = await Pm(km, Fm, Am, Dm, {
                          signal: Um,
                          onAttached: () => {
                            dm(am)
                          },
                          sharesQuestionConnection: bm
                        });
                        return mm.route.onSeatTaken(Fm), Hm
                      } catch (Rm) {
                        throw mm.route.onAttemptFailed(Fm, Rm), Rm
                      }
                    }(Um, mm, Hm, dm, xm),
                    releaseSeat: mm => {
                      !async function(mm, Hm) {
                        const {
                          roomId: Um,
                          roomToken: dm
                        } = Jk(mm, Hm);
                        try {
                          const {
                            leaveHeldSeat: Hm
                          } = await oa();
                          await Hm(mm.route.endpoint, Um, dm)
                        } catch (xm) {
                          console.warn(`${AF} the held seat of a game left while it reconnected couldn't be released`, xm)
                        }
                      }(Um, mm)
                    },
                    isLive: () => db === Um && null !== Ub && !qa,
                    dJ: mm => {
                      Fb = mm, Ck()
                    },
                    onReconnected: mm => {
                      ! function(mm, Hm) {
                        const Um = Wh;
                        if (null !== Um && Um !== mm) {
                          const dm = Oh.get(Um);
                          void 0 !== dm && Oh.set(mm, {
                              ...dm,
                              endpoint: Hm
                            }), La === Um && (La = mm),
                            function(mm, Hm) {
                              SU === mm && (SU = Hm)
                            }(Um, mm), wb.resumed(Um, mm), Um.detach()
                        }
                        xk(mm)
                      }(mm, Um.route.endpoint)
                    },
                    onLanded: () => {
                      Um.route.onDropEnded("back")
                    },
                    onGaveUp: (mm, Hm) => {
                      ! function(mm, Hm, Um) {
                        var dm, xm;
                        console.warn(`${AF} gave up reconnecting (${Um.reason}, ${Um.attempts} attempts)`, Um.lastError), (0, hx.reportReconnectGaveUp)(Um, uF);
                        const Am = null !== (dm = null === (xm = Ub) || void 0 === xm ? void 0 : xm.rejoin) && void 0 !== dm ? dm : null;
                        zk(mm, "gaveUp"), Dk();
                        const Dm = {
                          code: mm.dropCode,
                          name: null,
                          reason: lF,
                          canReconnect: !Hm,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        lk(Dm, Hm ? null : Am, !1, {
                          reasonKey: IF,
                          canPlayAgain: Hm
                        })
                      }(Um, mm, Hm)
                    }
                  })
                };
                db = Um, null !== xb && xb.conn === mm.conn && Um.resume.onInitialInfo(xb)
              }(qm, mm.endpoint), performance.mark(JB.f), null === (Km = rb) || void 0 === Km || Km.joined(), null === (Qm = gb) || void 0 === Qm || Qm.joined(), (0, Rm.eb)("wasm_joined", tm), Aa.reach("joined", tm), Hm.warmBeforeJoin(new Uint32Array, MD.d.Joined), setTimeout((() => {
                Wh === qm && (0, Rm.v)()
              }), 0), Sa(), console.info(`${AF} joined ${mm.roomName} as ${qm.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Zm = bb;
            bb = null, null !== Zm && Lk(jm, Zm.mask, Zm.frames);
            const Cm = pb.get(qm.conn);
            return pb.clear(), void 0 !== Cm && (xk(null), Rk(qm.conn, Cm.code, Cm.reason)), qm
          } finally {
            var qm;
            null === xm || void 0 === xm || xm.removeEventListener("abort", am), fh === hm && dk(Wh, null), (null === (qm = ab) || void 0 === qm ? void 0 : qm.join) === hm && (ab = null)
          }
          var cm
        }(mm.target, {
          signal: Pm,
          rejoin: Am(mm.target),
          early: Fm,
          pageReady: Bm
        });
        return am = !0, {
          kind: "joined",
          game: bm
        }
      } catch (Cm) {
        if (Cm instanceof DOMException && "AbortError" === Cm.name || Lm()) return {
          kind: "Pm"
        };
        if (qa) return {
          kind: "stopped"
        };
        if (Nb && (Nb = !1, await Dm().catch((mm => {
            console.warn(`${AF} the cached traffic code could not be dropped`, mm)
          }))), !ta && null === await gF) return {
          kind: "stopped"
        };
        if (Cm instanceof bH.c) return xm(Cm, performance.now() - km), {
          kind: "failed",
          error: Cm,
          reloading: !1
        };
        const mm = Cm instanceof dH.c && Cm.code === dm.d.outdatedVersion.code,
          Hm = () => null === Wh,
          Um = await pl({
            site: hx.JOIN_SITE,
            error: Cm,
            outdated: mm
          }, (() => {
            xm(Cm, performance.now() - km)
          }), {
            stillWanted: Hm
          });
        return {
          kind: "failed",
          error: Cm,
          reloading: Um
        }
      } finally {
        var Zm;
        am || bm.end(), mB.e.releaseHold(hm);
        const mm = null === (Zm = Fm) || void 0 === Zm ? void 0 : Zm.release();
        mm && (0, hx.reportUnusedSeat)(mm, uF)
      }
    }

    function Ea(mm) {
      return mm ? function(mm, Hm) {
        const Um = mm.room.metadata;
        if ("object" !== typeof Um || null === Um || !("lightingOverride" in Um)) return;
        const dm = Um.lightingOverride;
        return "boolean" === typeof dm ? dm : null === dm ? Hm : void 0
      }(mm, kH.d.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function Va(mm, Hm) {
      return mm.stack = Hm.stack, mm
    }

    function Wa(mm) {
      return mm.session ? wF.forJoin(mm.session.gameNameWithVariation) : Promise.resolve()
    }

    function Oa(mm, Hm) {
      wF.ahead(mm, Hm)
    }

    function fa(mm, Hm) {
      return (0, DU.A)(Hm), new Promise(((Um, dm) => {
        const xm = () => {
          dm((0, DU.i)(Hm))
        };
        Hm.addEventListener("abort", xm, {
          once: !0
        }), mm.then((mm => {
          Hm.removeEventListener("abort", xm), Um(mm)
        }), (mm => {
          Hm.removeEventListener("abort", xm), dm(mm)
        }))
      }))
    }

    function Ga() {
      wa(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function wa(mm) {
      var Hm, Um, dm;
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Am;
      (null !== Wh && Uk(), KR(null === mm ? "left" : "replaced"), null === mm && Aa.done(), null === (Hm = gb) || void 0 === Hm || Hm.left(), function() {
        const mm = db;
        null !== mm && zk(mm, "left")
      }(), null === WF || WF.left) || (WF.left = !0, null === (Am = (0, HH.h)()) || void 0 === Am || Am.socketLeft(), (0, am.u)({
        websocketUrl: null
      }));
      fh && (0, DU.l)(fh, new DOMException("the join was left", "AbortError")), Dk(null !== mm), null === (Um = Rh) || void 0 === Um || Um.leave();
      const Dm = Wh;
      null !== mm && mB.e.setGame(mm.game), dk(null, null !== (dm = null === mm || void 0 === mm ? void 0 : mm.controller) && void 0 !== dm ? dm : null), (0, xB.d)().leave(xm), null === Dm || void 0 === Dm || Dm.leave(), null === mm && (mk = !0, Hk()), Ak(0), (0, iH.e)()
    }

    function Ya() {
      return null !== CF && 0 !== (CF.headerWord(Dd.eb.LoadSteps) & Dd.sb.PlayerBound) && TR() && !Ra.isShown()
    }

    function ia() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Hm = performance.now();
      return (0, Vd.k)(mm, Hm - kb, Hm - Rb)
    }
    let mk = !1;

    function Hk() {
      const mm = CF;
      !mk || oh || sa || (mk = !1, qa || null === mm || mm.isStopped || mm.releaseLeftGame())
    }

    function Uk() {
      if (null !== Tb) try {
        Tb.joinedGameChanging()
      } catch (mm) {
        hR(mm)
      }
    }

    function dk(mm, Hm) {
      if (null !== Hm && Hm !== fh && (aa = document.hidden), null === mm) ka.end(), cb.left();
      else if (null === Wh) {
        var Um;
        ka.join(Ya), cb.joined(performance.now(), !0 === (null === (Um = Rh) || void 0 === Um ? void 0 : Um.runsInJoinedGame()))
      }
      var dm;
      mm !== Wh && (Uk(), null !== Wh && La !== mm && (! function() {
        try {
          (0, YA.m)()
        } catch (mm) {
          (0, YA.G)("frame", mm), console.error(`${AF} the quality steps stopped`, mm)
        }
      }(), null === (dm = da) || void 0 === dm || dm.left(), da = null));
      Wh = mm, fh = Hm, Fa.joined(mm), null === Wh && null === fh || (mk = !1), null === Wh && null === fh && mB.e.setGame(void 0)
    }

    function xk(mm) {
      dk(mm, fh)
    }

    function Ak(mm) {
      const Hm = CF;
      return null !== QF && !qa && null !== Hm && !Hm.isStopped && (!!QF(dH.g, 0, (0, dH.C)(mm)) && (Th = !0, 0 === mm || oh || NR(Hm, !1, "all"), !0))
    }

    function Dk() {
      var mm, Hm;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Ix.j)();
      const Um = null !== (mm = null === (Hm = Ub) || void 0 === Hm ? void 0 : Hm.overflow) && void 0 !== mm ? mm : null;
      Ub = null, null !== Um && (0, hx.reportEventOverflow)(Um, uF)
    }

    function Bk() {
      null !== Wh || null !== fh ? Ga(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : ck()
    }

    function Pk(mm, Hm) {
      console.warn(`${AF} the event buffer refused records in ${Hm} frames (categories ${mm})`), qa || (null !== Ub ? Lk(Ub, mm, Hm) : null !== fh && function(mm, Hm, Um) {
        var dm;
        const xm = function(mm, Hm) {
          return null === mm ? "drop" : mm.activated ? "keep" : 0 !== (Hm & Dd.V.NetSession) ? "fail" : "drop"
        }((null === (dm = ab) || void 0 === dm ? void 0 : dm.join) === mm ? ab : null, Hm);
        "keep" === xm ? bb = {
          mask: Hm,
          frames: Um
        } : "fail" === xm && (0, DU.l)(mm, new Error("the join's net session was lost to an event overflow"))
      }(fh, mm, Hm))
    }

    function Lk(mm, Hm, Um) {
      const dm = mm.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      dm.frames += Um, dm.acks++, dm.mask |= Hm;
      const xm = function(mm, Hm, Um) {
        if (0 === (mm & Dd.V.NetSession)) return "none";
        const dm = null !== Hm.rejoinedAt && Um - Hm.rejoinedAt < ID;
        return null === Hm.rejoin || dm ? "fail" : "rejoin"
      }(Hm, mm, performance.now());
      "none" !== xm && queueMicrotask((() => {
        if (Ub !== mm) return;
        const Hm = "rejoin" === xm && ia();
        dm.outcome = Hm ? "rejoined" : "failed", lk(function(mm, Hm) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: mm,
            automaticallyReconnect: Hm,
            requiresRefresh: !1
          }
        }(null !== mm.rejoin, Hm), mm.rejoin, Hm), Ga(), Hm && (hb = performance.now())
      }))
    }

    function Fk() {
      Na && function(mm, Hm) {
        let {
          mesh: Um,
          worldgen: dm,
          modelPool: xm
        } = mm;
        "landingPage" === Hm ? (null === Um || void 0 === Um || Um.stopWorkers(), null === dm || void 0 === dm || dm.stopWorker(), null === xm || void 0 === xm || xm.stopWorkers()) : ((0, kH.i)(Hm) || "inGame" === Hm) && (null === Um || void 0 === Um || Um.restartWorkers(), null === xm || void 0 === xm || xm.startWorkers())
      }({
        mesh: iF,
        worldgen: fF,
        modelPool: Ph
      }, kH.d.get("gameState"))
    }

    function hk(mm) {
      sa = mm, pa && bk(pa, mm), Hk()
    }

    function bk(mm, Hm) {
      mm.style.visibility = Hm ? "visible" : "hidden"
    }

    function ak(mm) {
      var Hm;
      const Um = mm.roomName,
        dm = null !== (Hm = mm.joinOptions.lobbyName) && void 0 !== Hm ? Hm : null;
      return () => {
        ga(Um, dm)
      }
    }

    function kk() {
      return Um.e(160).then((() => Um(56149))).then((mm => {
        let {
          invalidateGuestTrafficCode: Hm
        } = mm;
        return Hm()
      })).catch((mm => {
        console.warn(`${AF} the cached traffic code could not be dropped`, mm)
      }))
    }

    function Rk(mm, Hm, Um) {
      var xm, Am, Dm;
      let Bm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (qa) return;
      if ((null === (xm = Ub) || void 0 === xm ? void 0 : xm.conn) !== mm) return void(null !== fh && pb.set(mm, {
        code: Hm,
        reason: Um
      }));
      KR("lost");
      const Pm = (null === (Am = La) || void 0 === Am ? void 0 : Am.conn) !== mm,
        {
          rejoin: Lm,
          game: Fm,
          joinedAt: hm
        } = Ub;
      Dk(), nk();
      const bm = (0, mH.h)(Hm, (0, KD.f)(mm));
      if (console.info(`${AF} the game's connection closed with code ${Hm} (${null!==(Dm=bm.name)&&void 0!==Dm?Dm:"unrecognised"})`), Hm === dm.d.gameOrPluginKick.code || Bm || (0, hx.reportDisconnect)(bm, uF, {
          closeReason: Um,
          sinceJoinedMs: performance.now() - hm,
          game: Fm
        }), bm.requiresRefresh) {
        const mm = "outdatedVersion" === bm.name,
          Um = new Error(`the game's connection closed with code ${Hm}`),
          dm = () => null === Ub && null === fh;
        return void pl({
          site: hx.JOIN_SITE,
          error: Um,
          outdated: mm
        }, (() => {
          dm() && lk(bm, null, !1)
        }), {
          stillWanted: dm
        })
      }
      const am = bm.canReconnect ? Lm : null,
        km = null !== am && (bm.automaticallyReconnect || Pm && aa && "inactivity" === bm.name) && ia(Hm);
      lk(bm, am, km)
    }

    function lk(mm, Hm, Um) {
      var xm;
      let Am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Qa) return;
      mB.e.unwantedLeave(Um && null !== Hm && 0 === Ib.size), null === (xm = lb) || void 0 === xm || xm.abort();
      const Dm = new AbortController;
      lb = Dm;
      const Bm = null === Hm ? null : () => {
        Dm.signal.aborted || (Dm.abort(), Hm())
      };
      if (Um && null !== Bm) {
        const Hm = mm.code === dm.d.roomOutOfMemory.code;
        kb = performance.now(), Hm && (Rb = kb);
        const Um = new yU.c(Vd.c, (() => {
          kb = performance.now(), Hm && (Rb = kb), Bm()
        }));
        Dm.signal.addEventListener("abort", (() => {
          Um.stop()
        }))
      }
      const Pm = {
        code: mm.code,
        name: mm.name,
        reason: mm.reason,
        reasonKey: Am.reasonKey,
        reconnect: Bm,
        reconnecting: Um,
        requiresRefresh: mm.requiresRefresh,
        canPlayAgain: Am.canPlayAgain
      };
      if (Ib.size > 0)
        for (const dm of [...Ib]) try {
          dm(Pm)
        } catch (Lm) {
          console.error(`${AF} an unwanted-leave listener threw`, Lm)
        } else zH((0, vH.l)(mm, null !== Bm, Um), Dm.signal).then((Hm => {
          Hm && (null !== Bm ? Bm() : mm.requiresRefresh && (0, aH.j)())
        }))
    }
    const Ik = {
      attachSocket: mm => qk(mm),
      onConnection: mm => (Mb.add(mm), () => {
        Mb.delete(mm)
      }),
      sendRaw: (mm, Hm) => {
        const Um = WF;
        return null !== Um && Um.conn === mm && rR(Um, Hm)
      },
      leaveRoom: Ak,
      closeSocket: mm => {
        var Hm;
        (null === (Hm = WF) || void 0 === Hm ? void 0 : Hm.conn) === mm && ck()
      },
      flushNet: vk
    };

    function Nk(mm) {
      var Hm;
      let {
        aux: Um,
        payload: dm
      } = mm;
      null === (Hm = CF) || void 0 === Hm || Hm.queueOptions(Um, dm)
    }

    function sk(mm, Hm) {
      Nk(function(mm, Hm) {
        return oB = mm ? {
          preventMovement: Hm
        } : null, mm ? zB(Hm) : {
          aux: Ad.sc.AdEnd,
          payload: nB
        }
      }(mm, Hm))
    }

    function pk(mm) {
      var Hm;
      yh = mm, null === (Hm = CF) || void 0 === Hm || Hm.setUiPrefs(mm)
    }

    function Mk(mm, Hm) {
      JF.setMaster(mm, Hm)
    }

    function Kk(mm) {
      var Hm;
      Eh = mm, null === (Hm = CF) || void 0 === Hm || Hm.setEnvPrefs(mm)
    }

    function Qk(mm) {
      var Hm;
      Vh = mm, null === (Hm = CF) || void 0 === Hm || Hm.setLookPrefs(mm)
    }

    function qk(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(mm.url).origin,
        dm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (mm.readyState === WebSocket.CLOSING || mm.readyState === WebSocket.CLOSED) return console.warn(`${AF} a closing or closed socket can't be attached`), null;
      const xm = CF;
      if (!xm || xm.isStopped) return console.warn(`${AF} no core is running to attach a socket to`), mm.close(), null;
      if (null === (0, HH.h)()) return console.warn(`${AF} the game has not started to attach a socket to`), mm.close(), null;
      if (Kh > Ad.C) return console.warn(`${AF} this core has attached all the sockets it can; reload to play on`), mm.close(), null;
      if (Th && !oh && (NR(xm, !1, "all"), xm.isStopped || qa)) return mm.close(), null;
      ck();
      const Am = Kh++;
      if (!Sk(xm, "open", Am, dm ? Ad.rc.Resume : 0)) return mm.close(), null;
      dm || (gh = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        yP: xm.headerWord(Dd.eb.PingSent)
      }, YH.c.reset()), ab = null === fh ? null : {
        join: fh,
        conn: Am,
        activated: !1
      }, mm.binaryType = "arraybuffer";
      const Dm = new xx((() => {
          ! function(mm, Hm, Um) {
            const dm = WF !== Hm || mm.isStopped ? null : jk(Hm, kF);
            if (null === dm) return;
            dm.held.route.onSilent(Um), Hm.detach(), WF = null, tk(mm, Hm, kF, "", !0), Hm.ws.close()
          }(xm, Bm, Dm)
        })),
        Bm = {
          ws: mm,
          conn: Am,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: dm,
          token: null,
          detach: () => {
            Dm.dispose(), mm.removeEventListener("message", Pm), mm.removeEventListener("open", Lm), mm.removeEventListener("close", Fm)
          }
        },
        Pm = mm => {
          if (mm.data instanceof ArrayBuffer) {
            var Hm, Um;
            const Pm = new Uint8Array(mm.data);
            var dm;
            if (Dm.heard(), (null === (Hm = Ub) || void 0 === Hm ? void 0 : Hm.conn) === Am) null === (dm = db) || void 0 === dm || dm.route.onHeard(Dm.heardForMs);
            gh.lastMessageAt = performance.now(), gh.bytes += Pm.byteLength, Bm.token = null !== (Um = (0, Ax.g)(Pm)) && void 0 !== Um ? Um : Bm.token,
              function(mm, Hm, Um) {
                hl(mm, (() => {
                  mm.rings.net.writeFrame(Hm, Um) || mm.crash(Td.r, `a socket frame of ${Um.byteLength} bytes did not fit the net-in ring`)
                }));
                const dm = mm.rings.net.cursor >= aF;
                !Il() && (dm || mm.netWrittenSinceFrame >= bF) && NR(mm, !1, document.hidden ? "all" : "budget", !0, "socket");
                sl(mm)
              }(xm, Am, Pm)
          }
        },
        Lm = () => {
          dm || (0, Rm.eb)("wasm_socket_open", performance.now());
          for (const Hm of Bm.pending.splice(0)) mm.send(Hm);
          Bm.pendingBytes = 0
        },
        Fm = mm => {
          if (WF === Bm && xm.rings.net.cursor > 0 && NR(xm, !1, "all"), WF === Bm) {
            if (Bm.detach(), WF = null, tk(xm, Bm, mm.code, mm.reason) || Xk(xm, Bm)) return;
            Sk(xm, "close", Am), Zk(Am, Bm.left), Rk(Am, mm.code, mm.reason)
          }
        };
      return mm.addEventListener("message", Pm), mm.addEventListener("open", Lm), mm.addEventListener("close", Fm), WF = Bm, null === (Hm = (0, HH.h)()) || void 0 === Hm || Hm.socketAttached(Am), (0, am.u)({
        websocketUrl: Um
      }), Am
    }

    function ck() {
      const mm = WF;
      if (!mm) return;
      const Hm = CF,
        Um = mm.resume;
      Um && (vk(), WF !== mm) || (WF = null, mm.detach(), mm.ws.close(), null !== Hm && (Xk(Hm, mm) || Um && tk(Hm, mm, RF)) || (null !== Hm && Sk(Hm, "close", mm.conn), Zk(mm.conn, mm.left)))
    }

    function vk() {
      const mm = CF;
      null !== mm && !mm.isStopped && !qa && !oh && mm.rings.net.cursor > 0 && NR(mm, !1, "all")
    }

    function Xk(mm, Hm) {
      var Um;
      if (!Hm.resume) return !1;
      const dm = db;
      return null !== dm && null !== Hm.token && "" !== Hm.token && (dm.pendingHold = {
        conn: Hm.conn,
        token: `${dm.roomId}:${Hm.token}`,
        silent: !1
      }), Sk(mm, "close", Hm.conn), null === (Um = (0, HH.h)()) || void 0 === Um || Um.socketDetached(Hm.conn), !0
    }

    function tk(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Am = jk(Hm, Um);
      if (null === Am) return !1;
      const {
        held: Dm,
        token: Bm,
        game: Pm,
        joinedAt: Lm
      } = Am;
      if (!Sk(mm, "close", Hm.conn, Ad.F.Held)) return !0;
      console.warn(`${AF} the game's connection ${xm?"went silent":`dropped with code ${Um}`}, holding it`);
      const Fm = {
        closeReason: dm,
        sinceJoinedMs: performance.now() - Lm,
        game: Pm
      };
      return (0, hx.reportDisconnect)((0, mH.h)(Um), uF, Fm, xm ? "silent" : void 0), Dm.heldConn = Hm.conn, Dm.dropCode = Um, Dm.pendingHold = {
        conn: Hm.conn,
        token: `${Dm.roomId}:${Bm}`,
        silent: xm
      }, oh || NR(mm, !1, "all"), !0
    }

    function jk(mm, Hm) {
      const Um = db,
        xm = Ub,
        Am = mm.token;
      return null === Um || null === xm || qa || mm.left || xm.conn !== mm.conn || null === Am || "" === Am ? null : (0, dm.l)(Hm) && Um.resume.canHoldSeat() ? {
        held: Um,
        token: Am,
        game: xm.game,
        joinedAt: xm.joinedAt
      } : null
    }

    function Zk(mm, Hm) {
      var Um;
      null === (Um = (0, HH.h)()) || void 0 === Um || Um.closeGame(mm), (0, CB.d)().close(mm), Hm || (0, am.u)({
        websocketUrl: null
      })
    }

    function Ck() {
      const mm = Fb;
      if (null === mm) return;
      const Hm = (0, HH.h)();
      qa || null === Hm || Hm.dJ(mm) ? Fb = null : performance.now() - eh.pause >= sF && (eh.pause = performance.now(), console.warn(`${AF} the cmd ring had no room for SetPaused(${mm}): written before the next frame`))
    }

    function nk() {
      const mm = db;
      db = null, null === mm || void 0 === mm || mm.resume.dispose()
    }

    function zk(mm, Hm) {
      var Um, dm;
      const {
        heldConn: xm
      } = mm, Am = mm.resume.resumingConn;
      mm.heldConn = 0, mm.pendingHold = null, db === mm && (db = null), mm.route.onDropEnded("left" === Hm ? "left" : "lost"), "left" === Hm ? mm.resume.leave() : mm.resume.dispose(), 0 === Lb || (null === (Um = WF) || void 0 === Um ? void 0 : Um.conn) !== Lb || "left" === Hm && (null === (dm = Wh) || void 0 === dm ? void 0 : dm.conn) === Lb || ek(Lb), "gaveUp" === Hm && 0 !== Am && ek(Am), 0 !== xm && "refused" !== Hm && (console.info(`${AF} the game held through its drop ${"left"===Hm?"was left":"is given up"}`), null === CF || CF.isStopped || Sk(CF, "close", xm), Zk(xm, !1))
    }

    function Jk(mm, Hm) {
      const Um = Hm.indexOf(":");
      return {
        roomId: Um < 0 ? mm.roomId : Hm.slice(0, Um),
        roomToken: Hm.slice(Um + 1)
      }
    }

    function uk(mm) {
      (0, Nm.logClientMeasurement)("join_preload", mm, {
        client: "wasm"
      })
    }

    function Tk(mm) {
      var Hm;
      xb = mm;
      const Um = mm.replayOffer && Pb !== mm.conn;
      Bb = Um ? mm.conn : 0, Ab = Um || Db.has(mm.conn) ? 0 : mm.conn, rm.admitted(), mm.conn === Lb && (Lb = 0);
      const dm = db;
      null !== dm && (null === (Hm = Ub) || void 0 === Hm ? void 0 : Hm.conn) === mm.conn && dm.resume.onInitialInfo(mm)
    }

    function ek(mm) {
      var Hm;
      const Um = WF;
      (null === Um || void 0 === Um ? void 0 : Um.conn) === mm && (Um.left = !0, null === (Hm = (0, HH.h)()) || void 0 === Hm || Hm.socketLeft(), (0, am.u)({
        websocketUrl: null
      }), Ak(mm) ? setTimeout((() => {
        WF === Um && ck()
      }), dH.f) : ck())
    }

    function Sk(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xm = !1;
      return hl(mm, (() => {
        const {
          net: Am
        } = mm.rings;
        xm = "open" === Hm ? Am.writeOpen(Um, dm) : Am.writeClose(Um, dm), xm || mm.crash(Td.r, `a socket ${Hm} did not fit the net-in ring`)
      })), xm
    }

    function rk(mm, Hm) {
      let {
        decline: Um,
        detail: dm,
        details: xm,
        facts: Am
      } = Hm, Dm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Bm = "noContext" === Um ? "noContext" : "blockedAfterLoss" === Um ? "graphicsLost" : mm;
      (0, hx.showUnsupported)(Bm, "unsupported", dm, {
        details: {
          ...xm,
          decline: Um
        },
        stillNone: Dm,
        facts: Am
      })
    }
    const gk = 1500;

    function yk(mm) {
      return (0, pd.D)(mm) && (0, pd.G)(mm)
    }

    function Ek(mm, Hm) {
      const Um = (0, pd.G)(mm),
        dm = Um ? (0, pd.$b)() : "",
        xm = (0, pd.Fb)(dm),
        Am = (0, pd.Hb)(dm),
        Dm = xm || Hm && !Am ? "blockedAfterLoss" : Um ? "noContext" : "unsupported",
        Bm = `No WebGPU or WebGL2, and WebGL1 lacks ${mm.missing.join(", ")}`;
      return {
        decline: Dm,
        detail: "" === dm ? Bm : `${Bm}; ${dm}`,
        details: {
          missing: mm.missing.join(",")
        },
        facts: {
          lostInTab: String(Hm),
          lastDrew: ZB(),
          glOnPage: cB()
        },
        retries: "unsupported" !== Dm && Na,
        saysBlocked: xm,
        saysOff: Am
      }
    }
    const Vk = "; again after a reload";

    function Wk() {
      try {
        yR()
      } catch (mm) {
        console.warn(`${AF} stopping before the reload threw`, mm)
      }
    }

    function Ok(mm) {
      console.warn(`${AF} ${mm}: reloading once more onto the wasm client`), (0, NB.A)(), RR()
    }

    function fk() {
      return Na && "address" !== GH.p.reason
    }

    function Gk(mm, Hm, Um, dm) {
      return jb(mm, Hm, Um, dm)
    }

    function wk() {
      null === nb || null === CF || CF.isStopped || qa || null !== Fh || null === QF || (Fh = nb(QF, mR, HR().follow))
    }

    function Yk() {
      var mm, Hm, Um;
      return null !== (mm = null === (Hm = oF) || void 0 === Hm || null === (Um = Hm.textures) || void 0 === Um ? void 0 : Um.files()) && void 0 !== mm ? mm : null
    }

    function ik(mm) {
      HR().follow((Hm => {
        null !== Hm && Promise.all([Promise.all([Um.e(300), Um.e(64)]).then((() => Um(56193))), (0, NB.hb)()]).then((mm => {
          let [{
            followPagePackFiles: Um
          }, dm] = mm;
          const xm = null === dm || (0, pd.D)(dm) ? "webgl" : dm.backend;
          Um(Hm, iD.h, xm, (mm => {
            iD.h.setPageFiles(mm)
          }), mR)
        }), (Hm => {
          console.warn(`${AF} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Hm), mm()
        }))
      }))
    }

    function mR(mm, Hm) {
      console.warn(`${AF} ${mm}`, Hm)
    }

    function HR() {
      return nF ??= new dP({
        load: mm => Promise.all([Um.e(300), Um.e(79)]).then((() => Um(56199))).then((Hm => {
          let {
            startPageTexturePackFeed: Um
          } = Hm;
          return Um(mR, mm)
        })),
        store: Vm.e,
        report: mm => {
          gF.then((() => {
            (0, hx.reportTexturePackFeedLoadFailure)(mm, uF)
          }))
        }
      }), nF
    }
    Gk.barRows = (mm, Hm) => jb.barRows(mm, Hm), Gk.textStamp = () => jb.textStamp();
    const UR = mm => HR().follow(mm);

    function dR() {
      return HR().loaded()
    }
    const xR = function(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          xm = 0;
        return async function(Am, Dm) {
          let Bm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Pm = ++xm,
            Lm = dm() + Hm,
            Fm = await
          function(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((dm => {
              const xm = setTimeout((() => {
                dm(null), mm.then((mm => {
                  null !== mm && (mm.joinedWithout(), Um(mm))
                }))
              }), Hm);
              mm.then((mm => {
                clearTimeout(xm), dm(mm)
              }))
            }))
          }(mm(Am), Hm, (mm => {
            Pm === xm && Bm() && Dm(mm, dm() + Hm).catch((mm => {
              Um("the texture pack step after the join failed", mm)
            }))
          }));
          return null === Fm ? null : Dm(Fm, Lm)
        }
      }((mm => (0, TH.i)(mm) ? HR().request() : HR().forJoin()), UP.b, mR),
      AR = function(mm, Hm) {
        let Um = !1;
        return {
          setGamePackConfirm: mm => {
            Um = null !== mm, Hm(mm)
          },
          packStep: (Hm, dm, xm) => mm(Hm, dm, (() => Um && xm()))
        }
      }(xR, (mm => {
        HR().setGamePackConfirm(mm)
      }));

    function DR(mm) {
      AR.setGamePackConfirm(mm)
    }

    function BR() {
      if (qa || null !== Tb || null === ob || null === ub) return;
      const {
        backend: mm,
        canvas: Hm,
        fallbackReason: Um,
        adapterVendor: dm
      } = ub, xm = ob;
      ob = null;
      try {
        Tb = xm({
          backend: mm,
          canvas: Hm,
          fallbackReason: Um,
          adapterVendor: dm,
          joinedGame: () => qa ? null : Wh,
          canSend: () => !qa && null !== Wh && Wh.conn === Ab,
          inGame: FR,
          inFrame: () => oh,
          frameNowMs: () => oh ? Qh : performance.now(),
          shaderPackReach: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = Rh) || void 0 === Hm ? void 0 : Hm.reachInJoinedGame()) && void 0 !== mm ? mm : null
          },
          shaderPackImpl: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = Rh) || void 0 === Hm ? void 0 : Hm.implInJoinedGame()) && void 0 !== mm ? mm : null
          },
          shaderPackSpotFrames: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = CF) || void 0 === Hm ? void 0 : Hm.shaderPackSpotFrames()) && void 0 !== mm ? mm : null
          },
          mG: () => hh,
          msaa: () => Jb > 1,
          writeCmd: (mm, Hm, Um) => null !== QF && QF(mm, Hm, Um),
          sendWrittenCmds: lR,
          takeFailedMeshJobs: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = iF) || void 0 === Hm ? void 0 : Hm.takeFailedMeshJobs()) && void 0 !== mm ? mm : 0
          },
          readLoadCounts: mm => {
            var Hm, Um;
            return null !== (Hm = null === (Um = CF) || void 0 === Um ? void 0 : Um.readLoadCounts(mm)) && void 0 !== Hm && Hm
          },
          readWorldgenCounts: mm => {
            var Hm, Um;
            return null !== (Hm = null === (Um = CF) || void 0 === Um ? void 0 : Um.readWorldgenCounts(mm)) && void 0 !== Hm && Hm
          },
          mainStalled: (mm, Hm, Um, dm) => {
            (0, hx.reportMainStall)(mm, Hm, Um, dm, uF)
          },
          xG: mm => {
            var Hm, Um, dm;
            return null !== (Hm = null === (Um = Xb) || void 0 === Um || null === (dm = Um.xG) || void 0 === dm ? void 0 : dm.call(Um, mm)) && void 0 !== Hm ? Hm : -1
          }
        })
      } catch (Am) {
        console.error(`${AF} the frame telemetry didn't start`, Am)
      }
    }

    function PR(mm, Hm) {
      try {
        var Um, dm, xm;
        const Am = Kb && null !== (Um = null === (dm = CF) || void 0 === dm || null === (xm = dm.lastHeader) || void 0 === xm ? void 0 : xm.renderPending) && void 0 !== Um ? Um : 0;
        mm && Kb && null !== CF && (0, YA.f)() && (0, YA.p)(CF.headerWord(Dd.eb.GpuTimed), CF.headerWord(Dd.eb.GpuFrameUs)), (0, YA.j)(Hm, mm, FR() && !(null !== oB), Am)
      } catch (Am) {
        (0, YA.G)("frame", Am), console.error(`${AF} the quality steps stopped`, Am)
      }
    }

    function LR(mm) {
      const Hm = (0, HH.h)();
      return !(null === Hm || void 0 === Hm || !Hm.isCoreRunning) && Hm.api.readPosition(Hm.api.localId, mm)
    }

    function FR() {
      return null !== Wh && La === Wh && !qa
    }

    function hR(mm) {
      const Hm = Tb;
      Tb = null;
      try {
        null === Hm || void 0 === Hm || Hm.stop()
      } catch {}
      console.error(`${AF} the frame telemetry threw: it stops`, mm)
    }

    function bR(mm) {
      var Hm, Um, dm, xm;
      if ((0, CB.d)().fire(mm), "message" === mm.type) {
        if (Jh++, mm.BB === Ad.bd.ERROR && null !== fh) {
          var Am;
          const {
            text: Hm,
            dropsCache: Um
          } = (0, mH.p)((new TextDecoder).decode(mm.payload));
          Nb ||= Um, (null === (Am = ab) || void 0 === Am ? void 0 : Am.conn) === mm.conn && (sb = Hm)
        } else if (mm.BB === Dd.Nc.ResumeComplete) {
          var Dm;
          Pb = mm.conn, mm.conn === Bb && (Bb = 0, Ab = Db.has(mm.conn) ? 0 : mm.conn), null === (Dm = db) || void 0 === Dm || Dm.resume.onResumeComplete(mm.conn)
        }
        return
      }
      mm.phase === Ad.I.Left ? uh = mm.conn : mm.phase === Ad.I.Activated && (null === (Hm = ab) || void 0 === Hm ? void 0 : Hm.conn) === mm.conn ? ab.activated = !0 : mm.phase === Ad.I.Resumed ? function(mm) {
        var Hm, Um;
        Lb = mm;
        const dm = db;
        if (null === dm || 0 === dm.heldConn || (null === (Hm = WF) || void 0 === Hm ? void 0 : Hm.conn) !== mm || !WF.resume || null === Ub) return;
        console.info(`${AF} the game resumed on conn ${mm}, waiting for its InitialInfo`);
        const xm = dm.heldConn;
        dm.heldConn = 0, WF.resume = !1, Ub.conn = mm, (null === (Um = ih) || void 0 === Um ? void 0 : Um.conn) === xm && (ih = {
          conn: mm,
          info: ih.info
        }), YH.c.apply({
          shopInfo: null,
          _shopVersion: eH.c
        })
      }(mm.conn) : mm.phase === Ad.I.Held ? function(mm) {
        var Hm;
        const Um = db,
          dm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.pendingHold) && void 0 !== Hm ? Hm : null;
        if (null !== Um && null !== dm && dm.conn === mm) return Um.pendingHold = null, Um.heldConn = mm, Lb = 0, console.warn(`${AF} the core holds the game, reconnecting`), Um.route.onDropped(dm.silent), void Um.resume.onDropped(dm.token);
        if (mm === Lb) {
          Lb = 0;
          const Hm = CF;
          null === Hm || Hm.isStopped || (console.info(`${AF} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Sk(Hm, "close", mm))
        }
      }(mm.conn) : mm.phase === Ad.I.Closed && (null === (Um = db) || void 0 === Um || null === (dm = Um.pendingHold) || void 0 === dm ? void 0 : dm.conn) === mm.conn && (db.heldConn === mm.conn ? function(mm) {
        const Hm = mm.heldConn,
          Um = mm.dropCode;
        zk(mm, "refused"), console.info(`${AF} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Zk(Hm, !1), Rk(Hm, Um, "", !0)
        }))
      }(db) : db.pendingHold = null), mm.phase !== Ad.I.Held && mm.phase !== Ad.I.Left && mm.phase !== Ad.I.Closed || (Db.add(mm.conn), mm.conn === Ab && (Ab = 0));
      const Bm = Object.keys(Ad.I).find((Hm => Ad.I[Hm] === mm.phase)),
        Pm = 0 === mm.code ? "" : ` (code ${mm.code})`;
      console.info(`${AF} conn ${mm.conn}: ${null!==Bm&&void 0!==Bm?Bm:mm.phase}${Pm}, ${Jh} raw messages so far`), (null === (xm = Wh) || void 0 === xm ? void 0 : xm.conn) !== mm.conn || mm.phase !== Ad.I.Left && mm.phase !== Ad.I.Closed || xk(null), Yh !== mm.conn || mm.phase !== Ad.I.Left && mm.phase !== Ad.I.Closed || (Yh = null, null === Wh && null === fh && mB.e.setGame(void 0));
      for (const Fm of [...Mb]) try {
        Fm(mm.conn, mm.phase, mm.code)
      } catch (Lm) {
        (0, Bd.l)(Lm, `${AF} a connection listener threw`)
      }
    }

    function aR(mm, Hm, Um, dm, xm, Am) {
      var Dm;
      if ((0, NB.g)()) return;
      (0, IB.b)(Xb);
      const Bm = Hm === Ad.id.WEBGPU,
        Pm = dm === Ad.id.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        Lm = dm === Ad.id.RESTORE_LOST,
        Fm = (0, Qd.j)(Xb),
        hm = Bm && "lost" === Pm && function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kU.j)((0, bU.i)()),
            Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== Hm || void 0 === mm || !(0, pU.t)(mm)) && (0, KU.e)(QU, Um, qU)
        }(null === Fm || void 0 === Fm ? void 0 : Fm.message),
        am = Bm && (0, kU.m)(qb.adapter, Um, "lost" === Pm, Lm && !hm);
      null === (Dm = Sb) || void 0 === Dm || Dm.reload(Bm, Um, Pm, null === Fm || void 0 === Fm ? void 0 : Fm.message);
      const km = Bm && !hm ? (0, pd.Jb)(Pm, xm, Fm) : null;
      if (null !== km) {
        (0, hx.countRenderLost)(Pm, Fm, qb);
        const Hm = void 0 === Fm ? "" : ` (${Fm.message})`;
        return void mm.crash(hx.RENDER_RELOAD_SITE, new Error(`${(0,hx.renderReloadMessage)("webgpu",Pm,Um)} and ${km}${Hm}`))
      }
      const Rm = Bm ? "webgpu" : "webgl1" === Am ? "webgl1" : "webgl";
      if ("lost" === Pm && (0, NB.H)(), !Bm) {
        if (la.gaveUp(), !(0, GH.k)()) {
          (0, hx.countRenderLost)(Pm, Fm, qb);
          const Hm = void 0 === Fm ? "" : ` (${Fm.message})`;
          return void mm.crash(hx.RENDER_RELOAD_SITE, new hx.GraphicsLostError(`${(0,hx.renderReloadMessage)(Rm,Pm,Um)} and ${GH.d}${Hm}`))
        }
        console.warn(`${AF} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, hx.reportRenderReload)(Rm, Um, uF, {
        from: "game",
        cause: Pm,
        restoreLost: Lm,
        adapterRemembered: am,
        error: Fm,
        context: qb,
        session: Al(mm.sunShadowsHeld()),
        hiddenRestores: cU.c.restored,
        hiddenKillRetry: hm,
        hiddenRestoreFallback: dm === Ad.id.LOST ? cU.c.fallback : null
      }), (0, NB.A)();
      const lm = () => {
        Bm && "lost" !== Pm ? kR() : Ia.reload(kR, Bm)
      };
      (0, bm.e)() ? (0, xU.e)().then(lm): lm()
    }

    function kR() {
      (0, NB.A)(), Ia.forget(), null === Wh && null === fh || (0, ox.f)(), queueMicrotask((() => {
        Wk(), (0, bm.e)() && Ra.hold(!0), RR()
      }))
    }

    function RR() {
      const mm = () => {
        (0, xU.f)().then(aH.j)
      };
      (0, hx.flushCrashReports)(aH.e).then(mm, mm)
    }

    function lR() {
      const mm = CF;
      null === mm || mm.isStopped || null === WF || oh || !mm.hasPendingCommands() || NR(mm, !1, "budget")
    }

    function IR(mm) {
      var Hm;
      const Um = Wh;
      mm.persisted || null === Um || (null === (Hm = WF) || void 0 === Hm ? void 0 : Hm.conn) !== Um.conn || WF.left || Um.leave()
    }

    function NR(mm, Hm, dm) {
      let xm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const Dm = oh;
      oh = !0;
      try {
        const Bm = mm.rings.net.cursor >= aF;
        Bm && "all" !== dm && !document.hidden && wR("backlog", `a shown tab's net-in is ${mm.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(mm, Hm, dm, xm, Am, Dm) {
          var Bm, Pm, Lm, Fm, hm;
          if (qa) return !1;
          const bm = "animationFrame" === Am && !Dm,
            am = performance.now();
          if (hl(mm, pR), qa || mm.isStopped) return !1;
          eR() && ph("modelsIn");
          Ck(), Qh = performance.now();
          const km = Qh;
          uh = null, Th = !1, (0, VU.O)(), null === (Bm = Ah) || void 0 === Bm || Bm.beforeFrame(), hD(Qh, mm), (0, VU.H)(Qh, MR), nh = !0;
          const lm = Hm && TR();
          var Nm;
          null !== TF && null !== cU.c.beforeFrame(TF, Qh, "game", lm) && (null === (Nm = vb) || void 0 === Nm || Nm(mm));
          let sm;
          const pm = th;
          th = bm ? Xh : vh;
          try {
            sm = mm.frame(Qh, lm, dm)
          } finally {
            nh = !1, th = pm
          }
          if (!sm) return !1;
          const Mm = mm.lastFrameKind;
          null === (Pm = Sb) || void 0 === Pm || Pm.frame(mm, Mm, {
            enteredMs: am,
            coreStartMs: km,
            caller: Am,
            netAll: dm,
            nested: Dm,
            skippedAnimationFrames: zh
          }), Dm || (zh = 0);
          zb.observe(null !== (Lm = null === (Fm = mm.lastHeader) || void 0 === Fm ? void 0 : Fm.chunksCancelled) && void 0 !== Lm ? Lm : 0);
          const Km = (0, NU.e)(Mm);
          (function(mm) {
            null !== XP && XP.afterFrame(performance.now(), mm)
          })(Km), null === (hm = rb) || void 0 === hm || hm.frame(mm, Qh), Hm && (ba = Km);
          Km && ((0, WH.b)(), (0, bU.e)(Qh), jh = Qh, xa.frame(Qh), ka.end());
          !Dm && (0, YA.f)() && (0, YA.r)(performance.now() - km, bm);
          if (null !== Tb) try {
            Tb.frameRan(mm, Qh, performance.now(), Mm)
          } catch (qm) {
            hR(qm)
          }
          "drawn" === Mm && uR() && function() {
            for (const mm of [...kB]) mm()
          }();
          mm.forEachNetOut(SR);
          const Qm = WF;
          null !== uh && (null === Qm || void 0 === Qm ? void 0 : Qm.conn) === uh && rR(Qm, dH.j);
          JR(mm), Fa.watching && function(mm) {
            const Hm = Fa.frame(La, mm.headerWord(Dd.eb.LoadSteps));
            if (null === Hm) return;
            setTimeout((() => {
              Wh === Hm && La !== Hm && (0, Rm.x)()
            }), 0)
          }(mm);
          (function(mm) {
            const Hm = 0 !== (mm.headerWord(Dd.eb.LoadSteps) & Dd.sb.JoinPreload);
            Hm !== wh && (wh = Hm, (0, hx.setCrashAdPreload)(Hm), (0, Ix.$)())
          })(mm), Hm && (! function(mm) {
            var Hm, dm, xm, Am, Dm, Bm;
            if (null === Wh || !TR()) return;
            const Pm = mm.headerWord(Dd.eb.LoadSteps);
            null === Ha || La === Wh && !Ha.frame(Qh, 0 !== (Pm & Dd.vb.TerrainDrawn)) || (Ha = null);
            null === Ua || La === Wh && !Ua.frame(Qh) || (Ua = null);
            null !== (Hm = da) && void 0 !== Hm && Hm.frame(Qh) && (da = null);
            if (0 === (Pm & Dd.sb.PlayerBound)) return;
            const Lm = mm.lastHeader,
              Fm = !Kb || 0 === (null === Lm || void 0 === Lm ? void 0 : Lm.renderPending);
            !Ob && Fm && (Ob = !0, performance.mark(hF));
            if (La === Wh) return;
            const hm = null !== (dm = null === Lm || void 0 === Lm ? void 0 : Lm.firstView) && void 0 !== dm ? dm : Ad.ib.NotYet;
            if (Kb && hm === Ad.ib.NotYet) return void(0, Sx.n)();
            const bm = !0 === (null === (xm = (0, HH.h)()) || void 0 === xm ? void 0 : xm.isSessionLive);
            if (Wb && (0, NB.N)()) {
              const mm = bm && !document.hidden && 0 !== (Pm & Dd.sb.ProgramsAlone);
              wb.frame(Wh, performance.now(), mm)
            }
            if (Wb && (!bm || !Fm)) return;
            var am;
            La = Wh, ka.shown(), (0, xB.d)().view(), Kb && null !== Ub && (0, sD.f)(Ub.game, null !== (am = mm.firstViewTerrainCodes()) && void 0 !== am ? am : []);
            const km = Wh;
            if (setTimeout((() => {
                if (Wh === km) {
                  const mm = performance.now();
                  (0, Sx.k)((() => {
                    Wh === km && (0, Rm.w)(mm)
                  }))
                }
              }), 0), null === (Am = Rh) || void 0 === Am || Am.playable(), function() {
                clearTimeout(VF), VF = setTimeout((() => {
                  FR() && kl((mm => {
                    let {
                      prefetchWorldgenWorker: Hm
                    } = mm;
                    Hm()
                  }))
                }), KF)
              }(), rU(km, Rl), Wb) return void((0, NB.N)() && (0, Rm.K)(wb.ms));
            Wb = !0, (0, hx.countGlOpenBack)(), Aa.done(), xa.shown(), performance.mark(JB.e), null === (Dm = rb) || void 0 === Dm || Dm.view(), (0, aA.q)("render") && Promise.all([Um.e(106), Um.e(67)]).then((() => Um(8259))).then((mm => {
              let {
                renderDebugPlayable: Hm
              } = mm;
              Hm()
            }), (mm => {
              console.warn("The render debug topic didn't load", mm)
            }));
            const lm = Math.round(performance.now()),
              Nm = mm.readViewQueuedPrograms();
            null !== Nm && (0, Rm.eb)("wasm_view_links", lm, (0, Im.Bc)(Nm));
            const sm = null === ma || null === Yb ? 0 : Math.max(0, Yb - ma),
              pm = null === ma ? null : Math.max(0, lm - ma),
              Mm = Kb ? mm.readFirstViewWait(sm, null !== pm && void 0 !== pm ? pm : 0) : null;
            null !== Mm && (0, Rm.cb)(Mm);
            Kb && (0, pD.e)(mm);
            let Km = null;
            if (Kb && hm !== Ad.ib.Drawn) {
              const Hm = hm === Ad.ib.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Um
                } = nR(mm);
              if (console.warn(`${AF} playable at ${lm} ms on the first view's ${Hm} backstop, ${Um}: it wasn't drawn whole in time`), Km = {
                  backstop: Hm,
                  cause: Um
                }, (0, Rm.eb)("wasm_view_backstop", lm, `${Hm}:${Um}`), "held_draws" === Hm && (Ua = function(mm, Hm) {
                  const Um = CP(mm);
                  return (0, Rm.bb)({
                    rows: Um,
                    atView: !0
                  }), 1 === Um.length && Um[0].value.startsWith("held_n:") ? new ZP(mm, Hm) : null
                }((() => mm.takeHeldRows()), lm)), "long" === Hm) {
                var Qm, qm;
                const Hm = null !== (Qm = null === (qm = Ub) || void 0 === qm ? void 0 : qm.game) && void 0 !== Qm ? Qm : "";
                Ha = new zx.e((() => {
                  const {
                    cause: Um,
                    census: dm
                  } = nR(mm);
                  (0, hx.reportFirstViewNoTerrain)(Hm, Um, dm, function(mm) {
                    var Hm, Um, dm, xm, Am, Dm;
                    let Bm = "closed";
                    !0 === (null === (Hm = db) || void 0 === Hm ? void 0 : Hm.resume.isResuming()) ? Bm = "held" : (null === (Um = WF) || void 0 === Um ? void 0 : Um.ws.readyState) === WebSocket.OPEN && (Bm = "open");
                    const Pm = performance.now(),
                      {
                        at: Lm,
                        lastMessageAt: Fm,
                        bytes: hm,
                        yP: bm
                      } = gh;
                    return {
                      connection: Bm,
                      sinceServerMessageMs: null === Fm ? null : Pm - Fm,
                      chunks: mm.readFirstViewChunks(),
                      worldgen: null !== (dm = null === (xm = fF) || void 0 === xm ? void 0 : xm.state) && void 0 !== dm ? dm : "idle",
                      worldgenWaiting: null === fF ? 0 : fF.waiting,
                      pingSentId: mm.headerWord(Dd.eb.PingSent),
                      pingIdAtJoin: bm,
                      pingAnswered: null !== (Am = null === (Dm = Tb) || void 0 === Dm ? void 0 : Dm.lastAnsweredPing()) && void 0 !== Am ? Am : null,
                      wsBufferedBytes: null === WF ? null : WF.ws.bufferedAmount,
                      netOutDropped: rh,
                      bytesReceived: hm,
                      sinceJoinMs: null === Lm ? null : Pm - Lm
                    }
                  }(mm), uF), (0, fH.s)("noTerrain")
                }))
              }
            } else console.info(`${AF} playable at ${lm} ms${Kb?"":" (no renderer)"}`);
            da = iB({
              readCounts: mm => {
                var Hm, Um, dm;
                return (null === (Hm = Wh) || void 0 === Hm ? void 0 : Hm.conn) === Ab && null !== (Um = null === (dm = CF) || void 0 === dm ? void 0 : dm.readFillCounts(mm)) && void 0 !== Um && Um
              },
              readPosition: LR,
              renderDistance: ml
            }, lm), null === (Bm = Sb) || void 0 === Bm || Bm.playable({
              at: lm,
              sinceBoundMs: pm,
              rendererBound: Kb,
              shownBy: Km
            }), setTimeout(Cb, 0), (0, UU.e)().catch((mm => {
              console.error(`${AF} item sprites didn't load, so item particles show the missing texture`, mm)
            })), yD.c.warm()
          }(mm), Km && null !== Wh && 0 !== (mm.headerWord(Dd.eb.LoadSteps) & Dd.vb.MeshLanded) && (ha = Wh), (0, ED.n)(null !== Wh && ha === Wh && La !== Wh), (0, ED.q)(null !== Wh), (0, ED.u)(null !== Wh && La === Wh));
          (0, Td.N)(mm, {
            worldgen: fF,
            mesh: iF
          }),
          function(mm) {
            mm.forEachEvent(aD);
            for (const Hm of bD) try {
              (0, BD.d)(Hm)
            } catch (qm) {
              if ((0, Bd.g)(qm)) {
                mm.crashOn(Td.i, qm);
                break
              }
              console.error(`${LD} an input action listener threw`, qm)
            }
            bD.length = 0
          }(mm), xm && (0, IU.e)();
          return !mm.isStopped
        }(mm, Hm, "all" === dm || Bm, xm, Am, Dm)
      } finally {
        oh = Dm, Dm || (ch = performance.now(), Hk())
      }
    }

    function sR(mm) {
      console.error(`${AF} a frame-start listener threw`, mm)
    }

    function pR() {
      var mm, Hm, Um, dm;
      null === (mm = Bh) || void 0 === mm || mm.drain(QF, qF), null === (Hm = bh) || void 0 === Hm || Hm.drain(QF), null === (Um = ah) || void 0 === Um || Um.drain(performance.now()), Zb(QF), null === (dm = Fh) || void 0 === dm || dm.drain()
    }

    function MR(mm) {
      console.error(`${AF} a before-frame listener threw`, mm)
    }

    function KR(mm) {
      var Hm, Um;
      const dm = CF;
      if (null === dm) return;
      if (vR()) return void xa.shown();
      const xm = xa.end(mm, performance.now());
      if (null === xm) return;
      const {
        cause: Am,
        census: Dm,
        loadSteps: Bm
      } = nR(dm), Pm = {
        cause: Am,
        bound: 0 !== (Bm & Dd.sb.PlayerBound),
        preload: 0 !== (Bm & Dd.sb.JoinPreload),
        startupLoaded: TR(),
        renderPending: null !== (Hm = null === (Um = dm.lastHeader) || void 0 === Um ? void 0 : Um.renderPending) && void 0 !== Hm ? Hm : 0,
        wait: dm.readFirstViewWait(0, 0),
        canvasEmpty: null !== ub && (0, Jx.f)(ub.element, ub.canvas)
      };
      Pm.bound && null === Pm.wait && console.warn(`${AF} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, hx.reportFirstViewUnshown)(Pa, xm, Pm, Dm, uF), "hidden" !== mm && "pagehide" !== mm || (0, hx.flushCrashReports)(aH.e)
    }

    function QR() {
      document.hidden ? (aa = !0, wb.hidden(performance.now()), KR(cR())) : xa.pageShown(performance.now())
    }

    function qR() {
      KR(document.hidden ? cR() : "pagehide")
    }

    function cR() {
      return (0, rd.b)(performance.now()) ? "ad" : "hidden"
    }

    function vR() {
      var mm;
      return !0 === (null === (mm = CF) || void 0 === mm ? void 0 : mm.isStopped) || qa || (0, NB.g)()
    }

    function XR() {
      var mm, Hm, Um;
      return null !== (mm = null !== (Hm = null === (Um = Ub) || void 0 === Um ? void 0 : Um.game) && void 0 !== Hm ? Hm : Gh) && void 0 !== mm ? mm : ""
    }

    function tR() {
      Da || (Da = !0, Aa.start(performance.now(), document.hidden, eF && null !== CF ? "core_ready" : "boot") && (Ba = !0, document.addEventListener("visibilitychange", ZR), window.addEventListener("pagehide", CR), Na && (Pm.l.subscribe("leftPlayPage", (() => {
        jR("left")
      })), Pm.l.subscribe("joinFailed", (() => {
        Aa.done()
      }))), (0, hx.warmCrashCounts)()))
    }

    function jR(mm) {
      var Hm, Um;
      if (vR() || "left" !== mm && Na && !(0, Sd.f)(window.location.pathname)) return void Aa.done();
      const dm = performance.now(),
        xm = Aa.end(mm, dm);
      if (null === xm) return;
      const Am = null !== (Hm = null === (Um = (0, bm.d)()) || void 0 === Um ? void 0 : Um.endedAt) && void 0 !== Hm ? Hm : null,
        Dm = (0, bm.e)() ? "showing" : null !== Am && Am >= dm - xm.waitedMs ? "shown" : "none";
      (0, hx.reportBootUnshown)(XR(), xm, {
        matchmaking: (0, mU.d)(),
        pack: (0, lm.b)(),
        videoAd: Dm
      }, uF), "hidden" !== mm && "pagehide" !== mm || (0, hx.flushCrashReports)(aH.e)
    }

    function ZR() {
      document.hidden ? jR("hidden") : Aa.pageShown(performance.now())
    }

    function CR() {
      jR(document.hidden ? "hidden" : "pagehide")
    }

    function nR(mm) {
      const Hm = (0, HH.h)(),
        Um = (0, HH.t)(),
        dm = null === Hm || null === Um ? null : Um.readDrawCensus(Hm.api),
        xm = mm.headerWord(Dd.eb.LoadSteps);
      return {
        cause: (0, zx.m)(xm, dm),
        census: dm,
        loadSteps: xm
      }
    }
    const oR = {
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

    function zR(mm) {
      return Object.entries(oR).filter((Hm => {
        let [Um] = Hm;
        return 0 !== (mm & Dd.vb[Um])
      })).map((mm => {
        let [, Hm] = mm;
        return Hm
      }))
    }

    function JR(mm) {
      var Hm;
      if (Wb) return void
      function(mm) {
        var Hm;
        const Um = !0 === (null === (Hm = ab) || void 0 === Hm ? void 0 : Hm.activated) ? ab.join : null,
          dm = Gb.take(mm.headerWord(Dd.eb.LoadSteps), {
            activated: Um,
            joining: fh,
            joined: null !== Wh
          });
        if (0 === dm) return;
        const xm = performance.now();
        for (const Am of zR(dm))(0, Rm.G)(Am, xm)
      }(mm);
      if (null === Yb && TR() && (Yb = performance.now()), null === Wh || 0 === (mm.headerWord(Dd.eb.LoadSteps) & Dd.sb.PlayerBound) ? ma = null : ma ??= performance.now(), null === fh && null === Wh) return;
      null === Yb || ib || (ib = !0, (0, Rm.eb)("wasm_startup_loaded", Yb));
      let Um = 0;
      null !== Wh ? Um = -1 : !0 === (null === (Hm = ab) || void 0 === Hm ? void 0 : Hm.activated) && (Um = ~Dd.vb.TerrainDrawn);
      const dm = mm.headerWord(Dd.eb.LoadSteps) & Um & ~fb;
      if (0 === dm) return;
      fb |= dm;
      const xm = performance.now();
      0 !== (dm & Dd.vb.PlayerChunk) && (Aa.done(), xa.playerChunk(xm, document.hidden), Pa = XR(), (0, hx.warmCrashCounts)());
      for (const Am of zR(dm))(0, Rm.eb)(Am, xm)
    }

    function uR() {
      return Kb && TR()
    }

    function TR() {
      return kh && eR()
    }

    function eR() {
      return null === Bh || Bh.startupDone
    }

    function SR(mm, Hm) {
      const Um = WF;
      (null === Um || void 0 === Um ? void 0 : Um.conn) === mm ? rR(Um, Hm) : rh++
    }

    function rR(mm, Hm) {
      const {
        ws: Um
      } = mm;
      return Um.readyState === WebSocket.OPEN ? (Um.send(Hm), !0) : Um.readyState === WebSocket.CONNECTING && mm.pendingBytes + Hm.byteLength <= NF ? (mm.pending.push(Hm.slice()), mm.pendingBytes += Hm.byteLength, !0) : (rh++, !1)
    }

    function gR() {
      return null !== Wh && uR()
    }

    function yR() {
      var mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im, Nm, sm;
      qa = !0, Ra.stop(), ka.end(), null === (mm = da) || void 0 === mm || mm.stopped(), da = null, (0, BP.endLookDebugTake)(), XP = null, nk(), (0, VU.K)().unlockPointer(), (0, VU.I)(null), null === (Hm = Dh) || void 0 === Hm || Hm(), Dh = null, null === (Um = (0, HH.t)()) || void 0 === Um || Um.followCursorAim(null), (0, IU.Q)(), (0, HH.d)(), JF.stop(), null === (dm = yb) || void 0 === dm || dm(), yb = null, null === (xm = Eb) || void 0 === xm || xm(), Eb = null, null === (Am = Vb) || void 0 === Am || Am(), Vb = null, (0, xB.o)(), null === (Dm = Tb) || void 0 === Dm || Dm.stop(), Tb = null, null === (Bm = eb) || void 0 === Bm || Bm.stop(), eb = null, (0, rx.g)(null), null === (Pm = OF) || void 0 === Pm || Pm(), OF = null, null === (Lm = fF) || void 0 === Lm || Lm.stop(), fF = null, null === (Fm = iF) || void 0 === Fm || Fm.stop(), iF = null, null !== (hm = oF) && void 0 !== hm && null !== (bm = hm.textures) && void 0 !== bm && bm.assets && (0, wD.g)(null), null === (am = oF) || void 0 === am || am.stop(), oF = null, zF = null;
      const pm = mh;
      mh = null, pm && (pm.stop(), Ll(pm)), null === (km = bh) || void 0 === km || km.dispose(), bh = null, null === (Rm = ah) || void 0 === Rm || Rm.dispose(), ah = null, Bh = null, null === (lm = Lh) || void 0 === lm || lm(), Lh = null, null === (Im = xh) || void 0 === Im || Im(), xh = null, null !== Ch && (clearTimeout(Ch), Ch = null), null === (Nm = Ah) || void 0 === Nm || Nm.stop(), Ah = null, Ga(), mB.e.release(), ck();
      const Mm = Fh;
      Fh = null;
      try {
        null === Mm || void 0 === Mm || Mm.dispose()
      } catch (Km) {
        console.warn(`${AF} the sky's images didn't release`, Km)
      }(0, VD.i)(null), null === (sm = jF) || void 0 === sm || sm.pagePreviews().endSession(null === (0, SH.p)())
    }

    function ER(mm) {
      if (!(0, Lm.g)() || null !== ja) return;
      let Hm = null,
        Um = null,
        dm = !1,
        xm = !1;
      const Am = {
        cancel: () => {
          var mm;
          dm = !0, xm || (0, xB.d)().releaseHeld(), null !== Hm && (clearTimeout(Hm), Hm = null), null === (mm = Um) || void 0 === mm || mm(), Um = null, ja === Am && (ja = null)
        }
      };
      ja = Am;
      let Dm = performance.now();
      const Bm = () => {
          Hm = setTimeout(Pm, 500)
        },
        Pm = () => {
          var Pm, Fm;
          if (Hm = null, dm) return;
          const hm = (bm = function(mm) {
            var Hm, Um;
            const dm = CF;
            return {
              on: (0, Lm.g)(),
              playPage: Na,
              sessionLive: eF && null !== dm && !dm.isStopped && !qa && !ta,
              inGame: null !== Wh || null !== fh || null !== ab,
              replay: mm,
              leaveShown: null !== lb || null !== db,
              socketOpen: null !== WF && !WF.left,
              leaveUnwalked: Th || oh || nh,
              previewsOpen: null !== jF && !jF.pagePreviews().canDropInstance(),
              previewsStopped: null !== (Hm = null === (Um = jF) || void 0 === Um ? void 0 : Um.pagePreviews().isStopped) && void 0 !== Hm && Hm,
              loaderCan: (0, rH.d)()
            }
          }(mm())).on ? bm.playPage ? bm.sessionLive ? bm.inGame ? {
            reason: "inGame",
            wait: "never"
          } : bm.replay ? {
            reason: "replay",
            wait: "never"
          } : bm.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : bm.loaderCan ? bm.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : bm.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : bm.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : bm.previewsOpen ? {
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
          var bm;
          if (null === hm) return xm = !0, Am.cancel(), void
          function() {
            var mm, Hm, Um, dm, xm, Am, Dm, Bm;
            const Pm = CF;
            if (null === Pm) return;
            const Lm = performance.now();
            let Fm = null;
            try {
              Fm = (0, SH.s)()
            } catch {
              Fm = null
            }
            const hm = null === Fm ? 0 : Fm.buffer.byteLength / 1048576;
            Pm.retire(), yR(), null === (mm = Xa) || void 0 === mm || mm(), Xa = null;
            const bm = null === (Hm = null === (Um = jF) || void 0 === Um ? void 0 : Um.pagePreviews().dropInstance()) || void 0 === Hm || Hm;
            null === (dm = va) || void 0 === dm || null === (xm = dm.__destroy_into_raw) || void 0 === xm || xm.call(dm), va = null, (0, YU.y)(null), CF = null, TF = null, QF = null, qF = null, Kb = !1, Xb = null, (0, sU.g)(null), Qb = null, ub = null, Rh = null, kh = !1, ra.forgetInstance(), null === (Am = jF) || void 0 === Am || Am.pageBuiltInAnimationPack().forgetInstance(), null === (Dm = EU.wasmNetReady) || void 0 === Dm || Dm.call(EU, (() => 0)), delete window[gB], Hh = null;
            const am = Ma;
            Ma = null, null !== am && jU.d.drop(am.surface);
            if (Ka = null === am ? 0 : vU(am), null === (Bm = pa) || void 0 === Bm || Bm.remove(), pa = null, !bm) return void Ok("the previews kept the page's renderer as the core recycled");
            try {
              var km;
              null === (km = Fm) || void 0 === km || km.grow(0)
            } catch (Rm) {
              console.warn(`${AF} the old core's memory would not detach its views`, Rm)
            }
            if ((0, OB.k)(), !(0, rH.n)()) return void Ok("the loader kept the core's instance as it recycled");
            Fm = null, eF = !1, gF = rF(), qa = !1, ta = !0, Za++, JF.resume(), (0, NB.d)(), globalThis.__bloxdCoreRecycles = Za, console.info(`${AF} core recycled: ${hm.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Lm)} ms`)
          }();
          const am = null !== (Pm = null === (Fm = jF) || void 0 === Fm ? void 0 : Fm.pagePreviews()) && void 0 !== Pm ? Pm : null;
          if ("previews" !== hm.wait || null === am) return "poll" !== hm.wait || performance.now() - Dm >= 15e3 ? (Am.cancel(), void console.info(`${AF} core kept: ${hm.reason}`)) : void Bm();
          Um = am.onIdle((() => {
            Um = null, dm || (Dm = performance.now(), Bm())
          }))
        };
      (0, Lm.c)().then((mm => {
        if (!dm) {
          if (null !== mm) return Am.cancel(), void console.info(`${AF} core kept: ${mm}`);
          Dm = performance.now(), Bm()
        }
      }))
    }

    function VR() {
      JF.freeSounds()
    }

    function WR() {
      var mm;
      if (null === (mm = ja) || void 0 === mm || mm.cancel(), !ta) return;
      ta = !1;
      const Hm = performance.now();
      ea(ca, (() => {})), gF.then((mm => {
        console.info(`${AF} core rebooted after recycle ${Za}: ${null===mm?"failed":"running"} in ${Math.round(performance.now()-Hm)} ms`)
      }))
    }

    function OR(mm, Hm) {
      var Um, dm;
      const xm = null !== (Um = null === (dm = mh) || void 0 === dm ? void 0 : dm.details()) && void 0 !== Um ? Um : {},
        Am = mm.site === BF || mm.site === PF || mm.site === hx.RENDER_RELOAD_SITE || mm.site === LF ? mm.error instanceof WebAssembly.RuntimeError || mm.error instanceof ld.d : !(0, pd.I)(mm.error) && (0, Td.H)(mm);
      Am && mm.error instanceof Error && (0, SH.Y)(mm.error);
      const Dm = Am || mm.site === Td.s ? (0, hx.readTrap)(mm.error) : null,
        Bm = null !== Dm && (0, Ld.d)(Dm.kind, Dm.refusedBytes) ? Dm.refusedBytes : 0,
        Pm = (0, Bx.n)(),
        Lm = null === Hh ? (0, SD.i)(function() {
          try {
            return (0, SH.s)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Bm, Pm) : Hh.ceilingMayRefuse(Bm, Pm),
        Fm = Bm > 0 && !Lm && fk() && !(0, NB.g)() ? (0, Bx.r)() : void 0;
      var hm;
      if (yR(), (0, NB.g)()) return Ia.releaseNow(), console.warn(`${AF} the session stopped at ${mm.site} as the page reloads`, mm.error), void((0, pd.I)(mm.error) || (null === (hm = mm.header) || void 0 === hm ? void 0 : hm.lastError) === Ad.Q.CoreBusy || (0, hx.reportStoppedCore)(mm, Hm, Dm, {
        memoryDetails: xm,
        memoryStep: Fm
      }));
      (0, hx.showCrash)(mm, Hm, Dm, {
        memoryDetails: xm,
        memoryStep: Fm
      })
    }

    function fR(mm) {
      var Hm, Um;
      let {
        text: dm,
        reload: xm,
        stillBlocked: Am
      } = mm;
      if (Qa) return;
      Qa = !0;
      const Dm = GR(dm, !1);
      (0, hx.reportNoGraphicsScreen)(Dm, "final"), Aa.done(), (0, Ix.ob)(), null === (Hm = lb) || void 0 === Hm || Hm.abort(), lb = null, mB.e.release();
      const Bm = Na ? null !== (Um = dm.cancel) && void 0 !== Um ? Um : "general:back" : null;
      !async function(mm, Hm, Um) {
        let dm = mm;
        for (; await zH(dm) && Hm;) {
          if (null === Um || tU(!1) || tU(!0)) return void(0, aH.j)();
          dm = GR(Um, !0)
        }
        Na && (0, aH.h)("/")
      }({
        ...Dm,
        cancel: Bm
      }, xm, null === Am ? null : {
        ...Am,
        cancel: Bm
      })
    }

    function GR(mm, Hm) {
      if ("graphicsLost" !== mm.noGraphics || !(0, pd.Hb)((0, pd.$b)())) return mm;
      return {
        ...(Hm ? vH.n : vH.u)("noContext", (0, KB.c)()),
        cancel: mm.cancel
      }
    }

    function wR(mm, Hm) {
      const Um = performance.now();
      return !(Um - eh[mm] < sF) && (eh[mm] = Um, console.warn(`${AF} ${Hm}`), !0)
    }

    function YR(mm) {
      const {
        input: Hm,
        net: Um,
        worker: dm
      } = mm.rings, xm = mm.optionsDropped, Am = Hm.dropped + xm + Um.dropped + dm.dropped + rh;
      Am !== Sh && wR("dropped", `${Am} records dropped so far (input ${Hm.dropped}, options ${xm}, net ${Um.dropped}, worker ${dm.dropped}, net-out ${rh})`) && (Sh = Am)
    }

    function iR() {
      var mm, Hm;
      const Um = (0, lx.f)();
      if (null === Um) return null;
      const dm = (0, dB.j)((0, nx.f)(Um), (0, xB.d)().distanceCeiling());
      return {
        ...dm,
        horizontal: Math.min(dm.horizontal, null !== (mm = null === (Hm = mh) || void 0 === Hm ? void 0 : Hm.shedDistanceInUse()) && void 0 !== mm ? mm : 1 / 0)
      }
    }

    function ml() {
      var mm;
      return !1 === (null === (mm = CF) || void 0 === mm ? void 0 : mm.isStopped) ? CF.addDistanceInUse() : null
    }

    function Hl(mm) {
      var Hm;
      return (null === (Hm = Ma) || void 0 === Hm ? void 0 : Hm.surface) === mm
    }

    function Ul() {
      (0, MU.j)() && Hb()
    }
    const dl = new WeakSet;

    function xl(mm) {
      try {
        var Hm, Um;
        const dm = (0, WU.f)(),
          {
            bufferWidth: xm,
            bufferHeight: Am
          } = (0, WU.h)(dm);
        return {
          backend: wU.c[mm],
          device: (0, Mx.b)(),
          reach: null === Wh ? null : null !== (Hm = null === (Um = Rh) || void 0 === Um ? void 0 : Um.reachInJoinedGame()) && void 0 !== Hm ? Hm : null,
          pixelN: dm.n,
          pixels: xm * Am,
          samples: Jb
        }
      } catch (dm) {
        return console.warn("Failed to read what the page draws for its GPU memory", dm), null
      }
    }

    function Al(mm) {
      var Hm, Um;
      return {
        samples: Kb ? Jb : null,
        sunShadows: mm,
        renderDistance: null !== (Hm = null === (Um = iR()) || void 0 === Um ? void 0 : Um.horizontal) && void 0 !== Hm ? Hm : null
      }
    }

    function Dl(mm) {
      Gh = mm, (0, Ix.$)()
    }

    function Bl() {
      var mm, Hm, Um;
      const dm = iR();
      return {
        ...null === (mm = mh) || void 0 === mm ? void 0 : mm.pageKillSnapshot(),
        renderDistance: null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.horizontal) && void 0 !== Hm ? Hm : null,
        renderDistanceVertical: null !== (Um = null === dm || void 0 === dm ? void 0 : dm.vertical) && void 0 !== Um ? Um : null,
        chunkCap: Uh,
        budgetBasis: dh,
        renderBackend: (0, NB.T)(),
        adPreload: wh,
        ...(0, xB.d)().snapshot(),
        ...Za > 0 && {
          coreRecycles: Za
        },
        ...(0, Ym.i)(),
        ...(0, yB.i)(),
        ...(0, Nx.e)(Gh)
      }
    }

    function Pl() {
      var mm, Hm, Um, dm;
      if (null === mh) return ta ? function() {
        const mm = new AP.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => Ka,
            jsHeapBytes: AP.i,
            jsHeapFloorBytes: (0, AP.g)((0, Kx.b)())
          }),
          Hm = (0, SH.V)() ? (0, SH.s)().buffer.byteLength : 0;
        return mm.read(Hm), {
          wasmMainMiB: Math.round(Hm / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: Za,
          ...mm.snapshot(),
          renderBackend: (0, NB.T)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const xm = null !== (mm = null === (Hm = ub) || void 0 === Hm ? void 0 : Hm.canvas) && void 0 !== mm ? mm : null;
      return {
        ...mh.pageKillSnapshot(),
        renderBackend: (0, NB.T)(),
        canvasW: null !== (Um = null === xm || void 0 === xm ? void 0 : xm.width) && void 0 !== Um ? Um : null,
        canvasH: null !== (dm = null === xm || void 0 === xm ? void 0 : xm.height) && void 0 !== dm ? dm : null,
        canvasMP: null === xm ? null : Math.round(xm.width * xm.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === xm ? null : Jb,
        ...Za > 0 && {
          coreRecycles: Za
        }
      }
    }

    function Ll(mm) {
      var Hm;
      console.info(`${AF} wasm memory at the session's end`, mm.details());
      const Um = navigator.deviceMemory;
      (0, Nm.logClientMeasurement)("wasm_memory_end", function(mm, Hm) {
        const {
          wasmMainMiB: Um,
          wasmWorkersMiB: dm,
          peakStoredChunks: xm,
          footprintMiB: Am,
          footprintBudgetMiB: Dm,
          gpuMiB: Bm,
          storedChunks: Pm
        } = mm, Lm = {
          wasmMainMiB: Um,
          wasmWorkersMiB: dm,
          peakStoredChunks: xm,
          footprintMiB: Am,
          footprintBudgetMiB: Dm,
          gpuMiB: Bm,
          storedChunks: Pm,
          ...(0, Ix.W)(),
          playedS: (0, Ix.D)(),
          musicOff: 0 === Hm ? 1 : 0
        };
        return Object.fromEntries(Object.entries(Lm).filter((mm => "number" === typeof mm[1])))
      }(mm.pageKillSnapshot(), kH.d.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (Hm = (0, NB.T)()) && void 0 !== Hm ? Hm : "none",
        os: (0, sx.getOperatingSystem)(),
        deviceMemory: String(null !== Um && void 0 !== Um ? Um : "unreported")
      })
    }

    function Fl() {
      null !== mh && (mh.refreshStats(), Ll(mh))
    }

    function hl(mm, Hm) {
      if (!mm.isStopped) try {
        Hm()
      } catch (Um) {
        mm.crash(Td.w, Um)
      }
    }

    function bl() {
      return GF ??= Um.e(99).then((() => Um(56205))).catch((mm => {
        throw GF = null, mm
      })), GF
    }
    async function al() {
      const {
        createWorldgenWorker: mm,
        worldgenWorkerReady: Hm
      } = await bl();
      return await Hm(), mm
    }

    function kl(mm) {
      var Hm;
      null === (Hm = GF) || void 0 === Hm || Hm.then(mm, (() => {}))
    }
    const Rl = {
        joined: () => Wh,
        halted: () => qa
      },
      ll = {
        count: 0
      };

    function Il() {
      return performance.now() - Math.max(ch, vh) >= pF
    }

    function Nl(mm) {
      const Hm = document.hidden || Zh ? "all" : "budget";
      Zh = !0;
      const Um = NR(mm, !1, Hm, !0, "starved");
      var dm;
      Um && (YR(mm), null === (dm = mh) || void 0 === dm || dm.afterFrame());
      return Um
    }

    function sl(mm) {
      mm.isStopped || 0 === mm.rings.net.cursor || Il() && !Nl(mm) || mm.rings.net.cursor > 0 && performance.now() - vh >= pF / 2 && function(mm) {
        Ch ??= setTimeout((() => {
          Ch = null, sl(mm)
        }), pF)
      }(mm)
    }

    function pl(mm, Hm) {
      return async function(mm, Hm, Um) {
        let {
          stop: dm,
          stillWanted: xm,
          beforeReload: Am
        } = Um;
        const Dm = await (0, ND.l)(mm, {
          stillWanted: xm,
          beforeReload: async () => {
            dm(), await Promise.all([(0, hx.flushCrashReports)(aH.e), null === Am || void 0 === Am ? void 0 : Am()])
          },
          reload: aH.j
        });
        return Dm || Hm(), Dm
      }(mm, Hm, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: yR
      })
    }
    let Ml = !1;

    function Kl() {
      return Ml = !0, async function(mm, Hm, dm) {
        const {
          gamePackSource: xm
        } = await Um.e(161).then((() => Um(45191)));
        await AR.packStep(mm, ((Um, Am) => Um.packForGame(mm, xm(Hm), Am, dm)), dm)
      }(...arguments)
    }

    function Ql(mm) {
      ! function(mm, Hm) {
        mm((mm => {
          null === mm || void 0 === mm || mm.subscribe((mm => {
            let {
              pack: Um,
              gameSource: dm
            } = mm;
            Hm(null === dm || null === Um ? null : {
              pack: Um,
              source: "" === dm ? null : dm
            })
          }))
        }))
      }(UR, mm)
    }
    let ql = !1,
      cl = null,
      vl = !1,
      Xl = !1;

    function tl() {
      var mm;
      ql || (ql = !0, tH = (mm, Hm) => (0, NH.F)(sH.f.get().getCurrentLanguageCode(), mm, Hm), Ta("play", hH), (0, am.r)(new gl), Bm.gameBridge.attach(im.c), zl().catch((() => {})), (0, HH.u)((mm => {
        KH(mm.setTextHost)
      })), mm = Cl, Ib.add(mm), function(mm) {
        for (const Hm of Nh) mm(Hm);
        sh.add(mm)
      }((mm => {
        Zl(jl[mm])
      })))
    }
    const jl = {
      booted: Am.n.INITIALISE_NOA,
      texturesIn: Am.n.REGISTRATION,
      modelsIn: Am.n.SETUP_LIFEFORMS
    };

    function Zl(mm) {
      Pm.l.Oh("matchmakeAndPlayStepCompleted", {
        step: mm,
        totalSubSteps: 1
      })
    }

    function Cl(mm) {
      if (!vl) return;
      const {
        gameNameWithVariation: Hm,
        lobbyName: Um
      } = (0, am.b)();
      if (mm.code === dm.d.serverUpdating.code && !(0, am.j)()) return (new gl).leaveLive(), void ol(Hm, Um);
      Om.d.leftGame(Hm, mm.code), Pm.l.Oh("unwantedLeftGame", {
        reason: nl(mm),
        requiresRefresh: mm.requiresRefresh,
        canReconnect: null !== mm.reconnect,
        automaticallyReconnect: mm.reconnecting,
        canPlayAgain: mm.canPlayAgain,
        gameNameWithVariation: Hm,
        lobbyName: Um,
        leaveCode: mm.code
      }), (new gl).leaveLive()
    }

    function nl(mm) {
      return null !== mm.reasonKey ? {
        translationKey: mm.reasonKey
      } : "gameOrPluginKick" === mm.name ? (0, JH.b)(mm.reason) : `You have disconnected from the server.\n${mm.reason}`
    }

    function ol(mm, Hm) {
      var dm;
      dm = (0, Fm.x)(mm, Hm), Promise.resolve().then((() => Um(1997))).then((mm => {
        let {
          navigatePreserveSearch: Hm
        } = mm;
        Hm(dm)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", mm), (0, aH.h)(dm)
      }))
    }

    function zl() {
      return cl ??= Promise.all([Um.e(102), Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(122), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(335), Um.e(124), Um.e(307), Um.e(126), Um.e(65)]).then((() => Um(45124))).then((mm => {
        try {
          mm.attachPlayGameSources()
        } catch (Hm) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Hm),
            function(mm) {
              gF.then((Hm => {
                null === Hm || Hm.isStopped || qa ? console.warn(`${AF} the play sources threw as they attached, after the client stopped`, mm) : OR({
                  site: LF,
                  error: mm,
                  header: null
                }, uF)
              }))
            }(Hm), Hm
        }
      }), (mm => {
        throw cl = null, new HH.b(mm)
      })), cl
    }

    function Jl() {
      const mm = (0, UH.f)().catch((mm => {
        throw new HH.b(mm)
      }));
      return Promise.all([zl(), mm]).then((() => {}))
    }
    async function ul(mm, Hm) {
      tl(), Ml = !0, vl = !0;
      let Um = {
          place: mm.place,
          matchedAt: mm.matchedAt
        },
        Dm = mm.place.gameNameWithVariation;
      const Bm = (0, bm.e)();
      let Pm = null;
      const Lm = await ya({
        matchmake: async () => {
          let Hm = Um;
          if (Um = null, null === Hm) {
            const Um = await mm.rematch();
            if (Um.isError()) throw Pm = Um.asError().forward(), new Error(Um.asError().message);
            Hm = {
              place: Um.getValue(),
              matchedAt: performance.now()
            }
          }
          Dm = Hm.place.gameNameWithVariation, await (0, lm.c)();
          return {
            target: await (0, AH.g)(mm.userContext, Hm.place, dR(), Bm),
            matchedAt: Hm.matchedAt,
            freshMs: AH.e
          }
        },
        pageReady: Jl,
        onFailure: (mm, Hm) => {
          null === Pm && function(mm, Hm) {
            Aa.done(), (0, hx.reportPageJoinFailure)(mm, uF, Hm)
          }(mm, {
            sinceJoinStartMs: Hm,
            game: Dm
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => mm.userContext.invalidateTrafficCode(),
        signal: Hm
      });
      switch (Lm.kind) {
        case "joined":
          if (Bm) {
            setTimeout((() => {
              rm.ready()
            }), 0);
            const {
              game: mm
            } = Lm;
            (0, bm.r)((() => {
              mm.endJoinAd() && ((0, Rm.z)(), rm.adEnded())
            }))
          }
          return Xl || (Xl = !0, Vm.f.setItem(ym.gc, Vm.f.getItem(ym.gc) + 1), (0, Em.is99NightsCrazyGamesBundle)() && Vm.f.setItem(ym.ec, Vm.f.getItem(ym.ec) + 1)), vl ? (Zl(Am.n.CONNECT_TO_GAME_SERVER), Zl(Am.n.SHADER_PACK), function() {
            var mm, Hm;
            return null !== (mm = null === (Hm = Rh) || void 0 === Hm ? void 0 : Hm.runsInJoinedGame()) && void 0 !== mm && mm
          }() && (0, gm.reportShaderPackSession)(mm.userContext, Dm).catch((mm => {
            console.error("Failed to report the shader pack session", mm)
          })), function() {
            const mm = function() {
              var mm, Hm;
              return null !== (mm = null === (Hm = Rh) || void 0 === Hm ? void 0 : Hm.couldntRunInJoinedGame()) && void 0 !== mm ? mm : null
            }();
            null !== mm && (0, gm.reportShaderPackCouldntRun)(mm)
          }(), xm.e.value(void 0)) : rl("The server ended the game as it joined");
        case "failed":
          if (!Lm.reloading) {
            if (null !== Pm) return Pm;
            if ((Lm.error instanceof dH.l || Lm.error instanceof dH.c) && Lm.error.code === dm.d.serverUpdating.code) {
              if (Hm.aborted) return rl("Left the game while it loaded");
              const {
                gameNameWithVariation: mm,
                lobbyName: Um
              } = (0, am.b)();
              return ol(mm, Um), rl("The server is updating")
            }
            return Lm.error instanceof bH.c ? xm.e.errorWithCode(Lm.error.messageKey, Am.n.SHADER_PACK, {
              severity: "medium"
            }) : xm.e.errorWithCode(function(mm) {
              if (mm instanceof dH.z || mm instanceof wm.d) return mm.message;
              if (Tl(mm)) return (0, mH.l)(mm.code, mm.serverText);
              return mH.d
            }(Lm.error), Am.n.CONNECT_TO_GAME_SERVER, {
              error: el(Lm.error) ? Lm.error : void 0,
              severity: Sl(Lm.error),
              gameServerUnreachable: (0, xH.c)(Lm.error),
              joinFailure: (0, xH.f)(Lm.error),
              rematch: (0, fm.c)(Lm.error),
              gameRefused: (0, Gm.c)(Lm.error)
            })
          }
          return rl("Reloading into the new build");
        case "stopped":
          return rl("The game client stopped, and shows why");
        case "Pm":
          return rl("Left the game while it loaded")
      }
    }

    function Tl(mm) {
      return mm instanceof dH.l || mm instanceof dH.c && "attach" !== mm.stage
    }

    function el(mm) {
      return !(mm instanceof dH.z) && !Tl(mm) && void 0 === (0, xH.c)(mm)
    }

    function Sl(mm) {
      return Tl(mm) ? mm instanceof dH.c && (0, mH.h)(mm.code).requiresRefresh ? "medium" : "low" : el(mm) || mm instanceof dH.z ? "medium" : "low"
    }

    function rl(mm) {
      return xm.e.errorWithCode(mm, Am.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Pm: !0
      })
    }
    class gl {
      leave(mm) {
        if ((0, Ym.e)()) {
          var Hm, Um;
          if ((0, Dm.d)()) return;
          (0, km.e)(!0 === (null === (Hm = (0, Ym.p)()) || void 0 === Hm || null === (Um = Hm.currentViewer) || void 0 === Um ? void 0 : Um.unsavedChanges), mm)
        } else this.leaveLive()
      }
      leaveLive() {
        var mm;
        Ml && (null === (mm = dR()) || void 0 === mm || mm.endGamePack());
        if (!vl) return;
        vl = !1, (0, Wm.f)();
        try {
          var Hm;
          null === (Hm = (0, HH.t)()) || void 0 === Hm || Hm.clearWasmCameraScreen()
        } catch (dm) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", dm)
        }
        const {
          gameNameWithVariation: Um
        } = (0, am.b)();
        try {
          Bk((0, Lm.g)())
        } finally {
          (0, am.u)({
            websocketUrl: null
          }), Pm.l.Oh("leaveGame", {
            gameNameWithVariation: Um
          }), (0, hm._)(), ER(Ym.e)
        }
      }
      isReplay() {
        return (0, Ym.e)()
      }
    }
  },
  45002: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      e: () => dm,
      h: () => Bm,
      i: () => Dm
    });
    const dm = 12e4,
      xm = 3e4,
      Am = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: mm => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", mm), () => {
          document.removeEventListener("visibilitychange", mm)
        })
      };

    function Dm(mm) {
      return `it sent no start within ${Math.round(mm)} ms`
    }
    class Bm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Am;
        this.timeoutMs = mm, this.onTimeout = Hm, this.now = Um, this.visibility = dm, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = dm.listen((() => {
          this.onVisibility()
        })), dm.hidden() || this.next()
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
        const Hm = Math.min(mm, 5e3);
        this.step = {
          at: this.now(),
          ms: Hm
        }, this.arm(Hm, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(mm, Hm) {
        this.timer = setTimeout((() => {
          this.timer = null, Hm()
        }), mm)
      }
    }
  },
  39817: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(911);

    function xm(mm) {
      return [Math.max(dm.h.maxChunkHorizAddDistance, mm[0]), Math.max(dm.h.maxChunkVertAddDistance, mm[1])]
    }
  },
  10313: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      i: () => xm,
      m: () => Am,
      n: () => Dm,
      r: () => Bm
    });
    const dm = "cf-";

    function xm(mm) {
      return `${dm}${mm}`
    }

    function Am(mm) {
      return mm.slice(dm.length)
    }

    function Dm(mm) {
      return mm.startsWith(xm("game-server-"))
    }

    function Bm(mm) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(mm)
    }
    const Pm = "ipv6_unsupported"
  },
  44899: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = {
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