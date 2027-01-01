export const id = 91;
export const ids = [90, 91];
export const modules = {
  43432: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC,
      g: () => gC,
      j: () => nC,
      n: () => vC,
      q: () => GC,
      t: () => kC
    });
    var IC = zC(81),
      wC = zC(1021);
    const cC = {
      frame: CC => {
        const FC = requestAnimationFrame((() => {
          CC()
        }));
        return () => {
          cancelAnimationFrame(FC)
        }
      },
      afterFrame: CC => {
        const FC = setTimeout(CC, 0);
        return () => {
          clearTimeout(FC)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class gC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC.g,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cC,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = CC, this.page = FC, this.onHiddenMount = zC, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (CC(), () => {}) : (FC ? this.waiting.unshift(CC) : this.waiting.push(CC), this.schedule(), () => {
          const FC = this.waiting.indexOf(CC);
          FC >= 0 && (this.waiting.splice(FC, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(CC) {
        this.finishing = !0, this.allMounted.length = 0;
        const FC = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? CC() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(FC))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? FC() : this.page.afterFrame(FC)
      }
      whenAllMounted(CC) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (CC(), () => {}) : (this.allMounted.push(CC), () => {
          const FC = this.allMounted.indexOf(CC);
          FC >= 0 && this.allMounted.splice(FC, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const FC = performance.now();
        for (; this.waiting.length > 0 && CC() && (this.mountNext(), !(performance.now() - FC >= 30)););
      }
      mountWhile(CC) {
        for (; this.waiting.length > 0 && CC();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((CC => {
          this.cancelIdle = null, this.mountForTask((() => CC.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const CC = this.waiting.shift(),
          FC = !this.shown,
          zC = performance.now();
        try {
          CC()
        } finally {
          FC && this.onHiddenMount(performance.now() - zC), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const CC of this.allMounted.splice(0)) CC()
        }
      }
      stop() {
        var CC, FC, zC;
        null === (CC = this.cancelIdle) || void 0 === CC || CC.call(this), this.cancelIdle = null, null === (FC = this.cancelFrame) || void 0 === FC || FC.call(this), this.cancelFrame = null, null === (zC = this.cancelAfterFrame) || void 0 === zC || zC.call(this), this.cancelAfterFrame = null
      }
    }
    let yC = null;

    function kC(CC) {
      return yC = CC, () => {
        yC === CC && (yC = null)
      }
    }

    function GC() {
      var CC;
      null === (CC = yC) || void 0 === CC || CC.hurry()
    }

    function vC(CC) {
      null !== yC ? yC.finish(CC) : CC()
    }
    const pC = (0, IC.createContext)(null);

    function nC(CC) {
      let {
        children: FC,
        first: zC = !1
      } = CC;
      const wC = (0, IC.useContext)(pC),
        [cC, gC] = (0, IC.useState)(null === wC);
      return (0, IC.useEffect)((() => {
        if (!cC && null !== wC) return wC.request((() => {
          gC(!0)
        }), zC)
      }), [zC, cC, wC]), cC ? (0, IC.createElement)(IC.Fragment, null, FC) : null
    }
  },
  8440: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC
    });
    var IC = zC(29),
      wC = zC(37),
      cC = zC(1694),
      gC = zC(2370);
    const yC = 3e4,
      kC = 1e3;

    function GC(CC, FC, zC) {
      let IC = 0;
      const wC = setInterval((() => {
        FC() && (IC += kC, IC >= CC && (clearInterval(wC), zC()))
      }), kC)
    }

    function vC() {
      return "visible" === document.visibilityState && "inGame" === IC.b.get("gameState") && (0, cC.y)()
    }

    function pC(CC, FC) {
      (0, gC.r)() || GC(yC, vC, (() => {
        FC().then((() => {
          CC(`saved for the player after ${yC/1e3} s of play`), (0, gC.z)(), wC.k.sp("chat", {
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
  13928: (CC, FC, zC) => {
    function IC(CC, FC) {
      return 0 === CC.length ? 0 : CC[Math.min(CC.length - 1, Math.floor(FC * CC.length))]
    }

    function wC(CC) {
      return CC.toFixed(1)
    }
    zC.d(FC, {
      b: () => wC,
      c: () => IC
    })
  },
  42843: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      LOOK_DEBUG_HEADER: () => pC,
      endLookDebugTake: () => fC,
      saveLookCapture: () => UC,
      startLookDebug: () => JC
    });
    var IC = zC(8710),
      wC = zC(2370),
      cC = zC(2707);
    const gC = new Map(Object.entries(IC.F).map((CC => {
      let [FC, zC] = CC;
      return [zC, FC]
    })));

    function yC(CC) {
      return (0, cC.n)(CC).toFixed(1)
    }

    function kC(CC, FC) {
      return `camera set by ${gC.get(CC[FC+1])}: heading ${`${yC(CC[FC+2])} -> ${yC(CC[FC+4])}`} deg, pitch ${`${yC(CC[FC+3])} -> ${yC(CC[FC+5])}`} deg, at ${CC[FC].toFixed(1)} ms`
    }
    var GC = zC(42852),
      vC = zC(1321);
    const pC = 2;

    function nC(CC) {
      return Number.isFinite(CC) ? String(Math.round(10 * CC) / 10) : String(CC)
    }

    function MC(CC) {
      return Number.isFinite(CC) ? CC.toFixed(1) : String(CC)
    }
    class NC {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.qD = 0, this.pastLimit = 0, this.lockSkips = 0, this.jN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.qD > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.qD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class iC {
      constructor() {
        var CC = this;
        this.topicOn = (0, wC.o)("look"), this.remote = (0, wC.r)(), this.tally = new NC, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(FC) {
          let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (GC.p.step(FC, zC), !CC.topicOn) return;
          const IC = FC[zC],
            wC = FC[zC + 1],
            cC = FC[zC + 2],
            gC = FC[zC + 3],
            yC = FC[zC + 4],
            kC = FC[zC + 5],
            vC = FC[zC + 6],
            pC = FC[zC + 7],
            NC = FC[zC + 8],
            iC = FC[zC + 9],
            tC = CC.tally;
          switch (tC.frames++, tC.menuFrames += FC[zC + 10], tC.frozenFrames += FC[zC + 11], tC.locklessFrames += FC[zC + 12], tC.unpointedDrops += FC[zC + 13], tC.menuDrops += FC[zC + 14], tC.frozenDrops += FC[zC + 15], vC) {
            case GC.l.idle:
              return void tC.idle++;
            case GC.l.jN:
              return void tC.jN++;
            case GC.l.dD:
              return tC.lockSkips++, void(0 === cC && 0 === gC || CC.outlier(`lock skip dropped raw (${nC(cC)}, ${nC(gC)}) at ${MC(IC)} ms`))
          }
          tC.looked++, Number.isFinite(wC) && (tC.dtMin = Math.min(tC.dtMin, wC), tC.dtMax = Math.max(tC.dtMax, wC), tC.dtSum += wC, wC > 0 && (tC.peakRate = Math.max(tC.peakRate, Math.hypot(yC, kC) / wC))), tC.raw[0] += cC, tC.raw[1] += gC, 0 === cC && 0 === gC || tC.rawFrames++, tC.turned[0] += yC, tC.turned[1] += kC;
          const JC = Math.abs(cC) > iC || Math.abs(gC) > iC,
            fC = `raw (${nC(cC)}, ${nC(gC)}) over ${MC(wC)} ms, limit ${nC(iC)}, filter v (${pC.toFixed(3)}, ${NC.toFixed(3)}) px/ms, at ${MC(IC)} ms`;
          vC === GC.l.qD ? (tC.qD++, CC.outlier(`spike put right: ${fC} -> turned (${nC(yC)}, ${nC(kC)})`)) : JC ? (tC.pastLimit++, CC.outlier(`kept past limit: ${fC}`)) : wC > 50 && (tC.longFrames++, CC.remote || CC.outlier(`long frame: ${fC}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = CC => {
          this.pointerType = CC.pointerType, this.pointerMoved = "pointermove" === CC.type
        }, this.onMouseMove = CC => {
          var FC;
          const zC = null !== document.pointerLockElement;
          if (GC.p.mouseMove(CC, zC), !this.topicOn) return;
          const IC = this.tally,
            {
              movementX: wC,
              movementY: cC
            } = CC;
          IC.events++, IC.pointers.set(this.pointerType, (null !== (FC = IC.pointers.get(this.pointerType)) && void 0 !== FC ? FC : 0) + 1);
          const gC = Math.max(Math.abs(wC), Math.abs(cC));
          IC.eventMax = Math.max(IC.eventMax, gC), gC > 0 && ("touch" !== this.pointerType || this.pointerMoved) && IC.pointerMoves++, gC >= 200 && (IC.bigEvents++, this.eventOutlier(`big mousemove (${wC}, ${cC}) at ${MC(CC.timeStamp)} ms, lock ${zC?"held":"free"}`))
        }, this.onLockChange = () => {
          const CC = document.pointerLockElement;
          CC ? GC.p.lockGained() : GC.p.change(GC.e.lockLost), this.topicOn && (0, wC.l)("look", `pointer lock ${CC?`gained (${CC.tagName.toLowerCase()})`:"lost"} at ${MC(performance.now())} ms`)
        }, this.onLockError = () => {
          GC.p.change(GC.e.lockError), this.topicOn && (0, wC.l)("look", `pointer lock request failed at ${MC(performance.now())} ms`)
        }, this.onVisibility = () => {
          GC.p.change("hidden" === document.visibilityState ? GC.e.hidden : GC.e.visible), this.topicOn && (0, wC.l)("look", `page ${document.visibilityState} at ${MC(performance.now())} ms`)
        }, this.onFocus = () => {
          GC.p.change(GC.e.focus)
        }, this.onBlur = () => {
          GC.p.change(GC.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const CC = this.tally;
          if (this.tally = new NC, !CC.moved()) return;
          if (this.remote && !CC.hasEvent()) {
            const FC = performance.now();
            if (!CC.unlooked() || FC - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = FC
          }
          const FC = CC.looked > 0 ? CC.dtSum / CC.looked : NaN,
            zC = [`${CC.frames} frames (${CC.looked} looked, ${CC.idle} idle${"wasm"===GC.p.client?`, ${CC.jN} carried`:""})`, `dt avg ${MC(FC)} min ${MC(CC.dtMin)} max ${MC(CC.dtMax)}, ${CC.longFrames} long`, `${CC.events} mousemoves (max ${nC(CC.eventMax)} px, ${CC.bigEvents} big)`, `raw (${nC(CC.raw[0])}, ${nC(CC.raw[1])}) turned (${nC(CC.turned[0])}, ${nC(CC.turned[1])})`, `peak ${CC.peakRate.toFixed(2)} px/ms`, `put right ${CC.qD}, past limit ${CC.pastLimit}, lock skips ${CC.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          CC.dropped > 0 && zC.push(`${CC.dropped} doubled spike copies dropped`), CC.cameraSets > 0 && zC.push(`${CC.cameraSets} camera sets`), CC.cameraSetsLost > 0 && zC.push(`${CC.cameraSetsLost} camera set records lost`), CC.lost > 0 && zC.push(`${CC.lost} records lost`), CC.suppressed > 0 && zC.push(`${CC.suppressed} outlier lines not shown`), (0, wC.l)("look", `1s: ${zC.join("; ")}`);
          const IC = [];
          CC.events > 0 && IC.push(`moves by pointer: ${Array.from(CC.pointers,(CC=>{let[FC,zC]=CC;return`${FC} ${zC}`})).join(", ")}`), "wasm" === GC.p.client && IC.push(`menu ${CC.menuFrames}, frozen ${CC.frozenFrames}, lockless ${CC.locklessFrames} frames`, `moves dropped: unpointed ${CC.unpointedDrops}, menu ${CC.menuDrops}, frozen ${CC.frozenDrops}`), IC.length > 0 && (!this.remote || CC.inputWorthLogging()) && (0, wC.l)("look", `1s input: ${IC.join("; ")}`)
        }
      }
      start(CC, FC) {
        if (GC.p.start(CC, null !== document.pointerLockElement), this.takes = FC, this.topicOn) {
          const {
            screen: FC
          } = window;
          (0, wC.l)("look", `start: ${CC} client, dpr ${window.devicePixelRatio}, screen ${FC.width}x${FC.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, vC.c)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const CC of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(CC, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, wC.j)("look", (() => GC.p.dumpText()))
        }
      }
      outlier(CC) {
        const FC = this.tally;
        FC.outliers >= 20 ? FC.suppressed++ : (FC.outliers++, (0, wC.l)("look", CC))
      }
      eventOutlier(CC) {
        const FC = this.tally;
        FC.eventLines >= 10 ? FC.suppressed++ : (FC.eventLines++, (0, wC.l)("look", CC))
      }
      takeRecords() {
        if (null === this.takes) return;
        const CC = this.takes.look();
        if (CC.length >= pC) {
          this.counted(GC.e.stepsLost, CC[0]), this.counted(GC.e.droppedCopies, CC[1]);
          for (let FC = pC; FC + GC.h <= CC.length; FC += GC.h) this.record(CC, FC)
        }
        const FC = this.takes.cameraSets();
        if (FC.length >= IC.w) {
          this.counted(GC.e.cameraSetsLost, FC[0]);
          for (let CC = IC.w; CC + IC.x <= FC.length; CC += IC.x) GC.p.cameraSet(FC, CC), this.topicOn && (this.tally.cameraSets++, this.outlier(kC(FC, CC)))
        }
      }
      counted(CC, FC) {
        if (0 === FC) return;
        if (GC.p.change(CC, FC), !this.topicOn) return;
        const zC = this.tally;
        CC === GC.e.droppedCopies ? zC.dropped += FC : CC === GC.e.stepsLost ? zC.lost += FC : zC.cameraSetsLost += FC
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let tC = null;

    function JC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return tC ??= new iC, tC.start(CC, FC), tC.record
    }

    function fC() {
      var CC;
      null === (CC = tC) || void 0 === CC || CC.endTake()
    }
    async function UC(CC) {
      var FC;
      null === (FC = tC) || void 0 === FC || FC.takeRecords();
      const {
        clientHintsRead: IC,
        debugDeviceLines: wC
      } = await zC.e(38).then((() => zC(14486)));
      await IC, GC.p.save({
        ...CC,
        device: wC()
      })
    }
  },
  39843: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC
    });
    const IC = new Set(["chunkBorders"])
  },
  43204: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      f: () => IC
    });
    const IC = 3,
      wC = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40126: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => GC
    });
    var IC = zC(2124),
      wC = zC(3857);

    function cC(CC) {
      var FC;
      return {
        ...wC.c.store,
        yaw: wC.c.store.yaw + (null !== (FC = IC.c[CC].previewYaw) && void 0 !== FC ? FC : 0)
      }
    }

    function gC(CC, FC) {
      CC instanceof Promise ? CC.then(FC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : FC(CC)
    }
    class yC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var FC;
        this.view = CC, null === (FC = this.opened) || void 0 === FC || FC.show(CC)
      }
      resize(CC, FC) {
        var zC;
        this.size = {
          width: CC,
          height: FC
        }, null === (zC = this.opened) || void 0 === zC || zC.resize(CC, FC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class kC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), gC(CC, (CC => {
          if (this.closed) CC.close();
          else {
            this.opened = CC, null !== this.size && CC.resize(...this.size);
            for (const [FC, zC] of this.cosmetics) CC.setCosmetic(FC, zC);
            null !== this.armour && CC.setArmour(this.armour), this.still && CC.setStill(!0), this.sceneShown && CC.showScene(!0), this.parked && CC.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, FC) {
        var zC;
        this.cosmetics.set(CC, FC), null === (zC = this.opened) || void 0 === zC || zC.setCosmetic(CC, FC)
      }
      setNametag(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setNametag(CC)
      }
      async untilNametagSet() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilNametagSet) || void 0 === FC ? void 0 : FC.call(CC))
      }
      playEmote(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.playEmote(CC)
      }
      setArmour(CC) {
        var FC;
        this.armour = CC, null === (FC = this.opened) || void 0 === FC || FC.setArmour(CC)
      }
      showScene(CC) {
        var FC;
        this.sceneShown = CC, null === (FC = this.opened) || void 0 === FC || FC.showScene(CC)
      }
      setParked(CC) {
        var FC;
        this.parked = CC, null === (FC = this.opened) || void 0 === FC || FC.setParked(CC)
      }
      setStill(CC) {
        var FC;
        this.still = CC, null === (FC = this.opened) || void 0 === FC || FC.setStill(CC)
      }
      setOrbit(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      setZoom(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setZoom(CC)
      }
      async untilDrawn(CC) {
        var FC;
        await this.ready, await (null === (FC = this.opened) || void 0 === FC ? void 0 : FC.untilDrawn(CC))
      }
      async untilShown() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC))
      }
      lastShown() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.lastShown()) && void 0 !== CC ? CC : null
      }
      drawWaitState() {
        var CC, FC, zC;
        return null === this.opened ? {
          opened: "false"
        } : null !== (CC = null === (FC = (zC = this.opened).drawWaitState) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : {}
      }
      cantDraw() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC || null === (zC = FC.cantDraw) || void 0 === zC ? void 0 : zC.call(FC)) && void 0 !== CC && CC
      }
      resize() {
        for (var CC, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        this.size = zC, null === (CC = this.opened) || void 0 === CC || CC.resize(...zC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const GC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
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
      openMob(CC) {
        return new yC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new yC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new yC(this.current().openMobLineup(CC))
      }
      client() {
        return this.current().client
      }
      openCharacter(CC, FC) {
        return new kC(this.current().openCharacter(CC, FC))
      }
    }
  },
  44834: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      reportLowDroppedToClassic: () => MC,
      reportShaderPackCouldntRun: () => pC,
      reportShaderPackFailedInGame: () => nC,
      reportShaderPackSession: () => NC
    });
    var IC = zC(453),
      wC = zC(984),
      cC = zC(2040),
      gC = zC(2511),
      yC = zC(2052),
      kC = zC(42964),
      GC = zC(1312),
      vC = zC(42955);

    function pC(CC) {
      (0, gC.reportClientError)("matchmake_failed", CC, IC.l[IC.l.SHADER_PACK])
    }

    function nC() {
      pC("shaderPack:failedToCompile"), vC.shaderPackPage.loadActivePreset().then((async CC => {
        if (null !== CC && void 0 !== CC && CC.presetCopy) {
          const {
            turnOffFailedPreset: FC
          } = await zC.e(204).then((() => zC(11384)));
          await FC(CC.presetCopy)
        } else if (null !== CC && void 0 !== CC && CC.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: CC
          } = await Promise.resolve().then((() => zC(6619)));
          CC()
        }
      })).catch((CC => {
        console.error("Failed to turn off the shader pack preset", CC)
      }))
    }

    function MC() {
      pC("shaderPack:lowDroppedToClassic"), vC.shaderPackPage.loadActivePreset().then((async CC => {
        if (null !== CC && void 0 !== CC && CC.presetCopy) {
          const {
            turnOffFailedPreset: FC
          } = await zC.e(204).then((() => zC(11384)));
          await FC(CC.presetCopy)
        } else if (null !== CC && void 0 !== CC && CC.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: CC
          } = await Promise.resolve().then((() => zC(6619)));
          CC()
        }
      })).catch((CC => {
        console.error("Failed to turn off the Low WebGL2 dropped", CC)
      }))
    }
    async function NC(CC, FC) {
      var zC;
      const IC = null === (zC = await vC.shaderPackPage.preload()) || void 0 === zC ? void 0 : zC.listing,
        gC = (0, kC.e)();
      IC && null !== gC && await yC.d.reportShaderPackSession(CC, {
        packId: IC.packId,
        sourceHash: IC.sourceHash,
        game: (0, cC.i)(FC, wC.K, "other"),
        playSessionId: gC,
        visitSessionId: (0, GC.j)()
      })
    }
  },
  43016: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => cC
    });
    let IC = [];

    function wC(CC) {
      IC.push(CC)
    }

    function cC() {
      for (let FC = 0; FC < IC.length; FC++) try {
        IC[FC]()
      } catch (CC) {
        console.error("Error in a game reset callback:", CC)
      }
      IC = []
    }
  },
  14070: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      e: () => gC,
      g: () => yC,
      i: () => cC
    });
    let IC = Promise.resolve(),
      wC = !1;

    function cC(CC) {
      IC = CC, wC = !1;
      const FC = () => {
        IC === CC && (wC = !1)
      };
      CC.then(FC, FC)
    }

    function gC() {
      return IC
    }

    function yC() {
      wC = !0
    }

    function kC() {
      return wC
    }
  },
  42974: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => gC,
      i: () => kC,
      l: () => GC
    });
    let IC = 0;
    const wC = new Set;

    function cC() {
      for (const CC of [...wC]) CC()
    }

    function gC(CC) {
      let FC = !0;
      IC++, 1 === IC && cC();
      const zC = () => {
        FC && (FC = !1, null === CC || void 0 === CC || CC.removeEventListener("abort", zC), IC--, 0 === IC && cC())
      };
      return null !== CC && void 0 !== CC && CC.aborted ? zC() : null === CC || void 0 === CC || CC.addEventListener("abort", zC, {
        once: !0
      }), zC
    }

    function yC(CC, FC) {
      const zC = gC(FC);
      return CC.then(zC, zC), CC
    }

    function kC() {
      return IC > 0
    }

    function GC(CC) {
      return wC.add(CC), () => {
        wC.delete(CC)
      }
    }
  },
  42968: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => cC
    });
    var IC = zC(42974);
    let wC = 0;

    function cC(CC) {
      wC++;
      const FC = (0, IC.h)(),
        zC = () => {
          FC(), wC--
        };
      return CC.then(zC, zC), CC
    }

    function gC() {
      return wC > 0
    }
  },
  42947: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      g: () => cC
    });
    const IC = 2;

    function wC(CC) {
      var FC;
      return !0 !== (null === CC || void 0 === CC ? void 0 : CC.saveData) && !/2g$/.test(null !== (FC = null === CC || void 0 === CC ? void 0 : CC.effectiveType) && void 0 !== FC ? FC : "")
    }

    function cC() {
      return wC(navigator.connection)
    }

    function gC(CC, FC, zC) {
      return void 0 !== CC && wC(CC) && "cellular" !== CC.type && (zC || void 0 !== FC && FC > 0 && FC <= IC)
    }

    function yC(CC) {
      return gC(navigator.connection, navigator.hardwareConcurrency, CC)
    }
  },
  11527: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      h: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC(CC) {
      return null !== IC && IC(CC)
    }
  },
  44838: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC,
      f: () => vC
    });
    var IC = zC(990),
      wC = zC(2418),
      cC = zC(1555),
      gC = zC(14036);
    const yC = [250, 500, 1e3, 2e3, 1250],
      kC = 406;

    function GC(CC) {
      if ("object" !== typeof CC || null === CC) return !1;
      const {
        code: FC,
        message: zC
      } = CC, wC = IC.d.duplicateLobbyNameError;
      return (FC === wC.code || FC === kC) && (zC === wC.text || zC === wC.text + IC.o)
    }
    async function vC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wC.e;
      for (let wC = 0;; wC++) {
        let gC;
        (0, cC.m)(FC);
        try {
          return await CC()
        } catch (IC) {
          if (gC = yC[wC], void 0 === gC || !GC(IC)) throw IC
        }
        await zC(gC, FC)
      }
    }
    const pC = new Set([IC.d.duplicateLobbyNameError.code, IC.d.lobbyCantBeCreated.code, IC.d.roomDisposedEarlyError.code, IC.d.roomDisposedLateError.code, IC.d.serverRoomLimitReached.code]);

    function nC(CC) {
      if (GC(CC)) return !0;
      const FC = (0, gC.f)(CC);
      return "number" === typeof FC && pC.has(FC)
    }
  },
  44935: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(1031),
      wC = zC(119);
    const cC = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function gC() {
      return "undefined" !== typeof window && (CC = (0, wC.isMobile)(), FC = (0, IC.b)(), CC && null !== FC && cC.has(FC));
      var CC, FC
    }
  },
  14034: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      f: () => GC
    });
    var IC = zC(169);

    function wC(CC) {
      if (!CC.startsWith("{")) return CC;
      let FC;
      try {
        FC = JSON.parse(CC)
      } catch {
        return CC
      }
      return cC(FC) ? FC : CC
    }

    function cC(CC) {
      if (null === (0, IC.od)(CC)) return !1;
      const {
        params: FC
      } = CC;
      return void 0 === FC || "object" === typeof FC && null !== FC && Object.values(FC).every((CC => "string" === typeof CC))
    }
    var gC = zC(1598),
      yC = zC(1623);

    function kC(CC) {
      return (0, gC.x)(yC.e.get().getCurrentLanguageCode(), CC.translationKey, CC.params)
    }

    function GC(CC) {
      const FC = wC(CC);
      return "string" === typeof FC ? FC : kC(FC)
    }

    function vC(CC) {
      const FC = wC(CC);
      return "string" === typeof FC ? FC : kC({
        translationKey: "moderation:kicked",
        params: {
          reason: kC(FC)
        }
      })
    }
  },
  43029: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => kC,
      j: () => vC,
      k: () => GC
    });
    var IC = zC(481),
      wC = zC(921),
      cC = zC(53);

    function gC() {
      cC.k.setItem(IC.Zb, cC.k.getItem(IC.Zb) + 1), (0, wC.is99NightsCrazyGamesBundle)() && cC.k.setItem(IC.Wb, cC.k.getItem(IC.Wb) + 1)
    }
    const yC = "numReplayPages";

    function kC() {
      cC.k.setItem(yC, cC.k.getItem(yC) + 1)
    }

    function GC() {
      cC.k.setItem(yC, cC.k.getItem(yC) - 1)
    }

    function vC() {
      return cC.k.getItem(IC.Zb) - cC.k.getItem(yC)
    }
  },
  42962: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => OC,
      e: () => bC
    });
    var IC = zC(162),
      wC = zC(156),
      cC = zC(1104),
      gC = zC(3995),
      yC = zC(474),
      kC = zC(4804),
      GC = zC(169),
      vC = zC(491),
      pC = zC(2593),
      nC = zC(1712),
      MC = zC(7823),
      NC = zC(119),
      iC = zC(921),
      tC = zC(2470),
      JC = zC(862),
      fC = zC(42964),
      UC = zC(53),
      SC = zC(1312),
      PC = zC(2241),
      WC = zC(1111),
      VC = zC(42531),
      aC = zC(1817),
      HC = zC(7384),
      RC = zC(2307);

    function OC() {
      var CC, FC;
      return [...null !== (CC = navigator.languages) && void 0 !== CC ? CC : [null !== (FC = navigator.language) && void 0 !== FC ? FC : "none"], "En-Gb"]
    }

    function bC(CC, FC, zC, bC, xC) {
      const ZC = (0, IC.k)(FC) ? (0, IC.u)(FC) : null,
        EC = CC.isLoggedIn() && void 0 !== (0, wC.b)(cC.m, iC.siteUsed) ? (0, WC.d)() : null,
        {
          review: QC
        } = (0, aC.b)(),
        DC = {
          cookies: (0, tC.getAllCookiesForGameNameWithVariation)(FC),
          isMobile: (0, NC.isMobile)(),
          isUsingCustomGameTexturePack: null !== ZC && xC(ZC),
          generalCookies: {
            joinDiscord: !!UC.k.getItem("DiscordPressed"),
            newGo: MC.b,
            ...(0, PC.c)(CC.getMetricsCookies()),
            trafficCode: bC,
            compliance: NC.compliance,
            [gC.e]: String(!(0, HC.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, NC.getBrowserName)(),
            version: (0, NC.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, NC.getPlatformType)(),
            deviceType: (0, JC.d)()
          },
          isLoggedIn: CC.isLoggedIn(),
          lobbyName: zC,
          languages: OC(),
          version: yC.e,
          siteUsed: iC.siteUsed,
          subsiteUsed: iC.subsiteUsed,
          playSessionId: (0, fC.m)(FC),
          visitSessionId: (0, SC.j)(),
          clientReason: pC.n.reason,
          budgetBasis: (0, VC.j)(),
          utcOffsetMinutes: (0, kC.i)(),
          inputClass: (0, RC.b)(),
          ...null !== nC.o && {
            diagClaim: nC.o.claimId
          },
          ...null !== EC && {
            webGpuLoss: EC
          },
          ...null !== QC && {
            review: QC
          }
        };
      return null !== ZC && (0, GC.pc)(ZC) ? (DC.lobbyName = (0, IC.h)(ZC, (0, IC.r)(FC), zC), {
        roomName: `classic_${vC.g}`,
        joinOptions: DC
      }) : {
        roomName: FC,
        joinOptions: DC
      }
    }
  },
  10484: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      c: () => MC,
      d: () => tC
    });
    var IC = zC(10497),
      wC = zC(1684),
      cC = zC(1555),
      gC = zC(1546),
      yC = zC(10489),
      kC = zC(10494),
      GC = zC(1229);
    const vC = 1e3,
      pC = 3e4,
      nC = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");

    function MC(CC) {
      const FC = new AbortController,
        zC = () => {
          (0, cC.d)(CC) === nC && FC.abort()
        };
      return zC(), null === CC || void 0 === CC || CC.addEventListener("abort", zC, {
        once: !0
      }), FC.signal
    }
    class NC {
      constructor(CC) {
        this.deps = CC, this.country = null
      }
      isOn() {
        return this.deps.isOn(this.country)
      }
      async silentAddress(CC, FC) {
        const zC = this.deps.seats.answered;
        if (!await this.deps.seats.whenSlow(FC) || !this.isOn()) return null;
        const IC = CC();
        if (null === IC) return null;
        const wC = new cC.b(FC),
          gC = () => {
            wC.controller.abort()
          },
          yC = this.deps.onPage("hidden", gC),
          kC = new Promise((CC => {
            wC.signal.addEventListener("abort", (() => {
              CC(null)
            }), {
              once: !0
            })
          })),
          GC = () => !wC.signal.aborted && this.deps.seats.answered === zC && CC() === IC;
        try {
          return GC() ? await Promise.race([this.watch(IC, GC, gC, wC.signal), kC]) : null
        } finally {
          yC(), wC.unfollow(), gC()
        }
      }
      async watch(CC, FC, zC, wC) {
        let cC = this.askOwn(CC, 0, wC);
        if (cC.ended.then((async FC => {
            let {
              answered: IC
            } = FC;
            IC ? zC() : wC.aborted || (cC = this.askOwn(CC, yC.u, wC), (await cC.ended).answered && zC())
          })), await this.deps.wait(yC.e - yC.s, wC), !FC()) return null;
        const [gC, GC] = await Promise.all([this.deps.probe((0, kC.h)((0, IC.g)(CC)), (yC.q - yC.s) / yC.p), this.deps.isOnNow(this.country)]);
        if ("ours" !== gC.answer || !GC) return null;
        const vC = Math.max(yC.m - yC.s, yC.p * gC.ms),
          pC = () => cC.askedAfterMs + vC - cC.sinceAsked.elapsedMs();
        for (; pC() > 0 && !wC.aborted;) await this.deps.wait(pC(), wC);
        return await this.deps.wait(yC.f, wC), FC() ? {
          host: CC,
          aliasMs: gC.ms,
          later: this.later(CC, cC.ended)
        } : null
      }
      askOwn(CC, FC, zC) {
        const IC = new GC.e(FC + yC.x, (() => {}));
        return {
          askedAfterMs: FC,
          sinceAsked: IC,
          ended: (async () => {
            if (FC > 0 && (await this.deps.wait(FC, zC), zC.aborted)) return IC.stop(), {
              answered: !1,
              ranOut: !1
            };
            const wC = await this.ask(CC, yC.x);
            return wC.answered && IC.stop(), wC
          })()
        }
      }
      async later(CC, FC) {
        let zC = FC;
        for (;;) {
          let FC = !1;
          const IC = this.deps.onPage("hidden", (() => {
              FC = !0
            })),
            wC = await this.lateAnswer(CC, zC);
          if (IC(), "answered" === wC || !FC) return wC;
          await this.shown(), zC = this.ask(CC, yC.x)
        }
      }
      async lateAnswer(CC, FC) {
        const zC = await FC;
        if (zC.answered) return "answered";
        const wC = await this.deps.probe((0, kC.h)((0, IC.g)(CC)), yC.j);
        return (await this.ask(CC, zC.ranOut ? yC.j : yC.x)).answered ? "answered" : "ours" === wC.answer ? "silent" : "unknown"
      }
      async shown() {
        let CC = () => {};
        await new Promise((FC => {
          CC = this.deps.onPage("shown", FC)
        })), CC()
      }
      async ask(CC, FC) {
        const zC = performance.now(),
          IC = "none" !== (await this.deps.probe((0, kC.h)(CC), FC)).answer;
        return {
          answered: IC,
          ranOut: !IC && performance.now() - zC >= FC
        }
      }
    }

    function iC(CC, FC) {
      const zC = () => {
        (0, GC.k)() === ("hidden" === CC) && FC()
      };
      return zC(), document.addEventListener("visibilitychange", zC), () => {
        document.removeEventListener("visibilitychange", zC)
      }
    }

    function tC() {
      return new NC({
        isOn: CC => !0 === (0, gC.h)(wC.n, {
          country: CC
        }),
        isOnNow: async CC => {
          const FC = {
            maxAgeMs: pC,
            timeoutMs: vC,
            country: CC
          };
          return !0 === await (0, gC.p)(wC.n, FC)
        },
        probe: kC.d,
        seats: yC.C,
        wait: GC.n,
        onPage: iC
      })
    }
  },
  13925: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      i: () => wC
    });
    let IC = null;

    function wC() {
      IC = performance.now()
    }

    function cC() {
      return IC
    }
  },
  39944: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      e: () => cC,
      h: () => gC
    });
    var IC = zC(39796);
    let wC = null;

    function cC(CC) {
      wC = null === CC ? null : {
        ...CC
      }
    }

    function gC(CC) {
      return null === wC ? CC : {
        horizontal: Math.min(CC.horizontal, wC.horizontal),
        vertical: Math.min(CC.vertical, wC.vertical)
      }
    }

    function yC(CC) {
      const [FC, zC] = (0, IC.c)(CC);
      return null === wC ? [FC, zC] : [Math.max(CC[0], Math.min(FC, wC.horizontal)), Math.max(CC[1], Math.min(zC, wC.vertical))]
    }
  },
  10494: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => cC
    });
    var IC = zC(10497),
      wC = zC(1555);

    function cC(CC) {
      return `https://${CC}/version`
    }
    async function gC(CC, FC) {
      const zC = performance.now(),
        IC = await (0, wC.i)(CC, {
          cache: "no-store"
        }, FC, (async CC => {
          const FC = Math.round(performance.now() - zC);
          return {
            answer: await yC(CC),
            ms: FC
          }
        }));
      return null !== IC && void 0 !== IC ? IC : {
        answer: "none",
        ms: 0
      }
    }
    async function yC(CC) {
      if (!CC.ok) {
        const FC = await CC.text().catch((() => ""));
        return 403 === CC.status && FC === IC.d ? "ipv6Refused" : "other"
      }
      const FC = await CC.json().catch((() => null));
      return "object" === typeof FC && null !== FC && Number.isFinite(FC.version) ? "ours" : "other"
    }
  },
  8695: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => OC,
      D: () => bC,
      F: () => fC,
      H: () => gC,
      J: () => yC,
      N: () => HC,
      c: () => aC,
      g: () => SC,
      h: () => ZC,
      l: () => xC,
      m: () => JC,
      o: () => WC,
      q: () => UC,
      t: () => PC,
      w: () => RC
    });
    var IC = zC(8702);
    const wC = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let cC = wC;

    function gC(CC) {
      cC = null !== CC && void 0 !== CC ? CC : wC
    }

    function yC() {
      return cC
    }
    const kC = new Set,
      GC = new Set;
    let vC = -1;
    const pC = new Set,
      nC = new Set;
    let MC = 0,
      NC = 0;
    const iC = new Set,
      tC = new Set;

    function JC(CC) {
      return kC.add(CC), () => {
        kC.delete(CC)
      }
    }

    function fC(CC, FC) {
      for (const IC of kC) try {
        IC(CC)
      } catch (zC) {
        FC(zC)
      }
    }

    function UC(CC) {
      return GC.add(CC), () => {
        GC.delete(CC)
      }
    }

    function SC(CC, FC) {
      const zC = vC < 0 ? 0 : CC - vC;
      vC = CC;
      for (const wC of GC) try {
        wC(zC)
      } catch (IC) {
        FC(IC)
      }
    }

    function PC(CC) {
      return pC.add(CC), () => {
        pC.delete(CC)
      }
    }

    function WC(CC) {
      return nC.add(CC), () => {
        nC.delete(CC)
      }
    }
    let VC = 0;

    function aC(CC) {
      VC += CC
    }

    function HC() {
      const CC = VC;
      return VC = 0, CC
    }

    function RC(CC) {
      return iC.add(CC), () => {
        iC.delete(CC)
      }
    }

    function OC(CC) {
      return tC.add(CC), () => {
        tC.delete(CC)
      }
    }

    function bC() {
      MC = 0, NC = 0, vC = -1
    }

    function xC(CC, FC) {
      if ("paced" === CC) return NC += FC, null;
      if ("drawn" !== CC && "skipped" !== CC) return null;
      const zC = FC + NC;
      return NC = 0, zC
    }

    function ZC(CC, FC, zC, wC) {
      const cC = (0, IC.e)(FC),
        gC = CC > 0 ? performance.now() : 0;
      for (let IC = 0; IC < CC; IC++)
        for (const CC of iC) try {
          CC()
        } catch (yC) {
          wC(yC)
        }
      if (CC > 0 && aC(performance.now() - gC), null !== zC) {
        for (const CC of pC) try {
          CC(zC)
        } catch (yC) {
          wC(yC)
        }
        MC += zC
      }
      if ("drawn" === FC) {
        const CC = MC;
        MC = 0;
        for (const FC of nC) try {
          FC(CC)
        } catch (yC) {
          wC(yC)
        }
      }
      for (const IC of tC) try {
        IC(CC, cC)
      } catch (yC) {
        wC(yC)
      }
    }
  },
  43224: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      d: () => cC
    });
    var IC = zC(42489);
    let wC = null;

    function cC(CC) {
      wC = CC
    }

    function gC() {
      const CC = wC;
      if (void 0 === (null === CC || void 0 === CC ? void 0 : CC.BX)) return null;
      if ((0, IC.h)(CC)) return !1;
      try {
        return CC.BX()
      } catch (FC) {
        return (0, IC.l)(CC, FC), !1
      }
    }
  },
  8724: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      d: () => cC,
      g: () => gC,
      k: () => IC,
      m: () => yC
    });
    const IC = {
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
      wC = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      cC = {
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
      gC = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      yC = [16]
  },
  44755: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      f: () => cC,
      g: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC(CC) {
      IC === CC && (IC = null)
    }

    function gC() {
      var CC;
      null === (CC = IC) || void 0 === CC || CC()
    }
  },
  44606: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(5071),
      wC = zC(5074);

    function cC() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function gC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cC;
      (0, wC.t)(IC.m.PointerLock, IC.n.Releasing, 0, 0, 0), CC()
    }
  },
  43086: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => MC,
      h: () => nC,
      i: () => iC,
      l: () => SC,
      n: () => pC
    });
    var IC = zC(29),
      wC = zC(5071),
      cC = zC(5074),
      gC = zC(5082),
      yC = zC(5257),
      kC = zC(37);
    let GC = !1;
    const vC = [0, 0];

    function pC(CC, FC) {
      if (GC = 0 !== CC || 0 !== FC, (0, gC.c)() && GC) return !1;
      const zC = (0, cC.t)(wC.m.Joystick, 0, CC, FC, 0);
      return zC && (vC[0] = CC, vC[1] = FC), zC
    }

    function nC() {
      return GC
    }
    const MC = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function NC(CC) {
      return CC.classList.contains("TouchKeyHit") && tC() ? null : CC.firstElementChild
    }

    function iC(CC) {
      return CC.classList.contains("TouchKeyHit") && !CC.classList.contains("CanvasZone") ? {
        whole: !tC(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: JC(NC(CC))
      }
    }

    function tC() {
      return document.documentElement.classList.contains(yC.p)
    }

    function JC(CC) {
      return !(CC instanceof HTMLElement) || CC.offsetWidth <= 0 || CC.offsetHeight <= 0 ? null : {
        width: CC.offsetWidth,
        height: CC.offsetHeight
      }
    }

    function fC(CC, FC) {
      const zC = CC => Math.min(65535, Math.round(4 * CC));
      return (zC(CC) | zC(FC) << 16) >>> 0
    }

    function UC(CC) {
      return {
        x: CC.left + CC.width / 2,
        y: CC.top + CC.height / 2,
        radius: Math.min(CC.width, CC.height) / 2
      }
    }
    const SC = new class {
      constructor(CC) {
        this.write = CC, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        FC ? this.elements.set(CC, {
          element: FC,
          hidden: zC
        }) : this.elements.delete(CC), this.measureOne(CC)
      }
      measure() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = CC.left, this.canvasTop = CC.top;
        for (const FC of this.elements.keys()) this.measureOne(FC)
      }
      hitZone(CC, FC) {
        let zC = null,
          IC = 1;
        for (const wC of this.elements.keys()) {
          const cC = this.shown(wC);
          if (!cC) continue;
          const {
            rect: gC,
            element: yC
          } = cC, kC = UC(gC), GC = Math.max(0, gC.width / 2 - kC.radius), vC = Math.max(0, gC.height / 2 - kC.radius), pC = Math.max(0, Math.abs(CC - kC.x) - GC), nC = Math.max(0, Math.abs(FC - kC.y) - vC), MC = yC.firstElementChild;
          let iC = Math.hypot(pC, nC) / kC.radius;
          const tC = JC(NC(yC));
          tC && (iC = Math.min(iC, Math.max(2 * Math.abs(CC - kC.x) / tC.width, 2 * Math.abs(FC - kC.y) / tC.height))), iC < IC && (zC = {
            code: wC,
            element: yC,
            key: MC,
            ...kC
          }, IC = iC)
        }
        return zC
      }
      measureOne(CC) {
        const FC = this.shown(CC);
        if (!FC) return void this.write(wC.m.TouchZone, CC, 0, 0, 0);
        const {
          rect: zC,
          element: IC
        } = FC, cC = UC(zC);
        this.write(wC.m.TouchZone, CC, cC.x - this.canvasLeft, cC.y - this.canvasTop, fC(zC.width, zC.height));
        const gC = JC(NC(IC));
        this.write(wC.m.TouchZone, 256 | CC, 0, 0, gC ? fC(gC.width, gC.height) : 0)
      }
      shown(CC) {
        const FC = this.elements.get(CC),
          zC = IC.b.get("worldPanelHud");
        if (!FC || FC.hidden || "none" === zC) return null;
        const wC = FC.element.getBoundingClientRect();
        return wC.width <= 0 || wC.height <= 0 ? null : {
          rect: wC,
          element: FC.element
        }
      }
    }(cC.t);
    (0, kC.o)(yC.i, (() => {
      SC.measure()
    }))
  },
  8506: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      e: () => gC,
      g: () => GC
    });
    var IC = zC(5071),
      wC = zC(5074);
    const cC = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function gC(CC) {
      return CC instanceof HTMLElement && (!!(CC.isContentEditable || CC instanceof HTMLTextAreaElement || CC instanceof HTMLSelectElement) || CC instanceof HTMLInputElement && !cC.has(CC.type))
    }

    function yC(CC) {
      let FC = null;
      const zC = zC => {
          const wC = gC(zC);
          wC !== FC && (FC = wC, CC(IC.m.UiCapture, IC.z.Keyboard, 0, 0, wC ? IC.z.Keyboard : 0))
        },
        wC = CC => {
          zC(CC.target)
        },
        cC = CC => {
          zC(CC.relatedTarget)
        },
        yC = () => {
          zC(document.activeElement)
        },
        kC = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", wC, kC), document.addEventListener("focusout", cC, kC), document.addEventListener("keydown", yC, kC), zC(document.activeElement), () => {
        document.removeEventListener("focusin", wC, kC), document.removeEventListener("focusout", cC, kC), document.removeEventListener("keydown", yC, kC)
      }
    }
    const kC = new Map;

    function GC(CC, FC) {
      var zC;
      let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kC.set(IC, (null !== (zC = kC.get(IC)) && void 0 !== zC ? zC : 0) & ~CC | FC & CC);
      let cC = 0;
      for (const wC of kC.values()) cC |= wC;
      return (0, wC.x)(CC, cC & CC)
    }
  },
  44848: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => SC,
      c: () => PC
    });
    var IC = zC(44855),
      wC = zC(2410),
      cC = zC(990),
      gC = zC(2376),
      yC = zC(2586),
      kC = zC(1558),
      GC = zC(921),
      vC = zC(1479);

    function pC(CC) {
      return gC.appBridge.supports("appCheck") && CC.isLoggedIn() && !CC.hasTriedAppAttestation()
    }

    function nC(CC) {
      return "object" === typeof CC && null !== CC && CC.code === cC.d.VpnIp.code
    }
    async function MC(CC, FC) {
      const {
        "3PSIDMCPP": zC
      } = await (0, vC.postJsonWithMetricsCookiesAndJsonResponse)(`${kC.clientSideServerUrls.indexUrl}/index/app-attestation`, FC, {
        retries: 0
      }, CC.getMetricsCookies());
      CC.setAppAttestedAuthJwt(zC)
    }
    async function NC(CC) {
      try {
        return await MC(CC, {
          trafficCode: await CC.getTrafficCode()
        }), !0
      } catch (FC) {
        return console.log("The traffic code didn't attest the app; asking it for a token:", FC), !1
      }
    }
    async function iC(CC) {
      if ("mobileAndroid" === GC.siteUsed && await NC(CC)) return !0;
      try {
        const {
          token: FC
        } = await (0, yC.b)();
        return await MC(CC, {
          appCheckToken: FC
        }), !0
      } catch (FC) {
        return FC instanceof wC.d && "failed" === FC.code ? (console.warn("The app couldn't get an App Check token:", FC), CC.markAppAttestationTried()) : console.error("Failed to attest the app:", FC), !1
      }
    }
    async function tC(CC, FC) {
      return nC(FC) && pC(CC) && await iC(CC)
    }
    var JC = zC(42962),
      fC = zC(42471),
      UC = zC(10505);
    const SC = IC.b.timeForPlayerToConnect - 1e4;
    async function PC(CC, FC, zC, IC) {
      let wC;
      try {
        wC = await CC.getTrafficCode()
      } catch (vC) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", vC), new UC.v(vC)
      }
      const {
        gameNameWithVariation: cC,
        lobbyName: gC
      } = FC, yC = () => {
        const FC = (0, JC.e)(CC, cC, gC, wC, (CC => {
          var FC;
          return null !== (FC = null === zC || void 0 === zC ? void 0 : zC.isUsingCustomGameTexturePack(CC)) && void 0 !== FC && FC
        }));
        FC.joinOptions.wasmClient = !0;
        const yC = (0, fC.Q)();
        return null !== yC && (FC.joinOptions.renderBackend = yC), FC.joinOptions.joinAdHold = IC, FC
      }, {
        roomName: kC,
        joinOptions: GC
      } = yC();
      return {
        endpoint: FC.endpoint,
        roomName: kC,
        joinOptions: GC,
        session: {
          gameNameWithVariation: cC,
          lobbyName: gC,
          playerDbId: CC.whamm
        },
        optionsAfterRefusal: async FC => await tC(CC, FC) ? yC().joinOptions : null
      }
    }
  },
  45043: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      f: () => nC,
      h: () => pC,
      l: () => MC
    });
    var IC = zC(6787),
      wC = zC(39944),
      cC = zC(6762),
      gC = zC(44926),
      yC = zC(42715);
    let kC = null,
      GC = null,
      vC = null;

    function pC(CC) {
      kC = CC, GC = null
    }

    function nC() {
      var CC, FC;
      return null !== (CC = null === (FC = kC) || void 0 === FC ? void 0 : FC.footprint()) && void 0 !== CC ? CC : null
    }

    function MC() {
      var CC;
      kC = null, GC = null, null === (CC = vC) || void 0 === CC || CC.sessionStopped()
    }

    function NC() {
      return vC ??= new yC.e((0, cC.l)(), {
        gc: () => {
          const CC = (0, IC.e)();
          return null === CC ? null : {
            full30s: CC.fullGcs30s(),
            high: null !== CC.highEpisode()
          }
        },
        resetBaseline: () => {
          GC = null
        },
        markBaseline: () => {
          GC ??= nC()
        },
        headroomBytes: () => {
          const CC = nC();
          return null === CC || null === GC ? null : GC + (0, cC.k)() - CC
        },
        sheds: () => {
          var CC, FC;
          return null !== (CC = null === (FC = kC) || void 0 === FC ? void 0 : FC.sheds()) && void 0 !== CC ? CC : 0
        },
        reachable: wC.h
      }, {
        now: () => performance.now(),
        after: (CC, FC) => {
          const zC = setTimeout(FC, CC);
          return () => {
            clearTimeout(zC)
          }
        }
      }, (() => {
        const CC = (0, gC.f)();
        null !== CC && (0, gC.l)(CC)
      }), (CC => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${CC}`)
      })), vC
    }
  },
  8963: (CC, FC, zC) => {
    function IC(CC, FC) {
      return gC(CC, FC)
    }

    function wC(CC, FC) {
      return gC(cC(CC), cC(FC))
    }

    function cC(CC) {
      var FC, zC, IC, wC, cC;
      return {
        textureOverrides: null !== (FC = CC.textureOverrides) && void 0 !== FC ? FC : {},
        modelOverrides: null !== (zC = CC.modelOverrides) && void 0 !== zC ? zC : {},
        skyBoxes: null !== (IC = CC.skyBoxes) && void 0 !== IC ? IC : {},
        customCss: null !== (wC = CC.customCss) && void 0 !== wC ? wC : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (cC = CC.animations) && void 0 !== cC ? cC : {}
      }
    }

    function gC(CC, FC) {
      if (CC === FC) return !0;
      if ("object" !== typeof CC || "object" !== typeof FC || null === CC || null === FC || Array.isArray(CC) !== Array.isArray(FC)) return !1;
      const zC = CC,
        IC = FC,
        wC = Object.keys(zC);
      return wC.length === Object.keys(IC).length && wC.every((CC => Object.prototype.hasOwnProperty.call(IC, CC) && gC(zC[CC], IC[CC])))
    }
    zC.d(FC, {
      c: () => wC,
      e: () => IC
    })
  },
  44919: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => aC,
      h: () => OC,
      k: () => HC,
      l: () => UC,
      m: () => fC
    });
    var IC = zC(10497),
      wC = zC(1701),
      cC = zC(2418),
      gC = zC(1555),
      yC = zC(44838),
      kC = zC(10489),
      GC = zC(42680),
      vC = zC(10505),
      pC = zC(895);

    function nC(CC) {
      return (0, IC.q)(new URL(CC).hostname) ? "no_cookies" === pC.d.seat_no_cookies_v1 ? {
        credentials: "omit",
        path: "direct_no_cookies"
      } : {
        credentials: "include",
        path: "direct"
      } : {
        credentials: "include",
        path: "other"
      }
    }
    const MC = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      NC = 3,
      iC = [500, 1500];

    function tC(CC) {
      const FC = new URL(CC);
      return {
        secure: "https:" === FC.protocol || "wss:" === FC.protocol,
        host: FC.host,
        pathname: FC.pathname.replace(/\/+$/, ""),
        search: FC.searchParams.toString()
      }
    }

    function JC(CC, FC, zC) {
      const {
        secure: IC,
        host: wC,
        pathname: cC,
        search: gC
      } = tC(CC);
      return `${IC?"https":"http"}://${wC}${cC}/matchmake/${FC}/${encodeURIComponent(zC)}${gC?`?${gC}`:""}`
    }

    function fC(CC, FC) {
      var zC;
      const IC = null !== (zC = FC.protocol) && void 0 !== zC ? zC : "ws";
      if ("ws" !== IC) throw new Error(`seat reservation asks for the ${IC} transport`);
      const {
        secure: wC,
        host: cC,
        pathname: gC,
        search: yC
      } = tC(CC), kC = new URLSearchParams(yC);
      kC.append("sessionId", FC.sessionId), FC.reconnectionToken && kC.append("reconnectionToken", FC.reconnectionToken);
      return `${wC?"wss":"ws"}://${FC.room.publicAddress||`${cC}${gC}`}/${FC.room.processId}/${FC.room.roomId}?${kC.toString()}`
    }
    async function UC(CC, FC, zC) {
      var IC;
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const GC = null !== (IC = wC.sleep) && void 0 !== IC ? IC : cC.e,
        vC = new gC.b(wC.signal),
        pC = new kC.A((() => {
          (0, gC.f)(vC.controller, new kC.B("seat"))
        }), "seat"),
        {
          signal: nC
        } = vC;
      try {
        const IC = await (0, yC.f)((() => SC(CC, FC, zC, {
          ...wC,
          signal: nC,
          sleep: GC,
          onHeard: () => {
            pC.heard()
          }
        })), nC, GC);
        return pC.answered(), IC
      } finally {
        pC.stop(), vC.unfollow()
      }
    }
    async function SC(CC, FC, zC, IC) {
      var cC;
      const {
        signal: yC,
        sleep: kC
      } = IC, GC = JC(CC, "joinOrCreate", FC), pC = JSON.stringify(zC), {
        credentials: MC,
        path: tC
      } = nC(CC);
      let fC = null;
      for (let nC = 0; nC < NC; nC++) {
        var UC;
        if (nC > 0) await kC(null !== (UC = iC[nC - 1]) && void 0 !== UC ? UC : 1500, yC);
        let CC;
        (0, gC.m)(yC), (0, wC.jb)("wasm_seat_asked", performance.now(), tC);
        try {
          CC = await WC(GC, pC, MC, IC)
        } catch (SC) {
          (0, gC.m)(yC), fC = PC(SC);
          continue
        }
        const {
          response: FC,
          answer: zC,
          refusal: cC,
          lost: NC
        } = CC;
        if (null === NC) {
          if (null !== cC) throw VC(cC, zC);
          if (FC.ok && null !== zC && xC(zC)) return (0, wC.jb)("wasm_seat_answered", performance.now(), tC), zC;
          fC = new vC.r(`seat request answered HTTP ${FC.status}${null===zC?" without JSON":" without a seat"}`, !1, void 0, FC.status)
        } else fC = PC(NC.error)
      }
      throw null !== (cC = fC) && void 0 !== cC ? cC : new vC.r("seat request made no attempt", !1)
    }

    function PC(CC) {
      return new vC.r(CC instanceof Error ? CC.message : String(CC), !0, CC)
    }
    async function WC(CC, FC, zC, IC) {
      var wC, cC;
      const {
        signal: yC
      } = IC, kC = null !== (wC = IC.fetch) && void 0 !== wC ? wC : fetch, GC = await kC(CC, {
        method: "POST",
        headers: {
          ...MC,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: FC,
        credentials: zC,
        signal: yC
      });
      null === (cC = IC.onHeard) || void 0 === cC || cC.call(IC);
      const {
        answer: vC,
        lost: pC
      } = await bC(GC), nC = null !== vC && "string" === typeof vC.error ? vC.error : null;
      var NC;
      null !== nC && (null === (NC = IC.onRefusal) || void 0 === NC || NC.call(IC));
      return (0, gC.m)(yC), {
        response: GC,
        answer: vC,
        refusal: nC,
        lost: pC
      }
    }

    function VC(CC, FC) {
      return new vC.k(CC, "number" === typeof(null === FC || void 0 === FC ? void 0 : FC.code) ? FC.code : 0, (0, GC.j)(CC).text)
    }
    class aC extends Error {
      constructor(CC, FC, zC) {
        super(CC), this.code = FC, this.fromMatchmaker = zC, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function HC(CC, FC, zC) {
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: cC,
        answer: gC,
        refusal: yC,
        lost: kC
      } = await WC(JC(CC, "reconnect", FC), JSON.stringify({
        reconnectionToken: zC
      }), !0 === wC.sharesQuestionConnection && (0, IC.q)(tC(CC).host) ? "omit" : "include", wC);
      if (null !== kC) throw kC.error;
      if (!cC.ok) {
        const CC = null !== gC && "number" === typeof gC.code && 0 !== gC.code ? gC.code : null;
        throw new aC(`the seat's reconnect was refused: ${null!==yC&&void 0!==yC?yC:`HTTP ${cC.status}`}`, null !== CC && void 0 !== CC ? CC : cC.status, null !== CC)
      }
      if (null !== yC) throw VC(yC, gC);
      if (null === gC || !xC(gC)) throw new Error("the seat's reconnect answered " + (null === gC ? "without JSON" : "without a seat"));
      return {
        ...gC,
        reconnectionToken: zC
      }
    }
    const RC = 10;

    function OC(CC) {
      if (CC.byteLength < 2 || CC[0] !== RC) return null;
      const FC = 2 + CC[1];
      return FC > CC.byteLength ? null : (new TextDecoder).decode(CC.subarray(2, FC))
    }
    async function bC(CC) {
      try {
        const FC = await CC.json();
        return {
          answer: "object" === typeof FC && null !== FC ? FC : null,
          lost: null
        }
      } catch (FC) {
        return {
          answer: null,
          lost: FC instanceof SyntaxError ? null : {
            error: FC
          }
        }
      }
    }

    function xC(CC) {
      const FC = CC.room;
      return "string" === typeof CC.sessionId && "object" === typeof FC && null !== FC && "string" === typeof FC.roomId && "string" === typeof FC.processId && "string" === typeof FC.name
    }
  },
  8961: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => yC
    });
    var IC = zC(3244),
      wC = zC(8963);
    let cC = null;

    function gC(CC) {
      cC = {
        pack: CC.metaData.id === IC.d ? null : CC
      }
    }

    function yC(CC) {
      return !(null === cC || !(0, wC.e)(cC.pack, CC)) && (cC = null, !0)
    }
  },
  42348: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  45059: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      e: () => IC
    });
    const IC = "bloxd-wasm-joined",
      wC = "bloxd-wasm-first-view"
  },
  44822: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      followPageUiPack: () => EU,
      loadGameAheadOfCode: () => Ai,
      packForGame: () => ZU,
      playWasmGame: () => eU,
      prefetchWasmPreviews: () => Di,
      setGamePackConfirm: () => uJ,
      startWasmPlay: () => dU,
      startWasmPreviews: () => Qi
    });
    var IC = zC(990),
      wC = zC(1574),
      cC = zC(453),
      gC = zC(44825),
      yC = zC(2744),
      kC = zC(37),
      GC = zC(7812),
      vC = zC(8155),
      pC = zC(1812),
      nC = zC(2425),
      MC = zC(1817),
      NC = zC(11172),
      iC = zC(1701),
      tC = zC(14070),
      JC = zC(984),
      fC = zC(1707),
      UC = zC(7704),
      SC = zC(2619),
      PC = zC(6549);
    let WC = null,
      VC = null,
      aC = null,
      HC = !1,
      RC = "previews",
      OC = null,
      bC = !1,
      xC = 0,
      ZC = null,
      EC = 0;

    function QC(CC) {
      RC = CC
    }

    function DC(CC) {
      var FC;
      const zC = CC instanceof Error ? CC.name : null;
      return null !== (FC = JC.g.find((CC => CC === zC))) && void 0 !== FC ? FC : "other"
    }

    function uC() {
      WC ??= performance.now()
    }

    function qC() {
      dC(null === OC || "ok" === OC ? "stopped" : OC)
    }

    function dC(CC) {
      var FC;
      const zC = ZC;
      if (null === zC) return;
      ZC = null;
      const IC = performance.now();
      (0, fC.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (FC = VC) && void 0 !== FC ? FC : zC) - zC)),
        bootMs: Math.round(IC - zC),
        recycles: xC
      }, {
        outcome: CC,
        deviceMemory: (0, UC.h)()
      })
    }

    function hC(CC) {
      VC ??= performance.now(), OC = CC, EC > 0 && TC()
    }

    function TC() {
      null !== VC && null !== OC && (0, iC.jb)("wasm_loaded", VC, `${OC}:${(0,UC.h)()}`)
    }

    function BC(CC, FC) {
      TC(), CC || bC || null !== OC && "ok" !== OC || (bC = !0, (0, iC.jb)("wasm_boot_wait", performance.now(), `${RC}:${FC()}:${(0,UC.h)()}`)), EC++;
      let zC = !1;
      return () => {
        zC || (zC = !0, EC--)
      }
    }

    function XC(CC) {
      var FC, zC;
      if (SC.c.markGameEngineConstructed(), HC) return;
      HC = !0;
      const IC = Math.max(CC, null !== (FC = WC) && void 0 !== FC ? FC : CC);
      (0, PC.g)("ready", Math.max(0, (null !== (zC = VC) && void 0 !== zC ? zC : IC) - IC) / 1e3)
    }
    const mC = {
      ready: () => {
        SC.c.markAdmissionAwaited()
      },
      adEnded: () => {
        SC.c.markJoinAdEnded()
      },
      admitted: () => {
        SC.c.markAdmitted()
      }
    };
    var LC = zC(44834),
      lC = zC(43029),
      eC = zC(42964),
      sC = zC(2052),
      jC = zC(44838),
      KC = zC(14036),
      YC = zC(10489),
      rC = zC(43602),
      AC = zC(44846),
      oC = zC(42680),
      CF = zC(42653),
      FF = zC(8043),
      zF = zC(10505),
      IF = zC(42671),
      wF = zC(44848),
      cF = zC(1626),
      gF = zC(125),
      yF = zC(7823),
      kF = zC(4259),
      GF = zC(1509);
    const vF = {
      gG: () => (0, cF.g)(),
      inbuiltOverwritten: () => yF.h,
      inbuiltHidden: () => yF.f,
      reflectApplyHit: () => GF.b,
      definerHit: () => gF.currentUrl.c,
      emitReplaced: () => (0, kC.d)(),
      confirmMesh: () => (0, kF.g)(),
      decodeReplaced: () => (0, kF.c)(),
      confirmMeshHitStack: () => (0, kF.i)()
    };
    var pF = zC(42689),
      nF = zC(44860);

    function MF(CC, FC) {
      CC((CC => {
        null === CC || void 0 === CC || CC.subscribe((CC => {
          let {
            pack: zC,
            gameSource: IC
          } = CC;
          FC(null === IC || null === zC ? null : {
            pack: zC,
            source: "" === IC ? null : IC
          })
        }))
      }))
    }
    var NF = zC(29),
      iF = zC(2753),
      tF = zC(2722),
      JF = zC(2814),
      fF = zC(1598),
      UF = zC(1623),
      SF = zC(42447);

    function PF() {
      return UF.e.get().getCurrentLanguageCode()
    }

    function WF(CC) {
      const FC = () => {
        CC({
          translate: (CC, FC) => (0, fF.v)(PF(), CC, FC),
          keyBindingText: CC => {
            const FC = (0, tF.t)(CC, NF.b.get("isTouchScreen"));
            return null !== FC ? (0, fF.x)(PF(), FC.translationKey, FC.params) : (0, tF.n)((0, tF.p)(CC))
          },
          socialBadge: JF.g,
          hiddenNames: iF.d.shown,
          loadsFontRest: (0, SF.c)(PF())
        })
      };
      let zC = !1;
      const IC = () => {
        const CC = PF();
        (0, fF.n)(CC).then((() => {
          zC || CC !== PF() || FC()
        }))
      };
      let wC = (0, JF.k)();
      FC(), IC();
      const cC = [(0, UF.i)((() => {
        FC(), IC()
      })), (0, kC.o)("customBindingsChanged", FC), (0, kC.o)("appManagerUpdated|isTouchScreen", FC), (0, JF.b)((() => {
        const CC = (0, JF.k)();
        CC !== wC && (wC = CC, FC())
      })), iF.d.subscribe(FC)];
      return () => {
        zC = !0;
        for (const CC of cC) CC()
      }
    }
    var VF = zC(1654),
      aF = zC(1606),
      HF = zC(44606),
      RF = zC(42768);
    const OF = {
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
      wasmScreens: aF.wasmScreens
    };
    let bF = null;

    function xF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === bF ? ZF(CC, FC) : bF(CC, FC)
    }

    function ZF(CC) {
      var FC, zC;
      let IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [wC, cC] = CC.split(":");
      return (null !== (FC = null === (zC = OF[wC]) || void 0 === zC ? void 0 : zC[cC]) && void 0 !== FC ? FC : CC).replace(/\{\{(\w+)\}\}/g, ((CC, FC) => {
        var zC;
        return null !== (zC = IC[FC]) && void 0 !== zC ? zC : CC
      }))
    }
    const EF = {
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
      QF = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let DF = 0;

    function uF(CC, FC, zC) {
      const IC = document.createElement(CC);
      return IC.className = FC, zC.append(IC), IC
    }

    function qF(CC, FC) {
      (0, HF.b)(), DF++;
      const zC = `failureScreen-${DF}`,
        IC = document.createElement("div");
      IC.className = "GenericPopup", IC.style.cssText = "position:relative;z-index:100", IC.setAttribute("role", "alertdialog"), IC.setAttribute("aria-modal", "true"), IC.setAttribute("aria-labelledby", `${zC}-title`), IC.setAttribute("aria-describedby", `${zC}-help`);
      const wC = uF("div", "MiddleScreenPopupBackground ShowBackground", IC),
        cC = uF("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", wC);
      cC.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const gC = uF("div", "PromptGenericPopup PromptGenericPopupMessageOnly", cC),
        yC = uF("h2", "PopupHeader SmallTextBold", gC);
      yC.id = `${zC}-title`, yC.textContent = xF(CC.title);
      const kC = uF("p", "PromptGenericPopupSubtitle SmallTextLight", gC);
      kC.id = `${zC}-help`;
      const GC = void 0 === CC.note ? "" : `\n${xF(CC.note)}`;
      if (kC.textContent = xF(CC.help, CC.helpValues) + GC, kC.style.cssText = "margin:0;white-space:pre-line", CC.discordLink) {
        const CC = uF("a", "PromptGenericPopupSubtitle SmallTextLight", gC);
        CC.href = RF.b, CC.target = "_blank", CC.rel = "noreferrer", CC.setAttribute("data-pad-mouse-only", "true"), CC.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", CC.textContent = xF("wasmScreens:reportOnDiscord")
      }
      const vC = uF("div", "PromptGenericPopupBody", gC);
      document.body.append(IC);
      const pC = "fixed" === getComputedStyle(wC).position;
      pC || (wC.style.cssText = EF.background, cC.style.cssText += `;${EF.panel}`, gC.style.cssText = EF.content, yC.style.cssText = EF.title, kC.style.cssText += `;${EF.help}`, vC.style.cssText = EF.buttons);
      const nC = (0, VF.f)({
          id: zC,
          kind: "popup",
          getRoot: () => wC,
          close: null,
          memoryKey: null
        }),
        MC = () => {
          const CC = kC.scrollTop < kC.scrollHeight - kC.clientHeight - 4;
          kC.style.setProperty("-webkit-mask-image", CC ? QF : ""), kC.style.setProperty("mask-image", CC ? QF : "")
        };
      kC.addEventListener("scroll", MC, {
        passive: !0
      }), window.addEventListener("resize", MC);
      const NC = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(MC);
      return null === NC || void 0 === NC || NC.observe(kC), new Promise((zC => {
        const wC = CC => {
            window.removeEventListener("resize", MC), null === NC || void 0 === NC || NC.disconnect(), null === FC || void 0 === FC || FC.removeEventListener("abort", cC), nC(), IC.remove(), zC(CC)
          },
          cC = () => {
            wC(!1)
          };
        null === FC || void 0 === FC || FC.addEventListener("abort", cC, {
          once: !0
        });
        const gC = (CC, FC) => {
          const zC = uF("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${FC?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, vC);
          zC.type = "button", zC.setAttribute(FC ? "data-pad-default-focus" : "data-pad-destructive", "true"), pC || (zC.style.cssText = `${EF.button};${FC?EF.confirm:EF.cancel}`), uF("div", "ButtonClip", zC), uF("div", "ButtonBody", zC).textContent = xF(CC), zC.addEventListener("click", (() => {
            wC(FC)
          }))
        };
        null !== CC.cancel && gC(CC.cancel, !1), gC(CC.confirm, !0), MC()
      }))
    }
    var dF = zC(14034),
      hF = zC(474),
      TF = zC(162),
      BF = zC(2785),
      XF = zC(481),
      mF = zC(4226),
      LF = zC(44816),
      lF = zC(4229);
    const eF = ["none", "idle", "now"];

    function sF(CC) {
      const FC = new Uint32Array((0, mF.j)().buffer, CC, 17),
        zC = CC => FC[CC] ?? 0,
        IC = CC => ({
          upFront: zC(CC),
          ahead: zC(CC + 1),
          onDemandInFrame: zC(CC + 2),
          onDemand: zC(CC + 3)
        });
      return {
        memoryBytes: zC(0),
        initialBytes: zC(1),
        liveBytes: zC(2),
        peakLiveBytes: zC(3),
        headroomBytes: zC(4),
        unusedBytes: zC(5),
        ceilingBytes: zC(6),
        reservesRefused: zC(7),
        grows: IC(8),
        grownBytes: IC(12),
        allocationsRefused: zC(16)
      }
    }

    function jF() {
      const CC = () => (0, mF.v)();
      return {
        memoryBytes: () => (0, mF.j)().buffer.byteLength,
        reserveUpFront: FC => CC().wM(FC),
        reserveAhead: FC => CC().zM(FC),
        setCeiling: FC => {
          CC().cM(FC)
        },
        lowWater: () => eF[CC().rn()] ?? "none",
        stats: () => sF(CC().gM()),
        takeBallast: () => CC().yM(),
        takePressure: () => CC().kM()
      }
    }
    var KF = zC(8458),
      YF = zC(6831);
    var rF = zC(44769),
      AF = zC(1712),
      oF = zC(2593),
      Cz = zC(6577),
      Fz = zC(2778),
      zz = zC(43016),
      Iz = zC(42968),
      wz = zC(42974),
      cz = zC(7099),
      gz = zC(44863),
      yz = zC(10484),
      kz = zC(5648),
      Gz = zC(1558),
      vz = zC(1555),
      pz = zC(2418),
      nz = zC(7712),
      Mz = zC(7791),
      Nz = zC(7263),
      iz = zC(76),
      tz = zC(1088),
      Jz = zC(2601),
      fz = zC(886),
      Uz = zC(1080),
      Sz = zC(13925),
      Pz = zC(1066),
      Wz = zC(44868),
      Vz = zC(8702),
      az = zC(43224),
      Hz = zC(7725),
      Rz = zC(6691);
    var Oz = zC(1719);
    const bz = "webGpuHiddenKillRetry",
      xz = 144e5;

    function Zz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Uz.n)((0, tz.i)()),
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return !("hidden" !== FC || void 0 === CC || !(0, Hz.p)(CC)) && (0, Oz.f)(bz, zC, xz)
    }
    var Ez = zC(44873);

    function Qz(CC) {
      let {
        surface: FC,
        backend: zC
      } = CC;
      const IC = (wC = FC.width, cC = FC.height, Math.max(0, wC) * Math.max(0, cC) * 8);
      var wC, cC;
      if ("webgl" !== zC && "webgl1" !== zC) return IC;
      try {
        var gC;
        const CC = FC,
          IC = "webgl" === zC ? CC.getContext("webgl2") : CC.getContext("webgl");
        null === IC || void 0 === IC || null === (gC = IC.getExtension("WEBGL_lose_context")) || void 0 === gC || gC.loseContext()
      } catch {}
      return IC
    }
    var Dz = zC(7732),
      uz = zC(53);

    function qz(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var zC;
        const IC = FC(),
          wC = CC ? IC.getContext("webgl") : IC.getContext("webgl2");
        return null !== wC && (null === (zC = wC.getExtension("WEBGL_lose_context")) || void 0 === zC || zC.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var dz = zC(44880),
      hz = zC(44792),
      Tz = zC(42947),
      Bz = zC(44800);
    const Xz = "[bloxd-wasm-client]",
      mz = [6e4, 12e4];
    let Lz, lz = null;

    function ez(CC, FC, zC) {
      if (!(0, Tz.c)(Bz.b)) return "gate";
      const IC = CC.joined();
      return null === IC ? "no-game" : IC !== lz ? "other-game" : CC.halted() ? "halted" : FC > 0 ? null : zC > 0 ? "filled-before" : "none-listed"
    }

    function sz(CC, FC) {
      lz === CC && (lz = FC)
    }

    function jz(CC, FC) {
      clearTimeout(Lz), lz = CC;
      const zC = (CC, IC, wC) => {
        Lz = setTimeout((() => {
          const {
            due: wC,
            filledBefore: cC
          } = (0, hz.c)(), gC = ez(FC, wC, cC);
          if ((0, fC.logClientMeasurement)("wasm_cache_fill", {
              due: wC,
              filledBefore: cC,
              atS: IC / 1e3
            }, {
              result: null !== gC && void 0 !== gC ? gC : "filling"
            }), null === gC) {
            console.info(`${Xz} wasm cache fill: downloading ${wC} module(s) for the HTTP cache, ${IC/1e3} s after playable`);
            const CC = performance.now();
            return void(0, hz.f)().then((FC => {
              let {
                downloaded: zC,
                failed: IC
              } = FC;
              const wC = (0, hz.c)().due,
                cC = Math.round(performance.now() - CC),
                gC = IC > 0 ? "failed" : wC > 0 ? "left" : "filled";
              (0, fC.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: zC,
                failed: IC,
                left: wC,
                ms: cC
              }, {
                result: gC
              }), console.info(`${Xz} wasm cache fill ${gC}: ${zC} downloaded, ${IC} failed, ${wC} still due, ${cC} ms`)
            }))
          }
          const yC = "gate" === gC ? void 0 : mz[CC + 1],
            kC = `${Xz} wasm cache fill skipped: ${gC}, ${IC/1e3} s after playable, ${`${wC} module(s) due, ${cC} filled before`}${void 0===yC?"":"; checking again later"}`;
          "none-listed" === gC || "filled-before" === gC ? console.info(kC) : "gate" !== gC && console.warn(kC), void 0 !== yC && zC(CC + 1, yC, yC - IC)
        }), wC)
      };
      zC(0, mz[0], mz[0])
    }
    var Kz = zC(42582),
      Yz = zC(1229);
    const rz = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Az = zC(8695),
      oz = zC(44889);

    function CI(CC) {
      if (null !== (0, MC.b)().websocketUrl) try {
        (0, Az.J)().leaveGame(CC)
      } finally {
        (0, MC.u)({
          websocketUrl: null
        })
      }
    }
    class FI {
      constructor(CC, FC, zC) {
        this.showView = CC, this.holdForAd = FC, this.render = zC
      }
      pointerUnlockRequestsChanged() {
        (0, Wz.O)()
      }
      untilPointerLockSettled() {
        return (0, Wz.eb)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Wz.G)())
        }]
      }
      setGameViewShown(CC) {
        this.showView(CC)
      }
      setGameView(CC) {
        (0, oz.l)(CC)
      }
      videoAdHold(CC, FC) {
        this.holdForAd(CC, FC)
      }
      gameRender() {
        return this.render()
      }
    }
    class zI {
      leave(CC) {
        CI(CC)
      }
      isReplay() {
        return !1
      }
    }
    class II {
      constructor(CC) {
        this.workMs = CC
      }
      watchFrameStarts(CC) {
        return (0, Az.q)(CC)
      }
      watchFrames(CC) {
        return (0, Az.o)(CC)
      }
      watchTicks(CC) {
        return (0, Az.w)(CC)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var wI = zC(42776),
      cI = zC(1821),
      gI = zC(44896);

    function yI(CC) {
      return CC >= 0 ? Math.min(1, CC) : 0
    }

    function kI(CC, FC) {
      const {
        fade: zC
      } = CC;
      return null === zC || FC - zC.at >= zC.ms ? CC.volume : zC.from + (CC.volume - zC.from) * Math.max(0, (FC - zC.at) / zC.ms)
    }

    function GI(CC) {
      const FC = Object.entries(CC),
        zC = new Uint32Array(FC.length);
      let IC = 0;
      for (const [gC, [, yC]] of FC.entries()) zC[gC] = yC.length, IC += yC.length;
      const wC = new Float64Array(3 * IC);
      let cC = 0;
      for (const [, gC] of FC)
        for (const CC of gC) wC.set(CC, cC), cC += 3;
      return {
        blocks: FC.map((CC => {
          let [FC] = CC;
          return FC
        })).join("\0"),
        counts: zC,
        values: wC
      }
    }
    class vI {
      constructor(CC, FC) {
        this.core = CC, this.warn = FC, this.latest = 0
      }
      async feed() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pI;
        const FC = ++this.latest;
        let zC;
        try {
          zC = await CC()
        } catch (IC) {
          return void(this.core.isStopped || FC !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", IC))
        }
        FC === this.latest && (this.core.setBlockColours(zC) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function pI() {
      return GI((await zC.e(9).then((() => zC(40297)))).averageColors)
    }
    async function nI(CC) {
      const FC = null === CC ? null : await CC.averageColours;
      return null === FC ? pI() : GI(FC)
    }
    var MI = zC(8707),
      NI = zC(8710),
      iI = zC(42602),
      tI = zC(7051),
      JI = zC(42772),
      fI = zC(42563),
      UI = zC(462),
      SI = zC(10843),
      PI = zC(460),
      WI = zC(169),
      VI = zC(42489);
    const aI = [3e4, 12e4, 3e5];
    class HI extends Error {}
    const RI = {
      mobTypes: UI.j,
      vehicleTypes: SI.b,
      mobAiStates: UI.g,
      playerPoses: PI.n
    };

    function OI(CC) {
      for (let FC = 0; FC + 2 < CC.length; FC += 3) {
        ("error" === CC[FC] ? console.error : console.warn)(`Animation for the texture pack: ${CC[FC+1]}: ${CC[FC+2]}`)
      }
    }
    var bI = zC(42475),
      xI = zC(42754),
      ZI = zC(42491),
      EI = zC(42513);

    function QI(CC) {
      const {
        lost: FC,
        nowMs: zC,
        drewAtMs: IC,
        visibilityChangedAtMs: wC,
        hidden: cC,
        animationFrameAtMs: gC
      } = CC;
      let yC;
      return yC = cC ? "hidden" : null === IC ? "none" : null !== wC && wC > IC ? "shown" : DI(zC - IC), {
        lossCause: void 0 === FC ? "none" : (0, Hz.o)(!1, FC.message, "destroyed" === FC.reason),
        lossStall: yC,
        lossRaf: null === gC ? "none" : DI(zC - gC)
      }
    }

    function DI(CC) {
      return String(Math.max(0, Math.round(CC)))
    }
    var uI = zC(6803),
      qI = zC(42280),
      dI = zC(42703);
    const hI = [15, 60, 300, 900, 1800],
      TI = 4,
      BI = 100;

    function XI(CC, FC) {
      let {
        backend: zC,
        device: IC
      } = CC;
      return "not_ios" !== IC && FC < 1 / ("rust_webgpu" === zC ? TI : BI)
    }

    function mI(CC, FC) {
      return Math.max(0, Math.floor((FC - CC) / 1e3))
    }

    function LI(CC) {
      return hI.filter((FC => FC <= CC)).length
    }

    function lI(CC) {
      return CC
    }

    function eI(CC) {
      var FC;
      return null !== (FC = hI[LI(CC) - 1]) && void 0 !== FC ? FC : 0
    }

    function sI(CC) {
      return Math.round(CC / qI.d)
    }
    var jI = zC(42520);
    const KI = new Set(["none", "low", "high"]);
    let YI = null,
      rI = {
        opacity: .15,
        height: 1 / 16
      },
      AI = null,
      oI = !1;
    const Cw = new WeakSet;

    function Fw(CC) {
      YI = CC, (ww() || CC && Cw.has(CC)) && yw()
    }

    function zw(CC) {
      AI = CC, yw()
    }

    function Iw(CC, FC, zC) {
      return CC && !("webgl" === FC && "macos" === zC)
    }

    function ww() {
      return null !== AI && KI.has(AI) ? rI : null
    }

    function gw() {
      var CC;
      YI && oI && ww() && (null === (CC = (0, jI.g)(YI)) || void 0 === CC || CC.ensure("classic").catch((() => {})))
    }

    function yw() {
      const CC = YI,
        FC = ww();
      if (void 0 === (null === CC || void 0 === CC ? void 0 : CC.Rm) || (0, VI.h)(CC)) return;
      const {
        opacity: zC,
        height: IC
      } = null !== FC && void 0 !== FC ? FC : {
        opacity: 0,
        height: 0
      };
      try {
        CC.Rm(null !== FC, zC, IC)
      } catch (wC) {
        return void(0, VI.l)(CC, wC)
      }
      FC ? (Cw.add(CC), gw()) : Cw.delete(CC)
    }
    var kw = zC(42600),
      Gw = zC(44901),
      vw = zC(1350),
      pw = zC(11527),
      nw = zC(951),
      Mw = zC(44909),
      Nw = zC(44915),
      iw = zC(4283),
      tw = zC(1694);
    const Jw = "Reconnecting";
    class fw {
      constructor(CC) {
        this.hooks = CC, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = CC => {
          CC.persisted || this.leave()
        }, this.controller = new iw.h(((FC, zC) => CC.reconnect(FC, zC)), {
          isSessionLive: () => !this.ended && CC.isLive(),
          onPhaseChanged: CC => {
            this.onPhaseChanged(CC)
          },
          onReconnected: FC => {
            CC.onReconnected(FC)
          },
          onGaveUp: FC => {
            !this.ended && CC.isLive() && CC.onGaveUp(this.sessionBased, FC)
          }
        })
      }
      onInitialInfo(CC, FC) {
        this.graceMs = CC, this.sessionBased = FC
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(CC) {
        this.ended || this.controller.onConnectionLost(CC, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const CC = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          FC = this.controller.heldToken;
        this.end(), CC && "" !== FC && this.hooks.releaseSeat(FC)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(CC) {
        const FC = (0, iw.N)(CC);
        FC !== this.stopped && (this.stopped = FC, this.hooks.freeze(FC));
        const zC = "frozen" === CC || "resuming" === CC && this.frozen;
        zC && !this.frozen ? (0, tw.v)(Jw, {
          overridesPause: !0
        }) : !zC && this.frozen && (0, tw.t)(Jw), this.frozen = zC, this.setListening("connected" !== CC), kC.k.sp(iw.H, zC ? "frozen" : CC)
      }
      setListening(CC) {
        CC !== this.listening && (this.listening = CC, CC ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Uw = zC(8506),
      Sw = zC(5071);
    const Pw = Sw.z.KeysDisabled | Sw.z.LookFrozen | Sw.z.ClicksSuppressed,
      Ww = iw.k,
      Vw = 2 * iw.k;
    var aw = (0, Nw.b)("resumingConn");
    class Hw {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = CC, this.now = FC, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, aw, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new fw({
          reconnect: (CC, FC) => this.reconnect(CC, FC),
          isLive: () => CC.isLive(),
          onReconnected: FC => {
            this.landed = FC, CC.onReconnected(FC), this.landIfResumed()
          },
          onGaveUp: (FC, zC) => {
            this.abortAttempt(), CC.onGaveUp(FC, zC)
          },
          freeze: FC => {
            CC.yE(FC), (0, Uw.g)(Pw, FC ? Pw : 0, "reconnectFreeze")
          },
          releaseSeat: CC => {
            this.releaseSeat(CC)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Mw.e)(this, aw)[aw]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(CC) {
        let {
          conn: FC,
          graceMs: zC,
          sessionBased: IC,
          replayOffer: wC
        } = CC;
        this.session.onInitialInfo(zC, IC), this.isResuming() && (this.initialInfoConn = FC, this.initialInfoOffer = wC, this.landIfResumed())
      }
      onResumeComplete(CC) {
        0 !== CC && (CC === (0, Mw.e)(this, aw)[aw] ? ((0, Mw.e)(this, aw)[aw] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = CC))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(CC) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Mw.e)(this, aw)[aw] = 0, this.session.onConnectionLost(CC)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Mw.e)(this, aw)[aw] = 0, this.session.end()
      }
      reconnect(CC, FC) {
        const zC = this.attempt;
        if (null !== zC && this.awaitingJoinRoom(zC, zC.socket.joinDeadlineMs)) return zC.result;
        this.abortAttempt();
        const IC = new AbortController,
          wC = this.drops,
          cC = {
            attachedAt: null,
            joinDeadlineMs: Ww
          },
          gC = this.shell.reconnect(CC, IC.signal, (CC => {
            cC.attachedAt = this.now(), cC.joinDeadlineMs = CC ? Vw : Ww
          }), FC).then((CC => {
            if (this.clearAttempt(yC), this.drops !== wC) throw new Error("the resumed room dropped before its attempt settled");
            return CC
          }), (CC => {
            throw this.clearAttempt(yC), CC
          })),
          yC = {
            abort: IC,
            socket: cC,
            result: gC
          };
        return this.attempt = yC, gC
      }
      clearAttempt(CC) {
        this.attempt === CC && (this.attempt = null)
      }
      abortAttempt() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const FC = this.attempt;
        this.attempt = null, null === FC || void 0 === FC || FC.abort.abort(CC)
      }
      awaitingJoinRoom(CC, FC) {
        let {
          socket: {
            attachedAt: zC
          }
        } = CC;
        return null !== zC && this.now() - zC < FC
      }
      releaseSeat(CC) {
        const FC = this.attempt,
          zC = null !== FC && this.awaitingJoinRoom(FC, Ww);
        this.abortAttempt(new zF.o), zC || this.shell.releaseSeat(CC)
      }
      landIfResumed() {
        const CC = this.landed;
        if (null !== CC && CC.conn === this.initialInfoConn) {
          const FC = this.initialInfoOffer && this.completedEarlyConn !== CC.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !FC) return void this.land();
          (0, Mw.e)(this, aw)[aw] = CC.conn, this.session.onResuming()
        }
      }
    }
    class Rw {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = CC, this.now = FC, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var CC;
          const FC = this.now(),
            zC = FC - this.lastCheckAt <= 2e3,
            IC = "visible" === document.visibilityState,
            wC = FC - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(wC, 2e3), this.missed ||= !IC || !this.wasVisible || wC > 5e3, this.lastCheckAt = FC, !IC || zC && this.wasVisible || (this.resumedAt = FC), this.wasVisible = IC, IC && null !== (CC = rz.serverSilenceExcused) && void 0 !== CC && CC.call(rz) ? this.lastHeardAt = FC : IC && FC - this.lastHeardAt > 12e3 && FC - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = FC(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const CC = this.now();
        (null === this.heardSince || CC - this.lastHeardAt > 5e3) && (this.heardSince = CC), this.lastHeardAt = CC, this.ranMs = 0, this.missed = !1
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
    var Ow = zC(44919);

    function bw(CC, FC) {
      const zC = CC.room.metadata;
      if ("object" !== typeof zC || null === zC || !("lightingOverride" in zC)) return;
      const IC = zC.lightingOverride;
      return "boolean" === typeof IC ? IC : null === IC ? FC : void 0
    }
    var xw = zC(42540),
      Zw = zC(42531),
      Ew = zC(3244),
      Qw = zC(2707),
      Dw = zC(7516),
      uw = zC(42568),
      qw = zC(8961);

    function dw(CC, FC, zC) {
      const IC = null === CC.gameSource && (0, qw.f)(CC.pack);
      if (null === FC) return;
      const wC = (0, Dw.k)(FC.error),
        cC = IC ? "settings" : FC.source;
      kC.k.sp(Dw.e, {
        failure: wC,
        source: cC,
        pack: hw(CC)
      }), (0, uw.reportTexturePackKeptOut)(cC, wC, FC.error, zC)
    }

    function hw(CC) {
      let {
        pack: FC,
        gameSource: zC
      } = CC;
      if (null !== zC && "" !== zC) return `game:${zC}`;
      if (null === FC) return "default";
      const {
        id: IC,
        version: wC
      } = FC.metaData;
      if (IC !== Ew.l.CUSTOM) return `${IC}@${wC}`;
      const cC = [];
      for (const gC of [FC.textureOverrides, FC.modelOverrides, FC.animations])
        for (const [CC, FC] of Object.entries(null !== gC && void 0 !== gC ? gC : {})) cC.push(`${CC}:${FC.length}`);
      return `${IC}:${(0,Qw.i)(cC.join())}`
    }
    var Tw = zC(7783),
      Bw = zC(7072),
      Xw = zC(44926),
      mw = zC(1310),
      Lw = zC(7080),
      lw = zC(119),
      ew = zC(6787),
      sw = zC(1037),
      jw = zC(6720),
      Kw = zC(6777),
      Yw = zC(6738),
      rw = zC(42955),
      Aw = zC(7818),
      ow = zC(44935);
    const Cc = Object.values(MI.u).reduce(((CC, FC) => CC | FC), 0),
      Fc = {
        [MI.w.LabLow]: Cc,
        [MI.w.Default]: Cc,
        [MI.w.High]: Cc,
        [MI.w.LowPack]: MI.j.LowPack,
        [MI.w.Phone]: MI.j.Phone,
        [MI.w.PhoneLowPack]: MI.j.PhoneLowPack
      };

    function zc(CC, FC) {
      return CC ? "low" === FC ? MI.w.PhoneLowPack : MI.w.Phone : "low" === FC ? MI.w.LowPack : "high" === FC || "ultra" === FC ? MI.w.High : MI.w.Default
    }

    function Ic(CC) {
      let {
        flagOn: FC,
        forced: zC,
        gpuOff: IC,
        mobile: wC,
        preset: cC,
        debug: gC = !1,
        tier: yC = null,
        armB: kC = !1
      } = CC;
      if (!(null !== zC && void 0 !== zC ? zC : FC && !IC)) return 0;
      let GC = null === yC ? zc(wC, cC) : wc[yC],
        vC = Fc[GC];
      if (0 === vC) {
        if (!gC) return 0;
        GC = MI.w.LabLow, vC = Cc
      }
      const pC = (gC ? MI.f : 0) | (kC ? MI.e : 0);
      return (vC | GC << MI.n | pC) >>> 0
    }
    const wc = {
      low: MI.w.LabLow,
      default: MI.w.Default,
      high: MI.w.High,
      phone: MI.w.Phone
    };
    var cc = zC(39944),
      gc = zC(7529),
      yc = zC(42643),
      kc = zC(42634),
      Gc = zC(42647),
      vc = zC(2525),
      pc = zC(1765);

    function nc(CC) {
      const FC = NI.nb.PlayerBound | NI.ob.PlayerChunk;
      return (CC & FC) === FC
    }
    const Mc = NI.ob.ChunkRequested | NI.ob.ChunkStored | NI.ob.MeshLanded | NI.ob.PlayerChunk | NI.ob.WorldgenQueued | NI.ob.WorldgenGenerated | NI.ob.PlaceWaitOut | NI.ob.PlacedLateNear | NI.ob.PlacedLateFar;
    var Nc = zC(7255),
      ic = zC(43432),
      tc = zC(5074),
      Jc = zC(2229),
      fc = zC(2325),
      Uc = zC(1224),
      Sc = zC(5159),
      Pc = zC(862);
    const Wc = 5,
      Vc = 1e4,
      ac = 150,
      Hc = ac + 10;
    let Rc, Oc = [],
      bc = 0,
      xc = !1;

    function Zc(CC) {
      return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && bc === CC && !(0, nC.d)()
    }

    function Ec(CC, FC) {
      xc || (xc = !0, document.addEventListener("pointerlockchange", (() => {
        bc++
      })));
      const zC = bc,
        IC = performance.now();
      clearTimeout(Rc), Rc = setTimeout((() => {
        const wC = performance.now();
        wC - IC > 2 * ac || !CC() || !Zc(zC) || (Oc = Oc.filter((CC => wC - CC < Vc)), Oc.length >= Wc || (Oc.push(wC), window.focus(), FC()))
      }), ac)
    }
    var Qc = zC(1670);

    function Dc(CC) {
      const FC = CC instanceof Element && CC !== document.body && CC !== document.documentElement && !(0, fc.p)(CC) && !CC.closest("#root");
      return {
        editable: (0, Qc.i)(CC),
        outsideView: FC
      }
    }
    var uc = zC(1321),
      qc = zC(6860);

    function dc(CC) {
      return CC instanceof HTMLIFrameElement && null !== CC.closest(`[${qc.f}]`)
    }

    function hc() {
      const CC = new AbortController,
        FC = {
          capture: !0,
          passive: !0,
          signal: CC.signal
        };
      let zC = !1,
        IC = -1 / 0,
        wC = !1,
        cC = !0;
      document.addEventListener("pointerover", (CC => {
        "touch" !== CC.pointerType && (zC = dc(CC.target), cC ||= zC)
      }), FC);
      const gC = CC => {
        IC = performance.now(), wC = CC.type.startsWith("touch") || "touch" === CC.pointerType
      };
      for (const yC of qc.d) window.addEventListener(yC, gC, FC);
      return document.addEventListener("visibilitychange", (() => {
        cC ||= document.hidden
      }), FC), window.addEventListener("blur", (() => {
        const CC = navigator.userActivation,
          FC = (null === CC || void 0 === CC ? void 0 : CC.isActive) && performance.now() - IC > qc.g;
        cC = zC || wC || FC
      }), {
        passive: !0,
        signal: CC.signal
      }), {
        tookItself: () => !cC && document.hasFocus() && dc(document.activeElement),
        stop: () => {
          CC.abort(), cC = !0
        }
      }
    }
    var Tc = zC(5082),
      Bc = zC(8724),
      Xc = zC(7260);
    const mc = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((CC => `[role='${CC}']:not([aria-disabled='true'])`))].join(", ");

    function Lc(CC) {
      return CC instanceof Element && (null !== CC.closest(mc) || "pointer" === getComputedStyle(CC).cursor)
    }
    class lc {
      constructor(CC) {
        this.releaseAsk = void 0, this.onPointer = CC => {
          (0, Wz.C)() && "mouse" === CC.pointerType && ("pointercancel" === CC.type ? this.end(!1) : "pointerup" !== CC.type && 0 !== CC.buttons || this.end(!0))
        }, this.releaseAsk = new Xc.d(CC)
      }
      press(CC) {
        this.end(!1);
        const FC = Lc(CC);
        return FC && (0, Wz.X)(!0), FC
      }
      end(CC) {
        this.releaseAsk.cancel(), (0, Wz.C)() && ((0, Wz.X)(!1), CC && this.releaseAsk.start())
      }
    }
    var ec = zC(2370),
      sc = zC(44937),
      jc = zC(6742),
      Kc = zC(7986);
    const Yc = 1e3 / 72;
    class rc {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(CC, FC, zC) {
        if (null !== this.fell) return null;
        if (!zC) return this.leftPlay(), null;
        const IC = this.lastMs;
        if (this.lastMs = CC, null === IC) return null;
        const wC = CC - IC;
        if (!(wC > 0) || wC > 5e3) return this.leftPlay(), this.lastMs = CC, null;
        this.started = !0, this.playMs += wC, this.sinceEnteredMs += wC, this.windowMs += wC, this.intervals.push(wC);
        const cC = wC > Kc.c,
          gC = "drawn" !== FC;
        return this.late += cC ? 1 : 0, this.undrawn += gC ? 1 : 0, this.hitches += cC || gC ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const CC = this.intervals.length,
          FC = Ac(this.intervals),
          zC = this.late / CC,
          IC = this.undrawn / CC,
          wC = FC <= 20 && this.hitches / CC >= .2,
          cC = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), cC ? (this.badInRow = wC ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: FC,
          lateShare: zC,
          undrawnShare: IC
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Ac(CC) {
      var FC;
      const zC = [...CC].sort(((CC, FC) => CC - FC));
      return null !== (FC = zC[zC.length >> 1]) && void 0 !== FC ? FC : Number.NaN
    }

    function oc(CC, FC, zC) {
      (0, fC.logClientMeasurement)("mid_frames_fallback", {
        play_s: Math.round(CC.playMs / 1e3),
        median_ms: Math.round(10 * CC.medianMs) / 10,
        late_pct: Math.round(100 * CC.lateShare),
        undrawn_pct: Math.round(100 * CC.undrawnShare)
      }, {
        ...zC,
        drew: FC ? "yes" : "no"
      }), (0, iC.T)({
        value: FC ? "midfb_drew" : "midfb_shadow",
        playMs: CC.playMs
      })
    }
    let Cg = null,
      Fg = !1;

    function zg(CC) {
      Cg = CC, window.addEventListener("touchstart", yg, {
        capture: !0,
        passive: !0
      }), document.addEventListener("visibilitychange", wg)
    }

    function Ig(CC) {
      Fg = CC && null !== Cg
    }

    function wg() {
      Fg = !1
    }

    function cg(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      Fg && (0, jc.e)(CC, FC)
    }

    function gg(CC) {
      CC === MI.Mb.TouchStart ? cg("mfn_touch_game") : CC === MI.Mb.TouchMove && cg("mfn_drag_game")
    }

    function yg(CC) {
      cg("mfn_touch_page"), CC.target === Cg && cg("mfn_touch_canvas")
    }
    const kg = {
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
      Gg = 1e3,
      vg = {
        look: 1 / 0,
        press: 1 / 0
      };
    let pg = null,
      ng = !1;

    function Mg(CC, FC) {
      if (!ng) return;
      null !== pg && pg[FC ? "lookStamps" : "pressStamps"]++;
      const zC = FC ? "look" : "press";
      CC < vg[zC] && (vg[zC] = CC)
    }

    function Ng() {
      var CC;
      if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
      const FC = new OffscreenCanvas(1, 1).getContext("webgl2");
      return null === FC || void 0 === FC || null === (CC = FC.getExtension("WEBGL_lose_context")) || void 0 === CC || CC.loseContext(), null !== FC
    }

    function ig(CC, FC, zC, IC) {
      if (null === FC) return {
        surface: CC,
        mid: null
      };
      const {
        parts: wC,
        overridden: cC
      } = (0, Yw.m)();
      "mid_frames" === FC && cC && console.info(`[mid frames] parts ${[...wC].join(",")||"none"}${wC.has("transfer")?"":": no transfer"}`);
      const gC = zC ? IC ? Ng() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== gC ? (console.info(`[mid frames] none this session: ${gC}`), {
        surface: CC,
        mid: {
          arm: FC,
          outcome: gC
        }
      }) : "control" !== FC && wC.has("transfer") ? {
        surface: CC.transferControlToOffscreen(),
        mid: {
          arm: FC,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: CC,
        mid: {
          arm: FC,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class tg {
      constructor() {
        this.element = null
      }
      set(CC) {
        if (CC === (null !== this.element)) return;
        var FC;
        if (!CC) return null === (FC = this.element) || void 0 === FC || FC.remove(), void(this.element = null);
        const zC = document.createElement("div");
        zC.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(zC), zC.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = zC
      }
    }
    class Jg {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = CC, this.sumMs = 0, this.count = 0
      }
      add(CC) {
        this.sumMs += CC, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * CC) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class fg {
      constructor(CC, FC, zC) {
        var IC, wC;
        this.host = zC, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new tg, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, ec.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Jg(null === (IC = this.lagSamples) || void 0 === IC ? void 0 : IC.raf), this.lagMid = new Jg(null === (wC = this.lagSamples) || void 0 === wC ? void 0 : wC.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new rc, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = CC.arm, this.offscreen = "mfc_handed_over" === CC.outcome, (0, jc.h)(CC.outcome) && zg(FC);
        const {
          parts: cC,
          overridden: gC
        } = (0, Yw.m)();
        this.parts = cC, this.partsOverridden = gC, this.since = performance.now(), ng = !0, vg.look = 1 / 0, vg.press = 1 / 0, null !== this.lagSamples && (pg = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, Sg(this.arm, this.offscreen, this.lagSamples, pg))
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
      holds(CC, FC) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && CC && !(0, sc.e)(Gg, FC)
      }
      animationFrame(CC) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (CC - this.lastRafMs <= 5e3 && cg("mfn_play_ms", CC - this.lastRafMs), this.intervals.push(CC - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = CC
      }
      afterAnimationFrame(CC, FC, zC) {
        const IC = performance.now(),
          wC = this.host.inGame();
        Ig(wC && !document.hidden), "drawn" === FC && (this.rafDrawn++, cg("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, IC, !0));
        const cC = this.fallBackWatch.frame(CC, FC, wC && !document.hidden);
        if (null !== cC && this.fallBack(cC), this.hold.set(this.holds(wC, IC)), IC - this.since >= 6e4 && this.report(IC), !this.drawsMids) return void(this.offscreen && this.fellBack && cg("mfn_skip_fell_back"));
        const gC = this.intervalMs(),
          yC = this.skipWhy(wC, gC, FC, IC - zC, IC);
        null === yC ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, CC + gC / 2 - IC))) : this.skip(yC)
      }
      fallBack(CC) {
        this.clearTimer(), oc(CC, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), ng = !1, Cg = null, Fg = !1, window.removeEventListener("touchstart", yg, {
          capture: !0
        }), document.removeEventListener("visibilitychange", wg), this.report(performance.now())
      }
      skipWhy(CC, FC, zC, IC, wC) {
        return CC ? document.hidden ? "hidden" : (0, sc.e)(Gg, wC) ? "projected" : FC >= Yc && FC <= 20 ? "paced" === zC ? "gpu_paced" : Math.max(IC, this.midCostMs) > FC / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, sc.e)(Gg, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const CC = performance.now(),
          FC = this.host.runMid(CC);
        switch (this.midCostMs = performance.now() - CC, FC) {
          case MI.ec.Drawn:
            this.midDrawn++, cg("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case MI.ec.Paced:
            this.midPaced++, cg("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case MI.ec.NotDrawn:
            this.skip("not_drawn");
            break;
          case MI.ec.Refused:
            this.skip("refused"), this.countRefusal(CC)
        }
      }
      intervalMs() {
        return Ac(this.intervals)
      }
      skip(CC) {
        var FC;
        this.skips.set(CC, (null !== (FC = this.skips.get(CC)) && void 0 !== FC ? FC : 0) + 1);
        const zC = kg[CC];
        null !== zC && cg(zC), null !== this.lagSamples && this.count(`skip_${CC}`)
      }
      countRefusal(CC) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const FC = this.host.midRefusal(CC);
        0 === FC && this.count("refused_unexplained");
        for (let zC = 0; zC < 32; zC++) FC & 1 << zC && this.count(`refused_bit_${zC}`)
      }
      count(CC) {
        var FC;
        null !== this.lagSamples && null !== pg && (pg[CC] = (null !== (FC = pg[CC]) && void 0 !== FC ? FC : 0) + 1)
      }
      drew(CC, FC, zC) {
        const IC = zC ? Math.min(vg.look, vg.press) : vg.look;
        IC !== 1 / 0 && CC.add(FC - IC), vg.look = 1 / 0, zC && (vg.press = 1 / 0)
      }
      report(CC) {
        var FC, zC;
        const IC = (CC - this.since) / 1e3;
        if (0 === this.rafDrawn || IC <= 0) return void(this.since = CC);
        const wC = this.intervalMs(),
          cC = {
            seconds: Math.round(IC),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / IC * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(wC) ? Math.round(10 * wC) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [gC, yC] of this.skips) cC[`skip_${gC}`] = yC;
        (0, fC.logClientMeasurement)("mid_frames", cC, this.tags), this.since = CC, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Jg(null === (FC = this.lagSamples) || void 0 === FC ? void 0 : FC.raf), this.lagMid = new Jg(null === (zC = this.lagSamples) || void 0 === zC ? void 0 : zC.mid)
      }
    }

    function Ug(CC) {
      const FC = [...CC].sort(((CC, FC) => CC - FC)),
        zC = CC => {
          var zC;
          return 0 === FC.length ? null : null !== (zC = FC[Math.min(FC.length - 1, Math.ceil(CC * FC.length) - 1)]) && void 0 !== zC ? zC : null
        };
      return {
        n: FC.length,
        p50: zC(.5),
        p90: zC(.9),
        p99: zC(.99)
      }
    }

    function Sg(CC, FC, zC, IC) {
      window.__bloxdMidFrameLag = () => ({
        arm: CC,
        offscreen: FC,
        raf: Ug(zC.raf),
        mid: Ug(zC.mid),
        counts: {
          ...IC
        },
        page: (0, jc.i)()
      })
    }
    const Pg = new Set([MI.Mb.KeyDown, MI.Mb.MouseMove, MI.Mb.MouseDown, MI.Mb.Wheel, MI.Mb.TouchStart, MI.Mb.TouchMove]);

    function Wg(CC) {
      try {
        const {
          editable: FC,
          outsideView: zC
        } = Dc(CC.target);
        return (FC ? MI.gc.UntrustedEditable : 0) | (zC ? MI.gc.UntrustedOutsideView : 0)
      } catch {
        return 0
      }
    }

    function Vg(CC) {
      return (CC.shiftKey ? MI.gc.Shift : 0) | (CC.ctrlKey ? MI.gc.Ctrl : 0) | (CC.altKey ? MI.gc.Alt : 0) | (CC.metaKey ? MI.gc.Meta : 0) | ("repeat" in CC && CC.repeat ? MI.gc.Repeat : 0) | (CC.isTrusted ? 0 : MI.gc.Untrusted | Wg(CC))
    }

    function ag(CC) {
      return "touchOnly" !== (0, Pc.d)() && "function" === typeof CC.requestPointerLock && !(0, Uc.j)(navigator.userAgent)
    }

    function Hg(CC) {
      return 0 === CC.button ? CC.altKey ? Bc.k["Alt+Left Click"] : Bc.k.Mouse1 : 1 === CC.button ? Bc.k.Mouse2 : Bc.k.Mouse3
    }

    function Rg(CC) {
      return 1 === CC ? 4 : 2 === CC ? 2 : 1 << CC
    }
    const Og = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      bg = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      xg = 32768,
      Zg = 1,
      Eg = 10;

    function Qg(CC) {
      return Math.min(Math.max(Math.round(CC), 0), 65535)
    }

    function Dg(CC, FC, zC) {
      const IC = hc(),
        wC = [IC.stop],
        cC = (CC, FC, zC, IC) => {
          const cC = CC => {
            (0, fc.u)(CC) || zC(CC)
          };
          CC.addEventListener(FC, cC, IC), wC.push((() => {
            CC.removeEventListener(FC, cC, IC)
          }))
        },
        gC = (CC, FC) => {
          wC.push((0, uc.c)(CC, (CC => {
            (0, fc.u)(CC) || FC(CC)
          })))
        },
        yC = {
          capture: !0,
          passive: !0
        },
        kC = (CC, zC, IC, wC, cC) => (!(0, Tc.c)() || !Pg.has(CC)) && (FC(CC, zC, IC, wC, cC), !0),
        GC = () => document.pointerLockElement === CC,
        vC = (0, nw.h)(),
        pC = CC => {
          const FC = (0, Uw.e)(CC.target) || (0, Sc.g)(CC) || zC.popupHasKeys() && (0, Sc.o)(CC);
          CC.ctrlKey && zC.ctrlCombosAreGames() && !FC && CC.preventDefault()
        },
        nC = (CC, IC, wC) => {
          zC.inspect(CC, IC, !1), FC(MI.Mb.KeyUp, IC, 0, 0, (0, tc.q)(wC, CC.timeStamp)), zC.keyReleased(IC)
        },
        MC = new Map,
        NC = (CC, FC, zC) => CC[zC] || ("AltRight" === FC || "ControlLeft" === FC) && CC.getModifierState("AltGraph"),
        iC = new Map,
        tC = () => {
          MC.clear(), iC.clear()
        },
        JC = CC => {
          if (CC.isTrusted && document.hasFocus())
            for (const [FC, zC] of iC) iC.delete(FC), NC(CC, FC, zC) || (MC.delete(FC), nC(CC, Bc.k[FC], Vg(CC)))
        };
      CC.tabIndex = -1;
      let fC = 0,
        UC = 0;
      const SC = () => {
          const FC = CC.getBoundingClientRect();
          fC = FC.left, UC = FC.top
        },
        PC = !zC.canLock(),
        WC = PC && (0, Uc.j)(navigator.userAgent);
      let VC = "mouse";
      const aC = CC => WC && "touch" === CC.pointerType && 0 === CC.buttons,
        HC = () => !GC() && ("mouse" === VC || !zC.touchUiShown()),
        RC = (CC, FC, zC) => {
          const IC = (Qg(CC.clientX - fC) | Qg(CC.clientY - UC) << 16) >>> 0;
          kC(MI.Mb.MouseMove, MI.kc.Point, FC, zC, IC)
        },
        OC = () => {
          zC.viewShown() && (0, Wz.jb)()
        };
      let bC = !1,
        xC = 0;
      const ZC = () => {
        bC && (bC = !1, zC.viewShown() && (0, Wz.ib)())
      };
      wC.push((() => {
        clearTimeout(xC)
      })), cC(window, "keydown", (CC => {
        gF(CC.ctrlKey), "Escape" === CC.key ? (0, Wz.o)() : CC.repeat || (0, Uw.e)(CC.target) || (bC = !0, clearTimeout(xC), xC = window.setTimeout(ZC, 0))
      }), yC), cC(window, "keydown", (CC => {
        ZC(), pC(CC), JC(CC);
        const FC = Bc.k[CC.code];
        if ("number" !== typeof FC || !zC.viewShown() || (0, Sc.g)(CC)) return;
        const IC = (0, Uw.e)(CC.target);
        IC || !zC.prevents(FC) && !Og.has(CC.code) || CC.preventDefault(), CC.repeat || zC.inspect(CC, FC, !0), kC(MI.Mb.KeyDown, FC, 0, 0, (0, tc.q)(Vg(CC), CC.timeStamp)) && MC.set(CC.code, FC), IC || zC.keyPressed(FC)
      }), {
        capture: !1,
        passive: !1
      }), cC(window, "keyup", (CC => {
        gF(CC.ctrlKey), "Escape" === CC.key && (0, Wz.p)(), pC(CC), MC.delete(CC.code), iC.delete(CC.code), JC(CC);
        const FC = Bc.k[CC.code];
        "number" === typeof FC && nC(CC, FC, Vg(CC))
      }), {
        capture: !0,
        passive: !1
      }), cC(document, "fullscreenchange", (CC => {
        document.fullscreenElement && (0, Wz.G)() && !GC() && bF(CC), (0, Wz.x)()
      }), {
        passive: !0
      });
      const EC = CC => {
        "mouse" === VC && HC() ? RC(CC, CC.movementX, CC.movementY) : GC() ? (Mg(CC.timeStamp, !0), kC(MI.Mb.MouseMove, MI.kc.Stamped, CC.movementX, CC.movementY, (0, tc.q)(0, CC.timeStamp))) : kC(MI.Mb.MouseMove, 0, CC.movementX, CC.movementY, 0)
      };
      let QC, DC = !1,
        uC = null,
        qC = 0,
        dC = null;
      const hC = CC => {
          const FC = dC;
          return !DC || !CC.isTrusted || (null === FC || void 0 === FC ? void 0 : FC.type) !== CC.type || ("mousemove" !== CC.type && FC.button !== CC.button || (dC = null, !1))
        },
        TC = CC => {
          const FC = QC;
          return QC = CC.buttons, FC
        },
        BC = (CC, FC) => {
          dC = {
            type: CC,
            button: FC.button
          }
        },
        XC = CC => DC && CC.isTrusted && "mouse" === CC.pointerType;
      gC("mousemove", (CC => {
        if (!hC(CC)) return;
        EC(CC);
        const FC = uC;
        uC = null, null !== FC && CC.isTrusted && (FC.plain && FC.x === CC.movementX && FC.y === CC.movementY ? FC.locked && GC() && (0 !== CC.movementX || 0 !== CC.movementY) && ++qC >= Eg && (DC = !0) : qC = 0)
      }));
      const mC = CC => {
        CC.isTrusted && (DC ? (BC("mousemove", CC), EC(CC)) : PC || (uC = {
          x: CC.movementX,
          y: CC.movementY,
          locked: GC(),
          plain: -1 === CC.button
        }))
      };
      let LC = 0,
        lC = 0;
      const eC = [];
      let sC = 0,
        jC = !1;
      const KC = (CC, IC) => {
          var wC;
          const cC = IC <= 2 ? null !== (wC = eC[IC]) && void 0 !== wC ? wC : Hg(CC) : void 0;
          void 0 !== cC && zC.inspect(CC, cC, !1), FC(MI.Mb.MouseUp, IC, CC.clientX, CC.clientY, (0, tc.q)(Vg(CC), CC.timeStamp)), void 0 !== cC && zC.keyReleased(cC)
        },
        YC = (CC, FC, zC) => {
          const IC = CC.isTrusted && "number" === typeof CC.buttons;
          if (zC && (sC = IC && 0 !== (CC.buttons & Rg(FC)) ? sC | 1 << FC : sC & ~(1 << FC)), !IC) return; - 1 === FC && 0 !== CC.buttons && (jC = !0);
          const wC = (lC | LC) & sC;
          if (0 !== wC && (-1 !== FC || jC))
            for (let cC = 0; wC >> cC !== 0; cC++) {
              const zC = 1 << cC;
              cC !== FC && 0 !== (wC & zC) && 0 === (CC.buttons & Rg(cC)) && (sC &= ~zC, LC &= ~zC, 0 !== (lC & zC) && (lC &= ~zC, KC(CC, cC)))
            }
        };
      let rC = !1,
        AC = !1;
      const oC = CC => {
          if ((0, Tc.c)()) return;
          JC(CC), YC(CC, CC.button, !0);
          const IC = 1 << CC.button;
          if (!GC() && (0, Wz.db)() && (0, Wz.g)() && (AC = !0, !rC)) return void(LC |= IC);
          LC &= ~IC;
          const wC = CC.button <= 2 ? Hg(CC) : void 0;
          void 0 !== wC && (eC[CC.button] = wC, zC.inspect(CC, wC, !0)), HC() && RC(CC, 0, 0), FC(MI.Mb.MouseDown, CC.button, CC.clientX, CC.clientY, (0, tc.q)(Vg(CC), CC.timeStamp)), lC |= IC, void 0 !== wC && zC.keyPressed(wC)
        },
        CF = CC => {
          JC(CC), YC(CC, CC.button, !1);
          const FC = 1 << CC.button,
            zC = 0 !== (LC & ~lC & FC);
          LC &= ~FC, lC &= ~FC, zC || KC(CC, CC.button)
        };
      cC(CC, "mousedown", (CC => {
        hC(CC) && oC(CC)
      }), yC), cC(window, "mouseup", (CC => {
        hC(CC) && CF(CC)
      }), yC), cC(CC, "contextmenu", (CC => {
        CC.preventDefault()
      }), {
        passive: !1
      });
      const FF = CC => {
        (GC() || (0, Wz.B)() && (0, tw.y)()) && (CC.ctrlKey || vC && !document.fullscreenElement) && CC.preventDefault()
      };
      cC(CC, "wheel", (CC => {
        FF(CC), JC(CC), YC(CC, -1, !1), kC(MI.Mb.Wheel, CC.deltaMode, CC.deltaX, CC.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const zF = {
          capture: !0,
          passive: !1
        },
        IF = CC => {
          CC ? window.addEventListener("wheel", FF, zF) : window.removeEventListener("wheel", FF, zF)
        };
      IF((0, Wz.B)()), wC.push((0, Wz.M)(IF)), wC.push((() => {
        IF(!1)
      }));
      const wF = CC => {
          CC.ctrlKey ? zC.ctrlCombosAreGames() && !(0, Uw.e)(document.activeElement) && CC.preventDefault() : gF(!1)
        },
        cF = !/^(Mac|iP)/.test(navigator.platform),
        gF = CC => {
          CC && cF ? window.addEventListener("wheel", wF, zF) : window.removeEventListener("wheel", wF, zF)
        };
      wC.push((() => {
        gF(!1)
      }));
      const yF = new Map,
        kF = new Set,
        GF = CC => {
          const FC = "stylus" === CC.touchType;
          for (const zC of yF.values())
            if (!zC.touched && (FC || Math.abs(CC.clientX - zC.x) <= Zg && Math.abs(CC.clientY - zC.y) <= Zg)) return zC.touched = !0, !0;
          return !1
        },
        vF = CC => 32767 & CC,
        pF = new Set,
        nF = (CC, zC) => {
          const IC = CC.touches;
          if (IC)
            for (const wC of pF) {
              let CC = !1;
              for (let FC = 0; FC < IC.length && !CC; FC++) CC = vF(IC[FC].identifier) === wC;
              CC || (pF.delete(wC), FC(MI.Mb.TouchCancel, wC, 0, 0, zC))
            }
        },
        MF = CC => FC => {
          Mg(FC.timeStamp, CC === MI.Mb.TouchMove);
          const zC = (0, tc.q)(Vg(FC), FC.timeStamp);
          CC !== MI.Mb.TouchStart && CC !== MI.Mb.TouchMove || nF(FC, zC);
          const IC = FC.changedTouches;
          let wC = !1;
          for (let cC = 0; cC < IC.length; cC++) {
            const FC = IC[cC];
            if (CC === MI.Mb.TouchStart && GF(FC) && kF.add(FC.identifier), kF.has(FC.identifier)) {
              CC !== MI.Mb.TouchEnd && CC !== MI.Mb.TouchCancel || kF.delete(FC.identifier), wC = !0;
              continue
            }
            const gC = vF(FC.identifier),
              yC = kC(CC, gC, FC.clientX - fC, FC.clientY - UC, zC);
            wC ||= yC, CC === MI.Mb.TouchStart ? yC && pF.add(gC) : CC !== MI.Mb.TouchMove && pF.delete(gC)
          }
          wC && gg(CC)
        },
        NF = MF(MI.Mb.TouchStart);
      cC(CC, "touchstart", (CC => {
        CC.preventDefault(), (0, Tc.c)() || (zC.touchStarting(), NF(CC))
      }), {
        passive: !1
      }), cC(CC, "touchmove", MF(MI.Mb.TouchMove), yC), cC(CC, "touchend", MF(MI.Mb.TouchEnd), yC), cC(CC, "touchcancel", MF(MI.Mb.TouchCancel), yC);
      const iF = CC => xg | 32767 & CC,
        tF = (CC, FC) => {
          kC(CC, iF(FC.pointerId), FC.clientX - fC, FC.clientY - UC, (0, tc.q)(Vg(FC), FC.timeStamp))
        },
        JF = new lc(OC);
      cC(window, "pointerdown", (FC => {
        FC.isTrusted && (dC = null), VC = FC.pointerType, "mouse" === FC.pointerType && (TC(FC), FC.target === CC ? JF.end(!1) : JF.press(FC.target) || OC())
      }), yC), wC.push((() => {
        JF.end(!1)
      })), cC(CC, "pointerdown", (CC => {
        "pen" === CC.pointerType && 0 === CC.button && (0, Wz.B)() && (0, tw.y)() ? (CC.preventDefault(), (0, Tc.c)() || (yF.set(CC.pointerId, {
          x: CC.clientX,
          y: CC.clientY,
          touched: !1
        }), zC.touchStarting(), tF(MI.Mb.TouchStart, CC))) : XC(CC) && (BC("mousedown", CC), oC(CC))
      }), {
        passive: !1
      }), gC("pointermove", (FC => {
        if (FC.isTrusted && (dC = null), JF.onPointer(FC), VC = aC(FC) ? "mouse" : FC.pointerType, yF.has(FC.pointerId) && tF(MI.Mb.TouchMove, FC), "mouse" !== VC && HC() && RC(FC, 0, 0), "mouse" !== FC.pointerType) return;
        const zC = TC(FC);
        if (FC.button >= 0 && void 0 !== zC && zC !== FC.buttons) {
          if (!XC(FC)) return;
          0 === (FC.buttons & Rg(FC.button)) ? (BC("mouseup", FC), CF(FC)) : FC.target === CC && (BC("mousedown", FC), oC(FC))
        } else mC(FC)
      })), cC(window, "pointerup", (CC => {
        CC.isTrusted && (dC = null), JF.onPointer(CC), "mouse" === CC.pointerType && TC(CC), yF.delete(CC.pointerId) ? tF(MI.Mb.TouchEnd, CC) : XC(CC) && (BC("mouseup", CC), CF(CC))
      }), yC), cC(window, "pointercancel", (CC => {
        JF.onPointer(CC), yF.delete(CC.pointerId) && tF(MI.Mb.TouchCancel, CC)
      }), yC);
      let fF = 0,
        UF = !1;
      const SF = () => {
          fF = 0, UF && zC.coverHeld() || (SC(), zC.resized())
        },
        PF = () => {
          if (UF && zC.coverHeld()) return;
          const CC = zC.sizeCanvas();
          null !== CC && (UF = !0, FC(MI.Mb.Resize, 0, CC.cssWidth, CC.cssHeight, (0, tc.m)(CC.renderScale))), SC(), zC.resized(), 0 === fF && (fF = requestAnimationFrame(SF))
        };
      cC(window, "resize", PF, yC), wC.push(zC.watchRenderScale(PF)), wC.push((() => {
        cancelAnimationFrame(fF)
      })), cC(window, "focus", (CC => {
        CC.isTrusted && (FC(MI.Mb.Focus, 0, 0, 0, 0), zC.viewShown() && (0, Wz.jb)())
      }), {
        passive: !0
      });
      const WF = () => {
          (0, Wz.t)(), JF.end(!1), LC = 0
        },
        VF = () => {
          pF.clear(), yF.clear(), kF.clear()
        },
        aF = CC => {
          for (const [zC, IC] of yF) FC(MI.Mb.TouchCancel, iF(zC), IC.x, IC.y, (0, tc.q)(0, CC));
          yF.clear()
        };
      let HF = 0,
        RF = 0;
      cC(window, "blur", (IC => {
        WF(), (0, Wz.k)();
        for (const CC of MC.keys()) {
          const FC = bg.get(CC);
          void 0 !== FC && iC.set(CC, FC)
        }
        IC.isTrusted && (aF(IC.timeStamp), FC(MI.Mb.Blur, MI.J.KeepTouches, 0, 0, 0)), vC && IC.isTrusted && (Ec((() => (0, tw.y)() && zC.viewShown()), (() => {
          CC.focus({
            preventScroll: !0
          })
        })), clearTimeout(RF), RF = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const CC of MC.values()) nC(IC, CC, 0);
            tC()
          }
        }), Hc)), clearTimeout(HF), HF = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, tw.y)() && zC.viewShown() && CC.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), wC.push((0, tw.n)((() => {
        IC.tookItself() && (0, tw.y)() && zC.viewShown() && CC.focus({
          preventScroll: !0
        })
      }))), wC.push((() => {
        clearTimeout(HF), clearTimeout(RF), clearTimeout(Rc)
      })), vC && cC(window, "mousedown", (FC => {
        FC.isTrusted && !document.hasFocus() && (0, tw.y)() && zC.viewShown() && (window.focus(), CC.focus({
          preventScroll: !0
        }))
      }), yC), cC(document, "visibilitychange", (() => {
        document.hidden ? (FC(MI.Mb.Blur, 0, 0, 0, 0), VF()) : document.hasFocus() && FC(MI.Mb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), wC.push((0, Tc.i)((() => {
        WF(), FC(MI.Mb.Blur, MI.J.Release, 0, 0, 0), zC.keysReleased(), tC(), lC = 0, VF(), FC(MI.Mb.Joystick, 0, 0, 0, 0), document.hasFocus() && FC(MI.Mb.Focus, 0, 0, 0, 0)
      })));
      const OF = () => PC && !(0, Wz.B)() ? MI.Fc.Lockless : MI.Fc.Released,
        bF = CC => {
          GC() && (rC = !1, AC = !1), FC(MI.Mb.PointerLock, GC() ? MI.Fc.Locked : OF(), 0, 0, 0), (0, Wz.$)(GC(), null === CC || void 0 === CC ? void 0 : CC.timeStamp)
        };
      return cC(document, "pointerlockchange", bF, {
        passive: !0
      }), cC(document, "pointerlockerror", (() => {
        rC ||= AC, AC = !1, (0, Wz.J)()
      }), {
        passive: !0
      }), PC && wC.push((0, Wz.M)((() => {
        FC(MI.Mb.PointerLock, OF(), 0, 0, 0)
      }))), PF(), FC(document.hasFocus() ? MI.Mb.Focus : MI.Mb.Blur, 0, 0, 0, 0), bF(), () => {
        for (const CC of wC.splice(0)) CC()
      }
    }
    var ug = zC(4879),
      qg = zC(7758),
      dg = zC(39931),
      hg = zC(39913),
      Tg = zC(67);
    const Bg = new Map(Bc.c.map(((CC, FC) => [CC, FC]))),
      Xg = ["jump", "primary-fire", "alt-fire"],
      mg = ["primary-fire", "alt-fire"];

    function Lg(CC) {
      return `${Tg.c}${CC}`
    }
    const lg = ["forward", "backward", "left", "right", "sprint", "jump"];

    function eg(CC) {
      const FC = [];
      for (const zC of CC) {
        const CC = "string" === typeof zC ? Bc.k[zC] : void 0;
        "number" === typeof CC && FC.push(CC)
      }
      return FC
    }
    class sg {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [CC, FC] of Object.entries(Bc.d)) this.keys.set(CC, FC);
        this.updateKeySets()
      }
      prevents(CC) {
        return this.preventKeys.has(CC)
      }
      moves(CC) {
        return this.movementKeys.has(CC)
      }
      checks(CC, FC) {
        return (FC ? this.checkedDown : this.checkedUp).has(CC)
      }
      sync(CC, FC) {
        for (const [zC, IC] of this.keys) {
          const wC = CC(Lg(zC)),
            cC = Array.isArray(wC) ? eg(wC) : Bc.d[zC];
          (cC.length !== IC.length || cC.some(((CC, FC) => CC !== IC[FC]))) && this.bind(zC, cC, FC)
        }
      }
      bind(CC, FC, zC) {
        const IC = Bg.get(CC);
        if (void 0 !== IC) {
          zC(MI.Mb.Binding, 0, 0, 0, IC | MI.F.Clear << 8);
          for (const cC of [...FC, ...null !== (wC = Bc.g[CC]) && void 0 !== wC ? wC : []]) {
            var wC;
            zC(MI.Mb.Binding, cC, 0, 0, IC | MI.F.Add << 8)
          }
          this.keys.set(CC, FC), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const IC of Bc.m)
          for (const FC of null !== (CC = this.keys.get(Bc.c[IC])) && void 0 !== CC ? CC : []) {
            var CC;
            this.preventKeys.add(FC)
          }
        this.movementKeys.clear();
        for (const IC of lg)
          for (const CC of null !== (FC = this.keys.get(IC)) && void 0 !== FC ? FC : []) {
            var FC;
            this.movementKeys.add(CC)
          }
        for (const [IC, wC] of [
            [this.checkedDown, Xg],
            [this.checkedUp, mg]
          ]) {
          IC.clear();
          for (const CC of wC)
            for (const FC of null !== (zC = this.keys.get(CC)) && void 0 !== zC ? zC : []) {
              var zC;
              IC.add(FC)
            }
        }
      }
    }
    var jg = zC(8717),
      Kg = zC(43086);
    const Yg = "[bloxd-wasm-client]";

    function rg(CC, FC, zC, IC) {
      const wC = new sg,
        cC = CC => uz.k.getItem(CC);
      wC.sync(cC, FC), (0, Wz.nb)();
      const gC = (0, kC.o)("customBindingsChanged", (() => {
        wC.sync(cC, FC)
      }));
      (0, tc.o)(FC);
      const yC = new Set,
        GC = (0, Az.w)((() => {
          var CC;
          yC.size > 0 && (0, Jc.l)() && !0 === (null === (CC = (0, CF.h)()) || void 0 === CC ? void 0 : CC.localPlayerAlive()) && kC.k.sp("usedKeyboard")
        })),
        vC = qg.d.heldSizer((() => (0, oz.p)(CC))),
        pC = Dg(CC, FC, {
          prevents: CC => wC.prevents(CC) && !(0, Jc.C)(),
          keyPressed: CC => {
            wC.moves(CC) && (yC.add(CC), (0, Jc.l)() ? kC.k.sp("usedKeyboard") : Nc.k && (0, NF.i)(NF.b.get("gameState")) && !(0, Jc.t)() && kC.k.sp(iC.mb))
          },
          keyReleased: CC => {
            yC.delete(CC)
          },
          keysReleased: () => {
            yC.clear()
          },
          resized: () => {
            Kg.l.measure(CC.getBoundingClientRect()), (0, hg.x)()
          },
          sizeCanvas: () => (0, dg.b)() ? null : vC(),
          watchRenderScale: FC => {
            const zC = (0, oz.t)(CC, FC),
              IC = qg.d.onRelease(FC),
              wC = ug.c.onRelease(FC),
              cC = (0, dg.g)(FC);
            return () => {
              zC(), IC(), wC(), cC()
            }
          },
          coverHeld: () => ug.c.isHeld(),
          touchStarting: () => {
            Kg.l.measure(CC.getBoundingClientRect())
          },
          viewShown: zC,
          touchUiShown: () => NF.b.get("isTouchScreen"),
          ctrlCombosAreGames: Jc.l,
          popupHasKeys: Jc.C,
          inspect: (CC, FC, zC) => {
            wC.checks(FC, zC) && IC(CC)
          },
          canLock: () => ag(CC)
        }),
        nC = (0, Uw.b)(FC);
      return () => {
        gC(), GC(), (0, tc.o)(null), nC(), pC()
      }
    }
    let Ag = null;

    function og(CC) {
      if (CC.has("inputLog") && (0, jg.h)((CC => {
          let {
            action: FC,
            down: zC,
            press: IC
          } = CC;
          console.info(`${Yg} input ${FC} ${zC?"down":"up"} press ${IC} at ${performance.now().toFixed(1)}`)
        })), CC.has("inputDump")) {
        const CC = [];
        Ag = CC, Object.assign(window, {
          bloxdInputDump: () => CC.join("\n")
        })
      }
    }

    function Cy(CC, FC) {
      Ag && FC.writePendingInput() && Ag.push(Fy(CC, FC.rings.input.written()))
    }

    function Fy(CC, FC) {
      let zC = "";
      for (const IC of FC) zC += IC.toString(16).padStart(2, "0");
      return zC ? `${CC} ${zC}` : String(CC)
    }

    function zy(CC) {
      CC.forEachEvent(wy);
      for (const zC of Iy) try {
        (0, jg.c)(zC)
      } catch (FC) {
        if ((0, iI.i)(FC)) {
          CC.crashOn(kw.e, FC);
          break
        }
        console.error(`${Yg} an input action listener threw`, FC)
      }
      Iy.length = 0
    }
    const Iy = [];

    function wy(CC, FC, zC, IC) {
      CC === MI.ob.InputAction && IC === MI.Jb && Iy.push(FC.getUint32(zC, !0))
    }
    var cy = zC(44940),
      gy = zC(42554);
    const yy = 6e4,
      ky = 3e5;

    function Gy(CC, FC, zC) {
      if (0 === (CC & NI.P.NetSession)) return "none";
      const IC = null !== FC.rejoinedAt && zC - FC.rejoinedAt < ky;
      return null === FC.rejoin || IC ? "fail" : "rejoin"
    }

    function vy(CC, FC) {
      return null === CC ? "drop" : CC.activated ? "keep" : 0 !== (FC & NI.P.NetSession) ? "fail" : "drop"
    }

    function py(CC, FC) {
      return {
        code: 0,
        name: "eventOverflow",
        reason: "Your game fell behind the server.",
        canReconnect: CC,
        automaticallyReconnect: FC,
        requiresRefresh: !1
      }
    }
    var ny = zC(7392);

    function My() {
      const CC = (0, ny.n)(),
        FC = (0, ny.j)();
      let zC = !1;
      return IC => {
        CC && !zC && (zC = !0, (0, uw.reportStaleBuildReload)(CC, FC, IC))
      }
    }
    async function Ny(CC, FC, zC) {
      let {
        stop: IC,
        stillWanted: wC,
        beforeReload: cC
      } = zC;
      const gC = await (0, ny.m)(CC, {
        stillWanted: wC,
        beforeReload: async () => {
          IC(), await Promise.all([(0, uw.flushCrashReports)(nF.e), null === cC || void 0 === cC ? void 0 : cC()])
        },
        reload: nF.l
      });
      return gC || FC(), gC
    }
    var iy = zC(42696),
      ty = zC(42617),
      Jy = zC(42622);

    function fy(CC) {
      return CC.inGame || CC.leaving || CC.warming || CC.replay || CC.previewsDraw
    }
    class Uy {
      constructor(CC) {
        this.deps = CC, this.quietSinceMs = null, this.pendingSinceMs = null, this.neededAtMs = performance.now(), this.timer = null, this.stopped = !1
      }
      get resting() {
        return null !== this.timer
      }
      next() {
        if (this.stopped) return;
        const CC = performance.now();
        if (this.needsFrames(CC)) this.quietSinceMs = null;
        else if (this.quietSinceMs ??= CC, CC - this.quietSinceMs >= 3e3) return void this.rest();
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
        const CC = this.deps.queuesLinks() && performance.now() - this.neededAtMs < 6e4;
        this.timer = setTimeout((() => {
          this.beat()
        }), CC ? 100 : 1e3)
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
      needsFrames(CC) {
        const FC = this.deps.state();
        return null === FC || fy(FC) ? (this.pendingSinceMs = null, this.neededAtMs = CC, !0) : 0 === FC.renderPending ? (this.pendingSinceMs = null, !1) : (this.pendingSinceMs ??= CC, CC - this.pendingSinceMs < 3e4)
      }
    }
    var Sy = zC(44945),
      Py = zC(13);

    function Wy(CC, FC) {
      var zC, IC;
      const {
        session: wC
      } = CC, cC = void 0 === wC ? CC.joinOptions.lobbyName : wC.lobbyName;
      return {
        endpoint: CC.endpoint,
        game: null !== (zC = null === wC || void 0 === wC ? void 0 : wC.gameNameWithVariation) && void 0 !== zC ? zC : CC.roomName,
        lobby: String(null !== cC && void 0 !== cC ? cC : null),
        sessionId: FC,
        postCookies: null !== (IC = CC.postCookies) && void 0 !== IC ? IC : null
      }
    }

    function Vy(CC, FC) {
      let zC = FC >= 0 ? 2 * FC : 2 * -FC - 1;
      for (; zC >= 128;) CC.push(zC % 128 | 128), zC = Math.floor(zC / 128);
      CC.push(zC)
    }

    function ay(CC, FC) {
      const zC = Py.db.encode(FC);
      Vy(CC, zC.length);
      for (const IC of zC) CC.push(IC)
    }

    function Hy(CC, FC, zC, IC) {
      const wC = [];
      ay(wC, CC), ay(wC, FC), ay(wC, zC);
      for (const cC of IC) wC.push(cC);
      return wC
    }
    let Ry, Oy, by;
    (() => {
      const CC = ["length", 0, 2, "b", "c", 1, "e", "f", null, "a", "d", 10, "q", "resolv", "then", 117, 3, 4, 44, void 0, 155, !1, !0, 130, "postCo", "okies", 43, 5, 6, 125, "s", 140, 27, 8, 16, "ML4lbm", 512, 256, "012345", 15, 171, 58, 237, 109, 133, 1023, 63, 128, 12, 255, 181, 32, 134, 24, 7, 18, 19, 64, 65535, "Block ", "image "];

      function FC(...FC) {
        if (FC[CC[0]] = CC[16], FC[CC[1]] === CC[35]) return FC[CC[5]] + FC[CC[2]]
      }

      function IC() {}
      "QUS5OY9" in IC && function(...FC) {
        function zC() {}
        FC[CC[0]] = CC[1], pC(FC[CC[3]] = function(...FC) {
          for (pC(FC[CC[0]] = CC[2], FC[CC[9]] = CC[1], FC[CC[3]] = CC[1], FC[CC[4]] = new zC(CC[1]), FC[CC[10]] = FC[CC[4]], FC[CC[6]] = FC[CC[1]], FC[CC[7]] = FC[CC[5]]); FC[CC[6]] !== CC[8] || FC[CC[7]] !== CC[8];) pC(FC[CC[3]] = (FC[CC[6]] ? FC[CC[6]].val : CC[1]) + (FC[CC[7]] ? FC[CC[7]].val : CC[1]) + FC[CC[9]], FC[CC[9]] = Math.floor(FC[CC[3]] / CC[11]), FC[CC[10]].next = new zC(FC[CC[3]] % CC[11]), FC[CC[10]] = FC[CC[10]].next, FC[CC[6]] = FC[CC[6]] ? FC[CC[6]].next : CC[8], FC[CC[7]] = FC[CC[7]] ? FC[CC[7]].next : CC[8]);
          return FC[CC[9]] && (FC[CC[10]].next = new zC(FC[CC[9]])), FC[CC[4]].next
        }, console.log(FC[CC[3]]))
      }();
      const wC = (CC[1], Py[CC[12]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        cC = (CC[1], Py[CC[12]])("QkFCWUxPTg=="),
        gC = (CC[1], Py[CC[12]])("QW5kZXNpdGU="),
        yC = (CC[1], Py[CC[12]])("U21vb3RoIEdyYW5pdGU="),
        kC = (CC[1], Py[CC[12]])("RGlvcml0ZQ=="),
        GC = async (FC, wC, cC, gC) => {
          const [{
            clientSideServerUrls: yC
          }, {
            HttpPayloadType: kC,
            postJsonWithMetricsCookiesAndCustomResponse: GC
          }] = await Promise.all([Promise[CC[13] + CC[6]]()[CC[14]]((() => zC(1558))), Promise[CC[13] + CC[6]]()[CC[14]](((...FC) => (FC[CC[0]] = CC[1], "_30MFH" in IC && function(...FC) {
            pC(FC[CC[0]] = CC[1], FC[CC[23]] = function(zC, IC) {
              return FC[-CC[15]]({}, zC, IC)
            }, FC[-CC[15]] = function(...zC) {
              if (pC(zC[CC[0]] = CC[16], zC[-CC[18]] = {}), zC[CC[1]][zC[CC[5]] + zC[CC[2]]] !== CC[19]) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]];
              if (zC[CC[5]] === zC[CC[2]]) return CC[22];
              for (zC[CC[17]] = CC[1]; zC[CC[17]] < zC[CC[5]].length; zC[CC[17]]++) zC[-CC[18]][zC[CC[5]][zC[CC[17]]]] === CC[19] && (zC[-CC[18]][zC[CC[5]][zC[CC[17]]]] = CC[1]), zC[-CC[18]][zC[CC[2]][zC[CC[17]]]] === CC[19] && (zC[-CC[18]][zC[CC[2]][zC[CC[17]]]] = CC[1]), pC(zC[-CC[18]][zC[CC[5]][zC[CC[17]]]]++, zC[-CC[18]][zC[CC[2]][zC[CC[17]]]]--);
              for (zC[CC[20]] in zC[-CC[18]])
                if (zC[-CC[18]][zC[CC[20]]] !== CC[1]) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[21], CC[21];
              for (zC[CC[10]] = CC[5]; zC[CC[10]] < zC[CC[5]].length; zC[CC[10]]++)
                if (FC[-CC[15]](zC[CC[1]], zC[CC[5]].substr(CC[1], zC[CC[10]]), zC[CC[2]].substr(CC[1], zC[CC[10]])) && FC[-CC[15]](zC[CC[1]], zC[CC[5]].substr(zC[CC[10]]), zC[CC[2]].substr(zC[CC[10]])) || FC[-CC[15]](zC[CC[1]], zC[CC[5]].substr(CC[1], zC[CC[10]]), zC[CC[2]].substr(zC[CC[2]].length - zC[CC[10]])) && FC[-CC[15]](zC[CC[1]], zC[CC[5]].substr(zC[CC[10]]), zC[CC[2]].substr(CC[1], zC[CC[2]].length - zC[CC[10]]))) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[22], CC[22];
              return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[21], CC[21]
            }, console.log(FC[CC[23]]))
          }(), zC(1479))))]), vC = yC.getHttpUrlFromWebSocketUrl(FC.endpoint), nC = FC[CC[24] + CC[25]] === CC[8] ? CC[19] : await FC[CC[24] + CC[25]]();
          await GC("" + vC + wC, cC, {
            ["retrie" + CC[30]]: gC
          }, kC.blob, nC)
        };
      Ry = async (FC, zC) => {
        "nPUFw4r" in IC && function(...FC) {
          FC[CC[0]] = CC[1]
        }();
        const wC = Hy(FC.game, FC.lobby, FC.sessionId, zC);
        try {
          await GC(FC, "/persisted/keep-alive", {
            type: "jp",
            data: wC
          }, CC[16])
        } catch (cC) {
          function yC(...FC) {
            pC(FC[CC[0]] = CC[1], FC[CC[9]] = function(...zC) {
              return zC[CC[0]] = CC[2], FC[CC[5]]({}, zC[CC[1]], zC[CC[5]])
            }, FC[CC[5]] = function(...zC) {
              if (pC(zC[CC[0]] = CC[16], zC[CC[16]] = {}), zC[CC[1]][zC[CC[5]] + zC[CC[2]]] !== CC[19]) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]];
              if (zC[CC[5]] === zC[CC[2]]) return CC[22];
              for (zC[-CC[26]] = CC[1]; zC[-CC[26]] < zC[CC[5]].length; zC[-CC[26]]++) zC[CC[16]][zC[CC[5]][zC[-CC[26]]]] === CC[19] && (zC[CC[16]][zC[CC[5]][zC[-CC[26]]]] = CC[1]), zC[CC[16]][zC[CC[2]][zC[-CC[26]]]] === CC[19] && (zC[CC[16]][zC[CC[2]][zC[-CC[26]]]] = CC[1]), pC(zC[CC[16]][zC[CC[5]][zC[-CC[26]]]]++, zC[CC[16]][zC[CC[2]][zC[-CC[26]]]]--);
              for (zC[CC[27]] in zC[CC[16]])
                if (zC[CC[16]][zC[CC[27]]] !== CC[1]) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[21], CC[21];
              for (zC[CC[28]] = CC[5]; zC[CC[28]] < zC[CC[5]].length; zC[CC[28]]++)
                if (FC[CC[5]](zC[CC[1]], zC[CC[5]].substr(CC[1], zC[CC[28]]), zC[CC[2]].substr(CC[1], zC[CC[28]])) && FC[CC[5]](zC[CC[1]], zC[CC[5]].substr(zC[CC[28]]), zC[CC[2]].substr(zC[CC[28]])) || FC[CC[5]](zC[CC[1]], zC[CC[5]].substr(CC[1], zC[CC[28]]), zC[CC[2]].substr(zC[CC[2]].length - zC[CC[28]])) && FC[CC[5]](zC[CC[1]], zC[CC[5]].substr(zC[CC[28]]), zC[CC[2]].substr(CC[1], zC[CC[2]].length - zC[CC[28]]))) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[22], CC[22];
              return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[21], CC[21]
            }, console.log(FC[CC[9]]))
          }
          "jHtB1u" in IC && yC(), console.warn(cC)
        }
      };
      const vC = (...FC) => (FC[CC[0]] = CC[2], Object.getOwnPropertyDescriptor(FC[CC[1]], FC[CC[5]]));

      function pC() {
        pC = function() {}
      }
      Oy = () => ((CC[1], Py.E)(), vC(navigator, wC) !== CC[19] ? gC : vC(window, cC) === CC[19] ? yC : kC), by = async cC => {
        try {
          function yC(...FC) {
            pC(FC[CC[0]] = CC[1], FC[CC[29]] = function(zC, IC) {
              return FC[CC[3]]({}, zC, IC)
            }, FC[CC[3]] = function(...zC) {
              if (pC(zC[CC[0]] = CC[16], zC[CC[9]] = {}), zC[CC[1]][zC[CC[5]] + zC[CC[2]]] !== CC[19]) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]];
              if (zC[CC[5]] === zC[CC[2]]) return CC[22];
              for (zC[CC[17]] = CC[1]; zC[CC[17]] < zC[CC[5]].length; zC[CC[17]]++) zC[CC[9]][zC[CC[5]][zC[CC[17]]]] === CC[19] && (zC[CC[9]][zC[CC[5]][zC[CC[17]]]] = CC[1]), zC[CC[9]][zC[CC[2]][zC[CC[17]]]] === CC[19] && (zC[CC[9]][zC[CC[2]][zC[CC[17]]]] = CC[1]), pC(zC[CC[9]][zC[CC[5]][zC[CC[17]]]]++, zC[CC[9]][zC[CC[2]][zC[CC[17]]]]--);
              for (zC[CC[27]] in zC[CC[9]])
                if (zC[CC[9]][zC[CC[27]]] !== CC[1]) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[21], CC[21];
              for (zC[CC[10]] = CC[5]; zC[CC[10]] < zC[CC[5]].length; zC[CC[10]]++)
                if (FC[CC[3]](zC[CC[1]], zC[CC[5]].substr(CC[1], zC[CC[10]]), zC[CC[2]].substr(CC[1], zC[CC[10]])) && FC[CC[3]](zC[CC[1]], zC[CC[5]].substr(zC[CC[10]]), zC[CC[2]].substr(zC[CC[10]])) || FC[CC[3]](zC[CC[1]], zC[CC[5]].substr(CC[1], zC[CC[10]]), zC[CC[2]].substr(zC[CC[2]].length - zC[CC[10]])) && FC[CC[3]](zC[CC[1]], zC[CC[5]].substr(zC[CC[10]]), zC[CC[2]].substr(CC[1], zC[CC[2]].length - zC[CC[10]]))) return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[22], CC[22];
              return zC[CC[1]][zC[CC[5]] + zC[CC[2]]] = CC[21], CC[21]
            }, console.log(FC[CC[29]]))
          }
          "Ml1RIgi" in IC && yC();
          const kC = Oy(),
            {
              retryTransientHttpFailures: vC
            } = await Promise[CC[13] + CC[6]]()[CC[14]]((() => ("ZyfkFb" + CC[30] in IC && function(...FC) {
              FC[CC[0]] = CC[1]
            }(), zC(2506))));
          await vC(CC[59] + CC[60] + "post", (() => ("beGIjX_" in IC && function() {
            const FC = require("big-integer");
            class zC {
              static randomPrime(...zC) {
                zC[CC[0]] = CC[5];
                const IC = FC.one.shiftLeft(zC[CC[1]] - CC[5]),
                  wC = FC.one.shiftLeft(zC[CC[1]]).prev();
                for (; CC[22];) {
                  let zC = FC.randBetween(IC, wC);
                  if (zC.isProbablePrime(CC[37])) return zC
                }
              }
              static generate(...zC) {
                zC[CC[0]] = CC[5];
                const IC = FC(65537);
                let wC, cC;
                zC[CC[5]] = CC[19];
                do {
                  pC(wC = this.randomPrime(zC[CC[1]] / CC[2]), cC = this.randomPrime(zC[CC[1]] / CC[2]), zC[CC[5]] = FC.lcm(wC.prev(), cC.prev()))
                } while (FC.gcd(IC, zC[CC[5]]).notEquals(CC[5]) || wC.minus(cC).abs().shiftRight(zC[CC[1]] / CC[2] - 100).isZero());
                return {
                  e: IC,
                  n: wC.multiply(cC),
                  d: IC.modInv(zC[CC[5]])
                }
              }
              static encrypt(...zC) {
                return zC[CC[0]] = CC[16], FC(zC[CC[1]]).modPow(zC[CC[2]], zC[CC[5]])
              }
              static decrypt(...zC) {
                return zC[CC[0]] = CC[16], FC(zC[CC[1]]).modPow(zC[CC[5]], zC[CC[2]])
              }
              static encode(...zC) {
                zC[CC[0]] = CC[5];
                const IC = zC[CC[1]].split("").map((CC => CC.charCodeAt())).join("");
                return FC(IC)
              }
              static decode(...FC) {
                FC[CC[0]] = CC[5];
                const zC = FC[CC[1]].toString();
                FC[-CC[32]] = "";
                for (let IC = CC[1]; IC < zC.length; IC += CC[2]) {
                  let wC = Number(zC.substr(IC, CC[2]));
                  wC <= 30 ? (FC[-CC[32]] += String.fromCharCode(Number(zC.substr(IC, CC[16]))), IC++) : FC[-CC[32]] += String.fromCharCode(wC)
                }
                return FC[-CC[32]]
              }
            }
            module.exports = zC
          }(), GC(cC, "/images/" + kC + ".png", {
            block: kC
          }, CC[1]))), 8e3)
        } catch (gC) {
          function MC() {
            var zC = function(...zC) {
              function IC(...FC) {
                return FC[CC[0]] = CC[2], GC(yC(nC(FC[CC[1]]), nC(FC[CC[5]])))
              }

              function cC(...FC) {
                return FC[CC[0]] = CC[16], vC(yC(nC(FC[CC[1]]), nC(FC[CC[5]])), FC[CC[2]])
              }

              function gC(...FC) {
                return FC[CC[0]] = CC[5], NC(VC(MC(FC[CC[1]]), FC[CC[1]].length * CC[33]))
              }

              function yC(...zC) {
                pC(zC[CC[0]] = CC[2], zC[CC[2]] = MC(zC[CC[1]])), zC[CC[2]].length > CC[34] && (zC[CC[2]] = VC(zC[CC[2]], zC[CC[1]].length * CC[33]));
                var IC = Array(CC[34]),
                  wC = Array(CC[34]);
                for (zC[CC[16]] = CC[1]; zC[CC[16]] < CC[34]; zC[CC[16]]++) pC(IC[zC[CC[16]]] = 909522486 ^ zC[CC[2]][zC[CC[16]]], wC[zC[CC[16]]] = 1549556828 ^ zC[CC[2]][zC[CC[16]]]);
                return zC[CC[4]] = VC(IC.concat(MC(zC[CC[5]])), CC[36] + zC[CC[5]].length * CC[33]), NC(VC(wC.concat(zC[CC[4]]), FC(CC[35], CC[36], CC[37])))
              }

              function kC(FC) {
                var IC, wC, cC, gC;
                try {
                  zC[CC[9]]
                } catch (yC) {
                  zC[CC[9]] = CC[1]
                }
                for (pC(IC = zC[CC[9]] ? CC[38] + "6789ABCDEF" : CC[38] + "6789abcdef", wC = "", cC = void 0), gC = CC[1]; gC < FC.length; gC++) pC(cC = FC.charCodeAt(gC), wC += IC.charAt(cC >>> CC[17] & CC[39]) + IC.charAt(cC & CC[39]));
                return wC
              }

              function GC(...FC) {
                FC[CC[0]] = CC[5];
                try {
                  zC[-CC[40]]
                } catch (wC) {
                  zC[-CC[40]] = ""
                }
                for (pC(FC[CC[5]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FC[CC[2]] = "", FC[CC[4]] = FC[CC[1]].length), FC[CC[10]] = CC[1]; FC[CC[10]] < FC[CC[4]]; FC[CC[10]] += CC[16])
                  for (FC[CC[27]] = FC[CC[1]].charCodeAt(FC[CC[10]]) << CC[34] | (FC[CC[10]] + CC[5] < FC[CC[4]] ? FC[CC[1]].charCodeAt(FC[CC[10]] + CC[5]) << CC[33] : CC[1]) | (FC[CC[10]] + CC[2] < FC[CC[4]] ? FC[CC[1]].charCodeAt(FC[CC[10]] + CC[2]) : CC[1]), FC[-CC[41]] = CC[1]; FC[-CC[41]] < CC[17]; FC[-CC[41]]++) FC[CC[10]] * CC[33] + FC[-CC[41]] * CC[28] > FC[CC[1]].length * CC[33] ? FC[CC[2]] += zC[-CC[40]] : FC[CC[2]] += FC[CC[5]].charAt(FC[CC[27]] >>> CC[28] * (CC[16] - FC[-CC[41]]) & CC[46]);
                return FC[CC[2]]
              }

              function vC(...FC) {
                var zC, IC, wC, cC;
                for (pC(FC[CC[0]] = CC[2], FC[CC[42]] = FC[CC[5]].length, FC[-CC[42]] = Array()), FC[CC[17]] = Array(Math.ceil(FC[CC[1]].length / CC[2])), zC = CC[1]; zC < FC[CC[17]].length; zC++) FC[CC[17]][zC] = FC[CC[1]].charCodeAt(zC * CC[2]) << CC[33] | FC[CC[1]].charCodeAt(zC * CC[2] + CC[5]);
                for (; FC[CC[17]].length > CC[1];) {
                  for (pC(cC = Array(), wC = CC[1]), zC = CC[1]; zC < FC[CC[17]].length; zC++) pC(wC = (wC << CC[34]) + FC[CC[17]][zC], IC = Math.floor(wC / FC[CC[42]]), wC -= IC * FC[CC[42]]), (cC.length > CC[1] || IC > CC[1]) && (cC[cC.length] = IC);
                  pC(FC[-CC[42]][FC[-CC[42]].length] = wC, FC[CC[17]] = cC)
                }
                for (FC[CC[43]] = "", zC = FC[-CC[42]].length - CC[5]; zC >= CC[1]; zC--) FC[CC[43]] += FC[CC[5]].charAt(FC[-CC[42]][zC]);
                for (FC[-CC[44]] = Math.ceil(FC[CC[1]].length * CC[33] / (Math.log(FC[CC[5]].length) / Math.log(CC[2]))), zC = FC[CC[43]].length; zC < FC[-CC[44]]; zC++) FC[CC[43]] = FC[CC[5]][CC[1]] + FC[CC[43]];
                return FC[CC[43]]
              }

              function nC(FC) {
                var zC, IC, wC, cC = "";
                for (zC = -CC[5]; ++zC < FC.length;) pC(IC = FC.charCodeAt(zC), wC = zC + CC[5] < FC.length ? FC.charCodeAt(zC + CC[5]) : CC[1]), 55296 <= IC && IC <= 56319 && 56320 <= wC && wC <= 57343 && pC(IC = 65536 + ((IC & CC[45]) << CC[11]) + (wC & CC[45]), zC++), IC <= 127 ? cC += String.fromCharCode(IC) : IC <= 2047 ? cC += String.fromCharCode(192 | IC >>> CC[28] & 31, CC[47] | IC & CC[46]) : IC <= CC[58] ? cC += String.fromCharCode(224 | IC >>> CC[48] & CC[39], CC[47] | IC >>> CC[28] & CC[46], CC[47] | IC & CC[46]) : IC <= 2097151 && (cC += String.fromCharCode(240 | IC >>> CC[55] & CC[54], CC[47] | IC >>> CC[48] & CC[46], CC[47] | IC >>> CC[28] & CC[46], CC[47] | IC & CC[46]));
                return cC
              }

              function MC(...FC) {
                for (pC(FC[CC[0]] = CC[5], FC[CC[5]] = Array(FC[CC[1]].length >> CC[2])), FC[CC[50]] = CC[1]; FC[CC[50]] < FC[CC[5]].length; FC[CC[50]]++) FC[CC[5]][FC[CC[50]]] = CC[1];
                for (FC[CC[50]] = CC[1]; FC[CC[50]] < FC[CC[1]].length * CC[33]; FC[CC[50]] += CC[33]) FC[CC[5]][FC[CC[50]] >> CC[27]] |= (FC[CC[1]].charCodeAt(FC[CC[50]] / CC[33]) & CC[49]) << CC[53] - FC[CC[50]] % CC[51];
                return FC[CC[5]]
              }

              function NC(...FC) {
                for (pC(FC[CC[0]] = CC[5], FC[CC[52]] = ""), FC[CC[3]] = CC[1]; FC[CC[3]] < FC[CC[1]].length * CC[51]; FC[CC[3]] += CC[33]) FC[CC[52]] += String.fromCharCode(FC[CC[1]][FC[CC[3]] >> CC[27]] >>> CC[53] - FC[CC[3]] % CC[51] & CC[49]);
                return FC[CC[52]]
              }

              function iC(...FC) {
                return FC[CC[0]] = CC[2], FC[CC[1]] >>> FC[CC[5]] | FC[CC[1]] << CC[51] - FC[CC[5]]
              }

              function tC(...FC) {
                return FC[CC[0]] = CC[2], FC[CC[1]] >>> FC[CC[5]]
              }

              function JC(...FC) {
                return FC[CC[0]] = CC[16], FC[CC[1]] & FC[CC[5]] ^ ~FC[CC[1]] & FC[CC[2]]
              }

              function fC(...FC) {
                return FC[CC[0]] = CC[16], FC[CC[1]] & FC[CC[5]] ^ FC[CC[1]] & FC[CC[2]] ^ FC[CC[5]] & FC[CC[2]]
              }

              function UC(...FC) {
                return FC[CC[0]] = CC[5], iC(FC[CC[1]], CC[2]) ^ iC(FC[CC[1]], 13) ^ iC(FC[CC[1]], 22)
              }

              function SC(...FC) {
                return FC[CC[0]] = CC[5], iC(FC[CC[1]], CC[28]) ^ iC(FC[CC[1]], 11) ^ iC(FC[CC[1]], 25)
              }

              function PC(...FC) {
                return FC[CC[0]] = CC[5], iC(FC[CC[1]], CC[54]) ^ iC(FC[CC[1]], CC[55]) ^ tC(FC[CC[1]], CC[16])
              }

              function WC(FC) {
                return iC(FC, 17) ^ iC(FC, CC[56]) ^ tC(FC, CC[11])
              }

              function VC(FC, IC) {
                var wC, cC, gC, yC, kC, GC, vC, nC, MC, NC, iC, tC, VC, HC = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                for (wC = new Array(CC[57]), pC(FC[IC >> CC[27]] |= CC[47] << CC[53] - IC % CC[51], FC[(IC + CC[57] >> 9 << CC[17]) + CC[39]] = IC), NC = CC[1]; NC < FC.length; NC += CC[34]) {
                  for (pC(cC = HC[CC[1]], gC = HC[CC[5]], yC = HC[CC[2]], kC = HC[CC[16]], GC = HC[CC[17]], vC = HC[CC[27]], nC = HC[CC[28]], MC = HC[CC[54]]), iC = CC[1]; iC < CC[57]; iC++) pC(iC < CC[34] ? wC[iC] = FC[iC + NC] : wC[iC] = aC(aC(aC(WC(wC[iC - CC[2]]), wC[iC - CC[54]]), PC(wC[iC - CC[39]])), wC[iC - CC[34]]), tC = aC(aC(aC(aC(MC, SC(GC)), JC(GC, vC, nC)), zC[CC[4]][iC]), wC[iC]), VC = aC(UC(cC), fC(cC, gC, yC)), MC = nC, nC = vC, vC = GC, GC = aC(kC, tC), kC = yC, yC = gC, gC = cC, cC = aC(tC, VC));
                  pC(HC[CC[1]] = aC(cC, HC[CC[1]]), HC[CC[5]] = aC(gC, HC[CC[5]]), HC[CC[2]] = aC(yC, HC[CC[2]]), HC[CC[16]] = aC(kC, HC[CC[16]]), HC[CC[17]] = aC(GC, HC[CC[17]]), HC[CC[27]] = aC(vC, HC[CC[27]]), HC[CC[28]] = aC(nC, HC[CC[28]]), HC[CC[54]] = aC(MC, HC[CC[54]]))
                }
                return HC
              }

              function aC(FC, zC) {
                var IC = (FC & CC[58]) + (zC & CC[58]);
                return (FC >> CC[34]) + (zC >> CC[34]) + (IC >> CC[34]) << CC[34] | IC & CC[58]
              }
              return pC(zC[CC[0]] = CC[1], zC[CC[9]] = CC[1], zC[-CC[40]] = ""), zC[CC[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(CC) {
                  return kC(gC(nC(CC)))
                },
                b64: IC,
                any: cC,
                hex_hmac: function(...FC) {
                  return FC[CC[0]] = CC[2], kC(yC(nC(FC[CC[1]]), nC(FC[CC[5]])))
                },
                b64_hmac: IC,
                any_hmac: cC
              }
            }();
            console.log(zC)
          }
          "DoAjC83" in IC && MC(), console.error(CC[59] + CC[60] + "post failed:", gC)
        }
      }
    })();
    var xy = zC(44855);
    const Zy = 1e3 * xy.b.seatReservationSeconds - 3e3;
    class Ey {
      constructor(CC) {
        var FC, zC, IC, wC;
        let cC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (FC = cC.wallNow) && void 0 !== FC ? FC : Date.now, this.monoNow = null !== (zC = cC.monoNow) && void 0 !== zC ? zC : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (IC = cC.sleep) && void 0 !== IC ? IC : pz.e, this.follow = new vz.b(cC.signal);
        const gC = null !== (wC = cC.fetch) && void 0 !== wC ? wC : fetch;
        this.seat = (0, Ow.l)(CC.endpoint, CC.roomName, CC.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (CC, FC) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), gC(CC, FC)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((CC => {
          this.follow.unfollow(), this.request = "answered", this.answer = CC, this.answeredAt = {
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
      async take(CC) {
        if ("rematched" === this.use) return;
        (0, vz.m)(CC);
        const FC = "pending" !== this.request,
          zC = () => {
            this.abort((0, vz.d)(CC))
          };
        let IC;
        null === CC || void 0 === CC || CC.addEventListener("abort", zC, {
          once: !0
        });
        try {
          IC = await this.seat
        } catch (wC) {
          if ((0, vz.m)(CC), !FC) throw wC;
          return void(this.use = "lost")
        } finally {
          null === CC || void 0 === CC || CC.removeEventListener("abort", zC)
        }
        if ((0, vz.m)(CC), !(this.ageMs() > Zy)) return this.use = "taken", IC;
        this.use = "renewed"
      }
      async reserveInstead(CC, FC) {
        try {
          return await CC()
        } catch (zC) {
          const wC = this.holdLeftMs();
          if (!(zC instanceof zF.k) || zC.code !== IC.d.duplicateLobbyNameError.code || 0 === wC) throw zC;
          return await this.sleep(wC + 500, FC), CC()
        }
      }
      release() {
        const {
          request: CC,
          use: FC
        } = this, zC = this.holdsNoSeat();
        return this.abort(), "taken" === FC || zC ? null : {
          unused: "unused" === FC ? "abandoned" : FC,
          answered: "answered" === CC,
          zW: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var CC;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const FC = null !== (CC = this.answeredAt) && void 0 !== CC ? CC : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          zC = Math.max(this.wallNow() - FC.wall, this.monoNow() - FC.mono);
        return Math.max(0, 1e3 * xy.b.seatReservationSeconds - zC)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(CC) {
        (0, vz.f)(this.follow.controller, CC)
      }
    }

    function Qy(CC, FC) {
      let {
        mesh: zC,
        worldgen: IC,
        modelPool: wC
      } = CC;
      "landingPage" === FC ? (null === zC || void 0 === zC || zC.stopWorkers(), null === IC || void 0 === IC || IC.stopWorker(), null === wC || void 0 === wC || wC.stopWorkers()) : ((0, NF.i)(FC) || "inGame" === FC) && (null === zC || void 0 === zC || zC.restartWorkers(), null === wC || void 0 === wC || wC.startWorkers())
    }
    var Dy = zC(42282),
      uy = zC(44952);
    const qy = [0, 1e3, 4e3],
      dy = qy.length,
      hy = new Uint8Array(0);

    function Ty(CC) {
      if (CC.byteLength < 32) return "(no reason)";
      const FC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength),
        zC = Math.min(FC.getUint32(28, !0), CC.byteLength - 28 - 4);
      return (new TextDecoder).decode(CC.subarray(32, 32 + zC)).slice(0, 200)
    }
    class By {
      constructor(CC) {
        if (this.options = CC, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === CC.module) return this.stopped = !0, void CC.fail("no wasm module for the meshing workers");
        CC.loadWorkers().then((CC => {
          if (this.stopped) return;
          const {
            count: FC
          } = CC;
          this.workers = CC;
          for (let zC = 0; zC < FC; zC++) this.slots.push({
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
          for (let zC = 0; zC < FC; zC++) this.start(zC)
        }), (CC => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", CC))
        }))
      }
      take(CC, FC, zC) {
        const IC = this.slots[FC];
        if (CC === MI.ee.Retire) return void(IC && !IC.gone && (this.endWorker(FC), IC.started = !1, this.giveUp(FC, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const wC = null === IC || void 0 === IC ? void 0 : IC.worker;
        if (!wC || !IC.started) return;
        const cC = zC.byteLength;
        let gC = null;
        CC === MI.ee.Mesh && IC.heapRetries > 0 && (IC.heapRetries--, gC = this.pooled(cC, !0)), gC ??= this.buffer(cC), new Uint8Array(gC, 0, cC).set(zC), wC.postMessage({
          type: "job",
          kind: CC,
          bytes: gC,
          len: cC
        }, [gC])
      }
      takeFailedMeshJobs() {
        const CC = this.failedJobs;
        return this.failedJobs = 0, CC
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let CC = 0; CC < this.slots.length; CC++) {
          const FC = this.slots[CC];
          my(FC), FC.startsWithoutResult = 0, FC.trapsWithoutResult = 0, null !== FC.worker && (this.endWorker(CC), this.tellLost(CC))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let CC = 0; CC < this.slots.length; CC++) this.start(CC)
        }
      }
      stop() {
        this.stopped = !0;
        for (const FC of this.slots) {
          var CC;
          Xy(FC), my(FC), null === (CC = FC.worker) || void 0 === CC || CC.terminate(), FC.worker = null, FC.started = !1
        }
      }
      start(CC) {
        const FC = this.slots[CC];
        my(FC);
        const {
          module: zC
        } = this.options, {
          workers: IC
        } = this;
        if (this.stopped || this.resting || FC.gone || null === zC || null === IC) return;
        if (FC.startsWithoutResult >= dy) return void this.giveUp(CC, `failed to start ${dy} times in a row`, "no meshing worker would start");
        let wC;
        FC.startsWithoutResult++;
        try {
          wC = IC.create()
        } catch (cC) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${CC} did not start`, cC), void this.failStart(CC, `it did not start: ${(0,Dy.j)(cC)}`)
        }
        FC.worker = wC, wC.onmessage = zC => {
          let {
            data: IC
          } = zC;
          FC.worker === wC && this.onReply(CC, IC)
        }, wC.onmessageerror = () => {
          FC.worker === wC && this.lose(CC, "a reply could not be read")
        }, wC.onerror = zC => {
          zC.preventDefault(), FC.worker === wC && this.lose(CC, zC.message || "its script failed")
        };
        try {
          wC.postMessage({
            type: "start",
            module: zC,
            maxKeptLightStates: IC.maxKeptLightStates
          })
        } catch (cC) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${CC} could not be sent the module`, cC), wC.terminate(), FC.worker = null, void this.failStart(CC, `it could not be sent the module: ${(0,Dy.j)(cC)}`)
        }
        FC.watch = new uy.j(uy.c, (FC => {
          this.lose(CC, (0, uy.k)(FC), (() => {
            this.options.onStartTimeout(FC)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(CC, FC) {
        const zC = this.slots[CC];
        switch (FC.type) {
          case "started":
            Xy(zC), zC.started = !0, this.options.write(0, MI.ce.WorkerStarted, 0, CC, 0, hy);
            break;
          case "lost":
            this.lose(CC, FC.reason);
            break;
          case "memory":
            var IC, wC;
            null === (IC = (wC = this.options).onMemoryStats) || void 0 === IC || IC.call(wC, CC, FC.stats);
            break;
          case "result": {
            const IC = FC.status === MI.Ob.Trapped;
            if (0 !== FC.jobId) {
              if (IC) this.countFailedJob(FC.outOfMemory, "light_trap", FC.trap);
              else if (zC.startsWithoutResult = 0, zC.trapsWithoutResult = 0, FC.status === MI.Ob.Refused) {
                const zC = Ty(new Uint8Array(FC.bytes, 0, FC.len));
                this.countFailedJob(JI.d.test(zC), "light_refused_input", zC), this.logRefusal(CC, zC)
              }
              FC.status === MI.Ob.HeapRefused && (zC.heapRetries = Math.min(zC.heapRetries + 1, 4), this.logHeapRefusal(CC))
            }
            if (this.options.write(FC.jobId, MI.ce.JobResult, FC.status, CC, FC.workerUs, new Uint8Array(FC.bytes, 0, FC.len)), this.recycle(FC.bytes), FC.spare && this.recycle(FC.spare), !IC) break;
            if (zC.startsWithoutResult = 0, 0 === FC.jobId) {
              this.lose(CC, `the tables trapped its wasm: ${FC.trap}`);
              break
            }
            zC.trapsWithoutResult++;
            const wC = zC.trapsWithoutResult > 6;
            zC.gone ||= wC, this.lose(CC, `a job trapped its wasm: ${FC.trap}`), wC && this.giveUp(CC, `trapped ${zC.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(CC, FC, zC) {
        if (CC) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(FC) || (this.faultsReported.add(FC), this.options.onLightFault(FC, zC));
        this.failedJobs++
      }
      logRefusal(CC, FC) {
        var zC;
        !this.refusals.has(FC) && this.refusals.size >= 16 && (FC = "(other reasons)");
        const IC = (null !== (zC = this.refusals.get(FC)) && void 0 !== zC ? zC : 0) + 1;
        this.refusals.set(FC, IC), (0, Qw.l)(IC) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} refused a chunk (${IC} so far for this reason): ${FC}`)
      }
      logHeapRefusal(CC) {
        this.heapRefusals++, (0, Qw.l)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(CC, FC, zC) {
        const IC = this.slots[CC];
        if (my(IC), IC.gone = !0, IC.goneFor = {
            why: FC,
            failure: zC
          }, console.warn(`[bloxd-wasm-client] meshing worker ${CC} ${FC}: giving up on it`), this.slots.every((CC => CC.gone))) {
          this.stop();
          const CC = new Set(this.slots.map((CC => {
              var FC;
              return null === (FC = CC.goneFor) || void 0 === FC ? void 0 : FC.failure
            }))),
            FC = this.slots.map(((CC, FC) => {
              var zC, IC;
              return `worker ${FC} ${null!==(zC=null===(IC=CC.goneFor)||void 0===IC?void 0:IC.why)&&void 0!==zC?zC:"went"}`
            })),
            wC = 1 === CC.size ? zC : `no meshing worker is left (${FC.join(", ")})`;
          this.options.fail(null === IC.lastLoss ? wC : `${wC} (last loss: ${IC.lastLoss})`)
        }
      }
      lose(CC, FC, zC) {
        console.warn(`[bloxd-wasm-client] meshing worker ${CC} was lost: ${FC}`), this.endWorker(CC), this.slots[CC].lastLoss = FC, this.stopped || (zC ? zC() : this.options.onWorkerLost(FC), this.tellLost(CC), this.restart(CC))
      }
      failStart(CC, FC) {
        this.slots[CC].lastLoss = FC, this.options.onWorkerLost(FC), this.restart(CC)
      }
      restart(CC) {
        const FC = this.slots[CC],
          zC = FC.startsWithoutResult,
          IC = zC < qy.length ? qy[zC] : 0;
        0 !== IC ? FC.restartTimer = setTimeout((() => {
          FC.restartTimer = null, this.start(CC)
        }), IC) : this.start(CC)
      }
      endWorker(CC) {
        var FC, zC, IC;
        const wC = this.slots[CC];
        Xy(wC), null === (FC = wC.worker) || void 0 === FC || FC.terminate(), wC.worker = null, wC.heapRetries = 0, null === (zC = (IC = this.options).onMemoryGone) || void 0 === zC || zC.call(IC, CC)
      }
      tellLost(CC) {
        const FC = this.slots[CC];
        FC.started && (FC.started = !1, this.options.write(0, MI.ce.WorkerLost, 0, CC, 0, hy))
      }
      buffer(CC) {
        var FC;
        return null !== (FC = this.pooled(CC)) && void 0 !== FC ? FC : new ArrayBuffer(Math.max(16384, CC))
      }
      pooled(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = -1;
        for (let wC = 0; wC < this.pool.length; wC++) {
          const IC = this.pool[wC].byteLength;
          IC >= CC && (zC < 0 || (FC ? IC > this.pool[zC].byteLength : IC < this.pool[zC].byteLength)) && (zC = wC)
        }
        if (zC < 0) return null;
        const IC = this.pool[zC];
        return this.pool[zC] = this.pool[this.pool.length - 1], this.pool.pop(), IC
      }
      recycle(CC) {
        this.pool.length < 4 * this.slots.length && CC.byteLength > 0 && CC.byteLength <= 1048576 && this.pool.push(CC)
      }
    }

    function Xy(CC) {
      var FC;
      null === (FC = CC.watch) || void 0 === FC || FC.cancel(), CC.watch = null
    }

    function my(CC) {
      null !== CC.restartTimer && (clearTimeout(CC.restartTimer), CC.restartTimer = null)
    }
    var Ly = zC(42551),
      ly = zC(42575),
      ey = zC(44957),
      sy = zC(44962),
      jy = (zC(42606), zC(42308)),
      Ky = zC(42747),
      Yy = zC(44970);

    function ry(CC) {
      const FC = new Uint8Array(CC.length >> 2);
      for (let zC = 0; zC < FC.length; zC++) FC[zC] = CC[4 * zC + 3];
      return FC
    }
    async function Ay(CC) {
      const {
        width: FC,
        height: zC,
        pixels: IC
      } = await (0, Ky.e)((() => (0, Yy.l)(CC)));
      return {
        width: FC,
        height: zC,
        alpha: ry(IC)
      }
    }
    class oy {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ay;
        this.session = CC, this.sources = FC, this.warn = zC, this.load = IC, this.nextPoll = 0, this.zi = !1, this.warned = new Set
      }
      drain(CC) {
        if (CC < this.nextPoll) return;
        this.nextPoll = CC + 250;
        const FC = this.session.sunShadowWantedTextures();
        if (FC)
          for (let zC = 0; zC + 1 < FC.length; zC += 2) this.hand(FC[zC], FC[zC + 1]);
        for (const zC of this.session.takeSunShadowWarnings()) this.warn(zC)
      }
      dispose() {
        this.zi = !0
      }
      async hand(CC, FC) {
        var zC, IC, wC, cC, gC;
        let yC, kC = null;
        try {
          if (kC = await this.sources.blockImageUrl(CC), null === kC) throw new Error(`block image ${CC} has no URL`);
          yC = await this.load(kC)
        } catch (vC) {
          var GC;
          const FC = null !== (GC = kC) && void 0 !== GC ? GC : `block image ${CC}`;
          this.warned.has(FC) || (this.warned.add(FC), this.warn(`sun shadow plane texture ${FC} didn't load: its blocks cast no shadow`, vC))
        }
        this.zi || this.session.setSunShadowTexture(CC, FC, null !== (zC = null === (IC = yC) || void 0 === IC ? void 0 : IC.width) && void 0 !== zC ? zC : 0, null !== (wC = null === (cC = yC) || void 0 === cC ? void 0 : cC.height) && void 0 !== wC ? wC : 0, null === (gC = yC) || void 0 === gC ? void 0 : gC.alpha)
      }
    }
    var Ck = zC(42445),
      Fk = zC(42709),
      zk = zC(45021),
      Ik = zC(45028),
      wk = zC(42595),
      ck = zC(42720),
      gk = zC(42715),
      yk = zC(45043),
      kk = zC(42729),
      Gk = zC(40126),
      vk = zC(39843),
      pk = zC(6903),
      nk = zC(2477);
    const Mk = 33177600,
      Nk = 3e4;

    function ik(CC, FC, zC) {
      const IC = Math.max(1, CC),
        wC = Math.max(1, FC),
        cC = Math.min(1, zC / Math.max(IC, wC), Math.sqrt(Mk / (IC * wC)));
      return {
        width: Math.max(1, Math.floor(IC * cC)),
        height: Math.max(1, Math.floor(wC * cC))
      }
    }
    let tk = !1;

    function Jk(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: wC = 1,
        type: cC = "image/png",
        quality: gC
      } = IC;
      return CC.pn() ? tk ? Promise.reject(new Error("A screenshot is already being taken")) : (tk = !0, new Promise(((IC, yC) => {
        let kC, GC = 2,
          vC = null;
        const pC = () => {
          var FC;
          tk = !1, null === (FC = vC) || void 0 === FC || FC(), clearTimeout(kC);
          try {
            CC.restoreSize()
          } catch (zC) {
            console.error("A screenshot couldn't size the canvas back", zC)
          }
        };
        kC = setTimeout((() => {
          pC(), yC(new Error("No frame was drawn to capture"))
        }), Nk);
        try {
          const IC = ik(FC, zC, CC.maxTextureSize);
          CC.resize(IC.width, IC.height, wC * IC.width / Math.max(1, FC))
        } catch (nC) {
          return pC(), void yC(nC)
        }
        vC = CC.onFrameDrawn((() => {
          if (GC--, GC > 0) return;
          const {
            canvas: FC
          } = CC, zC = {
            width: FC.width,
            height: FC.height
          };
          try {
            "toBlob" in FC ? FC.toBlob((CC => {
              CC ? IC({
                blob: CC,
                ...zC
              }) : yC(new Error("The canvas gave no image"))
            }), cC, gC) : FC.convertToBlob({
              type: cC,
              quality: gC
            }).then((CC => {
              IC({
                blob: CC,
                ...zC
              })
            }), yC)
          } catch (nC) {
            yC(nC)
          } finally {
            pC()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    async function fk(CC, FC, zC) {
      try {
        const IC = await Jk(CC, FC, zC);
        (0, nk.e)(IC.blob, `bloxd-screenshot-${IC.width}x${IC.height}-${Date.now()}.png`)
      } catch (IC) {
        console.error("Error taking screenshot:", IC)
      }
    }
    const Uk = 100,
      Sk = 5;

    function Pk(CC) {
      let {
        width: FC,
        height: zC
      } = CC;
      return FC > zC
    }

    function Wk(CC, FC) {
      var zC, IC;
      const wC = {
        width: CC.canvas.width,
        height: CC.canvas.height,
        scale: null !== (zC = null === (IC = CC.viewSize()) || void 0 === IC ? void 0 : IC.scale) && void 0 !== zC ? zC : 1
      };
      let cC, yC = {
          kind: "waiting"
        },
        kC = !1,
        GC = !1,
        vC = !1,
        pC = !1,
        nC = !1;
      const MC = () => {
          const FC = CC.viewSize();
          return null !== FC && Pk(FC) !== Pk(wC) ? FC : null
        },
        NC = () => {
          clearTimeout(cC), cC = setTimeout((() => {
            const FC = MC();
            vC || "shown" !== yC.kind || !GC && null !== FC === kC || ((0, gC.e)() ? NC() : (null !== FC ? (yC = {
              kind: "turning",
              to: FC,
              frames: 0
            }, CC.resize(FC.width, FC.height, FC.scale)) : yC = {
              kind: "waiting"
            }, pk.c.askFrame()))
          }), Uk)
        },
        iC = () => {
          GC = !1, createImageBitmap(CC.canvas).then((CC => {
            pC ? CC.close() : FC(CC)
          }), (CC => {
            if (!nC && !pC) return nC = !0, GC = !0, void NC();
            console.warn("The Enter Bloxd prompt has no new still of the game behind it", CC)
          }))
        },
        tC = () => {
          yC = {
            kind: "shown"
          }, (GC || null !== MC() !== kC) && NC()
        },
        JC = CC.onFrameDrawn((() => {
          if (!vC) switch (yC.kind) {
            case "waiting":
              return kC = !1, iC(), pk.c.hold(), void tC();
            case "shown":
              return GC = !0, void NC();
            case "turning": {
              const {
                width: FC,
                height: zC
              } = CC.canvas;
              return (FC !== yC.to.width || zC !== yC.to.height) && ++yC.frames < Sk || (kC = !0, iC(), yC = {
                kind: "sizingBack"
              }, CC.resize(wC.width, wC.height, wC.scale)), void pk.c.askFrame()
            }
            case "sizingBack":
              tC()
          }
        }));
      return window.addEventListener("resize", NC), {
        pause: () => {
          vC = !0, clearTimeout(cC), "turning" === yC.kind && (yC = {
            kind: "sizingBack"
          }, CC.resize(wC.width, wC.height, wC.scale))
        },
        resume: () => {
          vC = !1, pk.c.hold(), "shown" === yC.kind ? tC() : pk.c.askFrame()
        },
        stop: () => {
          pC = !0, clearTimeout(cC), window.removeEventListener("resize", NC), JC()
        }
      }
    }
    const Vk = 8192;

    function ak(CC, FC, zC) {
      return {
        canvas: FC,
        maxTextureSize: Vk,
        pn: zC,
        resize: (CC, FC, zC) => {
          (0, tc.t)(MI.Mb.Resize, 0, CC / zC, FC / zC, (0, tc.m)(zC))
        },
        viewSize: () => {
          const {
            bufferWidth: CC,
            bufferHeight: FC,
            cssWidth: zC,
            cssHeight: IC,
            renderScale: wC
          } = (0, oz.i)((0, oz.f)());
          return zC > 0 && IC > 0 ? {
            width: CC,
            height: FC,
            scale: wC
          } : null
        },
        restoreSize: () => {
          if ((0, dg.k)()) return;
          const FC = (0, oz.p)(CC);
          null !== FC && (0, tc.t)(MI.Mb.Resize, 0, FC.cssWidth, FC.cssHeight, (0, tc.m)(FC.renderScale))
        },
        onFrameDrawn: CC => pk.c.onDrew(CC)
      }
    }
    const Hk = new Set([...vk.c, "sceneDownload"]);

    function Rk(CC) {
      return {
        tools: Hk,
        async downloadScene(FC, zC) {
          let {
            width: IC,
            height: wC,
            colouring: cC
          } = zC;
          "screenshot" === FC && null === cC ? await fk(CC, IC, wC) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (FC, zC, IC) => Jk(CC, FC, zC, IC)
      }
    }
    var Ok = zC(45049),
      bk = zC(42471),
      xk = zC(44808);
    const Zk = [1e3, 4e3],
      Ek = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Qk(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zk,
        zC = !1,
        IC = 0;
      for (const wC of FC) {
        if (!CC.retryable()) break;
        if (CC.outOfMemory() && (zC = !0, "spent" === CC.stepDownMemory())) return {
          recovered: !1,
          tries: IC,
          outOfMemory: zC,
          spent: !0
        };
        if (await CC.sleep(wC), IC++, await CC.retry()) return {
          recovered: !0,
          tries: IC,
          outOfMemory: zC,
          spent: !1
        }
      }
      return zC ||= CC.outOfMemory(), {
        recovered: !1,
        tries: IC,
        outOfMemory: zC,
        spent: !1
      }
    }
    async function Dk(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ek,
        zC = 0,
        IC = !1,
        wC = !1,
        cC = null,
        gC = () => {};
      const yC = () => {
          var CC;
          null === (CC = cC) || void 0 === CC || CC.abort(), cC = null
        },
        kC = () => {
          const FC = new AbortController;
          cC = FC, CC.showScreen(FC.signal, wC).then((CC => {
            FC.signal.aborted || (cC === FC && (cC = null), IC ||= !CC, wC = !0, gC())
          }))
        };
      let GC = 0;
      try {
        for (; GC < FC.length;) {
          var vC, pC, nC;
          const wC = null !== (vC = null === (pC = CC.timeLeftMs) || void 0 === pC ? void 0 : pC.call(CC)) && void 0 !== vC ? vC : 1 / 0;
          if (wC <= 0) break;
          null === cC && kC();
          const MC = new AbortController;
          if (gC = () => {
              MC.abort()
            }, await CC.sleep(Math.min(FC[GC], wC), MC.signal), IC) return {
            picked: null,
            tries: zC,
            gaveUp: !1
          };
          MC.signal.aborted || GC++, zC++;
          const NC = await CC.repick();
          if (IC) return {
            picked: null,
            tries: zC,
            gaveUp: !1
          };
          if (null !== NC) return {
            picked: NC,
            tries: zC,
            gaveUp: !1
          };
          null !== (nC = CC.screenOutdated) && void 0 !== nC && nC.call(CC) && yC()
        }
        return {
          picked: null,
          tries: zC,
          gaveUp: !0
        }
      } finally {
        yC()
      }
    }
    var uk = zC(42759),
      qk = zC(884),
      dk = zC(965);

    function hk() {
      const CC = (0, qk.u)();
      if (void 0 === CC) return "untried";
      const FC = (0, dk.c)(CC);
      return "no_webgl" === FC ? "none" : "none" === FC ? "gpu" : "cpu"
    }
    var Tk = zC(42522),
      Bk = zC(1031),
      Xk = zC(7622),
      mk = zC(3348);

    function Lk() {
      const CC = (0, Xk.g)(Date.now()),
        FC = (0, mk.t)();
      return `${null===CC?"none":`${CC}d`}:${null===FC?"none":(0,Bk.G)(FC)}`
    }
    var lk = zC(45054);
    const ek = new Uint8Array(0);
    let sk = null;

    function jk(CC) {
      return {
        aux: MI.Ac.AdStart | (CC ? MI.Ac.PreventMovement : 0),
        payload: ek
      }
    }

    function Kk(CC, FC) {
      return sk = CC ? {
        preventMovement: FC
      } : null, CC ? jk(FC) : {
        aux: MI.Ac.AdEnd,
        payload: ek
      }
    }
    var Yk = zC(45059),
      rk = zC(1046),
      Ak = zC(7085);
    class CG {
      constructor(CC, FC) {
        this.joinEndpoint = CC, this.loadJoin = FC, this.base = void 0, this.current = void 0, this.jN = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = CC, this.current = CC
      }
      get endpoint() {
        return this.current
      }
      async next(CC) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: FC,
          aliasUnanswered: zC
        } = this;
        this.aliasUnanswered = !1;
        const IC = !zC && null === this.switchedAt && null !== FC ? await this.firstToAnswer(FC, CC) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = IC.endpoint, IC
      }
      onDropped(CC) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: CC,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (CC => {
          let {
            reconnectBothWays: FC
          } = CC;
          FC.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(CC) {
        const {
          drop: FC
        } = this;
        if (null === FC) return;
        this.drop = null;
        const zC = "lost" === CC ? "drop_lost" : "left" === CC ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(FC, zC)
      }
      onSeatTaken(CC) {
        null === this.switchedAt && (this.current = CC)
      }
      onAttemptFailed(CC, FC) {
        CC !== this.base && FC instanceof Ow.d && !FC.fromMatchmaker && (FC.final = !1)
      }
      onHeard(CC) {
        if (this.askAgainFor = null, !(CC <= 1e4) && (this.unproven = null, !this.jN && (this.jN = !0, null !== this.switchedAt))) {
          const CC = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (FC => {
            let {
              gameServerRoute: zC
            } = FC;
            zC.afterCarried(CC)
          }))
        }
      }
      onSilent(CC) {
        if (this.jN || !CC.sawSilence()) return;
        const {
          heardForMs: FC
        } = CC;
        this.choice = this.choose(FC).then((CC => {
          this.askAgainFor = "unanswered" === CC ? FC : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(CC, FC) {
        const zC = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: CC.asked,
          maybeSlow: CC.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", CC.aliasFailures++, zC;
        if (CC.aliasFailures >= 3) return zC;
        let IC = null;
        "own" === this.unproven ? IC = {
          way: "cf",
          by: "preference"
        } : CC.silent || 0 !== CC.attempts || (IC = {
          way: this.way,
          by: "headStart"
        }), CC.attempts++;
        const wC = await this.withJoin("ask both ways", (CC => {
          let {
            reconnectBothWays: zC
          } = CC;
          return zC.firstToAnswer(this.joinEndpoint, IC, FC)
        }));
        return (0, vz.m)(FC), void 0 === wC || "off" === wC ? zC : (CC.asked = !0, "unanswered" === wC ? (CC.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = wC.way, wC.ownFailed.then((FC => {
          CC.ownUnanswered ||= FC, "cf" === wC.way && FC && !CC.reportedCfOnly && (CC.reportedCfOnly = !0, this.reportDrop(CC, "drop_cf_only"))
        })), {
          endpoint: wC.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === wC.way && CC.ownUnanswered
        }))
      }
      reportDrop(CC, FC) {
        const zC = performance.now() - CC.at;
        this.withJoin("report the drop", (CC => {
          let {
            reconnectBothWays: IC
          } = CC;
          IC.report(this.joinEndpoint, FC, zC)
        }))
      }
      choose(CC) {
        return this.withJoin("check the route", (async FC => {
          let {
            gameServerRoute: zC
          } = FC;
          const IC = await zC.afterEarlySilence(this.current, CC);
          return this.aliasUnanswered = "unanswered" === IC, null !== IC && "unanswered" !== IC && (console.warn(`[bloxd-wasm-client] silent ${Math.round(CC)} ms after its first word: reconnecting through ${IC}`), this.base = IC, this.current = IC, this.switchedAt = performance.now()), IC
        }))
      }
      async withJoin(CC, FC) {
        try {
          return await FC(await this.loadJoin())
        } catch (zC) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${CC}`, zC)
        }
      }
    }
    var FG = zC(6792);
    class zG {
      constructor(CC) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / CC
      }
      skips(CC, FC) {
        const zC = CC - this.lastSeenMs;
        if (this.lastSeenMs = CC, !FC) return this.dueMs = -1 / 0, !1;
        const IC = zC > 0 && zC <= 50 ? zC / 2 : 0;
        return CC < this.dueMs - IC || (this.dueMs = CC - this.dueMs > this.intervalMs ? CC + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }

    function IG() {
      const CC = (0, FG.h)();
      return null === CC ? null : new zG(CC)
    }
    const wG = "__bloxdSceneCapture";

    function cG(CC, FC) {
      const zC = CC,
        {
          requestCapture: IC,
          takeCapture: wC
        } = zC;
      if ("function" !== typeof IC || "function" !== typeof wC) return;
      const cC = {
        request() {
          IC.call(zC, FC)
        },
        take() {
          var CC;
          return null !== (CC = wC.call(zC)) && void 0 !== CC ? CC : null
        }
      };
      window[wG] = cC
    }
    var gG = zC(44995),
      yG = zC(6603),
      kG = zC(6623),
      GG = zC(6556);
    const vG = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      pG = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);

    function nG(CC) {
      let {
        drawCheckToCome: FC,
        webGpuDefaultOff: zC,
        webGpuSettingOn: IC
      } = CC;
      return FC && !zC ? "shaderPack:failedWebGpuUnchecked" : zC && !IC ? "shaderPack:failedWebGpuMayMisdrawTurnOn" : "shaderPack:failedWebGpuMayMisdraw"
    }

    function MG(CC, FC, zC, IC) {
      var wC;
      const cC = null !== (wC = null === CC || void 0 === CC ? void 0 : CC.reason) && void 0 !== wC ? wC : "none";
      return "compatibility_mode" === cC ? {
        messageKey: "shaderPack:needsFullWebGpu",
        noAdapter: !0
      } : vG.has(cC) ? {
        messageKey: FC ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === cC && "override" === (null === CC || void 0 === CC ? void 0 : CC.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : "old_intel_driver" === cC || "old_intel_selftest" === cC ? {
        get messageKey() {
          return nG(IC())
        },
        noAdapter: !1
      } : {
        messageKey: pG.has(cC) && !zC ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    var NG = zC(2033);
    const iG = 6e4;
    class tG {
      constructor(CC, FC) {
        this.deps = CC, this.viewAtMs = FC, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, NG.c)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = FC, this.readDistance(), CC.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(CC) {
        if (this.over || CC - this.polledAtMs < 250) return this.over;
        CC - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = CC;
        const FC = CC - this.viewAtMs,
          zC = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(zC && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, FC)), zC && "mesh10_cut" === this.meshed && FC >= 1e4 && (this.meshed = fG(this.counts.jobsDone)), null !== this.filledMs && FC >= 1e4 ? this.end("fill_done", this.filledMs) : FC >= iG && this.end("fill_60s", iG), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(CC, FC) {
        CC ? (this.quietSinceMs ??= FC, FC - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var CC;
        this.distance = null !== (CC = this.deps.renderDistance()) && void 0 !== CC ? CC : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [CC, FC, zC] = this.from;
          this.moved = Math.hypot(this.at[0] - CC, this.at[1] - FC, this.at[2] - zC) >= 16
        }
      }
      cut(CC) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(CC, Math.min(performance.now() - this.viewAtMs, iG))
      }
      end(CC, FC) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, iC.$)({
          milestone: "view_filled",
          ms: FC,
          value: `${CC}:${this.moved?"fill_moved":"fill_stayed"}:${JG(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function JG(CC) {
      return null === CC ? "dist_unknown" : CC <= 1 ? "dist_1" : CC <= 2 ? "dist_2" : CC <= 4 ? "dist_3_4" : "dist_5_up"
    }

    function fG(CC) {
      return CC < 50 ? "mesh10_0_49" : CC < 100 ? "mesh10_50_99" : CC < 200 ? "mesh10_100_199" : CC < 400 ? "mesh10_200_399" : "mesh10_400_up"
    }
    var UG = zC(42737),
      SG = zC(45062);

    function PG(CC, FC, zC) {
      return new Promise((FC => {
        FC(CC())
      })).catch((CC => (null !== FC && (0, Bw.l)(FC), zC(CC), null)))
    }

    function WG(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
      return new Promise((IC => {
        const wC = setTimeout((() => {
          IC(null), CC.then((CC => {
            null !== CC && (CC.joinedWithout(), zC(CC))
          }))
        }), FC);
        CC.then((CC => {
          clearTimeout(wC), IC(CC)
        }))
      }))
    }
    class VG {
      constructor(CC) {
        var FC, zC;
        this.host = CC, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((CC => {
          this.landRequest = CC
        })), this.follow = CC => {
          let FC = CC;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const CC = null === this.requested && null !== FC;
            var zC;
            CC && (null === (zC = FC) || void 0 === zC || zC(null));
            const IC = await this.landing;
            var wC;
            null === IC && CC || (null === (wC = FC) || void 0 === wC || wC(IC))
          })), () => {
            FC = null
          }
        }, this.startRead = (zC = CC.store, zC.keys().then((CC => ({
          own: CC.includes(Bw.c),
          oneShot: CC.includes(Bw.g)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((CC => {
          let {
            own: FC,
            oneShot: zC
          } = CC;
          this.oneShotStored = zC, (FC || zC) && this.request()
        })), this.channel = (null !== (FC = CC.openChannel) && void 0 !== FC ? FC : Bw.r)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var CC;
        if (null !== this.requested) return this.requested;
        null === (CC = this.channel) || void 0 === CC || CC.close(), this.channel = null;
        const FC = this.oneShotStored;
        return this.requested = PG((() => this.host.load(FC).then((CC => (CC.setGamePackConfirm(this.confirm), this.landed = CC, CC)))), FC ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var CC;
          return null !== (CC = this.requested) && void 0 !== CC ? CC : null
        }))
      }
      setGamePackConfirm(CC) {
        var FC;
        this.confirm = CC, null === (FC = this.landed) || void 0 === FC || FC.setGamePackConfirm(CC)
      }
    }
    var aG = zC(42348),
      HG = zC(42549);

    function RG(CC, FC) {
      const {
        wasmMainMiB: zC,
        wasmWorkersMiB: IC,
        peakStoredChunks: wC,
        footprintMiB: cC,
        footprintBudgetMiB: gC,
        gpuMiB: yC,
        storedChunks: kC
      } = CC, GC = {
        wasmMainMiB: zC,
        wasmWorkersMiB: IC,
        peakStoredChunks: wC,
        footprintMiB: cC,
        footprintBudgetMiB: gC,
        gpuMiB: yC,
        storedChunks: kC,
        ...(0, mw.O)(),
        playedS: (0, mw.w)(),
        musicOff: 0 === FC ? 1 : 0
      };
      return Object.fromEntries(Object.entries(GC).filter((CC => "number" === typeof CC[1])))
    }
    var OG = zC(7805),
      bG = zC(42843),
      xG = zC(8440),
      ZG = zC(13928);
    const EG = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function QG(CC) {
      return Math.round(CC / 100) / 10
    }

    function DG(CC) {
      return CC === NI.ac.Waiting ? 3e4 : 5e3
    }
    class uG {
      constructor(CC, FC) {
        this.line = CC, this.maxLines = FC, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(CC) {
        this.lines < this.maxLines && (this.lines++, this.line(CC))
      }
      jobSent(CC, FC, zC) {
        if (this.lastJobs.delete(CC), this.lastJobs.set(CC, {
            jobId: FC,
            sentAt: zC,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const IC of this.lastJobs.keys())
            if (!this.staleChunks.has(IC)) {
              this.lastJobs.delete(IC);
              break
            }
      }
      emptied(CC, FC) {
        const zC = this.staleChunks.get(CC);
        void 0 !== zC && (zC.emptiedAt = FC)
      }
      jobBack(CC, FC, zC) {
        const IC = this.lastJobs.get(CC);
        (null === IC || void 0 === IC ? void 0 : IC.jobId) === FC && (IC.receivedAt = zC)
      }
      jobEnded(CC, FC, zC, IC) {
        const wC = this.lastJobs.get(CC);
        (null === wC || void 0 === wC ? void 0 : wC.jobId) === FC && (wC.end = zC, wC.endedAt = IC)
      }
      stale(CC, FC, zC, IC, wC) {
        this.staleSeen++;
        const cC = this.staleChunks.get(CC);
        if (void 0 !== cC && cC.version === FC) return cC.shown = zC, cC.flags = IC, cC.audit = this.audits, void(cC.leftAt = 0);
        void 0 === cC && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(CC, {
          version: FC,
          shown: zC,
          flags: IC,
          since: wC,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(CC, FC, zC, IC) {
        this.lastAudit = {
          checked: CC,
          stale: FC,
          due: zC
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const wC = this.staleSeen === FC && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let cC = 0;
        for (const [gC, yC] of this.staleChunks) yC.audit === this.audits ? yC.reported || IC - yC.since < DG(yC.flags) || cC >= 5 || (cC++, yC.reported = !0, this.staleLine(this.foundLine(gC, yC, IC))) : wC && this.left(gC, yC, IC);
        this.audits++
      }
      left(CC, FC, zC) {
        if (!FC.reported) return void this.staleChunks.delete(CC);
        const IC = this.lastJobs.get(CC);
        return "shown" === (null === IC || void 0 === IC ? void 0 : IC.end) && IC.endedAt >= FC.since ? (this.staleChunks.delete(CC), void this.staleLine(`stale mesh (${CC}) fixed after ${QG(zC-FC.since)} s: job ${IC.jobId} shown`)) : FC.emptiedAt > 0 ? (this.staleChunks.delete(CC), void this.staleLine(`stale mesh (${CC}) fixed after ${QG(zC-FC.since)} s: its old mesh went (all air)`)) : (0 === FC.leftAt && (FC.leftAt = zC), void(zC - FC.leftAt >= 1e4 && (this.staleChunks.delete(CC), this.staleLine(`stale mesh (${CC}) no longer audited for ${QG(zC-FC.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${QG(zC-FC.since)} s ago`))))
      }
      makeRoom() {
        let CC = null,
          FC = 1 / 0;
        for (const [zC, IC] of this.staleChunks) {
          if (IC.audit === this.audits) continue;
          const wC = IC.audit + (IC.reported ? 30 : 0);
          wC < FC && (CC = zC, FC = wC)
        }
        return null !== CC && (this.staleChunks.delete(CC), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(CC) {
        const FC = this.lastAudit;
        if (null === FC) return "";
        let zC = 0;
        for (const wC of this.staleChunks.values()) !wC.reported && CC - wC.since >= DG(wC.flags) && zC++;
        const IC = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${FC.stale} stale, ${FC.due} due of ${FC.checked} chunks${zC>0?`, ${zC} stale unlisted`:""}${IC}`
      }
      foundLine(CC, FC, zC) {
        const IC = Object.keys(EG).filter((CC => 0 !== (FC.flags & NI.ac[CC]))).map((CC => `, ${EG[CC]}`)),
          wC = FC.shown < 0 ? "no mesh on screen" : `mesh on screen v${FC.shown}`,
          cC = this.lastJobs.get(CC),
          gC = CC => `${QG(zC-CC)} s ago`,
          yC = void 0 === cC ? "no job seen" : `last job ${cC.jobId} sent ${gC(cC.sentAt)}` + (cC.receivedAt > 0 ? `, back ${gC(cC.receivedAt)}` : ", not back") + (null !== cC.end ? `, ${cC.end} ${gC(cC.endedAt)}` : "");
        return `stale mesh (${CC}) for ${QG(zC-FC.since)} s: voxels v${FC.version}, ${wC}${IC.join("")} | ${yC}`
      }
    }
    const qG = 20,
      dG = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let hG = 0;

    function TG(CC) {
      return [...CC].sort(((CC, FC) => CC - FC))
    }
    const BG = [];
    class XG {
      constructor() {
        this.remote = (0, ec.r)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new uG((CC => {
          this.line(CC)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(CC, FC) {
        var zC;
        const IC = null !== (zC = this.pending.get(CC)) && void 0 !== zC ? zC : [];
        IC.push({
          editAt: FC,
          meshJobId: 0
        }), this.pending.set(CC, IC)
      }
      frame(CC) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, CC - this.lastFrameAt)), this.lastFrameAt = CC, this.frames++, CC - this.windowStart >= this.summaryMs && this.summarise(CC)
      }
      sent(CC, FC, zC, IC, wC, cC, gC) {
        this.jobs.set(FC, {
          key: CC,
          sentAt: gC,
          receivedAt: 0,
          ahead: zC,
          inFlight: IC,
          capacity: wC,
          jobMs: 0
        }), this.staleMeshes.jobSent(CC, FC, gC), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, zC), this.maxCapacity = Math.max(this.maxCapacity, wC);
        for (const kC of null !== (yC = this.pending.get(CC)) && void 0 !== yC ? yC : []) {
          var yC;
          cC.includes(kC.meshJobId) || (kC.meshJobId = FC)
        }
      }
      received(CC, FC, zC) {
        const IC = this.jobs.get(CC);
        void 0 !== IC && (this.roundTrips.push(zC - IC.sentAt), IC.receivedAt = zC, IC.jobMs = FC, this.staleMeshes.jobBack(IC.key, CC, zC))
      }
      failed(CC, FC) {
        const zC = this.jobs.get(CC);
        void 0 !== zC && this.staleMeshes.jobEnded(zC.key, CC, "failed", FC), this.jobs.delete(CC)
      }
      reassign(CC, FC, zC, IC) {
        this.staleMeshes.jobEnded(CC, FC, "replaced", IC), this.jobs.delete(FC);
        for (const cC of null !== (wC = this.pending.get(CC)) && void 0 !== wC ? wC : []) {
          var wC;
          cC.meshJobId === FC && (cC.meshJobId = zC)
        }
      }
      applied(CC, FC, zC) {
        this.staleMeshes.jobEnded(CC, FC, "shown", zC);
        const IC = this.jobs.get(FC);
        this.jobs.delete(FC), void 0 !== IC && this.show(CC, IC, zC, (CC => CC.meshJobId === FC))
      }
      emptied(CC, FC, zC) {
        if (this.staleMeshes.emptied(CC, zC), !FC) return;
        const IC = {
          key: CC,
          sentAt: zC,
          receivedAt: zC,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(CC, IC, zC, (() => !0))
      }
      stale(CC, FC, zC, IC, wC) {
        this.staleMeshes.stale(CC, FC, zC, IC, wC)
      }
      audited(CC, FC, zC, IC) {
        this.staleMeshes.audited(CC, FC, zC, IC)
      }
      recordsLost(CC) {
        this.staleMeshes.recordsLost(), this.line(`${CC} core records lost to a full log`)
      }
      line(CC) {
        if (this.remote) {
          if (200 === hG && (hG++, (0, ec.l)("remesh", "line cap (200) reached: no more remesh lines this page")), hG > 200) return;
          hG++
        }(0, ec.l)("remesh", CC)
      }
      show(CC, FC, zC, IC) {
        const wC = this.pending.get(CC);
        if (!wC) return;
        const cC = wC.filter((wC => !IC(wC) || (this.record(CC, wC.editAt, FC, zC), !1)));
        cC.length > 0 ? this.pending.set(CC, cC) : this.pending.delete(CC)
      }
      report(CC) {
        this.reported += CC, this === mG && this.reported >= qG && null !== LG && (LG(), LG = null)
      }
      record(CC, FC, zC, IC) {
        const wC = {
          totalMs: IC - FC,
          slotMs: zC.sentAt - FC,
          workerMs: zC.receivedAt - zC.sentAt,
          applyMs: IC - zC.receivedAt,
          ahead: zC.ahead,
          inFlight: zC.inFlight,
          capacity: zC.capacity,
          jobMs: zC.jobMs
        };
        if (this.edits[this.nextEdit] = wC, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(wC.totalMs), this.report(1), wC.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const cC = CC => Math.round(CC);
        this.line(`slow edit (${CC}) shown in ${cC(wC.totalMs)} ms: slot ${cC(wC.slotMs)}, worker ${cC(wC.workerMs)} (${wC.ahead} ahead, ${wC.inFlight}/${wC.capacity} in flight; job ${cC(wC.jobMs)}), apply ${cC(wC.applyMs)}`)
      }
      summarise(CC) {
        const FC = (CC - this.windowStart) / 1e3;
        for (const [zC, IC] of this.pending) {
          const FC = IC.filter((FC => CC - FC.editAt <= 1e4));
          this.gaveUp += IC.length - FC.length, this.report(IC.length - FC.length), FC.length > 0 ? this.pending.set(zC, FC) : this.pending.delete(zC)
        }
        for (const [zC, IC] of this.jobs) CC - IC.sentAt > (IC.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(zC);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const zC = TG(this.roundTrips),
            IC = TG(this.windowEdits),
            wC = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/FC)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,ZG.c)(zC,.5))} max ${Math.round((0,ZG.c)(zC,1))} ms | ${IC.length} edits shown, p50 ${Math.round((0,ZG.c)(IC,.5))} max ${Math.round((0,ZG.c)(IC,1))} ms${wC>0?`, ${wC} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(CC)}`)
        }
        this.windowStart = CC, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const CC = dG.map((CC => {
          const FC = TG(this.edits.map((FC => FC[CC])));
          return `${CC}: p50 ${Math.round((0,ZG.c)(FC,.5))} p90 ${Math.round((0,ZG.c)(FC,.9))} max ${Math.round((0,ZG.c)(FC,1))}`
        }));
        return [`${this.edits.length} edits`, ...CC].join("\n")
      }
      dump() {
        const CC = this.edits.map((CC => dG.map((FC => Math.round(10 * CC[FC]) / 10)).join(",")));
        return [this.stats(), dG.join(","), ...CC].join("\n")
      }
    }
    let mG = null,
      LG = null,
      lG = !1;

    function eG() {
      return new Promise((CC => {
        null !== mG && mG.reported >= qG ? CC() : LG = CC
      }))
    }

    function sG() {
      const CC = new XG;
      return mG = CC, (0, ec.r)() || ((0, ec.j)("remesh", (() => CC.dump())), (0, ec.d)("remeshStats", (() => {
        console.log(CC.stats())
      })), lG || (lG = !0, (0, xG.d)((FC => {
        CC.line(FC)
      }), eG))), CC
    }
    const jG = NI.xb + 1,
      KG = 4096 * jG;
    class YG {
      constructor(CC, FC) {
        this.log = CC, this.take = FC, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(CC, FC) {
        const zC = this.take();
        for (let wC = NI.wb; wC + NI.xb <= zC.length; wC += NI.xb) this.hold(zC, wC, CC);
        if (zC.length >= NI.wb && zC[0] > 0) {
          const FC = new Array(NI.xb).fill(0);
          FC[0] = -1, FC[4] = zC[0], this.hold(FC, 0, CC)
        }
        const IC = this.held;
        if (FC || !(IC.length < KG)) {
          for (let FC = 0; FC < IC.length; FC += jG) this.feed(FC, CC);
          IC.length = 0, FC && this.log.frame(CC)
        }
      }
      hold(CC, FC, zC) {
        for (let IC = FC; IC < FC + NI.xb; IC++) this.held.push(CC[IC]);
        this.held.push(zC)
      }
      feed(CC, FC) {
        var zC;
        const IC = this.held,
          wC = (cC = IC[CC + 1], gC = IC[CC + 2], yC = IC[CC + 3], `${cC},${gC},${yC}`);
        var cC, gC, yC;
        const kC = IC[CC + 4],
          GC = IC[CC + NI.xb],
          [vC, pC, nC] = [IC[CC + 5], IC[CC + 5 + 1], IC[CC + 5 + 2]];
        switch (IC[CC]) {
          case NI.Zb.Edit:
            this.log.edit(wC, GC);
            break;
          case NI.Zb.Sent:
            this.latest.set(wC, kC), this.log.sent(wC, kC, vC, pC, nC, null !== (zC = this.unshown.get(wC)) && void 0 !== zC ? zC : BG, GC);
            break;
          case NI.Zb.Done: {
            this.log.received(kC, vC / 1e3, GC);
            const CC = this.unshown.get(wC);
            void 0 === CC ? this.unshown.set(wC, [kC]) : CC.push(kC);
            break
          }
          case NI.Zb.Failed: {
            const CC = this.latest.get(wC);
            void 0 !== CC && CC !== kC ? this.log.reassign(wC, kC, CC, GC) : this.log.failed(kC, GC), this.ended(wC, kC);
            break
          }
          case NI.Zb.Shown:
            this.log.applied(wC, kC, FC), this.ended(wC, kC);
            break;
          case NI.Zb.Replaced:
            this.log.reassign(wC, kC, vC, GC), this.ended(wC, kC);
            break;
          case NI.Zb.Emptied: {
            const CC = 1 === vC;
            this.log.emptied(wC, CC, FC);
            break
          }
          case -1:
            this.log.recordsLost(kC);
            break;
          case NI.Zb.Stale:
            this.log.stale(wC, vC, pC, nC, GC);
            break;
          case NI.Zb.Audit:
            this.log.audited(vC, pC, nC, GC);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${IC[CC]}`)
        }
      }
      ended(CC, FC) {
        this.latest.get(CC) === FC && this.latest.delete(CC);
        const zC = this.unshown.get(CC);
        if (void 0 === zC) return;
        const IC = zC.indexOf(FC);
        IC >= 0 && zC.splice(IC, 1), 0 === zC.length && this.unshown.delete(CC)
      }
    }
    let rG = null;

    function AG(CC) {
      null !== rG && rG.afterFrame(performance.now(), CC)
    }
    var oG = zC(6647);
    class Cv {
      constructor(CC, FC) {
        this.takeRows = CC, this.askedAtMs = FC, this.asks = 0
      }
      frame(CC) {
        if (CC - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = CC, this.asks++;
        const FC = zv(this.takeRows);
        return FC.length > 0 && (0, iC.eb)({
          rows: FC,
          atView: !1
        }), FC.length > 0 || 15 === this.asks
      }
    }

    function Fv(CC, FC) {
      const zC = zv(CC);
      (0, iC.eb)({
        rows: zC,
        atView: !0
      });
      return 1 === zC.length && zC[0].value.startsWith("held_n:") ? new Cv(CC, FC) : null
    }

    function zv(CC) {
      return CC().map((CC => {
        const [FC, zC] = CC.split(" ");
        return {
          value: "held_n" === FC || "held_none" === FC ? `${FC}:${(0,oG.h)()}` : FC,
          amount: Number(zC)
        }
      }))
    }
    var Iv = zC(7044);
    const wv = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      cv = new Set(["creativeFlat", "skyGrid"]);

    function gv(CC) {
      const FC = (0, WI.Ab)(CC);
      return "greenville" === FC ? !(0, WI.xb)(CC) : "classic" !== FC ? wv.has(FC) : !(0, TF.k)(CC) && !cv.has((0, WI.xb)(CC))
    }

    function yv(CC, FC, zC) {
      return null !== zC && void 0 !== zC ? zC : "ios" === CC || "rust_webgl1" === FC
    }
    var kv = zC(6662);
    const Gv = "its script failed",
      vv = "the block and item tables did not load",
      pv = new Uint8Array(0);
    class nv {
      constructor(CC) {
        this.options = CC, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === CC.module || CC.traps.count > 3 ? this.giveUp() : CC.write(0, MI.ce.WorldgenStarted, 0, 0, pv)
      }
      take(CC, FC) {
        if (!this.gone && !this.coreWaits)
          if (CC === MI.ee.WorldgenSeed) {
            const CC = 0 === FC.byteLength ? null : this.options.decodeSettings(FC);
            null === CC ? this.release() : Mv(this.seed, FC) || (this.seed = FC.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: CC
            }, []), null !== CC ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (CC === MI.ee.Generate) {
          var zC;
          const CC = new DataView(FC.buffer, FC.byteOffset, MI.$d),
            IC = null !== (zC = this.pool.pop()) && void 0 !== zC ? zC : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: CC.getUint32(0, !0),
            x: CC.getInt32(4, !0),
            y: CC.getInt32(8, !0),
            z: CC.getInt32(12, !0),
            bytes: IC
          }, [IC])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, MI.ce.WorldgenStarted, 0, 0, pv)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var CC;
        if (this.coreWaits) return null;
        return (null !== (CC = this.held) && void 0 !== CC ? CC : []).filter((CC => {
          let {
            message: FC
          } = CC;
          return "generate" === FC.type
        })).length + this.unanswered
      }
      stop() {
        var CC;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (CC = this.worker) || void 0 === CC || CC.terminate(), this.worker = null, this.unanswered = 0
      }
      post(CC, FC) {
        null !== this.held ? this.held.push({
          message: CC,
          transfer: FC
        }) : null !== this.worker && this.postTo(this.worker, CC, FC)
      }
      postTo(CC, FC, zC) {
        CC.postMessage(FC, zC), "generate" === FC.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var CC, FC, zC;
        this.endWatch(), null === (CC = this.worker) || void 0 === CC || CC.terminate(), this.worker = null, this.unanswered = 0, null === (FC = (zC = this.options).onMemoryGone) || void 0 === FC || FC.call(zC)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((CC => {
          this.createWorker = CC, this.wanted && this.start()
        }), (CC => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(CC))
        })))
      }
      start() {
        const {
          module: CC
        } = this.options, FC = this.createWorker;
        if (this.gone || null === CC || null === FC) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let zC;
        this.startsWithoutResult++;
        try {
          zC = FC()
        } catch (wC) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", wC), this.lastLoss = `it did not start (${String(wC)})`, void this.start()
        }
        this.worker = zC, zC.onmessage = CC => {
          let {
            data: FC
          } = CC;
          this.worker === zC && this.onReply(zC, FC)
        }, zC.onerror = CC => {
          CC.preventDefault(), this.worker === zC && this.lose(CC.message || Gv)
        };
        try {
          zC.postMessage({
            type: "start",
            module: CC,
            yn: IC.j.yn
          })
        } catch (wC) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", wC), this.lastLoss = `it could not be sent the module (${String(wC)})`, zC.terminate(), this.worker = null, void this.start()
        }
        this.watch = new uy.j(uy.f, (CC => {
          this.lose((0, uy.k)(CC), (() => {
            this.options.onStartTimeout(CC)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(CC, FC) {
        switch (FC.type) {
          case "started": {
            this.endWatch();
            const FC = this.held;
            if (null === FC) {
              this.coreWaits = !1, this.options.write(0, MI.ce.WorldgenStarted, 0, 0, pv);
              break
            }
            this.held = null;
            for (const {
                message: zC,
                transfer: IC
              }
              of FC) this.postTo(CC, zC, IC);
            break
          }
          case "lost":
            FC.trap ? this.trapped(FC.trap) : this.lose(FC.reason);
            break;
          case "memory":
            var zC, IC;
            null === (zC = (IC = this.options).onMemoryStats) || void 0 === zC || zC.call(IC, FC.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, FC.status === MI.Ob.Trapped) {
              this.recycle(FC.bytes), this.trapped(FC.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(FC.ticket, MI.ce.WorldgenResult, FC.status, FC.workerUs, new Uint8Array(FC.bytes, 0, FC.len)), this.recycle(FC.bytes), FC.spare && this.recycle(FC.spare)
        }
      }
      trapped(CC) {
        const FC = ++this.options.traps.count;
        this.startsWithoutResult = 0, FC <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(CC, FC, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${FC} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(CC, FC, !1))
      }
      lose(CC, FC) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${CC}`), this.lastLoss = CC, this.endWorker(), this.gone || (FC ? FC() : this.options.onWorkerLost(CC, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, MI.ce.WorldgenLost, MI.fe.Lost, 0, pv), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, MI.ce.WorldgenLost, MI.fe.Gone, 0, pv)
      }
      endWatch() {
        var CC;
        null === (CC = this.watch) || void 0 === CC || CC.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: CC
            }
            of this.held) "generate" === CC.type && this.recycle(CC.bytes);
          this.held.length = 0
        }
      }
      recycle(CC) {
        this.pool.length < 16 && CC.byteLength > 0 && CC.byteLength <= 16384 && this.pool.push(CC)
      }
    }

    function Mv(CC, FC) {
      if ((null === CC || void 0 === CC ? void 0 : CC.byteLength) !== FC.byteLength) return !1;
      for (let zC = 0; zC < CC.byteLength; zC++)
        if (CC[zC] !== FC[zC]) return !1;
      return !0
    }
    async function Nv(CC, FC, zC) {
      const IC = CC === Gv || CC.startsWith(vv);
      if (!IC || FC) return void zC.report(IC);
      const wC = () => {
        zC.report(!0)
      };
      let cC;
      try {
        cC = await zC.scriptUrl()
      } catch {
        return void wC()
      }
      await zC.staleOr({
        site: kw.y,
        error: new Error(`a world-gen worker's load failed (${CC}): ${cC}`),
        urls: [cC]
      }, wC)
    }

    function iv(CC) {
      return "string" !== typeof CC || 2 !== CC.length && ":" !== CC[2] ? null : CC[0] + CC[1]
    }
    const tv = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Jv(CC) {
      for (let FC = 0; FC < tv.length; FC++)
        if (CC === tv[FC]) return !0;
      return !1
    }

    function fv(CC) {
      if (Jv(CC)) return !1;
      const FC = iv(CC);
      return "op" === FC || "ep" === FC || "wi" === FC || "pp" === FC || "fp:call" === CC || "fp:t" === CC
    }

    function Uv(CC) {
      if ("string" !== typeof CC) return !1;
      return "o" === CC[0] && "p" === CC[1] && (2 === CC.length || ":" === CC[2]) || "fp:call" === CC || "2" === CC || "t" === CC || "a" === CC
    }

    function Sv(CC) {
      return CC.length < 2 ? CC : ":" === CC[1] ? CC[0] : CC[0] + CC[1]
    }

    function Pv(CC) {
      let FC = CC.length - 1;
      for (let zC = 0; zC < 2; zC++) {
        const zC = FC;
        for (; FC >= 0 && CC[FC] >= "0" && CC[FC] <= "9";) FC--;
        if (FC < 0 || FC === zC || ":" !== CC[FC]) return -1;
        FC--
      }
      return FC + 1
    }

    function Wv(CC) {
      return "unknown" === CC || Pv(CC) >= 0
    }

    function Vv(CC, FC) {
      return CC[FC] >= "\ud800" && CC[FC] <= "\udbff" && FC + 1 < CC.length && CC[FC + 1] >= "\udc00" && CC[FC + 1] <= "\udfff" ? 2 : 1
    }

    function av(CC, FC, zC) {
      return 2 === zC ? 4 : CC[FC] <= "\x7f" ? 1 : CC[FC] <= "\u07ff" ? 2 : 3
    }

    function Hv(CC, FC, zC) {
      let IC = 0;
      for (; IC < FC;) {
        const FC = Vv(CC, IC),
          wC = av(CC, IC, FC);
        if (wC > zC) break;
        zC -= wC, IC += FC
      }
      return IC
    }

    function Rv(CC, FC) {
      let zC = FC + 8;
      if (FC < CC.length && "-" === CC[FC]) zC = FC + 1;
      else
        for (let IC = FC; IC < zC; IC++)
          if (IC >= CC.length || !(CC[IC] >= "0" && CC[IC] <= "9" || CC[IC] >= "a" && CC[IC] <= "f")) return -1;
      return zC < CC.length && " " === CC[zC] ? zC + 1 : -1
    }

    function Ov(CC, FC) {
      const zC = Rv(CC, FC),
        IC = zC < 0 ? -1 : Rv(CC, zC);
      return IC < 0 ? null : {
        script: zC,
        where: IC
      }
    }

    function bv(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof CC) return "t";
      const zC = Ov(CC, 0);
      if (null === zC || CC.length - zC.where > 200) return "t";
      let IC = "";
      for (let GC = zC.where; GC < CC.length; GC++) IC += CC[GC];
      if (!Wv(IC)) return "t";
      let wC = 2;
      for (let GC = 0; GC < CC.length;) {
        const FC = Vv(CC, GC);
        wC += av(CC, GC, FC), GC += FC
      }
      if (wC <= FC) return `t ${CC}`;
      const cC = Pv(CC),
        gC = FC - 2 - (CC.length - cC);
      if (gC < zC.where) return "t";
      const yC = Hv(CC, cC, gC);
      let kC = "t ";
      for (let GC = 0; GC < yC; GC++) kC += CC[GC];
      for (let GC = cC; GC < CC.length; GC++) kC += CC[GC];
      return kC
    }

    function xv(CC) {
      let FC = "so:";
      const zC = Hv(CC, CC.length, 62 - FC.length);
      for (let IC = 0; IC < zC; IC++) FC += CC[IC];
      return FC
    }
    const Zv = "BABYLON ",
      Ev = "DECODE ",
      Qv = "BABYLON@ ",
      Dv = "BABYLON~ ",
      uv = "BABYLON~@ ",
      qv = "BABYLON+ ";
    const dv = ["1", "2+", "10+", "100+", "1000+"];

    function hv(CC) {
      return dv[CC >= 1e3 ? 4 : CC >= 100 ? 3 : CC >= 10 ? 2 : CC >= 2 ? 1 : 0]
    }

    function Tv(CC, FC) {
      return xv(qv + CC + " " + hv(FC))
    }
    var Bv = zC(63),
      Xv = zC(4253),
      mv = zC(44755),
      Lv = zC(45067),
      lv = zC(42625);

    function ev(CC, FC) {
      for (let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; zC + FC.length <= CC.length; zC++) {
        let IC = 0;
        for (; IC < FC.length && CC[zC + IC] === FC[IC];) IC++;
        if (IC === FC.length) return zC
      }
      return -1
    }
    const sv = ["chrome-extension", "extension"],
      jv = ["http", "https", "ws", "wss", "ftp"],
      Kv = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Yv = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function rv(CC) {
      const FC = ev("ABCDEFGHIJKLMNOPQRSTUVWXYZ", CC);
      return -1 === FC ? CC : "abcdefghijklmnopqrstuvwxyz" [FC]
    }

    function Av(CC, FC, zC, IC) {
      for (let wC = 0; wC < IC.length; wC++)
        if (zC - FC === IC[wC].length && ev(CC, IC[wC], FC) === FC) return !0;
      return !1
    }

    function ov(CC) {
      let FC = CC.length;
      FC > 0 && "." === CC[FC - 1] && FC--;
      let zC = 0,
        IC = -1,
        wC = -1;
      for (let yC = 0; yC < FC; yC++) "." === CC[yC] && (wC = IC, IC = zC, zC = yC + 1);
      let cC = zC < FC;
      for (let yC = zC; yC < FC; yC++) cC = cC && CC[yC] >= "0" && CC[yC] <= "9";
      if (cC || FC - zC > 2 && "0" === CC[zC] && "x" === CC[zC + 1]) return "ip";
      if (-1 === IC || Av(CC, zC, FC, Kv)) return "local";
      let gC = "";
      for (let yC = FC - zC === 2 && Av(CC, IC, zC - 1, Yv) && -1 !== wC ? wC : IC; yC < FC; yC++) gC += CC[yC];
      return gC
    }

    function Cp(CC, FC) {
      for (let zC = ev(CC, FC); - 1 !== zC; zC = ev(CC, FC, zC + 1))
        for (let IC = zC + FC.length; IC < CC.length; IC++) {
          const FC = CC[IC];
          if ("@" === FC) return !0;
          if ("/" === FC || "\n" === FC || " " === FC || "?" === FC || "#" === FC) break
        }
      return !1
    }

    function Fp(CC, FC) {
      const zC = ev(CC, "://");
      if (-1 === zC) return CC;
      let IC = "";
      for (let kC = 0; kC < zC; kC++) IC += rv(CC[kC]);
      const wC = IC + "://";
      let cC = "";
      for (let kC = zC + 3; kC < CC.length && (":" !== CC[kC] || "[" === cC[0]); kC++) cC += rv(CC[kC]);
      if ("" === cC) return wC;
      if (Cp(FC, CC)) return wC + "-";
      const gC = Av(IC, 0, IC.length, jv);
      if (gC && "[" === cC[0]) return wC + "ip";
      for (let kC = 0; kC < cC.length; kC++)
        if (!((yC = cC[kC]) >= "a" && yC <= "z" || yC >= "0" && yC <= "9" || "." === yC || "-" === yC || "_" === yC)) return wC + "-";
      var yC;
      return Av(IC, 0, IC.length, sv) ? wC + cC : wC + (gC ? ov(cC) : "-")
    }
    const zp = /[(@\s]([^\s(@]+)$/,
      Ip = /:\d/;

    function wp(CC) {
      return "(" === CC || ")" === CC || "@" === CC || "," === CC || " " === CC || "\t" === CC
    }

    function cp(CC, FC) {
      let zC = FC;
      for (; zC > 0 && !wp(CC[zC - 1]);) zC--;
      let IC = FC;
      for (; IC < CC.length && !wp(CC[IC]);) IC++;
      let wC = "";
      for (let cC = zC; cC < IC; cC++) wC += CC[cC];
      return wC
    }
    const gp = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      yp = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      kp = ".user.js";

    function Gp(CC) {
      let FC = CC.length,
        zC = 0;
      for (; zC < 8 && FC > 8 && CC[FC - 8 + zC] === kp[zC];) zC++;
      8 === zC && (FC -= 8);
      let IC = "",
        wC = !1;
      for (let cC = 0; cC < FC; cC++) {
        let FC = CC[cC];
        "+" === FC ? FC = " " : "%" === FC && (FC = "2" === CC[cC + 1] && "0" === CC[cC + 2] ? " " : "_", cC += 2), -1 !== ev("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", FC) ? (IC += FC, wC = !1) : wC || (IC += "_", wC = !0)
      }
      return IC
    }
    const vp = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function pp(CC, FC) {
      let zC = "";
      for (let IC = FC.index + FC[0].length; IC < CC.length; IC++) zC += CC[IC];
      return zC
    }

    function np(CC, FC) {
      const zC = "blob:",
        IC = FC.index - 5;
      let wC = 0;
      for (; IC >= 0 && wC < 5 && CC[IC + wC] === zC[wC];) wC++;
      return 5 === wC
    }

    function Mp(CC, FC) {
      if (np(CC, FC)) return "blob:" + Bv.b;
      const zC = (0, Py.k)(Py.U, vp, [pp(CC, FC)]);
      return Bv.b + (null === zC ? "" : zC[1])
    }

    function Np(CC, FC) {
      return 0 === ev(FC[0], Bv.b) ? Mp(CC, FC) : Fp(FC[0], CC)
    }

    function ip(CC, FC) {
      let zC = 0;
      for (; zC < gp.length && gp[zC].origin !== FC[0];) zC++;
      if (zC === gp.length) return Np(CC, FC);
      const IC = (0, Py.k)(Py.U, yp, [pp(CC, FC)]),
        wC = null === IC ? "" : Gp(IC[1]);
      return "" === wC ? FC[0] : gp[zC].tag + " " + wC
    }

    function tp(CC, FC, zC) {
      const IC = (0, Bv.e)(CC);
      let wC = 0;
      for (; wC < zC && -1 === ev(IC, FC[wC]);) wC++;
      return cC = Jp(IC, wC < zC ? FC[wC] : null), xv(Ev + cC);
      var cC
    }

    function Jp(CC, FC) {
      var zC;
      const IC = /[^\n]+/g,
        wC = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        cC = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let gC = null,
        yC = null,
        kC = (0, Py.k)(Py.U, IC, [CC]);
      for (; null !== kC;) {
        const zC = (0, Py.k)(Py.U, wC, [kC[0]]),
          GC = null === FC ? -1 : ev(kC[0], FC);
        if (-1 !== GC) {
          if (null !== zC) return ip(kC[0], zC);
          const CC = cp(kC[0], GC),
            FC = (0, Py.k)(Py.U, zp, [kC[0]]),
            IC = null !== (0, Py.k)(Py.U, Ip, [CC]) ? CC : null === FC ? null : FC[1],
            wC = null === IC ? null : (0, Py.k)(Py.U, cC, [IC]);
          if (null !== wC && "" !== wC[1]) return wC[1]
        }
        null !== zC && (null === gC ? gC = zC[0] : null === yC && zC[0] !== gC && (yC = Np(kC[0], zC))), kC = (0, Py.k)(Py.U, IC, [CC])
      }
      return null !== (zC = yC) && void 0 !== zC ? zC : null === gC ? "none" : "own"
    }
    const fp = /:(\d+):(\d+)\)?$/;

    function Up(CC, FC) {
      const zC = (0, Py.k)(Py.U, fp, [FC]);
      return null === zC ? CC : CC + ":" + zC[1] + ":" + zC[2]
    }

    function Sp(CC) {
      const FC = /[^\n]+/g,
        zC = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let IC = null,
        wC = "",
        cC = !1,
        gC = (0, Py.k)(Py.U, FC, [CC]);
      for (; null !== gC;) {
        const yC = (0, Py.k)(Py.U, zC, [gC[0]]),
          kC = null === yC ? (0, Py.k)(Py.U, zp, [gC[0]]) : null,
          GC = null !== kC && null !== (0, Py.k)(Py.U, Ip, [kC[1]]) && 0 !== ev(kC[1], "wasm:") ? kC[1] : null;
        if (null === IC) null !== yC ? (IC = yC[2], wC = yC[4]) : null !== GC && (IC = "");
        else if (null !== yC) {
          if (cC = !0, "" !== yC[1]) return {
            reader: "inline",
            frame: Up("blob", gC[0])
          };
          if (yC[2] !== IC) {
            const CC = "moz-extension" === yC[3] || "safari-web-extension" === yC[3];
            let FC = "";
            for (let zC = 0; zC < yC[5].length && zC < 20; zC++) FC += yC[5][zC];
            return {
              reader: CC ? yC[3] : yC[2],
              frame: Up("" === FC ? "-" : FC, gC[0])
            }
          }
          if (yC[4] !== wC) return {
            reader: "inline",
            frame: Up("inline", gC[0])
          }
        } else if (null !== GC) {
          const CC = -1 !== ev(gC[0], "userscript") || -1 !== ev(gC[0], ".user.js");
          return {
            reader: CC ? "userscript" : "inline",
            frame: Up(CC ? "userscript" : "eval", gC[0])
          }
        }
        gC = (0, Py.k)(Py.U, FC, [CC])
      }
      const yC = cC ? "own" : "unknown";
      return {
        reader: yC,
        frame: yC
      }
    }

    function Pp(CC) {
      return FC = Fp(Sp(CC).reader, CC), xv(Zv + FC);
      var FC
    }

    function Wp(CC, FC) {
      return zC = bp(FC), IC = Sp(CC).frame, xv(Qv + zC + " " + IC);
      var zC, IC
    }

    function Vp(CC, FC) {
      if (null === CC) return null;
      let zC = "";
      for (let IC = ev(CC, "://") + 3; IC < CC.length && "/" !== CC[IC]; IC++) zC += CC[IC];
      return Tv(zC, FC)
    }
    const ap = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Hp(CC) {
      let FC = "",
        zC = 0,
        IC = 0;
      for (let wC = 0; wC <= CC.length; wC++)
        if (wC === CC.length || "\n" === CC[wC]) {
          let cC = "";
          for (let FC = IC; FC < wC; FC++) cC += CC[FC];
          if (1 === zC && null !== (0, Py.k)(Py.U, ap, [cC])) {
            IC = wC + 1;
            continue
          }
          1 === zC ? zC = 2 : 0 === zC && -1 !== ev(cC, "://") && (zC = 1), FC += cC + "\n", IC = wC + 1
        } return FC
    }

    function Rp(CC) {
      const FC = Hp(CC);
      return zC = Fp(Sp(FC).reader, FC), xv(Dv + zC);
      var zC
    }

    function Op(CC, FC) {
      return zC = bp(FC), IC = Sp(Hp(CC)).frame, xv(uv + zC + " " + IC);
      var zC, IC
    }

    function bp(CC) {
      if ("string" !== typeof CC || 0 === CC.length) return "-";
      let FC = 2166136261;
      const zC = CC.length < 4096 ? CC.length : 4096;
      for (let wC = 0; wC <= zC; wC++) FC ^= wC === zC ? CC.length : (0, Py.k)(Py.ab, CC, [wC]), FC = FC + (FC << 1) + (FC << 4) + (FC << 7) + (FC << 8) + (FC << 24) >>> 0;
      let IC = "";
      for (let wC = 28; wC >= 0; wC -= 4) IC += "0123456789abcdef" [FC >>> wC & 15];
      return IC
    }
    const xp = (CC, FC) => CC.includes(FC),
      Zp = CC => {
        try {
          return CC()
        } catch {
          return !1
        }
      },
      Ep = -1,
      Qp = CC => {
        try {
          return CC()
        } catch {
          return Ep
        }
      };

    function Dp(CC, FC) {
      const zC = (zC, IC, wC) => {
        switch (zC) {
          case MI.Hc.StackCheck:
            return FC.stackCheck() ? 1 : 0;
          case MI.Hc.ConfirmMesh:
            return FC.confirmMesh();
          case MI.Hc.IndexPassReplaced:
            return FC.indexPassReplaced() ? 1 : 0;
          case MI.Hc.ProductSubChanged:
            return FC.productSubChanged() ? 1 : 0;
          case MI.Hc.RenderStatus:
            return FC.mp();
          case MI.Hc.Held:
            return FC.held();
          case MI.Hc.PlayerKilledSubs:
            return FC.playerKilledSubs();
          case MI.yb: {
            const zC = FC.getComplete();
            return null === zC ? 0 : (0, Py.k)(Py.u, Py.db, [zC, new Py.c((0, Py.C)(CC()), IC, wC)]).written
          }
          default:
            return 0
        }
      };
      return {
        probe: (CC, FC, IC) => {
          try {
            return zC(CC, FC, IC)
          } catch {
            return MI.Cc
          }
        }
      }
    }
    class qp {
      constructor(CC) {
        this.write = CC, this.flagsWritten = 0, this.written = (0, Py.p)(null)
      }
      tn(CC) {
        let {
          flags: FC,
          values: zC
        } = CC;
        for (let IC = 0; IC < zC.length; IC++) this.value(zC[IC][0], zC[IC][1]);
        this.setFlags(FC | MI.s.Ready)
      }
      value(CC, FC) {
        this.written[CC] !== FC && this.write(CC, FC, 0) && (this.written[CC] = FC)
      }
      setFlags(CC) {
        const FC = CC & ~this.flagsWritten;
        0 !== FC && this.write(MI.z.Flags, FC, FC) && (this.flagsWritten |= FC)
      }
      originStackHit() {
        return this.write(MI.z.Flags, MI.s.OriginStackHit, MI.s.OriginStackHit)
      }
    }
    const dp = {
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
      hp = 1e3;

    function Tp(CC, FC) {
      const zC = new qp(FC);
      let IC = !1;
      zC.tn(CC.tn());
      const wC = (0, Py.Z)((() => {
        zC.tn(CC.tn())
      }), hp);
      let cC = 6 * (0, Py.O)() | 0;
      const gC = () => {
        ++cC < 6 || (cC = 0, CC.checks.stackCheck() && (IC = !0))
      };
      (0, Lv.h)(gC);
      const yC = () => {
        const FC = CC.checkPadCall();
        0 !== FC && zC.setFlags(FC)
      };
      return (0, mv.g)(yC), {
        onSend: gC,
        beforeFrame: () => {
          IC && zC.originStackHit() && (IC = !1)
        },
        onEvent: FC => {
          const IC = CC.checkEvent(FC);
          zC.value(MI.z.ProbeUsedProp, CC.usedProp()), 0 !== IC && zC.setFlags(IC)
        },
        stop: () => {
          (0, Py.$)(wC), (0, Lv.e)(gC), (0, mv.f)(yC)
        }
      }
    }
    let Bp;
    const Xp = ["length", 1, 0, void 0, "b", "c", "d", "e", "a", 1023, 3, 65536, 10, 55296, 56320, 2, 6, 12, 63, 128, 4, 192, "Invalid byte index", 235, 255, 224, "f", 31, "Invalid continuation byte", 240, 33, 15, 7, 18, !1, null, "q", "c3RhY2", "cw==", 1e5, 16, 8, "AHj7Jq", "P", 512, "012345", 160, 177, 153, 20, 76, 56319, 57343, 65535, 120, 117, 47, 30, 32, 163, 5, 24, 19, 64, 23, "string", "stack", "name", !0, 256, 212, 210, 43, 167, "abc", 103, 909522486, 1549556828, "6789AB", "CDEF", "6789ab", "cdef", 55, 127, 2047, 2097151, 214, 13, 22, 11, 25, 17, 28, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 174, "p", 172, 231, 64512, 83, 221, 137, "Lone s", "urroga", "te U+", 4294967168, 4294965248, 4294901760, 4292870144, 109, 48, 53, 51, 2048, 248, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", 149, 189, "k", 124, 229, 169, 108, "functi", "on", 118, "j", "J", "g", 247, 217, "h", 36, "protot", "ype", "decode", 228, 131, 56, "i", 223, "replac", "ed", "code", "5", "I=", "eTR5bm", "o", "3m", "r", "s", "t", "z", "Nd", "U", "chEven", "dispat", "now", 232, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "getOwn", "Proper", "tyDesc", "riptor", "get", "v", "W", "bb", "None", "En", "tOverw", "ritten", "plete"];

    function mp(...CC) {
      if (CC[Xp[0]] = Xp[10], CC[Xp[2]] === Xp[42] + Xp[43]) return CC[Xp[1]] + CC[Xp[15]]
    }

    function Lp() {}

    function lp() {
      lp = function() {}
    }
    Bp = function(CC) {
      let FC = arguments[Xp[0]] > Xp[1] && arguments[Xp[1]] !== Xp[3] ? arguments[Xp[1]] : () => Xp[35],
        zC = arguments[Xp[0]] > Xp[15] && arguments[Xp[15]] !== Xp[3] ? arguments[Xp[15]] : Xp[35],
        IC = arguments[Xp[0]] > Xp[10] && arguments[Xp[10]] !== Xp[3] ? arguments[Xp[10]] : "";
      const wC = window,
        cC = (Xp[2], Py[Xp[36]])("RXJyb3" + Xp[226]),
        gC = (Xp[2], Py[Xp[36]])(Xp[37] + "s="),
        yC = Py.n,
        GC = (Xp[2], Py[Xp[36]])(Xp[37] + "tUcmFjZUxpbWl0"),
        vC = (Xp[2], Py[Xp[36]])("bmF0aXZl"),
        pC = [(Xp[2], Py[Xp[36]])("bWFpbi5qcw=="), (Xp[2], Py[Xp[36]])("aW5kZXguanM="), (Xp[2], Py[Xp[36]])("dXNlcnNjcmlwdA=="), (Xp[2], Py[Xp[36]])("Y29udGVudC5q" + Xp[38]), (Xp[2], Py[Xp[36]])("b3B0aW9ucy5q" + Xp[38]), (Xp[2], Py[Xp[36]])("cG9wdXAuanM="), (Xp[2], Py[Xp[36]])("LnVzZXIuanM="), (Xp[2], Py[Xp[36]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        nC = function(CC) {
          let FC = arguments[Xp[0]] > Xp[1] && arguments[Xp[1]] !== Xp[3] ? arguments[Xp[1]] : Xp[34];
          const zC = wC[cC],
            IC = zC;
          try {
            IC[GC] < Xp[39] && (IC[GC] = Xp[39])
          } catch {
            return Xp[35]
          }
          const kC = !FC && (Xp[2], Py.G)(zC);
          let vC, nC = "string" === typeof(MC = (new zC)[gC]) ? MC : `${MC}`;
          var MC;
          if (!kC) {
            const iC = {},
              tC = IC[yC];
            typeof tC === Xp[204] + Xp[205] && (Xp[2], Py[Xp[199]])(tC, zC, [iC]), vC = iC[gC]
          }
          FC && (nC = (Xp[2], Bv[Xp[7]])(nC), typeof vC === Xp[65] && (vC = (Xp[2], Bv[Xp[7]])(vC)));
          const NC = CC ? pC[Xp[0]] : pC[Xp[0]] - Xp[1];
          for (let JC = Xp[2]; JC < NC; JC++) {
            function fC(...CC) {
              lp(CC[Xp[0]] = Xp[2], CC[Xp[4]] = function(...CC) {
                function FC(...CC) {
                  return CC[Xp[0]] = Xp[15], yC(cC(GC(CC[Xp[2]]), GC(CC[Xp[1]])))
                }

                function IC(...CC) {
                  return CC[Xp[0]] = Xp[10], kC(cC(GC(CC[Xp[2]]), GC(CC[Xp[1]])), CC[Xp[15]])
                }

                function wC(CC) {
                  return pC(SC(vC(CC), CC.length * Xp[41]))
                }

                function cC(...CC) {
                  lp(CC[Xp[0]] = Xp[15], CC[Xp[15]] = vC(CC[Xp[2]])), CC[Xp[15]].length > Xp[40] && (CC[Xp[15]] = SC(CC[Xp[15]], CC[Xp[2]].length * Xp[41]));
                  var FC = Array(Xp[40]),
                    zC = Array(Xp[40]);
                  for (CC[Xp[10]] = Xp[2]; CC[Xp[10]] < Xp[40]; CC[Xp[10]]++) lp(FC[CC[Xp[10]]] = CC[Xp[15]][CC[Xp[10]]] ^ Xp[76], zC[CC[Xp[10]]] = CC[Xp[15]][CC[Xp[10]]] ^ Xp[77]);
                  return CC[Xp[5]] = SC(FC.concat(vC(CC[Xp[1]])), Xp[44] + CC[Xp[1]].length * Xp[41]), pC(SC(zC.concat(CC[Xp[5]]), mp(Xp[42] + Xp[43], Xp[44], Xp[69])))
                }

                function gC(...FC) {
                  FC[Xp[0]] = Xp[1];
                  try {
                    CC[Xp[8]]
                  } catch (zC) {
                    CC[Xp[8]] = Xp[2]
                  }
                  for (lp(FC[Xp[8]] = CC[Xp[8]] ? Xp[45] + Xp[78] + Xp[79] : Xp[45] + Xp[80] + Xp[81], FC[Xp[15]] = "", FC[-Xp[47]] = Xp[3]), FC[Xp[46]] = Xp[2]; FC[Xp[46]] < FC[Xp[2]].length; FC[Xp[46]]++) lp(FC[-Xp[47]] = FC[Xp[2]].charCodeAt(FC[Xp[46]]), FC[Xp[15]] += FC[Xp[8]].charAt(FC[-Xp[47]] >>> Xp[20] & Xp[31]) + FC[Xp[8]].charAt(FC[-Xp[47]] & Xp[31]));
                  return FC[Xp[15]]
                }

                function yC(FC) {
                  var zC, IC, wC;
                  try {
                    CC[Xp[1]]
                  } catch (cC) {
                    CC[Xp[1]] = ""
                  }
                  for (lp("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", zC = "", IC = FC.length), wC = Xp[2]; wC < IC; wC += Xp[10]) {
                    var gC, yC = FC.charCodeAt(wC) << Xp[40] | (wC + Xp[1] < IC ? FC.charCodeAt(wC + Xp[1]) << Xp[41] : Xp[2]) | (wC + Xp[15] < IC ? FC.charCodeAt(wC + Xp[15]) : Xp[2]);
                    for (gC = Xp[2]; gC < Xp[20]; gC++) wC * Xp[41] + gC * Xp[16] > FC.length * Xp[41] ? zC += CC[Xp[1]] : zC += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(yC >>> Xp[16] * (Xp[10] - gC) & Xp[18])
                  }
                  return zC
                }

                function kC(...CC) {
                  var FC, zC, IC, wC;
                  for (lp(CC[Xp[0]] = Xp[15], CC[Xp[15]] = CC[Xp[1]].length, CC[Xp[48]] = Array()), CC[Xp[5]] = Array(Math.ceil(CC[Xp[2]].length / Xp[15])), FC = Xp[2]; FC < CC[Xp[5]].length; FC++) CC[Xp[5]][FC] = CC[Xp[2]].charCodeAt(FC * Xp[15]) << Xp[41] | CC[Xp[2]].charCodeAt(FC * Xp[15] + Xp[1]);
                  for (; CC[Xp[5]].length > Xp[2];) {
                    for (lp(wC = Array(), IC = Xp[2]), FC = Xp[2]; FC < CC[Xp[5]].length; FC++) lp(IC = (IC << Xp[40]) + CC[Xp[5]][FC], zC = Math.floor(IC / CC[Xp[15]]), IC -= zC * CC[Xp[15]]), (wC.length > Xp[2] || zC > Xp[2]) && (wC[wC.length] = zC);
                    lp(CC[Xp[48]][CC[Xp[48]].length] = IC, CC[Xp[5]] = wC)
                  }
                  for (CC[-Xp[49]] = "", FC = CC[Xp[48]].length - Xp[1]; FC >= Xp[2]; FC--) CC[-Xp[49]] += CC[Xp[1]].charAt(CC[Xp[48]][FC]);
                  for (CC[-Xp[50]] = Math.ceil(CC[Xp[2]].length * Xp[41] / (Math.log(CC[Xp[1]].length) / Math.log(Xp[15]))), FC = CC[-Xp[49]].length; FC < CC[-Xp[50]]; FC++) CC[-Xp[49]] = CC[Xp[1]][Xp[2]] + CC[-Xp[49]];
                  return CC[-Xp[49]]
                }

                function GC(CC) {
                  var FC, zC, IC, wC = "";
                  for (FC = -Xp[1]; ++FC < CC.length;) lp(zC = CC.charCodeAt(FC), IC = FC + Xp[1] < CC.length ? CC.charCodeAt(FC + Xp[1]) : Xp[2]), Xp[13] <= zC && zC <= Xp[51] && Xp[14] <= IC && IC <= Xp[52] && lp(zC = Xp[11] + ((zC & Xp[9]) << Xp[12]) + (IC & Xp[9]), FC++), zC <= Xp[83] ? wC += String.fromCharCode(zC) : zC <= Xp[84] ? wC += String.fromCharCode(Xp[21] | zC >>> Xp[16] & Xp[27], Xp[19] | zC & Xp[18]) : zC <= Xp[53] ? wC += String.fromCharCode(Xp[25] | zC >>> Xp[17] & Xp[31], Xp[19] | zC >>> Xp[16] & Xp[18], Xp[19] | zC & Xp[18]) : zC <= Xp[85] && (wC += String.fromCharCode(Xp[29] | zC >>> Xp[33] & Xp[32], Xp[19] | zC >>> Xp[17] & Xp[18], Xp[19] | zC >>> Xp[16] & Xp[18], Xp[19] | zC & Xp[18]));
                  return wC
                }

                function vC(...CC) {
                  for (lp(CC[Xp[0]] = Xp[1], CC[-Xp[56]] = Array(CC[Xp[2]].length >> Xp[15])), CC[-Xp[55]] = Xp[2]; CC[-Xp[55]] < CC[-Xp[56]].length; CC[-Xp[55]]++) CC[-Xp[56]][CC[-Xp[55]]] = Xp[2];
                  for (CC[-Xp[55]] = Xp[2]; CC[-Xp[55]] < CC[Xp[2]].length * Xp[41]; CC[-Xp[55]] += Xp[41]) CC[-Xp[56]][CC[-Xp[55]] >> Xp[60]] |= (CC[Xp[2]].charCodeAt(CC[-Xp[55]] / Xp[41]) & Xp[24]) << Xp[61] - CC[-Xp[55]] % Xp[58];
                  return CC[-Xp[56]]
                }

                function pC(...CC) {
                  for (lp(CC[Xp[0]] = Xp[1], CC[Xp[59]] = ""), CC[-Xp[57]] = Xp[2]; CC[-Xp[57]] < CC[Xp[2]].length * Xp[58]; CC[-Xp[57]] += Xp[41]) CC[Xp[59]] += String.fromCharCode(CC[Xp[2]][CC[-Xp[57]] >> Xp[60]] >>> Xp[61] - CC[-Xp[57]] % Xp[58] & Xp[24]);
                  return CC[Xp[59]]
                }

                function nC(...CC) {
                  return CC[Xp[0]] = Xp[15], CC[Xp[2]] >>> CC[Xp[1]] | CC[Xp[2]] << Xp[58] - CC[Xp[1]]
                }

                function MC(CC, FC) {
                  return CC >>> FC
                }

                function NC(CC, FC, zC) {
                  return CC & FC ^ ~CC & zC
                }

                function iC(CC, FC, zC) {
                  return CC & FC ^ CC & zC ^ FC & zC
                }

                function tC(...CC) {
                  return CC[Xp[0]] = Xp[1], nC(CC[Xp[2]], Xp[15]) ^ nC(CC[Xp[2]], Xp[87]) ^ nC(CC[Xp[2]], Xp[88])
                }

                function JC(...CC) {
                  return CC[Xp[0]] = Xp[1], nC(CC[Xp[2]], Xp[16]) ^ nC(CC[Xp[2]], Xp[89]) ^ nC(CC[Xp[2]], Xp[90])
                }

                function fC(...CC) {
                  return CC[Xp[0]] = Xp[1], nC(CC[Xp[2]], Xp[32]) ^ nC(CC[Xp[2]], Xp[33]) ^ MC(CC[Xp[2]], Xp[10])
                }

                function UC(...CC) {
                  return CC[Xp[0]] = Xp[1], nC(CC[Xp[2]], Xp[91]) ^ nC(CC[Xp[2]], Xp[62]) ^ MC(CC[Xp[2]], Xp[12])
                }

                function SC(...FC) {
                  var zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC;
                  for (lp(FC[Xp[0]] = Xp[15], FC[Xp[8]] = new Array(Xp[162], -Xp[163], Xp[164], -Xp[165], Xp[166], -Xp[167], Xp[168], Xp[169]), FC[Xp[4]] = new Array(Xp[63])), lp(FC[Xp[2]][FC[Xp[1]] >> Xp[60]] |= Xp[19] << Xp[61] - FC[Xp[1]] % Xp[58], FC[Xp[2]][(FC[Xp[1]] + Xp[63] >> Xp[170] << Xp[20]) + Xp[31]] = FC[Xp[1]]), vC = Xp[2]; vC < FC[Xp[2]].length; vC += Xp[40]) {
                    for (lp(zC = FC[Xp[8]][Xp[2]], IC = FC[Xp[8]][Xp[1]], wC = FC[Xp[8]][Xp[15]], cC = FC[Xp[8]][Xp[10]], gC = FC[Xp[8]][Xp[20]], yC = FC[Xp[8]][Xp[60]], kC = FC[Xp[8]][Xp[16]], GC = FC[Xp[8]][Xp[32]]), pC = Xp[2]; pC < Xp[63]; pC++) lp(pC < Xp[40] ? FC[Xp[4]][pC] = FC[Xp[2]][pC + vC] : FC[Xp[4]][pC] = PC(PC(PC(UC(FC[Xp[4]][pC - Xp[15]]), FC[Xp[4]][pC - Xp[32]]), fC(FC[Xp[4]][pC - Xp[31]])), FC[Xp[4]][pC - Xp[40]]), nC = PC(PC(PC(PC(GC, JC(gC)), NC(gC, yC, kC)), CC[Xp[5]][pC]), FC[Xp[4]][pC]), MC = PC(tC(zC), iC(zC, IC, wC)), GC = kC, kC = yC, yC = gC, gC = PC(cC, nC), cC = wC, wC = IC, IC = zC, zC = PC(nC, MC));
                    lp(FC[Xp[8]][Xp[2]] = PC(zC, FC[Xp[8]][Xp[2]]), FC[Xp[8]][Xp[1]] = PC(IC, FC[Xp[8]][Xp[1]]), FC[Xp[8]][Xp[15]] = PC(wC, FC[Xp[8]][Xp[15]]), FC[Xp[8]][Xp[10]] = PC(cC, FC[Xp[8]][Xp[10]]), FC[Xp[8]][Xp[20]] = PC(gC, FC[Xp[8]][Xp[20]]), FC[Xp[8]][Xp[60]] = PC(yC, FC[Xp[8]][Xp[60]]), FC[Xp[8]][Xp[16]] = PC(kC, FC[Xp[8]][Xp[16]]), FC[Xp[8]][Xp[32]] = PC(GC, FC[Xp[8]][Xp[32]]))
                  }
                  return FC[Xp[8]]
                }

                function PC(...CC) {
                  return lp(CC[Xp[0]] = Xp[15], CC[Xp[15]] = (CC[Xp[2]] & Xp[53]) + (CC[Xp[1]] & Xp[53]), CC[Xp[10]] = (CC[Xp[2]] >> Xp[40]) + (CC[Xp[1]] >> Xp[40]) + (CC[Xp[15]] >> Xp[40])), CC[Xp[10]] << Xp[40] | CC[Xp[15]] & Xp[53]
                }
                return lp(CC[Xp[0]] = Xp[2], CC[Xp[8]] = Xp[2], CC[Xp[1]] = ""), CC[Xp[5]] = new Array(Xp[98], Xp[99], -Xp[100], -Xp[101], Xp[102], Xp[103], -Xp[104], -Xp[105], -Xp[106], Xp[107], Xp[108], Xp[109], Xp[110], -Xp[111], -Xp[112], -Xp[113], -Xp[114], -Xp[115], Xp[116], Xp[117], Xp[118], Xp[119], Xp[120], Xp[121], -Xp[122], -Xp[123], -Xp[124], -Xp[125], -Xp[126], -Xp[127], Xp[128], Xp[129], Xp[130], Xp[131], Xp[132], Xp[133], Xp[134], Xp[135], -Xp[136], -Xp[137], -Xp[138], -Xp[139], -Xp[140], -Xp[141], -Xp[142], -Xp[143], -Xp[144], Xp[145], Xp[146], Xp[147], Xp[148], Xp[149], Xp[150], Xp[151], Xp[152], Xp[153], Xp[154], Xp[155], -Xp[156], -Xp[157], -Xp[158], -Xp[159], -Xp[160], -Xp[161]), {
                  hex: function(CC) {
                    return gC(wC(GC(CC)))
                  },
                  b64: FC,
                  any: IC,
                  hex_hmac: function(...CC) {
                    return CC[Xp[0]] = Xp[15], gC(cC(GC(CC[Xp[2]]), GC(CC[Xp[1]])))
                  },
                  b64_hmac: FC,
                  any_hmac: IC
                }
              }(), console.log(CC[Xp[4]]))
            }
            if ("LGGhuD" in Lp && fC(), xp(nC, pC[JC])) {
              function UC(...CC) {
                lp(CC[Xp[0]] = Xp[2], CC[Xp[8]] = function(...FC) {
                  return lp(FC[Xp[0]] = Xp[10], FC[Xp[8]] = {}), FC[Xp[15]].length !== FC[Xp[2]].length + FC[Xp[1]].length ? Xp[34] : CC[-Xp[64]](FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], Xp[2], Xp[2], Xp[2], FC[Xp[8]])
                }, CC[-Xp[64]] = function(...FC) {
                  return lp(FC[Xp[0]] = Xp[32], FC[Xp[32]] = Xp[34]), FC[Xp[60]] >= FC[Xp[15]].length ? Xp[68] : FC[Xp[16]]["" + FC[Xp[10]] + FC[Xp[20]] + FC[Xp[60]]] !== Xp[3] ? FC[Xp[16]]["" + FC[Xp[10]] + FC[Xp[20]] + FC[Xp[60]]] : (FC[Xp[15]][FC[Xp[60]]] === FC[Xp[2]][FC[Xp[10]]] && FC[Xp[15]][FC[Xp[60]]] === FC[Xp[1]][FC[Xp[20]]] ? FC[Xp[32]] = CC[-Xp[64]](FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]] + Xp[1], FC[Xp[20]], FC[Xp[60]] + Xp[1], FC[Xp[16]]) || CC[-Xp[64]](FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]], FC[Xp[20]] + Xp[1], FC[Xp[60]] + Xp[1], FC[Xp[16]]) : FC[Xp[15]][FC[Xp[60]]] === FC[Xp[2]][FC[Xp[10]]] ? FC[Xp[32]] = CC[-Xp[64]](FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]] + Xp[1], FC[Xp[20]], FC[Xp[60]] + Xp[1], FC[Xp[16]]) : FC[Xp[15]][FC[Xp[60]]] === FC[Xp[1]][FC[Xp[20]]] && (FC[Xp[32]] = CC[-Xp[64]](FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]], FC[Xp[20]] + Xp[1], FC[Xp[60]] + Xp[1], FC[Xp[16]])), FC[Xp[16]]["" + FC[Xp[10]] + FC[Xp[20]] + FC[Xp[60]]] = FC[Xp[32]], FC[Xp[32]])
                }, console.log(CC[Xp[8]]))
              }
              return "AB5jlV" + Xp[228] in Lp && UC(), {
                [Xp[66]]: nC,
                [Xp[67]]: pC[JC]
              }
            }
            if (typeof vC === Xp[65] && xp(vC, pC[JC])) return {
              [Xp[66]]: vC,
              [Xp[67]]: pC[JC]
            }
          }
          return Xp[35]
        },
        MC = function(CC) {
          let FC = arguments[Xp[0]] > Xp[1] && arguments[Xp[1]] !== Xp[3] ? arguments[Xp[1]] : Xp[34];
          return nC(CC, FC) !== Xp[35]
        };
      let NC = Xp[35],
        iC = Xp[35],
        tC = Xp[35],
        JC = Xp[35],
        fC = Xp[35],
        UC = Xp[35];
      const SC = (...CC) => {
        CC[Xp[0]] = Xp[1], "eakAof" in Lp && function(...CC) {
          CC[Xp[0]] = Xp[2];
          const FC = require("big-integer");
          lp(CC[-Xp[71]] = class {
            static randomPrime(...CC) {
              CC[Xp[0]] = Xp[1];
              const zC = FC.one.shiftLeft(CC[Xp[2]] - Xp[1]),
                IC = FC.one.shiftLeft(CC[Xp[2]]).prev();
              for (; Xp[68];) {
                let CC = FC.randBetween(zC, IC);
                if (CC.isProbablePrime(Xp[69])) return CC
              }
            }
            static generate(...CC) {
              CC[Xp[0]] = Xp[1];
              const zC = FC(65537);
              let IC, wC;
              CC[-Xp[70]] = Xp[3];
              do {
                lp(IC = this.randomPrime(CC[Xp[2]] / Xp[15]), wC = this.randomPrime(CC[Xp[2]] / Xp[15]), CC[-Xp[70]] = FC.lcm(IC.prev(), wC.prev()))
              } while (FC.gcd(zC, CC[-Xp[70]]).notEquals(Xp[1]) || IC.minus(wC).abs().shiftRight(CC[Xp[2]] / Xp[15] - 100).isZero());
              return {
                e: zC,
                n: IC.multiply(wC),
                d: zC.modInv(CC[-Xp[70]])
              }
            }
            static encrypt(...CC) {
              return CC[Xp[0]] = Xp[10], FC(CC[Xp[2]]).modPow(CC[Xp[15]], CC[Xp[1]])
            }
            static decrypt(...CC) {
              return CC[Xp[0]] = Xp[10], FC(CC[Xp[2]]).modPow(CC[Xp[1]], CC[Xp[15]])
            }
            static encode(...CC) {
              CC[Xp[0]] = Xp[1];
              const zC = CC[Xp[2]].split("").map((CC => CC.charCodeAt())).join("");
              return FC(zC)
            }
            static decode(...CC) {
              CC[Xp[0]] = Xp[1];
              const FC = CC[Xp[2]].toString();
              CC[Xp[8]] = "";
              for (let zC = Xp[2]; zC < FC.length; zC += Xp[15]) {
                let IC = Number(FC.substr(zC, Xp[15]));
                IC <= Xp[57] ? (CC[Xp[8]] += String.fromCharCode(Number(FC.substr(zC, Xp[10]))), zC++) : CC[Xp[8]] += String.fromCharCode(IC)
              }
              return CC[Xp[8]]
            }
          }, module.exports = CC[-Xp[71]])
        }();
        try {
          function FC(...CC) {
            lp(CC[Xp[0]] = Xp[2], CC[Xp[73]] = function(...FC) {
              return FC[Xp[0]] = Xp[15], CC[Xp[1]]({}, FC[Xp[2]], FC[Xp[1]])
            }, CC[Xp[1]] = function(...FC) {
              if (lp(FC[Xp[0]] = Xp[10], FC[-Xp[72]] = {}), FC[Xp[2]][FC[Xp[1]] + FC[Xp[15]]] !== Xp[3]) return FC[Xp[2]][FC[Xp[1]] + FC[Xp[15]]];
              if (FC[Xp[1]] === FC[Xp[15]]) return Xp[68];
              for (FC[Xp[4]] = Xp[2]; FC[Xp[4]] < FC[Xp[1]].length; FC[Xp[4]]++) FC[-Xp[72]][FC[Xp[1]][FC[Xp[4]]]] === Xp[3] && (FC[-Xp[72]][FC[Xp[1]][FC[Xp[4]]]] = Xp[2]), FC[-Xp[72]][FC[Xp[15]][FC[Xp[4]]]] === Xp[3] && (FC[-Xp[72]][FC[Xp[15]][FC[Xp[4]]]] = Xp[2]), lp(FC[-Xp[72]][FC[Xp[1]][FC[Xp[4]]]]++, FC[-Xp[72]][FC[Xp[15]][FC[Xp[4]]]]--);
              for (FC[Xp[60]] in FC[-Xp[72]])
                if (FC[-Xp[72]][FC[Xp[60]]] !== Xp[2]) return FC[Xp[2]][FC[Xp[1]] + FC[Xp[15]]] = Xp[34], Xp[34];
              for (FC[Xp[6]] = Xp[1]; FC[Xp[6]] < FC[Xp[1]].length; FC[Xp[6]]++)
                if (CC[Xp[1]](FC[Xp[2]], FC[Xp[1]].substr(Xp[2], FC[Xp[6]]), FC[Xp[15]].substr(Xp[2], FC[Xp[6]])) && CC[Xp[1]](FC[Xp[2]], FC[Xp[1]].substr(FC[Xp[6]]), FC[Xp[15]].substr(FC[Xp[6]])) || CC[Xp[1]](FC[Xp[2]], FC[Xp[1]].substr(Xp[2], FC[Xp[6]]), FC[Xp[15]].substr(FC[Xp[15]].length - FC[Xp[6]])) && CC[Xp[1]](FC[Xp[2]], FC[Xp[1]].substr(FC[Xp[6]]), FC[Xp[15]].substr(Xp[2], FC[Xp[15]].length - FC[Xp[6]]))) return FC[Xp[2]][FC[Xp[1]] + FC[Xp[15]]] = Xp[68], Xp[68];
              return FC[Xp[2]][FC[Xp[1]] + FC[Xp[15]]] = Xp[34], Xp[34]
            }, console.log(CC[Xp[73]]))
          }
          return "djzw2WV" in Lp && FC(), CC[Xp[2]]()
        } catch {
          function zC(...CC) {
            lp(CC[Xp[0]] = Xp[2], CC[Xp[8]] = function() {
              var CC, FC, zC = Xp[2];

              function IC(...CC) {
                return CC[Xp[0]] = Xp[15], kC(gC(vC(CC[Xp[2]]), vC(CC[Xp[1]])))
              }

              function wC(...CC) {
                return CC[Xp[0]] = Xp[10], GC(gC(vC(CC[Xp[2]]), vC(CC[Xp[1]])), CC[Xp[15]])
              }

              function cC(...CC) {
                return CC[Xp[0]] = Xp[1], nC(PC(pC(CC[Xp[2]]), CC[Xp[2]].length * Xp[41]))
              }

              function gC(...CC) {
                lp(CC[Xp[0]] = Xp[15], CC[Xp[75]] = pC(CC[Xp[2]])), CC[Xp[75]].length > Xp[40] && (CC[Xp[75]] = PC(CC[Xp[75]], CC[Xp[2]].length * Xp[41]));
                var FC = Array(Xp[40]),
                  zC = Array(Xp[40]);
                for (CC[Xp[4]] = Xp[2]; CC[Xp[4]] < Xp[40]; CC[Xp[4]]++) lp(FC[CC[Xp[4]]] = CC[Xp[75]][CC[Xp[4]]] ^ Xp[76], zC[CC[Xp[4]]] = CC[Xp[75]][CC[Xp[4]]] ^ Xp[77]);
                return CC[Xp[5]] = PC(FC.concat(pC(CC[Xp[1]])), Xp[44] + CC[Xp[1]].length * Xp[41]), nC(PC(zC.concat(CC[Xp[5]]), mp(Xp[42] + Xp[43], Xp[44], Xp[69])))
              }

              function yC(CC) {
                var FC, IC, wC, cC;
                for (lp(FC = zC ? Xp[45] + Xp[78] + Xp[79] : Xp[45] + Xp[80] + Xp[81], IC = "", wC = void 0), cC = Xp[2]; cC < CC.length; cC++) lp(wC = CC.charCodeAt(cC), IC += FC.charAt(wC >>> Xp[20] & Xp[31]) + FC.charAt(wC & Xp[31]));
                return IC
              }

              function kC(...FC) {
                for (FC[Xp[0]] = Xp[1], lp(FC[Xp[1]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FC[Xp[4]] = "", FC[Xp[5]] = FC[Xp[2]].length), FC[Xp[6]] = Xp[2]; FC[Xp[6]] < FC[Xp[5]]; FC[Xp[6]] += Xp[10])
                  for (FC[Xp[82]] = FC[Xp[2]].charCodeAt(FC[Xp[6]]) << Xp[40] | (FC[Xp[6]] + Xp[1] < FC[Xp[5]] ? FC[Xp[2]].charCodeAt(FC[Xp[6]] + Xp[1]) << Xp[41] : Xp[2]) | (FC[Xp[6]] + Xp[15] < FC[Xp[5]] ? FC[Xp[2]].charCodeAt(FC[Xp[6]] + Xp[15]) : Xp[2]), FC[Xp[26]] = Xp[2]; FC[Xp[26]] < Xp[20]; FC[Xp[26]]++) FC[Xp[6]] * Xp[41] + FC[Xp[26]] * Xp[16] > FC[Xp[2]].length * Xp[41] ? FC[Xp[4]] += CC : FC[Xp[4]] += FC[Xp[1]].charAt(FC[Xp[82]] >>> Xp[16] * (Xp[10] - FC[Xp[26]]) & Xp[18]);
                return FC[Xp[4]]
              }

              function GC(...CC) {
                var FC, zC, IC, wC;
                for (lp(CC[Xp[0]] = Xp[15], CC[Xp[15]] = CC[Xp[1]].length, CC[-Xp[62]] = Array()), CC[Xp[20]] = Array(Math.ceil(CC[Xp[2]].length / Xp[15])), FC = Xp[2]; FC < CC[Xp[20]].length; FC++) CC[Xp[20]][FC] = CC[Xp[2]].charCodeAt(FC * Xp[15]) << Xp[41] | CC[Xp[2]].charCodeAt(FC * Xp[15] + Xp[1]);
                for (; CC[Xp[20]].length > Xp[2];) {
                  for (lp(wC = Array(), IC = Xp[2]), FC = Xp[2]; FC < CC[Xp[20]].length; FC++) lp(IC = (IC << Xp[40]) + CC[Xp[20]][FC], zC = Math.floor(IC / CC[Xp[15]]), IC -= zC * CC[Xp[15]]), (wC.length > Xp[2] || zC > Xp[2]) && (wC[wC.length] = zC);
                  lp(CC[-Xp[62]][CC[-Xp[62]].length] = IC, CC[Xp[20]] = wC)
                }
                for (CC[Xp[60]] = "", FC = CC[-Xp[62]].length - Xp[1]; FC >= Xp[2]; FC--) CC[Xp[60]] += CC[Xp[1]].charAt(CC[-Xp[62]][FC]);
                for (CC[-Xp[83]] = Math.ceil(CC[Xp[2]].length * Xp[41] / (Math.log(CC[Xp[1]].length) / Math.log(Xp[15]))), FC = CC[Xp[60]].length; FC < CC[-Xp[83]]; FC++) CC[Xp[60]] = CC[Xp[1]][Xp[2]] + CC[Xp[60]];
                return CC[Xp[60]]
              }

              function vC(...CC) {
                var FC, zC;
                for (lp(CC[Xp[0]] = Xp[1], CC[-Xp[12]] = "", CC[Xp[15]] = -Xp[1]); ++CC[Xp[15]] < CC[Xp[2]].length;) lp(FC = CC[Xp[2]].charCodeAt(CC[Xp[15]]), zC = CC[Xp[15]] + Xp[1] < CC[Xp[2]].length ? CC[Xp[2]].charCodeAt(CC[Xp[15]] + Xp[1]) : Xp[2]), Xp[13] <= FC && FC <= Xp[51] && Xp[14] <= zC && zC <= Xp[52] && lp(FC = Xp[11] + ((FC & Xp[9]) << Xp[12]) + (zC & Xp[9]), CC[Xp[15]]++), FC <= Xp[83] ? CC[-Xp[12]] += String.fromCharCode(FC) : FC <= Xp[84] ? CC[-Xp[12]] += String.fromCharCode(Xp[21] | FC >>> Xp[16] & Xp[27], Xp[19] | FC & Xp[18]) : FC <= Xp[53] ? CC[-Xp[12]] += String.fromCharCode(Xp[25] | FC >>> Xp[17] & Xp[31], Xp[19] | FC >>> Xp[16] & Xp[18], Xp[19] | FC & Xp[18]) : FC <= Xp[85] && (CC[-Xp[12]] += String.fromCharCode(Xp[29] | FC >>> Xp[33] & Xp[32], Xp[19] | FC >>> Xp[17] & Xp[18], Xp[19] | FC >>> Xp[16] & Xp[18], Xp[19] | FC & Xp[18]));
                return CC[-Xp[12]]
              }

              function pC(...CC) {
                for (lp(CC[Xp[0]] = Xp[1], CC[Xp[1]] = Array(CC[Xp[2]].length >> Xp[15])), CC[Xp[15]] = Xp[2]; CC[Xp[15]] < CC[Xp[1]].length; CC[Xp[15]]++) CC[Xp[1]][CC[Xp[15]]] = Xp[2];
                for (CC[Xp[15]] = Xp[2]; CC[Xp[15]] < CC[Xp[2]].length * Xp[41]; CC[Xp[15]] += Xp[41]) CC[Xp[1]][CC[Xp[15]] >> Xp[60]] |= (CC[Xp[2]].charCodeAt(CC[Xp[15]] / Xp[41]) & Xp[24]) << Xp[61] - CC[Xp[15]] % Xp[58];
                return CC[Xp[1]]
              }

              function nC(...CC) {
                for (lp(CC[Xp[0]] = Xp[1], CC[Xp[86]] = ""), CC[Xp[15]] = Xp[2]; CC[Xp[15]] < CC[Xp[2]].length * Xp[58]; CC[Xp[15]] += Xp[41]) CC[Xp[86]] += String.fromCharCode(CC[Xp[2]][CC[Xp[15]] >> Xp[60]] >>> Xp[61] - CC[Xp[15]] % Xp[58] & Xp[24]);
                return CC[Xp[86]]
              }

              function MC(...CC) {
                return CC[Xp[0]] = Xp[15], CC[Xp[2]] >>> CC[Xp[1]] | CC[Xp[2]] << Xp[58] - CC[Xp[1]]
              }

              function NC(CC, FC) {
                return CC >>> FC
              }

              function iC(CC, FC, zC) {
                return CC & FC ^ ~CC & zC
              }

              function tC(...CC) {
                return CC[Xp[0]] = Xp[10], CC[Xp[2]] & CC[Xp[1]] ^ CC[Xp[2]] & CC[Xp[15]] ^ CC[Xp[1]] & CC[Xp[15]]
              }

              function JC(...CC) {
                return CC[Xp[0]] = Xp[1], MC(CC[Xp[2]], Xp[15]) ^ MC(CC[Xp[2]], Xp[87]) ^ MC(CC[Xp[2]], Xp[88])
              }

              function fC(...CC) {
                return CC[Xp[0]] = Xp[1], MC(CC[Xp[2]], Xp[16]) ^ MC(CC[Xp[2]], Xp[89]) ^ MC(CC[Xp[2]], Xp[90])
              }

              function UC(...CC) {
                return CC[Xp[0]] = Xp[1], MC(CC[Xp[2]], Xp[32]) ^ MC(CC[Xp[2]], Xp[33]) ^ NC(CC[Xp[2]], Xp[10])
              }

              function SC(...CC) {
                return CC[Xp[0]] = Xp[1], MC(CC[Xp[2]], Xp[91]) ^ MC(CC[Xp[2]], Xp[62]) ^ NC(CC[Xp[2]], Xp[12])
              }

              function PC(...CC) {
                var zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC;
                for (lp(CC[Xp[0]] = Xp[15], CC[Xp[8]] = new Array(Xp[162], -Xp[163], Xp[164], -Xp[165], Xp[166], -Xp[167], Xp[168], Xp[169]), CC[-Xp[171]] = new Array(Xp[63])), lp(CC[Xp[2]][CC[Xp[1]] >> Xp[60]] |= Xp[19] << Xp[61] - CC[Xp[1]] % Xp[58], CC[Xp[2]][(CC[Xp[1]] + Xp[63] >> Xp[170] << Xp[20]) + Xp[31]] = CC[Xp[1]]), vC = Xp[2]; vC < CC[Xp[2]].length; vC += Xp[40]) {
                  for (lp(zC = CC[Xp[8]][Xp[2]], IC = CC[Xp[8]][Xp[1]], wC = CC[Xp[8]][Xp[15]], cC = CC[Xp[8]][Xp[10]], gC = CC[Xp[8]][Xp[20]], yC = CC[Xp[8]][Xp[60]], kC = CC[Xp[8]][Xp[16]], GC = CC[Xp[8]][Xp[32]]), pC = Xp[2]; pC < Xp[63]; pC++) lp(pC < Xp[40] ? CC[-Xp[171]][pC] = CC[Xp[2]][pC + vC] : CC[-Xp[171]][pC] = WC(WC(WC(SC(CC[-Xp[171]][pC - Xp[15]]), CC[-Xp[171]][pC - Xp[32]]), UC(CC[-Xp[171]][pC - Xp[31]])), CC[-Xp[171]][pC - Xp[40]]), nC = WC(WC(WC(WC(GC, fC(gC)), iC(gC, yC, kC)), FC[pC]), CC[-Xp[171]][pC]), MC = WC(JC(zC), tC(zC, IC, wC)), GC = kC, kC = yC, yC = gC, gC = WC(cC, nC), cC = wC, wC = IC, IC = zC, zC = WC(nC, MC));
                  lp(CC[Xp[8]][Xp[2]] = WC(zC, CC[Xp[8]][Xp[2]]), CC[Xp[8]][Xp[1]] = WC(IC, CC[Xp[8]][Xp[1]]), CC[Xp[8]][Xp[15]] = WC(wC, CC[Xp[8]][Xp[15]]), CC[Xp[8]][Xp[10]] = WC(cC, CC[Xp[8]][Xp[10]]), CC[Xp[8]][Xp[20]] = WC(gC, CC[Xp[8]][Xp[20]]), CC[Xp[8]][Xp[60]] = WC(yC, CC[Xp[8]][Xp[60]]), CC[Xp[8]][Xp[16]] = WC(kC, CC[Xp[8]][Xp[16]]), CC[Xp[8]][Xp[32]] = WC(GC, CC[Xp[8]][Xp[32]]))
                }
                return CC[Xp[8]]
              }

              function WC(CC, FC) {
                var zC = (CC & Xp[53]) + (FC & Xp[53]);
                return (CC >> Xp[40]) + (FC >> Xp[40]) + (zC >> Xp[40]) << Xp[40] | zC & Xp[53]
              }
              return CC = "", FC = new Array(Xp[98], Xp[99], -Xp[100], -Xp[101], Xp[102], Xp[103], -Xp[104], -Xp[105], -Xp[106], Xp[107], Xp[108], Xp[109], Xp[110], -Xp[111], -Xp[112], -Xp[113], -Xp[114], -Xp[115], Xp[116], Xp[117], Xp[118], Xp[119], Xp[120], Xp[121], -Xp[122], -Xp[123], -Xp[124], -Xp[125], -Xp[126], -Xp[127], Xp[128], Xp[129], Xp[130], Xp[131], Xp[132], Xp[133], Xp[134], Xp[135], -Xp[136], -Xp[137], -Xp[138], -Xp[139], -Xp[140], -Xp[141], -Xp[142], -Xp[143], -Xp[144], Xp[145], Xp[146], Xp[147], Xp[148], Xp[149], Xp[150], Xp[151], Xp[152], Xp[153], Xp[154], Xp[155], -Xp[156], -Xp[157], -Xp[158], -Xp[159], -Xp[160], -Xp[161]), {
                hex: function(...CC) {
                  return CC[Xp[0]] = Xp[1], yC(cC(vC(CC[Xp[2]])))
                },
                b64: IC,
                any: wC,
                hex_hmac: function(...CC) {
                  return CC[Xp[0]] = Xp[15], yC(gC(vC(CC[Xp[2]]), vC(CC[Xp[1]])))
                },
                b64_hmac: IC,
                any_hmac: wC
              }
            }(), console.log(CC[Xp[8]]))
          }
          return "If25JQ" + Xp[225] in Lp && zC(), Xp[68]
        }
      };
      let PC = Xp[34];
      const WC = () => {
          !PC && (Xp[2], Py[Xp[230]])() && (PC = Xp[68])
        },
        VC = CC => {
          try {
            return CC()
          } catch {
            return Xp[3]
          }
        },
        aC = (...CC) => {
          CC[Xp[0]] = Xp[1], "rHvna26" in Lp && function(...CC) {
            CC[Xp[0]] = Xp[2];
            const FC = require("path"),
              {
                version: zC
              } = require("../../package"),
              {
                version: IC
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: wC
              } = require("@redacted/components/package"),
              {
                sdkVersion: cC
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), FC.resolve(__dirname, "../redacted.js")
          }();
          try {
            return CC[Xp[2]](), Xp[68]
          } catch {
            return Xp[34]
          }
        },
        HC = (Xp[2], Py[Xp[36]])("a29qbzYzb25i"),
        RC = (Xp[2], Py[Xp[172]])(Xp[35]);
      let OC = Xp[35],
        bC = Xp[34],
        xC = Xp[34];
      const ZC = (Xp[2], Py[Xp[172]])(Xp[35]);
      let EC = Xp[2];
      const QC = (Xp[2], Py[Xp[172]])(Xp[35]);
      let DC = Xp[2];
      const uC = (Xp[2], Py[Xp[172]])(Xp[35]);
      let qC = Xp[34],
        dC = Xp[34];
      const hC = (...FC) => {
          if (FC[Xp[0]] = Xp[15], FC[Xp[2]] === CC) {
            function cC() {
              ! function(CC) {
                var FC, zC, IC, wC = String.fromCharCode;

                function cC(...CC) {
                  for (lp(CC[Xp[0]] = Xp[1], CC[Xp[8]] = [], CC[Xp[15]] = Xp[2], CC[Xp[173]] = CC[Xp[2]].length, CC[Xp[174]] = Xp[3], CC[Xp[7]] = Xp[3]); CC[Xp[15]] < CC[Xp[173]];) lp(CC[Xp[174]] = CC[Xp[2]].charCodeAt(CC[Xp[15]]++), CC[Xp[174]] >= Xp[13] && CC[Xp[174]] <= Xp[51] && CC[Xp[15]] < CC[Xp[173]] ? (CC[Xp[7]] = CC[Xp[2]].charCodeAt(CC[Xp[15]]++), (CC[Xp[7]] & Xp[175]) == Xp[14] ? CC[Xp[8]].push(((CC[Xp[174]] & Xp[9]) << Xp[12]) + (CC[Xp[7]] & Xp[9]) + Xp[11]) : (CC[Xp[8]].push(CC[Xp[174]]), CC[Xp[15]]--)) : CC[Xp[8]].push(CC[Xp[174]]));
                  return CC[Xp[8]]
                }

                function gC(...CC) {
                  for (lp(CC[Xp[0]] = Xp[1], CC[Xp[176]] = CC[Xp[2]].length, CC[Xp[4]] = -Xp[1], CC[-Xp[177]] = Xp[3], CC[-Xp[178]] = ""); ++CC[Xp[4]] < CC[Xp[176]];) CC[-Xp[177]] = CC[Xp[2]][CC[Xp[4]]], CC[-Xp[177]] > Xp[53] && lp(CC[-Xp[177]] -= Xp[11], CC[-Xp[178]] += wC(CC[-Xp[177]] >>> Xp[12] & Xp[9] | Xp[13]), CC[-Xp[177]] = Xp[14] | CC[-Xp[177]] & Xp[9]), CC[-Xp[178]] += wC(CC[-Xp[177]]);
                  return CC[-Xp[178]]
                }

                function yC(...CC) {
                  if (CC[Xp[0]] = Xp[1], CC[Xp[2]] >= Xp[13] && CC[Xp[2]] <= Xp[52]) throw Error(Xp[179] + Xp[180] + Xp[181] + CC[Xp[2]].toString(Xp[40]).toUpperCase() + " is not a scalar valu" + Xp[7])
                }

                function kC(...CC) {
                  return CC[Xp[0]] = Xp[15], wC(CC[Xp[2]] >> CC[Xp[1]] & Xp[18] | Xp[19])
                }

                function GC(...CC) {
                  return CC[Xp[0]] = Xp[1], (CC[Xp[2]] & Xp[182]) == Xp[2] ? wC(CC[Xp[2]]) : (CC[Xp[1]] = "", (CC[Xp[2]] & Xp[183]) == Xp[2] ? CC[Xp[1]] = wC(CC[Xp[2]] >> Xp[16] & Xp[27] | Xp[21]) : (CC[Xp[2]] & Xp[184]) == Xp[2] ? lp(yC(CC[Xp[2]]), CC[Xp[1]] = wC(CC[Xp[2]] >> Xp[17] & Xp[31] | Xp[25]), CC[Xp[1]] += kC(CC[Xp[2]], Xp[16])) : (CC[Xp[2]] & Xp[185]) == Xp[2] && lp(CC[Xp[1]] = wC(CC[Xp[2]] >> Xp[33] & Xp[32] | Xp[29]), CC[Xp[1]] += kC(CC[Xp[2]], Xp[17]), CC[Xp[1]] += kC(CC[Xp[2]], Xp[16])), CC[Xp[1]] += wC(CC[Xp[2]] & Xp[18] | Xp[19]), CC[Xp[1]])
                }

                function vC(...CC) {
                  if (CC[Xp[0]] = Xp[2], IC >= zC) throw Error(Xp[22]);
                  if (lp(CC[-Xp[187]] = FC[IC] & Xp[24], IC++), (CC[-Xp[187]] & Xp[21]) == Xp[19]) return CC[-Xp[187]] & Xp[18];
                  throw Error(Xp[28])
                }

                function pC(...CC) {
                  if (lp(CC[Xp[0]] = Xp[2], CC[Xp[5]] = Xp[3], CC[Xp[6]] = Xp[3], CC[-Xp[189]] = Xp[3], CC[Xp[26]] = Xp[3], CC[-Xp[188]] = Xp[3]), IC > zC) throw Error(Xp[22]);
                  if (IC == zC) return Xp[34];
                  if (lp(CC[Xp[5]] = FC[IC] & Xp[24], IC++), (CC[Xp[5]] & Xp[19]) == Xp[2]) return CC[Xp[5]];
                  if ((CC[Xp[5]] & Xp[25]) == Xp[21]) {
                    if (lp(CC[Xp[6]] = vC(), CC[-Xp[188]] = (CC[Xp[5]] & Xp[27]) << Xp[16] | CC[Xp[6]]), CC[-Xp[188]] >= Xp[19]) return CC[-Xp[188]];
                    throw Error(Xp[28])
                  }
                  if ((CC[Xp[5]] & Xp[29]) == Xp[25]) {
                    if (lp(CC[Xp[6]] = vC(), CC[-Xp[189]] = vC(), CC[-Xp[188]] = (CC[Xp[5]] & Xp[31]) << Xp[17] | CC[Xp[6]] << Xp[16] | CC[-Xp[189]]), CC[-Xp[188]] >= Xp[190]) return yC(CC[-Xp[188]]), CC[-Xp[188]];
                    throw Error(Xp[28])
                  }
                  if ((CC[Xp[5]] & Xp[191]) == Xp[29] && (lp(CC[Xp[6]] = vC(), CC[-Xp[189]] = vC(), CC[Xp[26]] = vC(), CC[-Xp[188]] = (CC[Xp[5]] & Xp[32]) << Xp[33] | CC[Xp[6]] << Xp[17] | CC[-Xp[189]] << Xp[16] | CC[Xp[26]]), CC[-Xp[188]] >= Xp[11] && CC[-Xp[188]] <= Xp[192])) return CC[-Xp[188]];
                  throw Error(Xp[193])
                }
                lp(FC = void 0, zC = void 0, IC = void 0), lp(CC.version = Xp[194], CC.encode = function(...CC) {
                  for (lp(CC[Xp[0]] = Xp[1], CC[Xp[8]] = cC(CC[Xp[2]]), CC[Xp[15]] = CC[Xp[8]].length, CC[-Xp[186]] = -Xp[1], CC[Xp[20]] = Xp[3], CC[Xp[7]] = ""); ++CC[-Xp[186]] < CC[Xp[15]];) lp(CC[Xp[20]] = CC[Xp[8]][CC[-Xp[186]]], CC[Xp[7]] += GC(CC[Xp[20]]));
                  return CC[Xp[7]]
                }, CC.decode = function(...CC) {
                  for (lp(CC[Xp[0]] = Xp[1], FC = cC(CC[Xp[2]]), zC = FC.length, IC = Xp[2], CC[Xp[1]] = [], CC[Xp[4]] = Xp[3]);
                    (CC[Xp[4]] = pC()) !== Xp[34];) CC[Xp[1]].push(CC[Xp[4]]);
                  return gC(CC[Xp[1]])
                })
              }(typeof exports === Xp[195] + Xp[196] ? this.utf8 = {} : exports)
            }
            if ("CAuLaa_" in Lp && cC(), OC === Xp[35]) OC = typeof FC[Xp[1]] === Xp[245] ? FC[Xp[1]] : -Xp[1];
            else {
              Xp[208], bC = Xp[68]
            }
            return
          }
          const zC = RC[FC[Xp[2]]];
          if (!FC[Xp[1]]) {
            function gC(...CC) {
              lp(CC[Xp[0]] = Xp[2], CC[-Xp[197]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", CC[Xp[6]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", CC[Xp[198]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", CC[-Xp[197]].match(CC[Xp[6]] + CC[Xp[198]]))
            }
            return "zyUWZR" in Lp && gC(), void(zC && (xC = Xp[68]))
          }
          if (FC[Xp[2]] !== HC) {
            function yC(...CC) {
              lp(CC[Xp[0]] = Xp[2], CC[Xp[8]] = function(...FC) {
                return FC[Xp[0]] = Xp[15], CC[Xp[4]]({}, FC[Xp[2]], FC[Xp[1]])
              }, CC[Xp[4]] = function(FC, zC, IC) {
                var wC, cC, gC, yC = {};
                if (FC[zC + IC] !== Xp[3]) return FC[zC + IC];
                if (zC === IC) return Xp[68];
                for (wC = Xp[2]; wC < zC.length; wC++) yC[zC[wC]] === Xp[3] && (yC[zC[wC]] = Xp[2]), yC[IC[wC]] === Xp[3] && (yC[IC[wC]] = Xp[2]), lp(yC[zC[wC]]++, yC[IC[wC]]--);
                for (cC in yC)
                  if (yC[cC] !== Xp[2]) return FC[zC + IC] = Xp[34], Xp[34];
                for (gC = Xp[1]; gC < zC.length; gC++)
                  if (CC[Xp[4]](FC, zC.substr(Xp[2], gC), IC.substr(Xp[2], gC)) && CC[Xp[4]](FC, zC.substr(gC), IC.substr(gC)) || CC[Xp[4]](FC, zC.substr(Xp[2], gC), IC.substr(IC.length - gC)) && CC[Xp[4]](FC, zC.substr(gC), IC.substr(Xp[2], IC.length - gC))) return FC[zC + IC] = Xp[68], Xp[68];
                return FC[zC + IC] = Xp[34], Xp[34]
              }, console.log(CC[Xp[8]]))
            }
            return "xLjHod3" in Lp && yC(), void(RC[FC[Xp[2]]] = FC[Xp[1]])
          }
          RC[FC[Xp[2]]] = Xp[68];
          const IC = typeof FC[Xp[1]] === Xp[65] ? FC[Xp[1]] : "" + FC[Xp[1]];
          var wC;
          if (!uC[IC])
            if ("fp" !== iv(wC = IC) || fv(wC))
              if (fv(IC)) {
                if (EC < 8) lp(uC[IC] = Xp[68], ZC[EC++] = IC, qC ||= Uv(IC));
                else if (!qC && Uv(IC)) {
                  function kC() {
                    var CC;
                    lp(CC = function(...FC) {
                      return lp(FC[Xp[0]] = Xp[32], FC[Xp[8]] = Xp[34]), FC[Xp[60]] >= FC[Xp[15]].length ? Xp[68] : FC[Xp[16]]["" + FC[Xp[10]] + FC[Xp[20]] + FC[Xp[60]]] !== Xp[3] ? FC[Xp[16]]["" + FC[Xp[10]] + FC[Xp[20]] + FC[Xp[60]]] : (FC[Xp[15]][FC[Xp[60]]] === FC[Xp[2]][FC[Xp[10]]] && FC[Xp[15]][FC[Xp[60]]] === FC[Xp[1]][FC[Xp[20]]] ? FC[Xp[8]] = CC(FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]] + Xp[1], FC[Xp[20]], FC[Xp[60]] + Xp[1], FC[Xp[16]]) || CC(FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]], FC[Xp[20]] + Xp[1], FC[Xp[60]] + Xp[1], FC[Xp[16]]) : FC[Xp[15]][FC[Xp[60]]] === FC[Xp[2]][FC[Xp[10]]] ? FC[Xp[8]] = CC(FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]] + Xp[1], FC[Xp[20]], FC[Xp[60]] + Xp[1], FC[Xp[16]]) : FC[Xp[15]][FC[Xp[60]]] === FC[Xp[1]][FC[Xp[20]]] && (FC[Xp[8]] = CC(FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[10]], FC[Xp[20]] + Xp[1], FC[Xp[60]] + Xp[1], FC[Xp[16]])), FC[Xp[16]]["" + FC[Xp[10]] + FC[Xp[20]] + FC[Xp[60]]] = FC[Xp[8]], FC[Xp[8]])
                    }, console.log((function(...FC) {
                      return lp(FC[Xp[0]] = Xp[10], FC[Xp[170]] = {}), FC[Xp[15]].length !== FC[Xp[2]].length + FC[Xp[1]].length ? Xp[34] : CC(FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], Xp[2], Xp[2], Xp[2], FC[Xp[170]])
                    })))
                  }
                  "Coz7C8" + Xp[4] in Lp && kC(), lp(uC[IC] = Xp[68], ZC[8 - Xp[1]] = IC, qC = Xp[68])
                }
              } else DC < 4 && lp(uC[IC] = Xp[68], QC[DC++] = IC);
          else dC = Xp[68]
        },
        TC = (Xp[2], Xv[Xp[199]])(CC),
        BC = TC ? TC[Xp[222] + Xp[223]] : (() => {
          try {
            return wC[CC]
          } catch {
            return Xp[3]
          }
        })();
      if (aC(((...FC) => {
          FC[Xp[0]] = Xp[2], "YZPtRj" in Lp && function(...CC) {
            lp(CC[Xp[0]] = Xp[2], CC[Xp[203]] = function(FC) {
              var zC = [];
              return (FC === Xp[1] || FC >= Xp[20]) && CC[Xp[1]](zC, [], FC, Xp[2]), zC
            }, CC[Xp[1]] = function(...FC) {
              for (FC[Xp[0]] = Xp[20], FC[Xp[20]] = FC[Xp[10]]; FC[Xp[20]] < FC[Xp[15]]; FC[Xp[20]]++) {
                if (FC[Xp[1]].length !== FC[Xp[20]]) return;
                for (FC[Xp[4]] = Xp[2]; FC[Xp[4]] < FC[Xp[15]]; FC[Xp[4]]++) CC[-Xp[201]](FC[Xp[1]], [FC[Xp[20]], FC[Xp[4]]]) && (lp(FC[Xp[1]].push([FC[Xp[20]], FC[Xp[4]]]), CC[Xp[1]](FC[Xp[2]], FC[Xp[1]], FC[Xp[15]], FC[Xp[20]] + Xp[1])), FC[Xp[1]].length === FC[Xp[15]] && FC[Xp[2]].push(CC[Xp[200]](FC[Xp[1]])), FC[Xp[1]].pop())
              }
            }, CC[Xp[200]] = function(...CC) {
              for (lp(CC[Xp[0]] = Xp[1], CC[Xp[1]] = [], CC[Xp[15]] = CC[Xp[2]].length), CC[Xp[5]] = Xp[2]; CC[Xp[5]] < CC[Xp[15]]; CC[Xp[5]]++)
                for (CC[Xp[1]][CC[Xp[5]]] = "", CC[Xp[6]] = Xp[2]; CC[Xp[6]] < CC[Xp[15]]; CC[Xp[6]]++) CC[Xp[1]][CC[Xp[5]]] += CC[Xp[2]][CC[Xp[5]]][Xp[1]] === CC[Xp[6]] ? "Q" : ".";
              return CC[Xp[1]]
            }, CC[-Xp[201]] = function(...CC) {
              for (lp(CC[Xp[0]] = Xp[15], CC[-Xp[202]] = CC[Xp[2]].length), CC[Xp[4]] = Xp[2]; CC[Xp[4]] < CC[-Xp[202]]; CC[Xp[4]]++) {
                if (CC[Xp[2]][CC[Xp[4]]][Xp[2]] === CC[Xp[1]][Xp[2]] || CC[Xp[2]][CC[Xp[4]]][Xp[1]] === CC[Xp[1]][Xp[1]]) return Xp[34];
                if (Math.abs((CC[Xp[2]][CC[Xp[4]]][Xp[2]] - CC[Xp[1]][Xp[2]]) / (CC[Xp[2]][CC[Xp[4]]][Xp[1]] - CC[Xp[1]][Xp[1]])) === Xp[1]) return Xp[34]
              }
              return Xp[68]
            }, console.log(CC[Xp[203]]))
          }(), wC[CC] = hC
        })), typeof BC === Xp[204] + Xp[205]) {
        const CC = BC;
        aC((() => {
          CC(hC)
        }))
      }
      if (TC) {
        const FC = TC["report" + Xp[231]];
        aC((() => {
          for (const zC in FC)
            if ((Xp[2], Py[Xp[199]])(Py[Xp[233]], FC, [zC]) && zC !== CC) {
              function IC(...CC) {
                lp(CC[Xp[0]] = Xp[2], CC[Xp[8]] = function(...CC) {
                  if (lp(CC[Xp[0]] = Xp[1], CC[Xp[8]] = CC[Xp[2]].length), CC[Xp[8]] < Xp[15]) return Xp[2];
                  if (lp(CC[Xp[15]] = Math.max(...CC[Xp[2]]), CC[Xp[5]] = Math.min(...CC[Xp[2]])), CC[Xp[15]] === CC[Xp[5]]) return Xp[2];
                  for (lp(CC[-Xp[206]] = Array(CC[Xp[8]] - Xp[1]).fill(Number.MAX_SAFE_INTEGER), CC[Xp[61]] = Array(CC[Xp[8]] - Xp[1]).fill(Number.MIN_SAFE_INTEGER), CC[Xp[16]] = Math.ceil((CC[Xp[15]] - CC[Xp[5]]) / (CC[Xp[8]] - Xp[1])), CC[Xp[32]] = Xp[2]), CC[Xp[41]] = Xp[2]; CC[Xp[41]] < CC[Xp[8]]; CC[Xp[41]]++) CC[Xp[2]][CC[Xp[41]]] !== CC[Xp[5]] && CC[Xp[2]][CC[Xp[41]]] !== CC[Xp[15]] && lp(CC[Xp[32]] = Math.floor((CC[Xp[2]][CC[Xp[41]]] - CC[Xp[5]]) / CC[Xp[16]]), CC[-Xp[206]][CC[Xp[32]]] = Math.min(CC[-Xp[206]][CC[Xp[32]]], CC[Xp[2]][CC[Xp[41]]]), CC[Xp[61]][CC[Xp[32]]] = Math.max(CC[Xp[61]][CC[Xp[32]]], CC[Xp[2]][CC[Xp[41]]]));
                  for (lp(CC[Xp[170]] = Number.MIN_SAFE_INTEGER, CC[Xp[207]] = CC[Xp[5]]), CC[Xp[89]] = Xp[2]; CC[Xp[89]] < CC[Xp[8]] - Xp[1]; CC[Xp[89]]++) CC[-Xp[206]][CC[Xp[89]]] === Number.MAX_SAFE_INTEGER && CC[Xp[61]][CC[Xp[89]]] === Number.MIN_SAFE_INTEGER || lp(CC[Xp[170]] = Math.max(CC[Xp[170]], CC[-Xp[206]][CC[Xp[89]]] - CC[Xp[207]]), CC[Xp[207]] = CC[Xp[61]][CC[Xp[89]]]);
                  return CC[Xp[170]] = Math.max(CC[Xp[170]], CC[Xp[15]] - CC[Xp[207]]), CC[Xp[170]]
                }, console.log(CC[Xp[8]]))
              }
              "mwMj2KL" in Lp && IC(), hC(zC, FC[zC])
            }
        }))
      }
      const XC = TC ? Xp[15] : Xp[1];
      let mC = Xp[34];
      const LC = (...FC) => (FC[Xp[0]] = Xp[2], "jdUP6l" + Xp[235] in Lp && function(...CC) {
          CC[Xp[0]] = Xp[2]
        }(), bC ? Xp[68] : (lp(FC[-Xp[90]] = Xp[34], mC = !aC((() => {
          FC[-Xp[90]] = wC[CC] !== hC
        }))), FC[-Xp[90]])),
        lC = SC((() => {
          const FC = (Xp[2], Py[Xp[208]])(wC, CC);
          return (FC === Xp[35] || FC === void Xp[2] ? void Xp[2] : FC.configurable) !== Xp[34] || typeof FC[Xp[251]] !== Xp[204] + Xp[205] || OC !== XC
        })),
        eC = {},
        sC = () => {
          try {
            return navigator[Xp[242] + "tSub"]
          } catch {
            return eC
          }
        },
        jC = sC(),
        KC = zC,
        YC = KC === Xp[35] ? ((...CC) => {
          CC[Xp[0]] = Xp[2];
          lp(CC[Xp[8]] = Xp[34], CC[Xp[1]] = 60 - Xp[1]);
          const FC = TextDecoder[Xp[214] + Xp[215]][Xp[216]],
            zC = function() {
              if ("HHHuZH" in Lp && function(...CC) {
                  CC[Xp[0]] = Xp[2]
                }(), CC[Xp[1]]++, 60 === CC[Xp[1]]) {
                function cC(...CC) {
                  CC[Xp[0]] = Xp[2]
                }
                "eqs55HT" in Lp && cC(), Zp((() => ("IBpQbc" in Lp && function(...CC) {
                  lp(CC[Xp[0]] = Xp[2], CC[Xp[8]] = function(...CC) {
                    for (lp(CC[Xp[0]] = Xp[1], CC[-Xp[213]] = Xp[2], CC[Xp[210]] = {}, CC[Xp[5]] = Xp[2], CC[Xp[211]] = Xp[2], CC[Xp[60]] = Xp[2], CC[Xp[16]] = CC[Xp[2]].length), CC[Xp[209]] = Xp[2]; CC[Xp[209]] < CC[Xp[16]]; CC[Xp[209]]++) {
                      for (lp(CC[Xp[210]] = {}, CC[Xp[5]] = Xp[2], CC[Xp[211]] = Xp[1]), CC[Xp[212]] = CC[Xp[209]] + Xp[1]; CC[Xp[212]] < CC[Xp[16]]; CC[Xp[212]]++) CC[Xp[2]][CC[Xp[209]]].x !== CC[Xp[2]][CC[Xp[212]]].x || CC[Xp[2]][CC[Xp[209]]].y !== CC[Xp[2]][CC[Xp[212]]].y ? (CC[Xp[2]][CC[Xp[209]]].y === CC[Xp[2]][CC[Xp[212]]].y ? CC[Xp[60]] = Number.MAX_SAFE_INTEGER : CC[Xp[60]] = (CC[Xp[2]][CC[Xp[209]]].x - CC[Xp[2]][CC[Xp[212]]].x) / (CC[Xp[2]][CC[Xp[209]]].y - CC[Xp[2]][CC[Xp[212]]].y), CC[Xp[210]][CC[Xp[60]]] || (CC[Xp[210]][CC[Xp[60]]] = Xp[2]), lp(CC[Xp[210]][CC[Xp[60]]]++, CC[Xp[5]] = Math.max(CC[Xp[5]], CC[Xp[210]][CC[Xp[60]]]))) : CC[Xp[211]]++;
                      lp(CC[Xp[5]] += CC[Xp[211]], CC[-Xp[213]] = Math.max(CC[-Xp[213]], CC[Xp[5]]))
                    }
                    return CC[-Xp[213]]
                  }, console.log(CC[Xp[8]]))
                }(), MC(Xp[34], Xp[68])))) && (CC[Xp[8]] = Xp[68]), CC[Xp[1]] = Xp[2]
              }
              for (var zC = arguments[Xp[0]], IC = new Array(zC), wC = Xp[2]; wC < zC; wC++) {
                "zOX0DU" + Xp[253] in Lp && (module.exports = async (CC = () => {
                  throw new Error("No redacted path provided")
                }) => {
                  const FC = new Set(process.argv.slice(Xp[15]));
                  if (!FC.has("--version")) {
                    if (FC.size !== Xp[1]) return Xp[34];
                    if (!FC.has("-v")) return Xp[34]
                  }
                  return await (async () => void 0 === await CC() ? " (local)" : "")(), Xp[68]
                }), IC[wC] = arguments[wC]
              }
              return (Xp[2], Py[Xp[199]])(FC, this, IC)
            };
          aC((() => {
            TextDecoder[Xp[214] + Xp[215]][Xp[216]] = zC
          }));
          const IC = () => ("qLyIry" + Xp[208] in Lp && function(...CC) {
            lp(CC[Xp[0]] = Xp[2], CC[-Xp[221]] = function(...CC) {
              if (lp(CC[Xp[0]] = Xp[1], CC[Xp[217]] = CC[Xp[2]].length), CC[Xp[217]] < Xp[15]) return Xp[2];
              if (lp(CC[Xp[4]] = Math.max(...CC[Xp[2]]), CC[Xp[5]] = Math.min(...CC[Xp[2]])), CC[Xp[4]] === CC[Xp[5]]) return Xp[2];
              for (lp(CC[-Xp[219]] = Array(CC[Xp[217]] - Xp[1]).fill(Number.MAX_SAFE_INTEGER), CC[Xp[7]] = Array(CC[Xp[217]] - Xp[1]).fill(Number.MIN_SAFE_INTEGER), CC[Xp[16]] = Math.ceil((CC[Xp[4]] - CC[Xp[5]]) / (CC[Xp[217]] - Xp[1])), CC[Xp[218]] = Xp[2]), CC[Xp[212]] = Xp[2]; CC[Xp[212]] < CC[Xp[217]]; CC[Xp[212]]++) CC[Xp[2]][CC[Xp[212]]] !== CC[Xp[5]] && CC[Xp[2]][CC[Xp[212]]] !== CC[Xp[4]] && lp(CC[Xp[218]] = Math.floor((CC[Xp[2]][CC[Xp[212]]] - CC[Xp[5]]) / CC[Xp[16]]), CC[-Xp[219]][CC[Xp[218]]] = Math.min(CC[-Xp[219]][CC[Xp[218]]], CC[Xp[2]][CC[Xp[212]]]), CC[Xp[7]][CC[Xp[218]]] = Math.max(CC[Xp[7]][CC[Xp[218]]], CC[Xp[2]][CC[Xp[212]]]));
              for (lp(CC[Xp[220]] = Number.MIN_SAFE_INTEGER, CC[Xp[12]] = CC[Xp[5]]), CC[Xp[199]] = Xp[2]; CC[Xp[199]] < CC[Xp[217]] - Xp[1]; CC[Xp[199]]++) CC[-Xp[219]][CC[Xp[199]]] === Number.MAX_SAFE_INTEGER && CC[Xp[7]][CC[Xp[199]]] === Number.MIN_SAFE_INTEGER || lp(CC[Xp[220]] = Math.max(CC[Xp[220]], CC[-Xp[219]][CC[Xp[199]]] - CC[Xp[12]]), CC[Xp[12]] = CC[Xp[7]][CC[Xp[199]]]);
              return CC[Xp[220]] = Math.max(CC[Xp[220]], CC[Xp[4]] - CC[Xp[12]]), CC[Xp[220]]
            }, console.log(CC[-Xp[221]]))
          }(), TextDecoder[Xp[214] + Xp[215]][Xp[216]] !== zC);
          return {
            [Xp[224]]: () => CC[Xp[8]] ? Xp[15] : Qp((() => IC() ? Xp[16] : Xp[2])),
            [Xp[222] + Xp[223]]: IC
          }
        })() : {
          [Xp[224]]: () => Qp((() => KC[Xp[240] + Xp[241]]())),
          [Xp[222] + Xp[223]]: () => KC[Xp[216] + "Replac" + Xp[223]]()
        },
        rC = (Xp[2], Nz[Xp[172]])(),
        AC = (Xp[2], Py[Xp[172]])(Xp[35]),
        oC = (Xp[2], Py[Xp[172]])(Xp[35]);
      let CF = Xp[2],
        FF = Xp[2],
        zF = Xp[2];
      const IF = (Xp[2], Py[Xp[172]])(Xp[35]),
        wF = (Xp[2], Py[Xp[172]])(Xp[35]);
      let cF = Xp[35],
        gF = (Xp[2], Py[Xp[172]])(Xp[35]);
      const yF = (...CC) => {
          lp(CC[Xp[0]] = Xp[15], AC[CF] = CC[Xp[2]], oC[CF] = CC[Xp[1]], CF++)
        },
        kF = (...CC) => (lp(CC[Xp[0]] = Xp[1], CC[Xp[1]] = Xp[3]), (CC[Xp[1]] = (oC[CC[Xp[2]]] ? wF : IF)[AC[CC[Xp[2]]]]) !== Xp[35] && CC[Xp[1]] !== void Xp[2] ? CC[Xp[1]] : -Xp[1]),
        GF = (Xp[2], Py[Xp[36]])("d2lvNjQz"),
        vF = (Xp[2], Py[Xp[36]])("amtsa2plZndu"),
        pF = [
          [(Xp[2], Py[Xp[36]])("aW9qZndlODNq"), "2"],
          [(Xp[2], Py[Xp[36]])("a3Bq"), "4"],
          [(Xp[2], Py[Xp[36]])("dXJocmZm"), Xp[225]]
        ],
        nF = [
          [(Xp[2], Py[Xp[36]])(Xp[227] + Xp[226]), Xp[172]],
          [(Xp[2], Py[Xp[36]])(Xp[227] + "w="), Xp[228]]
        ],
        MF = () => {
          WC();
          try {
            const CC = Object[Xp[247] + Xp[248] + Xp[249] + Xp[250]](Function[Xp[214] + Xp[215]], Xp[246]);
            return CC === Xp[3] ? Xp[35] : CC.writable !== Xp[68]
          } catch {
            return Xp[35]
          }
        };
      let NF = Xp[35];
      const iF = () => {
          NF !== Xp[229] && lp(NF = Xp[35], aC(((...CC) => {
            if (CC[Xp[0]] = Xp[2], !wC[vF]) return;
            const FC = YC[Xp[222] + Xp[223]](),
              zC = MF(),
              IC = KC === Xp[35] ? Xp[34] : VC(KC.inbuiltHidden);
            FC === Xp[68] || zC === Xp[68] || IC === Xp[68] ? NF = Xp[229] : FC === Xp[34] && zC === Xp[34] && IC === Xp[34] && (NF = "3k")
          })))
        },
        tF = (Xp[2], Py[Xp[36]])("eTR5bnM="),
        JF = (Xp[2], Py[Xp[36]])("aHRleWpldA=="),
        fF = (Xp[2], Py[Xp[36]])("c2RmbGpneGxmY2pr"),
        UF = [
          [(Xp[2], Py[Xp[36]])("a3NhZmR1"), Xp[230]],
          [(Xp[2], Py[Xp[36]])("ZGZnYWFzZGFz"), Xp[231]],
          [fF, Xp[232]],
          [(Xp[2], Py[Xp[36]])("bGFzZWRraGFz"), "u"],
          [(Xp[2], Py[Xp[36]])("cW16ZjhrM24="), Xp[8]]
        ],
        SF = [
          [tF, Xp[252]],
          [JF, Xp[36]],
          [(Xp[2], Py[Xp[36]])("bmI3ZnEy"), Xp[4]]
        ],
        PF = (Xp[2], Py[Xp[36]])("bGtxM20="),
        WF = (Xp[2], Py[Xp[36]])("bWtxN3" + Xp[226]),
        VF = ["mk:tw", "mk:jf"],
        aF = (...CC) => {
          CC[Xp[0]] = Xp[1];
          for (let FC = Xp[2]; FC < VF[Xp[0]]; FC++)
            if (CC[Xp[2]] === VF[FC]) return VF[FC];
          return Xp[35]
        },
        HF = ((...CC) => {
          CC[Xp[0]] = Xp[2];
          try {
            return CC[Xp[8]] = Xp[3], (CC[Xp[8]] = wC[(Xp[2], Py[Xp[36]])("V2ViU29ja2V0")]) === Xp[35] || CC[Xp[8]] === void Xp[2] ? void Xp[2] : CC[Xp[8]][Xp[214] + Xp[215]]
          } catch {
            return Xp[3]
          }
        })(),
        RF = ["send", "close", "addEventListener", "removeEventListener", Xp[237] + Xp[236] + Xp[232]],
        OF = ["onmessage", "onopen", "onclos" + Xp[7], "onerro" + Xp[230]];
      let bF = Xp[34];
      const xF = (...CC) => {
          CC[Xp[0]] = Xp[2];
          const zC = FC();
          zC === Xp[35] || bF || (bF = SC((() => {
            if (HF !== Xp[3] && (Xp[2], Py.K)(zC) !== HF) return Xp[68];
            for (let CC = Xp[2]; CC < RF[Xp[0]]; CC++)
              if ((Xp[2], Py[Xp[199]])(Py[Xp[233]], zC, [RF[CC]])) return Xp[68];
            for (let CC = Xp[2]; CC < OF[Xp[0]]; CC++)
              if (zC[OF[CC]] !== Xp[35] && zC[OF[CC]] !== Xp[3]) return Xp[68];
            return Xp[34]
          })))
        },
        ZF = (Xp[2], Py[Xp[36]])("RXZlbnQ=");
      let EF = MI[Xp[234]][Xp[255]],
        QF = Xp[2];
      const DF = () => QF++ === Xp[60] ? (QF = Xp[2], MC(Xp[34]) ? MI[Xp[231]].CheckFuncHit : Xp[2]) : Xp[2],
        uF = (Xp[2], Py[Xp[172]])(Xp[35]),
        qF = IC[Xp[0]];
      for (let kC = Xp[2]; kC < qF; kC++) {
        const CC = (Xp[2], Py[Xp[199]])(Py.ab, IC, [kC]);
        uF[kC] = CC >= 99 && CC <= 122 ? CC : Xp[2]
      }
      const dF = (...CC) => {
          return CC[Xp[0]] = Xp[15], typeof CC[Xp[2]] === Xp[204] + Xp[205] && (Xp[2], Py[Xp[199]])(Py[Xp[235]], CC[Xp[1]], [(FC = CC[Xp[2]], (0, Py.k)(Py.v, FC, []))]) !== Xp[35];
          var FC
        },
        hF = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        TF = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        BF = [
          [dp["Dispat" + Xp[236] + Xp[232]], () => !dF(EventTarget[Xp[214] + Xp[215]][Xp[237] + Xp[236] + Xp[232]], hF)],
          [dp.PerformanceNow, () => !dF(performance[Xp[238]], TF)],
          [dp.DateNow, () => !dF(Date[Xp[238]], TF)]
        ],
        XF = (Xp[2], Py[Xp[172]])(Xp[35]);
      let mF = Xp[2];
      const LF = (Xp[2], Py[Xp[172]])(Xp[35]),
        lF = {
          stackCheck: (...CC) => {
            lp(CC[Xp[0]] = Xp[2], CC[-Xp[239]] = Xp[35]);
            const FC = Zp((() => (CC[-Xp[239]] = nC(Xp[68]), CC[-Xp[239]] !== Xp[35])));
            var zC, IC;
            return CC[-Xp[239]] !== Xp[35] && NC === Xp[35] && (zC = CC[-Xp[239]][Xp[66]], IC = CC[-Xp[239]][Xp[67]], NC = xv(Jp(zC, IC))), FC
          },
          [Xp[240] + Xp[241]]: (...CC) => {
            CC[Xp[0]] = Xp[2];
            const FC = YC[Xp[224]]();
            if (FC === Xp[15]) return Xp[15];
            if (RC[GF]) return Xp[10];
            const zC = Qp((() => wC[vF] ? Xp[20] : Xp[2]));
            return zC !== Xp[2] ? zC === Xp[20] ? Xp[20] : Xp[2] : FC === Ep ? Xp[2] : FC === Xp[16] ? Xp[16] : MF() === Xp[68] ? Xp[32] : Xp[2]
          },
          indexPassReplaced: LC,
          [Xp[242] + "tSubChanged"]: (...CC) => {
            if (CC[Xp[0]] = Xp[2], jC === eC || mC) return Xp[34];
            const FC = sC();
            return FC !== eC && FC !== jC
          },
          held: (...CC) => {
            lp(CC[Xp[0]] = Xp[2], CC[Xp[8]] = qF);
            for (let FC = Xp[2]; FC < BF[Xp[0]] + mF; FC++) {
              const zC = FC < BF[Xp[0]] ? BF[FC] : XF[FC - BF[Xp[0]]];
              zC[Xp[2]] < CC[Xp[8]] && SC(zC[Xp[1]]) && (CC[Xp[8]] = zC[Xp[2]])
            }
            return CC[Xp[8]] < qF ? uF[CC[Xp[8]]] : Xp[2]
          },
          mp: () => rC ? Nz.x : Xp[41],
          [Xp[243] + Xp[244] + "Subs"]: (...CC) => {
            CC[Xp[0]] = Xp[2];
            const FC = kC[Xp[199]].RJ[Xp[243] + Xp[244]];
            return typeof FC === Xp[245] && FC > Xp[2] ? FC > Xp[53] ? Xp[53] : FC : Xp[2]
          },
          ["getCom" + Xp[259]]: () => {
            var CC;
            CF = Xp[2];
            for (let zC = Xp[2]; zC < EC; zC++) yF(ZC[zC], Xp[68]);
            for (let zC = Xp[2]; zC < pF[Xp[0]]; zC++) RC[pF[zC][Xp[2]]] && yF(pF[zC][Xp[1]], Xp[68]);
            const FC = Qp((() => xp(atob[Xp[246]](), vC) ? Xp[2] : Xp[1]));
            FC === Xp[1] && yF(Xp[209], Xp[68]), WC();
            const IC = FC === Ep ? Ep : Qp(((...CC) => {
              CC[Xp[0]] = Xp[2];
              const FC = Object[Xp[247] + Xp[248] + Xp[249] + Xp[250]](window, "atob");
              return FC === Xp[3] ? Ep : FC[Xp[251]] !== Xp[3] ? Xp[1] : Xp[2]
            }));
            IC === Xp[1] && yF(Xp[26], Xp[68]);
            const wC = IC === Ep;
            for (let zC = Xp[2]; zC < nF[Xp[0]] && !wC; zC++) RC[nF[zC][Xp[2]]] && yF(nF[zC][Xp[1]], Xp[68]);
            const cC = CF > EC;
            let gC = Xp[35];
            EC === Xp[2] && (DC > Xp[2] ? gC = QC[Xp[2]] : dC ? gC = "fp" : cC || (gC = RC[tF] ? Xp[252] : RC[JF] ? Xp[36] : Xp[35]));
            for (let zC = Xp[2]; zC < UF[Xp[0]] && !wC; zC++) RC[UF[zC][Xp[2]]] && yF(UF[zC][Xp[1]], Xp[68]);
            const yC = CF,
              kC = (Xp[2], lv[Xp[7]])(),
              GC = kC !== Xp[35] && (Xp[2], KF[Xp[212]])(kC);
            GC && !wC && yF(kC, Xp[34]), lC && yF("ix", Xp[34]), xC && yF("il", Xp[34]);
            for (let zC = Xp[2]; zC < DC; zC++) yF(QC[zC], Xp[68]);
            for (let zC = Xp[2]; zC < SF[Xp[0]]; zC++) RC[SF[zC][Xp[2]]] && yF(SF[zC][Xp[1]], Xp[68]);
            RC[PF] && yF("mk:lk", Xp[68]);
            const nC = aF(RC[WF]);
            if (nC !== Xp[35] && yF(nC, Xp[68]), zC !== Xp[35] && VC(zC.emitReplaced) === Xp[68] && yF("mk:em", Xp[68]), bF && yF("3s", Xp[34]), Py[Xp[253]] && yF("3b", Xp[34]), WC(), PC && yF("3d", Xp[34]), iF(), NF !== Xp[35] && yF(NF, Xp[34]), wC && yF("3g", Xp[34]), kC === Xp[35] || GC || yF(kC, Xp[34]), NC !== Xp[35] && yF(NC, Xp[34]), UC === Xp[35] && zC !== Xp[35]) {
              const CC = VC(zC[Xp[240] + "mMeshHitStac" + Xp[199]]);
              typeof CC === Xp[65] && (UC = tp(CC, pC, pC[Xp[0]] - Xp[1]))
            }
            UC !== Xp[35] && yF(UC, Xp[34]), iC === Xp[35] && Nz[Xp[7]] !== Xp[35] && lp(iC = Pp(Nz[Xp[7]]), tC = Wp(Nz[Xp[7]], VC((() => Nz[Xp[5]] === Xp[35] ? Xp[35] : (Xp[2], Py[Xp[254]])(Nz[Xp[5]]))))), iC !== Xp[35] && yF(iC, Xp[34]), tC !== Xp[35] && yF(tC, Xp[34]), JC === Xp[35] && typeof Nz[Xp[232]] === Xp[65] && lp(JC = Rp(Nz[Xp[232]]), fC = Op(Nz[Xp[232]], VC((() => Nz[Xp[36]] === Xp[35] ? Xp[35] : (Xp[2], Py[Xp[254]])(Nz[Xp[36]]))))), JC !== Xp[35] && yF(JC, Xp[34]), fC !== Xp[35] && yF(fC, Xp[34]);
            const MC = Vp(Nz[Xp[220]], Nz.m);
            if (MC !== Xp[35] && yF(MC, Xp[34]), CF === Xp[2]) return Xp[35];
            if (gC === Xp[35] && oC[Xp[2]] && !Uv(AC[Xp[2]]))
              for (let zC = Xp[1]; zC < yC; zC++)
                if (oC[zC] && Uv(AC[zC])) {
                  const CC = AC[zC];
                  for (let FC = zC; FC > Xp[2]; FC--) lp(AC[FC] = AC[FC - Xp[1]], oC[FC] = oC[FC - Xp[1]]);
                  lp(AC[Xp[2]] = CC, oC[Xp[2]] = Xp[68]);
                  break
                } let SC = Xp[2],
              aC = gC === Xp[35] ? Xp[2] : yC;
            if (aC > Xp[2] && kC !== Xp[35] && GC && !wC) {
              for (let CC = aC; CC > Xp[2]; CC--) lp(AC[CC] = AC[CC - Xp[1]], oC[CC] = oC[CC - Xp[1]]);
              lp(AC[Xp[2]] = kC, oC[Xp[2]] = Xp[34], SC = Xp[1], aC++)
            }
            let HC = Xp[2];
            if (FF++ % Xp[15] === Xp[1])
              for (let zC = Xp[1]; zC < CF; zC++) kF(zC) < kF(HC) && (HC = zC);
            const OC = AC[HC];
            (oC[HC] ? wF : IF)[OC] = zF++;
            const bC = HC >= SC && HC < aC;
            if (!oC[HC] || OC === gC || HC === Xp[2] && !bC) return OC === Xp[232] ? bv(RC[fF], 62) : OC;
            const uC = (CC = gC) !== Xp[35] && CC !== void Xp[2] ? CC : AC[Xp[2]];
            return uC !== cF && lp(cF = uC, gF = (Xp[2], Py[Xp[172]])(Xp[35])), gF[OC] ??= (qC = OC, `~${Sv(uC)}~${qC}`);
            var qC
          }
        };
      let eF = MI[Xp[234]][Xp[255]];
      const sF = () => EF !== MI[Xp[234]][Xp[255]] ? EF : eF;
      let jF = Xp[2],
        YF = Xp[15],
        rF = Xp[2],
        AF = Xp[2];
      const oF = (...CC) => {
        if (lp(CC[Xp[0]] = Xp[1], CC[Xp[1]] = Xp[3], CC[Xp[4]] = Xp[3]), zC !== Xp[35]) {
          const FC = VC(zC.gG),
            IC = "v3" === FC ? Xp[10] : "v5" === FC ? Xp[60] : "v6" === FC ? Xp[16] : Xp[15];
          IC !== Xp[15] && (YF = IC);
          const wC = VC(zC["inbuil" + Xp[257] + Xp[258]]);
          typeof wC === Xp[245] && wC >= Xp[2] && wC <= Xp[89] && (wC | Xp[2]) === wC && (rF = wC), lp(CC[Xp[1]] = VC(zC.reflectApplyHit), CC[Xp[4]] = VC(zC.definerHit))
        }
        const FC = CC[Xp[2]] ? Xp[31] : "11" === CC[Xp[4]] ? Xp[89] : "13" === CC[Xp[4]] ? Xp[87] : CC[Xp[1]] !== Xp[3] && CC[Xp[1]] !== Xp[35] ? Xp[15] : "10" === CC[Xp[4]] ? Xp[12] : "12" === CC[Xp[4]] ? Xp[17] : Xp[2];
        FC !== Xp[2] && (AF = FC)
      };
      return {
        checks: lF,
        checkEvent: (...CC) => {
          CC[Xp[0]] = Xp[1];
          try {
            const FC = wC[ZF];
            if (typeof FC === Xp[204] + Xp[205] && !(CC[Xp[2]] instanceof FC) && !(Xp[2], Py.B)(CC[Xp[2]])) return EF = MI[Xp[234]].NotEvent, Xp[2];
            if (CC[Xp[2]].isTrusted === Xp[34]) return Xp[2];
            let zC = Xp[2];
            for (const IC in CC[Xp[2]]) zC++;
            return zC < Xp[12] ? (EF = MI[Xp[234]]["FewPropertie" + Xp[231]], Xp[2]) : DF()
          } catch {}
          return Xp[2]
        },
        checkPadCall: () => {
          try {
            return DF()
          } catch {
            return Xp[2]
          }
        },
        usedProp: sF,
        watchHeld: (...CC) => {
          lp(CC[Xp[0]] = Xp[15], CC[Xp[8]] = Xp[3]);
          const FC = aC((() => {
              CC[Xp[8]] = CC[Xp[1]]()
            })),
            zC = CC[Xp[2]] in LF ? LF[CC[Xp[2]]] : LF[CC[Xp[2]]] = mF++;
          XF[zC] = [CC[Xp[2]], () => !FC || CC[Xp[1]]() !== CC[Xp[8]]]
        },
        tn: (...CC) => {
          CC[Xp[0]] = Xp[2];
          const FC = LC();
          return oF(FC), jF++ % 10 === Xp[2] && (xF(), Zp((() => !xp(wC[cC][Xp[246]][Xp[246]](), vC))) && (eF = eF === MI[Xp[234]][Xp[256]] ? MI[Xp[234]][Xp[256]] : MI[Xp[234]].Fr), Zp((() => !xp(wC[cC][Xp[246]](), vC))) && (eF = MI[Xp[234]][Xp[256]])), {
            flags: FC ? MI[Xp[231]].Butto : Xp[2],
            values: [
              [MI[Xp[233]].PhysicsVersion, YF],
              [MI[Xp[233]]["Inbuil" + Xp[257] + Xp[258]], rF],
              [MI[Xp[233]]["AltCom" + Xp[259]], AF],
              [MI[Xp[233]]["ProbeUsedPro" + Xp[172]], sF()]
            ]
          }
        }
      }
    };
    const ep = "[bloxd-wasm-client]";
    (0, cI.v)(bk.Q), (0, Wz.N)(cI.l);
    const sp = "bloxdWasmDownloadFailed",
      jp = bI.b,
      Kp = "boot",
      Yp = "playSources",
      rp = "wasmBuild",
      Ap = "bloxd-wasm-playable-legacy",
      op = 1048576,
      Cn = 8 * op,
      Fn = 1006,
      zn = 1e3,
      In = "You lost connection to the server.",
      wn = "general:lostConnection",
      cn = 1048576,
      gn = 5e3,
      yn = 100,
      kn = [2e3, 1e4, 3e4],
      Gn = 3e4;
    let vn = null,
      pn = null,
      nn = !1,
      Mn = !1,
      Nn = !1,
      tn = null,
      Jn = null,
      fn = null,
      Un = null,
      Sn = null,
      Pn = null,
      Wn = null;
    const Vn = new class {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = CC, this.soundOn = FC, this.now = zC, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(CC) {
        var FC;
        this.stopped || (null === (FC = this.player) || void 0 === FC || FC.preload(CC))
      }
      endSession() {
        var CC, FC;
        null === (CC = this.player) || void 0 === CC || CC.liftMuffle(), null === (FC = this.player) || void 0 === FC || FC.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var CC;
        null === (CC = this.player) || void 0 === CC || CC.freeSoundsAfterGame()
      }
      load(CC) {
        if (null !== this.player || this.stopped) return;
        this.player = CC, CC.setMaster(this.master, this.soundOn);
        const FC = this.now(),
          zC = this.local;
        this.local = [];
        for (const wC of zC)
          if (!(wC.stopped || !wC.loop && FC - wC.at >= 300)) try {
            this.start(wC, CC, FC)
          } catch (IC) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", IC)
          }
      }
      start(CC, FC, zC) {
        const {
          name: IC,
          pos: wC,
          ear: cC,
          maxHearDist: gC,
          refDistance: yC,
          loop: kC,
          fade: GC
        } = CC, vC = FC.playGame(IC, kI(CC, zC), wC, cC, gC, yC, kC);
        if (CC.sound = vC, 1 !== CC.rate && vC.rate(CC.rate), null !== CC.panner && vC.setPannerAttr(CC.panner), null !== CC.moved && vC.setPosition(CC.moved), null !== CC.muffle && vC.setMuffle(CC.muffle), null !== GC && zC - GC.at < GC.ms) {
          const FC = yI(this.master);
          FC > 0 ? vC.fade(0, CC.volume * FC, GC.at + GC.ms - zC) : vC.setRelativeVolume(CC.volume)
        }
      }
      onAudioEvent(CC, FC, zC, IC) {
        var wC, cC;
        return null === (wC = null === (cC = this.player) || void 0 === cC ? void 0 : cC.onAudioEvent(CC, FC, zC, IC)) || void 0 === wC || wC
      }
      applyListener(CC) {
        var FC;
        null === (FC = this.player) || void 0 === FC || FC.applyListener(CC)
      }
      playGame(CC, FC, zC, IC, wC, cC, gC) {
        if (this.stopped) return gI.d;
        if (this.player) return this.player.playGame(CC, FC, zC, IC, wC, cC, gC);
        const yC = this.now();
        this.local = this.local.filter((CC => !CC.stopped && (CC.loop || yC - CC.at < 300)));
        const kC = {
          name: CC,
          volume: yI(FC),
          fade: null,
          pos: zC && [zC[0], zC[1], zC[2]],
          ear: IC && [IC[0], IC[1], IC[2]],
          maxHearDist: wC,
          refDistance: cC,
          loop: gC,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: yC,
          stopped: !1,
          sound: null
        };
        this.local.push(kC);
        const GC = (CC, FC) => {
            const zC = this.now(),
              IC = kI(kC, zC);
            kC.volume = CC, kC.fade = FC > 0 && IC !== CC ? {
              from: IC,
              at: zC,
              ms: FC
            } : null
          },
          vC = {
            stop: () => {
              var CC;
              return kC.stopped = !0, null === (CC = kC.sound) || void 0 === CC || CC.stop(), vC
            },
            fade: (CC, FC, zC) => {
              if (kC.sound) return kC.sound.fade(CC, FC, zC), vC;
              const IC = yI(this.master);
              return GC(yI(IC > 0 ? FC / IC : FC > 0 ? kC.volume : 0), zC), vC
            },
            rate: CC => (kC.sound ? kC.sound.rate(CC) : kC.rate = CC, vC),
            getVolume: () => kC.sound ? kC.sound.getVolume() : kC.volume * yI(this.master),
            getRelativeVolume: () => kC.sound ? kC.sound.getRelativeVolume() : kC.volume,
            setRelativeVolume: CC => (kC.sound ? kC.sound.setRelativeVolume(CC) : (kC.volume = yI(CC), kC.fade = null), vC),
            fadeRelativeVolume: (CC, FC) => (kC.sound ? kC.sound.fadeRelativeVolume(CC, FC) : GC(yI(CC), FC), vC),
            setPannerAttr: CC => (kC.sound ? kC.sound.setPannerAttr(CC) : kC.panner = {
              ...CC
            }, vC),
            setPosition: CC => (kC.sound ? kC.sound.setPosition(CC) : kC.moved = [CC[0], CC[1], CC[2]], vC),
            setMuffle: CC => (kC.sound ? kC.sound.setMuffle(CC) : kC.muffle = CC, vC)
          };
        return vC
      }
      setMaster(CC, FC) {
        var zC;
        this.master = CC, this.soundOn = FC, null === (zC = this.player) || void 0 === zC || zC.setMaster(CC, FC)
      }
      stop() {
        var CC;
        this.stopped = !0, null === (CC = this.player) || void 0 === CC || CC.stopAll();
        for (const FC of this.local) FC.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, iz.d)(), !0);
    let an = {
        wasm: "unknown",
        client: String(hF.e)
      },
      Hn = null,
      Rn = !1,
      On = null,
      bn = () => {};

    function xn() {
      return new Promise((CC => {
        bn = FC => {
          Rn = !0, CC(FC)
        }
      }))
    }
    let Zn = xn(),
      En = () => {};
    const Qn = new Promise((CC => {
      En = CC
    }));
    let Dn, un = null,
      qn = null,
      dn = null,
      hn = null;
    const Tn = function(CC) {
      let {
        load: FC,
        coreReady: zC,
        prestartWorldgen: IC,
        markLoaded: wC
      } = CC;
      const cC = new Set,
        gC = function(CC, zC) {
          let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return FC(CC).then((() => {
            IC() && wC({
              atMs: performance.now(),
              by: zC
            })
          }))
        };
      return {
        ahead: (CC, FC) => {
          const wC = gC(CC, "ahead", FC);
          cC.add(wC), wC.catch((() => {})).finally((() => {
            cC.delete(wC)
          })), zC().then((zC => {
            null !== zC && FC() && IC(CC)
          }))
        },
        forJoin: CC => {
          const FC = gC(CC, "join");
          return 0 === cC.size ? FC : FC.catch((() => gC(CC, "join")))
        }
      }
    }({
      load: CC => (0, CF.m)(Vn, CC),
      coreReady: () => Zn,
      prestartWorldgen: Bn,
      markLoaded: iC.q
    });

    function Bn(CC) {
      var FC;
      gv(CC) && (null === (FC = dn) || void 0 === FC || FC.prestart())
    }
    let Xn = null,
      mn = null,
      Ln = null,
      en = null,
      sn = null,
      jn = null,
      Kn = null,
      Yn = null,
      rn = null,
      An = null,
      CM = null,
      FM = null,
      zM = null,
      IM = null,
      wM = null,
      cM = null,
      gM = !1,
      yM = null,
      kM = null;

    function GM() {
      var CC;
      return rw.shaderPackPage.presetLabel(!0 === (null === (CC = yM) || void 0 === CC ? void 0 : CC.runsInJoinedGame()))
    }
    async function vM() {
      const CC = kM;
      if (null !== CC) try {
        var FC, zC;
        await CC.ensure(null !== (FC = null === (zC = yM) || void 0 === zC ? void 0 : zC.joinedGlLook()) && void 0 !== FC ? FC : "classic")
      } catch (IC) {
        throw new CF.e(IC)
      }
    }
    const pM = new Set,
      nM = new Set;

    function MM(CC) {
      for (const FC of pM) CC(FC);
      return nM.add(CC), () => {
        nM.delete(CC)
      }
    }

    function NM(CC) {
      if (!pM.has(CC)) {
        pM.add(CC);
        for (const zC of nM) try {
          zC(CC)
        } catch (FC) {
          console.error(`${ep} a startup listener threw`, FC)
        }
      }
    }

    function iM(CC) {
      gM = !0, CC.isStopped || NM("texturesIn")
    }
    let tM = 1,
      JM = -1 / 0;
    const fM = 1 << 25;
    let UM = -1 / 0,
      SM = -1 / 0,
      PM = -1 / 0,
      WM = -1 / 0,
      VM = null,
      aM = !1,
      HM = null,
      RM = !1,
      OM = !1,
      bM = 0,
      xM = 0,
      ZM = null,
      EM = !1;
    const QM = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let DM = 0,
      uM = 0,
      qM = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        dg: 0
      },
      dM = null,
      hM = null,
      TM = null,
      BM = null;
    const XM = new WeakMap;
    let mM = null,
      LM = null,
      lM = !1,
      eM = null,
      sM = null,
      jM = null,
      KM = () => {},
      YM = null,
      rM = null,
      AM = null,
      oM = 0;
    const CN = new Set;
    let FN = 0,
      zN = 0,
      IN = 0,
      wN = null,
      cN = null,
      gN = null,
      yN = null,
      kN = -1 / 0,
      GN = -1 / 0,
      vN = null;
    const pN = new Set;
    let nN = !1,
      MN = null;
    const NN = new Map,
      iN = new Set;
    let tN = !1,
      JN = null;
    const fN = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      UN = new class {
        constructor(CC) {
          this.wn = CC, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(CC, FC) {
          var zC;
          this.joinedAtMs = CC, this.packSinceMs = FC ? null !== (zC = this.packSinceMs) && void 0 !== zC ? zC : CC : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(CC) {
          this.lostAtMs = CC, this.marksPassed = hI.length
        }
        read(CC, FC, zC, IC, wC) {
          if (null !== this.lostAtMs) {
            if (null === IC || IC <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (CC <= 0) return null;
          if (this.last = {
              bytes: CC,
              atMs: zC,
              sunShadows: FC
            }, this.peakBytes = Math.max(this.peakBytes, CC), null === this.joinedAtMs || null === IC || zC - IC > 5e3) return null;
          const cC = LI(mI(this.joinedAtMs, zC));
          if (cC <= this.marksPassed) return null;
          this.marksPassed = cC;
          const gC = wC();
          return null !== gC && XI(gC, this.wn) ? {
            mib: sI(CC),
            state: this.state(gC, zC, eI)
          } : null
        }
        lossContext(CC, FC) {
          const {
            last: zC
          } = this;
          return {
            lossMemory: null === zC ? "none" : `${sI(zC.bytes)}:${sI(this.peakBytes)}:${Math.max(0,Math.round(FC-zC.atMs))}`,
            ...null === CC ? {} : {
              lossPlay: this.state(CC, FC)
            }
          }
        }
        state(CC, FC) {
          var zC, IC;
          let {
            backend: wC,
            device: cC,
            reach: gC,
            pixelN: yC,
            pixels: kC,
            samples: GC
          } = CC, vC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lI;
          const pC = CC => null === CC ? "none" : String(Math.min(JC.gb, vC(mI(CC, FC)))),
            nC = null === gC ? "pack_off" : "pack_on",
            MC = null !== (zC = null === (IC = this.last) || void 0 === IC ? void 0 : IC.sunShadows) && void 0 !== zC ? zC : null,
            NC = null === MC ? "sun_na" : MC ? "sun_on" : "sun_off";
          return `${wC}:${nC}:${[(0,dI.m)(gC),NC,cC,Math.min(99,(0,uI.A)(yC)),Math.min(99.9,kC/1e6).toFixed(1),GC,pC(this.joinedAtMs),pC(null===gC?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let SN = null,
      PN = null,
      WN = !1,
      VN = Object.assign((CC => (CC[0] !== aG.b.Board && CC[0] !== aG.b.Leaderboard || (WN = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      aN = () => {},
      HN = () => {},
      RN = null,
      ON = null;
    const bN = new class {
      constructor(CC) {
        this.reached = CC, this.next = 1
      }
      observe(CC) {
        if (!(CC < this.next)) {
          for (; this.next <= CC;) this.next *= 2;
          this.reached(CC)
        }
      }
    }((CC => {
      console.warn(`${ep} chunk cancels from the server this session: ${CC}`)
    }));
    let xN = 1,
      ZN = null,
      EN = null,
      QN = null,
      DN = null,
      uN = null,
      qN = null,
      dN = null,
      hN = null,
      TN = null,
      BN = !1,
      XN = !1,
      mN = 0;
    const LN = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(CC, FC) {
          let {
            activated: zC,
            joining: IC,
            joined: wC
          } = FC;
          if (null !== zC && zC !== this.join && (this.join = zC, this.marked = 0), null === this.join || (null === IC ? !wC : IC !== this.join)) return 0;
          const cC = CC & Mc & ~this.marked;
          return this.marked |= cC, cC
        }
      },
      lN = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(CC, FC, zC) {
          CC !== this.join && (this.join = CC, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(FC), this.waitingSinceMs = zC ? FC : null
        }
        resumed(CC, FC) {
          this.join === CC && (this.join = FC)
        }
        hidden(CC) {
          this.endStretch(CC)
        }
        endStretch(CC) {
          null !== this.waitingSinceMs && (this.waitedMs += CC - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let eN = null,
      sN = !1,
      jN = null,
      KN = null,
      YN = null,
      rN = null;
    const AN = new kc.b(new Gw.d),
      oN = new Gc.d(new Gw.d, {
        request: CC => requestAnimationFrame(CC),
        cancel: CC => {
          cancelAnimationFrame(CC)
        }
      }, (() => {
        zi && (document.removeEventListener("visibilitychange", tf), window.removeEventListener("pagehide", Jf))
      })),
      Ci = new class {
        constructor(CC) {
          this.stalled = CC, this.longest = null, this.onEntry = CC => {
            var FC, zC;
            const IC = CC;
            IC.blockingDuration >= IC.duration / 2 && IC.duration > (null !== (FC = null === (zC = this.longest) || void 0 === zC ? void 0 : zC.duration) && void 0 !== FC ? FC : 0) && (this.longest = IC)
          }, this.observer = (0, pc.i)("long-animation-frame", this.onEntry)
        }
        firstDrawn(CC) {
          if (null === this.observer) return;
          this.observer.takeRecords().forEach(this.onEntry), this.observer.disconnect(), this.observer = null;
          const FC = this.longest;
          if (this.longest = null, null === FC || FC.duration < 5e3 || FC.startTime + FC.duration > CC || document.hidden || performance.getEntriesByType("visibility-state").some((CC => "hidden" === CC.name))) return;
          const zC = new vc.g;
          for (const wC of FC.scripts) zC.add(wC, FC.startTime, CC);
          const IC = zC.blockers(FC.blockingDuration);
          this.stalled(FC.duration, `${(0,vc.v)(FC.duration)} ${(0,vc.m)(FC.duration,IC,0)}`, IC)
        }
      }(((CC, FC, zC) => {
        (0, uw.reportPrePictureStall)(CC, FC, zC, an)
      }));
    let Fi = !1,
      zi = !1,
      Ii = "",
      wi = null;
    const ci = new class {
      constructor(CC) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !CC
      }
      get watching() {
        return null !== this.game
      }
      joined(CC) {
        this.firstSeen ? CC !== this.game && (this.game = null) : null !== CC && (this.firstSeen = !0, this.game = CC)
      }
      frame(CC, FC) {
        const zC = this.game;
        return null === zC ? null : CC === zC ? (this.game = null, null) : nc(FC) ? (this.game = null, zC) : null
      }
    }(Nc.k);
    let gi = null,
      yi = !1,
      ki = !1;
    const Gi = new class {
        constructor(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yz.k;
          this.sp = CC, this.hidden = FC, this.countdown = null, this.stuckJoins = 0, this.ip = null, this.restoringShown = !1, this.published = null
        }
        join(CC) {
          this.end(), this.countdown = new Yz.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !CC()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var CC;
          null === (CC = this.countdown) || void 0 === CC || CC.stop(), this.countdown = null, this.show(null)
        }
        restoring(CC) {
          this.restoringShown = CC, this.show(this.ip)
        }
        show(CC) {
          this.ip = CC;
          const FC = this.restoringShown ? null : CC;
          FC !== this.published && (this.published = FC, this.sp(FC))
        }
      }((CC => {
        kC.k.sp(iC.h, CC)
      })),
      vi = new class {
        constructor(CC) {
          this.sp = CC, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(CC, FC) {
          this.watched.has(CC) || (this.watched.add(CC), CC.addEventListener("webglcontextlost", (() => {
            FC() && this.deviceLost()
          })), CC.addEventListener("webglcontextrestored", (() => {
            FC() && (this.lossPending = !1)
          })))
        }
        frame(CC, FC, zC) {
          (0, Vz.b)(CC) && (this.lossPending = !1);
          const IC = zC - this.lastFrameMs;
          this.lastFrameMs = zC, this.lossPending && FC && (0, Vz.e)(CC) ? (null === this.undrawnSinceMs || IC > 1e3) && (this.undrawnSinceMs = zC) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && zC - this.undrawnSinceMs >= 2e3)
        }
        hold(CC) {
          this.held = CC, this.show(CC || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(CC) {
          CC !== this.shown && (this.shown = CC, this.sp(CC))
        }
      }((CC => {
        kC.k.sp(iC.n, CC), Gi.restoring(CC)
      }));
    dz.c.setGameInView(df);
    const ni = new class {
        constructor(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = CC, this.now = FC, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(CC, FC) {
          this.watched.has(CC) || (this.watched.add(CC), CC.addEventListener("webglcontextlost", (() => {
            FC() && this.contextLost()
          })), CC.addEventListener("webglcontextrestored", (() => {
            FC() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(CC, FC) {
          (0, Vz.e)(CC) && FC && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(CC) {
          const FC = this.lastRestore;
          return null !== FC && CC - FC.atMs < 3e4 ? FC : null
        }
        contextRestored() {
          const CC = this.take();
          if (null === CC) this.lastRestore = null;
          else {
            var FC, zC;
            const IC = this.unheldRestore(CC.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (FC = null === IC || void 0 === IC ? void 0 : IC.firstLostAtMs) && void 0 !== FC ? FC : CC.lostAtMs,
              asked: null !== (zC = null === IC || void 0 === IC ? void 0 : IC.asked) && void 0 !== zC && zC || CC.asked
            };
            const wC = CC.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${wC}_${CC.delay}`, `WebGL2 context restored (${wC}, wasm${(0,Rz.f)()})`)
          }
        }
        gaveUp() {
          const CC = this.take();
          if (null !== CC) {
            var FC;
            const zC = this.unheldRestore(CC.lostAtMs),
              IC = null === zC ? CC.delay : (0, Hz.i)(this.now() - zC.firstLostAtMs),
              wC = CC.asked || null !== (FC = null === zC || void 0 === zC ? void 0 : zC.asked) && void 0 !== FC && FC ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${wC}_${IC}`, `WebGL2 context not restored: rejoining (wasm${(0,Rz.f)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const CC = this.lostAtMs;
          return null === CC ? null : (this.lostAtMs = null, {
            lostAtMs: CC,
            delay: (0, Hz.i)(this.now() - CC),
            asked: this.asked
          })
        }
      }(uw.reportRenderRecovery),
      Mi = new class {
        constructor(CC) {
          var FC, zC, IC, wC;
          this.deps = CC, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (FC = CC.storage) && void 0 !== FC ? FC : uz.m, this.now = null !== (zC = CC.now) && void 0 !== zC ? zC : performance.now.bind(performance), this.wallNow = null !== (IC = CC.wallNow) && void 0 !== IC ? IC : Date.now, this.setTimer = null !== (wC = CC.setTimer) && void 0 !== wC ? wC : (CC, FC) => {
            setTimeout(CC, FC)
          }
        }
        watch(CC, FC) {
          this.watched.has(CC) || (this.watched.add(CC), CC.addEventListener("webglcontextlost", (() => {
            FC() && this.lost()
          })), CC.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const CC = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = CC, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = CC, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const CC = this.now(),
            FC = ++this.generation;
          this.setTimer((() => {
            FC === this.generation && this.end("restored", CC)
          }), 3e4)
        }
        reload(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (FC ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void CC();
          this.heldReload = CC, this.deps.hold(!0);
          const zC = ++this.generation,
            IC = () => this.lastLostAtMs + Uz.d + 5e3,
            wC = () => {
              this.setTimer(cC, Math.max(0, Math.min(5e3, IC() - this.now())))
            },
            cC = () => {
              zC === this.generation && (this.deps.probe() ? this.release("cleared_reload", CC) : this.now() >= IC() ? this.release("gave_up", CC) : wC())
            };
          wC()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const FC = (0, Dz.f)(this.storage);
          null !== FC && this.writeMarker(CC ? {
            lostAt: FC.lostAt
          } : {
            ...FC,
            leftAt: this.wallNow()
          })
        }
        release(CC, FC) {
          this.end(CC), FC()
        }
        end(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const zC = this.firstLostAtMs;
          if (this.clear(), null !== zC) {
            const {
              code: IC,
              message: wC
            } = (0, Dz.m)(CC, FC - zC);
            this.deps.report(IC, wC)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Dz.e)
        }
        writeMarker(CC) {
          this.storage.setItem(Dz.e, CC)
        }
      }({
        report: uw.reportRenderRecovery,
        probe: () => qz("rust_webgl1" === (0, bk.Q)()),
        hold: CC => {
          vi.hold(CC)
        }
      });
    let Ni = !1,
      ii = !0,
      ti = null,
      Ji = null,
      fi = 0,
      Ui = !1,
      Si = !1,
      Pi = null,
      Wi = null,
      Vi = null,
      ai = !1,
      Hi = null,
      Ri = 0;

    function Oi(CC) {
      var FC;
      const zC = new URLSearchParams(CC),
        IC = zC.get("game");
      return IC ? {
        game: IC,
        lobby: null !== (FC = zC.get("lobby")) && void 0 !== FC ? FC : null
      } : null
    }

    function bi() {
      if (null === ZN) return null;
      const {
        canvas: CC,
        element: FC,
        backend: zC
      } = ZN, IC = {
        canvas: FC,
        renderer: wI.e[zC]
      };
      return CC === FC ? IC : {
        ...IC,
        contextEvents: CC,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: CC
      }
    }

    function xi() {
      return fn ??= Promise.all([zC.e(230), zC.e(107), zC.e(123), zC.e(311), zC.e(153), zC.e(294), zC.e(124), zC.e(319), zC.e(315), zC.e(293), zC.e(114), zC.e(60), zC.e(207), zC.e(353), zC.e(314), zC.e(85)]).then((() => zC(55296))).then((CC => (Jn = CC, Object.assign(globalThis, {
        bloxdPreviewPage: CC.pagePreviews()
      }), CC)), (CC => {
        throw fn = null, CC
      })), fn
    }

    function Zi() {
      return tn ??= Promise.all([zC.e(171), zC.e(83)]).then((() => zC(56112))).catch((CC => {
        throw tn = null, new CF.e(CC)
      })), tn
    }
    class Ei {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(CC) {
        return null !== this.host ? CC(this.host) : xi().then((FC => (this.host ??= new FC.WasmPreviewHost(FC.pagePreviews()), CC(this.host))))
      }
      openMob(CC) {
        return this.open((FC => FC.openMob(CC)))
      }
      openPet(CC) {
        return this.open((FC => FC.openPet(CC)))
      }
      openMobLineup(CC) {
        return this.open((FC => FC.openMobLineup(CC)))
      }
      openCharacter(CC, FC) {
        return this.open((zC => zC.openCharacter(CC, FC)))
      }
    }

    function Qi() {
      Nn || (Nn = !0, Gk.d.setHost(new Ei), (0, Bw.k)(), zk.h.setFollower(OJ), Object.assign(globalThis, {
        bloxdPreviews: Gk.d
      }))
    }

    function Di() {
      xi().then((CC => {
        CC.pagePreviews().prefetch()
      }), (() => {}))
    }

    function ui() {
      let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Mn) return;
      Mn = !0, Ni = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), ii = !Ni, console.info(`${ep} starting`), Ni && !(0, vw.f)(window.location.pathname) || Mf(), nn || (nn = !0, (0, iC.Db)(new FI(ft, bt, bi)), (0, MC.q)(new zI), (0, iC.Cb)(new II((() => performance.now() - JM))), (0, iC.tb)()), Ni && kC.k.subscribe("appManagerUpdated|gameState", Jt), Qi(), (0, uw.setCrashScreen)(jf), (0, ly.h)(), (0, Nz.p)();
      let FC = null;
      try {
        FC = Bp("92z2rxs3dst", (() => {
          var CC, FC;
          return null !== (CC = null === (FC = un) || void 0 === FC ? void 0 : FC.ws) && void 0 !== CC ? CC : null
        }), CC, "joysludpwv")
      } catch (IC) {
        console.error(`${ep} probes`, IC)
      }
      const zC = My();
      xJ(), Ni || di(), Pi = FC, qi(FC, zC)
    }

    function qi(CC, FC) {
      fJ(CC).then((CC => {
        var zC;
        (FC(an), En(null !== CC), null !== CC ? (aC = performance.now(), dC("ok"), oN.reach("core_ready", performance.now())) : (qC(), oN.done()), bn(CC), null === CC) ? null === (zC = Jn) || void 0 === zC || zC.pagePreviews().endSession(null === (0, mF.h)()): NM("booted")
      }), (CC => {
        FC(an), En(!1), qC(), oN.done(), bn(null), ef({
          site: Kp,
          error: CC,
          header: null
        }, an)
      }))
    }

    function di() {
      const CC = Oi(window.location.search);
      if (CC) return (0, TF.k)(CC.game) && xJ().request(), void Li(CC.game, CC.lobby);
      const FC = new URLSearchParams(window.location.search).get("ws");
      FC && Zn.then((CC => {
        CC && mi(CC, FC)
      }))
    }

    function Ti() {
      const CC = Hn;
      null !== CC && xi().then((FC => {
        let {
          pageBuiltInAnimationPack: zC
        } = FC;
        zC().provide(CC)
      }), (CC => {
        console.warn(`${ep} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, CC)
      }))
    }
    const Bi = new class {
      constructor(CC) {
        this.deps = CC, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(CC, FC) {
        return this.load(CC, FC, 0)
      }
      async load(CC, FC, zC) {
        var IC;
        const wC = ++this.latest,
          cC = this.deps.compiler;
        if (void 0 === FC || null === FC || "object" !== typeof FC || 0 === Object.keys(FC).length || null === cC) return this.drop(CC), !1;
        if ((null === (IC = this.held) || void 0 === IC ? void 0 : IC.module) === CC && (0, WI.Zc)(this.held.files, FC)) return !1;
        try {
          const [zC, IC] = await Promise.all([cC(), this.deps.builtIns()]);
          if (wC !== this.latest) return !1;
          const gC = await zC(FC, RI, {
            builtIns: IC
          });
          if (wC !== this.latest) return !1;
          const yC = this.call(CC, gC);
          if (void 0 === yC) throw new HI("the compiled animations didn't read against the built-in pack");
          return this.held = {
            module: CC,
            files: FC
          }, OI(yC), !0
        } catch (yC) {
          var gC;
          if (wC !== this.latest) return !1;
          this.drop(CC), 0 === zC && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", yC);
          const IC = (null !== (gC = this.deps.retryAfterMs) && void 0 !== gC ? gC : aI)[zC];
          return void 0 === IC || yC instanceof HI || (0, VI.h)(CC) || setTimeout((() => {
            wC === this.latest && this.load(CC, FC, zC + 1)
          }), IC), !1
        }
      }
      call(CC, FC) {
        try {
          return CC.Jm(FC)
        } catch (zC) {
          throw (0, VI.l)(CC, zC), zC
        }
      }
      clear(CC) {
        this.latest++, this.drop(CC)
      }
      drop(CC) {
        const FC = this.held;
        if (this.held = null, (null === FC || void 0 === FC ? void 0 : FC.module) === CC && !(0, VI.h)(CC)) try {
          this.call(CC, null)
        } catch {}
      }
    }({
      compiler: fI.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: CC
        } = await xi();
        return CC().whenSet()
      },
      warn: bJ
    });

    function Xi(CC) {
      const FC = Hn;
      null !== FC && Bi.apply(FC, CC).then((FC => {
        FC && CC && console.info(`${ep} the texture pack's animations are in (${Object.keys(CC).length} files)`)
      }))
    }
    async function mi(CC, FC) {
      try {
        await (0, CF.k)(CC), eM = Dt(new WebSocket(FC)), null !== eM && Ik.d.setGame(null), Ti()
      } catch (zC) {
        console.error(`${ep} ?ws=${FC} did not attach`, zC)
      }
    }
    async function Li(CC, FC) {
      let IC = !1;
      await ei({
        matchmake: async () => {
          const {
            guestJoinTarget: wC,
            guestJoinWithPack: cC
          } = await zC.e(161).then((() => zC(56114)));
          return IC ? wC(CC, FC, EJ()) : (IC = !0, cC(CC, FC, (FC => QJ(CC, FC)), EJ))
        },
        onFailure: CC => {
          (0, uw.showJoinFailure)(CC, an)
        },
        rejoin: St,
        invalidateTrafficCode: Pt
      })
    }

    function li(CC, FC) {
      oN.done(), (0, uw.reportPageJoinFailure)(CC, an, FC)
    }
    async function ei(CC) {
      var FC;
      let {
        matchmake: zC,
        onFailure: wC,
        rejoin: cC,
        invalidateTrafficCode: gC,
        pageReady: yC,
        signal: kC
      } = CC;
      const GC = () => !0 === (null === kC || void 0 === kC ? void 0 : kC.aborted),
        vC = (0, yz.c)(kC),
        pC = On;
      let nC;
      On = null, null === (FC = Hi) || void 0 === FC || FC.cancel();
      const MC = Ik.d.rejoinHold();
      LM = null, Mf(), (0, ew.h)();
      const NC = (0, mw.gb)("wasm", GU);
      let tC = !1,
        JC = performance.now();
      try {
        if (!await Qn) return {
          kind: "stopped"
        };
        if (GC()) return {
          kind: "EF"
        };
        Zi().catch((() => {}));
        let CC = await zC();
        var fC, UC;
        if (JC = performance.now(), !GC()) kU(null !== (fC = null === (UC = CC.target.session) || void 0 === UC ? void 0 : UC.gameNameWithVariation) && void 0 !== fC ? fC : null);
        const FC = () => performance.now() - CC.matchedAt <= CC.freshMs,
          IC = ri(CC.target).catch((() => {}));
        if (FC() && !GC() && (nC = new Ey(CC.target, {
            signal: kC
          })), GC()) {
          if (ai) return {
            kind: "EF"
          }
        } else lf();
        const wC = null !== pC && void 0 !== pC ? pC : performance.now();
        let gC = () => {};
        GC() || (gC = BC(Rn, LF.k), null === kC || void 0 === kC || kC.addEventListener("abort", gC, {
          once: !0
        }));
        const MC = await oi(Zn, vC).catch((CC => {
          throw On = wC, CC
        }));
        if (gC(), null === kC || void 0 === kC || kC.removeEventListener("abort", gC), null === MC) return {
          kind: "stopped"
        };
        var SC;
        if (XC(wC), GC() || (null !== VC && null !== aC ? (0, iC.jb)("wasm_core_ready", aC) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), CC.target.session && Bn(CC.target.session.gameNameWithVariation)), await oi(IC, vC), !FC() && !GC()) null === (SC = nC) || void 0 === SC || SC.rematched(), CC = await zC(), JC = performance.now();
        if (GC()) return {
          kind: "EF"
        };
        const NC = await ji(CC.target, {
          signal: kC,
          rejoin: cC(CC.target),
          early: nC,
          pageReady: yC
        });
        return tC = !0, {
          kind: "joined",
          game: NC
        }
      } catch (WC) {
        if (WC instanceof DOMException && "AbortError" === WC.name || GC()) return {
          kind: "EF"
        };
        if (Si) return {
          kind: "stopped"
        };
        if (nN && (nN = !1, await gC().catch((CC => {
            console.warn(`${ep} the cached traffic code could not be dropped`, CC)
          }))), !ai && null === await Zn) return {
          kind: "stopped"
        };
        if (WC instanceof pF.e) return wC(WC, performance.now() - JC), {
          kind: "failed",
          error: WC,
          reloading: !1
        };
        const CC = WC instanceof zF.b && WC.code === IC.d.outdatedVersion.code,
          FC = () => null === BM,
          zC = await bU({
            site: uw.JOIN_SITE,
            error: WC,
            outdated: CC
          }, (() => {
            wC(WC, performance.now() - JC)
          }), {
            stillWanted: FC
          });
        return {
          kind: "failed",
          error: WC,
          reloading: zC
        }
      } finally {
        var PC;
        tC || NC.end(), Ik.d.releaseHold(MC);
        const CC = null === (PC = nC) || void 0 === PC ? void 0 : PC.release();
        CC && (0, uw.reportUnusedSeat)(CC, an)
      }
    }

    function si(CC) {
      return CC ? bw(CC, NF.b.get("clientEscMenuOptions").enableLighting) : void 0
    }
    async function ji(CC) {
      var FC, zC, IC;
      let {
        signal: wC,
        rejoin: cC = null,
        early: gC,
        pageReady: yC
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (null !== wC && void 0 !== wC && wC.aborted) throw new DOMException("the join was left", "AbortError");
      const kC = (GC = cN, vC = performance.now(), null !== GC && vC - GC < yy);
      var GC, vC;
      cN = null;
      const pC = new AbortController,
        nC = null !== (FC = null === (zC = CC.session) || void 0 === zC ? void 0 : zC.gameNameWithVariation) && void 0 !== FC ? FC : null;
      kU(nC), It({
        controller: pC,
        game: nC
      }), gN = null, null === (IC = vN) || void 0 === IC || IC.abort(), vN = null, nN = !1, MN = null, NN.clear();
      const MC = () => {
        (0, vz.f)(pC, (0, vz.d)(wC))
      };
      null === wC || void 0 === wC || wC.addEventListener("abort", MC, {
        once: !0
      }), lf();
      try {
        var NC, tC, JC, fC, UC, SC, PC, WC;
        const FC = await Zn;
        if (null === FC || FC.isStopped || Si) throw new Error("no core is running to join a game with");
        const zC = (0, iy.e)(null !== (NC = null === (tC = CC.session) || void 0 === tC ? void 0 : tC.gameNameWithVariation) && void 0 !== NC ? NC : null);
        let IC = si(null !== (JC = null === gC || void 0 === gC ? void 0 : gC.answered()) && void 0 !== JC ? JC : null);
        if (FC.warmBeforeJoin(zC, Jy.d.Play, IC), CC.session && null !== yM) {
          const FC = await oi(yM.join(CC.session.gameNameWithVariation), pC.signal);
          if ((0, ec.o)("webgpuloss")) {
            const zC = CC.session.gameNameWithVariation,
              IC = yM.couldntRunInJoinedGame();
            (0, OG.b)((CC => CC.noteWasmJoin(zC, FC, IC)))
          }
          if (null !== FC) throw new pF.e(FC)
        } else null !== yM && await oi(yM.joinWithoutGame(), pC.signal);
        FC.setAmbient((aC = GM(), Ic({
          flagOn: (0, Aw.g)(),
          forced: (0, Aw.h)(),
          gpuOff: (0, ow.d)(),
          mobile: "undefined" !== typeof window && (0, lw.isMobile)(),
          preset: aC,
          debug: (0, Aw.e)(),
          tier: (0, Aw.i)(),
          armB: (0, Aw.d)()
        }))), zw(GM());
        const [, , , {
          joinRoom: wC
        }] = await oi((0, wz.d)(Promise.all([(0, CF.k)(FC), ri(CC), null === yC || void 0 === yC ? void 0 : yC(), Zi(), vM()]), pC.signal), pC.signal);
        (0, iC.jb)("wasm_join_ready", performance.now());
        const GC = CC.session,
          vC = GC ? {
            ...Ht,
            attachSocket: FC => {
              const zC = Dt(FC, CC.endpoint);
              var IC;
              null !== zC && (sM = {
                conn: zC,
                info: GC
              }, null === (IC = jM) || void 0 === IC || IC(GC.playerDbId));
              return zC
            }
          } : Ht,
          nC = (0, wz.h)(pC.signal),
          MC = {
            ...vC,
            attachSocket: CC => (nC(), vC.attachSocket(CC)),
            seatTaken: CC => {
              const wC = si(CC);
              mM === pC && wC !== IC && (IC = wC, FC.warmBeforeJoin(zC, Jy.d.Play, wC))
            }
          },
          VC = await wC(MC, CC, {
            signal: pC.signal,
            early: gC
          }).finally(nC).catch((CC => {
            throw Ki(CC)
          }));
        if (mM !== pC) throw VC.leave(), new DOMException("the join was left", "AbortError");
        vt(VC), (0, yk.b)().join(), null === (fC = Xn) || void 0 === fC || fC.newGame();
        const HC = Wy(CC, VC.seat.sessionId);
        XM.set(VC, HC), by(HC);
        const RC = performance.now(),
          OC = {
            conn: VC.conn,
            rejoin: cC,
            game: null !== (UC = null === (SC = CC.session) || void 0 === SC ? void 0 : SC.gameNameWithVariation) && void 0 !== UC ? UC : "",
            joinedAt: RC,
            rejoinedAt: kC ? RC : null,
            overflow: null
          };
        YM = OC, Lt(VC, CC.endpoint), performance.mark(Yk.e), null === (PC = uN) || void 0 === PC || PC.joined(), null === (WC = qN) || void 0 === WC || WC.joined(), (0, iC.jb)("wasm_joined", RC), oN.reach("joined", RC), FC.warmBeforeJoin(new Uint32Array, Jy.d.Joined), setTimeout((() => {
          BM === VC && (0, iC.t)()
        }), 0), Ti(), console.info(`${ep} joined ${CC.roomName} as ${VC.seat.sessionId} at ${Math.round(performance.now())} ms`);
        const bC = gN;
        gN = null, null !== bC && it(OC, bC.mask, bC.frames);
        const xC = NN.get(VC.conn);
        return NN.clear(), void 0 !== xC && (vt(null), Wt(VC.conn, xC.code, xC.reason)), VC
      } finally {
        var VC;
        null === wC || void 0 === wC || wC.removeEventListener("abort", MC), mM === pC && Gt(BM, null), (null === (VC = yN) || void 0 === VC ? void 0 : VC.join) === pC && (yN = null)
      }
      var aC
    }

    function Ki(CC) {
      if (!(CC instanceof zF.b)) return CC;
      if ("roomError" === CC.stage && null !== MN) return Yi(new zF.b(CC.message, CC.stage, CC.code, MN), CC);
      const FC = "closed" === CC.stage && null !== yN ? NN.get(yN.conn) : void 0;
      return void 0 === FC ? CC : Yi(new zF.b(CC.message, CC.stage, FC.code, null, CC.socketOpened), CC)
    }

    function Yi(CC, FC) {
      return CC.stack = FC.stack, CC
    }

    function ri(CC) {
      return CC.session ? Tn.forJoin(CC.session.gameNameWithVariation) : Promise.resolve()
    }

    function Ai(CC, FC) {
      Tn.ahead(CC, FC)
    }

    function oi(CC, FC) {
      return (0, vz.m)(FC), new Promise(((zC, IC) => {
        const wC = () => {
          IC((0, vz.d)(FC))
        };
        FC.addEventListener("abort", wC, {
          once: !0
        }), CC.then((CC => {
          FC.removeEventListener("abort", wC), zC(CC)
        }), (CC => {
          FC.removeEventListener("abort", wC), IC(CC)
        }))
      }))
    }

    function Ct() {
      var CC, FC;
      return null !== (CC = null === (FC = yM) || void 0 === FC ? void 0 : FC.runsInJoinedGame()) && void 0 !== CC && CC
    }

    function Ft() {
      var CC, FC;
      return null !== (CC = null === (FC = yM) || void 0 === FC ? void 0 : FC.couldntRunInJoinedGame()) && void 0 !== CC ? CC : null
    }

    function zt() {
      It(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function It(CC) {
      var FC, zC, IC;
      let wC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var cC;
      (null !== BM && kt(), yf(null === CC ? "left" : "replaced"), null === CC && oN.done(), null === (FC = qN) || void 0 === FC || FC.left(), st(), null === un || un.left) || (un.left = !0, null === (cC = (0, CF.h)()) || void 0 === cC || cC.socketLeft(), (0, MC.u)({
        websocketUrl: null
      }));
      mM && (0, vz.f)(mM, new DOMException("the join was left", "AbortError")), nt(null !== CC), null === (zC = yM) || void 0 === zC || zC.leave();
      const gC = BM;
      null !== CC && Ik.d.setGame(CC.game), Gt(null, null !== (IC = null === CC || void 0 === CC ? void 0 : CC.controller) && void 0 !== IC ? IC : null), (0, yk.b)().leave(wC), null === gC || void 0 === gC || gC.leave(), null === CC && (gt = !0, yt()), pt(0), (0, zz.f)()
    }

    function wt() {
      return null !== Un && 0 !== (Un.headerWord(NI.bb.LoadSteps) & NI.nb.PlayerBound) && Ef() && !vi.isShown()
    }

    function ct() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const FC = performance.now();
      return (0, iw.o)(CC, FC - kN, FC - GN)
    }
    let gt = !1;

    function yt() {
      const CC = Un;
      !gt || OM || ii || (gt = !1, Si || null === CC || CC.isStopped || CC.releaseLeftGame())
    }

    function kt() {
      if (null !== EN) try {
        EN.joinedGameChanging()
      } catch (CC) {
        LJ(CC)
      }
    }

    function Gt(CC, FC) {
      var zC, IC, wC;
      if (null !== FC && FC !== mM && (ki = document.hidden), null === CC) Gi.end(), UN.left();
      else if (null === BM) {
        var cC;
        Gi.join(wt), UN.joined(performance.now(), !0 === (null === (cC = yM) || void 0 === cC ? void 0 : cC.runsInJoinedGame()))
      }
      CC !== BM && (kt(), null !== BM && wi !== CC && (mJ(), null === (IC = rN) || void 0 === IC || IC.left(), rN = null));
      (BM = CC, mM = FC, null === (zC = An) || void 0 === zC || zC.setPlaying(null !== BM || null !== mM), null !== BM || null !== mM) && (null === (wC = Kn) || void 0 === wC || wC.wake());
      ci.joined(CC), null === BM && null === mM || (gt = !1), null === BM && null === mM && Ik.d.setGame(void 0)
    }

    function vt(CC) {
      Gt(CC, mM)
    }

    function pt(CC) {
      const FC = Un;
      return null !== vn && !Si && null !== FC && !FC.isStopped && (!!vn(zF.d, 0, (0, zF.x)(CC)) && (EM = !0, 0 === CC || OM || oJ(FC, !1, "all"), !0))
    }

    function nt() {
      var CC, FC;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, mw.h)();
      const zC = null !== (CC = null === (FC = YM) || void 0 === FC ? void 0 : FC.overflow) && void 0 !== CC ? CC : null;
      YM = null, null !== zC && (0, uw.reportEventOverflow)(zC, an)
    }

    function Mt() {
      null !== BM || null !== mM ? zt(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : ut()
    }

    function Nt(CC, FC) {
      console.warn(`${ep} the event buffer refused records in ${FC} frames (categories ${CC})`), Si || (null !== YM ? it(YM, CC, FC) : null !== mM && tt(mM, CC, FC))
    }

    function it(CC, FC, zC) {
      const IC = CC.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      IC.frames += zC, IC.acks++, IC.mask |= FC;
      const wC = Gy(FC, CC, performance.now());
      "none" !== wC && queueMicrotask((() => {
        if (YM !== CC) return;
        const FC = "rejoin" === wC && ct();
        IC.outcome = FC ? "rejoined" : "failed", Vt(py(null !== CC.rejoin, FC), CC.rejoin, FC), zt(), FC && (cN = performance.now())
      }))
    }

    function tt(CC, FC, zC) {
      var IC;
      const wC = vy((null === (IC = yN) || void 0 === IC ? void 0 : IC.join) === CC ? yN : null, FC);
      "keep" === wC ? gN = {
        mask: FC,
        frames: zC
      } : "fail" === wC && (0, vz.f)(CC, new Error("the join's net session was lost to an event overflow"))
    }

    function Jt() {
      Ni && Qy({
        mesh: Xn,
        worldgen: dn,
        modelPool: CM
      }, NF.b.get("gameState"))
    }

    function ft(CC) {
      var FC;
      (ii = CC, CC) && (null === (FC = Kn) || void 0 === FC || FC.wake());
      ti && Ut(ti, CC), yt()
    }

    function Ut(CC, FC) {
      CC.style.visibility = FC ? "visible" : "hidden"
    }

    function St(CC) {
      var FC;
      const zC = CC.roomName,
        IC = null !== (FC = CC.joinOptions.lobbyName) && void 0 !== FC ? FC : null;
      return () => {
        Li(zC, IC)
      }
    }

    function Pt() {
      return zC.e(161).then((() => zC(56114))).then((CC => {
        let {
          invalidateGuestTrafficCode: FC
        } = CC;
        return FC()
      })).catch((CC => {
        console.warn(`${ep} the cached traffic code could not be dropped`, CC)
      }))
    }

    function Wt(CC, FC, zC) {
      var wC, cC, gC;
      let yC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Si) return;
      if ((null === (wC = YM) || void 0 === wC ? void 0 : wC.conn) !== CC) return void(null !== mM && NN.set(CC, {
        code: FC,
        reason: zC
      }));
      yf("lost");
      const kC = (null === (cC = wi) || void 0 === cC ? void 0 : cC.conn) !== CC,
        {
          rejoin: GC,
          game: vC,
          joinedAt: pC
        } = YM;
      nt(), et();
      const nC = (0, oC.d)(FC, (0, Sy.e)(CC));
      if (console.info(`${ep} the game's connection closed with code ${FC} (${null!==(gC=nC.name)&&void 0!==gC?gC:"unrecognised"})`), FC === IC.d.gameOrPluginKick.code || yC || (0, uw.reportDisconnect)(nC, an, {
          closeReason: zC,
          sinceJoinedMs: performance.now() - pC,
          game: vC
        }), nC.requiresRefresh) {
        const CC = "outdatedVersion" === nC.name,
          zC = new Error(`the game's connection closed with code ${FC}`),
          IC = () => null === YM && null === mM;
        return void bU({
          site: uw.JOIN_SITE,
          error: zC,
          outdated: CC
        }, (() => {
          IC() && Vt(nC, null, !1)
        }), {
          stillWanted: IC
        })
      }
      const MC = nC.canReconnect ? GC : null,
        NC = null !== MC && (nC.automaticallyReconnect || kC && ki && "inactivity" === nC.name) && ct(FC);
      Vt(nC, MC, NC)
    }

    function Vt(CC, FC, zC) {
      var wC;
      let cC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Ui) return;
      Ik.d.unwantedLeave(zC && null !== FC && 0 === pN.size), null === (wC = vN) || void 0 === wC || wC.abort();
      const gC = new AbortController;
      vN = gC;
      const yC = null === FC ? null : () => {
        gC.signal.aborted || (gC.abort(), FC())
      };
      if (zC && null !== yC) {
        const FC = CC.code === IC.d.roomOutOfMemory.code;
        kN = performance.now(), FC && (GN = kN);
        const zC = new Yz.e(iw.e, (() => {
          kN = performance.now(), FC && (GN = kN), yC()
        }));
        gC.signal.addEventListener("abort", (() => {
          zC.stop()
        }))
      }
      const kC = {
        code: CC.code,
        name: CC.name,
        reason: CC.reason,
        reasonKey: cC.reasonKey,
        reconnect: yC,
        reconnecting: zC,
        requiresRefresh: CC.requiresRefresh,
        canPlayAgain: cC.canPlayAgain
      };
      if (pN.size > 0)
        for (const IC of [...pN]) try {
          IC(kC)
        } catch (GC) {
          console.error(`${ep} an unwanted-leave listener threw`, GC)
        } else qF((0, RF.i)(CC, null !== yC, zC), gC.signal).then((FC => {
          FC && (null !== yC ? yC() : CC.requiresRefresh && (0, nF.l)())
        }))
    }
    const Ht = {
      attachSocket: CC => Dt(CC),
      onConnection: CC => (iN.add(CC), () => {
        iN.delete(CC)
      }),
      sendRaw: (CC, FC) => {
        const zC = un;
        return null !== zC && zC.conn === CC && uf(zC, FC)
      },
      leaveRoom: pt,
      closeSocket: CC => {
        var FC;
        (null === (FC = un) || void 0 === FC ? void 0 : FC.conn) === CC && ut()
      },
      flushNet: qt
    };

    function Rt(CC) {
      Zn.then((FC => {
        null === FC || FC.isStopped || Si ? console.warn(`${ep} the play sources threw as they attached, after the client stopped`, CC) : ef({
          site: Yp,
          error: CC,
          header: null
        }, an)
      }))
    }

    function Ot(CC) {
      var FC;
      let {
        aux: zC,
        payload: IC
      } = CC;
      null === (FC = Un) || void 0 === FC || FC.queueOptions(zC, IC)
    }

    function bt(CC, FC) {
      Ot(Kk(CC, FC))
    }

    function xt(CC) {
      var FC;
      dM = CC, null === (FC = Un) || void 0 === FC || FC.setUiPrefs(CC)
    }

    function Zt(CC, FC) {
      Vn.setMaster(CC, FC)
    }

    function Et(CC) {
      var FC;
      hM = CC, null === (FC = Un) || void 0 === FC || FC.setEnvPrefs(CC)
    }

    function Qt(CC) {
      var FC;
      TM = CC, null === (FC = Un) || void 0 === FC || FC.setLookPrefs(CC)
    }

    function Dt(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(CC.url).origin,
        IC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (CC.readyState === WebSocket.CLOSING || CC.readyState === WebSocket.CLOSED) return console.warn(`${ep} a closing or closed socket can't be attached`), null;
      const wC = Un;
      if (!wC || wC.isStopped) return console.warn(`${ep} no core is running to attach a socket to`), CC.close(), null;
      if (null === (0, CF.h)()) return console.warn(`${ep} the game has not started to attach a socket to`), CC.close(), null;
      if (tM > MI.O) return console.warn(`${ep} this core has attached all the sockets it can; reload to play on`), CC.close(), null;
      if (EM && !OM && (oJ(wC, !1, "all"), wC.isStopped || Si)) return CC.close(), null;
      ut();
      const cC = tM++;
      if (!cJ(wC, "open", cC, IC ? MI.yc.Resume : 0)) return CC.close(), null;
      IC || (qM = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        dg: wC.headerWord(NI.bb.PingSent)
      }, Fz.d.reset()), yN = null === mM ? null : {
        join: mM,
        conn: cC,
        activated: !1
      }, CC.binaryType = "arraybuffer";
      const gC = new Rw((() => {
          Xt(wC, yC, gC)
        })),
        yC = {
          ws: CC,
          conn: cC,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: IC,
          token: null,
          detach: () => {
            gC.dispose(), CC.removeEventListener("message", kC), CC.removeEventListener("open", GC), CC.removeEventListener("close", vC)
          }
        },
        kC = CC => {
          if (CC.data instanceof ArrayBuffer) {
            var FC, zC;
            const kC = new Uint8Array(CC.data);
            var IC;
            if (gC.heard(), (null === (FC = YM) || void 0 === FC ? void 0 : FC.conn) === cC) null === (IC = rM) || void 0 === IC || IC.route.onHeard(gC.heardForMs);
            qM.lastMessageAt = performance.now(), qM.bytes += kC.byteLength, yC.token = null !== (zC = (0, Ow.h)(kC)) && void 0 !== zC ? zC : yC.token, WU(wC, cC, kC)
          }
        },
        GC = () => {
          IC || (0, iC.jb)("wasm_socket_open", performance.now());
          for (const FC of yC.pending.splice(0)) CC.send(FC);
          yC.pendingBytes = 0
        },
        vC = CC => {
          if (un === yC && wC.rings.net.cursor > 0 && oJ(wC, !1, "all"), un === yC) {
            if (yC.detach(), un = null, ht(wC, yC, CC.code, CC.reason) || dt(wC, yC)) return;
            cJ(wC, "close", cC), mt(cC, yC.left), Wt(cC, CC.code, CC.reason)
          }
        };
      return CC.addEventListener("message", kC), CC.addEventListener("open", GC), CC.addEventListener("close", vC), un = yC, null === (FC = (0, CF.h)()) || void 0 === FC || FC.socketAttached(cC), (0, MC.u)({
        websocketUrl: zC
      }), cC
    }

    function ut() {
      const CC = un;
      if (!CC) return;
      const FC = Un,
        zC = CC.resume;
      zC && (qt(), un !== CC) || (un = null, CC.detach(), CC.ws.close(), null !== FC && (dt(FC, CC) || zC && ht(FC, CC, zn)) || (null !== FC && cJ(FC, "close", CC.conn), mt(CC.conn, CC.left)))
    }

    function qt() {
      const CC = Un;
      null !== CC && !CC.isStopped && !Si && !OM && CC.rings.net.cursor > 0 && oJ(CC, !1, "all")
    }

    function dt(CC, FC) {
      var zC;
      if (!FC.resume) return !1;
      const IC = rM;
      return null !== IC && null !== FC.token && "" !== FC.token && (IC.pendingHold = {
        conn: FC.conn,
        token: `${IC.roomId}:${FC.token}`,
        silent: !1
      }), cJ(CC, "close", FC.conn), null === (zC = (0, CF.h)()) || void 0 === zC || zC.socketDetached(FC.conn), !0
    }

    function ht(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const cC = Bt(FC, zC);
      if (null === cC) return !1;
      const {
        held: gC,
        token: yC,
        game: kC,
        joinedAt: GC
      } = cC;
      if (!cJ(CC, "close", FC.conn, MI.R.Held)) return !0;
      console.warn(`${ep} the game's connection ${wC?"went silent":`dropped with code ${zC}`}, holding it`);
      const vC = {
        closeReason: IC,
        sinceJoinedMs: performance.now() - GC,
        game: kC
      };
      return (0, uw.reportDisconnect)((0, oC.d)(zC), an, vC, wC ? "silent" : void 0), gC.heldConn = FC.conn, gC.dropCode = zC, gC.pendingHold = {
        conn: FC.conn,
        token: `${gC.roomId}:${yC}`,
        silent: wC
      }, OM || oJ(CC, !1, "all"), !0
    }

    function Tt(CC) {
      var FC;
      const zC = rM,
        IC = null !== (FC = null === zC || void 0 === zC ? void 0 : zC.pendingHold) && void 0 !== FC ? FC : null;
      if (null !== zC && null !== IC && IC.conn === CC) return zC.pendingHold = null, zC.heldConn = CC, IN = 0, console.warn(`${ep} the core holds the game, reconnecting`), zC.route.onDropped(IC.silent), void zC.resume.onDropped(IC.token);
      if (CC === IN) {
        IN = 0;
        const FC = Un;
        null === FC || FC.isStopped || (console.info(`${ep} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), cJ(FC, "close", CC))
      }
    }

    function Bt(CC, FC) {
      const zC = rM,
        wC = YM,
        cC = CC.token;
      return null === zC || null === wC || Si || CC.left || wC.conn !== CC.conn || null === cC || "" === cC ? null : (0, IC.k)(FC) && zC.resume.canHoldSeat() ? {
        held: zC,
        token: cC,
        game: wC.game,
        joinedAt: wC.joinedAt
      } : null
    }

    function Xt(CC, FC, zC) {
      const IC = un !== FC || CC.isStopped ? null : Bt(FC, Fn);
      null !== IC && (IC.held.route.onSilent(zC), FC.detach(), un = null, ht(CC, FC, Fn, "", !0), FC.ws.close())
    }

    function mt(CC, FC) {
      var zC;
      null === (zC = (0, CF.h)()) || void 0 === zC || zC.closeGame(CC), (0, lk.b)().close(CC), FC || (0, MC.u)({
        websocketUrl: null
      })
    }

    function Lt(CC, FC) {
      et();
      const zC = {
        route: new CG(FC, Zi),
        roomId: CC.seat.room.roomId,
        heldConn: 0,
        dropCode: 0,
        pendingHold: null,
        resume: new Hw({
          reconnect: (CC, FC, IC, wC) => ot(zC, CC, FC, IC, wC),
          releaseSeat: CC => {
            Yt(zC, CC)
          },
          isLive: () => rM === zC && null !== YM && !Si,
          yE: CC => {
            wN = CC, lt()
          },
          onReconnected: CC => {
            IJ(CC, zC.route.endpoint)
          },
          onLanded: () => {
            zC.route.onDropEnded("back")
          },
          onGaveUp: (CC, FC) => {
            wJ(zC, CC, FC)
          }
        })
      };
      rM = zC, null !== AM && AM.conn === CC.conn && zC.resume.onInitialInfo(AM)
    }

    function lt() {
      const CC = wN;
      if (null === CC) return;
      const FC = (0, CF.h)();
      Si || null === FC || FC.yE(CC) ? wN = null : performance.now() - QM.pause >= gn && (QM.pause = performance.now(), console.warn(`${ep} the cmd ring had no room for SetPaused(${CC}): written before the next frame`))
    }

    function et() {
      const CC = rM;
      rM = null, null === CC || void 0 === CC || CC.resume.dispose()
    }

    function st() {
      null !== rM && jt(rM, "left")
    }

    function jt(CC, FC) {
      var zC, IC;
      const {
        heldConn: wC
      } = CC, cC = CC.resume.resumingConn;
      CC.heldConn = 0, CC.pendingHold = null, rM === CC && (rM = null), CC.route.onDropEnded("left" === FC ? "left" : "lost"), "left" === FC ? CC.resume.leave() : CC.resume.dispose(), 0 === IN || (null === (zC = un) || void 0 === zC ? void 0 : zC.conn) !== IN || "left" === FC && (null === (IC = BM) || void 0 === IC ? void 0 : IC.conn) === IN || zJ(IN), "gaveUp" === FC && 0 !== cC && zJ(cC), 0 !== wC && "refused" !== FC && (console.info(`${ep} the game held through its drop ${"left"===FC?"was left":"is given up"}`), null === Un || Un.isStopped || cJ(Un, "close", wC), mt(wC, !1))
    }

    function Kt(CC, FC) {
      const zC = FC.indexOf(":");
      return {
        roomId: zC < 0 ? CC.roomId : FC.slice(0, zC),
        roomToken: FC.slice(zC + 1)
      }
    }
    async function Yt(CC, FC) {
      const {
        roomId: zC,
        roomToken: IC
      } = Kt(CC, FC);
      try {
        const {
          leaveHeldSeat: FC
        } = await Zi();
        await FC(CC.route.endpoint, zC, IC)
      } catch (wC) {
        console.warn(`${ep} the held seat of a game left while it reconnected couldn't be released`, wC)
      }
    }

    function rt(CC) {
      (0, fC.logClientMeasurement)("join_preload", CC, {
        client: "wasm"
      })
    }

    function At(CC) {
      var FC;
      AM = CC;
      const zC = CC.replayOffer && zN !== CC.conn;
      FN = zC ? CC.conn : 0, oM = zC || CN.has(CC.conn) ? 0 : CC.conn, mC.admitted(), CC.conn === IN && (IN = 0);
      const IC = rM;
      null !== IC && (null === (FC = YM) || void 0 === FC ? void 0 : FC.conn) === CC.conn && IC.resume.onInitialInfo(CC)
    }
    async function ot(CC, FC, zC, IC, wC) {
      const {
        roomId: cC,
        roomToken: gC
      } = Kt(CC, FC);
      if (null === Un || Un.isStopped || Si) throw new Error("no core is running to resume the game on");
      const [{
        resumeRoom: yC
      }, kC] = await oi(Promise.all([Zi(), CC.route.next(zC)]), zC), {
        endpoint: GC,
        asked: vC,
        sharesConnection: pC,
        maybeSlow: nC
      } = kC;
      vC && wC();
      const MC = {
        ...Ht,
        attachSocket: FC => rM !== CC || 0 === CC.heldConn ? (FC.close(), null) : Dt(FC, GC, !0)
      };
      try {
        const FC = await yC(MC, GC, cC, gC, {
          signal: zC,
          onAttached: () => {
            IC(nC)
          },
          sharesQuestionConnection: pC
        });
        return CC.route.onSeatTaken(GC), FC
      } catch (NC) {
        throw CC.route.onAttemptFailed(GC, NC), NC
      }
    }

    function CJ(CC) {
      var FC, zC;
      IN = CC;
      const IC = rM;
      if (null === IC || 0 === IC.heldConn || (null === (FC = un) || void 0 === FC ? void 0 : FC.conn) !== CC || !un.resume || null === YM) return;
      console.info(`${ep} the game resumed on conn ${CC}, waiting for its InitialInfo`);
      const wC = IC.heldConn;
      IC.heldConn = 0, un.resume = !1, YM.conn = CC, (null === (zC = sM) || void 0 === zC ? void 0 : zC.conn) === wC && (sM = {
        conn: CC,
        info: sM.info
      }), Fz.d.apply({
        shopInfo: null,
        _shopVersion: BF.c
      })
    }

    function FJ(CC) {
      const FC = CC.heldConn,
        zC = CC.dropCode;
      jt(CC, "refused"), console.info(`${ep} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
        mt(FC, !1), Wt(FC, zC, "", !0)
      }))
    }

    function zJ(CC) {
      var FC;
      const zC = un;
      (null === zC || void 0 === zC ? void 0 : zC.conn) === CC && (zC.left = !0, null === (FC = (0, CF.h)()) || void 0 === FC || FC.socketLeft(), (0, MC.u)({
        websocketUrl: null
      }), pt(CC) ? setTimeout((() => {
        un === zC && ut()
      }), zF.c) : ut())
    }

    function IJ(CC, FC) {
      const zC = BM;
      if (null !== zC && zC !== CC) {
        const IC = XM.get(zC);
        void 0 !== IC && XM.set(CC, {
          ...IC,
          endpoint: FC
        }), wi === zC && (wi = CC), sz(zC, CC), lN.resumed(zC, CC), zC.detach()
      }
      vt(CC)
    }

    function wJ(CC, FC, zC) {
      var IC, wC;
      console.warn(`${ep} gave up reconnecting (${zC.reason}, ${zC.attempts} attempts)`, zC.lastError), (0, uw.reportReconnectGaveUp)(zC, an);
      const cC = null !== (IC = null === (wC = YM) || void 0 === wC ? void 0 : wC.rejoin) && void 0 !== IC ? IC : null;
      jt(CC, "gaveUp"), nt();
      Vt({
        code: CC.dropCode,
        name: null,
        reason: In,
        canReconnect: !FC,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      }, FC ? null : cC, !1, {
        reasonKey: wn,
        canPlayAgain: FC
      })
    }

    function cJ(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        wC = !1;
      return MU(CC, (() => {
        const {
          net: cC
        } = CC.rings;
        wC = "open" === FC ? cC.writeOpen(zC, IC) : cC.writeClose(zC, IC), wC || CC.crash(kw.m, `a socket ${FC} did not fit the net-in ring`)
      })), wC
    }

    function gJ(CC, FC) {
      let {
        decline: zC,
        detail: IC,
        details: wC,
        facts: cC
      } = FC, gC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const yC = "noContext" === zC ? "noContext" : "blockedAfterLoss" === zC ? "graphicsLost" : CC;
      (0, uw.showUnsupported)(yC, "unsupported", IC, {
        details: {
          ...wC,
          decline: zC
        },
        stillNone: gC,
        facts: cC
      })
    }
    const yJ = 1500;

    function kJ(CC) {
      return (0, bI.C)(CC) && (0, bI.G)(CC)
    }

    function GJ(CC, FC) {
      const zC = (0, bI.G)(CC),
        IC = zC ? (0, bI.Tb)() : "",
        wC = (0, bI.zb)(IC),
        cC = (0, bI.Cb)(IC),
        gC = wC || FC && !cC ? "blockedAfterLoss" : zC ? "noContext" : "unsupported",
        yC = `No WebGPU or WebGL2, and WebGL1 lacks ${CC.missing.join(", ")}`;
      return {
        decline: gC,
        detail: "" === IC ? yC : `${yC}; ${IC}`,
        details: {
          missing: CC.missing.join(",")
        },
        facts: {
          lostInTab: String(FC),
          lastDrew: Lk(),
          glOnPage: hk()
        },
        retries: "unsupported" !== gC && Ni,
        saysBlocked: wC,
        saysOff: cC
      }
    }
    async function vJ(CC, FC, zC) {
      const {
        detail: IC,
        details: wC,
        facts: cC
      } = CC;
      let gC = CC,
        yC = CC;
      const kC = "blockLeft" === FC ? `${IC}; again` : IC;
      console.warn(`${ep} ${kC}: waiting for a WebGL context`);
      const GC = performance.now(),
        vC = await Dk({
          sleep: (CC, FC) => (0, pz.e)(CC, FC).catch((() => {})),
          timeLeftMs: "blockLeft" === FC ? () => (0, Tk.k)(Date.now()) : void 0,
          repick: async () => {
            const CC = await (0, bk.gb)();
            if (!kJ(CC)) return {
              Ii: CC
            };
            const FC = GJ(CC, zC);
            return FC.saysOff && !gC.saysOff && (gC = FC), null
          },
          screenOutdated: () => yC !== gC,
          showScreen: (CC, FC) => {
            yC = gC;
            const zC = (0, RF.m)("blockedAfterLoss" === gC.decline ? "graphicsLost" : "noContext", (0, uk.c)(), {
              stillNone: FC,
              keepsTrying: !gC.saysOff,
              framed: (0, nw.e)()
            });
            return (0, uw.reportNoGraphicsScreen)(zC, "waiting"), qF({
              ...zC,
              cancel: Ni ? zC.cancel : null
            }, CC)
          }
        }),
        pC = String(Math.round(performance.now() - GC));
      if (null === vC.picked) {
        const CC = vC.gaveUp ? "waited" : "left";
        return (0, uw.reportLoadRecovery)({
          step: "noContext",
          outcome: "gaveUp",
          tries: vC.tries,
          detail: `${kC}; ${CC}`,
          details: {
            ...wC,
            waitedMs: pC
          },
          facts: cC
        }), vC.gaveUp ? {
          gaveUp: gC
        } : ((0, nF.i)("/"), null)
      }
      const {
        Ii: nC
      } = vC.picked;
      if (!(0, bI.C)(nC)) {
        var MC;
        const CC = null !== (MC = null === nC || void 0 === nC ? void 0 : nC.backend) && void 0 !== MC ? MC : "none";
        (0, uw.reportLoadRecovery)({
          step: "noContext",
          outcome: "recovered",
          tries: vC.tries,
          detail: kC,
          details: {
            ...wC,
            backend: CC,
            waitedMs: pC
          },
          facts: cC
        }), null !== nC && (0, bk.bb)(nC.backend)
      }
      return vC.picked
    }
    async function pJ(CC, FC) {
      const zC = (0, bI.C)(CC) ? GJ(CC, FC) : null;
      if (null === zC || void 0 === zC || !zC.retries) return CC;
      console.warn(`${ep} ${zC.detail}: picking again in ${yJ} ms`), await new Promise((CC => {
        setTimeout(CC, yJ)
      }));
      const IC = await (0, bk.gb)();
      var wC;
      (0, bI.C)(IC) || ((0, uw.reportNoBackendRetry)("reprobed", zC.decline, zC.detail, {
        ...zC.details,
        backend: null !== (wC = null === IC || void 0 === IC ? void 0 : IC.backend) && void 0 !== wC ? wC : "none"
      }, zC.facts), null !== IC && (0, bk.bb)(IC.backend));
      return IC
    }

    function nJ(CC) {
      const {
        decline: FC,
        detail: zC,
        details: IC,
        facts: wC,
        retries: cC
      } = CC;
      if (cC && (0, oF.i)()) return (0, uw.reportNoBackendRetry)("reload", FC, zC, IC, wC), void tJ(`${zC}, again after ${yJ} ms`);
      gJ("browser", cC ? {
        ...CC,
        details: {
          ...IC,
          afterReload: String(oF.u)
        }
      } : CC)
    }

    function MJ(CC) {
      return !(!Ni || !(0, ZI.h)(CC) || (0, bk.i)()) && ((0, oF.i)() ? ((0, oF.w)(), (0, ZI.g)(CC) && (0, xI.f)(), (0, uw.reportGlOpenReload)(CC.message), iJ(), tJ(`the renderer couldn't open (${CC.message})`), !0) : (oF.s && (CC.message += NJ), !1))
    }
    const NJ = "; again after a reload";

    function iJ() {
      try {
        hf()
      } catch (CC) {
        console.warn(`${ep} stopping before the reload threw`, CC)
      }
    }

    function tJ(CC) {
      console.warn(`${ep} ${CC}: reloading once more onto the wasm client`), (0, bk.B)(), YJ()
    }

    function JJ() {
      return Ni && "address" !== oF.n.reason
    }
    async function fJ(CC) {
      var FC, IC, wC, cC, gC, yC;
      if (Ri > 0 && (xC = Ri, ZC = performance.now(), VC = null, aC = null, RC = "previews", OC = null, bC = !1, (0, uw.setCrashCoreRecycles)(Ri)), "undefined" === typeof WebAssembly) return gJ("noWebAssembly", {
        decline: "unsupported",
        detail: "This browser has no WebAssembly",
        details: {}
      }), null;
      const kC = (0, bk.cb)();
      let GC = await (0, bk._)();
      const vC = kJ(GC) ? GJ(GC, kC) : null,
        pC = null === vC ? null : (0, Tk.c)(vC.saysBlocked, Date.now());
      if (null !== vC && null !== pC) {
        const CC = await vJ(vC, pC, kC);
        if (null === CC) return null;
        if ("gaveUp" in CC) return (0, uw.setCrashBackend)("unsupported"), gJ("browser", {
          ...CC.gaveUp,
          details: {
            ...CC.gaveUp.details,
            afterWait: "true"
          }
        }, !0), null;
        GC = CC.Ii
      }
      const nC = await pJ(GC, kC);
      if ((0, uw.setCrashBackend)((0, bI.C)(nC) ? "unsupported" : null !== (FC = null === nC || void 0 === nC ? void 0 : nC.backend) && void 0 !== FC ? FC : "none"), (0, bI.C)(nC)) return nJ(GJ(nC, kC)), null;
      if ((0, ec.o)("render")) try {
        const {
          startRenderDebug: CC
        } = await Promise.all([zC.e(107), zC.e(67)]).then((() => zC(8432)));
        CC(nC)
      } catch (hF) {
        console.warn("The render debug topic didn't load", hF)
      }
      if ((0, ec.o)("renderlite")) try {
        const {
          startRenderLite: CC
        } = await Promise.all([zC.e(351), zC.e(68)]).then((() => zC(56122)));
        DN = CC(nC)
      } catch (hF) {
        console.warn("The renderlite debug topic didn't load", hF)
      }
      if ((0, ec.o)("stall")) try {
        const {
          startStallDebug: CC
        } = await zC.e(77).then((() => zC(56125)));
        uN = CC()
      } catch (hF) {
        console.warn("The stall debug topic didn't load", hF)
      }
      if ((0, ec.o)("spawn")) try {
        const {
          SpawnDebug: CC
        } = await zC.e(76).then((() => zC(56130)));
        qN = new CC({
          position: BJ,
          chunkLoaded: (CC, FC, zC) => {
            var IC, wC;
            return null !== (IC = null === (wC = (0, CF.h)()) || void 0 === wC ? void 0 : wC.chunks.isLoaded(CC, FC, zC)) && void 0 !== IC && IC
          }
        })
      } catch (hF) {
        console.warn("The spawn debug topic didn't load", hF)
      }
      if ((0, ec.o)("playercount")) try {
        const {
          startPlayerCountDebug: CC
        } = await Promise.all([zC.e(352), zC.e(66)]).then((() => zC(56135)));
        CC()
      } catch (hF) {
        console.warn("The playercount debug topic didn't load", hF)
      }
      if ((0, ec.o)("renderprobe")) try {
        const {
          startRenderProbe: CC
        } = await zC.e(69).then((() => zC(56139)));
        CC(nC)
      } catch (hF) {
        console.warn("The renderprobe debug topic didn't load", hF)
      }
      if ("webgl" === (null === nC || void 0 === nC ? void 0 : nC.backend) && Ni && "address" !== oF.n.reason) {
        const CC = (0, gy.b)(nC);
        null !== CC && (0, Cz.i)(CC)
      }
      const MC = null !== (IC = null === nC || void 0 === nC ? void 0 : nC.backend) && void 0 !== IC ? IC : null;
      fN.adapter = null !== (wC = null === nC || void 0 === nC ? void 0 : nC.adapter) && void 0 !== wC ? wC : null, fN.boundAtMs = null, VM = null, fN.indirectHangs = null, fN.restoresSkipped = null;
      const NC = !(0, bI.Kb)();
      SN = CC => {
        sJ(CC, MI.ed.WEBGPU, Ez.c.losses, MI.ed.LOST, NC, MC)
      }, null === nC || (0, bI.Q)(nC.reason) || console.info(`${ep} drawing with ${nC.backend}: ${nC.reason}`);
      const iC = (0, bk.O)();
      QC("previews"), En(!0), (0, CF.q)((CC => {
        try {
          null !== MC && (RN = CC.startSkyFeed, VJ(), WJ(CC), ON = CC.startShellAnalytics, dJ())
        } finally {
          Si || (dN = CC.followMenuPrefs({
            setSoundPrefs: Zt,
            setEnvPrefs: Et,
            setUiPrefs: xt,
            setLookPrefs: Qt
          }), hN = CC.watchTouchWalkKeys(CF.h))
        }
      })), (0, CF.l)(Vn).catch((CC => {
        console.warn(`${ep} the game code did not load: a join asks again`, CC)
      }));
      const tC = (0, bk.v)(nC);
      tC.catch((() => {}));
      const JC = "webgl" === MC ? (0, jI.i)() : null;
      let fC, UC;
      null !== JC && (0, jI.e)(JC).catch((CC => {
        console.warn(`${ep} WebGL2's ${JC} look did not download: a join asks again`, CC)
      }));
      let SC, PC = null;
      "loading" === (0, mF.r)() && (uC(), QC("load"));
      try {
        const CC = null === MC ? null : await (await xi()).pagePreviews().beginSession();
        var WC, HC;
        if (fC = qf(CC), ({
            surface: UC,
            mid: PC
          } = ig(fC, (0, Yw.e)(), "webgl" === MC, null === CC && null === (0, bk.T)())), null !== MC)(0, Yw.p)(null !== (WC = null === (HC = PC) || void 0 === HC ? void 0 : HC.outcome) && void 0 !== WC ? WC : null);
        Ji = {
          surface: UC,
          backend: MC
        }, ni.watch(UC, df), Mi.watch(UC, df), dz.c.watch(UC, bk.Q), wU(UC), UC.addEventListener("webglcontextrestored", zU);
        const FC = UC;
        vi.watch(UC, (() => FU(FC)))
      } catch (TF) {
        return hC("fetch"), await bU({
          site: rp,
          error: TF
        }, (() => {
          (0, uw.showUnsupported)((0, RF.s)("fetch"), Iv.d.fetch, `the previews did not load: ${String(TF)}`)
        })), null
      }
      uC(), QC("loading" === (0, mF.r)() ? "load" : "build");
      try {
        SC = await tC
      } catch (TF) {
        return hC("fetch"), await bU({
          site: rp,
          error: TF
        }, (() => {
          (0, uw.showUnsupported)((0, RF.s)("fetch"), Iv.d.fetch, `the ${null!==MC&&void 0!==MC?MC:"client"} build did not load: ${String(TF)}`)
        })), null
      }
      const EC = (0, bk.o)(),
        qC = !EC && !0 !== uz.m.getItem(sp),
        dC = !EC && "loading" === (0, mF.r)();
      QC("load"), await (0, xk.c)(SC, {
        reloadFailedDownload: qC
      }), dC && !(0, mF.L)() && await (0, xk.c)(SC, {
        reloadFailedDownload: qC
      });
      let TC = !1,
        BC = !1;
      const XC = (0, mF.h)();
      if (!(0, mF.L)() && ("compile" === XC || "instantiate" === XC) && (0, mF.F)()) {
        const CC = (0, mF.c)();
        console.warn(`${ep} the wasm client did not ${XC} here (${CC}): loading it again`);
        const FC = await Qk({
          sleep: CC => (0, pz.e)(CC),
          outOfMemory: () => (0, tI.d)((0, mF.g)()),
          retryable: mF.F,
          stepDownMemory: () => "instantiate" !== (0, mF.h)() || !JJ() || (0, Zw.u)() ? "none" : "halve" === (0, Zw.r)() ? "halved" : "spent",
          retry: xk.d
        });
        TC = FC.outOfMemory, BC = FC.spent;
        const {
          tries: zC,
          recovered: IC
        } = FC, wC = IC ? CC : (0, mF.c)();
        (0, uw.reportLoadRecovery)({
          step: "load",
          stage: XC,
          oom: TC,
          outcome: IC ? "recovered" : "gaveUp",
          tries: zC,
          detail: wC
        })
      }
      VC ??= performance.now();
      const mC = an;
      if (!(0, mF.L)()) {
        (0, mF.J)() && "compile" !== XC && "instantiate" !== XC && uz.m.setItem(sp, !0);
        const CC = (0, mF.h)();
        if (hC("instantiate" === CC || null === CC ? `instantiate_${DC((0,mF.g)())}` : CC), "call" === CC) ef({
          site: kw.q,
          error: (0, mF.g)(),
          header: null
        }, mC);
        else {
          const FC = null !== CC && void 0 !== CC ? CC : "instantiate",
            zC = () => {
              (0, uw.showUnsupported)((0, RF.s)(FC), Iv.d[FC], (0, mF.c)())
            },
            IC = "compile" === XC || "instantiate" === XC ? XC : CC;
          if ("compile" === IC || "instantiate" === IC) {
            const CC = TC || (0, tI.d)((0, mF.g)());
            if (Ni && (CC && JJ() ? !BC && "spent" !== (0, Zw.r)(Date.now(), !0) : (0, oF.i)())) {
              const FC = (0, mF.c)();
              return (0, uw.reportLoadReload)((0, RF.s)(IC), Iv.d[IC], FC), tJ(`the wasm client ${CC?"ran out of memory to":"did not"} ${IC} here (${FC})`), null
            }(0, uw.showUnsupported)(CC ? "memory" : (0, RF.s)(IC), Iv.d[IC], (0, mF.c)())
          } else if ("fetch" === FC) {
            const CC = [SC.url().href, rF.f.url().href];
            await bU({
              site: rp,
              error: (0, mF.c)(),
              urls: CC
            }, (() => {
              zC()
            }))
          } else zC()
        }
        return null
      }
      0 === Ri && (0, lF.G)(SC.url()) && (0, uw.reportUnstreamedCoreLoad)();
      const LC = (0, mF.v)();
      let lC, eC = mC;
      QC("core");
      try {
        eC = {
          ...mC,
          wasm: LC.pM()
        };
        const {
          EN: CC
        } = SC.bindings, FC = CC.cL();
        if (FC !== MI.P) return hC("core_other"), ef({
          site: kw.b,
          error: `core ABI ${FC}, page ABI ${MI.P}`,
          header: null
        }, eC), null;
        const [zC, IC] = (0, MI.ze)();
        lC = new CC(zC, IC), Wi = lC
      } catch (TF) {
        return hC(`core_${DC(TF)}`), ef({
          site: kw.b,
          error: TF,
          header: null
        }, eC), null
      }
      hC("ok"), an = eC, Hn = SC.bindings;
      const sC = new kw.c(lC, mF.j, {
        onCrash: CC => {
          var FC;
          null === (FC = DN) || void 0 === FC || FC.crashed(CC), jJ(CC, MC, eC, NC) || ef(CC, eC)
        },
        onNetEvent: eJ,
        onReconnectGrace: At,
        onJoinPreloadEnded: rt,
        onCoreErrors: (CC, FC) => {
          var zC, IC;
          let wC, cC, gC = 0;
          if (void 0 !== CC.find((CC => {
              let {
                code: FC
              } = CC;
              return FC === MI._.RenderDeviceLost
            })) && ((0, bk.J)(), (0, Sz.i)(), (0, YF.m)((0, Uz.n)((0, tz.i)())), vi.deviceLost(), cC = UN.lossContext(cU(MC), performance.now()), UN.lost(performance.now()), "webgpu" === MC)) {
            var yC;
            const CC = (0, EI.f)(PN);
            cC = {
              ...cC,
              ...QI({
                lost: CC,
                nowMs: performance.now(),
                drewAtMs: VM,
                visibilityChangedAtMs: (0, tz.f)(),
                hidden: document.hidden,
                animationFrameAtMs: Number.isFinite(WM) && !0 !== (null === (yC = Kn) || void 0 === yC ? void 0 : yC.resting) ? WM : null
              })
            }, Uz.G.lost(), gC = Ez.c.lost(Hn, null === CC || void 0 === CC ? void 0 : CC.message) ? Ez.c.restored : 0, wC = gC > 0 ? `hiddenRestore${gC}` : void 0
          }
          null === (zC = DN) || void 0 === zC || zC.coreErrors(CC);
          const kC = () => {
            (0, uw.reportCoreErrors)(CC, FC, eC, ((CC, FC) => {
              var zC, IC, wC;
              return CC === MI._.EnvUnknownSky ? (0, uw.unknownSkyWords)(Fz.d.get("skyBox")) : CC === MI._.RenderDeviceLost ? (0, uw.deviceLossWords)(FC, fN.boundAtMs, performance.now(), gC, (0, YF.i)()) : CC === MI._.PresentationStateFull ? (0, wk.e)(FC) : (0, Kz.A)(null === (zC = PN) || void 0 === zC ? void 0 : zC.pL(CC, FC), null !== (IC = null === (wC = yM) || void 0 === wC ? void 0 : wC.implInJoinedGame()) && void 0 !== IC ? IC : null)
            }), wC, cC)
          };
          CC.some((CC => {
            let {
              code: FC
            } = CC;
            return FC === MI._.EnvUnknownSky
          })) ? queueMicrotask(kC) : kC(), null === (IC = yM) || void 0 === IC || IC.coreErrors(CC)
        },
        onRenderReload: (CC, FC, zC) => {
          sJ(sC, CC, FC, zC, NC, MC)
        },
        onEnvEvent: CC => {
          var FC;
          CC.kind === MI.ob.SkyImages ? null === (FC = zM) || void 0 === FC || FC.onEvent(CC.payload) : CC.kind === MI.ob.EnvLighting && (IM = 1 === CC.payload[0])
        },
        onImages: CC => {
          var FC;
          null === (FC = wM) || void 0 === FC || FC.onEvent(CC)
        },
        onModelRequest: CC => {
          var FC;
          null === (FC = An) || void 0 === FC || FC.request(CC)
        },
        onModelTaken: (CC, FC) => {
          var zC;
          null === (zC = An) || void 0 === zC || zC.taken(CC, FC)
        },
        onTerrainTexturesWanted: () => {
          queueMicrotask((() => {
            SJ(sC, eC)
          }))
        },
        onKeepAlive: CC => {
          const FC = null === BM ? void 0 : XM.get(BM);
          void 0 !== FC && Ry(FC, CC)
        },
        onSends: () => {
          Wf(sC)
        }
      }, "webgpu" === MC);
      if (Un = sC, null === (cC = rz.wasmNetReady) || void 0 === cC || cC.call(rz, (() => sC.isStopped ? 0 : sC.netKeptFrames)), null !== CC) {
        sC.setAntiCheatProbes(Dp(mF.j, CC.checks)), CC.watchHeld(dp.CoreFrame, (() => sC.frame)), CC.watchHeld(dp.GlueFrame, (() => lC.frame));
        const FC = Tp(CC, ((CC, FC, zC) => {
          let IC = !1;
          return MU(sC, (() => {
            IC = sC.rings.input.writeRecord(MI.Mb.AntiCheat, CC, FC, zC, 0)
          })), IC
        }));
        sC.isStopped ? FC.stop() : Yn = FC
      }
      vn = (CC, FC, zC) => sC.rings.cmd.writeCmd(CC, FC, zC), pn = CC => sC.rings.cmd.growForCmd(CC), EM = !1, VJ(), (0, CF.r)(sC, {
        core: lC,
        memory: mF.j,
        staleOr: (CC, FC, zC, IC) => bU({
          site: CC,
          error: FC
        }, zC, IC),
        reportReplayFault: (CC, FC) => {
          (0, uw.reportReplayFault)(CC, FC, an)
        },
        reportCameraFault: CC => {
          (0, uw.reportCameraDirectorFault)(CC, an)
        },
        audio: Vn,
        options: Fz.d,
        onNetEvent: eJ,
        sessionInfo: CC => {
          var FC;
          return (null === (FC = sM) || void 0 === FC ? void 0 : FC.conn) === CC ? sM.info : null
        },
        onEventOverflow: Nt,
        replayShaderPack: CC => {
          var FC;
          Promise.resolve(null === (FC = yM) || void 0 === FC ? void 0 : FC.replay(CC)).then((() => {
            zw(GM())
          }))
        },
        hasPackModel: CC => {
          var FC, zC;
          return null !== (null !== (FC = null === (zC = HJ()) || void 0 === zC ? void 0 : zC.modelUrl(CC)) && void 0 !== FC ? FC : null)
        },
        connectionSuspended: () => {
          var CC, FC;
          return null !== (CC = null === (FC = rM) || void 0 === FC ? void 0 : FC.resume.isResuming()) && void 0 !== CC && CC
        },
        beforeWrite: () => (!RM && sC.rings.net.cursor > 0 && oJ(sC, !1, "all"), !sC.isStopped),
        beforeOp: () => (!RM && sC.netWrittenSinceFrame > 0 && oJ(sC, !1, "budget"), !sC.isStopped)
      }), (0, Az.H)({
        lockPointer: () => {
          if (!ag(fC)) return !1;
          try {
            Promise.resolve(fC.requestPointerLock()).catch((() => {}))
          } catch {
            return !1
          }
          return !0
        },
        unlockPointer: () => {
          (0, HF.b)()
        },
        leaveGame: () => {
          Mt()
        },
        canvas: () => fC,
        captureHost: () => JN
      }), rn = (0, Az.w)((() => {
        var CC;
        const FC = (0, CF.h)();
        null === (CC = (0, CF.n)()) || void 0 === CC || CC.followCursorAim(!0 === (null === FC || void 0 === FC ? void 0 : FC.isSessionLive) ? FC : null)
      })), dM && sC.setUiPrefs(dM), hM && sC.setEnvPrefs(hM), TM && sC.setLookPrefs(TM);
      const jC = sk ? jk(sk.preventMovement) : null;
      jC && Ot(jC);
      const KC = (0, Zw.l)(),
        YC = (0, Zw.i)(sC, KC);
      sn = KC.basis, (0, cc.e)((0, Xw.b)(null === YC ? null : (0, xw.p)(YC), (0, Xw.g)())), en = YC;
      const rC = jF();
      let AC = 1 / 0,
        oC = KC.shedFootprintBytes;
      const FF = new Ly.e(rC, (() => lC.wi()), (CC => {
        sC.crash(kw.h, CC)
      }));
      mn = FF, Ln = FF, (0, Lw.m)(vU), null !== YC && FF.setCeiling(Math.min((0, Ly.m)(YC), AC, (0, Zw.n)()));
      {
        FF.setShed((CC => {
          const FC = sC.shedMemory("joinReserve" !== CC && "gcPressure" !== CC);
          return null !== FC && (null === en || FC < en) && (en = FC, (0, cc.e)((0, Xw.b)((0, xw.p)(FC), (0, Xw.g)()))), FC
        }), ((CC, FC, zC) => {
          1 === FC ? (0, uw.reportMemoryShed)(CC, zC, an) : console.warn(`${ep} wasm memory: shed again (${CC}): shed ${FC}`, zC.wasmMemoryShed)
        }), (() => sC.addDistanceInUse())), FF.setShedUntilBallast();
        const CC = (0, bI.mb)(LC),
          FC = new HG.c(oC, {
            storedChunks: () => lC.iL(),
            gpuBytes: () => {
              var FC;
              (0, Ok.b)(CC);
              const zC = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.Wm()) && void 0 !== FC ? FC : 0;
              return gU(sC, MC, zC), zC
            },
            jsHeapBytes: HG.k,
            jsHeapFloorBytes: (0, HG.g)((0, jw.e)())
          });
        FF.setFootprint(FC), (0, yk.h)({
          footprint: () => {
            var CC, zC;
            return null !== (CC = null === (zC = FC.last()) || void 0 === zC ? void 0 : zC.totalBytes) && void 0 !== CC ? CC : null
          },
          sheds: () => FF.shedCount
        }), (0, Kw.h)("wasm", FF, mf)
      }
      window.addEventListener("pagehide", nU), document.addEventListener("visibilitychange", kf), window.addEventListener("pagehide", Gf), window.addEventListener("pagehide", rJ), window.addEventListener("pagehide", AJ);
      const [zF, IF] = (0, Tw.f)(), wF = (0, yk.b)();
      var cF;
      TN = (0, Xw.h)((CC => {
        const FC = (0, Xw.m)(CC, (0, Xw.g)());
        wF.setTarget(FC);
        const zC = (0, gk.j)(FC, wF.distanceCeiling());
        return sC.setChunkAddDistance(zC.horizontal, zC.vertical)
      }), {
        horizontal: zF,
        vertical: IF
      }), sC.setAmbientOcclusion(!0 !== uz.k.getItem("disableAmbientOcclusion")), sC.setPoseLod(!0 !== uz.k.getItem(XF.$)), sC.setReleaseHiddenDayNight(yv((0, lw.pageOperatingSystem)(), (0, bk.Q)(), (0, kv.g)())), sC.setDebugLog(MI.ab.Look, !0), sC.setDebugLog(MI.ab.CameraSet, !0), (0, bG.startLookDebug)("wasm", {
        look: () => sC.takeDebugLog(MI.ab.Look),
        cameraSets: () => sC.takeDebugLog(MI.ab.CameraSet)
      }), (0, cI.u)((() => sC.takeDebugLog(MI.ab.Break))), (0, ec.o)("remesh") && (sC.setDebugLog(MI.ab.Remesh, !0), cF = () => sC.takeDebugLog(MI.ab.Remesh), rG = new YG(sG(), cF));
      const gF = rg(fC, ((CC, FC, zC, IC, wC) => {
        MU(sC, (() => {
          sC.rings.input.writeRecord(CC, FC, zC, IC, wC)
        })), !OM && (0, cy.e)(CC, wC) && (0, cy.b)((() => {
          Un !== sC || Si || sC.isStopped || !Ef() || oJ(sC, !1, "budget", !1)
        }))
      }), (() => ii), (CC => {
        var FC;
        null === (FC = Yn) || void 0 === FC || FC.onEvent(CC)
      }));
      if (sC.isStopped) return gF(), null;
      qn = gF;
      const yF = () => !sC.isStopped && !Ui;
      if (sC.isStopped) return null;
      Vi = (0, mF.O)((() => {
        "call" === (0, mF.h)() && sC.crash(kw.q, (0, mF.g)())
      }));
      const kF = (0, kw.K)(sC.rings.worker, (() => {
        oJ(sC, !1, document.hidden ? "all" : "budget")
      }));
      dn = SU(sC, kF, yF), Xn = PU(sC, kF), Jt();
      const GF = (0, ck.m)(Gz.clientSideServerUrls.staticUrl, {
          onTableFailed: CC => {
            bU({
              site: uw.MODEL_FEED_SITE,
              error: CC
            }, (() => {}), {
              stillWanted: yF
            })
          },
          packUrl: CC => {
            var FC, zC;
            return null !== (FC = null === (zC = HJ()) || void 0 === zC ? void 0 : zC.modelUrl(CC)) && void 0 !== FC ? FC : null
          }
        }),
        vF = aJ(GF, (() => An), HJ),
        nF = wF.sessionPace(),
        MF = new ey.g(vF, (CC => {
          console.warn(`${ep} image ${CC.key.kind}:${CC.key.index}:${CC.key.word} failed`, CC.error)
        }), {
          pace: nF
        });
      wM = MF, cM = new oy(sC, vF, ((CC, FC) => {
        void 0 === FC ? console.warn(`${ep} ${CC}`) : bJ(CC, FC)
      }));
      const iF = new Fk.i(GF, OU(eC, yF), (CC => {
        CC.startup ? (hf(), bU({
          site: uw.MODEL_FEED_SITE,
          error: CC.error,
          urls: "" === CC.url ? void 0 : [CC.url]
        }, (() => {
          (0, uw.reportModelFailure)(CC, eC)
        }))) : (0, uw.reportModelFailure)(CC, eC)
      }), {
        pace: nF,
        onWritten: (CC, FC) => {
          MF.glbWritten(CC, FC)
        },
        onTaken: (CC, FC) => {
          MF.glbTaken(CC, FC)
        },
        onPackFileFailed: (CC, FC) => {
          console.warn(`${ep} the texture pack's model file ${CC} failed: the shipped one loads`, FC)
        },
        onHeld: CC => {
          (0, uw.reportHeldModel)(CC, eC)
        }
      });
      An = iF, iF.setPlaying(null !== BM || null !== mM);
      const tF = new UG.h(sC);
      Wn = tF, tF.swap((CC => {
        const FC = () => {
          (0, uw.reportTerrainTextureFailure)(CC, eC)
        };
        if (BN) return void FC();
        const zC = null === CC.url ? void 0 : [CC.url];
        bU({
          site: kw.x,
          error: CC.error,
          urls: zC
        }, FC, {
          stillWanted: () => !BN
        })
      })).then((CC => {
        null !== CC && (CC || sC.isStopped || console.warn(`${ep} the core refused the terrain textures: terrain draws untextured`), iM(sC))
      }));
      const JF = new vI(sC, ((CC, FC) => {
        console.warn(`${ep} ${CC}`, ...void 0 === FC ? [] : [FC])
      }));
      JF.feed(), null !== MC && RJ(sC, tF, MC, MF, iF, JF);
      const fF = () => {
          sC.setTextureLayers("")
        },
        UF = CC => {
          (0, gz.b)().then((CC => {
            sC.setTextureLayers(CC) || sC.isStopped || (console.warn(`${ep} the core refused the texture names: textured Boxes draw textureNotFound`), fF())
          }), (FC => {
            if (sC.isStopped) return;
            const [zC, ...IC] = CC;
            void 0 === zC ? bU({
              site: uw.TEXTURE_NAMES_SITE,
              error: FC
            }, (() => {
              console.warn(`${ep} the texture names didn't load, so textured Boxes draw textureNotFound`, FC), fF()
            }), {
              stillWanted: yF
            }) : setTimeout((() => {
              UF(IC)
            }), zC)
          }))
        };
      if (UF(kn), null !== MC && !await UJ(sC, lC, LC, MC, iC, UC)) return null;
      kM = "webgl" === MC ? (0, jI.g)(LC) : null;
      const SF = kM;
      if (null !== SF && (0, GG.h)((() => SF.jU())), null !== kM && null !== JC && kM.ensure(JC).catch((CC => {
          console.warn(`${ep} WebGL2's ${JC} look did not load: a join asks again`, CC)
        })), null !== MC && null !== PC && (QN = new fg(PC, fC, {
          runMid: CC => Si || OM ? MI.ec.Refused : sC.renderMid(CC),
          midRefusal: CC => Si || OM ? fM : sC.midRefusal(CC),
          inGame: () => ii && Zf() && XJ() && !pk.c.isHeld()
        })), null !== MC) {
        var PF, WF, VF;
        (0, KF.u)(MC);
        const CC = ak(fC, UC, (() => !sC.isStopped && Zf()));
        JN = CC, aF = CC, OF = () => sC.isStopped, pk.c.setStillSource((CC => Wk(aF, CC))), zC.e(290).then((() => zC(39836))).then((CC => {
          let {
            devTools: FC
          } = CC;
          OF() || FC.setHost(Rk(aF))
        }), (CC => {
          console.warn("[bloxd-wasm-client] the developer tools didn't load: no captures this session", CC)
        }));
        const FC = "webgpu" === MC && null !== (PF = null === nC || void 0 === nC || null === (WF = nC.adapter) || void 0 === WF ? void 0 : WF.vendor) && void 0 !== PF ? PF : null;
        ZN = {
          backend: MC,
          canvas: UC,
          element: fC,
          fallbackReason: null !== (VF = null === nC || void 0 === nC ? void 0 : nC.reason) && void 0 !== VF ? VF : null,
          adapterVendor: FC
        }, dJ();
        try {
          (0, hg.M)(MC, UC, FC)
        } catch (TF) {
          (0, hg.P)("start", TF), console.error(`${ep} the quality steps didn't start`, TF)
        }
      }
      var aF, OF;
      const {
        storagePullBreaks: bF,
        splitPassBreaks: xF
      } = await iC;
      xF && console.warn(`${ep} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
      const ZF = MG(nC, (0, Uz.k)(), (0, Pz.d)(), (() => ({
        drawCheckToCome: "check" === (0, fz.j)(),
        webGpuDefaultOff: NF.b.isWebGpuDefaultOff(),
        webGpuSettingOn: NF.b.get("clientEscMenuOptions").useWebGpu
      })));
      if ((0, ec.o)("webgpuloss")) {
        var EF, QF;
        const CC = {
          backend: MC,
          reason: null !== (EF = null === nC || void 0 === nC ? void 0 : nC.reason) && void 0 !== EF ? EF : null,
          source: null !== (QF = null === nC || void 0 === nC ? void 0 : nC.source) && void 0 !== QF ? QF : null,
          storagePullBreaks: bF,
          noWebGpu: ZF.messageKey
        };
        (0, OG.b)((FC => {
          FC.noteWasmPick(CC)
        }))
      }
      const DF = "webgpu" === MC || "webgl" === MC && (kG.f || (0, yG.p)());
      if (yM = (0, pF.g)(DF ? sC : null, DF && null !== (gC = null === (yC = Jn) || void 0 === yC ? void 0 : yC.pagePreviews().JN) && void 0 !== gC ? gC : null, ZF, bJ, nC, DF ? kM : null), Si) return null;
      if (FF.reserveAtJoin((0, Ly.j)(null !== YC && void 0 !== YC ? YC : xw.g)), sC.isStopped) return null;
      const uF = IG(),
        qF = CC => {
          var FC, zC;
          if (Un === sC) {
            if (PM = SM, SM = performance.now(), aM = !1, null !== uF && void 0 !== uF && uF.skips(CC, XJ())) return bM++, void requestAnimationFrame(qF);
            if (null === (FC = QN) || void 0 === FC || FC.animationFrame(CC), null !== EN) try {
              EN.animationFrame(CC)
            } catch (TF) {
              LJ(TF)
            }
            if (Cf(sC, ii)) {
              var IC;
              if (bM++, AN.animationFrame(SM, "paced", ii), sC.writePendingInput(), (0, Az.g)(CC, zf), hJ(!1, CC), null !== EN) try {
                EN.framePaced()
              } catch (TF) {
                LJ(TF)
              }
              return null === (IC = QN) || void 0 === IC || IC.afterAnimationFrame(CC, "paced", SM), void requestAnimationFrame(qF)
            }
            oJ(sC, ii, "budget", !0, "animationFrame") && (AN.animationFrame(SM, sC.lastFrameKind, ii), (0, Vz.e)(sC.lastFrameKind) && Zf() && (0, Az.g)(CC, zf), hJ(ii && yi, CC), vi.frame(sC.lastFrameKind, ii && Zf(), CC), ni.frame(sC.lastFrameKind, ii && Zf()), (0, Vz.b)(sC.lastFrameKind) && (Uz.G.drew(), dz.c.drew()), Af(sC), FF.afterFrame(), null === (zC = QN) || void 0 === zC || zC.afterAnimationFrame(CC, sC.lastFrameKind, SM), dF.next())
          }
        },
        dF = new Uy({
          state: () => ii ? null : TJ(sC),
          requestFrame: () => {
            requestAnimationFrame(qF)
          },
          beat: () => aU(sC),
          watchWrites: CC => {
            sC.rings.watchWrites(CC)
          },
          queuesLinks: () => tN && !sC.webGpu,
          hidden: () => document.hidden
        });
      return Kn = dF, requestAnimationFrame(qF), sC.warmBeforeJoin((0, iy.e)(null), Jy.d.Home), 0 === Ri && og(new URLSearchParams(window.location.search)), jn = lJ(sC), sC
    }
    async function UJ(CC, FC, zC, IC, wC, cC) {
      var gC;
      const yC = (0, bI.mb)(zC);
      if (null === yC) return CC.crash(jp, new Error(`this ${IC} build has no openRenderer`)), !1;
      let kC;
      PN = yC, (0, az.d)(yC), Fw(yC);
      try {
        var GC, vC, pC, nC;
        const gC = null !== (GC = null === (vC = Jn) || void 0 === vC ? void 0 : vC.pagePreviews()) && void 0 !== GC ? GC : null,
          MC = null !== (pC = null === (nC = Jn) || void 0 === nC ? void 0 : nC.previewModule(zC)) && void 0 !== pC ? pC : null;
        if (null === gC || null === MC) {
          null === gC || void 0 === gC || gC.endSession(!1), kC = (0, oz.f)().sampleCount, await (0, bI.g)(FC, yC, cC, PJ, kC, await wC), Jz.d.noteOpened();
          const CC = (0, bI.B)(zC);
          null === CC && console.warn(`${ep} this ${IC} build has no image registry: sky and model images won't show`), (0, Yy.k)(CC)
        } else {
          (0, bk.i)() && await (0, nF.p)();
          const zC = (0, bk.R)();
          if (null !== zC) {
            const FC = (0, EI.n)(yC),
              IC = `${zC.why}${void 0===FC?"":` (${FC.message})`}`;
            return CC.crash(uw.RENDER_RELOAD_SITE, zC.webgpu ? new Error(IC) : new uw.GraphicsLostError(IC)), !1
          }
          kC = await gC.bindSession(MC, FC, (async CC => (0, bI.O)(yC, jp, cC, CC, PJ, await wC)))
        }
      } catch (tC) {
        return (0, ZI.g)(tC) && !(0, bk.i)() && (0, uw.noteGlOpenFailure)("webgl1" === IC ? "webgl" : "webgl2", (0, oz.f)().sampleCount > 1), MJ(tC) ? !1 : (CC.crash(jp, tC), !1)
      }
      const MC = Iw((0, lw.isBlink)(), IC, (0, lw.pageOperatingSystem)());
      var NC;
      NC = MC && !1 !== (await wC).underwaterTwins, oI = NC, gw(), cG(FC, kC), xN = kC, (0, Ak.g)(kC), tN = !0;
      const iC = performance.now();
      return fN.boundAtMs = null !== (gC = (0, bk.T)()) && void 0 !== gC ? gC : iC, VM = iC, fN.indirectHangs = (0, bk.K)(), fN.restoresSkipped = (0, bk.X)(), console.info(`${ep} ${IC} renderer bound at ${Math.round(iC)} ms`), !CC.isStopped
    }

    function SJ(CC, FC) {
      const zC = Wn;
      null === zC || CC.isStopped || zC.restore((CC => {
        (0, uw.reportTerrainTextureFailure)(CC, FC)
      })).then((FC => {
        !1 !== FC || CC.isStopped ? !0 === FC && console.info(`${ep} terrain textures handed over again after the renderer lost them`) : console.warn(`${ep} the terrain textures couldn't be handed over again: the terrain draws blank`)
      }))
    }

    function PJ(CC, FC, zC, IC) {
      return VN(CC, FC, zC, IC)
    }

    function WJ(CC) {
      var FC, zC;
      VN = CC.rasterText, jM = CC.setTextLocalPlayer, KM = CC.reloadTextImages, CC.setTextLocalPlayer(null !== (FC = null === (zC = sM) || void 0 === zC ? void 0 : zC.info.playerDbId) && void 0 !== FC ? FC : null), aN = CC.drainTextRerasters, HN = CC.loadTextIcons, CC.warmText((() => BN)), CC.textChanged(WN), BN && setTimeout(HN, 0)
    }

    function VJ() {
      null === RN || null === Un || Un.isStopped || Si || null !== zM || null === vn || (zM = RN(vn, bJ, xJ().follow))
    }

    function aJ(CC, FC, zC) {
      return (0, zk.n)((0, ey.o)((zC => {
        var IC, wC;
        return null !== (IC = null === (wC = FC()) || void 0 === wC ? void 0 : wC.drawnUrl(zC)) && void 0 !== IC ? IC : CC.url(zC)
      })), zC)
    }

    function HJ() {
      var CC, FC, zC;
      return null !== (CC = null === (FC = Pn) || void 0 === FC || null === (zC = FC.textures) || void 0 === zC ? void 0 : zC.files()) && void 0 !== CC ? CC : null
    }

    function RJ(CC, FC, IC, wC, cC, gC) {
      let yC = null,
        kC = null,
        GC = !1;
      const vC = {
        textures: null,
        stop: () => {
          var CC, FC;
          GC = !0, null === (CC = kC) || void 0 === CC || CC(), null === (FC = yC) || void 0 === FC || FC(), Ik.d.setSettled(null), null !== Hn && Bi.clear(Hn)
        }
      };
      Pn = vC, kC = xJ().follow((kC => {
        null !== kC && Promise.all([zC.e(303), zC.e(64)]).then((() => zC(56153))).then((zC => {
          let {
            PackTextures: pC
          } = zC;
          if (GC || CC.isStopped) return;
          const nC = new pC({
            feed: kC,
            terrain: FC,
            backend: IC,
            stopped: () => CC.isStopped,
            landed: () => {
              iM(CC)
            },
            packSwapped: () => {
              (0, zk.k)(wC), gC.feed((() => nI(nC.assets))), (0, Ck.j)(nC.files()), cC.refresh().then((CC => {
                null !== CC && console.info(`${ep} texture pack models: ${CC.resent} of ${CC.delivered} files written again, ${CC.refetched} refetched`)
              }))
            },
            settled: (CC, FC, zC) => {
              var IC;
              (Ik.d.setSettled({
                state: CC,
                files: FC
              }), dw(CC, zC, an), null === zC) && Xi(null === (IC = CC.pack) || void 0 === IC ? void 0 : IC.animations)
            },
            settling: () => {
              Ik.d.setSettled(null)
            },
            warn: bJ,
            maxTextureSize: () => Promise.resolve((0, bI.Vb)(document.createElement("canvas")))
          });
          vC.textures = nC, yC = nC.start()
        }), (CC => {
          console.warn(`${ep} the texture pack's terrain didn't load: the built atlas stays`, CC)
        }))
      }))
    }

    function OJ(CC) {
      xJ().follow((FC => {
        null !== FC && Promise.all([Promise.all([zC.e(303), zC.e(64)]).then((() => zC(56174))), (0, bk._)()]).then((CC => {
          let [{
            followPagePackFiles: zC
          }, IC] = CC;
          const wC = null === IC || (0, bI.C)(IC) ? "webgl" : IC.backend;
          zC(FC, zk.h, wC, (CC => {
            zk.h.setPageFiles(CC)
          }), bJ)
        }), (FC => {
          console.warn(`${ep} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, FC), CC()
        }))
      }))
    }

    function bJ(CC, FC) {
      console.warn(`${ep} ${CC}`, FC)
    }

    function xJ() {
      return Sn ??= new VG({
        load: CC => Promise.all([zC.e(303), zC.e(79)]).then((() => zC(56180))).then((FC => {
          let {
            startPageTexturePackFeed: zC
          } = FC;
          return zC(bJ, CC)
        })),
        store: uz.h,
        report: CC => {
          Zn.then((() => {
            (0, uw.reportTexturePackFeedLoadFailure)(CC, an)
          }))
        }
      }), Sn
    }
    PJ.barRows = (CC, FC) => VN.barRows(CC, FC), PJ.textStamp = () => VN.textStamp();
    const ZJ = CC => xJ().follow(CC);

    function EJ() {
      return xJ().loaded()
    }
    const QJ = function(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          wC = 0;
        return async function(cC, gC) {
          let yC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const kC = ++wC,
            GC = IC() + FC,
            vC = await WG(CC(cC), FC, (CC => {
              kC === wC && yC() && gC(CC, IC() + FC).catch((CC => {
                zC("the texture pack step after the join failed", CC)
              }))
            }));
          return null === vC ? null : gC(vC, GC)
        }
      }((CC => (0, TF.k)(CC) ? xJ().request() : xJ().forJoin()), SG.c, bJ),
      DJ = function(CC, FC) {
        let zC = !1;
        return {
          setGamePackConfirm: CC => {
            zC = null !== CC, FC(CC)
          },
          packStep: (FC, IC, wC) => CC(FC, IC, (() => zC && wC()))
        }
      }(QJ, (CC => {
        xJ().setGamePackConfirm(CC)
      }));

    function uJ(CC) {
      DJ.setGamePackConfirm(CC)
    }
    async function qJ(CC, FC, IC, wC) {
      const {
        gamePackSource: cC
      } = await zC.e(162).then((() => zC(45152)));
      await DJ.packStep(CC, ((zC, gC) => zC.packForGame(CC, cC(FC), gC, IC, wC)), IC)
    }

    function dJ() {
      if (Si || null !== EN || null === ON || null === ZN) return;
      const {
        backend: CC,
        canvas: FC,
        fallbackReason: zC,
        adapterVendor: IC
      } = ZN, wC = ON;
      ON = null;
      try {
        EN = wC({
          backend: CC,
          canvas: FC,
          fallbackReason: zC,
          adapterVendor: IC,
          joinedGame: () => Si ? null : BM,
          canSend: () => !Si && null !== BM && BM.conn === oM,
          inGame: XJ,
          covered: () => pk.c.isHeld(),
          inFrame: () => OM,
          frameNowMs: () => OM ? JM : performance.now(),
          shaderPackReach: () => {
            var CC, FC;
            return null !== (CC = null === (FC = yM) || void 0 === FC ? void 0 : FC.reachInJoinedGame()) && void 0 !== CC ? CC : null
          },
          shaderPackImpl: () => {
            var CC, FC;
            return null !== (CC = null === (FC = yM) || void 0 === FC ? void 0 : FC.implInJoinedGame()) && void 0 !== CC ? CC : null
          },
          shaderPackSpotFrames: () => {
            var CC, FC;
            return null !== (CC = null === (FC = Un) || void 0 === FC ? void 0 : FC.shaderPackSpotFrames()) && void 0 !== CC ? CC : null
          },
          qL: () => IM,
          msaa: () => xN > 1,
          writeCmd: (CC, FC, zC) => null !== vn && vn(CC, FC, zC),
          sendWrittenCmds: rJ,
          takeFailedMeshJobs: () => {
            var CC, FC;
            return null !== (CC = null === (FC = Xn) || void 0 === FC ? void 0 : FC.takeFailedMeshJobs()) && void 0 !== CC ? CC : 0
          },
          readLoadCounts: CC => {
            var FC, zC;
            return null !== (FC = null === (zC = Un) || void 0 === zC ? void 0 : zC.readLoadCounts(CC)) && void 0 !== FC && FC
          },
          readWorldgenCounts: CC => {
            var FC, zC;
            return null !== (FC = null === (zC = Un) || void 0 === zC ? void 0 : zC.readWorldgenCounts(CC)) && void 0 !== FC && FC
          },
          coreApi: () => {
            const CC = (0, CF.h)();
            return !0 === (null === CC || void 0 === CC ? void 0 : CC.isCoreRunning) ? CC.api : null
          },
          mainStalled: (CC, FC, zC, IC, wC) => {
            (0, uw.reportMainStall)(CC, FC, zC, IC, an, wC)
          },
          firstDrawn: CC => {
            Ci.firstDrawn(CC)
          },
          dL: CC => {
            var FC, zC, IC;
            return null !== (FC = null === (zC = PN) || void 0 === zC || null === (IC = zC.dL) || void 0 === IC ? void 0 : IC.call(zC, CC)) && void 0 !== FC ? FC : -1
          }
        })
      } catch (cC) {
        console.error(`${ep} the frame telemetry didn't start`, cC)
      }
    }

    function hJ(CC, FC) {
      try {
        var zC, IC, wC;
        const cC = tN && null !== (zC = null === (IC = Un) || void 0 === IC || null === (wC = IC.lastHeader) || void 0 === wC ? void 0 : wC.renderPending) && void 0 !== zC ? zC : 0;
        CC && tN && null !== Un && (0, hg.g)() && (0, hg.o)(Un.headerWord(NI.bb.GpuTimed), Un.headerWord(NI.bb.GpuFrameUs)), (0, hg.h)(FC, CC, XJ() && !(null !== sk), cC)
      } catch (cC) {
        (0, hg.P)("frame", cC), console.error(`${ep} the quality steps stopped`, cC)
      }
    }

    function TJ(CC) {
      var FC;
      return {
        inGame: null !== BM || null !== mM || null !== yN || null !== un || null !== rM,
        leaving: gt || EM,
        warming: CC.joinWarming,
        replay: (0, rC.s)(),
        previewsDraw: !0 === (null === (FC = Jn) || void 0 === FC ? void 0 : FC.pagePreviews().pn),
        renderPending: tN ? CC.headerWord(NI.bb.RenderPending) : 0
      }
    }

    function BJ(CC) {
      const FC = (0, CF.h)();
      return !(null === FC || void 0 === FC || !FC.isCoreRunning) && FC.api.readPosition(FC.api.localId, CC)
    }

    function XJ() {
      return null !== BM && wi === BM && !Si
    }

    function mJ() {
      try {
        (0, hg.l)()
      } catch (CC) {
        (0, hg.P)("frame", CC), console.error(`${ep} the quality steps stopped`, CC)
      }
    }

    function LJ(CC) {
      const FC = EN;
      EN = null;
      try {
        null === FC || void 0 === FC || FC.stop()
      } catch {}
      console.error(`${ep} the frame telemetry threw: it stops`, CC)
    }

    function lJ(CC) {
      let FC = null;
      const zC = () => {
          null !== FC && (clearInterval(FC), FC = null)
        },
        IC = () => {
          var IC;
          document.hidden ? FC ??= setInterval((() => {
            aU(CC) || zC()
          }), yn) : (zC(), null === (IC = Kn) || void 0 === IC || IC.wake())
        };
      return document.addEventListener("visibilitychange", IC), IC(), () => {
        zC(), document.removeEventListener("visibilitychange", IC)
      }
    }

    function eJ(CC) {
      var FC, zC, IC, wC;
      if ((0, lk.b)().fire(CC), "message" === CC.type) {
        if (xM++, CC.ty === MI.Zc.ERROR && null !== mM) {
          var cC;
          const {
            text: FC,
            dropsCache: zC
          } = (0, oC.j)((new TextDecoder).decode(CC.payload));
          nN ||= zC, (null === (cC = yN) || void 0 === cC ? void 0 : cC.conn) === CC.conn && (MN = FC)
        } else if (CC.ty === NI.Lc.ResumeComplete) {
          var gC;
          zN = CC.conn, CC.conn === FN && (FN = 0, oM = CN.has(CC.conn) ? 0 : CC.conn), null === (gC = rM) || void 0 === gC || gC.resume.onResumeComplete(CC.conn)
        }
        return
      }
      CC.phase === MI.S.Left ? ZM = CC.conn : CC.phase === MI.S.Activated && (null === (FC = yN) || void 0 === FC ? void 0 : FC.conn) === CC.conn ? yN.activated = !0 : CC.phase === MI.S.Resumed ? CJ(CC.conn) : CC.phase === MI.S.Held ? Tt(CC.conn) : CC.phase === MI.S.Closed && (null === (zC = rM) || void 0 === zC || null === (IC = zC.pendingHold) || void 0 === IC ? void 0 : IC.conn) === CC.conn && (rM.heldConn === CC.conn ? FJ(rM) : rM.pendingHold = null), CC.phase !== MI.S.Held && CC.phase !== MI.S.Left && CC.phase !== MI.S.Closed || (CN.add(CC.conn), CC.conn === oM && (oM = 0));
      const yC = Object.keys(MI.S).find((FC => MI.S[FC] === CC.phase)),
        kC = 0 === CC.code ? "" : ` (code ${CC.code})`;
      console.info(`${ep} conn ${CC.conn}: ${null!==yC&&void 0!==yC?yC:CC.phase}${kC}, ${xM} raw messages so far`), (null === (wC = BM) || void 0 === wC ? void 0 : wC.conn) !== CC.conn || CC.phase !== MI.S.Left && CC.phase !== MI.S.Closed || vt(null), eM !== CC.conn || CC.phase !== MI.S.Left && CC.phase !== MI.S.Closed || (eM = null, null === BM && null === mM && Ik.d.setGame(void 0));
      for (const vC of [...iN]) try {
        vC(CC.conn, CC.phase, CC.code)
      } catch (GC) {
        (0, iI.m)(GC, `${ep} a connection listener threw`)
      }
    }

    function sJ(CC, FC, zC, IC, wC, cC) {
      var gC;
      if ((0, bk.i)()) return;
      (0, Ok.b)(PN);
      const yC = FC === MI.ed.WEBGPU,
        kC = IC === MI.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        GC = IC === MI.ed.RESTORE_LOST,
        vC = (0, EI.n)(PN),
        pC = yC && "lost" === kC && Zz(null === vC || void 0 === vC ? void 0 : vC.message),
        MC = yC && (0, Uz.o)(fN.adapter, zC, "lost" === kC, GC && !pC);
      null === (gC = DN) || void 0 === gC || gC.reload(yC, zC, kC, null === vC || void 0 === vC ? void 0 : vC.message);
      const NC = yC && !pC ? (0, bI.Eb)(kC, wC, vC) : null;
      if (null !== NC) {
        (0, uw.countRenderLost)(kC, vC, fN);
        const FC = void 0 === vC ? "" : ` (${vC.message})`;
        return void CC.crash(uw.RENDER_RELOAD_SITE, new Error(`${(0,uw.renderReloadMessage)("webgpu",kC,zC)} and ${NC}${FC}`))
      }
      const iC = yC ? "webgpu" : "webgl1" === cC ? "webgl1" : "webgl";
      if ("lost" === kC && (0, bk.J)(), !yC) {
        if (ni.gaveUp(), !(0, oF.i)()) {
          (0, uw.countRenderLost)(kC, vC, fN);
          const FC = void 0 === vC ? "" : ` (${vC.message})`;
          return void CC.crash(uw.RENDER_RELOAD_SITE, new uw.GraphicsLostError(`${(0,uw.renderReloadMessage)(iC,kC,zC)} and ${oF.c}${FC}`))
        }
        console.warn(`${ep} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }
      const tC = Ez.c.fallback;
      (0, uw.reportRenderReload)(iC, zC, an, {
        from: "game",
        cause: kC,
        restoreLost: GC,
        adapterRemembered: MC,
        error: vC,
        context: fN,
        session: yU(CC.sunShadowsHeld()),
        hiddenRestores: Ez.c.restored,
        hiddenKillRetry: pC,
        hiddenRestoreFallback: IC === MI.ed.LOST || "unshown" === tC || "no_ground" === tC ? tC : null
      }), (0, bk.B)();
      const JC = () => {
        yC && "lost" !== kC ? KJ() : Mi.reload(KJ, yC)
      };
      (0, nC.d)() ? (0, kz.d)().then(JC): JC()
    }

    function jJ(CC, FC, zC, IC) {
      if ("webgpu" !== FC || (0, bk.i)()) return !1;
      const wC = (0, bI.Qb)(CC.site, CC.error);
      return null !== wC && (null !== (0, bI.Eb)(wC, IC, (0, EI.d)(CC.error)) ? ((0, uw.countRenderLost)(wC, CC.error, fN), !1) : (Uz.G.reloaded(null, !1), (0, uw.reportRenderReload)("webgpu", "start_failed" === wC ? 0 : 1, zC, {
        cause: wC,
        error: CC.error,
        context: fN,
        session: yU(null),
        hiddenRestores: Ez.c.restored
      }), KJ(), !0))
    }

    function KJ() {
      (0, bk.B)(), Mi.forget(), null === BM && null === mM || (0, gc.h)(), queueMicrotask((() => {
        iJ(), (0, nC.d)() && vi.hold(!0), YJ()
      }))
    }

    function YJ() {
      const CC = () => {
        (0, kz.f)().then(nF.l)
      };
      (0, uw.flushCrashReports)(nF.e).then(CC, CC)
    }

    function rJ() {
      const CC = Un;
      null === CC || CC.isStopped || null === un || OM || !CC.hasPendingCommands() || oJ(CC, !1, "budget")
    }

    function AJ(CC) {
      var FC;
      const zC = BM;
      CC.persisted || null === zC || (null === (FC = un) || void 0 === FC ? void 0 : FC.conn) !== zC.conn || un.left || zC.leave()
    }

    function oJ(CC, FC, zC) {
      let IC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const cC = OM;
      OM = !0;
      try {
        const gC = CC.rings.net.cursor >= Cn;
        gC && "all" !== zC && !document.hidden && rf("backlog", `a shown tab's net-in is ${CC.rings.net.cursor} bytes behind: one frame reads it all`);
        return gf(CC, FC, "all" === zC || gC, IC, wC, cC)
      } finally {
        OM = cC, cC || (UM = performance.now(), yt())
      }
    }

    function Cf(CC, FC) {
      if (!FC || Ff() || Si || OM || !Ef() || !Zf()) return !1;
      const zC = performance.now(),
        IC = CC.framePaces(zC);
      if (null !== EN) try {
        EN.peeked(zC, performance.now())
      } catch (wC) {
        LJ(wC)
      }
      return IC
    }

    function Ff() {
      return pk.c.skipsDraw() && !tk && !(0, gC.e)() && !Ez.c.restoring
    }

    function zf(CC) {
      console.error(`${ep} a frame-start listener threw`, CC)
    }

    function If() {
      var CC, FC, zC, IC;
      null === (CC = An) || void 0 === CC || CC.drain(vn, pn), null === (FC = wM) || void 0 === FC || FC.drain(vn), null === (zC = cM) || void 0 === zC || zC.drain(performance.now()), aN(vn), null === (IC = zM) || void 0 === IC || IC.drain()
    }

    function wf(CC) {
      console.error(`${ep} a before-frame listener threw`, CC)
    }

    function gf(CC, FC, zC, IC, wC, cC) {
      var gC, yC, kC, GC, vC;
      if (Si) return !1;
      const pC = "animationFrame" === wC && !cC,
        nC = performance.now();
      if (MU(CC, If), Si || CC.isStopped) return !1;
      Qf() && NM("modelsIn"), lt(), JM = performance.now();
      const MC = JM;
      ZM = null, EM = !1, (0, Az.N)(), null === (gC = Yn) || void 0 === gC || gC.beforeFrame(), Cy(JM, CC), (0, Az.F)(JM, wf), RM = !0;
      const NC = FC && Ef(),
        iC = NC && Ff();
      var tC;
      null !== Hn && null !== Ez.c.beforeFrame(Hn, JM, "game", NC) && (null === (tC = SN) || void 0 === tC || tC(CC));
      let JC;
      const fC = WM;
      WM = pC ? PM : SM;
      try {
        JC = CC.frame(JM, NC, zC, iC)
      } finally {
        RM = !1, WM = fC
      }
      if (!JC) return !1;
      const UC = CC.lastFrameKind;
      null === (yC = DN) || void 0 === yC || yC.frame(CC, UC, {
        enteredMs: nC,
        coreStartMs: MC,
        caller: wC,
        netAll: zC,
        nested: cC,
        skippedAnimationFrames: bM
      }), cC || (bM = 0), bN.observe(null !== (kC = null === (GC = CC.lastHeader) || void 0 === GC ? void 0 : GC.chunksCancelled) && void 0 !== kC ? kC : 0);
      const SC = (0, Vz.b)(UC);
      if (AG(SC), null === (vC = uN) || void 0 === vC || vC.frame(CC, JM), FC && (yi = SC), (SC || iC && "paced" === UC) && ((0, tz.d)(JM), VM = JM), SC) {
        if ((0, YF.e)(), Ez.c.restoring) {
          const FC = Ez.c.gameDrew(JM, Uf(CC));
          null !== FC && (0, uw.reportHiddenRestoreDrew)(Ez.c.restored, FC)
        }
        AN.frame(JM), Gi.end()
      }
      if (!cC && (0, hg.g)() && (0, hg.s)(performance.now() - MC, pC), null !== EN) try {
        EN.frameRan(CC, JM, performance.now(), UC)
      } catch (WC) {
        LJ(WC)
      }
      "drawn" === UC && Zf() && pk.c.drew(), CC.forEachNetOut(Df);
      const PC = un;
      return null !== ZM && (null === PC || void 0 === PC ? void 0 : PC.conn) === ZM && uf(PC, zF.h), Of(CC), ci.watching && af(CC), xf(CC), FC && (Vf(CC), SC && null !== BM && 0 !== (CC.headerWord(NI.bb.LoadSteps) & NI.ob.MeshLanded) && (gi = BM), (0, jy.l)(null !== BM && gi === BM && wi !== BM), (0, jy.o)(null !== BM), (0, jy.q)(null !== BM && wi === BM)), (0, kw.H)(CC, {
        worldgen: dn,
        mesh: Xn
      }), zy(CC), IC && (0, Wz.e)(), !CC.isStopped
    }

    function yf(CC) {
      var FC, zC;
      const IC = Un;
      if (null === IC) return;
      if (pf()) return void AN.shown();
      const wC = AN.end(CC, performance.now());
      if (null === wC) return;
      const {
        cause: cC,
        census: gC,
        loadSteps: yC
      } = Sf(IC), kC = {
        cause: cC,
        bound: 0 !== (yC & NI.nb.PlayerBound),
        preload: 0 !== (yC & NI.nb.JoinPreload),
        startupLoaded: Ef(),
        renderPending: null !== (FC = null === (zC = IC.lastHeader) || void 0 === zC ? void 0 : zC.renderPending) && void 0 !== FC ? FC : 0,
        wait: IC.readFirstViewWait(0, 0),
        canvasEmpty: null !== ZN && (0, kc.d)(ZN.element, ZN.canvas)
      };
      kC.bound && null === kC.wait && console.warn(`${ep} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, uw.reportFirstViewUnshown)(Ii, wC, kC, gC, an), "hidden" !== CC && "pagehide" !== CC || (0, uw.flushCrashReports)(nF.e)
    }

    function kf() {
      document.hidden ? (ki = !0, lN.hidden(performance.now()), yf(vf())) : AN.pageShown(performance.now())
    }

    function Gf() {
      yf(document.hidden ? vf() : "pagehide")
    }

    function vf() {
      return (0, pw.e)(performance.now()) ? "ad" : "hidden"
    }

    function pf() {
      var CC;
      return !0 === (null === (CC = Un) || void 0 === CC ? void 0 : CC.isStopped) || Si || (0, bk.i)()
    }

    function nf() {
      var CC, FC, zC;
      return null !== (CC = null !== (FC = null === (zC = YM) || void 0 === zC ? void 0 : zC.game) && void 0 !== FC ? FC : LM) && void 0 !== CC ? CC : ""
    }

    function Mf() {
      Fi || (Fi = !0, oN.start(performance.now(), document.hidden, Rn && null !== Un ? "core_ready" : "boot") && (zi = !0, document.addEventListener("visibilitychange", tf), window.addEventListener("pagehide", Jf), Ni && (kC.k.subscribe("leftPlayPage", (() => {
        Nf("left")
      })), kC.k.subscribe("joinFailed", (() => {
        oN.done()
      }))), (0, uw.warmCrashCounts)()))
    }

    function Nf(CC) {
      var FC, zC;
      if (pf() || "left" !== CC && Ni && !(0, vw.f)(window.location.pathname)) return void oN.done();
      const IC = performance.now(),
        wC = oN.end(CC, IC);
      if (null === wC) return;
      const cC = null !== (FC = null === (zC = (0, nC.b)()) || void 0 === zC ? void 0 : zC.endedAt) && void 0 !== FC ? FC : null,
        gC = (0, nC.d)() ? "showing" : null !== cC && cC >= IC - wC.waitedMs ? "shown" : "none";
      (0, uw.reportBootUnshown)(nf(), wC, {
        matchmaking: (0, Iz.e)(),
        pack: (0, tC.c)(),
        videoAd: gC
      }, an), "hidden" !== CC && "pagehide" !== CC || (0, uw.flushCrashReports)(nF.e)
    }

    function tf() {
      document.hidden ? Nf("hidden") : oN.pageShown(performance.now())
    }

    function Jf() {
      Nf(document.hidden ? "hidden" : "pagehide")
    }

    function ff() {
      const CC = (0, CF.h)(),
        FC = (0, CF.n)();
      return null === CC || null === FC ? null : FC.readDrawCensus(CC.api)
    }

    function Uf(CC) {
      var FC, zC, IC;
      return null === BM || wi !== BM ? "joining" : (0, Ez.e)(ff(), null !== (FC = null === (zC = CC.lastHeader) || void 0 === zC ? void 0 : zC.renderPending) && void 0 !== FC ? FC : 0, !0 === (null === (IC = Wn) || void 0 === IC ? void 0 : IC.isRestoring))
    }

    function Sf(CC) {
      const FC = ff(),
        zC = CC.headerWord(NI.bb.LoadSteps);
      return {
        cause: (0, yc.j)(zC, FC),
        census: FC,
        loadSteps: zC
      }
    }

    function Pf(CC) {
      var FC, zC, IC, wC, cC, gC;
      let yC = "closed";
      !0 === (null === (FC = rM) || void 0 === FC ? void 0 : FC.resume.isResuming()) ? yC = "held" : (null === (zC = un) || void 0 === zC ? void 0 : zC.ws.readyState) === WebSocket.OPEN && (yC = "open");
      const kC = performance.now(),
        {
          at: GC,
          lastMessageAt: vC,
          bytes: pC,
          dg: nC
        } = qM;
      return {
        connection: yC,
        sinceServerMessageMs: null === vC ? null : kC - vC,
        chunks: CC.readFirstViewChunks(),
        worldgen: null !== (IC = null === (wC = dn) || void 0 === wC ? void 0 : wC.state) && void 0 !== IC ? IC : "idle",
        worldgenWaiting: null === dn ? 0 : dn.waiting,
        pingSentId: CC.headerWord(NI.bb.PingSent),
        pingIdAtJoin: nC,
        pingAnswered: null !== (cC = null === (gC = EN) || void 0 === gC ? void 0 : gC.lastAnsweredPing()) && void 0 !== cC ? cC : null,
        wsBufferedBytes: null === un ? null : un.ws.bufferedAmount,
        netOutDropped: uM,
        bytesReceived: pC,
        sinceJoinMs: null === GC ? null : kC - GC
      }
    }

    function Wf(CC) {
      const FC = performance.now();
      if (CC.forEachNetOut(Df), Of(CC), (0, kw.H)(CC, {
          worldgen: dn,
          mesh: Xn
        }), null !== EN) try {
        EN.sendsWent(CC, FC, performance.now())
      } catch (zC) {
        LJ(zC)
      }
    }

    function Vf(CC) {
      var FC, IC, wC, cC, gC, yC;
      if (null === BM || !Ef()) return;
      const kC = CC.headerWord(NI.bb.LoadSteps);
      if (null === KN || wi === BM && !KN.frame(JM, 0 !== (kC & NI.ob.TerrainDrawn)) || (KN = null), null === YN || wi === BM && !YN.frame(JM) || (YN = null), null !== (FC = rN) && void 0 !== FC && FC.frame(JM) && (rN = null), 0 === (kC & NI.nb.PlayerBound)) return;
      const GC = CC.lastHeader,
        vC = !tN || 0 === (null === GC || void 0 === GC ? void 0 : GC.renderPending);
      if (!XN && vC && (XN = !0, performance.mark(Ap)), wi === BM) return;
      const pC = null !== (IC = null === GC || void 0 === GC ? void 0 : GC.firstView) && void 0 !== IC ? IC : MI.pb.NotYet;
      if (tN && pC === MI.pb.NotYet) return void(0, ic.q)();
      const nC = !0 === (null === (wC = (0, CF.h)()) || void 0 === wC ? void 0 : wC.isSessionLive);
      if (BN && (0, bk.N)()) {
        const CC = nC && !document.hidden && 0 !== (kC & NI.nb.ProgramsAlone);
        lN.frame(BM, performance.now(), CC)
      }
      if (BN && (!nC || !vC)) return;
      var MC;
      (wi = BM, CC.noteFirstView(), Gi.shown(), (0, yk.b)().view(), tN && null !== YM) && (0, iy.i)(YM.game, null !== (MC = CC.firstViewTerrainCodes()) && void 0 !== MC ? MC : []);
      const NC = BM;
      if (setTimeout((() => {
          if (BM === NC) {
            const CC = performance.now();
            (0, ic.n)((() => {
              BM === NC && (0, iC.x)(CC)
            }))
          }
        }), 0), null === (cC = yM) || void 0 === cC || cC.playable(), JU(), jz(NC, fU), BN) return void((0, bk.N)() && (0, iC.Q)(lN.ms));
      BN = !0, (0, uw.countGlOpenBack)(), oN.done(), AN.shown(), performance.mark(Yk.c), null === (gC = uN) || void 0 === gC || gC.view(), (0, ec.o)("render") && Promise.all([zC.e(107), zC.e(67)]).then((() => zC(8432))).then((CC => {
        let {
          renderDebugPlayable: FC
        } = CC;
        FC()
      }), (CC => {
        console.warn("The render debug topic didn't load", CC)
      }));
      const tC = Math.round(performance.now()),
        fC = CC.readViewQueuedPrograms();
      null !== fC && (0, iC.jb)("wasm_view_links", tC, (0, JC.Dc)(fC));
      const UC = null === jN || null === eN ? 0 : Math.max(0, eN - jN),
        SC = null === jN ? null : Math.max(0, tC - jN),
        PC = tN ? CC.readFirstViewWait(UC, null !== SC && void 0 !== SC ? SC : 0) : null;
      null !== PC && (0, iC.gb)(PC), tN && (0, ty.h)(CC);
      let WC = null;
      if (tN && pC !== MI.pb.Drawn) {
        const FC = pC === MI.pb.HeldBackstop ? "held_draws" : "long",
          {
            cause: zC
          } = Sf(CC);
        if (console.warn(`${ep} playable at ${tC} ms on the first view's ${FC} backstop, ${zC}: it wasn't drawn whole in time`), WC = {
            backstop: FC,
            cause: zC
          }, (0, iC.jb)("wasm_view_backstop", tC, `${FC}:${zC}`), "held_draws" === FC && (YN = Fv((() => CC.takeHeldRows()), tC)), "long" === FC) {
          var VC, aC;
          const FC = null !== (VC = null === (aC = YM) || void 0 === aC ? void 0 : aC.game) && void 0 !== VC ? VC : "";
          KN = new yc.d((() => {
            const {
              cause: zC,
              census: IC
            } = Sf(CC);
            (0, uw.reportFirstViewNoTerrain)(FC, zC, IC, Pf(CC), an), (0, AF.u)("noTerrain")
          }))
        }
      } else console.info(`${ep} playable at ${tC} ms${tN?"":" (no renderer)"}`);
      var HC, RC;
      HC = {
        readCounts: CC => {
          var FC, zC, IC;
          return (null === (FC = BM) || void 0 === FC ? void 0 : FC.conn) === oM && null !== (zC = null === (IC = Un) || void 0 === IC ? void 0 : IC.readFillCounts(CC)) && void 0 !== zC && zC
        },
        readPosition: BJ,
        renderDistance: CU
      }, RC = tC, rN = null !== (0, nz.d)() || "android" === (0, lw.getOperatingSystem)() && "mali_bifrost" === (0, Bk.w)() ? new tG(HC, RC) : null, null === (yC = DN) || void 0 === yC || yC.playable({
        at: tC,
        sinceBoundMs: SC,
        rendererBound: tN,
        shownBy: WC
      }), setTimeout(HN, 0), (0, cz.g)().catch((CC => {
        console.error(`${ep} item sprites didn't load, so item particles show the missing texture`, CC)
      })), sy.d.warm()
    }

    function af(CC) {
      const FC = ci.frame(wi, CC.headerWord(NI.bb.LoadSteps));
      null !== FC && setTimeout((() => {
        BM === FC && wi !== FC && (0, iC.A)()
      }), 0)
    }
    const Hf = {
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

    function Rf(CC) {
      return Object.entries(Hf).filter((FC => {
        let [zC] = FC;
        return 0 !== (CC & NI.ob[zC])
      })).map((CC => {
        let [, FC] = CC;
        return FC
      }))
    }

    function Of(CC) {
      var FC;
      if (BN) return void bf(CC);
      if (null === eN && Ef() && (eN = performance.now()), null === BM || 0 === (CC.headerWord(NI.bb.LoadSteps) & NI.nb.PlayerBound) ? jN = null : jN ??= performance.now(), null === mM && null === BM) return;
      null === eN || sN || (sN = !0, (0, iC.jb)("wasm_startup_loaded", eN));
      let zC = 0;
      null !== BM ? zC = -1 : !0 === (null === (FC = yN) || void 0 === FC ? void 0 : FC.activated) && (zC = ~NI.ob.TerrainDrawn);
      const IC = CC.headerWord(NI.bb.LoadSteps) & zC & ~mN;
      if (0 === IC) return;
      mN |= IC;
      const wC = performance.now();
      0 !== (IC & NI.ob.PlayerChunk) && (oN.done(), AN.playerChunk(wC, document.hidden), Ii = nf(), (0, uw.warmCrashCounts)());
      for (const cC of Rf(IC))(0, iC.jb)(cC, wC)
    }

    function bf(CC) {
      var FC;
      const zC = !0 === (null === (FC = yN) || void 0 === FC ? void 0 : FC.activated) ? yN.join : null,
        IC = LN.take(CC.headerWord(NI.bb.LoadSteps), {
          activated: zC,
          joining: mM,
          joined: null !== BM
        });
      if (0 === IC) return;
      const wC = performance.now();
      for (const cC of Rf(IC))(0, iC.M)(cC, wC)
    }

    function xf(CC) {
      const FC = 0 !== (CC.headerWord(NI.bb.LoadSteps) & NI.nb.JoinPreload);
      FC !== lM && (lM = FC, (0, uw.setCrashAdPreload)(FC), (0, mw.Y)())
    }

    function Zf() {
      return tN && Ef()
    }

    function Ef() {
      return gM && Qf()
    }

    function Qf() {
      return null === An || An.startupDone
    }

    function Df(CC, FC) {
      const zC = un;
      (null === zC || void 0 === zC ? void 0 : zC.conn) === CC ? uf(zC, FC) : uM++
    }

    function uf(CC, FC) {
      const {
        ws: zC
      } = CC;
      if (zC.readyState === WebSocket.OPEN) {
        const CC = FC;
        return zC.send(CC), !0
      }
      return zC.readyState === WebSocket.CONNECTING && CC.pendingBytes + FC.byteLength <= cn ? (CC.pending.push(FC.slice()), CC.pendingBytes += FC.byteLength, !0) : (uM++, !1)
    }

    function qf(CC) {
      const FC = null !== CC && void 0 !== CC ? CC : document.createElement("canvas");
      FC.id = "wasm-game-canvas", (0, rk.p)();
      const zC = (0, oz.f)(),
        IC = (0, oz.i)(zC);
      FC.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, uI.c)(FC, IC), (0, oz.b)(FC, zC), FC.width = IC.bufferWidth, FC.height = IC.bufferHeight;
      const wC = document.createElement("div");
      return wC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", wC.append(FC), Ut(wC, ii), ti = wC, document.body.append(wC), FC
    }

    function df() {
      return null !== BM && Zf()
    }

    function hf() {
      var CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC, fC, UC, SC, PC;
      Si = !0, vi.stop(), Gi.end(), null === (CC = rN) || void 0 === CC || CC.stopped(), rN = null, (0, bG.endLookDebugTake)(), rG = null, et(), (0, Az.J)().unlockPointer(), (0, Az.H)(null), null === (FC = rn) || void 0 === FC || FC(), rn = null, null === (zC = (0, CF.n)()) || void 0 === zC || zC.followCursorAim(null), (0, Wz.Q)(), (0, CF.g)(), Vn.stop(), null === (IC = dN) || void 0 === IC || IC(), dN = null, null === (wC = hN) || void 0 === wC || wC(), hN = null, null === (cC = TN) || void 0 === cC || cC(), TN = null, (0, yk.l)(), null === (gC = EN) || void 0 === gC || gC.stop(), EN = null, null === (yC = QN) || void 0 === yC || yC.stop(), QN = null, (0, tc.o)(null), null === (kC = qn) || void 0 === kC || kC(), qn = null, null === (GC = dn) || void 0 === GC || GC.stop(), dn = null, null === (vC = Xn) || void 0 === vC || vC.stop(), Xn = null, null !== (pC = Pn) && void 0 !== pC && null !== (nC = pC.textures) && void 0 !== nC && nC.assets && (0, Ck.j)(null), null === (MC = Pn) || void 0 === MC || MC.stop(), Pn = null, Wn = null;
      const WC = mn;
      mn = null, WC && (WC.stop(), pU(WC)), null === (NC = wM) || void 0 === NC || NC.dispose(), wM = null, null === (iC = cM) || void 0 === iC || iC.dispose(), cM = null, null === (tC = An) || void 0 === tC || tC.stop(), An = null, null === (JC = FM) || void 0 === JC || JC(), FM = null, null === (fC = jn) || void 0 === fC || fC(), jn = null, null === (UC = Kn) || void 0 === UC || UC.stop(), Kn = null, null !== HM && (clearTimeout(HM), HM = null), null === (SC = Yn) || void 0 === SC || SC.stop(), Yn = null, zt(), Ik.d.release(), ut();
      const VC = zM;
      zM = null;
      try {
        null === VC || void 0 === VC || VC.dispose()
      } catch (aC) {
        console.warn(`${ep} the sky's images didn't release`, aC)
      }(0, Yy.k)(null), null === (PC = Jn) || void 0 === PC || PC.pagePreviews().endSession(null === (0, mF.h)())
    }

    function Tf(CC) {
      if (!(0, GC.f)() || null !== Hi) return;
      let FC = null,
        zC = null,
        IC = !1,
        wC = !1;
      const cC = {
        cancel: () => {
          var CC;
          IC = !0, wC || (0, yk.b)().releaseHeld(), null !== FC && (clearTimeout(FC), FC = null), null === (CC = zC) || void 0 === CC || CC(), zC = null, Hi === cC && (Hi = null)
        }
      };
      Hi = cC;
      let gC = performance.now();
      const yC = () => {
          FC = setTimeout(kC, 500)
        },
        kC = () => {
          var kC, GC;
          if (FC = null, IC) return;
          const vC = (pC = Bf(CC())).on ? pC.playPage ? pC.sessionLive ? pC.inGame ? {
            reason: "inGame",
            wait: "never"
          } : pC.replay ? {
            reason: "replay",
            wait: "never"
          } : pC.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : pC.loaderCan ? pC.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : pC.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : pC.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : pC.previewsOpen ? {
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
          var pC;
          if (null === vC) return wC = !0, cC.cancel(), void Xf();
          const nC = null !== (kC = null === (GC = Jn) || void 0 === GC ? void 0 : GC.pagePreviews()) && void 0 !== kC ? kC : null;
          if ("previews" !== vC.wait || null === nC) return "poll" !== vC.wait || performance.now() - gC >= 15e3 ? (cC.cancel(), void console.info(`${ep} core kept: ${vC.reason}`)) : void yC();
          zC = nC.onIdle((() => {
            zC = null, IC || (gC = performance.now(), yC())
          }))
        };
      (0, GC.e)().then((CC => {
        if (!IC) {
          if (null !== CC) return cC.cancel(), void console.info(`${ep} core kept: ${CC}`);
          gC = performance.now(), yC()
        }
      }))
    }

    function Bf(CC) {
      var FC, zC;
      const IC = Un;
      return {
        on: (0, GC.f)(),
        playPage: Ni,
        sessionLive: Rn && null !== IC && !IC.isStopped && !Si && !ai,
        inGame: null !== BM || null !== mM || null !== yN,
        replay: CC,
        leaveShown: null !== vN || null !== rM,
        socketOpen: null !== un && !un.left,
        leaveUnwalked: EM || OM || RM,
        previewsOpen: null !== Jn && !Jn.pagePreviews().canDropInstance(),
        previewsStopped: null !== (FC = null === (zC = Jn) || void 0 === zC ? void 0 : zC.pagePreviews().isStopped) && void 0 !== FC && FC,
        loaderCan: (0, LF.c)()
      }
    }

    function Xf() {
      var CC, FC, zC, IC, wC, cC, gC, yC;
      const kC = Un;
      if (null === kC) return;
      const GC = performance.now();
      let vC = null;
      try {
        vC = (0, mF.j)()
      } catch {
        vC = null
      }
      const pC = null === vC ? 0 : vC.buffer.byteLength / 1048576;
      kC.retire(), hf(), null === (CC = Vi) || void 0 === CC || CC(), Vi = null;
      const nC = null === (FC = null === (zC = Jn) || void 0 === zC ? void 0 : zC.pagePreviews().dropInstance()) || void 0 === FC || FC;
      null === (IC = Wi) || void 0 === IC || null === (wC = IC.__destroy_into_raw) || void 0 === wC || wC.call(IC), Wi = null, (0, cI.u)(null), Un = null, Hn = null, vn = null, pn = null, tN = !1, PN = null, (0, az.d)(null), Fw(null), JN = null, pk.c.setStillSource(null), ZN = null, yM = null, gM = !1, Bi.forgetInstance(), null === (cC = Jn) || void 0 === cC || cC.pageBuiltInAnimationPack().forgetInstance(), null === (gC = rz.wasmNetReady) || void 0 === gC || gC.call(rz, (() => 0)), delete window[wG], Ln = null;
      const MC = Ji;
      if (Ji = null, null !== MC && dz.c.drop(MC.surface), fi = null === MC ? 0 : Qz(MC), null === (yC = ti) || void 0 === yC || yC.remove(), ti = null, nC) {
        try {
          var NC;
          null === (NC = vC) || void 0 === NC || NC.grow(0)
        } catch (iC) {
          console.warn(`${ep} the old core's memory would not detach its views`, iC)
        }(0, GG.g)(), (0, LF.t)() ? (vC = null, Rn = !1, Zn = xn(), Si = !1, ai = !0, Ri++, Vn.resume(), (0, bk.e)(), globalThis.__bloxdCoreRecycles = Ri, console.info(`${ep} core recycled: ${pC.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-GC)} ms`)) : tJ("the loader kept the core's instance as it recycled")
      } else tJ("the previews kept the page's renderer as the core recycled")
    }

    function mf() {
      Vn.freeSounds()
    }

    function Lf() {
      const CC = new HG.c(null, {
          storedChunks: () => 0,
          gpuBytes: () => fi,
          jsHeapBytes: HG.k,
          jsHeapFloorBytes: (0, HG.g)((0, jw.e)())
        }),
        FC = (0, mF.L)() ? (0, mF.j)().buffer.byteLength : 0;
      return CC.read(FC), {
        wasmMainMiB: Math.round(FC / 1048576 * 10) / 10,
        wasmWorkersMiB: 0,
        coreRecycles: Ri,
        ...CC.snapshot(),
        renderBackend: (0, bk.Q)(),
        dpr: window.devicePixelRatio
      }
    }

    function lf() {
      var CC;
      if (null === (CC = Hi) || void 0 === CC || CC.cancel(), !ai) return;
      ai = !1;
      const FC = performance.now();
      qi(Pi, (() => {})), Zn.then((CC => {
        console.info(`${ep} core rebooted after recycle ${Ri}: ${null===CC?"failed":"running"} in ${Math.round(performance.now()-FC)} ms`)
      }))
    }

    function ef(CC, FC) {
      var zC, IC;
      const wC = null !== (zC = null === (IC = mn) || void 0 === IC ? void 0 : IC.details()) && void 0 !== zC ? zC : {},
        cC = CC.site === jp || CC.site === Kp || CC.site === uw.RENDER_RELOAD_SITE || CC.site === Yp ? CC.error instanceof WebAssembly.RuntimeError || CC.error instanceof VI.e : !(0, bI.I)(CC.error) && (0, kw.B)(CC);
      cC && CC.error instanceof Error && (0, mF.N)(CC.error);
      const gC = cC || CC.site === kw.q ? (0, uw.readTrap)(CC.error) : null,
        yC = null !== gC && (0, JI.h)(gC.kind, gC.refusedBytes) ? gC.refusedBytes : 0,
        kC = (0, Zw.n)(),
        GC = null === Ln ? (0, Ly.p)(sf(), yC, kC) : Ln.ceilingMayRefuse(yC, kC),
        vC = yC > 0 && !GC && JJ() && !(0, bk.i)() ? (0, Zw.r)() : void 0;
      var pC;
      if (hf(), (0, bk.i)()) return Mi.releaseNow(), console.warn(`${ep} the session stopped at ${CC.site} as the page reloads`, CC.error), void((0, bI.I)(CC.error) || (null === (pC = CC.header) || void 0 === pC ? void 0 : pC.lastError) === MI._.CoreBusy || (0, uw.reportStoppedCore)(CC, FC, gC, {
        memoryDetails: wC,
        memoryStep: vC
      }));
      (0, uw.showCrash)(CC, FC, gC, {
        memoryDetails: wC,
        memoryStep: vC
      })
    }

    function sf() {
      try {
        return (0, mF.j)().buffer.byteLength
      } catch {
        return 0
      }
    }

    function jf(CC) {
      var FC, zC;
      let {
        text: IC,
        reload: wC,
        stillBlocked: cC
      } = CC;
      if (Ui) return;
      Ui = !0;
      const gC = Kf(IC, !1);
      (0, uw.reportNoGraphicsScreen)(gC, "final"), oN.done(), (0, mw.jb)(), null === (FC = vN) || void 0 === FC || FC.abort(), vN = null, Ik.d.release();
      const yC = Ni ? null !== (zC = IC.cancel) && void 0 !== zC ? zC : "general:back" : null;
      Yf({
        ...gC,
        cancel: yC
      }, wC, null === cC ? null : {
        ...cC,
        cancel: yC
      })
    }

    function Kf(CC, FC) {
      if ("graphicsLost" !== CC.noGraphics || !(0, bI.Cb)((0, bI.Tb)())) return CC;
      return {
        ...(FC ? RF.n : RF.t)("noContext", (0, uk.c)()),
        cancel: CC.cancel
      }
    }
    async function Yf(CC, FC, zC) {
      let IC = CC;
      for (; await qF(IC) && FC;) {
        if (null === zC || qz(!1) || qz(!0)) return void(0, nF.l)();
        IC = Kf(zC, !0)
      }
      Ni && (0, nF.i)("/")
    }

    function rf(CC, FC) {
      const zC = performance.now();
      return !(zC - QM[CC] < gn) && (QM[CC] = zC, console.warn(`${ep} ${FC}`), !0)
    }

    function Af(CC) {
      const {
        input: FC,
        net: zC,
        worker: IC
      } = CC.rings, wC = CC.optionsDropped, cC = FC.dropped + wC + zC.dropped + IC.dropped + uM;
      cC !== DM && rf("dropped", `${cC} records dropped so far (input ${FC.dropped}, options ${wC}, net ${zC.dropped}, worker ${IC.dropped}, net-out ${uM})`) && (DM = cC)
    }

    function of() {
      var CC, FC;
      const zC = (0, Xw.f)();
      if (null === zC) return null;
      const IC = (0, gk.j)((0, cc.h)(zC), (0, yk.b)().distanceCeiling());
      return {
        ...IC,
        horizontal: Math.min(IC.horizontal, null !== (CC = null === (FC = mn) || void 0 === FC ? void 0 : FC.shedDistanceInUse()) && void 0 !== CC ? CC : 1 / 0)
      }
    }

    function CU() {
      var CC;
      return !1 === (null === (CC = Un) || void 0 === CC ? void 0 : CC.isStopped) ? Un.addDistanceInUse() : null
    }

    function FU(CC) {
      var FC;
      return (null === (FC = Ji) || void 0 === FC ? void 0 : FC.surface) === CC
    }

    function zU() {
      (0, Rz.j)() && KM()
    }
    const IU = new WeakSet;

    function wU(CC) {
      IU.has(CC) || (IU.add(CC), CC.addEventListener("webglcontextlost", (() => {
        var FC;
        if (!FU(CC)) return;
        const zC = null !== BM && Zf(),
          IC = null === (FC = window.bloxdRenderDebug) || void 0 === FC ? void 0 : FC.vaos;
        setTimeout((() => {
          var CC, FC, wC, cC;
          null === (CC = DN) || void 0 === CC || CC.glContextLost(zC, IC, null !== (FC = null !== (wC = CU()) && void 0 !== wC ? wC : null === (cC = of()) || void 0 === cC ? void 0 : cC.horizontal) && void 0 !== FC ? FC : null)
        }), 0)
      })))
    }

    function cU(CC) {
      try {
        var FC, zC;
        const IC = (0, oz.f)(),
          {
            bufferWidth: wC,
            bufferHeight: cC
          } = (0, oz.i)(IC);
        return {
          backend: wI.e[CC],
          device: (0, sw.c)(),
          reach: null === BM ? null : null !== (FC = null === (zC = yM) || void 0 === zC ? void 0 : zC.reachInJoinedGame()) && void 0 !== FC ? FC : null,
          pixelN: IC.n,
          pixels: wC * cC,
          samples: xN
        }
      } catch (IC) {
        return console.warn("Failed to read what the page draws for its GPU memory", IC), null
      }
    }

    function gU(CC, FC, zC) {
      const IC = UN.read(zC, CC.sunShadowsHeld(), performance.now(), VM, (() => cU(FC)));
      null !== IC && (0, iC.B)(IC)
    }

    function yU(CC) {
      var FC, zC;
      return {
        samples: tN ? xN : null,
        sunShadows: CC,
        renderDistance: null !== (FC = null === (zC = of()) || void 0 === zC ? void 0 : zC.horizontal) && void 0 !== FC ? FC : null
      }
    }

    function kU(CC) {
      LM = CC, (0, mw.Y)()
    }

    function GU() {
      var CC, FC, zC;
      const IC = of();
      return {
        ...null === (CC = mn) || void 0 === CC ? void 0 : CC.pageKillSnapshot(),
        renderDistance: null !== (FC = null === IC || void 0 === IC ? void 0 : IC.horizontal) && void 0 !== FC ? FC : null,
        renderDistanceVertical: null !== (zC = null === IC || void 0 === IC ? void 0 : IC.vertical) && void 0 !== zC ? zC : null,
        chunkCap: en,
        budgetBasis: sn,
        renderBackend: (0, bk.Q)(),
        adPreload: lM,
        ...(0, yk.b)().snapshot(),
        ...Ri > 0 && {
          coreRecycles: Ri
        },
        ...(0, rC.k)(),
        ...(0, gG.h)(),
        ...(0, Lw.e)(LM)
      }
    }

    function vU() {
      var CC, FC, zC, IC;
      if (null === mn) return ai ? Lf() : {};
      const wC = null !== (CC = null === (FC = ZN) || void 0 === FC ? void 0 : FC.canvas) && void 0 !== CC ? CC : null;
      return {
        ...mn.pageKillSnapshot(),
        renderBackend: (0, bk.Q)(),
        canvasW: null !== (zC = null === wC || void 0 === wC ? void 0 : wC.width) && void 0 !== zC ? zC : null,
        canvasH: null !== (IC = null === wC || void 0 === wC ? void 0 : wC.height) && void 0 !== IC ? IC : null,
        canvasMP: null === wC ? null : Math.round(wC.width * wC.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === wC ? null : xN,
        ...Ri > 0 && {
          coreRecycles: Ri
        }
      }
    }

    function pU(CC) {
      var FC;
      console.info(`${ep} wasm memory at the session's end`, CC.details());
      const zC = navigator.deviceMemory;
      (0, fC.logClientMeasurement)("wasm_memory_end", RG(CC.pageKillSnapshot(), NF.b.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (FC = (0, bk.Q)()) && void 0 !== FC ? FC : "none",
        os: (0, lw.getOperatingSystem)(),
        deviceMemory: String(null !== zC && void 0 !== zC ? zC : "unreported")
      })
    }

    function nU() {
      null !== mn && (mn.refreshStats(), pU(mn))
    }

    function MU(CC, FC) {
      if (!CC.isStopped) try {
        FC()
      } catch (zC) {
        CC.crash(kw.t, zC)
      }
    }

    function NU() {
      return hn ??= zC.e(99).then((() => zC(56183))).catch((CC => {
        throw hn = null, CC
      })), hn
    }
    async function iU() {
      const {
        createWorldgenWorker: CC,
        worldgenWorkerReady: FC
      } = await NU();
      return await FC(), CC
    }

    function tU(CC) {
      var FC;
      null === (FC = hn) || void 0 === FC || FC.then(CC, (() => {}))
    }

    function JU() {
      clearTimeout(Dn), Dn = setTimeout((() => {
        XJ() && tU((CC => {
          let {
            prefetchWorldgenWorker: FC
          } = CC;
          FC()
        }))
      }), Gn)
    }
    const fU = {
        joined: () => BM,
        halted: () => Si
      },
      UU = {
        count: 0
      };

    function SU(CC, FC, zC) {
      return NU().then((CC => {
        let {
          prefetchWorldgenWorker: FC
        } = CC;
        FC()
      }), (() => {})), new nv({
        module: (0, mF.n)(),
        decodeSettings: CC => {
          const FC = (0, CF.n)();
          if (null === FC) throw new Error("no game code to decode the world-gen seed with");
          return FC.decodeMapSettings(CC)
        },
        loadWorker: iU,
        onMapWithoutWorldgen: () => {
          tU((CC => {
            let {
              stopWorldgenWorkerPrefetch: FC
            } = CC;
            FC()
          }))
        },
        onLoadFailed: CC => {
          (0, uw.reportWorldgenLoadFailure)(CC, an)
        },
        onWorkerLost: (CC, FC) => {
          Nv(CC, FC, {
            scriptUrl: async () => {
              const {
                worldgenWorkerScriptUrl: CC
              } = await NU();
              return CC()
            },
            staleOr: (CC, FC) => bU(CC, FC, {
              stillWanted: zC
            }),
            report: FC => {
              (0, uw.reportWorldgenWorkerLost)(CC, FC, an, {
                build: (0, ny.j)(),
                ageMs: (0, mw.F)()
              })
            }
          })
        },
        traps: UU,
        onWorkerTrapped: (CC, FC, zC) => {
          (0, uw.reportWorldgenWorkerTrapped)(CC, FC, zC, an)
        },
        onStartTimeout: CC => {
          (0, uw.reportWorkerStartTimeout)(kw.y, CC, an)
        },
        onGaveUp: CC => {
          (0, uw.reportWorldgenGaveUp)(CC, an)
        },
        onMemoryStats: CC => {
          var FC;
          null === (FC = mn) || void 0 === FC || FC.noteWorldgen(CC)
        },
        onMemoryGone: () => {
          var CC;
          null === (CC = mn) || void 0 === CC || CC.worldgenGone()
        },
        write: (zC, IC, wC, cC, gC) => {
          MU(CC, (() => {
            CC.rings.worker.writeWorkerRecord(zC, IC, wC, 0, cC, gC) || CC.crash(kw.y, `a world-gen record of kind ${IC} did not fit the worker-in ring`)
          })), FC()
        }
      })
    }

    function PU(CC, FC) {
      return new By({
        module: (0, mF.n)(),
        loadWorkers: async () => {
          const [{
            createMeshWorker: CC
          }, FC] = await Promise.all([zC.e(59).then((() => zC(56190))), Promise.resolve().then((() => zC(119))).then((CC => {
            let {
              isMobile: FC
            } = CC;
            return FC()
          }), (() => !1))]);
          return {
            create: CC,
            count: (0, Mz.b)(FC),
            maxKeptLightStates: FC || (0, nz.i)() ? 1 : void 0
          }
        },
        write: (zC, IC, wC, cC, gC, yC) => {
          (0, hg.t)(), MU(CC, (() => {
            CC.rings.worker.writeWorkerRecord(zC, IC, wC, cC, gC, yC) || CC.crash(kw.k, `a meshing record of kind ${IC} did not fit the worker-in ring`)
          })), FC()
        },
        onWorkerLost: CC => {
          (0, uw.reportWorkerLost)(kw.k, CC, an)
        },
        onLightFault: (CC, FC) => {
          (0, uw.reportLightFault)(CC, FC, an)
        },
        onStartTimeout: CC => {
          (0, uw.reportWorkerStartTimeout)(kw.k, CC, an)
        },
        onMemoryStats: (CC, FC) => {
          var zC;
          null === (zC = mn) || void 0 === zC || zC.noteMeshWorker(CC, FC)
        },
        onMemoryGone: CC => {
          var FC;
          null === (FC = mn) || void 0 === FC || FC.meshWorkerGone(CC)
        },
        fail: (FC, zC) => {
          const IC = () => {
            CC.crash(kw.k, void 0 === zC ? FC : new Error(FC, {
              cause: zC
            }))
          };
          void 0 !== zC ? bU({
            site: kw.k,
            error: zC
          }, IC) : IC()
        }
      })
    }

    function WU(CC, FC, zC) {
      MU(CC, (() => {
        CC.rings.net.writeFrame(FC, zC) || CC.crash(kw.m, `a socket frame of ${zC.byteLength} bytes did not fit the net-in ring`)
      }));
      const IC = CC.rings.net.cursor >= Cn;
      !VU() && (IC || CC.netWrittenSinceFrame >= op) && oJ(CC, !1, document.hidden ? "all" : "budget", !0, "socket"), HU(CC)
    }

    function VU() {
      return performance.now() - Math.max(UM, SM) >= yn
    }

    function aU(CC) {
      const FC = document.hidden || aM ? "all" : "budget";
      aM = !0;
      const zC = oJ(CC, !1, FC, !0, "starved");
      var IC;
      zC && (Af(CC), null === (IC = mn) || void 0 === IC || IC.afterFrame());
      return zC
    }

    function HU(CC) {
      CC.isStopped || 0 === CC.rings.net.cursor || VU() && !aU(CC) || CC.rings.net.cursor > 0 && performance.now() - SM >= yn / 2 && RU(CC)
    }

    function RU(CC) {
      HM ??= setTimeout((() => {
        HM = null, HU(CC)
      }), yn)
    }

    function OU(CC, FC) {
      let IC = !1,
        wC = null,
        cC = null;
      const gC = {
          onUnavailable: (zC, IC) => {
            cC ??= bU({
              site: uw.MODEL_POOL_SITE,
              error: zC,
              urls: IC
            }, (() => {
              (0, uw.reportModelPoolFailure)(zC, CC)
            }), {
              stillWanted: FC
            })
          },
          onWorkerLost: FC => {
            (0, uw.reportWorkerLost)(uw.MODEL_POOL_SITE, FC, CC)
          },
          onModuleRetry: (FC, zC) => {
            (0, uw.reportModelsModuleRetry)(FC, zC, CC)
          }
        },
        yC = zC.e(61).then((() => zC(56192))).then((CC => {
          let {
            pageModelPool: FC
          } = CC;
          if (IC) return null;
          const zC = FC(gC);
          return wC = zC.unlisten, CM = zC.pool, Jt(), zC.pool
        }), (CC => (IC || gC.onUnavailable(CC, void 0), null)));
      return FM = () => {
        var CC;
        IC = !0, null === (CC = wC) || void 0 === CC || CC(), CM = null
      }, (CC, FC) => yC.then((zC => {
        var IC;
        return null !== (IC = null === zC || void 0 === zC ? void 0 : zC.build(CC, FC)) && void 0 !== IC ? IC : (0, kk.z)(CC, "the model workers did not load")
      })).then((CC => null !== cC && (0, kk.q)(CC) ? cC.then((() => CC)) : CC))
    }

    function bU(CC, FC) {
      return Ny(CC, FC, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: hf
      })
    }
    let xU = !1;

    function ZU() {
      return xU = !0, qJ(...arguments)
    }

    function EU(CC) {
      MF(ZJ, CC)
    }
    let QU = !1,
      DU = null,
      uU = !1,
      qU = !1;

    function dU() {
      var CC;
      QU || (QU = !0, bF = (CC, FC) => (0, fF.x)(UF.e.get().getCurrentLanguageCode(), CC, FC), ui("play", vF), (0, MC.q)(new oU), yC.gameBridge.attach(AC.c), LU().catch((() => {})), (0, CF.q)((CC => {
        WF(CC.setTextHost)
      })), CC = BU, pN.add(CC), MM((CC => {
        TU(hU[CC])
      })))
    }
    const hU = {
      booted: cC.l.INITIALISE_NOA,
      texturesIn: cC.l.REGISTRATION,
      modelsIn: cC.l.SETUP_LIFEFORMS
    };

    function TU(CC) {
      kC.k.sp("matchmakeAndPlayStepCompleted", {
        step: CC,
        totalSubSteps: 1
      })
    }

    function BU(CC) {
      if (!uU) return;
      const {
        gameNameWithVariation: FC,
        lobbyName: zC
      } = (0, MC.b)();
      if (CC.code === IC.d.serverUpdating.code && !(0, MC.l)()) return (new oU).leaveLive(), void mU(FC, zC);
      sC.d.leftGame(FC, CC.code), kC.k.sp("unwantedLeftGame", {
        reason: XU(CC),
        requiresRefresh: CC.requiresRefresh,
        canReconnect: null !== CC.reconnect,
        automaticallyReconnect: CC.reconnecting,
        canPlayAgain: CC.canPlayAgain,
        gameNameWithVariation: FC,
        lobbyName: zC,
        leaveCode: CC.code
      }), (new oU).leaveLive()
    }

    function XU(CC) {
      return null !== CC.reasonKey ? {
        translationKey: CC.reasonKey
      } : "gameOrPluginKick" === CC.name ? (0, dF.e)(CC.reason) : `You have disconnected from the server.\n${CC.reason}`
    }

    function mU(CC, FC) {
      var IC;
      IC = (0, vC.x)(CC, FC), Promise.resolve().then((() => zC(2068))).then((CC => {
        let {
          navigatePreserveSearch: FC
        } = CC;
        FC(IC)
      })).catch((CC => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", CC), (0, nF.i)(IC)
      }))
    }

    function LU() {
      return DU ??= Promise.all([zC.e(103), zC.e(102), zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(123), zC.e(315), zC.e(351), zC.e(352), zC.e(113), zC.e(339), zC.e(125), zC.e(310), zC.e(127), zC.e(65)]).then((() => zC(45075))).then((CC => {
        try {
          CC.attachPlayGameSources()
        } catch (FC) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", FC), Rt(FC), FC
        }
      }), (CC => {
        throw DU = null, new CF.e(CC)
      })), DU
    }

    function lU() {
      const CC = (0, FF.f)().catch((CC => {
        throw new CF.e(CC)
      }));
      return Promise.all([LU(), CC]).then((() => {}))
    }
    async function eU(CC, FC) {
      dU(), xU = !0, uU = !0;
      let zC = {
          place: CC.place,
          matchedAt: CC.matchedAt
        },
        gC = CC.place.gameNameWithVariation;
      const yC = (0, nC.d)();
      let kC = null;
      const GC = await ei({
        matchmake: async () => {
          let FC = zC;
          if (zC = null, null === FC) {
            const zC = await CC.rematch();
            if (zC.isError()) throw kC = zC.asError().forward(), new Error(zC.asError().message);
            FC = {
              place: zC.getValue(),
              matchedAt: performance.now()
            }
          }
          gC = FC.place.gameNameWithVariation, await (0, tC.e)();
          return {
            target: await (0, wF.c)(CC.userContext, FC.place, EJ(), yC),
            matchedAt: FC.matchedAt,
            freshMs: wF.b
          }
        },
        pageReady: lU,
        onFailure: (CC, FC) => {
          null === kC && li(CC, {
            sinceJoinStartMs: FC,
            game: gC
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => CC.userContext.invalidateTrafficCode(),
        signal: FC
      });
      switch (GC.kind) {
        case "joined":
          if (yC) {
            setTimeout((() => {
              mC.ready()
            }), 0);
            const {
              game: CC
            } = GC;
            (0, nC.r)((() => {
              CC.endJoinAd() && ((0, iC.E)(), mC.adEnded())
            }))
          }
          return qU || (qU = !0, (0, lC.d)()), uU ? (TU(cC.l.CONNECT_TO_GAME_SERVER), TU(cC.l.SHADER_PACK), Ct() && (0, LC.reportShaderPackSession)(CC.userContext, gC).catch((CC => {
            console.error("Failed to report the shader pack session", CC)
          })), sU(), wC.b.value(void 0)) : AU("The server ended the game as it joined");
        case "failed":
          if (!GC.reloading) {
            if (null !== kC) return kC;
            if ((GC.error instanceof zF.k || GC.error instanceof zF.b) && GC.error.code === IC.d.serverUpdating.code) {
              if (FC.aborted) return AU("Left the game while it loaded");
              const {
                gameNameWithVariation: CC,
                lobbyName: zC
              } = (0, MC.b)();
              return mU(CC, zC), AU("The server is updating")
            }
            return GC.error instanceof pF.e ? wC.b.errorWithCode(GC.error.messageKey, cC.l.SHADER_PACK, {
              severity: "medium"
            }) : wC.b.errorWithCode(YU(GC.error), cC.l.CONNECT_TO_GAME_SERVER, {
              error: KU(GC.error) ? GC.error : void 0,
              severity: rU(GC.error),
              gameServerUnreachable: (0, IF.d)(GC.error),
              joinFailure: (0, IF.f)(GC.error),
              rematch: (0, jC.c)(GC.error),
              gameRefused: (0, KC.c)(GC.error)
            })
          }
          return AU("Reloading into the new build");
        case "stopped":
          return AU("The game client stopped, and shows why");
        case "EF":
          return AU("Left the game while it loaded")
      }
    }

    function sU() {
      const CC = Ft();
      null !== CC && (0, LC.reportShaderPackCouldntRun)(CC)
    }

    function jU(CC) {
      return CC instanceof zF.k || CC instanceof zF.b && "attach" !== CC.stage
    }

    function KU(CC) {
      return !(CC instanceof zF.v) && !jU(CC) && void 0 === (0, IF.d)(CC)
    }

    function YU(CC) {
      return CC instanceof zF.v || CC instanceof YC.B ? CC.message : jU(CC) ? (0, oC.g)(CC.code, CC.serverText) : oC.b
    }

    function rU(CC) {
      return jU(CC) ? CC instanceof zF.b && (0, oC.d)(CC.code).requiresRefresh ? "medium" : "low" : KU(CC) || CC instanceof zF.v ? "medium" : "low"
    }

    function AU(CC) {
      return wC.b.errorWithCode(CC, cC.l.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        EF: !0
      })
    }
    class oU {
      leave(CC) {
        if ((0, rC.c)()) {
          var FC, zC;
          if ((0, gC.e)()) return;
          (0, NC.c)(!0 === (null === (FC = (0, rC.t)()) || void 0 === FC || null === (zC = FC.currentViewer) || void 0 === zC ? void 0 : zC.unsavedChanges), CC)
        } else this.leaveLive()
      }
      leaveLive() {
        var CC;
        xU && (null === (CC = EJ()) || void 0 === CC || CC.endGamePack());
        if (!uU) return;
        uU = !1, (0, eC.i)();
        try {
          var FC;
          null === (FC = (0, CF.n)()) || void 0 === FC || FC.clearWasmCameraScreen()
        } catch (IC) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", IC)
        }
        const {
          gameNameWithVariation: zC
        } = (0, MC.b)();
        try {
          Mt((0, GC.f)())
        } finally {
          (0, MC.u)({
            websocketUrl: null
          }), kC.k.sp("leaveGame", {
            gameNameWithVariation: zC
          }), (0, pC.V)(), Tf(rC.c)
        }
      }
      isReplay() {
        return (0, rC.c)()
      }
    }
  },
  44952: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => IC,
      j: () => yC,
      k: () => gC
    });
    const IC = 12e4,
      wC = 3e4,
      cC = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: CC => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", CC), () => {
          document.removeEventListener("visibilitychange", CC)
        })
      };

    function gC(CC) {
      return `it sent no start within ${Math.round(CC)} ms`
    }
    class yC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cC;
        this.timeoutMs = CC, this.onTimeout = FC, this.now = zC, this.visibility = IC, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = IC.listen((() => {
          this.onVisibility()
        })), IC.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const CC = this.step;
        return null === CC ? 0 : Math.min(this.now() - CC.at, CC.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const CC = this.timeoutMs - this.counted;
        if (CC <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const FC = Math.min(CC, 5e3);
        this.step = {
          at: this.now(),
          ms: FC
        }, this.arm(FC, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(CC, FC) {
        this.timer = setTimeout((() => {
          this.timer = null, FC()
        }), CC)
      }
    }
  },
  39796: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(990);

    function wC(CC) {
      return [Math.max(IC.j.maxChunkHorizAddDistance, CC[0]), Math.max(IC.j.maxChunkVertAddDistance, CC[1])]
    }
  },
  10497: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      g: () => wC,
      k: () => cC,
      o: () => gC,
      q: () => yC
    });
    const IC = "cf-";

    function wC(CC) {
      return `${IC}${CC}`
    }

    function cC(CC) {
      return CC.slice(IC.length)
    }

    function gC(CC) {
      return CC.startsWith(wC("game-server-"))
    }

    function yC(CC) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(CC)
    }
    const kC = "ipv6_unsupported"
  },
  44855: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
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
for (const CC in modules) Object.freeze(modules[CC]);