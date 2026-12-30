export const id = 91;
export const ids = [90, 91];
export const modules = {
  43463: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD,
      i: () => TD,
      k: () => yD,
      l: () => ID,
      o: () => sD,
      r: () => nD
    });
    var cD = aD(70),
      mD = aD(905);
    const kD = {
      frame: DD => {
        const ED = requestAnimationFrame((() => {
          DD()
        }));
        return () => {
          cancelAnimationFrame(ED)
        }
      },
      afterFrame: DD => {
        const ED = setTimeout(DD, 0);
        return () => {
          clearTimeout(ED)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class TD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD.f,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = DD, this.page = ED, this.onHiddenMount = aD, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (DD(), () => {}) : (ED ? this.waiting.unshift(DD) : this.waiting.push(DD), this.schedule(), () => {
          const ED = this.waiting.indexOf(DD);
          ED >= 0 && (this.waiting.splice(ED, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(DD) {
        this.finishing = !0, this.allMounted.length = 0;
        const ED = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? DD() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(ED))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? ED() : this.page.afterFrame(ED)
      }
      whenAllMounted(DD) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (DD(), () => {}) : (this.allMounted.push(DD), () => {
          const ED = this.allMounted.indexOf(DD);
          ED >= 0 && this.allMounted.splice(ED, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const ED = performance.now();
        for (; this.waiting.length > 0 && DD() && (this.mountNext(), !(performance.now() - ED >= 30)););
      }
      mountWhile(DD) {
        for (; this.waiting.length > 0 && DD();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((DD => {
          this.cancelIdle = null, this.mountForTask((() => DD.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const DD = this.waiting.shift(),
          ED = !this.shown,
          aD = performance.now();
        try {
          DD()
        } finally {
          ED && this.onHiddenMount(performance.now() - aD), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const DD of this.allMounted.splice(0)) DD()
        }
      }
      stop() {
        var DD, ED, aD;
        null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.cancelIdle = null, null === (ED = this.cancelFrame) || void 0 === ED || ED.call(this), this.cancelFrame = null, null === (aD = this.cancelAfterFrame) || void 0 === aD || aD.call(this), this.cancelAfterFrame = null
      }
    }
    let vD = null;

    function nD(DD) {
      return vD = DD, () => {
        vD === DD && (vD = null)
      }
    }

    function sD() {
      var DD;
      null === (DD = vD) || void 0 === DD || DD.hurry()
    }

    function ID(DD) {
      null !== vD ? vD.finish(DD) : DD()
    }
    const uD = (0, cD.createContext)(null);

    function yD(DD) {
      let {
        children: ED,
        first: aD = !1
      } = DD;
      const mD = (0, cD.useContext)(uD),
        [kD, TD] = (0, cD.useState)(null === mD);
      return (0, cD.useEffect)((() => {
        if (!kD && null !== mD) return mD.request((() => {
          TD(!0)
        }), aD)
      }), [aD, kD, mD]), kD ? (0, cD.createElement)(cD.Fragment, null, ED) : null
    }
  },
  8264: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID
    });
    var cD = aD(25),
      mD = aD(28),
      kD = aD(1645),
      TD = aD(2381);
    const vD = 3e4,
      nD = 1e3;

    function sD() {
      return "visible" === document.visibilityState && "inGame" === cD.d.get("gameState") && (0, kD.y)()
    }

    function ID(DD, ED) {
      (0, TD.o)() || function(DD, ED, aD) {
        let cD = 0;
        const mD = setInterval((() => {
          ED() && (cD += nD, cD >= DD && (clearInterval(mD), aD()))
        }), nD)
      }(vD, sD, (() => {
        ED().then((() => {
          DD(`saved for the player after ${vD/1e3} s of play`), (0, TD.A)(), mD.l.Ou("chat", {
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
  13752: (DD, ED, aD) => {
    function cD(DD, ED) {
      return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(ED * DD.length))]
    }

    function mD(DD) {
      return DD.toFixed(1)
    }
    aD.d(ED, {
      c: () => mD,
      f: () => cD
    })
  },
  42873: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      LOOK_DEBUG_HEADER: () => uD,
      endLookDebugTake: () => eD,
      saveLookCapture: () => bD,
      startLookDebug: () => VD
    });
    var cD = aD(8578),
      mD = aD(2381),
      kD = aD(2722);
    const TD = new Map(Object.entries(cD.C).map((DD => {
      let [ED, aD] = DD;
      return [aD, ED]
    })));

    function vD(DD) {
      return (0, kD.t)(DD).toFixed(1)
    }

    function nD(DD, ED) {
      return `camera set by ${TD.get(DD[ED+1])}: heading ${`${vD(DD[ED+2])} -> ${vD(DD[ED+4])}`} deg, pitch ${`${vD(DD[ED+3])} -> ${vD(DD[ED+5])}`} deg, at ${DD[ED].toFixed(1)} ms`
    }
    var sD = aD(42878),
      ID = aD(1268);
    const uD = 2;

    function yD(DD) {
      return Number.isFinite(DD) ? String(Math.round(10 * DD) / 10) : String(DD)
    }

    function SD(DD) {
      return Number.isFinite(DD) ? DD.toFixed(1) : String(DD)
    }
    class CD {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.jB = 0, this.pastLimit = 0, this.lockSkips = 0, this.fC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.jB > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.jB > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class FD {
      constructor() {
        var DD = this;
        this.topicOn = (0, mD.n)("look"), this.remote = (0, mD.o)(), this.tally = new CD, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ED) {
          let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (sD.m.step(ED, aD), !DD.topicOn) return;
          const cD = ED[aD],
            mD = ED[aD + 1],
            kD = ED[aD + 2],
            TD = ED[aD + 3],
            vD = ED[aD + 4],
            nD = ED[aD + 5],
            ID = ED[aD + 6],
            uD = ED[aD + 7],
            CD = ED[aD + 8],
            FD = ED[aD + 9],
            jD = DD.tally;
          switch (jD.frames++, jD.menuFrames += ED[aD + 10], jD.frozenFrames += ED[aD + 11], jD.locklessFrames += ED[aD + 12], jD.unpointedDrops += ED[aD + 13], jD.menuDrops += ED[aD + 14], jD.frozenDrops += ED[aD + 15], ID) {
            case sD.j.idle:
              return void jD.idle++;
            case sD.j.fC:
              return void jD.fC++;
            case sD.j.qB:
              return jD.lockSkips++, void(0 === kD && 0 === TD || DD.outlier(`lock skip dropped raw (${yD(kD)}, ${yD(TD)}) at ${SD(cD)} ms`))
          }
          jD.looked++, Number.isFinite(mD) && (jD.dtMin = Math.min(jD.dtMin, mD), jD.dtMax = Math.max(jD.dtMax, mD), jD.dtSum += mD, mD > 0 && (jD.peakRate = Math.max(jD.peakRate, Math.hypot(vD, nD) / mD))), jD.raw[0] += kD, jD.raw[1] += TD, 0 === kD && 0 === TD || jD.rawFrames++, jD.turned[0] += vD, jD.turned[1] += nD;
          const VD = Math.abs(kD) > FD || Math.abs(TD) > FD,
            eD = `raw (${yD(kD)}, ${yD(TD)}) over ${SD(mD)} ms, limit ${yD(FD)}, filter v (${uD.toFixed(3)}, ${CD.toFixed(3)}) px/ms, at ${SD(cD)} ms`;
          ID === sD.j.jB ? (jD.jB++, DD.outlier(`spike put right: ${eD} -> turned (${yD(vD)}, ${yD(nD)})`)) : VD ? (jD.pastLimit++, DD.outlier(`kept past limit: ${eD}`)) : mD > 50 && (jD.longFrames++, DD.remote || DD.outlier(`long frame: ${eD}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = DD => {
          this.pointerType = DD.pointerType, this.pointerMoved = "pointermove" === DD.type
        }, this.onMouseMove = DD => {
          var ED;
          const aD = null !== document.pointerLockElement;
          if (sD.m.mouseMove(DD, aD), !this.topicOn) return;
          const cD = this.tally,
            {
              movementX: mD,
              movementY: kD
            } = DD;
          cD.events++, cD.pointers.set(this.pointerType, (null !== (ED = cD.pointers.get(this.pointerType)) && void 0 !== ED ? ED : 0) + 1);
          const TD = Math.max(Math.abs(mD), Math.abs(kD));
          cD.eventMax = Math.max(cD.eventMax, TD), TD > 0 && ("touch" !== this.pointerType || this.pointerMoved) && cD.pointerMoves++, TD >= 200 && (cD.bigEvents++, this.eventOutlier(`big mousemove (${mD}, ${kD}) at ${SD(DD.timeStamp)} ms, lock ${aD?"held":"free"}`))
        }, this.onLockChange = () => {
          const DD = document.pointerLockElement;
          DD ? sD.m.lockGained() : sD.m.change(sD.c.lockLost), this.topicOn && (0, mD.k)("look", `pointer lock ${DD?`gained (${DD.tagName.toLowerCase()})`:"lost"} at ${SD(performance.now())} ms`)
        }, this.onLockError = () => {
          sD.m.change(sD.c.lockError), this.topicOn && (0, mD.k)("look", `pointer lock request failed at ${SD(performance.now())} ms`)
        }, this.onVisibility = () => {
          sD.m.change("hidden" === document.visibilityState ? sD.c.hidden : sD.c.visible), this.topicOn && (0, mD.k)("look", `page ${document.visibilityState} at ${SD(performance.now())} ms`)
        }, this.onFocus = () => {
          sD.m.change(sD.c.focus)
        }, this.onBlur = () => {
          sD.m.change(sD.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const DD = this.tally;
          if (this.tally = new CD, !DD.moved()) return;
          if (this.remote && !DD.hasEvent()) {
            const ED = performance.now();
            if (!DD.unlooked() || ED - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ED
          }
          const ED = DD.looked > 0 ? DD.dtSum / DD.looked : NaN,
            aD = [`${DD.frames} frames (${DD.looked} looked, ${DD.idle} idle${"wasm"===sD.m.client?`, ${DD.fC} carried`:""})`, `dt avg ${SD(ED)} min ${SD(DD.dtMin)} max ${SD(DD.dtMax)}, ${DD.longFrames} long`, `${DD.events} mousemoves (max ${yD(DD.eventMax)} px, ${DD.bigEvents} big)`, `raw (${yD(DD.raw[0])}, ${yD(DD.raw[1])}) turned (${yD(DD.turned[0])}, ${yD(DD.turned[1])})`, `peak ${DD.peakRate.toFixed(2)} px/ms`, `put right ${DD.jB}, past limit ${DD.pastLimit}, lock skips ${DD.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          DD.dropped > 0 && aD.push(`${DD.dropped} doubled spike copies dropped`), DD.cameraSets > 0 && aD.push(`${DD.cameraSets} camera sets`), DD.cameraSetsLost > 0 && aD.push(`${DD.cameraSetsLost} camera set records lost`), DD.lost > 0 && aD.push(`${DD.lost} records lost`), DD.suppressed > 0 && aD.push(`${DD.suppressed} outlier lines not shown`), (0, mD.k)("look", `1s: ${aD.join("; ")}`);
          const cD = [];
          DD.events > 0 && cD.push(`moves by pointer: ${Array.from(DD.pointers,(DD=>{let[ED,aD]=DD;return`${ED} ${aD}`})).join(", ")}`), "wasm" === sD.m.client && cD.push(`menu ${DD.menuFrames}, frozen ${DD.frozenFrames}, lockless ${DD.locklessFrames} frames`, `moves dropped: unpointed ${DD.unpointedDrops}, menu ${DD.menuDrops}, frozen ${DD.frozenDrops}`), cD.length > 0 && (!this.remote || DD.inputWorthLogging()) && (0, mD.k)("look", `1s input: ${cD.join("; ")}`)
        }
      }
      start(DD, ED) {
        if (sD.m.start(DD, null !== document.pointerLockElement), this.takes = ED, this.topicOn) {
          const {
            screen: ED
          } = window;
          (0, mD.k)("look", `start: ${DD} client, dpr ${window.devicePixelRatio}, screen ${ED.width}x${ED.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, ID.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const DD of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(DD, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, mD.g)("look", (() => sD.m.dumpText()))
        }
      }
      outlier(DD) {
        const ED = this.tally;
        ED.outliers >= 20 ? ED.suppressed++ : (ED.outliers++, (0, mD.k)("look", DD))
      }
      eventOutlier(DD) {
        const ED = this.tally;
        ED.eventLines >= 10 ? ED.suppressed++ : (ED.eventLines++, (0, mD.k)("look", DD))
      }
      takeRecords() {
        if (null === this.takes) return;
        const DD = this.takes.look();
        if (DD.length >= uD) {
          this.counted(sD.c.stepsLost, DD[0]), this.counted(sD.c.droppedCopies, DD[1]);
          for (let ED = uD; ED + sD.e <= DD.length; ED += sD.e) this.record(DD, ED)
        }
        const ED = this.takes.cameraSets();
        if (ED.length >= cD.q) {
          this.counted(sD.c.cameraSetsLost, ED[0]);
          for (let DD = cD.q; DD + cD.t <= ED.length; DD += cD.t) sD.m.cameraSet(ED, DD), this.topicOn && (this.tally.cameraSets++, this.outlier(nD(ED, DD)))
        }
      }
      counted(DD, ED) {
        if (0 === ED) return;
        if (sD.m.change(DD, ED), !this.topicOn) return;
        const aD = this.tally;
        DD === sD.c.droppedCopies ? aD.dropped += ED : DD === sD.c.stepsLost ? aD.lost += ED : aD.cameraSetsLost += ED
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let jD = null;

    function VD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jD ??= new FD, jD.start(DD, ED), jD.record
    }

    function eD() {
      var DD;
      null === (DD = jD) || void 0 === DD || DD.endTake()
    }
    async function bD(DD) {
      var ED;
      null === (ED = jD) || void 0 === ED || ED.takeRecords();
      const {
        clientHintsRead: cD,
        debugDeviceLines: mD
      } = await aD.e(38).then((() => aD(14281)));
      await cD, sD.m.save({
        ...DD,
        device: mD()
      })
    }
  },
  39893: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = new Set(["chunkBorders"])
  },
  43216: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      g: () => cD
    });
    const cD = 3,
      mD = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40160: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => sD
    });
    var cD = aD(2134),
      mD = aD(3814);

    function kD(DD) {
      var ED;
      return {
        ...mD.d.store,
        yaw: mD.d.store.yaw + (null !== (ED = cD.d[DD].previewYaw) && void 0 !== ED ? ED : 0)
      }
    }

    function TD(DD, ED) {
      DD instanceof Promise ? DD.then(ED).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : ED(DD)
    }
    class vD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, TD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var ED;
        this.view = DD, null === (ED = this.opened) || void 0 === ED || ED.show(DD)
      }
      resize(DD, ED) {
        var aD;
        this.size = {
          width: DD,
          height: ED
        }, null === (aD = this.opened) || void 0 === aD || aD.resize(DD, ED)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class nD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), TD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [ED, aD] of this.cosmetics) DD.setCosmetic(ED, aD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.sceneShown && DD.showScene(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, ED) {
        var aD;
        this.cosmetics.set(DD, ED), null === (aD = this.opened) || void 0 === aD || aD.setCosmetic(DD, ED)
      }
      setNametag(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setNametag(DD)
      }
      playEmote(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.playEmote(DD)
      }
      setArmour(DD) {
        var ED;
        this.armour = DD, null === (ED = this.opened) || void 0 === ED || ED.setArmour(DD)
      }
      showScene(DD) {
        var ED;
        this.sceneShown = DD, null === (ED = this.opened) || void 0 === ED || ED.showScene(DD)
      }
      setParked(DD) {
        var ED;
        this.parked = DD, null === (ED = this.opened) || void 0 === ED || ED.setParked(DD)
      }
      setStill(DD) {
        var ED;
        this.still = DD, null === (ED = this.opened) || void 0 === ED || ED.setStill(DD)
      }
      setOrbit(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setZoom(DD)
      }
      async untilDrawn(DD) {
        var ED;
        await this.ready, await (null === (ED = this.opened) || void 0 === ED ? void 0 : ED.untilDrawn(DD))
      }
      async untilShown() {
        var DD, ED;
        await this.ready, await (null === (DD = this.opened) || void 0 === DD || null === (ED = DD.untilShown) || void 0 === ED ? void 0 : ED.call(DD))
      }
      lastShown() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.lastShown()) && void 0 !== DD ? DD : null
      }
      drawWaitState() {
        var DD, ED, aD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (ED = (aD = this.opened).drawWaitState) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, ED, aD;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED || null === (aD = ED.cantDraw) || void 0 === aD ? void 0 : aD.call(ED)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        this.size = aD, null === (DD = this.opened) || void 0 === DD || DD.resize(...aD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const sD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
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
      openMob(DD) {
        return new vD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new vD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new vD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      openCharacter(DD, ED) {
        return new nD(this.current().openCharacter(DD, ED))
      }
    }
  },
  44931: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      reportLowDroppedToClassic: () => SD,
      reportShaderPackCouldntRun: () => uD,
      reportShaderPackFailedInGame: () => yD,
      reportShaderPackSession: () => CD
    });
    var cD = aD(412),
      mD = aD(875),
      kD = aD(2053),
      TD = aD(2536),
      vD = aD(2062),
      nD = aD(42972),
      sD = aD(1254),
      ID = aD(42967);

    function uD(DD) {
      (0, TD.reportClientError)("matchmake_failed", DD, cD.p[cD.p.SHADER_PACK])
    }

    function yD() {
      uD("shaderPack:failedToCompile"), ID.shaderPackPage.loadActivePreset().then((async DD => {
        if (null !== DD && void 0 !== DD && DD.presetCopy) {
          const {
            turnOffFailedPreset: ED
          } = await aD.e(203).then((() => aD(11115)));
          await ED(DD.presetCopy)
        } else if (null !== DD && void 0 !== DD && DD.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: DD
          } = await Promise.resolve().then((() => aD(6503)));
          DD()
        }
      })).catch((DD => {
        console.error("Failed to turn off the shader pack preset", DD)
      }))
    }

    function SD() {
      uD("shaderPack:lowDroppedToClassic"), ID.shaderPackPage.loadActivePreset().then((async DD => {
        if (null !== DD && void 0 !== DD && DD.presetCopy) {
          const {
            turnOffFailedPreset: ED
          } = await aD.e(203).then((() => aD(11115)));
          await ED(DD.presetCopy)
        } else if (null !== DD && void 0 !== DD && DD.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: DD
          } = await Promise.resolve().then((() => aD(6503)));
          DD()
        }
      })).catch((DD => {
        console.error("Failed to turn off the Low WebGL2 dropped", DD)
      }))
    }
    async function CD(DD, ED) {
      var aD;
      const cD = null === (aD = await ID.shaderPackPage.preload()) || void 0 === aD ? void 0 : aD.listing,
        TD = (0, nD.e)();
      cD && null !== TD && await vD.b.reportShaderPackSession(DD, {
        packId: cD.packId,
        sourceHash: cD.sourceHash,
        game: (0, kD.d)(ED, mD.L, "other"),
        playSessionId: TD,
        visitSessionId: (0, sD.j)()
      })
    }
  },
  43025: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      f: () => kD
    });
    let cD = [];

    function mD(DD) {
      cD.push(DD)
    }

    function kD() {
      for (let ED = 0; ED < cD.length; ED++) try {
        cD[ED]()
      } catch (DD) {
        console.error("Error in a game reset callback:", DD)
      }
      cD = []
    }
  },
  13884: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      e: () => TD,
      h: () => vD,
      l: () => kD
    });
    let cD = Promise.resolve(),
      mD = !1;

    function kD(DD) {
      cD = DD, mD = !1;
      const ED = () => {
        cD === DD && (mD = !1)
      };
      DD.then(ED, ED)
    }

    function TD() {
      return cD
    }

    function vD() {
      mD = !0
    }

    function nD() {
      return mD
    }
  },
  42983: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      e: () => TD,
      h: () => nD,
      l: () => sD
    });
    let cD = 0;
    const mD = new Set;

    function kD() {
      for (const DD of [...mD]) DD()
    }

    function TD(DD) {
      let ED = !0;
      cD++, 1 === cD && kD();
      const aD = () => {
        ED && (ED = !1, null === DD || void 0 === DD || DD.removeEventListener("abort", aD), cD--, 0 === cD && kD())
      };
      return null !== DD && void 0 !== DD && DD.aborted ? aD() : null === DD || void 0 === DD || DD.addEventListener("abort", aD, {
        once: !0
      }), aD
    }

    function vD(DD, ED) {
      const aD = TD(ED);
      return DD.then(aD, aD), DD
    }

    function nD() {
      return cD > 0
    }

    function sD(DD) {
      return mD.add(DD), () => {
        mD.delete(DD)
      }
    }
  },
  42976: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => kD
    });
    var cD = aD(42983);
    let mD = 0;

    function kD(DD) {
      mD++;
      const ED = (0, cD.e)(),
        aD = () => {
          ED(), mD--
        };
      return DD.then(aD, aD), DD
    }

    function TD() {
      return mD > 0
    }
  },
  42963: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => kD
    });
    const cD = 2;

    function mD(DD) {
      var ED;
      return !0 !== (null === DD || void 0 === DD ? void 0 : DD.saveData) && !/2g$/.test(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.effectiveType) && void 0 !== ED ? ED : "")
    }

    function kD() {
      return mD(navigator.connection)
    }

    function TD(DD) {
      return function(DD, ED, aD) {
        return void 0 !== DD && mD(DD) && "cellular" !== DD.type && (aD || void 0 !== ED && ED > 0 && ED <= cD)
      }(navigator.connection, navigator.hardwareConcurrency, DD)
    }
  },
  11270: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => mD
    });
    let cD = null;

    function mD(DD) {
      cD = DD
    }

    function kD(DD) {
      return null !== cD && cD(DD)
    }
  },
  44940: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      g: () => ID
    });
    var cD = aD(879),
      mD = aD(2438),
      kD = aD(1546),
      TD = aD(13855);
    const vD = [250, 500, 1e3, 2e3, 1250],
      nD = 406;

    function sD(DD) {
      if ("object" !== typeof DD || null === DD) return !1;
      const {
        code: ED,
        message: aD
      } = DD, mD = cD.b.duplicateLobbyNameError;
      return (ED === mD.code || ED === nD) && (aD === mD.text || aD === mD.text + cD.i)
    }
    async function ID(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mD.e;
      for (let mD = 0;; mD++) {
        let TD;
        (0, kD.C)(ED);
        try {
          return await DD()
        } catch (cD) {
          if (TD = vD[mD], void 0 === TD || !sD(cD)) throw cD
        }
        await aD(TD, ED)
      }
    }
    const uD = new Set([cD.b.duplicateLobbyNameError.code, cD.b.lobbyCantBeCreated.code, cD.b.roomDisposedEarlyError.code, cD.b.roomDisposedLateError.code, cD.b.serverRoomLimitReached.code]);

    function yD(DD) {
      if (sD(DD)) return !0;
      const ED = (0, TD.i)(DD);
      return "number" === typeof ED && uD.has(ED)
    }
  },
  45022: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(925),
      mD = aD(104);
    const kD = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function TD() {
      return "undefined" !== typeof window && (DD = (0, mD.isMobile)(), ED = (0, cD.b)(), DD && null !== ED && kD.has(ED));
      var DD, ED
    }
  },
  13847: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => nD
    });
    var cD = aD(148);

    function mD(DD) {
      if (!DD.startsWith("{")) return DD;
      let ED;
      try {
        ED = JSON.parse(DD)
      } catch {
        return DD
      }
      return function(DD) {
        if (null === (0, cD.sd)(DD)) return !1;
        const {
          params: ED
        } = DD;
        return void 0 === ED || "object" === typeof ED && null !== ED && Object.values(ED).every((DD => "string" === typeof DD))
      }(ED) ? ED : DD
    }
    var kD = aD(1522),
      TD = aD(1559);

    function vD(DD) {
      return (0, kD.z)(TD.g.get().getCurrentLanguageCode(), DD.translationKey, DD.params)
    }

    function nD(DD) {
      const ED = mD(DD);
      return "string" === typeof ED ? ED : vD(ED)
    }

    function sD(DD) {
      const ED = mD(DD);
      return "string" === typeof ED ? ED : vD({
        translationKey: "moderation:kicked",
        params: {
          reason: vD(ED)
        }
      })
    }
  },
  43035: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      g: () => nD,
      j: () => ID,
      n: () => sD
    });
    var cD = aD(442),
      mD = aD(806),
      kD = aD(44);

    function TD() {
      kD.h.setItem(cD.$b, kD.h.getItem(cD.$b) + 1), (0, mD.is99NightsCrazyGamesBundle)() && kD.h.setItem(cD.Yb, kD.h.getItem(cD.Yb) + 1)
    }
    const vD = "numReplayPages";

    function nD() {
      kD.h.setItem(vD, kD.h.getItem(vD) + 1)
    }

    function sD() {
      kD.h.setItem(vD, kD.h.getItem(vD) - 1)
    }

    function ID() {
      return kD.h.getItem(cD.$b) - kD.h.getItem(vD)
    }
  },
  42970: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => tD,
      g: () => KD
    });
    var cD = aD(144),
      mD = aD(140),
      kD = aD(1004),
      TD = aD(3972),
      vD = aD(436),
      nD = aD(2513),
      sD = aD(148),
      ID = aD(453),
      uD = aD(2606),
      yD = aD(1669),
      SD = aD(7680),
      CD = aD(104),
      FD = aD(806),
      jD = aD(2478),
      VD = aD(759),
      eD = aD(42972),
      bD = aD(44),
      WD = aD(1254),
      wD = aD(2250),
      MD = aD(1011),
      AD = aD(42564),
      PD = aD(1815),
      ND = aD(7280),
      GD = aD(2333);

    function tD() {
      var DD, ED;
      return [...null !== (DD = navigator.languages) && void 0 !== DD ? DD : [null !== (ED = navigator.language) && void 0 !== ED ? ED : "none"], "en-gb"]
    }

    function KD(DD, ED, aD, KD, HD) {
      const QD = (0, cD.k)(ED) ? (0, cD.r)(ED) : null,
        rD = DD.isLoggedIn() && void 0 !== (0, mD.b)(kD.k, FD.siteUsed) ? (0, MD.g)() : null,
        {
          review: qD
        } = (0, PD.e)(),
        BD = {
          cookies: (0, jD.getAllCookiesForGameNameWithVariation)(ED),
          isMobile: (0, CD.isMobile)(),
          isUsingCustomGameTexturePack: null !== QD && HD(QD),
          generalCookies: {
            joinDiscord: !!bD.h.getItem("DiscordPressed"),
            newGo: SD.e,
            ...(0, wD.g)(DD.getMetricsCookies()),
            trafficCode: KD,
            compliance: CD.compliance,
            [TD.b]: String(!(0, ND.b)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, CD.getBrowserName)(),
            version: (0, CD.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, CD.getPlatformType)(),
            deviceType: (0, VD.d)()
          },
          isLoggedIn: DD.isLoggedIn(),
          lobbyName: aD,
          languages: tD(),
          version: vD.d,
          siteUsed: FD.siteUsed,
          subsiteUsed: FD.subsiteUsed,
          playSessionId: (0, eD.j)(ED),
          visitSessionId: (0, WD.j)(),
          clientReason: uD.o.reason,
          budgetBasis: (0, AD.h)(),
          utcOffsetMinutes: (0, nD.i)(),
          inputClass: (0, GD.c)(),
          ...null !== yD.m && {
            diagClaim: yD.m.claimId
          },
          ...null !== rD && {
            webGpuLoss: rD
          },
          ...null !== qD && {
            review: qD
          }
        };
      return null !== QD && (0, sD.xc)(QD) ? (BD.lobbyName = (0, cD.g)(QD, (0, cD.q)(ED), aD), {
        roomName: `classic_${ID.g}`,
        joinOptions: BD
      }) : {
        roomName: ED,
        joinOptions: BD
      }
    }
  },
  13744: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => mD
    });
    let cD = null;

    function mD() {
      cD = performance.now()
    }

    function kD() {
      return cD
    }
  },
  39973: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      g: () => kD,
      i: () => TD
    });
    var cD = aD(39841);
    let mD = null;

    function kD(DD) {
      mD = null === DD ? null : {
        ...DD
      }
    }

    function TD(DD) {
      return null === mD ? DD : {
        horizontal: Math.min(DD.horizontal, mD.horizontal),
        vertical: Math.min(DD.vertical, mD.vertical)
      }
    }

    function vD(DD) {
      const [ED, aD] = (0, cD.d)(DD);
      return null === mD ? [ED, aD] : [Math.max(DD[0], Math.min(ED, mD.horizontal)), Math.max(DD[1], Math.min(aD, mD.vertical))]
    }
  },
  8559: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => GD,
      E: () => tD,
      F: () => KD,
      G: () => eD,
      H: () => TD,
      I: () => vD,
      K: () => ND,
      c: () => PD,
      e: () => WD,
      h: () => QD,
      l: () => HD,
      n: () => VD,
      q: () => MD,
      s: () => bD,
      w: () => wD
    });
    var cD = aD(8568);
    const mD = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let kD = mD;

    function TD(DD) {
      kD = null !== DD && void 0 !== DD ? DD : mD
    }

    function vD() {
      return kD
    }
    const nD = new Set,
      sD = new Set;
    let ID = -1;
    const uD = new Set,
      yD = new Set;
    let SD = 0,
      CD = 0;
    const FD = new Set,
      jD = new Set;

    function VD(DD) {
      return nD.add(DD), () => {
        nD.delete(DD)
      }
    }

    function eD(DD, ED) {
      for (const cD of nD) try {
        cD(DD)
      } catch (aD) {
        ED(aD)
      }
    }

    function bD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }

    function WD(DD, ED) {
      const aD = ID < 0 ? 0 : DD - ID;
      ID = DD;
      for (const mD of sD) try {
        mD(aD)
      } catch (cD) {
        ED(cD)
      }
    }

    function wD(DD) {
      return uD.add(DD), () => {
        uD.delete(DD)
      }
    }

    function MD(DD) {
      return yD.add(DD), () => {
        yD.delete(DD)
      }
    }
    let AD = 0;

    function PD(DD) {
      AD += DD
    }

    function ND() {
      const DD = AD;
      return AD = 0, DD
    }

    function GD(DD) {
      return FD.add(DD), () => {
        FD.delete(DD)
      }
    }

    function tD(DD) {
      return jD.add(DD), () => {
        jD.delete(DD)
      }
    }

    function KD() {
      SD = 0, CD = 0, ID = -1
    }

    function HD(DD, ED) {
      if ("paced" === DD) return CD += ED, null;
      if ("drawn" !== DD && "skipped" !== DD) return null;
      const aD = ED + CD;
      return CD = 0, aD
    }

    function QD(DD, ED, aD, mD) {
      const kD = (0, cD.g)(ED),
        TD = DD > 0 ? performance.now() : 0;
      for (let cD = 0; cD < DD; cD++)
        for (const DD of FD) try {
          DD()
        } catch (vD) {
          mD(vD)
        }
      if (DD > 0 && PD(performance.now() - TD), null !== aD) {
        for (const DD of uD) try {
          DD(aD)
        } catch (vD) {
          mD(vD)
        }
        SD += aD
      }
      if ("drawn" === ED) {
        const DD = SD;
        SD = 0;
        for (const ED of yD) try {
          ED(DD)
        } catch (vD) {
          mD(vD)
        }
      }
      for (const cD of jD) try {
        cD(DD, kD)
      } catch (vD) {
        mD(vD)
      }
    }
  },
  43240: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      g: () => kD
    });
    var cD = aD(42519);
    let mD = null;

    function kD(DD) {
      mD = DD
    }

    function TD() {
      const DD = mD;
      if (void 0 === (null === DD || void 0 === DD ? void 0 : DD.uL)) return null;
      if ((0, cD.h)(DD)) return !1;
      try {
        return DD.uL()
      } catch (ED) {
        return (0, cD.l)(DD, ED), !1
      }
    }
  },
  8590: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      f: () => kD,
      i: () => TD,
      j: () => cD,
      k: () => vD
    });
    const cD = {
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
      mD = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      kD = {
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
      TD = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      vD = [16]
  },
  44841: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD,
      e: () => mD
    });
    let cD = null;

    function mD(DD) {
      cD = DD
    }

    function kD(DD) {
      cD === DD && (cD = null)
    }

    function TD() {
      var DD;
      null === (DD = cD) || void 0 === DD || DD()
    }
  },
  44643: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(4936),
      mD = aD(4945);

    function kD() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function TD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD;
      (0, mD.u)(cD.g.PointerLock, cD.i.Releasing, 0, 0, 0), DD()
    }
  },
  43105: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => SD,
      f: () => yD,
      j: () => FD,
      k: () => WD,
      o: () => uD
    });
    var cD = aD(25),
      mD = aD(4936),
      kD = aD(4945),
      TD = aD(4949),
      vD = aD(5132),
      nD = aD(28);
    let sD = !1;
    const ID = [0, 0];

    function uD(DD, ED) {
      if (sD = 0 !== DD || 0 !== ED, (0, TD.c)() && sD) return !1;
      const aD = (0, kD.u)(mD.g.Joystick, 0, DD, ED, 0);
      return aD && (ID[0] = DD, ID[1] = ED), aD
    }

    function yD() {
      return sD
    }
    const SD = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function CD(DD) {
      return DD.classList.contains("TouchKeyHit") && jD() ? null : DD.firstElementChild
    }

    function FD(DD) {
      return DD.classList.contains("TouchKeyHit") && !DD.classList.contains("CanvasZone") ? {
        whole: !jD(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: VD(CD(DD))
      }
    }

    function jD() {
      return document.documentElement.classList.contains(vD.o)
    }

    function VD(DD) {
      return !(DD instanceof HTMLElement) || DD.offsetWidth <= 0 || DD.offsetHeight <= 0 ? null : {
        width: DD.offsetWidth,
        height: DD.offsetHeight
      }
    }

    function eD(DD, ED) {
      const aD = DD => Math.min(65535, Math.round(4 * DD));
      return (aD(DD) | aD(ED) << 16) >>> 0
    }

    function bD(DD) {
      return {
        x: DD.left + DD.width / 2,
        y: DD.top + DD.height / 2,
        radius: Math.min(DD.width, DD.height) / 2
      }
    }
    const WD = new class {
      constructor(DD) {
        this.write = DD, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ED ? this.elements.set(DD, {
          element: ED,
          hidden: aD
        }) : this.elements.delete(DD), this.measureOne(DD)
      }
      measure() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = DD.left, this.canvasTop = DD.top;
        for (const ED of this.elements.keys()) this.measureOne(ED)
      }
      hitZone(DD, ED) {
        let aD = null,
          cD = 1;
        for (const mD of this.elements.keys()) {
          const kD = this.shown(mD);
          if (!kD) continue;
          const {
            rect: TD,
            element: vD
          } = kD, nD = bD(TD), sD = Math.max(0, TD.width / 2 - nD.radius), ID = Math.max(0, TD.height / 2 - nD.radius), uD = Math.max(0, Math.abs(DD - nD.x) - sD), yD = Math.max(0, Math.abs(ED - nD.y) - ID), SD = vD.firstElementChild;
          let FD = Math.hypot(uD, yD) / nD.radius;
          const jD = VD(CD(vD));
          jD && (FD = Math.min(FD, Math.max(2 * Math.abs(DD - nD.x) / jD.width, 2 * Math.abs(ED - nD.y) / jD.height))), FD < cD && (aD = {
            code: mD,
            element: vD,
            key: SD,
            ...nD
          }, cD = FD)
        }
        return aD
      }
      measureOne(DD) {
        const ED = this.shown(DD);
        if (!ED) return void this.write(mD.g.TouchZone, DD, 0, 0, 0);
        const {
          rect: aD,
          element: cD
        } = ED, kD = bD(aD);
        this.write(mD.g.TouchZone, DD, kD.x - this.canvasLeft, kD.y - this.canvasTop, eD(aD.width, aD.height));
        const TD = VD(CD(cD));
        this.write(mD.g.TouchZone, 256 | DD, 0, 0, TD ? eD(TD.width, TD.height) : 0)
      }
      shown(DD) {
        const ED = this.elements.get(DD),
          aD = cD.d.get("worldPanelHud");
        if (!ED || ED.hidden || "none" === aD) return null;
        const mD = ED.element.getBoundingClientRect();
        return mD.width <= 0 || mD.height <= 0 ? null : {
          rect: mD,
          element: ED.element
        }
      }
    }(kD.u);
    (0, nD.m)(vD.f, (() => {
      WD.measure()
    }))
  },
  8351: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      h: () => TD,
      l: () => sD
    });
    var cD = aD(4936),
      mD = aD(4945);
    const kD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function TD(DD) {
      return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !kD.has(DD.type))
    }

    function vD(DD) {
      let ED = null;
      const aD = aD => {
          const mD = TD(aD);
          mD !== ED && (ED = mD, DD(cD.g.UiCapture, cD.x.Keyboard, 0, 0, mD ? cD.x.Keyboard : 0))
        },
        mD = DD => {
          aD(DD.target)
        },
        kD = DD => {
          aD(DD.relatedTarget)
        },
        vD = () => {
          aD(document.activeElement)
        },
        nD = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", mD, nD), document.addEventListener("focusout", kD, nD), document.addEventListener("keydown", vD, nD), aD(document.activeElement), () => {
        document.removeEventListener("focusin", mD, nD), document.removeEventListener("focusout", kD, nD), document.removeEventListener("keydown", vD, nD)
      }
    }
    const nD = new Map;

    function sD(DD, ED) {
      var aD;
      let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      nD.set(cD, (null !== (aD = nD.get(cD)) && void 0 !== aD ? aD : 0) & ~DD | ED & DD);
      let kD = 0;
      for (const mD of nD.values()) kD |= mD;
      return (0, mD.A)(DD, kD & DD)
    }
  },
  44948: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => VD,
      f: () => eD
    });
    var cD = aD(44950),
      mD = aD(2429),
      kD = aD(879),
      TD = aD(2388),
      vD = aD(2599),
      nD = aD(1530),
      sD = aD(806),
      ID = aD(1456);
    async function uD(DD, ED) {
      const {
        "3PSIDMCPP": aD
      } = await (0, ID.postJsonWithMetricsCookiesAndJsonResponse)(`${nD.clientSideServerUrls.indexUrl}/index/app-attestation`, ED, {
        retries: 0
      }, DD.getMetricsCookies());
      DD.setAppAttestedAuthJwt(aD)
    }
    async function yD(DD) {
      if ("mobileAndroid" === sD.siteUsed && await async function(DD) {
          try {
            return await uD(DD, {
              trafficCode: await DD.getTrafficCode()
            }), !0
          } catch (ED) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", ED), !1
          }
        }(DD)) return !0;
      try {
        const {
          token: ED
        } = await (0, vD.b)();
        return await uD(DD, {
          appCheckToken: ED
        }), !0
      } catch (ED) {
        return ED instanceof mD.e && "failed" === ED.code ? (console.warn("The app couldn't get an App Check token:", ED), DD.markAppAttestationTried()) : console.error("Failed to attest the app:", ED), !1
      }
    }
    async function SD(DD, ED) {
      return function(DD) {
        return "object" === typeof DD && null !== DD && DD.code === kD.b.VpnIp.code
      }(ED) && function(DD) {
        return TD.appBridge.supports("appCheck") && DD.isLoggedIn() && !DD.hasTriedAppAttestation()
      }(DD) && await yD(DD)
    }
    var CD = aD(42970),
      FD = aD(42498),
      jD = aD(42694);
    const VD = cD.b.timeForPlayerToConnect - 1e4;
    async function eD(DD, ED, aD, cD) {
      let mD;
      try {
        mD = await DD.getTrafficCode()
      } catch (ID) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", ID), new jD.v(ID)
      }
      const {
        gameNameWithVariation: kD,
        lobbyName: TD
      } = ED, vD = () => {
        const ED = (0, CD.g)(DD, kD, TD, mD, (DD => {
          var ED;
          return null !== (ED = null === aD || void 0 === aD ? void 0 : aD.isUsingCustomGameTexturePack(DD)) && void 0 !== ED && ED
        }));
        ED.joinOptions.wasmClient = !0;
        const vD = (0, FD.E)();
        return null !== vD && (ED.joinOptions.renderBackend = vD), ED.joinOptions.joinAdHold = cD, ED
      }, {
        roomName: nD,
        joinOptions: sD
      } = vD();
      return {
        endpoint: ED.endpoint,
        roomName: nD,
        joinOptions: sD,
        session: {
          gameNameWithVariation: kD,
          lobbyName: TD,
          playerDbId: DD.whamm
        },
        optionsAfterRefusal: async ED => await SD(DD, ED) ? vD().joinOptions : null
      }
    }
  },
  45137: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => CD,
      e: () => yD,
      i: () => uD,
      k: () => SD
    });
    var cD = aD(6654),
      mD = aD(39973),
      kD = aD(6630),
      TD = aD(45015),
      vD = aD(42743);
    let nD = null,
      sD = null,
      ID = null;

    function uD(DD) {
      nD = DD, sD = null
    }

    function yD() {
      var DD, ED;
      return null !== (DD = null === (ED = nD) || void 0 === ED ? void 0 : ED.footprint()) && void 0 !== DD ? DD : null
    }

    function SD() {
      var DD;
      nD = null, sD = null, null === (DD = ID) || void 0 === DD || DD.sessionStopped()
    }

    function CD() {
      return ID ??= new vD.c((0, kD.i)(), {
        gc: () => {
          const DD = (0, cD.e)();
          return null === DD ? null : {
            full30s: DD.fullGcs30s(),
            high: null !== DD.highEpisode()
          }
        },
        resetBaseline: () => {
          sD = null
        },
        markBaseline: () => {
          sD ??= yD()
        },
        headroomBytes: () => {
          const DD = yD();
          return null === DD || null === sD ? null : sD + (0, kD.h)() - DD
        },
        sheds: () => {
          var DD, ED;
          return null !== (DD = null === (ED = nD) || void 0 === ED ? void 0 : ED.sheds()) && void 0 !== DD ? DD : 0
        },
        reachable: mD.i
      }, {
        now: () => performance.now(),
        after: (DD, ED) => {
          const aD = setTimeout(ED, DD);
          return () => {
            clearTimeout(aD)
          }
        }
      }, (() => {
        const DD = (0, TD.e)();
        null !== DD && (0, TD.o)(DD)
      }), (DD => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${DD}`)
      })), ID
    }
  },
  8836: (DD, ED, aD) => {
    function cD(DD, ED) {
      return TD(DD, ED)
    }

    function mD(DD, ED) {
      return TD(kD(DD), kD(ED))
    }

    function kD(DD) {
      var ED, aD, cD, mD, kD;
      return {
        textureOverrides: null !== (ED = DD.textureOverrides) && void 0 !== ED ? ED : {},
        modelOverrides: null !== (aD = DD.modelOverrides) && void 0 !== aD ? aD : {},
        skyBoxes: null !== (cD = DD.skyBoxes) && void 0 !== cD ? cD : {},
        customCss: null !== (mD = DD.customCss) && void 0 !== mD ? mD : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (kD = DD.animations) && void 0 !== kD ? kD : {}
      }
    }

    function TD(DD, ED) {
      if (DD === ED) return !0;
      if ("object" !== typeof DD || "object" !== typeof ED || null === DD || null === ED || Array.isArray(DD) !== Array.isArray(ED)) return !1;
      const aD = DD,
        cD = ED,
        mD = Object.keys(aD);
      return mD.length === Object.keys(cD).length && mD.every((DD => Object.prototype.hasOwnProperty.call(cD, DD) && TD(aD[DD], cD[DD])))
    }
    aD.d(ED, {
      e: () => mD,
      h: () => cD
    })
  },
  45006: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => MD,
      f: () => ND,
      h: () => AD,
      j: () => eD,
      l: () => VD
    });
    var cD = aD(10349),
      mD = aD(1656),
      kD = aD(2438),
      TD = aD(1546),
      vD = aD(44940),
      nD = aD(10341),
      sD = aD(42706),
      ID = aD(42694),
      uD = aD(785);
    const yD = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      SD = 3,
      CD = [500, 1500];

    function FD(DD) {
      const ED = new URL(DD);
      return {
        secure: "https:" === ED.protocol || "wss:" === ED.protocol,
        host: ED.host,
        pathname: ED.pathname.replace(/\/+$/, ""),
        search: ED.searchParams.toString()
      }
    }

    function jD(DD, ED, aD) {
      const {
        secure: cD,
        host: mD,
        pathname: kD,
        search: TD
      } = FD(DD);
      return `${cD?"https":"http"}://${mD}${kD}/matchmake/${ED}/${encodeURIComponent(aD)}${TD?`?${TD}`:""}`
    }

    function VD(DD, ED) {
      var aD;
      const cD = null !== (aD = ED.protocol) && void 0 !== aD ? aD : "ws";
      if ("ws" !== cD) throw new Error(`seat reservation asks for the ${cD} transport`);
      const {
        secure: mD,
        host: kD,
        pathname: TD,
        search: vD
      } = FD(DD), nD = new URLSearchParams(vD);
      nD.append("sessionId", ED.sessionId), ED.reconnectionToken && nD.append("reconnectionToken", ED.reconnectionToken);
      return `${mD?"wss":"ws"}://${ED.room.publicAddress||`${kD}${TD}`}/${ED.room.processId}/${ED.room.roomId}?${nD.toString()}`
    }
    async function eD(DD, ED, aD) {
      var sD;
      let yD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const FD = null !== (sD = yD.sleep) && void 0 !== sD ? sD : kD.e,
        VD = new TD.d(yD.signal),
        eD = new nD.d((() => {
          (0, TD.n)(VD.controller, new nD.g("seat"))
        })),
        {
          signal: MD
        } = VD;
      try {
        const kD = await (0, vD.g)((() => async function(DD, ED, aD, kD) {
          var vD;
          const {
            signal: nD,
            sleep: sD
          } = kD, yD = jD(DD, "joinOrCreate", ED), FD = JSON.stringify(aD), {
            credentials: VD,
            path: eD
          } = function(DD) {
            return (0, cD.l)(new URL(DD).hostname) ? "no_cookies" === uD.b.seat_no_cookies_v1 ? {
              credentials: "omit",
              path: "direct_no_cookies"
            } : {
              credentials: "include",
              path: "direct"
            } : {
              credentials: "include",
              path: "other"
            }
          }(DD);
          let MD = null;
          for (let cD = 0; cD < SD; cD++) {
            var AD;
            if (cD > 0) await sD(null !== (AD = CD[cD - 1]) && void 0 !== AD ? AD : 1500, nD);
            let DD;
            (0, TD.C)(nD), (0, mD.hb)("wasm_seat_asked", performance.now(), eD);
            try {
              DD = await WD(yD, FD, VD, kD)
            } catch (PD) {
              (0, TD.C)(nD), MD = bD(PD);
              continue
            }
            const {
              response: ED,
              answer: aD,
              refusal: vD,
              lost: uD
            } = DD;
            if (null === uD) {
              if (null !== vD) throw wD(vD, aD);
              if (ED.ok && null !== aD && GD(aD)) return (0, mD.hb)("wasm_seat_answered", performance.now(), eD), aD;
              MD = new ID.t(`seat request answered HTTP ${ED.status}${null===aD?" without JSON":" without a seat"}`, !1, void 0, ED.status)
            } else MD = bD(uD.error)
          }
          throw null !== (vD = MD) && void 0 !== vD ? vD : new ID.t("seat request made no attempt", !1)
        }(DD, ED, aD, {
          ...yD,
          signal: MD,
          sleep: FD
        })), MD, FD);
        return eD.answered(), kD
      } finally {
        eD.stop(), VD.unfollow()
      }
    }

    function bD(DD) {
      return new ID.t(DD instanceof Error ? DD.message : String(DD), !0, DD)
    }
    async function WD(DD, ED, aD, cD) {
      var mD;
      const {
        signal: kD
      } = cD, vD = null !== (mD = cD.fetch) && void 0 !== mD ? mD : fetch, nD = await vD(DD, {
        method: "POST",
        headers: {
          ...yD,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: ED,
        credentials: aD,
        signal: kD
      }), {
        answer: sD,
        lost: ID
      } = await async function(DD) {
        try {
          const ED = await DD.json();
          return {
            answer: "object" === typeof ED && null !== ED ? ED : null,
            lost: null
          }
        } catch (ED) {
          return {
            answer: null,
            lost: ED instanceof SyntaxError ? null : {
              error: ED
            }
          }
        }
      }(nD), uD = null !== sD && "string" === typeof sD.error ? sD.error : null;
      var SD;
      null !== uD && (null === (SD = cD.onRefusal) || void 0 === SD || SD.call(cD));
      return (0, TD.C)(kD), {
        response: nD,
        answer: sD,
        refusal: uD,
        lost: ID
      }
    }

    function wD(DD, ED) {
      return new ID.k(DD, "number" === typeof(null === ED || void 0 === ED ? void 0 : ED.code) ? ED.code : 0, (0, sD.l)(DD).text)
    }
    class MD extends Error {
      constructor(DD, ED, aD) {
        super(DD), this.code = ED, this.fromMatchmaker = aD, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function AD(DD, ED, aD) {
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: kD,
        answer: TD,
        refusal: vD,
        lost: nD
      } = await WD(jD(DD, "reconnect", ED), JSON.stringify({
        reconnectionToken: aD
      }), !0 === mD.sharesQuestionConnection && (0, cD.l)(FD(DD).host) ? "omit" : "include", mD);
      if (null !== nD) throw nD.error;
      if (!kD.ok) {
        const DD = null !== TD && "number" === typeof TD.code && 0 !== TD.code ? TD.code : null;
        throw new MD(`the seat's reconnect was refused: ${null!==vD&&void 0!==vD?vD:`HTTP ${kD.status}`}`, null !== DD && void 0 !== DD ? DD : kD.status, null !== DD)
      }
      if (null !== vD) throw wD(vD, TD);
      if (null === TD || !GD(TD)) throw new Error("the seat's reconnect answered " + (null === TD ? "without JSON" : "without a seat"));
      return {
        ...TD,
        reconnectionToken: aD
      }
    }
    const PD = 10;

    function ND(DD) {
      if (DD.byteLength < 2 || DD[0] !== PD) return null;
      const ED = 2 + DD[1];
      return ED > DD.byteLength ? null : (new TextDecoder).decode(DD.subarray(2, ED))
    }

    function GD(DD) {
      const ED = DD.room;
      return "string" === typeof DD.sessionId && "object" === typeof ED && null !== ED && "string" === typeof ED.roomId && "string" === typeof ED.processId && "string" === typeof ED.name
    }
  },
  8829: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => vD
    });
    var cD = aD(3196),
      mD = aD(8836);
    let kD = null;

    function TD(DD) {
      kD = {
        pack: DD.metaData.id === cD.d ? null : DD
      }
    }

    function vD(DD) {
      return !(null === kD || !(0, mD.h)(kD.pack, DD)) && (kD = null, !0)
    }
  },
  42379: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  45150: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => cD
    });
    const cD = "bloxd-wasm-joined",
      mD = "bloxd-wasm-first-view"
  },
  44924: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      followPageUiPack: () => Yj,
      loadGameAheadOfCode: () => jC,
      packForGame: () => hj,
      playWasmGame: () => TV,
      prefetchWasmPreviews: () => TC,
      setGamePackConfirm: () => tF,
      startWasmPlay: () => Oj,
      startWasmPreviews: () => kC
    });
    var cD = aD(879),
      mD = aD(1555),
      kD = aD(412),
      TD = aD(44927),
      vD = aD(2772),
      nD = aD(28),
      sD = aD(7669),
      ID = aD(8002),
      uD = aD(1803),
      yD = aD(2441),
      SD = aD(1815),
      CD = aD(10939),
      FD = aD(1656),
      jD = aD(13884),
      VD = aD(875),
      eD = aD(1665),
      bD = aD(7581),
      WD = aD(2638),
      wD = aD(6444);
    let MD = null,
      AD = null,
      PD = null,
      ND = !1,
      GD = "previews",
      tD = null,
      KD = !1,
      HD = 0,
      QD = null,
      rD = 0;

    function qD(DD) {
      GD = DD
    }

    function BD(DD) {
      var ED;
      const aD = DD instanceof Error ? DD.name : null;
      return null !== (ED = VD.i.find((DD => DD === aD))) && void 0 !== ED ? ED : "other"
    }

    function JD() {
      MD ??= performance.now()
    }

    function RD() {
      XD(null === tD || "ok" === tD ? "stopped" : tD)
    }

    function XD(DD) {
      var ED;
      const aD = QD;
      if (null === aD) return;
      QD = null;
      const cD = performance.now();
      (0, eD.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (ED = AD) && void 0 !== ED ? ED : aD) - aD)),
        bootMs: Math.round(cD - aD),
        recycles: HD
      }, {
        outcome: DD,
        deviceMemory: (0, bD.f)()
      })
    }

    function oD(DD) {
      AD ??= performance.now(), tD = DD, rD > 0 && LD()
    }

    function LD() {
      null !== AD && null !== tD && (0, FD.hb)("wasm_loaded", AD, `${tD}:${(0,bD.f)()}`)
    }
    const xD = {
      ready: () => {
        WD.b.markAdmissionAwaited()
      },
      adEnded: () => {
        WD.b.markJoinAdEnded()
      },
      admitted: () => {
        WD.b.markAdmitted()
      }
    };
    var iD = aD(44931),
      zD = aD(43035),
      fD = aD(42972),
      lD = aD(2062),
      hD = aD(44940),
      YD = aD(13855),
      UD = aD(10341),
      pD = aD(43610),
      gD = aD(44946),
      ZD = aD(42706),
      OD = aD(42683),
      dD = aD(7920),
      DE = aD(42694),
      EE = aD(42701),
      aE = aD(44948),
      cE = aD(1564),
      mE = aD(117),
      kE = aD(7680),
      TE = aD(4172),
      vE = aD(1488);
    const nE = {
      nv: () => (0, cE.f)(),
      inbuiltOverwritten: () => kE.j,
      inbuiltHidden: () => kE.f,
      reflectApplyHit: () => vE.b,
      definerHit: () => mE.currentUrl.c,
      emitReplaced: () => (0, nD.e)(),
      confirmMesh: () => (0, TE.f)(),
      decodeReplaced: () => (0, TE.c)(),
      confirmMeshHitStack: () => (0, TE.i)()
    };
    var sE = aD(42714),
      IE = aD(44952);
    var uE = aD(25),
      yE = aD(2775),
      SE = aD(2740),
      CE = aD(2828),
      FE = aD(1522),
      jE = aD(1559),
      VE = aD(42479);

    function eE() {
      return jE.g.get().getCurrentLanguageCode()
    }

    function bE(DD) {
      const ED = () => {
        DD({
          translate: (DD, ED) => (0, FE.w)(eE(), DD, ED),
          keyBindingText: DD => {
            const ED = (0, SE.v)(DD, uE.d.get("isTouchScreen"));
            return null !== ED ? (0, FE.z)(eE(), ED.translationKey, ED.params) : (0, SE.r)((0, SE.s)(DD))
          },
          socialBadge: CE.h,
          hiddenNames: yE.d.shown,
          loadsFontRest: (0, VE.d)(eE())
        })
      };
      let aD = !1;
      const cD = () => {
        const DD = eE();
        (0, FE.m)(DD).then((() => {
          aD || DD !== eE() || ED()
        }))
      };
      let mD = (0, CE.k)();
      ED(), cD();
      const kD = [(0, jE.j)((() => {
        ED(), cD()
      })), (0, nD.m)("customBindingsChanged", ED), (0, nD.m)("appManagerUpdated|isTouchScreen", ED), (0, CE.c)((() => {
        const DD = (0, CE.k)();
        DD !== mD && (mD = DD, ED())
      })), yE.d.subscribe(ED)];
      return () => {
        aD = !0;
        for (const DD of kD) DD()
      }
    }
    var WE = aD(1606),
      wE = aD(1525),
      ME = aD(44643),
      AE = aD(42785);
    const PE = {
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
      wasmScreens: wE.wasmScreens
    };
    let NE = null;

    function GE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === NE ? function(DD) {
        var ED, aD;
        let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [mD, kD] = DD.split(":"), TD = null !== (ED = null === (aD = PE[mD]) || void 0 === aD ? void 0 : aD[kD]) && void 0 !== ED ? ED : DD;
        return TD.replace(/\{\{(\w+)\}\}/g, ((DD, ED) => {
          var aD;
          return null !== (aD = cD[ED]) && void 0 !== aD ? aD : DD
        }))
      }(DD, ED) : NE(DD, ED)
    }
    const tE = {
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
      KE = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let HE = 0;

    function QE(DD, ED, aD) {
      const cD = document.createElement(DD);
      return cD.className = ED, aD.append(cD), cD
    }

    function rE(DD, ED) {
      (0, ME.b)(), HE++;
      const aD = `failureScreen-${HE}`,
        cD = document.createElement("div");
      cD.className = "GenericPopup", cD.style.cssText = "position:relative;z-index:100", cD.setAttribute("role", "alertdialog"), cD.setAttribute("aria-modal", "true"), cD.setAttribute("aria-labelledby", `${aD}-title`), cD.setAttribute("aria-describedby", `${aD}-help`);
      const mD = QE("div", "MiddleScreenPopupBackground ShowBackground", cD),
        kD = QE("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", mD);
      kD.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const TD = QE("div", "PromptGenericPopup PromptGenericPopupMessageOnly", kD),
        vD = QE("h2", "PopupHeader SmallTextBold", TD);
      vD.id = `${aD}-title`, vD.textContent = GE(DD.title);
      const nD = QE("p", "PromptGenericPopupSubtitle SmallTextLight", TD);
      nD.id = `${aD}-help`;
      const sD = void 0 === DD.note ? "" : `\n${GE(DD.note)}`;
      if (nD.textContent = GE(DD.help, DD.helpValues) + sD, nD.style.cssText = "margin:0;white-space:pre-line", DD.discordLink) {
        const DD = QE("a", "PromptGenericPopupSubtitle SmallTextLight", TD);
        DD.href = AE.d, DD.target = "_blank", DD.rel = "noreferrer", DD.setAttribute("data-pad-mouse-only", "true"), DD.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", DD.textContent = GE("wasmScreens:reportOnDiscord")
      }
      const ID = QE("div", "PromptGenericPopupBody", TD);
      document.body.append(cD);
      const uD = "fixed" === getComputedStyle(mD).position;
      uD || (mD.style.cssText = tE.background, kD.style.cssText += `;${tE.panel}`, TD.style.cssText = tE.content, vD.style.cssText = tE.title, nD.style.cssText += `;${tE.help}`, ID.style.cssText = tE.buttons);
      const yD = (0, WE.s)({
          id: aD,
          kind: "popup",
          getRoot: () => mD,
          close: null,
          memoryKey: null
        }),
        SD = () => {
          const DD = nD.scrollTop < nD.scrollHeight - nD.clientHeight - 4;
          nD.style.setProperty("-webkit-mask-image", DD ? KE : ""), nD.style.setProperty("mask-image", DD ? KE : "")
        };
      nD.addEventListener("scroll", SD, {
        passive: !0
      }), window.addEventListener("resize", SD);
      const CD = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(SD);
      return null === CD || void 0 === CD || CD.observe(nD), new Promise((aD => {
        const mD = DD => {
            window.removeEventListener("resize", SD), null === CD || void 0 === CD || CD.disconnect(), null === ED || void 0 === ED || ED.removeEventListener("abort", kD), yD(), cD.remove(), aD(DD)
          },
          kD = () => {
            mD(!1)
          };
        null === ED || void 0 === ED || ED.addEventListener("abort", kD, {
          once: !0
        });
        const TD = (DD, ED) => {
          const aD = QE("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${ED?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, ID);
          aD.type = "button", aD.setAttribute(ED ? "data-pad-default-focus" : "data-pad-destructive", "true"), uD || (aD.style.cssText = `${tE.button};${ED?tE.confirm:tE.cancel}`), QE("div", "ButtonClip", aD), QE("div", "ButtonBody", aD).textContent = GE(DD), aD.addEventListener("click", (() => {
            mD(ED)
          }))
        };
        null !== DD.cancel && TD(DD.cancel, !1), TD(DD.confirm, !0), SD()
      }))
    }
    var qE = aD(13847),
      BE = aD(436),
      JE = aD(144),
      RE = aD(2803),
      XE = aD(442),
      oE = aD(4146),
      LE = aD(44916),
      xE = aD(4148);
    const iE = ["none", "idle", "now"];

    function zE() {
      const DD = () => (0, oE.y)();
      return {
        memoryBytes: () => (0, oE.q)().buffer.byteLength,
        reserveUpFront: ED => DD().cS(ED),
        reserveAhead: ED => DD().aS(ED),
        setCeiling: ED => {
          DD().mS(ED)
        },
        lowWater: () => iE[DD().DS()] ?? "none",
        stats: () => function(DD) {
          const ED = new Uint32Array((0, oE.q)().buffer, DD, 17),
            aD = DD => ED[DD] ?? 0,
            cD = DD => ({
              upFront: aD(DD),
              ahead: aD(DD + 1),
              onDemandInFrame: aD(DD + 2),
              onDemand: aD(DD + 3)
            });
          return {
            memoryBytes: aD(0),
            initialBytes: aD(1),
            liveBytes: aD(2),
            peakLiveBytes: aD(3),
            headroomBytes: aD(4),
            unusedBytes: aD(5),
            ceilingBytes: aD(6),
            reservesRefused: aD(7),
            grows: cD(8),
            grownBytes: cD(12),
            allocationsRefused: aD(16)
          }
        }(DD().kS()),
        takeBallast: () => DD().TS(),
        takePressure: () => DD().vS()
      }
    }
    var fE = aD(8279),
      lE = aD(6709);
    var hE = aD(44867),
      YE = aD(1669),
      UE = aD(2606),
      pE = aD(6468),
      gE = aD(2797),
      ZE = aD(43025),
      OE = aD(42976),
      dE = aD(42983),
      Da = aD(6970),
      Ea = aD(44959),
      aa = aD(5552),
      ca = aD(1530),
      ma = aD(1546),
      ka = aD(2438),
      Ta = aD(7594),
      va = aD(7654),
      na = aD(7166),
      sa = aD(64),
      Ia = aD(985),
      ua = aD(2612),
      ya = aD(779),
      Sa = aD(979),
      Ca = aD(13744),
      Fa = aD(967),
      ja = aD(44964),
      Va = aD(8568),
      ea = aD(43240),
      ba = aD(7602),
      Wa = aD(6575);
    var wa = aD(1671);
    const Ma = "webGpuHiddenKillRetry",
      Aa = 144e5;
    var Pa = aD(44966);

    function Na(DD) {
      let {
        surface: ED,
        backend: aD
      } = DD;
      const cD = (mD = ED.width, kD = ED.height, Math.max(0, mD) * Math.max(0, kD) * 8);
      var mD, kD;
      if ("webgl" !== aD && "webgl1" !== aD) return cD;
      try {
        var TD;
        const DD = ED,
          cD = "webgl" === aD ? DD.getContext("webgl2") : DD.getContext("webgl");
        null === cD || void 0 === cD || null === (TD = cD.getExtension("WEBGL_lose_context")) || void 0 === TD || TD.loseContext()
      } catch {}
      return cD
    }
    var Ga = aD(7613),
      ta = aD(44);

    function Ka(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var aD;
        const cD = ED(),
          mD = DD ? cD.getContext("webgl") : cD.getContext("webgl2");
        return null !== mD && (null === (aD = mD.getExtension("WEBGL_lose_context")) || void 0 === aD || aD.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Ha = aD(44973),
      Qa = aD(44905),
      ra = aD(42963),
      qa = aD(785);
    const Ba = (Ja = function(DD) {
      const ED = new URLSearchParams(DD).get("wasmFill");
      return "any" === ED || "cores" === ED ? ED : null
    }("undefined" === typeof window ? "" : window.location.search), Ra = qa.b.wasm_fill_any_cores_v1, null !== Ja ? "any" === Ja : "any_cores" === Ra);
    var Ja, Ra;
    const Xa = "[bloxd-wasm-client]",
      oa = [6e4, 12e4];
    let La, xa = null;

    function ia(DD, ED) {
      clearTimeout(La), xa = DD;
      const aD = (DD, cD, mD) => {
        La = setTimeout((() => {
          const {
            due: mD,
            filledBefore: kD
          } = (0, Qa.b)(), TD = function(DD, ED, aD) {
            if (!(0, ra.b)(Ba)) return "gate";
            const cD = DD.joined();
            return null === cD ? "no-game" : cD !== xa ? "other-game" : DD.halted() ? "halted" : ED > 0 ? null : aD > 0 ? "filled-before" : "none-listed"
          }(ED, mD, kD);
          if ((0, eD.logClientMeasurement)("wasm_cache_fill", {
              due: mD,
              filledBefore: kD,
              atS: cD / 1e3
            }, {
              result: null !== TD && void 0 !== TD ? TD : "filling"
            }), null === TD) {
            console.info(`${Xa} wasm cache fill: downloading ${mD} module(s) for the HTTP cache, ${cD/1e3} s after playable`);
            const DD = performance.now();
            return void(0, Qa.e)().then((ED => {
              let {
                downloaded: aD,
                failed: cD
              } = ED;
              const mD = (0, Qa.b)().due,
                kD = Math.round(performance.now() - DD),
                TD = cD > 0 ? "failed" : mD > 0 ? "left" : "filled";
              (0, eD.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: aD,
                failed: cD,
                left: mD,
                ms: kD
              }, {
                result: TD
              }), console.info(`${Xa} wasm cache fill ${TD}: ${aD} downloaded, ${cD} failed, ${mD} still due, ${kD} ms`)
            }))
          }
          const vD = "gate" === TD ? void 0 : oa[DD + 1],
            nD = `${Xa} wasm cache fill skipped: ${TD}, ${cD/1e3} s after playable, ${`${mD} module(s) due, ${kD} filled before`}${void 0===vD?"":"; checking again later"}`;
          "none-listed" === TD || "filled-before" === TD ? console.info(nD) : "gate" !== TD && console.warn(nD), void 0 !== vD && aD(DD + 1, vD, vD - cD)
        }), mD)
      };
      aD(0, oa[0], oa[0])
    }
    var za = aD(42609),
      fa = aD(1144);
    const la = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var ha = aD(8559),
      Ya = aD(44979);
    class Ua {
      constructor(DD, ED, aD) {
        this.showView = DD, this.holdForAd = ED, this.render = aD
      }
      pointerUnlockRequestsChanged() {
        (0, ja.E)()
      }
      untilPointerLockSettled() {
        return (0, ja.X)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, ja.x)())
        }]
      }
      setGameViewShown(DD) {
        this.showView(DD)
      }
      setGameView(DD) {
        (0, Ya.k)(DD)
      }
      videoAdHold(DD, ED) {
        this.holdForAd(DD, ED)
      }
      gameRender() {
        return this.render()
      }
    }
    class pa {
      leave(DD) {
        ! function(DD) {
          if (null !== (0, SD.e)().websocketUrl) try {
            (0, ha.I)().leaveGame(DD)
          } finally {
            (0, SD.s)({
              websocketUrl: null
            })
          }
        }(DD)
      }
      isReplay() {
        return !1
      }
    }
    class ga {
      constructor(DD) {
        this.workMs = DD
      }
      watchFrameStarts(DD) {
        return (0, ha.s)(DD)
      }
      watchFrames(DD) {
        return (0, ha.q)(DD)
      }
      watchTicks(DD) {
        return (0, ha.A)(DD)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Za = aD(42796),
      Oa = aD(1819),
      da = aD(44985);

    function Dc(DD) {
      return DD >= 0 ? Math.min(1, DD) : 0
    }

    function Ec(DD, ED) {
      const {
        fade: aD
      } = DD;
      return null === aD || ED - aD.at >= aD.ms ? DD.volume : aD.from + (DD.volume - aD.from) * Math.max(0, (ED - aD.at) / aD.ms)
    }

    function ac(DD) {
      const ED = Object.entries(DD),
        aD = new Uint32Array(ED.length);
      let cD = 0;
      for (const [TD, [, vD]] of ED.entries()) aD[TD] = vD.length, cD += vD.length;
      const mD = new Float64Array(3 * cD);
      let kD = 0;
      for (const [, TD] of ED)
        for (const DD of TD) mD.set(DD, kD), kD += 3;
      return {
        blocks: ED.map((DD => {
          let [ED] = DD;
          return ED
        })).join("\0"),
        counts: aD,
        values: mD
      }
    }
    class cc {
      constructor(DD, ED) {
        this.core = DD, this.warn = ED, this.latest = 0
      }
      async feed() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mc;
        const ED = ++this.latest;
        let aD;
        try {
          aD = await DD()
        } catch (cD) {
          return void(this.core.isStopped || ED !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", cD))
        }
        ED === this.latest && (this.core.setBlockColours(aD) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function mc() {
      return ac((await aD.e(9).then((() => aD(40331)))).averageColors)
    }
    var kc = aD(8576),
      Tc = aD(8578),
      vc = aD(42634),
      nc = aD(6924),
      sc = aD(42789),
      Ic = aD(42587),
      uc = aD(428),
      yc = aD(10641),
      Sc = aD(421),
      Cc = aD(148),
      Fc = aD(42519);
    const jc = [3e4, 12e4, 3e5];
    class Vc extends Error {}
    const ec = {
      mobTypes: uc.j,
      vehicleTypes: yc.b,
      mobAiStates: uc.i,
      playerPoses: Sc.o
    };
    var bc = aD(42506),
      Wc = aD(42770),
      wc = aD(42524),
      Mc = aD(42551);

    function Ac(DD) {
      const {
        lost: ED,
        nowMs: aD,
        drewAtMs: cD,
        visibilityChangedAtMs: mD,
        hidden: kD,
        animationFrameAtMs: TD
      } = DD;
      let vD;
      return vD = kD ? "hidden" : null === cD ? "none" : null !== mD && mD > cD ? "shown" : Pc(aD - cD), {
        lossCause: void 0 === ED ? "none" : (0, ba.m)(!1, ED.message, "destroyed" === ED.reason),
        lossStall: vD,
        lossRaf: null === TD ? "none" : Pc(aD - TD)
      }
    }

    function Pc(DD) {
      return String(Math.max(0, Math.round(DD)))
    }
    var Nc = aD(6678),
      Gc = aD(42308),
      tc = aD(42727);
    const Kc = [15, 60, 300, 900, 1800],
      Hc = 4,
      Qc = 100;

    function rc(DD, ED) {
      return Math.max(0, Math.floor((ED - DD) / 1e3))
    }

    function qc(DD) {
      return Kc.filter((ED => ED <= DD)).length
    }

    function Bc(DD) {
      return DD
    }

    function Jc(DD) {
      var ED;
      return null !== (ED = Kc[qc(DD) - 1]) && void 0 !== ED ? ED : 0
    }

    function Rc(DD) {
      return Math.round(DD / Gc.e)
    }
    var Xc = aD(42557);
    const oc = new Set(["none", "low", "high"]);
    let Lc = null,
      xc = {
        opacity: .15,
        height: 1 / 16
      },
      ic = null,
      zc = !1;
    const fc = new WeakSet;

    function lc(DD) {
      Lc = DD, (Yc() || DD && fc.has(DD)) && pc()
    }

    function hc(DD) {
      ic = DD, pc()
    }

    function Yc() {
      return null !== ic && oc.has(ic) ? xc : null
    }

    function Uc() {
      var DD;
      Lc && zc && Yc() && (null === (DD = (0, Xc.d)(Lc)) || void 0 === DD || DD.ensure("classic").catch((() => {})))
    }

    function pc() {
      const DD = Lc,
        ED = Yc();
      if (void 0 === (null === DD || void 0 === DD ? void 0 : DD.dL) || (0, Fc.h)(DD)) return;
      const {
        opacity: aD,
        height: cD
      } = null !== ED && void 0 !== ED ? ED : {
        opacity: 0,
        height: 0
      };
      try {
        DD.dL(null !== ED, aD, cD)
      } catch (mD) {
        return void(0, Fc.l)(DD, mD)
      }
      ED ? (fc.add(DD), Uc()) : fc.delete(DD)
    }
    var gc = aD(42632),
      Zc = aD(44994),
      Oc = aD(1309),
      dc = aD(11270),
      Dm = aD(837),
      Em = aD(44997),
      am = aD(44999),
      cm = aD(4191),
      mm = aD(1645);
    const km = "Reconnecting";
    class Tm {
      constructor(DD) {
        this.hooks = DD, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = DD => {
          DD.persisted || this.leave()
        }, this.controller = new cm.g(((ED, aD) => DD.reconnect(ED, aD)), {
          isSessionLive: () => !this.ended && DD.isLive(),
          onPhaseChanged: DD => {
            this.onPhaseChanged(DD)
          },
          onReconnected: ED => {
            DD.onReconnected(ED)
          },
          onGaveUp: ED => {
            !this.ended && DD.isLive() && DD.onGaveUp(this.sessionBased, ED)
          }
        })
      }
      onInitialInfo(DD, ED) {
        this.graceMs = DD, this.sessionBased = ED
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(DD) {
        this.ended || this.controller.onConnectionLost(DD, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const DD = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          ED = this.controller.heldToken;
        this.end(), DD && "" !== ED && this.hooks.releaseSeat(ED)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(DD) {
        const ED = (0, cm.L)(DD);
        ED !== this.stopped && (this.stopped = ED, this.hooks.freeze(ED));
        const aD = "frozen" === DD || "resuming" === DD && this.frozen;
        aD && !this.frozen ? (0, mm.v)(km, {
          overridesPause: !0
        }) : !aD && this.frozen && (0, mm.s)(km), this.frozen = aD, this.setListening("connected" !== DD), nD.l.Ou(cm.D, aD ? "frozen" : DD)
      }
      setListening(DD) {
        DD !== this.listening && (this.listening = DD, DD ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var nm = aD(8351),
      sm = aD(4936);
    const Im = sm.x.KeysDisabled | sm.x.LookFrozen | sm.x.ClicksSuppressed,
      um = cm.k,
      ym = 2 * cm.k;
    var Sm = (0, am.c)("resumingConn");
    class Cm {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = DD, this.now = ED, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Sm, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Tm({
          reconnect: (DD, ED) => this.reconnect(DD, ED),
          isLive: () => DD.isLive(),
          onReconnected: ED => {
            this.landed = ED, DD.onReconnected(ED), this.landIfResumed()
          },
          onGaveUp: (ED, aD) => {
            this.abortAttempt(), DD.onGaveUp(ED, aD)
          },
          freeze: ED => {
            DD.WH(ED), (0, nm.l)(Im, ED ? Im : 0, "reconnectFreeze")
          },
          releaseSeat: DD => {
            this.releaseSeat(DD)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Em.c)(this, Sm)[Sm]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(DD) {
        let {
          conn: ED,
          graceMs: aD,
          sessionBased: cD,
          replayOffer: mD
        } = DD;
        this.session.onInitialInfo(aD, cD), this.isResuming() && (this.initialInfoConn = ED, this.initialInfoOffer = mD, this.landIfResumed())
      }
      onResumeComplete(DD) {
        0 !== DD && (DD === (0, Em.c)(this, Sm)[Sm] ? ((0, Em.c)(this, Sm)[Sm] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = DD))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(DD) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Em.c)(this, Sm)[Sm] = 0, this.session.onConnectionLost(DD)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Em.c)(this, Sm)[Sm] = 0, this.session.end()
      }
      reconnect(DD, ED) {
        const aD = this.attempt;
        if (null !== aD && this.awaitingJoinRoom(aD, aD.socket.joinDeadlineMs)) return aD.result;
        this.abortAttempt();
        const cD = new AbortController,
          mD = this.drops,
          kD = {
            attachedAt: null,
            joinDeadlineMs: um
          },
          TD = this.shell.reconnect(DD, cD.signal, (DD => {
            kD.attachedAt = this.now(), kD.joinDeadlineMs = DD ? ym : um
          }), ED).then((DD => {
            if (this.clearAttempt(vD), this.drops !== mD) throw new Error("the resumed room dropped before its attempt settled");
            return DD
          }), (DD => {
            throw this.clearAttempt(vD), DD
          })),
          vD = {
            abort: cD,
            socket: kD,
            result: TD
          };
        return this.attempt = vD, TD
      }
      clearAttempt(DD) {
        this.attempt === DD && (this.attempt = null)
      }
      abortAttempt() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const ED = this.attempt;
        this.attempt = null, null === ED || void 0 === ED || ED.abort.abort(DD)
      }
      awaitingJoinRoom(DD, ED) {
        let {
          socket: {
            attachedAt: aD
          }
        } = DD;
        return null !== aD && this.now() - aD < ED
      }
      releaseSeat(DD) {
        const ED = this.attempt,
          aD = null !== ED && this.awaitingJoinRoom(ED, um);
        this.abortAttempt(new DE.s), aD || this.shell.releaseSeat(DD)
      }
      landIfResumed() {
        const DD = this.landed;
        if (null !== DD && DD.conn === this.initialInfoConn) {
          const ED = this.initialInfoOffer && this.completedEarlyConn !== DD.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !ED) return void this.land();
          (0, Em.c)(this, Sm)[Sm] = DD.conn, this.session.onResuming()
        }
      }
    }
    class Fm {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = DD, this.now = ED, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var DD;
          const ED = this.now(),
            aD = ED - this.lastCheckAt <= 2e3,
            cD = "visible" === document.visibilityState,
            mD = ED - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(mD, 2e3), this.missed ||= !cD || !this.wasVisible || mD > 5e3, this.lastCheckAt = ED, !cD || aD && this.wasVisible || (this.resumedAt = ED), this.wasVisible = cD, cD && null !== (DD = la.serverSilenceExcused) && void 0 !== DD && DD.call(la) ? this.lastHeardAt = ED : cD && ED - this.lastHeardAt > 12e3 && ED - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = ED(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const DD = this.now();
        (null === this.heardSince || DD - this.lastHeardAt > 5e3) && (this.heardSince = DD), this.lastHeardAt = DD, this.ranMs = 0, this.missed = !1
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
    var jm = aD(45006);
    var Vm = aD(42569),
      em = aD(42564),
      bm = aD(3196),
      Wm = aD(2722),
      wm = aD(7436),
      Mm = aD(42596),
      Am = aD(8829);

    function Pm(DD) {
      let {
        pack: ED,
        gameSource: aD
      } = DD;
      if (null !== aD && "" !== aD) return `game:${aD}`;
      if (null === ED) return "default";
      const {
        id: cD,
        version: mD
      } = ED.metaData;
      if (cD !== bm.q.CUSTOM) return `${cD}@${mD}`;
      const kD = [];
      for (const TD of [ED.textureOverrides, ED.modelOverrides, ED.animations])
        for (const [DD, ED] of Object.entries(null !== TD && void 0 !== TD ? TD : {})) kD.push(`${DD}:${ED.length}`);
      return `${cD}:${(0,Wm.o)(kD.join())}`
    }
    var Nm = aD(7650),
      Gm = aD(6942),
      tm = aD(45015),
      Km = aD(1250),
      Hm = aD(6950),
      Qm = aD(104),
      rm = aD(6654),
      qm = aD(938),
      Bm = aD(6593),
      Jm = aD(6643),
      Rm = aD(6608),
      Xm = aD(42967),
      om = aD(7677),
      Lm = aD(45022);
    const xm = Object.values(kc.o).reduce(((DD, ED) => DD | ED), 0),
      im = {
        [kc.s.LabLow]: xm,
        [kc.s.Default]: xm,
        [kc.s.High]: xm,
        [kc.s.LowPack]: kc.h.LowPack,
        [kc.s.Phone]: kc.h.Phone,
        [kc.s.PhoneLowPack]: kc.h.PhoneLowPack
      };

    function zm(DD) {
      let {
        flagOn: ED,
        forced: aD,
        gpuOff: cD,
        mobile: mD,
        preset: kD,
        debug: TD = !1,
        tier: vD = null,
        armB: nD = !1
      } = DD;
      if (!(null !== aD && void 0 !== aD ? aD : ED && !cD)) return 0;
      let sD = null === vD ? function(DD, ED) {
          return DD ? "low" === ED ? kc.s.PhoneLowPack : kc.s.Phone : "low" === ED ? kc.s.LowPack : "high" === ED || "ultra" === ED ? kc.s.High : kc.s.Default
        }(mD, kD) : fm[vD],
        ID = im[sD];
      if (0 === ID) {
        if (!TD) return 0;
        sD = kc.s.LabLow, ID = xm
      }
      const uD = (TD ? kc.f : 0) | (nD ? kc.b : 0);
      return (ID | sD << kc.i | uD) >>> 0
    }
    const fm = {
      low: kc.s.LabLow,
      default: kc.s.Default,
      high: kc.s.High,
      phone: kc.s.Phone
    };
    var lm = aD(39973),
      hm = aD(7450),
      Ym = aD(42673),
      Um = aD(42664),
      pm = aD(42676),
      gm = aD(2551),
      Zm = aD(1734);
    const Om = Tc.Cb.ChunkRequested | Tc.Cb.ChunkStored | Tc.Cb.MeshLanded | Tc.Cb.PlayerChunk | Tc.Cb.WorldgenQueued | Tc.Cb.WorldgenGenerated | Tc.Cb.PlaceWaitOut | Tc.Cb.PlacedLateNear | Tc.Cb.PlacedLateFar;
    var dm = aD(7154),
      Dk = aD(43463),
      Ek = aD(4945),
      ak = aD(2238),
      ck = aD(2345),
      mk = aD(1137),
      kk = aD(5024),
      Tk = aD(759);
    const vk = 5,
      nk = 1e4,
      sk = 150,
      Ik = sk + 10;
    let uk, yk = [],
      Sk = 0,
      Ck = !1;

    function Fk(DD, ED) {
      Ck || (Ck = !0, document.addEventListener("pointerlockchange", (() => {
        Sk++
      })));
      const aD = Sk,
        cD = performance.now();
      clearTimeout(uk), uk = setTimeout((() => {
        const mD = performance.now();
        mD - cD > 2 * sk || !DD() || ! function(DD) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Sk === DD && !(0, yD.f)()
        }(aD) || (yk = yk.filter((DD => mD - DD < nk)), yk.length >= vk || (yk.push(mD), window.focus(), ED()))
      }), sk)
    }
    var jk = aD(1618);

    function Vk(DD) {
      const ED = DD instanceof Element && DD !== document.body && DD !== document.documentElement && !(0, ck.m)(DD) && !DD.closest("#root");
      return {
        editable: (0, jk.e)(DD),
        outsideView: ED
      }
    }
    var ek = aD(1268),
      bk = aD(6734);

    function Wk(DD) {
      return DD instanceof HTMLIFrameElement && null !== DD.closest(`[${bk.h}]`)
    }
    var wk = aD(4949),
      Mk = aD(8590),
      Ak = aD(7159);
    const Pk = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((DD => `[role='${DD}']:not([aria-disabled='true'])`))].join(", ");
    class Nk {
      constructor(DD) {
        this.releaseAsk = void 0, this.onPointer = DD => {
          (0, ja.w)() && "mouse" === DD.pointerType && ("pointercancel" === DD.type ? this.end(!1) : "pointerup" !== DD.type && 0 !== DD.buttons || this.end(!0))
        }, this.releaseAsk = new Ak.e(DD)
      }
      press(DD) {
        this.end(!1);
        const ED = function(DD) {
          return DD instanceof Element && (null !== DD.closest(Pk) || "pointer" === getComputedStyle(DD).cursor)
        }(DD);
        return ED && (0, ja.P)(!0), ED
      }
      end(DD) {
        this.releaseAsk.cancel(), (0, ja.w)() && ((0, ja.P)(!1), DD && this.releaseAsk.start())
      }
    }
    var Gk = aD(2381),
      tk = aD(45027),
      Kk = aD(6613),
      Hk = aD(7846);
    const Qk = 1e3 / 72;
    class rk {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(DD, ED, aD) {
        if (null !== this.fell) return null;
        if (!aD) return this.leftPlay(), null;
        const cD = this.lastMs;
        if (this.lastMs = DD, null === cD) return null;
        const mD = DD - cD;
        if (!(mD > 0) || mD > 5e3) return this.leftPlay(), this.lastMs = DD, null;
        this.started = !0, this.playMs += mD, this.sinceEnteredMs += mD, this.windowMs += mD, this.intervals.push(mD);
        const kD = mD > Hk.d,
          TD = "drawn" !== ED;
        return this.late += kD ? 1 : 0, this.undrawn += TD ? 1 : 0, this.hitches += kD || TD ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const DD = this.intervals.length,
          ED = qk(this.intervals),
          aD = this.late / DD,
          cD = this.undrawn / DD,
          mD = ED <= 20 && this.hitches / DD >= .2,
          kD = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), kD ? (this.badInRow = mD ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: ED,
          lateShare: aD,
          undrawnShare: cD
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function qk(DD) {
      var ED;
      const aD = [...DD].sort(((DD, ED) => DD - ED));
      return null !== (ED = aD[aD.length >> 1]) && void 0 !== ED ? ED : Number.NaN
    }
    let Bk = null,
      Jk = !1;

    function Rk() {
      Jk = !1
    }

    function Xk(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      Jk && (0, Kk.c)(DD, ED)
    }

    function Lk(DD) {
      Xk("mfn_touch_page"), DD.target === Bk && Xk("mfn_touch_canvas")
    }
    const xk = {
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
      ik = 1e3,
      zk = {
        look: 1 / 0,
        press: 1 / 0
      };
    let fk = null,
      lk = !1;

    function hk(DD, ED) {
      if (!lk) return;
      null !== fk && fk[ED ? "lookStamps" : "pressStamps"]++;
      const aD = ED ? "look" : "press";
      DD < zk[aD] && (zk[aD] = DD)
    }

    function Yk(DD, ED, aD, cD) {
      if (null === ED) return {
        surface: DD,
        mid: null
      };
      const {
        parts: mD,
        overridden: kD
      } = (0, Rm.k)();
      "mid_frames" === ED && kD && console.info(`[mid frames] parts ${[...mD].join(",")||"none"}${mD.has("transfer")?"":": no transfer"}`);
      const TD = aD ? cD ? function() {
        var DD;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const ED = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === ED || void 0 === ED || null === (DD = ED.getExtension("WEBGL_lose_context")) || void 0 === DD || DD.loseContext(), null !== ED
      }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== TD ? (console.info(`[mid frames] none this session: ${TD}`), {
        surface: DD,
        mid: {
          arm: ED,
          outcome: TD
        }
      }) : "control" !== ED && mD.has("transfer") ? {
        surface: DD.transferControlToOffscreen(),
        mid: {
          arm: ED,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: DD,
        mid: {
          arm: ED,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class Uk {
      constructor() {
        this.element = null
      }
      set(DD) {
        if (DD === (null !== this.element)) return;
        var ED;
        if (!DD) return null === (ED = this.element) || void 0 === ED || ED.remove(), void(this.element = null);
        const aD = document.createElement("div");
        aD.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(aD), aD.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = aD
      }
    }
    class pk {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = DD, this.sumMs = 0, this.count = 0
      }
      add(DD) {
        this.sumMs += DD, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * DD) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class gk {
      constructor(DD, ED, aD) {
        var cD, mD;
        this.host = aD, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Uk, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Gk.n)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new pk(null === (cD = this.lagSamples) || void 0 === cD ? void 0 : cD.raf), this.lagMid = new pk(null === (mD = this.lagSamples) || void 0 === mD ? void 0 : mD.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new rk, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = DD.arm, this.offscreen = "mfc_handed_over" === DD.outcome, (0, Kk.g)(DD.outcome) && function(DD) {
          Bk = DD, window.addEventListener("touchstart", Lk, {
            capture: !0,
            passive: !0
          }), document.addEventListener("visibilitychange", Rk)
        }(ED);
        const {
          parts: kD,
          overridden: TD
        } = (0, Rm.k)();
        this.parts = kD, this.partsOverridden = TD, this.since = performance.now(), lk = !0, zk.look = 1 / 0, zk.press = 1 / 0, null !== this.lagSamples && (fk = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(DD, ED, aD, cD) {
          window.__bloxdMidFrameLag = () => ({
            arm: DD,
            offscreen: ED,
            raf: Zk(aD.raf),
            mid: Zk(aD.mid),
            counts: {
              ...cD
            },
            page: (0, Kk.h)()
          })
        }(this.arm, this.offscreen, this.lagSamples, fk))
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
      holds(DD, ED) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && DD && !(0, tk.g)(ik, ED)
      }
      animationFrame(DD) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (DD - this.lastRafMs <= 5e3 && Xk("mfn_play_ms", DD - this.lastRafMs), this.intervals.push(DD - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = DD
      }
      afterAnimationFrame(DD, ED, aD) {
        const cD = performance.now(),
          mD = this.host.inGame();
        ! function(DD) {
          Jk = DD && null !== Bk
        }(mD && !document.hidden), "drawn" === ED && (this.rafDrawn++, Xk("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, cD, !0));
        const kD = this.fallBackWatch.frame(DD, ED, mD && !document.hidden);
        if (null !== kD && this.fallBack(kD), this.hold.set(this.holds(mD, cD)), cD - this.since >= 6e4 && this.report(cD), !this.drawsMids) return void(this.offscreen && this.fellBack && Xk("mfn_skip_fell_back"));
        const TD = this.intervalMs(),
          vD = this.skipWhy(mD, TD, ED, cD - aD, cD);
        null === vD ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, DD + TD / 2 - cD))) : this.skip(vD)
      }
      fallBack(DD) {
        this.clearTimer(),
          function(DD, ED, aD) {
            (0, eD.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(DD.playMs / 1e3),
              median_ms: Math.round(10 * DD.medianMs) / 10,
              late_pct: Math.round(100 * DD.lateShare),
              undrawn_pct: Math.round(100 * DD.undrawnShare)
            }, {
              ...aD,
              drew: ED ? "yes" : "no"
            }), (0, FD.R)({
              value: ED ? "midfb_drew" : "midfb_shadow",
              playMs: DD.playMs
            })
          }(DD, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), lk = !1, Bk = null, Jk = !1, window.removeEventListener("touchstart", Lk, {
          capture: !0
        }), document.removeEventListener("visibilitychange", Rk), this.report(performance.now())
      }
      skipWhy(DD, ED, aD, cD, mD) {
        return DD ? document.hidden ? "hidden" : (0, tk.g)(ik, mD) ? "projected" : ED >= Qk && ED <= 20 ? "paced" === aD ? "gpu_paced" : Math.max(cD, this.midCostMs) > ED / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, tk.g)(ik, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const DD = performance.now(),
          ED = this.host.runMid(DD);
        switch (this.midCostMs = performance.now() - DD, ED) {
          case kc.cc.Drawn:
            this.midDrawn++, Xk("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case kc.cc.Paced:
            this.midPaced++, Xk("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case kc.cc.NotDrawn:
            this.skip("not_drawn");
            break;
          case kc.cc.Refused:
            this.skip("refused"), this.countRefusal(DD)
        }
      }
      intervalMs() {
        return qk(this.intervals)
      }
      skip(DD) {
        var ED;
        this.skips.set(DD, (null !== (ED = this.skips.get(DD)) && void 0 !== ED ? ED : 0) + 1);
        const aD = xk[DD];
        null !== aD && Xk(aD), null !== this.lagSamples && this.count(`skip_${DD}`)
      }
      countRefusal(DD) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const ED = this.host.midRefusal(DD);
        0 === ED && this.count("refused_unexplained");
        for (let aD = 0; aD < 32; aD++) ED & 1 << aD && this.count(`refused_bit_${aD}`)
      }
      count(DD) {
        var ED;
        null !== this.lagSamples && null !== fk && (fk[DD] = (null !== (ED = fk[DD]) && void 0 !== ED ? ED : 0) + 1)
      }
      drew(DD, ED, aD) {
        const cD = aD ? Math.min(zk.look, zk.press) : zk.look;
        cD !== 1 / 0 && DD.add(ED - cD), zk.look = 1 / 0, aD && (zk.press = 1 / 0)
      }
      report(DD) {
        var ED, aD;
        const cD = (DD - this.since) / 1e3;
        if (0 === this.rafDrawn || cD <= 0) return void(this.since = DD);
        const mD = this.intervalMs(),
          kD = {
            seconds: Math.round(cD),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / cD * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(mD) ? Math.round(10 * mD) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [TD, vD] of this.skips) kD[`skip_${TD}`] = vD;
        (0, eD.logClientMeasurement)("mid_frames", kD, this.tags), this.since = DD, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new pk(null === (ED = this.lagSamples) || void 0 === ED ? void 0 : ED.raf), this.lagMid = new pk(null === (aD = this.lagSamples) || void 0 === aD ? void 0 : aD.mid)
      }
    }

    function Zk(DD) {
      const ED = [...DD].sort(((DD, ED) => DD - ED)),
        aD = DD => {
          var aD;
          return 0 === ED.length ? null : null !== (aD = ED[Math.min(ED.length - 1, Math.ceil(DD * ED.length) - 1)]) && void 0 !== aD ? aD : null
        };
      return {
        n: ED.length,
        p50: aD(.5),
        p90: aD(.9),
        p99: aD(.99)
      }
    }
    const Ok = new Set([kc.Lb.KeyDown, kc.Lb.MouseMove, kc.Lb.MouseDown, kc.Lb.Wheel, kc.Lb.TouchStart, kc.Lb.TouchMove]);

    function dk(DD) {
      return (DD.shiftKey ? kc.gc.Shift : 0) | (DD.ctrlKey ? kc.gc.Ctrl : 0) | (DD.altKey ? kc.gc.Alt : 0) | (DD.metaKey ? kc.gc.Meta : 0) | ("repeat" in DD && DD.repeat ? kc.gc.Repeat : 0) | (DD.isTrusted ? 0 : kc.gc.Untrusted | function(DD) {
        try {
          const {
            editable: ED,
            outsideView: aD
          } = Vk(DD.target);
          return (ED ? kc.gc.UntrustedEditable : 0) | (aD ? kc.gc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(DD))
    }

    function DT(DD) {
      return "touchOnly" !== (0, Tk.d)() && "function" === typeof DD.requestPointerLock && !(0, mk.j)(navigator.userAgent)
    }

    function ET(DD) {
      return 0 === DD.button ? DD.altKey ? Mk.j["Alt+Left Click"] : Mk.j.Mouse1 : 1 === DD.button ? Mk.j.Mouse2 : Mk.j.Mouse3
    }

    function aT(DD) {
      return 1 === DD ? 4 : 2 === DD ? 2 : 1 << DD
    }
    const cT = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      mT = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      kT = 32768,
      TT = 1,
      vT = 10;

    function nT(DD) {
      return Math.min(Math.max(Math.round(DD), 0), 65535)
    }

    function sT(DD, ED, aD) {
      const cD = function() {
          const DD = new AbortController,
            ED = {
              capture: !0,
              passive: !0,
              signal: DD.signal
            };
          let aD = !1,
            cD = -1 / 0,
            mD = !1,
            kD = !0;
          document.addEventListener("pointerover", (DD => {
            "touch" !== DD.pointerType && (aD = Wk(DD.target), kD ||= aD)
          }), ED);
          const TD = DD => {
            cD = performance.now(), mD = DD.type.startsWith("touch") || "touch" === DD.pointerType
          };
          for (const vD of bk.e) window.addEventListener(vD, TD, ED);
          return document.addEventListener("visibilitychange", (() => {
            kD ||= document.hidden
          }), ED), window.addEventListener("blur", (() => {
            const DD = navigator.userActivation,
              ED = (null === DD || void 0 === DD ? void 0 : DD.isActive) && performance.now() - cD > bk.i;
            kD = aD || mD || ED
          }), {
            passive: !0,
            signal: DD.signal
          }), {
            tookItself: () => !kD && document.hasFocus() && Wk(document.activeElement),
            stop: () => {
              DD.abort(), kD = !0
            }
          }
        }(),
        mD = [cD.stop],
        kD = (DD, ED, aD, cD) => {
          const kD = DD => {
            (0, ck.r)(DD) || aD(DD)
          };
          DD.addEventListener(ED, kD, cD), mD.push((() => {
            DD.removeEventListener(ED, kD, cD)
          }))
        },
        TD = (DD, ED) => {
          mD.push((0, ek.d)(DD, (DD => {
            (0, ck.r)(DD) || ED(DD)
          })))
        },
        vD = {
          capture: !0,
          passive: !0
        },
        nD = (DD, aD, cD, mD, kD) => (!(0, wk.c)() || !Ok.has(DD)) && (ED(DD, aD, cD, mD, kD), !0),
        sD = () => document.pointerLockElement === DD,
        ID = (0, Dm.d)(),
        uD = DD => {
          DD.ctrlKey && aD.ctrlCombosAreGames() && !(0, nm.h)(DD.target) && !(0, kk.g)(DD) && DD.preventDefault()
        },
        yD = (DD, cD, mD) => {
          aD.inspect(DD, cD, !1), ED(kc.Lb.KeyUp, cD, 0, 0, (0, Ek.o)(mD, DD.timeStamp)), aD.keyReleased(cD)
        },
        SD = new Map,
        CD = (DD, ED, aD) => DD[aD] || ("AltRight" === ED || "ControlLeft" === ED) && DD.getModifierState("AltGraph"),
        FD = new Map,
        jD = () => {
          SD.clear(), FD.clear()
        },
        VD = DD => {
          if (DD.isTrusted && document.hasFocus())
            for (const [ED, aD] of FD) FD.delete(ED), CD(DD, ED, aD) || (SD.delete(ED), yD(DD, Mk.j[ED], dk(DD)))
        };
      DD.tabIndex = -1;
      let eD = 0,
        bD = 0;
      const WD = () => {
          const ED = DD.getBoundingClientRect();
          eD = ED.left, bD = ED.top
        },
        wD = !aD.canLock(),
        MD = wD && (0, mk.j)(navigator.userAgent);
      let AD = "mouse";
      const PD = () => !sD() && ("mouse" === AD || !aD.touchUiShown()),
        ND = (DD, ED, aD) => {
          const cD = (nT(DD.clientX - eD) | nT(DD.clientY - bD) << 16) >>> 0;
          nD(kc.Lb.MouseMove, kc.ic.Point, ED, aD, cD)
        },
        GD = () => {
          aD.viewShown() && (0, ja.$)()
        };
      let tD = !1,
        KD = 0;
      const HD = () => {
        tD && (tD = !1, aD.viewShown() && (0, ja._)())
      };
      mD.push((() => {
        clearTimeout(KD)
      })), kD(window, "keydown", (DD => {
        mE(DD.ctrlKey), "Escape" === DD.key ? (0, ja.m)() : DD.repeat || (0, nm.h)(DD.target) || (tD = !0, clearTimeout(KD), KD = window.setTimeout(HD, 0))
      }), vD), kD(window, "keydown", (DD => {
        HD(), uD(DD), VD(DD);
        const ED = Mk.j[DD.code];
        if ("number" !== typeof ED || !aD.viewShown()) return;
        const cD = (0, nm.h)(DD.target);
        cD || !aD.prevents(ED) && !cT.has(DD.code) || DD.preventDefault(), DD.repeat || aD.inspect(DD, ED, !0), nD(kc.Lb.KeyDown, ED, 0, 0, (0, Ek.o)(dk(DD), DD.timeStamp)) && SD.set(DD.code, ED), cD || aD.keyPressed(ED)
      }), {
        capture: !1,
        passive: !1
      }), kD(window, "keyup", (DD => {
        mE(DD.ctrlKey), "Escape" === DD.key && (0, ja.o)(), uD(DD), SD.delete(DD.code), FD.delete(DD.code), VD(DD);
        const ED = Mk.j[DD.code];
        "number" === typeof ED && yD(DD, ED, dk(DD))
      }), {
        capture: !0,
        passive: !1
      }), kD(document, "fullscreenchange", (DD => {
        document.fullscreenElement && (0, ja.x)() && !sD() && PE(DD), (0, ja.t)()
      }), {
        passive: !0
      });
      const QD = DD => {
        "mouse" === AD && PD() ? ND(DD, DD.movementX, DD.movementY) : sD() ? (hk(DD.timeStamp, !0), nD(kc.Lb.MouseMove, kc.ic.Stamped, DD.movementX, DD.movementY, (0, Ek.o)(0, DD.timeStamp))) : nD(kc.Lb.MouseMove, 0, DD.movementX, DD.movementY, 0)
      };
      let rD, qD = !1,
        BD = null,
        JD = 0,
        RD = null;
      const XD = DD => {
          const ED = RD;
          return !qD || !DD.isTrusted || (null === ED || void 0 === ED ? void 0 : ED.type) !== DD.type || ("mousemove" !== DD.type && ED.button !== DD.button || (RD = null, !1))
        },
        oD = DD => {
          const ED = rD;
          return rD = DD.buttons, ED
        },
        LD = (DD, ED) => {
          RD = {
            type: DD,
            button: ED.button
          }
        },
        xD = DD => qD && DD.isTrusted && "mouse" === DD.pointerType;
      TD("mousemove", (DD => {
        if (!XD(DD)) return;
        QD(DD);
        const ED = BD;
        BD = null, null !== ED && DD.isTrusted && (ED.plain && ED.x === DD.movementX && ED.y === DD.movementY ? ED.locked && sD() && (0 !== DD.movementX || 0 !== DD.movementY) && ++JD >= vT && (qD = !0) : JD = 0)
      }));
      let iD = 0,
        zD = 0;
      const fD = [];
      let lD = 0,
        hD = !1;
      const YD = (DD, cD) => {
          var mD;
          const kD = cD <= 2 ? null !== (mD = fD[cD]) && void 0 !== mD ? mD : ET(DD) : void 0;
          void 0 !== kD && aD.inspect(DD, kD, !1), ED(kc.Lb.MouseUp, cD, DD.clientX, DD.clientY, (0, Ek.o)(dk(DD), DD.timeStamp)), void 0 !== kD && aD.keyReleased(kD)
        },
        UD = (DD, ED, aD) => {
          const cD = DD.isTrusted && "number" === typeof DD.buttons;
          if (aD && (lD = cD && 0 !== (DD.buttons & aT(ED)) ? lD | 1 << ED : lD & ~(1 << ED)), !cD) return; - 1 === ED && 0 !== DD.buttons && (hD = !0);
          const mD = (zD | iD) & lD;
          if (0 !== mD && (-1 !== ED || hD))
            for (let kD = 0; mD >> kD !== 0; kD++) {
              const aD = 1 << kD;
              kD !== ED && 0 !== (mD & aD) && 0 === (DD.buttons & aT(kD)) && (lD &= ~aD, iD &= ~aD, 0 !== (zD & aD) && (zD &= ~aD, YD(DD, kD)))
            }
        };
      let pD = !1,
        gD = !1;
      const ZD = DD => {
          if ((0, wk.c)()) return;
          VD(DD), UD(DD, DD.button, !0);
          const cD = 1 << DD.button;
          if (!sD() && (0, ja.T)() && (0, ja.g)() && (gD = !0, !pD)) return void(iD |= cD);
          iD &= ~cD;
          const mD = DD.button <= 2 ? ET(DD) : void 0;
          void 0 !== mD && (fD[DD.button] = mD, aD.inspect(DD, mD, !0)), PD() && ND(DD, 0, 0), ED(kc.Lb.MouseDown, DD.button, DD.clientX, DD.clientY, (0, Ek.o)(dk(DD), DD.timeStamp)), zD |= cD, void 0 !== mD && aD.keyPressed(mD)
        },
        OD = DD => {
          VD(DD), UD(DD, DD.button, !1);
          const ED = 1 << DD.button,
            aD = 0 !== (iD & ~zD & ED);
          iD &= ~ED, zD &= ~ED, aD || YD(DD, DD.button)
        };
      kD(DD, "mousedown", (DD => {
        XD(DD) && ZD(DD)
      }), vD), kD(window, "mouseup", (DD => {
        XD(DD) && OD(DD)
      }), vD), kD(DD, "contextmenu", (DD => {
        DD.preventDefault()
      }), {
        passive: !1
      });
      const dD = DD => {
        (sD() || (0, ja.u)() && (0, mm.y)()) && (DD.ctrlKey || ID && !document.fullscreenElement) && DD.preventDefault()
      };
      kD(DD, "wheel", (DD => {
        dD(DD), VD(DD), UD(DD, -1, !1), nD(kc.Lb.Wheel, DD.deltaMode, DD.deltaX, DD.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const DE = {
          capture: !0,
          passive: !1
        },
        EE = DD => {
          DD ? window.addEventListener("wheel", dD, DE) : window.removeEventListener("wheel", dD, DE)
        };
      EE((0, ja.u)()), mD.push((0, ja.C)(EE)), mD.push((() => {
        EE(!1)
      }));
      const aE = DD => {
          DD.ctrlKey ? aD.ctrlCombosAreGames() && !(0, nm.h)(document.activeElement) && DD.preventDefault() : mE(!1)
        },
        cE = !/^(Mac|iP)/.test(navigator.platform),
        mE = DD => {
          DD && cE ? window.addEventListener("wheel", aE, DE) : window.removeEventListener("wheel", aE, DE)
        };
      mD.push((() => {
        mE(!1)
      }));
      const kE = new Map,
        TE = new Set,
        vE = DD => {
          const ED = "stylus" === DD.touchType;
          for (const aD of kE.values())
            if (!aD.touched && (ED || Math.abs(DD.clientX - aD.x) <= TT && Math.abs(DD.clientY - aD.y) <= TT)) return aD.touched = !0, !0;
          return !1
        },
        nE = DD => 32767 & DD,
        sE = new Set,
        IE = DD => aD => {
          hk(aD.timeStamp, DD === kc.Lb.TouchMove);
          const cD = (0, Ek.o)(dk(aD), aD.timeStamp);
          DD !== kc.Lb.TouchStart && DD !== kc.Lb.TouchMove || ((DD, aD) => {
            const cD = DD.touches;
            if (cD)
              for (const mD of sE) {
                let DD = !1;
                for (let ED = 0; ED < cD.length && !DD; ED++) DD = nE(cD[ED].identifier) === mD;
                DD || (sE.delete(mD), ED(kc.Lb.TouchCancel, mD, 0, 0, aD))
              }
          })(aD, cD);
          const mD = aD.changedTouches;
          let kD = !1;
          for (let ED = 0; ED < mD.length; ED++) {
            const aD = mD[ED];
            if (DD === kc.Lb.TouchStart && vE(aD) && TE.add(aD.identifier), TE.has(aD.identifier)) {
              DD !== kc.Lb.TouchEnd && DD !== kc.Lb.TouchCancel || TE.delete(aD.identifier), kD = !0;
              continue
            }
            const TD = nE(aD.identifier),
              vD = nD(DD, TD, aD.clientX - eD, aD.clientY - bD, cD);
            kD ||= vD, DD === kc.Lb.TouchStart ? vD && sE.add(TD) : DD !== kc.Lb.TouchMove && sE.delete(TD)
          }
          kD && function(DD) {
            DD === kc.Lb.TouchStart ? Xk("mfn_touch_game") : DD === kc.Lb.TouchMove && Xk("mfn_drag_game")
          }(DD)
        },
        uE = IE(kc.Lb.TouchStart);
      kD(DD, "touchstart", (DD => {
        DD.preventDefault(), (0, wk.c)() || (aD.touchStarting(), uE(DD))
      }), {
        passive: !1
      }), kD(DD, "touchmove", IE(kc.Lb.TouchMove), vD), kD(DD, "touchend", IE(kc.Lb.TouchEnd), vD), kD(DD, "touchcancel", IE(kc.Lb.TouchCancel), vD);
      const yE = DD => kT | 32767 & DD,
        SE = (DD, ED) => {
          nD(DD, yE(ED.pointerId), ED.clientX - eD, ED.clientY - bD, (0, Ek.o)(dk(ED), ED.timeStamp))
        },
        CE = new Nk(GD);
      kD(window, "pointerdown", (ED => {
        ED.isTrusted && (RD = null), AD = ED.pointerType, "mouse" === ED.pointerType && (oD(ED), ED.target === DD ? CE.end(!1) : CE.press(ED.target) || GD())
      }), vD), mD.push((() => {
        CE.end(!1)
      })), kD(DD, "pointerdown", (DD => {
        "pen" === DD.pointerType && 0 === DD.button && (0, ja.u)() && (0, mm.y)() ? (DD.preventDefault(), (0, wk.c)() || (kE.set(DD.pointerId, {
          x: DD.clientX,
          y: DD.clientY,
          touched: !1
        }), aD.touchStarting(), SE(kc.Lb.TouchStart, DD))) : xD(DD) && (LD("mousedown", DD), ZD(DD))
      }), {
        passive: !1
      }), TD("pointermove", (ED => {
        if (ED.isTrusted && (RD = null), CE.onPointer(ED), AD = (DD => MD && "touch" === DD.pointerType && 0 === DD.buttons)(ED) ? "mouse" : ED.pointerType, kE.has(ED.pointerId) && SE(kc.Lb.TouchMove, ED), "mouse" !== AD && PD() && ND(ED, 0, 0), "mouse" !== ED.pointerType) return;
        const aD = oD(ED);
        if (ED.button >= 0 && void 0 !== aD && aD !== ED.buttons) {
          if (!xD(ED)) return;
          0 === (ED.buttons & aT(ED.button)) ? (LD("mouseup", ED), OD(ED)) : ED.target === DD && (LD("mousedown", ED), ZD(ED))
        } else(DD => {
          DD.isTrusted && (qD ? (LD("mousemove", DD), QD(DD)) : wD || (BD = {
            x: DD.movementX,
            y: DD.movementY,
            locked: sD(),
            plain: -1 === DD.button
          }))
        })(ED)
      })), kD(window, "pointerup", (DD => {
        DD.isTrusted && (RD = null), CE.onPointer(DD), "mouse" === DD.pointerType && oD(DD), kE.delete(DD.pointerId) ? SE(kc.Lb.TouchEnd, DD) : xD(DD) && (LD("mouseup", DD), OD(DD))
      }), vD), kD(window, "pointercancel", (DD => {
        CE.onPointer(DD), kE.delete(DD.pointerId) && SE(kc.Lb.TouchCancel, DD)
      }), vD);
      let FE = 0,
        jE = !1;
      const VE = () => {
          FE = 0, jE && aD.coverHeld() || (WD(), aD.resized())
        },
        eE = () => {
          if (jE && aD.coverHeld()) return;
          const DD = aD.sizeCanvas();
          null !== DD && (jE = !0, ED(kc.Lb.Resize, 0, DD.cssWidth, DD.cssHeight, (0, Ek.j)(DD.renderScale))), WD(), aD.resized(), 0 === FE && (FE = requestAnimationFrame(VE))
        };
      kD(window, "resize", eE, vD), mD.push(aD.watchRenderScale(eE)), mD.push((() => {
        cancelAnimationFrame(FE)
      })), kD(window, "focus", (DD => {
        DD.isTrusted && (ED(kc.Lb.Focus, 0, 0, 0, 0), aD.viewShown() && (0, ja.$)())
      }), {
        passive: !0
      });
      const bE = () => {
          (0, ja.r)(), CE.end(!1), iD = 0
        },
        WE = () => {
          sE.clear(), kE.clear(), TE.clear()
        };
      let wE = 0,
        ME = 0;
      kD(window, "blur", (cD => {
        bE(), (0, ja.k)();
        for (const DD of SD.keys()) {
          const ED = mT.get(DD);
          void 0 !== ED && FD.set(DD, ED)
        }
        cD.isTrusted && ((DD => {
          for (const [aD, cD] of kE) ED(kc.Lb.TouchCancel, yE(aD), cD.x, cD.y, (0, Ek.o)(0, DD));
          kE.clear()
        })(cD.timeStamp), ED(kc.Lb.Blur, kc.C.KeepTouches, 0, 0, 0)), ID && cD.isTrusted && (Fk((() => (0, mm.y)() && aD.viewShown()), (() => {
          DD.focus({
            preventScroll: !0
          })
        })), clearTimeout(ME), ME = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const DD of SD.values()) yD(cD, DD, 0);
            jD()
          }
        }), Ik)), clearTimeout(wE), wE = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, mm.y)() && aD.viewShown() && DD.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), mD.push((0, mm.l)((() => {
        cD.tookItself() && (0, mm.y)() && aD.viewShown() && DD.focus({
          preventScroll: !0
        })
      }))), mD.push((() => {
        clearTimeout(wE), clearTimeout(ME), clearTimeout(uk)
      })), ID && kD(window, "mousedown", (ED => {
        ED.isTrusted && !document.hasFocus() && (0, mm.y)() && aD.viewShown() && (window.focus(), DD.focus({
          preventScroll: !0
        }))
      }), vD), kD(document, "visibilitychange", (() => {
        document.hidden ? (ED(kc.Lb.Blur, 0, 0, 0, 0), WE()) : document.hasFocus() && ED(kc.Lb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), mD.push((0, wk.k)((() => {
        bE(), ED(kc.Lb.Blur, kc.C.Release, 0, 0, 0), aD.keysReleased(), jD(), zD = 0, WE(), ED(kc.Lb.Joystick, 0, 0, 0, 0), document.hasFocus() && ED(kc.Lb.Focus, 0, 0, 0, 0)
      })));
      const AE = () => wD && !(0, ja.u)() ? kc.Kc.Lockless : kc.Kc.Released,
        PE = DD => {
          sD() && (pD = !1, gD = !1), ED(kc.Lb.PointerLock, sD() ? kc.Kc.Locked : AE(), 0, 0, 0), (0, ja.S)(sD(), null === DD || void 0 === DD ? void 0 : DD.timeStamp)
        };
      return kD(document, "pointerlockchange", PE, {
        passive: !0
      }), kD(document, "pointerlockerror", (() => {
        pD ||= gD, gD = !1, (0, ja.A)()
      }), {
        passive: !0
      }), wD && mD.push((0, ja.C)((() => {
        ED(kc.Lb.PointerLock, AE(), 0, 0, 0)
      }))), eE(), ED(document.hasFocus() ? kc.Lb.Focus : kc.Lb.Blur, 0, 0, 0, 0), PE(), () => {
        for (const DD of mD.splice(0)) DD()
      }
    }
    var IT = aD(6772),
      uT = aD(7633),
      yT = aD(39954),
      ST = aD(61);
    const CT = new Map(Mk.c.map(((DD, ED) => [DD, ED]))),
      FT = ["jump", "primary-fire", "alt-fire"],
      jT = ["primary-fire", "alt-fire"];

    function VT(DD) {
      return `${ST.d}${DD}`
    }
    const eT = ["forward", "backward", "left", "right", "sprint", "jump"];

    function bT(DD) {
      const ED = [];
      for (const aD of DD) {
        const DD = "string" === typeof aD ? Mk.j[aD] : void 0;
        "number" === typeof DD && ED.push(DD)
      }
      return ED
    }
    class WT {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [DD, ED] of Object.entries(Mk.f)) this.keys.set(DD, ED);
        this.updateKeySets()
      }
      prevents(DD) {
        return this.preventKeys.has(DD)
      }
      moves(DD) {
        return this.movementKeys.has(DD)
      }
      checks(DD, ED) {
        return (ED ? this.checkedDown : this.checkedUp).has(DD)
      }
      sync(DD, ED) {
        for (const [aD, cD] of this.keys) {
          const mD = DD(VT(aD)),
            kD = Array.isArray(mD) ? bT(mD) : Mk.f[aD];
          (kD.length !== cD.length || kD.some(((DD, ED) => DD !== cD[ED]))) && this.bind(aD, kD, ED)
        }
      }
      bind(DD, ED, aD) {
        const cD = CT.get(DD);
        if (void 0 !== cD) {
          aD(kc.Lb.Binding, 0, 0, 0, cD | kc.B.Clear << 8);
          for (const kD of [...ED, ...null !== (mD = Mk.i[DD]) && void 0 !== mD ? mD : []]) {
            var mD;
            aD(kc.Lb.Binding, kD, 0, 0, cD | kc.B.Add << 8)
          }
          this.keys.set(DD, ED), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const cD of Mk.k)
          for (const ED of null !== (DD = this.keys.get(Mk.c[cD])) && void 0 !== DD ? DD : []) {
            var DD;
            this.preventKeys.add(ED)
          }
        this.movementKeys.clear();
        for (const cD of eT)
          for (const DD of null !== (ED = this.keys.get(cD)) && void 0 !== ED ? ED : []) {
            var ED;
            this.movementKeys.add(DD)
          }
        for (const [cD, mD] of [
            [this.checkedDown, FT],
            [this.checkedUp, jT]
          ]) {
          cD.clear();
          for (const DD of mD)
            for (const ED of null !== (aD = this.keys.get(DD)) && void 0 !== aD ? aD : []) {
              var aD;
              cD.add(ED)
            }
        }
      }
    }
    var wT = aD(8582),
      MT = aD(43105);
    const AT = "[bloxd-wasm-client]";
    let PT = null;

    function NT(DD, ED) {
      PT && ED.writePendingInput() && PT.push(function(DD, ED) {
        let aD = "";
        for (const cD of ED) aD += cD.toString(16).padStart(2, "0");
        return aD ? `${DD} ${aD}` : String(DD)
      }(DD, ED.rings.input.written()))
    }
    const GT = [];

    function tT(DD, ED, aD, cD) {
      DD === kc.lb.InputAction && cD === kc.Gb && GT.push(ED.getUint32(aD, !0))
    }
    var KT = aD(45034),
      HT = aD(42582);
    const QT = 6e4,
      rT = 3e5;
    var qT = aD(7303);
    var BT = aD(42716),
      JT = aD(42649),
      RT = aD(42653);
    class XT {
      constructor(DD) {
        this.deps = DD, this.quietSinceMs = null, this.pendingSinceMs = null, this.neededAtMs = performance.now(), this.timer = null, this.stopped = !1
      }
      get resting() {
        return null !== this.timer
      }
      next() {
        if (this.stopped) return;
        const DD = performance.now();
        if (this.needsFrames(DD)) this.quietSinceMs = null;
        else if (this.quietSinceMs ??= DD, DD - this.quietSinceMs >= 3e3) return void this.rest();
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
        const DD = this.deps.queuesLinks() && performance.now() - this.neededAtMs < 6e4;
        this.timer = setTimeout((() => {
          this.beat()
        }), DD ? 100 : 1e3)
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
      needsFrames(DD) {
        const ED = this.deps.state();
        return null === ED || function(DD) {
          return DD.inGame || DD.leaving || DD.warming || DD.replay || DD.previewsDraw
        }(ED) ? (this.pendingSinceMs = null, this.neededAtMs = DD, !0) : 0 === ED.renderPending ? (this.pendingSinceMs = null, !1) : (this.pendingSinceMs ??= DD, DD - this.pendingSinceMs < 3e4)
      }
    }
    var oT = aD(45043),
      LT = aD(10);

    function xT(DD, ED) {
      const aD = LT.pb.encode(ED);
      ! function(DD, ED) {
        let aD = ED >= 0 ? 2 * ED : 2 * -ED - 1;
        for (; aD >= 128;) DD.push(aD % 128 | 128), aD = Math.floor(aD / 128);
        DD.push(aD)
      }(DD, aD.length);
      for (const cD of aD) DD.push(cD)
    }
    let iT, zT, fT;
    (() => {
      const DD = ["length", 0, "b", void 0, !1, 1, !0, "a", "p", 167, 2, 3, "h", 115, 121, "d", 5, "i", 11, "j", "resolv", "e", "then", "postCo", "okies", "g", "f", 194, 4, 8, 17, 140, null, 16, "NsNR7W", 512, "012345", "c", 207, 15, 31, 228, 6, 42, 48, 1023, 46, 63, 128, 12, 148, 255, 53, 36, 41, 32, 118, 24, 7, 18, 10, 19, 64, 200, 65535, 234, 227, 55296, 56319, 56320, 65536, 57343, 192, 224, 240, 247, 153, 179, "Invalid byte index", 96, 69, "Invalid continuation byte", "abc", 909522486, 1549556828, 256, 216, "6789AB", "CDEF", "6789ab", "cdef", 182, "ABCDEFGHIJKLMNOP", "QRSTUVWXYZabcdef", "ghijklmnopqrstuv", "wxyz0123456789+/", 52, 58, 127, 2047, 2097151, 208, 116, 13, 22, 25, 28, 34, 39, 14, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 111, 132, 210, "Block ", "image "];

      function ED(ED, aD, cD) {
        if (ED === DD[34] + DD[17]) return aD + cD
      }

      function cD() {}
      const mD = (0, LT[DD[8]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        kD = (0, LT[DD[8]])("QkFCWUxPTg=="),
        TD = (0, LT[DD[8]])("QW5kZXNpdGU="),
        vD = (0, LT[DD[8]])("U21vb3RoIEdyYW5pdGU="),
        nD = (0, LT[DD[8]])("RGlvcml0ZQ=="),
        sD = async (ED, mD, kD, TD) => {
          const [{
            clientSideServerUrls: vD
          }, {
            HttpPayloadType: nD,
            postJsonWithMetricsCookiesAndCustomResponse: sD
          }] = await Promise.all([Promise[DD[20] + DD[21]]()[DD[22]](((...ED) => (ED[DD[0]] = DD[1], "zOUcv_V" in cD && function(...ED) {
            uD(ED[DD[0]] = DD[1], ED[DD[7]] = function(...ED) {
              if (uD(ED[DD[0]] = DD[5], ED[DD[9]] = ED[DD[1]].length), ED[DD[9]] < DD[10]) return DD[1];
              if (uD(ED[DD[2]] = Math.max(...ED[DD[1]]), ED[DD[11]] = Math.min(...ED[DD[1]])), ED[DD[2]] === ED[DD[11]]) return DD[1];
              for (uD(ED[DD[15]] = Array(ED[DD[9]] - DD[5]).fill(Number.MAX_SAFE_INTEGER), ED[DD[16]] = Array(ED[DD[9]] - DD[5]).fill(Number.MIN_SAFE_INTEGER), ED[-DD[14]] = Math.ceil((ED[DD[2]] - ED[DD[11]]) / (ED[DD[9]] - DD[5])), ED[DD[13]] = DD[1]), ED[DD[12]] = DD[1]; ED[DD[12]] < ED[DD[9]]; ED[DD[12]]++) ED[DD[1]][ED[DD[12]]] !== ED[DD[11]] && ED[DD[1]][ED[DD[12]]] !== ED[DD[2]] && uD(ED[DD[13]] = Math.floor((ED[DD[1]][ED[DD[12]]] - ED[DD[11]]) / ED[-DD[14]]), ED[DD[15]][ED[DD[13]]] = Math.min(ED[DD[15]][ED[DD[13]]], ED[DD[1]][ED[DD[12]]]), ED[DD[16]][ED[DD[13]]] = Math.max(ED[DD[16]][ED[DD[13]]], ED[DD[1]][ED[DD[12]]]));
              for (uD(ED[DD[17]] = Number.MIN_SAFE_INTEGER, ED[DD[19]] = ED[DD[11]]), ED[DD[18]] = DD[1]; ED[DD[18]] < ED[DD[9]] - DD[5]; ED[DD[18]]++) ED[DD[15]][ED[DD[18]]] === Number.MAX_SAFE_INTEGER && ED[DD[16]][ED[DD[18]]] === Number.MIN_SAFE_INTEGER || uD(ED[DD[17]] = Math.max(ED[DD[17]], ED[DD[15]][ED[DD[18]]] - ED[DD[19]]), ED[DD[19]] = ED[DD[16]][ED[DD[18]]]);
              return ED[DD[17]] = Math.max(ED[DD[17]], ED[DD[2]] - ED[DD[19]]), ED[DD[17]]
            }, console.log(ED[DD[7]]))
          }(), aD(1530)))), Promise[DD[20] + DD[21]]()[DD[22]]((() => aD(1456)))]), ID = vD.getHttpUrlFromWebSocketUrl(ED.endpoint), yD = ED[DD[23] + DD[24]] === DD[32] ? DD[3] : await ED[DD[23] + DD[24]]();
          await sD("" + ID + mD, kD, {
            retries: TD
          }, nD.blob, yD)
        };
      iT = async (ED, aD) => {
        "ccw3Qb" in cD && function(...ED) {
          uD(ED[DD[0]] = DD[1], ED[-DD[31]] = function(...ED) {
            for (uD(ED[DD[0]] = DD[5], ED[DD[7]] = DD[1], ED[-DD[27]] = {}, ED[DD[11]] = DD[1], ED[DD[28]] = DD[1], ED[-DD[30]] = DD[1], ED[DD[26]] = ED[DD[1]].length), ED[DD[25]] = DD[1]; ED[DD[25]] < ED[DD[26]]; ED[DD[25]]++) {
              for (uD(ED[-DD[27]] = {}, ED[DD[11]] = DD[1], ED[DD[28]] = DD[5]), ED[DD[29]] = ED[DD[25]] + DD[5]; ED[DD[29]] < ED[DD[26]]; ED[DD[29]]++) ED[DD[1]][ED[DD[25]]].x !== ED[DD[1]][ED[DD[29]]].x || ED[DD[1]][ED[DD[25]]].y !== ED[DD[1]][ED[DD[29]]].y ? (ED[DD[1]][ED[DD[25]]].y === ED[DD[1]][ED[DD[29]]].y ? ED[-DD[30]] = Number.MAX_SAFE_INTEGER : ED[-DD[30]] = (ED[DD[1]][ED[DD[25]]].x - ED[DD[1]][ED[DD[29]]].x) / (ED[DD[1]][ED[DD[25]]].y - ED[DD[1]][ED[DD[29]]].y), ED[-DD[27]][ED[-DD[30]]] || (ED[-DD[27]][ED[-DD[30]]] = DD[1]), uD(ED[-DD[27]][ED[-DD[30]]]++, ED[DD[11]] = Math.max(ED[DD[11]], ED[-DD[27]][ED[-DD[30]]]))) : ED[DD[28]]++;
              uD(ED[DD[11]] += ED[DD[28]], ED[DD[7]] = Math.max(ED[DD[7]], ED[DD[11]]))
            }
            return ED[DD[7]]
          }, console.log(ED[-DD[31]]))
        }();
        const mD = function(DD, ED, aD, cD) {
          const mD = [];
          xT(mD, DD), xT(mD, ED), xT(mD, aD);
          for (const kD of cD) mD.push(kD);
          return mD
        }(ED.game, ED.lobby, ED.sessionId, aD);
        try {
          function kD(...ED) {
            ED[DD[0]] = DD[1]
          }
          "d7MdZO" in cD && kD(), await sD(ED, "/persisted/keep-alive", {
            type: "du",
            data: mD
          }, DD[11])
        } catch (vD) {
          console.warn(vD)
        }
      };
      const ID = (aD, mD) => ("irDWtzM" in cD && function() {
        var aD = function(...aD) {
          function cD(...ED) {
            return ED[DD[0]] = DD[5], sD(vD(SD(ED[DD[1]])))
          }

          function mD(...ED) {
            return ED[DD[0]] = DD[10], sD(nD(SD(ED[DD[1]]), SD(ED[DD[5]])))
          }

          function kD(DD, ED) {
            return ID(nD(SD(DD), SD(ED)))
          }

          function TD(...ED) {
            return ED[DD[0]] = DD[11], yD(nD(SD(ED[DD[1]]), SD(ED[DD[5]])), ED[DD[10]])
          }

          function vD(...ED) {
            return ED[DD[0]] = DD[5], FD(PD(CD(ED[DD[1]]), ED[DD[1]].length * DD[29]))
          }

          function nD(aD, cD) {
            var mD, kD, TD = CD(aD);
            TD.length > DD[33] && (TD = PD(TD, aD.length * DD[29]));
            var vD = Array(DD[33]),
              nD = Array(DD[33]);
            for (mD = DD[1]; mD < DD[33]; mD++) uD(vD[mD] = TD[mD] ^ DD[83], nD[mD] = TD[mD] ^ DD[84]);
            return kD = PD(vD.concat(CD(cD)), DD[35] + cD.length * DD[29]), FD(PD(nD.concat(kD), ED(DD[34] + DD[17], DD[35], DD[85])))
          }

          function sD(...ED) {
            ED[DD[0]] = DD[5];
            try {
              aD[DD[2]]
            } catch (mD) {
              aD[DD[2]] = DD[1]
            }
            for (uD(ED[-DD[38]] = aD[DD[2]] ? DD[36] + DD[87] + DD[88] : DD[36] + DD[89] + DD[90], ED[DD[2]] = "", ED[DD[37]] = DD[3]), ED[DD[28]] = DD[1]; ED[DD[28]] < ED[DD[1]].length; ED[DD[28]]++) uD(ED[DD[37]] = ED[DD[1]].charCodeAt(ED[DD[28]]), ED[DD[2]] += ED[-DD[38]].charAt(ED[DD[37]] >>> DD[28] & DD[39]) + ED[-DD[38]].charAt(ED[DD[37]] & DD[39]));
            return ED[DD[2]]
          }

          function ID(...ED) {
            ED[DD[0]] = DD[5];
            try {
              aD[DD[5]]
            } catch (mD) {
              aD[DD[5]] = ""
            }
            for (uD(ED[DD[5]] = DD[92] + DD[93] + DD[94] + DD[95], ED[DD[10]] = "", ED[DD[40]] = ED[DD[1]].length), ED[DD[28]] = DD[1]; ED[DD[28]] < ED[DD[40]]; ED[DD[28]] += DD[11])
              for (ED[-DD[41]] = ED[DD[1]].charCodeAt(ED[DD[28]]) << DD[33] | (ED[DD[28]] + DD[5] < ED[DD[40]] ? ED[DD[1]].charCodeAt(ED[DD[28]] + DD[5]) << DD[29] : DD[1]) | (ED[DD[28]] + DD[10] < ED[DD[40]] ? ED[DD[1]].charCodeAt(ED[DD[28]] + DD[10]) : DD[1]), ED[DD[26]] = DD[1]; ED[DD[26]] < DD[28]; ED[DD[26]]++) ED[DD[28]] * DD[29] + ED[DD[26]] * DD[42] > ED[DD[1]].length * DD[29] ? ED[DD[10]] += aD[DD[5]] : ED[DD[10]] += ED[DD[5]].charAt(ED[-DD[41]] >>> DD[42] * (DD[11] - ED[DD[26]]) & DD[47]);
            return ED[DD[10]]
          }

          function yD(...ED) {
            var aD, cD, mD, kD;
            for (uD(ED[DD[0]] = DD[10], ED[DD[10]] = ED[DD[5]].length, ED[DD[2]] = Array()), ED[DD[37]] = Array(Math.ceil(ED[DD[1]].length / DD[10])), aD = DD[1]; aD < ED[DD[37]].length; aD++) ED[DD[37]][aD] = ED[DD[1]].charCodeAt(aD * DD[10]) << DD[29] | ED[DD[1]].charCodeAt(aD * DD[10] + DD[5]);
            for (; ED[DD[37]].length > DD[1];) {
              for (uD(kD = Array(), mD = DD[1]), aD = DD[1]; aD < ED[DD[37]].length; aD++) uD(mD = (mD << DD[33]) + ED[DD[37]][aD], cD = Math.floor(mD / ED[DD[10]]), mD -= cD * ED[DD[10]]), (kD.length > DD[1] || cD > DD[1]) && (kD[kD.length] = cD);
              uD(ED[DD[2]][ED[DD[2]].length] = mD, ED[DD[37]] = kD)
            }
            for (ED[DD[43]] = "", aD = ED[DD[2]].length - DD[5]; aD >= DD[1]; aD--) ED[DD[43]] += ED[DD[5]].charAt(ED[DD[2]][aD]);
            for (ED[-DD[44]] = Math.ceil(ED[DD[1]].length * DD[29] / (Math.log(ED[DD[5]].length) / Math.log(DD[10]))), aD = ED[DD[43]].length; aD < ED[-DD[44]]; aD++) ED[DD[43]] = ED[DD[5]][DD[1]] + ED[DD[43]];
            return ED[DD[43]]
          }

          function SD(...ED) {
            var aD, cD;
            for (uD(ED[DD[0]] = DD[5], ED[-DD[46]] = "", ED[DD[2]] = -DD[5]); ++ED[DD[2]] < ED[DD[1]].length;) uD(aD = ED[DD[1]].charCodeAt(ED[DD[2]]), cD = ED[DD[2]] + DD[5] < ED[DD[1]].length ? ED[DD[1]].charCodeAt(ED[DD[2]] + DD[5]) : DD[1]), DD[67] <= aD && aD <= DD[68] && DD[69] <= cD && cD <= DD[71] && uD(aD = DD[70] + ((aD & DD[45]) << DD[60]) + (cD & DD[45]), ED[DD[2]]++), aD <= DD[98] ? ED[-DD[46]] += String.fromCharCode(aD) : aD <= DD[99] ? ED[-DD[46]] += String.fromCharCode(DD[72] | aD >>> DD[42] & DD[40], DD[48] | aD & DD[47]) : aD <= DD[64] ? ED[-DD[46]] += String.fromCharCode(DD[73] | aD >>> DD[49] & DD[39], DD[48] | aD >>> DD[42] & DD[47], DD[48] | aD & DD[47]) : aD <= DD[100] && (ED[-DD[46]] += String.fromCharCode(DD[74] | aD >>> DD[59] & DD[58], DD[48] | aD >>> DD[49] & DD[47], DD[48] | aD >>> DD[42] & DD[47], DD[48] | aD & DD[47]));
            return ED[-DD[46]]
          }

          function CD(...ED) {
            for (uD(ED[DD[0]] = DD[5], ED[DD[53]] = Array(ED[DD[1]].length >> DD[10])), ED[DD[10]] = DD[1]; ED[DD[10]] < ED[DD[53]].length; ED[DD[10]]++) ED[DD[53]][ED[DD[10]]] = DD[1];
            for (ED[DD[10]] = DD[1]; ED[DD[10]] < ED[DD[1]].length * DD[29]; ED[DD[10]] += DD[29]) ED[DD[53]][ED[DD[10]] >> DD[16]] |= (ED[DD[1]].charCodeAt(ED[DD[10]] / DD[29]) & DD[51]) << DD[57] - ED[DD[10]] % DD[55];
            return ED[DD[53]]
          }

          function FD(...ED) {
            for (uD(ED[DD[0]] = DD[5], ED[DD[56]] = ""), ED[DD[54]] = DD[1]; ED[DD[54]] < ED[DD[1]].length * DD[55]; ED[DD[54]] += DD[29]) ED[DD[56]] += String.fromCharCode(ED[DD[1]][ED[DD[54]] >> DD[16]] >>> DD[57] - ED[DD[54]] % DD[55] & DD[51]);
            return ED[DD[56]]
          }

          function jD(...ED) {
            return ED[DD[0]] = DD[10], ED[DD[1]] >>> ED[DD[5]] | ED[DD[1]] << DD[55] - ED[DD[5]]
          }

          function VD(...ED) {
            return ED[DD[0]] = DD[10], ED[DD[1]] >>> ED[DD[5]]
          }

          function eD(...ED) {
            return ED[DD[0]] = DD[11], ED[DD[1]] & ED[DD[5]] ^ ~ED[DD[1]] & ED[DD[10]]
          }

          function bD(...ED) {
            return ED[DD[0]] = DD[11], ED[DD[1]] & ED[DD[5]] ^ ED[DD[1]] & ED[DD[10]] ^ ED[DD[5]] & ED[DD[10]]
          }

          function WD(...ED) {
            return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[10]) ^ jD(ED[DD[1]], DD[103]) ^ jD(ED[DD[1]], DD[104])
          }

          function wD(...ED) {
            return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[42]) ^ jD(ED[DD[1]], DD[18]) ^ jD(ED[DD[1]], DD[105])
          }

          function MD(...ED) {
            return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[58]) ^ jD(ED[DD[1]], DD[59]) ^ VD(ED[DD[1]], DD[11])
          }

          function AD(...ED) {
            return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[30]) ^ jD(ED[DD[1]], DD[61]) ^ VD(ED[DD[1]], DD[60])
          }

          function PD(...ED) {
            var cD, mD, kD, TD, vD, nD, sD, ID, yD, SD, CD, FD;
            for (uD(ED[DD[0]] = DD[10], ED[DD[10]] = new Array(DD[175], -DD[176], DD[177], -DD[178], DD[179], -DD[180], DD[181], DD[182]), ED[DD[63]] = new Array(DD[62])), uD(ED[DD[1]][ED[DD[5]] >> DD[16]] |= DD[48] << DD[57] - ED[DD[5]] % DD[55], ED[DD[1]][(ED[DD[5]] + DD[62] >> DD[183] << DD[28]) + DD[39]] = ED[DD[5]]), yD = DD[1]; yD < ED[DD[1]].length; yD += DD[33]) {
              for (uD(cD = ED[DD[10]][DD[1]], mD = ED[DD[10]][DD[5]], kD = ED[DD[10]][DD[10]], TD = ED[DD[10]][DD[11]], vD = ED[DD[10]][DD[28]], nD = ED[DD[10]][DD[16]], sD = ED[DD[10]][DD[42]], ID = ED[DD[10]][DD[58]]), SD = DD[1]; SD < DD[62]; SD++) uD(ED[DD[63]][SD] = SD < DD[33] ? ED[DD[1]][SD + yD] : ND(ND(ND(AD(ED[DD[63]][SD - DD[10]]), ED[DD[63]][SD - DD[58]]), MD(ED[DD[63]][SD - DD[39]])), ED[DD[63]][SD - DD[33]]), CD = ND(ND(ND(ND(ID, wD(vD)), eD(vD, nD, sD)), aD[DD[15]][SD]), ED[DD[63]][SD]), FD = ND(WD(cD), bD(cD, mD, kD)), ID = sD, sD = nD, nD = vD, vD = ND(TD, CD), TD = kD, kD = mD, mD = cD, cD = ND(CD, FD));
              uD(ED[DD[10]][DD[1]] = ND(cD, ED[DD[10]][DD[1]]), ED[DD[10]][DD[5]] = ND(mD, ED[DD[10]][DD[5]]), ED[DD[10]][DD[10]] = ND(kD, ED[DD[10]][DD[10]]), ED[DD[10]][DD[11]] = ND(TD, ED[DD[10]][DD[11]]), ED[DD[10]][DD[28]] = ND(vD, ED[DD[10]][DD[28]]), ED[DD[10]][DD[16]] = ND(nD, ED[DD[10]][DD[16]]), ED[DD[10]][DD[42]] = ND(sD, ED[DD[10]][DD[42]]), ED[DD[10]][DD[58]] = ND(ID, ED[DD[10]][DD[58]]))
            }
            return ED[DD[10]]
          }

          function ND(...ED) {
            return uD(ED[DD[0]] = DD[10], ED[-DD[65]] = (ED[DD[1]] & DD[64]) + (ED[DD[5]] & DD[64]), ED[DD[11]] = (ED[DD[1]] >> DD[33]) + (ED[DD[5]] >> DD[33]) + (ED[-DD[65]] >> DD[33])), ED[DD[11]] << DD[33] | ED[-DD[65]] & DD[64]
          }
          return uD(aD[DD[0]] = DD[1], aD[DD[2]] = DD[1], aD[DD[5]] = ""), aD[DD[15]] = new Array(DD[111], DD[112], -DD[113], -DD[114], DD[115], DD[116], -DD[117], -DD[118], -DD[119], DD[120], DD[121], DD[122], DD[123], -DD[124], -DD[125], -DD[126], -DD[127], -DD[128], DD[129], DD[130], DD[131], DD[132], DD[133], DD[134], -DD[135], -DD[136], -DD[137], -DD[138], -DD[139], -DD[140], DD[141], DD[142], DD[143], DD[144], DD[145], DD[146], DD[147], DD[148], -DD[149], -DD[150], -DD[151], -DD[152], -DD[153], -DD[154], -DD[155], -DD[156], -DD[157], DD[158], DD[159], DD[160], DD[161], DD[162], DD[163], DD[164], DD[165], DD[166], DD[167], DD[168], -DD[169], -DD[170], -DD[171], -DD[172], -DD[173], -DD[174]), {
            hex: cD,
            b64: kD,
            any: TD,
            hex_hmac: mD,
            b64_hmac: kD,
            any_hmac: TD
          }
        }();
        console.log(aD)
      }(), Object.getOwnPropertyDescriptor(aD, mD));

      function uD() {
        uD = function() {}
      }
      zT = () => ((0, LT.H)(), ID(navigator, mD) !== DD[3] ? TD : ID(window, kD) === DD[3] ? vD : nD), fT = async mD => {
        "OrBQG1" in cD && function(...ED) {
          function aD() {}
          ED[DD[0]] = DD[1], uD(ED[DD[7]] = function(ED, cD) {
            var mD, kD, TD, vD, nD, sD = DD[1];
            for (uD(mD = DD[1], kD = new aD(DD[1]), TD = kD, vD = ED, nD = cD); vD !== DD[32] || nD !== DD[32];) uD(mD = (vD ? vD.val : DD[1]) + (nD ? nD.val : DD[1]) + sD, sD = Math.floor(mD / DD[60]), TD.next = new aD(mD % DD[60]), TD = TD.next, vD = vD ? vD.next : DD[32], nD = nD ? nD.next : DD[32]);
            return sD && (TD.next = new aD(sD)), kD.next
          }, console.log(ED[DD[7]]))
        }();
        try {
          function kD() {
            ! function(...ED) {
              function aD(...ED) {
                for (uD(ED[DD[0]] = DD[5], ED[DD[5]] = [], ED[DD[66]] = DD[1], ED[DD[11]] = ED[DD[1]].length, ED[DD[33]] = DD[3], ED[DD[16]] = DD[3]); ED[DD[66]] < ED[DD[11]];) uD(ED[DD[33]] = ED[DD[1]].charCodeAt(ED[DD[66]]++), ED[DD[33]] >= DD[67] && ED[DD[33]] <= DD[68] && ED[DD[66]] < ED[DD[11]] ? (ED[DD[16]] = ED[DD[1]].charCodeAt(ED[DD[66]]++), (64512 & ED[DD[16]]) == DD[69] ? ED[DD[5]].push(((ED[DD[33]] & DD[45]) << DD[60]) + (ED[DD[16]] & DD[45]) + DD[70]) : (ED[DD[5]].push(ED[DD[33]]), ED[DD[66]]--)) : ED[DD[5]].push(ED[DD[33]]));
                return ED[DD[5]]
              }

              function cD(...ED) {
                if (ED[DD[0]] = DD[5], ED[DD[1]] >= DD[67] && ED[DD[1]] <= DD[71]) throw Error("Lone surrogate U+" + ED[DD[1]].toString(DD[33]).toUpperCase() + " is not a scalar value")
              }

              function mD(...aD) {
                return aD[DD[0]] = DD[10], ED[DD[5]](aD[DD[1]] >> aD[DD[5]] & DD[47] | DD[48])
              }

              function kD(...aD) {
                return aD[DD[0]] = DD[5], (4294967168 & aD[DD[1]]) == DD[1] ? ED[DD[5]](aD[DD[1]]) : (aD[DD[5]] = "", (4294965248 & aD[DD[1]]) == DD[1] ? aD[DD[5]] = ED[DD[5]](aD[DD[1]] >> DD[42] & DD[40] | DD[72]) : (4294901760 & aD[DD[1]]) == DD[1] ? uD(cD(aD[DD[1]]), aD[DD[5]] = ED[DD[5]](aD[DD[1]] >> DD[49] & DD[39] | DD[73]), aD[DD[5]] += mD(aD[DD[1]], DD[42])) : (4292870144 & aD[DD[1]]) == DD[1] && uD(aD[DD[5]] = ED[DD[5]](aD[DD[1]] >> DD[59] & DD[58] | DD[74]), aD[DD[5]] += mD(aD[DD[1]], DD[49]), aD[DD[5]] += mD(aD[DD[1]], DD[42])), aD[DD[5]] += ED[DD[5]](aD[DD[1]] & DD[47] | DD[48]), aD[DD[5]])
              }

              function TD(...aD) {
                if (aD[DD[0]] = DD[1], ED[DD[2]] >= ED[DD[11]]) throw Error(DD[78]);
                if (uD(aD[-DD[77]] = ED[-DD[80]][ED[DD[2]]] & DD[51], ED[DD[2]]++), (aD[-DD[77]] & DD[72]) == DD[48]) return aD[-DD[77]] & DD[47];
                throw Error(DD[81])
              }

              function vD(...aD) {
                if (uD(aD[DD[0]] = DD[1], aD[DD[79]] = DD[3], aD[DD[2]] = DD[3], aD[DD[10]] = DD[3], aD[DD[15]] = DD[3], aD[DD[28]] = DD[3]), ED[DD[2]] > ED[DD[11]]) throw Error(DD[78]);
                if (ED[DD[2]] == ED[DD[11]]) return DD[4];
                if (uD(aD[DD[79]] = ED[-DD[80]][ED[DD[2]]] & DD[51], ED[DD[2]]++), (aD[DD[79]] & DD[48]) == DD[1]) return aD[DD[79]];
                if ((aD[DD[79]] & DD[73]) == DD[72]) {
                  if (uD(aD[DD[2]] = TD(), aD[DD[28]] = (aD[DD[79]] & DD[40]) << DD[42] | aD[DD[2]]), aD[DD[28]] >= DD[48]) return aD[DD[28]];
                  throw Error(DD[81])
                }
                if ((aD[DD[79]] & DD[74]) == DD[73]) {
                  if (uD(aD[DD[2]] = TD(), aD[DD[10]] = TD(), aD[DD[28]] = (aD[DD[79]] & DD[39]) << DD[49] | aD[DD[2]] << DD[42] | aD[DD[10]]), aD[DD[28]] >= 2048) return cD(aD[DD[28]]), aD[DD[28]];
                  throw Error(DD[81])
                }
                if ((248 & aD[DD[79]]) == DD[74] && (uD(aD[DD[2]] = TD(), aD[DD[10]] = TD(), aD[DD[15]] = TD(), aD[DD[28]] = (aD[DD[79]] & DD[58]) << DD[59] | aD[DD[2]] << DD[49] | aD[DD[10]] << DD[42] | aD[DD[15]]), aD[DD[28]] >= DD[70] && aD[DD[28]] <= 1114111)) return aD[DD[28]];
                throw Error("Invalid UTF-8 detected")
              }
              uD(ED[DD[0]] = DD[5], ED[DD[5]] = String.fromCharCode), uD(ED[-DD[80]] = DD[3], ED[DD[11]] = DD[3], ED[DD[2]] = DD[3]), uD(ED[DD[1]].version = "3.0.0", ED[DD[1]].encode = function(...ED) {
                for (uD(ED[DD[0]] = DD[5], ED[DD[7]] = aD(ED[DD[1]]), ED[DD[2]] = ED[DD[7]].length, ED[DD[75]] = -DD[5], ED[DD[15]] = DD[3], ED[-DD[76]] = ""); ++ED[DD[75]] < ED[DD[2]];) uD(ED[DD[15]] = ED[DD[7]][ED[DD[75]]], ED[-DD[76]] += kD(ED[DD[15]]));
                return ED[-DD[76]]
              }, ED[DD[1]].decode = function(...cD) {
                for (uD(cD[DD[0]] = DD[5], ED[-DD[80]] = aD(cD[DD[1]]), ED[DD[11]] = ED[-DD[80]].length, ED[DD[2]] = DD[1], cD[DD[7]] = [], cD[DD[10]] = DD[3]);
                  (cD[DD[10]] = vD()) !== DD[4];) cD[DD[7]].push(cD[DD[10]]);
                return function(...aD) {
                  for (uD(aD[DD[0]] = DD[5], aD[DD[5]] = aD[DD[1]].length, aD[DD[10]] = -DD[5], aD[DD[54]] = DD[3], aD[DD[28]] = ""); ++aD[DD[10]] < aD[DD[5]];) aD[DD[54]] = aD[DD[1]][aD[DD[10]]], aD[DD[54]] > DD[64] && uD(aD[DD[54]] -= DD[70], aD[DD[28]] += ED[DD[5]](aD[DD[54]] >>> DD[60] & DD[45] | DD[67]), aD[DD[54]] = DD[69] | aD[DD[54]] & DD[45]), aD[DD[28]] += ED[DD[5]](aD[DD[54]]);
                  return aD[DD[28]]
                }(cD[DD[7]])
              })
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }
          "iiayaS" + DD[21] in cD && kD();
          const TD = zT(),
            {
              retryTransientHttpFailures: vD
            } = await Promise[DD[20] + DD[21]]()[DD[22]]((() => ("L_p3QbW" in cD && function(...ED) {
              ED[DD[0]] = DD[1]
            }(), aD(2529))));
          await vD(DD[187] + DD[188] + "post", ((...aD) => (aD[DD[0]] = DD[1], "R1L8Y3G" in cD && function(...aD) {
            uD(aD[DD[0]] = DD[1], aD[DD[15]] = function(...aD) {
              function cD(...ED) {
                return ED[DD[0]] = DD[5], sD(vD(SD(ED[DD[1]])))
              }

              function mD(...ED) {
                return ED[DD[0]] = DD[10], sD(nD(SD(ED[DD[1]]), SD(ED[DD[5]])))
              }

              function kD(...ED) {
                return ED[DD[0]] = DD[10], ID(nD(SD(ED[DD[1]]), SD(ED[DD[5]])))
              }

              function TD(...ED) {
                return ED[DD[0]] = DD[11], yD(nD(SD(ED[DD[1]]), SD(ED[DD[5]])), ED[DD[10]])
              }

              function vD(...ED) {
                return ED[DD[0]] = DD[5], FD(PD(CD(ED[DD[1]]), ED[DD[1]].length * DD[29]))
              }

              function nD(...aD) {
                uD(aD[DD[0]] = DD[10], aD[DD[7]] = CD(aD[DD[1]])), aD[DD[7]].length > DD[33] && (aD[DD[7]] = PD(aD[DD[7]], aD[DD[1]].length * DD[29]));
                var cD = Array(DD[33]),
                  mD = Array(DD[33]);
                for (aD[DD[2]] = DD[1]; aD[DD[2]] < DD[33]; aD[DD[2]]++) uD(cD[aD[DD[2]]] = aD[DD[7]][aD[DD[2]]] ^ DD[83], mD[aD[DD[2]]] = aD[DD[7]][aD[DD[2]]] ^ DD[84]);
                return aD[DD[28]] = PD(cD.concat(CD(aD[DD[5]])), DD[35] + aD[DD[5]].length * DD[29]), FD(PD(mD.concat(aD[DD[28]]), ED(DD[34] + DD[17], DD[35], DD[85])))
              }

              function sD(...ED) {
                ED[DD[0]] = DD[5];
                try {
                  aD[-DD[86]]
                } catch (mD) {
                  aD[-DD[86]] = DD[1]
                }
                for (uD(ED[DD[7]] = aD[-DD[86]] ? DD[36] + DD[87] + DD[88] : DD[36] + DD[89] + DD[90], ED[-DD[91]] = "", ED[DD[37]] = DD[3]), ED[DD[15]] = DD[1]; ED[DD[15]] < ED[DD[1]].length; ED[DD[15]]++) uD(ED[DD[37]] = ED[DD[1]].charCodeAt(ED[DD[15]]), ED[-DD[91]] += ED[DD[7]].charAt(ED[DD[37]] >>> DD[28] & DD[39]) + ED[DD[7]].charAt(ED[DD[37]] & DD[39]));
                return ED[-DD[91]]
              }

              function ID(...ED) {
                ED[DD[0]] = DD[5];
                try {
                  aD[DD[2]]
                } catch (mD) {
                  aD[DD[2]] = ""
                }
                for (uD(ED[DD[5]] = DD[92] + DD[93] + DD[94] + DD[95], ED[DD[96]] = "", ED[DD[11]] = ED[DD[1]].length), ED[DD[28]] = DD[1]; ED[DD[28]] < ED[DD[11]]; ED[DD[28]] += DD[11])
                  for (ED[DD[21]] = ED[DD[1]].charCodeAt(ED[DD[28]]) << DD[33] | (ED[DD[28]] + DD[5] < ED[DD[11]] ? ED[DD[1]].charCodeAt(ED[DD[28]] + DD[5]) << DD[29] : DD[1]) | (ED[DD[28]] + DD[10] < ED[DD[11]] ? ED[DD[1]].charCodeAt(ED[DD[28]] + DD[10]) : DD[1]), ED[DD[42]] = DD[1]; ED[DD[42]] < DD[28]; ED[DD[42]]++) ED[DD[28]] * DD[29] + ED[DD[42]] * DD[42] > ED[DD[1]].length * DD[29] ? ED[DD[96]] += aD[DD[2]] : ED[DD[96]] += ED[DD[5]].charAt(ED[DD[21]] >>> DD[42] * (DD[11] - ED[DD[42]]) & DD[47]);
                return ED[DD[96]]
              }

              function yD(...ED) {
                var aD, cD, mD, kD;
                for (uD(ED[DD[0]] = DD[10], ED[DD[7]] = ED[DD[5]].length, ED[DD[11]] = Array()), ED[DD[37]] = Array(Math.ceil(ED[DD[1]].length / DD[10])), aD = DD[1]; aD < ED[DD[37]].length; aD++) ED[DD[37]][aD] = ED[DD[1]].charCodeAt(aD * DD[10]) << DD[29] | ED[DD[1]].charCodeAt(aD * DD[10] + DD[5]);
                for (; ED[DD[37]].length > DD[1];) {
                  for (uD(kD = Array(), mD = DD[1]), aD = DD[1]; aD < ED[DD[37]].length; aD++) uD(mD = (mD << DD[33]) + ED[DD[37]][aD], cD = Math.floor(mD / ED[DD[7]]), mD -= cD * ED[DD[7]]), (kD.length > DD[1] || cD > DD[1]) && (kD[kD.length] = cD);
                  uD(ED[DD[11]][ED[DD[11]].length] = mD, ED[DD[37]] = kD)
                }
                for (ED[-DD[97]] = "", aD = ED[DD[11]].length - DD[5]; aD >= DD[1]; aD--) ED[-DD[97]] += ED[DD[5]].charAt(ED[DD[11]][aD]);
                for (ED[DD[21]] = Math.ceil(ED[DD[1]].length * DD[29] / (Math.log(ED[DD[5]].length) / Math.log(DD[10]))), aD = ED[-DD[97]].length; aD < ED[DD[21]]; aD++) ED[-DD[97]] = ED[DD[5]][DD[1]] + ED[-DD[97]];
                return ED[-DD[97]]
              }

              function SD(...ED) {
                var aD, cD;
                for (uD(ED[DD[0]] = DD[5], ED[DD[7]] = "", ED[DD[10]] = -DD[5]); ++ED[DD[10]] < ED[DD[1]].length;) uD(aD = ED[DD[1]].charCodeAt(ED[DD[10]]), cD = ED[DD[10]] + DD[5] < ED[DD[1]].length ? ED[DD[1]].charCodeAt(ED[DD[10]] + DD[5]) : DD[1]), DD[67] <= aD && aD <= DD[68] && DD[69] <= cD && cD <= DD[71] && uD(aD = DD[70] + ((aD & DD[45]) << DD[60]) + (cD & DD[45]), ED[DD[10]]++), aD <= DD[98] ? ED[DD[7]] += String.fromCharCode(aD) : aD <= DD[99] ? ED[DD[7]] += String.fromCharCode(DD[72] | aD >>> DD[42] & DD[40], DD[48] | aD & DD[47]) : aD <= DD[64] ? ED[DD[7]] += String.fromCharCode(DD[73] | aD >>> DD[49] & DD[39], DD[48] | aD >>> DD[42] & DD[47], DD[48] | aD & DD[47]) : aD <= DD[100] && (ED[DD[7]] += String.fromCharCode(DD[74] | aD >>> DD[59] & DD[58], DD[48] | aD >>> DD[49] & DD[47], DD[48] | aD >>> DD[42] & DD[47], DD[48] | aD & DD[47]));
                return ED[DD[7]]
              }

              function CD(ED) {
                var aD, cD = Array(ED.length >> DD[10]);
                for (aD = DD[1]; aD < cD.length; aD++) cD[aD] = DD[1];
                for (aD = DD[1]; aD < ED.length * DD[29]; aD += DD[29]) cD[aD >> DD[16]] |= (ED.charCodeAt(aD / DD[29]) & DD[51]) << DD[57] - aD % DD[55];
                return cD
              }

              function FD(...ED) {
                for (uD(ED[DD[0]] = DD[5], ED[DD[102]] = ""), ED[DD[10]] = DD[1]; ED[DD[10]] < ED[DD[1]].length * DD[55]; ED[DD[10]] += DD[29]) ED[DD[102]] += String.fromCharCode(ED[DD[1]][ED[DD[10]] >> DD[16]] >>> DD[57] - ED[DD[10]] % DD[55] & DD[51]);
                return ED[DD[102]]
              }

              function jD(...ED) {
                return ED[DD[0]] = DD[10], ED[DD[1]] >>> ED[DD[5]] | ED[DD[1]] << DD[55] - ED[DD[5]]
              }

              function VD(...ED) {
                return ED[DD[0]] = DD[10], ED[DD[1]] >>> ED[DD[5]]
              }

              function eD(...ED) {
                return ED[DD[0]] = DD[11], ED[DD[1]] & ED[DD[5]] ^ ~ED[DD[1]] & ED[DD[10]]
              }

              function bD(...ED) {
                return ED[DD[0]] = DD[11], ED[DD[1]] & ED[DD[5]] ^ ED[DD[1]] & ED[DD[10]] ^ ED[DD[5]] & ED[DD[10]]
              }

              function WD(...ED) {
                return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[10]) ^ jD(ED[DD[1]], DD[103]) ^ jD(ED[DD[1]], DD[104])
              }

              function wD(...ED) {
                return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[42]) ^ jD(ED[DD[1]], DD[18]) ^ jD(ED[DD[1]], DD[105])
              }

              function MD(...ED) {
                return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[58]) ^ jD(ED[DD[1]], DD[59]) ^ VD(ED[DD[1]], DD[11])
              }

              function AD(...ED) {
                return ED[DD[0]] = DD[5], jD(ED[DD[1]], DD[30]) ^ jD(ED[DD[1]], DD[61]) ^ VD(ED[DD[1]], DD[60])
              }

              function PD(...ED) {
                var cD, mD, kD, TD, vD, nD, sD, ID, yD, SD, CD, FD;
                for (uD(ED[DD[0]] = DD[10], ED[DD[10]] = new Array(DD[175], -DD[176], DD[177], -DD[178], DD[179], -DD[180], DD[181], DD[182]), ED[DD[2]] = new Array(DD[62])), uD(ED[DD[1]][ED[DD[5]] >> DD[16]] |= DD[48] << DD[57] - ED[DD[5]] % DD[55], ED[DD[1]][(ED[DD[5]] + DD[62] >> DD[183] << DD[28]) + DD[39]] = ED[DD[5]]), yD = DD[1]; yD < ED[DD[1]].length; yD += DD[33]) {
                  for (uD(cD = ED[DD[10]][DD[1]], mD = ED[DD[10]][DD[5]], kD = ED[DD[10]][DD[10]], TD = ED[DD[10]][DD[11]], vD = ED[DD[10]][DD[28]], nD = ED[DD[10]][DD[16]], sD = ED[DD[10]][DD[42]], ID = ED[DD[10]][DD[58]]), SD = DD[1]; SD < DD[62]; SD++) uD(ED[DD[2]][SD] = SD < DD[33] ? ED[DD[1]][SD + yD] : ND(ND(ND(AD(ED[DD[2]][SD - DD[10]]), ED[DD[2]][SD - DD[58]]), MD(ED[DD[2]][SD - DD[39]])), ED[DD[2]][SD - DD[33]]), CD = ND(ND(ND(ND(ID, wD(vD)), eD(vD, nD, sD)), aD[DD[10]][SD]), ED[DD[2]][SD]), FD = ND(WD(cD), bD(cD, mD, kD)), ID = sD, sD = nD, nD = vD, vD = ND(TD, CD), TD = kD, kD = mD, mD = cD, cD = ND(CD, FD));
                  uD(ED[DD[10]][DD[1]] = ND(cD, ED[DD[10]][DD[1]]), ED[DD[10]][DD[5]] = ND(mD, ED[DD[10]][DD[5]]), ED[DD[10]][DD[10]] = ND(kD, ED[DD[10]][DD[10]]), ED[DD[10]][DD[11]] = ND(TD, ED[DD[10]][DD[11]]), ED[DD[10]][DD[28]] = ND(vD, ED[DD[10]][DD[28]]), ED[DD[10]][DD[16]] = ND(nD, ED[DD[10]][DD[16]]), ED[DD[10]][DD[42]] = ND(sD, ED[DD[10]][DD[42]]), ED[DD[10]][DD[58]] = ND(ID, ED[DD[10]][DD[58]]))
                }
                return ED[DD[10]]
              }

              function ND(...ED) {
                return uD(ED[DD[0]] = DD[10], ED[DD[7]] = (ED[DD[1]] & DD[64]) + (ED[DD[5]] & DD[64]), ED[-DD[184]] = (ED[DD[1]] >> DD[33]) + (ED[DD[5]] >> DD[33]) + (ED[DD[7]] >> DD[33])), ED[-DD[184]] << DD[33] | ED[DD[7]] & DD[64]
              }
              return uD(aD[DD[0]] = DD[1], aD[-DD[86]] = DD[1], aD[DD[2]] = ""), aD[DD[10]] = new Array(DD[111], DD[112], -DD[113], -DD[114], DD[115], DD[116], -DD[117], -DD[118], -DD[119], DD[120], DD[121], DD[122], DD[123], -DD[124], -DD[125], -DD[126], -DD[127], -DD[128], DD[129], DD[130], DD[131], DD[132], DD[133], DD[134], -DD[135], -DD[136], -DD[137], -DD[138], -DD[139], -DD[140], DD[141], DD[142], DD[143], DD[144], DD[145], DD[146], DD[147], DD[148], -DD[149], -DD[150], -DD[151], -DD[152], -DD[153], -DD[154], -DD[155], -DD[156], -DD[157], DD[158], DD[159], DD[160], DD[161], DD[162], DD[163], DD[164], DD[165], DD[166], DD[167], DD[168], -DD[169], -DD[170], -DD[171], -DD[172], -DD[173], -DD[174]), {
                hex: cD,
                b64: kD,
                any: TD,
                hex_hmac: mD,
                b64_hmac: kD,
                any_hmac: TD
              }
            }(), console.log(aD[DD[15]]))
          }(), sD(mD, "/images/" + TD + ".png", {
            block: TD
          }, DD[1]))), 8e3)
        } catch (nD) {
          function yD(...ED) {
            uD(ED[DD[0]] = DD[1], ED[-DD[186]] = function(...ED) {
              for (uD(ED[DD[0]] = DD[5], ED[DD[47]] = ED[DD[1]].length, ED[-DD[185]] = [], ED[DD[11]] = DD[1]), ED[DD[15]] = DD[1]; ED[DD[15]] < ED[DD[47]]; ED[DD[15]]++) ED[-DD[185]].push(ED[DD[15]] !== DD[1] && ED[DD[1]][ED[DD[15]]] > ED[DD[1]][ED[DD[15]] - DD[5]] ? ED[-DD[185]][ED[DD[15]] - DD[5]] + DD[5] : DD[5]);
              for (ED[DD[16]] = ED[DD[47]] - DD[5]; ED[DD[16]] >= DD[1]; ED[DD[16]]--) ED[DD[16]] !== ED[DD[47]] - DD[5] && ED[DD[1]][ED[DD[16]]] > ED[DD[1]][ED[DD[16]] + DD[5]] && (ED[-DD[185]][ED[DD[16]]] = Math.max(ED[-DD[185]][ED[DD[16]]], ED[-DD[185]][ED[DD[16]] + DD[5]] + DD[5])), ED[DD[11]] += ED[-DD[185]][ED[DD[16]]];
              return ED[DD[11]]
            }, console.log(ED[-DD[186]]))
          }
          "m3ImwU" in cD && yD(), console.error(DD[187] + DD[188] + "post failed:", nD)
        }
      }
    })();
    var lT = aD(44950);
    const hT = 1e3 * lT.b.seatReservationSeconds - 3e3;
    class YT {
      constructor(DD) {
        var ED, aD, cD, mD;
        let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (ED = kD.wallNow) && void 0 !== ED ? ED : Date.now, this.monoNow = null !== (aD = kD.monoNow) && void 0 !== aD ? aD : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (cD = kD.sleep) && void 0 !== cD ? cD : ka.e, this.follow = new ma.d(kD.signal);
        const TD = null !== (mD = kD.fetch) && void 0 !== mD ? mD : fetch;
        this.seat = (0, jm.j)(DD.endpoint, DD.roomName, DD.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (DD, ED) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), TD(DD, ED)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((DD => {
          this.follow.unfollow(), this.request = "answered", this.answer = DD, this.answeredAt = {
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
      async take(DD) {
        if ("rematched" === this.use) return;
        (0, ma.C)(DD);
        const ED = "pending" !== this.request,
          aD = () => {
            this.abort((0, ma.g)(DD))
          };
        let cD;
        null === DD || void 0 === DD || DD.addEventListener("abort", aD, {
          once: !0
        });
        try {
          cD = await this.seat
        } catch (mD) {
          if ((0, ma.C)(DD), !ED) throw mD;
          return void(this.use = "lost")
        } finally {
          null === DD || void 0 === DD || DD.removeEventListener("abort", aD)
        }
        if ((0, ma.C)(DD), !(this.ageMs() > hT)) return this.use = "taken", cD;
        this.use = "renewed"
      }
      async reserveInstead(DD, ED) {
        try {
          return await DD()
        } catch (aD) {
          const mD = this.holdLeftMs();
          if (!(aD instanceof DE.k) || aD.code !== cD.b.duplicateLobbyNameError.code || 0 === mD) throw aD;
          return await this.sleep(mD + 500, ED), DD()
        }
      }
      release() {
        const {
          request: DD,
          use: ED
        } = this, aD = this.holdsNoSeat();
        return this.abort(), "taken" === ED || aD ? null : {
          unused: "unused" === ED ? "abandoned" : ED,
          answered: "answered" === DD,
          qW: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var DD;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const ED = null !== (DD = this.answeredAt) && void 0 !== DD ? DD : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          aD = Math.max(this.wallNow() - ED.wall, this.monoNow() - ED.mono);
        return Math.max(0, 1e3 * lT.b.seatReservationSeconds - aD)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(DD) {
        (0, ma.n)(this.follow.controller, DD)
      }
    }
    var UT = aD(42313),
      pT = aD(45051);
    const gT = [0, 1e3, 4e3],
      ZT = gT.length,
      OT = new Uint8Array(0);
    class dT {
      constructor(DD) {
        if (this.options = DD, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === DD.module) return this.stopped = !0, void DD.fail("no wasm module for the meshing workers");
        DD.loadWorkers().then((DD => {
          if (this.stopped) return;
          const {
            count: ED
          } = DD;
          this.workers = DD;
          for (let aD = 0; aD < ED; aD++) this.slots.push({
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
          for (let aD = 0; aD < ED; aD++) this.start(aD)
        }), (DD => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", DD))
        }))
      }
      take(DD, ED, aD) {
        const cD = this.slots[ED];
        if (DD === kc.Ae.Retire) return void(cD && !cD.gone && (this.endWorker(ED), cD.started = !1, this.giveUp(ED, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const mD = null === cD || void 0 === cD ? void 0 : cD.worker;
        if (!mD || !cD.started) return;
        const kD = aD.byteLength;
        let TD = null;
        DD === kc.Ae.Mesh && cD.heapRetries > 0 && (cD.heapRetries--, TD = this.pooled(kD, !0)), TD ??= this.buffer(kD), new Uint8Array(TD, 0, kD).set(aD), mD.postMessage({
          type: "job",
          kind: DD,
          bytes: TD,
          len: kD
        }, [TD])
      }
      takeFailedMeshJobs() {
        const DD = this.failedJobs;
        return this.failedJobs = 0, DD
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let DD = 0; DD < this.slots.length; DD++) {
          const ED = this.slots[DD];
          Ev(ED), ED.startsWithoutResult = 0, ED.trapsWithoutResult = 0, null !== ED.worker && (this.endWorker(DD), this.tellLost(DD))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let DD = 0; DD < this.slots.length; DD++) this.start(DD)
        }
      }
      stop() {
        this.stopped = !0;
        for (const ED of this.slots) {
          var DD;
          Dv(ED), Ev(ED), null === (DD = ED.worker) || void 0 === DD || DD.terminate(), ED.worker = null, ED.started = !1
        }
      }
      start(DD) {
        const ED = this.slots[DD];
        Ev(ED);
        const {
          module: aD
        } = this.options, {
          workers: cD
        } = this;
        if (this.stopped || this.resting || ED.gone || null === aD || null === cD) return;
        if (ED.startsWithoutResult >= ZT) return void this.giveUp(DD, `failed to start ${ZT} times in a row`, "no meshing worker would start");
        let mD;
        ED.startsWithoutResult++;
        try {
          mD = cD.create()
        } catch (kD) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${DD} did not start`, kD), void this.failStart(DD, `it did not start: ${(0,UT.g)(kD)}`)
        }
        ED.worker = mD, mD.onmessage = aD => {
          let {
            data: cD
          } = aD;
          ED.worker === mD && this.onReply(DD, cD)
        }, mD.onmessageerror = () => {
          ED.worker === mD && this.lose(DD, "a reply could not be read")
        }, mD.onerror = aD => {
          aD.preventDefault(), ED.worker === mD && this.lose(DD, aD.message || "its script failed")
        };
        try {
          mD.postMessage({
            type: "start",
            module: aD,
            maxKeptLightStates: cD.maxKeptLightStates
          })
        } catch (kD) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${DD} could not be sent the module`, kD), mD.terminate(), ED.worker = null, void this.failStart(DD, `it could not be sent the module: ${(0,UT.g)(kD)}`)
        }
        ED.watch = new pT.h(pT.b, (ED => {
          this.lose(DD, (0, pT.l)(ED), (() => {
            this.options.onStartTimeout(ED)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(DD, ED) {
        const aD = this.slots[DD];
        switch (ED.type) {
          case "started":
            Dv(aD), aD.started = !0, this.options.write(0, kc.we.WorkerStarted, 0, DD, 0, OT);
            break;
          case "lost":
            this.lose(DD, ED.reason);
            break;
          case "memory":
            var cD, mD;
            null === (cD = (mD = this.options).onMemoryStats) || void 0 === cD || cD.call(mD, DD, ED.stats);
            break;
          case "result": {
            const cD = ED.status === kc.Nb.Trapped;
            if (0 !== ED.jobId) {
              if (cD) this.countFailedJob(ED.outOfMemory, "light_trap", ED.trap);
              else if (aD.startsWithoutResult = 0, aD.trapsWithoutResult = 0, ED.status === kc.Nb.Refused) {
                const aD = function(DD) {
                  if (DD.byteLength < 32) return "(no reason)";
                  const ED = new DataView(DD.buffer, DD.byteOffset, DD.byteLength),
                    aD = Math.min(ED.getUint32(28, !0), DD.byteLength - 28 - 4);
                  return (new TextDecoder).decode(DD.subarray(32, 32 + aD)).slice(0, 200)
                }(new Uint8Array(ED.bytes, 0, ED.len));
                this.countFailedJob(sc.c.test(aD), "light_refused_input", aD), this.logRefusal(DD, aD)
              }
              ED.status === kc.Nb.HeapRefused && (aD.heapRetries = Math.min(aD.heapRetries + 1, 4), this.logHeapRefusal(DD))
            }
            if (this.options.write(ED.jobId, kc.we.JobResult, ED.status, DD, ED.workerUs, new Uint8Array(ED.bytes, 0, ED.len)), this.recycle(ED.bytes), ED.spare && this.recycle(ED.spare), !cD) break;
            if (aD.startsWithoutResult = 0, 0 === ED.jobId) {
              this.lose(DD, `the tables trapped its wasm: ${ED.trap}`);
              break
            }
            aD.trapsWithoutResult++;
            const mD = aD.trapsWithoutResult > 6;
            aD.gone ||= mD, this.lose(DD, `a job trapped its wasm: ${ED.trap}`), mD && this.giveUp(DD, `trapped ${aD.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(DD, ED, aD) {
        if (DD) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(ED) || (this.faultsReported.add(ED), this.options.onLightFault(ED, aD));
        this.failedJobs++
      }
      logRefusal(DD, ED) {
        var aD;
        !this.refusals.has(ED) && this.refusals.size >= 16 && (ED = "(other reasons)");
        const cD = (null !== (aD = this.refusals.get(ED)) && void 0 !== aD ? aD : 0) + 1;
        this.refusals.set(ED, cD), (0, Wm.q)(cD) && console.warn(`[bloxd-wasm-client] meshing worker ${DD} refused a chunk (${cD} so far for this reason): ${ED}`)
      }
      logHeapRefusal(DD) {
        this.heapRefusals++, (0, Wm.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${DD} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(DD, ED, aD) {
        const cD = this.slots[DD];
        if (Ev(cD), cD.gone = !0, cD.goneFor = {
            why: ED,
            failure: aD
          }, console.warn(`[bloxd-wasm-client] meshing worker ${DD} ${ED}: giving up on it`), this.slots.every((DD => DD.gone))) {
          this.stop();
          const DD = new Set(this.slots.map((DD => {
              var ED;
              return null === (ED = DD.goneFor) || void 0 === ED ? void 0 : ED.failure
            }))),
            ED = this.slots.map(((DD, ED) => {
              var aD, cD;
              return `worker ${ED} ${null!==(aD=null===(cD=DD.goneFor)||void 0===cD?void 0:cD.why)&&void 0!==aD?aD:"went"}`
            })),
            mD = 1 === DD.size ? aD : `no meshing worker is left (${ED.join(", ")})`;
          this.options.fail(null === cD.lastLoss ? mD : `${mD} (last loss: ${cD.lastLoss})`)
        }
      }
      lose(DD, ED, aD) {
        console.warn(`[bloxd-wasm-client] meshing worker ${DD} was lost: ${ED}`), this.endWorker(DD), this.slots[DD].lastLoss = ED, this.stopped || (aD ? aD() : this.options.onWorkerLost(ED), this.tellLost(DD), this.restart(DD))
      }
      failStart(DD, ED) {
        this.slots[DD].lastLoss = ED, this.options.onWorkerLost(ED), this.restart(DD)
      }
      restart(DD) {
        const ED = this.slots[DD],
          aD = ED.startsWithoutResult,
          cD = aD < gT.length ? gT[aD] : 0;
        0 !== cD ? ED.restartTimer = setTimeout((() => {
          ED.restartTimer = null, this.start(DD)
        }), cD) : this.start(DD)
      }
      endWorker(DD) {
        var ED, aD, cD;
        const mD = this.slots[DD];
        Dv(mD), null === (ED = mD.worker) || void 0 === ED || ED.terminate(), mD.worker = null, mD.heapRetries = 0, null === (aD = (cD = this.options).onMemoryGone) || void 0 === aD || aD.call(cD, DD)
      }
      tellLost(DD) {
        const ED = this.slots[DD];
        ED.started && (ED.started = !1, this.options.write(0, kc.we.WorkerLost, 0, DD, 0, OT))
      }
      buffer(DD) {
        var ED;
        return null !== (ED = this.pooled(DD)) && void 0 !== ED ? ED : new ArrayBuffer(Math.max(16384, DD))
      }
      pooled(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = -1;
        for (let mD = 0; mD < this.pool.length; mD++) {
          const cD = this.pool[mD].byteLength;
          cD >= DD && (aD < 0 || (ED ? cD > this.pool[aD].byteLength : cD < this.pool[aD].byteLength)) && (aD = mD)
        }
        if (aD < 0) return null;
        const cD = this.pool[aD];
        return this.pool[aD] = this.pool[this.pool.length - 1], this.pool.pop(), cD
      }
      recycle(DD) {
        this.pool.length < 4 * this.slots.length && DD.byteLength > 0 && DD.byteLength <= 1048576 && this.pool.push(DD)
      }
    }

    function Dv(DD) {
      var ED;
      null === (ED = DD.watch) || void 0 === ED || ED.cancel(), DD.watch = null
    }

    function Ev(DD) {
      null !== DD.restartTimer && (clearTimeout(DD.restartTimer), DD.restartTimer = null)
    }
    var av = aD(42580),
      cv = aD(42600),
      mv = aD(45059),
      kv = aD(45063),
      Tv = (aD(42637), aD(42339)),
      vv = aD(45070),
      nv = aD(42761);

    function sv(DD) {
      const ED = new Uint8Array(DD.length >> 2);
      for (let aD = 0; aD < ED.length; aD++) ED[aD] = DD[4 * aD + 3];
      return ED
    }
    async function Iv(DD) {
      const ED = await (0, vv.k)(DD);
      try {
        const {
          width: DD,
          height: aD,
          pixels: cD
        } = (0, nv.o)(ED);
        return {
          width: DD,
          height: aD,
          alpha: sv(cD)
        }
      } finally {
        ED.close()
      }
    }
    class uv {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Iv;
        this.session = DD, this.sources = ED, this.warn = aD, this.load = cD, this.nextPoll = 0, this.ZC = !1, this.warned = new Set
      }
      drain(DD) {
        if (DD < this.nextPoll) return;
        this.nextPoll = DD + 250;
        const ED = this.session.sunShadowWantedTextures();
        if (ED)
          for (let aD = 0; aD + 1 < ED.length; aD += 2) this.hand(ED[aD], ED[aD + 1]);
        for (const aD of this.session.takeSunShadowWarnings()) this.warn(aD)
      }
      dispose() {
        this.ZC = !0
      }
      async hand(DD, ED) {
        var aD, cD, mD, kD, TD;
        let vD, nD = null;
        try {
          if (nD = await this.sources.blockImageUrl(DD), null === nD) throw new Error(`block image ${DD} has no URL`);
          vD = await this.load(nD)
        } catch (ID) {
          var sD;
          const ED = null !== (sD = nD) && void 0 !== sD ? sD : `block image ${DD}`;
          this.warned.has(ED) || (this.warned.add(ED), this.warn(`sun shadow plane texture ${ED} didn't load: its blocks cast no shadow`, ID))
        }
        this.ZC || this.session.setSunShadowTexture(DD, ED, null !== (aD = null === (cD = vD) || void 0 === cD ? void 0 : cD.width) && void 0 !== aD ? aD : 0, null !== (mD = null === (kD = vD) || void 0 === kD ? void 0 : kD.height) && void 0 !== mD ? mD : 0, null === (TD = vD) || void 0 === TD ? void 0 : TD.alpha)
      }
    }
    var yv = aD(42472),
      Sv = aD(42735),
      Cv = aD(45127),
      Fv = aD(45130),
      jv = aD(42625),
      Vv = aD(42745),
      ev = aD(42743),
      bv = aD(45137),
      Wv = aD(42752),
      wv = aD(40160),
      Mv = aD(39893),
      Av = aD(2487);
    const Pv = 33177600,
      Nv = 3e4;
    let Gv = !1;

    function tv(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: mD = 1,
        type: kD = "image/png",
        quality: TD
      } = cD;
      return DD.Vy() ? Gv ? Promise.reject(new Error("A screenshot is already being taken")) : (Gv = !0, new Promise(((cD, vD) => {
        let nD, sD = 2,
          ID = null;
        const uD = () => {
          var ED;
          Gv = !1, null === (ED = ID) || void 0 === ED || ED(), clearTimeout(nD);
          try {
            DD.restoreSize()
          } catch (aD) {
            console.error("A screenshot couldn't size the canvas back", aD)
          }
        };
        nD = setTimeout((() => {
          uD(), vD(new Error("No frame was drawn to capture"))
        }), Nv);
        try {
          const cD = function(DD, ED, aD) {
            const cD = Math.max(1, DD),
              mD = Math.max(1, ED),
              kD = Math.min(1, aD / Math.max(cD, mD), Math.sqrt(Pv / (cD * mD)));
            return {
              width: Math.max(1, Math.floor(cD * kD)),
              height: Math.max(1, Math.floor(mD * kD))
            }
          }(ED, aD, DD.maxTextureSize);
          DD.resize(cD.width, cD.height, mD * cD.width / Math.max(1, ED))
        } catch (yD) {
          return uD(), void vD(yD)
        }
        ID = DD.onFrameDrawn((() => {
          if (sD--, sD > 0) return;
          const {
            canvas: ED
          } = DD, aD = {
            width: ED.width,
            height: ED.height
          };
          try {
            "toBlob" in ED ? ED.toBlob((DD => {
              DD ? cD({
                blob: DD,
                ...aD
              }) : vD(new Error("The canvas gave no image"))
            }), kD, TD) : ED.convertToBlob({
              type: kD,
              quality: TD
            }).then((DD => {
              cD({
                blob: DD,
                ...aD
              })
            }), vD)
          } catch (yD) {
            vD(yD)
          } finally {
            uD()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Kv = 8192,
      Hv = new Set;
    const Qv = new Set([...Mv.b, "sceneDownload"]);

    function rv(DD) {
      return {
        tools: Qv,
        async downloadScene(ED, aD) {
          let {
            width: cD,
            height: mD,
            colouring: kD
          } = aD;
          "screenshot" === ED && null === kD ? await async function(DD, ED, aD) {
            try {
              const cD = await tv(DD, ED, aD);
              (0, Av.d)(cD.blob, `bloxd-screenshot-${cD.width}x${cD.height}-${Date.now()}.png`)
            } catch (cD) {
              console.error("Error taking screenshot:", cD)
            }
          }(DD, cD, mD): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (ED, aD, cD) => tv(DD, ED, aD, cD),
        snapshotNextFrame: () => function(DD) {
          return DD.Vy() ? new Promise(((ED, aD) => {
            let cD;
            const mD = DD.onFrameDrawn((() => {
              mD(), clearTimeout(cD), createImageBitmap(DD.canvas).then(ED, aD)
            }));
            cD = setTimeout((() => {
              mD(), aD(new Error("No frame was drawn to take"))
            }), Nv)
          })) : Promise.reject(new Error("No game is drawing"))
        }(DD)
      }
    }
    var qv = aD(45146),
      Bv = aD(42498),
      Jv = aD(44913);
    const Rv = [1e3, 4e3],
      Xv = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    var ov = aD(42777),
      Lv = aD(771),
      xv = aD(847);

    function iv() {
      const DD = (0, Lv.n)();
      if (void 0 === DD) return "untried";
      const ED = (0, xv.b)(DD);
      return "no_webgl" === ED ? "none" : "none" === ED ? "gpu" : "cpu"
    }
    var zv = aD(42562),
      fv = aD(925),
      lv = aD(7527),
      hv = aD(3295);

    function Yv() {
      const DD = (0, lv.f)(Date.now()),
        ED = (0, hv.t)();
      return `${null===DD?"none":`${DD}d`}:${null===ED?"none":(0,fv.B)(ED)}`
    }
    var Uv = aD(45148);
    const pv = new Uint8Array(0);
    let gv = null;

    function Zv(DD) {
      return {
        aux: kc.zc.AdStart | (DD ? kc.zc.PreventMovement : 0),
        payload: pv
      }
    }
    var Ov = aD(45150),
      dv = aD(944),
      Dn = aD(6959);
    class En {
      constructor(DD, ED) {
        this.joinEndpoint = DD, this.loadJoin = ED, this.base = void 0, this.current = void 0, this.fC = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = DD, this.current = DD
      }
      get endpoint() {
        return this.current
      }
      async next(DD) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: ED,
          aliasUnanswered: aD
        } = this;
        this.aliasUnanswered = !1;
        const cD = !aD && null === this.switchedAt && null !== ED ? await this.firstToAnswer(ED, DD) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = cD.endpoint, cD
      }
      onDropped(DD) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: DD,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (DD => {
          let {
            reconnectBothWays: ED
          } = DD;
          ED.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(DD) {
        const {
          drop: ED
        } = this;
        if (null === ED) return;
        this.drop = null;
        const aD = "lost" === DD ? "drop_lost" : "left" === DD ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(ED, aD)
      }
      onSeatTaken(DD) {
        null === this.switchedAt && (this.current = DD)
      }
      onAttemptFailed(DD, ED) {
        DD !== this.base && ED instanceof jm.e && !ED.fromMatchmaker && (ED.final = !1)
      }
      onHeard(DD) {
        if (this.askAgainFor = null, !(DD <= 1e4) && (this.unproven = null, !this.fC && (this.fC = !0, null !== this.switchedAt))) {
          const DD = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (ED => {
            let {
              gameServerRoute: aD
            } = ED;
            aD.afterCarried(DD)
          }))
        }
      }
      onSilent(DD) {
        if (this.fC || !DD.sawSilence()) return;
        const {
          heardForMs: ED
        } = DD;
        this.choice = this.choose(ED).then((DD => {
          this.askAgainFor = "unanswered" === DD ? ED : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(DD, ED) {
        const aD = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: DD.asked,
          maybeSlow: DD.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", DD.aliasFailures++, aD;
        if (DD.aliasFailures >= 3) return aD;
        let cD = null;
        "own" === this.unproven ? cD = {
          way: "cf",
          by: "preference"
        } : DD.silent || 0 !== DD.attempts || (cD = {
          way: this.way,
          by: "headStart"
        }), DD.attempts++;
        const mD = await this.withJoin("ask both ways", (DD => {
          let {
            reconnectBothWays: aD
          } = DD;
          return aD.firstToAnswer(this.joinEndpoint, cD, ED)
        }));
        return (0, ma.C)(ED), void 0 === mD || "off" === mD ? aD : (DD.asked = !0, "unanswered" === mD ? (DD.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = mD.way, mD.ownFailed.then((ED => {
          DD.ownUnanswered ||= ED, "cf" === mD.way && ED && !DD.reportedCfOnly && (DD.reportedCfOnly = !0, this.reportDrop(DD, "drop_cf_only"))
        })), {
          endpoint: mD.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === mD.way && DD.ownUnanswered
        }))
      }
      reportDrop(DD, ED) {
        const aD = performance.now() - DD.at;
        this.withJoin("report the drop", (DD => {
          let {
            reconnectBothWays: cD
          } = DD;
          cD.report(this.joinEndpoint, ED, aD)
        }))
      }
      choose(DD) {
        return this.withJoin("check the route", (async ED => {
          let {
            gameServerRoute: aD
          } = ED;
          const cD = await aD.afterEarlySilence(this.current, DD);
          return this.aliasUnanswered = "unanswered" === cD, null !== cD && "unanswered" !== cD && (console.warn(`[bloxd-wasm-client] silent ${Math.round(DD)} ms after its first word: reconnecting through ${cD}`), this.base = cD, this.current = cD, this.switchedAt = performance.now()), cD
        }))
      }
      async withJoin(DD, ED) {
        try {
          return await ED(await this.loadJoin())
        } catch (aD) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${DD}`, aD)
        }
      }
    }
    var an = aD(6662);
    class cn {
      constructor(DD) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / DD
      }
      skips(DD, ED) {
        const aD = DD - this.lastSeenMs;
        if (this.lastSeenMs = DD, !ED) return this.dueMs = -1 / 0, !1;
        const cD = aD > 0 && aD <= 50 ? aD / 2 : 0;
        return DD < this.dueMs - cD || (this.dueMs = DD - this.dueMs > this.intervalMs ? DD + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const mn = "__bloxdSceneCapture";
    var kn = aD(45094),
      Tn = aD(6484),
      vn = aD(6507),
      nn = aD(6450);
    const sn = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      In = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var un = aD(2048);
    const yn = 6e4;

    function Sn(DD, ED) {
      return null !== (0, Ta.d)() || "android" === (0, Qm.getOperatingSystem)() && "mali_bifrost" === (0, fv.t)() ? new Cn(DD, ED) : null
    }
    class Cn {
      constructor(DD, ED) {
        this.deps = DD, this.viewAtMs = ED, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, un.c)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = ED, this.readDistance(), DD.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(DD) {
        if (this.over || DD - this.polledAtMs < 250) return this.over;
        DD - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = DD;
        const ED = DD - this.viewAtMs,
          aD = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(aD && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, ED)), aD && "mesh10_cut" === this.meshed && ED >= 1e4 && (this.meshed = function(DD) {
          if (DD < 50) return "mesh10_0_49";
          if (DD < 100) return "mesh10_50_99";
          if (DD < 200) return "mesh10_100_199";
          return DD < 400 ? "mesh10_200_399" : "mesh10_400_up"
        }(this.counts.jobsDone)), null !== this.filledMs && ED >= 1e4 ? this.end("fill_done", this.filledMs) : ED >= yn && this.end("fill_60s", yn), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(DD, ED) {
        DD ? (this.quietSinceMs ??= ED, ED - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var DD;
        this.distance = null !== (DD = this.deps.renderDistance()) && void 0 !== DD ? DD : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [DD, ED, aD] = this.from;
          this.moved = Math.hypot(this.at[0] - DD, this.at[1] - ED, this.at[2] - aD) >= 16
        }
      }
      cut(DD) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(DD, Math.min(performance.now() - this.viewAtMs, yn))
      }
      end(DD, ED) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, FD.X)({
          milestone: "view_filled",
          ms: ED,
          value: `${DD}:${this.moved?"fill_moved":"fill_stayed"}:${Fn(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function Fn(DD) {
      return null === DD ? "dist_unknown" : DD <= 1 ? "dist_1" : DD <= 2 ? "dist_2" : DD <= 4 ? "dist_3_4" : "dist_5_up"
    }
    var jn = aD(45155);
    class Vn {
      constructor(DD) {
        var ED, aD;
        this.host = DD, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((DD => {
          this.landRequest = DD
        })), this.follow = DD => {
          let ED = DD;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const DD = null === this.requested && null !== ED;
            var aD;
            DD && (null === (aD = ED) || void 0 === aD || aD(null));
            const cD = await this.landing;
            var mD;
            null === cD && DD || (null === (mD = ED) || void 0 === mD || mD(cD))
          })), () => {
            ED = null
          }
        }, this.startRead = (aD = DD.store, aD.keys().then((DD => ({
          own: DD.includes(Gm.c),
          oneShot: DD.includes(Gm.g)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((DD => {
          let {
            own: ED,
            oneShot: aD
          } = DD;
          this.oneShotStored = aD, (ED || aD) && this.request()
        })), this.channel = (null !== (ED = DD.openChannel) && void 0 !== ED ? ED : Gm.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var DD;
        if (null !== this.requested) return this.requested;
        null === (DD = this.channel) || void 0 === DD || DD.close(), this.channel = null;
        const ED = this.oneShotStored;
        return this.requested = function(DD, ED, aD) {
          return new Promise((ED => {
            ED(DD())
          })).catch((DD => (null !== ED && (0, Gm.o)(ED), aD(DD), null)))
        }((() => this.host.load(ED).then((DD => (DD.setGamePackConfirm(this.confirm), this.landed = DD, DD)))), ED ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var DD;
          return null !== (DD = this.requested) && void 0 !== DD ? DD : null
        }))
      }
      setGamePackConfirm(DD) {
        var ED;
        this.confirm = DD, null === (ED = this.landed) || void 0 === ED || ED.setGamePackConfirm(DD)
      }
    }
    var en = aD(42379),
      bn = aD(42572);
    var Wn = aD(7662),
      wn = aD(42873),
      Mn = aD(8264),
      An = aD(13752);
    const Pn = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function Nn(DD) {
      return Math.round(DD / 100) / 10
    }

    function Gn(DD) {
      return DD === Tc.yc.Waiting ? 3e4 : 5e3
    }
    class tn {
      constructor(DD, ED) {
        this.line = DD, this.maxLines = ED, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(DD) {
        this.lines < this.maxLines && (this.lines++, this.line(DD))
      }
      jobSent(DD, ED, aD) {
        if (this.lastJobs.delete(DD), this.lastJobs.set(DD, {
            jobId: ED,
            sentAt: aD,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const cD of this.lastJobs.keys())
            if (!this.staleChunks.has(cD)) {
              this.lastJobs.delete(cD);
              break
            }
      }
      emptied(DD, ED) {
        const aD = this.staleChunks.get(DD);
        void 0 !== aD && (aD.emptiedAt = ED)
      }
      jobBack(DD, ED, aD) {
        const cD = this.lastJobs.get(DD);
        (null === cD || void 0 === cD ? void 0 : cD.jobId) === ED && (cD.receivedAt = aD)
      }
      jobEnded(DD, ED, aD, cD) {
        const mD = this.lastJobs.get(DD);
        (null === mD || void 0 === mD ? void 0 : mD.jobId) === ED && (mD.end = aD, mD.endedAt = cD)
      }
      stale(DD, ED, aD, cD, mD) {
        this.staleSeen++;
        const kD = this.staleChunks.get(DD);
        if (void 0 !== kD && kD.version === ED) return kD.shown = aD, kD.flags = cD, kD.audit = this.audits, void(kD.leftAt = 0);
        void 0 === kD && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(DD, {
          version: ED,
          shown: aD,
          flags: cD,
          since: mD,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(DD, ED, aD, cD) {
        this.lastAudit = {
          checked: DD,
          stale: ED,
          due: aD
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const mD = this.staleSeen === ED && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let kD = 0;
        for (const [TD, vD] of this.staleChunks) vD.audit === this.audits ? vD.reported || cD - vD.since < Gn(vD.flags) || kD >= 5 || (kD++, vD.reported = !0, this.staleLine(this.foundLine(TD, vD, cD))) : mD && this.left(TD, vD, cD);
        this.audits++
      }
      left(DD, ED, aD) {
        if (!ED.reported) return void this.staleChunks.delete(DD);
        const cD = this.lastJobs.get(DD);
        return "shown" === (null === cD || void 0 === cD ? void 0 : cD.end) && cD.endedAt >= ED.since ? (this.staleChunks.delete(DD), void this.staleLine(`stale mesh (${DD}) fixed after ${Nn(aD-ED.since)} s: job ${cD.jobId} shown`)) : ED.emptiedAt > 0 ? (this.staleChunks.delete(DD), void this.staleLine(`stale mesh (${DD}) fixed after ${Nn(aD-ED.since)} s: its old mesh went (all air)`)) : (0 === ED.leftAt && (ED.leftAt = aD), void(aD - ED.leftAt >= 1e4 && (this.staleChunks.delete(DD), this.staleLine(`stale mesh (${DD}) no longer audited for ${Nn(aD-ED.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${Nn(aD-ED.since)} s ago`))))
      }
      makeRoom() {
        let DD = null,
          ED = 1 / 0;
        for (const [aD, cD] of this.staleChunks) {
          if (cD.audit === this.audits) continue;
          const mD = cD.audit + (cD.reported ? 30 : 0);
          mD < ED && (DD = aD, ED = mD)
        }
        return null !== DD && (this.staleChunks.delete(DD), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(DD) {
        const ED = this.lastAudit;
        if (null === ED) return "";
        let aD = 0;
        for (const mD of this.staleChunks.values()) !mD.reported && DD - mD.since >= Gn(mD.flags) && aD++;
        const cD = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${ED.stale} stale, ${ED.due} due of ${ED.checked} chunks${aD>0?`, ${aD} stale unlisted`:""}${cD}`
      }
      foundLine(DD, ED, aD) {
        const cD = Object.keys(Pn).filter((DD => 0 !== (ED.flags & Tc.yc[DD]))).map((DD => `, ${Pn[DD]}`)),
          mD = ED.shown < 0 ? "no mesh on screen" : `mesh on screen v${ED.shown}`,
          kD = this.lastJobs.get(DD),
          TD = DD => `${Nn(aD-DD)} s ago`,
          vD = void 0 === kD ? "no job seen" : `last job ${kD.jobId} sent ${TD(kD.sentAt)}` + (kD.receivedAt > 0 ? `, back ${TD(kD.receivedAt)}` : ", not back") + (null !== kD.end ? `, ${kD.end} ${TD(kD.endedAt)}` : "");
        return `stale mesh (${DD}) for ${Nn(aD-ED.since)} s: voxels v${ED.version}, ${mD}${cD.join("")} | ${vD}`
      }
    }
    const Kn = 20,
      Hn = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Qn = 0;

    function rn(DD) {
      return [...DD].sort(((DD, ED) => DD - ED))
    }
    const qn = [];
    class Bn {
      constructor() {
        this.remote = (0, Gk.o)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new tn((DD => {
          this.line(DD)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(DD, ED) {
        var aD;
        const cD = null !== (aD = this.pending.get(DD)) && void 0 !== aD ? aD : [];
        cD.push({
          editAt: ED,
          meshJobId: 0
        }), this.pending.set(DD, cD)
      }
      frame(DD) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, DD - this.lastFrameAt)), this.lastFrameAt = DD, this.frames++, DD - this.windowStart >= this.summaryMs && this.summarise(DD)
      }
      sent(DD, ED, aD, cD, mD, kD, TD) {
        this.jobs.set(ED, {
          key: DD,
          sentAt: TD,
          receivedAt: 0,
          ahead: aD,
          inFlight: cD,
          capacity: mD,
          jobMs: 0
        }), this.staleMeshes.jobSent(DD, ED, TD), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, aD), this.maxCapacity = Math.max(this.maxCapacity, mD);
        for (const nD of null !== (vD = this.pending.get(DD)) && void 0 !== vD ? vD : []) {
          var vD;
          kD.includes(nD.meshJobId) || (nD.meshJobId = ED)
        }
      }
      received(DD, ED, aD) {
        const cD = this.jobs.get(DD);
        void 0 !== cD && (this.roundTrips.push(aD - cD.sentAt), cD.receivedAt = aD, cD.jobMs = ED, this.staleMeshes.jobBack(cD.key, DD, aD))
      }
      failed(DD, ED) {
        const aD = this.jobs.get(DD);
        void 0 !== aD && this.staleMeshes.jobEnded(aD.key, DD, "failed", ED), this.jobs.delete(DD)
      }
      reassign(DD, ED, aD, cD) {
        this.staleMeshes.jobEnded(DD, ED, "replaced", cD), this.jobs.delete(ED);
        for (const kD of null !== (mD = this.pending.get(DD)) && void 0 !== mD ? mD : []) {
          var mD;
          kD.meshJobId === ED && (kD.meshJobId = aD)
        }
      }
      applied(DD, ED, aD) {
        this.staleMeshes.jobEnded(DD, ED, "shown", aD);
        const cD = this.jobs.get(ED);
        this.jobs.delete(ED), void 0 !== cD && this.show(DD, cD, aD, (DD => DD.meshJobId === ED))
      }
      emptied(DD, ED, aD) {
        if (this.staleMeshes.emptied(DD, aD), !ED) return;
        const cD = {
          key: DD,
          sentAt: aD,
          receivedAt: aD,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(DD, cD, aD, (() => !0))
      }
      stale(DD, ED, aD, cD, mD) {
        this.staleMeshes.stale(DD, ED, aD, cD, mD)
      }
      audited(DD, ED, aD, cD) {
        this.staleMeshes.audited(DD, ED, aD, cD)
      }
      recordsLost(DD) {
        this.staleMeshes.recordsLost(), this.line(`${DD} core records lost to a full log`)
      }
      line(DD) {
        if (this.remote) {
          if (200 === Qn && (Qn++, (0, Gk.k)("remesh", "line cap (200) reached: no more remesh lines this page")), Qn > 200) return;
          Qn++
        }(0, Gk.k)("remesh", DD)
      }
      show(DD, ED, aD, cD) {
        const mD = this.pending.get(DD);
        if (!mD) return;
        const kD = mD.filter((mD => !cD(mD) || (this.record(DD, mD.editAt, ED, aD), !1)));
        kD.length > 0 ? this.pending.set(DD, kD) : this.pending.delete(DD)
      }
      report(DD) {
        this.reported += DD, this === Jn && this.reported >= Kn && null !== Rn && (Rn(), Rn = null)
      }
      record(DD, ED, aD, cD) {
        const mD = {
          totalMs: cD - ED,
          slotMs: aD.sentAt - ED,
          workerMs: aD.receivedAt - aD.sentAt,
          applyMs: cD - aD.receivedAt,
          ahead: aD.ahead,
          inFlight: aD.inFlight,
          capacity: aD.capacity,
          jobMs: aD.jobMs
        };
        if (this.edits[this.nextEdit] = mD, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(mD.totalMs), this.report(1), mD.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const kD = DD => Math.round(DD);
        this.line(`slow edit (${DD}) shown in ${kD(mD.totalMs)} ms: slot ${kD(mD.slotMs)}, worker ${kD(mD.workerMs)} (${mD.ahead} ahead, ${mD.inFlight}/${mD.capacity} in flight; job ${kD(mD.jobMs)}), apply ${kD(mD.applyMs)}`)
      }
      summarise(DD) {
        const ED = (DD - this.windowStart) / 1e3;
        for (const [aD, cD] of this.pending) {
          const ED = cD.filter((ED => DD - ED.editAt <= 1e4));
          this.gaveUp += cD.length - ED.length, this.report(cD.length - ED.length), ED.length > 0 ? this.pending.set(aD, ED) : this.pending.delete(aD)
        }
        for (const [aD, cD] of this.jobs) DD - cD.sentAt > (cD.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(aD);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const aD = rn(this.roundTrips),
            cD = rn(this.windowEdits),
            mD = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/ED)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,An.f)(aD,.5))} max ${Math.round((0,An.f)(aD,1))} ms | ${cD.length} edits shown, p50 ${Math.round((0,An.f)(cD,.5))} max ${Math.round((0,An.f)(cD,1))} ms${mD>0?`, ${mD} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(DD)}`)
        }
        this.windowStart = DD, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const DD = Hn.map((DD => {
          const ED = rn(this.edits.map((ED => ED[DD])));
          return `${DD}: p50 ${Math.round((0,An.f)(ED,.5))} p90 ${Math.round((0,An.f)(ED,.9))} max ${Math.round((0,An.f)(ED,1))}`
        }));
        return [`${this.edits.length} edits`, ...DD].join("\n")
      }
      dump() {
        const DD = this.edits.map((DD => Hn.map((ED => Math.round(10 * DD[ED]) / 10)).join(",")));
        return [this.stats(), Hn.join(","), ...DD].join("\n")
      }
    }
    let Jn = null,
      Rn = null,
      Xn = !1;

    function Ln() {
      return new Promise((DD => {
        null !== Jn && Jn.reported >= Kn ? DD() : Rn = DD
      }))
    }
    const xn = Tc.Rb + 1,
      zn = 4096 * xn;
    class fn {
      constructor(DD, ED) {
        this.log = DD, this.take = ED, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(DD, ED) {
        const aD = this.take();
        for (let mD = Tc.Pb; mD + Tc.Rb <= aD.length; mD += Tc.Rb) this.hold(aD, mD, DD);
        if (aD.length >= Tc.Pb && aD[0] > 0) {
          const ED = new Array(Tc.Rb).fill(0);
          ED[0] = -1, ED[4] = aD[0], this.hold(ED, 0, DD)
        }
        const cD = this.held;
        if (ED || !(cD.length < zn)) {
          for (let ED = 0; ED < cD.length; ED += xn) this.feed(ED, DD);
          cD.length = 0, ED && this.log.frame(DD)
        }
      }
      hold(DD, ED, aD) {
        for (let cD = ED; cD < ED + Tc.Rb; cD++) this.held.push(DD[cD]);
        this.held.push(aD)
      }
      feed(DD, ED) {
        var aD;
        const cD = this.held,
          mD = (kD = cD[DD + 1], TD = cD[DD + 2], vD = cD[DD + 3], `${kD},${TD},${vD}`);
        var kD, TD, vD;
        const nD = cD[DD + 4],
          sD = cD[DD + Tc.Rb],
          [ID, uD, yD] = [cD[DD + 5], cD[DD + 5 + 1], cD[DD + 5 + 2]];
        switch (cD[DD]) {
          case Tc.vc.Edit:
            this.log.edit(mD, sD);
            break;
          case Tc.vc.Sent:
            this.latest.set(mD, nD), this.log.sent(mD, nD, ID, uD, yD, null !== (aD = this.unshown.get(mD)) && void 0 !== aD ? aD : qn, sD);
            break;
          case Tc.vc.Done: {
            this.log.received(nD, ID / 1e3, sD);
            const DD = this.unshown.get(mD);
            void 0 === DD ? this.unshown.set(mD, [nD]) : DD.push(nD);
            break
          }
          case Tc.vc.Failed: {
            const DD = this.latest.get(mD);
            void 0 !== DD && DD !== nD ? this.log.reassign(mD, nD, DD, sD) : this.log.failed(nD, sD), this.ended(mD, nD);
            break
          }
          case Tc.vc.Shown:
            this.log.applied(mD, nD, ED), this.ended(mD, nD);
            break;
          case Tc.vc.Replaced:
            this.log.reassign(mD, nD, ID, sD), this.ended(mD, nD);
            break;
          case Tc.vc.Emptied: {
            const DD = 1 === ID;
            this.log.emptied(mD, DD, ED);
            break
          }
          case -1:
            this.log.recordsLost(nD);
            break;
          case Tc.vc.Stale:
            this.log.stale(mD, ID, uD, yD, sD);
            break;
          case Tc.vc.Audit:
            this.log.audited(ID, uD, yD, sD);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${cD[DD]}`)
        }
      }
      ended(DD, ED) {
        this.latest.get(DD) === ED && this.latest.delete(DD);
        const aD = this.unshown.get(DD);
        if (void 0 === aD) return;
        const cD = aD.indexOf(ED);
        cD >= 0 && aD.splice(cD, 1), 0 === aD.length && this.unshown.delete(DD)
      }
    }
    let hn = null;

    function Yn(DD) {
      hn = new fn(function() {
        const DD = new Bn;
        return Jn = DD, (0, Gk.o)() || ((0, Gk.g)("remesh", (() => DD.dump())), (0, Gk.b)("remeshStats", (() => {
          console.log(DD.stats())
        })), Xn || (Xn = !0, (0, Mn.b)((ED => {
          DD.line(ED)
        }), Ln))), DD
      }(), DD)
    }
    var Un = aD(6536);
    class pn {
      constructor(DD, ED) {
        this.takeRows = DD, this.askedAtMs = ED, this.asks = 0
      }
      frame(DD) {
        if (DD - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = DD, this.asks++;
        const ED = gn(this.takeRows);
        return ED.length > 0 && (0, FD.bb)({
          rows: ED,
          atView: !1
        }), ED.length > 0 || 15 === this.asks
      }
    }

    function gn(DD) {
      return DD().map((DD => {
        const [ED, aD] = DD.split(" ");
        return {
          value: "held_n" === ED || "held_none" === ED ? `${ED}:${(0,Un.g)()}` : ED,
          amount: Number(aD)
        }
      }))
    }
    var Zn = aD(6922);
    const On = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      dn = new Set(["creativeFlat", "skyGrid"]);
    var Ds = aD(6546);
    const Es = "its script failed",
      as = "the block and item tables did not load",
      cs = new Uint8Array(0);
    class ms {
      constructor(DD) {
        this.options = DD, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === DD.module || DD.traps.count > 3 ? this.giveUp() : DD.write(0, kc.we.WorldgenStarted, 0, 0, cs)
      }
      take(DD, ED) {
        if (!this.gone && !this.coreWaits)
          if (DD === kc.Ae.WorldgenSeed) {
            const DD = 0 === ED.byteLength ? null : this.options.decodeSettings(ED);
            null === DD ? this.release() : function(DD, ED) {
              if ((null === DD || void 0 === DD ? void 0 : DD.byteLength) !== ED.byteLength) return !1;
              for (let aD = 0; aD < DD.byteLength; aD++)
                if (DD[aD] !== ED[aD]) return !1;
              return !0
            }(this.seed, ED) || (this.seed = ED.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: DD
            }, []), null !== DD ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (DD === kc.Ae.Generate) {
          var aD;
          const DD = new DataView(ED.buffer, ED.byteOffset, kc.qe),
            cD = null !== (aD = this.pool.pop()) && void 0 !== aD ? aD : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: DD.getUint32(0, !0),
            x: DD.getInt32(4, !0),
            y: DD.getInt32(8, !0),
            z: DD.getInt32(12, !0),
            bytes: cD
          }, [cD])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, kc.we.WorldgenStarted, 0, 0, cs)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var DD;
        if (this.coreWaits) return null;
        return (null !== (DD = this.held) && void 0 !== DD ? DD : []).filter((DD => {
          let {
            message: ED
          } = DD;
          return "generate" === ED.type
        })).length + this.unanswered
      }
      stop() {
        var DD;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (DD = this.worker) || void 0 === DD || DD.terminate(), this.worker = null, this.unanswered = 0
      }
      post(DD, ED) {
        null !== this.held ? this.held.push({
          message: DD,
          transfer: ED
        }) : null !== this.worker && this.postTo(this.worker, DD, ED)
      }
      postTo(DD, ED, aD) {
        DD.postMessage(ED, aD), "generate" === ED.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var DD, ED, aD;
        this.endWatch(), null === (DD = this.worker) || void 0 === DD || DD.terminate(), this.worker = null, this.unanswered = 0, null === (ED = (aD = this.options).onMemoryGone) || void 0 === ED || ED.call(aD)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((DD => {
          this.createWorker = DD, this.wanted && this.start()
        }), (DD => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(DD))
        })))
      }
      start() {
        const {
          module: DD
        } = this.options, ED = this.createWorker;
        if (this.gone || null === DD || null === ED) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let aD;
        this.startsWithoutResult++;
        try {
          aD = ED()
        } catch (mD) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", mD), this.lastLoss = `it did not start (${String(mD)})`, void this.start()
        }
        this.worker = aD, aD.onmessage = DD => {
          let {
            data: ED
          } = DD;
          this.worker === aD && this.onReply(aD, ED)
        }, aD.onerror = DD => {
          DD.preventDefault(), this.worker === aD && this.lose(DD.message || Es)
        };
        try {
          aD.postMessage({
            type: "start",
            module: DD,
            Sy: cD.f.Sy
          })
        } catch (mD) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", mD), this.lastLoss = `it could not be sent the module (${String(mD)})`, aD.terminate(), this.worker = null, void this.start()
        }
        this.watch = new pT.h(pT.e, (DD => {
          this.lose((0, pT.l)(DD), (() => {
            this.options.onStartTimeout(DD)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(DD, ED) {
        switch (ED.type) {
          case "started": {
            this.endWatch();
            const ED = this.held;
            if (null === ED) {
              this.coreWaits = !1, this.options.write(0, kc.we.WorldgenStarted, 0, 0, cs);
              break
            }
            this.held = null;
            for (const {
                message: aD,
                transfer: cD
              }
              of ED) this.postTo(DD, aD, cD);
            break
          }
          case "lost":
            ED.trap ? this.trapped(ED.trap) : this.lose(ED.reason);
            break;
          case "memory":
            var aD, cD;
            null === (aD = (cD = this.options).onMemoryStats) || void 0 === aD || aD.call(cD, ED.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, ED.status === kc.Nb.Trapped) {
              this.recycle(ED.bytes), this.trapped(ED.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(ED.ticket, kc.we.WorldgenResult, ED.status, ED.workerUs, new Uint8Array(ED.bytes, 0, ED.len)), this.recycle(ED.bytes), ED.spare && this.recycle(ED.spare)
        }
      }
      trapped(DD) {
        const ED = ++this.options.traps.count;
        this.startsWithoutResult = 0, ED <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(DD, ED, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${ED} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(DD, ED, !1))
      }
      lose(DD, ED) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${DD}`), this.lastLoss = DD, this.endWorker(), this.gone || (ED ? ED() : this.options.onWorkerLost(DD, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, kc.we.WorldgenLost, kc.Be.Lost, 0, cs), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, kc.we.WorldgenLost, kc.Be.Gone, 0, cs)
      }
      endWatch() {
        var DD;
        null === (DD = this.watch) || void 0 === DD || DD.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: DD
            }
            of this.held) "generate" === DD.type && this.recycle(DD.bytes);
          this.held.length = 0
        }
      }
      recycle(DD) {
        this.pool.length < 16 && DD.byteLength > 0 && DD.byteLength <= 16384 && this.pool.push(DD)
      }
    }

    function ks(DD) {
      return "string" !== typeof DD || 2 !== DD.length && ":" !== DD[2] ? null : DD[0] + DD[1]
    }
    const Ts = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function vs(DD) {
      if (function(DD) {
          for (let ED = 0; ED < Ts.length; ED++)
            if (DD === Ts[ED]) return !0;
          return !1
        }(DD)) return !1;
      const ED = ks(DD);
      return "op" === ED || "ep" === ED || "wi" === ED || "pp" === ED || "fp:call" === DD || "fp:t" === DD
    }

    function ns(DD) {
      if ("string" !== typeof DD) return !1;
      return "o" === DD[0] && "p" === DD[1] && (2 === DD.length || ":" === DD[2]) || "fp:call" === DD || "2" === DD || "t" === DD || "a" === DD
    }

    function ss(DD) {
      let ED = DD.length - 1;
      for (let aD = 0; aD < 2; aD++) {
        const aD = ED;
        for (; ED >= 0 && DD[ED] >= "0" && DD[ED] <= "9";) ED--;
        if (ED < 0 || ED === aD || ":" !== DD[ED]) return -1;
        ED--
      }
      return ED + 1
    }

    function Is(DD) {
      return "unknown" === DD || ss(DD) >= 0
    }

    function us(DD, ED) {
      return DD[ED] >= "\ud800" && DD[ED] <= "\udbff" && ED + 1 < DD.length && DD[ED + 1] >= "\udc00" && DD[ED + 1] <= "\udfff" ? 2 : 1
    }

    function ys(DD, ED, aD) {
      return 2 === aD ? 4 : DD[ED] <= "\x7f" ? 1 : DD[ED] <= "\u07ff" ? 2 : 3
    }

    function Ss(DD, ED, aD) {
      let cD = 0;
      for (; cD < ED;) {
        const ED = us(DD, cD),
          mD = ys(DD, cD, ED);
        if (mD > aD) break;
        aD -= mD, cD += ED
      }
      return cD
    }

    function Cs(DD, ED) {
      let aD = ED + 8;
      if (ED < DD.length && "-" === DD[ED]) aD = ED + 1;
      else
        for (let cD = ED; cD < aD; cD++)
          if (cD >= DD.length || !(DD[cD] >= "0" && DD[cD] <= "9" || DD[cD] >= "a" && DD[cD] <= "f")) return -1;
      return aD < DD.length && " " === DD[aD] ? aD + 1 : -1
    }

    function Fs(DD, ED) {
      const aD = Cs(DD, ED),
        cD = aD < 0 ? -1 : Cs(DD, aD);
      return cD < 0 ? null : {
        script: aD,
        where: cD
      }
    }

    function Vs(DD) {
      let ED = "so:";
      const aD = Ss(DD, DD.length, 62 - ED.length);
      for (let cD = 0; cD < aD; cD++) ED += DD[cD];
      return ED
    }
    const es = "BABYLON ",
      bs = "DECODE ",
      Ws = "BABYLON@ ",
      ws = "BABYLON~ ",
      Ms = "BABYLON~@ ",
      As = "BABYLON+ ";
    const Ps = ["1", "2+", "10+", "100+", "1000+"];

    function Ns(DD, ED) {
      return Vs(As + DD + " " + function(DD) {
        return Ps[DD >= 1e3 ? 4 : DD >= 100 ? 3 : DD >= 10 ? 2 : DD >= 2 ? 1 : 0]
      }(ED))
    }
    var Gs = aD(54),
      ts = aD(4168),
      Ks = aD(44841),
      Hs = aD(45159),
      Qs = aD(42655);

    function rs(DD, ED) {
      for (let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; aD + ED.length <= DD.length; aD++) {
        let cD = 0;
        for (; cD < ED.length && DD[aD + cD] === ED[cD];) cD++;
        if (cD === ED.length) return aD
      }
      return -1
    }
    const qs = ["chrome-extension", "extension"],
      Bs = ["http", "https", "ws", "wss", "ftp"],
      Rs = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Xs = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function os(DD) {
      const ED = rs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", DD);
      return -1 === ED ? DD : "abcdefghijklmnopqrstuvwxyz" [ED]
    }

    function Ls(DD, ED, aD, cD) {
      for (let mD = 0; mD < cD.length; mD++)
        if (aD - ED === cD[mD].length && rs(DD, cD[mD], ED) === ED) return !0;
      return !1
    }

    function xs(DD, ED) {
      const aD = rs(DD, "://");
      if (-1 === aD) return DD;
      let cD = "";
      for (let nD = 0; nD < aD; nD++) cD += os(DD[nD]);
      const mD = cD + "://";
      let kD = "";
      for (let nD = aD + 3; nD < DD.length && (":" !== DD[nD] || "[" === kD[0]); nD++) kD += os(DD[nD]);
      if ("" === kD) return mD;
      if (function(DD, ED) {
          for (let aD = rs(DD, ED); - 1 !== aD; aD = rs(DD, ED, aD + 1))
            for (let cD = aD + ED.length; cD < DD.length; cD++) {
              const ED = DD[cD];
              if ("@" === ED) return !0;
              if ("/" === ED || "\n" === ED || " " === ED || "?" === ED || "#" === ED) break
            }
          return !1
        }(ED, DD)) return mD + "-";
      const TD = Ls(cD, 0, cD.length, Bs);
      if (TD && "[" === kD[0]) return mD + "ip";
      for (let nD = 0; nD < kD.length; nD++)
        if (!((vD = kD[nD]) >= "a" && vD <= "z" || vD >= "0" && vD <= "9" || "." === vD || "-" === vD || "_" === vD)) return mD + "-";
      var vD;
      return Ls(cD, 0, cD.length, qs) ? mD + kD : mD + (TD ? function(DD) {
        let ED = DD.length;
        ED > 0 && "." === DD[ED - 1] && ED--;
        let aD = 0,
          cD = -1,
          mD = -1;
        for (let vD = 0; vD < ED; vD++) "." === DD[vD] && (mD = cD, cD = aD, aD = vD + 1);
        let kD = aD < ED;
        for (let vD = aD; vD < ED; vD++) kD = kD && DD[vD] >= "0" && DD[vD] <= "9";
        if (kD || ED - aD > 2 && "0" === DD[aD] && "x" === DD[aD + 1]) return "ip";
        if (-1 === cD || Ls(DD, aD, ED, Rs)) return "local";
        let TD = "";
        for (let vD = ED - aD === 2 && Ls(DD, cD, aD - 1, Xs) && -1 !== mD ? mD : cD; vD < ED; vD++) TD += DD[vD];
        return TD
      }(kD) : "-")
    }
    const zs = /[(@\s]([^\s(@]+)$/,
      fs = /:\d/;

    function ls(DD) {
      return "(" === DD || ")" === DD || "@" === DD || "," === DD || " " === DD || "\t" === DD
    }

    function hs(DD, ED) {
      let aD = ED;
      for (; aD > 0 && !ls(DD[aD - 1]);) aD--;
      let cD = ED;
      for (; cD < DD.length && !ls(DD[cD]);) cD++;
      let mD = "";
      for (let kD = aD; kD < cD; kD++) mD += DD[kD];
      return mD
    }
    const Ys = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Us = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ps = ".user.js";
    const gs = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Zs(DD, ED) {
      let aD = "";
      for (let cD = ED.index + ED[0].length; cD < DD.length; cD++) aD += DD[cD];
      return aD
    }

    function Os(DD, ED) {
      return 0 === rs(ED[0], Gs.d) ? function(DD, ED) {
        if (function(DD, ED) {
            const aD = "blob:",
              cD = ED.index - 5;
            let mD = 0;
            for (; cD >= 0 && mD < 5 && DD[cD + mD] === aD[mD];) mD++;
            return 5 === mD
          }(DD, ED)) return "blob:" + Gs.d;
        const aD = (0, LT.l)(LT.$, gs, [Zs(DD, ED)]);
        return Gs.d + (null === aD ? "" : aD[1])
      }(DD, ED) : xs(ED[0], DD)
    }

    function ds(DD, ED) {
      let aD = 0;
      for (; aD < Ys.length && Ys[aD].origin !== ED[0];) aD++;
      if (aD === Ys.length) return Os(DD, ED);
      const cD = (0, LT.l)(LT.$, Us, [Zs(DD, ED)]),
        mD = null === cD ? "" : function(DD) {
          let ED = DD.length,
            aD = 0;
          for (; aD < 8 && ED > 8 && DD[ED - 8 + aD] === ps[aD];) aD++;
          8 === aD && (ED -= 8);
          let cD = "",
            mD = !1;
          for (let kD = 0; kD < ED; kD++) {
            let ED = DD[kD];
            "+" === ED ? ED = " " : "%" === ED && (ED = "2" === DD[kD + 1] && "0" === DD[kD + 2] ? " " : "_", kD += 2), -1 !== rs("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", ED) ? (cD += ED, mD = !1) : mD || (cD += "_", mD = !0)
          }
          return cD
        }(cD[1]);
      return "" === mD ? ED[0] : Ys[aD].tag + " " + mD
    }

    function DI(DD, ED, aD) {
      const cD = (0, Gs.h)(DD);
      let mD = 0;
      for (; mD < aD && -1 === rs(cD, ED[mD]);) mD++;
      return kD = EI(cD, mD < aD ? ED[mD] : null), Vs(bs + kD);
      var kD
    }

    function EI(DD, ED) {
      var aD;
      const cD = /[^\n]+/g,
        mD = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        kD = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let TD = null,
        vD = null,
        nD = (0, LT.l)(LT.$, cD, [DD]);
      for (; null !== nD;) {
        const aD = (0, LT.l)(LT.$, mD, [nD[0]]),
          sD = null === ED ? -1 : rs(nD[0], ED);
        if (-1 !== sD) {
          if (null !== aD) return ds(nD[0], aD);
          const DD = hs(nD[0], sD),
            ED = (0, LT.l)(LT.$, zs, [nD[0]]),
            cD = null !== (0, LT.l)(LT.$, fs, [DD]) ? DD : null === ED ? null : ED[1],
            mD = null === cD ? null : (0, LT.l)(LT.$, kD, [cD]);
          if (null !== mD && "" !== mD[1]) return mD[1]
        }
        null !== aD && (null === TD ? TD = aD[0] : null === vD && aD[0] !== TD && (vD = Os(nD[0], aD))), nD = (0, LT.l)(LT.$, cD, [DD])
      }
      return null !== (aD = vD) && void 0 !== aD ? aD : null === TD ? "none" : "own"
    }
    const aI = /:(\d+):(\d+)\)?$/;

    function cI(DD, ED) {
      const aD = (0, LT.l)(LT.$, aI, [ED]);
      return null === aD ? DD : DD + ":" + aD[1] + ":" + aD[2]
    }

    function mI(DD) {
      const ED = /[^\n]+/g,
        aD = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let cD = null,
        mD = "",
        kD = !1,
        TD = (0, LT.l)(LT.$, ED, [DD]);
      for (; null !== TD;) {
        const vD = (0, LT.l)(LT.$, aD, [TD[0]]),
          nD = null === vD ? (0, LT.l)(LT.$, zs, [TD[0]]) : null,
          sD = null !== nD && null !== (0, LT.l)(LT.$, fs, [nD[1]]) && 0 !== rs(nD[1], "wasm:") ? nD[1] : null;
        if (null === cD) null !== vD ? (cD = vD[2], mD = vD[4]) : null !== sD && (cD = "");
        else if (null !== vD) {
          if (kD = !0, "" !== vD[1]) return {
            reader: "inline",
            frame: cI("blob", TD[0])
          };
          if (vD[2] !== cD) {
            const DD = "moz-extension" === vD[3] || "safari-web-extension" === vD[3];
            let ED = "";
            for (let aD = 0; aD < vD[5].length && aD < 20; aD++) ED += vD[5][aD];
            return {
              reader: DD ? vD[3] : vD[2],
              frame: cI("" === ED ? "-" : ED, TD[0])
            }
          }
          if (vD[4] !== mD) return {
            reader: "inline",
            frame: cI("inline", TD[0])
          }
        } else if (null !== sD) {
          const DD = -1 !== rs(TD[0], "userscript") || -1 !== rs(TD[0], ".user.js");
          return {
            reader: DD ? "userscript" : "inline",
            frame: cI(DD ? "userscript" : "eval", TD[0])
          }
        }
        TD = (0, LT.l)(LT.$, ED, [DD])
      }
      const vD = kD ? "own" : "unknown";
      return {
        reader: vD,
        frame: vD
      }
    }

    function kI(DD) {
      return ED = xs(mI(DD).reader, DD), Vs(es + ED);
      var ED
    }

    function TI(DD, ED) {
      return aD = uI(ED), cD = mI(DD).frame, Vs(Ws + aD + " " + cD);
      var aD, cD
    }
    const vI = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function nI(DD) {
      let ED = "",
        aD = 0,
        cD = 0;
      for (let mD = 0; mD <= DD.length; mD++)
        if (mD === DD.length || "\n" === DD[mD]) {
          let kD = "";
          for (let ED = cD; ED < mD; ED++) kD += DD[ED];
          if (1 === aD && null !== (0, LT.l)(LT.$, vI, [kD])) {
            cD = mD + 1;
            continue
          }
          1 === aD ? aD = 2 : 0 === aD && -1 !== rs(kD, "://") && (aD = 1), ED += kD + "\n", cD = mD + 1
        } return ED
    }

    function sI(DD) {
      const ED = nI(DD);
      return aD = xs(mI(ED).reader, ED), Vs(ws + aD);
      var aD
    }

    function II(DD, ED) {
      return aD = uI(ED), cD = mI(nI(DD)).frame, Vs(Ms + aD + " " + cD);
      var aD, cD
    }

    function uI(DD) {
      if ("string" !== typeof DD || 0 === DD.length) return "-";
      let ED = 2166136261;
      const aD = DD.length < 4096 ? DD.length : 4096;
      for (let mD = 0; mD <= aD; mD++) ED ^= mD === aD ? DD.length : (0, LT.l)(LT.jb, DD, [mD]), ED = ED + (ED << 1) + (ED << 4) + (ED << 7) + (ED << 8) + (ED << 24) >>> 0;
      let cD = "";
      for (let mD = 28; mD >= 0; mD -= 4) cD += "0123456789abcdef" [ED >>> mD & 15];
      return cD
    }
    const yI = (DD, ED) => DD.includes(ED),
      SI = DD => {
        try {
          return DD()
        } catch {
          return !1
        }
      },
      CI = -1,
      FI = DD => {
        try {
          return DD()
        } catch {
          return CI
        }
      };

    function jI(DD, ED) {
      return {
        probe: (aD, cD, mD) => {
          try {
            return ((aD, cD, mD) => {
              switch (aD) {
                case kc.Mc.StackCheck:
                  return ED.stackCheck() ? 1 : 0;
                case kc.Mc.ConfirmMesh:
                  return ED.confirmMesh();
                case kc.Mc.IndexPassReplaced:
                  return ED.indexPassReplaced() ? 1 : 0;
                case kc.Mc.ProductSubChanged:
                  return ED.productSubChanged() ? 1 : 0;
                case kc.Mc.RenderStatus:
                  return ED.Vu();
                case kc.Mc.Held:
                  return ED.held();
                case kc.Mc.PlayerKilledSubs:
                  return ED.playerKilledSubs();
                case kc.xb: {
                  const aD = ED.getComplete();
                  return null === aD ? 0 : (0, LT.l)(LT.v, LT.pb, [aD, new LT.c((0, LT.G)(DD()), cD, mD)]).written
                }
                default:
                  return 0
              }
            })(aD, cD, mD)
          } catch {
            return kc.Fc
          }
        }
      }
    }
    class VI {
      constructor(DD) {
        this.write = DD, this.flagsWritten = 0, this.written = (0, LT.o)(null)
      }
      My(DD) {
        let {
          flags: ED,
          values: aD
        } = DD;
        for (let cD = 0; cD < aD.length; cD++) this.value(aD[cD][0], aD[cD][1]);
        this.setFlags(ED | kc.l.Ready)
      }
      value(DD, ED) {
        this.written[DD] !== ED && this.write(DD, ED, 0) && (this.written[DD] = ED)
      }
      setFlags(DD) {
        const ED = DD & ~this.flagsWritten;
        0 !== ED && this.write(kc.v.Flags, ED, ED) && (this.flagsWritten |= ED)
      }
      originStackHit() {
        return this.write(kc.v.Flags, kc.l.OriginStackHit, kc.l.OriginStackHit)
      }
    }
    const eI = {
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
      bI = 1e3;
    let WI;
    const wI = [1, "length", 0, void 0, 2, 114, 164, 88, !1, 6, !0, "a", null, 3, "p", "c3RhY2", "cw==", 32, "c", 5, 200, 1e5, 60, "s=", "=", ";", 105, 7, 10, "d", 109, "l", 47, 19, 206, "h", 4, "e", "b", 97, 198, "Q", ".", 44, 163, "string", "stack", "name", 210, 249, 243, " ", 138, 64, ")", 87, 151, 142, "(c=ak(<~F$VU'", "9f)~><&85dBPL", "-module/from", "q:function()", "{var ad=ad=>", "b(ad-29);if(", "!T.r[(typeof", " ab==ad(123)", "?", 205, 132, "o", 139, 24, 1e3, "expire", ";path=", "/", "functi", "on", "s", 232, "protot", "ype", "decode", "replac", "ed", "code", "I=", "eTR5bm", "3m", 119, "t", "r", "C", "ce", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "getOwn", "Proper", "tyDesc", "riptor", "get", "f", "v", "q", "mb", "j", "k", 234, 212, 31, "None", 236, 11, "En", "tOverw", "ritten", "plete"];

    function MI() {}

    function AI() {
      AI = function() {}
    }
    WI = function(DD) {
      let ED = arguments[wI[1]] > wI[0] && arguments[wI[0]] !== wI[3] ? arguments[wI[0]] : (...DD) => (DD[wI[1]] = wI[2], "qH91P4" + wI[31] in MI && function(...DD) {
          AI(DD[wI[1]] = wI[2], DD[wI[11]] = function(ED, aD) {
            return DD[wI[0]]({}, ED, aD)
          }, DD[wI[0]] = function(...ED) {
            if (AI(ED[wI[1]] = wI[13], ED[-wI[6]] = {}), ED[wI[2]][ED[wI[0]] + ED[wI[4]]] !== wI[3]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]];
            if (ED[wI[0]] === ED[wI[4]]) return wI[10];
            for (ED[wI[5]] = wI[2]; ED[wI[5]] < ED[wI[0]].length; ED[wI[5]]++) ED[-wI[6]][ED[wI[0]][ED[wI[5]]]] === wI[3] && (ED[-wI[6]][ED[wI[0]][ED[wI[5]]]] = wI[2]), ED[-wI[6]][ED[wI[4]][ED[wI[5]]]] === wI[3] && (ED[-wI[6]][ED[wI[4]][ED[wI[5]]]] = wI[2]), AI(ED[-wI[6]][ED[wI[0]][ED[wI[5]]]]++, ED[-wI[6]][ED[wI[4]][ED[wI[5]]]]--);
            for (ED[wI[7]] in ED[-wI[6]])
              if (ED[-wI[6]][ED[wI[7]]] !== wI[2]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8];
            for (ED[wI[9]] = wI[0]; ED[wI[9]] < ED[wI[0]].length; ED[wI[9]]++)
              if (DD[wI[0]](ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[9]]), ED[wI[4]].substr(wI[2], ED[wI[9]])) && DD[wI[0]](ED[wI[2]], ED[wI[0]].substr(ED[wI[9]]), ED[wI[4]].substr(ED[wI[9]])) || DD[wI[0]](ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[9]]), ED[wI[4]].substr(ED[wI[4]].length - ED[wI[9]])) && DD[wI[0]](ED[wI[2]], ED[wI[0]].substr(ED[wI[9]]), ED[wI[4]].substr(wI[2], ED[wI[4]].length - ED[wI[9]]))) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[10], wI[10];
            return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8]
          }, console.log(DD[wI[11]]))
        }(), wI[12]),
        aD = arguments[wI[1]] > wI[4] && arguments[wI[4]] !== wI[3] ? arguments[wI[4]] : wI[12],
        cD = arguments[wI[1]] > wI[13] && arguments[wI[13]] !== wI[3] ? arguments[wI[13]] : "";
      const mD = window,
        kD = (wI[2], LT[wI[14]])("RXJyb3" + wI[86]),
        TD = (wI[2], LT[wI[14]])(wI[15] + wI[23]),
        vD = LT.n,
        sD = (wI[2], LT[wI[14]])(wI[15] + "tUcmFjZUxpbWl0"),
        ID = (wI[2], LT[wI[14]])("bmF0aXZl"),
        uD = [(wI[2], LT[wI[14]])("bWFpbi5qcw=="), (wI[2], LT[wI[14]])("aW5kZXguanM="), (wI[2], LT[wI[14]])("dXNlcnNjcmlwdA=="), (wI[2], LT[wI[14]])("Y29udGVudC5q" + wI[16]), (wI[2], LT[wI[14]])("b3B0aW9ucy5q" + wI[16]), (wI[2], LT[wI[14]])("cG9wdXAuanM="), (wI[2], LT[wI[14]])("LnVzZXIuanM="), (wI[2], LT[wI[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        yD = function(DD) {
          "KVJ0ycA" in MI && function(...DD) {
            DD[wI[1]] = wI[2]
          }();
          let ED = arguments[wI[1]] > wI[0] && arguments[wI[0]] !== wI[3] ? arguments[wI[0]] : wI[8];
          const aD = mD[kD],
            cD = aD;
          try {
            function FD(...DD) {
              AI(DD[wI[1]] = wI[2], DD[wI[11]] = function(DD) {
                var ED, aD, cD, mD, kD = DD.length;
                for (AI(ED = [], aD = wI[2], cD = wI[2], DD.sort(((DD, ED) => DD - ED))), mD = wI[2]; mD < kD; mD++)
                  if (!(mD > wI[2] && DD[mD] === DD[mD - wI[0]]))
                    for (AI(aD = mD + wI[0], cD = kD - wI[0]); aD < cD;)
                      if (DD[mD] + DD[aD] + DD[cD] < wI[2]) aD++;
                      else if (DD[mD] + DD[aD] + DD[cD] > wI[2]) cD--;
                else {
                  for (ED.push([DD[mD], DD[aD], DD[cD]]); aD < cD && DD[aD] === DD[aD + wI[0]];) aD++;
                  for (; aD < cD && DD[cD] === DD[cD - wI[0]];) cD--;
                  AI(aD++, cD--)
                }
                return ED
              }, console.log(DD[wI[11]]))
            }
            if ("rKkOr_" in MI && FD(), cD[sD] < wI[21]) {
              function jD(...DD) {
                DD[wI[1]] = wI[2]
              }
              "NMhDEo" in MI && jD(), cD[sD] = wI[21]
            }
          } catch {
            return wI[18], wI[12]
          }
          const nD = !ED && (wI[2], LT.L)(aD);
          let ID, yD = "string" === typeof(SD = (new aD)[TD]) ? SD : `${SD}`;
          var SD;
          if (!nD) {
            const VD = {},
              eD = cD[vD];
            if (typeof eD === wI[76] + wI[77]) {
              function bD(...DD) {
                AI(DD[wI[1]] = wI[2], DD[wI[18]] = function(...DD) {
                  for (AI(DD[wI[1]] = wI[0], DD[wI[11]] = wI[2], DD[-wI[28]] = {}, DD[wI[13]] = wI[2], DD[wI[29]] = wI[2], DD[-wI[6]] = wI[2], DD[wI[9]] = DD[wI[2]].length), DD[wI[27]] = wI[2]; DD[wI[27]] < DD[wI[9]]; DD[wI[27]]++) {
                    for (AI(DD[-wI[28]] = {}, DD[wI[13]] = wI[2], DD[wI[29]] = wI[0]), DD[wI[30]] = DD[wI[27]] + wI[0]; DD[wI[30]] < DD[wI[9]]; DD[wI[30]]++) DD[wI[2]][DD[wI[27]]].x !== DD[wI[2]][DD[wI[30]]].x || DD[wI[2]][DD[wI[27]]].y !== DD[wI[2]][DD[wI[30]]].y ? (DD[wI[2]][DD[wI[27]]].y === DD[wI[2]][DD[wI[30]]].y ? DD[-wI[6]] = Number.MAX_SAFE_INTEGER : DD[-wI[6]] = (DD[wI[2]][DD[wI[27]]].x - DD[wI[2]][DD[wI[30]]].x) / (DD[wI[2]][DD[wI[27]]].y - DD[wI[2]][DD[wI[30]]].y), DD[-wI[28]][DD[-wI[6]]] || (DD[-wI[28]][DD[-wI[6]]] = wI[2]), AI(DD[-wI[28]][DD[-wI[6]]]++, DD[wI[13]] = Math.max(DD[wI[13]], DD[-wI[28]][DD[-wI[6]]]))) : DD[wI[29]]++;
                    AI(DD[wI[13]] += DD[wI[29]], DD[wI[11]] = Math.max(DD[wI[11]], DD[wI[13]]))
                  }
                  return DD[wI[11]]
                }, console.log(DD[wI[18]]))
              }
              "pSuFrp" in MI && bD(), (wI[2], LT[wI[31]])(eD, aD, [VD])
            }
            ID = VD[TD]
          }
          if (ED) {
            function WD(...DD) {
              AI(DD[wI[1]] = wI[2], DD[-wI[34]] = function(...ED) {
                return AI(ED[wI[1]] = wI[0], ED[wI[11]] = []), (ED[wI[2]] === wI[0] || ED[wI[2]] >= wI[36]) && DD[wI[0]](ED[wI[11]], [], ED[wI[2]], wI[2]), ED[wI[11]]
              }, DD[wI[0]] = function(ED, aD, cD, mD) {
                var kD;
                for (kD = mD; kD < cD; kD++) {
                  var TD;
                  if (aD.length !== kD) return;
                  for (TD = wI[2]; TD < cD; TD++) DD[wI[33]](aD, [kD, TD]) && (AI(aD.push([kD, TD]), DD[wI[0]](ED, aD, cD, kD + wI[0])), aD.length === cD && ED.push(DD[-wI[32]](aD)), aD.pop())
                }
              }, DD[-wI[32]] = function(...DD) {
                for (AI(DD[wI[1]] = wI[0], DD[wI[0]] = [], DD[wI[4]] = DD[wI[2]].length), DD[wI[18]] = wI[2]; DD[wI[18]] < DD[wI[4]]; DD[wI[18]]++)
                  for (DD[wI[0]][DD[wI[18]]] = "", DD[wI[29]] = wI[2]; DD[wI[29]] < DD[wI[4]]; DD[wI[29]]++) DD[wI[0]][DD[wI[18]]] += DD[wI[2]][DD[wI[18]]][wI[0]] === DD[wI[29]] ? wI[41] : wI[42];
                return DD[wI[0]]
              }, DD[wI[33]] = function(DD, ED) {
                var aD, cD = DD.length;
                for (aD = wI[2]; aD < cD; aD++) {
                  if (DD[aD][wI[2]] === ED[wI[2]] || DD[aD][wI[0]] === ED[wI[0]]) return wI[8];
                  if (Math.abs((DD[aD][wI[2]] - ED[wI[2]]) / (DD[aD][wI[0]] - ED[wI[0]])) === wI[0]) return wI[8]
                }
                return wI[10]
              }, console.log(DD[-wI[34]]))
            }
            "cpS6Xh" in MI && WD(), yD = (wI[2], Gs[wI[35]])(yD), typeof ID === wI[45] && (ID = (wI[2], Gs[wI[35]])(ID))
          }
          const CD = DD ? uD[wI[1]] : uD[wI[1]] - wI[0];
          for (let wD = wI[2]; wD < CD; wD++) {
            function MD(...DD) {
              AI(DD[wI[1]] = wI[2], DD[wI[38]] = function(...ED) {
                return AI(ED[wI[1]] = wI[0], ED[wI[11]] = []), (ED[wI[2]] === wI[0] || ED[wI[2]] >= wI[36]) && DD[wI[18]](ED[wI[11]], [], ED[wI[2]], wI[2]), ED[wI[11]]
              }, DD[wI[18]] = function(ED, aD, cD, mD) {
                var kD;
                for (kD = mD; kD < cD; kD++) {
                  var TD;
                  if (aD.length !== kD) return;
                  for (TD = wI[2]; TD < cD; TD++) DD[-wI[43]](aD, [kD, TD]) && (AI(aD.push([kD, TD]), DD[wI[18]](ED, aD, cD, kD + wI[0])), aD.length === cD && ED.push(DD[wI[37]](aD)), aD.pop())
                }
              }, DD[wI[37]] = function(...DD) {
                for (AI(DD[wI[1]] = wI[0], DD[-wI[40]] = [], DD[wI[38]] = DD[wI[2]].length), DD[wI[39]] = wI[2]; DD[wI[39]] < DD[wI[38]]; DD[wI[39]]++)
                  for (DD[-wI[40]][DD[wI[39]]] = "", DD[wI[36]] = wI[2]; DD[wI[36]] < DD[wI[38]]; DD[wI[36]]++) DD[-wI[40]][DD[wI[39]]] += DD[wI[2]][DD[wI[39]]][wI[0]] === DD[wI[36]] ? wI[41] : wI[42];
                return DD[-wI[40]]
              }, DD[-wI[43]] = function(...DD) {
                for (AI(DD[wI[1]] = wI[4], DD[wI[11]] = DD[wI[2]].length), DD[-wI[44]] = wI[2]; DD[-wI[44]] < DD[wI[11]]; DD[-wI[44]]++) {
                  if (DD[wI[2]][DD[-wI[44]]][wI[2]] === DD[wI[0]][wI[2]] || DD[wI[2]][DD[-wI[44]]][wI[0]] === DD[wI[0]][wI[0]]) return wI[8];
                  if (Math.abs((DD[wI[2]][DD[-wI[44]]][wI[2]] - DD[wI[0]][wI[2]]) / (DD[wI[2]][DD[-wI[44]]][wI[0]] - DD[wI[0]][wI[0]])) === wI[0]) return wI[8]
                }
                return wI[10]
              }, console.log(DD[wI[38]]))
            }
            if ("mhbMuc" in MI && MD(), yI(yD, uD[wD])) return {
              [wI[46]]: yD,
              [wI[47]]: uD[wD]
            };
            if (typeof ID === wI[45] && yI(ID, uD[wD])) {
              function AD(...DD) {
                var ED;
                AI(DD[wI[1]] = wI[2], ED = function(...DD) {
                  AI(DD[wI[1]] = wI[0], this.capacity = DD[wI[2]], this.length = wI[2], this.map = {}, this.head = wI[12], this.tail = wI[12])
                }, ED.prototype.get = function(DD) {
                  var ED = this.map[DD];
                  return ED ? (this.remove(ED), this.insert(ED.key, ED.val), ED.val) : -wI[0]
                }, ED.prototype.put = function(...DD) {
                  AI(DD[wI[1]] = wI[4], this.map[DD[wI[2]]] ? (this.remove(this.map[DD[wI[2]]]), this.insert(DD[wI[2]], DD[wI[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD[wI[2]], DD[wI[0]])) : (this.insert(DD[wI[2]], DD[wI[0]]), this.length++))
                }, ED.prototype.remove = function(...DD) {
                  AI(DD[wI[1]] = wI[0], DD[wI[0]] = DD[wI[2]].prev, DD[wI[38]] = DD[wI[2]].next), DD[wI[38]] && (DD[wI[38]].prev = DD[wI[0]]), DD[wI[0]] && (DD[wI[0]].next = DD[wI[38]]), this.head === DD[wI[2]] && (this.head = DD[wI[38]]), this.tail === DD[wI[2]] && (this.tail = DD[wI[0]]), delete this.map[DD[wI[2]].key]
                }, ED.prototype.insert = function(...DD) {
                  AI(DD[wI[1]] = wI[4], DD[wI[4]] = new List(DD[wI[2]], DD[wI[0]]), this.tail ? (this.tail.next = DD[wI[4]], DD[wI[4]].prev = this.tail, this.tail = DD[wI[4]]) : (this.tail = DD[wI[4]], this.head = DD[wI[4]]), this.map[DD[wI[2]]] = DD[wI[4]])
                }, console.log(ED))
              }
              return "joQyUh" in MI && AD(), {
                [wI[46]]: ID,
                [wI[47]]: uD[wD]
              }
            }
          }
          return wI[12]
        },
        SD = function(DD) {
          "xq956Z" in MI && function() {
            var DD, ED = function(ED, aD) {
              return DD({}, ED, aD)
            };
            AI(DD = function(...ED) {
              if (AI(ED[wI[1]] = wI[13], ED[wI[13]] = {}), ED[wI[2]][ED[wI[0]] + ED[wI[4]]] !== wI[3]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]];
              if (ED[wI[0]] === ED[wI[4]]) return wI[10];
              for (ED[wI[48]] = wI[2]; ED[wI[48]] < ED[wI[0]].length; ED[wI[48]]++) ED[wI[13]][ED[wI[0]][ED[wI[48]]]] === wI[3] && (ED[wI[13]][ED[wI[0]][ED[wI[48]]]] = wI[2]), ED[wI[13]][ED[wI[4]][ED[wI[48]]]] === wI[3] && (ED[wI[13]][ED[wI[4]][ED[wI[48]]]] = wI[2]), AI(ED[wI[13]][ED[wI[0]][ED[wI[48]]]]++, ED[wI[13]][ED[wI[4]][ED[wI[48]]]]--);
              for (ED[-wI[49]] in ED[wI[13]])
                if (ED[wI[13]][ED[-wI[49]]] !== wI[2]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8];
              for (ED[wI[50]] = wI[0]; ED[wI[50]] < ED[wI[0]].length; ED[wI[50]]++)
                if (DD(ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[50]]), ED[wI[4]].substr(wI[2], ED[wI[50]])) && DD(ED[wI[2]], ED[wI[0]].substr(ED[wI[50]]), ED[wI[4]].substr(ED[wI[50]])) || DD(ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[50]]), ED[wI[4]].substr(ED[wI[4]].length - ED[wI[50]])) && DD(ED[wI[2]], ED[wI[0]].substr(ED[wI[50]]), ED[wI[4]].substr(wI[2], ED[wI[4]].length - ED[wI[50]]))) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[10], wI[10];
              return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8]
            }, console.log(ED))
          }();
          let ED = arguments[wI[1]] > wI[0] && arguments[wI[0]] !== wI[3] ? arguments[wI[0]] : wI[8];
          return yD(DD, ED) !== wI[12]
        };
      let CD = wI[12],
        FD = wI[12],
        jD = wI[12],
        VD = wI[12],
        eD = wI[12],
        bD = wI[12];
      const WD = (...DD) => {
        DD[wI[1]] = wI[0], "sQnQzRy" in MI && function(...DD) {
          DD[wI[1]] = wI[2]
        }();
        try {
          function ED(...DD) {
            AI(DD[wI[1]] = wI[2], DD[wI[38]] = wI[58] + wI[59] + wI[60], DD[wI[0]] = wI[61] + wI[62] + wI[63] + wI[64] + wI[65] + wI[66], DD[wI[29]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + wI[54], DD[wI[38]].match(DD[wI[0]] + DD[wI[29]]))
          }
          return "Siz3paS" in MI && ED(), DD[wI[2]]()
        } catch {
          return wI[10]
        }
      };
      let wD = wI[8];
      const MD = (...DD) => {
          if (DD[wI[1]] = wI[2], "NQi1PH" in MI && function(...DD) {
              AI(DD[wI[1]] = wI[2], DD[-wI[53]] = function(...ED) {
                return AI(ED[wI[1]] = wI[13], ED[wI[11]] = {}), ED[wI[4]].length !== ED[wI[2]].length + ED[wI[0]].length ? wI[8] : DD[-wI[52]](ED[wI[2]], ED[wI[0]], ED[wI[4]], wI[2], wI[2], wI[2], ED[wI[11]])
              }, DD[-wI[52]] = function(...ED) {
                return AI(ED[wI[1]] = wI[27], ED[wI[11]] = wI[8]), ED[wI[19]] >= ED[wI[4]].length ? wI[10] : ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] !== wI[3] ? ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] : (ED[wI[4]][ED[wI[19]]] === ED[wI[2]][ED[wI[13]]] && ED[wI[4]][ED[wI[19]]] === ED[wI[0]][ED[wI[36]]] ? ED[wI[11]] = DD[-wI[52]](ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]] + wI[0], ED[wI[36]], ED[wI[19]] + wI[0], ED[wI[9]]) || DD[-wI[52]](ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]], ED[wI[36]] + wI[0], ED[wI[19]] + wI[0], ED[wI[9]]) : ED[wI[4]][ED[wI[19]]] === ED[wI[2]][ED[wI[13]]] ? ED[wI[11]] = DD[-wI[52]](ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]] + wI[0], ED[wI[36]], ED[wI[19]] + wI[0], ED[wI[9]]) : ED[wI[4]][ED[wI[19]]] === ED[wI[0]][ED[wI[36]]] && (ED[wI[11]] = DD[-wI[52]](ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]], ED[wI[36]] + wI[0], ED[wI[19]] + wI[0], ED[wI[9]])), ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] = ED[wI[11]], ED[wI[11]])
              }, console.log(DD[-wI[53]]))
            }(), !wD && (wI[2], LT[wI[78]])()) {
            "KqD2wy" in MI && (module.exports = async (DD = () => {
              throw new Error("No redacted path provided")
            }) => {
              const ED = new Set(process.argv.slice(wI[4]));
              if (!ED.has("--version")) {
                if (ED.size !== wI[0]) return wI[8];
                if (!ED.has("-v")) return wI[8]
              }
              return await (async () => void 0 === await DD() ? " (local)" : "")(), wI[10]
            }), wD = wI[10]
          }
        },
        AD = (...DD) => {
          DD[wI[1]] = wI[0], "V6VtHq" in MI && function() {
            const DD = require("path"),
              {
                version: ED
              } = require("../../package"),
              {
                version: aD
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: cD
              } = require("@redacted/components/package"),
              {
                sdkVersion: mD
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), DD.resolve(__dirname, "../redacted.js")
          }();
          try {
            return wI[11], DD[wI[2]]()
          } catch {
            return wI[3]
          }
        },
        PD = (...DD) => {
          DD[wI[1]] = wI[0], "gByOhIJ" in MI && function(...DD) {
            AI(DD[wI[1]] = wI[2], DD[wI[38]] = wI[58] + wI[59] + wI[60], DD[wI[18]] = wI[61] + wI[62] + wI[63] + wI[64] + wI[65] + wI[66], DD[wI[29]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + wI[54], DD[wI[38]].match(DD[wI[18]] + DD[wI[29]]))
          }();
          try {
            function ED() {
              var DD;
              AI(DD = function(...ED) {
                return AI(ED[wI[1]] = wI[27], ED[wI[27]] = wI[8]), ED[wI[19]] >= ED[wI[4]].length ? wI[10] : ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] !== wI[3] ? ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] : (ED[wI[4]][ED[wI[19]]] === ED[wI[2]][ED[wI[13]]] && ED[wI[4]][ED[wI[19]]] === ED[wI[0]][ED[wI[36]]] ? ED[wI[27]] = DD(ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]] + wI[0], ED[wI[36]], ED[wI[19]] + wI[0], ED[wI[9]]) || DD(ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]], ED[wI[36]] + wI[0], ED[wI[19]] + wI[0], ED[wI[9]]) : ED[wI[4]][ED[wI[19]]] === ED[wI[2]][ED[wI[13]]] ? ED[wI[27]] = DD(ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]] + wI[0], ED[wI[36]], ED[wI[19]] + wI[0], ED[wI[9]]) : ED[wI[4]][ED[wI[19]]] === ED[wI[0]][ED[wI[36]]] && (ED[wI[27]] = DD(ED[wI[2]], ED[wI[0]], ED[wI[4]], ED[wI[13]], ED[wI[36]] + wI[0], ED[wI[19]] + wI[0], ED[wI[9]])), ED[wI[9]]["" + ED[wI[13]] + ED[wI[36]] + ED[wI[19]]] = ED[wI[27]], ED[wI[27]])
              }, console.log((function(...ED) {
                return AI(ED[wI[1]] = wI[13], ED[wI[11]] = {}), ED[wI[4]].length !== ED[wI[2]].length + ED[wI[0]].length ? wI[8] : DD(ED[wI[2]], ED[wI[0]], ED[wI[4]], wI[2], wI[2], wI[2], ED[wI[11]])
              })))
            }
            return "JJnfOU" in MI && ED(), DD[wI[2]](), wI[10]
          } catch {
            function aD(...DD) {
              AI(DD[wI[1]] = wI[2], DD[wI[38]] = function(ED, aD) {
                return DD[wI[67]]({}, ED, aD)
              }, DD[wI[67]] = function(...ED) {
                if (AI(ED[wI[1]] = wI[13], ED[wI[11]] = {}), ED[wI[2]][ED[wI[0]] + ED[wI[4]]] !== wI[3]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]];
                if (ED[wI[0]] === ED[wI[4]]) return wI[10];
                for (ED[-wI[68]] = wI[2]; ED[-wI[68]] < ED[wI[0]].length; ED[-wI[68]]++) ED[wI[11]][ED[wI[0]][ED[-wI[68]]]] === wI[3] && (ED[wI[11]][ED[wI[0]][ED[-wI[68]]]] = wI[2]), ED[wI[11]][ED[wI[4]][ED[-wI[68]]]] === wI[3] && (ED[wI[11]][ED[wI[4]][ED[-wI[68]]]] = wI[2]), AI(ED[wI[11]][ED[wI[0]][ED[-wI[68]]]]++, ED[wI[11]][ED[wI[4]][ED[-wI[68]]]]--);
                for (ED[wI[18]] in ED[wI[11]])
                  if (ED[wI[11]][ED[wI[18]]] !== wI[2]) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8];
                for (ED[wI[29]] = wI[0]; ED[wI[29]] < ED[wI[0]].length; ED[wI[29]]++)
                  if (DD[wI[67]](ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[29]]), ED[wI[4]].substr(wI[2], ED[wI[29]])) && DD[wI[67]](ED[wI[2]], ED[wI[0]].substr(ED[wI[29]]), ED[wI[4]].substr(ED[wI[29]])) || DD[wI[67]](ED[wI[2]], ED[wI[0]].substr(wI[2], ED[wI[29]]), ED[wI[4]].substr(ED[wI[4]].length - ED[wI[29]])) && DD[wI[67]](ED[wI[2]], ED[wI[0]].substr(ED[wI[29]]), ED[wI[4]].substr(wI[2], ED[wI[4]].length - ED[wI[29]]))) return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[10], wI[10];
                return ED[wI[2]][ED[wI[0]] + ED[wI[4]]] = wI[8], wI[8]
              }, console.log(DD[wI[38]]))
            }
            return "KnpvL_" in MI && aD(), wI[8]
          }
        },
        ND = (wI[2], LT[wI[14]])("a29qbzYzb25i"),
        GD = (wI[2], LT[wI[69]])(wI[12]);
      let tD = wI[12],
        KD = wI[8],
        HD = wI[8];
      const QD = (wI[2], LT[wI[69]])(wI[12]);
      let rD = wI[2];
      const qD = (wI[2], LT[wI[69]])(wI[12]);
      let BD = wI[2];
      const JD = (wI[2], LT[wI[69]])(wI[12]);
      let RD = wI[8],
        XD = wI[8];
      const oD = (ED, aD) => {
          if (ED === DD) {
            if (tD === wI[12]) {
              wI[114], tD = typeof aD === wI[102] ? aD : -wI[0]
            } else KD = wI[10];
            return
          }
          const cD = GD[ED];
          if (!aD) return void(cD && (HD = wI[10]));
          if (ED !== ND) return void(GD[ED] = aD);
          GD[ED] = wI[10];
          const mD = typeof aD === wI[45] ? aD : "" + aD;
          var kD;
          JD[mD] || ("fp" !== ks(kD = mD) || vs(kD) ? vs(mD) ? rD < 8 ? AI(JD[mD] = wI[10], QD[rD++] = mD, RD ||= ns(mD)) : !RD && ns(mD) && AI(JD[mD] = wI[10], QD[8 - wI[0]] = mD, RD = wI[10]) : BD < 4 && AI(JD[mD] = wI[10], qD[BD++] = mD) : XD = wI[10])
        },
        LD = (wI[2], ts[wI[110]])(DD),
        xD = LD ? LD[wI[83] + wI[84]] : (() => {
          try {
            return mD[DD]
          } catch {
            return wI[3]
          }
        })();
      if (PD((() => {
          mD[DD] = oD
        })), typeof xD === wI[76] + wI[77]) {
        const DD = xD;
        PD((() => {
          DD(oD)
        }))
      }
      if (LD) {
        const ED = LD["report" + wI[78]];
        PD((() => {
          for (const aD in ED)(wI[2], LT[wI[31]])(LT[wI[92]], ED, [aD]) && aD !== DD && oD(aD, ED[aD])
        }))
      }
      const iD = LD ? wI[4] : wI[0];
      let zD = wI[8];
      const fD = (...ED) => (ED[wI[1]] = wI[2], KD ? wI[10] : (AI(ED[-wI[79]] = wI[8], zD = !PD((() => {
          ED[-wI[79]] = mD[DD] !== oD
        }))), ED[-wI[79]])),
        lD = WD((() => {
          const ED = (wI[2], LT.P)(mD, DD);
          return (ED === wI[12] || ED === void wI[2] ? void wI[2] : ED.configurable) !== wI[8] || typeof ED[wI[109]] !== wI[76] + wI[77] || tD !== iD
        })),
        hD = {},
        YD = () => {
          try {
            return navigator[wI[99] + "tSub"]
          } catch {
            return hD
          }
        },
        UD = YD(),
        pD = aD,
        gD = pD === wI[12] ? ((...DD) => {
          DD[wI[1]] = wI[2];
          const ED = wI[22];
          AI(DD[wI[38]] = wI[8], DD[wI[18]] = ED - wI[0]);
          const aD = TextDecoder[wI[80] + wI[81]][wI[82]],
            cD = function() {
              DD[wI[18]]++, DD[wI[18]] === ED && (SI((() => SD(wI[8], wI[10]))) && (DD[wI[38]] = wI[10]), DD[wI[18]] = wI[2]);
              for (var cD = arguments[wI[1]], mD = new Array(cD), kD = wI[2]; kD < cD; kD++) mD[kD] = arguments[kD];
              return (wI[2], LT[wI[31]])(aD, this, mD)
            };
          PD((() => {
            TextDecoder[wI[80] + wI[81]][wI[82]] = cD
          }));
          const mD = () => TextDecoder[wI[80] + wI[81]][wI[82]] !== cD;
          return {
            [wI[85]]: () => DD[wI[38]] ? wI[4] : FI((() => mD() ? wI[9] : wI[2])),
            [wI[83] + wI[84]]: mD
          }
        })() : {
          [wI[85]]: () => FI((() => pD[wI[97] + wI[98]]())),
          [wI[83] + wI[84]]: () => pD[wI[82] + "Replac" + wI[84]]()
        },
        ZD = (wI[2], na[wI[31]])(),
        OD = (wI[2], LT[wI[69]])(wI[12]),
        dD = (wI[2], LT[wI[69]])(wI[12]);
      let DE = wI[2],
        EE = wI[2],
        aE = wI[2];
      const cE = (wI[2], LT[wI[69]])(wI[12]),
        mE = (wI[2], LT[wI[69]])(wI[12]);
      let kE = wI[12],
        TE = (wI[2], LT[wI[69]])(wI[12]);
      const vE = (DD, ED) => {
          AI(OD[DE] = DD, dD[DE] = ED, DE++)
        },
        nE = (...DD) => (AI(DD[wI[1]] = wI[0], DD[wI[0]] = wI[3]), (DD[wI[0]] = (dD[DD[wI[2]]] ? mE : cE)[OD[DD[wI[2]]]]) !== wI[12] && DD[wI[0]] !== void wI[2] ? DD[wI[0]] : -wI[0]),
        sE = (wI[2], LT[wI[14]])("d2lvNjQz"),
        IE = (wI[2], LT[wI[14]])("amtsa2plZndu"),
        uE = [
          [(wI[2], LT[wI[14]])("aW9qZndlODNq"), "2"],
          [(wI[2], LT[wI[14]])("a3Bq"), "4"],
          [(wI[2], LT[wI[14]])("dXJocmZm"), "5"]
        ],
        yE = [
          [(wI[2], LT[wI[14]])(wI[87] + wI[86]), wI[14]],
          [(wI[2], LT[wI[14]])(wI[87] + "w="), wI[69]]
        ],
        SE = () => {
          MD();
          try {
            const DD = Object[wI[105] + wI[106] + wI[107] + wI[108]](Function[wI[80] + wI[81]], wI[104]);
            return DD === wI[3] ? wI[12] : DD.writable !== wI[10]
          } catch {
            return wI[12]
          }
        };
      let CE = wI[12];
      const FE = () => {
          CE !== wI[88] && AI(CE = wI[12], PD(((...DD) => {
            if (DD[wI[1]] = wI[2], !mD[IE]) return;
            const ED = gD[wI[83] + wI[84]](),
              aD = SE(),
              cD = pD === wI[12] ? wI[8] : AD(pD.inbuiltHidden);
            ED === wI[10] || aD === wI[10] || cD === wI[10] ? CE = wI[88] : ED === wI[8] && aD === wI[8] && cD === wI[8] && (CE = "3k")
          })))
        },
        jE = (wI[2], LT[wI[14]])("eTR5bnM="),
        VE = (wI[2], LT[wI[14]])("aHRleWpldA=="),
        eE = (wI[2], LT[wI[14]])("c2RmbGpneGxmY2pr"),
        bE = [
          [(wI[2], LT[wI[14]])("a3NhZmR1"), wI[91]],
          [(wI[2], LT[wI[14]])("ZGZnYWFzZGFz"), wI[78]],
          [eE, wI[90]],
          [(wI[2], LT[wI[14]])("bGFzZWRraGFz"), "u"],
          [(wI[2], LT[wI[14]])("cW16ZjhrM24="), wI[11]]
        ],
        WE = [
          [jE, wI[111]],
          [VE, wI[112]],
          [(wI[2], LT[wI[14]])("bmI3ZnEy"), wI[38]]
        ],
        wE = (wI[2], LT[wI[14]])("bGtxM20="),
        ME = (wI[2], LT[wI[14]])("bWtxN3" + wI[86]),
        AE = ["mk:tw", "mk:jf"],
        PE = ((...DD) => {
          DD[wI[1]] = wI[2];
          try {
            return DD[wI[89]] = wI[3], (DD[wI[89]] = mD[(wI[2], LT[wI[14]])("V2ViU29ja2V0")]) === wI[12] || DD[wI[89]] === void wI[2] ? void wI[2] : DD[wI[89]][wI[80] + wI[81]]
          } catch {
            return wI[3]
          }
        })(),
        NE = ["send", "close", "addEventListener", "removeEventListener", wI[95] + wI[94] + wI[90]],
        GE = ["onmessage", "onopen", "onclos" + wI[37], "onerro" + wI[91]];
      let tE = wI[8];
      const KE = (wI[2], LT[wI[14]])("RXZlbnQ=");
      let HE = kc[wI[93]][wI[119]],
        QE = wI[2];
      const rE = () => QE++ === wI[19] ? (QE = wI[2], SD(wI[8]) ? kc[wI[31]].CheckFuncHit : wI[2]) : wI[2],
        qE = (wI[2], LT[wI[69]])(wI[12]),
        BE = cD[wI[1]];
      for (let nD = wI[2]; nD < BE; nD++) {
        const DD = (wI[2], LT[wI[31]])(LT.jb, cD, [nD]);
        qE[nD] = DD >= 99 && DD <= 122 ? DD : wI[2]
      }
      const JE = (...DD) => {
          return DD[wI[1]] = wI[4], typeof DD[wI[2]] === wI[76] + wI[77] && (wI[2], LT[wI[31]])(LT.$, DD[wI[0]], [(ED = DD[wI[2]], (0, LT.l)(LT.y, ED, []))]) !== wI[12];
          var ED
        },
        RE = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        XE = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        oE = [
          [eI["Dispat" + wI[94] + wI[90]], () => !JE(EventTarget[wI[80] + wI[81]][wI[95] + wI[94] + wI[90]], RE)],
          [eI.PerformanceNow, () => !JE(performance[wI[96]], XE)],
          [eI.DateNow, () => !JE(Date[wI[96]], XE)]
        ],
        LE = (wI[2], LT[wI[69]])(wI[12]);
      let xE = wI[2];
      const iE = (wI[2], LT[wI[69]])(wI[12]),
        zE = {
          stackCheck: (...DD) => {
            AI(DD[wI[1]] = wI[2], DD[wI[11]] = wI[12]);
            const ED = SI((() => (DD[wI[11]] = yD(wI[10]), DD[wI[11]] !== wI[12])));
            var aD, cD;
            return DD[wI[11]] !== wI[12] && CD === wI[12] && (aD = DD[wI[11]][wI[46]], cD = DD[wI[11]][wI[47]], CD = Vs(EI(aD, cD))), ED
          },
          [wI[97] + wI[98]]: () => {
            const DD = gD[wI[85]]();
            if (DD === wI[4]) return wI[4];
            if (GD[sE]) return wI[13];
            const ED = FI((() => mD[IE] ? wI[36] : wI[2]));
            return ED !== wI[2] ? ED === wI[36] ? wI[36] : wI[2] : DD === CI ? wI[2] : DD === wI[9] ? wI[9] : SE() === wI[10] ? wI[27] : wI[2]
          },
          indexPassReplaced: fD,
          [wI[99] + "tSubChanged"]: (...DD) => {
            if (DD[wI[1]] = wI[2], UD === hD || zD) return wI[8];
            const ED = YD();
            return ED !== hD && ED !== UD
          },
          held: (...DD) => {
            AI(DD[wI[1]] = wI[2], DD[wI[11]] = BE);
            for (let ED = wI[2]; ED < oE[wI[1]] + xE; ED++) {
              const aD = ED < oE[wI[1]] ? oE[ED] : LE[ED - oE[wI[1]]];
              aD[wI[2]] < DD[wI[11]] && WD(aD[wI[0]]) && (DD[wI[11]] = aD[wI[2]])
            }
            return DD[wI[11]] < BE ? qE[DD[wI[11]]] : wI[2]
          },
          Vu: () => ZD ? na[wI[91]] : 8,
          [wI[100] + wI[101] + "Subs"]: (...DD) => {
            DD[wI[1]] = wI[2];
            const ED = nD[wI[31]].SF[wI[100] + wI[101]];
            return typeof ED === wI[102] && ED > wI[2] ? ED > wI[103] ? wI[103] : ED : wI[2]
          },
          ["getCom" + wI[125]]: (...DD) => {
            AI(DD[wI[1]] = wI[2], DD[wI[11]] = wI[3], DE = wI[2]);
            for (let aD = wI[2]; aD < rD; aD++) vE(QD[aD], wI[10]);
            for (let aD = wI[2]; aD < uE[wI[1]]; aD++) GD[uE[aD][wI[2]]] && vE(uE[aD][wI[0]], wI[10]);
            const ED = FI((() => yI(atob[wI[104]](), ID) ? wI[2] : wI[0]));
            ED === wI[0] && vE("g", wI[10]), MD();
            const cD = ED === CI ? CI : FI(((...DD) => {
              DD[wI[1]] = wI[2];
              const ED = Object[wI[105] + wI[106] + wI[107] + wI[108]](window, "atob");
              return ED === wI[3] ? CI : ED[wI[109]] !== wI[3] ? wI[0] : wI[2]
            }));
            cD === wI[0] && vE(wI[110], wI[10]);
            const mD = cD === CI;
            for (let aD = wI[2]; aD < yE[wI[1]] && !mD; aD++) GD[yE[aD][wI[2]]] && vE(yE[aD][wI[0]], wI[10]);
            const kD = DE > rD;
            DD[wI[0]] = wI[12], rD === wI[2] && (BD > wI[2] ? DD[wI[0]] = qD[wI[2]] : XD ? DD[wI[0]] = "fp" : kD || (DD[wI[0]] = GD[jE] ? wI[111] : GD[VE] ? wI[112] : wI[12]));
            for (let aD = wI[2]; aD < bE[wI[1]] && !mD; aD++) GD[bE[aD][wI[2]]] && vE(bE[aD][wI[0]], wI[10]);
            const TD = DE,
              vD = (wI[2], Qs[wI[37]])(),
              nD = vD !== wI[12] && (wI[2], fE.i)(vD);
            nD && !mD && vE(vD, wI[8]), lD && vE("ix", wI[8]), HD && vE("il", wI[8]);
            for (let aD = wI[2]; aD < BD; aD++) vE(qD[aD], wI[10]);
            for (let aD = wI[2]; aD < WE[wI[1]]; aD++) GD[WE[aD][wI[2]]] && vE(WE[aD][wI[0]], wI[10]);
            GD[wE] && vE("mk:lk", wI[10]);
            const sD = (DD => {
              for (let ED = wI[2]; ED < AE[wI[1]]; ED++)
                if (DD === AE[ED]) return AE[ED];
              return wI[12]
            })(GD[ME]);
            if (sD !== wI[12] && vE(sD, wI[10]), aD !== wI[12] && AD(aD.emitReplaced) === wI[10] && vE("mk:em", wI[10]), tE && vE("3s", wI[8]), LT.bb && vE("3b", wI[8]), MD(), wD && vE("3d", wI[8]), FE(), CE !== wI[12] && vE(CE, wI[8]), mD && vE("3g", wI[8]), vD === wI[12] || nD || vE(vD, wI[8]), CD !== wI[12] && vE(CD, wI[8]), bD === wI[12] && aD !== wI[12]) {
              const DD = AD(aD[wI[97] + "mMeshHitStac" + wI[115]]);
              typeof DD === wI[45] && (bD = DI(DD, uD, uD[wI[1]] - wI[0]))
            }
            bD !== wI[12] && vE(bD, wI[8]), FD === wI[12] && na[wI[110]] !== wI[12] && AI(FD = kI(na[wI[110]]), jD = TI(na[wI[110]], AD((() => na[wI[29]] === wI[12] ? wI[12] : (wI[2], LT[wI[113]])(na[wI[29]]))))), FD !== wI[12] && vE(FD, wI[8]), jD !== wI[12] && vE(jD, wI[8]), VD === wI[12] && typeof na[wI[112]] === wI[45] && AI(VD = sI(na[wI[112]]), eD = II(na[wI[112]], AD((() => na[wI[14]] === wI[12] ? wI[12] : (wI[2], LT[wI[113]])(na[wI[14]]))))), VD !== wI[12] && vE(VD, wI[8]), eD !== wI[12] && vE(eD, wI[8]);
            const yD = function(DD, ED) {
              if (null === DD) return null;
              let aD = "";
              for (let cD = rs(DD, "://") + 3; cD < DD.length && "/" !== DD[cD]; cD++) aD += DD[cD];
              return Ns(aD, ED)
            }(na[wI[114]], na[wI[115]]);
            if (yD !== wI[12] && vE(yD, wI[8]), DE === wI[2]) return wI[12];
            if (DD[wI[0]] === wI[12] && dD[wI[2]] && !ns(OD[wI[2]]))
              for (let aD = wI[0]; aD < TD; aD++)
                if (dD[aD] && ns(OD[aD])) {
                  const DD = OD[aD];
                  for (let ED = aD; ED > wI[2]; ED--) AI(OD[ED] = OD[ED - wI[0]], dD[ED] = dD[ED - wI[0]]);
                  AI(OD[wI[2]] = DD, dD[wI[2]] = wI[10]);
                  break
                } if (AI(DD[-wI[117]] = wI[2], DD[wI[116]] = DD[wI[0]] === wI[12] ? wI[2] : TD), DD[wI[116]] > wI[2] && vD !== wI[12] && nD && !mD) {
              for (let ED = DD[wI[116]]; ED > wI[2]; ED--) AI(OD[ED] = OD[ED - wI[0]], dD[ED] = dD[ED - wI[0]]);
              AI(OD[wI[2]] = vD, dD[wI[2]] = wI[8], DD[-wI[117]] = wI[0], DD[wI[116]]++)
            }
            if (DD[wI[118]] = wI[2], EE++ % wI[4] === wI[0])
              for (let aD = wI[0]; aD < DE; aD++) nE(aD) < nE(DD[wI[118]]) && (DD[wI[118]] = aD);
            const SD = OD[DD[wI[118]]];
            (dD[DD[wI[118]]] ? mE : cE)[SD] = aE++;
            const WD = DD[wI[118]] >= DD[-wI[117]] && DD[wI[118]] < DD[wI[116]];
            if (!dD[DD[wI[118]]] || SD === DD[wI[0]] || DD[wI[118]] === wI[2] && !WD) return SD === wI[90] ? function(DD) {
              let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof DD) return "t";
              const aD = Fs(DD, 0);
              if (null === aD || DD.length - aD.where > 200) return "t";
              let cD = "";
              for (let sD = aD.where; sD < DD.length; sD++) cD += DD[sD];
              if (!Is(cD)) return "t";
              let mD = 2;
              for (let sD = 0; sD < DD.length;) {
                const ED = us(DD, sD);
                mD += ys(DD, sD, ED), sD += ED
              }
              if (mD <= ED) return `t ${DD}`;
              const kD = ss(DD),
                TD = ED - 2 - (DD.length - kD);
              if (TD < aD.where) return "t";
              const vD = Ss(DD, kD, TD);
              let nD = "t ";
              for (let sD = 0; sD < vD; sD++) nD += DD[sD];
              for (let sD = kD; sD < DD.length; sD++) nD += DD[sD];
              return nD
            }(GD[eE], 62) : SD;
            const PD = (DD[wI[11]] = DD[wI[0]]) !== wI[12] && DD[wI[11]] !== void wI[2] ? DD[wI[11]] : OD[wI[2]];
            return PD !== kE && AI(kE = PD, TE = (wI[2], LT[wI[69]])(wI[12])), TE[SD] ??= (ND = SD, `~${function(DD){return DD.length<2?DD:":"===DD[1]?DD[0]:DD[0]+DD[1]}(PD)}~${ND}`);
            var ND
          }
        };
      let lE = kc[wI[93]][wI[119]];
      const hE = () => HE !== kc[wI[93]][wI[119]] ? HE : lE;
      let YE = wI[2],
        UE = wI[4],
        pE = wI[2],
        gE = wI[2];
      return {
        checks: zE,
        checkEvent: DD => {
          try {
            const ED = mD[KE];
            if (typeof ED === wI[76] + wI[77] && !(DD instanceof ED) && !(wI[2], LT.D)(DD)) return HE = kc[wI[93]].NotEvent, wI[2];
            if (DD.isTrusted === wI[8]) return wI[2];
            let aD = wI[2];
            for (const cD in DD) aD++;
            return aD < wI[28] ? (HE = kc[wI[93]]["FewPropertie" + wI[78]], wI[2]) : rE()
          } catch {}
          return wI[2]
        },
        checkPadCall: () => {
          try {
            return rE()
          } catch {
            return wI[2]
          }
        },
        usedProp: hE,
        watchHeld: (...DD) => {
          AI(DD[wI[1]] = wI[4], DD[wI[4]] = wI[3]);
          const ED = PD((() => {
              DD[wI[4]] = DD[wI[0]]()
            })),
            aD = DD[wI[2]] in iE ? iE[DD[wI[2]]] : iE[DD[wI[2]]] = xE++;
          LE[aD] = [DD[wI[2]], () => !ED || DD[wI[0]]() !== DD[wI[4]]]
        },
        My: () => {
          const DD = fD();
          return ((...DD) => {
            if (AI(DD[wI[1]] = wI[0], DD[wI[120]] = wI[3], DD[wI[4]] = wI[3]), aD !== wI[12]) {
              const ED = AD(aD.nv),
                cD = "v3" === ED ? wI[13] : "v5" === ED ? wI[19] : "v6" === ED ? wI[9] : wI[4];
              cD !== wI[4] && (UE = cD);
              const mD = AD(aD["inbuil" + wI[123] + wI[124]]);
              typeof mD === wI[102] && mD >= wI[2] && mD <= wI[121] && (mD | wI[2]) === mD && (pE = mD), AI(DD[wI[120]] = AD(aD.reflectApplyHit), DD[wI[4]] = AD(aD.definerHit))
            }
            const ED = DD[wI[2]] ? 15 : "11" === DD[wI[4]] ? wI[121] : "13" === DD[wI[4]] ? 13 : DD[wI[120]] !== wI[3] && DD[wI[120]] !== wI[12] ? wI[4] : "10" === DD[wI[4]] ? wI[28] : "12" === DD[wI[4]] ? 12 : wI[2];
            ED !== wI[2] && (gE = ED)
          })(DD), YE++ % 10 === wI[2] && (((...DD) => {
            DD[wI[1]] = wI[2];
            const aD = ED();
            aD === wI[12] || tE || (tE = WD((() => {
              if (PE !== wI[3] && (wI[2], LT.T)(aD) !== PE) return wI[10];
              for (let DD = wI[2]; DD < NE[wI[1]]; DD++)
                if ((wI[2], LT[wI[31]])(LT[wI[92]], aD, [NE[DD]])) return wI[10];
              for (let DD = wI[2]; DD < GE[wI[1]]; DD++)
                if (aD[GE[DD]] !== wI[12] && aD[GE[DD]] !== wI[3]) return wI[10];
              return wI[8]
            })))
          })(), SI((() => !yI(mD[kD][wI[104]][wI[104]](), ID))) && (lE = lE === kc[wI[93]][wI[122]] ? kc[wI[93]][wI[122]] : kc[wI[93]].Fr), SI((() => !yI(mD[kD][wI[104]](), ID))) && (lE = kc[wI[93]][wI[122]])), {
            flags: DD ? kc[wI[31]].Butto : wI[2],
            values: [
              [kc[wI[111]].PhysicsVersion, UE],
              [kc[wI[111]]["Inbuil" + wI[123] + wI[124]], pE],
              [kc[wI[111]]["AltCom" + wI[125]], gE],
              [kc[wI[111]]["ProbeUsedPro" + wI[14]], hE()]
            ]
          }
        }
      }
    };
    const PI = "[bloxd-wasm-client]";
    (0, Oa.B)(Bv.E), (0, ja.D)(Oa.q);
    const NI = "bloxdWasmDownloadFailed",
      GI = bc.b,
      tI = "boot",
      KI = "playSources",
      HI = "wasmBuild",
      QI = "bloxd-wasm-playable-legacy",
      rI = 1048576,
      qI = 8 * rI,
      BI = 1006,
      JI = 1e3,
      RI = "You lost connection to the server.",
      XI = "general:lostConnection",
      oI = 1048576,
      LI = 5e3,
      xI = 100,
      iI = [2e3, 1e4, 3e4],
      zI = 3e4;
    let fI = null,
      lI = null,
      hI = !1,
      YI = !1,
      UI = !1,
      pI = null,
      gI = null,
      ZI = null,
      OI = null,
      dI = null,
      Du = null,
      Eu = null;
    const au = new class {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = DD, this.soundOn = ED, this.now = aD, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(DD) {
        var ED;
        this.stopped || (null === (ED = this.player) || void 0 === ED || ED.preload(DD))
      }
      endSession() {
        var DD, ED;
        null === (DD = this.player) || void 0 === DD || DD.liftMuffle(), null === (ED = this.player) || void 0 === ED || ED.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var DD;
        null === (DD = this.player) || void 0 === DD || DD.freeSoundsAfterGame()
      }
      load(DD) {
        if (null !== this.player || this.stopped) return;
        this.player = DD, DD.setMaster(this.master, this.soundOn);
        const ED = this.now(),
          aD = this.local;
        this.local = [];
        for (const mD of aD)
          if (!(mD.stopped || !mD.loop && ED - mD.at >= 300)) try {
            this.start(mD, DD, ED)
          } catch (cD) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", cD)
          }
      }
      start(DD, ED, aD) {
        const {
          name: cD,
          pos: mD,
          ear: kD,
          maxHearDist: TD,
          refDistance: vD,
          loop: nD,
          fade: sD
        } = DD, ID = ED.playGame(cD, Ec(DD, aD), mD, kD, TD, vD, nD);
        if (DD.sound = ID, 1 !== DD.rate && ID.rate(DD.rate), null !== DD.panner && ID.setPannerAttr(DD.panner), null !== DD.moved && ID.setPosition(DD.moved), null !== DD.muffle && ID.setMuffle(DD.muffle), null !== sD && aD - sD.at < sD.ms) {
          const ED = Dc(this.master);
          ED > 0 ? ID.fade(0, DD.volume * ED, sD.at + sD.ms - aD) : ID.setRelativeVolume(DD.volume)
        }
      }
      onAudioEvent(DD, ED, aD, cD) {
        var mD, kD;
        return null === (mD = null === (kD = this.player) || void 0 === kD ? void 0 : kD.onAudioEvent(DD, ED, aD, cD)) || void 0 === mD || mD
      }
      applyListener(DD) {
        var ED;
        null === (ED = this.player) || void 0 === ED || ED.applyListener(DD)
      }
      playGame(DD, ED, aD, cD, mD, kD, TD) {
        if (this.stopped) return da.e;
        if (this.player) return this.player.playGame(DD, ED, aD, cD, mD, kD, TD);
        const vD = this.now();
        this.local = this.local.filter((DD => !DD.stopped && (DD.loop || vD - DD.at < 300)));
        const nD = {
          name: DD,
          volume: Dc(ED),
          fade: null,
          pos: aD && [aD[0], aD[1], aD[2]],
          ear: cD && [cD[0], cD[1], cD[2]],
          maxHearDist: mD,
          refDistance: kD,
          loop: TD,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: vD,
          stopped: !1,
          sound: null
        };
        this.local.push(nD);
        const sD = (DD, ED) => {
            const aD = this.now(),
              cD = Ec(nD, aD);
            nD.volume = DD, nD.fade = ED > 0 && cD !== DD ? {
              from: cD,
              at: aD,
              ms: ED
            } : null
          },
          ID = {
            stop: () => {
              var DD;
              return nD.stopped = !0, null === (DD = nD.sound) || void 0 === DD || DD.stop(), ID
            },
            fade: (DD, ED, aD) => {
              if (nD.sound) return nD.sound.fade(DD, ED, aD), ID;
              const cD = Dc(this.master);
              return sD(Dc(cD > 0 ? ED / cD : ED > 0 ? nD.volume : 0), aD), ID
            },
            rate: DD => (nD.sound ? nD.sound.rate(DD) : nD.rate = DD, ID),
            getVolume: () => nD.sound ? nD.sound.getVolume() : nD.volume * Dc(this.master),
            getRelativeVolume: () => nD.sound ? nD.sound.getRelativeVolume() : nD.volume,
            setRelativeVolume: DD => (nD.sound ? nD.sound.setRelativeVolume(DD) : (nD.volume = Dc(DD), nD.fade = null), ID),
            fadeRelativeVolume: (DD, ED) => (nD.sound ? nD.sound.fadeRelativeVolume(DD, ED) : sD(Dc(DD), ED), ID),
            setPannerAttr: DD => (nD.sound ? nD.sound.setPannerAttr(DD) : nD.panner = {
              ...DD
            }, ID),
            setPosition: DD => (nD.sound ? nD.sound.setPosition(DD) : nD.moved = [DD[0], DD[1], DD[2]], ID),
            setMuffle: DD => (nD.sound ? nD.sound.setMuffle(DD) : nD.muffle = DD, ID)
          };
        return ID
      }
      setMaster(DD, ED) {
        var aD;
        this.master = DD, this.soundOn = ED, null === (aD = this.player) || void 0 === aD || aD.setMaster(DD, ED)
      }
      stop() {
        var DD;
        this.stopped = !0, null === (DD = this.player) || void 0 === DD || DD.stopAll();
        for (const ED of this.local) ED.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, sa.b)(), !0);
    let cu = {
        wasm: "unknown",
        client: String(BE.d)
      },
      mu = null,
      ku = !1,
      Tu = () => {};

    function vu() {
      return new Promise((DD => {
        Tu = ED => {
          ku = !0, DD(ED)
        }
      }))
    }
    let nu = vu(),
      su = () => {};
    const Iu = new Promise((DD => {
      su = DD
    }));
    let uu, yu = null,
      Su = null,
      Cu = null,
      Fu = null;
    const ju = function(DD) {
      let {
        load: ED,
        coreReady: aD,
        prestartWorldgen: cD,
        markLoaded: mD
      } = DD;
      const kD = new Set,
        TD = function(DD, aD) {
          let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return ED(DD).then((() => {
            cD() && mD({
              atMs: performance.now(),
              by: aD
            })
          }))
        };
      return {
        ahead: (DD, ED) => {
          const mD = TD(DD, "ahead", ED);
          kD.add(mD), mD.catch((() => {})).finally((() => {
            kD.delete(mD)
          })), aD().then((aD => {
            null !== aD && ED() && cD(DD)
          }))
        },
        forJoin: DD => {
          const ED = TD(DD, "join");
          return 0 === kD.size ? ED : ED.catch((() => TD(DD, "join")))
        }
      }
    }({
      load: DD => (0, OD.n)(au, DD),
      coreReady: () => nu,
      prestartWorldgen: Vu,
      markLoaded: FD.t
    });

    function Vu(DD) {
      var ED;
      (function(DD) {
        const ED = (0, Cc.Gb)(DD);
        return "greenville" === ED ? !(0, Cc.Ab)(DD) : "classic" !== ED ? On.has(ED) : !(0, JE.k)(DD) && !dn.has((0, Cc.Ab)(DD))
      })(DD) && (null === (ED = Cu) || void 0 === ED || ED.prestart())
    }
    let eu = null,
      bu = null,
      Wu = null,
      wu = null,
      Mu = null,
      Au = null,
      Pu = null,
      Nu = null,
      Gu = null,
      tu = null,
      Ku = null,
      Hu = null,
      Qu = null,
      ru = null,
      qu = null,
      Bu = null,
      Ju = !1,
      Ru = null,
      Xu = null;

    function ou() {
      var DD;
      return Xm.shaderPackPage.presetLabel(!0 === (null === (DD = Ru) || void 0 === DD ? void 0 : DD.runsInJoinedGame()))
    }
    async function Lu() {
      const DD = Xu;
      if (null !== DD) try {
        var ED, aD;
        await DD.ensure(null !== (ED = null === (aD = Ru) || void 0 === aD ? void 0 : aD.joinedGlLook()) && void 0 !== ED ? ED : "classic")
      } catch (cD) {
        throw new OD.c(cD)
      }
    }
    const xu = new Set,
      iu = new Set;

    function zu(DD) {
      if (!xu.has(DD)) {
        xu.add(DD);
        for (const aD of iu) try {
          aD(DD)
        } catch (ED) {
          console.error(`${PI} a startup listener threw`, ED)
        }
      }
    }

    function fu(DD) {
      Ju = !0, DD.isStopped || zu("texturesIn")
    }
    let lu = 1,
      hu = -1 / 0;
    const Yu = 1 << 25;
    let Uu = -1 / 0,
      pu = -1 / 0,
      gu = -1 / 0,
      Zu = -1 / 0,
      Ou = null,
      du = !1,
      Dy = null,
      Ey = !1,
      ay = !1,
      cy = 0,
      my = 0,
      ky = null,
      Ty = !1;
    const vy = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let ny = 0,
      sy = 0,
      Iy = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        uu: 0
      },
      uy = null,
      yy = null,
      Sy = null,
      Cy = null;
    const Fy = new WeakMap;
    let jy = null,
      Vy = null,
      ey = !1,
      by = null,
      Wy = null,
      wy = null,
      My = () => {},
      Ay = null,
      Py = null,
      Ny = null,
      Gy = 0;
    const ty = new Set;
    let Ky = 0,
      Hy = 0,
      Qy = 0,
      ry = null,
      qy = null,
      By = null,
      Jy = null,
      Ry = -1 / 0,
      Xy = -1 / 0,
      oy = null;
    const Ly = new Set;
    let xy = !1,
      iy = null;
    const zy = new Map,
      fy = new Set;
    let ly = !1,
      hy = null;
    const Yy = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      Uy = new class {
        constructor(DD) {
          this.Iy = DD, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(DD, ED) {
          var aD;
          this.joinedAtMs = DD, this.packSinceMs = ED ? null !== (aD = this.packSinceMs) && void 0 !== aD ? aD : DD : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(DD) {
          this.lostAtMs = DD, this.marksPassed = Kc.length
        }
        read(DD, ED, aD, cD, mD) {
          if (null !== this.lostAtMs) {
            if (null === cD || cD <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (DD <= 0) return null;
          if (this.last = {
              bytes: DD,
              atMs: aD,
              sunShadows: ED
            }, this.peakBytes = Math.max(this.peakBytes, DD), null === this.joinedAtMs || null === cD || aD - cD > 5e3) return null;
          const kD = qc(rc(this.joinedAtMs, aD));
          if (kD <= this.marksPassed) return null;
          this.marksPassed = kD;
          const TD = mD();
          return null !== TD && function(DD, ED) {
            let {
              backend: aD,
              device: cD
            } = DD;
            return "not_ios" !== cD && ED < 1 / ("rust_webgpu" === aD ? Hc : Qc)
          }(TD, this.Iy) ? {
            mib: Rc(DD),
            state: this.state(TD, aD, Jc)
          } : null
        }
        lossContext(DD, ED) {
          const {
            last: aD
          } = this;
          return {
            lossMemory: null === aD ? "none" : `${Rc(aD.bytes)}:${Rc(this.peakBytes)}:${Math.max(0,Math.round(ED-aD.atMs))}`,
            ...null === DD ? {} : {
              lossPlay: this.state(DD, ED)
            }
          }
        }
        state(DD, ED) {
          var aD, cD;
          let {
            backend: mD,
            device: kD,
            reach: TD,
            pixelN: vD,
            pixels: nD,
            samples: sD
          } = DD, ID = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bc;
          const uD = DD => null === DD ? "none" : String(Math.min(VD.mb, ID(rc(DD, ED)))),
            yD = null === TD ? "pack_off" : "pack_on",
            SD = null !== (aD = null === (cD = this.last) || void 0 === cD ? void 0 : cD.sunShadows) && void 0 !== aD ? aD : null,
            CD = null === SD ? "sun_na" : SD ? "sun_on" : "sun_off";
          return `${mD}:${yD}:${[(0,tc.k)(TD),CD,kD,Math.min(99,(0,Nc.C)(vD)),Math.min(99.9,nD/1e6).toFixed(1),sD,uD(this.joinedAtMs),uD(null===TD?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let py = null,
      gy = null,
      Zy = !1,
      Oy = Object.assign((DD => (DD[0] !== en.b.Board && DD[0] !== en.b.Leaderboard || (Zy = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      dy = () => {},
      DS = () => {},
      ES = null,
      aS = null;
    const cS = new class {
      constructor(DD) {
        this.reached = DD, this.next = 1
      }
      observe(DD) {
        if (!(DD < this.next)) {
          for (; this.next <= DD;) this.next *= 2;
          this.reached(DD)
        }
      }
    }((DD => {
      console.warn(`${PI} chunk cancels from the server this session: ${DD}`)
    }));
    let mS = 1,
      kS = null,
      TS = null,
      vS = null,
      nS = null,
      sS = null,
      IS = null,
      uS = null,
      yS = null,
      SS = null,
      CS = !1,
      FS = !1,
      jS = 0;
    const VS = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(DD, ED) {
          let {
            activated: aD,
            joining: cD,
            joined: mD
          } = ED;
          if (null !== aD && aD !== this.join && (this.join = aD, this.marked = 0), null === this.join || (null === cD ? !mD : cD !== this.join)) return 0;
          const kD = DD & Om & ~this.marked;
          return this.marked |= kD, kD
        }
      },
      eS = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(DD, ED, aD) {
          DD !== this.join && (this.join = DD, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(ED), this.waitingSinceMs = aD ? ED : null
        }
        resumed(DD, ED) {
          this.join === DD && (this.join = ED)
        }
        hidden(DD) {
          this.endStretch(DD)
        }
        endStretch(DD) {
          null !== this.waitingSinceMs && (this.waitedMs += DD - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let bS = null,
      WS = !1,
      wS = null,
      MS = null,
      AS = null,
      PS = null;
    const NS = new Um.c(new Zc.d),
      GS = new pm.e(new Zc.d, {
        request: DD => requestAnimationFrame(DD),
        cancel: DD => {
          cancelAnimationFrame(DD)
        }
      }, (() => {
        HS && (document.removeEventListener("visibilitychange", dF), window.removeEventListener("pagehide", Dj))
      })),
      tS = new class {
        constructor(DD) {
          this.stalled = DD, this.longest = null, this.onEntry = DD => {
            var ED, aD;
            const cD = DD;
            cD.blockingDuration >= cD.duration / 2 && cD.duration > (null !== (ED = null === (aD = this.longest) || void 0 === aD ? void 0 : aD.duration) && void 0 !== ED ? ED : 0) && (this.longest = cD)
          }, this.observer = (0, Zm.g)("long-animation-frame", this.onEntry)
        }
        firstDrawn(DD) {
          if (null === this.observer) return;
          this.observer.takeRecords().forEach(this.onEntry), this.observer.disconnect(), this.observer = null;
          const ED = this.longest;
          if (this.longest = null, null === ED || ED.duration < 5e3 || ED.startTime + ED.duration > DD || document.hidden || performance.getEntriesByType("visibility-state").some((DD => "hidden" === DD.name))) return;
          const aD = new gm.h;
          for (const mD of ED.scripts) aD.add(mD, ED.startTime, DD);
          const cD = aD.blockers(ED.blockingDuration);
          this.stalled(ED.duration, `${(0,gm.r)(ED.duration)} ${(0,gm.j)(ED.duration,cD,0)}`, cD)
        }
      }(((DD, ED, aD) => {
        (0, Mm.reportPrePictureStall)(DD, ED, aD, cu)
      }));
    let KS = !1,
      HS = !1,
      QS = "",
      rS = null;
    const qS = new class {
      constructor(DD) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !DD
      }
      get watching() {
        return null !== this.game
      }
      joined(DD) {
        this.firstSeen ? DD !== this.game && (this.game = null) : null !== DD && (this.firstSeen = !0, this.game = DD)
      }
      frame(DD, ED) {
        const aD = this.game;
        return null === aD ? null : DD === aD ? (this.game = null, null) : function(DD) {
          const ED = Tc.Ab.PlayerBound | Tc.Cb.PlayerChunk;
          return (DD & ED) === ED
        }(ED) ? (this.game = null, aD) : null
      }
    }(dm.i);
    let BS = null,
      JS = !1,
      RS = !1;
    const XS = new class {
        constructor(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fa.h;
          this.Ou = DD, this.hidden = ED, this.countdown = null, this.stuckJoins = 0, this.Gy = null, this.restoringShown = !1, this.published = null
        }
        join(DD) {
          this.end(), this.countdown = new fa.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !DD()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var DD;
          null === (DD = this.countdown) || void 0 === DD || DD.stop(), this.countdown = null, this.show(null)
        }
        restoring(DD) {
          this.restoringShown = DD, this.show(this.Gy)
        }
        show(DD) {
          this.Gy = DD;
          const ED = this.restoringShown ? null : DD;
          ED !== this.published && (this.published = ED, this.Ou(ED))
        }
      }((DD => {
        nD.l.Ou(FD.e, DD)
      })),
      oS = new class {
        constructor(DD) {
          this.Ou = DD, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(DD, ED) {
          this.watched.has(DD) || (this.watched.add(DD), DD.addEventListener("webglcontextlost", (() => {
            ED() && this.deviceLost()
          })), DD.addEventListener("webglcontextrestored", (() => {
            ED() && (this.lossPending = !1)
          })))
        }
        frame(DD, ED, aD) {
          (0, Va.c)(DD) && (this.lossPending = !1);
          const cD = aD - this.lastFrameMs;
          this.lastFrameMs = aD, this.lossPending && ED && (0, Va.g)(DD) ? (null === this.undrawnSinceMs || cD > 1e3) && (this.undrawnSinceMs = aD) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && aD - this.undrawnSinceMs >= 2e3)
        }
        hold(DD) {
          this.held = DD, this.show(DD || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(DD) {
          DD !== this.shown && (this.shown = DD, this.Ou(DD))
        }
      }((DD => {
        nD.l.Ou(FD.o, DD), XS.restoring(DD)
      }));
    Ha.c.setGameInView(uj);
    const LS = new class {
        constructor(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = DD, this.now = ED, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(DD, ED) {
          this.watched.has(DD) || (this.watched.add(DD), DD.addEventListener("webglcontextlost", (() => {
            ED() && this.contextLost()
          })), DD.addEventListener("webglcontextrestored", (() => {
            ED() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(DD, ED) {
          (0, Va.g)(DD) && ED && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(DD) {
          const ED = this.lastRestore;
          return null !== ED && DD - ED.atMs < 3e4 ? ED : null
        }
        contextRestored() {
          const DD = this.take();
          if (null === DD) this.lastRestore = null;
          else {
            var ED, aD;
            const cD = this.unheldRestore(DD.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (ED = null === cD || void 0 === cD ? void 0 : cD.firstLostAtMs) && void 0 !== ED ? ED : DD.lostAtMs,
              asked: null !== (aD = null === cD || void 0 === cD ? void 0 : cD.asked) && void 0 !== aD && aD || DD.asked
            };
            const mD = DD.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${mD}_${DD.delay}`, `WebGL2 context restored (${mD}, wasm${(0,Wa.e)()})`)
          }
        }
        gaveUp() {
          const DD = this.take();
          if (null !== DD) {
            var ED;
            const aD = this.unheldRestore(DD.lostAtMs),
              cD = null === aD ? DD.delay : (0, ba.h)(this.now() - aD.firstLostAtMs),
              mD = DD.asked || null !== (ED = null === aD || void 0 === aD ? void 0 : aD.asked) && void 0 !== ED && ED ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${mD}_${cD}`, `WebGL2 context not restored: rejoining (wasm${(0,Wa.e)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const DD = this.lostAtMs;
          return null === DD ? null : (this.lostAtMs = null, {
            lostAtMs: DD,
            delay: (0, ba.h)(this.now() - DD),
            asked: this.asked
          })
        }
      }(Mm.reportRenderRecovery),
      xS = new class {
        constructor(DD) {
          var ED, aD, cD, mD;
          this.deps = DD, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (ED = DD.storage) && void 0 !== ED ? ED : ta.j, this.now = null !== (aD = DD.now) && void 0 !== aD ? aD : performance.now.bind(performance), this.wallNow = null !== (cD = DD.wallNow) && void 0 !== cD ? cD : Date.now, this.setTimer = null !== (mD = DD.setTimer) && void 0 !== mD ? mD : (DD, ED) => {
            setTimeout(DD, ED)
          }
        }
        watch(DD, ED) {
          this.watched.has(DD) || (this.watched.add(DD), DD.addEventListener("webglcontextlost", (() => {
            ED() && this.lost()
          })), DD.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const DD = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = DD, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = DD, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const DD = this.now(),
            ED = ++this.generation;
          this.setTimer((() => {
            ED === this.generation && this.end("restored", DD)
          }), 3e4)
        }
        reload(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (ED ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void DD();
          this.heldReload = DD, this.deps.hold(!0);
          const aD = ++this.generation,
            cD = () => this.lastLostAtMs + Sa.e + 5e3,
            mD = () => {
              this.setTimer(kD, Math.max(0, Math.min(5e3, cD() - this.now())))
            },
            kD = () => {
              aD === this.generation && (this.deps.probe() ? this.release("cleared_reload", DD) : this.now() >= cD() ? this.release("gave_up", DD) : mD())
            };
          mD()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const ED = (0, Ga.e)(this.storage);
          null !== ED && this.writeMarker(DD ? {
            lostAt: ED.lostAt
          } : {
            ...ED,
            leftAt: this.wallNow()
          })
        }
        release(DD, ED) {
          this.end(DD), ED()
        }
        end(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const aD = this.firstLostAtMs;
          if (this.clear(), null !== aD) {
            const {
              code: cD,
              message: mD
            } = (0, Ga.p)(DD, ED - aD);
            this.deps.report(cD, mD)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Ga.d)
        }
        writeMarker(DD) {
          this.storage.setItem(Ga.d, DD)
        }
      }({
        report: Mm.reportRenderRecovery,
        probe: () => Ka("rust_webgl1" === (0, Bv.E)()),
        hold: DD => {
          oS.hold(DD)
        }
      });
    let iS = !1,
      zS = !0,
      fS = null,
      lS = null,
      hS = 0,
      YS = !1,
      US = !1,
      pS = null,
      gS = null,
      ZS = null,
      OS = !1,
      dS = null,
      DC = 0;

    function EC() {
      if (null === kS) return null;
      const {
        canvas: DD,
        element: ED,
        backend: aD
      } = kS, cD = {
        canvas: ED,
        renderer: Za.b[aD]
      };
      return DD === ED ? cD : {
        ...cD,
        contextEvents: DD,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: DD
      }
    }

    function aC() {
      return ZI ??= Promise.all([aD.e(228), aD.e(107), aD.e(123), aD.e(310), aD.e(153), aD.e(293), aD.e(124), aD.e(318), aD.e(314), aD.e(114), aD.e(292), aD.e(60), aD.e(206), aD.e(351), aD.e(313), aD.e(85)]).then((() => aD(55475))).then((DD => (gI = DD, Object.assign(globalThis, {
        bloxdPreviewPage: DD.pagePreviews()
      }), DD)), (DD => {
        throw ZI = null, DD
      })), ZI
    }

    function cC() {
      return pI ??= aD.e(83).then((() => aD(56292))).catch((DD => {
        throw pI = null, new OD.c(DD)
      })), pI
    }
    class mC {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(DD) {
        return null !== this.host ? DD(this.host) : aC().then((ED => (this.host ??= new ED.WasmPreviewHost(ED.pagePreviews()), DD(this.host))))
      }
      openMob(DD) {
        return this.open((ED => ED.openMob(DD)))
      }
      openPet(DD) {
        return this.open((ED => ED.openPet(DD)))
      }
      openMobLineup(DD) {
        return this.open((ED => ED.openMobLineup(DD)))
      }
      openCharacter(DD, ED) {
        return this.open((aD => aD.openCharacter(DD, ED)))
      }
    }

    function kC() {
      UI || (UI = !0, wv.f.setHost(new mC), (0, Gm.k)(), Cv.e.setFollower(WF), Object.assign(globalThis, {
        bloxdPreviews: wv.f
      }))
    }

    function TC() {
      aC().then((DD => {
        DD.pagePreviews().prefetch()
      }), (() => {}))
    }

    function vC() {
      let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (YI) return;
      YI = !0, iS = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), zS = !iS, console.info(`${PI} starting`), iS && !(0, Oc.g)(window.location.pathname) || ZF(), hI || (hI = !0, (0, FD.Hb)(new Ua(BC, zC, EC)), (0, SD.o)(new pa), (0, FD.Eb)(new ga((() => performance.now() - hu))), (0, FD.xb)()), iS && nD.l.subscribe("appManagerUpdated|gameState", qC), kC(), (0, Mm.setCrashScreen)(Vj), (0, cv.i)(), (0, na.l)();
      let ED = null;
      try {
        ED = WI("kcv3bz3ozre", (() => {
          var DD, ED;
          return null !== (DD = null === (ED = yu) || void 0 === ED ? void 0 : ED.ws) && void 0 !== DD ? DD : null
        }), DD, "wodxhjikrq")
      } catch (cD) {
        console.error(`${PI} probes`, cD)
      }
      const aD = function() {
        const DD = (0, qT.j)(),
          ED = (0, qT.g)();
        let aD = !1;
        return cD => {
          DD && !aD && (aD = !0, (0, Mm.reportStaleBuildReload)(DD, ED, cD))
        }
      }();
      MF(), iS || function() {
        const DD = function(DD) {
          var ED;
          const aD = new URLSearchParams(DD),
            cD = aD.get("game");
          return cD ? {
            game: cD,
            lobby: null !== (ED = aD.get("lobby")) && void 0 !== ED ? ED : null
          } : null
        }(window.location.search);
        if (DD) return (0, JE.k)(DD.game) && MF().request(), void uC(DD.game, DD.lobby);
        const ED = new URLSearchParams(window.location.search).get("ws");
        if (!ED) return;
        nu.then((DD => {
          DD && async function(DD, ED) {
            try {
              await (0, OD.g)(DD), by = UC(new WebSocket(ED)), null !== by && Fv.b.setGame(null), sC()
            } catch (cD) {
              console.error(`${PI} ?ws=${ED} did not attach`, cD)
            }
          }(DD, ED)
        }))
      }(), pS = ED, nC(ED, aD)
    }

    function nC(DD, ED) {
      (async function(DD) {
        var ED, cD, mD, kD, TD, vD;
        DC > 0 && (HD = DC, QD = performance.now(), AD = null, PD = null, GD = "previews", tD = null, KD = !1, (0, Mm.setCrashCoreRecycles)(DC));
        if ("undefined" === typeof WebAssembly) return sF("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const sD = (0, Bv.Y)();
        let ID = await (0, Bv.O)();
        const uD = uF(ID) ? yF(ID, sD) : null,
          yD = null === uD ? null : (0, zv.e)(uD.saysBlocked, Date.now());
        if (null !== uD && null !== yD) {
          const DD = await async function(DD, ED, aD) {
            const {
              detail: cD,
              details: mD,
              facts: kD
            } = DD;
            let TD = DD,
              vD = DD;
            const nD = "blockLeft" === ED ? `${cD}; again` : cD;
            console.warn(`${PI} ${nD}: waiting for a WebGL context`);
            const sD = performance.now(),
              ID = await async function(DD) {
                let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xv,
                  aD = 0,
                  cD = !1,
                  mD = !1,
                  kD = null,
                  TD = () => {};
                const vD = () => {
                    var DD;
                    null === (DD = kD) || void 0 === DD || DD.abort(), kD = null
                  },
                  nD = () => {
                    const ED = new AbortController;
                    kD = ED, DD.showScreen(ED.signal, mD).then((DD => {
                      ED.signal.aborted || (kD === ED && (kD = null), cD ||= !DD, mD = !0, TD())
                    }))
                  };
                let sD = 0;
                try {
                  for (; sD < ED.length;) {
                    var ID, uD, yD;
                    const mD = null !== (ID = null === (uD = DD.timeLeftMs) || void 0 === uD ? void 0 : uD.call(DD)) && void 0 !== ID ? ID : 1 / 0;
                    if (mD <= 0) break;
                    null === kD && nD();
                    const SD = new AbortController;
                    if (TD = () => {
                        SD.abort()
                      }, await DD.sleep(Math.min(ED[sD], mD), SD.signal), cD) return {
                      picked: null,
                      tries: aD,
                      gaveUp: !1
                    };
                    SD.signal.aborted || sD++, aD++;
                    const CD = await DD.repick();
                    if (cD) return {
                      picked: null,
                      tries: aD,
                      gaveUp: !1
                    };
                    if (null !== CD) return {
                      picked: CD,
                      tries: aD,
                      gaveUp: !1
                    };
                    null !== (yD = DD.screenOutdated) && void 0 !== yD && yD.call(DD) && vD()
                  }
                  return {
                    picked: null,
                    tries: aD,
                    gaveUp: !0
                  }
                } finally {
                  vD()
                }
              }({
                sleep: (DD, ED) => (0, ka.e)(DD, ED).catch((() => {})),
                timeLeftMs: "blockLeft" === ED ? () => (0, zv.h)(Date.now()) : void 0,
                repick: async () => {
                  const DD = await (0, Bv.$)();
                  if (!uF(DD)) return {
                    OC: DD
                  };
                  const ED = yF(DD, aD);
                  return ED.saysOff && !TD.saysOff && (TD = ED), null
                },
                screenOutdated: () => vD !== TD,
                showScreen: (DD, ED) => {
                  vD = TD;
                  const aD = (0, AE.m)("blockedAfterLoss" === TD.decline ? "graphicsLost" : "noContext", (0, ov.d)(), {
                    stillNone: ED,
                    keepsTrying: !TD.saysOff,
                    framed: (0, Dm.b)()
                  });
                  return (0, Mm.reportNoGraphicsScreen)(aD, "waiting"), rE({
                    ...aD,
                    cancel: iS ? aD.cancel : null
                  }, DD)
                }
              }), uD = String(Math.round(performance.now() - sD));
            if (null === ID.picked) {
              const DD = ID.gaveUp ? "waited" : "left";
              return (0, Mm.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: ID.tries,
                detail: `${nD}; ${DD}`,
                details: {
                  ...mD,
                  waitedMs: uD
                },
                facts: kD
              }), ID.gaveUp ? {
                gaveUp: TD
              } : ((0, IE.h)("/"), null)
            }
            const {
              OC: yD
            } = ID.picked;
            if (!(0, bc.C)(yD)) {
              var SD;
              const DD = null !== (SD = null === yD || void 0 === yD ? void 0 : yD.backend) && void 0 !== SD ? SD : "none";
              (0, Mm.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: ID.tries,
                detail: nD,
                details: {
                  ...mD,
                  backend: DD,
                  waitedMs: uD
                },
                facts: kD
              }), null !== yD && (0, Bv.V)(yD.backend)
            }
            return ID.picked
          }(uD, yD, sD);
          if (null === DD) return null;
          if ("gaveUp" in DD) return (0, Mm.setCrashBackend)("unsupported"), sF("browser", {
            ...DD.gaveUp,
            details: {
              ...DD.gaveUp.details,
              afterWait: "true"
            }
          }, !0), null;
          ID = DD.OC
        }
        const SD = await async function(DD, ED) {
          const aD = (0, bc.C)(DD) ? yF(DD, ED) : null;
          if (null === aD || void 0 === aD || !aD.retries) return DD;
          console.warn(`${PI} ${aD.detail}: picking again in ${IF} ms`), await new Promise((DD => {
            setTimeout(DD, IF)
          }));
          const cD = await (0, Bv.$)();
          if (!(0, bc.C)(cD)) {
            var mD;
            (0, Mm.reportNoBackendRetry)("reprobed", aD.decline, aD.detail, {
              ...aD.details,
              backend: null !== (mD = null === cD || void 0 === cD ? void 0 : cD.backend) && void 0 !== mD ? mD : "none"
            }, aD.facts), null !== cD && (0, Bv.V)(cD.backend)
          }
          return cD
        }(ID, sD);
        if ((0, Mm.setCrashBackend)((0, bc.C)(SD) ? "unsupported" : null !== (ED = null === SD || void 0 === SD ? void 0 : SD.backend) && void 0 !== ED ? ED : "none"), (0, bc.C)(SD)) return function(DD) {
          const {
            decline: ED,
            detail: aD,
            details: cD,
            facts: mD,
            retries: kD
          } = DD;
          if (kD && (0, UE.k)()) return (0, Mm.reportNoBackendRetry)("reload", ED, aD, cD, mD), void FF(`${aD}, again after ${IF} ms`);
          sF("browser", kD ? {
            ...DD,
            details: {
              ...cD,
              afterReload: String(UE.u)
            }
          } : DD)
        }(yF(SD, sD)), null;
        if ((0, Gk.n)("render")) try {
          const {
            startRenderDebug: DD
          } = await Promise.all([aD.e(107), aD.e(67)]).then((() => aD(8261)));
          DD(SD)
        } catch (OE) {
          console.warn("The render debug topic didn't load", OE)
        }
        if ((0, Gk.n)("renderlite")) try {
          const {
            startRenderLite: DD
          } = await Promise.all([aD.e(349), aD.e(68)]).then((() => aD(56308)));
          nS = DD(SD)
        } catch (OE) {
          console.warn("The renderlite debug topic didn't load", OE)
        }
        if ((0, Gk.n)("stall")) try {
          const {
            startStallDebug: DD
          } = await aD.e(77).then((() => aD(56317)));
          sS = DD()
        } catch (OE) {
          console.warn("The stall debug topic didn't load", OE)
        }
        if ((0, Gk.n)("spawn")) try {
          const {
            SpawnDebug: DD
          } = await aD.e(76).then((() => aD(56322)));
          IS = new DD({
            position: QF,
            chunkLoaded: (DD, ED, aD) => {
              var cD, mD;
              return null !== (cD = null === (mD = (0, OD.e)()) || void 0 === mD ? void 0 : mD.chunks.isLoaded(DD, ED, aD)) && void 0 !== cD && cD
            }
          })
        } catch (OE) {
          console.warn("The spawn debug topic didn't load", OE)
        }
        if ((0, Gk.n)("playercount")) try {
          const {
            startPlayerCountDebug: DD
          } = await Promise.all([aD.e(350), aD.e(66)]).then((() => aD(56324)));
          DD()
        } catch (OE) {
          console.warn("The playercount debug topic didn't load", OE)
        }
        if ((0, Gk.n)("renderprobe")) try {
          const {
            startRenderProbe: DD
          } = await aD.e(69).then((() => aD(56326)));
          DD(SD)
        } catch (OE) {
          console.warn("The renderprobe debug topic didn't load", OE)
        }
        if ("webgl" === (null === SD || void 0 === SD ? void 0 : SD.backend) && iS && "address" !== UE.o.reason) {
          const DD = (0, HT.c)(SD);
          null !== DD && (0, pE.h)(DD)
        }
        const CD = null !== (cD = null === SD || void 0 === SD ? void 0 : SD.backend) && void 0 !== cD ? cD : null;
        Yy.adapter = null !== (mD = null === SD || void 0 === SD ? void 0 : SD.adapter) && void 0 !== mD ? mD : null, Yy.boundAtMs = null, Ou = null, Yy.indirectHangs = null, Yy.restoresSkipped = null;
        const jD = !(0, bc.Jb)();
        py = DD => {
          JF(DD, kc.td.WEBGPU, Pa.c.losses, kc.td.LOST, jD, CD)
        }, null === SD || (0, bc.U)(SD.reason) || console.info(`${PI} drawing with ${SD.backend}: ${SD.reason}`);
        const VD = (0, Bv.D)();
        qD("previews"), su(!0), (0, OD.s)((DD => {
          try {
            null !== CD && (ES = DD.startSkyFeed, eF(), function(DD) {
              var ED, aD;
              Oy = DD.rasterText, wy = DD.setTextLocalPlayer, My = DD.reloadTextImages, DD.setTextLocalPlayer(null !== (ED = null === (aD = Wy) || void 0 === aD ? void 0 : aD.info.playerDbId) && void 0 !== ED ? ED : null), dy = DD.drainTextRerasters, DS = DD.loadTextIcons, DD.warmText((() => CS)), DD.textChanged(Zy), CS && setTimeout(DS, 0)
            }(DD), aS = DD.startShellAnalytics, KF())
          } finally {
            US || (uS = DD.followMenuPrefs({
              setSoundPrefs: lC,
              setEnvPrefs: hC,
              setUiPrefs: fC,
              setLookPrefs: YC
            }), yS = DD.watchTouchWalkKeys(OD.e))
          }
        })), (0, OD.k)(au).catch((DD => {
          console.warn(`${PI} the game code did not load: a join asks again`, DD)
        }));
        const eD = (0, Bv.j)(SD);
        eD.catch((() => {}));
        const bD = "webgl" === CD ? (0, Xc.g)() : null;
        null !== bD && (0, Xc.b)(bD).catch((DD => {
          console.warn(`${PI} WebGL2's ${bD} look did not download: a join asks again`, DD)
        }));
        let WD, wD, MD, ND = null;
        "loading" === (0, oE.x)() && (JD(), qD("load"));
        try {
          const DD = null === CD ? null : await (await aC()).pagePreviews().beginSession();
          var rD, RD;
          if (WD = function(DD) {
              const ED = null !== DD && void 0 !== DD ? DD : document.createElement("canvas");
              ED.id = "wasm-game-canvas", (0, dv.q)();
              const aD = (0, Ya.f)(),
                cD = (0, Ya.g)(aD);
              ED.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Nc.h)(ED, cD), (0, Ya.b)(ED, aD), ED.width = cD.bufferWidth, ED.height = cD.bufferHeight;
              const mD = document.createElement("div");
              return mD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", mD.append(ED), JC(mD, zS), fS = mD, document.body.append(mD), ED
            }(DD), ({
              surface: wD,
              mid: ND
            } = Yk(WD, (0, Rm.b)(), "webgl" === CD, null === DD && null === (0, Bv.H)())), null !== CD)(0, Rm.l)(null !== (rD = null === (RD = ND) || void 0 === RD ? void 0 : RD.outcome) && void 0 !== rD ? rD : null);
          lS = {
              surface: wD,
              backend: CD
            }, LS.watch(wD, uj), xS.watch(wD, uj), Ha.c.watch(wD, Bv.E),
            function(DD) {
              if (Nj.has(DD)) return;
              Nj.add(DD), DD.addEventListener("webglcontextlost", (() => {
                var ED;
                if (!Aj(DD)) return;
                const aD = null !== Cy && Tj(),
                  cD = null === (ED = window.bloxdRenderDebug) || void 0 === ED ? void 0 : ED.vaos;
                setTimeout((() => {
                  var DD, ED, mD, kD;
                  null === (DD = nS) || void 0 === DD || DD.glContextLost(aD, cD, null !== (ED = null !== (mD = Mj()) && void 0 !== mD ? mD : null === (kD = wj()) || void 0 === kD ? void 0 : kD.horizontal) && void 0 !== ED ? ED : null)
                }), 0)
              }))
            }(wD), wD.addEventListener("webglcontextrestored", Pj);
          const ED = wD;
          oS.watch(wD, (() => Aj(ED)))
        } catch (dE) {
          return oD("fetch"), await fj({
            site: HI,
            error: dE
          }, (() => {
            (0, Mm.showUnsupported)((0, AE.t)("fetch"), Zn.h.fetch, `the previews did not load: ${String(dE)}`)
          })), null
        }
        JD(), qD("loading" === (0, oE.x)() ? "load" : "build");
        try {
          MD = await eD
        } catch (dE) {
          return oD("fetch"), await fj({
            site: HI,
            error: dE
          }, (() => {
            (0, Mm.showUnsupported)((0, AE.t)("fetch"), Zn.h.fetch, `the ${null!==CD&&void 0!==CD?CD:"client"} build did not load: ${String(dE)}`)
          })), null
        }
        const XD = (0, Bv.f)(),
          LD = !XD && !0 !== ta.j.getItem(NI),
          xD = !XD && "loading" === (0, oE.x)();
        qD("load"), await (0, Jv.c)(MD, {
          reloadFailedDownload: LD
        }), xD && !(0, oE.M)() && await (0, Jv.c)(MD, {
          reloadFailedDownload: LD
        });
        let iD = !1,
          zD = !1;
        const fD = (0, oE.o)();
        if (!(0, oE.M)() && ("compile" === fD || "instantiate" === fD) && (0, oE.I)()) {
          const DD = (0, oE.e)();
          console.warn(`${PI} the wasm client did not ${fD} here (${DD}): loading it again`);
          const ED = await async function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rv,
              aD = !1,
              cD = 0;
            for (const mD of ED) {
              if (!DD.retryable()) break;
              if (DD.outOfMemory() && (aD = !0, "spent" === DD.stepDownMemory())) return {
                recovered: !1,
                tries: cD,
                outOfMemory: aD,
                spent: !0
              };
              if (await DD.sleep(mD), cD++, await DD.retry()) return {
                recovered: !0,
                tries: cD,
                outOfMemory: aD,
                spent: !1
              }
            }
            return aD ||= DD.outOfMemory(), {
              recovered: !1,
              tries: cD,
              outOfMemory: aD,
              spent: !1
            }
          }({
            sleep: DD => (0, ka.e)(DD),
            outOfMemory: () => (0, nc.c)((0, oE.k)()),
            retryable: oE.I,
            stepDownMemory: () => "instantiate" !== (0, oE.o)() || !jF() || (0, em.q)() ? "none" : "halve" === (0, em.o)() ? "halved" : "spent",
            retry: Jv.g
          });
          iD = ED.outOfMemory, zD = ED.spent;
          const {
            tries: aD,
            recovered: cD
          } = ED, mD = cD ? DD : (0, oE.e)();
          (0, Mm.reportLoadRecovery)({
            step: "load",
            stage: fD,
            oom: iD,
            outcome: cD ? "recovered" : "gaveUp",
            tries: aD,
            detail: mD
          })
        }
        AD ??= performance.now();
        const lD = cu;
        if (!(0, oE.M)()) {
          (0, oE.J)() && "compile" !== fD && "instantiate" !== fD && ta.j.setItem(NI, !0);
          const DD = (0, oE.o)();
          if (oD("instantiate" === DD || null === DD ? `instantiate_${BD((0,oE.k)())}` : DD), "call" === DD) jj({
            site: gc.p,
            error: (0, oE.k)(),
            header: null
          }, lD);
          else {
            const ED = null !== DD && void 0 !== DD ? DD : "instantiate",
              aD = () => {
                (0, Mm.showUnsupported)((0, AE.t)(ED), Zn.h[ED], (0, oE.e)())
              },
              cD = "compile" === fD || "instantiate" === fD ? fD : DD;
            if ("compile" === cD || "instantiate" === cD) {
              const DD = iD || (0, nc.c)((0, oE.k)());
              if (iS && (DD && jF() ? !zD && "spent" !== (0, em.o)(Date.now(), !0) : (0, UE.k)())) {
                const ED = (0, oE.e)();
                return (0, Mm.reportLoadReload)((0, AE.t)(cD), Zn.h[cD], ED), FF(`the wasm client ${DD?"ran out of memory to":"did not"} ${cD} here (${ED})`), null
              }(0, Mm.showUnsupported)(DD ? "memory" : (0, AE.t)(cD), Zn.h[cD], (0, oE.e)())
            } else if ("fetch" === ED) {
              const DD = [MD.url().href, hE.e.url().href];
              await fj({
                site: HI,
                error: (0, oE.e)(),
                urls: DD
              }, (() => {
                aD()
              }))
            } else aD()
          }
          return null
        }
        0 === DC && (0, xE.L)(MD.url()) && (0, Mm.reportUnstreamedCoreLoad)();
        const hD = (0, oE.y)();
        let YD, UD = lD;
        qD("core");
        try {
          UD = {
            ...lD,
            wasm: hD.sS()
          };
          const {
            KC: DD
          } = MD.bindings, ED = DD.Cx();
          if (ED !== kc.N) return oD("core_other"), jj({
            site: gc.c,
            error: `core ABI ${ED}, page ABI ${kc.N}`,
            header: null
          }, UD), null;
          const [aD, cD] = (0, kc.Ye)();
          YD = new DD(aD, cD), gS = YD
        } catch (dE) {
          return oD(`core_${BD(dE)}`), jj({
            site: gc.c,
            error: dE,
            header: null
          }, UD), null
        }
        oD("ok"), cu = UD, mu = MD.bindings;
        const gD = new gc.e(YD, oE.q, {
          onCrash: DD => {
            var ED;
            null === (ED = nS) || void 0 === ED || ED.crashed(DD),
              function(DD, ED, aD, cD) {
                if ("webgpu" !== ED || (0, Bv.c)()) return !1;
                const mD = (0, bc.Qb)(DD.site, DD.error);
                if (null === mD) return !1;
                if (null !== (0, bc.Db)(mD, cD, (0, Mc.d)(DD.error))) return (0, Mm.countRenderLost)(mD, DD.error, Yy), !1;
                return Sa.J.reloaded(null, !1), (0, Mm.reportRenderReload)("webgpu", "start_failed" === mD ? 0 : 1, aD, {
                  cause: mD,
                  error: DD.error,
                  context: Yy,
                  session: tj(null),
                  hiddenRestores: Pa.c.restored
                }), RF(), !0
              }(DD, CD, UD, jD) || jj(DD, UD)
          },
          onNetEvent: BF,
          onReconnectGrace: TF,
          onJoinPreloadEnded: kF,
          onCoreErrors: (DD, ED) => {
            var aD, cD;
            let mD, kD, TD = 0;
            if (void 0 !== DD.find((DD => {
                let {
                  code: ED
                } = DD;
                return ED === kc.Z.RenderDeviceLost
              })) && ((0, Bv.s)(), (0, Ca.f)(), (0, lE.o)((0, Sa.p)((0, Ia.h)())), oS.deviceLost(), kD = Uy.lossContext(Gj(CD), performance.now()), Uy.lost(performance.now()), "webgpu" === CD)) {
              var vD;
              const DD = (0, Mc.f)(gy);
              kD = {
                ...kD,
                ...Ac({
                  lost: DD,
                  nowMs: performance.now(),
                  drewAtMs: Ou,
                  visibilityChangedAtMs: (0, Ia.d)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(Zu) && !0 !== (null === (vD = Pu) || void 0 === vD ? void 0 : vD.resting) ? Zu : null
                })
              }, Sa.J.lost(), TD = Pa.c.lost(mu, null === DD || void 0 === DD ? void 0 : DD.message) ? Pa.c.restored : 0, mD = TD > 0 ? `hiddenRestore${TD}` : void 0
            }
            null === (aD = nS) || void 0 === aD || aD.coreErrors(DD);
            const nD = () => {
              (0, Mm.reportCoreErrors)(DD, ED, UD, ((DD, ED) => {
                var aD, cD, mD;
                return DD === kc.Z.EnvUnknownSky ? (0, Mm.unknownSkyWords)(gE.e.get("skyBox")) : DD === kc.Z.RenderDeviceLost ? (0, Mm.deviceLossWords)(ED, Yy.boundAtMs, performance.now(), TD, (0, lE.l)()) : DD === kc.Z.PresentationStateFull ? (0, jv.f)(ED) : (0, za.A)(null === (aD = gy) || void 0 === aD ? void 0 : aD.Nx(DD, ED), null !== (cD = null === (mD = Ru) || void 0 === mD ? void 0 : mD.implInJoinedGame()) && void 0 !== cD ? cD : null)
              }), mD, kD)
            };
            DD.some((DD => {
              let {
                code: ED
              } = DD;
              return ED === kc.Z.EnvUnknownSky
            })) ? queueMicrotask(nD) : nD(), null === (cD = Ru) || void 0 === cD || cD.coreErrors(DD)
          },
          onRenderReload: (DD, ED, aD) => {
            JF(gD, DD, ED, aD, jD, CD)
          },
          onEnvEvent: DD => {
            var ED;
            DD.kind === kc.lb.SkyImages ? null === (ED = Qu) || void 0 === ED || ED.onEvent(DD.payload) : DD.kind === kc.lb.EnvLighting && (ru = 1 === DD.payload[0])
          },
          onImages: DD => {
            var ED;
            null === (ED = qu) || void 0 === ED || ED.onEvent(DD)
          },
          onModelRequest: DD => {
            var ED;
            null === (ED = tu) || void 0 === ED || ED.request(DD)
          },
          onModelTaken: (DD, ED) => {
            var aD;
            null === (aD = tu) || void 0 === aD || aD.taken(DD, ED)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(DD, ED) {
                const aD = Eu;
                if (null === aD || DD.isStopped) return;
                aD.restore((DD => {
                  (0, Mm.reportTerrainTextureFailure)(DD, ED)
                })).then((ED => {
                  !1 !== ED || DD.isStopped ? !0 === ED && console.info(`${PI} terrain textures handed over again after the renderer lost them`) : console.warn(`${PI} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(gD, UD)
            }))
          },
          onKeepAlive: DD => {
            const ED = null === Cy ? void 0 : Fy.get(Cy);
            void 0 !== ED && iT(ED, DD)
          },
          onSends: () => {
            ! function(DD) {
              const ED = performance.now();
              if (DD.forEachNetOut(sj), kj(DD), (0, gc.F)(DD, {
                  worldgen: Cu,
                  mesh: eu
                }), null !== TS) try {
                TS.sendsWent(DD, ED, performance.now())
              } catch (dE) {
                qF(dE)
              }
            }(gD)
          }
        }, "webgpu" === CD);
        if (OI = gD, null === (kD = la.wasmNetReady) || void 0 === kD || kD.call(la, (() => gD.isStopped ? 0 : gD.netKeptFrames)), null !== DD) {
          gD.setAntiCheatProbes(jI(oE.q, DD.checks)), DD.watchHeld(eI.CoreFrame, (() => gD.frame)), DD.watchHeld(eI.GlueFrame, (() => YD.frame));
          const ED = function(DD, ED) {
            const aD = new VI(ED);
            let cD = !1;
            aD.My(DD.My());
            const mD = (0, LT.fb)((() => {
              aD.My(DD.My())
            }), bI);
            let kD = 6 * (0, LT.X)() | 0;
            const TD = () => {
              ++kD < 6 || (kD = 0, DD.checks.stackCheck() && (cD = !0))
            };
            (0, Hs.g)(TD);
            const vD = () => {
              const ED = DD.checkPadCall();
              0 !== ED && aD.setFlags(ED)
            };
            return (0, Ks.e)(vD), {
              onSend: TD,
              beforeFrame: () => {
                cD && aD.originStackHit() && (cD = !1)
              },
              onEvent: ED => {
                const cD = DD.checkEvent(ED);
                aD.value(kc.v.ProbeUsedProp, DD.usedProp()), 0 !== cD && aD.setFlags(cD)
              },
              stop: () => {
                (0, LT.ib)(mD), (0, Hs.f)(TD), (0, Ks.d)(vD)
              }
            }
          }(DD, ((DD, ED, aD) => {
            let cD = !1;
            return Bj(gD, (() => {
              cD = gD.rings.input.writeRecord(kc.Lb.AntiCheat, DD, ED, aD, 0)
            })), cD
          }));
          gD.isStopped ? ED.stop() : Nu = ED
        }
        fI = (DD, ED, aD) => gD.rings.cmd.writeCmd(DD, ED, aD), lI = DD => gD.rings.cmd.growForCmd(DD), Ty = !1, eF(), (0, OD.v)(gD, {
          core: YD,
          memory: oE.q,
          staleOr: (DD, ED, aD, cD) => fj({
            site: DD,
            error: ED
          }, aD, cD),
          reportReplayFault: (DD, ED) => {
            (0, Mm.reportReplayFault)(DD, ED, cu)
          },
          reportCameraFault: DD => {
            (0, Mm.reportCameraDirectorFault)(DD, cu)
          },
          audio: au,
          options: gE.e,
          onNetEvent: BF,
          sessionInfo: DD => {
            var ED;
            return (null === (ED = Wy) || void 0 === ED ? void 0 : ED.conn) === DD ? Wy.info : null
          },
          onEventOverflow: QC,
          replayShaderPack: DD => {
            var ED;
            Promise.resolve(null === (ED = Ru) || void 0 === ED ? void 0 : ED.replay(DD)).then((() => {
              hc(ou())
            }))
          },
          hasPackModel: DD => {
            var ED, aD;
            return null !== (null !== (ED = null === (aD = bF()) || void 0 === aD ? void 0 : aD.modelUrl(DD)) && void 0 !== ED ? ED : null)
          },
          connectionSuspended: () => {
            var DD, ED;
            return null !== (DD = null === (ED = Py) || void 0 === ED ? void 0 : ED.resume.isResuming()) && void 0 !== DD && DD
          },
          beforeWrite: () => (!Ey && gD.rings.net.cursor > 0 && xF(gD, !1, "all"), !gD.isStopped),
          beforeOp: () => (!Ey && gD.netWrittenSinceFrame > 0 && xF(gD, !1, "budget"), !gD.isStopped)
        }), (0, ha.H)({
          lockPointer: () => {
            if (!DT(WD)) return !1;
            try {
              Promise.resolve(WD.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, ME.b)()
          },
          leaveGame: () => {
            HC()
          },
          canvas: () => WD
        }), Gu = (0, ha.A)((() => {
          var DD;
          const ED = (0, OD.e)();
          null === (DD = (0, OD.r)()) || void 0 === DD || DD.followCursorAim(!0 === (null === ED || void 0 === ED ? void 0 : ED.isSessionLive) ? ED : null)
        })), uy && gD.setUiPrefs(uy);
        yy && gD.setEnvPrefs(yy);
        Sy && gD.setLookPrefs(Sy);
        const ZD = gv ? Zv(gv.preventMovement) : null;
        ZD && iC(ZD);
        const dD = (0, em.j)(),
          DE = (0, em.f)(gD, dD);
        Mu = dD.basis, (0, lm.g)((0, tm.b)(null === DE ? null : (0, Vm.n)(DE), (0, tm.h)())), wu = DE;
        const EE = zE();
        let aE = 1 / 0,
          cE = !0,
          mE = dD.shedFootprintBytes;
        const kE = new av.c(EE, (() => YD.dC()), (DD => {
          gD.crash(gc.i, DD)
        }));
        bu = kE, Wu = kE, (0, Hm.j)(Qj), null !== DE && kE.setCeiling(Math.min((0, av.j)(DE), aE, (0, em.k)()));
        if (cE) {
          kE.setShed((DD => {
            const ED = gD.shedMemory("joinReserve" !== DD && "gcPressure" !== DD);
            return null !== ED && (null === wu || ED < wu) && (wu = ED, (0, lm.g)((0, tm.b)((0, Vm.n)(ED), (0, tm.h)()))), ED
          }), ((DD, ED, aD) => {
            1 === ED ? (0, Mm.reportMemoryShed)(DD, aD, cu) : console.warn(`${PI} wasm memory: shed again (${DD}): shed ${ED}`, aD.wasmMemoryShed)
          }), (() => gD.addDistanceInUse())), kE.setShedUntilBallast();
          const DD = (0, bc.kb)(hD),
            ED = new bn.c(mE, {
              storedChunks: () => YD.Kx(),
              gpuBytes: () => {
                var ED;
                (0, qv.b)(DD);
                const aD = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.pL()) && void 0 !== ED ? ED : 0;
                return function(DD, ED, aD) {
                  const cD = Uy.read(aD, DD.sunShadowsHeld(), performance.now(), Ou, (() => Gj(ED)));
                  null !== cD && (0, FD.F)(cD)
                }(gD, CD, aD), aD
              },
              jsHeapBytes: bn.j,
              jsHeapFloorBytes: (0, bn.g)((0, Bm.b)())
            });
          kE.setFootprint(ED), (0, bv.i)({
            footprint: () => {
              var DD, aD;
              return null !== (DD = null === (aD = ED.last()) || void 0 === aD ? void 0 : aD.totalBytes) && void 0 !== DD ? DD : null
            },
            sheds: () => kE.shedCount
          }), (0, Jm.i)("wasm", kE, Cj)
        }
        window.addEventListener("pagehide", qj), document.addEventListener("visibilitychange", hF), window.addEventListener("pagehide", YF), window.addEventListener("pagehide", oF), window.addEventListener("pagehide", LF), !1;
        const [TE, vE] = (0, Nm.d)(), nE = (0, bv.b)();
        SS = (0, tm.k)((DD => {
          const ED = (0, tm.q)(DD, (0, tm.h)());
          nE.setTarget(ED);
          const aD = (0, ev.j)(ED, nE.distanceCeiling());
          return gD.setChunkAddDistance(aD.horizontal, aD.vertical)
        }), {
          horizontal: TE,
          vertical: vE
        }), gD.setAmbientOcclusion(!0 !== ta.h.getItem("disableAmbientOcclusion")), gD.setPoseLod(!0 !== ta.h.getItem(XE.Z)), gD.setReleaseHiddenDayNight(function(DD, ED, aD) {
          return null !== aD && void 0 !== aD ? aD : "ios" === DD || "rust_webgl1" === ED
        }((0, Qm.pageOperatingSystem)(), (0, Bv.E)(), (0, Ds.d)())), gD.setDebugLog(kc.cb.Look, !0), gD.setDebugLog(kc.cb.CameraSet, !0), (0, wn.startLookDebug)("wasm", {
          look: () => gD.takeDebugLog(kc.cb.Look),
          cameraSets: () => gD.takeDebugLog(kc.cb.CameraSet)
        }), (0, Oa.z)((() => gD.takeDebugLog(kc.cb.Break))), (0, Gk.n)("remesh") && (gD.setDebugLog(kc.cb.Remesh, !0), Yn((() => gD.takeDebugLog(kc.cb.Remesh))));
        const yE = function(DD, ED, aD, cD) {
          const mD = new WT,
            kD = DD => ta.h.getItem(DD);
          mD.sync(kD, ED), (0, ja.db)();
          const TD = (0, nD.m)("customBindingsChanged", (() => {
            mD.sync(kD, ED)
          }));
          (0, Ek.n)(ED);
          const vD = new Set,
            sD = (0, ha.A)((() => {
              var DD;
              vD.size > 0 && (0, ak.q)() && !0 === (null === (DD = (0, OD.e)()) || void 0 === DD ? void 0 : DD.localPlayerAlive()) && nD.l.Ou("usedKeyboard")
            })),
            ID = uT.c.heldSizer((() => (0, Ya.o)(DD))),
            uD = sT(DD, ED, {
              prevents: DD => mD.prevents(DD) && !(0, ak.J)(),
              keyPressed: DD => {
                mD.moves(DD) && (vD.add(DD), (0, ak.q)() ? nD.l.Ou("usedKeyboard") : dm.i && (0, uE.i)(uE.d.get("gameState")) && !(0, ak.x)() && nD.l.Ou(FD.kb))
              },
              keyReleased: DD => {
                vD.delete(DD)
              },
              keysReleased: () => {
                vD.clear()
              },
              resized: () => {
                MT.k.measure(DD.getBoundingClientRect()), (0, yT.D)()
              },
              sizeCanvas: ID,
              watchRenderScale: ED => {
                const aD = (0, Ya.q)(DD, ED),
                  cD = uT.c.onRelease(ED),
                  mD = IT.b.onRelease(ED);
                return () => {
                  aD(), cD(), mD()
                }
              },
              coverHeld: () => IT.b.isHeld(),
              touchStarting: () => {
                MT.k.measure(DD.getBoundingClientRect())
              },
              viewShown: aD,
              touchUiShown: () => uE.d.get("isTouchScreen"),
              ctrlCombosAreGames: ak.q,
              inspect: (DD, ED, aD) => {
                mD.checks(ED, aD) && cD(DD)
              },
              canLock: () => DT(DD)
            }),
            yD = (0, nm.d)(ED);
          return () => {
            TD(), sD(), (0, Ek.n)(null), yD(), uD()
          }
        }(WD, ((DD, ED, aD, cD, mD) => {
          Bj(gD, (() => {
            gD.rings.input.writeRecord(DD, ED, aD, cD, mD)
          })), !ay && (0, KT.h)(DD, mD) && (0, KT.d)((() => {
            OI !== gD || US || gD.isStopped || !vj() || xF(gD, !1, "budget", !1)
          }))
        }), (() => zS), (DD => {
          var ED;
          null === (ED = Nu) || void 0 === ED || ED.onEvent(DD)
        }));
        if (gD.isStopped) return yE(), null;
        Su = yE;
        const SE = () => !gD.isStopped && !YS;
        if (gD.isStopped) return null;
        ZS = (0, oE.Q)((() => {
          "call" === (0, oE.o)() && gD.crash(gc.p, (0, oE.k)())
        }));
        const CE = (0, gc.I)(gD.rings.worker, (() => {
          xF(gD, !1, document.hidden ? "all" : "budget")
        }));
        Cu = function(DD, ED, aD) {
          return Jj().then((DD => {
            let {
              prefetchWorldgenWorker: ED
            } = DD;
            ED()
          }), (() => {})), new ms({
            module: (0, oE.t)(),
            decodeSettings: DD => {
              const ED = (0, OD.r)();
              if (null === ED) throw new Error("no game code to decode the world-gen seed with");
              return ED.decodeMapSettings(DD)
            },
            loadWorker: Rj,
            onMapWithoutWorldgen: () => {
              Xj((DD => {
                let {
                  stopWorldgenWorkerPrefetch: ED
                } = DD;
                ED()
              }))
            },
            onLoadFailed: DD => {
              (0, Mm.reportWorldgenLoadFailure)(DD, cu)
            },
            onWorkerLost: (DD, ED) => {
              !async function(DD, ED, aD) {
                const cD = DD === Es || DD.startsWith(as);
                if (!cD || ED) return void aD.report(cD);
                const mD = () => {
                  aD.report(!0)
                };
                let kD;
                try {
                  kD = await aD.scriptUrl()
                } catch {
                  return void mD()
                }
                await aD.staleOr({
                  site: gc.x,
                  error: new Error(`a world-gen worker's load failed (${DD}): ${kD}`),
                  urls: [kD]
                }, mD)
              }(DD, ED, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: DD
                  } = await Jj();
                  return DD()
                },
                staleOr: (DD, ED) => fj(DD, ED, {
                  stillWanted: aD
                }),
                report: ED => {
                  (0, Mm.reportWorldgenWorkerLost)(DD, ED, cu, {
                    build: (0, qT.g)(),
                    ageMs: (0, Km.K)()
                  })
                }
              })
            },
            traps: Lj,
            onWorkerTrapped: (DD, ED, aD) => {
              (0, Mm.reportWorldgenWorkerTrapped)(DD, ED, aD, cu)
            },
            onStartTimeout: DD => {
              (0, Mm.reportWorkerStartTimeout)(gc.x, DD, cu)
            },
            onGaveUp: DD => {
              (0, Mm.reportWorldgenGaveUp)(DD, cu)
            },
            onMemoryStats: DD => {
              var ED;
              null === (ED = bu) || void 0 === ED || ED.noteWorldgen(DD)
            },
            onMemoryGone: () => {
              var DD;
              null === (DD = bu) || void 0 === DD || DD.worldgenGone()
            },
            write: (aD, cD, mD, kD, TD) => {
              Bj(DD, (() => {
                DD.rings.worker.writeWorkerRecord(aD, cD, mD, 0, kD, TD) || DD.crash(gc.x, `a world-gen record of kind ${cD} did not fit the worker-in ring`)
              })), ED()
            }
          })
        }(gD, CE, SE), eu = function(DD, ED) {
          return new dT({
            module: (0, oE.t)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: DD
              }, ED] = await Promise.all([aD.e(59).then((() => aD(56377))), Promise.resolve().then((() => aD(104))).then((DD => {
                let {
                  isMobile: ED
                } = DD;
                return ED()
              }), (() => !1))]);
              return {
                create: DD,
                count: (0, va.d)(ED),
                maxKeptLightStates: ED || (0, Ta.h)() ? 1 : void 0
              }
            },
            write: (aD, cD, mD, kD, TD, vD) => {
              (0, yT.z)(), Bj(DD, (() => {
                DD.rings.worker.writeWorkerRecord(aD, cD, mD, kD, TD, vD) || DD.crash(gc.k, `a meshing record of kind ${cD} did not fit the worker-in ring`)
              })), ED()
            },
            onWorkerLost: DD => {
              (0, Mm.reportWorkerLost)(gc.k, DD, cu)
            },
            onLightFault: (DD, ED) => {
              (0, Mm.reportLightFault)(DD, ED, cu)
            },
            onStartTimeout: DD => {
              (0, Mm.reportWorkerStartTimeout)(gc.k, DD, cu)
            },
            onMemoryStats: (DD, ED) => {
              var aD;
              null === (aD = bu) || void 0 === aD || aD.noteMeshWorker(DD, ED)
            },
            onMemoryGone: DD => {
              var ED;
              null === (ED = bu) || void 0 === ED || ED.meshWorkerGone(DD)
            },
            fail: (ED, aD) => {
              const cD = () => {
                DD.crash(gc.k, void 0 === aD ? ED : new Error(ED, {
                  cause: aD
                }))
              };
              void 0 !== aD ? fj({
                site: gc.k,
                error: aD
              }, cD) : cD()
            }
          })
        }(gD, CE), qC();
        const FE = (0, Vv.r)(ca.clientSideServerUrls.staticUrl, {
            onTableFailed: DD => {
              fj({
                site: Mm.MODEL_FEED_SITE,
                error: DD
              }, (() => {}), {
                stillWanted: SE
              })
            },
            packUrl: DD => {
              var ED, aD;
              return null !== (ED = null === (aD = bF()) || void 0 === aD ? void 0 : aD.modelUrl(DD)) && void 0 !== ED ? ED : null
            }
          }),
          jE = function(DD, ED, aD) {
            const cD = aD => {
              var cD, mD;
              return null !== (cD = null === (mD = ED()) || void 0 === mD ? void 0 : mD.drawnUrl(aD)) && void 0 !== cD ? cD : DD.url(aD)
            };
            return (0, Cv.k)((0, mv.i)(cD), aD)
          }(FE, (() => tu), bF),
          VE = nE.sessionPace(),
          eE = new mv.d(jE, (DD => {
            console.warn(`${PI} image ${DD.key.kind}:${DD.key.index}:${DD.key.word} failed`, DD.error)
          }), {
            pace: VE
          });
        qu = eE, Bu = new uv(gD, jE, ((DD, ED) => {
          void 0 === ED ? console.warn(`${PI} ${DD}`) : wF(DD, ED)
        }));
        const bE = new Sv.g(FE, function(DD, ED) {
          let cD = !1,
            mD = null,
            kD = null;
          const TD = {
              onUnavailable: (aD, cD) => {
                kD ??= fj({
                  site: Mm.MODEL_POOL_SITE,
                  error: aD,
                  urls: cD
                }, (() => {
                  (0, Mm.reportModelPoolFailure)(aD, DD)
                }), {
                  stillWanted: ED
                })
              },
              onWorkerLost: ED => {
                (0, Mm.reportWorkerLost)(Mm.MODEL_POOL_SITE, ED, DD)
              },
              onModuleRetry: (ED, aD) => {
                (0, Mm.reportModelsModuleRetry)(ED, aD, DD)
              }
            },
            vD = aD.e(61).then((() => aD(56381))).then((DD => {
              let {
                pageModelPool: ED
              } = DD;
              if (cD) return null;
              const aD = ED(TD);
              return mD = aD.unlisten, Ku = aD.pool, qC(), aD.pool
            }), (DD => (cD || TD.onUnavailable(DD, void 0), null)));
          return Hu = () => {
            var DD;
            cD = !0, null === (DD = mD) || void 0 === DD || DD(), Ku = null
          }, (DD, ED) => vD.then((aD => {
            var cD;
            return null !== (cD = null === aD || void 0 === aD ? void 0 : aD.build(DD, ED)) && void 0 !== cD ? cD : (0, Wv.q)(DD, "the model workers did not load")
          })).then((DD => null !== kD && (0, Wv.m)(DD) ? kD.then((() => DD)) : DD))
        }(UD, SE), (DD => {
          DD.startup ? (yj(), fj({
            site: Mm.MODEL_FEED_SITE,
            error: DD.error,
            urls: "" === DD.url ? void 0 : [DD.url]
          }, (() => {
            (0, Mm.reportModelFailure)(DD, UD)
          }))) : (0, Mm.reportModelFailure)(DD, UD)
        }), {
          pace: VE,
          onWritten: (DD, ED) => {
            eE.glbWritten(DD, ED)
          },
          onTaken: (DD, ED) => {
            eE.glbTaken(DD, ED)
          },
          onPackFileFailed: (DD, ED) => {
            console.warn(`${PI} the texture pack's model file ${DD} failed: the shipped one loads`, ED)
          },
          onHeld: DD => {
            (0, Mm.reportHeldModel)(DD, UD)
          }
        });
        tu = bE, bE.setPlaying(null !== Cy || null !== jy);
        const WE = new nv.e(gD);
        Eu = WE, WE.swap((DD => {
          const ED = () => {
            (0, Mm.reportTerrainTextureFailure)(DD, UD)
          };
          if (CS) return void ED();
          const aD = () => !CS,
            cD = null === DD.url ? void 0 : [DD.url];
          fj({
            site: gc.v,
            error: DD.error,
            urls: cD
          }, ED, {
            stillWanted: aD
          })
        })).then((DD => {
          null !== DD && (DD || gD.isStopped || console.warn(`${PI} the core refused the terrain textures: terrain draws untextured`), fu(gD))
        }));
        const wE = new cc(gD, ((DD, ED) => {
          console.warn(`${PI} ${DD}`, ...void 0 === ED ? [] : [ED])
        }));
        wE.feed(), null !== CD && function(DD, ED, cD, mD, kD, TD) {
          let vD = null,
            sD = null,
            ID = !1;
          const uD = {
            textures: null,
            stop: () => {
              var DD, ED;
              ID = !0, null === (DD = sD) || void 0 === DD || DD(), null === (ED = vD) || void 0 === ED || ED(), Fv.b.setSettled(null), null !== mu && IC.clear(mu)
            }
          };
          Du = uD, sD = MF().follow((sD => {
            null !== sD && Promise.all([aD.e(302), aD.e(64)]).then((() => aD(56338))).then((aD => {
              let {
                PackTextures: yD
              } = aD;
              if (ID || DD.isStopped) return;
              const SD = new yD({
                feed: sD,
                terrain: ED,
                backend: cD,
                stopped: () => DD.isStopped,
                landed: () => {
                  fu(DD)
                },
                packSwapped: () => {
                  (0, Cv.g)(mD), TD.feed((() => async function(DD) {
                    const ED = null === DD ? null : await DD.averageColours;
                    return null === ED ? mc() : ac(ED)
                  }(SD.assets))), (0, yv.i)(SD.files()), kD.refresh().then((DD => {
                    null !== DD && console.info(`${PI} texture pack models: ${DD.resent} of ${DD.delivered} files written again, ${DD.refetched} refetched`)
                  }))
                },
                settled: (DD, ED, aD) => {
                  var cD;
                  (Fv.b.setSettled({
                    state: DD,
                    files: ED
                  }), function(DD, ED, aD) {
                    const cD = null === DD.gameSource && (0, Am.i)(DD.pack);
                    if (null === ED) return;
                    const mD = (0, wm.i)(ED.error),
                      kD = cD ? "settings" : ED.source;
                    nD.l.Ou(wm.b, {
                      failure: mD,
                      source: kD,
                      pack: Pm(DD)
                    }), (0, Mm.reportTexturePackKeptOut)(kD, mD, ED.error, aD)
                  }(DD, aD, cu), null === aD) && function(DD) {
                    const ED = mu;
                    null !== ED && IC.apply(ED, DD).then((ED => {
                      ED && DD && console.info(`${PI} the texture pack's animations are in (${Object.keys(DD).length} files)`)
                    }))
                  }(null === (cD = DD.pack) || void 0 === cD ? void 0 : cD.animations)
                },
                settling: () => {
                  Fv.b.setSettled(null)
                },
                warn: wF,
                maxTextureSize: () => Promise.resolve((0, bc.Yb)(document.createElement("canvas")))
              });
              uD.textures = SD, vD = SD.start()
            }), (DD => {
              console.warn(`${PI} the texture pack's terrain didn't load: the built atlas stays`, DD)
            }))
          }))
        }(gD, WE, CD, eE, bE, wE);
        const PE = () => {
            gD.setTextureLayers("")
          },
          NE = DD => {
            (0, Ea.e)().then((DD => {
              gD.setTextureLayers(DD) || gD.isStopped || (console.warn(`${PI} the core refused the texture names: textured Boxes draw textureNotFound`), PE())
            }), (ED => {
              if (gD.isStopped) return;
              const [aD, ...cD] = DD;
              void 0 === aD ? fj({
                site: Mm.TEXTURE_NAMES_SITE,
                error: ED
              }, (() => {
                console.warn(`${PI} the texture names didn't load, so textured Boxes draw textureNotFound`, ED), PE()
              }), {
                stillWanted: SE
              }) : setTimeout((() => {
                NE(cD)
              }), aD)
            }))
          };
        if (NE(iI), null !== CD && !await async function(DD, ED, aD, cD, mD, kD) {
            var TD;
            const vD = (0, bc.kb)(aD);
            if (null === vD) return DD.crash(GI, new Error(`this ${cD} build has no openRenderer`)), !1;
            let nD;
            gy = vD, (0, ea.g)(vD), lc(vD);
            try {
              var sD, ID, uD, yD;
              const TD = null !== (sD = null === (ID = gI) || void 0 === ID ? void 0 : ID.pagePreviews()) && void 0 !== sD ? sD : null,
                SD = null !== (uD = null === (yD = gI) || void 0 === yD ? void 0 : yD.previewModule(aD)) && void 0 !== uD ? uD : null;
              if (null === TD || null === SD) {
                null === TD || void 0 === TD || TD.endSession(!1), nD = (0, Ya.f)().sampleCount, await (0, bc.f)(ED, vD, kD, VF, nD, await mD), ua.b.noteOpened();
                const DD = (0, bc.A)(aD);
                null === DD && console.warn(`${PI} this ${cD} build has no image registry: sky and model images won't show`), (0, vv.g)(DD)
              } else {
                (0, Bv.c)() && await (0, IE.n)();
                const aD = (0, Bv.F)();
                if (null !== aD) {
                  const ED = (0, Mc.k)(vD),
                    cD = `${aD.why}${void 0===ED?"":` (${ED.message})`}`;
                  return DD.crash(Mm.RENDER_RELOAD_SITE, aD.webgpu ? new Error(cD) : new Mm.GraphicsLostError(cD)), !1
                }
                nD = await TD.bindSession(SD, ED, (async DD => (0, bc.M)(vD, GI, kD, DD, VF, await mD)))
              }
            } catch (dE) {
              return (0, wc.d)(dE) && !(0, Bv.c)() && (0, Mm.noteGlOpenFailure)("webgl1" === cD ? "webgl" : "webgl2", (0, Ya.f)().sampleCount > 1),
                function(DD) {
                  if (!iS || !(0, wc.f)(DD) || (0, Bv.c)()) return !1;
                  if (!(0, UE.k)()) return UE.t && (DD.message += SF), !1;
                  (0, UE.y)(), (0, wc.d)(DD) && (0, Wc.h)();
                  return (0, Mm.reportGlOpenReload)(DD.message), CF(), FF(`the renderer couldn't open (${DD.message})`), !0
                }(dE) ? !1 : (DD.crash(GI, dE), !1)
            }
            SD = function(DD, ED, aD) {
                return DD && !("webgl" === ED && "macos" === aD)
              }((0, Qm.isBlink)(), cD, (0, Qm.pageOperatingSystem)()) && !1 !== (await mD).underwaterTwins, zc = SD, Uc(),
              function(DD, ED) {
                const aD = DD,
                  {
                    requestCapture: cD,
                    takeCapture: mD
                  } = aD;
                if ("function" !== typeof cD || "function" !== typeof mD) return;
                const kD = {
                  request() {
                    cD.call(aD, ED)
                  },
                  take() {
                    var DD;
                    return null !== (DD = mD.call(aD)) && void 0 !== DD ? DD : null
                  }
                };
                window[mn] = kD
              }(ED, nD), mS = nD, (0, Dn.e)(nD), ly = !0;
            var SD;
            const CD = performance.now();
            return Yy.boundAtMs = null !== (TD = (0, Bv.H)()) && void 0 !== TD ? TD : CD, Ou = CD, Yy.indirectHangs = (0, Bv.w)(), Yy.restoresSkipped = (0, Bv.M)(), console.info(`${PI} ${cD} renderer bound at ${Math.round(CD)} ms`), !DD.isStopped
          }(gD, YD, hD, CD, VD, wD)) return null;
        Xu = "webgl" === CD ? (0, Xc.d)(hD) : null;
        const GE = Xu;
        null !== GE && (0, nn.j)((() => GE.DW()));
        null !== Xu && null !== bD && Xu.ensure(bD).catch((DD => {
          console.warn(`${PI} WebGL2's ${bD} look did not load: a join asks again`, DD)
        }));
        null !== CD && null !== ND && (vS = new gk(ND, WD, {
          runMid: DD => US || ay ? kc.cc.Refused : gD.renderMid(DD),
          midRefusal: DD => US || ay ? Yu : gD.midRefusal(DD),
          inGame: () => zS && Tj() && rF()
        }));
        if (null !== CD) {
          var tE, KE, HE;
          (0, fE.q)(CD);
          const DD = function(DD, ED, aD) {
            return {
              canvas: ED,
              maxTextureSize: Kv,
              Vy: aD,
              resize: (DD, ED, aD) => {
                (0, Ek.u)(kc.Lb.Resize, 0, DD / aD, ED / aD, (0, Ek.j)(aD))
              },
              restoreSize: () => {
                const ED = (0, Ya.o)(DD);
                null !== ED && (0, Ek.u)(kc.Lb.Resize, 0, ED.cssWidth, ED.cssHeight, (0, Ek.j)(ED.renderScale))
              },
              onFrameDrawn: DD => (Hv.add(DD), () => {
                Hv.delete(DD)
              })
            }
          }(WD, wD, (() => !gD.isStopped && Tj()));
          hy = DD, aD.e(288).then((() => aD(39889))).then((ED => {
            let {
              devTools: aD
            } = ED;
            gD.isStopped || aD.setHost(rv(DD))
          }), (DD => {
            console.warn(`${PI} the developer tools didn't load: no captures this session`, DD)
          }));
          const ED = "webgpu" === CD && null !== (tE = null === SD || void 0 === SD || null === (KE = SD.adapter) || void 0 === KE ? void 0 : KE.vendor) && void 0 !== tE ? tE : null;
          kS = {
            backend: CD,
            canvas: wD,
            element: WD,
            fallbackReason: null !== (HE = null === SD || void 0 === SD ? void 0 : SD.reason) && void 0 !== HE ? HE : null,
            adapterVendor: ED
          }, KF();
          try {
            (0, yT.K)(CD, wD, ED)
          } catch (dE) {
            (0, yT.N)("start", dE), console.error(`${PI} the quality steps didn't start`, dE)
          }
        }
        const {
          storagePullBreaks: QE,
          splitPassBreaks: qE
        } = await VD;
        qE && console.warn(`${PI} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const BE = function(DD, ED, aD, cD) {
          var mD;
          const kD = null !== (mD = null === DD || void 0 === DD ? void 0 : DD.reason) && void 0 !== mD ? mD : "none";
          return "compatibility_mode" === kD ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : sn.has(kD) ? {
            messageKey: ED ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === kD && "override" === (null === DD || void 0 === DD ? void 0 : DD.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : "old_intel_driver" === kD || "old_intel_selftest" === kD ? {
            get messageKey() {
              return function(DD) {
                let {
                  drawCheckToCome: ED,
                  webGpuDefaultOff: aD,
                  webGpuSettingOn: cD
                } = DD;
                return ED && !aD ? "shaderPack:failedWebGpuUnchecked" : aD && !cD ? "shaderPack:failedWebGpuMayMisdrawTurnOn" : "shaderPack:failedWebGpuMayMisdraw"
              }(cD())
            },
            noAdapter: !1
          } : {
            messageKey: In.has(kD) && !aD ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(SD, (0, Sa.l)(), (0, Fa.e)(), (() => ({
          drawCheckToCome: "check" === (0, ya.e)(),
          webGpuDefaultOff: uE.d.isWebGpuDefaultOff(),
          webGpuSettingOn: uE.d.get("clientEscMenuOptions").useWebGpu
        })));
        if ((0, Gk.n)("webgpuloss")) {
          var JE, RE;
          const DD = {
            backend: CD,
            reason: null !== (JE = null === SD || void 0 === SD ? void 0 : SD.reason) && void 0 !== JE ? JE : null,
            source: null !== (RE = null === SD || void 0 === SD ? void 0 : SD.source) && void 0 !== RE ? RE : null,
            storagePullBreaks: QE,
            noWebGpu: BE.messageKey
          };
          (0, Wn.c)((ED => {
            ED.noteWasmPick(DD)
          }))
        }
        const LE = "webgpu" === CD || "webgl" === CD && (vn.f || (0, Tn.p)());
        if (Ru = (0, sE.h)(LE ? gD : null, LE && null !== (TD = null === (vD = gI) || void 0 === vD ? void 0 : vD.pagePreviews().yC) && void 0 !== TD ? TD : null, BE, wF, SD, LE ? Xu : null), US) return null;
        if (kE.reserveAtJoin((0, av.g)(null !== DE && void 0 !== DE ? DE : Vm.h)), gD.isStopped) return null;
        const iE = function() {
            const DD = (0, an.k)();
            return null === DD ? null : new cn(DD)
          }(),
          YE = DD => {
            var ED, aD;
            if (OI === gD) {
              if (gu = pu, pu = performance.now(), du = !1, null !== iE && void 0 !== iE && iE.skips(DD, rF())) return cy++, void requestAnimationFrame(YE);
              if (null === (ED = vS) || void 0 === ED || ED.animationFrame(DD), null !== TS) try {
                TS.animationFrame(DD)
              } catch (dE) {
                qF(dE)
              }
              if (function(DD, ED) {
                  if (!ED || US || ay || !vj() || !Tj()) return !1;
                  const aD = performance.now(),
                    cD = DD.framePaces(aD);
                  if (null !== TS) try {
                    TS.peeked(aD, performance.now())
                  } catch (dE) {
                    qF(dE)
                  }
                  return cD
                }(gD, zS)) {
                var cD;
                if (cy++, NS.animationFrame(pu, "paced", zS), gD.writePendingInput(), (0, ha.e)(DD, iF), HF(!1, DD), null !== TS) try {
                  TS.framePaced()
                } catch (dE) {
                  qF(dE)
                }
                return null === (cD = vS) || void 0 === cD || cD.afterAnimationFrame(DD, "paced", pu), void requestAnimationFrame(YE)
              }
              xF(gD, zS, "budget", !0, "animationFrame") && (NS.animationFrame(pu, gD.lastFrameKind, zS), (0, Va.g)(gD.lastFrameKind) && Tj() && (0, ha.e)(DD, iF), HF(zS && JS, DD), oS.frame(gD.lastFrameKind, zS && Tj(), DD), LS.frame(gD.lastFrameKind, zS && Tj()), (0, Va.c)(gD.lastFrameKind) && (Sa.J.drew(), Ha.c.drew()), Wj(gD), kE.afterFrame(), null === (aD = vS) || void 0 === aD || aD.afterAnimationFrame(DD, gD.lastFrameKind, pu), ZE.next())
            }
          },
          ZE = new XT({
            state: () => zS ? null : function(DD) {
              var ED;
              return {
                inGame: null !== Cy || null !== jy || null !== Jy || null !== yu || null !== Py,
                leaving: MC || Ty,
                warming: DD.joinWarming,
                replay: (0, pD.p)(),
                previewsDraw: !0 === (null === (ED = gI) || void 0 === ED ? void 0 : ED.pagePreviews().Vy),
                renderPending: ly ? DD.headerWord(Tc.lb.RenderPending) : 0
              }
            }(gD),
            requestFrame: () => {
              requestAnimationFrame(YE)
            },
            beat: () => ij(gD),
            watchWrites: DD => {
              gD.rings.watchWrites(DD)
            },
            queuesLinks: () => ly && !gD.webGpu,
            hidden: () => document.hidden
          });
        Pu = ZE, requestAnimationFrame(YE), gD.warmBeforeJoin((0, BT.d)(null), RT.b.Home), 0 === DC && function(DD) {
          if (DD.has("inputLog") && (0, wT.h)((DD => {
              let {
                action: ED,
                down: aD,
                press: cD
              } = DD;
              console.info(`${AT} input ${ED} ${aD?"down":"up"} press ${cD} at ${performance.now().toFixed(1)}`)
            })), DD.has("inputDump")) {
            const DD = [];
            PT = DD, Object.assign(window, {
              bloxdInputDump: () => DD.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Au = function(DD) {
          let ED = null;
          const aD = () => {
              null !== ED && (clearInterval(ED), ED = null)
            },
            cD = () => {
              var cD;
              document.hidden ? ED ??= setInterval((() => {
                ij(DD) || aD()
              }), xI) : (aD(), null === (cD = Pu) || void 0 === cD || cD.wake())
            };
          return document.addEventListener("visibilitychange", cD), cD(), () => {
            aD(), document.removeEventListener("visibilitychange", cD)
          }
        }(gD), gD
      })(DD).then((DD => {
        var aD;
        (ED(cu), su(null !== DD), null !== DD ? (PD = performance.now(), XD("ok"), GS.reach("core_ready", performance.now())) : (RD(), GS.done()), Tu(DD), null === DD) ? null === (aD = gI) || void 0 === aD || aD.pagePreviews().endSession(null === (0, oE.o)()): zu("booted")
      }), (DD => {
        ED(cu), su(!1), RD(), GS.done(), Tu(null), jj({
          site: tI,
          error: DD,
          header: null
        }, cu)
      }))
    }

    function sC() {
      const DD = mu;
      null !== DD && aC().then((ED => {
        let {
          pageBuiltInAnimationPack: aD
        } = ED;
        aD().provide(DD)
      }), (DD => {
        console.warn(`${PI} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, DD)
      }))
    }
    const IC = new class {
      constructor(DD) {
        this.deps = DD, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(DD, ED) {
        return this.load(DD, ED, 0)
      }
      async load(DD, ED, aD) {
        var cD;
        const mD = ++this.latest,
          kD = this.deps.compiler;
        if (void 0 === ED || null === ED || "object" !== typeof ED || 0 === Object.keys(ED).length || null === kD) return this.drop(DD), !1;
        if ((null === (cD = this.held) || void 0 === cD ? void 0 : cD.module) === DD && (0, Cc.cd)(this.held.files, ED)) return !1;
        try {
          const [aD, cD] = await Promise.all([kD(), this.deps.builtIns()]);
          if (mD !== this.latest) return !1;
          const TD = await aD(ED, ec, {
            builtIns: cD
          });
          if (mD !== this.latest) return !1;
          const vD = this.call(DD, TD);
          if (void 0 === vD) throw new Vc("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: DD,
              files: ED
            },
            function(DD) {
              for (let ED = 0; ED + 2 < DD.length; ED += 3) {
                ("error" === DD[ED] ? console.error : console.warn)(`Animation for the texture pack: ${DD[ED+1]}: ${DD[ED+2]}`)
              }
            }(vD), !0
        } catch (vD) {
          var TD;
          if (mD !== this.latest) return !1;
          this.drop(DD), 0 === aD && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", vD);
          const cD = (null !== (TD = this.deps.retryAfterMs) && void 0 !== TD ? TD : jc)[aD];
          return void 0 === cD || vD instanceof Vc || (0, Fc.h)(DD) || setTimeout((() => {
            mD === this.latest && this.load(DD, ED, aD + 1)
          }), cD), !1
        }
      }
      call(DD, ED) {
        try {
          return DD.YL(ED)
        } catch (aD) {
          throw (0, Fc.l)(DD, aD), aD
        }
      }
      clear(DD) {
        this.latest++, this.drop(DD)
      }
      drop(DD) {
        const ED = this.held;
        if (this.held = null, (null === ED || void 0 === ED ? void 0 : ED.module) === DD && !(0, Fc.h)(DD)) try {
          this.call(DD, null)
        } catch {}
      }
    }({
      compiler: Ic.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: DD
        } = await aC();
        return DD().whenSet()
      },
      warn: wF
    });
    async function uC(DD, ED) {
      let cD = !1;
      await yC({
        matchmake: async () => {
          const {
            guestJoinTarget: mD,
            guestJoinWithPack: kD
          } = await aD.e(161).then((() => aD(56301)));
          return cD ? mD(DD, ED, PF()) : (cD = !0, kD(DD, ED, (ED => NF(DD, ED)), PF))
        },
        onFailure: DD => {
          (0, Mm.showJoinFailure)(DD, cu)
        },
        rejoin: RC,
        invalidateTrafficCode: XC
      })
    }
    async function yC(DD) {
      var ED;
      let {
        matchmake: aD,
        onFailure: mD,
        rejoin: kD,
        invalidateTrafficCode: TD,
        pageReady: vD,
        signal: nD
      } = DD;
      const sD = () => !0 === (null === nD || void 0 === nD ? void 0 : nD.aborted);
      let ID;
      null === (ED = dS) || void 0 === ED || ED.cancel();
      const uD = Fv.b.rejoinHold();
      Vy = null, ZF(), (0, rm.g)();
      const yD = (0, Km.fb)("wasm", Hj);
      let SD = !1,
        CD = performance.now();
      try {
        if (!await Iu) return {
          kind: "stopped"
        };
        if (sD()) return {
          kind: "ka"
        };
        cC().catch((() => {}));
        let DD = await aD();
        var jD, VD;
        if (CD = performance.now(), !sD()) Kj(null !== (jD = null === (VD = DD.target.session) || void 0 === VD ? void 0 : VD.gameNameWithVariation) && void 0 !== jD ? jD : null);
        const ED = () => performance.now() - DD.matchedAt <= DD.freshMs,
          cD = FC(DD.target).catch((() => {}));
        if (ED() && !sD() && (ID = new YT(DD.target, {
            signal: nD
          })), sD()) {
          if (OS) return {
            kind: "ka"
          }
        } else Fj();
        const mD = performance.now();
        let TD = () => {};
        sD() || (TD = function(DD, ED) {
          LD(), DD || KD || null !== tD && "ok" !== tD || (KD = !0, (0, FD.hb)("wasm_boot_wait", performance.now(), `${GD}:${ED()}:${(0,bD.f)()}`)), rD++;
          let aD = !1;
          return () => {
            aD || (aD = !0, rD--)
          }
        }(ku, LE.k), null === nD || void 0 === nD || nD.addEventListener("abort", TD, {
          once: !0
        }));
        const uD = await nu;
        if (TD(), null === nD || void 0 === nD || nD.removeEventListener("abort", TD), null === uD) return {
          kind: "stopped"
        };
        var eD;
        if (function(DD) {
            var ED, aD;
            if (WD.b.markGameEngineConstructed(), ND) return;
            ND = !0;
            const cD = Math.max(DD, null !== (ED = MD) && void 0 !== ED ? ED : DD);
            (0, wD.e)("ready", Math.max(0, (null !== (aD = AD) && void 0 !== aD ? aD : cD) - cD) / 1e3)
          }(mD), sD() || (null !== AD && null !== PD ? (0, FD.hb)("wasm_core_ready", PD) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), DD.target.session && Vu(DD.target.session.gameNameWithVariation)), await cD, !ED() && !sD()) null === (eD = ID) || void 0 === eD || eD.rematched(), DD = await aD(), CD = performance.now();
        if (sD()) return {
          kind: "ka"
        };
        const yD = await async function(DD) {
          var ED, aD, cD;
          let {
            signal: mD,
            rejoin: kD = null,
            early: TD,
            pageReady: vD
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== mD && void 0 !== mD && mD.aborted) throw new DOMException("the join was left", "AbortError");
          const nD = (sD = qy, ID = performance.now(), null !== sD && ID - sD < QT);
          var sD, ID;
          qy = null;
          const uD = new AbortController,
            yD = null !== (ED = null === (aD = DD.session) || void 0 === aD ? void 0 : aD.gameNameWithVariation) && void 0 !== ED ? ED : null;
          Kj(yD), bC({
            controller: uD,
            game: yD
          }), By = null, null === (cD = oy) || void 0 === cD || cD.abort(), oy = null, xy = !1, iy = null, zy.clear();
          const SD = () => {
            (0, ma.n)(uD, (0, ma.g)(mD))
          };
          null === mD || void 0 === mD || mD.addEventListener("abort", SD, {
            once: !0
          }), Fj();
          try {
            var CD, jD, VD, eD, bD, WD, wD, MD;
            const ED = await nu;
            if (null === ED || ED.isStopped || US) throw new Error("no core is running to join a game with");
            const aD = (0, BT.d)(null !== (CD = null === (jD = DD.session) || void 0 === jD ? void 0 : jD.gameNameWithVariation) && void 0 !== CD ? CD : null);
            let cD = SC(null !== (VD = null === TD || void 0 === TD ? void 0 : TD.answered()) && void 0 !== VD ? VD : null);
            if (ED.warmBeforeJoin(aD, RT.b.Play, cD), DD.session && null !== Ru) {
              const ED = await VC(Ru.join(DD.session.gameNameWithVariation), uD.signal);
              if ((0, Gk.n)("webgpuloss")) {
                const aD = DD.session.gameNameWithVariation,
                  cD = Ru.couldntRunInJoinedGame();
                (0, Wn.c)((DD => DD.noteWasmJoin(aD, ED, cD)))
              }
              if (null !== ED) throw new sE.d(ED)
            } else null !== Ru && await VC(Ru.joinWithoutGame(), uD.signal);
            ED.setAmbient((PD = ou(), zm({
              flagOn: (0, om.h)(),
              forced: (0, om.i)(),
              gpuOff: (0, Lm.b)(),
              mobile: "undefined" !== typeof window && (0, Qm.isMobile)(),
              preset: PD,
              debug: (0, om.e)(),
              tier: (0, om.k)(),
              armB: (0, om.b)()
            }))), hc(ou());
            const [, , , {
              joinRoom: mD
            }] = await VC((0, dE.c)(Promise.all([(0, OD.g)(ED), FC(DD), null === vD || void 0 === vD ? void 0 : vD(), cC(), Lu()]), uD.signal), uD.signal);
            (0, FD.hb)("wasm_join_ready", performance.now());
            const sD = DD.session,
              ID = sD ? {
                ...xC,
                attachSocket: ED => {
                  const aD = UC(ED, DD.endpoint);
                  var cD;
                  null !== aD && (Wy = {
                    conn: aD,
                    info: sD
                  }, null === (cD = wy) || void 0 === cD || cD(sD.playerDbId));
                  return aD
                }
              } : xC,
              yD = (0, dE.e)(uD.signal),
              SD = {
                ...ID,
                attachSocket: DD => (yD(), ID.attachSocket(DD)),
                seatTaken: DD => {
                  const mD = SC(DD);
                  jy === uD && mD !== cD && (cD = mD, ED.warmBeforeJoin(aD, RT.b.Play, mD))
                }
              },
              AD = await mD(SD, DD, {
                signal: uD.signal,
                early: TD
              }).finally(yD).catch((DD => {
                throw function(DD) {
                  if (!(DD instanceof DE.d)) return DD;
                  if ("roomError" === DD.stage && null !== iy) return CC(new DE.d(DD.message, DD.stage, DD.code, iy), DD);
                  const ED = "closed" === DD.stage && null !== Jy ? zy.get(Jy.conn) : void 0;
                  return void 0 === ED ? DD : CC(new DE.d(DD.message, DD.stage, ED.code, null, DD.socketOpened), DD)
                }(DD)
              }));
            if (jy !== uD) throw AD.leave(), new DOMException("the join was left", "AbortError");
            GC(AD), (0, bv.b)().join(), null === (eD = eu) || void 0 === eD || eD.newGame();
            const ND = function(DD, ED) {
              var aD, cD;
              const {
                session: mD
              } = DD, kD = void 0 === mD ? DD.joinOptions.lobbyName : mD.lobbyName;
              return {
                endpoint: DD.endpoint,
                game: null !== (aD = null === mD || void 0 === mD ? void 0 : mD.gameNameWithVariation) && void 0 !== aD ? aD : DD.roomName,
                lobby: String(null !== kD && void 0 !== kD ? kD : null),
                sessionId: ED,
                postCookies: null !== (cD = DD.postCookies) && void 0 !== cD ? cD : null
              }
            }(DD, AD.seat.sessionId);
            Fy.set(AD, ND), fT(ND);
            const GD = performance.now(),
              tD = {
                conn: AD.conn,
                rejoin: kD,
                game: null !== (bD = null === (WD = DD.session) || void 0 === WD ? void 0 : WD.gameNameWithVariation) && void 0 !== bD ? bD : "",
                joinedAt: GD,
                rejoinedAt: nD ? GD : null,
                overflow: null
              };
            Ay = tD,
              function(DD, ED) {
                aF();
                const aD = {
                  route: new En(ED, cC),
                  roomId: DD.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Cm({
                    reconnect: (DD, ED, cD, mD) => async function(DD, ED, aD, cD, mD) {
                      const {
                        roomId: kD,
                        roomToken: TD
                      } = mF(DD, ED), vD = OI;
                      if (null === vD || vD.isStopped || US) throw new Error("no core is running to resume the game on");
                      const [{
                        resumeRoom: nD
                      }, sD] = await VC(Promise.all([cC(), DD.route.next(aD)]), aD), {
                        endpoint: ID,
                        asked: uD,
                        sharesConnection: yD,
                        maybeSlow: SD
                      } = sD;
                      uD && mD();
                      const CD = {
                        ...xC,
                        attachSocket: ED => Py !== DD || 0 === DD.heldConn ? (ED.close(), null) : UC(ED, ID, !0)
                      };
                      try {
                        const ED = await nD(CD, ID, kD, TD, {
                          signal: aD,
                          onAttached: () => {
                            cD(SD)
                          },
                          sharesQuestionConnection: yD
                        });
                        return DD.route.onSeatTaken(ID), ED
                      } catch (FD) {
                        throw DD.route.onAttemptFailed(ID, FD), FD
                      }
                    }(aD, DD, ED, cD, mD),
                    releaseSeat: DD => {
                      !async function(DD, ED) {
                        const {
                          roomId: aD,
                          roomToken: cD
                        } = mF(DD, ED);
                        try {
                          const {
                            leaveHeldSeat: ED
                          } = await cC();
                          await ED(DD.route.endpoint, aD, cD)
                        } catch (mD) {
                          console.warn(`${PI} the held seat of a game left while it reconnected couldn't be released`, mD)
                        }
                      }(aD, DD)
                    },
                    isLive: () => Py === aD && null !== Ay && !US,
                    WH: DD => {
                      ry = DD, EF()
                    },
                    onReconnected: DD => {
                      ! function(DD, ED) {
                        const aD = Cy;
                        if (null !== aD && aD !== DD) {
                          const cD = Fy.get(aD);
                          void 0 !== cD && Fy.set(DD, {
                              ...cD,
                              endpoint: ED
                            }), rS === aD && (rS = DD),
                            function(DD, ED) {
                              xa === DD && (xa = ED)
                            }(aD, DD), eS.resumed(aD, DD), aD.detach()
                        }
                        GC(DD)
                      }(DD, aD.route.endpoint)
                    },
                    onLanded: () => {
                      aD.route.onDropEnded("back")
                    },
                    onGaveUp: (DD, ED) => {
                      ! function(DD, ED, aD) {
                        var cD, mD;
                        console.warn(`${PI} gave up reconnecting (${aD.reason}, ${aD.attempts} attempts)`, aD.lastError), (0, Mm.reportReconnectGaveUp)(aD, cu);
                        const kD = null !== (cD = null === (mD = Ay) || void 0 === mD ? void 0 : mD.rejoin) && void 0 !== cD ? cD : null;
                        cF(DD, "gaveUp"), KC();
                        const TD = {
                          code: DD.dropCode,
                          name: null,
                          reason: RI,
                          canReconnect: !ED,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        LC(TD, ED ? null : kD, !1, {
                          reasonKey: XI,
                          canPlayAgain: ED
                        })
                      }(aD, DD, ED)
                    }
                  })
                };
                Py = aD, null !== Ny && Ny.conn === DD.conn && aD.resume.onInitialInfo(Ny)
              }(AD, DD.endpoint), performance.mark(Ov.g), null === (wD = sS) || void 0 === wD || wD.joined(), null === (MD = IS) || void 0 === MD || MD.joined(), (0, FD.hb)("wasm_joined", GD), GS.reach("joined", GD), ED.warmBeforeJoin(new Uint32Array, RT.b.Joined), setTimeout((() => {
                Cy === AD && (0, FD.x)()
              }), 0), sC(), console.info(`${PI} joined ${DD.roomName} as ${AD.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const KD = By;
            By = null, null !== KD && rC(tD, KD.mask, KD.frames);
            const HD = zy.get(AD.conn);
            return zy.clear(), void 0 !== HD && (GC(null), oC(AD.conn, HD.code, HD.reason)), AD
          } finally {
            var AD;
            null === mD || void 0 === mD || mD.removeEventListener("abort", SD), jy === uD && NC(Cy, null), (null === (AD = Jy) || void 0 === AD ? void 0 : AD.join) === uD && (Jy = null)
          }
          var PD
        }(DD.target, {
          signal: nD,
          rejoin: kD(DD.target),
          early: ID,
          pageReady: vD
        });
        return SD = !0, {
          kind: "joined",
          game: yD
        }
      } catch (QD) {
        if (QD instanceof DOMException && "AbortError" === QD.name || sD()) return {
          kind: "ka"
        };
        if (US) return {
          kind: "stopped"
        };
        if (xy && (xy = !1, await TD().catch((DD => {
            console.warn(`${PI} the cached traffic code could not be dropped`, DD)
          }))), !OS && null === await nu) return {
          kind: "stopped"
        };
        if (QD instanceof sE.d) return mD(QD, performance.now() - CD), {
          kind: "failed",
          error: QD,
          reloading: !1
        };
        const DD = QD instanceof DE.d && QD.code === cD.b.outdatedVersion.code,
          ED = () => null === Cy,
          aD = await fj({
            site: Mm.JOIN_SITE,
            error: QD,
            outdated: DD
          }, (() => {
            mD(QD, performance.now() - CD)
          }), {
            stillWanted: ED
          });
        return {
          kind: "failed",
          error: QD,
          reloading: aD
        }
      } finally {
        var HD;
        SD || yD.end(), Fv.b.releaseHold(uD);
        const DD = null === (HD = ID) || void 0 === HD ? void 0 : HD.release();
        DD && (0, Mm.reportUnusedSeat)(DD, cu)
      }
    }

    function SC(DD) {
      return DD ? function(DD, ED) {
        const aD = DD.room.metadata;
        if ("object" !== typeof aD || null === aD || !("lightingOverride" in aD)) return;
        const cD = aD.lightingOverride;
        return "boolean" === typeof cD ? cD : null === cD ? ED : void 0
      }(DD, uE.d.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function CC(DD, ED) {
      return DD.stack = ED.stack, DD
    }

    function FC(DD) {
      return DD.session ? ju.forJoin(DD.session.gameNameWithVariation) : Promise.resolve()
    }

    function jC(DD, ED) {
      ju.ahead(DD, ED)
    }

    function VC(DD, ED) {
      return (0, ma.C)(ED), new Promise(((aD, cD) => {
        const mD = () => {
          cD((0, ma.g)(ED))
        };
        ED.addEventListener("abort", mD, {
          once: !0
        }), DD.then((DD => {
          ED.removeEventListener("abort", mD), aD(DD)
        }), (DD => {
          ED.removeEventListener("abort", mD), cD(DD)
        }))
      }))
    }

    function eC() {
      bC(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function bC(DD) {
      var ED, aD, cD;
      let mD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var kD;
      (null !== Cy && PC(), lF(null === DD ? "left" : "replaced"), null === DD && GS.done(), null === (ED = IS) || void 0 === ED || ED.left(), function() {
        const DD = Py;
        null !== DD && cF(DD, "left")
      }(), null === yu || yu.left) || (yu.left = !0, null === (kD = (0, OD.e)()) || void 0 === kD || kD.socketLeft(), (0, SD.s)({
        websocketUrl: null
      }));
      jy && (0, ma.n)(jy, new DOMException("the join was left", "AbortError")), KC(null !== DD), null === (aD = Ru) || void 0 === aD || aD.leave();
      const TD = Cy;
      null !== DD && Fv.b.setGame(DD.game), NC(null, null !== (cD = null === DD || void 0 === DD ? void 0 : DD.controller) && void 0 !== cD ? cD : null), (0, bv.b)().leave(mD), null === TD || void 0 === TD || TD.leave(), null === DD && (MC = !0, AC()), tC(0), (0, ZE.f)()
    }

    function WC() {
      return null !== OI && 0 !== (OI.headerWord(Tc.lb.LoadSteps) & Tc.Ab.PlayerBound) && vj() && !oS.isShown()
    }

    function wC() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const ED = performance.now();
      return (0, cm.n)(DD, ED - Ry, ED - Xy)
    }
    let MC = !1;

    function AC() {
      const DD = OI;
      !MC || ay || zS || (MC = !1, US || null === DD || DD.isStopped || DD.releaseLeftGame())
    }

    function PC() {
      if (null !== TS) try {
        TS.joinedGameChanging()
      } catch (DD) {
        qF(DD)
      }
    }

    function NC(DD, ED) {
      var aD, cD, mD;
      if (null !== ED && ED !== jy && (RS = document.hidden), null === DD) XS.end(), Uy.left();
      else if (null === Cy) {
        var kD;
        XS.join(WC), Uy.joined(performance.now(), !0 === (null === (kD = Ru) || void 0 === kD ? void 0 : kD.runsInJoinedGame()))
      }
      DD !== Cy && (PC(), null !== Cy && rS !== DD && (! function() {
        try {
          (0, yT.o)()
        } catch (DD) {
          (0, yT.N)("frame", DD), console.error(`${PI} the quality steps stopped`, DD)
        }
      }(), null === (cD = PS) || void 0 === cD || cD.left(), PS = null));
      (Cy = DD, jy = ED, null === (aD = tu) || void 0 === aD || aD.setPlaying(null !== Cy || null !== jy), null !== Cy || null !== jy) && (null === (mD = Pu) || void 0 === mD || mD.wake());
      qS.joined(DD), null === Cy && null === jy || (MC = !1), null === Cy && null === jy && Fv.b.setGame(void 0)
    }

    function GC(DD) {
      NC(DD, jy)
    }

    function tC(DD) {
      const ED = OI;
      return null !== fI && !US && null !== ED && !ED.isStopped && (!!fI(DE.h, 0, (0, DE.y)(DD)) && (Ty = !0, 0 === DD || ay || xF(ED, !1, "all"), !0))
    }

    function KC() {
      var DD, ED;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Km.k)();
      const aD = null !== (DD = null === (ED = Ay) || void 0 === ED ? void 0 : ED.overflow) && void 0 !== DD ? DD : null;
      Ay = null, null !== aD && (0, Mm.reportEventOverflow)(aD, cu)
    }

    function HC() {
      null !== Cy || null !== jy ? eC(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : pC()
    }

    function QC(DD, ED) {
      console.warn(`${PI} the event buffer refused records in ${ED} frames (categories ${DD})`), US || (null !== Ay ? rC(Ay, DD, ED) : null !== jy && function(DD, ED, aD) {
        var cD;
        const mD = function(DD, ED) {
          return null === DD ? "drop" : DD.activated ? "keep" : 0 !== (ED & Tc.U.NetSession) ? "fail" : "drop"
        }((null === (cD = Jy) || void 0 === cD ? void 0 : cD.join) === DD ? Jy : null, ED);
        "keep" === mD ? By = {
          mask: ED,
          frames: aD
        } : "fail" === mD && (0, ma.n)(DD, new Error("the join's net session was lost to an event overflow"))
      }(jy, DD, ED))
    }

    function rC(DD, ED, aD) {
      const cD = DD.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      cD.frames += aD, cD.acks++, cD.mask |= ED;
      const mD = function(DD, ED, aD) {
        if (0 === (DD & Tc.U.NetSession)) return "none";
        const cD = null !== ED.rejoinedAt && aD - ED.rejoinedAt < rT;
        return null === ED.rejoin || cD ? "fail" : "rejoin"
      }(ED, DD, performance.now());
      "none" !== mD && queueMicrotask((() => {
        if (Ay !== DD) return;
        const ED = "rejoin" === mD && wC();
        cD.outcome = ED ? "rejoined" : "failed", LC(function(DD, ED) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: DD,
            automaticallyReconnect: ED,
            requiresRefresh: !1
          }
        }(null !== DD.rejoin, ED), DD.rejoin, ED), eC(), ED && (qy = performance.now())
      }))
    }

    function qC() {
      iS && function(DD, ED) {
        let {
          mesh: aD,
          worldgen: cD,
          modelPool: mD
        } = DD;
        "landingPage" === ED ? (null === aD || void 0 === aD || aD.stopWorkers(), null === cD || void 0 === cD || cD.stopWorker(), null === mD || void 0 === mD || mD.stopWorkers()) : ((0, uE.i)(ED) || "inGame" === ED) && (null === aD || void 0 === aD || aD.restartWorkers(), null === mD || void 0 === mD || mD.startWorkers())
      }({
        mesh: eu,
        worldgen: Cu,
        modelPool: Ku
      }, uE.d.get("gameState"))
    }

    function BC(DD) {
      var ED;
      (zS = DD, DD) && (null === (ED = Pu) || void 0 === ED || ED.wake());
      fS && JC(fS, DD), AC()
    }

    function JC(DD, ED) {
      DD.style.visibility = ED ? "visible" : "hidden"
    }

    function RC(DD) {
      var ED;
      const aD = DD.roomName,
        cD = null !== (ED = DD.joinOptions.lobbyName) && void 0 !== ED ? ED : null;
      return () => {
        uC(aD, cD)
      }
    }

    function XC() {
      return aD.e(161).then((() => aD(56301))).then((DD => {
        let {
          invalidateGuestTrafficCode: ED
        } = DD;
        return ED()
      })).catch((DD => {
        console.warn(`${PI} the cached traffic code could not be dropped`, DD)
      }))
    }

    function oC(DD, ED, aD) {
      var mD, kD, TD;
      let vD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (US) return;
      if ((null === (mD = Ay) || void 0 === mD ? void 0 : mD.conn) !== DD) return void(null !== jy && zy.set(DD, {
        code: ED,
        reason: aD
      }));
      lF("lost");
      const nD = (null === (kD = rS) || void 0 === kD ? void 0 : kD.conn) !== DD,
        {
          rejoin: sD,
          game: ID,
          joinedAt: uD
        } = Ay;
      KC(), aF();
      const yD = (0, ZD.g)(ED, (0, oT.h)(DD));
      if (console.info(`${PI} the game's connection closed with code ${ED} (${null!==(TD=yD.name)&&void 0!==TD?TD:"unrecognised"})`), ED === cD.b.gameOrPluginKick.code || vD || (0, Mm.reportDisconnect)(yD, cu, {
          closeReason: aD,
          sinceJoinedMs: performance.now() - uD,
          game: ID
        }), yD.requiresRefresh) {
        const DD = "outdatedVersion" === yD.name,
          aD = new Error(`the game's connection closed with code ${ED}`),
          cD = () => null === Ay && null === jy;
        return void fj({
          site: Mm.JOIN_SITE,
          error: aD,
          outdated: DD
        }, (() => {
          cD() && LC(yD, null, !1)
        }), {
          stillWanted: cD
        })
      }
      const SD = yD.canReconnect ? sD : null,
        CD = null !== SD && (yD.automaticallyReconnect || nD && RS && "inactivity" === yD.name) && wC(ED);
      LC(yD, SD, CD)
    }

    function LC(DD, ED, aD) {
      var mD;
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (YS) return;
      Fv.b.unwantedLeave(aD && null !== ED && 0 === Ly.size), null === (mD = oy) || void 0 === mD || mD.abort();
      const TD = new AbortController;
      oy = TD;
      const vD = null === ED ? null : () => {
        TD.signal.aborted || (TD.abort(), ED())
      };
      if (aD && null !== vD) {
        const ED = DD.code === cD.b.roomOutOfMemory.code;
        Ry = performance.now(), ED && (Xy = Ry);
        const aD = new fa.c(cm.c, (() => {
          Ry = performance.now(), ED && (Xy = Ry), vD()
        }));
        TD.signal.addEventListener("abort", (() => {
          aD.stop()
        }))
      }
      const nD = {
        code: DD.code,
        name: DD.name,
        reason: DD.reason,
        reasonKey: kD.reasonKey,
        reconnect: vD,
        reconnecting: aD,
        requiresRefresh: DD.requiresRefresh,
        canPlayAgain: kD.canPlayAgain
      };
      if (Ly.size > 0)
        for (const cD of [...Ly]) try {
          cD(nD)
        } catch (sD) {
          console.error(`${PI} an unwanted-leave listener threw`, sD)
        } else rE((0, AE.i)(DD, null !== vD, aD), TD.signal).then((ED => {
          ED && (null !== vD ? vD() : DD.requiresRefresh && (0, IE.j)())
        }))
    }
    const xC = {
      attachSocket: DD => UC(DD),
      onConnection: DD => (fy.add(DD), () => {
        fy.delete(DD)
      }),
      sendRaw: (DD, ED) => {
        const aD = yu;
        return null !== aD && aD.conn === DD && Ij(aD, ED)
      },
      leaveRoom: tC,
      closeSocket: DD => {
        var ED;
        (null === (ED = yu) || void 0 === ED ? void 0 : ED.conn) === DD && pC()
      },
      flushNet: gC
    };

    function iC(DD) {
      var ED;
      let {
        aux: aD,
        payload: cD
      } = DD;
      null === (ED = OI) || void 0 === ED || ED.queueOptions(aD, cD)
    }

    function zC(DD, ED) {
      iC(function(DD, ED) {
        return gv = DD ? {
          preventMovement: ED
        } : null, DD ? Zv(ED) : {
          aux: kc.zc.AdEnd,
          payload: pv
        }
      }(DD, ED))
    }

    function fC(DD) {
      var ED;
      uy = DD, null === (ED = OI) || void 0 === ED || ED.setUiPrefs(DD)
    }

    function lC(DD, ED) {
      au.setMaster(DD, ED)
    }

    function hC(DD) {
      var ED;
      yy = DD, null === (ED = OI) || void 0 === ED || ED.setEnvPrefs(DD)
    }

    function YC(DD) {
      var ED;
      Sy = DD, null === (ED = OI) || void 0 === ED || ED.setLookPrefs(DD)
    }

    function UC(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(DD.url).origin,
        cD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (DD.readyState === WebSocket.CLOSING || DD.readyState === WebSocket.CLOSED) return console.warn(`${PI} a closing or closed socket can't be attached`), null;
      const mD = OI;
      if (!mD || mD.isStopped) return console.warn(`${PI} no core is running to attach a socket to`), DD.close(), null;
      if (null === (0, OD.e)()) return console.warn(`${PI} the game has not started to attach a socket to`), DD.close(), null;
      if (lu > kc.K) return console.warn(`${PI} this core has attached all the sockets it can; reload to play on`), DD.close(), null;
      if (Ty && !ay && (xF(mD, !1, "all"), mD.isStopped || US)) return DD.close(), null;
      pC();
      const kD = lu++;
      if (!nF(mD, "open", kD, cD ? kc.vc.Resume : 0)) return DD.close(), null;
      cD || (Iy = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        uu: mD.headerWord(Tc.lb.PingSent)
      }, gE.e.reset()), Jy = null === jy ? null : {
        join: jy,
        conn: kD,
        activated: !1
      }, DD.binaryType = "arraybuffer";
      const TD = new Fm((() => {
          ! function(DD, ED, aD) {
            const cD = yu !== ED || DD.isStopped ? null : dC(ED, BI);
            if (null === cD) return;
            cD.held.route.onSilent(aD), ED.detach(), yu = null, OC(DD, ED, BI, "", !0), ED.ws.close()
          }(mD, vD, TD)
        })),
        vD = {
          ws: DD,
          conn: kD,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: cD,
          token: null,
          detach: () => {
            TD.dispose(), DD.removeEventListener("message", nD), DD.removeEventListener("open", sD), DD.removeEventListener("close", ID)
          }
        },
        nD = DD => {
          if (DD.data instanceof ArrayBuffer) {
            var ED, aD;
            const nD = new Uint8Array(DD.data);
            var cD;
            if (TD.heard(), (null === (ED = Ay) || void 0 === ED ? void 0 : ED.conn) === kD) null === (cD = Py) || void 0 === cD || cD.route.onHeard(TD.heardForMs);
            Iy.lastMessageAt = performance.now(), Iy.bytes += nD.byteLength, vD.token = null !== (aD = (0, jm.f)(nD)) && void 0 !== aD ? aD : vD.token,
              function(DD, ED, aD) {
                Bj(DD, (() => {
                  DD.rings.net.writeFrame(ED, aD) || DD.crash(gc.n, `a socket frame of ${aD.byteLength} bytes did not fit the net-in ring`)
                }));
                const cD = DD.rings.net.cursor >= qI;
                !xj() && (cD || DD.netWrittenSinceFrame >= rI) && xF(DD, !1, document.hidden ? "all" : "budget", !0, "socket");
                zj(DD)
              }(mD, kD, nD)
          }
        },
        sD = () => {
          cD || (0, FD.hb)("wasm_socket_open", performance.now());
          for (const ED of vD.pending.splice(0)) DD.send(ED);
          vD.pendingBytes = 0
        },
        ID = DD => {
          if (yu === vD && mD.rings.net.cursor > 0 && xF(mD, !1, "all"), yu === vD) {
            if (vD.detach(), yu = null, OC(mD, vD, DD.code, DD.reason) || ZC(mD, vD)) return;
            nF(mD, "close", kD), DF(kD, vD.left), oC(kD, DD.code, DD.reason)
          }
        };
      return DD.addEventListener("message", nD), DD.addEventListener("open", sD), DD.addEventListener("close", ID), yu = vD, null === (ED = (0, OD.e)()) || void 0 === ED || ED.socketAttached(kD), (0, SD.s)({
        websocketUrl: aD
      }), kD
    }

    function pC() {
      const DD = yu;
      if (!DD) return;
      const ED = OI,
        aD = DD.resume;
      aD && (gC(), yu !== DD) || (yu = null, DD.detach(), DD.ws.close(), null !== ED && (ZC(ED, DD) || aD && OC(ED, DD, JI)) || (null !== ED && nF(ED, "close", DD.conn), DF(DD.conn, DD.left)))
    }

    function gC() {
      const DD = OI;
      null !== DD && !DD.isStopped && !US && !ay && DD.rings.net.cursor > 0 && xF(DD, !1, "all")
    }

    function ZC(DD, ED) {
      var aD;
      if (!ED.resume) return !1;
      const cD = Py;
      return null !== cD && null !== ED.token && "" !== ED.token && (cD.pendingHold = {
        conn: ED.conn,
        token: `${cD.roomId}:${ED.token}`,
        silent: !1
      }), nF(DD, "close", ED.conn), null === (aD = (0, OD.e)()) || void 0 === aD || aD.socketDetached(ED.conn), !0
    }

    function OC(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const kD = dC(ED, aD);
      if (null === kD) return !1;
      const {
        held: TD,
        token: vD,
        game: nD,
        joinedAt: sD
      } = kD;
      if (!nF(DD, "close", ED.conn, kc.R.Held)) return !0;
      console.warn(`${PI} the game's connection ${mD?"went silent":`dropped with code ${aD}`}, holding it`);
      const ID = {
        closeReason: cD,
        sinceJoinedMs: performance.now() - sD,
        game: nD
      };
      return (0, Mm.reportDisconnect)((0, ZD.g)(aD), cu, ID, mD ? "silent" : void 0), TD.heldConn = ED.conn, TD.dropCode = aD, TD.pendingHold = {
        conn: ED.conn,
        token: `${TD.roomId}:${vD}`,
        silent: mD
      }, ay || xF(DD, !1, "all"), !0
    }

    function dC(DD, ED) {
      const aD = Py,
        mD = Ay,
        kD = DD.token;
      return null === aD || null === mD || US || DD.left || mD.conn !== DD.conn || null === kD || "" === kD ? null : (0, cD.h)(ED) && aD.resume.canHoldSeat() ? {
        held: aD,
        token: kD,
        game: mD.game,
        joinedAt: mD.joinedAt
      } : null
    }

    function DF(DD, ED) {
      var aD;
      null === (aD = (0, OD.e)()) || void 0 === aD || aD.closeGame(DD), (0, Uv.d)().close(DD), ED || (0, SD.s)({
        websocketUrl: null
      })
    }

    function EF() {
      const DD = ry;
      if (null === DD) return;
      const ED = (0, OD.e)();
      US || null === ED || ED.WH(DD) ? ry = null : performance.now() - vy.pause >= LI && (vy.pause = performance.now(), console.warn(`${PI} the cmd ring had no room for SetPaused(${DD}): written before the next frame`))
    }

    function aF() {
      const DD = Py;
      Py = null, null === DD || void 0 === DD || DD.resume.dispose()
    }

    function cF(DD, ED) {
      var aD, cD;
      const {
        heldConn: mD
      } = DD, kD = DD.resume.resumingConn;
      DD.heldConn = 0, DD.pendingHold = null, Py === DD && (Py = null), DD.route.onDropEnded("left" === ED ? "left" : "lost"), "left" === ED ? DD.resume.leave() : DD.resume.dispose(), 0 === Qy || (null === (aD = yu) || void 0 === aD ? void 0 : aD.conn) !== Qy || "left" === ED && (null === (cD = Cy) || void 0 === cD ? void 0 : cD.conn) === Qy || vF(Qy), "gaveUp" === ED && 0 !== kD && vF(kD), 0 !== mD && "refused" !== ED && (console.info(`${PI} the game held through its drop ${"left"===ED?"was left":"is given up"}`), null === OI || OI.isStopped || nF(OI, "close", mD), DF(mD, !1))
    }

    function mF(DD, ED) {
      const aD = ED.indexOf(":");
      return {
        roomId: aD < 0 ? DD.roomId : ED.slice(0, aD),
        roomToken: ED.slice(aD + 1)
      }
    }

    function kF(DD) {
      (0, eD.logClientMeasurement)("join_preload", DD, {
        client: "wasm"
      })
    }

    function TF(DD) {
      var ED;
      Ny = DD;
      const aD = DD.replayOffer && Hy !== DD.conn;
      Ky = aD ? DD.conn : 0, Gy = aD || ty.has(DD.conn) ? 0 : DD.conn, xD.admitted(), DD.conn === Qy && (Qy = 0);
      const cD = Py;
      null !== cD && (null === (ED = Ay) || void 0 === ED ? void 0 : ED.conn) === DD.conn && cD.resume.onInitialInfo(DD)
    }

    function vF(DD) {
      var ED;
      const aD = yu;
      (null === aD || void 0 === aD ? void 0 : aD.conn) === DD && (aD.left = !0, null === (ED = (0, OD.e)()) || void 0 === ED || ED.socketLeft(), (0, SD.s)({
        websocketUrl: null
      }), tC(DD) ? setTimeout((() => {
        yu === aD && pC()
      }), DE.g) : pC())
    }

    function nF(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        mD = !1;
      return Bj(DD, (() => {
        const {
          net: kD
        } = DD.rings;
        mD = "open" === ED ? kD.writeOpen(aD, cD) : kD.writeClose(aD, cD), mD || DD.crash(gc.n, `a socket ${ED} did not fit the net-in ring`)
      })), mD
    }

    function sF(DD, ED) {
      let {
        decline: aD,
        detail: cD,
        details: mD,
        facts: kD
      } = ED, TD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const vD = "noContext" === aD ? "noContext" : "blockedAfterLoss" === aD ? "graphicsLost" : DD;
      (0, Mm.showUnsupported)(vD, "unsupported", cD, {
        details: {
          ...mD,
          decline: aD
        },
        stillNone: TD,
        facts: kD
      })
    }
    const IF = 1500;

    function uF(DD) {
      return (0, bc.C)(DD) && (0, bc.F)(DD)
    }

    function yF(DD, ED) {
      const aD = (0, bc.F)(DD),
        cD = aD ? (0, bc.Ub)() : "",
        mD = (0, bc.yb)(cD),
        kD = (0, bc.Ab)(cD),
        TD = mD || ED && !kD ? "blockedAfterLoss" : aD ? "noContext" : "unsupported",
        vD = `No WebGPU or WebGL2, and WebGL1 lacks ${DD.missing.join(", ")}`;
      return {
        decline: TD,
        detail: "" === cD ? vD : `${vD}; ${cD}`,
        details: {
          missing: DD.missing.join(",")
        },
        facts: {
          lostInTab: String(ED),
          lastDrew: Yv(),
          glOnPage: iv()
        },
        retries: "unsupported" !== TD && iS,
        saysBlocked: mD,
        saysOff: kD
      }
    }
    const SF = "; again after a reload";

    function CF() {
      try {
        yj()
      } catch (DD) {
        console.warn(`${PI} stopping before the reload threw`, DD)
      }
    }

    function FF(DD) {
      console.warn(`${PI} ${DD}: reloading once more onto the wasm client`), (0, Bv.m)(), XF()
    }

    function jF() {
      return iS && "address" !== UE.o.reason
    }

    function VF(DD, ED, aD, cD) {
      return Oy(DD, ED, aD, cD)
    }

    function eF() {
      null === ES || null === OI || OI.isStopped || US || null !== Qu || null === fI || (Qu = ES(fI, wF, MF().follow))
    }

    function bF() {
      var DD, ED, aD;
      return null !== (DD = null === (ED = Du) || void 0 === ED || null === (aD = ED.textures) || void 0 === aD ? void 0 : aD.files()) && void 0 !== DD ? DD : null
    }

    function WF(DD) {
      MF().follow((ED => {
        null !== ED && Promise.all([Promise.all([aD.e(302), aD.e(64)]).then((() => aD(56355))), (0, Bv.O)()]).then((DD => {
          let [{
            followPagePackFiles: aD
          }, cD] = DD;
          const mD = null === cD || (0, bc.C)(cD) ? "webgl" : cD.backend;
          aD(ED, Cv.e, mD, (DD => {
            Cv.e.setPageFiles(DD)
          }), wF)
        }), (ED => {
          console.warn(`${PI} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ED), DD()
        }))
      }))
    }

    function wF(DD, ED) {
      console.warn(`${PI} ${DD}`, ED)
    }

    function MF() {
      return dI ??= new Vn({
        load: DD => Promise.all([aD.e(302), aD.e(79)]).then((() => aD(56364))).then((ED => {
          let {
            startPageTexturePackFeed: aD
          } = ED;
          return aD(wF, DD)
        })),
        store: ta.d,
        report: DD => {
          nu.then((() => {
            (0, Mm.reportTexturePackFeedLoadFailure)(DD, cu)
          }))
        }
      }), dI
    }
    VF.barRows = (DD, ED) => Oy.barRows(DD, ED), VF.textStamp = () => Oy.textStamp();
    const AF = DD => MF().follow(DD);

    function PF() {
      return MF().loaded()
    }
    const NF = function(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          mD = 0;
        return async function(kD, TD) {
          let vD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const nD = ++mD,
            sD = cD() + ED,
            ID = await
          function(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((cD => {
              const mD = setTimeout((() => {
                cD(null), DD.then((DD => {
                  null !== DD && (DD.joinedWithout(), aD(DD))
                }))
              }), ED);
              DD.then((DD => {
                clearTimeout(mD), cD(DD)
              }))
            }))
          }(DD(kD), ED, (DD => {
            nD === mD && vD() && TD(DD, cD() + ED).catch((DD => {
              aD("the texture pack step after the join failed", DD)
            }))
          }));
          return null === ID ? null : TD(ID, sD)
        }
      }((DD => (0, JE.k)(DD) ? MF().request() : MF().forJoin()), jn.c, wF),
      GF = function(DD, ED) {
        let aD = !1;
        return {
          setGamePackConfirm: DD => {
            aD = null !== DD, ED(DD)
          },
          packStep: (ED, cD, mD) => DD(ED, cD, (() => aD && mD()))
        }
      }(NF, (DD => {
        MF().setGamePackConfirm(DD)
      }));

    function tF(DD) {
      GF.setGamePackConfirm(DD)
    }

    function KF() {
      if (US || null !== TS || null === aS || null === kS) return;
      const {
        backend: DD,
        canvas: ED,
        fallbackReason: aD,
        adapterVendor: cD
      } = kS, mD = aS;
      aS = null;
      try {
        TS = mD({
          backend: DD,
          canvas: ED,
          fallbackReason: aD,
          adapterVendor: cD,
          joinedGame: () => US ? null : Cy,
          canSend: () => !US && null !== Cy && Cy.conn === Gy,
          inGame: rF,
          inFrame: () => ay,
          frameNowMs: () => ay ? hu : performance.now(),
          shaderPackReach: () => {
            var DD, ED;
            return null !== (DD = null === (ED = Ru) || void 0 === ED ? void 0 : ED.reachInJoinedGame()) && void 0 !== DD ? DD : null
          },
          shaderPackImpl: () => {
            var DD, ED;
            return null !== (DD = null === (ED = Ru) || void 0 === ED ? void 0 : ED.implInJoinedGame()) && void 0 !== DD ? DD : null
          },
          shaderPackSpotFrames: () => {
            var DD, ED;
            return null !== (DD = null === (ED = OI) || void 0 === ED ? void 0 : ED.shaderPackSpotFrames()) && void 0 !== DD ? DD : null
          },
          Cz: () => ru,
          msaa: () => mS > 1,
          writeCmd: (DD, ED, aD) => null !== fI && fI(DD, ED, aD),
          sendWrittenCmds: oF,
          takeFailedMeshJobs: () => {
            var DD, ED;
            return null !== (DD = null === (ED = eu) || void 0 === ED ? void 0 : ED.takeFailedMeshJobs()) && void 0 !== DD ? DD : 0
          },
          readLoadCounts: DD => {
            var ED, aD;
            return null !== (ED = null === (aD = OI) || void 0 === aD ? void 0 : aD.readLoadCounts(DD)) && void 0 !== ED && ED
          },
          readWorldgenCounts: DD => {
            var ED, aD;
            return null !== (ED = null === (aD = OI) || void 0 === aD ? void 0 : aD.readWorldgenCounts(DD)) && void 0 !== ED && ED
          },
          mainStalled: (DD, ED, aD, cD, mD) => {
            (0, Mm.reportMainStall)(DD, ED, aD, cD, cu, mD)
          },
          firstDrawn: DD => {
            tS.firstDrawn(DD)
          },
          EY: DD => {
            var ED, aD, cD;
            return null !== (ED = null === (aD = gy) || void 0 === aD || null === (cD = aD.EY) || void 0 === cD ? void 0 : cD.call(aD, DD)) && void 0 !== ED ? ED : -1
          }
        })
      } catch (kD) {
        console.error(`${PI} the frame telemetry didn't start`, kD)
      }
    }

    function HF(DD, ED) {
      try {
        var aD, cD, mD;
        const kD = ly && null !== (aD = null === (cD = OI) || void 0 === cD || null === (mD = cD.lastHeader) || void 0 === mD ? void 0 : mD.renderPending) && void 0 !== aD ? aD : 0;
        DD && ly && null !== OI && (0, yT.i)() && (0, yT.r)(OI.headerWord(Tc.lb.GpuTimed), OI.headerWord(Tc.lb.GpuFrameUs)), (0, yT.l)(ED, DD, rF() && !(null !== gv), kD)
      } catch (kD) {
        (0, yT.N)("frame", kD), console.error(`${PI} the quality steps stopped`, kD)
      }
    }

    function QF(DD) {
      const ED = (0, OD.e)();
      return !(null === ED || void 0 === ED || !ED.isCoreRunning) && ED.api.readPosition(ED.api.localId, DD)
    }

    function rF() {
      return null !== Cy && rS === Cy && !US
    }

    function qF(DD) {
      const ED = TS;
      TS = null;
      try {
        null === ED || void 0 === ED || ED.stop()
      } catch {}
      console.error(`${PI} the frame telemetry threw: it stops`, DD)
    }

    function BF(DD) {
      var ED, aD, cD, mD;
      if ((0, Uv.d)().fire(DD), "message" === DD.type) {
        if (my++, DD.eu === kc.kd.ERROR && null !== jy) {
          var kD;
          const {
            text: ED,
            dropsCache: aD
          } = (0, ZD.l)((new TextDecoder).decode(DD.payload));
          xy ||= aD, (null === (kD = Jy) || void 0 === kD ? void 0 : kD.conn) === DD.conn && (iy = ED)
        } else if (DD.eu === Tc.bd.ResumeComplete) {
          var TD;
          Hy = DD.conn, DD.conn === Ky && (Ky = 0, Gy = ty.has(DD.conn) ? 0 : DD.conn), null === (TD = Py) || void 0 === TD || TD.resume.onResumeComplete(DD.conn)
        }
        return
      }
      DD.phase === kc.S.Left ? ky = DD.conn : DD.phase === kc.S.Activated && (null === (ED = Jy) || void 0 === ED ? void 0 : ED.conn) === DD.conn ? Jy.activated = !0 : DD.phase === kc.S.Resumed ? function(DD) {
        var ED, aD;
        Qy = DD;
        const cD = Py;
        if (null === cD || 0 === cD.heldConn || (null === (ED = yu) || void 0 === ED ? void 0 : ED.conn) !== DD || !yu.resume || null === Ay) return;
        console.info(`${PI} the game resumed on conn ${DD}, waiting for its InitialInfo`);
        const mD = cD.heldConn;
        cD.heldConn = 0, yu.resume = !1, Ay.conn = DD, (null === (aD = Wy) || void 0 === aD ? void 0 : aD.conn) === mD && (Wy = {
          conn: DD,
          info: Wy.info
        }), gE.e.apply({
          shopInfo: null,
          _shopVersion: RE.c
        })
      }(DD.conn) : DD.phase === kc.S.Held ? function(DD) {
        var ED;
        const aD = Py,
          cD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.pendingHold) && void 0 !== ED ? ED : null;
        if (null !== aD && null !== cD && cD.conn === DD) return aD.pendingHold = null, aD.heldConn = DD, Qy = 0, console.warn(`${PI} the core holds the game, reconnecting`), aD.route.onDropped(cD.silent), void aD.resume.onDropped(cD.token);
        if (DD === Qy) {
          Qy = 0;
          const ED = OI;
          null === ED || ED.isStopped || (console.info(`${PI} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), nF(ED, "close", DD))
        }
      }(DD.conn) : DD.phase === kc.S.Closed && (null === (aD = Py) || void 0 === aD || null === (cD = aD.pendingHold) || void 0 === cD ? void 0 : cD.conn) === DD.conn && (Py.heldConn === DD.conn ? function(DD) {
        const ED = DD.heldConn,
          aD = DD.dropCode;
        cF(DD, "refused"), console.info(`${PI} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          DF(ED, !1), oC(ED, aD, "", !0)
        }))
      }(Py) : Py.pendingHold = null), DD.phase !== kc.S.Held && DD.phase !== kc.S.Left && DD.phase !== kc.S.Closed || (ty.add(DD.conn), DD.conn === Gy && (Gy = 0));
      const vD = Object.keys(kc.S).find((ED => kc.S[ED] === DD.phase)),
        nD = 0 === DD.code ? "" : ` (code ${DD.code})`;
      console.info(`${PI} conn ${DD.conn}: ${null!==vD&&void 0!==vD?vD:DD.phase}${nD}, ${my} raw messages so far`), (null === (mD = Cy) || void 0 === mD ? void 0 : mD.conn) !== DD.conn || DD.phase !== kc.S.Left && DD.phase !== kc.S.Closed || GC(null), by !== DD.conn || DD.phase !== kc.S.Left && DD.phase !== kc.S.Closed || (by = null, null === Cy && null === jy && Fv.b.setGame(void 0));
      for (const ID of [...fy]) try {
        ID(DD.conn, DD.phase, DD.code)
      } catch (sD) {
        (0, vc.p)(sD, `${PI} a connection listener threw`)
      }
    }

    function JF(DD, ED, aD, cD, mD, kD) {
      var TD;
      if ((0, Bv.c)()) return;
      (0, qv.b)(gy);
      const vD = ED === kc.td.WEBGPU,
        nD = cD === kc.td.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        sD = cD === kc.td.RESTORE_LOST,
        ID = (0, Mc.k)(gy),
        uD = vD && "lost" === nD && function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Sa.p)((0, Ia.h)()),
            aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== ED || void 0 === DD || !(0, ba.n)(DD)) && (0, wa.i)(Ma, aD, Aa)
        }(null === ID || void 0 === ID ? void 0 : ID.message),
        SD = vD && (0, Sa.s)(Yy.adapter, aD, "lost" === nD, sD && !uD);
      null === (TD = nS) || void 0 === TD || TD.reload(vD, aD, nD, null === ID || void 0 === ID ? void 0 : ID.message);
      const CD = vD && !uD ? (0, bc.Db)(nD, mD, ID) : null;
      if (null !== CD) {
        (0, Mm.countRenderLost)(nD, ID, Yy);
        const ED = void 0 === ID ? "" : ` (${ID.message})`;
        return void DD.crash(Mm.RENDER_RELOAD_SITE, new Error(`${(0,Mm.renderReloadMessage)("webgpu",nD,aD)} and ${CD}${ED}`))
      }
      const FD = vD ? "webgpu" : "webgl1" === kD ? "webgl1" : "webgl";
      if ("lost" === nD && (0, Bv.s)(), !vD) {
        if (LS.gaveUp(), !(0, UE.k)()) {
          (0, Mm.countRenderLost)(nD, ID, Yy);
          const ED = void 0 === ID ? "" : ` (${ID.message})`;
          return void DD.crash(Mm.RENDER_RELOAD_SITE, new Mm.GraphicsLostError(`${(0,Mm.renderReloadMessage)(FD,nD,aD)} and ${UE.f}${ED}`))
        }
        console.warn(`${PI} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }
      const jD = Pa.c.fallback;
      (0, Mm.reportRenderReload)(FD, aD, cu, {
        from: "game",
        cause: nD,
        restoreLost: sD,
        adapterRemembered: SD,
        error: ID,
        context: Yy,
        session: tj(DD.sunShadowsHeld()),
        hiddenRestores: Pa.c.restored,
        hiddenKillRetry: uD,
        hiddenRestoreFallback: cD === kc.td.LOST || "unshown" === jD || "no_ground" === jD ? jD : null
      }), (0, Bv.m)();
      const VD = () => {
        vD && "lost" !== nD ? RF() : xS.reload(RF, vD)
      };
      (0, yD.f)() ? (0, aa.c)().then(VD): VD()
    }

    function RF() {
      (0, Bv.m)(), xS.forget(), null === Cy && null === jy || (0, hm.c)(), queueMicrotask((() => {
        CF(), (0, yD.f)() && oS.hold(!0), XF()
      }))
    }

    function XF() {
      const DD = () => {
        (0, aa.f)().then(IE.j)
      };
      (0, Mm.flushCrashReports)(IE.e).then(DD, DD)
    }

    function oF() {
      const DD = OI;
      null === DD || DD.isStopped || null === yu || ay || !DD.hasPendingCommands() || xF(DD, !1, "budget")
    }

    function LF(DD) {
      var ED;
      const aD = Cy;
      DD.persisted || null === aD || (null === (ED = yu) || void 0 === ED ? void 0 : ED.conn) !== aD.conn || yu.left || aD.leave()
    }

    function xF(DD, ED, cD) {
      let mD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const TD = ay;
      ay = !0;
      try {
        const vD = DD.rings.net.cursor >= qI;
        vD && "all" !== cD && !document.hidden && bj("backlog", `a shown tab's net-in is ${DD.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(DD, ED, cD, mD, kD, TD) {
          var vD, nD, sD, ID, uD;
          if (US) return !1;
          const yD = "animationFrame" === kD && !TD,
            SD = performance.now();
          if (Bj(DD, zF), US || DD.isStopped) return !1;
          nj() && zu("modelsIn");
          EF(), hu = performance.now();
          const CD = hu;
          ky = null, Ty = !1, (0, ha.K)(), null === (vD = Nu) || void 0 === vD || vD.beforeFrame(), NT(hu, DD), (0, ha.G)(hu, fF), Ey = !0;
          const jD = ED && vj();
          var eD;
          null !== mu && null !== Pa.c.beforeFrame(mu, hu, "game", jD) && (null === (eD = py) || void 0 === eD || eD(DD));
          let bD;
          const WD = Zu;
          Zu = yD ? gu : pu;
          try {
            bD = DD.frame(hu, jD, cD)
          } finally {
            Ey = !1, Zu = WD
          }
          if (!bD) return !1;
          const wD = DD.lastFrameKind;
          null === (nD = nS) || void 0 === nD || nD.frame(DD, wD, {
            enteredMs: SD,
            coreStartMs: CD,
            caller: kD,
            netAll: cD,
            nested: TD,
            skippedAnimationFrames: cy
          }), TD || (cy = 0);
          cS.observe(null !== (sD = null === (ID = DD.lastHeader) || void 0 === ID ? void 0 : ID.chunksCancelled) && void 0 !== sD ? sD : 0);
          const MD = (0, Va.c)(wD);
          (function(DD) {
            null !== hn && hn.afterFrame(performance.now(), DD)
          })(MD), null === (uD = sS) || void 0 === uD || uD.frame(DD, hu), ED && (JS = MD);
          if (MD) {
            if ((0, lE.e)(), (0, Ia.c)(hu), Ou = hu, Pa.c.restoring) {
              const ED = Pa.c.gameDrew(hu, function(DD) {
                var ED, aD, cD;
                if (null === Cy || rS !== Cy) return "joining";
                return (0, Pa.g)(Ej(), null !== (ED = null === (aD = DD.lastHeader) || void 0 === aD ? void 0 : aD.renderPending) && void 0 !== ED ? ED : 0, !0 === (null === (cD = Eu) || void 0 === cD ? void 0 : cD.isRestoring))
              }(DD));
              null !== ED && (0, Mm.reportHiddenRestoreDrew)(Pa.c.restored, ED)
            }
            NS.frame(hu), XS.end()
          }!TD && (0, yT.i)() && (0, yT.v)(performance.now() - CD, yD);
          if (null !== TS) try {
            TS.frameRan(DD, hu, performance.now(), wD)
          } catch (PD) {
            qF(PD)
          }
          "drawn" === wD && Tj() && function() {
            for (const DD of [...Hv]) DD()
          }();
          DD.forEachNetOut(sj);
          const AD = yu;
          null !== ky && (null === AD || void 0 === AD ? void 0 : AD.conn) === ky && Ij(AD, DE.i);
          kj(DD), qS.watching && function(DD) {
            const ED = qS.frame(rS, DD.headerWord(Tc.lb.LoadSteps));
            if (null === ED) return;
            setTimeout((() => {
              Cy === ED && rS !== ED && (0, FD.B)()
            }), 0)
          }(DD);
          (function(DD) {
            const ED = 0 !== (DD.headerWord(Tc.lb.LoadSteps) & Tc.Ab.JoinPreload);
            ED !== ey && (ey = ED, (0, Mm.setCrashAdPreload)(ED), (0, Km.Z)())
          })(DD), ED && (! function(DD) {
            var ED, cD, mD, kD, TD, vD;
            if (null === Cy || !vj()) return;
            const nD = DD.headerWord(Tc.lb.LoadSteps);
            null === MS || rS === Cy && !MS.frame(hu, 0 !== (nD & Tc.Cb.TerrainDrawn)) || (MS = null);
            null === AS || rS === Cy && !AS.frame(hu) || (AS = null);
            null !== (ED = PS) && void 0 !== ED && ED.frame(hu) && (PS = null);
            if (0 === (nD & Tc.Ab.PlayerBound)) return;
            const sD = DD.lastHeader,
              ID = !ly || 0 === (null === sD || void 0 === sD ? void 0 : sD.renderPending);
            !FS && ID && (FS = !0, performance.mark(QI));
            if (rS === Cy) return;
            const uD = null !== (cD = null === sD || void 0 === sD ? void 0 : sD.firstView) && void 0 !== cD ? cD : kc.pb.NotYet;
            if (ly && uD === kc.pb.NotYet) return void(0, Dk.o)();
            const yD = !0 === (null === (mD = (0, OD.e)()) || void 0 === mD ? void 0 : mD.isSessionLive);
            if (CS && (0, Bv.A)()) {
              const DD = yD && !document.hidden && 0 !== (nD & Tc.Ab.ProgramsAlone);
              eS.frame(Cy, performance.now(), DD)
            }
            if (CS && (!yD || !ID)) return;
            var SD;
            rS = Cy, DD.noteFirstView(), XS.shown(), (0, bv.b)().view(), ly && null !== Ay && (0, BT.g)(Ay.game, null !== (SD = DD.firstViewTerrainCodes()) && void 0 !== SD ? SD : []);
            const CD = Cy;
            if (setTimeout((() => {
                if (Cy === CD) {
                  const DD = performance.now();
                  (0, Dk.l)((() => {
                    Cy === CD && (0, FD.y)(DD)
                  }))
                }
              }), 0), null === (kD = Ru) || void 0 === kD || kD.playable(), function() {
                clearTimeout(uu), uu = setTimeout((() => {
                  rF() && Xj((DD => {
                    let {
                      prefetchWorldgenWorker: ED
                    } = DD;
                    ED()
                  }))
                }), zI)
              }(), ia(CD, oj), CS) return void((0, Bv.A)() && (0, FD.P)(eS.ms));
            CS = !0, (0, Mm.countGlOpenBack)(), GS.done(), NS.shown(), performance.mark(Ov.d), null === (TD = sS) || void 0 === TD || TD.view(), (0, Gk.n)("render") && Promise.all([aD.e(107), aD.e(67)]).then((() => aD(8261))).then((DD => {
              let {
                renderDebugPlayable: ED
              } = DD;
              ED()
            }), (DD => {
              console.warn("The render debug topic didn't load", DD)
            }));
            const jD = Math.round(performance.now()),
              eD = DD.readViewQueuedPrograms();
            null !== eD && (0, FD.hb)("wasm_view_links", jD, (0, VD.Pc)(eD));
            const bD = null === wS || null === bS ? 0 : Math.max(0, bS - wS),
              WD = null === wS ? null : Math.max(0, jD - wS),
              wD = ly ? DD.readFirstViewWait(bD, null !== WD && void 0 !== WD ? WD : 0) : null;
            null !== wD && (0, FD.db)(wD);
            ly && (0, JT.f)(DD);
            let MD = null;
            if (ly && uD !== kc.pb.Drawn) {
              const ED = uD === kc.pb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: aD
                } = aj(DD);
              if (console.warn(`${PI} playable at ${jD} ms on the first view's ${ED} backstop, ${aD}: it wasn't drawn whole in time`), MD = {
                  backstop: ED,
                  cause: aD
                }, (0, FD.hb)("wasm_view_backstop", jD, `${ED}:${aD}`), "held_draws" === ED && (AS = function(DD, ED) {
                  const aD = gn(DD);
                  return (0, FD.bb)({
                    rows: aD,
                    atView: !0
                  }), 1 === aD.length && aD[0].value.startsWith("held_n:") ? new pn(DD, ED) : null
                }((() => DD.takeHeldRows()), jD)), "long" === ED) {
                var AD, PD;
                const ED = null !== (AD = null === (PD = Ay) || void 0 === PD ? void 0 : PD.game) && void 0 !== AD ? AD : "";
                MS = new Ym.b((() => {
                  const {
                    cause: aD,
                    census: cD
                  } = aj(DD);
                  (0, Mm.reportFirstViewNoTerrain)(ED, aD, cD, function(DD) {
                    var ED, aD, cD, mD, kD, TD;
                    let vD = "closed";
                    !0 === (null === (ED = Py) || void 0 === ED ? void 0 : ED.resume.isResuming()) ? vD = "held" : (null === (aD = yu) || void 0 === aD ? void 0 : aD.ws.readyState) === WebSocket.OPEN && (vD = "open");
                    const nD = performance.now(),
                      {
                        at: sD,
                        lastMessageAt: ID,
                        bytes: uD,
                        uu: yD
                      } = Iy;
                    return {
                      connection: vD,
                      sinceServerMessageMs: null === ID ? null : nD - ID,
                      chunks: DD.readFirstViewChunks(),
                      worldgen: null !== (cD = null === (mD = Cu) || void 0 === mD ? void 0 : mD.state) && void 0 !== cD ? cD : "idle",
                      worldgenWaiting: null === Cu ? 0 : Cu.waiting,
                      pingSentId: DD.headerWord(Tc.lb.PingSent),
                      pingIdAtJoin: yD,
                      pingAnswered: null !== (kD = null === (TD = TS) || void 0 === TD ? void 0 : TD.lastAnsweredPing()) && void 0 !== kD ? kD : null,
                      wsBufferedBytes: null === yu ? null : yu.ws.bufferedAmount,
                      netOutDropped: sy,
                      bytesReceived: uD,
                      sinceJoinMs: null === sD ? null : nD - sD
                    }
                  }(DD), cu), (0, YE.s)("noTerrain")
                }))
              }
            } else console.info(`${PI} playable at ${jD} ms${ly?"":" (no renderer)"}`);
            PS = Sn({
              readCounts: DD => {
                var ED, aD, cD;
                return (null === (ED = Cy) || void 0 === ED ? void 0 : ED.conn) === Gy && null !== (aD = null === (cD = OI) || void 0 === cD ? void 0 : cD.readFillCounts(DD)) && void 0 !== aD && aD
              },
              readPosition: QF,
              renderDistance: Mj
            }, jD), null === (vD = nS) || void 0 === vD || vD.playable({
              at: jD,
              sinceBoundMs: WD,
              rendererBound: ly,
              shownBy: MD
            }), setTimeout(DS, 0), (0, Da.f)().catch((DD => {
              console.error(`${PI} item sprites didn't load, so item particles show the missing texture`, DD)
            })), kv.e.warm()
          }(DD), MD && null !== Cy && 0 !== (DD.headerWord(Tc.lb.LoadSteps) & Tc.Cb.MeshLanded) && (BS = Cy), (0, Tv.f)(null !== Cy && BS === Cy && rS !== Cy), (0, Tv.h)(null !== Cy), (0, Tv.j)(null !== Cy && rS === Cy));
          (0, gc.F)(DD, {
            worldgen: Cu,
            mesh: eu
          }),
          function(DD) {
            DD.forEachEvent(tT);
            for (const ED of GT) try {
              (0, wT.d)(ED)
            } catch (PD) {
              if ((0, vc.k)(PD)) {
                DD.crashOn(gc.h, PD);
                break
              }
              console.error(`${AT} an input action listener threw`, PD)
            }
            GT.length = 0
          }(DD), mD && (0, ja.e)();
          return !DD.isStopped
        }(DD, ED, "all" === cD || vD, mD, kD, TD)
      } finally {
        ay = TD, TD || (Uu = performance.now(), AC())
      }
    }

    function iF(DD) {
      console.error(`${PI} a frame-start listener threw`, DD)
    }

    function zF() {
      var DD, ED, aD, cD;
      null === (DD = tu) || void 0 === DD || DD.drain(fI, lI), null === (ED = qu) || void 0 === ED || ED.drain(fI), null === (aD = Bu) || void 0 === aD || aD.drain(performance.now()), dy(fI), null === (cD = Qu) || void 0 === cD || cD.drain()
    }

    function fF(DD) {
      console.error(`${PI} a before-frame listener threw`, DD)
    }

    function lF(DD) {
      var ED, aD;
      const cD = OI;
      if (null === cD) return;
      if (pF()) return void NS.shown();
      const mD = NS.end(DD, performance.now());
      if (null === mD) return;
      const {
        cause: kD,
        census: TD,
        loadSteps: vD
      } = aj(cD), nD = {
        cause: kD,
        bound: 0 !== (vD & Tc.Ab.PlayerBound),
        preload: 0 !== (vD & Tc.Ab.JoinPreload),
        startupLoaded: vj(),
        renderPending: null !== (ED = null === (aD = cD.lastHeader) || void 0 === aD ? void 0 : aD.renderPending) && void 0 !== ED ? ED : 0,
        wait: cD.readFirstViewWait(0, 0),
        canvasEmpty: null !== kS && (0, Um.d)(kS.element, kS.canvas)
      };
      nD.bound && null === nD.wait && console.warn(`${PI} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Mm.reportFirstViewUnshown)(QS, mD, nD, TD, cu), "hidden" !== DD && "pagehide" !== DD || (0, Mm.flushCrashReports)(IE.e)
    }

    function hF() {
      document.hidden ? (RS = !0, eS.hidden(performance.now()), lF(UF())) : NS.pageShown(performance.now())
    }

    function YF() {
      lF(document.hidden ? UF() : "pagehide")
    }

    function UF() {
      return (0, dc.d)(performance.now()) ? "ad" : "hidden"
    }

    function pF() {
      var DD;
      return !0 === (null === (DD = OI) || void 0 === DD ? void 0 : DD.isStopped) || US || (0, Bv.c)()
    }

    function gF() {
      var DD, ED, aD;
      return null !== (DD = null !== (ED = null === (aD = Ay) || void 0 === aD ? void 0 : aD.game) && void 0 !== ED ? ED : Vy) && void 0 !== DD ? DD : ""
    }

    function ZF() {
      KS || (KS = !0, GS.start(performance.now(), document.hidden, ku && null !== OI ? "core_ready" : "boot") && (HS = !0, document.addEventListener("visibilitychange", dF), window.addEventListener("pagehide", Dj), iS && (nD.l.subscribe("leftPlayPage", (() => {
        OF("left")
      })), nD.l.subscribe("joinFailed", (() => {
        GS.done()
      }))), (0, Mm.warmCrashCounts)()))
    }

    function OF(DD) {
      var ED, aD;
      if (pF() || "left" !== DD && iS && !(0, Oc.g)(window.location.pathname)) return void GS.done();
      const cD = performance.now(),
        mD = GS.end(DD, cD);
      if (null === mD) return;
      const kD = null !== (ED = null === (aD = (0, yD.e)()) || void 0 === aD ? void 0 : aD.endedAt) && void 0 !== ED ? ED : null,
        TD = (0, yD.f)() ? "showing" : null !== kD && kD >= cD - mD.waitedMs ? "shown" : "none";
      (0, Mm.reportBootUnshown)(gF(), mD, {
        matchmaking: (0, OE.e)(),
        pack: (0, jD.d)(),
        videoAd: TD
      }, cu), "hidden" !== DD && "pagehide" !== DD || (0, Mm.flushCrashReports)(IE.e)
    }

    function dF() {
      document.hidden ? OF("hidden") : GS.pageShown(performance.now())
    }

    function Dj() {
      OF(document.hidden ? "hidden" : "pagehide")
    }

    function Ej() {
      const DD = (0, OD.e)(),
        ED = (0, OD.r)();
      return null === DD || null === ED ? null : ED.readDrawCensus(DD.api)
    }

    function aj(DD) {
      const ED = Ej(),
        aD = DD.headerWord(Tc.lb.LoadSteps);
      return {
        cause: (0, Ym.h)(aD, ED),
        census: ED,
        loadSteps: aD
      }
    }
    const cj = {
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

    function mj(DD) {
      return Object.entries(cj).filter((ED => {
        let [aD] = ED;
        return 0 !== (DD & Tc.Cb[aD])
      })).map((DD => {
        let [, ED] = DD;
        return ED
      }))
    }

    function kj(DD) {
      var ED;
      if (CS) return void
      function(DD) {
        var ED;
        const aD = !0 === (null === (ED = Jy) || void 0 === ED ? void 0 : ED.activated) ? Jy.join : null,
          cD = VS.take(DD.headerWord(Tc.lb.LoadSteps), {
            activated: aD,
            joining: jy,
            joined: null !== Cy
          });
        if (0 === cD) return;
        const mD = performance.now();
        for (const kD of mj(cD))(0, FD.L)(kD, mD)
      }(DD);
      if (null === bS && vj() && (bS = performance.now()), null === Cy || 0 === (DD.headerWord(Tc.lb.LoadSteps) & Tc.Ab.PlayerBound) ? wS = null : wS ??= performance.now(), null === jy && null === Cy) return;
      null === bS || WS || (WS = !0, (0, FD.hb)("wasm_startup_loaded", bS));
      let aD = 0;
      null !== Cy ? aD = -1 : !0 === (null === (ED = Jy) || void 0 === ED ? void 0 : ED.activated) && (aD = ~Tc.Cb.TerrainDrawn);
      const cD = DD.headerWord(Tc.lb.LoadSteps) & aD & ~jS;
      if (0 === cD) return;
      jS |= cD;
      const mD = performance.now();
      0 !== (cD & Tc.Cb.PlayerChunk) && (GS.done(), NS.playerChunk(mD, document.hidden), QS = gF(), (0, Mm.warmCrashCounts)());
      for (const kD of mj(cD))(0, FD.hb)(kD, mD)
    }

    function Tj() {
      return ly && vj()
    }

    function vj() {
      return Ju && nj()
    }

    function nj() {
      return null === tu || tu.startupDone
    }

    function sj(DD, ED) {
      const aD = yu;
      (null === aD || void 0 === aD ? void 0 : aD.conn) === DD ? Ij(aD, ED) : sy++
    }

    function Ij(DD, ED) {
      const {
        ws: aD
      } = DD;
      return aD.readyState === WebSocket.OPEN ? (aD.send(ED), !0) : aD.readyState === WebSocket.CONNECTING && DD.pendingBytes + ED.byteLength <= oI ? (DD.pending.push(ED.slice()), DD.pendingBytes += ED.byteLength, !0) : (sy++, !1)
    }

    function uj() {
      return null !== Cy && Tj()
    }

    function yj() {
      var DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD, wD;
      US = !0, oS.stop(), XS.end(), null === (DD = PS) || void 0 === DD || DD.stopped(), PS = null, (0, wn.endLookDebugTake)(), hn = null, aF(), (0, ha.I)().unlockPointer(), (0, ha.H)(null), null === (ED = Gu) || void 0 === ED || ED(), Gu = null, null === (aD = (0, OD.r)()) || void 0 === aD || aD.followCursorAim(null), (0, ja.H)(), (0, OD.d)(), au.stop(), null === (cD = uS) || void 0 === cD || cD(), uS = null, null === (mD = yS) || void 0 === mD || mD(), yS = null, null === (kD = SS) || void 0 === kD || kD(), SS = null, (0, bv.k)(), null === (TD = TS) || void 0 === TD || TD.stop(), TS = null, null === (vD = vS) || void 0 === vD || vD.stop(), vS = null, (0, Ek.n)(null), null === (nD = Su) || void 0 === nD || nD(), Su = null, null === (sD = Cu) || void 0 === sD || sD.stop(), Cu = null, null === (ID = eu) || void 0 === ID || ID.stop(), eu = null, null !== (uD = Du) && void 0 !== uD && null !== (yD = uD.textures) && void 0 !== yD && yD.assets && (0, yv.i)(null), null === (SD = Du) || void 0 === SD || SD.stop(), Du = null, Eu = null;
      const MD = bu;
      bu = null, MD && (MD.stop(), rj(MD)), null === (CD = qu) || void 0 === CD || CD.dispose(), qu = null, null === (FD = Bu) || void 0 === FD || FD.dispose(), Bu = null, null === (jD = tu) || void 0 === jD || jD.stop(), tu = null, null === (VD = Hu) || void 0 === VD || VD(), Hu = null, null === (eD = Au) || void 0 === eD || eD(), Au = null, null === (bD = Pu) || void 0 === bD || bD.stop(), Pu = null, null !== Dy && (clearTimeout(Dy), Dy = null), null === (WD = Nu) || void 0 === WD || WD.stop(), Nu = null, eC(), Fv.b.release(), pC();
      const AD = Qu;
      Qu = null;
      try {
        null === AD || void 0 === AD || AD.dispose()
      } catch (PD) {
        console.warn(`${PI} the sky's images didn't release`, PD)
      }(0, vv.g)(null), null === (wD = gI) || void 0 === wD || wD.pagePreviews().endSession(null === (0, oE.o)())
    }

    function Sj(DD) {
      if (!(0, sD.h)() || null !== dS) return;
      let ED = null,
        aD = null,
        cD = !1,
        mD = !1;
      const kD = {
        cancel: () => {
          var DD;
          cD = !0, mD || (0, bv.b)().releaseHeld(), null !== ED && (clearTimeout(ED), ED = null), null === (DD = aD) || void 0 === DD || DD(), aD = null, dS === kD && (dS = null)
        }
      };
      dS = kD;
      let TD = performance.now();
      const vD = () => {
          ED = setTimeout(nD, 500)
        },
        nD = () => {
          var nD, ID;
          if (ED = null, cD) return;
          const uD = (yD = function(DD) {
            var ED, aD;
            const cD = OI;
            return {
              on: (0, sD.h)(),
              playPage: iS,
              sessionLive: ku && null !== cD && !cD.isStopped && !US && !OS,
              inGame: null !== Cy || null !== jy || null !== Jy,
              replay: DD,
              leaveShown: null !== oy || null !== Py,
              socketOpen: null !== yu && !yu.left,
              leaveUnwalked: Ty || ay || Ey,
              previewsOpen: null !== gI && !gI.pagePreviews().canDropInstance(),
              previewsStopped: null !== (ED = null === (aD = gI) || void 0 === aD ? void 0 : aD.pagePreviews().isStopped) && void 0 !== ED && ED,
              loaderCan: (0, LE.e)()
            }
          }(DD())).on ? yD.playPage ? yD.sessionLive ? yD.inGame ? {
            reason: "inGame",
            wait: "never"
          } : yD.replay ? {
            reason: "replay",
            wait: "never"
          } : yD.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : yD.loaderCan ? yD.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : yD.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : yD.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : yD.previewsOpen ? {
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
          var yD;
          if (null === uD) return mD = !0, kD.cancel(), void
          function() {
            var DD, ED, aD, cD, mD, kD, TD, vD;
            const nD = OI;
            if (null === nD) return;
            const sD = performance.now();
            let ID = null;
            try {
              ID = (0, oE.q)()
            } catch {
              ID = null
            }
            const uD = null === ID ? 0 : ID.buffer.byteLength / 1048576;
            nD.retire(), yj(), null === (DD = ZS) || void 0 === DD || DD(), ZS = null;
            const yD = null === (ED = null === (aD = gI) || void 0 === aD ? void 0 : aD.pagePreviews().dropInstance()) || void 0 === ED || ED;
            null === (cD = gS) || void 0 === cD || null === (mD = cD.__destroy_into_raw) || void 0 === mD || mD.call(cD), gS = null, (0, Oa.z)(null), OI = null, mu = null, fI = null, lI = null, ly = !1, gy = null, (0, ea.g)(null), lc(null), hy = null, kS = null, Ru = null, Ju = !1, IC.forgetInstance(), null === (kD = gI) || void 0 === kD || kD.pageBuiltInAnimationPack().forgetInstance(), null === (TD = la.wasmNetReady) || void 0 === TD || TD.call(la, (() => 0)), delete window[mn], Wu = null;
            const SD = lS;
            lS = null, null !== SD && Ha.c.drop(SD.surface);
            if (hS = null === SD ? 0 : Na(SD), null === (vD = fS) || void 0 === vD || vD.remove(), fS = null, !yD) return void FF("the previews kept the page's renderer as the core recycled");
            try {
              var CD;
              null === (CD = ID) || void 0 === CD || CD.grow(0)
            } catch (FD) {
              console.warn(`${PI} the old core's memory would not detach its views`, FD)
            }
            if ((0, nn.g)(), !(0, LE.p)()) return void FF("the loader kept the core's instance as it recycled");
            ID = null, ku = !1, nu = vu(), US = !1, OS = !0, DC++, au.resume(), (0, Bv.b)(), globalThis.__bloxdCoreRecycles = DC, console.info(`${PI} core recycled: ${uD.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-sD)} ms`)
          }();
          const SD = null !== (nD = null === (ID = gI) || void 0 === ID ? void 0 : ID.pagePreviews()) && void 0 !== nD ? nD : null;
          if ("previews" !== uD.wait || null === SD) return "poll" !== uD.wait || performance.now() - TD >= 15e3 ? (kD.cancel(), void console.info(`${PI} core kept: ${uD.reason}`)) : void vD();
          aD = SD.onIdle((() => {
            aD = null, cD || (TD = performance.now(), vD())
          }))
        };
      (0, sD.d)().then((DD => {
        if (!cD) {
          if (null !== DD) return kD.cancel(), void console.info(`${PI} core kept: ${DD}`);
          TD = performance.now(), vD()
        }
      }))
    }

    function Cj() {
      au.freeSounds()
    }

    function Fj() {
      var DD;
      if (null === (DD = dS) || void 0 === DD || DD.cancel(), !OS) return;
      OS = !1;
      const ED = performance.now();
      nC(pS, (() => {})), nu.then((DD => {
        console.info(`${PI} core rebooted after recycle ${DC}: ${null===DD?"failed":"running"} in ${Math.round(performance.now()-ED)} ms`)
      }))
    }

    function jj(DD, ED) {
      var aD, cD;
      const mD = null !== (aD = null === (cD = bu) || void 0 === cD ? void 0 : cD.details()) && void 0 !== aD ? aD : {},
        kD = DD.site === GI || DD.site === tI || DD.site === Mm.RENDER_RELOAD_SITE || DD.site === KI ? DD.error instanceof WebAssembly.RuntimeError || DD.error instanceof Fc.b : !(0, bc.J)(DD.error) && (0, gc.y)(DD);
      kD && DD.error instanceof Error && (0, oE.N)(DD.error);
      const TD = kD || DD.site === gc.p ? (0, Mm.readTrap)(DD.error) : null,
        vD = null !== TD && (0, sc.g)(TD.kind, TD.refusedBytes) ? TD.refusedBytes : 0,
        nD = (0, em.k)(),
        sD = null === Wu ? (0, av.k)(function() {
          try {
            return (0, oE.q)().buffer.byteLength
          } catch {
            return 0
          }
        }(), vD, nD) : Wu.ceilingMayRefuse(vD, nD),
        ID = vD > 0 && !sD && jF() && !(0, Bv.c)() ? (0, em.o)() : void 0;
      var uD;
      if (yj(), (0, Bv.c)()) return xS.releaseNow(), console.warn(`${PI} the session stopped at ${DD.site} as the page reloads`, DD.error), void((0, bc.J)(DD.error) || (null === (uD = DD.header) || void 0 === uD ? void 0 : uD.lastError) === kc.Z.CoreBusy || (0, Mm.reportStoppedCore)(DD, ED, TD, {
        memoryDetails: mD,
        memoryStep: ID
      }));
      (0, Mm.showCrash)(DD, ED, TD, {
        memoryDetails: mD,
        memoryStep: ID
      })
    }

    function Vj(DD) {
      var ED, aD;
      let {
        text: cD,
        reload: mD,
        stillBlocked: kD
      } = DD;
      if (YS) return;
      YS = !0;
      const TD = ej(cD, !1);
      (0, Mm.reportNoGraphicsScreen)(TD, "final"), GS.done(), (0, Km.ib)(), null === (ED = oy) || void 0 === ED || ED.abort(), oy = null, Fv.b.release();
      const vD = iS ? null !== (aD = cD.cancel) && void 0 !== aD ? aD : "general:back" : null;
      !async function(DD, ED, aD) {
        let cD = DD;
        for (; await rE(cD) && ED;) {
          if (null === aD || Ka(!1) || Ka(!0)) return void(0, IE.j)();
          cD = ej(aD, !0)
        }
        iS && (0, IE.h)("/")
      }({
        ...TD,
        cancel: vD
      }, mD, null === kD ? null : {
        ...kD,
        cancel: vD
      })
    }

    function ej(DD, ED) {
      if ("graphicsLost" !== DD.noGraphics || !(0, bc.Ab)((0, bc.Ub)())) return DD;
      return {
        ...(ED ? AE.o : AE.w)("noContext", (0, ov.d)()),
        cancel: DD.cancel
      }
    }

    function bj(DD, ED) {
      const aD = performance.now();
      return !(aD - vy[DD] < LI) && (vy[DD] = aD, console.warn(`${PI} ${ED}`), !0)
    }

    function Wj(DD) {
      const {
        input: ED,
        net: aD,
        worker: cD
      } = DD.rings, mD = DD.optionsDropped, kD = ED.dropped + mD + aD.dropped + cD.dropped + sy;
      kD !== ny && bj("dropped", `${kD} records dropped so far (input ${ED.dropped}, options ${mD}, net ${aD.dropped}, worker ${cD.dropped}, net-out ${sy})`) && (ny = kD)
    }

    function wj() {
      var DD, ED;
      const aD = (0, tm.e)();
      if (null === aD) return null;
      const cD = (0, ev.j)((0, lm.i)(aD), (0, bv.b)().distanceCeiling());
      return {
        ...cD,
        horizontal: Math.min(cD.horizontal, null !== (DD = null === (ED = bu) || void 0 === ED ? void 0 : ED.shedDistanceInUse()) && void 0 !== DD ? DD : 1 / 0)
      }
    }

    function Mj() {
      var DD;
      return !1 === (null === (DD = OI) || void 0 === DD ? void 0 : DD.isStopped) ? OI.addDistanceInUse() : null
    }

    function Aj(DD) {
      var ED;
      return (null === (ED = lS) || void 0 === ED ? void 0 : ED.surface) === DD
    }

    function Pj() {
      (0, Wa.f)() && My()
    }
    const Nj = new WeakSet;

    function Gj(DD) {
      try {
        var ED, aD;
        const cD = (0, Ya.f)(),
          {
            bufferWidth: mD,
            bufferHeight: kD
          } = (0, Ya.g)(cD);
        return {
          backend: Za.b[DD],
          device: (0, qm.d)(),
          reach: null === Cy ? null : null !== (ED = null === (aD = Ru) || void 0 === aD ? void 0 : aD.reachInJoinedGame()) && void 0 !== ED ? ED : null,
          pixelN: cD.n,
          pixels: mD * kD,
          samples: mS
        }
      } catch (cD) {
        return console.warn("Failed to read what the page draws for its GPU memory", cD), null
      }
    }

    function tj(DD) {
      var ED, aD;
      return {
        samples: ly ? mS : null,
        sunShadows: DD,
        renderDistance: null !== (ED = null === (aD = wj()) || void 0 === aD ? void 0 : aD.horizontal) && void 0 !== ED ? ED : null
      }
    }

    function Kj(DD) {
      Vy = DD, (0, Km.Z)()
    }

    function Hj() {
      var DD, ED, aD;
      const cD = wj();
      return {
        ...null === (DD = bu) || void 0 === DD ? void 0 : DD.pageKillSnapshot(),
        renderDistance: null !== (ED = null === cD || void 0 === cD ? void 0 : cD.horizontal) && void 0 !== ED ? ED : null,
        renderDistanceVertical: null !== (aD = null === cD || void 0 === cD ? void 0 : cD.vertical) && void 0 !== aD ? aD : null,
        chunkCap: wu,
        budgetBasis: Mu,
        renderBackend: (0, Bv.E)(),
        adPreload: ey,
        ...(0, bv.b)().snapshot(),
        ...DC > 0 && {
          coreRecycles: DC
        },
        ...(0, pD.j)(),
        ...(0, kn.f)(),
        ...(0, Hm.d)(Vy)
      }
    }

    function Qj() {
      var DD, ED, aD, cD;
      if (null === bu) return OS ? function() {
        const DD = new bn.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => hS,
            jsHeapBytes: bn.j,
            jsHeapFloorBytes: (0, bn.g)((0, Bm.b)())
          }),
          ED = (0, oE.M)() ? (0, oE.q)().buffer.byteLength : 0;
        return DD.read(ED), {
          wasmMainMiB: Math.round(ED / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: DC,
          ...DD.snapshot(),
          renderBackend: (0, Bv.E)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const mD = null !== (DD = null === (ED = kS) || void 0 === ED ? void 0 : ED.canvas) && void 0 !== DD ? DD : null;
      return {
        ...bu.pageKillSnapshot(),
        renderBackend: (0, Bv.E)(),
        canvasW: null !== (aD = null === mD || void 0 === mD ? void 0 : mD.width) && void 0 !== aD ? aD : null,
        canvasH: null !== (cD = null === mD || void 0 === mD ? void 0 : mD.height) && void 0 !== cD ? cD : null,
        canvasMP: null === mD ? null : Math.round(mD.width * mD.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === mD ? null : mS,
        ...DC > 0 && {
          coreRecycles: DC
        }
      }
    }

    function rj(DD) {
      var ED;
      console.info(`${PI} wasm memory at the session's end`, DD.details());
      const aD = navigator.deviceMemory;
      (0, eD.logClientMeasurement)("wasm_memory_end", function(DD, ED) {
        const {
          wasmMainMiB: aD,
          wasmWorkersMiB: cD,
          peakStoredChunks: mD,
          footprintMiB: kD,
          footprintBudgetMiB: TD,
          gpuMiB: vD,
          storedChunks: nD
        } = DD, sD = {
          wasmMainMiB: aD,
          wasmWorkersMiB: cD,
          peakStoredChunks: mD,
          footprintMiB: kD,
          footprintBudgetMiB: TD,
          gpuMiB: vD,
          storedChunks: nD,
          ...(0, Km.N)(),
          playedS: (0, Km.z)(),
          musicOff: 0 === ED ? 1 : 0
        };
        return Object.fromEntries(Object.entries(sD).filter((DD => "number" === typeof DD[1])))
      }(DD.pageKillSnapshot(), uE.d.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (ED = (0, Bv.E)()) && void 0 !== ED ? ED : "none",
        os: (0, Qm.getOperatingSystem)(),
        deviceMemory: String(null !== aD && void 0 !== aD ? aD : "unreported")
      })
    }

    function qj() {
      null !== bu && (bu.refreshStats(), rj(bu))
    }

    function Bj(DD, ED) {
      if (!DD.isStopped) try {
        ED()
      } catch (aD) {
        DD.crash(gc.t, aD)
      }
    }

    function Jj() {
      return Fu ??= aD.e(99).then((() => aD(56368))).catch((DD => {
        throw Fu = null, DD
      })), Fu
    }
    async function Rj() {
      const {
        createWorldgenWorker: DD,
        worldgenWorkerReady: ED
      } = await Jj();
      return await ED(), DD
    }

    function Xj(DD) {
      var ED;
      null === (ED = Fu) || void 0 === ED || ED.then(DD, (() => {}))
    }
    const oj = {
        joined: () => Cy,
        halted: () => US
      },
      Lj = {
        count: 0
      };

    function xj() {
      return performance.now() - Math.max(Uu, pu) >= xI
    }

    function ij(DD) {
      const ED = document.hidden || du ? "all" : "budget";
      du = !0;
      const aD = xF(DD, !1, ED, !0, "starved");
      var cD;
      aD && (Wj(DD), null === (cD = bu) || void 0 === cD || cD.afterFrame());
      return aD
    }

    function zj(DD) {
      DD.isStopped || 0 === DD.rings.net.cursor || xj() && !ij(DD) || DD.rings.net.cursor > 0 && performance.now() - pu >= xI / 2 && function(DD) {
        Dy ??= setTimeout((() => {
          Dy = null, zj(DD)
        }), xI)
      }(DD)
    }

    function fj(DD, ED) {
      return async function(DD, ED, aD) {
        let {
          stop: cD,
          stillWanted: mD,
          beforeReload: kD
        } = aD;
        const TD = await (0, qT.i)(DD, {
          stillWanted: mD,
          beforeReload: async () => {
            cD(), await Promise.all([(0, Mm.flushCrashReports)(IE.e), null === kD || void 0 === kD ? void 0 : kD()])
          },
          reload: IE.j
        });
        return TD || ED(), TD
      }(DD, ED, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: yj
      })
    }
    let lj = !1;

    function hj() {
      return lj = !0, async function(DD, ED, cD, mD) {
        const {
          gamePackSource: kD
        } = await aD.e(162).then((() => aD(45230)));
        await GF.packStep(DD, ((aD, TD) => aD.packForGame(DD, kD(ED), TD, cD, mD)), cD)
      }(...arguments)
    }

    function Yj(DD) {
      ! function(DD, ED) {
        DD((DD => {
          null === DD || void 0 === DD || DD.subscribe((DD => {
            let {
              pack: aD,
              gameSource: cD
            } = DD;
            ED(null === cD || null === aD ? null : {
              pack: aD,
              source: "" === cD ? null : cD
            })
          }))
        }))
      }(AF, DD)
    }
    let Uj = !1,
      pj = null,
      gj = !1,
      Zj = !1;

    function Oj() {
      var DD;
      Uj || (Uj = !0, NE = (DD, ED) => (0, FE.z)(jE.g.get().getCurrentLanguageCode(), DD, ED), vC("play", nE), (0, SD.o)(new uV), vD.gameBridge.attach(gD.e), mV().catch((() => {})), (0, OD.s)((DD => {
        bE(DD.setTextHost)
      })), DD = EV, Ly.add(DD), function(DD) {
        for (const ED of xu) DD(ED);
        iu.add(DD)
      }((DD => {
        DV(dj[DD])
      })))
    }
    const dj = {
      booted: kD.p.INITIALISE_NOA,
      texturesIn: kD.p.REGISTRATION,
      modelsIn: kD.p.SETUP_LIFEFORMS
    };

    function DV(DD) {
      nD.l.Ou("matchmakeAndPlayStepCompleted", {
        step: DD,
        totalSubSteps: 1
      })
    }

    function EV(DD) {
      if (!gj) return;
      const {
        gameNameWithVariation: ED,
        lobbyName: aD
      } = (0, SD.e)();
      if (DD.code === cD.b.serverUpdating.code && !(0, SD.m)()) return (new uV).leaveLive(), void cV(ED, aD);
      lD.b.leftGame(ED, DD.code), nD.l.Ou("unwantedLeftGame", {
        reason: aV(DD),
        requiresRefresh: DD.requiresRefresh,
        canReconnect: null !== DD.reconnect,
        automaticallyReconnect: DD.reconnecting,
        canPlayAgain: DD.canPlayAgain,
        gameNameWithVariation: ED,
        lobbyName: aD,
        leaveCode: DD.code
      }), (new uV).leaveLive()
    }

    function aV(DD) {
      return null !== DD.reasonKey ? {
        translationKey: DD.reasonKey
      } : "gameOrPluginKick" === DD.name ? (0, qE.b)(DD.reason) : `You have disconnected from the server.\n${DD.reason}`
    }

    function cV(DD, ED) {
      var cD;
      cD = (0, ID.G)(DD, ED), Promise.resolve().then((() => aD(2079))).then((DD => {
        let {
          navigatePreserveSearch: ED
        } = DD;
        ED(cD)
      })).catch((DD => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", DD), (0, IE.h)(cD)
      }))
    }

    function mV() {
      return pj ??= Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(123), aD.e(314), aD.e(349), aD.e(350), aD.e(112), aD.e(337), aD.e(125), aD.e(309), aD.e(127), aD.e(65)]).then((() => aD(45164))).then((DD => {
        try {
          DD.attachPlayGameSources()
        } catch (ED) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", ED),
            function(DD) {
              nu.then((ED => {
                null === ED || ED.isStopped || US ? console.warn(`${PI} the play sources threw as they attached, after the client stopped`, DD) : jj({
                  site: KI,
                  error: DD,
                  header: null
                }, cu)
              }))
            }(ED), ED
        }
      }), (DD => {
        throw pj = null, new OD.c(DD)
      })), pj
    }

    function kV() {
      const DD = (0, dD.g)().catch((DD => {
        throw new OD.c(DD)
      }));
      return Promise.all([mV(), DD]).then((() => {}))
    }
    async function TV(DD, ED) {
      Oj(), lj = !0, gj = !0;
      let aD = {
          place: DD.place,
          matchedAt: DD.matchedAt
        },
        TD = DD.place.gameNameWithVariation;
      const vD = (0, yD.f)();
      let nD = null;
      const sD = await yC({
        matchmake: async () => {
          let ED = aD;
          if (aD = null, null === ED) {
            const aD = await DD.rematch();
            if (aD.isError()) throw nD = aD.asError().forward(), new Error(aD.asError().message);
            ED = {
              place: aD.getValue(),
              matchedAt: performance.now()
            }
          }
          TD = ED.place.gameNameWithVariation, await (0, jD.e)();
          return {
            target: await (0, aE.f)(DD.userContext, ED.place, PF(), vD),
            matchedAt: ED.matchedAt,
            freshMs: aE.b
          }
        },
        pageReady: kV,
        onFailure: (DD, ED) => {
          null === nD && function(DD, ED) {
            GS.done(), (0, Mm.reportPageJoinFailure)(DD, cu, ED)
          }(DD, {
            sinceJoinStartMs: ED,
            game: TD
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => DD.userContext.invalidateTrafficCode(),
        signal: ED
      });
      switch (sD.kind) {
        case "joined":
          if (vD) {
            setTimeout((() => {
              xD.ready()
            }), 0);
            const {
              game: DD
            } = sD;
            (0, yD.t)((() => {
              DD.endJoinAd() && ((0, FD.G)(), xD.adEnded())
            }))
          }
          return Zj || (Zj = !0, (0, zD.c)()), gj ? (DV(kD.p.CONNECT_TO_GAME_SERVER), DV(kD.p.SHADER_PACK), function() {
            var DD, ED;
            return null !== (DD = null === (ED = Ru) || void 0 === ED ? void 0 : ED.runsInJoinedGame()) && void 0 !== DD && DD
          }() && (0, iD.reportShaderPackSession)(DD.userContext, TD).catch((DD => {
            console.error("Failed to report the shader pack session", DD)
          })), function() {
            const DD = function() {
              var DD, ED;
              return null !== (DD = null === (ED = Ru) || void 0 === ED ? void 0 : ED.couldntRunInJoinedGame()) && void 0 !== DD ? DD : null
            }();
            null !== DD && (0, iD.reportShaderPackCouldntRun)(DD)
          }(), mD.c.value(void 0)) : IV("The server ended the game as it joined");
        case "failed":
          if (!sD.reloading) {
            if (null !== nD) return nD;
            if ((sD.error instanceof DE.k || sD.error instanceof DE.d) && sD.error.code === cD.b.serverUpdating.code) {
              if (ED.aborted) return IV("Left the game while it loaded");
              const {
                gameNameWithVariation: DD,
                lobbyName: aD
              } = (0, SD.e)();
              return cV(DD, aD), IV("The server is updating")
            }
            return sD.error instanceof sE.d ? mD.c.errorWithCode(sD.error.messageKey, kD.p.SHADER_PACK, {
              severity: "medium"
            }) : mD.c.errorWithCode(function(DD) {
              if (DD instanceof DE.v || DD instanceof UD.g) return DD.message;
              if (vV(DD)) return (0, ZD.h)(DD.code, DD.serverText);
              return ZD.d
            }(sD.error), kD.p.CONNECT_TO_GAME_SERVER, {
              error: nV(sD.error) ? sD.error : void 0,
              severity: sV(sD.error),
              gameServerUnreachable: (0, EE.b)(sD.error),
              joinFailure: (0, EE.f)(sD.error),
              rematch: (0, hD.e)(sD.error),
              gameRefused: (0, YD.d)(sD.error)
            })
          }
          return IV("Reloading into the new build");
        case "stopped":
          return IV("The game client stopped, and shows why");
        case "ka":
          return IV("Left the game while it loaded")
      }
    }

    function vV(DD) {
      return DD instanceof DE.k || DD instanceof DE.d && "attach" !== DD.stage
    }

    function nV(DD) {
      return !(DD instanceof DE.v) && !vV(DD) && void 0 === (0, EE.b)(DD)
    }

    function sV(DD) {
      return vV(DD) ? DD instanceof DE.d && (0, ZD.g)(DD.code).requiresRefresh ? "medium" : "low" : nV(DD) || DD instanceof DE.v ? "medium" : "low"
    }

    function IV(DD) {
      return mD.c.errorWithCode(DD, kD.p.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        ka: !0
      })
    }
    class uV {
      leave(DD) {
        if ((0, pD.d)()) {
          var ED, aD;
          if ((0, TD.b)()) return;
          (0, CD.c)(!0 === (null === (ED = (0, pD.r)()) || void 0 === ED || null === (aD = ED.currentViewer) || void 0 === aD ? void 0 : aD.unsavedChanges), DD)
        } else this.leaveLive()
      }
      leaveLive() {
        var DD;
        lj && (null === (DD = PF()) || void 0 === DD || DD.endGamePack());
        if (!gj) return;
        gj = !1, (0, fD.i)();
        try {
          var ED;
          null === (ED = (0, OD.r)()) || void 0 === ED || ED.clearWasmCameraScreen()
        } catch (cD) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", cD)
        }
        const {
          gameNameWithVariation: aD
        } = (0, SD.e)();
        try {
          HC((0, sD.h)())
        } finally {
          (0, SD.s)({
            websocketUrl: null
          }), nD.l.Ou("leaveGame", {
            gameNameWithVariation: aD
          }), (0, uD.V)(), Sj(pD.d)
        }
      }
      isReplay() {
        return (0, pD.d)()
      }
    }
  },
  45051: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      e: () => cD,
      h: () => vD,
      l: () => TD
    });
    const cD = 12e4,
      mD = 3e4,
      kD = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: DD => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", DD), () => {
          document.removeEventListener("visibilitychange", DD)
        })
      };

    function TD(DD) {
      return `it sent no start within ${Math.round(DD)} ms`
    }
    class vD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kD;
        this.timeoutMs = DD, this.onTimeout = ED, this.now = aD, this.visibility = cD, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = cD.listen((() => {
          this.onVisibility()
        })), cD.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const DD = this.step;
        return null === DD ? 0 : Math.min(this.now() - DD.at, DD.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const DD = this.timeoutMs - this.counted;
        if (DD <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ED = Math.min(DD, 5e3);
        this.step = {
          at: this.now(),
          ms: ED
        }, this.arm(ED, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(DD, ED) {
        this.timer = setTimeout((() => {
          this.timer = null, ED()
        }), DD)
      }
    }
  },
  39841: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(879);

    function mD(DD) {
      return [Math.max(cD.f.maxChunkHorizAddDistance, DD[0]), Math.max(cD.f.maxChunkVertAddDistance, DD[1])]
    }
  },
  10349: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      e: () => mD,
      g: () => kD,
      k: () => TD,
      l: () => vD
    });
    const cD = "cf-";

    function mD(DD) {
      return `${cD}${DD}`
    }

    function kD(DD) {
      return DD.slice(cD.length)
    }

    function TD(DD) {
      return DD.startsWith(mD("game-server-"))
    }

    function vD(DD) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(DD)
    }
    const nD = "ipv6_unsupported"
  },
  44950: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
for (const DD in modules) Object.freeze(modules[DD]);