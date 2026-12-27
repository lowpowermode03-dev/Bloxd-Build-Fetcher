export const id = 90;
export const ids = [89, 90];
export const modules = {
  43238: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      g: () => pZ,
      j: () => CZ,
      n: () => gZ,
      q: () => NZ,
      u: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(944);
    const GZ = {
      frame: ZZ => {
        const fZ = requestAnimationFrame((() => {
          ZZ()
        }));
        return () => {
          cancelAnimationFrame(fZ)
        }
      },
      afterFrame: ZZ => {
        const fZ = setTimeout(ZZ, 0);
        return () => {
          clearTimeout(fZ)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class pZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ.i,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ZZ, this.page = fZ, this.onHiddenMount = QZ, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ZZ(), () => {}) : (fZ ? this.waiting.unshift(ZZ) : this.waiting.push(ZZ), this.schedule(), () => {
          const fZ = this.waiting.indexOf(ZZ);
          fZ >= 0 && (this.waiting.splice(fZ, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ZZ) {
        this.finishing = !0, this.allMounted.length = 0;
        const fZ = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ZZ() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(fZ))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? fZ() : this.page.afterFrame(fZ)
      }
      whenAllMounted(ZZ) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ZZ(), () => {}) : (this.allMounted.push(ZZ), () => {
          const fZ = this.allMounted.indexOf(ZZ);
          fZ >= 0 && this.allMounted.splice(fZ, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const fZ = performance.now();
        for (; this.waiting.length > 0 && ZZ() && (this.mountNext(), !(performance.now() - fZ >= 30)););
      }
      mountWhile(ZZ) {
        for (; this.waiting.length > 0 && ZZ();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ZZ => {
          this.cancelIdle = null, this.mountForTask((() => ZZ.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ZZ = this.waiting.shift(),
          fZ = !this.shown,
          QZ = performance.now();
        try {
          ZZ()
        } finally {
          fZ && this.onHiddenMount(performance.now() - QZ), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ZZ of this.allMounted.splice(0)) ZZ()
        }
      }
      stop() {
        var ZZ, fZ, QZ;
        null === (ZZ = this.cancelIdle) || void 0 === ZZ || ZZ.call(this), this.cancelIdle = null, null === (fZ = this.cancelFrame) || void 0 === fZ || fZ.call(this), this.cancelFrame = null, null === (QZ = this.cancelAfterFrame) || void 0 === QZ || QZ.call(this), this.cancelAfterFrame = null
      }
    }
    let yZ = null;

    function rZ(ZZ) {
      return yZ = ZZ, () => {
        yZ === ZZ && (yZ = null)
      }
    }

    function NZ() {
      var ZZ;
      null === (ZZ = yZ) || void 0 === ZZ || ZZ.hurry()
    }

    function gZ(ZZ) {
      null !== yZ ? yZ.finish(ZZ) : ZZ()
    }
    const IZ = (0, aZ.createContext)(null);

    function CZ(ZZ) {
      let {
        children: fZ,
        first: QZ = !1
      } = ZZ;
      const sZ = (0, aZ.useContext)(IZ),
        [GZ, pZ] = (0, aZ.useState)(null === sZ);
      return (0, aZ.useEffect)((() => {
        if (!GZ && null !== sZ) return sZ.request((() => {
          pZ(!0)
        }), QZ)
      }), [QZ, GZ, sZ]), GZ ? (0, aZ.createElement)(aZ.Fragment, null, fZ) : null
    }
  },
  39699: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      e: () => CZ,
      h: () => gZ,
      j: () => vZ
    });
    var aZ = QZ(74),
      sZ = QZ(6058),
      GZ = QZ(20),
      pZ = QZ(2637),
      yZ = QZ(1743),
      rZ = QZ(1768),
      NZ = QZ(1900);

    function gZ() {
      const [ZZ, fZ] = (0, aZ.useState)(yZ.w);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          fZ((0, yZ.w)())
        };
        return ZZ(), (0, rZ.f)(ZZ)
      }), []), ZZ
    }

    function IZ() {
      return null === (0, yZ.w)() && GZ.e.get("clientEscMenuOptions").showChat
    }

    function CZ() {
      return (0, GZ.p)(["clientEscMenuOptions"]), gZ(), IZ()
    }

    function KZ(ZZ) {
      pZ.gameBridge.send("setServerCookie", {
        key: sZ.c,
        value: String(ZZ)
      })
    }

    function vZ() {
      const ZZ = !CZ();
      (0, aZ.useEffect)((() => {
        KZ(ZZ)
      }), [ZZ]), (0, NZ.i)("gameConnectionResumed", (() => {
        KZ(ZZ)
      }))
    }
  },
  8073: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ
    });
    var aZ = QZ(20),
      sZ = QZ(23),
      GZ = QZ(1608),
      pZ = QZ(2275);
    const yZ = 3e4,
      rZ = 1e3;

    function NZ() {
      return "visible" === document.visibilityState && "inGame" === aZ.e.get("gameState") && (0, GZ.v)()
    }

    function gZ(ZZ, fZ) {
      (0, pZ.m)() || function(ZZ, fZ, QZ) {
        let aZ = 0;
        const sZ = setInterval((() => {
          fZ() && (aZ += rZ, aZ >= ZZ && (clearInterval(sZ), QZ()))
        }), rZ)
      }(yZ, NZ, (() => {
        fZ().then((() => {
          ZZ(`saved for the player after ${yZ/1e3} s of play`), (0, pZ.x)(), sZ.l.jI("chat", {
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
  13473: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return 0 === ZZ.length ? 0 : ZZ[Math.min(ZZ.length - 1, Math.floor(fZ * ZZ.length))]
    }

    function sZ(ZZ) {
      return ZZ.toFixed(1)
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => aZ
    })
  },
  42626: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      LOOK_DEBUG_HEADER: () => IZ,
      endLookDebugTake: () => hZ,
      saveLookCapture: () => oZ,
      startLookDebug: () => zZ
    });
    var aZ = QZ(8385),
      sZ = QZ(2275),
      GZ = QZ(2586);
    const pZ = new Map(Object.entries(aZ.F).map((ZZ => {
      let [fZ, QZ] = ZZ;
      return [QZ, fZ]
    })));

    function yZ(ZZ) {
      return (0, GZ.u)(ZZ).toFixed(1)
    }

    function rZ(ZZ, fZ) {
      return `camera set by ${pZ.get(ZZ[fZ+1])}: heading ${`${yZ(ZZ[fZ+2])} -> ${yZ(ZZ[fZ+4])}`} deg, pitch ${`${yZ(ZZ[fZ+3])} -> ${yZ(ZZ[fZ+5])}`} deg, at ${ZZ[fZ].toFixed(1)} ms`
    }
    var NZ = QZ(42628),
      gZ = QZ(1241);
    const IZ = 2;

    function CZ(ZZ) {
      return Number.isFinite(ZZ) ? String(Math.round(10 * ZZ) / 10) : String(ZZ)
    }

    function KZ(ZZ) {
      return Number.isFinite(ZZ) ? ZZ.toFixed(1) : String(ZZ)
    }
    class vZ {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.YV = 0, this.pastLimit = 0, this.lockSkips = 0, this.vv = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.YV > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.YV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class uZ {
      constructor() {
        var ZZ = this;
        this.topicOn = (0, sZ.l)("look"), this.remote = (0, sZ.m)(), this.tally = new vZ, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(fZ) {
          let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (NZ.j.step(fZ, QZ), !ZZ.topicOn) return;
          const aZ = fZ[QZ],
            sZ = fZ[QZ + 1],
            GZ = fZ[QZ + 2],
            pZ = fZ[QZ + 3],
            yZ = fZ[QZ + 4],
            rZ = fZ[QZ + 5],
            gZ = fZ[QZ + 6],
            IZ = fZ[QZ + 7],
            vZ = fZ[QZ + 8],
            uZ = fZ[QZ + 9],
            qZ = ZZ.tally;
          switch (qZ.frames++, qZ.menuFrames += fZ[QZ + 10], qZ.frozenFrames += fZ[QZ + 11], qZ.locklessFrames += fZ[QZ + 12], qZ.unpointedDrops += fZ[QZ + 13], qZ.menuDrops += fZ[QZ + 14], qZ.frozenDrops += fZ[QZ + 15], gZ) {
            case NZ.i.idle:
              return void qZ.idle++;
            case NZ.i.vv:
              return void qZ.vv++;
            case NZ.i.mV:
              return qZ.lockSkips++, void(0 === GZ && 0 === pZ || ZZ.outlier(`lock skip dropped raw (${CZ(GZ)}, ${CZ(pZ)}) at ${KZ(aZ)} ms`))
          }
          qZ.looked++, Number.isFinite(sZ) && (qZ.dtMin = Math.min(qZ.dtMin, sZ), qZ.dtMax = Math.max(qZ.dtMax, sZ), qZ.dtSum += sZ, sZ > 0 && (qZ.peakRate = Math.max(qZ.peakRate, Math.hypot(yZ, rZ) / sZ))), qZ.raw[0] += GZ, qZ.raw[1] += pZ, 0 === GZ && 0 === pZ || qZ.rawFrames++, qZ.turned[0] += yZ, qZ.turned[1] += rZ;
          const zZ = Math.abs(GZ) > uZ || Math.abs(pZ) > uZ,
            hZ = `raw (${CZ(GZ)}, ${CZ(pZ)}) over ${KZ(sZ)} ms, limit ${CZ(uZ)}, filter v (${IZ.toFixed(3)}, ${vZ.toFixed(3)}) px/ms, at ${KZ(aZ)} ms`;
          gZ === NZ.i.YV ? (qZ.YV++, ZZ.outlier(`spike put right: ${hZ} -> turned (${CZ(yZ)}, ${CZ(rZ)})`)) : zZ ? (qZ.pastLimit++, ZZ.outlier(`kept past limit: ${hZ}`)) : sZ > 50 && (qZ.longFrames++, ZZ.remote || ZZ.outlier(`long frame: ${hZ}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ZZ => {
          this.pointerType = ZZ.pointerType, this.pointerMoved = "pointermove" === ZZ.type
        }, this.onMouseMove = ZZ => {
          var fZ;
          const QZ = null !== document.pointerLockElement;
          if (NZ.j.mouseMove(ZZ, QZ), !this.topicOn) return;
          const aZ = this.tally,
            {
              movementX: sZ,
              movementY: GZ
            } = ZZ;
          aZ.events++, aZ.pointers.set(this.pointerType, (null !== (fZ = aZ.pointers.get(this.pointerType)) && void 0 !== fZ ? fZ : 0) + 1);
          const pZ = Math.max(Math.abs(sZ), Math.abs(GZ));
          aZ.eventMax = Math.max(aZ.eventMax, pZ), pZ > 0 && ("touch" !== this.pointerType || this.pointerMoved) && aZ.pointerMoves++, pZ >= 200 && (aZ.bigEvents++, this.eventOutlier(`big mousemove (${sZ}, ${GZ}) at ${KZ(ZZ.timeStamp)} ms, lock ${QZ?"held":"free"}`))
        }, this.onLockChange = () => {
          const ZZ = document.pointerLockElement;
          ZZ ? NZ.j.lockGained() : NZ.j.change(NZ.c.lockLost), this.topicOn && (0, sZ.i)("look", `pointer lock ${ZZ?`gained (${ZZ.tagName.toLowerCase()})`:"lost"} at ${KZ(performance.now())} ms`)
        }, this.onLockError = () => {
          NZ.j.change(NZ.c.lockError), this.topicOn && (0, sZ.i)("look", `pointer lock request failed at ${KZ(performance.now())} ms`)
        }, this.onVisibility = () => {
          NZ.j.change("hidden" === document.visibilityState ? NZ.c.hidden : NZ.c.visible), this.topicOn && (0, sZ.i)("look", `page ${document.visibilityState} at ${KZ(performance.now())} ms`)
        }, this.onFocus = () => {
          NZ.j.change(NZ.c.focus)
        }, this.onBlur = () => {
          NZ.j.change(NZ.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ZZ = this.tally;
          if (this.tally = new vZ, !ZZ.moved()) return;
          if (this.remote && !ZZ.hasEvent()) {
            const fZ = performance.now();
            if (!ZZ.unlooked() || fZ - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = fZ
          }
          const fZ = ZZ.looked > 0 ? ZZ.dtSum / ZZ.looked : NaN,
            QZ = [`${ZZ.frames} frames (${ZZ.looked} looked, ${ZZ.idle} idle${"wasm"===NZ.j.client?`, ${ZZ.vv} carried`:""})`, `dt avg ${KZ(fZ)} min ${KZ(ZZ.dtMin)} max ${KZ(ZZ.dtMax)}, ${ZZ.longFrames} long`, `${ZZ.events} mousemoves (max ${CZ(ZZ.eventMax)} px, ${ZZ.bigEvents} big)`, `raw (${CZ(ZZ.raw[0])}, ${CZ(ZZ.raw[1])}) turned (${CZ(ZZ.turned[0])}, ${CZ(ZZ.turned[1])})`, `peak ${ZZ.peakRate.toFixed(2)} px/ms`, `put right ${ZZ.YV}, past limit ${ZZ.pastLimit}, lock skips ${ZZ.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ZZ.dropped > 0 && QZ.push(`${ZZ.dropped} doubled spike copies dropped`), ZZ.cameraSets > 0 && QZ.push(`${ZZ.cameraSets} camera sets`), ZZ.cameraSetsLost > 0 && QZ.push(`${ZZ.cameraSetsLost} camera set records lost`), ZZ.lost > 0 && QZ.push(`${ZZ.lost} records lost`), ZZ.suppressed > 0 && QZ.push(`${ZZ.suppressed} outlier lines not shown`), (0, sZ.i)("look", `1s: ${QZ.join("; ")}`);
          const aZ = [];
          ZZ.events > 0 && aZ.push(`moves by pointer: ${Array.from(ZZ.pointers,(ZZ=>{let[fZ,QZ]=ZZ;return`${fZ} ${QZ}`})).join(", ")}`), "wasm" === NZ.j.client && aZ.push(`menu ${ZZ.menuFrames}, frozen ${ZZ.frozenFrames}, lockless ${ZZ.locklessFrames} frames`, `moves dropped: unpointed ${ZZ.unpointedDrops}, menu ${ZZ.menuDrops}, frozen ${ZZ.frozenDrops}`), aZ.length > 0 && (!this.remote || ZZ.inputWorthLogging()) && (0, sZ.i)("look", `1s input: ${aZ.join("; ")}`)
        }
      }
      start(ZZ, fZ) {
        if (NZ.j.start(ZZ, null !== document.pointerLockElement), this.takes = fZ, this.topicOn) {
          const {
            screen: fZ
          } = window;
          (0, sZ.i)("look", `start: ${ZZ} client, dpr ${window.devicePixelRatio}, screen ${fZ.width}x${fZ.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, gZ.c)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ZZ of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ZZ, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, sZ.g)("look", (() => NZ.j.dumpText()))
        }
      }
      outlier(ZZ) {
        const fZ = this.tally;
        fZ.outliers >= 20 ? fZ.suppressed++ : (fZ.outliers++, (0, sZ.i)("look", ZZ))
      }
      eventOutlier(ZZ) {
        const fZ = this.tally;
        fZ.eventLines >= 10 ? fZ.suppressed++ : (fZ.eventLines++, (0, sZ.i)("look", ZZ))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ZZ = this.takes.look();
        if (ZZ.length >= IZ) {
          this.counted(NZ.c.stepsLost, ZZ[0]), this.counted(NZ.c.droppedCopies, ZZ[1]);
          for (let fZ = IZ; fZ + NZ.f <= ZZ.length; fZ += NZ.f) this.record(ZZ, fZ)
        }
        const fZ = this.takes.cameraSets();
        if (fZ.length >= aZ.q) {
          this.counted(NZ.c.cameraSetsLost, fZ[0]);
          for (let ZZ = aZ.q; ZZ + aZ.t <= fZ.length; ZZ += aZ.t) NZ.j.cameraSet(fZ, ZZ), this.topicOn && (this.tally.cameraSets++, this.outlier(rZ(fZ, ZZ)))
        }
      }
      counted(ZZ, fZ) {
        if (0 === fZ) return;
        if (NZ.j.change(ZZ, fZ), !this.topicOn) return;
        const QZ = this.tally;
        ZZ === NZ.c.droppedCopies ? QZ.dropped += fZ : ZZ === NZ.c.stepsLost ? QZ.lost += fZ : QZ.cameraSetsLost += fZ
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let qZ = null;

    function zZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return qZ ??= new uZ, qZ.start(ZZ, fZ), qZ.record
    }

    function hZ() {
      var ZZ;
      null === (ZZ = qZ) || void 0 === ZZ || ZZ.endTake()
    }
    async function oZ(ZZ) {
      var fZ;
      null === (fZ = qZ) || void 0 === fZ || fZ.takeRecords();
      const {
        clientHintsRead: aZ,
        debugDeviceLines: sZ
      } = await QZ.e(38).then((() => QZ(13972)));
      await aZ, NZ.j.save({
        ...ZZ,
        device: sZ()
      })
    }
  },
  39658: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = new Set(["chunkBorders"])
  },
  42990: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => aZ
    });
    const aZ = 3,
      sZ = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39902: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => NZ
    });
    var aZ = QZ(2017),
      sZ = QZ(4822);

    function GZ(ZZ) {
      var fZ;
      return {
        ...sZ.c.store,
        yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
      }
    }

    function pZ(ZZ, fZ) {
      ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
        console.error("Couldn't open the preview", ZZ)
      })) : fZ(ZZ)
    }
    class yZ {
      constructor(ZZ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
          this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
        }))
      }
      show(ZZ) {
        var fZ;
        this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
      }
      resize(ZZ, fZ) {
        var QZ;
        this.size = {
          width: ZZ,
          height: fZ
        }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    class rZ {
      constructor(ZZ) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
          if (this.closed) ZZ.close();
          else {
            this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
            for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
            null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
      }
      setCosmetic(ZZ, fZ) {
        var QZ;
        this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
      }
      setNametag(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
      }
      playEmote(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
      }
      setArmour(ZZ) {
        var fZ;
        this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
      }
      showScene(ZZ) {
        var fZ;
        this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
      }
      setParked(ZZ) {
        var fZ;
        this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
      }
      setStill(ZZ) {
        var fZ;
        this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
      }
      setOrbit(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
      }
      resetCamera() {
        var ZZ;
        null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
      }
      setZoom(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
      }
      async untilDrawn(ZZ) {
        var fZ;
        await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
      }
      async untilShown() {
        var ZZ, fZ;
        await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
      }
      lastShown() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
      }
      drawWaitState() {
        var ZZ, fZ, QZ;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
      }
      cantDraw() {
        var ZZ, fZ, QZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
      }
      resize() {
        for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    const NZ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ZZ) {
        this.host = ZZ
      }
      setDefaultHost(ZZ) {
        this.makeDefault = ZZ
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
      openMob(ZZ) {
        return new yZ(this.current().openMob(ZZ))
      }
      openPet(ZZ) {
        return new yZ(this.current().openPet(ZZ))
      }
      openMobLineup(ZZ) {
        return new yZ(this.current().openMobLineup(ZZ))
      }
      client() {
        return this.current().client
      }
      openCharacter(ZZ, fZ) {
        return new rZ(this.current().openCharacter(ZZ, fZ))
      }
    }
  },
  44609: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      reportLowDroppedToClassic: () => KZ,
      reportShaderPackCouldntRun: () => IZ,
      reportShaderPackFailedInGame: () => CZ,
      reportShaderPackSession: () => vZ
    });
    var aZ = QZ(459),
      sZ = QZ(904),
      GZ = QZ(1946),
      pZ = QZ(2379),
      yZ = QZ(1957),
      rZ = QZ(42741),
      NZ = QZ(1230),
      gZ = QZ(42725);

    function IZ(ZZ) {
      (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
    }

    function CZ() {
      IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
        if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
          const {
            turnOffFailedPreset: fZ
          } = await QZ.e(201).then((() => QZ(10884)));
          await fZ(ZZ.presetCopy)
        } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ZZ
          } = await Promise.resolve().then((() => QZ(6261)));
          ZZ()
        }
      })).catch((ZZ => {
        console.error("Failed to turn off the shader pack preset", ZZ)
      }))
    }

    function KZ() {
      IZ("shaderPack:lowDroppedToClassic"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
        if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
          const {
            turnOffFailedPreset: fZ
          } = await QZ.e(201).then((() => QZ(10884)));
          await fZ(ZZ.presetCopy)
        } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ZZ
          } = await Promise.resolve().then((() => QZ(6261)));
          ZZ()
        }
      })).catch((ZZ => {
        console.error("Failed to turn off the Low WebGL2 dropped", ZZ)
      }))
    }
    async function vZ(ZZ, fZ) {
      var QZ;
      const aZ = null === (QZ = await gZ.shaderPackPage.preload()) || void 0 === QZ ? void 0 : QZ.listing,
        pZ = (0, rZ.e)();
      aZ && null !== pZ && await yZ.c.reportShaderPackSession(ZZ, {
        packId: aZ.packId,
        sourceHash: aZ.sourceHash,
        game: (0, GZ.e)(fZ, sZ.G, "other"),
        playSessionId: pZ,
        visitSessionId: (0, NZ.getVisitSessionId)()
      })
    }
  },
  42790: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ
    });
    let aZ = [];

    function sZ(ZZ) {
      aZ.push(ZZ)
    }

    function GZ() {
      for (let fZ = 0; fZ < aZ.length; fZ++) try {
        aZ[fZ]()
      } catch (ZZ) {
        console.error("Error in a game reset callback:", ZZ)
      }
      aZ = []
    }
  },
  13613: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      d: () => pZ,
      g: () => yZ,
      k: () => GZ
    });
    let aZ = Promise.resolve(),
      sZ = !1;

    function GZ(ZZ) {
      aZ = ZZ, sZ = !1;
      const fZ = () => {
        aZ === ZZ && (sZ = !1)
      };
      ZZ.then(fZ, fZ)
    }

    function pZ() {
      return aZ
    }

    function yZ() {
      sZ = !0
    }

    function rZ() {
      return sZ
    }
  },
  42749: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      h: () => pZ,
      i: () => rZ,
      l: () => NZ
    });
    let aZ = 0;
    const sZ = new Set;

    function GZ() {
      for (const ZZ of [...sZ]) ZZ()
    }

    function pZ(ZZ) {
      let fZ = !0;
      aZ++, 1 === aZ && GZ();
      const QZ = () => {
        fZ && (fZ = !1, null === ZZ || void 0 === ZZ || ZZ.removeEventListener("abort", QZ), aZ--, 0 === aZ && GZ())
      };
      return null !== ZZ && void 0 !== ZZ && ZZ.aborted ? QZ() : null === ZZ || void 0 === ZZ || ZZ.addEventListener("abort", QZ, {
        once: !0
      }), QZ
    }

    function yZ(ZZ, fZ) {
      const QZ = pZ(fZ);
      return ZZ.then(QZ, QZ), ZZ
    }

    function rZ() {
      return aZ > 0
    }

    function NZ(ZZ) {
      return sZ.add(ZZ), () => {
        sZ.delete(ZZ)
      }
    }
  },
  42747: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      h: () => pZ,
      j: () => rZ
    });
    var aZ = QZ(42749);
    let sZ = 0;
    const GZ = new Set;

    function pZ(ZZ) {
      sZ++;
      const fZ = (0, aZ.h)(),
        QZ = () => {
          if (fZ(), sZ--, 0 === sZ)
            for (const ZZ of [...GZ]) ZZ()
        };
      return ZZ.then(QZ, QZ), ZZ
    }

    function yZ() {
      return sZ > 0
    }

    function rZ(ZZ) {
      return new Promise((fZ => {
        let QZ = !1;
        const aZ = () => {
            QZ || (QZ = !0, clearTimeout(pZ), GZ.delete(aZ), setTimeout(fZ, 0))
          },
          pZ = setTimeout(aZ, ZZ);
        0 !== sZ ? GZ.add(aZ) : aZ()
      }))
    }
  },
  42720: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      f: () => GZ
    });
    const aZ = 2;

    function sZ(ZZ) {
      var fZ;
      return !0 !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.saveData) && !/2g$/.test(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.effectiveType) && void 0 !== fZ ? fZ : "")
    }

    function GZ() {
      return sZ(navigator.connection)
    }

    function pZ(ZZ) {
      return function(ZZ, fZ, QZ) {
        return void 0 !== ZZ && sZ(ZZ) && "cellular" !== ZZ.type && (QZ || void 0 !== fZ && fZ > 0 && fZ <= aZ)
      }(navigator.connection, navigator.hardwareConcurrency, ZZ)
    }
  },
  11030: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => sZ
    });
    let aZ = null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ(ZZ) {
      return null !== aZ && aZ(ZZ)
    }
  },
  44616: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      f: () => gZ
    });
    var aZ = QZ(913),
      sZ = QZ(2505),
      GZ = QZ(1532),
      pZ = QZ(13572);
    const yZ = [250, 500, 1e3, 2e3, 1250],
      rZ = 406;

    function NZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return !1;
      const {
        code: fZ,
        message: QZ
      } = ZZ, sZ = aZ.d.duplicateLobbyNameError;
      return (fZ === sZ.code || fZ === rZ) && (QZ === sZ.text || QZ === sZ.text + aZ.k)
    }
    async function gZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ.d;
      for (let sZ = 0;; sZ++) {
        let pZ;
        (0, GZ.u)(fZ);
        try {
          return await ZZ()
        } catch (aZ) {
          if (pZ = yZ[sZ], void 0 === pZ || !NZ(aZ)) throw aZ
        }
        await QZ(pZ, fZ)
      }
    }
    const IZ = new Set([aZ.d.duplicateLobbyNameError.code, aZ.d.lobbyCantBeCreated.code, aZ.d.roomDisposedEarlyError.code, aZ.d.roomDisposedLateError.code, aZ.d.serverRoomLimitReached.code]);

    function CZ(ZZ) {
      if (NZ(ZZ)) return !0;
      const fZ = (0, pZ.g)(ZZ);
      return "number" === typeof fZ && IZ.has(fZ)
    }
  },
  44712: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(965),
      sZ = QZ(116);
    const GZ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function pZ() {
      return "undefined" !== typeof window && (ZZ = (0, sZ.isMobile)(), fZ = (0, aZ.d)(), ZZ && null !== fZ && GZ.has(fZ));
      var ZZ, fZ
    }
  },
  13564: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ,
      d: () => rZ
    });
    var aZ = QZ(167);

    function sZ(ZZ) {
      if (!ZZ.startsWith("{")) return ZZ;
      let fZ;
      try {
        fZ = JSON.parse(ZZ)
      } catch {
        return ZZ
      }
      return function(ZZ) {
        if (null === (0, aZ.zd)(ZZ)) return !1;
        const {
          params: fZ
        } = ZZ;
        return void 0 === fZ || "object" === typeof fZ && null !== fZ && Object.values(fZ).every((ZZ => "string" === typeof ZZ))
      }(fZ) ? fZ : ZZ
    }
    var GZ = QZ(1509),
      pZ = QZ(1559);

    function yZ(ZZ) {
      return (0, GZ.C)(pZ.f.get().getCurrentLanguageCode(), ZZ.translationKey, ZZ.params)
    }

    function rZ(ZZ) {
      const fZ = sZ(ZZ);
      return "string" === typeof fZ ? fZ : yZ(fZ)
    }

    function NZ(ZZ) {
      const fZ = sZ(ZZ);
      return "string" === typeof fZ ? fZ : yZ({
        translationKey: "moderation:kicked",
        params: {
          reason: yZ(fZ)
        }
      })
    }
  },
  42734: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => LZ,
      e: () => eZ
    });
    var aZ = QZ(164),
      sZ = QZ(155),
      GZ = QZ(1030),
      pZ = QZ(6058),
      yZ = QZ(475),
      rZ = QZ(3966),
      NZ = QZ(167),
      gZ = QZ(493),
      IZ = QZ(2464),
      CZ = QZ(1626),
      KZ = QZ(7440),
      vZ = QZ(116),
      uZ = QZ(826),
      qZ = QZ(2333),
      zZ = QZ(774),
      hZ = QZ(42741),
      oZ = QZ(34),
      nZ = QZ(1230),
      JZ = QZ(2150),
      cZ = QZ(1035),
      bZ = QZ(42321),
      AZ = QZ(1756),
      WZ = QZ(39699),
      SZ = QZ(2214);

    function LZ() {
      var ZZ, fZ;
      return [...null !== (ZZ = navigator.languages) && void 0 !== ZZ ? ZZ : [null !== (fZ = navigator.language) && void 0 !== fZ ? fZ : "none"], "En-GB"]
    }

    function eZ(ZZ, fZ, QZ, eZ, MZ) {
      const XZ = (0, aZ.l)(fZ) ? (0, aZ.v)(fZ) : null,
        dZ = ZZ.isLoggedIn() && void 0 !== (0, sZ.e)(GZ.n, uZ.siteUsed) ? (0, cZ.e)() : null,
        {
          review: EZ
        } = (0, AZ.e)(),
        tZ = {
          cookies: (0, qZ.getAllCookiesForGameNameWithVariation)(fZ),
          isMobile: (0, vZ.isMobile)(),
          isUsingCustomGameTexturePack: null !== XZ && MZ(XZ),
          generalCookies: {
            joinDiscord: !!oZ.j.getItem("DiscordPressed"),
            newGo: KZ.b,
            ...(0, JZ.e)(ZZ.getMetricsCookies()),
            trafficCode: eZ,
            compliance: vZ.compliance,
            [pZ.c]: String(!(0, WZ.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, vZ.getBrowserName)(),
            version: (0, vZ.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, vZ.getPlatformType)(),
            deviceType: (0, zZ.c)()
          },
          isLoggedIn: ZZ.isLoggedIn(),
          lobbyName: QZ,
          languages: LZ(),
          version: yZ.d,
          siteUsed: uZ.siteUsed,
          subsiteUsed: uZ.subsiteUsed,
          playSessionId: (0, hZ.l)(fZ),
          visitSessionId: (0, nZ.getVisitSessionId)(),
          clientReason: IZ.q.reason,
          budgetBasis: (0, bZ.i)(),
          utcOffsetMinutes: (0, rZ.f)(),
          inputClass: (0, SZ.d)(),
          ...null !== CZ.m && {
            diagClaim: CZ.m.claimId
          },
          ...null !== dZ && {
            webGpuLoss: dZ
          },
          ...null !== EZ && {
            review: EZ
          }
        };
      return null !== XZ && (0, NZ.yc)(XZ) ? (tZ.lobbyName = (0, aZ.i)(XZ, (0, aZ.t)(fZ), QZ), {
        roomName: `classic_${gZ.h}`,
        joinOptions: tZ
      }) : {
        roomName: fZ,
        joinOptions: tZ
      }
    }
  },
  13466: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => sZ
    });
    let aZ = null;

    function sZ() {
      aZ = performance.now()
    }

    function GZ() {
      return aZ
    }
  },
  39738: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      g: () => GZ,
      k: () => pZ
    });
    var aZ = QZ(39603);
    let sZ = null;

    function GZ(ZZ) {
      sZ = null === ZZ ? null : {
        ...ZZ
      }
    }

    function pZ(ZZ) {
      return null === sZ ? ZZ : {
        horizontal: Math.min(ZZ.horizontal, sZ.horizontal),
        vertical: Math.min(ZZ.vertical, sZ.vertical)
      }
    }

    function yZ(ZZ) {
      const [fZ, QZ] = (0, aZ.d)(ZZ);
      return null === sZ ? [fZ, QZ] : [Math.max(ZZ[0], Math.min(fZ, sZ.horizontal)), Math.max(ZZ[1], Math.min(QZ, sZ.vertical))]
    }
  },
  8367: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => LZ,
      F: () => eZ,
      J: () => hZ,
      K: () => pZ,
      N: () => yZ,
      P: () => WZ,
      c: () => AZ,
      e: () => nZ,
      f: () => XZ,
      j: () => MZ,
      l: () => zZ,
      n: () => cZ,
      p: () => oZ,
      t: () => JZ,
      x: () => SZ
    });
    var aZ = QZ(8376);
    const sZ = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let GZ = sZ;

    function pZ(ZZ) {
      GZ = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
    }

    function yZ() {
      return GZ
    }
    const rZ = new Set,
      NZ = new Set;
    let gZ = -1;
    const IZ = new Set,
      CZ = new Set;
    let KZ = 0,
      vZ = 0;
    const uZ = new Set,
      qZ = new Set;

    function zZ(ZZ) {
      return rZ.add(ZZ), () => {
        rZ.delete(ZZ)
      }
    }

    function hZ(ZZ, fZ) {
      for (const aZ of rZ) try {
        aZ(ZZ)
      } catch (QZ) {
        fZ(QZ)
      }
    }

    function oZ(ZZ) {
      return NZ.add(ZZ), () => {
        NZ.delete(ZZ)
      }
    }

    function nZ(ZZ, fZ) {
      const QZ = gZ < 0 ? 0 : ZZ - gZ;
      gZ = ZZ;
      for (const sZ of NZ) try {
        sZ(QZ)
      } catch (aZ) {
        fZ(aZ)
      }
    }

    function JZ(ZZ) {
      return IZ.add(ZZ), () => {
        IZ.delete(ZZ)
      }
    }

    function cZ(ZZ) {
      return CZ.add(ZZ), () => {
        CZ.delete(ZZ)
      }
    }
    let bZ = 0;

    function AZ(ZZ) {
      bZ += ZZ
    }

    function WZ() {
      const ZZ = bZ;
      return bZ = 0, ZZ
    }

    function SZ(ZZ) {
      return uZ.add(ZZ), () => {
        uZ.delete(ZZ)
      }
    }

    function LZ(ZZ) {
      return qZ.add(ZZ), () => {
        qZ.delete(ZZ)
      }
    }

    function eZ() {
      KZ = 0, vZ = 0, gZ = -1
    }

    function MZ(ZZ, fZ) {
      if ("paced" === ZZ) return vZ += fZ, null;
      if ("drawn" !== ZZ && "skipped" !== ZZ) return null;
      const QZ = fZ + vZ;
      return vZ = 0, QZ
    }

    function XZ(ZZ, fZ, QZ, sZ) {
      const GZ = (0, aZ.f)(fZ),
        pZ = ZZ > 0 ? performance.now() : 0;
      for (let aZ = 0; aZ < ZZ; aZ++)
        for (const ZZ of uZ) try {
          ZZ()
        } catch (yZ) {
          sZ(yZ)
        }
      if (ZZ > 0 && AZ(performance.now() - pZ), null !== QZ) {
        for (const ZZ of IZ) try {
          ZZ(QZ)
        } catch (yZ) {
          sZ(yZ)
        }
        KZ += QZ
      }
      if ("drawn" === fZ) {
        const ZZ = KZ;
        KZ = 0;
        for (const fZ of CZ) try {
          fZ(ZZ)
        } catch (yZ) {
          sZ(yZ)
        }
      }
      for (const aZ of qZ) try {
        aZ(ZZ, GZ)
      } catch (yZ) {
        sZ(yZ)
      }
    }
  },
  43010: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(42270);
    let sZ = null;

    function GZ(ZZ) {
      sZ = ZZ
    }

    function pZ() {
      const ZZ = sZ;
      if (void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.FY)) return null;
      if ((0, aZ.e)(ZZ)) return !1;
      try {
        return ZZ.FY()
      } catch (fZ) {
        return (0, aZ.g)(ZZ, fZ), !1
      }
    }
  },
  8393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => GZ,
      j: () => pZ,
      l: () => aZ,
      p: () => yZ
    });
    const aZ = {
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
      sZ = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      GZ = {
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
      pZ = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      yZ = [16]
  },
  44534: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => GZ,
      k: () => sZ
    });
    let aZ = null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ(ZZ) {
      aZ === ZZ && (aZ = null)
    }

    function pZ() {
      var ZZ;
      null === (ZZ = aZ) || void 0 === ZZ || ZZ()
    }
  },
  44373: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(4543),
      sZ = QZ(4548);

    function GZ() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function pZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
      (0, sZ.s)(aZ.l.PointerLock, aZ.n.Releasing, 0, 0, 0), ZZ()
    }
  },
  42878: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => KZ,
      i: () => CZ,
      j: () => uZ,
      n: () => nZ,
      p: () => IZ
    });
    var aZ = QZ(20),
      sZ = QZ(4543),
      GZ = QZ(4548),
      pZ = QZ(4556),
      yZ = QZ(4719),
      rZ = QZ(23);
    let NZ = !1;
    const gZ = [0, 0];

    function IZ(ZZ, fZ) {
      if (NZ = 0 !== ZZ || 0 !== fZ, (0, pZ.e)() && NZ) return !1;
      const QZ = (0, GZ.s)(sZ.l.Joystick, 0, ZZ, fZ, 0);
      return QZ && (gZ[0] = ZZ, gZ[1] = fZ), QZ
    }

    function CZ() {
      return NZ
    }
    const KZ = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function vZ(ZZ) {
      return ZZ.classList.contains("TouchKeyHit") && qZ() ? null : ZZ.firstElementChild
    }

    function uZ(ZZ) {
      return ZZ.classList.contains("TouchKeyHit") && !ZZ.classList.contains("CanvasZone") ? {
        whole: !qZ(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: zZ(vZ(ZZ))
      }
    }

    function qZ() {
      return document.documentElement.classList.contains(yZ.n)
    }

    function zZ(ZZ) {
      return !(ZZ instanceof HTMLElement) || ZZ.offsetWidth <= 0 || ZZ.offsetHeight <= 0 ? null : {
        width: ZZ.offsetWidth,
        height: ZZ.offsetHeight
      }
    }

    function hZ(ZZ, fZ) {
      const QZ = ZZ => Math.min(65535, Math.round(4 * ZZ));
      return (QZ(ZZ) | QZ(fZ) << 16) >>> 0
    }

    function oZ(ZZ) {
      return {
        x: ZZ.left + ZZ.width / 2,
        y: ZZ.top + ZZ.height / 2,
        radius: Math.min(ZZ.width, ZZ.height) / 2
      }
    }
    const nZ = new class {
      constructor(ZZ) {
        this.write = ZZ, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        fZ ? this.elements.set(ZZ, {
          element: fZ,
          hidden: QZ
        }) : this.elements.delete(ZZ), this.measureOne(ZZ)
      }
      measure() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ZZ.left, this.canvasTop = ZZ.top;
        for (const fZ of this.elements.keys()) this.measureOne(fZ)
      }
      hitZone(ZZ, fZ) {
        let QZ = null,
          aZ = 1;
        for (const sZ of this.elements.keys()) {
          const GZ = this.shown(sZ);
          if (!GZ) continue;
          const {
            rect: pZ,
            element: yZ
          } = GZ, rZ = oZ(pZ), NZ = Math.max(0, pZ.width / 2 - rZ.radius), gZ = Math.max(0, pZ.height / 2 - rZ.radius), IZ = Math.max(0, Math.abs(ZZ - rZ.x) - NZ), CZ = Math.max(0, Math.abs(fZ - rZ.y) - gZ), KZ = yZ.firstElementChild;
          let uZ = Math.hypot(IZ, CZ) / rZ.radius;
          const qZ = zZ(vZ(yZ));
          qZ && (uZ = Math.min(uZ, Math.max(2 * Math.abs(ZZ - rZ.x) / qZ.width, 2 * Math.abs(fZ - rZ.y) / qZ.height))), uZ < aZ && (QZ = {
            code: sZ,
            element: yZ,
            key: KZ,
            ...rZ
          }, aZ = uZ)
        }
        return QZ
      }
      measureOne(ZZ) {
        const fZ = this.shown(ZZ);
        if (!fZ) return void this.write(sZ.l.TouchZone, ZZ, 0, 0, 0);
        const {
          rect: QZ,
          element: aZ
        } = fZ, GZ = oZ(QZ);
        this.write(sZ.l.TouchZone, ZZ, GZ.x - this.canvasLeft, GZ.y - this.canvasTop, hZ(QZ.width, QZ.height));
        const pZ = zZ(vZ(aZ));
        this.write(sZ.l.TouchZone, 256 | ZZ, 0, 0, pZ ? hZ(pZ.width, pZ.height) : 0)
      }
      shown(ZZ) {
        const fZ = this.elements.get(ZZ),
          QZ = aZ.e.get("worldPanelHud");
        if (!fZ || fZ.hidden || "none" === QZ) return null;
        const sZ = fZ.element.getBoundingClientRect();
        return sZ.width <= 0 || sZ.height <= 0 ? null : {
          rect: sZ,
          element: fZ.element
        }
      }
    }(GZ.s);
    (0, rZ.p)(yZ.f, (() => {
      nZ.measure()
    }))
  },
  8169: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      d: () => pZ,
      e: () => NZ
    });
    var aZ = QZ(4543),
      sZ = QZ(4548);
    const GZ = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pZ(ZZ) {
      return ZZ instanceof HTMLElement && (!!(ZZ.isContentEditable || ZZ instanceof HTMLTextAreaElement || ZZ instanceof HTMLSelectElement) || ZZ instanceof HTMLInputElement && !GZ.has(ZZ.type))
    }

    function yZ(ZZ) {
      let fZ = null;
      const QZ = QZ => {
          const sZ = pZ(QZ);
          sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
        },
        sZ = ZZ => {
          QZ(ZZ.target)
        },
        GZ = ZZ => {
          QZ(ZZ.relatedTarget)
        },
        yZ = () => {
          QZ(document.activeElement)
        },
        rZ = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sZ, rZ), document.addEventListener("focusout", GZ, rZ), document.addEventListener("keydown", yZ, rZ), QZ(document.activeElement), () => {
        document.removeEventListener("focusin", sZ, rZ), document.removeEventListener("focusout", GZ, rZ), document.removeEventListener("keydown", yZ, rZ)
      }
    }
    const rZ = new Map;

    function NZ(ZZ, fZ) {
      var QZ;
      let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
      let GZ = 0;
      for (const sZ of rZ.values()) GZ |= sZ;
      return (0, sZ.u)(ZZ, GZ & ZZ)
    }
  },
  44627: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => zZ,
      g: () => hZ
    });
    var aZ = QZ(44629),
      sZ = QZ(2310),
      GZ = QZ(913),
      pZ = QZ(2282),
      yZ = QZ(2456),
      rZ = QZ(1514),
      NZ = QZ(826),
      gZ = QZ(1428);
    async function IZ(ZZ, fZ) {
      const {
        "3PSIDMCPP": QZ
      } = await (0, gZ.postJsonWithMetricsCookiesAndJsonResponse)(`${rZ.clientSideServerUrls.indexUrl}/index/app-attestation`, fZ, {
        retries: 0
      }, ZZ.getMetricsCookies());
      ZZ.setAppAttestedAuthJwt(QZ)
    }
    async function CZ(ZZ) {
      if ("mobileAndroid" === NZ.siteUsed && await async function(ZZ) {
          try {
            return await IZ(ZZ, {
              trafficCode: await ZZ.getTrafficCode()
            }), !0
          } catch (fZ) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", fZ), !1
          }
        }(ZZ)) return !0;
      try {
        const {
          token: fZ
        } = await (0, yZ.b)();
        return await IZ(ZZ, {
          appCheckToken: fZ
        }), !0
      } catch (fZ) {
        return fZ instanceof sZ.d && "failed" === fZ.code ? (console.warn("The app couldn't get an App Check token:", fZ), ZZ.markAppAttestationTried()) : console.error("Failed to attest the app:", fZ), !1
      }
    }
    async function KZ(ZZ, fZ) {
      return function(ZZ) {
        return "object" === typeof ZZ && null !== ZZ && ZZ.code === GZ.d.VpnIp.code
      }(fZ) && function(ZZ) {
        return pZ.appBridge.supports("appCheck") && ZZ.isLoggedIn() && !ZZ.hasTriedAppAttestation()
      }(ZZ) && await CZ(ZZ)
    }
    var vZ = QZ(42734),
      uZ = QZ(42249),
      qZ = QZ(42456);
    const zZ = aZ.d.timeForPlayerToConnect - 1e4;
    async function hZ(ZZ, fZ, QZ, aZ) {
      let sZ;
      try {
        sZ = await ZZ.getTrafficCode()
      } catch (gZ) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", gZ), new qZ.r(gZ)
      }
      const {
        gameNameWithVariation: GZ,
        lobbyName: pZ
      } = fZ, yZ = () => {
        const fZ = (0, vZ.e)(ZZ, GZ, pZ, sZ, (ZZ => {
          var fZ;
          return null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.isUsingCustomGameTexturePack(ZZ)) && void 0 !== fZ && fZ
        }));
        fZ.joinOptions.wasmClient = !0;
        const yZ = (0, uZ.C)();
        return null !== yZ && (fZ.joinOptions.renderBackend = yZ), fZ.joinOptions.joinAdHold = aZ, fZ
      }, {
        roomName: rZ,
        joinOptions: NZ
      } = yZ();
      return {
        endpoint: fZ.endpoint,
        roomName: rZ,
        joinOptions: NZ,
        session: {
          gameNameWithVariation: GZ,
          lobbyName: pZ,
          playerDbId: ZZ.whamm
        },
        optionsAfterRefusal: async fZ => await KZ(ZZ, fZ) ? yZ().joinOptions : null
      }
    }
  },
  44809: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => vZ,
      h: () => CZ,
      l: () => IZ,
      n: () => KZ
    });
    var aZ = QZ(6388),
      sZ = QZ(39738),
      GZ = QZ(6368),
      pZ = QZ(44703),
      yZ = QZ(42499);
    let rZ = null,
      NZ = null,
      gZ = null;

    function IZ(ZZ) {
      rZ = ZZ, NZ = null
    }

    function CZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = rZ) || void 0 === fZ ? void 0 : fZ.footprint()) && void 0 !== ZZ ? ZZ : null
    }

    function KZ() {
      var ZZ;
      rZ = null, NZ = null, null === (ZZ = gZ) || void 0 === ZZ || ZZ.sessionStopped()
    }

    function vZ() {
      return gZ ??= new yZ.c((0, GZ.k)(), {
        gc: () => {
          const ZZ = (0, aZ.b)();
          return null === ZZ ? null : {
            full30s: ZZ.fullGcs30s(),
            high: null !== ZZ.highEpisode()
          }
        },
        resetBaseline: () => {
          NZ = null
        },
        markBaseline: () => {
          NZ ??= CZ()
        },
        headroomBytes: () => {
          const ZZ = CZ();
          return null === ZZ || null === NZ ? null : NZ + (0, GZ.i)() - ZZ
        },
        sheds: () => {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = rZ) || void 0 === fZ ? void 0 : fZ.sheds()) && void 0 !== ZZ ? ZZ : 0
        },
        reachable: sZ.k
      }, {
        now: () => performance.now(),
        after: (ZZ, fZ) => {
          const QZ = setTimeout(fZ, ZZ);
          return () => {
            clearTimeout(QZ)
          }
        }
      }, (() => {
        const ZZ = (0, pZ.f)();
        null !== ZZ && (0, pZ.m)(ZZ)
      }), (ZZ => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ZZ}`)
      })), gZ
    }
  },
  8626: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return pZ(ZZ, fZ)
    }

    function sZ(ZZ, fZ) {
      return pZ(GZ(ZZ), GZ(fZ))
    }

    function GZ(ZZ) {
      var fZ, QZ, aZ, sZ, GZ;
      return {
        textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
        modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
        skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
        customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
      }
    }

    function pZ(ZZ, fZ) {
      if (ZZ === fZ) return !0;
      if ("object" !== typeof ZZ || "object" !== typeof fZ || null === ZZ || null === fZ || Array.isArray(ZZ) !== Array.isArray(fZ)) return !1;
      const QZ = ZZ,
        aZ = fZ,
        sZ = Object.keys(QZ);
      return sZ.length === Object.keys(aZ).length && sZ.every((ZZ => Object.prototype.hasOwnProperty.call(aZ, ZZ) && pZ(QZ[ZZ], aZ[ZZ])))
    }
    QZ.d(fZ, {
      d: () => sZ,
      e: () => aZ
    })
  },
  44697: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => cZ,
      e: () => nZ,
      h: () => uZ,
      i: () => vZ
    });
    var aZ = QZ(2505),
      sZ = QZ(1532),
      GZ = QZ(44616),
      pZ = QZ(10131),
      yZ = QZ(42469),
      rZ = QZ(42456);
    const NZ = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      gZ = 3,
      IZ = [500, 1500];

    function CZ(ZZ) {
      const fZ = new URL(ZZ);
      return {
        secure: "https:" === fZ.protocol || "wss:" === fZ.protocol,
        host: fZ.host,
        pathname: fZ.pathname.replace(/\/+$/, ""),
        search: fZ.searchParams.toString()
      }
    }

    function KZ(ZZ, fZ, QZ) {
      const {
        secure: aZ,
        host: sZ,
        pathname: GZ,
        search: pZ
      } = CZ(ZZ);
      return `${aZ?"https":"http"}://${sZ}${GZ}/matchmake/${fZ}/${encodeURIComponent(QZ)}${pZ?`?${pZ}`:""}`
    }

    function vZ(ZZ, fZ) {
      var QZ;
      const aZ = null !== (QZ = fZ.protocol) && void 0 !== QZ ? QZ : "ws";
      if ("ws" !== aZ) throw new Error(`seat reservation asks for the ${aZ} transport`);
      const {
        secure: sZ,
        host: GZ,
        pathname: pZ,
        search: yZ
      } = CZ(ZZ), rZ = new URLSearchParams(yZ);
      rZ.append("sessionId", fZ.sessionId), fZ.reconnectionToken && rZ.append("reconnectionToken", fZ.reconnectionToken);
      return `${sZ?"wss":"ws"}://${fZ.room.publicAddress||`${GZ}${pZ}`}/${fZ.room.processId}/${fZ.room.roomId}?${rZ.toString()}`
    }
    async function uZ(ZZ, fZ, QZ) {
      var yZ;
      let NZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const CZ = null !== (yZ = NZ.sleep) && void 0 !== yZ ? yZ : aZ.d,
        vZ = new sZ.e(NZ.signal),
        uZ = new pZ.d((() => {
          (0, sZ.l)(vZ.controller, new pZ.e("seat"))
        })),
        {
          signal: oZ
        } = vZ;
      try {
        const aZ = await (0, GZ.f)((() => async function(ZZ, fZ, QZ, aZ) {
          var GZ;
          const {
            signal: pZ,
            sleep: yZ
          } = aZ, NZ = KZ(ZZ, "joinOrCreate", fZ), CZ = JSON.stringify(QZ);
          let vZ = null;
          for (let KZ = 0; KZ < gZ; KZ++) {
            var uZ;
            if (KZ > 0) await yZ(null !== (uZ = IZ[KZ - 1]) && void 0 !== uZ ? uZ : 1500, pZ);
            let ZZ;
            (0, sZ.u)(pZ);
            try {
              ZZ = await zZ(NZ, CZ, aZ)
            } catch (oZ) {
              (0, sZ.u)(pZ), vZ = qZ(oZ);
              continue
            }
            const {
              response: fZ,
              answer: QZ,
              refusal: GZ,
              lost: gZ
            } = ZZ;
            if (null === gZ) {
              if (null !== GZ) throw hZ(GZ, QZ);
              if (fZ.ok && null !== QZ && bZ(QZ)) return QZ;
              vZ = new rZ.q(`seat request answered HTTP ${fZ.status}${null===QZ?" without JSON":" without a seat"}`, !1, void 0, fZ.status)
            } else vZ = qZ(gZ.error)
          }
          throw null !== (GZ = vZ) && void 0 !== GZ ? GZ : new rZ.q("seat request made no attempt", !1)
        }(ZZ, fZ, QZ, {
          ...NZ,
          signal: oZ,
          sleep: CZ
        })), oZ, CZ);
        return uZ.answered(), aZ
      } finally {
        uZ.stop(), vZ.unfollow()
      }
    }

    function qZ(ZZ) {
      return new rZ.q(ZZ instanceof Error ? ZZ.message : String(ZZ), !0, ZZ)
    }
    async function zZ(ZZ, fZ, QZ) {
      var aZ;
      const {
        signal: GZ
      } = QZ, pZ = null !== (aZ = QZ.fetch) && void 0 !== aZ ? aZ : fetch, yZ = await pZ(ZZ, {
        method: "POST",
        headers: {
          ...NZ,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: fZ,
        credentials: "include",
        signal: GZ
      }), {
        answer: rZ,
        lost: gZ
      } = await async function(ZZ) {
        try {
          const fZ = await ZZ.json();
          return {
            answer: "object" === typeof fZ && null !== fZ ? fZ : null,
            lost: null
          }
        } catch (fZ) {
          return {
            answer: null,
            lost: fZ instanceof SyntaxError ? null : {
              error: fZ
            }
          }
        }
      }(yZ), IZ = null !== rZ && "string" === typeof rZ.error ? rZ.error : null;
      var CZ;
      null !== IZ && (null === (CZ = QZ.onRefusal) || void 0 === CZ || CZ.call(QZ));
      return (0, sZ.u)(GZ), {
        response: yZ,
        answer: rZ,
        refusal: IZ,
        lost: gZ
      }
    }

    function hZ(ZZ, fZ) {
      return new rZ.k(ZZ, "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.code) ? fZ.code : 0, (0, yZ.i)(ZZ).text)
    }
    class oZ extends Error {
      constructor(ZZ, fZ) {
        super(ZZ), this.code = fZ, this.name = "SeatHttpError"
      }
    }
    async function nZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: sZ,
        answer: GZ,
        refusal: pZ,
        lost: yZ
      } = await zZ(KZ(ZZ, "reconnect", fZ), JSON.stringify({
        reconnectionToken: QZ
      }), aZ);
      if (null !== yZ) throw yZ.error;
      if (!sZ.ok) {
        const ZZ = null !== GZ && "number" === typeof GZ.code && 0 !== GZ.code ? GZ.code : sZ.status;
        throw new oZ(`the seat's reconnect was refused: ${null!==pZ&&void 0!==pZ?pZ:`HTTP ${sZ.status}`}`, ZZ)
      }
      if (null !== pZ) throw hZ(pZ, GZ);
      if (null === GZ || !bZ(GZ)) throw new Error("the seat's reconnect answered " + (null === GZ ? "without JSON" : "without a seat"));
      return {
        ...GZ,
        reconnectionToken: QZ
      }
    }
    const JZ = 10;

    function cZ(ZZ) {
      if (ZZ.byteLength < 2 || ZZ[0] !== JZ) return null;
      const fZ = 2 + ZZ[1];
      return fZ > ZZ.byteLength ? null : (new TextDecoder).decode(ZZ.subarray(2, fZ))
    }

    function bZ(ZZ) {
      const fZ = ZZ.room;
      return "string" === typeof ZZ.sessionId && "object" === typeof fZ && null !== fZ && "string" === typeof fZ.roomId && "string" === typeof fZ.processId && "string" === typeof fZ.name
    }
  },
  8618: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(3085),
      sZ = QZ(8626);
    let GZ = null;

    function pZ(ZZ) {
      GZ = {
        pack: ZZ.metaData.id === aZ.e ? null : ZZ
      }
    }

    function yZ(ZZ) {
      return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
    }
  },
  42120: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44831: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ,
      i: () => aZ
    });
    const aZ = "bloxd-wasm-joined",
      sZ = "bloxd-wasm-first-view"
  },
  44599: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      followPageUiPack: () => aq,
      loadGameAheadOfCode: () => XK,
      packForGame: () => Qq,
      playWasmGame: () => qq,
      prefetchWasmPreviews: () => nK,
      setGamePackConfirm: () => Yv,
      startWasmPlay: () => rq,
      startWasmPreviews: () => oK
    });
    var aZ = QZ(913),
      sZ = QZ(1552),
      GZ = QZ(459),
      pZ = QZ(44601),
      yZ = QZ(2637),
      rZ = QZ(23),
      NZ = QZ(7432),
      gZ = QZ(7791),
      IZ = QZ(1743),
      CZ = QZ(2319),
      KZ = QZ(1756),
      vZ = QZ(10698),
      uZ = QZ(1614),
      qZ = QZ(13613),
      zZ = QZ(904),
      hZ = QZ(1621),
      oZ = QZ(7288),
      nZ = QZ(2495),
      JZ = QZ(6199);
    let cZ = null,
      bZ = null,
      AZ = null,
      WZ = !1,
      SZ = "previews",
      LZ = null,
      eZ = !1,
      MZ = 0,
      XZ = null,
      dZ = 0;

    function EZ(ZZ) {
      SZ = ZZ
    }

    function tZ(ZZ) {
      var fZ;
      const QZ = ZZ instanceof Error ? ZZ.name : null;
      return null !== (fZ = zZ.h.find((ZZ => ZZ === QZ))) && void 0 !== fZ ? fZ : "other"
    }

    function iZ() {
      cZ ??= performance.now()
    }

    function HZ() {
      PZ(null === LZ || "ok" === LZ ? "stopped" : LZ)
    }

    function PZ(ZZ) {
      var fZ;
      const QZ = XZ;
      if (null === QZ) return;
      XZ = null;
      const aZ = performance.now();
      (0, hZ.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (fZ = bZ) && void 0 !== fZ ? fZ : QZ) - QZ)),
        bootMs: Math.round(aZ - QZ),
        recycles: MZ
      }, {
        outcome: ZZ,
        deviceMemory: (0, oZ.f)()
      })
    }

    function UZ(ZZ) {
      bZ ??= performance.now(), LZ = ZZ, dZ > 0 && kZ()
    }

    function kZ() {
      null !== bZ && null !== LZ && (0, uZ.ab)("wasm_loaded", bZ, `${LZ}:${(0,oZ.f)()}`)
    }
    const VZ = {
      ready: () => {
        nZ.b.markAdmissionAwaited()
      },
      adEnded: () => {
        nZ.b.markJoinAdEnded()
      },
      admitted: () => {
        nZ.b.markAdmitted()
      }
    };
    var DZ = QZ(44609),
      YZ = QZ(481),
      OZ = QZ(826),
      FZ = QZ(34);
    var TZ = QZ(42741),
      RZ = QZ(1957),
      mZ = QZ(44616),
      lZ = QZ(13572),
      xZ = QZ(10131),
      wZ = QZ(43382),
      jZ = QZ(44621),
      BZ = QZ(42469),
      Zf = QZ(42445),
      ff = QZ(7677),
      Qf = QZ(42456),
      af = QZ(42462),
      sf = QZ(44627),
      Gf = QZ(1565),
      pf = QZ(128),
      yf = QZ(7440),
      rf = QZ(3451),
      Nf = QZ(1466);
    const gf = {
      iI: () => (0, Gf.f)(),
      inbuiltOverwritten: () => yf.c,
      reflectApplyHit: () => Nf.b,
      definerHit: () => pf.currentUrl.c,
      emitReplaced: () => (0, rZ.d)(),
      confirmMesh: () => (0, rf.b)(),
      confirmMeshHitStack: () => (0, rf.f)()
    };
    var If = QZ(42475),
      Cf = QZ(44631);
    var Kf = QZ(20),
      vf = QZ(2645),
      uf = QZ(2611),
      qf = QZ(2701),
      zf = QZ(1509),
      hf = QZ(1559),
      of = QZ(42213);

    function nf() {
      return hf.f.get().getCurrentLanguageCode()
    }

    function Jf(ZZ) {
      const fZ = () => {
        ZZ({
          translate: (ZZ, fZ) => (0, zf.A)(nf(), ZZ, fZ),
          keyBindingText: ZZ => {
            const fZ = (0, uf.o)(ZZ, Kf.e.get("isTouchScreen"));
            return null !== fZ ? (0, zf.C)(nf(), fZ.translationKey, fZ.params) : (0, uf.l)((0, uf.m)(ZZ))
          },
          socialBadge: qf.f,
          hiddenNames: vf.b.shown,
          loadsFontRest: (0, of.c)(nf())
        })
      };
      let QZ = !1;
      const aZ = () => {
        const ZZ = nf();
        (0, zf.o)(ZZ).then((() => {
          QZ || ZZ !== nf() || fZ()
        }))
      };
      let sZ = (0, qf.i)();
      fZ(), aZ();
      const GZ = [(0, hf.h)((() => {
        fZ(), aZ()
      })), (0, rZ.p)("customBindingsChanged", fZ), (0, rZ.p)("appManagerUpdated|isTouchScreen", fZ), (0, qf.c)((() => {
        const ZZ = (0, qf.i)();
        ZZ !== sZ && (sZ = ZZ, fZ())
      })), vf.b.subscribe(fZ)];
      return () => {
        QZ = !0;
        for (const ZZ of GZ) ZZ()
      }
    }
    var bf = QZ(1590),
      Af = QZ(1512),
      Wf = QZ(44373),
      Sf = QZ(42537);
    const Lf = {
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
        noContextHelp: "Restart your browser. If that doesn\u2019t help, check that hardware acceleration is on in its settings.",
        noContextHelpGraphics: "Restart your browser. If that doesn\u2019t help, check that graphics acceleration is on in its settings.",
        noContextHelpOpenBrowser: "Try opening bloxd.io in your browser instead.",
        noContextHelpOtherBrowser: "Restart your device, or try another browser.",
        noContextHelpWait: "Restart your device, then try again.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still no 3D graphics. Restart your computer, then check that hardware acceleration is on in your browser\u2019s settings.",
        noContextStillHelpGraphics: "Still no 3D graphics. Restart your computer, then check that graphics acceleration is on in your browser\u2019s settings.",
        noContextStillHelpApp: "Still no 3D graphics. Close the app fully, then open it again.",
        noContextStillHelpOpenBrowser: "Still no 3D graphics. Try opening bloxd.io in your browser instead.",
        noContextStillHelpOtherBrowser: "Still no 3D graphics. Restart your device, or try another browser.",
        noContextStillHelpWait: "Still no 3D graphics. Restart your device, then try again.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: Af.wasmScreens
    };
    let ef = null;

    function Mf(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === ef ? function(ZZ) {
        var fZ, QZ;
        let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [sZ, GZ] = ZZ.split(":"), pZ = null !== (fZ = null === (QZ = Lf[sZ]) || void 0 === QZ ? void 0 : QZ[GZ]) && void 0 !== fZ ? fZ : ZZ;
        return pZ.replace(/\{\{(\w+)\}\}/g, ((ZZ, fZ) => {
          var QZ;
          return null !== (QZ = aZ[fZ]) && void 0 !== QZ ? QZ : ZZ
        }))
      }(ZZ, fZ) : ef(ZZ, fZ)
    }
    const Xf = {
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
      df = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let Ef = 0;

    function tf(ZZ, fZ, QZ) {
      const aZ = document.createElement(ZZ);
      return aZ.className = fZ, QZ.append(aZ), aZ
    }

    function Hf(ZZ, fZ) {
      (0, Wf.c)(), Ef++;
      const QZ = `failureScreen-${Ef}`,
        aZ = document.createElement("div");
      aZ.className = "GenericPopup", aZ.style.cssText = "position:relative;z-index:100", aZ.setAttribute("role", "alertdialog"), aZ.setAttribute("aria-modal", "true"), aZ.setAttribute("aria-labelledby", `${QZ}-title`), aZ.setAttribute("aria-describedby", `${QZ}-help`);
      const sZ = tf("div", "MiddleScreenPopupBackground ShowBackground", aZ),
        GZ = tf("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", sZ);
      GZ.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const pZ = tf("div", "PromptGenericPopup PromptGenericPopupMessageOnly", GZ),
        yZ = tf("h2", "PopupHeader SmallTextBold", pZ);
      yZ.id = `${QZ}-title`, yZ.textContent = Mf(ZZ.title);
      const rZ = tf("p", "PromptGenericPopupSubtitle SmallTextLight", pZ);
      if (rZ.id = `${QZ}-help`, rZ.textContent = Mf(ZZ.help, ZZ.helpValues), rZ.style.cssText = "margin:0;white-space:pre-line", ZZ.discordLink) {
        const ZZ = tf("a", "PromptGenericPopupSubtitle SmallTextLight", pZ);
        ZZ.href = Sf.c, ZZ.target = "_blank", ZZ.rel = "noreferrer", ZZ.setAttribute("data-pad-mouse-only", "true"), ZZ.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", ZZ.textContent = Mf("wasmScreens:reportOnDiscord")
      }
      const NZ = tf("div", "PromptGenericPopupBody", pZ);
      document.body.append(aZ);
      const gZ = "fixed" === getComputedStyle(sZ).position;
      gZ || (sZ.style.cssText = Xf.background, GZ.style.cssText += `;${Xf.panel}`, pZ.style.cssText = Xf.content, yZ.style.cssText = Xf.title, rZ.style.cssText += `;${Xf.help}`, NZ.style.cssText = Xf.buttons);
      const IZ = (0, bf.m)({
          id: QZ,
          kind: "popup",
          getRoot: () => sZ,
          close: null,
          memoryKey: null
        }),
        CZ = () => {
          const ZZ = rZ.scrollTop < rZ.scrollHeight - rZ.clientHeight - 4;
          rZ.style.setProperty("-webkit-mask-image", ZZ ? df : ""), rZ.style.setProperty("mask-image", ZZ ? df : "")
        };
      rZ.addEventListener("scroll", CZ, {
        passive: !0
      }), window.addEventListener("resize", CZ);
      const KZ = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(CZ);
      return null === KZ || void 0 === KZ || KZ.observe(rZ), new Promise((QZ => {
        const sZ = ZZ => {
            window.removeEventListener("resize", CZ), null === KZ || void 0 === KZ || KZ.disconnect(), null === fZ || void 0 === fZ || fZ.removeEventListener("abort", GZ), IZ(), aZ.remove(), QZ(ZZ)
          },
          GZ = () => {
            sZ(!1)
          };
        null === fZ || void 0 === fZ || fZ.addEventListener("abort", GZ, {
          once: !0
        });
        const pZ = (ZZ, fZ) => {
          const QZ = tf("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${fZ?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, NZ);
          QZ.type = "button", QZ.setAttribute(fZ ? "data-pad-default-focus" : "data-pad-destructive", "true"), gZ || (QZ.style.cssText = `${Xf.button};${fZ?Xf.confirm:Xf.cancel}`), tf("div", "ButtonClip", QZ), tf("div", "ButtonBody", QZ).textContent = Mf(ZZ), QZ.addEventListener("click", (() => {
            sZ(fZ)
          }))
        };
        null !== ZZ.cancel && pZ(ZZ.cancel, !1), pZ(ZZ.confirm, !0), CZ()
      }))
    }
    var Pf = QZ(13564),
      Uf = QZ(475),
      kf = QZ(164),
      Vf = QZ(2680),
      Df = QZ(3416),
      Yf = QZ(44596),
      Of = QZ(3420);
    const Ff = ["none", "idle", "now"];

    function Tf() {
      const ZZ = () => (0, Df.z)();
      return {
        memoryBytes: () => (0, Df.q)().buffer.byteLength,
        reserveUpFront: fZ => ZZ().lC(fZ),
        reserveAhead: fZ => ZZ().mC(fZ),
        setCeiling: fZ => {
          ZZ().xC(fZ)
        },
        lowWater: () => Ff[ZZ().RC()] ?? "none",
        stats: () => function(ZZ) {
          const fZ = new Uint32Array((0, Df.q)().buffer, ZZ, 17),
            QZ = ZZ => fZ[ZZ] ?? 0,
            aZ = ZZ => ({
              upFront: QZ(ZZ),
              ahead: QZ(ZZ + 1),
              onDemandInFrame: QZ(ZZ + 2),
              onDemand: QZ(ZZ + 3)
            });
          return {
            memoryBytes: QZ(0),
            initialBytes: QZ(1),
            liveBytes: QZ(2),
            peakLiveBytes: QZ(3),
            headroomBytes: QZ(4),
            unusedBytes: QZ(5),
            ceilingBytes: QZ(6),
            reservesRefused: QZ(7),
            grows: aZ(8),
            grownBytes: aZ(12),
            allocationsRefused: QZ(16)
          }
        }(ZZ().wC()),
        takeBallast: () => ZZ().jC(),
        takePressure: () => ZZ().BC()
      }
    }
    var Rf = QZ(8099),
      mf = QZ(6437);
    var lf = QZ(44553),
      xf = QZ(1626),
      wf = QZ(2464),
      jf = QZ(6225),
      Bf = QZ(2671),
      ZQ = QZ(42790),
      fQ = QZ(42747),
      QQ = QZ(42749),
      aQ = QZ(806);
    var sQ = QZ(6704),
      GQ = QZ(44638),
      pQ = QZ(5143),
      yQ = QZ(1514),
      rQ = QZ(1532),
      NQ = QZ(2505),
      gQ = QZ(7301),
      IQ = QZ(7409),
      CQ = QZ(6872),
      KQ = QZ(69),
      vQ = QZ(1024),
      uQ = QZ(2466),
      qQ = QZ(1018),
      zQ = QZ(13466),
      hQ = QZ(1003),
      oQ = QZ(44646),
      nQ = QZ(8376),
      JQ = QZ(43010),
      cQ = QZ(7320),
      bQ = QZ(6314);
    var AQ = QZ(1631);
    const WQ = "webGpuHiddenKillRetry",
      SQ = 144e5;
    var LQ = QZ(44653);

    function eQ(ZZ) {
      let {
        surface: fZ,
        backend: QZ
      } = ZZ;
      const aZ = (sZ = fZ.width, GZ = fZ.height, Math.max(0, sZ) * Math.max(0, GZ) * 8);
      var sZ, GZ;
      if ("webgl" !== QZ && "webgl1" !== QZ) return aZ;
      try {
        var pZ;
        const ZZ = fZ,
          aZ = "webgl" === QZ ? ZZ.getContext("webgl2") : ZZ.getContext("webgl");
        null === aZ || void 0 === aZ || null === (pZ = aZ.getExtension("WEBGL_lose_context")) || void 0 === pZ || pZ.loseContext()
      } catch {}
      return aZ
    }
    var MQ = QZ(7333);

    function XQ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var QZ;
        const aZ = fZ(),
          sZ = ZZ ? aZ.getContext("webgl") : aZ.getContext("webgl2");
        return null !== sZ && (null === (QZ = sZ.getExtension("WEBGL_lose_context")) || void 0 === QZ || QZ.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var dQ = QZ(44660),
      EQ = QZ(44579),
      tQ = QZ(42720);
    const iQ = (HQ = function(ZZ) {
      const fZ = new URLSearchParams(ZZ).get("wasmFill");
      return "any" === fZ || "cores" === fZ ? fZ : null
    }("undefined" === typeof window ? "" : window.location.search), PQ = aQ.c.wasm_fill_any_cores_v1, null !== HQ ? "any" === HQ : "any_cores" === PQ);
    var HQ, PQ;
    const UQ = "[bloxd-wasm-client]",
      kQ = [6e4, 12e4];
    let VQ, DQ = null;

    function YQ(ZZ, fZ) {
      clearTimeout(VQ), DQ = ZZ;
      const QZ = (ZZ, aZ, sZ) => {
        VQ = setTimeout((() => {
          const {
            due: sZ,
            filledBefore: GZ
          } = (0, EQ.b)(), pZ = function(ZZ, fZ, QZ) {
            if (!(0, tQ.b)(iQ)) return "gate";
            const aZ = ZZ.joined();
            return null === aZ ? "no-game" : aZ !== DQ ? "other-game" : ZZ.halted() ? "halted" : fZ > 0 ? null : QZ > 0 ? "filled-before" : "none-listed"
          }(fZ, sZ, GZ);
          if ((0, hZ.logClientMeasurement)("wasm_cache_fill", {
              due: sZ,
              filledBefore: GZ,
              atS: aZ / 1e3
            }, {
              result: null !== pZ && void 0 !== pZ ? pZ : "filling"
            }), null === pZ) {
            console.info(`${UQ} wasm cache fill: downloading ${sZ} module(s) for the HTTP cache, ${aZ/1e3} s after playable`);
            const ZZ = performance.now();
            return void(0, EQ.e)().then((fZ => {
              let {
                downloaded: QZ,
                failed: aZ
              } = fZ;
              const sZ = (0, EQ.b)().due,
                GZ = Math.round(performance.now() - ZZ),
                pZ = aZ > 0 ? "failed" : sZ > 0 ? "left" : "filled";
              (0, hZ.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: QZ,
                failed: aZ,
                left: sZ,
                ms: GZ
              }, {
                result: pZ
              }), console.info(`${UQ} wasm cache fill ${pZ}: ${QZ} downloaded, ${aZ} failed, ${sZ} still due, ${GZ} ms`)
            }))
          }
          const yZ = "gate" === pZ ? void 0 : kQ[ZZ + 1],
            rZ = `${UQ} wasm cache fill skipped: ${pZ}, ${aZ/1e3} s after playable, ${`${sZ} module(s) due, ${GZ} filled before`}${void 0===yZ?"":"; checking again later"}`;
          "none-listed" === pZ || "filled-before" === pZ ? console.info(rZ) : "gate" !== pZ && console.warn(rZ), void 0 !== yZ && QZ(ZZ + 1, yZ, yZ - aZ)
        }), sZ)
      };
      QZ(0, kQ[0], kQ[0])
    }
    var OQ = QZ(42371),
      FQ = QZ(1149);
    const TQ = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var RQ = QZ(8367),
      mQ = QZ(44667);
    class lQ {
      constructor(ZZ, fZ, QZ) {
        this.showView = ZZ, this.holdForAd = fZ, this.render = QZ
      }
      pointerUnlockRequestsChanged() {
        (0, oQ.M)()
      }
      untilPointerLockSettled() {
        return (0, oQ.X)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, oQ.A)())
        }]
      }
      setGameViewShown(ZZ) {
        this.showView(ZZ)
      }
      setGameView(ZZ) {
        (0, mQ.j)(ZZ)
      }
      videoAdHold(ZZ, fZ) {
        this.holdForAd(ZZ, fZ)
      }
      gameRender() {
        return this.render()
      }
    }
    class xQ {
      leave(ZZ) {
        ! function(ZZ) {
          if (null !== (0, KZ.e)().websocketUrl) try {
            (0, RQ.N)().leaveGame(ZZ)
          } finally {
            (0, KZ.s)({
              websocketUrl: null
            })
          }
        }(ZZ)
      }
      isReplay() {
        return !1
      }
    }
    class wQ {
      constructor(ZZ) {
        this.workMs = ZZ
      }
      watchFrameStarts(ZZ) {
        return (0, RQ.p)(ZZ)
      }
      watchFrames(ZZ) {
        return (0, RQ.n)(ZZ)
      }
      watchTicks(ZZ) {
        return (0, RQ.x)(ZZ)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var jQ = QZ(42544),
      BQ = QZ(1762),
      Za = QZ(44672);

    function fa(ZZ) {
      return ZZ >= 0 ? Math.min(1, ZZ) : 0
    }

    function Qa(ZZ, fZ) {
      const {
        fade: QZ
      } = ZZ;
      return null === QZ || fZ - QZ.at >= QZ.ms ? ZZ.volume : QZ.from + (ZZ.volume - QZ.from) * Math.max(0, (fZ - QZ.at) / QZ.ms)
    }

    function aa(ZZ) {
      const fZ = Object.entries(ZZ),
        QZ = new Uint32Array(fZ.length);
      let aZ = 0;
      for (const [pZ, [, yZ]] of fZ.entries()) QZ[pZ] = yZ.length, aZ += yZ.length;
      const sZ = new Float64Array(3 * aZ);
      let GZ = 0;
      for (const [, pZ] of fZ)
        for (const ZZ of pZ) sZ.set(ZZ, GZ), GZ += 3;
      return {
        blocks: fZ.map((ZZ => {
          let [fZ] = ZZ;
          return fZ
        })).join("\0"),
        counts: QZ,
        values: sZ
      }
    }
    class sa {
      constructor(ZZ, fZ) {
        this.core = ZZ, this.warn = fZ, this.latest = 0
      }
      async feed() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ga;
        const fZ = ++this.latest;
        let QZ;
        try {
          QZ = await ZZ()
        } catch (aZ) {
          return void(this.core.isStopped || fZ !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", aZ))
        }
        fZ === this.latest && (this.core.setBlockColours(QZ) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Ga() {
      return aa((await QZ.e(9).then((() => QZ(40079)))).averageColors)
    }
    var pa = QZ(8383),
      ya = QZ(8385),
      ra = QZ(42407),
      Na = QZ(6670),
      ga = QZ(42540),
      Ia = QZ(42356),
      Ca = QZ(467),
      Ka = QZ(10389),
      va = QZ(461),
      ua = QZ(167),
      qa = QZ(42270);
    const za = [3e4, 12e4, 3e5];
    class ha extends Error {}
    const oa = {
      mobTypes: Ca.i,
      vehicleTypes: Ka.b,
      mobAiStates: Ca.h,
      playerPoses: va.m
    };
    var na = QZ(42254),
      Ja = QZ(42276),
      ca = QZ(42302);

    function ba(ZZ) {
      const {
        lost: fZ,
        nowMs: QZ,
        drewAtMs: aZ,
        visibilityChangedAtMs: sZ,
        hidden: GZ,
        animationFrameAtMs: pZ
      } = ZZ;
      let yZ;
      return yZ = GZ ? "hidden" : null === aZ ? "none" : null !== sZ && sZ > aZ ? "shown" : Aa(QZ - aZ), {
        lossCause: void 0 === fZ ? "none" : (0, cQ.o)(!1, fZ.message, "destroyed" === fZ.reason),
        lossStall: yZ,
        lossRaf: null === pZ ? "none" : Aa(QZ - pZ)
      }
    }

    function Aa(ZZ) {
      return String(Math.max(0, Math.round(ZZ)))
    }
    var Wa = QZ(6416),
      Sa = QZ(42048),
      La = QZ(42489);
    const ea = [15, 60, 300, 900, 1800],
      Ma = 4,
      Xa = 100;

    function da(ZZ, fZ) {
      return Math.max(0, Math.floor((fZ - ZZ) / 1e3))
    }

    function Ea(ZZ) {
      return ea.filter((fZ => fZ <= ZZ)).length
    }

    function ta(ZZ) {
      return ZZ
    }

    function ia(ZZ) {
      var fZ;
      return null !== (fZ = ea[Ea(ZZ) - 1]) && void 0 !== fZ ? fZ : 0
    }

    function Ha(ZZ) {
      return Math.round(ZZ / Sa.f)
    }
    var Pa = QZ(42398),
      Ua = QZ(44679),
      ka = QZ(1267),
      Va = QZ(11030),
      Da = QZ(44684),
      Ya = QZ(44693),
      Oa = QZ(3475),
      Fa = QZ(1608);
    const Ta = "Reconnecting";
    class Ra {
      constructor(ZZ) {
        this.hooks = ZZ, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ZZ => {
          ZZ.persisted || this.leave()
        }, this.controller = new Oa.e((fZ => ZZ.reconnect(fZ)), {
          isSessionLive: () => !this.ended && ZZ.isLive(),
          onPhaseChanged: ZZ => {
            this.onPhaseChanged(ZZ)
          },
          onReconnected: fZ => {
            ZZ.onReconnected(fZ)
          },
          onGaveUp: fZ => {
            !this.ended && ZZ.isLive() && ZZ.onGaveUp(this.sessionBased, fZ)
          }
        })
      }
      onInitialInfo(ZZ, fZ) {
        this.graceMs = ZZ, this.sessionBased = fZ
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ZZ) {
        this.ended || this.controller.onConnectionLost(ZZ, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ZZ = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          fZ = this.controller.heldToken;
        this.end(), ZZ && "" !== fZ && this.hooks.releaseSeat(fZ)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ZZ) {
        const fZ = (0, Oa.B)(ZZ);
        fZ !== this.stopped && (this.stopped = fZ, this.hooks.freeze(fZ));
        const QZ = "frozen" === ZZ || "resuming" === ZZ && this.frozen;
        QZ && !this.frozen ? (0, Fa.u)(Ta, {
          overridesPause: !0
        }) : !QZ && this.frozen && (0, Fa.r)(Ta), this.frozen = QZ, this.setListening("connected" !== ZZ), rZ.l.jI(Oa.v, QZ ? "frozen" : ZZ)
      }
      setListening(ZZ) {
        ZZ !== this.listening && (this.listening = ZZ, ZZ ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var ma = QZ(8169),
      la = QZ(4543);
    const xa = la.B.KeysDisabled | la.B.LookFrozen | la.B.ClicksSuppressed,
      wa = Oa.i;
    var ja = (0, Ya.c)("resumingConn");
    class Ba {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ZZ, this.now = fZ, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, ja, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Ra({
          reconnect: ZZ => this.reconnect(ZZ),
          isLive: () => ZZ.isLive(),
          onReconnected: fZ => {
            this.landed = fZ, ZZ.onReconnected(fZ), this.landIfResumed()
          },
          onGaveUp: (fZ, QZ) => {
            this.abortAttempt(), ZZ.onGaveUp(fZ, QZ)
          },
          freeze: fZ => {
            ZZ.kU(fZ), (0, ma.e)(xa, fZ ? xa : 0, "reconnectFreeze")
          },
          releaseSeat: ZZ => {
            this.releaseSeat(ZZ)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Da.b)(this, ja)[ja]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ZZ) {
        let {
          conn: fZ,
          graceMs: QZ,
          sessionBased: aZ,
          replayOffer: sZ
        } = ZZ;
        this.session.onInitialInfo(QZ, aZ), this.isResuming() && (this.initialInfoConn = fZ, this.initialInfoOffer = sZ, this.landIfResumed())
      }
      onResumeComplete(ZZ) {
        0 !== ZZ && (ZZ === (0, Da.b)(this, ja)[ja] ? ((0, Da.b)(this, ja)[ja] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ZZ))
      }
      onDropped(ZZ) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Da.b)(this, ja)[ja] = 0, this.session.onConnectionLost(ZZ)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Da.b)(this, ja)[ja] = 0, this.session.end()
      }
      reconnect(ZZ) {
        const fZ = this.attempt;
        if (null !== fZ && this.awaitingJoinRoom(fZ)) return fZ.result;
        this.abortAttempt();
        const QZ = new AbortController,
          aZ = this.drops,
          sZ = {
            attachedAt: null
          },
          GZ = this.shell.reconnect(ZZ, QZ.signal, (() => {
            sZ.attachedAt = this.now()
          })).then((ZZ => {
            if (this.clearAttempt(pZ), this.drops !== aZ) throw new Error("the resumed room dropped before its attempt settled");
            return ZZ
          }), (ZZ => {
            throw this.clearAttempt(pZ), ZZ
          })),
          pZ = {
            abort: QZ,
            socket: sZ,
            result: GZ
          };
        return this.attempt = pZ, GZ
      }
      clearAttempt(ZZ) {
        this.attempt === ZZ && (this.attempt = null)
      }
      abortAttempt() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const fZ = this.attempt;
        this.attempt = null, null === fZ || void 0 === fZ || fZ.abort.abort(ZZ)
      }
      awaitingJoinRoom(ZZ) {
        const fZ = ZZ.socket.attachedAt;
        return null !== fZ && this.now() - fZ < wa
      }
      releaseSeat(ZZ) {
        const fZ = this.attempt,
          QZ = null !== fZ && this.awaitingJoinRoom(fZ);
        this.abortAttempt(new Qf.m), QZ || this.shell.releaseSeat(ZZ)
      }
      landIfResumed() {
        const ZZ = this.landed;
        if (null !== ZZ && ZZ.conn === this.initialInfoConn) {
          const fZ = this.initialInfoOffer && this.completedEarlyConn !== ZZ.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !fZ) return void this.session.onResumed();
          (0, Da.b)(this, ja)[ja] = ZZ.conn, this.session.onResuming()
        }
      }
    }
    class Zs {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ZZ, this.now = fZ, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ZZ;
          const fZ = this.now(),
            QZ = fZ - this.lastCheckAt <= 2e3;
          this.lastCheckAt = fZ;
          const aZ = "visible" === document.visibilityState;
          !aZ || QZ && this.wasVisible || (this.resumedAt = fZ), this.wasVisible = aZ, aZ && null !== (ZZ = TQ.serverSilenceExcused) && void 0 !== ZZ && ZZ.call(TQ) ? this.lastHeardAt = fZ : aZ && fZ - this.lastHeardAt > 12e3 && fZ - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = fZ(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var fs = QZ(44697);
    var Qs = QZ(42326),
      as = QZ(42321),
      ss = QZ(3085),
      Gs = QZ(2586),
      ps = QZ(7143),
      ys = QZ(42360),
      rs = QZ(8618);

    function Ns(ZZ) {
      let {
        pack: fZ,
        gameSource: QZ
      } = ZZ;
      if (null !== QZ && "" !== QZ) return `game:${QZ}`;
      if (null === fZ) return "default";
      const {
        id: aZ,
        version: sZ
      } = fZ.metaData;
      if (aZ !== ss.r.CUSTOM) return `${aZ}@${sZ}`;
      const GZ = [];
      for (const pZ of [fZ.textureOverrides, fZ.modelOverrides, fZ.animations])
        for (const [ZZ, fZ] of Object.entries(null !== pZ && void 0 !== pZ ? pZ : {})) GZ.push(`${ZZ}:${fZ.length}`);
      return `${aZ}:${(0,Gs.o)(GZ.join())}`
    }
    var gs = QZ(7392),
      Is = QZ(6689),
      Cs = QZ(44703),
      Ks = QZ(1224),
      vs = QZ(6695),
      us = QZ(116),
      qs = QZ(6388),
      zs = QZ(977),
      hs = QZ(6341),
      os = QZ(6380),
      ns = QZ(6356),
      cs = QZ(42725),
      bs = QZ(7436),
      As = QZ(44712);
    const Ws = Object.values(pa.v).reduce(((ZZ, fZ) => ZZ | fZ), 0),
      Ss = {
        [pa.x.LabLow]: Ws,
        [pa.x.Default]: Ws,
        [pa.x.High]: Ws,
        [pa.x.LowPack]: pa.i.LowPack,
        [pa.x.Phone]: pa.i.Phone,
        [pa.x.PhoneLowPack]: pa.i.PhoneLowPack
      };

    function Ls(ZZ) {
      let {
        flagOn: fZ,
        forced: QZ,
        gpuOff: aZ,
        mobile: sZ,
        preset: GZ,
        debug: pZ = !1,
        tier: yZ = null,
        armB: rZ = !1
      } = ZZ;
      if (!(null !== QZ && void 0 !== QZ ? QZ : fZ && !aZ)) return 0;
      let NZ = null === yZ ? function(ZZ, fZ) {
          return ZZ ? "low" === fZ ? pa.x.PhoneLowPack : pa.x.Phone : "low" === fZ ? pa.x.LowPack : "high" === fZ || "ultra" === fZ ? pa.x.High : pa.x.Default
        }(sZ, GZ) : es[yZ],
        gZ = Ss[NZ];
      if (0 === gZ) {
        if (!pZ) return 0;
        NZ = pa.x.LabLow, gZ = Ws
      }
      const IZ = (pZ ? pa.e : 0) | (rZ ? pa.d : 0);
      return (gZ | NZ << pa.m | IZ) >>> 0
    }
    const es = {
      low: pa.x.LabLow,
      default: pa.x.Default,
      high: pa.x.High,
      phone: pa.x.Phone
    };
    var Ms = QZ(39738),
      Xs = QZ(7156),
      ds = QZ(42437),
      Es = QZ(42431),
      ts = QZ(42443);
    const Hs = ya.rb.ChunkRequested | ya.rb.ChunkStored | ya.rb.MeshLanded | ya.rb.PlayerChunk | ya.rb.WorldgenQueued | ya.rb.WorldgenGenerated | ya.rb.PlaceWaitOut | ya.rb.PlacedLateNear | ya.rb.PlacedLateFar;
    var Ps = QZ(6857),
      Us = QZ(43238),
      ks = QZ(4548),
      Vs = QZ(2126),
      Ds = QZ(2237),
      Ys = QZ(1866),
      Os = QZ(5822),
      Fs = QZ(774),
      Ts = QZ(859);
    const Rs = 5,
      ms = 1e4,
      ls = 150,
      xs = ls + 10;
    let ws, Bs = [],
      ZG = 0,
      fG = !1;

    function QG(ZZ, fZ) {
      fG || (fG = !0, document.addEventListener("pointerlockchange", (() => {
        ZG++
      })));
      const QZ = ZG,
        aZ = performance.now();
      clearTimeout(ws), ws = setTimeout((() => {
        const sZ = performance.now();
        sZ - aZ > 2 * ls || !ZZ() || ! function(ZZ) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && ZG === ZZ && !(0, CZ.f)()
        }(QZ) || (Bs = Bs.filter((ZZ => sZ - ZZ < ms)), Bs.length >= Rs || (Bs.push(sZ), window.focus(), fZ()))
      }), ls)
    }
    var aG = QZ(7364);

    function sG(ZZ) {
      const fZ = ZZ instanceof Element && ZZ !== document.body && ZZ !== document.documentElement && !(0, Ds.m)(ZZ) && !ZZ.closest("#root");
      return {
        editable: (0, aG.g)(ZZ),
        outsideView: fZ
      }
    }
    var GG = QZ(1241),
      pG = QZ(6456);

    function yG(ZZ) {
      return ZZ instanceof HTMLIFrameElement && null !== ZZ.closest(`[${pG.g}]`)
    }
    var rG = QZ(4556),
      NG = QZ(8393),
      gG = QZ(6863);
    const IG = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((ZZ => `[role='${ZZ}']:not([aria-disabled='true'])`))].join(", ");
    class CG {
      constructor(ZZ) {
        this.releaseAsk = void 0, this.onPointer = ZZ => {
          (0, oQ.z)() && "mouse" === ZZ.pointerType && ("pointercancel" === ZZ.type ? this.end(!1) : "pointerup" !== ZZ.type && 0 !== ZZ.buttons || this.end(!0))
        }, this.releaseAsk = new gG.e(ZZ)
      }
      press(ZZ) {
        this.end(!1);
        const fZ = function(ZZ) {
          return ZZ instanceof Element && (null !== ZZ.closest(IG) || "pointer" === getComputedStyle(ZZ).cursor)
        }(ZZ);
        return fZ && (0, oQ.U)(!0), fZ
      }
      end(ZZ) {
        this.releaseAsk.cancel(), (0, oQ.z)() && ((0, oQ.U)(!1), ZZ && this.releaseAsk.start())
      }
    }
    var KG = QZ(2275),
      vG = QZ(44716),
      uG = QZ(7606);
    const qG = 1e3 / 72;
    class zG {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ZZ, fZ, QZ) {
        if (null !== this.fell) return null;
        if (!QZ) return this.leftPlay(), null;
        const aZ = this.lastMs;
        if (this.lastMs = ZZ, null === aZ) return null;
        const sZ = ZZ - aZ;
        if (!(sZ > 0) || sZ > 5e3) return this.leftPlay(), this.lastMs = ZZ, null;
        this.started = !0, this.playMs += sZ, this.sinceEnteredMs += sZ, this.windowMs += sZ, this.intervals.push(sZ);
        const GZ = sZ > uG.b,
          pZ = "drawn" !== fZ;
        return this.late += GZ ? 1 : 0, this.undrawn += pZ ? 1 : 0, this.hitches += GZ || pZ ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ZZ = this.intervals.length,
          fZ = hG(this.intervals),
          QZ = this.late / ZZ,
          aZ = this.undrawn / ZZ,
          sZ = fZ <= 20 && this.hitches / ZZ >= .2,
          GZ = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), GZ ? (this.badInRow = sZ ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: fZ,
          lateShare: QZ,
          undrawnShare: aZ
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function hG(ZZ) {
      var fZ;
      const QZ = [...ZZ].sort(((ZZ, fZ) => ZZ - fZ));
      return null !== (fZ = QZ[QZ.length >> 1]) && void 0 !== fZ ? fZ : Number.NaN
    }
    const oG = 1e3,
      nG = {
        look: 1 / 0,
        press: 1 / 0
      };
    let JG = null,
      cG = !1;

    function bG(ZZ, fZ) {
      if (!cG) return;
      null !== JG && JG[fZ ? "lookStamps" : "pressStamps"]++;
      const QZ = fZ ? "look" : "press";
      ZZ < nG[QZ] && (nG[QZ] = ZZ)
    }

    function AG(ZZ, fZ, QZ, aZ) {
      if ("mid_frames" !== fZ) return ZZ;
      const {
        parts: sZ,
        overridden: GZ
      } = (0, ns.k)();
      if (!sZ.has("transfer")) return console.info(`[mid frames] parts ${[...sZ].join(",")||"none"}: no transfer`), ZZ;
      GZ && console.info(`[mid frames] parts ${[...sZ].join(",")}`);
      const pZ = QZ ? aZ ? function() {
        var ZZ;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const fZ = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === fZ || void 0 === fZ || null === (ZZ = fZ.getExtension("WEBGL_lose_context")) || void 0 === ZZ || ZZ.loseContext(), null !== fZ
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== pZ ? (console.info(`[mid frames] none this session: ${pZ}`), ZZ) : ZZ.transferControlToOffscreen()
    }
    class WG {
      constructor() {
        this.element = null
      }
      set(ZZ) {
        if (ZZ === (null !== this.element)) return;
        var fZ;
        if (!ZZ) return null === (fZ = this.element) || void 0 === fZ || fZ.remove(), void(this.element = null);
        const QZ = document.createElement("div");
        QZ.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(QZ), QZ.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = QZ
      }
    }
    class SG {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ZZ, this.sumMs = 0, this.count = 0
      }
      add(ZZ) {
        this.sumMs += ZZ, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ZZ) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class LG {
      constructor(ZZ, fZ, QZ) {
        var aZ, sZ;
        this.arm = ZZ, this.offscreen = fZ, this.host = QZ, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new WG, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, KG.l)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new SG(null === (aZ = this.lagSamples) || void 0 === aZ ? void 0 : aZ.raf), this.lagMid = new SG(null === (sZ = this.lagSamples) || void 0 === sZ ? void 0 : sZ.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new zG, this.drewMid = !1;
        const {
          parts: GZ,
          overridden: pZ
        } = (0, ns.k)();
        this.parts = GZ, this.partsOverridden = pZ, this.since = performance.now(), cG = !0, nG.look = 1 / 0, nG.press = 1 / 0, null !== this.lagSamples && (JG = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ZZ, fZ, QZ, aZ) {
          window.__bloxdMidFrameLag = () => ({
            arm: ZZ,
            offscreen: fZ,
            raf: eG(QZ.raf),
            mid: eG(QZ.mid),
            counts: {
              ...aZ
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, JG))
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
      holds(ZZ, fZ) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ZZ && !(0, vG.f)(oG, fZ)
      }
      animationFrame(ZZ) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ZZ - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ZZ
      }
      afterAnimationFrame(ZZ, fZ, QZ) {
        const aZ = performance.now();
        "drawn" === fZ && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, aZ, !0));
        const sZ = this.host.inGame(),
          GZ = this.fallBackWatch.frame(ZZ, fZ, sZ && !document.hidden);
        if (null !== GZ && this.fallBack(GZ), this.hold.set(this.holds(sZ, aZ)), aZ - this.since >= 6e4 && this.report(aZ), !this.drawsMids) return;
        const pZ = this.intervalMs(),
          yZ = this.skipWhy(sZ, pZ, fZ, aZ - QZ, aZ);
        null === yZ ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ZZ + pZ / 2 - aZ))) : this.skip(yZ)
      }
      fallBack(ZZ) {
        this.clearTimer(),
          function(ZZ, fZ, QZ) {
            (0, hZ.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ZZ.playMs / 1e3),
              median_ms: Math.round(10 * ZZ.medianMs) / 10,
              late_pct: Math.round(100 * ZZ.lateShare),
              undrawn_pct: Math.round(100 * ZZ.undrawnShare)
            }, {
              ...QZ,
              drew: fZ ? "yes" : "no"
            }), (0, uZ.J)({
              value: fZ ? "midfb_drew" : "midfb_shadow",
              playMs: ZZ.playMs
            })
          }(ZZ, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), cG = !1, this.report(performance.now())
      }
      skipWhy(ZZ, fZ, QZ, aZ, sZ) {
        return ZZ ? document.hidden ? "hidden" : (0, vG.f)(oG, sZ) ? "projected" : fZ >= qG && fZ <= 20 ? "paced" === QZ ? "gpu_paced" : Math.max(aZ, this.midCostMs) > fZ / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, vG.f)(oG, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ZZ = performance.now(),
          fZ = this.host.runMid(ZZ);
        switch (this.midCostMs = performance.now() - ZZ, fZ) {
          case pa.jc.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case pa.jc.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case pa.jc.NotDrawn:
            this.skip("not_drawn");
            break;
          case pa.jc.Refused:
            this.skip("refused"), this.countRefusal(ZZ)
        }
      }
      intervalMs() {
        return hG(this.intervals)
      }
      skip(ZZ) {
        var fZ;
        this.skips.set(ZZ, (null !== (fZ = this.skips.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), null !== this.lagSamples && this.count(`skip_${ZZ}`)
      }
      countRefusal(ZZ) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const fZ = this.host.midRefusal(ZZ);
        0 === fZ && this.count("refused_unexplained");
        for (let QZ = 0; QZ < 32; QZ++) fZ & 1 << QZ && this.count(`refused_bit_${QZ}`)
      }
      count(ZZ) {
        var fZ;
        null !== this.lagSamples && null !== JG && (JG[ZZ] = (null !== (fZ = JG[ZZ]) && void 0 !== fZ ? fZ : 0) + 1)
      }
      drew(ZZ, fZ, QZ) {
        const aZ = QZ ? Math.min(nG.look, nG.press) : nG.look;
        aZ !== 1 / 0 && ZZ.add(fZ - aZ), nG.look = 1 / 0, QZ && (nG.press = 1 / 0)
      }
      report(ZZ) {
        var fZ, QZ;
        const aZ = (ZZ - this.since) / 1e3;
        if (0 === this.rafDrawn || aZ <= 0) return void(this.since = ZZ);
        const sZ = this.intervalMs(),
          GZ = {
            seconds: Math.round(aZ),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / aZ * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(sZ) ? Math.round(10 * sZ) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [pZ, yZ] of this.skips) GZ[`skip_${pZ}`] = yZ;
        (0, hZ.logClientMeasurement)("mid_frames", GZ, this.tags), this.since = ZZ, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new SG(null === (fZ = this.lagSamples) || void 0 === fZ ? void 0 : fZ.raf), this.lagMid = new SG(null === (QZ = this.lagSamples) || void 0 === QZ ? void 0 : QZ.mid)
      }
    }

    function eG(ZZ) {
      const fZ = [...ZZ].sort(((ZZ, fZ) => ZZ - fZ)),
        QZ = ZZ => {
          var QZ;
          return 0 === fZ.length ? null : null !== (QZ = fZ[Math.min(fZ.length - 1, Math.ceil(ZZ * fZ.length) - 1)]) && void 0 !== QZ ? QZ : null
        };
      return {
        n: fZ.length,
        p50: QZ(.5),
        p90: QZ(.9),
        p99: QZ(.99)
      }
    }
    const MG = new Set([pa.Ub.KeyDown, pa.Ub.MouseMove, pa.Ub.MouseDown, pa.Ub.Wheel, pa.Ub.TouchStart, pa.Ub.TouchMove]);

    function XG(ZZ) {
      return (ZZ.shiftKey ? pa.nc.Shift : 0) | (ZZ.ctrlKey ? pa.nc.Ctrl : 0) | (ZZ.altKey ? pa.nc.Alt : 0) | (ZZ.metaKey ? pa.nc.Meta : 0) | ("repeat" in ZZ && ZZ.repeat ? pa.nc.Repeat : 0) | (ZZ.isTrusted ? 0 : pa.nc.Untrusted | function(ZZ) {
        try {
          const {
            editable: fZ,
            outsideView: QZ
          } = sG(ZZ.target);
          return (fZ ? pa.nc.UntrustedEditable : 0) | (QZ ? pa.nc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ZZ))
    }

    function dG(ZZ) {
      return "touchOnly" !== (0, Fs.c)() && "function" === typeof ZZ.requestPointerLock && !(0, Ys.h)(navigator.userAgent)
    }

    function EG(ZZ) {
      return 0 === ZZ.button ? ZZ.altKey ? NG.l["Alt+Left Click"] : NG.l.Mouse1 : 1 === ZZ.button ? NG.l.Mouse2 : NG.l.Mouse3
    }

    function tG(ZZ) {
      return 1 === ZZ ? 4 : 2 === ZZ ? 2 : 1 << ZZ
    }
    const iG = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      HG = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      PG = 32768,
      UG = 1,
      kG = 10;

    function VG(ZZ) {
      return Math.min(Math.max(Math.round(ZZ), 0), 65535)
    }

    function DG(ZZ, fZ, QZ) {
      const aZ = function() {
          const ZZ = new AbortController,
            fZ = {
              capture: !0,
              passive: !0,
              signal: ZZ.signal
            };
          let QZ = !1,
            aZ = -1 / 0,
            sZ = !1,
            GZ = !0;
          document.addEventListener("pointerover", (ZZ => {
            "touch" !== ZZ.pointerType && (QZ = yG(ZZ.target), GZ ||= QZ)
          }), fZ);
          const pZ = ZZ => {
            aZ = performance.now(), sZ = ZZ.type.startsWith("touch") || "touch" === ZZ.pointerType
          };
          for (const yZ of pG.c) window.addEventListener(yZ, pZ, fZ);
          return document.addEventListener("visibilitychange", (() => {
            GZ ||= document.hidden
          }), fZ), window.addEventListener("blur", (() => {
            const ZZ = navigator.userActivation,
              fZ = (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isActive) && performance.now() - aZ > pG.i;
            GZ = QZ || sZ || fZ
          }), {
            passive: !0,
            signal: ZZ.signal
          }), {
            tookItself: () => !GZ && document.hasFocus() && yG(document.activeElement),
            stop: () => {
              ZZ.abort(), GZ = !0
            }
          }
        }(),
        sZ = [aZ.stop],
        GZ = (ZZ, fZ, QZ, aZ) => {
          const GZ = ZZ => {
            (0, Ds.o)(ZZ) || QZ(ZZ)
          };
          ZZ.addEventListener(fZ, GZ, aZ), sZ.push((() => {
            ZZ.removeEventListener(fZ, GZ, aZ)
          }))
        },
        pZ = (ZZ, fZ) => {
          sZ.push((0, GG.c)(ZZ, (ZZ => {
            (0, Ds.o)(ZZ) || fZ(ZZ)
          })))
        },
        yZ = {
          capture: !0,
          passive: !0
        },
        rZ = (ZZ, QZ, aZ, sZ, GZ) => (!(0, rG.e)() || !MG.has(ZZ)) && (fZ(ZZ, QZ, aZ, sZ, GZ), !0),
        NZ = () => document.pointerLockElement === ZZ,
        gZ = (0, Ts.c)(),
        IZ = ZZ => {
          ZZ.ctrlKey && QZ.ctrlCombosAreGames() && !(0, ma.d)(ZZ.target) && !(0, Os.d)(ZZ) && ZZ.preventDefault()
        },
        CZ = (ZZ, aZ, sZ) => {
          QZ.inspect(ZZ, aZ, !1), fZ(pa.Ub.KeyUp, aZ, 0, 0, (0, ks.o)(sZ, ZZ.timeStamp)), QZ.keyReleased(aZ)
        },
        KZ = new Map,
        vZ = (ZZ, fZ, QZ) => ZZ[QZ] || ("AltRight" === fZ || "ControlLeft" === fZ) && ZZ.getModifierState("AltGraph"),
        uZ = new Map,
        qZ = () => {
          KZ.clear(), uZ.clear()
        },
        zZ = ZZ => {
          if (ZZ.isTrusted && document.hasFocus())
            for (const [fZ, QZ] of uZ) uZ.delete(fZ), vZ(ZZ, fZ, QZ) || (KZ.delete(fZ), CZ(ZZ, NG.l[fZ], XG(ZZ)))
        };
      ZZ.tabIndex = -1;
      let hZ = 0,
        oZ = 0;
      const nZ = () => {
          const fZ = ZZ.getBoundingClientRect();
          hZ = fZ.left, oZ = fZ.top
        },
        JZ = !QZ.canLock(),
        cZ = JZ && (0, Ys.h)(navigator.userAgent);
      let bZ = "mouse";
      const AZ = () => !NZ() && ("mouse" === bZ || !QZ.touchUiShown()),
        WZ = (ZZ, fZ, QZ) => {
          const aZ = (VG(ZZ.clientX - hZ) | VG(ZZ.clientY - oZ) << 16) >>> 0;
          rZ(pa.Ub.MouseMove, pa.oc.Point, fZ, QZ, aZ)
        },
        SZ = () => {
          QZ.viewShown() && (0, oQ.bb)()
        };
      let LZ = !1,
        eZ = 0;
      const MZ = () => {
        LZ && (LZ = !1, QZ.viewShown() && (0, oQ._)())
      };
      sZ.push((() => {
        clearTimeout(eZ)
      })), GZ(window, "keydown", (ZZ => {
        "Escape" === ZZ.key ? (0, oQ.q)() : ZZ.repeat || (0, ma.d)(ZZ.target) || (LZ = !0, clearTimeout(eZ), eZ = window.setTimeout(MZ, 0))
      }), yZ), GZ(window, "keydown", (ZZ => {
        MZ(), IZ(ZZ), zZ(ZZ);
        const fZ = NG.l[ZZ.code];
        if ("number" !== typeof fZ || !QZ.viewShown()) return;
        const aZ = (0, ma.d)(ZZ.target);
        aZ || !QZ.prevents(fZ) && !iG.has(ZZ.code) || ZZ.preventDefault(), ZZ.repeat || QZ.inspect(ZZ, fZ, !0), rZ(pa.Ub.KeyDown, fZ, 0, 0, (0, ks.o)(XG(ZZ), ZZ.timeStamp)) && KZ.set(ZZ.code, fZ), aZ || QZ.keyPressed(fZ)
      }), {
        capture: !1,
        passive: !1
      }), GZ(window, "keyup", (ZZ => {
        "Escape" === ZZ.key && (0, oQ.s)(), IZ(ZZ), KZ.delete(ZZ.code), uZ.delete(ZZ.code), zZ(ZZ);
        const fZ = NG.l[ZZ.code];
        "number" === typeof fZ && CZ(ZZ, fZ, XG(ZZ))
      }), {
        capture: !0,
        passive: !1
      }), GZ(document, "fullscreenchange", (ZZ => {
        document.fullscreenElement && (0, oQ.A)() && !NZ() && Jf(ZZ), (0, oQ.x)()
      }), {
        passive: !0
      });
      const XZ = ZZ => {
        "mouse" === bZ && AZ() ? WZ(ZZ, ZZ.movementX, ZZ.movementY) : NZ() ? (bG(ZZ.timeStamp, !0), rZ(pa.Ub.MouseMove, pa.oc.Stamped, ZZ.movementX, ZZ.movementY, (0, ks.o)(0, ZZ.timeStamp))) : rZ(pa.Ub.MouseMove, 0, ZZ.movementX, ZZ.movementY, 0)
      };
      let dZ, EZ = !1,
        tZ = null,
        iZ = 0,
        HZ = null;
      const PZ = ZZ => {
          const fZ = HZ;
          return !EZ || !ZZ.isTrusted || (null === fZ || void 0 === fZ ? void 0 : fZ.type) !== ZZ.type || ("mousemove" !== ZZ.type && fZ.button !== ZZ.button || (HZ = null, !1))
        },
        UZ = ZZ => {
          const fZ = dZ;
          return dZ = ZZ.buttons, fZ
        },
        kZ = (ZZ, fZ) => {
          HZ = {
            type: ZZ,
            button: fZ.button
          }
        },
        VZ = ZZ => EZ && ZZ.isTrusted && "mouse" === ZZ.pointerType;
      pZ("mousemove", (ZZ => {
        if (!PZ(ZZ)) return;
        XZ(ZZ);
        const fZ = tZ;
        tZ = null, null !== fZ && ZZ.isTrusted && (fZ.plain && fZ.x === ZZ.movementX && fZ.y === ZZ.movementY ? fZ.locked && NZ() && (0 !== ZZ.movementX || 0 !== ZZ.movementY) && ++iZ >= kG && (EZ = !0) : iZ = 0)
      }));
      let DZ = 0,
        YZ = 0;
      const OZ = [];
      let FZ = 0,
        TZ = !1;
      const RZ = (ZZ, aZ) => {
          var sZ;
          const GZ = aZ <= 2 ? null !== (sZ = OZ[aZ]) && void 0 !== sZ ? sZ : EG(ZZ) : void 0;
          void 0 !== GZ && QZ.inspect(ZZ, GZ, !1), fZ(pa.Ub.MouseUp, aZ, ZZ.clientX, ZZ.clientY, (0, ks.o)(XG(ZZ), ZZ.timeStamp)), void 0 !== GZ && QZ.keyReleased(GZ)
        },
        mZ = (ZZ, fZ, QZ) => {
          const aZ = ZZ.isTrusted && "number" === typeof ZZ.buttons;
          if (QZ && (FZ = aZ && 0 !== (ZZ.buttons & tG(fZ)) ? FZ | 1 << fZ : FZ & ~(1 << fZ)), !aZ) return; - 1 === fZ && 0 !== ZZ.buttons && (TZ = !0);
          const sZ = (YZ | DZ) & FZ;
          if (0 !== sZ && (-1 !== fZ || TZ))
            for (let GZ = 0; sZ >> GZ !== 0; GZ++) {
              const QZ = 1 << GZ;
              GZ !== fZ && 0 !== (sZ & QZ) && 0 === (ZZ.buttons & tG(GZ)) && (FZ &= ~QZ, DZ &= ~QZ, 0 !== (YZ & QZ) && (YZ &= ~QZ, RZ(ZZ, GZ)))
            }
        };
      let lZ = !1,
        xZ = !1;
      const wZ = ZZ => {
          if ((0, rG.e)()) return;
          zZ(ZZ), mZ(ZZ, ZZ.button, !0);
          const aZ = 1 << ZZ.button;
          if (!NZ() && (0, oQ.W)() && (0, oQ.i)() && (xZ = !0, !lZ)) return void(DZ |= aZ);
          DZ &= ~aZ;
          const sZ = ZZ.button <= 2 ? EG(ZZ) : void 0;
          void 0 !== sZ && (OZ[ZZ.button] = sZ, QZ.inspect(ZZ, sZ, !0)), AZ() && WZ(ZZ, 0, 0), fZ(pa.Ub.MouseDown, ZZ.button, ZZ.clientX, ZZ.clientY, (0, ks.o)(XG(ZZ), ZZ.timeStamp)), YZ |= aZ, void 0 !== sZ && QZ.keyPressed(sZ)
        },
        jZ = ZZ => {
          zZ(ZZ), mZ(ZZ, ZZ.button, !1);
          const fZ = 1 << ZZ.button,
            QZ = 0 !== (DZ & ~YZ & fZ);
          DZ &= ~fZ, YZ &= ~fZ, QZ || RZ(ZZ, ZZ.button)
        };
      GZ(ZZ, "mousedown", (ZZ => {
        PZ(ZZ) && wZ(ZZ)
      }), yZ), GZ(window, "mouseup", (ZZ => {
        PZ(ZZ) && jZ(ZZ)
      }), yZ), GZ(ZZ, "contextmenu", (ZZ => {
        ZZ.preventDefault()
      }), {
        passive: !1
      });
      const BZ = ZZ => {
        (NZ() || (0, oQ.y)() && (0, Fa.v)()) && (ZZ.ctrlKey || gZ && !document.fullscreenElement) && ZZ.preventDefault()
      };
      GZ(ZZ, "wheel", (ZZ => {
        BZ(ZZ), zZ(ZZ), mZ(ZZ, -1, !1), rZ(pa.Ub.Wheel, ZZ.deltaMode, ZZ.deltaX, ZZ.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Zf = {
          capture: !0,
          passive: !1
        },
        ff = ZZ => {
          ZZ ? window.addEventListener("wheel", BZ, Zf) : window.removeEventListener("wheel", BZ, Zf)
        };
      ff((0, oQ.y)()), sZ.push((0, oQ.H)(ff)), sZ.push((() => {
        ff(!1)
      }));
      const Qf = new Map,
        af = new Set,
        sf = ZZ => {
          const fZ = "stylus" === ZZ.touchType;
          for (const QZ of Qf.values())
            if (!QZ.touched && (fZ || Math.abs(ZZ.clientX - QZ.x) <= UG && Math.abs(ZZ.clientY - QZ.y) <= UG)) return QZ.touched = !0, !0;
          return !1
        },
        Gf = ZZ => 32767 & ZZ,
        pf = new Set,
        yf = ZZ => QZ => {
          bG(QZ.timeStamp, ZZ === pa.Ub.TouchMove);
          const aZ = (0, ks.o)(XG(QZ), QZ.timeStamp);
          ZZ !== pa.Ub.TouchStart && ZZ !== pa.Ub.TouchMove || ((ZZ, QZ) => {
            const aZ = ZZ.touches;
            if (aZ)
              for (const sZ of pf) {
                let ZZ = !1;
                for (let fZ = 0; fZ < aZ.length && !ZZ; fZ++) ZZ = Gf(aZ[fZ].identifier) === sZ;
                ZZ || (pf.delete(sZ), fZ(pa.Ub.TouchCancel, sZ, 0, 0, QZ))
              }
          })(QZ, aZ);
          const sZ = QZ.changedTouches;
          for (let fZ = 0; fZ < sZ.length; fZ++) {
            const QZ = sZ[fZ];
            if (ZZ === pa.Ub.TouchStart && sf(QZ) && af.add(QZ.identifier), af.has(QZ.identifier)) {
              ZZ !== pa.Ub.TouchEnd && ZZ !== pa.Ub.TouchCancel || af.delete(QZ.identifier);
              continue
            }
            const GZ = Gf(QZ.identifier),
              pZ = rZ(ZZ, GZ, QZ.clientX - hZ, QZ.clientY - oZ, aZ);
            ZZ === pa.Ub.TouchStart ? pZ && pf.add(GZ) : ZZ !== pa.Ub.TouchMove && pf.delete(GZ)
          }
        },
        rf = yf(pa.Ub.TouchStart);
      GZ(ZZ, "touchstart", (ZZ => {
        ZZ.preventDefault(), (0, rG.e)() || (QZ.touchStarting(), rf(ZZ))
      }), {
        passive: !1
      }), GZ(ZZ, "touchmove", yf(pa.Ub.TouchMove), yZ), GZ(ZZ, "touchend", yf(pa.Ub.TouchEnd), yZ), GZ(ZZ, "touchcancel", yf(pa.Ub.TouchCancel), yZ);
      const Nf = ZZ => PG | 32767 & ZZ,
        gf = (ZZ, fZ) => {
          rZ(ZZ, Nf(fZ.pointerId), fZ.clientX - hZ, fZ.clientY - oZ, (0, ks.o)(XG(fZ), fZ.timeStamp))
        },
        If = new CG(SZ);
      GZ(window, "pointerdown", (fZ => {
        fZ.isTrusted && (HZ = null), bZ = fZ.pointerType, "mouse" === fZ.pointerType && (UZ(fZ), fZ.target === ZZ ? If.end(!1) : If.press(fZ.target) || SZ())
      }), yZ), sZ.push((() => {
        If.end(!1)
      })), GZ(ZZ, "pointerdown", (ZZ => {
        "pen" === ZZ.pointerType && 0 === ZZ.button && (0, oQ.y)() && (0, Fa.v)() ? (ZZ.preventDefault(), (0, rG.e)() || (Qf.set(ZZ.pointerId, {
          x: ZZ.clientX,
          y: ZZ.clientY,
          touched: !1
        }), QZ.touchStarting(), gf(pa.Ub.TouchStart, ZZ))) : VZ(ZZ) && (kZ("mousedown", ZZ), wZ(ZZ))
      }), {
        passive: !1
      }), pZ("pointermove", (fZ => {
        if (fZ.isTrusted && (HZ = null), If.onPointer(fZ), bZ = (ZZ => cZ && "touch" === ZZ.pointerType && 0 === ZZ.buttons)(fZ) ? "mouse" : fZ.pointerType, Qf.has(fZ.pointerId) && gf(pa.Ub.TouchMove, fZ), "mouse" !== bZ && AZ() && WZ(fZ, 0, 0), "mouse" !== fZ.pointerType) return;
        const QZ = UZ(fZ);
        if (fZ.button >= 0 && void 0 !== QZ && QZ !== fZ.buttons) {
          if (!VZ(fZ)) return;
          0 === (fZ.buttons & tG(fZ.button)) ? (kZ("mouseup", fZ), jZ(fZ)) : fZ.target === ZZ && (kZ("mousedown", fZ), wZ(fZ))
        } else(ZZ => {
          ZZ.isTrusted && (EZ ? (kZ("mousemove", ZZ), XZ(ZZ)) : JZ || (tZ = {
            x: ZZ.movementX,
            y: ZZ.movementY,
            locked: NZ(),
            plain: -1 === ZZ.button
          }))
        })(fZ)
      })), GZ(window, "pointerup", (ZZ => {
        ZZ.isTrusted && (HZ = null), If.onPointer(ZZ), "mouse" === ZZ.pointerType && UZ(ZZ), Qf.delete(ZZ.pointerId) ? gf(pa.Ub.TouchEnd, ZZ) : VZ(ZZ) && (kZ("mouseup", ZZ), jZ(ZZ))
      }), yZ), GZ(window, "pointercancel", (ZZ => {
        If.onPointer(ZZ), Qf.delete(ZZ.pointerId) && gf(pa.Ub.TouchCancel, ZZ)
      }), yZ);
      let Cf = 0,
        Kf = !1;
      const vf = () => {
          Cf = 0, Kf && QZ.coverHeld() || (nZ(), QZ.resized())
        },
        uf = () => {
          if (Kf && QZ.coverHeld()) return;
          const ZZ = QZ.sizeCanvas();
          null !== ZZ && (Kf = !0, fZ(pa.Ub.Resize, 0, ZZ.cssWidth, ZZ.cssHeight, (0, ks.h)(ZZ.renderScale))), nZ(), QZ.resized(), 0 === Cf && (Cf = requestAnimationFrame(vf))
        };
      GZ(window, "resize", uf, yZ), sZ.push(QZ.watchRenderScale(uf)), sZ.push((() => {
        cancelAnimationFrame(Cf)
      })), GZ(window, "focus", (ZZ => {
        ZZ.isTrusted && (fZ(pa.Ub.Focus, 0, 0, 0, 0), QZ.viewShown() && (0, oQ.bb)())
      }), {
        passive: !0
      });
      const qf = () => {
          (0, oQ.w)(), If.end(!1), DZ = 0
        },
        zf = () => {
          pf.clear(), Qf.clear(), af.clear()
        };
      let hf = 0,
        of = 0;
      GZ(window, "blur", (aZ => {
        qf(), (0, oQ.m)();
        for (const ZZ of KZ.keys()) {
          const fZ = HG.get(ZZ);
          void 0 !== fZ && uZ.set(ZZ, fZ)
        }
        aZ.isTrusted && ((ZZ => {
          for (const [QZ, aZ] of Qf) fZ(pa.Ub.TouchCancel, Nf(QZ), aZ.x, aZ.y, (0, ks.o)(0, ZZ));
          Qf.clear()
        })(aZ.timeStamp), fZ(pa.Ub.Blur, pa.H.KeepTouches, 0, 0, 0)), gZ && aZ.isTrusted && (QG((() => (0, Fa.v)() && QZ.viewShown()), (() => {
          ZZ.focus({
            preventScroll: !0
          })
        })), clearTimeout(of), of = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ZZ of KZ.values()) CZ(aZ, ZZ, 0);
            qZ()
          }
        }), xs)), clearTimeout(hf), hf = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Fa.v)() && QZ.viewShown() && ZZ.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), sZ.push((0, Fa.l)((() => {
        aZ.tookItself() && (0, Fa.v)() && QZ.viewShown() && ZZ.focus({
          preventScroll: !0
        })
      }))), sZ.push((() => {
        clearTimeout(hf), clearTimeout(of), clearTimeout(ws)
      })), gZ && GZ(window, "mousedown", (fZ => {
        fZ.isTrusted && !document.hasFocus() && (0, Fa.v)() && QZ.viewShown() && (window.focus(), ZZ.focus({
          preventScroll: !0
        }))
      }), yZ), GZ(document, "visibilitychange", (() => {
        document.hidden ? (fZ(pa.Ub.Blur, 0, 0, 0, 0), zf()) : document.hasFocus() && fZ(pa.Ub.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), sZ.push((0, rG.j)((() => {
        qf(), fZ(pa.Ub.Blur, pa.H.Release, 0, 0, 0), QZ.keysReleased(), qZ(), YZ = 0, zf(), fZ(pa.Ub.Joystick, 0, 0, 0, 0), document.hasFocus() && fZ(pa.Ub.Focus, 0, 0, 0, 0)
      })));
      const nf = () => JZ && !(0, oQ.y)() ? pa.Tc.Lockless : pa.Tc.Released,
        Jf = ZZ => {
          NZ() && (lZ = !1, xZ = !1), fZ(pa.Ub.PointerLock, NZ() ? pa.Tc.Locked : nf(), 0, 0, 0), (0, oQ.V)(NZ(), null === ZZ || void 0 === ZZ ? void 0 : ZZ.timeStamp)
        };
      return GZ(document, "pointerlockchange", Jf, {
        passive: !0
      }), GZ(document, "pointerlockerror", (() => {
        lZ ||= xZ, xZ = !1, (0, oQ.D)()
      }), {
        passive: !0
      }), JZ && sZ.push((0, oQ.H)((() => {
        fZ(pa.Ub.PointerLock, nf(), 0, 0, 0)
      }))), uf(), fZ(document.hasFocus() ? pa.Ub.Focus : pa.Ub.Blur, 0, 0, 0, 0), Jf(), () => {
        for (const ZZ of sZ.splice(0)) ZZ()
      }
    }
    var YG = QZ(6503),
      OG = QZ(7369),
      FG = QZ(39718),
      TG = QZ(61);
    const RG = new Map(NG.d.map(((ZZ, fZ) => [ZZ, fZ]))),
      mG = ["jump", "primary-fire", "alt-fire"],
      lG = ["primary-fire", "alt-fire"];

    function xG(ZZ) {
      return `${TG.d}${ZZ}`
    }
    const wG = ["forward", "backward", "left", "right", "sprint", "jump"];

    function jG(ZZ) {
      const fZ = [];
      for (const QZ of ZZ) {
        const ZZ = "string" === typeof QZ ? NG.l[QZ] : void 0;
        "number" === typeof ZZ && fZ.push(ZZ)
      }
      return fZ
    }
    class BG {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ZZ, fZ] of Object.entries(NG.h)) this.keys.set(ZZ, fZ);
        this.updateKeySets()
      }
      prevents(ZZ) {
        return this.preventKeys.has(ZZ)
      }
      moves(ZZ) {
        return this.movementKeys.has(ZZ)
      }
      checks(ZZ, fZ) {
        return (fZ ? this.checkedDown : this.checkedUp).has(ZZ)
      }
      sync(ZZ, fZ) {
        for (const [QZ, aZ] of this.keys) {
          const sZ = ZZ(xG(QZ)),
            GZ = Array.isArray(sZ) ? jG(sZ) : NG.h[QZ];
          (GZ.length !== aZ.length || GZ.some(((ZZ, fZ) => ZZ !== aZ[fZ]))) && this.bind(QZ, GZ, fZ)
        }
      }
      bind(ZZ, fZ, QZ) {
        const aZ = RG.get(ZZ);
        if (void 0 !== aZ) {
          QZ(pa.Ub.Binding, 0, 0, 0, aZ | pa.E.Clear << 8);
          for (const GZ of [...fZ, ...null !== (sZ = NG.j[ZZ]) && void 0 !== sZ ? sZ : []]) {
            var sZ;
            QZ(pa.Ub.Binding, GZ, 0, 0, aZ | pa.E.Add << 8)
          }
          this.keys.set(ZZ, fZ), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const aZ of NG.p)
          for (const fZ of null !== (ZZ = this.keys.get(NG.d[aZ])) && void 0 !== ZZ ? ZZ : []) {
            var ZZ;
            this.preventKeys.add(fZ)
          }
        this.movementKeys.clear();
        for (const aZ of wG)
          for (const ZZ of null !== (fZ = this.keys.get(aZ)) && void 0 !== fZ ? fZ : []) {
            var fZ;
            this.movementKeys.add(ZZ)
          }
        for (const [aZ, sZ] of [
            [this.checkedDown, mG],
            [this.checkedUp, lG]
          ]) {
          aZ.clear();
          for (const ZZ of sZ)
            for (const fZ of null !== (QZ = this.keys.get(ZZ)) && void 0 !== QZ ? QZ : []) {
              var QZ;
              aZ.add(fZ)
            }
        }
      }
    }
    var Zp = QZ(8389),
      fp = QZ(42878);
    const Qp = "[bloxd-wasm-client]";
    let ap = null;

    function sp(ZZ, fZ) {
      ap && fZ.writePendingInput() && ap.push(function(ZZ, fZ) {
        let QZ = "";
        for (const aZ of fZ) QZ += aZ.toString(16).padStart(2, "0");
        return QZ ? `${ZZ} ${QZ}` : String(ZZ)
      }(ZZ, fZ.rings.input.written()))
    }
    const Gp = [];

    function pp(ZZ, fZ, QZ, aZ) {
      ZZ === pa.xb.InputAction && aZ === pa.Nb && Gp.push(fZ.getUint32(QZ, !0))
    }
    var yp = QZ(44718),
      rp = QZ(42347);
    const Np = 6e4,
      gp = 3e5;
    var Ip = QZ(7038);
    var Cp = QZ(42477),
      Kp = QZ(44724),
      vp = QZ(9);

    function qp(ZZ, fZ) {
      const QZ = vp.fb.encode(fZ);
      ! function(ZZ, fZ) {
        let QZ = fZ >= 0 ? 2 * fZ : 2 * -fZ - 1;
        for (; QZ >= 128;) ZZ.push(QZ % 128 | 128), QZ = Math.floor(QZ / 128);
        ZZ.push(QZ)
      }(ZZ, QZ.length);
      for (const aZ of QZ) ZZ.push(aZ)
    }
    let zp, hp, op;
    (() => {
      const ZZ = [0, "q", "length", null, "resolv", "e", "then", "postCo", "okies", 3, 7, "f", 51, "c", 4, 1, 8, 5, 233, "a", 2, 58, void 0, 66, 16, 155, !1, 237, "b", !0, 211, 19, 33554432, 67108864, "Block ", "image "];

      function fZ() {}
      const aZ = (ZZ[0], vp[ZZ[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        sZ = (ZZ[0], vp[ZZ[1]])("QkFCWUxPTg=="),
        GZ = (ZZ[0], vp[ZZ[1]])("QW5kZXNpdGU="),
        pZ = (ZZ[0], vp[ZZ[1]])("U21vb3RoIEdyYW5pdGU="),
        yZ = (ZZ[0], vp[ZZ[1]])("RGlvcml0ZQ=="),
        rZ = async (aZ, sZ, GZ, pZ) => {
          "ONlxnP0" in fZ && function(...fZ) {
            fZ[ZZ[2]] = ZZ[0]
          }();
          const [{
            clientSideServerUrls: yZ
          }, {
            HttpPayloadType: rZ,
            postJsonWithMetricsCookiesAndCustomResponse: NZ
          }] = await Promise.all([Promise[ZZ[4] + ZZ[5]]()[ZZ[6]]((() => QZ(1514))), Promise[ZZ[4] + ZZ[5]]()[ZZ[6]]((() => QZ(1428)))]), gZ = yZ.getHttpUrlFromWebSocketUrl(aZ.endpoint), IZ = aZ[ZZ[7] + ZZ[8]] === ZZ[3] ? ZZ[22] : await aZ[ZZ[7] + ZZ[8]]();
          await NZ("" + gZ + sZ, GZ, {
            retries: pZ
          }, rZ.blob, IZ)
        };
      zp = async (QZ, aZ) => {
        const sZ = function(ZZ, fZ, QZ, aZ) {
          const sZ = [];
          qp(sZ, ZZ), qp(sZ, fZ), qp(sZ, QZ);
          for (const GZ of aZ) sZ.push(GZ);
          return sZ
        }(QZ.game, QZ.lobby, QZ.sessionId, aZ);
        try {
          function GZ(...fZ) {
            fZ[ZZ[2]] = ZZ[0];
            const QZ = require("path"),
              {
                version: aZ
              } = require("../../package"),
              {
                version: sZ
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: GZ
              } = require("@redacted/components/package"),
              {
                sdkVersion: pZ
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), QZ.resolve(__dirname, "../redacted.js")
          }
          "CxtomT" in fZ && GZ(), await rZ(QZ, "/persisted/keep-alive", {
            type: "BI",
            data: sZ
          }, ZZ[9])
        } catch (pZ) {
          function NZ(...fZ) {
            gZ(fZ[ZZ[2]] = ZZ[0], fZ[ZZ[19]] = function(...fZ) {
              for (gZ(fZ[ZZ[2]] = ZZ[15], fZ[-ZZ[18]] = ZZ[0], fZ[-ZZ[12]] = {}, fZ[ZZ[13]] = ZZ[0], fZ[ZZ[14]] = ZZ[0], fZ[ZZ[17]] = ZZ[0], fZ[ZZ[11]] = fZ[ZZ[0]].length), fZ[ZZ[10]] = ZZ[0]; fZ[ZZ[10]] < fZ[ZZ[11]]; fZ[ZZ[10]]++) {
                for (gZ(fZ[-ZZ[12]] = {}, fZ[ZZ[13]] = ZZ[0], fZ[ZZ[14]] = ZZ[15]), fZ[ZZ[16]] = fZ[ZZ[10]] + ZZ[15]; fZ[ZZ[16]] < fZ[ZZ[11]]; fZ[ZZ[16]]++) fZ[ZZ[0]][fZ[ZZ[10]]].x !== fZ[ZZ[0]][fZ[ZZ[16]]].x || fZ[ZZ[0]][fZ[ZZ[10]]].y !== fZ[ZZ[0]][fZ[ZZ[16]]].y ? (fZ[ZZ[0]][fZ[ZZ[10]]].y === fZ[ZZ[0]][fZ[ZZ[16]]].y ? fZ[ZZ[17]] = Number.MAX_SAFE_INTEGER : fZ[ZZ[17]] = (fZ[ZZ[0]][fZ[ZZ[10]]].x - fZ[ZZ[0]][fZ[ZZ[16]]].x) / (fZ[ZZ[0]][fZ[ZZ[10]]].y - fZ[ZZ[0]][fZ[ZZ[16]]].y), fZ[-ZZ[12]][fZ[ZZ[17]]] || (fZ[-ZZ[12]][fZ[ZZ[17]]] = ZZ[0]), gZ(fZ[-ZZ[12]][fZ[ZZ[17]]]++, fZ[ZZ[13]] = Math.max(fZ[ZZ[13]], fZ[-ZZ[12]][fZ[ZZ[17]]]))) : fZ[ZZ[14]]++;
                gZ(fZ[ZZ[13]] += fZ[ZZ[14]], fZ[-ZZ[18]] = Math.max(fZ[-ZZ[18]], fZ[ZZ[13]]))
              }
              return fZ[-ZZ[18]]
            }, console.log(fZ[ZZ[19]]))
          }
          "__elwZC" in fZ && NZ(), console.warn(pZ)
        }
      };
      const NZ = (...QZ) => (QZ[ZZ[2]] = ZZ[20], "r2SP8V" in fZ && function(...fZ) {
        fZ[ZZ[2]] = ZZ[0]
      }(), Object.getOwnPropertyDescriptor(QZ[ZZ[0]], QZ[ZZ[15]]));

      function gZ() {
        gZ = function() {}
      }
      hp = () => {
        if ((ZZ[0], vp.F)(), NZ(navigator, aZ) !== ZZ[22]) return GZ;
        if (NZ(window, sZ) === ZZ[22]) {
          function QZ(...fZ) {
            gZ(fZ[ZZ[2]] = ZZ[0], fZ[-ZZ[27]] = function(...QZ) {
              return gZ(QZ[ZZ[2]] = ZZ[15], QZ[ZZ[15]] = []), (QZ[ZZ[0]] === ZZ[15] || QZ[ZZ[0]] >= ZZ[14]) && fZ[-ZZ[23]](QZ[ZZ[15]], [], QZ[ZZ[0]], ZZ[0]), QZ[ZZ[15]]
            }, fZ[-ZZ[23]] = function(...QZ) {
              for (QZ[ZZ[2]] = ZZ[14], QZ[ZZ[19]] = QZ[ZZ[9]]; QZ[ZZ[19]] < QZ[ZZ[20]]; QZ[ZZ[19]]++) {
                if (QZ[ZZ[15]].length !== QZ[ZZ[19]]) return;
                for (QZ[ZZ[17]] = ZZ[0]; QZ[ZZ[17]] < QZ[ZZ[20]]; QZ[ZZ[17]]++) fZ[-ZZ[25]](QZ[ZZ[15]], [QZ[ZZ[19]], QZ[ZZ[17]]]) && (gZ(QZ[ZZ[15]].push([QZ[ZZ[19]], QZ[ZZ[17]]]), fZ[-ZZ[23]](QZ[ZZ[0]], QZ[ZZ[15]], QZ[ZZ[20]], QZ[ZZ[19]] + ZZ[15])), QZ[ZZ[15]].length === QZ[ZZ[20]] && QZ[ZZ[0]].push(fZ[ZZ[24]](QZ[ZZ[15]])), QZ[ZZ[15]].pop())
              }
            }, fZ[ZZ[24]] = function(fZ) {
              var QZ, aZ, sZ = [];
              for (QZ = fZ.length, aZ = ZZ[0]; aZ < QZ; aZ++) {
                var GZ;
                for (sZ[aZ] = "", GZ = ZZ[0]; GZ < QZ; GZ++) sZ[aZ] += fZ[aZ][ZZ[15]] === GZ ? "Q" : "."
              }
              return sZ
            }, fZ[-ZZ[25]] = function(...fZ) {
              for (gZ(fZ[ZZ[2]] = ZZ[20], fZ[ZZ[19]] = fZ[ZZ[0]].length), fZ[ZZ[9]] = ZZ[0]; fZ[ZZ[9]] < fZ[ZZ[19]]; fZ[ZZ[9]]++) {
                if (fZ[ZZ[0]][fZ[ZZ[9]]][ZZ[0]] === fZ[ZZ[15]][ZZ[0]] || fZ[ZZ[0]][fZ[ZZ[9]]][ZZ[15]] === fZ[ZZ[15]][ZZ[15]]) return ZZ[26];
                if (Math.abs((fZ[ZZ[0]][fZ[ZZ[9]]][ZZ[0]] - fZ[ZZ[15]][ZZ[0]]) / (fZ[ZZ[0]][fZ[ZZ[9]]][ZZ[15]] - fZ[ZZ[15]][ZZ[15]])) === ZZ[15]) return ZZ[26]
              }
              return ZZ[29]
            }, console.log(fZ[-ZZ[27]]))
          }
          return "yMLCnq" in fZ && QZ(), pZ
        }
        return yZ
      }, op = async aZ => {
        "pHRGyzm" in fZ && function(...fZ) {
          gZ(fZ[ZZ[2]] = ZZ[0], fZ[-ZZ[31]] = function(...QZ) {
            return QZ[ZZ[2]] = ZZ[20], fZ[ZZ[28]]({}, QZ[ZZ[0]], QZ[ZZ[15]])
          }, fZ[ZZ[28]] = function(...QZ) {
            if (gZ(QZ[ZZ[2]] = ZZ[9], QZ[ZZ[19]] = {}), QZ[ZZ[0]][QZ[ZZ[15]] + QZ[ZZ[20]]] !== ZZ[22]) return QZ[ZZ[0]][QZ[ZZ[15]] + QZ[ZZ[20]]];
            if (QZ[ZZ[15]] === QZ[ZZ[20]]) return ZZ[29];
            for (QZ[ZZ[14]] = ZZ[0]; QZ[ZZ[14]] < QZ[ZZ[15]].length; QZ[ZZ[14]]++) QZ[ZZ[19]][QZ[ZZ[15]][QZ[ZZ[14]]]] === ZZ[22] && (QZ[ZZ[19]][QZ[ZZ[15]][QZ[ZZ[14]]]] = ZZ[0]), QZ[ZZ[19]][QZ[ZZ[20]][QZ[ZZ[14]]]] === ZZ[22] && (QZ[ZZ[19]][QZ[ZZ[20]][QZ[ZZ[14]]]] = ZZ[0]), gZ(QZ[ZZ[19]][QZ[ZZ[15]][QZ[ZZ[14]]]]++, QZ[ZZ[19]][QZ[ZZ[20]][QZ[ZZ[14]]]]--);
            for (QZ[ZZ[17]] in QZ[ZZ[19]])
              if (QZ[ZZ[19]][QZ[ZZ[17]]] !== ZZ[0]) return QZ[ZZ[0]][QZ[ZZ[15]] + QZ[ZZ[20]]] = ZZ[26], ZZ[26];
            for (QZ[ZZ[30]] = ZZ[15]; QZ[ZZ[30]] < QZ[ZZ[15]].length; QZ[ZZ[30]]++)
              if (fZ[ZZ[28]](QZ[ZZ[0]], QZ[ZZ[15]].substr(ZZ[0], QZ[ZZ[30]]), QZ[ZZ[20]].substr(ZZ[0], QZ[ZZ[30]])) && fZ[ZZ[28]](QZ[ZZ[0]], QZ[ZZ[15]].substr(QZ[ZZ[30]]), QZ[ZZ[20]].substr(QZ[ZZ[30]])) || fZ[ZZ[28]](QZ[ZZ[0]], QZ[ZZ[15]].substr(ZZ[0], QZ[ZZ[30]]), QZ[ZZ[20]].substr(QZ[ZZ[20]].length - QZ[ZZ[30]])) && fZ[ZZ[28]](QZ[ZZ[0]], QZ[ZZ[15]].substr(QZ[ZZ[30]]), QZ[ZZ[20]].substr(ZZ[0], QZ[ZZ[20]].length - QZ[ZZ[30]]))) return QZ[ZZ[0]][QZ[ZZ[15]] + QZ[ZZ[20]]] = ZZ[29], ZZ[29];
            return QZ[ZZ[0]][QZ[ZZ[15]] + QZ[ZZ[20]]] = ZZ[26], ZZ[26]
          }, console.log(fZ[-ZZ[31]]))
        }();
        try {
          function sZ() {
            function fZ(...fZ) {
              return fZ[ZZ[2]] = ZZ[15], fZ[ZZ[0]][ZZ[15]] * ZZ[33] + (fZ[ZZ[0]][ZZ[0]] < ZZ[0] ? ZZ[32] | fZ[ZZ[0]][ZZ[0]] : fZ[ZZ[0]][ZZ[0]])
            }

            function QZ(...fZ) {
              switch (fZ[ZZ[2]] = ZZ[15], ((fZ[ZZ[0]] & ZZ[32]) !== ZZ[0]) * ZZ[15] + (fZ[ZZ[0]] < ZZ[0]) * ZZ[20]) {
                case ZZ[0]:
                  return [fZ[ZZ[0]] % ZZ[32], Math.trunc(fZ[ZZ[0]] / ZZ[33])];
                case ZZ[15]:
                  return [fZ[ZZ[0]] % ZZ[32] - ZZ[32], Math.trunc(fZ[ZZ[0]] / ZZ[33]) + ZZ[15]];
                case ZZ[20]:
                  return [((fZ[ZZ[0]] + ZZ[32]) % ZZ[32] + ZZ[32]) % ZZ[32], Math.round(fZ[ZZ[0]] / ZZ[33])];
                case ZZ[9]:
                  return [fZ[ZZ[0]] % ZZ[32], Math.trunc(fZ[ZZ[0]] / ZZ[33])]
              }
            }
            let aZ = fZ([ZZ[20], ZZ[14]]),
              sZ = fZ([ZZ[15], ZZ[20]]),
              GZ = aZ + sZ,
              pZ = GZ - sZ,
              yZ = pZ * ZZ[20],
              rZ = yZ / ZZ[20];
            gZ(console.log(QZ(GZ)), console.log(QZ(pZ)), console.log(QZ(yZ)), console.log(QZ(rZ)))
          }
          "KTqZyEZ" in fZ && sZ();
          const GZ = hp(),
            {
              retryTransientHttpFailures: pZ
            } = await Promise[ZZ[4] + ZZ[5]]()[ZZ[6]]((() => QZ(2374)));
          await pZ(ZZ[34] + ZZ[35] + "post", (() => rZ(aZ, "/images/" + GZ + ".png", {
            block: GZ
          }, ZZ[0])), 8e3)
        } catch (yZ) {
          console.error(ZZ[34] + ZZ[35] + "post failed:", yZ)
        }
      }
    })();
    var np = QZ(44629);
    const Jp = 1e3 * np.d.seatReservationSeconds - 3e3;
    class cp {
      constructor(ZZ) {
        var fZ, QZ, aZ, sZ;
        let GZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (fZ = GZ.wallNow) && void 0 !== fZ ? fZ : Date.now, this.monoNow = null !== (QZ = GZ.monoNow) && void 0 !== QZ ? QZ : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (aZ = GZ.sleep) && void 0 !== aZ ? aZ : NQ.d, this.follow = new rQ.e(GZ.signal);
        const pZ = null !== (sZ = GZ.fetch) && void 0 !== sZ ? sZ : fetch;
        this.seat = (0, fs.h)(ZZ.endpoint, ZZ.roomName, ZZ.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ZZ, fZ) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), pZ(ZZ, fZ)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((ZZ => {
          this.follow.unfollow(), this.request = "answered", this.answer = ZZ, this.answeredAt = {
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
      async take(ZZ) {
        if ("rematched" === this.use) return;
        (0, rQ.u)(ZZ);
        const fZ = "pending" !== this.request,
          QZ = () => {
            this.abort((0, rQ.h)(ZZ))
          };
        let aZ;
        null === ZZ || void 0 === ZZ || ZZ.addEventListener("abort", QZ, {
          once: !0
        });
        try {
          aZ = await this.seat
        } catch (sZ) {
          if ((0, rQ.u)(ZZ), !fZ) throw sZ;
          return void(this.use = "lost")
        } finally {
          null === ZZ || void 0 === ZZ || ZZ.removeEventListener("abort", QZ)
        }
        if ((0, rQ.u)(ZZ), !(this.ageMs() > Jp)) return this.use = "taken", aZ;
        this.use = "renewed"
      }
      async reserveInstead(ZZ, fZ) {
        try {
          return await ZZ()
        } catch (QZ) {
          const sZ = this.holdLeftMs();
          if (!(QZ instanceof Qf.k) || QZ.code !== aZ.d.duplicateLobbyNameError.code || 0 === sZ) throw QZ;
          return await this.sleep(sZ + 500, fZ), ZZ()
        }
      }
      release() {
        const {
          request: ZZ,
          use: fZ
        } = this, QZ = this.holdsNoSeat();
        return this.abort(), "taken" === fZ || QZ ? null : {
          unused: "unused" === fZ ? "abandoned" : fZ,
          answered: "answered" === ZZ,
          cW: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ZZ;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const fZ = null !== (ZZ = this.answeredAt) && void 0 !== ZZ ? ZZ : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          QZ = Math.max(this.wallNow() - fZ.wall, this.monoNow() - fZ.mono);
        return Math.max(0, 1e3 * np.d.seatReservationSeconds - QZ)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ZZ) {
        (0, rQ.l)(this.follow.controller, ZZ)
      }
    }
    var bp = QZ(42053),
      Ap = QZ(44726);
    const Wp = [0, 1e3, 4e3],
      Sp = Wp.length,
      Lp = new Uint8Array(0);
    class ep {
      constructor(ZZ) {
        if (this.options = ZZ, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ZZ.module) return this.stopped = !0, void ZZ.fail("no wasm module for the meshing workers");
        ZZ.loadWorkers().then((ZZ => {
          if (this.stopped) return;
          const {
            count: fZ
          } = ZZ;
          this.workers = ZZ;
          for (let QZ = 0; QZ < fZ; QZ++) this.slots.push({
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
          for (let QZ = 0; QZ < fZ; QZ++) this.start(QZ)
        }), (ZZ => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ZZ))
        }))
      }
      take(ZZ, fZ, QZ) {
        const aZ = this.slots[fZ];
        if (ZZ === pa.le.Retire) return void(aZ && !aZ.gone && (this.endWorker(fZ), aZ.started = !1, this.giveUp(fZ, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const sZ = null === aZ || void 0 === aZ ? void 0 : aZ.worker;
        if (!sZ || !aZ.started) return;
        const GZ = QZ.byteLength;
        let pZ = null;
        ZZ === pa.le.Mesh && aZ.heapRetries > 0 && (aZ.heapRetries--, pZ = this.pooled(GZ, !0)), pZ ??= this.buffer(GZ), new Uint8Array(pZ, 0, GZ).set(QZ), sZ.postMessage({
          type: "job",
          kind: ZZ,
          bytes: pZ,
          len: GZ
        }, [pZ])
      }
      takeFailedMeshJobs() {
        const ZZ = this.failedJobs;
        return this.failedJobs = 0, ZZ
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ZZ = 0; ZZ < this.slots.length; ZZ++) {
          const fZ = this.slots[ZZ];
          Xp(fZ), fZ.startsWithoutResult = 0, fZ.trapsWithoutResult = 0, null !== fZ.worker && (this.endWorker(ZZ), this.tellLost(ZZ))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ZZ = 0; ZZ < this.slots.length; ZZ++) this.start(ZZ)
        }
      }
      stop() {
        this.stopped = !0;
        for (const fZ of this.slots) {
          var ZZ;
          Mp(fZ), Xp(fZ), null === (ZZ = fZ.worker) || void 0 === ZZ || ZZ.terminate(), fZ.worker = null, fZ.started = !1
        }
      }
      start(ZZ) {
        const fZ = this.slots[ZZ];
        Xp(fZ);
        const {
          module: QZ
        } = this.options, {
          workers: aZ
        } = this;
        if (this.stopped || this.resting || fZ.gone || null === QZ || null === aZ) return;
        if (fZ.startsWithoutResult >= Sp) return void this.giveUp(ZZ, `failed to start ${Sp} times in a row`, "no meshing worker would start");
        let sZ;
        fZ.startsWithoutResult++;
        try {
          sZ = aZ.create()
        } catch (GZ) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} did not start`, GZ), void this.failStart(ZZ, `it did not start: ${(0,bp.g)(GZ)}`)
        }
        fZ.worker = sZ, sZ.onmessage = QZ => {
          let {
            data: aZ
          } = QZ;
          fZ.worker === sZ && this.onReply(ZZ, aZ)
        }, sZ.onmessageerror = () => {
          fZ.worker === sZ && this.lose(ZZ, "a reply could not be read")
        }, sZ.onerror = QZ => {
          QZ.preventDefault(), fZ.worker === sZ && this.lose(ZZ, QZ.message || "its script failed")
        };
        try {
          sZ.postMessage({
            type: "start",
            module: QZ,
            maxKeptLightStates: aZ.maxKeptLightStates
          })
        } catch (GZ) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} could not be sent the module`, GZ), sZ.terminate(), fZ.worker = null, void this.failStart(ZZ, `it could not be sent the module: ${(0,bp.g)(GZ)}`)
        }
        fZ.watch = new Ap.f(Ap.b, (fZ => {
          this.lose(ZZ, (0, Ap.i)(fZ), (() => {
            this.options.onStartTimeout(fZ)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ZZ, fZ) {
        const QZ = this.slots[ZZ];
        switch (fZ.type) {
          case "started":
            Mp(QZ), QZ.started = !0, this.options.write(0, pa.ke.WorkerStarted, 0, ZZ, 0, Lp);
            break;
          case "lost":
            this.lose(ZZ, fZ.reason);
            break;
          case "memory":
            var aZ, sZ;
            null === (aZ = (sZ = this.options).onMemoryStats) || void 0 === aZ || aZ.call(sZ, ZZ, fZ.stats);
            break;
          case "result": {
            const aZ = fZ.status === pa.Vb.Trapped;
            if (0 !== fZ.jobId) {
              if (aZ) this.countFailedJob(fZ.outOfMemory, "light_trap", fZ.trap);
              else if (QZ.startsWithoutResult = 0, QZ.trapsWithoutResult = 0, fZ.status === pa.Vb.Refused) {
                const QZ = function(ZZ) {
                  if (ZZ.byteLength < 32) return "(no reason)";
                  const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength),
                    QZ = Math.min(fZ.getUint32(28, !0), ZZ.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ZZ.subarray(32, 32 + QZ)).slice(0, 200)
                }(new Uint8Array(fZ.bytes, 0, fZ.len));
                this.countFailedJob(ga.b.test(QZ), "light_refused_input", QZ), this.logRefusal(ZZ, QZ)
              }
              fZ.status === pa.Vb.HeapRefused && (QZ.heapRetries = Math.min(QZ.heapRetries + 1, 4), this.logHeapRefusal(ZZ))
            }
            if (this.options.write(fZ.jobId, pa.ke.JobResult, fZ.status, ZZ, fZ.workerUs, new Uint8Array(fZ.bytes, 0, fZ.len)), this.recycle(fZ.bytes), fZ.spare && this.recycle(fZ.spare), !aZ) break;
            if (QZ.startsWithoutResult = 0, 0 === fZ.jobId) {
              this.lose(ZZ, `the tables trapped its wasm: ${fZ.trap}`);
              break
            }
            QZ.trapsWithoutResult++;
            const sZ = QZ.trapsWithoutResult > 6;
            QZ.gone ||= sZ, this.lose(ZZ, `a job trapped its wasm: ${fZ.trap}`), sZ && this.giveUp(ZZ, `trapped ${QZ.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ZZ, fZ, QZ) {
        if (ZZ) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(fZ) || (this.faultsReported.add(fZ), this.options.onLightFault(fZ, QZ));
        this.failedJobs++
      }
      logRefusal(ZZ, fZ) {
        var QZ;
        !this.refusals.has(fZ) && this.refusals.size >= 16 && (fZ = "(other reasons)");
        const aZ = (null !== (QZ = this.refusals.get(fZ)) && void 0 !== QZ ? QZ : 0) + 1;
        this.refusals.set(fZ, aZ), (0, Gs.p)(aZ) && console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} refused a chunk (${aZ} so far for this reason): ${fZ}`)
      }
      logHeapRefusal(ZZ) {
        this.heapRefusals++, (0, Gs.p)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ZZ, fZ, QZ) {
        const aZ = this.slots[ZZ];
        if (Xp(aZ), aZ.gone = !0, aZ.goneFor = {
            why: fZ,
            failure: QZ
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} ${fZ}: giving up on it`), this.slots.every((ZZ => ZZ.gone))) {
          this.stop();
          const ZZ = new Set(this.slots.map((ZZ => {
              var fZ;
              return null === (fZ = ZZ.goneFor) || void 0 === fZ ? void 0 : fZ.failure
            }))),
            fZ = this.slots.map(((ZZ, fZ) => {
              var QZ, aZ;
              return `worker ${fZ} ${null!==(QZ=null===(aZ=ZZ.goneFor)||void 0===aZ?void 0:aZ.why)&&void 0!==QZ?QZ:"went"}`
            })),
            sZ = 1 === ZZ.size ? QZ : `no meshing worker is left (${fZ.join(", ")})`;
          this.options.fail(null === aZ.lastLoss ? sZ : `${sZ} (last loss: ${aZ.lastLoss})`)
        }
      }
      lose(ZZ, fZ, QZ) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ZZ} was lost: ${fZ}`), this.endWorker(ZZ), this.slots[ZZ].lastLoss = fZ, this.stopped || (QZ ? QZ() : this.options.onWorkerLost(fZ), this.tellLost(ZZ), this.restart(ZZ))
      }
      failStart(ZZ, fZ) {
        this.slots[ZZ].lastLoss = fZ, this.options.onWorkerLost(fZ), this.restart(ZZ)
      }
      restart(ZZ) {
        const fZ = this.slots[ZZ],
          QZ = fZ.startsWithoutResult,
          aZ = QZ < Wp.length ? Wp[QZ] : 0;
        0 !== aZ ? fZ.restartTimer = setTimeout((() => {
          fZ.restartTimer = null, this.start(ZZ)
        }), aZ) : this.start(ZZ)
      }
      endWorker(ZZ) {
        var fZ, QZ, aZ;
        const sZ = this.slots[ZZ];
        Mp(sZ), null === (fZ = sZ.worker) || void 0 === fZ || fZ.terminate(), sZ.worker = null, sZ.heapRetries = 0, null === (QZ = (aZ = this.options).onMemoryGone) || void 0 === QZ || QZ.call(aZ, ZZ)
      }
      tellLost(ZZ) {
        const fZ = this.slots[ZZ];
        fZ.started && (fZ.started = !1, this.options.write(0, pa.ke.WorkerLost, 0, ZZ, 0, Lp))
      }
      buffer(ZZ) {
        var fZ;
        return null !== (fZ = this.pooled(ZZ)) && void 0 !== fZ ? fZ : new ArrayBuffer(Math.max(16384, ZZ))
      }
      pooled(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = -1;
        for (let sZ = 0; sZ < this.pool.length; sZ++) {
          const aZ = this.pool[sZ].byteLength;
          aZ >= ZZ && (QZ < 0 || (fZ ? aZ > this.pool[QZ].byteLength : aZ < this.pool[QZ].byteLength)) && (QZ = sZ)
        }
        if (QZ < 0) return null;
        const aZ = this.pool[QZ];
        return this.pool[QZ] = this.pool[this.pool.length - 1], this.pool.pop(), aZ
      }
      recycle(ZZ) {
        this.pool.length < 4 * this.slots.length && ZZ.byteLength > 0 && ZZ.byteLength <= 1048576 && this.pool.push(ZZ)
      }
    }

    function Mp(ZZ) {
      var fZ;
      null === (fZ = ZZ.watch) || void 0 === fZ || fZ.cancel(), ZZ.watch = null
    }

    function Xp(ZZ) {
      null !== ZZ.restartTimer && (clearTimeout(ZZ.restartTimer), ZZ.restartTimer = null)
    }
    var dp = QZ(42338),
      Ep = QZ(42362),
      tp = QZ(44733),
      ip = QZ(44735),
      Hp = (QZ(42411), QZ(42087)),
      Pp = QZ(44739),
      Up = QZ(42517);

    function kp(ZZ) {
      const fZ = new Uint8Array(ZZ.length >> 2);
      for (let QZ = 0; QZ < fZ.length; QZ++) fZ[QZ] = ZZ[4 * QZ + 3];
      return fZ
    }
    async function Vp(ZZ) {
      const fZ = await (0, Pp.k)(ZZ);
      try {
        const {
          width: ZZ,
          height: QZ,
          pixels: aZ
        } = (0, Up.n)(fZ);
        return {
          width: ZZ,
          height: QZ,
          alpha: kp(aZ)
        }
      } finally {
        fZ.close()
      }
    }
    class Dp {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vp;
        this.session = ZZ, this.sources = fZ, this.warn = QZ, this.load = aZ, this.nextPoll = 0, this.Jv = !1, this.warned = new Set
      }
      drain(ZZ) {
        if (ZZ < this.nextPoll) return;
        this.nextPoll = ZZ + 250;
        const fZ = this.session.sunShadowWantedTextures();
        if (fZ)
          for (let QZ = 0; QZ + 1 < fZ.length; QZ += 2) this.hand(fZ[QZ], fZ[QZ + 1]);
        for (const QZ of this.session.takeSunShadowWarnings()) this.warn(QZ)
      }
      dispose() {
        this.Jv = !0
      }
      async hand(ZZ, fZ) {
        var QZ, aZ, sZ, GZ, pZ;
        let yZ, rZ = null;
        try {
          if (rZ = await this.sources.blockImageUrl(ZZ), null === rZ) throw new Error(`block image ${ZZ} has no URL`);
          yZ = await this.load(rZ)
        } catch (gZ) {
          var NZ;
          const fZ = null !== (NZ = rZ) && void 0 !== NZ ? NZ : `block image ${ZZ}`;
          this.warned.has(fZ) || (this.warned.add(fZ), this.warn(`sun shadow plane texture ${fZ} didn't load: its blocks cast no shadow`, gZ))
        }
        this.Jv || this.session.setSunShadowTexture(ZZ, fZ, null !== (QZ = null === (aZ = yZ) || void 0 === aZ ? void 0 : aZ.width) && void 0 !== QZ ? QZ : 0, null !== (sZ = null === (GZ = yZ) || void 0 === GZ ? void 0 : GZ.height) && void 0 !== sZ ? sZ : 0, null === (pZ = yZ) || void 0 === pZ ? void 0 : pZ.alpha)
      }
    }
    var Yp = QZ(42208),
      Op = QZ(42496),
      Fp = QZ(44795),
      Tp = QZ(44799),
      Rp = QZ(42390),
      mp = QZ(42505),
      lp = QZ(42499),
      xp = QZ(44809),
      wp = QZ(42508),
      jp = QZ(39902),
      Bp = QZ(39658),
      Zy = QZ(2341);
    const fy = 33177600,
      Qy = 3e4;
    let ay = !1;

    function sy(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: sZ = 1,
        type: GZ = "image/png",
        quality: pZ
      } = aZ;
      return ZZ.uC() ? ay ? Promise.reject(new Error("A screenshot is already being taken")) : (ay = !0, new Promise(((aZ, yZ) => {
        let rZ, NZ = 2,
          gZ = null;
        const IZ = () => {
          var fZ;
          ay = !1, null === (fZ = gZ) || void 0 === fZ || fZ(), clearTimeout(rZ);
          try {
            ZZ.restoreSize()
          } catch (QZ) {
            console.error("A screenshot couldn't size the canvas back", QZ)
          }
        };
        rZ = setTimeout((() => {
          IZ(), yZ(new Error("No frame was drawn to capture"))
        }), Qy);
        try {
          const aZ = function(ZZ, fZ, QZ) {
            const aZ = Math.max(1, ZZ),
              sZ = Math.max(1, fZ),
              GZ = Math.min(1, QZ / Math.max(aZ, sZ), Math.sqrt(fy / (aZ * sZ)));
            return {
              width: Math.max(1, Math.floor(aZ * GZ)),
              height: Math.max(1, Math.floor(sZ * GZ))
            }
          }(fZ, QZ, ZZ.maxTextureSize);
          ZZ.resize(aZ.width, aZ.height, sZ * aZ.width / Math.max(1, fZ))
        } catch (CZ) {
          return IZ(), void yZ(CZ)
        }
        gZ = ZZ.onFrameDrawn((() => {
          if (NZ--, NZ > 0) return;
          const {
            canvas: fZ
          } = ZZ, QZ = {
            width: fZ.width,
            height: fZ.height
          };
          try {
            "toBlob" in fZ ? fZ.toBlob((ZZ => {
              ZZ ? aZ({
                blob: ZZ,
                ...QZ
              }) : yZ(new Error("The canvas gave no image"))
            }), GZ, pZ) : fZ.convertToBlob({
              type: GZ,
              quality: pZ
            }).then((ZZ => {
              aZ({
                blob: ZZ,
                ...QZ
              })
            }), yZ)
          } catch (CZ) {
            yZ(CZ)
          } finally {
            IZ()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Gy = 8192,
      py = new Set;
    const yy = new Set([...Bp.c, "sceneDownload"]);

    function ry(ZZ) {
      return {
        tools: yy,
        async downloadScene(fZ, QZ) {
          let {
            width: aZ,
            height: sZ,
            colouring: GZ
          } = QZ;
          "screenshot" === fZ && null === GZ ? await async function(ZZ, fZ, QZ) {
            try {
              const aZ = await sy(ZZ, fZ, QZ);
              (0, Zy.c)(aZ.blob, `bloxd-screenshot-${aZ.width}x${aZ.height}-${Date.now()}.png`)
            } catch (aZ) {
              console.error("Error taking screenshot:", aZ)
            }
          }(ZZ, aZ, sZ): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (fZ, QZ, aZ) => sy(ZZ, fZ, QZ, aZ),
        snapshotNextFrame: () => function(ZZ) {
          return ZZ.uC() ? new Promise(((fZ, QZ) => {
            let aZ;
            const sZ = ZZ.onFrameDrawn((() => {
              sZ(), clearTimeout(aZ), createImageBitmap(ZZ.canvas).then(fZ, QZ)
            }));
            aZ = setTimeout((() => {
              sZ(), QZ(new Error("No frame was drawn to take"))
            }), Qy)
          })) : Promise.reject(new Error("No game is drawing"))
        }(ZZ)
      }
    }
    var Ny = QZ(44816),
      gy = QZ(42249),
      Iy = QZ(44594);
    const Cy = [1e3, 4e3],
      Ky = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function vy(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ky,
        QZ = 0,
        aZ = !1,
        sZ = !1,
        GZ = null,
        pZ = () => {};
      const yZ = () => {
        const fZ = new AbortController;
        GZ = fZ, ZZ.showScreen(fZ.signal, sZ).then((ZZ => {
          fZ.signal.aborted || (GZ === fZ && (GZ = null), aZ ||= !ZZ, pZ())
        })), sZ = !0
      };
      let rZ = 0;
      try {
        for (; rZ < fZ.length;) {
          var NZ, gZ;
          const sZ = null !== (NZ = null === (gZ = ZZ.timeLeftMs) || void 0 === gZ ? void 0 : gZ.call(ZZ)) && void 0 !== NZ ? NZ : 1 / 0;
          if (sZ <= 0) break;
          null === GZ && yZ();
          const IZ = new AbortController;
          if (pZ = () => {
              IZ.abort()
            }, await ZZ.sleep(Math.min(fZ[rZ], sZ), IZ.signal), aZ) return {
            picked: null,
            tries: QZ,
            gaveUp: !1
          };
          IZ.signal.aborted || rZ++, QZ++;
          const CZ = await ZZ.repick();
          if (aZ) return {
            picked: null,
            tries: QZ,
            gaveUp: !1
          };
          if (null !== CZ) return {
            picked: CZ,
            tries: QZ,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: QZ,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ZZ;
          null === (ZZ = GZ) || void 0 === ZZ || ZZ.abort(), GZ = null
        })()
      }
    }
    var uy = QZ(42530),
      qy = QZ(796),
      zy = QZ(877);

    function hy() {
      const ZZ = (0, qy.z)();
      if (void 0 === ZZ) return "untried";
      const fZ = (0, zy.d)(ZZ);
      return "no_webgl" === fZ ? "none" : "none" === fZ ? "gpu" : "cpu"
    }
    var oy = QZ(42316),
      ny = QZ(965),
      Jy = QZ(7229),
      cy = QZ(3174);

    function by() {
      const ZZ = (0, Jy.f)(Date.now()),
        fZ = (0, cy.v)();
      return `${null===ZZ?"none":`${ZZ}d`}:${null===fZ?"none":(0,ny.E)(fZ)}`
    }
    var Ay = QZ(44822);
    const Wy = new Uint8Array(0);
    let Sy = null;

    function Ly(ZZ) {
      return {
        aux: pa.Jc.AdStart | (ZZ ? pa.Jc.PreventMovement : 0),
        payload: Wy
      }
    }
    var ey = QZ(44831),
      My = QZ(979),
      Xy = QZ(6397);
    class dy {
      constructor(ZZ) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ZZ
      }
      skips(ZZ, fZ) {
        const QZ = ZZ - this.lastSeenMs;
        if (this.lastSeenMs = ZZ, !fZ) return this.dueMs = -1 / 0, !1;
        const aZ = QZ > 0 && QZ <= 50 ? QZ / 2 : 0;
        return ZZ < this.dueMs - aZ || (this.dueMs = ZZ - this.dueMs > this.intervalMs ? ZZ + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Ey = "__bloxdSceneCapture";
    var ty = QZ(44760),
      iy = QZ(6246),
      Hy = QZ(6268),
      Py = QZ(42310),
      Uy = QZ(6205);
    const ky = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Vy = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var Dy = QZ(44838);
    class Yy {
      constructor(ZZ) {
        var fZ, QZ;
        this.host = ZZ, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ZZ => {
          this.landRequest = ZZ
        })), this.follow = ZZ => {
          let fZ = ZZ;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ZZ = null === this.requested && null !== fZ;
            var QZ;
            ZZ && (null === (QZ = fZ) || void 0 === QZ || QZ(null));
            const aZ = await this.landing;
            var sZ;
            null === aZ && ZZ || (null === (sZ = fZ) || void 0 === sZ || sZ(aZ))
          })), () => {
            fZ = null
          }
        }, this.startRead = (QZ = ZZ.store, QZ.keys().then((ZZ => ({
          own: ZZ.includes(Is.b),
          oneShot: ZZ.includes(Is.d)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ZZ => {
          let {
            own: fZ,
            oneShot: QZ
          } = ZZ;
          this.oneShotStored = QZ, (fZ || QZ) && this.request()
        })), this.channel = (null !== (fZ = ZZ.openChannel) && void 0 !== fZ ? fZ : Is.x)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ZZ;
        if (null !== this.requested) return this.requested;
        null === (ZZ = this.channel) || void 0 === ZZ || ZZ.close(), this.channel = null;
        const fZ = this.oneShotStored;
        return this.requested = function(ZZ, fZ, QZ) {
          return new Promise((fZ => {
            fZ(ZZ())
          })).catch((ZZ => (null !== fZ && (0, Is.q)(fZ), QZ(ZZ), null)))
        }((() => this.host.load(fZ).then((ZZ => (ZZ.setGamePackConfirm(this.confirm), this.landed = ZZ, ZZ)))), fZ ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ZZ;
          return null !== (ZZ = this.requested) && void 0 !== ZZ ? ZZ : null
        }))
      }
      setGamePackConfirm(ZZ) {
        var fZ;
        this.confirm = ZZ, null === (fZ = this.landed) || void 0 === fZ || fZ.setGamePackConfirm(ZZ)
      }
    }
    var Oy = QZ(42120),
      Fy = QZ(42335);
    var Ty = QZ(7430),
      Ry = QZ(42626),
      my = QZ(8073),
      ly = QZ(13473);
    const xy = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function wy(ZZ) {
      return Math.round(ZZ / 100) / 10
    }

    function jy(ZZ) {
      return ZZ === ya.ic.Waiting ? 3e4 : 5e3
    }
    class By {
      constructor(ZZ, fZ) {
        this.line = ZZ, this.maxLines = fZ, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(ZZ) {
        this.lines < this.maxLines && (this.lines++, this.line(ZZ))
      }
      jobSent(ZZ, fZ, QZ) {
        if (this.lastJobs.delete(ZZ), this.lastJobs.set(ZZ, {
            jobId: fZ,
            sentAt: QZ,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const aZ of this.lastJobs.keys())
            if (!this.staleChunks.has(aZ)) {
              this.lastJobs.delete(aZ);
              break
            }
      }
      emptied(ZZ, fZ) {
        const QZ = this.staleChunks.get(ZZ);
        void 0 !== QZ && (QZ.emptiedAt = fZ)
      }
      jobBack(ZZ, fZ, QZ) {
        const aZ = this.lastJobs.get(ZZ);
        (null === aZ || void 0 === aZ ? void 0 : aZ.jobId) === fZ && (aZ.receivedAt = QZ)
      }
      jobEnded(ZZ, fZ, QZ, aZ) {
        const sZ = this.lastJobs.get(ZZ);
        (null === sZ || void 0 === sZ ? void 0 : sZ.jobId) === fZ && (sZ.end = QZ, sZ.endedAt = aZ)
      }
      stale(ZZ, fZ, QZ, aZ, sZ) {
        this.staleSeen++;
        const GZ = this.staleChunks.get(ZZ);
        if (void 0 !== GZ && GZ.version === fZ) return GZ.shown = QZ, GZ.flags = aZ, GZ.audit = this.audits, void(GZ.leftAt = 0);
        void 0 === GZ && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(ZZ, {
          version: fZ,
          shown: QZ,
          flags: aZ,
          since: sZ,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(ZZ, fZ, QZ, aZ) {
        this.lastAudit = {
          checked: ZZ,
          stale: fZ,
          due: QZ
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const sZ = this.staleSeen === fZ && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let GZ = 0;
        for (const [pZ, yZ] of this.staleChunks) yZ.audit === this.audits ? yZ.reported || aZ - yZ.since < jy(yZ.flags) || GZ >= 5 || (GZ++, yZ.reported = !0, this.staleLine(this.foundLine(pZ, yZ, aZ))) : sZ && this.left(pZ, yZ, aZ);
        this.audits++
      }
      left(ZZ, fZ, QZ) {
        if (!fZ.reported) return void this.staleChunks.delete(ZZ);
        const aZ = this.lastJobs.get(ZZ);
        return "shown" === (null === aZ || void 0 === aZ ? void 0 : aZ.end) && aZ.endedAt >= fZ.since ? (this.staleChunks.delete(ZZ), void this.staleLine(`stale mesh (${ZZ}) fixed after ${wy(QZ-fZ.since)} s: job ${aZ.jobId} shown`)) : fZ.emptiedAt > 0 ? (this.staleChunks.delete(ZZ), void this.staleLine(`stale mesh (${ZZ}) fixed after ${wy(QZ-fZ.since)} s: its old mesh went (all air)`)) : (0 === fZ.leftAt && (fZ.leftAt = QZ), void(QZ - fZ.leftAt >= 1e4 && (this.staleChunks.delete(ZZ), this.staleLine(`stale mesh (${ZZ}) no longer audited for ${wy(QZ-fZ.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${wy(QZ-fZ.since)} s ago`))))
      }
      makeRoom() {
        let ZZ = null,
          fZ = 1 / 0;
        for (const [QZ, aZ] of this.staleChunks) {
          if (aZ.audit === this.audits) continue;
          const sZ = aZ.audit + (aZ.reported ? 30 : 0);
          sZ < fZ && (ZZ = QZ, fZ = sZ)
        }
        return null !== ZZ && (this.staleChunks.delete(ZZ), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(ZZ) {
        const fZ = this.lastAudit;
        if (null === fZ) return "";
        let QZ = 0;
        for (const sZ of this.staleChunks.values()) !sZ.reported && ZZ - sZ.since >= jy(sZ.flags) && QZ++;
        const aZ = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${fZ.stale} stale, ${fZ.due} due of ${fZ.checked} chunks${QZ>0?`, ${QZ} stale unlisted`:""}${aZ}`
      }
      foundLine(ZZ, fZ, QZ) {
        const aZ = Object.keys(xy).filter((ZZ => 0 !== (fZ.flags & ya.ic[ZZ]))).map((ZZ => `, ${xy[ZZ]}`)),
          sZ = fZ.shown < 0 ? "no mesh on screen" : `mesh on screen v${fZ.shown}`,
          GZ = this.lastJobs.get(ZZ),
          pZ = ZZ => `${wy(QZ-ZZ)} s ago`,
          yZ = void 0 === GZ ? "no job seen" : `last job ${GZ.jobId} sent ${pZ(GZ.sentAt)}` + (GZ.receivedAt > 0 ? `, back ${pZ(GZ.receivedAt)}` : ", not back") + (null !== GZ.end ? `, ${GZ.end} ${pZ(GZ.endedAt)}` : "");
        return `stale mesh (${ZZ}) for ${wy(QZ-fZ.since)} s: voxels v${fZ.version}, ${sZ}${aZ.join("")} | ${yZ}`
      }
    }
    const Zr = 20,
      fr = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Qr = 0;

    function ar(ZZ) {
      return [...ZZ].sort(((ZZ, fZ) => ZZ - fZ))
    }
    const sr = [];
    class Gr {
      constructor() {
        this.remote = (0, KG.m)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new By((ZZ => {
          this.line(ZZ)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ZZ, fZ) {
        var QZ;
        const aZ = null !== (QZ = this.pending.get(ZZ)) && void 0 !== QZ ? QZ : [];
        aZ.push({
          editAt: fZ,
          meshJobId: 0
        }), this.pending.set(ZZ, aZ)
      }
      frame(ZZ) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ZZ - this.lastFrameAt)), this.lastFrameAt = ZZ, this.frames++, ZZ - this.windowStart >= this.summaryMs && this.summarise(ZZ)
      }
      sent(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        this.jobs.set(fZ, {
          key: ZZ,
          sentAt: pZ,
          receivedAt: 0,
          ahead: QZ,
          inFlight: aZ,
          capacity: sZ,
          jobMs: 0
        }), this.staleMeshes.jobSent(ZZ, fZ, pZ), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, QZ), this.maxCapacity = Math.max(this.maxCapacity, sZ);
        for (const rZ of null !== (yZ = this.pending.get(ZZ)) && void 0 !== yZ ? yZ : []) {
          var yZ;
          GZ.includes(rZ.meshJobId) || (rZ.meshJobId = fZ)
        }
      }
      received(ZZ, fZ, QZ) {
        const aZ = this.jobs.get(ZZ);
        void 0 !== aZ && (this.roundTrips.push(QZ - aZ.sentAt), aZ.receivedAt = QZ, aZ.jobMs = fZ, this.staleMeshes.jobBack(aZ.key, ZZ, QZ))
      }
      failed(ZZ, fZ) {
        const QZ = this.jobs.get(ZZ);
        void 0 !== QZ && this.staleMeshes.jobEnded(QZ.key, ZZ, "failed", fZ), this.jobs.delete(ZZ)
      }
      reassign(ZZ, fZ, QZ, aZ) {
        this.staleMeshes.jobEnded(ZZ, fZ, "replaced", aZ), this.jobs.delete(fZ);
        for (const GZ of null !== (sZ = this.pending.get(ZZ)) && void 0 !== sZ ? sZ : []) {
          var sZ;
          GZ.meshJobId === fZ && (GZ.meshJobId = QZ)
        }
      }
      applied(ZZ, fZ, QZ) {
        this.staleMeshes.jobEnded(ZZ, fZ, "shown", QZ);
        const aZ = this.jobs.get(fZ);
        this.jobs.delete(fZ), void 0 !== aZ && this.show(ZZ, aZ, QZ, (ZZ => ZZ.meshJobId === fZ))
      }
      emptied(ZZ, fZ, QZ) {
        if (this.staleMeshes.emptied(ZZ, QZ), !fZ) return;
        const aZ = {
          key: ZZ,
          sentAt: QZ,
          receivedAt: QZ,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ZZ, aZ, QZ, (() => !0))
      }
      stale(ZZ, fZ, QZ, aZ, sZ) {
        this.staleMeshes.stale(ZZ, fZ, QZ, aZ, sZ)
      }
      audited(ZZ, fZ, QZ, aZ) {
        this.staleMeshes.audited(ZZ, fZ, QZ, aZ)
      }
      recordsLost(ZZ) {
        this.staleMeshes.recordsLost(), this.line(`${ZZ} core records lost to a full log`)
      }
      line(ZZ) {
        if (this.remote) {
          if (200 === Qr && (Qr++, (0, KG.i)("remesh", "line cap (200) reached: no more remesh lines this page")), Qr > 200) return;
          Qr++
        }(0, KG.i)("remesh", ZZ)
      }
      show(ZZ, fZ, QZ, aZ) {
        const sZ = this.pending.get(ZZ);
        if (!sZ) return;
        const GZ = sZ.filter((sZ => !aZ(sZ) || (this.record(ZZ, sZ.editAt, fZ, QZ), !1)));
        GZ.length > 0 ? this.pending.set(ZZ, GZ) : this.pending.delete(ZZ)
      }
      report(ZZ) {
        this.reported += ZZ, this === pr && this.reported >= Zr && null !== yr && (yr(), yr = null)
      }
      record(ZZ, fZ, QZ, aZ) {
        const sZ = {
          totalMs: aZ - fZ,
          slotMs: QZ.sentAt - fZ,
          workerMs: QZ.receivedAt - QZ.sentAt,
          applyMs: aZ - QZ.receivedAt,
          ahead: QZ.ahead,
          inFlight: QZ.inFlight,
          capacity: QZ.capacity,
          jobMs: QZ.jobMs
        };
        if (this.edits[this.nextEdit] = sZ, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(sZ.totalMs), this.report(1), sZ.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const GZ = ZZ => Math.round(ZZ);
        this.line(`slow edit (${ZZ}) shown in ${GZ(sZ.totalMs)} ms: slot ${GZ(sZ.slotMs)}, worker ${GZ(sZ.workerMs)} (${sZ.ahead} ahead, ${sZ.inFlight}/${sZ.capacity} in flight; job ${GZ(sZ.jobMs)}), apply ${GZ(sZ.applyMs)}`)
      }
      summarise(ZZ) {
        const fZ = (ZZ - this.windowStart) / 1e3;
        for (const [QZ, aZ] of this.pending) {
          const fZ = aZ.filter((fZ => ZZ - fZ.editAt <= 1e4));
          this.gaveUp += aZ.length - fZ.length, this.report(aZ.length - fZ.length), fZ.length > 0 ? this.pending.set(QZ, fZ) : this.pending.delete(QZ)
        }
        for (const [QZ, aZ] of this.jobs) ZZ - aZ.sentAt > (aZ.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(QZ);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const QZ = ar(this.roundTrips),
            aZ = ar(this.windowEdits),
            sZ = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/fZ)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,ly.d)(QZ,.5))} max ${Math.round((0,ly.d)(QZ,1))} ms | ${aZ.length} edits shown, p50 ${Math.round((0,ly.d)(aZ,.5))} max ${Math.round((0,ly.d)(aZ,1))} ms${sZ>0?`, ${sZ} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(ZZ)}`)
        }
        this.windowStart = ZZ, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ZZ = fr.map((ZZ => {
          const fZ = ar(this.edits.map((fZ => fZ[ZZ])));
          return `${ZZ}: p50 ${Math.round((0,ly.d)(fZ,.5))} p90 ${Math.round((0,ly.d)(fZ,.9))} max ${Math.round((0,ly.d)(fZ,1))}`
        }));
        return [`${this.edits.length} edits`, ...ZZ].join("\n")
      }
      dump() {
        const ZZ = this.edits.map((ZZ => fr.map((fZ => Math.round(10 * ZZ[fZ]) / 10)).join(",")));
        return [this.stats(), fr.join(","), ...ZZ].join("\n")
      }
    }
    let pr = null,
      yr = null,
      rr = !1;

    function Nr() {
      return new Promise((ZZ => {
        null !== pr && pr.reported >= Zr ? ZZ() : yr = ZZ
      }))
    }
    const gr = ya.Cb + 1,
      Ir = 4096 * gr;
    class Cr {
      constructor(ZZ, fZ) {
        this.log = ZZ, this.take = fZ, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ZZ, fZ) {
        const QZ = this.take();
        for (let sZ = ya.Ab; sZ + ya.Cb <= QZ.length; sZ += ya.Cb) this.hold(QZ, sZ, ZZ);
        if (QZ.length >= ya.Ab && QZ[0] > 0) {
          const fZ = new Array(ya.Cb).fill(0);
          fZ[0] = -1, fZ[4] = QZ[0], this.hold(fZ, 0, ZZ)
        }
        const aZ = this.held;
        if (fZ || !(aZ.length < Ir)) {
          for (let fZ = 0; fZ < aZ.length; fZ += gr) this.feed(fZ, ZZ);
          aZ.length = 0, fZ && this.log.frame(ZZ)
        }
      }
      hold(ZZ, fZ, QZ) {
        for (let aZ = fZ; aZ < fZ + ya.Cb; aZ++) this.held.push(ZZ[aZ]);
        this.held.push(QZ)
      }
      feed(ZZ, fZ) {
        var QZ;
        const aZ = this.held,
          sZ = (GZ = aZ[ZZ + 1], pZ = aZ[ZZ + 2], yZ = aZ[ZZ + 3], `${GZ},${pZ},${yZ}`);
        var GZ, pZ, yZ;
        const rZ = aZ[ZZ + 4],
          NZ = aZ[ZZ + ya.Cb],
          [gZ, IZ, CZ] = [aZ[ZZ + 5], aZ[ZZ + 5 + 1], aZ[ZZ + 5 + 2]];
        switch (aZ[ZZ]) {
          case ya.gc.Edit:
            this.log.edit(sZ, NZ);
            break;
          case ya.gc.Sent:
            this.latest.set(sZ, rZ), this.log.sent(sZ, rZ, gZ, IZ, CZ, null !== (QZ = this.unshown.get(sZ)) && void 0 !== QZ ? QZ : sr, NZ);
            break;
          case ya.gc.Done: {
            this.log.received(rZ, gZ / 1e3, NZ);
            const ZZ = this.unshown.get(sZ);
            void 0 === ZZ ? this.unshown.set(sZ, [rZ]) : ZZ.push(rZ);
            break
          }
          case ya.gc.Failed: {
            const ZZ = this.latest.get(sZ);
            void 0 !== ZZ && ZZ !== rZ ? this.log.reassign(sZ, rZ, ZZ, NZ) : this.log.failed(rZ, NZ), this.ended(sZ, rZ);
            break
          }
          case ya.gc.Shown:
            this.log.applied(sZ, rZ, fZ), this.ended(sZ, rZ);
            break;
          case ya.gc.Replaced:
            this.log.reassign(sZ, rZ, gZ, NZ), this.ended(sZ, rZ);
            break;
          case ya.gc.Emptied: {
            const ZZ = 1 === gZ;
            this.log.emptied(sZ, ZZ, fZ);
            break
          }
          case -1:
            this.log.recordsLost(rZ);
            break;
          case ya.gc.Stale:
            this.log.stale(sZ, gZ, IZ, CZ, NZ);
            break;
          case ya.gc.Audit:
            this.log.audited(gZ, IZ, CZ, NZ);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${aZ[ZZ]}`)
        }
      }
      ended(ZZ, fZ) {
        this.latest.get(ZZ) === fZ && this.latest.delete(ZZ);
        const QZ = this.unshown.get(ZZ);
        if (void 0 === QZ) return;
        const aZ = QZ.indexOf(fZ);
        aZ >= 0 && QZ.splice(aZ, 1), 0 === QZ.length && this.unshown.delete(ZZ)
      }
    }
    let Kr = null;

    function vr(ZZ) {
      Kr = new Cr(function() {
        const ZZ = new Gr;
        return pr = ZZ, (0, KG.m)() || ((0, KG.g)("remesh", (() => ZZ.dump())), (0, KG.d)("remeshStats", (() => {
          console.log(ZZ.stats())
        })), rr || (rr = !0, (0, my.e)((fZ => {
          ZZ.line(fZ)
        }), Nr))), ZZ
      }(), ZZ)
    }
    var ur = QZ(42420);
    class qr {
      constructor(ZZ, fZ) {
        this.takeRows = ZZ, this.askedAtMs = fZ, this.asks = 0
      }
      frame(ZZ) {
        if (ZZ - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = ZZ, this.asks++;
        const fZ = zr(this.takeRows);
        return fZ.length > 0 && (0, uZ.Y)({
          rows: fZ,
          atView: !1
        }), fZ.length > 0 || 15 === this.asks
      }
    }

    function zr(ZZ) {
      return ZZ().map((ZZ => {
        const [fZ, QZ] = ZZ.split(" ");
        return {
          value: "held_n" === fZ || "held_none" === fZ ? `${fZ}:${(0,ur.j)()}` : fZ,
          amount: Number(QZ)
        }
      }))
    }
    var hr = QZ(6664);
    const or = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      nr = new Set(["creativeFlat", "skyGrid"]);
    var Jr = QZ(6291);
    const cr = "its script failed",
      br = "the block and item tables did not load",
      Ar = new Uint8Array(0);
    class Wr {
      constructor(ZZ) {
        this.options = ZZ, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === ZZ.module || ZZ.traps.count > 3 ? this.giveUp() : ZZ.write(0, pa.ke.WorldgenStarted, 0, 0, Ar)
      }
      take(ZZ, fZ) {
        if (!this.gone && !this.coreWaits)
          if (ZZ === pa.le.WorldgenSeed) {
            const ZZ = 0 === fZ.byteLength ? null : this.options.decodeSettings(fZ);
            null === ZZ ? this.release() : function(ZZ, fZ) {
              if ((null === ZZ || void 0 === ZZ ? void 0 : ZZ.byteLength) !== fZ.byteLength) return !1;
              for (let QZ = 0; QZ < ZZ.byteLength; QZ++)
                if (ZZ[QZ] !== fZ[QZ]) return !1;
              return !0
            }(this.seed, fZ) || (this.seed = fZ.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ZZ
            }, []), null !== ZZ ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ZZ === pa.le.Generate) {
          var QZ;
          const ZZ = new DataView(fZ.buffer, fZ.byteOffset, pa.ge),
            aZ = null !== (QZ = this.pool.pop()) && void 0 !== QZ ? QZ : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ZZ.getUint32(0, !0),
            x: ZZ.getInt32(4, !0),
            y: ZZ.getInt32(8, !0),
            z: ZZ.getInt32(12, !0),
            bytes: aZ
          }, [aZ])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, pa.ke.WorldgenStarted, 0, 0, Ar)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var ZZ;
        if (this.coreWaits) return null;
        return (null !== (ZZ = this.held) && void 0 !== ZZ ? ZZ : []).filter((ZZ => {
          let {
            message: fZ
          } = ZZ;
          return "generate" === fZ.type
        })).length + this.unanswered
      }
      stop() {
        var ZZ;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ZZ = this.worker) || void 0 === ZZ || ZZ.terminate(), this.worker = null, this.unanswered = 0
      }
      post(ZZ, fZ) {
        null !== this.held ? this.held.push({
          message: ZZ,
          transfer: fZ
        }) : null !== this.worker && this.postTo(this.worker, ZZ, fZ)
      }
      postTo(ZZ, fZ, QZ) {
        ZZ.postMessage(fZ, QZ), "generate" === fZ.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ZZ, fZ, QZ;
        this.endWatch(), null === (ZZ = this.worker) || void 0 === ZZ || ZZ.terminate(), this.worker = null, this.unanswered = 0, null === (fZ = (QZ = this.options).onMemoryGone) || void 0 === fZ || fZ.call(QZ)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ZZ => {
          this.createWorker = ZZ, this.wanted && this.start()
        }), (ZZ => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ZZ))
        })))
      }
      start() {
        const {
          module: ZZ
        } = this.options, fZ = this.createWorker;
        if (this.gone || null === ZZ || null === fZ) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let QZ;
        this.startsWithoutResult++;
        try {
          QZ = fZ()
        } catch (sZ) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sZ), this.lastLoss = `it did not start (${String(sZ)})`, void this.start()
        }
        this.worker = QZ, QZ.onmessage = ZZ => {
          let {
            data: fZ
          } = ZZ;
          this.worker === QZ && this.onReply(QZ, fZ)
        }, QZ.onerror = ZZ => {
          ZZ.preventDefault(), this.worker === QZ && this.lose(ZZ.message || cr)
        };
        try {
          QZ.postMessage({
            type: "start",
            module: ZZ,
            IC: aZ.h.IC
          })
        } catch (sZ) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sZ), this.lastLoss = `it could not be sent the module (${String(sZ)})`, QZ.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Ap.f(Ap.d, (ZZ => {
          this.lose((0, Ap.i)(ZZ), (() => {
            this.options.onStartTimeout(ZZ)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ZZ, fZ) {
        switch (fZ.type) {
          case "started": {
            this.endWatch();
            const fZ = this.held;
            if (null === fZ) {
              this.coreWaits = !1, this.options.write(0, pa.ke.WorldgenStarted, 0, 0, Ar);
              break
            }
            this.held = null;
            for (const {
                message: QZ,
                transfer: aZ
              }
              of fZ) this.postTo(ZZ, QZ, aZ);
            break
          }
          case "lost":
            fZ.trap ? this.trapped(fZ.trap) : this.lose(fZ.reason);
            break;
          case "memory":
            var QZ, aZ;
            null === (QZ = (aZ = this.options).onMemoryStats) || void 0 === QZ || QZ.call(aZ, fZ.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, fZ.status === pa.Vb.Trapped) {
              this.recycle(fZ.bytes), this.trapped(fZ.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(fZ.ticket, pa.ke.WorldgenResult, fZ.status, fZ.workerUs, new Uint8Array(fZ.bytes, 0, fZ.len)), this.recycle(fZ.bytes), fZ.spare && this.recycle(fZ.spare)
        }
      }
      trapped(ZZ) {
        const fZ = ++this.options.traps.count;
        this.startsWithoutResult = 0, fZ <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(ZZ, fZ, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${fZ} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(ZZ, fZ, !1))
      }
      lose(ZZ, fZ) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ZZ}`), this.lastLoss = ZZ, this.endWorker(), this.gone || (fZ ? fZ() : this.options.onWorkerLost(ZZ, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, pa.ke.WorldgenLost, pa.pe.Lost, 0, Ar), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, pa.ke.WorldgenLost, pa.pe.Gone, 0, Ar)
      }
      endWatch() {
        var ZZ;
        null === (ZZ = this.watch) || void 0 === ZZ || ZZ.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ZZ
            }
            of this.held) "generate" === ZZ.type && this.recycle(ZZ.bytes);
          this.held.length = 0
        }
      }
      recycle(ZZ) {
        this.pool.length < 16 && ZZ.byteLength > 0 && ZZ.byteLength <= 16384 && this.pool.push(ZZ)
      }
    }

    function Sr(ZZ) {
      return "string" !== typeof ZZ || 2 !== ZZ.length && ":" !== ZZ[2] ? null : ZZ[0] + ZZ[1]
    }
    const Lr = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function er(ZZ) {
      if (function(ZZ) {
          for (let fZ = 0; fZ < Lr.length; fZ++)
            if (ZZ === Lr[fZ]) return !0;
          return !1
        }(ZZ)) return !1;
      const fZ = Sr(ZZ);
      return "op" === fZ || "ep" === fZ || "wi" === fZ || "pp" === fZ || "fp:call" === ZZ || "fp:t" === ZZ
    }

    function Mr(ZZ) {
      if ("string" !== typeof ZZ) return !1;
      return "o" === ZZ[0] && "p" === ZZ[1] && (2 === ZZ.length || ":" === ZZ[2]) || "fp:call" === ZZ || "2" === ZZ || "t" === ZZ || "a" === ZZ
    }

    function Xr(ZZ) {
      let fZ = ZZ.length - 1;
      for (let QZ = 0; QZ < 2; QZ++) {
        const QZ = fZ;
        for (; fZ >= 0 && ZZ[fZ] >= "0" && ZZ[fZ] <= "9";) fZ--;
        if (fZ < 0 || fZ === QZ || ":" !== ZZ[fZ]) return -1;
        fZ--
      }
      return fZ + 1
    }

    function dr(ZZ) {
      return "unknown" === ZZ || Xr(ZZ) >= 0
    }

    function Er(ZZ, fZ) {
      return ZZ[fZ] >= "\ud800" && ZZ[fZ] <= "\udbff" && fZ + 1 < ZZ.length && ZZ[fZ + 1] >= "\udc00" && ZZ[fZ + 1] <= "\udfff" ? 2 : 1
    }

    function tr(ZZ, fZ, QZ) {
      return 2 === QZ ? 4 : ZZ[fZ] <= "\x7f" ? 1 : ZZ[fZ] <= "\u07ff" ? 2 : 3
    }

    function ir(ZZ, fZ, QZ) {
      let aZ = 0;
      for (; aZ < fZ;) {
        const fZ = Er(ZZ, aZ),
          sZ = tr(ZZ, aZ, fZ);
        if (sZ > QZ) break;
        QZ -= sZ, aZ += fZ
      }
      return aZ
    }

    function Hr(ZZ, fZ) {
      let QZ = fZ + 8;
      if (fZ < ZZ.length && "-" === ZZ[fZ]) QZ = fZ + 1;
      else
        for (let aZ = fZ; aZ < QZ; aZ++)
          if (aZ >= ZZ.length || !(ZZ[aZ] >= "0" && ZZ[aZ] <= "9" || ZZ[aZ] >= "a" && ZZ[aZ] <= "f")) return -1;
      return QZ < ZZ.length && " " === ZZ[QZ] ? QZ + 1 : -1
    }

    function Pr(ZZ, fZ) {
      const QZ = Hr(ZZ, fZ),
        aZ = QZ < 0 ? -1 : Hr(ZZ, QZ);
      return aZ < 0 ? null : {
        script: QZ,
        where: aZ
      }
    }

    function Ur(ZZ) {
      let fZ = "so:";
      const QZ = ir(ZZ, ZZ.length, 62 - fZ.length);
      for (let aZ = 0; aZ < QZ; aZ++) fZ += ZZ[aZ];
      return fZ
    }
    const kr = "BABYLON ",
      Vr = "DECODE ",
      Dr = "BABYLON@ ",
      Yr = "BABYLON~ ",
      Or = "BABYLON~@ ",
      Fr = "BABYLON+ ";
    const Tr = ["1", "2+", "10+", "100+", "1000+"];

    function Rr(ZZ, fZ) {
      return Ur(Fr + ZZ + " " + function(ZZ) {
        return Tr[ZZ >= 1e3 ? 4 : ZZ >= 100 ? 3 : ZZ >= 10 ? 2 : ZZ >= 2 ? 1 : 0]
      }(fZ))
    }
    var mr = QZ(52),
      lr = QZ(3445),
      xr = QZ(44534),
      wr = QZ(44843),
      jr = QZ(42429);

    function Br(ZZ, fZ) {
      for (let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; QZ + fZ.length <= ZZ.length; QZ++) {
        let aZ = 0;
        for (; aZ < fZ.length && ZZ[QZ + aZ] === fZ[aZ];) aZ++;
        if (aZ === fZ.length) return QZ
      }
      return -1
    }
    const ZN = ["chrome-extension", "extension"],
      fN = ["http", "https", "ws", "wss", "ftp"],
      QN = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      aN = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function sN(ZZ) {
      const fZ = Br("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ZZ);
      return -1 === fZ ? ZZ : "abcdefghijklmnopqrstuvwxyz" [fZ]
    }

    function GN(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < aZ.length; sZ++)
        if (QZ - fZ === aZ[sZ].length && Br(ZZ, aZ[sZ], fZ) === fZ) return !0;
      return !1
    }

    function pN(ZZ, fZ) {
      const QZ = Br(ZZ, "://");
      if (-1 === QZ) return ZZ;
      let aZ = "";
      for (let rZ = 0; rZ < QZ; rZ++) aZ += sN(ZZ[rZ]);
      const sZ = aZ + "://";
      let GZ = "";
      for (let rZ = QZ + 3; rZ < ZZ.length && (":" !== ZZ[rZ] || "[" === GZ[0]); rZ++) GZ += sN(ZZ[rZ]);
      if ("" === GZ) return sZ;
      if (function(ZZ, fZ) {
          for (let QZ = Br(ZZ, fZ); - 1 !== QZ; QZ = Br(ZZ, fZ, QZ + 1))
            for (let aZ = QZ + fZ.length; aZ < ZZ.length; aZ++) {
              const fZ = ZZ[aZ];
              if ("@" === fZ) return !0;
              if ("/" === fZ || "\n" === fZ || " " === fZ || "?" === fZ || "#" === fZ) break
            }
          return !1
        }(fZ, ZZ)) return sZ + "-";
      const pZ = GN(aZ, 0, aZ.length, fN);
      if (pZ && "[" === GZ[0]) return sZ + "ip";
      for (let rZ = 0; rZ < GZ.length; rZ++)
        if (!((yZ = GZ[rZ]) >= "a" && yZ <= "z" || yZ >= "0" && yZ <= "9" || "." === yZ || "-" === yZ || "_" === yZ)) return sZ + "-";
      var yZ;
      return GN(aZ, 0, aZ.length, ZN) ? sZ + GZ : sZ + (pZ ? function(ZZ) {
        let fZ = ZZ.length;
        fZ > 0 && "." === ZZ[fZ - 1] && fZ--;
        let QZ = 0,
          aZ = -1,
          sZ = -1;
        for (let yZ = 0; yZ < fZ; yZ++) "." === ZZ[yZ] && (sZ = aZ, aZ = QZ, QZ = yZ + 1);
        let GZ = QZ < fZ;
        for (let yZ = QZ; yZ < fZ; yZ++) GZ = GZ && ZZ[yZ] >= "0" && ZZ[yZ] <= "9";
        if (GZ || fZ - QZ > 2 && "0" === ZZ[QZ] && "x" === ZZ[QZ + 1]) return "ip";
        if (-1 === aZ || GN(ZZ, QZ, fZ, QN)) return "local";
        let pZ = "";
        for (let yZ = fZ - QZ === 2 && GN(ZZ, aZ, QZ - 1, aN) && -1 !== sZ ? sZ : aZ; yZ < fZ; yZ++) pZ += ZZ[yZ];
        return pZ
      }(GZ) : "-")
    }
    const yN = /[(@\s]([^\s(@]+)$/,
      rN = /:\d/;

    function NN(ZZ) {
      return "(" === ZZ || ")" === ZZ || "@" === ZZ || "," === ZZ || " " === ZZ || "\t" === ZZ
    }

    function gN(ZZ, fZ) {
      let QZ = fZ;
      for (; QZ > 0 && !NN(ZZ[QZ - 1]);) QZ--;
      let aZ = fZ;
      for (; aZ < ZZ.length && !NN(ZZ[aZ]);) aZ++;
      let sZ = "";
      for (let GZ = QZ; GZ < aZ; GZ++) sZ += ZZ[GZ];
      return sZ
    }
    const IN = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      CN = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      KN = ".user.js";
    const vN = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function uN(ZZ, fZ) {
      let QZ = "";
      for (let aZ = fZ.index + fZ[0].length; aZ < ZZ.length; aZ++) QZ += ZZ[aZ];
      return QZ
    }

    function qN(ZZ, fZ) {
      return 0 === Br(fZ[0], mr.b) ? function(ZZ, fZ) {
        if (function(ZZ, fZ) {
            const QZ = "blob:",
              aZ = fZ.index - 5;
            let sZ = 0;
            for (; aZ >= 0 && sZ < 5 && ZZ[aZ + sZ] === QZ[sZ];) sZ++;
            return 5 === sZ
          }(ZZ, fZ)) return "blob:" + mr.b;
        const QZ = (0, vp.k)(vp.T, vN, [uN(ZZ, fZ)]);
        return mr.b + (null === QZ ? "" : QZ[1])
      }(ZZ, fZ) : pN(fZ[0], ZZ)
    }

    function zN(ZZ, fZ) {
      let QZ = 0;
      for (; QZ < IN.length && IN[QZ].origin !== fZ[0];) QZ++;
      if (QZ === IN.length) return qN(ZZ, fZ);
      const aZ = (0, vp.k)(vp.T, CN, [uN(ZZ, fZ)]),
        sZ = null === aZ ? "" : function(ZZ) {
          let fZ = ZZ.length,
            QZ = 0;
          for (; QZ < 8 && fZ > 8 && ZZ[fZ - 8 + QZ] === KN[QZ];) QZ++;
          8 === QZ && (fZ -= 8);
          let aZ = "",
            sZ = !1;
          for (let GZ = 0; GZ < fZ; GZ++) {
            let fZ = ZZ[GZ];
            "+" === fZ ? fZ = " " : "%" === fZ && (fZ = "2" === ZZ[GZ + 1] && "0" === ZZ[GZ + 2] ? " " : "_", GZ += 2), -1 !== Br("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", fZ) ? (aZ += fZ, sZ = !1) : sZ || (aZ += "_", sZ = !0)
          }
          return aZ
        }(aZ[1]);
      return "" === sZ ? fZ[0] : IN[QZ].tag + " " + sZ
    }

    function hN(ZZ, fZ, QZ) {
      const aZ = (0, mr.c)(ZZ);
      let sZ = 0;
      for (; sZ < QZ && -1 === Br(aZ, fZ[sZ]);) sZ++;
      return GZ = oN(aZ, sZ < QZ ? fZ[sZ] : null), Ur(Vr + GZ);
      var GZ
    }

    function oN(ZZ, fZ) {
      var QZ;
      const aZ = /[^\n]+/g,
        sZ = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        GZ = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let pZ = null,
        yZ = null,
        rZ = (0, vp.k)(vp.T, aZ, [ZZ]);
      for (; null !== rZ;) {
        const QZ = (0, vp.k)(vp.T, sZ, [rZ[0]]),
          NZ = null === fZ ? -1 : Br(rZ[0], fZ);
        if (-1 !== NZ) {
          if (null !== QZ) return zN(rZ[0], QZ);
          const ZZ = gN(rZ[0], NZ),
            fZ = (0, vp.k)(vp.T, yN, [rZ[0]]),
            aZ = null !== (0, vp.k)(vp.T, rN, [ZZ]) ? ZZ : null === fZ ? null : fZ[1],
            sZ = null === aZ ? null : (0, vp.k)(vp.T, GZ, [aZ]);
          if (null !== sZ && "" !== sZ[1]) return sZ[1]
        }
        null !== QZ && (null === pZ ? pZ = QZ[0] : null === yZ && QZ[0] !== pZ && (yZ = qN(rZ[0], QZ))), rZ = (0, vp.k)(vp.T, aZ, [ZZ])
      }
      return null !== (QZ = yZ) && void 0 !== QZ ? QZ : null === pZ ? "none" : "own"
    }
    const nN = /:(\d+):(\d+)\)?$/;

    function JN(ZZ, fZ) {
      const QZ = (0, vp.k)(vp.T, nN, [fZ]);
      return null === QZ ? ZZ : ZZ + ":" + QZ[1] + ":" + QZ[2]
    }

    function cN(ZZ) {
      const fZ = /[^\n]+/g,
        QZ = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let aZ = null,
        sZ = "",
        GZ = !1,
        pZ = (0, vp.k)(vp.T, fZ, [ZZ]);
      for (; null !== pZ;) {
        const yZ = (0, vp.k)(vp.T, QZ, [pZ[0]]),
          rZ = null === yZ ? (0, vp.k)(vp.T, yN, [pZ[0]]) : null,
          NZ = null !== rZ && null !== (0, vp.k)(vp.T, rN, [rZ[1]]) && 0 !== Br(rZ[1], "wasm:") ? rZ[1] : null;
        if (null === aZ) null !== yZ ? (aZ = yZ[2], sZ = yZ[4]) : null !== NZ && (aZ = "");
        else if (null !== yZ) {
          if (GZ = !0, "" !== yZ[1]) return {
            reader: "inline",
            frame: JN("blob", pZ[0])
          };
          if (yZ[2] !== aZ) {
            const ZZ = "moz-extension" === yZ[3] || "safari-web-extension" === yZ[3];
            let fZ = "";
            for (let QZ = 0; QZ < yZ[5].length && QZ < 20; QZ++) fZ += yZ[5][QZ];
            return {
              reader: ZZ ? yZ[3] : yZ[2],
              frame: JN("" === fZ ? "-" : fZ, pZ[0])
            }
          }
          if (yZ[4] !== sZ) return {
            reader: "inline",
            frame: JN("inline", pZ[0])
          }
        } else if (null !== NZ) {
          const ZZ = -1 !== Br(pZ[0], "userscript") || -1 !== Br(pZ[0], ".user.js");
          return {
            reader: ZZ ? "userscript" : "inline",
            frame: JN(ZZ ? "userscript" : "eval", pZ[0])
          }
        }
        pZ = (0, vp.k)(vp.T, fZ, [ZZ])
      }
      const yZ = GZ ? "own" : "unknown";
      return {
        reader: yZ,
        frame: yZ
      }
    }

    function bN(ZZ) {
      return fZ = pN(cN(ZZ).reader, ZZ), Ur(kr + fZ);
      var fZ
    }

    function AN(ZZ, fZ) {
      return QZ = MN(fZ), aZ = cN(ZZ).frame, Ur(Dr + QZ + " " + aZ);
      var QZ, aZ
    }
    const WN = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function SN(ZZ) {
      let fZ = "",
        QZ = 0,
        aZ = 0;
      for (let sZ = 0; sZ <= ZZ.length; sZ++)
        if (sZ === ZZ.length || "\n" === ZZ[sZ]) {
          let GZ = "";
          for (let fZ = aZ; fZ < sZ; fZ++) GZ += ZZ[fZ];
          if (1 === QZ && null !== (0, vp.k)(vp.T, WN, [GZ])) {
            aZ = sZ + 1;
            continue
          }
          1 === QZ ? QZ = 2 : 0 === QZ && -1 !== Br(GZ, "://") && (QZ = 1), fZ += GZ + "\n", aZ = sZ + 1
        } return fZ
    }

    function LN(ZZ) {
      const fZ = SN(ZZ);
      return QZ = pN(cN(fZ).reader, fZ), Ur(Yr + QZ);
      var QZ
    }

    function eN(ZZ, fZ) {
      return QZ = MN(fZ), aZ = cN(SN(ZZ)).frame, Ur(Or + QZ + " " + aZ);
      var QZ, aZ
    }

    function MN(ZZ) {
      if ("string" !== typeof ZZ || 0 === ZZ.length) return "-";
      let fZ = 2166136261;
      const QZ = ZZ.length < 4096 ? ZZ.length : 4096;
      for (let sZ = 0; sZ <= QZ; sZ++) fZ ^= sZ === QZ ? ZZ.length : (0, vp.k)(vp.cb, ZZ, [sZ]), fZ = fZ + (fZ << 1) + (fZ << 4) + (fZ << 7) + (fZ << 8) + (fZ << 24) >>> 0;
      let aZ = "";
      for (let sZ = 28; sZ >= 0; sZ -= 4) aZ += "0123456789abcdef" [fZ >>> sZ & 15];
      return aZ
    }
    const XN = (ZZ, fZ) => ZZ.includes(fZ),
      dN = ZZ => {
        try {
          return ZZ()
        } catch {
          return !1
        }
      },
      EN = -1,
      tN = ZZ => {
        try {
          return ZZ()
        } catch {
          return EN
        }
      };

    function iN(ZZ, fZ) {
      return {
        probe: (QZ, aZ, sZ) => {
          try {
            return ((QZ, aZ, sZ) => {
              switch (QZ) {
                case pa.Vc.StackCheck:
                  return fZ.stackCheck() ? 1 : 0;
                case pa.Vc.ConfirmMesh:
                  return fZ.confirmMesh();
                case pa.Vc.IndexPassReplaced:
                  return fZ.indexPassReplaced() ? 1 : 0;
                case pa.Vc.ProductSubChanged:
                  return fZ.productSubChanged() ? 1 : 0;
                case pa.Vc.RenderStatus:
                  return fZ.Ny();
                case pa.Vc.Held:
                  return fZ.held();
                case pa.Vc.PlayerKilledSubs:
                  return fZ.playerKilledSubs();
                case pa.Fb: {
                  const QZ = fZ.getComplete();
                  return null === QZ ? 0 : (0, vp.k)(vp.s, vp.fb, [QZ, new vp.d((0, vp.C)(ZZ()), aZ, sZ)]).written
                }
                default:
                  return 0
              }
            })(QZ, aZ, sZ)
          } catch {
            return pa.Oc
          }
        }
      }
    }
    class HN {
      constructor(ZZ) {
        this.write = ZZ, this.flagsWritten = 0, this.written = (0, vp.p)(null)
      }
      oC(ZZ) {
        let {
          flags: fZ,
          values: QZ
        } = ZZ;
        for (let aZ = 0; aZ < QZ.length; aZ++) this.value(QZ[aZ][0], QZ[aZ][1]);
        this.setFlags(fZ | pa.t.Ready)
      }
      value(ZZ, fZ) {
        this.written[ZZ] !== fZ && this.write(ZZ, fZ, 0) && (this.written[ZZ] = fZ)
      }
      setFlags(ZZ) {
        const fZ = ZZ & ~this.flagsWritten;
        0 !== fZ && this.write(pa.B.Flags, fZ, fZ) && (this.flagsWritten |= fZ)
      }
      originStackHit() {
        return this.write(pa.B.Flags, pa.t.OriginStackHit, pa.t.OriginStackHit)
      }
    }
    const PN = {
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
      UN = 1e3;
    let kN;
    const VN = ["length", 1, 0, void 0, "b", 3, "d", 5, "a", 1023, 68, 65536, 4, 81, 10, 55296, 56320, 6, 12, 63, 128, 193, 160, "e", 104, 28, 192, "c", "Invalid byte index", 20, 255, 224, 31, "Invalid continuation byte", 240, 15, 7, 18, 52, !1, 33554432, 2, 67108864, 174, 152, "g", null, "q", "c3RhY2", "cw==", 23, 1e5, 88, "string", "stack", "name", !0, 217, 129, 32, "p", 163, 155, "f", 121, 53, 8, 50, 242, 76, 219, 84, "Q", 147, 175, 42, 126, 26, 159, 158, 60, "s=", "=", ";", 115, 90, "h", 226, "k", 145, 199, 200, "functi", "on", 235, 125, "protot", "ype", "decode", "l", "2", "I=", "eTR5bm", "r", "s", "t", "x", "Wd", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "get", "v", "db", 130, 137, "None", 11, "En", "B", "tOverw", "ritten", "plete"];

    function DN() {}

    function YN() {
      YN = function() {}
    }
    kN = function(ZZ) {
      let fZ = arguments[VN[0]] > VN[1] && arguments[VN[1]] !== VN[3] ? arguments[VN[1]] : (...ZZ) => (ZZ[VN[0]] = VN[2], "Zl36tq" in DN && function(...ZZ) {
          function fZ(...ZZ) {
            return ZZ[VN[0]] = VN[1], ZZ[VN[2]][VN[1]] * VN[42] + (ZZ[VN[2]][VN[2]] < VN[2] ? VN[40] | ZZ[VN[2]][VN[2]] : ZZ[VN[2]][VN[2]])
          }

          function QZ(ZZ) {
            switch (((ZZ & VN[40]) !== VN[2]) * VN[1] + (ZZ < VN[2]) * VN[41]) {
              case VN[2]:
                return [ZZ % VN[40], Math.trunc(ZZ / VN[42])];
              case VN[1]:
                return [ZZ % VN[40] - VN[40], Math.trunc(ZZ / VN[42]) + VN[1]];
              case VN[41]:
                return [((ZZ + VN[40]) % VN[40] + VN[40]) % VN[40], Math.round(ZZ / VN[42])];
              case VN[5]:
                return [ZZ % VN[40], Math.trunc(ZZ / VN[42])]
            }
          }
          ZZ[VN[0]] = VN[2], YN(ZZ[VN[4]] = fZ([VN[41], VN[12]]), ZZ[VN[43]] = fZ([VN[1], VN[41]]), ZZ[VN[41]] = ZZ[VN[4]] + ZZ[VN[43]], ZZ[VN[23]] = ZZ[VN[41]] - ZZ[VN[43]], ZZ[-VN[44]] = ZZ[VN[23]] * VN[41], ZZ[VN[45]] = ZZ[-VN[44]] / VN[41], console.log(QZ(ZZ[VN[41]])), console.log(QZ(ZZ[VN[23]])), console.log(QZ(ZZ[-VN[44]])), console.log(QZ(ZZ[VN[45]])))
        }(), VN[46]),
        QZ = arguments[VN[0]] > VN[41] && arguments[VN[41]] !== VN[3] ? arguments[VN[41]] : VN[46],
        aZ = arguments[VN[0]] > VN[5] && arguments[VN[5]] !== VN[3] ? arguments[VN[5]] : "";
      const sZ = window,
        GZ = (VN[2], vp[VN[47]])("RXJyb3" + VN[101]),
        pZ = (VN[2], vp[VN[47]])(VN[48] + VN[81]),
        yZ = vp[VN[99]],
        NZ = (VN[2], vp[VN[47]])(VN[48] + "tUcmFjZUxpbWl0"),
        gZ = (VN[2], vp[VN[47]])("bmF0aXZl"),
        IZ = [(VN[2], vp[VN[47]])("bWFpbi5qcw=="), (VN[2], vp[VN[47]])("aW5kZXguanM="), (VN[2], vp[VN[47]])("dXNlcnNjcmlwdA=="), (VN[2], vp[VN[47]])("Y29udGVudC5q" + VN[49]), (VN[2], vp[VN[47]])("b3B0aW9ucy5q" + VN[49]), (VN[2], vp[VN[47]])("cG9wdXAuanM="), (VN[2], vp[VN[47]])("LnVzZXIuanM="), (VN[2], vp[VN[47]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        CZ = function(ZZ) {
          let fZ = arguments[VN[0]] > VN[1] && arguments[VN[1]] !== VN[3] ? arguments[VN[1]] : VN[39];
          const QZ = sZ[GZ],
            aZ = QZ;
          try {
            function uZ(...ZZ) {
              function fZ(...ZZ) {
                return ZZ[VN[0]] = VN[1], ZZ[VN[2]][VN[1]] * VN[42] + (ZZ[VN[2]][VN[2]] < VN[2] ? VN[40] | ZZ[VN[2]][VN[2]] : ZZ[VN[2]][VN[2]])
              }

              function QZ(...ZZ) {
                switch (ZZ[VN[0]] = VN[1], ((ZZ[VN[2]] & VN[40]) !== VN[2]) * VN[1] + (ZZ[VN[2]] < VN[2]) * VN[41]) {
                  case VN[2]:
                    return [ZZ[VN[2]] % VN[40], Math.trunc(ZZ[VN[2]] / VN[42])];
                  case VN[1]:
                    return [ZZ[VN[2]] % VN[40] - VN[40], Math.trunc(ZZ[VN[2]] / VN[42]) + VN[1]];
                  case VN[41]:
                    return [((ZZ[VN[2]] + VN[40]) % VN[40] + VN[40]) % VN[40], Math.round(ZZ[VN[2]] / VN[42])];
                  case VN[5]:
                    return [ZZ[VN[2]] % VN[40], Math.trunc(ZZ[VN[2]] / VN[42])]
                }
              }
              ZZ[VN[0]] = VN[2], YN(ZZ[VN[50]] = fZ([VN[41], VN[12]]), ZZ[VN[4]] = fZ([VN[1], VN[41]]), ZZ[VN[27]] = ZZ[VN[50]] + ZZ[VN[4]], ZZ[VN[5]] = ZZ[VN[27]] - ZZ[VN[4]], ZZ[VN[12]] = ZZ[VN[5]] * VN[41], ZZ[VN[7]] = ZZ[VN[12]] / VN[41], console.log(QZ(ZZ[VN[27]])), console.log(QZ(ZZ[VN[5]])), console.log(QZ(ZZ[VN[12]])), console.log(QZ(ZZ[VN[7]])))
            }
            if ("oNBKo2" in DN && uZ(), aZ[NZ] < VN[51]) {
              function qZ(...ZZ) {
                ZZ[VN[0]] = VN[2]
              }
              "C4zLMH" + VN[72] in DN && qZ(), aZ[NZ] = VN[51]
            }
          } catch {
            function zZ(...ZZ) {
              ZZ[VN[0]] = VN[2];
              const fZ = require("big-integer");
              YN(ZZ[VN[52]] = class {
                static randomPrime(ZZ) {
                  const QZ = fZ.one.shiftLeft(ZZ - VN[1]),
                    aZ = fZ.one.shiftLeft(ZZ).prev();
                  for (; VN[56];) {
                    let ZZ = fZ.randBetween(QZ, aZ);
                    if (ZZ.isProbablePrime(256)) return ZZ
                  }
                }
                static generate(...ZZ) {
                  ZZ[VN[0]] = VN[1];
                  const QZ = fZ(65537);
                  let aZ, sZ;
                  ZZ[VN[1]] = VN[3];
                  do {
                    YN(aZ = this.randomPrime(ZZ[VN[2]] / VN[41]), sZ = this.randomPrime(ZZ[VN[2]] / VN[41]), ZZ[VN[1]] = fZ.lcm(aZ.prev(), sZ.prev()))
                  } while (fZ.gcd(QZ, ZZ[VN[1]]).notEquals(VN[1]) || aZ.minus(sZ).abs().shiftRight(ZZ[VN[2]] / VN[41] - 100).isZero());
                  return {
                    e: QZ,
                    n: aZ.multiply(sZ),
                    d: QZ.modInv(ZZ[VN[1]])
                  }
                }
                static encrypt(...ZZ) {
                  return ZZ[VN[0]] = VN[5], fZ(ZZ[VN[2]]).modPow(ZZ[VN[41]], ZZ[VN[1]])
                }
                static decrypt(...ZZ) {
                  return ZZ[VN[0]] = VN[5], fZ(ZZ[VN[2]]).modPow(ZZ[VN[1]], ZZ[VN[41]])
                }
                static encode(...ZZ) {
                  ZZ[VN[0]] = VN[1];
                  const QZ = ZZ[VN[2]].split("").map((ZZ => ZZ.charCodeAt())).join("");
                  return fZ(QZ)
                }
                static decode(ZZ) {
                  const fZ = ZZ.toString();
                  let QZ = "";
                  for (let aZ = VN[2]; aZ < fZ.length; aZ += VN[41]) {
                    let ZZ = Number(fZ.substr(aZ, VN[41]));
                    ZZ <= 30 ? (QZ += String.fromCharCode(Number(fZ.substr(aZ, VN[5]))), aZ++) : QZ += String.fromCharCode(ZZ)
                  }
                  return QZ
                }
              }, module.exports = ZZ[VN[52]])
            }
            return "NlGHf0" in DN && zZ(), VN[46]
          }
          const rZ = !fZ && (VN[2], vp.G)(QZ);
          let gZ, CZ = "string" === typeof(KZ = (new QZ)[pZ]) ? KZ : `${KZ}`;
          var KZ;
          if (!rZ) {
            const hZ = {},
              oZ = aZ[yZ];
            typeof oZ === VN[92] + VN[93] && (VN[2], vp[VN[88]])(oZ, QZ, [hZ]), gZ = hZ[pZ]
          }
          fZ && (CZ = (VN[2], mr[VN[27]])(CZ), typeof gZ === VN[53] && (gZ = (VN[2], mr[VN[27]])(gZ)));
          const vZ = ZZ ? IZ[VN[0]] : IZ[VN[0]] - VN[1];
          for (let nZ = VN[2]; nZ < vZ; nZ++) {
            if (XN(CZ, IZ[nZ])) {
              function JZ(...ZZ) {
                YN(ZZ[VN[0]] = VN[2], ZZ[VN[8]] = function(ZZ) {
                  var fZ, QZ, aZ, sZ, GZ = ZZ.length;
                  for (YN(fZ = [], QZ = VN[2]), aZ = VN[2]; aZ < GZ; aZ++) fZ.push(aZ !== VN[2] && ZZ[aZ] > ZZ[aZ - VN[1]] ? fZ[aZ - VN[1]] + VN[1] : VN[1]);
                  for (sZ = GZ - VN[1]; sZ >= VN[2]; sZ--) sZ !== GZ - VN[1] && ZZ[sZ] > ZZ[sZ + VN[1]] && (fZ[sZ] = Math.max(fZ[sZ], fZ[sZ + VN[1]] + VN[1])), QZ += fZ[sZ];
                  return QZ
                }, console.log(ZZ[VN[8]]))
              }
              return "icRvgi" in DN && JZ(), {
                [VN[54]]: CZ,
                [VN[55]]: IZ[nZ]
              }
            }
            if (typeof gZ === VN[53] && XN(gZ, IZ[nZ])) return {
              [VN[54]]: gZ,
              [VN[55]]: IZ[nZ]
            }
          }
          return VN[46]
        },
        KZ = function(ZZ) {
          "opELoH" in DN && function(...ZZ) {
            YN(ZZ[VN[0]] = VN[2], ZZ[VN[8]] = function(...fZ) {
              return YN(fZ[VN[0]] = VN[5], fZ[VN[5]] = {}), fZ[VN[41]].length !== fZ[VN[2]].length + fZ[VN[1]].length ? VN[39] : ZZ[VN[1]](fZ[VN[2]], fZ[VN[1]], fZ[VN[41]], VN[2], VN[2], VN[2], fZ[VN[5]])
            }, ZZ[VN[1]] = function(...fZ) {
              return YN(fZ[VN[0]] = VN[36], fZ[-VN[57]] = VN[39]), fZ[VN[7]] >= fZ[VN[41]].length ? VN[56] : fZ[VN[17]]["" + fZ[VN[5]] + fZ[VN[12]] + fZ[VN[7]]] !== VN[3] ? fZ[VN[17]]["" + fZ[VN[5]] + fZ[VN[12]] + fZ[VN[7]]] : (fZ[VN[41]][fZ[VN[7]]] === fZ[VN[2]][fZ[VN[5]]] && fZ[VN[41]][fZ[VN[7]]] === fZ[VN[1]][fZ[VN[12]]] ? fZ[-VN[57]] = ZZ[VN[1]](fZ[VN[2]], fZ[VN[1]], fZ[VN[41]], fZ[VN[5]] + VN[1], fZ[VN[12]], fZ[VN[7]] + VN[1], fZ[VN[17]]) || ZZ[VN[1]](fZ[VN[2]], fZ[VN[1]], fZ[VN[41]], fZ[VN[5]], fZ[VN[12]] + VN[1], fZ[VN[7]] + VN[1], fZ[VN[17]]) : fZ[VN[41]][fZ[VN[7]]] === fZ[VN[2]][fZ[VN[5]]] ? fZ[-VN[57]] = ZZ[VN[1]](fZ[VN[2]], fZ[VN[1]], fZ[VN[41]], fZ[VN[5]] + VN[1], fZ[VN[12]], fZ[VN[7]] + VN[1], fZ[VN[17]]) : fZ[VN[41]][fZ[VN[7]]] === fZ[VN[1]][fZ[VN[12]]] && (fZ[-VN[57]] = ZZ[VN[1]](fZ[VN[2]], fZ[VN[1]], fZ[VN[41]], fZ[VN[5]], fZ[VN[12]] + VN[1], fZ[VN[7]] + VN[1], fZ[VN[17]])), fZ[VN[17]]["" + fZ[VN[5]] + fZ[VN[12]] + fZ[VN[7]]] = fZ[-VN[57]], fZ[-VN[57]])
            }, console.log(ZZ[VN[8]]))
          }();
          let fZ = arguments[VN[0]] > VN[1] && arguments[VN[1]] !== VN[3] ? arguments[VN[1]] : VN[39];
          return CZ(ZZ, fZ) !== VN[46]
        };
      let vZ = VN[46],
        uZ = VN[46],
        qZ = VN[46],
        zZ = VN[46],
        hZ = VN[46],
        oZ = VN[46];
      const nZ = (...ZZ) => {
        ZZ[VN[0]] = VN[1];
        try {
          return ZZ[VN[2]]()
        } catch {
          return VN[56]
        }
      };
      let JZ = VN[39];
      const cZ = (...ZZ) => {
          ZZ[VN[0]] = VN[2], "cUhwcs" in DN && function(...ZZ) {
            YN(ZZ[VN[0]] = VN[2], ZZ[VN[27]] = function(...ZZ) {
              for (YN(ZZ[VN[0]] = VN[1], ZZ[-VN[59]] = ZZ[VN[2]].length, ZZ[-VN[22]] = [], ZZ[VN[27]] = VN[2]), ZZ[-VN[58]] = VN[2]; ZZ[-VN[58]] < ZZ[-VN[59]]; ZZ[-VN[58]]++) ZZ[-VN[22]].push(ZZ[-VN[58]] !== VN[2] && ZZ[VN[2]][ZZ[-VN[58]]] > ZZ[VN[2]][ZZ[-VN[58]] - VN[1]] ? ZZ[-VN[22]][ZZ[-VN[58]] - VN[1]] + VN[1] : VN[1]);
              for (ZZ[VN[7]] = ZZ[-VN[59]] - VN[1]; ZZ[VN[7]] >= VN[2]; ZZ[VN[7]]--) ZZ[VN[7]] !== ZZ[-VN[59]] - VN[1] && ZZ[VN[2]][ZZ[VN[7]]] > ZZ[VN[2]][ZZ[VN[7]] + VN[1]] && (ZZ[-VN[22]][ZZ[VN[7]]] = Math.max(ZZ[-VN[22]][ZZ[VN[7]]], ZZ[-VN[22]][ZZ[VN[7]] + VN[1]] + VN[1])), ZZ[VN[27]] += ZZ[-VN[22]][ZZ[VN[7]]];
              return ZZ[VN[27]]
            }, console.log(ZZ[VN[27]]))
          }(), !JZ && (VN[2], vp[VN[103]])() && (JZ = VN[56])
        },
        bZ = (...ZZ) => {
          ZZ[VN[0]] = VN[1];
          try {
            function fZ(...ZZ) {
              ZZ[VN[0]] = VN[2]
            }
            return "RYAaOS" in DN && fZ(), ZZ[VN[2]]()
          } catch {
            return VN[3]
          }
        },
        AZ = (...ZZ) => {
          ZZ[VN[0]] = VN[1];
          try {
            return ZZ[VN[2]](), VN[56]
          } catch {
            return VN[39]
          }
        },
        WZ = (VN[2], vp[VN[47]])("a29qbzYzb25i"),
        SZ = (VN[2], vp[VN[60]])(VN[46]);
      let LZ = VN[46],
        eZ = VN[39],
        MZ = VN[39];
      const XZ = (VN[2], vp[VN[60]])(VN[46]);
      let dZ = VN[2];
      const EZ = (VN[2], vp[VN[60]])(VN[46]);
      let tZ = VN[2];
      const iZ = (VN[2], vp[VN[60]])(VN[46]);
      let HZ = VN[39],
        PZ = VN[39];
      const UZ = (...fZ) => {
          if (fZ[VN[0]] = VN[41], "UanLq4E" in DN && function(...ZZ) {
              ZZ[VN[0]] = VN[2]
            }(), fZ[VN[2]] === ZZ) {
            if (LZ === VN[46]) LZ = typeof fZ[VN[1]] === VN[116] ? fZ[VN[1]] : -VN[1];
            else {
              "QKAgBBy" in DN && (module.exports = async (ZZ = () => {
                throw new Error("No redacted path provided")
              }) => {
                const fZ = new Set(process.argv.slice(VN[41]));
                if (!fZ.has("--version")) {
                  if (fZ.size !== VN[1]) return VN[39];
                  if (!fZ.has("-v")) return VN[39]
                }
                return await (async () => void 0 === await ZZ() ? " (local)" : "")(), VN[56]
              }), eZ = VN[56]
            }
            return
          }
          const QZ = SZ[fZ[VN[2]]];
          if (!fZ[VN[1]]) {
            function GZ(...ZZ) {
              function fZ() {}
              ZZ[VN[0]] = VN[2], YN(ZZ[-VN[65]] = function(...ZZ) {
                for (YN(ZZ[VN[0]] = VN[41], ZZ[VN[8]] = VN[2], ZZ[VN[4]] = VN[2], ZZ[-VN[62]] = new fZ(VN[2]), ZZ[-VN[64]] = ZZ[-VN[62]], ZZ[VN[17]] = ZZ[VN[2]], ZZ[VN[63]] = ZZ[VN[1]]); ZZ[VN[17]] !== VN[46] || ZZ[VN[63]] !== VN[46];) YN(ZZ[VN[4]] = (ZZ[VN[17]] ? ZZ[VN[17]].val : VN[2]) + (ZZ[VN[63]] ? ZZ[VN[63]].val : VN[2]) + ZZ[VN[8]], ZZ[VN[8]] = Math.floor(ZZ[VN[4]] / VN[14]), ZZ[-VN[64]].next = new fZ(ZZ[VN[4]] % VN[14]), ZZ[-VN[64]] = ZZ[-VN[64]].next, ZZ[VN[17]] = ZZ[VN[17]] ? ZZ[VN[17]].next : VN[46], ZZ[VN[63]] = ZZ[VN[63]] ? ZZ[VN[63]].next : VN[46]);
                return ZZ[VN[8]] && (ZZ[-VN[64]].next = new fZ(ZZ[VN[8]])), ZZ[-VN[62]].next
              }, console.log(ZZ[-VN[65]]))
            }
            if ("nSntCu" in DN && GZ(), QZ) {
              function pZ() {
                console.log((function(...ZZ) {
                  for (YN(ZZ[VN[0]] = VN[1], ZZ[VN[22]] = VN[2], ZZ[VN[4]] = {}, ZZ[VN[5]] = VN[2], ZZ[-VN[25]] = VN[2], ZZ[VN[7]] = VN[2], ZZ[VN[63]] = ZZ[VN[2]].length), ZZ[VN[36]] = VN[2]; ZZ[VN[36]] < ZZ[VN[63]]; ZZ[VN[36]]++) {
                    for (YN(ZZ[VN[4]] = {}, ZZ[VN[5]] = VN[2], ZZ[-VN[25]] = VN[1]), ZZ[VN[66]] = ZZ[VN[36]] + VN[1]; ZZ[VN[66]] < ZZ[VN[63]]; ZZ[VN[66]]++) ZZ[VN[2]][ZZ[VN[36]]].x !== ZZ[VN[2]][ZZ[VN[66]]].x || ZZ[VN[2]][ZZ[VN[36]]].y !== ZZ[VN[2]][ZZ[VN[66]]].y ? (ZZ[VN[2]][ZZ[VN[36]]].y === ZZ[VN[2]][ZZ[VN[66]]].y ? ZZ[VN[7]] = Number.MAX_SAFE_INTEGER : ZZ[VN[7]] = (ZZ[VN[2]][ZZ[VN[36]]].x - ZZ[VN[2]][ZZ[VN[66]]].x) / (ZZ[VN[2]][ZZ[VN[36]]].y - ZZ[VN[2]][ZZ[VN[66]]].y), ZZ[VN[4]][ZZ[VN[7]]] || (ZZ[VN[4]][ZZ[VN[7]]] = VN[2]), YN(ZZ[VN[4]][ZZ[VN[7]]]++, ZZ[VN[5]] = Math.max(ZZ[VN[5]], ZZ[VN[4]][ZZ[VN[7]]]))) : ZZ[-VN[25]]++;
                    YN(ZZ[VN[5]] += ZZ[-VN[25]], ZZ[VN[22]] = Math.max(ZZ[VN[22]], ZZ[VN[5]]))
                  }
                  return ZZ[VN[22]]
                }))
              }
              "IowP6i" in DN && pZ(), MZ = VN[56]
            }
            return
          }
          if (fZ[VN[2]] !== WZ) return void(SZ[fZ[VN[2]]] = fZ[VN[1]]);
          SZ[fZ[VN[2]]] = VN[56];
          const aZ = typeof fZ[VN[1]] === VN[53] ? fZ[VN[1]] : "" + fZ[VN[1]];
          if (iZ[aZ]) {
            function yZ(...ZZ) {
              ZZ[VN[0]] = VN[2]
            }
            "Suwp5Z" + VN[100] in DN && yZ()
          } else {
            if ("fp" === Sr(sZ = aZ) && !er(sZ)) {
              function rZ(...ZZ) {
                YN(ZZ[VN[0]] = VN[2], ZZ[VN[73]] = function(...fZ) {
                  return YN(fZ[VN[0]] = VN[1], fZ[VN[8]] = []), (fZ[VN[2]] === VN[1] || fZ[VN[2]] >= VN[12]) && ZZ[VN[1]](fZ[VN[8]], [], fZ[VN[2]], VN[2]), fZ[VN[8]]
                }, ZZ[VN[1]] = function(fZ, QZ, aZ, sZ) {
                  var GZ;
                  for (GZ = sZ; GZ < aZ; GZ++) {
                    var pZ;
                    if (QZ.length !== GZ) return;
                    for (pZ = VN[2]; pZ < aZ; pZ++) ZZ[VN[27]](QZ, [GZ, pZ]) && (YN(QZ.push([GZ, pZ]), ZZ[VN[1]](fZ, QZ, aZ, GZ + VN[1])), QZ.length === aZ && fZ.push(ZZ[-VN[67]](QZ)), QZ.pop())
                  }
                }, ZZ[-VN[67]] = function(...ZZ) {
                  for (YN(ZZ[VN[0]] = VN[1], ZZ[VN[70]] = [], ZZ[-VN[69]] = ZZ[VN[2]].length), ZZ[-VN[68]] = VN[2]; ZZ[-VN[68]] < ZZ[-VN[69]]; ZZ[-VN[68]]++)
                    for (ZZ[VN[70]][ZZ[-VN[68]]] = "", ZZ[VN[71]] = VN[2]; ZZ[VN[71]] < ZZ[-VN[69]]; ZZ[VN[71]]++) ZZ[VN[70]][ZZ[-VN[68]]] += ZZ[VN[2]][ZZ[-VN[68]]][VN[1]] === ZZ[VN[71]] ? VN[72] : ".";
                  return ZZ[VN[70]]
                }, ZZ[VN[27]] = function(...ZZ) {
                  for (YN(ZZ[VN[0]] = VN[41], ZZ[VN[8]] = ZZ[VN[2]].length), ZZ[VN[4]] = VN[2]; ZZ[VN[4]] < ZZ[VN[8]]; ZZ[VN[4]]++) {
                    if (ZZ[VN[2]][ZZ[VN[4]]][VN[2]] === ZZ[VN[1]][VN[2]] || ZZ[VN[2]][ZZ[VN[4]]][VN[1]] === ZZ[VN[1]][VN[1]]) return VN[39];
                    if (Math.abs((ZZ[VN[2]][ZZ[VN[4]]][VN[2]] - ZZ[VN[1]][VN[2]]) / (ZZ[VN[2]][ZZ[VN[4]]][VN[1]] - ZZ[VN[1]][VN[1]])) === VN[1]) return VN[39]
                  }
                  return VN[56]
                }, console.log(ZZ[VN[73]]))
              }
              return "OrcwxD" in DN && rZ(), void(PZ = VN[56])
            }
            var sZ;
            if (er(aZ)) {
              function NZ(...ZZ) {
                YN(ZZ[VN[0]] = VN[2], ZZ[VN[78]] = function(fZ, QZ) {
                  return ZZ[-VN[74]]({}, fZ, QZ)
                }, ZZ[-VN[74]] = function(...fZ) {
                  if (YN(fZ[VN[0]] = VN[5], fZ[-VN[75]] = {}), fZ[VN[2]][fZ[VN[1]] + fZ[VN[41]]] !== VN[3]) return fZ[VN[2]][fZ[VN[1]] + fZ[VN[41]]];
                  if (fZ[VN[1]] === fZ[VN[41]]) return VN[56];
                  for (fZ[VN[12]] = VN[2]; fZ[VN[12]] < fZ[VN[1]].length; fZ[VN[12]]++) fZ[-VN[75]][fZ[VN[1]][fZ[VN[12]]]] === VN[3] && (fZ[-VN[75]][fZ[VN[1]][fZ[VN[12]]]] = VN[2]), fZ[-VN[75]][fZ[VN[41]][fZ[VN[12]]]] === VN[3] && (fZ[-VN[75]][fZ[VN[41]][fZ[VN[12]]]] = VN[2]), YN(fZ[-VN[75]][fZ[VN[1]][fZ[VN[12]]]]++, fZ[-VN[75]][fZ[VN[41]][fZ[VN[12]]]]--);
                  for (fZ[VN[76]] in fZ[-VN[75]])
                    if (fZ[-VN[75]][fZ[VN[76]]] !== VN[2]) return fZ[VN[2]][fZ[VN[1]] + fZ[VN[41]]] = VN[39], VN[39];
                  for (fZ[-VN[77]] = VN[1]; fZ[-VN[77]] < fZ[VN[1]].length; fZ[-VN[77]]++)
                    if (ZZ[-VN[74]](fZ[VN[2]], fZ[VN[1]].substr(VN[2], fZ[-VN[77]]), fZ[VN[41]].substr(VN[2], fZ[-VN[77]])) && ZZ[-VN[74]](fZ[VN[2]], fZ[VN[1]].substr(fZ[-VN[77]]), fZ[VN[41]].substr(fZ[-VN[77]])) || ZZ[-VN[74]](fZ[VN[2]], fZ[VN[1]].substr(VN[2], fZ[-VN[77]]), fZ[VN[41]].substr(fZ[VN[41]].length - fZ[-VN[77]])) && ZZ[-VN[74]](fZ[VN[2]], fZ[VN[1]].substr(fZ[-VN[77]]), fZ[VN[41]].substr(VN[2], fZ[VN[41]].length - fZ[-VN[77]]))) return fZ[VN[2]][fZ[VN[1]] + fZ[VN[41]]] = VN[56], VN[56];
                  return fZ[VN[2]][fZ[VN[1]] + fZ[VN[41]]] = VN[39], VN[39]
                }, console.log(ZZ[VN[78]]))
              }
              if ("pWqTThS" in DN && NZ(), dZ < 8) {
                function gZ(...ZZ) {
                  ZZ[VN[0]] = VN[2]
                }
                "oED9fiW" in DN && gZ(), YN(iZ[aZ] = VN[56], XZ[dZ++] = aZ, HZ ||= Mr(aZ))
              } else !HZ && Mr(aZ) && YN(iZ[aZ] = VN[56], XZ[8 - VN[1]] = aZ, HZ = VN[56])
            } else {
              function IZ(...ZZ) {
                YN(ZZ[VN[0]] = VN[2], ZZ[-VN[35]] = function(...ZZ) {
                  for (YN(ZZ[VN[0]] = VN[1], ZZ[VN[87]] = VN[2], ZZ[VN[4]] = {}, ZZ[VN[85]] = VN[2], ZZ[VN[6]] = VN[2], ZZ[VN[7]] = VN[2], ZZ[VN[17]] = ZZ[VN[2]].length), ZZ[-VN[84]] = VN[2]; ZZ[-VN[84]] < ZZ[VN[17]]; ZZ[-VN[84]]++) {
                    for (YN(ZZ[VN[4]] = {}, ZZ[VN[85]] = VN[2], ZZ[VN[6]] = VN[1]), ZZ[VN[86]] = ZZ[-VN[84]] + VN[1]; ZZ[VN[86]] < ZZ[VN[17]]; ZZ[VN[86]]++) ZZ[VN[2]][ZZ[-VN[84]]].x !== ZZ[VN[2]][ZZ[VN[86]]].x || ZZ[VN[2]][ZZ[-VN[84]]].y !== ZZ[VN[2]][ZZ[VN[86]]].y ? (ZZ[VN[2]][ZZ[-VN[84]]].y === ZZ[VN[2]][ZZ[VN[86]]].y ? ZZ[VN[7]] = Number.MAX_SAFE_INTEGER : ZZ[VN[7]] = (ZZ[VN[2]][ZZ[-VN[84]]].x - ZZ[VN[2]][ZZ[VN[86]]].x) / (ZZ[VN[2]][ZZ[-VN[84]]].y - ZZ[VN[2]][ZZ[VN[86]]].y), ZZ[VN[4]][ZZ[VN[7]]] || (ZZ[VN[4]][ZZ[VN[7]]] = VN[2]), YN(ZZ[VN[4]][ZZ[VN[7]]]++, ZZ[VN[85]] = Math.max(ZZ[VN[85]], ZZ[VN[4]][ZZ[VN[7]]]))) : ZZ[VN[6]]++;
                    YN(ZZ[VN[85]] += ZZ[VN[6]], ZZ[VN[87]] = Math.max(ZZ[VN[87]], ZZ[VN[85]]))
                  }
                  return ZZ[VN[87]]
                }, console.log(ZZ[-VN[35]]))
              }
              "Ywq02M7" in DN && IZ(), tZ < 4 && YN(iZ[aZ] = VN[56], EZ[tZ++] = aZ)
            }
          }
        },
        kZ = (VN[2], lr[VN[88]])(ZZ),
        VZ = kZ ? kZ.replaced : (() => {
          [][VN[0]] = VN[2], "ha5dFs" in DN && function(...ZZ) {
            var fZ;
            YN(ZZ[VN[0]] = VN[2], fZ = function(...ZZ) {
              YN(ZZ[VN[0]] = VN[1], this.capacity = ZZ[VN[2]], this.length = VN[2], this.map = {}, this.head = VN[46], this.tail = VN[46])
            }, fZ.prototype.get = function(ZZ) {
              var fZ = this.map[ZZ];
              return fZ ? (this.remove(fZ), this.insert(fZ.key, fZ.val), fZ.val) : -VN[1]
            }, fZ.prototype.put = function(...ZZ) {
              YN(ZZ[VN[0]] = VN[41], this.map[ZZ[VN[2]]] ? (this.remove(this.map[ZZ[VN[2]]]), this.insert(ZZ[VN[2]], ZZ[VN[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ZZ[VN[2]], ZZ[VN[1]])) : (this.insert(ZZ[VN[2]], ZZ[VN[1]]), this.length++))
            }, fZ.prototype.remove = function(...ZZ) {
              YN(ZZ[VN[0]] = VN[1], ZZ[VN[1]] = ZZ[VN[2]].prev, ZZ[-VN[89]] = ZZ[VN[2]].next), ZZ[-VN[89]] && (ZZ[-VN[89]].prev = ZZ[VN[1]]), ZZ[VN[1]] && (ZZ[VN[1]].next = ZZ[-VN[89]]), this.head === ZZ[VN[2]] && (this.head = ZZ[-VN[89]]), this.tail === ZZ[VN[2]] && (this.tail = ZZ[VN[1]]), delete this.map[ZZ[VN[2]].key]
            }, fZ.prototype.insert = function(...ZZ) {
              YN(ZZ[VN[0]] = VN[41], ZZ[VN[41]] = new List(ZZ[VN[2]], ZZ[VN[1]]), this.tail ? (this.tail.next = ZZ[VN[41]], ZZ[VN[41]].prev = this.tail, this.tail = ZZ[VN[41]]) : (this.tail = ZZ[VN[41]], this.head = ZZ[VN[41]]), this.map[ZZ[VN[2]]] = ZZ[VN[41]])
            }, console.log(fZ))
          }();
          try {
            function fZ(...ZZ) {
              YN(ZZ[VN[0]] = VN[2], ZZ[-VN[66]] = function(...fZ) {
                return YN(fZ[VN[0]] = VN[41], fZ[-VN[90]] = [], fZ[VN[91]] = fZ[VN[2]].length, fZ[VN[2]].sort(((ZZ, fZ) => ZZ - fZ)), ZZ[VN[4]](fZ[-VN[90]], [], VN[2], fZ[VN[91]], fZ[VN[2]], fZ[VN[1]])), fZ[-VN[90]]
              }, ZZ[VN[4]] = function(...fZ) {
                if (YN(fZ[VN[0]] = VN[17], fZ[VN[32]] = VN[46]), !(fZ[VN[7]] < VN[2])) {
                  if (fZ[VN[7]] === VN[2]) return fZ[VN[2]].push(fZ[VN[1]]);
                  for (fZ[VN[36]] = fZ[VN[41]]; fZ[VN[36]] < fZ[VN[5]] && !(fZ[VN[12]][fZ[VN[36]]] > fZ[VN[7]]); fZ[VN[36]]++) fZ[VN[36]] > fZ[VN[41]] && fZ[VN[12]][fZ[VN[36]]] === fZ[VN[12]][fZ[VN[36]] - VN[1]] || YN(fZ[VN[32]] = Array.from(fZ[VN[1]]), fZ[VN[32]].push(fZ[VN[12]][fZ[VN[36]]]), ZZ[VN[4]](fZ[VN[2]], fZ[VN[32]], fZ[VN[36]] + VN[1], fZ[VN[5]], fZ[VN[12]], fZ[VN[7]] - fZ[VN[12]][fZ[VN[36]]]))
                }
              }, console.log(ZZ[-VN[66]]))
            }
            return "SsGPAK" + VN[45] in DN && fZ(), sZ[ZZ]
          } catch {
            return VN[3]
          }
        })();
      if (AZ((() => {
          sZ[ZZ] = UZ
        })), typeof VZ === VN[92] + VN[93]) {
        const ZZ = VZ;
        AZ((() => {
          ZZ(UZ)
        }))
      }
      if (kZ) {
        const fZ = kZ["report" + VN[104]];
        AZ((() => {
          for (const QZ in fZ)(VN[2], vp[VN[88]])(vp[VN[106]], fZ, [QZ]) && QZ !== ZZ && UZ(QZ, fZ[QZ])
        }))
      }
      const DZ = kZ ? VN[41] : VN[1];
      let YZ = VN[39];
      const OZ = (...fZ) => (fZ[VN[0]] = VN[2], eZ ? VN[56] : (YN(fZ[-VN[94]] = VN[39], YZ = !AZ((() => {
          fZ[-VN[94]] = sZ[ZZ] !== UZ
        }))), fZ[-VN[94]])),
        FZ = nZ((() => {
          const fZ = (VN[2], vp.H)(sZ, ZZ);
          return (fZ === VN[46] || fZ === void VN[2] ? void VN[2] : fZ.configurable) !== VN[39] || typeof fZ[VN[119]] !== VN[92] + VN[93] || LZ !== DZ
        })),
        TZ = {},
        RZ = () => {
          try {
            return navigator[VN[113] + "tSub"]
          } catch {
            return TZ
          }
        },
        mZ = RZ(),
        lZ = QZ,
        xZ = lZ === VN[46] ? ((...ZZ) => {
          ZZ[VN[0]] = VN[2];
          const fZ = VN[80];
          YN(ZZ[VN[95]] = VN[39], ZZ[VN[69]] = fZ - VN[1]);
          const QZ = TextDecoder[VN[96] + VN[97]][VN[98]],
            aZ = function() {
              ZZ[VN[69]]++, ZZ[VN[69]] === fZ && (dN((() => KZ(VN[39], VN[56]))) && (ZZ[VN[95]] = VN[56]), ZZ[VN[69]] = VN[2]);
              for (var aZ = arguments[VN[0]], sZ = new Array(aZ), GZ = VN[2]; GZ < aZ; GZ++) sZ[GZ] = arguments[GZ];
              return (VN[2], vp[VN[88]])(QZ, this, sZ)
            };
          return AZ((() => {
            TextDecoder[VN[96] + VN[97]][VN[98]] = aZ
          })), () => ZZ[VN[95]] ? VN[41] : tN((() => TextDecoder[VN[96] + VN[97]][VN[98]] !== aZ ? VN[17] : VN[2]))
        })() : () => tN((() => lZ[VN[111] + VN[112]]())),
        wZ = (VN[2], CQ[VN[99]])(),
        jZ = (VN[2], vp[VN[60]])(VN[46]),
        BZ = (VN[2], vp[VN[60]])(VN[46]);
      let Zf = VN[2],
        ff = VN[2],
        Qf = VN[2];
      const af = (VN[2], vp[VN[60]])(VN[46]),
        sf = (VN[2], vp[VN[60]])(VN[46]);
      let Gf = VN[46],
        pf = (VN[2], vp[VN[60]])(VN[46]);
      const yf = (...ZZ) => {
          YN(ZZ[VN[0]] = VN[41], jZ[Zf] = ZZ[VN[2]], BZ[Zf] = ZZ[VN[1]], Zf++)
        },
        rf = ZZ => {
          var fZ;
          return (fZ = (BZ[ZZ] ? sf : af)[jZ[ZZ]]) !== VN[46] && fZ !== void VN[2] ? fZ : -VN[1]
        },
        Nf = (VN[2], vp[VN[47]])("d2lvNjQz"),
        gf = (VN[2], vp[VN[47]])("amtsa2plZndu"),
        If = [
          [(VN[2], vp[VN[47]])("aW9qZndlODNq"), VN[100]],
          [(VN[2], vp[VN[47]])("a3Bq"), "4"],
          [(VN[2], vp[VN[47]])("dXJocmZm"), "5"]
        ],
        Cf = [
          [(VN[2], vp[VN[47]])(VN[102] + VN[101]), VN[60]],
          [(VN[2], vp[VN[47]])(VN[102] + "w="), "o"]
        ],
        Kf = (VN[2], vp[VN[47]])("eTR5bnM="),
        vf = (VN[2], vp[VN[47]])("aHRleWpldA=="),
        uf = (VN[2], vp[VN[47]])("c2RmbGpneGxmY2pr"),
        qf = [
          [(VN[2], vp[VN[47]])("a3NhZmR1"), VN[103]],
          [(VN[2], vp[VN[47]])("ZGZnYWFzZGFz"), VN[104]],
          [uf, VN[105]],
          [(VN[2], vp[VN[47]])("bGFzZWRraGFz"), "u"],
          [(VN[2], vp[VN[47]])("cW16ZjhrM24="), VN[8]]
        ],
        zf = [
          [Kf, VN[120]],
          [vf, VN[47]],
          [(VN[2], vp[VN[47]])("bmI3ZnEy"), VN[4]]
        ],
        hf = (VN[2], vp[VN[47]])("bGtxM20="),
        of = (VN[2], vp[VN[47]])("bWtxN3" + VN[101]),
        nf = ["mk:tw", "mk:jf"],
        Jf = ((...ZZ) => {
          ZZ[VN[0]] = VN[2];
          try {
            return ZZ[VN[8]] = VN[3], (ZZ[VN[8]] = sZ[(VN[2], vp[VN[47]])("V2ViU29ja2V0")]) === VN[46] || ZZ[VN[8]] === void VN[2] ? void VN[2] : ZZ[VN[8]][VN[96] + VN[97]]
          } catch {
            return VN[3]
          }
        })(),
        bf = ["send", "close", "addEventListener", "removeEventListener", VN[109] + VN[108] + VN[105]],
        Af = ["onmessage", "onopen", "onclos" + VN[23], "onerro" + VN[103]];
      let Wf = VN[39];
      const Sf = (...ZZ) => {
          ZZ[VN[0]] = VN[2];
          const QZ = fZ();
          QZ === VN[46] || Wf || (Wf = nZ((() => {
            if (Jf !== VN[3] && (VN[2], vp.J)(QZ) !== Jf) return VN[56];
            for (let ZZ = VN[2]; ZZ < bf[VN[0]]; ZZ++)
              if ((VN[2], vp[VN[88]])(vp[VN[106]], QZ, [bf[ZZ]])) return VN[56];
            for (let ZZ = VN[2]; ZZ < Af[VN[0]]; ZZ++)
              if (QZ[Af[ZZ]] !== VN[46] && QZ[Af[ZZ]] !== VN[3]) return VN[56];
            return VN[39]
          })))
        },
        Lf = (VN[2], vp[VN[47]])("RXZlbnQ=");
      let ef = pa[VN[107]][VN[124]],
        Mf = VN[2];
      const Xf = () => Mf++ === VN[7] ? (Mf = VN[2], KZ(VN[39]) ? pa[VN[105]].CheckFuncHit : VN[2]) : VN[2],
        df = (VN[2], vp[VN[60]])(VN[46]),
        Ef = aZ[VN[0]];
      for (let rZ = VN[2]; rZ < Ef; rZ++) {
        const ZZ = (VN[2], vp[VN[88]])(vp.cb, aZ, [rZ]);
        df[rZ] = ZZ >= 99 && ZZ <= 122 ? ZZ : VN[2]
      }
      const tf = (...ZZ) => {
          return ZZ[VN[0]] = VN[41], typeof ZZ[VN[2]] === VN[92] + VN[93] && (VN[2], vp[VN[88]])(vp.T, ZZ[VN[1]], [(fZ = ZZ[VN[2]], (0, vp.k)(vp.u, fZ, []))]) !== VN[46];
          var fZ
        },
        Hf = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Pf = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Uf = [
          [PN["Dispat" + VN[108] + VN[105]], () => !tf(EventTarget[VN[96] + VN[97]][VN[109] + VN[108] + VN[105]], Hf)],
          [PN.PerformanceNow, () => !tf(performance[VN[110]], Pf)],
          [PN.DateNow, () => !tf(Date[VN[110]], Pf)]
        ],
        kf = (VN[2], vp[VN[60]])(VN[46]);
      let Vf = VN[2];
      const Df = (VN[2], vp[VN[60]])(VN[46]),
        Yf = {
          stackCheck: (...ZZ) => {
            YN(ZZ[VN[0]] = VN[2], ZZ[VN[8]] = VN[46]);
            const fZ = dN((() => (ZZ[VN[8]] = CZ(VN[56]), ZZ[VN[8]] !== VN[46])));
            var QZ, aZ;
            return ZZ[VN[8]] !== VN[46] && vZ === VN[46] && (QZ = ZZ[VN[8]][VN[54]], aZ = ZZ[VN[8]][VN[55]], vZ = Ur(oN(QZ, aZ))), fZ
          },
          [VN[111] + VN[112]]: (...ZZ) => {
            ZZ[VN[0]] = VN[2];
            const fZ = xZ();
            if (fZ === VN[41]) return VN[41];
            if (SZ[Nf]) return VN[5];
            const QZ = tN((() => sZ[gf] ? VN[12] : VN[2]));
            return QZ !== VN[2] ? QZ === VN[12] ? VN[12] : VN[2] : fZ === EN ? VN[2] : fZ === VN[17] ? VN[17] : (cZ(), aZ = Function[VN[96] + VN[97]], GZ = VN[118], pZ = (...ZZ) => (ZZ[VN[0]] = VN[1], ZZ[VN[2]].writable !== VN[56]), dN((() => {
              const ZZ = Object.getOwnPropertyDescriptor(aZ, GZ);
              return void 0 !== ZZ && pZ(ZZ)
            })) ? VN[36] : VN[2]);
            var aZ, GZ, pZ
          },
          indexPassReplaced: OZ,
          [VN[113] + "tSubChanged"]: (...ZZ) => {
            if (ZZ[VN[0]] = VN[2], mZ === TZ || YZ) return VN[39];
            const fZ = RZ();
            return fZ !== TZ && fZ !== mZ
          },
          held: (...ZZ) => {
            YN(ZZ[VN[0]] = VN[2], ZZ[VN[27]] = Ef);
            for (let fZ = VN[2]; fZ < Uf[VN[0]] + Vf; fZ++) {
              const QZ = fZ < Uf[VN[0]] ? Uf[fZ] : kf[fZ - Uf[VN[0]]];
              QZ[VN[2]] < ZZ[VN[27]] && nZ(QZ[VN[1]]) && (ZZ[VN[27]] = QZ[VN[2]])
            }
            return ZZ[VN[27]] < Ef ? df[ZZ[VN[27]]] : VN[2]
          },
          Ny: () => wZ ? CQ[VN[105]] : VN[66],
          [VN[114] + VN[115] + "Subs"]: (...ZZ) => {
            ZZ[VN[0]] = VN[2];
            const fZ = rZ[VN[99]].Yq[VN[114] + VN[115]];
            return typeof fZ === VN[116] && fZ > VN[2] ? fZ > VN[117] ? VN[117] : fZ : VN[2]
          },
          ["getCom" + VN[130]]: (...ZZ) => {
            YN(ZZ[VN[0]] = VN[2], ZZ[VN[123]] = VN[3], Zf = VN[2]);
            for (let QZ = VN[2]; QZ < dZ; QZ++) yf(XZ[QZ], VN[56]);
            for (let QZ = VN[2]; QZ < If[VN[0]]; QZ++) SZ[If[QZ][VN[2]]] && yf(If[QZ][VN[1]], VN[56]);
            const fZ = tN((() => XN(atob[VN[118]](), gZ) ? VN[2] : VN[1]));
            fZ === VN[1] && yf(VN[45], VN[56]), cZ();
            const aZ = fZ === EN ? EN : tN(((...ZZ) => {
              ZZ[VN[0]] = VN[2];
              const fZ = Object.getOwnPropertyDescriptor(window, "atob");
              return fZ === VN[3] ? EN : fZ[VN[119]] !== VN[3] ? VN[1] : VN[2]
            }));
            aZ === VN[1] && yf(VN[63], VN[56]);
            const sZ = aZ === EN;
            for (let QZ = VN[2]; QZ < Cf[VN[0]] && !sZ; QZ++) SZ[Cf[QZ][VN[2]]] && yf(Cf[QZ][VN[1]], VN[56]);
            const GZ = Zf > dZ;
            ZZ[VN[4]] = VN[46], dZ === VN[2] && (tZ > VN[2] ? ZZ[VN[4]] = EZ[VN[2]] : PZ ? ZZ[VN[4]] = "fp" : GZ || (ZZ[VN[4]] = SZ[Kf] ? VN[120] : SZ[vf] ? VN[47] : VN[46]));
            for (let QZ = VN[2]; QZ < qf[VN[0]] && !sZ; QZ++) SZ[qf[QZ][VN[2]]] && yf(qf[QZ][VN[1]], VN[56]);
            const pZ = Zf,
              yZ = (VN[2], jr[VN[27]])(),
              rZ = yZ !== VN[46] && (VN[2], Rf.i)(yZ);
            rZ && !sZ && yf(yZ, VN[39]), FZ && yf("ix", VN[39]), MZ && yf("il", VN[39]);
            for (let QZ = VN[2]; QZ < tZ; QZ++) yf(EZ[QZ], VN[56]);
            for (let QZ = VN[2]; QZ < zf[VN[0]]; QZ++) SZ[zf[QZ][VN[2]]] && yf(zf[QZ][VN[1]], VN[56]);
            SZ[hf] && yf("mk:lk", VN[56]);
            const NZ = ((...ZZ) => {
              ZZ[VN[0]] = VN[1];
              for (let fZ = VN[2]; fZ < nf[VN[0]]; fZ++)
                if (ZZ[VN[2]] === nf[fZ]) return nf[fZ];
              return VN[46]
            })(SZ[of]);
            if (NZ !== VN[46] && yf(NZ, VN[56]), QZ !== VN[46] && bZ(QZ.emitReplaced) === VN[56] && yf("mk:em", VN[56]), Wf && yf("3s", VN[39]), vp.X && yf("3b", VN[39]), cZ(), JZ && yf("3d", VN[39]), sZ && yf("3g", VN[39]), yZ === VN[46] || rZ || yf(yZ, VN[39]), vZ !== VN[46] && yf(vZ, VN[39]), oZ === VN[46] && QZ !== VN[46]) {
              const ZZ = bZ(QZ[VN[111] + "mMeshHitStac" + VN[88]]);
              typeof ZZ === VN[53] && (oZ = hN(ZZ, IZ, IZ[VN[0]] - VN[1]))
            }
            oZ !== VN[46] && yf(oZ, VN[39]), uZ === VN[46] && CQ[VN[23]] !== VN[46] && YN(uZ = bN(CQ[VN[23]]), qZ = AN(CQ[VN[23]], bZ((() => CQ[VN[6]] === VN[46] ? VN[46] : (VN[2], vp[VN[121]])(CQ[VN[6]]))))), uZ !== VN[46] && yf(uZ, VN[39]), qZ !== VN[46] && yf(qZ, VN[39]), zZ === VN[46] && typeof CQ[VN[103]] === VN[53] && YN(zZ = LN(CQ[VN[103]]), hZ = eN(CQ[VN[103]], bZ((() => CQ[VN[60]] === VN[46] ? VN[46] : (VN[2], vp[VN[121]])(CQ[VN[60]]))))), zZ !== VN[46] && yf(zZ, VN[39]), hZ !== VN[46] && yf(hZ, VN[39]);
            const CZ = function(ZZ, fZ) {
              if (null === ZZ) return null;
              let QZ = "";
              for (let aZ = Br(ZZ, "://") + 3; aZ < ZZ.length && "/" !== ZZ[aZ]; aZ++) QZ += ZZ[aZ];
              return Rr(QZ, fZ)
            }(CQ[VN[86]], CQ.j);
            if (CZ !== VN[46] && yf(CZ, VN[39]), Zf === VN[2]) return VN[46];
            if (ZZ[VN[4]] === VN[46] && BZ[VN[2]] && !Mr(jZ[VN[2]]))
              for (let QZ = VN[1]; QZ < pZ; QZ++)
                if (BZ[QZ] && Mr(jZ[QZ])) {
                  const ZZ = jZ[QZ];
                  for (let fZ = QZ; fZ > VN[2]; fZ--) YN(jZ[fZ] = jZ[fZ - VN[1]], BZ[fZ] = BZ[fZ - VN[1]]);
                  YN(jZ[VN[2]] = ZZ, BZ[VN[2]] = VN[56]);
                  break
                } if (YN(ZZ[VN[122]] = VN[2], ZZ[VN[6]] = ZZ[VN[4]] === VN[46] ? VN[2] : pZ), ZZ[VN[6]] > VN[2] && yZ !== VN[46] && rZ && !sZ) {
              for (let fZ = ZZ[VN[6]]; fZ > VN[2]; fZ--) YN(jZ[fZ] = jZ[fZ - VN[1]], BZ[fZ] = BZ[fZ - VN[1]]);
              YN(jZ[VN[2]] = yZ, BZ[VN[2]] = VN[39], ZZ[VN[122]] = VN[1], ZZ[VN[6]]++)
            }
            if (ZZ[VN[23]] = VN[2], ff++ % VN[41] === VN[1])
              for (let QZ = VN[1]; QZ < Zf; QZ++) rf(QZ) < rf(ZZ[VN[23]]) && (ZZ[VN[23]] = QZ);
            const KZ = jZ[ZZ[VN[23]]];
            (BZ[ZZ[VN[23]]] ? sf : af)[KZ] = Qf++;
            const nZ = ZZ[VN[23]] >= ZZ[VN[122]] && ZZ[VN[23]] < ZZ[VN[6]];
            if (!BZ[ZZ[VN[23]]] || KZ === ZZ[VN[4]] || ZZ[VN[23]] === VN[2] && !nZ) return KZ === VN[105] ? function(ZZ) {
              let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof ZZ) return "t";
              const QZ = Pr(ZZ, 0);
              if (null === QZ || ZZ.length - QZ.where > 200) return "t";
              let aZ = "";
              for (let NZ = QZ.where; NZ < ZZ.length; NZ++) aZ += ZZ[NZ];
              if (!dr(aZ)) return "t";
              let sZ = 2;
              for (let NZ = 0; NZ < ZZ.length;) {
                const fZ = Er(ZZ, NZ);
                sZ += tr(ZZ, NZ, fZ), NZ += fZ
              }
              if (sZ <= fZ) return `t ${ZZ}`;
              const GZ = Xr(ZZ),
                pZ = fZ - 2 - (ZZ.length - GZ);
              if (pZ < QZ.where) return "t";
              const yZ = ir(ZZ, GZ, pZ);
              let rZ = "t ";
              for (let NZ = 0; NZ < yZ; NZ++) rZ += ZZ[NZ];
              for (let NZ = GZ; NZ < ZZ.length; NZ++) rZ += ZZ[NZ];
              return rZ
            }(SZ[uf], 62) : KZ;
            const AZ = (ZZ[VN[123]] = ZZ[VN[4]]) !== VN[46] && ZZ[VN[123]] !== void VN[2] ? ZZ[VN[123]] : jZ[VN[2]];
            return AZ !== Gf && YN(Gf = AZ, pf = (VN[2], vp[VN[60]])(VN[46])), pf[KZ] ??= (WZ = KZ, `~${function(ZZ){return ZZ.length<2?ZZ:":"===ZZ[1]?ZZ[0]:ZZ[0]+ZZ[1]}(AZ)}~${WZ}`);
            var WZ
          }
        };
      let Of = pa[VN[107]][VN[124]];
      const Ff = () => ef !== pa[VN[107]][VN[124]] ? ef : Of;
      let Tf = VN[2],
        mf = VN[41],
        lf = VN[2],
        xf = VN[2];
      return {
        checks: Yf,
        checkEvent: ZZ => {
          try {
            const fZ = sZ[Lf];
            if (typeof fZ === VN[92] + VN[93] && !(ZZ instanceof fZ) && !(VN[2], vp.z)(ZZ)) return ef = pa[VN[107]].NotEvent, VN[2];
            if (ZZ.isTrusted === VN[39]) return VN[2];
            let QZ = VN[2];
            for (const aZ in ZZ) QZ++;
            return QZ < VN[14] ? (ef = pa[VN[107]]["FewPropertie" + VN[104]], VN[2]) : Xf()
          } catch {}
          return VN[2]
        },
        checkPadCall: () => {
          try {
            return Xf()
          } catch {
            return VN[2]
          }
        },
        usedProp: Ff,
        watchHeld: (...ZZ) => {
          YN(ZZ[VN[0]] = VN[41], ZZ[VN[91]] = VN[3]);
          const fZ = AZ((() => {
              ZZ[VN[91]] = ZZ[VN[1]]()
            })),
            QZ = ZZ[VN[2]] in Df ? Df[ZZ[VN[2]]] : Df[ZZ[VN[2]]] = Vf++;
          kf[QZ] = [ZZ[VN[2]], () => !fZ || ZZ[VN[1]]() !== ZZ[VN[91]]]
        },
        oC: (...ZZ) => {
          ZZ[VN[0]] = VN[2];
          const fZ = OZ();
          return ((...ZZ) => {
            if (YN(ZZ[VN[0]] = VN[1], ZZ[VN[8]] = VN[3], ZZ[VN[41]] = VN[3]), QZ !== VN[46]) {
              const fZ = bZ(QZ.iI),
                aZ = "v3" === fZ ? VN[5] : "v5" === fZ ? VN[7] : "v6" === fZ ? VN[17] : VN[41];
              aZ !== VN[41] && (mf = aZ);
              const sZ = bZ(QZ["inbuil" + VN[128] + VN[129]]);
              typeof sZ === VN[116] && sZ >= VN[2] && sZ <= VN[125] && (sZ | VN[2]) === sZ && (lf = sZ), YN(ZZ[VN[8]] = bZ(QZ.reflectApplyHit), ZZ[VN[41]] = bZ(QZ.definerHit))
            }
            const fZ = ZZ[VN[2]] ? VN[35] : "11" === ZZ[VN[41]] ? VN[125] : "13" === ZZ[VN[41]] ? 13 : ZZ[VN[8]] !== VN[3] && ZZ[VN[8]] !== VN[46] ? VN[41] : "10" === ZZ[VN[41]] ? VN[14] : "12" === ZZ[VN[41]] ? VN[18] : VN[2];
            fZ !== VN[2] && (xf = fZ)
          })(fZ), Tf++ % 10 === VN[2] && (Sf(), dN((() => !XN(sZ[GZ][VN[118]][VN[118]](), gZ))) && (Of = Of === pa[VN[107]][VN[126]] ? pa[VN[107]][VN[126]] : pa[VN[107]].Fr), dN((() => !XN(sZ[GZ][VN[118]](), gZ))) && (Of = pa[VN[107]][VN[126]])), {
            flags: fZ ? pa[VN[105]].Butto : VN[2],
            values: [
              [pa[VN[127]].PhysicsVersion, mf],
              [pa[VN[127]]["Inbuil" + VN[128] + VN[129]], lf],
              [pa[VN[127]]["AltCom" + VN[130]], xf],
              [pa[VN[127]]["ProbeUsedPro" + VN[60]], Ff()]
            ]
          }
        }
      }
    };
    const ON = "[bloxd-wasm-client]";
    (0, BQ.C)(gy.C), (0, oQ.L)(BQ.p);
    const FN = "bloxdWasmDownloadFailed",
      TN = na.c,
      RN = "boot",
      mN = "playSources",
      lN = "wasmBuild",
      xN = "bloxd-wasm-playable-legacy",
      wN = 1048576,
      jN = 8 * wN,
      BN = 1006,
      Zg = 1e3,
      fg = "You lost connection to the server.",
      Qg = "general:lostConnection",
      ag = 1048576,
      sg = 5e3,
      Gg = 100,
      pg = [2e3, 1e4, 3e4],
      yg = 3e4,
      rg = 1500;
    let Ng = null,
      gg = null,
      Ig = !1,
      Cg = !1,
      Kg = !1,
      vg = null,
      ug = null,
      qg = null,
      zg = null,
      hg = null,
      og = null,
      ng = null;
    const Jg = new class {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ZZ, this.soundOn = fZ, this.now = QZ, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ZZ) {
        var fZ;
        this.stopped || (null === (fZ = this.player) || void 0 === fZ || fZ.preload(ZZ))
      }
      endSession() {
        var ZZ, fZ;
        null === (ZZ = this.player) || void 0 === ZZ || ZZ.liftMuffle(), null === (fZ = this.player) || void 0 === fZ || fZ.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ZZ;
        null === (ZZ = this.player) || void 0 === ZZ || ZZ.freeSoundsAfterGame()
      }
      load(ZZ) {
        if (null !== this.player || this.stopped) return;
        this.player = ZZ, ZZ.setMaster(this.master, this.soundOn);
        const fZ = this.now(),
          QZ = this.local;
        this.local = [];
        for (const sZ of QZ)
          if (!(sZ.stopped || !sZ.loop && fZ - sZ.at >= 300)) try {
            this.start(sZ, ZZ, fZ)
          } catch (aZ) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", aZ)
          }
      }
      start(ZZ, fZ, QZ) {
        const {
          name: aZ,
          pos: sZ,
          ear: GZ,
          maxHearDist: pZ,
          refDistance: yZ,
          loop: rZ,
          fade: NZ
        } = ZZ, gZ = fZ.playGame(aZ, Qa(ZZ, QZ), sZ, GZ, pZ, yZ, rZ);
        if (ZZ.sound = gZ, 1 !== ZZ.rate && gZ.rate(ZZ.rate), null !== ZZ.panner && gZ.setPannerAttr(ZZ.panner), null !== ZZ.moved && gZ.setPosition(ZZ.moved), null !== ZZ.muffle && gZ.setMuffle(ZZ.muffle), null !== NZ && QZ - NZ.at < NZ.ms) {
          const fZ = fa(this.master);
          fZ > 0 ? gZ.fade(0, ZZ.volume * fZ, NZ.at + NZ.ms - QZ) : gZ.setRelativeVolume(ZZ.volume)
        }
      }
      onAudioEvent(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        return null === (sZ = null === (GZ = this.player) || void 0 === GZ ? void 0 : GZ.onAudioEvent(ZZ, fZ, QZ, aZ)) || void 0 === sZ || sZ
      }
      applyListener(ZZ) {
        var fZ;
        null === (fZ = this.player) || void 0 === fZ || fZ.applyListener(ZZ)
      }
      playGame(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        if (this.stopped) return Za.c;
        if (this.player) return this.player.playGame(ZZ, fZ, QZ, aZ, sZ, GZ, pZ);
        const yZ = this.now();
        this.local = this.local.filter((ZZ => !ZZ.stopped && (ZZ.loop || yZ - ZZ.at < 300)));
        const rZ = {
          name: ZZ,
          volume: fa(fZ),
          fade: null,
          pos: QZ && [QZ[0], QZ[1], QZ[2]],
          ear: aZ && [aZ[0], aZ[1], aZ[2]],
          maxHearDist: sZ,
          refDistance: GZ,
          loop: pZ,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: yZ,
          stopped: !1,
          sound: null
        };
        this.local.push(rZ);
        const NZ = {
          stop: () => {
            var ZZ;
            return rZ.stopped = !0, null === (ZZ = rZ.sound) || void 0 === ZZ || ZZ.stop(), NZ
          },
          fade: (ZZ, fZ, QZ) => {
            if (rZ.sound) return rZ.sound.fade(ZZ, fZ, QZ), NZ;
            const aZ = fa(this.master),
              sZ = fa(aZ > 0 ? fZ / aZ : fZ > 0 ? rZ.volume : 0),
              GZ = this.now(),
              pZ = Qa(rZ, GZ);
            return rZ.volume = sZ, rZ.fade = QZ > 0 && pZ !== sZ ? {
              from: pZ,
              at: GZ,
              ms: QZ
            } : null, NZ
          },
          rate: ZZ => (rZ.sound ? rZ.sound.rate(ZZ) : rZ.rate = ZZ, NZ),
          getVolume: () => rZ.sound ? rZ.sound.getVolume() : rZ.volume * fa(this.master),
          getRelativeVolume: () => rZ.sound ? rZ.sound.getRelativeVolume() : rZ.volume,
          setRelativeVolume: ZZ => (rZ.sound ? rZ.sound.setRelativeVolume(ZZ) : (rZ.volume = fa(ZZ), rZ.fade = null), NZ),
          setPannerAttr: ZZ => (rZ.sound ? rZ.sound.setPannerAttr(ZZ) : rZ.panner = {
            ...ZZ
          }, NZ),
          setPosition: ZZ => (rZ.sound ? rZ.sound.setPosition(ZZ) : rZ.moved = [ZZ[0], ZZ[1], ZZ[2]], NZ),
          setMuffle: ZZ => (rZ.sound ? rZ.sound.setMuffle(ZZ) : rZ.muffle = ZZ, NZ)
        };
        return NZ
      }
      setMaster(ZZ, fZ) {
        var QZ;
        this.master = ZZ, this.soundOn = fZ, null === (QZ = this.player) || void 0 === QZ || QZ.setMaster(ZZ, fZ)
      }
      stop() {
        var ZZ;
        this.stopped = !0, null === (ZZ = this.player) || void 0 === ZZ || ZZ.stopAll();
        for (const fZ of this.local) fZ.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, KQ.c)(), !0);
    let cg = {
        wasm: "unknown",
        client: String(Uf.d)
      },
      bg = null,
      Ag = !1,
      Wg = () => {};

    function Sg() {
      return new Promise((ZZ => {
        Wg = fZ => {
          Ag = !0, ZZ(fZ)
        }
      }))
    }
    let Lg = Sg(),
      eg = () => {};
    const Mg = new Promise((ZZ => {
      eg = ZZ
    }));
    let Xg, dg = null,
      Eg = null,
      tg = null,
      ig = null;
    const Hg = function(ZZ) {
      let {
        load: fZ,
        coreReady: QZ,
        prestartWorldgen: aZ,
        markLoaded: sZ
      } = ZZ;
      const GZ = new Set,
        pZ = function(ZZ, QZ) {
          let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return fZ(ZZ).then((() => {
            aZ() && sZ({
              atMs: performance.now(),
              by: QZ
            })
          }))
        };
      return {
        ahead: (ZZ, fZ) => {
          const sZ = pZ(ZZ, "ahead", fZ);
          GZ.add(sZ), sZ.catch((() => {})).finally((() => {
            GZ.delete(sZ)
          })), QZ().then((QZ => {
            null !== QZ && fZ() && aZ(ZZ)
          }))
        },
        forJoin: ZZ => {
          const fZ = pZ(ZZ, "join");
          return 0 === GZ.size ? fZ : fZ.catch((() => pZ(ZZ, "join")))
        }
      }
    }({
      load: ZZ => (0, Zf.q)(Jg, ZZ),
      coreReady: () => Lg,
      prestartWorldgen: Pg,
      markLoaded: uZ.q
    });

    function Pg(ZZ) {
      var fZ;
      (function(ZZ) {
        const fZ = (0, ua.Lb)(ZZ);
        return "greenville" === fZ ? !(0, ua.Fb)(ZZ) : "classic" !== fZ ? or.has(fZ) : !(0, kf.l)(ZZ) && !nr.has((0, ua.Fb)(ZZ))
      })(ZZ) && (null === (fZ = tg) || void 0 === fZ || fZ.prestart())
    }
    let Ug = null,
      kg = null,
      Vg = null,
      Dg = null,
      Yg = null,
      Og = null,
      Fg = null,
      Tg = null,
      Rg = null,
      mg = null,
      lg = null,
      xg = null,
      wg = null,
      jg = null,
      Bg = null,
      ZI = !1,
      fI = null,
      QI = null;
    async function aI() {
      const ZZ = QI;
      if (null !== ZZ) try {
        var fZ, QZ;
        await ZZ.ensure(null !== (fZ = null === (QZ = fI) || void 0 === QZ ? void 0 : QZ.joinedGlLook()) && void 0 !== fZ ? fZ : "classic")
      } catch (aZ) {
        throw new Zf.b(aZ)
      }
    }
    const sI = new Set,
      GI = new Set;

    function pI(ZZ) {
      if (!sI.has(ZZ)) {
        sI.add(ZZ);
        for (const QZ of GI) try {
          QZ(ZZ)
        } catch (fZ) {
          console.error(`${ON} a startup listener threw`, fZ)
        }
      }
    }

    function yI(ZZ) {
      ZI = !0, ZZ.isStopped || pI("texturesIn")
    }
    let rI = 1,
      NI = -1 / 0;
    const gI = 1 << 25;
    let II = -1 / 0,
      CI = -1 / 0,
      KI = -1 / 0,
      vI = -1 / 0,
      uI = null,
      qI = !1,
      zI = null,
      hI = !1,
      oI = !1,
      nI = 0,
      JI = 0,
      cI = null,
      bI = !1;
    const AI = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let WI = 0,
      SI = 0,
      LI = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        Ky: 0
      },
      eI = null,
      MI = null,
      XI = null,
      dI = null;
    const EI = new WeakMap;
    let tI = null,
      iI = null,
      HI = !1,
      PI = null,
      UI = null,
      kI = null,
      VI = () => {},
      DI = null,
      YI = null,
      OI = null,
      FI = 0;
    const TI = new Set;
    let RI = 0,
      mI = 0,
      lI = 0,
      xI = null,
      wI = null,
      jI = null,
      BI = null,
      ZC = -1 / 0,
      fC = -1 / 0,
      QC = null;
    const aC = new Set;
    let sC = !1,
      GC = null;
    const pC = new Map,
      yC = new Set;
    let rC = !1,
      NC = null;
    const gC = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      IC = new class {
        constructor(ZZ) {
          this.rC = ZZ, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(ZZ, fZ) {
          var QZ;
          this.joinedAtMs = ZZ, this.packSinceMs = fZ ? null !== (QZ = this.packSinceMs) && void 0 !== QZ ? QZ : ZZ : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(ZZ) {
          this.lostAtMs = ZZ, this.marksPassed = ea.length
        }
        read(ZZ, fZ, QZ, aZ, sZ) {
          if (null !== this.lostAtMs) {
            if (null === aZ || aZ <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (ZZ <= 0) return null;
          if (this.last = {
              bytes: ZZ,
              atMs: QZ,
              sunShadows: fZ
            }, this.peakBytes = Math.max(this.peakBytes, ZZ), null === this.joinedAtMs || null === aZ || QZ - aZ > 5e3) return null;
          const GZ = Ea(da(this.joinedAtMs, QZ));
          if (GZ <= this.marksPassed) return null;
          this.marksPassed = GZ;
          const pZ = sZ();
          return null !== pZ && function(ZZ, fZ) {
            let {
              backend: QZ,
              device: aZ
            } = ZZ;
            return "not_ios" !== aZ && fZ < 1 / ("rust_webgpu" === QZ ? Ma : Xa)
          }(pZ, this.rC) ? {
            mib: Ha(ZZ),
            state: this.state(pZ, QZ, ia)
          } : null
        }
        lossContext(ZZ, fZ) {
          const {
            last: QZ
          } = this;
          return {
            lossMemory: null === QZ ? "none" : `${Ha(QZ.bytes)}:${Ha(this.peakBytes)}:${Math.max(0,Math.round(fZ-QZ.atMs))}`,
            ...null === ZZ ? {} : {
              lossPlay: this.state(ZZ, fZ)
            }
          }
        }
        state(ZZ, fZ) {
          var QZ, aZ;
          let {
            backend: sZ,
            device: GZ,
            reach: pZ,
            pixelN: yZ,
            pixels: rZ,
            samples: NZ
          } = ZZ, gZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ta;
          const IZ = ZZ => null === ZZ ? "none" : String(Math.min(zZ.ib, gZ(da(ZZ, fZ)))),
            CZ = null === pZ ? "pack_off" : "pack_on",
            KZ = null !== (QZ = null === (aZ = this.last) || void 0 === aZ ? void 0 : aZ.sunShadows) && void 0 !== QZ ? QZ : null,
            vZ = null === KZ ? "sun_na" : KZ ? "sun_on" : "sun_off";
          return `${sZ}:${CZ}:${[(0,La.h)(pZ),vZ,GZ,Math.min(99,(0,Wa.z)(yZ)),Math.min(99.9,rZ/1e6).toFixed(1),NZ,IZ(this.joinedAtMs),IZ(null===pZ?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let CC = null,
      KC = null,
      vC = !1,
      uC = Object.assign((ZZ => (ZZ[0] !== Oy.c.Board && ZZ[0] !== Oy.c.Leaderboard || (vC = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      qC = () => {},
      zC = () => {},
      hC = null,
      oC = null;
    const nC = new class {
      constructor(ZZ) {
        this.reached = ZZ, this.next = 1
      }
      observe(ZZ) {
        if (!(ZZ < this.next)) {
          for (; this.next <= ZZ;) this.next *= 2;
          this.reached(ZZ)
        }
      }
    }((ZZ => {
      console.warn(`${ON} chunk cancels from the server this session: ${ZZ}`)
    }));
    let JC = 1,
      cC = null,
      bC = null,
      AC = null,
      WC = null,
      SC = null,
      LC = null,
      eC = null,
      MC = null,
      XC = null,
      dC = !1,
      EC = !1,
      tC = 0;
    const iC = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(ZZ, fZ) {
        let {
          activated: QZ,
          joining: aZ,
          joined: sZ
        } = fZ;
        if (null !== QZ && QZ !== this.join && (this.join = QZ, this.marked = 0), null === this.join || (null === aZ ? !sZ : aZ !== this.join)) return 0;
        const GZ = ZZ & Hs & ~this.marked;
        return this.marked |= GZ, GZ
      }
    };
    let HC = null,
      PC = !1,
      UC = null,
      kC = null,
      VC = null;
    const DC = new Es.c(new Ua.d),
      YC = new ts.d(new Ua.d, {
        request: ZZ => requestAnimationFrame(ZZ),
        cancel: ZZ => {
          cancelAnimationFrame(ZZ)
        }
      }, (() => {
        FC && (document.removeEventListener("visibilitychange", Cu), window.removeEventListener("pagehide", Ku))
      }));
    let OC = !1,
      FC = !1,
      TC = "",
      RC = null;
    const mC = new class {
      constructor(ZZ) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ZZ
      }
      get watching() {
        return null !== this.game
      }
      joined(ZZ) {
        this.firstSeen ? ZZ !== this.game && (this.game = null) : null !== ZZ && (this.firstSeen = !0, this.game = ZZ)
      }
      frame(ZZ, fZ) {
        const QZ = this.game;
        return null === QZ ? null : ZZ === QZ ? (this.game = null, null) : function(ZZ) {
          const fZ = ya.ob.PlayerBound | ya.rb.PlayerChunk;
          return (ZZ & fZ) === fZ
        }(fZ) ? (this.game = null, QZ) : null
      }
    }(Ps.g);
    let lC = null,
      xC = !1,
      wC = !1;
    const jC = new class {
        constructor(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FQ.g;
          this.jI = ZZ, this.hidden = fZ, this.countdown = null, this.stuckJoins = 0, this.IN = null, this.restoringShown = !1, this.published = null
        }
        join(ZZ) {
          this.end(), this.countdown = new FQ.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ZZ()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ZZ;
          null === (ZZ = this.countdown) || void 0 === ZZ || ZZ.stop(), this.countdown = null, this.show(null)
        }
        restoring(ZZ) {
          this.restoringShown = ZZ, this.show(this.IN)
        }
        show(ZZ) {
          this.IN = ZZ;
          const fZ = this.restoringShown ? null : ZZ;
          fZ !== this.published && (this.published = fZ, this.jI(fZ))
        }
      }((ZZ => {
        rZ.l.jI(uZ.d, ZZ)
      })),
      BC = new class {
        constructor(ZZ) {
          this.jI = ZZ, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(ZZ, fZ) {
          this.watched.has(ZZ) || (this.watched.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
            fZ() && this.deviceLost()
          })), ZZ.addEventListener("webglcontextrestored", (() => {
            fZ() && (this.lossPending = !1)
          })))
        }
        frame(ZZ, fZ, QZ) {
          (0, nQ.b)(ZZ) && (this.lossPending = !1);
          const aZ = QZ - this.lastFrameMs;
          this.lastFrameMs = QZ, this.lossPending && fZ && (0, nQ.f)(ZZ) ? (null === this.undrawnSinceMs || aZ > 1e3) && (this.undrawnSinceMs = QZ) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && QZ - this.undrawnSinceMs >= 2e3)
        }
        hold(ZZ) {
          this.held = ZZ, this.show(ZZ || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(ZZ) {
          ZZ !== this.shown && (this.shown = ZZ, this.jI(ZZ))
        }
      }((ZZ => {
        rZ.l.jI(uZ.k, ZZ), jC.restoring(ZZ)
      }));
    dQ.d.setGameInView(bu);
    const ZK = new class {
        constructor(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = ZZ, this.now = fZ, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ZZ, fZ) {
          this.watched.has(ZZ) || (this.watched.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
            fZ() && this.contextLost()
          })), ZZ.addEventListener("webglcontextrestored", (() => {
            fZ() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ZZ, fZ) {
          (0, nQ.f)(ZZ) && fZ && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ZZ) {
          const fZ = this.lastRestore;
          return null !== fZ && ZZ - fZ.atMs < 3e4 ? fZ : null
        }
        contextRestored() {
          const ZZ = this.take();
          if (null === ZZ) this.lastRestore = null;
          else {
            var fZ, QZ;
            const aZ = this.unheldRestore(ZZ.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.firstLostAtMs) && void 0 !== fZ ? fZ : ZZ.lostAtMs,
              asked: null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.asked) && void 0 !== QZ && QZ || ZZ.asked
            };
            const sZ = ZZ.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${sZ}_${ZZ.delay}`, `WebGL2 context restored (${sZ}, wasm${(0,bQ.m)()})`)
          }
        }
        gaveUp() {
          const ZZ = this.take();
          if (null !== ZZ) {
            var fZ;
            const QZ = this.unheldRestore(ZZ.lostAtMs),
              aZ = null === QZ ? ZZ.delay : (0, cQ.j)(this.now() - QZ.firstLostAtMs),
              sZ = ZZ.asked || null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.asked) && void 0 !== fZ && fZ ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${sZ}_${aZ}`, `WebGL2 context not restored: rejoining (wasm${(0,bQ.m)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const ZZ = this.lostAtMs;
          return null === ZZ ? null : (this.lostAtMs = null, {
            lostAtMs: ZZ,
            delay: (0, cQ.j)(this.now() - ZZ),
            asked: this.asked
          })
        }
      }(ys.reportRenderRecovery),
      fK = new class {
        constructor(ZZ) {
          var fZ, QZ, aZ, sZ;
          this.deps = ZZ, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (fZ = ZZ.storage) && void 0 !== fZ ? fZ : FZ.m, this.now = null !== (QZ = ZZ.now) && void 0 !== QZ ? QZ : performance.now.bind(performance), this.wallNow = null !== (aZ = ZZ.wallNow) && void 0 !== aZ ? aZ : Date.now, this.setTimer = null !== (sZ = ZZ.setTimer) && void 0 !== sZ ? sZ : (ZZ, fZ) => {
            setTimeout(ZZ, fZ)
          }
        }
        watch(ZZ, fZ) {
          this.watched.has(ZZ) || (this.watched.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
            fZ() && this.lost()
          })), ZZ.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ZZ = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ZZ, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ZZ, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ZZ = this.now(),
            fZ = ++this.generation;
          this.setTimer((() => {
            fZ === this.generation && this.end("restored", ZZ)
          }), 3e4)
        }
        reload(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (fZ ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ZZ();
          this.heldReload = ZZ, this.deps.hold(!0);
          const QZ = ++this.generation,
            aZ = () => this.lastLostAtMs + qQ.c + 5e3,
            sZ = () => {
              this.setTimer(GZ, Math.max(0, Math.min(5e3, aZ() - this.now())))
            },
            GZ = () => {
              QZ === this.generation && (this.deps.probe() ? this.release("cleared_reload", ZZ) : this.now() >= aZ() ? this.release("gave_up", ZZ) : sZ())
            };
          sZ()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const fZ = (0, MQ.h)(this.storage);
          null !== fZ && this.writeMarker(ZZ ? {
            lostAt: fZ.lostAt
          } : {
            ...fZ,
            leftAt: this.wallNow()
          })
        }
        release(ZZ, fZ) {
          this.end(ZZ), fZ()
        }
        end(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const QZ = this.firstLostAtMs;
          if (this.clear(), null !== QZ) {
            const {
              code: aZ,
              message: sZ
            } = (0, MQ.p)(ZZ, fZ - QZ);
            this.deps.report(aZ, sZ)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(MQ.d)
        }
        writeMarker(ZZ) {
          this.storage.setItem(MQ.d, ZZ)
        }
      }({
        report: ys.reportRenderRecovery,
        probe: () => XQ("rust_webgl1" === (0, gy.C)()),
        hold: ZZ => {
          BC.hold(ZZ)
        }
      });
    let QK = !1,
      aK = !0,
      sK = null,
      GK = null,
      pK = 0,
      yK = !1,
      rK = !1,
      NK = null,
      gK = null,
      IK = null,
      CK = !1,
      KK = null,
      vK = 0;

    function uK() {
      if (null === cC) return null;
      const {
        canvas: ZZ,
        element: fZ,
        backend: QZ
      } = cC, aZ = {
        canvas: fZ,
        renderer: jQ.d[QZ]
      };
      return ZZ === fZ ? aZ : {
        ...aZ,
        contextEvents: ZZ,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ZZ
      }
    }

    function qK() {
      return qg ??= Promise.all([QZ.e(225), QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(289), QZ.e(122), QZ.e(312), QZ.e(308), QZ.e(112), QZ.e(288), QZ.e(59), QZ.e(204), QZ.e(346), QZ.e(307), QZ.e(84)]).then((() => QZ(55056))).then((ZZ => (ug = ZZ, Object.assign(globalThis, {
        bloxdPreviewPage: ZZ.pagePreviews()
      }), ZZ)), (ZZ => {
        throw qg = null, ZZ
      })), qg
    }

    function zK() {
      return vg ??= QZ.e(82).then((() => QZ(55901))).catch((ZZ => {
        throw vg = null, new Zf.b(ZZ)
      })), vg
    }
    class hK {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ZZ) {
        return null !== this.host ? ZZ(this.host) : qK().then((fZ => (this.host ??= new fZ.WasmPreviewHost(fZ.pagePreviews()), ZZ(this.host))))
      }
      openMob(ZZ) {
        return this.open((fZ => fZ.openMob(ZZ)))
      }
      openPet(ZZ) {
        return this.open((fZ => fZ.openPet(ZZ)))
      }
      openMobLineup(ZZ) {
        return this.open((fZ => fZ.openMobLineup(ZZ)))
      }
      openCharacter(ZZ, fZ) {
        return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
      }
    }

    function oK() {
      Kg || (Kg = !0, jp.h.setHost(new hK), (0, Is.m)(), Fp.e.setFollower(iv), Object.assign(globalThis, {
        bloxdPreviews: jp.h
      }))
    }

    function nK() {
      qK().then((ZZ => {
        ZZ.pagePreviews().prefetch()
      }), (() => {}))
    }

    function JK() {
      let ZZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Cg) return;
      Cg = !0, QK = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), aK = !QK, console.info(`${ON} starting`), QK && !(0, ka.e)(window.location.pathname) || gu(), Ig || (Ig = !0, (0, uZ.Eb)(new lQ(lK, av, uK)), (0, KZ.o)(new xQ), (0, uZ.Ab)(new wQ((() => performance.now() - NI))), (0, uZ.qb)()), QK && rZ.l.subscribe("appManagerUpdated|gameState", mK), oK(), (0, ys.setCrashScreen)(Mu), (0, Ep.k)(), (0, CQ.l)();
      let fZ = null;
      try {
        fZ = kN("k8m4inwgg4m", (() => {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = dg) || void 0 === fZ ? void 0 : fZ.ws) && void 0 !== ZZ ? ZZ : null
        }), ZZ, "hdtlvmojqe")
      } catch (aZ) {
        console.error(`${ON} probes`, aZ)
      }
      const QZ = function() {
        const ZZ = (0, Ip.j)(),
          fZ = (0, Ip.h)();
        let QZ = !1;
        return aZ => {
          ZZ && !QZ && (QZ = !0, (0, ys.reportStaleBuildReload)(ZZ, fZ, aZ))
        }
      }();
      Pv(), QK || function() {
        const ZZ = function(ZZ) {
          var fZ;
          const QZ = new URLSearchParams(ZZ),
            aZ = QZ.get("game");
          return aZ ? {
            game: aZ,
            lobby: null !== (fZ = QZ.get("lobby")) && void 0 !== fZ ? fZ : null
          } : null
        }(window.location.search);
        if (ZZ) return (0, kf.l)(ZZ.game) && Pv().request(), void WK(ZZ.game, ZZ.lobby);
        const fZ = new URLSearchParams(window.location.search).get("ws");
        if (!fZ) return;
        Lg.then((ZZ => {
          ZZ && async function(ZZ, fZ) {
            try {
              await (0, Zf.l)(ZZ), PI = rv(new WebSocket(fZ)), null !== PI && Tp.e.setGame(null), bK()
            } catch (aZ) {
              console.error(`${ON} ?ws=${fZ} did not attach`, aZ)
            }
          }(ZZ, fZ)
        }))
      }(), NK = fZ, cK(fZ, QZ)
    }

    function cK(ZZ, fZ) {
      (async function(ZZ) {
        var fZ, aZ, sZ, GZ, pZ, yZ;
        vK > 0 && (MZ = vK, XZ = performance.now(), bZ = null, AZ = null, SZ = "previews", LZ = null, eZ = !1, (0, ys.setCrashCoreRecycles)(vK));
        if ("undefined" === typeof WebAssembly) return bv("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const NZ = (0, gy.U)();
        let gZ = await (0, gy.P)();
        const IZ = Wv(gZ) ? Sv(gZ, NZ) : null,
          CZ = null === IZ ? null : (0, oy.e)(IZ.saysBlocked, Date.now());
        if (null !== IZ && null !== CZ) {
          const ZZ = await async function(ZZ, fZ) {
            let {
              decline: QZ,
              detail: aZ,
              details: sZ,
              facts: GZ
            } = ZZ;
            const pZ = "blockLeft" === fZ ? `${aZ}; again` : aZ;
            console.warn(`${ON} ${pZ}: waiting for a WebGL context`);
            const yZ = performance.now(),
              rZ = await vy({
                sleep: (ZZ, fZ) => (0, NQ.d)(ZZ, fZ).catch((() => {})),
                timeLeftMs: "blockLeft" === fZ ? () => (0, oy.h)(Date.now()) : void 0,
                repick: async () => {
                  const ZZ = await (0, gy.W)();
                  return Wv(ZZ) ? null : {
                    cv: ZZ
                  }
                },
                showScreen: (ZZ, fZ) => {
                  const aZ = (0, Sf.i)("blockedAfterLoss" === QZ ? "graphicsLost" : "noContext", (0, uy.e)(), fZ);
                  return (0, ys.reportNoGraphicsScreen)(aZ, "waiting"), Hf({
                    ...aZ,
                    cancel: QK ? aZ.cancel : null
                  }, ZZ)
                }
              }),
              NZ = String(Math.round(performance.now() - yZ));
            if (null === rZ.picked) {
              const ZZ = rZ.gaveUp ? "waited" : "left";
              return (0, ys.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: rZ.tries,
                detail: `${pZ}; ${ZZ}`,
                details: {
                  ...sZ,
                  waitedMs: NZ
                },
                facts: GZ
              }), rZ.gaveUp ? {
                gaveUp: !0
              } : ((0, Cf.c)("/"), null)
            }
            const {
              cv: gZ
            } = rZ.picked;
            if (!(0, na.D)(gZ)) {
              var IZ;
              const ZZ = null !== (IZ = null === gZ || void 0 === gZ ? void 0 : gZ.backend) && void 0 !== IZ ? IZ : "none";
              (0, ys.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: rZ.tries,
                detail: pZ,
                details: {
                  ...sZ,
                  backend: ZZ,
                  waitedMs: NZ
                },
                facts: GZ
              }), null !== gZ && (0, gy.T)(gZ.backend)
            }
            return rZ.picked
          }(IZ, CZ);
          if (null === ZZ) return null;
          if ("gaveUp" in ZZ) return (0, ys.setCrashBackend)("unsupported"), bv("browser", {
            ...IZ,
            details: {
              ...IZ.details,
              afterWait: "true"
            }
          }, !0), null;
          gZ = ZZ.cv
        }
        const KZ = await async function(ZZ, fZ) {
          const QZ = (0, na.D)(ZZ) ? Sv(ZZ, fZ) : null;
          if (null === QZ || void 0 === QZ || !QZ.retries) return ZZ;
          console.warn(`${ON} ${QZ.detail}: picking again in ${Av} ms`), await new Promise((ZZ => {
            setTimeout(ZZ, Av)
          }));
          const aZ = await (0, gy.W)();
          if (!(0, na.D)(aZ)) {
            var sZ;
            (0, ys.reportNoBackendRetry)("reprobed", QZ.decline, QZ.detail, {
              ...QZ.details,
              backend: null !== (sZ = null === aZ || void 0 === aZ ? void 0 : aZ.backend) && void 0 !== sZ ? sZ : "none"
            }, QZ.facts), null !== aZ && (0, gy.T)(aZ.backend)
          }
          return aZ
        }(gZ, NZ);
        if ((0, ys.setCrashBackend)((0, na.D)(KZ) ? "unsupported" : null !== (fZ = null === KZ || void 0 === KZ ? void 0 : KZ.backend) && void 0 !== fZ ? fZ : "none"), (0, na.D)(KZ)) return function(ZZ) {
          const {
            decline: fZ,
            detail: QZ,
            details: aZ,
            facts: sZ,
            retries: GZ
          } = ZZ;
          if (GZ && (0, wf.l)()) return (0, ys.reportNoBackendRetry)("reload", fZ, QZ, aZ, sZ), void Mv(`${QZ}, again after ${Av} ms`);
          bv("browser", GZ ? {
            ...ZZ,
            details: {
              ...aZ,
              afterReload: String(wf.z)
            }
          } : ZZ)
        }(Sv(KZ, NZ)), null;
        if ((0, KG.l)("render")) try {
          const {
            startRenderDebug: ZZ
          } = await Promise.all([QZ.e(105), QZ.e(66)]).then((() => QZ(8067)));
          ZZ(KZ)
        } catch (Ff) {
          console.warn("The render debug topic didn't load", Ff)
        }
        if ((0, KG.l)("renderlite")) try {
          const {
            startRenderLite: ZZ
          } = await Promise.all([QZ.e(344), QZ.e(67)]).then((() => QZ(55910)));
          WC = ZZ(KZ)
        } catch (Ff) {
          console.warn("The renderlite debug topic didn't load", Ff)
        }
        if ((0, KG.l)("stall")) try {
          const {
            startStallDebug: ZZ
          } = await QZ.e(76).then((() => QZ(55922)));
          SC = ZZ()
        } catch (Ff) {
          console.warn("The stall debug topic didn't load", Ff)
        }
        if ((0, KG.l)("spawn")) try {
          const {
            SpawnDebug: ZZ
          } = await QZ.e(75).then((() => QZ(55929)));
          LC = new ZZ({
            position: ZZ => {
              const fZ = (0, Zf.h)();
              return !(null === fZ || void 0 === fZ || !fZ.isCoreRunning) && fZ.api.readPosition(fZ.api.localId, ZZ)
            },
            chunkLoaded: (ZZ, fZ, QZ) => {
              var aZ, sZ;
              return null !== (aZ = null === (sZ = (0, Zf.h)()) || void 0 === sZ ? void 0 : sZ.chunks.isLoaded(ZZ, fZ, QZ)) && void 0 !== aZ && aZ
            }
          })
        } catch (Ff) {
          console.warn("The spawn debug topic didn't load", Ff)
        }
        if ((0, KG.l)("playercount")) try {
          const {
            startPlayerCountDebug: ZZ
          } = await Promise.all([QZ.e(345), QZ.e(65)]).then((() => QZ(55937)));
          ZZ()
        } catch (Ff) {
          console.warn("The playercount debug topic didn't load", Ff)
        }
        if ((0, KG.l)("renderprobe")) try {
          const {
            startRenderProbe: ZZ
          } = await QZ.e(68).then((() => QZ(55942)));
          ZZ(KZ)
        } catch (Ff) {
          console.warn("The renderprobe debug topic didn't load", Ff)
        }
        if ("webgl" === (null === KZ || void 0 === KZ ? void 0 : KZ.backend) && QK && "address" !== wf.q.reason) {
          const ZZ = (0, rp.b)(KZ);
          null !== ZZ && (0, jf.h)(ZZ)
        }
        const vZ = null !== (aZ = null === KZ || void 0 === KZ ? void 0 : KZ.backend) && void 0 !== aZ ? aZ : null;
        gC.adapter = null !== (sZ = null === KZ || void 0 === KZ ? void 0 : KZ.adapter) && void 0 !== sZ ? sZ : null, gC.boundAtMs = null, uI = null, gC.indirectHangs = null, gC.restoresSkipped = null;
        const qZ = !(0, na.Tb)();
        CC = ZZ => {
          lv(ZZ, pa.qd.WEBGPU, LQ.c.losses, pa.qd.LOST, qZ, vZ)
        }, null === KZ || (0, na.T)(KZ.reason) || console.info(`${ON} drawing with ${KZ.backend}: ${KZ.reason}`);
        const zZ = (0, gy.A)();
        EZ("previews"), eg(!0), (0, Zf.u)((ZZ => {
          try {
            null !== vZ && (hC = ZZ.startSkyFeed, Ev(), function(ZZ) {
              var fZ, QZ;
              uC = ZZ.rasterText, kI = ZZ.setTextLocalPlayer, VI = ZZ.reloadTextImages, ZZ.setTextLocalPlayer(null !== (fZ = null === (QZ = UI) || void 0 === QZ ? void 0 : QZ.info.playerDbId) && void 0 !== fZ ? fZ : null), qC = ZZ.drainTextRerasters, zC = ZZ.loadTextIcons, ZZ.warmText((() => dC)), ZZ.textChanged(vC), dC && setTimeout(zC, 0)
            }(ZZ), oC = ZZ.startShellAnalytics, Ov())
          } finally {
            rK || (eC = ZZ.followMenuPrefs({
              setSoundPrefs: Gv,
              setEnvPrefs: pv,
              setUiPrefs: sv,
              setLookPrefs: yv
            }), MC = ZZ.watchTouchWalkKeys(Zf.h))
          }
        })), (0, Zf.m)(Jg).catch((ZZ => {
          console.warn(`${ON} the game code did not load: a join asks again`, ZZ)
        }));
        const hZ = (0, gy.l)(KZ);
        hZ.catch((() => {}));
        const oZ = "webgl" === vZ ? (0, Py.f)() : null;
        null !== oZ && (0, Py.b)(oZ).catch((ZZ => {
          console.warn(`${ON} WebGL2's ${oZ} look did not download: a join asks again`, ZZ)
        }));
        let nZ, JZ;
        const cZ = (0, ns.d)();
        "loading" === (0, Df.v)() && (iZ(), EZ("load"));
        try {
          const ZZ = null === vZ ? null : await (await qK()).pagePreviews().beginSession();
          nZ = function(ZZ) {
              const fZ = null !== ZZ && void 0 !== ZZ ? ZZ : document.createElement("canvas");
              fZ.id = "wasm-game-canvas", (0, My.o)();
              const QZ = (0, mQ.f)(),
                aZ = (0, mQ.i)(QZ);
              fZ.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Wa.h)(fZ, aZ), (0, mQ.b)(fZ, QZ), fZ.width = aZ.bufferWidth, fZ.height = aZ.bufferHeight;
              const sZ = document.createElement("div");
              return sZ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", sZ.append(fZ), xK(sZ, aK), sK = sZ, document.body.append(sZ), fZ
            }(ZZ), JZ = AG(nZ, cZ, "webgl" === vZ, null === ZZ && null === (0, gy.H)()), GK = {
              surface: JZ,
              backend: vZ
            }, ZK.watch(JZ, bu), fK.watch(JZ, bu), dQ.d.watch(JZ, gy.C),
            function(ZZ) {
              if (Hu.has(ZZ)) return;
              Hu.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
                var fZ;
                if (!tu(ZZ)) return;
                const QZ = null !== dI && hu(),
                  aZ = null === (fZ = window.bloxdRenderDebug) || void 0 === fZ ? void 0 : fZ.vaos;
                setTimeout((() => {
                  var ZZ, fZ, sZ, GZ, pZ;
                  null === (ZZ = WC) || void 0 === ZZ || ZZ.glContextLost(QZ, aZ, null !== (fZ = null !== (sZ = !1 === (null === (GZ = zg) || void 0 === GZ ? void 0 : GZ.isStopped) ? zg.addDistanceInUse() : null) && void 0 !== sZ ? sZ : null === (pZ = Eu()) || void 0 === pZ ? void 0 : pZ.horizontal) && void 0 !== fZ ? fZ : null)
                }), 0)
              }))
            }(JZ), JZ.addEventListener("webglcontextrestored", iu);
          const fZ = JZ;
          BC.watch(JZ, (() => tu(fZ)))
        } catch (xf) {
          return UZ("fetch"), await Zq({
            site: lN,
            error: xf
          }, (() => {
            (0, ys.showUnsupported)((0, Sf.r)("fetch"), hr.e.fetch, `the previews did not load: ${String(xf)}`)
          })), null
        }
        let WZ;
        iZ(), EZ("loading" === (0, Df.v)() ? "load" : "build");
        try {
          WZ = await hZ
        } catch (xf) {
          return UZ("fetch"), await Zq({
            site: lN,
            error: xf
          }, (() => {
            (0, ys.showUnsupported)((0, Sf.r)("fetch"), hr.e.fetch, `the ${null!==vZ&&void 0!==vZ?vZ:"client"} build did not load: ${String(xf)}`)
          })), null
        }
        const dZ = (0, gy.h)(),
          HZ = !dZ && !0 !== FZ.m.getItem(FN),
          PZ = !dZ && "loading" === (0, Df.v)();
        EZ("load"), await (0, Iy.c)(WZ, {
          reloadFailedDownload: HZ
        }), PZ && !(0, Df.O)() && await (0, Iy.c)(WZ, {
          reloadFailedDownload: HZ
        });
        let kZ = !1,
          VZ = !1;
        const DZ = (0, Df.n)();
        if (!(0, Df.O)() && ("compile" === DZ || "instantiate" === DZ) && (0, Df.H)()) {
          const ZZ = (0, Df.f)();
          console.warn(`${ON} the wasm client did not ${DZ} here (${ZZ}): loading it again`);
          const fZ = await async function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cy,
              QZ = !1,
              aZ = 0;
            for (const sZ of fZ) {
              if (!ZZ.retryable()) break;
              if (ZZ.outOfMemory() && (QZ = !0, "spent" === ZZ.stepDownMemory())) return {
                recovered: !1,
                tries: aZ,
                outOfMemory: QZ,
                spent: !0
              };
              if (await ZZ.sleep(sZ), aZ++, await ZZ.retry()) return {
                recovered: !0,
                tries: aZ,
                outOfMemory: QZ,
                spent: !1
              }
            }
            return QZ ||= ZZ.outOfMemory(), {
              recovered: !1,
              tries: aZ,
              outOfMemory: QZ,
              spent: !1
            }
          }({
            sleep: ZZ => (0, NQ.d)(ZZ),
            outOfMemory: () => (0, Na.e)((0, Df.j)()),
            retryable: Df.H,
            stepDownMemory: () => "instantiate" !== (0, Df.n)() || !Xv() || (0, as.m)() ? "none" : "halve" === (0, as.l)() ? "halved" : "spent",
            retry: Iy.g
          });
          kZ = fZ.outOfMemory, VZ = fZ.spent;
          const {
            tries: QZ,
            recovered: aZ
          } = fZ, sZ = aZ ? ZZ : (0, Df.f)();
          (0, ys.reportLoadRecovery)({
            step: "load",
            stage: DZ,
            oom: kZ,
            outcome: aZ ? "recovered" : "gaveUp",
            tries: QZ,
            detail: sZ
          })
        }
        bZ ??= performance.now();
        const OZ = cg;
        if (!(0, Df.O)()) {
          (0, Df.L)() && "compile" !== DZ && "instantiate" !== DZ && FZ.m.setItem(FN, !0);
          const ZZ = (0, Df.n)();
          if (UZ("instantiate" === ZZ || null === ZZ ? `instantiate_${tZ((0,Df.j)())}` : ZZ), "call" === ZZ) eu({
            site: Pa.r,
            error: (0, Df.j)(),
            header: null
          }, OZ);
          else {
            const fZ = null !== ZZ && void 0 !== ZZ ? ZZ : "instantiate",
              QZ = () => {
                (0, ys.showUnsupported)((0, Sf.r)(fZ), hr.e[fZ], (0, Df.f)())
              },
              aZ = "compile" === DZ || "instantiate" === DZ ? DZ : ZZ;
            if ("compile" === aZ || "instantiate" === aZ) {
              const ZZ = kZ || (0, Na.e)((0, Df.j)());
              if (QK && (ZZ && Xv() ? !VZ && "spent" !== (0, as.l)(Date.now(), !0) : (0, wf.l)())) {
                const fZ = (0, Df.f)();
                return (0, ys.reportLoadReload)((0, Sf.r)(aZ), hr.e[aZ], fZ), Mv(`the wasm client ${ZZ?"ran out of memory to":"did not"} ${aZ} here (${fZ})`), null
              }(0, ys.showUnsupported)(ZZ ? "memory" : (0, Sf.r)(aZ), hr.e[aZ], (0, Df.f)())
            } else if ("fetch" === fZ) {
              const ZZ = [WZ.url().href, lf.f.url().href];
              await Zq({
                site: lN,
                error: (0, Df.f)(),
                urls: ZZ
              }, (() => {
                QZ()
              }))
            } else QZ()
          }
          return null
        }
        0 === vK && (0, Of.C)(WZ.url()) && (0, ys.reportUnstreamedCoreLoad)();
        const TZ = (0, Df.z)();
        let RZ, mZ = OZ;
        EZ("core");
        try {
          mZ = {
            ...OZ,
            wasm: TZ.fK()
          };
          const {
            fv: ZZ
          } = WZ.bindings, fZ = ZZ.uF();
          if (fZ !== pa.S) return UZ("core_other"), eu({
            site: Pa.d,
            error: `core ABI ${fZ}, page ABI ${pa.S}`,
            header: null
          }, mZ), null;
          const [QZ, aZ] = (0, pa.Ke)();
          RZ = new ZZ(QZ, aZ), gK = RZ
        } catch (xf) {
          return UZ(`core_${tZ(xf)}`), eu({
            site: Pa.d,
            error: xf,
            header: null
          }, mZ), null
        }
        UZ("ok"), cg = mZ, bg = WZ.bindings;
        const lZ = new Pa.e(RZ, Df.q, {
          onCrash: ZZ => {
            var fZ;
            null === (fZ = WC) || void 0 === fZ || fZ.crashed(ZZ),
              function(ZZ, fZ, QZ, aZ) {
                if ("webgpu" !== fZ || (0, gy.f)()) return !1;
                const sZ = (0, na.Xb)(ZZ.site, ZZ.error);
                if (null === sZ) return !1;
                if (null !== (0, na.Mb)(sZ, aZ, (0, ca.c)(ZZ.error))) return (0, ys.countRenderLost)(sZ, ZZ.error, gC), !1;
                return qQ.J.reloaded(null, !1), (0, ys.reportRenderReload)("webgpu", "start_failed" === sZ ? 0 : 1, QZ, {
                  cause: sZ,
                  error: ZZ.error,
                  context: gC,
                  session: Uu(null),
                  hiddenRestores: LQ.c.restored
                }), xv(), !0
              }(ZZ, vZ, mZ, qZ) || eu(ZZ, mZ)
          },
          onNetEvent: mv,
          onReconnectGrace: nv,
          onJoinPreloadEnded: ov,
          onCoreErrors: (ZZ, fZ) => {
            var QZ, aZ;
            let sZ, GZ, pZ = 0;
            if (void 0 !== ZZ.find((ZZ => {
                let {
                  code: fZ
                } = ZZ;
                return fZ === pa.bb.RenderDeviceLost
              })) && ((0, gy.x)(), (0, zQ.d)(), (0, mf.j)((0, qQ.l)((0, vQ.j)())), BC.deviceLost(), GZ = IC.lossContext(Pu(vZ), performance.now()), IC.lost(performance.now()), "webgpu" === vZ)) {
              const ZZ = (0, ca.e)(KC);
              GZ = {
                ...GZ,
                ...ba({
                  lost: ZZ,
                  nowMs: performance.now(),
                  drewAtMs: uI,
                  visibilityChangedAtMs: (0, vQ.i)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(vI) ? vI : null
                })
              }, qQ.J.lost(), pZ = LQ.c.lost(bg, null === ZZ || void 0 === ZZ ? void 0 : ZZ.message) ? LQ.c.restored : 0, sZ = pZ > 0 ? `hiddenRestore${pZ}` : void 0
            }
            null === (QZ = WC) || void 0 === QZ || QZ.coreErrors(ZZ);
            const yZ = () => {
              (0, ys.reportCoreErrors)(ZZ, fZ, mZ, ((ZZ, fZ) => {
                var QZ, aZ, sZ;
                return ZZ === pa.bb.EnvUnknownSky ? (0, ys.unknownSkyWords)(Bf.c.get("skyBox")) : ZZ === pa.bb.RenderDeviceLost ? (0, ys.deviceLossWords)(fZ, gC.boundAtMs, performance.now(), pZ, (0, mf.h)()) : ZZ === pa.bb.PresentationStateFull ? (0, Rp.e)(fZ) : (0, OQ.G)(null === (QZ = KC) || void 0 === QZ ? void 0 : QZ.JF(ZZ, fZ), null !== (aZ = null === (sZ = fI) || void 0 === sZ ? void 0 : sZ.implInJoinedGame()) && void 0 !== aZ ? aZ : null)
              }), sZ, GZ)
            };
            ZZ.some((ZZ => {
              let {
                code: fZ
              } = ZZ;
              return fZ === pa.bb.EnvUnknownSky
            })) ? queueMicrotask(yZ) : yZ(), null === (aZ = fI) || void 0 === aZ || aZ.coreErrors(ZZ)
          },
          onRenderReload: (ZZ, fZ, QZ) => {
            lv(lZ, ZZ, fZ, QZ, qZ, vZ)
          },
          onEnvEvent: ZZ => {
            var fZ;
            ZZ.kind === pa.xb.SkyImages ? null === (fZ = xg) || void 0 === fZ || fZ.onEvent(ZZ.payload) : ZZ.kind === pa.xb.EnvLighting && (wg = 1 === ZZ.payload[0])
          },
          onImages: ZZ => {
            var fZ;
            null === (fZ = jg) || void 0 === fZ || fZ.onEvent(ZZ)
          },
          onModelRequest: ZZ => {
            var fZ;
            null === (fZ = Rg) || void 0 === fZ || fZ.request(ZZ)
          },
          onModelTaken: (ZZ, fZ) => {
            var QZ;
            null === (QZ = Rg) || void 0 === QZ || QZ.taken(ZZ, fZ)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ZZ, fZ) {
                const QZ = ng;
                if (null === QZ || ZZ.isStopped) return;
                QZ.restore((ZZ => {
                  (0, ys.reportTerrainTextureFailure)(ZZ, fZ)
                })).then((fZ => {
                  !1 !== fZ || ZZ.isStopped ? !0 === fZ && console.info(`${ON} terrain textures handed over again after the renderer lost them`) : console.warn(`${ON} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(lZ, mZ)
            }))
          },
          onKeepAlive: ZZ => {
            const fZ = null === dI ? void 0 : EI.get(dI);
            void 0 !== fZ && zp(fZ, ZZ)
          },
          onSends: () => {
            ! function(ZZ) {
              const fZ = performance.now();
              if (ZZ.forEachNetOut(Ju), zu(ZZ), (0, Pa.K)(ZZ, {
                  worldgen: tg,
                  mesh: Ug
                }), null !== bC) try {
                bC.sendsWent(ZZ, fZ, performance.now())
              } catch (xf) {
                Rv(xf)
              }
            }(lZ)
          }
        }, "webgpu" === vZ);
        if (zg = lZ, null === (GZ = TQ.wasmNetReady) || void 0 === GZ || GZ.call(TQ, (() => lZ.isStopped ? 0 : lZ.netKeptFrames)), null !== ZZ) {
          lZ.setAntiCheatProbes(iN(Df.q, ZZ.checks)), ZZ.watchHeld(PN.CoreFrame, (() => lZ.frame)), ZZ.watchHeld(PN.GlueFrame, (() => RZ.frame));
          const fZ = function(ZZ, fZ) {
            const QZ = new HN(fZ);
            let aZ = !1;
            QZ.oC(ZZ.oC());
            const sZ = (0, vp.$)((() => {
              QZ.oC(ZZ.oC())
            }), UN);
            let GZ = 6 * (0, vp.N)() | 0;
            const pZ = () => {
              ++GZ < 6 || (GZ = 0, ZZ.checks.stackCheck() && (aZ = !0))
            };
            (0, wr.i)(pZ);
            const yZ = () => {
              const fZ = ZZ.checkPadCall();
              0 !== fZ && QZ.setFlags(fZ)
            };
            return (0, xr.k)(yZ), {
              onSend: pZ,
              beforeFrame: () => {
                aZ && QZ.originStackHit() && (aZ = !1)
              },
              onEvent: fZ => {
                const aZ = ZZ.checkEvent(fZ);
                QZ.value(pa.B.ProbeUsedProp, ZZ.usedProp()), 0 !== aZ && QZ.setFlags(aZ)
              },
              stop: () => {
                (0, vp.bb)(sZ), (0, wr.h)(pZ), (0, xr.g)(yZ)
              }
            }
          }(ZZ, ((ZZ, fZ, QZ) => {
            let aZ = !1;
            return Fu(lZ, (() => {
              aZ = lZ.rings.input.writeRecord(pa.Ub.AntiCheat, ZZ, fZ, QZ, 0)
            })), aZ
          }));
          lZ.isStopped ? fZ.stop() : Fg = fZ
        }
        Ng = (ZZ, fZ, QZ) => lZ.rings.cmd.writeCmd(ZZ, fZ, QZ), gg = ZZ => lZ.rings.cmd.growForCmd(ZZ), bI = !1, Ev(), (0, Zf.w)(lZ, {
          core: RZ,
          memory: Df.q,
          staleOr: (ZZ, fZ, QZ, aZ) => Zq({
            site: ZZ,
            error: fZ
          }, QZ, aZ),
          reportReplayFault: (ZZ, fZ) => {
            (0, ys.reportReplayFault)(ZZ, fZ, cg)
          },
          reportCameraFault: ZZ => {
            (0, ys.reportCameraDirectorFault)(ZZ, cg)
          },
          audio: Jg,
          options: Bf.c,
          onNetEvent: mv,
          sessionInfo: ZZ => {
            var fZ;
            return (null === (fZ = UI) || void 0 === fZ ? void 0 : fZ.conn) === ZZ ? UI.info : null
          },
          onEventOverflow: TK,
          replayShaderPack: ZZ => {
            var fZ;
            null === (fZ = fI) || void 0 === fZ || fZ.replay(ZZ)
          },
          hasPackModel: ZZ => {
            var fZ, QZ;
            return null !== (null !== (fZ = null === (QZ = tv()) || void 0 === QZ ? void 0 : QZ.modelUrl(ZZ)) && void 0 !== fZ ? fZ : null)
          },
          connectionSuspended: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = YI) || void 0 === fZ ? void 0 : fZ.resume.isResuming()) && void 0 !== ZZ && ZZ
          },
          beforeWrite: () => (!hI && lZ.rings.net.cursor > 0 && Zu(lZ, !1, "all"), !lZ.isStopped),
          beforeOp: () => (!hI && lZ.netWrittenSinceFrame > 0 && Zu(lZ, !1, "budget"), !lZ.isStopped)
        }), (0, RQ.K)({
          lockPointer: () => {
            if (!dG(nZ)) return !1;
            try {
              Promise.resolve(nZ.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Wf.c)()
          },
          leaveGame: () => {
            FK()
          },
          canvas: () => nZ
        }), Tg = (0, RQ.x)((() => {
          var ZZ;
          const fZ = (0, Zf.h)();
          null === (ZZ = (0, Zf.r)()) || void 0 === ZZ || ZZ.followCursorAim(!0 === (null === fZ || void 0 === fZ ? void 0 : fZ.isSessionLive) ? fZ : null)
        })), eI && lZ.setUiPrefs(eI);
        MI && lZ.setEnvPrefs(MI);
        XI && lZ.setLookPrefs(XI);
        const xZ = Sy ? Ly(Sy.preventMovement) : null;
        xZ && Qv(xZ);
        const wZ = (0, as.j)(),
          jZ = (0, as.e)(lZ, wZ);
        Yg = wZ.basis, (0, Ms.g)((0, Cs.b)(null === jZ ? null : (0, Qs.o)(jZ), (0, Cs.i)())), Dg = jZ;
        const BZ = Tf();
        let ff = 1 / 0,
          Qf = !0,
          af = wZ.shedFootprintBytes;
        const sf = new dp.d(BZ, (() => RZ.bv()), (ZZ => {
          lZ.crash(Pa.l, ZZ)
        }));
        kg = sf, Vg = sf, (0, vs.l)(Du), null !== jZ && sf.setCeiling(Math.min((0, dp.n)(jZ), ff, (0, as.k)()));
        if (Qf) {
          sf.setShed((ZZ => {
            const fZ = lZ.shedMemory("joinReserve" !== ZZ && "gcPressure" !== ZZ);
            return null !== fZ && (null === Dg || fZ < Dg) && (Dg = fZ, (0, Ms.g)((0, Cs.b)((0, Qs.o)(fZ), (0, Cs.i)()))), fZ
          }), ((ZZ, fZ, QZ) => {
            1 === fZ ? (0, ys.reportMemoryShed)(ZZ, QZ, cg) : console.warn(`${ON} wasm memory: shed again (${ZZ}): shed ${fZ}`, QZ.wasmMemoryShed)
          }), (() => lZ.addDistanceInUse())), sf.setShedUntilBallast();
          const ZZ = (0, na.qb)(TZ),
            fZ = new Fy.c(af, {
              storedChunks: () => RZ.SF(),
              gpuBytes: () => {
                var fZ;
                (0, Ny.c)(ZZ);
                const QZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.mY()) && void 0 !== fZ ? fZ : 0;
                return function(ZZ, fZ, QZ) {
                  const aZ = IC.read(QZ, ZZ.sunShadowsHeld(), performance.now(), uI, (() => Pu(fZ)));
                  null !== aZ && (0, uZ.E)(aZ)
                }(lZ, vZ, QZ), QZ
              },
              jsHeapBytes: Fy.h,
              jsHeapFloorBytes: (0, Fy.f)((0, hs.b)())
            });
          sf.setFootprint(fZ), (0, xp.l)({
            footprint: () => {
              var ZZ, QZ;
              return null !== (ZZ = null === (QZ = fZ.last()) || void 0 === QZ ? void 0 : QZ.totalBytes) && void 0 !== ZZ ? ZZ : null
            },
            sheds: () => sf.shedCount
          }), (0, os.h)("wasm", sf, Su)
        }
        window.addEventListener("pagehide", Ou), document.addEventListener("visibilitychange", Gu), window.addEventListener("pagehide", pu), window.addEventListener("pagehide", jv), window.addEventListener("pagehide", Bv), !1;
        const [Gf, pf] = (0, gs.g)(), yf = (0, xp.d)();
        XC = (0, Cs.l)((ZZ => {
          const fZ = (0, Cs.n)(ZZ, (0, Cs.i)());
          yf.setTarget(fZ);
          const QZ = (0, lp.h)(fZ, yf.distanceCeiling());
          return lZ.setChunkAddDistance(QZ.horizontal, QZ.vertical)
        }), {
          horizontal: Gf,
          vertical: pf
        }), lZ.setAmbientOcclusion(!0 !== FZ.j.getItem("disableAmbientOcclusion")), lZ.setPoseLod(!0 !== FZ.j.getItem(YZ.ab)), lZ.setReleaseHiddenDayNight(function(ZZ, fZ, QZ) {
          return null !== QZ && void 0 !== QZ ? QZ : "ios" === ZZ || "rust_webgl1" === fZ
        }((0, us.pageOperatingSystem)(), (0, gy.C)(), (0, Jr.f)())), lZ.setDebugLog(pa.hb.Look, !0), lZ.setDebugLog(pa.hb.CameraSet, !0), (0, Ry.startLookDebug)("wasm", {
          look: () => lZ.takeDebugLog(pa.hb.Look),
          cameraSets: () => lZ.takeDebugLog(pa.hb.CameraSet)
        }), (0, BQ.B)((() => lZ.takeDebugLog(pa.hb.Break))), (0, KG.l)("remesh") && (lZ.setDebugLog(pa.hb.Remesh, !0), vr((() => lZ.takeDebugLog(pa.hb.Remesh))));
        const rf = function(ZZ, fZ, QZ, aZ) {
          const sZ = new BG,
            GZ = ZZ => FZ.j.getItem(ZZ);
          sZ.sync(GZ, fZ), (0, oQ.fb)();
          const pZ = (0, rZ.p)("customBindingsChanged", (() => {
            sZ.sync(GZ, fZ)
          }));
          (0, ks.k)(fZ);
          const yZ = new Set,
            NZ = (0, RQ.x)((() => {
              var ZZ;
              yZ.size > 0 && (0, Vs.k)() && !0 === (null === (ZZ = (0, Zf.h)()) || void 0 === ZZ ? void 0 : ZZ.localPlayerAlive()) && rZ.l.jI("usedKeyboard")
            })),
            gZ = OG.b.heldSizer((() => (0, mQ.m)(ZZ))),
            IZ = DG(ZZ, fZ, {
              prevents: ZZ => sZ.prevents(ZZ) && !(0, Vs.z)(),
              keyPressed: ZZ => {
                sZ.moves(ZZ) && (yZ.add(ZZ), (0, Vs.k)() ? rZ.l.jI("usedKeyboard") : Ps.g && (0, Kf.k)(Kf.e.get("gameState")) && !(0, Vs.s)() && rZ.l.jI(uZ.cb))
              },
              keyReleased: ZZ => {
                yZ.delete(ZZ)
              },
              keysReleased: () => {
                yZ.clear()
              },
              resized: () => {
                fp.n.measure(ZZ.getBoundingClientRect()), (0, FG.u)()
              },
              sizeCanvas: gZ,
              watchRenderScale: fZ => {
                const QZ = (0, mQ.q)(ZZ, fZ),
                  aZ = OG.b.onRelease(fZ),
                  sZ = YG.e.onRelease(fZ);
                return () => {
                  QZ(), aZ(), sZ()
                }
              },
              coverHeld: () => YG.e.isHeld(),
              touchStarting: () => {
                fp.n.measure(ZZ.getBoundingClientRect())
              },
              viewShown: QZ,
              touchUiShown: () => Kf.e.get("isTouchScreen"),
              ctrlCombosAreGames: Vs.k,
              inspect: (ZZ, fZ, QZ) => {
                sZ.checks(fZ, QZ) && aZ(ZZ)
              },
              canLock: () => dG(ZZ)
            }),
            CZ = (0, ma.b)(fZ);
          return () => {
            pZ(), NZ(), (0, ks.k)(null), CZ(), IZ()
          }
        }(nZ, ((ZZ, fZ, QZ, aZ, sZ) => {
          Fu(lZ, (() => {
            lZ.rings.input.writeRecord(ZZ, fZ, QZ, aZ, sZ)
          })), !oI && (0, yp.f)(ZZ, sZ) && (0, yp.e)((() => {
            zg !== lZ || rK || lZ.isStopped || !ou() || Zu(lZ, !1, "budget", !1)
          }))
        }), (() => aK), (ZZ => {
          var fZ;
          null === (fZ = Fg) || void 0 === fZ || fZ.onEvent(ZZ)
        }));
        if (lZ.isStopped) return rf(), null;
        Eg = rf;
        const Nf = () => !lZ.isStopped && !yK;
        if (lZ.isStopped) return null;
        IK = (0, Df.S)((() => {
          "call" === (0, Df.n)() && lZ.crash(Pa.r, (0, Df.j)())
        }));
        const gf = (0, Pa.N)(lZ.rings.worker, (() => {
          Zu(lZ, !1, document.hidden ? "all" : "budget")
        }));
        tg = function(ZZ, fZ, QZ) {
          return Tu().then((ZZ => {
            let {
              prefetchWorldgenWorker: fZ
            } = ZZ;
            fZ()
          }), (() => {})), new Wr({
            module: (0, Df.t)(),
            decodeSettings: ZZ => {
              const fZ = (0, Zf.r)();
              if (null === fZ) throw new Error("no game code to decode the world-gen seed with");
              return fZ.decodeMapSettings(ZZ)
            },
            loadWorker: Ru,
            onMapWithoutWorldgen: () => {
              mu((ZZ => {
                let {
                  stopWorldgenWorkerPrefetch: fZ
                } = ZZ;
                fZ()
              }))
            },
            onLoadFailed: ZZ => {
              (0, ys.reportWorldgenLoadFailure)(ZZ, cg)
            },
            onWorkerLost: (ZZ, fZ) => {
              !async function(ZZ, fZ, QZ) {
                const aZ = ZZ === cr || ZZ.startsWith(br);
                if (!aZ || fZ) return void QZ.report(aZ);
                const sZ = () => {
                  QZ.report(!0)
                };
                let GZ;
                try {
                  GZ = await QZ.scriptUrl()
                } catch {
                  return void sZ()
                }
                await QZ.staleOr({
                  site: Pa.C,
                  error: new Error(`a world-gen worker's load failed (${ZZ}): ${GZ}`),
                  urls: [GZ]
                }, sZ)
              }(ZZ, fZ, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ZZ
                  } = await Tu();
                  return ZZ()
                },
                staleOr: (ZZ, fZ) => Zq(ZZ, fZ, {
                  stillWanted: QZ
                }),
                report: fZ => {
                  (0, ys.reportWorldgenWorkerLost)(ZZ, fZ, cg, {
                    build: (0, Ip.h)(),
                    ageMs: (0, Ks.J)()
                  })
                }
              })
            },
            traps: xu,
            onWorkerTrapped: (ZZ, fZ, QZ) => {
              (0, ys.reportWorldgenWorkerTrapped)(ZZ, fZ, QZ, cg)
            },
            onStartTimeout: ZZ => {
              (0, ys.reportWorkerStartTimeout)(Pa.C, ZZ, cg)
            },
            onGaveUp: ZZ => {
              (0, ys.reportWorldgenGaveUp)(ZZ, cg)
            },
            onMemoryStats: ZZ => {
              var fZ;
              null === (fZ = kg) || void 0 === fZ || fZ.noteWorldgen(ZZ)
            },
            onMemoryGone: () => {
              var ZZ;
              null === (ZZ = kg) || void 0 === ZZ || ZZ.worldgenGone()
            },
            write: (QZ, aZ, sZ, GZ, pZ) => {
              Fu(ZZ, (() => {
                ZZ.rings.worker.writeWorkerRecord(QZ, aZ, sZ, 0, GZ, pZ) || ZZ.crash(Pa.C, `a world-gen record of kind ${aZ} did not fit the worker-in ring`)
              })), fZ()
            }
          })
        }(lZ, gf, Nf), Ug = function(ZZ, fZ) {
          return new ep({
            module: (0, Df.t)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ZZ
              }, fZ] = await Promise.all([QZ.e(58).then((() => QZ(55982))), Promise.resolve().then((() => QZ(116))).then((ZZ => {
                let {
                  isMobile: fZ
                } = ZZ;
                return fZ()
              }), (() => !1))]);
              return {
                create: ZZ,
                count: (0, IQ.c)(fZ),
                maxKeptLightStates: fZ || (0, gQ.m)() ? 1 : void 0
              }
            },
            write: (QZ, aZ, sZ, GZ, pZ, yZ) => {
              (0, FG.s)(), Fu(ZZ, (() => {
                ZZ.rings.worker.writeWorkerRecord(QZ, aZ, sZ, GZ, pZ, yZ) || ZZ.crash(Pa.n, `a meshing record of kind ${aZ} did not fit the worker-in ring`)
              })), fZ()
            },
            onWorkerLost: ZZ => {
              (0, ys.reportWorkerLost)(Pa.n, ZZ, cg)
            },
            onLightFault: (ZZ, fZ) => {
              (0, ys.reportLightFault)(ZZ, fZ, cg)
            },
            onStartTimeout: ZZ => {
              (0, ys.reportWorkerStartTimeout)(Pa.n, ZZ, cg)
            },
            onMemoryStats: (ZZ, fZ) => {
              var QZ;
              null === (QZ = kg) || void 0 === QZ || QZ.noteMeshWorker(ZZ, fZ)
            },
            onMemoryGone: ZZ => {
              var fZ;
              null === (fZ = kg) || void 0 === fZ || fZ.meshWorkerGone(ZZ)
            },
            fail: (fZ, QZ) => {
              const aZ = () => {
                ZZ.crash(Pa.n, void 0 === QZ ? fZ : new Error(fZ, {
                  cause: QZ
                }))
              };
              void 0 !== QZ ? Zq({
                site: Pa.n,
                error: QZ
              }, aZ) : aZ()
            }
          })
        }(lZ, gf), mK();
        const vf = (0, mp.k)(yQ.clientSideServerUrls.staticUrl, {
            onTableFailed: ZZ => {
              Zq({
                site: ys.MODEL_FEED_SITE,
                error: ZZ
              }, (() => {}), {
                stillWanted: Nf
              })
            },
            packUrl: ZZ => {
              var fZ, QZ;
              return null !== (fZ = null === (QZ = tv()) || void 0 === QZ ? void 0 : QZ.modelUrl(ZZ)) && void 0 !== fZ ? fZ : null
            }
          }),
          uf = function(ZZ, fZ, QZ) {
            const aZ = QZ => {
              var aZ, sZ;
              return null !== (aZ = null === (sZ = fZ()) || void 0 === sZ ? void 0 : sZ.drawnUrl(QZ)) && void 0 !== aZ ? aZ : ZZ.url(QZ)
            };
            return (0, Fp.i)((0, tp.j)(aZ), QZ)
          }(vf, (() => Rg), tv),
          qf = yf.sessionPace(),
          zf = new tp.d(uf, (ZZ => {
            console.warn(`${ON} image ${ZZ.key.kind}:${ZZ.key.index}:${ZZ.key.word} failed`, ZZ.error)
          }), {
            pace: qf
          });
        jg = zf, Bg = new Dp(lZ, uf, ((ZZ, fZ) => {
          void 0 === fZ ? console.warn(`${ON} ${ZZ}`) : Hv(ZZ, fZ)
        }));
        const hf = new Op.g(vf, function(ZZ, fZ) {
          let aZ = !1,
            sZ = null,
            GZ = null;
          const pZ = {
              onUnavailable: (QZ, aZ) => {
                GZ ??= Zq({
                  site: ys.MODEL_POOL_SITE,
                  error: QZ,
                  urls: aZ
                }, (() => {
                  (0, ys.reportModelPoolFailure)(QZ, ZZ)
                }), {
                  stillWanted: fZ
                })
              },
              onWorkerLost: fZ => {
                (0, ys.reportWorkerLost)(ys.MODEL_POOL_SITE, fZ, ZZ)
              },
              onModuleRetry: (fZ, QZ) => {
                (0, ys.reportModelsModuleRetry)(fZ, QZ, ZZ)
              }
            },
            yZ = QZ.e(60).then((() => QZ(55989))).then((ZZ => {
              let {
                pageModelPool: fZ
              } = ZZ;
              if (aZ) return null;
              const QZ = fZ(pZ);
              return sZ = QZ.unlisten, mg = QZ.pool, mK(), QZ.pool
            }), (ZZ => (aZ || pZ.onUnavailable(ZZ, void 0), null)));
          return lg = () => {
            var ZZ;
            aZ = !0, null === (ZZ = sZ) || void 0 === ZZ || ZZ(), mg = null
          }, (ZZ, fZ) => yZ.then((QZ => {
            var aZ;
            return null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.build(ZZ, fZ)) && void 0 !== aZ ? aZ : (0, wp.q)(ZZ, "the model workers did not load")
          })).then((ZZ => null !== GZ && (0, wp.h)(ZZ) ? GZ.then((() => ZZ)) : ZZ))
        }(mZ, Nf), (ZZ => {
          ZZ.startup ? (Au(), Zq({
            site: ys.MODEL_FEED_SITE,
            error: ZZ.error,
            urls: "" === ZZ.url ? void 0 : [ZZ.url]
          }, (() => {
            (0, ys.reportModelFailure)(ZZ, mZ)
          }))) : (0, ys.reportModelFailure)(ZZ, mZ)
        }), {
          pace: qf,
          onWritten: (ZZ, fZ) => {
            zf.glbWritten(ZZ, fZ)
          },
          onTaken: (ZZ, fZ) => {
            zf.glbTaken(ZZ, fZ)
          },
          onPackFileFailed: (ZZ, fZ) => {
            console.warn(`${ON} the texture pack's model file ${ZZ} failed: the shipped one loads`, fZ)
          }
        });
        Rg = hf;
        const of = new Up.g(lZ);
        ng = of, of.swap((ZZ => {
          const fZ = () => {
            (0, ys.reportTerrainTextureFailure)(ZZ, mZ)
          };
          if (dC) return void fZ();
          const QZ = () => !dC,
            aZ = null === ZZ.url ? void 0 : [ZZ.url];
          Zq({
            site: Pa.B,
            error: ZZ.error,
            urls: aZ
          }, fZ, {
            stillWanted: QZ
          })
        })).then((ZZ => {
          null !== ZZ && (ZZ || lZ.isStopped || console.warn(`${ON} the core refused the terrain textures: terrain draws untextured`), yI(lZ))
        }));
        const nf = new sa(lZ, ((ZZ, fZ) => {
          console.warn(`${ON} ${ZZ}`, ...void 0 === fZ ? [] : [fZ])
        }));
        nf.feed(), null !== vZ && function(ZZ, fZ, aZ, sZ, GZ, pZ) {
          let yZ = null,
            NZ = null,
            gZ = !1;
          const IZ = {
            textures: null,
            stop: () => {
              var ZZ, fZ;
              gZ = !0, null === (ZZ = NZ) || void 0 === ZZ || ZZ(), null === (fZ = yZ) || void 0 === fZ || fZ(), Tp.e.setSettled(null), null !== bg && AK.clear(bg)
            }
          };
          og = IZ, NZ = Pv().follow((NZ => {
            null !== NZ && Promise.all([QZ.e(298), QZ.e(63)]).then((() => QZ(55953))).then((QZ => {
              let {
                PackTextures: CZ
              } = QZ;
              if (gZ || ZZ.isStopped) return;
              const KZ = new CZ({
                feed: NZ,
                terrain: fZ,
                backend: aZ,
                stopped: () => ZZ.isStopped,
                landed: () => {
                  yI(ZZ)
                },
                packSwapped: () => {
                  (0, Fp.g)(sZ), pZ.feed((() => async function(ZZ) {
                    const fZ = null === ZZ ? null : await ZZ.averageColours;
                    return null === fZ ? Ga() : aa(fZ)
                  }(KZ.assets))), (0, Yp.m)(KZ.files()), GZ.refresh().then((ZZ => {
                    null !== ZZ && console.info(`${ON} texture pack models: ${ZZ.resent} of ${ZZ.delivered} files written again, ${ZZ.refetched} refetched`)
                  }))
                },
                settled: (ZZ, fZ, QZ) => {
                  var aZ;
                  (Tp.e.setSettled({
                    state: ZZ,
                    files: fZ
                  }), function(ZZ, fZ, QZ) {
                    const aZ = null === ZZ.gameSource && (0, rs.f)(ZZ.pack);
                    if (null === fZ) return;
                    const sZ = (0, ps.h)(fZ.error),
                      GZ = aZ ? "settings" : fZ.source;
                    rZ.l.jI(ps.e, {
                      failure: sZ,
                      source: GZ,
                      pack: Ns(ZZ)
                    }), (0, ys.reportTexturePackKeptOut)(GZ, sZ, fZ.error, QZ)
                  }(ZZ, QZ, cg), null === QZ) && function(ZZ) {
                    const fZ = bg;
                    null !== fZ && AK.apply(fZ, ZZ).then((fZ => {
                      fZ && ZZ && console.info(`${ON} the texture pack's animations are in (${Object.keys(ZZ).length} files)`)
                    }))
                  }(null === (aZ = ZZ.pack) || void 0 === aZ ? void 0 : aZ.animations)
                },
                settling: () => {
                  Tp.e.setSettled(null)
                },
                warn: Hv,
                maxTextureSize: () => Promise.resolve((0, na.ac)(document.createElement("canvas")))
              });
              IZ.textures = KZ, yZ = KZ.start()
            }), (ZZ => {
              console.warn(`${ON} the texture pack's terrain didn't load: the built atlas stays`, ZZ)
            }))
          }))
        }(lZ, of, vZ, zf, hf, nf);
        const Jf = () => {
            lZ.setTextureLayers("")
          },
          bf = ZZ => {
            (0, GQ.b)().then((ZZ => {
              lZ.setTextureLayers(ZZ) || lZ.isStopped || (console.warn(`${ON} the core refused the texture names: textured Boxes draw textureNotFound`), Jf())
            }), (fZ => {
              if (lZ.isStopped) return;
              const [QZ, ...aZ] = ZZ;
              void 0 === QZ ? Zq({
                site: ys.TEXTURE_NAMES_SITE,
                error: fZ
              }, (() => {
                console.warn(`${ON} the texture names didn't load, so textured Boxes draw textureNotFound`, fZ), Jf()
              }), {
                stillWanted: Nf
              }) : setTimeout((() => {
                bf(aZ)
              }), QZ)
            }))
          };
        if (bf(pg), null !== vZ && !await async function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            var pZ;
            const yZ = (0, na.qb)(QZ);
            if (null === yZ) return ZZ.crash(TN, new Error(`this ${aZ} build has no openRenderer`)), !1;
            let rZ;
            KC = yZ, (0, JQ.f)(yZ);
            try {
              var NZ, gZ, IZ, CZ;
              const pZ = null !== (NZ = null === (gZ = ug) || void 0 === gZ ? void 0 : gZ.pagePreviews()) && void 0 !== NZ ? NZ : null,
                KZ = null !== (IZ = null === (CZ = ug) || void 0 === CZ ? void 0 : CZ.previewModule(QZ)) && void 0 !== IZ ? IZ : null;
              if (null === pZ || null === KZ) {
                null === pZ || void 0 === pZ || pZ.endSession(!1), rZ = (0, mQ.f)().sampleCount, await (0, na.l)(fZ, yZ, GZ, dv, rZ, await sZ), uQ.b.noteOpened();
                const ZZ = (0, na.A)(QZ);
                null === ZZ && console.warn(`${ON} this ${aZ} build has no image registry: sky and model images won't show`), (0, Pp.g)(ZZ)
              } else {
                (0, gy.f)() && await (0, Cf.f)();
                const QZ = (0, gy.F)();
                if (null !== QZ) {
                  const fZ = (0, ca.h)(yZ),
                    aZ = `${QZ.why}${void 0===fZ?"":` (${fZ.message})`}`;
                  return ZZ.crash(ys.RENDER_RELOAD_SITE, QZ.webgpu ? new Error(aZ) : new ys.GraphicsLostError(aZ)), !1
                }
                rZ = await pZ.bindSession(KZ, fZ, (async ZZ => (0, na.O)(yZ, TN, GZ, ZZ, dv, await sZ)))
              }
            } catch (xf) {
              return function(ZZ) {
                if (!QK || !(0, Ja.j)(ZZ) || (0, gy.f)()) return !1;
                if (!(0, wf.l)()) return wf.v && (ZZ.message += Lv), !1;
                return (0, wf.A)(), (0, ys.reportGlOpenReload)(ZZ.message), ev(), Mv(`the renderer couldn't open (${ZZ.message})`), !0
              }(xf) || ZZ.crash(TN, xf), !1
            }(function(ZZ, fZ) {
              const QZ = ZZ,
                {
                  requestCapture: aZ,
                  takeCapture: sZ
                } = QZ;
              if ("function" !== typeof aZ || "function" !== typeof sZ) return;
              const GZ = {
                request() {
                  aZ.call(QZ, fZ)
                },
                take() {
                  var ZZ;
                  return null !== (ZZ = sZ.call(QZ)) && void 0 !== ZZ ? ZZ : null
                }
              };
              window[Ey] = GZ
            })(fZ, rZ), JC = rZ, rC = !0;
            const KZ = performance.now();
            return gC.boundAtMs = null !== (pZ = (0, gy.H)()) && void 0 !== pZ ? pZ : KZ, uI = KZ, gC.indirectHangs = (0, gy.z)(), gC.restoresSkipped = (0, gy.L)(), console.info(`${ON} ${aZ} renderer bound at ${Math.round(KZ)} ms`), !ZZ.isStopped
          }(lZ, RZ, TZ, vZ, zZ, JZ)) return null;
        QI = "webgl" === vZ ? (0, Py.e)(TZ) : null;
        const Af = QI;
        null !== Af && (0, Uy.e)((() => Af.PJ()));
        null !== QI && null !== oZ && QI.ensure(oZ).catch((ZZ => {
          console.warn(`${ON} WebGL2's ${oZ} look did not load: a join asks again`, ZZ)
        }));
        null !== vZ && null !== cZ && (AC = new LG(cZ, JZ !== nZ, {
          runMid: ZZ => rK || oI ? pa.jc.Refused : lZ.renderMid(ZZ),
          midRefusal: ZZ => rK || oI ? gI : lZ.midRefusal(ZZ),
          inGame: () => aK && hu() && Tv()
        }));
        if (null !== vZ) {
          var Lf, ef, Mf;
          (0, Rf.r)(vZ);
          const ZZ = function(ZZ, fZ, QZ) {
            return {
              canvas: fZ,
              maxTextureSize: Gy,
              uC: QZ,
              resize: (ZZ, fZ, QZ) => {
                (0, ks.s)(pa.Ub.Resize, 0, ZZ / QZ, fZ / QZ, (0, ks.h)(QZ))
              },
              restoreSize: () => {
                const fZ = (0, mQ.m)(ZZ);
                null !== fZ && (0, ks.s)(pa.Ub.Resize, 0, fZ.cssWidth, fZ.cssHeight, (0, ks.h)(fZ.renderScale))
              },
              onFrameDrawn: ZZ => (py.add(ZZ), () => {
                py.delete(ZZ)
              })
            }
          }(nZ, JZ, (() => !lZ.isStopped && hu()));
          NC = ZZ, QZ.e(284).then((() => QZ(39653))).then((fZ => {
            let {
              devTools: QZ
            } = fZ;
            lZ.isStopped || QZ.setHost(ry(ZZ))
          }), (ZZ => {
            console.warn(`${ON} the developer tools didn't load: no captures this session`, ZZ)
          }));
          const fZ = "webgpu" === vZ && null !== (Lf = null === KZ || void 0 === KZ || null === (ef = KZ.adapter) || void 0 === ef ? void 0 : ef.vendor) && void 0 !== Lf ? Lf : null;
          cC = {
            backend: vZ,
            canvas: JZ,
            element: nZ,
            fallbackReason: null !== (Mf = null === KZ || void 0 === KZ ? void 0 : KZ.reason) && void 0 !== Mf ? Mf : null,
            adapterVendor: fZ
          }, Ov();
          try {
            (0, FG.E)(vZ, JZ, fZ)
          } catch (xf) {
            (0, FG.F)("start", xf), console.error(`${ON} the quality steps didn't start`, xf)
          }
        }
        const {
          storagePullBreaks: Xf,
          splitPassBreaks: df
        } = await zZ;
        df && console.warn(`${ON} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Ef = function(ZZ, fZ, QZ) {
          var aZ;
          const sZ = null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.reason) && void 0 !== aZ ? aZ : "none";
          return "compatibility_mode" === sZ ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : ky.has(sZ) ? {
            messageKey: fZ ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === sZ && "override" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Vy.has(sZ) && !QZ ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(KZ, (0, qQ.k)(), (0, hQ.b)());
        if ((0, KG.l)("webgpuloss")) {
          var tf, Pf;
          const ZZ = {
            backend: vZ,
            reason: null !== (tf = null === KZ || void 0 === KZ ? void 0 : KZ.reason) && void 0 !== tf ? tf : null,
            source: null !== (Pf = null === KZ || void 0 === KZ ? void 0 : KZ.source) && void 0 !== Pf ? Pf : null,
            storagePullBreaks: Xf,
            noWebGpu: Ef.messageKey
          };
          (0, Ty.d)((fZ => {
            fZ.noteWasmPick(ZZ)
          }))
        }
        const Uf = "webgpu" === vZ || "webgl" === vZ && (Hy.d || (0, iy.n)());
        if (fI = (0, If.f)(Uf ? lZ : null, Uf && null !== (pZ = null === (yZ = ug) || void 0 === yZ ? void 0 : yZ.pagePreviews().VK) && void 0 !== pZ ? pZ : null, Ef, Hv, KZ, Uf ? QI : null), rK) return null;
        if (sf.reserveAtJoin((0, dp.j)(null !== jZ && void 0 !== jZ ? jZ : Qs.f)), lZ.isStopped) return null;
        const kf = function() {
            const ZZ = (0, Xy.h)();
            return null === ZZ ? null : new dy(ZZ)
          }(),
          Vf = ZZ => {
            var fZ, QZ;
            if (zg === lZ) {
              if (KI = CI, CI = performance.now(), qI = !1, null !== kf && void 0 !== kf && kf.skips(ZZ, Tv())) return nI++, void requestAnimationFrame(Vf);
              if (null === (fZ = AC) || void 0 === fZ || fZ.animationFrame(ZZ), null !== bC) try {
                bC.animationFrame(ZZ)
              } catch (xf) {
                Rv(xf)
              }
              if (function(ZZ, fZ) {
                  return fZ && !rK && !oI && ou() && hu() && ZZ.framePaces(performance.now())
                }(lZ, aK)) {
                var aZ;
                if (nI++, DC.animationFrame(CI, "paced", aK), lZ.writePendingInput(), (0, RQ.e)(ZZ, fu), Fv(!1, ZZ), null !== bC) try {
                  bC.framePaced()
                } catch (xf) {
                  Rv(xf)
                }
                return null === (aZ = AC) || void 0 === aZ || aZ.afterAnimationFrame(ZZ, "paced", CI), void requestAnimationFrame(Vf)
              }
              Zu(lZ, aK, "budget", !0, "animationFrame") && (DC.animationFrame(CI, lZ.lastFrameKind, aK), (0, nQ.f)(lZ.lastFrameKind) && hu() && (0, RQ.e)(ZZ, fu), Fv(aK && xC, ZZ), BC.frame(lZ.lastFrameKind, aK && hu(), ZZ), ZK.frame(lZ.lastFrameKind, aK && hu()), (0, nQ.b)(lZ.lastFrameKind) && (qQ.J.drew(), dQ.d.drew()), du(lZ), sf.afterFrame(), null === (QZ = AC) || void 0 === QZ || QZ.afterAnimationFrame(ZZ, lZ.lastFrameKind, CI), requestAnimationFrame(Vf))
            }
          },
          Yf = () => {
            requestAnimationFrame(Vf), lZ.warmBeforeJoin((0, Cp.b)(null), Pa.i.Home)
          };
        ! function(ZZ, fZ) {
          return function(ZZ, fZ, QZ) {
            return "after_answer" === QZ && ZZ && "webgpu" !== fZ
          }(ZZ, fZ, aQ.c.wasm_boot_after_matchmake_v1)
        }(QK, vZ) ? Yf(): (0, fQ.j)(rg).then((() => {
          rK || lZ.isStopped || Yf()
        }));
        0 === vK && function(ZZ) {
          if (ZZ.has("inputLog") && (0, Zp.h)((ZZ => {
              let {
                action: fZ,
                down: QZ,
                press: aZ
              } = ZZ;
              console.info(`${Qp} input ${fZ} ${QZ?"down":"up"} press ${aZ} at ${performance.now().toFixed(1)}`)
            })), ZZ.has("inputDump")) {
            const ZZ = [];
            ap = ZZ, Object.assign(window, {
              bloxdInputDump: () => ZZ.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Og = function(ZZ) {
          let fZ = null;
          const QZ = () => {
              null !== fZ && (clearInterval(fZ), fZ = null)
            },
            aZ = () => {
              document.hidden ? fZ ??= setInterval((() => {
                ju(ZZ) || QZ()
              }), Gg) : QZ()
            };
          return document.addEventListener("visibilitychange", aZ), aZ(), () => {
            QZ(), document.removeEventListener("visibilitychange", aZ)
          }
        }(lZ), lZ
      })(ZZ).then((ZZ => {
        var QZ;
        (fZ(cg), eg(null !== ZZ), null !== ZZ ? (AZ = performance.now(), PZ("ok"), YC.reach("core_ready", performance.now())) : (HZ(), YC.done()), Wg(ZZ), null === ZZ) ? null === (QZ = ug) || void 0 === QZ || QZ.pagePreviews().endSession(null === (0, Df.n)()): pI("booted")
      }), (ZZ => {
        fZ(cg), eg(!1), HZ(), YC.done(), Wg(null), eu({
          site: RN,
          error: ZZ,
          header: null
        }, cg)
      }))
    }

    function bK() {
      const ZZ = bg;
      null !== ZZ && qK().then((fZ => {
        let {
          pageBuiltInAnimationPack: QZ
        } = fZ;
        QZ().provide(ZZ)
      }), (ZZ => {
        console.warn(`${ON} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ZZ)
      }))
    }
    const AK = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(ZZ, fZ) {
        return this.load(ZZ, fZ, 0)
      }
      async load(ZZ, fZ, QZ) {
        var aZ;
        const sZ = ++this.latest,
          GZ = this.deps.compiler;
        if (void 0 === fZ || null === fZ || "object" !== typeof fZ || 0 === Object.keys(fZ).length || null === GZ) return this.drop(ZZ), !1;
        if ((null === (aZ = this.held) || void 0 === aZ ? void 0 : aZ.module) === ZZ && (0, ua.fd)(this.held.files, fZ)) return !1;
        try {
          const [QZ, aZ] = await Promise.all([GZ(), this.deps.builtIns()]);
          if (sZ !== this.latest) return !1;
          const pZ = await QZ(fZ, oa, {
            builtIns: aZ
          });
          if (sZ !== this.latest) return !1;
          const yZ = this.call(ZZ, pZ);
          if (void 0 === yZ) throw new ha("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ZZ,
              files: fZ
            },
            function(ZZ) {
              for (let fZ = 0; fZ + 2 < ZZ.length; fZ += 3) {
                ("error" === ZZ[fZ] ? console.error : console.warn)(`Animation for the texture pack: ${ZZ[fZ+1]}: ${ZZ[fZ+2]}`)
              }
            }(yZ), !0
        } catch (yZ) {
          var pZ;
          if (sZ !== this.latest) return !1;
          this.drop(ZZ), 0 === QZ && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", yZ);
          const aZ = (null !== (pZ = this.deps.retryAfterMs) && void 0 !== pZ ? pZ : za)[QZ];
          return void 0 === aZ || yZ instanceof ha || (0, qa.e)(ZZ) || setTimeout((() => {
            sZ === this.latest && this.load(ZZ, fZ, QZ + 1)
          }), aZ), !1
        }
      }
      call(ZZ, fZ) {
        try {
          return ZZ.RY(fZ)
        } catch (QZ) {
          throw (0, qa.g)(ZZ, QZ), QZ
        }
      }
      clear(ZZ) {
        this.latest++, this.drop(ZZ)
      }
      drop(ZZ) {
        const fZ = this.held;
        if (this.held = null, (null === fZ || void 0 === fZ ? void 0 : fZ.module) === ZZ && !(0, qa.e)(ZZ)) try {
          this.call(ZZ, null)
        } catch {}
      }
    }({
      compiler: Ia.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ZZ
        } = await qK();
        return ZZ().whenSet()
      },
      warn: Hv
    });
    async function WK(ZZ, fZ) {
      let aZ = !1;
      await SK({
        matchmake: async () => {
          const {
            guestJoinTarget: sZ,
            guestJoinWithPack: GZ
          } = await QZ.e(159).then((() => QZ(55906)));
          return aZ ? sZ(ZZ, fZ, kv()) : (aZ = !0, GZ(ZZ, fZ, (fZ => Vv(ZZ, fZ)), kv))
        },
        onFailure: ZZ => {
          (0, ys.showJoinFailure)(ZZ, cg)
        },
        rejoin: wK,
        invalidateTrafficCode: jK
      })
    }
    async function SK(ZZ) {
      var fZ;
      let {
        matchmake: QZ,
        onFailure: sZ,
        rejoin: GZ,
        invalidateTrafficCode: pZ,
        pageReady: yZ,
        signal: rZ
      } = ZZ;
      const NZ = () => !0 === (null === rZ || void 0 === rZ ? void 0 : rZ.aborted);
      let gZ;
      null === (fZ = KK) || void 0 === fZ || fZ.cancel();
      const IZ = Tp.e.rejoinHold();
      iI = null, gu(), (0, qs.d)();
      const CZ = (0, Ks.eb)("wasm", Vu);
      let KZ = !1,
        vZ = performance.now();
      try {
        if (!await Mg) return {
          kind: "stopped"
        };
        if (NZ()) return {
          kind: "GZ"
        };
        zK().catch((() => {}));
        let ZZ = await QZ();
        var qZ, zZ;
        if (vZ = performance.now(), !NZ()) ku(null !== (qZ = null === (zZ = ZZ.target.session) || void 0 === zZ ? void 0 : zZ.gameNameWithVariation) && void 0 !== qZ ? qZ : null);
        const fZ = () => performance.now() - ZZ.matchedAt <= ZZ.freshMs,
          aZ = MK(ZZ.target).catch((() => {}));
        if (fZ() && !NZ() && (gZ = new cp(ZZ.target, {
            signal: rZ
          })), NZ()) {
          if (CK) return {
            kind: "GZ"
          }
        } else Lu();
        const sZ = performance.now();
        let pZ = () => {};
        NZ() || (pZ = function(ZZ, fZ) {
          kZ(), ZZ || eZ || null !== LZ && "ok" !== LZ || (eZ = !0, (0, uZ.ab)("wasm_boot_wait", performance.now(), `${SZ}:${fZ()}:${(0,oZ.f)()}`)), dZ++;
          let QZ = !1;
          return () => {
            QZ || (QZ = !0, dZ--)
          }
        }(Ag, Yf.l), null === rZ || void 0 === rZ || rZ.addEventListener("abort", pZ, {
          once: !0
        }));
        const IZ = await Lg;
        if (pZ(), null === rZ || void 0 === rZ || rZ.removeEventListener("abort", pZ), null === IZ) return {
          kind: "stopped"
        };
        var hZ;
        if (function(ZZ) {
            var fZ, QZ;
            if (nZ.b.markGameEngineConstructed(), WZ) return;
            WZ = !0;
            const aZ = Math.max(ZZ, null !== (fZ = cZ) && void 0 !== fZ ? fZ : ZZ);
            (0, JZ.e)("ready", Math.max(0, (null !== (QZ = bZ) && void 0 !== QZ ? QZ : aZ) - aZ) / 1e3)
          }(sZ), NZ() || (null !== bZ && null !== AZ ? (0, uZ.ab)("wasm_core_ready", AZ) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ZZ.target.session && Pg(ZZ.target.session.gameNameWithVariation)), await aZ, !fZ() && !NZ()) null === (hZ = gZ) || void 0 === hZ || hZ.rematched(), ZZ = await QZ(), vZ = performance.now();
        if (NZ()) return {
          kind: "GZ"
        };
        const CZ = await async function(ZZ) {
          var fZ, QZ, aZ;
          let {
            signal: sZ,
            rejoin: GZ = null,
            early: pZ,
            pageReady: yZ
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== sZ && void 0 !== sZ && sZ.aborted) throw new DOMException("the join was left", "AbortError");
          const rZ = (NZ = wI, gZ = performance.now(), null !== NZ && gZ - NZ < Np);
          var NZ, gZ;
          wI = null;
          const IZ = new AbortController,
            CZ = null !== (fZ = null === (QZ = ZZ.session) || void 0 === QZ ? void 0 : QZ.gameNameWithVariation) && void 0 !== fZ ? fZ : null;
          ku(CZ), tK({
            controller: IZ,
            game: CZ
          }), jI = null, null === (aZ = QC) || void 0 === aZ || aZ.abort(), QC = null, sC = !1, GC = null, pC.clear();
          const KZ = () => {
            (0, rQ.l)(IZ, (0, rQ.h)(sZ))
          };
          null === sZ || void 0 === sZ || sZ.addEventListener("abort", KZ, {
            once: !0
          }), Lu();
          try {
            var vZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ;
            const fZ = await Lg;
            if (null === fZ || fZ.isStopped || rK) throw new Error("no core is running to join a game with");
            const QZ = (0, Cp.b)(null !== (vZ = null === (qZ = ZZ.session) || void 0 === qZ ? void 0 : qZ.gameNameWithVariation) && void 0 !== vZ ? vZ : null);
            let aZ = LK(null !== (zZ = null === pZ || void 0 === pZ ? void 0 : pZ.answered()) && void 0 !== zZ ? zZ : null);
            if (fZ.warmBeforeJoin(QZ, Pa.i.Play, aZ), ZZ.session && null !== fI) {
              const fZ = await dK(fI.join(ZZ.session.gameNameWithVariation), IZ.signal);
              if ((0, KG.l)("webgpuloss")) {
                const QZ = ZZ.session.gameNameWithVariation,
                  aZ = fI.couldntRunInJoinedGame();
                (0, Ty.d)((ZZ => ZZ.noteWasmJoin(QZ, fZ, aZ)))
              }
              if (null !== fZ) throw new If.e(fZ)
            } else null !== fI && await dK(fI.joinWithoutGame(), IZ.signal);
            fZ.setAmbient((WZ = cs.shaderPackPage.presetLabel(!0 === (null === (hZ = fI) || void 0 === hZ ? void 0 : hZ.runsInJoinedGame())), Ls({
              flagOn: (0, bs.g)(),
              forced: (0, bs.h)(),
              gpuOff: (0, As.e)(),
              mobile: "undefined" !== typeof window && (0, us.isMobile)(),
              preset: WZ,
              debug: (0, bs.d)(),
              tier: (0, bs.k)(),
              armB: (0, bs.b)()
            })));
            const [, , , {
              joinRoom: sZ
            }] = await dK((0, QQ.e)(Promise.all([(0, Zf.l)(fZ), MK(ZZ), null === yZ || void 0 === yZ ? void 0 : yZ(), zK(), aI()]), IZ.signal), IZ.signal), NZ = ZZ.session, gZ = NZ ? {
              ...fv,
              attachSocket: fZ => {
                const QZ = rv(fZ, ZZ.endpoint);
                var aZ;
                null !== QZ && (UI = {
                  conn: QZ,
                  info: NZ
                }, null === (aZ = kI) || void 0 === aZ || aZ(NZ.playerDbId));
                return QZ
              }
            } : fv, CZ = (0, QQ.h)(IZ.signal), KZ = {
              ...gZ,
              attachSocket: ZZ => (CZ(), gZ.attachSocket(ZZ)),
              seatTaken: ZZ => {
                const sZ = LK(ZZ);
                tI === IZ && sZ !== aZ && (aZ = sZ, fZ.warmBeforeJoin(QZ, Pa.i.Play, sZ))
              }
            }, AZ = await sZ(KZ, ZZ, {
              signal: IZ.signal,
              early: pZ
            }).finally(CZ).catch((ZZ => {
              throw function(ZZ) {
                if (!(ZZ instanceof Qf.c)) return ZZ;
                if ("roomError" === ZZ.stage && null !== GC) return eK(new Qf.c(ZZ.message, ZZ.stage, ZZ.code, GC), ZZ);
                const fZ = "closed" === ZZ.stage && null !== BI ? pC.get(BI.conn) : void 0;
                return void 0 === fZ ? ZZ : eK(new Qf.c(ZZ.message, ZZ.stage, fZ.code, null, ZZ.socketOpened), ZZ)
              }(ZZ)
            }));
            if (tI !== IZ) throw AZ.leave(), new DOMException("the join was left", "AbortError");
            DK(AZ), (0, xp.d)().join(), null === (oZ = Ug) || void 0 === oZ || oZ.newGame();
            const SZ = function(ZZ, fZ) {
              var QZ, aZ;
              const {
                session: sZ
              } = ZZ, GZ = void 0 === sZ ? ZZ.joinOptions.lobbyName : sZ.lobbyName;
              return {
                endpoint: ZZ.endpoint,
                game: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.gameNameWithVariation) && void 0 !== QZ ? QZ : ZZ.roomName,
                lobby: String(null !== GZ && void 0 !== GZ ? GZ : null),
                sessionId: fZ,
                postCookies: null !== (aZ = ZZ.postCookies) && void 0 !== aZ ? aZ : null
              }
            }(ZZ, AZ.seat.sessionId);
            EI.set(AZ, SZ), op(SZ);
            const LZ = performance.now(),
              eZ = {
                conn: AZ.conn,
                rejoin: GZ,
                game: null !== (nZ = null === (JZ = ZZ.session) || void 0 === JZ ? void 0 : JZ.gameNameWithVariation) && void 0 !== nZ ? nZ : "",
                joinedAt: LZ,
                rejoinedAt: rZ ? LZ : null,
                overflow: null
              };
            DI = eZ,
              function(ZZ, fZ) {
                qv();
                const QZ = {
                  endpoint: fZ,
                  roomId: ZZ.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Ba({
                    reconnect: (ZZ, fZ, aZ) => async function(ZZ, fZ, QZ, aZ) {
                      const {
                        roomId: sZ,
                        roomToken: GZ
                      } = hv(ZZ, fZ), pZ = zg;
                      if (null === pZ || pZ.isStopped || rK) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: yZ
                      } = await dK(zK(), QZ), rZ = {
                        ...fv,
                        attachSocket: fZ => YI !== ZZ || 0 === ZZ.heldConn ? (fZ.close(), null) : rv(fZ, ZZ.endpoint, !0)
                      };
                      return yZ(rZ, ZZ.endpoint, sZ, GZ, {
                        signal: QZ,
                        onAttached: aZ
                      })
                    }(QZ, ZZ, fZ, aZ),
                    releaseSeat: ZZ => {
                      !async function(ZZ, fZ) {
                        const {
                          roomId: QZ,
                          roomToken: aZ
                        } = hv(ZZ, fZ);
                        try {
                          const {
                            leaveHeldSeat: fZ
                          } = await zK();
                          await fZ(ZZ.endpoint, QZ, aZ)
                        } catch (sZ) {
                          console.warn(`${ON} the held seat of a game left while it reconnected couldn't be released`, sZ)
                        }
                      }(QZ, ZZ)
                    },
                    isLive: () => YI === QZ && null !== DI && !rK,
                    kU: ZZ => {
                      xI = ZZ, uv()
                    },
                    onReconnected: ZZ => {
                      ! function(ZZ) {
                        const fZ = dI;
                        if (null !== fZ && fZ !== ZZ) {
                          const QZ = EI.get(fZ);
                          void 0 !== QZ && EI.set(ZZ, QZ), RC === fZ && (RC = ZZ),
                            function(ZZ, fZ) {
                              DQ === ZZ && (DQ = fZ)
                            }(fZ, ZZ), fZ.detach()
                        }
                        DK(ZZ)
                      }(ZZ)
                    },
                    onGaveUp: (ZZ, fZ) => {
                      ! function(ZZ, fZ, QZ) {
                        var aZ, sZ;
                        console.warn(`${ON} gave up reconnecting (${QZ.reason}, ${QZ.attempts} attempts)`, QZ.lastError), (0, ys.reportReconnectGaveUp)(QZ, cg);
                        const GZ = null !== (aZ = null === (sZ = DI) || void 0 === sZ ? void 0 : sZ.rejoin) && void 0 !== aZ ? aZ : null;
                        zv(ZZ, "gaveUp"), OK();
                        const pZ = {
                          code: ZZ.dropCode,
                          name: null,
                          reason: fg,
                          canReconnect: !fZ,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Zv(pZ, fZ ? null : GZ, !1, {
                          reasonKey: Qg,
                          canPlayAgain: fZ
                        })
                      }(QZ, ZZ, fZ)
                    }
                  })
                };
                YI = QZ, null !== OI && OI.conn === ZZ.conn && QZ.resume.onInitialInfo(OI)
              }(AZ, ZZ.endpoint), performance.mark(ey.i), null === (cZ = SC) || void 0 === cZ || cZ.joined(), null === (bZ = LC) || void 0 === bZ || bZ.joined(), (0, uZ.ab)("wasm_joined", LZ), YC.reach("joined", LZ), fZ.warmBeforeJoin(new Uint32Array, Pa.i.Joined), setTimeout((() => {
                dI === AZ && (0, uZ.t)()
              }), 0), bK(), console.info(`${ON} joined ${ZZ.roomName} as ${AZ.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const MZ = jI;
            jI = null, null !== MZ && RK(eZ, MZ.mask, MZ.frames);
            const XZ = pC.get(AZ.conn);
            return pC.clear(), void 0 !== XZ && (DK(null), BK(AZ.conn, XZ.code, XZ.reason)), AZ
          } finally {
            var AZ;
            null === sZ || void 0 === sZ || sZ.removeEventListener("abort", KZ), tI === IZ && VK(dI, null), (null === (AZ = BI) || void 0 === AZ ? void 0 : AZ.join) === IZ && (BI = null)
          }
          var WZ
        }(ZZ.target, {
          signal: rZ,
          rejoin: GZ(ZZ.target),
          early: gZ,
          pageReady: yZ
        });
        return KZ = !0, {
          kind: "joined",
          game: CZ
        }
      } catch (XZ) {
        if (XZ instanceof DOMException && "AbortError" === XZ.name || NZ()) return {
          kind: "GZ"
        };
        if (rK) return {
          kind: "stopped"
        };
        if (sC && (sC = !1, await pZ().catch((ZZ => {
            console.warn(`${ON} the cached traffic code could not be dropped`, ZZ)
          }))), !CK && null === await Lg) return {
          kind: "stopped"
        };
        if (XZ instanceof If.e) return sZ(XZ, performance.now() - vZ), {
          kind: "failed",
          error: XZ,
          reloading: !1
        };
        const ZZ = XZ instanceof Qf.c && XZ.code === aZ.d.outdatedVersion.code,
          fZ = () => null === dI,
          QZ = await Zq({
            site: ys.JOIN_SITE,
            error: XZ,
            outdated: ZZ
          }, (() => {
            sZ(XZ, performance.now() - vZ)
          }), {
            stillWanted: fZ
          });
        return {
          kind: "failed",
          error: XZ,
          reloading: QZ
        }
      } finally {
        var MZ;
        KZ || CZ.end(), Tp.e.releaseHold(IZ);
        const ZZ = null === (MZ = gZ) || void 0 === MZ ? void 0 : MZ.release();
        ZZ && (0, ys.reportUnusedSeat)(ZZ, cg)
      }
    }

    function LK(ZZ) {
      return ZZ ? function(ZZ, fZ) {
        const QZ = ZZ.room.metadata;
        if ("object" !== typeof QZ || null === QZ || !("lightingOverride" in QZ)) return;
        const aZ = QZ.lightingOverride;
        return "boolean" === typeof aZ ? aZ : null === aZ ? fZ : void 0
      }(ZZ, Kf.e.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function eK(ZZ, fZ) {
      return ZZ.stack = fZ.stack, ZZ
    }

    function MK(ZZ) {
      return ZZ.session ? Hg.forJoin(ZZ.session.gameNameWithVariation) : Promise.resolve()
    }

    function XK(ZZ, fZ) {
      Hg.ahead(ZZ, fZ)
    }

    function dK(ZZ, fZ) {
      return (0, rQ.u)(fZ), new Promise(((QZ, aZ) => {
        const sZ = () => {
          aZ((0, rQ.h)(fZ))
        };
        fZ.addEventListener("abort", sZ, {
          once: !0
        }), ZZ.then((ZZ => {
          fZ.removeEventListener("abort", sZ), QZ(ZZ)
        }), (ZZ => {
          fZ.removeEventListener("abort", sZ), aZ(ZZ)
        }))
      }))
    }

    function EK() {
      tK(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function tK(ZZ) {
      var fZ, QZ, aZ;
      let sZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var GZ;
      (null !== dI && kK(), su(null === ZZ ? "left" : "replaced"), null === ZZ && YC.done(), null === (fZ = LC) || void 0 === fZ || fZ.left(), function() {
        const ZZ = YI;
        null !== ZZ && zv(ZZ, "left")
      }(), null === dg || dg.left) || (dg.left = !0, null === (GZ = (0, Zf.h)()) || void 0 === GZ || GZ.socketLeft(), (0, KZ.s)({
        websocketUrl: null
      }));
      tI && (0, rQ.l)(tI, new DOMException("the join was left", "AbortError")), OK(null !== ZZ), null === (QZ = fI) || void 0 === QZ || QZ.leave();
      const pZ = dI;
      null !== ZZ && Tp.e.setGame(ZZ.game), VK(null, null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.controller) && void 0 !== aZ ? aZ : null), (0, xp.d)().leave(sZ), null === pZ || void 0 === pZ || pZ.leave(), null === ZZ && (PK = !0, UK()), YK(0), (0, ZQ.g)()
    }

    function iK() {
      return null !== zg && 0 !== (zg.headerWord(ya.fb.LoadSteps) & ya.ob.PlayerBound) && ou() && !BC.isShown()
    }

    function HK() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const fZ = performance.now();
      return (0, Oa.k)(ZZ, fZ - ZC, fZ - fC)
    }
    let PK = !1;

    function UK() {
      const ZZ = zg;
      !PK || oI || aK || (PK = !1, rK || null === ZZ || ZZ.isStopped || ZZ.releaseLeftGame())
    }

    function kK() {
      if (null !== bC) try {
        bC.joinedGameChanging()
      } catch (ZZ) {
        Rv(ZZ)
      }
    }

    function VK(ZZ, fZ) {
      if (null !== fZ && fZ !== tI && (wC = document.hidden), null === ZZ) jC.end(), IC.left();
      else if (null === dI) {
        var QZ;
        jC.join(iK), IC.joined(performance.now(), !0 === (null === (QZ = fI) || void 0 === QZ ? void 0 : QZ.runsInJoinedGame()))
      }
      ZZ !== dI && kK(), dI = ZZ, tI = fZ, mC.joined(ZZ), null === dI && null === tI || (PK = !1), null === dI && null === tI && Tp.e.setGame(void 0)
    }

    function DK(ZZ) {
      VK(ZZ, tI)
    }

    function YK(ZZ) {
      const fZ = zg;
      return null !== Ng && !rK && null !== fZ && !fZ.isStopped && (!!Ng(Qf.e, 0, (0, Qf.s)(ZZ)) && (bI = !0, 0 === ZZ || oI || Zu(fZ, !1, "all"), !0))
    }

    function OK() {
      var ZZ, fZ;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Ks.h)();
      const QZ = null !== (ZZ = null === (fZ = DI) || void 0 === fZ ? void 0 : fZ.overflow) && void 0 !== ZZ ? ZZ : null;
      DI = null, null !== QZ && (0, ys.reportEventOverflow)(QZ, cg)
    }

    function FK() {
      null !== dI || null !== tI ? EK(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : Nv()
    }

    function TK(ZZ, fZ) {
      console.warn(`${ON} the event buffer refused records in ${fZ} frames (categories ${ZZ})`), rK || (null !== DI ? RK(DI, ZZ, fZ) : null !== tI && function(ZZ, fZ, QZ) {
        var aZ;
        const sZ = function(ZZ, fZ) {
          return null === ZZ ? "drop" : ZZ.activated ? "keep" : 0 !== (fZ & ya.W.NetSession) ? "fail" : "drop"
        }((null === (aZ = BI) || void 0 === aZ ? void 0 : aZ.join) === ZZ ? BI : null, fZ);
        "keep" === sZ ? jI = {
          mask: fZ,
          frames: QZ
        } : "fail" === sZ && (0, rQ.l)(ZZ, new Error("the join's net session was lost to an event overflow"))
      }(tI, ZZ, fZ))
    }

    function RK(ZZ, fZ, QZ) {
      const aZ = ZZ.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      aZ.frames += QZ, aZ.acks++, aZ.mask |= fZ;
      const sZ = function(ZZ, fZ, QZ) {
        if (0 === (ZZ & ya.W.NetSession)) return "none";
        const aZ = null !== fZ.rejoinedAt && QZ - fZ.rejoinedAt < gp;
        return null === fZ.rejoin || aZ ? "fail" : "rejoin"
      }(fZ, ZZ, performance.now());
      "none" !== sZ && queueMicrotask((() => {
        if (DI !== ZZ) return;
        const fZ = "rejoin" === sZ && HK();
        aZ.outcome = fZ ? "rejoined" : "failed", Zv(function(ZZ, fZ) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ZZ,
            automaticallyReconnect: fZ,
            requiresRefresh: !1
          }
        }(null !== ZZ.rejoin, fZ), ZZ.rejoin, fZ), EK(), fZ && (wI = performance.now())
      }))
    }

    function mK() {
      QK && function(ZZ, fZ) {
        let {
          mesh: QZ,
          worldgen: aZ,
          modelPool: sZ
        } = ZZ;
        "landingPage" === fZ ? (null === QZ || void 0 === QZ || QZ.stopWorkers(), null === aZ || void 0 === aZ || aZ.stopWorker(), null === sZ || void 0 === sZ || sZ.stopWorkers()) : ((0, Kf.k)(fZ) || "inGame" === fZ) && (null === QZ || void 0 === QZ || QZ.restartWorkers(), null === sZ || void 0 === sZ || sZ.startWorkers())
      }({
        mesh: Ug,
        worldgen: tg,
        modelPool: mg
      }, Kf.e.get("gameState"))
    }

    function lK(ZZ) {
      aK = ZZ, sK && xK(sK, ZZ), UK()
    }

    function xK(ZZ, fZ) {
      ZZ.style.visibility = fZ ? "visible" : "hidden"
    }

    function wK(ZZ) {
      var fZ;
      const QZ = ZZ.roomName,
        aZ = null !== (fZ = ZZ.joinOptions.lobbyName) && void 0 !== fZ ? fZ : null;
      return () => {
        WK(QZ, aZ)
      }
    }

    function jK() {
      return QZ.e(159).then((() => QZ(55906))).then((ZZ => {
        let {
          invalidateGuestTrafficCode: fZ
        } = ZZ;
        return fZ()
      })).catch((ZZ => {
        console.warn(`${ON} the cached traffic code could not be dropped`, ZZ)
      }))
    }

    function BK(ZZ, fZ, QZ) {
      var sZ, GZ, pZ;
      let yZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (rK) return;
      if ((null === (sZ = DI) || void 0 === sZ ? void 0 : sZ.conn) !== ZZ) return void(null !== tI && pC.set(ZZ, {
        code: fZ,
        reason: QZ
      }));
      su("lost");
      const rZ = (null === (GZ = RC) || void 0 === GZ ? void 0 : GZ.conn) !== ZZ,
        {
          rejoin: NZ,
          game: gZ,
          joinedAt: IZ
        } = DI;
      OK(), qv();
      const CZ = (0, BZ.e)(fZ, (0, Kp.e)(ZZ));
      if (console.info(`${ON} the game's connection closed with code ${fZ} (${null!==(pZ=CZ.name)&&void 0!==pZ?pZ:"unrecognised"})`), fZ === aZ.d.gameOrPluginKick.code || yZ || (0, ys.reportDisconnect)(CZ, cg, {
          closeReason: QZ,
          sinceJoinedMs: performance.now() - IZ,
          game: gZ
        }), CZ.requiresRefresh) {
        const ZZ = "outdatedVersion" === CZ.name,
          QZ = new Error(`the game's connection closed with code ${fZ}`),
          aZ = () => null === DI && null === tI;
        return void Zq({
          site: ys.JOIN_SITE,
          error: QZ,
          outdated: ZZ
        }, (() => {
          aZ() && Zv(CZ, null, !1)
        }), {
          stillWanted: aZ
        })
      }
      const KZ = CZ.canReconnect ? NZ : null,
        vZ = null !== KZ && (CZ.automaticallyReconnect || rZ && wC && "inactivity" === CZ.name) && HK(fZ);
      Zv(CZ, KZ, vZ)
    }

    function Zv(ZZ, fZ, QZ) {
      var sZ;
      let GZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (yK) return;
      Tp.e.unwantedLeave(QZ && null !== fZ && 0 === aC.size), null === (sZ = QC) || void 0 === sZ || sZ.abort();
      const pZ = new AbortController;
      QC = pZ;
      const yZ = null === fZ ? null : () => {
        pZ.signal.aborted || (pZ.abort(), fZ())
      };
      if (QZ && null !== yZ) {
        const fZ = ZZ.code === aZ.d.roomOutOfMemory.code;
        ZC = performance.now(), fZ && (fC = ZC);
        const QZ = new FQ.b(Oa.b, (() => {
          ZC = performance.now(), fZ && (fC = ZC), yZ()
        }));
        pZ.signal.addEventListener("abort", (() => {
          QZ.stop()
        }))
      }
      const rZ = {
        code: ZZ.code,
        name: ZZ.name,
        reason: ZZ.reason,
        reasonKey: GZ.reasonKey,
        reconnect: yZ,
        reconnecting: QZ,
        requiresRefresh: ZZ.requiresRefresh,
        canPlayAgain: GZ.canPlayAgain
      };
      if (aC.size > 0)
        for (const aZ of [...aC]) try {
          aZ(rZ)
        } catch (NZ) {
          console.error(`${ON} an unwanted-leave listener threw`, NZ)
        } else Hf((0, Sf.e)(ZZ, null !== yZ, QZ), pZ.signal).then((fZ => {
          fZ && (null !== yZ ? yZ() : ZZ.requiresRefresh && (0, Cf.d)())
        }))
    }
    const fv = {
      attachSocket: ZZ => rv(ZZ),
      onConnection: ZZ => (yC.add(ZZ), () => {
        yC.delete(ZZ)
      }),
      sendRaw: (ZZ, fZ) => {
        const QZ = dg;
        return null !== QZ && QZ.conn === ZZ && cu(QZ, fZ)
      },
      leaveRoom: YK,
      closeSocket: ZZ => {
        var fZ;
        (null === (fZ = dg) || void 0 === fZ ? void 0 : fZ.conn) === ZZ && Nv()
      },
      flushNet: gv
    };

    function Qv(ZZ) {
      var fZ;
      let {
        aux: QZ,
        payload: aZ
      } = ZZ;
      null === (fZ = zg) || void 0 === fZ || fZ.queueOptions(QZ, aZ)
    }

    function av(ZZ, fZ) {
      Qv(function(ZZ, fZ) {
        return Sy = ZZ ? {
          preventMovement: fZ
        } : null, ZZ ? Ly(fZ) : {
          aux: pa.Jc.AdEnd,
          payload: Wy
        }
      }(ZZ, fZ))
    }

    function sv(ZZ) {
      var fZ;
      eI = ZZ, null === (fZ = zg) || void 0 === fZ || fZ.setUiPrefs(ZZ)
    }

    function Gv(ZZ, fZ) {
      Jg.setMaster(ZZ, fZ)
    }

    function pv(ZZ) {
      var fZ;
      MI = ZZ, null === (fZ = zg) || void 0 === fZ || fZ.setEnvPrefs(ZZ)
    }

    function yv(ZZ) {
      var fZ;
      XI = ZZ, null === (fZ = zg) || void 0 === fZ || fZ.setLookPrefs(ZZ)
    }

    function rv(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ZZ.url).origin,
        aZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ZZ.readyState === WebSocket.CLOSING || ZZ.readyState === WebSocket.CLOSED) return console.warn(`${ON} a closing or closed socket can't be attached`), null;
      const sZ = zg;
      if (!sZ || sZ.isStopped) return console.warn(`${ON} no core is running to attach a socket to`), ZZ.close(), null;
      if (null === (0, Zf.h)()) return console.warn(`${ON} the game has not started to attach a socket to`), ZZ.close(), null;
      if (rI > pa.Q) return console.warn(`${ON} this core has attached all the sockets it can; reload to play on`), ZZ.close(), null;
      if (bI && !oI && (Zu(sZ, !1, "all"), sZ.isStopped || rK)) return ZZ.close(), null;
      Nv();
      const GZ = rI++;
      if (!cv(sZ, "open", GZ, aZ ? pa.Fc.Resume : 0)) return ZZ.close(), null;
      aZ || (LI = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        Ky: sZ.headerWord(ya.fb.PingSent)
      }, Bf.c.reset()), BI = null === tI ? null : {
        join: tI,
        conn: GZ,
        activated: !1
      }, ZZ.binaryType = "arraybuffer";
      const pZ = new Zs((() => {
          ! function(ZZ, fZ) {
            if (dg !== fZ || ZZ.isStopped || null === Kv(fZ, BN)) return;
            fZ.detach(), dg = null, Cv(ZZ, fZ, BN, "", !0), fZ.ws.close()
          }(sZ, yZ)
        })),
        yZ = {
          ws: ZZ,
          conn: GZ,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: aZ,
          token: null,
          detach: () => {
            pZ.dispose(), ZZ.removeEventListener("message", rZ), ZZ.removeEventListener("open", NZ), ZZ.removeEventListener("close", gZ)
          }
        },
        rZ = ZZ => {
          if (ZZ.data instanceof ArrayBuffer) {
            var fZ;
            const QZ = new Uint8Array(ZZ.data);
            pZ.heard(), LI.lastMessageAt = performance.now(), LI.bytes += QZ.byteLength, yZ.token = null !== (fZ = (0, fs.c)(QZ)) && void 0 !== fZ ? fZ : yZ.token,
              function(ZZ, fZ, QZ) {
                Fu(ZZ, (() => {
                  ZZ.rings.net.writeFrame(fZ, QZ) || ZZ.crash(Pa.o, `a socket frame of ${QZ.byteLength} bytes did not fit the net-in ring`)
                }));
                const aZ = ZZ.rings.net.cursor >= jN;
                !wu() && (aZ || ZZ.netWrittenSinceFrame >= wN) && Zu(ZZ, !1, document.hidden ? "all" : "budget", !0, "socket");
                Bu(ZZ)
              }(sZ, GZ, QZ)
          }
        },
        NZ = () => {
          aZ || (0, uZ.ab)("wasm_socket_open", performance.now());
          for (const fZ of yZ.pending.splice(0)) ZZ.send(fZ);
          yZ.pendingBytes = 0
        },
        gZ = ZZ => {
          if (dg === yZ && sZ.rings.net.cursor > 0 && Zu(sZ, !1, "all"), dg === yZ) {
            if (yZ.detach(), dg = null, Cv(sZ, yZ, ZZ.code, ZZ.reason) || Iv(sZ, yZ)) return;
            cv(sZ, "close", GZ), vv(GZ, yZ.left), BK(GZ, ZZ.code, ZZ.reason)
          }
        };
      return ZZ.addEventListener("message", rZ), ZZ.addEventListener("open", NZ), ZZ.addEventListener("close", gZ), dg = yZ, null === (fZ = (0, Zf.h)()) || void 0 === fZ || fZ.socketAttached(GZ), (0, KZ.s)({
        websocketUrl: QZ
      }), GZ
    }

    function Nv() {
      const ZZ = dg;
      if (!ZZ) return;
      const fZ = zg,
        QZ = ZZ.resume;
      QZ && (gv(), dg !== ZZ) || (dg = null, ZZ.detach(), ZZ.ws.close(), null !== fZ && (Iv(fZ, ZZ) || QZ && Cv(fZ, ZZ, Zg)) || (null !== fZ && cv(fZ, "close", ZZ.conn), vv(ZZ.conn, ZZ.left)))
    }

    function gv() {
      const ZZ = zg;
      null !== ZZ && !ZZ.isStopped && !rK && !oI && ZZ.rings.net.cursor > 0 && Zu(ZZ, !1, "all")
    }

    function Iv(ZZ, fZ) {
      var QZ;
      if (!fZ.resume) return !1;
      const aZ = YI;
      return null !== aZ && null !== fZ.token && "" !== fZ.token && (aZ.pendingHold = {
        conn: fZ.conn,
        token: `${aZ.roomId}:${fZ.token}`
      }), cv(ZZ, "close", fZ.conn), null === (QZ = (0, Zf.h)()) || void 0 === QZ || QZ.socketDetached(fZ.conn), !0
    }

    function Cv(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const GZ = Kv(fZ, QZ);
      if (null === GZ) return !1;
      const {
        held: pZ,
        token: yZ,
        game: rZ,
        joinedAt: NZ
      } = GZ;
      if (!cv(ZZ, "close", fZ.conn, pa.V.Held)) return !0;
      console.warn(`${ON} the game's connection ${sZ?"went silent":`dropped with code ${QZ}`}, holding it`);
      const gZ = {
        closeReason: aZ,
        sinceJoinedMs: performance.now() - NZ,
        game: rZ
      };
      return (0, ys.reportDisconnect)((0, BZ.e)(QZ), cg, gZ, sZ ? "silent" : void 0), pZ.heldConn = fZ.conn, pZ.dropCode = QZ, pZ.pendingHold = {
        conn: fZ.conn,
        token: `${pZ.roomId}:${yZ}`
      }, oI || Zu(ZZ, !1, "all"), !0
    }

    function Kv(ZZ, fZ) {
      const QZ = YI,
        sZ = DI,
        GZ = ZZ.token;
      return null === QZ || null === sZ || rK || ZZ.left || sZ.conn !== ZZ.conn || null === GZ || "" === GZ ? null : (0, aZ.j)(fZ) && QZ.resume.canHoldSeat() ? {
        held: QZ,
        token: GZ,
        game: sZ.game,
        joinedAt: sZ.joinedAt
      } : null
    }

    function vv(ZZ, fZ) {
      var QZ;
      null === (QZ = (0, Zf.h)()) || void 0 === QZ || QZ.closeGame(ZZ), (0, Ay.c)().close(ZZ), fZ || (0, KZ.s)({
        websocketUrl: null
      })
    }

    function uv() {
      const ZZ = xI;
      if (null === ZZ) return;
      const fZ = (0, Zf.h)();
      rK || null === fZ || fZ.kU(ZZ) ? xI = null : performance.now() - AI.pause >= sg && (AI.pause = performance.now(), console.warn(`${ON} the cmd ring had no room for SetPaused(${ZZ}): written before the next frame`))
    }

    function qv() {
      const ZZ = YI;
      YI = null, null === ZZ || void 0 === ZZ || ZZ.resume.dispose()
    }

    function zv(ZZ, fZ) {
      var QZ, aZ;
      const {
        heldConn: sZ
      } = ZZ, GZ = ZZ.resume.resumingConn;
      ZZ.heldConn = 0, ZZ.pendingHold = null, YI === ZZ && (YI = null), "left" === fZ ? ZZ.resume.leave() : ZZ.resume.dispose(), 0 === lI || (null === (QZ = dg) || void 0 === QZ ? void 0 : QZ.conn) !== lI || "left" === fZ && (null === (aZ = dI) || void 0 === aZ ? void 0 : aZ.conn) === lI || Jv(lI), "gaveUp" === fZ && 0 !== GZ && Jv(GZ), 0 !== sZ && "refused" !== fZ && (console.info(`${ON} the game held through its drop ${"left"===fZ?"was left":"is given up"}`), null === zg || zg.isStopped || cv(zg, "close", sZ), vv(sZ, !1))
    }

    function hv(ZZ, fZ) {
      const QZ = fZ.indexOf(":");
      return {
        roomId: QZ < 0 ? ZZ.roomId : fZ.slice(0, QZ),
        roomToken: fZ.slice(QZ + 1)
      }
    }

    function ov(ZZ) {
      (0, hZ.logClientMeasurement)("join_preload", ZZ, {
        client: "wasm"
      })
    }

    function nv(ZZ) {
      var fZ;
      OI = ZZ;
      const QZ = ZZ.replayOffer && mI !== ZZ.conn;
      RI = QZ ? ZZ.conn : 0, FI = QZ || TI.has(ZZ.conn) ? 0 : ZZ.conn, VZ.admitted(), ZZ.conn === lI && (lI = 0);
      const aZ = YI;
      null !== aZ && (null === (fZ = DI) || void 0 === fZ ? void 0 : fZ.conn) === ZZ.conn && aZ.resume.onInitialInfo(ZZ)
    }

    function Jv(ZZ) {
      var fZ;
      const QZ = dg;
      (null === QZ || void 0 === QZ ? void 0 : QZ.conn) === ZZ && (QZ.left = !0, null === (fZ = (0, Zf.h)()) || void 0 === fZ || fZ.socketLeft(), (0, KZ.s)({
        websocketUrl: null
      }), YK(ZZ) ? setTimeout((() => {
        dg === QZ && Nv()
      }), Qf.d) : Nv())
    }

    function cv(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sZ = !1;
      return Fu(ZZ, (() => {
        const {
          net: GZ
        } = ZZ.rings;
        sZ = "open" === fZ ? GZ.writeOpen(QZ, aZ) : GZ.writeClose(QZ, aZ), sZ || ZZ.crash(Pa.o, `a socket ${fZ} did not fit the net-in ring`)
      })), sZ
    }

    function bv(ZZ, fZ) {
      let {
        decline: QZ,
        detail: aZ,
        details: sZ,
        facts: GZ
      } = fZ, pZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const yZ = "noContext" === QZ ? "noContext" : "blockedAfterLoss" === QZ ? "graphicsLost" : ZZ;
      (0, ys.showUnsupported)(yZ, "unsupported", aZ, {
        details: {
          ...sZ,
          decline: QZ
        },
        stillNone: pZ,
        facts: GZ
      })
    }
    const Av = 1500;

    function Wv(ZZ) {
      return (0, na.D)(ZZ) && (0, na.F)(ZZ)
    }

    function Sv(ZZ, fZ) {
      const QZ = (0, na.F)(ZZ),
        aZ = QZ ? (0, na.Zb)() : "",
        sZ = (0, na.Jb)(aZ),
        GZ = sZ || fZ && !(0, na.Lb)(aZ) ? "blockedAfterLoss" : QZ ? "noContext" : "unsupported",
        pZ = `No WebGPU or WebGL2, and WebGL1 lacks ${ZZ.missing.join(", ")}`;
      return {
        decline: GZ,
        detail: "" === aZ ? pZ : `${pZ}; ${aZ}`,
        details: {
          missing: ZZ.missing.join(",")
        },
        facts: {
          lostInTab: String(fZ),
          lastDrew: by(),
          glOnPage: hy()
        },
        retries: "unsupported" !== GZ && QK,
        saysBlocked: sZ
      }
    }
    const Lv = "; again after a reload";

    function ev() {
      try {
        Au()
      } catch (ZZ) {
        console.warn(`${ON} stopping before the reload threw`, ZZ)
      }
    }

    function Mv(ZZ) {
      console.warn(`${ON} ${ZZ}: reloading once more onto the wasm client`), (0, gy.o)(), wv()
    }

    function Xv() {
      return QK && "address" !== wf.q.reason
    }

    function dv(ZZ, fZ, QZ, aZ) {
      return uC(ZZ, fZ, QZ, aZ)
    }

    function Ev() {
      null === hC || null === zg || zg.isStopped || rK || null !== xg || null === Ng || (xg = hC(Ng, Hv, Pv().follow))
    }

    function tv() {
      var ZZ, fZ, QZ;
      return null !== (ZZ = null === (fZ = og) || void 0 === fZ || null === (QZ = fZ.textures) || void 0 === QZ ? void 0 : QZ.files()) && void 0 !== ZZ ? ZZ : null
    }

    function iv(ZZ) {
      Pv().follow((fZ => {
        null !== fZ && Promise.all([Promise.all([QZ.e(298), QZ.e(63)]).then((() => QZ(55974))), (0, gy.P)()]).then((ZZ => {
          let [{
            followPagePackFiles: QZ
          }, aZ] = ZZ;
          const sZ = null === aZ || (0, na.D)(aZ) ? "webgl" : aZ.backend;
          QZ(fZ, Fp.e, sZ, (ZZ => {
            Fp.e.setPageFiles(ZZ)
          }), Hv)
        }), (fZ => {
          console.warn(`${ON} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, fZ), ZZ()
        }))
      }))
    }

    function Hv(ZZ, fZ) {
      console.warn(`${ON} ${ZZ}`, fZ)
    }

    function Pv() {
      return hg ??= new Yy({
        load: ZZ => Promise.all([QZ.e(298), QZ.e(78)]).then((() => QZ(55976))).then((fZ => {
          let {
            startPageTexturePackFeed: QZ
          } = fZ;
          return QZ(Hv, ZZ)
        })),
        store: FZ.g,
        report: ZZ => {
          Lg.then((() => {
            (0, ys.reportTexturePackFeedLoadFailure)(ZZ, cg)
          }))
        }
      }), hg
    }
    dv.barRows = (ZZ, fZ) => uC.barRows(ZZ, fZ), dv.textStamp = () => uC.textStamp();
    const Uv = ZZ => Pv().follow(ZZ);

    function kv() {
      return Pv().loaded()
    }
    const Vv = function(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          sZ = 0;
        return async function(GZ, pZ) {
          let yZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const rZ = ++sZ,
            NZ = aZ() + fZ,
            gZ = await
          function(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((aZ => {
              const sZ = setTimeout((() => {
                aZ(null), ZZ.then((ZZ => {
                  null !== ZZ && (ZZ.joinedWithout(), QZ(ZZ))
                }))
              }), fZ);
              ZZ.then((ZZ => {
                clearTimeout(sZ), aZ(ZZ)
              }))
            }))
          }(ZZ(GZ), fZ, (ZZ => {
            rZ === sZ && yZ() && pZ(ZZ, aZ() + fZ).catch((ZZ => {
              QZ("the texture pack step after the join failed", ZZ)
            }))
          }));
          return null === gZ ? null : pZ(gZ, NZ)
        }
      }((ZZ => (0, kf.l)(ZZ) ? Pv().request() : Pv().forJoin()), Dy.d, Hv),
      Dv = function(ZZ, fZ) {
        let QZ = !1;
        return {
          setGamePackConfirm: ZZ => {
            QZ = null !== ZZ, fZ(ZZ)
          },
          packStep: (fZ, aZ, sZ) => ZZ(fZ, aZ, (() => QZ && sZ()))
        }
      }(Vv, (ZZ => {
        Pv().setGamePackConfirm(ZZ)
      }));

    function Yv(ZZ) {
      Dv.setGamePackConfirm(ZZ)
    }

    function Ov() {
      if (rK || null !== bC || null === oC || null === cC) return;
      const {
        backend: ZZ,
        canvas: fZ,
        fallbackReason: QZ,
        adapterVendor: aZ
      } = cC, sZ = oC;
      oC = null;
      try {
        bC = sZ({
          backend: ZZ,
          canvas: fZ,
          fallbackReason: QZ,
          adapterVendor: aZ,
          joinedGame: () => rK ? null : dI,
          canSend: () => !rK && null !== dI && dI.conn === FI,
          inGame: Tv,
          inFrame: () => oI,
          frameNowMs: () => oI ? NI : performance.now(),
          shaderPackReach: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = fI) || void 0 === fZ ? void 0 : fZ.reachInJoinedGame()) && void 0 !== ZZ ? ZZ : null
          },
          shaderPackImpl: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = fI) || void 0 === fZ ? void 0 : fZ.implInJoinedGame()) && void 0 !== ZZ ? ZZ : null
          },
          shaderPackSpotFrames: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = zg) || void 0 === fZ ? void 0 : fZ.shaderPackSpotFrames()) && void 0 !== ZZ ? ZZ : null
          },
          dF: () => wg,
          msaa: () => JC > 1,
          writeCmd: (ZZ, fZ, QZ) => null !== Ng && Ng(ZZ, fZ, QZ),
          sendWrittenCmds: jv,
          takeFailedMeshJobs: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = Ug) || void 0 === fZ ? void 0 : fZ.takeFailedMeshJobs()) && void 0 !== ZZ ? ZZ : 0
          },
          readLoadCounts: ZZ => {
            var fZ, QZ;
            return null !== (fZ = null === (QZ = zg) || void 0 === QZ ? void 0 : QZ.readLoadCounts(ZZ)) && void 0 !== fZ && fZ
          },
          readWorldgenCounts: ZZ => {
            var fZ, QZ;
            return null !== (fZ = null === (QZ = zg) || void 0 === QZ ? void 0 : QZ.readWorldgenCounts(ZZ)) && void 0 !== fZ && fZ
          },
          mainStalled: (ZZ, fZ, QZ, aZ) => {
            (0, ys.reportMainStall)(ZZ, fZ, QZ, aZ, cg)
          },
          kF: ZZ => {
            var fZ, QZ, aZ;
            return null !== (fZ = null === (QZ = KC) || void 0 === QZ || null === (aZ = QZ.kF) || void 0 === aZ ? void 0 : aZ.call(QZ, ZZ)) && void 0 !== fZ ? fZ : -1
          }
        })
      } catch (GZ) {
        console.error(`${ON} the frame telemetry didn't start`, GZ)
      }
    }

    function Fv(ZZ, fZ) {
      try {
        var QZ, aZ, sZ;
        const GZ = rC && null !== (QZ = null === (aZ = zg) || void 0 === aZ || null === (sZ = aZ.lastHeader) || void 0 === sZ ? void 0 : sZ.renderPending) && void 0 !== QZ ? QZ : 0;
        ZZ && rC && null !== zg && (0, FG.k)() && (0, FG.q)(zg.headerWord(ya.fb.GpuTimed), zg.headerWord(ya.fb.GpuFrameUs)), (0, FG.m)(fZ, ZZ, Tv() && !(null !== Sy), GZ)
      } catch (GZ) {
        (0, FG.F)("frame", GZ), console.error(`${ON} the quality steps stopped`, GZ)
      }
    }

    function Tv() {
      return null !== dI && RC === dI && !rK
    }

    function Rv(ZZ) {
      const fZ = bC;
      bC = null;
      try {
        null === fZ || void 0 === fZ || fZ.stop()
      } catch {}
      console.error(`${ON} the frame telemetry threw: it stops`, ZZ)
    }

    function mv(ZZ) {
      var fZ, QZ, aZ, sZ;
      if ((0, Ay.c)().fire(ZZ), "message" === ZZ.type) {
        if (JI++, ZZ.hg === pa.hd.ERROR && null !== tI) {
          var GZ;
          const {
            text: fZ,
            dropsCache: QZ
          } = (0, BZ.i)((new TextDecoder).decode(ZZ.payload));
          sC ||= QZ, (null === (GZ = BI) || void 0 === GZ ? void 0 : GZ.conn) === ZZ.conn && (GC = fZ)
        } else if (ZZ.hg === ya.Nc.ResumeComplete) {
          var pZ;
          mI = ZZ.conn, ZZ.conn === RI && (RI = 0, FI = TI.has(ZZ.conn) ? 0 : ZZ.conn), null === (pZ = YI) || void 0 === pZ || pZ.resume.onResumeComplete(ZZ.conn)
        }
        return
      }
      ZZ.phase === pa.X.Left ? cI = ZZ.conn : ZZ.phase === pa.X.Activated && (null === (fZ = BI) || void 0 === fZ ? void 0 : fZ.conn) === ZZ.conn ? BI.activated = !0 : ZZ.phase === pa.X.Resumed ? function(ZZ) {
        var fZ, QZ;
        lI = ZZ;
        const aZ = YI;
        if (null === aZ || 0 === aZ.heldConn || (null === (fZ = dg) || void 0 === fZ ? void 0 : fZ.conn) !== ZZ || !dg.resume || null === DI) return;
        console.info(`${ON} the game resumed on conn ${ZZ}, waiting for its InitialInfo`);
        const sZ = aZ.heldConn;
        aZ.heldConn = 0, dg.resume = !1, DI.conn = ZZ, (null === (QZ = UI) || void 0 === QZ ? void 0 : QZ.conn) === sZ && (UI = {
          conn: ZZ,
          info: UI.info
        }), Bf.c.apply({
          shopInfo: null,
          _shopVersion: Vf.d
        })
      }(ZZ.conn) : ZZ.phase === pa.X.Held ? function(ZZ) {
        var fZ;
        const QZ = YI,
          aZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.pendingHold) && void 0 !== fZ ? fZ : null;
        if (null !== QZ && null !== aZ && aZ.conn === ZZ) return QZ.pendingHold = null, QZ.heldConn = ZZ, lI = 0, console.warn(`${ON} the core holds the game, reconnecting`), void QZ.resume.onDropped(aZ.token);
        if (ZZ === lI) {
          lI = 0;
          const fZ = zg;
          null === fZ || fZ.isStopped || (console.info(`${ON} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), cv(fZ, "close", ZZ))
        }
      }(ZZ.conn) : ZZ.phase === pa.X.Closed && (null === (QZ = YI) || void 0 === QZ || null === (aZ = QZ.pendingHold) || void 0 === aZ ? void 0 : aZ.conn) === ZZ.conn && (YI.heldConn === ZZ.conn ? function(ZZ) {
        const fZ = ZZ.heldConn,
          QZ = ZZ.dropCode;
        zv(ZZ, "refused"), console.info(`${ON} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          vv(fZ, !1), BK(fZ, QZ, "", !0)
        }))
      }(YI) : YI.pendingHold = null), ZZ.phase !== pa.X.Held && ZZ.phase !== pa.X.Left && ZZ.phase !== pa.X.Closed || (TI.add(ZZ.conn), ZZ.conn === FI && (FI = 0));
      const yZ = Object.keys(pa.X).find((fZ => pa.X[fZ] === ZZ.phase)),
        rZ = 0 === ZZ.code ? "" : ` (code ${ZZ.code})`;
      console.info(`${ON} conn ${ZZ.conn}: ${null!==yZ&&void 0!==yZ?yZ:ZZ.phase}${rZ}, ${JI} raw messages so far`), (null === (sZ = dI) || void 0 === sZ ? void 0 : sZ.conn) !== ZZ.conn || ZZ.phase !== pa.X.Left && ZZ.phase !== pa.X.Closed || DK(null), PI !== ZZ.conn || ZZ.phase !== pa.X.Left && ZZ.phase !== pa.X.Closed || (PI = null, null === dI && null === tI && Tp.e.setGame(void 0));
      for (const gZ of [...yC]) try {
        gZ(ZZ.conn, ZZ.phase, ZZ.code)
      } catch (NZ) {
        (0, ra.p)(NZ, `${ON} a connection listener threw`)
      }
    }

    function lv(ZZ, fZ, QZ, aZ, sZ, GZ) {
      var pZ;
      if ((0, gy.f)()) return;
      (0, Ny.c)(KC);
      const yZ = fZ === pa.qd.WEBGPU,
        rZ = aZ === pa.qd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        NZ = aZ === pa.qd.RESTORE_LOST,
        gZ = (0, ca.h)(KC),
        IZ = yZ && "lost" === rZ && function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, qQ.l)((0, vQ.j)()),
            QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== fZ || void 0 === ZZ || !(0, cQ.q)(ZZ)) && (0, AQ.f)(WQ, QZ, SQ)
        }(null === gZ || void 0 === gZ ? void 0 : gZ.message),
        KZ = yZ && (0, qQ.p)(gC.adapter, QZ, "lost" === rZ, NZ && !IZ);
      null === (pZ = WC) || void 0 === pZ || pZ.reload(yZ, QZ, rZ, null === gZ || void 0 === gZ ? void 0 : gZ.message);
      const vZ = yZ && !IZ ? (0, na.Mb)(rZ, sZ, gZ) : null;
      if (null !== vZ) {
        (0, ys.countRenderLost)(rZ, gZ, gC);
        const fZ = void 0 === gZ ? "" : ` (${gZ.message})`;
        return void ZZ.crash(ys.RENDER_RELOAD_SITE, new Error(`${(0,ys.renderReloadMessage)("webgpu",rZ,QZ)} and ${vZ}${fZ}`))
      }
      const uZ = yZ ? "webgpu" : "webgl1" === GZ ? "webgl1" : "webgl";
      if ("lost" === rZ && (0, gy.x)(), !yZ) {
        if (ZK.gaveUp(), !(0, wf.l)()) {
          (0, ys.countRenderLost)(rZ, gZ, gC);
          const fZ = void 0 === gZ ? "" : ` (${gZ.message})`;
          return void ZZ.crash(ys.RENDER_RELOAD_SITE, new ys.GraphicsLostError(`${(0,ys.renderReloadMessage)(uZ,rZ,QZ)} and ${wf.e}${fZ}`))
        }
        console.warn(`${ON} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, ys.reportRenderReload)(uZ, QZ, cg, {
        from: "game",
        cause: rZ,
        restoreLost: NZ,
        adapterRemembered: KZ,
        error: gZ,
        context: gC,
        session: Uu(ZZ.sunShadowsHeld()),
        hiddenRestores: LQ.c.restored,
        hiddenKillRetry: IZ,
        hiddenRestoreFallback: aZ === pa.qd.LOST ? LQ.c.fallback : null
      }), (0, gy.o)();
      const qZ = () => {
        yZ && "lost" !== rZ ? xv() : fK.reload(xv, yZ)
      };
      (0, CZ.f)() ? (0, pQ.e)().then(qZ): qZ()
    }

    function xv() {
      (0, gy.o)(), fK.forget(), null === dI && null === tI || (0, Xs.f)(), queueMicrotask((() => {
        ev(), (0, CZ.f)() && BC.hold(!0), wv()
      }))
    }

    function wv() {
      const ZZ = () => {
        (0, pQ.f)().then(Cf.d)
      };
      (0, ys.flushCrashReports)(Cf.b).then(ZZ, ZZ)
    }

    function jv() {
      const ZZ = zg;
      null === ZZ || ZZ.isStopped || null === dg || oI || !ZZ.hasPendingCommands() || Zu(ZZ, !1, "budget")
    }

    function Bv(ZZ) {
      var fZ;
      const QZ = dI;
      ZZ.persisted || null === QZ || (null === (fZ = dg) || void 0 === fZ ? void 0 : fZ.conn) !== QZ.conn || dg.left || QZ.leave()
    }

    function Zu(ZZ, fZ, aZ) {
      let sZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const pZ = oI;
      oI = !0;
      try {
        const yZ = ZZ.rings.net.cursor >= jN;
        yZ && "all" !== aZ && !document.hidden && Xu("backlog", `a shown tab's net-in is ${ZZ.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ZZ, fZ, aZ, sZ, GZ, pZ) {
          var yZ, rZ, NZ, gZ, IZ;
          if (rK) return !1;
          const CZ = "animationFrame" === GZ && !pZ,
            KZ = performance.now();
          if (Fu(ZZ, Qu), rK || ZZ.isStopped) return !1;
          nu() && pI("modelsIn");
          uv(), NI = performance.now();
          const vZ = NI;
          cI = null, bI = !1, (0, RQ.P)(), null === (yZ = Fg) || void 0 === yZ || yZ.beforeFrame(), sp(NI, ZZ), (0, RQ.J)(NI, au), hI = !0;
          const qZ = fZ && ou();
          var hZ;
          null !== bg && null !== LQ.c.beforeFrame(bg, NI, "game", qZ) && (null === (hZ = CC) || void 0 === hZ || hZ(ZZ));
          let oZ;
          const nZ = vI;
          vI = CZ ? KI : CI;
          try {
            oZ = ZZ.frame(NI, qZ, aZ)
          } finally {
            hI = !1, vI = nZ
          }
          if (!oZ) return !1;
          const JZ = ZZ.lastFrameKind;
          null === (rZ = WC) || void 0 === rZ || rZ.frame(ZZ, JZ, {
            enteredMs: KZ,
            coreStartMs: vZ,
            caller: GZ,
            netAll: aZ,
            nested: pZ,
            skippedAnimationFrames: nI
          }), pZ || (nI = 0);
          nC.observe(null !== (NZ = null === (gZ = ZZ.lastHeader) || void 0 === gZ ? void 0 : gZ.chunksCancelled) && void 0 !== NZ ? NZ : 0);
          const cZ = (0, nQ.b)(JZ);
          (function(ZZ) {
            null !== Kr && Kr.afterFrame(performance.now(), ZZ)
          })(cZ), null === (IZ = SC) || void 0 === IZ || IZ.frame(ZZ, NI), fZ && (xC = cZ);
          cZ && ((0, mf.c)(), (0, vQ.e)(NI), uI = NI, DC.frame(NI), jC.end());
          !pZ && (0, FG.k)() && (0, FG.r)(performance.now() - vZ, CZ);
          if (null !== bC) try {
            bC.frameRan(ZZ, NI, performance.now(), JZ)
          } catch (AZ) {
            Rv(AZ)
          }
          "drawn" === JZ && hu() && function() {
            for (const ZZ of [...py]) ZZ()
          }();
          ZZ.forEachNetOut(Ju);
          const bZ = dg;
          null !== cI && (null === bZ || void 0 === bZ ? void 0 : bZ.conn) === cI && cu(bZ, Qf.g);
          zu(ZZ), mC.watching && function(ZZ) {
            const fZ = mC.frame(RC, ZZ.headerWord(ya.fb.LoadSteps));
            if (null === fZ) return;
            setTimeout((() => {
              dI === fZ && RC !== fZ && (0, uZ.A)()
            }), 0)
          }(ZZ);
          (function(ZZ) {
            const fZ = 0 !== (ZZ.headerWord(ya.fb.LoadSteps) & ya.ob.JoinPreload);
            fZ !== HI && (HI = fZ, (0, ys.setCrashAdPreload)(fZ), (0, Ks.$)())
          })(ZZ), fZ && (! function(ZZ) {
            var fZ, aZ, sZ, GZ, pZ;
            if (null === dI || !ou()) return;
            const yZ = ZZ.headerWord(ya.fb.LoadSteps);
            null === kC || RC === dI && !kC.frame(NI, 0 !== (yZ & ya.rb.TerrainDrawn)) || (kC = null);
            null === VC || RC === dI && !VC.frame(NI) || (VC = null);
            if (0 === (yZ & ya.ob.PlayerBound)) return;
            const rZ = ZZ.lastHeader,
              NZ = !rC || 0 === (null === rZ || void 0 === rZ ? void 0 : rZ.renderPending);
            !EC && NZ && (EC = !0, performance.mark(xN));
            if (RC === dI) return;
            const gZ = null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.firstView) && void 0 !== fZ ? fZ : pa.yb.NotYet;
            if (rC && gZ === pa.yb.NotYet) return void(0, Us.q)();
            if (dC && (!0 !== (null === (aZ = (0, Zf.h)()) || void 0 === aZ ? void 0 : aZ.isSessionLive) || !NZ)) return;
            var IZ;
            RC = dI, jC.shown(), (0, xp.d)().view(), rC && null !== DI && (0, Cp.f)(DI.game, null !== (IZ = ZZ.firstViewTerrainCodes()) && void 0 !== IZ ? IZ : []);
            const CZ = dI;
            if (setTimeout((() => {
                if (dI === CZ) {
                  const ZZ = performance.now();
                  (0, Us.n)((() => {
                    dI === CZ && (0, uZ.w)(ZZ)
                  }))
                }
              }), 0), null === (sZ = fI) || void 0 === sZ || sZ.playable(), function() {
                clearTimeout(Xg), Xg = setTimeout((() => {
                  Tv() && mu((ZZ => {
                    let {
                      prefetchWorldgenWorker: fZ
                    } = ZZ;
                    fZ()
                  }))
                }), yg)
              }(), YQ(CZ, lu), dC) return;
            dC = !0, YC.done(), DC.shown(), performance.mark(ey.e), null === (GZ = SC) || void 0 === GZ || GZ.view(), (0, KG.l)("render") && Promise.all([QZ.e(105), QZ.e(66)]).then((() => QZ(8067))).then((ZZ => {
              let {
                renderDebugPlayable: fZ
              } = ZZ;
              fZ()
            }), (ZZ => {
              console.warn("The render debug topic didn't load", ZZ)
            }));
            const KZ = Math.round(performance.now()),
              vZ = ZZ.readViewQueuedPrograms();
            null !== vZ && (0, uZ.ab)("wasm_view_links", KZ, (0, zZ.Hc)(vZ));
            const qZ = null === UC || null === HC ? 0 : Math.max(0, HC - UC),
              hZ = null === UC ? null : Math.max(0, KZ - UC),
              oZ = rC ? ZZ.readFirstViewWait(qZ, null !== hZ && void 0 !== hZ ? hZ : 0) : null;
            null !== oZ && (0, uZ.$)(oZ);
            let nZ = null;
            if (rC && gZ !== pa.yb.Drawn) {
              const fZ = gZ === pa.yb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: QZ
                } = vu(ZZ);
              if (console.warn(`${ON} playable at ${KZ} ms on the first view's ${fZ} backstop, ${QZ}: it wasn't drawn whole in time`), nZ = {
                  backstop: fZ,
                  cause: QZ
                }, (0, uZ.ab)("wasm_view_backstop", KZ, `${fZ}:${QZ}`), "held_draws" === fZ && (VC = function(ZZ, fZ) {
                  const QZ = zr(ZZ);
                  return (0, uZ.Y)({
                    rows: QZ,
                    atView: !0
                  }), 1 === QZ.length && QZ[0].value.startsWith("held_n:") ? new qr(ZZ, fZ) : null
                }((() => ZZ.takeHeldRows()), KZ)), "long" === fZ) {
                var JZ, cZ;
                const fZ = null !== (JZ = null === (cZ = DI) || void 0 === cZ ? void 0 : cZ.game) && void 0 !== JZ ? JZ : "";
                kC = new ds.e((() => {
                  const {
                    cause: QZ,
                    census: aZ
                  } = vu(ZZ);
                  (0, ys.reportFirstViewNoTerrain)(fZ, QZ, aZ, function(ZZ) {
                    var fZ, QZ, aZ, sZ, GZ, pZ;
                    let yZ = "closed";
                    !0 === (null === (fZ = YI) || void 0 === fZ ? void 0 : fZ.resume.isResuming()) ? yZ = "held" : (null === (QZ = dg) || void 0 === QZ ? void 0 : QZ.ws.readyState) === WebSocket.OPEN && (yZ = "open");
                    const rZ = performance.now(),
                      {
                        at: NZ,
                        lastMessageAt: gZ,
                        bytes: IZ,
                        Ky: CZ
                      } = LI;
                    return {
                      connection: yZ,
                      sinceServerMessageMs: null === gZ ? null : rZ - gZ,
                      chunks: ZZ.readFirstViewChunks(),
                      worldgen: null !== (aZ = null === (sZ = tg) || void 0 === sZ ? void 0 : sZ.state) && void 0 !== aZ ? aZ : "idle",
                      worldgenWaiting: null === tg ? 0 : tg.waiting,
                      pingSentId: ZZ.headerWord(ya.fb.PingSent),
                      pingIdAtJoin: CZ,
                      pingAnswered: null !== (GZ = null === (pZ = bC) || void 0 === pZ ? void 0 : pZ.lastAnsweredPing()) && void 0 !== GZ ? GZ : null,
                      wsBufferedBytes: null === dg ? null : dg.ws.bufferedAmount,
                      netOutDropped: SI,
                      bytesReceived: IZ,
                      sinceJoinMs: null === NZ ? null : rZ - NZ
                    }
                  }(ZZ), cg), (0, xf.r)("noTerrain")
                }))
              }
            } else console.info(`${ON} playable at ${KZ} ms${rC?"":" (no renderer)"}`);
            null === (pZ = WC) || void 0 === pZ || pZ.playable({
              at: KZ,
              sinceBoundMs: hZ,
              rendererBound: rC,
              shownBy: nZ
            }), setTimeout(zC, 0), (0, sQ.g)().catch((ZZ => {
              console.error(`${ON} item sprites didn't load, so item particles show the missing texture`, ZZ)
            })), ip.c.warm()
          }(ZZ), cZ && null !== dI && 0 !== (ZZ.headerWord(ya.fb.LoadSteps) & ya.rb.MeshLanded) && (lC = dI), (0, Hp.j)(null !== dI && lC === dI && RC !== dI), (0, Hp.m)(null !== dI), (0, Hp.q)(null !== dI && RC === dI));
          (0, Pa.K)(ZZ, {
            worldgen: tg,
            mesh: Ug
          }),
          function(ZZ) {
            ZZ.forEachEvent(pp);
            for (const fZ of Gp) try {
              (0, Zp.b)(fZ)
            } catch (AZ) {
              if ((0, ra.i)(AZ)) {
                ZZ.crashOn(Pa.f, AZ);
                break
              }
              console.error(`${Qp} an input action listener threw`, AZ)
            }
            Gp.length = 0
          }(ZZ), sZ && (0, oQ.e)();
          return !ZZ.isStopped
        }(ZZ, fZ, "all" === aZ || yZ, sZ, GZ, pZ)
      } finally {
        oI = pZ, pZ || (II = performance.now(), UK())
      }
    }

    function fu(ZZ) {
      console.error(`${ON} a frame-start listener threw`, ZZ)
    }

    function Qu() {
      var ZZ, fZ, QZ, aZ;
      null === (ZZ = Rg) || void 0 === ZZ || ZZ.drain(Ng, gg), null === (fZ = jg) || void 0 === fZ || fZ.drain(Ng), null === (QZ = Bg) || void 0 === QZ || QZ.drain(performance.now()), qC(Ng), null === (aZ = xg) || void 0 === aZ || aZ.drain()
    }

    function au(ZZ) {
      console.error(`${ON} a before-frame listener threw`, ZZ)
    }

    function su(ZZ) {
      var fZ, QZ;
      const aZ = zg;
      if (null === aZ) return;
      if (ru()) return void DC.shown();
      const sZ = DC.end(ZZ, performance.now());
      if (null === sZ) return;
      const {
        cause: GZ,
        census: pZ,
        loadSteps: yZ
      } = vu(aZ), rZ = {
        cause: GZ,
        bound: 0 !== (yZ & ya.ob.PlayerBound),
        preload: 0 !== (yZ & ya.ob.JoinPreload),
        startupLoaded: ou(),
        renderPending: null !== (fZ = null === (QZ = aZ.lastHeader) || void 0 === QZ ? void 0 : QZ.renderPending) && void 0 !== fZ ? fZ : 0,
        wait: aZ.readFirstViewWait(0, 0),
        canvasEmpty: null !== cC && (0, Es.f)(cC.element, cC.canvas)
      };
      rZ.bound && null === rZ.wait && console.warn(`${ON} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ys.reportFirstViewUnshown)(TC, sZ, rZ, pZ, cg), "hidden" !== ZZ && "pagehide" !== ZZ || (0, ys.flushCrashReports)(Cf.b)
    }

    function Gu() {
      document.hidden ? (wC = !0, su(yu())) : DC.pageShown(performance.now())
    }

    function pu() {
      su(document.hidden ? yu() : "pagehide")
    }

    function yu() {
      return (0, Va.d)(performance.now()) ? "ad" : "hidden"
    }

    function ru() {
      var ZZ;
      return !0 === (null === (ZZ = zg) || void 0 === ZZ ? void 0 : ZZ.isStopped) || rK || (0, gy.f)()
    }

    function Nu() {
      var ZZ, fZ, QZ;
      return null !== (ZZ = null !== (fZ = null === (QZ = DI) || void 0 === QZ ? void 0 : QZ.game) && void 0 !== fZ ? fZ : iI) && void 0 !== ZZ ? ZZ : ""
    }

    function gu() {
      OC || (OC = !0, YC.start(performance.now(), document.hidden, Ag && null !== zg ? "core_ready" : "boot") && (FC = !0, document.addEventListener("visibilitychange", Cu), window.addEventListener("pagehide", Ku), QK && (rZ.l.subscribe("leftPlayPage", (() => {
        Iu("left")
      })), rZ.l.subscribe("joinFailed", (() => {
        YC.done()
      }))), (0, ys.warmCrashCounts)()))
    }

    function Iu(ZZ) {
      var fZ, QZ;
      if (ru() || "left" !== ZZ && QK && !(0, ka.e)(window.location.pathname)) return void YC.done();
      const aZ = performance.now(),
        sZ = YC.end(ZZ, aZ);
      if (null === sZ) return;
      const GZ = null !== (fZ = null === (QZ = (0, CZ.e)()) || void 0 === QZ ? void 0 : QZ.endedAt) && void 0 !== fZ ? fZ : null,
        pZ = (0, CZ.f)() ? "showing" : null !== GZ && GZ >= aZ - sZ.waitedMs ? "shown" : "none";
      (0, ys.reportBootUnshown)(Nu(), sZ, {
        matchmaking: (0, fQ.d)(),
        pack: (0, qZ.b)(),
        videoAd: pZ
      }, cg), "hidden" !== ZZ && "pagehide" !== ZZ || (0, ys.flushCrashReports)(Cf.b)
    }

    function Cu() {
      document.hidden ? Iu("hidden") : YC.pageShown(performance.now())
    }

    function Ku() {
      Iu(document.hidden ? "hidden" : "pagehide")
    }

    function vu(ZZ) {
      const fZ = (0, Zf.h)(),
        QZ = (0, Zf.r)(),
        aZ = null === fZ || null === QZ ? null : QZ.readDrawCensus(fZ.api),
        sZ = ZZ.headerWord(ya.fb.LoadSteps);
      return {
        cause: (0, ds.m)(sZ, aZ),
        census: aZ,
        loadSteps: sZ
      }
    }
    const uu = {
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

    function qu(ZZ) {
      return Object.entries(uu).filter((fZ => {
        let [QZ] = fZ;
        return 0 !== (ZZ & ya.rb[QZ])
      })).map((ZZ => {
        let [, fZ] = ZZ;
        return fZ
      }))
    }

    function zu(ZZ) {
      var fZ;
      if (dC) return void
      function(ZZ) {
        var fZ;
        const QZ = !0 === (null === (fZ = BI) || void 0 === fZ ? void 0 : fZ.activated) ? BI.join : null,
          aZ = iC.take(ZZ.headerWord(ya.fb.LoadSteps), {
            activated: QZ,
            joining: tI,
            joined: null !== dI
          });
        if (0 === aZ) return;
        const sZ = performance.now();
        for (const GZ of qu(aZ))(0, uZ.H)(GZ, sZ)
      }(ZZ);
      if (null === HC && ou() && (HC = performance.now()), null === dI || 0 === (ZZ.headerWord(ya.fb.LoadSteps) & ya.ob.PlayerBound) ? UC = null : UC ??= performance.now(), null === tI && null === dI) return;
      null === HC || PC || (PC = !0, (0, uZ.ab)("wasm_startup_loaded", HC));
      let QZ = 0;
      null !== dI ? QZ = -1 : !0 === (null === (fZ = BI) || void 0 === fZ ? void 0 : fZ.activated) && (QZ = ~ya.rb.TerrainDrawn);
      const aZ = ZZ.headerWord(ya.fb.LoadSteps) & QZ & ~tC;
      if (0 === aZ) return;
      tC |= aZ;
      const sZ = performance.now();
      0 !== (aZ & ya.rb.PlayerChunk) && (YC.done(), DC.playerChunk(sZ, document.hidden), TC = Nu(), (0, ys.warmCrashCounts)());
      for (const GZ of qu(aZ))(0, uZ.ab)(GZ, sZ)
    }

    function hu() {
      return rC && ou()
    }

    function ou() {
      return ZI && nu()
    }

    function nu() {
      return null === Rg || Rg.startupDone
    }

    function Ju(ZZ, fZ) {
      const QZ = dg;
      (null === QZ || void 0 === QZ ? void 0 : QZ.conn) === ZZ ? cu(QZ, fZ) : SI++
    }

    function cu(ZZ, fZ) {
      const {
        ws: QZ
      } = ZZ;
      return QZ.readyState === WebSocket.OPEN ? (QZ.send(fZ), !0) : QZ.readyState === WebSocket.CONNECTING && ZZ.pendingBytes + fZ.byteLength <= ag ? (ZZ.pending.push(fZ.slice()), ZZ.pendingBytes += fZ.byteLength, !0) : (SI++, !1)
    }

    function bu() {
      return null !== dI && hu()
    }

    function Au() {
      var ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ;
      rK = !0, BC.stop(), jC.end(), (0, Ry.endLookDebugTake)(), Kr = null, qv(), (0, RQ.N)().unlockPointer(), (0, RQ.K)(null), null === (ZZ = Tg) || void 0 === ZZ || ZZ(), Tg = null, null === (fZ = (0, Zf.r)()) || void 0 === fZ || fZ.followCursorAim(null), (0, oQ.P)(), (0, Zf.e)(), Jg.stop(), null === (QZ = eC) || void 0 === QZ || QZ(), eC = null, null === (aZ = MC) || void 0 === aZ || aZ(), MC = null, null === (sZ = XC) || void 0 === sZ || sZ(), XC = null, (0, xp.n)(), null === (GZ = bC) || void 0 === GZ || GZ.stop(), bC = null, null === (pZ = AC) || void 0 === pZ || pZ.stop(), AC = null, (0, ks.k)(null), null === (yZ = Eg) || void 0 === yZ || yZ(), Eg = null, null === (rZ = tg) || void 0 === rZ || rZ.stop(), tg = null, null === (NZ = Ug) || void 0 === NZ || NZ.stop(), Ug = null, null !== (gZ = og) && void 0 !== gZ && null !== (IZ = gZ.textures) && void 0 !== IZ && IZ.assets && (0, Yp.m)(null), null === (CZ = og) || void 0 === CZ || CZ.stop(), og = null, ng = null;
      const oZ = kg;
      kg = null, oZ && (oZ.stop(), Yu(oZ)), null === (KZ = jg) || void 0 === KZ || KZ.dispose(), jg = null, null === (vZ = Bg) || void 0 === vZ || vZ.dispose(), Bg = null, Rg = null, null === (uZ = lg) || void 0 === uZ || uZ(), lg = null, null === (qZ = Og) || void 0 === qZ || qZ(), Og = null, null !== zI && (clearTimeout(zI), zI = null), null === (zZ = Fg) || void 0 === zZ || zZ.stop(), Fg = null, EK(), Tp.e.release(), Nv();
      const nZ = xg;
      xg = null;
      try {
        null === nZ || void 0 === nZ || nZ.dispose()
      } catch (JZ) {
        console.warn(`${ON} the sky's images didn't release`, JZ)
      }(0, Pp.g)(null), null === (hZ = ug) || void 0 === hZ || hZ.pagePreviews().endSession(null === (0, Df.n)())
    }

    function Wu(ZZ) {
      if (!(0, NZ.e)() || null !== KK) return;
      let fZ = null,
        QZ = null,
        aZ = !1,
        sZ = !1;
      const GZ = {
        cancel: () => {
          var ZZ;
          aZ = !0, sZ || (0, xp.d)().releaseHeld(), null !== fZ && (clearTimeout(fZ), fZ = null), null === (ZZ = QZ) || void 0 === ZZ || ZZ(), QZ = null, KK === GZ && (KK = null)
        }
      };
      KK = GZ;
      let pZ = performance.now();
      const yZ = () => {
          fZ = setTimeout(rZ, 500)
        },
        rZ = () => {
          var rZ, gZ;
          if (fZ = null, aZ) return;
          const IZ = (CZ = function(ZZ) {
            var fZ, QZ;
            const aZ = zg;
            return {
              on: (0, NZ.e)(),
              playPage: QK,
              sessionLive: Ag && null !== aZ && !aZ.isStopped && !rK && !CK,
              inGame: null !== dI || null !== tI || null !== BI,
              replay: ZZ,
              leaveShown: null !== QC || null !== YI,
              socketOpen: null !== dg && !dg.left,
              leaveUnwalked: bI || oI || hI,
              previewsOpen: null !== ug && !ug.pagePreviews().canDropInstance(),
              previewsStopped: null !== (fZ = null === (QZ = ug) || void 0 === QZ ? void 0 : QZ.pagePreviews().isStopped) && void 0 !== fZ && fZ,
              loaderCan: (0, Yf.e)()
            }
          }(ZZ())).on ? CZ.playPage ? CZ.sessionLive ? CZ.inGame ? {
            reason: "inGame",
            wait: "never"
          } : CZ.replay ? {
            reason: "replay",
            wait: "never"
          } : CZ.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : CZ.loaderCan ? CZ.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : CZ.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : CZ.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : CZ.previewsOpen ? {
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
          var CZ;
          if (null === IZ) return sZ = !0, GZ.cancel(), void
          function() {
            var ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ;
            const rZ = zg;
            if (null === rZ) return;
            const NZ = performance.now();
            let gZ = null;
            try {
              gZ = (0, Df.q)()
            } catch {
              gZ = null
            }
            const IZ = null === gZ ? 0 : gZ.buffer.byteLength / 1048576;
            rZ.retire(), Au(), null === (ZZ = IK) || void 0 === ZZ || ZZ(), IK = null;
            const CZ = null === (fZ = null === (QZ = ug) || void 0 === QZ ? void 0 : QZ.pagePreviews().dropInstance()) || void 0 === fZ || fZ;
            null === (aZ = gK) || void 0 === aZ || null === (sZ = aZ.__destroy_into_raw) || void 0 === sZ || sZ.call(aZ), gK = null, (0, BQ.B)(null), zg = null, bg = null, Ng = null, gg = null, rC = !1, KC = null, (0, JQ.f)(null), NC = null, cC = null, fI = null, ZI = !1, AK.forgetInstance(), null === (GZ = ug) || void 0 === GZ || GZ.pageBuiltInAnimationPack().forgetInstance(), null === (pZ = TQ.wasmNetReady) || void 0 === pZ || pZ.call(TQ, (() => 0)), delete window[Ey], Vg = null;
            const KZ = GK;
            GK = null, null !== KZ && dQ.d.drop(KZ.surface);
            if (pK = null === KZ ? 0 : eQ(KZ), null === (yZ = sK) || void 0 === yZ || yZ.remove(), sK = null, !CZ) return void Mv("the previews kept the page's renderer as the core recycled");
            try {
              var vZ;
              null === (vZ = gZ) || void 0 === vZ || vZ.grow(0)
            } catch (uZ) {
              console.warn(`${ON} the old core's memory would not detach its views`, uZ)
            }
            if ((0, Uy.d)(), !(0, Yf.s)()) return void Mv("the loader kept the core's instance as it recycled");
            gZ = null, Ag = !1, Lg = Sg(), rK = !1, CK = !0, vK++, Jg.resume(), (0, gy.c)(), globalThis.__bloxdCoreRecycles = vK, console.info(`${ON} core recycled: ${IZ.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-NZ)} ms`)
          }();
          const KZ = null !== (rZ = null === (gZ = ug) || void 0 === gZ ? void 0 : gZ.pagePreviews()) && void 0 !== rZ ? rZ : null;
          if ("previews" !== IZ.wait || null === KZ) return "poll" !== IZ.wait || performance.now() - pZ >= 15e3 ? (GZ.cancel(), void console.info(`${ON} core kept: ${IZ.reason}`)) : void yZ();
          QZ = KZ.onIdle((() => {
            QZ = null, aZ || (pZ = performance.now(), yZ())
          }))
        };
      (0, NZ.d)().then((ZZ => {
        if (!aZ) {
          if (null !== ZZ) return GZ.cancel(), void console.info(`${ON} core kept: ${ZZ}`);
          pZ = performance.now(), yZ()
        }
      }))
    }

    function Su() {
      Jg.freeSounds()
    }

    function Lu() {
      var ZZ;
      if (null === (ZZ = KK) || void 0 === ZZ || ZZ.cancel(), !CK) return;
      CK = !1;
      const fZ = performance.now();
      cK(NK, (() => {})), Lg.then((ZZ => {
        console.info(`${ON} core rebooted after recycle ${vK}: ${null===ZZ?"failed":"running"} in ${Math.round(performance.now()-fZ)} ms`)
      }))
    }

    function eu(ZZ, fZ) {
      var QZ, aZ;
      const sZ = null !== (QZ = null === (aZ = kg) || void 0 === aZ ? void 0 : aZ.details()) && void 0 !== QZ ? QZ : {},
        GZ = ZZ.site === TN || ZZ.site === RN || ZZ.site === ys.RENDER_RELOAD_SITE || ZZ.site === mN ? ZZ.error instanceof WebAssembly.RuntimeError || ZZ.error instanceof qa.b : !(0, na.I)(ZZ.error) && (0, Pa.F)(ZZ);
      GZ && ZZ.error instanceof Error && (0, Df.P)(ZZ.error);
      const pZ = GZ || ZZ.site === Pa.r ? (0, ys.readTrap)(ZZ.error) : null,
        yZ = null !== pZ && (0, ga.c)(pZ.kind, pZ.refusedBytes) ? pZ.refusedBytes : 0,
        rZ = (0, as.k)(),
        NZ = null === Vg ? (0, dp.q)(function() {
          try {
            return (0, Df.q)().buffer.byteLength
          } catch {
            return 0
          }
        }(), yZ, rZ) : Vg.ceilingMayRefuse(yZ, rZ),
        gZ = yZ > 0 && !NZ && Xv() && !(0, gy.f)() ? (0, as.l)() : void 0;
      var IZ;
      if (Au(), (0, gy.f)()) return fK.releaseNow(), console.warn(`${ON} the session stopped at ${ZZ.site} as the page reloads`, ZZ.error), void((0, na.I)(ZZ.error) || (null === (IZ = ZZ.header) || void 0 === IZ ? void 0 : IZ.lastError) === pa.bb.CoreBusy || (0, ys.reportStoppedCore)(ZZ, fZ, pZ, {
        memoryDetails: sZ,
        memoryStep: gZ
      }));
      (0, ys.showCrash)(ZZ, fZ, pZ, {
        memoryDetails: sZ,
        memoryStep: gZ
      })
    }

    function Mu(ZZ) {
      var fZ, QZ;
      let {
        text: aZ,
        reload: sZ,
        stillBlocked: GZ
      } = ZZ;
      if (yK) return;
      yK = !0, (0, ys.reportNoGraphicsScreen)(aZ, "final"), YC.done(), (0, Ks.ib)(), null === (fZ = QC) || void 0 === fZ || fZ.abort(), QC = null, Tp.e.release();
      const pZ = QK ? null !== (QZ = aZ.cancel) && void 0 !== QZ ? QZ : "general:back" : null;
      !async function(ZZ, fZ, QZ) {
        let aZ = ZZ;
        for (; await Hf(aZ) && fZ;) {
          if (null === QZ || XQ(!1) || XQ(!0)) return void(0, Cf.d)();
          aZ = QZ
        }
        QK && (0, Cf.c)("/")
      }({
        ...aZ,
        cancel: pZ
      }, sZ, null === GZ ? null : {
        ...GZ,
        cancel: pZ
      })
    }

    function Xu(ZZ, fZ) {
      const QZ = performance.now();
      return !(QZ - AI[ZZ] < sg) && (AI[ZZ] = QZ, console.warn(`${ON} ${fZ}`), !0)
    }

    function du(ZZ) {
      const {
        input: fZ,
        net: QZ,
        worker: aZ
      } = ZZ.rings, sZ = ZZ.optionsDropped, GZ = fZ.dropped + sZ + QZ.dropped + aZ.dropped + SI;
      GZ !== WI && Xu("dropped", `${GZ} records dropped so far (input ${fZ.dropped}, options ${sZ}, net ${QZ.dropped}, worker ${aZ.dropped}, net-out ${SI})`) && (WI = GZ)
    }

    function Eu() {
      var ZZ, fZ;
      const QZ = (0, Cs.f)();
      if (null === QZ) return null;
      const aZ = (0, lp.h)((0, Ms.k)(QZ), (0, xp.d)().distanceCeiling());
      return {
        ...aZ,
        horizontal: Math.min(aZ.horizontal, null !== (ZZ = null === (fZ = kg) || void 0 === fZ ? void 0 : fZ.shedDistanceInUse()) && void 0 !== ZZ ? ZZ : 1 / 0)
      }
    }

    function tu(ZZ) {
      var fZ;
      return (null === (fZ = GK) || void 0 === fZ ? void 0 : fZ.surface) === ZZ
    }

    function iu() {
      (0, bQ.q)() && VI()
    }
    const Hu = new WeakSet;

    function Pu(ZZ) {
      try {
        var fZ, QZ;
        const aZ = (0, mQ.f)(),
          {
            bufferWidth: sZ,
            bufferHeight: GZ
          } = (0, mQ.i)(aZ);
        return {
          backend: jQ.d[ZZ],
          device: (0, zs.e)(),
          reach: null === dI ? null : null !== (fZ = null === (QZ = fI) || void 0 === QZ ? void 0 : QZ.reachInJoinedGame()) && void 0 !== fZ ? fZ : null,
          pixelN: aZ.n,
          pixels: sZ * GZ,
          samples: JC
        }
      } catch (aZ) {
        return console.warn("Failed to read what the page draws for its GPU memory", aZ), null
      }
    }

    function Uu(ZZ) {
      var fZ, QZ;
      return {
        samples: rC ? JC : null,
        sunShadows: ZZ,
        renderDistance: null !== (fZ = null === (QZ = Eu()) || void 0 === QZ ? void 0 : QZ.horizontal) && void 0 !== fZ ? fZ : null
      }
    }

    function ku(ZZ) {
      iI = ZZ, (0, Ks.$)()
    }

    function Vu() {
      var ZZ, fZ, QZ;
      const aZ = Eu();
      return {
        ...null === (ZZ = kg) || void 0 === ZZ ? void 0 : ZZ.pageKillSnapshot(),
        renderDistance: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.horizontal) && void 0 !== fZ ? fZ : null,
        renderDistanceVertical: null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.vertical) && void 0 !== QZ ? QZ : null,
        chunkCap: Dg,
        budgetBasis: Yg,
        renderBackend: (0, gy.C)(),
        adPreload: HI,
        ...(0, xp.d)().snapshot(),
        ...vK > 0 && {
          coreRecycles: vK
        },
        ...(0, wZ.i)(),
        ...(0, ty.e)(),
        ...(0, vs.d)(iI)
      }
    }

    function Du() {
      var ZZ, fZ, QZ, aZ;
      if (null === kg) return CK ? function() {
        const ZZ = new Fy.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => pK,
            jsHeapBytes: Fy.h,
            jsHeapFloorBytes: (0, Fy.f)((0, hs.b)())
          }),
          fZ = (0, Df.O)() ? (0, Df.q)().buffer.byteLength : 0;
        return ZZ.read(fZ), {
          wasmMainMiB: Math.round(fZ / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: vK,
          ...ZZ.snapshot(),
          renderBackend: (0, gy.C)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const sZ = null !== (ZZ = null === (fZ = cC) || void 0 === fZ ? void 0 : fZ.canvas) && void 0 !== ZZ ? ZZ : null;
      return {
        ...kg.pageKillSnapshot(),
        renderBackend: (0, gy.C)(),
        canvasW: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.width) && void 0 !== QZ ? QZ : null,
        canvasH: null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.height) && void 0 !== aZ ? aZ : null,
        canvasMP: null === sZ ? null : Math.round(sZ.width * sZ.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === sZ ? null : JC,
        ...vK > 0 && {
          coreRecycles: vK
        }
      }
    }

    function Yu(ZZ) {
      var fZ;
      console.info(`${ON} wasm memory at the session's end`, ZZ.details());
      const QZ = navigator.deviceMemory;
      (0, hZ.logClientMeasurement)("wasm_memory_end", function(ZZ, fZ) {
        const {
          wasmMainMiB: QZ,
          wasmWorkersMiB: aZ,
          peakStoredChunks: sZ,
          footprintMiB: GZ,
          footprintBudgetMiB: pZ,
          gpuMiB: yZ,
          storedChunks: rZ
        } = ZZ, NZ = {
          wasmMainMiB: QZ,
          wasmWorkersMiB: aZ,
          peakStoredChunks: sZ,
          footprintMiB: GZ,
          footprintBudgetMiB: pZ,
          gpuMiB: yZ,
          storedChunks: rZ,
          ...(0, Ks.P)(),
          playedS: (0, Ks.z)(),
          musicOff: 0 === fZ ? 1 : 0
        };
        return Object.fromEntries(Object.entries(NZ).filter((ZZ => "number" === typeof ZZ[1])))
      }(ZZ.pageKillSnapshot(), Kf.e.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (fZ = (0, gy.C)()) && void 0 !== fZ ? fZ : "none",
        os: (0, us.getOperatingSystem)(),
        deviceMemory: String(null !== QZ && void 0 !== QZ ? QZ : "unreported")
      })
    }

    function Ou() {
      null !== kg && (kg.refreshStats(), Yu(kg))
    }

    function Fu(ZZ, fZ) {
      if (!ZZ.isStopped) try {
        fZ()
      } catch (QZ) {
        ZZ.crash(Pa.u, QZ)
      }
    }

    function Tu() {
      return ig ??= QZ.e(98).then((() => QZ(55979))).catch((ZZ => {
        throw ig = null, ZZ
      })), ig
    }
    async function Ru() {
      const {
        createWorldgenWorker: ZZ,
        worldgenWorkerReady: fZ
      } = await Tu();
      return await fZ(), ZZ
    }

    function mu(ZZ) {
      var fZ;
      null === (fZ = ig) || void 0 === fZ || fZ.then(ZZ, (() => {}))
    }
    const lu = {
        joined: () => dI,
        halted: () => rK
      },
      xu = {
        count: 0
      };

    function wu() {
      return performance.now() - Math.max(II, CI) >= Gg
    }

    function ju(ZZ) {
      const fZ = document.hidden || qI ? "all" : "budget";
      qI = !0;
      const QZ = Zu(ZZ, !1, fZ, !0, "starved");
      var aZ;
      QZ && (du(ZZ), null === (aZ = kg) || void 0 === aZ || aZ.afterFrame());
      return QZ
    }

    function Bu(ZZ) {
      ZZ.isStopped || 0 === ZZ.rings.net.cursor || wu() && !ju(ZZ) || ZZ.rings.net.cursor > 0 && performance.now() - CI >= Gg / 2 && function(ZZ) {
        zI ??= setTimeout((() => {
          zI = null, Bu(ZZ)
        }), Gg)
      }(ZZ)
    }

    function Zq(ZZ, fZ) {
      return async function(ZZ, fZ, QZ) {
        let {
          stop: aZ,
          stillWanted: sZ,
          beforeReload: GZ
        } = QZ;
        const pZ = await (0, Ip.i)(ZZ, {
          stillWanted: sZ,
          beforeReload: async () => {
            aZ(), await Promise.all([(0, ys.flushCrashReports)(Cf.b), null === GZ || void 0 === GZ ? void 0 : GZ()])
          },
          reload: Cf.d
        });
        return pZ || fZ(), pZ
      }(ZZ, fZ, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Au
      })
    }
    let fq = !1;

    function Qq() {
      return fq = !0, async function(ZZ, fZ, aZ) {
        const {
          gamePackSource: sZ
        } = await QZ.e(160).then((() => QZ(44920)));
        await Dv.packStep(ZZ, ((QZ, GZ) => QZ.packForGame(ZZ, sZ(fZ), GZ, aZ)), aZ)
      }(...arguments)
    }

    function aq(ZZ) {
      ! function(ZZ, fZ) {
        ZZ((ZZ => {
          null === ZZ || void 0 === ZZ || ZZ.subscribe((ZZ => {
            let {
              pack: QZ,
              gameSource: aZ
            } = ZZ;
            fZ(null === aZ || null === QZ ? null : {
              pack: QZ,
              source: "" === aZ ? null : aZ
            })
          }))
        }))
      }(Uv, ZZ)
    }
    let sq = !1,
      Gq = null,
      pq = !1,
      yq = !1;

    function rq() {
      var ZZ;
      sq || (sq = !0, ef = (ZZ, fZ) => (0, zf.C)(hf.f.get().getCurrentLanguageCode(), ZZ, fZ), JK("play", gf), (0, KZ.o)(new Jq), yZ.gameBridge.attach(jZ.d), vq().catch((() => {})), (0, Zf.u)((ZZ => {
        Jf(ZZ.setTextHost)
      })), ZZ = Iq, aC.add(ZZ), function(ZZ) {
        for (const fZ of sI) ZZ(fZ);
        GI.add(ZZ)
      }((ZZ => {
        gq(Nq[ZZ])
      })))
    }
    const Nq = {
      booted: GZ.n.INITIALISE_NOA,
      texturesIn: GZ.n.REGISTRATION,
      modelsIn: GZ.n.SETUP_LIFEFORMS
    };

    function gq(ZZ) {
      rZ.l.jI("matchmakeAndPlayStepCompleted", {
        step: ZZ,
        totalSubSteps: 1
      })
    }

    function Iq(ZZ) {
      if (!pq) return;
      const {
        gameNameWithVariation: fZ,
        lobbyName: QZ
      } = (0, KZ.e)();
      if (ZZ.code === aZ.d.serverUpdating.code && !(0, KZ.i)()) return (new Jq).leaveLive(), void Kq(fZ, QZ);
      RZ.c.leftGame(fZ, ZZ.code), rZ.l.jI("unwantedLeftGame", {
        reason: Cq(ZZ),
        requiresRefresh: ZZ.requiresRefresh,
        canReconnect: null !== ZZ.reconnect,
        automaticallyReconnect: ZZ.reconnecting,
        canPlayAgain: ZZ.canPlayAgain,
        gameNameWithVariation: fZ,
        lobbyName: QZ,
        leaveCode: ZZ.code
      }), (new Jq).leaveLive()
    }

    function Cq(ZZ) {
      return null !== ZZ.reasonKey ? {
        translationKey: ZZ.reasonKey
      } : "gameOrPluginKick" === ZZ.name ? (0, Pf.b)(ZZ.reason) : `You have disconnected from the server.\n${ZZ.reason}`
    }

    function Kq(ZZ, fZ) {
      var aZ;
      aZ = (0, gZ.G)(ZZ, fZ), Promise.resolve().then((() => QZ(1970))).then((ZZ => {
        let {
          navigatePreserveSearch: fZ
        } = ZZ;
        fZ(aZ)
      })).catch((ZZ => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ZZ), (0, Cf.c)(aZ)
      }))
    }

    function vq() {
      return Gq ??= Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(332), QZ.e(123), QZ.e(303), QZ.e(125), QZ.e(64)]).then((() => QZ(44851))).then((ZZ => {
        try {
          ZZ.attachPlayGameSources()
        } catch (fZ) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", fZ),
            function(ZZ) {
              Lg.then((fZ => {
                null === fZ || fZ.isStopped || rK ? console.warn(`${ON} the play sources threw as they attached, after the client stopped`, ZZ) : eu({
                  site: mN,
                  error: ZZ,
                  header: null
                }, cg)
              }))
            }(fZ), fZ
        }
      }), (ZZ => {
        throw Gq = null, new Zf.b(ZZ)
      })), Gq
    }

    function uq() {
      const ZZ = (0, ff.f)().catch((ZZ => {
        throw new Zf.b(ZZ)
      }));
      return Promise.all([vq(), ZZ]).then((() => {}))
    }
    async function qq(ZZ, fZ) {
      rq(), fq = !0, pq = !0;
      let QZ = {
          place: ZZ.place,
          matchedAt: ZZ.matchedAt
        },
        pZ = ZZ.place.gameNameWithVariation;
      const yZ = (0, CZ.f)();
      let rZ = null;
      const NZ = await SK({
        matchmake: async () => {
          let fZ = QZ;
          if (QZ = null, null === fZ) {
            const QZ = await ZZ.rematch();
            if (QZ.isError()) throw rZ = QZ.asError().forward(), new Error(QZ.asError().message);
            fZ = {
              place: QZ.getValue(),
              matchedAt: performance.now()
            }
          }
          pZ = fZ.place.gameNameWithVariation, await (0, qZ.d)();
          return {
            target: await (0, sf.g)(ZZ.userContext, fZ.place, kv(), yZ),
            matchedAt: fZ.matchedAt,
            freshMs: sf.e
          }
        },
        pageReady: uq,
        onFailure: (ZZ, fZ) => {
          null === rZ && function(ZZ, fZ) {
            YC.done(), (0, ys.reportPageJoinFailure)(ZZ, cg, fZ)
          }(ZZ, {
            sinceJoinStartMs: fZ,
            game: pZ
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ZZ.userContext.invalidateTrafficCode(),
        signal: fZ
      });
      switch (NZ.kind) {
        case "joined":
          if (yZ) {
            setTimeout((() => {
              VZ.ready()
            }), 0);
            const {
              game: ZZ
            } = NZ;
            (0, CZ.s)((() => {
              ZZ.endJoinAd() && ((0, uZ.G)(), VZ.adEnded())
            }))
          }
          return yq || (yq = !0, FZ.j.setItem(YZ.fc, FZ.j.getItem(YZ.fc) + 1), (0, OZ.is99NightsCrazyGamesBundle)() && FZ.j.setItem(YZ.cc, FZ.j.getItem(YZ.cc) + 1)), pq ? (gq(GZ.n.CONNECT_TO_GAME_SERVER), gq(GZ.n.SHADER_PACK), function() {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = fI) || void 0 === fZ ? void 0 : fZ.runsInJoinedGame()) && void 0 !== ZZ && ZZ
          }() && (0, DZ.reportShaderPackSession)(ZZ.userContext, pZ).catch((ZZ => {
            console.error("Failed to report the shader pack session", ZZ)
          })), function() {
            const ZZ = function() {
              var ZZ, fZ;
              return null !== (ZZ = null === (fZ = fI) || void 0 === fZ ? void 0 : fZ.couldntRunInJoinedGame()) && void 0 !== ZZ ? ZZ : null
            }();
            null !== ZZ && (0, DZ.reportShaderPackCouldntRun)(ZZ)
          }(), sZ.d.value(void 0)) : nq("The server ended the game as it joined");
        case "failed":
          if (!NZ.reloading) {
            if (null !== rZ) return rZ;
            if ((NZ.error instanceof Qf.k || NZ.error instanceof Qf.c) && NZ.error.code === aZ.d.serverUpdating.code) {
              if (fZ.aborted) return nq("Left the game while it loaded");
              const {
                gameNameWithVariation: ZZ,
                lobbyName: QZ
              } = (0, KZ.e)();
              return Kq(ZZ, QZ), nq("The server is updating")
            }
            return NZ.error instanceof If.e ? sZ.d.errorWithCode(NZ.error.messageKey, GZ.n.SHADER_PACK, {
              severity: "medium"
            }) : sZ.d.errorWithCode(function(ZZ) {
              if (ZZ instanceof Qf.r || ZZ instanceof xZ.e) return ZZ.message;
              if (zq(ZZ)) return (0, BZ.h)(ZZ.code, ZZ.serverText);
              return BZ.d
            }(NZ.error), GZ.n.CONNECT_TO_GAME_SERVER, {
              error: hq(NZ.error) ? NZ.error : void 0,
              severity: oq(NZ.error),
              gameServerUnreachable: (0, af.e)(NZ.error),
              joinFailure: (0, af.k)(NZ.error),
              rematch: (0, mZ.e)(NZ.error),
              gameRefused: (0, lZ.b)(NZ.error)
            })
          }
          return nq("Reloading into the new build");
        case "stopped":
          return nq("The game client stopped, and shows why");
        case "GZ":
          return nq("Left the game while it loaded")
      }
    }

    function zq(ZZ) {
      return ZZ instanceof Qf.k || ZZ instanceof Qf.c && "attach" !== ZZ.stage
    }

    function hq(ZZ) {
      return !(ZZ instanceof Qf.r) && !zq(ZZ) && void 0 === (0, af.e)(ZZ)
    }

    function oq(ZZ) {
      return zq(ZZ) ? ZZ instanceof Qf.c && (0, BZ.e)(ZZ.code).requiresRefresh ? "medium" : "low" : hq(ZZ) || ZZ instanceof Qf.r ? "medium" : "low"
    }

    function nq(ZZ) {
      return sZ.d.errorWithCode(ZZ, GZ.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        GZ: !0
      })
    }
    class Jq {
      leave(ZZ) {
        if ((0, wZ.c)()) {
          var fZ, QZ;
          if ((0, pZ.d)()) return;
          (0, vZ.b)(!0 === (null === (fZ = (0, wZ.r)()) || void 0 === fZ || null === (QZ = fZ.currentViewer) || void 0 === QZ ? void 0 : QZ.unsavedChanges), ZZ)
        } else this.leaveLive()
      }
      leaveLive() {
        var ZZ;
        fq && (null === (ZZ = kv()) || void 0 === ZZ || ZZ.endGamePack());
        if (!pq) return;
        pq = !1, (0, TZ.h)();
        try {
          var fZ;
          null === (fZ = (0, Zf.r)()) || void 0 === fZ || fZ.clearWasmCameraScreen()
        } catch (aZ) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", aZ)
        }
        const {
          gameNameWithVariation: QZ
        } = (0, KZ.e)();
        try {
          FK((0, NZ.e)())
        } finally {
          (0, KZ.s)({
            websocketUrl: null
          }), rZ.l.jI("leaveGame", {
            gameNameWithVariation: QZ
          }), (0, IZ.R)(), Wu(wZ.c)
        }
      }
      isReplay() {
        return (0, wZ.c)()
      }
    }
  },
  44726: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      d: () => aZ,
      f: () => yZ,
      i: () => pZ
    });
    const aZ = 12e4,
      sZ = 3e4,
      GZ = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ZZ => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ZZ), () => {
          document.removeEventListener("visibilitychange", ZZ)
        })
      };

    function pZ(ZZ) {
      return `it sent no start within ${Math.round(ZZ)} ms`
    }
    class yZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GZ;
        this.timeoutMs = ZZ, this.onTimeout = fZ, this.now = QZ, this.visibility = aZ, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = aZ.listen((() => {
          this.onVisibility()
        })), aZ.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ZZ = this.step;
        return null === ZZ ? 0 : Math.min(this.now() - ZZ.at, ZZ.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ZZ = this.timeoutMs - this.counted;
        if (ZZ <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const fZ = Math.min(ZZ, 5e3);
        this.step = {
          at: this.now(),
          ms: fZ
        }, this.arm(fZ, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ZZ, fZ) {
        this.timer = setTimeout((() => {
          this.timer = null, fZ()
        }), ZZ)
      }
    }
  },
  39603: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(913);

    function sZ(ZZ) {
      return [Math.max(aZ.h.maxChunkHorizAddDistance, ZZ[0]), Math.max(aZ.h.maxChunkVertAddDistance, ZZ[1])]
    }
  },
  44629: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = {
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
for (const ZZ in modules) Object.freeze(modules[ZZ]);