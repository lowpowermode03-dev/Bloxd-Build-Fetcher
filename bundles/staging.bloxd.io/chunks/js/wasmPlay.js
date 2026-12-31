export const id = 91;
export const ids = [90, 91];
export const modules = {
  43678: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      g: () => dU,
      h: () => AU,
      l: () => DU,
      o: () => hU,
      r: () => sU
    });
    var EU = aU(76),
      cU = aU(979);
    const XU = {
      frame: UU => {
        const pU = requestAnimationFrame((() => {
          UU()
        }));
        return () => {
          cancelAnimationFrame(pU)
        }
      },
      afterFrame: UU => {
        const pU = setTimeout(UU, 0);
        return () => {
          clearTimeout(pU)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class dU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU.i,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XU,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = UU, this.page = pU, this.onHiddenMount = aU, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (UU(), () => {}) : (pU ? this.waiting.unshift(UU) : this.waiting.push(UU), this.schedule(), () => {
          const pU = this.waiting.indexOf(UU);
          pU >= 0 && (this.waiting.splice(pU, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(UU) {
        this.finishing = !0, this.allMounted.length = 0;
        const pU = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? UU() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(pU))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? pU() : this.page.afterFrame(pU)
      }
      whenAllMounted(UU) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (UU(), () => {}) : (this.allMounted.push(UU), () => {
          const pU = this.allMounted.indexOf(UU);
          pU >= 0 && this.allMounted.splice(pU, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const pU = performance.now();
        for (; this.waiting.length > 0 && UU() && (this.mountNext(), !(performance.now() - pU >= 30)););
      }
      mountWhile(UU) {
        for (; this.waiting.length > 0 && UU();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((UU => {
          this.cancelIdle = null, this.mountForTask((() => UU.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const UU = this.waiting.shift(),
          pU = !this.shown,
          aU = performance.now();
        try {
          UU()
        } finally {
          pU && this.onHiddenMount(performance.now() - aU), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const UU of this.allMounted.splice(0)) UU()
        }
      }
      stop() {
        var UU, pU, aU;
        null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null, null === (pU = this.cancelFrame) || void 0 === pU || pU.call(this), this.cancelFrame = null, null === (aU = this.cancelAfterFrame) || void 0 === aU || aU.call(this), this.cancelAfterFrame = null
      }
    }
    let HU = null;

    function sU(UU) {
      return HU = UU, () => {
        HU === UU && (HU = null)
      }
    }

    function hU() {
      var UU;
      null === (UU = HU) || void 0 === UU || UU.hurry()
    }

    function DU(UU) {
      null !== HU ? HU.finish(UU) : UU()
    }
    const vU = (0, EU.createContext)(null);

    function AU(UU) {
      let {
        children: pU,
        first: aU = !1
      } = UU;
      const cU = (0, EU.useContext)(vU),
        [XU, dU] = (0, EU.useState)(null === cU);
      return (0, EU.useEffect)((() => {
        if (!XU && null !== cU) return cU.request((() => {
          dU(!0)
        }), aU)
      }), [aU, XU, cU]), XU ? (0, EU.createElement)(EU.Fragment, null, pU) : null
    }
  },
  8416: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU
    });
    var EU = aU(28),
      cU = aU(31),
      XU = aU(1705),
      dU = aU(2387);
    const HU = 3e4,
      sU = 1e3;

    function hU(UU, pU, aU) {
      let EU = 0;
      const cU = setInterval((() => {
        pU() && (EU += sU, EU >= UU && (clearInterval(cU), aU()))
      }), sU)
    }

    function DU() {
      return "visible" === document.visibilityState && "inGame" === EU.e.get("gameState") && (0, XU.C)()
    }

    function vU(UU, pU) {
      (0, dU.o)() || hU(HU, DU, (() => {
        pU().then((() => {
          UU(`saved for the player after ${HU/1e3} s of play`), (0, dU.v)(), cU.n.Ov("chat", {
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
  13939: (UU, pU, aU) => {
    function EU(UU, pU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(pU * UU.length))]
    }

    function cU(UU) {
      return UU.toFixed(1)
    }
    aU.d(pU, {
      b: () => cU,
      d: () => EU
    })
  },
  43107: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      LOOK_DEBUG_HEADER: () => vU,
      endLookDebugTake: () => CU,
      saveLookCapture: () => rU,
      startLookDebug: () => bU
    });
    var EU = aU(8673),
      cU = aU(2387),
      XU = aU(2708);
    const dU = new Map(Object.entries(EU.L).map((UU => {
      let [pU, aU] = UU;
      return [aU, pU]
    })));

    function HU(UU) {
      return (0, XU.B)(UU).toFixed(1)
    }

    function sU(UU, pU) {
      return `camera set by ${dU.get(UU[pU+1])}: heading ${`${HU(UU[pU+2])} -> ${HU(UU[pU+4])}`} deg, pitch ${`${HU(UU[pU+3])} -> ${HU(UU[pU+5])}`} deg, at ${UU[pU].toFixed(1)} ms`
    }
    var hU = aU(43110),
      DU = aU(1288);
    const vU = 2;

    function AU(UU) {
      return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
    }

    function nU(UU) {
      return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
    }
    class MU {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.nB = 0, this.pastLimit = 0, this.lockSkips = 0, this.jM = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.nB > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.nB > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class KU {
      constructor() {
        var UU = this;
        this.topicOn = (0, cU.m)("look"), this.remote = (0, cU.o)(), this.tally = new MU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(pU) {
          let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (hU.l.step(pU, aU), !UU.topicOn) return;
          const EU = pU[aU],
            cU = pU[aU + 1],
            XU = pU[aU + 2],
            dU = pU[aU + 3],
            HU = pU[aU + 4],
            sU = pU[aU + 5],
            DU = pU[aU + 6],
            vU = pU[aU + 7],
            MU = pU[aU + 8],
            KU = pU[aU + 9],
            VU = UU.tally;
          switch (VU.frames++, VU.menuFrames += pU[aU + 10], VU.frozenFrames += pU[aU + 11], VU.locklessFrames += pU[aU + 12], VU.unpointedDrops += pU[aU + 13], VU.menuDrops += pU[aU + 14], VU.frozenDrops += pU[aU + 15], DU) {
            case hU.i.idle:
              return void VU.idle++;
            case hU.i.jM:
              return void VU.jM++;
            case hU.i.qB:
              return VU.lockSkips++, void(0 === XU && 0 === dU || UU.outlier(`lock skip dropped raw (${AU(XU)}, ${AU(dU)}) at ${nU(EU)} ms`))
          }
          VU.looked++, Number.isFinite(cU) && (VU.dtMin = Math.min(VU.dtMin, cU), VU.dtMax = Math.max(VU.dtMax, cU), VU.dtSum += cU, cU > 0 && (VU.peakRate = Math.max(VU.peakRate, Math.hypot(HU, sU) / cU))), VU.raw[0] += XU, VU.raw[1] += dU, 0 === XU && 0 === dU || VU.rawFrames++, VU.turned[0] += HU, VU.turned[1] += sU;
          const bU = Math.abs(XU) > KU || Math.abs(dU) > KU,
            CU = `raw (${AU(XU)}, ${AU(dU)}) over ${nU(cU)} ms, limit ${AU(KU)}, filter v (${vU.toFixed(3)}, ${MU.toFixed(3)}) px/ms, at ${nU(EU)} ms`;
          DU === hU.i.nB ? (VU.nB++, UU.outlier(`spike put right: ${CU} -> turned (${AU(HU)}, ${AU(sU)})`)) : bU ? (VU.pastLimit++, UU.outlier(`kept past limit: ${CU}`)) : cU > 50 && (VU.longFrames++, UU.remote || UU.outlier(`long frame: ${CU}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = UU => {
          this.pointerType = UU.pointerType, this.pointerMoved = "pointermove" === UU.type
        }, this.onMouseMove = UU => {
          var pU;
          const aU = null !== document.pointerLockElement;
          if (hU.l.mouseMove(UU, aU), !this.topicOn) return;
          const EU = this.tally,
            {
              movementX: cU,
              movementY: XU
            } = UU;
          EU.events++, EU.pointers.set(this.pointerType, (null !== (pU = EU.pointers.get(this.pointerType)) && void 0 !== pU ? pU : 0) + 1);
          const dU = Math.max(Math.abs(cU), Math.abs(XU));
          EU.eventMax = Math.max(EU.eventMax, dU), dU > 0 && ("touch" !== this.pointerType || this.pointerMoved) && EU.pointerMoves++, dU >= 200 && (EU.bigEvents++, this.eventOutlier(`big mousemove (${cU}, ${XU}) at ${nU(UU.timeStamp)} ms, lock ${aU?"held":"free"}`))
        }, this.onLockChange = () => {
          const UU = document.pointerLockElement;
          UU ? hU.l.lockGained() : hU.l.change(hU.c.lockLost), this.topicOn && (0, cU.h)("look", `pointer lock ${UU?`gained (${UU.tagName.toLowerCase()})`:"lost"} at ${nU(performance.now())} ms`)
        }, this.onLockError = () => {
          hU.l.change(hU.c.lockError), this.topicOn && (0, cU.h)("look", `pointer lock request failed at ${nU(performance.now())} ms`)
        }, this.onVisibility = () => {
          hU.l.change("hidden" === document.visibilityState ? hU.c.hidden : hU.c.visible), this.topicOn && (0, cU.h)("look", `page ${document.visibilityState} at ${nU(performance.now())} ms`)
        }, this.onFocus = () => {
          hU.l.change(hU.c.focus)
        }, this.onBlur = () => {
          hU.l.change(hU.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const UU = this.tally;
          if (this.tally = new MU, !UU.moved()) return;
          if (this.remote && !UU.hasEvent()) {
            const pU = performance.now();
            if (!UU.unlooked() || pU - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = pU
          }
          const pU = UU.looked > 0 ? UU.dtSum / UU.looked : NaN,
            aU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===hU.l.client?`, ${UU.jM} carried`:""})`, `dt avg ${nU(pU)} min ${nU(UU.dtMin)} max ${nU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${AU(UU.eventMax)} px, ${UU.bigEvents} big)`, `raw (${AU(UU.raw[0])}, ${AU(UU.raw[1])}) turned (${AU(UU.turned[0])}, ${AU(UU.turned[1])})`, `peak ${UU.peakRate.toFixed(2)} px/ms`, `put right ${UU.nB}, past limit ${UU.pastLimit}, lock skips ${UU.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          UU.dropped > 0 && aU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && aU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && aU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && aU.push(`${UU.lost} records lost`), UU.suppressed > 0 && aU.push(`${UU.suppressed} outlier lines not shown`), (0, cU.h)("look", `1s: ${aU.join("; ")}`);
          const EU = [];
          UU.events > 0 && EU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[pU,aU]=UU;return`${pU} ${aU}`})).join(", ")}`), "wasm" === hU.l.client && EU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unpointed ${UU.unpointedDrops}, menu ${UU.menuDrops}, frozen ${UU.frozenDrops}`), EU.length > 0 && (!this.remote || UU.inputWorthLogging()) && (0, cU.h)("look", `1s input: ${EU.join("; ")}`)
        }
      }
      start(UU, pU) {
        if (hU.l.start(UU, null !== document.pointerLockElement), this.takes = pU, this.topicOn) {
          const {
            screen: pU
          } = window;
          (0, cU.h)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${pU.width}x${pU.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, DU.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, cU.g)("look", (() => hU.l.dumpText()))
        }
      }
      outlier(UU) {
        const pU = this.tally;
        pU.outliers >= 20 ? pU.suppressed++ : (pU.outliers++, (0, cU.h)("look", UU))
      }
      eventOutlier(UU) {
        const pU = this.tally;
        pU.eventLines >= 10 ? pU.suppressed++ : (pU.eventLines++, (0, cU.h)("look", UU))
      }
      takeRecords() {
        if (null === this.takes) return;
        const UU = this.takes.look();
        if (UU.length >= vU) {
          this.counted(hU.c.stepsLost, UU[0]), this.counted(hU.c.droppedCopies, UU[1]);
          for (let pU = vU; pU + hU.e <= UU.length; pU += hU.e) this.record(UU, pU)
        }
        const pU = this.takes.cameraSets();
        if (pU.length >= EU.z) {
          this.counted(hU.c.cameraSetsLost, pU[0]);
          for (let UU = EU.z; UU + EU.B <= pU.length; UU += EU.B) hU.l.cameraSet(pU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(sU(pU, UU)))
        }
      }
      counted(UU, pU) {
        if (0 === pU) return;
        if (hU.l.change(UU, pU), !this.topicOn) return;
        const aU = this.tally;
        UU === hU.c.droppedCopies ? aU.dropped += pU : UU === hU.c.stepsLost ? aU.lost += pU : aU.cameraSetsLost += pU
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let VU = null;

    function bU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return VU ??= new KU, VU.start(UU, pU), VU.record
    }

    function CU() {
      var UU;
      null === (UU = VU) || void 0 === UU || UU.endTake()
    }
    async function rU(UU) {
      var pU;
      null === (pU = VU) || void 0 === pU || pU.takeRecords();
      const {
        clientHintsRead: EU,
        debugDeviceLines: cU
      } = await aU.e(38).then((() => aU(14410)));
      await EU, hU.l.save({
        ...UU,
        device: cU()
      })
    }
  },
  40150: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    const EU = new Set(["chunkBorders"])
  },
  43475: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => EU
    });
    const EU = 3,
      cU = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40435: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => hU
    });
    var EU = aU(2125),
      cU = aU(3828);

    function XU(UU) {
      var pU;
      return {
        ...cU.b.store,
        yaw: cU.b.store.yaw + (null !== (pU = EU.c[UU].previewYaw) && void 0 !== pU ? pU : 0)
      }
    }

    function dU(UU, pU) {
      UU instanceof Promise ? UU.then(pU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : pU(UU)
    }
    class HU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, dU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var pU;
        this.view = UU, null === (pU = this.opened) || void 0 === pU || pU.show(UU)
      }
      resize(UU, pU) {
        var aU;
        this.size = {
          width: UU,
          height: pU
        }, null === (aU = this.opened) || void 0 === aU || aU.resize(UU, pU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class sU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), dU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [pU, aU] of this.cosmetics) UU.setCosmetic(pU, aU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.sceneShown && UU.showScene(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, pU) {
        var aU;
        this.cosmetics.set(UU, pU), null === (aU = this.opened) || void 0 === aU || aU.setCosmetic(UU, pU)
      }
      setNametag(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setNametag(UU)
      }
      async untilNametagSet() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilNametagSet) || void 0 === pU ? void 0 : pU.call(UU))
      }
      playEmote(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.playEmote(UU)
      }
      setArmour(UU) {
        var pU;
        this.armour = UU, null === (pU = this.opened) || void 0 === pU || pU.setArmour(UU)
      }
      showScene(UU) {
        var pU;
        this.sceneShown = UU, null === (pU = this.opened) || void 0 === pU || pU.showScene(UU)
      }
      setParked(UU) {
        var pU;
        this.parked = UU, null === (pU = this.opened) || void 0 === pU || pU.setParked(UU)
      }
      setStill(UU) {
        var pU;
        this.still = UU, null === (pU = this.opened) || void 0 === pU || pU.setStill(UU)
      }
      setOrbit(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var pU;
        await this.ready, await (null === (pU = this.opened) || void 0 === pU ? void 0 : pU.untilDrawn(UU))
      }
      async untilShown() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU))
      }
      lastShown() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.lastShown()) && void 0 !== UU ? UU : null
      }
      drawWaitState() {
        var UU, pU, aU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (pU = (aU = this.opened).drawWaitState) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU || null === (aU = pU.cantDraw) || void 0 === aU ? void 0 : aU.call(pU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        this.size = aU, null === (UU = this.opened) || void 0 === UU || UU.resize(...aU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const hU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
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
      openMob(UU) {
        return new HU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new HU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new HU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      openCharacter(UU, pU) {
        return new sU(this.current().openCharacter(UU, pU))
      }
    }
  },
  45085: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      reportLowDroppedToClassic: () => nU,
      reportShaderPackCouldntRun: () => vU,
      reportShaderPackFailedInGame: () => AU,
      reportShaderPackSession: () => MU
    });
    var EU = aU(434),
      cU = aU(945),
      XU = aU(2044),
      dU = aU(2526),
      HU = aU(2056),
      sU = aU(43231),
      hU = aU(1274),
      DU = aU(43220);

    function vU(UU) {
      (0, dU.reportClientError)("matchmake_failed", UU, EU.l[EU.l.SHADER_PACK])
    }

    function AU() {
      vU("shaderPack:failedToCompile"), DU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: pU
          } = await aU.e(204).then((() => aU(11259)));
          await pU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: UU
          } = await Promise.resolve().then((() => aU(6617)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the shader pack preset", UU)
      }))
    }

    function nU() {
      vU("shaderPack:lowDroppedToClassic"), DU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: pU
          } = await aU.e(204).then((() => aU(11259)));
          await pU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: UU
          } = await Promise.resolve().then((() => aU(6617)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the Low WebGL2 dropped", UU)
      }))
    }
    async function MU(UU, pU) {
      var aU;
      const EU = null === (aU = await DU.shaderPackPage.preload()) || void 0 === aU ? void 0 : aU.listing,
        dU = (0, sU.e)();
      EU && null !== dU && await HU.e.reportShaderPackSession(UU, {
        packId: EU.packId,
        sourceHash: EU.sourceHash,
        game: (0, XU.f)(pU, cU.P, "other"),
        playSessionId: dU,
        visitSessionId: (0, hU.l)()
      })
    }
  },
  43280: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => XU
    });
    let EU = [];

    function cU(UU) {
      EU.push(UU)
    }

    function XU() {
      for (let pU = 0; pU < EU.length; pU++) try {
        EU[pU]()
      } catch (UU) {
        console.error("Error in a game reset callback:", UU)
      }
      EU = []
    }
  },
  14056: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      g: () => dU,
      k: () => HU,
      l: () => XU
    });
    let EU = Promise.resolve(),
      cU = !1;

    function XU(UU) {
      EU = UU, cU = !1;
      const pU = () => {
        EU === UU && (cU = !1)
      };
      UU.then(pU, pU)
    }

    function dU() {
      return EU
    }

    function HU() {
      cU = !0
    }

    function sU() {
      return cU
    }
  },
  43242: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => dU,
      i: () => sU,
      k: () => hU
    });
    let EU = 0;
    const cU = new Set;

    function XU() {
      for (const UU of [...cU]) UU()
    }

    function dU(UU) {
      let pU = !0;
      EU++, 1 === EU && XU();
      const aU = () => {
        pU && (pU = !1, null === UU || void 0 === UU || UU.removeEventListener("abort", aU), EU--, 0 === EU && XU())
      };
      return null !== UU && void 0 !== UU && UU.aborted ? aU() : null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
        once: !0
      }), aU
    }

    function HU(UU, pU) {
      const aU = dU(pU);
      return UU.then(aU, aU), UU
    }

    function sU() {
      return EU > 0
    }

    function hU(UU) {
      return cU.add(UU), () => {
        cU.delete(UU)
      }
    }
  },
  43236: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      g: () => XU
    });
    var EU = aU(43242);
    let cU = 0;

    function XU(UU) {
      cU++;
      const pU = (0, EU.f)(),
        aU = () => {
          pU(), cU--
        };
      return UU.then(aU, aU), UU
    }

    function dU() {
      return cU > 0
    }
  },
  43218: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      g: () => XU
    });
    const EU = 2;

    function cU(UU) {
      var pU;
      return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== pU ? pU : "")
    }

    function XU() {
      return cU(navigator.connection)
    }

    function dU(UU, pU, aU) {
      return void 0 !== UU && cU(UU) && "cellular" !== UU.type && (aU || void 0 !== pU && pU > 0 && pU <= EU)
    }

    function HU(UU) {
      return dU(navigator.connection, navigator.hardwareConcurrency, UU)
    }
  },
  11416: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU(UU) {
      return null !== EU && EU(UU)
    }
  },
  45089: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      g: () => DU
    });
    var EU = aU(951),
      cU = aU(2437),
      XU = aU(1572),
      dU = aU(14022);
    const HU = [250, 500, 1e3, 2e3, 1250],
      sU = 406;

    function hU(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const {
        code: pU,
        message: aU
      } = UU, cU = EU.c.duplicateLobbyNameError;
      return (pU === cU.code || pU === sU) && (aU === cU.text || aU === cU.text + EU.h)
    }
    async function DU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU.b;
      for (let cU = 0;; cU++) {
        let dU;
        (0, XU.w)(pU);
        try {
          return await UU()
        } catch (EU) {
          if (dU = HU[cU], void 0 === dU || !hU(EU)) throw EU
        }
        await aU(dU, pU)
      }
    }
    const vU = new Set([EU.c.duplicateLobbyNameError.code, EU.c.lobbyCantBeCreated.code, EU.c.roomDisposedEarlyError.code, EU.c.roomDisposedLateError.code, EU.c.serverRoomLimitReached.code]);

    function AU(UU) {
      if (hU(UU)) return !0;
      const pU = (0, dU.g)(UU);
      return "number" === typeof pU && vU.has(pU)
    }
  },
  45175: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(996),
      cU = aU(106);
    const XU = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function dU() {
      return "undefined" !== typeof window && (UU = (0, cU.isMobile)(), pU = (0, EU.e)(), UU && null !== pU && XU.has(pU));
      var UU, pU
    }
  },
  14017: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      d: () => hU
    });
    var EU = aU(153);

    function cU(UU) {
      if (!UU.startsWith("{")) return UU;
      let pU;
      try {
        pU = JSON.parse(UU)
      } catch {
        return UU
      }
      return XU(pU) ? pU : UU
    }

    function XU(UU) {
      if (null === (0, EU.Id)(UU)) return !1;
      const {
        params: pU
      } = UU;
      return void 0 === pU || "object" === typeof pU && null !== pU && Object.values(pU).every((UU => "string" === typeof UU))
    }
    var dU = aU(1609),
      HU = aU(1628);

    function sU(UU) {
      return (0, dU.G)(HU.f.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
    }

    function hU(UU) {
      const pU = cU(UU);
      return "string" === typeof pU ? pU : sU(pU)
    }

    function DU(UU) {
      const pU = cU(UU);
      return "string" === typeof pU ? pU : sU({
        translationKey: "moderation:kicked",
        params: {
          reason: sU(pU)
        }
      })
    }
  },
  43288: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => sU,
      d: () => DU,
      f: () => hU
    });
    var EU = aU(467),
      cU = aU(871),
      XU = aU(43);

    function dU() {
      XU.g.setItem(EU.jc, XU.g.getItem(EU.jc) + 1), (0, cU.is99NightsCrazyGamesBundle)() && XU.g.setItem(EU.ic, XU.g.getItem(EU.ic) + 1)
    }
    const HU = "numReplayPages";

    function sU() {
      XU.g.setItem(HU, XU.g.getItem(HU) + 1)
    }

    function hU() {
      XU.g.setItem(HU, XU.g.getItem(HU) - 1)
    }

    function DU() {
      return XU.g.getItem(EU.jc) - XU.g.getItem(HU)
    }
  },
  43224: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => PU,
      f: () => IU
    });
    var EU = aU(144),
      cU = aU(139),
      XU = aU(1064),
      dU = aU(3977),
      HU = aU(463),
      sU = aU(4793),
      hU = aU(153),
      DU = aU(473),
      vU = aU(2597),
      AU = aU(1722),
      nU = aU(7792),
      MU = aU(106),
      KU = aU(871),
      VU = aU(2485),
      bU = aU(823),
      CU = aU(43231),
      rU = aU(43),
      TU = aU(1274),
      fU = aU(2252),
      WU = aU(1068),
      qU = aU(42784),
      lU = aU(1846),
      RU = aU(7368),
      FU = aU(2338);

    function PU() {
      var UU, pU;
      return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (pU = navigator.language) && void 0 !== pU ? pU : "none"], "En-Gb"]
    }

    function IU(UU, pU, aU, IU, ZU) {
      const xU = (0, EU.i)(pU) ? (0, EU.s)(pU) : null,
        zU = UU.isLoggedIn() && void 0 !== (0, cU.c)(XU.n, KU.siteUsed) ? (0, WU.e)() : null,
        {
          review: BU
        } = (0, lU.b)(),
        uU = {
          cookies: (0, VU.getAllCookiesForGameNameWithVariation)(pU),
          isMobile: (0, MU.isMobile)(),
          isUsingCustomGameTexturePack: null !== xU && ZU(xU),
          generalCookies: {
            joinDiscord: !!rU.g.getItem("DiscordPressed"),
            newGo: nU.b,
            ...(0, fU.e)(UU.getMetricsCookies()),
            trafficCode: IU,
            compliance: MU.compliance,
            [dU.c]: String(!(0, RU.c)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, MU.getBrowserName)(),
            version: (0, MU.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, MU.getPlatformType)(),
            deviceType: (0, bU.c)()
          },
          isLoggedIn: UU.isLoggedIn(),
          lobbyName: aU,
          languages: PU(),
          version: HU.b,
          siteUsed: KU.siteUsed,
          subsiteUsed: KU.subsiteUsed,
          playSessionId: (0, CU.g)(pU),
          visitSessionId: (0, TU.l)(),
          clientReason: vU.n.reason,
          budgetBasis: (0, qU.j)(),
          utcOffsetMinutes: (0, sU.h)(),
          inputClass: (0, FU.e)(),
          ...null !== AU.u && {
            diagClaim: AU.u.claimId
          },
          ...null !== zU && {
            webGpuLoss: zU
          },
          ...null !== BU && {
            review: BU
          }
        };
      return null !== xU && (0, hU.Ic)(xU) ? (uU.lobbyName = (0, EU.e)(xU, (0, EU.p)(pU), aU), {
        roomName: `classic_${DU.f}`,
        joinOptions: uU
      }) : {
        roomName: pU,
        joinOptions: uU
      }
    }
  },
  10423: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => AU,
      e: () => nU,
      i: () => VU
    });
    var EU = aU(10437),
      cU = aU(1690),
      XU = aU(1572),
      dU = aU(1566),
      HU = aU(10426),
      sU = aU(10432),
      hU = aU(1182);
    const DU = 1e3,
      vU = 3e4,
      AU = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");

    function nU(UU) {
      const pU = new AbortController,
        aU = () => {
          (0, XU.f)(UU) === AU && pU.abort()
        };
      return aU(), null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
        once: !0
      }), pU.signal
    }
    class MU {
      constructor(UU) {
        this.deps = UU, this.country = null
      }
      isOn() {
        return this.deps.isOn(this.country)
      }
      async silentAddress(UU, pU) {
        const aU = this.deps.seats.answered;
        if (!await this.deps.seats.whenSlow(pU) || !this.isOn()) return null;
        const EU = UU();
        if (null === EU) return null;
        const cU = new XU.d(pU),
          dU = () => {
            cU.controller.abort()
          },
          HU = this.deps.onPage("hidden", dU),
          sU = new Promise((UU => {
            cU.signal.addEventListener("abort", (() => {
              UU(null)
            }), {
              once: !0
            })
          })),
          hU = () => !cU.signal.aborted && this.deps.seats.answered === aU && UU() === EU;
        try {
          return hU() ? await Promise.race([this.watch(EU, hU, dU, cU.signal), sU]) : null
        } finally {
          HU(), cU.unfollow(), dU()
        }
      }
      async watch(UU, pU, aU, cU) {
        let XU = this.askOwn(UU, 0, cU);
        if (XU.ended.then((async pU => {
            let {
              answered: EU
            } = pU;
            EU ? aU() : cU.aborted || (XU = this.askOwn(UU, HU.w, cU), (await XU.ended).answered && aU())
          })), await this.deps.wait(HU.d - HU.s, cU), !pU()) return null;
        const [dU, hU] = await Promise.all([this.deps.probe((0, sU.h)((0, EU.c)(UU)), (HU.r - HU.s) / HU.n), this.deps.isOnNow(this.country)]);
        if ("ours" !== dU.answer || !hU) return null;
        const DU = Math.max(HU.m - HU.s, HU.n * dU.ms),
          vU = () => XU.askedAfterMs + DU - XU.sinceAsked.elapsedMs();
        for (; vU() > 0 && !cU.aborted;) await this.deps.wait(vU(), cU);
        return await this.deps.wait(HU.g, cU), pU() ? {
          host: UU,
          aliasMs: dU.ms,
          later: this.later(UU, XU.ended)
        } : null
      }
      askOwn(UU, pU, aU) {
        const EU = new hU.b(pU + HU.x, (() => {}));
        return {
          askedAfterMs: pU,
          sinceAsked: EU,
          ended: (async () => {
            if (pU > 0 && (await this.deps.wait(pU, aU), aU.aborted)) return EU.stop(), {
              answered: !1,
              ranOut: !1
            };
            const cU = await this.ask(UU, HU.x);
            return cU.answered && EU.stop(), cU
          })()
        }
      }
      async later(UU, pU) {
        let aU = pU;
        for (;;) {
          let pU = !1;
          const EU = this.deps.onPage("hidden", (() => {
              pU = !0
            })),
            cU = await this.lateAnswer(UU, aU);
          if (EU(), "answered" === cU || !pU) return cU;
          await this.shown(), aU = this.ask(UU, HU.x)
        }
      }
      async lateAnswer(UU, pU) {
        const aU = await pU;
        if (aU.answered) return "answered";
        const cU = await this.deps.probe((0, sU.h)((0, EU.c)(UU)), HU.i);
        return (await this.ask(UU, aU.ranOut ? HU.i : HU.x)).answered ? "answered" : "ours" === cU.answer ? "silent" : "unknown"
      }
      async shown() {
        let UU = () => {};
        await new Promise((pU => {
          UU = this.deps.onPage("shown", pU)
        })), UU()
      }
      async ask(UU, pU) {
        const aU = performance.now(),
          EU = "none" !== (await this.deps.probe((0, sU.h)(UU), pU)).answer;
        return {
          answered: EU,
          ranOut: !EU && performance.now() - aU >= pU
        }
      }
    }

    function KU(UU, pU) {
      const aU = () => {
        (0, hU.j)() === ("hidden" === UU) && pU()
      };
      return aU(), document.addEventListener("visibilitychange", aU), () => {
        document.removeEventListener("visibilitychange", aU)
      }
    }

    function VU() {
      return new MU({
        isOn: UU => !0 === (0, dU.j)(cU.m, {
          country: UU
        }),
        isOnNow: async UU => {
          const pU = {
            maxAgeMs: vU,
            timeoutMs: DU,
            country: UU
          };
          return !0 === await (0, dU.v)(cU.m, pU)
        },
        probe: sU.d,
        seats: HU.F,
        wait: hU.k,
        onPage: KU
      })
    }
  },
  13930: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      g: () => cU
    });
    let EU = null;

    function cU() {
      EU = performance.now()
    }

    function XU() {
      return EU
    }
  },
  40249: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      e: () => XU,
      i: () => dU
    });
    var EU = aU(40100);
    let cU = null;

    function XU(UU) {
      cU = null === UU ? null : {
        ...UU
      }
    }

    function dU(UU) {
      return null === cU ? UU : {
        horizontal: Math.min(UU.horizontal, cU.horizontal),
        vertical: Math.min(UU.vertical, cU.vertical)
      }
    }

    function HU(UU) {
      const [pU, aU] = (0, EU.b)(UU);
      return null === cU ? [pU, aU] : [Math.max(UU[0], Math.min(pU, cU.horizontal)), Math.max(UU[1], Math.min(aU, cU.vertical))]
    }
  },
  10432: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      h: () => XU
    });
    var EU = aU(10437),
      cU = aU(1572);

    function XU(UU) {
      return `https://${UU}/version`
    }
    async function dU(UU, pU) {
      const aU = performance.now(),
        EU = await (0, cU.p)(UU, {
          cache: "no-store"
        }, pU, (async UU => {
          const pU = Math.round(performance.now() - aU);
          return {
            answer: await HU(UU),
            ms: pU
          }
        }));
      return null !== EU && void 0 !== EU ? EU : {
        answer: "none",
        ms: 0
      }
    }
    async function HU(UU) {
      if (!UU.ok) {
        const pU = await UU.text().catch((() => ""));
        return 403 === UU.status && pU === EU.b ? "ipv6Refused" : "other"
      }
      const pU = await UU.json().catch((() => null));
      return "object" === typeof pU && null !== pU && Number.isFinite(pU.version) ? "ours" : "other"
    }
  },
  8660: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => fU,
      C: () => FU,
      F: () => PU,
      H: () => IU,
      J: () => CU,
      M: () => dU,
      Q: () => HU,
      U: () => RU,
      e: () => lU,
      g: () => TU,
      k: () => xU,
      m: () => ZU,
      q: () => bU,
      u: () => WU,
      w: () => rU
    });
    var EU = aU(8662);
    const cU = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let XU = cU;

    function dU(UU) {
      XU = null !== UU && void 0 !== UU ? UU : cU
    }

    function HU() {
      return XU
    }
    const sU = new Set,
      hU = new Set;
    let DU = -1;
    const vU = new Set,
      AU = new Set;
    let nU = 0,
      MU = 0;
    const KU = new Set,
      VU = new Set;

    function bU(UU) {
      return sU.add(UU), () => {
        sU.delete(UU)
      }
    }

    function CU(UU, pU) {
      for (const EU of sU) try {
        EU(UU)
      } catch (aU) {
        pU(aU)
      }
    }

    function rU(UU) {
      return hU.add(UU), () => {
        hU.delete(UU)
      }
    }

    function TU(UU, pU) {
      const aU = DU < 0 ? 0 : UU - DU;
      DU = UU;
      for (const cU of hU) try {
        cU(aU)
      } catch (EU) {
        pU(EU)
      }
    }

    function fU(UU) {
      return vU.add(UU), () => {
        vU.delete(UU)
      }
    }

    function WU(UU) {
      return AU.add(UU), () => {
        AU.delete(UU)
      }
    }
    let qU = 0;

    function lU(UU) {
      qU += UU
    }

    function RU() {
      const UU = qU;
      return qU = 0, UU
    }

    function FU(UU) {
      return KU.add(UU), () => {
        KU.delete(UU)
      }
    }

    function PU(UU) {
      return VU.add(UU), () => {
        VU.delete(UU)
      }
    }

    function IU() {
      nU = 0, MU = 0, DU = -1
    }

    function ZU(UU, pU) {
      if ("paced" === UU) return MU += pU, null;
      if ("drawn" !== UU && "skipped" !== UU) return null;
      const aU = pU + MU;
      return MU = 0, aU
    }

    function xU(UU, pU, aU, cU) {
      const XU = (0, EU.i)(pU),
        dU = UU > 0 ? performance.now() : 0;
      for (let EU = 0; EU < UU; EU++)
        for (const UU of KU) try {
          UU()
        } catch (HU) {
          cU(HU)
        }
      if (UU > 0 && lU(performance.now() - dU), null !== aU) {
        for (const UU of vU) try {
          UU(aU)
        } catch (HU) {
          cU(HU)
        }
        nU += aU
      }
      if ("drawn" === pU) {
        const UU = nU;
        nU = 0;
        for (const pU of AU) try {
          pU(UU)
        } catch (HU) {
          cU(HU)
        }
      }
      for (const EU of VU) try {
        EU(UU, XU)
      } catch (HU) {
        cU(HU)
      }
    }
  },
  43489: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      f: () => XU
    });
    var EU = aU(42730);
    let cU = null;

    function XU(UU) {
      cU = UU
    }

    function dU() {
      const UU = cU;
      if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.pL)) return null;
      if ((0, EU.i)(UU)) return !1;
      try {
        return UU.pL()
      } catch (pU) {
        return (0, EU.l)(UU, pU), !1
      }
    }
  },
  8684: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      f: () => XU,
      j: () => dU,
      m: () => EU,
      n: () => HU
    });
    const EU = {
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
      cU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      XU = {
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
      dU = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      HU = [16]
  },
  45e3: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      e: () => XU,
      g: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU(UU) {
      EU === UU && (EU = null)
    }

    function dU() {
      var UU;
      null === (UU = EU) || void 0 === UU || UU()
    }
  },
  44814: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(5061),
      cU = aU(5065);

    function XU() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function dU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU;
      (0, cU.v)(EU.f.PointerLock, EU.g.Releasing, 0, 0, 0), UU()
    }
  },
  43353: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => nU,
      g: () => AU,
      i: () => KU,
      l: () => TU,
      o: () => vU
    });
    var EU = aU(28),
      cU = aU(5061),
      XU = aU(5065),
      dU = aU(5072),
      HU = aU(5271),
      sU = aU(31);
    let hU = !1;
    const DU = [0, 0];

    function vU(UU, pU) {
      if (hU = 0 !== UU || 0 !== pU, (0, dU.d)() && hU) return !1;
      const aU = (0, XU.v)(cU.f.Joystick, 0, UU, pU, 0);
      return aU && (DU[0] = UU, DU[1] = pU), aU
    }

    function AU() {
      return hU
    }
    const nU = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function MU(UU) {
      return UU.classList.contains("TouchKeyHit") && VU() ? null : UU.firstElementChild
    }

    function KU(UU) {
      return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
        whole: !VU(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: bU(MU(UU))
      }
    }

    function VU() {
      return document.documentElement.classList.contains(HU.m)
    }

    function bU(UU) {
      return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
        width: UU.offsetWidth,
        height: UU.offsetHeight
      }
    }

    function CU(UU, pU) {
      const aU = UU => Math.min(65535, Math.round(4 * UU));
      return (aU(UU) | aU(pU) << 16) >>> 0
    }

    function rU(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2,
        radius: Math.min(UU.width, UU.height) / 2
      }
    }
    const TU = new class {
      constructor(UU) {
        this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        pU ? this.elements.set(UU, {
          element: pU,
          hidden: aU
        }) : this.elements.delete(UU), this.measureOne(UU)
      }
      measure() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = UU.left, this.canvasTop = UU.top;
        for (const pU of this.elements.keys()) this.measureOne(pU)
      }
      hitZone(UU, pU) {
        let aU = null,
          EU = 1;
        for (const cU of this.elements.keys()) {
          const XU = this.shown(cU);
          if (!XU) continue;
          const {
            rect: dU,
            element: HU
          } = XU, sU = rU(dU), hU = Math.max(0, dU.width / 2 - sU.radius), DU = Math.max(0, dU.height / 2 - sU.radius), vU = Math.max(0, Math.abs(UU - sU.x) - hU), AU = Math.max(0, Math.abs(pU - sU.y) - DU), nU = HU.firstElementChild;
          let KU = Math.hypot(vU, AU) / sU.radius;
          const VU = bU(MU(HU));
          VU && (KU = Math.min(KU, Math.max(2 * Math.abs(UU - sU.x) / VU.width, 2 * Math.abs(pU - sU.y) / VU.height))), KU < EU && (aU = {
            code: cU,
            element: HU,
            key: nU,
            ...sU
          }, EU = KU)
        }
        return aU
      }
      measureOne(UU) {
        const pU = this.shown(UU);
        if (!pU) return void this.write(cU.f.TouchZone, UU, 0, 0, 0);
        const {
          rect: aU,
          element: EU
        } = pU, XU = rU(aU);
        this.write(cU.f.TouchZone, UU, XU.x - this.canvasLeft, XU.y - this.canvasTop, CU(aU.width, aU.height));
        const dU = bU(MU(EU));
        this.write(cU.f.TouchZone, 256 | UU, 0, 0, dU ? CU(dU.width, dU.height) : 0)
      }
      shown(UU) {
        const pU = this.elements.get(UU),
          aU = EU.e.get("worldPanelHud");
        if (!pU || pU.hidden || "none" === aU) return null;
        const cU = pU.element.getBoundingClientRect();
        return cU.width <= 0 || cU.height <= 0 ? null : {
          rect: cU,
          element: pU.element
        }
      }
    }(XU.v);
    (0, sU.o)(HU.c, (() => {
      TU.measure()
    }))
  },
  8477: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => dU,
      i: () => hU
    });
    var EU = aU(5061),
      cU = aU(5065);
    const XU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function dU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !XU.has(UU.type))
    }

    function HU(UU) {
      let pU = null;
      const aU = aU => {
          const cU = dU(aU);
          cU !== pU && (pU = cU, UU(EU.f.UiCapture, EU.s.Keyboard, 0, 0, cU ? EU.s.Keyboard : 0))
        },
        cU = UU => {
          aU(UU.target)
        },
        XU = UU => {
          aU(UU.relatedTarget)
        },
        HU = () => {
          aU(document.activeElement)
        },
        sU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", cU, sU), document.addEventListener("focusout", XU, sU), document.addEventListener("keydown", HU, sU), aU(document.activeElement), () => {
        document.removeEventListener("focusin", cU, sU), document.removeEventListener("focusout", XU, sU), document.removeEventListener("keydown", HU, sU)
      }
    }
    const sU = new Map;

    function hU(UU, pU) {
      var aU;
      let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      sU.set(EU, (null !== (aU = sU.get(EU)) && void 0 !== aU ? aU : 0) & ~UU | pU & UU);
      let XU = 0;
      for (const cU of sU.values()) XU |= cU;
      return (0, cU.B)(UU, XU & UU)
    }
  },
  45099: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => TU,
      h: () => fU
    });
    var EU = aU(45101),
      cU = aU(2426),
      XU = aU(951),
      dU = aU(2395),
      HU = aU(2595),
      sU = aU(1577),
      hU = aU(871),
      DU = aU(1484);

    function vU(UU) {
      return dU.appBridge.supports("appCheck") && UU.isLoggedIn() && !UU.hasTriedAppAttestation()
    }

    function AU(UU) {
      return "object" === typeof UU && null !== UU && UU.code === XU.c.VpnIp.code
    }
    async function nU(UU, pU) {
      const {
        "3PSIDMCPP": aU
      } = await (0, DU.postJsonWithMetricsCookiesAndJsonResponse)(`${sU.clientSideServerUrls.indexUrl}/index/app-attestation`, pU, {
        retries: 0
      }, UU.getMetricsCookies());
      UU.setAppAttestedAuthJwt(aU)
    }
    async function MU(UU) {
      try {
        return await nU(UU, {
          trafficCode: await UU.getTrafficCode()
        }), !0
      } catch (pU) {
        return console.log("The traffic code didn't attest the app; asking it for a token:", pU), !1
      }
    }
    async function KU(UU) {
      if ("mobileAndroid" === hU.siteUsed && await MU(UU)) return !0;
      try {
        const {
          token: pU
        } = await (0, HU.b)();
        return await nU(UU, {
          appCheckToken: pU
        }), !0
      } catch (pU) {
        return pU instanceof cU.e && "failed" === pU.code ? (console.warn("The app couldn't get an App Check token:", pU), UU.markAppAttestationTried()) : console.error("Failed to attest the app:", pU), !1
      }
    }
    async function VU(UU, pU) {
      return AU(pU) && vU(UU) && await KU(UU)
    }
    var bU = aU(43224),
      CU = aU(42715),
      rU = aU(10439);
    const TU = EU.b.timeForPlayerToConnect - 1e4;
    async function fU(UU, pU, aU, EU) {
      let cU;
      try {
        cU = await UU.getTrafficCode()
      } catch (DU) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", DU), new rU.z(DU)
      }
      const {
        gameNameWithVariation: XU,
        lobbyName: dU
      } = pU, HU = () => {
        const pU = (0, bU.f)(UU, XU, dU, cU, (UU => {
          var pU;
          return null !== (pU = null === aU || void 0 === aU ? void 0 : aU.isUsingCustomGameTexturePack(UU)) && void 0 !== pU && pU
        }));
        pU.joinOptions.wasmClient = !0;
        const HU = (0, CU.O)();
        return null !== HU && (pU.joinOptions.renderBackend = HU), pU.joinOptions.joinAdHold = EU, pU
      }, {
        roomName: sU,
        joinOptions: hU
      } = HU();
      return {
        endpoint: pU.endpoint,
        roomName: sU,
        joinOptions: hU,
        session: {
          gameNameWithVariation: XU,
          lobbyName: dU,
          playerDbId: UU.whamm
        },
        optionsAfterRefusal: async pU => await VU(UU, pU) ? HU().joinOptions : null
      }
    }
  },
  45287: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      g: () => AU,
      i: () => vU,
      m: () => nU
    });
    var EU = aU(6790),
      cU = aU(40249),
      XU = aU(6760),
      dU = aU(45168),
      HU = aU(42982);
    let sU = null,
      hU = null,
      DU = null;

    function vU(UU) {
      sU = UU, hU = null
    }

    function AU() {
      var UU, pU;
      return null !== (UU = null === (pU = sU) || void 0 === pU ? void 0 : pU.footprint()) && void 0 !== UU ? UU : null
    }

    function nU() {
      var UU;
      sU = null, hU = null, null === (UU = DU) || void 0 === UU || UU.sessionStopped()
    }

    function MU() {
      return DU ??= new HU.b((0, XU.j)(), {
        gc: () => {
          const UU = (0, EU.c)();
          return null === UU ? null : {
            full30s: UU.fullGcs30s(),
            high: null !== UU.highEpisode()
          }
        },
        resetBaseline: () => {
          hU = null
        },
        markBaseline: () => {
          hU ??= AU()
        },
        headroomBytes: () => {
          const UU = AU();
          return null === UU || null === hU ? null : hU + (0, XU.h)() - UU
        },
        sheds: () => {
          var UU, pU;
          return null !== (UU = null === (pU = sU) || void 0 === pU ? void 0 : pU.sheds()) && void 0 !== UU ? UU : 0
        },
        reachable: cU.i
      }, {
        now: () => performance.now(),
        after: (UU, pU) => {
          const aU = setTimeout(pU, UU);
          return () => {
            clearTimeout(aU)
          }
        }
      }, (() => {
        const UU = (0, dU.f)();
        null !== UU && (0, dU.n)(UU)
      }), (UU => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${UU}`)
      })), DU
    }
  },
  8923: (UU, pU, aU) => {
    function EU(UU, pU) {
      return dU(UU, pU)
    }

    function cU(UU, pU) {
      return dU(XU(UU), XU(pU))
    }

    function XU(UU) {
      var pU, aU, EU, cU, XU;
      return {
        textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
        modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
        skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
        customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
      }
    }

    function dU(UU, pU) {
      if (UU === pU) return !0;
      if ("object" !== typeof UU || "object" !== typeof pU || null === UU || null === pU || Array.isArray(UU) !== Array.isArray(pU)) return !1;
      const aU = UU,
        EU = pU,
        cU = Object.keys(aU);
      return cU.length === Object.keys(EU).length && cU.every((UU => Object.prototype.hasOwnProperty.call(EU, UU) && dU(aU[UU], EU[UU])))
    }
    aU.d(pU, {
      d: () => cU,
      g: () => EU
    })
  },
  45160: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => lU,
      i: () => PU,
      j: () => RU,
      l: () => rU,
      o: () => CU
    });
    var EU = aU(10437),
      cU = aU(1715),
      XU = aU(2437),
      dU = aU(1572),
      HU = aU(45089),
      sU = aU(10426),
      hU = aU(42946),
      DU = aU(10439),
      vU = aU(851);

    function AU(UU) {
      return (0, EU.j)(new URL(UU).hostname) ? "no_cookies" === vU.b.seat_no_cookies_v1 ? {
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
    const nU = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      MU = 3,
      KU = [500, 1500];

    function VU(UU) {
      const pU = new URL(UU);
      return {
        secure: "https:" === pU.protocol || "wss:" === pU.protocol,
        host: pU.host,
        pathname: pU.pathname.replace(/\/+$/, ""),
        search: pU.searchParams.toString()
      }
    }

    function bU(UU, pU, aU) {
      const {
        secure: EU,
        host: cU,
        pathname: XU,
        search: dU
      } = VU(UU);
      return `${EU?"https":"http"}://${cU}${XU}/matchmake/${pU}/${encodeURIComponent(aU)}${dU?`?${dU}`:""}`
    }

    function CU(UU, pU) {
      var aU;
      const EU = null !== (aU = pU.protocol) && void 0 !== aU ? aU : "ws";
      if ("ws" !== EU) throw new Error(`seat reservation asks for the ${EU} transport`);
      const {
        secure: cU,
        host: XU,
        pathname: dU,
        search: HU
      } = VU(UU), sU = new URLSearchParams(HU);
      sU.append("sessionId", pU.sessionId), pU.reconnectionToken && sU.append("reconnectionToken", pU.reconnectionToken);
      return `${cU?"wss":"ws"}://${pU.room.publicAddress||`${XU}${dU}`}/${pU.room.processId}/${pU.room.roomId}?${sU.toString()}`
    }
    async function rU(UU, pU, aU) {
      var EU;
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const hU = null !== (EU = cU.sleep) && void 0 !== EU ? EU : XU.b,
        DU = new dU.d(cU.signal),
        vU = new sU.A((() => {
          (0, dU.i)(DU.controller, new sU.D("seat"))
        }), "seat"),
        {
          signal: AU
        } = DU;
      try {
        const EU = await (0, HU.g)((() => TU(UU, pU, aU, {
          ...cU,
          signal: AU,
          sleep: hU,
          onHeard: () => {
            vU.heard()
          }
        })), AU, hU);
        return vU.answered(), EU
      } finally {
        vU.stop(), DU.unfollow()
      }
    }
    async function TU(UU, pU, aU, EU) {
      var XU;
      const {
        signal: HU,
        sleep: sU
      } = EU, hU = bU(UU, "joinOrCreate", pU), vU = JSON.stringify(aU), {
        credentials: nU,
        path: VU
      } = AU(UU);
      let CU = null;
      for (let AU = 0; AU < MU; AU++) {
        var rU;
        if (AU > 0) await sU(null !== (rU = KU[AU - 1]) && void 0 !== rU ? rU : 1500, HU);
        let UU;
        (0, dU.w)(HU), (0, cU.kb)("wasm_seat_asked", performance.now(), VU);
        try {
          UU = await WU(hU, vU, nU, EU)
        } catch (TU) {
          (0, dU.w)(HU), CU = fU(TU);
          continue
        }
        const {
          response: pU,
          answer: aU,
          refusal: XU,
          lost: MU
        } = UU;
        if (null === MU) {
          if (null !== XU) throw qU(XU, aU);
          if (pU.ok && null !== aU && ZU(aU)) return (0, cU.kb)("wasm_seat_answered", performance.now(), VU), aU;
          CU = new DU.w(`seat request answered HTTP ${pU.status}${null===aU?" without JSON":" without a seat"}`, !1, void 0, pU.status)
        } else CU = fU(MU.error)
      }
      throw null !== (XU = CU) && void 0 !== XU ? XU : new DU.w("seat request made no attempt", !1)
    }

    function fU(UU) {
      return new DU.w(UU instanceof Error ? UU.message : String(UU), !0, UU)
    }
    async function WU(UU, pU, aU, EU) {
      var cU, XU;
      const {
        signal: HU
      } = EU, sU = null !== (cU = EU.fetch) && void 0 !== cU ? cU : fetch, hU = await sU(UU, {
        method: "POST",
        headers: {
          ...nU,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: pU,
        credentials: aU,
        signal: HU
      });
      null === (XU = EU.onHeard) || void 0 === XU || XU.call(EU);
      const {
        answer: DU,
        lost: vU
      } = await IU(hU), AU = null !== DU && "string" === typeof DU.error ? DU.error : null;
      var MU;
      null !== AU && (null === (MU = EU.onRefusal) || void 0 === MU || MU.call(EU));
      return (0, dU.w)(HU), {
        response: hU,
        answer: DU,
        refusal: AU,
        lost: vU
      }
    }

    function qU(UU, pU) {
      return new DU.q(UU, "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.code) ? pU.code : 0, (0, hU.k)(UU).text)
    }
    class lU extends Error {
      constructor(UU, pU, aU) {
        super(UU), this.code = pU, this.fromMatchmaker = aU, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function RU(UU, pU, aU) {
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: XU,
        answer: dU,
        refusal: HU,
        lost: sU
      } = await WU(bU(UU, "reconnect", pU), JSON.stringify({
        reconnectionToken: aU
      }), !0 === cU.sharesQuestionConnection && (0, EU.j)(VU(UU).host) ? "omit" : "include", cU);
      if (null !== sU) throw sU.error;
      if (!XU.ok) {
        const UU = null !== dU && "number" === typeof dU.code && 0 !== dU.code ? dU.code : null;
        throw new lU(`the seat's reconnect was refused: ${null!==HU&&void 0!==HU?HU:`HTTP ${XU.status}`}`, null !== UU && void 0 !== UU ? UU : XU.status, null !== UU)
      }
      if (null !== HU) throw qU(HU, dU);
      if (null === dU || !ZU(dU)) throw new Error("the seat's reconnect answered " + (null === dU ? "without JSON" : "without a seat"));
      return {
        ...dU,
        reconnectionToken: aU
      }
    }
    const FU = 10;

    function PU(UU) {
      if (UU.byteLength < 2 || UU[0] !== FU) return null;
      const pU = 2 + UU[1];
      return pU > UU.byteLength ? null : (new TextDecoder).decode(UU.subarray(2, pU))
    }
    async function IU(UU) {
      try {
        const pU = await UU.json();
        return {
          answer: "object" === typeof pU && null !== pU ? pU : null,
          lost: null
        }
      } catch (pU) {
        return {
          answer: null,
          lost: pU instanceof SyntaxError ? null : {
            error: pU
          }
        }
      }
    }

    function ZU(UU) {
      const pU = UU.room;
      return "string" === typeof UU.sessionId && "object" === typeof pU && null !== pU && "string" === typeof pU.roomId && "string" === typeof pU.processId && "string" === typeof pU.name
    }
  },
  8919: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => HU
    });
    var EU = aU(3255),
      cU = aU(8923);
    let XU = null;

    function dU(UU) {
      XU = {
        pack: UU.metaData.id === EU.e ? null : UU
      }
    }

    function HU(UU) {
      return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
    }
  },
  42582: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  45303: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      f: () => EU
    });
    const EU = "bloxd-wasm-joined",
      cU = "bloxd-wasm-first-view"
  },
  45073: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      followPageUiPack: () => Ir,
      loadGameAheadOfCode: () => wK,
      packForGame: () => Pr,
      playWasmGame: () => er,
      prefetchWasmPreviews: () => YK,
      setGamePackConfirm: () => ub,
      startWasmPlay: () => ur,
      startWasmPreviews: () => uK
    });
    var EU = aU(951),
      cU = aU(1584),
      XU = aU(434),
      dU = aU(45082),
      HU = aU(2760),
      sU = aU(31),
      hU = aU(7781),
      DU = aU(8134),
      vU = aU(1832),
      AU = aU(2439),
      nU = aU(1846),
      MU = aU(11066),
      KU = aU(1715),
      VU = aU(14056),
      bU = aU(945),
      CU = aU(1718),
      rU = aU(7650),
      TU = aU(2626),
      fU = aU(6554);
    let WU = null,
      qU = null,
      lU = null,
      RU = !1,
      FU = "previews",
      PU = null,
      IU = !1,
      ZU = 0,
      xU = null,
      zU = 0;

    function BU(UU) {
      FU = UU
    }

    function uU(UU) {
      var pU;
      const aU = UU instanceof Error ? UU.name : null;
      return null !== (pU = bU.h.find((UU => UU === aU))) && void 0 !== pU ? pU : "other"
    }

    function YU() {
      WU ??= performance.now()
    }

    function NU() {
      LU(null === PU || "ok" === PU ? "stopped" : PU)
    }

    function LU(UU) {
      var pU;
      const aU = xU;
      if (null === aU) return;
      xU = null;
      const EU = performance.now();
      (0, CU.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (pU = qU) && void 0 !== pU ? pU : aU) - aU)),
        bootMs: Math.round(EU - aU),
        recycles: ZU
      }, {
        outcome: UU,
        deviceMemory: (0, rU.h)()
      })
    }

    function GU(UU) {
      qU ??= performance.now(), PU = UU, zU > 0 && SU()
    }

    function SU() {
      null !== qU && null !== PU && (0, KU.kb)("wasm_loaded", qU, `${PU}:${(0,rU.h)()}`)
    }

    function iU(UU, pU) {
      SU(), UU || IU || null !== PU && "ok" !== PU || (IU = !0, (0, KU.kb)("wasm_boot_wait", performance.now(), `${FU}:${pU()}:${(0,rU.h)()}`)), zU++;
      let aU = !1;
      return () => {
        aU || (aU = !0, zU--)
      }
    }

    function jU(UU) {
      var pU, aU;
      if (TU.b.markGameEngineConstructed(), RU) return;
      RU = !0;
      const EU = Math.max(UU, null !== (pU = WU) && void 0 !== pU ? pU : UU);
      (0, fU.g)("ready", Math.max(0, (null !== (aU = qU) && void 0 !== aU ? aU : EU) - EU) / 1e3)
    }
    const eU = {
      ready: () => {
        TU.b.markAdmissionAwaited()
      },
      adEnded: () => {
        TU.b.markJoinAdEnded()
      },
      admitted: () => {
        TU.b.markAdmitted()
      }
    };
    var QU = aU(45085),
      tU = aU(43288),
      JU = aU(43231),
      yU = aU(2056),
      kU = aU(45089),
      oU = aU(14022),
      gU = aU(10426),
      mU = aU(43811),
      wU = aU(45091),
      OU = aU(42946),
      Up = aU(42927),
      pp = aU(8044),
      ap = aU(10439),
      Ep = aU(42938),
      cp = aU(45099),
      Xp = aU(1637),
      dp = aU(116),
      Hp = aU(7792),
      sp = aU(4254),
      hp = aU(1523);
    const Dp = {
      Dh: () => (0, Xp.e)(),
      inbuiltOverwritten: () => Hp.g,
      inbuiltHidden: () => Hp.c,
      reflectApplyHit: () => hp.b,
      definerHit: () => dp.currentUrl.c,
      emitReplaced: () => (0, sU.d)(),
      confirmMesh: () => (0, sp.f)(),
      decodeReplaced: () => (0, sp.e)(),
      confirmMeshHitStack: () => (0, sp.j)()
    };
    var vp = aU(42954),
      Ap = aU(45108);

    function np(UU, pU) {
      UU((UU => {
        null === UU || void 0 === UU || UU.subscribe((UU => {
          let {
            pack: aU,
            gameSource: EU
          } = UU;
          pU(null === EU || null === aU ? null : {
            pack: aU,
            source: "" === EU ? null : EU
          })
        }))
      }))
    }
    var Mp = aU(28),
      Kp = aU(2766),
      Vp = aU(2728),
      bp = aU(2826),
      Cp = aU(1609),
      rp = aU(1628),
      Tp = aU(42682);

    function fp() {
      return rp.f.get().getCurrentLanguageCode()
    }

    function Wp(UU) {
      const pU = () => {
        UU({
          translate: (UU, pU) => (0, Cp.E)(fp(), UU, pU),
          keyBindingText: UU => {
            const pU = (0, Vp.u)(UU, Mp.e.get("isTouchScreen"));
            return null !== pU ? (0, Cp.G)(fp(), pU.translationKey, pU.params) : (0, Vp.q)((0, Vp.t)(UU))
          },
          socialBadge: bp.f,
          hiddenNames: Kp.c.shown,
          loadsFontRest: (0, Tp.d)(fp())
        })
      };
      let aU = !1;
      const EU = () => {
        const UU = fp();
        (0, Cp.o)(UU).then((() => {
          aU || UU !== fp() || pU()
        }))
      };
      let cU = (0, bp.i)();
      pU(), EU();
      const XU = [(0, rp.h)((() => {
        pU(), EU()
      })), (0, sU.o)("customBindingsChanged", pU), (0, sU.o)("appManagerUpdated|isTouchScreen", pU), (0, bp.d)((() => {
        const UU = (0, bp.i)();
        UU !== cU && (cU = UU, pU())
      })), Kp.c.subscribe(pU)];
      return () => {
        aU = !0;
        for (const UU of XU) UU()
      }
    }
    var qp = aU(1673),
      lp = aU(1613),
      Rp = aU(44814),
      Fp = aU(43023);
    const Pp = {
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
      wasmScreens: lp.wasmScreens
    };
    let Ip = null;

    function Zp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Ip ? xp(UU, pU) : Ip(UU, pU)
    }

    function xp(UU) {
      var pU, aU;
      let EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [cU, XU] = UU.split(":");
      return (null !== (pU = null === (aU = Pp[cU]) || void 0 === aU ? void 0 : aU[XU]) && void 0 !== pU ? pU : UU).replace(/\{\{(\w+)\}\}/g, ((UU, pU) => {
        var aU;
        return null !== (aU = EU[pU]) && void 0 !== aU ? aU : UU
      }))
    }
    const zp = {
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
      Bp = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let Yp = 0;

    function Np(UU, pU, aU) {
      const EU = document.createElement(UU);
      return EU.className = pU, aU.append(EU), EU
    }

    function Lp(UU, pU) {
      (0, Rp.b)(), Yp++;
      const aU = `failureScreen-${Yp}`,
        EU = document.createElement("div");
      EU.className = "GenericPopup", EU.style.cssText = "position:relative;z-index:100", EU.setAttribute("role", "alertdialog"), EU.setAttribute("aria-modal", "true"), EU.setAttribute("aria-labelledby", `${aU}-title`), EU.setAttribute("aria-describedby", `${aU}-help`);
      const cU = Np("div", "MiddleScreenPopupBackground ShowBackground", EU),
        XU = Np("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", cU);
      XU.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const dU = Np("div", "PromptGenericPopup PromptGenericPopupMessageOnly", XU),
        HU = Np("h2", "PopupHeader SmallTextBold", dU);
      HU.id = `${aU}-title`, HU.textContent = Zp(UU.title);
      const sU = Np("p", "PromptGenericPopupSubtitle SmallTextLight", dU);
      sU.id = `${aU}-help`;
      const hU = void 0 === UU.note ? "" : `\n${Zp(UU.note)}`;
      if (sU.textContent = Zp(UU.help, UU.helpValues) + hU, sU.style.cssText = "margin:0;white-space:pre-line", UU.discordLink) {
        const UU = Np("a", "PromptGenericPopupSubtitle SmallTextLight", dU);
        UU.href = Fp.e, UU.target = "_blank", UU.rel = "noreferrer", UU.setAttribute("data-pad-mouse-only", "true"), UU.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", UU.textContent = Zp("wasmScreens:reportOnDiscord")
      }
      const DU = Np("div", "PromptGenericPopupBody", dU);
      document.body.append(EU);
      const vU = "fixed" === getComputedStyle(cU).position;
      vU || (cU.style.cssText = zp.background, XU.style.cssText += `;${zp.panel}`, dU.style.cssText = zp.content, HU.style.cssText = zp.title, sU.style.cssText += `;${zp.help}`, DU.style.cssText = zp.buttons);
      const AU = (0, qp.r)({
          id: aU,
          kind: "popup",
          getRoot: () => cU,
          close: null,
          memoryKey: null
        }),
        nU = () => {
          const UU = sU.scrollTop < sU.scrollHeight - sU.clientHeight - 4;
          sU.style.setProperty("-webkit-mask-image", UU ? Bp : ""), sU.style.setProperty("mask-image", UU ? Bp : "")
        };
      sU.addEventListener("scroll", nU, {
        passive: !0
      }), window.addEventListener("resize", nU);
      const MU = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(nU);
      return null === MU || void 0 === MU || MU.observe(sU), new Promise((aU => {
        const cU = UU => {
            window.removeEventListener("resize", nU), null === MU || void 0 === MU || MU.disconnect(), null === pU || void 0 === pU || pU.removeEventListener("abort", XU), AU(), EU.remove(), aU(UU)
          },
          XU = () => {
            cU(!1)
          };
        null === pU || void 0 === pU || pU.addEventListener("abort", XU, {
          once: !0
        });
        const dU = (UU, pU) => {
          const aU = Np("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${pU?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, DU);
          aU.type = "button", aU.setAttribute(pU ? "data-pad-default-focus" : "data-pad-destructive", "true"), vU || (aU.style.cssText = `${zp.button};${pU?zp.confirm:zp.cancel}`), Np("div", "ButtonClip", aU), Np("div", "ButtonBody", aU).textContent = Zp(UU), aU.addEventListener("click", (() => {
            cU(pU)
          }))
        };
        null !== UU.cancel && dU(UU.cancel, !1), dU(UU.confirm, !0), nU()
      }))
    }
    var Gp = aU(14017),
      Sp = aU(463),
      ip = aU(144),
      jp = aU(2794),
      ep = aU(467),
      Qp = aU(4231),
      tp = aU(45064),
      Jp = aU(4233);
    const yp = ["none", "idle", "now"];

    function kp(UU) {
      const pU = new Uint32Array((0, Qp.p)().buffer, UU, 17),
        aU = UU => pU[UU] ?? 0,
        EU = UU => ({
          upFront: aU(UU),
          ahead: aU(UU + 1),
          onDemandInFrame: aU(UU + 2),
          onDemand: aU(UU + 3)
        });
      return {
        memoryBytes: aU(0),
        initialBytes: aU(1),
        liveBytes: aU(2),
        peakLiveBytes: aU(3),
        headroomBytes: aU(4),
        unusedBytes: aU(5),
        ceilingBytes: aU(6),
        reservesRefused: aU(7),
        grows: EU(8),
        grownBytes: EU(12),
        allocationsRefused: aU(16)
      }
    }

    function op() {
      const UU = () => (0, Qp.t)();
      return {
        memoryBytes: () => (0, Qp.p)().buffer.byteLength,
        reserveUpFront: pU => UU().gA(pU),
        reserveAhead: pU => UU().oA(pU),
        setCeiling: pU => {
          UU().mA(pU)
        },
        lowWater: () => yp[UU().kA()] ?? "none",
        stats: () => kp(UU().wA()),
        takeBallast: () => UU().OA(),
        takePressure: () => UU().Un()
      }
    }
    var gp = aU(8427),
      mp = aU(6837);
    var wp = aU(45014),
      Op = aU(1722),
      Ua = aU(2597),
      pa = aU(6584),
      aa = aU(2791),
      Ea = aU(43280),
      ca = aU(43236),
      Xa = aU(43242),
      da = aU(7092),
      Ha = aU(45114),
      sa = aU(10423),
      ha = aU(5679),
      Da = aU(1577),
      va = aU(1572),
      Aa = aU(2437),
      na = aU(7661),
      Ma = aU(7760),
      Ka = aU(7249),
      Va = aU(67),
      ba = aU(1045),
      Ca = aU(2603),
      ra = aU(843),
      Ta = aU(1041),
      fa = aU(13930),
      Wa = aU(1030),
      qa = aU(45120),
      la = aU(8662),
      Ra = aU(43489),
      Fa = aU(7674),
      Pa = aU(6692);
    var Ia = aU(1729);
    const Za = "webGpuHiddenKillRetry",
      xa = 144e5;

    function za(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Ta.k)((0, ba.i)()),
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return !("hidden" !== pU || void 0 === UU || !(0, Fa.n)(UU)) && (0, Ia.e)(Za, aU, xa)
    }
    var Ba = aU(45125);

    function ua(UU) {
      let {
        surface: pU,
        backend: aU
      } = UU;
      const EU = (cU = pU.width, XU = pU.height, Math.max(0, cU) * Math.max(0, XU) * 8);
      var cU, XU;
      if ("webgl" !== aU && "webgl1" !== aU) return EU;
      try {
        var dU;
        const UU = pU,
          EU = "webgl" === aU ? UU.getContext("webgl2") : UU.getContext("webgl");
        null === EU || void 0 === EU || null === (dU = EU.getExtension("WEBGL_lose_context")) || void 0 === dU || dU.loseContext()
      } catch {}
      return EU
    }
    var Ya = aU(7683),
      Na = aU(43);

    function La(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var aU;
        const EU = pU(),
          cU = UU ? EU.getContext("webgl") : EU.getContext("webgl2");
        return null !== cU && (null === (aU = cU.getExtension("WEBGL_lose_context")) || void 0 === aU || aU.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Ga = aU(45127),
      Sa = aU(45037),
      ia = aU(43218),
      ja = aU(45046);
    const ea = "[bloxd-wasm-client]",
      Qa = [6e4, 12e4];
    let ta, Ja = null;

    function ya(UU, pU, aU) {
      if (!(0, ia.e)(ja.c)) return "gate";
      const EU = UU.joined();
      return null === EU ? "no-game" : EU !== Ja ? "other-game" : UU.halted() ? "halted" : pU > 0 ? null : aU > 0 ? "filled-before" : "none-listed"
    }

    function ka(UU, pU) {
      Ja === UU && (Ja = pU)
    }

    function oa(UU, pU) {
      clearTimeout(ta), Ja = UU;
      const aU = (UU, EU, cU) => {
        ta = setTimeout((() => {
          const {
            due: cU,
            filledBefore: XU
          } = (0, Sa.d)(), dU = ya(pU, cU, XU);
          if ((0, CU.logClientMeasurement)("wasm_cache_fill", {
              due: cU,
              filledBefore: XU,
              atS: EU / 1e3
            }, {
              result: null !== dU && void 0 !== dU ? dU : "filling"
            }), null === dU) {
            console.info(`${ea} wasm cache fill: downloading ${cU} module(s) for the HTTP cache, ${EU/1e3} s after playable`);
            const UU = performance.now();
            return void(0, Sa.h)().then((pU => {
              let {
                downloaded: aU,
                failed: EU
              } = pU;
              const cU = (0, Sa.d)().due,
                XU = Math.round(performance.now() - UU),
                dU = EU > 0 ? "failed" : cU > 0 ? "left" : "filled";
              (0, CU.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: aU,
                failed: EU,
                left: cU,
                ms: XU
              }, {
                result: dU
              }), console.info(`${ea} wasm cache fill ${dU}: ${aU} downloaded, ${EU} failed, ${cU} still due, ${XU} ms`)
            }))
          }
          const HU = "gate" === dU ? void 0 : Qa[UU + 1],
            sU = `${ea} wasm cache fill skipped: ${dU}, ${EU/1e3} s after playable, ${`${cU} module(s) due, ${XU} filled before`}${void 0===HU?"":"; checking again later"}`;
          "none-listed" === dU || "filled-before" === dU ? console.info(sU) : "gate" !== dU && console.warn(sU), void 0 !== HU && aU(UU + 1, HU, HU - EU)
        }), cU)
      };
      aU(0, Qa[0], Qa[0])
    }
    var ga = aU(42833),
      ma = aU(1182);
    const wa = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Oa = aU(8660),
      UE = aU(45129);

    function pE(UU) {
      if (null !== (0, nU.b)().websocketUrl) try {
        (0, Oa.Q)().leaveGame(UU)
      } finally {
        (0, nU.s)({
          websocketUrl: null
        })
      }
    }
    class aE {
      constructor(UU, pU, aU) {
        this.showView = UU, this.holdForAd = pU, this.render = aU
      }
      pointerUnlockRequestsChanged() {
        (0, qa.G)()
      }
      untilPointerLockSettled() {
        return (0, qa.Q)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, qa.z)())
        }]
      }
      setGameViewShown(UU) {
        this.showView(UU)
      }
      setGameView(UU) {
        (0, UE.j)(UU)
      }
      videoAdHold(UU, pU) {
        this.holdForAd(UU, pU)
      }
      gameRender() {
        return this.render()
      }
    }
    class EE {
      leave(UU) {
        pE(UU)
      }
      isReplay() {
        return !1
      }
    }
    class cE {
      constructor(UU) {
        this.workMs = UU
      }
      watchFrameStarts(UU) {
        return (0, Oa.w)(UU)
      }
      watchFrames(UU) {
        return (0, Oa.u)(UU)
      }
      watchTicks(UU) {
        return (0, Oa.C)(UU)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var XE = aU(43036),
      dE = aU(1849),
      HE = aU(45136);

    function sE(UU) {
      return UU >= 0 ? Math.min(1, UU) : 0
    }

    function hE(UU, pU) {
      const {
        fade: aU
      } = UU;
      return null === aU || pU - aU.at >= aU.ms ? UU.volume : aU.from + (UU.volume - aU.from) * Math.max(0, (pU - aU.at) / aU.ms)
    }

    function DE(UU) {
      const pU = Object.entries(UU),
        aU = new Uint32Array(pU.length);
      let EU = 0;
      for (const [dU, [, HU]] of pU.entries()) aU[dU] = HU.length, EU += HU.length;
      const cU = new Float64Array(3 * EU);
      let XU = 0;
      for (const [, dU] of pU)
        for (const UU of dU) cU.set(UU, XU), XU += 3;
      return {
        blocks: pU.map((UU => {
          let [pU] = UU;
          return pU
        })).join("\0"),
        counts: aU,
        values: cU
      }
    }
    class vE {
      constructor(UU, pU) {
        this.core = UU, this.warn = pU, this.latest = 0
      }
      async feed() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AE;
        const pU = ++this.latest;
        let aU;
        try {
          aU = await UU()
        } catch (EU) {
          return void(this.core.isStopped || pU !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", EU))
        }
        pU === this.latest && (this.core.setBlockColours(aU) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function AE() {
      return DE((await aU.e(9).then((() => aU(40599)))).averageColors)
    }
    async function nE(UU) {
      const pU = null === UU ? null : await UU.averageColours;
      return null === pU ? AE() : DE(pU)
    }
    var ME = aU(8668),
      KE = aU(8673),
      VE = aU(42873),
      bE = aU(7052),
      CE = aU(43027),
      rE = aU(42817),
      TE = aU(447),
      fE = aU(10765),
      WE = aU(438),
      qE = aU(153),
      lE = aU(42730);
    const RE = [3e4, 12e4, 3e5];
    class FE extends Error {}
    const PE = {
      mobTypes: TE.n,
      vehicleTypes: fE.c,
      mobAiStates: TE.j,
      playerPoses: WE.i
    };

    function IE(UU) {
      for (let pU = 0; pU + 2 < UU.length; pU += 3) {
        ("error" === UU[pU] ? console.error : console.warn)(`Animation for the texture pack: ${UU[pU+1]}: ${UU[pU+2]}`)
      }
    }
    var ZE = aU(42720),
      xE = aU(43017),
      zE = aU(42739),
      BE = aU(42771);

    function uE(UU) {
      const {
        lost: pU,
        nowMs: aU,
        drewAtMs: EU,
        visibilityChangedAtMs: cU,
        hidden: XU,
        animationFrameAtMs: dU
      } = UU;
      let HU;
      return HU = XU ? "hidden" : null === EU ? "none" : null !== cU && cU > EU ? "shown" : YE(aU - EU), {
        lossCause: void 0 === pU ? "none" : (0, Fa.k)(!1, pU.message, "destroyed" === pU.reason),
        lossStall: HU,
        lossRaf: null === dU ? "none" : YE(aU - dU)
      }
    }

    function YE(UU) {
      return String(Math.max(0, Math.round(UU)))
    }
    var NE = aU(6806),
      LE = aU(42514),
      GE = aU(42973);
    const SE = [15, 60, 300, 900, 1800],
      iE = 4,
      jE = 100;

    function eE(UU, pU) {
      let {
        backend: aU,
        device: EU
      } = UU;
      return "not_ios" !== EU && pU < 1 / ("rust_webgpu" === aU ? iE : jE)
    }

    function QE(UU, pU) {
      return Math.max(0, Math.floor((pU - UU) / 1e3))
    }

    function tE(UU) {
      return SE.filter((pU => pU <= UU)).length
    }

    function JE(UU) {
      return UU
    }

    function yE(UU) {
      var pU;
      return null !== (pU = SE[tE(UU) - 1]) && void 0 !== pU ? pU : 0
    }

    function kE(UU) {
      return Math.round(UU / LE.e)
    }
    var oE = aU(42774);
    const gE = new Set(["none", "low", "high"]);
    let mE = null,
      wE = {
        opacity: .15,
        height: 1 / 16
      },
      OE = null,
      Uc = !1;
    const pc = new WeakSet;

    function ac(UU) {
      mE = UU, (Xc() || UU && pc.has(UU)) && Hc()
    }

    function Ec(UU) {
      OE = UU, Hc()
    }

    function cc(UU, pU, aU) {
      return UU && !("webgl" === pU && "macos" === aU)
    }

    function Xc() {
      return null !== OE && gE.has(OE) ? wE : null
    }

    function dc() {
      var UU;
      mE && Uc && Xc() && (null === (UU = (0, oE.e)(mE)) || void 0 === UU || UU.ensure("classic").catch((() => {})))
    }

    function Hc() {
      const UU = mE,
        pU = Xc();
      if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.uL) || (0, lE.i)(UU)) return;
      const {
        opacity: aU,
        height: EU
      } = null !== pU && void 0 !== pU ? pU : {
        opacity: 0,
        height: 0
      };
      try {
        UU.uL(null !== pU, aU, EU)
      } catch (cU) {
        return void(0, lE.l)(UU, cU)
      }
      pU ? (pc.add(UU), dc()) : pc.delete(UU)
    }
    var sc = aU(42865),
      hc = aU(45138),
      Dc = aU(1322),
      vc = aU(11416),
      Ac = aU(908),
      nc = aU(45147),
      Mc = aU(45155),
      Kc = aU(4275),
      Vc = aU(1705);
    const bc = "Reconnecting";
    class Cc {
      constructor(UU) {
        this.hooks = UU, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = UU => {
          UU.persisted || this.leave()
        }, this.controller = new Kc.i(((pU, aU) => UU.reconnect(pU, aU)), {
          isSessionLive: () => !this.ended && UU.isLive(),
          onPhaseChanged: UU => {
            this.onPhaseChanged(UU)
          },
          onReconnected: pU => {
            UU.onReconnected(pU)
          },
          onGaveUp: pU => {
            !this.ended && UU.isLive() && UU.onGaveUp(this.sessionBased, pU)
          }
        })
      }
      onInitialInfo(UU, pU) {
        this.graceMs = UU, this.sessionBased = pU
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(UU) {
        this.ended || this.controller.onConnectionLost(UU, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const UU = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          pU = this.controller.heldToken;
        this.end(), UU && "" !== pU && this.hooks.releaseSeat(pU)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(UU) {
        const pU = (0, Kc.H)(UU);
        pU !== this.stopped && (this.stopped = pU, this.hooks.freeze(pU));
        const aU = "frozen" === UU || "resuming" === UU && this.frozen;
        aU && !this.frozen ? (0, Vc.A)(bc, {
          overridesPause: !0
        }) : !aU && this.frozen && (0, Vc.w)(bc), this.frozen = aU, this.setListening("connected" !== UU), sU.n.Ov(Kc.A, aU ? "frozen" : UU)
      }
      setListening(UU) {
        UU !== this.listening && (this.listening = UU, UU ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var rc = aU(8477),
      Tc = aU(5061);
    const fc = Tc.s.KeysDisabled | Tc.s.LookFrozen | Tc.s.ClicksSuppressed,
      Wc = Kc.m,
      qc = 2 * Kc.m;
    var lc = (0, Mc.c)("resumingConn");
    class Rc {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = UU, this.now = pU, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, lc, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Cc({
          reconnect: (UU, pU) => this.reconnect(UU, pU),
          isLive: () => UU.isLive(),
          onReconnected: pU => {
            this.landed = pU, UU.onReconnected(pU), this.landIfResumed()
          },
          onGaveUp: (pU, aU) => {
            this.abortAttempt(), UU.onGaveUp(pU, aU)
          },
          freeze: pU => {
            UU.vI(pU), (0, rc.i)(fc, pU ? fc : 0, "reconnectFreeze")
          },
          releaseSeat: UU => {
            this.releaseSeat(UU)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, nc.b)(this, lc)[lc]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(UU) {
        let {
          conn: pU,
          graceMs: aU,
          sessionBased: EU,
          replayOffer: cU
        } = UU;
        this.session.onInitialInfo(aU, EU), this.isResuming() && (this.initialInfoConn = pU, this.initialInfoOffer = cU, this.landIfResumed())
      }
      onResumeComplete(UU) {
        0 !== UU && (UU === (0, nc.b)(this, lc)[lc] ? ((0, nc.b)(this, lc)[lc] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = UU))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(UU) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, nc.b)(this, lc)[lc] = 0, this.session.onConnectionLost(UU)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, nc.b)(this, lc)[lc] = 0, this.session.end()
      }
      reconnect(UU, pU) {
        const aU = this.attempt;
        if (null !== aU && this.awaitingJoinRoom(aU, aU.socket.joinDeadlineMs)) return aU.result;
        this.abortAttempt();
        const EU = new AbortController,
          cU = this.drops,
          XU = {
            attachedAt: null,
            joinDeadlineMs: Wc
          },
          dU = this.shell.reconnect(UU, EU.signal, (UU => {
            XU.attachedAt = this.now(), XU.joinDeadlineMs = UU ? qc : Wc
          }), pU).then((UU => {
            if (this.clearAttempt(HU), this.drops !== cU) throw new Error("the resumed room dropped before its attempt settled");
            return UU
          }), (UU => {
            throw this.clearAttempt(HU), UU
          })),
          HU = {
            abort: EU,
            socket: XU,
            result: dU
          };
        return this.attempt = HU, dU
      }
      clearAttempt(UU) {
        this.attempt === UU && (this.attempt = null)
      }
      abortAttempt() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const pU = this.attempt;
        this.attempt = null, null === pU || void 0 === pU || pU.abort.abort(UU)
      }
      awaitingJoinRoom(UU, pU) {
        let {
          socket: {
            attachedAt: aU
          }
        } = UU;
        return null !== aU && this.now() - aU < pU
      }
      releaseSeat(UU) {
        const pU = this.attempt,
          aU = null !== pU && this.awaitingJoinRoom(pU, Wc);
        this.abortAttempt(new ap.v), aU || this.shell.releaseSeat(UU)
      }
      landIfResumed() {
        const UU = this.landed;
        if (null !== UU && UU.conn === this.initialInfoConn) {
          const pU = this.initialInfoOffer && this.completedEarlyConn !== UU.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !pU) return void this.land();
          (0, nc.b)(this, lc)[lc] = UU.conn, this.session.onResuming()
        }
      }
    }
    class Fc {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = UU, this.now = pU, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var UU;
          const pU = this.now(),
            aU = pU - this.lastCheckAt <= 2e3,
            EU = "visible" === document.visibilityState,
            cU = pU - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(cU, 2e3), this.missed ||= !EU || !this.wasVisible || cU > 5e3, this.lastCheckAt = pU, !EU || aU && this.wasVisible || (this.resumedAt = pU), this.wasVisible = EU, EU && null !== (UU = wa.serverSilenceExcused) && void 0 !== UU && UU.call(wa) ? this.lastHeardAt = pU : EU && pU - this.lastHeardAt > 12e3 && pU - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = pU(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const UU = this.now();
        (null === this.heardSince || UU - this.lastHeardAt > 5e3) && (this.heardSince = UU), this.lastHeardAt = UU, this.ranMs = 0, this.missed = !1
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
    var Pc = aU(45160);

    function Ic(UU, pU) {
      const aU = UU.room.metadata;
      if ("object" !== typeof aU || null === aU || !("lightingOverride" in aU)) return;
      const EU = aU.lightingOverride;
      return "boolean" === typeof EU ? EU : null === EU ? pU : void 0
    }
    var Zc = aU(42790),
      xc = aU(42784),
      zc = aU(3255),
      Bc = aU(2708),
      uc = aU(7508),
      Yc = aU(42826),
      Nc = aU(8919);

    function Lc(UU, pU, aU) {
      const EU = null === UU.gameSource && (0, Nc.f)(UU.pack);
      if (null === pU) return;
      const cU = (0, uc.j)(pU.error),
        XU = EU ? "settings" : pU.source;
      sU.n.Ov(uc.d, {
        failure: cU,
        source: XU,
        pack: Gc(UU)
      }), (0, Yc.reportTexturePackKeptOut)(XU, cU, pU.error, aU)
    }

    function Gc(UU) {
      let {
        pack: pU,
        gameSource: aU
      } = UU;
      if (null !== aU && "" !== aU) return `game:${aU}`;
      if (null === pU) return "default";
      const {
        id: EU,
        version: cU
      } = pU.metaData;
      if (EU !== zc.u.CUSTOM) return `${EU}@${cU}`;
      const XU = [];
      for (const dU of [pU.textureOverrides, pU.modelOverrides, pU.animations])
        for (const [UU, pU] of Object.entries(null !== dU && void 0 !== dU ? dU : {})) XU.push(`${UU}:${pU.length}`);
      return `${EU}:${(0,Bc.r)(XU.join())}`
    }
    var Sc = aU(7757),
      ic = aU(7070),
      jc = aU(45168),
      ec = aU(1265),
      Qc = aU(7072),
      tc = aU(106),
      Jc = aU(6790),
      yc = aU(1002),
      kc = aU(6715),
      oc = aU(6777),
      gc = aU(6732),
      mc = aU(43220),
      wc = aU(7789),
      Oc = aU(45175);
    const UX = Object.values(ME.o).reduce(((UU, pU) => UU | pU), 0),
      pX = {
        [ME.r.LabLow]: UX,
        [ME.r.Default]: UX,
        [ME.r.High]: UX,
        [ME.r.LowPack]: ME.e.LowPack,
        [ME.r.Phone]: ME.e.Phone,
        [ME.r.PhoneLowPack]: ME.e.PhoneLowPack
      };

    function aX(UU, pU) {
      return UU ? "low" === pU ? ME.r.PhoneLowPack : ME.r.Phone : "low" === pU ? ME.r.LowPack : "high" === pU || "ultra" === pU ? ME.r.High : ME.r.Default
    }

    function EX(UU) {
      let {
        flagOn: pU,
        forced: aU,
        gpuOff: EU,
        mobile: cU,
        preset: XU,
        debug: dU = !1,
        tier: HU = null,
        armB: sU = !1
      } = UU;
      if (!(null !== aU && void 0 !== aU ? aU : pU && !EU)) return 0;
      let hU = null === HU ? aX(cU, XU) : cX[HU],
        DU = pX[hU];
      if (0 === DU) {
        if (!dU) return 0;
        hU = ME.r.LabLow, DU = UX
      }
      const vU = (dU ? ME.d : 0) | (sU ? ME.c : 0);
      return (DU | hU << ME.f | vU) >>> 0
    }
    const cX = {
      low: ME.r.LabLow,
      default: ME.r.Default,
      high: ME.r.High,
      phone: ME.r.Phone
    };
    var XX = aU(40249),
      dX = aU(7515),
      HX = aU(42919),
      sX = aU(42912),
      hX = aU(42922),
      DX = aU(2540),
      vX = aU(1790);

    function AX(UU) {
      const pU = KE.Eb.PlayerBound | KE.Gb.PlayerChunk;
      return (UU & pU) === pU
    }
    const nX = KE.Gb.ChunkRequested | KE.Gb.ChunkStored | KE.Gb.MeshLanded | KE.Gb.PlayerChunk | KE.Gb.WorldgenQueued | KE.Gb.WorldgenGenerated | KE.Gb.PlaceWaitOut | KE.Gb.PlacedLateNear | KE.Gb.PlacedLateFar;
    var MX = aU(7242),
      KX = aU(43678),
      VX = aU(5065),
      bX = aU(2231),
      CX = aU(2351),
      rX = aU(1179),
      TX = aU(5157),
      fX = aU(823);
    const WX = 5,
      qX = 1e4,
      lX = 150,
      RX = lX + 10;
    let FX, PX = [],
      IX = 0,
      ZX = !1;

    function xX(UU) {
      return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && IX === UU && !(0, AU.e)()
    }

    function zX(UU, pU) {
      ZX || (ZX = !0, document.addEventListener("pointerlockchange", (() => {
        IX++
      })));
      const aU = IX,
        EU = performance.now();
      clearTimeout(FX), FX = setTimeout((() => {
        const cU = performance.now();
        cU - EU > 2 * lX || !UU() || !xX(aU) || (PX = PX.filter((UU => cU - UU < qX)), PX.length >= WX || (PX.push(cU), window.focus(), pU()))
      }), lX)
    }
    var BX = aU(1685);

    function uX(UU) {
      const pU = UU instanceof Element && UU !== document.body && UU !== document.documentElement && !(0, CX.q)(UU) && !UU.closest("#root");
      return {
        editable: (0, BX.h)(UU),
        outsideView: pU
      }
    }
    var YX = aU(1288),
      NX = aU(6863);

    function LX(UU) {
      return UU instanceof HTMLIFrameElement && null !== UU.closest(`[${NX.h}]`)
    }

    function GX() {
      const UU = new AbortController,
        pU = {
          capture: !0,
          passive: !0,
          signal: UU.signal
        };
      let aU = !1,
        EU = -1 / 0,
        cU = !1,
        XU = !0;
      document.addEventListener("pointerover", (UU => {
        "touch" !== UU.pointerType && (aU = LX(UU.target), XU ||= aU)
      }), pU);
      const dU = UU => {
        EU = performance.now(), cU = UU.type.startsWith("touch") || "touch" === UU.pointerType
      };
      for (const HU of NX.d) window.addEventListener(HU, dU, pU);
      return document.addEventListener("visibilitychange", (() => {
        XU ||= document.hidden
      }), pU), window.addEventListener("blur", (() => {
        const UU = navigator.userActivation,
          pU = (null === UU || void 0 === UU ? void 0 : UU.isActive) && performance.now() - EU > NX.k;
        XU = aU || cU || pU
      }), {
        passive: !0,
        signal: UU.signal
      }), {
        tookItself: () => !XU && document.hasFocus() && LX(document.activeElement),
        stop: () => {
          UU.abort(), XU = !0
        }
      }
    }
    var SX = aU(5072),
      iX = aU(8684),
      jX = aU(7246);
    const eX = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((UU => `[role='${UU}']:not([aria-disabled='true'])`))].join(", ");

    function QX(UU) {
      return UU instanceof Element && (null !== UU.closest(eX) || "pointer" === getComputedStyle(UU).cursor)
    }
    class tX {
      constructor(UU) {
        this.releaseAsk = void 0, this.onPointer = UU => {
          (0, qa.w)() && "mouse" === UU.pointerType && ("pointercancel" === UU.type ? this.end(!1) : "pointerup" !== UU.type && 0 !== UU.buttons || this.end(!0))
        }, this.releaseAsk = new jX.e(UU)
      }
      press(UU) {
        this.end(!1);
        const pU = QX(UU);
        return pU && (0, qa.L)(!0), pU
      }
      end(UU) {
        this.releaseAsk.cancel(), (0, qa.w)() && ((0, qa.L)(!1), UU && this.releaseAsk.start())
      }
    }
    var JX = aU(2387),
      yX = aU(45178),
      kX = aU(6738),
      oX = aU(7983);
    const gX = 1e3 / 72;
    class mX {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(UU, pU, aU) {
        if (null !== this.fell) return null;
        if (!aU) return this.leftPlay(), null;
        const EU = this.lastMs;
        if (this.lastMs = UU, null === EU) return null;
        const cU = UU - EU;
        if (!(cU > 0) || cU > 5e3) return this.leftPlay(), this.lastMs = UU, null;
        this.started = !0, this.playMs += cU, this.sinceEnteredMs += cU, this.windowMs += cU, this.intervals.push(cU);
        const XU = cU > oX.d,
          dU = "drawn" !== pU;
        return this.late += XU ? 1 : 0, this.undrawn += dU ? 1 : 0, this.hitches += XU || dU ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const UU = this.intervals.length,
          pU = wX(this.intervals),
          aU = this.late / UU,
          EU = this.undrawn / UU,
          cU = pU <= 20 && this.hitches / UU >= .2,
          XU = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), XU ? (this.badInRow = cU ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: pU,
          lateShare: aU,
          undrawnShare: EU
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function wX(UU) {
      var pU;
      const aU = [...UU].sort(((UU, pU) => UU - pU));
      return null !== (pU = aU[aU.length >> 1]) && void 0 !== pU ? pU : Number.NaN
    }

    function OX(UU, pU, aU) {
      (0, CU.logClientMeasurement)("mid_frames_fallback", {
        play_s: Math.round(UU.playMs / 1e3),
        median_ms: Math.round(10 * UU.medianMs) / 10,
        late_pct: Math.round(100 * UU.lateShare),
        undrawn_pct: Math.round(100 * UU.undrawnShare)
      }, {
        ...aU,
        drew: pU ? "yes" : "no"
      }), (0, KU.R)({
        value: pU ? "midfb_drew" : "midfb_shadow",
        playMs: UU.playMs
      })
    }
    let Ud = null,
      pd = !1;

    function Ed(UU) {
      Ud = UU, window.addEventListener("touchstart", sd, {
        capture: !0,
        passive: !0
      }), document.addEventListener("visibilitychange", Xd)
    }

    function cd(UU) {
      pd = UU && null !== Ud
    }

    function Xd() {
      pd = !1
    }

    function dd(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      pd && (0, kX.e)(UU, pU)
    }

    function Hd(UU) {
      UU === ME.Mb.TouchStart ? dd("mfn_touch_game") : UU === ME.Mb.TouchMove && dd("mfn_drag_game")
    }

    function sd(UU) {
      dd("mfn_touch_page"), UU.target === Ud && dd("mfn_touch_canvas")
    }
    const hd = {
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
      Dd = 1e3,
      vd = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Ad = null,
      nd = !1;

    function Md(UU, pU) {
      if (!nd) return;
      null !== Ad && Ad[pU ? "lookStamps" : "pressStamps"]++;
      const aU = pU ? "look" : "press";
      UU < vd[aU] && (vd[aU] = UU)
    }

    function Kd() {
      var UU;
      if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
      const pU = new OffscreenCanvas(1, 1).getContext("webgl2");
      return null === pU || void 0 === pU || null === (UU = pU.getExtension("WEBGL_lose_context")) || void 0 === UU || UU.loseContext(), null !== pU
    }

    function Vd(UU, pU, aU, EU) {
      if (null === pU) return {
        surface: UU,
        mid: null
      };
      const {
        parts: cU,
        overridden: XU
      } = (0, gc.i)();
      "mid_frames" === pU && XU && console.info(`[mid frames] parts ${[...cU].join(",")||"none"}${cU.has("transfer")?"":": no transfer"}`);
      const dU = aU ? EU ? Kd() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== dU ? (console.info(`[mid frames] none this session: ${dU}`), {
        surface: UU,
        mid: {
          arm: pU,
          outcome: dU
        }
      }) : "control" !== pU && cU.has("transfer") ? {
        surface: UU.transferControlToOffscreen(),
        mid: {
          arm: pU,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: UU,
        mid: {
          arm: pU,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class bd {
      constructor() {
        this.element = null
      }
      set(UU) {
        if (UU === (null !== this.element)) return;
        var pU;
        if (!UU) return null === (pU = this.element) || void 0 === pU || pU.remove(), void(this.element = null);
        const aU = document.createElement("div");
        aU.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(aU), aU.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = aU
      }
    }
    class Cd {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = UU, this.sumMs = 0, this.count = 0
      }
      add(UU) {
        this.sumMs += UU, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * UU) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class rd {
      constructor(UU, pU, aU) {
        var EU, cU;
        this.host = aU, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new bd, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, JX.m)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Cd(null === (EU = this.lagSamples) || void 0 === EU ? void 0 : EU.raf), this.lagMid = new Cd(null === (cU = this.lagSamples) || void 0 === cU ? void 0 : cU.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new mX, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = UU.arm, this.offscreen = "mfc_handed_over" === UU.outcome, (0, kX.f)(UU.outcome) && Ed(pU);
        const {
          parts: XU,
          overridden: dU
        } = (0, gc.i)();
        this.parts = XU, this.partsOverridden = dU, this.since = performance.now(), nd = !0, vd.look = 1 / 0, vd.press = 1 / 0, null !== this.lagSamples && (Ad = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, fd(this.arm, this.offscreen, this.lagSamples, Ad))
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
      holds(UU, pU) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && UU && !(0, yX.f)(Dd, pU)
      }
      animationFrame(UU) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (UU - this.lastRafMs <= 5e3 && dd("mfn_play_ms", UU - this.lastRafMs), this.intervals.push(UU - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = UU
      }
      afterAnimationFrame(UU, pU, aU) {
        const EU = performance.now(),
          cU = this.host.inGame();
        cd(cU && !document.hidden), "drawn" === pU && (this.rafDrawn++, dd("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, EU, !0));
        const XU = this.fallBackWatch.frame(UU, pU, cU && !document.hidden);
        if (null !== XU && this.fallBack(XU), this.hold.set(this.holds(cU, EU)), EU - this.since >= 6e4 && this.report(EU), !this.drawsMids) return void(this.offscreen && this.fellBack && dd("mfn_skip_fell_back"));
        const dU = this.intervalMs(),
          HU = this.skipWhy(cU, dU, pU, EU - aU, EU);
        null === HU ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, UU + dU / 2 - EU))) : this.skip(HU)
      }
      fallBack(UU) {
        this.clearTimer(), OX(UU, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), nd = !1, Ud = null, pd = !1, window.removeEventListener("touchstart", sd, {
          capture: !0
        }), document.removeEventListener("visibilitychange", Xd), this.report(performance.now())
      }
      skipWhy(UU, pU, aU, EU, cU) {
        return UU ? document.hidden ? "hidden" : (0, yX.f)(Dd, cU) ? "projected" : pU >= gX && pU <= 20 ? "paced" === aU ? "gpu_paced" : Math.max(EU, this.midCostMs) > pU / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, yX.f)(Dd, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const UU = performance.now(),
          pU = this.host.runMid(UU);
        switch (this.midCostMs = performance.now() - UU, pU) {
          case ME.hc.Drawn:
            this.midDrawn++, dd("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case ME.hc.Paced:
            this.midPaced++, dd("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case ME.hc.NotDrawn:
            this.skip("not_drawn");
            break;
          case ME.hc.Refused:
            this.skip("refused"), this.countRefusal(UU)
        }
      }
      intervalMs() {
        return wX(this.intervals)
      }
      skip(UU) {
        var pU;
        this.skips.set(UU, (null !== (pU = this.skips.get(UU)) && void 0 !== pU ? pU : 0) + 1);
        const aU = hd[UU];
        null !== aU && dd(aU), null !== this.lagSamples && this.count(`skip_${UU}`)
      }
      countRefusal(UU) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const pU = this.host.midRefusal(UU);
        0 === pU && this.count("refused_unexplained");
        for (let aU = 0; aU < 32; aU++) pU & 1 << aU && this.count(`refused_bit_${aU}`)
      }
      count(UU) {
        var pU;
        null !== this.lagSamples && null !== Ad && (Ad[UU] = (null !== (pU = Ad[UU]) && void 0 !== pU ? pU : 0) + 1)
      }
      drew(UU, pU, aU) {
        const EU = aU ? Math.min(vd.look, vd.press) : vd.look;
        EU !== 1 / 0 && UU.add(pU - EU), vd.look = 1 / 0, aU && (vd.press = 1 / 0)
      }
      report(UU) {
        var pU, aU;
        const EU = (UU - this.since) / 1e3;
        if (0 === this.rafDrawn || EU <= 0) return void(this.since = UU);
        const cU = this.intervalMs(),
          XU = {
            seconds: Math.round(EU),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / EU * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(cU) ? Math.round(10 * cU) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [dU, HU] of this.skips) XU[`skip_${dU}`] = HU;
        (0, CU.logClientMeasurement)("mid_frames", XU, this.tags), this.since = UU, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Cd(null === (pU = this.lagSamples) || void 0 === pU ? void 0 : pU.raf), this.lagMid = new Cd(null === (aU = this.lagSamples) || void 0 === aU ? void 0 : aU.mid)
      }
    }

    function Td(UU) {
      const pU = [...UU].sort(((UU, pU) => UU - pU)),
        aU = UU => {
          var aU;
          return 0 === pU.length ? null : null !== (aU = pU[Math.min(pU.length - 1, Math.ceil(UU * pU.length) - 1)]) && void 0 !== aU ? aU : null
        };
      return {
        n: pU.length,
        p50: aU(.5),
        p90: aU(.9),
        p99: aU(.99)
      }
    }

    function fd(UU, pU, aU, EU) {
      window.__bloxdMidFrameLag = () => ({
        arm: UU,
        offscreen: pU,
        raf: Td(aU.raf),
        mid: Td(aU.mid),
        counts: {
          ...EU
        },
        page: (0, kX.h)()
      })
    }
    const Wd = new Set([ME.Mb.KeyDown, ME.Mb.MouseMove, ME.Mb.MouseDown, ME.Mb.Wheel, ME.Mb.TouchStart, ME.Mb.TouchMove]);

    function qd(UU) {
      try {
        const {
          editable: pU,
          outsideView: aU
        } = uX(UU.target);
        return (pU ? ME.kc.UntrustedEditable : 0) | (aU ? ME.kc.UntrustedOutsideView : 0)
      } catch {
        return 0
      }
    }

    function ld(UU) {
      return (UU.shiftKey ? ME.kc.Shift : 0) | (UU.ctrlKey ? ME.kc.Ctrl : 0) | (UU.altKey ? ME.kc.Alt : 0) | (UU.metaKey ? ME.kc.Meta : 0) | ("repeat" in UU && UU.repeat ? ME.kc.Repeat : 0) | (UU.isTrusted ? 0 : ME.kc.Untrusted | qd(UU))
    }

    function Rd(UU) {
      return "touchOnly" !== (0, fX.c)() && "function" === typeof UU.requestPointerLock && !(0, rX.k)(navigator.userAgent)
    }

    function Fd(UU) {
      return 0 === UU.button ? UU.altKey ? iX.m["Alt+Left Click"] : iX.m.Mouse1 : 1 === UU.button ? iX.m.Mouse2 : iX.m.Mouse3
    }

    function Pd(UU) {
      return 1 === UU ? 4 : 2 === UU ? 2 : 1 << UU
    }
    const Id = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Zd = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      xd = 32768,
      zd = 1,
      Bd = 10;

    function ud(UU) {
      return Math.min(Math.max(Math.round(UU), 0), 65535)
    }

    function Yd(UU, pU, aU) {
      const EU = GX(),
        cU = [EU.stop],
        XU = (UU, pU, aU, EU) => {
          const XU = UU => {
            (0, CX.v)(UU) || aU(UU)
          };
          UU.addEventListener(pU, XU, EU), cU.push((() => {
            UU.removeEventListener(pU, XU, EU)
          }))
        },
        dU = (UU, pU) => {
          cU.push((0, YX.d)(UU, (UU => {
            (0, CX.v)(UU) || pU(UU)
          })))
        },
        HU = {
          capture: !0,
          passive: !0
        },
        sU = (UU, aU, EU, cU, XU) => (!(0, SX.d)() || !Wd.has(UU)) && (pU(UU, aU, EU, cU, XU), !0),
        hU = () => document.pointerLockElement === UU,
        DU = (0, Ac.h)(),
        vU = UU => {
          const pU = (0, rc.e)(UU.target) || (0, TX.g)(UU) || aU.popupHasKeys() && (0, TX.l)(UU);
          UU.ctrlKey && aU.ctrlCombosAreGames() && !pU && UU.preventDefault()
        },
        AU = (UU, EU, cU) => {
          aU.inspect(UU, EU, !1), pU(ME.Mb.KeyUp, EU, 0, 0, (0, VX.r)(cU, UU.timeStamp)), aU.keyReleased(EU)
        },
        nU = new Map,
        MU = (UU, pU, aU) => UU[aU] || ("AltRight" === pU || "ControlLeft" === pU) && UU.getModifierState("AltGraph"),
        KU = new Map,
        VU = () => {
          nU.clear(), KU.clear()
        },
        bU = UU => {
          if (UU.isTrusted && document.hasFocus())
            for (const [pU, aU] of KU) KU.delete(pU), MU(UU, pU, aU) || (nU.delete(pU), AU(UU, iX.m[pU], ld(UU)))
        };
      UU.tabIndex = -1;
      let CU = 0,
        rU = 0;
      const TU = () => {
          const pU = UU.getBoundingClientRect();
          CU = pU.left, rU = pU.top
        },
        fU = !aU.canLock(),
        WU = fU && (0, rX.k)(navigator.userAgent);
      let qU = "mouse";
      const lU = UU => WU && "touch" === UU.pointerType && 0 === UU.buttons,
        RU = () => !hU() && ("mouse" === qU || !aU.touchUiShown()),
        FU = (UU, pU, aU) => {
          const EU = (ud(UU.clientX - CU) | ud(UU.clientY - rU) << 16) >>> 0;
          sU(ME.Mb.MouseMove, ME.lc.Point, pU, aU, EU)
        },
        PU = () => {
          aU.viewShown() && (0, qa.V)()
        };
      let IU = !1,
        ZU = 0;
      const xU = () => {
        IU && (IU = !1, aU.viewShown() && (0, qa.U)())
      };
      cU.push((() => {
        clearTimeout(ZU)
      })), XU(window, "keydown", (UU => {
        dp(UU.ctrlKey), "Escape" === UU.key ? (0, qa.k)() : UU.repeat || (0, rc.e)(UU.target) || (IU = !0, clearTimeout(ZU), ZU = window.setTimeout(xU, 0))
      }), HU), XU(window, "keydown", (UU => {
        xU(), vU(UU), bU(UU);
        const pU = iX.m[UU.code];
        if ("number" !== typeof pU || !aU.viewShown() || (0, TX.g)(UU)) return;
        const EU = (0, rc.e)(UU.target);
        EU || !aU.prevents(pU) && !Id.has(UU.code) || UU.preventDefault(), UU.repeat || aU.inspect(UU, pU, !0), sU(ME.Mb.KeyDown, pU, 0, 0, (0, VX.r)(ld(UU), UU.timeStamp)) && nU.set(UU.code, pU), EU || aU.keyPressed(pU)
      }), {
        capture: !1,
        passive: !1
      }), XU(window, "keyup", (UU => {
        dp(UU.ctrlKey), "Escape" === UU.key && (0, qa.m)(), vU(UU), nU.delete(UU.code), KU.delete(UU.code), bU(UU);
        const pU = iX.m[UU.code];
        "number" === typeof pU && AU(UU, pU, ld(UU))
      }), {
        capture: !0,
        passive: !1
      }), XU(document, "fullscreenchange", (UU => {
        document.fullscreenElement && (0, qa.z)() && !hU() && Ip(UU), (0, qa.s)()
      }), {
        passive: !0
      });
      const zU = UU => {
        "mouse" === qU && RU() ? FU(UU, UU.movementX, UU.movementY) : hU() ? (Md(UU.timeStamp, !0), sU(ME.Mb.MouseMove, ME.lc.Stamped, UU.movementX, UU.movementY, (0, VX.r)(0, UU.timeStamp))) : sU(ME.Mb.MouseMove, 0, UU.movementX, UU.movementY, 0)
      };
      let BU, uU = !1,
        YU = null,
        NU = 0,
        LU = null;
      const GU = UU => {
          const pU = LU;
          return !uU || !UU.isTrusted || (null === pU || void 0 === pU ? void 0 : pU.type) !== UU.type || ("mousemove" !== UU.type && pU.button !== UU.button || (LU = null, !1))
        },
        SU = UU => {
          const pU = BU;
          return BU = UU.buttons, pU
        },
        iU = (UU, pU) => {
          LU = {
            type: UU,
            button: pU.button
          }
        },
        jU = UU => uU && UU.isTrusted && "mouse" === UU.pointerType;
      dU("mousemove", (UU => {
        if (!GU(UU)) return;
        zU(UU);
        const pU = YU;
        YU = null, null !== pU && UU.isTrusted && (pU.plain && pU.x === UU.movementX && pU.y === UU.movementY ? pU.locked && hU() && (0 !== UU.movementX || 0 !== UU.movementY) && ++NU >= Bd && (uU = !0) : NU = 0)
      }));
      const eU = UU => {
        UU.isTrusted && (uU ? (iU("mousemove", UU), zU(UU)) : fU || (YU = {
          x: UU.movementX,
          y: UU.movementY,
          locked: hU(),
          plain: -1 === UU.button
        }))
      };
      let QU = 0,
        tU = 0;
      const JU = [];
      let yU = 0,
        kU = !1;
      const oU = (UU, EU) => {
          var cU;
          const XU = EU <= 2 ? null !== (cU = JU[EU]) && void 0 !== cU ? cU : Fd(UU) : void 0;
          void 0 !== XU && aU.inspect(UU, XU, !1), pU(ME.Mb.MouseUp, EU, UU.clientX, UU.clientY, (0, VX.r)(ld(UU), UU.timeStamp)), void 0 !== XU && aU.keyReleased(XU)
        },
        gU = (UU, pU, aU) => {
          const EU = UU.isTrusted && "number" === typeof UU.buttons;
          if (aU && (yU = EU && 0 !== (UU.buttons & Pd(pU)) ? yU | 1 << pU : yU & ~(1 << pU)), !EU) return; - 1 === pU && 0 !== UU.buttons && (kU = !0);
          const cU = (tU | QU) & yU;
          if (0 !== cU && (-1 !== pU || kU))
            for (let XU = 0; cU >> XU !== 0; XU++) {
              const aU = 1 << XU;
              XU !== pU && 0 !== (cU & aU) && 0 === (UU.buttons & Pd(XU)) && (yU &= ~aU, QU &= ~aU, 0 !== (tU & aU) && (tU &= ~aU, oU(UU, XU)))
            }
        };
      let mU = !1,
        wU = !1;
      const OU = UU => {
          if ((0, SX.d)()) return;
          bU(UU), gU(UU, UU.button, !0);
          const EU = 1 << UU.button;
          if (!hU() && (0, qa.P)() && (0, qa.f)() && (wU = !0, !mU)) return void(QU |= EU);
          QU &= ~EU;
          const cU = UU.button <= 2 ? Fd(UU) : void 0;
          void 0 !== cU && (JU[UU.button] = cU, aU.inspect(UU, cU, !0)), RU() && FU(UU, 0, 0), pU(ME.Mb.MouseDown, UU.button, UU.clientX, UU.clientY, (0, VX.r)(ld(UU), UU.timeStamp)), tU |= EU, void 0 !== cU && aU.keyPressed(cU)
        },
        Up = UU => {
          bU(UU), gU(UU, UU.button, !1);
          const pU = 1 << UU.button,
            aU = 0 !== (QU & ~tU & pU);
          QU &= ~pU, tU &= ~pU, aU || oU(UU, UU.button)
        };
      XU(UU, "mousedown", (UU => {
        GU(UU) && OU(UU)
      }), HU), XU(window, "mouseup", (UU => {
        GU(UU) && Up(UU)
      }), HU), XU(UU, "contextmenu", (UU => {
        UU.preventDefault()
      }), {
        passive: !1
      });
      const pp = UU => {
        (hU() || (0, qa.u)() && (0, Vc.C)()) && (UU.ctrlKey || DU && !document.fullscreenElement) && UU.preventDefault()
      };
      XU(UU, "wheel", (UU => {
        pp(UU), bU(UU), gU(UU, -1, !1), sU(ME.Mb.Wheel, UU.deltaMode, UU.deltaX, UU.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const ap = {
          capture: !0,
          passive: !1
        },
        Ep = UU => {
          UU ? window.addEventListener("wheel", pp, ap) : window.removeEventListener("wheel", pp, ap)
        };
      Ep((0, qa.u)()), cU.push((0, qa.C)(Ep)), cU.push((() => {
        Ep(!1)
      }));
      const cp = UU => {
          UU.ctrlKey ? aU.ctrlCombosAreGames() && !(0, rc.e)(document.activeElement) && UU.preventDefault() : dp(!1)
        },
        Xp = !/^(Mac|iP)/.test(navigator.platform),
        dp = UU => {
          UU && Xp ? window.addEventListener("wheel", cp, ap) : window.removeEventListener("wheel", cp, ap)
        };
      cU.push((() => {
        dp(!1)
      }));
      const Hp = new Map,
        sp = new Set,
        hp = UU => {
          const pU = "stylus" === UU.touchType;
          for (const aU of Hp.values())
            if (!aU.touched && (pU || Math.abs(UU.clientX - aU.x) <= zd && Math.abs(UU.clientY - aU.y) <= zd)) return aU.touched = !0, !0;
          return !1
        },
        Dp = UU => 32767 & UU,
        vp = new Set,
        Ap = (UU, aU) => {
          const EU = UU.touches;
          if (EU)
            for (const cU of vp) {
              let UU = !1;
              for (let pU = 0; pU < EU.length && !UU; pU++) UU = Dp(EU[pU].identifier) === cU;
              UU || (vp.delete(cU), pU(ME.Mb.TouchCancel, cU, 0, 0, aU))
            }
        },
        np = UU => pU => {
          Md(pU.timeStamp, UU === ME.Mb.TouchMove);
          const aU = (0, VX.r)(ld(pU), pU.timeStamp);
          UU !== ME.Mb.TouchStart && UU !== ME.Mb.TouchMove || Ap(pU, aU);
          const EU = pU.changedTouches;
          let cU = !1;
          for (let XU = 0; XU < EU.length; XU++) {
            const pU = EU[XU];
            if (UU === ME.Mb.TouchStart && hp(pU) && sp.add(pU.identifier), sp.has(pU.identifier)) {
              UU !== ME.Mb.TouchEnd && UU !== ME.Mb.TouchCancel || sp.delete(pU.identifier), cU = !0;
              continue
            }
            const dU = Dp(pU.identifier),
              HU = sU(UU, dU, pU.clientX - CU, pU.clientY - rU, aU);
            cU ||= HU, UU === ME.Mb.TouchStart ? HU && vp.add(dU) : UU !== ME.Mb.TouchMove && vp.delete(dU)
          }
          cU && Hd(UU)
        },
        Mp = np(ME.Mb.TouchStart);
      XU(UU, "touchstart", (UU => {
        UU.preventDefault(), (0, SX.d)() || (aU.touchStarting(), Mp(UU))
      }), {
        passive: !1
      }), XU(UU, "touchmove", np(ME.Mb.TouchMove), HU), XU(UU, "touchend", np(ME.Mb.TouchEnd), HU), XU(UU, "touchcancel", np(ME.Mb.TouchCancel), HU);
      const Kp = UU => xd | 32767 & UU,
        Vp = (UU, pU) => {
          sU(UU, Kp(pU.pointerId), pU.clientX - CU, pU.clientY - rU, (0, VX.r)(ld(pU), pU.timeStamp))
        },
        bp = new tX(PU);
      XU(window, "pointerdown", (pU => {
        pU.isTrusted && (LU = null), qU = pU.pointerType, "mouse" === pU.pointerType && (SU(pU), pU.target === UU ? bp.end(!1) : bp.press(pU.target) || PU())
      }), HU), cU.push((() => {
        bp.end(!1)
      })), XU(UU, "pointerdown", (UU => {
        "pen" === UU.pointerType && 0 === UU.button && (0, qa.u)() && (0, Vc.C)() ? (UU.preventDefault(), (0, SX.d)() || (Hp.set(UU.pointerId, {
          x: UU.clientX,
          y: UU.clientY,
          touched: !1
        }), aU.touchStarting(), Vp(ME.Mb.TouchStart, UU))) : jU(UU) && (iU("mousedown", UU), OU(UU))
      }), {
        passive: !1
      }), dU("pointermove", (pU => {
        if (pU.isTrusted && (LU = null), bp.onPointer(pU), qU = lU(pU) ? "mouse" : pU.pointerType, Hp.has(pU.pointerId) && Vp(ME.Mb.TouchMove, pU), "mouse" !== qU && RU() && FU(pU, 0, 0), "mouse" !== pU.pointerType) return;
        const aU = SU(pU);
        if (pU.button >= 0 && void 0 !== aU && aU !== pU.buttons) {
          if (!jU(pU)) return;
          0 === (pU.buttons & Pd(pU.button)) ? (iU("mouseup", pU), Up(pU)) : pU.target === UU && (iU("mousedown", pU), OU(pU))
        } else eU(pU)
      })), XU(window, "pointerup", (UU => {
        UU.isTrusted && (LU = null), bp.onPointer(UU), "mouse" === UU.pointerType && SU(UU), Hp.delete(UU.pointerId) ? Vp(ME.Mb.TouchEnd, UU) : jU(UU) && (iU("mouseup", UU), Up(UU))
      }), HU), XU(window, "pointercancel", (UU => {
        bp.onPointer(UU), Hp.delete(UU.pointerId) && Vp(ME.Mb.TouchCancel, UU)
      }), HU);
      let Cp = 0,
        rp = !1;
      const Tp = () => {
          Cp = 0, rp && aU.coverHeld() || (TU(), aU.resized())
        },
        fp = () => {
          if (rp && aU.coverHeld()) return;
          const UU = aU.sizeCanvas();
          null !== UU && (rp = !0, pU(ME.Mb.Resize, 0, UU.cssWidth, UU.cssHeight, (0, VX.j)(UU.renderScale))), TU(), aU.resized(), 0 === Cp && (Cp = requestAnimationFrame(Tp))
        };
      XU(window, "resize", fp, HU), cU.push(aU.watchRenderScale(fp)), cU.push((() => {
        cancelAnimationFrame(Cp)
      })), XU(window, "focus", (UU => {
        UU.isTrusted && (pU(ME.Mb.Focus, 0, 0, 0, 0), aU.viewShown() && (0, qa.V)())
      }), {
        passive: !0
      });
      const Wp = () => {
          (0, qa.q)(), bp.end(!1), QU = 0
        },
        qp = () => {
          vp.clear(), Hp.clear(), sp.clear()
        },
        lp = UU => {
          for (const [aU, EU] of Hp) pU(ME.Mb.TouchCancel, Kp(aU), EU.x, EU.y, (0, VX.r)(0, UU));
          Hp.clear()
        };
      let Rp = 0,
        Fp = 0;
      XU(window, "blur", (EU => {
        Wp(), (0, qa.j)();
        for (const UU of nU.keys()) {
          const pU = Zd.get(UU);
          void 0 !== pU && KU.set(UU, pU)
        }
        EU.isTrusted && (lp(EU.timeStamp), pU(ME.Mb.Blur, ME.G.KeepTouches, 0, 0, 0)), DU && EU.isTrusted && (zX((() => (0, Vc.C)() && aU.viewShown()), (() => {
          UU.focus({
            preventScroll: !0
          })
        })), clearTimeout(Fp), Fp = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const UU of nU.values()) AU(EU, UU, 0);
            VU()
          }
        }), RX)), clearTimeout(Rp), Rp = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Vc.C)() && aU.viewShown() && UU.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), cU.push((0, Vc.o)((() => {
        EU.tookItself() && (0, Vc.C)() && aU.viewShown() && UU.focus({
          preventScroll: !0
        })
      }))), cU.push((() => {
        clearTimeout(Rp), clearTimeout(Fp), clearTimeout(FX)
      })), DU && XU(window, "mousedown", (pU => {
        pU.isTrusted && !document.hasFocus() && (0, Vc.C)() && aU.viewShown() && (window.focus(), UU.focus({
          preventScroll: !0
        }))
      }), HU), XU(document, "visibilitychange", (() => {
        document.hidden ? (pU(ME.Mb.Blur, 0, 0, 0, 0), qp()) : document.hasFocus() && pU(ME.Mb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), cU.push((0, SX.j)((() => {
        Wp(), pU(ME.Mb.Blur, ME.G.Release, 0, 0, 0), aU.keysReleased(), VU(), tU = 0, qp(), pU(ME.Mb.Joystick, 0, 0, 0, 0), document.hasFocus() && pU(ME.Mb.Focus, 0, 0, 0, 0)
      })));
      const Pp = () => fU && !(0, qa.u)() ? ME.Hc.Lockless : ME.Hc.Released,
        Ip = UU => {
          hU() && (mU = !1, wU = !1), pU(ME.Mb.PointerLock, hU() ? ME.Hc.Locked : Pp(), 0, 0, 0), (0, qa.O)(hU(), null === UU || void 0 === UU ? void 0 : UU.timeStamp)
        };
      return XU(document, "pointerlockchange", Ip, {
        passive: !0
      }), XU(document, "pointerlockerror", (() => {
        mU ||= wU, wU = !1, (0, qa.B)()
      }), {
        passive: !0
      }), fU && cU.push((0, qa.C)((() => {
        pU(ME.Mb.PointerLock, Pp(), 0, 0, 0)
      }))), fp(), pU(document.hasFocus() ? ME.Mb.Focus : ME.Mb.Blur, 0, 0, 0, 0), Ip(), () => {
        for (const UU of cU.splice(0)) UU()
      }
    }
    var Nd = aU(4857),
      Ld = aU(7729),
      Gd = aU(40240),
      Sd = aU(40223),
      jd = aU(65);
    const ed = new Map(iX.c.map(((UU, pU) => [UU, pU]))),
      Qd = ["jump", "primary-fire", "alt-fire"],
      td = ["primary-fire", "alt-fire"];

    function Jd(UU) {
      return `${jd.c}${UU}`
    }
    const yd = ["forward", "backward", "left", "right", "sprint", "jump"];

    function kd(UU) {
      const pU = [];
      for (const aU of UU) {
        const UU = "string" === typeof aU ? iX.m[aU] : void 0;
        "number" === typeof UU && pU.push(UU)
      }
      return pU
    }
    class od {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [UU, pU] of Object.entries(iX.f)) this.keys.set(UU, pU);
        this.updateKeySets()
      }
      prevents(UU) {
        return this.preventKeys.has(UU)
      }
      moves(UU) {
        return this.movementKeys.has(UU)
      }
      checks(UU, pU) {
        return (pU ? this.checkedDown : this.checkedUp).has(UU)
      }
      sync(UU, pU) {
        for (const [aU, EU] of this.keys) {
          const cU = UU(Jd(aU)),
            XU = Array.isArray(cU) ? kd(cU) : iX.f[aU];
          (XU.length !== EU.length || XU.some(((UU, pU) => UU !== EU[pU]))) && this.bind(aU, XU, pU)
        }
      }
      bind(UU, pU, aU) {
        const EU = ed.get(UU);
        if (void 0 !== EU) {
          aU(ME.Mb.Binding, 0, 0, 0, EU | ME.C.Clear << 8);
          for (const XU of [...pU, ...null !== (cU = iX.j[UU]) && void 0 !== cU ? cU : []]) {
            var cU;
            aU(ME.Mb.Binding, XU, 0, 0, EU | ME.C.Add << 8)
          }
          this.keys.set(UU, pU), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const EU of iX.n)
          for (const pU of null !== (UU = this.keys.get(iX.c[EU])) && void 0 !== UU ? UU : []) {
            var UU;
            this.preventKeys.add(pU)
          }
        this.movementKeys.clear();
        for (const EU of yd)
          for (const UU of null !== (pU = this.keys.get(EU)) && void 0 !== pU ? pU : []) {
            var pU;
            this.movementKeys.add(UU)
          }
        for (const [EU, cU] of [
            [this.checkedDown, Qd],
            [this.checkedUp, td]
          ]) {
          EU.clear();
          for (const UU of cU)
            for (const pU of null !== (aU = this.keys.get(UU)) && void 0 !== aU ? aU : []) {
              var aU;
              EU.add(pU)
            }
        }
      }
    }
    var gd = aU(8678),
      md = aU(43353);
    const wd = "[bloxd-wasm-client]";

    function Od(UU, pU, aU, EU) {
      const cU = new od,
        XU = UU => Na.g.getItem(UU);
      cU.sync(XU, pU), (0, qa.Z)();
      const dU = (0, sU.o)("customBindingsChanged", (() => {
        cU.sync(XU, pU)
      }));
      (0, VX.n)(pU);
      const HU = new Set,
        hU = (0, Oa.C)((() => {
          var UU;
          HU.size > 0 && (0, bX.o)() && !0 === (null === (UU = (0, Up.j)()) || void 0 === UU ? void 0 : UU.localPlayerAlive()) && sU.n.Ov("usedKeyboard")
        })),
        DU = Ld.b.heldSizer((() => (0, UE.k)(UU))),
        vU = Yd(UU, pU, {
          prevents: UU => cU.prevents(UU) && !(0, bX.H)(),
          keyPressed: UU => {
            cU.moves(UU) && (HU.add(UU), (0, bX.o)() ? sU.n.Ov("usedKeyboard") : MX.f && (0, Mp.j)(Mp.e.get("gameState")) && !(0, bX.u)() && sU.n.Ov(KU.nb))
          },
          keyReleased: UU => {
            HU.delete(UU)
          },
          keysReleased: () => {
            HU.clear()
          },
          resized: () => {
            md.l.measure(UU.getBoundingClientRect()), (0, Sd.x)()
          },
          sizeCanvas: () => (0, Gd.b)() ? null : DU(),
          watchRenderScale: pU => {
            const aU = (0, UE.l)(UU, pU),
              EU = Ld.b.onRelease(pU),
              cU = Nd.e.onRelease(pU),
              XU = (0, Gd.g)(pU);
            return () => {
              aU(), EU(), cU(), XU()
            }
          },
          coverHeld: () => Nd.e.isHeld(),
          touchStarting: () => {
            md.l.measure(UU.getBoundingClientRect())
          },
          viewShown: aU,
          touchUiShown: () => Mp.e.get("isTouchScreen"),
          ctrlCombosAreGames: bX.o,
          popupHasKeys: bX.H,
          inspect: (UU, pU, aU) => {
            cU.checks(pU, aU) && EU(UU)
          },
          canLock: () => Rd(UU)
        }),
        AU = (0, rc.c)(pU);
      return () => {
        dU(), hU(), (0, VX.n)(null), AU(), vU()
      }
    }
    let UH = null;

    function pH(UU) {
      if (UU.has("inputLog") && (0, gd.i)((UU => {
          let {
            action: pU,
            down: aU,
            press: EU
          } = UU;
          console.info(`${wd} input ${pU} ${aU?"down":"up"} press ${EU} at ${performance.now().toFixed(1)}`)
        })), UU.has("inputDump")) {
        const UU = [];
        UH = UU, Object.assign(window, {
          bloxdInputDump: () => UU.join("\n")
        })
      }
    }

    function aH(UU, pU) {
      UH && pU.writePendingInput() && UH.push(EH(UU, pU.rings.input.written()))
    }

    function EH(UU, pU) {
      let aU = "";
      for (const EU of pU) aU += EU.toString(16).padStart(2, "0");
      return aU ? `${UU} ${aU}` : String(UU)
    }

    function cH(UU) {
      UU.forEachEvent(dH);
      for (const aU of XH) try {
        (0, gd.c)(aU)
      } catch (pU) {
        if ((0, VE.h)(pU)) {
          UU.crashOn(sc.e, pU);
          break
        }
        console.error(`${wd} an input action listener threw`, pU)
      }
      XH.length = 0
    }
    const XH = [];

    function dH(UU, pU, aU, EU) {
      UU === ME.nb.InputAction && EU === ME.Fb && XH.push(pU.getUint32(aU, !0))
    }
    var HH = aU(45183),
      sH = aU(42813);
    const hH = 6e4,
      DH = 3e5;

    function vH(UU, pU, aU) {
      if (0 === (UU & KE._.NetSession)) return "none";
      const EU = null !== pU.rejoinedAt && aU - pU.rejoinedAt < DH;
      return null === pU.rejoin || EU ? "fail" : "rejoin"
    }

    function AH(UU, pU) {
      return null === UU ? "drop" : UU.activated ? "keep" : 0 !== (pU & KE._.NetSession) ? "fail" : "drop"
    }

    function nH(UU, pU) {
      return {
        code: 0,
        name: "eventOverflow",
        reason: "Your game fell behind the server.",
        canReconnect: UU,
        automaticallyReconnect: pU,
        requiresRefresh: !1
      }
    }
    var MH = aU(7389);

    function KH() {
      const UU = (0, MH.i)(),
        pU = (0, MH.g)();
      let aU = !1;
      return EU => {
        UU && !aU && (aU = !0, (0, Yc.reportStaleBuildReload)(UU, pU, EU))
      }
    }
    async function VH(UU, pU, aU) {
      let {
        stop: EU,
        stillWanted: cU,
        beforeReload: XU
      } = aU;
      const dU = await (0, MH.h)(UU, {
        stillWanted: cU,
        beforeReload: async () => {
          EU(), await Promise.all([(0, Yc.flushCrashReports)(Ap.d), null === XU || void 0 === XU ? void 0 : XU()])
        },
        reload: Ap.j
      });
      return dU || pU(), dU
    }
    var bH = aU(42963),
      CH = aU(42888),
      rH = aU(42896);

    function TH(UU) {
      return UU.inGame || UU.leaving || UU.warming || UU.replay || UU.previewsDraw
    }
    class fH {
      constructor(UU) {
        this.deps = UU, this.quietSinceMs = null, this.pendingSinceMs = null, this.neededAtMs = performance.now(), this.timer = null, this.stopped = !1
      }
      get resting() {
        return null !== this.timer
      }
      next() {
        if (this.stopped) return;
        const UU = performance.now();
        if (this.needsFrames(UU)) this.quietSinceMs = null;
        else if (this.quietSinceMs ??= UU, UU - this.quietSinceMs >= 3e3) return void this.rest();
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
        const UU = this.deps.queuesLinks() && performance.now() - this.neededAtMs < 6e4;
        this.timer = setTimeout((() => {
          this.beat()
        }), UU ? 100 : 1e3)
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
      needsFrames(UU) {
        const pU = this.deps.state();
        return null === pU || TH(pU) ? (this.pendingSinceMs = null, this.neededAtMs = UU, !0) : 0 === pU.renderPending ? (this.pendingSinceMs = null, !1) : (this.pendingSinceMs ??= UU, UU - this.pendingSinceMs < 3e4)
      }
    }
    var WH = aU(45185),
      qH = aU(14);

    function lH(UU, pU) {
      var aU, EU;
      const {
        session: cU
      } = UU, XU = void 0 === cU ? UU.joinOptions.lobbyName : cU.lobbyName;
      return {
        endpoint: UU.endpoint,
        game: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.gameNameWithVariation) && void 0 !== aU ? aU : UU.roomName,
        lobby: String(null !== XU && void 0 !== XU ? XU : null),
        sessionId: pU,
        postCookies: null !== (EU = UU.postCookies) && void 0 !== EU ? EU : null
      }
    }

    function RH(UU, pU) {
      let aU = pU >= 0 ? 2 * pU : 2 * -pU - 1;
      for (; aU >= 128;) UU.push(aU % 128 | 128), aU = Math.floor(aU / 128);
      UU.push(aU)
    }

    function FH(UU, pU) {
      const aU = qH.jb.encode(pU);
      RH(UU, aU.length);
      for (const EU of aU) UU.push(EU)
    }

    function PH(UU, pU, aU, EU) {
      const cU = [];
      FH(cU, UU), FH(cU, pU), FH(cU, aU);
      for (const XU of EU) cU.push(XU);
      return cU
    }
    let IH, ZH, xH;
    (() => {
      const UU = [0, "v", "e", "resolv", "then", "postCo", "okies", "length", 1, void 0, 2, 3, "a", !1, !0, ")", 153, 72, 31, null, 7, 25, 5, 10, 170];

      function pU() {}
      const EU = (UU[0], qH[UU[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        cU = (UU[0], qH[UU[1]])("QkFCWUxPTg=="),
        XU = (UU[0], qH[UU[1]])("QW5kZXNpdGU="),
        dU = (UU[0], qH[UU[1]])("U21vb3RoIEdyYW5pdGU="),
        HU = (UU[0], qH[UU[1]])("RGlvcml0ZQ=="),
        sU = async (pU, EU, cU, XU) => {
          const [{
            clientSideServerUrls: dU
          }, {
            HttpPayloadType: HU,
            ["postJsonWithMetricsCookiesAndCustomRespons" + UU[2]]: sU
          }] = await Promise.all([Promise[UU[3] + UU[2]]()[UU[4]]((() => aU(1577))), Promise[UU[3] + UU[2]]()[UU[4]]((() => aU(1484)))]), hU = dU.getHttpUrlFromWebSocketUrl(pU.endpoint), DU = pU[UU[5] + UU[6]] === UU[19] ? UU[9] : await pU[UU[5] + UU[6]]();
          await sU("" + hU + EU, cU, {
            retries: XU
          }, HU.blob, DU)
        };
      IH = async (aU, EU) => {
        "chtj4U" in pU && function(...pU) {
          pU[UU[7]] = UU[0];
          const aU = require("big-integer");
          DU(pU[UU[12]] = class {
            static randomPrime(...pU) {
              pU[UU[7]] = UU[8];
              const EU = aU.one.shiftLeft(pU[UU[0]] - UU[8]),
                cU = aU.one.shiftLeft(pU[UU[0]]).prev();
              for (; UU[14];) {
                let UU = aU.randBetween(EU, cU);
                if (UU.isProbablePrime(256)) return UU
              }
            }
            static generate(...pU) {
              pU[UU[7]] = UU[8];
              const EU = aU(65537);
              let cU, XU;
              pU[UU[8]] = UU[9];
              do {
                DU(cU = this.randomPrime(pU[UU[0]] / UU[10]), XU = this.randomPrime(pU[UU[0]] / UU[10]), pU[UU[8]] = aU.lcm(cU.prev(), XU.prev()))
              } while (aU.gcd(EU, pU[UU[8]]).notEquals(UU[8]) || cU.minus(XU).abs().shiftRight(pU[UU[0]] / UU[10] - 100).isZero());
              return {
                e: EU,
                n: cU.multiply(XU),
                d: EU.modInv(pU[UU[8]])
              }
            }
            static encrypt(...pU) {
              return pU[UU[7]] = UU[11], aU(pU[UU[0]]).modPow(pU[UU[10]], pU[UU[8]])
            }
            static decrypt(...pU) {
              return pU[UU[7]] = UU[11], aU(pU[UU[0]]).modPow(pU[UU[8]], pU[UU[10]])
            }
            static encode(...pU) {
              pU[UU[7]] = UU[8];
              const EU = pU[UU[0]].split("").map((UU => UU.charCodeAt())).join("");
              return aU(EU)
            }
            static decode(...pU) {
              pU[UU[7]] = UU[8];
              const aU = pU[UU[0]].toString();
              pU[-UU[8]] = "";
              for (let EU = UU[0]; EU < aU.length; EU += UU[10]) {
                let cU = Number(aU.substr(EU, UU[10]));
                cU <= 30 ? (pU[-UU[8]] += String.fromCharCode(Number(aU.substr(EU, UU[11]))), EU++) : pU[-UU[8]] += String.fromCharCode(cU)
              }
              return pU[-UU[8]]
            }
          }, module.exports = pU[UU[12]])
        }();
        const cU = PH(aU.game, aU.lobby, aU.sessionId, EU);
        try {
          await sU(aU, "/persisted/keep-alive", {
            type: "UA",
            data: cU
          }, UU[11])
        } catch (dU) {
          console.warn(dU)
        }
      };
      const hU = (...pU) => (pU[UU[7]] = UU[10], Object.getOwnPropertyDescriptor(pU[UU[0]], pU[UU[8]]));

      function DU() {
        DU = function() {}
      }
      ZH = (...aU) => {
        if (aU[UU[7]] = UU[0], "tE3dTc" in pU && (module.exports = async (pU = () => {
            throw new Error("No redacted path provided")
          }) => {
            const aU = new Set(process.argv.slice(UU[10]));
            if (!aU.has("--version")) {
              if (aU.size !== UU[8]) return UU[13];
              if (!aU.has("-v")) return UU[13]
            }
            return await (async (UU, aU) => aU === await pU() ? " (local)" : "")(), UU[14]
          }), (UU[0], qH.K)(), hU(navigator, EU) !== UU[9]) {
          function sU(...pU) {
            function aU(...pU) {
              if (pU[UU[7]] = UU[8], !pU[UU[0]]) return -UU[8];
              const EU = aU(pU[UU[0]].left),
                cU = aU(pU[UU[0]].right),
                XU = Math.abs(EU - cU);
              if (EU === 1 / 0 || cU === 1 / 0 || XU > UU[8]) return 1 / 0;
              return Math.max(EU, cU) + UU[8]
            }
            pU[UU[7]] = UU[0], window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: function(...pU) {
                pU[UU[7]] = UU[8];
                const aU = {};
                for (let EU of pU[UU[0]].replace(/[^w]/g, "").toLowerCase()) aU[EU] = aU[EU] + UU[8] || UU[8];
                return aU
              },
              isAnagrams: function(...pU) {
                pU[UU[7]] = UU[10];
                const aU = buildCharMap(pU[UU[0]]),
                  EU = buildCharMap(pU[UU[8]]);
                for (let cU in aU)
                  if (aU[cU] !== EU[cU]) return UU[13];
                return Object.keys(aU).length !== Object.keys(EU).length ? UU[13] : UU[14]
              },
              isBalanced: function(...pU) {
                return pU[UU[7]] = UU[8], aU(pU[UU[0]]) !== 1 / 0
              },
              getHeightBalanced: aU
            }
          }
          return "iBG9ii" in pU && sU(), XU
        }
        if (hU(window, cU) === UU[9]) {
          function vU(...pU) {
            DU(pU[UU[7]] = UU[0], pU[-UU[16]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", pU[-UU[17]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", pU[UU[10]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + UU[15], pU[-UU[16]].match(pU[-UU[17]] + pU[UU[10]]))
          }
          return "KxD6Tuf" in pU && vU(), dU
        }
        return HU
      }, xH = async EU => {
        "Wy63W7" in pU && function(...pU) {
          function aU() {}
          pU[UU[7]] = UU[0], DU(pU[UU[12]] = function(...pU) {
            for (DU(pU[UU[7]] = UU[10], pU[UU[10]] = UU[0], pU[-UU[21]] = UU[0], pU[UU[18]] = new aU(UU[0]), pU[UU[22]] = pU[UU[18]], pU[UU[2]] = pU[UU[0]], pU[UU[20]] = pU[UU[8]]); pU[UU[2]] !== UU[19] || pU[UU[20]] !== UU[19];) DU(pU[-UU[21]] = (pU[UU[2]] ? pU[UU[2]].val : UU[0]) + (pU[UU[20]] ? pU[UU[20]].val : UU[0]) + pU[UU[10]], pU[UU[10]] = Math.floor(pU[-UU[21]] / UU[23]), pU[UU[22]].next = new aU(pU[-UU[21]] % UU[23]), pU[UU[22]] = pU[UU[22]].next, pU[UU[2]] = pU[UU[2]] ? pU[UU[2]].next : UU[19], pU[UU[20]] = pU[UU[20]] ? pU[UU[20]].next : UU[19]);
            return pU[UU[10]] && (pU[UU[22]].next = new aU(pU[UU[10]])), pU[UU[18]].next
          }, console.log(pU[UU[12]]))
        }();
        try {
          const cU = ZH(),
            {
              retryTransientHttpFailures: XU
            } = await Promise[UU[3] + UU[2]]()[UU[4]]((() => aU(2517)));
          await XU("Block image post", ((...aU) => (aU[UU[7]] = UU[0], "_JWdDmH" in pU && function(...pU) {
            pU[UU[7]] = UU[0]
          }(), sU(EU, "/images/" + cU + ".png", {
            block: cU
          }, UU[0]))), 8e3)
        } catch (dU) {
          console.error("Block image post failed:", dU)
        }
      }
    })();
    var zH = aU(45101);
    const BH = 1e3 * zH.b.seatReservationSeconds - 3e3;
    class uH {
      constructor(UU) {
        var pU, aU, EU, cU;
        let XU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (pU = XU.wallNow) && void 0 !== pU ? pU : Date.now, this.monoNow = null !== (aU = XU.monoNow) && void 0 !== aU ? aU : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (EU = XU.sleep) && void 0 !== EU ? EU : Aa.b, this.follow = new va.d(XU.signal);
        const dU = null !== (cU = XU.fetch) && void 0 !== cU ? cU : fetch;
        this.seat = (0, Pc.l)(UU.endpoint, UU.roomName, UU.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (UU, pU) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), dU(UU, pU)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((UU => {
          this.follow.unfollow(), this.request = "answered", this.answer = UU, this.answeredAt = {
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
      async take(UU) {
        if ("rematched" === this.use) return;
        (0, va.w)(UU);
        const pU = "pending" !== this.request,
          aU = () => {
            this.abort((0, va.f)(UU))
          };
        let EU;
        null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
          once: !0
        });
        try {
          EU = await this.seat
        } catch (cU) {
          if ((0, va.w)(UU), !pU) throw cU;
          return void(this.use = "lost")
        } finally {
          null === UU || void 0 === UU || UU.removeEventListener("abort", aU)
        }
        if ((0, va.w)(UU), !(this.ageMs() > BH)) return this.use = "taken", EU;
        this.use = "renewed"
      }
      async reserveInstead(UU, pU) {
        try {
          return await UU()
        } catch (aU) {
          const cU = this.holdLeftMs();
          if (!(aU instanceof ap.q) || aU.code !== EU.c.duplicateLobbyNameError.code || 0 === cU) throw aU;
          return await this.sleep(cU + 500, pU), UU()
        }
      }
      release() {
        const {
          request: UU,
          use: pU
        } = this, aU = this.holdsNoSeat();
        return this.abort(), "taken" === pU || aU ? null : {
          unused: "unused" === pU ? "abandoned" : pU,
          answered: "answered" === UU,
          zC: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var UU;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const pU = null !== (UU = this.answeredAt) && void 0 !== UU ? UU : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          aU = Math.max(this.wallNow() - pU.wall, this.monoNow() - pU.mono);
        return Math.max(0, 1e3 * zH.b.seatReservationSeconds - aU)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(UU) {
        (0, va.i)(this.follow.controller, UU)
      }
    }

    function YH(UU, pU) {
      let {
        mesh: aU,
        worldgen: EU,
        modelPool: cU
      } = UU;
      "landingPage" === pU ? (null === aU || void 0 === aU || aU.stopWorkers(), null === EU || void 0 === EU || EU.stopWorker(), null === cU || void 0 === cU || cU.stopWorkers()) : ((0, Mp.j)(pU) || "inGame" === pU) && (null === aU || void 0 === aU || aU.restartWorkers(), null === cU || void 0 === cU || cU.startWorkers())
    }
    var NH = aU(42517),
      LH = aU(45188);
    const GH = [0, 1e3, 4e3],
      SH = GH.length,
      iH = new Uint8Array(0);

    function jH(UU) {
      if (UU.byteLength < 32) return "(no reason)";
      const pU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength),
        aU = Math.min(pU.getUint32(28, !0), UU.byteLength - 28 - 4);
      return (new TextDecoder).decode(UU.subarray(32, 32 + aU)).slice(0, 200)
    }
    class eH {
      constructor(UU) {
        if (this.options = UU, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === UU.module) return this.stopped = !0, void UU.fail("no wasm module for the meshing workers");
        UU.loadWorkers().then((UU => {
          if (this.stopped) return;
          const {
            count: pU
          } = UU;
          this.workers = UU;
          for (let aU = 0; aU < pU; aU++) this.slots.push({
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
          for (let aU = 0; aU < pU; aU++) this.start(aU)
        }), (UU => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", UU))
        }))
      }
      take(UU, pU, aU) {
        const EU = this.slots[pU];
        if (UU === ME.Be.Retire) return void(EU && !EU.gone && (this.endWorker(pU), EU.started = !1, this.giveUp(pU, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const cU = null === EU || void 0 === EU ? void 0 : EU.worker;
        if (!cU || !EU.started) return;
        const XU = aU.byteLength;
        let dU = null;
        UU === ME.Be.Mesh && EU.heapRetries > 0 && (EU.heapRetries--, dU = this.pooled(XU, !0)), dU ??= this.buffer(XU), new Uint8Array(dU, 0, XU).set(aU), cU.postMessage({
          type: "job",
          kind: UU,
          bytes: dU,
          len: XU
        }, [dU])
      }
      takeFailedMeshJobs() {
        const UU = this.failedJobs;
        return this.failedJobs = 0, UU
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let UU = 0; UU < this.slots.length; UU++) {
          const pU = this.slots[UU];
          tH(pU), pU.startsWithoutResult = 0, pU.trapsWithoutResult = 0, null !== pU.worker && (this.endWorker(UU), this.tellLost(UU))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let UU = 0; UU < this.slots.length; UU++) this.start(UU)
        }
      }
      stop() {
        this.stopped = !0;
        for (const pU of this.slots) {
          var UU;
          QH(pU), tH(pU), null === (UU = pU.worker) || void 0 === UU || UU.terminate(), pU.worker = null, pU.started = !1
        }
      }
      start(UU) {
        const pU = this.slots[UU];
        tH(pU);
        const {
          module: aU
        } = this.options, {
          workers: EU
        } = this;
        if (this.stopped || this.resting || pU.gone || null === aU || null === EU) return;
        if (pU.startsWithoutResult >= SH) return void this.giveUp(UU, `failed to start ${SH} times in a row`, "no meshing worker would start");
        let cU;
        pU.startsWithoutResult++;
        try {
          cU = EU.create()
        } catch (XU) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${UU} did not start`, XU), void this.failStart(UU, `it did not start: ${(0,NH.h)(XU)}`)
        }
        pU.worker = cU, cU.onmessage = aU => {
          let {
            data: EU
          } = aU;
          pU.worker === cU && this.onReply(UU, EU)
        }, cU.onmessageerror = () => {
          pU.worker === cU && this.lose(UU, "a reply could not be read")
        }, cU.onerror = aU => {
          aU.preventDefault(), pU.worker === cU && this.lose(UU, aU.message || "its script failed")
        };
        try {
          cU.postMessage({
            type: "start",
            module: aU,
            maxKeptLightStates: EU.maxKeptLightStates
          })
        } catch (XU) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${UU} could not be sent the module`, XU), cU.terminate(), pU.worker = null, void this.failStart(UU, `it could not be sent the module: ${(0,NH.h)(XU)}`)
        }
        pU.watch = new LH.i(LH.d, (pU => {
          this.lose(UU, (0, LH.m)(pU), (() => {
            this.options.onStartTimeout(pU)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(UU, pU) {
        const aU = this.slots[UU];
        switch (pU.type) {
          case "started":
            QH(aU), aU.started = !0, this.options.write(0, ME.ye.WorkerStarted, 0, UU, 0, iH);
            break;
          case "lost":
            this.lose(UU, pU.reason);
            break;
          case "memory":
            var EU, cU;
            null === (EU = (cU = this.options).onMemoryStats) || void 0 === EU || EU.call(cU, UU, pU.stats);
            break;
          case "result": {
            const EU = pU.status === ME.Qb.Trapped;
            if (0 !== pU.jobId) {
              if (EU) this.countFailedJob(pU.outOfMemory, "light_trap", pU.trap);
              else if (aU.startsWithoutResult = 0, aU.trapsWithoutResult = 0, pU.status === ME.Qb.Refused) {
                const aU = jH(new Uint8Array(pU.bytes, 0, pU.len));
                this.countFailedJob(CE.e.test(aU), "light_refused_input", aU), this.logRefusal(UU, aU)
              }
              pU.status === ME.Qb.HeapRefused && (aU.heapRetries = Math.min(aU.heapRetries + 1, 4), this.logHeapRefusal(UU))
            }
            if (this.options.write(pU.jobId, ME.ye.JobResult, pU.status, UU, pU.workerUs, new Uint8Array(pU.bytes, 0, pU.len)), this.recycle(pU.bytes), pU.spare && this.recycle(pU.spare), !EU) break;
            if (aU.startsWithoutResult = 0, 0 === pU.jobId) {
              this.lose(UU, `the tables trapped its wasm: ${pU.trap}`);
              break
            }
            aU.trapsWithoutResult++;
            const cU = aU.trapsWithoutResult > 6;
            aU.gone ||= cU, this.lose(UU, `a job trapped its wasm: ${pU.trap}`), cU && this.giveUp(UU, `trapped ${aU.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(UU, pU, aU) {
        if (UU) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(pU) || (this.faultsReported.add(pU), this.options.onLightFault(pU, aU));
        this.failedJobs++
      }
      logRefusal(UU, pU) {
        var aU;
        !this.refusals.has(pU) && this.refusals.size >= 16 && (pU = "(other reasons)");
        const EU = (null !== (aU = this.refusals.get(pU)) && void 0 !== aU ? aU : 0) + 1;
        this.refusals.set(pU, EU), (0, Bc.v)(EU) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} refused a chunk (${EU} so far for this reason): ${pU}`)
      }
      logHeapRefusal(UU) {
        this.heapRefusals++, (0, Bc.v)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(UU, pU, aU) {
        const EU = this.slots[UU];
        if (tH(EU), EU.gone = !0, EU.goneFor = {
            why: pU,
            failure: aU
          }, console.warn(`[bloxd-wasm-client] meshing worker ${UU} ${pU}: giving up on it`), this.slots.every((UU => UU.gone))) {
          this.stop();
          const UU = new Set(this.slots.map((UU => {
              var pU;
              return null === (pU = UU.goneFor) || void 0 === pU ? void 0 : pU.failure
            }))),
            pU = this.slots.map(((UU, pU) => {
              var aU, EU;
              return `worker ${pU} ${null!==(aU=null===(EU=UU.goneFor)||void 0===EU?void 0:EU.why)&&void 0!==aU?aU:"went"}`
            })),
            cU = 1 === UU.size ? aU : `no meshing worker is left (${pU.join(", ")})`;
          this.options.fail(null === EU.lastLoss ? cU : `${cU} (last loss: ${EU.lastLoss})`)
        }
      }
      lose(UU, pU, aU) {
        console.warn(`[bloxd-wasm-client] meshing worker ${UU} was lost: ${pU}`), this.endWorker(UU), this.slots[UU].lastLoss = pU, this.stopped || (aU ? aU() : this.options.onWorkerLost(pU), this.tellLost(UU), this.restart(UU))
      }
      failStart(UU, pU) {
        this.slots[UU].lastLoss = pU, this.options.onWorkerLost(pU), this.restart(UU)
      }
      restart(UU) {
        const pU = this.slots[UU],
          aU = pU.startsWithoutResult,
          EU = aU < GH.length ? GH[aU] : 0;
        0 !== EU ? pU.restartTimer = setTimeout((() => {
          pU.restartTimer = null, this.start(UU)
        }), EU) : this.start(UU)
      }
      endWorker(UU) {
        var pU, aU, EU;
        const cU = this.slots[UU];
        QH(cU), null === (pU = cU.worker) || void 0 === pU || pU.terminate(), cU.worker = null, cU.heapRetries = 0, null === (aU = (EU = this.options).onMemoryGone) || void 0 === aU || aU.call(EU, UU)
      }
      tellLost(UU) {
        const pU = this.slots[UU];
        pU.started && (pU.started = !1, this.options.write(0, ME.ye.WorkerLost, 0, UU, 0, iH))
      }
      buffer(UU) {
        var pU;
        return null !== (pU = this.pooled(UU)) && void 0 !== pU ? pU : new ArrayBuffer(Math.max(16384, UU))
      }
      pooled(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = -1;
        for (let cU = 0; cU < this.pool.length; cU++) {
          const EU = this.pool[cU].byteLength;
          EU >= UU && (aU < 0 || (pU ? EU > this.pool[aU].byteLength : EU < this.pool[aU].byteLength)) && (aU = cU)
        }
        if (aU < 0) return null;
        const EU = this.pool[aU];
        return this.pool[aU] = this.pool[this.pool.length - 1], this.pool.pop(), EU
      }
      recycle(UU) {
        this.pool.length < 4 * this.slots.length && UU.byteLength > 0 && UU.byteLength <= 1048576 && this.pool.push(UU)
      }
    }

    function QH(UU) {
      var pU;
      null === (pU = UU.watch) || void 0 === pU || pU.cancel(), UU.watch = null
    }

    function tH(UU) {
      null !== UU.restartTimer && (clearTimeout(UU.restartTimer), UU.restartTimer = null)
    }
    var JH = aU(42805),
      yH = aU(42828),
      kH = aU(45193),
      oH = aU(45199),
      gH = (aU(42877), aU(42555)),
      mH = aU(43009),
      wH = aU(45206);

    function OH(UU) {
      const pU = new Uint8Array(UU.length >> 2);
      for (let aU = 0; aU < pU.length; aU++) pU[aU] = UU[4 * aU + 3];
      return pU
    }
    async function Us(UU) {
      const {
        width: pU,
        height: aU,
        pixels: EU
      } = await (0, mH.c)((() => (0, wH.n)(UU)));
      return {
        width: pU,
        height: aU,
        alpha: OH(EU)
      }
    }
    class ps {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Us;
        this.session = UU, this.sources = pU, this.warn = aU, this.load = EU, this.nextPoll = 0, this.gM = !1, this.warned = new Set
      }
      drain(UU) {
        if (UU < this.nextPoll) return;
        this.nextPoll = UU + 250;
        const pU = this.session.sunShadowWantedTextures();
        if (pU)
          for (let aU = 0; aU + 1 < pU.length; aU += 2) this.hand(pU[aU], pU[aU + 1]);
        for (const aU of this.session.takeSunShadowWarnings()) this.warn(aU)
      }
      dispose() {
        this.gM = !0
      }
      async hand(UU, pU) {
        var aU, EU, cU, XU, dU;
        let HU, sU = null;
        try {
          if (sU = await this.sources.blockImageUrl(UU), null === sU) throw new Error(`block image ${UU} has no URL`);
          HU = await this.load(sU)
        } catch (DU) {
          var hU;
          const pU = null !== (hU = sU) && void 0 !== hU ? hU : `block image ${UU}`;
          this.warned.has(pU) || (this.warned.add(pU), this.warn(`sun shadow plane texture ${pU} didn't load: its blocks cast no shadow`, DU))
        }
        this.gM || this.session.setSunShadowTexture(UU, pU, null !== (aU = null === (EU = HU) || void 0 === EU ? void 0 : EU.width) && void 0 !== aU ? aU : 0, null !== (cU = null === (XU = HU) || void 0 === XU ? void 0 : XU.height) && void 0 !== cU ? cU : 0, null === (dU = HU) || void 0 === dU ? void 0 : dU.alpha)
      }
    }
    var as = aU(42680),
      Es = aU(42977),
      cs = aU(45270),
      Xs = aU(45274),
      ds = aU(42858),
      Hs = aU(42990),
      ss = aU(42982),
      hs = aU(45287),
      Ds = aU(42998),
      vs = aU(40435),
      As = aU(40150),
      ns = aU(6905),
      Ms = aU(2489);
    const Ks = 33177600,
      Vs = 3e4;

    function bs(UU, pU, aU) {
      const EU = Math.max(1, UU),
        cU = Math.max(1, pU),
        XU = Math.min(1, aU / Math.max(EU, cU), Math.sqrt(Ks / (EU * cU)));
      return {
        width: Math.max(1, Math.floor(EU * XU)),
        height: Math.max(1, Math.floor(cU * XU))
      }
    }
    let Cs = !1;

    function rs(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: cU = 1,
        type: XU = "image/png",
        quality: dU
      } = EU;
      return UU.KA() ? Cs ? Promise.reject(new Error("A screenshot is already being taken")) : (Cs = !0, new Promise(((EU, HU) => {
        let sU, hU = 2,
          DU = null;
        const vU = () => {
          var pU;
          Cs = !1, null === (pU = DU) || void 0 === pU || pU(), clearTimeout(sU);
          try {
            UU.restoreSize()
          } catch (aU) {
            console.error("A screenshot couldn't size the canvas back", aU)
          }
        };
        sU = setTimeout((() => {
          vU(), HU(new Error("No frame was drawn to capture"))
        }), Vs);
        try {
          const EU = bs(pU, aU, UU.maxTextureSize);
          UU.resize(EU.width, EU.height, cU * EU.width / Math.max(1, pU))
        } catch (AU) {
          return vU(), void HU(AU)
        }
        DU = UU.onFrameDrawn((() => {
          if (hU--, hU > 0) return;
          const {
            canvas: pU
          } = UU, aU = {
            width: pU.width,
            height: pU.height
          };
          try {
            "toBlob" in pU ? pU.toBlob((UU => {
              UU ? EU({
                blob: UU,
                ...aU
              }) : HU(new Error("The canvas gave no image"))
            }), XU, dU) : pU.convertToBlob({
              type: XU,
              quality: dU
            }).then((UU => {
              EU({
                blob: UU,
                ...aU
              })
            }), HU)
          } catch (AU) {
            HU(AU)
          } finally {
            vU()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    async function Ts(UU, pU, aU) {
      try {
        const EU = await rs(UU, pU, aU);
        (0, Ms.e)(EU.blob, `bloxd-screenshot-${EU.width}x${EU.height}-${Date.now()}.png`)
      } catch (EU) {
        console.error("Error taking screenshot:", EU)
      }
    }
    const fs = 100,
      Ws = 5;

    function qs(UU) {
      let {
        width: pU,
        height: aU
      } = UU;
      return pU > aU
    }

    function ls(UU, pU) {
      var aU, EU;
      const cU = {
        width: UU.canvas.width,
        height: UU.canvas.height,
        scale: null !== (aU = null === (EU = UU.viewSize()) || void 0 === EU ? void 0 : EU.scale) && void 0 !== aU ? aU : 1
      };
      let XU, HU = {
          kind: "waiting"
        },
        sU = !1,
        hU = !1,
        DU = !1,
        vU = !1,
        AU = !1;
      const nU = () => {
          const pU = UU.viewSize();
          return null !== pU && qs(pU) !== qs(cU) ? pU : null
        },
        MU = () => {
          clearTimeout(XU), XU = setTimeout((() => {
            const pU = nU();
            DU || "shown" !== HU.kind || !hU && null !== pU === sU || ((0, dU.e)() ? MU() : (null !== pU ? (HU = {
              kind: "turning",
              to: pU,
              frames: 0
            }, UU.resize(pU.width, pU.height, pU.scale)) : HU = {
              kind: "waiting"
            }, ns.b.askFrame()))
          }), fs)
        },
        KU = () => {
          hU = !1, createImageBitmap(UU.canvas).then((UU => {
            vU ? UU.close() : pU(UU)
          }), (UU => {
            if (!AU && !vU) return AU = !0, hU = !0, void MU();
            console.warn("The Enter Bloxd prompt has no new still of the game behind it", UU)
          }))
        },
        VU = () => {
          HU = {
            kind: "shown"
          }, (hU || null !== nU() !== sU) && MU()
        },
        bU = UU.onFrameDrawn((() => {
          if (!DU) switch (HU.kind) {
            case "waiting":
              return sU = !1, KU(), ns.b.hold(), void VU();
            case "shown":
              return hU = !0, void MU();
            case "turning": {
              const {
                width: pU,
                height: aU
              } = UU.canvas;
              return (pU !== HU.to.width || aU !== HU.to.height) && ++HU.frames < Ws || (sU = !0, KU(), HU = {
                kind: "sizingBack"
              }, UU.resize(cU.width, cU.height, cU.scale)), void ns.b.askFrame()
            }
            case "sizingBack":
              VU()
          }
        }));
      return window.addEventListener("resize", MU), {
        pause: () => {
          DU = !0, clearTimeout(XU), "turning" === HU.kind && (HU = {
            kind: "sizingBack"
          }, UU.resize(cU.width, cU.height, cU.scale))
        },
        resume: () => {
          DU = !1, ns.b.hold(), "shown" === HU.kind ? VU() : ns.b.askFrame()
        },
        stop: () => {
          vU = !0, clearTimeout(XU), window.removeEventListener("resize", MU), bU()
        }
      }
    }
    const Rs = 8192;

    function Fs(UU, pU, aU) {
      return {
        canvas: pU,
        maxTextureSize: Rs,
        KA: aU,
        resize: (UU, pU, aU) => {
          (0, VX.v)(ME.Mb.Resize, 0, UU / aU, pU / aU, (0, VX.j)(aU))
        },
        viewSize: () => {
          const {
            bufferWidth: UU,
            bufferHeight: pU,
            cssWidth: aU,
            cssHeight: EU,
            renderScale: cU
          } = (0, UE.i)((0, UE.g)());
          return aU > 0 && EU > 0 ? {
            width: UU,
            height: pU,
            scale: cU
          } : null
        },
        restoreSize: () => {
          if ((0, Gd.l)()) return;
          const pU = (0, UE.k)(UU);
          null !== pU && (0, VX.v)(ME.Mb.Resize, 0, pU.cssWidth, pU.cssHeight, (0, VX.j)(pU.renderScale))
        },
        onFrameDrawn: UU => ns.b.onDrew(UU)
      }
    }
    const Ps = new Set([...As.b, "sceneDownload"]);

    function Is(UU) {
      return {
        tools: Ps,
        async downloadScene(pU, aU) {
          let {
            width: EU,
            height: cU,
            colouring: XU
          } = aU;
          "screenshot" === pU && null === XU ? await Ts(UU, EU, cU) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (pU, aU, EU) => rs(UU, pU, aU, EU)
      }
    }
    var Zs = aU(45294),
      xs = aU(42715),
      zs = aU(45055);
    const Bs = [1e3, 4e3],
      us = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Ys(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs,
        aU = !1,
        EU = 0;
      for (const cU of pU) {
        if (!UU.retryable()) break;
        if (UU.outOfMemory() && (aU = !0, "spent" === UU.stepDownMemory())) return {
          recovered: !1,
          tries: EU,
          outOfMemory: aU,
          spent: !0
        };
        if (await UU.sleep(cU), EU++, await UU.retry()) return {
          recovered: !0,
          tries: EU,
          outOfMemory: aU,
          spent: !1
        }
      }
      return aU ||= UU.outOfMemory(), {
        recovered: !1,
        tries: EU,
        outOfMemory: aU,
        spent: !1
      }
    }
    async function Ns(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us,
        aU = 0,
        EU = !1,
        cU = !1,
        XU = null,
        dU = () => {};
      const HU = () => {
          var UU;
          null === (UU = XU) || void 0 === UU || UU.abort(), XU = null
        },
        sU = () => {
          const pU = new AbortController;
          XU = pU, UU.showScreen(pU.signal, cU).then((UU => {
            pU.signal.aborted || (XU === pU && (XU = null), EU ||= !UU, cU = !0, dU())
          }))
        };
      let hU = 0;
      try {
        for (; hU < pU.length;) {
          var DU, vU, AU;
          const cU = null !== (DU = null === (vU = UU.timeLeftMs) || void 0 === vU ? void 0 : vU.call(UU)) && void 0 !== DU ? DU : 1 / 0;
          if (cU <= 0) break;
          null === XU && sU();
          const nU = new AbortController;
          if (dU = () => {
              nU.abort()
            }, await UU.sleep(Math.min(pU[hU], cU), nU.signal), EU) return {
            picked: null,
            tries: aU,
            gaveUp: !1
          };
          nU.signal.aborted || hU++, aU++;
          const MU = await UU.repick();
          if (EU) return {
            picked: null,
            tries: aU,
            gaveUp: !1
          };
          if (null !== MU) return {
            picked: MU,
            tries: aU,
            gaveUp: !1
          };
          null !== (AU = UU.screenOutdated) && void 0 !== AU && AU.call(UU) && HU()
        }
        return {
          picked: null,
          tries: aU,
          gaveUp: !0
        }
      } finally {
        HU()
      }
    }
    var Ls = aU(43020),
      Gs = aU(840),
      Ss = aU(924);

    function es() {
      const UU = (0, Gs.t)();
      if (void 0 === UU) return "untried";
      const pU = (0, Ss.b)(UU);
      return "no_webgl" === pU ? "none" : "none" === pU ? "gpu" : "cpu"
    }
    var Qs = aU(42778),
      ts = aU(996),
      ys = aU(7595),
      ks = aU(3344);

    function os() {
      const UU = (0, ys.h)(Date.now()),
        pU = (0, ks.v)();
      return `${null===UU?"none":`${UU}d`}:${null===pU?"none":(0,ts.C)(pU)}`
    }
    var gs = aU(45298);
    const ms = new Uint8Array(0);
    let ws = null;

    function Os(UU) {
      return {
        aux: ME.yc.AdStart | (UU ? ME.yc.PreventMovement : 0),
        payload: ms
      }
    }

    function Uh(UU, pU) {
      return ws = UU ? {
        preventMovement: pU
      } : null, UU ? Os(pU) : {
        aux: ME.yc.AdEnd,
        payload: ms
      }
    }
    var ph = aU(45303),
      ah = aU(1007),
      Eh = aU(7081);
    class ch {
      constructor(UU, pU) {
        this.joinEndpoint = UU, this.loadJoin = pU, this.base = void 0, this.current = void 0, this.jM = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = UU, this.current = UU
      }
      get endpoint() {
        return this.current
      }
      async next(UU) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: pU,
          aliasUnanswered: aU
        } = this;
        this.aliasUnanswered = !1;
        const EU = !aU && null === this.switchedAt && null !== pU ? await this.firstToAnswer(pU, UU) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = EU.endpoint, EU
      }
      onDropped(UU) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: UU,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (UU => {
          let {
            reconnectBothWays: pU
          } = UU;
          pU.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(UU) {
        const {
          drop: pU
        } = this;
        if (null === pU) return;
        this.drop = null;
        const aU = "lost" === UU ? "drop_lost" : "left" === UU ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(pU, aU)
      }
      onSeatTaken(UU) {
        null === this.switchedAt && (this.current = UU)
      }
      onAttemptFailed(UU, pU) {
        UU !== this.base && pU instanceof Pc.e && !pU.fromMatchmaker && (pU.final = !1)
      }
      onHeard(UU) {
        if (this.askAgainFor = null, !(UU <= 1e4) && (this.unproven = null, !this.jM && (this.jM = !0, null !== this.switchedAt))) {
          const UU = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (pU => {
            let {
              gameServerRoute: aU
            } = pU;
            aU.afterCarried(UU)
          }))
        }
      }
      onSilent(UU) {
        if (this.jM || !UU.sawSilence()) return;
        const {
          heardForMs: pU
        } = UU;
        this.choice = this.choose(pU).then((UU => {
          this.askAgainFor = "unanswered" === UU ? pU : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(UU, pU) {
        const aU = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: UU.asked,
          maybeSlow: UU.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", UU.aliasFailures++, aU;
        if (UU.aliasFailures >= 3) return aU;
        let EU = null;
        "own" === this.unproven ? EU = {
          way: "cf",
          by: "preference"
        } : UU.silent || 0 !== UU.attempts || (EU = {
          way: this.way,
          by: "headStart"
        }), UU.attempts++;
        const cU = await this.withJoin("ask both ways", (UU => {
          let {
            reconnectBothWays: aU
          } = UU;
          return aU.firstToAnswer(this.joinEndpoint, EU, pU)
        }));
        return (0, va.w)(pU), void 0 === cU || "off" === cU ? aU : (UU.asked = !0, "unanswered" === cU ? (UU.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = cU.way, cU.ownFailed.then((pU => {
          UU.ownUnanswered ||= pU, "cf" === cU.way && pU && !UU.reportedCfOnly && (UU.reportedCfOnly = !0, this.reportDrop(UU, "drop_cf_only"))
        })), {
          endpoint: cU.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === cU.way && UU.ownUnanswered
        }))
      }
      reportDrop(UU, pU) {
        const aU = performance.now() - UU.at;
        this.withJoin("report the drop", (UU => {
          let {
            reconnectBothWays: EU
          } = UU;
          EU.report(this.joinEndpoint, pU, aU)
        }))
      }
      choose(UU) {
        return this.withJoin("check the route", (async pU => {
          let {
            gameServerRoute: aU
          } = pU;
          const EU = await aU.afterEarlySilence(this.current, UU);
          return this.aliasUnanswered = "unanswered" === EU, null !== EU && "unanswered" !== EU && (console.warn(`[bloxd-wasm-client] silent ${Math.round(UU)} ms after its first word: reconnecting through ${EU}`), this.base = EU, this.current = EU, this.switchedAt = performance.now()), EU
        }))
      }
      async withJoin(UU, pU) {
        try {
          return await pU(await this.loadJoin())
        } catch (aU) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${UU}`, aU)
        }
      }
    }
    var Xh = aU(6797);
    class dh {
      constructor(UU) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / UU
      }
      skips(UU, pU) {
        const aU = UU - this.lastSeenMs;
        if (this.lastSeenMs = UU, !pU) return this.dueMs = -1 / 0, !1;
        const EU = aU > 0 && aU <= 50 ? aU / 2 : 0;
        return UU < this.dueMs - EU || (this.dueMs = UU - this.dueMs > this.intervalMs ? UU + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }

    function Hh() {
      const UU = (0, Xh.j)();
      return null === UU ? null : new dh(UU)
    }
    const sh = "__bloxdSceneCapture";

    function hh(UU, pU) {
      const aU = UU,
        {
          requestCapture: EU,
          takeCapture: cU
        } = aU;
      if ("function" !== typeof EU || "function" !== typeof cU) return;
      const XU = {
        request() {
          EU.call(aU, pU)
        },
        take() {
          var UU;
          return null !== (UU = cU.call(aU)) && void 0 !== UU ? UU : null
        }
      };
      window[sh] = XU
    }
    var Dh = aU(45241),
      vh = aU(6598),
      Ah = aU(6620),
      nh = aU(6562);
    const Mh = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Kh = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);

    function Vh(UU) {
      let {
        drawCheckToCome: pU,
        webGpuDefaultOff: aU,
        webGpuSettingOn: EU
      } = UU;
      return pU && !aU ? "shaderPack:failedWebGpuUnchecked" : aU && !EU ? "shaderPack:failedWebGpuMayMisdrawTurnOn" : "shaderPack:failedWebGpuMayMisdraw"
    }

    function bh(UU, pU, aU, EU) {
      var cU;
      const XU = null !== (cU = null === UU || void 0 === UU ? void 0 : UU.reason) && void 0 !== cU ? cU : "none";
      return "compatibility_mode" === XU ? {
        messageKey: "shaderPack:needsFullWebGpu",
        noAdapter: !0
      } : Mh.has(XU) ? {
        messageKey: pU ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === XU && "override" === (null === UU || void 0 === UU ? void 0 : UU.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : "old_intel_driver" === XU || "old_intel_selftest" === XU ? {
        get messageKey() {
          return Vh(EU())
        },
        noAdapter: !1
      } : {
        messageKey: Kh.has(XU) && !aU ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    var Ch = aU(2042);
    const rh = 6e4;
    class Th {
      constructor(UU, pU) {
        this.deps = UU, this.viewAtMs = pU, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, Ch.d)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = pU, this.readDistance(), UU.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(UU) {
        if (this.over || UU - this.polledAtMs < 250) return this.over;
        UU - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = UU;
        const pU = UU - this.viewAtMs,
          aU = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(aU && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, pU)), aU && "mesh10_cut" === this.meshed && pU >= 1e4 && (this.meshed = Wh(this.counts.jobsDone)), null !== this.filledMs && pU >= 1e4 ? this.end("fill_done", this.filledMs) : pU >= rh && this.end("fill_60s", rh), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(UU, pU) {
        UU ? (this.quietSinceMs ??= pU, pU - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var UU;
        this.distance = null !== (UU = this.deps.renderDistance()) && void 0 !== UU ? UU : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [UU, pU, aU] = this.from;
          this.moved = Math.hypot(this.at[0] - UU, this.at[1] - pU, this.at[2] - aU) >= 16
        }
      }
      cut(UU) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(UU, Math.min(performance.now() - this.viewAtMs, rh))
      }
      end(UU, pU) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, KU._)({
          milestone: "view_filled",
          ms: pU,
          value: `${UU}:${this.moved?"fill_moved":"fill_stayed"}:${fh(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function fh(UU) {
      return null === UU ? "dist_unknown" : UU <= 1 ? "dist_1" : UU <= 2 ? "dist_2" : UU <= 4 ? "dist_3_4" : "dist_5_up"
    }

    function Wh(UU) {
      return UU < 50 ? "mesh10_0_49" : UU < 100 ? "mesh10_50_99" : UU < 200 ? "mesh10_100_199" : UU < 400 ? "mesh10_200_399" : "mesh10_400_up"
    }
    var qh = aU(43004),
      lh = aU(45311);

    function Rh(UU, pU, aU) {
      return new Promise((pU => {
        pU(UU())
      })).catch((UU => (null !== pU && (0, ic.u)(pU), aU(UU), null)))
    }

    function Fh(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
      return new Promise((EU => {
        const cU = setTimeout((() => {
          EU(null), UU.then((UU => {
            null !== UU && (UU.joinedWithout(), aU(UU))
          }))
        }), pU);
        UU.then((UU => {
          clearTimeout(cU), EU(UU)
        }))
      }))
    }
    class Ph {
      constructor(UU) {
        var pU, aU;
        this.host = UU, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((UU => {
          this.landRequest = UU
        })), this.follow = UU => {
          let pU = UU;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const UU = null === this.requested && null !== pU;
            var aU;
            UU && (null === (aU = pU) || void 0 === aU || aU(null));
            const EU = await this.landing;
            var cU;
            null === EU && UU || (null === (cU = pU) || void 0 === cU || cU(EU))
          })), () => {
            pU = null
          }
        }, this.startRead = (aU = UU.store, aU.keys().then((UU => ({
          own: UU.includes(ic.e),
          oneShot: UU.includes(ic.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((UU => {
          let {
            own: pU,
            oneShot: aU
          } = UU;
          this.oneShotStored = aU, (pU || aU) && this.request()
        })), this.channel = (null !== (pU = UU.openChannel) && void 0 !== pU ? pU : ic.z)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var UU;
        if (null !== this.requested) return this.requested;
        null === (UU = this.channel) || void 0 === UU || UU.close(), this.channel = null;
        const pU = this.oneShotStored;
        return this.requested = Rh((() => this.host.load(pU).then((UU => (UU.setGamePackConfirm(this.confirm), this.landed = UU, UU)))), pU ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var UU;
          return null !== (UU = this.requested) && void 0 !== UU ? UU : null
        }))
      }
      setGamePackConfirm(UU) {
        var pU;
        this.confirm = UU, null === (pU = this.landed) || void 0 === pU || pU.setGamePackConfirm(UU)
      }
    }
    var Ih = aU(42582),
      Zh = aU(42798);

    function xh(UU, pU) {
      const {
        wasmMainMiB: aU,
        wasmWorkersMiB: EU,
        peakStoredChunks: cU,
        footprintMiB: XU,
        footprintBudgetMiB: dU,
        gpuMiB: HU,
        storedChunks: sU
      } = UU, hU = {
        wasmMainMiB: aU,
        wasmWorkersMiB: EU,
        peakStoredChunks: cU,
        footprintMiB: XU,
        footprintBudgetMiB: dU,
        gpuMiB: HU,
        storedChunks: sU,
        ...(0, ec.N)(),
        playedS: (0, ec.v)(),
        musicOff: 0 === pU ? 1 : 0
      };
      return Object.fromEntries(Object.entries(hU).filter((UU => "number" === typeof UU[1])))
    }
    var zh = aU(7778),
      Bh = aU(43107),
      uh = aU(8416),
      Yh = aU(13939);
    const Nh = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function Lh(UU) {
      return Math.round(UU / 100) / 10
    }

    function Gh(UU) {
      return UU === KE.rc.Waiting ? 3e4 : 5e3
    }
    class Sh {
      constructor(UU, pU) {
        this.line = UU, this.maxLines = pU, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(UU) {
        this.lines < this.maxLines && (this.lines++, this.line(UU))
      }
      jobSent(UU, pU, aU) {
        if (this.lastJobs.delete(UU), this.lastJobs.set(UU, {
            jobId: pU,
            sentAt: aU,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const EU of this.lastJobs.keys())
            if (!this.staleChunks.has(EU)) {
              this.lastJobs.delete(EU);
              break
            }
      }
      emptied(UU, pU) {
        const aU = this.staleChunks.get(UU);
        void 0 !== aU && (aU.emptiedAt = pU)
      }
      jobBack(UU, pU, aU) {
        const EU = this.lastJobs.get(UU);
        (null === EU || void 0 === EU ? void 0 : EU.jobId) === pU && (EU.receivedAt = aU)
      }
      jobEnded(UU, pU, aU, EU) {
        const cU = this.lastJobs.get(UU);
        (null === cU || void 0 === cU ? void 0 : cU.jobId) === pU && (cU.end = aU, cU.endedAt = EU)
      }
      stale(UU, pU, aU, EU, cU) {
        this.staleSeen++;
        const XU = this.staleChunks.get(UU);
        if (void 0 !== XU && XU.version === pU) return XU.shown = aU, XU.flags = EU, XU.audit = this.audits, void(XU.leftAt = 0);
        void 0 === XU && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(UU, {
          version: pU,
          shown: aU,
          flags: EU,
          since: cU,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(UU, pU, aU, EU) {
        this.lastAudit = {
          checked: UU,
          stale: pU,
          due: aU
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const cU = this.staleSeen === pU && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let XU = 0;
        for (const [dU, HU] of this.staleChunks) HU.audit === this.audits ? HU.reported || EU - HU.since < Gh(HU.flags) || XU >= 5 || (XU++, HU.reported = !0, this.staleLine(this.foundLine(dU, HU, EU))) : cU && this.left(dU, HU, EU);
        this.audits++
      }
      left(UU, pU, aU) {
        if (!pU.reported) return void this.staleChunks.delete(UU);
        const EU = this.lastJobs.get(UU);
        return "shown" === (null === EU || void 0 === EU ? void 0 : EU.end) && EU.endedAt >= pU.since ? (this.staleChunks.delete(UU), void this.staleLine(`stale mesh (${UU}) fixed after ${Lh(aU-pU.since)} s: job ${EU.jobId} shown`)) : pU.emptiedAt > 0 ? (this.staleChunks.delete(UU), void this.staleLine(`stale mesh (${UU}) fixed after ${Lh(aU-pU.since)} s: its old mesh went (all air)`)) : (0 === pU.leftAt && (pU.leftAt = aU), void(aU - pU.leftAt >= 1e4 && (this.staleChunks.delete(UU), this.staleLine(`stale mesh (${UU}) no longer audited for ${Lh(aU-pU.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${Lh(aU-pU.since)} s ago`))))
      }
      makeRoom() {
        let UU = null,
          pU = 1 / 0;
        for (const [aU, EU] of this.staleChunks) {
          if (EU.audit === this.audits) continue;
          const cU = EU.audit + (EU.reported ? 30 : 0);
          cU < pU && (UU = aU, pU = cU)
        }
        return null !== UU && (this.staleChunks.delete(UU), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(UU) {
        const pU = this.lastAudit;
        if (null === pU) return "";
        let aU = 0;
        for (const cU of this.staleChunks.values()) !cU.reported && UU - cU.since >= Gh(cU.flags) && aU++;
        const EU = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${pU.stale} stale, ${pU.due} due of ${pU.checked} chunks${aU>0?`, ${aU} stale unlisted`:""}${EU}`
      }
      foundLine(UU, pU, aU) {
        const EU = Object.keys(Nh).filter((UU => 0 !== (pU.flags & KE.rc[UU]))).map((UU => `, ${Nh[UU]}`)),
          cU = pU.shown < 0 ? "no mesh on screen" : `mesh on screen v${pU.shown}`,
          XU = this.lastJobs.get(UU),
          dU = UU => `${Lh(aU-UU)} s ago`,
          HU = void 0 === XU ? "no job seen" : `last job ${XU.jobId} sent ${dU(XU.sentAt)}` + (XU.receivedAt > 0 ? `, back ${dU(XU.receivedAt)}` : ", not back") + (null !== XU.end ? `, ${XU.end} ${dU(XU.endedAt)}` : "");
        return `stale mesh (${UU}) for ${Lh(aU-pU.since)} s: voxels v${pU.version}, ${cU}${EU.join("")} | ${HU}`
      }
    }
    const ih = 20,
      jh = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let eh = 0;

    function Qh(UU) {
      return [...UU].sort(((UU, pU) => UU - pU))
    }
    const th = [];
    class Jh {
      constructor() {
        this.remote = (0, JX.o)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Sh((UU => {
          this.line(UU)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(UU, pU) {
        var aU;
        const EU = null !== (aU = this.pending.get(UU)) && void 0 !== aU ? aU : [];
        EU.push({
          editAt: pU,
          meshJobId: 0
        }), this.pending.set(UU, EU)
      }
      frame(UU) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, UU - this.lastFrameAt)), this.lastFrameAt = UU, this.frames++, UU - this.windowStart >= this.summaryMs && this.summarise(UU)
      }
      sent(UU, pU, aU, EU, cU, XU, dU) {
        this.jobs.set(pU, {
          key: UU,
          sentAt: dU,
          receivedAt: 0,
          ahead: aU,
          inFlight: EU,
          capacity: cU,
          jobMs: 0
        }), this.staleMeshes.jobSent(UU, pU, dU), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, aU), this.maxCapacity = Math.max(this.maxCapacity, cU);
        for (const sU of null !== (HU = this.pending.get(UU)) && void 0 !== HU ? HU : []) {
          var HU;
          XU.includes(sU.meshJobId) || (sU.meshJobId = pU)
        }
      }
      received(UU, pU, aU) {
        const EU = this.jobs.get(UU);
        void 0 !== EU && (this.roundTrips.push(aU - EU.sentAt), EU.receivedAt = aU, EU.jobMs = pU, this.staleMeshes.jobBack(EU.key, UU, aU))
      }
      failed(UU, pU) {
        const aU = this.jobs.get(UU);
        void 0 !== aU && this.staleMeshes.jobEnded(aU.key, UU, "failed", pU), this.jobs.delete(UU)
      }
      reassign(UU, pU, aU, EU) {
        this.staleMeshes.jobEnded(UU, pU, "replaced", EU), this.jobs.delete(pU);
        for (const XU of null !== (cU = this.pending.get(UU)) && void 0 !== cU ? cU : []) {
          var cU;
          XU.meshJobId === pU && (XU.meshJobId = aU)
        }
      }
      applied(UU, pU, aU) {
        this.staleMeshes.jobEnded(UU, pU, "shown", aU);
        const EU = this.jobs.get(pU);
        this.jobs.delete(pU), void 0 !== EU && this.show(UU, EU, aU, (UU => UU.meshJobId === pU))
      }
      emptied(UU, pU, aU) {
        if (this.staleMeshes.emptied(UU, aU), !pU) return;
        const EU = {
          key: UU,
          sentAt: aU,
          receivedAt: aU,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(UU, EU, aU, (() => !0))
      }
      stale(UU, pU, aU, EU, cU) {
        this.staleMeshes.stale(UU, pU, aU, EU, cU)
      }
      audited(UU, pU, aU, EU) {
        this.staleMeshes.audited(UU, pU, aU, EU)
      }
      recordsLost(UU) {
        this.staleMeshes.recordsLost(), this.line(`${UU} core records lost to a full log`)
      }
      line(UU) {
        if (this.remote) {
          if (200 === eh && (eh++, (0, JX.h)("remesh", "line cap (200) reached: no more remesh lines this page")), eh > 200) return;
          eh++
        }(0, JX.h)("remesh", UU)
      }
      show(UU, pU, aU, EU) {
        const cU = this.pending.get(UU);
        if (!cU) return;
        const XU = cU.filter((cU => !EU(cU) || (this.record(UU, cU.editAt, pU, aU), !1)));
        XU.length > 0 ? this.pending.set(UU, XU) : this.pending.delete(UU)
      }
      report(UU) {
        this.reported += UU, this === yh && this.reported >= ih && null !== kh && (kh(), kh = null)
      }
      record(UU, pU, aU, EU) {
        const cU = {
          totalMs: EU - pU,
          slotMs: aU.sentAt - pU,
          workerMs: aU.receivedAt - aU.sentAt,
          applyMs: EU - aU.receivedAt,
          ahead: aU.ahead,
          inFlight: aU.inFlight,
          capacity: aU.capacity,
          jobMs: aU.jobMs
        };
        if (this.edits[this.nextEdit] = cU, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(cU.totalMs), this.report(1), cU.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const XU = UU => Math.round(UU);
        this.line(`slow edit (${UU}) shown in ${XU(cU.totalMs)} ms: slot ${XU(cU.slotMs)}, worker ${XU(cU.workerMs)} (${cU.ahead} ahead, ${cU.inFlight}/${cU.capacity} in flight; job ${XU(cU.jobMs)}), apply ${XU(cU.applyMs)}`)
      }
      summarise(UU) {
        const pU = (UU - this.windowStart) / 1e3;
        for (const [aU, EU] of this.pending) {
          const pU = EU.filter((pU => UU - pU.editAt <= 1e4));
          this.gaveUp += EU.length - pU.length, this.report(EU.length - pU.length), pU.length > 0 ? this.pending.set(aU, pU) : this.pending.delete(aU)
        }
        for (const [aU, EU] of this.jobs) UU - EU.sentAt > (EU.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(aU);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const aU = Qh(this.roundTrips),
            EU = Qh(this.windowEdits),
            cU = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/pU)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Yh.d)(aU,.5))} max ${Math.round((0,Yh.d)(aU,1))} ms | ${EU.length} edits shown, p50 ${Math.round((0,Yh.d)(EU,.5))} max ${Math.round((0,Yh.d)(EU,1))} ms${cU>0?`, ${cU} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(UU)}`)
        }
        this.windowStart = UU, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const UU = jh.map((UU => {
          const pU = Qh(this.edits.map((pU => pU[UU])));
          return `${UU}: p50 ${Math.round((0,Yh.d)(pU,.5))} p90 ${Math.round((0,Yh.d)(pU,.9))} max ${Math.round((0,Yh.d)(pU,1))}`
        }));
        return [`${this.edits.length} edits`, ...UU].join("\n")
      }
      dump() {
        const UU = this.edits.map((UU => jh.map((pU => Math.round(10 * UU[pU]) / 10)).join(",")));
        return [this.stats(), jh.join(","), ...UU].join("\n")
      }
    }
    let yh = null,
      kh = null,
      oh = !1;

    function gh() {
      return new Promise((UU => {
        null !== yh && yh.reported >= ih ? UU() : kh = UU
      }))
    }

    function mh() {
      const UU = new Jh;
      return yh = UU, (0, JX.o)() || ((0, JX.g)("remesh", (() => UU.dump())), (0, JX.c)("remeshStats", (() => {
        console.log(UU.stats())
      })), oh || (oh = !0, (0, uh.d)((pU => {
        UU.line(pU)
      }), gh))), UU
    }
    const wh = KE.Vb + 1,
      Oh = 4096 * wh;
    class UD {
      constructor(UU, pU) {
        this.log = UU, this.take = pU, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(UU, pU) {
        const aU = this.take();
        for (let cU = KE.Sb; cU + KE.Vb <= aU.length; cU += KE.Vb) this.hold(aU, cU, UU);
        if (aU.length >= KE.Sb && aU[0] > 0) {
          const pU = new Array(KE.Vb).fill(0);
          pU[0] = -1, pU[4] = aU[0], this.hold(pU, 0, UU)
        }
        const EU = this.held;
        if (pU || !(EU.length < Oh)) {
          for (let pU = 0; pU < EU.length; pU += wh) this.feed(pU, UU);
          EU.length = 0, pU && this.log.frame(UU)
        }
      }
      hold(UU, pU, aU) {
        for (let EU = pU; EU < pU + KE.Vb; EU++) this.held.push(UU[EU]);
        this.held.push(aU)
      }
      feed(UU, pU) {
        var aU;
        const EU = this.held,
          cU = (XU = EU[UU + 1], dU = EU[UU + 2], HU = EU[UU + 3], `${XU},${dU},${HU}`);
        var XU, dU, HU;
        const sU = EU[UU + 4],
          hU = EU[UU + KE.Vb],
          [DU, vU, AU] = [EU[UU + 5], EU[UU + 5 + 1], EU[UU + 5 + 2]];
        switch (EU[UU]) {
          case KE.qc.Edit:
            this.log.edit(cU, hU);
            break;
          case KE.qc.Sent:
            this.latest.set(cU, sU), this.log.sent(cU, sU, DU, vU, AU, null !== (aU = this.unshown.get(cU)) && void 0 !== aU ? aU : th, hU);
            break;
          case KE.qc.Done: {
            this.log.received(sU, DU / 1e3, hU);
            const UU = this.unshown.get(cU);
            void 0 === UU ? this.unshown.set(cU, [sU]) : UU.push(sU);
            break
          }
          case KE.qc.Failed: {
            const UU = this.latest.get(cU);
            void 0 !== UU && UU !== sU ? this.log.reassign(cU, sU, UU, hU) : this.log.failed(sU, hU), this.ended(cU, sU);
            break
          }
          case KE.qc.Shown:
            this.log.applied(cU, sU, pU), this.ended(cU, sU);
            break;
          case KE.qc.Replaced:
            this.log.reassign(cU, sU, DU, hU), this.ended(cU, sU);
            break;
          case KE.qc.Emptied: {
            const UU = 1 === DU;
            this.log.emptied(cU, UU, pU);
            break
          }
          case -1:
            this.log.recordsLost(sU);
            break;
          case KE.qc.Stale:
            this.log.stale(cU, DU, vU, AU, hU);
            break;
          case KE.qc.Audit:
            this.log.audited(DU, vU, AU, hU);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${EU[UU]}`)
        }
      }
      ended(UU, pU) {
        this.latest.get(UU) === pU && this.latest.delete(UU);
        const aU = this.unshown.get(UU);
        if (void 0 === aU) return;
        const EU = aU.indexOf(pU);
        EU >= 0 && aU.splice(EU, 1), 0 === aU.length && this.unshown.delete(UU)
      }
    }
    let pD = null;

    function aD(UU) {
      null !== pD && pD.afterFrame(performance.now(), UU)
    }
    var ED = aU(6653);
    class cD {
      constructor(UU, pU) {
        this.takeRows = UU, this.askedAtMs = pU, this.asks = 0
      }
      frame(UU) {
        if (UU - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = UU, this.asks++;
        const pU = dD(this.takeRows);
        return pU.length > 0 && (0, KU.fb)({
          rows: pU,
          atView: !1
        }), pU.length > 0 || 15 === this.asks
      }
    }

    function XD(UU, pU) {
      const aU = dD(UU);
      (0, KU.fb)({
        rows: aU,
        atView: !0
      });
      return 1 === aU.length && aU[0].value.startsWith("held_n:") ? new cD(UU, pU) : null
    }

    function dD(UU) {
      return UU().map((UU => {
        const [pU, aU] = UU.split(" ");
        return {
          value: "held_n" === pU || "held_none" === pU ? `${pU}:${(0,ED.i)()}` : pU,
          amount: Number(aU)
        }
      }))
    }
    var HD = aU(7044);
    const sD = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      hD = new Set(["creativeFlat", "skyGrid"]);

    function DD(UU) {
      const pU = (0, qE.Mb)(UU);
      return "greenville" === pU ? !(0, qE.Gb)(UU) : "classic" !== pU ? sD.has(pU) : !(0, ip.i)(UU) && !hD.has((0, qE.Gb)(UU))
    }

    function vD(UU, pU, aU) {
      return null !== aU && void 0 !== aU ? aU : "ios" === UU || "rust_webgl1" === pU
    }
    var AD = aU(6671);
    const nD = "its script failed",
      MD = "the block and item tables did not load",
      KD = new Uint8Array(0);
    class VD {
      constructor(UU) {
        this.options = UU, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === UU.module || UU.traps.count > 3 ? this.giveUp() : UU.write(0, ME.ye.WorldgenStarted, 0, 0, KD)
      }
      take(UU, pU) {
        if (!this.gone && !this.coreWaits)
          if (UU === ME.Be.WorldgenSeed) {
            const UU = 0 === pU.byteLength ? null : this.options.decodeSettings(pU);
            null === UU ? this.release() : bD(this.seed, pU) || (this.seed = pU.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: UU
            }, []), null !== UU ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (UU === ME.Be.Generate) {
          var aU;
          const UU = new DataView(pU.buffer, pU.byteOffset, ME.ue),
            EU = null !== (aU = this.pool.pop()) && void 0 !== aU ? aU : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: UU.getUint32(0, !0),
            x: UU.getInt32(4, !0),
            y: UU.getInt32(8, !0),
            z: UU.getInt32(12, !0),
            bytes: EU
          }, [EU])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, ME.ye.WorldgenStarted, 0, 0, KD)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var UU;
        if (this.coreWaits) return null;
        return (null !== (UU = this.held) && void 0 !== UU ? UU : []).filter((UU => {
          let {
            message: pU
          } = UU;
          return "generate" === pU.type
        })).length + this.unanswered
      }
      stop() {
        var UU;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (UU = this.worker) || void 0 === UU || UU.terminate(), this.worker = null, this.unanswered = 0
      }
      post(UU, pU) {
        null !== this.held ? this.held.push({
          message: UU,
          transfer: pU
        }) : null !== this.worker && this.postTo(this.worker, UU, pU)
      }
      postTo(UU, pU, aU) {
        UU.postMessage(pU, aU), "generate" === pU.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var UU, pU, aU;
        this.endWatch(), null === (UU = this.worker) || void 0 === UU || UU.terminate(), this.worker = null, this.unanswered = 0, null === (pU = (aU = this.options).onMemoryGone) || void 0 === pU || pU.call(aU)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((UU => {
          this.createWorker = UU, this.wanted && this.start()
        }), (UU => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(UU))
        })))
      }
      start() {
        const {
          module: UU
        } = this.options, pU = this.createWorker;
        if (this.gone || null === UU || null === pU) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let aU;
        this.startsWithoutResult++;
        try {
          aU = pU()
        } catch (cU) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", cU), this.lastLoss = `it did not start (${String(cU)})`, void this.start()
        }
        this.worker = aU, aU.onmessage = UU => {
          let {
            data: pU
          } = UU;
          this.worker === aU && this.onReply(aU, pU)
        }, aU.onerror = UU => {
          UU.preventDefault(), this.worker === aU && this.lose(UU.message || nD)
        };
        try {
          aU.postMessage({
            type: "start",
            module: UU,
            vA: EU.f.vA
          })
        } catch (cU) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", cU), this.lastLoss = `it could not be sent the module (${String(cU)})`, aU.terminate(), this.worker = null, void this.start()
        }
        this.watch = new LH.i(LH.e, (UU => {
          this.lose((0, LH.m)(UU), (() => {
            this.options.onStartTimeout(UU)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(UU, pU) {
        switch (pU.type) {
          case "started": {
            this.endWatch();
            const pU = this.held;
            if (null === pU) {
              this.coreWaits = !1, this.options.write(0, ME.ye.WorldgenStarted, 0, 0, KD);
              break
            }
            this.held = null;
            for (const {
                message: aU,
                transfer: EU
              }
              of pU) this.postTo(UU, aU, EU);
            break
          }
          case "lost":
            pU.trap ? this.trapped(pU.trap) : this.lose(pU.reason);
            break;
          case "memory":
            var aU, EU;
            null === (aU = (EU = this.options).onMemoryStats) || void 0 === aU || aU.call(EU, pU.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, pU.status === ME.Qb.Trapped) {
              this.recycle(pU.bytes), this.trapped(pU.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(pU.ticket, ME.ye.WorldgenResult, pU.status, pU.workerUs, new Uint8Array(pU.bytes, 0, pU.len)), this.recycle(pU.bytes), pU.spare && this.recycle(pU.spare)
        }
      }
      trapped(UU) {
        const pU = ++this.options.traps.count;
        this.startsWithoutResult = 0, pU <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(UU, pU, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${pU} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(UU, pU, !1))
      }
      lose(UU, pU) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (pU ? pU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ME.ye.WorldgenLost, ME.Fe.Lost, 0, KD), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, ME.ye.WorldgenLost, ME.Fe.Gone, 0, KD)
      }
      endWatch() {
        var UU;
        null === (UU = this.watch) || void 0 === UU || UU.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: UU
            }
            of this.held) "generate" === UU.type && this.recycle(UU.bytes);
          this.held.length = 0
        }
      }
      recycle(UU) {
        this.pool.length < 16 && UU.byteLength > 0 && UU.byteLength <= 16384 && this.pool.push(UU)
      }
    }

    function bD(UU, pU) {
      if ((null === UU || void 0 === UU ? void 0 : UU.byteLength) !== pU.byteLength) return !1;
      for (let aU = 0; aU < UU.byteLength; aU++)
        if (UU[aU] !== pU[aU]) return !1;
      return !0
    }
    async function CD(UU, pU, aU) {
      const EU = UU === nD || UU.startsWith(MD);
      if (!EU || pU) return void aU.report(EU);
      const cU = () => {
        aU.report(!0)
      };
      let XU;
      try {
        XU = await aU.scriptUrl()
      } catch {
        return void cU()
      }
      await aU.staleOr({
        site: sc.A,
        error: new Error(`a world-gen worker's load failed (${UU}): ${XU}`),
        urls: [XU]
      }, cU)
    }

    function rD(UU) {
      return "string" !== typeof UU || 2 !== UU.length && ":" !== UU[2] ? null : UU[0] + UU[1]
    }
    const TD = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function fD(UU) {
      for (let pU = 0; pU < TD.length; pU++)
        if (UU === TD[pU]) return !0;
      return !1
    }

    function WD(UU) {
      if (fD(UU)) return !1;
      const pU = rD(UU);
      return "op" === pU || "ep" === pU || "wi" === pU || "pp" === pU || "fp:call" === UU || "fp:t" === UU
    }

    function qD(UU) {
      if ("string" !== typeof UU) return !1;
      return "o" === UU[0] && "p" === UU[1] && (2 === UU.length || ":" === UU[2]) || "fp:call" === UU || "2" === UU || "t" === UU || "a" === UU
    }

    function lD(UU) {
      return UU.length < 2 ? UU : ":" === UU[1] ? UU[0] : UU[0] + UU[1]
    }

    function RD(UU) {
      let pU = UU.length - 1;
      for (let aU = 0; aU < 2; aU++) {
        const aU = pU;
        for (; pU >= 0 && UU[pU] >= "0" && UU[pU] <= "9";) pU--;
        if (pU < 0 || pU === aU || ":" !== UU[pU]) return -1;
        pU--
      }
      return pU + 1
    }

    function FD(UU) {
      return "unknown" === UU || RD(UU) >= 0
    }

    function PD(UU, pU) {
      return UU[pU] >= "\ud800" && UU[pU] <= "\udbff" && pU + 1 < UU.length && UU[pU + 1] >= "\udc00" && UU[pU + 1] <= "\udfff" ? 2 : 1
    }

    function ID(UU, pU, aU) {
      return 2 === aU ? 4 : UU[pU] <= "\x7f" ? 1 : UU[pU] <= "\u07ff" ? 2 : 3
    }

    function ZD(UU, pU, aU) {
      let EU = 0;
      for (; EU < pU;) {
        const pU = PD(UU, EU),
          cU = ID(UU, EU, pU);
        if (cU > aU) break;
        aU -= cU, EU += pU
      }
      return EU
    }

    function xD(UU, pU) {
      let aU = pU + 8;
      if (pU < UU.length && "-" === UU[pU]) aU = pU + 1;
      else
        for (let EU = pU; EU < aU; EU++)
          if (EU >= UU.length || !(UU[EU] >= "0" && UU[EU] <= "9" || UU[EU] >= "a" && UU[EU] <= "f")) return -1;
      return aU < UU.length && " " === UU[aU] ? aU + 1 : -1
    }

    function zD(UU, pU) {
      const aU = xD(UU, pU),
        EU = aU < 0 ? -1 : xD(UU, aU);
      return EU < 0 ? null : {
        script: aU,
        where: EU
      }
    }

    function BD(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof UU) return "t";
      const aU = zD(UU, 0);
      if (null === aU || UU.length - aU.where > 200) return "t";
      let EU = "";
      for (let hU = aU.where; hU < UU.length; hU++) EU += UU[hU];
      if (!FD(EU)) return "t";
      let cU = 2;
      for (let hU = 0; hU < UU.length;) {
        const pU = PD(UU, hU);
        cU += ID(UU, hU, pU), hU += pU
      }
      if (cU <= pU) return `t ${UU}`;
      const XU = RD(UU),
        dU = pU - 2 - (UU.length - XU);
      if (dU < aU.where) return "t";
      const HU = ZD(UU, XU, dU);
      let sU = "t ";
      for (let hU = 0; hU < HU; hU++) sU += UU[hU];
      for (let hU = XU; hU < UU.length; hU++) sU += UU[hU];
      return sU
    }

    function uD(UU) {
      let pU = "so:";
      const aU = ZD(UU, UU.length, 62 - pU.length);
      for (let EU = 0; EU < aU; EU++) pU += UU[EU];
      return pU
    }
    const YD = "BABYLON ",
      ND = "DECODE ",
      LD = "BABYLON@ ",
      GD = "BABYLON~ ",
      SD = "BABYLON~@ ",
      iD = "BABYLON+ ";
    const jD = ["1", "2+", "10+", "100+", "1000+"];

    function eD(UU) {
      return jD[UU >= 1e3 ? 4 : UU >= 100 ? 3 : UU >= 10 ? 2 : UU >= 2 ? 1 : 0]
    }

    function QD(UU, pU) {
      return uD(iD + UU + " " + eD(pU))
    }
    var tD = aU(63),
      JD = aU(4252),
      yD = aU(45e3),
      kD = aU(45313),
      oD = aU(42905);

    function gD(UU, pU) {
      for (let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; aU + pU.length <= UU.length; aU++) {
        let EU = 0;
        for (; EU < pU.length && UU[aU + EU] === pU[EU];) EU++;
        if (EU === pU.length) return aU
      }
      return -1
    }
    const mD = ["chrome-extension", "extension"],
      wD = ["http", "https", "ws", "wss", "ftp"],
      OD = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Uv = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function pv(UU) {
      const pU = gD("ABCDEFGHIJKLMNOPQRSTUVWXYZ", UU);
      return -1 === pU ? UU : "abcdefghijklmnopqrstuvwxyz" [pU]
    }

    function av(UU, pU, aU, EU) {
      for (let cU = 0; cU < EU.length; cU++)
        if (aU - pU === EU[cU].length && gD(UU, EU[cU], pU) === pU) return !0;
      return !1
    }

    function Ev(UU) {
      let pU = UU.length;
      pU > 0 && "." === UU[pU - 1] && pU--;
      let aU = 0,
        EU = -1,
        cU = -1;
      for (let HU = 0; HU < pU; HU++) "." === UU[HU] && (cU = EU, EU = aU, aU = HU + 1);
      let XU = aU < pU;
      for (let HU = aU; HU < pU; HU++) XU = XU && UU[HU] >= "0" && UU[HU] <= "9";
      if (XU || pU - aU > 2 && "0" === UU[aU] && "x" === UU[aU + 1]) return "ip";
      if (-1 === EU || av(UU, aU, pU, OD)) return "local";
      let dU = "";
      for (let HU = pU - aU === 2 && av(UU, EU, aU - 1, Uv) && -1 !== cU ? cU : EU; HU < pU; HU++) dU += UU[HU];
      return dU
    }

    function cv(UU, pU) {
      for (let aU = gD(UU, pU); - 1 !== aU; aU = gD(UU, pU, aU + 1))
        for (let EU = aU + pU.length; EU < UU.length; EU++) {
          const pU = UU[EU];
          if ("@" === pU) return !0;
          if ("/" === pU || "\n" === pU || " " === pU || "?" === pU || "#" === pU) break
        }
      return !1
    }

    function Xv(UU, pU) {
      const aU = gD(UU, "://");
      if (-1 === aU) return UU;
      let EU = "";
      for (let sU = 0; sU < aU; sU++) EU += pv(UU[sU]);
      const cU = EU + "://";
      let XU = "";
      for (let sU = aU + 3; sU < UU.length && (":" !== UU[sU] || "[" === XU[0]); sU++) XU += pv(UU[sU]);
      if ("" === XU) return cU;
      if (cv(pU, UU)) return cU + "-";
      const dU = av(EU, 0, EU.length, wD);
      if (dU && "[" === XU[0]) return cU + "ip";
      for (let sU = 0; sU < XU.length; sU++)
        if (!((HU = XU[sU]) >= "a" && HU <= "z" || HU >= "0" && HU <= "9" || "." === HU || "-" === HU || "_" === HU)) return cU + "-";
      var HU;
      return av(EU, 0, EU.length, mD) ? cU + XU : cU + (dU ? Ev(XU) : "-")
    }
    const dv = /[(@\s]([^\s(@]+)$/,
      Hv = /:\d/;

    function sv(UU) {
      return "(" === UU || ")" === UU || "@" === UU || "," === UU || " " === UU || "\t" === UU
    }

    function hv(UU, pU) {
      let aU = pU;
      for (; aU > 0 && !sv(UU[aU - 1]);) aU--;
      let EU = pU;
      for (; EU < UU.length && !sv(UU[EU]);) EU++;
      let cU = "";
      for (let XU = aU; XU < EU; XU++) cU += UU[XU];
      return cU
    }
    const Dv = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      vv = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Av = ".user.js";

    function nv(UU) {
      let pU = UU.length,
        aU = 0;
      for (; aU < 8 && pU > 8 && UU[pU - 8 + aU] === Av[aU];) aU++;
      8 === aU && (pU -= 8);
      let EU = "",
        cU = !1;
      for (let XU = 0; XU < pU; XU++) {
        let pU = UU[XU];
        "+" === pU ? pU = " " : "%" === pU && (pU = "2" === UU[XU + 1] && "0" === UU[XU + 2] ? " " : "_", XU += 2), -1 !== gD("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", pU) ? (EU += pU, cU = !1) : cU || (EU += "_", cU = !0)
      }
      return EU
    }
    const Mv = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Kv(UU, pU) {
      let aU = "";
      for (let EU = pU.index + pU[0].length; EU < UU.length; EU++) aU += UU[EU];
      return aU
    }

    function Vv(UU, pU) {
      const aU = "blob:",
        EU = pU.index - 5;
      let cU = 0;
      for (; EU >= 0 && cU < 5 && UU[EU + cU] === aU[cU];) cU++;
      return 5 === cU
    }

    function bv(UU, pU) {
      if (Vv(UU, pU)) return "blob:" + tD.c;
      const aU = (0, qH.m)(qH.V, Mv, [Kv(UU, pU)]);
      return tD.c + (null === aU ? "" : aU[1])
    }

    function Cv(UU, pU) {
      return 0 === gD(pU[0], tD.c) ? bv(UU, pU) : Xv(pU[0], UU)
    }

    function rv(UU, pU) {
      let aU = 0;
      for (; aU < Dv.length && Dv[aU].origin !== pU[0];) aU++;
      if (aU === Dv.length) return Cv(UU, pU);
      const EU = (0, qH.m)(qH.V, vv, [Kv(UU, pU)]),
        cU = null === EU ? "" : nv(EU[1]);
      return "" === cU ? pU[0] : Dv[aU].tag + " " + cU
    }

    function Tv(UU, pU, aU) {
      const EU = (0, tD.e)(UU);
      let cU = 0;
      for (; cU < aU && -1 === gD(EU, pU[cU]);) cU++;
      return XU = fv(EU, cU < aU ? pU[cU] : null), uD(ND + XU);
      var XU
    }

    function fv(UU, pU) {
      var aU;
      const EU = /[^\n]+/g,
        cU = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        XU = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let dU = null,
        HU = null,
        sU = (0, qH.m)(qH.V, EU, [UU]);
      for (; null !== sU;) {
        const aU = (0, qH.m)(qH.V, cU, [sU[0]]),
          hU = null === pU ? -1 : gD(sU[0], pU);
        if (-1 !== hU) {
          if (null !== aU) return rv(sU[0], aU);
          const UU = hv(sU[0], hU),
            pU = (0, qH.m)(qH.V, dv, [sU[0]]),
            EU = null !== (0, qH.m)(qH.V, Hv, [UU]) ? UU : null === pU ? null : pU[1],
            cU = null === EU ? null : (0, qH.m)(qH.V, XU, [EU]);
          if (null !== cU && "" !== cU[1]) return cU[1]
        }
        null !== aU && (null === dU ? dU = aU[0] : null === HU && aU[0] !== dU && (HU = Cv(sU[0], aU))), sU = (0, qH.m)(qH.V, EU, [UU])
      }
      return null !== (aU = HU) && void 0 !== aU ? aU : null === dU ? "none" : "own"
    }
    const Wv = /:(\d+):(\d+)\)?$/;

    function qv(UU, pU) {
      const aU = (0, qH.m)(qH.V, Wv, [pU]);
      return null === aU ? UU : UU + ":" + aU[1] + ":" + aU[2]
    }

    function lv(UU) {
      const pU = /[^\n]+/g,
        aU = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let EU = null,
        cU = "",
        XU = !1,
        dU = (0, qH.m)(qH.V, pU, [UU]);
      for (; null !== dU;) {
        const HU = (0, qH.m)(qH.V, aU, [dU[0]]),
          sU = null === HU ? (0, qH.m)(qH.V, dv, [dU[0]]) : null,
          hU = null !== sU && null !== (0, qH.m)(qH.V, Hv, [sU[1]]) && 0 !== gD(sU[1], "wasm:") ? sU[1] : null;
        if (null === EU) null !== HU ? (EU = HU[2], cU = HU[4]) : null !== hU && (EU = "");
        else if (null !== HU) {
          if (XU = !0, "" !== HU[1]) return {
            reader: "inline",
            frame: qv("blob", dU[0])
          };
          if (HU[2] !== EU) {
            const UU = "moz-extension" === HU[3] || "safari-web-extension" === HU[3];
            let pU = "";
            for (let aU = 0; aU < HU[5].length && aU < 20; aU++) pU += HU[5][aU];
            return {
              reader: UU ? HU[3] : HU[2],
              frame: qv("" === pU ? "-" : pU, dU[0])
            }
          }
          if (HU[4] !== cU) return {
            reader: "inline",
            frame: qv("inline", dU[0])
          }
        } else if (null !== hU) {
          const UU = -1 !== gD(dU[0], "userscript") || -1 !== gD(dU[0], ".user.js");
          return {
            reader: UU ? "userscript" : "inline",
            frame: qv(UU ? "userscript" : "eval", dU[0])
          }
        }
        dU = (0, qH.m)(qH.V, pU, [UU])
      }
      const HU = XU ? "own" : "unknown";
      return {
        reader: HU,
        frame: HU
      }
    }

    function Rv(UU) {
      return pU = Xv(lv(UU).reader, UU), uD(YD + pU);
      var pU
    }

    function Fv(UU, pU) {
      return aU = Bv(pU), EU = lv(UU).frame, uD(LD + aU + " " + EU);
      var aU, EU
    }

    function Pv(UU, pU) {
      if (null === UU) return null;
      let aU = "";
      for (let EU = gD(UU, "://") + 3; EU < UU.length && "/" !== UU[EU]; EU++) aU += UU[EU];
      return QD(aU, pU)
    }
    const Iv = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Zv(UU) {
      let pU = "",
        aU = 0,
        EU = 0;
      for (let cU = 0; cU <= UU.length; cU++)
        if (cU === UU.length || "\n" === UU[cU]) {
          let XU = "";
          for (let pU = EU; pU < cU; pU++) XU += UU[pU];
          if (1 === aU && null !== (0, qH.m)(qH.V, Iv, [XU])) {
            EU = cU + 1;
            continue
          }
          1 === aU ? aU = 2 : 0 === aU && -1 !== gD(XU, "://") && (aU = 1), pU += XU + "\n", EU = cU + 1
        } return pU
    }

    function xv(UU) {
      const pU = Zv(UU);
      return aU = Xv(lv(pU).reader, pU), uD(GD + aU);
      var aU
    }

    function zv(UU, pU) {
      return aU = Bv(pU), EU = lv(Zv(UU)).frame, uD(SD + aU + " " + EU);
      var aU, EU
    }

    function Bv(UU) {
      if ("string" !== typeof UU || 0 === UU.length) return "-";
      let pU = 2166136261;
      const aU = UU.length < 4096 ? UU.length : 4096;
      for (let cU = 0; cU <= aU; cU++) pU ^= cU === aU ? UU.length : (0, qH.m)(qH.eb, UU, [cU]), pU = pU + (pU << 1) + (pU << 4) + (pU << 7) + (pU << 8) + (pU << 24) >>> 0;
      let EU = "";
      for (let cU = 28; cU >= 0; cU -= 4) EU += "0123456789abcdef" [pU >>> cU & 15];
      return EU
    }
    const uv = (UU, pU) => UU.includes(pU),
      Yv = UU => {
        try {
          return UU()
        } catch {
          return !1
        }
      },
      Nv = -1,
      Lv = UU => {
        try {
          return UU()
        } catch {
          return Nv
        }
      };

    function Gv(UU, pU) {
      const aU = (aU, EU, cU) => {
        switch (aU) {
          case ME.Lc.StackCheck:
            return pU.stackCheck() ? 1 : 0;
          case ME.Lc.ConfirmMesh:
            return pU.confirmMesh();
          case ME.Lc.IndexPassReplaced:
            return pU.indexPassReplaced() ? 1 : 0;
          case ME.Lc.ProductSubChanged:
            return pU.productSubChanged() ? 1 : 0;
          case ME.Lc.RenderStatus:
            return pU.ov();
          case ME.Lc.Held:
            return pU.held();
          case ME.Lc.PlayerKilledSubs:
            return pU.playerKilledSubs();
          case ME.vb: {
            const aU = pU.getComplete();
            return null === aU ? 0 : (0, qH.m)(qH.z, qH.jb, [aU, new qH.e((0, qH.I)(UU()), EU, cU)]).written
          }
          default:
            return 0
        }
      };
      return {
        probe: (UU, pU, EU) => {
          try {
            return aU(UU, pU, EU)
          } catch {
            return ME.Ec
          }
        }
      }
    }
    class Sv {
      constructor(UU) {
        this.write = UU, this.flagsWritten = 0, this.written = (0, qH.s)(null)
      }
      rA(UU) {
        let {
          flags: pU,
          values: aU
        } = UU;
        for (let EU = 0; EU < aU.length; EU++) this.value(aU[EU][0], aU[EU][1]);
        this.setFlags(pU | ME.l.Ready)
      }
      value(UU, pU) {
        this.written[UU] !== pU && this.write(UU, pU, 0) && (this.written[UU] = pU)
      }
      setFlags(UU) {
        const pU = UU & ~this.flagsWritten;
        0 !== pU && this.write(ME.v.Flags, pU, pU) && (this.flagsWritten |= pU)
      }
      originStackHit() {
        return this.write(ME.v.Flags, ME.l.OriginStackHit, ME.l.OriginStackHit)
      }
    }
    const iv = {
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
      jv = 1e3;

    function ev(UU, pU) {
      const aU = new Sv(pU);
      let EU = !1;
      aU.rA(UU.rA());
      const cU = (0, qH.Z)((() => {
        aU.rA(UU.rA())
      }), jv);
      let XU = 6 * (0, qH.S)() | 0;
      const dU = () => {
        ++XU < 6 || (XU = 0, UU.checks.stackCheck() && (EU = !0))
      };
      (0, kD.g)(dU);
      const HU = () => {
        const pU = UU.checkPadCall();
        0 !== pU && aU.setFlags(pU)
      };
      return (0, yD.g)(HU), {
        onSend: dU,
        beforeFrame: () => {
          EU && aU.originStackHit() && (EU = !1)
        },
        onEvent: pU => {
          const EU = UU.checkEvent(pU);
          aU.value(ME.v.ProbeUsedProp, UU.usedProp()), 0 !== EU && aU.setFlags(EU)
        },
        stop: () => {
          (0, qH.ab)(cU), (0, kD.e)(dU), (0, yD.e)(HU)
        }
      }
    }
    let Qv;
    const tv = ["length", 0, 236, 3, 1, 2, 4, void 0, 159, !1, "d", !0, 76, null, "v", "c3RhY2", "cw==", 221, 32, 7, 5, 6, "b", "a", 1e5, 115, 111, "f", "c", 95, 10, 256, 65537, 100, 30, 46, 80, "e", 223, 49, "string", 33554432, 67108864, 190, "stack", "name", 45, 152, 77, 149, 48, 102, 181, "8", 240, 139, 71, 113, "s", 174, "q", "../red", "acted.", "js", "H", 114, 129, "k", "functi", "on", "m", "D", 151, "protot", "ype", "decode", "replac", "ed", "code", "I=", "p", "eTR5bm", "3m", "t", "r", "he", "chEven", "dispat", "w", "now", "confir", "mMesh", "produc", "u", "player", "Killed", "number", 65535, "toString", "getOwn", "Proper", "tyDesc", "riptor", "get", "l", "hb", 16, 82, "None", 11, 226, "En", "tOverw", "ritten", "plete"];

    function Jv() {}

    function yv() {
      yv = function() {}
    }
    Qv = function(UU) {
      let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : () => tv[13],
        aU = arguments[tv[0]] > tv[5] && arguments[tv[5]] !== tv[7] ? arguments[tv[5]] : tv[13],
        EU = arguments[tv[0]] > tv[3] && arguments[tv[3]] !== tv[7] ? arguments[tv[3]] : "";
      const cU = window,
        XU = (tv[1], qH[tv[14]])("RXJyb3" + tv[79]),
        dU = (tv[1], qH[tv[14]])(tv[15] + "s="),
        HU = qH[tv[60]],
        hU = (tv[1], qH[tv[14]])(tv[15] + "tUcmFjZUxpbWl0"),
        DU = (tv[1], qH[tv[14]])("bmF0aXZl"),
        vU = [(tv[1], qH[tv[14]])("bWFpbi5qcw=="), (tv[1], qH[tv[14]])("aW5kZXguanM="), (tv[1], qH[tv[14]])("dXNlcnNjcmlwdA=="), (tv[1], qH[tv[14]])("Y29udGVudC5q" + tv[16]), (tv[1], qH[tv[14]])("b3B0aW9ucy5q" + tv[16]), (tv[1], qH[tv[14]])("cG9wdXAuanM="), (tv[1], qH[tv[14]])("LnVzZXIuanM="), (tv[1], qH[tv[14]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        AU = function(UU) {
          let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : tv[9];
          const aU = cU[XU],
            EU = aU;
          try {
            function KU(...UU) {
              yv(UU[tv[0]] = tv[1], UU[tv[22]] = function(...pU) {
                return yv(pU[tv[0]] = tv[3], pU[-tv[17]] = {}), pU[tv[5]].length !== pU[tv[1]].length + pU[tv[4]].length ? tv[9] : UU[tv[18]](pU[tv[1]], pU[tv[4]], pU[tv[5]], tv[1], tv[1], tv[1], pU[-tv[17]])
              }, UU[tv[18]] = function(...pU) {
                return yv(pU[tv[0]] = tv[19], pU[tv[19]] = tv[9]), pU[tv[20]] >= pU[tv[5]].length ? tv[11] : pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] !== tv[7] ? pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] : (pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] && pU[tv[5]][pU[tv[20]]] === pU[tv[4]][pU[tv[6]]] ? pU[tv[19]] = UU[tv[18]](pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]] + tv[4], pU[tv[6]], pU[tv[20]] + tv[4], pU[tv[21]]) || UU[tv[18]](pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]], pU[tv[6]] + tv[4], pU[tv[20]] + tv[4], pU[tv[21]]) : pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] ? pU[tv[19]] = UU[tv[18]](pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]] + tv[4], pU[tv[6]], pU[tv[20]] + tv[4], pU[tv[21]]) : pU[tv[5]][pU[tv[20]]] === pU[tv[4]][pU[tv[6]]] && (pU[tv[19]] = UU[tv[18]](pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]], pU[tv[6]] + tv[4], pU[tv[20]] + tv[4], pU[tv[21]])), pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] = pU[tv[19]], pU[tv[19]])
              }, console.log(UU[tv[22]]))
            }
            if ("FtKhfp" + tv[67] in Jv && KU(), EU[hU] < tv[24]) {
              function VU() {
                const UU = require("big-integer");
                module.exports = class {
                  static randomPrime(...pU) {
                    pU[tv[0]] = tv[4];
                    const aU = UU.one.shiftLeft(pU[tv[1]] - tv[4]),
                      EU = UU.one.shiftLeft(pU[tv[1]]).prev();
                    for (; tv[11];) {
                      let pU = UU.randBetween(aU, EU);
                      if (pU.isProbablePrime(tv[31])) return pU
                    }
                  }
                  static generate(...pU) {
                    pU[tv[0]] = tv[4];
                    const aU = UU(tv[32]);
                    let EU, cU;
                    pU[tv[4]] = tv[7];
                    do {
                      yv(EU = this.randomPrime(pU[tv[1]] / tv[5]), cU = this.randomPrime(pU[tv[1]] / tv[5]), pU[tv[4]] = UU.lcm(EU.prev(), cU.prev()))
                    } while (UU.gcd(aU, pU[tv[4]]).notEquals(tv[4]) || EU.minus(cU).abs().shiftRight(pU[tv[1]] / tv[5] - tv[33]).isZero());
                    return {
                      e: aU,
                      n: EU.multiply(cU),
                      d: aU.modInv(pU[tv[4]])
                    }
                  }
                  static encrypt(...pU) {
                    return pU[tv[0]] = tv[3], UU(pU[tv[1]]).modPow(pU[tv[5]], pU[tv[4]])
                  }
                  static decrypt(...pU) {
                    return pU[tv[0]] = tv[3], UU(pU[tv[1]]).modPow(pU[tv[4]], pU[tv[5]])
                  }
                  static encode(...pU) {
                    pU[tv[0]] = tv[4];
                    const aU = pU[tv[1]].split("").map((UU => UU.charCodeAt())).join("");
                    return UU(aU)
                  }
                  static decode(...UU) {
                    UU[tv[0]] = tv[4];
                    const pU = UU[tv[1]].toString();
                    UU[tv[23]] = "";
                    for (let aU = tv[1]; aU < pU.length; aU += tv[5]) {
                      let EU = Number(pU.substr(aU, tv[5]));
                      EU <= tv[34] ? (UU[tv[23]] += String.fromCharCode(Number(pU.substr(aU, tv[3]))), aU++) : UU[tv[23]] += String.fromCharCode(EU)
                    }
                    return UU[tv[23]]
                  }
                }
              }
              "z9IEfa" in Jv && VU(), EU[hU] = tv[24]
            }
          } catch {
            function bU(...UU) {
              UU[tv[0]] = tv[1]
            }
            return "zGhed4N" in Jv && bU(), tv[13]
          }
          const sU = !pU && (tv[1], qH.L)(aU);
          let DU, AU = "string" === typeof(nU = (new aU)[dU]) ? nU : `${nU}`;
          var nU;
          if (!sU) {
            function CU(...UU) {
              UU[tv[0]] = tv[1];
              const pU = require("path"),
                {
                  version: aU
                } = require("../../package"),
                {
                  version: EU
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: cU
                } = require("@redacted/components/package"),
                {
                  sdkVersion: XU
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pU.resolve(__dirname, tv[61] + tv[62] + tv[63])
            }
            "cRto5L" in Jv && CU();
            const rU = {},
              TU = EU[HU];
            if (typeof TU === tv[68] + tv[69]) {
              function fU() {
                yv("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".match("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)"))
              }
              "KDr0x6" + tv[64] in Jv && fU(), (tv[1], qH[tv[70]])(TU, aU, [rU])
            }
            DU = rU[dU]
          }
          if (pU) {
            function WU(...UU) {
              yv(UU[tv[0]] = tv[1], UU[tv[23]] = function(...UU) {
                for (yv(UU[tv[0]] = tv[4], UU[tv[30]] = tv[1], UU[tv[5]] = {}, UU[tv[28]] = tv[1], UU[tv[6]] = tv[1], UU[tv[20]] = tv[1], UU[tv[27]] = UU[tv[1]].length), UU[tv[26]] = tv[1]; UU[tv[26]] < UU[tv[27]]; UU[tv[26]]++) {
                  for (yv(UU[tv[5]] = {}, UU[tv[28]] = tv[1], UU[tv[6]] = tv[4]), UU[-tv[29]] = UU[tv[26]] + tv[4]; UU[-tv[29]] < UU[tv[27]]; UU[-tv[29]]++) UU[tv[1]][UU[tv[26]]].x !== UU[tv[1]][UU[-tv[29]]].x || UU[tv[1]][UU[tv[26]]].y !== UU[tv[1]][UU[-tv[29]]].y ? (UU[tv[1]][UU[tv[26]]].y === UU[tv[1]][UU[-tv[29]]].y ? UU[tv[20]] = Number.MAX_SAFE_INTEGER : UU[tv[20]] = (UU[tv[1]][UU[tv[26]]].x - UU[tv[1]][UU[-tv[29]]].x) / (UU[tv[1]][UU[tv[26]]].y - UU[tv[1]][UU[-tv[29]]].y), UU[tv[5]][UU[tv[20]]] || (UU[tv[5]][UU[tv[20]]] = tv[1]), yv(UU[tv[5]][UU[tv[20]]]++, UU[tv[28]] = Math.max(UU[tv[28]], UU[tv[5]][UU[tv[20]]]))) : UU[tv[6]]++;
                  yv(UU[tv[28]] += UU[tv[6]], UU[tv[30]] = Math.max(UU[tv[30]], UU[tv[28]]))
                }
                return UU[tv[30]]
              }, console.log(UU[tv[23]]))
            }
            if ("Pie43v" in Jv && WU(), AU = (tv[1], tD[tv[37]])(AU), typeof DU === tv[40]) {
              function qU(...UU) {
                UU[tv[0]] = tv[1];
                const pU = require("big-integer");
                yv(UU[tv[36]] = class {
                  static randomPrime(...UU) {
                    UU[tv[0]] = tv[4];
                    const aU = pU.one.shiftLeft(UU[tv[1]] - tv[4]),
                      EU = pU.one.shiftLeft(UU[tv[1]]).prev();
                    for (; tv[11];) {
                      let UU = pU.randBetween(aU, EU);
                      if (UU.isProbablePrime(tv[31])) return UU
                    }
                  }
                  static generate(UU) {
                    const aU = pU(tv[32]);
                    let EU, cU, XU;
                    do {
                      yv(EU = this.randomPrime(UU / tv[5]), cU = this.randomPrime(UU / tv[5]), XU = pU.lcm(EU.prev(), cU.prev()))
                    } while (pU.gcd(aU, XU).notEquals(tv[4]) || EU.minus(cU).abs().shiftRight(UU / tv[5] - tv[33]).isZero());
                    return {
                      e: aU,
                      n: EU.multiply(cU),
                      d: aU.modInv(XU)
                    }
                  }
                  static encrypt(...UU) {
                    return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[5]], UU[tv[4]])
                  }
                  static decrypt(...UU) {
                    return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[4]], UU[tv[5]])
                  }
                  static encode(...UU) {
                    UU[tv[0]] = tv[4];
                    const aU = UU[tv[1]].split("").map((UU => UU.charCodeAt())).join("");
                    return pU(aU)
                  }
                  static decode(...UU) {
                    UU[tv[0]] = tv[4];
                    const pU = UU[tv[1]].toString();
                    UU[tv[35]] = "";
                    for (let aU = tv[1]; aU < pU.length; aU += tv[5]) {
                      let EU = Number(pU.substr(aU, tv[5]));
                      EU <= tv[34] ? (UU[tv[35]] += String.fromCharCode(Number(pU.substr(aU, tv[3]))), aU++) : UU[tv[35]] += String.fromCharCode(EU)
                    }
                    return UU[tv[35]]
                  }
                }, module.exports = UU[tv[36]])
              }
              "M5GDhL" + tv[58] in Jv && qU(), DU = (tv[1], tD[tv[37]])(DU)
            }
          }
          const MU = UU ? vU[tv[0]] : vU[tv[0]] - tv[4];
          for (let lU = tv[1]; lU < MU; lU++) {
            function RU(...UU) {
              UU[tv[0]] = tv[1]
            }
            if ("oGVScq" in Jv && RU(), uv(AU, vU[lU])) return {
              [tv[44]]: AU,
              [tv[45]]: vU[lU]
            };
            if (typeof DU === tv[40] && uv(DU, vU[lU])) {
              function FU(...UU) {
                function pU(...UU) {
                  return UU[tv[0]] = tv[4], UU[tv[1]][tv[4]] * tv[42] + (UU[tv[1]][tv[1]] < tv[1] ? tv[41] | UU[tv[1]][tv[1]] : UU[tv[1]][tv[1]])
                }

                function aU(...UU) {
                  switch (UU[tv[0]] = tv[4], ((UU[tv[1]] & tv[41]) !== tv[1]) * tv[4] + (UU[tv[1]] < tv[1]) * tv[5]) {
                    case tv[1]:
                      return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])];
                    case tv[4]:
                      return [UU[tv[1]] % tv[41] - tv[41], Math.trunc(UU[tv[1]] / tv[42]) + tv[4]];
                    case tv[5]:
                      return [((UU[tv[1]] + tv[41]) % tv[41] + tv[41]) % tv[41], Math.round(UU[tv[1]] / tv[42])];
                    case tv[3]:
                      return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])]
                  }
                }
                UU[tv[0]] = tv[1], yv(UU[tv[23]] = pU([tv[5], tv[6]]), UU[tv[22]] = pU([tv[4], tv[5]]), UU[tv[28]] = UU[tv[23]] + UU[tv[22]], UU[tv[10]] = UU[tv[28]] - UU[tv[22]], UU[tv[43]] = UU[tv[10]] * tv[5], UU[-tv[34]] = UU[tv[43]] / tv[5], console.log(aU(UU[tv[28]])), console.log(aU(UU[tv[10]])), console.log(aU(UU[tv[43]])), console.log(aU(UU[-tv[34]])))
              }
              return "FpGfy6R" in Jv && FU(), {
                [tv[44]]: DU,
                [tv[45]]: vU[lU]
              }
            }
          }
          return tv[13]
        },
        nU = function(UU) {
          "bHhydf" in Jv && function(...UU) {
            UU[tv[0]] = tv[1]
          }();
          let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : tv[9];
          return AU(UU, pU) !== tv[13]
        };
      let MU = tv[13],
        KU = tv[13],
        VU = tv[13],
        bU = tv[13],
        CU = tv[13],
        rU = tv[13];
      const TU = UU => {
        try {
          return UU()
        } catch {
          function pU(...UU) {
            function pU(...UU) {
              return UU[tv[0]] = tv[4], UU[tv[1]][tv[4]] * tv[42] + (UU[tv[1]][tv[1]] < tv[1] ? tv[41] | UU[tv[1]][tv[1]] : UU[tv[1]][tv[1]])
            }

            function aU(...UU) {
              switch (UU[tv[0]] = tv[4], ((UU[tv[1]] & tv[41]) !== tv[1]) * tv[4] + (UU[tv[1]] < tv[1]) * tv[5]) {
                case tv[1]:
                  return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])];
                case tv[4]:
                  return [UU[tv[1]] % tv[41] - tv[41], Math.trunc(UU[tv[1]] / tv[42]) + tv[4]];
                case tv[5]:
                  return [((UU[tv[1]] + tv[41]) % tv[41] + tv[41]) % tv[41], Math.round(UU[tv[1]] / tv[42])];
                case tv[3]:
                  return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])]
              }
            }
            UU[tv[0]] = tv[1], yv(UU[tv[23]] = pU([tv[5], tv[6]]), UU[tv[47]] = pU([tv[4], tv[5]]), UU[tv[28]] = UU[tv[23]] + UU[tv[47]], UU[tv[48]] = UU[tv[28]] - UU[tv[47]], UU[tv[6]] = UU[tv[48]] * tv[5], UU[-tv[49]] = UU[tv[6]] / tv[5], console.log(aU(UU[tv[28]])), console.log(aU(UU[tv[48]])), console.log(aU(UU[tv[6]])), console.log(aU(UU[-tv[49]])))
          }
          return "I8CaFk" in Jv && pU(), tv[11]
        }
      };
      let fU = tv[9];
      const WU = () => {
          !fU && (tv[1], qH[tv[88]])() && (fU = tv[11])
        },
        qU = (...UU) => {
          UU[tv[0]] = tv[4], "M0tdfE" + tv[53] in Jv && function(...UU) {
            yv(UU[tv[0]] = tv[1], UU[tv[52]] = function(...UU) {
              for (yv(UU[tv[0]] = tv[4], UU[tv[23]] = UU[tv[1]].length, UU[-tv[50]] = [], UU[tv[3]] = tv[1]), UU[tv[10]] = tv[1]; UU[tv[10]] < UU[tv[23]]; UU[tv[10]]++) UU[-tv[50]].push(UU[tv[10]] !== tv[1] && UU[tv[1]][UU[tv[10]]] > UU[tv[1]][UU[tv[10]] - tv[4]] ? UU[-tv[50]][UU[tv[10]] - tv[4]] + tv[4] : tv[4]);
              for (UU[-tv[51]] = UU[tv[23]] - tv[4]; UU[-tv[51]] >= tv[1]; UU[-tv[51]]--) UU[-tv[51]] !== UU[tv[23]] - tv[4] && UU[tv[1]][UU[-tv[51]]] > UU[tv[1]][UU[-tv[51]] + tv[4]] && (UU[-tv[50]][UU[-tv[51]]] = Math.max(UU[-tv[50]][UU[-tv[51]]], UU[-tv[50]][UU[-tv[51]] + tv[4]] + tv[4])), UU[tv[3]] += UU[-tv[50]][UU[-tv[51]]];
              return UU[tv[3]]
            }, console.log(UU[tv[52]]))
          }();
          try {
            return UU[tv[1]]()
          } catch {
            function pU(...UU) {
              UU[tv[0]] = tv[1];
              const pU = require("big-integer");
              yv(UU[-tv[54]] = class {
                static randomPrime(...UU) {
                  UU[tv[0]] = tv[4];
                  const aU = pU.one.shiftLeft(UU[tv[1]] - tv[4]),
                    EU = pU.one.shiftLeft(UU[tv[1]]).prev();
                  for (; tv[11];) {
                    let UU = pU.randBetween(aU, EU);
                    if (UU.isProbablePrime(tv[31])) return UU
                  }
                }
                static generate(...UU) {
                  UU[tv[0]] = tv[4];
                  const aU = pU(tv[32]);
                  let EU, cU;
                  UU[tv[23]] = tv[7];
                  do {
                    yv(EU = this.randomPrime(UU[tv[1]] / tv[5]), cU = this.randomPrime(UU[tv[1]] / tv[5]), UU[tv[23]] = pU.lcm(EU.prev(), cU.prev()))
                  } while (pU.gcd(aU, UU[tv[23]]).notEquals(tv[4]) || EU.minus(cU).abs().shiftRight(UU[tv[1]] / tv[5] - tv[33]).isZero());
                  return {
                    e: aU,
                    n: EU.multiply(cU),
                    d: aU.modInv(UU[tv[23]])
                  }
                }
                static encrypt(...UU) {
                  return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[5]], UU[tv[4]])
                }
                static decrypt(...UU) {
                  return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[4]], UU[tv[5]])
                }
                static encode(...UU) {
                  UU[tv[0]] = tv[4];
                  const aU = UU[tv[1]].split("").map((UU => UU.charCodeAt())).join("");
                  return pU(aU)
                }
                static decode(UU) {
                  const pU = UU.toString();
                  let aU = "";
                  for (let EU = tv[1]; EU < pU.length; EU += tv[5]) {
                    let UU = Number(pU.substr(EU, tv[5]));
                    UU <= tv[34] ? (aU += String.fromCharCode(Number(pU.substr(EU, tv[3]))), EU++) : aU += String.fromCharCode(UU)
                  }
                  return aU
                }
              }, module.exports = UU[-tv[54]])
            }
            return "DdYfNb" + tv[53] in Jv && pU(), tv[7]
          }
        },
        lU = (...UU) => {
          UU[tv[0]] = tv[4];
          try {
            function pU(...UU) {
              yv(UU[tv[0]] = tv[1], UU[tv[23]] = function(...UU) {
                for (yv(UU[tv[0]] = tv[4], UU[tv[4]] = UU[tv[1]].length, UU[-tv[56]] = [], UU[tv[3]] = tv[1]), UU[tv[55]] = tv[1]; UU[tv[55]] < UU[tv[4]]; UU[tv[55]]++) UU[-tv[56]].push(UU[tv[55]] !== tv[1] && UU[tv[1]][UU[tv[55]]] > UU[tv[1]][UU[tv[55]] - tv[4]] ? UU[-tv[56]][UU[tv[55]] - tv[4]] + tv[4] : tv[4]);
                for (UU[-tv[57]] = UU[tv[4]] - tv[4]; UU[-tv[57]] >= tv[1]; UU[-tv[57]]--) UU[-tv[57]] !== UU[tv[4]] - tv[4] && UU[tv[1]][UU[-tv[57]]] > UU[tv[1]][UU[-tv[57]] + tv[4]] && (UU[-tv[56]][UU[-tv[57]]] = Math.max(UU[-tv[56]][UU[-tv[57]]], UU[-tv[56]][UU[-tv[57]] + tv[4]] + tv[4])), UU[tv[3]] += UU[-tv[56]][UU[-tv[57]]];
                return UU[tv[3]]
              }, console.log(UU[tv[23]]))
            }
            return "dx87tvu" in Jv && pU(), UU[tv[1]](), tv[11]
          } catch {
            return tv[9]
          }
        },
        RU = (tv[1], qH[tv[14]])("a29qbzYzb25i"),
        FU = (tv[1], qH[tv[58]])(tv[13]);
      let PU = tv[13],
        IU = tv[9],
        ZU = tv[9];
      const xU = (tv[1], qH[tv[58]])(tv[13]);
      let zU = tv[1];
      const BU = (tv[1], qH[tv[58]])(tv[13]);
      let uU = tv[1];
      const YU = (tv[1], qH[tv[58]])(tv[13]);
      let NU = tv[9],
        LU = tv[9];
      const GU = (...pU) => {
          if (pU[tv[0]] = tv[5], pU[tv[1]] === UU) return void(PU === tv[13] ? PU = typeof pU[tv[4]] === tv[96] ? pU[tv[4]] : -tv[4] : IU = tv[11]);
          const aU = FU[pU[tv[1]]];
          if (!pU[tv[4]]) {
            function XU(...UU) {
              yv(UU[tv[0]] = tv[1], UU[tv[23]] = function(...pU) {
                return yv(pU[tv[0]] = tv[5], pU[-tv[59]] = [], pU[tv[20]] = pU[tv[1]].length, pU[tv[1]].sort(((UU, pU) => UU - pU)), UU[tv[22]](pU[-tv[59]], [], tv[1], pU[tv[20]], pU[tv[1]], pU[tv[4]])), pU[-tv[59]]
              }, UU[tv[22]] = function(...pU) {
                if (yv(pU[tv[0]] = tv[21], pU[tv[21]] = tv[13]), !(pU[tv[20]] < tv[1])) {
                  if (pU[tv[20]] === tv[1]) return pU[tv[1]].push(pU[tv[4]]);
                  for (pU[tv[22]] = pU[tv[5]]; pU[tv[22]] < pU[tv[3]] && !(pU[tv[6]][pU[tv[22]]] > pU[tv[20]]); pU[tv[22]]++) pU[tv[22]] > pU[tv[5]] && pU[tv[6]][pU[tv[22]]] === pU[tv[6]][pU[tv[22]] - tv[4]] || yv(pU[tv[21]] = Array.from(pU[tv[4]]), pU[tv[21]].push(pU[tv[6]][pU[tv[22]]]), UU[tv[22]](pU[tv[1]], pU[tv[21]], pU[tv[22]] + tv[4], pU[tv[3]], pU[tv[6]], pU[tv[20]] - pU[tv[6]][pU[tv[22]]]))
                }
              }, console.log(UU[tv[23]]))
            }
            if ("O_wgkY6" in Jv && XU(), aU) {
              function dU(...UU) {
                UU[tv[0]] = tv[1];
                const pU = require("path"),
                  {
                    version: aU
                  } = require("../../package"),
                  {
                    version: EU
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: cU
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: XU
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pU.resolve(__dirname, tv[61] + tv[62] + tv[63])
              }
              "KQ5F4c" + tv[60] in Jv && dU(), ZU = tv[11]
            }
            return
          }
          if (pU[tv[1]] !== RU) {
            return "gRaTan" in Jv && (module.exports = async (UU = () => {
              throw new Error("No redacted path provided")
            }) => {
              const pU = new Set(process.argv.slice(tv[5]));
              if (!pU.has("--version")) {
                if (pU.size !== tv[4]) return tv[9];
                if (!pU.has("-v")) return tv[9]
              }
              return await (async () => void 0 === await UU() ? " (local)" : "")(), tv[11]
            }), void(FU[pU[tv[1]]] = pU[tv[4]])
          }
          FU[pU[tv[1]]] = tv[11];
          const EU = typeof pU[tv[4]] === tv[40] ? pU[tv[4]] : "" + pU[tv[4]];
          var cU;
          if (!YU[EU])
            if ("fp" !== rD(cU = EU) || WD(cU))
              if (WD(EU)) {
                function HU() {
                  var UU;
                  yv(UU = function(...pU) {
                    return yv(pU[tv[0]] = tv[19], pU[tv[65]] = tv[9]), pU[tv[20]] >= pU[tv[5]].length ? tv[11] : pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] !== tv[7] ? pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] : (pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] && pU[tv[5]][pU[tv[20]]] === pU[tv[4]][pU[tv[6]]] ? pU[tv[65]] = UU(pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]] + tv[4], pU[tv[6]], pU[tv[20]] + tv[4], pU[tv[21]]) || UU(pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]], pU[tv[6]] + tv[4], pU[tv[20]] + tv[4], pU[tv[21]]) : pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] ? pU[tv[65]] = UU(pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]] + tv[4], pU[tv[6]], pU[tv[20]] + tv[4], pU[tv[21]]) : pU[tv[5]][pU[tv[20]]] === pU[tv[4]][pU[tv[6]]] && (pU[tv[65]] = UU(pU[tv[1]], pU[tv[4]], pU[tv[5]], pU[tv[3]], pU[tv[6]] + tv[4], pU[tv[20]] + tv[4], pU[tv[21]])), pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] = pU[tv[65]], pU[tv[65]])
                  }, console.log((function(...pU) {
                    return yv(pU[tv[0]] = tv[3], pU[tv[3]] = {}), pU[tv[5]].length !== pU[tv[1]].length + pU[tv[4]].length ? tv[9] : UU(pU[tv[1]], pU[tv[4]], pU[tv[5]], tv[1], tv[1], tv[1], pU[tv[3]])
                  })))
                }
                if ("n8JWL8" + tv[64] in Jv && HU(), zU < 8) {
                  function sU(...UU) {
                    var pU;
                    yv(UU[tv[0]] = tv[1], pU = function(...UU) {
                      yv(UU[tv[0]] = tv[4], this.capacity = UU[tv[1]], this.length = tv[1], this.map = {}, this.head = tv[13], this.tail = tv[13])
                    }, pU.prototype.get = function(UU) {
                      var pU = this.map[UU];
                      return pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -tv[4]
                    }, pU.prototype.put = function(...UU) {
                      yv(UU[tv[0]] = tv[5], this.map[UU[tv[1]]] ? (this.remove(this.map[UU[tv[1]]]), this.insert(UU[tv[1]], UU[tv[4]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[tv[1]], UU[tv[4]])) : (this.insert(UU[tv[1]], UU[tv[4]]), this.length++))
                    }, pU.prototype.remove = function(...UU) {
                      yv(UU[tv[0]] = tv[4], UU[tv[23]] = UU[tv[1]].prev, UU[-tv[66]] = UU[tv[1]].next), UU[-tv[66]] && (UU[-tv[66]].prev = UU[tv[23]]), UU[tv[23]] && (UU[tv[23]].next = UU[-tv[66]]), this.head === UU[tv[1]] && (this.head = UU[-tv[66]]), this.tail === UU[tv[1]] && (this.tail = UU[tv[23]]), delete this.map[UU[tv[1]].key]
                    }, pU.prototype.insert = function(...UU) {
                      yv(UU[tv[0]] = tv[5], UU[tv[5]] = new List(UU[tv[1]], UU[tv[4]]), this.tail ? (this.tail.next = UU[tv[5]], UU[tv[5]].prev = this.tail, this.tail = UU[tv[5]]) : (this.tail = UU[tv[5]], this.head = UU[tv[5]]), this.map[UU[tv[1]]] = UU[tv[5]])
                    }, console.log(pU))
                  }
                  "OFxaUx" in Jv && sU(), yv(YU[EU] = tv[11], xU[zU++] = EU, NU ||= qD(EU))
                } else !NU && qD(EU) && yv(YU[EU] = tv[11], xU[8 - tv[4]] = EU, NU = tv[11])
              } else uU < 4 && yv(YU[EU] = tv[11], BU[uU++] = EU);
          else LU = tv[11]
        },
        SU = (tv[1], JD[tv[67]])(UU),
        iU = SU ? SU[tv[76] + tv[77]] : (() => {
          try {
            return cU[UU]
          } catch {
            return tv[7]
          }
        })();
      if (lU((() => {
          cU[UU] = GU
        })), typeof iU === tv[68] + tv[69]) {
        const UU = iU;
        lU((() => {
          UU(GU)
        }))
      }
      if (SU) {
        const pU = SU["report" + tv[58]];
        lU((() => {
          for (const aU in pU)(tv[1], qH[tv[70]])(qH[tv[71]], pU, [aU]) && aU !== UU && GU(aU, pU[aU])
        }))
      }
      const jU = SU ? tv[5] : tv[4];
      let eU = tv[9];
      const QU = (...pU) => (pU[tv[0]] = tv[1], IU ? tv[11] : (yv(pU[-tv[72]] = tv[9], eU = !lU((() => {
          pU[-tv[72]] = cU[UU] !== GU
        }))), pU[-tv[72]])),
        tU = TU(((...pU) => {
          pU[tv[0]] = tv[1];
          const aU = (tv[1], qH.M)(cU, UU);
          return (aU === tv[13] || aU === void tv[1] ? void tv[1] : aU.configurable) !== tv[9] || typeof aU[tv[103]] !== tv[68] + tv[69] || PU !== jU
        })),
        JU = {},
        yU = () => {
          try {
            return navigator[tv[92] + "tSub"]
          } catch {
            return JU
          }
        },
        kU = yU(),
        oU = aU,
        gU = oU === tv[13] ? ((...UU) => {
          UU[tv[0]] = tv[1];
          yv(UU[tv[28]] = tv[9], UU[tv[4]] = 60 - tv[4]);
          const pU = TextDecoder[tv[73] + tv[74]][tv[75]],
            aU = function() {
              UU[tv[4]]++, 60 === UU[tv[4]] && (Yv((() => nU(tv[9], tv[11]))) && (UU[tv[28]] = tv[11]), UU[tv[4]] = tv[1]);
              for (var aU = arguments[tv[0]], EU = new Array(aU), cU = tv[1]; cU < aU; cU++) EU[cU] = arguments[cU];
              return (tv[1], qH[tv[70]])(pU, this, EU)
            };
          lU((() => {
            TextDecoder[tv[73] + tv[74]][tv[75]] = aU
          }));
          const EU = () => TextDecoder[tv[73] + tv[74]][tv[75]] !== aU;
          return {
            [tv[78]]: () => UU[tv[28]] ? tv[5] : Lv((() => EU() ? tv[21] : tv[1])),
            [tv[76] + tv[77]]: EU
          }
        })() : {
          [tv[78]]: () => Lv((() => oU[tv[90] + tv[91]]())),
          [tv[76] + tv[77]]: () => oU[tv[75] + "Replac" + tv[77]]()
        },
        mU = (tv[1], Ka[tv[80]])(),
        wU = (tv[1], qH[tv[58]])(tv[13]),
        OU = (tv[1], qH[tv[58]])(tv[13]);
      let Up = tv[1],
        pp = tv[1],
        ap = tv[1];
      const Ep = (tv[1], qH[tv[58]])(tv[13]),
        cp = (tv[1], qH[tv[58]])(tv[13]);
      let Xp = tv[13],
        dp = (tv[1], qH[tv[58]])(tv[13]);
      const Hp = (...UU) => {
          yv(UU[tv[0]] = tv[5], wU[Up] = UU[tv[1]], OU[Up] = UU[tv[4]], Up++)
        },
        sp = (...UU) => (yv(UU[tv[0]] = tv[4], UU[tv[23]] = tv[7]), (UU[tv[23]] = (OU[UU[tv[1]]] ? cp : Ep)[wU[UU[tv[1]]]]) !== tv[13] && UU[tv[23]] !== void tv[1] ? UU[tv[23]] : -tv[4]),
        hp = (tv[1], qH[tv[14]])("d2lvNjQz"),
        Dp = (tv[1], qH[tv[14]])("amtsa2plZndu"),
        vp = [
          [(tv[1], qH[tv[14]])("aW9qZndlODNq"), "2"],
          [(tv[1], qH[tv[14]])("a3Bq"), "4"],
          [(tv[1], qH[tv[14]])("dXJocmZm"), "5"]
        ],
        Ap = [
          [(tv[1], qH[tv[14]])(tv[81] + tv[79]), tv[80]],
          [(tv[1], qH[tv[14]])(tv[81] + "w="), "o"]
        ],
        np = () => {
          WU();
          try {
            const UU = Object[tv[99] + tv[100] + tv[101] + tv[102]](Function[tv[73] + tv[74]], tv[98]);
            return UU === tv[7] ? tv[13] : UU.writable !== tv[11]
          } catch {
            return tv[13]
          }
        };
      let Mp = tv[13];
      const Kp = () => {
          Mp !== tv[82] && yv(Mp = tv[13], lU(((...UU) => {
            if (UU[tv[0]] = tv[1], !cU[Dp]) return;
            const pU = gU[tv[76] + tv[77]](),
              aU = np(),
              EU = oU === tv[13] ? tv[9] : qU(oU.inbuiltHidden);
            pU === tv[11] || aU === tv[11] || EU === tv[11] ? Mp = tv[82] : pU === tv[9] && aU === tv[9] && EU === tv[9] && (Mp = "3k")
          })))
        },
        Vp = (tv[1], qH[tv[14]])("eTR5bnM="),
        bp = (tv[1], qH[tv[14]])("aHRleWpldA=="),
        Cp = (tv[1], qH[tv[14]])("c2RmbGpneGxmY2pr"),
        rp = [
          [(tv[1], qH[tv[14]])("a3NhZmR1"), tv[84]],
          [(tv[1], qH[tv[14]])("ZGZnYWFzZGFz"), tv[58]],
          [Cp, tv[83]],
          [(tv[1], qH[tv[14]])("bGFzZWRraGFz"), tv[93]],
          [(tv[1], qH[tv[14]])("cW16ZjhrM24="), tv[23]]
        ],
        Tp = [
          [Vp, tv[14]],
          [bp, tv[60]],
          [(tv[1], qH[tv[14]])("bmI3ZnEy"), tv[22]]
        ],
        fp = (tv[1], qH[tv[14]])("bGtxM20="),
        Wp = (tv[1], qH[tv[14]])("bWtxN3" + tv[79]),
        qp = ["mk:tw", "mk:jf"],
        lp = (...UU) => {
          UU[tv[0]] = tv[4];
          for (let pU = tv[1]; pU < qp[tv[0]]; pU++)
            if (UU[tv[1]] === qp[pU]) return qp[pU];
          return tv[13]
        },
        Rp = ((...UU) => {
          UU[tv[0]] = tv[1];
          try {
            return UU[-tv[51]] = tv[7], (UU[-tv[51]] = cU[(tv[1], qH[tv[14]])("V2ViU29ja2V0")]) === tv[13] || UU[-tv[51]] === void tv[1] ? void tv[1] : UU[-tv[51]][tv[73] + tv[74]]
          } catch {
            return tv[7]
          }
        })(),
        Fp = ["send", "close", "addEventListener", "removeEventListener", tv[87] + tv[86] + tv[83]],
        Pp = ["onmessage", "onopen", "onclos" + tv[37], "onerro" + tv[84]];
      let Ip = tv[9];
      const Zp = (...UU) => {
          UU[tv[0]] = tv[1];
          const aU = pU();
          aU === tv[13] || Ip || (Ip = TU((() => {
            if (Rp !== tv[7] && (tv[1], qH.O)(aU) !== Rp) return tv[11];
            for (let UU = tv[1]; UU < Fp[tv[0]]; UU++)
              if ((tv[1], qH[tv[70]])(qH[tv[71]], aU, [Fp[UU]])) return tv[11];
            for (let UU = tv[1]; UU < Pp[tv[0]]; UU++)
              if (aU[Pp[UU]] !== tv[13] && aU[Pp[UU]] !== tv[7]) return tv[11];
            return tv[9]
          })))
        },
        xp = (tv[1], qH[tv[14]])("RXZlbnQ=");
      let zp = ME[tv[85]][tv[108]],
        Bp = tv[1];
      const Yp = () => Bp++ === tv[20] ? (Bp = tv[1], nU(tv[9]) ? ME[tv[104]].CheckFuncHit : tv[1]) : tv[1],
        Np = (tv[1], qH[tv[58]])(tv[13]),
        Lp = EU[tv[0]];
      for (let sU = tv[1]; sU < Lp; sU++) {
        const UU = (tv[1], qH[tv[70]])(qH.eb, EU, [sU]);
        Np[sU] = UU >= 99 && UU <= 122 ? UU : tv[1]
      }
      const Gp = (UU, pU) => {
          return typeof UU === tv[68] + tv[69] && (tv[1], qH[tv[70]])(qH.V, pU, [(aU = UU, (0, qH.m)(qH.C, aU, []))]) !== tv[13];
          var aU
        },
        Sp = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ip = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        jp = [
          [iv["Dispat" + tv[86] + tv[83]], () => !Gp(EventTarget[tv[73] + tv[74]][tv[87] + tv[86] + tv[83]], Sp)],
          [iv.PerformanceNow, () => !Gp(performance[tv[89]], ip)],
          [iv["DateNo" + tv[88]], () => !Gp(Date[tv[89]], ip)]
        ],
        ep = (tv[1], qH[tv[58]])(tv[13]);
      let Qp = tv[1];
      const tp = (tv[1], qH[tv[58]])(tv[13]),
        Jp = {
          stackCheck: (...UU) => {
            yv(UU[tv[0]] = tv[1], UU[tv[23]] = tv[13]);
            const pU = Yv((() => (UU[tv[23]] = AU(tv[11]), UU[tv[23]] !== tv[13])));
            var aU, EU;
            return UU[tv[23]] !== tv[13] && MU === tv[13] && (aU = UU[tv[23]][tv[44]], EU = UU[tv[23]][tv[45]], MU = uD(fv(aU, EU))), pU
          },
          [tv[90] + tv[91]]: (...UU) => {
            UU[tv[0]] = tv[1];
            const pU = gU[tv[78]]();
            if (pU === tv[5]) return tv[5];
            if (FU[hp]) return tv[3];
            const aU = Lv((() => cU[Dp] ? tv[6] : tv[1]));
            return aU !== tv[1] ? aU === tv[6] ? tv[6] : tv[1] : pU === Nv ? tv[1] : pU === tv[21] ? tv[21] : np() === tv[11] ? tv[19] : tv[1]
          },
          indexPassReplaced: QU,
          [tv[92] + "tSubChanged"]: () => {
            if (kU === JU || eU) return tv[9];
            const UU = yU();
            return UU !== JU && UU !== kU
          },
          held: (...UU) => {
            yv(UU[tv[0]] = tv[1], UU[tv[22]] = Lp);
            for (let pU = tv[1]; pU < jp[tv[0]] + Qp; pU++) {
              const aU = pU < jp[tv[0]] ? jp[pU] : ep[pU - jp[tv[0]]];
              aU[tv[1]] < UU[tv[22]] && TU(aU[tv[4]]) && (UU[tv[22]] = aU[tv[1]])
            }
            return UU[tv[22]] < Lp ? Np[UU[tv[22]]] : tv[1]
          },
          ov: () => mU ? Ka[tv[93]] : 8,
          [tv[94] + tv[95] + "Subs"]: (...UU) => {
            UU[tv[0]] = tv[1];
            const pU = sU.n.hK[tv[94] + tv[95]];
            return typeof pU === tv[96] && pU > tv[1] ? pU > tv[97] ? tv[97] : pU : tv[1]
          },
          ["getCom" + tv[114]]: (...UU) => {
            yv(UU[tv[0]] = tv[1], UU[tv[28]] = tv[7], Up = tv[1]);
            for (let aU = tv[1]; aU < zU; aU++) Hp(xU[aU], tv[11]);
            for (let aU = tv[1]; aU < vp[tv[0]]; aU++) FU[vp[aU][tv[1]]] && Hp(vp[aU][tv[4]], tv[11]);
            const pU = Lv((() => uv(atob[tv[98]](), DU) ? tv[1] : tv[4]));
            pU === tv[4] && Hp("g", tv[11]), WU();
            const EU = pU === Nv ? Nv : Lv(((...UU) => {
              UU[tv[0]] = tv[1];
              const pU = Object[tv[99] + tv[100] + tv[101] + tv[102]](window, "atob");
              return pU === tv[7] ? Nv : pU[tv[103]] !== tv[7] ? tv[4] : tv[1]
            }));
            EU === tv[4] && Hp(tv[27], tv[11]);
            const cU = EU === Nv;
            for (let aU = tv[1]; aU < Ap[tv[0]] && !cU; aU++) FU[Ap[aU][tv[1]]] && Hp(Ap[aU][tv[4]], tv[11]);
            const XU = Up > zU;
            UU[tv[10]] = tv[13], zU === tv[1] && (uU > tv[1] ? UU[tv[10]] = BU[tv[1]] : LU ? UU[tv[10]] = "fp" : XU || (UU[tv[10]] = FU[Vp] ? tv[14] : FU[bp] ? tv[60] : tv[13]));
            for (let aU = tv[1]; aU < rp[tv[0]] && !cU; aU++) FU[rp[aU][tv[1]]] && Hp(rp[aU][tv[4]], tv[11]);
            const dU = Up,
              HU = (tv[1], oD[tv[22]])(),
              sU = HU !== tv[13] && (tv[1], gp[tv[104]])(HU);
            sU && !cU && Hp(HU, tv[9]), tU && Hp("ix", tv[9]), ZU && Hp("il", tv[9]);
            for (let aU = tv[1]; aU < uU; aU++) Hp(BU[aU], tv[11]);
            for (let aU = tv[1]; aU < Tp[tv[0]]; aU++) FU[Tp[aU][tv[1]]] && Hp(Tp[aU][tv[4]], tv[11]);
            FU[fp] && Hp("mk:lk", tv[11]);
            const hU = lp(FU[Wp]);
            if (hU !== tv[13] && Hp(hU, tv[11]), aU !== tv[13] && qU(aU.emitReplaced) === tv[11] && Hp("mk:em", tv[11]), Ip && Hp("3s", tv[9]), qH.X && Hp("3b", tv[9]), WU(), fU && Hp("3d", tv[9]), Kp(), Mp !== tv[13] && Hp(Mp, tv[9]), cU && Hp("3g", tv[9]), HU === tv[13] || sU || Hp(HU, tv[9]), MU !== tv[13] && Hp(MU, tv[9]), rU === tv[13] && aU !== tv[13]) {
              const UU = qU(aU[tv[90] + "mMeshHitStac" + tv[67]]);
              typeof UU === tv[40] && (rU = Tv(UU, vU, vU[tv[0]] - tv[4]))
            }
            rU !== tv[13] && Hp(rU, tv[9]), KU === tv[13] && Ka[tv[37]] !== tv[13] && yv(KU = Rv(Ka[tv[37]]), VU = Fv(Ka[tv[37]], qU((() => Ka[tv[22]] === tv[13] ? tv[13] : (tv[1], qH[tv[105]])(Ka[tv[22]]))))), KU !== tv[13] && Hp(KU, tv[9]), VU !== tv[13] && Hp(VU, tv[9]), bU === tv[13] && typeof Ka[tv[83]] === tv[40] && yv(bU = xv(Ka[tv[83]]), CU = zv(Ka[tv[83]], qU((() => Ka[tv[84]] === tv[13] ? tv[13] : (tv[1], qH[tv[105]])(Ka[tv[84]]))))), bU !== tv[13] && Hp(bU, tv[9]), CU !== tv[13] && Hp(CU, tv[9]);
            const AU = Pv(Ka.i, Ka[tv[70]]);
            if (AU !== tv[13] && Hp(AU, tv[9]), Up === tv[1]) return tv[13];
            if (UU[tv[10]] === tv[13] && OU[tv[1]] && !qD(wU[tv[1]]))
              for (let aU = tv[4]; aU < dU; aU++)
                if (OU[aU] && qD(wU[aU])) {
                  const UU = wU[aU];
                  for (let pU = aU; pU > tv[1]; pU--) yv(wU[pU] = wU[pU - tv[4]], OU[pU] = OU[pU - tv[4]]);
                  yv(wU[tv[1]] = UU, OU[tv[1]] = tv[11]);
                  break
                } if (yv(UU[tv[37]] = tv[1], UU[-tv[106]] = UU[tv[10]] === tv[13] ? tv[1] : dU), UU[-tv[106]] > tv[1] && HU !== tv[13] && sU && !cU) {
              for (let pU = UU[-tv[106]]; pU > tv[1]; pU--) yv(wU[pU] = wU[pU - tv[4]], OU[pU] = OU[pU - tv[4]]);
              yv(wU[tv[1]] = HU, OU[tv[1]] = tv[9], UU[tv[37]] = tv[4], UU[-tv[106]]++)
            }
            if (UU[-tv[107]] = tv[1], pp++ % tv[5] === tv[4])
              for (let aU = tv[4]; aU < Up; aU++) sp(aU) < sp(UU[-tv[107]]) && (UU[-tv[107]] = aU);
            const nU = wU[UU[-tv[107]]];
            (OU[UU[-tv[107]]] ? cp : Ep)[nU] = ap++;
            const TU = UU[-tv[107]] >= UU[tv[37]] && UU[-tv[107]] < UU[-tv[106]];
            if (!OU[UU[-tv[107]]] || nU === UU[tv[10]] || UU[-tv[107]] === tv[1] && !TU) return nU === tv[83] ? BD(FU[Cp], 62) : nU;
            const lU = (UU[tv[28]] = UU[tv[10]]) !== tv[13] && UU[tv[28]] !== void tv[1] ? UU[tv[28]] : wU[tv[1]];
            return lU !== Xp && yv(Xp = lU, dp = (tv[1], qH[tv[58]])(tv[13])), dp[nU] ??= (RU = nU, `~${lD(lU)}~${RU}`);
            var RU
          }
        };
      let yp = ME[tv[85]][tv[108]];
      const kp = () => zp !== ME[tv[85]][tv[108]] ? zp : yp;
      let op = tv[1],
        mp = tv[5],
        wp = tv[1],
        Op = tv[1];
      const Ua = (...UU) => {
        if (yv(UU[tv[0]] = tv[4], UU[tv[23]] = tv[7], UU[tv[22]] = tv[7]), aU !== tv[13]) {
          const pU = qU(aU.Dh),
            EU = "v3" === pU ? tv[3] : "v5" === pU ? tv[20] : "v6" === pU ? tv[21] : tv[5];
          EU !== tv[5] && (mp = EU);
          const cU = qU(aU["inbuil" + tv[112] + tv[113]]);
          typeof cU === tv[96] && cU >= tv[1] && cU <= tv[109] && (cU | tv[1]) === cU && (wp = cU), yv(UU[tv[23]] = qU(aU.reflectApplyHit), UU[tv[22]] = qU(aU.definerHit))
        }
        const pU = UU[tv[1]] ? 15 : "11" === UU[tv[22]] ? tv[109] : "13" === UU[tv[22]] ? 13 : UU[tv[23]] !== tv[7] && UU[tv[23]] !== tv[13] ? tv[5] : "10" === UU[tv[22]] ? tv[30] : "12" === UU[tv[22]] ? 12 : tv[1];
        pU !== tv[1] && (Op = pU)
      };
      return {
        checks: Jp,
        checkEvent: (...UU) => {
          UU[tv[0]] = tv[4];
          try {
            const pU = cU[xp];
            if (typeof pU === tv[68] + tv[69] && !(UU[tv[1]] instanceof pU) && !(tv[1], qH.F)(UU[tv[1]])) return zp = ME[tv[85]].NotEvent, tv[1];
            if (UU[tv[1]].isTrusted === tv[9]) return tv[1];
            let aU = tv[1];
            for (const EU in UU[tv[1]]) aU++;
            return aU < tv[30] ? (zp = ME[tv[85]]["FewPropertie" + tv[58]], tv[1]) : Yp()
          } catch {}
          return tv[1]
        },
        checkPadCall: () => {
          try {
            return Yp()
          } catch {
            return tv[1]
          }
        },
        usedProp: kp,
        watchHeld: (...UU) => {
          yv(UU[tv[0]] = tv[5], UU[tv[110]] = tv[7]);
          const pU = lU((() => {
              UU[tv[110]] = UU[tv[4]]()
            })),
            aU = UU[tv[1]] in tp ? tp[UU[tv[1]]] : tp[UU[tv[1]]] = Qp++;
          ep[aU] = [UU[tv[1]], () => !pU || UU[tv[4]]() !== UU[tv[110]]]
        },
        rA: (...UU) => {
          UU[tv[0]] = tv[1];
          const pU = QU();
          return Ua(pU), op++ % 10 === tv[1] && (Zp(), Yv((() => !uv(cU[XU][tv[98]][tv[98]](), DU))) && (yp = yp === ME[tv[85]][tv[111]] ? ME[tv[85]][tv[111]] : ME[tv[85]].Fr), Yv((() => !uv(cU[XU][tv[98]](), DU))) && (yp = ME[tv[85]][tv[111]])), {
            flags: pU ? ME[tv[104]].Butto : tv[1],
            values: [
              [ME[tv[14]].PhysicsVersion, mp],
              [ME[tv[14]]["Inbuil" + tv[112] + tv[113]], wp],
              [ME[tv[14]]["AltCom" + tv[114]], Op],
              [ME[tv[14]]["ProbeUsedPro" + tv[80]], kp()]
            ]
          }
        }
      }
    };
    const kv = "[bloxd-wasm-client]";
    (0, dE.t)(xs.O), (0, qa.D)(dE.l);
    const ov = "bloxdWasmDownloadFailed",
      gv = ZE.e,
      mv = "boot",
      wv = "playSources",
      Ov = "wasmBuild",
      UA = "bloxd-wasm-playable-legacy",
      pA = 1048576,
      aA = 8 * pA,
      EA = 1006,
      cA = 1e3,
      XA = "You lost connection to the server.",
      dA = "general:lostConnection",
      HA = 1048576,
      sA = 5e3,
      hA = 100,
      DA = [2e3, 1e4, 3e4],
      vA = 3e4;
    let AA = null,
      nA = null,
      MA = !1,
      KA = !1,
      VA = !1,
      bA = null,
      CA = null,
      rA = null,
      TA = null,
      fA = null,
      WA = null,
      qA = null;
    const lA = new class {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = UU, this.soundOn = pU, this.now = aU, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(UU) {
        var pU;
        this.stopped || (null === (pU = this.player) || void 0 === pU || pU.preload(UU))
      }
      endSession() {
        var UU, pU;
        null === (UU = this.player) || void 0 === UU || UU.liftMuffle(), null === (pU = this.player) || void 0 === pU || pU.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var UU;
        null === (UU = this.player) || void 0 === UU || UU.freeSoundsAfterGame()
      }
      load(UU) {
        if (null !== this.player || this.stopped) return;
        this.player = UU, UU.setMaster(this.master, this.soundOn);
        const pU = this.now(),
          aU = this.local;
        this.local = [];
        for (const cU of aU)
          if (!(cU.stopped || !cU.loop && pU - cU.at >= 300)) try {
            this.start(cU, UU, pU)
          } catch (EU) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", EU)
          }
      }
      start(UU, pU, aU) {
        const {
          name: EU,
          pos: cU,
          ear: XU,
          maxHearDist: dU,
          refDistance: HU,
          loop: sU,
          fade: hU
        } = UU, DU = pU.playGame(EU, hE(UU, aU), cU, XU, dU, HU, sU);
        if (UU.sound = DU, 1 !== UU.rate && DU.rate(UU.rate), null !== UU.panner && DU.setPannerAttr(UU.panner), null !== UU.moved && DU.setPosition(UU.moved), null !== UU.muffle && DU.setMuffle(UU.muffle), null !== hU && aU - hU.at < hU.ms) {
          const pU = sE(this.master);
          pU > 0 ? DU.fade(0, UU.volume * pU, hU.at + hU.ms - aU) : DU.setRelativeVolume(UU.volume)
        }
      }
      onAudioEvent(UU, pU, aU, EU) {
        var cU, XU;
        return null === (cU = null === (XU = this.player) || void 0 === XU ? void 0 : XU.onAudioEvent(UU, pU, aU, EU)) || void 0 === cU || cU
      }
      applyListener(UU) {
        var pU;
        null === (pU = this.player) || void 0 === pU || pU.applyListener(UU)
      }
      playGame(UU, pU, aU, EU, cU, XU, dU) {
        if (this.stopped) return HE.c;
        if (this.player) return this.player.playGame(UU, pU, aU, EU, cU, XU, dU);
        const HU = this.now();
        this.local = this.local.filter((UU => !UU.stopped && (UU.loop || HU - UU.at < 300)));
        const sU = {
          name: UU,
          volume: sE(pU),
          fade: null,
          pos: aU && [aU[0], aU[1], aU[2]],
          ear: EU && [EU[0], EU[1], EU[2]],
          maxHearDist: cU,
          refDistance: XU,
          loop: dU,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: HU,
          stopped: !1,
          sound: null
        };
        this.local.push(sU);
        const hU = (UU, pU) => {
            const aU = this.now(),
              EU = hE(sU, aU);
            sU.volume = UU, sU.fade = pU > 0 && EU !== UU ? {
              from: EU,
              at: aU,
              ms: pU
            } : null
          },
          DU = {
            stop: () => {
              var UU;
              return sU.stopped = !0, null === (UU = sU.sound) || void 0 === UU || UU.stop(), DU
            },
            fade: (UU, pU, aU) => {
              if (sU.sound) return sU.sound.fade(UU, pU, aU), DU;
              const EU = sE(this.master);
              return hU(sE(EU > 0 ? pU / EU : pU > 0 ? sU.volume : 0), aU), DU
            },
            rate: UU => (sU.sound ? sU.sound.rate(UU) : sU.rate = UU, DU),
            getVolume: () => sU.sound ? sU.sound.getVolume() : sU.volume * sE(this.master),
            getRelativeVolume: () => sU.sound ? sU.sound.getRelativeVolume() : sU.volume,
            setRelativeVolume: UU => (sU.sound ? sU.sound.setRelativeVolume(UU) : (sU.volume = sE(UU), sU.fade = null), DU),
            fadeRelativeVolume: (UU, pU) => (sU.sound ? sU.sound.fadeRelativeVolume(UU, pU) : hU(sE(UU), pU), DU),
            setPannerAttr: UU => (sU.sound ? sU.sound.setPannerAttr(UU) : sU.panner = {
              ...UU
            }, DU),
            setPosition: UU => (sU.sound ? sU.sound.setPosition(UU) : sU.moved = [UU[0], UU[1], UU[2]], DU),
            setMuffle: UU => (sU.sound ? sU.sound.setMuffle(UU) : sU.muffle = UU, DU)
          };
        return DU
      }
      setMaster(UU, pU) {
        var aU;
        this.master = UU, this.soundOn = pU, null === (aU = this.player) || void 0 === aU || aU.setMaster(UU, pU)
      }
      stop() {
        var UU;
        this.stopped = !0, null === (UU = this.player) || void 0 === UU || UU.stopAll();
        for (const pU of this.local) pU.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, Va.d)(), !0);
    let RA = {
        wasm: "unknown",
        client: String(Sp.b)
      },
      FA = null,
      PA = !1,
      IA = null,
      ZA = () => {};

    function xA() {
      return new Promise((UU => {
        ZA = pU => {
          PA = !0, UU(pU)
        }
      }))
    }
    let zA = xA(),
      BA = () => {};
    const uA = new Promise((UU => {
      BA = UU
    }));
    let YA, NA = null,
      LA = null,
      GA = null,
      SA = null;
    const iA = function(UU) {
      let {
        load: pU,
        coreReady: aU,
        prestartWorldgen: EU,
        markLoaded: cU
      } = UU;
      const XU = new Set,
        dU = function(UU, aU) {
          let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return pU(UU).then((() => {
            EU() && cU({
              atMs: performance.now(),
              by: aU
            })
          }))
        };
      return {
        ahead: (UU, pU) => {
          const cU = dU(UU, "ahead", pU);
          XU.add(cU), cU.catch((() => {})).finally((() => {
            XU.delete(cU)
          })), aU().then((aU => {
            null !== aU && pU() && EU(UU)
          }))
        },
        forJoin: UU => {
          const pU = dU(UU, "join");
          return 0 === XU.size ? pU : pU.catch((() => dU(UU, "join")))
        }
      }
    }({
      load: UU => (0, Up.t)(lA, UU),
      coreReady: () => zA,
      prestartWorldgen: jA,
      markLoaded: KU.s
    });

    function jA(UU) {
      var pU;
      DD(UU) && (null === (pU = GA) || void 0 === pU || pU.prestart())
    }
    let eA = null,
      QA = null,
      tA = null,
      JA = null,
      yA = null,
      kA = null,
      oA = null,
      gA = null,
      mA = null,
      wA = null,
      OA = null,
      Un = null,
      pn = null,
      an = null,
      En = null,
      cn = null,
      Xn = !1,
      dn = null,
      Hn = null;

    function sn() {
      var UU;
      return mc.shaderPackPage.presetLabel(!0 === (null === (UU = dn) || void 0 === UU ? void 0 : UU.runsInJoinedGame()))
    }
    async function hn() {
      const UU = Hn;
      if (null !== UU) try {
        var pU, aU;
        await UU.ensure(null !== (pU = null === (aU = dn) || void 0 === aU ? void 0 : aU.joinedGlLook()) && void 0 !== pU ? pU : "classic")
      } catch (EU) {
        throw new Up.d(EU)
      }
    }
    const Dn = new Set,
      vn = new Set;

    function An(UU) {
      for (const pU of Dn) UU(pU);
      return vn.add(UU), () => {
        vn.delete(UU)
      }
    }

    function nn(UU) {
      if (!Dn.has(UU)) {
        Dn.add(UU);
        for (const aU of vn) try {
          aU(UU)
        } catch (pU) {
          console.error(`${kv} a startup listener threw`, pU)
        }
      }
    }

    function Mn(UU) {
      Xn = !0, UU.isStopped || nn("texturesIn")
    }
    let Kn = 1,
      Vn = -1 / 0;
    const bn = 1 << 25;
    let Cn = -1 / 0,
      rn = -1 / 0,
      Tn = -1 / 0,
      fn = -1 / 0,
      Wn = null,
      qn = !1,
      Rn = null,
      Fn = !1,
      Pn = !1,
      In = 0,
      Zn = 0,
      xn = null,
      zn = !1;
    const Bn = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let un = 0,
      Yn = 0,
      Nn = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        ud: 0
      },
      Ln = null,
      Gn = null,
      Sn = null,
      jn = null;
    const en = new WeakMap;
    let Qn = null,
      tn = null,
      Jn = !1,
      yn = null,
      kn = null,
      gn = null,
      mn = () => {},
      wn = null,
      On = null,
      UM = null,
      pM = 0;
    const aM = new Set;
    let EM = 0,
      cM = 0,
      XM = 0,
      dM = null,
      HM = null,
      sM = null,
      hM = null,
      DM = -1 / 0,
      vM = -1 / 0,
      AM = null;
    const nM = new Set;
    let MM = !1,
      KM = null;
    const VM = new Map,
      bM = new Set;
    let CM = !1,
      rM = null;
    const TM = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      fM = new class {
        constructor(UU) {
          this.sA = UU, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(UU, pU) {
          var aU;
          this.joinedAtMs = UU, this.packSinceMs = pU ? null !== (aU = this.packSinceMs) && void 0 !== aU ? aU : UU : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(UU) {
          this.lostAtMs = UU, this.marksPassed = SE.length
        }
        read(UU, pU, aU, EU, cU) {
          if (null !== this.lostAtMs) {
            if (null === EU || EU <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (UU <= 0) return null;
          if (this.last = {
              bytes: UU,
              atMs: aU,
              sunShadows: pU
            }, this.peakBytes = Math.max(this.peakBytes, UU), null === this.joinedAtMs || null === EU || aU - EU > 5e3) return null;
          const XU = tE(QE(this.joinedAtMs, aU));
          if (XU <= this.marksPassed) return null;
          this.marksPassed = XU;
          const dU = cU();
          return null !== dU && eE(dU, this.sA) ? {
            mib: kE(UU),
            state: this.state(dU, aU, yE)
          } : null
        }
        lossContext(UU, pU) {
          const {
            last: aU
          } = this;
          return {
            lossMemory: null === aU ? "none" : `${kE(aU.bytes)}:${kE(this.peakBytes)}:${Math.max(0,Math.round(pU-aU.atMs))}`,
            ...null === UU ? {} : {
              lossPlay: this.state(UU, pU)
            }
          }
        }
        state(UU, pU) {
          var aU, EU;
          let {
            backend: cU,
            device: XU,
            reach: dU,
            pixelN: HU,
            pixels: sU,
            samples: hU
          } = UU, DU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JE;
          const vU = UU => null === UU ? "none" : String(Math.min(bU.hb, DU(QE(UU, pU)))),
            AU = null === dU ? "pack_off" : "pack_on",
            nU = null !== (aU = null === (EU = this.last) || void 0 === EU ? void 0 : EU.sunShadows) && void 0 !== aU ? aU : null,
            MU = null === nU ? "sun_na" : nU ? "sun_on" : "sun_off";
          return `${cU}:${AU}:${[(0,GE.k)(dU),MU,XU,Math.min(99,(0,NE.E)(HU)),Math.min(99.9,sU/1e6).toFixed(1),hU,vU(this.joinedAtMs),vU(null===dU?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let WM = null,
      qM = null,
      lM = !1,
      RM = Object.assign((UU => (UU[0] !== Ih.d.Board && UU[0] !== Ih.d.Leaderboard || (lM = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      FM = () => {},
      PM = () => {},
      IM = null,
      ZM = null;
    const xM = new class {
      constructor(UU) {
        this.reached = UU, this.next = 1
      }
      observe(UU) {
        if (!(UU < this.next)) {
          for (; this.next <= UU;) this.next *= 2;
          this.reached(UU)
        }
      }
    }((UU => {
      console.warn(`${kv} chunk cancels from the server this session: ${UU}`)
    }));
    let zM = 1,
      BM = null,
      uM = null,
      YM = null,
      NM = null,
      LM = null,
      GM = null,
      SM = null,
      iM = null,
      jM = null,
      eM = !1,
      QM = !1,
      tM = 0;
    const JM = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(UU, pU) {
          let {
            activated: aU,
            joining: EU,
            joined: cU
          } = pU;
          if (null !== aU && aU !== this.join && (this.join = aU, this.marked = 0), null === this.join || (null === EU ? !cU : EU !== this.join)) return 0;
          const XU = UU & nX & ~this.marked;
          return this.marked |= XU, XU
        }
      },
      yM = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(UU, pU, aU) {
          UU !== this.join && (this.join = UU, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(pU), this.waitingSinceMs = aU ? pU : null
        }
        resumed(UU, pU) {
          this.join === UU && (this.join = pU)
        }
        hidden(UU) {
          this.endStretch(UU)
        }
        endStretch(UU) {
          null !== this.waitingSinceMs && (this.waitedMs += UU - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let kM = null,
      oM = !1,
      gM = null,
      mM = null,
      wM = null,
      OM = null;
    const UK = new sX.c(new hc.b),
      pK = new hX.b(new hc.b, {
        request: UU => requestAnimationFrame(UU),
        cancel: UU => {
          cancelAnimationFrame(UU)
        }
      }, (() => {
        cK && (document.removeEventListener("visibilitychange", nC), window.removeEventListener("pagehide", MC))
      })),
      aK = new class {
        constructor(UU) {
          this.stalled = UU, this.longest = null, this.onEntry = UU => {
            var pU, aU;
            const EU = UU;
            EU.blockingDuration >= EU.duration / 2 && EU.duration > (null !== (pU = null === (aU = this.longest) || void 0 === aU ? void 0 : aU.duration) && void 0 !== pU ? pU : 0) && (this.longest = EU)
          }, this.observer = (0, vX.g)("long-animation-frame", this.onEntry)
        }
        firstDrawn(UU) {
          if (null === this.observer) return;
          this.observer.takeRecords().forEach(this.onEntry), this.observer.disconnect(), this.observer = null;
          const pU = this.longest;
          if (this.longest = null, null === pU || pU.duration < 5e3 || pU.startTime + pU.duration > UU || document.hidden || performance.getEntriesByType("visibility-state").some((UU => "hidden" === UU.name))) return;
          const aU = new DX.j;
          for (const cU of pU.scripts) aU.add(cU, pU.startTime, UU);
          const EU = aU.blockers(pU.blockingDuration);
          this.stalled(pU.duration, `${(0,DX.D)(pU.duration)} ${(0,DX.s)(pU.duration,EU,0)}`, EU)
        }
      }(((UU, pU, aU) => {
        (0, Yc.reportPrePictureStall)(UU, pU, aU, RA)
      }));
    let EK = !1,
      cK = !1,
      XK = "",
      dK = null;
    const HK = new class {
      constructor(UU) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !UU
      }
      get watching() {
        return null !== this.game
      }
      joined(UU) {
        this.firstSeen ? UU !== this.game && (this.game = null) : null !== UU && (this.firstSeen = !0, this.game = UU)
      }
      frame(UU, pU) {
        const aU = this.game;
        return null === aU ? null : UU === aU ? (this.game = null, null) : AX(pU) ? (this.game = null, aU) : null
      }
    }(MX.f);
    let sK = null,
      hK = !1,
      DK = !1;
    const vK = new class {
        constructor(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ma.j;
          this.Ov = UU, this.hidden = pU, this.countdown = null, this.stuckJoins = 0, this.qA = null, this.restoringShown = !1, this.published = null
        }
        join(UU) {
          this.end(), this.countdown = new ma.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !UU()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var UU;
          null === (UU = this.countdown) || void 0 === UU || UU.stop(), this.countdown = null, this.show(null)
        }
        restoring(UU) {
          this.restoringShown = UU, this.show(this.qA)
        }
        show(UU) {
          this.qA = UU;
          const pU = this.restoringShown ? null : UU;
          pU !== this.published && (this.published = pU, this.Ov(pU))
        }
      }((UU => {
        sU.n.Ov(KU.f, UU)
      })),
      AK = new class {
        constructor(UU) {
          this.Ov = UU, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(UU, pU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            pU() && this.deviceLost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            pU() && (this.lossPending = !1)
          })))
        }
        frame(UU, pU, aU) {
          (0, la.e)(UU) && (this.lossPending = !1);
          const EU = aU - this.lastFrameMs;
          this.lastFrameMs = aU, this.lossPending && pU && (0, la.i)(UU) ? (null === this.undrawnSinceMs || EU > 1e3) && (this.undrawnSinceMs = aU) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && aU - this.undrawnSinceMs >= 2e3)
        }
        hold(UU) {
          this.held = UU, this.show(UU || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(UU) {
          UU !== this.shown && (this.shown = UU, this.Ov(UU))
        }
      }((UU => {
        sU.n.Ov(KU.k, UU), vK.restoring(UU)
      }));
    Ga.e.setGameInView(uC);
    const nK = new class {
        constructor(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = UU, this.now = pU, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(UU, pU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            pU() && this.contextLost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            pU() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(UU, pU) {
          (0, la.i)(UU) && pU && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(UU) {
          const pU = this.lastRestore;
          return null !== pU && UU - pU.atMs < 3e4 ? pU : null
        }
        contextRestored() {
          const UU = this.take();
          if (null === UU) this.lastRestore = null;
          else {
            var pU, aU;
            const EU = this.unheldRestore(UU.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (pU = null === EU || void 0 === EU ? void 0 : EU.firstLostAtMs) && void 0 !== pU ? pU : UU.lostAtMs,
              asked: null !== (aU = null === EU || void 0 === EU ? void 0 : EU.asked) && void 0 !== aU && aU || UU.asked
            };
            const cU = UU.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${cU}_${UU.delay}`, `WebGL2 context restored (${cU}, wasm${(0,Pa.k)()})`)
          }
        }
        gaveUp() {
          const UU = this.take();
          if (null !== UU) {
            var pU;
            const aU = this.unheldRestore(UU.lostAtMs),
              EU = null === aU ? UU.delay : (0, Fa.e)(this.now() - aU.firstLostAtMs),
              cU = UU.asked || null !== (pU = null === aU || void 0 === aU ? void 0 : aU.asked) && void 0 !== pU && pU ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${cU}_${EU}`, `WebGL2 context not restored: rejoining (wasm${(0,Pa.k)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const UU = this.lostAtMs;
          return null === UU ? null : (this.lostAtMs = null, {
            lostAtMs: UU,
            delay: (0, Fa.e)(this.now() - UU),
            asked: this.asked
          })
        }
      }(Yc.reportRenderRecovery),
      MK = new class {
        constructor(UU) {
          var pU, aU, EU, cU;
          this.deps = UU, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (pU = UU.storage) && void 0 !== pU ? pU : Na.j, this.now = null !== (aU = UU.now) && void 0 !== aU ? aU : performance.now.bind(performance), this.wallNow = null !== (EU = UU.wallNow) && void 0 !== EU ? EU : Date.now, this.setTimer = null !== (cU = UU.setTimer) && void 0 !== cU ? cU : (UU, pU) => {
            setTimeout(UU, pU)
          }
        }
        watch(UU, pU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            pU() && this.lost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const UU = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = UU, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = UU, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const UU = this.now(),
            pU = ++this.generation;
          this.setTimer((() => {
            pU === this.generation && this.end("restored", UU)
          }), 3e4)
        }
        reload(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (pU ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void UU();
          this.heldReload = UU, this.deps.hold(!0);
          const aU = ++this.generation,
            EU = () => this.lastLostAtMs + Ta.b + 5e3,
            cU = () => {
              this.setTimer(XU, Math.max(0, Math.min(5e3, EU() - this.now())))
            },
            XU = () => {
              aU === this.generation && (this.deps.probe() ? this.release("cleared_reload", UU) : this.now() >= EU() ? this.release("gave_up", UU) : cU())
            };
          cU()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const pU = (0, Ya.f)(this.storage);
          null !== pU && this.writeMarker(UU ? {
            lostAt: pU.lostAt
          } : {
            ...pU,
            leftAt: this.wallNow()
          })
        }
        release(UU, pU) {
          this.end(UU), pU()
        }
        end(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const aU = this.firstLostAtMs;
          if (this.clear(), null !== aU) {
            const {
              code: EU,
              message: cU
            } = (0, Ya.n)(UU, pU - aU);
            this.deps.report(EU, cU)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Ya.d)
        }
        writeMarker(UU) {
          this.storage.setItem(Ya.d, UU)
        }
      }({
        report: Yc.reportRenderRecovery,
        probe: () => La("rust_webgl1" === (0, xs.O)()),
        hold: UU => {
          AK.hold(UU)
        }
      });
    let KK = !1,
      VK = !0,
      bK = null,
      CK = null,
      rK = 0,
      TK = !1,
      fK = !1,
      WK = null,
      qK = null,
      lK = null,
      RK = !1,
      FK = null,
      PK = 0;

    function IK(UU) {
      var pU;
      const aU = new URLSearchParams(UU),
        EU = aU.get("game");
      return EU ? {
        game: EU,
        lobby: null !== (pU = aU.get("lobby")) && void 0 !== pU ? pU : null
      } : null
    }

    function ZK() {
      if (null === BM) return null;
      const {
        canvas: UU,
        element: pU,
        backend: aU
      } = BM, EU = {
        canvas: pU,
        renderer: XE.d[aU]
      };
      return UU === pU ? EU : {
        ...EU,
        contextEvents: UU,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: UU
      }
    }

    function xK() {
      return rA ??= Promise.all([aU.e(230), aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(294), aU.e(124), aU.e(319), aU.e(315), aU.e(293), aU.e(114), aU.e(60), aU.e(207), aU.e(353), aU.e(314), aU.e(85)]).then((() => aU(55653))).then((UU => (CA = UU, Object.assign(globalThis, {
        bloxdPreviewPage: UU.pagePreviews()
      }), UU)), (UU => {
        throw rA = null, UU
      })), rA
    }

    function zK() {
      return bA ??= Promise.all([aU.e(171), aU.e(83)]).then((() => aU(56583))).catch((UU => {
        throw bA = null, new Up.d(UU)
      })), bA
    }
    class BK {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(UU) {
        return null !== this.host ? UU(this.host) : xK().then((pU => (this.host ??= new pU.WasmPreviewHost(pU.pagePreviews()), UU(this.host))))
      }
      openMob(UU) {
        return this.open((pU => pU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((pU => pU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((pU => pU.openMobLineup(UU)))
      }
      openCharacter(UU, pU) {
        return this.open((aU => aU.openCharacter(UU, pU)))
      }
    }

    function uK() {
      VA || (VA = !0, vs.h.setHost(new BK), (0, ic.q)(), cs.g.setFollower(Fb), Object.assign(globalThis, {
        bloxdPreviews: vs.h
      }))
    }

    function YK() {
      xK().then((UU => {
        UU.pagePreviews().prefetch()
      }), (() => {}))
    }

    function NK() {
      let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (KA) return;
      KA = !0, KK = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), VK = !KK, console.info(`${kv} starting`), KK && !(0, Dc.f)(window.location.pathname) || vC(), MA || (MA = !0, (0, KU.Kb)(new aE(CV, PV, ZK)), (0, nU.q)(new EE), (0, KU.Gb)(new cE((() => performance.now() - Vn))), (0, KU.xb)()), KK && sU.n.subscribe("appManagerUpdated|gameState", bV), uK(), (0, Yc.setCrashScreen)(tC), (0, yH.j)(), (0, Ka.p)();
      let pU = null;
      try {
        pU = Qv("5vkep3z1h9c", (() => {
          var UU, pU;
          return null !== (UU = null === (pU = NA) || void 0 === pU ? void 0 : pU.ws) && void 0 !== UU ? UU : null
        }), UU, "joysludpwv")
      } catch (EU) {
        console.error(`${kv} probes`, EU)
      }
      const aU = KH();
      Ib(), KK || GK(), WK = pU, LK(pU, aU)
    }

    function LK(UU, pU) {
      bb(UU).then((UU => {
        var aU;
        (pU(RA), BA(null !== UU), null !== UU ? (lU = performance.now(), LU("ok"), pK.reach("core_ready", performance.now())) : (NU(), pK.done()), ZA(UU), null === UU) ? null === (aU = CA) || void 0 === aU || aU.pagePreviews().endSession(null === (0, Qp.l)()): nn("booted")
      }), (UU => {
        pU(RA), BA(!1), NU(), pK.done(), ZA(null), eC({
          site: mv,
          error: UU,
          header: null
        }, RA)
      }))
    }

    function GK() {
      const UU = IK(window.location.search);
      if (UU) return (0, ip.i)(UU.game) && Ib().request(), void QK(UU.game, UU.lobby);
      const pU = new URLSearchParams(window.location.search).get("ws");
      pU && zA.then((UU => {
        UU && eK(UU, pU)
      }))
    }

    function SK() {
      const UU = FA;
      null !== UU && xK().then((pU => {
        let {
          pageBuiltInAnimationPack: aU
        } = pU;
        aU().provide(UU)
      }), (UU => {
        console.warn(`${kv} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, UU)
      }))
    }
    const iK = new class {
      constructor(UU) {
        this.deps = UU, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(UU, pU) {
        return this.load(UU, pU, 0)
      }
      async load(UU, pU, aU) {
        var EU;
        const cU = ++this.latest,
          XU = this.deps.compiler;
        if (void 0 === pU || null === pU || "object" !== typeof pU || 0 === Object.keys(pU).length || null === XU) return this.drop(UU), !1;
        if ((null === (EU = this.held) || void 0 === EU ? void 0 : EU.module) === UU && (0, qE.pd)(this.held.files, pU)) return !1;
        try {
          const [aU, EU] = await Promise.all([XU(), this.deps.builtIns()]);
          if (cU !== this.latest) return !1;
          const dU = await aU(pU, PE, {
            builtIns: EU
          });
          if (cU !== this.latest) return !1;
          const HU = this.call(UU, dU);
          if (void 0 === HU) throw new FE("the compiled animations didn't read against the built-in pack");
          return this.held = {
            module: UU,
            files: pU
          }, IE(HU), !0
        } catch (HU) {
          var dU;
          if (cU !== this.latest) return !1;
          this.drop(UU), 0 === aU && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", HU);
          const EU = (null !== (dU = this.deps.retryAfterMs) && void 0 !== dU ? dU : RE)[aU];
          return void 0 === EU || HU instanceof FE || (0, lE.i)(UU) || setTimeout((() => {
            cU === this.latest && this.load(UU, pU, aU + 1)
          }), EU), !1
        }
      }
      call(UU, pU) {
        try {
          return UU.dL(pU)
        } catch (aU) {
          throw (0, lE.l)(UU, aU), aU
        }
      }
      clear(UU) {
        this.latest++, this.drop(UU)
      }
      drop(UU) {
        const pU = this.held;
        if (this.held = null, (null === pU || void 0 === pU ? void 0 : pU.module) === UU && !(0, lE.i)(UU)) try {
          this.call(UU, null)
        } catch {}
      }
    }({
      compiler: rE.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: UU
        } = await xK();
        return UU().whenSet()
      },
      warn: Pb
    });

    function jK(UU) {
      const pU = FA;
      null !== pU && iK.apply(pU, UU).then((pU => {
        pU && UU && console.info(`${kv} the texture pack's animations are in (${Object.keys(UU).length} files)`)
      }))
    }
    async function eK(UU, pU) {
      try {
        await (0, Up.m)(UU), yn = BV(new WebSocket(pU)), null !== yn && Xs.b.setGame(null), SK()
      } catch (aU) {
        console.error(`${kv} ?ws=${pU} did not attach`, aU)
      }
    }
    async function QK(UU, pU) {
      let EU = !1;
      await JK({
        matchmake: async () => {
          const {
            guestJoinTarget: cU,
            guestJoinWithPack: XU
          } = await aU.e(161).then((() => aU(56587)));
          return EU ? cU(UU, pU, xb()) : (EU = !0, XU(UU, pU, (pU => zb(UU, pU)), xb))
        },
        onFailure: UU => {
          (0, Yc.showJoinFailure)(UU, RA)
        },
        rejoin: TV,
        invalidateTrafficCode: fV
      })
    }

    function tK(UU, pU) {
      pK.done(), (0, Yc.reportPageJoinFailure)(UU, RA, pU)
    }
    async function JK(UU) {
      var pU;
      let {
        matchmake: aU,
        onFailure: cU,
        rejoin: XU,
        invalidateTrafficCode: dU,
        pageReady: HU,
        signal: sU
      } = UU;
      const hU = () => !0 === (null === sU || void 0 === sU ? void 0 : sU.aborted),
        DU = (0, sa.e)(sU),
        vU = IA;
      let AU;
      IA = null, null === (pU = FK) || void 0 === pU || pU.cancel();
      const nU = Xs.b.rejoinHold();
      tn = null, vC(), (0, Jc.g)();
      const MU = (0, ec.gb)("wasm", dr);
      let VU = !1,
        bU = performance.now();
      try {
        if (!await uA) return {
          kind: "stopped"
        };
        if (hU()) return {
          kind: "Fp"
        };
        zK().catch((() => {}));
        let UU = await aU();
        var CU, rU;
        if (bU = performance.now(), !hU()) Xr(null !== (CU = null === (rU = UU.target.session) || void 0 === rU ? void 0 : rU.gameNameWithVariation) && void 0 !== CU ? CU : null);
        const pU = () => performance.now() - UU.matchedAt <= UU.freshMs,
          EU = mK(UU.target).catch((() => {}));
        if (pU() && !hU() && (AU = new uH(UU.target, {
            signal: sU
          })), hU()) {
          if (RK) return {
            kind: "Fp"
          }
        } else jC();
        const cU = null !== vU && void 0 !== vU ? vU : performance.now();
        let dU = () => {};
        hU() || (dU = iU(PA, tp.k), null === sU || void 0 === sU || sU.addEventListener("abort", dU, {
          once: !0
        }));
        const nU = await OK(zA, DU).catch((UU => {
          throw IA = cU, UU
        }));
        if (dU(), null === sU || void 0 === sU || sU.removeEventListener("abort", dU), null === nU) return {
          kind: "stopped"
        };
        var TU;
        if (jU(cU), hU() || (null !== qU && null !== lU ? (0, KU.kb)("wasm_core_ready", lU) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), UU.target.session && jA(UU.target.session.gameNameWithVariation)), await OK(EU, DU), !pU() && !hU()) null === (TU = AU) || void 0 === TU || TU.rematched(), UU = await aU(), bU = performance.now();
        if (hU()) return {
          kind: "Fp"
        };
        const MU = await kK(UU.target, {
          signal: sU,
          rejoin: XU(UU.target),
          early: AU,
          pageReady: HU
        });
        return VU = !0, {
          kind: "joined",
          game: MU
        }
      } catch (WU) {
        if (WU instanceof DOMException && "AbortError" === WU.name || hU()) return {
          kind: "Fp"
        };
        if (fK) return {
          kind: "stopped"
        };
        if (MM && (MM = !1, await dU().catch((UU => {
            console.warn(`${kv} the cached traffic code could not be dropped`, UU)
          }))), !RK && null === await zA) return {
          kind: "stopped"
        };
        if (WU instanceof vp.d) return cU(WU, performance.now() - bU), {
          kind: "failed",
          error: WU,
          reloading: !1
        };
        const UU = WU instanceof ap.d && WU.code === EU.c.outdatedVersion.code,
          pU = () => null === jn,
          aU = await Rr({
            site: Yc.JOIN_SITE,
            error: WU,
            outdated: UU
          }, (() => {
            cU(WU, performance.now() - bU)
          }), {
            stillWanted: pU
          });
        return {
          kind: "failed",
          error: WU,
          reloading: aU
        }
      } finally {
        var fU;
        VU || MU.end(), Xs.b.releaseHold(nU);
        const UU = null === (fU = AU) || void 0 === fU ? void 0 : fU.release();
        UU && (0, Yc.reportUnusedSeat)(UU, RA)
      }
    }

    function yK(UU) {
      return UU ? Ic(UU, Mp.e.get("clientEscMenuOptions").enableLighting) : void 0
    }
    async function kK(UU) {
      var pU, aU, EU;
      let {
        signal: cU,
        rejoin: XU = null,
        early: dU,
        pageReady: HU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (null !== cU && void 0 !== cU && cU.aborted) throw new DOMException("the join was left", "AbortError");
      const sU = (hU = HM, DU = performance.now(), null !== hU && DU - hU < hH);
      var hU, DU;
      HM = null;
      const vU = new AbortController,
        AU = null !== (pU = null === (aU = UU.session) || void 0 === aU ? void 0 : aU.gameNameWithVariation) && void 0 !== pU ? pU : null;
      Xr(AU), EV({
        controller: vU,
        game: AU
      }), sM = null, null === (EU = AM) || void 0 === EU || EU.abort(), AM = null, MM = !1, KM = null, VM.clear();
      const nU = () => {
        (0, va.i)(vU, (0, va.f)(cU))
      };
      null === cU || void 0 === cU || cU.addEventListener("abort", nU, {
        once: !0
      }), jC();
      try {
        var MU, VU, bU, CU, rU, TU, fU, WU;
        const pU = await zA;
        if (null === pU || pU.isStopped || fK) throw new Error("no core is running to join a game with");
        const aU = (0, bH.e)(null !== (MU = null === (VU = UU.session) || void 0 === VU ? void 0 : VU.gameNameWithVariation) && void 0 !== MU ? MU : null);
        let EU = yK(null !== (bU = null === dU || void 0 === dU ? void 0 : dU.answered()) && void 0 !== bU ? bU : null);
        if (pU.warmBeforeJoin(aU, rH.c.Play, EU), UU.session && null !== dn) {
          const pU = await OK(dn.join(UU.session.gameNameWithVariation), vU.signal);
          if ((0, JX.m)("webgpuloss")) {
            const aU = UU.session.gameNameWithVariation,
              EU = dn.couldntRunInJoinedGame();
            (0, zh.d)((UU => UU.noteWasmJoin(aU, pU, EU)))
          }
          if (null !== pU) throw new vp.d(pU)
        } else null !== dn && await OK(dn.joinWithoutGame(), vU.signal);
        pU.setAmbient((lU = sn(), EX({
          flagOn: (0, wc.h)(),
          forced: (0, wc.i)(),
          gpuOff: (0, Oc.e)(),
          mobile: "undefined" !== typeof window && (0, tc.isMobile)(),
          preset: lU,
          debug: (0, wc.f)(),
          tier: (0, wc.l)(),
          armB: (0, wc.b)()
        }))), Ec(sn());
        const [, , , {
          joinRoom: cU
        }] = await OK((0, Xa.e)(Promise.all([(0, Up.m)(pU), mK(UU), null === HU || void 0 === HU ? void 0 : HU(), zK(), hn()]), vU.signal), vU.signal);
        (0, KU.kb)("wasm_join_ready", performance.now());
        const hU = UU.session,
          DU = hU ? {
            ...lV,
            attachSocket: pU => {
              const aU = BV(pU, UU.endpoint);
              var EU;
              null !== aU && (kn = {
                conn: aU,
                info: hU
              }, null === (EU = gn) || void 0 === EU || EU(hU.playerDbId));
              return aU
            }
          } : lV,
          AU = (0, Xa.f)(vU.signal),
          nU = {
            ...DU,
            attachSocket: UU => (AU(), DU.attachSocket(UU)),
            seatTaken: UU => {
              const cU = yK(UU);
              Qn === vU && cU !== EU && (EU = cU, pU.warmBeforeJoin(aU, rH.c.Play, cU))
            }
          },
          qU = await cU(nU, UU, {
            signal: vU.signal,
            early: dU
          }).finally(AU).catch((UU => {
            throw oK(UU)
          }));
        if (Qn !== vU) throw qU.leave(), new DOMException("the join was left", "AbortError");
        DV(qU), (0, hs.c)().join(), null === (CU = eA) || void 0 === CU || CU.newGame();
        const RU = lH(UU, qU.seat.sessionId);
        en.set(qU, RU), xH(RU);
        const FU = performance.now(),
          PU = {
            conn: qU.conn,
            rejoin: XU,
            game: null !== (rU = null === (TU = UU.session) || void 0 === TU ? void 0 : TU.gameNameWithVariation) && void 0 !== rU ? rU : "",
            joinedAt: FU,
            rejoinedAt: sU ? FU : null,
            overflow: null
          };
        wn = PU, eV(qU, UU.endpoint), performance.mark(ph.f), null === (fU = LM) || void 0 === fU || fU.joined(), null === (WU = GM) || void 0 === WU || WU.joined(), (0, KU.kb)("wasm_joined", FU), pK.reach("joined", FU), pU.warmBeforeJoin(new Uint32Array, rH.c.Joined), setTimeout((() => {
          jn === qU && (0, KU.w)()
        }), 0), SK(), console.info(`${kv} joined ${UU.roomName} as ${qU.seat.sessionId} at ${Math.round(performance.now())} ms`);
        const IU = sM;
        sM = null, null !== IU && KV(PU, IU.mask, IU.frames);
        const ZU = VM.get(qU.conn);
        return VM.clear(), void 0 !== ZU && (DV(null), WV(qU.conn, ZU.code, ZU.reason)), qU
      } finally {
        var qU;
        null === cU || void 0 === cU || cU.removeEventListener("abort", nU), Qn === vU && hV(jn, null), (null === (qU = hM) || void 0 === qU ? void 0 : qU.join) === vU && (hM = null)
      }
      var lU
    }

    function oK(UU) {
      if (!(UU instanceof ap.d)) return UU;
      if ("roomError" === UU.stage && null !== KM) return gK(new ap.d(UU.message, UU.stage, UU.code, KM), UU);
      const pU = "closed" === UU.stage && null !== hM ? VM.get(hM.conn) : void 0;
      return void 0 === pU ? UU : gK(new ap.d(UU.message, UU.stage, pU.code, null, UU.socketOpened), UU)
    }

    function gK(UU, pU) {
      return UU.stack = pU.stack, UU
    }

    function mK(UU) {
      return UU.session ? iA.forJoin(UU.session.gameNameWithVariation) : Promise.resolve()
    }

    function wK(UU, pU) {
      iA.ahead(UU, pU)
    }

    function OK(UU, pU) {
      return (0, va.w)(pU), new Promise(((aU, EU) => {
        const cU = () => {
          EU((0, va.f)(pU))
        };
        pU.addEventListener("abort", cU, {
          once: !0
        }), UU.then((UU => {
          pU.removeEventListener("abort", cU), aU(UU)
        }), (UU => {
          pU.removeEventListener("abort", cU), EU(UU)
        }))
      }))
    }

    function UV() {
      var UU, pU;
      return null !== (UU = null === (pU = dn) || void 0 === pU ? void 0 : pU.runsInJoinedGame()) && void 0 !== UU && UU
    }

    function pV() {
      var UU, pU;
      return null !== (UU = null === (pU = dn) || void 0 === pU ? void 0 : pU.couldntRunInJoinedGame()) && void 0 !== UU ? UU : null
    }

    function aV() {
      EV(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function EV(UU) {
      var pU, aU, EU;
      let cU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var XU;
      (null !== jn && sV(), XC(null === UU ? "left" : "replaced"), null === UU && pK.done(), null === (pU = GM) || void 0 === pU || pU.left(), JV(), null === NA || NA.left) || (NA.left = !0, null === (XU = (0, Up.j)()) || void 0 === XU || XU.socketLeft(), (0, nU.s)({
        websocketUrl: null
      }));
      Qn && (0, va.i)(Qn, new DOMException("the join was left", "AbortError")), AV(null !== UU), null === (aU = dn) || void 0 === aU || aU.leave();
      const dU = jn;
      null !== UU && Xs.b.setGame(UU.game), hV(null, null !== (EU = null === UU || void 0 === UU ? void 0 : UU.controller) && void 0 !== EU ? EU : null), (0, hs.c)().leave(cU), null === dU || void 0 === dU || dU.leave(), null === UU && (dV = !0, HV()), vV(0), (0, Ea.g)()
    }

    function cV() {
      return null !== TA && 0 !== (TA.headerWord(KE.mb.LoadSteps) & KE.Eb.PlayerBound) && IC() && !AK.isShown()
    }

    function XV() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const pU = performance.now();
      return (0, Kc.p)(UU, pU - DM, pU - vM)
    }
    let dV = !1;

    function HV() {
      const UU = TA;
      !dV || Pn || VK || (dV = !1, fK || null === UU || UU.isStopped || UU.releaseLeftGame())
    }

    function sV() {
      if (null !== uM) try {
        uM.joinedGameChanging()
      } catch (UU) {
        eb(UU)
      }
    }

    function hV(UU, pU) {
      var aU, EU, cU;
      if (null !== pU && pU !== Qn && (DK = document.hidden), null === UU) vK.end(), fM.left();
      else if (null === jn) {
        var XU;
        vK.join(cV), fM.joined(performance.now(), !0 === (null === (XU = dn) || void 0 === XU ? void 0 : XU.runsInJoinedGame()))
      }
      UU !== jn && (sV(), null !== jn && dK !== UU && (jb(), null === (EU = OM) || void 0 === EU || EU.left(), OM = null));
      (jn = UU, Qn = pU, null === (aU = wA) || void 0 === aU || aU.setPlaying(null !== jn || null !== Qn), null !== jn || null !== Qn) && (null === (cU = oA) || void 0 === cU || cU.wake());
      HK.joined(UU), null === jn && null === Qn || (dV = !1), null === jn && null === Qn && Xs.b.setGame(void 0)
    }

    function DV(UU) {
      hV(UU, Qn)
    }

    function vV(UU) {
      const pU = TA;
      return null !== AA && !fK && null !== pU && !pU.isStopped && (!!AA(ap.k, 0, (0, ap.A)(UU)) && (zn = !0, 0 === UU || Pn || wb(pU, !1, "all"), !0))
    }

    function AV() {
      var UU, pU;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, ec.h)();
      const aU = null !== (UU = null === (pU = wn) || void 0 === pU ? void 0 : pU.overflow) && void 0 !== UU ? UU : null;
      wn = null, null !== aU && (0, Yc.reportEventOverflow)(aU, RA)
    }

    function nV() {
      null !== jn || null !== Qn ? aV(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : uV()
    }

    function MV(UU, pU) {
      console.warn(`${kv} the event buffer refused records in ${pU} frames (categories ${UU})`), fK || (null !== wn ? KV(wn, UU, pU) : null !== Qn && VV(Qn, UU, pU))
    }

    function KV(UU, pU, aU) {
      const EU = UU.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      EU.frames += aU, EU.acks++, EU.mask |= pU;
      const cU = vH(pU, UU, performance.now());
      "none" !== cU && queueMicrotask((() => {
        if (wn !== UU) return;
        const pU = "rejoin" === cU && XV();
        EU.outcome = pU ? "rejoined" : "failed", qV(nH(null !== UU.rejoin, pU), UU.rejoin, pU), aV(), pU && (HM = performance.now())
      }))
    }

    function VV(UU, pU, aU) {
      var EU;
      const cU = AH((null === (EU = hM) || void 0 === EU ? void 0 : EU.join) === UU ? hM : null, pU);
      "keep" === cU ? sM = {
        mask: pU,
        frames: aU
      } : "fail" === cU && (0, va.i)(UU, new Error("the join's net session was lost to an event overflow"))
    }

    function bV() {
      KK && YH({
        mesh: eA,
        worldgen: GA,
        modelPool: OA
      }, Mp.e.get("gameState"))
    }

    function CV(UU) {
      var pU;
      (VK = UU, UU) && (null === (pU = oA) || void 0 === pU || pU.wake());
      bK && rV(bK, UU), HV()
    }

    function rV(UU, pU) {
      UU.style.visibility = pU ? "visible" : "hidden"
    }

    function TV(UU) {
      var pU;
      const aU = UU.roomName,
        EU = null !== (pU = UU.joinOptions.lobbyName) && void 0 !== pU ? pU : null;
      return () => {
        QK(aU, EU)
      }
    }

    function fV() {
      return aU.e(161).then((() => aU(56587))).then((UU => {
        let {
          invalidateGuestTrafficCode: pU
        } = UU;
        return pU()
      })).catch((UU => {
        console.warn(`${kv} the cached traffic code could not be dropped`, UU)
      }))
    }

    function WV(UU, pU, aU) {
      var cU, XU, dU;
      let HU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (fK) return;
      if ((null === (cU = wn) || void 0 === cU ? void 0 : cU.conn) !== UU) return void(null !== Qn && VM.set(UU, {
        code: pU,
        reason: aU
      }));
      XC("lost");
      const sU = (null === (XU = dK) || void 0 === XU ? void 0 : XU.conn) !== UU,
        {
          rejoin: hU,
          game: DU,
          joinedAt: vU
        } = wn;
      AV(), tV();
      const AU = (0, OU.e)(pU, (0, WH.e)(UU));
      if (console.info(`${kv} the game's connection closed with code ${pU} (${null!==(dU=AU.name)&&void 0!==dU?dU:"unrecognised"})`), pU === EU.c.gameOrPluginKick.code || HU || (0, Yc.reportDisconnect)(AU, RA, {
          closeReason: aU,
          sinceJoinedMs: performance.now() - vU,
          game: DU
        }), AU.requiresRefresh) {
        const UU = "outdatedVersion" === AU.name,
          aU = new Error(`the game's connection closed with code ${pU}`),
          EU = () => null === wn && null === Qn;
        return void Rr({
          site: Yc.JOIN_SITE,
          error: aU,
          outdated: UU
        }, (() => {
          EU() && qV(AU, null, !1)
        }), {
          stillWanted: EU
        })
      }
      const nU = AU.canReconnect ? hU : null,
        MU = null !== nU && (AU.automaticallyReconnect || sU && DK && "inactivity" === AU.name) && XV(pU);
      qV(AU, nU, MU)
    }

    function qV(UU, pU, aU) {
      var cU;
      let XU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (TK) return;
      Xs.b.unwantedLeave(aU && null !== pU && 0 === nM.size), null === (cU = AM) || void 0 === cU || cU.abort();
      const dU = new AbortController;
      AM = dU;
      const HU = null === pU ? null : () => {
        dU.signal.aborted || (dU.abort(), pU())
      };
      if (aU && null !== HU) {
        const pU = UU.code === EU.c.roomOutOfMemory.code;
        DM = performance.now(), pU && (vM = DM);
        const aU = new ma.b(Kc.e, (() => {
          DM = performance.now(), pU && (vM = DM), HU()
        }));
        dU.signal.addEventListener("abort", (() => {
          aU.stop()
        }))
      }
      const sU = {
        code: UU.code,
        name: UU.name,
        reason: UU.reason,
        reasonKey: XU.reasonKey,
        reconnect: HU,
        reconnecting: aU,
        requiresRefresh: UU.requiresRefresh,
        canPlayAgain: XU.canPlayAgain
      };
      if (nM.size > 0)
        for (const EU of [...nM]) try {
          EU(sU)
        } catch (hU) {
          console.error(`${kv} an unwanted-leave listener threw`, hU)
        } else Lp((0, Fp.m)(UU, null !== HU, aU), dU.signal).then((pU => {
          pU && (null !== HU ? HU() : UU.requiresRefresh && (0, Ap.j)())
        }))
    }
    const lV = {
      attachSocket: UU => BV(UU),
      onConnection: UU => (bM.add(UU), () => {
        bM.delete(UU)
      }),
      sendRaw: (UU, pU) => {
        const aU = NA;
        return null !== aU && aU.conn === UU && zC(aU, pU)
      },
      leaveRoom: vV,
      closeSocket: UU => {
        var pU;
        (null === (pU = NA) || void 0 === pU ? void 0 : pU.conn) === UU && uV()
      },
      flushNet: YV
    };

    function RV(UU) {
      zA.then((pU => {
        null === pU || pU.isStopped || fK ? console.warn(`${kv} the play sources threw as they attached, after the client stopped`, UU) : eC({
          site: wv,
          error: UU,
          header: null
        }, RA)
      }))
    }

    function FV(UU) {
      var pU;
      let {
        aux: aU,
        payload: EU
      } = UU;
      null === (pU = TA) || void 0 === pU || pU.queueOptions(aU, EU)
    }

    function PV(UU, pU) {
      FV(Uh(UU, pU))
    }

    function IV(UU) {
      var pU;
      Ln = UU, null === (pU = TA) || void 0 === pU || pU.setUiPrefs(UU)
    }

    function ZV(UU, pU) {
      lA.setMaster(UU, pU)
    }

    function xV(UU) {
      var pU;
      Gn = UU, null === (pU = TA) || void 0 === pU || pU.setEnvPrefs(UU)
    }

    function zV(UU) {
      var pU;
      Sn = UU, null === (pU = TA) || void 0 === pU || pU.setLookPrefs(UU)
    }

    function BV(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(UU.url).origin,
        EU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (UU.readyState === WebSocket.CLOSING || UU.readyState === WebSocket.CLOSED) return console.warn(`${kv} a closing or closed socket can't be attached`), null;
      const cU = TA;
      if (!cU || cU.isStopped) return console.warn(`${kv} no core is running to attach a socket to`), UU.close(), null;
      if (null === (0, Up.j)()) return console.warn(`${kv} the game has not started to attach a socket to`), UU.close(), null;
      if (Kn > ME.Q) return console.warn(`${kv} this core has attached all the sockets it can; reload to play on`), UU.close(), null;
      if (zn && !Pn && (wb(cU, !1, "all"), cU.isStopped || fK)) return UU.close(), null;
      uV();
      const XU = Kn++;
      if (!cb(cU, "open", XU, EU ? ME.wc.Resume : 0)) return UU.close(), null;
      EU || (Nn = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        ud: cU.headerWord(KE.mb.PingSent)
      }, aa.e.reset()), hM = null === Qn ? null : {
        join: Qn,
        conn: XU,
        activated: !1
      }, UU.binaryType = "arraybuffer";
      const dU = new Fc((() => {
          iV(cU, HU, dU)
        })),
        HU = {
          ws: UU,
          conn: XU,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: EU,
          token: null,
          detach: () => {
            dU.dispose(), UU.removeEventListener("message", sU), UU.removeEventListener("open", hU), UU.removeEventListener("close", DU)
          }
        },
        sU = UU => {
          if (UU.data instanceof ArrayBuffer) {
            var pU, aU;
            const sU = new Uint8Array(UU.data);
            var EU;
            if (dU.heard(), (null === (pU = wn) || void 0 === pU ? void 0 : pU.conn) === XU) null === (EU = On) || void 0 === EU || EU.route.onHeard(dU.heardForMs);
            Nn.lastMessageAt = performance.now(), Nn.bytes += sU.byteLength, HU.token = null !== (aU = (0, Pc.i)(sU)) && void 0 !== aU ? aU : HU.token, rr(cU, XU, sU)
          }
        },
        hU = () => {
          EU || (0, KU.kb)("wasm_socket_open", performance.now());
          for (const pU of HU.pending.splice(0)) UU.send(pU);
          HU.pendingBytes = 0
        },
        DU = UU => {
          if (NA === HU && cU.rings.net.cursor > 0 && wb(cU, !1, "all"), NA === HU) {
            if (HU.detach(), NA = null, LV(cU, HU, UU.code, UU.reason) || NV(cU, HU)) return;
            cb(cU, "close", XU), jV(XU, HU.left), WV(XU, UU.code, UU.reason)
          }
        };
      return UU.addEventListener("message", sU), UU.addEventListener("open", hU), UU.addEventListener("close", DU), NA = HU, null === (pU = (0, Up.j)()) || void 0 === pU || pU.socketAttached(XU), (0, nU.s)({
        websocketUrl: aU
      }), XU
    }

    function uV() {
      const UU = NA;
      if (!UU) return;
      const pU = TA,
        aU = UU.resume;
      aU && (YV(), NA !== UU) || (NA = null, UU.detach(), UU.ws.close(), null !== pU && (NV(pU, UU) || aU && LV(pU, UU, cA)) || (null !== pU && cb(pU, "close", UU.conn), jV(UU.conn, UU.left)))
    }

    function YV() {
      const UU = TA;
      null !== UU && !UU.isStopped && !fK && !Pn && UU.rings.net.cursor > 0 && wb(UU, !1, "all")
    }

    function NV(UU, pU) {
      var aU;
      if (!pU.resume) return !1;
      const EU = On;
      return null !== EU && null !== pU.token && "" !== pU.token && (EU.pendingHold = {
        conn: pU.conn,
        token: `${EU.roomId}:${pU.token}`,
        silent: !1
      }), cb(UU, "close", pU.conn), null === (aU = (0, Up.j)()) || void 0 === aU || aU.socketDetached(pU.conn), !0
    }

    function LV(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const XU = SV(pU, aU);
      if (null === XU) return !1;
      const {
        held: dU,
        token: HU,
        game: sU,
        joinedAt: hU
      } = XU;
      if (!cb(UU, "close", pU.conn, ME.W.Held)) return !0;
      console.warn(`${kv} the game's connection ${cU?"went silent":`dropped with code ${aU}`}, holding it`);
      const DU = {
        closeReason: EU,
        sinceJoinedMs: performance.now() - hU,
        game: sU
      };
      return (0, Yc.reportDisconnect)((0, OU.e)(aU), RA, DU, cU ? "silent" : void 0), dU.heldConn = pU.conn, dU.dropCode = aU, dU.pendingHold = {
        conn: pU.conn,
        token: `${dU.roomId}:${HU}`,
        silent: cU
      }, Pn || wb(UU, !1, "all"), !0
    }

    function GV(UU) {
      var pU;
      const aU = On,
        EU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.pendingHold) && void 0 !== pU ? pU : null;
      if (null !== aU && null !== EU && EU.conn === UU) return aU.pendingHold = null, aU.heldConn = UU, XM = 0, console.warn(`${kv} the core holds the game, reconnecting`), aU.route.onDropped(EU.silent), void aU.resume.onDropped(EU.token);
      if (UU === XM) {
        XM = 0;
        const pU = TA;
        null === pU || pU.isStopped || (console.info(`${kv} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), cb(pU, "close", UU))
      }
    }

    function SV(UU, pU) {
      const aU = On,
        cU = wn,
        XU = UU.token;
      return null === aU || null === cU || fK || UU.left || cU.conn !== UU.conn || null === XU || "" === XU ? null : (0, EU.g)(pU) && aU.resume.canHoldSeat() ? {
        held: aU,
        token: XU,
        game: cU.game,
        joinedAt: cU.joinedAt
      } : null
    }

    function iV(UU, pU, aU) {
      const EU = NA !== pU || UU.isStopped ? null : SV(pU, EA);
      null !== EU && (EU.held.route.onSilent(aU), pU.detach(), NA = null, LV(UU, pU, EA, "", !0), pU.ws.close())
    }

    function jV(UU, pU) {
      var aU;
      null === (aU = (0, Up.j)()) || void 0 === aU || aU.closeGame(UU), (0, gs.e)().close(UU), pU || (0, nU.s)({
        websocketUrl: null
      })
    }

    function eV(UU, pU) {
      tV();
      const aU = {
        route: new ch(pU, zK),
        roomId: UU.seat.room.roomId,
        heldConn: 0,
        dropCode: 0,
        pendingHold: null,
        resume: new Rc({
          reconnect: (UU, pU, EU, cU) => wV(aU, UU, pU, EU, cU),
          releaseSeat: UU => {
            oV(aU, UU)
          },
          isLive: () => On === aU && null !== wn && !fK,
          vI: UU => {
            dM = UU, QV()
          },
          onReconnected: UU => {
            ab(UU, aU.route.endpoint)
          },
          onLanded: () => {
            aU.route.onDropEnded("back")
          },
          onGaveUp: (UU, pU) => {
            Eb(aU, UU, pU)
          }
        })
      };
      On = aU, null !== UM && UM.conn === UU.conn && aU.resume.onInitialInfo(UM)
    }

    function QV() {
      const UU = dM;
      if (null === UU) return;
      const pU = (0, Up.j)();
      fK || null === pU || pU.vI(UU) ? dM = null : performance.now() - Bn.pause >= sA && (Bn.pause = performance.now(), console.warn(`${kv} the cmd ring had no room for SetPaused(${UU}): written before the next frame`))
    }

    function tV() {
      const UU = On;
      On = null, null === UU || void 0 === UU || UU.resume.dispose()
    }

    function JV() {
      null !== On && yV(On, "left")
    }

    function yV(UU, pU) {
      var aU, EU;
      const {
        heldConn: cU
      } = UU, XU = UU.resume.resumingConn;
      UU.heldConn = 0, UU.pendingHold = null, On === UU && (On = null), UU.route.onDropEnded("left" === pU ? "left" : "lost"), "left" === pU ? UU.resume.leave() : UU.resume.dispose(), 0 === XM || (null === (aU = NA) || void 0 === aU ? void 0 : aU.conn) !== XM || "left" === pU && (null === (EU = jn) || void 0 === EU ? void 0 : EU.conn) === XM || pb(XM), "gaveUp" === pU && 0 !== XU && pb(XU), 0 !== cU && "refused" !== pU && (console.info(`${kv} the game held through its drop ${"left"===pU?"was left":"is given up"}`), null === TA || TA.isStopped || cb(TA, "close", cU), jV(cU, !1))
    }

    function kV(UU, pU) {
      const aU = pU.indexOf(":");
      return {
        roomId: aU < 0 ? UU.roomId : pU.slice(0, aU),
        roomToken: pU.slice(aU + 1)
      }
    }
    async function oV(UU, pU) {
      const {
        roomId: aU,
        roomToken: EU
      } = kV(UU, pU);
      try {
        const {
          leaveHeldSeat: pU
        } = await zK();
        await pU(UU.route.endpoint, aU, EU)
      } catch (cU) {
        console.warn(`${kv} the held seat of a game left while it reconnected couldn't be released`, cU)
      }
    }

    function gV(UU) {
      (0, CU.logClientMeasurement)("join_preload", UU, {
        client: "wasm"
      })
    }

    function mV(UU) {
      var pU;
      UM = UU;
      const aU = UU.replayOffer && cM !== UU.conn;
      EM = aU ? UU.conn : 0, pM = aU || aM.has(UU.conn) ? 0 : UU.conn, eU.admitted(), UU.conn === XM && (XM = 0);
      const EU = On;
      null !== EU && (null === (pU = wn) || void 0 === pU ? void 0 : pU.conn) === UU.conn && EU.resume.onInitialInfo(UU)
    }
    async function wV(UU, pU, aU, EU, cU) {
      const {
        roomId: XU,
        roomToken: dU
      } = kV(UU, pU);
      if (null === TA || TA.isStopped || fK) throw new Error("no core is running to resume the game on");
      const [{
        resumeRoom: HU
      }, sU] = await OK(Promise.all([zK(), UU.route.next(aU)]), aU), {
        endpoint: hU,
        asked: DU,
        sharesConnection: vU,
        maybeSlow: AU
      } = sU;
      DU && cU();
      const nU = {
        ...lV,
        attachSocket: pU => On !== UU || 0 === UU.heldConn ? (pU.close(), null) : BV(pU, hU, !0)
      };
      try {
        const pU = await HU(nU, hU, XU, dU, {
          signal: aU,
          onAttached: () => {
            EU(AU)
          },
          sharesQuestionConnection: vU
        });
        return UU.route.onSeatTaken(hU), pU
      } catch (MU) {
        throw UU.route.onAttemptFailed(hU, MU), MU
      }
    }

    function OV(UU) {
      var pU, aU;
      XM = UU;
      const EU = On;
      if (null === EU || 0 === EU.heldConn || (null === (pU = NA) || void 0 === pU ? void 0 : pU.conn) !== UU || !NA.resume || null === wn) return;
      console.info(`${kv} the game resumed on conn ${UU}, waiting for its InitialInfo`);
      const cU = EU.heldConn;
      EU.heldConn = 0, NA.resume = !1, wn.conn = UU, (null === (aU = kn) || void 0 === aU ? void 0 : aU.conn) === cU && (kn = {
        conn: UU,
        info: kn.info
      }), aa.e.apply({
        shopInfo: null,
        _shopVersion: jp.c
      })
    }

    function Ub(UU) {
      const pU = UU.heldConn,
        aU = UU.dropCode;
      yV(UU, "refused"), console.info(`${kv} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
        jV(pU, !1), WV(pU, aU, "", !0)
      }))
    }

    function pb(UU) {
      var pU;
      const aU = NA;
      (null === aU || void 0 === aU ? void 0 : aU.conn) === UU && (aU.left = !0, null === (pU = (0, Up.j)()) || void 0 === pU || pU.socketLeft(), (0, nU.s)({
        websocketUrl: null
      }), vV(UU) ? setTimeout((() => {
        NA === aU && uV()
      }), ap.g) : uV())
    }

    function ab(UU, pU) {
      const aU = jn;
      if (null !== aU && aU !== UU) {
        const EU = en.get(aU);
        void 0 !== EU && en.set(UU, {
          ...EU,
          endpoint: pU
        }), dK === aU && (dK = UU), ka(aU, UU), yM.resumed(aU, UU), aU.detach()
      }
      DV(UU)
    }

    function Eb(UU, pU, aU) {
      var EU, cU;
      console.warn(`${kv} gave up reconnecting (${aU.reason}, ${aU.attempts} attempts)`, aU.lastError), (0, Yc.reportReconnectGaveUp)(aU, RA);
      const XU = null !== (EU = null === (cU = wn) || void 0 === cU ? void 0 : cU.rejoin) && void 0 !== EU ? EU : null;
      yV(UU, "gaveUp"), AV();
      qV({
        code: UU.dropCode,
        name: null,
        reason: XA,
        canReconnect: !pU,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      }, pU ? null : XU, !1, {
        reasonKey: dA,
        canPlayAgain: pU
      })
    }

    function cb(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        cU = !1;
      return Dr(UU, (() => {
        const {
          net: XU
        } = UU.rings;
        cU = "open" === pU ? XU.writeOpen(aU, EU) : XU.writeClose(aU, EU), cU || UU.crash(sc.m, `a socket ${pU} did not fit the net-in ring`)
      })), cU
    }

    function Xb(UU, pU) {
      let {
        decline: aU,
        detail: EU,
        details: cU,
        facts: XU
      } = pU, dU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const HU = "noContext" === aU ? "noContext" : "blockedAfterLoss" === aU ? "graphicsLost" : UU;
      (0, Yc.showUnsupported)(HU, "unsupported", EU, {
        details: {
          ...cU,
          decline: aU
        },
        stillNone: dU,
        facts: XU
      })
    }
    const db = 1500;

    function Hb(UU) {
      return (0, ZE.z)(UU) && (0, ZE.A)(UU)
    }

    function sb(UU, pU) {
      const aU = (0, ZE.A)(UU),
        EU = aU ? (0, ZE.Qb)() : "",
        cU = (0, ZE.Ab)(EU),
        XU = (0, ZE.Bb)(EU),
        dU = cU || pU && !XU ? "blockedAfterLoss" : aU ? "noContext" : "unsupported",
        HU = `No WebGPU or WebGL2, and WebGL1 lacks ${UU.missing.join(", ")}`;
      return {
        decline: dU,
        detail: "" === EU ? HU : `${HU}; ${EU}`,
        details: {
          missing: UU.missing.join(",")
        },
        facts: {
          lostInTab: String(pU),
          lastDrew: os(),
          glOnPage: es()
        },
        retries: "unsupported" !== dU && KK,
        saysBlocked: cU,
        saysOff: XU
      }
    }
    async function hb(UU, pU, aU) {
      const {
        detail: EU,
        details: cU,
        facts: XU
      } = UU;
      let dU = UU,
        HU = UU;
      const sU = "blockLeft" === pU ? `${EU}; again` : EU;
      console.warn(`${kv} ${sU}: waiting for a WebGL context`);
      const hU = performance.now(),
        DU = await Ns({
          sleep: (UU, pU) => (0, Aa.b)(UU, pU).catch((() => {})),
          timeLeftMs: "blockLeft" === pU ? () => (0, Qs.m)(Date.now()) : void 0,
          repick: async () => {
            const UU = await (0, xs.ib)();
            if (!Hb(UU)) return {
              mM: UU
            };
            const pU = sb(UU, aU);
            return pU.saysOff && !dU.saysOff && (dU = pU), null
          },
          screenOutdated: () => HU !== dU,
          showScreen: (UU, pU) => {
            HU = dU;
            const aU = (0, Fp.o)("blockedAfterLoss" === dU.decline ? "graphicsLost" : "noContext", (0, Ls.c)(), {
              stillNone: pU,
              keepsTrying: !dU.saysOff,
              framed: (0, Ac.d)()
            });
            return (0, Yc.reportNoGraphicsScreen)(aU, "waiting"), Lp({
              ...aU,
              cancel: KK ? aU.cancel : null
            }, UU)
          }
        }),
        vU = String(Math.round(performance.now() - hU));
      if (null === DU.picked) {
        const UU = DU.gaveUp ? "waited" : "left";
        return (0, Yc.reportLoadRecovery)({
          step: "noContext",
          outcome: "gaveUp",
          tries: DU.tries,
          detail: `${sU}; ${UU}`,
          details: {
            ...cU,
            waitedMs: vU
          },
          facts: XU
        }), DU.gaveUp ? {
          gaveUp: dU
        } : ((0, Ap.f)("/"), null)
      }
      const {
        mM: AU
      } = DU.picked;
      if (!(0, ZE.z)(AU)) {
        var nU;
        const UU = null !== (nU = null === AU || void 0 === AU ? void 0 : AU.backend) && void 0 !== nU ? nU : "none";
        (0, Yc.reportLoadRecovery)({
          step: "noContext",
          outcome: "recovered",
          tries: DU.tries,
          detail: sU,
          details: {
            ...cU,
            backend: UU,
            waitedMs: vU
          },
          facts: XU
        }), null !== AU && (0, xs.eb)(AU.backend)
      }
      return DU.picked
    }
    async function Db(UU, pU) {
      const aU = (0, ZE.z)(UU) ? sb(UU, pU) : null;
      if (null === aU || void 0 === aU || !aU.retries) return UU;
      console.warn(`${kv} ${aU.detail}: picking again in ${db} ms`), await new Promise((UU => {
        setTimeout(UU, db)
      }));
      const EU = await (0, xs.ib)();
      var cU;
      (0, ZE.z)(EU) || ((0, Yc.reportNoBackendRetry)("reprobed", aU.decline, aU.detail, {
        ...aU.details,
        backend: null !== (cU = null === EU || void 0 === EU ? void 0 : EU.backend) && void 0 !== cU ? cU : "none"
      }, aU.facts), null !== EU && (0, xs.eb)(EU.backend));
      return EU
    }

    function vb(UU) {
      const {
        decline: pU,
        detail: aU,
        details: EU,
        facts: cU,
        retries: XU
      } = UU;
      if (XU && (0, Ua.i)()) return (0, Yc.reportNoBackendRetry)("reload", pU, aU, EU, cU), void Kb(`${aU}, again after ${db} ms`);
      Xb("browser", XU ? {
        ...UU,
        details: {
          ...EU,
          afterReload: String(Ua.t)
        }
      } : UU)
    }

    function Ab(UU) {
      return !(!KK || !(0, zE.i)(UU) || (0, xs.i)()) && ((0, Ua.i)() ? ((0, Ua.u)(), (0, zE.f)(UU) && (0, xE.h)(), (0, Yc.reportGlOpenReload)(UU.message), Mb(), Kb(`the renderer couldn't open (${UU.message})`), !0) : (Ua.r && (UU.message += nb), !1))
    }
    const nb = "; again after a reload";

    function Mb() {
      try {
        YC()
      } catch (UU) {
        console.warn(`${kv} stopping before the reload threw`, UU)
      }
    }

    function Kb(UU) {
      console.warn(`${kv} ${UU}: reloading once more onto the wasm client`), (0, xs.z)(), ob()
    }

    function Vb() {
      return KK && "address" !== Ua.n.reason
    }
    async function bb(UU) {
      var pU, EU, cU, XU, dU, HU;
      if (PK > 0 && (ZU = PK, xU = performance.now(), qU = null, lU = null, FU = "previews", PU = null, IU = !1, (0, Yc.setCrashCoreRecycles)(PK)), "undefined" === typeof WebAssembly) return Xb("noWebAssembly", {
        decline: "unsupported",
        detail: "This browser has no WebAssembly",
        details: {}
      }), null;
      const sU = (0, xs.fb)();
      let hU = await (0, xs.$)();
      const DU = Hb(hU) ? sb(hU, sU) : null,
        vU = null === DU ? null : (0, Qs.e)(DU.saysBlocked, Date.now());
      if (null !== DU && null !== vU) {
        const UU = await hb(DU, vU, sU);
        if (null === UU) return null;
        if ("gaveUp" in UU) return (0, Yc.setCrashBackend)("unsupported"), Xb("browser", {
          ...UU.gaveUp,
          details: {
            ...UU.gaveUp.details,
            afterWait: "true"
          }
        }, !0), null;
        hU = UU.mM
      }
      const AU = await Db(hU, sU);
      if ((0, Yc.setCrashBackend)((0, ZE.z)(AU) ? "unsupported" : null !== (pU = null === AU || void 0 === AU ? void 0 : AU.backend) && void 0 !== pU ? pU : "none"), (0, ZE.z)(AU)) return vb(sb(AU, sU)), null;
      if ((0, JX.m)("render")) try {
        const {
          startRenderDebug: UU
        } = await Promise.all([aU.e(107), aU.e(67)]).then((() => aU(8411)));
        UU(AU)
      } catch (Sp) {
        console.warn("The render debug topic didn't load", Sp)
      }
      if ((0, JX.m)("renderlite")) try {
        const {
          startRenderLite: UU
        } = await Promise.all([aU.e(351), aU.e(68)]).then((() => aU(56592)));
        NM = UU(AU)
      } catch (Sp) {
        console.warn("The renderlite debug topic didn't load", Sp)
      }
      if ((0, JX.m)("stall")) try {
        const {
          startStallDebug: UU
        } = await aU.e(77).then((() => aU(56598)));
        LM = UU()
      } catch (Sp) {
        console.warn("The stall debug topic didn't load", Sp)
      }
      if ((0, JX.m)("spawn")) try {
        const {
          SpawnDebug: UU
        } = await aU.e(76).then((() => aU(56603)));
        GM = new UU({
          position: Sb,
          chunkLoaded: (UU, pU, aU) => {
            var EU, cU;
            return null !== (EU = null === (cU = (0, Up.j)()) || void 0 === cU ? void 0 : cU.chunks.isLoaded(UU, pU, aU)) && void 0 !== EU && EU
          }
        })
      } catch (Sp) {
        console.warn("The spawn debug topic didn't load", Sp)
      }
      if ((0, JX.m)("playercount")) try {
        const {
          startPlayerCountDebug: UU
        } = await Promise.all([aU.e(352), aU.e(66)]).then((() => aU(56606)));
        UU()
      } catch (Sp) {
        console.warn("The playercount debug topic didn't load", Sp)
      }
      if ((0, JX.m)("renderprobe")) try {
        const {
          startRenderProbe: UU
        } = await aU.e(69).then((() => aU(56610)));
        UU(AU)
      } catch (Sp) {
        console.warn("The renderprobe debug topic didn't load", Sp)
      }
      if ("webgl" === (null === AU || void 0 === AU ? void 0 : AU.backend) && KK && "address" !== Ua.n.reason) {
        const UU = (0, sH.c)(AU);
        null !== UU && (0, pa.h)(UU)
      }
      const nU = null !== (EU = null === AU || void 0 === AU ? void 0 : AU.backend) && void 0 !== EU ? EU : null;
      TM.adapter = null !== (cU = null === AU || void 0 === AU ? void 0 : AU.adapter) && void 0 !== cU ? cU : null, TM.boundAtMs = null, Wn = null, TM.indirectHangs = null, TM.restoresSkipped = null;
      const MU = !(0, ZE.Kb)();
      WM = UU => {
        Jb(UU, ME.xd.WEBGPU, Ba.c.losses, ME.xd.LOST, MU, nU)
      }, null === AU || (0, ZE.Q)(AU.reason) || console.info(`${kv} drawing with ${AU.backend}: ${AU.reason}`);
      const KU = (0, xs.L)();
      BU("previews"), BA(!0), (0, Up.z)((UU => {
        try {
          null !== nU && (IM = UU.startSkyFeed, Wb(), fb(UU), ZM = UU.startShellAnalytics, Nb())
        } finally {
          fK || (SM = UU.followMenuPrefs({
            setSoundPrefs: ZV,
            setEnvPrefs: xV,
            setUiPrefs: IV,
            setLookPrefs: zV
          }), iM = UU.watchTouchWalkKeys(Up.j))
        }
      })), (0, Up.q)(lA).catch((UU => {
        console.warn(`${kv} the game code did not load: a join asks again`, UU)
      }));
      const VU = (0, xs.r)(AU);
      VU.catch((() => {}));
      const bU = "webgl" === nU ? (0, oE.i)() : null;
      let CU, rU;
      null !== bU && (0, oE.b)(bU).catch((UU => {
        console.warn(`${kv} WebGL2's ${bU} look did not download: a join asks again`, UU)
      }));
      let TU, fU = null;
      "loading" === (0, Qp.s)() && (YU(), BU("load"));
      try {
        const UU = null === nU ? null : await (await xK()).pagePreviews().beginSession();
        var WU, RU;
        if (CU = BC(UU), ({
            surface: rU,
            mid: fU
          } = Vd(CU, (0, gc.b)(), "webgl" === nU, null === UU && null === (0, xs.Q)())), null !== nU)(0, gc.k)(null !== (WU = null === (RU = fU) || void 0 === RU ? void 0 : RU.outcome) && void 0 !== WU ? WU : null);
        CK = {
          surface: rU,
          backend: nU
        }, nK.watch(rU, uC), MK.watch(rU, uC), Ga.e.watch(rU, xs.O), pr(rU), rU.addEventListener("webglcontextrestored", OC);
        const pU = rU;
        AK.watch(rU, (() => wC(pU)))
      } catch (ip) {
        return GU("fetch"), await Rr({
          site: Ov,
          error: ip
        }, (() => {
          (0, Yc.showUnsupported)((0, Fp.v)("fetch"), HD.f.fetch, `the previews did not load: ${String(ip)}`)
        })), null
      }
      YU(), BU("loading" === (0, Qp.s)() ? "load" : "build");
      try {
        TU = await VU
      } catch (ip) {
        return GU("fetch"), await Rr({
          site: Ov,
          error: ip
        }, (() => {
          (0, Yc.showUnsupported)((0, Fp.v)("fetch"), HD.f.fetch, `the ${null!==nU&&void 0!==nU?nU:"client"} build did not load: ${String(ip)}`)
        })), null
      }
      const zU = (0, xs.n)(),
        NU = !zU && !0 !== Na.j.getItem(ov),
        LU = !zU && "loading" === (0, Qp.s)();
      BU("load"), await (0, zs.e)(TU, {
        reloadFailedDownload: NU
      }), LU && !(0, Qp.K)() && await (0, zs.e)(TU, {
        reloadFailedDownload: NU
      });
      let SU = !1,
        iU = !1;
      const jU = (0, Qp.l)();
      if (!(0, Qp.K)() && ("compile" === jU || "instantiate" === jU) && (0, Qp.D)()) {
        const UU = (0, Qp.f)();
        console.warn(`${kv} the wasm client did not ${jU} here (${UU}): loading it again`);
        const pU = await Ys({
          sleep: UU => (0, Aa.b)(UU),
          outOfMemory: () => (0, bE.c)((0, Qp.j)()),
          retryable: Qp.D,
          stepDownMemory: () => "instantiate" !== (0, Qp.l)() || !Vb() || (0, xc.r)() ? "none" : "halve" === (0, xc.q)() ? "halved" : "spent",
          retry: zs.g
        });
        SU = pU.outOfMemory, iU = pU.spent;
        const {
          tries: aU,
          recovered: EU
        } = pU, cU = EU ? UU : (0, Qp.f)();
        (0, Yc.reportLoadRecovery)({
          step: "load",
          stage: jU,
          oom: SU,
          outcome: EU ? "recovered" : "gaveUp",
          tries: aU,
          detail: cU
        })
      }
      qU ??= performance.now();
      const eU = RA;
      if (!(0, Qp.K)()) {
        (0, Qp.H)() && "compile" !== jU && "instantiate" !== jU && Na.j.setItem(ov, !0);
        const UU = (0, Qp.l)();
        if (GU("instantiate" === UU || null === UU ? `instantiate_${uU((0,Qp.j)())}` : UU), "call" === UU) eC({
          site: sc.p,
          error: (0, Qp.j)(),
          header: null
        }, eU);
        else {
          const pU = null !== UU && void 0 !== UU ? UU : "instantiate",
            aU = () => {
              (0, Yc.showUnsupported)((0, Fp.v)(pU), HD.f[pU], (0, Qp.f)())
            },
            EU = "compile" === jU || "instantiate" === jU ? jU : UU;
          if ("compile" === EU || "instantiate" === EU) {
            const UU = SU || (0, bE.c)((0, Qp.j)());
            if (KK && (UU && Vb() ? !iU && "spent" !== (0, xc.q)(Date.now(), !0) : (0, Ua.i)())) {
              const pU = (0, Qp.f)();
              return (0, Yc.reportLoadReload)((0, Fp.v)(EU), HD.f[EU], pU), Kb(`the wasm client ${UU?"ran out of memory to":"did not"} ${EU} here (${pU})`), null
            }(0, Yc.showUnsupported)(UU ? "memory" : (0, Fp.v)(EU), HD.f[EU], (0, Qp.f)())
          } else if ("fetch" === pU) {
            const UU = [TU.url().href, wp.f.url().href];
            await Rr({
              site: Ov,
              error: (0, Qp.f)(),
              urls: UU
            }, (() => {
              aU()
            }))
          } else aU()
        }
        return null
      }
      0 === PK && (0, Jp.U)(TU.url()) && (0, Yc.reportUnstreamedCoreLoad)();
      const QU = (0, Qp.t)();
      let tU, JU = eU;
      BU("core");
      try {
        JU = {
          ...eU,
          wasm: QU.cn()
        };
        const {
          rM: UU
        } = TU.bindings, pU = UU.pG();
        if (pU !== ME.S) return GU("core_other"), eC({
          site: sc.b,
          error: `core ABI ${pU}, page ABI ${ME.S}`,
          header: null
        }, JU), null;
        const [aU, EU] = (0, ME.Ye)();
        tU = new UU(aU, EU), qK = tU
      } catch (ip) {
        return GU(`core_${uU(ip)}`), eC({
          site: sc.b,
          error: ip,
          header: null
        }, JU), null
      }
      GU("ok"), RA = JU, FA = TU.bindings;
      const yU = new sc.c(tU, Qp.p, {
        onCrash: UU => {
          var pU;
          null === (pU = NM) || void 0 === pU || pU.crashed(UU), yb(UU, nU, JU, MU) || eC(UU, JU)
        },
        onNetEvent: tb,
        onReconnectGrace: mV,
        onJoinPreloadEnded: gV,
        onCoreErrors: (UU, pU) => {
          var aU, EU;
          let cU, XU, dU = 0;
          if (void 0 !== UU.find((UU => {
              let {
                code: pU
              } = UU;
              return pU === ME.$.RenderDeviceLost
            })) && ((0, xs.H)(), (0, fa.g)(), (0, mp.i)((0, Ta.k)((0, ba.i)())), AK.deviceLost(), XU = fM.lossContext(ar(nU), performance.now()), fM.lost(performance.now()), "webgpu" === nU)) {
            var HU;
            const UU = (0, BE.d)(qM);
            XU = {
              ...XU,
              ...uE({
                lost: UU,
                nowMs: performance.now(),
                drewAtMs: Wn,
                visibilityChangedAtMs: (0, ba.f)(),
                hidden: document.hidden,
                animationFrameAtMs: Number.isFinite(fn) && !0 !== (null === (HU = oA) || void 0 === HU ? void 0 : HU.resting) ? fn : null
              })
            }, Ta.D.lost(), dU = Ba.c.lost(FA, null === UU || void 0 === UU ? void 0 : UU.message) ? Ba.c.restored : 0, cU = dU > 0 ? `hiddenRestore${dU}` : void 0
          }
          null === (aU = NM) || void 0 === aU || aU.coreErrors(UU);
          const sU = () => {
            (0, Yc.reportCoreErrors)(UU, pU, JU, ((UU, pU) => {
              var aU, EU, cU;
              return UU === ME.$.EnvUnknownSky ? (0, Yc.unknownSkyWords)(aa.e.get("skyBox")) : UU === ME.$.RenderDeviceLost ? (0, Yc.deviceLossWords)(pU, TM.boundAtMs, performance.now(), dU, (0, mp.h)()) : UU === ME.$.PresentationStateFull ? (0, ds.e)(pU) : (0, ga.F)(null === (aU = qM) || void 0 === aU ? void 0 : aU.sG(UU, pU), null !== (EU = null === (cU = dn) || void 0 === cU ? void 0 : cU.implInJoinedGame()) && void 0 !== EU ? EU : null)
            }), cU, XU)
          };
          UU.some((UU => {
            let {
              code: pU
            } = UU;
            return pU === ME.$.EnvUnknownSky
          })) ? queueMicrotask(sU) : sU(), null === (EU = dn) || void 0 === EU || EU.coreErrors(UU)
        },
        onRenderReload: (UU, pU, aU) => {
          Jb(yU, UU, pU, aU, MU, nU)
        },
        onEnvEvent: UU => {
          var pU;
          UU.kind === ME.nb.SkyImages ? null === (pU = pn) || void 0 === pU || pU.onEvent(UU.payload) : UU.kind === ME.nb.EnvLighting && (an = 1 === UU.payload[0])
        },
        onImages: UU => {
          var pU;
          null === (pU = En) || void 0 === pU || pU.onEvent(UU)
        },
        onModelRequest: UU => {
          var pU;
          null === (pU = wA) || void 0 === pU || pU.request(UU)
        },
        onModelTaken: (UU, pU) => {
          var aU;
          null === (aU = wA) || void 0 === aU || aU.taken(UU, pU)
        },
        onTerrainTexturesWanted: () => {
          queueMicrotask((() => {
            rb(yU, JU)
          }))
        },
        onKeepAlive: UU => {
          const pU = null === jn ? void 0 : en.get(jn);
          void 0 !== pU && IH(pU, UU)
        },
        onSends: () => {
          rC(yU)
        }
      }, "webgpu" === nU);
      if (TA = yU, null === (XU = wa.wasmNetReady) || void 0 === XU || XU.call(wa, (() => yU.isStopped ? 0 : yU.netKeptFrames)), null !== UU) {
        yU.setAntiCheatProbes(Gv(Qp.p, UU.checks)), UU.watchHeld(iv.CoreFrame, (() => yU.frame)), UU.watchHeld(iv.GlueFrame, (() => tU.frame));
        const pU = ev(UU, ((UU, pU, aU) => {
          let EU = !1;
          return Dr(yU, (() => {
            EU = yU.rings.input.writeRecord(ME.Mb.AntiCheat, UU, pU, aU, 0)
          })), EU
        }));
        yU.isStopped ? pU.stop() : gA = pU
      }
      AA = (UU, pU, aU) => yU.rings.cmd.writeCmd(UU, pU, aU), nA = UU => yU.rings.cmd.growForCmd(UU), zn = !1, Wb(), (0, Up.D)(yU, {
        core: tU,
        memory: Qp.p,
        staleOr: (UU, pU, aU, EU) => Rr({
          site: UU,
          error: pU
        }, aU, EU),
        reportReplayFault: (UU, pU) => {
          (0, Yc.reportReplayFault)(UU, pU, RA)
        },
        reportCameraFault: UU => {
          (0, Yc.reportCameraDirectorFault)(UU, RA)
        },
        audio: lA,
        options: aa.e,
        onNetEvent: tb,
        sessionInfo: UU => {
          var pU;
          return (null === (pU = kn) || void 0 === pU ? void 0 : pU.conn) === UU ? kn.info : null
        },
        onEventOverflow: MV,
        replayShaderPack: UU => {
          var pU;
          Promise.resolve(null === (pU = dn) || void 0 === pU ? void 0 : pU.replay(UU)).then((() => {
            Ec(sn())
          }))
        },
        hasPackModel: UU => {
          var pU, aU;
          return null !== (null !== (pU = null === (aU = lb()) || void 0 === aU ? void 0 : aU.modelUrl(UU)) && void 0 !== pU ? pU : null)
        },
        connectionSuspended: () => {
          var UU, pU;
          return null !== (UU = null === (pU = On) || void 0 === pU ? void 0 : pU.resume.isResuming()) && void 0 !== UU && UU
        },
        beforeWrite: () => (!Fn && yU.rings.net.cursor > 0 && wb(yU, !1, "all"), !yU.isStopped),
        beforeOp: () => (!Fn && yU.netWrittenSinceFrame > 0 && wb(yU, !1, "budget"), !yU.isStopped)
      }), (0, Oa.M)({
        lockPointer: () => {
          if (!Rd(CU)) return !1;
          try {
            Promise.resolve(CU.requestPointerLock()).catch((() => {}))
          } catch {
            return !1
          }
          return !0
        },
        unlockPointer: () => {
          (0, Rp.b)()
        },
        leaveGame: () => {
          nV()
        },
        canvas: () => CU,
        captureHost: () => rM
      }), mA = (0, Oa.C)((() => {
        var UU;
        const pU = (0, Up.j)();
        null === (UU = (0, Up.x)()) || void 0 === UU || UU.followCursorAim(!0 === (null === pU || void 0 === pU ? void 0 : pU.isSessionLive) ? pU : null)
      })), Ln && yU.setUiPrefs(Ln), Gn && yU.setEnvPrefs(Gn), Sn && yU.setLookPrefs(Sn);
      const kU = ws ? Os(ws.preventMovement) : null;
      kU && FV(kU);
      const oU = (0, xc.l)(),
        gU = (0, xc.g)(yU, oU);
      yA = oU.basis, (0, XX.e)((0, jc.e)(null === gU ? null : (0, Zc.n)(gU), (0, jc.i)())), JA = gU;
      const mU = op();
      let wU = 1 / 0,
        OU = oU.shedFootprintBytes;
      const pp = new JH.c(mU, (() => tU.wM()), (UU => {
        yU.crash(sc.i, UU)
      }));
      QA = pp, tA = pp, (0, Qc.k)(Hr), null !== gU && pp.setCeiling(Math.min((0, JH.k)(gU), wU, (0, xc.p)()));
      {
        pp.setShed((UU => {
          const pU = yU.shedMemory("joinReserve" !== UU && "gcPressure" !== UU);
          return null !== pU && (null === JA || pU < JA) && (JA = pU, (0, XX.e)((0, jc.e)((0, Zc.n)(pU), (0, jc.i)()))), pU
        }), ((UU, pU, aU) => {
          1 === pU ? (0, Yc.reportMemoryShed)(UU, aU, RA) : console.warn(`${kv} wasm memory: shed again (${UU}): shed ${pU}`, aU.wasmMemoryShed)
        }), (() => yU.addDistanceInUse())), pp.setShedUntilBallast();
        const UU = (0, ZE.hb)(QU),
          pU = new Zh.d(OU, {
            storedChunks: () => tU.hG(),
            gpuBytes: () => {
              var pU;
              (0, Zs.d)(UU);
              const aU = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.qL()) && void 0 !== pU ? pU : 0;
              return Er(yU, nU, aU), aU
            },
            jsHeapBytes: Zh.k,
            jsHeapFloorBytes: (0, Zh.i)((0, kc.d)())
          });
        pp.setFootprint(pU), (0, hs.i)({
          footprint: () => {
            var UU, aU;
            return null !== (UU = null === (aU = pU.last()) || void 0 === aU ? void 0 : aU.totalBytes) && void 0 !== UU ? UU : null
          },
          sheds: () => pp.shedCount
        }), (0, oc.j)("wasm", pp, SC)
      }
      window.addEventListener("pagehide", hr), document.addEventListener("visibilitychange", dC), window.addEventListener("pagehide", HC), window.addEventListener("pagehide", gb), window.addEventListener("pagehide", mb);
      const [ap, Ep] = (0, Sc.g)(), cp = (0, hs.c)();
      var Xp;
      jM = (0, jc.l)((UU => {
        const pU = (0, jc.q)(UU, (0, jc.i)());
        cp.setTarget(pU);
        const aU = (0, ss.j)(pU, cp.distanceCeiling());
        return yU.setChunkAddDistance(aU.horizontal, aU.vertical)
      }), {
        horizontal: ap,
        vertical: Ep
      }), yU.setAmbientOcclusion(!0 !== Na.g.getItem("disableAmbientOcclusion")), yU.setPoseLod(!0 !== Na.g.getItem(ep.bb)), yU.setReleaseHiddenDayNight(vD((0, tc.pageOperatingSystem)(), (0, xs.O)(), (0, AD.e)())), yU.setDebugLog(ME.eb.Look, !0), yU.setDebugLog(ME.eb.CameraSet, !0), (0, Bh.startLookDebug)("wasm", {
        look: () => yU.takeDebugLog(ME.eb.Look),
        cameraSets: () => yU.takeDebugLog(ME.eb.CameraSet)
      }), (0, dE.s)((() => yU.takeDebugLog(ME.eb.Break))), (0, JX.m)("remesh") && (yU.setDebugLog(ME.eb.Remesh, !0), Xp = () => yU.takeDebugLog(ME.eb.Remesh), pD = new UD(mh(), Xp));
      const dp = Od(CU, ((UU, pU, aU, EU, cU) => {
        Dr(yU, (() => {
          yU.rings.input.writeRecord(UU, pU, aU, EU, cU)
        })), !Pn && (0, HH.d)(UU, cU) && (0, HH.c)((() => {
          TA !== yU || fK || yU.isStopped || !IC() || wb(yU, !1, "budget", !1)
        }))
      }), (() => VK), (UU => {
        var pU;
        null === (pU = gA) || void 0 === pU || pU.onEvent(UU)
      }));
      if (yU.isStopped) return dp(), null;
      LA = dp;
      const Hp = () => !yU.isStopped && !TK;
      if (yU.isStopped) return null;
      lK = (0, Qp.P)((() => {
        "call" === (0, Qp.l)() && yU.crash(sc.p, (0, Qp.j)())
      }));
      const sp = (0, sc.L)(yU.rings.worker, (() => {
        wb(yU, !1, document.hidden ? "all" : "budget")
      }));
      GA = br(yU, sp, Hp), eA = Cr(yU, sp), bV();
      const hp = (0, Hs.v)(Da.clientSideServerUrls.staticUrl, {
          onTableFailed: UU => {
            Rr({
              site: Yc.MODEL_FEED_SITE,
              error: UU
            }, (() => {}), {
              stillWanted: Hp
            })
          },
          packUrl: UU => {
            var pU, aU;
            return null !== (pU = null === (aU = lb()) || void 0 === aU ? void 0 : aU.modelUrl(UU)) && void 0 !== pU ? pU : null
          }
        }),
        Dp = qb(hp, (() => wA), lb),
        Ap = cp.sessionPace(),
        np = new kH.h(Dp, (UU => {
          console.warn(`${kv} image ${UU.key.kind}:${UU.key.index}:${UU.key.word} failed`, UU.error)
        }), {
          pace: Ap
        });
      En = np, cn = new ps(yU, Dp, ((UU, pU) => {
        void 0 === pU ? console.warn(`${kv} ${UU}`) : Pb(UU, pU)
      }));
      const Kp = new Es.g(hp, lr(JU, Hp), (UU => {
        UU.startup ? (YC(), Rr({
          site: Yc.MODEL_FEED_SITE,
          error: UU.error,
          urls: "" === UU.url ? void 0 : [UU.url]
        }, (() => {
          (0, Yc.reportModelFailure)(UU, JU)
        }))) : (0, Yc.reportModelFailure)(UU, JU)
      }), {
        pace: Ap,
        onWritten: (UU, pU) => {
          np.glbWritten(UU, pU)
        },
        onTaken: (UU, pU) => {
          np.glbTaken(UU, pU)
        },
        onPackFileFailed: (UU, pU) => {
          console.warn(`${kv} the texture pack's model file ${UU} failed: the shipped one loads`, pU)
        },
        onHeld: UU => {
          (0, Yc.reportHeldModel)(UU, JU)
        }
      });
      wA = Kp, Kp.setPlaying(null !== jn || null !== Qn);
      const Vp = new qh.h(yU);
      qA = Vp, Vp.swap((UU => {
        const pU = () => {
          (0, Yc.reportTerrainTextureFailure)(UU, JU)
        };
        if (eM) return void pU();
        const aU = null === UU.url ? void 0 : [UU.url];
        Rr({
          site: sc.y,
          error: UU.error,
          urls: aU
        }, pU, {
          stillWanted: () => !eM
        })
      })).then((UU => {
        null !== UU && (UU || yU.isStopped || console.warn(`${kv} the core refused the terrain textures: terrain draws untextured`), Mn(yU))
      }));
      const bp = new vE(yU, ((UU, pU) => {
        console.warn(`${kv} ${UU}`, ...void 0 === pU ? [] : [pU])
      }));
      bp.feed(), null !== nU && Rb(yU, Vp, nU, np, Kp, bp);
      const Cp = () => {
          yU.setTextureLayers("")
        },
        rp = UU => {
          (0, Ha.b)().then((UU => {
            yU.setTextureLayers(UU) || yU.isStopped || (console.warn(`${kv} the core refused the texture names: textured Boxes draw textureNotFound`), Cp())
          }), (pU => {
            if (yU.isStopped) return;
            const [aU, ...EU] = UU;
            void 0 === aU ? Rr({
              site: Yc.TEXTURE_NAMES_SITE,
              error: pU
            }, (() => {
              console.warn(`${kv} the texture names didn't load, so textured Boxes draw textureNotFound`, pU), Cp()
            }), {
              stillWanted: Hp
            }) : setTimeout((() => {
              rp(EU)
            }), aU)
          }))
        };
      if (rp(DA), null !== nU && !await Cb(yU, tU, QU, nU, KU, rU)) return null;
      Hn = "webgl" === nU ? (0, oE.e)(QU) : null;
      const Tp = Hn;
      if (null !== Tp && (0, nh.j)((() => Tp.oV())), null !== Hn && null !== bU && Hn.ensure(bU).catch((UU => {
          console.warn(`${kv} WebGL2's ${bU} look did not load: a join asks again`, UU)
        })), null !== nU && null !== fU && (YM = new rd(fU, CU, {
          runMid: UU => fK || Pn ? ME.hc.Refused : yU.renderMid(UU),
          midRefusal: UU => fK || Pn ? bn : yU.midRefusal(UU),
          inGame: () => VK && PC() && ib() && !ns.b.isHeld()
        })), null !== nU) {
        var fp, Wp, qp;
        (0, gp.u)(nU);
        const UU = Fs(CU, rU, (() => !yU.isStopped && PC()));
        rM = UU, lp = UU, Pp = () => yU.isStopped, ns.b.setStillSource((UU => ls(lp, UU))), aU.e(290).then((() => aU(40144))).then((UU => {
          let {
            devTools: pU
          } = UU;
          Pp() || pU.setHost(Is(lp))
        }), (UU => {
          console.warn("[bloxd-wasm-client] the developer tools didn't load: no captures this session", UU)
        }));
        const pU = "webgpu" === nU && null !== (fp = null === AU || void 0 === AU || null === (Wp = AU.adapter) || void 0 === Wp ? void 0 : Wp.vendor) && void 0 !== fp ? fp : null;
        BM = {
          backend: nU,
          canvas: rU,
          element: CU,
          fallbackReason: null !== (qp = null === AU || void 0 === AU ? void 0 : AU.reason) && void 0 !== qp ? qp : null,
          adapterVendor: pU
        }, Nb();
        try {
          (0, Sd.C)(nU, rU, pU)
        } catch (ip) {
          (0, Sd.G)("start", ip), console.error(`${kv} the quality steps didn't start`, ip)
        }
      }
      var lp, Pp;
      const {
        storagePullBreaks: Ip,
        splitPassBreaks: Zp
      } = await KU;
      Zp && console.warn(`${kv} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
      const xp = bh(AU, (0, Ta.i)(), (0, Wa.d)(), (() => ({
        drawCheckToCome: "check" === (0, ra.h)(),
        webGpuDefaultOff: Mp.e.isWebGpuDefaultOff(),
        webGpuSettingOn: Mp.e.get("clientEscMenuOptions").useWebGpu
      })));
      if ((0, JX.m)("webgpuloss")) {
        var zp, Bp;
        const UU = {
          backend: nU,
          reason: null !== (zp = null === AU || void 0 === AU ? void 0 : AU.reason) && void 0 !== zp ? zp : null,
          source: null !== (Bp = null === AU || void 0 === AU ? void 0 : AU.source) && void 0 !== Bp ? Bp : null,
          storagePullBreaks: Ip,
          noWebGpu: xp.messageKey
        };
        (0, zh.d)((pU => {
          pU.noteWasmPick(UU)
        }))
      }
      const Yp = "webgpu" === nU || "webgl" === nU && (Ah.f || (0, vh.p)());
      if (dn = (0, vp.h)(Yp ? yU : null, Yp && null !== (dU = null === (HU = CA) || void 0 === HU ? void 0 : HU.pagePreviews().EM) && void 0 !== dU ? dU : null, xp, Pb, AU, Yp ? Hn : null), fK) return null;
      if (pp.reserveAtJoin((0, JH.g)(null !== gU && void 0 !== gU ? gU : Zc.j)), yU.isStopped) return null;
      const Np = Hh(),
        Lp = UU => {
          var pU, aU;
          if (TA === yU) {
            if (Tn = rn, rn = performance.now(), qn = !1, null !== Np && void 0 !== Np && Np.skips(UU, ib())) return In++, void requestAnimationFrame(Lp);
            if (null === (pU = YM) || void 0 === pU || pU.animationFrame(UU), null !== uM) try {
              uM.animationFrame(UU)
            } catch (ip) {
              eb(ip)
            }
            if (Ob(yU, VK)) {
              var EU;
              if (In++, UK.animationFrame(rn, "paced", VK), yU.writePendingInput(), (0, Oa.g)(UU, pC), Lb(!1, UU), null !== uM) try {
                uM.framePaced()
              } catch (ip) {
                eb(ip)
              }
              return null === (EU = YM) || void 0 === EU || EU.afterAnimationFrame(UU, "paced", rn), void requestAnimationFrame(Lp)
            }
            wb(yU, VK, "budget", !0, "animationFrame") && (UK.animationFrame(rn, yU.lastFrameKind, VK), (0, la.i)(yU.lastFrameKind) && PC() && (0, Oa.g)(UU, pC), Lb(VK && hK, UU), AK.frame(yU.lastFrameKind, VK && PC(), UU), nK.frame(yU.lastFrameKind, VK && PC()), (0, la.e)(yU.lastFrameKind) && (Ta.D.drew(), Ga.e.drew()), oC(yU), pp.afterFrame(), null === (aU = YM) || void 0 === aU || aU.afterAnimationFrame(UU, yU.lastFrameKind, rn), Gp.next())
          }
        },
        Gp = new fH({
          state: () => VK ? null : Gb(yU),
          requestFrame: () => {
            requestAnimationFrame(Lp)
          },
          beat: () => fr(yU),
          watchWrites: UU => {
            yU.rings.watchWrites(UU)
          },
          queuesLinks: () => CM && !yU.webGpu,
          hidden: () => document.hidden
        });
      return oA = Gp, requestAnimationFrame(Lp), yU.warmBeforeJoin((0, bH.e)(null), rH.c.Home), 0 === PK && pH(new URLSearchParams(window.location.search)), kA = Qb(yU), yU
    }
    async function Cb(UU, pU, aU, EU, cU, XU) {
      var dU;
      const HU = (0, ZE.hb)(aU);
      if (null === HU) return UU.crash(gv, new Error(`this ${EU} build has no openRenderer`)), !1;
      let sU;
      qM = HU, (0, Ra.f)(HU), ac(HU);
      try {
        var hU, DU, vU, AU;
        const dU = null !== (hU = null === (DU = CA) || void 0 === DU ? void 0 : DU.pagePreviews()) && void 0 !== hU ? hU : null,
          nU = null !== (vU = null === (AU = CA) || void 0 === AU ? void 0 : AU.previewModule(aU)) && void 0 !== vU ? vU : null;
        if (null === dU || null === nU) {
          null === dU || void 0 === dU || dU.endSession(!1), sU = (0, UE.g)().sampleCount, await (0, ZE.i)(pU, HU, XU, Tb, sU, await cU), Ca.c.noteOpened();
          const UU = (0, ZE.v)(aU);
          null === UU && console.warn(`${kv} this ${EU} build has no image registry: sky and model images won't show`), (0, wH.k)(UU)
        } else {
          (0, xs.i)() && await (0, Ap.k)();
          const aU = (0, xs.P)();
          if (null !== aU) {
            const pU = (0, BE.g)(HU),
              EU = `${aU.why}${void 0===pU?"":` (${pU.message})`}`;
            return UU.crash(Yc.RENDER_RELOAD_SITE, aU.webgpu ? new Error(EU) : new Yc.GraphicsLostError(EU)), !1
          }
          sU = await dU.bindSession(nU, pU, (async UU => (0, ZE.J)(HU, gv, XU, UU, Tb, await cU)))
        }
      } catch (VU) {
        return (0, zE.f)(VU) && !(0, xs.i)() && (0, Yc.noteGlOpenFailure)("webgl1" === EU ? "webgl" : "webgl2", (0, UE.g)().sampleCount > 1), Ab(VU) ? !1 : (UU.crash(gv, VU), !1)
      }
      const nU = cc((0, tc.isBlink)(), EU, (0, tc.pageOperatingSystem)());
      var MU;
      MU = nU && !1 !== (await cU).underwaterTwins, Uc = MU, dc(), hh(pU, sU), zM = sU, (0, Eh.c)(sU), CM = !0;
      const KU = performance.now();
      return TM.boundAtMs = null !== (dU = (0, xs.Q)()) && void 0 !== dU ? dU : KU, Wn = KU, TM.indirectHangs = (0, xs.I)(), TM.restoresSkipped = (0, xs.X)(), console.info(`${kv} ${EU} renderer bound at ${Math.round(KU)} ms`), !UU.isStopped
    }

    function rb(UU, pU) {
      const aU = qA;
      null === aU || UU.isStopped || aU.restore((UU => {
        (0, Yc.reportTerrainTextureFailure)(UU, pU)
      })).then((pU => {
        !1 !== pU || UU.isStopped ? !0 === pU && console.info(`${kv} terrain textures handed over again after the renderer lost them`) : console.warn(`${kv} the terrain textures couldn't be handed over again: the terrain draws blank`)
      }))
    }

    function Tb(UU, pU, aU, EU) {
      return RM(UU, pU, aU, EU)
    }

    function fb(UU) {
      var pU, aU;
      RM = UU.rasterText, gn = UU.setTextLocalPlayer, mn = UU.reloadTextImages, UU.setTextLocalPlayer(null !== (pU = null === (aU = kn) || void 0 === aU ? void 0 : aU.info.playerDbId) && void 0 !== pU ? pU : null), FM = UU.drainTextRerasters, PM = UU.loadTextIcons, UU.warmText((() => eM)), UU.textChanged(lM), eM && setTimeout(PM, 0)
    }

    function Wb() {
      null === IM || null === TA || TA.isStopped || fK || null !== pn || null === AA || (pn = IM(AA, Pb, Ib().follow))
    }

    function qb(UU, pU, aU) {
      return (0, cs.l)((0, kH.n)((aU => {
        var EU, cU;
        return null !== (EU = null === (cU = pU()) || void 0 === cU ? void 0 : cU.drawnUrl(aU)) && void 0 !== EU ? EU : UU.url(aU)
      })), aU)
    }

    function lb() {
      var UU, pU, aU;
      return null !== (UU = null === (pU = WA) || void 0 === pU || null === (aU = pU.textures) || void 0 === aU ? void 0 : aU.files()) && void 0 !== UU ? UU : null
    }

    function Rb(UU, pU, EU, cU, XU, dU) {
      let HU = null,
        sU = null,
        hU = !1;
      const DU = {
        textures: null,
        stop: () => {
          var UU, pU;
          hU = !0, null === (UU = sU) || void 0 === UU || UU(), null === (pU = HU) || void 0 === pU || pU(), Xs.b.setSettled(null), null !== FA && iK.clear(FA)
        }
      };
      WA = DU, sU = Ib().follow((sU => {
        null !== sU && Promise.all([aU.e(303), aU.e(64)]).then((() => aU(56620))).then((aU => {
          let {
            PackTextures: vU
          } = aU;
          if (hU || UU.isStopped) return;
          const AU = new vU({
            feed: sU,
            terrain: pU,
            backend: EU,
            stopped: () => UU.isStopped,
            landed: () => {
              Mn(UU)
            },
            packSwapped: () => {
              (0, cs.h)(cU), dU.feed((() => nE(AU.assets))), (0, as.l)(AU.files()), XU.refresh().then((UU => {
                null !== UU && console.info(`${kv} texture pack models: ${UU.resent} of ${UU.delivered} files written again, ${UU.refetched} refetched`)
              }))
            },
            settled: (UU, pU, aU) => {
              var EU;
              (Xs.b.setSettled({
                state: UU,
                files: pU
              }), Lc(UU, aU, RA), null === aU) && jK(null === (EU = UU.pack) || void 0 === EU ? void 0 : EU.animations)
            },
            settling: () => {
              Xs.b.setSettled(null)
            },
            warn: Pb,
            maxTextureSize: () => Promise.resolve((0, ZE.Rb)(document.createElement("canvas")))
          });
          DU.textures = AU, HU = AU.start()
        }), (UU => {
          console.warn(`${kv} the texture pack's terrain didn't load: the built atlas stays`, UU)
        }))
      }))
    }

    function Fb(UU) {
      Ib().follow((pU => {
        null !== pU && Promise.all([Promise.all([aU.e(303), aU.e(64)]).then((() => aU(56636))), (0, xs.$)()]).then((UU => {
          let [{
            followPagePackFiles: aU
          }, EU] = UU;
          const cU = null === EU || (0, ZE.z)(EU) ? "webgl" : EU.backend;
          aU(pU, cs.g, cU, (UU => {
            cs.g.setPageFiles(UU)
          }), Pb)
        }), (pU => {
          console.warn(`${kv} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, pU), UU()
        }))
      }))
    }

    function Pb(UU, pU) {
      console.warn(`${kv} ${UU}`, pU)
    }

    function Ib() {
      return fA ??= new Ph({
        load: UU => Promise.all([aU.e(303), aU.e(79)]).then((() => aU(56640))).then((pU => {
          let {
            startPageTexturePackFeed: aU
          } = pU;
          return aU(Pb, UU)
        })),
        store: Na.f,
        report: UU => {
          zA.then((() => {
            (0, Yc.reportTexturePackFeedLoadFailure)(UU, RA)
          }))
        }
      }), fA
    }
    Tb.barRows = (UU, pU) => RM.barRows(UU, pU), Tb.textStamp = () => RM.textStamp();
    const Zb = UU => Ib().follow(UU);

    function xb() {
      return Ib().loaded()
    }
    const zb = function(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          cU = 0;
        return async function(XU, dU) {
          let HU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const sU = ++cU,
            hU = EU() + pU,
            DU = await Fh(UU(XU), pU, (UU => {
              sU === cU && HU() && dU(UU, EU() + pU).catch((UU => {
                aU("the texture pack step after the join failed", UU)
              }))
            }));
          return null === DU ? null : dU(DU, hU)
        }
      }((UU => (0, ip.i)(UU) ? Ib().request() : Ib().forJoin()), lh.c, Pb),
      Bb = function(UU, pU) {
        let aU = !1;
        return {
          setGamePackConfirm: UU => {
            aU = null !== UU, pU(UU)
          },
          packStep: (pU, EU, cU) => UU(pU, EU, (() => aU && cU()))
        }
      }(zb, (UU => {
        Ib().setGamePackConfirm(UU)
      }));

    function ub(UU) {
      Bb.setGamePackConfirm(UU)
    }
    async function Yb(UU, pU, EU, cU) {
      const {
        gamePackSource: XU
      } = await aU.e(162).then((() => aU(45390)));
      await Bb.packStep(UU, ((aU, dU) => aU.packForGame(UU, XU(pU), dU, EU, cU)), EU)
    }

    function Nb() {
      if (fK || null !== uM || null === ZM || null === BM) return;
      const {
        backend: UU,
        canvas: pU,
        fallbackReason: aU,
        adapterVendor: EU
      } = BM, cU = ZM;
      ZM = null;
      try {
        uM = cU({
          backend: UU,
          canvas: pU,
          fallbackReason: aU,
          adapterVendor: EU,
          joinedGame: () => fK ? null : jn,
          canSend: () => !fK && null !== jn && jn.conn === pM,
          inGame: ib,
          covered: () => ns.b.isHeld(),
          inFrame: () => Pn,
          frameNowMs: () => Pn ? Vn : performance.now(),
          shaderPackReach: () => {
            var UU, pU;
            return null !== (UU = null === (pU = dn) || void 0 === pU ? void 0 : pU.reachInJoinedGame()) && void 0 !== UU ? UU : null
          },
          shaderPackImpl: () => {
            var UU, pU;
            return null !== (UU = null === (pU = dn) || void 0 === pU ? void 0 : pU.implInJoinedGame()) && void 0 !== UU ? UU : null
          },
          shaderPackSpotFrames: () => {
            var UU, pU;
            return null !== (UU = null === (pU = TA) || void 0 === pU ? void 0 : pU.shaderPackSpotFrames()) && void 0 !== UU ? UU : null
          },
          vG: () => an,
          msaa: () => zM > 1,
          writeCmd: (UU, pU, aU) => null !== AA && AA(UU, pU, aU),
          sendWrittenCmds: gb,
          takeFailedMeshJobs: () => {
            var UU, pU;
            return null !== (UU = null === (pU = eA) || void 0 === pU ? void 0 : pU.takeFailedMeshJobs()) && void 0 !== UU ? UU : 0
          },
          readLoadCounts: UU => {
            var pU, aU;
            return null !== (pU = null === (aU = TA) || void 0 === aU ? void 0 : aU.readLoadCounts(UU)) && void 0 !== pU && pU
          },
          readWorldgenCounts: UU => {
            var pU, aU;
            return null !== (pU = null === (aU = TA) || void 0 === aU ? void 0 : aU.readWorldgenCounts(UU)) && void 0 !== pU && pU
          },
          coreApi: () => {
            const UU = (0, Up.j)();
            return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? UU.api : null
          },
          mainStalled: (UU, pU, aU, EU, cU) => {
            (0, Yc.reportMainStall)(UU, pU, aU, EU, RA, cU)
          },
          firstDrawn: UU => {
            aK.firstDrawn(UU)
          },
          nG: UU => {
            var pU, aU, EU;
            return null !== (pU = null === (aU = qM) || void 0 === aU || null === (EU = aU.nG) || void 0 === EU ? void 0 : EU.call(aU, UU)) && void 0 !== pU ? pU : -1
          }
        })
      } catch (XU) {
        console.error(`${kv} the frame telemetry didn't start`, XU)
      }
    }

    function Lb(UU, pU) {
      try {
        var aU, EU, cU;
        const XU = CM && null !== (aU = null === (EU = TA) || void 0 === EU || null === (cU = EU.lastHeader) || void 0 === cU ? void 0 : cU.renderPending) && void 0 !== aU ? aU : 0;
        UU && CM && null !== TA && (0, Sd.h)() && (0, Sd.p)(TA.headerWord(KE.mb.GpuTimed), TA.headerWord(KE.mb.GpuFrameUs)), (0, Sd.l)(pU, UU, ib() && !(null !== ws), XU)
      } catch (XU) {
        (0, Sd.G)("frame", XU), console.error(`${kv} the quality steps stopped`, XU)
      }
    }

    function Gb(UU) {
      var pU;
      return {
        inGame: null !== jn || null !== Qn || null !== hM || null !== NA || null !== On,
        leaving: dV || zn,
        warming: UU.joinWarming,
        replay: (0, mU.k)(),
        previewsDraw: !0 === (null === (pU = CA) || void 0 === pU ? void 0 : pU.pagePreviews().KA),
        renderPending: CM ? UU.headerWord(KE.mb.RenderPending) : 0
      }
    }

    function Sb(UU) {
      const pU = (0, Up.j)();
      return !(null === pU || void 0 === pU || !pU.isCoreRunning) && pU.api.readPosition(pU.api.localId, UU)
    }

    function ib() {
      return null !== jn && dK === jn && !fK
    }

    function jb() {
      try {
        (0, Sd.m)()
      } catch (UU) {
        (0, Sd.G)("frame", UU), console.error(`${kv} the quality steps stopped`, UU)
      }
    }

    function eb(UU) {
      const pU = uM;
      uM = null;
      try {
        null === pU || void 0 === pU || pU.stop()
      } catch {}
      console.error(`${kv} the frame telemetry threw: it stops`, UU)
    }

    function Qb(UU) {
      let pU = null;
      const aU = () => {
          null !== pU && (clearInterval(pU), pU = null)
        },
        EU = () => {
          var EU;
          document.hidden ? pU ??= setInterval((() => {
            fr(UU) || aU()
          }), hA) : (aU(), null === (EU = oA) || void 0 === EU || EU.wake())
        };
      return document.addEventListener("visibilitychange", EU), EU(), () => {
        aU(), document.removeEventListener("visibilitychange", EU)
      }
    }

    function tb(UU) {
      var pU, aU, EU, cU;
      if ((0, gs.e)().fire(UU), "message" === UU.type) {
        if (Zn++, UU.KH === ME.ld.ERROR && null !== Qn) {
          var XU;
          const {
            text: pU,
            dropsCache: aU
          } = (0, OU.k)((new TextDecoder).decode(UU.payload));
          MM ||= aU, (null === (XU = hM) || void 0 === XU ? void 0 : XU.conn) === UU.conn && (KM = pU)
        } else if (UU.KH === KE.Tc.ResumeComplete) {
          var dU;
          cM = UU.conn, UU.conn === EM && (EM = 0, pM = aM.has(UU.conn) ? 0 : UU.conn), null === (dU = On) || void 0 === dU || dU.resume.onResumeComplete(UU.conn)
        }
        return
      }
      UU.phase === ME.X.Left ? xn = UU.conn : UU.phase === ME.X.Activated && (null === (pU = hM) || void 0 === pU ? void 0 : pU.conn) === UU.conn ? hM.activated = !0 : UU.phase === ME.X.Resumed ? OV(UU.conn) : UU.phase === ME.X.Held ? GV(UU.conn) : UU.phase === ME.X.Closed && (null === (aU = On) || void 0 === aU || null === (EU = aU.pendingHold) || void 0 === EU ? void 0 : EU.conn) === UU.conn && (On.heldConn === UU.conn ? Ub(On) : On.pendingHold = null), UU.phase !== ME.X.Held && UU.phase !== ME.X.Left && UU.phase !== ME.X.Closed || (aM.add(UU.conn), UU.conn === pM && (pM = 0));
      const HU = Object.keys(ME.X).find((pU => ME.X[pU] === UU.phase)),
        sU = 0 === UU.code ? "" : ` (code ${UU.code})`;
      console.info(`${kv} conn ${UU.conn}: ${null!==HU&&void 0!==HU?HU:UU.phase}${sU}, ${Zn} raw messages so far`), (null === (cU = jn) || void 0 === cU ? void 0 : cU.conn) !== UU.conn || UU.phase !== ME.X.Left && UU.phase !== ME.X.Closed || DV(null), yn !== UU.conn || UU.phase !== ME.X.Left && UU.phase !== ME.X.Closed || (yn = null, null === jn && null === Qn && Xs.b.setGame(void 0));
      for (const DU of [...bM]) try {
        DU(UU.conn, UU.phase, UU.code)
      } catch (hU) {
        (0, VE.m)(hU, `${kv} a connection listener threw`)
      }
    }

    function Jb(UU, pU, aU, EU, cU, XU) {
      var dU;
      if ((0, xs.i)()) return;
      (0, Zs.d)(qM);
      const HU = pU === ME.xd.WEBGPU,
        sU = EU === ME.xd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        hU = EU === ME.xd.RESTORE_LOST,
        DU = (0, BE.g)(qM),
        vU = HU && "lost" === sU && za(null === DU || void 0 === DU ? void 0 : DU.message),
        nU = HU && (0, Ta.n)(TM.adapter, aU, "lost" === sU, hU && !vU);
      null === (dU = NM) || void 0 === dU || dU.reload(HU, aU, sU, null === DU || void 0 === DU ? void 0 : DU.message);
      const MU = HU && !vU ? (0, ZE.Cb)(sU, cU, DU) : null;
      if (null !== MU) {
        (0, Yc.countRenderLost)(sU, DU, TM);
        const pU = void 0 === DU ? "" : ` (${DU.message})`;
        return void UU.crash(Yc.RENDER_RELOAD_SITE, new Error(`${(0,Yc.renderReloadMessage)("webgpu",sU,aU)} and ${MU}${pU}`))
      }
      const KU = HU ? "webgpu" : "webgl1" === XU ? "webgl1" : "webgl";
      if ("lost" === sU && (0, xs.H)(), !HU) {
        if (nK.gaveUp(), !(0, Ua.i)()) {
          (0, Yc.countRenderLost)(sU, DU, TM);
          const pU = void 0 === DU ? "" : ` (${DU.message})`;
          return void UU.crash(Yc.RENDER_RELOAD_SITE, new Yc.GraphicsLostError(`${(0,Yc.renderReloadMessage)(KU,sU,aU)} and ${Ua.f}${pU}`))
        }
        console.warn(`${kv} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }
      const VU = Ba.c.fallback;
      (0, Yc.reportRenderReload)(KU, aU, RA, {
        from: "game",
        cause: sU,
        restoreLost: hU,
        adapterRemembered: nU,
        error: DU,
        context: TM,
        session: cr(UU.sunShadowsHeld()),
        hiddenRestores: Ba.c.restored,
        hiddenKillRetry: vU,
        hiddenRestoreFallback: EU === ME.xd.LOST || "unshown" === VU || "no_ground" === VU ? VU : null
      }), (0, xs.z)();
      const bU = () => {
        HU && "lost" !== sU ? kb() : MK.reload(kb, HU)
      };
      (0, AU.e)() ? (0, ha.h)().then(bU): bU()
    }

    function yb(UU, pU, aU, EU) {
      if ("webgpu" !== pU || (0, xs.i)()) return !1;
      const cU = (0, ZE.Nb)(UU.site, UU.error);
      return null !== cU && (null !== (0, ZE.Cb)(cU, EU, (0, BE.b)(UU.error)) ? ((0, Yc.countRenderLost)(cU, UU.error, TM), !1) : (Ta.D.reloaded(null, !1), (0, Yc.reportRenderReload)("webgpu", "start_failed" === cU ? 0 : 1, aU, {
        cause: cU,
        error: UU.error,
        context: TM,
        session: cr(null),
        hiddenRestores: Ba.c.restored
      }), kb(), !0))
    }

    function kb() {
      (0, xs.z)(), MK.forget(), null === jn && null === Qn || (0, dX.f)(), queueMicrotask((() => {
        Mb(), (0, AU.e)() && AK.hold(!0), ob()
      }))
    }

    function ob() {
      const UU = () => {
        (0, ha.k)().then(Ap.j)
      };
      (0, Yc.flushCrashReports)(Ap.d).then(UU, UU)
    }

    function gb() {
      const UU = TA;
      null === UU || UU.isStopped || null === NA || Pn || !UU.hasPendingCommands() || wb(UU, !1, "budget")
    }

    function mb(UU) {
      var pU;
      const aU = jn;
      UU.persisted || null === aU || (null === (pU = NA) || void 0 === pU ? void 0 : pU.conn) !== aU.conn || NA.left || aU.leave()
    }

    function wb(UU, pU, aU) {
      let EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const XU = Pn;
      Pn = !0;
      try {
        const dU = UU.rings.net.cursor >= aA;
        dU && "all" !== aU && !document.hidden && kC("backlog", `a shown tab's net-in is ${UU.rings.net.cursor} bytes behind: one frame reads it all`);
        return cC(UU, pU, "all" === aU || dU, EU, cU, XU)
      } finally {
        Pn = XU, XU || (Cn = performance.now(), HV())
      }
    }

    function Ob(UU, pU) {
      if (!pU || UC() || fK || Pn || !IC() || !PC()) return !1;
      const aU = performance.now(),
        EU = UU.framePaces(aU);
      if (null !== uM) try {
        uM.peeked(aU, performance.now())
      } catch (cU) {
        eb(cU)
      }
      return EU
    }

    function UC() {
      return ns.b.skipsDraw() && !Cs && !(0, dU.e)() && !Ba.c.restoring
    }

    function pC(UU) {
      console.error(`${kv} a frame-start listener threw`, UU)
    }

    function aC() {
      var UU, pU, aU, EU;
      null === (UU = wA) || void 0 === UU || UU.drain(AA, nA), null === (pU = En) || void 0 === pU || pU.drain(AA), null === (aU = cn) || void 0 === aU || aU.drain(performance.now()), FM(AA), null === (EU = pn) || void 0 === EU || EU.drain()
    }

    function EC(UU) {
      console.error(`${kv} a before-frame listener threw`, UU)
    }

    function cC(UU, pU, aU, EU, cU, XU) {
      var dU, HU, sU, hU, DU;
      if (fK) return !1;
      const vU = "animationFrame" === cU && !XU,
        AU = performance.now();
      if (Dr(UU, aC), fK || UU.isStopped) return !1;
      ZC() && nn("modelsIn"), QV(), Vn = performance.now();
      const nU = Vn;
      xn = null, zn = !1, (0, Oa.U)(), null === (dU = gA) || void 0 === dU || dU.beforeFrame(), aH(Vn, UU), (0, Oa.J)(Vn, EC), Fn = !0;
      const MU = pU && IC(),
        KU = MU && UC();
      var VU;
      null !== FA && null !== Ba.c.beforeFrame(FA, Vn, "game", MU) && (null === (VU = WM) || void 0 === VU || VU(UU));
      let bU;
      const CU = fn;
      fn = vU ? Tn : rn;
      try {
        bU = UU.frame(Vn, MU, aU, KU)
      } finally {
        Fn = !1, fn = CU
      }
      if (!bU) return !1;
      const rU = UU.lastFrameKind;
      null === (HU = NM) || void 0 === HU || HU.frame(UU, rU, {
        enteredMs: AU,
        coreStartMs: nU,
        caller: cU,
        netAll: aU,
        nested: XU,
        skippedAnimationFrames: In
      }), XU || (In = 0), xM.observe(null !== (sU = null === (hU = UU.lastHeader) || void 0 === hU ? void 0 : hU.chunksCancelled) && void 0 !== sU ? sU : 0);
      const TU = (0, la.e)(rU);
      if (aD(TU), null === (DU = LM) || void 0 === DU || DU.frame(UU, Vn), pU && (hK = TU), (TU || KU && "paced" === rU) && ((0, ba.d)(Vn), Wn = Vn), TU) {
        if ((0, mp.c)(), Ba.c.restoring) {
          const pU = Ba.c.gameDrew(Vn, VC(UU));
          null !== pU && (0, Yc.reportHiddenRestoreDrew)(Ba.c.restored, pU)
        }
        UK.frame(Vn), vK.end()
      }
      if (!XU && (0, Sd.h)() && (0, Sd.s)(performance.now() - nU, vU), null !== uM) try {
        uM.frameRan(UU, Vn, performance.now(), rU)
      } catch (WU) {
        eb(WU)
      }
      "drawn" === rU && PC() && ns.b.drew(), UU.forEachNetOut(xC);
      const fU = NA;
      return null !== xn && (null === fU || void 0 === fU ? void 0 : fU.conn) === xn && zC(fU, ap.m), lC(UU), HK.watching && fC(UU), FC(UU), pU && (TC(UU), TU && null !== jn && 0 !== (UU.headerWord(KE.mb.LoadSteps) & KE.Gb.MeshLanded) && (sK = jn), (0, gH.k)(null !== jn && sK === jn && dK !== jn), (0, gH.n)(null !== jn), (0, gH.r)(null !== jn && dK === jn)), (0, sc.H)(UU, {
        worldgen: GA,
        mesh: eA
      }), cH(UU), EU && (0, qa.b)(), !UU.isStopped
    }

    function XC(UU) {
      var pU, aU;
      const EU = TA;
      if (null === EU) return;
      if (hC()) return void UK.shown();
      const cU = UK.end(UU, performance.now());
      if (null === cU) return;
      const {
        cause: XU,
        census: dU,
        loadSteps: HU
      } = bC(EU), sU = {
        cause: XU,
        bound: 0 !== (HU & KE.Eb.PlayerBound),
        preload: 0 !== (HU & KE.Eb.JoinPreload),
        startupLoaded: IC(),
        renderPending: null !== (pU = null === (aU = EU.lastHeader) || void 0 === aU ? void 0 : aU.renderPending) && void 0 !== pU ? pU : 0,
        wait: EU.readFirstViewWait(0, 0),
        canvasEmpty: null !== BM && (0, sX.f)(BM.element, BM.canvas)
      };
      sU.bound && null === sU.wait && console.warn(`${kv} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Yc.reportFirstViewUnshown)(XK, cU, sU, dU, RA), "hidden" !== UU && "pagehide" !== UU || (0, Yc.flushCrashReports)(Ap.d)
    }

    function dC() {
      document.hidden ? (DK = !0, yM.hidden(performance.now()), XC(sC())) : UK.pageShown(performance.now())
    }

    function HC() {
      XC(document.hidden ? sC() : "pagehide")
    }

    function sC() {
      return (0, vc.c)(performance.now()) ? "ad" : "hidden"
    }

    function hC() {
      var UU;
      return !0 === (null === (UU = TA) || void 0 === UU ? void 0 : UU.isStopped) || fK || (0, xs.i)()
    }

    function DC() {
      var UU, pU, aU;
      return null !== (UU = null !== (pU = null === (aU = wn) || void 0 === aU ? void 0 : aU.game) && void 0 !== pU ? pU : tn) && void 0 !== UU ? UU : ""
    }

    function vC() {
      EK || (EK = !0, pK.start(performance.now(), document.hidden, PA && null !== TA ? "core_ready" : "boot") && (cK = !0, document.addEventListener("visibilitychange", nC), window.addEventListener("pagehide", MC), KK && (sU.n.subscribe("leftPlayPage", (() => {
        AC("left")
      })), sU.n.subscribe("joinFailed", (() => {
        pK.done()
      }))), (0, Yc.warmCrashCounts)()))
    }

    function AC(UU) {
      var pU, aU;
      if (hC() || "left" !== UU && KK && !(0, Dc.f)(window.location.pathname)) return void pK.done();
      const EU = performance.now(),
        cU = pK.end(UU, EU);
      if (null === cU) return;
      const XU = null !== (pU = null === (aU = (0, AU.d)()) || void 0 === aU ? void 0 : aU.endedAt) && void 0 !== pU ? pU : null,
        dU = (0, AU.e)() ? "showing" : null !== XU && XU >= EU - cU.waitedMs ? "shown" : "none";
      (0, Yc.reportBootUnshown)(DC(), cU, {
        matchmaking: (0, ca.e)(),
        pack: (0, VU.c)(),
        videoAd: dU
      }, RA), "hidden" !== UU && "pagehide" !== UU || (0, Yc.flushCrashReports)(Ap.d)
    }

    function nC() {
      document.hidden ? AC("hidden") : pK.pageShown(performance.now())
    }

    function MC() {
      AC(document.hidden ? "hidden" : "pagehide")
    }

    function KC() {
      const UU = (0, Up.j)(),
        pU = (0, Up.x)();
      return null === UU || null === pU ? null : pU.readDrawCensus(UU.api)
    }

    function VC(UU) {
      var pU, aU, EU;
      return null === jn || dK !== jn ? "joining" : (0, Ba.d)(KC(), null !== (pU = null === (aU = UU.lastHeader) || void 0 === aU ? void 0 : aU.renderPending) && void 0 !== pU ? pU : 0, !0 === (null === (EU = qA) || void 0 === EU ? void 0 : EU.isRestoring))
    }

    function bC(UU) {
      const pU = KC(),
        aU = UU.headerWord(KE.mb.LoadSteps);
      return {
        cause: (0, HX.j)(aU, pU),
        census: pU,
        loadSteps: aU
      }
    }

    function CC(UU) {
      var pU, aU, EU, cU, XU, dU;
      let HU = "closed";
      !0 === (null === (pU = On) || void 0 === pU ? void 0 : pU.resume.isResuming()) ? HU = "held" : (null === (aU = NA) || void 0 === aU ? void 0 : aU.ws.readyState) === WebSocket.OPEN && (HU = "open");
      const sU = performance.now(),
        {
          at: hU,
          lastMessageAt: DU,
          bytes: vU,
          ud: AU
        } = Nn;
      return {
        connection: HU,
        sinceServerMessageMs: null === DU ? null : sU - DU,
        chunks: UU.readFirstViewChunks(),
        worldgen: null !== (EU = null === (cU = GA) || void 0 === cU ? void 0 : cU.state) && void 0 !== EU ? EU : "idle",
        worldgenWaiting: null === GA ? 0 : GA.waiting,
        pingSentId: UU.headerWord(KE.mb.PingSent),
        pingIdAtJoin: AU,
        pingAnswered: null !== (XU = null === (dU = uM) || void 0 === dU ? void 0 : dU.lastAnsweredPing()) && void 0 !== XU ? XU : null,
        wsBufferedBytes: null === NA ? null : NA.ws.bufferedAmount,
        netOutDropped: Yn,
        bytesReceived: vU,
        sinceJoinMs: null === hU ? null : sU - hU
      }
    }

    function rC(UU) {
      const pU = performance.now();
      if (UU.forEachNetOut(xC), lC(UU), (0, sc.H)(UU, {
          worldgen: GA,
          mesh: eA
        }), null !== uM) try {
        uM.sendsWent(UU, pU, performance.now())
      } catch (aU) {
        eb(aU)
      }
    }

    function TC(UU) {
      var pU, EU, cU, XU, dU, HU;
      if (null === jn || !IC()) return;
      const sU = UU.headerWord(KE.mb.LoadSteps);
      if (null === mM || dK === jn && !mM.frame(Vn, 0 !== (sU & KE.Gb.TerrainDrawn)) || (mM = null), null === wM || dK === jn && !wM.frame(Vn) || (wM = null), null !== (pU = OM) && void 0 !== pU && pU.frame(Vn) && (OM = null), 0 === (sU & KE.Eb.PlayerBound)) return;
      const hU = UU.lastHeader,
        DU = !CM || 0 === (null === hU || void 0 === hU ? void 0 : hU.renderPending);
      if (!QM && DU && (QM = !0, performance.mark(UA)), dK === jn) return;
      const vU = null !== (EU = null === hU || void 0 === hU ? void 0 : hU.firstView) && void 0 !== EU ? EU : ME.ob.NotYet;
      if (CM && vU === ME.ob.NotYet) return void(0, KX.o)();
      const AU = !0 === (null === (cU = (0, Up.j)()) || void 0 === cU ? void 0 : cU.isSessionLive);
      if (eM && (0, xs.J)()) {
        const UU = AU && !document.hidden && 0 !== (sU & KE.Eb.ProgramsAlone);
        yM.frame(jn, performance.now(), UU)
      }
      if (eM && (!AU || !DU)) return;
      var nU;
      (dK = jn, UU.noteFirstView(), vK.shown(), (0, hs.c)().view(), CM && null !== wn) && (0, bH.f)(wn.game, null !== (nU = UU.firstViewTerrainCodes()) && void 0 !== nU ? nU : []);
      const MU = jn;
      if (setTimeout((() => {
          if (jn === MU) {
            const UU = performance.now();
            (0, KX.l)((() => {
              jn === MU && (0, KU.x)(UU)
            }))
          }
        }), 0), null === (XU = dn) || void 0 === XU || XU.playable(), Mr(), oa(MU, Kr), eM) return void((0, xs.J)() && (0, KU.O)(yM.ms));
      eM = !0, (0, Yc.countGlOpenBack)(), pK.done(), UK.shown(), performance.mark(ph.c), null === (dU = LM) || void 0 === dU || dU.view(), (0, JX.m)("render") && Promise.all([aU.e(107), aU.e(67)]).then((() => aU(8411))).then((UU => {
        let {
          renderDebugPlayable: pU
        } = UU;
        pU()
      }), (UU => {
        console.warn("The render debug topic didn't load", UU)
      }));
      const VU = Math.round(performance.now()),
        CU = UU.readViewQueuedPrograms();
      null !== CU && (0, KU.kb)("wasm_view_links", VU, (0, bU.Gc)(CU));
      const rU = null === gM || null === kM ? 0 : Math.max(0, kM - gM),
        TU = null === gM ? null : Math.max(0, VU - gM),
        fU = CM ? UU.readFirstViewWait(rU, null !== TU && void 0 !== TU ? TU : 0) : null;
      null !== fU && (0, KU.hb)(fU), CM && (0, CH.e)(UU);
      let WU = null;
      if (CM && vU !== ME.ob.Drawn) {
        const pU = vU === ME.ob.HeldBackstop ? "held_draws" : "long",
          {
            cause: aU
          } = bC(UU);
        if (console.warn(`${kv} playable at ${VU} ms on the first view's ${pU} backstop, ${aU}: it wasn't drawn whole in time`), WU = {
            backstop: pU,
            cause: aU
          }, (0, KU.kb)("wasm_view_backstop", VU, `${pU}:${aU}`), "held_draws" === pU && (wM = XD((() => UU.takeHeldRows()), VU)), "long" === pU) {
          var qU, lU;
          const pU = null !== (qU = null === (lU = wn) || void 0 === lU ? void 0 : lU.game) && void 0 !== qU ? qU : "";
          mM = new HX.b((() => {
            const {
              cause: aU,
              census: EU
            } = bC(UU);
            (0, Yc.reportFirstViewNoTerrain)(pU, aU, EU, CC(UU), RA), (0, Op.x)("noTerrain")
          }))
        }
      } else console.info(`${kv} playable at ${VU} ms${CM?"":" (no renderer)"}`);
      var RU, FU;
      RU = {
        readCounts: UU => {
          var pU, aU, EU;
          return (null === (pU = jn) || void 0 === pU ? void 0 : pU.conn) === pM && null !== (aU = null === (EU = TA) || void 0 === EU ? void 0 : EU.readFillCounts(UU)) && void 0 !== aU && aU
        },
        readPosition: Sb,
        renderDistance: mC
      }, FU = VU, OM = null !== (0, na.g)() || "android" === (0, tc.getOperatingSystem)() && "mali_bifrost" === (0, ts.x)() ? new Th(RU, FU) : null, null === (HU = NM) || void 0 === HU || HU.playable({
        at: VU,
        sinceBoundMs: TU,
        rendererBound: CM,
        shownBy: WU
      }), setTimeout(PM, 0), (0, da.d)().catch((UU => {
        console.error(`${kv} item sprites didn't load, so item particles show the missing texture`, UU)
      })), oH.e.warm()
    }

    function fC(UU) {
      const pU = HK.frame(dK, UU.headerWord(KE.mb.LoadSteps));
      null !== pU && setTimeout((() => {
        jn === pU && dK !== pU && (0, KU.A)()
      }), 0)
    }
    const WC = {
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

    function qC(UU) {
      return Object.entries(WC).filter((pU => {
        let [aU] = pU;
        return 0 !== (UU & KE.Gb[aU])
      })).map((UU => {
        let [, pU] = UU;
        return pU
      }))
    }

    function lC(UU) {
      var pU;
      if (eM) return void RC(UU);
      if (null === kM && IC() && (kM = performance.now()), null === jn || 0 === (UU.headerWord(KE.mb.LoadSteps) & KE.Eb.PlayerBound) ? gM = null : gM ??= performance.now(), null === Qn && null === jn) return;
      null === kM || oM || (oM = !0, (0, KU.kb)("wasm_startup_loaded", kM));
      let aU = 0;
      null !== jn ? aU = -1 : !0 === (null === (pU = hM) || void 0 === pU ? void 0 : pU.activated) && (aU = ~KE.Gb.TerrainDrawn);
      const EU = UU.headerWord(KE.mb.LoadSteps) & aU & ~tM;
      if (0 === EU) return;
      tM |= EU;
      const cU = performance.now();
      0 !== (EU & KE.Gb.PlayerChunk) && (pK.done(), UK.playerChunk(cU, document.hidden), XK = DC(), (0, Yc.warmCrashCounts)());
      for (const XU of qC(EU))(0, KU.kb)(XU, cU)
    }

    function RC(UU) {
      var pU;
      const aU = !0 === (null === (pU = hM) || void 0 === pU ? void 0 : pU.activated) ? hM.join : null,
        EU = JM.take(UU.headerWord(KE.mb.LoadSteps), {
          activated: aU,
          joining: Qn,
          joined: null !== jn
        });
      if (0 === EU) return;
      const cU = performance.now();
      for (const XU of qC(EU))(0, KU.N)(XU, cU)
    }

    function FC(UU) {
      const pU = 0 !== (UU.headerWord(KE.mb.LoadSteps) & KE.Eb.JoinPreload);
      pU !== Jn && (Jn = pU, (0, Yc.setCrashAdPreload)(pU), (0, ec.X)())
    }

    function PC() {
      return CM && IC()
    }

    function IC() {
      return Xn && ZC()
    }

    function ZC() {
      return null === wA || wA.startupDone
    }

    function xC(UU, pU) {
      const aU = NA;
      (null === aU || void 0 === aU ? void 0 : aU.conn) === UU ? zC(aU, pU) : Yn++
    }

    function zC(UU, pU) {
      const {
        ws: aU
      } = UU;
      if (aU.readyState === WebSocket.OPEN) {
        const UU = pU;
        return aU.send(UU), !0
      }
      return aU.readyState === WebSocket.CONNECTING && UU.pendingBytes + pU.byteLength <= HA ? (UU.pending.push(pU.slice()), UU.pendingBytes += pU.byteLength, !0) : (Yn++, !1)
    }

    function BC(UU) {
      const pU = null !== UU && void 0 !== UU ? UU : document.createElement("canvas");
      pU.id = "wasm-game-canvas", (0, ah.n)();
      const aU = (0, UE.g)(),
        EU = (0, UE.i)(aU);
      pU.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, NE.g)(pU, EU), (0, UE.c)(pU, aU), pU.width = EU.bufferWidth, pU.height = EU.bufferHeight;
      const cU = document.createElement("div");
      return cU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", cU.append(pU), rV(cU, VK), bK = cU, document.body.append(cU), pU
    }

    function uC() {
      return null !== jn && PC()
    }

    function YC() {
      var UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU, TU, fU;
      fK = !0, AK.stop(), vK.end(), null === (UU = OM) || void 0 === UU || UU.stopped(), OM = null, (0, Bh.endLookDebugTake)(), pD = null, tV(), (0, Oa.Q)().unlockPointer(), (0, Oa.M)(null), null === (pU = mA) || void 0 === pU || pU(), mA = null, null === (aU = (0, Up.x)()) || void 0 === aU || aU.followCursorAim(null), (0, qa.H)(), (0, Up.f)(), lA.stop(), null === (EU = SM) || void 0 === EU || EU(), SM = null, null === (cU = iM) || void 0 === cU || cU(), iM = null, null === (XU = jM) || void 0 === XU || XU(), jM = null, (0, hs.m)(), null === (dU = uM) || void 0 === dU || dU.stop(), uM = null, null === (HU = YM) || void 0 === HU || HU.stop(), YM = null, (0, VX.n)(null), null === (sU = LA) || void 0 === sU || sU(), LA = null, null === (hU = GA) || void 0 === hU || hU.stop(), GA = null, null === (DU = eA) || void 0 === DU || DU.stop(), eA = null, null !== (vU = WA) && void 0 !== vU && null !== (AU = vU.textures) && void 0 !== AU && AU.assets && (0, as.l)(null), null === (nU = WA) || void 0 === nU || nU.stop(), WA = null, qA = null;
      const WU = QA;
      QA = null, WU && (WU.stop(), sr(WU)), null === (MU = En) || void 0 === MU || MU.dispose(), En = null, null === (KU = cn) || void 0 === KU || KU.dispose(), cn = null, null === (VU = wA) || void 0 === VU || VU.stop(), wA = null, null === (bU = Un) || void 0 === bU || bU(), Un = null, null === (CU = kA) || void 0 === CU || CU(), kA = null, null === (rU = oA) || void 0 === rU || rU.stop(), oA = null, null !== Rn && (clearTimeout(Rn), Rn = null), null === (TU = gA) || void 0 === TU || TU.stop(), gA = null, aV(), Xs.b.release(), uV();
      const qU = pn;
      pn = null;
      try {
        null === qU || void 0 === qU || qU.dispose()
      } catch (lU) {
        console.warn(`${kv} the sky's images didn't release`, lU)
      }(0, wH.k)(null), null === (fU = CA) || void 0 === fU || fU.pagePreviews().endSession(null === (0, Qp.l)())
    }

    function NC(UU) {
      if (!(0, hU.g)() || null !== FK) return;
      let pU = null,
        aU = null,
        EU = !1,
        cU = !1;
      const XU = {
        cancel: () => {
          var UU;
          EU = !0, cU || (0, hs.c)().releaseHeld(), null !== pU && (clearTimeout(pU), pU = null), null === (UU = aU) || void 0 === UU || UU(), aU = null, FK === XU && (FK = null)
        }
      };
      FK = XU;
      let dU = performance.now();
      const HU = () => {
          pU = setTimeout(sU, 500)
        },
        sU = () => {
          var sU, hU;
          if (pU = null, EU) return;
          const DU = (vU = LC(UU())).on ? vU.playPage ? vU.sessionLive ? vU.inGame ? {
            reason: "inGame",
            wait: "never"
          } : vU.replay ? {
            reason: "replay",
            wait: "never"
          } : vU.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : vU.loaderCan ? vU.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : vU.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : vU.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : vU.previewsOpen ? {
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
          var vU;
          if (null === DU) return cU = !0, XU.cancel(), void GC();
          const AU = null !== (sU = null === (hU = CA) || void 0 === hU ? void 0 : hU.pagePreviews()) && void 0 !== sU ? sU : null;
          if ("previews" !== DU.wait || null === AU) return "poll" !== DU.wait || performance.now() - dU >= 15e3 ? (XU.cancel(), void console.info(`${kv} core kept: ${DU.reason}`)) : void HU();
          aU = AU.onIdle((() => {
            aU = null, EU || (dU = performance.now(), HU())
          }))
        };
      (0, hU.c)().then((UU => {
        if (!EU) {
          if (null !== UU) return XU.cancel(), void console.info(`${kv} core kept: ${UU}`);
          dU = performance.now(), HU()
        }
      }))
    }

    function LC(UU) {
      var pU, aU;
      const EU = TA;
      return {
        on: (0, hU.g)(),
        playPage: KK,
        sessionLive: PA && null !== EU && !EU.isStopped && !fK && !RK,
        inGame: null !== jn || null !== Qn || null !== hM,
        replay: UU,
        leaveShown: null !== AM || null !== On,
        socketOpen: null !== NA && !NA.left,
        leaveUnwalked: zn || Pn || Fn,
        previewsOpen: null !== CA && !CA.pagePreviews().canDropInstance(),
        previewsStopped: null !== (pU = null === (aU = CA) || void 0 === aU ? void 0 : aU.pagePreviews().isStopped) && void 0 !== pU && pU,
        loaderCan: (0, tp.b)()
      }
    }

    function GC() {
      var UU, pU, aU, EU, cU, XU, dU, HU;
      const sU = TA;
      if (null === sU) return;
      const hU = performance.now();
      let DU = null;
      try {
        DU = (0, Qp.p)()
      } catch {
        DU = null
      }
      const vU = null === DU ? 0 : DU.buffer.byteLength / 1048576;
      sU.retire(), YC(), null === (UU = lK) || void 0 === UU || UU(), lK = null;
      const AU = null === (pU = null === (aU = CA) || void 0 === aU ? void 0 : aU.pagePreviews().dropInstance()) || void 0 === pU || pU;
      null === (EU = qK) || void 0 === EU || null === (cU = EU.__destroy_into_raw) || void 0 === cU || cU.call(EU), qK = null, (0, dE.s)(null), TA = null, FA = null, AA = null, nA = null, CM = !1, qM = null, (0, Ra.f)(null), ac(null), rM = null, ns.b.setStillSource(null), BM = null, dn = null, Xn = !1, iK.forgetInstance(), null === (XU = CA) || void 0 === XU || XU.pageBuiltInAnimationPack().forgetInstance(), null === (dU = wa.wasmNetReady) || void 0 === dU || dU.call(wa, (() => 0)), delete window[sh], tA = null;
      const nU = CK;
      if (CK = null, null !== nU && Ga.e.drop(nU.surface), rK = null === nU ? 0 : ua(nU), null === (HU = bK) || void 0 === HU || HU.remove(), bK = null, AU) {
        try {
          var MU;
          null === (MU = DU) || void 0 === MU || MU.grow(0)
        } catch (KU) {
          console.warn(`${kv} the old core's memory would not detach its views`, KU)
        }(0, nh.h)(), (0, tp.s)() ? (DU = null, PA = !1, zA = xA(), fK = !1, RK = !0, PK++, lA.resume(), (0, xs.e)(), globalThis.__bloxdCoreRecycles = PK, console.info(`${kv} core recycled: ${vU.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-hU)} ms`)) : Kb("the loader kept the core's instance as it recycled")
      } else Kb("the previews kept the page's renderer as the core recycled")
    }

    function SC() {
      lA.freeSounds()
    }

    function iC() {
      const UU = new Zh.d(null, {
          storedChunks: () => 0,
          gpuBytes: () => rK,
          jsHeapBytes: Zh.k,
          jsHeapFloorBytes: (0, Zh.i)((0, kc.d)())
        }),
        pU = (0, Qp.K)() ? (0, Qp.p)().buffer.byteLength : 0;
      return UU.read(pU), {
        wasmMainMiB: Math.round(pU / 1048576 * 10) / 10,
        wasmWorkersMiB: 0,
        coreRecycles: PK,
        ...UU.snapshot(),
        renderBackend: (0, xs.O)(),
        dpr: window.devicePixelRatio
      }
    }

    function jC() {
      var UU;
      if (null === (UU = FK) || void 0 === UU || UU.cancel(), !RK) return;
      RK = !1;
      const pU = performance.now();
      LK(WK, (() => {})), zA.then((UU => {
        console.info(`${kv} core rebooted after recycle ${PK}: ${null===UU?"failed":"running"} in ${Math.round(performance.now()-pU)} ms`)
      }))
    }

    function eC(UU, pU) {
      var aU, EU;
      const cU = null !== (aU = null === (EU = QA) || void 0 === EU ? void 0 : EU.details()) && void 0 !== aU ? aU : {},
        XU = UU.site === gv || UU.site === mv || UU.site === Yc.RENDER_RELOAD_SITE || UU.site === wv ? UU.error instanceof WebAssembly.RuntimeError || UU.error instanceof lE.c : !(0, ZE.C)(UU.error) && (0, sc.E)(UU);
      XU && UU.error instanceof Error && (0, Qp.L)(UU.error);
      const dU = XU || UU.site === sc.p ? (0, Yc.readTrap)(UU.error) : null,
        HU = null !== dU && (0, CE.f)(dU.kind, dU.refusedBytes) ? dU.refusedBytes : 0,
        sU = (0, xc.p)(),
        hU = null === tA ? (0, JH.o)(QC(), HU, sU) : tA.ceilingMayRefuse(HU, sU),
        DU = HU > 0 && !hU && Vb() && !(0, xs.i)() ? (0, xc.q)() : void 0;
      var vU;
      if (YC(), (0, xs.i)()) return MK.releaseNow(), console.warn(`${kv} the session stopped at ${UU.site} as the page reloads`, UU.error), void((0, ZE.C)(UU.error) || (null === (vU = UU.header) || void 0 === vU ? void 0 : vU.lastError) === ME.$.CoreBusy || (0, Yc.reportStoppedCore)(UU, pU, dU, {
        memoryDetails: cU,
        memoryStep: DU
      }));
      (0, Yc.showCrash)(UU, pU, dU, {
        memoryDetails: cU,
        memoryStep: DU
      })
    }

    function QC() {
      try {
        return (0, Qp.p)().buffer.byteLength
      } catch {
        return 0
      }
    }

    function tC(UU) {
      var pU, aU;
      let {
        text: EU,
        reload: cU,
        stillBlocked: XU
      } = UU;
      if (TK) return;
      TK = !0;
      const dU = JC(EU, !1);
      (0, Yc.reportNoGraphicsScreen)(dU, "final"), pK.done(), (0, ec.kb)(), null === (pU = AM) || void 0 === pU || pU.abort(), AM = null, Xs.b.release();
      const HU = KK ? null !== (aU = EU.cancel) && void 0 !== aU ? aU : "general:back" : null;
      yC({
        ...dU,
        cancel: HU
      }, cU, null === XU ? null : {
        ...XU,
        cancel: HU
      })
    }

    function JC(UU, pU) {
      if ("graphicsLost" !== UU.noGraphics || !(0, ZE.Bb)((0, ZE.Qb)())) return UU;
      return {
        ...(pU ? Fp.q : Fp.z)("noContext", (0, Ls.c)()),
        cancel: UU.cancel
      }
    }
    async function yC(UU, pU, aU) {
      let EU = UU;
      for (; await Lp(EU) && pU;) {
        if (null === aU || La(!1) || La(!0)) return void(0, Ap.j)();
        EU = JC(aU, !0)
      }
      KK && (0, Ap.f)("/")
    }

    function kC(UU, pU) {
      const aU = performance.now();
      return !(aU - Bn[UU] < sA) && (Bn[UU] = aU, console.warn(`${kv} ${pU}`), !0)
    }

    function oC(UU) {
      const {
        input: pU,
        net: aU,
        worker: EU
      } = UU.rings, cU = UU.optionsDropped, XU = pU.dropped + cU + aU.dropped + EU.dropped + Yn;
      XU !== un && kC("dropped", `${XU} records dropped so far (input ${pU.dropped}, options ${cU}, net ${aU.dropped}, worker ${EU.dropped}, net-out ${Yn})`) && (un = XU)
    }

    function gC() {
      var UU, pU;
      const aU = (0, jc.f)();
      if (null === aU) return null;
      const EU = (0, ss.j)((0, XX.i)(aU), (0, hs.c)().distanceCeiling());
      return {
        ...EU,
        horizontal: Math.min(EU.horizontal, null !== (UU = null === (pU = QA) || void 0 === pU ? void 0 : pU.shedDistanceInUse()) && void 0 !== UU ? UU : 1 / 0)
      }
    }

    function mC() {
      var UU;
      return !1 === (null === (UU = TA) || void 0 === UU ? void 0 : UU.isStopped) ? TA.addDistanceInUse() : null
    }

    function wC(UU) {
      var pU;
      return (null === (pU = CK) || void 0 === pU ? void 0 : pU.surface) === UU
    }

    function OC() {
      (0, Pa.l)() && mn()
    }
    const Ur = new WeakSet;

    function pr(UU) {
      Ur.has(UU) || (Ur.add(UU), UU.addEventListener("webglcontextlost", (() => {
        var pU;
        if (!wC(UU)) return;
        const aU = null !== jn && PC(),
          EU = null === (pU = window.bloxdRenderDebug) || void 0 === pU ? void 0 : pU.vaos;
        setTimeout((() => {
          var UU, pU, cU, XU;
          null === (UU = NM) || void 0 === UU || UU.glContextLost(aU, EU, null !== (pU = null !== (cU = mC()) && void 0 !== cU ? cU : null === (XU = gC()) || void 0 === XU ? void 0 : XU.horizontal) && void 0 !== pU ? pU : null)
        }), 0)
      })))
    }

    function ar(UU) {
      try {
        var pU, aU;
        const EU = (0, UE.g)(),
          {
            bufferWidth: cU,
            bufferHeight: XU
          } = (0, UE.i)(EU);
        return {
          backend: XE.d[UU],
          device: (0, yc.b)(),
          reach: null === jn ? null : null !== (pU = null === (aU = dn) || void 0 === aU ? void 0 : aU.reachInJoinedGame()) && void 0 !== pU ? pU : null,
          pixelN: EU.n,
          pixels: cU * XU,
          samples: zM
        }
      } catch (EU) {
        return console.warn("Failed to read what the page draws for its GPU memory", EU), null
      }
    }

    function Er(UU, pU, aU) {
      const EU = fM.read(aU, UU.sunShadowsHeld(), performance.now(), Wn, (() => ar(pU)));
      null !== EU && (0, KU.E)(EU)
    }

    function cr(UU) {
      var pU, aU;
      return {
        samples: CM ? zM : null,
        sunShadows: UU,
        renderDistance: null !== (pU = null === (aU = gC()) || void 0 === aU ? void 0 : aU.horizontal) && void 0 !== pU ? pU : null
      }
    }

    function Xr(UU) {
      tn = UU, (0, ec.X)()
    }

    function dr() {
      var UU, pU, aU;
      const EU = gC();
      return {
        ...null === (UU = QA) || void 0 === UU ? void 0 : UU.pageKillSnapshot(),
        renderDistance: null !== (pU = null === EU || void 0 === EU ? void 0 : EU.horizontal) && void 0 !== pU ? pU : null,
        renderDistanceVertical: null !== (aU = null === EU || void 0 === EU ? void 0 : EU.vertical) && void 0 !== aU ? aU : null,
        chunkCap: JA,
        budgetBasis: yA,
        renderBackend: (0, xs.O)(),
        adPreload: Jn,
        ...(0, hs.c)().snapshot(),
        ...PK > 0 && {
          coreRecycles: PK
        },
        ...(0, mU.d)(),
        ...(0, Dh.e)(),
        ...(0, Qc.e)(tn)
      }
    }

    function Hr() {
      var UU, pU, aU, EU;
      if (null === QA) return RK ? iC() : {};
      const cU = null !== (UU = null === (pU = BM) || void 0 === pU ? void 0 : pU.canvas) && void 0 !== UU ? UU : null;
      return {
        ...QA.pageKillSnapshot(),
        renderBackend: (0, xs.O)(),
        canvasW: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.width) && void 0 !== aU ? aU : null,
        canvasH: null !== (EU = null === cU || void 0 === cU ? void 0 : cU.height) && void 0 !== EU ? EU : null,
        canvasMP: null === cU ? null : Math.round(cU.width * cU.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === cU ? null : zM,
        ...PK > 0 && {
          coreRecycles: PK
        }
      }
    }

    function sr(UU) {
      var pU;
      console.info(`${kv} wasm memory at the session's end`, UU.details());
      const aU = navigator.deviceMemory;
      (0, CU.logClientMeasurement)("wasm_memory_end", xh(UU.pageKillSnapshot(), Mp.e.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (pU = (0, xs.O)()) && void 0 !== pU ? pU : "none",
        os: (0, tc.getOperatingSystem)(),
        deviceMemory: String(null !== aU && void 0 !== aU ? aU : "unreported")
      })
    }

    function hr() {
      null !== QA && (QA.refreshStats(), sr(QA))
    }

    function Dr(UU, pU) {
      if (!UU.isStopped) try {
        pU()
      } catch (aU) {
        UU.crash(sc.t, aU)
      }
    }

    function vr() {
      return SA ??= aU.e(99).then((() => aU(56645))).catch((UU => {
        throw SA = null, UU
      })), SA
    }
    async function Ar() {
      const {
        createWorldgenWorker: UU,
        worldgenWorkerReady: pU
      } = await vr();
      return await pU(), UU
    }

    function nr(UU) {
      var pU;
      null === (pU = SA) || void 0 === pU || pU.then(UU, (() => {}))
    }

    function Mr() {
      clearTimeout(YA), YA = setTimeout((() => {
        ib() && nr((UU => {
          let {
            prefetchWorldgenWorker: pU
          } = UU;
          pU()
        }))
      }), vA)
    }
    const Kr = {
        joined: () => jn,
        halted: () => fK
      },
      Vr = {
        count: 0
      };

    function br(UU, pU, aU) {
      return vr().then((UU => {
        let {
          prefetchWorldgenWorker: pU
        } = UU;
        pU()
      }), (() => {})), new VD({
        module: (0, Qp.q)(),
        decodeSettings: UU => {
          const pU = (0, Up.x)();
          if (null === pU) throw new Error("no game code to decode the world-gen seed with");
          return pU.decodeMapSettings(UU)
        },
        loadWorker: Ar,
        onMapWithoutWorldgen: () => {
          nr((UU => {
            let {
              stopWorldgenWorkerPrefetch: pU
            } = UU;
            pU()
          }))
        },
        onLoadFailed: UU => {
          (0, Yc.reportWorldgenLoadFailure)(UU, RA)
        },
        onWorkerLost: (UU, pU) => {
          CD(UU, pU, {
            scriptUrl: async () => {
              const {
                worldgenWorkerScriptUrl: UU
              } = await vr();
              return UU()
            },
            staleOr: (UU, pU) => Rr(UU, pU, {
              stillWanted: aU
            }),
            report: pU => {
              (0, Yc.reportWorldgenWorkerLost)(UU, pU, RA, {
                build: (0, MH.g)(),
                ageMs: (0, ec.E)()
              })
            }
          })
        },
        traps: Vr,
        onWorkerTrapped: (UU, pU, aU) => {
          (0, Yc.reportWorldgenWorkerTrapped)(UU, pU, aU, RA)
        },
        onStartTimeout: UU => {
          (0, Yc.reportWorkerStartTimeout)(sc.A, UU, RA)
        },
        onGaveUp: UU => {
          (0, Yc.reportWorldgenGaveUp)(UU, RA)
        },
        onMemoryStats: UU => {
          var pU;
          null === (pU = QA) || void 0 === pU || pU.noteWorldgen(UU)
        },
        onMemoryGone: () => {
          var UU;
          null === (UU = QA) || void 0 === UU || UU.worldgenGone()
        },
        write: (aU, EU, cU, XU, dU) => {
          Dr(UU, (() => {
            UU.rings.worker.writeWorkerRecord(aU, EU, cU, 0, XU, dU) || UU.crash(sc.A, `a world-gen record of kind ${EU} did not fit the worker-in ring`)
          })), pU()
        }
      })
    }

    function Cr(UU, pU) {
      return new eH({
        module: (0, Qp.q)(),
        loadWorkers: async () => {
          const [{
            createMeshWorker: UU
          }, pU] = await Promise.all([aU.e(59).then((() => aU(56653))), Promise.resolve().then((() => aU(106))).then((UU => {
            let {
              isMobile: pU
            } = UU;
            return pU()
          }), (() => !1))]);
          return {
            create: UU,
            count: (0, Ma.e)(pU),
            maxKeptLightStates: pU || (0, na.l)() ? 1 : void 0
          }
        },
        write: (aU, EU, cU, XU, dU, HU) => {
          (0, Sd.w)(), Dr(UU, (() => {
            UU.rings.worker.writeWorkerRecord(aU, EU, cU, XU, dU, HU) || UU.crash(sc.j, `a meshing record of kind ${EU} did not fit the worker-in ring`)
          })), pU()
        },
        onWorkerLost: UU => {
          (0, Yc.reportWorkerLost)(sc.j, UU, RA)
        },
        onLightFault: (UU, pU) => {
          (0, Yc.reportLightFault)(UU, pU, RA)
        },
        onStartTimeout: UU => {
          (0, Yc.reportWorkerStartTimeout)(sc.j, UU, RA)
        },
        onMemoryStats: (UU, pU) => {
          var aU;
          null === (aU = QA) || void 0 === aU || aU.noteMeshWorker(UU, pU)
        },
        onMemoryGone: UU => {
          var pU;
          null === (pU = QA) || void 0 === pU || pU.meshWorkerGone(UU)
        },
        fail: (pU, aU) => {
          const EU = () => {
            UU.crash(sc.j, void 0 === aU ? pU : new Error(pU, {
              cause: aU
            }))
          };
          void 0 !== aU ? Rr({
            site: sc.j,
            error: aU
          }, EU) : EU()
        }
      })
    }

    function rr(UU, pU, aU) {
      Dr(UU, (() => {
        UU.rings.net.writeFrame(pU, aU) || UU.crash(sc.m, `a socket frame of ${aU.byteLength} bytes did not fit the net-in ring`)
      }));
      const EU = UU.rings.net.cursor >= aA;
      !Tr() && (EU || UU.netWrittenSinceFrame >= pA) && wb(UU, !1, document.hidden ? "all" : "budget", !0, "socket"), Wr(UU)
    }

    function Tr() {
      return performance.now() - Math.max(Cn, rn) >= hA
    }

    function fr(UU) {
      const pU = document.hidden || qn ? "all" : "budget";
      qn = !0;
      const aU = wb(UU, !1, pU, !0, "starved");
      var EU;
      aU && (oC(UU), null === (EU = QA) || void 0 === EU || EU.afterFrame());
      return aU
    }

    function Wr(UU) {
      UU.isStopped || 0 === UU.rings.net.cursor || Tr() && !fr(UU) || UU.rings.net.cursor > 0 && performance.now() - rn >= hA / 2 && qr(UU)
    }

    function qr(UU) {
      Rn ??= setTimeout((() => {
        Rn = null, Wr(UU)
      }), hA)
    }

    function lr(UU, pU) {
      let EU = !1,
        cU = null,
        XU = null;
      const dU = {
          onUnavailable: (aU, EU) => {
            XU ??= Rr({
              site: Yc.MODEL_POOL_SITE,
              error: aU,
              urls: EU
            }, (() => {
              (0, Yc.reportModelPoolFailure)(aU, UU)
            }), {
              stillWanted: pU
            })
          },
          onWorkerLost: pU => {
            (0, Yc.reportWorkerLost)(Yc.MODEL_POOL_SITE, pU, UU)
          },
          onModuleRetry: (pU, aU) => {
            (0, Yc.reportModelsModuleRetry)(pU, aU, UU)
          }
        },
        HU = aU.e(61).then((() => aU(56655))).then((UU => {
          let {
            pageModelPool: pU
          } = UU;
          if (EU) return null;
          const aU = pU(dU);
          return cU = aU.unlisten, OA = aU.pool, bV(), aU.pool
        }), (UU => (EU || dU.onUnavailable(UU, void 0), null)));
      return Un = () => {
        var UU;
        EU = !0, null === (UU = cU) || void 0 === UU || UU(), OA = null
      }, (UU, pU) => HU.then((aU => {
        var EU;
        return null !== (EU = null === aU || void 0 === aU ? void 0 : aU.build(UU, pU)) && void 0 !== EU ? EU : (0, Ds.u)(UU, "the model workers did not load")
      })).then((UU => null !== XU && (0, Ds.l)(UU) ? XU.then((() => UU)) : UU))
    }

    function Rr(UU, pU) {
      return VH(UU, pU, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: YC
      })
    }
    let Fr = !1;

    function Pr() {
      return Fr = !0, Yb(...arguments)
    }

    function Ir(UU) {
      np(Zb, UU)
    }
    let Zr = !1,
      xr = null,
      zr = !1,
      Br = !1;

    function ur() {
      var UU;
      Zr || (Zr = !0, Ip = (UU, pU) => (0, Cp.G)(rp.f.get().getCurrentLanguageCode(), UU, pU), NK("play", Dp), (0, nU.q)(new gr), HU.gameBridge.attach(wU.d), ir().catch((() => {})), (0, Up.z)((UU => {
        Wp(UU.setTextHost)
      })), UU = Lr, nM.add(UU), An((UU => {
        Nr(Yr[UU])
      })))
    }
    const Yr = {
      booted: XU.l.INITIALISE_NOA,
      texturesIn: XU.l.REGISTRATION,
      modelsIn: XU.l.SETUP_LIFEFORMS
    };

    function Nr(UU) {
      sU.n.Ov("matchmakeAndPlayStepCompleted", {
        step: UU,
        totalSubSteps: 1
      })
    }

    function Lr(UU) {
      if (!zr) return;
      const {
        gameNameWithVariation: pU,
        lobbyName: aU
      } = (0, nU.b)();
      if (UU.code === EU.c.serverUpdating.code && !(0, nU.m)()) return (new gr).leaveLive(), void Sr(pU, aU);
      yU.e.leftGame(pU, UU.code), sU.n.Ov("unwantedLeftGame", {
        reason: Gr(UU),
        requiresRefresh: UU.requiresRefresh,
        canReconnect: null !== UU.reconnect,
        automaticallyReconnect: UU.reconnecting,
        canPlayAgain: UU.canPlayAgain,
        gameNameWithVariation: pU,
        lobbyName: aU,
        leaveCode: UU.code
      }), (new gr).leaveLive()
    }

    function Gr(UU) {
      return null !== UU.reasonKey ? {
        translationKey: UU.reasonKey
      } : "gameOrPluginKick" === UU.name ? (0, Gp.c)(UU.reason) : `You have disconnected from the server.\n${UU.reason}`
    }

    function Sr(UU, pU) {
      var EU;
      EU = (0, DU.A)(UU, pU), Promise.resolve().then((() => aU(2071))).then((UU => {
        let {
          navigatePreserveSearch: pU
        } = UU;
        pU(EU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", UU), (0, Ap.f)(EU)
      }))
    }

    function ir() {
      return xr ??= Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(123), aU.e(315), aU.e(351), aU.e(352), aU.e(113), aU.e(339), aU.e(125), aU.e(310), aU.e(127), aU.e(65)]).then((() => aU(45317))).then((UU => {
        try {
          UU.attachPlayGameSources()
        } catch (pU) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", pU), RV(pU), pU
        }
      }), (UU => {
        throw xr = null, new Up.d(UU)
      })), xr
    }

    function jr() {
      const UU = (0, pp.d)().catch((UU => {
        throw new Up.d(UU)
      }));
      return Promise.all([ir(), UU]).then((() => {}))
    }
    async function er(UU, pU) {
      ur(), Fr = !0, zr = !0;
      let aU = {
          place: UU.place,
          matchedAt: UU.matchedAt
        },
        dU = UU.place.gameNameWithVariation;
      const HU = (0, AU.e)();
      let sU = null;
      const hU = await JK({
        matchmake: async () => {
          let pU = aU;
          if (aU = null, null === pU) {
            const aU = await UU.rematch();
            if (aU.isError()) throw sU = aU.asError().forward(), new Error(aU.asError().message);
            pU = {
              place: aU.getValue(),
              matchedAt: performance.now()
            }
          }
          dU = pU.place.gameNameWithVariation, await (0, VU.g)();
          return {
            target: await (0, cp.h)(UU.userContext, pU.place, xb(), HU),
            matchedAt: pU.matchedAt,
            freshMs: cp.e
          }
        },
        pageReady: jr,
        onFailure: (UU, pU) => {
          null === sU && tK(UU, {
            sinceJoinStartMs: pU,
            game: dU
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => UU.userContext.invalidateTrafficCode(),
        signal: pU
      });
      switch (hU.kind) {
        case "joined":
          if (HU) {
            setTimeout((() => {
              eU.ready()
            }), 0);
            const {
              game: UU
            } = hU;
            (0, AU.v)((() => {
              UU.endJoinAd() && ((0, KU.G)(), eU.adEnded())
            }))
          }
          return Br || (Br = !0, (0, tU.b)()), zr ? (Nr(XU.l.CONNECT_TO_GAME_SERVER), Nr(XU.l.SHADER_PACK), UV() && (0, QU.reportShaderPackSession)(UU.userContext, dU).catch((UU => {
            console.error("Failed to report the shader pack session", UU)
          })), Qr(), cU.c.value(void 0)) : or("The server ended the game as it joined");
        case "failed":
          if (!hU.reloading) {
            if (null !== sU) return sU;
            if ((hU.error instanceof ap.q || hU.error instanceof ap.d) && hU.error.code === EU.c.serverUpdating.code) {
              if (pU.aborted) return or("Left the game while it loaded");
              const {
                gameNameWithVariation: UU,
                lobbyName: aU
              } = (0, nU.b)();
              return Sr(UU, aU), or("The server is updating")
            }
            return hU.error instanceof vp.d ? cU.c.errorWithCode(hU.error.messageKey, XU.l.SHADER_PACK, {
              severity: "medium"
            }) : cU.c.errorWithCode(yr(hU.error), XU.l.CONNECT_TO_GAME_SERVER, {
              error: Jr(hU.error) ? hU.error : void 0,
              severity: kr(hU.error),
              gameServerUnreachable: (0, Ep.b)(hU.error),
              joinFailure: (0, Ep.h)(hU.error),
              rematch: (0, kU.c)(hU.error),
              gameRefused: (0, oU.b)(hU.error)
            })
          }
          return or("Reloading into the new build");
        case "stopped":
          return or("The game client stopped, and shows why");
        case "Fp":
          return or("Left the game while it loaded")
      }
    }

    function Qr() {
      const UU = pV();
      null !== UU && (0, QU.reportShaderPackCouldntRun)(UU)
    }

    function tr(UU) {
      return UU instanceof ap.q || UU instanceof ap.d && "attach" !== UU.stage
    }

    function Jr(UU) {
      return !(UU instanceof ap.z) && !tr(UU) && void 0 === (0, Ep.b)(UU)
    }

    function yr(UU) {
      return UU instanceof ap.z || UU instanceof gU.D ? UU.message : tr(UU) ? (0, OU.g)(UU.code, UU.serverText) : OU.b
    }

    function kr(UU) {
      return tr(UU) ? UU instanceof ap.d && (0, OU.e)(UU.code).requiresRefresh ? "medium" : "low" : Jr(UU) || UU instanceof ap.z ? "medium" : "low"
    }

    function or(UU) {
      return cU.c.errorWithCode(UU, XU.l.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Fp: !0
      })
    }
    class gr {
      leave(UU) {
        if ((0, mU.b)()) {
          var pU, aU;
          if ((0, dU.e)()) return;
          (0, MU.c)(!0 === (null === (pU = (0, mU.o)()) || void 0 === pU || null === (aU = pU.currentViewer) || void 0 === aU ? void 0 : aU.unsavedChanges), UU)
        } else this.leaveLive()
      }
      leaveLive() {
        var UU;
        Fr && (null === (UU = xb()) || void 0 === UU || UU.endGamePack());
        if (!zr) return;
        zr = !1, (0, JU.f)();
        try {
          var pU;
          null === (pU = (0, Up.x)()) || void 0 === pU || pU.clearWasmCameraScreen()
        } catch (EU) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", EU)
        }
        const {
          gameNameWithVariation: aU
        } = (0, nU.b)();
        try {
          nV((0, hU.g)())
        } finally {
          (0, nU.s)({
            websocketUrl: null
          }), sU.n.Ov("leaveGame", {
            gameNameWithVariation: aU
          }), (0, vU.T)(), NC(mU.b)
        }
      }
      isReplay() {
        return (0, mU.b)()
      }
    }
  },
  45188: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      e: () => EU,
      i: () => HU,
      m: () => dU
    });
    const EU = 12e4,
      cU = 3e4,
      XU = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: UU => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        })
      };

    function dU(UU) {
      return `it sent no start within ${Math.round(UU)} ms`
    }
    class HU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XU;
        this.timeoutMs = UU, this.onTimeout = pU, this.now = aU, this.visibility = EU, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = EU.listen((() => {
          this.onVisibility()
        })), EU.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const UU = this.step;
        return null === UU ? 0 : Math.min(this.now() - UU.at, UU.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const UU = this.timeoutMs - this.counted;
        if (UU <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const pU = Math.min(UU, 5e3);
        this.step = {
          at: this.now(),
          ms: pU
        }, this.arm(pU, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(UU, pU) {
        this.timer = setTimeout((() => {
          this.timer = null, pU()
        }), UU)
      }
    }
  },
  40100: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(951);

    function cU(UU) {
      return [Math.max(EU.f.maxChunkHorizAddDistance, UU[0]), Math.max(EU.f.maxChunkVertAddDistance, UU[1])]
    }
  },
  10437: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      c: () => cU,
      e: () => XU,
      f: () => dU,
      j: () => HU
    });
    const EU = "cf-";

    function cU(UU) {
      return `${EU}${UU}`
    }

    function XU(UU) {
      return UU.slice(EU.length)
    }

    function dU(UU) {
      return UU.startsWith(cU("game-server-"))
    }

    function HU(UU) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
    }
    const sU = "ipv6_unsupported"
  },
  45101: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    const EU = {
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
for (const UU in modules) Object.freeze(modules[UU]);