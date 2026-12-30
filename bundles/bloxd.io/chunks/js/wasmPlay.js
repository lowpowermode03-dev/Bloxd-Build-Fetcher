export const id = 91;
export const ids = [90, 91];
export const modules = {
  43137: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      g: () => XK,
      k: () => vK,
      n: () => WK,
      p: () => QK,
      r: () => rK
    });
    var pK = iK(59),
      aK = iK(896);
    const AK = {
      frame: KK => {
        const wK = requestAnimationFrame((() => {
          KK()
        }));
        return () => {
          cancelAnimationFrame(wK)
        }
      },
      afterFrame: KK => {
        const wK = setTimeout(KK, 0);
        return () => {
          clearTimeout(wK)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class XK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aK.f,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AK,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = KK, this.page = wK, this.onHiddenMount = iK, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (KK(), () => {}) : (wK ? this.waiting.unshift(KK) : this.waiting.push(KK), this.schedule(), () => {
          const wK = this.waiting.indexOf(KK);
          wK >= 0 && (this.waiting.splice(wK, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(KK) {
        this.finishing = !0, this.allMounted.length = 0;
        const wK = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? KK() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(wK))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? wK() : this.page.afterFrame(wK)
      }
      whenAllMounted(KK) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (KK(), () => {}) : (this.allMounted.push(KK), () => {
          const wK = this.allMounted.indexOf(KK);
          wK >= 0 && this.allMounted.splice(wK, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const wK = performance.now();
        for (; this.waiting.length > 0 && KK() && (this.mountNext(), !(performance.now() - wK >= 30)););
      }
      mountWhile(KK) {
        for (; this.waiting.length > 0 && KK();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((KK => {
          this.cancelIdle = null, this.mountForTask((() => KK.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const KK = this.waiting.shift(),
          wK = !this.shown,
          iK = performance.now();
        try {
          KK()
        } finally {
          wK && this.onHiddenMount(performance.now() - iK), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const KK of this.allMounted.splice(0)) KK()
        }
      }
      stop() {
        var KK, wK, iK;
        null === (KK = this.cancelIdle) || void 0 === KK || KK.call(this), this.cancelIdle = null, null === (wK = this.cancelFrame) || void 0 === wK || wK.call(this), this.cancelFrame = null, null === (iK = this.cancelAfterFrame) || void 0 === iK || iK.call(this), this.cancelAfterFrame = null
      }
    }
    let VK = null;

    function rK(KK) {
      return VK = KK, () => {
        VK === KK && (VK = null)
      }
    }

    function QK() {
      var KK;
      null === (KK = VK) || void 0 === KK || KK.hurry()
    }

    function WK(KK) {
      null !== VK ? VK.finish(KK) : KK()
    }
    const UK = (0, pK.createContext)(null);

    function vK(KK) {
      let {
        children: wK,
        first: iK = !1
      } = KK;
      const aK = (0, pK.useContext)(UK),
        [AK, XK] = (0, pK.useState)(null === aK);
      return (0, pK.useEffect)((() => {
        if (!AK && null !== aK) return aK.request((() => {
          XK(!0)
        }), iK)
      }), [iK, AK, aK]), AK ? (0, pK.createElement)(pK.Fragment, null, wK) : null
    }
  },
  8316: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK
    });
    var pK = iK(26),
      aK = iK(29),
      AK = iK(1610),
      XK = iK(2373);
    const VK = 3e4,
      rK = 1e3;

    function QK() {
      return "visible" === document.visibilityState && "inGame" === pK.e.get("gameState") && (0, AK.z)()
    }

    function WK(KK, wK) {
      (0, XK.r)() || function(KK, wK, iK) {
        let pK = 0;
        const aK = setInterval((() => {
          wK() && (pK += rK, pK >= KK && (clearInterval(aK), iK()))
        }), rK)
      }(VK, QK, (() => {
        wK().then((() => {
          KK(`saved for the player after ${VK/1e3} s of play`), (0, XK.E)(), aK.m.OU("chat", {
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
  13854: (KK, wK, iK) => {
    function pK(KK, wK) {
      return 0 === KK.length ? 0 : KK[Math.min(KK.length - 1, Math.floor(wK * KK.length))]
    }

    function aK(KK) {
      return KK.toFixed(1)
    }
    iK.d(wK, {
      b: () => aK,
      e: () => pK
    })
  },
  42565: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      LOOK_DEBUG_HEADER: () => UK,
      endLookDebugTake: () => PK,
      saveLookCapture: () => uK,
      startLookDebug: () => cK
    });
    var pK = iK(8645),
      aK = iK(2373),
      AK = iK(2708);
    const XK = new Map(Object.entries(pK.F).map((KK => {
      let [wK, iK] = KK;
      return [iK, wK]
    })));

    function VK(KK) {
      return (0, AK.p)(KK).toFixed(1)
    }

    function rK(KK, wK) {
      return `camera set by ${XK.get(KK[wK+1])}: heading ${`${VK(KK[wK+2])} -> ${VK(KK[wK+4])}`} deg, pitch ${`${VK(KK[wK+3])} -> ${VK(KK[wK+5])}`} deg, at ${KK[wK].toFixed(1)} ms`
    }
    var QK = iK(42574),
      WK = iK(1200);
    const UK = 2;

    function vK(KK) {
      return Number.isFinite(KK) ? String(Math.round(10 * KK) / 10) : String(KK)
    }

    function sK(KK) {
      return Number.isFinite(KK) ? KK.toFixed(1) : String(KK)
    }
    class jK {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.VZ = 0, this.pastLimit = 0, this.lockSkips = 0, this.Rj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.VZ > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.VZ > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class tK {
      constructor() {
        var KK = this;
        this.topicOn = (0, aK.p)("look"), this.remote = (0, aK.r)(), this.tally = new jK, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(wK) {
          let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (QK.i.step(wK, iK), !KK.topicOn) return;
          const pK = wK[iK],
            aK = wK[iK + 1],
            AK = wK[iK + 2],
            XK = wK[iK + 3],
            VK = wK[iK + 4],
            rK = wK[iK + 5],
            WK = wK[iK + 6],
            UK = wK[iK + 7],
            jK = wK[iK + 8],
            tK = wK[iK + 9],
            RK = KK.tally;
          switch (RK.frames++, RK.menuFrames += wK[iK + 10], RK.frozenFrames += wK[iK + 11], RK.locklessFrames += wK[iK + 12], RK.unpointedDrops += wK[iK + 13], RK.menuDrops += wK[iK + 14], RK.frozenDrops += wK[iK + 15], WK) {
            case QK.g.idle:
              return void RK.idle++;
            case QK.g.Rj:
              return void RK.Rj++;
            case QK.g.sZ:
              return RK.lockSkips++, void(0 === AK && 0 === XK || KK.outlier(`lock skip dropped raw (${vK(AK)}, ${vK(XK)}) at ${sK(pK)} ms`))
          }
          RK.looked++, Number.isFinite(aK) && (RK.dtMin = Math.min(RK.dtMin, aK), RK.dtMax = Math.max(RK.dtMax, aK), RK.dtSum += aK, aK > 0 && (RK.peakRate = Math.max(RK.peakRate, Math.hypot(VK, rK) / aK))), RK.raw[0] += AK, RK.raw[1] += XK, 0 === AK && 0 === XK || RK.rawFrames++, RK.turned[0] += VK, RK.turned[1] += rK;
          const cK = Math.abs(AK) > tK || Math.abs(XK) > tK,
            PK = `raw (${vK(AK)}, ${vK(XK)}) over ${sK(aK)} ms, limit ${vK(tK)}, filter v (${UK.toFixed(3)}, ${jK.toFixed(3)}) px/ms, at ${sK(pK)} ms`;
          WK === QK.g.VZ ? (RK.VZ++, KK.outlier(`spike put right: ${PK} -> turned (${vK(VK)}, ${vK(rK)})`)) : cK ? (RK.pastLimit++, KK.outlier(`kept past limit: ${PK}`)) : aK > 50 && (RK.longFrames++, KK.remote || KK.outlier(`long frame: ${PK}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = KK => {
          this.pointerType = KK.pointerType, this.pointerMoved = "pointermove" === KK.type
        }, this.onMouseMove = KK => {
          var wK;
          const iK = null !== document.pointerLockElement;
          if (QK.i.mouseMove(KK, iK), !this.topicOn) return;
          const pK = this.tally,
            {
              movementX: aK,
              movementY: AK
            } = KK;
          pK.events++, pK.pointers.set(this.pointerType, (null !== (wK = pK.pointers.get(this.pointerType)) && void 0 !== wK ? wK : 0) + 1);
          const XK = Math.max(Math.abs(aK), Math.abs(AK));
          pK.eventMax = Math.max(pK.eventMax, XK), XK > 0 && ("touch" !== this.pointerType || this.pointerMoved) && pK.pointerMoves++, XK >= 200 && (pK.bigEvents++, this.eventOutlier(`big mousemove (${aK}, ${AK}) at ${sK(KK.timeStamp)} ms, lock ${iK?"held":"free"}`))
        }, this.onLockChange = () => {
          const KK = document.pointerLockElement;
          KK ? QK.i.lockGained() : QK.i.change(QK.c.lockLost), this.topicOn && (0, aK.l)("look", `pointer lock ${KK?`gained (${KK.tagName.toLowerCase()})`:"lost"} at ${sK(performance.now())} ms`)
        }, this.onLockError = () => {
          QK.i.change(QK.c.lockError), this.topicOn && (0, aK.l)("look", `pointer lock request failed at ${sK(performance.now())} ms`)
        }, this.onVisibility = () => {
          QK.i.change("hidden" === document.visibilityState ? QK.c.hidden : QK.c.visible), this.topicOn && (0, aK.l)("look", `page ${document.visibilityState} at ${sK(performance.now())} ms`)
        }, this.onFocus = () => {
          QK.i.change(QK.c.focus)
        }, this.onBlur = () => {
          QK.i.change(QK.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const KK = this.tally;
          if (this.tally = new jK, !KK.moved()) return;
          if (this.remote && !KK.hasEvent()) {
            const wK = performance.now();
            if (!KK.unlooked() || wK - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = wK
          }
          const wK = KK.looked > 0 ? KK.dtSum / KK.looked : NaN,
            iK = [`${KK.frames} frames (${KK.looked} looked, ${KK.idle} idle${"wasm"===QK.i.client?`, ${KK.Rj} carried`:""})`, `dt avg ${sK(wK)} min ${sK(KK.dtMin)} max ${sK(KK.dtMax)}, ${KK.longFrames} long`, `${KK.events} mousemoves (max ${vK(KK.eventMax)} px, ${KK.bigEvents} big)`, `raw (${vK(KK.raw[0])}, ${vK(KK.raw[1])}) turned (${vK(KK.turned[0])}, ${vK(KK.turned[1])})`, `peak ${KK.peakRate.toFixed(2)} px/ms`, `put right ${KK.VZ}, past limit ${KK.pastLimit}, lock skips ${KK.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          KK.dropped > 0 && iK.push(`${KK.dropped} doubled spike copies dropped`), KK.cameraSets > 0 && iK.push(`${KK.cameraSets} camera sets`), KK.cameraSetsLost > 0 && iK.push(`${KK.cameraSetsLost} camera set records lost`), KK.lost > 0 && iK.push(`${KK.lost} records lost`), KK.suppressed > 0 && iK.push(`${KK.suppressed} outlier lines not shown`), (0, aK.l)("look", `1s: ${iK.join("; ")}`);
          const pK = [];
          KK.events > 0 && pK.push(`moves by pointer: ${Array.from(KK.pointers,(KK=>{let[wK,iK]=KK;return`${wK} ${iK}`})).join(", ")}`), "wasm" === QK.i.client && pK.push(`menu ${KK.menuFrames}, frozen ${KK.frozenFrames}, lockless ${KK.locklessFrames} frames`, `moves dropped: unpointed ${KK.unpointedDrops}, menu ${KK.menuDrops}, frozen ${KK.frozenDrops}`), pK.length > 0 && (!this.remote || KK.inputWorthLogging()) && (0, aK.l)("look", `1s input: ${pK.join("; ")}`)
        }
      }
      start(KK, wK) {
        if (QK.i.start(KK, null !== document.pointerLockElement), this.takes = wK, this.topicOn) {
          const {
            screen: wK
          } = window;
          (0, aK.l)("look", `start: ${KK} client, dpr ${window.devicePixelRatio}, screen ${wK.width}x${wK.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, WK.b)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const KK of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(KK, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, aK.h)("look", (() => QK.i.dumpText()))
        }
      }
      outlier(KK) {
        const wK = this.tally;
        wK.outliers >= 20 ? wK.suppressed++ : (wK.outliers++, (0, aK.l)("look", KK))
      }
      eventOutlier(KK) {
        const wK = this.tally;
        wK.eventLines >= 10 ? wK.suppressed++ : (wK.eventLines++, (0, aK.l)("look", KK))
      }
      takeRecords() {
        if (null === this.takes) return;
        const KK = this.takes.look();
        if (KK.length >= UK) {
          this.counted(QK.c.stepsLost, KK[0]), this.counted(QK.c.droppedCopies, KK[1]);
          for (let wK = UK; wK + QK.d <= KK.length; wK += QK.d) this.record(KK, wK)
        }
        const wK = this.takes.cameraSets();
        if (wK.length >= pK.s) {
          this.counted(QK.c.cameraSetsLost, wK[0]);
          for (let KK = pK.s; KK + pK.u <= wK.length; KK += pK.u) QK.i.cameraSet(wK, KK), this.topicOn && (this.tally.cameraSets++, this.outlier(rK(wK, KK)))
        }
      }
      counted(KK, wK) {
        if (0 === wK) return;
        if (QK.i.change(KK, wK), !this.topicOn) return;
        const iK = this.tally;
        KK === QK.c.droppedCopies ? iK.dropped += wK : KK === QK.c.stepsLost ? iK.lost += wK : iK.cameraSetsLost += wK
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let RK = null;

    function cK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return RK ??= new tK, RK.start(KK, wK), RK.record
    }

    function PK() {
      var KK;
      null === (KK = RK) || void 0 === KK || KK.endTake()
    }
    async function uK(KK) {
      var wK;
      null === (wK = RK) || void 0 === wK || wK.takeRecords();
      const {
        clientHintsRead: pK,
        debugDeviceLines: aK
      } = await iK.e(38).then((() => iK(14413)));
      await pK, QK.i.save({
        ...KK,
        device: aK()
      })
    }
  },
  39623: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = new Set(["chunkBorders"])
  },
  42909: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => pK
    });
    const pK = 3,
      aK = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39896: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      f: () => QK
    });
    var pK = iK(2083),
      aK = iK(3794);

    function AK(KK) {
      var wK;
      return {
        ...aK.d.store,
        yaw: aK.d.store.yaw + (null !== (wK = pK.d[KK].previewYaw) && void 0 !== wK ? wK : 0)
      }
    }

    function XK(KK, wK) {
      KK instanceof Promise ? KK.then(wK).catch((KK => {
        console.error("Couldn't open the preview", KK)
      })) : wK(KK)
    }
    class VK {
      constructor(KK) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, XK(KK, (KK => {
          this.closed ? KK.close() : (this.opened = KK, null !== this.size && KK.resize(this.size.width, this.size.height), null !== this.view && KK.show(this.view))
        }))
      }
      show(KK) {
        var wK;
        this.view = KK, null === (wK = this.opened) || void 0 === wK || wK.show(KK)
      }
      resize(KK, wK) {
        var iK;
        this.size = {
          width: KK,
          height: wK
        }, null === (iK = this.opened) || void 0 === iK || iK.resize(KK, wK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    class rK {
      constructor(KK) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(KK).then((KK => KK.ready)), XK(KK, (KK => {
          if (this.closed) KK.close();
          else {
            this.opened = KK, null !== this.size && KK.resize(...this.size);
            for (const [wK, iK] of this.cosmetics) KK.setCosmetic(wK, iK);
            null !== this.armour && KK.setArmour(this.armour), this.still && KK.setStill(!0), this.sceneShown && KK.showScene(!0), this.parked && KK.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.isReady()) && void 0 !== KK && KK
      }
      setCosmetic(KK, wK) {
        var iK;
        this.cosmetics.set(KK, wK), null === (iK = this.opened) || void 0 === iK || iK.setCosmetic(KK, wK)
      }
      setNametag(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setNametag(KK)
      }
      playEmote(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.playEmote(KK)
      }
      setArmour(KK) {
        var wK;
        this.armour = KK, null === (wK = this.opened) || void 0 === wK || wK.setArmour(KK)
      }
      showScene(KK) {
        var wK;
        this.sceneShown = KK, null === (wK = this.opened) || void 0 === wK || wK.showScene(KK)
      }
      setParked(KK) {
        var wK;
        this.parked = KK, null === (wK = this.opened) || void 0 === wK || wK.setParked(KK)
      }
      setStill(KK) {
        var wK;
        this.still = KK, null === (wK = this.opened) || void 0 === wK || wK.setStill(KK)
      }
      setOrbit(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setOrbit(KK)
      }
      resetCamera() {
        var KK;
        null === (KK = this.opened) || void 0 === KK || KK.resetCamera()
      }
      setZoom(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setZoom(KK)
      }
      async untilDrawn(KK) {
        var wK;
        await this.ready, await (null === (wK = this.opened) || void 0 === wK ? void 0 : wK.untilDrawn(KK))
      }
      async untilShown() {
        var KK, wK;
        await this.ready, await (null === (KK = this.opened) || void 0 === KK || null === (wK = KK.untilShown) || void 0 === wK ? void 0 : wK.call(KK))
      }
      lastShown() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.lastShown()) && void 0 !== KK ? KK : null
      }
      drawWaitState() {
        var KK, wK, iK;
        return null === this.opened ? {
          opened: "false"
        } : null !== (KK = null === (wK = (iK = this.opened).drawWaitState) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : {}
      }
      cantDraw() {
        var KK, wK, iK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK || null === (iK = wK.cantDraw) || void 0 === iK ? void 0 : iK.call(wK)) && void 0 !== KK && KK
      }
      resize() {
        for (var KK, wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        this.size = iK, null === (KK = this.opened) || void 0 === KK || KK.resize(...iK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    const QK = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(KK) {
        this.host = KK
      }
      setDefaultHost(KK) {
        this.makeDefault = KK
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
      openMob(KK) {
        return new VK(this.current().openMob(KK))
      }
      openPet(KK) {
        return new VK(this.current().openPet(KK))
      }
      openMobLineup(KK) {
        return new VK(this.current().openMobLineup(KK))
      }
      client() {
        return this.current().client
      }
      openCharacter(KK, wK) {
        return new rK(this.current().openCharacter(KK, wK))
      }
    }
  },
  44576: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      reportLowDroppedToClassic: () => sK,
      reportShaderPackCouldntRun: () => UK,
      reportShaderPackFailedInGame: () => vK,
      reportShaderPackSession: () => jK
    });
    var pK = iK(414),
      aK = iK(857),
      AK = iK(2011),
      XK = iK(2512),
      VK = iK(2018),
      rK = iK(42668),
      QK = iK(1193),
      WK = iK(42657);

    function UK(KK) {
      (0, XK.reportClientError)("matchmake_failed", KK, pK.m[pK.m.SHADER_PACK])
    }

    function vK() {
      UK("shaderPack:failedToCompile"), WK.shaderPackPage.loadActivePreset().then((async KK => {
        if (null !== KK && void 0 !== KK && KK.presetCopy) {
          const {
            turnOffFailedPreset: wK
          } = await iK.e(202).then((() => iK(11228)));
          await wK(KK.presetCopy)
        } else if (null !== KK && void 0 !== KK && KK.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: KK
          } = await Promise.resolve().then((() => iK(6471)));
          KK()
        }
      })).catch((KK => {
        console.error("Failed to turn off the shader pack preset", KK)
      }))
    }

    function sK() {
      UK("shaderPack:lowDroppedToClassic"), WK.shaderPackPage.loadActivePreset().then((async KK => {
        if (null !== KK && void 0 !== KK && KK.presetCopy) {
          const {
            turnOffFailedPreset: wK
          } = await iK.e(202).then((() => iK(11228)));
          await wK(KK.presetCopy)
        } else if (null !== KK && void 0 !== KK && KK.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: KK
          } = await Promise.resolve().then((() => iK(6471)));
          KK()
        }
      })).catch((KK => {
        console.error("Failed to turn off the Low WebGL2 dropped", KK)
      }))
    }
    async function jK(KK, wK) {
      var iK;
      const pK = null === (iK = await WK.shaderPackPage.preload()) || void 0 === iK ? void 0 : iK.listing,
        XK = (0, rK.b)();
      pK && null !== XK && await VK.e.reportShaderPackSession(KK, {
        packId: pK.packId,
        sourceHash: pK.sourceHash,
        game: (0, AK.g)(wK, aK.I, "other"),
        playSessionId: XK,
        visitSessionId: (0, QK.m)()
      })
    }
  },
  42725: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    let pK = [];

    function aK(KK) {
      pK.push(KK)
    }

    function AK() {
      for (let wK = 0; wK < pK.length; wK++) try {
        pK[wK]()
      } catch (KK) {
        console.error("Error in a game reset callback:", KK)
      }
      pK = []
    }
  },
  13996: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      g: () => XK,
      j: () => VK,
      m: () => AK
    });
    let pK = Promise.resolve(),
      aK = !1;

    function AK(KK) {
      pK = KK, aK = !1;
      const wK = () => {
        pK === KK && (aK = !1)
      };
      KK.then(wK, wK)
    }

    function XK() {
      return pK
    }

    function VK() {
      aK = !0
    }

    function rK() {
      return aK
    }
  },
  42679: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => XK,
      g: () => rK,
      j: () => QK
    });
    let pK = 0;
    const aK = new Set;

    function AK() {
      for (const KK of [...aK]) KK()
    }

    function XK(KK) {
      let wK = !0;
      pK++, 1 === pK && AK();
      const iK = () => {
        wK && (wK = !1, null === KK || void 0 === KK || KK.removeEventListener("abort", iK), pK--, 0 === pK && AK())
      };
      return null !== KK && void 0 !== KK && KK.aborted ? iK() : null === KK || void 0 === KK || KK.addEventListener("abort", iK, {
        once: !0
      }), iK
    }

    function VK(KK, wK) {
      const iK = XK(wK);
      return KK.then(iK, iK), KK
    }

    function rK() {
      return pK > 0
    }

    function QK(KK) {
      return aK.add(KK), () => {
        aK.delete(KK)
      }
    }
  },
  42674: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      e: () => AK
    });
    var pK = iK(42679);
    let aK = 0;

    function AK(KK) {
      aK++;
      const wK = (0, pK.e)(),
        iK = () => {
          wK(), aK--
        };
      return KK.then(iK, iK), KK
    }

    function XK() {
      return aK > 0
    }
  },
  42653: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => AK
    });
    const pK = 2;

    function aK(KK) {
      var wK;
      return !0 !== (null === KK || void 0 === KK ? void 0 : KK.saveData) && !/2g$/.test(null !== (wK = null === KK || void 0 === KK ? void 0 : KK.effectiveType) && void 0 !== wK ? wK : "")
    }

    function AK() {
      return aK(navigator.connection)
    }

    function XK(KK) {
      return function(KK, wK, iK) {
        return void 0 !== KK && aK(KK) && "cellular" !== KK.type && (iK || void 0 !== wK && wK > 0 && wK <= pK)
      }(navigator.connection, navigator.hardwareConcurrency, KK)
    }
  },
  11378: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      g: () => aK
    });
    let pK = null;

    function aK(KK) {
      pK = KK
    }

    function AK(KK) {
      return null !== pK && pK(KK)
    }
  },
  44584: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      d: () => WK
    });
    var pK = iK(866),
      aK = iK(2434),
      AK = iK(1517),
      XK = iK(13942);
    const VK = [250, 500, 1e3, 2e3, 1250],
      rK = 406;

    function QK(KK) {
      if ("object" !== typeof KK || null === KK) return !1;
      const {
        code: wK,
        message: iK
      } = KK, aK = pK.e.duplicateLobbyNameError;
      return (wK === aK.code || wK === rK) && (iK === aK.text || iK === aK.text + pK.p)
    }
    async function WK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aK.e;
      for (let aK = 0;; aK++) {
        let XK;
        (0, AK.t)(wK);
        try {
          return await KK()
        } catch (pK) {
          if (XK = VK[aK], void 0 === XK || !QK(pK)) throw pK
        }
        await iK(XK, wK)
      }
    }
    const UK = new Set([pK.e.duplicateLobbyNameError.code, pK.e.lobbyCantBeCreated.code, pK.e.roomDisposedEarlyError.code, pK.e.roomDisposedLateError.code, pK.e.serverRoomLimitReached.code]);

    function vK(KK) {
      if (QK(KK)) return !0;
      const wK = (0, XK.i)(KK);
      return "number" === typeof wK && UK.has(wK)
    }
  },
  44671: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(905),
      aK = iK(96);
    const AK = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function XK() {
      return "undefined" !== typeof window && (KK = (0, aK.isMobile)(), wK = (0, pK.c)(), KK && null !== wK && AK.has(wK));
      var KK, wK
    }
  },
  13938: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      f: () => rK
    });
    var pK = iK(146);

    function aK(KK) {
      if (!KK.startsWith("{")) return KK;
      let wK;
      try {
        wK = JSON.parse(KK)
      } catch {
        return KK
      }
      return function(KK) {
        if (null === (0, pK.nd)(KK)) return !1;
        const {
          params: wK
        } = KK;
        return void 0 === wK || "object" === typeof wK && null !== wK && Object.values(wK).every((KK => "string" === typeof KK))
      }(wK) ? wK : KK
    }
    var AK = iK(1496),
      XK = iK(1538);

    function VK(KK) {
      return (0, AK.z)(XK.g.get().getCurrentLanguageCode(), KK.translationKey, KK.params)
    }

    function rK(KK) {
      const wK = aK(KK);
      return "string" === typeof wK ? wK : VK(wK)
    }

    function QK(KK) {
      const wK = aK(KK);
      return "string" === typeof wK ? wK : VK({
        translationKey: "moderation:kicked",
        params: {
          reason: VK(wK)
        }
      })
    }
  },
  42662: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => NK,
      e: () => bK
    });
    var pK = iK(140),
      aK = iK(137),
      AK = iK(990),
      XK = iK(3928),
      VK = iK(432),
      rK = iK(4711),
      QK = iK(146),
      WK = iK(446),
      UK = iK(2578),
      vK = iK(1632),
      sK = iK(7681),
      jK = iK(96),
      tK = iK(775),
      RK = iK(2477),
      cK = iK(732),
      PK = iK(42668),
      uK = iK(36),
      YK = iK(1193),
      qK = iK(2206),
      gK = iK(996),
      IK = iK(42260),
      LK = iK(1787),
      HK = iK(7225),
      hK = iK(2291);

    function NK() {
      var KK, wK;
      return [...null !== (KK = navigator.languages) && void 0 !== KK ? KK : [null !== (wK = navigator.language) && void 0 !== wK ? wK : "none"], "En-Gb"]
    }

    function bK(KK, wK, iK, bK, CK) {
      const DK = (0, pK.l)(wK) ? (0, pK.w)(wK) : null,
        JK = KK.isLoggedIn() && void 0 !== (0, aK.b)(AK.r, tK.siteUsed) ? (0, gK.i)() : null,
        {
          review: MK
        } = (0, LK.b)(),
        OK = {
          cookies: (0, RK.getAllCookiesForGameNameWithVariation)(wK),
          isMobile: (0, jK.isMobile)(),
          isUsingCustomGameTexturePack: null !== DK && CK(DK),
          generalCookies: {
            joinDiscord: !!uK.f.getItem("DiscordPressed"),
            newGo: sK.e,
            ...(0, qK.c)(KK.getMetricsCookies()),
            trafficCode: bK,
            compliance: jK.compliance,
            [XK.e]: String(!(0, HK.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, jK.getBrowserName)(),
            version: (0, jK.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, jK.getPlatformType)(),
            deviceType: (0, cK.b)()
          },
          isLoggedIn: KK.isLoggedIn(),
          lobbyName: iK,
          languages: NK(),
          version: VK.b,
          siteUsed: tK.siteUsed,
          subsiteUsed: tK.subsiteUsed,
          playSessionId: (0, PK.g)(wK),
          visitSessionId: (0, YK.m)(),
          clientReason: UK.p.reason,
          budgetBasis: (0, IK.f)(),
          utcOffsetMinutes: (0, rK.j)(),
          inputClass: (0, hK.b)(),
          ...null !== vK.n && {
            diagClaim: vK.n.claimId
          },
          ...null !== JK && {
            webGpuLoss: JK
          },
          ...null !== MK && {
            review: MK
          }
        };
      return null !== DK && (0, QK.kc)(DK) ? (OK.lobbyName = (0, pK.h)(DK, (0, pK.v)(wK), iK), {
        roomName: `classic_${WK.h}`,
        joinOptions: OK
      }) : {
        roomName: wK,
        joinOptions: OK
      }
    }
  },
  13849: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      f: () => aK
    });
    let pK = null;

    function aK() {
      pK = performance.now()
    }

    function AK() {
      return pK
    }
  },
  39707: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => AK,
      l: () => XK
    });
    var pK = iK(39586);
    let aK = null;

    function AK(KK) {
      aK = null === KK ? null : {
        ...KK
      }
    }

    function XK(KK) {
      return null === aK ? KK : {
        horizontal: Math.min(KK.horizontal, aK.horizontal),
        vertical: Math.min(KK.vertical, aK.vertical)
      }
    }

    function VK(KK) {
      const [wK, iK] = (0, pK.b)(KK);
      return null === aK ? [wK, iK] : [Math.max(KK[0], Math.min(wK, aK.horizontal)), Math.max(KK[1], Math.min(iK, aK.vertical))]
    }
  },
  8627: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => XK,
      E: () => VK,
      H: () => HK,
      d: () => LK,
      f: () => YK,
      g: () => DK,
      h: () => CK,
      k: () => cK,
      n: () => gK,
      o: () => uK,
      p: () => qK,
      r: () => hK,
      u: () => NK,
      v: () => bK,
      z: () => PK
    });
    var pK = iK(8630);
    const aK = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let AK = aK;

    function XK(KK) {
      AK = null !== KK && void 0 !== KK ? KK : aK
    }

    function VK() {
      return AK
    }
    const rK = new Set,
      QK = new Set;
    let WK = -1;
    const UK = new Set,
      vK = new Set;
    let sK = 0,
      jK = 0;
    const tK = new Set,
      RK = new Set;

    function cK(KK) {
      return rK.add(KK), () => {
        rK.delete(KK)
      }
    }

    function PK(KK, wK) {
      for (const pK of rK) try {
        pK(KK)
      } catch (iK) {
        wK(iK)
      }
    }

    function uK(KK) {
      return QK.add(KK), () => {
        QK.delete(KK)
      }
    }

    function YK(KK, wK) {
      const iK = WK < 0 ? 0 : KK - WK;
      WK = KK;
      for (const aK of QK) try {
        aK(iK)
      } catch (pK) {
        wK(pK)
      }
    }

    function qK(KK) {
      return UK.add(KK), () => {
        UK.delete(KK)
      }
    }

    function gK(KK) {
      return vK.add(KK), () => {
        vK.delete(KK)
      }
    }
    let IK = 0;

    function LK(KK) {
      IK += KK
    }

    function HK() {
      const KK = IK;
      return IK = 0, KK
    }

    function hK(KK) {
      return tK.add(KK), () => {
        tK.delete(KK)
      }
    }

    function NK(KK) {
      return RK.add(KK), () => {
        RK.delete(KK)
      }
    }

    function bK() {
      sK = 0, jK = 0, WK = -1
    }

    function CK(KK, wK) {
      if ("paced" === KK) return jK += wK, null;
      if ("drawn" !== KK && "skipped" !== KK) return null;
      const iK = wK + jK;
      return jK = 0, iK
    }

    function DK(KK, wK, iK, aK) {
      const AK = (0, pK.h)(wK),
        XK = KK > 0 ? performance.now() : 0;
      for (let pK = 0; pK < KK; pK++)
        for (const KK of tK) try {
          KK()
        } catch (VK) {
          aK(VK)
        }
      if (KK > 0 && LK(performance.now() - XK), null !== iK) {
        for (const KK of UK) try {
          KK(iK)
        } catch (VK) {
          aK(VK)
        }
        sK += iK
      }
      if ("drawn" === wK) {
        const KK = sK;
        sK = 0;
        for (const wK of vK) try {
          wK(KK)
        } catch (VK) {
          aK(VK)
        }
      }
      for (const pK of RK) try {
        pK(KK, AK)
      } catch (VK) {
        aK(VK)
      }
    }
  },
  42931: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      g: () => AK
    });
    var pK = iK(42220);
    let aK = null;

    function AK(KK) {
      aK = KK
    }

    function XK() {
      const KK = aK;
      if (void 0 === (null === KK || void 0 === KK ? void 0 : KK.jT)) return null;
      if ((0, pK.d)(KK)) return !1;
      try {
        return KK.jT()
      } catch (wK) {
        return (0, pK.h)(KK, wK), !1
      }
    }
  },
  8660: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => AK,
      j: () => XK,
      l: () => pK,
      p: () => VK
    });
    const pK = {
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
      aK = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      AK = {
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
      XK = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      VK = [16]
  },
  44488: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => AK,
      g: () => aK
    });
    let pK = null;

    function aK(KK) {
      pK = KK
    }

    function AK(KK) {
      pK === KK && (pK = null)
    }

    function XK() {
      var KK;
      null === (KK = pK) || void 0 === KK || KK()
    }
  },
  44305: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(4964),
      aK = iK(4969);

    function AK() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function XK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AK;
      (0, aK.u)(pK.i.PointerLock, pK.m.Releasing, 0, 0, 0), KK()
    }
  },
  42807: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => sK,
      g: () => vK,
      h: () => tK,
      j: () => YK,
      m: () => UK
    });
    var pK = iK(26),
      aK = iK(4964),
      AK = iK(4969),
      XK = iK(4972),
      VK = iK(5157),
      rK = iK(29);
    let QK = !1;
    const WK = [0, 0];

    function UK(KK, wK) {
      if (QK = 0 !== KK || 0 !== wK, (0, XK.c)() && QK) return !1;
      const iK = (0, AK.u)(aK.i.Joystick, 0, KK, wK, 0);
      return iK && (WK[0] = KK, WK[1] = wK), iK
    }

    function vK() {
      return QK
    }
    const sK = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function jK(KK) {
      return KK.classList.contains("TouchKeyHit") && RK() ? null : KK.firstElementChild
    }

    function tK(KK) {
      return KK.classList.contains("TouchKeyHit") && !KK.classList.contains("CanvasZone") ? {
        whole: !RK(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: cK(jK(KK))
      }
    }

    function RK() {
      return document.documentElement.classList.contains(VK.r)
    }

    function cK(KK) {
      return !(KK instanceof HTMLElement) || KK.offsetWidth <= 0 || KK.offsetHeight <= 0 ? null : {
        width: KK.offsetWidth,
        height: KK.offsetHeight
      }
    }

    function PK(KK, wK) {
      const iK = KK => Math.min(65535, Math.round(4 * KK));
      return (iK(KK) | iK(wK) << 16) >>> 0
    }

    function uK(KK) {
      return {
        x: KK.left + KK.width / 2,
        y: KK.top + KK.height / 2,
        radius: Math.min(KK.width, KK.height) / 2
      }
    }
    const YK = new class {
      constructor(KK) {
        this.write = KK, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        wK ? this.elements.set(KK, {
          element: wK,
          hidden: iK
        }) : this.elements.delete(KK), this.measureOne(KK)
      }
      measure() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = KK.left, this.canvasTop = KK.top;
        for (const wK of this.elements.keys()) this.measureOne(wK)
      }
      hitZone(KK, wK) {
        let iK = null,
          pK = 1;
        for (const aK of this.elements.keys()) {
          const AK = this.shown(aK);
          if (!AK) continue;
          const {
            rect: XK,
            element: VK
          } = AK, rK = uK(XK), QK = Math.max(0, XK.width / 2 - rK.radius), WK = Math.max(0, XK.height / 2 - rK.radius), UK = Math.max(0, Math.abs(KK - rK.x) - QK), vK = Math.max(0, Math.abs(wK - rK.y) - WK), sK = VK.firstElementChild;
          let tK = Math.hypot(UK, vK) / rK.radius;
          const RK = cK(jK(VK));
          RK && (tK = Math.min(tK, Math.max(2 * Math.abs(KK - rK.x) / RK.width, 2 * Math.abs(wK - rK.y) / RK.height))), tK < pK && (iK = {
            code: aK,
            element: VK,
            key: sK,
            ...rK
          }, pK = tK)
        }
        return iK
      }
      measureOne(KK) {
        const wK = this.shown(KK);
        if (!wK) return void this.write(aK.i.TouchZone, KK, 0, 0, 0);
        const {
          rect: iK,
          element: pK
        } = wK, AK = uK(iK);
        this.write(aK.i.TouchZone, KK, AK.x - this.canvasLeft, AK.y - this.canvasTop, PK(iK.width, iK.height));
        const XK = cK(jK(pK));
        this.write(aK.i.TouchZone, 256 | KK, 0, 0, XK ? PK(XK.width, XK.height) : 0)
      }
      shown(KK) {
        const wK = this.elements.get(KK),
          iK = pK.e.get("worldPanelHud");
        if (!wK || wK.hidden || "none" === iK) return null;
        const aK = wK.element.getBoundingClientRect();
        return aK.width <= 0 || aK.height <= 0 ? null : {
          rect: aK,
          element: wK.element
        }
      }
    }(AK.u);
    (0, rK.o)(VK.g, (() => {
      YK.measure()
    }))
  },
  8414: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => XK,
      g: () => QK
    });
    var pK = iK(4964),
      aK = iK(4969);
    const AK = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function XK(KK) {
      return KK instanceof HTMLElement && (!!(KK.isContentEditable || KK instanceof HTMLTextAreaElement || KK instanceof HTMLSelectElement) || KK instanceof HTMLInputElement && !AK.has(KK.type))
    }

    function VK(KK) {
      let wK = null;
      const iK = iK => {
          const aK = XK(iK);
          aK !== wK && (wK = aK, KK(pK.i.UiCapture, pK.u.Keyboard, 0, 0, aK ? pK.u.Keyboard : 0))
        },
        aK = KK => {
          iK(KK.target)
        },
        AK = KK => {
          iK(KK.relatedTarget)
        },
        VK = () => {
          iK(document.activeElement)
        },
        rK = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aK, rK), document.addEventListener("focusout", AK, rK), document.addEventListener("keydown", VK, rK), iK(document.activeElement), () => {
        document.removeEventListener("focusin", aK, rK), document.removeEventListener("focusout", AK, rK), document.removeEventListener("keydown", VK, rK)
      }
    }
    const rK = new Map;

    function QK(KK, wK) {
      var iK;
      let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rK.set(pK, (null !== (iK = rK.get(pK)) && void 0 !== iK ? iK : 0) & ~KK | wK & KK);
      let AK = 0;
      for (const aK of rK.values()) AK |= aK;
      return (0, aK.B)(KK, AK & KK)
    }
  },
  44595: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => cK,
      f: () => PK
    });
    var pK = iK(44601),
      aK = iK(2423),
      AK = iK(866),
      XK = iK(2380),
      VK = iK(2576),
      rK = iK(1505),
      QK = iK(775),
      WK = iK(1403);
    async function UK(KK, wK) {
      const {
        "3PSIDMCPP": iK
      } = await (0, WK.postJsonWithMetricsCookiesAndJsonResponse)(`${rK.clientSideServerUrls.indexUrl}/index/app-attestation`, wK, {
        retries: 0
      }, KK.getMetricsCookies());
      KK.setAppAttestedAuthJwt(iK)
    }
    async function vK(KK) {
      if ("mobileAndroid" === QK.siteUsed && await async function(KK) {
          try {
            return await UK(KK, {
              trafficCode: await KK.getTrafficCode()
            }), !0
          } catch (wK) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", wK), !1
          }
        }(KK)) return !0;
      try {
        const {
          token: wK
        } = await (0, VK.c)();
        return await UK(KK, {
          appCheckToken: wK
        }), !0
      } catch (wK) {
        return wK instanceof aK.c && "failed" === wK.code ? (console.warn("The app couldn't get an App Check token:", wK), KK.markAppAttestationTried()) : console.error("Failed to attest the app:", wK), !1
      }
    }
    async function sK(KK, wK) {
      return function(KK) {
        return "object" === typeof KK && null !== KK && KK.code === AK.e.VpnIp.code
      }(wK) && function(KK) {
        return XK.appBridge.supports("appCheck") && KK.isLoggedIn() && !KK.hasTriedAppAttestation()
      }(KK) && await vK(KK)
    }
    var jK = iK(42662),
      tK = iK(42197),
      RK = iK(42395);
    const cK = pK.c.timeForPlayerToConnect - 1e4;
    async function PK(KK, wK, iK, pK) {
      let aK;
      try {
        aK = await KK.getTrafficCode()
      } catch (WK) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", WK), new RK.E(WK)
      }
      const {
        gameNameWithVariation: AK,
        lobbyName: XK
      } = wK, VK = () => {
        const wK = (0, jK.e)(KK, AK, XK, aK, (KK => {
          var wK;
          return null !== (wK = null === iK || void 0 === iK ? void 0 : iK.isUsingCustomGameTexturePack(KK)) && void 0 !== wK && wK
        }));
        wK.joinOptions.wasmClient = !0;
        const VK = (0, tK.E)();
        return null !== VK && (wK.joinOptions.renderBackend = VK), wK.joinOptions.joinAdHold = pK, wK
      }, {
        roomName: rK,
        joinOptions: QK
      } = VK();
      return {
        endpoint: wK.endpoint,
        roomName: rK,
        joinOptions: QK,
        session: {
          gameNameWithVariation: AK,
          lobbyName: XK,
          playerDbId: KK.whamm
        },
        optionsAfterRefusal: async wK => await sK(KK, wK) ? VK().joinOptions : null
      }
    }
  },
  44787: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => jK,
      f: () => vK,
      g: () => UK,
      h: () => sK
    });
    var pK = iK(6614),
      aK = iK(39707),
      AK = iK(6591),
      XK = iK(44665),
      VK = iK(42444);
    let rK = null,
      QK = null,
      WK = null;

    function UK(KK) {
      rK = KK, QK = null
    }

    function vK() {
      var KK, wK;
      return null !== (KK = null === (wK = rK) || void 0 === wK ? void 0 : wK.footprint()) && void 0 !== KK ? KK : null
    }

    function sK() {
      var KK;
      rK = null, QK = null, null === (KK = WK) || void 0 === KK || KK.sessionStopped()
    }

    function jK() {
      return WK ??= new VK.d((0, AK.n)(), {
        gc: () => {
          const KK = (0, pK.b)();
          return null === KK ? null : {
            full30s: KK.fullGcs30s(),
            high: null !== KK.highEpisode()
          }
        },
        resetBaseline: () => {
          QK = null
        },
        markBaseline: () => {
          QK ??= vK()
        },
        headroomBytes: () => {
          const KK = vK();
          return null === KK || null === QK ? null : QK + (0, AK.k)() - KK
        },
        sheds: () => {
          var KK, wK;
          return null !== (KK = null === (wK = rK) || void 0 === wK ? void 0 : wK.sheds()) && void 0 !== KK ? KK : 0
        },
        reachable: aK.l
      }, {
        now: () => performance.now(),
        after: (KK, wK) => {
          const iK = setTimeout(wK, KK);
          return () => {
            clearTimeout(iK)
          }
        }
      }, (() => {
        const KK = (0, XK.h)();
        null !== KK && (0, XK.m)(KK)
      }), (KK => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${KK}`)
      })), WK
    }
  },
  8895: (KK, wK, iK) => {
    function pK(KK, wK) {
      return XK(KK, wK)
    }

    function aK(KK, wK) {
      return XK(AK(KK), AK(wK))
    }

    function AK(KK) {
      var wK, iK, pK, aK, AK;
      return {
        textureOverrides: null !== (wK = KK.textureOverrides) && void 0 !== wK ? wK : {},
        modelOverrides: null !== (iK = KK.modelOverrides) && void 0 !== iK ? iK : {},
        skyBoxes: null !== (pK = KK.skyBoxes) && void 0 !== pK ? pK : {},
        customCss: null !== (aK = KK.customCss) && void 0 !== aK ? aK : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (AK = KK.animations) && void 0 !== AK ? AK : {}
      }
    }

    function XK(KK, wK) {
      if (KK === wK) return !0;
      if ("object" !== typeof KK || "object" !== typeof wK || null === KK || null === wK || Array.isArray(KK) !== Array.isArray(wK)) return !1;
      const iK = KK,
        pK = wK,
        aK = Object.keys(iK);
      return aK.length === Object.keys(pK).length && aK.every((KK => Object.prototype.hasOwnProperty.call(pK, KK) && XK(iK[KK], pK[KK])))
    }
    iK.d(wK, {
      b: () => aK,
      d: () => pK
    })
  },
  44660: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => gK,
      i: () => HK,
      k: () => IK,
      n: () => PK,
      q: () => cK
    });
    var pK = iK(10422),
      aK = iK(1616),
      AK = iK(2434),
      XK = iK(1517),
      VK = iK(44584),
      rK = iK(10413),
      QK = iK(42407),
      WK = iK(42395),
      UK = iK(755);
    const vK = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      sK = 3,
      jK = [500, 1500];

    function tK(KK) {
      const wK = new URL(KK);
      return {
        secure: "https:" === wK.protocol || "wss:" === wK.protocol,
        host: wK.host,
        pathname: wK.pathname.replace(/\/+$/, ""),
        search: wK.searchParams.toString()
      }
    }

    function RK(KK, wK, iK) {
      const {
        secure: pK,
        host: aK,
        pathname: AK,
        search: XK
      } = tK(KK);
      return `${pK?"https":"http"}://${aK}${AK}/matchmake/${wK}/${encodeURIComponent(iK)}${XK?`?${XK}`:""}`
    }

    function cK(KK, wK) {
      var iK;
      const pK = null !== (iK = wK.protocol) && void 0 !== iK ? iK : "ws";
      if ("ws" !== pK) throw new Error(`seat reservation asks for the ${pK} transport`);
      const {
        secure: aK,
        host: AK,
        pathname: XK,
        search: VK
      } = tK(KK), rK = new URLSearchParams(VK);
      rK.append("sessionId", wK.sessionId), wK.reconnectionToken && rK.append("reconnectionToken", wK.reconnectionToken);
      return `${aK?"wss":"ws"}://${wK.room.publicAddress||`${AK}${XK}`}/${wK.room.processId}/${wK.room.roomId}?${rK.toString()}`
    }
    async function PK(KK, wK, iK) {
      var QK;
      let vK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const tK = null !== (QK = vK.sleep) && void 0 !== QK ? QK : AK.e,
        cK = new XK.e(vK.signal),
        PK = new rK.b((() => {
          (0, XK.l)(cK.controller, new rK.c("seat"))
        })),
        {
          signal: gK
        } = cK;
      try {
        const AK = await (0, VK.d)((() => async function(KK, wK, iK, AK) {
          var VK;
          const {
            signal: rK,
            sleep: QK
          } = AK, vK = RK(KK, "joinOrCreate", wK), tK = JSON.stringify(iK), {
            credentials: cK,
            path: PK
          } = function(KK) {
            return (0, pK.m)(new URL(KK).hostname) ? "no_cookies" === UK.c.seat_no_cookies_v1 ? {
              credentials: "omit",
              path: "direct_no_cookies"
            } : {
              credentials: "include",
              path: "direct"
            } : {
              credentials: "include",
              path: "other"
            }
          }(KK);
          let gK = null;
          for (let pK = 0; pK < sK; pK++) {
            var IK;
            if (pK > 0) await QK(null !== (IK = jK[pK - 1]) && void 0 !== IK ? IK : 1500, rK);
            let KK;
            (0, XK.t)(rK), (0, aK._)("wasm_seat_asked", performance.now(), PK);
            try {
              KK = await YK(vK, tK, cK, AK)
            } catch (LK) {
              (0, XK.t)(rK), gK = uK(LK);
              continue
            }
            const {
              response: wK,
              answer: iK,
              refusal: VK,
              lost: UK
            } = KK;
            if (null === UK) {
              if (null !== VK) throw qK(VK, iK);
              if (wK.ok && null !== iK && hK(iK)) return (0, aK._)("wasm_seat_answered", performance.now(), PK), iK;
              gK = new WK.B(`seat request answered HTTP ${wK.status}${null===iK?" without JSON":" without a seat"}`, !1, void 0, wK.status)
            } else gK = uK(UK.error)
          }
          throw null !== (VK = gK) && void 0 !== VK ? VK : new WK.B("seat request made no attempt", !1)
        }(KK, wK, iK, {
          ...vK,
          signal: gK,
          sleep: tK
        })), gK, tK);
        return PK.answered(), AK
      } finally {
        PK.stop(), cK.unfollow()
      }
    }

    function uK(KK) {
      return new WK.B(KK instanceof Error ? KK.message : String(KK), !0, KK)
    }
    async function YK(KK, wK, iK, pK) {
      var aK;
      const {
        signal: AK
      } = pK, VK = null !== (aK = pK.fetch) && void 0 !== aK ? aK : fetch, rK = await VK(KK, {
        method: "POST",
        headers: {
          ...vK,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: wK,
        credentials: iK,
        signal: AK
      }), {
        answer: QK,
        lost: WK
      } = await async function(KK) {
        try {
          const wK = await KK.json();
          return {
            answer: "object" === typeof wK && null !== wK ? wK : null,
            lost: null
          }
        } catch (wK) {
          return {
            answer: null,
            lost: wK instanceof SyntaxError ? null : {
              error: wK
            }
          }
        }
      }(rK), UK = null !== QK && "string" === typeof QK.error ? QK.error : null;
      var sK;
      null !== UK && (null === (sK = pK.onRefusal) || void 0 === sK || sK.call(pK));
      return (0, XK.t)(AK), {
        response: rK,
        answer: QK,
        refusal: UK,
        lost: WK
      }
    }

    function qK(KK, wK) {
      return new WK.r(KK, "number" === typeof(null === wK || void 0 === wK ? void 0 : wK.code) ? wK.code : 0, (0, QK.n)(KK).text)
    }
    class gK extends Error {
      constructor(KK, wK, iK) {
        super(KK), this.code = wK, this.fromMatchmaker = iK, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function IK(KK, wK, iK) {
      let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: AK,
        answer: XK,
        refusal: VK,
        lost: rK
      } = await YK(RK(KK, "reconnect", wK), JSON.stringify({
        reconnectionToken: iK
      }), !0 === aK.sharesQuestionConnection && (0, pK.m)(tK(KK).host) ? "omit" : "include", aK);
      if (null !== rK) throw rK.error;
      if (!AK.ok) {
        const KK = null !== XK && "number" === typeof XK.code && 0 !== XK.code ? XK.code : null;
        throw new gK(`the seat's reconnect was refused: ${null!==VK&&void 0!==VK?VK:`HTTP ${AK.status}`}`, null !== KK && void 0 !== KK ? KK : AK.status, null !== KK)
      }
      if (null !== VK) throw qK(VK, XK);
      if (null === XK || !hK(XK)) throw new Error("the seat's reconnect answered " + (null === XK ? "without JSON" : "without a seat"));
      return {
        ...XK,
        reconnectionToken: iK
      }
    }
    const LK = 10;

    function HK(KK) {
      if (KK.byteLength < 2 || KK[0] !== LK) return null;
      const wK = 2 + KK[1];
      return wK > KK.byteLength ? null : (new TextDecoder).decode(KK.subarray(2, wK))
    }

    function hK(KK) {
      const wK = KK.room;
      return "string" === typeof KK.sessionId && "object" === typeof wK && null !== wK && "string" === typeof wK.roomId && "string" === typeof wK.processId && "string" === typeof wK.name
    }
  },
  8888: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => VK
    });
    var pK = iK(3196),
      aK = iK(8895);
    let AK = null;

    function XK(KK) {
      AK = {
        pack: KK.metaData.id === pK.d ? null : KK
      }
    }

    function VK(KK) {
      return !(null === AK || !(0, aK.d)(AK.pack, KK)) && (AK = null, !0)
    }
  },
  42080: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44799: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => pK
    });
    const pK = "bloxd-wasm-joined",
      aK = "bloxd-wasm-first-view"
  },
  44565: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      followPageUiPack: () => hR,
      loadGameAheadOfCode: () => ls,
      packForGame: () => HR,
      playWasmGame: () => ZR,
      prefetchWasmPreviews: () => Zs,
      setGamePackConfirm: () => Qt,
      startWasmPlay: () => JR,
      startWasmPreviews: () => Fs
    });
    var pK = iK(866),
      aK = iK(1536),
      AK = iK(414),
      XK = iK(44573),
      VK = iK(2742),
      rK = iK(29),
      QK = iK(7666),
      WK = iK(8056),
      UK = iK(1777),
      vK = iK(2440),
      sK = iK(1787),
      jK = iK(11045),
      tK = iK(1616),
      RK = iK(13996),
      cK = iK(857),
      PK = iK(1625),
      uK = iK(7532),
      YK = iK(2616),
      qK = iK(6408);
    let gK = null,
      IK = null,
      LK = null,
      HK = !1,
      hK = "previews",
      NK = null,
      bK = !1,
      CK = 0,
      DK = null,
      JK = 0;

    function MK(KK) {
      hK = KK
    }

    function OK(KK) {
      var wK;
      const iK = KK instanceof Error ? KK.name : null;
      return null !== (wK = cK.h.find((KK => KK === iK))) && void 0 !== wK ? wK : "other"
    }

    function dK() {
      gK ??= performance.now()
    }

    function fK() {
      eK(null === NK || "ok" === NK ? "stopped" : NK)
    }

    function eK(KK) {
      var wK;
      const iK = DK;
      if (null === iK) return;
      DK = null;
      const pK = performance.now();
      (0, PK.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (wK = IK) && void 0 !== wK ? wK : iK) - iK)),
        bootMs: Math.round(pK - iK),
        recycles: CK
      }, {
        outcome: KK,
        deviceMemory: (0, uK.k)()
      })
    }

    function oK(KK) {
      IK ??= performance.now(), NK = KK, JK > 0 && FK()
    }

    function FK() {
      null !== IK && null !== NK && (0, tK._)("wasm_loaded", IK, `${NK}:${(0,uK.k)()}`)
    }
    const ZK = {
      ready: () => {
        YK.c.markAdmissionAwaited()
      },
      adEnded: () => {
        YK.c.markJoinAdEnded()
      },
      admitted: () => {
        YK.c.markAdmitted()
      }
    };
    var xK = iK(44576),
      yK = iK(438),
      zK = iK(775),
      SK = iK(36);
    var mK = iK(42668),
      TK = iK(2018),
      GK = iK(44584),
      EK = iK(13942),
      kK = iK(10413),
      lK = iK(43284),
      nK = iK(44587),
      BK = iK(42407),
      Kw = iK(42387),
      ww = iK(7937),
      iw = iK(42395),
      pw = iK(42398),
      aw = iK(44595),
      Aw = iK(1545),
      Xw = iK(102),
      Vw = iK(7681),
      rw = iK(4178),
      Qw = iK(1453);
    const Ww = {
      yX: () => (0, Aw.f)(),
      inbuiltOverwritten: () => Vw.h,
      inbuiltHidden: () => Vw.f,
      reflectApplyHit: () => Qw.b,
      definerHit: () => Xw.currentUrl.c,
      emitReplaced: () => (0, rK.b)(),
      confirmMesh: () => (0, rw.e)(),
      decodeReplaced: () => (0, rw.c)(),
      confirmMeshHitStack: () => (0, rw.f)()
    };
    var Uw = iK(42416),
      vw = iK(44604);
    var sw = iK(26),
      jw = iK(2745),
      tw = iK(2722),
      Rw = iK(2803),
      Pw = iK(1496),
      uw = iK(1538),
      Yw = iK(42168);

    function qw() {
      return uw.g.get().getCurrentLanguageCode()
    }

    function gw(KK) {
      const wK = () => {
        KK({
          translate: (KK, wK) => (0, Pw.x)(qw(), KK, wK),
          keyBindingText: KK => {
            const wK = (0, tw.v)(KK, sw.e.get("isTouchScreen"));
            return null !== wK ? (0, Pw.z)(qw(), wK.translationKey, wK.params) : (0, tw.n)((0, tw.r)(KK))
          },
          socialBadge: Rw.g,
          hiddenNames: jw.b.shown,
          loadsFontRest: (0, Yw.e)(qw())
        })
      };
      let iK = !1;
      const pK = () => {
        const KK = qw();
        (0, Pw.l)(KK).then((() => {
          iK || KK !== qw() || wK()
        }))
      };
      let aK = (0, Rw.h)();
      wK(), pK();
      const AK = [(0, uw.k)((() => {
        wK(), pK()
      })), (0, rK.o)("customBindingsChanged", wK), (0, rK.o)("appManagerUpdated|isTouchScreen", wK), (0, Rw.b)((() => {
        const KK = (0, Rw.h)();
        KK !== aK && (aK = KK, wK())
      })), jw.b.subscribe(wK)];
      return () => {
        iK = !0;
        for (const KK of AK) KK()
      }
    }
    var Iw = iK(1591),
      Lw = iK(1500),
      Hw = iK(44305),
      hw = iK(42469);
    const Nw = {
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
      wasmScreens: Lw.wasmScreens
    };
    let bw = null;

    function Cw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === bw ? function(KK) {
        var wK, iK;
        let pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [aK, AK] = KK.split(":"), XK = null !== (wK = null === (iK = Nw[aK]) || void 0 === iK ? void 0 : iK[AK]) && void 0 !== wK ? wK : KK;
        return XK.replace(/\{\{(\w+)\}\}/g, ((KK, wK) => {
          var iK;
          return null !== (iK = pK[wK]) && void 0 !== iK ? iK : KK
        }))
      }(KK, wK) : bw(KK, wK)
    }
    const Dw = {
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
      Jw = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let Mw = 0;

    function Ow(KK, wK, iK) {
      const pK = document.createElement(KK);
      return pK.className = wK, iK.append(pK), pK
    }

    function dw(KK, wK) {
      (0, Hw.c)(), Mw++;
      const iK = `failureScreen-${Mw}`,
        pK = document.createElement("div");
      pK.className = "GenericPopup", pK.style.cssText = "position:relative;z-index:100", pK.setAttribute("role", "alertdialog"), pK.setAttribute("aria-modal", "true"), pK.setAttribute("aria-labelledby", `${iK}-title`), pK.setAttribute("aria-describedby", `${iK}-help`);
      const aK = Ow("div", "MiddleScreenPopupBackground ShowBackground", pK),
        AK = Ow("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", aK);
      AK.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const XK = Ow("div", "PromptGenericPopup PromptGenericPopupMessageOnly", AK),
        VK = Ow("h2", "PopupHeader SmallTextBold", XK);
      VK.id = `${iK}-title`, VK.textContent = Cw(KK.title);
      const rK = Ow("p", "PromptGenericPopupSubtitle SmallTextLight", XK);
      rK.id = `${iK}-help`;
      const QK = void 0 === KK.note ? "" : `\n${Cw(KK.note)}`;
      if (rK.textContent = Cw(KK.help, KK.helpValues) + QK, rK.style.cssText = "margin:0;white-space:pre-line", KK.discordLink) {
        const KK = Ow("a", "PromptGenericPopupSubtitle SmallTextLight", XK);
        KK.href = hw.e, KK.target = "_blank", KK.rel = "noreferrer", KK.setAttribute("data-pad-mouse-only", "true"), KK.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", KK.textContent = Cw("wasmScreens:reportOnDiscord")
      }
      const WK = Ow("div", "PromptGenericPopupBody", XK);
      document.body.append(pK);
      const UK = "fixed" === getComputedStyle(aK).position;
      UK || (aK.style.cssText = Dw.background, AK.style.cssText += `;${Dw.panel}`, XK.style.cssText = Dw.content, VK.style.cssText = Dw.title, rK.style.cssText += `;${Dw.help}`, WK.style.cssText = Dw.buttons);
      const vK = (0, Iw.i)({
          id: iK,
          kind: "popup",
          getRoot: () => aK,
          close: null,
          memoryKey: null
        }),
        sK = () => {
          const KK = rK.scrollTop < rK.scrollHeight - rK.clientHeight - 4;
          rK.style.setProperty("-webkit-mask-image", KK ? Jw : ""), rK.style.setProperty("mask-image", KK ? Jw : "")
        };
      rK.addEventListener("scroll", sK, {
        passive: !0
      }), window.addEventListener("resize", sK);
      const jK = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(sK);
      return null === jK || void 0 === jK || jK.observe(rK), new Promise((iK => {
        const aK = KK => {
            window.removeEventListener("resize", sK), null === jK || void 0 === jK || jK.disconnect(), null === wK || void 0 === wK || wK.removeEventListener("abort", AK), vK(), pK.remove(), iK(KK)
          },
          AK = () => {
            aK(!1)
          };
        null === wK || void 0 === wK || wK.addEventListener("abort", AK, {
          once: !0
        });
        const XK = (KK, wK) => {
          const iK = Ow("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${wK?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, WK);
          iK.type = "button", iK.setAttribute(wK ? "data-pad-default-focus" : "data-pad-destructive", "true"), UK || (iK.style.cssText = `${Dw.button};${wK?Dw.confirm:Dw.cancel}`), Ow("div", "ButtonClip", iK), Ow("div", "ButtonBody", iK).textContent = Cw(KK), iK.addEventListener("click", (() => {
            aK(wK)
          }))
        };
        null !== KK.cancel && XK(KK.cancel, !1), XK(KK.confirm, !0), sK()
      }))
    }
    var fw = iK(13938),
      ew = iK(432),
      ow = iK(140),
      Fw = iK(2773),
      Zw = iK(4146),
      xw = iK(44559),
      yw = iK(4155);
    const zw = ["none", "idle", "now"];

    function Sw() {
      const KK = () => (0, Zw.w)();
      return {
        memoryBytes: () => (0, Zw.r)().buffer.byteLength,
        reserveUpFront: wK => KK().Zv(wK),
        reserveAhead: wK => KK().Fv(wK),
        setCeiling: wK => {
          KK().xv(wK)
        },
        lowWater: () => zw[KK().ov()] ?? "none",
        stats: () => function(KK) {
          const wK = new Uint32Array((0, Zw.r)().buffer, KK, 17),
            iK = KK => wK[KK] ?? 0,
            pK = KK => ({
              upFront: iK(KK),
              ahead: iK(KK + 1),
              onDemandInFrame: iK(KK + 2),
              onDemand: iK(KK + 3)
            });
          return {
            memoryBytes: iK(0),
            initialBytes: iK(1),
            liveBytes: iK(2),
            peakLiveBytes: iK(3),
            headroomBytes: iK(4),
            unusedBytes: iK(5),
            ceilingBytes: iK(6),
            reservesRefused: iK(7),
            grows: pK(8),
            grownBytes: pK(12),
            allocationsRefused: iK(16)
          }
        }(KK().yv()),
        takeBallast: () => KK().zv(),
        takePressure: () => KK().Sv()
      }
    }
    var mw = iK(8333),
      Tw = iK(6646);
    var Gw = iK(44505),
      Ew = iK(1632),
      kw = iK(2578),
      lw = iK(6435),
      nw = iK(2765),
      Bw = iK(42725),
      Ki = iK(42674),
      wi = iK(42679),
      ii = iK(6916),
      ai = iK(44613),
      Ai = iK(5564),
      Xi = iK(1505),
      Vi = iK(1517),
      ri = iK(2434),
      Qi = iK(7540),
      Wi = iK(7645),
      Ui = iK(7100),
      vi = iK(56),
      si = iK(977),
      ji = iK(2586),
      ti = iK(970),
      Ri = iK(13849),
      ci = iK(956),
      Pi = iK(44618),
      ui = iK(8630),
      Yi = iK(42931),
      qi = iK(7557),
      gi = iK(6528);
    var Ii = iK(1635);
    const Li = "webGpuHiddenKillRetry",
      Hi = 144e5;
    var Ni = iK(44623);

    function bi(KK) {
      let {
        surface: wK,
        backend: iK
      } = KK;
      const pK = (aK = wK.width, AK = wK.height, Math.max(0, aK) * Math.max(0, AK) * 8);
      var aK, AK;
      if ("webgl" !== iK && "webgl1" !== iK) return pK;
      try {
        var XK;
        const KK = wK,
          pK = "webgl" === iK ? KK.getContext("webgl2") : KK.getContext("webgl");
        null === pK || void 0 === pK || null === (XK = pK.getExtension("WEBGL_lose_context")) || void 0 === XK || XK.loseContext()
      } catch {}
      return pK
    }
    var Ci = iK(7569);

    function Di(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var iK;
        const pK = wK(),
          aK = KK ? pK.getContext("webgl") : pK.getContext("webgl2");
        return null !== aK && (null === (iK = aK.getExtension("WEBGL_lose_context")) || void 0 === iK || iK.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Ji = iK(44629),
      Mi = iK(44539),
      Oi = iK(42653),
      di = iK(755);
    const fi = (ei = function(KK) {
      const wK = new URLSearchParams(KK).get("wasmFill");
      return "any" === wK || "cores" === wK ? wK : null
    }("undefined" === typeof window ? "" : window.location.search), oi = di.c.wasm_fill_any_cores_v1, null !== ei ? "any" === ei : "any_cores" === oi);
    var ei, oi;
    const Fi = "[bloxd-wasm-client]",
      Zi = [6e4, 12e4];
    let xi, yi = null;

    function zi(KK, wK) {
      clearTimeout(xi), yi = KK;
      const iK = (KK, pK, aK) => {
        xi = setTimeout((() => {
          const {
            due: aK,
            filledBefore: AK
          } = (0, Mi.b)(), XK = function(KK, wK, iK) {
            if (!(0, Oi.d)(fi)) return "gate";
            const pK = KK.joined();
            return null === pK ? "no-game" : pK !== yi ? "other-game" : KK.halted() ? "halted" : wK > 0 ? null : iK > 0 ? "filled-before" : "none-listed"
          }(wK, aK, AK);
          if ((0, PK.logClientMeasurement)("wasm_cache_fill", {
              due: aK,
              filledBefore: AK,
              atS: pK / 1e3
            }, {
              result: null !== XK && void 0 !== XK ? XK : "filling"
            }), null === XK) {
            console.info(`${Fi} wasm cache fill: downloading ${aK} module(s) for the HTTP cache, ${pK/1e3} s after playable`);
            const KK = performance.now();
            return void(0, Mi.c)().then((wK => {
              let {
                downloaded: iK,
                failed: pK
              } = wK;
              const aK = (0, Mi.b)().due,
                AK = Math.round(performance.now() - KK),
                XK = pK > 0 ? "failed" : aK > 0 ? "left" : "filled";
              (0, PK.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: iK,
                failed: pK,
                left: aK,
                ms: AK
              }, {
                result: XK
              }), console.info(`${Fi} wasm cache fill ${XK}: ${iK} downloaded, ${pK} failed, ${aK} still due, ${AK} ms`)
            }))
          }
          const VK = "gate" === XK ? void 0 : Zi[KK + 1],
            rK = `${Fi} wasm cache fill skipped: ${XK}, ${pK/1e3} s after playable, ${`${aK} module(s) due, ${AK} filled before`}${void 0===VK?"":"; checking again later"}`;
          "none-listed" === XK || "filled-before" === XK ? console.info(rK) : "gate" !== XK && console.warn(rK), void 0 !== VK && iK(KK + 1, VK, VK - pK)
        }), aK)
      };
      iK(0, Zi[0], Zi[0])
    }
    var Si = iK(42303),
      mi = iK(1116);
    const Ti = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Gi = iK(8627),
      Ei = iK(44638);
    class ki {
      constructor(KK, wK, iK) {
        this.showView = KK, this.holdForAd = wK, this.render = iK
      }
      pointerUnlockRequestsChanged() {
        (0, Pi.N)()
      }
      untilPointerLockSettled() {
        return (0, Pi._)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Pi.F)())
        }]
      }
      setGameViewShown(KK) {
        this.showView(KK)
      }
      setGameView(KK) {
        (0, Ei.k)(KK)
      }
      videoAdHold(KK, wK) {
        this.holdForAd(KK, wK)
      }
      gameRender() {
        return this.render()
      }
    }
    class li {
      leave(KK) {
        ! function(KK) {
          if (null !== (0, sK.b)().websocketUrl) try {
            (0, Gi.E)().leaveGame(KK)
          } finally {
            (0, sK.x)({
              websocketUrl: null
            })
          }
        }(KK)
      }
      isReplay() {
        return !1
      }
    }
    class ni {
      constructor(KK) {
        this.workMs = KK
      }
      watchFrameStarts(KK) {
        return (0, Gi.o)(KK)
      }
      watchFrames(KK) {
        return (0, Gi.n)(KK)
      }
      watchTicks(KK) {
        return (0, Gi.r)(KK)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Bi = iK(42481),
      Kp = iK(1794),
      wp = iK(44641);

    function ip(KK) {
      return KK >= 0 ? Math.min(1, KK) : 0
    }

    function pp(KK, wK) {
      const {
        fade: iK
      } = KK;
      return null === iK || wK - iK.at >= iK.ms ? KK.volume : iK.from + (KK.volume - iK.from) * Math.max(0, (wK - iK.at) / iK.ms)
    }

    function ap(KK) {
      const wK = Object.entries(KK),
        iK = new Uint32Array(wK.length);
      let pK = 0;
      for (const [XK, [, VK]] of wK.entries()) iK[XK] = VK.length, pK += VK.length;
      const aK = new Float64Array(3 * pK);
      let AK = 0;
      for (const [, XK] of wK)
        for (const KK of XK) aK.set(KK, AK), AK += 3;
      return {
        blocks: wK.map((KK => {
          let [wK] = KK;
          return wK
        })).join("\0"),
        counts: iK,
        values: aK
      }
    }
    class Ap {
      constructor(KK, wK) {
        this.core = KK, this.warn = wK, this.latest = 0
      }
      async feed() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xp;
        const wK = ++this.latest;
        let iK;
        try {
          iK = await KK()
        } catch (pK) {
          return void(this.core.isStopped || wK !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", pK))
        }
        wK === this.latest && (this.core.setBlockColours(iK) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Xp() {
      return ap((await iK.e(9).then((() => iK(40069)))).averageColors)
    }
    var Vp = iK(8638),
      rp = iK(8645),
      Qp = iK(42339),
      Wp = iK(6873),
      Up = iK(42475),
      vp = iK(42288),
      sp = iK(425),
      jp = iK(10739),
      tp = iK(420),
      Rp = iK(146),
      cp = iK(42220);
    const Pp = [3e4, 12e4, 3e5];
    class Yp extends Error {}
    const qp = {
      mobTypes: sp.i,
      vehicleTypes: jp.e,
      mobAiStates: sp.h,
      playerPoses: tp.o
    };
    var gp = iK(42202),
      Ip = iK(42463),
      Lp = iK(42226),
      Hp = iK(42253);

    function hp(KK) {
      const {
        lost: wK,
        nowMs: iK,
        drewAtMs: pK,
        visibilityChangedAtMs: aK,
        hidden: AK,
        animationFrameAtMs: XK
      } = KK;
      let VK;
      return VK = AK ? "hidden" : null === pK ? "none" : null !== aK && aK > pK ? "shown" : Np(iK - pK), {
        lossCause: void 0 === wK ? "none" : (0, qi.n)(!1, wK.message, "destroyed" === wK.reason),
        lossStall: VK,
        lossRaf: null === XK ? "none" : Np(iK - XK)
      }
    }

    function Np(KK) {
      return String(Math.max(0, Math.round(KK)))
    }
    var bp = iK(6633),
      Cp = iK(42027),
      Dp = iK(42432);
    const Jp = [15, 60, 300, 900, 1800],
      Mp = 4,
      Op = 100;

    function dp(KK, wK) {
      return Math.max(0, Math.floor((wK - KK) / 1e3))
    }

    function fp(KK) {
      return Jp.filter((wK => wK <= KK)).length
    }

    function ep(KK) {
      return KK
    }

    function op(KK) {
      var wK;
      return null !== (wK = Jp[fp(KK) - 1]) && void 0 !== wK ? wK : 0
    }

    function Fp(KK) {
      return Math.round(KK / Cp.e)
    }
    var Zp = iK(42334),
      xp = iK(44648),
      yp = iK(1238),
      zp = iK(11378),
      Sp = iK(808),
      mp = iK(44654),
      Tp = iK(44656),
      Gp = iK(4197),
      Ep = iK(1610);
    const kp = "Reconnecting";
    class lp {
      constructor(KK) {
        this.hooks = KK, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = KK => {
          KK.persisted || this.leave()
        }, this.controller = new Gp.i(((wK, iK) => KK.reconnect(wK, iK)), {
          isSessionLive: () => !this.ended && KK.isLive(),
          onPhaseChanged: KK => {
            this.onPhaseChanged(KK)
          },
          onReconnected: wK => {
            KK.onReconnected(wK)
          },
          onGaveUp: wK => {
            !this.ended && KK.isLive() && KK.onGaveUp(this.sessionBased, wK)
          }
        })
      }
      onInitialInfo(KK, wK) {
        this.graceMs = KK, this.sessionBased = wK
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(KK) {
        this.ended || this.controller.onConnectionLost(KK, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const KK = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          wK = this.controller.heldToken;
        this.end(), KK && "" !== wK && this.hooks.releaseSeat(wK)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(KK) {
        const wK = (0, Gp.M)(KK);
        wK !== this.stopped && (this.stopped = wK, this.hooks.freeze(wK));
        const iK = "frozen" === KK || "resuming" === KK && this.frozen;
        iK && !this.frozen ? (0, Ep.w)(kp, {
          overridesPause: !0
        }) : !iK && this.frozen && (0, Ep.s)(kp), this.frozen = iK, this.setListening("connected" !== KK), rK.m.OU(Gp.H, iK ? "frozen" : KK)
      }
      setListening(KK) {
        KK !== this.listening && (this.listening = KK, KK ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var np = iK(8414),
      Bp = iK(4964);
    const Ka = Bp.u.KeysDisabled | Bp.u.LookFrozen | Bp.u.ClicksSuppressed,
      wa = Gp.k,
      ia = 2 * Gp.k;
    var pa = (0, Tp.e)("resumingConn");
    class aa {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = KK, this.now = wK, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, pa, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new lp({
          reconnect: (KK, wK) => this.reconnect(KK, wK),
          isLive: () => KK.isLive(),
          onReconnected: wK => {
            this.landed = wK, KK.onReconnected(wK), this.landIfResumed()
          },
          onGaveUp: (wK, iK) => {
            this.abortAttempt(), KK.onGaveUp(wK, iK)
          },
          freeze: wK => {
            KK.iJ(wK), (0, np.g)(Ka, wK ? Ka : 0, "reconnectFreeze")
          },
          releaseSeat: KK => {
            this.releaseSeat(KK)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, mp.b)(this, pa)[pa]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(KK) {
        let {
          conn: wK,
          graceMs: iK,
          sessionBased: pK,
          replayOffer: aK
        } = KK;
        this.session.onInitialInfo(iK, pK), this.isResuming() && (this.initialInfoConn = wK, this.initialInfoOffer = aK, this.landIfResumed())
      }
      onResumeComplete(KK) {
        0 !== KK && (KK === (0, mp.b)(this, pa)[pa] ? ((0, mp.b)(this, pa)[pa] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = KK))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(KK) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, mp.b)(this, pa)[pa] = 0, this.session.onConnectionLost(KK)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, mp.b)(this, pa)[pa] = 0, this.session.end()
      }
      reconnect(KK, wK) {
        const iK = this.attempt;
        if (null !== iK && this.awaitingJoinRoom(iK, iK.socket.joinDeadlineMs)) return iK.result;
        this.abortAttempt();
        const pK = new AbortController,
          aK = this.drops,
          AK = {
            attachedAt: null,
            joinDeadlineMs: wa
          },
          XK = this.shell.reconnect(KK, pK.signal, (KK => {
            AK.attachedAt = this.now(), AK.joinDeadlineMs = KK ? ia : wa
          }), wK).then((KK => {
            if (this.clearAttempt(VK), this.drops !== aK) throw new Error("the resumed room dropped before its attempt settled");
            return KK
          }), (KK => {
            throw this.clearAttempt(VK), KK
          })),
          VK = {
            abort: pK,
            socket: AK,
            result: XK
          };
        return this.attempt = VK, XK
      }
      clearAttempt(KK) {
        this.attempt === KK && (this.attempt = null)
      }
      abortAttempt() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const wK = this.attempt;
        this.attempt = null, null === wK || void 0 === wK || wK.abort.abort(KK)
      }
      awaitingJoinRoom(KK, wK) {
        let {
          socket: {
            attachedAt: iK
          }
        } = KK;
        return null !== iK && this.now() - iK < wK
      }
      releaseSeat(KK) {
        const wK = this.attempt,
          iK = null !== wK && this.awaitingJoinRoom(wK, wa);
        this.abortAttempt(new iw.y), iK || this.shell.releaseSeat(KK)
      }
      landIfResumed() {
        const KK = this.landed;
        if (null !== KK && KK.conn === this.initialInfoConn) {
          const wK = this.initialInfoOffer && this.completedEarlyConn !== KK.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !wK) return void this.land();
          (0, mp.b)(this, pa)[pa] = KK.conn, this.session.onResuming()
        }
      }
    }
    class Aa {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = KK, this.now = wK, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var KK;
          const wK = this.now(),
            iK = wK - this.lastCheckAt <= 2e3,
            pK = "visible" === document.visibilityState,
            aK = wK - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(aK, 2e3), this.missed ||= !pK || !this.wasVisible || aK > 5e3, this.lastCheckAt = wK, !pK || iK && this.wasVisible || (this.resumedAt = wK), this.wasVisible = pK, pK && null !== (KK = Ti.serverSilenceExcused) && void 0 !== KK && KK.call(Ti) ? this.lastHeardAt = wK : pK && wK - this.lastHeardAt > 12e3 && wK - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = wK(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const KK = this.now();
        (null === this.heardSince || KK - this.lastHeardAt > 5e3) && (this.heardSince = KK), this.lastHeardAt = KK, this.ranMs = 0, this.missed = !1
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
    var Xa = iK(44660);
    var Va = iK(42266),
      ra = iK(42260),
      Qa = iK(3196),
      Wa = iK(2708),
      Ua = iK(7375),
      va = iK(42292),
      sa = iK(8888);

    function ja(KK) {
      let {
        pack: wK,
        gameSource: iK
      } = KK;
      if (null !== iK && "" !== iK) return `game:${iK}`;
      if (null === wK) return "default";
      const {
        id: pK,
        version: aK
      } = wK.metaData;
      if (pK !== Qa.n.CUSTOM) return `${pK}@${aK}`;
      const AK = [];
      for (const XK of [wK.textureOverrides, wK.modelOverrides, wK.animations])
        for (const [KK, wK] of Object.entries(null !== XK && void 0 !== XK ? XK : {})) AK.push(`${KK}:${wK.length}`);
      return `${pK}:${(0,Wa.k)(AK.join())}`
    }
    var ta = iK(7636),
      Ra = iK(6891),
      ca = iK(44665),
      Pa = iK(1190),
      ua = iK(6896),
      Ya = iK(96),
      qa = iK(6614),
      ga = iK(923),
      Ia = iK(6549),
      La = iK(6602),
      Ha = iK(6570),
      ha = iK(42657),
      Na = iK(7675),
      ba = iK(44671);
    const Ca = Object.values(Vp.k).reduce(((KK, wK) => KK | wK), 0),
      Da = {
        [Vp.o.LabLow]: Ca,
        [Vp.o.Default]: Ca,
        [Vp.o.High]: Ca,
        [Vp.o.LowPack]: Vp.f.LowPack,
        [Vp.o.Phone]: Vp.f.Phone,
        [Vp.o.PhoneLowPack]: Vp.f.PhoneLowPack
      };

    function Ja(KK) {
      let {
        flagOn: wK,
        forced: iK,
        gpuOff: pK,
        mobile: aK,
        preset: AK,
        debug: XK = !1,
        tier: VK = null,
        armB: rK = !1
      } = KK;
      if (!(null !== iK && void 0 !== iK ? iK : wK && !pK)) return 0;
      let QK = null === VK ? function(KK, wK) {
          return KK ? "low" === wK ? Vp.o.PhoneLowPack : Vp.o.Phone : "low" === wK ? Vp.o.LowPack : "high" === wK || "ultra" === wK ? Vp.o.High : Vp.o.Default
        }(aK, AK) : Ma[VK],
        WK = Da[QK];
      if (0 === WK) {
        if (!XK) return 0;
        QK = Vp.o.LabLow, WK = Ca
      }
      const UK = (XK ? Vp.e : 0) | (rK ? Vp.d : 0);
      return (WK | QK << Vp.g | UK) >>> 0
    }
    const Ma = {
      low: Vp.o.LabLow,
      default: Vp.o.Default,
      high: Vp.o.High,
      phone: Vp.o.Phone
    };
    var Oa = iK(39707),
      da = iK(7389),
      fa = iK(42377),
      ea = iK(42368),
      oa = iK(42381);
    const Fa = rp.xb.ChunkRequested | rp.xb.ChunkStored | rp.xb.MeshLanded | rp.xb.PlayerChunk | rp.xb.WorldgenQueued | rp.xb.WorldgenGenerated | rp.xb.PlaceWaitOut | rp.xb.PlacedLateNear | rp.xb.PlacedLateFar;
    var Za = iK(7092),
      xa = iK(43137),
      ya = iK(4969),
      za = iK(2190),
      Sa = iK(2309),
      ma = iK(1112),
      Ta = iK(6135),
      Ga = iK(732);
    const Ea = 5,
      ka = 1e4,
      la = 150,
      na = la + 10;
    let Ba, KA = [],
      wA = 0,
      iA = !1;

    function pA(KK, wK) {
      iA || (iA = !0, document.addEventListener("pointerlockchange", (() => {
        wA++
      })));
      const iK = wA,
        pK = performance.now();
      clearTimeout(Ba), Ba = setTimeout((() => {
        const aK = performance.now();
        aK - pK > 2 * la || !KK() || ! function(KK) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && wA === KK && !(0, vK.f)()
        }(iK) || (KA = KA.filter((KK => aK - KK < ka)), KA.length >= Ea || (KA.push(aK), window.focus(), wK()))
      }), la)
    }
    var aA = iK(7609);

    function AA(KK) {
      const wK = KK instanceof Element && KK !== document.body && KK !== document.documentElement && !(0, Sa.o)(KK) && !KK.closest("#root");
      return {
        editable: (0, aA.c)(KK),
        outsideView: wK
      }
    }
    var XA = iK(1200),
      VA = iK(6671);

    function rA(KK) {
      return KK instanceof HTMLIFrameElement && null !== KK.closest(`[${VA.d}]`)
    }
    var QA = iK(4972),
      WA = iK(8660),
      UA = iK(7095);
    const vA = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((KK => `[role='${KK}']:not([aria-disabled='true'])`))].join(", ");
    class sA {
      constructor(KK) {
        this.releaseAsk = void 0, this.onPointer = KK => {
          (0, Pi.D)() && "mouse" === KK.pointerType && ("pointercancel" === KK.type ? this.end(!1) : "pointerup" !== KK.type && 0 !== KK.buttons || this.end(!0))
        }, this.releaseAsk = new UA.c(KK)
      }
      press(KK) {
        this.end(!1);
        const wK = function(KK) {
          return KK instanceof Element && (null !== KK.closest(vA) || "pointer" === getComputedStyle(KK).cursor)
        }(KK);
        return wK && (0, Pi.V)(!0), wK
      }
      end(KK) {
        this.releaseAsk.cancel(), (0, Pi.D)() && ((0, Pi.V)(!1), KK && this.releaseAsk.start())
      }
    }
    var jA = iK(2373),
      tA = iK(44675),
      RA = iK(6572),
      cA = iK(7874);
    const PA = 1e3 / 72;
    class uA {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(KK, wK, iK) {
        if (null !== this.fell) return null;
        if (!iK) return this.leftPlay(), null;
        const pK = this.lastMs;
        if (this.lastMs = KK, null === pK) return null;
        const aK = KK - pK;
        if (!(aK > 0) || aK > 5e3) return this.leftPlay(), this.lastMs = KK, null;
        this.started = !0, this.playMs += aK, this.sinceEnteredMs += aK, this.windowMs += aK, this.intervals.push(aK);
        const AK = aK > cA.d,
          XK = "drawn" !== wK;
        return this.late += AK ? 1 : 0, this.undrawn += XK ? 1 : 0, this.hitches += AK || XK ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const KK = this.intervals.length,
          wK = YA(this.intervals),
          iK = this.late / KK,
          pK = this.undrawn / KK,
          aK = wK <= 20 && this.hitches / KK >= .2,
          AK = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), AK ? (this.badInRow = aK ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: wK,
          lateShare: iK,
          undrawnShare: pK
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function YA(KK) {
      var wK;
      const iK = [...KK].sort(((KK, wK) => KK - wK));
      return null !== (wK = iK[iK.length >> 1]) && void 0 !== wK ? wK : Number.NaN
    }
    let qA = null,
      gA = !1;

    function IA() {
      gA = !1
    }

    function LA(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      gA && (0, RA.c)(KK, wK)
    }

    function HA(KK) {
      LA("mfn_touch_page"), KK.target === qA && LA("mfn_touch_canvas")
    }
    const hA = {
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
      NA = 1e3,
      bA = {
        look: 1 / 0,
        press: 1 / 0
      };
    let CA = null,
      DA = !1;

    function JA(KK, wK) {
      if (!DA) return;
      null !== CA && CA[wK ? "lookStamps" : "pressStamps"]++;
      const iK = wK ? "look" : "press";
      KK < bA[iK] && (bA[iK] = KK)
    }

    function MA(KK, wK, iK, pK) {
      if (null === wK) return {
        surface: KK,
        mid: null
      };
      const {
        parts: aK,
        overridden: AK
      } = (0, Ha.i)();
      "mid_frames" === wK && AK && console.info(`[mid frames] parts ${[...aK].join(",")||"none"}${aK.has("transfer")?"":": no transfer"}`);
      const XK = iK ? pK ? function() {
        var KK;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const wK = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === wK || void 0 === wK || null === (KK = wK.getExtension("WEBGL_lose_context")) || void 0 === KK || KK.loseContext(), null !== wK
      }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== XK ? (console.info(`[mid frames] none this session: ${XK}`), {
        surface: KK,
        mid: {
          arm: wK,
          outcome: XK
        }
      }) : "control" !== wK && aK.has("transfer") ? {
        surface: KK.transferControlToOffscreen(),
        mid: {
          arm: wK,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: KK,
        mid: {
          arm: wK,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class OA {
      constructor() {
        this.element = null
      }
      set(KK) {
        if (KK === (null !== this.element)) return;
        var wK;
        if (!KK) return null === (wK = this.element) || void 0 === wK || wK.remove(), void(this.element = null);
        const iK = document.createElement("div");
        iK.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(iK), iK.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = iK
      }
    }
    class dA {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = KK, this.sumMs = 0, this.count = 0
      }
      add(KK) {
        this.sumMs += KK, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * KK) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class fA {
      constructor(KK, wK, iK) {
        var pK, aK;
        this.host = iK, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new OA, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, jA.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new dA(null === (pK = this.lagSamples) || void 0 === pK ? void 0 : pK.raf), this.lagMid = new dA(null === (aK = this.lagSamples) || void 0 === aK ? void 0 : aK.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new uA, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = KK.arm, this.offscreen = "mfc_handed_over" === KK.outcome, (0, RA.g)(KK.outcome) && function(KK) {
          qA = KK, window.addEventListener("touchstart", HA, {
            capture: !0,
            passive: !0
          }), document.addEventListener("visibilitychange", IA)
        }(wK);
        const {
          parts: AK,
          overridden: XK
        } = (0, Ha.i)();
        this.parts = AK, this.partsOverridden = XK, this.since = performance.now(), DA = !0, bA.look = 1 / 0, bA.press = 1 / 0, null !== this.lagSamples && (CA = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(KK, wK, iK, pK) {
          window.__bloxdMidFrameLag = () => ({
            arm: KK,
            offscreen: wK,
            raf: eA(iK.raf),
            mid: eA(iK.mid),
            counts: {
              ...pK
            },
            page: (0, RA.h)()
          })
        }(this.arm, this.offscreen, this.lagSamples, CA))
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
      holds(KK, wK) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && KK && !(0, tA.e)(NA, wK)
      }
      animationFrame(KK) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (KK - this.lastRafMs <= 5e3 && LA("mfn_play_ms", KK - this.lastRafMs), this.intervals.push(KK - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = KK
      }
      afterAnimationFrame(KK, wK, iK) {
        const pK = performance.now(),
          aK = this.host.inGame();
        ! function(KK) {
          gA = KK && null !== qA
        }(aK && !document.hidden), "drawn" === wK && (this.rafDrawn++, LA("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, pK, !0));
        const AK = this.fallBackWatch.frame(KK, wK, aK && !document.hidden);
        if (null !== AK && this.fallBack(AK), this.hold.set(this.holds(aK, pK)), pK - this.since >= 6e4 && this.report(pK), !this.drawsMids) return void(this.offscreen && this.fellBack && LA("mfn_skip_fell_back"));
        const XK = this.intervalMs(),
          VK = this.skipWhy(aK, XK, wK, pK - iK, pK);
        null === VK ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, KK + XK / 2 - pK))) : this.skip(VK)
      }
      fallBack(KK) {
        this.clearTimer(),
          function(KK, wK, iK) {
            (0, PK.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(KK.playMs / 1e3),
              median_ms: Math.round(10 * KK.medianMs) / 10,
              late_pct: Math.round(100 * KK.lateShare),
              undrawn_pct: Math.round(100 * KK.undrawnShare)
            }, {
              ...iK,
              drew: wK ? "yes" : "no"
            }), (0, tK.K)({
              value: wK ? "midfb_drew" : "midfb_shadow",
              playMs: KK.playMs
            })
          }(KK, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), DA = !1, qA = null, gA = !1, window.removeEventListener("touchstart", HA, {
          capture: !0
        }), document.removeEventListener("visibilitychange", IA), this.report(performance.now())
      }
      skipWhy(KK, wK, iK, pK, aK) {
        return KK ? document.hidden ? "hidden" : (0, tA.e)(NA, aK) ? "projected" : wK >= PA && wK <= 20 ? "paced" === iK ? "gpu_paced" : Math.max(pK, this.midCostMs) > wK / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, tA.e)(NA, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const KK = performance.now(),
          wK = this.host.runMid(KK);
        switch (this.midCostMs = performance.now() - KK, wK) {
          case Vp.bc.Drawn:
            this.midDrawn++, LA("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Vp.bc.Paced:
            this.midPaced++, LA("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case Vp.bc.NotDrawn:
            this.skip("not_drawn");
            break;
          case Vp.bc.Refused:
            this.skip("refused"), this.countRefusal(KK)
        }
      }
      intervalMs() {
        return YA(this.intervals)
      }
      skip(KK) {
        var wK;
        this.skips.set(KK, (null !== (wK = this.skips.get(KK)) && void 0 !== wK ? wK : 0) + 1);
        const iK = hA[KK];
        null !== iK && LA(iK), null !== this.lagSamples && this.count(`skip_${KK}`)
      }
      countRefusal(KK) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const wK = this.host.midRefusal(KK);
        0 === wK && this.count("refused_unexplained");
        for (let iK = 0; iK < 32; iK++) wK & 1 << iK && this.count(`refused_bit_${iK}`)
      }
      count(KK) {
        var wK;
        null !== this.lagSamples && null !== CA && (CA[KK] = (null !== (wK = CA[KK]) && void 0 !== wK ? wK : 0) + 1)
      }
      drew(KK, wK, iK) {
        const pK = iK ? Math.min(bA.look, bA.press) : bA.look;
        pK !== 1 / 0 && KK.add(wK - pK), bA.look = 1 / 0, iK && (bA.press = 1 / 0)
      }
      report(KK) {
        var wK, iK;
        const pK = (KK - this.since) / 1e3;
        if (0 === this.rafDrawn || pK <= 0) return void(this.since = KK);
        const aK = this.intervalMs(),
          AK = {
            seconds: Math.round(pK),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / pK * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(aK) ? Math.round(10 * aK) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [XK, VK] of this.skips) AK[`skip_${XK}`] = VK;
        (0, PK.logClientMeasurement)("mid_frames", AK, this.tags), this.since = KK, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new dA(null === (wK = this.lagSamples) || void 0 === wK ? void 0 : wK.raf), this.lagMid = new dA(null === (iK = this.lagSamples) || void 0 === iK ? void 0 : iK.mid)
      }
    }

    function eA(KK) {
      const wK = [...KK].sort(((KK, wK) => KK - wK)),
        iK = KK => {
          var iK;
          return 0 === wK.length ? null : null !== (iK = wK[Math.min(wK.length - 1, Math.ceil(KK * wK.length) - 1)]) && void 0 !== iK ? iK : null
        };
      return {
        n: wK.length,
        p50: iK(.5),
        p90: iK(.9),
        p99: iK(.99)
      }
    }
    const oA = new Set([Vp.Gb.KeyDown, Vp.Gb.MouseMove, Vp.Gb.MouseDown, Vp.Gb.Wheel, Vp.Gb.TouchStart, Vp.Gb.TouchMove]);

    function FA(KK) {
      return (KK.shiftKey ? Vp.cc.Shift : 0) | (KK.ctrlKey ? Vp.cc.Ctrl : 0) | (KK.altKey ? Vp.cc.Alt : 0) | (KK.metaKey ? Vp.cc.Meta : 0) | ("repeat" in KK && KK.repeat ? Vp.cc.Repeat : 0) | (KK.isTrusted ? 0 : Vp.cc.Untrusted | function(KK) {
        try {
          const {
            editable: wK,
            outsideView: iK
          } = AA(KK.target);
          return (wK ? Vp.cc.UntrustedEditable : 0) | (iK ? Vp.cc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(KK))
    }

    function ZA(KK) {
      return "touchOnly" !== (0, Ga.b)() && "function" === typeof KK.requestPointerLock && !(0, ma.j)(navigator.userAgent)
    }

    function xA(KK) {
      return 0 === KK.button ? KK.altKey ? WA.l["Alt+Left Click"] : WA.l.Mouse1 : 1 === KK.button ? WA.l.Mouse2 : WA.l.Mouse3
    }

    function yA(KK) {
      return 1 === KK ? 4 : 2 === KK ? 2 : 1 << KK
    }
    const zA = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      SA = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      mA = 32768,
      TA = 1,
      GA = 10;

    function EA(KK) {
      return Math.min(Math.max(Math.round(KK), 0), 65535)
    }

    function kA(KK, wK, iK) {
      const pK = function() {
          const KK = new AbortController,
            wK = {
              capture: !0,
              passive: !0,
              signal: KK.signal
            };
          let iK = !1,
            pK = -1 / 0,
            aK = !1,
            AK = !0;
          document.addEventListener("pointerover", (KK => {
            "touch" !== KK.pointerType && (iK = rA(KK.target), AK ||= iK)
          }), wK);
          const XK = KK => {
            pK = performance.now(), aK = KK.type.startsWith("touch") || "touch" === KK.pointerType
          };
          for (const VK of VA.b) window.addEventListener(VK, XK, wK);
          return document.addEventListener("visibilitychange", (() => {
            AK ||= document.hidden
          }), wK), window.addEventListener("blur", (() => {
            const KK = navigator.userActivation,
              wK = (null === KK || void 0 === KK ? void 0 : KK.isActive) && performance.now() - pK > VA.f;
            AK = iK || aK || wK
          }), {
            passive: !0,
            signal: KK.signal
          }), {
            tookItself: () => !AK && document.hasFocus() && rA(document.activeElement),
            stop: () => {
              KK.abort(), AK = !0
            }
          }
        }(),
        aK = [pK.stop],
        AK = (KK, wK, iK, pK) => {
          const AK = KK => {
            (0, Sa.t)(KK) || iK(KK)
          };
          KK.addEventListener(wK, AK, pK), aK.push((() => {
            KK.removeEventListener(wK, AK, pK)
          }))
        },
        XK = (KK, wK) => {
          aK.push((0, XA.b)(KK, (KK => {
            (0, Sa.t)(KK) || wK(KK)
          })))
        },
        VK = {
          capture: !0,
          passive: !0
        },
        rK = (KK, iK, pK, aK, AK) => (!(0, QA.c)() || !oA.has(KK)) && (wK(KK, iK, pK, aK, AK), !0),
        QK = () => document.pointerLockElement === KK,
        WK = (0, Sp.g)(),
        UK = KK => {
          KK.ctrlKey && iK.ctrlCombosAreGames() && !(0, np.e)(KK.target) && !(0, Ta.f)(KK) && KK.preventDefault()
        },
        vK = (KK, pK, aK) => {
          iK.inspect(KK, pK, !1), wK(Vp.Gb.KeyUp, pK, 0, 0, (0, ya.p)(aK, KK.timeStamp)), iK.keyReleased(pK)
        },
        sK = new Map,
        jK = (KK, wK, iK) => KK[iK] || ("AltRight" === wK || "ControlLeft" === wK) && KK.getModifierState("AltGraph"),
        tK = new Map,
        RK = () => {
          sK.clear(), tK.clear()
        },
        cK = KK => {
          if (KK.isTrusted && document.hasFocus())
            for (const [wK, iK] of tK) tK.delete(wK), jK(KK, wK, iK) || (sK.delete(wK), vK(KK, WA.l[wK], FA(KK)))
        };
      KK.tabIndex = -1;
      let PK = 0,
        uK = 0;
      const YK = () => {
          const wK = KK.getBoundingClientRect();
          PK = wK.left, uK = wK.top
        },
        qK = !iK.canLock(),
        gK = qK && (0, ma.j)(navigator.userAgent);
      let IK = "mouse";
      const LK = () => !QK() && ("mouse" === IK || !iK.touchUiShown()),
        HK = (KK, wK, iK) => {
          const pK = (EA(KK.clientX - PK) | EA(KK.clientY - uK) << 16) >>> 0;
          rK(Vp.Gb.MouseMove, Vp.gc.Point, wK, iK, pK)
        },
        hK = () => {
          iK.viewShown() && (0, Pi.eb)()
        };
      let NK = !1,
        bK = 0;
      const CK = () => {
        NK && (NK = !1, iK.viewShown() && (0, Pi.ab)())
      };
      aK.push((() => {
        clearTimeout(bK)
      })), AK(window, "keydown", (KK => {
        "Escape" === KK.key ? (0, Pi.n)() : KK.repeat || (0, np.e)(KK.target) || (NK = !0, clearTimeout(bK), bK = window.setTimeout(CK, 0))
      }), VK), AK(window, "keydown", (KK => {
        CK(), UK(KK), cK(KK);
        const wK = WA.l[KK.code];
        if ("number" !== typeof wK || !iK.viewShown()) return;
        const pK = (0, np.e)(KK.target);
        pK || !iK.prevents(wK) && !zA.has(KK.code) || KK.preventDefault(), KK.repeat || iK.inspect(KK, wK, !0), rK(Vp.Gb.KeyDown, wK, 0, 0, (0, ya.p)(FA(KK), KK.timeStamp)) && sK.set(KK.code, wK), pK || iK.keyPressed(wK)
      }), {
        capture: !1,
        passive: !1
      }), AK(window, "keyup", (KK => {
        "Escape" === KK.key && (0, Pi.r)(), UK(KK), sK.delete(KK.code), tK.delete(KK.code), cK(KK);
        const wK = WA.l[KK.code];
        "number" === typeof wK && vK(KK, wK, FA(KK))
      }), {
        capture: !0,
        passive: !1
      }), AK(document, "fullscreenchange", (KK => {
        document.fullscreenElement && (0, Pi.F)() && !QK() && gw(KK), (0, Pi.z)()
      }), {
        passive: !0
      });
      const DK = KK => {
        "mouse" === IK && LK() ? HK(KK, KK.movementX, KK.movementY) : QK() ? (JA(KK.timeStamp, !0), rK(Vp.Gb.MouseMove, Vp.gc.Stamped, KK.movementX, KK.movementY, (0, ya.p)(0, KK.timeStamp))) : rK(Vp.Gb.MouseMove, 0, KK.movementX, KK.movementY, 0)
      };
      let JK, MK = !1,
        OK = null,
        dK = 0,
        fK = null;
      const eK = KK => {
          const wK = fK;
          return !MK || !KK.isTrusted || (null === wK || void 0 === wK ? void 0 : wK.type) !== KK.type || ("mousemove" !== KK.type && wK.button !== KK.button || (fK = null, !1))
        },
        oK = KK => {
          const wK = JK;
          return JK = KK.buttons, wK
        },
        FK = (KK, wK) => {
          fK = {
            type: KK,
            button: wK.button
          }
        },
        ZK = KK => MK && KK.isTrusted && "mouse" === KK.pointerType;
      XK("mousemove", (KK => {
        if (!eK(KK)) return;
        DK(KK);
        const wK = OK;
        OK = null, null !== wK && KK.isTrusted && (wK.plain && wK.x === KK.movementX && wK.y === KK.movementY ? wK.locked && QK() && (0 !== KK.movementX || 0 !== KK.movementY) && ++dK >= GA && (MK = !0) : dK = 0)
      }));
      let xK = 0,
        yK = 0;
      const zK = [];
      let SK = 0,
        mK = !1;
      const TK = (KK, pK) => {
          var aK;
          const AK = pK <= 2 ? null !== (aK = zK[pK]) && void 0 !== aK ? aK : xA(KK) : void 0;
          void 0 !== AK && iK.inspect(KK, AK, !1), wK(Vp.Gb.MouseUp, pK, KK.clientX, KK.clientY, (0, ya.p)(FA(KK), KK.timeStamp)), void 0 !== AK && iK.keyReleased(AK)
        },
        GK = (KK, wK, iK) => {
          const pK = KK.isTrusted && "number" === typeof KK.buttons;
          if (iK && (SK = pK && 0 !== (KK.buttons & yA(wK)) ? SK | 1 << wK : SK & ~(1 << wK)), !pK) return; - 1 === wK && 0 !== KK.buttons && (mK = !0);
          const aK = (yK | xK) & SK;
          if (0 !== aK && (-1 !== wK || mK))
            for (let AK = 0; aK >> AK !== 0; AK++) {
              const iK = 1 << AK;
              AK !== wK && 0 !== (aK & iK) && 0 === (KK.buttons & yA(AK)) && (SK &= ~iK, xK &= ~iK, 0 !== (yK & iK) && (yK &= ~iK, TK(KK, AK)))
            }
        };
      let EK = !1,
        kK = !1;
      const lK = KK => {
          if ((0, QA.c)()) return;
          cK(KK), GK(KK, KK.button, !0);
          const pK = 1 << KK.button;
          if (!QK() && (0, Pi.Z)() && (0, Pi.g)() && (kK = !0, !EK)) return void(xK |= pK);
          xK &= ~pK;
          const aK = KK.button <= 2 ? xA(KK) : void 0;
          void 0 !== aK && (zK[KK.button] = aK, iK.inspect(KK, aK, !0)), LK() && HK(KK, 0, 0), wK(Vp.Gb.MouseDown, KK.button, KK.clientX, KK.clientY, (0, ya.p)(FA(KK), KK.timeStamp)), yK |= pK, void 0 !== aK && iK.keyPressed(aK)
        },
        nK = KK => {
          cK(KK), GK(KK, KK.button, !1);
          const wK = 1 << KK.button,
            iK = 0 !== (xK & ~yK & wK);
          xK &= ~wK, yK &= ~wK, iK || TK(KK, KK.button)
        };
      AK(KK, "mousedown", (KK => {
        eK(KK) && lK(KK)
      }), VK), AK(window, "mouseup", (KK => {
        eK(KK) && nK(KK)
      }), VK), AK(KK, "contextmenu", (KK => {
        KK.preventDefault()
      }), {
        passive: !1
      });
      const BK = KK => {
        (QK() || (0, Pi.B)() && (0, Ep.z)()) && (KK.ctrlKey || WK && !document.fullscreenElement) && KK.preventDefault()
      };
      AK(KK, "wheel", (KK => {
        BK(KK), cK(KK), GK(KK, -1, !1), rK(Vp.Gb.Wheel, KK.deltaMode, KK.deltaX, KK.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Kw = {
          capture: !0,
          passive: !1
        },
        ww = KK => {
          KK ? window.addEventListener("wheel", BK, Kw) : window.removeEventListener("wheel", BK, Kw)
        };
      ww((0, Pi.B)()), aK.push((0, Pi.J)(ww)), aK.push((() => {
        ww(!1)
      }));
      const iw = new Map,
        pw = new Set,
        aw = KK => {
          const wK = "stylus" === KK.touchType;
          for (const iK of iw.values())
            if (!iK.touched && (wK || Math.abs(KK.clientX - iK.x) <= TA && Math.abs(KK.clientY - iK.y) <= TA)) return iK.touched = !0, !0;
          return !1
        },
        Aw = KK => 32767 & KK,
        Xw = new Set,
        Vw = KK => iK => {
          JA(iK.timeStamp, KK === Vp.Gb.TouchMove);
          const pK = (0, ya.p)(FA(iK), iK.timeStamp);
          KK !== Vp.Gb.TouchStart && KK !== Vp.Gb.TouchMove || ((KK, iK) => {
            const pK = KK.touches;
            if (pK)
              for (const aK of Xw) {
                let KK = !1;
                for (let wK = 0; wK < pK.length && !KK; wK++) KK = Aw(pK[wK].identifier) === aK;
                KK || (Xw.delete(aK), wK(Vp.Gb.TouchCancel, aK, 0, 0, iK))
              }
          })(iK, pK);
          const aK = iK.changedTouches;
          let AK = !1;
          for (let wK = 0; wK < aK.length; wK++) {
            const iK = aK[wK];
            if (KK === Vp.Gb.TouchStart && aw(iK) && pw.add(iK.identifier), pw.has(iK.identifier)) {
              KK !== Vp.Gb.TouchEnd && KK !== Vp.Gb.TouchCancel || pw.delete(iK.identifier), AK = !0;
              continue
            }
            const XK = Aw(iK.identifier),
              VK = rK(KK, XK, iK.clientX - PK, iK.clientY - uK, pK);
            AK ||= VK, KK === Vp.Gb.TouchStart ? VK && Xw.add(XK) : KK !== Vp.Gb.TouchMove && Xw.delete(XK)
          }
          AK && function(KK) {
            KK === Vp.Gb.TouchStart ? LA("mfn_touch_game") : KK === Vp.Gb.TouchMove && LA("mfn_drag_game")
          }(KK)
        },
        rw = Vw(Vp.Gb.TouchStart);
      AK(KK, "touchstart", (KK => {
        KK.preventDefault(), (0, QA.c)() || (iK.touchStarting(), rw(KK))
      }), {
        passive: !1
      }), AK(KK, "touchmove", Vw(Vp.Gb.TouchMove), VK), AK(KK, "touchend", Vw(Vp.Gb.TouchEnd), VK), AK(KK, "touchcancel", Vw(Vp.Gb.TouchCancel), VK);
      const Qw = KK => mA | 32767 & KK,
        Ww = (KK, wK) => {
          rK(KK, Qw(wK.pointerId), wK.clientX - PK, wK.clientY - uK, (0, ya.p)(FA(wK), wK.timeStamp))
        },
        Uw = new sA(hK);
      AK(window, "pointerdown", (wK => {
        wK.isTrusted && (fK = null), IK = wK.pointerType, "mouse" === wK.pointerType && (oK(wK), wK.target === KK ? Uw.end(!1) : Uw.press(wK.target) || hK())
      }), VK), aK.push((() => {
        Uw.end(!1)
      })), AK(KK, "pointerdown", (KK => {
        "pen" === KK.pointerType && 0 === KK.button && (0, Pi.B)() && (0, Ep.z)() ? (KK.preventDefault(), (0, QA.c)() || (iw.set(KK.pointerId, {
          x: KK.clientX,
          y: KK.clientY,
          touched: !1
        }), iK.touchStarting(), Ww(Vp.Gb.TouchStart, KK))) : ZK(KK) && (FK("mousedown", KK), lK(KK))
      }), {
        passive: !1
      }), XK("pointermove", (wK => {
        if (wK.isTrusted && (fK = null), Uw.onPointer(wK), IK = (KK => gK && "touch" === KK.pointerType && 0 === KK.buttons)(wK) ? "mouse" : wK.pointerType, iw.has(wK.pointerId) && Ww(Vp.Gb.TouchMove, wK), "mouse" !== IK && LK() && HK(wK, 0, 0), "mouse" !== wK.pointerType) return;
        const iK = oK(wK);
        if (wK.button >= 0 && void 0 !== iK && iK !== wK.buttons) {
          if (!ZK(wK)) return;
          0 === (wK.buttons & yA(wK.button)) ? (FK("mouseup", wK), nK(wK)) : wK.target === KK && (FK("mousedown", wK), lK(wK))
        } else(KK => {
          KK.isTrusted && (MK ? (FK("mousemove", KK), DK(KK)) : qK || (OK = {
            x: KK.movementX,
            y: KK.movementY,
            locked: QK(),
            plain: -1 === KK.button
          }))
        })(wK)
      })), AK(window, "pointerup", (KK => {
        KK.isTrusted && (fK = null), Uw.onPointer(KK), "mouse" === KK.pointerType && oK(KK), iw.delete(KK.pointerId) ? Ww(Vp.Gb.TouchEnd, KK) : ZK(KK) && (FK("mouseup", KK), nK(KK))
      }), VK), AK(window, "pointercancel", (KK => {
        Uw.onPointer(KK), iw.delete(KK.pointerId) && Ww(Vp.Gb.TouchCancel, KK)
      }), VK);
      let vw = 0,
        sw = !1;
      const jw = () => {
          vw = 0, sw && iK.coverHeld() || (YK(), iK.resized())
        },
        tw = () => {
          if (sw && iK.coverHeld()) return;
          const KK = iK.sizeCanvas();
          null !== KK && (sw = !0, wK(Vp.Gb.Resize, 0, KK.cssWidth, KK.cssHeight, (0, ya.j)(KK.renderScale))), YK(), iK.resized(), 0 === vw && (vw = requestAnimationFrame(jw))
        };
      AK(window, "resize", tw, VK), aK.push(iK.watchRenderScale(tw)), aK.push((() => {
        cancelAnimationFrame(vw)
      })), AK(window, "focus", (KK => {
        KK.isTrusted && (wK(Vp.Gb.Focus, 0, 0, 0, 0), iK.viewShown() && (0, Pi.eb)())
      }), {
        passive: !0
      });
      const Rw = () => {
          (0, Pi.v)(), Uw.end(!1), xK = 0
        },
        Pw = () => {
          Xw.clear(), iw.clear(), pw.clear()
        };
      let uw = 0,
        Yw = 0;
      AK(window, "blur", (pK => {
        Rw(), (0, Pi.l)();
        for (const KK of sK.keys()) {
          const wK = SA.get(KK);
          void 0 !== wK && tK.set(KK, wK)
        }
        pK.isTrusted && ((KK => {
          for (const [iK, pK] of iw) wK(Vp.Gb.TouchCancel, Qw(iK), pK.x, pK.y, (0, ya.p)(0, KK));
          iw.clear()
        })(pK.timeStamp), wK(Vp.Gb.Blur, Vp.x.KeepTouches, 0, 0, 0)), WK && pK.isTrusted && (pA((() => (0, Ep.z)() && iK.viewShown()), (() => {
          KK.focus({
            preventScroll: !0
          })
        })), clearTimeout(Yw), Yw = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const KK of sK.values()) vK(pK, KK, 0);
            RK()
          }
        }), na)), clearTimeout(uw), uw = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Ep.z)() && iK.viewShown() && KK.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), aK.push((0, Ep.n)((() => {
        pK.tookItself() && (0, Ep.z)() && iK.viewShown() && KK.focus({
          preventScroll: !0
        })
      }))), aK.push((() => {
        clearTimeout(uw), clearTimeout(Yw), clearTimeout(Ba)
      })), WK && AK(window, "mousedown", (wK => {
        wK.isTrusted && !document.hasFocus() && (0, Ep.z)() && iK.viewShown() && (window.focus(), KK.focus({
          preventScroll: !0
        }))
      }), VK), AK(document, "visibilitychange", (() => {
        document.hidden ? (wK(Vp.Gb.Blur, 0, 0, 0, 0), Pw()) : document.hasFocus() && wK(Vp.Gb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), aK.push((0, QA.h)((() => {
        Rw(), wK(Vp.Gb.Blur, Vp.x.Release, 0, 0, 0), iK.keysReleased(), RK(), yK = 0, Pw(), wK(Vp.Gb.Joystick, 0, 0, 0, 0), document.hasFocus() && wK(Vp.Gb.Focus, 0, 0, 0, 0)
      })));
      const qw = () => qK && !(0, Pi.B)() ? Vp.Ic.Lockless : Vp.Ic.Released,
        gw = KK => {
          QK() && (EK = !1, kK = !1), wK(Vp.Gb.PointerLock, QK() ? Vp.Ic.Locked : qw(), 0, 0, 0), (0, Pi.Y)(QK(), null === KK || void 0 === KK ? void 0 : KK.timeStamp)
        };
      return AK(document, "pointerlockchange", gw, {
        passive: !0
      }), AK(document, "pointerlockerror", (() => {
        EK ||= kK, kK = !1, (0, Pi.G)()
      }), {
        passive: !0
      }), qK && aK.push((0, Pi.J)((() => {
        wK(Vp.Gb.PointerLock, qw(), 0, 0, 0)
      }))), tw(), wK(document.hasFocus() ? Vp.Gb.Focus : Vp.Gb.Blur, 0, 0, 0, 0), gw(), () => {
        for (const KK of aK.splice(0)) KK()
      }
    }
    var lA = iK(6725),
      nA = iK(7617),
      BA = iK(39691),
      KX = iK(53);
    const wX = new Map(WA.e.map(((KK, wK) => [KK, wK]))),
      iX = ["jump", "primary-fire", "alt-fire"],
      pX = ["primary-fire", "alt-fire"];

    function aX(KK) {
      return `${KX.e}${KK}`
    }
    const AX = ["forward", "backward", "left", "right", "sprint", "jump"];

    function XX(KK) {
      const wK = [];
      for (const iK of KK) {
        const KK = "string" === typeof iK ? WA.l[iK] : void 0;
        "number" === typeof KK && wK.push(KK)
      }
      return wK
    }
    class VX {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [KK, wK] of Object.entries(WA.g)) this.keys.set(KK, wK);
        this.updateKeySets()
      }
      prevents(KK) {
        return this.preventKeys.has(KK)
      }
      moves(KK) {
        return this.movementKeys.has(KK)
      }
      checks(KK, wK) {
        return (wK ? this.checkedDown : this.checkedUp).has(KK)
      }
      sync(KK, wK) {
        for (const [iK, pK] of this.keys) {
          const aK = KK(aX(iK)),
            AK = Array.isArray(aK) ? XX(aK) : WA.g[iK];
          (AK.length !== pK.length || AK.some(((KK, wK) => KK !== pK[wK]))) && this.bind(iK, AK, wK)
        }
      }
      bind(KK, wK, iK) {
        const pK = wX.get(KK);
        if (void 0 !== pK) {
          iK(Vp.Gb.Binding, 0, 0, 0, pK | Vp.w.Clear << 8);
          for (const AK of [...wK, ...null !== (aK = WA.j[KK]) && void 0 !== aK ? aK : []]) {
            var aK;
            iK(Vp.Gb.Binding, AK, 0, 0, pK | Vp.w.Add << 8)
          }
          this.keys.set(KK, wK), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const pK of WA.p)
          for (const wK of null !== (KK = this.keys.get(WA.e[pK])) && void 0 !== KK ? KK : []) {
            var KK;
            this.preventKeys.add(wK)
          }
        this.movementKeys.clear();
        for (const pK of AX)
          for (const KK of null !== (wK = this.keys.get(pK)) && void 0 !== wK ? wK : []) {
            var wK;
            this.movementKeys.add(KK)
          }
        for (const [pK, aK] of [
            [this.checkedDown, iX],
            [this.checkedUp, pX]
          ]) {
          pK.clear();
          for (const KK of aK)
            for (const wK of null !== (iK = this.keys.get(KK)) && void 0 !== iK ? iK : []) {
              var iK;
              pK.add(wK)
            }
        }
      }
    }
    var rX = iK(8654),
      QX = iK(42807);
    const WX = "[bloxd-wasm-client]";
    let UX = null;

    function vX(KK, wK) {
      UX && wK.writePendingInput() && UX.push(function(KK, wK) {
        let iK = "";
        for (const pK of wK) iK += pK.toString(16).padStart(2, "0");
        return iK ? `${KK} ${iK}` : String(KK)
      }(KK, wK.rings.input.written()))
    }
    const sX = [];

    function jX(KK, wK, iK, pK) {
      KK === Vp.gb.InputAction && pK === Vp.Db && sX.push(wK.getUint32(iK, !0))
    }
    var tX = iK(44680),
      RX = iK(42286);
    const cX = 6e4,
      PX = 3e5;
    var uX = iK(7243);
    var YX = iK(42421),
      qX = iK(42352),
      gX = iK(42361),
      IX = iK(44685),
      LX = iK(11);

    function HX(KK, wK) {
      const iK = LX.ob.encode(wK);
      ! function(KK, wK) {
        let iK = wK >= 0 ? 2 * wK : 2 * -wK - 1;
        for (; iK >= 128;) KK.push(iK % 128 | 128), iK = Math.floor(iK / 128);
        KK.push(iK)
      }(KK, iK.length);
      for (const pK of iK) KK.push(pK)
    }
    let hX, NX, bX;
    (() => {
      const KK = ["length", 0, null, 1, "b", 173, 2, "s", "c", "h", 7, 214, 4, 38, "k", "i", "j", "resolv", "e", "then", "a", "postCo", "okies", 3, 65, 60, void 0, !1, 109, 5, 26, 228, 98, 222, !0, 167, "d", "=", 116, ";", 114, 6, 157, 191, 10, "Block ", "image "];

      function wK() {}
      "vPbL37" in wK && function(...wK) {
        var iK;
        WK(wK[KK[0]] = KK[1], iK = function(...wK) {
          WK(wK[KK[0]] = KK[3], this.capacity = wK[KK[1]], this.length = KK[1], this.map = {}, this.head = KK[2], this.tail = KK[2])
        }, iK.prototype.get = function(...wK) {
          var iK;
          return WK(wK[KK[0]] = KK[3], iK = this.map[wK[KK[1]]]), iK ? (this.remove(iK), this.insert(iK.key, iK.val), iK.val) : -KK[3]
        }, iK.prototype.put = function(...wK) {
          WK(wK[KK[0]] = KK[6], this.map[wK[KK[1]]] ? (this.remove(this.map[wK[KK[1]]]), this.insert(wK[KK[1]], wK[KK[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(wK[KK[1]], wK[KK[3]])) : (this.insert(wK[KK[1]], wK[KK[3]]), this.length++))
        }, iK.prototype.remove = function(...wK) {
          WK(wK[KK[0]] = KK[3], wK[-KK[5]] = wK[KK[1]].prev, wK[KK[4]] = wK[KK[1]].next), wK[KK[4]] && (wK[KK[4]].prev = wK[-KK[5]]), wK[-KK[5]] && (wK[-KK[5]].next = wK[KK[4]]), this.head === wK[KK[1]] && (this.head = wK[KK[4]]), this.tail === wK[KK[1]] && (this.tail = wK[-KK[5]]), delete this.map[wK[KK[1]].key]
        }, iK.prototype.insert = function(...wK) {
          WK(wK[KK[0]] = KK[6], wK[KK[6]] = new List(wK[KK[1]], wK[KK[3]]), this.tail ? (this.tail.next = wK[KK[6]], wK[KK[6]].prev = this.tail, this.tail = wK[KK[6]]) : (this.tail = wK[KK[6]], this.head = wK[KK[6]]), this.map[wK[KK[1]]] = wK[KK[6]])
        }, console.log(iK))
      }();
      const pK = (0, LX[KK[7]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        aK = (0, LX[KK[7]])("QkFCWUxPTg=="),
        AK = (0, LX[KK[7]])("QW5kZXNpdGU="),
        XK = (0, LX[KK[7]])("U21vb3RoIEdyYW5pdGU="),
        VK = (0, LX[KK[7]])("RGlvcml0ZQ=="),
        rK = async (pK, aK, AK, XK) => {
          "c8Qc5h" + KK[20] in wK && function(...wK) {
            WK(wK[KK[0]] = KK[1], wK[KK[4]] = function(...wK) {
              if (WK(wK[KK[0]] = KK[3], wK[KK[3]] = wK[KK[1]].length), wK[KK[3]] < KK[6]) return KK[1];
              if (WK(wK[KK[4]] = Math.max(...wK[KK[1]]), wK[KK[8]] = Math.min(...wK[KK[1]])), wK[KK[4]] === wK[KK[8]]) return KK[1];
              for (WK(wK[KK[12]] = Array(wK[KK[3]] - KK[3]).fill(Number.MAX_SAFE_INTEGER), wK[KK[13]] = Array(wK[KK[3]] - KK[3]).fill(Number.MIN_SAFE_INTEGER), wK[-KK[11]] = Math.ceil((wK[KK[4]] - wK[KK[8]]) / (wK[KK[3]] - KK[3])), wK[KK[10]] = KK[1]), wK[KK[9]] = KK[1]; wK[KK[9]] < wK[KK[3]]; wK[KK[9]]++) wK[KK[1]][wK[KK[9]]] !== wK[KK[8]] && wK[KK[1]][wK[KK[9]]] !== wK[KK[4]] && WK(wK[KK[10]] = Math.floor((wK[KK[1]][wK[KK[9]]] - wK[KK[8]]) / wK[-KK[11]]), wK[KK[12]][wK[KK[10]]] = Math.min(wK[KK[12]][wK[KK[10]]], wK[KK[1]][wK[KK[9]]]), wK[KK[13]][wK[KK[10]]] = Math.max(wK[KK[13]][wK[KK[10]]], wK[KK[1]][wK[KK[9]]]));
              for (WK(wK[KK[15]] = Number.MIN_SAFE_INTEGER, wK[KK[16]] = wK[KK[8]]), wK[KK[14]] = KK[1]; wK[KK[14]] < wK[KK[3]] - KK[3]; wK[KK[14]]++) wK[KK[12]][wK[KK[14]]] === Number.MAX_SAFE_INTEGER && wK[KK[13]][wK[KK[14]]] === Number.MIN_SAFE_INTEGER || WK(wK[KK[15]] = Math.max(wK[KK[15]], wK[KK[12]][wK[KK[14]]] - wK[KK[16]]), wK[KK[16]] = wK[KK[13]][wK[KK[14]]]);
              return wK[KK[15]] = Math.max(wK[KK[15]], wK[KK[4]] - wK[KK[16]]), wK[KK[15]]
            }, console.log(wK[KK[4]]))
          }();
          const [{
            clientSideServerUrls: VK
          }, {
            HttpPayloadType: rK,
            postJsonWithMetricsCookiesAndCustomResponse: QK
          }] = await Promise.all([Promise[KK[17] + KK[18]]()[KK[19]]((() => iK(1505))), Promise[KK[17] + KK[18]]()[KK[19]](((...pK) => (pK[KK[0]] = KK[1], "OAnBEV" in wK && function(...wK) {
            wK[KK[0]] = KK[1]
          }(), iK(1403))))]), UK = VK.getHttpUrlFromWebSocketUrl(pK.endpoint), vK = pK[KK[21] + KK[22]] === KK[2] ? KK[26] : await pK[KK[21] + KK[22]]();
          await QK("" + UK + aK, AK, {
            ["retrie" + KK[7]]: XK
          }, rK.blob, vK)
        };
      hX = async (iK, pK) => {
        const AK = function(KK, wK, iK, pK) {
          const aK = [];
          HX(aK, KK), HX(aK, wK), HX(aK, iK);
          for (const AK of pK) aK.push(AK);
          return aK
        }(iK.game, iK.lobby, iK.sessionId, pK);
        try {
          await rK(iK, "/persisted/keep-alive", {
            type: "dU",
            data: AK
          }, KK[23])
        } catch (aK) {
          function VK(...wK) {
            wK[KK[0]] = KK[1]
          }
          "TK1Bzf" + KK[8] in wK && VK(), console.warn(aK)
        }
      };
      const QK = (...iK) => (iK[KK[0]] = KK[6], "phF_xc2" in wK && function(...wK) {
        wK[KK[0]] = KK[1]
      }(), Object.getOwnPropertyDescriptor(iK[KK[1]], iK[KK[3]]));

      function WK() {
        WK = function() {}
      }
      NX = (...iK) => {
        if (iK[KK[0]] = KK[1], "vFUQXG" in wK && function(...wK) {
            function iK(...wK) {
              wK[KK[0]] = KK[3];
              const iK = {};
              for (let pK of wK[KK[1]].replace(/[^w]/g, "").toLowerCase()) iK[pK] = iK[pK] + KK[3] || KK[3];
              return iK
            }

            function pK(...wK) {
              wK[KK[0]] = KK[6];
              const iK = buildCharMap(wK[KK[1]]),
                pK = buildCharMap(wK[KK[3]]);
              for (let aK in iK)
                if (iK[aK] !== pK[aK]) return KK[27];
              return Object.keys(iK).length !== Object.keys(pK).length ? KK[27] : KK[34]
            }

            function aK(...wK) {
              wK[KK[0]] = KK[3];
              return AK(wK[KK[1]]) !== 1 / 0
            }

            function AK(...wK) {
              if (wK[KK[0]] = KK[3], !wK[KK[1]]) return -KK[3];
              const iK = AK(wK[KK[1]].left),
                pK = AK(wK[KK[1]].right),
                aK = Math.abs(iK - pK);
              if (iK === 1 / 0 || pK === 1 / 0 || aK > KK[3]) return 1 / 0;
              return Math.max(iK, pK) + KK[3]
            }
            wK[KK[0]] = KK[1], window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: iK,
              isAnagrams: pK,
              isBalanced: aK,
              getHeightBalanced: AK
            }
          }(), (0, LX.O)(), QK(navigator, pK) !== KK[26]) {
          function rK(...wK) {
            WK(wK[KK[0]] = KK[1], wK[KK[35]] = function(...iK) {
              return WK(iK[KK[0]] = KK[3], iK[KK[20]] = []), (iK[KK[1]] === KK[3] || iK[KK[1]] >= KK[12]) && wK[KK[4]](iK[KK[20]], [], iK[KK[1]], KK[1]), iK[KK[20]]
            }, wK[KK[4]] = function(...iK) {
              for (iK[KK[0]] = KK[12], iK[KK[28]] = iK[KK[23]]; iK[KK[28]] < iK[KK[6]]; iK[KK[28]]++) {
                if (iK[KK[3]].length !== iK[KK[28]]) return;
                for (iK[KK[29]] = KK[1]; iK[KK[29]] < iK[KK[6]]; iK[KK[29]]++) wK[KK[8]](iK[KK[3]], [iK[KK[28]], iK[KK[29]]]) && (WK(iK[KK[3]].push([iK[KK[28]], iK[KK[29]]]), wK[KK[4]](iK[KK[1]], iK[KK[3]], iK[KK[6]], iK[KK[28]] + KK[3])), iK[KK[3]].length === iK[KK[6]] && iK[KK[1]].push(wK[KK[23]](iK[KK[3]])), iK[KK[3]].pop())
              }
            }, wK[KK[23]] = function(...wK) {
              for (WK(wK[KK[0]] = KK[3], wK[KK[3]] = [], wK[-KK[30]] = wK[KK[1]].length), wK[KK[8]] = KK[1]; wK[KK[8]] < wK[-KK[30]]; wK[KK[8]]++)
                for (wK[KK[3]][wK[KK[8]]] = "", wK[-KK[31]] = KK[1]; wK[-KK[31]] < wK[-KK[30]]; wK[-KK[31]]++) wK[KK[3]][wK[KK[8]]] += wK[KK[1]][wK[KK[8]]][KK[3]] === wK[-KK[31]] ? "Q" : ".";
              return wK[KK[3]]
            }, wK[KK[8]] = function(...wK) {
              for (WK(wK[KK[0]] = KK[6], wK[-KK[33]] = wK[KK[1]].length), wK[-KK[32]] = KK[1]; wK[-KK[32]] < wK[-KK[33]]; wK[-KK[32]]++) {
                if (wK[KK[1]][wK[-KK[32]]][KK[1]] === wK[KK[3]][KK[1]] || wK[KK[1]][wK[-KK[32]]][KK[3]] === wK[KK[3]][KK[3]]) return KK[27];
                if (Math.abs((wK[KK[1]][wK[-KK[32]]][KK[1]] - wK[KK[3]][KK[1]]) / (wK[KK[1]][wK[-KK[32]]][KK[3]] - wK[KK[3]][KK[3]])) === KK[3]) return KK[27]
              }
              return KK[34]
            }, console.log(wK[KK[35]]))
          }
          return "OrQm3S" + KK[14] in wK && rK(), AK
        }
        if (QK(window, aK) === KK[26]) {
          function UK(...wK) {
            wK[KK[0]] = KK[1];
            const iK = require("big-integer");
            WK(wK[KK[36]] = class {
              static randomPrime(...wK) {
                wK[KK[0]] = KK[3];
                const pK = iK.one.shiftLeft(wK[KK[1]] - KK[3]),
                  aK = iK.one.shiftLeft(wK[KK[1]]).prev();
                for (; KK[34];) {
                  let KK = iK.randBetween(pK, aK);
                  if (KK.isProbablePrime(256)) return KK
                }
              }
              static generate(...wK) {
                wK[KK[0]] = KK[3];
                const pK = iK(65537);
                let aK, AK;
                wK[KK[20]] = KK[26];
                do {
                  WK(aK = this.randomPrime(wK[KK[1]] / KK[6]), AK = this.randomPrime(wK[KK[1]] / KK[6]), wK[KK[20]] = iK.lcm(aK.prev(), AK.prev()))
                } while (iK.gcd(pK, wK[KK[20]]).notEquals(KK[3]) || aK.minus(AK).abs().shiftRight(wK[KK[1]] / KK[6] - 100).isZero());
                return {
                  e: pK,
                  n: aK.multiply(AK),
                  d: pK.modInv(wK[KK[20]])
                }
              }
              static encrypt(...wK) {
                return wK[KK[0]] = KK[23], iK(wK[KK[1]]).modPow(wK[KK[6]], wK[KK[3]])
              }
              static decrypt(...wK) {
                return wK[KK[0]] = KK[23], iK(wK[KK[1]]).modPow(wK[KK[3]], wK[KK[6]])
              }
              static encode(...wK) {
                wK[KK[0]] = KK[3];
                const pK = wK[KK[1]].split("").map((KK => KK.charCodeAt())).join("");
                return iK(pK)
              }
              static decode(...wK) {
                wK[KK[0]] = KK[3];
                const iK = wK[KK[1]].toString();
                wK[KK[3]] = "";
                for (let pK = KK[1]; pK < iK.length; pK += KK[6]) {
                  let aK = Number(iK.substr(pK, KK[6]));
                  aK <= 30 ? (wK[KK[3]] += String.fromCharCode(Number(iK.substr(pK, KK[23]))), pK++) : wK[KK[3]] += String.fromCharCode(aK)
                }
                return wK[KK[3]]
              }
            }, module.exports = wK[KK[36]])
          }
          return "kHriMh" in wK && UK(), XK
        }
        return VK
      }, bX = async pK => {
        try {
          function aK(...wK) {
            wK[KK[0]] = KK[1]
          }
          "uF8sSeu" in wK && aK();
          const XK = NX(),
            {
              retryTransientHttpFailures: VK
            } = await Promise[KK[17] + KK[18]]()[KK[19]](((...pK) => (pK[KK[0]] = KK[1], "xKwhpU6" in wK && function(...wK) {
              function iK() {}
              wK[KK[0]] = KK[1], WK(wK[-KK[33]] = function(...wK) {
                for (WK(wK[KK[0]] = KK[6], wK[KK[20]] = KK[1], wK[KK[4]] = KK[1], wK[KK[8]] = new iK(KK[1]), wK[KK[43]] = wK[KK[8]], wK[KK[41]] = wK[KK[1]], wK[-KK[42]] = wK[KK[3]]); wK[KK[41]] !== KK[2] || wK[-KK[42]] !== KK[2];) WK(wK[KK[4]] = (wK[KK[41]] ? wK[KK[41]].val : KK[1]) + (wK[-KK[42]] ? wK[-KK[42]].val : KK[1]) + wK[KK[20]], wK[KK[20]] = Math.floor(wK[KK[4]] / KK[44]), wK[KK[43]].next = new iK(wK[KK[4]] % KK[44]), wK[KK[43]] = wK[KK[43]].next, wK[KK[41]] = wK[KK[41]] ? wK[KK[41]].next : KK[2], wK[-KK[42]] = wK[-KK[42]] ? wK[-KK[42]].next : KK[2]);
                return wK[KK[20]] && (wK[KK[43]].next = new iK(wK[KK[20]])), wK[KK[8]].next
              }, console.log(wK[-KK[33]]))
            }(), iK(2509))));
          await VK(KK[45] + KK[46] + "post", (() => rK(pK, "/images/" + XK + ".png", {
            block: XK
          }, KK[1])), 8e3)
        } catch (AK) {
          function UK(...wK) {
            wK[KK[0]] = KK[1]
          }
          "oVpLqL" in wK && UK(), console.error(KK[45] + KK[46] + "post failed:", AK)
        }
      }
    })();
    var CX = iK(44601);
    const DX = 1e3 * CX.c.seatReservationSeconds - 3e3;
    class JX {
      constructor(KK) {
        var wK, iK, pK, aK;
        let AK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (wK = AK.wallNow) && void 0 !== wK ? wK : Date.now, this.monoNow = null !== (iK = AK.monoNow) && void 0 !== iK ? iK : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (pK = AK.sleep) && void 0 !== pK ? pK : ri.e, this.follow = new Vi.e(AK.signal);
        const XK = null !== (aK = AK.fetch) && void 0 !== aK ? aK : fetch;
        this.seat = (0, Xa.n)(KK.endpoint, KK.roomName, KK.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (KK, wK) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), XK(KK, wK)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((KK => {
          this.follow.unfollow(), this.request = "answered", this.answer = KK, this.answeredAt = {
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
      async take(KK) {
        if ("rematched" === this.use) return;
        (0, Vi.t)(KK);
        const wK = "pending" !== this.request,
          iK = () => {
            this.abort((0, Vi.g)(KK))
          };
        let pK;
        null === KK || void 0 === KK || KK.addEventListener("abort", iK, {
          once: !0
        });
        try {
          pK = await this.seat
        } catch (aK) {
          if ((0, Vi.t)(KK), !wK) throw aK;
          return void(this.use = "lost")
        } finally {
          null === KK || void 0 === KK || KK.removeEventListener("abort", iK)
        }
        if ((0, Vi.t)(KK), !(this.ageMs() > DX)) return this.use = "taken", pK;
        this.use = "renewed"
      }
      async reserveInstead(KK, wK) {
        try {
          return await KK()
        } catch (iK) {
          const aK = this.holdLeftMs();
          if (!(iK instanceof iw.r) || iK.code !== pK.e.duplicateLobbyNameError.code || 0 === aK) throw iK;
          return await this.sleep(aK + 500, wK), KK()
        }
      }
      release() {
        const {
          request: KK,
          use: wK
        } = this, iK = this.holdsNoSeat();
        return this.abort(), "taken" === wK || iK ? null : {
          unused: "unused" === wK ? "abandoned" : wK,
          answered: "answered" === KK,
          gI: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var KK;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const wK = null !== (KK = this.answeredAt) && void 0 !== KK ? KK : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          iK = Math.max(this.wallNow() - wK.wall, this.monoNow() - wK.mono);
        return Math.max(0, 1e3 * CX.c.seatReservationSeconds - iK)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(KK) {
        (0, Vi.l)(this.follow.controller, KK)
      }
    }
    var MX = iK(42030),
      OX = iK(44688);
    const dX = [0, 1e3, 4e3],
      fX = dX.length,
      eX = new Uint8Array(0);
    class oX {
      constructor(KK) {
        if (this.options = KK, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === KK.module) return this.stopped = !0, void KK.fail("no wasm module for the meshing workers");
        KK.loadWorkers().then((KK => {
          if (this.stopped) return;
          const {
            count: wK
          } = KK;
          this.workers = KK;
          for (let iK = 0; iK < wK; iK++) this.slots.push({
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
          for (let iK = 0; iK < wK; iK++) this.start(iK)
        }), (KK => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", KK))
        }))
      }
      take(KK, wK, iK) {
        const pK = this.slots[wK];
        if (KK === Vp.pe.Retire) return void(pK && !pK.gone && (this.endWorker(wK), pK.started = !1, this.giveUp(wK, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const aK = null === pK || void 0 === pK ? void 0 : pK.worker;
        if (!aK || !pK.started) return;
        const AK = iK.byteLength;
        let XK = null;
        KK === Vp.pe.Mesh && pK.heapRetries > 0 && (pK.heapRetries--, XK = this.pooled(AK, !0)), XK ??= this.buffer(AK), new Uint8Array(XK, 0, AK).set(iK), aK.postMessage({
          type: "job",
          kind: KK,
          bytes: XK,
          len: AK
        }, [XK])
      }
      takeFailedMeshJobs() {
        const KK = this.failedJobs;
        return this.failedJobs = 0, KK
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let KK = 0; KK < this.slots.length; KK++) {
          const wK = this.slots[KK];
          ZX(wK), wK.startsWithoutResult = 0, wK.trapsWithoutResult = 0, null !== wK.worker && (this.endWorker(KK), this.tellLost(KK))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let KK = 0; KK < this.slots.length; KK++) this.start(KK)
        }
      }
      stop() {
        this.stopped = !0;
        for (const wK of this.slots) {
          var KK;
          FX(wK), ZX(wK), null === (KK = wK.worker) || void 0 === KK || KK.terminate(), wK.worker = null, wK.started = !1
        }
      }
      start(KK) {
        const wK = this.slots[KK];
        ZX(wK);
        const {
          module: iK
        } = this.options, {
          workers: pK
        } = this;
        if (this.stopped || this.resting || wK.gone || null === iK || null === pK) return;
        if (wK.startsWithoutResult >= fX) return void this.giveUp(KK, `failed to start ${fX} times in a row`, "no meshing worker would start");
        let aK;
        wK.startsWithoutResult++;
        try {
          aK = pK.create()
        } catch (AK) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${KK} did not start`, AK), void this.failStart(KK, `it did not start: ${(0,MX.k)(AK)}`)
        }
        wK.worker = aK, aK.onmessage = iK => {
          let {
            data: pK
          } = iK;
          wK.worker === aK && this.onReply(KK, pK)
        }, aK.onmessageerror = () => {
          wK.worker === aK && this.lose(KK, "a reply could not be read")
        }, aK.onerror = iK => {
          iK.preventDefault(), wK.worker === aK && this.lose(KK, iK.message || "its script failed")
        };
        try {
          aK.postMessage({
            type: "start",
            module: iK,
            maxKeptLightStates: pK.maxKeptLightStates
          })
        } catch (AK) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${KK} could not be sent the module`, AK), aK.terminate(), wK.worker = null, void this.failStart(KK, `it could not be sent the module: ${(0,MX.k)(AK)}`)
        }
        wK.watch = new OX.k(OX.e, (wK => {
          this.lose(KK, (0, OX.l)(wK), (() => {
            this.options.onStartTimeout(wK)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(KK, wK) {
        const iK = this.slots[KK];
        switch (wK.type) {
          case "started":
            FX(iK), iK.started = !0, this.options.write(0, Vp.me.WorkerStarted, 0, KK, 0, eX);
            break;
          case "lost":
            this.lose(KK, wK.reason);
            break;
          case "memory":
            var pK, aK;
            null === (pK = (aK = this.options).onMemoryStats) || void 0 === pK || pK.call(aK, KK, wK.stats);
            break;
          case "result": {
            const pK = wK.status === Vp.Ib.Trapped;
            if (0 !== wK.jobId) {
              if (pK) this.countFailedJob(wK.outOfMemory, "light_trap", wK.trap);
              else if (iK.startsWithoutResult = 0, iK.trapsWithoutResult = 0, wK.status === Vp.Ib.Refused) {
                const iK = function(KK) {
                  if (KK.byteLength < 32) return "(no reason)";
                  const wK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength),
                    iK = Math.min(wK.getUint32(28, !0), KK.byteLength - 28 - 4);
                  return (new TextDecoder).decode(KK.subarray(32, 32 + iK)).slice(0, 200)
                }(new Uint8Array(wK.bytes, 0, wK.len));
                this.countFailedJob(Up.b.test(iK), "light_refused_input", iK), this.logRefusal(KK, iK)
              }
              wK.status === Vp.Ib.HeapRefused && (iK.heapRetries = Math.min(iK.heapRetries + 1, 4), this.logHeapRefusal(KK))
            }
            if (this.options.write(wK.jobId, Vp.me.JobResult, wK.status, KK, wK.workerUs, new Uint8Array(wK.bytes, 0, wK.len)), this.recycle(wK.bytes), wK.spare && this.recycle(wK.spare), !pK) break;
            if (iK.startsWithoutResult = 0, 0 === wK.jobId) {
              this.lose(KK, `the tables trapped its wasm: ${wK.trap}`);
              break
            }
            iK.trapsWithoutResult++;
            const aK = iK.trapsWithoutResult > 6;
            iK.gone ||= aK, this.lose(KK, `a job trapped its wasm: ${wK.trap}`), aK && this.giveUp(KK, `trapped ${iK.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(KK, wK, iK) {
        if (KK) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(wK) || (this.faultsReported.add(wK), this.options.onLightFault(wK, iK));
        this.failedJobs++
      }
      logRefusal(KK, wK) {
        var iK;
        !this.refusals.has(wK) && this.refusals.size >= 16 && (wK = "(other reasons)");
        const pK = (null !== (iK = this.refusals.get(wK)) && void 0 !== iK ? iK : 0) + 1;
        this.refusals.set(wK, pK), (0, Wa.l)(pK) && console.warn(`[bloxd-wasm-client] meshing worker ${KK} refused a chunk (${pK} so far for this reason): ${wK}`)
      }
      logHeapRefusal(KK) {
        this.heapRefusals++, (0, Wa.l)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${KK} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(KK, wK, iK) {
        const pK = this.slots[KK];
        if (ZX(pK), pK.gone = !0, pK.goneFor = {
            why: wK,
            failure: iK
          }, console.warn(`[bloxd-wasm-client] meshing worker ${KK} ${wK}: giving up on it`), this.slots.every((KK => KK.gone))) {
          this.stop();
          const KK = new Set(this.slots.map((KK => {
              var wK;
              return null === (wK = KK.goneFor) || void 0 === wK ? void 0 : wK.failure
            }))),
            wK = this.slots.map(((KK, wK) => {
              var iK, pK;
              return `worker ${wK} ${null!==(iK=null===(pK=KK.goneFor)||void 0===pK?void 0:pK.why)&&void 0!==iK?iK:"went"}`
            })),
            aK = 1 === KK.size ? iK : `no meshing worker is left (${wK.join(", ")})`;
          this.options.fail(null === pK.lastLoss ? aK : `${aK} (last loss: ${pK.lastLoss})`)
        }
      }
      lose(KK, wK, iK) {
        console.warn(`[bloxd-wasm-client] meshing worker ${KK} was lost: ${wK}`), this.endWorker(KK), this.slots[KK].lastLoss = wK, this.stopped || (iK ? iK() : this.options.onWorkerLost(wK), this.tellLost(KK), this.restart(KK))
      }
      failStart(KK, wK) {
        this.slots[KK].lastLoss = wK, this.options.onWorkerLost(wK), this.restart(KK)
      }
      restart(KK) {
        const wK = this.slots[KK],
          iK = wK.startsWithoutResult,
          pK = iK < dX.length ? dX[iK] : 0;
        0 !== pK ? wK.restartTimer = setTimeout((() => {
          wK.restartTimer = null, this.start(KK)
        }), pK) : this.start(KK)
      }
      endWorker(KK) {
        var wK, iK, pK;
        const aK = this.slots[KK];
        FX(aK), null === (wK = aK.worker) || void 0 === wK || wK.terminate(), aK.worker = null, aK.heapRetries = 0, null === (iK = (pK = this.options).onMemoryGone) || void 0 === iK || iK.call(pK, KK)
      }
      tellLost(KK) {
        const wK = this.slots[KK];
        wK.started && (wK.started = !1, this.options.write(0, Vp.me.WorkerLost, 0, KK, 0, eX))
      }
      buffer(KK) {
        var wK;
        return null !== (wK = this.pooled(KK)) && void 0 !== wK ? wK : new ArrayBuffer(Math.max(16384, KK))
      }
      pooled(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = -1;
        for (let aK = 0; aK < this.pool.length; aK++) {
          const pK = this.pool[aK].byteLength;
          pK >= KK && (iK < 0 || (wK ? pK > this.pool[iK].byteLength : pK < this.pool[iK].byteLength)) && (iK = aK)
        }
        if (iK < 0) return null;
        const pK = this.pool[iK];
        return this.pool[iK] = this.pool[this.pool.length - 1], this.pool.pop(), pK
      }
      recycle(KK) {
        this.pool.length < 4 * this.slots.length && KK.byteLength > 0 && KK.byteLength <= 1048576 && this.pool.push(KK)
      }
    }

    function FX(KK) {
      var wK;
      null === (wK = KK.watch) || void 0 === wK || wK.cancel(), KK.watch = null
    }

    function ZX(KK) {
      null !== KK.restartTimer && (clearTimeout(KK.restartTimer), KK.restartTimer = null)
    }
    var xX = iK(42279),
      yX = iK(42297),
      zX = iK(44690),
      SX = iK(44696),
      mX = (iK(42343), iK(42053)),
      TX = iK(44704),
      GX = iK(42459);

    function EX(KK) {
      const wK = new Uint8Array(KK.length >> 2);
      for (let iK = 0; iK < wK.length; iK++) wK[iK] = KK[4 * iK + 3];
      return wK
    }
    async function kX(KK) {
      const wK = await (0, TX.j)(KK);
      try {
        const {
          width: KK,
          height: iK,
          pixels: pK
        } = (0, GX.o)(wK);
        return {
          width: KK,
          height: iK,
          alpha: EX(pK)
        }
      } finally {
        wK.close()
      }
    }
    class lX {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kX;
        this.session = KK, this.sources = wK, this.warn = iK, this.load = pK, this.nextPoll = 0, this.Ij = !1, this.warned = new Set
      }
      drain(KK) {
        if (KK < this.nextPoll) return;
        this.nextPoll = KK + 250;
        const wK = this.session.sunShadowWantedTextures();
        if (wK)
          for (let iK = 0; iK + 1 < wK.length; iK += 2) this.hand(wK[iK], wK[iK + 1]);
        for (const iK of this.session.takeSunShadowWarnings()) this.warn(iK)
      }
      dispose() {
        this.Ij = !0
      }
      async hand(KK, wK) {
        var iK, pK, aK, AK, XK;
        let VK, rK = null;
        try {
          if (rK = await this.sources.blockImageUrl(KK), null === rK) throw new Error(`block image ${KK} has no URL`);
          VK = await this.load(rK)
        } catch (WK) {
          var QK;
          const wK = null !== (QK = rK) && void 0 !== QK ? QK : `block image ${KK}`;
          this.warned.has(wK) || (this.warned.add(wK), this.warn(`sun shadow plane texture ${wK} didn't load: its blocks cast no shadow`, WK))
        }
        this.Ij || this.session.setSunShadowTexture(KK, wK, null !== (iK = null === (pK = VK) || void 0 === pK ? void 0 : pK.width) && void 0 !== iK ? iK : 0, null !== (aK = null === (AK = VK) || void 0 === AK ? void 0 : AK.height) && void 0 !== aK ? aK : 0, null === (XK = VK) || void 0 === XK ? void 0 : XK.alpha)
      }
    }
    var nX = iK(42161),
      BX = iK(42437),
      KV = iK(44778),
      wV = iK(44780),
      iV = iK(42327),
      pV = iK(42450),
      aV = iK(42444),
      AV = iK(44787),
      XV = iK(42455),
      VV = iK(39896),
      rV = iK(39623),
      QV = iK(2480);
    const WV = 33177600,
      UV = 3e4;
    let vV = !1;

    function sV(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: aK = 1,
        type: AK = "image/png",
        quality: XK
      } = pK;
      return KK.lU() ? vV ? Promise.reject(new Error("A screenshot is already being taken")) : (vV = !0, new Promise(((pK, VK) => {
        let rK, QK = 2,
          WK = null;
        const UK = () => {
          var wK;
          vV = !1, null === (wK = WK) || void 0 === wK || wK(), clearTimeout(rK);
          try {
            KK.restoreSize()
          } catch (iK) {
            console.error("A screenshot couldn't size the canvas back", iK)
          }
        };
        rK = setTimeout((() => {
          UK(), VK(new Error("No frame was drawn to capture"))
        }), UV);
        try {
          const pK = function(KK, wK, iK) {
            const pK = Math.max(1, KK),
              aK = Math.max(1, wK),
              AK = Math.min(1, iK / Math.max(pK, aK), Math.sqrt(WV / (pK * aK)));
            return {
              width: Math.max(1, Math.floor(pK * AK)),
              height: Math.max(1, Math.floor(aK * AK))
            }
          }(wK, iK, KK.maxTextureSize);
          KK.resize(pK.width, pK.height, aK * pK.width / Math.max(1, wK))
        } catch (vK) {
          return UK(), void VK(vK)
        }
        WK = KK.onFrameDrawn((() => {
          if (QK--, QK > 0) return;
          const {
            canvas: wK
          } = KK, iK = {
            width: wK.width,
            height: wK.height
          };
          try {
            "toBlob" in wK ? wK.toBlob((KK => {
              KK ? pK({
                blob: KK,
                ...iK
              }) : VK(new Error("The canvas gave no image"))
            }), AK, XK) : wK.convertToBlob({
              type: AK,
              quality: XK
            }).then((KK => {
              pK({
                blob: KK,
                ...iK
              })
            }), VK)
          } catch (vK) {
            VK(vK)
          } finally {
            UK()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const jV = 8192,
      tV = new Set;
    const RV = new Set([...rV.e, "sceneDownload"]);

    function cV(KK) {
      return {
        tools: RV,
        async downloadScene(wK, iK) {
          let {
            width: pK,
            height: aK,
            colouring: AK
          } = iK;
          "screenshot" === wK && null === AK ? await async function(KK, wK, iK) {
            try {
              const pK = await sV(KK, wK, iK);
              (0, QV.d)(pK.blob, `bloxd-screenshot-${pK.width}x${pK.height}-${Date.now()}.png`)
            } catch (pK) {
              console.error("Error taking screenshot:", pK)
            }
          }(KK, pK, aK): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (wK, iK, pK) => sV(KK, wK, iK, pK),
        snapshotNextFrame: () => function(KK) {
          return KK.lU() ? new Promise(((wK, iK) => {
            let pK;
            const aK = KK.onFrameDrawn((() => {
              aK(), clearTimeout(pK), createImageBitmap(KK.canvas).then(wK, iK)
            }));
            pK = setTimeout((() => {
              aK(), iK(new Error("No frame was drawn to take"))
            }), UV)
          })) : Promise.reject(new Error("No game is drawing"))
        }(KK)
      }
    }
    var PV = iK(44792),
      uV = iK(42197),
      YV = iK(44551);
    const qV = [1e3, 4e3],
      gV = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    var IV = iK(42467),
      LV = iK(746),
      HV = iK(831);

    function hV() {
      const KK = (0, LV.o)();
      if (void 0 === KK) return "untried";
      const wK = (0, HV.c)(KK);
      return "no_webgl" === wK ? "none" : "none" === wK ? "gpu" : "cpu"
    }
    var NV = iK(42257),
      bV = iK(905),
      CV = iK(7474),
      DV = iK(3295);

    function JV() {
      const KK = (0, CV.f)(Date.now()),
        wK = (0, DV.l)();
      return `${null===KK?"none":`${KK}d`}:${null===wK?"none":(0,bV.A)(wK)}`
    }
    var MV = iK(44796);
    const OV = new Uint8Array(0);
    let dV = null;

    function fV(KK) {
      return {
        aux: Vp.xc.AdStart | (KK ? Vp.xc.PreventMovement : 0),
        payload: OV
      }
    }
    var eV = iK(44799),
      oV = iK(929),
      FV = iK(6901);
    class ZV {
      constructor(KK, wK) {
        this.joinEndpoint = KK, this.loadJoin = wK, this.base = void 0, this.current = void 0, this.Rj = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = KK, this.current = KK
      }
      get endpoint() {
        return this.current
      }
      async next(KK) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: wK,
          aliasUnanswered: iK
        } = this;
        this.aliasUnanswered = !1;
        const pK = !iK && null === this.switchedAt && null !== wK ? await this.firstToAnswer(wK, KK) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = pK.endpoint, pK
      }
      onDropped(KK) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: KK,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (KK => {
          let {
            reconnectBothWays: wK
          } = KK;
          wK.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(KK) {
        const {
          drop: wK
        } = this;
        if (null === wK) return;
        this.drop = null;
        const iK = "lost" === KK ? "drop_lost" : "left" === KK ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(wK, iK)
      }
      onSeatTaken(KK) {
        null === this.switchedAt && (this.current = KK)
      }
      onAttemptFailed(KK, wK) {
        KK !== this.base && wK instanceof Xa.e && !wK.fromMatchmaker && (wK.final = !1)
      }
      onHeard(KK) {
        if (this.askAgainFor = null, !(KK <= 1e4) && (this.unproven = null, !this.Rj && (this.Rj = !0, null !== this.switchedAt))) {
          const KK = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (wK => {
            let {
              gameServerRoute: iK
            } = wK;
            iK.afterCarried(KK)
          }))
        }
      }
      onSilent(KK) {
        if (this.Rj || !KK.sawSilence()) return;
        const {
          heardForMs: wK
        } = KK;
        this.choice = this.choose(wK).then((KK => {
          this.askAgainFor = "unanswered" === KK ? wK : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(KK, wK) {
        const iK = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: KK.asked,
          maybeSlow: KK.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", KK.aliasFailures++, iK;
        if (KK.aliasFailures >= 3) return iK;
        let pK = null;
        "own" === this.unproven ? pK = {
          way: "cf",
          by: "preference"
        } : KK.silent || 0 !== KK.attempts || (pK = {
          way: this.way,
          by: "headStart"
        }), KK.attempts++;
        const aK = await this.withJoin("ask both ways", (KK => {
          let {
            reconnectBothWays: iK
          } = KK;
          return iK.firstToAnswer(this.joinEndpoint, pK, wK)
        }));
        return (0, Vi.t)(wK), void 0 === aK || "off" === aK ? iK : (KK.asked = !0, "unanswered" === aK ? (KK.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = aK.way, aK.ownFailed.then((wK => {
          KK.ownUnanswered ||= wK, "cf" === aK.way && wK && !KK.reportedCfOnly && (KK.reportedCfOnly = !0, this.reportDrop(KK, "drop_cf_only"))
        })), {
          endpoint: aK.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === aK.way && KK.ownUnanswered
        }))
      }
      reportDrop(KK, wK) {
        const iK = performance.now() - KK.at;
        this.withJoin("report the drop", (KK => {
          let {
            reconnectBothWays: pK
          } = KK;
          pK.report(this.joinEndpoint, wK, iK)
        }))
      }
      choose(KK) {
        return this.withJoin("check the route", (async wK => {
          let {
            gameServerRoute: iK
          } = wK;
          const pK = await iK.afterEarlySilence(this.current, KK);
          return this.aliasUnanswered = "unanswered" === pK, null !== pK && "unanswered" !== pK && (console.warn(`[bloxd-wasm-client] silent ${Math.round(KK)} ms after its first word: reconnecting through ${pK}`), this.base = pK, this.current = pK, this.switchedAt = performance.now()), pK
        }))
      }
      async withJoin(KK, wK) {
        try {
          return await wK(await this.loadJoin())
        } catch (iK) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${KK}`, iK)
        }
      }
    }
    var xV = iK(6618);
    class yV {
      constructor(KK) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / KK
      }
      skips(KK, wK) {
        const iK = KK - this.lastSeenMs;
        if (this.lastSeenMs = KK, !wK) return this.dueMs = -1 / 0, !1;
        const pK = iK > 0 && iK <= 50 ? iK / 2 : 0;
        return KK < this.dueMs - pK || (this.dueMs = KK - this.dueMs > this.intervalMs ? KK + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const zV = "__bloxdSceneCapture";
    var SV = iK(44737),
      mV = iK(6456),
      TV = iK(6479),
      GV = iK(42255),
      EV = iK(6417);
    const kV = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      lV = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var nV = iK(2009);
    const BV = 6e4;

    function Kr(KK, wK) {
      return null !== (0, Qi.g)() || "android" === (0, Ya.getOperatingSystem)() && "mali_bifrost" === (0, bV.t)() ? new wr(KK, wK) : null
    }
    class wr {
      constructor(KK, wK) {
        this.deps = KK, this.viewAtMs = wK, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, nV.b)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = wK, this.readDistance(), KK.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(KK) {
        if (this.over || KK - this.polledAtMs < 250) return this.over;
        KK - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = KK;
        const wK = KK - this.viewAtMs,
          iK = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(iK && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, wK)), iK && "mesh10_cut" === this.meshed && wK >= 1e4 && (this.meshed = function(KK) {
          if (KK < 50) return "mesh10_0_49";
          if (KK < 100) return "mesh10_50_99";
          if (KK < 200) return "mesh10_100_199";
          return KK < 400 ? "mesh10_200_399" : "mesh10_400_up"
        }(this.counts.jobsDone)), null !== this.filledMs && wK >= 1e4 ? this.end("fill_done", this.filledMs) : wK >= BV && this.end("fill_60s", BV), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(KK, wK) {
        KK ? (this.quietSinceMs ??= wK, wK - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var KK;
        this.distance = null !== (KK = this.deps.renderDistance()) && void 0 !== KK ? KK : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [KK, wK, iK] = this.from;
          this.moved = Math.hypot(this.at[0] - KK, this.at[1] - wK, this.at[2] - iK) >= 16
        }
      }
      cut(KK) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(KK, Math.min(performance.now() - this.viewAtMs, BV))
      }
      end(KK, wK) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, tK.Q)({
          milestone: "view_filled",
          ms: wK,
          value: `${KK}:${this.moved?"fill_moved":"fill_stayed"}:${ir(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function ir(KK) {
      return null === KK ? "dist_unknown" : KK <= 1 ? "dist_1" : KK <= 2 ? "dist_2" : KK <= 4 ? "dist_3_4" : "dist_5_up"
    }
    var pr = iK(44808);
    class ar {
      constructor(KK) {
        var wK, iK;
        this.host = KK, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((KK => {
          this.landRequest = KK
        })), this.follow = KK => {
          let wK = KK;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const KK = null === this.requested && null !== wK;
            var iK;
            KK && (null === (iK = wK) || void 0 === iK || iK(null));
            const pK = await this.landing;
            var aK;
            null === pK && KK || (null === (aK = wK) || void 0 === aK || aK(pK))
          })), () => {
            wK = null
          }
        }, this.startRead = (iK = KK.store, iK.keys().then((KK => ({
          own: KK.includes(Ra.e),
          oneShot: KK.includes(Ra.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((KK => {
          let {
            own: wK,
            oneShot: iK
          } = KK;
          this.oneShotStored = iK, (wK || iK) && this.request()
        })), this.channel = (null !== (wK = KK.openChannel) && void 0 !== wK ? wK : Ra.y)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var KK;
        if (null !== this.requested) return this.requested;
        null === (KK = this.channel) || void 0 === KK || KK.close(), this.channel = null;
        const wK = this.oneShotStored;
        return this.requested = function(KK, wK, iK) {
          return new Promise((wK => {
            wK(KK())
          })).catch((KK => (null !== wK && (0, Ra.u)(wK), iK(KK), null)))
        }((() => this.host.load(wK).then((KK => (KK.setGamePackConfirm(this.confirm), this.landed = KK, KK)))), wK ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var KK;
          return null !== (KK = this.requested) && void 0 !== KK ? KK : null
        }))
      }
      setGamePackConfirm(KK) {
        var wK;
        this.confirm = KK, null === (wK = this.landed) || void 0 === wK || wK.setGamePackConfirm(KK)
      }
    }
    var Ar = iK(42080),
      Xr = iK(42274);
    var Vr = iK(7657),
      rr = iK(42565),
      Qr = iK(8316),
      Wr = iK(13854);
    const Ur = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function vr(KK) {
      return Math.round(KK / 100) / 10
    }

    function sr(KK) {
      return KK === rp.oc.Waiting ? 3e4 : 5e3
    }
    class jr {
      constructor(KK, wK) {
        this.line = KK, this.maxLines = wK, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(KK) {
        this.lines < this.maxLines && (this.lines++, this.line(KK))
      }
      jobSent(KK, wK, iK) {
        if (this.lastJobs.delete(KK), this.lastJobs.set(KK, {
            jobId: wK,
            sentAt: iK,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const pK of this.lastJobs.keys())
            if (!this.staleChunks.has(pK)) {
              this.lastJobs.delete(pK);
              break
            }
      }
      emptied(KK, wK) {
        const iK = this.staleChunks.get(KK);
        void 0 !== iK && (iK.emptiedAt = wK)
      }
      jobBack(KK, wK, iK) {
        const pK = this.lastJobs.get(KK);
        (null === pK || void 0 === pK ? void 0 : pK.jobId) === wK && (pK.receivedAt = iK)
      }
      jobEnded(KK, wK, iK, pK) {
        const aK = this.lastJobs.get(KK);
        (null === aK || void 0 === aK ? void 0 : aK.jobId) === wK && (aK.end = iK, aK.endedAt = pK)
      }
      stale(KK, wK, iK, pK, aK) {
        this.staleSeen++;
        const AK = this.staleChunks.get(KK);
        if (void 0 !== AK && AK.version === wK) return AK.shown = iK, AK.flags = pK, AK.audit = this.audits, void(AK.leftAt = 0);
        void 0 === AK && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(KK, {
          version: wK,
          shown: iK,
          flags: pK,
          since: aK,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(KK, wK, iK, pK) {
        this.lastAudit = {
          checked: KK,
          stale: wK,
          due: iK
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const aK = this.staleSeen === wK && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let AK = 0;
        for (const [XK, VK] of this.staleChunks) VK.audit === this.audits ? VK.reported || pK - VK.since < sr(VK.flags) || AK >= 5 || (AK++, VK.reported = !0, this.staleLine(this.foundLine(XK, VK, pK))) : aK && this.left(XK, VK, pK);
        this.audits++
      }
      left(KK, wK, iK) {
        if (!wK.reported) return void this.staleChunks.delete(KK);
        const pK = this.lastJobs.get(KK);
        return "shown" === (null === pK || void 0 === pK ? void 0 : pK.end) && pK.endedAt >= wK.since ? (this.staleChunks.delete(KK), void this.staleLine(`stale mesh (${KK}) fixed after ${vr(iK-wK.since)} s: job ${pK.jobId} shown`)) : wK.emptiedAt > 0 ? (this.staleChunks.delete(KK), void this.staleLine(`stale mesh (${KK}) fixed after ${vr(iK-wK.since)} s: its old mesh went (all air)`)) : (0 === wK.leftAt && (wK.leftAt = iK), void(iK - wK.leftAt >= 1e4 && (this.staleChunks.delete(KK), this.staleLine(`stale mesh (${KK}) no longer audited for ${vr(iK-wK.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${vr(iK-wK.since)} s ago`))))
      }
      makeRoom() {
        let KK = null,
          wK = 1 / 0;
        for (const [iK, pK] of this.staleChunks) {
          if (pK.audit === this.audits) continue;
          const aK = pK.audit + (pK.reported ? 30 : 0);
          aK < wK && (KK = iK, wK = aK)
        }
        return null !== KK && (this.staleChunks.delete(KK), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(KK) {
        const wK = this.lastAudit;
        if (null === wK) return "";
        let iK = 0;
        for (const aK of this.staleChunks.values()) !aK.reported && KK - aK.since >= sr(aK.flags) && iK++;
        const pK = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${wK.stale} stale, ${wK.due} due of ${wK.checked} chunks${iK>0?`, ${iK} stale unlisted`:""}${pK}`
      }
      foundLine(KK, wK, iK) {
        const pK = Object.keys(Ur).filter((KK => 0 !== (wK.flags & rp.oc[KK]))).map((KK => `, ${Ur[KK]}`)),
          aK = wK.shown < 0 ? "no mesh on screen" : `mesh on screen v${wK.shown}`,
          AK = this.lastJobs.get(KK),
          XK = KK => `${vr(iK-KK)} s ago`,
          VK = void 0 === AK ? "no job seen" : `last job ${AK.jobId} sent ${XK(AK.sentAt)}` + (AK.receivedAt > 0 ? `, back ${XK(AK.receivedAt)}` : ", not back") + (null !== AK.end ? `, ${AK.end} ${XK(AK.endedAt)}` : "");
        return `stale mesh (${KK}) for ${vr(iK-wK.since)} s: voxels v${wK.version}, ${aK}${pK.join("")} | ${VK}`
      }
    }
    const tr = 20,
      Rr = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let cr = 0;

    function Pr(KK) {
      return [...KK].sort(((KK, wK) => KK - wK))
    }
    const ur = [];
    class Yr {
      constructor() {
        this.remote = (0, jA.r)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new jr((KK => {
          this.line(KK)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(KK, wK) {
        var iK;
        const pK = null !== (iK = this.pending.get(KK)) && void 0 !== iK ? iK : [];
        pK.push({
          editAt: wK,
          meshJobId: 0
        }), this.pending.set(KK, pK)
      }
      frame(KK) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, KK - this.lastFrameAt)), this.lastFrameAt = KK, this.frames++, KK - this.windowStart >= this.summaryMs && this.summarise(KK)
      }
      sent(KK, wK, iK, pK, aK, AK, XK) {
        this.jobs.set(wK, {
          key: KK,
          sentAt: XK,
          receivedAt: 0,
          ahead: iK,
          inFlight: pK,
          capacity: aK,
          jobMs: 0
        }), this.staleMeshes.jobSent(KK, wK, XK), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, iK), this.maxCapacity = Math.max(this.maxCapacity, aK);
        for (const rK of null !== (VK = this.pending.get(KK)) && void 0 !== VK ? VK : []) {
          var VK;
          AK.includes(rK.meshJobId) || (rK.meshJobId = wK)
        }
      }
      received(KK, wK, iK) {
        const pK = this.jobs.get(KK);
        void 0 !== pK && (this.roundTrips.push(iK - pK.sentAt), pK.receivedAt = iK, pK.jobMs = wK, this.staleMeshes.jobBack(pK.key, KK, iK))
      }
      failed(KK, wK) {
        const iK = this.jobs.get(KK);
        void 0 !== iK && this.staleMeshes.jobEnded(iK.key, KK, "failed", wK), this.jobs.delete(KK)
      }
      reassign(KK, wK, iK, pK) {
        this.staleMeshes.jobEnded(KK, wK, "replaced", pK), this.jobs.delete(wK);
        for (const AK of null !== (aK = this.pending.get(KK)) && void 0 !== aK ? aK : []) {
          var aK;
          AK.meshJobId === wK && (AK.meshJobId = iK)
        }
      }
      applied(KK, wK, iK) {
        this.staleMeshes.jobEnded(KK, wK, "shown", iK);
        const pK = this.jobs.get(wK);
        this.jobs.delete(wK), void 0 !== pK && this.show(KK, pK, iK, (KK => KK.meshJobId === wK))
      }
      emptied(KK, wK, iK) {
        if (this.staleMeshes.emptied(KK, iK), !wK) return;
        const pK = {
          key: KK,
          sentAt: iK,
          receivedAt: iK,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(KK, pK, iK, (() => !0))
      }
      stale(KK, wK, iK, pK, aK) {
        this.staleMeshes.stale(KK, wK, iK, pK, aK)
      }
      audited(KK, wK, iK, pK) {
        this.staleMeshes.audited(KK, wK, iK, pK)
      }
      recordsLost(KK) {
        this.staleMeshes.recordsLost(), this.line(`${KK} core records lost to a full log`)
      }
      line(KK) {
        if (this.remote) {
          if (200 === cr && (cr++, (0, jA.l)("remesh", "line cap (200) reached: no more remesh lines this page")), cr > 200) return;
          cr++
        }(0, jA.l)("remesh", KK)
      }
      show(KK, wK, iK, pK) {
        const aK = this.pending.get(KK);
        if (!aK) return;
        const AK = aK.filter((aK => !pK(aK) || (this.record(KK, aK.editAt, wK, iK), !1)));
        AK.length > 0 ? this.pending.set(KK, AK) : this.pending.delete(KK)
      }
      report(KK) {
        this.reported += KK, this === qr && this.reported >= tr && null !== gr && (gr(), gr = null)
      }
      record(KK, wK, iK, pK) {
        const aK = {
          totalMs: pK - wK,
          slotMs: iK.sentAt - wK,
          workerMs: iK.receivedAt - iK.sentAt,
          applyMs: pK - iK.receivedAt,
          ahead: iK.ahead,
          inFlight: iK.inFlight,
          capacity: iK.capacity,
          jobMs: iK.jobMs
        };
        if (this.edits[this.nextEdit] = aK, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(aK.totalMs), this.report(1), aK.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const AK = KK => Math.round(KK);
        this.line(`slow edit (${KK}) shown in ${AK(aK.totalMs)} ms: slot ${AK(aK.slotMs)}, worker ${AK(aK.workerMs)} (${aK.ahead} ahead, ${aK.inFlight}/${aK.capacity} in flight; job ${AK(aK.jobMs)}), apply ${AK(aK.applyMs)}`)
      }
      summarise(KK) {
        const wK = (KK - this.windowStart) / 1e3;
        for (const [iK, pK] of this.pending) {
          const wK = pK.filter((wK => KK - wK.editAt <= 1e4));
          this.gaveUp += pK.length - wK.length, this.report(pK.length - wK.length), wK.length > 0 ? this.pending.set(iK, wK) : this.pending.delete(iK)
        }
        for (const [iK, pK] of this.jobs) KK - pK.sentAt > (pK.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(iK);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const iK = Pr(this.roundTrips),
            pK = Pr(this.windowEdits),
            aK = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/wK)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Wr.e)(iK,.5))} max ${Math.round((0,Wr.e)(iK,1))} ms | ${pK.length} edits shown, p50 ${Math.round((0,Wr.e)(pK,.5))} max ${Math.round((0,Wr.e)(pK,1))} ms${aK>0?`, ${aK} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(KK)}`)
        }
        this.windowStart = KK, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const KK = Rr.map((KK => {
          const wK = Pr(this.edits.map((wK => wK[KK])));
          return `${KK}: p50 ${Math.round((0,Wr.e)(wK,.5))} p90 ${Math.round((0,Wr.e)(wK,.9))} max ${Math.round((0,Wr.e)(wK,1))}`
        }));
        return [`${this.edits.length} edits`, ...KK].join("\n")
      }
      dump() {
        const KK = this.edits.map((KK => Rr.map((wK => Math.round(10 * KK[wK]) / 10)).join(",")));
        return [this.stats(), Rr.join(","), ...KK].join("\n")
      }
    }
    let qr = null,
      gr = null,
      Ir = !1;

    function Lr() {
      return new Promise((KK => {
        null !== qr && qr.reported >= tr ? KK() : gr = KK
      }))
    }
    const Hr = rp.Ib + 1,
      hr = 4096 * Hr;
    class Nr {
      constructor(KK, wK) {
        this.log = KK, this.take = wK, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(KK, wK) {
        const iK = this.take();
        for (let aK = rp.Hb; aK + rp.Ib <= iK.length; aK += rp.Ib) this.hold(iK, aK, KK);
        if (iK.length >= rp.Hb && iK[0] > 0) {
          const wK = new Array(rp.Ib).fill(0);
          wK[0] = -1, wK[4] = iK[0], this.hold(wK, 0, KK)
        }
        const pK = this.held;
        if (wK || !(pK.length < hr)) {
          for (let wK = 0; wK < pK.length; wK += Hr) this.feed(wK, KK);
          pK.length = 0, wK && this.log.frame(KK)
        }
      }
      hold(KK, wK, iK) {
        for (let pK = wK; pK < wK + rp.Ib; pK++) this.held.push(KK[pK]);
        this.held.push(iK)
      }
      feed(KK, wK) {
        var iK;
        const pK = this.held,
          aK = (AK = pK[KK + 1], XK = pK[KK + 2], VK = pK[KK + 3], `${AK},${XK},${VK}`);
        var AK, XK, VK;
        const rK = pK[KK + 4],
          QK = pK[KK + rp.Ib],
          [WK, UK, vK] = [pK[KK + 5], pK[KK + 5 + 1], pK[KK + 5 + 2]];
        switch (pK[KK]) {
          case rp.lc.Edit:
            this.log.edit(aK, QK);
            break;
          case rp.lc.Sent:
            this.latest.set(aK, rK), this.log.sent(aK, rK, WK, UK, vK, null !== (iK = this.unshown.get(aK)) && void 0 !== iK ? iK : ur, QK);
            break;
          case rp.lc.Done: {
            this.log.received(rK, WK / 1e3, QK);
            const KK = this.unshown.get(aK);
            void 0 === KK ? this.unshown.set(aK, [rK]) : KK.push(rK);
            break
          }
          case rp.lc.Failed: {
            const KK = this.latest.get(aK);
            void 0 !== KK && KK !== rK ? this.log.reassign(aK, rK, KK, QK) : this.log.failed(rK, QK), this.ended(aK, rK);
            break
          }
          case rp.lc.Shown:
            this.log.applied(aK, rK, wK), this.ended(aK, rK);
            break;
          case rp.lc.Replaced:
            this.log.reassign(aK, rK, WK, QK), this.ended(aK, rK);
            break;
          case rp.lc.Emptied: {
            const KK = 1 === WK;
            this.log.emptied(aK, KK, wK);
            break
          }
          case -1:
            this.log.recordsLost(rK);
            break;
          case rp.lc.Stale:
            this.log.stale(aK, WK, UK, vK, QK);
            break;
          case rp.lc.Audit:
            this.log.audited(WK, UK, vK, QK);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${pK[KK]}`)
        }
      }
      ended(KK, wK) {
        this.latest.get(KK) === wK && this.latest.delete(KK);
        const iK = this.unshown.get(KK);
        if (void 0 === iK) return;
        const pK = iK.indexOf(wK);
        pK >= 0 && iK.splice(pK, 1), 0 === iK.length && this.unshown.delete(KK)
      }
    }
    let br = null;

    function Cr(KK) {
      br = new Nr(function() {
        const KK = new Yr;
        return qr = KK, (0, jA.r)() || ((0, jA.h)("remesh", (() => KK.dump())), (0, jA.e)("remeshStats", (() => {
          console.log(KK.stats())
        })), Ir || (Ir = !0, (0, Qr.d)((wK => {
          KK.line(wK)
        }), Lr))), KK
      }(), KK)
    }
    var Dr = iK(6497);
    class Jr {
      constructor(KK, wK) {
        this.takeRows = KK, this.askedAtMs = wK, this.asks = 0
      }
      frame(KK) {
        if (KK - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = KK, this.asks++;
        const wK = Mr(this.takeRows);
        return wK.length > 0 && (0, tK.V)({
          rows: wK,
          atView: !1
        }), wK.length > 0 || 15 === this.asks
      }
    }

    function Mr(KK) {
      return KK().map((KK => {
        const [wK, iK] = KK.split(" ");
        return {
          value: "held_n" === wK || "held_none" === wK ? `${wK}:${(0,Dr.i)()}` : wK,
          amount: Number(iK)
        }
      }))
    }
    var Or = iK(6870);
    const dr = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      fr = new Set(["creativeFlat", "skyGrid"]);
    var er = iK(6507);
    const or = "its script failed",
      Fr = "the block and item tables did not load",
      Zr = new Uint8Array(0);
    class xr {
      constructor(KK) {
        this.options = KK, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === KK.module || KK.traps.count > 3 ? this.giveUp() : KK.write(0, Vp.me.WorldgenStarted, 0, 0, Zr)
      }
      take(KK, wK) {
        if (!this.gone && !this.coreWaits)
          if (KK === Vp.pe.WorldgenSeed) {
            const KK = 0 === wK.byteLength ? null : this.options.decodeSettings(wK);
            null === KK ? this.release() : function(KK, wK) {
              if ((null === KK || void 0 === KK ? void 0 : KK.byteLength) !== wK.byteLength) return !1;
              for (let iK = 0; iK < KK.byteLength; iK++)
                if (KK[iK] !== wK[iK]) return !1;
              return !0
            }(this.seed, wK) || (this.seed = wK.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: KK
            }, []), null !== KK ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (KK === Vp.pe.Generate) {
          var iK;
          const KK = new DataView(wK.buffer, wK.byteOffset, Vp.ge),
            pK = null !== (iK = this.pool.pop()) && void 0 !== iK ? iK : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: KK.getUint32(0, !0),
            x: KK.getInt32(4, !0),
            y: KK.getInt32(8, !0),
            z: KK.getInt32(12, !0),
            bytes: pK
          }, [pK])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Vp.me.WorldgenStarted, 0, 0, Zr)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var KK;
        if (this.coreWaits) return null;
        return (null !== (KK = this.held) && void 0 !== KK ? KK : []).filter((KK => {
          let {
            message: wK
          } = KK;
          return "generate" === wK.type
        })).length + this.unanswered
      }
      stop() {
        var KK;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (KK = this.worker) || void 0 === KK || KK.terminate(), this.worker = null, this.unanswered = 0
      }
      post(KK, wK) {
        null !== this.held ? this.held.push({
          message: KK,
          transfer: wK
        }) : null !== this.worker && this.postTo(this.worker, KK, wK)
      }
      postTo(KK, wK, iK) {
        KK.postMessage(wK, iK), "generate" === wK.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var KK, wK, iK;
        this.endWatch(), null === (KK = this.worker) || void 0 === KK || KK.terminate(), this.worker = null, this.unanswered = 0, null === (wK = (iK = this.options).onMemoryGone) || void 0 === wK || wK.call(iK)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((KK => {
          this.createWorker = KK, this.wanted && this.start()
        }), (KK => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(KK))
        })))
      }
      start() {
        const {
          module: KK
        } = this.options, wK = this.createWorker;
        if (this.gone || null === KK || null === wK) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let iK;
        this.startsWithoutResult++;
        try {
          iK = wK()
        } catch (aK) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aK), this.lastLoss = `it did not start (${String(aK)})`, void this.start()
        }
        this.worker = iK, iK.onmessage = KK => {
          let {
            data: wK
          } = KK;
          this.worker === iK && this.onReply(iK, wK)
        }, iK.onerror = KK => {
          KK.preventDefault(), this.worker === iK && this.lose(KK.message || or)
        };
        try {
          iK.postMessage({
            type: "start",
            module: KK,
            TU: pK.k.TU
          })
        } catch (aK) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aK), this.lastLoss = `it could not be sent the module (${String(aK)})`, iK.terminate(), this.worker = null, void this.start()
        }
        this.watch = new OX.k(OX.g, (KK => {
          this.lose((0, OX.l)(KK), (() => {
            this.options.onStartTimeout(KK)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(KK, wK) {
        switch (wK.type) {
          case "started": {
            this.endWatch();
            const wK = this.held;
            if (null === wK) {
              this.coreWaits = !1, this.options.write(0, Vp.me.WorldgenStarted, 0, 0, Zr);
              break
            }
            this.held = null;
            for (const {
                message: iK,
                transfer: pK
              }
              of wK) this.postTo(KK, iK, pK);
            break
          }
          case "lost":
            wK.trap ? this.trapped(wK.trap) : this.lose(wK.reason);
            break;
          case "memory":
            var iK, pK;
            null === (iK = (pK = this.options).onMemoryStats) || void 0 === iK || iK.call(pK, wK.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, wK.status === Vp.Ib.Trapped) {
              this.recycle(wK.bytes), this.trapped(wK.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(wK.ticket, Vp.me.WorldgenResult, wK.status, wK.workerUs, new Uint8Array(wK.bytes, 0, wK.len)), this.recycle(wK.bytes), wK.spare && this.recycle(wK.spare)
        }
      }
      trapped(KK) {
        const wK = ++this.options.traps.count;
        this.startsWithoutResult = 0, wK <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(KK, wK, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${wK} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(KK, wK, !1))
      }
      lose(KK, wK) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${KK}`), this.lastLoss = KK, this.endWorker(), this.gone || (wK ? wK() : this.options.onWorkerLost(KK, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Vp.me.WorldgenLost, Vp.te.Lost, 0, Zr), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Vp.me.WorldgenLost, Vp.te.Gone, 0, Zr)
      }
      endWatch() {
        var KK;
        null === (KK = this.watch) || void 0 === KK || KK.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: KK
            }
            of this.held) "generate" === KK.type && this.recycle(KK.bytes);
          this.held.length = 0
        }
      }
      recycle(KK) {
        this.pool.length < 16 && KK.byteLength > 0 && KK.byteLength <= 16384 && this.pool.push(KK)
      }
    }

    function yr(KK) {
      return "string" !== typeof KK || 2 !== KK.length && ":" !== KK[2] ? null : KK[0] + KK[1]
    }
    const zr = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Sr(KK) {
      if (function(KK) {
          for (let wK = 0; wK < zr.length; wK++)
            if (KK === zr[wK]) return !0;
          return !1
        }(KK)) return !1;
      const wK = yr(KK);
      return "op" === wK || "ep" === wK || "wi" === wK || "pp" === wK || "fp:call" === KK || "fp:t" === KK
    }

    function mr(KK) {
      if ("string" !== typeof KK) return !1;
      return "o" === KK[0] && "p" === KK[1] && (2 === KK.length || ":" === KK[2]) || "fp:call" === KK || "2" === KK || "t" === KK || "a" === KK
    }

    function Tr(KK) {
      let wK = KK.length - 1;
      for (let iK = 0; iK < 2; iK++) {
        const iK = wK;
        for (; wK >= 0 && KK[wK] >= "0" && KK[wK] <= "9";) wK--;
        if (wK < 0 || wK === iK || ":" !== KK[wK]) return -1;
        wK--
      }
      return wK + 1
    }

    function Gr(KK) {
      return "unknown" === KK || Tr(KK) >= 0
    }

    function Er(KK, wK) {
      return KK[wK] >= "\ud800" && KK[wK] <= "\udbff" && wK + 1 < KK.length && KK[wK + 1] >= "\udc00" && KK[wK + 1] <= "\udfff" ? 2 : 1
    }

    function kr(KK, wK, iK) {
      return 2 === iK ? 4 : KK[wK] <= "\x7f" ? 1 : KK[wK] <= "\u07ff" ? 2 : 3
    }

    function lr(KK, wK, iK) {
      let pK = 0;
      for (; pK < wK;) {
        const wK = Er(KK, pK),
          aK = kr(KK, pK, wK);
        if (aK > iK) break;
        iK -= aK, pK += wK
      }
      return pK
    }

    function nr(KK, wK) {
      let iK = wK + 8;
      if (wK < KK.length && "-" === KK[wK]) iK = wK + 1;
      else
        for (let pK = wK; pK < iK; pK++)
          if (pK >= KK.length || !(KK[pK] >= "0" && KK[pK] <= "9" || KK[pK] >= "a" && KK[pK] <= "f")) return -1;
      return iK < KK.length && " " === KK[iK] ? iK + 1 : -1
    }

    function Br(KK, wK) {
      const iK = nr(KK, wK),
        pK = iK < 0 ? -1 : nr(KK, iK);
      return pK < 0 ? null : {
        script: iK,
        where: pK
      }
    }

    function KQ(KK) {
      let wK = "so:";
      const iK = lr(KK, KK.length, 62 - wK.length);
      for (let pK = 0; pK < iK; pK++) wK += KK[pK];
      return wK
    }
    const wQ = "BABYLON ",
      iQ = "DECODE ",
      pQ = "BABYLON@ ",
      aQ = "BABYLON~ ",
      AQ = "BABYLON~@ ",
      XQ = "BABYLON+ ";
    const VQ = ["1", "2+", "10+", "100+", "1000+"];

    function rQ(KK, wK) {
      return KQ(XQ + KK + " " + function(KK) {
        return VQ[KK >= 1e3 ? 4 : KK >= 100 ? 3 : KK >= 10 ? 2 : KK >= 2 ? 1 : 0]
      }(wK))
    }
    var QQ = iK(50),
      WQ = iK(4171),
      UQ = iK(44488),
      vQ = iK(44814),
      sQ = iK(42365);

    function jQ(KK, wK) {
      for (let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; iK + wK.length <= KK.length; iK++) {
        let pK = 0;
        for (; pK < wK.length && KK[iK + pK] === wK[pK];) pK++;
        if (pK === wK.length) return iK
      }
      return -1
    }
    const tQ = ["chrome-extension", "extension"],
      RQ = ["http", "https", "ws", "wss", "ftp"],
      cQ = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      PQ = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function uQ(KK) {
      const wK = jQ("ABCDEFGHIJKLMNOPQRSTUVWXYZ", KK);
      return -1 === wK ? KK : "abcdefghijklmnopqrstuvwxyz" [wK]
    }

    function YQ(KK, wK, iK, pK) {
      for (let aK = 0; aK < pK.length; aK++)
        if (iK - wK === pK[aK].length && jQ(KK, pK[aK], wK) === wK) return !0;
      return !1
    }

    function qQ(KK, wK) {
      const iK = jQ(KK, "://");
      if (-1 === iK) return KK;
      let pK = "";
      for (let rK = 0; rK < iK; rK++) pK += uQ(KK[rK]);
      const aK = pK + "://";
      let AK = "";
      for (let rK = iK + 3; rK < KK.length && (":" !== KK[rK] || "[" === AK[0]); rK++) AK += uQ(KK[rK]);
      if ("" === AK) return aK;
      if (function(KK, wK) {
          for (let iK = jQ(KK, wK); - 1 !== iK; iK = jQ(KK, wK, iK + 1))
            for (let pK = iK + wK.length; pK < KK.length; pK++) {
              const wK = KK[pK];
              if ("@" === wK) return !0;
              if ("/" === wK || "\n" === wK || " " === wK || "?" === wK || "#" === wK) break
            }
          return !1
        }(wK, KK)) return aK + "-";
      const XK = YQ(pK, 0, pK.length, RQ);
      if (XK && "[" === AK[0]) return aK + "ip";
      for (let rK = 0; rK < AK.length; rK++)
        if (!((VK = AK[rK]) >= "a" && VK <= "z" || VK >= "0" && VK <= "9" || "." === VK || "-" === VK || "_" === VK)) return aK + "-";
      var VK;
      return YQ(pK, 0, pK.length, tQ) ? aK + AK : aK + (XK ? function(KK) {
        let wK = KK.length;
        wK > 0 && "." === KK[wK - 1] && wK--;
        let iK = 0,
          pK = -1,
          aK = -1;
        for (let VK = 0; VK < wK; VK++) "." === KK[VK] && (aK = pK, pK = iK, iK = VK + 1);
        let AK = iK < wK;
        for (let VK = iK; VK < wK; VK++) AK = AK && KK[VK] >= "0" && KK[VK] <= "9";
        if (AK || wK - iK > 2 && "0" === KK[iK] && "x" === KK[iK + 1]) return "ip";
        if (-1 === pK || YQ(KK, iK, wK, cQ)) return "local";
        let XK = "";
        for (let VK = wK - iK === 2 && YQ(KK, pK, iK - 1, PQ) && -1 !== aK ? aK : pK; VK < wK; VK++) XK += KK[VK];
        return XK
      }(AK) : "-")
    }
    const gQ = /[(@\s]([^\s(@]+)$/,
      IQ = /:\d/;

    function LQ(KK) {
      return "(" === KK || ")" === KK || "@" === KK || "," === KK || " " === KK || "\t" === KK
    }

    function HQ(KK, wK) {
      let iK = wK;
      for (; iK > 0 && !LQ(KK[iK - 1]);) iK--;
      let pK = wK;
      for (; pK < KK.length && !LQ(KK[pK]);) pK++;
      let aK = "";
      for (let AK = iK; AK < pK; AK++) aK += KK[AK];
      return aK
    }
    const hQ = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      NQ = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      bQ = ".user.js";
    const CQ = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function DQ(KK, wK) {
      let iK = "";
      for (let pK = wK.index + wK[0].length; pK < KK.length; pK++) iK += KK[pK];
      return iK
    }

    function JQ(KK, wK) {
      return 0 === jQ(wK[0], QQ.c) ? function(KK, wK) {
        if (function(KK, wK) {
            const iK = "blob:",
              pK = wK.index - 5;
            let aK = 0;
            for (; pK >= 0 && aK < 5 && KK[pK + aK] === iK[aK];) aK++;
            return 5 === aK
          }(KK, wK)) return "blob:" + QQ.c;
        const iK = (0, LX.n)(LX.ab, CQ, [DQ(KK, wK)]);
        return QQ.c + (null === iK ? "" : iK[1])
      }(KK, wK) : qQ(wK[0], KK)
    }

    function MQ(KK, wK) {
      let iK = 0;
      for (; iK < hQ.length && hQ[iK].origin !== wK[0];) iK++;
      if (iK === hQ.length) return JQ(KK, wK);
      const pK = (0, LX.n)(LX.ab, NQ, [DQ(KK, wK)]),
        aK = null === pK ? "" : function(KK) {
          let wK = KK.length,
            iK = 0;
          for (; iK < 8 && wK > 8 && KK[wK - 8 + iK] === bQ[iK];) iK++;
          8 === iK && (wK -= 8);
          let pK = "",
            aK = !1;
          for (let AK = 0; AK < wK; AK++) {
            let wK = KK[AK];
            "+" === wK ? wK = " " : "%" === wK && (wK = "2" === KK[AK + 1] && "0" === KK[AK + 2] ? " " : "_", AK += 2), -1 !== jQ("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", wK) ? (pK += wK, aK = !1) : aK || (pK += "_", aK = !0)
          }
          return pK
        }(pK[1]);
      return "" === aK ? wK[0] : hQ[iK].tag + " " + aK
    }

    function OQ(KK, wK, iK) {
      const pK = (0, QQ.d)(KK);
      let aK = 0;
      for (; aK < iK && -1 === jQ(pK, wK[aK]);) aK++;
      return AK = dQ(pK, aK < iK ? wK[aK] : null), KQ(iQ + AK);
      var AK
    }

    function dQ(KK, wK) {
      var iK;
      const pK = /[^\n]+/g,
        aK = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        AK = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let XK = null,
        VK = null,
        rK = (0, LX.n)(LX.ab, pK, [KK]);
      for (; null !== rK;) {
        const iK = (0, LX.n)(LX.ab, aK, [rK[0]]),
          QK = null === wK ? -1 : jQ(rK[0], wK);
        if (-1 !== QK) {
          if (null !== iK) return MQ(rK[0], iK);
          const KK = HQ(rK[0], QK),
            wK = (0, LX.n)(LX.ab, gQ, [rK[0]]),
            pK = null !== (0, LX.n)(LX.ab, IQ, [KK]) ? KK : null === wK ? null : wK[1],
            aK = null === pK ? null : (0, LX.n)(LX.ab, AK, [pK]);
          if (null !== aK && "" !== aK[1]) return aK[1]
        }
        null !== iK && (null === XK ? XK = iK[0] : null === VK && iK[0] !== XK && (VK = JQ(rK[0], iK))), rK = (0, LX.n)(LX.ab, pK, [KK])
      }
      return null !== (iK = VK) && void 0 !== iK ? iK : null === XK ? "none" : "own"
    }
    const fQ = /:(\d+):(\d+)\)?$/;

    function eQ(KK, wK) {
      const iK = (0, LX.n)(LX.ab, fQ, [wK]);
      return null === iK ? KK : KK + ":" + iK[1] + ":" + iK[2]
    }

    function oQ(KK) {
      const wK = /[^\n]+/g,
        iK = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let pK = null,
        aK = "",
        AK = !1,
        XK = (0, LX.n)(LX.ab, wK, [KK]);
      for (; null !== XK;) {
        const VK = (0, LX.n)(LX.ab, iK, [XK[0]]),
          rK = null === VK ? (0, LX.n)(LX.ab, gQ, [XK[0]]) : null,
          QK = null !== rK && null !== (0, LX.n)(LX.ab, IQ, [rK[1]]) && 0 !== jQ(rK[1], "wasm:") ? rK[1] : null;
        if (null === pK) null !== VK ? (pK = VK[2], aK = VK[4]) : null !== QK && (pK = "");
        else if (null !== VK) {
          if (AK = !0, "" !== VK[1]) return {
            reader: "inline",
            frame: eQ("blob", XK[0])
          };
          if (VK[2] !== pK) {
            const KK = "moz-extension" === VK[3] || "safari-web-extension" === VK[3];
            let wK = "";
            for (let iK = 0; iK < VK[5].length && iK < 20; iK++) wK += VK[5][iK];
            return {
              reader: KK ? VK[3] : VK[2],
              frame: eQ("" === wK ? "-" : wK, XK[0])
            }
          }
          if (VK[4] !== aK) return {
            reader: "inline",
            frame: eQ("inline", XK[0])
          }
        } else if (null !== QK) {
          const KK = -1 !== jQ(XK[0], "userscript") || -1 !== jQ(XK[0], ".user.js");
          return {
            reader: KK ? "userscript" : "inline",
            frame: eQ(KK ? "userscript" : "eval", XK[0])
          }
        }
        XK = (0, LX.n)(LX.ab, wK, [KK])
      }
      const VK = AK ? "own" : "unknown";
      return {
        reader: VK,
        frame: VK
      }
    }

    function FQ(KK) {
      return wK = qQ(oQ(KK).reader, KK), KQ(wQ + wK);
      var wK
    }

    function ZQ(KK, wK) {
      return iK = mQ(wK), pK = oQ(KK).frame, KQ(pQ + iK + " " + pK);
      var iK, pK
    }
    const xQ = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function yQ(KK) {
      let wK = "",
        iK = 0,
        pK = 0;
      for (let aK = 0; aK <= KK.length; aK++)
        if (aK === KK.length || "\n" === KK[aK]) {
          let AK = "";
          for (let wK = pK; wK < aK; wK++) AK += KK[wK];
          if (1 === iK && null !== (0, LX.n)(LX.ab, xQ, [AK])) {
            pK = aK + 1;
            continue
          }
          1 === iK ? iK = 2 : 0 === iK && -1 !== jQ(AK, "://") && (iK = 1), wK += AK + "\n", pK = aK + 1
        } return wK
    }

    function zQ(KK) {
      const wK = yQ(KK);
      return iK = qQ(oQ(wK).reader, wK), KQ(aQ + iK);
      var iK
    }

    function SQ(KK, wK) {
      return iK = mQ(wK), pK = oQ(yQ(KK)).frame, KQ(AQ + iK + " " + pK);
      var iK, pK
    }

    function mQ(KK) {
      if ("string" !== typeof KK || 0 === KK.length) return "-";
      let wK = 2166136261;
      const iK = KK.length < 4096 ? KK.length : 4096;
      for (let aK = 0; aK <= iK; aK++) wK ^= aK === iK ? KK.length : (0, LX.n)(LX.ib, KK, [aK]), wK = wK + (wK << 1) + (wK << 4) + (wK << 7) + (wK << 8) + (wK << 24) >>> 0;
      let pK = "";
      for (let aK = 28; aK >= 0; aK -= 4) pK += "0123456789abcdef" [wK >>> aK & 15];
      return pK
    }
    const TQ = (KK, wK) => KK.includes(wK),
      GQ = KK => {
        try {
          return KK()
        } catch {
          return !1
        }
      },
      EQ = -1,
      kQ = KK => {
        try {
          return KK()
        } catch {
          return EQ
        }
      };

    function lQ(KK, wK) {
      return {
        probe: (iK, pK, aK) => {
          try {
            return ((iK, pK, aK) => {
              switch (iK) {
                case Vp.Jc.StackCheck:
                  return wK.stackCheck() ? 1 : 0;
                case Vp.Jc.ConfirmMesh:
                  return wK.confirmMesh();
                case Vp.Jc.IndexPassReplaced:
                  return wK.indexPassReplaced() ? 1 : 0;
                case Vp.Jc.ProductSubChanged:
                  return wK.productSubChanged() ? 1 : 0;
                case Vp.Jc.RenderStatus:
                  return wK.WV();
                case Vp.Jc.Held:
                  return wK.held();
                case Vp.Jc.PlayerKilledSubs:
                  return wK.playerKilledSubs();
                case Vp.rb: {
                  const iK = wK.getComplete();
                  return null === iK ? 0 : (0, LX.n)(LX.y, LX.ob, [iK, new LX.d((0, LX.M)(KK()), pK, aK)]).written
                }
                default:
                  return 0
              }
            })(iK, pK, aK)
          } catch {
            return Vp.Cc
          }
        }
      }
    }
    class nQ {
      constructor(KK) {
        this.write = KK, this.flagsWritten = 0, this.written = (0, LX.q)(null)
      }
      wv(KK) {
        let {
          flags: wK,
          values: iK
        } = KK;
        for (let pK = 0; pK < iK.length; pK++) this.value(iK[pK][0], iK[pK][1]);
        this.setFlags(wK | Vp.j.Ready)
      }
      value(KK, wK) {
        this.written[KK] !== wK && this.write(KK, wK, 0) && (this.written[KK] = wK)
      }
      setFlags(KK) {
        const wK = KK & ~this.flagsWritten;
        0 !== wK && this.write(Vp.r.Flags, wK, wK) && (this.flagsWritten |= wK)
      }
      originStackHit() {
        return this.write(Vp.r.Flags, Vp.j.OriginStackHit, Vp.j.OriginStackHit)
      }
    }
    const BQ = {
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
      KW = 1e3;
    let wW;
    const iW = ["length", 1, 0, "b", 250, 2, void 0, null, 3, "s", "cw==", 19, 8, 16, "c", "UUw92u", 512, "012345", 4, 63, "a", 15, 241, 232, 174, 108, 6, 135, "d", "e", 50, 1023, 55, 192, 128, 12, 177, 255, 32, 21, 5, 24, 7, 18, 10, 64, 73, 65535, 107, "g", 231, 150, 163, 161, 1e5, !1, 33554432, 67108864, 215, 79, !0, "string", "stack", "name", 77, 119, "P", 28, 172, 25, 36, "9", "(c=ak(<~F$", "VU'9f)~><&", "85dBPL-mod", "ule/from", "return U[c[c[d(-199)]-b(205)]]", "||V[ae(b(166))];case T.o[c[c[c", "[d(-199)]+d(-174)]-(c[b(119)]-", "(c[d(-199)]-163))]+ae(b(146))]", "(0)==b(167)?d(-130):-d(-144)", 160, 208, 11, 20, "k", 219, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 98, 196, "q", 116, 103, "functi", "on", "n", "T", "protot", "ype", "decode", "replac", "ed", "code", "4", "I=", "p", "eTR5bm", "o", "3m", "t", "r", "F", "Wd", "j", "chEven", "dispat", "w", "now", 165, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "mb", "l", 242, 173, "None", 235, 84, 13, "En", "tOverw", "ritten", "plete"];

    function pW() {}

    function aW() {
      aW = function() {}
    }
    wW = function(KK) {
      let wK = arguments[iW[0]] > iW[1] && arguments[iW[1]] !== iW[6] ? arguments[iW[1]] : (...KK) => (KK[iW[0]] = iW[2], "Bhgz1g" + iW[71] in pW && function(...KK) {
          aW(KK[iW[0]] = iW[2], KK[iW[3]] = iW[72] + iW[73] + iW[74] + iW[75], KK[iW[1]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", KK[-iW[4]] = iW[76] + iW[77] + iW[78] + iW[79] + iW[80], KK[iW[3]].match(KK[iW[1]] + KK[-iW[4]]))
        }(), iW[7]),
        iK = arguments[iW[0]] > iW[5] && arguments[iW[5]] !== iW[6] ? arguments[iW[5]] : iW[7],
        pK = arguments[iW[0]] > iW[8] && arguments[iW[8]] !== iW[6] ? arguments[iW[8]] : "";
      const aK = window,
        AK = (0, LX[iW[9]])("RXJyb3" + iW[111]),
        XK = (0, LX[iW[9]])("c3RhY2s="),
        VK = LX[iW[112]],
        QK = (0, LX[iW[9]])("c3RhY2tUcmFjZUxpbWl0"),
        WK = (0, LX[iW[9]])("bmF0aXZl"),
        UK = [(0, LX[iW[9]])("bWFpbi5qcw=="), (0, LX[iW[9]])("aW5kZXguanM="), (0, LX[iW[9]])("dXNlcnNjcmlwdA=="), (0, LX[iW[9]])("Y29udGVudC5q" + iW[10]), (0, LX[iW[9]])("b3B0aW9ucy5q" + iW[10]), (0, LX[iW[9]])("cG9wdXAuanM="), (0, LX[iW[9]])("LnVzZXIuanM="), (0, LX[iW[9]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        vK = function(KK) {
          "rjFmjf" + iW[114] in pW && function(...KK) {
            aW(KK[iW[0]] = iW[2], KK[iW[33]] = function(...KK) {
              function wK(...KK) {
                return KK[iW[0]] = iW[1], VK(AK(WK(KK[iW[2]])))
              }

              function iK(...KK) {
                return KK[iW[0]] = iW[5], VK(XK(WK(KK[iW[2]]), WK(KK[iW[1]])))
              }

              function pK(...KK) {
                return KK[iW[0]] = iW[5], rK(XK(WK(KK[iW[2]]), WK(KK[iW[1]])))
              }

              function aK(...KK) {
                return KK[iW[0]] = iW[8], QK(XK(WK(KK[iW[2]]), WK(KK[iW[1]])), KK[iW[5]])
              }

              function AK(...KK) {
                return KK[iW[0]] = iW[1], vK(qK(UK(KK[iW[2]]), KK[iW[2]].length * iW[12]))
              }

              function XK(...KK) {
                aW(KK[iW[0]] = iW[5], KK[iW[11]] = UK(KK[iW[2]])), KK[iW[11]].length > iW[13] && (KK[iW[11]] = qK(KK[iW[11]], KK[iW[2]].length * iW[12]));
                var wK = Array(iW[13]),
                  iK = Array(iW[13]);
                for (KK[iW[8]] = iW[2]; KK[iW[8]] < iW[13]; KK[iW[8]]++) aW(wK[KK[iW[8]]] = 909522486 ^ KK[iW[11]][KK[iW[8]]], iK[KK[iW[8]]] = 1549556828 ^ KK[iW[11]][KK[iW[8]]]);
                return KK[iW[14]] = qK(wK.concat(UK(KK[iW[1]])), iW[16] + KK[iW[1]].length * iW[12]), vK(qK(iK.concat(KK[iW[14]]), function(...KK) {
                  if (KK[iW[0]] = iW[8], KK[iW[2]] === iW[15]) return KK[iW[1]] + KK[iW[5]]
                }(iW[15], iW[16], 256)))
              }

              function VK(...wK) {
                wK[iW[0]] = iW[1];
                try {
                  KK[iW[8]]
                } catch (iK) {
                  KK[iW[8]] = iW[2]
                }
                for (aW(wK[iW[20]] = KK[iW[8]] ? iW[17] + "6789ABCDEF" : iW[17] + "6789abcdef", wK[iW[19]] = "", wK[iW[14]] = iW[6]), wK[iW[18]] = iW[2]; wK[iW[18]] < wK[iW[2]].length; wK[iW[18]]++) aW(wK[iW[14]] = wK[iW[2]].charCodeAt(wK[iW[18]]), wK[iW[19]] += wK[iW[20]].charAt(wK[iW[14]] >>> iW[18] & iW[21]) + wK[iW[20]].charAt(wK[iW[14]] & iW[21]));
                return wK[iW[19]]
              }

              function rK(...wK) {
                wK[iW[0]] = iW[1];
                try {
                  KK[-iW[22]]
                } catch (iK) {
                  KK[-iW[22]] = ""
                }
                for (aW(wK[iW[1]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", wK[iW[5]] = "", wK[-iW[23]] = wK[iW[2]].length), wK[iW[18]] = iW[2]; wK[iW[18]] < wK[-iW[23]]; wK[iW[18]] += iW[8])
                  for (wK[-iW[25]] = wK[iW[2]].charCodeAt(wK[iW[18]]) << iW[13] | (wK[iW[18]] + iW[1] < wK[-iW[23]] ? wK[iW[2]].charCodeAt(wK[iW[18]] + iW[1]) << iW[12] : iW[2]) | (wK[iW[18]] + iW[5] < wK[-iW[23]] ? wK[iW[2]].charCodeAt(wK[iW[18]] + iW[5]) : iW[2]), wK[-iW[24]] = iW[2]; wK[-iW[24]] < iW[18]; wK[-iW[24]]++) wK[iW[18]] * iW[12] + wK[-iW[24]] * iW[26] > wK[iW[2]].length * iW[12] ? wK[iW[5]] += KK[-iW[22]] : wK[iW[5]] += wK[iW[1]].charAt(wK[-iW[25]] >>> iW[26] * (iW[8] - wK[-iW[24]]) & iW[19]);
                return wK[iW[5]]
              }

              function QK(...KK) {
                var wK, iK, pK, aK;
                for (aW(KK[iW[0]] = iW[5], KK[-iW[27]] = KK[iW[1]].length, KK[iW[3]] = Array()), KK[iW[18]] = Array(Math.ceil(KK[iW[2]].length / iW[5])), wK = iW[2]; wK < KK[iW[18]].length; wK++) KK[iW[18]][wK] = KK[iW[2]].charCodeAt(wK * iW[5]) << iW[12] | KK[iW[2]].charCodeAt(wK * iW[5] + iW[1]);
                for (; KK[iW[18]].length > iW[2];) {
                  for (aW(aK = Array(), pK = iW[2]), wK = iW[2]; wK < KK[iW[18]].length; wK++) aW(pK = (pK << iW[13]) + KK[iW[18]][wK], iK = Math.floor(pK / KK[-iW[27]]), pK -= iK * KK[-iW[27]]), (aK.length > iW[2] || iK > iW[2]) && (aK[aK.length] = iK);
                  aW(KK[iW[3]][KK[iW[3]].length] = pK, KK[iW[18]] = aK)
                }
                for (KK[iW[28]] = "", wK = KK[iW[3]].length - iW[1]; wK >= iW[2]; wK--) KK[iW[28]] += KK[iW[1]].charAt(KK[iW[3]][wK]);
                for (KK[iW[29]] = Math.ceil(KK[iW[2]].length * iW[12] / (Math.log(KK[iW[1]].length) / Math.log(iW[5]))), wK = KK[iW[28]].length; wK < KK[iW[29]]; wK++) KK[iW[28]] = KK[iW[1]][iW[2]] + KK[iW[28]];
                return KK[iW[28]]
              }

              function WK(...KK) {
                var wK, iK;
                for (aW(KK[iW[0]] = iW[1], KK[iW[32]] = "", KK[-iW[30]] = -iW[1]); ++KK[-iW[30]] < KK[iW[2]].length;) aW(wK = KK[iW[2]].charCodeAt(KK[-iW[30]]), iK = KK[-iW[30]] + iW[1] < KK[iW[2]].length ? KK[iW[2]].charCodeAt(KK[-iW[30]] + iW[1]) : iW[2]), 55296 <= wK && wK <= 56319 && 56320 <= iK && iK <= 57343 && aW(wK = 65536 + ((wK & iW[31]) << iW[44]) + (iK & iW[31]), KK[-iW[30]]++), wK <= 127 ? KK[iW[32]] += String.fromCharCode(wK) : wK <= 2047 ? KK[iW[32]] += String.fromCharCode(iW[33] | wK >>> iW[26] & 31, iW[34] | wK & iW[19]) : wK <= iW[47] ? KK[iW[32]] += String.fromCharCode(224 | wK >>> iW[35] & iW[21], iW[34] | wK >>> iW[26] & iW[19], iW[34] | wK & iW[19]) : wK <= 2097151 && (KK[iW[32]] += String.fromCharCode(240 | wK >>> iW[43] & iW[42], iW[34] | wK >>> iW[35] & iW[19], iW[34] | wK >>> iW[26] & iW[19], iW[34] | wK & iW[19]));
                return KK[iW[32]]
              }

              function UK(...KK) {
                for (aW(KK[iW[0]] = iW[1], KK[iW[20]] = Array(KK[iW[2]].length >> iW[5])), KK[iW[3]] = iW[2]; KK[iW[3]] < KK[iW[20]].length; KK[iW[3]]++) KK[iW[20]][KK[iW[3]]] = iW[2];
                for (KK[iW[3]] = iW[2]; KK[iW[3]] < KK[iW[2]].length * iW[12]; KK[iW[3]] += iW[12]) KK[iW[20]][KK[iW[3]] >> iW[40]] |= (KK[iW[2]].charCodeAt(KK[iW[3]] / iW[12]) & iW[37]) << iW[41] - KK[iW[3]] % iW[38];
                return KK[iW[20]]
              }

              function vK(...KK) {
                for (aW(KK[iW[0]] = iW[1], KK[iW[39]] = ""), KK[iW[5]] = iW[2]; KK[iW[5]] < KK[iW[2]].length * iW[38]; KK[iW[5]] += iW[12]) KK[iW[39]] += String.fromCharCode(KK[iW[2]][KK[iW[5]] >> iW[40]] >>> iW[41] - KK[iW[5]] % iW[38] & iW[37]);
                return KK[iW[39]]
              }

              function sK(...KK) {
                return KK[iW[0]] = iW[5], KK[iW[2]] >>> KK[iW[1]] | KK[iW[2]] << iW[38] - KK[iW[1]]
              }

              function jK(...KK) {
                return KK[iW[0]] = iW[5], KK[iW[2]] >>> KK[iW[1]]
              }

              function tK(...KK) {
                return KK[iW[0]] = iW[8], KK[iW[2]] & KK[iW[1]] ^ ~KK[iW[2]] & KK[iW[5]]
              }

              function RK(...KK) {
                return KK[iW[0]] = iW[8], KK[iW[2]] & KK[iW[1]] ^ KK[iW[2]] & KK[iW[5]] ^ KK[iW[1]] & KK[iW[5]]
              }

              function cK(...KK) {
                return KK[iW[0]] = iW[1], sK(KK[iW[2]], iW[5]) ^ sK(KK[iW[2]], iW[142]) ^ sK(KK[iW[2]], 22)
              }

              function PK(...KK) {
                return KK[iW[0]] = iW[1], sK(KK[iW[2]], iW[26]) ^ sK(KK[iW[2]], iW[83]) ^ sK(KK[iW[2]], iW[69])
              }

              function uK(...KK) {
                return KK[iW[0]] = iW[1], sK(KK[iW[2]], iW[42]) ^ sK(KK[iW[2]], iW[43]) ^ jK(KK[iW[2]], iW[8])
              }

              function YK(...KK) {
                return KK[iW[0]] = iW[1], sK(KK[iW[2]], 17) ^ sK(KK[iW[2]], iW[11]) ^ jK(KK[iW[2]], iW[44])
              }

              function qK(...wK) {
                var iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK;
                for (aW(wK[iW[0]] = iW[5], wK[iW[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), wK[-iW[21]] = new Array(iW[45])), aW(wK[iW[2]][wK[iW[1]] >> iW[40]] |= iW[34] << iW[41] - wK[iW[1]] % iW[38], wK[iW[2]][(wK[iW[1]] + iW[45] >> 9 << iW[18]) + iW[21]] = wK[iW[1]]), WK = iW[2]; WK < wK[iW[2]].length; WK += iW[13]) {
                  for (aW(iK = wK[iW[5]][iW[2]], pK = wK[iW[5]][iW[1]], aK = wK[iW[5]][iW[5]], AK = wK[iW[5]][iW[8]], XK = wK[iW[5]][iW[18]], VK = wK[iW[5]][iW[40]], rK = wK[iW[5]][iW[26]], QK = wK[iW[5]][iW[42]]), UK = iW[2]; UK < iW[45]; UK++) aW(wK[-iW[21]][UK] = UK < iW[13] ? wK[iW[2]][UK + WK] : gK(gK(gK(YK(wK[-iW[21]][UK - iW[5]]), wK[-iW[21]][UK - iW[42]]), uK(wK[-iW[21]][UK - iW[21]])), wK[-iW[21]][UK - iW[13]]), vK = gK(gK(gK(gK(QK, PK(XK)), tK(XK, VK, rK)), KK[iW[46]][UK]), wK[-iW[21]][UK]), sK = gK(cK(iK), RK(iK, pK, aK)), QK = rK, rK = VK, VK = XK, XK = gK(AK, vK), AK = aK, aK = pK, pK = iK, iK = gK(vK, sK));
                  aW(wK[iW[5]][iW[2]] = gK(iK, wK[iW[5]][iW[2]]), wK[iW[5]][iW[1]] = gK(pK, wK[iW[5]][iW[1]]), wK[iW[5]][iW[5]] = gK(aK, wK[iW[5]][iW[5]]), wK[iW[5]][iW[8]] = gK(AK, wK[iW[5]][iW[8]]), wK[iW[5]][iW[18]] = gK(XK, wK[iW[5]][iW[18]]), wK[iW[5]][iW[40]] = gK(VK, wK[iW[5]][iW[40]]), wK[iW[5]][iW[26]] = gK(rK, wK[iW[5]][iW[26]]), wK[iW[5]][iW[42]] = gK(QK, wK[iW[5]][iW[42]]))
                }
                return wK[iW[5]]
              }

              function gK(...KK) {
                return aW(KK[iW[0]] = iW[5], KK[iW[48]] = (KK[iW[2]] & iW[47]) + (KK[iW[1]] & iW[47]), KK[iW[8]] = (KK[iW[2]] >> iW[13]) + (KK[iW[1]] >> iW[13]) + (KK[iW[48]] >> iW[13])), KK[iW[8]] << iW[13] | KK[iW[48]] & iW[47]
              }
              return aW(KK[iW[0]] = iW[2], KK[iW[8]] = iW[2], KK[-iW[22]] = ""), KK[iW[46]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: wK,
                b64: pK,
                any: aK,
                hex_hmac: iK,
                b64_hmac: pK,
                any_hmac: aK
              }
            }(), console.log(KK[iW[33]]))
          }();
          let wK = arguments[iW[0]] > iW[1] && arguments[iW[1]] !== iW[6] ? arguments[iW[1]] : iW[55];
          const iK = aK[AK],
            pK = iK;
          try {
            if (pK[QK] < iW[54]) {
              function tK(...KK) {
                aW(KK[iW[0]] = iW[2], KK[iW[53]] = function(...KK) {
                  for (aW(KK[iW[0]] = iW[1], KK[iW[20]] = iW[2], KK[iW[3]] = {}, KK[iW[14]] = iW[2], KK[iW[28]] = iW[2], KK[iW[52]] = iW[2], KK[-iW[50]] = KK[iW[2]].length), KK[iW[49]] = iW[2]; KK[iW[49]] < KK[-iW[50]]; KK[iW[49]]++) {
                    for (aW(KK[iW[3]] = {}, KK[iW[14]] = iW[2], KK[iW[28]] = iW[1]), KK[iW[51]] = KK[iW[49]] + iW[1]; KK[iW[51]] < KK[-iW[50]]; KK[iW[51]]++) KK[iW[2]][KK[iW[49]]].x !== KK[iW[2]][KK[iW[51]]].x || KK[iW[2]][KK[iW[49]]].y !== KK[iW[2]][KK[iW[51]]].y ? (KK[iW[2]][KK[iW[49]]].y === KK[iW[2]][KK[iW[51]]].y ? KK[iW[52]] = Number.MAX_SAFE_INTEGER : KK[iW[52]] = (KK[iW[2]][KK[iW[49]]].x - KK[iW[2]][KK[iW[51]]].x) / (KK[iW[2]][KK[iW[49]]].y - KK[iW[2]][KK[iW[51]]].y), KK[iW[3]][KK[iW[52]]] || (KK[iW[3]][KK[iW[52]]] = iW[2]), aW(KK[iW[3]][KK[iW[52]]]++, KK[iW[14]] = Math.max(KK[iW[14]], KK[iW[3]][KK[iW[52]]]))) : KK[iW[28]]++;
                    aW(KK[iW[14]] += KK[iW[28]], KK[iW[20]] = Math.max(KK[iW[20]], KK[iW[14]]))
                  }
                  return KK[iW[20]]
                }, console.log(KK[iW[53]]))
              }
              "y3DvHO0" in pW && tK(), pK[QK] = iW[54]
            }
          } catch {
            function RK(...KK) {
              KK[iW[0]] = iW[2]
            }
            return "Qx7bzr" + iW[85] in pW && RK(), iW[7]
          }
          const rK = !wK && (0, LX[iW[66]])(iK);
          let WK, vK = "string" === typeof(sK = (new iK)[XK]) ? sK : `${sK}`;
          var sK;
          if (!rK) {
            const cK = {},
              PK = pK[VK];
            if (typeof PK === iW[100] + iW[101]) {
              function uK(...KK) {
                aW(KK[iW[0]] = iW[2], KK[iW[3]] = function(...KK) {
                  for (aW(KK[iW[0]] = iW[1], KK[iW[1]] = KK[iW[2]].length, KK[iW[50]] = [], KK[iW[14]] = iW[2], KK[iW[28]] = iW[2], KK[iW[2]].sort(((KK, wK) => KK - wK))), KK[iW[40]] = iW[2]; KK[iW[40]] < KK[iW[1]]; KK[iW[40]]++)
                    if (!(KK[iW[40]] > iW[2] && KK[iW[2]][KK[iW[40]]] === KK[iW[2]][KK[iW[40]] - iW[1]]))
                      for (aW(KK[iW[14]] = KK[iW[40]] + iW[1], KK[iW[28]] = KK[iW[1]] - iW[1]); KK[iW[14]] < KK[iW[28]];)
                        if (KK[iW[2]][KK[iW[40]]] + KK[iW[2]][KK[iW[14]]] + KK[iW[2]][KK[iW[28]]] < iW[2]) KK[iW[14]]++;
                        else if (KK[iW[2]][KK[iW[40]]] + KK[iW[2]][KK[iW[14]]] + KK[iW[2]][KK[iW[28]]] > iW[2]) KK[iW[28]]--;
                  else {
                    for (KK[iW[50]].push([KK[iW[2]][KK[iW[40]]], KK[iW[2]][KK[iW[14]]], KK[iW[2]][KK[iW[28]]]]); KK[iW[14]] < KK[iW[28]] && KK[iW[2]][KK[iW[14]]] === KK[iW[2]][KK[iW[14]] + iW[1]];) KK[iW[14]]++;
                    for (; KK[iW[14]] < KK[iW[28]] && KK[iW[2]][KK[iW[28]]] === KK[iW[2]][KK[iW[28]] - iW[1]];) KK[iW[28]]--;
                    aW(KK[iW[14]]++, KK[iW[28]]--)
                  }
                  return KK[iW[50]]
                }, console.log(KK[iW[3]]))
              }
              "xVhEYC" in pW && uK(), (0, LX[iW[102]])(PK, iK, [cK])
            }
            WK = cK[XK]
          }
          if (wK) {
            if ("vlU4Mr" in pW && (module.exports = async (KK = () => {
                throw new Error(iW[87])
              }) => {
                const wK = new Set(process.argv.slice(iW[5]));
                if (!wK.has(iW[88])) {
                  if (wK.size !== iW[1]) return iW[55];
                  if (!wK.has(iW[89])) return iW[55]
                }
                return await (async () => void 0 === await KK() ? iW[93] + iW[94] : "")(), iW[60]
              }), vK = (0, QQ[iW[28]])(vK), typeof WK === iW[61]) {
              function YK(...KK) {
                function wK(...KK) {
                  return KK[iW[0]] = iW[1], KK[iW[2]][iW[1]] * iW[57] + (KK[iW[2]][iW[2]] < iW[2] ? iW[56] | KK[iW[2]][iW[2]] : KK[iW[2]][iW[2]])
                }

                function iK(...KK) {
                  switch (KK[iW[0]] = iW[1], ((KK[iW[2]] & iW[56]) !== iW[2]) * iW[1] + (KK[iW[2]] < iW[2]) * iW[5]) {
                    case iW[2]:
                      return [KK[iW[2]] % iW[56], Math.trunc(KK[iW[2]] / iW[57])];
                    case iW[1]:
                      return [KK[iW[2]] % iW[56] - iW[56], Math.trunc(KK[iW[2]] / iW[57]) + iW[1]];
                    case iW[5]:
                      return [((KK[iW[2]] + iW[56]) % iW[56] + iW[56]) % iW[56], Math.round(KK[iW[2]] / iW[57])];
                    case iW[8]:
                      return [KK[iW[2]] % iW[56], Math.trunc(KK[iW[2]] / iW[57])]
                  }
                }
                KK[iW[0]] = iW[2], aW(KK[iW[20]] = wK([iW[5], iW[18]]), KK[iW[58]] = wK([iW[1], iW[5]]), KK[-iW[59]] = KK[iW[20]] + KK[iW[58]], KK[iW[8]] = KK[-iW[59]] - KK[iW[58]], KK[iW[18]] = KK[iW[8]] * iW[5], KK[iW[40]] = KK[iW[18]] / iW[5], console.log(iK(KK[-iW[59]])), console.log(iK(KK[iW[8]])), console.log(iK(KK[iW[18]])), console.log(iK(KK[iW[40]])))
              }
              "gQEROA" in pW && YK(), WK = (0, QQ[iW[28]])(WK)
            }
          }
          const jK = KK ? UK[iW[0]] : UK[iW[0]] - iW[1];
          for (let qK = iW[2]; qK < jK; qK++) {
            if (TQ(vK, UK[qK])) {
              function gK(...KK) {
                function wK(...KK) {
                  if (KK[iW[0]] = iW[1], !KK[iW[2]]) return -iW[1];
                  const iK = wK(KK[iW[2]].left),
                    pK = wK(KK[iW[2]].right),
                    aK = Math.abs(iK - pK);
                  if (iK === 1 / 0 || pK === 1 / 0 || aK > iW[1]) return 1 / 0;
                  return Math.max(iK, pK) + iW[1]
                }
                KK[iW[0]] = iW[2], window.__GLOBAL__HELPERS__ = {
                  buildCharacterMap: function(...KK) {
                    KK[iW[0]] = iW[1];
                    const wK = {};
                    for (let iK of KK[iW[2]].replace(/[^w]/g, "").toLowerCase()) wK[iK] = wK[iK] + iW[1] || iW[1];
                    return wK
                  },
                  isAnagrams: function(...KK) {
                    KK[iW[0]] = iW[5];
                    const wK = buildCharMap(KK[iW[2]]),
                      iK = buildCharMap(KK[iW[1]]);
                    for (let pK in wK)
                      if (wK[pK] !== iK[pK]) return iW[55];
                    return Object.keys(wK).length !== Object.keys(iK).length ? iW[55] : iW[60]
                  },
                  isBalanced: function(...KK) {
                    return KK[iW[0]] = iW[1], wK(KK[iW[2]]) !== 1 / 0
                  },
                  getHeightBalanced: wK
                }
              }
              return "AkHYy6" in pW && gK(), {
                [iW[62]]: vK,
                [iW[63]]: UK[qK]
              }
            }
            if (typeof WK === iW[61] && TQ(WK, UK[qK])) return {
              [iW[62]]: WK,
              [iW[63]]: UK[qK]
            }
          }
          return iW[7]
        },
        sK = function(KK) {
          return "sn0uG8K" in pW && function(...KK) {
            aW(KK[iW[0]] = iW[2], KK[iW[20]] = function(...wK) {
              return aW(wK[iW[0]] = iW[8], wK[iW[20]] = {}), wK[iW[5]].length !== wK[iW[2]].length + wK[iW[1]].length ? iW[55] : KK[-iW[64]](wK[iW[2]], wK[iW[1]], wK[iW[5]], iW[2], iW[2], iW[2], wK[iW[20]])
            }, KK[-iW[64]] = function(...wK) {
              return aW(wK[iW[0]] = iW[42], wK[-iW[65]] = iW[55]), wK[iW[40]] >= wK[iW[5]].length ? iW[60] : wK[iW[26]]["" + wK[iW[8]] + wK[iW[18]] + wK[iW[40]]] !== iW[6] ? wK[iW[26]]["" + wK[iW[8]] + wK[iW[18]] + wK[iW[40]]] : (wK[iW[5]][wK[iW[40]]] === wK[iW[2]][wK[iW[8]]] && wK[iW[5]][wK[iW[40]]] === wK[iW[1]][wK[iW[18]]] ? wK[-iW[65]] = KK[-iW[64]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]] + iW[1], wK[iW[18]], wK[iW[40]] + iW[1], wK[iW[26]]) || KK[-iW[64]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]], wK[iW[18]] + iW[1], wK[iW[40]] + iW[1], wK[iW[26]]) : wK[iW[5]][wK[iW[40]]] === wK[iW[2]][wK[iW[8]]] ? wK[-iW[65]] = KK[-iW[64]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]] + iW[1], wK[iW[18]], wK[iW[40]] + iW[1], wK[iW[26]]) : wK[iW[5]][wK[iW[40]]] === wK[iW[1]][wK[iW[18]]] && (wK[-iW[65]] = KK[-iW[64]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]], wK[iW[18]] + iW[1], wK[iW[40]] + iW[1], wK[iW[26]])), wK[iW[26]]["" + wK[iW[8]] + wK[iW[18]] + wK[iW[40]]] = wK[-iW[65]], wK[-iW[65]])
            }, console.log(KK[iW[20]]))
          }(), vK(KK, arguments[iW[0]] > iW[1] && arguments[iW[1]] !== iW[6] ? arguments[iW[1]] : iW[55]) !== iW[7]
        };
      let jK = iW[7],
        tK = iW[7],
        RK = iW[7],
        cK = iW[7],
        PK = iW[7],
        uK = iW[7];
      const YK = (...KK) => {
        KK[iW[0]] = iW[1], "Nwg7g5" + iW[66] in pW && function(...KK) {
          KK[iW[0]] = iW[2];
          const wK = require("path"),
            {
              version: iK
            } = require("../../package"),
            {
              version: pK
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: aK
            } = require("@redacted/components/package"),
            {
              sdkVersion: AK
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), wK.resolve(__dirname, "../redacted.js")
        }();
        try {
          function wK(...KK) {
            aW(KK[iW[0]] = iW[2], KK[iW[3]] = function(...KK) {
              for (aW(KK[iW[0]] = iW[1], KK[iW[20]] = KK[iW[2]].length, KK[-iW[67]] = [], KK[iW[14]] = iW[2], KK[-iW[68]] = iW[2], KK[iW[2]].sort(((KK, wK) => KK - wK))), KK[iW[29]] = iW[2]; KK[iW[29]] < KK[iW[20]]; KK[iW[29]]++)
                if (!(KK[iW[29]] > iW[2] && KK[iW[2]][KK[iW[29]]] === KK[iW[2]][KK[iW[29]] - iW[1]]))
                  for (aW(KK[iW[14]] = KK[iW[29]] + iW[1], KK[-iW[68]] = KK[iW[20]] - iW[1]); KK[iW[14]] < KK[-iW[68]];)
                    if (KK[iW[2]][KK[iW[29]]] + KK[iW[2]][KK[iW[14]]] + KK[iW[2]][KK[-iW[68]]] < iW[2]) KK[iW[14]]++;
                    else if (KK[iW[2]][KK[iW[29]]] + KK[iW[2]][KK[iW[14]]] + KK[iW[2]][KK[-iW[68]]] > iW[2]) KK[-iW[68]]--;
              else {
                for (KK[-iW[67]].push([KK[iW[2]][KK[iW[29]]], KK[iW[2]][KK[iW[14]]], KK[iW[2]][KK[-iW[68]]]]); KK[iW[14]] < KK[-iW[68]] && KK[iW[2]][KK[iW[14]]] === KK[iW[2]][KK[iW[14]] + iW[1]];) KK[iW[14]]++;
                for (; KK[iW[14]] < KK[-iW[68]] && KK[iW[2]][KK[-iW[68]]] === KK[iW[2]][KK[-iW[68]] - iW[1]];) KK[-iW[68]]--;
                aW(KK[iW[14]]++, KK[-iW[68]]--)
              }
              return KK[-iW[67]]
            }, console.log(KK[iW[3]]))
          }
          return "VW493r" in pW && wK(), KK[iW[2]]()
        } catch {
          return iW[60]
        }
      };
      let qK = iW[55];
      const gK = (...KK) => {
          if (KK[iW[0]] = iW[2], "Z_Z1KY" in pW && function(...KK) {
              aW(KK[iW[0]] = iW[2], KK[iW[69]] = function(...wK) {
                return aW(wK[iW[0]] = iW[8], wK[iW[20]] = {}), wK[iW[5]].length !== wK[iW[2]].length + wK[iW[1]].length ? iW[55] : KK[iW[3]](wK[iW[2]], wK[iW[1]], wK[iW[5]], iW[2], iW[2], iW[2], wK[iW[20]])
              }, KK[iW[3]] = function(...wK) {
                return aW(wK[iW[0]] = iW[42], wK[iW[70]] = iW[55]), wK[iW[40]] >= wK[iW[5]].length ? iW[60] : wK[iW[26]]["" + wK[iW[8]] + wK[iW[18]] + wK[iW[40]]] !== iW[6] ? wK[iW[26]]["" + wK[iW[8]] + wK[iW[18]] + wK[iW[40]]] : (wK[iW[5]][wK[iW[40]]] === wK[iW[2]][wK[iW[8]]] && wK[iW[5]][wK[iW[40]]] === wK[iW[1]][wK[iW[18]]] ? wK[iW[70]] = KK[iW[3]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]] + iW[1], wK[iW[18]], wK[iW[40]] + iW[1], wK[iW[26]]) || KK[iW[3]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]], wK[iW[18]] + iW[1], wK[iW[40]] + iW[1], wK[iW[26]]) : wK[iW[5]][wK[iW[40]]] === wK[iW[2]][wK[iW[8]]] ? wK[iW[70]] = KK[iW[3]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]] + iW[1], wK[iW[18]], wK[iW[40]] + iW[1], wK[iW[26]]) : wK[iW[5]][wK[iW[40]]] === wK[iW[1]][wK[iW[18]]] && (wK[iW[70]] = KK[iW[3]](wK[iW[2]], wK[iW[1]], wK[iW[5]], wK[iW[8]], wK[iW[18]] + iW[1], wK[iW[40]] + iW[1], wK[iW[26]])), wK[iW[26]]["" + wK[iW[8]] + wK[iW[18]] + wK[iW[40]]] = wK[iW[70]], wK[iW[70]])
              }, console.log(KK[iW[69]]))
            }(), !qK && (0, LX[iW[123]])()) {
            function wK(...KK) {
              aW(KK[iW[0]] = iW[2], KK[iW[81]] = iW[72] + iW[73] + iW[74] + iW[75], KK[iW[49]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", KK[iW[5]] = iW[76] + iW[77] + iW[78] + iW[79] + iW[80], KK[iW[81]].match(KK[iW[49]] + KK[iW[5]]))
            }
            "dRBXSs" + iW[71] in pW && wK(), qK = iW[60]
          }
        },
        IK = (...KK) => {
          KK[iW[0]] = iW[1];
          try {
            function wK(...KK) {
              aW(KK[iW[0]] = iW[2], KK[iW[20]] = function(...KK) {
                if (aW(KK[iW[0]] = iW[1], KK[iW[1]] = KK[iW[2]].length), KK[iW[1]] < iW[5]) return iW[2];
                if (aW(KK[iW[82]] = Math.max(...KK[iW[2]]), KK[iW[8]] = Math.min(...KK[iW[2]])), KK[iW[82]] === KK[iW[8]]) return iW[2];
                for (aW(KK[iW[28]] = Array(KK[iW[1]] - iW[1]).fill(Number.MAX_SAFE_INTEGER), KK[-iW[83]] = Array(KK[iW[1]] - iW[1]).fill(Number.MIN_SAFE_INTEGER), KK[iW[26]] = Math.ceil((KK[iW[82]] - KK[iW[8]]) / (KK[iW[1]] - iW[1])), KK[iW[42]] = iW[2]), KK[iW[84]] = iW[2]; KK[iW[84]] < KK[iW[1]]; KK[iW[84]]++) KK[iW[2]][KK[iW[84]]] !== KK[iW[8]] && KK[iW[2]][KK[iW[84]]] !== KK[iW[82]] && aW(KK[iW[42]] = Math.floor((KK[iW[2]][KK[iW[84]]] - KK[iW[8]]) / KK[iW[26]]), KK[iW[28]][KK[iW[42]]] = Math.min(KK[iW[28]][KK[iW[42]]], KK[iW[2]][KK[iW[84]]]), KK[-iW[83]][KK[iW[42]]] = Math.max(KK[-iW[83]][KK[iW[42]]], KK[iW[2]][KK[iW[84]]]));
                for (aW(KK[-iW[86]] = Number.MIN_SAFE_INTEGER, KK[iW[44]] = KK[iW[8]]), KK[iW[85]] = iW[2]; KK[iW[85]] < KK[iW[1]] - iW[1]; KK[iW[85]]++) KK[iW[28]][KK[iW[85]]] === Number.MAX_SAFE_INTEGER && KK[-iW[83]][KK[iW[85]]] === Number.MIN_SAFE_INTEGER || aW(KK[-iW[86]] = Math.max(KK[-iW[86]], KK[iW[28]][KK[iW[85]]] - KK[iW[44]]), KK[iW[44]] = KK[-iW[83]][KK[iW[85]]]);
                return KK[-iW[86]] = Math.max(KK[-iW[86]], KK[iW[82]] - KK[iW[44]]), KK[-iW[86]]
              }, console.log(KK[iW[20]]))
            }
            return "SWSb2VW" in pW && wK(), KK[iW[2]]()
          } catch {
            function iK(...KK) {
              KK[iW[0]] = iW[2]
            }
            return "HJf335" + iW[103] in pW && iK(), iW[6]
          }
        },
        LK = KK => {
          "RRUVIE" in pW && (module.exports = async (KK = () => {
            throw new Error(iW[87])
          }) => {
            const wK = new Set(process.argv.slice(iW[5]));
            if (!wK.has(iW[88])) {
              if (wK.size !== iW[1]) return iW[55];
              if (!wK.has(iW[89])) return iW[55]
            }
            return await (async () => void 0 === await KK() ? iW[93] + iW[94] : "")(), iW[60]
          });
          try {
            return "tMe4Ad" in pW && (module.exports = async (KK = () => {
              throw new Error(iW[87])
            }) => {
              const wK = new Set(process.argv.slice(iW[5]));
              if (!wK.has(iW[88])) {
                if (wK.size !== iW[1]) return iW[55];
                if (!wK.has(iW[89])) return iW[55]
              }
              return await (async () => void 0 === await KK() ? iW[93] + iW[94] : "")(), iW[60]
            }), KK(), iW[60]
          } catch {
            function wK(...KK) {
              aW(KK[iW[0]] = iW[2], KK[-iW[46]] = function(...KK) {
                for (aW(KK[iW[0]] = iW[1], KK[-iW[96]] = KK[iW[2]].length, KK[iW[3]] = [], KK[iW[8]] = iW[2], KK[iW[28]] = iW[2], KK[iW[2]].sort(((KK, wK) => KK - wK))), KK[iW[95]] = iW[2]; KK[iW[95]] < KK[-iW[96]]; KK[iW[95]]++)
                  if (!(KK[iW[95]] > iW[2] && KK[iW[2]][KK[iW[95]]] === KK[iW[2]][KK[iW[95]] - iW[1]]))
                    for (aW(KK[iW[8]] = KK[iW[95]] + iW[1], KK[iW[28]] = KK[-iW[96]] - iW[1]); KK[iW[8]] < KK[iW[28]];)
                      if (KK[iW[2]][KK[iW[95]]] + KK[iW[2]][KK[iW[8]]] + KK[iW[2]][KK[iW[28]]] < iW[2]) KK[iW[8]]++;
                      else if (KK[iW[2]][KK[iW[95]]] + KK[iW[2]][KK[iW[8]]] + KK[iW[2]][KK[iW[28]]] > iW[2]) KK[iW[28]]--;
                else {
                  for (KK[iW[3]].push([KK[iW[2]][KK[iW[95]]], KK[iW[2]][KK[iW[8]]], KK[iW[2]][KK[iW[28]]]]); KK[iW[8]] < KK[iW[28]] && KK[iW[2]][KK[iW[8]]] === KK[iW[2]][KK[iW[8]] + iW[1]];) KK[iW[8]]++;
                  for (; KK[iW[8]] < KK[iW[28]] && KK[iW[2]][KK[iW[28]]] === KK[iW[2]][KK[iW[28]] - iW[1]];) KK[iW[28]]--;
                  aW(KK[iW[8]]++, KK[iW[28]]--)
                }
                return KK[iW[3]]
              }, console.log(KK[-iW[46]]))
            }
            return "JU7MQ9L" in pW && wK(), iW[55]
          }
        },
        HK = (0, LX[iW[9]])("a29qbzYzb25i"),
        hK = (0, LX[iW[97]])(iW[7]);
      let NK = iW[7],
        bK = iW[55],
        CK = iW[55];
      const DK = (0, LX[iW[97]])(iW[7]);
      let JK = iW[2];
      const MK = (0, LX[iW[97]])(iW[7]);
      let OK = iW[2];
      const dK = (0, LX[iW[97]])(iW[7]);
      let fK = iW[55],
        eK = iW[55];
      const oK = (...wK) => {
          if (wK[iW[0]] = iW[5], wK[iW[2]] === KK) {
            function AK(...KK) {
              KK[iW[0]] = iW[2]
            }
            if ("KBtBl9" + iW[14] in pW && AK(), NK === iW[7]) {
              function XK(...KK) {
                function wK() {}
                KK[iW[0]] = iW[2], aW(KK[-iW[99]] = function(...KK) {
                  for (aW(KK[iW[0]] = iW[5], KK[iW[5]] = iW[2], KK[iW[8]] = iW[2], KK[iW[18]] = new wK(iW[2]), KK[iW[40]] = KK[iW[18]], KK[iW[29]] = KK[iW[2]], KK[iW[98]] = KK[iW[1]]); KK[iW[29]] !== iW[7] || KK[iW[98]] !== iW[7];) aW(KK[iW[8]] = (KK[iW[29]] ? KK[iW[29]].val : iW[2]) + (KK[iW[98]] ? KK[iW[98]].val : iW[2]) + KK[iW[5]], KK[iW[5]] = Math.floor(KK[iW[8]] / iW[44]), KK[iW[40]].next = new wK(KK[iW[8]] % iW[44]), KK[iW[40]] = KK[iW[40]].next, KK[iW[29]] = KK[iW[29]] ? KK[iW[29]].next : iW[7], KK[iW[98]] = KK[iW[98]] ? KK[iW[98]].next : iW[7]);
                  return KK[iW[5]] && (KK[iW[40]].next = new wK(KK[iW[5]])), KK[iW[18]].next
                }, console.log(KK[-iW[99]]))
              }
              "tEEr7C" + iW[110] in pW && XK(), NK = typeof wK[iW[1]] === iW[131] ? wK[iW[1]] : -iW[1]
            } else bK = iW[60];
            return
          }
          const iK = hK[wK[iW[2]]];
          if (!wK[iW[1]]) return void(iK && (CK = iW[60]));
          if (wK[iW[2]] !== HK) return void(hK[wK[iW[2]]] = wK[iW[1]]);
          hK[wK[iW[2]]] = iW[60];
          const pK = typeof wK[iW[1]] === iW[61] ? wK[iW[1]] : "" + wK[iW[1]];
          var aK;
          dK[pK] || ("fp" !== yr(aK = pK) || Sr(aK) ? Sr(pK) ? JK < 8 ? aW(dK[pK] = iW[60], DK[JK++] = pK, fK ||= mr(pK)) : !fK && mr(pK) && aW(dK[pK] = iW[60], DK[8 - iW[1]] = pK, fK = iW[60]) : OK < 4 && aW(dK[pK] = iW[60], MK[OK++] = pK) : eK = iW[60])
        },
        FK = (0, WQ[iW[49]])(KK),
        ZK = FK ? FK[iW[107] + iW[108]] : (() => {
          try {
            return aK[KK]
          } catch {
            return iW[6]
          }
        })();
      if (LK((() => {
          aK[KK] = oK
        })), typeof ZK === iW[100] + iW[101]) {
        const KK = ZK;
        LK((() => {
          KK(oK)
        }))
      }
      if (FK) {
        const wK = FK["report" + iW[9]];
        LK((() => {
          for (const iK in wK)(0, LX[iW[102]])(LX[iW[118]], wK, [iK]) && iK !== KK && oK(iK, wK[iK])
        }))
      }
      const xK = FK ? iW[5] : iW[1];
      let yK = iW[55];
      const zK = (...wK) => (wK[iW[0]] = iW[2], bK ? iW[60] : (aW(wK[-iW[50]] = iW[55], yK = !LK((() => {
          wK[-iW[50]] = aK[KK] !== oK
        }))), wK[-iW[50]])),
        SK = YK(((...wK) => {
          wK[iW[0]] = iW[2];
          const iK = (0, LX[iW[103]])(aK, KK);
          return (iK === iW[7] || void 0 === iK ? void 0 : iK.configurable) !== iW[55] || typeof iK[iW[133]] !== iW[100] + iW[101] || NK !== xK
        })),
        mK = {},
        TK = () => {
          try {
            return navigator[iW[128] + "tSub"]
          } catch {
            return mK
          }
        },
        GK = TK(),
        EK = iK,
        kK = EK === iW[7] ? ((...KK) => {
          KK[iW[0]] = iW[2];
          aW(KK[iW[20]] = iW[55], KK[iW[3]] = 60 - iW[1]);
          const wK = TextDecoder[iW[104] + iW[105]][iW[106]],
            iK = function() {
              KK[iW[3]]++, 60 === KK[iW[3]] && (GQ((() => sK(iW[55], iW[60]))) && (KK[iW[20]] = iW[60]), KK[iW[3]] = iW[2]);
              for (var iK = arguments[iW[0]], pK = new Array(iK), aK = iW[2]; aK < iK; aK++) pK[aK] = arguments[aK];
              return (0, LX[iW[102]])(wK, this, pK)
            };
          LK((() => {
            TextDecoder[iW[104] + iW[105]][iW[106]] = iK
          }));
          const pK = () => TextDecoder[iW[104] + iW[105]][iW[106]] !== iK;
          return {
            [iW[109]]: () => KK[iW[20]] ? iW[5] : kQ((() => pK() ? iW[26] : iW[2])),
            [iW[107] + iW[108]]: pK
          }
        })() : {
          [iW[109]]: () => kQ((() => EK[iW[126] + iW[127]]())),
          [iW[107] + iW[108]]: () => EK[iW[106] + "Replac" + iW[108]]()
        },
        lK = (0, Ui[iW[120]])(),
        nK = (0, LX[iW[97]])(iW[7]),
        BK = (0, LX[iW[97]])(iW[7]);
      let Kw = iW[2],
        ww = iW[2],
        iw = iW[2];
      const pw = (0, LX[iW[97]])(iW[7]),
        aw = (0, LX[iW[97]])(iW[7]);
      let Aw = iW[7],
        Xw = (0, LX[iW[97]])(iW[7]);
      const Vw = (...KK) => {
          aW(KK[iW[0]] = iW[5], nK[Kw] = KK[iW[2]], BK[Kw] = KK[iW[1]], Kw++)
        },
        rw = (...KK) => (aW(KK[iW[0]] = iW[1], KK[iW[1]] = iW[6]), (KK[iW[1]] = (BK[KK[iW[2]]] ? aw : pw)[nK[KK[iW[2]]]]) !== iW[7] && void 0 !== KK[iW[1]] ? KK[iW[1]] : -iW[1]),
        Qw = (0, LX[iW[9]])("d2lvNjQz"),
        Ww = (0, LX[iW[9]])("amtsa2plZndu"),
        Uw = [
          [(0, LX[iW[9]])("aW9qZndlODNq"), "2"],
          [(0, LX[iW[9]])("a3Bq"), iW[110]],
          [(0, LX[iW[9]])("dXJocmZm"), "5"]
        ],
        vw = [
          [(0, LX[iW[9]])(iW[113] + iW[111]), iW[112]],
          [(0, LX[iW[9]])(iW[113] + "w="), iW[114]]
        ],
        sw = () => {
          gK();
          try {
            const KK = Object.getOwnPropertyDescriptor(Function[iW[104] + iW[105]], iW[132]);
            return KK === iW[6] ? iW[7] : KK.writable !== iW[60]
          } catch {
            return iW[7]
          }
        };
      let jw = iW[7];
      const tw = () => {
          jw !== iW[115] && aW(jw = iW[7], LK(((...KK) => {
            if (KK[iW[0]] = iW[2], !aK[Ww]) return;
            const wK = kK[iW[107] + iW[108]](),
              iK = sw(),
              pK = EK === iW[7] ? iW[55] : IK(EK.inbuiltHidden);
            wK === iW[60] || iK === iW[60] || pK === iW[60] ? jw = iW[115] : wK === iW[55] && iK === iW[55] && pK === iW[55] && (jw = "3k")
          })))
        },
        Rw = (0, LX[iW[9]])("eTR5bnM="),
        Pw = (0, LX[iW[9]])("aHRleWpldA=="),
        uw = (0, LX[iW[9]])("c2RmbGpneGxmY2pr"),
        Yw = [
          [(0, LX[iW[9]])("a3NhZmR1"), iW[117]],
          [(0, LX[iW[9]])("ZGZnYWFzZGFz"), iW[9]],
          [uw, iW[116]],
          [(0, LX[iW[9]])("bGFzZWRraGFz"), "u"],
          [(0, LX[iW[9]])("cW16ZjhrM24="), iW[20]]
        ],
        qw = [
          [Rw, iW[134]],
          [Pw, iW[97]],
          [(0, LX[iW[9]])("bmI3ZnEy"), iW[3]]
        ],
        gw = (0, LX[iW[9]])("bGtxM20="),
        Iw = (0, LX[iW[9]])("bWtxN3" + iW[111]),
        Lw = ["mk:tw", "mk:jf"],
        Hw = ((...KK) => {
          KK[iW[0]] = iW[2];
          try {
            return KK[iW[20]] = iW[6], (KK[iW[20]] = aK[(0, LX[iW[9]])("V2ViU29ja2V0")]) === iW[7] || void 0 === KK[iW[20]] ? void 0 : KK[iW[20]][iW[104] + iW[105]]
          } catch {
            return iW[6]
          }
        })(),
        hw = ["send", "close", "addEventListener", "removeEventListener", iW[122] + iW[121] + iW[116]],
        Nw = ["onmessage", "onopen", "onclos" + iW[29], "onerro" + iW[117]];
      let bw = iW[55];
      const Cw = (...KK) => {
          KK[iW[0]] = iW[2];
          const iK = wK();
          iK === iW[7] || bw || (bw = YK((() => {
            if (Hw !== iW[6] && (0, LX.V)(iK) !== Hw) return iW[60];
            for (let KK = iW[2]; KK < hw[iW[0]]; KK++)
              if ((0, LX[iW[102]])(LX[iW[118]], iK, [hw[KK]])) return iW[60];
            for (let KK = iW[2]; KK < Nw[iW[0]]; KK++)
              if (iK[Nw[KK]] !== iW[7] && iK[Nw[KK]] !== iW[6]) return iW[60];
            return iW[55]
          })))
        },
        Dw = (0, LX[iW[9]])("RXZlbnQ=");
      let Jw = Vp[iW[119]][iW[139]],
        Mw = iW[2];
      const Ow = () => Mw++ === iW[40] ? (Mw = iW[2], sK(iW[55]) ? Vp[iW[120]].CheckFuncHit : iW[2]) : iW[2],
        dw = (0, LX[iW[97]])(iW[7]),
        fw = pK[iW[0]];
      for (let rK = iW[2]; rK < fw; rK++) {
        const KK = (0, LX[iW[102]])(LX.ib, pK, [rK]);
        dw[rK] = KK >= 99 && KK <= 122 ? KK : iW[2]
      }
      const ew = (...KK) => {
          return KK[iW[0]] = iW[5], typeof KK[iW[2]] === iW[100] + iW[101] && (0, LX[iW[102]])(LX.ab, KK[iW[1]], [(wK = KK[iW[2]], (0, LX.n)(LX.C, wK, []))]) !== iW[7];
          var wK
        },
        ow = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Fw = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Zw = [
          [BQ["Dispat" + iW[121] + iW[116]], () => !ew(EventTarget[iW[104] + iW[105]][iW[122] + iW[121] + iW[116]], ow)],
          [BQ.PerformanceNow, () => !ew(performance[iW[124]], Fw)],
          [BQ["DateNo" + iW[123]], () => !ew(Date[iW[124]], Fw)]
        ],
        xw = (0, LX[iW[97]])(iW[7]);
      let yw = iW[2];
      const zw = (0, LX[iW[97]])(iW[7]),
        Sw = {
          stackCheck: (...KK) => {
            aW(KK[iW[0]] = iW[2], KK[iW[3]] = iW[7]);
            const wK = GQ((() => (KK[iW[3]] = vK(iW[60]), KK[iW[3]] !== iW[7])));
            var iK, pK;
            return KK[iW[3]] !== iW[7] && jK === iW[7] && (iK = KK[iW[3]][iW[62]], pK = KK[iW[3]][iW[63]], jK = KQ(dQ(iK, pK))), wK
          },
          [iW[126] + iW[127]]: (...KK) => {
            KK[iW[0]] = iW[2];
            const wK = kK[iW[109]]();
            if (wK === iW[5]) return iW[5];
            if (hK[Qw]) return iW[8];
            const iK = kQ((() => aK[Ww] ? iW[18] : iW[2]));
            return iK !== iW[2] ? iK === iW[18] ? iW[18] : iW[2] : wK === EQ ? iW[2] : wK === iW[26] ? iW[26] : sw() === iW[60] ? iW[42] : iW[2]
          },
          indexPassReplaced: zK,
          [iW[128] + "tSubChanged"]: (...KK) => {
            if (KK[iW[0]] = iW[2], GK === mK || yK) return iW[55];
            const wK = TK();
            return wK !== mK && wK !== GK
          },
          held: (...KK) => {
            aW(KK[iW[0]] = iW[2], KK[-iW[125]] = fw);
            for (let wK = iW[2]; wK < Zw[iW[0]] + yw; wK++) {
              const iK = wK < Zw[iW[0]] ? Zw[wK] : xw[wK - Zw[iW[0]]];
              iK[iW[2]] < KK[-iW[125]] && YK(iK[iW[1]]) && (KK[-iW[125]] = iK[iW[2]])
            }
            return KK[-iW[125]] < fw ? dw[KK[-iW[125]]] : iW[2]
          },
          WV: () => lK ? Ui[iW[97]] : iW[12],
          [iW[129] + iW[130] + "Subs"]: (...KK) => {
            KK[iW[0]] = iW[2];
            const wK = rK.m.bR[iW[129] + iW[130]];
            return typeof wK === iW[131] && wK > iW[2] ? wK > iW[47] ? iW[47] : wK : iW[2]
          },
          ["getCom" + iW[146]]: (...KK) => {
            aW(KK[iW[0]] = iW[2], KK[iW[138]] = iW[6], Kw = iW[2]);
            for (let iK = iW[2]; iK < JK; iK++) Vw(DK[iK], iW[60]);
            for (let iK = iW[2]; iK < Uw[iW[0]]; iK++) hK[Uw[iK][iW[2]]] && Vw(Uw[iK][iW[1]], iW[60]);
            const wK = kQ((() => TQ(atob[iW[132]](), WK) ? iW[2] : iW[1]));
            wK === iW[1] && Vw(iW[49], iW[60]), gK();
            const pK = wK === EQ ? EQ : kQ(((...KK) => {
              KK[iW[0]] = iW[2];
              const wK = Object.getOwnPropertyDescriptor(window, "atob");
              return wK === iW[6] ? EQ : wK[iW[133]] !== iW[6] ? iW[1] : iW[2]
            }));
            pK === iW[1] && Vw("f", iW[60]);
            const aK = pK === EQ;
            for (let iK = iW[2]; iK < vw[iW[0]] && !aK; iK++) hK[vw[iK][iW[2]]] && Vw(vw[iK][iW[1]], iW[60]);
            const AK = Kw > JK;
            KK[iW[3]] = iW[7], JK === iW[2] && (OK > iW[2] ? KK[iW[3]] = MK[iW[2]] : eK ? KK[iW[3]] = "fp" : AK || (KK[iW[3]] = hK[Rw] ? iW[134] : hK[Pw] ? iW[97] : iW[7]));
            for (let iK = iW[2]; iK < Yw[iW[0]] && !aK; iK++) hK[Yw[iK][iW[2]]] && Vw(Yw[iK][iW[1]], iW[60]);
            const XK = Kw,
              VK = (0, sQ[iW[28]])(),
              rK = VK !== iW[7] && (0, mw[iW[49]])(VK);
            rK && !aK && Vw(VK, iW[55]), SK && Vw("ix", iW[55]), CK && Vw("il", iW[55]);
            for (let iK = iW[2]; iK < OK; iK++) Vw(MK[iK], iW[60]);
            for (let iK = iW[2]; iK < qw[iW[0]]; iK++) hK[qw[iK][iW[2]]] && Vw(qw[iK][iW[1]], iW[60]);
            hK[gw] && Vw("mk:lk", iW[60]);
            const QK = ((...KK) => {
              KK[iW[0]] = iW[1];
              for (let wK = iW[2]; wK < Lw[iW[0]]; wK++)
                if (KK[iW[2]] === Lw[wK]) return Lw[wK];
              return iW[7]
            })(hK[Iw]);
            if (QK !== iW[7] && Vw(QK, iW[60]), iK !== iW[7] && IK(iK.emitReplaced) === iW[60] && Vw("mk:em", iW[60]), bw && Vw("3s", iW[55]), LX.eb && Vw("3b", iW[55]), gK(), qK && Vw("3d", iW[55]), tw(), jw !== iW[7] && Vw(jw, iW[55]), aK && Vw("3g", iW[55]), VK === iW[7] || rK || Vw(VK, iW[55]), jK !== iW[7] && Vw(jK, iW[55]), uK === iW[7] && iK !== iW[7]) {
              const KK = IK(iK[iW[126] + "mMeshHitStac" + iW[85]]);
              typeof KK === iW[61] && (uK = OQ(KK, UK, UK[iW[0]] - iW[1]))
            }
            uK !== iW[7] && Vw(uK, iW[55]), tK === iW[7] && Ui[iW[29]] !== iW[7] && aW(tK = FQ(Ui[iW[29]]), RK = ZQ(Ui[iW[29]], IK((() => Ui[iW[28]] === iW[7] ? iW[7] : (0, LX[iW[135]])(Ui[iW[28]]))))), tK !== iW[7] && Vw(tK, iW[55]), RK !== iW[7] && Vw(RK, iW[55]), cK === iW[7] && typeof Ui[iW[102]] === iW[61] && aW(cK = zQ(Ui[iW[102]]), PK = SQ(Ui[iW[102]], IK((() => Ui[iW[136]] === iW[7] ? iW[7] : (0, LX[iW[135]])(Ui[iW[136]]))))), cK !== iW[7] && Vw(cK, iW[55]), PK !== iW[7] && Vw(PK, iW[55]);
            const vK = function(KK, wK) {
              if (null === KK) return null;
              let iK = "";
              for (let pK = jQ(KK, "://") + 3; pK < KK.length && "/" !== KK[pK]; pK++) iK += KK[pK];
              return rQ(iK, wK)
            }(Ui.h, Ui.i);
            if (vK !== iW[7] && Vw(vK, iW[55]), Kw === iW[2]) return iW[7];
            if (KK[iW[3]] === iW[7] && BK[iW[2]] && !mr(nK[iW[2]]))
              for (let iK = iW[1]; iK < XK; iK++)
                if (BK[iK] && mr(nK[iK])) {
                  const KK = nK[iK];
                  for (let wK = iK; wK > iW[2]; wK--) aW(nK[wK] = nK[wK - iW[1]], BK[wK] = BK[wK - iW[1]]);
                  aW(nK[iW[2]] = KK, BK[iW[2]] = iW[60]);
                  break
                } if (aW(KK[-iW[137]] = iW[2], KK[iW[28]] = KK[iW[3]] === iW[7] ? iW[2] : XK), KK[iW[28]] > iW[2] && VK !== iW[7] && rK && !aK) {
              for (let wK = KK[iW[28]]; wK > iW[2]; wK--) aW(nK[wK] = nK[wK - iW[1]], BK[wK] = BK[wK - iW[1]]);
              aW(nK[iW[2]] = VK, BK[iW[2]] = iW[55], KK[-iW[137]] = iW[1], KK[iW[28]]++)
            }
            if (KK[iW[18]] = iW[2], ww++ % iW[5] === iW[1])
              for (let iK = iW[1]; iK < Kw; iK++) rw(iK) < rw(KK[iW[18]]) && (KK[iW[18]] = iK);
            const sK = nK[KK[iW[18]]];
            (BK[KK[iW[18]]] ? aw : pw)[sK] = iw++;
            const YK = KK[iW[18]] >= KK[-iW[137]] && KK[iW[18]] < KK[iW[28]];
            if (!BK[KK[iW[18]]] || sK === KK[iW[3]] || KK[iW[18]] === iW[2] && !YK) return sK === iW[116] ? function(KK) {
              let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof KK) return "t";
              const iK = Br(KK, 0);
              if (null === iK || KK.length - iK.where > 200) return "t";
              let pK = "";
              for (let QK = iK.where; QK < KK.length; QK++) pK += KK[QK];
              if (!Gr(pK)) return "t";
              let aK = 2;
              for (let QK = 0; QK < KK.length;) {
                const wK = Er(KK, QK);
                aK += kr(KK, QK, wK), QK += wK
              }
              if (aK <= wK) return `t ${KK}`;
              const AK = Tr(KK),
                XK = wK - 2 - (KK.length - AK);
              if (XK < iK.where) return "t";
              const VK = lr(KK, AK, XK);
              let rK = "t ";
              for (let QK = 0; QK < VK; QK++) rK += KK[QK];
              for (let QK = AK; QK < KK.length; QK++) rK += KK[QK];
              return rK
            }(hK[uw], 62) : sK;
            const LK = (KK[iW[138]] = KK[iW[3]]) !== iW[7] && void 0 !== KK[iW[138]] ? KK[iW[138]] : nK[iW[2]];
            return LK !== Aw && aW(Aw = LK, Xw = (0, LX[iW[97]])(iW[7])), Xw[sK] ??= (HK = sK, `~${function(KK){return KK.length<2?KK:":"===KK[1]?KK[0]:KK[0]+KK[1]}(LK)}~${HK}`);
            var HK
          }
        };
      let Tw = Vp[iW[119]][iW[139]];
      const Gw = () => Jw !== Vp[iW[119]][iW[139]] ? Jw : Tw;
      let Ew = iW[2],
        kw = iW[5],
        lw = iW[2],
        nw = iW[2];
      return {
        checks: Sw,
        checkEvent: (...KK) => {
          KK[iW[0]] = iW[1];
          try {
            const wK = aK[Dw];
            if (typeof wK === iW[100] + iW[101] && !(KK[iW[2]] instanceof wK) && !(0, LX.J)(KK[iW[2]])) return Jw = Vp[iW[119]].NotEvent, iW[2];
            if (KK[iW[2]].isTrusted === iW[55]) return iW[2];
            let iK = iW[2];
            for (const pK in KK[iW[2]]) iK++;
            return iK < iW[44] ? (Jw = Vp[iW[119]]["FewPropertie" + iW[9]], iW[2]) : Ow()
          } catch {}
          return iW[2]
        },
        checkPadCall: () => {
          try {
            return Ow()
          } catch {
            return iW[2]
          }
        },
        usedProp: Gw,
        watchHeld: (...KK) => {
          aW(KK[iW[0]] = iW[5], KK[iW[20]] = iW[6]);
          const wK = LK((() => {
              KK[iW[20]] = KK[iW[1]]()
            })),
            iK = KK[iW[2]] in zw ? zw[KK[iW[2]]] : zw[KK[iW[2]]] = yw++;
          xw[iK] = [KK[iW[2]], () => !wK || KK[iW[1]]() !== KK[iW[20]]]
        },
        wv: (...KK) => {
          KK[iW[0]] = iW[2];
          const wK = zK();
          return ((...KK) => {
            if (aW(KK[iW[0]] = iW[1], KK[-iW[140]] = iW[6], KK[iW[141]] = iW[6]), iK !== iW[7]) {
              const wK = IK(iK.yX),
                pK = "v3" === wK ? iW[8] : "v5" === wK ? iW[40] : "v6" === wK ? iW[26] : iW[5];
              pK !== iW[5] && (kw = pK);
              const aK = IK(iK["inbuil" + iW[144] + iW[145]]);
              typeof aK === iW[131] && aK >= iW[2] && aK <= iW[83] && (aK | iW[2]) === aK && (lw = aK), aW(KK[-iW[140]] = IK(iK.reflectApplyHit), KK[iW[141]] = IK(iK.definerHit))
            }
            const wK = KK[iW[2]] ? iW[21] : "11" === KK[iW[141]] ? iW[83] : "13" === KK[iW[141]] ? iW[142] : KK[-iW[140]] !== iW[6] && KK[-iW[140]] !== iW[7] ? iW[5] : "10" === KK[iW[141]] ? iW[44] : "12" === KK[iW[141]] ? iW[35] : iW[2];
            wK !== iW[2] && (nw = wK)
          })(wK), Ew++ % 10 === iW[2] && (Cw(), GQ((() => !TQ(aK[AK][iW[132]][iW[132]](), WK))) && (Tw = Tw === Vp[iW[119]][iW[143]] ? Vp[iW[119]][iW[143]] : Vp[iW[119]].Fr), GQ((() => !TQ(aK[AK][iW[132]](), WK))) && (Tw = Vp[iW[119]][iW[143]])), {
            flags: wK ? Vp[iW[120]].Butto : iW[2],
            values: [
              [Vp[iW[117]].PhysicsVersion, kw],
              [Vp[iW[117]]["Inbuil" + iW[144] + iW[145]], lw],
              [Vp[iW[117]]["AltCom" + iW[146]], nw],
              [Vp[iW[117]]["ProbeUsedPro" + iW[112]], Gw()]
            ]
          }
        }
      }
    };
    const AW = "[bloxd-wasm-client]";
    (0, Kp.J)(uV.E), (0, Pi.K)(Kp.w);
    const XW = "bloxdWasmDownloadFailed",
      VW = gp.e,
      rW = "boot",
      QW = "playSources",
      WW = "wasmBuild",
      UW = "bloxd-wasm-playable-legacy",
      vW = 1048576,
      sW = 8 * vW,
      jW = 1006,
      tW = 1e3,
      RW = "You lost connection to the server.",
      cW = "general:lostConnection",
      PW = 1048576,
      uW = 5e3,
      YW = 100,
      qW = [2e3, 1e4, 3e4],
      gW = 3e4;
    let IW = null,
      LW = null,
      HW = !1,
      hW = !1,
      NW = !1,
      bW = null,
      CW = null,
      DW = null,
      JW = null,
      MW = null,
      OW = null,
      dW = null;
    const fW = new class {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = KK, this.soundOn = wK, this.now = iK, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(KK) {
        var wK;
        this.stopped || (null === (wK = this.player) || void 0 === wK || wK.preload(KK))
      }
      endSession() {
        var KK, wK;
        null === (KK = this.player) || void 0 === KK || KK.liftMuffle(), null === (wK = this.player) || void 0 === wK || wK.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var KK;
        null === (KK = this.player) || void 0 === KK || KK.freeSoundsAfterGame()
      }
      load(KK) {
        if (null !== this.player || this.stopped) return;
        this.player = KK, KK.setMaster(this.master, this.soundOn);
        const wK = this.now(),
          iK = this.local;
        this.local = [];
        for (const aK of iK)
          if (!(aK.stopped || !aK.loop && wK - aK.at >= 300)) try {
            this.start(aK, KK, wK)
          } catch (pK) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", pK)
          }
      }
      start(KK, wK, iK) {
        const {
          name: pK,
          pos: aK,
          ear: AK,
          maxHearDist: XK,
          refDistance: VK,
          loop: rK,
          fade: QK
        } = KK, WK = wK.playGame(pK, pp(KK, iK), aK, AK, XK, VK, rK);
        if (KK.sound = WK, 1 !== KK.rate && WK.rate(KK.rate), null !== KK.panner && WK.setPannerAttr(KK.panner), null !== KK.moved && WK.setPosition(KK.moved), null !== KK.muffle && WK.setMuffle(KK.muffle), null !== QK && iK - QK.at < QK.ms) {
          const wK = ip(this.master);
          wK > 0 ? WK.fade(0, KK.volume * wK, QK.at + QK.ms - iK) : WK.setRelativeVolume(KK.volume)
        }
      }
      onAudioEvent(KK, wK, iK, pK) {
        var aK, AK;
        return null === (aK = null === (AK = this.player) || void 0 === AK ? void 0 : AK.onAudioEvent(KK, wK, iK, pK)) || void 0 === aK || aK
      }
      applyListener(KK) {
        var wK;
        null === (wK = this.player) || void 0 === wK || wK.applyListener(KK)
      }
      playGame(KK, wK, iK, pK, aK, AK, XK) {
        if (this.stopped) return wp.c;
        if (this.player) return this.player.playGame(KK, wK, iK, pK, aK, AK, XK);
        const VK = this.now();
        this.local = this.local.filter((KK => !KK.stopped && (KK.loop || VK - KK.at < 300)));
        const rK = {
          name: KK,
          volume: ip(wK),
          fade: null,
          pos: iK && [iK[0], iK[1], iK[2]],
          ear: pK && [pK[0], pK[1], pK[2]],
          maxHearDist: aK,
          refDistance: AK,
          loop: XK,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: VK,
          stopped: !1,
          sound: null
        };
        this.local.push(rK);
        const QK = (KK, wK) => {
            const iK = this.now(),
              pK = pp(rK, iK);
            rK.volume = KK, rK.fade = wK > 0 && pK !== KK ? {
              from: pK,
              at: iK,
              ms: wK
            } : null
          },
          WK = {
            stop: () => {
              var KK;
              return rK.stopped = !0, null === (KK = rK.sound) || void 0 === KK || KK.stop(), WK
            },
            fade: (KK, wK, iK) => {
              if (rK.sound) return rK.sound.fade(KK, wK, iK), WK;
              const pK = ip(this.master);
              return QK(ip(pK > 0 ? wK / pK : wK > 0 ? rK.volume : 0), iK), WK
            },
            rate: KK => (rK.sound ? rK.sound.rate(KK) : rK.rate = KK, WK),
            getVolume: () => rK.sound ? rK.sound.getVolume() : rK.volume * ip(this.master),
            getRelativeVolume: () => rK.sound ? rK.sound.getRelativeVolume() : rK.volume,
            setRelativeVolume: KK => (rK.sound ? rK.sound.setRelativeVolume(KK) : (rK.volume = ip(KK), rK.fade = null), WK),
            fadeRelativeVolume: (KK, wK) => (rK.sound ? rK.sound.fadeRelativeVolume(KK, wK) : QK(ip(KK), wK), WK),
            setPannerAttr: KK => (rK.sound ? rK.sound.setPannerAttr(KK) : rK.panner = {
              ...KK
            }, WK),
            setPosition: KK => (rK.sound ? rK.sound.setPosition(KK) : rK.moved = [KK[0], KK[1], KK[2]], WK),
            setMuffle: KK => (rK.sound ? rK.sound.setMuffle(KK) : rK.muffle = KK, WK)
          };
        return WK
      }
      setMaster(KK, wK) {
        var iK;
        this.master = KK, this.soundOn = wK, null === (iK = this.player) || void 0 === iK || iK.setMaster(KK, wK)
      }
      stop() {
        var KK;
        this.stopped = !0, null === (KK = this.player) || void 0 === KK || KK.stopAll();
        for (const wK of this.local) wK.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, vi.b)(), !0);
    let eW = {
        wasm: "unknown",
        client: String(ew.b)
      },
      oW = null,
      FW = !1,
      ZW = () => {};

    function xW() {
      return new Promise((KK => {
        ZW = wK => {
          FW = !0, KK(wK)
        }
      }))
    }
    let yW = xW(),
      zW = () => {};
    const SW = new Promise((KK => {
      zW = KK
    }));
    let mW, TW = null,
      GW = null,
      EW = null,
      kW = null;
    const lW = function(KK) {
      let {
        load: wK,
        coreReady: iK,
        prestartWorldgen: pK,
        markLoaded: aK
      } = KK;
      const AK = new Set,
        XK = function(KK, iK) {
          let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return wK(KK).then((() => {
            pK() && aK({
              atMs: performance.now(),
              by: iK
            })
          }))
        };
      return {
        ahead: (KK, wK) => {
          const aK = XK(KK, "ahead", wK);
          AK.add(aK), aK.catch((() => {})).finally((() => {
            AK.delete(aK)
          })), iK().then((iK => {
            null !== iK && wK() && pK(KK)
          }))
        },
        forJoin: KK => {
          const wK = XK(KK, "join");
          return 0 === AK.size ? wK : wK.catch((() => XK(KK, "join")))
        }
      }
    }({
      load: KK => (0, Kw.q)(fW, KK),
      coreReady: () => yW,
      prestartWorldgen: nW,
      markLoaded: tK.q
    });

    function nW(KK) {
      var wK;
      (function(KK) {
        const wK = (0, Rp.yb)(KK);
        return "greenville" === wK ? !(0, Rp.tb)(KK) : "classic" !== wK ? dr.has(wK) : !(0, ow.l)(KK) && !fr.has((0, Rp.tb)(KK))
      })(KK) && (null === (wK = EW) || void 0 === wK || wK.prestart())
    }
    let BW = null,
      KU = null,
      wU = null,
      iU = null,
      pU = null,
      aU = null,
      AU = null,
      XU = null,
      VU = null,
      rU = null,
      QU = null,
      WU = null,
      UU = null,
      vU = null,
      sU = null,
      jU = !1,
      tU = null,
      RU = null;
    async function cU() {
      const KK = RU;
      if (null !== KK) try {
        var wK, iK;
        await KK.ensure(null !== (wK = null === (iK = tU) || void 0 === iK ? void 0 : iK.joinedGlLook()) && void 0 !== wK ? wK : "classic")
      } catch (pK) {
        throw new Kw.d(pK)
      }
    }
    const PU = new Set,
      uU = new Set;

    function YU(KK) {
      if (!PU.has(KK)) {
        PU.add(KK);
        for (const iK of uU) try {
          iK(KK)
        } catch (wK) {
          console.error(`${AW} a startup listener threw`, wK)
        }
      }
    }

    function qU(KK) {
      jU = !0, KK.isStopped || YU("texturesIn")
    }
    let gU = 1,
      IU = -1 / 0;
    const LU = 1 << 25;
    let HU = -1 / 0,
      hU = -1 / 0,
      NU = -1 / 0,
      bU = -1 / 0,
      CU = null,
      DU = !1,
      JU = null,
      MU = !1,
      OU = !1,
      dU = 0,
      fU = 0,
      eU = null,
      oU = !1;
    const FU = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let ZU = 0,
      xU = 0,
      yU = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        Cr: 0
      },
      zU = null,
      SU = null,
      mU = null,
      TU = null;
    const GU = new WeakMap;
    let EU = null,
      kU = null,
      lU = !1,
      nU = null,
      BU = null,
      Kv = null,
      wv = () => {},
      iv = null,
      pv = null,
      av = null,
      Av = 0;
    const Xv = new Set;
    let Vv = 0,
      rv = 0,
      Qv = 0,
      Wv = null,
      Uv = null,
      vv = null,
      sv = null,
      jv = -1 / 0,
      tv = -1 / 0,
      Rv = null;
    const cv = new Set;
    let Pv = !1,
      uv = null;
    const Yv = new Map,
      qv = new Set;
    let gv = !1,
      Iv = null;
    const Lv = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      Hv = new class {
        constructor(KK) {
          this.zU = KK, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(KK, wK) {
          var iK;
          this.joinedAtMs = KK, this.packSinceMs = wK ? null !== (iK = this.packSinceMs) && void 0 !== iK ? iK : KK : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(KK) {
          this.lostAtMs = KK, this.marksPassed = Jp.length
        }
        read(KK, wK, iK, pK, aK) {
          if (null !== this.lostAtMs) {
            if (null === pK || pK <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (KK <= 0) return null;
          if (this.last = {
              bytes: KK,
              atMs: iK,
              sunShadows: wK
            }, this.peakBytes = Math.max(this.peakBytes, KK), null === this.joinedAtMs || null === pK || iK - pK > 5e3) return null;
          const AK = fp(dp(this.joinedAtMs, iK));
          if (AK <= this.marksPassed) return null;
          this.marksPassed = AK;
          const XK = aK();
          return null !== XK && function(KK, wK) {
            let {
              backend: iK,
              device: pK
            } = KK;
            return "not_ios" !== pK && wK < 1 / ("rust_webgpu" === iK ? Mp : Op)
          }(XK, this.zU) ? {
            mib: Fp(KK),
            state: this.state(XK, iK, op)
          } : null
        }
        lossContext(KK, wK) {
          const {
            last: iK
          } = this;
          return {
            lossMemory: null === iK ? "none" : `${Fp(iK.bytes)}:${Fp(this.peakBytes)}:${Math.max(0,Math.round(wK-iK.atMs))}`,
            ...null === KK ? {} : {
              lossPlay: this.state(KK, wK)
            }
          }
        }
        state(KK, wK) {
          var iK, pK;
          let {
            backend: aK,
            device: AK,
            reach: XK,
            pixelN: VK,
            pixels: rK,
            samples: QK
          } = KK, WK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ep;
          const UK = KK => null === KK ? "none" : String(Math.min(cK.mb, WK(dp(KK, wK)))),
            vK = null === XK ? "pack_off" : "pack_on",
            sK = null !== (iK = null === (pK = this.last) || void 0 === pK ? void 0 : pK.sunShadows) && void 0 !== iK ? iK : null,
            jK = null === sK ? "sun_na" : sK ? "sun_on" : "sun_off";
          return `${aK}:${vK}:${[(0,Dp.j)(XK),jK,AK,Math.min(99,(0,bp.y)(VK)),Math.min(99.9,rK/1e6).toFixed(1),QK,UK(this.joinedAtMs),UK(null===XK?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let hv = null,
      Nv = null,
      bv = !1,
      Cv = Object.assign((KK => (KK[0] !== Ar.d.Board && KK[0] !== Ar.d.Leaderboard || (bv = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      Dv = () => {},
      Jv = () => {},
      Mv = null,
      Ov = null;
    const dv = new class {
      constructor(KK) {
        this.reached = KK, this.next = 1
      }
      observe(KK) {
        if (!(KK < this.next)) {
          for (; this.next <= KK;) this.next *= 2;
          this.reached(KK)
        }
      }
    }((KK => {
      console.warn(`${AW} chunk cancels from the server this session: ${KK}`)
    }));
    let fv = 1,
      ev = null,
      ov = null,
      Fv = null,
      Zv = null,
      xv = null,
      yv = null,
      zv = null,
      Sv = null,
      mv = null,
      Tv = !1,
      Gv = !1,
      Ev = 0;
    const kv = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(KK, wK) {
          let {
            activated: iK,
            joining: pK,
            joined: aK
          } = wK;
          if (null !== iK && iK !== this.join && (this.join = iK, this.marked = 0), null === this.join || (null === pK ? !aK : pK !== this.join)) return 0;
          const AK = KK & Fa & ~this.marked;
          return this.marked |= AK, AK
        }
      },
      lv = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(KK, wK, iK) {
          KK !== this.join && (this.join = KK, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(wK), this.waitingSinceMs = iK ? wK : null
        }
        resumed(KK, wK) {
          this.join === KK && (this.join = wK)
        }
        hidden(KK) {
          this.endStretch(KK)
        }
        endStretch(KK) {
          null !== this.waitingSinceMs && (this.waitedMs += KK - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let nv = null,
      Bv = !1,
      Ks = null,
      ws = null,
      ps = null,
      as = null;
    const As = new ea.e(new xp.c),
      Xs = new oa.e(new xp.c, {
        request: KK => requestAnimationFrame(KK),
        cancel: KK => {
          cancelAnimationFrame(KK)
        }
      }, (() => {
        rs && (document.removeEventListener("visibilitychange", Ot), window.removeEventListener("pagehide", dt))
      }));
    let Vs = !1,
      rs = !1,
      Qs = "",
      Ws = null;
    const Us = new class {
      constructor(KK) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !KK
      }
      get watching() {
        return null !== this.game
      }
      joined(KK) {
        this.firstSeen ? KK !== this.game && (this.game = null) : null !== KK && (this.firstSeen = !0, this.game = KK)
      }
      frame(KK, wK) {
        const iK = this.game;
        return null === iK ? null : KK === iK ? (this.game = null, null) : function(KK) {
          const wK = rp.vb.PlayerBound | rp.xb.PlayerChunk;
          return (KK & wK) === wK
        }(wK) ? (this.game = null, iK) : null
      }
    }(Za.l);
    let vs = null,
      ss = !1,
      ts = !1;
    const Rs = new class {
        constructor(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.i;
          this.OU = KK, this.hidden = wK, this.countdown = null, this.stuckJoins = 0, this.av = null, this.restoringShown = !1, this.published = null
        }
        join(KK) {
          this.end(), this.countdown = new mi.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !KK()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var KK;
          null === (KK = this.countdown) || void 0 === KK || KK.stop(), this.countdown = null, this.show(null)
        }
        restoring(KK) {
          this.restoringShown = KK, this.show(this.av)
        }
        show(KK) {
          this.av = KK;
          const wK = this.restoringShown ? null : KK;
          wK !== this.published && (this.published = wK, this.OU(wK))
        }
      }((KK => {
        rK.m.OU(tK.g, KK)
      })),
      cs = new class {
        constructor(KK) {
          this.OU = KK, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(KK, wK) {
          this.watched.has(KK) || (this.watched.add(KK), KK.addEventListener("webglcontextlost", (() => {
            wK() && this.deviceLost()
          })), KK.addEventListener("webglcontextrestored", (() => {
            wK() && (this.lossPending = !1)
          })))
        }
        frame(KK, wK, iK) {
          (0, ui.c)(KK) && (this.lossPending = !1);
          const pK = iK - this.lastFrameMs;
          this.lastFrameMs = iK, this.lossPending && wK && (0, ui.h)(KK) ? (null === this.undrawnSinceMs || pK > 1e3) && (this.undrawnSinceMs = iK) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && iK - this.undrawnSinceMs >= 2e3)
        }
        hold(KK) {
          this.held = KK, this.show(KK || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(KK) {
          KK !== this.shown && (this.shown = KK, this.OU(KK))
        }
      }((KK => {
        rK.m.OU(tK.l, KK), Rs.restoring(KK)
      }));
    Ji.b.setGameInView(mt);
    const Ps = new class {
        constructor(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = KK, this.now = wK, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(KK, wK) {
          this.watched.has(KK) || (this.watched.add(KK), KK.addEventListener("webglcontextlost", (() => {
            wK() && this.contextLost()
          })), KK.addEventListener("webglcontextrestored", (() => {
            wK() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(KK, wK) {
          (0, ui.h)(KK) && wK && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(KK) {
          const wK = this.lastRestore;
          return null !== wK && KK - wK.atMs < 3e4 ? wK : null
        }
        contextRestored() {
          const KK = this.take();
          if (null === KK) this.lastRestore = null;
          else {
            var wK, iK;
            const pK = this.unheldRestore(KK.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (wK = null === pK || void 0 === pK ? void 0 : pK.firstLostAtMs) && void 0 !== wK ? wK : KK.lostAtMs,
              asked: null !== (iK = null === pK || void 0 === pK ? void 0 : pK.asked) && void 0 !== iK && iK || KK.asked
            };
            const aK = KK.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${aK}_${KK.delay}`, `WebGL2 context restored (${aK}, wasm${(0,gi.k)()})`)
          }
        }
        gaveUp() {
          const KK = this.take();
          if (null !== KK) {
            var wK;
            const iK = this.unheldRestore(KK.lostAtMs),
              pK = null === iK ? KK.delay : (0, qi.k)(this.now() - iK.firstLostAtMs),
              aK = KK.asked || null !== (wK = null === iK || void 0 === iK ? void 0 : iK.asked) && void 0 !== wK && wK ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${aK}_${pK}`, `WebGL2 context not restored: rejoining (wasm${(0,gi.k)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const KK = this.lostAtMs;
          return null === KK ? null : (this.lostAtMs = null, {
            lostAtMs: KK,
            delay: (0, qi.k)(this.now() - KK),
            asked: this.asked
          })
        }
      }(va.reportRenderRecovery),
      us = new class {
        constructor(KK) {
          var wK, iK, pK, aK;
          this.deps = KK, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (wK = KK.storage) && void 0 !== wK ? wK : SK.g, this.now = null !== (iK = KK.now) && void 0 !== iK ? iK : performance.now.bind(performance), this.wallNow = null !== (pK = KK.wallNow) && void 0 !== pK ? pK : Date.now, this.setTimer = null !== (aK = KK.setTimer) && void 0 !== aK ? aK : (KK, wK) => {
            setTimeout(KK, wK)
          }
        }
        watch(KK, wK) {
          this.watched.has(KK) || (this.watched.add(KK), KK.addEventListener("webglcontextlost", (() => {
            wK() && this.lost()
          })), KK.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const KK = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = KK, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = KK, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const KK = this.now(),
            wK = ++this.generation;
          this.setTimer((() => {
            wK === this.generation && this.end("restored", KK)
          }), 3e4)
        }
        reload(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (wK ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void KK();
          this.heldReload = KK, this.deps.hold(!0);
          const iK = ++this.generation,
            pK = () => this.lastLostAtMs + ti.b + 5e3,
            aK = () => {
              this.setTimer(AK, Math.max(0, Math.min(5e3, pK() - this.now())))
            },
            AK = () => {
              iK === this.generation && (this.deps.probe() ? this.release("cleared_reload", KK) : this.now() >= pK() ? this.release("gave_up", KK) : aK())
            };
          aK()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const wK = (0, Ci.e)(this.storage);
          null !== wK && this.writeMarker(KK ? {
            lostAt: wK.lostAt
          } : {
            ...wK,
            leftAt: this.wallNow()
          })
        }
        release(KK, wK) {
          this.end(KK), wK()
        }
        end(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const iK = this.firstLostAtMs;
          if (this.clear(), null !== iK) {
            const {
              code: pK,
              message: aK
            } = (0, Ci.k)(KK, wK - iK);
            this.deps.report(pK, aK)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Ci.b)
        }
        writeMarker(KK) {
          this.storage.setItem(Ci.b, KK)
        }
      }({
        report: va.reportRenderRecovery,
        probe: () => Di("rust_webgl1" === (0, uV.E)()),
        hold: KK => {
          cs.hold(KK)
        }
      });
    let Ys = !1,
      qs = !0,
      gs = null,
      Is = null,
      Ls = 0,
      Hs = !1,
      hs = !1,
      Ns = null,
      bs = null,
      Cs = null,
      Ds = !1,
      Ms = null,
      Os = 0;

    function ds() {
      if (null === ev) return null;
      const {
        canvas: KK,
        element: wK,
        backend: iK
      } = ev, pK = {
        canvas: wK,
        renderer: Bi.b[iK]
      };
      return KK === wK ? pK : {
        ...pK,
        contextEvents: KK,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: KK
      }
    }

    function fs() {
      return DW ??= Promise.all([iK.e(227), iK.e(106), iK.e(122), iK.e(308), iK.e(152), iK.e(291), iK.e(123), iK.e(316), iK.e(312), iK.e(113), iK.e(290), iK.e(60), iK.e(205), iK.e(349), iK.e(311), iK.e(85)]).then((() => iK(55223))).then((KK => (CW = KK, Object.assign(globalThis, {
        bloxdPreviewPage: KK.pagePreviews()
      }), KK)), (KK => {
        throw DW = null, KK
      })), DW
    }

    function es() {
      return bW ??= iK.e(83).then((() => iK(56083))).catch((KK => {
        throw bW = null, new Kw.d(KK)
      })), bW
    }
    class os {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(KK) {
        return null !== this.host ? KK(this.host) : fs().then((wK => (this.host ??= new wK.WasmPreviewHost(wK.pagePreviews()), KK(this.host))))
      }
      openMob(KK) {
        return this.open((wK => wK.openMob(KK)))
      }
      openPet(KK) {
        return this.open((wK => wK.openPet(KK)))
      }
      openMobLineup(KK) {
        return this.open((wK => wK.openMobLineup(KK)))
      }
      openCharacter(KK, wK) {
        return this.open((iK => iK.openCharacter(KK, wK)))
      }
    }

    function Fs() {
      NW || (NW = !0, VV.f.setHost(new os), (0, Ra.q)(), KV.g.setFollower(wt), Object.assign(globalThis, {
        bloxdPreviews: VV.f
      }))
    }

    function Zs() {
      fs().then((KK => {
        KK.pagePreviews().prefetch()
      }), (() => {}))
    }

    function xs() {
      let KK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (hW) return;
      hW = !0, Ys = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), qs = !Ys, console.info(`${AW} starting`), Ys && !(0, yp.f)(window.location.pathname) || Jt(), HW || (HW = !0, (0, tK.yb)(new ki(jj, gj, ds)), (0, sK.t)(new li), (0, tK.xb)(new ni((() => performance.now() - IU))), (0, tK.ob)()), Ys && rK.m.subscribe("appManagerUpdated|gameState", sj), Fs(), (0, va.setCrashScreen)(nt), (0, yX.l)(), (0, Ui.j)();
      let wK = null;
      try {
        wK = wW("zs8fsljt1no", (() => {
          var KK, wK;
          return null !== (KK = null === (wK = TW) || void 0 === wK ? void 0 : wK.ws) && void 0 !== KK ? KK : null
        }), KK, "phrgqyitjf")
      } catch (pK) {
        console.error(`${AW} probes`, pK)
      }
      const iK = function() {
        const KK = (0, uX.n)(),
          wK = (0, uX.i)();
        let iK = !1;
        return pK => {
          KK && !iK && (iK = !0, (0, va.reportStaleBuildReload)(KK, wK, pK))
        }
      }();
      pt(), Ys || function() {
        const KK = function(KK) {
          var wK;
          const iK = new URLSearchParams(KK),
            pK = iK.get("game");
          return pK ? {
            game: pK,
            lobby: null !== (wK = iK.get("lobby")) && void 0 !== wK ? wK : null
          } : null
        }(window.location.search);
        if (KK) return (0, ow.l)(KK.game) && pt().request(), void ms(KK.game, KK.lobby);
        const wK = new URLSearchParams(window.location.search).get("ws");
        if (!wK) return;
        yW.then((KK => {
          KK && async function(KK, wK) {
            try {
              await (0, Kw.m)(KK), nU = Nj(new WebSocket(wK)), null !== nU && wV.d.setGame(null), zs()
            } catch (pK) {
              console.error(`${AW} ?ws=${wK} did not attach`, pK)
            }
          }(KK, wK)
        }))
      }(), Ns = wK, ys(wK, iK)
    }

    function ys(KK, wK) {
      (async function(KK) {
        var wK, pK, aK, AK, XK, VK;
        Os > 0 && (CK = Os, DK = performance.now(), IK = null, LK = null, hK = "previews", NK = null, bK = !1, (0, va.setCrashCoreRecycles)(Os));
        if ("undefined" === typeof WebAssembly) return zj("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const QK = (0, uV.$)();
        let WK = await (0, uV.S)();
        const UK = mj(WK) ? Tj(WK, QK) : null,
          vK = null === UK ? null : (0, NV.d)(UK.saysBlocked, Date.now());
        if (null !== UK && null !== vK) {
          const KK = await async function(KK, wK, iK) {
            const {
              detail: pK,
              details: aK,
              facts: AK
            } = KK;
            let XK = KK,
              VK = KK;
            const rK = "blockLeft" === wK ? `${pK}; again` : pK;
            console.warn(`${AW} ${rK}: waiting for a WebGL context`);
            const QK = performance.now(),
              WK = await async function(KK) {
                let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gV,
                  iK = 0,
                  pK = !1,
                  aK = !1,
                  AK = null,
                  XK = () => {};
                const VK = () => {
                    var KK;
                    null === (KK = AK) || void 0 === KK || KK.abort(), AK = null
                  },
                  rK = () => {
                    const wK = new AbortController;
                    AK = wK, KK.showScreen(wK.signal, aK).then((KK => {
                      wK.signal.aborted || (AK === wK && (AK = null), pK ||= !KK, aK = !0, XK())
                    }))
                  };
                let QK = 0;
                try {
                  for (; QK < wK.length;) {
                    var WK, UK, vK;
                    const aK = null !== (WK = null === (UK = KK.timeLeftMs) || void 0 === UK ? void 0 : UK.call(KK)) && void 0 !== WK ? WK : 1 / 0;
                    if (aK <= 0) break;
                    null === AK && rK();
                    const sK = new AbortController;
                    if (XK = () => {
                        sK.abort()
                      }, await KK.sleep(Math.min(wK[QK], aK), sK.signal), pK) return {
                      picked: null,
                      tries: iK,
                      gaveUp: !1
                    };
                    sK.signal.aborted || QK++, iK++;
                    const jK = await KK.repick();
                    if (pK) return {
                      picked: null,
                      tries: iK,
                      gaveUp: !1
                    };
                    if (null !== jK) return {
                      picked: jK,
                      tries: iK,
                      gaveUp: !1
                    };
                    null !== (vK = KK.screenOutdated) && void 0 !== vK && vK.call(KK) && VK()
                  }
                  return {
                    picked: null,
                    tries: iK,
                    gaveUp: !0
                  }
                } finally {
                  VK()
                }
              }({
                sleep: (KK, wK) => (0, ri.e)(KK, wK).catch((() => {})),
                timeLeftMs: "blockLeft" === wK ? () => (0, NV.i)(Date.now()) : void 0,
                repick: async () => {
                  const KK = await (0, uV.db)();
                  if (!mj(KK)) return {
                    Lj: KK
                  };
                  const wK = Tj(KK, iK);
                  return wK.saysOff && !XK.saysOff && (XK = wK), null
                },
                screenOutdated: () => VK !== XK,
                showScreen: (KK, wK) => {
                  VK = XK;
                  const iK = (0, hw.p)("blockedAfterLoss" === XK.decline ? "graphicsLost" : "noContext", (0, IV.e)(), {
                    stillNone: wK,
                    keepsTrying: !XK.saysOff,
                    framed: (0, Sp.e)()
                  });
                  return (0, va.reportNoGraphicsScreen)(iK, "waiting"), dw({
                    ...iK,
                    cancel: Ys ? iK.cancel : null
                  }, KK)
                }
              }), UK = String(Math.round(performance.now() - QK));
            if (null === WK.picked) {
              const KK = WK.gaveUp ? "waited" : "left";
              return (0, va.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: WK.tries,
                detail: `${rK}; ${KK}`,
                details: {
                  ...aK,
                  waitedMs: UK
                },
                facts: AK
              }), WK.gaveUp ? {
                gaveUp: XK
              } : ((0, vw.f)("/"), null)
            }
            const {
              Lj: vK
            } = WK.picked;
            if (!(0, gp.E)(vK)) {
              var sK;
              const KK = null !== (sK = null === vK || void 0 === vK ? void 0 : vK.backend) && void 0 !== sK ? sK : "none";
              (0, va.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: WK.tries,
                detail: rK,
                details: {
                  ...aK,
                  backend: KK,
                  waitedMs: UK
                },
                facts: AK
              }), null !== vK && (0, uV.X)(vK.backend)
            }
            return WK.picked
          }(UK, vK, QK);
          if (null === KK) return null;
          if ("gaveUp" in KK) return (0, va.setCrashBackend)("unsupported"), zj("browser", {
            ...KK.gaveUp,
            details: {
              ...KK.gaveUp.details,
              afterWait: "true"
            }
          }, !0), null;
          WK = KK.Lj
        }
        const sK = await async function(KK, wK) {
          const iK = (0, gp.E)(KK) ? Tj(KK, wK) : null;
          if (null === iK || void 0 === iK || !iK.retries) return KK;
          console.warn(`${AW} ${iK.detail}: picking again in ${Sj} ms`), await new Promise((KK => {
            setTimeout(KK, Sj)
          }));
          const pK = await (0, uV.db)();
          if (!(0, gp.E)(pK)) {
            var aK;
            (0, va.reportNoBackendRetry)("reprobed", iK.decline, iK.detail, {
              ...iK.details,
              backend: null !== (aK = null === pK || void 0 === pK ? void 0 : pK.backend) && void 0 !== aK ? aK : "none"
            }, iK.facts), null !== pK && (0, uV.X)(pK.backend)
          }
          return pK
        }(WK, QK);
        if ((0, va.setCrashBackend)((0, gp.E)(sK) ? "unsupported" : null !== (wK = null === sK || void 0 === sK ? void 0 : sK.backend) && void 0 !== wK ? wK : "none"), (0, gp.E)(sK)) return function(KK) {
          const {
            decline: wK,
            detail: iK,
            details: pK,
            facts: aK,
            retries: AK
          } = KK;
          if (AK && (0, kw.m)()) return (0, va.reportNoBackendRetry)("reload", wK, iK, pK, aK), void kj(`${iK}, again after ${Sj} ms`);
          zj("browser", AK ? {
            ...KK,
            details: {
              ...pK,
              afterReload: String(kw.x)
            }
          } : KK)
        }(Tj(sK, QK)), null;
        if ((0, jA.p)("render")) try {
          const {
            startRenderDebug: KK
          } = await Promise.all([iK.e(106), iK.e(67)]).then((() => iK(8313)));
          KK(sK)
        } catch (Ew) {
          console.warn("The render debug topic didn't load", Ew)
        }
        if ((0, jA.p)("renderlite")) try {
          const {
            startRenderLite: KK
          } = await Promise.all([iK.e(347), iK.e(68)]).then((() => iK(56093)));
          Zv = KK(sK)
        } catch (Ew) {
          console.warn("The renderlite debug topic didn't load", Ew)
        }
        if ((0, jA.p)("stall")) try {
          const {
            startStallDebug: KK
          } = await iK.e(77).then((() => iK(56097)));
          xv = KK()
        } catch (Ew) {
          console.warn("The stall debug topic didn't load", Ew)
        }
        if ((0, jA.p)("spawn")) try {
          const {
            SpawnDebug: KK
          } = await iK.e(76).then((() => iK(56100)));
          yv = new KK({
            position: vt,
            chunkLoaded: (KK, wK, iK) => {
              var pK, aK;
              return null !== (pK = null === (aK = (0, Kw.j)()) || void 0 === aK ? void 0 : aK.chunks.isLoaded(KK, wK, iK)) && void 0 !== pK && pK
            }
          })
        } catch (Ew) {
          console.warn("The spawn debug topic didn't load", Ew)
        }
        if ((0, jA.p)("playercount")) try {
          const {
            startPlayerCountDebug: KK
          } = await Promise.all([iK.e(348), iK.e(66)]).then((() => iK(56108)));
          KK()
        } catch (Ew) {
          console.warn("The playercount debug topic didn't load", Ew)
        }
        if ((0, jA.p)("renderprobe")) try {
          const {
            startRenderProbe: KK
          } = await iK.e(69).then((() => iK(56114)));
          KK(sK)
        } catch (Ew) {
          console.warn("The renderprobe debug topic didn't load", Ew)
        }
        if ("webgl" === (null === sK || void 0 === sK ? void 0 : sK.backend) && Ys && "address" !== kw.p.reason) {
          const KK = (0, RX.d)(sK);
          null !== KK && (0, lw.j)(KK)
        }
        const jK = null !== (pK = null === sK || void 0 === sK ? void 0 : sK.backend) && void 0 !== pK ? pK : null;
        Lv.adapter = null !== (aK = null === sK || void 0 === sK ? void 0 : sK.adapter) && void 0 !== aK ? aK : null, Lv.boundAtMs = null, CU = null, Lv.indirectHangs = null, Lv.restoresSkipped = null;
        const RK = !(0, gp.Pb)();
        hv = KK => {
          Rt(KK, Vp.pd.WEBGPU, Ni.e.losses, Vp.pd.LOST, RK, jK)
        }, null === sK || (0, gp.U)(sK.reason) || console.info(`${AW} drawing with ${sK.backend}: ${sK.reason}`);
        const cK = (0, uV.D)();
        MK("previews"), zW(!0), (0, Kw.t)((KK => {
          try {
            null !== jK && (Mv = KK.startSkyFeed, Bj(), function(KK) {
              var wK, iK;
              Cv = KK.rasterText, Kv = KK.setTextLocalPlayer, wv = KK.reloadTextImages, KK.setTextLocalPlayer(null !== (wK = null === (iK = BU) || void 0 === iK ? void 0 : iK.info.playerDbId) && void 0 !== wK ? wK : null), Dv = KK.drainTextRerasters, Jv = KK.loadTextIcons, KK.warmText((() => Tv)), KK.textChanged(bv), Tv && setTimeout(Jv, 0)
            }(KK), Ov = KK.startShellAnalytics, Wt())
          } finally {
            hs || (zv = KK.followMenuPrefs({
              setSoundPrefs: Lj,
              setEnvPrefs: Hj,
              setUiPrefs: Ij,
              setLookPrefs: hj
            }), Sv = KK.watchTouchWalkKeys(Kw.j))
          }
        })), (0, Kw.o)(fW).catch((KK => {
          console.warn(`${AW} the game code did not load: a join asks again`, KK)
        }));
        const PK = (0, uV.k)(sK);
        PK.catch((() => {}));
        const uK = "webgl" === jK ? (0, GV.g)() : null;
        null !== uK && (0, GV.b)(uK).catch((KK => {
          console.warn(`${AW} WebGL2's ${uK} look did not download: a join asks again`, KK)
        }));
        let YK, qK, gK, HK = null;
        "loading" === (0, Zw.v)() && (dK(), MK("load"));
        try {
          const KK = null === jK ? null : await (await fs()).pagePreviews().beginSession();
          var JK, fK;
          if (YK = function(KK) {
              const wK = null !== KK && void 0 !== KK ? KK : document.createElement("canvas");
              wK.id = "wasm-game-canvas", (0, oV.r)();
              const iK = (0, Ei.f)(),
                pK = (0, Ei.h)(iK);
              wK.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, bp.f)(wK, pK), (0, Ei.e)(wK, iK), wK.width = pK.bufferWidth, wK.height = pK.bufferHeight;
              const aK = document.createElement("div");
              return aK.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", aK.append(wK), tj(aK, qs), gs = aK, document.body.append(aK), wK
            }(KK), ({
              surface: qK,
              mid: HK
            } = MA(YK, (0, Ha.d)(), "webgl" === jK, null === KK && null === (0, uV.K)())), null !== jK)(0, Ha.m)(null !== (JK = null === (fK = HK) || void 0 === fK ? void 0 : fK.outcome) && void 0 !== JK ? JK : null);
          Is = {
              surface: qK,
              backend: jK
            }, Ps.watch(qK, mt), us.watch(qK, mt), Ji.b.watch(qK, uV.E),
            function(KK) {
              if (XR.has(KK)) return;
              XR.add(KK), KK.addEventListener("webglcontextlost", (() => {
                var wK;
                if (!aR(KK)) return;
                const iK = null !== TU && Zt(),
                  pK = null === (wK = window.bloxdRenderDebug) || void 0 === wK ? void 0 : wK.vaos;
                setTimeout((() => {
                  var KK, wK, aK, AK;
                  null === (KK = Zv) || void 0 === KK || KK.glContextLost(iK, pK, null !== (wK = null !== (aK = pR()) && void 0 !== aK ? aK : null === (AK = iR()) || void 0 === AK ? void 0 : AK.horizontal) && void 0 !== wK ? wK : null)
                }), 0)
              }))
            }(qK), qK.addEventListener("webglcontextrestored", AR);
          const wK = qK;
          cs.watch(qK, (() => aR(wK)))
        } catch (Bw) {
          return oK("fetch"), await IR({
            site: WW,
            error: Bw
          }, (() => {
            (0, va.showUnsupported)((0, hw.w)("fetch"), Or.h.fetch, `the previews did not load: ${String(Bw)}`)
          })), null
        }
        dK(), MK("loading" === (0, Zw.v)() ? "load" : "build");
        try {
          gK = await PK
        } catch (Bw) {
          return oK("fetch"), await IR({
            site: WW,
            error: Bw
          }, (() => {
            (0, va.showUnsupported)((0, hw.w)("fetch"), Or.h.fetch, `the ${null!==jK&&void 0!==jK?jK:"client"} build did not load: ${String(Bw)}`)
          })), null
        }
        const eK = (0, uV.f)(),
          FK = !eK && !0 !== SK.g.getItem(XW),
          ZK = !eK && "loading" === (0, Zw.v)();
        MK("load"), await (0, YV.e)(gK, {
          reloadFailedDownload: FK
        }), ZK && !(0, Zw.J)() && await (0, YV.e)(gK, {
          reloadFailedDownload: FK
        });
        let xK = !1,
          zK = !1;
        const mK = (0, Zw.n)();
        if (!(0, Zw.J)() && ("compile" === mK || "instantiate" === mK) && (0, Zw.F)()) {
          const KK = (0, Zw.g)();
          console.warn(`${AW} the wasm client did not ${mK} here (${KK}): loading it again`);
          const wK = await async function(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qV,
              iK = !1,
              pK = 0;
            for (const aK of wK) {
              if (!KK.retryable()) break;
              if (KK.outOfMemory() && (iK = !0, "spent" === KK.stepDownMemory())) return {
                recovered: !1,
                tries: pK,
                outOfMemory: iK,
                spent: !0
              };
              if (await KK.sleep(aK), pK++, await KK.retry()) return {
                recovered: !0,
                tries: pK,
                outOfMemory: iK,
                spent: !1
              }
            }
            return iK ||= KK.outOfMemory(), {
              recovered: !1,
              tries: pK,
              outOfMemory: iK,
              spent: !1
            }
          }({
            sleep: KK => (0, ri.e)(KK),
            outOfMemory: () => (0, Wp.d)((0, Zw.m)()),
            retryable: Zw.F,
            stepDownMemory: () => "instantiate" !== (0, Zw.n)() || !lj() || (0, ra.n)() ? "none" : "halve" === (0, ra.l)() ? "halved" : "spent",
            retry: YV.h
          });
          xK = wK.outOfMemory, zK = wK.spent;
          const {
            tries: iK,
            recovered: pK
          } = wK, aK = pK ? KK : (0, Zw.g)();
          (0, va.reportLoadRecovery)({
            step: "load",
            stage: mK,
            oom: xK,
            outcome: pK ? "recovered" : "gaveUp",
            tries: iK,
            detail: aK
          })
        }
        IK ??= performance.now();
        const TK = eW;
        if (!(0, Zw.J)()) {
          (0, Zw.H)() && "compile" !== mK && "instantiate" !== mK && SK.g.setItem(XW, !0);
          const KK = (0, Zw.n)();
          if (oK("instantiate" === KK || null === KK ? `instantiate_${OK((0,Zw.m)())}` : KK), "call" === KK) lt({
            site: Zp.v,
            error: (0, Zw.m)(),
            header: null
          }, TK);
          else {
            const wK = null !== KK && void 0 !== KK ? KK : "instantiate",
              iK = () => {
                (0, va.showUnsupported)((0, hw.w)(wK), Or.h[wK], (0, Zw.g)())
              },
              pK = "compile" === mK || "instantiate" === mK ? mK : KK;
            if ("compile" === pK || "instantiate" === pK) {
              const KK = xK || (0, Wp.d)((0, Zw.m)());
              if (Ys && (KK && lj() ? !zK && "spent" !== (0, ra.l)(Date.now(), !0) : (0, kw.m)())) {
                const wK = (0, Zw.g)();
                return (0, va.reportLoadReload)((0, hw.w)(pK), Or.h[pK], wK), kj(`the wasm client ${KK?"ran out of memory to":"did not"} ${pK} here (${wK})`), null
              }(0, va.showUnsupported)(KK ? "memory" : (0, hw.w)(pK), Or.h[pK], (0, Zw.g)())
            } else if ("fetch" === wK) {
              const KK = [gK.url().href, Gw.f.url().href];
              await IR({
                site: WW,
                error: (0, Zw.g)(),
                urls: KK
              }, (() => {
                iK()
              }))
            } else iK()
          }
          return null
        }
        0 === Os && (0, yw.M)(gK.url()) && (0, va.reportUnstreamedCoreLoad)();
        const GK = (0, Zw.w)();
        let EK, kK = TK;
        MK("core");
        try {
          kK = {
            ...TK,
            wasm: GK.Tv()
          };
          const {
            pj: KK
          } = gK.bindings, wK = KK.QG();
          if (wK !== Vp.F) return oK("core_other"), lt({
            site: Zp.e,
            error: `core ABI ${wK}, page ABI ${Vp.F}`,
            header: null
          }, kK), null;
          const [iK, pK] = (0, Vp.Me)();
          EK = new KK(iK, pK), bs = EK
        } catch (Bw) {
          return oK(`core_${OK(Bw)}`), lt({
            site: Zp.e,
            error: Bw,
            header: null
          }, kK), null
        }
        oK("ok"), eW = kK, oW = gK.bindings;
        const lK = new Zp.g(EK, Zw.r, {
          onCrash: KK => {
            var wK;
            null === (wK = Zv) || void 0 === wK || wK.crashed(KK),
              function(KK, wK, iK, pK) {
                if ("webgpu" !== wK || (0, uV.d)()) return !1;
                const aK = (0, gp.Tb)(KK.site, KK.error);
                if (null === aK) return !1;
                if (null !== (0, gp.Jb)(aK, pK, (0, Hp.c)(KK.error))) return (0, va.countRenderLost)(aK, KK.error, Lv), !1;
                return ti.M.reloaded(null, !1), (0, va.reportRenderReload)("webgpu", "start_failed" === aK ? 0 : 1, iK, {
                  cause: aK,
                  error: KK.error,
                  context: Lv,
                  session: rR(null),
                  hiddenRestores: Ni.e.restored
                }), ct(), !0
              }(KK, jK, kK, RK) || lt(KK, kK)
          },
          onNetEvent: tt,
          onReconnectGrace: Zj,
          onJoinPreloadEnded: Fj,
          onCoreErrors: (KK, wK) => {
            var iK, pK;
            let aK, AK, XK = 0;
            if (void 0 !== KK.find((KK => {
                let {
                  code: wK
                } = KK;
                return wK === Vp.S.RenderDeviceLost
              })) && ((0, uV.w)(), (0, Ri.f)(), (0, Tw.o)((0, ti.l)((0, si.g)())), cs.deviceLost(), AK = Hv.lossContext(VR(jK), performance.now()), Hv.lost(performance.now()), "webgpu" === jK)) {
              const KK = (0, Hp.f)(Nv);
              AK = {
                ...AK,
                ...hp({
                  lost: KK,
                  nowMs: performance.now(),
                  drewAtMs: CU,
                  visibilityChangedAtMs: (0, si.f)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(bU) ? bU : null
                })
              }, ti.M.lost(), XK = Ni.e.lost(oW, null === KK || void 0 === KK ? void 0 : KK.message) ? Ni.e.restored : 0, aK = XK > 0 ? `hiddenRestore${XK}` : void 0
            }
            null === (iK = Zv) || void 0 === iK || iK.coreErrors(KK);
            const VK = () => {
              (0, va.reportCoreErrors)(KK, wK, kK, ((KK, wK) => {
                var iK, pK, aK;
                return KK === Vp.S.EnvUnknownSky ? (0, va.unknownSkyWords)(nw.e.get("skyBox")) : KK === Vp.S.RenderDeviceLost ? (0, va.deviceLossWords)(wK, Lv.boundAtMs, performance.now(), XK, (0, Tw.k)()) : KK === Vp.S.PresentationStateFull ? (0, iV.c)(wK) : (0, Si.D)(null === (iK = Nv) || void 0 === iK ? void 0 : iK.WG(KK, wK), null !== (pK = null === (aK = tU) || void 0 === aK ? void 0 : aK.implInJoinedGame()) && void 0 !== pK ? pK : null)
              }), aK, AK)
            };
            KK.some((KK => {
              let {
                code: wK
              } = KK;
              return wK === Vp.S.EnvUnknownSky
            })) ? queueMicrotask(VK) : VK(), null === (pK = tU) || void 0 === pK || pK.coreErrors(KK)
          },
          onRenderReload: (KK, wK, iK) => {
            Rt(lK, KK, wK, iK, RK, jK)
          },
          onEnvEvent: KK => {
            var wK;
            KK.kind === Vp.gb.SkyImages ? null === (wK = WU) || void 0 === wK || wK.onEvent(KK.payload) : KK.kind === Vp.gb.EnvLighting && (UU = 1 === KK.payload[0])
          },
          onImages: KK => {
            var wK;
            null === (wK = vU) || void 0 === wK || wK.onEvent(KK)
          },
          onModelRequest: KK => {
            var wK;
            null === (wK = VU) || void 0 === wK || wK.request(KK)
          },
          onModelTaken: (KK, wK) => {
            var iK;
            null === (iK = VU) || void 0 === iK || iK.taken(KK, wK)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(KK, wK) {
                const iK = dW;
                if (null === iK || KK.isStopped) return;
                iK.restore((KK => {
                  (0, va.reportTerrainTextureFailure)(KK, wK)
                })).then((wK => {
                  !1 !== wK || KK.isStopped ? !0 === wK && console.info(`${AW} terrain textures handed over again after the renderer lost them`) : console.warn(`${AW} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(lK, kK)
            }))
          },
          onKeepAlive: KK => {
            const wK = null === TU ? void 0 : GU.get(TU);
            void 0 !== wK && hX(wK, KK)
          },
          onSends: () => {
            ! function(KK) {
              const wK = performance.now();
              if (KK.forEachNetOut(zt), Ft(KK), (0, Zp.N)(KK, {
                  worldgen: EW,
                  mesh: BW
                }), null !== ov) try {
                ov.sendsWent(KK, wK, performance.now())
              } catch (Bw) {
                jt(Bw)
              }
            }(lK)
          }
        }, "webgpu" === jK);
        if (JW = lK, null === (AK = Ti.wasmNetReady) || void 0 === AK || AK.call(Ti, (() => lK.isStopped ? 0 : lK.netKeptFrames)), null !== KK) {
          lK.setAntiCheatProbes(lQ(Zw.r, KK.checks)), KK.watchHeld(BQ.CoreFrame, (() => lK.frame)), KK.watchHeld(BQ.GlueFrame, (() => EK.frame));
          const wK = function(KK, wK) {
            const iK = new nQ(wK);
            let pK = !1;
            iK.wv(KK.wv());
            const aK = (0, LX.fb)((() => {
              iK.wv(KK.wv())
            }), KW);
            let AK = 6 * (0, LX.Z)() | 0;
            const XK = () => {
              ++AK < 6 || (AK = 0, KK.checks.stackCheck() && (pK = !0))
            };
            (0, vQ.e)(XK);
            const VK = () => {
              const wK = KK.checkPadCall();
              0 !== wK && iK.setFlags(wK)
            };
            return (0, UQ.g)(VK), {
              onSend: XK,
              beforeFrame: () => {
                pK && iK.originStackHit() && (pK = !1)
              },
              onEvent: wK => {
                const pK = KK.checkEvent(wK);
                iK.value(Vp.r.ProbeUsedProp, KK.usedProp()), 0 !== pK && iK.setFlags(pK)
              },
              stop: () => {
                (0, LX.gb)(aK), (0, vQ.c)(XK), (0, UQ.e)(VK)
              }
            }
          }(KK, ((KK, wK, iK) => {
            let pK = !1;
            return jR(lK, (() => {
              pK = lK.rings.input.writeRecord(Vp.Gb.AntiCheat, KK, wK, iK, 0)
            })), pK
          }));
          lK.isStopped ? wK.stop() : AU = wK
        }
        IW = (KK, wK, iK) => lK.rings.cmd.writeCmd(KK, wK, iK), LW = KK => lK.rings.cmd.growForCmd(KK), oU = !1, Bj(), (0, Kw.u)(lK, {
          core: EK,
          memory: Zw.r,
          staleOr: (KK, wK, iK, pK) => IR({
            site: KK,
            error: wK
          }, iK, pK),
          reportReplayFault: (KK, wK) => {
            (0, va.reportReplayFault)(KK, wK, eW)
          },
          reportCameraFault: KK => {
            (0, va.reportCameraDirectorFault)(KK, eW)
          },
          audio: fW,
          options: nw.e,
          onNetEvent: tt,
          sessionInfo: KK => {
            var wK;
            return (null === (wK = BU) || void 0 === wK ? void 0 : wK.conn) === KK ? BU.info : null
          },
          onEventOverflow: Uj,
          replayShaderPack: KK => {
            var wK;
            null === (wK = tU) || void 0 === wK || wK.replay(KK)
          },
          hasPackModel: KK => {
            var wK, iK;
            return null !== (null !== (wK = null === (iK = Kt()) || void 0 === iK ? void 0 : iK.modelUrl(KK)) && void 0 !== wK ? wK : null)
          },
          connectionSuspended: () => {
            var KK, wK;
            return null !== (KK = null === (wK = pv) || void 0 === wK ? void 0 : wK.resume.isResuming()) && void 0 !== KK && KK
          },
          beforeWrite: () => (!MU && lK.rings.net.cursor > 0 && qt(lK, !1, "all"), !lK.isStopped),
          beforeOp: () => (!MU && lK.netWrittenSinceFrame > 0 && qt(lK, !1, "budget"), !lK.isStopped)
        }), (0, Gi.C)({
          lockPointer: () => {
            if (!ZA(YK)) return !1;
            try {
              Promise.resolve(YK.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Hw.c)()
          },
          leaveGame: () => {
            Wj()
          },
          canvas: () => YK
        }), XU = (0, Gi.r)((() => {
          var KK;
          const wK = (0, Kw.j)();
          null === (KK = (0, Kw.r)()) || void 0 === KK || KK.followCursorAim(!0 === (null === wK || void 0 === wK ? void 0 : wK.isSessionLive) ? wK : null)
        })), zU && lK.setUiPrefs(zU);
        SU && lK.setEnvPrefs(SU);
        mU && lK.setLookPrefs(mU);
        const nK = dV ? fV(dV.preventMovement) : null;
        nK && qj(nK);
        const BK = (0, ra.g)(),
          ww = (0, ra.e)(lK, BK);
        pU = BK.basis, (0, Oa.h)((0, ca.e)(null === ww ? null : (0, Va.q)(ww), (0, ca.j)())), iU = ww;
        const iw = Sw();
        let pw = 1 / 0,
          aw = !0,
          Aw = BK.shedFootprintBytes;
        const Xw = new xX.b(iw, (() => EK.Hj()), (KK => {
          lK.crash(Zp.n, KK)
        }));
        KU = Xw, wU = Xw, (0, ua.l)(UR), null !== ww && Xw.setCeiling(Math.min((0, xX.f)(ww), pw, (0, ra.h)()));
        if (aw) {
          Xw.setShed((KK => {
            const wK = lK.shedMemory("joinReserve" !== KK && "gcPressure" !== KK);
            return null !== wK && (null === iU || wK < iU) && (iU = wK, (0, Oa.h)((0, ca.e)((0, Va.q)(wK), (0, ca.j)()))), wK
          }), ((KK, wK, iK) => {
            1 === wK ? (0, va.reportMemoryShed)(KK, iK, eW) : console.warn(`${AW} wasm memory: shed again (${KK}): shed ${wK}`, iK.wasmMemoryShed)
          }), (() => lK.addDistanceInUse())), Xw.setShedUntilBallast();
          const KK = (0, gp.ob)(GK),
            wK = new Xr.d(Aw, {
              storedChunks: () => EK.vG(),
              gpuBytes: () => {
                var wK;
                (0, PV.b)(KK);
                const iK = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.wG()) && void 0 !== wK ? wK : 0;
                return function(KK, wK, iK) {
                  const pK = Hv.read(iK, KK.sunShadowsHeld(), performance.now(), CU, (() => VR(wK)));
                  null !== pK && (0, tK.x)(pK)
                }(lK, jK, iK), iK
              },
              jsHeapBytes: Xr.j,
              jsHeapFloorBytes: (0, Xr.i)((0, Ia.b)())
            });
          Xw.setFootprint(wK), (0, AV.g)({
            footprint: () => {
              var KK, iK;
              return null !== (KK = null === (iK = wK.last()) || void 0 === iK ? void 0 : iK.totalBytes) && void 0 !== KK ? KK : null
            },
            sheds: () => Xw.shedCount
          }), (0, La.k)("wasm", Xw, Et)
        }
        window.addEventListener("pagehide", sR), document.addEventListener("visibilitychange", ht), window.addEventListener("pagehide", Nt), window.addEventListener("pagehide", ut), window.addEventListener("pagehide", Yt), !1;
        const [Vw, rw] = (0, ta.f)(), Qw = (0, AV.b)();
        mv = (0, ca.k)((KK => {
          const wK = (0, ca.p)(KK, (0, ca.j)());
          Qw.setTarget(wK);
          const iK = (0, aV.i)(wK, Qw.distanceCeiling());
          return lK.setChunkAddDistance(iK.horizontal, iK.vertical)
        }), {
          horizontal: Vw,
          vertical: rw
        }), lK.setAmbientOcclusion(!0 !== SK.f.getItem("disableAmbientOcclusion")), lK.setPoseLod(!0 !== SK.f.getItem(yK.lb)), lK.setReleaseHiddenDayNight(function(KK, wK, iK) {
          return null !== iK && void 0 !== iK ? iK : "ios" === KK || "rust_webgl1" === wK
        }((0, Ya.pageOperatingSystem)(), (0, uV.E)(), (0, er.f)())), lK.setDebugLog(Vp.X.Look, !0), lK.setDebugLog(Vp.X.CameraSet, !0), (0, rr.startLookDebug)("wasm", {
          look: () => lK.takeDebugLog(Vp.X.Look),
          cameraSets: () => lK.takeDebugLog(Vp.X.CameraSet)
        }), (0, Kp.F)((() => lK.takeDebugLog(Vp.X.Break))), (0, jA.p)("remesh") && (lK.setDebugLog(Vp.X.Remesh, !0), Cr((() => lK.takeDebugLog(Vp.X.Remesh))));
        const Ww = function(KK, wK, iK, pK) {
          const aK = new VX,
            AK = KK => SK.f.getItem(KK);
          aK.sync(AK, wK), (0, Pi.fb)();
          const XK = (0, rK.o)("customBindingsChanged", (() => {
            aK.sync(AK, wK)
          }));
          (0, ya.n)(wK);
          const VK = new Set,
            QK = (0, Gi.r)((() => {
              var KK;
              VK.size > 0 && (0, za.l)() && !0 === (null === (KK = (0, Kw.j)()) || void 0 === KK ? void 0 : KK.localPlayerAlive()) && rK.m.OU("usedKeyboard")
            })),
            WK = nA.c.heldSizer((() => (0, Ei.n)(KK))),
            UK = kA(KK, wK, {
              prevents: KK => aK.prevents(KK) && !(0, za.J)(),
              keyPressed: KK => {
                aK.moves(KK) && (VK.add(KK), (0, za.l)() ? rK.m.OU("usedKeyboard") : Za.l && (0, sw.l)(sw.e.get("gameState")) && !(0, za.w)() && rK.m.OU(tK.bb))
              },
              keyReleased: KK => {
                VK.delete(KK)
              },
              keysReleased: () => {
                VK.clear()
              },
              resized: () => {
                QX.j.measure(KK.getBoundingClientRect()), (0, BA.B)()
              },
              sizeCanvas: WK,
              watchRenderScale: wK => {
                const iK = (0, Ei.o)(KK, wK),
                  pK = nA.c.onRelease(wK),
                  aK = lA.c.onRelease(wK);
                return () => {
                  iK(), pK(), aK()
                }
              },
              coverHeld: () => lA.c.isHeld(),
              touchStarting: () => {
                QX.j.measure(KK.getBoundingClientRect())
              },
              viewShown: iK,
              touchUiShown: () => sw.e.get("isTouchScreen"),
              ctrlCombosAreGames: za.l,
              inspect: (KK, wK, iK) => {
                aK.checks(wK, iK) && pK(KK)
              },
              canLock: () => ZA(KK)
            }),
            vK = (0, np.d)(wK);
          return () => {
            XK(), QK(), (0, ya.n)(null), vK(), UK()
          }
        }(YK, ((KK, wK, iK, pK, aK) => {
          jR(lK, (() => {
            lK.rings.input.writeRecord(KK, wK, iK, pK, aK)
          })), !OU && (0, tX.g)(KK, aK) && (0, tX.e)((() => {
            JW !== lK || hs || lK.isStopped || !xt() || qt(lK, !1, "budget", !1)
          }))
        }), (() => qs), (KK => {
          var wK;
          null === (wK = AU) || void 0 === wK || wK.onEvent(KK)
        }));
        if (lK.isStopped) return Ww(), null;
        GW = Ww;
        const jw = () => !lK.isStopped && !Hs;
        if (lK.isStopped) return null;
        Cs = (0, Zw.M)((() => {
          "call" === (0, Zw.n)() && lK.crash(Zp.v, (0, Zw.m)())
        }));
        const tw = (0, Zp.Q)(lK.rings.worker, (() => {
          qt(lK, !1, document.hidden ? "all" : "budget")
        }));
        EW = function(KK, wK, iK) {
          return tR().then((KK => {
            let {
              prefetchWorldgenWorker: wK
            } = KK;
            wK()
          }), (() => {})), new xr({
            module: (0, Zw.t)(),
            decodeSettings: KK => {
              const wK = (0, Kw.r)();
              if (null === wK) throw new Error("no game code to decode the world-gen seed with");
              return wK.decodeMapSettings(KK)
            },
            loadWorker: RR,
            onMapWithoutWorldgen: () => {
              cR((KK => {
                let {
                  stopWorldgenWorkerPrefetch: wK
                } = KK;
                wK()
              }))
            },
            onLoadFailed: KK => {
              (0, va.reportWorldgenLoadFailure)(KK, eW)
            },
            onWorkerLost: (KK, wK) => {
              !async function(KK, wK, iK) {
                const pK = KK === or || KK.startsWith(Fr);
                if (!pK || wK) return void iK.report(pK);
                const aK = () => {
                  iK.report(!0)
                };
                let AK;
                try {
                  AK = await iK.scriptUrl()
                } catch {
                  return void aK()
                }
                await iK.staleOr({
                  site: Zp.F,
                  error: new Error(`a world-gen worker's load failed (${KK}): ${AK}`),
                  urls: [AK]
                }, aK)
              }(KK, wK, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: KK
                  } = await tR();
                  return KK()
                },
                staleOr: (KK, wK) => IR(KK, wK, {
                  stillWanted: iK
                }),
                report: wK => {
                  (0, va.reportWorldgenWorkerLost)(KK, wK, eW, {
                    build: (0, uX.i)(),
                    ageMs: (0, Pa.G)()
                  })
                }
              })
            },
            traps: uR,
            onWorkerTrapped: (KK, wK, iK) => {
              (0, va.reportWorldgenWorkerTrapped)(KK, wK, iK, eW)
            },
            onStartTimeout: KK => {
              (0, va.reportWorkerStartTimeout)(Zp.F, KK, eW)
            },
            onGaveUp: KK => {
              (0, va.reportWorldgenGaveUp)(KK, eW)
            },
            onMemoryStats: KK => {
              var wK;
              null === (wK = KU) || void 0 === wK || wK.noteWorldgen(KK)
            },
            onMemoryGone: () => {
              var KK;
              null === (KK = KU) || void 0 === KK || KK.worldgenGone()
            },
            write: (iK, pK, aK, AK, XK) => {
              jR(KK, (() => {
                KK.rings.worker.writeWorkerRecord(iK, pK, aK, 0, AK, XK) || KK.crash(Zp.F, `a world-gen record of kind ${pK} did not fit the worker-in ring`)
              })), wK()
            }
          })
        }(lK, tw, jw), BW = function(KK, wK) {
          return new oX({
            module: (0, Zw.t)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: KK
              }, wK] = await Promise.all([iK.e(59).then((() => iK(56170))), Promise.resolve().then((() => iK(96))).then((KK => {
                let {
                  isMobile: wK
                } = KK;
                return wK()
              }), (() => !1))]);
              return {
                create: KK,
                count: (0, Wi.b)(wK),
                maxKeptLightStates: wK || (0, Qi.k)() ? 1 : void 0
              }
            },
            write: (iK, pK, aK, AK, XK, VK) => {
              (0, BA.x)(), jR(KK, (() => {
                KK.rings.worker.writeWorkerRecord(iK, pK, aK, AK, XK, VK) || KK.crash(Zp.q, `a meshing record of kind ${pK} did not fit the worker-in ring`)
              })), wK()
            },
            onWorkerLost: KK => {
              (0, va.reportWorkerLost)(Zp.q, KK, eW)
            },
            onLightFault: (KK, wK) => {
              (0, va.reportLightFault)(KK, wK, eW)
            },
            onStartTimeout: KK => {
              (0, va.reportWorkerStartTimeout)(Zp.q, KK, eW)
            },
            onMemoryStats: (KK, wK) => {
              var iK;
              null === (iK = KU) || void 0 === iK || iK.noteMeshWorker(KK, wK)
            },
            onMemoryGone: KK => {
              var wK;
              null === (wK = KU) || void 0 === wK || wK.meshWorkerGone(KK)
            },
            fail: (wK, iK) => {
              const pK = () => {
                KK.crash(Zp.q, void 0 === iK ? wK : new Error(wK, {
                  cause: iK
                }))
              };
              void 0 !== iK ? IR({
                site: Zp.q,
                error: iK
              }, pK) : pK()
            }
          })
        }(lK, tw), sj();
        const Rw = (0, pV.s)(Xi.clientSideServerUrls.staticUrl, {
            onTableFailed: KK => {
              IR({
                site: va.MODEL_FEED_SITE,
                error: KK
              }, (() => {}), {
                stillWanted: jw
              })
            },
            packUrl: KK => {
              var wK, iK;
              return null !== (wK = null === (iK = Kt()) || void 0 === iK ? void 0 : iK.modelUrl(KK)) && void 0 !== wK ? wK : null
            }
          }),
          Pw = function(KK, wK, iK) {
            const pK = iK => {
              var pK, aK;
              return null !== (pK = null === (aK = wK()) || void 0 === aK ? void 0 : aK.drawnUrl(iK)) && void 0 !== pK ? pK : KK.url(iK)
            };
            return (0, KV.m)((0, zX.n)(pK), iK)
          }(Rw, (() => VU), Kt),
          uw = Qw.sessionPace(),
          Yw = new zX.g(Pw, (KK => {
            console.warn(`${AW} image ${KK.key.kind}:${KK.key.index}:${KK.key.word} failed`, KK.error)
          }), {
            pace: uw
          });
        vU = Yw, sU = new lX(lK, Pw, ((KK, wK) => {
          void 0 === wK ? console.warn(`${AW} ${KK}`) : it(KK, wK)
        }));
        const qw = new BX.f(Rw, function(KK, wK) {
          let pK = !1,
            aK = null,
            AK = null;
          const XK = {
              onUnavailable: (iK, pK) => {
                AK ??= IR({
                  site: va.MODEL_POOL_SITE,
                  error: iK,
                  urls: pK
                }, (() => {
                  (0, va.reportModelPoolFailure)(iK, KK)
                }), {
                  stillWanted: wK
                })
              },
              onWorkerLost: wK => {
                (0, va.reportWorkerLost)(va.MODEL_POOL_SITE, wK, KK)
              },
              onModuleRetry: (wK, iK) => {
                (0, va.reportModelsModuleRetry)(wK, iK, KK)
              }
            },
            VK = iK.e(61).then((() => iK(56178))).then((KK => {
              let {
                pageModelPool: wK
              } = KK;
              if (pK) return null;
              const iK = wK(XK);
              return aK = iK.unlisten, rU = iK.pool, sj(), iK.pool
            }), (KK => (pK || XK.onUnavailable(KK, void 0), null)));
          return QU = () => {
            var KK;
            pK = !0, null === (KK = aK) || void 0 === KK || KK(), rU = null
          }, (KK, wK) => VK.then((iK => {
            var pK;
            return null !== (pK = null === iK || void 0 === iK ? void 0 : iK.build(KK, wK)) && void 0 !== pK ? pK : (0, XV.w)(KK, "the model workers did not load")
          })).then((KK => null !== AK && (0, XV.q)(KK) ? AK.then((() => KK)) : KK))
        }(kK, jw), (KK => {
          KK.startup ? (Tt(), IR({
            site: va.MODEL_FEED_SITE,
            error: KK.error,
            urls: "" === KK.url ? void 0 : [KK.url]
          }, (() => {
            (0, va.reportModelFailure)(KK, kK)
          }))) : (0, va.reportModelFailure)(KK, kK)
        }), {
          pace: uw,
          onWritten: (KK, wK) => {
            Yw.glbWritten(KK, wK)
          },
          onTaken: (KK, wK) => {
            Yw.glbTaken(KK, wK)
          },
          onPackFileFailed: (KK, wK) => {
            console.warn(`${AW} the texture pack's model file ${KK} failed: the shipped one loads`, wK)
          }
        });
        VU = qw;
        const gw = new GX.d(lK);
        dW = gw, gw.swap((KK => {
          const wK = () => {
            (0, va.reportTerrainTextureFailure)(KK, kK)
          };
          if (Tv) return void wK();
          const iK = () => !Tv,
            pK = null === KK.url ? void 0 : [KK.url];
          IR({
            site: Zp.C,
            error: KK.error,
            urls: pK
          }, wK, {
            stillWanted: iK
          })
        })).then((KK => {
          null !== KK && (KK || lK.isStopped || console.warn(`${AW} the core refused the terrain textures: terrain draws untextured`), qU(lK))
        }));
        const Iw = new Ap(lK, ((KK, wK) => {
          console.warn(`${AW} ${KK}`, ...void 0 === wK ? [] : [wK])
        }));
        Iw.feed(), null !== jK && function(KK, wK, pK, aK, AK, XK) {
          let VK = null,
            QK = null,
            WK = !1;
          const UK = {
            textures: null,
            stop: () => {
              var KK, wK;
              WK = !0, null === (KK = QK) || void 0 === KK || KK(), null === (wK = VK) || void 0 === wK || wK(), wV.d.setSettled(null), null !== oW && Ss.clear(oW)
            }
          };
          OW = UK, QK = pt().follow((QK => {
            null !== QK && Promise.all([iK.e(300), iK.e(64)]).then((() => iK(56128))).then((iK => {
              let {
                PackTextures: vK
              } = iK;
              if (WK || KK.isStopped) return;
              const sK = new vK({
                feed: QK,
                terrain: wK,
                backend: pK,
                stopped: () => KK.isStopped,
                landed: () => {
                  qU(KK)
                },
                packSwapped: () => {
                  (0, KV.i)(aK), XK.feed((() => async function(KK) {
                    const wK = null === KK ? null : await KK.averageColours;
                    return null === wK ? Xp() : ap(wK)
                  }(sK.assets))), (0, nX.o)(sK.files()), AK.refresh().then((KK => {
                    null !== KK && console.info(`${AW} texture pack models: ${KK.resent} of ${KK.delivered} files written again, ${KK.refetched} refetched`)
                  }))
                },
                settled: (KK, wK, iK) => {
                  var pK;
                  (wV.d.setSettled({
                    state: KK,
                    files: wK
                  }), function(KK, wK, iK) {
                    const pK = null === KK.gameSource && (0, sa.c)(KK.pack);
                    if (null === wK) return;
                    const aK = (0, Ua.i)(wK.error),
                      AK = pK ? "settings" : wK.source;
                    rK.m.OU(Ua.e, {
                      failure: aK,
                      source: AK,
                      pack: ja(KK)
                    }), (0, va.reportTexturePackKeptOut)(AK, aK, wK.error, iK)
                  }(KK, iK, eW), null === iK) && function(KK) {
                    const wK = oW;
                    null !== wK && Ss.apply(wK, KK).then((wK => {
                      wK && KK && console.info(`${AW} the texture pack's animations are in (${Object.keys(KK).length} files)`)
                    }))
                  }(null === (pK = KK.pack) || void 0 === pK ? void 0 : pK.animations)
                },
                settling: () => {
                  wV.d.setSettled(null)
                },
                warn: it,
                maxTextureSize: () => Promise.resolve((0, gp._b)(document.createElement("canvas")))
              });
              UK.textures = sK, VK = sK.start()
            }), (KK => {
              console.warn(`${AW} the texture pack's terrain didn't load: the built atlas stays`, KK)
            }))
          }))
        }(lK, gw, jK, Yw, qw, Iw);
        const Lw = () => {
            lK.setTextureLayers("")
          },
          Nw = KK => {
            (0, ai.b)().then((KK => {
              lK.setTextureLayers(KK) || lK.isStopped || (console.warn(`${AW} the core refused the texture names: textured Boxes draw textureNotFound`), Lw())
            }), (wK => {
              if (lK.isStopped) return;
              const [iK, ...pK] = KK;
              void 0 === iK ? IR({
                site: va.TEXTURE_NAMES_SITE,
                error: wK
              }, (() => {
                console.warn(`${AW} the texture names didn't load, so textured Boxes draw textureNotFound`, wK), Lw()
              }), {
                stillWanted: jw
              }) : setTimeout((() => {
                Nw(pK)
              }), iK)
            }))
          };
        if (Nw(qW), null !== jK && !await async function(KK, wK, iK, pK, aK, AK) {
            var XK;
            const VK = (0, gp.ob)(iK);
            if (null === VK) return KK.crash(VW, new Error(`this ${pK} build has no openRenderer`)), !1;
            let rK;
            Nv = VK, (0, Yi.g)(VK);
            try {
              var QK, WK, UK, vK;
              const XK = null !== (QK = null === (WK = CW) || void 0 === WK ? void 0 : WK.pagePreviews()) && void 0 !== QK ? QK : null,
                sK = null !== (UK = null === (vK = CW) || void 0 === vK ? void 0 : vK.previewModule(iK)) && void 0 !== UK ? UK : null;
              if (null === XK || null === sK) {
                null === XK || void 0 === XK || XK.endSession(!1), rK = (0, Ei.f)().sampleCount, await (0, gp.k)(wK, VK, AK, nj, rK, await aK), ji.e.noteOpened();
                const KK = (0, gp.A)(iK);
                null === KK && console.warn(`${AW} this ${pK} build has no image registry: sky and model images won't show`), (0, TX.g)(KK)
              } else {
                (0, uV.d)() && await (0, vw.n)();
                const iK = (0, uV.H)();
                if (null !== iK) {
                  const wK = (0, Hp.n)(VK),
                    pK = `${iK.why}${void 0===wK?"":` (${wK.message})`}`;
                  return KK.crash(va.RENDER_RELOAD_SITE, iK.webgpu ? new Error(pK) : new va.GraphicsLostError(pK)), !1
                }
                rK = await XK.bindSession(sK, wK, (async KK => (0, gp.Q)(VK, VW, AK, KK, nj, await aK)))
              }
            } catch (Bw) {
              return (0, Lp.h)(Bw) && !(0, uV.d)() && (0, va.noteGlOpenFailure)("webgl1" === pK ? "webgl" : "webgl2", (0, Ei.f)().sampleCount > 1),
                function(KK) {
                  if (!Ys || !(0, Lp.k)(KK) || (0, uV.d)()) return !1;
                  if (!(0, kw.m)()) return kw.w && (KK.message += Gj), !1;
                  (0, kw.A)(), (0, Lp.h)(KK) && (0, Ip.e)();
                  return (0, va.reportGlOpenReload)(KK.message), Ej(), kj(`the renderer couldn't open (${KK.message})`), !0
                }(Bw) ? !1 : (KK.crash(VW, Bw), !1)
            }(function(KK, wK) {
              const iK = KK,
                {
                  requestCapture: pK,
                  takeCapture: aK
                } = iK;
              if ("function" !== typeof pK || "function" !== typeof aK) return;
              const AK = {
                request() {
                  pK.call(iK, wK)
                },
                take() {
                  var KK;
                  return null !== (KK = aK.call(iK)) && void 0 !== KK ? KK : null
                }
              };
              window[zV] = AK
            })(wK, rK), fv = rK, (0, FV.e)(rK), gv = !0;
            const sK = performance.now();
            return Lv.boundAtMs = null !== (XK = (0, uV.K)()) && void 0 !== XK ? XK : sK, CU = sK, Lv.indirectHangs = (0, uV.A)(), Lv.restoresSkipped = (0, uV.Q)(), console.info(`${AW} ${pK} renderer bound at ${Math.round(sK)} ms`), !KK.isStopped
          }(lK, EK, GK, jK, cK, qK)) return null;
        RU = "webgl" === jK ? (0, GV.f)(GK) : null;
        const bw = RU;
        null !== bw && (0, EV.j)((() => bw.Iq()));
        null !== RU && null !== uK && RU.ensure(uK).catch((KK => {
          console.warn(`${AW} WebGL2's ${uK} look did not load: a join asks again`, KK)
        }));
        null !== jK && null !== HK && (Fv = new fA(HK, YK, {
          runMid: KK => hs || OU ? Vp.bc.Refused : lK.renderMid(KK),
          midRefusal: KK => hs || OU ? LU : lK.midRefusal(KK),
          inGame: () => qs && Zt() && st()
        }));
        if (null !== jK) {
          var Cw, Dw, Jw;
          (0, mw.s)(jK);
          const KK = function(KK, wK, iK) {
            return {
              canvas: wK,
              maxTextureSize: jV,
              lU: iK,
              resize: (KK, wK, iK) => {
                (0, ya.u)(Vp.Gb.Resize, 0, KK / iK, wK / iK, (0, ya.j)(iK))
              },
              restoreSize: () => {
                const wK = (0, Ei.n)(KK);
                null !== wK && (0, ya.u)(Vp.Gb.Resize, 0, wK.cssWidth, wK.cssHeight, (0, ya.j)(wK.renderScale))
              },
              onFrameDrawn: KK => (tV.add(KK), () => {
                tV.delete(KK)
              })
            }
          }(YK, qK, (() => !lK.isStopped && Zt()));
          Iv = KK, iK.e(286).then((() => iK(39616))).then((wK => {
            let {
              devTools: iK
            } = wK;
            lK.isStopped || iK.setHost(cV(KK))
          }), (KK => {
            console.warn(`${AW} the developer tools didn't load: no captures this session`, KK)
          }));
          const wK = "webgpu" === jK && null !== (Cw = null === sK || void 0 === sK || null === (Dw = sK.adapter) || void 0 === Dw ? void 0 : Dw.vendor) && void 0 !== Cw ? Cw : null;
          ev = {
            backend: jK,
            canvas: qK,
            element: YK,
            fallbackReason: null !== (Jw = null === sK || void 0 === sK ? void 0 : sK.reason) && void 0 !== Jw ? Jw : null,
            adapterVendor: wK
          }, Wt();
          try {
            (0, BA.P)(jK, qK, wK)
          } catch (Bw) {
            (0, BA.R)("start", Bw), console.error(`${AW} the quality steps didn't start`, Bw)
          }
        }
        const {
          storagePullBreaks: Mw,
          splitPassBreaks: Ow
        } = await cK;
        Ow && console.warn(`${AW} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const fw = function(KK, wK, iK) {
          var pK;
          const aK = null !== (pK = null === KK || void 0 === KK ? void 0 : KK.reason) && void 0 !== pK ? pK : "none";
          return "compatibility_mode" === aK ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : kV.has(aK) ? {
            messageKey: wK ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === aK && "override" === (null === KK || void 0 === KK ? void 0 : KK.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: lV.has(aK) && !iK ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(sK, (0, ti.h)(), (0, ci.c)());
        if ((0, jA.p)("webgpuloss")) {
          var ew, ow;
          const KK = {
            backend: jK,
            reason: null !== (ew = null === sK || void 0 === sK ? void 0 : sK.reason) && void 0 !== ew ? ew : null,
            source: null !== (ow = null === sK || void 0 === sK ? void 0 : sK.source) && void 0 !== ow ? ow : null,
            storagePullBreaks: Mw,
            noWebGpu: fw.messageKey
          };
          (0, Vr.d)((wK => {
            wK.noteWasmPick(KK)
          }))
        }
        const Fw = "webgpu" === jK || "webgl" === jK && (TV.c || (0, mV.r)());
        if (tU = (0, Uw.f)(Fw ? lK : null, Fw && null !== (XK = null === (VK = CW) || void 0 === VK ? void 0 : VK.pagePreviews().Ts) && void 0 !== XK ? XK : null, fw, it, sK, Fw ? RU : null), hs) return null;
        if (Xw.reserveAtJoin((0, xX.e)(null !== ww && void 0 !== ww ? ww : Va.j)), lK.isStopped) return null;
        const xw = function() {
            const KK = (0, xV.i)();
            return null === KK ? null : new yV(KK)
          }(),
          zw = KK => {
            var wK, iK;
            if (JW === lK) {
              if (NU = hU, hU = performance.now(), DU = !1, null !== xw && void 0 !== xw && xw.skips(KK, st())) return dU++, void requestAnimationFrame(zw);
              if (null === (wK = Fv) || void 0 === wK || wK.animationFrame(KK), null !== ov) try {
                ov.animationFrame(KK)
              } catch (Bw) {
                jt(Bw)
              }
              if (function(KK, wK) {
                  return wK && !hs && !OU && xt() && Zt() && KK.framePaces(performance.now())
                }(lK, qs)) {
                var pK;
                if (dU++, As.animationFrame(hU, "paced", qs), lK.writePendingInput(), (0, Gi.f)(KK, gt), Ut(!1, KK), null !== ov) try {
                  ov.framePaced()
                } catch (Bw) {
                  jt(Bw)
                }
                return null === (pK = Fv) || void 0 === pK || pK.afterAnimationFrame(KK, "paced", hU), void requestAnimationFrame(zw)
              }
              qt(lK, qs, "budget", !0, "animationFrame") && (As.animationFrame(hU, lK.lastFrameKind, qs), (0, ui.h)(lK.lastFrameKind) && Zt() && (0, Gi.f)(KK, gt), Ut(qs && ss, KK), cs.frame(lK.lastFrameKind, qs && Zt(), KK), Ps.frame(lK.lastFrameKind, qs && Zt()), (0, ui.c)(lK.lastFrameKind) && (ti.M.drew(), Ji.b.drew()), wR(lK), Xw.afterFrame(), null === (iK = Fv) || void 0 === iK || iK.afterAnimationFrame(KK, lK.lastFrameKind, hU), requestAnimationFrame(zw))
            }
          };
        requestAnimationFrame(zw), lK.warmBeforeJoin((0, YX.d)(null), gX.b.Home), 0 === Os && function(KK) {
          if (KK.has("inputLog") && (0, rX.i)((KK => {
              let {
                action: wK,
                down: iK,
                press: pK
              } = KK;
              console.info(`${WX} input ${wK} ${iK?"down":"up"} press ${pK} at ${performance.now().toFixed(1)}`)
            })), KK.has("inputDump")) {
            const KK = [];
            UX = KK, Object.assign(window, {
              bloxdInputDump: () => KK.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return aU = function(KK) {
          let wK = null;
          const iK = () => {
              null !== wK && (clearInterval(wK), wK = null)
            },
            pK = () => {
              document.hidden ? wK ??= setInterval((() => {
                qR(KK) || iK()
              }), YW) : iK()
            };
          return document.addEventListener("visibilitychange", pK), pK(), () => {
            iK(), document.removeEventListener("visibilitychange", pK)
          }
        }(lK), lK
      })(KK).then((KK => {
        var iK;
        (wK(eW), zW(null !== KK), null !== KK ? (LK = performance.now(), eK("ok"), Xs.reach("core_ready", performance.now())) : (fK(), Xs.done()), ZW(KK), null === KK) ? null === (iK = CW) || void 0 === iK || iK.pagePreviews().endSession(null === (0, Zw.n)()): YU("booted")
      }), (KK => {
        wK(eW), zW(!1), fK(), Xs.done(), ZW(null), lt({
          site: rW,
          error: KK,
          header: null
        }, eW)
      }))
    }

    function zs() {
      const KK = oW;
      null !== KK && fs().then((wK => {
        let {
          pageBuiltInAnimationPack: iK
        } = wK;
        iK().provide(KK)
      }), (KK => {
        console.warn(`${AW} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, KK)
      }))
    }
    const Ss = new class {
      constructor(KK) {
        this.deps = KK, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(KK, wK) {
        return this.load(KK, wK, 0)
      }
      async load(KK, wK, iK) {
        var pK;
        const aK = ++this.latest,
          AK = this.deps.compiler;
        if (void 0 === wK || null === wK || "object" !== typeof wK || 0 === Object.keys(wK).length || null === AK) return this.drop(KK), !1;
        if ((null === (pK = this.held) || void 0 === pK ? void 0 : pK.module) === KK && (0, Rp.Vc)(this.held.files, wK)) return !1;
        try {
          const [iK, pK] = await Promise.all([AK(), this.deps.builtIns()]);
          if (aK !== this.latest) return !1;
          const XK = await iK(wK, qp, {
            builtIns: pK
          });
          if (aK !== this.latest) return !1;
          const VK = this.call(KK, XK);
          if (void 0 === VK) throw new Yp("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: KK,
              files: wK
            },
            function(KK) {
              for (let wK = 0; wK + 2 < KK.length; wK += 3) {
                ("error" === KK[wK] ? console.error : console.warn)(`Animation for the texture pack: ${KK[wK+1]}: ${KK[wK+2]}`)
              }
            }(VK), !0
        } catch (VK) {
          var XK;
          if (aK !== this.latest) return !1;
          this.drop(KK), 0 === iK && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", VK);
          const pK = (null !== (XK = this.deps.retryAfterMs) && void 0 !== XK ? XK : Pp)[iK];
          return void 0 === pK || VK instanceof Yp || (0, cp.d)(KK) || setTimeout((() => {
            aK === this.latest && this.load(KK, wK, iK + 1)
          }), pK), !1
        }
      }
      call(KK, wK) {
        try {
          return KK.eT(wK)
        } catch (iK) {
          throw (0, cp.h)(KK, iK), iK
        }
      }
      clear(KK) {
        this.latest++, this.drop(KK)
      }
      drop(KK) {
        const wK = this.held;
        if (this.held = null, (null === wK || void 0 === wK ? void 0 : wK.module) === KK && !(0, cp.d)(KK)) try {
          this.call(KK, null)
        } catch {}
      }
    }({
      compiler: vp.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: KK
        } = await fs();
        return KK().whenSet()
      },
      warn: it
    });
    async function ms(KK, wK) {
      let pK = !1;
      await Ts({
        matchmake: async () => {
          const {
            guestJoinTarget: aK,
            guestJoinWithPack: AK
          } = await iK.e(160).then((() => iK(56085)));
          return pK ? aK(KK, wK, Xt()) : (pK = !0, AK(KK, wK, (wK => Vt(KK, wK)), Xt))
        },
        onFailure: KK => {
          (0, va.showJoinFailure)(KK, eW)
        },
        rejoin: Rj,
        invalidateTrafficCode: cj
      })
    }
    async function Ts(KK) {
      var wK;
      let {
        matchmake: iK,
        onFailure: aK,
        rejoin: AK,
        invalidateTrafficCode: XK,
        pageReady: VK,
        signal: rK
      } = KK;
      const QK = () => !0 === (null === rK || void 0 === rK ? void 0 : rK.aborted);
      let WK;
      null === (wK = Ms) || void 0 === wK || wK.cancel();
      const UK = wV.d.rejoinHold();
      kU = null, Jt(), (0, qa.d)();
      const vK = (0, Pa.gb)("wasm", WR);
      let sK = !1,
        jK = performance.now();
      try {
        if (!await SW) return {
          kind: "stopped"
        };
        if (QK()) return {
          kind: "VK"
        };
        es().catch((() => {}));
        let KK = await iK();
        var RK, cK;
        if (jK = performance.now(), !QK()) QR(null !== (RK = null === (cK = KK.target.session) || void 0 === cK ? void 0 : cK.gameNameWithVariation) && void 0 !== RK ? RK : null);
        const wK = () => performance.now() - KK.matchedAt <= KK.freshMs,
          pK = ks(KK.target).catch((() => {}));
        if (wK() && !QK() && (WK = new JX(KK.target, {
            signal: rK
          })), QK()) {
          if (Ds) return {
            kind: "VK"
          }
        } else kt();
        const aK = performance.now();
        let XK = () => {};
        QK() || (XK = function(KK, wK) {
          FK(), KK || bK || null !== NK && "ok" !== NK || (bK = !0, (0, tK._)("wasm_boot_wait", performance.now(), `${hK}:${wK()}:${(0,uK.k)()}`)), JK++;
          let iK = !1;
          return () => {
            iK || (iK = !0, JK--)
          }
        }(FW, xw.l), null === rK || void 0 === rK || rK.addEventListener("abort", XK, {
          once: !0
        }));
        const UK = await yW;
        if (XK(), null === rK || void 0 === rK || rK.removeEventListener("abort", XK), null === UK) return {
          kind: "stopped"
        };
        var PK;
        if (function(KK) {
            var wK, iK;
            if (YK.c.markGameEngineConstructed(), HK) return;
            HK = !0;
            const pK = Math.max(KK, null !== (wK = gK) && void 0 !== wK ? wK : KK);
            (0, qK.f)("ready", Math.max(0, (null !== (iK = IK) && void 0 !== iK ? iK : pK) - pK) / 1e3)
          }(aK), QK() || (null !== IK && null !== LK ? (0, tK._)("wasm_core_ready", LK) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), KK.target.session && nW(KK.target.session.gameNameWithVariation)), await pK, !wK() && !QK()) null === (PK = WK) || void 0 === PK || PK.rematched(), KK = await iK(), jK = performance.now();
        if (QK()) return {
          kind: "VK"
        };
        const vK = await async function(KK) {
          var wK, iK, pK;
          let {
            signal: aK,
            rejoin: AK = null,
            early: XK,
            pageReady: VK
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== aK && void 0 !== aK && aK.aborted) throw new DOMException("the join was left", "AbortError");
          const rK = (QK = Uv, WK = performance.now(), null !== QK && WK - QK < cX);
          var QK, WK;
          Uv = null;
          const UK = new AbortController,
            vK = null !== (wK = null === (iK = KK.session) || void 0 === iK ? void 0 : iK.gameNameWithVariation) && void 0 !== wK ? wK : null;
          QR(vK), Kj({
            controller: UK,
            game: vK
          }), vv = null, null === (pK = Rv) || void 0 === pK || pK.abort(), Rv = null, Pv = !1, uv = null, Yv.clear();
          const sK = () => {
            (0, Vi.l)(UK, (0, Vi.g)(aK))
          };
          null === aK || void 0 === aK || aK.addEventListener("abort", sK, {
            once: !0
          }), kt();
          try {
            var jK, RK, cK, PK, uK, YK, qK, gK, IK;
            const wK = await yW;
            if (null === wK || wK.isStopped || hs) throw new Error("no core is running to join a game with");
            const iK = (0, YX.d)(null !== (jK = null === (RK = KK.session) || void 0 === RK ? void 0 : RK.gameNameWithVariation) && void 0 !== jK ? jK : null);
            let pK = Gs(null !== (cK = null === XK || void 0 === XK ? void 0 : XK.answered()) && void 0 !== cK ? cK : null);
            if (wK.warmBeforeJoin(iK, gX.b.Play, pK), KK.session && null !== tU) {
              const wK = await ns(tU.join(KK.session.gameNameWithVariation), UK.signal);
              if ((0, jA.p)("webgpuloss")) {
                const iK = KK.session.gameNameWithVariation,
                  pK = tU.couldntRunInJoinedGame();
                (0, Vr.d)((KK => KK.noteWasmJoin(iK, wK, pK)))
              }
              if (null !== wK) throw new Uw.d(wK)
            } else null !== tU && await ns(tU.joinWithoutGame(), UK.signal);
            wK.setAmbient((HK = ha.shaderPackPage.presetLabel(!0 === (null === (PK = tU) || void 0 === PK ? void 0 : PK.runsInJoinedGame())), Ja({
              flagOn: (0, Na.h)(),
              forced: (0, Na.j)(),
              gpuOff: (0, ba.e)(),
              mobile: "undefined" !== typeof window && (0, Ya.isMobile)(),
              preset: HK,
              debug: (0, Na.e)(),
              tier: (0, Na.n)(),
              armB: (0, Na.b)()
            })));
            const [, , , {
              joinRoom: aK
            }] = await ns((0, wi.c)(Promise.all([(0, Kw.m)(wK), ks(KK), null === VK || void 0 === VK ? void 0 : VK(), es(), cU()]), UK.signal), UK.signal);
            (0, tK._)("wasm_join_ready", performance.now());
            const QK = KK.session,
              WK = QK ? {
                ...Yj,
                attachSocket: wK => {
                  const iK = Nj(wK, KK.endpoint);
                  var pK;
                  null !== iK && (BU = {
                    conn: iK,
                    info: QK
                  }, null === (pK = Kv) || void 0 === pK || pK(QK.playerDbId));
                  return iK
                }
              } : Yj,
              vK = (0, wi.e)(UK.signal),
              sK = {
                ...WK,
                attachSocket: KK => (vK(), WK.attachSocket(KK)),
                seatTaken: KK => {
                  const aK = Gs(KK);
                  EU === UK && aK !== pK && (pK = aK, wK.warmBeforeJoin(iK, gX.b.Play, aK))
                }
              },
              LK = await aK(sK, KK, {
                signal: UK.signal,
                early: XK
              }).finally(vK).catch((KK => {
                throw function(KK) {
                  if (!(KK instanceof iw.e)) return KK;
                  if ("roomError" === KK.stage && null !== uv) return Es(new iw.e(KK.message, KK.stage, KK.code, uv), KK);
                  const wK = "closed" === KK.stage && null !== sv ? Yv.get(sv.conn) : void 0;
                  return void 0 === wK ? KK : Es(new iw.e(KK.message, KK.stage, wK.code, null, KK.socketOpened), KK)
                }(KK)
              }));
            if (EU !== UK) throw LK.leave(), new DOMException("the join was left", "AbortError");
            Vj(LK), (0, AV.b)().join(), null === (uK = BW) || void 0 === uK || uK.newGame();
            const hK = function(KK, wK) {
              var iK, pK;
              const {
                session: aK
              } = KK, AK = void 0 === aK ? KK.joinOptions.lobbyName : aK.lobbyName;
              return {
                endpoint: KK.endpoint,
                game: null !== (iK = null === aK || void 0 === aK ? void 0 : aK.gameNameWithVariation) && void 0 !== iK ? iK : KK.roomName,
                lobby: String(null !== AK && void 0 !== AK ? AK : null),
                sessionId: wK,
                postCookies: null !== (pK = KK.postCookies) && void 0 !== pK ? pK : null
              }
            }(KK, LK.seat.sessionId);
            GU.set(LK, hK), bX(hK);
            const NK = performance.now(),
              bK = {
                conn: LK.conn,
                rejoin: AK,
                game: null !== (YK = null === (qK = KK.session) || void 0 === qK ? void 0 : qK.gameNameWithVariation) && void 0 !== YK ? YK : "",
                joinedAt: NK,
                rejoinedAt: rK ? NK : null,
                overflow: null
              };
            iv = bK,
              function(KK, wK) {
                fj();
                const iK = {
                  route: new ZV(wK, es),
                  roomId: KK.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new aa({
                    reconnect: (KK, wK, pK, aK) => async function(KK, wK, iK, pK, aK) {
                      const {
                        roomId: AK,
                        roomToken: XK
                      } = oj(KK, wK), VK = JW;
                      if (null === VK || VK.isStopped || hs) throw new Error("no core is running to resume the game on");
                      const [{
                        resumeRoom: rK
                      }, QK] = await ns(Promise.all([es(), KK.route.next(iK)]), iK), {
                        endpoint: WK,
                        asked: UK,
                        sharesConnection: vK,
                        maybeSlow: sK
                      } = QK;
                      UK && aK();
                      const jK = {
                        ...Yj,
                        attachSocket: wK => pv !== KK || 0 === KK.heldConn ? (wK.close(), null) : Nj(wK, WK, !0)
                      };
                      try {
                        const wK = await rK(jK, WK, AK, XK, {
                          signal: iK,
                          onAttached: () => {
                            pK(sK)
                          },
                          sharesQuestionConnection: vK
                        });
                        return KK.route.onSeatTaken(WK), wK
                      } catch (tK) {
                        throw KK.route.onAttemptFailed(WK, tK), tK
                      }
                    }(iK, KK, wK, pK, aK),
                    releaseSeat: KK => {
                      !async function(KK, wK) {
                        const {
                          roomId: iK,
                          roomToken: pK
                        } = oj(KK, wK);
                        try {
                          const {
                            leaveHeldSeat: wK
                          } = await es();
                          await wK(KK.route.endpoint, iK, pK)
                        } catch (aK) {
                          console.warn(`${AW} the held seat of a game left while it reconnected couldn't be released`, aK)
                        }
                      }(iK, KK)
                    },
                    isLive: () => pv === iK && null !== iv && !hs,
                    iJ: KK => {
                      Wv = KK, dj()
                    },
                    onReconnected: KK => {
                      ! function(KK, wK) {
                        const iK = TU;
                        if (null !== iK && iK !== KK) {
                          const pK = GU.get(iK);
                          void 0 !== pK && GU.set(KK, {
                              ...pK,
                              endpoint: wK
                            }), Ws === iK && (Ws = KK),
                            function(KK, wK) {
                              yi === KK && (yi = wK)
                            }(iK, KK), lv.resumed(iK, KK), iK.detach()
                        }
                        Vj(KK)
                      }(KK, iK.route.endpoint)
                    },
                    onLanded: () => {
                      iK.route.onDropEnded("back")
                    },
                    onGaveUp: (KK, wK) => {
                      ! function(KK, wK, iK) {
                        var pK, aK;
                        console.warn(`${AW} gave up reconnecting (${iK.reason}, ${iK.attempts} attempts)`, iK.lastError), (0, va.reportReconnectGaveUp)(iK, eW);
                        const AK = null !== (pK = null === (aK = iv) || void 0 === aK ? void 0 : aK.rejoin) && void 0 !== pK ? pK : null;
                        ej(KK, "gaveUp"), Qj();
                        const XK = {
                          code: KK.dropCode,
                          name: null,
                          reason: RW,
                          canReconnect: !wK,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        uj(XK, wK ? null : AK, !1, {
                          reasonKey: cW,
                          canPlayAgain: wK
                        })
                      }(iK, KK, wK)
                    }
                  })
                };
                pv = iK, null !== av && av.conn === KK.conn && iK.resume.onInitialInfo(av)
              }(LK, KK.endpoint), performance.mark(eV.g), null === (gK = xv) || void 0 === gK || gK.joined(), null === (IK = yv) || void 0 === IK || IK.joined(), (0, tK._)("wasm_joined", NK), Xs.reach("joined", NK), wK.warmBeforeJoin(new Uint32Array, gX.b.Joined), setTimeout((() => {
                TU === LK && (0, tK.r)()
              }), 0), zs(), console.info(`${AW} joined ${KK.roomName} as ${LK.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const CK = vv;
            vv = null, null !== CK && vj(bK, CK.mask, CK.frames);
            const DK = Yv.get(LK.conn);
            return Yv.clear(), void 0 !== DK && (Vj(null), Pj(LK.conn, DK.code, DK.reason)), LK
          } finally {
            var LK;
            null === aK || void 0 === aK || aK.removeEventListener("abort", sK), EU === UK && Xj(TU, null), (null === (LK = sv) || void 0 === LK ? void 0 : LK.join) === UK && (sv = null)
          }
          var HK
        }(KK.target, {
          signal: rK,
          rejoin: AK(KK.target),
          early: WK,
          pageReady: VK
        });
        return sK = !0, {
          kind: "joined",
          game: vK
        }
      } catch (DK) {
        if (DK instanceof DOMException && "AbortError" === DK.name || QK()) return {
          kind: "VK"
        };
        if (hs) return {
          kind: "stopped"
        };
        if (Pv && (Pv = !1, await XK().catch((KK => {
            console.warn(`${AW} the cached traffic code could not be dropped`, KK)
          }))), !Ds && null === await yW) return {
          kind: "stopped"
        };
        if (DK instanceof Uw.d) return aK(DK, performance.now() - jK), {
          kind: "failed",
          error: DK,
          reloading: !1
        };
        const KK = DK instanceof iw.e && DK.code === pK.e.outdatedVersion.code,
          wK = () => null === TU,
          iK = await IR({
            site: va.JOIN_SITE,
            error: DK,
            outdated: KK
          }, (() => {
            aK(DK, performance.now() - jK)
          }), {
            stillWanted: wK
          });
        return {
          kind: "failed",
          error: DK,
          reloading: iK
        }
      } finally {
        var CK;
        sK || vK.end(), wV.d.releaseHold(UK);
        const KK = null === (CK = WK) || void 0 === CK ? void 0 : CK.release();
        KK && (0, va.reportUnusedSeat)(KK, eW)
      }
    }

    function Gs(KK) {
      return KK ? function(KK, wK) {
        const iK = KK.room.metadata;
        if ("object" !== typeof iK || null === iK || !("lightingOverride" in iK)) return;
        const pK = iK.lightingOverride;
        return "boolean" === typeof pK ? pK : null === pK ? wK : void 0
      }(KK, sw.e.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function Es(KK, wK) {
      return KK.stack = wK.stack, KK
    }

    function ks(KK) {
      return KK.session ? lW.forJoin(KK.session.gameNameWithVariation) : Promise.resolve()
    }

    function ls(KK, wK) {
      lW.ahead(KK, wK)
    }

    function ns(KK, wK) {
      return (0, Vi.t)(wK), new Promise(((iK, pK) => {
        const aK = () => {
          pK((0, Vi.g)(wK))
        };
        wK.addEventListener("abort", aK, {
          once: !0
        }), KK.then((KK => {
          wK.removeEventListener("abort", aK), iK(KK)
        }), (KK => {
          wK.removeEventListener("abort", aK), pK(KK)
        }))
      }))
    }

    function Bs() {
      Kj(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function Kj(KK) {
      var wK, iK, pK;
      let aK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var AK;
      (null !== TU && Aj(), Ht(null === KK ? "left" : "replaced"), null === KK && Xs.done(), null === (wK = yv) || void 0 === wK || wK.left(), function() {
        const KK = pv;
        null !== KK && ej(KK, "left")
      }(), null === TW || TW.left) || (TW.left = !0, null === (AK = (0, Kw.j)()) || void 0 === AK || AK.socketLeft(), (0, sK.x)({
        websocketUrl: null
      }));
      EU && (0, Vi.l)(EU, new DOMException("the join was left", "AbortError")), Qj(null !== KK), null === (iK = tU) || void 0 === iK || iK.leave();
      const XK = TU;
      null !== KK && wV.d.setGame(KK.game), Xj(null, null !== (pK = null === KK || void 0 === KK ? void 0 : KK.controller) && void 0 !== pK ? pK : null), (0, AV.b)().leave(aK), null === XK || void 0 === XK || XK.leave(), null === KK && (pj = !0, aj()), rj(0), (0, Bw.f)()
    }

    function wj() {
      return null !== JW && 0 !== (JW.headerWord(rp.mb.LoadSteps) & rp.vb.PlayerBound) && xt() && !cs.isShown()
    }

    function ij() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const wK = performance.now();
      return (0, Gp.n)(KK, wK - jv, wK - tv)
    }
    let pj = !1;

    function aj() {
      const KK = JW;
      !pj || OU || qs || (pj = !1, hs || null === KK || KK.isStopped || KK.releaseLeftGame())
    }

    function Aj() {
      if (null !== ov) try {
        ov.joinedGameChanging()
      } catch (KK) {
        jt(KK)
      }
    }

    function Xj(KK, wK) {
      if (null !== wK && wK !== EU && (ts = document.hidden), null === KK) Rs.end(), Hv.left();
      else if (null === TU) {
        var iK;
        Rs.join(wj), Hv.joined(performance.now(), !0 === (null === (iK = tU) || void 0 === iK ? void 0 : iK.runsInJoinedGame()))
      }
      var pK;
      KK !== TU && (Aj(), null !== TU && Ws !== KK && (! function() {
        try {
          (0, BA.n)()
        } catch (KK) {
          (0, BA.R)("frame", KK), console.error(`${AW} the quality steps stopped`, KK)
        }
      }(), null === (pK = as) || void 0 === pK || pK.left(), as = null));
      TU = KK, EU = wK, Us.joined(KK), null === TU && null === EU || (pj = !1), null === TU && null === EU && wV.d.setGame(void 0)
    }

    function Vj(KK) {
      Xj(KK, EU)
    }

    function rj(KK) {
      const wK = JW;
      return null !== IW && !hs && null !== wK && !wK.isStopped && (!!IW(iw.m, 0, (0, iw.G)(KK)) && (oU = !0, 0 === KK || OU || qt(wK, !1, "all"), !0))
    }

    function Qj() {
      var KK, wK;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Pa.i)();
      const iK = null !== (KK = null === (wK = iv) || void 0 === wK ? void 0 : wK.overflow) && void 0 !== KK ? KK : null;
      iv = null, null !== iK && (0, va.reportEventOverflow)(iK, eW)
    }

    function Wj() {
      null !== TU || null !== EU ? Bs(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : bj()
    }

    function Uj(KK, wK) {
      console.warn(`${AW} the event buffer refused records in ${wK} frames (categories ${KK})`), hs || (null !== iv ? vj(iv, KK, wK) : null !== EU && function(KK, wK, iK) {
        var pK;
        const aK = function(KK, wK) {
          return null === KK ? "drop" : KK.activated ? "keep" : 0 !== (wK & rp.X.NetSession) ? "fail" : "drop"
        }((null === (pK = sv) || void 0 === pK ? void 0 : pK.join) === KK ? sv : null, wK);
        "keep" === aK ? vv = {
          mask: wK,
          frames: iK
        } : "fail" === aK && (0, Vi.l)(KK, new Error("the join's net session was lost to an event overflow"))
      }(EU, KK, wK))
    }

    function vj(KK, wK, iK) {
      const pK = KK.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      pK.frames += iK, pK.acks++, pK.mask |= wK;
      const aK = function(KK, wK, iK) {
        if (0 === (KK & rp.X.NetSession)) return "none";
        const pK = null !== wK.rejoinedAt && iK - wK.rejoinedAt < PX;
        return null === wK.rejoin || pK ? "fail" : "rejoin"
      }(wK, KK, performance.now());
      "none" !== aK && queueMicrotask((() => {
        if (iv !== KK) return;
        const wK = "rejoin" === aK && ij();
        pK.outcome = wK ? "rejoined" : "failed", uj(function(KK, wK) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: KK,
            automaticallyReconnect: wK,
            requiresRefresh: !1
          }
        }(null !== KK.rejoin, wK), KK.rejoin, wK), Bs(), wK && (Uv = performance.now())
      }))
    }

    function sj() {
      Ys && function(KK, wK) {
        let {
          mesh: iK,
          worldgen: pK,
          modelPool: aK
        } = KK;
        "landingPage" === wK ? (null === iK || void 0 === iK || iK.stopWorkers(), null === pK || void 0 === pK || pK.stopWorker(), null === aK || void 0 === aK || aK.stopWorkers()) : ((0, sw.l)(wK) || "inGame" === wK) && (null === iK || void 0 === iK || iK.restartWorkers(), null === aK || void 0 === aK || aK.startWorkers())
      }({
        mesh: BW,
        worldgen: EW,
        modelPool: rU
      }, sw.e.get("gameState"))
    }

    function jj(KK) {
      qs = KK, gs && tj(gs, KK), aj()
    }

    function tj(KK, wK) {
      KK.style.visibility = wK ? "visible" : "hidden"
    }

    function Rj(KK) {
      var wK;
      const iK = KK.roomName,
        pK = null !== (wK = KK.joinOptions.lobbyName) && void 0 !== wK ? wK : null;
      return () => {
        ms(iK, pK)
      }
    }

    function cj() {
      return iK.e(160).then((() => iK(56085))).then((KK => {
        let {
          invalidateGuestTrafficCode: wK
        } = KK;
        return wK()
      })).catch((KK => {
        console.warn(`${AW} the cached traffic code could not be dropped`, KK)
      }))
    }

    function Pj(KK, wK, iK) {
      var aK, AK, XK;
      let VK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (hs) return;
      if ((null === (aK = iv) || void 0 === aK ? void 0 : aK.conn) !== KK) return void(null !== EU && Yv.set(KK, {
        code: wK,
        reason: iK
      }));
      Ht("lost");
      const rK = (null === (AK = Ws) || void 0 === AK ? void 0 : AK.conn) !== KK,
        {
          rejoin: QK,
          game: WK,
          joinedAt: UK
        } = iv;
      Qj(), fj();
      const vK = (0, BK.i)(wK, (0, IX.g)(KK));
      if (console.info(`${AW} the game's connection closed with code ${wK} (${null!==(XK=vK.name)&&void 0!==XK?XK:"unrecognised"})`), wK === pK.e.gameOrPluginKick.code || VK || (0, va.reportDisconnect)(vK, eW, {
          closeReason: iK,
          sinceJoinedMs: performance.now() - UK,
          game: WK
        }), vK.requiresRefresh) {
        const KK = "outdatedVersion" === vK.name,
          iK = new Error(`the game's connection closed with code ${wK}`),
          pK = () => null === iv && null === EU;
        return void IR({
          site: va.JOIN_SITE,
          error: iK,
          outdated: KK
        }, (() => {
          pK() && uj(vK, null, !1)
        }), {
          stillWanted: pK
        })
      }
      const sK = vK.canReconnect ? QK : null,
        jK = null !== sK && (vK.automaticallyReconnect || rK && ts && "inactivity" === vK.name) && ij(wK);
      uj(vK, sK, jK)
    }

    function uj(KK, wK, iK) {
      var aK;
      let AK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Hs) return;
      wV.d.unwantedLeave(iK && null !== wK && 0 === cv.size), null === (aK = Rv) || void 0 === aK || aK.abort();
      const XK = new AbortController;
      Rv = XK;
      const VK = null === wK ? null : () => {
        XK.signal.aborted || (XK.abort(), wK())
      };
      if (iK && null !== VK) {
        const wK = KK.code === pK.e.roomOutOfMemory.code;
        jv = performance.now(), wK && (tv = jv);
        const iK = new mi.c(Gp.e, (() => {
          jv = performance.now(), wK && (tv = jv), VK()
        }));
        XK.signal.addEventListener("abort", (() => {
          iK.stop()
        }))
      }
      const rK = {
        code: KK.code,
        name: KK.name,
        reason: KK.reason,
        reasonKey: AK.reasonKey,
        reconnect: VK,
        reconnecting: iK,
        requiresRefresh: KK.requiresRefresh,
        canPlayAgain: AK.canPlayAgain
      };
      if (cv.size > 0)
        for (const pK of [...cv]) try {
          pK(rK)
        } catch (QK) {
          console.error(`${AW} an unwanted-leave listener threw`, QK)
        } else dw((0, hw.n)(KK, null !== VK, iK), XK.signal).then((wK => {
          wK && (null !== VK ? VK() : KK.requiresRefresh && (0, vw.j)())
        }))
    }
    const Yj = {
      attachSocket: KK => Nj(KK),
      onConnection: KK => (qv.add(KK), () => {
        qv.delete(KK)
      }),
      sendRaw: (KK, wK) => {
        const iK = TW;
        return null !== iK && iK.conn === KK && St(iK, wK)
      },
      leaveRoom: rj,
      closeSocket: KK => {
        var wK;
        (null === (wK = TW) || void 0 === wK ? void 0 : wK.conn) === KK && bj()
      },
      flushNet: Cj
    };

    function qj(KK) {
      var wK;
      let {
        aux: iK,
        payload: pK
      } = KK;
      null === (wK = JW) || void 0 === wK || wK.queueOptions(iK, pK)
    }

    function gj(KK, wK) {
      qj(function(KK, wK) {
        return dV = KK ? {
          preventMovement: wK
        } : null, KK ? fV(wK) : {
          aux: Vp.xc.AdEnd,
          payload: OV
        }
      }(KK, wK))
    }

    function Ij(KK) {
      var wK;
      zU = KK, null === (wK = JW) || void 0 === wK || wK.setUiPrefs(KK)
    }

    function Lj(KK, wK) {
      fW.setMaster(KK, wK)
    }

    function Hj(KK) {
      var wK;
      SU = KK, null === (wK = JW) || void 0 === wK || wK.setEnvPrefs(KK)
    }

    function hj(KK) {
      var wK;
      mU = KK, null === (wK = JW) || void 0 === wK || wK.setLookPrefs(KK)
    }

    function Nj(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(KK.url).origin,
        pK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (KK.readyState === WebSocket.CLOSING || KK.readyState === WebSocket.CLOSED) return console.warn(`${AW} a closing or closed socket can't be attached`), null;
      const aK = JW;
      if (!aK || aK.isStopped) return console.warn(`${AW} no core is running to attach a socket to`), KK.close(), null;
      if (null === (0, Kw.j)()) return console.warn(`${AW} the game has not started to attach a socket to`), KK.close(), null;
      if (gU > Vp.C) return console.warn(`${AW} this core has attached all the sockets it can; reload to play on`), KK.close(), null;
      if (oU && !OU && (qt(aK, !1, "all"), aK.isStopped || hs)) return KK.close(), null;
      bj();
      const AK = gU++;
      if (!yj(aK, "open", AK, pK ? Vp.uc.Resume : 0)) return KK.close(), null;
      pK || (yU = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        Cr: aK.headerWord(rp.mb.PingSent)
      }, nw.e.reset()), sv = null === EU ? null : {
        join: EU,
        conn: AK,
        activated: !1
      }, KK.binaryType = "arraybuffer";
      const XK = new Aa((() => {
          ! function(KK, wK, iK) {
            const pK = TW !== wK || KK.isStopped ? null : Mj(wK, jW);
            if (null === pK) return;
            pK.held.route.onSilent(iK), wK.detach(), TW = null, Jj(KK, wK, jW, "", !0), wK.ws.close()
          }(aK, VK, XK)
        })),
        VK = {
          ws: KK,
          conn: AK,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: pK,
          token: null,
          detach: () => {
            XK.dispose(), KK.removeEventListener("message", rK), KK.removeEventListener("open", QK), KK.removeEventListener("close", WK)
          }
        },
        rK = KK => {
          if (KK.data instanceof ArrayBuffer) {
            var wK, iK;
            const rK = new Uint8Array(KK.data);
            var pK;
            if (XK.heard(), (null === (wK = iv) || void 0 === wK ? void 0 : wK.conn) === AK) null === (pK = pv) || void 0 === pK || pK.route.onHeard(XK.heardForMs);
            yU.lastMessageAt = performance.now(), yU.bytes += rK.byteLength, VK.token = null !== (iK = (0, Xa.i)(rK)) && void 0 !== iK ? iK : VK.token,
              function(KK, wK, iK) {
                jR(KK, (() => {
                  KK.rings.net.writeFrame(wK, iK) || KK.crash(Zp.s, `a socket frame of ${iK.byteLength} bytes did not fit the net-in ring`)
                }));
                const pK = KK.rings.net.cursor >= sW;
                !YR() && (pK || KK.netWrittenSinceFrame >= vW) && qt(KK, !1, document.hidden ? "all" : "budget", !0, "socket");
                gR(KK)
              }(aK, AK, rK)
          }
        },
        QK = () => {
          pK || (0, tK._)("wasm_socket_open", performance.now());
          for (const wK of VK.pending.splice(0)) KK.send(wK);
          VK.pendingBytes = 0
        },
        WK = KK => {
          if (TW === VK && aK.rings.net.cursor > 0 && qt(aK, !1, "all"), TW === VK) {
            if (VK.detach(), TW = null, Jj(aK, VK, KK.code, KK.reason) || Dj(aK, VK)) return;
            yj(aK, "close", AK), Oj(AK, VK.left), Pj(AK, KK.code, KK.reason)
          }
        };
      return KK.addEventListener("message", rK), KK.addEventListener("open", QK), KK.addEventListener("close", WK), TW = VK, null === (wK = (0, Kw.j)()) || void 0 === wK || wK.socketAttached(AK), (0, sK.x)({
        websocketUrl: iK
      }), AK
    }

    function bj() {
      const KK = TW;
      if (!KK) return;
      const wK = JW,
        iK = KK.resume;
      iK && (Cj(), TW !== KK) || (TW = null, KK.detach(), KK.ws.close(), null !== wK && (Dj(wK, KK) || iK && Jj(wK, KK, tW)) || (null !== wK && yj(wK, "close", KK.conn), Oj(KK.conn, KK.left)))
    }

    function Cj() {
      const KK = JW;
      null !== KK && !KK.isStopped && !hs && !OU && KK.rings.net.cursor > 0 && qt(KK, !1, "all")
    }

    function Dj(KK, wK) {
      var iK;
      if (!wK.resume) return !1;
      const pK = pv;
      return null !== pK && null !== wK.token && "" !== wK.token && (pK.pendingHold = {
        conn: wK.conn,
        token: `${pK.roomId}:${wK.token}`,
        silent: !1
      }), yj(KK, "close", wK.conn), null === (iK = (0, Kw.j)()) || void 0 === iK || iK.socketDetached(wK.conn), !0
    }

    function Jj(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const AK = Mj(wK, iK);
      if (null === AK) return !1;
      const {
        held: XK,
        token: VK,
        game: rK,
        joinedAt: QK
      } = AK;
      if (!yj(KK, "close", wK.conn, Vp.G.Held)) return !0;
      console.warn(`${AW} the game's connection ${aK?"went silent":`dropped with code ${iK}`}, holding it`);
      const WK = {
        closeReason: pK,
        sinceJoinedMs: performance.now() - QK,
        game: rK
      };
      return (0, va.reportDisconnect)((0, BK.i)(iK), eW, WK, aK ? "silent" : void 0), XK.heldConn = wK.conn, XK.dropCode = iK, XK.pendingHold = {
        conn: wK.conn,
        token: `${XK.roomId}:${VK}`,
        silent: aK
      }, OU || qt(KK, !1, "all"), !0
    }

    function Mj(KK, wK) {
      const iK = pv,
        aK = iv,
        AK = KK.token;
      return null === iK || null === aK || hs || KK.left || aK.conn !== KK.conn || null === AK || "" === AK ? null : (0, pK.m)(wK) && iK.resume.canHoldSeat() ? {
        held: iK,
        token: AK,
        game: aK.game,
        joinedAt: aK.joinedAt
      } : null
    }

    function Oj(KK, wK) {
      var iK;
      null === (iK = (0, Kw.j)()) || void 0 === iK || iK.closeGame(KK), (0, MV.e)().close(KK), wK || (0, sK.x)({
        websocketUrl: null
      })
    }

    function dj() {
      const KK = Wv;
      if (null === KK) return;
      const wK = (0, Kw.j)();
      hs || null === wK || wK.iJ(KK) ? Wv = null : performance.now() - FU.pause >= uW && (FU.pause = performance.now(), console.warn(`${AW} the cmd ring had no room for SetPaused(${KK}): written before the next frame`))
    }

    function fj() {
      const KK = pv;
      pv = null, null === KK || void 0 === KK || KK.resume.dispose()
    }

    function ej(KK, wK) {
      var iK, pK;
      const {
        heldConn: aK
      } = KK, AK = KK.resume.resumingConn;
      KK.heldConn = 0, KK.pendingHold = null, pv === KK && (pv = null), KK.route.onDropEnded("left" === wK ? "left" : "lost"), "left" === wK ? KK.resume.leave() : KK.resume.dispose(), 0 === Qv || (null === (iK = TW) || void 0 === iK ? void 0 : iK.conn) !== Qv || "left" === wK && (null === (pK = TU) || void 0 === pK ? void 0 : pK.conn) === Qv || xj(Qv), "gaveUp" === wK && 0 !== AK && xj(AK), 0 !== aK && "refused" !== wK && (console.info(`${AW} the game held through its drop ${"left"===wK?"was left":"is given up"}`), null === JW || JW.isStopped || yj(JW, "close", aK), Oj(aK, !1))
    }

    function oj(KK, wK) {
      const iK = wK.indexOf(":");
      return {
        roomId: iK < 0 ? KK.roomId : wK.slice(0, iK),
        roomToken: wK.slice(iK + 1)
      }
    }

    function Fj(KK) {
      (0, PK.logClientMeasurement)("join_preload", KK, {
        client: "wasm"
      })
    }

    function Zj(KK) {
      var wK;
      av = KK;
      const iK = KK.replayOffer && rv !== KK.conn;
      Vv = iK ? KK.conn : 0, Av = iK || Xv.has(KK.conn) ? 0 : KK.conn, ZK.admitted(), KK.conn === Qv && (Qv = 0);
      const pK = pv;
      null !== pK && (null === (wK = iv) || void 0 === wK ? void 0 : wK.conn) === KK.conn && pK.resume.onInitialInfo(KK)
    }

    function xj(KK) {
      var wK;
      const iK = TW;
      (null === iK || void 0 === iK ? void 0 : iK.conn) === KK && (iK.left = !0, null === (wK = (0, Kw.j)()) || void 0 === wK || wK.socketLeft(), (0, sK.x)({
        websocketUrl: null
      }), rj(KK) ? setTimeout((() => {
        TW === iK && bj()
      }), iw.i) : bj())
    }

    function yj(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aK = !1;
      return jR(KK, (() => {
        const {
          net: AK
        } = KK.rings;
        aK = "open" === wK ? AK.writeOpen(iK, pK) : AK.writeClose(iK, pK), aK || KK.crash(Zp.s, `a socket ${wK} did not fit the net-in ring`)
      })), aK
    }

    function zj(KK, wK) {
      let {
        decline: iK,
        detail: pK,
        details: aK,
        facts: AK
      } = wK, XK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const VK = "noContext" === iK ? "noContext" : "blockedAfterLoss" === iK ? "graphicsLost" : KK;
      (0, va.showUnsupported)(VK, "unsupported", pK, {
        details: {
          ...aK,
          decline: iK
        },
        stillNone: XK,
        facts: AK
      })
    }
    const Sj = 1500;

    function mj(KK) {
      return (0, gp.E)(KK) && (0, gp.G)(KK)
    }

    function Tj(KK, wK) {
      const iK = (0, gp.G)(KK),
        pK = iK ? (0, gp.Wb)() : "",
        aK = (0, gp.Hb)(pK),
        AK = (0, gp.Ib)(pK),
        XK = aK || wK && !AK ? "blockedAfterLoss" : iK ? "noContext" : "unsupported",
        VK = `No WebGPU or WebGL2, and WebGL1 lacks ${KK.missing.join(", ")}`;
      return {
        decline: XK,
        detail: "" === pK ? VK : `${VK}; ${pK}`,
        details: {
          missing: KK.missing.join(",")
        },
        facts: {
          lostInTab: String(wK),
          lastDrew: JV(),
          glOnPage: hV()
        },
        retries: "unsupported" !== XK && Ys,
        saysBlocked: aK,
        saysOff: AK
      }
    }
    const Gj = "; again after a reload";

    function Ej() {
      try {
        Tt()
      } catch (KK) {
        console.warn(`${AW} stopping before the reload threw`, KK)
      }
    }

    function kj(KK) {
      console.warn(`${AW} ${KK}: reloading once more onto the wasm client`), (0, uV.s)(), Pt()
    }

    function lj() {
      return Ys && "address" !== kw.p.reason
    }

    function nj(KK, wK, iK, pK) {
      return Cv(KK, wK, iK, pK)
    }

    function Bj() {
      null === Mv || null === JW || JW.isStopped || hs || null !== WU || null === IW || (WU = Mv(IW, it, pt().follow))
    }

    function Kt() {
      var KK, wK, iK;
      return null !== (KK = null === (wK = OW) || void 0 === wK || null === (iK = wK.textures) || void 0 === iK ? void 0 : iK.files()) && void 0 !== KK ? KK : null
    }

    function wt(KK) {
      pt().follow((wK => {
        null !== wK && Promise.all([Promise.all([iK.e(300), iK.e(64)]).then((() => iK(56152))), (0, uV.S)()]).then((KK => {
          let [{
            followPagePackFiles: iK
          }, pK] = KK;
          const aK = null === pK || (0, gp.E)(pK) ? "webgl" : pK.backend;
          iK(wK, KV.g, aK, (KK => {
            KV.g.setPageFiles(KK)
          }), it)
        }), (wK => {
          console.warn(`${AW} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, wK), KK()
        }))
      }))
    }

    function it(KK, wK) {
      console.warn(`${AW} ${KK}`, wK)
    }

    function pt() {
      return MW ??= new ar({
        load: KK => Promise.all([iK.e(300), iK.e(79)]).then((() => iK(56155))).then((wK => {
          let {
            startPageTexturePackFeed: iK
          } = wK;
          return iK(it, KK)
        })),
        store: SK.c,
        report: KK => {
          yW.then((() => {
            (0, va.reportTexturePackFeedLoadFailure)(KK, eW)
          }))
        }
      }), MW
    }
    nj.barRows = (KK, wK) => Cv.barRows(KK, wK), nj.textStamp = () => Cv.textStamp();
    const At = KK => pt().follow(KK);

    function Xt() {
      return pt().loaded()
    }
    const Vt = function(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          aK = 0;
        return async function(AK, XK) {
          let VK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const rK = ++aK,
            QK = pK() + wK,
            WK = await
          function(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((pK => {
              const aK = setTimeout((() => {
                pK(null), KK.then((KK => {
                  null !== KK && (KK.joinedWithout(), iK(KK))
                }))
              }), wK);
              KK.then((KK => {
                clearTimeout(aK), pK(KK)
              }))
            }))
          }(KK(AK), wK, (KK => {
            rK === aK && VK() && XK(KK, pK() + wK).catch((KK => {
              iK("the texture pack step after the join failed", KK)
            }))
          }));
          return null === WK ? null : XK(WK, QK)
        }
      }((KK => (0, ow.l)(KK) ? pt().request() : pt().forJoin()), pr.b, it),
      rt = function(KK, wK) {
        let iK = !1;
        return {
          setGamePackConfirm: KK => {
            iK = null !== KK, wK(KK)
          },
          packStep: (wK, pK, aK) => KK(wK, pK, (() => iK && aK()))
        }
      }(Vt, (KK => {
        pt().setGamePackConfirm(KK)
      }));

    function Qt(KK) {
      rt.setGamePackConfirm(KK)
    }

    function Wt() {
      if (hs || null !== ov || null === Ov || null === ev) return;
      const {
        backend: KK,
        canvas: wK,
        fallbackReason: iK,
        adapterVendor: pK
      } = ev, aK = Ov;
      Ov = null;
      try {
        ov = aK({
          backend: KK,
          canvas: wK,
          fallbackReason: iK,
          adapterVendor: pK,
          joinedGame: () => hs ? null : TU,
          canSend: () => !hs && null !== TU && TU.conn === Av,
          inGame: st,
          inFrame: () => OU,
          frameNowMs: () => OU ? IU : performance.now(),
          shaderPackReach: () => {
            var KK, wK;
            return null !== (KK = null === (wK = tU) || void 0 === wK ? void 0 : wK.reachInJoinedGame()) && void 0 !== KK ? KK : null
          },
          shaderPackImpl: () => {
            var KK, wK;
            return null !== (KK = null === (wK = tU) || void 0 === wK ? void 0 : wK.implInJoinedGame()) && void 0 !== KK ? KK : null
          },
          shaderPackSpotFrames: () => {
            var KK, wK;
            return null !== (KK = null === (wK = JW) || void 0 === wK ? void 0 : wK.shaderPackSpotFrames()) && void 0 !== KK ? KK : null
          },
          sG: () => UU,
          msaa: () => fv > 1,
          writeCmd: (KK, wK, iK) => null !== IW && IW(KK, wK, iK),
          sendWrittenCmds: ut,
          takeFailedMeshJobs: () => {
            var KK, wK;
            return null !== (KK = null === (wK = BW) || void 0 === wK ? void 0 : wK.takeFailedMeshJobs()) && void 0 !== KK ? KK : 0
          },
          readLoadCounts: KK => {
            var wK, iK;
            return null !== (wK = null === (iK = JW) || void 0 === iK ? void 0 : iK.readLoadCounts(KK)) && void 0 !== wK && wK
          },
          readWorldgenCounts: KK => {
            var wK, iK;
            return null !== (wK = null === (iK = JW) || void 0 === iK ? void 0 : iK.readWorldgenCounts(KK)) && void 0 !== wK && wK
          },
          mainStalled: (KK, wK, iK, pK) => {
            (0, va.reportMainStall)(KK, wK, iK, pK, eW)
          },
          uG: KK => {
            var wK, iK, pK;
            return null !== (wK = null === (iK = Nv) || void 0 === iK || null === (pK = iK.uG) || void 0 === pK ? void 0 : pK.call(iK, KK)) && void 0 !== wK ? wK : -1
          }
        })
      } catch (AK) {
        console.error(`${AW} the frame telemetry didn't start`, AK)
      }
    }

    function Ut(KK, wK) {
      try {
        var iK, pK, aK;
        const AK = gv && null !== (iK = null === (pK = JW) || void 0 === pK || null === (aK = pK.lastHeader) || void 0 === aK ? void 0 : aK.renderPending) && void 0 !== iK ? iK : 0;
        KK && gv && null !== JW && (0, BA.h)() && (0, BA.r)(JW.headerWord(rp.mb.GpuTimed), JW.headerWord(rp.mb.GpuFrameUs)), (0, BA.l)(wK, KK, st() && !(null !== dV), AK)
      } catch (AK) {
        (0, BA.R)("frame", AK), console.error(`${AW} the quality steps stopped`, AK)
      }
    }

    function vt(KK) {
      const wK = (0, Kw.j)();
      return !(null === wK || void 0 === wK || !wK.isCoreRunning) && wK.api.readPosition(wK.api.localId, KK)
    }

    function st() {
      return null !== TU && Ws === TU && !hs
    }

    function jt(KK) {
      const wK = ov;
      ov = null;
      try {
        null === wK || void 0 === wK || wK.stop()
      } catch {}
      console.error(`${AW} the frame telemetry threw: it stops`, KK)
    }

    function tt(KK) {
      var wK, iK, pK, aK;
      if ((0, MV.e)().fire(KK), "message" === KK.type) {
        if (fU++, KK.EX === Vp.id.ERROR && null !== EU) {
          var AK;
          const {
            text: wK,
            dropsCache: iK
          } = (0, BK.n)((new TextDecoder).decode(KK.payload));
          Pv ||= iK, (null === (AK = sv) || void 0 === AK ? void 0 : AK.conn) === KK.conn && (uv = wK)
        } else if (KK.EX === rp.Qc.ResumeComplete) {
          var XK;
          rv = KK.conn, KK.conn === Vv && (Vv = 0, Av = Xv.has(KK.conn) ? 0 : KK.conn), null === (XK = pv) || void 0 === XK || XK.resume.onResumeComplete(KK.conn)
        }
        return
      }
      KK.phase === Vp.K.Left ? eU = KK.conn : KK.phase === Vp.K.Activated && (null === (wK = sv) || void 0 === wK ? void 0 : wK.conn) === KK.conn ? sv.activated = !0 : KK.phase === Vp.K.Resumed ? function(KK) {
        var wK, iK;
        Qv = KK;
        const pK = pv;
        if (null === pK || 0 === pK.heldConn || (null === (wK = TW) || void 0 === wK ? void 0 : wK.conn) !== KK || !TW.resume || null === iv) return;
        console.info(`${AW} the game resumed on conn ${KK}, waiting for its InitialInfo`);
        const aK = pK.heldConn;
        pK.heldConn = 0, TW.resume = !1, iv.conn = KK, (null === (iK = BU) || void 0 === iK ? void 0 : iK.conn) === aK && (BU = {
          conn: KK,
          info: BU.info
        }), nw.e.apply({
          shopInfo: null,
          _shopVersion: Fw.e
        })
      }(KK.conn) : KK.phase === Vp.K.Held ? function(KK) {
        var wK;
        const iK = pv,
          pK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.pendingHold) && void 0 !== wK ? wK : null;
        if (null !== iK && null !== pK && pK.conn === KK) return iK.pendingHold = null, iK.heldConn = KK, Qv = 0, console.warn(`${AW} the core holds the game, reconnecting`), iK.route.onDropped(pK.silent), void iK.resume.onDropped(pK.token);
        if (KK === Qv) {
          Qv = 0;
          const wK = JW;
          null === wK || wK.isStopped || (console.info(`${AW} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), yj(wK, "close", KK))
        }
      }(KK.conn) : KK.phase === Vp.K.Closed && (null === (iK = pv) || void 0 === iK || null === (pK = iK.pendingHold) || void 0 === pK ? void 0 : pK.conn) === KK.conn && (pv.heldConn === KK.conn ? function(KK) {
        const wK = KK.heldConn,
          iK = KK.dropCode;
        ej(KK, "refused"), console.info(`${AW} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Oj(wK, !1), Pj(wK, iK, "", !0)
        }))
      }(pv) : pv.pendingHold = null), KK.phase !== Vp.K.Held && KK.phase !== Vp.K.Left && KK.phase !== Vp.K.Closed || (Xv.add(KK.conn), KK.conn === Av && (Av = 0));
      const VK = Object.keys(Vp.K).find((wK => Vp.K[wK] === KK.phase)),
        rK = 0 === KK.code ? "" : ` (code ${KK.code})`;
      console.info(`${AW} conn ${KK.conn}: ${null!==VK&&void 0!==VK?VK:KK.phase}${rK}, ${fU} raw messages so far`), (null === (aK = TU) || void 0 === aK ? void 0 : aK.conn) !== KK.conn || KK.phase !== Vp.K.Left && KK.phase !== Vp.K.Closed || Vj(null), nU !== KK.conn || KK.phase !== Vp.K.Left && KK.phase !== Vp.K.Closed || (nU = null, null === TU && null === EU && wV.d.setGame(void 0));
      for (const WK of [...qv]) try {
        WK(KK.conn, KK.phase, KK.code)
      } catch (QK) {
        (0, Qp.p)(QK, `${AW} a connection listener threw`)
      }
    }

    function Rt(KK, wK, iK, pK, aK, AK) {
      var XK;
      if ((0, uV.d)()) return;
      (0, PV.b)(Nv);
      const VK = wK === Vp.pd.WEBGPU,
        rK = pK === Vp.pd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        QK = pK === Vp.pd.RESTORE_LOST,
        WK = (0, Hp.n)(Nv),
        UK = VK && "lost" === rK && function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, ti.l)((0, si.g)()),
            iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== wK || void 0 === KK || !(0, qi.p)(KK)) && (0, Ii.e)(Li, iK, Hi)
        }(null === WK || void 0 === WK ? void 0 : WK.message),
        sK = VK && (0, ti.p)(Lv.adapter, iK, "lost" === rK, QK && !UK);
      null === (XK = Zv) || void 0 === XK || XK.reload(VK, iK, rK, null === WK || void 0 === WK ? void 0 : WK.message);
      const jK = VK && !UK ? (0, gp.Jb)(rK, aK, WK) : null;
      if (null !== jK) {
        (0, va.countRenderLost)(rK, WK, Lv);
        const wK = void 0 === WK ? "" : ` (${WK.message})`;
        return void KK.crash(va.RENDER_RELOAD_SITE, new Error(`${(0,va.renderReloadMessage)("webgpu",rK,iK)} and ${jK}${wK}`))
      }
      const tK = VK ? "webgpu" : "webgl1" === AK ? "webgl1" : "webgl";
      if ("lost" === rK && (0, uV.w)(), !VK) {
        if (Ps.gaveUp(), !(0, kw.m)()) {
          (0, va.countRenderLost)(rK, WK, Lv);
          const wK = void 0 === WK ? "" : ` (${WK.message})`;
          return void KK.crash(va.RENDER_RELOAD_SITE, new va.GraphicsLostError(`${(0,va.renderReloadMessage)(tK,rK,iK)} and ${kw.g}${wK}`))
        }
        console.warn(`${AW} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, va.reportRenderReload)(tK, iK, eW, {
        from: "game",
        cause: rK,
        restoreLost: QK,
        adapterRemembered: sK,
        error: WK,
        context: Lv,
        session: rR(KK.sunShadowsHeld()),
        hiddenRestores: Ni.e.restored,
        hiddenKillRetry: UK,
        hiddenRestoreFallback: pK === Vp.pd.LOST ? Ni.e.fallback : null
      }), (0, uV.s)();
      const RK = () => {
        VK && "lost" !== rK ? ct() : us.reload(ct, VK)
      };
      (0, vK.f)() ? (0, Ai.c)().then(RK): RK()
    }

    function ct() {
      (0, uV.s)(), us.forget(), null === TU && null === EU || (0, da.i)(), queueMicrotask((() => {
        Ej(), (0, vK.f)() && cs.hold(!0), Pt()
      }))
    }

    function Pt() {
      const KK = () => {
        (0, Ai.f)().then(vw.j)
      };
      (0, va.flushCrashReports)(vw.d).then(KK, KK)
    }

    function ut() {
      const KK = JW;
      null === KK || KK.isStopped || null === TW || OU || !KK.hasPendingCommands() || qt(KK, !1, "budget")
    }

    function Yt(KK) {
      var wK;
      const iK = TU;
      KK.persisted || null === iK || (null === (wK = TW) || void 0 === wK ? void 0 : wK.conn) !== iK.conn || TW.left || iK.leave()
    }

    function qt(KK, wK, pK) {
      let aK = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const XK = OU;
      OU = !0;
      try {
        const VK = KK.rings.net.cursor >= sW;
        VK && "all" !== pK && !document.hidden && KR("backlog", `a shown tab's net-in is ${KK.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(KK, wK, pK, aK, AK, XK) {
          var VK, rK, QK, WK, UK;
          if (hs) return !1;
          const vK = "animationFrame" === AK && !XK,
            sK = performance.now();
          if (jR(KK, It), hs || KK.isStopped) return !1;
          yt() && YU("modelsIn");
          dj(), IU = performance.now();
          const jK = IU;
          eU = null, oU = !1, (0, Gi.H)(), null === (VK = AU) || void 0 === VK || VK.beforeFrame(), vX(IU, KK), (0, Gi.z)(IU, Lt), MU = !0;
          const RK = wK && xt();
          var PK;
          null !== oW && null !== Ni.e.beforeFrame(oW, IU, "game", RK) && (null === (PK = hv) || void 0 === PK || PK(KK));
          let uK;
          const YK = bU;
          bU = vK ? NU : hU;
          try {
            uK = KK.frame(IU, RK, pK)
          } finally {
            MU = !1, bU = YK
          }
          if (!uK) return !1;
          const qK = KK.lastFrameKind;
          null === (rK = Zv) || void 0 === rK || rK.frame(KK, qK, {
            enteredMs: sK,
            coreStartMs: jK,
            caller: AK,
            netAll: pK,
            nested: XK,
            skippedAnimationFrames: dU
          }), XK || (dU = 0);
          dv.observe(null !== (QK = null === (WK = KK.lastHeader) || void 0 === WK ? void 0 : WK.chunksCancelled) && void 0 !== QK ? QK : 0);
          const gK = (0, ui.c)(qK);
          (function(KK) {
            null !== br && br.afterFrame(performance.now(), KK)
          })(gK), null === (UK = xv) || void 0 === UK || UK.frame(KK, IU), wK && (ss = gK);
          gK && ((0, Tw.d)(), (0, si.b)(IU), CU = IU, As.frame(IU), Rs.end());
          !XK && (0, BA.h)() && (0, BA.v)(performance.now() - jK, vK);
          if (null !== ov) try {
            ov.frameRan(KK, IU, performance.now(), qK)
          } catch (LK) {
            jt(LK)
          }
          "drawn" === qK && Zt() && function() {
            for (const KK of [...tV]) KK()
          }();
          KK.forEachNetOut(zt);
          const IK = TW;
          null !== eU && (null === IK || void 0 === IK ? void 0 : IK.conn) === eU && St(IK, iw.n);
          Ft(KK), Us.watching && function(KK) {
            const wK = Us.frame(Ws, KK.headerWord(rp.mb.LoadSteps));
            if (null === wK) return;
            setTimeout((() => {
              TU === wK && Ws !== wK && (0, tK.u)()
            }), 0)
          }(KK);
          (function(KK) {
            const wK = 0 !== (KK.headerWord(rp.mb.LoadSteps) & rp.vb.JoinPreload);
            wK !== lU && (lU = wK, (0, va.setCrashAdPreload)(wK), (0, Pa.Y)())
          })(KK), wK && (! function(KK) {
            var wK, pK, aK, AK, XK, VK;
            if (null === TU || !xt()) return;
            const rK = KK.headerWord(rp.mb.LoadSteps);
            null === ws || Ws === TU && !ws.frame(IU, 0 !== (rK & rp.xb.TerrainDrawn)) || (ws = null);
            null === ps || Ws === TU && !ps.frame(IU) || (ps = null);
            null !== (wK = as) && void 0 !== wK && wK.frame(IU) && (as = null);
            if (0 === (rK & rp.vb.PlayerBound)) return;
            const QK = KK.lastHeader,
              WK = !gv || 0 === (null === QK || void 0 === QK ? void 0 : QK.renderPending);
            !Gv && WK && (Gv = !0, performance.mark(UW));
            if (Ws === TU) return;
            const UK = null !== (pK = null === QK || void 0 === QK ? void 0 : QK.firstView) && void 0 !== pK ? pK : Vp.jb.NotYet;
            if (gv && UK === Vp.jb.NotYet) return void(0, xa.p)();
            const vK = !0 === (null === (aK = (0, Kw.j)()) || void 0 === aK ? void 0 : aK.isSessionLive);
            if (Tv && (0, uV.B)()) {
              const KK = vK && !document.hidden && 0 !== (rK & rp.vb.ProgramsAlone);
              lv.frame(TU, performance.now(), KK)
            }
            if (Tv && (!vK || !WK)) return;
            var sK;
            Ws = TU, Rs.shown(), (0, AV.b)().view(), gv && null !== iv && (0, YX.e)(iv.game, null !== (sK = KK.firstViewTerrainCodes()) && void 0 !== sK ? sK : []);
            const jK = TU;
            if (setTimeout((() => {
                if (TU === jK) {
                  const KK = performance.now();
                  (0, xa.n)((() => {
                    TU === jK && (0, tK.s)(KK)
                  }))
                }
              }), 0), null === (AK = tU) || void 0 === AK || AK.playable(), function() {
                clearTimeout(mW), mW = setTimeout((() => {
                  st() && cR((KK => {
                    let {
                      prefetchWorldgenWorker: wK
                    } = KK;
                    wK()
                  }))
                }), gW)
              }(), zi(jK, PR), Tv) return void((0, uV.B)() && (0, tK.G)(lv.ms));
            Tv = !0, (0, va.countGlOpenBack)(), Xs.done(), As.shown(), performance.mark(eV.e), null === (XK = xv) || void 0 === XK || XK.view(), (0, jA.p)("render") && Promise.all([iK.e(106), iK.e(67)]).then((() => iK(8313))).then((KK => {
              let {
                renderDebugPlayable: wK
              } = KK;
              wK()
            }), (KK => {
              console.warn("The render debug topic didn't load", KK)
            }));
            const RK = Math.round(performance.now()),
              PK = KK.readViewQueuedPrograms();
            null !== PK && (0, tK._)("wasm_view_links", RK, (0, cK.Rc)(PK));
            const uK = null === Ks || null === nv ? 0 : Math.max(0, nv - Ks),
              YK = null === Ks ? null : Math.max(0, RK - Ks),
              qK = gv ? KK.readFirstViewWait(uK, null !== YK && void 0 !== YK ? YK : 0) : null;
            null !== qK && (0, tK.X)(qK);
            gv && (0, qX.g)(KK);
            let gK = null;
            if (gv && UK !== Vp.jb.Drawn) {
              const wK = UK === Vp.jb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: iK
                } = ft(KK);
              if (console.warn(`${AW} playable at ${RK} ms on the first view's ${wK} backstop, ${iK}: it wasn't drawn whole in time`), gK = {
                  backstop: wK,
                  cause: iK
                }, (0, tK._)("wasm_view_backstop", RK, `${wK}:${iK}`), "held_draws" === wK && (ps = function(KK, wK) {
                  const iK = Mr(KK);
                  return (0, tK.V)({
                    rows: iK,
                    atView: !0
                  }), 1 === iK.length && iK[0].value.startsWith("held_n:") ? new Jr(KK, wK) : null
                }((() => KK.takeHeldRows()), RK)), "long" === wK) {
                var IK, LK;
                const wK = null !== (IK = null === (LK = iv) || void 0 === LK ? void 0 : LK.game) && void 0 !== IK ? IK : "";
                ws = new fa.b((() => {
                  const {
                    cause: iK,
                    census: pK
                  } = ft(KK);
                  (0, va.reportFirstViewNoTerrain)(wK, iK, pK, function(KK) {
                    var wK, iK, pK, aK, AK, XK;
                    let VK = "closed";
                    !0 === (null === (wK = pv) || void 0 === wK ? void 0 : wK.resume.isResuming()) ? VK = "held" : (null === (iK = TW) || void 0 === iK ? void 0 : iK.ws.readyState) === WebSocket.OPEN && (VK = "open");
                    const rK = performance.now(),
                      {
                        at: QK,
                        lastMessageAt: WK,
                        bytes: UK,
                        Cr: vK
                      } = yU;
                    return {
                      connection: VK,
                      sinceServerMessageMs: null === WK ? null : rK - WK,
                      chunks: KK.readFirstViewChunks(),
                      worldgen: null !== (pK = null === (aK = EW) || void 0 === aK ? void 0 : aK.state) && void 0 !== pK ? pK : "idle",
                      worldgenWaiting: null === EW ? 0 : EW.waiting,
                      pingSentId: KK.headerWord(rp.mb.PingSent),
                      pingIdAtJoin: vK,
                      pingAnswered: null !== (AK = null === (XK = ov) || void 0 === XK ? void 0 : XK.lastAnsweredPing()) && void 0 !== AK ? AK : null,
                      wsBufferedBytes: null === TW ? null : TW.ws.bufferedAmount,
                      netOutDropped: xU,
                      bytesReceived: UK,
                      sinceJoinMs: null === QK ? null : rK - QK
                    }
                  }(KK), eW), (0, Ew.p)("noTerrain")
                }))
              }
            } else console.info(`${AW} playable at ${RK} ms${gv?"":" (no renderer)"}`);
            as = Kr({
              readCounts: KK => {
                var wK, iK, pK;
                return (null === (wK = TU) || void 0 === wK ? void 0 : wK.conn) === Av && null !== (iK = null === (pK = JW) || void 0 === pK ? void 0 : pK.readFillCounts(KK)) && void 0 !== iK && iK
              },
              readPosition: vt,
              renderDistance: pR
            }, RK), null === (VK = Zv) || void 0 === VK || VK.playable({
              at: RK,
              sinceBoundMs: YK,
              rendererBound: gv,
              shownBy: gK
            }), setTimeout(Jv, 0), (0, ii.e)().catch((KK => {
              console.error(`${AW} item sprites didn't load, so item particles show the missing texture`, KK)
            })), SX.e.warm()
          }(KK), gK && null !== TU && 0 !== (KK.headerWord(rp.mb.LoadSteps) & rp.xb.MeshLanded) && (vs = TU), (0, mX.m)(null !== TU && vs === TU && Ws !== TU), (0, mX.q)(null !== TU), (0, mX.s)(null !== TU && Ws === TU));
          (0, Zp.N)(KK, {
            worldgen: EW,
            mesh: BW
          }),
          function(KK) {
            KK.forEachEvent(jX);
            for (const wK of sX) try {
              (0, rX.d)(wK)
            } catch (LK) {
              if ((0, Qp.h)(LK)) {
                KK.crashOn(Zp.j, LK);
                break
              }
              console.error(`${WX} an input action listener threw`, LK)
            }
            sX.length = 0
          }(KK), aK && (0, Pi.d)();
          return !KK.isStopped
        }(KK, wK, "all" === pK || VK, aK, AK, XK)
      } finally {
        OU = XK, XK || (HU = performance.now(), aj())
      }
    }

    function gt(KK) {
      console.error(`${AW} a frame-start listener threw`, KK)
    }

    function It() {
      var KK, wK, iK, pK;
      null === (KK = VU) || void 0 === KK || KK.drain(IW, LW), null === (wK = vU) || void 0 === wK || wK.drain(IW), null === (iK = sU) || void 0 === iK || iK.drain(performance.now()), Dv(IW), null === (pK = WU) || void 0 === pK || pK.drain()
    }

    function Lt(KK) {
      console.error(`${AW} a before-frame listener threw`, KK)
    }

    function Ht(KK) {
      var wK, iK;
      const pK = JW;
      if (null === pK) return;
      if (Ct()) return void As.shown();
      const aK = As.end(KK, performance.now());
      if (null === aK) return;
      const {
        cause: AK,
        census: XK,
        loadSteps: VK
      } = ft(pK), rK = {
        cause: AK,
        bound: 0 !== (VK & rp.vb.PlayerBound),
        preload: 0 !== (VK & rp.vb.JoinPreload),
        startupLoaded: xt(),
        renderPending: null !== (wK = null === (iK = pK.lastHeader) || void 0 === iK ? void 0 : iK.renderPending) && void 0 !== wK ? wK : 0,
        wait: pK.readFirstViewWait(0, 0),
        canvasEmpty: null !== ev && (0, ea.f)(ev.element, ev.canvas)
      };
      rK.bound && null === rK.wait && console.warn(`${AW} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, va.reportFirstViewUnshown)(Qs, aK, rK, XK, eW), "hidden" !== KK && "pagehide" !== KK || (0, va.flushCrashReports)(vw.d)
    }

    function ht() {
      document.hidden ? (ts = !0, lv.hidden(performance.now()), Ht(bt())) : As.pageShown(performance.now())
    }

    function Nt() {
      Ht(document.hidden ? bt() : "pagehide")
    }

    function bt() {
      return (0, zp.e)(performance.now()) ? "ad" : "hidden"
    }

    function Ct() {
      var KK;
      return !0 === (null === (KK = JW) || void 0 === KK ? void 0 : KK.isStopped) || hs || (0, uV.d)()
    }

    function Dt() {
      var KK, wK, iK;
      return null !== (KK = null !== (wK = null === (iK = iv) || void 0 === iK ? void 0 : iK.game) && void 0 !== wK ? wK : kU) && void 0 !== KK ? KK : ""
    }

    function Jt() {
      Vs || (Vs = !0, Xs.start(performance.now(), document.hidden, FW && null !== JW ? "core_ready" : "boot") && (rs = !0, document.addEventListener("visibilitychange", Ot), window.addEventListener("pagehide", dt), Ys && (rK.m.subscribe("leftPlayPage", (() => {
        Mt("left")
      })), rK.m.subscribe("joinFailed", (() => {
        Xs.done()
      }))), (0, va.warmCrashCounts)()))
    }

    function Mt(KK) {
      var wK, iK;
      if (Ct() || "left" !== KK && Ys && !(0, yp.f)(window.location.pathname)) return void Xs.done();
      const pK = performance.now(),
        aK = Xs.end(KK, pK);
      if (null === aK) return;
      const AK = null !== (wK = null === (iK = (0, vK.d)()) || void 0 === iK ? void 0 : iK.endedAt) && void 0 !== wK ? wK : null,
        XK = (0, vK.f)() ? "showing" : null !== AK && AK >= pK - aK.waitedMs ? "shown" : "none";
      (0, va.reportBootUnshown)(Dt(), aK, {
        matchmaking: (0, Ki.c)(),
        pack: (0, RK.c)(),
        videoAd: XK
      }, eW), "hidden" !== KK && "pagehide" !== KK || (0, va.flushCrashReports)(vw.d)
    }

    function Ot() {
      document.hidden ? Mt("hidden") : Xs.pageShown(performance.now())
    }

    function dt() {
      Mt(document.hidden ? "hidden" : "pagehide")
    }

    function ft(KK) {
      const wK = (0, Kw.j)(),
        iK = (0, Kw.r)(),
        pK = null === wK || null === iK ? null : iK.readDrawCensus(wK.api),
        aK = KK.headerWord(rp.mb.LoadSteps);
      return {
        cause: (0, fa.g)(aK, pK),
        census: pK,
        loadSteps: aK
      }
    }
    const et = {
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

    function ot(KK) {
      return Object.entries(et).filter((wK => {
        let [iK] = wK;
        return 0 !== (KK & rp.xb[iK])
      })).map((KK => {
        let [, wK] = KK;
        return wK
      }))
    }

    function Ft(KK) {
      var wK;
      if (Tv) return void
      function(KK) {
        var wK;
        const iK = !0 === (null === (wK = sv) || void 0 === wK ? void 0 : wK.activated) ? sv.join : null,
          pK = kv.take(KK.headerWord(rp.mb.LoadSteps), {
            activated: iK,
            joining: EU,
            joined: null !== TU
          });
        if (0 === pK) return;
        const aK = performance.now();
        for (const AK of ot(pK))(0, tK.F)(AK, aK)
      }(KK);
      if (null === nv && xt() && (nv = performance.now()), null === TU || 0 === (KK.headerWord(rp.mb.LoadSteps) & rp.vb.PlayerBound) ? Ks = null : Ks ??= performance.now(), null === EU && null === TU) return;
      null === nv || Bv || (Bv = !0, (0, tK._)("wasm_startup_loaded", nv));
      let iK = 0;
      null !== TU ? iK = -1 : !0 === (null === (wK = sv) || void 0 === wK ? void 0 : wK.activated) && (iK = ~rp.xb.TerrainDrawn);
      const pK = KK.headerWord(rp.mb.LoadSteps) & iK & ~Ev;
      if (0 === pK) return;
      Ev |= pK;
      const aK = performance.now();
      0 !== (pK & rp.xb.PlayerChunk) && (Xs.done(), As.playerChunk(aK, document.hidden), Qs = Dt(), (0, va.warmCrashCounts)());
      for (const AK of ot(pK))(0, tK._)(AK, aK)
    }

    function Zt() {
      return gv && xt()
    }

    function xt() {
      return jU && yt()
    }

    function yt() {
      return null === VU || VU.startupDone
    }

    function zt(KK, wK) {
      const iK = TW;
      (null === iK || void 0 === iK ? void 0 : iK.conn) === KK ? St(iK, wK) : xU++
    }

    function St(KK, wK) {
      const {
        ws: iK
      } = KK;
      return iK.readyState === WebSocket.OPEN ? (iK.send(wK), !0) : iK.readyState === WebSocket.CONNECTING && KK.pendingBytes + wK.byteLength <= PW ? (KK.pending.push(wK.slice()), KK.pendingBytes += wK.byteLength, !0) : (xU++, !1)
    }

    function mt() {
      return null !== TU && Zt()
    }

    function Tt() {
      var KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK, PK, uK;
      hs = !0, cs.stop(), Rs.end(), null === (KK = as) || void 0 === KK || KK.stopped(), as = null, (0, rr.endLookDebugTake)(), br = null, fj(), (0, Gi.E)().unlockPointer(), (0, Gi.C)(null), null === (wK = XU) || void 0 === wK || wK(), XU = null, null === (iK = (0, Kw.r)()) || void 0 === iK || iK.followCursorAim(null), (0, Pi.R)(), (0, Kw.g)(), fW.stop(), null === (pK = zv) || void 0 === pK || pK(), zv = null, null === (aK = Sv) || void 0 === aK || aK(), Sv = null, null === (AK = mv) || void 0 === AK || AK(), mv = null, (0, AV.h)(), null === (XK = ov) || void 0 === XK || XK.stop(), ov = null, null === (VK = Fv) || void 0 === VK || VK.stop(), Fv = null, (0, ya.n)(null), null === (rK = GW) || void 0 === rK || rK(), GW = null, null === (QK = EW) || void 0 === QK || QK.stop(), EW = null, null === (WK = BW) || void 0 === WK || WK.stop(), BW = null, null !== (UK = OW) && void 0 !== UK && null !== (vK = UK.textures) && void 0 !== vK && vK.assets && (0, nX.o)(null), null === (sK = OW) || void 0 === sK || sK.stop(), OW = null, dW = null;
      const YK = KU;
      KU = null, YK && (YK.stop(), vR(YK)), null === (jK = vU) || void 0 === jK || jK.dispose(), vU = null, null === (tK = sU) || void 0 === tK || tK.dispose(), sU = null, VU = null, null === (RK = QU) || void 0 === RK || RK(), QU = null, null === (cK = aU) || void 0 === cK || cK(), aU = null, null !== JU && (clearTimeout(JU), JU = null), null === (PK = AU) || void 0 === PK || PK.stop(), AU = null, Bs(), wV.d.release(), bj();
      const qK = WU;
      WU = null;
      try {
        null === qK || void 0 === qK || qK.dispose()
      } catch (gK) {
        console.warn(`${AW} the sky's images didn't release`, gK)
      }(0, TX.g)(null), null === (uK = CW) || void 0 === uK || uK.pagePreviews().endSession(null === (0, Zw.n)())
    }

    function Gt(KK) {
      if (!(0, QK.e)() || null !== Ms) return;
      let wK = null,
        iK = null,
        pK = !1,
        aK = !1;
      const AK = {
        cancel: () => {
          var KK;
          pK = !0, aK || (0, AV.b)().releaseHeld(), null !== wK && (clearTimeout(wK), wK = null), null === (KK = iK) || void 0 === KK || KK(), iK = null, Ms === AK && (Ms = null)
        }
      };
      Ms = AK;
      let XK = performance.now();
      const VK = () => {
          wK = setTimeout(rK, 500)
        },
        rK = () => {
          var rK, WK;
          if (wK = null, pK) return;
          const UK = (vK = function(KK) {
            var wK, iK;
            const pK = JW;
            return {
              on: (0, QK.e)(),
              playPage: Ys,
              sessionLive: FW && null !== pK && !pK.isStopped && !hs && !Ds,
              inGame: null !== TU || null !== EU || null !== sv,
              replay: KK,
              leaveShown: null !== Rv || null !== pv,
              socketOpen: null !== TW && !TW.left,
              leaveUnwalked: oU || OU || MU,
              previewsOpen: null !== CW && !CW.pagePreviews().canDropInstance(),
              previewsStopped: null !== (wK = null === (iK = CW) || void 0 === iK ? void 0 : iK.pagePreviews().isStopped) && void 0 !== wK && wK,
              loaderCan: (0, xw.d)()
            }
          }(KK())).on ? vK.playPage ? vK.sessionLive ? vK.inGame ? {
            reason: "inGame",
            wait: "never"
          } : vK.replay ? {
            reason: "replay",
            wait: "never"
          } : vK.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : vK.loaderCan ? vK.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : vK.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : vK.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : vK.previewsOpen ? {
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
          var vK;
          if (null === UK) return aK = !0, AK.cancel(), void
          function() {
            var KK, wK, iK, pK, aK, AK, XK, VK;
            const rK = JW;
            if (null === rK) return;
            const QK = performance.now();
            let WK = null;
            try {
              WK = (0, Zw.r)()
            } catch {
              WK = null
            }
            const UK = null === WK ? 0 : WK.buffer.byteLength / 1048576;
            rK.retire(), Tt(), null === (KK = Cs) || void 0 === KK || KK(), Cs = null;
            const vK = null === (wK = null === (iK = CW) || void 0 === iK ? void 0 : iK.pagePreviews().dropInstance()) || void 0 === wK || wK;
            null === (pK = bs) || void 0 === pK || null === (aK = pK.__destroy_into_raw) || void 0 === aK || aK.call(pK), bs = null, (0, Kp.F)(null), JW = null, oW = null, IW = null, LW = null, gv = !1, Nv = null, (0, Yi.g)(null), Iv = null, ev = null, tU = null, jU = !1, Ss.forgetInstance(), null === (AK = CW) || void 0 === AK || AK.pageBuiltInAnimationPack().forgetInstance(), null === (XK = Ti.wasmNetReady) || void 0 === XK || XK.call(Ti, (() => 0)), delete window[zV], wU = null;
            const sK = Is;
            Is = null, null !== sK && Ji.b.drop(sK.surface);
            if (Ls = null === sK ? 0 : bi(sK), null === (VK = gs) || void 0 === VK || VK.remove(), gs = null, !vK) return void kj("the previews kept the page's renderer as the core recycled");
            try {
              var jK;
              null === (jK = WK) || void 0 === jK || jK.grow(0)
            } catch (tK) {
              console.warn(`${AW} the old core's memory would not detach its views`, tK)
            }
            if ((0, EV.i)(), !(0, xw.u)()) return void kj("the loader kept the core's instance as it recycled");
            WK = null, FW = !1, yW = xW(), hs = !1, Ds = !0, Os++, fW.resume(), (0, uV.b)(), globalThis.__bloxdCoreRecycles = Os, console.info(`${AW} core recycled: ${UK.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-QK)} ms`)
          }();
          const sK = null !== (rK = null === (WK = CW) || void 0 === WK ? void 0 : WK.pagePreviews()) && void 0 !== rK ? rK : null;
          if ("previews" !== UK.wait || null === sK) return "poll" !== UK.wait || performance.now() - XK >= 15e3 ? (AK.cancel(), void console.info(`${AW} core kept: ${UK.reason}`)) : void VK();
          iK = sK.onIdle((() => {
            iK = null, pK || (XK = performance.now(), VK())
          }))
        };
      (0, QK.d)().then((KK => {
        if (!pK) {
          if (null !== KK) return AK.cancel(), void console.info(`${AW} core kept: ${KK}`);
          XK = performance.now(), VK()
        }
      }))
    }

    function Et() {
      fW.freeSounds()
    }

    function kt() {
      var KK;
      if (null === (KK = Ms) || void 0 === KK || KK.cancel(), !Ds) return;
      Ds = !1;
      const wK = performance.now();
      ys(Ns, (() => {})), yW.then((KK => {
        console.info(`${AW} core rebooted after recycle ${Os}: ${null===KK?"failed":"running"} in ${Math.round(performance.now()-wK)} ms`)
      }))
    }

    function lt(KK, wK) {
      var iK, pK;
      const aK = null !== (iK = null === (pK = KU) || void 0 === pK ? void 0 : pK.details()) && void 0 !== iK ? iK : {},
        AK = KK.site === VW || KK.site === rW || KK.site === va.RENDER_RELOAD_SITE || KK.site === QW ? KK.error instanceof WebAssembly.RuntimeError || KK.error instanceof cp.b : !(0, gp.K)(KK.error) && (0, Zp.I)(KK);
      AK && KK.error instanceof Error && (0, Zw.K)(KK.error);
      const XK = AK || KK.site === Zp.v ? (0, va.readTrap)(KK.error) : null,
        VK = null !== XK && (0, Up.c)(XK.kind, XK.refusedBytes) ? XK.refusedBytes : 0,
        rK = (0, ra.h)(),
        QK = null === wU ? (0, xX.h)(function() {
          try {
            return (0, Zw.r)().buffer.byteLength
          } catch {
            return 0
          }
        }(), VK, rK) : wU.ceilingMayRefuse(VK, rK),
        WK = VK > 0 && !QK && lj() && !(0, uV.d)() ? (0, ra.l)() : void 0;
      var UK;
      if (Tt(), (0, uV.d)()) return us.releaseNow(), console.warn(`${AW} the session stopped at ${KK.site} as the page reloads`, KK.error), void((0, gp.K)(KK.error) || (null === (UK = KK.header) || void 0 === UK ? void 0 : UK.lastError) === Vp.S.CoreBusy || (0, va.reportStoppedCore)(KK, wK, XK, {
        memoryDetails: aK,
        memoryStep: WK
      }));
      (0, va.showCrash)(KK, wK, XK, {
        memoryDetails: aK,
        memoryStep: WK
      })
    }

    function nt(KK) {
      var wK, iK;
      let {
        text: pK,
        reload: aK,
        stillBlocked: AK
      } = KK;
      if (Hs) return;
      Hs = !0;
      const XK = Bt(pK, !1);
      (0, va.reportNoGraphicsScreen)(XK, "final"), Xs.done(), (0, Pa.hb)(), null === (wK = Rv) || void 0 === wK || wK.abort(), Rv = null, wV.d.release();
      const VK = Ys ? null !== (iK = pK.cancel) && void 0 !== iK ? iK : "general:back" : null;
      !async function(KK, wK, iK) {
        let pK = KK;
        for (; await dw(pK) && wK;) {
          if (null === iK || Di(!1) || Di(!0)) return void(0, vw.j)();
          pK = Bt(iK, !0)
        }
        Ys && (0, vw.f)("/")
      }({
        ...XK,
        cancel: VK
      }, aK, null === AK ? null : {
        ...AK,
        cancel: VK
      })
    }

    function Bt(KK, wK) {
      if ("graphicsLost" !== KK.noGraphics || !(0, gp.Ib)((0, gp.Wb)())) return KK;
      return {
        ...(wK ? hw.q : hw.y)("noContext", (0, IV.e)()),
        cancel: KK.cancel
      }
    }

    function KR(KK, wK) {
      const iK = performance.now();
      return !(iK - FU[KK] < uW) && (FU[KK] = iK, console.warn(`${AW} ${wK}`), !0)
    }

    function wR(KK) {
      const {
        input: wK,
        net: iK,
        worker: pK
      } = KK.rings, aK = KK.optionsDropped, AK = wK.dropped + aK + iK.dropped + pK.dropped + xU;
      AK !== ZU && KR("dropped", `${AK} records dropped so far (input ${wK.dropped}, options ${aK}, net ${iK.dropped}, worker ${pK.dropped}, net-out ${xU})`) && (ZU = AK)
    }

    function iR() {
      var KK, wK;
      const iK = (0, ca.h)();
      if (null === iK) return null;
      const pK = (0, aV.i)((0, Oa.l)(iK), (0, AV.b)().distanceCeiling());
      return {
        ...pK,
        horizontal: Math.min(pK.horizontal, null !== (KK = null === (wK = KU) || void 0 === wK ? void 0 : wK.shedDistanceInUse()) && void 0 !== KK ? KK : 1 / 0)
      }
    }

    function pR() {
      var KK;
      return !1 === (null === (KK = JW) || void 0 === KK ? void 0 : KK.isStopped) ? JW.addDistanceInUse() : null
    }

    function aR(KK) {
      var wK;
      return (null === (wK = Is) || void 0 === wK ? void 0 : wK.surface) === KK
    }

    function AR() {
      (0, gi.l)() && wv()
    }
    const XR = new WeakSet;

    function VR(KK) {
      try {
        var wK, iK;
        const pK = (0, Ei.f)(),
          {
            bufferWidth: aK,
            bufferHeight: AK
          } = (0, Ei.h)(pK);
        return {
          backend: Bi.b[KK],
          device: (0, ga.e)(),
          reach: null === TU ? null : null !== (wK = null === (iK = tU) || void 0 === iK ? void 0 : iK.reachInJoinedGame()) && void 0 !== wK ? wK : null,
          pixelN: pK.n,
          pixels: aK * AK,
          samples: fv
        }
      } catch (pK) {
        return console.warn("Failed to read what the page draws for its GPU memory", pK), null
      }
    }

    function rR(KK) {
      var wK, iK;
      return {
        samples: gv ? fv : null,
        sunShadows: KK,
        renderDistance: null !== (wK = null === (iK = iR()) || void 0 === iK ? void 0 : iK.horizontal) && void 0 !== wK ? wK : null
      }
    }

    function QR(KK) {
      kU = KK, (0, Pa.Y)()
    }

    function WR() {
      var KK, wK, iK;
      const pK = iR();
      return {
        ...null === (KK = KU) || void 0 === KK ? void 0 : KK.pageKillSnapshot(),
        renderDistance: null !== (wK = null === pK || void 0 === pK ? void 0 : pK.horizontal) && void 0 !== wK ? wK : null,
        renderDistanceVertical: null !== (iK = null === pK || void 0 === pK ? void 0 : pK.vertical) && void 0 !== iK ? iK : null,
        chunkCap: iU,
        budgetBasis: pU,
        renderBackend: (0, uV.E)(),
        adPreload: lU,
        ...(0, AV.b)().snapshot(),
        ...Os > 0 && {
          coreRecycles: Os
        },
        ...(0, lK.j)(),
        ...(0, SV.f)(),
        ...(0, ua.d)(kU)
      }
    }

    function UR() {
      var KK, wK, iK, pK;
      if (null === KU) return Ds ? function() {
        const KK = new Xr.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => Ls,
            jsHeapBytes: Xr.j,
            jsHeapFloorBytes: (0, Xr.i)((0, Ia.b)())
          }),
          wK = (0, Zw.J)() ? (0, Zw.r)().buffer.byteLength : 0;
        return KK.read(wK), {
          wasmMainMiB: Math.round(wK / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: Os,
          ...KK.snapshot(),
          renderBackend: (0, uV.E)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const aK = null !== (KK = null === (wK = ev) || void 0 === wK ? void 0 : wK.canvas) && void 0 !== KK ? KK : null;
      return {
        ...KU.pageKillSnapshot(),
        renderBackend: (0, uV.E)(),
        canvasW: null !== (iK = null === aK || void 0 === aK ? void 0 : aK.width) && void 0 !== iK ? iK : null,
        canvasH: null !== (pK = null === aK || void 0 === aK ? void 0 : aK.height) && void 0 !== pK ? pK : null,
        canvasMP: null === aK ? null : Math.round(aK.width * aK.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === aK ? null : fv,
        ...Os > 0 && {
          coreRecycles: Os
        }
      }
    }

    function vR(KK) {
      var wK;
      console.info(`${AW} wasm memory at the session's end`, KK.details());
      const iK = navigator.deviceMemory;
      (0, PK.logClientMeasurement)("wasm_memory_end", function(KK, wK) {
        const {
          wasmMainMiB: iK,
          wasmWorkersMiB: pK,
          peakStoredChunks: aK,
          footprintMiB: AK,
          footprintBudgetMiB: XK,
          gpuMiB: VK,
          storedChunks: rK
        } = KK, QK = {
          wasmMainMiB: iK,
          wasmWorkersMiB: pK,
          peakStoredChunks: aK,
          footprintMiB: AK,
          footprintBudgetMiB: XK,
          gpuMiB: VK,
          storedChunks: rK,
          ...(0, Pa.P)(),
          playedS: (0, Pa.u)(),
          musicOff: 0 === wK ? 1 : 0
        };
        return Object.fromEntries(Object.entries(QK).filter((KK => "number" === typeof KK[1])))
      }(KK.pageKillSnapshot(), sw.e.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (wK = (0, uV.E)()) && void 0 !== wK ? wK : "none",
        os: (0, Ya.getOperatingSystem)(),
        deviceMemory: String(null !== iK && void 0 !== iK ? iK : "unreported")
      })
    }

    function sR() {
      null !== KU && (KU.refreshStats(), vR(KU))
    }

    function jR(KK, wK) {
      if (!KK.isStopped) try {
        wK()
      } catch (iK) {
        KK.crash(Zp.x, iK)
      }
    }

    function tR() {
      return kW ??= iK.e(99).then((() => iK(56163))).catch((KK => {
        throw kW = null, KK
      })), kW
    }
    async function RR() {
      const {
        createWorldgenWorker: KK,
        worldgenWorkerReady: wK
      } = await tR();
      return await wK(), KK
    }

    function cR(KK) {
      var wK;
      null === (wK = kW) || void 0 === wK || wK.then(KK, (() => {}))
    }
    const PR = {
        joined: () => TU,
        halted: () => hs
      },
      uR = {
        count: 0
      };

    function YR() {
      return performance.now() - Math.max(HU, hU) >= YW
    }

    function qR(KK) {
      const wK = document.hidden || DU ? "all" : "budget";
      DU = !0;
      const iK = qt(KK, !1, wK, !0, "starved");
      var pK;
      iK && (wR(KK), null === (pK = KU) || void 0 === pK || pK.afterFrame());
      return iK
    }

    function gR(KK) {
      KK.isStopped || 0 === KK.rings.net.cursor || YR() && !qR(KK) || KK.rings.net.cursor > 0 && performance.now() - hU >= YW / 2 && function(KK) {
        JU ??= setTimeout((() => {
          JU = null, gR(KK)
        }), YW)
      }(KK)
    }

    function IR(KK, wK) {
      return async function(KK, wK, iK) {
        let {
          stop: pK,
          stillWanted: aK,
          beforeReload: AK
        } = iK;
        const XK = await (0, uX.k)(KK, {
          stillWanted: aK,
          beforeReload: async () => {
            pK(), await Promise.all([(0, va.flushCrashReports)(vw.d), null === AK || void 0 === AK ? void 0 : AK()])
          },
          reload: vw.j
        });
        return XK || wK(), XK
      }(KK, wK, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Tt
      })
    }
    let LR = !1;

    function HR() {
      return LR = !0, async function(KK, wK, pK) {
        const {
          gamePackSource: aK
        } = await iK.e(161).then((() => iK(44878)));
        await rt.packStep(KK, ((iK, AK) => iK.packForGame(KK, aK(wK), AK, pK)), pK)
      }(...arguments)
    }

    function hR(KK) {
      ! function(KK, wK) {
        KK((KK => {
          null === KK || void 0 === KK || KK.subscribe((KK => {
            let {
              pack: iK,
              gameSource: pK
            } = KK;
            wK(null === pK || null === iK ? null : {
              pack: iK,
              source: "" === pK ? null : pK
            })
          }))
        }))
      }(At, KK)
    }
    let NR = !1,
      bR = null,
      CR = !1,
      DR = !1;

    function JR() {
      var KK;
      NR || (NR = !0, bw = (KK, wK) => (0, Pw.z)(uw.g.get().getCurrentLanguageCode(), KK, wK), xs("play", Ww), (0, sK.t)(new mR), VK.gameBridge.attach(nK.c), oR().catch((() => {})), (0, Kw.t)((KK => {
        gw(KK.setTextHost)
      })), KK = dR, cv.add(KK), function(KK) {
        for (const wK of PU) KK(wK);
        uU.add(KK)
      }((KK => {
        OR(MR[KK])
      })))
    }
    const MR = {
      booted: AK.m.INITIALISE_NOA,
      texturesIn: AK.m.REGISTRATION,
      modelsIn: AK.m.SETUP_LIFEFORMS
    };

    function OR(KK) {
      rK.m.OU("matchmakeAndPlayStepCompleted", {
        step: KK,
        totalSubSteps: 1
      })
    }

    function dR(KK) {
      if (!CR) return;
      const {
        gameNameWithVariation: wK,
        lobbyName: iK
      } = (0, sK.b)();
      if (KK.code === pK.e.serverUpdating.code && !(0, sK.m)()) return (new mR).leaveLive(), void eR(wK, iK);
      TK.e.leftGame(wK, KK.code), rK.m.OU("unwantedLeftGame", {
        reason: fR(KK),
        requiresRefresh: KK.requiresRefresh,
        canReconnect: null !== KK.reconnect,
        automaticallyReconnect: KK.reconnecting,
        canPlayAgain: KK.canPlayAgain,
        gameNameWithVariation: wK,
        lobbyName: iK,
        leaveCode: KK.code
      }), (new mR).leaveLive()
    }

    function fR(KK) {
      return null !== KK.reasonKey ? {
        translationKey: KK.reasonKey
      } : "gameOrPluginKick" === KK.name ? (0, fw.c)(KK.reason) : `You have disconnected from the server.\n${KK.reason}`
    }

    function eR(KK, wK) {
      var pK;
      pK = (0, WK.E)(KK, wK), Promise.resolve().then((() => iK(2029))).then((KK => {
        let {
          navigatePreserveSearch: wK
        } = KK;
        wK(pK)
      })).catch((KK => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", KK), (0, vw.f)(pK)
      }))
    }

    function oR() {
      return bR ??= Promise.all([iK.e(102), iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(122), iK.e(347), iK.e(348), iK.e(312), iK.e(111), iK.e(335), iK.e(124), iK.e(307), iK.e(126), iK.e(65)]).then((() => iK(44820))).then((KK => {
        try {
          KK.attachPlayGameSources()
        } catch (wK) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", wK),
            function(KK) {
              yW.then((wK => {
                null === wK || wK.isStopped || hs ? console.warn(`${AW} the play sources threw as they attached, after the client stopped`, KK) : lt({
                  site: QW,
                  error: KK,
                  header: null
                }, eW)
              }))
            }(wK), wK
        }
      }), (KK => {
        throw bR = null, new Kw.d(KK)
      })), bR
    }

    function FR() {
      const KK = (0, ww.c)().catch((KK => {
        throw new Kw.d(KK)
      }));
      return Promise.all([oR(), KK]).then((() => {}))
    }
    async function ZR(KK, wK) {
      JR(), LR = !0, CR = !0;
      let iK = {
          place: KK.place,
          matchedAt: KK.matchedAt
        },
        XK = KK.place.gameNameWithVariation;
      const VK = (0, vK.f)();
      let rK = null;
      const QK = await Ts({
        matchmake: async () => {
          let wK = iK;
          if (iK = null, null === wK) {
            const iK = await KK.rematch();
            if (iK.isError()) throw rK = iK.asError().forward(), new Error(iK.asError().message);
            wK = {
              place: iK.getValue(),
              matchedAt: performance.now()
            }
          }
          XK = wK.place.gameNameWithVariation, await (0, RK.g)();
          return {
            target: await (0, aw.f)(KK.userContext, wK.place, Xt(), VK),
            matchedAt: wK.matchedAt,
            freshMs: aw.b
          }
        },
        pageReady: FR,
        onFailure: (KK, wK) => {
          null === rK && function(KK, wK) {
            Xs.done(), (0, va.reportPageJoinFailure)(KK, eW, wK)
          }(KK, {
            sinceJoinStartMs: wK,
            game: XK
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => KK.userContext.invalidateTrafficCode(),
        signal: wK
      });
      switch (QK.kind) {
        case "joined":
          if (VK) {
            setTimeout((() => {
              ZK.ready()
            }), 0);
            const {
              game: KK
            } = QK;
            (0, vK.u)((() => {
              KK.endJoinAd() && ((0, tK.B)(), ZK.adEnded())
            }))
          }
          return DR || (DR = !0, SK.f.setItem(yK.rc, SK.f.getItem(yK.rc) + 1), (0, zK.is99NightsCrazyGamesBundle)() && SK.f.setItem(yK.qc, SK.f.getItem(yK.qc) + 1)), CR ? (OR(AK.m.CONNECT_TO_GAME_SERVER), OR(AK.m.SHADER_PACK), function() {
            var KK, wK;
            return null !== (KK = null === (wK = tU) || void 0 === wK ? void 0 : wK.runsInJoinedGame()) && void 0 !== KK && KK
          }() && (0, xK.reportShaderPackSession)(KK.userContext, XK).catch((KK => {
            console.error("Failed to report the shader pack session", KK)
          })), function() {
            const KK = function() {
              var KK, wK;
              return null !== (KK = null === (wK = tU) || void 0 === wK ? void 0 : wK.couldntRunInJoinedGame()) && void 0 !== KK ? KK : null
            }();
            null !== KK && (0, xK.reportShaderPackCouldntRun)(KK)
          }(), aK.c.value(void 0)) : SR("The server ended the game as it joined");
        case "failed":
          if (!QK.reloading) {
            if (null !== rK) return rK;
            if ((QK.error instanceof iw.r || QK.error instanceof iw.e) && QK.error.code === pK.e.serverUpdating.code) {
              if (wK.aborted) return SR("Left the game while it loaded");
              const {
                gameNameWithVariation: KK,
                lobbyName: iK
              } = (0, sK.b)();
              return eR(KK, iK), SR("The server is updating")
            }
            return QK.error instanceof Uw.d ? aK.c.errorWithCode(QK.error.messageKey, AK.m.SHADER_PACK, {
              severity: "medium"
            }) : aK.c.errorWithCode(function(KK) {
              if (KK instanceof iw.E || KK instanceof kK.c) return KK.message;
              if (xR(KK)) return (0, BK.j)(KK.code, KK.serverText);
              return BK.e
            }(QK.error), AK.m.CONNECT_TO_GAME_SERVER, {
              error: yR(QK.error) ? QK.error : void 0,
              severity: zR(QK.error),
              gameServerUnreachable: (0, pw.d)(QK.error),
              joinFailure: (0, pw.j)(QK.error),
              rematch: (0, GK.b)(QK.error),
              gameRefused: (0, EK.d)(QK.error)
            })
          }
          return SR("Reloading into the new build");
        case "stopped":
          return SR("The game client stopped, and shows why");
        case "VK":
          return SR("Left the game while it loaded")
      }
    }

    function xR(KK) {
      return KK instanceof iw.r || KK instanceof iw.e && "attach" !== KK.stage
    }

    function yR(KK) {
      return !(KK instanceof iw.E) && !xR(KK) && void 0 === (0, pw.d)(KK)
    }

    function zR(KK) {
      return xR(KK) ? KK instanceof iw.e && (0, BK.i)(KK.code).requiresRefresh ? "medium" : "low" : yR(KK) || KK instanceof iw.E ? "medium" : "low"
    }

    function SR(KK) {
      return aK.c.errorWithCode(KK, AK.m.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        VK: !0
      })
    }
    class mR {
      leave(KK) {
        if ((0, lK.d)()) {
          var wK, iK;
          if ((0, XK.b)()) return;
          (0, jK.c)(!0 === (null === (wK = (0, lK.p)()) || void 0 === wK || null === (iK = wK.currentViewer) || void 0 === iK ? void 0 : iK.unsavedChanges), KK)
        } else this.leaveLive()
      }
      leaveLive() {
        var KK;
        LR && (null === (KK = Xt()) || void 0 === KK || KK.endGamePack());
        if (!CR) return;
        CR = !1, (0, mK.f)();
        try {
          var wK;
          null === (wK = (0, Kw.r)()) || void 0 === wK || wK.clearWasmCameraScreen()
        } catch (pK) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", pK)
        }
        const {
          gameNameWithVariation: iK
        } = (0, sK.b)();
        try {
          Wj((0, QK.e)())
        } finally {
          (0, sK.x)({
            websocketUrl: null
          }), rK.m.OU("leaveGame", {
            gameNameWithVariation: iK
          }), (0, UK._)(), Gt(lK.d)
        }
      }
      isReplay() {
        return (0, lK.d)()
      }
    }
  },
  44688: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => pK,
      k: () => VK,
      l: () => XK
    });
    const pK = 12e4,
      aK = 3e4,
      AK = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: KK => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", KK), () => {
          document.removeEventListener("visibilitychange", KK)
        })
      };

    function XK(KK) {
      return `it sent no start within ${Math.round(KK)} ms`
    }
    class VK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AK;
        this.timeoutMs = KK, this.onTimeout = wK, this.now = iK, this.visibility = pK, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = pK.listen((() => {
          this.onVisibility()
        })), pK.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const KK = this.step;
        return null === KK ? 0 : Math.min(this.now() - KK.at, KK.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const KK = this.timeoutMs - this.counted;
        if (KK <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const wK = Math.min(KK, 5e3);
        this.step = {
          at: this.now(),
          ms: wK
        }, this.arm(wK, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(KK, wK) {
        this.timer = setTimeout((() => {
          this.timer = null, wK()
        }), KK)
      }
    }
  },
  39586: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(866);

    function aK(KK) {
      return [Math.max(pK.k.maxChunkHorizAddDistance, KK[0]), Math.max(pK.k.maxChunkVertAddDistance, KK[1])]
    }
  },
  10422: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      f: () => aK,
      g: () => AK,
      j: () => XK,
      m: () => VK
    });
    const pK = "cf-";

    function aK(KK) {
      return `${pK}${KK}`
    }

    function AK(KK) {
      return KK.slice(pK.length)
    }

    function XK(KK) {
      return KK.startsWith(aK("game-server-"))
    }

    function VK(KK) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(KK)
    }
    const rK = "ipv6_unsupported"
  },
  44601: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK
    });
    const pK = {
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
for (const KK in modules) Object.freeze(modules[KK]);