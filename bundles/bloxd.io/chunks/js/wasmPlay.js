export const id = 91;
export const ids = [90, 91];
export const modules = {
  43179: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      h: () => vw,
      k: () => bw,
      m: () => Cw,
      n: () => Sw,
      o: () => Ww
    });
    var sw = xw(66),
      Kw = xw(986);
    const ow = {
      frame: ww => {
        const dw = requestAnimationFrame((() => {
          ww()
        }));
        return () => {
          cancelAnimationFrame(dw)
        }
      },
      afterFrame: ww => {
        const dw = setTimeout(ww, 0);
        return () => {
          clearTimeout(dw)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class vw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw.e,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ww, this.page = dw, this.onHiddenMount = xw, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ww(), () => {}) : (dw ? this.waiting.unshift(ww) : this.waiting.push(ww), this.schedule(), () => {
          const dw = this.waiting.indexOf(ww);
          dw >= 0 && (this.waiting.splice(dw, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ww) {
        this.finishing = !0, this.allMounted.length = 0;
        const dw = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ww() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(dw))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? dw() : this.page.afterFrame(dw)
      }
      whenAllMounted(ww) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ww(), () => {}) : (this.allMounted.push(ww), () => {
          const dw = this.allMounted.indexOf(ww);
          dw >= 0 && this.allMounted.splice(dw, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const dw = performance.now();
        for (; this.waiting.length > 0 && ww() && (this.mountNext(), !(performance.now() - dw >= 30)););
      }
      mountWhile(ww) {
        for (; this.waiting.length > 0 && ww();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ww => {
          this.cancelIdle = null, this.mountForTask((() => ww.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ww = this.waiting.shift(),
          dw = !this.shown,
          xw = performance.now();
        try {
          ww()
        } finally {
          dw && this.onHiddenMount(performance.now() - xw), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ww of this.allMounted.splice(0)) ww()
        }
      }
      stop() {
        var ww, dw, xw;
        null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.cancelIdle = null, null === (dw = this.cancelFrame) || void 0 === dw || dw.call(this), this.cancelFrame = null, null === (xw = this.cancelAfterFrame) || void 0 === xw || xw.call(this), this.cancelAfterFrame = null
      }
    }
    let Ow = null;

    function Ww(ww) {
      return Ow = ww, () => {
        Ow === ww && (Ow = null)
      }
    }

    function Sw() {
      var ww;
      null === (ww = Ow) || void 0 === ww || ww.hurry()
    }

    function Cw(ww) {
      null !== Ow ? Ow.finish(ww) : ww()
    }
    const Hw = (0, sw.createContext)(null);

    function bw(ww) {
      let {
        children: dw,
        first: xw = !1
      } = ww;
      const Kw = (0, sw.useContext)(Hw),
        [ow, vw] = (0, sw.useState)(null === Kw);
      return (0, sw.useEffect)((() => {
        if (!ow && null !== Kw) return Kw.request((() => {
          vw(!0)
        }), xw)
      }), [xw, ow, Kw]), ow ? (0, sw.createElement)(sw.Fragment, null, dw) : null
    }
  },
  8232: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw
    });
    var sw = xw(14),
      Kw = xw(17),
      ow = xw(1688),
      vw = xw(2482);
    const Ow = 3e4,
      Ww = 1e3;

    function Sw() {
      return "visible" === document.visibilityState && "inGame" === sw.c.get("gameState") && (0, ow.F)()
    }

    function Cw(ww, dw) {
      (0, vw.p)() || function(ww, dw, xw) {
        let sw = 0;
        const Kw = setInterval((() => {
          dw() && (sw += Ww, sw >= ww && (clearInterval(Kw), xw()))
        }), Ww)
      }(Ow, Sw, (() => {
        dw().then((() => {
          ww(`saved for the player after ${Ow/1e3} s of play`), (0, vw.B)(), Kw.m.Mb("chat", {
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
  13611: (ww, dw, xw) => {
    function sw(ww, dw) {
      return 0 === ww.length ? 0 : ww[Math.min(ww.length - 1, Math.floor(dw * ww.length))]
    }

    function Kw(ww) {
      return ww.toFixed(1)
    }
    xw.d(dw, {
      c: () => Kw,
      g: () => sw
    })
  },
  42648: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      LOOK_DEBUG_HEADER: () => Hw,
      endLookDebugTake: () => nw,
      saveLookCapture: () => Vw,
      startLookDebug: () => Mw
    });
    var sw = xw(8527),
      Kw = xw(2482),
      ow = xw(2792);
    const vw = new Map(Object.entries(sw.F).map((ww => {
      let [dw, xw] = ww;
      return [xw, dw]
    })));

    function Ow(ww) {
      return (0, ow.v)(ww).toFixed(1)
    }

    function Ww(ww, dw) {
      return `camera set by ${vw.get(ww[dw+1])}: heading ${`${Ow(ww[dw+2])} -> ${Ow(ww[dw+4])}`} deg, pitch ${`${Ow(ww[dw+3])} -> ${Ow(ww[dw+5])}`} deg, at ${ww[dw].toFixed(1)} ms`
    }
    var Sw = xw(42650),
      Cw = xw(1271);
    const Hw = 2;

    function bw(ww) {
      return Number.isFinite(ww) ? String(Math.round(10 * ww) / 10) : String(ww)
    }

    function mw(ww) {
      return Number.isFinite(ww) ? ww.toFixed(1) : String(ww)
    }
    class Dw {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.Wk = 0, this.pastLimit = 0, this.lockSkips = 0, this.aD = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Wk > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.Wk > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Yw {
      constructor() {
        var ww = this;
        this.topicOn = (0, Kw.m)("look"), this.remote = (0, Kw.p)(), this.tally = new Dw, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(dw) {
          let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Sw.o.step(dw, xw), !ww.topicOn) return;
          const sw = dw[xw],
            Kw = dw[xw + 1],
            ow = dw[xw + 2],
            vw = dw[xw + 3],
            Ow = dw[xw + 4],
            Ww = dw[xw + 5],
            Cw = dw[xw + 6],
            Hw = dw[xw + 7],
            Dw = dw[xw + 8],
            Yw = dw[xw + 9],
            tw = ww.tally;
          switch (tw.frames++, tw.menuFrames += dw[xw + 10], tw.frozenFrames += dw[xw + 11], tw.locklessFrames += dw[xw + 12], tw.unpointedDrops += dw[xw + 13], tw.menuDrops += dw[xw + 14], tw.frozenDrops += dw[xw + 15], Cw) {
            case Sw.l.idle:
              return void tw.idle++;
            case Sw.l.aD:
              return void tw.aD++;
            case Sw.l.Yk:
              return tw.lockSkips++, void(0 === ow && 0 === vw || ww.outlier(`lock skip dropped raw (${bw(ow)}, ${bw(vw)}) at ${mw(sw)} ms`))
          }
          tw.looked++, Number.isFinite(Kw) && (tw.dtMin = Math.min(tw.dtMin, Kw), tw.dtMax = Math.max(tw.dtMax, Kw), tw.dtSum += Kw, Kw > 0 && (tw.peakRate = Math.max(tw.peakRate, Math.hypot(Ow, Ww) / Kw))), tw.raw[0] += ow, tw.raw[1] += vw, 0 === ow && 0 === vw || tw.rawFrames++, tw.turned[0] += Ow, tw.turned[1] += Ww;
          const Mw = Math.abs(ow) > Yw || Math.abs(vw) > Yw,
            nw = `raw (${bw(ow)}, ${bw(vw)}) over ${mw(Kw)} ms, limit ${bw(Yw)}, filter v (${Hw.toFixed(3)}, ${Dw.toFixed(3)}) px/ms, at ${mw(sw)} ms`;
          Cw === Sw.l.Wk ? (tw.Wk++, ww.outlier(`spike put right: ${nw} -> turned (${bw(Ow)}, ${bw(Ww)})`)) : Mw ? (tw.pastLimit++, ww.outlier(`kept past limit: ${nw}`)) : Kw > 50 && (tw.longFrames++, ww.remote || ww.outlier(`long frame: ${nw}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ww => {
          this.pointerType = ww.pointerType, this.pointerMoved = "pointermove" === ww.type
        }, this.onMouseMove = ww => {
          var dw;
          const xw = null !== document.pointerLockElement;
          if (Sw.o.mouseMove(ww, xw), !this.topicOn) return;
          const sw = this.tally,
            {
              movementX: Kw,
              movementY: ow
            } = ww;
          sw.events++, sw.pointers.set(this.pointerType, (null !== (dw = sw.pointers.get(this.pointerType)) && void 0 !== dw ? dw : 0) + 1);
          const vw = Math.max(Math.abs(Kw), Math.abs(ow));
          sw.eventMax = Math.max(sw.eventMax, vw), vw > 0 && ("touch" !== this.pointerType || this.pointerMoved) && sw.pointerMoves++, vw >= 200 && (sw.bigEvents++, this.eventOutlier(`big mousemove (${Kw}, ${ow}) at ${mw(ww.timeStamp)} ms, lock ${xw?"held":"free"}`))
        }, this.onLockChange = () => {
          const ww = document.pointerLockElement;
          ww ? Sw.o.lockGained() : Sw.o.change(Sw.b.lockLost), this.topicOn && (0, Kw.h)("look", `pointer lock ${ww?`gained (${ww.tagName.toLowerCase()})`:"lost"} at ${mw(performance.now())} ms`)
        }, this.onLockError = () => {
          Sw.o.change(Sw.b.lockError), this.topicOn && (0, Kw.h)("look", `pointer lock request failed at ${mw(performance.now())} ms`)
        }, this.onVisibility = () => {
          Sw.o.change("hidden" === document.visibilityState ? Sw.b.hidden : Sw.b.visible), this.topicOn && (0, Kw.h)("look", `page ${document.visibilityState} at ${mw(performance.now())} ms`)
        }, this.onFocus = () => {
          Sw.o.change(Sw.b.focus)
        }, this.onBlur = () => {
          Sw.o.change(Sw.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ww = this.tally;
          if (this.tally = new Dw, !ww.moved()) return;
          if (this.remote && !ww.hasEvent()) {
            const dw = performance.now();
            if (!ww.unlooked() || dw - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = dw
          }
          const dw = ww.looked > 0 ? ww.dtSum / ww.looked : NaN,
            xw = [`${ww.frames} frames (${ww.looked} looked, ${ww.idle} idle${"wasm"===Sw.o.client?`, ${ww.aD} carried`:""})`, `dt avg ${mw(dw)} min ${mw(ww.dtMin)} max ${mw(ww.dtMax)}, ${ww.longFrames} long`, `${ww.events} mousemoves (max ${bw(ww.eventMax)} px, ${ww.bigEvents} big)`, `raw (${bw(ww.raw[0])}, ${bw(ww.raw[1])}) turned (${bw(ww.turned[0])}, ${bw(ww.turned[1])})`, `peak ${ww.peakRate.toFixed(2)} px/ms`, `put right ${ww.Wk}, past limit ${ww.pastLimit}, lock skips ${ww.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ww.dropped > 0 && xw.push(`${ww.dropped} doubled spike copies dropped`), ww.cameraSets > 0 && xw.push(`${ww.cameraSets} camera sets`), ww.cameraSetsLost > 0 && xw.push(`${ww.cameraSetsLost} camera set records lost`), ww.lost > 0 && xw.push(`${ww.lost} records lost`), ww.suppressed > 0 && xw.push(`${ww.suppressed} outlier lines not shown`), (0, Kw.h)("look", `1s: ${xw.join("; ")}`);
          const sw = [];
          ww.events > 0 && sw.push(`moves by pointer: ${Array.from(ww.pointers,(ww=>{let[dw,xw]=ww;return`${dw} ${xw}`})).join(", ")}`), "wasm" === Sw.o.client && sw.push(`menu ${ww.menuFrames}, frozen ${ww.frozenFrames}, lockless ${ww.locklessFrames} frames`, `moves dropped: unpointed ${ww.unpointedDrops}, menu ${ww.menuDrops}, frozen ${ww.frozenDrops}`), sw.length > 0 && (!this.remote || ww.inputWorthLogging()) && (0, Kw.h)("look", `1s input: ${sw.join("; ")}`)
        }
      }
      start(ww, dw) {
        if (Sw.o.start(ww, null !== document.pointerLockElement), this.takes = dw, this.topicOn) {
          const {
            screen: dw
          } = window;
          (0, Kw.h)("look", `start: ${ww} client, dpr ${window.devicePixelRatio}, screen ${dw.width}x${dw.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Cw.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ww of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ww, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Kw.g)("look", (() => Sw.o.dumpText()))
        }
      }
      outlier(ww) {
        const dw = this.tally;
        dw.outliers >= 20 ? dw.suppressed++ : (dw.outliers++, (0, Kw.h)("look", ww))
      }
      eventOutlier(ww) {
        const dw = this.tally;
        dw.eventLines >= 10 ? dw.suppressed++ : (dw.eventLines++, (0, Kw.h)("look", ww))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ww = this.takes.look();
        if (ww.length >= Hw) {
          this.counted(Sw.b.stepsLost, ww[0]), this.counted(Sw.b.droppedCopies, ww[1]);
          for (let dw = Hw; dw + Sw.f <= ww.length; dw += Sw.f) this.record(ww, dw)
        }
        const dw = this.takes.cameraSets();
        if (dw.length >= sw.v) {
          this.counted(Sw.b.cameraSetsLost, dw[0]);
          for (let ww = sw.v; ww + sw.w <= dw.length; ww += sw.w) Sw.o.cameraSet(dw, ww), this.topicOn && (this.tally.cameraSets++, this.outlier(Ww(dw, ww)))
        }
      }
      counted(ww, dw) {
        if (0 === dw) return;
        if (Sw.o.change(ww, dw), !this.topicOn) return;
        const xw = this.tally;
        ww === Sw.b.droppedCopies ? xw.dropped += dw : ww === Sw.b.stepsLost ? xw.lost += dw : xw.cameraSetsLost += dw
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let tw = null;

    function Mw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return tw ??= new Yw, tw.start(ww, dw), tw.record
    }

    function nw() {
      var ww;
      null === (ww = tw) || void 0 === ww || ww.endTake()
    }
    async function Vw(ww) {
      var dw;
      null === (dw = tw) || void 0 === dw || dw.takeRecords();
      const {
        clientHintsRead: sw,
        debugDeviceLines: Kw
      } = await xw.e(38).then((() => xw(14146)));
      await sw, Sw.o.save({
        ...ww,
        device: Kw()
      })
    }
  },
  39716: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = new Set(["chunkBorders"])
  },
  42973: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      f: () => sw
    });
    const sw = 3,
      Kw = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39979: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Sw
    });
    var sw = xw(2185),
      Kw = xw(3805);

    function ow(ww) {
      var dw;
      return {
        ...Kw.c.store,
        yaw: Kw.c.store.yaw + (null !== (dw = sw.b[ww].previewYaw) && void 0 !== dw ? dw : 0)
      }
    }

    function vw(ww, dw) {
      ww instanceof Promise ? ww.then(dw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : dw(ww)
    }
    class Ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, vw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var dw;
        this.view = ww, null === (dw = this.opened) || void 0 === dw || dw.show(ww)
      }
      resize(ww, dw) {
        var xw;
        this.size = {
          width: ww,
          height: dw
        }, null === (xw = this.opened) || void 0 === xw || xw.resize(ww, dw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Ww {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), vw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [dw, xw] of this.cosmetics) ww.setCosmetic(dw, xw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.sceneShown && ww.showScene(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, dw) {
        var xw;
        this.cosmetics.set(ww, dw), null === (xw = this.opened) || void 0 === xw || xw.setCosmetic(ww, dw)
      }
      setNametag(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setNametag(ww)
      }
      playEmote(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.playEmote(ww)
      }
      setArmour(ww) {
        var dw;
        this.armour = ww, null === (dw = this.opened) || void 0 === dw || dw.setArmour(ww)
      }
      showScene(ww) {
        var dw;
        this.sceneShown = ww, null === (dw = this.opened) || void 0 === dw || dw.showScene(ww)
      }
      setParked(ww) {
        var dw;
        this.parked = ww, null === (dw = this.opened) || void 0 === dw || dw.setParked(ww)
      }
      setStill(ww) {
        var dw;
        this.still = ww, null === (dw = this.opened) || void 0 === dw || dw.setStill(ww)
      }
      setOrbit(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var dw;
        await this.ready, await (null === (dw = this.opened) || void 0 === dw ? void 0 : dw.untilDrawn(ww))
      }
      async untilShown() {
        var ww, dw;
        await this.ready, await (null === (ww = this.opened) || void 0 === ww || null === (dw = ww.untilShown) || void 0 === dw ? void 0 : dw.call(ww))
      }
      lastShown() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.lastShown()) && void 0 !== ww ? ww : null
      }
      drawWaitState() {
        var ww, dw, xw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (dw = (xw = this.opened).drawWaitState) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, dw, xw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw || null === (xw = dw.cantDraw) || void 0 === xw ? void 0 : xw.call(dw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        this.size = xw, null === (ww = this.opened) || void 0 === ww || ww.resize(...xw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Sw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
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
      openMob(ww) {
        return new Ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new Ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new Ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      openCharacter(ww, dw) {
        return new Ww(this.current().openCharacter(ww, dw))
      }
    }
  },
  44609: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      reportLowDroppedToClassic: () => mw,
      reportShaderPackCouldntRun: () => Hw,
      reportShaderPackFailedInGame: () => bw,
      reportShaderPackSession: () => Dw
    });
    var sw = xw(456),
      Kw = xw(946),
      ow = xw(2083),
      vw = xw(2606),
      Ow = xw(2100),
      Ww = xw(42750),
      Sw = xw(1263),
      Cw = xw(42738);

    function Hw(ww) {
      (0, vw.reportClientError)("matchmake_failed", ww, sw.n[sw.n.SHADER_PACK])
    }

    function bw() {
      Hw("shaderPack:failedToCompile"), Cw.shaderPackPage.loadActivePreset().then((async ww => {
        if (null !== ww && void 0 !== ww && ww.presetCopy) {
          const {
            turnOffFailedPreset: dw
          } = await xw.e(202).then((() => xw(11018)));
          await dw(ww.presetCopy)
        } else if (null !== ww && void 0 !== ww && ww.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ww
          } = await Promise.resolve().then((() => xw(6419)));
          ww()
        }
      })).catch((ww => {
        console.error("Failed to turn off the shader pack preset", ww)
      }))
    }

    function mw() {
      Hw("shaderPack:lowDroppedToClassic"), Cw.shaderPackPage.loadActivePreset().then((async ww => {
        if (null !== ww && void 0 !== ww && ww.presetCopy) {
          const {
            turnOffFailedPreset: dw
          } = await xw.e(202).then((() => xw(11018)));
          await dw(ww.presetCopy)
        } else if (null !== ww && void 0 !== ww && ww.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ww
          } = await Promise.resolve().then((() => xw(6419)));
          ww()
        }
      })).catch((ww => {
        console.error("Failed to turn off the Low WebGL2 dropped", ww)
      }))
    }
    async function Dw(ww, dw) {
      var xw;
      const sw = null === (xw = await Cw.shaderPackPage.preload()) || void 0 === xw ? void 0 : xw.listing,
        vw = (0, Ww.d)();
      sw && null !== vw && await Ow.d.reportShaderPackSession(ww, {
        packId: sw.packId,
        sourceHash: sw.sourceHash,
        game: (0, ow.f)(dw, Kw.L, "other"),
        playSessionId: vw,
        visitSessionId: (0, Sw.h)()
      })
    }
  },
  42795: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      f: () => ow
    });
    let sw = [];

    function Kw(ww) {
      sw.push(ww)
    }

    function ow() {
      for (let dw = 0; dw < sw.length; dw++) try {
        sw[dw]()
      } catch (ww) {
        console.error("Error in a game reset callback:", ww)
      }
      sw = []
    }
  },
  13752: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      e: () => vw,
      h: () => Ow,
      i: () => ow
    });
    let sw = Promise.resolve(),
      Kw = !1;

    function ow(ww) {
      sw = ww, Kw = !1;
      const dw = () => {
        sw === ww && (Kw = !1)
      };
      ww.then(dw, dw)
    }

    function vw() {
      return sw
    }

    function Ow() {
      Kw = !0
    }

    function Ww() {
      return Kw
    }
  },
  42757: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => vw,
      j: () => Ww,
      m: () => Sw
    });
    let sw = 0;
    const Kw = new Set;

    function ow() {
      for (const ww of [...Kw]) ww()
    }

    function vw(ww) {
      let dw = !0;
      sw++, 1 === sw && ow();
      const xw = () => {
        dw && (dw = !1, null === ww || void 0 === ww || ww.removeEventListener("abort", xw), sw--, 0 === sw && ow())
      };
      return null !== ww && void 0 !== ww && ww.aborted ? xw() : null === ww || void 0 === ww || ww.addEventListener("abort", xw, {
        once: !0
      }), xw
    }

    function Ow(ww, dw) {
      const xw = vw(dw);
      return ww.then(xw, xw), ww
    }

    function Ww() {
      return sw > 0
    }

    function Sw(ww) {
      return Kw.add(ww), () => {
        Kw.delete(ww)
      }
    }
  },
  42755: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => ow
    });
    var sw = xw(42757);
    let Kw = 0;

    function ow(ww) {
      Kw++;
      const dw = (0, sw.h)(),
        xw = () => {
          dw(), Kw--
        };
      return ww.then(xw, xw), ww
    }

    function vw() {
      return Kw > 0
    }
  },
  42730: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      f: () => ow
    });
    const sw = 2;

    function Kw(ww) {
      var dw;
      return !0 !== (null === ww || void 0 === ww ? void 0 : ww.saveData) && !/2g$/.test(null !== (dw = null === ww || void 0 === ww ? void 0 : ww.effectiveType) && void 0 !== dw ? dw : "")
    }

    function ow() {
      return Kw(navigator.connection)
    }

    function vw(ww) {
      return function(ww, dw, xw) {
        return void 0 !== ww && Kw(ww) && "cellular" !== ww.type && (xw || void 0 !== dw && dw > 0 && dw <= sw)
      }(navigator.connection, navigator.hardwareConcurrency, ww)
    }
  },
  11139: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      g: () => Kw
    });
    let sw = null;

    function Kw(ww) {
      sw = ww
    }

    function ow(ww) {
      return null !== sw && sw(ww)
    }
  },
  44611: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      g: () => Cw
    });
    var sw = xw(952),
      Kw = xw(2536),
      ow = xw(1600),
      vw = xw(13707);
    const Ow = [250, 500, 1e3, 2e3, 1250],
      Ww = 406;

    function Sw(ww) {
      if ("object" !== typeof ww || null === ww) return !1;
      const {
        code: dw,
        message: xw
      } = ww, Kw = sw.b.duplicateLobbyNameError;
      return (dw === Kw.code || dw === Ww) && (xw === Kw.text || xw === Kw.text + sw.l)
    }
    async function Cw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kw.e;
      for (let Kw = 0;; Kw++) {
        let vw;
        (0, ow.p)(dw);
        try {
          return await ww()
        } catch (sw) {
          if (vw = Ow[Kw], void 0 === vw || !Sw(sw)) throw sw
        }
        await xw(vw, dw)
      }
    }
    const Hw = new Set([sw.b.duplicateLobbyNameError.code, sw.b.lobbyCantBeCreated.code, sw.b.roomDisposedEarlyError.code, sw.b.roomDisposedLateError.code, sw.b.serverRoomLimitReached.code]);

    function bw(ww) {
      if (Sw(ww)) return !0;
      const dw = (0, vw.i)(ww);
      return "number" === typeof dw && Hw.has(dw)
    }
  },
  44682: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(1005),
      Kw = xw(106);
    const ow = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function vw() {
      return "undefined" !== typeof window && (ww = (0, Kw.isMobile)(), dw = (0, sw.e)(), ww && null !== dw && ow.has(dw));
      var ww, dw
    }
  },
  13704: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      e: () => Ww
    });
    var sw = xw(161);

    function Kw(ww) {
      if (!ww.startsWith("{")) return ww;
      let dw;
      try {
        dw = JSON.parse(ww)
      } catch {
        return ww
      }
      return function(ww) {
        if (null === (0, sw.td)(ww)) return !1;
        const {
          params: dw
        } = ww;
        return void 0 === dw || "object" === typeof dw && null !== dw && Object.values(dw).every((ww => "string" === typeof ww))
      }(dw) ? dw : ww
    }
    var ow = xw(1567),
      vw = xw(1619);

    function Ow(ww) {
      return (0, ow.D)(vw.f.get().getCurrentLanguageCode(), ww.translationKey, ww.params)
    }

    function Ww(ww) {
      const dw = Kw(ww);
      return "string" === typeof dw ? dw : Ow(dw)
    }

    function Sw(ww) {
      const dw = Kw(ww);
      return "string" === typeof dw ? dw : Ow({
        translationKey: "moderation:kicked",
        params: {
          reason: Ow(dw)
        }
      })
    }
  },
  42745: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => pw,
      g: () => Tw
    });
    var sw = xw(156),
      Kw = xw(149),
      ow = xw(1079),
      vw = xw(3948),
      Ow = xw(483),
      Ww = xw(4742),
      Sw = xw(161),
      Cw = xw(499),
      Hw = xw(2675),
      bw = xw(1700),
      mw = xw(7608),
      Dw = xw(106),
      Yw = xw(879),
      tw = xw(2579),
      Mw = xw(836),
      nw = xw(42750),
      Vw = xw(30),
      Iw = xw(1263),
      Nw = xw(2322),
      Pw = xw(1083),
      yw = xw(42354),
      Ew = xw(1847),
      fw = xw(7172),
      Jw = xw(2410);

    function pw() {
      var ww, dw;
      return [...null !== (ww = navigator.languages) && void 0 !== ww ? ww : [null !== (dw = navigator.language) && void 0 !== dw ? dw : "none"], "En-Gb"]
    }

    function Tw(ww, dw, xw, Tw, Uw) {
      const iw = (0, sw.m)(dw) ? (0, sw.v)(dw) : null,
        aw = ww.isLoggedIn() && void 0 !== (0, Kw.e)(ow.q, Yw.siteUsed) ? (0, Pw.g)() : null,
        {
          review: Aw
        } = (0, Ew.e)(),
        jw = {
          cookies: (0, tw.getAllCookiesForGameNameWithVariation)(dw),
          isMobile: (0, Dw.isMobile)(),
          isUsingCustomGameTexturePack: null !== iw && Uw(iw),
          generalCookies: {
            joinDiscord: !!Vw.k.getItem("DiscordPressed"),
            newGo: mw.c,
            ...(0, Nw.f)(ww.getMetricsCookies()),
            trafficCode: Tw,
            compliance: Dw.compliance,
            [vw.b]: String(!(0, fw.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Dw.getBrowserName)(),
            version: (0, Dw.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Dw.getPlatformType)(),
            deviceType: (0, Mw.d)()
          },
          isLoggedIn: ww.isLoggedIn(),
          lobbyName: xw,
          languages: pw(),
          version: Ow.e,
          siteUsed: Yw.siteUsed,
          subsiteUsed: Yw.subsiteUsed,
          playSessionId: (0, nw.i)(dw),
          visitSessionId: (0, Iw.h)(),
          clientReason: Hw.p.reason,
          budgetBasis: (0, yw.g)(),
          utcOffsetMinutes: (0, Ww.i)(),
          inputClass: (0, Jw.b)(),
          ...null !== bw.n && {
            diagClaim: bw.n.claimId
          },
          ...null !== aw && {
            webGpuLoss: aw
          },
          ...null !== Aw && {
            review: Aw
          }
        };
      return null !== iw && (0, Sw.lc)(iw) ? (jw.lobbyName = (0, sw.j)(iw, (0, sw.s)(dw), xw), {
        roomName: `classic_${Cw.c}`,
        joinOptions: jw
      }) : {
        roomName: dw,
        joinOptions: jw
      }
    }
  },
  13607: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Kw
    });
    let sw = null;

    function Kw() {
      sw = performance.now()
    }

    function ow() {
      return sw
    }
  },
  39794: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      f: () => ow,
      g: () => vw
    });
    var sw = xw(39656);
    let Kw = null;

    function ow(ww) {
      Kw = null === ww ? null : {
        ...ww
      }
    }

    function vw(ww) {
      return null === Kw ? ww : {
        horizontal: Math.min(ww.horizontal, Kw.horizontal),
        vertical: Math.min(ww.vertical, Kw.vertical)
      }
    }

    function Ow(ww) {
      const [dw, xw] = (0, sw.c)(ww);
      return null === Kw ? [dw, xw] : [Math.max(ww[0], Math.min(dw, Kw.horizontal)), Math.max(ww[1], Math.min(xw, Kw.vertical))]
    }
  },
  8507: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => pw,
      F: () => Tw,
      I: () => nw,
      L: () => vw,
      P: () => Ow,
      R: () => fw,
      e: () => Ew,
      h: () => Iw,
      i: () => iw,
      j: () => Uw,
      n: () => Mw,
      r: () => Pw,
      s: () => Vw,
      v: () => Nw,
      z: () => Jw
    });
    var sw = xw(8516);
    const Kw = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ow = Kw;

    function vw(ww) {
      ow = null !== ww && void 0 !== ww ? ww : Kw
    }

    function Ow() {
      return ow
    }
    const Ww = new Set,
      Sw = new Set;
    let Cw = -1;
    const Hw = new Set,
      bw = new Set;
    let mw = 0,
      Dw = 0;
    const Yw = new Set,
      tw = new Set;

    function Mw(ww) {
      return Ww.add(ww), () => {
        Ww.delete(ww)
      }
    }

    function nw(ww, dw) {
      for (const sw of Ww) try {
        sw(ww)
      } catch (xw) {
        dw(xw)
      }
    }

    function Vw(ww) {
      return Sw.add(ww), () => {
        Sw.delete(ww)
      }
    }

    function Iw(ww, dw) {
      const xw = Cw < 0 ? 0 : ww - Cw;
      Cw = ww;
      for (const Kw of Sw) try {
        Kw(xw)
      } catch (sw) {
        dw(sw)
      }
    }

    function Nw(ww) {
      return Hw.add(ww), () => {
        Hw.delete(ww)
      }
    }

    function Pw(ww) {
      return bw.add(ww), () => {
        bw.delete(ww)
      }
    }
    let yw = 0;

    function Ew(ww) {
      yw += ww
    }

    function fw() {
      const ww = yw;
      return yw = 0, ww
    }

    function Jw(ww) {
      return Yw.add(ww), () => {
        Yw.delete(ww)
      }
    }

    function pw(ww) {
      return tw.add(ww), () => {
        tw.delete(ww)
      }
    }

    function Tw() {
      mw = 0, Dw = 0, Cw = -1
    }

    function Uw(ww, dw) {
      if ("paced" === ww) return Dw += dw, null;
      if ("drawn" !== ww && "skipped" !== ww) return null;
      const xw = dw + Dw;
      return Dw = 0, xw
    }

    function iw(ww, dw, xw, Kw) {
      const ow = (0, sw.i)(dw),
        vw = ww > 0 ? performance.now() : 0;
      for (let sw = 0; sw < ww; sw++)
        for (const ww of Yw) try {
          ww()
        } catch (Ow) {
          Kw(Ow)
        }
      if (ww > 0 && Ew(performance.now() - vw), null !== xw) {
        for (const ww of Hw) try {
          ww(xw)
        } catch (Ow) {
          Kw(Ow)
        }
        mw += xw
      }
      if ("drawn" === dw) {
        const ww = mw;
        mw = 0;
        for (const dw of bw) try {
          dw(ww)
        } catch (Ow) {
          Kw(Ow)
        }
      }
      for (const sw of tw) try {
        sw(ww, ow)
      } catch (Ow) {
        Kw(Ow)
      }
    }
  },
  42985: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      f: () => ow
    });
    var sw = xw(42305);
    let Kw = null;

    function ow(ww) {
      Kw = ww
    }

    function vw() {
      const ww = Kw;
      if (void 0 === (null === ww || void 0 === ww ? void 0 : ww.IG)) return null;
      if ((0, sw.k)(ww)) return !1;
      try {
        return ww.IG()
      } catch (dw) {
        return (0, sw.n)(ww, dw), !1
      }
    }
  },
  8535: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      g: () => ow,
      h: () => vw,
      l: () => sw,
      m: () => Ow
    });
    const sw = {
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
      Kw = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ow = {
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
      vw = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ow = [16]
  },
  44528: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      c: () => ow,
      g: () => Kw
    });
    let sw = null;

    function Kw(ww) {
      sw = ww
    }

    function ow(ww) {
      sw === ww && (sw = null)
    }

    function vw() {
      var ww;
      null === (ww = sw) || void 0 === ww || ww()
    }
  },
  44332: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(4964),
      Kw = xw(4968);

    function ow() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function vw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ow;
      (0, Kw.s)(sw.i.PointerLock, sw.l.Releasing, 0, 0, 0), ww()
    }
  },
  42862: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => mw,
      c: () => bw,
      d: () => Yw,
      g: () => Iw,
      k: () => Hw
    });
    var sw = xw(14),
      Kw = xw(4964),
      ow = xw(4968),
      vw = xw(4975),
      Ow = xw(5132),
      Ww = xw(17);
    let Sw = !1;
    const Cw = [0, 0];

    function Hw(ww, dw) {
      if (Sw = 0 !== ww || 0 !== dw, (0, vw.c)() && Sw) return !1;
      const xw = (0, ow.s)(Kw.i.Joystick, 0, ww, dw, 0);
      return xw && (Cw[0] = ww, Cw[1] = dw), xw
    }

    function bw() {
      return Sw
    }
    const mw = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Dw(ww) {
      return ww.classList.contains("TouchKeyHit") && tw() ? null : ww.firstElementChild
    }

    function Yw(ww) {
      return ww.classList.contains("TouchKeyHit") && !ww.classList.contains("CanvasZone") ? {
        whole: !tw(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Mw(Dw(ww))
      }
    }

    function tw() {
      return document.documentElement.classList.contains(Ow.n)
    }

    function Mw(ww) {
      return !(ww instanceof HTMLElement) || ww.offsetWidth <= 0 || ww.offsetHeight <= 0 ? null : {
        width: ww.offsetWidth,
        height: ww.offsetHeight
      }
    }

    function nw(ww, dw) {
      const xw = ww => Math.min(65535, Math.round(4 * ww));
      return (xw(ww) | xw(dw) << 16) >>> 0
    }

    function Vw(ww) {
      return {
        x: ww.left + ww.width / 2,
        y: ww.top + ww.height / 2,
        radius: Math.min(ww.width, ww.height) / 2
      }
    }
    const Iw = new class {
      constructor(ww) {
        this.write = ww, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        dw ? this.elements.set(ww, {
          element: dw,
          hidden: xw
        }) : this.elements.delete(ww), this.measureOne(ww)
      }
      measure() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ww.left, this.canvasTop = ww.top;
        for (const dw of this.elements.keys()) this.measureOne(dw)
      }
      hitZone(ww, dw) {
        let xw = null,
          sw = 1;
        for (const Kw of this.elements.keys()) {
          const ow = this.shown(Kw);
          if (!ow) continue;
          const {
            rect: vw,
            element: Ow
          } = ow, Ww = Vw(vw), Sw = Math.max(0, vw.width / 2 - Ww.radius), Cw = Math.max(0, vw.height / 2 - Ww.radius), Hw = Math.max(0, Math.abs(ww - Ww.x) - Sw), bw = Math.max(0, Math.abs(dw - Ww.y) - Cw), mw = Ow.firstElementChild;
          let Yw = Math.hypot(Hw, bw) / Ww.radius;
          const tw = Mw(Dw(Ow));
          tw && (Yw = Math.min(Yw, Math.max(2 * Math.abs(ww - Ww.x) / tw.width, 2 * Math.abs(dw - Ww.y) / tw.height))), Yw < sw && (xw = {
            code: Kw,
            element: Ow,
            key: mw,
            ...Ww
          }, sw = Yw)
        }
        return xw
      }
      measureOne(ww) {
        const dw = this.shown(ww);
        if (!dw) return void this.write(Kw.i.TouchZone, ww, 0, 0, 0);
        const {
          rect: xw,
          element: sw
        } = dw, ow = Vw(xw);
        this.write(Kw.i.TouchZone, ww, ow.x - this.canvasLeft, ow.y - this.canvasTop, nw(xw.width, xw.height));
        const vw = Mw(Dw(sw));
        this.write(Kw.i.TouchZone, 256 | ww, 0, 0, vw ? nw(vw.width, vw.height) : 0)
      }
      shown(ww) {
        const dw = this.elements.get(ww),
          xw = sw.c.get("worldPanelHud");
        if (!dw || dw.hidden || "none" === xw) return null;
        const Kw = dw.element.getBoundingClientRect();
        return Kw.width <= 0 || Kw.height <= 0 ? null : {
          rect: Kw,
          element: dw.element
        }
      }
    }(ow.s);
    (0, Ww.q)(Ow.d, (() => {
      Iw.measure()
    }))
  },
  8301: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      f: () => vw,
      j: () => Sw
    });
    var sw = xw(4964),
      Kw = xw(4968);
    const ow = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function vw(ww) {
      return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !ow.has(ww.type))
    }

    function Ow(ww) {
      let dw = null;
      const xw = xw => {
          const Kw = vw(xw);
          Kw !== dw && (dw = Kw, ww(sw.i.UiCapture, sw.v.Keyboard, 0, 0, Kw ? sw.v.Keyboard : 0))
        },
        Kw = ww => {
          xw(ww.target)
        },
        ow = ww => {
          xw(ww.relatedTarget)
        },
        Ow = () => {
          xw(document.activeElement)
        },
        Ww = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Kw, Ww), document.addEventListener("focusout", ow, Ww), document.addEventListener("keydown", Ow, Ww), xw(document.activeElement), () => {
        document.removeEventListener("focusin", Kw, Ww), document.removeEventListener("focusout", ow, Ww), document.removeEventListener("keydown", Ow, Ww)
      }
    }
    const Ww = new Map;

    function Sw(ww, dw) {
      var xw;
      let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Ww.set(sw, (null !== (xw = Ww.get(sw)) && void 0 !== xw ? xw : 0) & ~ww | dw & ww);
      let ow = 0;
      for (const Kw of Ww.values()) ow |= Kw;
      return (0, Kw.x)(ww, ow & ww)
    }
  },
  44623: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Mw,
      g: () => nw
    });
    var sw = xw(44628),
      Kw = xw(2529),
      ow = xw(952),
      vw = xw(2488),
      Ow = xw(2670),
      Ww = xw(1584),
      Sw = xw(879),
      Cw = xw(1481);
    async function Hw(ww, dw) {
      const {
        "3PSIDMCPP": xw
      } = await (0, Cw.postJsonWithMetricsCookiesAndJsonResponse)(`${Ww.clientSideServerUrls.indexUrl}/index/app-attestation`, dw, {
        retries: 0
      }, ww.getMetricsCookies());
      ww.setAppAttestedAuthJwt(xw)
    }
    async function bw(ww) {
      if ("mobileAndroid" === Sw.siteUsed && await async function(ww) {
          try {
            return await Hw(ww, {
              trafficCode: await ww.getTrafficCode()
            }), !0
          } catch (dw) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", dw), !1
          }
        }(ww)) return !0;
      try {
        const {
          token: dw
        } = await (0, Ow.c)();
        return await Hw(ww, {
          appCheckToken: dw
        }), !0
      } catch (dw) {
        return dw instanceof Kw.e && "failed" === dw.code ? (console.warn("The app couldn't get an App Check token:", dw), ww.markAppAttestationTried()) : console.error("Failed to attest the app:", dw), !1
      }
    }
    async function mw(ww, dw) {
      return function(ww) {
        return "object" === typeof ww && null !== ww && ww.code === ow.b.VpnIp.code
      }(dw) && function(ww) {
        return vw.appBridge.supports("appCheck") && ww.isLoggedIn() && !ww.hasTriedAppAttestation()
      }(ww) && await bw(ww)
    }
    var Dw = xw(42745),
      Yw = xw(42291),
      tw = xw(42479);
    const Mw = sw.c.timeForPlayerToConnect - 1e4;
    async function nw(ww, dw, xw, sw) {
      let Kw;
      try {
        Kw = await ww.getTrafficCode()
      } catch (Cw) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Cw), new tw.u(Cw)
      }
      const {
        gameNameWithVariation: ow,
        lobbyName: vw
      } = dw, Ow = () => {
        const dw = (0, Dw.g)(ww, ow, vw, Kw, (ww => {
          var dw;
          return null !== (dw = null === xw || void 0 === xw ? void 0 : xw.isUsingCustomGameTexturePack(ww)) && void 0 !== dw && dw
        }));
        dw.joinOptions.wasmClient = !0;
        const Ow = (0, Yw.P)();
        return null !== Ow && (dw.joinOptions.renderBackend = Ow), dw.joinOptions.joinAdHold = sw, dw
      }, {
        roomName: Ww,
        joinOptions: Sw
      } = Ow();
      return {
        endpoint: dw.endpoint,
        roomName: Ww,
        joinOptions: Sw,
        session: {
          gameNameWithVariation: ow,
          lobbyName: vw,
          playerDbId: ww.whamm
        },
        optionsAfterRefusal: async dw => await mw(ww, dw) ? Ow().joinOptions : null
      }
    }
  },
  44806: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dw,
      g: () => bw,
      k: () => Hw,
      o: () => mw
    });
    var sw = xw(6545),
      Kw = xw(39794),
      ow = xw(6531),
      vw = xw(44674),
      Ow = xw(42522);
    let Ww = null,
      Sw = null,
      Cw = null;

    function Hw(ww) {
      Ww = ww, Sw = null
    }

    function bw() {
      var ww, dw;
      return null !== (ww = null === (dw = Ww) || void 0 === dw ? void 0 : dw.footprint()) && void 0 !== ww ? ww : null
    }

    function mw() {
      var ww;
      Ww = null, Sw = null, null === (ww = Cw) || void 0 === ww || ww.sessionStopped()
    }

    function Dw() {
      return Cw ??= new Ow.c((0, ow.n)(), {
        gc: () => {
          const ww = (0, sw.c)();
          return null === ww ? null : {
            full30s: ww.fullGcs30s(),
            high: null !== ww.highEpisode()
          }
        },
        resetBaseline: () => {
          Sw = null
        },
        markBaseline: () => {
          Sw ??= bw()
        },
        headroomBytes: () => {
          const ww = bw();
          return null === ww || null === Sw ? null : Sw + (0, ow.l)() - ww
        },
        sheds: () => {
          var ww, dw;
          return null !== (ww = null === (dw = Ww) || void 0 === dw ? void 0 : dw.sheds()) && void 0 !== ww ? ww : 0
        },
        reachable: Kw.g
      }, {
        now: () => performance.now(),
        after: (ww, dw) => {
          const xw = setTimeout(dw, ww);
          return () => {
            clearTimeout(xw)
          }
        }
      }, (() => {
        const ww = (0, vw.f)();
        null !== ww && (0, vw.q)(ww)
      }), (ww => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ww}`)
      })), Cw
    }
  },
  8763: (ww, dw, xw) => {
    function sw(ww, dw) {
      return vw(ww, dw)
    }

    function Kw(ww, dw) {
      return vw(ow(ww), ow(dw))
    }

    function ow(ww) {
      var dw, xw, sw, Kw, ow;
      return {
        textureOverrides: null !== (dw = ww.textureOverrides) && void 0 !== dw ? dw : {},
        modelOverrides: null !== (xw = ww.modelOverrides) && void 0 !== xw ? xw : {},
        skyBoxes: null !== (sw = ww.skyBoxes) && void 0 !== sw ? sw : {},
        customCss: null !== (Kw = ww.customCss) && void 0 !== Kw ? Kw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ow = ww.animations) && void 0 !== ow ? ow : {}
      }
    }

    function vw(ww, dw) {
      if (ww === dw) return !0;
      if ("object" !== typeof ww || "object" !== typeof dw || null === ww || null === dw || Array.isArray(ww) !== Array.isArray(dw)) return !1;
      const xw = ww,
        sw = dw,
        Kw = Object.keys(xw);
      return Kw.length === Object.keys(sw).length && Kw.every((ww => Object.prototype.hasOwnProperty.call(sw, ww) && vw(xw[ww], sw[ww])))
    }
    xw.d(dw, {
      d: () => Kw,
      e: () => sw
    })
  },
  44672: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Pw,
      f: () => fw,
      j: () => yw,
      n: () => nw,
      r: () => Mw
    });
    var sw = xw(10241),
      Kw = xw(1693),
      ow = xw(2536),
      vw = xw(1600),
      Ow = xw(44611),
      Ww = xw(10236),
      Sw = xw(42489),
      Cw = xw(42479),
      Hw = xw(858);
    const bw = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      mw = 3,
      Dw = [500, 1500];

    function Yw(ww) {
      const dw = new URL(ww);
      return {
        secure: "https:" === dw.protocol || "wss:" === dw.protocol,
        host: dw.host,
        pathname: dw.pathname.replace(/\/+$/, ""),
        search: dw.searchParams.toString()
      }
    }

    function tw(ww, dw, xw) {
      const {
        secure: sw,
        host: Kw,
        pathname: ow,
        search: vw
      } = Yw(ww);
      return `${sw?"https":"http"}://${Kw}${ow}/matchmake/${dw}/${encodeURIComponent(xw)}${vw?`?${vw}`:""}`
    }

    function Mw(ww, dw) {
      var xw;
      const sw = null !== (xw = dw.protocol) && void 0 !== xw ? xw : "ws";
      if ("ws" !== sw) throw new Error(`seat reservation asks for the ${sw} transport`);
      const {
        secure: Kw,
        host: ow,
        pathname: vw,
        search: Ow
      } = Yw(ww), Ww = new URLSearchParams(Ow);
      Ww.append("sessionId", dw.sessionId), dw.reconnectionToken && Ww.append("reconnectionToken", dw.reconnectionToken);
      return `${Kw?"wss":"ws"}://${dw.room.publicAddress||`${ow}${vw}`}/${dw.room.processId}/${dw.room.roomId}?${Ww.toString()}`
    }
    async function nw(ww, dw, xw) {
      var Sw;
      let bw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Yw = null !== (Sw = bw.sleep) && void 0 !== Sw ? Sw : ow.e,
        Mw = new vw.d(bw.signal),
        nw = new Ww.e((() => {
          (0, vw.i)(Mw.controller, new Ww.h("seat"))
        })),
        {
          signal: Pw
        } = Mw;
      try {
        const ow = await (0, Ow.g)((() => async function(ww, dw, xw, ow) {
          var Ow;
          const {
            signal: Ww,
            sleep: Sw
          } = ow, bw = tw(ww, "joinOrCreate", dw), Yw = JSON.stringify(xw), {
            credentials: Mw,
            path: nw
          } = function(ww) {
            return (0, sw.k)(new URL(ww).hostname) ? "no_cookies" === Hw.c.seat_no_cookies_v1 ? {
              credentials: "omit",
              path: "direct_no_cookies"
            } : {
              credentials: "include",
              path: "direct"
            } : {
              credentials: "include",
              path: "other"
            }
          }(ww);
          let Pw = null;
          for (let sw = 0; sw < mw; sw++) {
            var yw;
            if (sw > 0) await Sw(null !== (yw = Dw[sw - 1]) && void 0 !== yw ? yw : 1500, Ww);
            let ww;
            (0, vw.p)(Ww), (0, Kw.bb)("wasm_seat_asked", performance.now(), nw);
            try {
              ww = await Iw(bw, Yw, Mw, ow)
            } catch (Ew) {
              (0, vw.p)(Ww), Pw = Vw(Ew);
              continue
            }
            const {
              response: dw,
              answer: xw,
              refusal: Ow,
              lost: Hw
            } = ww;
            if (null === Hw) {
              if (null !== Ow) throw Nw(Ow, xw);
              if (dw.ok && null !== xw && Jw(xw)) return (0, Kw.bb)("wasm_seat_answered", performance.now(), nw), xw;
              Pw = new Cw.t(`seat request answered HTTP ${dw.status}${null===xw?" without JSON":" without a seat"}`, !1, void 0, dw.status)
            } else Pw = Vw(Hw.error)
          }
          throw null !== (Ow = Pw) && void 0 !== Ow ? Ow : new Cw.t("seat request made no attempt", !1)
        }(ww, dw, xw, {
          ...bw,
          signal: Pw,
          sleep: Yw
        })), Pw, Yw);
        return nw.answered(), ow
      } finally {
        nw.stop(), Mw.unfollow()
      }
    }

    function Vw(ww) {
      return new Cw.t(ww instanceof Error ? ww.message : String(ww), !0, ww)
    }
    async function Iw(ww, dw, xw, sw) {
      var Kw;
      const {
        signal: ow
      } = sw, Ow = null !== (Kw = sw.fetch) && void 0 !== Kw ? Kw : fetch, Ww = await Ow(ww, {
        method: "POST",
        headers: {
          ...bw,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: dw,
        credentials: xw,
        signal: ow
      }), {
        answer: Sw,
        lost: Cw
      } = await async function(ww) {
        try {
          const dw = await ww.json();
          return {
            answer: "object" === typeof dw && null !== dw ? dw : null,
            lost: null
          }
        } catch (dw) {
          return {
            answer: null,
            lost: dw instanceof SyntaxError ? null : {
              error: dw
            }
          }
        }
      }(Ww), Hw = null !== Sw && "string" === typeof Sw.error ? Sw.error : null;
      var mw;
      null !== Hw && (null === (mw = sw.onRefusal) || void 0 === mw || mw.call(sw));
      return (0, vw.p)(ow), {
        response: Ww,
        answer: Sw,
        refusal: Hw,
        lost: Cw
      }
    }

    function Nw(ww, dw) {
      return new Cw.n(ww, "number" === typeof(null === dw || void 0 === dw ? void 0 : dw.code) ? dw.code : 0, (0, Sw.j)(ww).text)
    }
    class Pw extends Error {
      constructor(ww, dw, xw) {
        super(ww), this.code = dw, this.fromMatchmaker = xw, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function yw(ww, dw, xw) {
      let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: ow,
        answer: vw,
        refusal: Ow,
        lost: Ww
      } = await Iw(tw(ww, "reconnect", dw), JSON.stringify({
        reconnectionToken: xw
      }), !0 === Kw.sharesQuestionConnection && (0, sw.k)(Yw(ww).host) ? "omit" : "include", Kw);
      if (null !== Ww) throw Ww.error;
      if (!ow.ok) {
        const ww = null !== vw && "number" === typeof vw.code && 0 !== vw.code ? vw.code : null;
        throw new Pw(`the seat's reconnect was refused: ${null!==Ow&&void 0!==Ow?Ow:`HTTP ${ow.status}`}`, null !== ww && void 0 !== ww ? ww : ow.status, null !== ww)
      }
      if (null !== Ow) throw Nw(Ow, vw);
      if (null === vw || !Jw(vw)) throw new Error("the seat's reconnect answered " + (null === vw ? "without JSON" : "without a seat"));
      return {
        ...vw,
        reconnectionToken: xw
      }
    }
    const Ew = 10;

    function fw(ww) {
      if (ww.byteLength < 2 || ww[0] !== Ew) return null;
      const dw = 2 + ww[1];
      return dw > ww.byteLength ? null : (new TextDecoder).decode(ww.subarray(2, dw))
    }

    function Jw(ww) {
      const dw = ww.room;
      return "string" === typeof ww.sessionId && "object" === typeof dw && null !== dw && "string" === typeof dw.roomId && "string" === typeof dw.processId && "string" === typeof dw.name
    }
  },
  8761: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      f: () => Ow
    });
    var sw = xw(3246),
      Kw = xw(8763);
    let ow = null;

    function vw(ww) {
      ow = {
        pack: ww.metaData.id === sw.c ? null : ww
      }
    }

    function Ow(ww) {
      return !(null === ow || !(0, Kw.e)(ow.pack, ww)) && (ow = null, !0)
    }
  },
  42149: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44824: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      f: () => sw
    });
    const sw = "bloxd-wasm-joined",
      Kw = "bloxd-wasm-first-view"
  },
  44596: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      followPageUiPack: () => Jt,
      loadGameAheadOfCode: () => gm,
      packForGame: () => ft,
      playWasmGame: () => Qt,
      prefetchWasmPreviews: () => Qm,
      setGamePackConfirm: () => CY,
      startWasmPlay: () => At,
      startWasmPreviews: () => km
    });
    var sw = xw(952),
      Kw = xw(1612),
      ow = xw(456),
      vw = xw(44600),
      Ow = xw(2826),
      Ww = xw(17),
      Sw = xw(7602),
      Cw = xw(7961),
      Hw = xw(1838),
      bw = xw(2543),
      mw = xw(1847),
      Dw = xw(10839),
      Yw = xw(1693),
      tw = xw(13752),
      Mw = xw(946),
      nw = xw(1696),
      Vw = xw(7465),
      Iw = xw(2703),
      Nw = xw(6354);
    let Pw = null,
      yw = null,
      Ew = null,
      fw = !1,
      Jw = "previews",
      pw = null,
      Tw = !1,
      Uw = 0,
      iw = null,
      aw = 0;

    function Aw(ww) {
      Jw = ww
    }

    function jw(ww) {
      var dw;
      const xw = ww instanceof Error ? ww.name : null;
      return null !== (dw = Mw.f.find((ww => ww === xw))) && void 0 !== dw ? dw : "other"
    }

    function hw() {
      Pw ??= performance.now()
    }

    function qw() {
      uw(null === pw || "ok" === pw ? "stopped" : pw)
    }

    function uw(ww) {
      var dw;
      const xw = iw;
      if (null === xw) return;
      iw = null;
      const sw = performance.now();
      (0, nw.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (dw = yw) && void 0 !== dw ? dw : xw) - xw)),
        bootMs: Math.round(sw - xw),
        recycles: Uw
      }, {
        outcome: ww,
        deviceMemory: (0, Vw.j)()
      })
    }

    function rw(ww) {
      yw ??= performance.now(), pw = ww, aw > 0 && lw()
    }

    function lw() {
      null !== yw && null !== pw && (0, Yw.bb)("wasm_loaded", yw, `${pw}:${(0,Vw.j)()}`)
    }
    const kw = {
      ready: () => {
        Iw.e.markAdmissionAwaited()
      },
      adEnded: () => {
        Iw.e.markJoinAdEnded()
      },
      admitted: () => {
        Iw.e.markAdmitted()
      }
    };
    var Qw = xw(44609),
      Rw = xw(486),
      zw = xw(879),
      ew = xw(30);
    var Gw = xw(42750),
      Fw = xw(2100),
      Zw = xw(44611),
      Xw = xw(13707),
      Bw = xw(10236),
      Lw = xw(43340),
      gw = xw(44615),
      wd = xw(42489),
      dd = xw(42468),
      xd = xw(7864),
      sd = xw(42479),
      Kd = xw(42485),
      od = xw(44623),
      vd = xw(1622),
      Od = xw(113),
      Wd = xw(7608),
      Sd = xw(4204),
      Cd = xw(1518);
    const Hd = {
      cO: () => (0, vd.e)(),
      inbuiltOverwritten: () => Wd.h,
      inbuiltHidden: () => Wd.f,
      reflectApplyHit: () => Cd.b,
      definerHit: () => Od.currentUrl.c,
      emitReplaced: () => (0, Ww.d)(),
      confirmMesh: () => (0, Sd.e)(),
      decodeReplaced: () => (0, Sd.d)(),
      confirmMeshHitStack: () => (0, Sd.h)()
    };
    var bd = xw(42491),
      md = xw(44632);
    var Dd = xw(14),
      Yd = xw(2831),
      td = xw(2805),
      cd = xw(2880),
      Md = xw(1567),
      nd = xw(1619),
      Vd = xw(42263);

    function Id() {
      return nd.f.get().getCurrentLanguageCode()
    }

    function Nd(ww) {
      const dw = () => {
        ww({
          translate: (ww, dw) => (0, Md.C)(Id(), ww, dw),
          keyBindingText: ww => {
            const dw = (0, td.s)(ww, Dd.c.get("isTouchScreen"));
            return null !== dw ? (0, Md.D)(Id(), dw.translationKey, dw.params) : (0, td.l)((0, td.o)(ww))
          },
          socialBadge: cd.i,
          hiddenNames: Yd.d.shown,
          loadsFontRest: (0, Vd.b)(Id())
        })
      };
      let xw = !1;
      const sw = () => {
        const ww = Id();
        (0, Md.p)(ww).then((() => {
          xw || ww !== Id() || dw()
        }))
      };
      let Kw = (0, cd.m)();
      dw(), sw();
      const ow = [(0, nd.i)((() => {
        dw(), sw()
      })), (0, Ww.q)("customBindingsChanged", dw), (0, Ww.q)("appManagerUpdated|isTouchScreen", dw), (0, cd.c)((() => {
        const ww = (0, cd.m)();
        ww !== Kw && (Kw = ww, dw())
      })), Yd.d.subscribe(dw)];
      return () => {
        xw = !0;
        for (const ww of ow) ww()
      }
    }
    var Pd = xw(1664),
      yd = xw(1576),
      Ed = xw(44332),
      fd = xw(42558);
    const Jd = {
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
      wasmScreens: yd.wasmScreens
    };
    let pd = null;

    function Td(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === pd ? function(ww) {
        var dw, xw;
        let sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Kw, ow] = ww.split(":"), vw = null !== (dw = null === (xw = Jd[Kw]) || void 0 === xw ? void 0 : xw[ow]) && void 0 !== dw ? dw : ww;
        return vw.replace(/\{\{(\w+)\}\}/g, ((ww, dw) => {
          var xw;
          return null !== (xw = sw[dw]) && void 0 !== xw ? xw : ww
        }))
      }(ww, dw) : pd(ww, dw)
    }
    const Ud = {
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
      Ad = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let jd = 0;

    function hd(ww, dw, xw) {
      const sw = document.createElement(ww);
      return sw.className = dw, xw.append(sw), sw
    }

    function qd(ww, dw) {
      (0, Ed.b)(), jd++;
      const xw = `failureScreen-${jd}`,
        sw = document.createElement("div");
      sw.className = "GenericPopup", sw.style.cssText = "position:relative;z-index:100", sw.setAttribute("role", "alertdialog"), sw.setAttribute("aria-modal", "true"), sw.setAttribute("aria-labelledby", `${xw}-title`), sw.setAttribute("aria-describedby", `${xw}-help`);
      const Kw = hd("div", "MiddleScreenPopupBackground ShowBackground", sw),
        ow = hd("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", Kw);
      ow.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const vw = hd("div", "PromptGenericPopup PromptGenericPopupMessageOnly", ow),
        Ow = hd("h2", "PopupHeader SmallTextBold", vw);
      Ow.id = `${xw}-title`, Ow.textContent = Td(ww.title);
      const Ww = hd("p", "PromptGenericPopupSubtitle SmallTextLight", vw);
      Ww.id = `${xw}-help`;
      const Sw = void 0 === ww.note ? "" : `\n${Td(ww.note)}`;
      if (Ww.textContent = Td(ww.help, ww.helpValues) + Sw, Ww.style.cssText = "margin:0;white-space:pre-line", ww.discordLink) {
        const ww = hd("a", "PromptGenericPopupSubtitle SmallTextLight", vw);
        ww.href = fd.e, ww.target = "_blank", ww.rel = "noreferrer", ww.setAttribute("data-pad-mouse-only", "true"), ww.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", ww.textContent = Td("wasmScreens:reportOnDiscord")
      }
      const Cw = hd("div", "PromptGenericPopupBody", vw);
      document.body.append(sw);
      const Hw = "fixed" === getComputedStyle(Kw).position;
      Hw || (Kw.style.cssText = Ud.background, ow.style.cssText += `;${Ud.panel}`, vw.style.cssText = Ud.content, Ow.style.cssText = Ud.title, Ww.style.cssText += `;${Ud.help}`, Cw.style.cssText = Ud.buttons);
      const bw = (0, Pd.p)({
          id: xw,
          kind: "popup",
          getRoot: () => Kw,
          close: null,
          memoryKey: null
        }),
        mw = () => {
          const ww = Ww.scrollTop < Ww.scrollHeight - Ww.clientHeight - 4;
          Ww.style.setProperty("-webkit-mask-image", ww ? Ad : ""), Ww.style.setProperty("mask-image", ww ? Ad : "")
        };
      Ww.addEventListener("scroll", mw, {
        passive: !0
      }), window.addEventListener("resize", mw);
      const Dw = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(mw);
      return null === Dw || void 0 === Dw || Dw.observe(Ww), new Promise((xw => {
        const Kw = ww => {
            window.removeEventListener("resize", mw), null === Dw || void 0 === Dw || Dw.disconnect(), null === dw || void 0 === dw || dw.removeEventListener("abort", ow), bw(), sw.remove(), xw(ww)
          },
          ow = () => {
            Kw(!1)
          };
        null === dw || void 0 === dw || dw.addEventListener("abort", ow, {
          once: !0
        });
        const vw = (ww, dw) => {
          const xw = hd("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${dw?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, Cw);
          xw.type = "button", xw.setAttribute(dw ? "data-pad-default-focus" : "data-pad-destructive", "true"), Hw || (xw.style.cssText = `${Ud.button};${dw?Ud.confirm:Ud.cancel}`), hd("div", "ButtonClip", xw), hd("div", "ButtonBody", xw).textContent = Td(ww), xw.addEventListener("click", (() => {
            Kw(dw)
          }))
        };
        null !== ww.cancel && vw(ww.cancel, !1), vw(ww.confirm, !0), mw()
      }))
    }
    var ud = xw(13704),
      rd = xw(483),
      ld = xw(156),
      kd = xw(2858),
      Qd = xw(4179),
      Rd = xw(44588),
      zd = xw(4181);
    const ed = ["none", "idle", "now"];

    function Gd() {
      const ww = () => (0, Qd.w)();
      return {
        memoryBytes: () => (0, Qd.p)().buffer.byteLength,
        reserveUpFront: dw => ww().om(dw),
        reserveAhead: dw => ww().Km(dw),
        setCeiling: dw => {
          ww().Om(dw)
        },
        lowWater: () => ed[ww().sm()] ?? "none",
        stats: () => function(ww) {
          const dw = new Uint32Array((0, Qd.p)().buffer, ww, 17),
            xw = ww => dw[ww] ?? 0,
            sw = ww => ({
              upFront: xw(ww),
              ahead: xw(ww + 1),
              onDemandInFrame: xw(ww + 2),
              onDemand: xw(ww + 3)
            });
          return {
            memoryBytes: xw(0),
            initialBytes: xw(1),
            liveBytes: xw(2),
            peakLiveBytes: xw(3),
            headroomBytes: xw(4),
            unusedBytes: xw(5),
            ceilingBytes: xw(6),
            reservesRefused: xw(7),
            grows: sw(8),
            grownBytes: sw(12),
            allocationsRefused: xw(16)
          }
        }(ww().Wm()),
        takeBallast: () => ww().Sm(),
        takePressure: () => ww().Cm()
      }
    }
    var Fd = xw(8244),
      Zd = xw(6579);
    var Xd = xw(44542),
      Bd = xw(1700),
      Ld = xw(2675),
      gd = xw(6380),
      wx = xw(2849),
      dx = xw(42795),
      xx = xw(42755),
      sx = xw(42757),
      Kx = xw(6855),
      ox = xw(44635),
      vx = xw(5502),
      Ox = xw(1584),
      Wx = xw(1600),
      Sx = xw(2536),
      Cx = xw(7475),
      Hx = xw(7572),
      bx = xw(7040),
      mx = xw(62),
      Dx = xw(1065),
      Yx = xw(2680),
      tx = xw(1061),
      cx = xw(13607),
      Mx = xw(1049),
      nx = xw(44639),
      Vx = xw(8516),
      Ix = xw(42985),
      Nx = xw(7494),
      Px = xw(6472);
    var yx = xw(1708);
    const Ex = "webGpuHiddenKillRetry",
      fx = 144e5;
    var Jx = xw(44646);

    function px(ww) {
      let {
        surface: dw,
        backend: xw
      } = ww;
      const sw = (Kw = dw.width, ow = dw.height, Math.max(0, Kw) * Math.max(0, ow) * 8);
      var Kw, ow;
      if ("webgl" !== xw && "webgl1" !== xw) return sw;
      try {
        var vw;
        const ww = dw,
          sw = "webgl" === xw ? ww.getContext("webgl2") : ww.getContext("webgl");
        null === sw || void 0 === sw || null === (vw = sw.getExtension("WEBGL_lose_context")) || void 0 === vw || vw.loseContext()
      } catch {}
      return sw
    }
    var Tx = xw(7507);

    function Ux(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var xw;
        const sw = dw(),
          Kw = ww ? sw.getContext("webgl") : sw.getContext("webgl2");
        return null !== Kw && (null === (xw = Kw.getExtension("WEBGL_lose_context")) || void 0 === xw || xw.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var ix = xw(44648),
      ax = xw(44570),
      Ax = xw(42730),
      jx = xw(858);
    const hx = (qx = function(ww) {
      const dw = new URLSearchParams(ww).get("wasmFill");
      return "any" === dw || "cores" === dw ? dw : null
    }("undefined" === typeof window ? "" : window.location.search), ux = jx.c.wasm_fill_any_cores_v1, null !== qx ? "any" === qx : "any_cores" === ux);
    var qx, ux;
    const rx = "[bloxd-wasm-client]",
      lx = [6e4, 12e4];
    let kx, Qx = null;

    function Rx(ww, dw) {
      clearTimeout(kx), Qx = ww;
      const xw = (ww, sw, Kw) => {
        kx = setTimeout((() => {
          const {
            due: Kw,
            filledBefore: ow
          } = (0, ax.b)(), vw = function(ww, dw, xw) {
            if (!(0, Ax.e)(hx)) return "gate";
            const sw = ww.joined();
            return null === sw ? "no-game" : sw !== Qx ? "other-game" : ww.halted() ? "halted" : dw > 0 ? null : xw > 0 ? "filled-before" : "none-listed"
          }(dw, Kw, ow);
          if ((0, nw.logClientMeasurement)("wasm_cache_fill", {
              due: Kw,
              filledBefore: ow,
              atS: sw / 1e3
            }, {
              result: null !== vw && void 0 !== vw ? vw : "filling"
            }), null === vw) {
            console.info(`${rx} wasm cache fill: downloading ${Kw} module(s) for the HTTP cache, ${sw/1e3} s after playable`);
            const ww = performance.now();
            return void(0, ax.e)().then((dw => {
              let {
                downloaded: xw,
                failed: sw
              } = dw;
              const Kw = (0, ax.b)().due,
                ow = Math.round(performance.now() - ww),
                vw = sw > 0 ? "failed" : Kw > 0 ? "left" : "filled";
              (0, nw.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: xw,
                failed: sw,
                left: Kw,
                ms: ow
              }, {
                result: vw
              }), console.info(`${rx} wasm cache fill ${vw}: ${xw} downloaded, ${sw} failed, ${Kw} still due, ${ow} ms`)
            }))
          }
          const Ow = "gate" === vw ? void 0 : lx[ww + 1],
            Ww = `${rx} wasm cache fill skipped: ${vw}, ${sw/1e3} s after playable, ${`${Kw} module(s) due, ${ow} filled before`}${void 0===Ow?"":"; checking again later"}`;
          "none-listed" === vw || "filled-before" === vw ? console.info(Ww) : "gate" !== vw && console.warn(Ww), void 0 !== Ow && xw(ww + 1, Ow, Ow - sw)
        }), Kw)
      };
      xw(0, lx[0], lx[0])
    }
    var zx = xw(42393),
      ex = xw(1173);
    const Gx = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Fx = xw(8507),
      Zx = xw(44651);
    class Xx {
      constructor(ww, dw, xw) {
        this.showView = ww, this.holdForAd = dw, this.render = xw
      }
      pointerUnlockRequestsChanged() {
        (0, nx.C)()
      }
      untilPointerLockSettled() {
        return (0, nx.Q)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, nx.s)())
        }]
      }
      setGameViewShown(ww) {
        this.showView(ww)
      }
      setGameView(ww) {
        (0, Zx.k)(ww)
      }
      videoAdHold(ww, dw) {
        this.holdForAd(ww, dw)
      }
      gameRender() {
        return this.render()
      }
    }
    class Bx {
      leave(ww) {
        ! function(ww) {
          if (null !== (0, mw.e)().websocketUrl) try {
            (0, Fx.P)().leaveGame(ww)
          } finally {
            (0, mw.v)({
              websocketUrl: null
            })
          }
        }(ww)
      }
      isReplay() {
        return !1
      }
    }
    class Lx {
      constructor(ww) {
        this.workMs = ww
      }
      watchFrameStarts(ww) {
        return (0, Fx.s)(ww)
      }
      watchFrames(ww) {
        return (0, Fx.r)(ww)
      }
      watchTicks(ww) {
        return (0, Fx.z)(ww)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var gx = xw(42569),
      ws = xw(1851),
      ds = xw(44657);

    function xs(ww) {
      return ww >= 0 ? Math.min(1, ww) : 0
    }

    function ss(ww, dw) {
      const {
        fade: xw
      } = ww;
      return null === xw || dw - xw.at >= xw.ms ? ww.volume : xw.from + (ww.volume - xw.from) * Math.max(0, (dw - xw.at) / xw.ms)
    }

    function Ks(ww) {
      const dw = Object.entries(ww),
        xw = new Uint32Array(dw.length);
      let sw = 0;
      for (const [vw, [, Ow]] of dw.entries()) xw[vw] = Ow.length, sw += Ow.length;
      const Kw = new Float64Array(3 * sw);
      let ow = 0;
      for (const [, vw] of dw)
        for (const ww of vw) Kw.set(ww, ow), ow += 3;
      return {
        blocks: dw.map((ww => {
          let [dw] = ww;
          return dw
        })).join("\0"),
        counts: xw,
        values: Kw
      }
    }
    class os {
      constructor(ww, dw) {
        this.core = ww, this.warn = dw, this.latest = 0
      }
      async feed() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vs;
        const dw = ++this.latest;
        let xw;
        try {
          xw = await ww()
        } catch (sw) {
          return void(this.core.isStopped || dw !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", sw))
        }
        dw === this.latest && (this.core.setBlockColours(xw) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function vs() {
      return Ks((await xw.e(9).then((() => xw(40154)))).averageColors)
    }
    var Os = xw(8524),
      Ws = xw(8527),
      Ss = xw(42417),
      Cs = xw(6818),
      Hs = xw(42560),
      bs = xw(42375),
      ms = xw(469),
      Ds = xw(10522),
      Ys = xw(460),
      ts = xw(161),
      cs = xw(42305);
    const Ms = [3e4, 12e4, 3e5];
    class ns extends Error {}
    const Vs = {
      mobTypes: ms.k,
      vehicleTypes: Ds.d,
      mobAiStates: ms.g,
      playerPoses: Ys.n
    };
    var Is = xw(42294),
      Ns = xw(42549),
      Ps = xw(42312),
      ys = xw(42334);

    function Es(ww) {
      const {
        lost: dw,
        nowMs: xw,
        drewAtMs: sw,
        visibilityChangedAtMs: Kw,
        hidden: ow,
        animationFrameAtMs: vw
      } = ww;
      let Ow;
      return Ow = ow ? "hidden" : null === sw ? "none" : null !== Kw && Kw > sw ? "shown" : fs(xw - sw), {
        lossCause: void 0 === dw ? "none" : (0, Nx.n)(!1, dw.message, "destroyed" === dw.reason),
        lossStall: Ow,
        lossRaf: null === vw ? "none" : fs(xw - vw)
      }
    }

    function fs(ww) {
      return String(Math.max(0, Math.round(ww)))
    }
    var ps = xw(6561),
      Ts = xw(42094),
      Us = xw(42510);
    const as = [15, 60, 300, 900, 1800],
      As = 4,
      hs = 100;

    function qs(ww, dw) {
      return Math.max(0, Math.floor((dw - ww) / 1e3))
    }

    function us(ww) {
      return as.filter((dw => dw <= ww)).length
    }

    function rs(ww) {
      return ww
    }

    function ls(ww) {
      var dw;
      return null !== (dw = as[us(ww) - 1]) && void 0 !== dw ? dw : 0
    }

    function ks(ww) {
      return Math.round(ww / Ts.e)
    }
    var Qs = xw(42415),
      Rs = xw(44660),
      zs = xw(1315),
      es = xw(11139),
      Gs = xw(903),
      Fs = xw(44662),
      Zs = xw(44670),
      Xs = xw(4219),
      Bs = xw(1688);
    const Ls = "Reconnecting";
    class gs {
      constructor(ww) {
        this.hooks = ww, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ww => {
          ww.persisted || this.leave()
        }, this.controller = new Xs.h(((dw, xw) => ww.reconnect(dw, xw)), {
          isSessionLive: () => !this.ended && ww.isLive(),
          onPhaseChanged: ww => {
            this.onPhaseChanged(ww)
          },
          onReconnected: dw => {
            ww.onReconnected(dw)
          },
          onGaveUp: dw => {
            !this.ended && ww.isLive() && ww.onGaveUp(this.sessionBased, dw)
          }
        })
      }
      onInitialInfo(ww, dw) {
        this.graceMs = ww, this.sessionBased = dw
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ww) {
        this.ended || this.controller.onConnectionLost(ww, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ww = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          dw = this.controller.heldToken;
        this.end(), ww && "" !== dw && this.hooks.releaseSeat(dw)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ww) {
        const dw = (0, Xs.G)(ww);
        dw !== this.stopped && (this.stopped = dw, this.hooks.freeze(dw));
        const xw = "frozen" === ww || "resuming" === ww && this.frozen;
        xw && !this.frozen ? (0, Bs.B)(Ls, {
          overridesPause: !0
        }) : !xw && this.frozen && (0, Bs.z)(Ls), this.frozen = xw, this.setListening("connected" !== ww), Ww.m.Mb(Xs.C, xw ? "frozen" : ww)
      }
      setListening(ww) {
        ww !== this.listening && (this.listening = ww, ww ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var wK = xw(8301),
      dK = xw(4964);
    const xK = dK.v.KeysDisabled | dK.v.LookFrozen | dK.v.ClicksSuppressed,
      sK = Xs.k,
      KK = 2 * Xs.k;
    var oK = (0, Zs.d)("resumingConn");
    class vK {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ww, this.now = dw, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, oK, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new gs({
          reconnect: (ww, dw) => this.reconnect(ww, dw),
          isLive: () => ww.isLive(),
          onReconnected: dw => {
            this.landed = dw, ww.onReconnected(dw), this.landIfResumed()
          },
          onGaveUp: (dw, xw) => {
            this.abortAttempt(), ww.onGaveUp(dw, xw)
          },
          freeze: dw => {
            ww.jT(dw), (0, wK.j)(xK, dw ? xK : 0, "reconnectFreeze")
          },
          releaseSeat: ww => {
            this.releaseSeat(ww)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Fs.e)(this, oK)[oK]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ww) {
        let {
          conn: dw,
          graceMs: xw,
          sessionBased: sw,
          replayOffer: Kw
        } = ww;
        this.session.onInitialInfo(xw, sw), this.isResuming() && (this.initialInfoConn = dw, this.initialInfoOffer = Kw, this.landIfResumed())
      }
      onResumeComplete(ww) {
        0 !== ww && (ww === (0, Fs.e)(this, oK)[oK] ? ((0, Fs.e)(this, oK)[oK] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = ww))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(ww) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Fs.e)(this, oK)[oK] = 0, this.session.onConnectionLost(ww)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Fs.e)(this, oK)[oK] = 0, this.session.end()
      }
      reconnect(ww, dw) {
        const xw = this.attempt;
        if (null !== xw && this.awaitingJoinRoom(xw, xw.socket.joinDeadlineMs)) return xw.result;
        this.abortAttempt();
        const sw = new AbortController,
          Kw = this.drops,
          ow = {
            attachedAt: null,
            joinDeadlineMs: sK
          },
          vw = this.shell.reconnect(ww, sw.signal, (ww => {
            ow.attachedAt = this.now(), ow.joinDeadlineMs = ww ? KK : sK
          }), dw).then((ww => {
            if (this.clearAttempt(Ow), this.drops !== Kw) throw new Error("the resumed room dropped before its attempt settled");
            return ww
          }), (ww => {
            throw this.clearAttempt(Ow), ww
          })),
          Ow = {
            abort: sw,
            socket: ow,
            result: vw
          };
        return this.attempt = Ow, vw
      }
      clearAttempt(ww) {
        this.attempt === ww && (this.attempt = null)
      }
      abortAttempt() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const dw = this.attempt;
        this.attempt = null, null === dw || void 0 === dw || dw.abort.abort(ww)
      }
      awaitingJoinRoom(ww, dw) {
        let {
          socket: {
            attachedAt: xw
          }
        } = ww;
        return null !== xw && this.now() - xw < dw
      }
      releaseSeat(ww) {
        const dw = this.attempt,
          xw = null !== dw && this.awaitingJoinRoom(dw, sK);
        this.abortAttempt(new sd.r), xw || this.shell.releaseSeat(ww)
      }
      landIfResumed() {
        const ww = this.landed;
        if (null !== ww && ww.conn === this.initialInfoConn) {
          const dw = this.initialInfoOffer && this.completedEarlyConn !== ww.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !dw) return void this.land();
          (0, Fs.e)(this, oK)[oK] = ww.conn, this.session.onResuming()
        }
      }
    }
    class OK {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ww, this.now = dw, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var ww;
          const dw = this.now(),
            xw = dw - this.lastCheckAt <= 2e3,
            sw = "visible" === document.visibilityState,
            Kw = dw - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(Kw, 2e3), this.missed ||= !sw || !this.wasVisible || Kw > 5e3, this.lastCheckAt = dw, !sw || xw && this.wasVisible || (this.resumedAt = dw), this.wasVisible = sw, sw && null !== (ww = Gx.serverSilenceExcused) && void 0 !== ww && ww.call(Gx) ? this.lastHeardAt = dw : sw && dw - this.lastHeardAt > 12e3 && dw - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = dw(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const ww = this.now();
        (null === this.heardSince || ww - this.lastHeardAt > 5e3) && (this.heardSince = ww), this.lastHeardAt = ww, this.ranMs = 0, this.missed = !1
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
    var WK = xw(44672);
    var SK = xw(42360),
      CK = xw(42354),
      HK = xw(3246),
      bK = xw(2792),
      mK = xw(7323),
      DK = xw(42380),
      YK = xw(8761);

    function tK(ww) {
      let {
        pack: dw,
        gameSource: xw
      } = ww;
      if (null !== xw && "" !== xw) return `game:${xw}`;
      if (null === dw) return "default";
      const {
        id: sw,
        version: Kw
      } = dw.metaData;
      if (sw !== HK.r.CUSTOM) return `${sw}@${Kw}`;
      const ow = [];
      for (const vw of [dw.textureOverrides, dw.modelOverrides, dw.animations])
        for (const [ww, dw] of Object.entries(null !== vw && void 0 !== vw ? vw : {})) ow.push(`${ww}:${dw.length}`);
      return `${sw}:${(0,bK.r)(ow.join())}`
    }
    var cK = xw(7565),
      MK = xw(6828),
      nK = xw(44674),
      VK = xw(1254),
      IK = xw(6835),
      NK = xw(106),
      PK = xw(6545),
      yK = xw(1019),
      EK = xw(6495),
      fK = xw(6539),
      JK = xw(6513),
      pK = xw(42738),
      TK = xw(7606),
      UK = xw(44682);
    const iK = Object.values(Os.w).reduce(((ww, dw) => ww | dw), 0),
      aK = {
        [Os.y.LabLow]: iK,
        [Os.y.Default]: iK,
        [Os.y.High]: iK,
        [Os.y.LowPack]: Os.j.LowPack,
        [Os.y.Phone]: Os.j.Phone,
        [Os.y.PhoneLowPack]: Os.j.PhoneLowPack
      };

    function AK(ww) {
      let {
        flagOn: dw,
        forced: xw,
        gpuOff: sw,
        mobile: Kw,
        preset: ow,
        debug: vw = !1,
        tier: Ow = null,
        armB: Ww = !1
      } = ww;
      if (!(null !== xw && void 0 !== xw ? xw : dw && !sw)) return 0;
      let Sw = null === Ow ? function(ww, dw) {
          return ww ? "low" === dw ? Os.y.PhoneLowPack : Os.y.Phone : "low" === dw ? Os.y.LowPack : "high" === dw || "ultra" === dw ? Os.y.High : Os.y.Default
        }(Kw, ow) : jK[Ow],
        Cw = aK[Sw];
      if (0 === Cw) {
        if (!vw) return 0;
        Sw = Os.y.LabLow, Cw = iK
      }
      const Hw = (vw ? Os.h : 0) | (Ww ? Os.d : 0);
      return (Cw | Sw << Os.n | Hw) >>> 0
    }
    const jK = {
      low: Os.y.LabLow,
      default: Os.y.Default,
      high: Os.y.High,
      phone: Os.y.Phone
    };
    var hK = xw(39794),
      qK = xw(7331),
      uK = xw(42455),
      rK = xw(42453),
      lK = xw(42464);
    const kK = Ws.xb.ChunkRequested | Ws.xb.ChunkStored | Ws.xb.MeshLanded | Ws.xb.PlayerChunk | Ws.xb.WorldgenQueued | Ws.xb.WorldgenGenerated | Ws.xb.PlaceWaitOut | Ws.xb.PlacedLateNear | Ws.xb.PlacedLateFar;
    var QK = xw(7026),
      RK = xw(43179),
      zK = xw(4968),
      eK = xw(2303),
      GK = xw(2428),
      FK = xw(1169),
      ZK = xw(6096),
      XK = xw(836);
    const BK = 5,
      LK = 1e4,
      gK = 150,
      wo = gK + 10;
    let xo, so = [],
      Ko = 0,
      oo = !1;

    function vo(ww, dw) {
      oo || (oo = !0, document.addEventListener("pointerlockchange", (() => {
        Ko++
      })));
      const xw = Ko,
        sw = performance.now();
      clearTimeout(xo), xo = setTimeout((() => {
        const Kw = performance.now();
        Kw - sw > 2 * gK || !ww() || ! function(ww) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Ko === ww && !(0, bw.f)()
        }(xw) || (so = so.filter((ww => Kw - ww < LK)), so.length >= BK || (so.push(Kw), window.focus(), dw()))
      }), gK)
    }
    var Oo = xw(7539);

    function Wo(ww) {
      const dw = ww instanceof Element && ww !== document.body && ww !== document.documentElement && !(0, GK.p)(ww) && !ww.closest("#root");
      return {
        editable: (0, Oo.d)(ww),
        outsideView: dw
      }
    }
    var So = xw(1271),
      Co = xw(6601);

    function Ho(ww) {
      return ww instanceof HTMLIFrameElement && null !== ww.closest(`[${Co.h}]`)
    }
    var bo = xw(4975),
      mo = xw(8535),
      Do = xw(7032);
    const Yo = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((ww => `[role='${ww}']:not([aria-disabled='true'])`))].join(", ");
    class to {
      constructor(ww) {
        this.releaseAsk = void 0, this.onPointer = ww => {
          (0, nx.r)() && "mouse" === ww.pointerType && ("pointercancel" === ww.type ? this.end(!1) : "pointerup" !== ww.type && 0 !== ww.buttons || this.end(!0))
        }, this.releaseAsk = new Do.c(ww)
      }
      press(ww) {
        this.end(!1);
        const dw = function(ww) {
          return ww instanceof Element && (null !== ww.closest(Yo) || "pointer" === getComputedStyle(ww).cursor)
        }(ww);
        return dw && (0, nx.J)(!0), dw
      }
      end(ww) {
        this.releaseAsk.cancel(), (0, nx.r)() && ((0, nx.J)(!1), ww && this.releaseAsk.start())
      }
    }
    var co = xw(2482),
      Mo = xw(44686),
      no = xw(6516),
      Vo = xw(7791);
    const Io = 1e3 / 72;
    class No {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ww, dw, xw) {
        if (null !== this.fell) return null;
        if (!xw) return this.leftPlay(), null;
        const sw = this.lastMs;
        if (this.lastMs = ww, null === sw) return null;
        const Kw = ww - sw;
        if (!(Kw > 0) || Kw > 5e3) return this.leftPlay(), this.lastMs = ww, null;
        this.started = !0, this.playMs += Kw, this.sinceEnteredMs += Kw, this.windowMs += Kw, this.intervals.push(Kw);
        const ow = Kw > Vo.e,
          vw = "drawn" !== dw;
        return this.late += ow ? 1 : 0, this.undrawn += vw ? 1 : 0, this.hitches += ow || vw ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ww = this.intervals.length,
          dw = Po(this.intervals),
          xw = this.late / ww,
          sw = this.undrawn / ww,
          Kw = dw <= 20 && this.hitches / ww >= .2,
          ow = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), ow ? (this.badInRow = Kw ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: dw,
          lateShare: xw,
          undrawnShare: sw
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Po(ww) {
      var dw;
      const xw = [...ww].sort(((ww, dw) => ww - dw));
      return null !== (dw = xw[xw.length >> 1]) && void 0 !== dw ? dw : Number.NaN
    }
    let yo = null,
      Eo = !1;

    function fo() {
      Eo = !1
    }

    function Jo(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      Eo && (0, no.c)(ww, dw)
    }

    function po(ww) {
      Jo("mfn_touch_page"), ww.target === yo && Jo("mfn_touch_canvas")
    }
    const To = {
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
      Uo = 1e3,
      io = {
        look: 1 / 0,
        press: 1 / 0
      };
    let ao = null,
      Ao = !1;

    function jo(ww, dw) {
      if (!Ao) return;
      null !== ao && ao[dw ? "lookStamps" : "pressStamps"]++;
      const xw = dw ? "look" : "press";
      ww < io[xw] && (io[xw] = ww)
    }

    function ho(ww, dw, xw, sw) {
      if (null === dw) return {
        surface: ww,
        mid: null
      };
      const {
        parts: Kw,
        overridden: ow
      } = (0, JK.g)();
      "mid_frames" === dw && ow && console.info(`[mid frames] parts ${[...Kw].join(",")||"none"}${Kw.has("transfer")?"":": no transfer"}`);
      const vw = xw ? sw ? function() {
        var ww;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const dw = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === dw || void 0 === dw || null === (ww = dw.getExtension("WEBGL_lose_context")) || void 0 === ww || ww.loseContext(), null !== dw
      }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== vw ? (console.info(`[mid frames] none this session: ${vw}`), {
        surface: ww,
        mid: {
          arm: dw,
          outcome: vw
        }
      }) : "control" !== dw && Kw.has("transfer") ? {
        surface: ww.transferControlToOffscreen(),
        mid: {
          arm: dw,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: ww,
        mid: {
          arm: dw,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class qo {
      constructor() {
        this.element = null
      }
      set(ww) {
        if (ww === (null !== this.element)) return;
        var dw;
        if (!ww) return null === (dw = this.element) || void 0 === dw || dw.remove(), void(this.element = null);
        const xw = document.createElement("div");
        xw.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(xw), xw.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = xw
      }
    }
    class uo {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ww, this.sumMs = 0, this.count = 0
      }
      add(ww) {
        this.sumMs += ww, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ww) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class ro {
      constructor(ww, dw, xw) {
        var sw, Kw;
        this.host = xw, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new qo, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, co.m)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new uo(null === (sw = this.lagSamples) || void 0 === sw ? void 0 : sw.raf), this.lagMid = new uo(null === (Kw = this.lagSamples) || void 0 === Kw ? void 0 : Kw.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new No, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = ww.arm, this.offscreen = "mfc_handed_over" === ww.outcome, (0, no.d)(ww.outcome) && function(ww) {
          yo = ww, window.addEventListener("touchstart", po, {
            capture: !0,
            passive: !0
          }), document.addEventListener("visibilitychange", fo)
        }(dw);
        const {
          parts: ow,
          overridden: vw
        } = (0, JK.g)();
        this.parts = ow, this.partsOverridden = vw, this.since = performance.now(), Ao = !0, io.look = 1 / 0, io.press = 1 / 0, null !== this.lagSamples && (ao = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ww, dw, xw, sw) {
          window.__bloxdMidFrameLag = () => ({
            arm: ww,
            offscreen: dw,
            raf: ko(xw.raf),
            mid: ko(xw.mid),
            counts: {
              ...sw
            },
            page: (0, no.f)()
          })
        }(this.arm, this.offscreen, this.lagSamples, ao))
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
      holds(ww, dw) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ww && !(0, Mo.g)(Uo, dw)
      }
      animationFrame(ww) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (ww - this.lastRafMs <= 5e3 && Jo("mfn_play_ms", ww - this.lastRafMs), this.intervals.push(ww - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ww
      }
      afterAnimationFrame(ww, dw, xw) {
        const sw = performance.now(),
          Kw = this.host.inGame();
        ! function(ww) {
          Eo = ww && null !== yo
        }(Kw && !document.hidden), "drawn" === dw && (this.rafDrawn++, Jo("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, sw, !0));
        const ow = this.fallBackWatch.frame(ww, dw, Kw && !document.hidden);
        if (null !== ow && this.fallBack(ow), this.hold.set(this.holds(Kw, sw)), sw - this.since >= 6e4 && this.report(sw), !this.drawsMids) return void(this.offscreen && this.fellBack && Jo("mfn_skip_fell_back"));
        const vw = this.intervalMs(),
          Ow = this.skipWhy(Kw, vw, dw, sw - xw, sw);
        null === Ow ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ww + vw / 2 - sw))) : this.skip(Ow)
      }
      fallBack(ww) {
        this.clearTimer(),
          function(ww, dw, xw) {
            (0, nw.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ww.playMs / 1e3),
              median_ms: Math.round(10 * ww.medianMs) / 10,
              late_pct: Math.round(100 * ww.lateShare),
              undrawn_pct: Math.round(100 * ww.undrawnShare)
            }, {
              ...xw,
              drew: dw ? "yes" : "no"
            }), (0, Yw.O)({
              value: dw ? "midfb_drew" : "midfb_shadow",
              playMs: ww.playMs
            })
          }(ww, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Ao = !1, yo = null, Eo = !1, window.removeEventListener("touchstart", po, {
          capture: !0
        }), document.removeEventListener("visibilitychange", fo), this.report(performance.now())
      }
      skipWhy(ww, dw, xw, sw, Kw) {
        return ww ? document.hidden ? "hidden" : (0, Mo.g)(Uo, Kw) ? "projected" : dw >= Io && dw <= 20 ? "paced" === xw ? "gpu_paced" : Math.max(sw, this.midCostMs) > dw / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Mo.g)(Uo, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ww = performance.now(),
          dw = this.host.runMid(ww);
        switch (this.midCostMs = performance.now() - ww, dw) {
          case Os.ac.Drawn:
            this.midDrawn++, Jo("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Os.ac.Paced:
            this.midPaced++, Jo("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case Os.ac.NotDrawn:
            this.skip("not_drawn");
            break;
          case Os.ac.Refused:
            this.skip("refused"), this.countRefusal(ww)
        }
      }
      intervalMs() {
        return Po(this.intervals)
      }
      skip(ww) {
        var dw;
        this.skips.set(ww, (null !== (dw = this.skips.get(ww)) && void 0 !== dw ? dw : 0) + 1);
        const xw = To[ww];
        null !== xw && Jo(xw), null !== this.lagSamples && this.count(`skip_${ww}`)
      }
      countRefusal(ww) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const dw = this.host.midRefusal(ww);
        0 === dw && this.count("refused_unexplained");
        for (let xw = 0; xw < 32; xw++) dw & 1 << xw && this.count(`refused_bit_${xw}`)
      }
      count(ww) {
        var dw;
        null !== this.lagSamples && null !== ao && (ao[ww] = (null !== (dw = ao[ww]) && void 0 !== dw ? dw : 0) + 1)
      }
      drew(ww, dw, xw) {
        const sw = xw ? Math.min(io.look, io.press) : io.look;
        sw !== 1 / 0 && ww.add(dw - sw), io.look = 1 / 0, xw && (io.press = 1 / 0)
      }
      report(ww) {
        var dw, xw;
        const sw = (ww - this.since) / 1e3;
        if (0 === this.rafDrawn || sw <= 0) return void(this.since = ww);
        const Kw = this.intervalMs(),
          ow = {
            seconds: Math.round(sw),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / sw * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Kw) ? Math.round(10 * Kw) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [vw, Ow] of this.skips) ow[`skip_${vw}`] = Ow;
        (0, nw.logClientMeasurement)("mid_frames", ow, this.tags), this.since = ww, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new uo(null === (dw = this.lagSamples) || void 0 === dw ? void 0 : dw.raf), this.lagMid = new uo(null === (xw = this.lagSamples) || void 0 === xw ? void 0 : xw.mid)
      }
    }

    function ko(ww) {
      const dw = [...ww].sort(((ww, dw) => ww - dw)),
        xw = ww => {
          var xw;
          return 0 === dw.length ? null : null !== (xw = dw[Math.min(dw.length - 1, Math.ceil(ww * dw.length) - 1)]) && void 0 !== xw ? xw : null
        };
      return {
        n: dw.length,
        p50: xw(.5),
        p90: xw(.9),
        p99: xw(.99)
      }
    }
    const Qo = new Set([Os.Rb.KeyDown, Os.Rb.MouseMove, Os.Rb.MouseDown, Os.Rb.Wheel, Os.Rb.TouchStart, Os.Rb.TouchMove]);

    function Ro(ww) {
      return (ww.shiftKey ? Os.dc.Shift : 0) | (ww.ctrlKey ? Os.dc.Ctrl : 0) | (ww.altKey ? Os.dc.Alt : 0) | (ww.metaKey ? Os.dc.Meta : 0) | ("repeat" in ww && ww.repeat ? Os.dc.Repeat : 0) | (ww.isTrusted ? 0 : Os.dc.Untrusted | function(ww) {
        try {
          const {
            editable: dw,
            outsideView: xw
          } = Wo(ww.target);
          return (dw ? Os.dc.UntrustedEditable : 0) | (xw ? Os.dc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ww))
    }

    function zo(ww) {
      return "touchOnly" !== (0, XK.d)() && "function" === typeof ww.requestPointerLock && !(0, FK.k)(navigator.userAgent)
    }

    function eo(ww) {
      return 0 === ww.button ? ww.altKey ? mo.l["Alt+Left Click"] : mo.l.Mouse1 : 1 === ww.button ? mo.l.Mouse2 : mo.l.Mouse3
    }

    function Go(ww) {
      return 1 === ww ? 4 : 2 === ww ? 2 : 1 << ww
    }
    const Fo = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Zo = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Xo = 32768,
      Bo = 1,
      Lo = 10;

    function go(ww) {
      return Math.min(Math.max(Math.round(ww), 0), 65535)
    }

    function wv(ww, dw, xw) {
      const sw = function() {
          const ww = new AbortController,
            dw = {
              capture: !0,
              passive: !0,
              signal: ww.signal
            };
          let xw = !1,
            sw = -1 / 0,
            Kw = !1,
            ow = !0;
          document.addEventListener("pointerover", (ww => {
            "touch" !== ww.pointerType && (xw = Ho(ww.target), ow ||= xw)
          }), dw);
          const vw = ww => {
            sw = performance.now(), Kw = ww.type.startsWith("touch") || "touch" === ww.pointerType
          };
          for (const Ow of Co.d) window.addEventListener(Ow, vw, dw);
          return document.addEventListener("visibilitychange", (() => {
            ow ||= document.hidden
          }), dw), window.addEventListener("blur", (() => {
            const ww = navigator.userActivation,
              dw = (null === ww || void 0 === ww ? void 0 : ww.isActive) && performance.now() - sw > Co.i;
            ow = xw || Kw || dw
          }), {
            passive: !0,
            signal: ww.signal
          }), {
            tookItself: () => !ow && document.hasFocus() && Ho(document.activeElement),
            stop: () => {
              ww.abort(), ow = !0
            }
          }
        }(),
        Kw = [sw.stop],
        ow = (ww, dw, xw, sw) => {
          const ow = ww => {
            (0, GK.v)(ww) || xw(ww)
          };
          ww.addEventListener(dw, ow, sw), Kw.push((() => {
            ww.removeEventListener(dw, ow, sw)
          }))
        },
        vw = (ww, dw) => {
          Kw.push((0, So.e)(ww, (ww => {
            (0, GK.v)(ww) || dw(ww)
          })))
        },
        Ow = {
          capture: !0,
          passive: !0
        },
        Ww = (ww, xw, sw, Kw, ow) => (!(0, bo.c)() || !Qo.has(ww)) && (dw(ww, xw, sw, Kw, ow), !0),
        Sw = () => document.pointerLockElement === ww,
        Cw = (0, Gs.e)(),
        Hw = ww => {
          ww.ctrlKey && xw.ctrlCombosAreGames() && !(0, wK.f)(ww.target) && !(0, ZK.f)(ww) && ww.preventDefault()
        },
        bw = (ww, sw, Kw) => {
          xw.inspect(ww, sw, !1), dw(Os.Rb.KeyUp, sw, 0, 0, (0, zK.o)(Kw, ww.timeStamp)), xw.keyReleased(sw)
        },
        mw = new Map,
        Dw = (ww, dw, xw) => ww[xw] || ("AltRight" === dw || "ControlLeft" === dw) && ww.getModifierState("AltGraph"),
        Yw = new Map,
        tw = () => {
          mw.clear(), Yw.clear()
        },
        Mw = ww => {
          if (ww.isTrusted && document.hasFocus())
            for (const [dw, xw] of Yw) Yw.delete(dw), Dw(ww, dw, xw) || (mw.delete(dw), bw(ww, mo.l[dw], Ro(ww)))
        };
      ww.tabIndex = -1;
      let nw = 0,
        Vw = 0;
      const Iw = () => {
          const dw = ww.getBoundingClientRect();
          nw = dw.left, Vw = dw.top
        },
        Nw = !xw.canLock(),
        Pw = Nw && (0, FK.k)(navigator.userAgent);
      let yw = "mouse";
      const Ew = () => !Sw() && ("mouse" === yw || !xw.touchUiShown()),
        fw = (ww, dw, xw) => {
          const sw = (go(ww.clientX - nw) | go(ww.clientY - Vw) << 16) >>> 0;
          Ww(Os.Rb.MouseMove, Os.ec.Point, dw, xw, sw)
        },
        Jw = () => {
          xw.viewShown() && (0, nx.T)()
        };
      let pw = !1,
        Tw = 0;
      const Uw = () => {
        pw && (pw = !1, xw.viewShown() && (0, nx.R)())
      };
      Kw.push((() => {
        clearTimeout(Tw)
      })), ow(window, "keydown", (ww => {
        "Escape" === ww.key ? (0, nx.k)() : ww.repeat || (0, wK.f)(ww.target) || (pw = !0, clearTimeout(Tw), Tw = window.setTimeout(Uw, 0))
      }), Ow), ow(window, "keydown", (ww => {
        Uw(), Hw(ww), Mw(ww);
        const dw = mo.l[ww.code];
        if ("number" !== typeof dw || !xw.viewShown()) return;
        const sw = (0, wK.f)(ww.target);
        sw || !xw.prevents(dw) && !Fo.has(ww.code) || ww.preventDefault(), ww.repeat || xw.inspect(ww, dw, !0), Ww(Os.Rb.KeyDown, dw, 0, 0, (0, zK.o)(Ro(ww), ww.timeStamp)) && mw.set(ww.code, dw), sw || xw.keyPressed(dw)
      }), {
        capture: !1,
        passive: !1
      }), ow(window, "keyup", (ww => {
        "Escape" === ww.key && (0, nx.m)(), Hw(ww), mw.delete(ww.code), Yw.delete(ww.code), Mw(ww);
        const dw = mo.l[ww.code];
        "number" === typeof dw && bw(ww, dw, Ro(ww))
      }), {
        capture: !0,
        passive: !1
      }), ow(document, "fullscreenchange", (ww => {
        document.fullscreenElement && (0, nx.s)() && !Sw() && Nd(ww), (0, nx.p)()
      }), {
        passive: !0
      });
      const iw = ww => {
        "mouse" === yw && Ew() ? fw(ww, ww.movementX, ww.movementY) : Sw() ? (jo(ww.timeStamp, !0), Ww(Os.Rb.MouseMove, Os.ec.Stamped, ww.movementX, ww.movementY, (0, zK.o)(0, ww.timeStamp))) : Ww(Os.Rb.MouseMove, 0, ww.movementX, ww.movementY, 0)
      };
      let aw, Aw = !1,
        jw = null,
        hw = 0,
        qw = null;
      const uw = ww => {
          const dw = qw;
          return !Aw || !ww.isTrusted || (null === dw || void 0 === dw ? void 0 : dw.type) !== ww.type || ("mousemove" !== ww.type && dw.button !== ww.button || (qw = null, !1))
        },
        rw = ww => {
          const dw = aw;
          return aw = ww.buttons, dw
        },
        lw = (ww, dw) => {
          qw = {
            type: ww,
            button: dw.button
          }
        },
        kw = ww => Aw && ww.isTrusted && "mouse" === ww.pointerType;
      vw("mousemove", (ww => {
        if (!uw(ww)) return;
        iw(ww);
        const dw = jw;
        jw = null, null !== dw && ww.isTrusted && (dw.plain && dw.x === ww.movementX && dw.y === ww.movementY ? dw.locked && Sw() && (0 !== ww.movementX || 0 !== ww.movementY) && ++hw >= Lo && (Aw = !0) : hw = 0)
      }));
      let Qw = 0,
        Rw = 0;
      const zw = [];
      let ew = 0,
        Gw = !1;
      const Fw = (ww, sw) => {
          var Kw;
          const ow = sw <= 2 ? null !== (Kw = zw[sw]) && void 0 !== Kw ? Kw : eo(ww) : void 0;
          void 0 !== ow && xw.inspect(ww, ow, !1), dw(Os.Rb.MouseUp, sw, ww.clientX, ww.clientY, (0, zK.o)(Ro(ww), ww.timeStamp)), void 0 !== ow && xw.keyReleased(ow)
        },
        Zw = (ww, dw, xw) => {
          const sw = ww.isTrusted && "number" === typeof ww.buttons;
          if (xw && (ew = sw && 0 !== (ww.buttons & Go(dw)) ? ew | 1 << dw : ew & ~(1 << dw)), !sw) return; - 1 === dw && 0 !== ww.buttons && (Gw = !0);
          const Kw = (Rw | Qw) & ew;
          if (0 !== Kw && (-1 !== dw || Gw))
            for (let ow = 0; Kw >> ow !== 0; ow++) {
              const xw = 1 << ow;
              ow !== dw && 0 !== (Kw & xw) && 0 === (ww.buttons & Go(ow)) && (ew &= ~xw, Qw &= ~xw, 0 !== (Rw & xw) && (Rw &= ~xw, Fw(ww, ow)))
            }
        };
      let Xw = !1,
        Bw = !1;
      const Lw = ww => {
          if ((0, bo.c)()) return;
          Mw(ww), Zw(ww, ww.button, !0);
          const sw = 1 << ww.button;
          if (!Sw() && (0, nx.P)() && (0, nx.c)() && (Bw = !0, !Xw)) return void(Qw |= sw);
          Qw &= ~sw;
          const Kw = ww.button <= 2 ? eo(ww) : void 0;
          void 0 !== Kw && (zw[ww.button] = Kw, xw.inspect(ww, Kw, !0)), Ew() && fw(ww, 0, 0), dw(Os.Rb.MouseDown, ww.button, ww.clientX, ww.clientY, (0, zK.o)(Ro(ww), ww.timeStamp)), Rw |= sw, void 0 !== Kw && xw.keyPressed(Kw)
        },
        gw = ww => {
          Mw(ww), Zw(ww, ww.button, !1);
          const dw = 1 << ww.button,
            xw = 0 !== (Qw & ~Rw & dw);
          Qw &= ~dw, Rw &= ~dw, xw || Fw(ww, ww.button)
        };
      ow(ww, "mousedown", (ww => {
        uw(ww) && Lw(ww)
      }), Ow), ow(window, "mouseup", (ww => {
        uw(ww) && gw(ww)
      }), Ow), ow(ww, "contextmenu", (ww => {
        ww.preventDefault()
      }), {
        passive: !1
      });
      const wd = ww => {
        (Sw() || (0, nx.q)() && (0, Bs.F)()) && (ww.ctrlKey || Cw && !document.fullscreenElement) && ww.preventDefault()
      };
      ow(ww, "wheel", (ww => {
        wd(ww), Mw(ww), Zw(ww, -1, !1), Ww(Os.Rb.Wheel, ww.deltaMode, ww.deltaX, ww.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const dd = {
          capture: !0,
          passive: !1
        },
        xd = ww => {
          ww ? window.addEventListener("wheel", wd, dd) : window.removeEventListener("wheel", wd, dd)
        };
      xd((0, nx.q)()), Kw.push((0, nx.v)(xd)), Kw.push((() => {
        xd(!1)
      }));
      const sd = new Map,
        Kd = new Set,
        od = ww => {
          const dw = "stylus" === ww.touchType;
          for (const xw of sd.values())
            if (!xw.touched && (dw || Math.abs(ww.clientX - xw.x) <= Bo && Math.abs(ww.clientY - xw.y) <= Bo)) return xw.touched = !0, !0;
          return !1
        },
        vd = ww => 32767 & ww,
        Od = new Set,
        Wd = ww => xw => {
          jo(xw.timeStamp, ww === Os.Rb.TouchMove);
          const sw = (0, zK.o)(Ro(xw), xw.timeStamp);
          ww !== Os.Rb.TouchStart && ww !== Os.Rb.TouchMove || ((ww, xw) => {
            const sw = ww.touches;
            if (sw)
              for (const Kw of Od) {
                let ww = !1;
                for (let dw = 0; dw < sw.length && !ww; dw++) ww = vd(sw[dw].identifier) === Kw;
                ww || (Od.delete(Kw), dw(Os.Rb.TouchCancel, Kw, 0, 0, xw))
              }
          })(xw, sw);
          const Kw = xw.changedTouches;
          let ow = !1;
          for (let dw = 0; dw < Kw.length; dw++) {
            const xw = Kw[dw];
            if (ww === Os.Rb.TouchStart && od(xw) && Kd.add(xw.identifier), Kd.has(xw.identifier)) {
              ww !== Os.Rb.TouchEnd && ww !== Os.Rb.TouchCancel || Kd.delete(xw.identifier), ow = !0;
              continue
            }
            const vw = vd(xw.identifier),
              Ow = Ww(ww, vw, xw.clientX - nw, xw.clientY - Vw, sw);
            ow ||= Ow, ww === Os.Rb.TouchStart ? Ow && Od.add(vw) : ww !== Os.Rb.TouchMove && Od.delete(vw)
          }
          ow && function(ww) {
            ww === Os.Rb.TouchStart ? Jo("mfn_touch_game") : ww === Os.Rb.TouchMove && Jo("mfn_drag_game")
          }(ww)
        },
        Sd = Wd(Os.Rb.TouchStart);
      ow(ww, "touchstart", (ww => {
        ww.preventDefault(), (0, bo.c)() || (xw.touchStarting(), Sd(ww))
      }), {
        passive: !1
      }), ow(ww, "touchmove", Wd(Os.Rb.TouchMove), Ow), ow(ww, "touchend", Wd(Os.Rb.TouchEnd), Ow), ow(ww, "touchcancel", Wd(Os.Rb.TouchCancel), Ow);
      const Cd = ww => Xo | 32767 & ww,
        Hd = (ww, dw) => {
          Ww(ww, Cd(dw.pointerId), dw.clientX - nw, dw.clientY - Vw, (0, zK.o)(Ro(dw), dw.timeStamp))
        },
        bd = new to(Jw);
      ow(window, "pointerdown", (dw => {
        dw.isTrusted && (qw = null), yw = dw.pointerType, "mouse" === dw.pointerType && (rw(dw), dw.target === ww ? bd.end(!1) : bd.press(dw.target) || Jw())
      }), Ow), Kw.push((() => {
        bd.end(!1)
      })), ow(ww, "pointerdown", (ww => {
        "pen" === ww.pointerType && 0 === ww.button && (0, nx.q)() && (0, Bs.F)() ? (ww.preventDefault(), (0, bo.c)() || (sd.set(ww.pointerId, {
          x: ww.clientX,
          y: ww.clientY,
          touched: !1
        }), xw.touchStarting(), Hd(Os.Rb.TouchStart, ww))) : kw(ww) && (lw("mousedown", ww), Lw(ww))
      }), {
        passive: !1
      }), vw("pointermove", (dw => {
        if (dw.isTrusted && (qw = null), bd.onPointer(dw), yw = (ww => Pw && "touch" === ww.pointerType && 0 === ww.buttons)(dw) ? "mouse" : dw.pointerType, sd.has(dw.pointerId) && Hd(Os.Rb.TouchMove, dw), "mouse" !== yw && Ew() && fw(dw, 0, 0), "mouse" !== dw.pointerType) return;
        const xw = rw(dw);
        if (dw.button >= 0 && void 0 !== xw && xw !== dw.buttons) {
          if (!kw(dw)) return;
          0 === (dw.buttons & Go(dw.button)) ? (lw("mouseup", dw), gw(dw)) : dw.target === ww && (lw("mousedown", dw), Lw(dw))
        } else(ww => {
          ww.isTrusted && (Aw ? (lw("mousemove", ww), iw(ww)) : Nw || (jw = {
            x: ww.movementX,
            y: ww.movementY,
            locked: Sw(),
            plain: -1 === ww.button
          }))
        })(dw)
      })), ow(window, "pointerup", (ww => {
        ww.isTrusted && (qw = null), bd.onPointer(ww), "mouse" === ww.pointerType && rw(ww), sd.delete(ww.pointerId) ? Hd(Os.Rb.TouchEnd, ww) : kw(ww) && (lw("mouseup", ww), gw(ww))
      }), Ow), ow(window, "pointercancel", (ww => {
        bd.onPointer(ww), sd.delete(ww.pointerId) && Hd(Os.Rb.TouchCancel, ww)
      }), Ow);
      let md = 0,
        Dd = !1;
      const Yd = () => {
          md = 0, Dd && xw.coverHeld() || (Iw(), xw.resized())
        },
        td = () => {
          if (Dd && xw.coverHeld()) return;
          const ww = xw.sizeCanvas();
          null !== ww && (Dd = !0, dw(Os.Rb.Resize, 0, ww.cssWidth, ww.cssHeight, (0, zK.j)(ww.renderScale))), Iw(), xw.resized(), 0 === md && (md = requestAnimationFrame(Yd))
        };
      ow(window, "resize", td, Ow), Kw.push(xw.watchRenderScale(td)), Kw.push((() => {
        cancelAnimationFrame(md)
      })), ow(window, "focus", (ww => {
        ww.isTrusted && (dw(Os.Rb.Focus, 0, 0, 0, 0), xw.viewShown() && (0, nx.T)())
      }), {
        passive: !0
      });
      const cd = () => {
          (0, nx.n)(), bd.end(!1), Qw = 0
        },
        Md = () => {
          Od.clear(), sd.clear(), Kd.clear()
        };
      let nd = 0,
        Vd = 0;
      ow(window, "blur", (sw => {
        cd(), (0, nx.g)();
        for (const ww of mw.keys()) {
          const dw = Zo.get(ww);
          void 0 !== dw && Yw.set(ww, dw)
        }
        sw.isTrusted && ((ww => {
          for (const [xw, sw] of sd) dw(Os.Rb.TouchCancel, Cd(xw), sw.x, sw.y, (0, zK.o)(0, ww));
          sd.clear()
        })(sw.timeStamp), dw(Os.Rb.Blur, Os.G.KeepTouches, 0, 0, 0)), Cw && sw.isTrusted && (vo((() => (0, Bs.F)() && xw.viewShown()), (() => {
          ww.focus({
            preventScroll: !0
          })
        })), clearTimeout(Vd), Vd = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ww of mw.values()) bw(sw, ww, 0);
            tw()
          }
        }), wo)), clearTimeout(nd), nd = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Bs.F)() && xw.viewShown() && ww.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Kw.push((0, Bs.q)((() => {
        sw.tookItself() && (0, Bs.F)() && xw.viewShown() && ww.focus({
          preventScroll: !0
        })
      }))), Kw.push((() => {
        clearTimeout(nd), clearTimeout(Vd), clearTimeout(xo)
      })), Cw && ow(window, "mousedown", (dw => {
        dw.isTrusted && !document.hasFocus() && (0, Bs.F)() && xw.viewShown() && (window.focus(), ww.focus({
          preventScroll: !0
        }))
      }), Ow), ow(document, "visibilitychange", (() => {
        document.hidden ? (dw(Os.Rb.Blur, 0, 0, 0, 0), Md()) : document.hasFocus() && dw(Os.Rb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Kw.push((0, bo.h)((() => {
        cd(), dw(Os.Rb.Blur, Os.G.Release, 0, 0, 0), xw.keysReleased(), tw(), Rw = 0, Md(), dw(Os.Rb.Joystick, 0, 0, 0, 0), document.hasFocus() && dw(Os.Rb.Focus, 0, 0, 0, 0)
      })));
      const Id = () => Nw && !(0, nx.q)() ? Os.Fc.Lockless : Os.Fc.Released,
        Nd = ww => {
          Sw() && (Xw = !1, Bw = !1), dw(Os.Rb.PointerLock, Sw() ? Os.Fc.Locked : Id(), 0, 0, 0), (0, nx.L)(Sw(), null === ww || void 0 === ww ? void 0 : ww.timeStamp)
        };
      return ow(document, "pointerlockchange", Nd, {
        passive: !0
      }), ow(document, "pointerlockerror", (() => {
        Xw ||= Bw, Bw = !1, (0, nx.t)()
      }), {
        passive: !0
      }), Nw && Kw.push((0, nx.v)((() => {
        dw(Os.Rb.PointerLock, Id(), 0, 0, 0)
      }))), td(), dw(document.hasFocus() ? Os.Rb.Focus : Os.Rb.Blur, 0, 0, 0, 0), Nd(), () => {
        for (const ww of Kw.splice(0)) ww()
      }
    }
    var dv = xw(6645),
      xv = xw(7543),
      sv = xw(39771),
      Kv = xw(55);
    const ov = new Map(mo.d.map(((ww, dw) => [ww, dw]))),
      vv = ["jump", "primary-fire", "alt-fire"],
      Ov = ["primary-fire", "alt-fire"];

    function Wv(ww) {
      return `${Kv.d}${ww}`
    }
    const Sv = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Cv(ww) {
      const dw = [];
      for (const xw of ww) {
        const ww = "string" === typeof xw ? mo.l[xw] : void 0;
        "number" === typeof ww && dw.push(ww)
      }
      return dw
    }
    class Hv {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ww, dw] of Object.entries(mo.g)) this.keys.set(ww, dw);
        this.updateKeySets()
      }
      prevents(ww) {
        return this.preventKeys.has(ww)
      }
      moves(ww) {
        return this.movementKeys.has(ww)
      }
      checks(ww, dw) {
        return (dw ? this.checkedDown : this.checkedUp).has(ww)
      }
      sync(ww, dw) {
        for (const [xw, sw] of this.keys) {
          const Kw = ww(Wv(xw)),
            ow = Array.isArray(Kw) ? Cv(Kw) : mo.g[xw];
          (ow.length !== sw.length || ow.some(((ww, dw) => ww !== sw[dw]))) && this.bind(xw, ow, dw)
        }
      }
      bind(ww, dw, xw) {
        const sw = ov.get(ww);
        if (void 0 !== sw) {
          xw(Os.Rb.Binding, 0, 0, 0, sw | Os.D.Clear << 8);
          for (const ow of [...dw, ...null !== (Kw = mo.h[ww]) && void 0 !== Kw ? Kw : []]) {
            var Kw;
            xw(Os.Rb.Binding, ow, 0, 0, sw | Os.D.Add << 8)
          }
          this.keys.set(ww, dw), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const sw of mo.m)
          for (const dw of null !== (ww = this.keys.get(mo.d[sw])) && void 0 !== ww ? ww : []) {
            var ww;
            this.preventKeys.add(dw)
          }
        this.movementKeys.clear();
        for (const sw of Sv)
          for (const ww of null !== (dw = this.keys.get(sw)) && void 0 !== dw ? dw : []) {
            var dw;
            this.movementKeys.add(ww)
          }
        for (const [sw, Kw] of [
            [this.checkedDown, vv],
            [this.checkedUp, Ov]
          ]) {
          sw.clear();
          for (const ww of Kw)
            for (const dw of null !== (xw = this.keys.get(ww)) && void 0 !== xw ? xw : []) {
              var xw;
              sw.add(dw)
            }
        }
      }
    }
    var bv = xw(8531),
      mv = xw(42862);
    const Dv = "[bloxd-wasm-client]";
    let Yv = null;

    function tv(ww, dw) {
      Yv && dw.writePendingInput() && Yv.push(function(ww, dw) {
        let xw = "";
        for (const sw of dw) xw += sw.toString(16).padStart(2, "0");
        return xw ? `${ww} ${xw}` : String(ww)
      }(ww, dw.rings.input.written()))
    }
    const cv = [];

    function Mv(ww, dw, xw, sw) {
      ww === Os.nb.InputAction && sw === Os.Jb && cv.push(dw.getUint32(xw, !0))
    }
    var nv = xw(44695),
      Vv = xw(42370);
    const Iv = 6e4,
      Nv = 3e5;
    var Pv = xw(7186);
    var yv = xw(42496),
      Ev = xw(42441),
      fv = xw(42445),
      Jv = xw(44704),
      pv = xw(7);

    function Tv(ww, dw) {
      const xw = pv.gb.encode(dw);
      ! function(ww, dw) {
        let xw = dw >= 0 ? 2 * dw : 2 * -dw - 1;
        for (; xw >= 128;) ww.push(xw % 128 | 128), xw = Math.floor(xw / 128);
        ww.push(xw)
      }(ww, xw.length);
      for (const sw of xw) ww.push(sw)
    }
    let Uv, iv, av;
    (() => {
      const ww = [0, "w", "length", 2, 65, 1, "e", "resolv", "then", null, "postCo", "okies", 3, void 0, 98, 8, 16, "b", 4, "iFrIeD", 512, 25, "012345", "d", "c", "a", 15, 169, 166, 6, 5, 195, 1023, 63, 128, 12, 255, 212, 71, 235, 76, 32, 35, 24, 7, 18, 10, 19, 64, 65535, 223, 13, 23, "h", 114, 126, 146, "Block ", "image "];

      function dw() {}
      const sw = (ww[0], pv[ww[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Kw = (ww[0], pv[ww[1]])("QkFCWUxPTg=="),
        ow = (ww[0], pv[ww[1]])("QW5kZXNpdGU="),
        vw = (ww[0], pv[ww[1]])("U21vb3RoIEdyYW5pdGU="),
        Ow = (ww[0], pv[ww[1]])("RGlvcml0ZQ=="),
        Ww = async (sw, Kw, ow, vw) => {
          "dB2Cud" in dw && function(...dw) {
            dw[ww[2]] = ww[0]
          }();
          const [{
            clientSideServerUrls: Ow
          }, {
            HttpPayloadType: Ww,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ww[6]]: Sw
          }] = await Promise.all([Promise[ww[7] + ww[6]]()[ww[8]]((() => xw(1584))), Promise[ww[7] + ww[6]]()[ww[8]]((() => xw(1481)))]), Cw = Ow.getHttpUrlFromWebSocketUrl(sw.endpoint), Hw = sw[ww[10] + ww[11]] === ww[9] ? ww[13] : await sw[ww[10] + ww[11]]();
          await Sw("" + Cw + Kw, ow, {
            retries: vw
          }, Ww.blob, Hw)
        };
      Uv = async (dw, xw) => {
        const Kw = function(ww, dw, xw, sw) {
          const Kw = [];
          Tv(Kw, ww), Tv(Kw, dw), Tv(Kw, xw);
          for (const ow of sw) Kw.push(ow);
          return Kw
        }(dw.game, dw.lobby, dw.sessionId, xw);
        try {
          await Ww(dw, "/persisted/keep-alive", {
            type: "nb",
            data: Kw
          }, ww[12])
        } catch (sw) {
          console.warn(sw)
        }
      };
      const Sw = (...xw) => (xw[ww[2]] = ww[3], "qpnpFl" in dw && function(...dw) {
        dw[ww[2]] = ww[0];
        const xw = require("path"),
          {
            version: sw
          } = require("../../package"),
          {
            version: Kw
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: ow
          } = require("@redacted/components/package"),
          {
            sdkVersion: vw
          } = require("@redacted/enterprise-plugin");
        require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), xw.resolve(__dirname, "../redacted.js")
      }(), Object.getOwnPropertyDescriptor(xw[ww[0]], xw[ww[5]]));

      function Cw() {
        Cw = function() {}
      }
      iv = () => {
        if ((ww[0], pv.G)(), Sw(navigator, sw) !== ww[13]) {
          function xw() {
            var dw = function(...dw) {
              function xw(...dw) {
                return dw[ww[2]] = ww[3], Ow(ow(Ww(dw[ww[0]]), Ww(dw[ww[5]])))
              }

              function Kw(...dw) {
                return dw[ww[2]] = ww[12],
                  function(...dw) {
                    var xw, sw, Kw, ow;
                    for (Cw(dw[ww[2]] = ww[3], dw[ww[3]] = dw[ww[5]].length, dw[ww[12]] = Array()), dw[ww[31]] = Array(Math.ceil(dw[ww[0]].length / ww[3])), xw = ww[0]; xw < dw[ww[31]].length; xw++) dw[ww[31]][xw] = dw[ww[0]].charCodeAt(xw * ww[3]) << ww[15] | dw[ww[0]].charCodeAt(xw * ww[3] + ww[5]);
                    for (; dw[ww[31]].length > ww[0];) {
                      for (Cw(ow = Array(), Kw = ww[0]), xw = ww[0]; xw < dw[ww[31]].length; xw++) Cw(Kw = (Kw << ww[16]) + dw[ww[31]][xw], sw = Math.floor(Kw / dw[ww[3]]), Kw -= sw * dw[ww[3]]), (ow.length > ww[0] || sw > ww[0]) && (ow[ow.length] = sw);
                      Cw(dw[ww[12]][dw[ww[12]].length] = Kw, dw[ww[31]] = ow)
                    }
                    for (dw[ww[30]] = "", xw = dw[ww[12]].length - ww[5]; xw >= ww[0]; xw--) dw[ww[30]] += dw[ww[5]].charAt(dw[ww[12]][xw]);
                    for (dw[ww[29]] = Math.ceil(dw[ww[0]].length * ww[15] / (Math.log(dw[ww[5]].length) / Math.log(ww[3]))), xw = dw[ww[30]].length; xw < dw[ww[29]]; xw++) dw[ww[30]] = dw[ww[5]][ww[0]] + dw[ww[30]];
                    return dw[ww[30]]
                  }(ow(Ww(dw[ww[0]]), Ww(dw[ww[5]])), dw[ww[3]])
              }

              function ow(...dw) {
                Cw(dw[ww[2]] = ww[3], dw[-ww[14]] = Sw(dw[ww[0]])), dw[-ww[14]].length > ww[16] && (dw[-ww[14]] = Iw(dw[-ww[14]], dw[ww[0]].length * ww[15]));
                var xw = Array(ww[16]),
                  sw = Array(ww[16]);
                for (dw[ww[17]] = ww[0]; dw[ww[17]] < ww[16]; dw[ww[17]]++) Cw(xw[dw[ww[17]]] = 909522486 ^ dw[-ww[14]][dw[ww[17]]], sw[dw[ww[17]]] = 1549556828 ^ dw[-ww[14]][dw[ww[17]]]);
                return dw[ww[18]] = Iw(xw.concat(Sw(dw[ww[5]])), ww[20] + dw[ww[5]].length * ww[15]), Hw(Iw(sw.concat(dw[ww[18]]), function(...dw) {
                  if (dw[ww[2]] = ww[12], dw[ww[0]] === ww[19]) return dw[ww[5]] + dw[ww[3]]
                }(ww[19], ww[20], 256)))
              }

              function vw(...xw) {
                xw[ww[2]] = ww[5];
                try {
                  dw[-ww[21]]
                } catch (sw) {
                  dw[-ww[21]] = ww[0]
                }
                for (Cw(xw[ww[25]] = dw[-ww[21]] ? ww[22] + "6789ABCDEF" : ww[22] + "6789abcdef", xw[ww[17]] = "", xw[ww[24]] = ww[13]), xw[ww[23]] = ww[0]; xw[ww[23]] < xw[ww[0]].length; xw[ww[23]]++) Cw(xw[ww[24]] = xw[ww[0]].charCodeAt(xw[ww[23]]), xw[ww[17]] += xw[ww[25]].charAt(xw[ww[24]] >>> ww[18] & ww[26]) + xw[ww[25]].charAt(xw[ww[24]] & ww[26]));
                return xw[ww[17]]
              }

              function Ow(...xw) {
                xw[ww[2]] = ww[5];
                try {
                  dw[ww[5]]
                } catch (sw) {
                  dw[ww[5]] = ""
                }
                for (Cw(xw[ww[5]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", xw[ww[17]] = "", xw[ww[28]] = xw[ww[0]].length), xw[-ww[27]] = ww[0]; xw[-ww[27]] < xw[ww[28]]; xw[-ww[27]] += ww[12])
                  for (xw[ww[30]] = xw[ww[0]].charCodeAt(xw[-ww[27]]) << ww[16] | (xw[-ww[27]] + ww[5] < xw[ww[28]] ? xw[ww[0]].charCodeAt(xw[-ww[27]] + ww[5]) << ww[15] : ww[0]) | (xw[-ww[27]] + ww[3] < xw[ww[28]] ? xw[ww[0]].charCodeAt(xw[-ww[27]] + ww[3]) : ww[0]), xw[ww[29]] = ww[0]; xw[ww[29]] < ww[18]; xw[ww[29]]++) xw[-ww[27]] * ww[15] + xw[ww[29]] * ww[29] > xw[ww[0]].length * ww[15] ? xw[ww[17]] += dw[ww[5]] : xw[ww[17]] += xw[ww[5]].charAt(xw[ww[30]] >>> ww[29] * (ww[12] - xw[ww[29]]) & ww[33]);
                return xw[ww[17]]
              }

              function Ww(...dw) {
                var xw, sw;
                for (Cw(dw[ww[2]] = ww[5], dw[ww[25]] = "", dw[ww[17]] = -ww[5]); ++dw[ww[17]] < dw[ww[0]].length;) Cw(xw = dw[ww[0]].charCodeAt(dw[ww[17]]), sw = dw[ww[17]] + ww[5] < dw[ww[0]].length ? dw[ww[0]].charCodeAt(dw[ww[17]] + ww[5]) : ww[0]), 55296 <= xw && xw <= 56319 && 56320 <= sw && sw <= 57343 && Cw(xw = 65536 + ((xw & ww[32]) << ww[46]) + (sw & ww[32]), dw[ww[17]]++), xw <= 127 ? dw[ww[25]] += String.fromCharCode(xw) : xw <= 2047 ? dw[ww[25]] += String.fromCharCode(192 | xw >>> ww[29] & 31, ww[34] | xw & ww[33]) : xw <= ww[49] ? dw[ww[25]] += String.fromCharCode(224 | xw >>> ww[35] & ww[26], ww[34] | xw >>> ww[29] & ww[33], ww[34] | xw & ww[33]) : xw <= 2097151 && (dw[ww[25]] += String.fromCharCode(240 | xw >>> ww[45] & ww[44], ww[34] | xw >>> ww[35] & ww[33], ww[34] | xw >>> ww[29] & ww[33], ww[34] | xw & ww[33]));
                return dw[ww[25]]
              }

              function Sw(...dw) {
                for (Cw(dw[ww[2]] = ww[5], dw[ww[39]] = Array(dw[ww[0]].length >> ww[3])), dw[ww[3]] = ww[0]; dw[ww[3]] < dw[ww[39]].length; dw[ww[3]]++) dw[ww[39]][dw[ww[3]]] = ww[0];
                for (dw[ww[3]] = ww[0]; dw[ww[3]] < dw[ww[0]].length * ww[15]; dw[ww[3]] += ww[15]) dw[ww[39]][dw[ww[3]] >> ww[30]] |= (dw[ww[0]].charCodeAt(dw[ww[3]] / ww[15]) & ww[36]) << ww[43] - dw[ww[3]] % ww[41];
                return dw[ww[39]]
              }

              function Hw(...dw) {
                for (Cw(dw[ww[2]] = ww[5], dw[ww[42]] = ""), dw[-ww[40]] = ww[0]; dw[-ww[40]] < dw[ww[0]].length * ww[41]; dw[-ww[40]] += ww[15]) dw[ww[42]] += String.fromCharCode(dw[ww[0]][dw[-ww[40]] >> ww[30]] >>> ww[43] - dw[-ww[40]] % ww[41] & ww[36]);
                return dw[ww[42]]
              }

              function bw(...dw) {
                return dw[ww[2]] = ww[3], dw[ww[0]] >>> dw[ww[5]] | dw[ww[0]] << ww[41] - dw[ww[5]]
              }

              function mw(...dw) {
                return dw[ww[2]] = ww[3], dw[ww[0]] >>> dw[ww[5]]
              }

              function Dw(...dw) {
                return dw[ww[2]] = ww[12], dw[ww[0]] & dw[ww[5]] ^ ~dw[ww[0]] & dw[ww[3]]
              }

              function Yw(...dw) {
                return dw[ww[2]] = ww[12], dw[ww[0]] & dw[ww[5]] ^ dw[ww[0]] & dw[ww[3]] ^ dw[ww[5]] & dw[ww[3]]
              }

              function tw(...dw) {
                return dw[ww[2]] = ww[5], bw(dw[ww[0]], ww[3]) ^ bw(dw[ww[0]], ww[51]) ^ bw(dw[ww[0]], 22)
              }

              function Mw(...dw) {
                return dw[ww[2]] = ww[5], bw(dw[ww[0]], ww[29]) ^ bw(dw[ww[0]], 11) ^ bw(dw[ww[0]], ww[21])
              }

              function nw(...dw) {
                return dw[ww[2]] = ww[5], bw(dw[ww[0]], ww[44]) ^ bw(dw[ww[0]], ww[45]) ^ mw(dw[ww[0]], ww[12])
              }

              function Vw(dw) {
                return bw(dw, 17) ^ bw(dw, ww[47]) ^ mw(dw, ww[46])
              }

              function Iw(...xw) {
                var sw, Kw, ow, vw, Ow, Ww, Sw, Hw, bw, mw, Iw, Pw;
                for (Cw(xw[ww[2]] = ww[3], xw[ww[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), xw[ww[17]] = new Array(ww[48])), Cw(xw[ww[0]][xw[ww[5]] >> ww[30]] |= ww[34] << ww[43] - xw[ww[5]] % ww[41], xw[ww[0]][(xw[ww[5]] + ww[48] >> 9 << ww[18]) + ww[26]] = xw[ww[5]]), bw = ww[0]; bw < xw[ww[0]].length; bw += ww[16]) {
                  for (Cw(sw = xw[ww[3]][ww[0]], Kw = xw[ww[3]][ww[5]], ow = xw[ww[3]][ww[3]], vw = xw[ww[3]][ww[12]], Ow = xw[ww[3]][ww[18]], Ww = xw[ww[3]][ww[30]], Sw = xw[ww[3]][ww[29]], Hw = xw[ww[3]][ww[44]]), mw = ww[0]; mw < ww[48]; mw++) Cw(mw < ww[16] ? xw[ww[17]][mw] = xw[ww[0]][mw + bw] : xw[ww[17]][mw] = Nw(Nw(Nw(Vw(xw[ww[17]][mw - ww[3]]), xw[ww[17]][mw - ww[44]]), nw(xw[ww[17]][mw - ww[26]])), xw[ww[17]][mw - ww[16]]), Iw = Nw(Nw(Nw(Nw(Hw, Mw(Ow)), Dw(Ow, Ww, Sw)), dw[ww[24]][mw]), xw[ww[17]][mw]), Pw = Nw(tw(sw), Yw(sw, Kw, ow)), Hw = Sw, Sw = Ww, Ww = Ow, Ow = Nw(vw, Iw), vw = ow, ow = Kw, Kw = sw, sw = Nw(Iw, Pw));
                  Cw(xw[ww[3]][ww[0]] = Nw(sw, xw[ww[3]][ww[0]]), xw[ww[3]][ww[5]] = Nw(Kw, xw[ww[3]][ww[5]]), xw[ww[3]][ww[3]] = Nw(ow, xw[ww[3]][ww[3]]), xw[ww[3]][ww[12]] = Nw(vw, xw[ww[3]][ww[12]]), xw[ww[3]][ww[18]] = Nw(Ow, xw[ww[3]][ww[18]]), xw[ww[3]][ww[30]] = Nw(Ww, xw[ww[3]][ww[30]]), xw[ww[3]][ww[29]] = Nw(Sw, xw[ww[3]][ww[29]]), xw[ww[3]][ww[44]] = Nw(Hw, xw[ww[3]][ww[44]]))
                }
                return xw[ww[3]]
              }

              function Nw(...dw) {
                return Cw(dw[ww[2]] = ww[3], dw[ww[50]] = (dw[ww[0]] & ww[49]) + (dw[ww[5]] & ww[49]), dw[ww[12]] = (dw[ww[0]] >> ww[16]) + (dw[ww[5]] >> ww[16]) + (dw[ww[50]] >> ww[16])), dw[ww[12]] << ww[16] | dw[ww[50]] & ww[49]
              }
              return Cw(dw[ww[2]] = ww[0], dw[-ww[21]] = ww[0], dw[ww[5]] = ""), dw[ww[24]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...dw) {
                  return dw[ww[2]] = ww[5], vw(function(...dw) {
                    return dw[ww[2]] = ww[5], Hw(Iw(Sw(dw[ww[0]]), dw[ww[0]].length * ww[15]))
                  }(Ww(dw[ww[0]])))
                },
                b64: xw,
                any: Kw,
                hex_hmac: function(...dw) {
                  return dw[ww[2]] = ww[3], vw(ow(Ww(dw[ww[0]]), Ww(dw[ww[5]])))
                },
                b64_hmac: xw,
                any_hmac: Kw
              }
            }();
            console.log(dw)
          }
          return "MThBiP" + ww[53] in dw && xw(), ow
        }
        return Sw(window, Kw) === ww[13] ? vw : Ow
      }, av = async sw => {
        try {
          function Kw(...dw) {
            Cw(dw[ww[2]] = ww[0], dw[ww[51]] = function(...dw) {
              for (Cw(dw[ww[2]] = ww[5], dw[ww[5]] = ww[0], dw[ww[17]] = {}, dw[-ww[52]] = ww[0], dw[ww[23]] = ww[0], dw[-ww[54]] = ww[0], dw[ww[29]] = dw[ww[0]].length), dw[ww[44]] = ww[0]; dw[ww[44]] < dw[ww[29]]; dw[ww[44]]++) {
                for (Cw(dw[ww[17]] = {}, dw[-ww[52]] = ww[0], dw[ww[23]] = ww[5]), dw[ww[53]] = dw[ww[44]] + ww[5]; dw[ww[53]] < dw[ww[29]]; dw[ww[53]]++) dw[ww[0]][dw[ww[44]]].x !== dw[ww[0]][dw[ww[53]]].x || dw[ww[0]][dw[ww[44]]].y !== dw[ww[0]][dw[ww[53]]].y ? (dw[ww[0]][dw[ww[44]]].y === dw[ww[0]][dw[ww[53]]].y ? dw[-ww[54]] = Number.MAX_SAFE_INTEGER : dw[-ww[54]] = (dw[ww[0]][dw[ww[44]]].x - dw[ww[0]][dw[ww[53]]].x) / (dw[ww[0]][dw[ww[44]]].y - dw[ww[0]][dw[ww[53]]].y), dw[ww[17]][dw[-ww[54]]] || (dw[ww[17]][dw[-ww[54]]] = ww[0]), Cw(dw[ww[17]][dw[-ww[54]]]++, dw[-ww[52]] = Math.max(dw[-ww[52]], dw[ww[17]][dw[-ww[54]]]))) : dw[ww[23]]++;
                Cw(dw[-ww[52]] += dw[ww[23]], dw[ww[5]] = Math.max(dw[ww[5]], dw[-ww[52]]))
              }
              return dw[ww[5]]
            }, console.log(dw[ww[51]]))
          }
          "JgGy4v" in dw && Kw();
          const vw = iv(),
            {
              retryTransientHttpFailures: Ow
            } = await Promise[ww[7] + ww[6]]()[ww[8]]((() => xw(2602)));
          await Ow(ww[57] + ww[58] + "post", ((...xw) => (xw[ww[2]] = ww[0], "EEq2wwA" in dw && function(...dw) {
            dw[ww[2]] = ww[0]
          }(), Ww(sw, "/images/" + vw + ".png", {
            block: vw
          }, ww[0]))), 8e3)
        } catch (ow) {
          console.error(ww[57] + ww[58] + "post failed:", ow)
        }
      }
    })();
    var Av = xw(44628);
    const jv = 1e3 * Av.c.seatReservationSeconds - 3e3;
    class hv {
      constructor(ww) {
        var dw, xw, sw, Kw;
        let ow = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (dw = ow.wallNow) && void 0 !== dw ? dw : Date.now, this.monoNow = null !== (xw = ow.monoNow) && void 0 !== xw ? xw : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (sw = ow.sleep) && void 0 !== sw ? sw : Sx.e, this.follow = new Wx.d(ow.signal);
        const vw = null !== (Kw = ow.fetch) && void 0 !== Kw ? Kw : fetch;
        this.seat = (0, WK.n)(ww.endpoint, ww.roomName, ww.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ww, dw) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), vw(ww, dw)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((ww => {
          this.follow.unfollow(), this.request = "answered", this.answer = ww, this.answeredAt = {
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
      async take(ww) {
        if ("rematched" === this.use) return;
        (0, Wx.p)(ww);
        const dw = "pending" !== this.request,
          xw = () => {
            this.abort((0, Wx.g)(ww))
          };
        let sw;
        null === ww || void 0 === ww || ww.addEventListener("abort", xw, {
          once: !0
        });
        try {
          sw = await this.seat
        } catch (Kw) {
          if ((0, Wx.p)(ww), !dw) throw Kw;
          return void(this.use = "lost")
        } finally {
          null === ww || void 0 === ww || ww.removeEventListener("abort", xw)
        }
        if ((0, Wx.p)(ww), !(this.ageMs() > jv)) return this.use = "taken", sw;
        this.use = "renewed"
      }
      async reserveInstead(ww, dw) {
        try {
          return await ww()
        } catch (xw) {
          const Kw = this.holdLeftMs();
          if (!(xw instanceof sd.n) || xw.code !== sw.b.duplicateLobbyNameError.code || 0 === Kw) throw xw;
          return await this.sleep(Kw + 500, dw), ww()
        }
      }
      release() {
        const {
          request: ww,
          use: dw
        } = this, xw = this.holdsNoSeat();
        return this.abort(), "taken" === dw || xw ? null : {
          unused: "unused" === dw ? "abandoned" : dw,
          answered: "answered" === ww,
          mI: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ww;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const dw = null !== (ww = this.answeredAt) && void 0 !== ww ? ww : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          xw = Math.max(this.wallNow() - dw.wall, this.monoNow() - dw.mono);
        return Math.max(0, 1e3 * Av.c.seatReservationSeconds - xw)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ww) {
        (0, Wx.i)(this.follow.controller, ww)
      }
    }
    var qv = xw(42097),
      uv = xw(44708);
    const rv = [0, 1e3, 4e3],
      lv = rv.length,
      kv = new Uint8Array(0);
    class Qv {
      constructor(ww) {
        if (this.options = ww, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ww.module) return this.stopped = !0, void ww.fail("no wasm module for the meshing workers");
        ww.loadWorkers().then((ww => {
          if (this.stopped) return;
          const {
            count: dw
          } = ww;
          this.workers = ww;
          for (let xw = 0; xw < dw; xw++) this.slots.push({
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
          for (let xw = 0; xw < dw; xw++) this.start(xw)
        }), (ww => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ww))
        }))
      }
      take(ww, dw, xw) {
        const sw = this.slots[dw];
        if (ww === Os.Be.Retire) return void(sw && !sw.gone && (this.endWorker(dw), sw.started = !1, this.giveUp(dw, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Kw = null === sw || void 0 === sw ? void 0 : sw.worker;
        if (!Kw || !sw.started) return;
        const ow = xw.byteLength;
        let vw = null;
        ww === Os.Be.Mesh && sw.heapRetries > 0 && (sw.heapRetries--, vw = this.pooled(ow, !0)), vw ??= this.buffer(ow), new Uint8Array(vw, 0, ow).set(xw), Kw.postMessage({
          type: "job",
          kind: ww,
          bytes: vw,
          len: ow
        }, [vw])
      }
      takeFailedMeshJobs() {
        const ww = this.failedJobs;
        return this.failedJobs = 0, ww
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ww = 0; ww < this.slots.length; ww++) {
          const dw = this.slots[ww];
          zv(dw), dw.startsWithoutResult = 0, dw.trapsWithoutResult = 0, null !== dw.worker && (this.endWorker(ww), this.tellLost(ww))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ww = 0; ww < this.slots.length; ww++) this.start(ww)
        }
      }
      stop() {
        this.stopped = !0;
        for (const dw of this.slots) {
          var ww;
          Rv(dw), zv(dw), null === (ww = dw.worker) || void 0 === ww || ww.terminate(), dw.worker = null, dw.started = !1
        }
      }
      start(ww) {
        const dw = this.slots[ww];
        zv(dw);
        const {
          module: xw
        } = this.options, {
          workers: sw
        } = this;
        if (this.stopped || this.resting || dw.gone || null === xw || null === sw) return;
        if (dw.startsWithoutResult >= lv) return void this.giveUp(ww, `failed to start ${lv} times in a row`, "no meshing worker would start");
        let Kw;
        dw.startsWithoutResult++;
        try {
          Kw = sw.create()
        } catch (ow) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ww} did not start`, ow), void this.failStart(ww, `it did not start: ${(0,qv.l)(ow)}`)
        }
        dw.worker = Kw, Kw.onmessage = xw => {
          let {
            data: sw
          } = xw;
          dw.worker === Kw && this.onReply(ww, sw)
        }, Kw.onmessageerror = () => {
          dw.worker === Kw && this.lose(ww, "a reply could not be read")
        }, Kw.onerror = xw => {
          xw.preventDefault(), dw.worker === Kw && this.lose(ww, xw.message || "its script failed")
        };
        try {
          Kw.postMessage({
            type: "start",
            module: xw,
            maxKeptLightStates: sw.maxKeptLightStates
          })
        } catch (ow) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ww} could not be sent the module`, ow), Kw.terminate(), dw.worker = null, void this.failStart(ww, `it could not be sent the module: ${(0,qv.l)(ow)}`)
        }
        dw.watch = new uv.e(uv.b, (dw => {
          this.lose(ww, (0, uv.g)(dw), (() => {
            this.options.onStartTimeout(dw)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ww, dw) {
        const xw = this.slots[ww];
        switch (dw.type) {
          case "started":
            Rv(xw), xw.started = !0, this.options.write(0, Os.Ae.WorkerStarted, 0, ww, 0, kv);
            break;
          case "lost":
            this.lose(ww, dw.reason);
            break;
          case "memory":
            var sw, Kw;
            null === (sw = (Kw = this.options).onMemoryStats) || void 0 === sw || sw.call(Kw, ww, dw.stats);
            break;
          case "result": {
            const sw = dw.status === Os.Tb.Trapped;
            if (0 !== dw.jobId) {
              if (sw) this.countFailedJob(dw.outOfMemory, "light_trap", dw.trap);
              else if (xw.startsWithoutResult = 0, xw.trapsWithoutResult = 0, dw.status === Os.Tb.Refused) {
                const xw = function(ww) {
                  if (ww.byteLength < 32) return "(no reason)";
                  const dw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength),
                    xw = Math.min(dw.getUint32(28, !0), ww.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ww.subarray(32, 32 + xw)).slice(0, 200)
                }(new Uint8Array(dw.bytes, 0, dw.len));
                this.countFailedJob(Hs.b.test(xw), "light_refused_input", xw), this.logRefusal(ww, xw)
              }
              dw.status === Os.Tb.HeapRefused && (xw.heapRetries = Math.min(xw.heapRetries + 1, 4), this.logHeapRefusal(ww))
            }
            if (this.options.write(dw.jobId, Os.Ae.JobResult, dw.status, ww, dw.workerUs, new Uint8Array(dw.bytes, 0, dw.len)), this.recycle(dw.bytes), dw.spare && this.recycle(dw.spare), !sw) break;
            if (xw.startsWithoutResult = 0, 0 === dw.jobId) {
              this.lose(ww, `the tables trapped its wasm: ${dw.trap}`);
              break
            }
            xw.trapsWithoutResult++;
            const Kw = xw.trapsWithoutResult > 6;
            xw.gone ||= Kw, this.lose(ww, `a job trapped its wasm: ${dw.trap}`), Kw && this.giveUp(ww, `trapped ${xw.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ww, dw, xw) {
        if (ww) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(dw) || (this.faultsReported.add(dw), this.options.onLightFault(dw, xw));
        this.failedJobs++
      }
      logRefusal(ww, dw) {
        var xw;
        !this.refusals.has(dw) && this.refusals.size >= 16 && (dw = "(other reasons)");
        const sw = (null !== (xw = this.refusals.get(dw)) && void 0 !== xw ? xw : 0) + 1;
        this.refusals.set(dw, sw), (0, bK.t)(sw) && console.warn(`[bloxd-wasm-client] meshing worker ${ww} refused a chunk (${sw} so far for this reason): ${dw}`)
      }
      logHeapRefusal(ww) {
        this.heapRefusals++, (0, bK.t)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ww} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ww, dw, xw) {
        const sw = this.slots[ww];
        if (zv(sw), sw.gone = !0, sw.goneFor = {
            why: dw,
            failure: xw
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ww} ${dw}: giving up on it`), this.slots.every((ww => ww.gone))) {
          this.stop();
          const ww = new Set(this.slots.map((ww => {
              var dw;
              return null === (dw = ww.goneFor) || void 0 === dw ? void 0 : dw.failure
            }))),
            dw = this.slots.map(((ww, dw) => {
              var xw, sw;
              return `worker ${dw} ${null!==(xw=null===(sw=ww.goneFor)||void 0===sw?void 0:sw.why)&&void 0!==xw?xw:"went"}`
            })),
            Kw = 1 === ww.size ? xw : `no meshing worker is left (${dw.join(", ")})`;
          this.options.fail(null === sw.lastLoss ? Kw : `${Kw} (last loss: ${sw.lastLoss})`)
        }
      }
      lose(ww, dw, xw) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ww} was lost: ${dw}`), this.endWorker(ww), this.slots[ww].lastLoss = dw, this.stopped || (xw ? xw() : this.options.onWorkerLost(dw), this.tellLost(ww), this.restart(ww))
      }
      failStart(ww, dw) {
        this.slots[ww].lastLoss = dw, this.options.onWorkerLost(dw), this.restart(ww)
      }
      restart(ww) {
        const dw = this.slots[ww],
          xw = dw.startsWithoutResult,
          sw = xw < rv.length ? rv[xw] : 0;
        0 !== sw ? dw.restartTimer = setTimeout((() => {
          dw.restartTimer = null, this.start(ww)
        }), sw) : this.start(ww)
      }
      endWorker(ww) {
        var dw, xw, sw;
        const Kw = this.slots[ww];
        Rv(Kw), null === (dw = Kw.worker) || void 0 === dw || dw.terminate(), Kw.worker = null, Kw.heapRetries = 0, null === (xw = (sw = this.options).onMemoryGone) || void 0 === xw || xw.call(sw, ww)
      }
      tellLost(ww) {
        const dw = this.slots[ww];
        dw.started && (dw.started = !1, this.options.write(0, Os.Ae.WorkerLost, 0, ww, 0, kv))
      }
      buffer(ww) {
        var dw;
        return null !== (dw = this.pooled(ww)) && void 0 !== dw ? dw : new ArrayBuffer(Math.max(16384, ww))
      }
      pooled(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = -1;
        for (let Kw = 0; Kw < this.pool.length; Kw++) {
          const sw = this.pool[Kw].byteLength;
          sw >= ww && (xw < 0 || (dw ? sw > this.pool[xw].byteLength : sw < this.pool[xw].byteLength)) && (xw = Kw)
        }
        if (xw < 0) return null;
        const sw = this.pool[xw];
        return this.pool[xw] = this.pool[this.pool.length - 1], this.pool.pop(), sw
      }
      recycle(ww) {
        this.pool.length < 4 * this.slots.length && ww.byteLength > 0 && ww.byteLength <= 1048576 && this.pool.push(ww)
      }
    }

    function Rv(ww) {
      var dw;
      null === (dw = ww.watch) || void 0 === dw || dw.cancel(), ww.watch = null
    }

    function zv(ww) {
      null !== ww.restartTimer && (clearTimeout(ww.restartTimer), ww.restartTimer = null)
    }
    var ev = xw(42365),
      Gv = xw(42389),
      Fv = xw(44711),
      Zv = xw(44715),
      Xv = (xw(42423), xw(42121)),
      Bv = xw(44721),
      Lv = xw(42541);

    function gv(ww) {
      const dw = new Uint8Array(ww.length >> 2);
      for (let xw = 0; xw < dw.length; xw++) dw[xw] = ww[4 * xw + 3];
      return dw
    }
    async function wO(ww) {
      const dw = await (0, Bv.m)(ww);
      try {
        const {
          width: ww,
          height: xw,
          pixels: sw
        } = (0, Lv.q)(dw);
        return {
          width: ww,
          height: xw,
          alpha: gv(sw)
        }
      } finally {
        dw.close()
      }
    }
    class dO {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wO;
        this.session = ww, this.sources = dw, this.warn = xw, this.load = sw, this.nextPoll = 0, this.kD = !1, this.warned = new Set
      }
      drain(ww) {
        if (ww < this.nextPoll) return;
        this.nextPoll = ww + 250;
        const dw = this.session.sunShadowWantedTextures();
        if (dw)
          for (let xw = 0; xw + 1 < dw.length; xw += 2) this.hand(dw[xw], dw[xw + 1]);
        for (const xw of this.session.takeSunShadowWarnings()) this.warn(xw)
      }
      dispose() {
        this.kD = !0
      }
      async hand(ww, dw) {
        var xw, sw, Kw, ow, vw;
        let Ow, Ww = null;
        try {
          if (Ww = await this.sources.blockImageUrl(ww), null === Ww) throw new Error(`block image ${ww} has no URL`);
          Ow = await this.load(Ww)
        } catch (Cw) {
          var Sw;
          const dw = null !== (Sw = Ww) && void 0 !== Sw ? Sw : `block image ${ww}`;
          this.warned.has(dw) || (this.warned.add(dw), this.warn(`sun shadow plane texture ${dw} didn't load: its blocks cast no shadow`, Cw))
        }
        this.kD || this.session.setSunShadowTexture(ww, dw, null !== (xw = null === (sw = Ow) || void 0 === sw ? void 0 : sw.width) && void 0 !== xw ? xw : 0, null !== (Kw = null === (ow = Ow) || void 0 === ow ? void 0 : ow.height) && void 0 !== Kw ? Kw : 0, null === (vw = Ow) || void 0 === vw ? void 0 : vw.alpha)
      }
    }
    var xO = xw(42255),
      sO = xw(42515),
      KO = xw(44794),
      oO = xw(44796),
      vO = xw(42408),
      OO = xw(42528),
      WO = xw(42522),
      SO = xw(44806),
      CO = xw(42537),
      HO = xw(39979),
      bO = xw(39716),
      mO = xw(2582);
    const DO = 33177600,
      YO = 3e4;
    let tO = !1;

    function cO(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Kw = 1,
        type: ow = "image/png",
        quality: vw
      } = sw;
      return ww.jb() ? tO ? Promise.reject(new Error("A screenshot is already being taken")) : (tO = !0, new Promise(((sw, Ow) => {
        let Ww, Sw = 2,
          Cw = null;
        const Hw = () => {
          var dw;
          tO = !1, null === (dw = Cw) || void 0 === dw || dw(), clearTimeout(Ww);
          try {
            ww.restoreSize()
          } catch (xw) {
            console.error("A screenshot couldn't size the canvas back", xw)
          }
        };
        Ww = setTimeout((() => {
          Hw(), Ow(new Error("No frame was drawn to capture"))
        }), YO);
        try {
          const sw = function(ww, dw, xw) {
            const sw = Math.max(1, ww),
              Kw = Math.max(1, dw),
              ow = Math.min(1, xw / Math.max(sw, Kw), Math.sqrt(DO / (sw * Kw)));
            return {
              width: Math.max(1, Math.floor(sw * ow)),
              height: Math.max(1, Math.floor(Kw * ow))
            }
          }(dw, xw, ww.maxTextureSize);
          ww.resize(sw.width, sw.height, Kw * sw.width / Math.max(1, dw))
        } catch (bw) {
          return Hw(), void Ow(bw)
        }
        Cw = ww.onFrameDrawn((() => {
          if (Sw--, Sw > 0) return;
          const {
            canvas: dw
          } = ww, xw = {
            width: dw.width,
            height: dw.height
          };
          try {
            "toBlob" in dw ? dw.toBlob((ww => {
              ww ? sw({
                blob: ww,
                ...xw
              }) : Ow(new Error("The canvas gave no image"))
            }), ow, vw) : dw.convertToBlob({
              type: ow,
              quality: vw
            }).then((ww => {
              sw({
                blob: ww,
                ...xw
              })
            }), Ow)
          } catch (bw) {
            Ow(bw)
          } finally {
            Hw()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const MO = 8192,
      nO = new Set;
    const VO = new Set([...bO.e, "sceneDownload"]);

    function IO(ww) {
      return {
        tools: VO,
        async downloadScene(dw, xw) {
          let {
            width: sw,
            height: Kw,
            colouring: ow
          } = xw;
          "screenshot" === dw && null === ow ? await async function(ww, dw, xw) {
            try {
              const sw = await cO(ww, dw, xw);
              (0, mO.e)(sw.blob, `bloxd-screenshot-${sw.width}x${sw.height}-${Date.now()}.png`)
            } catch (sw) {
              console.error("Error taking screenshot:", sw)
            }
          }(ww, sw, Kw): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (dw, xw, sw) => cO(ww, dw, xw, sw),
        snapshotNextFrame: () => function(ww) {
          return ww.jb() ? new Promise(((dw, xw) => {
            let sw;
            const Kw = ww.onFrameDrawn((() => {
              Kw(), clearTimeout(sw), createImageBitmap(ww.canvas).then(dw, xw)
            }));
            sw = setTimeout((() => {
              Kw(), xw(new Error("No frame was drawn to take"))
            }), YO)
          })) : Promise.reject(new Error("No game is drawing"))
        }(ww)
      }
    }
    var NO = xw(44812),
      PO = xw(42291),
      yO = xw(44581);
    const EO = [1e3, 4e3],
      fO = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    var JO = xw(42551),
      pO = xw(850),
      TO = xw(924);

    function UO() {
      const ww = (0, pO.s)();
      if (void 0 === ww) return "untried";
      const dw = (0, TO.d)(ww);
      return "no_webgl" === dw ? "none" : "none" === dw ? "gpu" : "cpu"
    }
    var iO = xw(42348),
      aO = xw(1005),
      AO = xw(7402),
      jO = xw(3322);

    function hO() {
      const ww = (0, AO.e)(Date.now()),
        dw = (0, jO.r)();
      return `${null===ww?"none":`${ww}d`}:${null===dw?"none":(0,aO.F)(dw)}`
    }
    var qO = xw(44821);
    const uO = new Uint8Array(0);
    let rO = null;

    function lO(ww) {
      return {
        aux: Os.sc.AdStart | (ww ? Os.sc.PreventMovement : 0),
        payload: uO
      }
    }
    var kO = xw(44824),
      QO = xw(1023),
      RO = xw(6838);
    class zO {
      constructor(ww, dw) {
        this.joinEndpoint = ww, this.loadJoin = dw, this.base = void 0, this.current = void 0, this.aD = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = ww, this.current = ww
      }
      get endpoint() {
        return this.current
      }
      async next(ww) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: dw,
          aliasUnanswered: xw
        } = this;
        this.aliasUnanswered = !1;
        const sw = !xw && null === this.switchedAt && null !== dw ? await this.firstToAnswer(dw, ww) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = sw.endpoint, sw
      }
      onDropped(ww) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: ww,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (ww => {
          let {
            reconnectBothWays: dw
          } = ww;
          dw.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(ww) {
        const {
          drop: dw
        } = this;
        if (null === dw) return;
        this.drop = null;
        const xw = "lost" === ww ? "drop_lost" : "left" === ww ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(dw, xw)
      }
      onSeatTaken(ww) {
        null === this.switchedAt && (this.current = ww)
      }
      onAttemptFailed(ww, dw) {
        ww !== this.base && dw instanceof WK.e && !dw.fromMatchmaker && (dw.final = !1)
      }
      onHeard(ww) {
        if (this.askAgainFor = null, !(ww <= 1e4) && (this.unproven = null, !this.aD && (this.aD = !0, null !== this.switchedAt))) {
          const ww = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (dw => {
            let {
              gameServerRoute: xw
            } = dw;
            xw.afterCarried(ww)
          }))
        }
      }
      onSilent(ww) {
        if (this.aD || !ww.sawSilence()) return;
        const {
          heardForMs: dw
        } = ww;
        this.choice = this.choose(dw).then((ww => {
          this.askAgainFor = "unanswered" === ww ? dw : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(ww, dw) {
        const xw = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: ww.asked,
          maybeSlow: ww.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", ww.aliasFailures++, xw;
        if (ww.aliasFailures >= 3) return xw;
        let sw = null;
        "own" === this.unproven ? sw = {
          way: "cf",
          by: "preference"
        } : ww.silent || 0 !== ww.attempts || (sw = {
          way: this.way,
          by: "headStart"
        }), ww.attempts++;
        const Kw = await this.withJoin("ask both ways", (ww => {
          let {
            reconnectBothWays: xw
          } = ww;
          return xw.firstToAnswer(this.joinEndpoint, sw, dw)
        }));
        return (0, Wx.p)(dw), void 0 === Kw || "off" === Kw ? xw : (ww.asked = !0, "unanswered" === Kw ? (ww.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = Kw.way, Kw.ownFailed.then((dw => {
          ww.ownUnanswered ||= dw, "cf" === Kw.way && dw && !ww.reportedCfOnly && (ww.reportedCfOnly = !0, this.reportDrop(ww, "drop_cf_only"))
        })), {
          endpoint: Kw.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === Kw.way && ww.ownUnanswered
        }))
      }
      reportDrop(ww, dw) {
        const xw = performance.now() - ww.at;
        this.withJoin("report the drop", (ww => {
          let {
            reconnectBothWays: sw
          } = ww;
          sw.report(this.joinEndpoint, dw, xw)
        }))
      }
      choose(ww) {
        return this.withJoin("check the route", (async dw => {
          let {
            gameServerRoute: xw
          } = dw;
          const sw = await xw.afterEarlySilence(this.current, ww);
          return this.aliasUnanswered = "unanswered" === sw, null !== sw && "unanswered" !== sw && (console.warn(`[bloxd-wasm-client] silent ${Math.round(ww)} ms after its first word: reconnecting through ${sw}`), this.base = sw, this.current = sw, this.switchedAt = performance.now()), sw
        }))
      }
      async withJoin(ww, dw) {
        try {
          return await dw(await this.loadJoin())
        } catch (xw) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${ww}`, xw)
        }
      }
    }
    var eO = xw(6547);
    class GO {
      constructor(ww) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ww
      }
      skips(ww, dw) {
        const xw = ww - this.lastSeenMs;
        if (this.lastSeenMs = ww, !dw) return this.dueMs = -1 / 0, !1;
        const sw = xw > 0 && xw <= 50 ? xw / 2 : 0;
        return ww < this.dueMs - sw || (this.dueMs = ww - this.dueMs > this.intervalMs ? ww + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const FO = "__bloxdSceneCapture";
    var ZO = xw(44757),
      XO = xw(6402),
      BO = xw(6421),
      LO = xw(42341),
      gO = xw(6362);
    const wW = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      dW = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var xW = xw(2081);
    const sW = 6e4;

    function KW(ww, dw) {
      return null !== (0, Cx.g)() || "android" === (0, NK.getOperatingSystem)() && "mali_bifrost" === (0, aO.y)() ? new oW(ww, dw) : null
    }
    class oW {
      constructor(ww, dw) {
        this.deps = ww, this.viewAtMs = dw, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, xW.d)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = dw, this.readDistance(), ww.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(ww) {
        if (this.over || ww - this.polledAtMs < 250) return this.over;
        ww - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = ww;
        const dw = ww - this.viewAtMs,
          xw = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(xw && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, dw)), xw && "mesh10_cut" === this.meshed && dw >= 1e4 && (this.meshed = function(ww) {
          if (ww < 50) return "mesh10_0_49";
          if (ww < 100) return "mesh10_50_99";
          if (ww < 200) return "mesh10_100_199";
          return ww < 400 ? "mesh10_200_399" : "mesh10_400_up"
        }(this.counts.jobsDone)), null !== this.filledMs && dw >= 1e4 ? this.end("fill_done", this.filledMs) : dw >= sW && this.end("fill_60s", sW), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(ww, dw) {
        ww ? (this.quietSinceMs ??= dw, dw - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var ww;
        this.distance = null !== (ww = this.deps.renderDistance()) && void 0 !== ww ? ww : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [ww, dw, xw] = this.from;
          this.moved = Math.hypot(this.at[0] - ww, this.at[1] - dw, this.at[2] - xw) >= 16
        }
      }
      cut(ww) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(ww, Math.min(performance.now() - this.viewAtMs, sW))
      }
      end(ww, dw) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, Yw.W)({
          milestone: "view_filled",
          ms: dw,
          value: `${ww}:${this.moved?"fill_moved":"fill_stayed"}:${vW(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function vW(ww) {
      return null === ww ? "dist_unknown" : ww <= 1 ? "dist_1" : ww <= 2 ? "dist_2" : ww <= 4 ? "dist_3_4" : "dist_5_up"
    }
    var OW = xw(44833);
    class WW {
      constructor(ww) {
        var dw, xw;
        this.host = ww, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ww => {
          this.landRequest = ww
        })), this.follow = ww => {
          let dw = ww;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ww = null === this.requested && null !== dw;
            var xw;
            ww && (null === (xw = dw) || void 0 === xw || xw(null));
            const sw = await this.landing;
            var Kw;
            null === sw && ww || (null === (Kw = dw) || void 0 === Kw || Kw(sw))
          })), () => {
            dw = null
          }
        }, this.startRead = (xw = ww.store, xw.keys().then((ww => ({
          own: ww.includes(MK.d),
          oneShot: ww.includes(MK.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ww => {
          let {
            own: dw,
            oneShot: xw
          } = ww;
          this.oneShotStored = xw, (dw || xw) && this.request()
        })), this.channel = (null !== (dw = ww.openChannel) && void 0 !== dw ? dw : MK.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ww;
        if (null !== this.requested) return this.requested;
        null === (ww = this.channel) || void 0 === ww || ww.close(), this.channel = null;
        const dw = this.oneShotStored;
        return this.requested = function(ww, dw, xw) {
          return new Promise((dw => {
            dw(ww())
          })).catch((ww => (null !== dw && (0, MK.n)(dw), xw(ww), null)))
        }((() => this.host.load(dw).then((ww => (ww.setGamePackConfirm(this.confirm), this.landed = ww, ww)))), dw ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ww;
          return null !== (ww = this.requested) && void 0 !== ww ? ww : null
        }))
      }
      setGamePackConfirm(ww) {
        var dw;
        this.confirm = ww, null === (dw = this.landed) || void 0 === dw || dw.setGamePackConfirm(ww)
      }
    }
    var SW = xw(42149),
      CW = xw(42362);
    var HW = xw(7595),
      bW = xw(42648),
      mW = xw(8232),
      DW = xw(13611);
    const YW = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function tW(ww) {
      return Math.round(ww / 100) / 10
    }

    function cW(ww) {
      return ww === Ws.oc.Waiting ? 3e4 : 5e3
    }
    class MW {
      constructor(ww, dw) {
        this.line = ww, this.maxLines = dw, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(ww) {
        this.lines < this.maxLines && (this.lines++, this.line(ww))
      }
      jobSent(ww, dw, xw) {
        if (this.lastJobs.delete(ww), this.lastJobs.set(ww, {
            jobId: dw,
            sentAt: xw,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const sw of this.lastJobs.keys())
            if (!this.staleChunks.has(sw)) {
              this.lastJobs.delete(sw);
              break
            }
      }
      emptied(ww, dw) {
        const xw = this.staleChunks.get(ww);
        void 0 !== xw && (xw.emptiedAt = dw)
      }
      jobBack(ww, dw, xw) {
        const sw = this.lastJobs.get(ww);
        (null === sw || void 0 === sw ? void 0 : sw.jobId) === dw && (sw.receivedAt = xw)
      }
      jobEnded(ww, dw, xw, sw) {
        const Kw = this.lastJobs.get(ww);
        (null === Kw || void 0 === Kw ? void 0 : Kw.jobId) === dw && (Kw.end = xw, Kw.endedAt = sw)
      }
      stale(ww, dw, xw, sw, Kw) {
        this.staleSeen++;
        const ow = this.staleChunks.get(ww);
        if (void 0 !== ow && ow.version === dw) return ow.shown = xw, ow.flags = sw, ow.audit = this.audits, void(ow.leftAt = 0);
        void 0 === ow && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(ww, {
          version: dw,
          shown: xw,
          flags: sw,
          since: Kw,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(ww, dw, xw, sw) {
        this.lastAudit = {
          checked: ww,
          stale: dw,
          due: xw
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Kw = this.staleSeen === dw && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let ow = 0;
        for (const [vw, Ow] of this.staleChunks) Ow.audit === this.audits ? Ow.reported || sw - Ow.since < cW(Ow.flags) || ow >= 5 || (ow++, Ow.reported = !0, this.staleLine(this.foundLine(vw, Ow, sw))) : Kw && this.left(vw, Ow, sw);
        this.audits++
      }
      left(ww, dw, xw) {
        if (!dw.reported) return void this.staleChunks.delete(ww);
        const sw = this.lastJobs.get(ww);
        return "shown" === (null === sw || void 0 === sw ? void 0 : sw.end) && sw.endedAt >= dw.since ? (this.staleChunks.delete(ww), void this.staleLine(`stale mesh (${ww}) fixed after ${tW(xw-dw.since)} s: job ${sw.jobId} shown`)) : dw.emptiedAt > 0 ? (this.staleChunks.delete(ww), void this.staleLine(`stale mesh (${ww}) fixed after ${tW(xw-dw.since)} s: its old mesh went (all air)`)) : (0 === dw.leftAt && (dw.leftAt = xw), void(xw - dw.leftAt >= 1e4 && (this.staleChunks.delete(ww), this.staleLine(`stale mesh (${ww}) no longer audited for ${tW(xw-dw.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${tW(xw-dw.since)} s ago`))))
      }
      makeRoom() {
        let ww = null,
          dw = 1 / 0;
        for (const [xw, sw] of this.staleChunks) {
          if (sw.audit === this.audits) continue;
          const Kw = sw.audit + (sw.reported ? 30 : 0);
          Kw < dw && (ww = xw, dw = Kw)
        }
        return null !== ww && (this.staleChunks.delete(ww), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(ww) {
        const dw = this.lastAudit;
        if (null === dw) return "";
        let xw = 0;
        for (const Kw of this.staleChunks.values()) !Kw.reported && ww - Kw.since >= cW(Kw.flags) && xw++;
        const sw = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${dw.stale} stale, ${dw.due} due of ${dw.checked} chunks${xw>0?`, ${xw} stale unlisted`:""}${sw}`
      }
      foundLine(ww, dw, xw) {
        const sw = Object.keys(YW).filter((ww => 0 !== (dw.flags & Ws.oc[ww]))).map((ww => `, ${YW[ww]}`)),
          Kw = dw.shown < 0 ? "no mesh on screen" : `mesh on screen v${dw.shown}`,
          ow = this.lastJobs.get(ww),
          vw = ww => `${tW(xw-ww)} s ago`,
          Ow = void 0 === ow ? "no job seen" : `last job ${ow.jobId} sent ${vw(ow.sentAt)}` + (ow.receivedAt > 0 ? `, back ${vw(ow.receivedAt)}` : ", not back") + (null !== ow.end ? `, ${ow.end} ${vw(ow.endedAt)}` : "");
        return `stale mesh (${ww}) for ${tW(xw-dw.since)} s: voxels v${dw.version}, ${Kw}${sw.join("")} | ${Ow}`
      }
    }
    const nW = 20,
      VW = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let IW = 0;

    function NW(ww) {
      return [...ww].sort(((ww, dw) => ww - dw))
    }
    const PW = [];
    class yW {
      constructor() {
        this.remote = (0, co.p)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new MW((ww => {
          this.line(ww)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ww, dw) {
        var xw;
        const sw = null !== (xw = this.pending.get(ww)) && void 0 !== xw ? xw : [];
        sw.push({
          editAt: dw,
          meshJobId: 0
        }), this.pending.set(ww, sw)
      }
      frame(ww) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ww - this.lastFrameAt)), this.lastFrameAt = ww, this.frames++, ww - this.windowStart >= this.summaryMs && this.summarise(ww)
      }
      sent(ww, dw, xw, sw, Kw, ow, vw) {
        this.jobs.set(dw, {
          key: ww,
          sentAt: vw,
          receivedAt: 0,
          ahead: xw,
          inFlight: sw,
          capacity: Kw,
          jobMs: 0
        }), this.staleMeshes.jobSent(ww, dw, vw), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, xw), this.maxCapacity = Math.max(this.maxCapacity, Kw);
        for (const Ww of null !== (Ow = this.pending.get(ww)) && void 0 !== Ow ? Ow : []) {
          var Ow;
          ow.includes(Ww.meshJobId) || (Ww.meshJobId = dw)
        }
      }
      received(ww, dw, xw) {
        const sw = this.jobs.get(ww);
        void 0 !== sw && (this.roundTrips.push(xw - sw.sentAt), sw.receivedAt = xw, sw.jobMs = dw, this.staleMeshes.jobBack(sw.key, ww, xw))
      }
      failed(ww, dw) {
        const xw = this.jobs.get(ww);
        void 0 !== xw && this.staleMeshes.jobEnded(xw.key, ww, "failed", dw), this.jobs.delete(ww)
      }
      reassign(ww, dw, xw, sw) {
        this.staleMeshes.jobEnded(ww, dw, "replaced", sw), this.jobs.delete(dw);
        for (const ow of null !== (Kw = this.pending.get(ww)) && void 0 !== Kw ? Kw : []) {
          var Kw;
          ow.meshJobId === dw && (ow.meshJobId = xw)
        }
      }
      applied(ww, dw, xw) {
        this.staleMeshes.jobEnded(ww, dw, "shown", xw);
        const sw = this.jobs.get(dw);
        this.jobs.delete(dw), void 0 !== sw && this.show(ww, sw, xw, (ww => ww.meshJobId === dw))
      }
      emptied(ww, dw, xw) {
        if (this.staleMeshes.emptied(ww, xw), !dw) return;
        const sw = {
          key: ww,
          sentAt: xw,
          receivedAt: xw,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ww, sw, xw, (() => !0))
      }
      stale(ww, dw, xw, sw, Kw) {
        this.staleMeshes.stale(ww, dw, xw, sw, Kw)
      }
      audited(ww, dw, xw, sw) {
        this.staleMeshes.audited(ww, dw, xw, sw)
      }
      recordsLost(ww) {
        this.staleMeshes.recordsLost(), this.line(`${ww} core records lost to a full log`)
      }
      line(ww) {
        if (this.remote) {
          if (200 === IW && (IW++, (0, co.h)("remesh", "line cap (200) reached: no more remesh lines this page")), IW > 200) return;
          IW++
        }(0, co.h)("remesh", ww)
      }
      show(ww, dw, xw, sw) {
        const Kw = this.pending.get(ww);
        if (!Kw) return;
        const ow = Kw.filter((Kw => !sw(Kw) || (this.record(ww, Kw.editAt, dw, xw), !1)));
        ow.length > 0 ? this.pending.set(ww, ow) : this.pending.delete(ww)
      }
      report(ww) {
        this.reported += ww, this === EW && this.reported >= nW && null !== fW && (fW(), fW = null)
      }
      record(ww, dw, xw, sw) {
        const Kw = {
          totalMs: sw - dw,
          slotMs: xw.sentAt - dw,
          workerMs: xw.receivedAt - xw.sentAt,
          applyMs: sw - xw.receivedAt,
          ahead: xw.ahead,
          inFlight: xw.inFlight,
          capacity: xw.capacity,
          jobMs: xw.jobMs
        };
        if (this.edits[this.nextEdit] = Kw, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Kw.totalMs), this.report(1), Kw.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const ow = ww => Math.round(ww);
        this.line(`slow edit (${ww}) shown in ${ow(Kw.totalMs)} ms: slot ${ow(Kw.slotMs)}, worker ${ow(Kw.workerMs)} (${Kw.ahead} ahead, ${Kw.inFlight}/${Kw.capacity} in flight; job ${ow(Kw.jobMs)}), apply ${ow(Kw.applyMs)}`)
      }
      summarise(ww) {
        const dw = (ww - this.windowStart) / 1e3;
        for (const [xw, sw] of this.pending) {
          const dw = sw.filter((dw => ww - dw.editAt <= 1e4));
          this.gaveUp += sw.length - dw.length, this.report(sw.length - dw.length), dw.length > 0 ? this.pending.set(xw, dw) : this.pending.delete(xw)
        }
        for (const [xw, sw] of this.jobs) ww - sw.sentAt > (sw.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(xw);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const xw = NW(this.roundTrips),
            sw = NW(this.windowEdits),
            Kw = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/dw)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,DW.g)(xw,.5))} max ${Math.round((0,DW.g)(xw,1))} ms | ${sw.length} edits shown, p50 ${Math.round((0,DW.g)(sw,.5))} max ${Math.round((0,DW.g)(sw,1))} ms${Kw>0?`, ${Kw} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(ww)}`)
        }
        this.windowStart = ww, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ww = VW.map((ww => {
          const dw = NW(this.edits.map((dw => dw[ww])));
          return `${ww}: p50 ${Math.round((0,DW.g)(dw,.5))} p90 ${Math.round((0,DW.g)(dw,.9))} max ${Math.round((0,DW.g)(dw,1))}`
        }));
        return [`${this.edits.length} edits`, ...ww].join("\n")
      }
      dump() {
        const ww = this.edits.map((ww => VW.map((dw => Math.round(10 * ww[dw]) / 10)).join(",")));
        return [this.stats(), VW.join(","), ...ww].join("\n")
      }
    }
    let EW = null,
      fW = null,
      JW = !1;

    function pW() {
      return new Promise((ww => {
        null !== EW && EW.reported >= nW ? ww() : fW = ww
      }))
    }
    const TW = Ws.Jb + 1,
      UW = 4096 * TW;
    class iW {
      constructor(ww, dw) {
        this.log = ww, this.take = dw, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ww, dw) {
        const xw = this.take();
        for (let Kw = Ws.Ib; Kw + Ws.Jb <= xw.length; Kw += Ws.Jb) this.hold(xw, Kw, ww);
        if (xw.length >= Ws.Ib && xw[0] > 0) {
          const dw = new Array(Ws.Jb).fill(0);
          dw[0] = -1, dw[4] = xw[0], this.hold(dw, 0, ww)
        }
        const sw = this.held;
        if (dw || !(sw.length < UW)) {
          for (let dw = 0; dw < sw.length; dw += TW) this.feed(dw, ww);
          sw.length = 0, dw && this.log.frame(ww)
        }
      }
      hold(ww, dw, xw) {
        for (let sw = dw; sw < dw + Ws.Jb; sw++) this.held.push(ww[sw]);
        this.held.push(xw)
      }
      feed(ww, dw) {
        var xw;
        const sw = this.held,
          Kw = (ow = sw[ww + 1], vw = sw[ww + 2], Ow = sw[ww + 3], `${ow},${vw},${Ow}`);
        var ow, vw, Ow;
        const Ww = sw[ww + 4],
          Sw = sw[ww + Ws.Jb],
          [Cw, Hw, bw] = [sw[ww + 5], sw[ww + 5 + 1], sw[ww + 5 + 2]];
        switch (sw[ww]) {
          case Ws.lc.Edit:
            this.log.edit(Kw, Sw);
            break;
          case Ws.lc.Sent:
            this.latest.set(Kw, Ww), this.log.sent(Kw, Ww, Cw, Hw, bw, null !== (xw = this.unshown.get(Kw)) && void 0 !== xw ? xw : PW, Sw);
            break;
          case Ws.lc.Done: {
            this.log.received(Ww, Cw / 1e3, Sw);
            const ww = this.unshown.get(Kw);
            void 0 === ww ? this.unshown.set(Kw, [Ww]) : ww.push(Ww);
            break
          }
          case Ws.lc.Failed: {
            const ww = this.latest.get(Kw);
            void 0 !== ww && ww !== Ww ? this.log.reassign(Kw, Ww, ww, Sw) : this.log.failed(Ww, Sw), this.ended(Kw, Ww);
            break
          }
          case Ws.lc.Shown:
            this.log.applied(Kw, Ww, dw), this.ended(Kw, Ww);
            break;
          case Ws.lc.Replaced:
            this.log.reassign(Kw, Ww, Cw, Sw), this.ended(Kw, Ww);
            break;
          case Ws.lc.Emptied: {
            const ww = 1 === Cw;
            this.log.emptied(Kw, ww, dw);
            break
          }
          case -1:
            this.log.recordsLost(Ww);
            break;
          case Ws.lc.Stale:
            this.log.stale(Kw, Cw, Hw, bw, Sw);
            break;
          case Ws.lc.Audit:
            this.log.audited(Cw, Hw, bw, Sw);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${sw[ww]}`)
        }
      }
      ended(ww, dw) {
        this.latest.get(ww) === dw && this.latest.delete(ww);
        const xw = this.unshown.get(ww);
        if (void 0 === xw) return;
        const sw = xw.indexOf(dw);
        sw >= 0 && xw.splice(sw, 1), 0 === xw.length && this.unshown.delete(ww)
      }
    }
    let aW = null;

    function AW(ww) {
      aW = new iW(function() {
        const ww = new yW;
        return EW = ww, (0, co.p)() || ((0, co.g)("remesh", (() => ww.dump())), (0, co.c)("remeshStats", (() => {
          console.log(ww.stats())
        })), JW || (JW = !0, (0, mW.e)((dw => {
          ww.line(dw)
        }), pW))), ww
      }(), ww)
    }
    var jW = xw(6447);
    class hW {
      constructor(ww, dw) {
        this.takeRows = ww, this.askedAtMs = dw, this.asks = 0
      }
      frame(ww) {
        if (ww - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = ww, this.asks++;
        const dw = qW(this.takeRows);
        return dw.length > 0 && (0, Yw._)({
          rows: dw,
          atView: !1
        }), dw.length > 0 || 15 === this.asks
      }
    }

    function qW(ww) {
      return ww().map((ww => {
        const [dw, xw] = ww.split(" ");
        return {
          value: "held_n" === dw || "held_none" === dw ? `${dw}:${(0,jW.i)()}` : dw,
          amount: Number(xw)
        }
      }))
    }
    var uW = xw(6811);
    const rW = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      lW = new Set(["creativeFlat", "skyGrid"]);
    var kW = xw(6456);
    const QW = "its script failed",
      RW = "the block and item tables did not load",
      zW = new Uint8Array(0);
    class eW {
      constructor(ww) {
        this.options = ww, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === ww.module || ww.traps.count > 3 ? this.giveUp() : ww.write(0, Os.Ae.WorldgenStarted, 0, 0, zW)
      }
      take(ww, dw) {
        if (!this.gone && !this.coreWaits)
          if (ww === Os.Be.WorldgenSeed) {
            const ww = 0 === dw.byteLength ? null : this.options.decodeSettings(dw);
            null === ww ? this.release() : function(ww, dw) {
              if ((null === ww || void 0 === ww ? void 0 : ww.byteLength) !== dw.byteLength) return !1;
              for (let xw = 0; xw < ww.byteLength; xw++)
                if (ww[xw] !== dw[xw]) return !1;
              return !0
            }(this.seed, dw) || (this.seed = dw.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ww
            }, []), null !== ww ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ww === Os.Be.Generate) {
          var xw;
          const ww = new DataView(dw.buffer, dw.byteOffset, Os.ue),
            sw = null !== (xw = this.pool.pop()) && void 0 !== xw ? xw : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ww.getUint32(0, !0),
            x: ww.getInt32(4, !0),
            y: ww.getInt32(8, !0),
            z: ww.getInt32(12, !0),
            bytes: sw
          }, [sw])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Os.Ae.WorldgenStarted, 0, 0, zW)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var ww;
        if (this.coreWaits) return null;
        return (null !== (ww = this.held) && void 0 !== ww ? ww : []).filter((ww => {
          let {
            message: dw
          } = ww;
          return "generate" === dw.type
        })).length + this.unanswered
      }
      stop() {
        var ww;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ww = this.worker) || void 0 === ww || ww.terminate(), this.worker = null, this.unanswered = 0
      }
      post(ww, dw) {
        null !== this.held ? this.held.push({
          message: ww,
          transfer: dw
        }) : null !== this.worker && this.postTo(this.worker, ww, dw)
      }
      postTo(ww, dw, xw) {
        ww.postMessage(dw, xw), "generate" === dw.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ww, dw, xw;
        this.endWatch(), null === (ww = this.worker) || void 0 === ww || ww.terminate(), this.worker = null, this.unanswered = 0, null === (dw = (xw = this.options).onMemoryGone) || void 0 === dw || dw.call(xw)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ww => {
          this.createWorker = ww, this.wanted && this.start()
        }), (ww => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ww))
        })))
      }
      start() {
        const {
          module: ww
        } = this.options, dw = this.createWorker;
        if (this.gone || null === ww || null === dw) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let xw;
        this.startsWithoutResult++;
        try {
          xw = dw()
        } catch (Kw) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Kw), this.lastLoss = `it did not start (${String(Kw)})`, void this.start()
        }
        this.worker = xw, xw.onmessage = ww => {
          let {
            data: dw
          } = ww;
          this.worker === xw && this.onReply(xw, dw)
        }, xw.onerror = ww => {
          ww.preventDefault(), this.worker === xw && this.lose(ww.message || QW)
        };
        try {
          xw.postMessage({
            type: "start",
            module: ww,
            Ub: sw.f.Ub
          })
        } catch (Kw) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Kw), this.lastLoss = `it could not be sent the module (${String(Kw)})`, xw.terminate(), this.worker = null, void this.start()
        }
        this.watch = new uv.e(uv.d, (ww => {
          this.lose((0, uv.g)(ww), (() => {
            this.options.onStartTimeout(ww)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ww, dw) {
        switch (dw.type) {
          case "started": {
            this.endWatch();
            const dw = this.held;
            if (null === dw) {
              this.coreWaits = !1, this.options.write(0, Os.Ae.WorldgenStarted, 0, 0, zW);
              break
            }
            this.held = null;
            for (const {
                message: xw,
                transfer: sw
              }
              of dw) this.postTo(ww, xw, sw);
            break
          }
          case "lost":
            dw.trap ? this.trapped(dw.trap) : this.lose(dw.reason);
            break;
          case "memory":
            var xw, sw;
            null === (xw = (sw = this.options).onMemoryStats) || void 0 === xw || xw.call(sw, dw.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, dw.status === Os.Tb.Trapped) {
              this.recycle(dw.bytes), this.trapped(dw.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(dw.ticket, Os.Ae.WorldgenResult, dw.status, dw.workerUs, new Uint8Array(dw.bytes, 0, dw.len)), this.recycle(dw.bytes), dw.spare && this.recycle(dw.spare)
        }
      }
      trapped(ww) {
        const dw = ++this.options.traps.count;
        this.startsWithoutResult = 0, dw <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(ww, dw, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${dw} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(ww, dw, !1))
      }
      lose(ww, dw) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ww}`), this.lastLoss = ww, this.endWorker(), this.gone || (dw ? dw() : this.options.onWorkerLost(ww, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Os.Ae.WorldgenLost, Os.De.Lost, 0, zW), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Os.Ae.WorldgenLost, Os.De.Gone, 0, zW)
      }
      endWatch() {
        var ww;
        null === (ww = this.watch) || void 0 === ww || ww.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ww
            }
            of this.held) "generate" === ww.type && this.recycle(ww.bytes);
          this.held.length = 0
        }
      }
      recycle(ww) {
        this.pool.length < 16 && ww.byteLength > 0 && ww.byteLength <= 16384 && this.pool.push(ww)
      }
    }

    function GW(ww) {
      return "string" !== typeof ww || 2 !== ww.length && ":" !== ww[2] ? null : ww[0] + ww[1]
    }
    const FW = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function ZW(ww) {
      if (function(ww) {
          for (let dw = 0; dw < FW.length; dw++)
            if (ww === FW[dw]) return !0;
          return !1
        }(ww)) return !1;
      const dw = GW(ww);
      return "op" === dw || "ep" === dw || "wi" === dw || "pp" === dw || "fp:call" === ww || "fp:t" === ww
    }

    function XW(ww) {
      if ("string" !== typeof ww) return !1;
      return "o" === ww[0] && "p" === ww[1] && (2 === ww.length || ":" === ww[2]) || "fp:call" === ww || "2" === ww || "t" === ww || "a" === ww
    }

    function BW(ww) {
      let dw = ww.length - 1;
      for (let xw = 0; xw < 2; xw++) {
        const xw = dw;
        for (; dw >= 0 && ww[dw] >= "0" && ww[dw] <= "9";) dw--;
        if (dw < 0 || dw === xw || ":" !== ww[dw]) return -1;
        dw--
      }
      return dw + 1
    }

    function LW(ww) {
      return "unknown" === ww || BW(ww) >= 0
    }

    function gW(ww, dw) {
      return ww[dw] >= "\ud800" && ww[dw] <= "\udbff" && dw + 1 < ww.length && ww[dw + 1] >= "\udc00" && ww[dw + 1] <= "\udfff" ? 2 : 1
    }

    function wS(ww, dw, xw) {
      return 2 === xw ? 4 : ww[dw] <= "\x7f" ? 1 : ww[dw] <= "\u07ff" ? 2 : 3
    }

    function dS(ww, dw, xw) {
      let sw = 0;
      for (; sw < dw;) {
        const dw = gW(ww, sw),
          Kw = wS(ww, sw, dw);
        if (Kw > xw) break;
        xw -= Kw, sw += dw
      }
      return sw
    }

    function xS(ww, dw) {
      let xw = dw + 8;
      if (dw < ww.length && "-" === ww[dw]) xw = dw + 1;
      else
        for (let sw = dw; sw < xw; sw++)
          if (sw >= ww.length || !(ww[sw] >= "0" && ww[sw] <= "9" || ww[sw] >= "a" && ww[sw] <= "f")) return -1;
      return xw < ww.length && " " === ww[xw] ? xw + 1 : -1
    }

    function sS(ww, dw) {
      const xw = xS(ww, dw),
        sw = xw < 0 ? -1 : xS(ww, xw);
      return sw < 0 ? null : {
        script: xw,
        where: sw
      }
    }

    function KS(ww) {
      let dw = "so:";
      const xw = dS(ww, ww.length, 62 - dw.length);
      for (let sw = 0; sw < xw; sw++) dw += ww[sw];
      return dw
    }
    const oS = "BABYLON ",
      vS = "DECODE ",
      OS = "BABYLON@ ",
      WS = "BABYLON~ ",
      SS = "BABYLON~@ ",
      CS = "BABYLON+ ";
    const HS = ["1", "2+", "10+", "100+", "1000+"];

    function bS(ww, dw) {
      return KS(CS + ww + " " + function(ww) {
        return HS[ww >= 1e3 ? 4 : ww >= 100 ? 3 : ww >= 10 ? 2 : ww >= 2 ? 1 : 0]
      }(dw))
    }
    var mS = xw(50),
      DS = xw(4201),
      YS = xw(44528),
      tS = xw(44838),
      cS = xw(42451);

    function MS(ww, dw) {
      for (let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; xw + dw.length <= ww.length; xw++) {
        let sw = 0;
        for (; sw < dw.length && ww[xw + sw] === dw[sw];) sw++;
        if (sw === dw.length) return xw
      }
      return -1
    }
    const nS = ["chrome-extension", "extension"],
      VS = ["http", "https", "ws", "wss", "ftp"],
      IS = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      NS = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function PS(ww) {
      const dw = MS("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ww);
      return -1 === dw ? ww : "abcdefghijklmnopqrstuvwxyz" [dw]
    }

    function yS(ww, dw, xw, sw) {
      for (let Kw = 0; Kw < sw.length; Kw++)
        if (xw - dw === sw[Kw].length && MS(ww, sw[Kw], dw) === dw) return !0;
      return !1
    }

    function ES(ww, dw) {
      const xw = MS(ww, "://");
      if (-1 === xw) return ww;
      let sw = "";
      for (let Ww = 0; Ww < xw; Ww++) sw += PS(ww[Ww]);
      const Kw = sw + "://";
      let ow = "";
      for (let Ww = xw + 3; Ww < ww.length && (":" !== ww[Ww] || "[" === ow[0]); Ww++) ow += PS(ww[Ww]);
      if ("" === ow) return Kw;
      if (function(ww, dw) {
          for (let xw = MS(ww, dw); - 1 !== xw; xw = MS(ww, dw, xw + 1))
            for (let sw = xw + dw.length; sw < ww.length; sw++) {
              const dw = ww[sw];
              if ("@" === dw) return !0;
              if ("/" === dw || "\n" === dw || " " === dw || "?" === dw || "#" === dw) break
            }
          return !1
        }(dw, ww)) return Kw + "-";
      const vw = yS(sw, 0, sw.length, VS);
      if (vw && "[" === ow[0]) return Kw + "ip";
      for (let Ww = 0; Ww < ow.length; Ww++)
        if (!((Ow = ow[Ww]) >= "a" && Ow <= "z" || Ow >= "0" && Ow <= "9" || "." === Ow || "-" === Ow || "_" === Ow)) return Kw + "-";
      var Ow;
      return yS(sw, 0, sw.length, nS) ? Kw + ow : Kw + (vw ? function(ww) {
        let dw = ww.length;
        dw > 0 && "." === ww[dw - 1] && dw--;
        let xw = 0,
          sw = -1,
          Kw = -1;
        for (let Ow = 0; Ow < dw; Ow++) "." === ww[Ow] && (Kw = sw, sw = xw, xw = Ow + 1);
        let ow = xw < dw;
        for (let Ow = xw; Ow < dw; Ow++) ow = ow && ww[Ow] >= "0" && ww[Ow] <= "9";
        if (ow || dw - xw > 2 && "0" === ww[xw] && "x" === ww[xw + 1]) return "ip";
        if (-1 === sw || yS(ww, xw, dw, IS)) return "local";
        let vw = "";
        for (let Ow = dw - xw === 2 && yS(ww, sw, xw - 1, NS) && -1 !== Kw ? Kw : sw; Ow < dw; Ow++) vw += ww[Ow];
        return vw
      }(ow) : "-")
    }
    const fS = /[(@\s]([^\s(@]+)$/,
      JS = /:\d/;

    function pS(ww) {
      return "(" === ww || ")" === ww || "@" === ww || "," === ww || " " === ww || "\t" === ww
    }

    function TS(ww, dw) {
      let xw = dw;
      for (; xw > 0 && !pS(ww[xw - 1]);) xw--;
      let sw = dw;
      for (; sw < ww.length && !pS(ww[sw]);) sw++;
      let Kw = "";
      for (let ow = xw; ow < sw; ow++) Kw += ww[ow];
      return Kw
    }
    const US = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      iS = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      aS = ".user.js";
    const AS = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function jS(ww, dw) {
      let xw = "";
      for (let sw = dw.index + dw[0].length; sw < ww.length; sw++) xw += ww[sw];
      return xw
    }

    function hS(ww, dw) {
      return 0 === MS(dw[0], mS.b) ? function(ww, dw) {
        if (function(ww, dw) {
            const xw = "blob:",
              sw = dw.index - 5;
            let Kw = 0;
            for (; sw >= 0 && Kw < 5 && ww[sw + Kw] === xw[Kw];) Kw++;
            return 5 === Kw
          }(ww, dw)) return "blob:" + mS.b;
        const xw = (0, pv.n)(pv.S, AS, [jS(ww, dw)]);
        return mS.b + (null === xw ? "" : xw[1])
      }(ww, dw) : ES(dw[0], ww)
    }

    function qS(ww, dw) {
      let xw = 0;
      for (; xw < US.length && US[xw].origin !== dw[0];) xw++;
      if (xw === US.length) return hS(ww, dw);
      const sw = (0, pv.n)(pv.S, iS, [jS(ww, dw)]),
        Kw = null === sw ? "" : function(ww) {
          let dw = ww.length,
            xw = 0;
          for (; xw < 8 && dw > 8 && ww[dw - 8 + xw] === aS[xw];) xw++;
          8 === xw && (dw -= 8);
          let sw = "",
            Kw = !1;
          for (let ow = 0; ow < dw; ow++) {
            let dw = ww[ow];
            "+" === dw ? dw = " " : "%" === dw && (dw = "2" === ww[ow + 1] && "0" === ww[ow + 2] ? " " : "_", ow += 2), -1 !== MS("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", dw) ? (sw += dw, Kw = !1) : Kw || (sw += "_", Kw = !0)
          }
          return sw
        }(sw[1]);
      return "" === Kw ? dw[0] : US[xw].tag + " " + Kw
    }

    function uS(ww, dw, xw) {
      const sw = (0, mS.e)(ww);
      let Kw = 0;
      for (; Kw < xw && -1 === MS(sw, dw[Kw]);) Kw++;
      return ow = rS(sw, Kw < xw ? dw[Kw] : null), KS(vS + ow);
      var ow
    }

    function rS(ww, dw) {
      var xw;
      const sw = /[^\n]+/g,
        Kw = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        ow = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let vw = null,
        Ow = null,
        Ww = (0, pv.n)(pv.S, sw, [ww]);
      for (; null !== Ww;) {
        const xw = (0, pv.n)(pv.S, Kw, [Ww[0]]),
          Sw = null === dw ? -1 : MS(Ww[0], dw);
        if (-1 !== Sw) {
          if (null !== xw) return qS(Ww[0], xw);
          const ww = TS(Ww[0], Sw),
            dw = (0, pv.n)(pv.S, fS, [Ww[0]]),
            sw = null !== (0, pv.n)(pv.S, JS, [ww]) ? ww : null === dw ? null : dw[1],
            Kw = null === sw ? null : (0, pv.n)(pv.S, ow, [sw]);
          if (null !== Kw && "" !== Kw[1]) return Kw[1]
        }
        null !== xw && (null === vw ? vw = xw[0] : null === Ow && xw[0] !== vw && (Ow = hS(Ww[0], xw))), Ww = (0, pv.n)(pv.S, sw, [ww])
      }
      return null !== (xw = Ow) && void 0 !== xw ? xw : null === vw ? "none" : "own"
    }
    const lS = /:(\d+):(\d+)\)?$/;

    function kS(ww, dw) {
      const xw = (0, pv.n)(pv.S, lS, [dw]);
      return null === xw ? ww : ww + ":" + xw[1] + ":" + xw[2]
    }

    function QS(ww) {
      const dw = /[^\n]+/g,
        xw = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let sw = null,
        Kw = "",
        ow = !1,
        vw = (0, pv.n)(pv.S, dw, [ww]);
      for (; null !== vw;) {
        const Ow = (0, pv.n)(pv.S, xw, [vw[0]]),
          Ww = null === Ow ? (0, pv.n)(pv.S, fS, [vw[0]]) : null,
          Sw = null !== Ww && null !== (0, pv.n)(pv.S, JS, [Ww[1]]) && 0 !== MS(Ww[1], "wasm:") ? Ww[1] : null;
        if (null === sw) null !== Ow ? (sw = Ow[2], Kw = Ow[4]) : null !== Sw && (sw = "");
        else if (null !== Ow) {
          if (ow = !0, "" !== Ow[1]) return {
            reader: "inline",
            frame: kS("blob", vw[0])
          };
          if (Ow[2] !== sw) {
            const ww = "moz-extension" === Ow[3] || "safari-web-extension" === Ow[3];
            let dw = "";
            for (let xw = 0; xw < Ow[5].length && xw < 20; xw++) dw += Ow[5][xw];
            return {
              reader: ww ? Ow[3] : Ow[2],
              frame: kS("" === dw ? "-" : dw, vw[0])
            }
          }
          if (Ow[4] !== Kw) return {
            reader: "inline",
            frame: kS("inline", vw[0])
          }
        } else if (null !== Sw) {
          const ww = -1 !== MS(vw[0], "userscript") || -1 !== MS(vw[0], ".user.js");
          return {
            reader: ww ? "userscript" : "inline",
            frame: kS(ww ? "userscript" : "eval", vw[0])
          }
        }
        vw = (0, pv.n)(pv.S, dw, [ww])
      }
      const Ow = ow ? "own" : "unknown";
      return {
        reader: Ow,
        frame: Ow
      }
    }

    function RS(ww) {
      return dw = ES(QS(ww).reader, ww), KS(oS + dw);
      var dw
    }

    function zS(ww, dw) {
      return xw = XS(dw), sw = QS(ww).frame, KS(OS + xw + " " + sw);
      var xw, sw
    }
    const eS = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function GS(ww) {
      let dw = "",
        xw = 0,
        sw = 0;
      for (let Kw = 0; Kw <= ww.length; Kw++)
        if (Kw === ww.length || "\n" === ww[Kw]) {
          let ow = "";
          for (let dw = sw; dw < Kw; dw++) ow += ww[dw];
          if (1 === xw && null !== (0, pv.n)(pv.S, eS, [ow])) {
            sw = Kw + 1;
            continue
          }
          1 === xw ? xw = 2 : 0 === xw && -1 !== MS(ow, "://") && (xw = 1), dw += ow + "\n", sw = Kw + 1
        } return dw
    }

    function FS(ww) {
      const dw = GS(ww);
      return xw = ES(QS(dw).reader, dw), KS(WS + xw);
      var xw
    }

    function ZS(ww, dw) {
      return xw = XS(dw), sw = QS(GS(ww)).frame, KS(SS + xw + " " + sw);
      var xw, sw
    }

    function XS(ww) {
      if ("string" !== typeof ww || 0 === ww.length) return "-";
      let dw = 2166136261;
      const xw = ww.length < 4096 ? ww.length : 4096;
      for (let Kw = 0; Kw <= xw; Kw++) dw ^= Kw === xw ? ww.length : (0, pv.n)(pv.db, ww, [Kw]), dw = dw + (dw << 1) + (dw << 4) + (dw << 7) + (dw << 8) + (dw << 24) >>> 0;
      let sw = "";
      for (let Kw = 28; Kw >= 0; Kw -= 4) sw += "0123456789abcdef" [dw >>> Kw & 15];
      return sw
    }
    const BS = (ww, dw) => ww.includes(dw),
      LS = ww => {
        try {
          return ww()
        } catch {
          return !1
        }
      },
      gS = -1,
      wC = ww => {
        try {
          return ww()
        } catch {
          return gS
        }
      };

    function dC(ww, dw) {
      return {
        probe: (xw, sw, Kw) => {
          try {
            return ((xw, sw, Kw) => {
              switch (xw) {
                case Os.Ic.StackCheck:
                  return dw.stackCheck() ? 1 : 0;
                case Os.Ic.ConfirmMesh:
                  return dw.confirmMesh();
                case Os.Ic.IndexPassReplaced:
                  return dw.indexPassReplaced() ? 1 : 0;
                case Os.Ic.ProductSubChanged:
                  return dw.productSubChanged() ? 1 : 0;
                case Os.Ic.RenderStatus:
                  return dw.kO();
                case Os.Ic.Held:
                  return dw.held();
                case Os.Ic.PlayerKilledSubs:
                  return dw.playerKilledSubs();
                case Os.yb: {
                  const xw = dw.getComplete();
                  return null === xw ? 0 : (0, pv.n)(pv.z, pv.gb, [xw, new pv.e((0, pv.F)(ww()), sw, Kw)]).written
                }
                default:
                  return 0
              }
            })(xw, sw, Kw)
          } catch {
            return Os.zc
          }
        }
      }
    }
    class xC {
      constructor(ww) {
        this.write = ww, this.flagsWritten = 0, this.written = (0, pv.u)(null)
      }
      rb(ww) {
        let {
          flags: dw,
          values: xw
        } = ww;
        for (let sw = 0; sw < xw.length; sw++) this.value(xw[sw][0], xw[sw][1]);
        this.setFlags(dw | Os.s.Ready)
      }
      value(ww, dw) {
        this.written[ww] !== dw && this.write(ww, dw, 0) && (this.written[ww] = dw)
      }
      setFlags(ww) {
        const dw = ww & ~this.flagsWritten;
        0 !== dw && this.write(Os.B.Flags, dw, dw) && (this.flagsWritten |= dw)
      }
      originStackHit() {
        return this.write(Os.B.Flags, Os.s.OriginStackHit, Os.s.OriginStackHit)
      }
    }
    const sC = {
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
      KC = 1e3;
    let oC;
    const vC = ["length", 0, "a", 235, 6, 5, 1, 2, 7, 4, 3, null, void 0, "w", "c3RhY2", "cw==", 1e5, !1, !0, "b", 116, 137, "d", 15, 1023, 12, "c", 65536, 10, 55296, 56320, 63, 128, 192, "Invalid byte index", 60, 255, 224, 98, 31, "Invalid continuation byte", 240, "f", 18, 248, "e", "string", 56319, 64512, 117, 177, 186, 65535, 184, 191, 57343, "Lone s", "urroga", "te U+", 16, 4294967168, 4294965248, 4294901760, 4292870144, 99, 2048, 1114111, "Invalid UTF-8 detected", "3.0.0", "undefi", "ned", "stack", "name", 33554432, 67108864, 185, 120, 229, 256, 65537, 100, 30, 28, 151, 68, "s=", "u", "g", 51, 8, "h", 237, 188, 61, 182, 45, 209, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 176, 11, 25, 153, "functi", "on", "n", "protot", "ype", "decode", "replac", "ed", "code", "I=", "eTR5bm", "3m", "r", "s", "t", "C", "ce", "chEven", "dispat", "now", 146, 181, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "q", "p", "fb", 183, 56, "None", 206, 119, "En", "B", "tOverw", "ritten", "plete"];

    function OC() {}

    function WC() {
      WC = function() {}
    }
    oC = function(ww) {
      let dw = arguments[vC[0]] > vC[6] && arguments[vC[6]] !== vC[12] ? arguments[vC[6]] : (...ww) => (ww[vC[0]] = vC[1], "nGw9Mp" in OC && function(...ww) {
          WC(ww[vC[0]] = vC[1], ww[vC[2]] = function(ww) {
            var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw = ww.length;
            if (Hw < vC[7]) return vC[1];
            if (WC(dw = Math.max(...ww), xw = Math.min(...ww)), dw === xw) return vC[1];
            for (WC(sw = Array(Hw - vC[6]).fill(Number.MAX_SAFE_INTEGER), Kw = Array(Hw - vC[6]).fill(Number.MIN_SAFE_INTEGER), ow = Math.ceil((dw - xw) / (Hw - vC[6])), vw = vC[1]), Ow = vC[1]; Ow < Hw; Ow++) ww[Ow] !== xw && ww[Ow] !== dw && WC(vw = Math.floor((ww[Ow] - xw) / ow), sw[vw] = Math.min(sw[vw], ww[Ow]), Kw[vw] = Math.max(Kw[vw], ww[Ow]));
            for (WC(Ww = Number.MIN_SAFE_INTEGER, Sw = xw), Cw = vC[1]; Cw < Hw - vC[6]; Cw++) sw[Cw] === Number.MAX_SAFE_INTEGER && Kw[Cw] === Number.MIN_SAFE_INTEGER || WC(Ww = Math.max(Ww, sw[Cw] - Sw), Sw = Kw[Cw]);
            return Ww = Math.max(Ww, dw - Sw)
          }, console.log(ww[vC[2]]))
        }(), vC[11]),
        xw = arguments[vC[0]] > vC[7] && arguments[vC[7]] !== vC[12] ? arguments[vC[7]] : vC[11],
        sw = arguments[vC[0]] > vC[10] && arguments[vC[10]] !== vC[12] ? arguments[vC[10]] : "";
      const Kw = window,
        ow = (0, pv[vC[13]])("RXJyb3" + vC[118]),
        vw = (0, pv[vC[13]])(vC[14] + vC[85]),
        Ow = pv[vC[121]],
        Sw = (0, pv[vC[13]])(vC[14] + "tUcmFjZUxpbWl0"),
        Cw = (0, pv[vC[13]])("bmF0aXZl"),
        Hw = [(0, pv[vC[13]])("bWFpbi5qcw=="), (0, pv[vC[13]])("aW5kZXguanM="), (0, pv[vC[13]])("dXNlcnNjcmlwdA=="), (0, pv[vC[13]])("Y29udGVudC5q" + vC[15]), (0, pv[vC[13]])("b3B0aW9ucy5q" + vC[15]), (0, pv[vC[13]])("cG9wdXAuanM="), (0, pv[vC[13]])("LnVzZXIuanM="), (0, pv[vC[13]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        bw = function(ww) {
          let dw = arguments[vC[0]] > vC[6] && arguments[vC[6]] !== vC[12] ? arguments[vC[6]] : vC[17];
          const xw = Kw[ow],
            sw = xw;
          try {
            if (sw[Sw] < vC[16]) {
              function Yw(...ww) {
                ww[vC[0]] = vC[1];
                const dw = require("big-integer");
                WC(ww[-vC[6]] = class {
                  static randomPrime(...ww) {
                    ww[vC[0]] = vC[6];
                    const xw = dw.one.shiftLeft(ww[vC[1]] - vC[6]),
                      sw = dw.one.shiftLeft(ww[vC[1]]).prev();
                    for (; vC[18];) {
                      let ww = dw.randBetween(xw, sw);
                      if (ww.isProbablePrime(vC[78])) return ww
                    }
                  }
                  static generate(...ww) {
                    ww[vC[0]] = vC[6];
                    const xw = dw(vC[79]);
                    let sw, Kw;
                    ww[vC[6]] = vC[12];
                    do {
                      WC(sw = this.randomPrime(ww[vC[1]] / vC[7]), Kw = this.randomPrime(ww[vC[1]] / vC[7]), ww[vC[6]] = dw.lcm(sw.prev(), Kw.prev()))
                    } while (dw.gcd(xw, ww[vC[6]]).notEquals(vC[6]) || sw.minus(Kw).abs().shiftRight(ww[vC[1]] / vC[7] - vC[80]).isZero());
                    return {
                      e: xw,
                      n: sw.multiply(Kw),
                      d: xw.modInv(ww[vC[6]])
                    }
                  }
                  static encrypt(...ww) {
                    return ww[vC[0]] = vC[10], dw(ww[vC[1]]).modPow(ww[vC[7]], ww[vC[6]])
                  }
                  static decrypt(...ww) {
                    return ww[vC[0]] = vC[10], dw(ww[vC[1]]).modPow(ww[vC[6]], ww[vC[7]])
                  }
                  static encode(...ww) {
                    ww[vC[0]] = vC[6];
                    const xw = ww[vC[1]].split("").map((ww => ww.charCodeAt())).join("");
                    return dw(xw)
                  }
                  static decode(...ww) {
                    ww[vC[0]] = vC[6];
                    const dw = ww[vC[1]].toString();
                    ww[vC[6]] = "";
                    for (let xw = vC[1]; xw < dw.length; xw += vC[7]) {
                      let sw = Number(dw.substr(xw, vC[7]));
                      sw <= vC[81] ? (ww[vC[6]] += String.fromCharCode(Number(dw.substr(xw, vC[10]))), xw++) : ww[vC[6]] += String.fromCharCode(sw)
                    }
                    return ww[vC[6]]
                  }
                }, module.exports = ww[-vC[6]])
              }
              "D1SzZkZ" in OC && Yw(), sw[Sw] = vC[16]
            }
          } catch {
            return "x64ef4" in OC && (module.exports = async (ww = () => {
              throw new Error(vC[97])
            }) => {
              const dw = new Set(process.argv.slice(vC[7]));
              if (!dw.has(vC[98])) {
                if (dw.size !== vC[6]) return vC[17];
                if (!dw.has(vC[99])) return vC[17]
              }
              return await (async () => void 0 === await ww() ? vC[103] + vC[104] : "")(), vC[18]
            }), vC[11]
          }
          const Ww = !dw && (0, pv.I)(xw);
          let Cw, bw = "string" === typeof(mw = (new xw)[vw]) ? mw : `${mw}`;
          var mw;
          if (!Ww) {
            function tw(...ww) {
              var dw;
              WC(ww[vC[0]] = vC[1], dw = function(...ww) {
                WC(ww[vC[0]] = vC[6], this.capacity = ww[vC[1]], this.length = vC[1], this.map = {}, this.head = vC[11], this.tail = vC[11])
              }, dw.prototype.get = function(ww) {
                var dw = this.map[ww];
                return dw ? (this.remove(dw), this.insert(dw.key, dw.val), dw.val) : -vC[6]
              }, dw.prototype.put = function(...ww) {
                WC(ww[vC[0]] = vC[7], this.map[ww[vC[1]]] ? (this.remove(this.map[ww[vC[1]]]), this.insert(ww[vC[1]], ww[vC[6]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ww[vC[1]], ww[vC[6]])) : (this.insert(ww[vC[1]], ww[vC[6]]), this.length++))
              }, dw.prototype.remove = function(...ww) {
                WC(ww[vC[0]] = vC[6], ww[vC[6]] = ww[vC[1]].prev, ww[vC[19]] = ww[vC[1]].next), ww[vC[19]] && (ww[vC[19]].prev = ww[vC[6]]), ww[vC[6]] && (ww[vC[6]].next = ww[vC[19]]), this.head === ww[vC[1]] && (this.head = ww[vC[19]]), this.tail === ww[vC[1]] && (this.tail = ww[vC[6]]), delete this.map[ww[vC[1]].key]
              }, dw.prototype.insert = function(...ww) {
                WC(ww[vC[0]] = vC[7], ww[-vC[20]] = new List(ww[vC[1]], ww[vC[6]]), this.tail ? (this.tail.next = ww[-vC[20]], ww[-vC[20]].prev = this.tail, this.tail = ww[-vC[20]]) : (this.tail = ww[-vC[20]], this.head = ww[-vC[20]]), this.map[ww[vC[1]]] = ww[-vC[20]])
              }, console.log(dw))
            }
            "F9LbkDF" in OC && tw();
            const Mw = {},
              nw = sw[Ow];
            if (typeof nw === vC[109] + vC[110]) {
              function Vw(...ww) {
                ww[vC[0]] = vC[1]
              }
              "ebUFYx" + vC[123] in OC && Vw(), (0, pv[vC[111]])(nw, xw, [Mw])
            }
            Cw = Mw[vw]
          }
          if (dw && (bw = (0, mS[vC[45]])(bw), typeof Cw === vC[46])) {
            function Iw() {
              ! function(...ww) {
                function dw(...ww) {
                  for (WC(ww[vC[0]] = vC[6], ww[vC[23]] = [], ww[vC[7]] = vC[1], ww[-vC[21]] = ww[vC[1]].length, ww[vC[22]] = vC[12], ww[vC[5]] = vC[12]); ww[vC[7]] < ww[-vC[21]];) WC(ww[vC[22]] = ww[vC[1]].charCodeAt(ww[vC[7]]++), ww[vC[22]] >= vC[29] && ww[vC[22]] <= vC[47] && ww[vC[7]] < ww[-vC[21]] ? (ww[vC[5]] = ww[vC[1]].charCodeAt(ww[vC[7]]++), (ww[vC[5]] & vC[48]) == vC[30] ? ww[vC[23]].push(((ww[vC[22]] & vC[24]) << vC[28]) + (ww[vC[5]] & vC[24]) + vC[27]) : (ww[vC[23]].push(ww[vC[22]]), ww[vC[7]]--)) : ww[vC[23]].push(ww[vC[22]]));
                  return ww[vC[23]]
                }

                function xw(...ww) {
                  if (ww[vC[0]] = vC[6], ww[vC[1]] >= vC[29] && ww[vC[1]] <= vC[55]) throw Error(vC[56] + vC[57] + vC[58] + ww[vC[1]].toString(vC[59]).toUpperCase() + " is not a scalar value")
                }

                function sw(...dw) {
                  return dw[vC[0]] = vC[7], ww[vC[2]](dw[vC[1]] >> dw[vC[6]] & vC[31] | vC[32])
                }

                function Kw(...dw) {
                  return dw[vC[0]] = vC[6], (dw[vC[1]] & vC[60]) == vC[1] ? ww[vC[2]](dw[vC[1]]) : (dw[vC[2]] = "", (dw[vC[1]] & vC[61]) == vC[1] ? dw[vC[2]] = ww[vC[2]](dw[vC[1]] >> vC[4] & vC[39] | vC[33]) : (dw[vC[1]] & vC[62]) == vC[1] ? WC(xw(dw[vC[1]]), dw[vC[2]] = ww[vC[2]](dw[vC[1]] >> vC[25] & vC[23] | vC[37]), dw[vC[2]] += sw(dw[vC[1]], vC[4])) : (dw[vC[1]] & vC[63]) == vC[1] && WC(dw[vC[2]] = ww[vC[2]](dw[vC[1]] >> vC[43] & vC[8] | vC[41]), dw[vC[2]] += sw(dw[vC[1]], vC[25]), dw[vC[2]] += sw(dw[vC[1]], vC[4])), dw[vC[2]] += ww[vC[2]](dw[vC[1]] & vC[31] | vC[32]), dw[vC[2]])
                }

                function ow(...dw) {
                  if (dw[vC[0]] = vC[1], ww[vC[7]] >= ww[vC[26]]) throw Error(vC[34]);
                  if (WC(dw[vC[2]] = ww[vC[22]][ww[vC[7]]] & vC[36], ww[vC[7]]++), (dw[vC[2]] & vC[33]) == vC[32]) return dw[vC[2]] & vC[31];
                  throw Error(vC[40])
                }

                function vw(...dw) {
                  if (WC(dw[vC[0]] = vC[1], dw[-vC[35]] = vC[12], dw[vC[38]] = vC[12], dw[vC[42]] = vC[12], dw[vC[10]] = vC[12], dw[vC[9]] = vC[12]), ww[vC[7]] > ww[vC[26]]) throw Error(vC[34]);
                  if (ww[vC[7]] == ww[vC[26]]) return vC[17];
                  if (WC(dw[-vC[35]] = ww[vC[22]][ww[vC[7]]] & vC[36], ww[vC[7]]++), (dw[-vC[35]] & vC[32]) == vC[1]) return dw[-vC[35]];
                  if ((dw[-vC[35]] & vC[37]) == vC[33]) {
                    if (WC(dw[vC[38]] = ow(), dw[vC[9]] = (dw[-vC[35]] & vC[39]) << vC[4] | dw[vC[38]]), dw[vC[9]] >= vC[32]) return dw[vC[9]];
                    throw Error(vC[40])
                  }
                  if ((dw[-vC[35]] & vC[41]) == vC[37]) {
                    if (WC(dw[vC[38]] = ow(), dw[vC[42]] = ow(), dw[vC[9]] = (dw[-vC[35]] & vC[23]) << vC[25] | dw[vC[38]] << vC[4] | dw[vC[42]]), dw[vC[9]] >= vC[65]) return xw(dw[vC[9]]), dw[vC[9]];
                    throw Error(vC[40])
                  }
                  if ((dw[-vC[35]] & vC[44]) == vC[41] && (WC(dw[vC[38]] = ow(), dw[vC[42]] = ow(), dw[vC[10]] = ow(), dw[vC[9]] = (dw[-vC[35]] & vC[8]) << vC[43] | dw[vC[38]] << vC[25] | dw[vC[42]] << vC[4] | dw[vC[10]]), dw[vC[9]] >= vC[27] && dw[vC[9]] <= vC[66])) return dw[vC[9]];
                  throw Error(vC[67])
                }
                WC(ww[vC[0]] = vC[6], ww[vC[2]] = String.fromCharCode), WC(ww[vC[22]] = vC[12], ww[vC[26]] = vC[12], ww[vC[7]] = vC[12]), WC(ww[vC[1]].version = vC[68], ww[vC[1]].encode = function(ww) {
                  var xw, sw, ow, vw, Ow = dw(ww);
                  for (WC(xw = Ow.length, sw = -vC[6], ow = void 0, vw = ""); ++sw < xw;) WC(ow = Ow[sw], vw += Kw(ow));
                  return vw
                }, ww[vC[1]].decode = function(...xw) {
                  for (WC(xw[vC[0]] = vC[6], ww[vC[22]] = dw(xw[vC[1]]), ww[vC[26]] = ww[vC[22]].length, ww[vC[7]] = vC[1], xw[vC[6]] = [], xw[-vC[44]] = vC[12]);
                    (xw[-vC[44]] = vw()) !== vC[17];) xw[vC[6]].push(xw[-vC[44]]);
                  return function(...dw) {
                    for (WC(dw[vC[0]] = vC[6], dw[-vC[25]] = dw[vC[1]].length, dw[vC[7]] = -vC[6], dw[vC[26]] = vC[12], dw[vC[9]] = ""); ++dw[vC[7]] < dw[-vC[25]];) dw[vC[26]] = dw[vC[1]][dw[vC[7]]], dw[vC[26]] > vC[52] && WC(dw[vC[26]] -= vC[27], dw[vC[9]] += ww[vC[2]](dw[vC[26]] >>> vC[28] & vC[24] | vC[29]), dw[vC[26]] = vC[30] | dw[vC[26]] & vC[24]), dw[vC[9]] += ww[vC[2]](dw[vC[26]]);
                    return dw[vC[9]]
                  }(xw[vC[6]])
                })
              }(typeof exports === vC[69] + vC[70] ? this.utf8 = {} : exports)
            }
            "CCvKzzL" in OC && Iw(), Cw = (0, mS[vC[45]])(Cw)
          }
          const Dw = ww ? Hw[vC[0]] : Hw[vC[0]] - vC[6];
          for (let Nw = vC[1]; Nw < Dw; Nw++) {
            if (BS(bw, Hw[Nw])) return {
              [vC[71]]: bw,
              [vC[72]]: Hw[Nw]
            };
            if (typeof Cw === vC[46] && BS(Cw, Hw[Nw])) {
              function Pw() {
                ! function(...ww) {
                  function dw(...ww) {
                    for (WC(ww[vC[0]] = vC[6], ww[-vC[49]] = [], ww[vC[7]] = vC[1], ww[vC[10]] = ww[vC[1]].length, ww[vC[9]] = vC[12], ww[vC[5]] = vC[12]); ww[vC[7]] < ww[vC[10]];) WC(ww[vC[9]] = ww[vC[1]].charCodeAt(ww[vC[7]]++), ww[vC[9]] >= vC[29] && ww[vC[9]] <= vC[47] && ww[vC[7]] < ww[vC[10]] ? (ww[vC[5]] = ww[vC[1]].charCodeAt(ww[vC[7]]++), (ww[vC[5]] & vC[48]) == vC[30] ? ww[-vC[49]].push(((ww[vC[9]] & vC[24]) << vC[28]) + (ww[vC[5]] & vC[24]) + vC[27]) : (ww[-vC[49]].push(ww[vC[9]]), ww[vC[7]]--)) : ww[-vC[49]].push(ww[vC[9]]));
                    return ww[-vC[49]]
                  }

                  function xw(...ww) {
                    if (ww[vC[0]] = vC[6], ww[vC[1]] >= vC[29] && ww[vC[1]] <= vC[55]) throw Error(vC[56] + vC[57] + vC[58] + ww[vC[1]].toString(vC[59]).toUpperCase() + " is not a scalar valu" + vC[45])
                  }

                  function sw(...dw) {
                    return dw[vC[0]] = vC[7], ww[vC[54]](dw[vC[1]] >> dw[vC[6]] & vC[31] | vC[32])
                  }

                  function Kw(...dw) {
                    return dw[vC[0]] = vC[6], (dw[vC[1]] & vC[60]) == vC[1] ? ww[vC[54]](dw[vC[1]]) : (dw[vC[2]] = "", (dw[vC[1]] & vC[61]) == vC[1] ? dw[vC[2]] = ww[vC[54]](dw[vC[1]] >> vC[4] & vC[39] | vC[33]) : (dw[vC[1]] & vC[62]) == vC[1] ? WC(xw(dw[vC[1]]), dw[vC[2]] = ww[vC[54]](dw[vC[1]] >> vC[25] & vC[23] | vC[37]), dw[vC[2]] += sw(dw[vC[1]], vC[4])) : (dw[vC[1]] & vC[63]) == vC[1] && WC(dw[vC[2]] = ww[vC[54]](dw[vC[1]] >> vC[43] & vC[8] | vC[41]), dw[vC[2]] += sw(dw[vC[1]], vC[25]), dw[vC[2]] += sw(dw[vC[1]], vC[4])), dw[vC[2]] += ww[vC[54]](dw[vC[1]] & vC[31] | vC[32]), dw[vC[2]])
                  }

                  function ow(...dw) {
                    if (dw[vC[0]] = vC[1], ww[vC[19]] >= ww[vC[26]]) throw Error(vC[34]);
                    if (WC(dw[vC[19]] = ww[vC[9]][ww[vC[19]]] & vC[36], ww[vC[19]]++), (dw[vC[19]] & vC[33]) == vC[32]) return dw[vC[19]] & vC[31];
                    throw Error(vC[40])
                  }

                  function vw() {
                    var dw, sw, Kw, vw, Ow;
                    if (WC(sw = void 0, Kw = void 0, vw = void 0, Ow = void 0), ww[vC[19]] > ww[vC[26]]) throw Error(vC[34]);
                    if (ww[vC[19]] == ww[vC[26]]) return vC[17];
                    if (WC(dw = ww[vC[9]][ww[vC[19]]] & vC[36], ww[vC[19]]++), (dw & vC[32]) == vC[1]) return dw;
                    if ((dw & vC[37]) == vC[33]) {
                      if (WC(sw = ow(), Ow = (dw & vC[39]) << vC[4] | sw), Ow >= vC[32]) return Ow;
                      throw Error(vC[40])
                    }
                    if ((dw & vC[41]) == vC[37]) {
                      if (WC(sw = ow(), Kw = ow(), Ow = (dw & vC[23]) << vC[25] | sw << vC[4] | Kw), Ow >= vC[65]) return xw(Ow), Ow;
                      throw Error(vC[40])
                    }
                    if ((dw & vC[44]) == vC[41] && (WC(sw = ow(), Kw = ow(), vw = ow(), Ow = (dw & vC[8]) << vC[43] | sw << vC[25] | Kw << vC[4] | vw), Ow >= vC[27] && Ow <= vC[66])) return Ow;
                    throw Error(vC[67])
                  }
                  WC(ww[vC[0]] = vC[6], ww[vC[54]] = String.fromCharCode), WC(ww[vC[9]] = vC[12], ww[vC[26]] = vC[12], ww[vC[19]] = vC[12]), WC(ww[vC[1]].version = vC[68], ww[vC[1]].encode = function(...ww) {
                    for (WC(ww[vC[0]] = vC[6], ww[vC[2]] = dw(ww[vC[1]]), ww[vC[19]] = ww[vC[2]].length, ww[vC[64]] = -vC[6], ww[vC[22]] = vC[12], ww[vC[5]] = ""); ++ww[vC[64]] < ww[vC[19]];) WC(ww[vC[22]] = ww[vC[2]][ww[vC[64]]], ww[vC[5]] += Kw(ww[vC[22]]));
                    return ww[vC[5]]
                  }, ww[vC[1]].decode = function(...xw) {
                    for (WC(xw[vC[0]] = vC[6], ww[vC[9]] = dw(xw[vC[1]]), ww[vC[26]] = ww[vC[9]].length, ww[vC[19]] = vC[1], xw[vC[2]] = [], xw[vC[19]] = vC[12]);
                      (xw[vC[19]] = vw()) !== vC[17];) xw[vC[2]].push(xw[vC[19]]);
                    return function(...dw) {
                      for (WC(dw[vC[0]] = vC[6], dw[vC[6]] = dw[vC[1]].length, dw[-vC[50]] = -vC[6], dw[vC[51]] = vC[12], dw[-vC[53]] = ""); ++dw[-vC[50]] < dw[vC[6]];) dw[vC[51]] = dw[vC[1]][dw[-vC[50]]], dw[vC[51]] > vC[52] && WC(dw[vC[51]] -= vC[27], dw[-vC[53]] += ww[vC[54]](dw[vC[51]] >>> vC[28] & vC[24] | vC[29]), dw[vC[51]] = vC[30] | dw[vC[51]] & vC[24]), dw[-vC[53]] += ww[vC[54]](dw[vC[51]]);
                      return dw[-vC[53]]
                    }(xw[vC[2]])
                  })
                }(typeof exports === vC[69] + vC[70] ? this.utf8 = {} : exports)
              }
              return "uFB86f" in OC && Pw(), {
                [vC[71]]: Cw,
                [vC[72]]: Hw[Nw]
              }
            }
          }
          return vC[11]
        },
        mw = function(ww) {
          return bw(ww, arguments[vC[0]] > vC[6] && arguments[vC[6]] !== vC[12] ? arguments[vC[6]] : vC[17]) !== vC[11]
        };
      let Dw = vC[11],
        Yw = vC[11],
        tw = vC[11],
        Mw = vC[11],
        nw = vC[11],
        Vw = vC[11];
      const Iw = (...ww) => {
        ww[vC[0]] = vC[6], "Vc3m0H" in OC && function(...ww) {
          ww[vC[0]] = vC[1]
        }();
        try {
          return ww[vC[1]]()
        } catch {
          function dw(...ww) {
            function dw(...ww) {
              return ww[vC[0]] = vC[6], ww[vC[1]][vC[6]] * vC[74] + (ww[vC[1]][vC[1]] < vC[1] ? vC[73] | ww[vC[1]][vC[1]] : ww[vC[1]][vC[1]])
            }

            function xw(...ww) {
              switch (ww[vC[0]] = vC[6], ((ww[vC[1]] & vC[73]) !== vC[1]) * vC[6] + (ww[vC[1]] < vC[1]) * vC[7]) {
                case vC[1]:
                  return [ww[vC[1]] % vC[73], Math.trunc(ww[vC[1]] / vC[74])];
                case vC[6]:
                  return [ww[vC[1]] % vC[73] - vC[73], Math.trunc(ww[vC[1]] / vC[74]) + vC[6]];
                case vC[7]:
                  return [((ww[vC[1]] + vC[73]) % vC[73] + vC[73]) % vC[73], Math.round(ww[vC[1]] / vC[74])];
                case vC[10]:
                  return [ww[vC[1]] % vC[73], Math.trunc(ww[vC[1]] / vC[74])]
              }
            }
            ww[vC[0]] = vC[1], WC(ww[-vC[75]] = dw([vC[7], vC[9]]), ww[vC[6]] = dw([vC[6], vC[7]]), ww[vC[7]] = ww[-vC[75]] + ww[vC[6]], ww[-vC[76]] = ww[vC[7]] - ww[vC[6]], ww[vC[45]] = ww[-vC[76]] * vC[7], ww[vC[77]] = ww[vC[45]] / vC[7], console.log(xw(ww[vC[7]])), console.log(xw(ww[-vC[76]])), console.log(xw(ww[vC[45]])), console.log(xw(ww[vC[77]])))
          }
          return "kfdZ9u" in OC && dw(), vC[18]
        }
      };
      let Nw = vC[17];
      const Pw = (...ww) => {
          ww[vC[0]] = vC[1], "JwWwRg0" in OC && function() {
            const ww = require("big-integer");
            class dw {
              static randomPrime(...dw) {
                dw[vC[0]] = vC[6];
                const xw = ww.one.shiftLeft(dw[vC[1]] - vC[6]),
                  sw = ww.one.shiftLeft(dw[vC[1]]).prev();
                for (; vC[18];) {
                  let dw = ww.randBetween(xw, sw);
                  if (dw.isProbablePrime(vC[78])) return dw
                }
              }
              static generate(...dw) {
                dw[vC[0]] = vC[6];
                const xw = ww(vC[79]);
                let sw, Kw;
                dw[vC[6]] = vC[12];
                do {
                  WC(sw = this.randomPrime(dw[vC[1]] / vC[7]), Kw = this.randomPrime(dw[vC[1]] / vC[7]), dw[vC[6]] = ww.lcm(sw.prev(), Kw.prev()))
                } while (ww.gcd(xw, dw[vC[6]]).notEquals(vC[6]) || sw.minus(Kw).abs().shiftRight(dw[vC[1]] / vC[7] - vC[80]).isZero());
                return {
                  e: xw,
                  n: sw.multiply(Kw),
                  d: xw.modInv(dw[vC[6]])
                }
              }
              static encrypt(...dw) {
                return dw[vC[0]] = vC[10], ww(dw[vC[1]]).modPow(dw[vC[7]], dw[vC[6]])
              }
              static decrypt(...dw) {
                return dw[vC[0]] = vC[10], ww(dw[vC[1]]).modPow(dw[vC[6]], dw[vC[7]])
              }
              static encode(...dw) {
                dw[vC[0]] = vC[6];
                const xw = dw[vC[1]].split("").map((ww => ww.charCodeAt())).join("");
                return ww(xw)
              }
              static decode(...ww) {
                ww[vC[0]] = vC[6];
                const dw = ww[vC[1]].toString();
                ww[vC[82]] = "";
                for (let xw = vC[1]; xw < dw.length; xw += vC[7]) {
                  let sw = Number(dw.substr(xw, vC[7]));
                  sw <= vC[81] ? (ww[vC[82]] += String.fromCharCode(Number(dw.substr(xw, vC[10]))), xw++) : ww[vC[82]] += String.fromCharCode(sw)
                }
                return ww[vC[82]]
              }
            }
            module.exports = dw
          }(), !Nw && (0, pv.x)() && (Nw = vC[18])
        },
        yw = (...ww) => {
          ww[vC[0]] = vC[6], "QgjYOX" in OC && function(...ww) {
            WC(ww[vC[0]] = vC[1], ww[-vC[83]] = function(...dw) {
              return dw[vC[0]] = vC[7], ww[vC[6]]({}, dw[vC[1]], dw[vC[6]])
            }, ww[vC[6]] = function(dw, xw, sw) {
              var Kw, ow, vw, Ow = {};
              if (dw[xw + sw] !== vC[12]) return dw[xw + sw];
              if (xw === sw) return vC[18];
              for (Kw = vC[1]; Kw < xw.length; Kw++) Ow[xw[Kw]] === vC[12] && (Ow[xw[Kw]] = vC[1]), Ow[sw[Kw]] === vC[12] && (Ow[sw[Kw]] = vC[1]), WC(Ow[xw[Kw]]++, Ow[sw[Kw]]--);
              for (ow in Ow)
                if (Ow[ow] !== vC[1]) return dw[xw + sw] = vC[17], vC[17];
              for (vw = vC[6]; vw < xw.length; vw++)
                if (ww[vC[6]](dw, xw.substr(vC[1], vw), sw.substr(vC[1], vw)) && ww[vC[6]](dw, xw.substr(vw), sw.substr(vw)) || ww[vC[6]](dw, xw.substr(vC[1], vw), sw.substr(sw.length - vw)) && ww[vC[6]](dw, xw.substr(vw), sw.substr(vC[1], sw.length - vw))) return dw[xw + sw] = vC[18], vC[18];
              return dw[xw + sw] = vC[17], vC[17]
            }, console.log(ww[-vC[83]]))
          }();
          try {
            return ww[vC[1]]()
          } catch {
            function dw(...ww) {
              ww[vC[0]] = vC[1]
            }
            return "dotvwV" in OC && dw(), vC[12]
          }
        },
        Ew = ww => {
          try {
            return ww(), vC[18]
          } catch {
            return vC[17]
          }
        },
        fw = (0, pv[vC[13]])("a29qbzYzb25i"),
        Jw = (0, pv[vC[86]])(vC[11]);
      let pw = vC[11],
        Tw = vC[17],
        Uw = vC[17];
      const iw = (0, pv[vC[86]])(vC[11]);
      let aw = vC[1];
      const Aw = (0, pv[vC[86]])(vC[11]);
      let jw = vC[1];
      const hw = (0, pv[vC[86]])(vC[11]);
      let qw = vC[17],
        uw = vC[17];
      const rw = (...dw) => {
          if (dw[vC[0]] = vC[7], dw[vC[1]] === ww) {
            if (pw === vC[11]) {
              function ow(...ww) {
                WC(ww[vC[0]] = vC[1], ww[vC[2]] = function(...ww) {
                  for (WC(ww[vC[0]] = vC[6], ww[vC[2]] = vC[1], ww[vC[7]] = {}, ww[vC[10]] = vC[1], ww[vC[9]] = vC[1], ww[vC[45]] = vC[1], ww[vC[88]] = ww[vC[1]].length), ww[vC[87]] = vC[1]; ww[vC[87]] < ww[vC[88]]; ww[vC[87]]++) {
                    for (WC(ww[vC[7]] = {}, ww[vC[10]] = vC[1], ww[vC[9]] = vC[6]), ww[vC[89]] = ww[vC[87]] + vC[6]; ww[vC[89]] < ww[vC[88]]; ww[vC[89]]++) ww[vC[1]][ww[vC[87]]].x !== ww[vC[1]][ww[vC[89]]].x || ww[vC[1]][ww[vC[87]]].y !== ww[vC[1]][ww[vC[89]]].y ? (ww[vC[1]][ww[vC[87]]].y === ww[vC[1]][ww[vC[89]]].y ? ww[vC[45]] = Number.MAX_SAFE_INTEGER : ww[vC[45]] = (ww[vC[1]][ww[vC[87]]].x - ww[vC[1]][ww[vC[89]]].x) / (ww[vC[1]][ww[vC[87]]].y - ww[vC[1]][ww[vC[89]]].y), ww[vC[7]][ww[vC[45]]] || (ww[vC[7]][ww[vC[45]]] = vC[1]), WC(ww[vC[7]][ww[vC[45]]]++, ww[vC[10]] = Math.max(ww[vC[10]], ww[vC[7]][ww[vC[45]]]))) : ww[vC[9]]++;
                    WC(ww[vC[10]] += ww[vC[9]], ww[vC[2]] = Math.max(ww[vC[2]], ww[vC[10]]))
                  }
                  return ww[vC[2]]
                }, console.log(ww[vC[2]]))
              }
              "UzDlaB" in OC && ow(), pw = typeof dw[vC[6]] === vC[136] ? dw[vC[6]] : -vC[6]
            } else {
              function vw(...ww) {
                WC(ww[vC[0]] = vC[1], ww[vC[2]] = function(...ww) {
                  for (WC(ww[vC[0]] = vC[6], ww[vC[6]] = vC[1], ww[-vC[37]] = {}, ww[vC[26]] = vC[1], ww[vC[22]] = vC[1], ww[-vC[91]] = vC[1], ww[vC[42]] = ww[vC[1]].length), ww[vC[87]] = vC[1]; ww[vC[87]] < ww[vC[42]]; ww[vC[87]]++) {
                    for (WC(ww[-vC[37]] = {}, ww[vC[26]] = vC[1], ww[vC[22]] = vC[6]), ww[vC[90]] = ww[vC[87]] + vC[6]; ww[vC[90]] < ww[vC[42]]; ww[vC[90]]++) ww[vC[1]][ww[vC[87]]].x !== ww[vC[1]][ww[vC[90]]].x || ww[vC[1]][ww[vC[87]]].y !== ww[vC[1]][ww[vC[90]]].y ? (ww[vC[1]][ww[vC[87]]].y === ww[vC[1]][ww[vC[90]]].y ? ww[-vC[91]] = Number.MAX_SAFE_INTEGER : ww[-vC[91]] = (ww[vC[1]][ww[vC[87]]].x - ww[vC[1]][ww[vC[90]]].x) / (ww[vC[1]][ww[vC[87]]].y - ww[vC[1]][ww[vC[90]]].y), ww[-vC[37]][ww[-vC[91]]] || (ww[-vC[37]][ww[-vC[91]]] = vC[1]), WC(ww[-vC[37]][ww[-vC[91]]]++, ww[vC[26]] = Math.max(ww[vC[26]], ww[-vC[37]][ww[-vC[91]]]))) : ww[vC[22]]++;
                    WC(ww[vC[26]] += ww[vC[22]], ww[vC[6]] = Math.max(ww[vC[6]], ww[vC[26]]))
                  }
                  return ww[vC[6]]
                }, console.log(ww[vC[2]]))
              }
              "sD7_lUU" in OC && vw(), Tw = vC[18]
            }
            return
          }
          const xw = Jw[dw[vC[1]]];
          if (!dw[vC[6]]) {
            function Ow(...ww) {
              function dw() {}
              ww[vC[0]] = vC[1], WC(ww[vC[96]] = function(...ww) {
                for (WC(ww[vC[0]] = vC[7], ww[vC[7]] = vC[1], ww[vC[94]] = vC[1], ww[vC[92]] = new dw(vC[1]), ww[-vC[95]] = ww[vC[92]], ww[-vC[93]] = ww[vC[1]], ww[vC[4]] = ww[vC[6]]); ww[-vC[93]] !== vC[11] || ww[vC[4]] !== vC[11];) WC(ww[vC[94]] = (ww[-vC[93]] ? ww[-vC[93]].val : vC[1]) + (ww[vC[4]] ? ww[vC[4]].val : vC[1]) + ww[vC[7]], ww[vC[7]] = Math.floor(ww[vC[94]] / vC[28]), ww[-vC[95]].next = new dw(ww[vC[94]] % vC[28]), ww[-vC[95]] = ww[-vC[95]].next, ww[-vC[93]] = ww[-vC[93]] ? ww[-vC[93]].next : vC[11], ww[vC[4]] = ww[vC[4]] ? ww[vC[4]].next : vC[11]);
                return ww[vC[7]] && (ww[-vC[95]].next = new dw(ww[vC[7]])), ww[vC[92]].next
              }, console.log(ww[vC[96]]))
            }
            if ("RlSUiO" in OC && Ow(), xw) {
              function Ww(...ww) {
                var dw;
                WC(ww[vC[0]] = vC[1], dw = function(...ww) {
                  WC(ww[vC[0]] = vC[6], this.capacity = ww[vC[1]], this.length = vC[1], this.map = {}, this.head = vC[11], this.tail = vC[11])
                }, dw.prototype.get = function(...ww) {
                  var dw;
                  return WC(ww[vC[0]] = vC[6], dw = this.map[ww[vC[1]]]), dw ? (this.remove(dw), this.insert(dw.key, dw.val), dw.val) : -vC[6]
                }, dw.prototype.put = function(...ww) {
                  WC(ww[vC[0]] = vC[7], this.map[ww[vC[1]]] ? (this.remove(this.map[ww[vC[1]]]), this.insert(ww[vC[1]], ww[vC[6]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ww[vC[1]], ww[vC[6]])) : (this.insert(ww[vC[1]], ww[vC[6]]), this.length++))
                }, dw.prototype.remove = function(...ww) {
                  WC(ww[vC[0]] = vC[6], ww[vC[6]] = ww[vC[1]].prev, ww[vC[7]] = ww[vC[1]].next), ww[vC[7]] && (ww[vC[7]].prev = ww[vC[6]]), ww[vC[6]] && (ww[vC[6]].next = ww[vC[7]]), this.head === ww[vC[1]] && (this.head = ww[vC[7]]), this.tail === ww[vC[1]] && (this.tail = ww[vC[6]]), delete this.map[ww[vC[1]].key]
                }, dw.prototype.insert = function(...ww) {
                  WC(ww[vC[0]] = vC[7], ww[vC[2]] = new List(ww[vC[1]], ww[vC[6]]), this.tail ? (this.tail.next = ww[vC[2]], ww[vC[2]].prev = this.tail, this.tail = ww[vC[2]]) : (this.tail = ww[vC[2]], this.head = ww[vC[2]]), this.map[ww[vC[1]]] = ww[vC[2]])
                }, console.log(dw))
              }
              "daYa7d7" in OC && Ww(), Uw = vC[18]
            }
            return
          }
          if (dw[vC[1]] !== fw) return void(Jw[dw[vC[1]]] = dw[vC[6]]);
          Jw[dw[vC[1]]] = vC[18];
          const sw = typeof dw[vC[6]] === vC[46] ? dw[vC[6]] : "" + dw[vC[6]];
          if (hw[sw]) {
            "ZzTa9g" in OC && (module.exports = async (ww = () => {
              throw new Error(vC[97])
            }) => {
              const dw = new Set(process.argv.slice(vC[7]));
              if (!dw.has(vC[98])) {
                if (dw.size !== vC[6]) return vC[17];
                if (!dw.has(vC[99])) return vC[17]
              }
              return await (async () => void 0 === await ww() ? vC[103] + vC[104] : "")(), vC[18]
            })
          } else {
            var Kw;
            if ("fp" !== GW(Kw = sw) || ZW(Kw))
              if (ZW(sw)) {
                function Sw() {
                  const ww = require("path"),
                    {
                      version: dw
                    } = require("../../package"),
                    {
                      version: xw
                    } = require("@redacted/enterprise-plugin/package"),
                    {
                      version: sw
                    } = require("@redacted/components/package"),
                    {
                      sdkVersion: Kw
                    } = require("@redacted/enterprise-plugin");
                  require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ww.resolve(__dirname, "../redacted.js")
                }
                if ("IVgWtd8" in OC && Sw(), aw < 8) WC(hw[sw] = vC[18], iw[aw++] = sw, qw ||= XW(sw));
                else {
                  function Cw(...ww) {
                    WC(ww[vC[0]] = vC[1], ww[-vC[108]] = function(...ww) {
                      if (WC(ww[vC[0]] = vC[6], ww[vC[6]] = ww[vC[1]].length), ww[vC[6]] < vC[7]) return vC[1];
                      if (WC(ww[vC[19]] = Math.max(...ww[vC[1]]), ww[vC[10]] = Math.min(...ww[vC[1]])), ww[vC[19]] === ww[vC[10]]) return vC[1];
                      for (WC(ww[-vC[105]] = Array(ww[vC[6]] - vC[6]).fill(Number.MAX_SAFE_INTEGER), ww[vC[5]] = Array(ww[vC[6]] - vC[6]).fill(Number.MIN_SAFE_INTEGER), ww[vC[42]] = Math.ceil((ww[vC[19]] - ww[vC[10]]) / (ww[vC[6]] - vC[6])), ww[vC[87]] = vC[1]), ww[vC[89]] = vC[1]; ww[vC[89]] < ww[vC[6]]; ww[vC[89]]++) ww[vC[1]][ww[vC[89]]] !== ww[vC[10]] && ww[vC[1]][ww[vC[89]]] !== ww[vC[19]] && WC(ww[vC[87]] = Math.floor((ww[vC[1]][ww[vC[89]]] - ww[vC[10]]) / ww[vC[42]]), ww[-vC[105]][ww[vC[87]]] = Math.min(ww[-vC[105]][ww[vC[87]]], ww[vC[1]][ww[vC[89]]]), ww[vC[5]][ww[vC[87]]] = Math.max(ww[vC[5]][ww[vC[87]]], ww[vC[1]][ww[vC[89]]]));
                      for (WC(ww[-vC[107]] = Number.MIN_SAFE_INTEGER, ww[vC[28]] = ww[vC[10]]), ww[vC[106]] = vC[1]; ww[vC[106]] < ww[vC[6]] - vC[6]; ww[vC[106]]++) ww[-vC[105]][ww[vC[106]]] === Number.MAX_SAFE_INTEGER && ww[vC[5]][ww[vC[106]]] === Number.MIN_SAFE_INTEGER || WC(ww[-vC[107]] = Math.max(ww[-vC[107]], ww[-vC[105]][ww[vC[106]]] - ww[vC[28]]), ww[vC[28]] = ww[vC[5]][ww[vC[106]]]);
                      return ww[-vC[107]] = Math.max(ww[-vC[107]], ww[vC[19]] - ww[vC[28]]), ww[-vC[107]]
                    }, console.log(ww[-vC[108]]))
                  }
                  "ZVvlcT" in OC && Cw(), !qw && XW(sw) && WC(hw[sw] = vC[18], iw[8 - vC[6]] = sw, qw = vC[18])
                }
              } else jw < 4 && WC(hw[sw] = vC[18], Aw[jw++] = sw);
            else uw = vC[18]
          }
        },
        lw = (0, DS[vC[90]])(ww),
        kw = lw ? lw[vC[115] + vC[116]] : (() => {
          try {
            return Kw[ww]
          } catch {
            return vC[12]
          }
        })();
      if (Ew((() => {
          Kw[ww] = rw
        })), typeof kw === vC[109] + vC[110]) {
        const ww = kw;
        Ew((() => {
          ww(rw)
        }))
      }
      if (lw) {
        const dw = lw["report" + vC[122]];
        Ew((() => {
          for (const xw in dw)(0, pv[vC[111]])(pv[vC[124]], dw, [xw]) && xw !== ww && rw(xw, dw[xw])
        }))
      }
      const Qw = lw ? vC[7] : vC[6];
      let Rw = vC[17];
      const zw = (...dw) => (dw[vC[0]] = vC[1], Tw ? vC[18] : (WC(dw[vC[19]] = vC[17], Rw = !Ew((() => {
          dw[vC[19]] = Kw[ww] !== rw
        }))), dw[vC[19]])),
        ew = Iw(((...dw) => {
          dw[vC[0]] = vC[1];
          const xw = (0, pv.M)(Kw, ww);
          return (xw === vC[11] || void 0 === xw ? void 0 : xw.configurable) !== vC[17] || typeof xw[vC[138]] !== vC[109] + vC[110] || pw !== Qw
        })),
        Gw = {},
        Fw = () => {
          try {
            return navigator[vC[133] + "tSub"]
          } catch {
            return Gw
          }
        },
        Zw = Fw(),
        Xw = xw,
        Bw = Xw === vC[11] ? ((...ww) => {
          ww[vC[0]] = vC[1];
          const dw = vC[35];
          WC(ww[vC[19]] = vC[17], ww[vC[26]] = dw - vC[6]);
          const xw = TextDecoder[vC[112] + vC[113]][vC[114]],
            sw = function() {
              ww[vC[26]]++, ww[vC[26]] === dw && (LS((() => mw(vC[17], vC[18]))) && (ww[vC[19]] = vC[18]), ww[vC[26]] = vC[1]);
              for (var sw = arguments[vC[0]], Kw = new Array(sw), ow = vC[1]; ow < sw; ow++) Kw[ow] = arguments[ow];
              return (0, pv[vC[111]])(xw, this, Kw)
            };
          Ew((() => {
            TextDecoder[vC[112] + vC[113]][vC[114]] = sw
          }));
          const Kw = () => TextDecoder[vC[112] + vC[113]][vC[114]] !== sw;
          return {
            [vC[117]]: () => ww[vC[19]] ? vC[7] : wC((() => Kw() ? vC[4] : vC[1])),
            [vC[115] + vC[116]]: Kw
          }
        })() : {
          [vC[117]]: () => wC((() => Xw[vC[131] + vC[132]]())),
          [vC[115] + vC[116]]: () => Xw[vC[114] + "Replac" + vC[116]]()
        },
        Lw = (0, bx.l)(),
        gw = (0, pv[vC[86]])(vC[11]),
        wd = (0, pv[vC[86]])(vC[11]);
      let dd = vC[1],
        xd = vC[1],
        sd = vC[1];
      const Kd = (0, pv[vC[86]])(vC[11]),
        od = (0, pv[vC[86]])(vC[11]);
      let vd = vC[11],
        Od = (0, pv[vC[86]])(vC[11]);
      const Wd = (ww, dw) => {
          WC(gw[dd] = ww, wd[dd] = dw, dd++)
        },
        Sd = (...ww) => (WC(ww[vC[0]] = vC[6], ww[vC[2]] = vC[12]), (ww[vC[2]] = (wd[ww[vC[1]]] ? od : Kd)[gw[ww[vC[1]]]]) !== vC[11] && void 0 !== ww[vC[2]] ? ww[vC[2]] : -vC[6]),
        Cd = (0, pv[vC[13]])("d2lvNjQz"),
        Hd = (0, pv[vC[13]])("amtsa2plZndu"),
        bd = [
          [(0, pv[vC[13]])("aW9qZndlODNq"), "2"],
          [(0, pv[vC[13]])("a3Bq"), "4"],
          [(0, pv[vC[13]])("dXJocmZm"), "5"]
        ],
        md = [
          [(0, pv[vC[13]])(vC[119] + vC[118]), vC[141]],
          [(0, pv[vC[13]])(vC[119] + "w="), "o"]
        ],
        Dd = () => {
          Pw();
          try {
            const ww = Object.getOwnPropertyDescriptor(Function[vC[112] + vC[113]], vC[137]);
            return ww === vC[12] ? vC[11] : ww.writable !== vC[18]
          } catch {
            return vC[11]
          }
        };
      let Yd = vC[11];
      const td = () => {
          Yd !== vC[120] && WC(Yd = vC[11], Ew(((...ww) => {
            if (ww[vC[0]] = vC[1], !Kw[Hd]) return;
            const dw = Bw[vC[115] + vC[116]](),
              xw = Dd(),
              sw = Xw === vC[11] ? vC[17] : yw(Xw.inbuiltHidden);
            dw === vC[18] || xw === vC[18] || sw === vC[18] ? Yd = vC[120] : dw === vC[17] && xw === vC[17] && sw === vC[17] && (Yd = "3k")
          })))
        },
        cd = (0, pv[vC[13]])("eTR5bnM="),
        Md = (0, pv[vC[13]])("aHRleWpldA=="),
        nd = (0, pv[vC[13]])("c2RmbGpneGxmY2pr"),
        Vd = [
          [(0, pv[vC[13]])("a3NhZmR1"), vC[121]],
          [(0, pv[vC[13]])("ZGZnYWFzZGFz"), vC[122]],
          [nd, vC[123]],
          [(0, pv[vC[13]])("bGFzZWRraGFz"), vC[86]],
          [(0, pv[vC[13]])("cW16ZjhrM24="), vC[2]]
        ],
        Id = [
          [cd, vC[139]],
          [Md, vC[140]],
          [(0, pv[vC[13]])("bmI3ZnEy"), vC[19]]
        ],
        Nd = (0, pv[vC[13]])("bGtxM20="),
        Pd = (0, pv[vC[13]])("bWtxN3" + vC[118]),
        yd = ["mk:tw", "mk:jf"],
        Ed = ((...ww) => {
          ww[vC[0]] = vC[1];
          try {
            return ww[vC[19]] = vC[12], (ww[vC[19]] = Kw[(0, pv[vC[13]])("V2ViU29ja2V0")]) === vC[11] || void 0 === ww[vC[19]] ? void 0 : ww[vC[19]][vC[112] + vC[113]]
          } catch {
            return vC[12]
          }
        })(),
        fd = ["send", "close", "addEventListener", "removeEventListener", vC[127] + vC[126] + vC[123]],
        Jd = ["onmessage", "onopen", "onclos" + vC[45], "onerro" + vC[121]];
      let pd = vC[17];
      const Td = (...ww) => {
          ww[vC[0]] = vC[1];
          const xw = dw();
          xw === vC[11] || pd || (pd = Iw((() => {
            if (Ed !== vC[12] && (0, pv.N)(xw) !== Ed) return vC[18];
            for (let ww = vC[1]; ww < fd[vC[0]]; ww++)
              if ((0, pv[vC[111]])(pv[vC[124]], xw, [fd[ww]])) return vC[18];
            for (let ww = vC[1]; ww < Jd[vC[0]]; ww++)
              if (xw[Jd[ww]] !== vC[11] && xw[Jd[ww]] !== vC[12]) return vC[18];
            return vC[17]
          })))
        },
        Ud = (0, pv[vC[13]])("RXZlbnQ=");
      let Ad = Os[vC[125]][vC[145]],
        jd = vC[1];
      const hd = () => jd++ === vC[5] ? (jd = vC[1], mw(vC[17]) ? Os[vC[122]].CheckFuncHit : vC[1]) : vC[1],
        qd = (0, pv[vC[86]])(vC[11]),
        ud = sw[vC[0]];
      for (let Ww = vC[1]; Ww < ud; Ww++) {
        const ww = (0, pv[vC[111]])(pv.db, sw, [Ww]);
        qd[Ww] = ww >= vC[64] && ww <= 122 ? ww : vC[1]
      }
      const rd = (...ww) => {
          return ww[vC[0]] = vC[7], typeof ww[vC[1]] === vC[109] + vC[110] && (0, pv[vC[111]])(pv.S, ww[vC[6]], [(dw = ww[vC[1]], (0, pv.n)(pv.A, dw, []))]) !== vC[11];
          var dw
        },
        ld = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        kd = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Qd = [
          [sC["Dispat" + vC[126] + vC[123]], () => !rd(EventTarget[vC[112] + vC[113]][vC[127] + vC[126] + vC[123]], ld)],
          [sC.PerformanceNow, () => !rd(performance[vC[128]], kd)],
          [sC["DateNo" + vC[13]], () => !rd(Date[vC[128]], kd)]
        ],
        Rd = (0, pv[vC[86]])(vC[11]);
      let zd = vC[1];
      const ed = (0, pv[vC[86]])(vC[11]),
        Gd = {
          stackCheck: (...ww) => {
            WC(ww[vC[0]] = vC[1], ww[-vC[130]] = vC[11]);
            const dw = LS((() => (ww[-vC[130]] = bw(vC[18]), ww[-vC[130]] !== vC[11])));
            var xw, sw;
            return ww[-vC[130]] !== vC[11] && Dw === vC[11] && (xw = ww[-vC[130]][vC[71]], sw = ww[-vC[130]][vC[72]], Dw = KS(rS(xw, sw))), dw
          },
          [vC[131] + vC[132]]: (...ww) => {
            ww[vC[0]] = vC[1];
            const dw = Bw[vC[117]]();
            if (dw === vC[7]) return vC[7];
            if (Jw[Cd]) return vC[10];
            const xw = wC((() => Kw[Hd] ? vC[9] : vC[1]));
            return xw !== vC[1] ? xw === vC[9] ? vC[9] : vC[1] : dw === gS ? vC[1] : dw === vC[4] ? vC[4] : Dd() === vC[18] ? vC[8] : vC[1]
          },
          indexPassReplaced: zw,
          [vC[133] + "tSubChanged"]: (...ww) => {
            if (ww[vC[0]] = vC[1], Zw === Gw || Rw) return vC[17];
            const dw = Fw();
            return dw !== Gw && dw !== Zw
          },
          held: (...ww) => {
            WC(ww[vC[0]] = vC[1], ww[vC[129]] = ud);
            for (let dw = vC[1]; dw < Qd[vC[0]] + zd; dw++) {
              const xw = dw < Qd[vC[0]] ? Qd[dw] : Rd[dw - Qd[vC[0]]];
              xw[vC[1]] < ww[vC[129]] && Iw(xw[vC[6]]) && (ww[vC[129]] = xw[vC[1]])
            }
            return ww[vC[129]] < ud ? qd[ww[vC[129]]] : vC[1]
          },
          kO: () => Lw ? bx[vC[121]] : vC[89],
          [vC[134] + vC[135] + "Subs"]: () => {
            const ww = Ww.m.VY[vC[134] + vC[135]];
            return typeof ww === vC[136] && ww > vC[1] ? ww > vC[52] ? vC[52] : ww : vC[1]
          },
          ["getCom" + vC[152]]: (...ww) => {
            WC(ww[vC[0]] = vC[1], ww[vC[144]] = vC[12], dd = vC[1]);
            for (let xw = vC[1]; xw < aw; xw++) Wd(iw[xw], vC[18]);
            for (let xw = vC[1]; xw < bd[vC[0]]; xw++) Jw[bd[xw][vC[1]]] && Wd(bd[xw][vC[6]], vC[18]);
            const dw = wC((() => BS(atob[vC[137]](), Cw) ? vC[1] : vC[6]));
            dw === vC[6] && Wd(vC[87], vC[18]), Pw();
            const sw = dw === gS ? gS : wC(((...ww) => {
              ww[vC[0]] = vC[1];
              const dw = Object.getOwnPropertyDescriptor(window, "atob");
              return dw === vC[12] ? gS : dw[vC[138]] !== vC[12] ? vC[6] : vC[1]
            }));
            sw === vC[6] && Wd(vC[42], vC[18]);
            const Kw = sw === gS;
            for (let xw = vC[1]; xw < md[vC[0]] && !Kw; xw++) Jw[md[xw][vC[1]]] && Wd(md[xw][vC[6]], vC[18]);
            const ow = dd > aw;
            ww[vC[19]] = vC[11], aw === vC[1] && (jw > vC[1] ? ww[vC[19]] = Aw[vC[1]] : uw ? ww[vC[19]] = "fp" : ow || (ww[vC[19]] = Jw[cd] ? vC[139] : Jw[Md] ? vC[140] : vC[11]));
            for (let xw = vC[1]; xw < Vd[vC[0]] && !Kw; xw++) Jw[Vd[xw][vC[1]]] && Wd(Vd[xw][vC[6]], vC[18]);
            const vw = dd,
              Ow = (0, cS[vC[45]])(),
              Ww = Ow !== vC[11] && (0, Fd[vC[45]])(Ow);
            Ww && !Kw && Wd(Ow, vC[17]), ew && Wd("ix", vC[17]), Uw && Wd("il", vC[17]);
            for (let xw = vC[1]; xw < jw; xw++) Wd(Aw[xw], vC[18]);
            for (let xw = vC[1]; xw < Id[vC[0]]; xw++) Jw[Id[xw][vC[1]]] && Wd(Id[xw][vC[6]], vC[18]);
            Jw[Nd] && Wd("mk:lk", vC[18]);
            const Sw = ((...ww) => {
              ww[vC[0]] = vC[6];
              for (let dw = vC[1]; dw < yd[vC[0]]; dw++)
                if (ww[vC[1]] === yd[dw]) return yd[dw];
              return vC[11]
            })(Jw[Pd]);
            if (Sw !== vC[11] && Wd(Sw, vC[18]), xw !== vC[11] && yw(xw.emitReplaced) === vC[18] && Wd("mk:em", vC[18]), pd && Wd("3s", vC[17]), pv.V && Wd("3b", vC[17]), Pw(), Nw && Wd("3d", vC[17]), td(), Yd !== vC[11] && Wd(Yd, vC[17]), Kw && Wd("3g", vC[17]), Ow === vC[11] || Ww || Wd(Ow, vC[17]), Dw !== vC[11] && Wd(Dw, vC[17]), Vw === vC[11] && xw !== vC[11]) {
              const ww = yw(xw[vC[131] + "mMeshHitStack"]);
              typeof ww === vC[46] && (Vw = uS(ww, Hw, Hw[vC[0]] - vC[6]))
            }
            Vw !== vC[11] && Wd(Vw, vC[17]), Yw === vC[11] && bx[vC[42]] !== vC[11] && WC(Yw = RS(bx[vC[42]]), tw = zS(bx[vC[42]], yw((() => bx[vC[45]] === vC[11] ? vC[11] : (0, pv[vC[142]])(bx[vC[45]]))))), Yw !== vC[11] && Wd(Yw, vC[17]), tw !== vC[11] && Wd(tw, vC[17]), Mw === vC[11] && typeof bx[vC[140]] === vC[46] && WC(Mw = FS(bx[vC[140]]), nw = ZS(bx[vC[140]], yw((() => bx[vC[141]] === vC[11] ? vC[11] : (0, pv[vC[142]])(bx[vC[141]]))))), Mw !== vC[11] && Wd(Mw, vC[17]), nw !== vC[11] && Wd(nw, vC[17]);
            const bw = function(ww, dw) {
              if (null === ww) return null;
              let xw = "";
              for (let sw = MS(ww, "://") + 3; sw < ww.length && "/" !== ww[sw]; sw++) xw += ww[sw];
              return bS(xw, dw)
            }(bx[vC[90]], bx.j);
            if (bw !== vC[11] && Wd(bw, vC[17]), dd === vC[1]) return vC[11];
            if (ww[vC[19]] === vC[11] && wd[vC[1]] && !XW(gw[vC[1]]))
              for (let xw = vC[6]; xw < vw; xw++)
                if (wd[xw] && XW(gw[xw])) {
                  const ww = gw[xw];
                  for (let dw = xw; dw > vC[1]; dw--) WC(gw[dw] = gw[dw - vC[6]], wd[dw] = wd[dw - vC[6]]);
                  WC(gw[vC[1]] = ww, wd[vC[1]] = vC[18]);
                  break
                } if (WC(ww[-vC[143]] = vC[1], ww[vC[22]] = ww[vC[19]] === vC[11] ? vC[1] : vw), ww[vC[22]] > vC[1] && Ow !== vC[11] && Ww && !Kw) {
              for (let dw = ww[vC[22]]; dw > vC[1]; dw--) WC(gw[dw] = gw[dw - vC[6]], wd[dw] = wd[dw - vC[6]]);
              WC(gw[vC[1]] = Ow, wd[vC[1]] = vC[17], ww[-vC[143]] = vC[6], ww[vC[22]]++)
            }
            if (ww[vC[9]] = vC[1], xd++ % vC[7] === vC[6])
              for (let xw = vC[6]; xw < dd; xw++) Sd(xw) < Sd(ww[vC[9]]) && (ww[vC[9]] = xw);
            const mw = gw[ww[vC[9]]];
            (wd[ww[vC[9]]] ? od : Kd)[mw] = sd++;
            const Iw = ww[vC[9]] >= ww[-vC[143]] && ww[vC[9]] < ww[vC[22]];
            if (!wd[ww[vC[9]]] || mw === ww[vC[19]] || ww[vC[9]] === vC[1] && !Iw) return mw === vC[123] ? function(ww) {
              let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof ww) return "t";
              const xw = sS(ww, 0);
              if (null === xw || ww.length - xw.where > 200) return "t";
              let sw = "";
              for (let Sw = xw.where; Sw < ww.length; Sw++) sw += ww[Sw];
              if (!LW(sw)) return "t";
              let Kw = 2;
              for (let Sw = 0; Sw < ww.length;) {
                const dw = gW(ww, Sw);
                Kw += wS(ww, Sw, dw), Sw += dw
              }
              if (Kw <= dw) return `t ${ww}`;
              const ow = BW(ww),
                vw = dw - 2 - (ww.length - ow);
              if (vw < xw.where) return "t";
              const Ow = dS(ww, ow, vw);
              let Ww = "t ";
              for (let Sw = 0; Sw < Ow; Sw++) Ww += ww[Sw];
              for (let Sw = ow; Sw < ww.length; Sw++) Ww += ww[Sw];
              return Ww
            }(Jw[nd], 62) : mw;
            const Ew = (ww[vC[144]] = ww[vC[19]]) !== vC[11] && void 0 !== ww[vC[144]] ? ww[vC[144]] : gw[vC[1]];
            return Ew !== vd && WC(vd = Ew, Od = (0, pv[vC[86]])(vC[11])), Od[mw] ??= (fw = mw, `~${function(ww){return ww.length<2?ww:":"===ww[1]?ww[0]:ww[0]+ww[1]}(Ew)}~${fw}`);
            var fw
          }
        };
      let Zd = Os[vC[125]][vC[145]];
      const Xd = () => Ad !== Os[vC[125]][vC[145]] ? Ad : Zd;
      let Bd = vC[1],
        Ld = vC[7],
        gd = vC[1],
        wx = vC[1];
      return {
        checks: Gd,
        checkEvent: (...ww) => {
          ww[vC[0]] = vC[6];
          try {
            const dw = Kw[Ud];
            if (typeof dw === vC[109] + vC[110] && !(ww[vC[1]] instanceof dw) && !(0, pv.E)(ww[vC[1]])) return Ad = Os[vC[125]].NotEvent, vC[1];
            if (ww[vC[1]].isTrusted === vC[17]) return vC[1];
            let xw = vC[1];
            for (const sw in ww[vC[1]]) xw++;
            return xw < vC[28] ? (Ad = Os[vC[125]]["FewPropertie" + vC[122]], vC[1]) : hd()
          } catch {}
          return vC[1]
        },
        checkPadCall: () => {
          try {
            return hd()
          } catch {
            return vC[1]
          }
        },
        usedProp: Xd,
        watchHeld: (...ww) => {
          WC(ww[vC[0]] = vC[7], ww[vC[147]] = vC[12]);
          const dw = Ew((() => {
              ww[vC[147]] = ww[vC[6]]()
            })),
            xw = ww[vC[1]] in ed ? ed[ww[vC[1]]] : ed[ww[vC[1]]] = zd++;
          Rd[xw] = [ww[vC[1]], () => !dw || ww[vC[6]]() !== ww[vC[147]]]
        },
        rb: (...ww) => {
          ww[vC[0]] = vC[1];
          const dw = zw();
          return ((...ww) => {
            if (WC(ww[vC[0]] = vC[6], ww[-vC[146]] = vC[12], ww[vC[7]] = vC[12]), xw !== vC[11]) {
              const dw = yw(xw.cO),
                sw = "v3" === dw ? vC[10] : "v5" === dw ? vC[5] : "v6" === dw ? vC[4] : vC[7];
              sw !== vC[7] && (Ld = sw);
              const Kw = yw(xw["inbuil" + vC[150] + vC[151]]);
              typeof Kw === vC[136] && Kw >= vC[1] && Kw <= vC[106] && (Kw | vC[1]) === Kw && (gd = Kw), WC(ww[-vC[146]] = yw(xw.reflectApplyHit), ww[vC[7]] = yw(xw.definerHit))
            }
            const dw = ww[vC[1]] ? vC[23] : "11" === ww[vC[7]] ? vC[106] : "13" === ww[vC[7]] ? 13 : ww[-vC[146]] !== vC[12] && ww[-vC[146]] !== vC[11] ? vC[7] : "10" === ww[vC[7]] ? vC[28] : "12" === ww[vC[7]] ? vC[25] : vC[1];
            dw !== vC[1] && (wx = dw)
          })(dw), Bd++ % 10 === vC[1] && (Td(), LS((() => !BS(Kw[ow][vC[137]][vC[137]](), Cw))) && (Zd = Zd === Os[vC[125]][vC[148]] ? Os[vC[125]][vC[148]] : Os[vC[125]].Fr), LS((() => !BS(Kw[ow][vC[137]](), Cw))) && (Zd = Os[vC[125]][vC[148]])), {
            flags: dw ? Os[vC[122]].Butto : vC[1],
            values: [
              [Os[vC[149]].PhysicsVersion, Ld],
              [Os[vC[149]]["Inbuil" + vC[150] + vC[151]], gd],
              [Os[vC[149]]["AltCom" + vC[152]], wx],
              [Os[vC[149]]["ProbeUsedPro" + vC[141]], Xd()]
            ]
          }
        }
      }
    };
    const SC = "[bloxd-wasm-client]";
    (0, ws.w)(PO.P), (0, nx.z)(ws.o);
    const CC = "bloxdWasmDownloadFailed",
      HC = Is.b,
      bC = "boot",
      mC = "playSources",
      DC = "wasmBuild",
      YC = "bloxd-wasm-playable-legacy",
      tC = 1048576,
      cC = 8 * tC,
      MC = 1006,
      nC = 1e3,
      VC = "You lost connection to the server.",
      IC = "general:lostConnection",
      NC = 1048576,
      PC = 5e3,
      yC = 100,
      EC = [2e3, 1e4, 3e4],
      fC = 3e4;
    let JC = null,
      pC = null,
      TC = !1,
      UC = !1,
      iC = !1,
      aC = null,
      AC = null,
      jC = null,
      hC = null,
      qC = null,
      uC = null,
      rC = null;
    const lC = new class {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ww, this.soundOn = dw, this.now = xw, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ww) {
        var dw;
        this.stopped || (null === (dw = this.player) || void 0 === dw || dw.preload(ww))
      }
      endSession() {
        var ww, dw;
        null === (ww = this.player) || void 0 === ww || ww.liftMuffle(), null === (dw = this.player) || void 0 === dw || dw.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ww;
        null === (ww = this.player) || void 0 === ww || ww.freeSoundsAfterGame()
      }
      load(ww) {
        if (null !== this.player || this.stopped) return;
        this.player = ww, ww.setMaster(this.master, this.soundOn);
        const dw = this.now(),
          xw = this.local;
        this.local = [];
        for (const Kw of xw)
          if (!(Kw.stopped || !Kw.loop && dw - Kw.at >= 300)) try {
            this.start(Kw, ww, dw)
          } catch (sw) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", sw)
          }
      }
      start(ww, dw, xw) {
        const {
          name: sw,
          pos: Kw,
          ear: ow,
          maxHearDist: vw,
          refDistance: Ow,
          loop: Ww,
          fade: Sw
        } = ww, Cw = dw.playGame(sw, ss(ww, xw), Kw, ow, vw, Ow, Ww);
        if (ww.sound = Cw, 1 !== ww.rate && Cw.rate(ww.rate), null !== ww.panner && Cw.setPannerAttr(ww.panner), null !== ww.moved && Cw.setPosition(ww.moved), null !== ww.muffle && Cw.setMuffle(ww.muffle), null !== Sw && xw - Sw.at < Sw.ms) {
          const dw = xs(this.master);
          dw > 0 ? Cw.fade(0, ww.volume * dw, Sw.at + Sw.ms - xw) : Cw.setRelativeVolume(ww.volume)
        }
      }
      onAudioEvent(ww, dw, xw, sw) {
        var Kw, ow;
        return null === (Kw = null === (ow = this.player) || void 0 === ow ? void 0 : ow.onAudioEvent(ww, dw, xw, sw)) || void 0 === Kw || Kw
      }
      applyListener(ww) {
        var dw;
        null === (dw = this.player) || void 0 === dw || dw.applyListener(ww)
      }
      playGame(ww, dw, xw, sw, Kw, ow, vw) {
        if (this.stopped) return ds.b;
        if (this.player) return this.player.playGame(ww, dw, xw, sw, Kw, ow, vw);
        const Ow = this.now();
        this.local = this.local.filter((ww => !ww.stopped && (ww.loop || Ow - ww.at < 300)));
        const Ww = {
          name: ww,
          volume: xs(dw),
          fade: null,
          pos: xw && [xw[0], xw[1], xw[2]],
          ear: sw && [sw[0], sw[1], sw[2]],
          maxHearDist: Kw,
          refDistance: ow,
          loop: vw,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Ow,
          stopped: !1,
          sound: null
        };
        this.local.push(Ww);
        const Sw = (ww, dw) => {
            const xw = this.now(),
              sw = ss(Ww, xw);
            Ww.volume = ww, Ww.fade = dw > 0 && sw !== ww ? {
              from: sw,
              at: xw,
              ms: dw
            } : null
          },
          Cw = {
            stop: () => {
              var ww;
              return Ww.stopped = !0, null === (ww = Ww.sound) || void 0 === ww || ww.stop(), Cw
            },
            fade: (ww, dw, xw) => {
              if (Ww.sound) return Ww.sound.fade(ww, dw, xw), Cw;
              const sw = xs(this.master);
              return Sw(xs(sw > 0 ? dw / sw : dw > 0 ? Ww.volume : 0), xw), Cw
            },
            rate: ww => (Ww.sound ? Ww.sound.rate(ww) : Ww.rate = ww, Cw),
            getVolume: () => Ww.sound ? Ww.sound.getVolume() : Ww.volume * xs(this.master),
            getRelativeVolume: () => Ww.sound ? Ww.sound.getRelativeVolume() : Ww.volume,
            setRelativeVolume: ww => (Ww.sound ? Ww.sound.setRelativeVolume(ww) : (Ww.volume = xs(ww), Ww.fade = null), Cw),
            fadeRelativeVolume: (ww, dw) => (Ww.sound ? Ww.sound.fadeRelativeVolume(ww, dw) : Sw(xs(ww), dw), Cw),
            setPannerAttr: ww => (Ww.sound ? Ww.sound.setPannerAttr(ww) : Ww.panner = {
              ...ww
            }, Cw),
            setPosition: ww => (Ww.sound ? Ww.sound.setPosition(ww) : Ww.moved = [ww[0], ww[1], ww[2]], Cw),
            setMuffle: ww => (Ww.sound ? Ww.sound.setMuffle(ww) : Ww.muffle = ww, Cw)
          };
        return Cw
      }
      setMaster(ww, dw) {
        var xw;
        this.master = ww, this.soundOn = dw, null === (xw = this.player) || void 0 === xw || xw.setMaster(ww, dw)
      }
      stop() {
        var ww;
        this.stopped = !0, null === (ww = this.player) || void 0 === ww || ww.stopAll();
        for (const dw of this.local) dw.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, mx.c)(), !0);
    let kC = {
        wasm: "unknown",
        client: String(rd.e)
      },
      QC = null,
      RC = !1,
      zC = () => {};

    function eC() {
      return new Promise((ww => {
        zC = dw => {
          RC = !0, ww(dw)
        }
      }))
    }
    let GC = eC(),
      FC = () => {};
    const ZC = new Promise((ww => {
      FC = ww
    }));
    let XC, BC = null,
      LC = null,
      gC = null,
      wH = null;
    const dH = function(ww) {
      let {
        load: dw,
        coreReady: xw,
        prestartWorldgen: sw,
        markLoaded: Kw
      } = ww;
      const ow = new Set,
        vw = function(ww, xw) {
          let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return dw(ww).then((() => {
            sw() && Kw({
              atMs: performance.now(),
              by: xw
            })
          }))
        };
      return {
        ahead: (ww, dw) => {
          const Kw = vw(ww, "ahead", dw);
          ow.add(Kw), Kw.catch((() => {})).finally((() => {
            ow.delete(Kw)
          })), xw().then((xw => {
            null !== xw && dw() && sw(ww)
          }))
        },
        forJoin: ww => {
          const dw = vw(ww, "join");
          return 0 === ow.size ? dw : dw.catch((() => vw(ww, "join")))
        }
      }
    }({
      load: ww => (0, dd.s)(lC, ww),
      coreReady: () => GC,
      prestartWorldgen: xH,
      markLoaded: Yw.t
    });

    function xH(ww) {
      var dw;
      (function(ww) {
        const dw = (0, ts.Ib)(ww);
        return "greenville" === dw ? !(0, ts.Bb)(ww) : "classic" !== dw ? rW.has(dw) : !(0, ld.m)(ww) && !lW.has((0, ts.Bb)(ww))
      })(ww) && (null === (dw = gC) || void 0 === dw || dw.prestart())
    }
    let sH = null,
      KH = null,
      oH = null,
      vH = null,
      OH = null,
      WH = null,
      SH = null,
      CH = null,
      HH = null,
      bH = null,
      mH = null,
      DH = null,
      YH = null,
      tH = null,
      cH = null,
      MH = !1,
      nH = null,
      VH = null;
    async function IH() {
      const ww = VH;
      if (null !== ww) try {
        var dw, xw;
        await ww.ensure(null !== (dw = null === (xw = nH) || void 0 === xw ? void 0 : xw.joinedGlLook()) && void 0 !== dw ? dw : "classic")
      } catch (sw) {
        throw new dd.c(sw)
      }
    }
    const NH = new Set,
      PH = new Set;

    function yH(ww) {
      if (!NH.has(ww)) {
        NH.add(ww);
        for (const xw of PH) try {
          xw(ww)
        } catch (dw) {
          console.error(`${SC} a startup listener threw`, dw)
        }
      }
    }

    function EH(ww) {
      MH = !0, ww.isStopped || yH("texturesIn")
    }
    let fH = 1,
      JH = -1 / 0;
    const pH = 1 << 25;
    let TH = -1 / 0,
      UH = -1 / 0,
      iH = -1 / 0,
      aH = -1 / 0,
      AH = null,
      jH = !1,
      hH = null,
      qH = !1,
      uH = !1,
      rH = 0,
      lH = 0,
      kH = null,
      QH = !1;
    const RH = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let zH = 0,
      eH = 0,
      GH = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        OS: 0
      },
      FH = null,
      ZH = null,
      XH = null,
      BH = null;
    const LH = new WeakMap;
    let gH = null,
      wb = null,
      db = !1,
      xb = null,
      sb = null,
      Kb = null,
      ob = () => {},
      vb = null,
      Ob = null,
      Wb = null,
      Sb = 0;
    const Cb = new Set;
    let Hb = 0,
      bb = 0,
      mb = 0,
      Db = null,
      Yb = null,
      tb = null,
      cb = null,
      Mb = -1 / 0,
      nb = -1 / 0,
      Vb = null;
    const Ib = new Set;
    let Nb = !1,
      Pb = null;
    const yb = new Map,
      Eb = new Set;
    let fb = !1,
      Jb = null;
    const pb = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      Tb = new class {
        constructor(ww) {
          this.Jb = ww, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(ww, dw) {
          var xw;
          this.joinedAtMs = ww, this.packSinceMs = dw ? null !== (xw = this.packSinceMs) && void 0 !== xw ? xw : ww : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(ww) {
          this.lostAtMs = ww, this.marksPassed = as.length
        }
        read(ww, dw, xw, sw, Kw) {
          if (null !== this.lostAtMs) {
            if (null === sw || sw <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (ww <= 0) return null;
          if (this.last = {
              bytes: ww,
              atMs: xw,
              sunShadows: dw
            }, this.peakBytes = Math.max(this.peakBytes, ww), null === this.joinedAtMs || null === sw || xw - sw > 5e3) return null;
          const ow = us(qs(this.joinedAtMs, xw));
          if (ow <= this.marksPassed) return null;
          this.marksPassed = ow;
          const vw = Kw();
          return null !== vw && function(ww, dw) {
            let {
              backend: xw,
              device: sw
            } = ww;
            return "not_ios" !== sw && dw < 1 / ("rust_webgpu" === xw ? As : hs)
          }(vw, this.Jb) ? {
            mib: ks(ww),
            state: this.state(vw, xw, ls)
          } : null
        }
        lossContext(ww, dw) {
          const {
            last: xw
          } = this;
          return {
            lossMemory: null === xw ? "none" : `${ks(xw.bytes)}:${ks(this.peakBytes)}:${Math.max(0,Math.round(dw-xw.atMs))}`,
            ...null === ww ? {} : {
              lossPlay: this.state(ww, dw)
            }
          }
        }
        state(ww, dw) {
          var xw, sw;
          let {
            backend: Kw,
            device: ow,
            reach: vw,
            pixelN: Ow,
            pixels: Ww,
            samples: Sw
          } = ww, Cw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rs;
          const Hw = ww => null === ww ? "none" : String(Math.min(Mw.pb, Cw(qs(ww, dw)))),
            bw = null === vw ? "pack_off" : "pack_on",
            mw = null !== (xw = null === (sw = this.last) || void 0 === sw ? void 0 : sw.sunShadows) && void 0 !== xw ? xw : null,
            Dw = null === mw ? "sun_na" : mw ? "sun_on" : "sun_off";
          return `${Kw}:${bw}:${[(0,Us.l)(vw),Dw,ow,Math.min(99,(0,ps.E)(Ow)),Math.min(99.9,Ww/1e6).toFixed(1),Sw,Hw(this.joinedAtMs),Hw(null===vw?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let Ub = null,
      ib = null,
      ab = !1,
      Ab = Object.assign((ww => (ww[0] !== SW.e.Board && ww[0] !== SW.e.Leaderboard || (ab = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      jb = () => {},
      hb = () => {},
      qb = null,
      ub = null;
    const rb = new class {
      constructor(ww) {
        this.reached = ww, this.next = 1
      }
      observe(ww) {
        if (!(ww < this.next)) {
          for (; this.next <= ww;) this.next *= 2;
          this.reached(ww)
        }
      }
    }((ww => {
      console.warn(`${SC} chunk cancels from the server this session: ${ww}`)
    }));
    let lb = 1,
      kb = null,
      Qb = null,
      Rb = null,
      zb = null,
      eb = null,
      Gb = null,
      Fb = null,
      Zb = null,
      Xb = null,
      Bb = !1,
      Lb = !1,
      gb = 0;
    const wm = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(ww, dw) {
          let {
            activated: xw,
            joining: sw,
            joined: Kw
          } = dw;
          if (null !== xw && xw !== this.join && (this.join = xw, this.marked = 0), null === this.join || (null === sw ? !Kw : sw !== this.join)) return 0;
          const ow = ww & kK & ~this.marked;
          return this.marked |= ow, ow
        }
      },
      dm = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(ww, dw, xw) {
          ww !== this.join && (this.join = ww, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(dw), this.waitingSinceMs = xw ? dw : null
        }
        resumed(ww, dw) {
          this.join === ww && (this.join = dw)
        }
        hidden(ww) {
          this.endStretch(ww)
        }
        endStretch(ww) {
          null !== this.waitingSinceMs && (this.waitedMs += ww - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let xm = null,
      sm = !1,
      Km = null,
      om = null,
      Om = null,
      Wm = null;
    const Sm = new rK.d(new Rs.b),
      Cm = new lK.e(new Rs.b, {
        request: ww => requestAnimationFrame(ww),
        cancel: ww => {
          cancelAnimationFrame(ww)
        }
      }, (() => {
        bm && (document.removeEventListener("visibilitychange", jY), window.removeEventListener("pagehide", hY))
      }));
    let Hm = !1,
      bm = !1,
      mm = "",
      Dm = null;
    const Ym = new class {
      constructor(ww) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ww
      }
      get watching() {
        return null !== this.game
      }
      joined(ww) {
        this.firstSeen ? ww !== this.game && (this.game = null) : null !== ww && (this.firstSeen = !0, this.game = ww)
      }
      frame(ww, dw) {
        const xw = this.game;
        return null === xw ? null : ww === xw ? (this.game = null, null) : function(ww) {
          const dw = Ws.wb.PlayerBound | Ws.xb.PlayerChunk;
          return (ww & dw) === dw
        }(dw) ? (this.game = null, xw) : null
      }
    }(QK.k);
    let tm = null,
      cm = !1,
      Mm = !1;
    const nm = new class {
        constructor(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ex.l;
          this.Mb = ww, this.hidden = dw, this.countdown = null, this.stuckJoins = 0, this.NO = null, this.restoringShown = !1, this.published = null
        }
        join(ww) {
          this.end(), this.countdown = new ex.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ww()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ww;
          null === (ww = this.countdown) || void 0 === ww || ww.stop(), this.countdown = null, this.show(null)
        }
        restoring(ww) {
          this.restoringShown = ww, this.show(this.NO)
        }
        show(ww) {
          this.NO = ww;
          const dw = this.restoringShown ? null : ww;
          dw !== this.published && (this.published = dw, this.Mb(dw))
        }
      }((ww => {
        Ww.m.Mb(Yw.f, ww)
      })),
      Vm = new class {
        constructor(ww) {
          this.Mb = ww, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(ww, dw) {
          this.watched.has(ww) || (this.watched.add(ww), ww.addEventListener("webglcontextlost", (() => {
            dw() && this.deviceLost()
          })), ww.addEventListener("webglcontextrestored", (() => {
            dw() && (this.lossPending = !1)
          })))
        }
        frame(ww, dw, xw) {
          (0, Vx.e)(ww) && (this.lossPending = !1);
          const sw = xw - this.lastFrameMs;
          this.lastFrameMs = xw, this.lossPending && dw && (0, Vx.i)(ww) ? (null === this.undrawnSinceMs || sw > 1e3) && (this.undrawnSinceMs = xw) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && xw - this.undrawnSinceMs >= 2e3)
        }
        hold(ww) {
          this.held = ww, this.show(ww || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(ww) {
          ww !== this.shown && (this.shown = ww, this.Mb(ww))
        }
      }((ww => {
        Ww.m.Mb(Yw.n, ww), nm.restoring(ww)
      }));
    ix.b.setGameInView(GY);
    const Im = new class {
        constructor(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = ww, this.now = dw, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ww, dw) {
          this.watched.has(ww) || (this.watched.add(ww), ww.addEventListener("webglcontextlost", (() => {
            dw() && this.contextLost()
          })), ww.addEventListener("webglcontextrestored", (() => {
            dw() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ww, dw) {
          (0, Vx.i)(ww) && dw && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ww) {
          const dw = this.lastRestore;
          return null !== dw && ww - dw.atMs < 3e4 ? dw : null
        }
        contextRestored() {
          const ww = this.take();
          if (null === ww) this.lastRestore = null;
          else {
            var dw, xw;
            const sw = this.unheldRestore(ww.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (dw = null === sw || void 0 === sw ? void 0 : sw.firstLostAtMs) && void 0 !== dw ? dw : ww.lostAtMs,
              asked: null !== (xw = null === sw || void 0 === sw ? void 0 : sw.asked) && void 0 !== xw && xw || ww.asked
            };
            const Kw = ww.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${Kw}_${ww.delay}`, `WebGL2 context restored (${Kw}, wasm${(0,Px.k)()})`)
          }
        }
        gaveUp() {
          const ww = this.take();
          if (null !== ww) {
            var dw;
            const xw = this.unheldRestore(ww.lostAtMs),
              sw = null === xw ? ww.delay : (0, Nx.j)(this.now() - xw.firstLostAtMs),
              Kw = ww.asked || null !== (dw = null === xw || void 0 === xw ? void 0 : xw.asked) && void 0 !== dw && dw ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${Kw}_${sw}`, `WebGL2 context not restored: rejoining (wasm${(0,Px.k)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const ww = this.lostAtMs;
          return null === ww ? null : (this.lostAtMs = null, {
            lostAtMs: ww,
            delay: (0, Nx.j)(this.now() - ww),
            asked: this.asked
          })
        }
      }(DK.reportRenderRecovery),
      Nm = new class {
        constructor(ww) {
          var dw, xw, sw, Kw;
          this.deps = ww, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (dw = ww.storage) && void 0 !== dw ? dw : ew.n, this.now = null !== (xw = ww.now) && void 0 !== xw ? xw : performance.now.bind(performance), this.wallNow = null !== (sw = ww.wallNow) && void 0 !== sw ? sw : Date.now, this.setTimer = null !== (Kw = ww.setTimer) && void 0 !== Kw ? Kw : (ww, dw) => {
            setTimeout(ww, dw)
          }
        }
        watch(ww, dw) {
          this.watched.has(ww) || (this.watched.add(ww), ww.addEventListener("webglcontextlost", (() => {
            dw() && this.lost()
          })), ww.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ww = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ww, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ww, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ww = this.now(),
            dw = ++this.generation;
          this.setTimer((() => {
            dw === this.generation && this.end("restored", ww)
          }), 3e4)
        }
        reload(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (dw ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ww();
          this.heldReload = ww, this.deps.hold(!0);
          const xw = ++this.generation,
            sw = () => this.lastLostAtMs + tx.c + 5e3,
            Kw = () => {
              this.setTimer(ow, Math.max(0, Math.min(5e3, sw() - this.now())))
            },
            ow = () => {
              xw === this.generation && (this.deps.probe() ? this.release("cleared_reload", ww) : this.now() >= sw() ? this.release("gave_up", ww) : Kw())
            };
          Kw()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const dw = (0, Tx.d)(this.storage);
          null !== dw && this.writeMarker(ww ? {
            lostAt: dw.lostAt
          } : {
            ...dw,
            leftAt: this.wallNow()
          })
        }
        release(ww, dw) {
          this.end(ww), dw()
        }
        end(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const xw = this.firstLostAtMs;
          if (this.clear(), null !== xw) {
            const {
              code: sw,
              message: Kw
            } = (0, Tx.l)(ww, dw - xw);
            this.deps.report(sw, Kw)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Tx.c)
        }
        writeMarker(ww) {
          this.storage.setItem(Tx.c, ww)
        }
      }({
        report: DK.reportRenderRecovery,
        probe: () => Ux("rust_webgl1" === (0, PO.P)()),
        hold: ww => {
          Vm.hold(ww)
        }
      });
    let Pm = !1,
      ym = !0,
      Em = null,
      fm = null,
      Jm = 0,
      pm = !1,
      Tm = !1,
      Um = null,
      im = null,
      am = null,
      Am = !1,
      jm = null,
      hm = 0;

    function qm() {
      if (null === kb) return null;
      const {
        canvas: ww,
        element: dw,
        backend: xw
      } = kb, sw = {
        canvas: dw,
        renderer: gx.c[xw]
      };
      return ww === dw ? sw : {
        ...sw,
        contextEvents: ww,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ww
      }
    }

    function um() {
      return jC ??= Promise.all([xw.e(227), xw.e(106), xw.e(122), xw.e(308), xw.e(152), xw.e(291), xw.e(123), xw.e(316), xw.e(312), xw.e(113), xw.e(290), xw.e(60), xw.e(205), xw.e(349), xw.e(311), xw.e(85)]).then((() => xw(55089))).then((ww => (AC = ww, Object.assign(globalThis, {
        bloxdPreviewPage: ww.pagePreviews()
      }), ww)), (ww => {
        throw jC = null, ww
      })), jC
    }

    function rm() {
      return aC ??= xw.e(83).then((() => xw(55919))).catch((ww => {
        throw aC = null, new dd.c(ww)
      })), aC
    }
    class lm {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ww) {
        return null !== this.host ? ww(this.host) : um().then((dw => (this.host ??= new dw.WasmPreviewHost(dw.pagePreviews()), ww(this.host))))
      }
      openMob(ww) {
        return this.open((dw => dw.openMob(ww)))
      }
      openPet(ww) {
        return this.open((dw => dw.openPet(ww)))
      }
      openMobLineup(ww) {
        return this.open((dw => dw.openMobLineup(ww)))
      }
      openCharacter(ww, dw) {
        return this.open((xw => xw.openCharacter(ww, dw)))
      }
    }

    function km() {
      iC || (iC = !0, HO.e.setHost(new lm), (0, MK.m)(), KO.c.setFollower(sY), Object.assign(globalThis, {
        bloxdPreviews: HO.e
      }))
    }

    function Qm() {
      um().then((ww => {
        ww.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Rm() {
      let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (UC) return;
      UC = !0, Pm = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), ym = !Pm, console.info(`${SC} starting`), Pm && !(0, zs.g)(window.location.pathname) || aY(), TC || (TC = !0, (0, Yw.Gb)(new Xx(tD, yD, qm)), (0, mw.s)(new Bx), (0, Yw.Eb)(new Lx((() => performance.now() - JH))), (0, Yw.xb)()), Pm && Ww.m.subscribe("appManagerUpdated|gameState", YD), km(), (0, DK.setCrashScreen)(gY), (0, Gv.p)(), (0, bx.l)();
      let dw = null;
      try {
        dw = oC("rn0mzhj6f7c", (() => {
          var ww, dw;
          return null !== (ww = null === (dw = BC) || void 0 === dw ? void 0 : dw.ws) && void 0 !== ww ? ww : null
        }), ww, "phrgqyitjf")
      } catch (sw) {
        console.error(`${SC} probes`, sw)
      }
      const xw = function() {
        const ww = (0, Pv.o)(),
          dw = (0, Pv.g)();
        let xw = !1;
        return sw => {
          ww && !xw && (xw = !0, (0, DK.reportStaleBuildReload)(ww, dw, sw))
        }
      }();
      oY(), Pm || function() {
        const ww = function(ww) {
          var dw;
          const xw = new URLSearchParams(ww),
            sw = xw.get("game");
          return sw ? {
            game: sw,
            lobby: null !== (dw = xw.get("lobby")) && void 0 !== dw ? dw : null
          } : null
        }(window.location.search);
        if (ww) return (0, ld.m)(ww.game) && oY().request(), void Fm(ww.game, ww.lobby);
        const dw = new URLSearchParams(window.location.search).get("ws");
        if (!dw) return;
        GC.then((ww => {
          ww && async function(ww, dw) {
            try {
              await (0, dd.m)(ww), xb = TD(new WebSocket(dw)), null !== xb && oO.c.setGame(null), em()
            } catch (sw) {
              console.error(`${SC} ?ws=${dw} did not attach`, sw)
            }
          }(ww, dw)
        }))
      }(), Um = dw, zm(dw, xw)
    }

    function zm(ww, dw) {
      (async function(ww) {
        var dw, sw, Kw, ow, vw, Ow;
        hm > 0 && (Uw = hm, iw = performance.now(), yw = null, Ew = null, Jw = "previews", pw = null, Tw = !1, (0, DK.setCrashCoreRecycles)(hm));
        if ("undefined" === typeof WebAssembly) return eD("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const Sw = (0, PO.lb)();
        let Cw = await (0, PO.db)();
        const Hw = FD(Cw) ? ZD(Cw, Sw) : null,
          bw = null === Hw ? null : (0, iO.d)(Hw.saysBlocked, Date.now());
        if (null !== Hw && null !== bw) {
          const ww = await async function(ww, dw, xw) {
            const {
              detail: sw,
              details: Kw,
              facts: ow
            } = ww;
            let vw = ww,
              Ow = ww;
            const Ww = "blockLeft" === dw ? `${sw}; again` : sw;
            console.warn(`${SC} ${Ww}: waiting for a WebGL context`);
            const Sw = performance.now(),
              Cw = await async function(ww) {
                let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fO,
                  xw = 0,
                  sw = !1,
                  Kw = !1,
                  ow = null,
                  vw = () => {};
                const Ow = () => {
                    var ww;
                    null === (ww = ow) || void 0 === ww || ww.abort(), ow = null
                  },
                  Ww = () => {
                    const dw = new AbortController;
                    ow = dw, ww.showScreen(dw.signal, Kw).then((ww => {
                      dw.signal.aborted || (ow === dw && (ow = null), sw ||= !ww, Kw = !0, vw())
                    }))
                  };
                let Sw = 0;
                try {
                  for (; Sw < dw.length;) {
                    var Cw, Hw, bw;
                    const Kw = null !== (Cw = null === (Hw = ww.timeLeftMs) || void 0 === Hw ? void 0 : Hw.call(ww)) && void 0 !== Cw ? Cw : 1 / 0;
                    if (Kw <= 0) break;
                    null === ow && Ww();
                    const mw = new AbortController;
                    if (vw = () => {
                        mw.abort()
                      }, await ww.sleep(Math.min(dw[Sw], Kw), mw.signal), sw) return {
                      picked: null,
                      tries: xw,
                      gaveUp: !1
                    };
                    mw.signal.aborted || Sw++, xw++;
                    const Dw = await ww.repick();
                    if (sw) return {
                      picked: null,
                      tries: xw,
                      gaveUp: !1
                    };
                    if (null !== Dw) return {
                      picked: Dw,
                      tries: xw,
                      gaveUp: !1
                    };
                    null !== (bw = ww.screenOutdated) && void 0 !== bw && bw.call(ww) && Ow()
                  }
                  return {
                    picked: null,
                    tries: xw,
                    gaveUp: !0
                  }
                } finally {
                  Ow()
                }
              }({
                sleep: (ww, dw) => (0, Sx.e)(ww, dw).catch((() => {})),
                timeLeftMs: "blockLeft" === dw ? () => (0, iO.h)(Date.now()) : void 0,
                repick: async () => {
                  const ww = await (0, PO.ob)();
                  if (!FD(ww)) return {
                    QD: ww
                  };
                  const dw = ZD(ww, xw);
                  return dw.saysOff && !vw.saysOff && (vw = dw), null
                },
                screenOutdated: () => Ow !== vw,
                showScreen: (ww, dw) => {
                  Ow = vw;
                  const xw = (0, fd.p)("blockedAfterLoss" === vw.decline ? "graphicsLost" : "noContext", (0, JO.c)(), {
                    stillNone: dw,
                    keepsTrying: !vw.saysOff,
                    framed: (0, Gs.b)()
                  });
                  return (0, DK.reportNoGraphicsScreen)(xw, "waiting"), qd({
                    ...xw,
                    cancel: Pm ? xw.cancel : null
                  }, ww)
                }
              }), Hw = String(Math.round(performance.now() - Sw));
            if (null === Cw.picked) {
              const ww = Cw.gaveUp ? "waited" : "left";
              return (0, DK.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: Cw.tries,
                detail: `${Ww}; ${ww}`,
                details: {
                  ...Kw,
                  waitedMs: Hw
                },
                facts: ow
              }), Cw.gaveUp ? {
                gaveUp: vw
              } : ((0, md.f)("/"), null)
            }
            const {
              QD: bw
            } = Cw.picked;
            if (!(0, Is.s)(bw)) {
              var mw;
              const ww = null !== (mw = null === bw || void 0 === bw ? void 0 : bw.backend) && void 0 !== mw ? mw : "none";
              (0, DK.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: Cw.tries,
                detail: Ww,
                details: {
                  ...Kw,
                  backend: ww,
                  waitedMs: Hw
                },
                facts: ow
              }), null !== bw && (0, PO.ib)(bw.backend)
            }
            return Cw.picked
          }(Hw, bw, Sw);
          if (null === ww) return null;
          if ("gaveUp" in ww) return (0, DK.setCrashBackend)("unsupported"), eD("browser", {
            ...ww.gaveUp,
            details: {
              ...ww.gaveUp.details,
              afterWait: "true"
            }
          }, !0), null;
          Cw = ww.QD
        }
        const mw = await async function(ww, dw) {
          const xw = (0, Is.s)(ww) ? ZD(ww, dw) : null;
          if (null === xw || void 0 === xw || !xw.retries) return ww;
          console.warn(`${SC} ${xw.detail}: picking again in ${GD} ms`), await new Promise((ww => {
            setTimeout(ww, GD)
          }));
          const sw = await (0, PO.ob)();
          if (!(0, Is.s)(sw)) {
            var Kw;
            (0, DK.reportNoBackendRetry)("reprobed", xw.decline, xw.detail, {
              ...xw.details,
              backend: null !== (Kw = null === sw || void 0 === sw ? void 0 : sw.backend) && void 0 !== Kw ? Kw : "none"
            }, xw.facts), null !== sw && (0, PO.ib)(sw.backend)
          }
          return sw
        }(Cw, Sw);
        if ((0, DK.setCrashBackend)((0, Is.s)(mw) ? "unsupported" : null !== (dw = null === mw || void 0 === mw ? void 0 : mw.backend) && void 0 !== dw ? dw : "none"), (0, Is.s)(mw)) return function(ww) {
          const {
            decline: dw,
            detail: xw,
            details: sw,
            facts: Kw,
            retries: ow
          } = ww;
          if (ow && (0, Ld.h)()) return (0, DK.reportNoBackendRetry)("reload", dw, xw, sw, Kw), void LD(`${xw}, again after ${GD} ms`);
          eD("browser", ow ? {
            ...ww,
            details: {
              ...sw,
              afterReload: String(Ld.z)
            }
          } : ww)
        }(ZD(mw, Sw)), null;
        if ((0, co.m)("render")) try {
          const {
            startRenderDebug: ww
          } = await Promise.all([xw.e(106), xw.e(67)]).then((() => xw(8227)));
          ww(mw)
        } catch (Bd) {
          console.warn("The render debug topic didn't load", Bd)
        }
        if ((0, co.m)("renderlite")) try {
          const {
            startRenderLite: ww
          } = await Promise.all([xw.e(347), xw.e(68)]).then((() => xw(55931)));
          zb = ww(mw)
        } catch (Bd) {
          console.warn("The renderlite debug topic didn't load", Bd)
        }
        if ((0, co.m)("stall")) try {
          const {
            startStallDebug: ww
          } = await xw.e(77).then((() => xw(55935)));
          eb = ww()
        } catch (Bd) {
          console.warn("The stall debug topic didn't load", Bd)
        }
        if ((0, co.m)("spawn")) try {
          const {
            SpawnDebug: ww
          } = await xw.e(76).then((() => xw(55937)));
          Gb = new ww({
            position: mY,
            chunkLoaded: (ww, dw, xw) => {
              var sw, Kw;
              return null !== (sw = null === (Kw = (0, dd.i)()) || void 0 === Kw ? void 0 : Kw.chunks.isLoaded(ww, dw, xw)) && void 0 !== sw && sw
            }
          })
        } catch (Bd) {
          console.warn("The spawn debug topic didn't load", Bd)
        }
        if ((0, co.m)("playercount")) try {
          const {
            startPlayerCountDebug: ww
          } = await Promise.all([xw.e(348), xw.e(66)]).then((() => xw(55939)));
          ww()
        } catch (Bd) {
          console.warn("The playercount debug topic didn't load", Bd)
        }
        if ((0, co.m)("renderprobe")) try {
          const {
            startRenderProbe: ww
          } = await xw.e(69).then((() => xw(55948)));
          ww(mw)
        } catch (Bd) {
          console.warn("The renderprobe debug topic didn't load", Bd)
        }
        if ("webgl" === (null === mw || void 0 === mw ? void 0 : mw.backend) && Pm && "address" !== Ld.p.reason) {
          const ww = (0, Vv.b)(mw);
          null !== ww && (0, gd.k)(ww)
        }
        const Dw = null !== (sw = null === mw || void 0 === mw ? void 0 : mw.backend) && void 0 !== sw ? sw : null;
        pb.adapter = null !== (Kw = null === mw || void 0 === mw ? void 0 : mw.adapter) && void 0 !== Kw ? Kw : null, pb.boundAtMs = null, AH = null, pb.indirectHangs = null, pb.restoresSkipped = null;
        const tw = !(0, Is.Cb)();
        Ub = ww => {
          cY(ww, Os.rd.WEBGPU, Jx.d.losses, Os.rd.LOST, tw, Dw)
        }, null === mw || (0, Is.F)(mw.reason) || console.info(`${SC} drawing with ${mw.backend}: ${mw.reason}`);
        const Mw = (0, PO.M)();
        Aw("previews"), FC(!0), (0, dd.x)((ww => {
          try {
            null !== Dw && (qb = ww.startSkyFeed, dY(), function(ww) {
              var dw, xw;
              Ab = ww.rasterText, Kb = ww.setTextLocalPlayer, ob = ww.reloadTextImages, ww.setTextLocalPlayer(null !== (dw = null === (xw = sb) || void 0 === xw ? void 0 : xw.info.playerDbId) && void 0 !== dw ? dw : null), jb = ww.drainTextRerasters, hb = ww.loadTextIcons, ww.warmText((() => Bb)), ww.textChanged(ab), Bb && setTimeout(hb, 0)
            }(ww), ub = ww.startShellAnalytics, HY())
          } finally {
            Tm || (Fb = ww.followMenuPrefs({
              setSoundPrefs: fD,
              setEnvPrefs: JD,
              setUiPrefs: ED,
              setLookPrefs: pD
            }), Zb = ww.watchTouchWalkKeys(dd.i))
          }
        })), (0, dd.o)(lC).catch((ww => {
          console.warn(`${SC} the game code did not load: a join asks again`, ww)
        }));
        const nw = (0, PO.p)(mw);
        nw.catch((() => {}));
        const Vw = "webgl" === Dw ? (0, LO.k)() : null;
        null !== Vw && (0, LO.e)(Vw).catch((ww => {
          console.warn(`${SC} WebGL2's ${Vw} look did not download: a join asks again`, ww)
        }));
        let Iw, Nw, Pw, fw = null;
        "loading" === (0, Qd.v)() && (hw(), Aw("load"));
        try {
          const ww = null === Dw ? null : await (await um()).pagePreviews().beginSession();
          var aw, qw;
          if (Iw = function(ww) {
              const dw = null !== ww && void 0 !== ww ? ww : document.createElement("canvas");
              dw.id = "wasm-game-canvas", (0, QO.k)();
              const xw = (0, Zx.f)(),
                sw = (0, Zx.g)(xw);
              dw.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, ps.i)(dw, sw), (0, Zx.e)(dw, xw), dw.width = sw.bufferWidth, dw.height = sw.bufferHeight;
              const Kw = document.createElement("div");
              return Kw.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Kw.append(dw), cD(Kw, ym), Em = Kw, document.body.append(Kw), dw
            }(ww), ({
              surface: Nw,
              mid: fw
            } = ho(Iw, (0, JK.c)(), "webgl" === Dw, null === ww && null === (0, PO.X)())), null !== Dw)(0, JK.i)(null !== (aw = null === (qw = fw) || void 0 === qw ? void 0 : qw.outcome) && void 0 !== aw ? aw : null);
          fm = {
              surface: Nw,
              backend: Dw
            }, Im.watch(Nw, GY), Nm.watch(Nw, GY), ix.b.watch(Nw, PO.P),
            function(ww) {
              if (Ot.has(ww)) return;
              Ot.add(ww), ww.addEventListener("webglcontextlost", (() => {
                var dw;
                if (!ot(ww)) return;
                const xw = null !== BH && kY(),
                  sw = null === (dw = window.bloxdRenderDebug) || void 0 === dw ? void 0 : dw.vaos;
                setTimeout((() => {
                  var ww, dw, Kw, ow;
                  null === (ww = zb) || void 0 === ww || ww.glContextLost(xw, sw, null !== (dw = null !== (Kw = Kt()) && void 0 !== Kw ? Kw : null === (ow = st()) || void 0 === ow ? void 0 : ow.horizontal) && void 0 !== dw ? dw : null)
                }), 0)
              }))
            }(Nw), Nw.addEventListener("webglcontextrestored", vt);
          const dw = Nw;
          Vm.watch(Nw, (() => ot(dw)))
        } catch (dx) {
          return rw("fetch"), await yt({
            site: DC,
            error: dx
          }, (() => {
            (0, DK.showUnsupported)((0, fd.x)("fetch"), uW.g.fetch, `the previews did not load: ${String(dx)}`)
          })), null
        }
        hw(), Aw("loading" === (0, Qd.v)() ? "load" : "build");
        try {
          Pw = await nw
        } catch (dx) {
          return rw("fetch"), await yt({
            site: DC,
            error: dx
          }, (() => {
            (0, DK.showUnsupported)((0, fd.x)("fetch"), uW.g.fetch, `the ${null!==Dw&&void 0!==Dw?Dw:"client"} build did not load: ${String(dx)}`)
          })), null
        }
        const uw = (0, PO.k)(),
          lw = !uw && !0 !== ew.n.getItem(CC),
          kw = !uw && "loading" === (0, Qd.v)();
        Aw("load"), await (0, yO.c)(Pw, {
          reloadFailedDownload: lw
        }), kw && !(0, Qd.I)() && await (0, yO.c)(Pw, {
          reloadFailedDownload: lw
        });
        let Qw = !1,
          zw = !1;
        const Gw = (0, Qd.l)();
        if (!(0, Qd.I)() && ("compile" === Gw || "instantiate" === Gw) && (0, Qd.D)()) {
          const ww = (0, Qd.e)();
          console.warn(`${SC} the wasm client did not ${Gw} here (${ww}): loading it again`);
          const dw = await async function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EO,
              xw = !1,
              sw = 0;
            for (const Kw of dw) {
              if (!ww.retryable()) break;
              if (ww.outOfMemory() && (xw = !0, "spent" === ww.stepDownMemory())) return {
                recovered: !1,
                tries: sw,
                outOfMemory: xw,
                spent: !0
              };
              if (await ww.sleep(Kw), sw++, await ww.retry()) return {
                recovered: !0,
                tries: sw,
                outOfMemory: xw,
                spent: !1
              }
            }
            return xw ||= ww.outOfMemory(), {
              recovered: !1,
              tries: sw,
              outOfMemory: xw,
              spent: !1
            }
          }({
            sleep: ww => (0, Sx.e)(ww),
            outOfMemory: () => (0, Cs.c)((0, Qd.i)()),
            retryable: Qd.D,
            stepDownMemory: () => "instantiate" !== (0, Qd.l)() || !gD() || (0, CK.o)() ? "none" : "halve" === (0, CK.l)() ? "halved" : "spent",
            retry: yO.g
          });
          Qw = dw.outOfMemory, zw = dw.spent;
          const {
            tries: xw,
            recovered: sw
          } = dw, Kw = sw ? ww : (0, Qd.e)();
          (0, DK.reportLoadRecovery)({
            step: "load",
            stage: Gw,
            oom: Qw,
            outcome: sw ? "recovered" : "gaveUp",
            tries: xw,
            detail: Kw
          })
        }
        yw ??= performance.now();
        const Fw = kC;
        if (!(0, Qd.I)()) {
          (0, Qd.E)() && "compile" !== Gw && "instantiate" !== Gw && ew.n.setItem(CC, !0);
          const ww = (0, Qd.l)();
          if (rw("instantiate" === ww || null === ww ? `instantiate_${jw((0,Qd.i)())}` : ww), "call" === ww) LY({
            site: Qs.p,
            error: (0, Qd.i)(),
            header: null
          }, Fw);
          else {
            const dw = null !== ww && void 0 !== ww ? ww : "instantiate",
              xw = () => {
                (0, DK.showUnsupported)((0, fd.x)(dw), uW.g[dw], (0, Qd.e)())
              },
              sw = "compile" === Gw || "instantiate" === Gw ? Gw : ww;
            if ("compile" === sw || "instantiate" === sw) {
              const ww = Qw || (0, Cs.c)((0, Qd.i)());
              if (Pm && (ww && gD() ? !zw && "spent" !== (0, CK.l)(Date.now(), !0) : (0, Ld.h)())) {
                const dw = (0, Qd.e)();
                return (0, DK.reportLoadReload)((0, fd.x)(sw), uW.g[sw], dw), LD(`the wasm client ${ww?"ran out of memory to":"did not"} ${sw} here (${dw})`), null
              }(0, DK.showUnsupported)(ww ? "memory" : (0, fd.x)(sw), uW.g[sw], (0, Qd.e)())
            } else if ("fetch" === dw) {
              const ww = [Pw.url().href, Xd.e.url().href];
              await yt({
                site: DC,
                error: (0, Qd.e)(),
                urls: ww
              }, (() => {
                xw()
              }))
            } else xw()
          }
          return null
        }
        0 === hm && (0, zd.K)(Pw.url()) && (0, DK.reportUnstreamedCoreLoad)();
        const Zw = (0, Qd.w)();
        let Xw, Bw = Fw;
        Aw("core");
        try {
          Bw = {
            ...Fw,
            wasm: Zw.bm()
          };
          const {
            tD: ww
          } = Pw.bindings, dw = ww.lG();
          if (dw !== Os.Q) return rw("core_other"), LY({
            site: Qs.b,
            error: `core ABI ${dw}, page ABI ${Os.Q}`,
            header: null
          }, Bw), null;
          const [xw, sw] = (0, Os.Ye)();
          Xw = new ww(xw, sw), im = Xw
        } catch (dx) {
          return rw(`core_${jw(dx)}`), LY({
            site: Qs.b,
            error: dx,
            header: null
          }, Bw), null
        }
        rw("ok"), kC = Bw, QC = Pw.bindings;
        const Lw = new Qs.d(Xw, Qd.p, {
          onCrash: ww => {
            var dw;
            null === (dw = zb) || void 0 === dw || dw.crashed(ww),
              function(ww, dw, xw, sw) {
                if ("webgpu" !== dw || (0, PO.f)()) return !1;
                const Kw = (0, Is.Ib)(ww.site, ww.error);
                if (null === Kw) return !1;
                if (null !== (0, Is.wb)(Kw, sw, (0, ys.b)(ww.error))) return (0, DK.countRenderLost)(Kw, ww.error, pb), !1;
                return tx.E.reloaded(null, !1), (0, DK.reportRenderReload)("webgpu", "start_failed" === Kw ? 0 : 1, xw, {
                  cause: Kw,
                  error: ww.error,
                  context: pb,
                  session: St(null),
                  hiddenRestores: Jx.d.restored
                }), MY(), !0
              }(ww, Dw, Bw, tw) || LY(ww, Bw)
          },
          onNetEvent: tY,
          onReconnectGrace: QD,
          onJoinPreloadEnded: kD,
          onCoreErrors: (ww, dw) => {
            var xw, sw;
            let Kw, ow, vw = 0;
            if (void 0 !== ww.find((ww => {
                let {
                  code: dw
                } = ww;
                return dw === Os.Y.RenderDeviceLost
              })) && ((0, PO.C)(), (0, cx.e)(), (0, Zd.p)((0, tx.j)((0, Dx.h)())), Vm.deviceLost(), ow = Tb.lossContext(Wt(Dw), performance.now()), Tb.lost(performance.now()), "webgpu" === Dw)) {
              const ww = (0, ys.e)(ib);
              ow = {
                ...ow,
                ...Es({
                  lost: ww,
                  nowMs: performance.now(),
                  drewAtMs: AH,
                  visibilityChangedAtMs: (0, Dx.f)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(aH) ? aH : null
                })
              }, tx.E.lost(), vw = Jx.d.lost(QC, null === ww || void 0 === ww ? void 0 : ww.message) ? Jx.d.restored : 0, Kw = vw > 0 ? `hiddenRestore${vw}` : void 0
            }
            null === (xw = zb) || void 0 === xw || xw.coreErrors(ww);
            const Ow = () => {
              (0, DK.reportCoreErrors)(ww, dw, Bw, ((ww, dw) => {
                var xw, sw, Kw;
                return ww === Os.Y.EnvUnknownSky ? (0, DK.unknownSkyWords)(wx.c.get("skyBox")) : ww === Os.Y.RenderDeviceLost ? (0, DK.deviceLossWords)(dw, pb.boundAtMs, performance.now(), vw, (0, Zd.l)()) : ww === Os.Y.PresentationStateFull ? (0, vO.c)(dw) : (0, zx.I)(null === (xw = ib) || void 0 === xw ? void 0 : xw.QG(ww, dw), null !== (sw = null === (Kw = nH) || void 0 === Kw ? void 0 : Kw.implInJoinedGame()) && void 0 !== sw ? sw : null)
              }), Kw, ow)
            };
            ww.some((ww => {
              let {
                code: dw
              } = ww;
              return dw === Os.Y.EnvUnknownSky
            })) ? queueMicrotask(Ow) : Ow(), null === (sw = nH) || void 0 === sw || sw.coreErrors(ww)
          },
          onRenderReload: (ww, dw, xw) => {
            cY(Lw, ww, dw, xw, tw, Dw)
          },
          onEnvEvent: ww => {
            var dw;
            ww.kind === Os.nb.SkyImages ? null === (dw = DH) || void 0 === dw || dw.onEvent(ww.payload) : ww.kind === Os.nb.EnvLighting && (YH = 1 === ww.payload[0])
          },
          onImages: ww => {
            var dw;
            null === (dw = tH) || void 0 === dw || dw.onEvent(ww)
          },
          onModelRequest: ww => {
            var dw;
            null === (dw = HH) || void 0 === dw || dw.request(ww)
          },
          onModelTaken: (ww, dw) => {
            var xw;
            null === (xw = HH) || void 0 === xw || xw.taken(ww, dw)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ww, dw) {
                const xw = rC;
                if (null === xw || ww.isStopped) return;
                xw.restore((ww => {
                  (0, DK.reportTerrainTextureFailure)(ww, dw)
                })).then((dw => {
                  !1 !== dw || ww.isStopped ? !0 === dw && console.info(`${SC} terrain textures handed over again after the renderer lost them`) : console.warn(`${SC} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Lw, Bw)
            }))
          },
          onKeepAlive: ww => {
            const dw = null === BH ? void 0 : LH.get(BH);
            void 0 !== dw && Uv(dw, ww)
          },
          onSends: () => {
            ! function(ww) {
              const dw = performance.now();
              if (ww.forEachNetOut(zY), lY(ww), (0, Qs.H)(ww, {
                  worldgen: gC,
                  mesh: sH
                }), null !== Qb) try {
                Qb.sendsWent(ww, dw, performance.now())
              } catch (dx) {
                YY(dx)
              }
            }(Lw)
          }
        }, "webgpu" === Dw);
        if (hC = Lw, null === (ow = Gx.wasmNetReady) || void 0 === ow || ow.call(Gx, (() => Lw.isStopped ? 0 : Lw.netKeptFrames)), null !== ww) {
          Lw.setAntiCheatProbes(dC(Qd.p, ww.checks)), ww.watchHeld(sC.CoreFrame, (() => Lw.frame)), ww.watchHeld(sC.GlueFrame, (() => Xw.frame));
          const dw = function(ww, dw) {
            const xw = new xC(dw);
            let sw = !1;
            xw.rb(ww.rb());
            const Kw = (0, pv.X)((() => {
              xw.rb(ww.rb())
            }), KC);
            let ow = 6 * (0, pv.P)() | 0;
            const vw = () => {
              ++ow < 6 || (ow = 0, ww.checks.stackCheck() && (sw = !0))
            };
            (0, tS.k)(vw);
            const Ow = () => {
              const dw = ww.checkPadCall();
              0 !== dw && xw.setFlags(dw)
            };
            return (0, YS.g)(Ow), {
              onSend: vw,
              beforeFrame: () => {
                sw && xw.originStackHit() && (sw = !1)
              },
              onEvent: dw => {
                const sw = ww.checkEvent(dw);
                xw.value(Os.B.ProbeUsedProp, ww.usedProp()), 0 !== sw && xw.setFlags(sw)
              },
              stop: () => {
                (0, pv.$)(Kw), (0, tS.g)(vw), (0, YS.c)(Ow)
              }
            }
          }(ww, ((ww, dw, xw) => {
            let sw = !1;
            return Yt(Lw, (() => {
              sw = Lw.rings.input.writeRecord(Os.Rb.AntiCheat, ww, dw, xw, 0)
            })), sw
          }));
          Lw.isStopped ? dw.stop() : SH = dw
        }
        JC = (ww, dw, xw) => Lw.rings.cmd.writeCmd(ww, dw, xw), pC = ww => Lw.rings.cmd.growForCmd(ww), QH = !1, dY(), (0, dd.B)(Lw, {
          core: Xw,
          memory: Qd.p,
          staleOr: (ww, dw, xw, sw) => yt({
            site: ww,
            error: dw
          }, xw, sw),
          reportReplayFault: (ww, dw) => {
            (0, DK.reportReplayFault)(ww, dw, kC)
          },
          reportCameraFault: ww => {
            (0, DK.reportCameraDirectorFault)(ww, kC)
          },
          audio: lC,
          options: wx.c,
          onNetEvent: tY,
          sessionInfo: ww => {
            var dw;
            return (null === (dw = sb) || void 0 === dw ? void 0 : dw.conn) === ww ? sb.info : null
          },
          onEventOverflow: mD,
          replayShaderPack: ww => {
            var dw;
            null === (dw = nH) || void 0 === dw || dw.replay(ww)
          },
          hasPackModel: ww => {
            var dw, xw;
            return null !== (null !== (dw = null === (xw = xY()) || void 0 === xw ? void 0 : xw.modelUrl(ww)) && void 0 !== dw ? dw : null)
          },
          connectionSuspended: () => {
            var ww, dw;
            return null !== (ww = null === (dw = Ob) || void 0 === dw ? void 0 : dw.resume.isResuming()) && void 0 !== ww && ww
          },
          beforeWrite: () => (!qH && Lw.rings.net.cursor > 0 && NY(Lw, !1, "all"), !Lw.isStopped),
          beforeOp: () => (!qH && Lw.netWrittenSinceFrame > 0 && NY(Lw, !1, "budget"), !Lw.isStopped)
        }), (0, Fx.L)({
          lockPointer: () => {
            if (!zo(Iw)) return !1;
            try {
              Promise.resolve(Iw.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Ed.b)()
          },
          leaveGame: () => {
            bD()
          },
          canvas: () => Iw
        }), CH = (0, Fx.z)((() => {
          var ww;
          const dw = (0, dd.i)();
          null === (ww = (0, dd.w)()) || void 0 === ww || ww.followCursorAim(!0 === (null === dw || void 0 === dw ? void 0 : dw.isSessionLive) ? dw : null)
        })), FH && Lw.setUiPrefs(FH);
        ZH && Lw.setEnvPrefs(ZH);
        XH && Lw.setLookPrefs(XH);
        const gw = rO ? lO(rO.preventMovement) : null;
        gw && PD(gw);
        const wd = (0, CK.i)(),
          xd = (0, CK.f)(Lw, wd);
        OH = wd.basis, (0, hK.f)((0, nK.b)(null === xd ? null : (0, SK.t)(xd), (0, nK.j)())), vH = xd;
        const sd = Gd();
        let Kd = 1 / 0,
          od = !0,
          vd = wd.shedFootprintBytes;
        const Od = new ev.b(sd, (() => Xw.RD()), (ww => {
          Lw.crash(Qs.j, ww)
        }));
        KH = Od, oH = Od, (0, IK.n)(bt), null !== xd && Od.setCeiling(Math.min((0, ev.h)(xd), Kd, (0, CK.j)()));
        if (od) {
          Od.setShed((ww => {
            const dw = Lw.shedMemory("joinReserve" !== ww && "gcPressure" !== ww);
            return null !== dw && (null === vH || dw < vH) && (vH = dw, (0, hK.f)((0, nK.b)((0, SK.t)(dw), (0, nK.j)()))), dw
          }), ((ww, dw, xw) => {
            1 === dw ? (0, DK.reportMemoryShed)(ww, xw, kC) : console.warn(`${SC} wasm memory: shed again (${ww}): shed ${dw}`, xw.wasmMemoryShed)
          }), (() => Lw.addDistanceInUse())), Od.setShedUntilBallast();
          const ww = (0, Is.bb)(Zw),
            dw = new CW.c(vd, {
              storedChunks: () => Xw.SF(),
              gpuBytes: () => {
                var dw;
                (0, NO.c)(ww);
                const xw = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.hG()) && void 0 !== dw ? dw : 0;
                return function(ww, dw, xw) {
                  const sw = Tb.read(xw, ww.sunShadowsHeld(), performance.now(), AH, (() => Wt(dw)));
                  null !== sw && (0, Yw.D)(sw)
                }(Lw, Dw, xw), xw
              },
              jsHeapBytes: CW.k,
              jsHeapFloorBytes: (0, CW.g)((0, EK.b)())
            });
          Od.setFootprint(dw), (0, SO.k)({
            footprint: () => {
              var ww, xw;
              return null !== (ww = null === (xw = dw.last()) || void 0 === xw ? void 0 : xw.totalBytes) && void 0 !== ww ? ww : null
            },
            sheds: () => Od.shedCount
          }), (0, fK.i)("wasm", Od, XY)
        }
        window.addEventListener("pagehide", Dt), document.addEventListener("visibilitychange", JY), window.addEventListener("pagehide", pY), window.addEventListener("pagehide", VY), window.addEventListener("pagehide", IY), !1;
        const [Wd, Sd] = (0, cK.e)(), Cd = (0, SO.c)();
        Xb = (0, nK.m)((ww => {
          const dw = (0, nK.t)(ww, (0, nK.j)());
          Cd.setTarget(dw);
          const xw = (0, WO.g)(dw, Cd.distanceCeiling());
          return Lw.setChunkAddDistance(xw.horizontal, xw.vertical)
        }), {
          horizontal: Wd,
          vertical: Sd
        }), Lw.setAmbientOcclusion(!0 !== ew.k.getItem("disableAmbientOcclusion")), Lw.setPoseLod(!0 !== ew.k.getItem(Rw.mb)), Lw.setReleaseHiddenDayNight(function(ww, dw, xw) {
          return null !== xw && void 0 !== xw ? xw : "ios" === ww || "rust_webgl1" === dw
        }((0, NK.pageOperatingSystem)(), (0, PO.P)(), (0, kW.f)())), Lw.setDebugLog(Os.ab.Look, !0), Lw.setDebugLog(Os.ab.CameraSet, !0), (0, bW.startLookDebug)("wasm", {
          look: () => Lw.takeDebugLog(Os.ab.Look),
          cameraSets: () => Lw.takeDebugLog(Os.ab.CameraSet)
        }), (0, ws.u)((() => Lw.takeDebugLog(Os.ab.Break))), (0, co.m)("remesh") && (Lw.setDebugLog(Os.ab.Remesh, !0), AW((() => Lw.takeDebugLog(Os.ab.Remesh))));
        const Hd = function(ww, dw, xw, sw) {
          const Kw = new Hv,
            ow = ww => ew.k.getItem(ww);
          Kw.sync(ow, dw), (0, nx.X)();
          const vw = (0, Ww.q)("customBindingsChanged", (() => {
            Kw.sync(ow, dw)
          }));
          (0, zK.l)(dw);
          const Ow = new Set,
            Sw = (0, Fx.z)((() => {
              var ww;
              Ow.size > 0 && (0, eK.n)() && !0 === (null === (ww = (0, dd.i)()) || void 0 === ww ? void 0 : ww.localPlayerAlive()) && Ww.m.Mb("usedKeyboard")
            })),
            Cw = xv.d.heldSizer((() => (0, Zx.n)(ww))),
            Hw = wv(ww, dw, {
              prevents: ww => Kw.prevents(ww) && !(0, eK.B)(),
              keyPressed: ww => {
                Kw.moves(ww) && (Ow.add(ww), (0, eK.n)() ? Ww.m.Mb("usedKeyboard") : QK.k && (0, Dd.i)(Dd.c.get("gameState")) && !(0, eK.s)() && Ww.m.Mb(Yw.fb))
              },
              keyReleased: ww => {
                Ow.delete(ww)
              },
              keysReleased: () => {
                Ow.clear()
              },
              resized: () => {
                mv.g.measure(ww.getBoundingClientRect()), (0, sv.u)()
              },
              sizeCanvas: Cw,
              watchRenderScale: dw => {
                const xw = (0, Zx.q)(ww, dw),
                  sw = xv.d.onRelease(dw),
                  Kw = dv.e.onRelease(dw);
                return () => {
                  xw(), sw(), Kw()
                }
              },
              coverHeld: () => dv.e.isHeld(),
              touchStarting: () => {
                mv.g.measure(ww.getBoundingClientRect())
              },
              viewShown: xw,
              touchUiShown: () => Dd.c.get("isTouchScreen"),
              ctrlCombosAreGames: eK.n,
              inspect: (ww, dw, xw) => {
                Kw.checks(dw, xw) && sw(ww)
              },
              canLock: () => zo(ww)
            }),
            bw = (0, wK.d)(dw);
          return () => {
            vw(), Sw(), (0, zK.l)(null), bw(), Hw()
          }
        }(Iw, ((ww, dw, xw, sw, Kw) => {
          Yt(Lw, (() => {
            Lw.rings.input.writeRecord(ww, dw, xw, sw, Kw)
          })), !uH && (0, nv.f)(ww, Kw) && (0, nv.c)((() => {
            hC !== Lw || Tm || Lw.isStopped || !QY() || NY(Lw, !1, "budget", !1)
          }))
        }), (() => ym), (ww => {
          var dw;
          null === (dw = SH) || void 0 === dw || dw.onEvent(ww)
        }));
        if (Lw.isStopped) return Hd(), null;
        LC = Hd;
        const Yd = () => !Lw.isStopped && !pm;
        if (Lw.isStopped) return null;
        am = (0, Qd.N)((() => {
          "call" === (0, Qd.l)() && Lw.crash(Qs.p, (0, Qd.i)())
        }));
        const td = (0, Qs.L)(Lw.rings.worker, (() => {
          NY(Lw, !1, document.hidden ? "all" : "budget")
        }));
        gC = function(ww, dw, xw) {
          return tt().then((ww => {
            let {
              prefetchWorldgenWorker: dw
            } = ww;
            dw()
          }), (() => {})), new eW({
            module: (0, Qd.s)(),
            decodeSettings: ww => {
              const dw = (0, dd.w)();
              if (null === dw) throw new Error("no game code to decode the world-gen seed with");
              return dw.decodeMapSettings(ww)
            },
            loadWorker: ct,
            onMapWithoutWorldgen: () => {
              Mt((ww => {
                let {
                  stopWorldgenWorkerPrefetch: dw
                } = ww;
                dw()
              }))
            },
            onLoadFailed: ww => {
              (0, DK.reportWorldgenLoadFailure)(ww, kC)
            },
            onWorkerLost: (ww, dw) => {
              !async function(ww, dw, xw) {
                const sw = ww === QW || ww.startsWith(RW);
                if (!sw || dw) return void xw.report(sw);
                const Kw = () => {
                  xw.report(!0)
                };
                let ow;
                try {
                  ow = await xw.scriptUrl()
                } catch {
                  return void Kw()
                }
                await xw.staleOr({
                  site: Qs.z,
                  error: new Error(`a world-gen worker's load failed (${ww}): ${ow}`),
                  urls: [ow]
                }, Kw)
              }(ww, dw, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ww
                  } = await tt();
                  return ww()
                },
                staleOr: (ww, dw) => yt(ww, dw, {
                  stillWanted: xw
                }),
                report: dw => {
                  (0, DK.reportWorldgenWorkerLost)(ww, dw, kC, {
                    build: (0, Pv.g)(),
                    ageMs: (0, VK.I)()
                  })
                }
              })
            },
            traps: Vt,
            onWorkerTrapped: (ww, dw, xw) => {
              (0, DK.reportWorldgenWorkerTrapped)(ww, dw, xw, kC)
            },
            onStartTimeout: ww => {
              (0, DK.reportWorkerStartTimeout)(Qs.z, ww, kC)
            },
            onGaveUp: ww => {
              (0, DK.reportWorldgenGaveUp)(ww, kC)
            },
            onMemoryStats: ww => {
              var dw;
              null === (dw = KH) || void 0 === dw || dw.noteWorldgen(ww)
            },
            onMemoryGone: () => {
              var ww;
              null === (ww = KH) || void 0 === ww || ww.worldgenGone()
            },
            write: (xw, sw, Kw, ow, vw) => {
              Yt(ww, (() => {
                ww.rings.worker.writeWorkerRecord(xw, sw, Kw, 0, ow, vw) || ww.crash(Qs.z, `a world-gen record of kind ${sw} did not fit the worker-in ring`)
              })), dw()
            }
          })
        }(Lw, td, Yd), sH = function(ww, dw) {
          return new Qv({
            module: (0, Qd.s)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ww
              }, dw] = await Promise.all([xw.e(59).then((() => xw(55985))), Promise.resolve().then((() => xw(106))).then((ww => {
                let {
                  isMobile: dw
                } = ww;
                return dw()
              }), (() => !1))]);
              return {
                create: ww,
                count: (0, Hx.e)(dw),
                maxKeptLightStates: dw || (0, Cx.i)() ? 1 : void 0
              }
            },
            write: (xw, sw, Kw, ow, vw, Ow) => {
              (0, sv.t)(), Yt(ww, (() => {
                ww.rings.worker.writeWorkerRecord(xw, sw, Kw, ow, vw, Ow) || ww.crash(Qs.m, `a meshing record of kind ${sw} did not fit the worker-in ring`)
              })), dw()
            },
            onWorkerLost: ww => {
              (0, DK.reportWorkerLost)(Qs.m, ww, kC)
            },
            onLightFault: (ww, dw) => {
              (0, DK.reportLightFault)(ww, dw, kC)
            },
            onStartTimeout: ww => {
              (0, DK.reportWorkerStartTimeout)(Qs.m, ww, kC)
            },
            onMemoryStats: (ww, dw) => {
              var xw;
              null === (xw = KH) || void 0 === xw || xw.noteMeshWorker(ww, dw)
            },
            onMemoryGone: ww => {
              var dw;
              null === (dw = KH) || void 0 === dw || dw.meshWorkerGone(ww)
            },
            fail: (dw, xw) => {
              const sw = () => {
                ww.crash(Qs.m, void 0 === xw ? dw : new Error(dw, {
                  cause: xw
                }))
              };
              void 0 !== xw ? yt({
                site: Qs.m,
                error: xw
              }, sw) : sw()
            }
          })
        }(Lw, td), YD();
        const cd = (0, OO.q)(Ox.clientSideServerUrls.staticUrl, {
            onTableFailed: ww => {
              yt({
                site: DK.MODEL_FEED_SITE,
                error: ww
              }, (() => {}), {
                stillWanted: Yd
              })
            },
            packUrl: ww => {
              var dw, xw;
              return null !== (dw = null === (xw = xY()) || void 0 === xw ? void 0 : xw.modelUrl(ww)) && void 0 !== dw ? dw : null
            }
          }),
          Md = function(ww, dw, xw) {
            const sw = xw => {
              var sw, Kw;
              return null !== (sw = null === (Kw = dw()) || void 0 === Kw ? void 0 : Kw.drawnUrl(xw)) && void 0 !== sw ? sw : ww.url(xw)
            };
            return (0, KO.k)((0, Fv.j)(sw), xw)
          }(cd, (() => HH), xY),
          nd = Cd.sessionPace(),
          Vd = new Fv.c(Md, (ww => {
            console.warn(`${SC} image ${ww.key.kind}:${ww.key.index}:${ww.key.word} failed`, ww.error)
          }), {
            pace: nd
          });
        tH = Vd, cH = new dO(Lw, Md, ((ww, dw) => {
          void 0 === dw ? console.warn(`${SC} ${ww}`) : KY(ww, dw)
        }));
        const Id = new sO.i(cd, function(ww, dw) {
          let sw = !1,
            Kw = null,
            ow = null;
          const vw = {
              onUnavailable: (xw, sw) => {
                ow ??= yt({
                  site: DK.MODEL_POOL_SITE,
                  error: xw,
                  urls: sw
                }, (() => {
                  (0, DK.reportModelPoolFailure)(xw, ww)
                }), {
                  stillWanted: dw
                })
              },
              onWorkerLost: dw => {
                (0, DK.reportWorkerLost)(DK.MODEL_POOL_SITE, dw, ww)
              },
              onModuleRetry: (dw, xw) => {
                (0, DK.reportModelsModuleRetry)(dw, xw, ww)
              }
            },
            Ow = xw.e(61).then((() => xw(55987))).then((ww => {
              let {
                pageModelPool: dw
              } = ww;
              if (sw) return null;
              const xw = dw(vw);
              return Kw = xw.unlisten, bH = xw.pool, YD(), xw.pool
            }), (ww => (sw || vw.onUnavailable(ww, void 0), null)));
          return mH = () => {
            var ww;
            sw = !0, null === (ww = Kw) || void 0 === ww || ww(), bH = null
          }, (ww, dw) => Ow.then((xw => {
            var sw;
            return null !== (sw = null === xw || void 0 === xw ? void 0 : xw.build(ww, dw)) && void 0 !== sw ? sw : (0, CO.p)(ww, "the model workers did not load")
          })).then((ww => null !== ow && (0, CO.i)(ww) ? ow.then((() => ww)) : ww))
        }(Bw, Yd), (ww => {
          ww.startup ? (FY(), yt({
            site: DK.MODEL_FEED_SITE,
            error: ww.error,
            urls: "" === ww.url ? void 0 : [ww.url]
          }, (() => {
            (0, DK.reportModelFailure)(ww, Bw)
          }))) : (0, DK.reportModelFailure)(ww, Bw)
        }), {
          pace: nd,
          onWritten: (ww, dw) => {
            Vd.glbWritten(ww, dw)
          },
          onTaken: (ww, dw) => {
            Vd.glbTaken(ww, dw)
          },
          onPackFileFailed: (ww, dw) => {
            console.warn(`${SC} the texture pack's model file ${ww} failed: the shipped one loads`, dw)
          }
        });
        HH = Id;
        const Nd = new Lv.f(Lw);
        rC = Nd, Nd.swap((ww => {
          const dw = () => {
            (0, DK.reportTerrainTextureFailure)(ww, Bw)
          };
          if (Bb) return void dw();
          const xw = () => !Bb,
            sw = null === ww.url ? void 0 : [ww.url];
          yt({
            site: Qs.w,
            error: ww.error,
            urls: sw
          }, dw, {
            stillWanted: xw
          })
        })).then((ww => {
          null !== ww && (ww || Lw.isStopped || console.warn(`${SC} the core refused the terrain textures: terrain draws untextured`), EH(Lw))
        }));
        const Pd = new os(Lw, ((ww, dw) => {
          console.warn(`${SC} ${ww}`, ...void 0 === dw ? [] : [dw])
        }));
        Pd.feed(), null !== Dw && function(ww, dw, sw, Kw, ow, vw) {
          let Ow = null,
            Sw = null,
            Cw = !1;
          const Hw = {
            textures: null,
            stop: () => {
              var ww, dw;
              Cw = !0, null === (ww = Sw) || void 0 === ww || ww(), null === (dw = Ow) || void 0 === dw || dw(), oO.c.setSettled(null), null !== QC && Gm.clear(QC)
            }
          };
          uC = Hw, Sw = oY().follow((Sw => {
            null !== Sw && Promise.all([xw.e(300), xw.e(64)]).then((() => xw(55956))).then((xw => {
              let {
                PackTextures: bw
              } = xw;
              if (Cw || ww.isStopped) return;
              const mw = new bw({
                feed: Sw,
                terrain: dw,
                backend: sw,
                stopped: () => ww.isStopped,
                landed: () => {
                  EH(ww)
                },
                packSwapped: () => {
                  (0, KO.g)(Kw), vw.feed((() => async function(ww) {
                    const dw = null === ww ? null : await ww.averageColours;
                    return null === dw ? vs() : Ks(dw)
                  }(mw.assets))), (0, xO.j)(mw.files()), ow.refresh().then((ww => {
                    null !== ww && console.info(`${SC} texture pack models: ${ww.resent} of ${ww.delivered} files written again, ${ww.refetched} refetched`)
                  }))
                },
                settled: (ww, dw, xw) => {
                  var sw;
                  (oO.c.setSettled({
                    state: ww,
                    files: dw
                  }), function(ww, dw, xw) {
                    const sw = null === ww.gameSource && (0, YK.f)(ww.pack);
                    if (null === dw) return;
                    const Kw = (0, mK.h)(dw.error),
                      ow = sw ? "settings" : dw.source;
                    Ww.m.Mb(mK.d, {
                      failure: Kw,
                      source: ow,
                      pack: tK(ww)
                    }), (0, DK.reportTexturePackKeptOut)(ow, Kw, dw.error, xw)
                  }(ww, xw, kC), null === xw) && function(ww) {
                    const dw = QC;
                    null !== dw && Gm.apply(dw, ww).then((dw => {
                      dw && ww && console.info(`${SC} the texture pack's animations are in (${Object.keys(ww).length} files)`)
                    }))
                  }(null === (sw = ww.pack) || void 0 === sw ? void 0 : sw.animations)
                },
                settling: () => {
                  oO.c.setSettled(null)
                },
                warn: KY,
                maxTextureSize: () => Promise.resolve((0, Is.Mb)(document.createElement("canvas")))
              });
              Hw.textures = mw, Ow = mw.start()
            }), (ww => {
              console.warn(`${SC} the texture pack's terrain didn't load: the built atlas stays`, ww)
            }))
          }))
        }(Lw, Nd, Dw, Vd, Id, Pd);
        const yd = () => {
            Lw.setTextureLayers("")
          },
          Jd = ww => {
            (0, ox.b)().then((ww => {
              Lw.setTextureLayers(ww) || Lw.isStopped || (console.warn(`${SC} the core refused the texture names: textured Boxes draw textureNotFound`), yd())
            }), (dw => {
              if (Lw.isStopped) return;
              const [xw, ...sw] = ww;
              void 0 === xw ? yt({
                site: DK.TEXTURE_NAMES_SITE,
                error: dw
              }, (() => {
                console.warn(`${SC} the texture names didn't load, so textured Boxes draw textureNotFound`, dw), yd()
              }), {
                stillWanted: Yd
              }) : setTimeout((() => {
                Jd(sw)
              }), xw)
            }))
          };
        if (Jd(EC), null !== Dw && !await async function(ww, dw, xw, sw, Kw, ow) {
            var vw;
            const Ow = (0, Is.bb)(xw);
            if (null === Ow) return ww.crash(HC, new Error(`this ${sw} build has no openRenderer`)), !1;
            let Ww;
            ib = Ow, (0, Ix.f)(Ow);
            try {
              var Sw, Cw, Hw, bw;
              const vw = null !== (Sw = null === (Cw = AC) || void 0 === Cw ? void 0 : Cw.pagePreviews()) && void 0 !== Sw ? Sw : null,
                mw = null !== (Hw = null === (bw = AC) || void 0 === bw ? void 0 : bw.previewModule(xw)) && void 0 !== Hw ? Hw : null;
              if (null === vw || null === mw) {
                null === vw || void 0 === vw || vw.endSession(!1), Ww = (0, Zx.f)().sampleCount, await (0, Is.e)(dw, Ow, ow, wY, Ww, await Kw), Yx.e.noteOpened();
                const ww = (0, Is.q)(xw);
                null === ww && console.warn(`${SC} this ${sw} build has no image registry: sky and model images won't show`), (0, Bv.j)(ww)
              } else {
                (0, PO.f)() && await (0, md.k)();
                const xw = (0, PO.T)();
                if (null !== xw) {
                  const dw = (0, ys.h)(Ow),
                    sw = `${xw.why}${void 0===dw?"":` (${dw.message})`}`;
                  return ww.crash(DK.RENDER_RELOAD_SITE, xw.webgpu ? new Error(sw) : new DK.GraphicsLostError(sw)), !1
                }
                Ww = await vw.bindSession(mw, dw, (async ww => (0, Is.A)(Ow, HC, ow, ww, wY, await Kw)))
              }
            } catch (dx) {
              return (0, Ps.h)(dx) && !(0, PO.f)() && (0, DK.noteGlOpenFailure)("webgl1" === sw ? "webgl" : "webgl2", (0, Zx.f)().sampleCount > 1),
                function(ww) {
                  if (!Pm || !(0, Ps.l)(ww) || (0, PO.f)()) return !1;
                  if (!(0, Ld.h)()) return Ld.v && (ww.message += XD), !1;
                  (0, Ld.B)(), (0, Ps.h)(ww) && (0, Ns.f)();
                  return (0, DK.reportGlOpenReload)(ww.message), BD(), LD(`the renderer couldn't open (${ww.message})`), !0
                }(dx) ? !1 : (ww.crash(HC, dx), !1)
            }(function(ww, dw) {
              const xw = ww,
                {
                  requestCapture: sw,
                  takeCapture: Kw
                } = xw;
              if ("function" !== typeof sw || "function" !== typeof Kw) return;
              const ow = {
                request() {
                  sw.call(xw, dw)
                },
                take() {
                  var ww;
                  return null !== (ww = Kw.call(xw)) && void 0 !== ww ? ww : null
                }
              };
              window[FO] = ow
            })(dw, Ww), lb = Ww, (0, RO.e)(Ww), fb = !0;
            const mw = performance.now();
            return pb.boundAtMs = null !== (vw = (0, PO.X)()) && void 0 !== vw ? vw : mw, AH = mw, pb.indirectHangs = (0, PO.G)(), pb.restoresSkipped = (0, PO.bb)(), console.info(`${SC} ${sw} renderer bound at ${Math.round(mw)} ms`), !ww.isStopped
          }(Lw, Xw, Zw, Dw, Mw, Nw)) return null;
        VH = "webgl" === Dw ? (0, LO.h)(Zw) : null;
        const pd = VH;
        null !== pd && (0, gO.l)((() => pd.gM()));
        null !== VH && null !== Vw && VH.ensure(Vw).catch((ww => {
          console.warn(`${SC} WebGL2's ${Vw} look did not load: a join asks again`, ww)
        }));
        null !== Dw && null !== fw && (Rb = new ro(fw, Iw, {
          runMid: ww => Tm || uH ? Os.ac.Refused : Lw.renderMid(ww),
          midRefusal: ww => Tm || uH ? pH : Lw.midRefusal(ww),
          inGame: () => ym && kY() && DY()
        }));
        if (null !== Dw) {
          var Td, Ud, Ad;
          (0, Fd.k)(Dw);
          const ww = function(ww, dw, xw) {
            return {
              canvas: dw,
              maxTextureSize: MO,
              jb: xw,
              resize: (ww, dw, xw) => {
                (0, zK.s)(Os.Rb.Resize, 0, ww / xw, dw / xw, (0, zK.j)(xw))
              },
              restoreSize: () => {
                const dw = (0, Zx.n)(ww);
                null !== dw && (0, zK.s)(Os.Rb.Resize, 0, dw.cssWidth, dw.cssHeight, (0, zK.j)(dw.renderScale))
              },
              onFrameDrawn: ww => (nO.add(ww), () => {
                nO.delete(ww)
              })
            }
          }(Iw, Nw, (() => !Lw.isStopped && kY()));
          Jb = ww, xw.e(286).then((() => xw(39709))).then((dw => {
            let {
              devTools: xw
            } = dw;
            Lw.isStopped || xw.setHost(IO(ww))
          }), (ww => {
            console.warn(`${SC} the developer tools didn't load: no captures this session`, ww)
          }));
          const dw = "webgpu" === Dw && null !== (Td = null === mw || void 0 === mw || null === (Ud = mw.adapter) || void 0 === Ud ? void 0 : Ud.vendor) && void 0 !== Td ? Td : null;
          kb = {
            backend: Dw,
            canvas: Nw,
            element: Iw,
            fallbackReason: null !== (Ad = null === mw || void 0 === mw ? void 0 : mw.reason) && void 0 !== Ad ? Ad : null,
            adapterVendor: dw
          }, HY();
          try {
            (0, sv.B)(Dw, Nw, dw)
          } catch (dx) {
            (0, sv.D)("start", dx), console.error(`${SC} the quality steps didn't start`, dx)
          }
        }
        const {
          storagePullBreaks: jd,
          splitPassBreaks: hd
        } = await Mw;
        hd && console.warn(`${SC} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const ud = function(ww, dw, xw) {
          var sw;
          const Kw = null !== (sw = null === ww || void 0 === ww ? void 0 : ww.reason) && void 0 !== sw ? sw : "none";
          return "compatibility_mode" === Kw ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : wW.has(Kw) ? {
            messageKey: dw ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Kw && "override" === (null === ww || void 0 === ww ? void 0 : ww.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: dW.has(Kw) && !xw ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(mw, (0, tx.i)(), (0, Mx.d)());
        if ((0, co.m)("webgpuloss")) {
          var rd, ld;
          const ww = {
            backend: Dw,
            reason: null !== (rd = null === mw || void 0 === mw ? void 0 : mw.reason) && void 0 !== rd ? rd : null,
            source: null !== (ld = null === mw || void 0 === mw ? void 0 : mw.source) && void 0 !== ld ? ld : null,
            storagePullBreaks: jd,
            noWebGpu: ud.messageKey
          };
          (0, HW.b)((dw => {
            dw.noteWasmPick(ww)
          }))
        }
        const kd = "webgpu" === Dw || "webgl" === Dw && (BO.d || (0, XO.q)());
        if (nH = (0, bd.g)(kd ? Lw : null, kd && null !== (vw = null === (Ow = AC) || void 0 === Ow ? void 0 : Ow.pagePreviews().KD) && void 0 !== vw ? vw : null, ud, KY, mw, kd ? VH : null), Tm) return null;
        if (Od.reserveAtJoin((0, ev.e)(null !== xd && void 0 !== xd ? xd : SK.k)), Lw.isStopped) return null;
        const Rd = function() {
            const ww = (0, eO.g)();
            return null === ww ? null : new GO(ww)
          }(),
          ed = ww => {
            var dw, xw;
            if (hC === Lw) {
              if (iH = UH, UH = performance.now(), jH = !1, null !== Rd && void 0 !== Rd && Rd.skips(ww, DY())) return rH++, void requestAnimationFrame(ed);
              if (null === (dw = Rb) || void 0 === dw || dw.animationFrame(ww), null !== Qb) try {
                Qb.animationFrame(ww)
              } catch (dx) {
                YY(dx)
              }
              if (function(ww, dw) {
                  return dw && !Tm && !uH && QY() && kY() && ww.framePaces(performance.now())
                }(Lw, ym)) {
                var sw;
                if (rH++, Sm.animationFrame(UH, "paced", ym), Lw.writePendingInput(), (0, Fx.h)(ww, PY), bY(!1, ww), null !== Qb) try {
                  Qb.framePaced()
                } catch (dx) {
                  YY(dx)
                }
                return null === (sw = Rb) || void 0 === sw || sw.afterAnimationFrame(ww, "paced", UH), void requestAnimationFrame(ed)
              }
              NY(Lw, ym, "budget", !0, "animationFrame") && (Sm.animationFrame(UH, Lw.lastFrameKind, ym), (0, Vx.i)(Lw.lastFrameKind) && kY() && (0, Fx.h)(ww, PY), bY(ym && cm, ww), Vm.frame(Lw.lastFrameKind, ym && kY(), ww), Im.frame(Lw.lastFrameKind, ym && kY()), (0, Vx.e)(Lw.lastFrameKind) && (tx.E.drew(), ix.b.drew()), xt(Lw), Od.afterFrame(), null === (xw = Rb) || void 0 === xw || xw.afterAnimationFrame(ww, Lw.lastFrameKind, UH), requestAnimationFrame(ed))
            }
          };
        requestAnimationFrame(ed), Lw.warmBeforeJoin((0, yv.b)(null), fv.c.Home), 0 === hm && function(ww) {
          if (ww.has("inputLog") && (0, bv.i)((ww => {
              let {
                action: dw,
                down: xw,
                press: sw
              } = ww;
              console.info(`${Dv} input ${dw} ${xw?"down":"up"} press ${sw} at ${performance.now().toFixed(1)}`)
            })), ww.has("inputDump")) {
            const ww = [];
            Yv = ww, Object.assign(window, {
              bloxdInputDump: () => ww.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return WH = function(ww) {
          let dw = null;
          const xw = () => {
              null !== dw && (clearInterval(dw), dw = null)
            },
            sw = () => {
              document.hidden ? dw ??= setInterval((() => {
                Nt(ww) || xw()
              }), yC) : xw()
            };
          return document.addEventListener("visibilitychange", sw), sw(), () => {
            xw(), document.removeEventListener("visibilitychange", sw)
          }
        }(Lw), Lw
      })(ww).then((ww => {
        var xw;
        (dw(kC), FC(null !== ww), null !== ww ? (Ew = performance.now(), uw("ok"), Cm.reach("core_ready", performance.now())) : (qw(), Cm.done()), zC(ww), null === ww) ? null === (xw = AC) || void 0 === xw || xw.pagePreviews().endSession(null === (0, Qd.l)()): yH("booted")
      }), (ww => {
        dw(kC), FC(!1), qw(), Cm.done(), zC(null), LY({
          site: bC,
          error: ww,
          header: null
        }, kC)
      }))
    }

    function em() {
      const ww = QC;
      null !== ww && um().then((dw => {
        let {
          pageBuiltInAnimationPack: xw
        } = dw;
        xw().provide(ww)
      }), (ww => {
        console.warn(`${SC} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ww)
      }))
    }
    const Gm = new class {
      constructor(ww) {
        this.deps = ww, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(ww, dw) {
        return this.load(ww, dw, 0)
      }
      async load(ww, dw, xw) {
        var sw;
        const Kw = ++this.latest,
          ow = this.deps.compiler;
        if (void 0 === dw || null === dw || "object" !== typeof dw || 0 === Object.keys(dw).length || null === ow) return this.drop(ww), !1;
        if ((null === (sw = this.held) || void 0 === sw ? void 0 : sw.module) === ww && (0, ts.Zc)(this.held.files, dw)) return !1;
        try {
          const [xw, sw] = await Promise.all([ow(), this.deps.builtIns()]);
          if (Kw !== this.latest) return !1;
          const vw = await xw(dw, Vs, {
            builtIns: sw
          });
          if (Kw !== this.latest) return !1;
          const Ow = this.call(ww, vw);
          if (void 0 === Ow) throw new ns("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ww,
              files: dw
            },
            function(ww) {
              for (let dw = 0; dw + 2 < ww.length; dw += 3) {
                ("error" === ww[dw] ? console.error : console.warn)(`Animation for the texture pack: ${ww[dw+1]}: ${ww[dw+2]}`)
              }
            }(Ow), !0
        } catch (Ow) {
          var vw;
          if (Kw !== this.latest) return !1;
          this.drop(ww), 0 === xw && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Ow);
          const sw = (null !== (vw = this.deps.retryAfterMs) && void 0 !== vw ? vw : Ms)[xw];
          return void 0 === sw || Ow instanceof ns || (0, cs.k)(ww) || setTimeout((() => {
            Kw === this.latest && this.load(ww, dw, xw + 1)
          }), sw), !1
        }
      }
      call(ww, dw) {
        try {
          return ww.iG(dw)
        } catch (xw) {
          throw (0, cs.n)(ww, xw), xw
        }
      }
      clear(ww) {
        this.latest++, this.drop(ww)
      }
      drop(ww) {
        const dw = this.held;
        if (this.held = null, (null === dw || void 0 === dw ? void 0 : dw.module) === ww && !(0, cs.k)(ww)) try {
          this.call(ww, null)
        } catch {}
      }
    }({
      compiler: bs.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ww
        } = await um();
        return ww().whenSet()
      },
      warn: KY
    });
    async function Fm(ww, dw) {
      let sw = !1;
      await Zm({
        matchmake: async () => {
          const {
            guestJoinTarget: Kw,
            guestJoinWithPack: ow
          } = await xw.e(160).then((() => xw(55927)));
          return sw ? Kw(ww, dw, OY()) : (sw = !0, ow(ww, dw, (dw => WY(ww, dw)), OY))
        },
        onFailure: ww => {
          (0, DK.showJoinFailure)(ww, kC)
        },
        rejoin: MD,
        invalidateTrafficCode: nD
      })
    }
    async function Zm(ww) {
      var dw;
      let {
        matchmake: xw,
        onFailure: Kw,
        rejoin: ow,
        invalidateTrafficCode: vw,
        pageReady: Ow,
        signal: Ww
      } = ww;
      const Sw = () => !0 === (null === Ww || void 0 === Ww ? void 0 : Ww.aborted);
      let Cw;
      null === (dw = jm) || void 0 === dw || dw.cancel();
      const Hw = oO.c.rejoinHold();
      wb = null, aY(), (0, PK.e)();
      const bw = (0, VK.rb)("wasm", Ht);
      let mw = !1,
        Dw = performance.now();
      try {
        if (!await ZC) return {
          kind: "stopped"
        };
        if (Sw()) return {
          kind: "Sw"
        };
        rm().catch((() => {}));
        let ww = await xw();
        var tw, Mw;
        if (Dw = performance.now(), !Sw()) Ct(null !== (tw = null === (Mw = ww.target.session) || void 0 === Mw ? void 0 : Mw.gameNameWithVariation) && void 0 !== tw ? tw : null);
        const dw = () => performance.now() - ww.matchedAt <= ww.freshMs,
          sw = Lm(ww.target).catch((() => {}));
        if (dw() && !Sw() && (Cw = new hv(ww.target, {
            signal: Ww
          })), Sw()) {
          if (Am) return {
            kind: "Sw"
          }
        } else BY();
        const Kw = performance.now();
        let vw = () => {};
        Sw() || (vw = function(ww, dw) {
          lw(), ww || Tw || null !== pw && "ok" !== pw || (Tw = !0, (0, Yw.bb)("wasm_boot_wait", performance.now(), `${Jw}:${dw()}:${(0,Vw.j)()}`)), aw++;
          let xw = !1;
          return () => {
            xw || (xw = !0, aw--)
          }
        }(RC, Rd.h), null === Ww || void 0 === Ww || Ww.addEventListener("abort", vw, {
          once: !0
        }));
        const Hw = await GC;
        if (vw(), null === Ww || void 0 === Ww || Ww.removeEventListener("abort", vw), null === Hw) return {
          kind: "stopped"
        };
        var nw;
        if (function(ww) {
            var dw, xw;
            if (Iw.e.markGameEngineConstructed(), fw) return;
            fw = !0;
            const sw = Math.max(ww, null !== (dw = Pw) && void 0 !== dw ? dw : ww);
            (0, Nw.f)("ready", Math.max(0, (null !== (xw = yw) && void 0 !== xw ? xw : sw) - sw) / 1e3)
          }(Kw), Sw() || (null !== yw && null !== Ew ? (0, Yw.bb)("wasm_core_ready", Ew) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ww.target.session && xH(ww.target.session.gameNameWithVariation)), await sw, !dw() && !Sw()) null === (nw = Cw) || void 0 === nw || nw.rematched(), ww = await xw(), Dw = performance.now();
        if (Sw()) return {
          kind: "Sw"
        };
        const bw = await async function(ww) {
          var dw, xw, sw;
          let {
            signal: Kw,
            rejoin: ow = null,
            early: vw,
            pageReady: Ow
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Kw && void 0 !== Kw && Kw.aborted) throw new DOMException("the join was left", "AbortError");
          const Ww = (Sw = Yb, Cw = performance.now(), null !== Sw && Cw - Sw < Iv);
          var Sw, Cw;
          Yb = null;
          const Hw = new AbortController,
            bw = null !== (dw = null === (xw = ww.session) || void 0 === xw ? void 0 : xw.gameNameWithVariation) && void 0 !== dw ? dw : null;
          Ct(bw), xD({
            controller: Hw,
            game: bw
          }), tb = null, null === (sw = Vb) || void 0 === sw || sw.abort(), Vb = null, Nb = !1, Pb = null, yb.clear();
          const mw = () => {
            (0, Wx.i)(Hw, (0, Wx.g)(Kw))
          };
          null === Kw || void 0 === Kw || Kw.addEventListener("abort", mw, {
            once: !0
          }), BY();
          try {
            var Dw, tw, Mw, nw, Vw, Iw, Nw, Pw, yw;
            const dw = await GC;
            if (null === dw || dw.isStopped || Tm) throw new Error("no core is running to join a game with");
            const xw = (0, yv.b)(null !== (Dw = null === (tw = ww.session) || void 0 === tw ? void 0 : tw.gameNameWithVariation) && void 0 !== Dw ? Dw : null);
            let sw = Xm(null !== (Mw = null === vw || void 0 === vw ? void 0 : vw.answered()) && void 0 !== Mw ? Mw : null);
            if (dw.warmBeforeJoin(xw, fv.c.Play, sw), ww.session && null !== nH) {
              const dw = await wD(nH.join(ww.session.gameNameWithVariation), Hw.signal);
              if ((0, co.m)("webgpuloss")) {
                const xw = ww.session.gameNameWithVariation,
                  sw = nH.couldntRunInJoinedGame();
                (0, HW.b)((ww => ww.noteWasmJoin(xw, dw, sw)))
              }
              if (null !== dw) throw new bd.d(dw)
            } else null !== nH && await wD(nH.joinWithoutGame(), Hw.signal);
            dw.setAmbient((fw = pK.shaderPackPage.presetLabel(!0 === (null === (nw = nH) || void 0 === nw ? void 0 : nw.runsInJoinedGame())), AK({
              flagOn: (0, TK.j)(),
              forced: (0, TK.n)(),
              gpuOff: (0, UK.c)(),
              mobile: "undefined" !== typeof window && (0, NK.isMobile)(),
              preset: fw,
              debug: (0, TK.g)(),
              tier: (0, TK.o)(),
              armB: (0, TK.e)()
            })));
            const [, , , {
              joinRoom: Kw
            }] = await wD((0, sx.d)(Promise.all([(0, dd.m)(dw), Lm(ww), null === Ow || void 0 === Ow ? void 0 : Ow(), rm(), IH()]), Hw.signal), Hw.signal);
            (0, Yw.bb)("wasm_join_ready", performance.now());
            const Sw = ww.session,
              Cw = Sw ? {
                ...ND,
                attachSocket: dw => {
                  const xw = TD(dw, ww.endpoint);
                  var sw;
                  null !== xw && (sb = {
                    conn: xw,
                    info: Sw
                  }, null === (sw = Kb) || void 0 === sw || sw(Sw.playerDbId));
                  return xw
                }
              } : ND,
              bw = (0, sx.h)(Hw.signal),
              mw = {
                ...Cw,
                attachSocket: ww => (bw(), Cw.attachSocket(ww)),
                seatTaken: ww => {
                  const Kw = Xm(ww);
                  gH === Hw && Kw !== sw && (sw = Kw, dw.warmBeforeJoin(xw, fv.c.Play, Kw))
                }
              },
              Ew = await Kw(mw, ww, {
                signal: Hw.signal,
                early: vw
              }).finally(bw).catch((ww => {
                throw function(ww) {
                  if (!(ww instanceof sd.d)) return ww;
                  if ("roomError" === ww.stage && null !== Pb) return Bm(new sd.d(ww.message, ww.stage, ww.code, Pb), ww);
                  const dw = "closed" === ww.stage && null !== cb ? yb.get(cb.conn) : void 0;
                  return void 0 === dw ? ww : Bm(new sd.d(ww.message, ww.stage, dw.code, null, ww.socketOpened), ww)
                }(ww)
              }));
            if (gH !== Hw) throw Ew.leave(), new DOMException("the join was left", "AbortError");
            SD(Ew), (0, SO.c)().join(), null === (Vw = sH) || void 0 === Vw || Vw.newGame();
            const Jw = function(ww, dw) {
              var xw, sw;
              const {
                session: Kw
              } = ww, ow = void 0 === Kw ? ww.joinOptions.lobbyName : Kw.lobbyName;
              return {
                endpoint: ww.endpoint,
                game: null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.gameNameWithVariation) && void 0 !== xw ? xw : ww.roomName,
                lobby: String(null !== ow && void 0 !== ow ? ow : null),
                sessionId: dw,
                postCookies: null !== (sw = ww.postCookies) && void 0 !== sw ? sw : null
              }
            }(ww, Ew.seat.sessionId);
            LH.set(Ew, Jw), av(Jw);
            const pw = performance.now(),
              Tw = {
                conn: Ew.conn,
                rejoin: ow,
                game: null !== (Iw = null === (Nw = ww.session) || void 0 === Nw ? void 0 : Nw.gameNameWithVariation) && void 0 !== Iw ? Iw : "",
                joinedAt: pw,
                rejoinedAt: Ww ? pw : null,
                overflow: null
              };
            vb = Tw,
              function(ww, dw) {
                uD();
                const xw = {
                  route: new zO(dw, rm),
                  roomId: ww.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new vK({
                    reconnect: (ww, dw, sw, Kw) => async function(ww, dw, xw, sw, Kw) {
                      const {
                        roomId: ow,
                        roomToken: vw
                      } = lD(ww, dw), Ow = hC;
                      if (null === Ow || Ow.isStopped || Tm) throw new Error("no core is running to resume the game on");
                      const [{
                        resumeRoom: Ww
                      }, Sw] = await wD(Promise.all([rm(), ww.route.next(xw)]), xw), {
                        endpoint: Cw,
                        asked: Hw,
                        sharesConnection: bw,
                        maybeSlow: mw
                      } = Sw;
                      Hw && Kw();
                      const Dw = {
                        ...ND,
                        attachSocket: dw => Ob !== ww || 0 === ww.heldConn ? (dw.close(), null) : TD(dw, Cw, !0)
                      };
                      try {
                        const dw = await Ww(Dw, Cw, ow, vw, {
                          signal: xw,
                          onAttached: () => {
                            sw(mw)
                          },
                          sharesQuestionConnection: bw
                        });
                        return ww.route.onSeatTaken(Cw), dw
                      } catch (Yw) {
                        throw ww.route.onAttemptFailed(Cw, Yw), Yw
                      }
                    }(xw, ww, dw, sw, Kw),
                    releaseSeat: ww => {
                      !async function(ww, dw) {
                        const {
                          roomId: xw,
                          roomToken: sw
                        } = lD(ww, dw);
                        try {
                          const {
                            leaveHeldSeat: dw
                          } = await rm();
                          await dw(ww.route.endpoint, xw, sw)
                        } catch (Kw) {
                          console.warn(`${SC} the held seat of a game left while it reconnected couldn't be released`, Kw)
                        }
                      }(xw, ww)
                    },
                    isLive: () => Ob === xw && null !== vb && !Tm,
                    jT: ww => {
                      Db = ww, qD()
                    },
                    onReconnected: ww => {
                      ! function(ww, dw) {
                        const xw = BH;
                        if (null !== xw && xw !== ww) {
                          const sw = LH.get(xw);
                          void 0 !== sw && LH.set(ww, {
                              ...sw,
                              endpoint: dw
                            }), Dm === xw && (Dm = ww),
                            function(ww, dw) {
                              Qx === ww && (Qx = dw)
                            }(xw, ww), dm.resumed(xw, ww), xw.detach()
                        }
                        SD(ww)
                      }(ww, xw.route.endpoint)
                    },
                    onLanded: () => {
                      xw.route.onDropEnded("back")
                    },
                    onGaveUp: (ww, dw) => {
                      ! function(ww, dw, xw) {
                        var sw, Kw;
                        console.warn(`${SC} gave up reconnecting (${xw.reason}, ${xw.attempts} attempts)`, xw.lastError), (0, DK.reportReconnectGaveUp)(xw, kC);
                        const ow = null !== (sw = null === (Kw = vb) || void 0 === Kw ? void 0 : Kw.rejoin) && void 0 !== sw ? sw : null;
                        rD(ww, "gaveUp"), HD();
                        const vw = {
                          code: ww.dropCode,
                          name: null,
                          reason: VC,
                          canReconnect: !dw,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        ID(vw, dw ? null : ow, !1, {
                          reasonKey: IC,
                          canPlayAgain: dw
                        })
                      }(xw, ww, dw)
                    }
                  })
                };
                Ob = xw, null !== Wb && Wb.conn === ww.conn && xw.resume.onInitialInfo(Wb)
              }(Ew, ww.endpoint), performance.mark(kO.f), null === (Pw = eb) || void 0 === Pw || Pw.joined(), null === (yw = Gb) || void 0 === yw || yw.joined(), (0, Yw.bb)("wasm_joined", pw), Cm.reach("joined", pw), dw.warmBeforeJoin(new Uint32Array, fv.c.Joined), setTimeout((() => {
                BH === Ew && (0, Yw.v)()
              }), 0), em(), console.info(`${SC} joined ${ww.roomName} as ${Ew.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Uw = tb;
            tb = null, null !== Uw && DD(Tw, Uw.mask, Uw.frames);
            const iw = yb.get(Ew.conn);
            return yb.clear(), void 0 !== iw && (SD(null), VD(Ew.conn, iw.code, iw.reason)), Ew
          } finally {
            var Ew;
            null === Kw || void 0 === Kw || Kw.removeEventListener("abort", mw), gH === Hw && WD(BH, null), (null === (Ew = cb) || void 0 === Ew ? void 0 : Ew.join) === Hw && (cb = null)
          }
          var fw
        }(ww.target, {
          signal: Ww,
          rejoin: ow(ww.target),
          early: Cw,
          pageReady: Ow
        });
        return mw = !0, {
          kind: "joined",
          game: bw
        }
      } catch (iw) {
        if (iw instanceof DOMException && "AbortError" === iw.name || Sw()) return {
          kind: "Sw"
        };
        if (Tm) return {
          kind: "stopped"
        };
        if (Nb && (Nb = !1, await vw().catch((ww => {
            console.warn(`${SC} the cached traffic code could not be dropped`, ww)
          }))), !Am && null === await GC) return {
          kind: "stopped"
        };
        if (iw instanceof bd.d) return Kw(iw, performance.now() - Dw), {
          kind: "failed",
          error: iw,
          reloading: !1
        };
        const ww = iw instanceof sd.d && iw.code === sw.b.outdatedVersion.code,
          dw = () => null === BH,
          xw = await yt({
            site: DK.JOIN_SITE,
            error: iw,
            outdated: ww
          }, (() => {
            Kw(iw, performance.now() - Dw)
          }), {
            stillWanted: dw
          });
        return {
          kind: "failed",
          error: iw,
          reloading: xw
        }
      } finally {
        var Uw;
        mw || bw.end(), oO.c.releaseHold(Hw);
        const ww = null === (Uw = Cw) || void 0 === Uw ? void 0 : Uw.release();
        ww && (0, DK.reportUnusedSeat)(ww, kC)
      }
    }

    function Xm(ww) {
      return ww ? function(ww, dw) {
        const xw = ww.room.metadata;
        if ("object" !== typeof xw || null === xw || !("lightingOverride" in xw)) return;
        const sw = xw.lightingOverride;
        return "boolean" === typeof sw ? sw : null === sw ? dw : void 0
      }(ww, Dd.c.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function Bm(ww, dw) {
      return ww.stack = dw.stack, ww
    }

    function Lm(ww) {
      return ww.session ? dH.forJoin(ww.session.gameNameWithVariation) : Promise.resolve()
    }

    function gm(ww, dw) {
      dH.ahead(ww, dw)
    }

    function wD(ww, dw) {
      return (0, Wx.p)(dw), new Promise(((xw, sw) => {
        const Kw = () => {
          sw((0, Wx.g)(dw))
        };
        dw.addEventListener("abort", Kw, {
          once: !0
        }), ww.then((ww => {
          dw.removeEventListener("abort", Kw), xw(ww)
        }), (ww => {
          dw.removeEventListener("abort", Kw), sw(ww)
        }))
      }))
    }

    function dD() {
      xD(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function xD(ww) {
      var dw, xw, sw;
      let Kw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var ow;
      (null !== BH && OD(), fY(null === ww ? "left" : "replaced"), null === ww && Cm.done(), null === (dw = Gb) || void 0 === dw || dw.left(), function() {
        const ww = Ob;
        null !== ww && rD(ww, "left")
      }(), null === BC || BC.left) || (BC.left = !0, null === (ow = (0, dd.i)()) || void 0 === ow || ow.socketLeft(), (0, mw.v)({
        websocketUrl: null
      }));
      gH && (0, Wx.i)(gH, new DOMException("the join was left", "AbortError")), HD(null !== ww), null === (xw = nH) || void 0 === xw || xw.leave();
      const vw = BH;
      null !== ww && oO.c.setGame(ww.game), WD(null, null !== (sw = null === ww || void 0 === ww ? void 0 : ww.controller) && void 0 !== sw ? sw : null), (0, SO.c)().leave(Kw), null === vw || void 0 === vw || vw.leave(), null === ww && (oD = !0, vD()), CD(0), (0, dx.f)()
    }

    function sD() {
      return null !== hC && 0 !== (hC.headerWord(Ws.jb.LoadSteps) & Ws.wb.PlayerBound) && QY() && !Vm.isShown()
    }

    function KD() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const dw = performance.now();
      return (0, Xs.o)(ww, dw - Mb, dw - nb)
    }
    let oD = !1;

    function vD() {
      const ww = hC;
      !oD || uH || ym || (oD = !1, Tm || null === ww || ww.isStopped || ww.releaseLeftGame())
    }

    function OD() {
      if (null !== Qb) try {
        Qb.joinedGameChanging()
      } catch (ww) {
        YY(ww)
      }
    }

    function WD(ww, dw) {
      if (null !== dw && dw !== gH && (Mm = document.hidden), null === ww) nm.end(), Tb.left();
      else if (null === BH) {
        var xw;
        nm.join(sD), Tb.joined(performance.now(), !0 === (null === (xw = nH) || void 0 === xw ? void 0 : xw.runsInJoinedGame()))
      }
      var sw;
      ww !== BH && (OD(), null !== BH && Dm !== ww && (! function() {
        try {
          (0, sv.k)()
        } catch (ww) {
          (0, sv.D)("frame", ww), console.error(`${SC} the quality steps stopped`, ww)
        }
      }(), null === (sw = Wm) || void 0 === sw || sw.left(), Wm = null));
      BH = ww, gH = dw, Ym.joined(ww), null === BH && null === gH || (oD = !1), null === BH && null === gH && oO.c.setGame(void 0)
    }

    function SD(ww) {
      WD(ww, gH)
    }

    function CD(ww) {
      const dw = hC;
      return null !== JC && !Tm && null !== dw && !dw.isStopped && (!!JC(sd.h, 0, (0, sd.y)(ww)) && (QH = !0, 0 === ww || uH || NY(dw, !1, "all"), !0))
    }

    function HD() {
      var ww, dw;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, VK.j)();
      const xw = null !== (ww = null === (dw = vb) || void 0 === dw ? void 0 : dw.overflow) && void 0 !== ww ? ww : null;
      vb = null, null !== xw && (0, DK.reportEventOverflow)(xw, kC)
    }

    function bD() {
      null !== BH || null !== gH ? dD(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : UD()
    }

    function mD(ww, dw) {
      console.warn(`${SC} the event buffer refused records in ${dw} frames (categories ${ww})`), Tm || (null !== vb ? DD(vb, ww, dw) : null !== gH && function(ww, dw, xw) {
        var sw;
        const Kw = function(ww, dw) {
          return null === ww ? "drop" : ww.activated ? "keep" : 0 !== (dw & Ws.Y.NetSession) ? "fail" : "drop"
        }((null === (sw = cb) || void 0 === sw ? void 0 : sw.join) === ww ? cb : null, dw);
        "keep" === Kw ? tb = {
          mask: dw,
          frames: xw
        } : "fail" === Kw && (0, Wx.i)(ww, new Error("the join's net session was lost to an event overflow"))
      }(gH, ww, dw))
    }

    function DD(ww, dw, xw) {
      const sw = ww.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      sw.frames += xw, sw.acks++, sw.mask |= dw;
      const Kw = function(ww, dw, xw) {
        if (0 === (ww & Ws.Y.NetSession)) return "none";
        const sw = null !== dw.rejoinedAt && xw - dw.rejoinedAt < Nv;
        return null === dw.rejoin || sw ? "fail" : "rejoin"
      }(dw, ww, performance.now());
      "none" !== Kw && queueMicrotask((() => {
        if (vb !== ww) return;
        const dw = "rejoin" === Kw && KD();
        sw.outcome = dw ? "rejoined" : "failed", ID(function(ww, dw) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ww,
            automaticallyReconnect: dw,
            requiresRefresh: !1
          }
        }(null !== ww.rejoin, dw), ww.rejoin, dw), dD(), dw && (Yb = performance.now())
      }))
    }

    function YD() {
      Pm && function(ww, dw) {
        let {
          mesh: xw,
          worldgen: sw,
          modelPool: Kw
        } = ww;
        "landingPage" === dw ? (null === xw || void 0 === xw || xw.stopWorkers(), null === sw || void 0 === sw || sw.stopWorker(), null === Kw || void 0 === Kw || Kw.stopWorkers()) : ((0, Dd.i)(dw) || "inGame" === dw) && (null === xw || void 0 === xw || xw.restartWorkers(), null === Kw || void 0 === Kw || Kw.startWorkers())
      }({
        mesh: sH,
        worldgen: gC,
        modelPool: bH
      }, Dd.c.get("gameState"))
    }

    function tD(ww) {
      ym = ww, Em && cD(Em, ww), vD()
    }

    function cD(ww, dw) {
      ww.style.visibility = dw ? "visible" : "hidden"
    }

    function MD(ww) {
      var dw;
      const xw = ww.roomName,
        sw = null !== (dw = ww.joinOptions.lobbyName) && void 0 !== dw ? dw : null;
      return () => {
        Fm(xw, sw)
      }
    }

    function nD() {
      return xw.e(160).then((() => xw(55927))).then((ww => {
        let {
          invalidateGuestTrafficCode: dw
        } = ww;
        return dw()
      })).catch((ww => {
        console.warn(`${SC} the cached traffic code could not be dropped`, ww)
      }))
    }

    function VD(ww, dw, xw) {
      var Kw, ow, vw;
      let Ow = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Tm) return;
      if ((null === (Kw = vb) || void 0 === Kw ? void 0 : Kw.conn) !== ww) return void(null !== gH && yb.set(ww, {
        code: dw,
        reason: xw
      }));
      fY("lost");
      const Ww = (null === (ow = Dm) || void 0 === ow ? void 0 : ow.conn) !== ww,
        {
          rejoin: Sw,
          game: Cw,
          joinedAt: Hw
        } = vb;
      HD(), uD();
      const bw = (0, wd.e)(dw, (0, Jv.g)(ww));
      if (console.info(`${SC} the game's connection closed with code ${dw} (${null!==(vw=bw.name)&&void 0!==vw?vw:"unrecognised"})`), dw === sw.b.gameOrPluginKick.code || Ow || (0, DK.reportDisconnect)(bw, kC, {
          closeReason: xw,
          sinceJoinedMs: performance.now() - Hw,
          game: Cw
        }), bw.requiresRefresh) {
        const ww = "outdatedVersion" === bw.name,
          xw = new Error(`the game's connection closed with code ${dw}`),
          sw = () => null === vb && null === gH;
        return void yt({
          site: DK.JOIN_SITE,
          error: xw,
          outdated: ww
        }, (() => {
          sw() && ID(bw, null, !1)
        }), {
          stillWanted: sw
        })
      }
      const mw = bw.canReconnect ? Sw : null,
        Dw = null !== mw && (bw.automaticallyReconnect || Ww && Mm && "inactivity" === bw.name) && KD(dw);
      ID(bw, mw, Dw)
    }

    function ID(ww, dw, xw) {
      var Kw;
      let ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (pm) return;
      oO.c.unwantedLeave(xw && null !== dw && 0 === Ib.size), null === (Kw = Vb) || void 0 === Kw || Kw.abort();
      const vw = new AbortController;
      Vb = vw;
      const Ow = null === dw ? null : () => {
        vw.signal.aborted || (vw.abort(), dw())
      };
      if (xw && null !== Ow) {
        const dw = ww.code === sw.b.roomOutOfMemory.code;
        Mb = performance.now(), dw && (nb = Mb);
        const xw = new ex.e(Xs.d, (() => {
          Mb = performance.now(), dw && (nb = Mb), Ow()
        }));
        vw.signal.addEventListener("abort", (() => {
          xw.stop()
        }))
      }
      const Ww = {
        code: ww.code,
        name: ww.name,
        reason: ww.reason,
        reasonKey: ow.reasonKey,
        reconnect: Ow,
        reconnecting: xw,
        requiresRefresh: ww.requiresRefresh,
        canPlayAgain: ow.canPlayAgain
      };
      if (Ib.size > 0)
        for (const sw of [...Ib]) try {
          sw(Ww)
        } catch (Sw) {
          console.error(`${SC} an unwanted-leave listener threw`, Sw)
        } else qd((0, fd.l)(ww, null !== Ow, xw), vw.signal).then((dw => {
          dw && (null !== Ow ? Ow() : ww.requiresRefresh && (0, md.j)())
        }))
    }
    const ND = {
      attachSocket: ww => TD(ww),
      onConnection: ww => (Eb.add(ww), () => {
        Eb.delete(ww)
      }),
      sendRaw: (ww, dw) => {
        const xw = BC;
        return null !== xw && xw.conn === ww && eY(xw, dw)
      },
      leaveRoom: CD,
      closeSocket: ww => {
        var dw;
        (null === (dw = BC) || void 0 === dw ? void 0 : dw.conn) === ww && UD()
      },
      flushNet: iD
    };

    function PD(ww) {
      var dw;
      let {
        aux: xw,
        payload: sw
      } = ww;
      null === (dw = hC) || void 0 === dw || dw.queueOptions(xw, sw)
    }

    function yD(ww, dw) {
      PD(function(ww, dw) {
        return rO = ww ? {
          preventMovement: dw
        } : null, ww ? lO(dw) : {
          aux: Os.sc.AdEnd,
          payload: uO
        }
      }(ww, dw))
    }

    function ED(ww) {
      var dw;
      FH = ww, null === (dw = hC) || void 0 === dw || dw.setUiPrefs(ww)
    }

    function fD(ww, dw) {
      lC.setMaster(ww, dw)
    }

    function JD(ww) {
      var dw;
      ZH = ww, null === (dw = hC) || void 0 === dw || dw.setEnvPrefs(ww)
    }

    function pD(ww) {
      var dw;
      XH = ww, null === (dw = hC) || void 0 === dw || dw.setLookPrefs(ww)
    }

    function TD(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ww.url).origin,
        sw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ww.readyState === WebSocket.CLOSING || ww.readyState === WebSocket.CLOSED) return console.warn(`${SC} a closing or closed socket can't be attached`), null;
      const Kw = hC;
      if (!Kw || Kw.isStopped) return console.warn(`${SC} no core is running to attach a socket to`), ww.close(), null;
      if (null === (0, dd.i)()) return console.warn(`${SC} the game has not started to attach a socket to`), ww.close(), null;
      if (fH > Os.O) return console.warn(`${SC} this core has attached all the sockets it can; reload to play on`), ww.close(), null;
      if (QH && !uH && (NY(Kw, !1, "all"), Kw.isStopped || Tm)) return ww.close(), null;
      UD();
      const ow = fH++;
      if (!zD(Kw, "open", ow, sw ? Os.oc.Resume : 0)) return ww.close(), null;
      sw || (GH = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        OS: Kw.headerWord(Ws.jb.PingSent)
      }, wx.c.reset()), cb = null === gH ? null : {
        join: gH,
        conn: ow,
        activated: !1
      }, ww.binaryType = "arraybuffer";
      const vw = new OK((() => {
          ! function(ww, dw, xw) {
            const sw = BC !== dw || ww.isStopped ? null : jD(dw, MC);
            if (null === sw) return;
            sw.held.route.onSilent(xw), dw.detach(), BC = null, AD(ww, dw, MC, "", !0), dw.ws.close()
          }(Kw, Ow, vw)
        })),
        Ow = {
          ws: ww,
          conn: ow,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: sw,
          token: null,
          detach: () => {
            vw.dispose(), ww.removeEventListener("message", Ww), ww.removeEventListener("open", Sw), ww.removeEventListener("close", Cw)
          }
        },
        Ww = ww => {
          if (ww.data instanceof ArrayBuffer) {
            var dw, xw;
            const Ww = new Uint8Array(ww.data);
            var sw;
            if (vw.heard(), (null === (dw = vb) || void 0 === dw ? void 0 : dw.conn) === ow) null === (sw = Ob) || void 0 === sw || sw.route.onHeard(vw.heardForMs);
            GH.lastMessageAt = performance.now(), GH.bytes += Ww.byteLength, Ow.token = null !== (xw = (0, WK.f)(Ww)) && void 0 !== xw ? xw : Ow.token,
              function(ww, dw, xw) {
                Yt(ww, (() => {
                  ww.rings.net.writeFrame(dw, xw) || ww.crash(Qs.o, `a socket frame of ${xw.byteLength} bytes did not fit the net-in ring`)
                }));
                const sw = ww.rings.net.cursor >= cC;
                !It() && (sw || ww.netWrittenSinceFrame >= tC) && NY(ww, !1, document.hidden ? "all" : "budget", !0, "socket");
                Pt(ww)
              }(Kw, ow, Ww)
          }
        },
        Sw = () => {
          sw || (0, Yw.bb)("wasm_socket_open", performance.now());
          for (const dw of Ow.pending.splice(0)) ww.send(dw);
          Ow.pendingBytes = 0
        },
        Cw = ww => {
          if (BC === Ow && Kw.rings.net.cursor > 0 && NY(Kw, !1, "all"), BC === Ow) {
            if (Ow.detach(), BC = null, AD(Kw, Ow, ww.code, ww.reason) || aD(Kw, Ow)) return;
            zD(Kw, "close", ow), hD(ow, Ow.left), VD(ow, ww.code, ww.reason)
          }
        };
      return ww.addEventListener("message", Ww), ww.addEventListener("open", Sw), ww.addEventListener("close", Cw), BC = Ow, null === (dw = (0, dd.i)()) || void 0 === dw || dw.socketAttached(ow), (0, mw.v)({
        websocketUrl: xw
      }), ow
    }

    function UD() {
      const ww = BC;
      if (!ww) return;
      const dw = hC,
        xw = ww.resume;
      xw && (iD(), BC !== ww) || (BC = null, ww.detach(), ww.ws.close(), null !== dw && (aD(dw, ww) || xw && AD(dw, ww, nC)) || (null !== dw && zD(dw, "close", ww.conn), hD(ww.conn, ww.left)))
    }

    function iD() {
      const ww = hC;
      null !== ww && !ww.isStopped && !Tm && !uH && ww.rings.net.cursor > 0 && NY(ww, !1, "all")
    }

    function aD(ww, dw) {
      var xw;
      if (!dw.resume) return !1;
      const sw = Ob;
      return null !== sw && null !== dw.token && "" !== dw.token && (sw.pendingHold = {
        conn: dw.conn,
        token: `${sw.roomId}:${dw.token}`,
        silent: !1
      }), zD(ww, "close", dw.conn), null === (xw = (0, dd.i)()) || void 0 === xw || xw.socketDetached(dw.conn), !0
    }

    function AD(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const ow = jD(dw, xw);
      if (null === ow) return !1;
      const {
        held: vw,
        token: Ow,
        game: Ww,
        joinedAt: Sw
      } = ow;
      if (!zD(ww, "close", dw.conn, Os.S.Held)) return !0;
      console.warn(`${SC} the game's connection ${Kw?"went silent":`dropped with code ${xw}`}, holding it`);
      const Cw = {
        closeReason: sw,
        sinceJoinedMs: performance.now() - Sw,
        game: Ww
      };
      return (0, DK.reportDisconnect)((0, wd.e)(xw), kC, Cw, Kw ? "silent" : void 0), vw.heldConn = dw.conn, vw.dropCode = xw, vw.pendingHold = {
        conn: dw.conn,
        token: `${vw.roomId}:${Ow}`,
        silent: Kw
      }, uH || NY(ww, !1, "all"), !0
    }

    function jD(ww, dw) {
      const xw = Ob,
        Kw = vb,
        ow = ww.token;
      return null === xw || null === Kw || Tm || ww.left || Kw.conn !== ww.conn || null === ow || "" === ow ? null : (0, sw.j)(dw) && xw.resume.canHoldSeat() ? {
        held: xw,
        token: ow,
        game: Kw.game,
        joinedAt: Kw.joinedAt
      } : null
    }

    function hD(ww, dw) {
      var xw;
      null === (xw = (0, dd.i)()) || void 0 === xw || xw.closeGame(ww), (0, qO.c)().close(ww), dw || (0, mw.v)({
        websocketUrl: null
      })
    }

    function qD() {
      const ww = Db;
      if (null === ww) return;
      const dw = (0, dd.i)();
      Tm || null === dw || dw.jT(ww) ? Db = null : performance.now() - RH.pause >= PC && (RH.pause = performance.now(), console.warn(`${SC} the cmd ring had no room for SetPaused(${ww}): written before the next frame`))
    }

    function uD() {
      const ww = Ob;
      Ob = null, null === ww || void 0 === ww || ww.resume.dispose()
    }

    function rD(ww, dw) {
      var xw, sw;
      const {
        heldConn: Kw
      } = ww, ow = ww.resume.resumingConn;
      ww.heldConn = 0, ww.pendingHold = null, Ob === ww && (Ob = null), ww.route.onDropEnded("left" === dw ? "left" : "lost"), "left" === dw ? ww.resume.leave() : ww.resume.dispose(), 0 === mb || (null === (xw = BC) || void 0 === xw ? void 0 : xw.conn) !== mb || "left" === dw && (null === (sw = BH) || void 0 === sw ? void 0 : sw.conn) === mb || RD(mb), "gaveUp" === dw && 0 !== ow && RD(ow), 0 !== Kw && "refused" !== dw && (console.info(`${SC} the game held through its drop ${"left"===dw?"was left":"is given up"}`), null === hC || hC.isStopped || zD(hC, "close", Kw), hD(Kw, !1))
    }

    function lD(ww, dw) {
      const xw = dw.indexOf(":");
      return {
        roomId: xw < 0 ? ww.roomId : dw.slice(0, xw),
        roomToken: dw.slice(xw + 1)
      }
    }

    function kD(ww) {
      (0, nw.logClientMeasurement)("join_preload", ww, {
        client: "wasm"
      })
    }

    function QD(ww) {
      var dw;
      Wb = ww;
      const xw = ww.replayOffer && bb !== ww.conn;
      Hb = xw ? ww.conn : 0, Sb = xw || Cb.has(ww.conn) ? 0 : ww.conn, kw.admitted(), ww.conn === mb && (mb = 0);
      const sw = Ob;
      null !== sw && (null === (dw = vb) || void 0 === dw ? void 0 : dw.conn) === ww.conn && sw.resume.onInitialInfo(ww)
    }

    function RD(ww) {
      var dw;
      const xw = BC;
      (null === xw || void 0 === xw ? void 0 : xw.conn) === ww && (xw.left = !0, null === (dw = (0, dd.i)()) || void 0 === dw || dw.socketLeft(), (0, mw.v)({
        websocketUrl: null
      }), CD(ww) ? setTimeout((() => {
        BC === xw && UD()
      }), sd.e) : UD())
    }

    function zD(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kw = !1;
      return Yt(ww, (() => {
        const {
          net: ow
        } = ww.rings;
        Kw = "open" === dw ? ow.writeOpen(xw, sw) : ow.writeClose(xw, sw), Kw || ww.crash(Qs.o, `a socket ${dw} did not fit the net-in ring`)
      })), Kw
    }

    function eD(ww, dw) {
      let {
        decline: xw,
        detail: sw,
        details: Kw,
        facts: ow
      } = dw, vw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ow = "noContext" === xw ? "noContext" : "blockedAfterLoss" === xw ? "graphicsLost" : ww;
      (0, DK.showUnsupported)(Ow, "unsupported", sw, {
        details: {
          ...Kw,
          decline: xw
        },
        stillNone: vw,
        facts: ow
      })
    }
    const GD = 1500;

    function FD(ww) {
      return (0, Is.s)(ww) && (0, Is.v)(ww)
    }

    function ZD(ww, dw) {
      const xw = (0, Is.v)(ww),
        sw = xw ? (0, Is.Kb)() : "",
        Kw = (0, Is.sb)(sw),
        ow = (0, Is.ub)(sw),
        vw = Kw || dw && !ow ? "blockedAfterLoss" : xw ? "noContext" : "unsupported",
        Ow = `No WebGPU or WebGL2, and WebGL1 lacks ${ww.missing.join(", ")}`;
      return {
        decline: vw,
        detail: "" === sw ? Ow : `${Ow}; ${sw}`,
        details: {
          missing: ww.missing.join(",")
        },
        facts: {
          lostInTab: String(dw),
          lastDrew: hO(),
          glOnPage: UO()
        },
        retries: "unsupported" !== vw && Pm,
        saysBlocked: Kw,
        saysOff: ow
      }
    }
    const XD = "; again after a reload";

    function BD() {
      try {
        FY()
      } catch (ww) {
        console.warn(`${SC} stopping before the reload threw`, ww)
      }
    }

    function LD(ww) {
      console.warn(`${SC} ${ww}: reloading once more onto the wasm client`), (0, PO.s)(), nY()
    }

    function gD() {
      return Pm && "address" !== Ld.p.reason
    }

    function wY(ww, dw, xw, sw) {
      return Ab(ww, dw, xw, sw)
    }

    function dY() {
      null === qb || null === hC || hC.isStopped || Tm || null !== DH || null === JC || (DH = qb(JC, KY, oY().follow))
    }

    function xY() {
      var ww, dw, xw;
      return null !== (ww = null === (dw = uC) || void 0 === dw || null === (xw = dw.textures) || void 0 === xw ? void 0 : xw.files()) && void 0 !== ww ? ww : null
    }

    function sY(ww) {
      oY().follow((dw => {
        null !== dw && Promise.all([Promise.all([xw.e(300), xw.e(64)]).then((() => xw(55971))), (0, PO.db)()]).then((ww => {
          let [{
            followPagePackFiles: xw
          }, sw] = ww;
          const Kw = null === sw || (0, Is.s)(sw) ? "webgl" : sw.backend;
          xw(dw, KO.c, Kw, (ww => {
            KO.c.setPageFiles(ww)
          }), KY)
        }), (dw => {
          console.warn(`${SC} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, dw), ww()
        }))
      }))
    }

    function KY(ww, dw) {
      console.warn(`${SC} ${ww}`, dw)
    }

    function oY() {
      return qC ??= new WW({
        load: ww => Promise.all([xw.e(300), xw.e(79)]).then((() => xw(55973))).then((dw => {
          let {
            startPageTexturePackFeed: xw
          } = dw;
          return xw(KY, ww)
        })),
        store: ew.h,
        report: ww => {
          GC.then((() => {
            (0, DK.reportTexturePackFeedLoadFailure)(ww, kC)
          }))
        }
      }), qC
    }
    wY.barRows = (ww, dw) => Ab.barRows(ww, dw), wY.textStamp = () => Ab.textStamp();
    const vY = ww => oY().follow(ww);

    function OY() {
      return oY().loaded()
    }
    const WY = function(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Kw = 0;
        return async function(ow, vw) {
          let Ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Ww = ++Kw,
            Sw = sw() + dw,
            Cw = await
          function(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((sw => {
              const Kw = setTimeout((() => {
                sw(null), ww.then((ww => {
                  null !== ww && (ww.joinedWithout(), xw(ww))
                }))
              }), dw);
              ww.then((ww => {
                clearTimeout(Kw), sw(ww)
              }))
            }))
          }(ww(ow), dw, (ww => {
            Ww === Kw && Ow() && vw(ww, sw() + dw).catch((ww => {
              xw("the texture pack step after the join failed", ww)
            }))
          }));
          return null === Cw ? null : vw(Cw, Sw)
        }
      }((ww => (0, ld.m)(ww) ? oY().request() : oY().forJoin()), OW.b, KY),
      SY = function(ww, dw) {
        let xw = !1;
        return {
          setGamePackConfirm: ww => {
            xw = null !== ww, dw(ww)
          },
          packStep: (dw, sw, Kw) => ww(dw, sw, (() => xw && Kw()))
        }
      }(WY, (ww => {
        oY().setGamePackConfirm(ww)
      }));

    function CY(ww) {
      SY.setGamePackConfirm(ww)
    }

    function HY() {
      if (Tm || null !== Qb || null === ub || null === kb) return;
      const {
        backend: ww,
        canvas: dw,
        fallbackReason: xw,
        adapterVendor: sw
      } = kb, Kw = ub;
      ub = null;
      try {
        Qb = Kw({
          backend: ww,
          canvas: dw,
          fallbackReason: xw,
          adapterVendor: sw,
          joinedGame: () => Tm ? null : BH,
          canSend: () => !Tm && null !== BH && BH.conn === Sb,
          inGame: DY,
          inFrame: () => uH,
          frameNowMs: () => uH ? JH : performance.now(),
          shaderPackReach: () => {
            var ww, dw;
            return null !== (ww = null === (dw = nH) || void 0 === dw ? void 0 : dw.reachInJoinedGame()) && void 0 !== ww ? ww : null
          },
          shaderPackImpl: () => {
            var ww, dw;
            return null !== (ww = null === (dw = nH) || void 0 === dw ? void 0 : dw.implInJoinedGame()) && void 0 !== ww ? ww : null
          },
          shaderPackSpotFrames: () => {
            var ww, dw;
            return null !== (ww = null === (dw = hC) || void 0 === dw ? void 0 : dw.shaderPackSpotFrames()) && void 0 !== ww ? ww : null
          },
          mF: () => YH,
          msaa: () => lb > 1,
          writeCmd: (ww, dw, xw) => null !== JC && JC(ww, dw, xw),
          sendWrittenCmds: VY,
          takeFailedMeshJobs: () => {
            var ww, dw;
            return null !== (ww = null === (dw = sH) || void 0 === dw ? void 0 : dw.takeFailedMeshJobs()) && void 0 !== ww ? ww : 0
          },
          readLoadCounts: ww => {
            var dw, xw;
            return null !== (dw = null === (xw = hC) || void 0 === xw ? void 0 : xw.readLoadCounts(ww)) && void 0 !== dw && dw
          },
          readWorldgenCounts: ww => {
            var dw, xw;
            return null !== (dw = null === (xw = hC) || void 0 === xw ? void 0 : xw.readWorldgenCounts(ww)) && void 0 !== dw && dw
          },
          mainStalled: (ww, dw, xw, sw) => {
            (0, DK.reportMainStall)(ww, dw, xw, sw, kC)
          },
          YF: ww => {
            var dw, xw, sw;
            return null !== (dw = null === (xw = ib) || void 0 === xw || null === (sw = xw.YF) || void 0 === sw ? void 0 : sw.call(xw, ww)) && void 0 !== dw ? dw : -1
          }
        })
      } catch (ow) {
        console.error(`${SC} the frame telemetry didn't start`, ow)
      }
    }

    function bY(ww, dw) {
      try {
        var xw, sw, Kw;
        const ow = fb && null !== (xw = null === (sw = hC) || void 0 === sw || null === (Kw = sw.lastHeader) || void 0 === Kw ? void 0 : Kw.renderPending) && void 0 !== xw ? xw : 0;
        ww && fb && null !== hC && (0, sv.h)() && (0, sv.n)(hC.headerWord(Ws.jb.GpuTimed), hC.headerWord(Ws.jb.GpuFrameUs)), (0, sv.i)(dw, ww, DY() && !(null !== rO), ow)
      } catch (ow) {
        (0, sv.D)("frame", ow), console.error(`${SC} the quality steps stopped`, ow)
      }
    }

    function mY(ww) {
      const dw = (0, dd.i)();
      return !(null === dw || void 0 === dw || !dw.isCoreRunning) && dw.api.readPosition(dw.api.localId, ww)
    }

    function DY() {
      return null !== BH && Dm === BH && !Tm
    }

    function YY(ww) {
      const dw = Qb;
      Qb = null;
      try {
        null === dw || void 0 === dw || dw.stop()
      } catch {}
      console.error(`${SC} the frame telemetry threw: it stops`, ww)
    }

    function tY(ww) {
      var dw, xw, sw, Kw;
      if ((0, qO.c)().fire(ww), "message" === ww.type) {
        if (lH++, ww.yO === Os.hd.ERROR && null !== gH) {
          var ow;
          const {
            text: dw,
            dropsCache: xw
          } = (0, wd.j)((new TextDecoder).decode(ww.payload));
          Nb ||= xw, (null === (ow = cb) || void 0 === ow ? void 0 : ow.conn) === ww.conn && (Pb = dw)
        } else if (ww.yO === Ws.Wc.ResumeComplete) {
          var vw;
          bb = ww.conn, ww.conn === Hb && (Hb = 0, Sb = Cb.has(ww.conn) ? 0 : ww.conn), null === (vw = Ob) || void 0 === vw || vw.resume.onResumeComplete(ww.conn)
        }
        return
      }
      ww.phase === Os.U.Left ? kH = ww.conn : ww.phase === Os.U.Activated && (null === (dw = cb) || void 0 === dw ? void 0 : dw.conn) === ww.conn ? cb.activated = !0 : ww.phase === Os.U.Resumed ? function(ww) {
        var dw, xw;
        mb = ww;
        const sw = Ob;
        if (null === sw || 0 === sw.heldConn || (null === (dw = BC) || void 0 === dw ? void 0 : dw.conn) !== ww || !BC.resume || null === vb) return;
        console.info(`${SC} the game resumed on conn ${ww}, waiting for its InitialInfo`);
        const Kw = sw.heldConn;
        sw.heldConn = 0, BC.resume = !1, vb.conn = ww, (null === (xw = sb) || void 0 === xw ? void 0 : xw.conn) === Kw && (sb = {
          conn: ww,
          info: sb.info
        }), wx.c.apply({
          shopInfo: null,
          _shopVersion: kd.d
        })
      }(ww.conn) : ww.phase === Os.U.Held ? function(ww) {
        var dw;
        const xw = Ob,
          sw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.pendingHold) && void 0 !== dw ? dw : null;
        if (null !== xw && null !== sw && sw.conn === ww) return xw.pendingHold = null, xw.heldConn = ww, mb = 0, console.warn(`${SC} the core holds the game, reconnecting`), xw.route.onDropped(sw.silent), void xw.resume.onDropped(sw.token);
        if (ww === mb) {
          mb = 0;
          const dw = hC;
          null === dw || dw.isStopped || (console.info(`${SC} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), zD(dw, "close", ww))
        }
      }(ww.conn) : ww.phase === Os.U.Closed && (null === (xw = Ob) || void 0 === xw || null === (sw = xw.pendingHold) || void 0 === sw ? void 0 : sw.conn) === ww.conn && (Ob.heldConn === ww.conn ? function(ww) {
        const dw = ww.heldConn,
          xw = ww.dropCode;
        rD(ww, "refused"), console.info(`${SC} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          hD(dw, !1), VD(dw, xw, "", !0)
        }))
      }(Ob) : Ob.pendingHold = null), ww.phase !== Os.U.Held && ww.phase !== Os.U.Left && ww.phase !== Os.U.Closed || (Cb.add(ww.conn), ww.conn === Sb && (Sb = 0));
      const Ow = Object.keys(Os.U).find((dw => Os.U[dw] === ww.phase)),
        Ww = 0 === ww.code ? "" : ` (code ${ww.code})`;
      console.info(`${SC} conn ${ww.conn}: ${null!==Ow&&void 0!==Ow?Ow:ww.phase}${Ww}, ${lH} raw messages so far`), (null === (Kw = BH) || void 0 === Kw ? void 0 : Kw.conn) !== ww.conn || ww.phase !== Os.U.Left && ww.phase !== Os.U.Closed || SD(null), xb !== ww.conn || ww.phase !== Os.U.Left && ww.phase !== Os.U.Closed || (xb = null, null === BH && null === gH && oO.c.setGame(void 0));
      for (const Cw of [...Eb]) try {
        Cw(ww.conn, ww.phase, ww.code)
      } catch (Sw) {
        (0, Ss.q)(Sw, `${SC} a connection listener threw`)
      }
    }

    function cY(ww, dw, xw, sw, Kw, ow) {
      var vw;
      if ((0, PO.f)()) return;
      (0, NO.c)(ib);
      const Ow = dw === Os.rd.WEBGPU,
        Ww = sw === Os.rd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        Sw = sw === Os.rd.RESTORE_LOST,
        Cw = (0, ys.h)(ib),
        Hw = Ow && "lost" === Ww && function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, tx.j)((0, Dx.h)()),
            xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== dw || void 0 === ww || !(0, Nx.r)(ww)) && (0, yx.h)(Ex, xw, fx)
        }(null === Cw || void 0 === Cw ? void 0 : Cw.message),
        mw = Ow && (0, tx.m)(pb.adapter, xw, "lost" === Ww, Sw && !Hw);
      null === (vw = zb) || void 0 === vw || vw.reload(Ow, xw, Ww, null === Cw || void 0 === Cw ? void 0 : Cw.message);
      const Dw = Ow && !Hw ? (0, Is.wb)(Ww, Kw, Cw) : null;
      if (null !== Dw) {
        (0, DK.countRenderLost)(Ww, Cw, pb);
        const dw = void 0 === Cw ? "" : ` (${Cw.message})`;
        return void ww.crash(DK.RENDER_RELOAD_SITE, new Error(`${(0,DK.renderReloadMessage)("webgpu",Ww,xw)} and ${Dw}${dw}`))
      }
      const Yw = Ow ? "webgpu" : "webgl1" === ow ? "webgl1" : "webgl";
      if ("lost" === Ww && (0, PO.C)(), !Ow) {
        if (Im.gaveUp(), !(0, Ld.h)()) {
          (0, DK.countRenderLost)(Ww, Cw, pb);
          const dw = void 0 === Cw ? "" : ` (${Cw.message})`;
          return void ww.crash(DK.RENDER_RELOAD_SITE, new DK.GraphicsLostError(`${(0,DK.renderReloadMessage)(Yw,Ww,xw)} and ${Ld.f}${dw}`))
        }
        console.warn(`${SC} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, DK.reportRenderReload)(Yw, xw, kC, {
        from: "game",
        cause: Ww,
        restoreLost: Sw,
        adapterRemembered: mw,
        error: Cw,
        context: pb,
        session: St(ww.sunShadowsHeld()),
        hiddenRestores: Jx.d.restored,
        hiddenKillRetry: Hw,
        hiddenRestoreFallback: sw === Os.rd.LOST ? Jx.d.fallback : null
      }), (0, PO.s)();
      const tw = () => {
        Ow && "lost" !== Ww ? MY() : Nm.reload(MY, Ow)
      };
      (0, bw.f)() ? (0, vx.c)().then(tw): tw()
    }

    function MY() {
      (0, PO.s)(), Nm.forget(), null === BH && null === gH || (0, qK.h)(), queueMicrotask((() => {
        BD(), (0, bw.f)() && Vm.hold(!0), nY()
      }))
    }

    function nY() {
      const ww = () => {
        (0, vx.f)().then(md.j)
      };
      (0, DK.flushCrashReports)(md.b).then(ww, ww)
    }

    function VY() {
      const ww = hC;
      null === ww || ww.isStopped || null === BC || uH || !ww.hasPendingCommands() || NY(ww, !1, "budget")
    }

    function IY(ww) {
      var dw;
      const xw = BH;
      ww.persisted || null === xw || (null === (dw = BC) || void 0 === dw ? void 0 : dw.conn) !== xw.conn || BC.left || xw.leave()
    }

    function NY(ww, dw, sw) {
      let Kw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const vw = uH;
      uH = !0;
      try {
        const Ow = ww.rings.net.cursor >= cC;
        Ow && "all" !== sw && !document.hidden && dt("backlog", `a shown tab's net-in is ${ww.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ww, dw, sw, Kw, ow, vw) {
          var Ow, Ww, Sw, Cw, Hw;
          if (Tm) return !1;
          const bw = "animationFrame" === ow && !vw,
            mw = performance.now();
          if (Yt(ww, yY), Tm || ww.isStopped) return !1;
          RY() && yH("modelsIn");
          qD(), JH = performance.now();
          const Dw = JH;
          kH = null, QH = !1, (0, Fx.R)(), null === (Ow = SH) || void 0 === Ow || Ow.beforeFrame(), tv(JH, ww), (0, Fx.I)(JH, EY), qH = !0;
          const tw = dw && QY();
          var nw;
          null !== QC && null !== Jx.d.beforeFrame(QC, JH, "game", tw) && (null === (nw = Ub) || void 0 === nw || nw(ww));
          let Vw;
          const Iw = aH;
          aH = bw ? iH : UH;
          try {
            Vw = ww.frame(JH, tw, sw)
          } finally {
            qH = !1, aH = Iw
          }
          if (!Vw) return !1;
          const Nw = ww.lastFrameKind;
          null === (Ww = zb) || void 0 === Ww || Ww.frame(ww, Nw, {
            enteredMs: mw,
            coreStartMs: Dw,
            caller: ow,
            netAll: sw,
            nested: vw,
            skippedAnimationFrames: rH
          }), vw || (rH = 0);
          rb.observe(null !== (Sw = null === (Cw = ww.lastHeader) || void 0 === Cw ? void 0 : Cw.chunksCancelled) && void 0 !== Sw ? Sw : 0);
          const Pw = (0, Vx.e)(Nw);
          (function(ww) {
            null !== aW && aW.afterFrame(performance.now(), ww)
          })(Pw), null === (Hw = eb) || void 0 === Hw || Hw.frame(ww, JH), dw && (cm = Pw);
          Pw && ((0, Zd.e)(), (0, Dx.e)(JH), AH = JH, Sm.frame(JH), nm.end());
          !vw && (0, sv.h)() && (0, sv.p)(performance.now() - Dw, bw);
          if (null !== Qb) try {
            Qb.frameRan(ww, JH, performance.now(), Nw)
          } catch (Ew) {
            YY(Ew)
          }
          "drawn" === Nw && kY() && function() {
            for (const ww of [...nO]) ww()
          }();
          ww.forEachNetOut(zY);
          const yw = BC;
          null !== kH && (null === yw || void 0 === yw ? void 0 : yw.conn) === kH && eY(yw, sd.l);
          lY(ww), Ym.watching && function(ww) {
            const dw = Ym.frame(Dm, ww.headerWord(Ws.jb.LoadSteps));
            if (null === dw) return;
            setTimeout((() => {
              BH === dw && Dm !== dw && (0, Yw.A)()
            }), 0)
          }(ww);
          (function(ww) {
            const dw = 0 !== (ww.headerWord(Ws.jb.LoadSteps) & Ws.wb.JoinPreload);
            dw !== db && (db = dw, (0, DK.setCrashAdPreload)(dw), (0, VK.fb)())
          })(ww), dw && (! function(ww) {
            var dw, sw, Kw, ow, vw, Ow;
            if (null === BH || !QY()) return;
            const Ww = ww.headerWord(Ws.jb.LoadSteps);
            null === om || Dm === BH && !om.frame(JH, 0 !== (Ww & Ws.xb.TerrainDrawn)) || (om = null);
            null === Om || Dm === BH && !Om.frame(JH) || (Om = null);
            null !== (dw = Wm) && void 0 !== dw && dw.frame(JH) && (Wm = null);
            if (0 === (Ww & Ws.wb.PlayerBound)) return;
            const Sw = ww.lastHeader,
              Cw = !fb || 0 === (null === Sw || void 0 === Sw ? void 0 : Sw.renderPending);
            !Lb && Cw && (Lb = !0, performance.mark(YC));
            if (Dm === BH) return;
            const Hw = null !== (sw = null === Sw || void 0 === Sw ? void 0 : Sw.firstView) && void 0 !== sw ? sw : Os.pb.NotYet;
            if (fb && Hw === Os.pb.NotYet) return void(0, RK.n)();
            const bw = !0 === (null === (Kw = (0, dd.i)()) || void 0 === Kw ? void 0 : Kw.isSessionLive);
            if (Bb && (0, PO.K)()) {
              const ww = bw && !document.hidden && 0 !== (Ww & Ws.wb.ProgramsAlone);
              dm.frame(BH, performance.now(), ww)
            }
            if (Bb && (!bw || !Cw)) return;
            var mw;
            Dm = BH, nm.shown(), (0, SO.c)().view(), fb && null !== vb && (0, yv.e)(vb.game, null !== (mw = ww.firstViewTerrainCodes()) && void 0 !== mw ? mw : []);
            const Dw = BH;
            if (setTimeout((() => {
                if (BH === Dw) {
                  const ww = performance.now();
                  (0, RK.m)((() => {
                    BH === Dw && (0, Yw.w)(ww)
                  }))
                }
              }), 0), null === (ow = nH) || void 0 === ow || ow.playable(), function() {
                clearTimeout(XC), XC = setTimeout((() => {
                  DY() && Mt((ww => {
                    let {
                      prefetchWorldgenWorker: dw
                    } = ww;
                    dw()
                  }))
                }), fC)
              }(), Rx(Dw, nt), Bb) return void((0, PO.K)() && (0, Yw.N)(dm.ms));
            Bb = !0, (0, DK.countGlOpenBack)(), Cm.done(), Sm.shown(), performance.mark(kO.b), null === (vw = eb) || void 0 === vw || vw.view(), (0, co.m)("render") && Promise.all([xw.e(106), xw.e(67)]).then((() => xw(8227))).then((ww => {
              let {
                renderDebugPlayable: dw
              } = ww;
              dw()
            }), (ww => {
              console.warn("The render debug topic didn't load", ww)
            }));
            const tw = Math.round(performance.now()),
              nw = ww.readViewQueuedPrograms();
            null !== nw && (0, Yw.bb)("wasm_view_links", tw, (0, Mw.Tc)(nw));
            const Vw = null === Km || null === xm ? 0 : Math.max(0, xm - Km),
              Iw = null === Km ? null : Math.max(0, tw - Km),
              Nw = fb ? ww.readFirstViewWait(Vw, null !== Iw && void 0 !== Iw ? Iw : 0) : null;
            null !== Nw && (0, Yw.ab)(Nw);
            fb && (0, Ev.h)(ww);
            let Pw = null;
            if (fb && Hw !== Os.pb.Drawn) {
              const dw = Hw === Os.pb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: xw
                } = qY(ww);
              if (console.warn(`${SC} playable at ${tw} ms on the first view's ${dw} backstop, ${xw}: it wasn't drawn whole in time`), Pw = {
                  backstop: dw,
                  cause: xw
                }, (0, Yw.bb)("wasm_view_backstop", tw, `${dw}:${xw}`), "held_draws" === dw && (Om = function(ww, dw) {
                  const xw = qW(ww);
                  return (0, Yw._)({
                    rows: xw,
                    atView: !0
                  }), 1 === xw.length && xw[0].value.startsWith("held_n:") ? new hW(ww, dw) : null
                }((() => ww.takeHeldRows()), tw)), "long" === dw) {
                var yw, Ew;
                const dw = null !== (yw = null === (Ew = vb) || void 0 === Ew ? void 0 : Ew.game) && void 0 !== yw ? yw : "";
                om = new uK.c((() => {
                  const {
                    cause: xw,
                    census: sw
                  } = qY(ww);
                  (0, DK.reportFirstViewNoTerrain)(dw, xw, sw, function(ww) {
                    var dw, xw, sw, Kw, ow, vw;
                    let Ow = "closed";
                    !0 === (null === (dw = Ob) || void 0 === dw ? void 0 : dw.resume.isResuming()) ? Ow = "held" : (null === (xw = BC) || void 0 === xw ? void 0 : xw.ws.readyState) === WebSocket.OPEN && (Ow = "open");
                    const Ww = performance.now(),
                      {
                        at: Sw,
                        lastMessageAt: Cw,
                        bytes: Hw,
                        OS: bw
                      } = GH;
                    return {
                      connection: Ow,
                      sinceServerMessageMs: null === Cw ? null : Ww - Cw,
                      chunks: ww.readFirstViewChunks(),
                      worldgen: null !== (sw = null === (Kw = gC) || void 0 === Kw ? void 0 : Kw.state) && void 0 !== sw ? sw : "idle",
                      worldgenWaiting: null === gC ? 0 : gC.waiting,
                      pingSentId: ww.headerWord(Ws.jb.PingSent),
                      pingIdAtJoin: bw,
                      pingAnswered: null !== (ow = null === (vw = Qb) || void 0 === vw ? void 0 : vw.lastAnsweredPing()) && void 0 !== ow ? ow : null,
                      wsBufferedBytes: null === BC ? null : BC.ws.bufferedAmount,
                      netOutDropped: eH,
                      bytesReceived: Hw,
                      sinceJoinMs: null === Sw ? null : Ww - Sw
                    }
                  }(ww), kC), (0, Bd.s)("noTerrain")
                }))
              }
            } else console.info(`${SC} playable at ${tw} ms${fb?"":" (no renderer)"}`);
            Wm = KW({
              readCounts: ww => {
                var dw, xw, sw;
                return (null === (dw = BH) || void 0 === dw ? void 0 : dw.conn) === Sb && null !== (xw = null === (sw = hC) || void 0 === sw ? void 0 : sw.readFillCounts(ww)) && void 0 !== xw && xw
              },
              readPosition: mY,
              renderDistance: Kt
            }, tw), null === (Ow = zb) || void 0 === Ow || Ow.playable({
              at: tw,
              sinceBoundMs: Iw,
              rendererBound: fb,
              shownBy: Pw
            }), setTimeout(hb, 0), (0, Kx.i)().catch((ww => {
              console.error(`${SC} item sprites didn't load, so item particles show the missing texture`, ww)
            })), Zv.e.warm()
          }(ww), Pw && null !== BH && 0 !== (ww.headerWord(Ws.jb.LoadSteps) & Ws.xb.MeshLanded) && (tm = BH), (0, Xv.i)(null !== BH && tm === BH && Dm !== BH), (0, Xv.j)(null !== BH), (0, Xv.l)(null !== BH && Dm === BH));
          (0, Qs.H)(ww, {
            worldgen: gC,
            mesh: sH
          }),
          function(ww) {
            ww.forEachEvent(Mv);
            for (const dw of cv) try {
              (0, bv.c)(dw)
            } catch (Ew) {
              if ((0, Ss.i)(Ew)) {
                ww.crashOn(Qs.h, Ew);
                break
              }
              console.error(`${Dv} an input action listener threw`, Ew)
            }
            cv.length = 0
          }(ww), Kw && (0, nx.b)();
          return !ww.isStopped
        }(ww, dw, "all" === sw || Ow, Kw, ow, vw)
      } finally {
        uH = vw, vw || (TH = performance.now(), vD())
      }
    }

    function PY(ww) {
      console.error(`${SC} a frame-start listener threw`, ww)
    }

    function yY() {
      var ww, dw, xw, sw;
      null === (ww = HH) || void 0 === ww || ww.drain(JC, pC), null === (dw = tH) || void 0 === dw || dw.drain(JC), null === (xw = cH) || void 0 === xw || xw.drain(performance.now()), jb(JC), null === (sw = DH) || void 0 === sw || sw.drain()
    }

    function EY(ww) {
      console.error(`${SC} a before-frame listener threw`, ww)
    }

    function fY(ww) {
      var dw, xw;
      const sw = hC;
      if (null === sw) return;
      if (UY()) return void Sm.shown();
      const Kw = Sm.end(ww, performance.now());
      if (null === Kw) return;
      const {
        cause: ow,
        census: vw,
        loadSteps: Ow
      } = qY(sw), Ww = {
        cause: ow,
        bound: 0 !== (Ow & Ws.wb.PlayerBound),
        preload: 0 !== (Ow & Ws.wb.JoinPreload),
        startupLoaded: QY(),
        renderPending: null !== (dw = null === (xw = sw.lastHeader) || void 0 === xw ? void 0 : xw.renderPending) && void 0 !== dw ? dw : 0,
        wait: sw.readFirstViewWait(0, 0),
        canvasEmpty: null !== kb && (0, rK.e)(kb.element, kb.canvas)
      };
      Ww.bound && null === Ww.wait && console.warn(`${SC} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, DK.reportFirstViewUnshown)(mm, Kw, Ww, vw, kC), "hidden" !== ww && "pagehide" !== ww || (0, DK.flushCrashReports)(md.b)
    }

    function JY() {
      document.hidden ? (Mm = !0, dm.hidden(performance.now()), fY(TY())) : Sm.pageShown(performance.now())
    }

    function pY() {
      fY(document.hidden ? TY() : "pagehide")
    }

    function TY() {
      return (0, es.d)(performance.now()) ? "ad" : "hidden"
    }

    function UY() {
      var ww;
      return !0 === (null === (ww = hC) || void 0 === ww ? void 0 : ww.isStopped) || Tm || (0, PO.f)()
    }

    function iY() {
      var ww, dw, xw;
      return null !== (ww = null !== (dw = null === (xw = vb) || void 0 === xw ? void 0 : xw.game) && void 0 !== dw ? dw : wb) && void 0 !== ww ? ww : ""
    }

    function aY() {
      Hm || (Hm = !0, Cm.start(performance.now(), document.hidden, RC && null !== hC ? "core_ready" : "boot") && (bm = !0, document.addEventListener("visibilitychange", jY), window.addEventListener("pagehide", hY), Pm && (Ww.m.subscribe("leftPlayPage", (() => {
        AY("left")
      })), Ww.m.subscribe("joinFailed", (() => {
        Cm.done()
      }))), (0, DK.warmCrashCounts)()))
    }

    function AY(ww) {
      var dw, xw;
      if (UY() || "left" !== ww && Pm && !(0, zs.g)(window.location.pathname)) return void Cm.done();
      const sw = performance.now(),
        Kw = Cm.end(ww, sw);
      if (null === Kw) return;
      const ow = null !== (dw = null === (xw = (0, bw.e)()) || void 0 === xw ? void 0 : xw.endedAt) && void 0 !== dw ? dw : null,
        vw = (0, bw.f)() ? "showing" : null !== ow && ow >= sw - Kw.waitedMs ? "shown" : "none";
      (0, DK.reportBootUnshown)(iY(), Kw, {
        matchmaking: (0, xx.d)(),
        pack: (0, tw.b)(),
        videoAd: vw
      }, kC), "hidden" !== ww && "pagehide" !== ww || (0, DK.flushCrashReports)(md.b)
    }

    function jY() {
      document.hidden ? AY("hidden") : Cm.pageShown(performance.now())
    }

    function hY() {
      AY(document.hidden ? "hidden" : "pagehide")
    }

    function qY(ww) {
      const dw = (0, dd.i)(),
        xw = (0, dd.w)(),
        sw = null === dw || null === xw ? null : xw.readDrawCensus(dw.api),
        Kw = ww.headerWord(Ws.jb.LoadSteps);
      return {
        cause: (0, uK.n)(Kw, sw),
        census: sw,
        loadSteps: Kw
      }
    }
    const uY = {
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

    function rY(ww) {
      return Object.entries(uY).filter((dw => {
        let [xw] = dw;
        return 0 !== (ww & Ws.xb[xw])
      })).map((ww => {
        let [, dw] = ww;
        return dw
      }))
    }

    function lY(ww) {
      var dw;
      if (Bb) return void
      function(ww) {
        var dw;
        const xw = !0 === (null === (dw = cb) || void 0 === dw ? void 0 : dw.activated) ? cb.join : null,
          sw = wm.take(ww.headerWord(Ws.jb.LoadSteps), {
            activated: xw,
            joining: gH,
            joined: null !== BH
          });
        if (0 === sw) return;
        const Kw = performance.now();
        for (const ow of rY(sw))(0, Yw.M)(ow, Kw)
      }(ww);
      if (null === xm && QY() && (xm = performance.now()), null === BH || 0 === (ww.headerWord(Ws.jb.LoadSteps) & Ws.wb.PlayerBound) ? Km = null : Km ??= performance.now(), null === gH && null === BH) return;
      null === xm || sm || (sm = !0, (0, Yw.bb)("wasm_startup_loaded", xm));
      let xw = 0;
      null !== BH ? xw = -1 : !0 === (null === (dw = cb) || void 0 === dw ? void 0 : dw.activated) && (xw = ~Ws.xb.TerrainDrawn);
      const sw = ww.headerWord(Ws.jb.LoadSteps) & xw & ~gb;
      if (0 === sw) return;
      gb |= sw;
      const Kw = performance.now();
      0 !== (sw & Ws.xb.PlayerChunk) && (Cm.done(), Sm.playerChunk(Kw, document.hidden), mm = iY(), (0, DK.warmCrashCounts)());
      for (const ow of rY(sw))(0, Yw.bb)(ow, Kw)
    }

    function kY() {
      return fb && QY()
    }

    function QY() {
      return MH && RY()
    }

    function RY() {
      return null === HH || HH.startupDone
    }

    function zY(ww, dw) {
      const xw = BC;
      (null === xw || void 0 === xw ? void 0 : xw.conn) === ww ? eY(xw, dw) : eH++
    }

    function eY(ww, dw) {
      const {
        ws: xw
      } = ww;
      return xw.readyState === WebSocket.OPEN ? (xw.send(dw), !0) : xw.readyState === WebSocket.CONNECTING && ww.pendingBytes + dw.byteLength <= NC ? (ww.pending.push(dw.slice()), ww.pendingBytes += dw.byteLength, !0) : (eH++, !1)
    }

    function GY() {
      return null !== BH && kY()
    }

    function FY() {
      var ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw, nw, Vw;
      Tm = !0, Vm.stop(), nm.end(), null === (ww = Wm) || void 0 === ww || ww.stopped(), Wm = null, (0, bW.endLookDebugTake)(), aW = null, uD(), (0, Fx.P)().unlockPointer(), (0, Fx.L)(null), null === (dw = CH) || void 0 === dw || dw(), CH = null, null === (xw = (0, dd.w)()) || void 0 === xw || xw.followCursorAim(null), (0, nx.E)(), (0, dd.f)(), lC.stop(), null === (sw = Fb) || void 0 === sw || sw(), Fb = null, null === (Kw = Zb) || void 0 === Kw || Kw(), Zb = null, null === (ow = Xb) || void 0 === ow || ow(), Xb = null, (0, SO.o)(), null === (vw = Qb) || void 0 === vw || vw.stop(), Qb = null, null === (Ow = Rb) || void 0 === Ow || Ow.stop(), Rb = null, (0, zK.l)(null), null === (Ww = LC) || void 0 === Ww || Ww(), LC = null, null === (Sw = gC) || void 0 === Sw || Sw.stop(), gC = null, null === (Cw = sH) || void 0 === Cw || Cw.stop(), sH = null, null !== (Hw = uC) && void 0 !== Hw && null !== (bw = Hw.textures) && void 0 !== bw && bw.assets && (0, xO.j)(null), null === (mw = uC) || void 0 === mw || mw.stop(), uC = null, rC = null;
      const Iw = KH;
      KH = null, Iw && (Iw.stop(), mt(Iw)), null === (Dw = tH) || void 0 === Dw || Dw.dispose(), tH = null, null === (Yw = cH) || void 0 === Yw || Yw.dispose(), cH = null, HH = null, null === (tw = mH) || void 0 === tw || tw(), mH = null, null === (Mw = WH) || void 0 === Mw || Mw(), WH = null, null !== hH && (clearTimeout(hH), hH = null), null === (nw = SH) || void 0 === nw || nw.stop(), SH = null, dD(), oO.c.release(), UD();
      const Nw = DH;
      DH = null;
      try {
        null === Nw || void 0 === Nw || Nw.dispose()
      } catch (Pw) {
        console.warn(`${SC} the sky's images didn't release`, Pw)
      }(0, Bv.j)(null), null === (Vw = AC) || void 0 === Vw || Vw.pagePreviews().endSession(null === (0, Qd.l)())
    }

    function ZY(ww) {
      if (!(0, Sw.h)() || null !== jm) return;
      let dw = null,
        xw = null,
        sw = !1,
        Kw = !1;
      const ow = {
        cancel: () => {
          var ww;
          sw = !0, Kw || (0, SO.c)().releaseHeld(), null !== dw && (clearTimeout(dw), dw = null), null === (ww = xw) || void 0 === ww || ww(), xw = null, jm === ow && (jm = null)
        }
      };
      jm = ow;
      let vw = performance.now();
      const Ow = () => {
          dw = setTimeout(Ww, 500)
        },
        Ww = () => {
          var Ww, Cw;
          if (dw = null, sw) return;
          const Hw = (bw = function(ww) {
            var dw, xw;
            const sw = hC;
            return {
              on: (0, Sw.h)(),
              playPage: Pm,
              sessionLive: RC && null !== sw && !sw.isStopped && !Tm && !Am,
              inGame: null !== BH || null !== gH || null !== cb,
              replay: ww,
              leaveShown: null !== Vb || null !== Ob,
              socketOpen: null !== BC && !BC.left,
              leaveUnwalked: QH || uH || qH,
              previewsOpen: null !== AC && !AC.pagePreviews().canDropInstance(),
              previewsStopped: null !== (dw = null === (xw = AC) || void 0 === xw ? void 0 : xw.pagePreviews().isStopped) && void 0 !== dw && dw,
              loaderCan: (0, Rd.b)()
            }
          }(ww())).on ? bw.playPage ? bw.sessionLive ? bw.inGame ? {
            reason: "inGame",
            wait: "never"
          } : bw.replay ? {
            reason: "replay",
            wait: "never"
          } : bw.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : bw.loaderCan ? bw.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : bw.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : bw.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : bw.previewsOpen ? {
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
          var bw;
          if (null === Hw) return Kw = !0, ow.cancel(), void
          function() {
            var ww, dw, xw, sw, Kw, ow, vw, Ow;
            const Ww = hC;
            if (null === Ww) return;
            const Sw = performance.now();
            let Cw = null;
            try {
              Cw = (0, Qd.p)()
            } catch {
              Cw = null
            }
            const Hw = null === Cw ? 0 : Cw.buffer.byteLength / 1048576;
            Ww.retire(), FY(), null === (ww = am) || void 0 === ww || ww(), am = null;
            const bw = null === (dw = null === (xw = AC) || void 0 === xw ? void 0 : xw.pagePreviews().dropInstance()) || void 0 === dw || dw;
            null === (sw = im) || void 0 === sw || null === (Kw = sw.__destroy_into_raw) || void 0 === Kw || Kw.call(sw), im = null, (0, ws.u)(null), hC = null, QC = null, JC = null, pC = null, fb = !1, ib = null, (0, Ix.f)(null), Jb = null, kb = null, nH = null, MH = !1, Gm.forgetInstance(), null === (ow = AC) || void 0 === ow || ow.pageBuiltInAnimationPack().forgetInstance(), null === (vw = Gx.wasmNetReady) || void 0 === vw || vw.call(Gx, (() => 0)), delete window[FO], oH = null;
            const mw = fm;
            fm = null, null !== mw && ix.b.drop(mw.surface);
            if (Jm = null === mw ? 0 : px(mw), null === (Ow = Em) || void 0 === Ow || Ow.remove(), Em = null, !bw) return void LD("the previews kept the page's renderer as the core recycled");
            try {
              var Dw;
              null === (Dw = Cw) || void 0 === Dw || Dw.grow(0)
            } catch (Yw) {
              console.warn(`${SC} the old core's memory would not detach its views`, Yw)
            }
            if ((0, gO.i)(), !(0, Rd.r)()) return void LD("the loader kept the core's instance as it recycled");
            Cw = null, RC = !1, GC = eC(), Tm = !1, Am = !0, hm++, lC.resume(), (0, PO.e)(), globalThis.__bloxdCoreRecycles = hm, console.info(`${SC} core recycled: ${Hw.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Sw)} ms`)
          }();
          const mw = null !== (Ww = null === (Cw = AC) || void 0 === Cw ? void 0 : Cw.pagePreviews()) && void 0 !== Ww ? Ww : null;
          if ("previews" !== Hw.wait || null === mw) return "poll" !== Hw.wait || performance.now() - vw >= 15e3 ? (ow.cancel(), void console.info(`${SC} core kept: ${Hw.reason}`)) : void Ow();
          xw = mw.onIdle((() => {
            xw = null, sw || (vw = performance.now(), Ow())
          }))
        };
      (0, Sw.d)().then((ww => {
        if (!sw) {
          if (null !== ww) return ow.cancel(), void console.info(`${SC} core kept: ${ww}`);
          vw = performance.now(), Ow()
        }
      }))
    }

    function XY() {
      lC.freeSounds()
    }

    function BY() {
      var ww;
      if (null === (ww = jm) || void 0 === ww || ww.cancel(), !Am) return;
      Am = !1;
      const dw = performance.now();
      zm(Um, (() => {})), GC.then((ww => {
        console.info(`${SC} core rebooted after recycle ${hm}: ${null===ww?"failed":"running"} in ${Math.round(performance.now()-dw)} ms`)
      }))
    }

    function LY(ww, dw) {
      var xw, sw;
      const Kw = null !== (xw = null === (sw = KH) || void 0 === sw ? void 0 : sw.details()) && void 0 !== xw ? xw : {},
        ow = ww.site === HC || ww.site === bC || ww.site === DK.RENDER_RELOAD_SITE || ww.site === mC ? ww.error instanceof WebAssembly.RuntimeError || ww.error instanceof cs.e : !(0, Is.x)(ww.error) && (0, Qs.D)(ww);
      ow && ww.error instanceof Error && (0, Qd.K)(ww.error);
      const vw = ow || ww.site === Qs.p ? (0, DK.readTrap)(ww.error) : null,
        Ow = null !== vw && (0, Hs.d)(vw.kind, vw.refusedBytes) ? vw.refusedBytes : 0,
        Ww = (0, CK.j)(),
        Sw = null === oH ? (0, ev.i)(function() {
          try {
            return (0, Qd.p)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Ow, Ww) : oH.ceilingMayRefuse(Ow, Ww),
        Cw = Ow > 0 && !Sw && gD() && !(0, PO.f)() ? (0, CK.l)() : void 0;
      var Hw;
      if (FY(), (0, PO.f)()) return Nm.releaseNow(), console.warn(`${SC} the session stopped at ${ww.site} as the page reloads`, ww.error), void((0, Is.x)(ww.error) || (null === (Hw = ww.header) || void 0 === Hw ? void 0 : Hw.lastError) === Os.Y.CoreBusy || (0, DK.reportStoppedCore)(ww, dw, vw, {
        memoryDetails: Kw,
        memoryStep: Cw
      }));
      (0, DK.showCrash)(ww, dw, vw, {
        memoryDetails: Kw,
        memoryStep: Cw
      })
    }

    function gY(ww) {
      var dw, xw;
      let {
        text: sw,
        reload: Kw,
        stillBlocked: ow
      } = ww;
      if (pm) return;
      pm = !0;
      const vw = wt(sw, !1);
      (0, DK.reportNoGraphicsScreen)(vw, "final"), Cm.done(), (0, VK.ub)(), null === (dw = Vb) || void 0 === dw || dw.abort(), Vb = null, oO.c.release();
      const Ow = Pm ? null !== (xw = sw.cancel) && void 0 !== xw ? xw : "general:back" : null;
      !async function(ww, dw, xw) {
        let sw = ww;
        for (; await qd(sw) && dw;) {
          if (null === xw || Ux(!1) || Ux(!0)) return void(0, md.j)();
          sw = wt(xw, !0)
        }
        Pm && (0, md.f)("/")
      }({
        ...vw,
        cancel: Ow
      }, Kw, null === ow ? null : {
        ...ow,
        cancel: Ow
      })
    }

    function wt(ww, dw) {
      if ("graphicsLost" !== ww.noGraphics || !(0, Is.ub)((0, Is.Kb)())) return ww;
      return {
        ...(dw ? fd.s : fd.y)("noContext", (0, JO.c)()),
        cancel: ww.cancel
      }
    }

    function dt(ww, dw) {
      const xw = performance.now();
      return !(xw - RH[ww] < PC) && (RH[ww] = xw, console.warn(`${SC} ${dw}`), !0)
    }

    function xt(ww) {
      const {
        input: dw,
        net: xw,
        worker: sw
      } = ww.rings, Kw = ww.optionsDropped, ow = dw.dropped + Kw + xw.dropped + sw.dropped + eH;
      ow !== zH && dt("dropped", `${ow} records dropped so far (input ${dw.dropped}, options ${Kw}, net ${xw.dropped}, worker ${sw.dropped}, net-out ${eH})`) && (zH = ow)
    }

    function st() {
      var ww, dw;
      const xw = (0, nK.f)();
      if (null === xw) return null;
      const sw = (0, WO.g)((0, hK.g)(xw), (0, SO.c)().distanceCeiling());
      return {
        ...sw,
        horizontal: Math.min(sw.horizontal, null !== (ww = null === (dw = KH) || void 0 === dw ? void 0 : dw.shedDistanceInUse()) && void 0 !== ww ? ww : 1 / 0)
      }
    }

    function Kt() {
      var ww;
      return !1 === (null === (ww = hC) || void 0 === ww ? void 0 : ww.isStopped) ? hC.addDistanceInUse() : null
    }

    function ot(ww) {
      var dw;
      return (null === (dw = fm) || void 0 === dw ? void 0 : dw.surface) === ww
    }

    function vt() {
      (0, Px.n)() && ob()
    }
    const Ot = new WeakSet;

    function Wt(ww) {
      try {
        var dw, xw;
        const sw = (0, Zx.f)(),
          {
            bufferWidth: Kw,
            bufferHeight: ow
          } = (0, Zx.g)(sw);
        return {
          backend: gx.c[ww],
          device: (0, yK.b)(),
          reach: null === BH ? null : null !== (dw = null === (xw = nH) || void 0 === xw ? void 0 : xw.reachInJoinedGame()) && void 0 !== dw ? dw : null,
          pixelN: sw.n,
          pixels: Kw * ow,
          samples: lb
        }
      } catch (sw) {
        return console.warn("Failed to read what the page draws for its GPU memory", sw), null
      }
    }

    function St(ww) {
      var dw, xw;
      return {
        samples: fb ? lb : null,
        sunShadows: ww,
        renderDistance: null !== (dw = null === (xw = st()) || void 0 === xw ? void 0 : xw.horizontal) && void 0 !== dw ? dw : null
      }
    }

    function Ct(ww) {
      wb = ww, (0, VK.fb)()
    }

    function Ht() {
      var ww, dw, xw;
      const sw = st();
      return {
        ...null === (ww = KH) || void 0 === ww ? void 0 : ww.pageKillSnapshot(),
        renderDistance: null !== (dw = null === sw || void 0 === sw ? void 0 : sw.horizontal) && void 0 !== dw ? dw : null,
        renderDistanceVertical: null !== (xw = null === sw || void 0 === sw ? void 0 : sw.vertical) && void 0 !== xw ? xw : null,
        chunkCap: vH,
        budgetBasis: OH,
        renderBackend: (0, PO.P)(),
        adPreload: db,
        ...(0, SO.c)().snapshot(),
        ...hm > 0 && {
          coreRecycles: hm
        },
        ...(0, Lw.h)(),
        ...(0, ZO.f)(),
        ...(0, IK.e)(wb)
      }
    }

    function bt() {
      var ww, dw, xw, sw;
      if (null === KH) return Am ? function() {
        const ww = new CW.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => Jm,
            jsHeapBytes: CW.k,
            jsHeapFloorBytes: (0, CW.g)((0, EK.b)())
          }),
          dw = (0, Qd.I)() ? (0, Qd.p)().buffer.byteLength : 0;
        return ww.read(dw), {
          wasmMainMiB: Math.round(dw / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: hm,
          ...ww.snapshot(),
          renderBackend: (0, PO.P)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Kw = null !== (ww = null === (dw = kb) || void 0 === dw ? void 0 : dw.canvas) && void 0 !== ww ? ww : null;
      return {
        ...KH.pageKillSnapshot(),
        renderBackend: (0, PO.P)(),
        canvasW: null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.width) && void 0 !== xw ? xw : null,
        canvasH: null !== (sw = null === Kw || void 0 === Kw ? void 0 : Kw.height) && void 0 !== sw ? sw : null,
        canvasMP: null === Kw ? null : Math.round(Kw.width * Kw.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Kw ? null : lb,
        ...hm > 0 && {
          coreRecycles: hm
        }
      }
    }

    function mt(ww) {
      var dw;
      console.info(`${SC} wasm memory at the session's end`, ww.details());
      const xw = navigator.deviceMemory;
      (0, nw.logClientMeasurement)("wasm_memory_end", function(ww, dw) {
        const {
          wasmMainMiB: xw,
          wasmWorkersMiB: sw,
          peakStoredChunks: Kw,
          footprintMiB: ow,
          footprintBudgetMiB: vw,
          gpuMiB: Ow,
          storedChunks: Ww
        } = ww, Sw = {
          wasmMainMiB: xw,
          wasmWorkersMiB: sw,
          peakStoredChunks: Kw,
          footprintMiB: ow,
          footprintBudgetMiB: vw,
          gpuMiB: Ow,
          storedChunks: Ww,
          ...(0, VK.U)(),
          playedS: (0, VK.A)(),
          musicOff: 0 === dw ? 1 : 0
        };
        return Object.fromEntries(Object.entries(Sw).filter((ww => "number" === typeof ww[1])))
      }(ww.pageKillSnapshot(), Dd.c.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (dw = (0, PO.P)()) && void 0 !== dw ? dw : "none",
        os: (0, NK.getOperatingSystem)(),
        deviceMemory: String(null !== xw && void 0 !== xw ? xw : "unreported")
      })
    }

    function Dt() {
      null !== KH && (KH.refreshStats(), mt(KH))
    }

    function Yt(ww, dw) {
      if (!ww.isStopped) try {
        dw()
      } catch (xw) {
        ww.crash(Qs.t, xw)
      }
    }

    function tt() {
      return wH ??= xw.e(99).then((() => xw(55979))).catch((ww => {
        throw wH = null, ww
      })), wH
    }
    async function ct() {
      const {
        createWorldgenWorker: ww,
        worldgenWorkerReady: dw
      } = await tt();
      return await dw(), ww
    }

    function Mt(ww) {
      var dw;
      null === (dw = wH) || void 0 === dw || dw.then(ww, (() => {}))
    }
    const nt = {
        joined: () => BH,
        halted: () => Tm
      },
      Vt = {
        count: 0
      };

    function It() {
      return performance.now() - Math.max(TH, UH) >= yC
    }

    function Nt(ww) {
      const dw = document.hidden || jH ? "all" : "budget";
      jH = !0;
      const xw = NY(ww, !1, dw, !0, "starved");
      var sw;
      xw && (xt(ww), null === (sw = KH) || void 0 === sw || sw.afterFrame());
      return xw
    }

    function Pt(ww) {
      ww.isStopped || 0 === ww.rings.net.cursor || It() && !Nt(ww) || ww.rings.net.cursor > 0 && performance.now() - UH >= yC / 2 && function(ww) {
        hH ??= setTimeout((() => {
          hH = null, Pt(ww)
        }), yC)
      }(ww)
    }

    function yt(ww, dw) {
      return async function(ww, dw, xw) {
        let {
          stop: sw,
          stillWanted: Kw,
          beforeReload: ow
        } = xw;
        const vw = await (0, Pv.k)(ww, {
          stillWanted: Kw,
          beforeReload: async () => {
            sw(), await Promise.all([(0, DK.flushCrashReports)(md.b), null === ow || void 0 === ow ? void 0 : ow()])
          },
          reload: md.j
        });
        return vw || dw(), vw
      }(ww, dw, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: FY
      })
    }
    let Et = !1;

    function ft() {
      return Et = !0, async function(ww, dw, sw) {
        const {
          gamePackSource: Kw
        } = await xw.e(161).then((() => xw(44920)));
        await SY.packStep(ww, ((xw, ow) => xw.packForGame(ww, Kw(dw), ow, sw)), sw)
      }(...arguments)
    }

    function Jt(ww) {
      ! function(ww, dw) {
        ww((ww => {
          null === ww || void 0 === ww || ww.subscribe((ww => {
            let {
              pack: xw,
              gameSource: sw
            } = ww;
            dw(null === sw || null === xw ? null : {
              pack: xw,
              source: "" === sw ? null : sw
            })
          }))
        }))
      }(vY, ww)
    }
    let pt = !1,
      Tt = null,
      Ut = !1,
      it = !1;

    function At() {
      var ww;
      pt || (pt = !0, pd = (ww, dw) => (0, Md.D)(nd.f.get().getCurrentLanguageCode(), ww, dw), Rm("play", Hd), (0, mw.s)(new Ft), Ow.gameBridge.attach(gw.b), lt().catch((() => {})), (0, dd.x)((ww => {
        Nd(ww.setTextHost)
      })), ww = qt, Ib.add(ww), function(ww) {
        for (const dw of NH) ww(dw);
        PH.add(ww)
      }((ww => {
        ht(jt[ww])
      })))
    }
    const jt = {
      booted: ow.n.INITIALISE_NOA,
      texturesIn: ow.n.REGISTRATION,
      modelsIn: ow.n.SETUP_LIFEFORMS
    };

    function ht(ww) {
      Ww.m.Mb("matchmakeAndPlayStepCompleted", {
        step: ww,
        totalSubSteps: 1
      })
    }

    function qt(ww) {
      if (!Ut) return;
      const {
        gameNameWithVariation: dw,
        lobbyName: xw
      } = (0, mw.e)();
      if (ww.code === sw.b.serverUpdating.code && !(0, mw.n)()) return (new Ft).leaveLive(), void rt(dw, xw);
      Fw.d.leftGame(dw, ww.code), Ww.m.Mb("unwantedLeftGame", {
        reason: ut(ww),
        requiresRefresh: ww.requiresRefresh,
        canReconnect: null !== ww.reconnect,
        automaticallyReconnect: ww.reconnecting,
        canPlayAgain: ww.canPlayAgain,
        gameNameWithVariation: dw,
        lobbyName: xw,
        leaveCode: ww.code
      }), (new Ft).leaveLive()
    }

    function ut(ww) {
      return null !== ww.reasonKey ? {
        translationKey: ww.reasonKey
      } : "gameOrPluginKick" === ww.name ? (0, ud.d)(ww.reason) : `You have disconnected from the server.\n${ww.reason}`
    }

    function rt(ww, dw) {
      var sw;
      sw = (0, Cw.D)(ww, dw), Promise.resolve().then((() => xw(2125))).then((ww => {
        let {
          navigatePreserveSearch: dw
        } = ww;
        dw(sw)
      })).catch((ww => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ww), (0, md.f)(sw)
      }))
    }

    function lt() {
      return Tt ??= Promise.all([xw.e(102), xw.e(104), xw.e(103), xw.e(105), xw.e(101), xw.e(122), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(335), xw.e(124), xw.e(307), xw.e(126), xw.e(65)]).then((() => xw(44845))).then((ww => {
        try {
          ww.attachPlayGameSources()
        } catch (dw) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", dw),
            function(ww) {
              GC.then((dw => {
                null === dw || dw.isStopped || Tm ? console.warn(`${SC} the play sources threw as they attached, after the client stopped`, ww) : LY({
                  site: mC,
                  error: ww,
                  header: null
                }, kC)
              }))
            }(dw), dw
        }
      }), (ww => {
        throw Tt = null, new dd.c(ww)
      })), Tt
    }

    function kt() {
      const ww = (0, xd.c)().catch((ww => {
        throw new dd.c(ww)
      }));
      return Promise.all([lt(), ww]).then((() => {}))
    }
    async function Qt(ww, dw) {
      At(), Et = !0, Ut = !0;
      let xw = {
          place: ww.place,
          matchedAt: ww.matchedAt
        },
        vw = ww.place.gameNameWithVariation;
      const Ow = (0, bw.f)();
      let Ww = null;
      const Sw = await Zm({
        matchmake: async () => {
          let dw = xw;
          if (xw = null, null === dw) {
            const xw = await ww.rematch();
            if (xw.isError()) throw Ww = xw.asError().forward(), new Error(xw.asError().message);
            dw = {
              place: xw.getValue(),
              matchedAt: performance.now()
            }
          }
          vw = dw.place.gameNameWithVariation, await (0, tw.e)();
          return {
            target: await (0, od.g)(ww.userContext, dw.place, OY(), Ow),
            matchedAt: dw.matchedAt,
            freshMs: od.e
          }
        },
        pageReady: kt,
        onFailure: (ww, dw) => {
          null === Ww && function(ww, dw) {
            Cm.done(), (0, DK.reportPageJoinFailure)(ww, kC, dw)
          }(ww, {
            sinceJoinStartMs: dw,
            game: vw
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ww.userContext.invalidateTrafficCode(),
        signal: dw
      });
      switch (Sw.kind) {
        case "joined":
          if (Ow) {
            setTimeout((() => {
              kw.ready()
            }), 0);
            const {
              game: ww
            } = Sw;
            (0, bw.w)((() => {
              ww.endJoinAd() && ((0, Yw.G)(), kw.adEnded())
            }))
          }
          return it || (it = !0, ew.k.setItem(Rw.rc, ew.k.getItem(Rw.rc) + 1), (0, zw.is99NightsCrazyGamesBundle)() && ew.k.setItem(Rw.oc, ew.k.getItem(Rw.oc) + 1)), Ut ? (ht(ow.n.CONNECT_TO_GAME_SERVER), ht(ow.n.SHADER_PACK), function() {
            var ww, dw;
            return null !== (ww = null === (dw = nH) || void 0 === dw ? void 0 : dw.runsInJoinedGame()) && void 0 !== ww && ww
          }() && (0, Qw.reportShaderPackSession)(ww.userContext, vw).catch((ww => {
            console.error("Failed to report the shader pack session", ww)
          })), function() {
            const ww = function() {
              var ww, dw;
              return null !== (ww = null === (dw = nH) || void 0 === dw ? void 0 : dw.couldntRunInJoinedGame()) && void 0 !== ww ? ww : null
            }();
            null !== ww && (0, Qw.reportShaderPackCouldntRun)(ww)
          }(), Kw.b.value(void 0)) : Gt("The server ended the game as it joined");
        case "failed":
          if (!Sw.reloading) {
            if (null !== Ww) return Ww;
            if ((Sw.error instanceof sd.n || Sw.error instanceof sd.d) && Sw.error.code === sw.b.serverUpdating.code) {
              if (dw.aborted) return Gt("Left the game while it loaded");
              const {
                gameNameWithVariation: ww,
                lobbyName: xw
              } = (0, mw.e)();
              return rt(ww, xw), Gt("The server is updating")
            }
            return Sw.error instanceof bd.d ? Kw.b.errorWithCode(Sw.error.messageKey, ow.n.SHADER_PACK, {
              severity: "medium"
            }) : Kw.b.errorWithCode(function(ww) {
              if (ww instanceof sd.u || ww instanceof Bw.h) return ww.message;
              if (Rt(ww)) return (0, wd.h)(ww.code, ww.serverText);
              return wd.b
            }(Sw.error), ow.n.CONNECT_TO_GAME_SERVER, {
              error: zt(Sw.error) ? Sw.error : void 0,
              severity: et(Sw.error),
              gameServerUnreachable: (0, Kd.e)(Sw.error),
              joinFailure: (0, Kd.h)(Sw.error),
              rematch: (0, Zw.e)(Sw.error),
              gameRefused: (0, Xw.b)(Sw.error)
            })
          }
          return Gt("Reloading into the new build");
        case "stopped":
          return Gt("The game client stopped, and shows why");
        case "Sw":
          return Gt("Left the game while it loaded")
      }
    }

    function Rt(ww) {
      return ww instanceof sd.n || ww instanceof sd.d && "attach" !== ww.stage
    }

    function zt(ww) {
      return !(ww instanceof sd.u) && !Rt(ww) && void 0 === (0, Kd.e)(ww)
    }

    function et(ww) {
      return Rt(ww) ? ww instanceof sd.d && (0, wd.e)(ww.code).requiresRefresh ? "medium" : "low" : zt(ww) || ww instanceof sd.u ? "medium" : "low"
    }

    function Gt(ww) {
      return Kw.b.errorWithCode(ww, ow.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Sw: !0
      })
    }
    class Ft {
      leave(ww) {
        if ((0, Lw.c)()) {
          var dw, xw;
          if ((0, vw.d)()) return;
          (0, Dw.b)(!0 === (null === (dw = (0, Lw.p)()) || void 0 === dw || null === (xw = dw.currentViewer) || void 0 === xw ? void 0 : xw.unsavedChanges), ww)
        } else this.leaveLive()
      }
      leaveLive() {
        var ww;
        Et && (null === (ww = OY()) || void 0 === ww || ww.endGamePack());
        if (!Ut) return;
        Ut = !1, (0, Gw.e)();
        try {
          var dw;
          null === (dw = (0, dd.w)()) || void 0 === dw || dw.clearWasmCameraScreen()
        } catch (sw) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", sw)
        }
        const {
          gameNameWithVariation: xw
        } = (0, mw.e)();
        try {
          bD((0, Sw.h)())
        } finally {
          (0, mw.v)({
            websocketUrl: null
          }), Ww.m.Mb("leaveGame", {
            gameNameWithVariation: xw
          }), (0, Hw.$)(), ZY(Lw.c)
        }
      }
      isReplay() {
        return (0, Lw.c)()
      }
    }
  },
  44708: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      d: () => sw,
      e: () => Ow,
      g: () => vw
    });
    const sw = 12e4,
      Kw = 3e4,
      ow = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ww => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ww), () => {
          document.removeEventListener("visibilitychange", ww)
        })
      };

    function vw(ww) {
      return `it sent no start within ${Math.round(ww)} ms`
    }
    class Ow {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ow;
        this.timeoutMs = ww, this.onTimeout = dw, this.now = xw, this.visibility = sw, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = sw.listen((() => {
          this.onVisibility()
        })), sw.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ww = this.step;
        return null === ww ? 0 : Math.min(this.now() - ww.at, ww.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ww = this.timeoutMs - this.counted;
        if (ww <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const dw = Math.min(ww, 5e3);
        this.step = {
          at: this.now(),
          ms: dw
        }, this.arm(dw, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ww, dw) {
        this.timer = setTimeout((() => {
          this.timer = null, dw()
        }), ww)
      }
    }
  },
  39656: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(952);

    function Kw(ww) {
      return [Math.max(sw.f.maxChunkHorizAddDistance, ww[0]), Math.max(sw.f.maxChunkVertAddDistance, ww[1])]
    }
  },
  10241: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      f: () => Kw,
      g: () => ow,
      h: () => vw,
      k: () => Ow
    });
    const sw = "cf-";

    function Kw(ww) {
      return `${sw}${ww}`
    }

    function ow(ww) {
      return ww.slice(sw.length)
    }

    function vw(ww) {
      return ww.startsWith(Kw("game-server-"))
    }

    function Ow(ww) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ww)
    }
    const Ww = "ipv6_unsupported"
  },
  44628: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
for (const ww in modules) Object.freeze(modules[ww]);