export const id = 91;
export const ids = [90, 91];
export const modules = {
  43135: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      e: () => Oh,
      f: () => Wh,
      j: () => nh,
      n: () => Rh,
      r: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(913);
    const kh = {
      frame: hh => {
        const bh = requestAnimationFrame((() => {
          hh()
        }));
        return () => {
          cancelAnimationFrame(bh)
        }
      },
      afterFrame: hh => {
        const bh = setTimeout(hh, 0);
        return () => {
          clearTimeout(bh)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Oh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh.h,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = hh, this.page = bh, this.onHiddenMount = Bh, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (hh(), () => {}) : (bh ? this.waiting.unshift(hh) : this.waiting.push(hh), this.schedule(), () => {
          const bh = this.waiting.indexOf(hh);
          bh >= 0 && (this.waiting.splice(bh, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(hh) {
        this.finishing = !0, this.allMounted.length = 0;
        const bh = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? hh() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(bh))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? bh() : this.page.afterFrame(bh)
      }
      whenAllMounted(hh) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (hh(), () => {}) : (this.allMounted.push(hh), () => {
          const bh = this.allMounted.indexOf(hh);
          bh >= 0 && this.allMounted.splice(bh, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const bh = performance.now();
        for (; this.waiting.length > 0 && hh() && (this.mountNext(), !(performance.now() - bh >= 30)););
      }
      mountWhile(hh) {
        for (; this.waiting.length > 0 && hh();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((hh => {
          this.cancelIdle = null, this.mountForTask((() => hh.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const hh = this.waiting.shift(),
          bh = !this.shown,
          Bh = performance.now();
        try {
          hh()
        } finally {
          bh && this.onHiddenMount(performance.now() - Bh), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const hh of this.allMounted.splice(0)) hh()
        }
      }
      stop() {
        var hh, bh, Bh;
        null === (hh = this.cancelIdle) || void 0 === hh || hh.call(this), this.cancelIdle = null, null === (bh = this.cancelFrame) || void 0 === bh || bh.call(this), this.cancelFrame = null, null === (Bh = this.cancelAfterFrame) || void 0 === Bh || Bh.call(this), this.cancelAfterFrame = null
      }
    }
    let vh = null;

    function Zh(hh) {
      return vh = hh, () => {
        vh === hh && (vh = null)
      }
    }

    function Rh() {
      var hh;
      null === (hh = vh) || void 0 === hh || hh.hurry()
    }

    function nh(hh) {
      null !== vh ? vh.finish(hh) : hh()
    }
    const oh = (0, xh.createContext)(null);

    function Wh(hh) {
      let {
        children: bh,
        first: Bh = !1
      } = hh;
      const Vh = (0, xh.useContext)(oh),
        [kh, Oh] = (0, xh.useState)(null === Vh);
      return (0, xh.useEffect)((() => {
        if (!kh && null !== Vh) return Vh.request((() => {
          Oh(!0)
        }), Bh)
      }), [Bh, kh, Vh]), kh ? (0, xh.createElement)(xh.Fragment, null, bh) : null
    }
  },
  8110: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh
    });
    var xh = Bh(19),
      Vh = Bh(23),
      kh = Bh(1578),
      Oh = Bh(2275);
    const vh = 3e4,
      Zh = 1e3;

    function Rh() {
      return "visible" === document.visibilityState && "inGame" === xh.d.get("gameState") && (0, kh.E)()
    }

    function nh(hh, bh) {
      (0, Oh.o)() || function(hh, bh, Bh) {
        let xh = 0;
        const Vh = setInterval((() => {
          bh() && (xh += Zh, xh >= hh && (clearInterval(Vh), Bh()))
        }), Zh)
      }(vh, Rh, (() => {
        bh().then((() => {
          hh(`saved for the player after ${vh/1e3} s of play`), (0, Oh.G)(), Vh.i.OW("chat", {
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
  13590: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return 0 === hh.length ? 0 : hh[Math.min(hh.length - 1, Math.floor(bh * hh.length))]
    }

    function Vh(hh) {
      return hh.toFixed(1)
    }
    Bh.d(bh, {
      b: () => Vh,
      d: () => xh
    })
  },
  42580: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      LOOK_DEBUG_HEADER: () => oh,
      endLookDebugTake: () => Kh,
      saveLookCapture: () => mh,
      startLookDebug: () => Xh
    });
    var xh = Bh(8393),
      Vh = Bh(2275),
      kh = Bh(2598);
    const Oh = new Map(Object.entries(xh.F).map((hh => {
      let [bh, Bh] = hh;
      return [Bh, bh]
    })));

    function vh(hh) {
      return (0, kh.r)(hh).toFixed(1)
    }

    function Zh(hh, bh) {
      return `camera set by ${Oh.get(hh[bh+1])}: heading ${`${vh(hh[bh+2])} -> ${vh(hh[bh+4])}`} deg, pitch ${`${vh(hh[bh+3])} -> ${vh(hh[bh+5])}`} deg, at ${hh[bh].toFixed(1)} ms`
    }
    var Rh = Bh(42588),
      nh = Bh(1197);
    const oh = 2;

    function Wh(hh) {
      return Number.isFinite(hh) ? String(Math.round(10 * hh) / 10) : String(hh)
    }

    function Th(hh) {
      return Number.isFinite(hh) ? hh.toFixed(1) : String(hh)
    }
    class Hh {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.RD = 0, this.pastLimit = 0, this.lockSkips = 0, this.zH = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.RD > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.RD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class th {
      constructor() {
        var hh = this;
        this.topicOn = (0, Vh.m)("look"), this.remote = (0, Vh.o)(), this.tally = new Hh, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(bh) {
          let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Rh.k.step(bh, Bh), !hh.topicOn) return;
          const xh = bh[Bh],
            Vh = bh[Bh + 1],
            kh = bh[Bh + 2],
            Oh = bh[Bh + 3],
            vh = bh[Bh + 4],
            Zh = bh[Bh + 5],
            nh = bh[Bh + 6],
            oh = bh[Bh + 7],
            Hh = bh[Bh + 8],
            th = bh[Bh + 9],
            fh = hh.tally;
          switch (fh.frames++, fh.menuFrames += bh[Bh + 10], fh.frozenFrames += bh[Bh + 11], fh.locklessFrames += bh[Bh + 12], fh.unpointedDrops += bh[Bh + 13], fh.menuDrops += bh[Bh + 14], fh.frozenDrops += bh[Bh + 15], nh) {
            case Rh.g.idle:
              return void fh.idle++;
            case Rh.g.zH:
              return void fh.zH++;
            case Rh.g.nD:
              return fh.lockSkips++, void(0 === kh && 0 === Oh || hh.outlier(`lock skip dropped raw (${Wh(kh)}, ${Wh(Oh)}) at ${Th(xh)} ms`))
          }
          fh.looked++, Number.isFinite(Vh) && (fh.dtMin = Math.min(fh.dtMin, Vh), fh.dtMax = Math.max(fh.dtMax, Vh), fh.dtSum += Vh, Vh > 0 && (fh.peakRate = Math.max(fh.peakRate, Math.hypot(vh, Zh) / Vh))), fh.raw[0] += kh, fh.raw[1] += Oh, 0 === kh && 0 === Oh || fh.rawFrames++, fh.turned[0] += vh, fh.turned[1] += Zh;
          const Xh = Math.abs(kh) > th || Math.abs(Oh) > th,
            Kh = `raw (${Wh(kh)}, ${Wh(Oh)}) over ${Th(Vh)} ms, limit ${Wh(th)}, filter v (${oh.toFixed(3)}, ${Hh.toFixed(3)}) px/ms, at ${Th(xh)} ms`;
          nh === Rh.g.RD ? (fh.RD++, hh.outlier(`spike put right: ${Kh} -> turned (${Wh(vh)}, ${Wh(Zh)})`)) : Xh ? (fh.pastLimit++, hh.outlier(`kept past limit: ${Kh}`)) : Vh > 50 && (fh.longFrames++, hh.remote || hh.outlier(`long frame: ${Kh}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = hh => {
          this.pointerType = hh.pointerType, this.pointerMoved = "pointermove" === hh.type
        }, this.onMouseMove = hh => {
          var bh;
          const Bh = null !== document.pointerLockElement;
          if (Rh.k.mouseMove(hh, Bh), !this.topicOn) return;
          const xh = this.tally,
            {
              movementX: Vh,
              movementY: kh
            } = hh;
          xh.events++, xh.pointers.set(this.pointerType, (null !== (bh = xh.pointers.get(this.pointerType)) && void 0 !== bh ? bh : 0) + 1);
          const Oh = Math.max(Math.abs(Vh), Math.abs(kh));
          xh.eventMax = Math.max(xh.eventMax, Oh), Oh > 0 && ("touch" !== this.pointerType || this.pointerMoved) && xh.pointerMoves++, Oh >= 200 && (xh.bigEvents++, this.eventOutlier(`big mousemove (${Vh}, ${kh}) at ${Th(hh.timeStamp)} ms, lock ${Bh?"held":"free"}`))
        }, this.onLockChange = () => {
          const hh = document.pointerLockElement;
          hh ? Rh.k.lockGained() : Rh.k.change(Rh.d.lockLost), this.topicOn && (0, Vh.h)("look", `pointer lock ${hh?`gained (${hh.tagName.toLowerCase()})`:"lost"} at ${Th(performance.now())} ms`)
        }, this.onLockError = () => {
          Rh.k.change(Rh.d.lockError), this.topicOn && (0, Vh.h)("look", `pointer lock request failed at ${Th(performance.now())} ms`)
        }, this.onVisibility = () => {
          Rh.k.change("hidden" === document.visibilityState ? Rh.d.hidden : Rh.d.visible), this.topicOn && (0, Vh.h)("look", `page ${document.visibilityState} at ${Th(performance.now())} ms`)
        }, this.onFocus = () => {
          Rh.k.change(Rh.d.focus)
        }, this.onBlur = () => {
          Rh.k.change(Rh.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const hh = this.tally;
          if (this.tally = new Hh, !hh.moved()) return;
          if (this.remote && !hh.hasEvent()) {
            const bh = performance.now();
            if (!hh.unlooked() || bh - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = bh
          }
          const bh = hh.looked > 0 ? hh.dtSum / hh.looked : NaN,
            Bh = [`${hh.frames} frames (${hh.looked} looked, ${hh.idle} idle${"wasm"===Rh.k.client?`, ${hh.zH} carried`:""})`, `dt avg ${Th(bh)} min ${Th(hh.dtMin)} max ${Th(hh.dtMax)}, ${hh.longFrames} long`, `${hh.events} mousemoves (max ${Wh(hh.eventMax)} px, ${hh.bigEvents} big)`, `raw (${Wh(hh.raw[0])}, ${Wh(hh.raw[1])}) turned (${Wh(hh.turned[0])}, ${Wh(hh.turned[1])})`, `peak ${hh.peakRate.toFixed(2)} px/ms`, `put right ${hh.RD}, past limit ${hh.pastLimit}, lock skips ${hh.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          hh.dropped > 0 && Bh.push(`${hh.dropped} doubled spike copies dropped`), hh.cameraSets > 0 && Bh.push(`${hh.cameraSets} camera sets`), hh.cameraSetsLost > 0 && Bh.push(`${hh.cameraSetsLost} camera set records lost`), hh.lost > 0 && Bh.push(`${hh.lost} records lost`), hh.suppressed > 0 && Bh.push(`${hh.suppressed} outlier lines not shown`), (0, Vh.h)("look", `1s: ${Bh.join("; ")}`);
          const xh = [];
          hh.events > 0 && xh.push(`moves by pointer: ${Array.from(hh.pointers,(hh=>{let[bh,Bh]=hh;return`${bh} ${Bh}`})).join(", ")}`), "wasm" === Rh.k.client && xh.push(`menu ${hh.menuFrames}, frozen ${hh.frozenFrames}, lockless ${hh.locklessFrames} frames`, `moves dropped: unpointed ${hh.unpointedDrops}, menu ${hh.menuDrops}, frozen ${hh.frozenDrops}`), xh.length > 0 && (!this.remote || hh.inputWorthLogging()) && (0, Vh.h)("look", `1s input: ${xh.join("; ")}`)
        }
      }
      start(hh, bh) {
        if (Rh.k.start(hh, null !== document.pointerLockElement), this.takes = bh, this.topicOn) {
          const {
            screen: bh
          } = window;
          (0, Vh.h)("look", `start: ${hh} client, dpr ${window.devicePixelRatio}, screen ${bh.width}x${bh.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, nh.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const hh of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(hh, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Vh.f)("look", (() => Rh.k.dumpText()))
        }
      }
      outlier(hh) {
        const bh = this.tally;
        bh.outliers >= 20 ? bh.suppressed++ : (bh.outliers++, (0, Vh.h)("look", hh))
      }
      eventOutlier(hh) {
        const bh = this.tally;
        bh.eventLines >= 10 ? bh.suppressed++ : (bh.eventLines++, (0, Vh.h)("look", hh))
      }
      takeRecords() {
        if (null === this.takes) return;
        const hh = this.takes.look();
        if (hh.length >= oh) {
          this.counted(Rh.d.stepsLost, hh[0]), this.counted(Rh.d.droppedCopies, hh[1]);
          for (let bh = oh; bh + Rh.e <= hh.length; bh += Rh.e) this.record(hh, bh)
        }
        const bh = this.takes.cameraSets();
        if (bh.length >= xh.t) {
          this.counted(Rh.d.cameraSetsLost, bh[0]);
          for (let hh = xh.t; hh + xh.v <= bh.length; hh += xh.v) Rh.k.cameraSet(bh, hh), this.topicOn && (this.tally.cameraSets++, this.outlier(Zh(bh, hh)))
        }
      }
      counted(hh, bh) {
        if (0 === bh) return;
        if (Rh.k.change(hh, bh), !this.topicOn) return;
        const Bh = this.tally;
        hh === Rh.d.droppedCopies ? Bh.dropped += bh : hh === Rh.d.stepsLost ? Bh.lost += bh : Bh.cameraSetsLost += bh
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let fh = null;

    function Xh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return fh ??= new th, fh.start(hh, bh), fh.record
    }

    function Kh() {
      var hh;
      null === (hh = fh) || void 0 === hh || hh.endTake()
    }
    async function mh(hh) {
      var bh;
      null === (bh = fh) || void 0 === bh || bh.takeRecords();
      const {
        clientHintsRead: xh,
        debugDeviceLines: Vh
      } = await Bh.e(38).then((() => Bh(14175)));
      await xh, Rh.k.save({
        ...hh,
        device: Vh()
      })
    }
  },
  39585: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = new Set(["chunkBorders"])
  },
  42923: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      i: () => xh
    });
    const xh = 3,
      Vh = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39872: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      g: () => Rh
    });
    var xh = Bh(2022),
      Vh = Bh(3675);

    function kh(hh) {
      var bh;
      return {
        ...Vh.e.store,
        yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
      }
    }

    function Oh(hh, bh) {
      hh instanceof Promise ? hh.then(bh).catch((hh => {
        console.error("Couldn't open the preview", hh)
      })) : bh(hh)
    }
    class vh {
      constructor(hh) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Oh(hh, (hh => {
          this.closed ? hh.close() : (this.opened = hh, null !== this.size && hh.resize(this.size.width, this.size.height), null !== this.view && hh.show(this.view))
        }))
      }
      show(hh) {
        var bh;
        this.view = hh, null === (bh = this.opened) || void 0 === bh || bh.show(hh)
      }
      resize(hh, bh) {
        var Bh;
        this.size = {
          width: hh,
          height: bh
        }, null === (Bh = this.opened) || void 0 === Bh || Bh.resize(hh, bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    class Zh {
      constructor(hh) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(hh).then((hh => hh.ready)), Oh(hh, (hh => {
          if (this.closed) hh.close();
          else {
            this.opened = hh, null !== this.size && hh.resize(...this.size);
            for (const [bh, Bh] of this.cosmetics) hh.setCosmetic(bh, Bh);
            null !== this.armour && hh.setArmour(this.armour), this.still && hh.setStill(!0), this.sceneShown && hh.showScene(!0), this.parked && hh.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.isReady()) && void 0 !== hh && hh
      }
      setCosmetic(hh, bh) {
        var Bh;
        this.cosmetics.set(hh, bh), null === (Bh = this.opened) || void 0 === Bh || Bh.setCosmetic(hh, bh)
      }
      setNametag(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setNametag(hh)
      }
      playEmote(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.playEmote(hh)
      }
      setArmour(hh) {
        var bh;
        this.armour = hh, null === (bh = this.opened) || void 0 === bh || bh.setArmour(hh)
      }
      showScene(hh) {
        var bh;
        this.sceneShown = hh, null === (bh = this.opened) || void 0 === bh || bh.showScene(hh)
      }
      setParked(hh) {
        var bh;
        this.parked = hh, null === (bh = this.opened) || void 0 === bh || bh.setParked(hh)
      }
      setStill(hh) {
        var bh;
        this.still = hh, null === (bh = this.opened) || void 0 === bh || bh.setStill(hh)
      }
      setOrbit(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setOrbit(hh)
      }
      resetCamera() {
        var hh;
        null === (hh = this.opened) || void 0 === hh || hh.resetCamera()
      }
      setZoom(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setZoom(hh)
      }
      async untilDrawn(hh) {
        var bh;
        await this.ready, await (null === (bh = this.opened) || void 0 === bh ? void 0 : bh.untilDrawn(hh))
      }
      async untilShown() {
        var hh, bh;
        await this.ready, await (null === (hh = this.opened) || void 0 === hh || null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh))
      }
      lastShown() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
      }
      drawWaitState() {
        var hh, bh, Bh;
        return null === this.opened ? {
          opened: "false"
        } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
      }
      cantDraw() {
        var hh, bh, Bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh || null === (Bh = bh.cantDraw) || void 0 === Bh ? void 0 : Bh.call(bh)) && void 0 !== hh && hh
      }
      resize() {
        for (var hh, bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        this.size = Bh, null === (hh = this.opened) || void 0 === hh || hh.resize(...Bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    const Rh = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(hh) {
        this.host = hh
      }
      setDefaultHost(hh) {
        this.makeDefault = hh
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
      openMob(hh) {
        return new vh(this.current().openMob(hh))
      }
      openPet(hh) {
        return new vh(this.current().openPet(hh))
      }
      openMobLineup(hh) {
        return new vh(this.current().openMobLineup(hh))
      }
      client() {
        return this.current().client
      }
      openCharacter(hh, bh) {
        return new Zh(this.current().openCharacter(hh, bh))
      }
    }
  },
  44544: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      reportLowDroppedToClassic: () => Th,
      reportShaderPackCouldntRun: () => oh,
      reportShaderPackFailedInGame: () => Wh,
      reportShaderPackSession: () => Hh
    });
    var xh = Bh(395),
      Vh = Bh(886),
      kh = Bh(1958),
      Oh = Bh(2419),
      vh = Bh(1965),
      Zh = Bh(42704),
      Rh = Bh(1189),
      nh = Bh(42699);

    function oh(hh) {
      (0, Oh.reportClientError)("matchmake_failed", hh, xh.j[xh.j.SHADER_PACK])
    }

    function Wh() {
      oh("shaderPack:failedToCompile"), nh.shaderPackPage.loadActivePreset().then((async hh => {
        if (null !== hh && void 0 !== hh && hh.presetCopy) {
          const {
            turnOffFailedPreset: bh
          } = await Bh.e(202).then((() => Bh(10911)));
          await bh(hh.presetCopy)
        } else if (null !== hh && void 0 !== hh && hh.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: hh
          } = await Promise.resolve().then((() => Bh(6304)));
          hh()
        }
      })).catch((hh => {
        console.error("Failed to turn off the shader pack preset", hh)
      }))
    }

    function Th() {
      oh("shaderPack:lowDroppedToClassic"), nh.shaderPackPage.loadActivePreset().then((async hh => {
        if (null !== hh && void 0 !== hh && hh.presetCopy) {
          const {
            turnOffFailedPreset: bh
          } = await Bh.e(202).then((() => Bh(10911)));
          await bh(hh.presetCopy)
        } else if (null !== hh && void 0 !== hh && hh.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: hh
          } = await Promise.resolve().then((() => Bh(6304)));
          hh()
        }
      })).catch((hh => {
        console.error("Failed to turn off the Low WebGL2 dropped", hh)
      }))
    }
    async function Hh(hh, bh) {
      var Bh;
      const xh = null === (Bh = await nh.shaderPackPage.preload()) || void 0 === Bh ? void 0 : Bh.listing,
        Oh = (0, Zh.c)();
      xh && null !== Oh && await vh.c.reportShaderPackSession(hh, {
        packId: xh.packId,
        sourceHash: xh.sourceHash,
        game: (0, kh.e)(bh, Vh.K, "other"),
        playSessionId: Oh,
        visitSessionId: (0, Rh.m)()
      })
    }
  },
  42746: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      d: () => kh
    });
    let xh = [];

    function Vh(hh) {
      xh.push(hh)
    }

    function kh() {
      for (let bh = 0; bh < xh.length; bh++) try {
        xh[bh]()
      } catch (hh) {
        console.error("Error in a game reset callback:", hh)
      }
      xh = []
    }
  },
  13750: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      h: () => Oh,
      j: () => vh,
      l: () => kh
    });
    let xh = Promise.resolve(),
      Vh = !1;

    function kh(hh) {
      xh = hh, Vh = !1;
      const bh = () => {
        xh === hh && (Vh = !1)
      };
      hh.then(bh, bh)
    }

    function Oh() {
      return xh
    }

    function vh() {
      Vh = !0
    }

    function Zh() {
      return Vh
    }
  },
  42716: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      f: () => Zh,
      h: () => Rh
    });
    let xh = 0;
    const Vh = new Set;

    function kh() {
      for (const hh of [...Vh]) hh()
    }

    function Oh(hh) {
      let bh = !0;
      xh++, 1 === xh && kh();
      const Bh = () => {
        bh && (bh = !1, null === hh || void 0 === hh || hh.removeEventListener("abort", Bh), xh--, 0 === xh && kh())
      };
      return null !== hh && void 0 !== hh && hh.aborted ? Bh() : null === hh || void 0 === hh || hh.addEventListener("abort", Bh, {
        once: !0
      }), Bh
    }

    function vh(hh, bh) {
      const Bh = Oh(bh);
      return hh.then(Bh, Bh), hh
    }

    function Zh() {
      return xh > 0
    }

    function Rh(hh) {
      return Vh.add(hh), () => {
        Vh.delete(hh)
      }
    }
  },
  42707: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(42716);
    let Vh = 0;

    function kh(hh) {
      Vh++;
      const bh = (0, xh.d)(),
        Bh = () => {
          bh(), Vh--
        };
      return hh.then(Bh, Bh), hh
    }

    function Oh() {
      return Vh > 0
    }
  },
  42691: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      d: () => kh
    });
    const xh = 2;

    function Vh(hh) {
      var bh;
      return !0 !== (null === hh || void 0 === hh ? void 0 : hh.saveData) && !/2g$/.test(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.effectiveType) && void 0 !== bh ? bh : "")
    }

    function kh() {
      return Vh(navigator.connection)
    }

    function Oh(hh) {
      return function(hh, bh, Bh) {
        return void 0 !== hh && Vh(hh) && "cellular" !== hh.type && (Bh || void 0 !== bh && bh > 0 && bh <= xh)
      }(navigator.connection, navigator.hardwareConcurrency, hh)
    }
  },
  11067: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      e: () => Vh
    });
    let xh = null;

    function Vh(hh) {
      xh = hh
    }

    function kh(hh) {
      return null !== xh && xh(hh)
    }
  },
  44549: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh,
      g: () => nh
    });
    var xh = Bh(889),
      Vh = Bh(2329),
      kh = Bh(1493),
      Oh = Bh(13696);
    const vh = [250, 500, 1e3, 2e3, 1250],
      Zh = 406;

    function Rh(hh) {
      if ("object" !== typeof hh || null === hh) return !1;
      const {
        code: bh,
        message: Bh
      } = hh, Vh = xh.e.duplicateLobbyNameError;
      return (bh === Vh.code || bh === Zh) && (Bh === Vh.text || Bh === Vh.text + xh.o)
    }
    async function nh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vh.e;
      for (let Vh = 0;; Vh++) {
        let Oh;
        (0, kh.w)(bh);
        try {
          return await hh()
        } catch (xh) {
          if (Oh = vh[Vh], void 0 === Oh || !Rh(xh)) throw xh
        }
        await Bh(Oh, bh)
      }
    }
    const oh = new Set([xh.e.duplicateLobbyNameError.code, xh.e.lobbyCantBeCreated.code, xh.e.roomDisposedEarlyError.code, xh.e.roomDisposedLateError.code, xh.e.serverRoomLimitReached.code]);

    function Wh(hh) {
      if (Rh(hh)) return !0;
      const bh = (0, Oh.i)(hh);
      return "number" === typeof bh && oh.has(bh)
    }
  },
  44647: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(933),
      Vh = Bh(87);
    const kh = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function Oh() {
      return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
      var hh, bh
    }
  },
  13687: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      c: () => Zh
    });
    var xh = Bh(133);

    function Vh(hh) {
      if (!hh.startsWith("{")) return hh;
      let bh;
      try {
        bh = JSON.parse(hh)
      } catch {
        return hh
      }
      return function(hh) {
        if (null === (0, xh.nd)(hh)) return !1;
        const {
          params: bh
        } = hh;
        return void 0 === bh || "object" === typeof bh && null !== bh && Object.values(bh).every((hh => "string" === typeof hh))
      }(bh) ? bh : hh
    }
    var kh = Bh(1467),
      Oh = Bh(1514);

    function vh(hh) {
      return (0, kh.w)(Oh.f.get().getCurrentLanguageCode(), hh.translationKey, hh.params)
    }

    function Zh(hh) {
      const bh = Vh(hh);
      return "string" === typeof bh ? bh : vh(bh)
    }

    function Rh(hh) {
      const bh = Vh(hh);
      return "string" === typeof bh ? bh : vh({
        translationKey: "moderation:kicked",
        params: {
          reason: vh(bh)
        }
      })
    }
  },
  42701: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => ph,
      i: () => dh
    });
    var xh = Bh(128),
      Vh = Bh(119),
      kh = Bh(995),
      Oh = Bh(3808),
      vh = Bh(423),
      Zh = Bh(4593),
      Rh = Bh(133),
      nh = Bh(437),
      oh = Bh(2510),
      Wh = Bh(1604),
      Th = Bh(7480),
      Hh = Bh(87),
      th = Bh(810),
      fh = Bh(2374),
      Xh = Bh(757),
      Kh = Bh(42704),
      mh = Bh(34),
      wh = Bh(1189),
      lh = Bh(2141),
      Ch = Bh(1001),
      ih = Bh(42262),
      Yh = Bh(1748),
      Qh = Bh(7055),
      Lh = Bh(2211);

    function ph() {
      var hh, bh;
      return [...null !== (hh = navigator.languages) && void 0 !== hh ? hh : [null !== (bh = navigator.language) && void 0 !== bh ? bh : "none"], "En-Gb"]
    }

    function dh(hh, bh, Bh, dh, Ih) {
      const Jh = (0, xh.i)(bh) ? (0, xh.s)(bh) : null,
        Sh = hh.isLoggedIn() && void 0 !== (0, Vh.c)(kh.s, th.siteUsed) ? (0, Ch.g)() : null,
        {
          review: ah
        } = (0, Yh.c)(),
        Nh = {
          cookies: (0, fh.getAllCookiesForGameNameWithVariation)(bh),
          isMobile: (0, Hh.isMobile)(),
          isUsingCustomGameTexturePack: null !== Jh && Ih(Jh),
          generalCookies: {
            joinDiscord: !!mh.e.getItem("DiscordPressed"),
            newGo: Th.c,
            ...(0, lh.f)(hh.getMetricsCookies()),
            trafficCode: dh,
            compliance: Hh.compliance,
            [Oh.c]: String(!(0, Qh.d)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Hh.getBrowserName)(),
            version: (0, Hh.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Hh.getPlatformType)(),
            deviceType: (0, Xh.b)()
          },
          isLoggedIn: hh.isLoggedIn(),
          lobbyName: Bh,
          languages: ph(),
          version: vh.c,
          siteUsed: th.siteUsed,
          subsiteUsed: th.subsiteUsed,
          playSessionId: (0, Kh.f)(bh),
          visitSessionId: (0, wh.m)(),
          clientReason: oh.m.reason,
          budgetBasis: (0, ih.h)(),
          utcOffsetMinutes: (0, Zh.j)(),
          inputClass: (0, Lh.b)(),
          ...null !== Wh.n && {
            diagClaim: Wh.n.claimId
          },
          ...null !== Sh && {
            webGpuLoss: Sh
          },
          ...null !== ah && {
            review: ah
          }
        };
      return null !== Jh && (0, Rh.ec)(Jh) ? (Nh.lobbyName = (0, xh.h)(Jh, (0, xh.r)(bh), Bh), {
        roomName: `classic_${nh.e}`,
        joinOptions: Nh
      }) : {
        roomName: bh,
        joinOptions: Nh
      }
    }
  },
  13586: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      g: () => Vh
    });
    let xh = null;

    function Vh() {
      xh = performance.now()
    }

    function kh() {
      return xh
    }
  },
  39667: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      g: () => kh,
      k: () => Oh
    });
    var xh = Bh(39549);
    let Vh = null;

    function kh(hh) {
      Vh = null === hh ? null : {
        ...hh
      }
    }

    function Oh(hh) {
      return null === Vh ? hh : {
        horizontal: Math.min(hh.horizontal, Vh.horizontal),
        vertical: Math.min(hh.vertical, Vh.vertical)
      }
    }

    function vh(hh) {
      const [bh, Bh] = (0, xh.d)(hh);
      return null === Vh ? [bh, Bh] : [Math.max(hh[0], Math.min(bh, Vh.horizontal)), Math.max(hh[1], Math.min(Bh, Vh.vertical))]
    }
  },
  8378: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => vh,
      C: () => Qh,
      d: () => Yh,
      g: () => wh,
      h: () => Jh,
      i: () => Ih,
      l: () => Xh,
      n: () => Ch,
      o: () => mh,
      p: () => lh,
      r: () => Lh,
      u: () => ph,
      v: () => dh,
      y: () => Kh,
      z: () => Oh
    });
    var xh = Bh(8387);
    const Vh = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let kh = Vh;

    function Oh(hh) {
      kh = null !== hh && void 0 !== hh ? hh : Vh
    }

    function vh() {
      return kh
    }
    const Zh = new Set,
      Rh = new Set;
    let nh = -1;
    const oh = new Set,
      Wh = new Set;
    let Th = 0,
      Hh = 0;
    const th = new Set,
      fh = new Set;

    function Xh(hh) {
      return Zh.add(hh), () => {
        Zh.delete(hh)
      }
    }

    function Kh(hh, bh) {
      for (const xh of Zh) try {
        xh(hh)
      } catch (Bh) {
        bh(Bh)
      }
    }

    function mh(hh) {
      return Rh.add(hh), () => {
        Rh.delete(hh)
      }
    }

    function wh(hh, bh) {
      const Bh = nh < 0 ? 0 : hh - nh;
      nh = hh;
      for (const Vh of Rh) try {
        Vh(Bh)
      } catch (xh) {
        bh(xh)
      }
    }

    function lh(hh) {
      return oh.add(hh), () => {
        oh.delete(hh)
      }
    }

    function Ch(hh) {
      return Wh.add(hh), () => {
        Wh.delete(hh)
      }
    }
    let ih = 0;

    function Yh(hh) {
      ih += hh
    }

    function Qh() {
      const hh = ih;
      return ih = 0, hh
    }

    function Lh(hh) {
      return th.add(hh), () => {
        th.delete(hh)
      }
    }

    function ph(hh) {
      return fh.add(hh), () => {
        fh.delete(hh)
      }
    }

    function dh() {
      Th = 0, Hh = 0, nh = -1
    }

    function Ih(hh, bh) {
      if ("paced" === hh) return Hh += bh, null;
      if ("drawn" !== hh && "skipped" !== hh) return null;
      const Bh = bh + Hh;
      return Hh = 0, Bh
    }

    function Jh(hh, bh, Bh, Vh) {
      const kh = (0, xh.k)(bh),
        Oh = hh > 0 ? performance.now() : 0;
      for (let xh = 0; xh < hh; xh++)
        for (const hh of th) try {
          hh()
        } catch (vh) {
          Vh(vh)
        }
      if (hh > 0 && Yh(performance.now() - Oh), null !== Bh) {
        for (const hh of oh) try {
          hh(Bh)
        } catch (vh) {
          Vh(vh)
        }
        Th += Bh
      }
      if ("drawn" === bh) {
        const hh = Th;
        Th = 0;
        for (const bh of Wh) try {
          bh(hh)
        } catch (vh) {
          Vh(vh)
        }
      }
      for (const xh of fh) try {
        xh(hh, kh)
      } catch (vh) {
        Vh(vh)
      }
    }
  },
  42939: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(42221);
    let Vh = null;

    function kh(hh) {
      Vh = hh
    }

    function Oh() {
      const hh = Vh;
      if (void 0 === (null === hh || void 0 === hh ? void 0 : hh.Wy)) return null;
      if ((0, xh.h)(hh)) return !1;
      try {
        return hh.Wy()
      } catch (bh) {
        return (0, xh.l)(hh, bh), !1
      }
    }
  },
  8408: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => kh,
      h: () => Oh,
      k: () => xh,
      m: () => vh
    });
    const xh = {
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
      Vh = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      kh = {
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
      Oh = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      vh = [16]
  },
  44458: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      d: () => kh,
      f: () => Vh
    });
    let xh = null;

    function Vh(hh) {
      xh = hh
    }

    function kh(hh) {
      xh === hh && (xh = null)
    }

    function Oh() {
      var hh;
      null === (hh = xh) || void 0 === hh || hh()
    }
  },
  44282: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(4835),
      Vh = Bh(4843);

    function kh() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Oh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kh;
      (0, Vh.w)(xh.j.PointerLock, xh.n.Releasing, 0, 0, 0), hh()
    }
  },
  42815: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Th,
      f: () => Wh,
      i: () => th,
      j: () => wh,
      m: () => oh
    });
    var xh = Bh(19),
      Vh = Bh(4835),
      kh = Bh(4843),
      Oh = Bh(4848),
      vh = Bh(5002),
      Zh = Bh(23);
    let Rh = !1;
    const nh = [0, 0];

    function oh(hh, bh) {
      if (Rh = 0 !== hh || 0 !== bh, (0, Oh.d)() && Rh) return !1;
      const Bh = (0, kh.w)(Vh.j.Joystick, 0, hh, bh, 0);
      return Bh && (nh[0] = hh, nh[1] = bh), Bh
    }

    function Wh() {
      return Rh
    }
    const Th = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Hh(hh) {
      return hh.classList.contains("TouchKeyHit") && fh() ? null : hh.firstElementChild
    }

    function th(hh) {
      return hh.classList.contains("TouchKeyHit") && !hh.classList.contains("CanvasZone") ? {
        whole: !fh(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Xh(Hh(hh))
      }
    }

    function fh() {
      return document.documentElement.classList.contains(vh.o)
    }

    function Xh(hh) {
      return !(hh instanceof HTMLElement) || hh.offsetWidth <= 0 || hh.offsetHeight <= 0 ? null : {
        width: hh.offsetWidth,
        height: hh.offsetHeight
      }
    }

    function Kh(hh, bh) {
      const Bh = hh => Math.min(65535, Math.round(4 * hh));
      return (Bh(hh) | Bh(bh) << 16) >>> 0
    }

    function mh(hh) {
      return {
        x: hh.left + hh.width / 2,
        y: hh.top + hh.height / 2,
        radius: Math.min(hh.width, hh.height) / 2
      }
    }
    const wh = new class {
      constructor(hh) {
        this.write = hh, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        bh ? this.elements.set(hh, {
          element: bh,
          hidden: Bh
        }) : this.elements.delete(hh), this.measureOne(hh)
      }
      measure() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = hh.left, this.canvasTop = hh.top;
        for (const bh of this.elements.keys()) this.measureOne(bh)
      }
      hitZone(hh, bh) {
        let Bh = null,
          xh = 1;
        for (const Vh of this.elements.keys()) {
          const kh = this.shown(Vh);
          if (!kh) continue;
          const {
            rect: Oh,
            element: vh
          } = kh, Zh = mh(Oh), Rh = Math.max(0, Oh.width / 2 - Zh.radius), nh = Math.max(0, Oh.height / 2 - Zh.radius), oh = Math.max(0, Math.abs(hh - Zh.x) - Rh), Wh = Math.max(0, Math.abs(bh - Zh.y) - nh), Th = vh.firstElementChild;
          let th = Math.hypot(oh, Wh) / Zh.radius;
          const fh = Xh(Hh(vh));
          fh && (th = Math.min(th, Math.max(2 * Math.abs(hh - Zh.x) / fh.width, 2 * Math.abs(bh - Zh.y) / fh.height))), th < xh && (Bh = {
            code: Vh,
            element: vh,
            key: Th,
            ...Zh
          }, xh = th)
        }
        return Bh
      }
      measureOne(hh) {
        const bh = this.shown(hh);
        if (!bh) return void this.write(Vh.j.TouchZone, hh, 0, 0, 0);
        const {
          rect: Bh,
          element: xh
        } = bh, kh = mh(Bh);
        this.write(Vh.j.TouchZone, hh, kh.x - this.canvasLeft, kh.y - this.canvasTop, Kh(Bh.width, Bh.height));
        const Oh = Xh(Hh(xh));
        this.write(Vh.j.TouchZone, 256 | hh, 0, 0, Oh ? Kh(Oh.width, Oh.height) : 0)
      }
      shown(hh) {
        const bh = this.elements.get(hh),
          Bh = xh.d.get("worldPanelHud");
        if (!bh || bh.hidden || "none" === Bh) return null;
        const Vh = bh.element.getBoundingClientRect();
        return Vh.width <= 0 || Vh.height <= 0 ? null : {
          rect: Vh,
          element: bh.element
        }
      }
    }(kh.w);
    (0, Zh.m)(vh.i, (() => {
      wh.measure()
    }))
  },
  8185: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Oh,
      e: () => Rh
    });
    var xh = Bh(4835),
      Vh = Bh(4843);
    const kh = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Oh(hh) {
      return hh instanceof HTMLElement && (!!(hh.isContentEditable || hh instanceof HTMLTextAreaElement || hh instanceof HTMLSelectElement) || hh instanceof HTMLInputElement && !kh.has(hh.type))
    }

    function vh(hh) {
      let bh = null;
      const Bh = Bh => {
          const Vh = Oh(Bh);
          Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
        },
        Vh = hh => {
          Bh(hh.target)
        },
        kh = hh => {
          Bh(hh.relatedTarget)
        },
        vh = () => {
          Bh(document.activeElement)
        },
        Zh = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Vh, Zh), document.addEventListener("focusout", kh, Zh), document.addEventListener("keydown", vh, Zh), Bh(document.activeElement), () => {
        document.removeEventListener("focusin", Vh, Zh), document.removeEventListener("focusout", kh, Zh), document.removeEventListener("keydown", vh, Zh)
      }
    }
    const Zh = new Map;

    function Rh(hh, bh) {
      var Bh;
      let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
      let kh = 0;
      for (const Vh of Zh.values()) kh |= Vh;
      return (0, Vh.E)(hh, kh & hh)
    }
  },
  44565: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Xh,
      e: () => Kh
    });
    var xh = Bh(44567),
      Vh = Bh(2319),
      kh = Bh(889),
      Oh = Bh(2280),
      vh = Bh(2503),
      Zh = Bh(1473),
      Rh = Bh(810),
      nh = Bh(1391);
    async function oh(hh, bh) {
      const {
        "3PSIDMCPP": Bh
      } = await (0, nh.postJsonWithMetricsCookiesAndJsonResponse)(`${Zh.clientSideServerUrls.indexUrl}/index/app-attestation`, bh, {
        retries: 0
      }, hh.getMetricsCookies());
      hh.setAppAttestedAuthJwt(Bh)
    }
    async function Wh(hh) {
      if ("mobileAndroid" === Rh.siteUsed && await async function(hh) {
          try {
            return await oh(hh, {
              trafficCode: await hh.getTrafficCode()
            }), !0
          } catch (bh) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", bh), !1
          }
        }(hh)) return !0;
      try {
        const {
          token: bh
        } = await (0, vh.b)();
        return await oh(hh, {
          appCheckToken: bh
        }), !0
      } catch (bh) {
        return bh instanceof Vh.d && "failed" === bh.code ? (console.warn("The app couldn't get an App Check token:", bh), hh.markAppAttestationTried()) : console.error("Failed to attest the app:", bh), !1
      }
    }
    async function Th(hh, bh) {
      return function(hh) {
        return "object" === typeof hh && null !== hh && hh.code === kh.e.VpnIp.code
      }(bh) && function(hh) {
        return Oh.appBridge.supports("appCheck") && hh.isLoggedIn() && !hh.hasTriedAppAttestation()
      }(hh) && await Wh(hh)
    }
    var Hh = Bh(42701),
      th = Bh(42200),
      fh = Bh(42398);
    const Xh = xh.c.timeForPlayerToConnect - 1e4;
    async function Kh(hh, bh, Bh, xh) {
      let Vh;
      try {
        Vh = await hh.getTrafficCode()
      } catch (nh) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", nh), new fh.x(nh)
      }
      const {
        gameNameWithVariation: kh,
        lobbyName: Oh
      } = bh, vh = () => {
        const bh = (0, Hh.i)(hh, kh, Oh, Vh, (hh => {
          var bh;
          return null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.isUsingCustomGameTexturePack(hh)) && void 0 !== bh && bh
        }));
        bh.joinOptions.wasmClient = !0;
        const vh = (0, th.K)();
        return null !== vh && (bh.joinOptions.renderBackend = vh), bh.joinOptions.joinAdHold = xh, bh
      }, {
        roomName: Zh,
        joinOptions: Rh
      } = vh();
      return {
        endpoint: bh.endpoint,
        roomName: Zh,
        joinOptions: Rh,
        session: {
          gameNameWithVariation: kh,
          lobbyName: Oh,
          playerDbId: hh.whamm
        },
        optionsAfterRefusal: async bh => await Th(hh, bh) ? vh().joinOptions : null
      }
    }
  },
  44756: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Hh,
      f: () => Wh,
      j: () => oh,
      l: () => Th
    });
    var xh = Bh(6463),
      Vh = Bh(39667),
      kh = Bh(6437),
      Oh = Bh(44639),
      vh = Bh(42437);
    let Zh = null,
      Rh = null,
      nh = null;

    function oh(hh) {
      Zh = hh, Rh = null
    }

    function Wh() {
      var hh, bh;
      return null !== (hh = null === (bh = Zh) || void 0 === bh ? void 0 : bh.footprint()) && void 0 !== hh ? hh : null
    }

    function Th() {
      var hh;
      Zh = null, Rh = null, null === (hh = nh) || void 0 === hh || hh.sessionStopped()
    }

    function Hh() {
      return nh ??= new vh.d((0, kh.i)(), {
        gc: () => {
          const hh = (0, xh.c)();
          return null === hh ? null : {
            full30s: hh.fullGcs30s(),
            high: null !== hh.highEpisode()
          }
        },
        resetBaseline: () => {
          Rh = null
        },
        markBaseline: () => {
          Rh ??= Wh()
        },
        headroomBytes: () => {
          const hh = Wh();
          return null === hh || null === Rh ? null : Rh + (0, kh.g)() - hh
        },
        sheds: () => {
          var hh, bh;
          return null !== (hh = null === (bh = Zh) || void 0 === bh ? void 0 : bh.sheds()) && void 0 !== hh ? hh : 0
        },
        reachable: Vh.k
      }, {
        now: () => performance.now(),
        after: (hh, bh) => {
          const Bh = setTimeout(bh, hh);
          return () => {
            clearTimeout(Bh)
          }
        }
      }, (() => {
        const hh = (0, Oh.g)();
        null !== hh && (0, Oh.j)(hh)
      }), (hh => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${hh}`)
      })), nh
    }
  },
  8634: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return Oh(hh, bh)
    }

    function Vh(hh, bh) {
      return Oh(kh(hh), kh(bh))
    }

    function kh(hh) {
      var bh, Bh, xh, Vh, kh;
      return {
        textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
        modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
        skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
        customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
      }
    }

    function Oh(hh, bh) {
      if (hh === bh) return !0;
      if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
      const Bh = hh,
        xh = bh,
        Vh = Object.keys(Bh);
      return Vh.length === Object.keys(xh).length && Vh.every((hh => Object.prototype.hasOwnProperty.call(xh, hh) && Oh(Bh[hh], xh[hh])))
    }
    Bh.d(bh, {
      c: () => Vh,
      g: () => xh
    })
  },
  44633: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Ch,
      h: () => Qh,
      j: () => ih,
      k: () => Kh,
      n: () => Xh
    });
    var xh = Bh(10152),
      Vh = Bh(1594),
      kh = Bh(2329),
      Oh = Bh(1493),
      vh = Bh(44549),
      Zh = Bh(10149),
      Rh = Bh(42407),
      nh = Bh(42398),
      oh = Bh(790);
    const Wh = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Th = 3,
      Hh = [500, 1500];

    function th(hh) {
      const bh = new URL(hh);
      return {
        secure: "https:" === bh.protocol || "wss:" === bh.protocol,
        host: bh.host,
        pathname: bh.pathname.replace(/\/+$/, ""),
        search: bh.searchParams.toString()
      }
    }

    function fh(hh, bh, Bh) {
      const {
        secure: xh,
        host: Vh,
        pathname: kh,
        search: Oh
      } = th(hh);
      return `${xh?"https":"http"}://${Vh}${kh}/matchmake/${bh}/${encodeURIComponent(Bh)}${Oh?`?${Oh}`:""}`
    }

    function Xh(hh, bh) {
      var Bh;
      const xh = null !== (Bh = bh.protocol) && void 0 !== Bh ? Bh : "ws";
      if ("ws" !== xh) throw new Error(`seat reservation asks for the ${xh} transport`);
      const {
        secure: Vh,
        host: kh,
        pathname: Oh,
        search: vh
      } = th(hh), Zh = new URLSearchParams(vh);
      Zh.append("sessionId", bh.sessionId), bh.reconnectionToken && Zh.append("reconnectionToken", bh.reconnectionToken);
      return `${Vh?"wss":"ws"}://${bh.room.publicAddress||`${kh}${Oh}`}/${bh.room.processId}/${bh.room.roomId}?${Zh.toString()}`
    }
    async function Kh(hh, bh, Bh) {
      var Rh;
      let Wh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const th = null !== (Rh = Wh.sleep) && void 0 !== Rh ? Rh : kh.e,
        Xh = new Oh.e(Wh.signal),
        Kh = new Zh.c((() => {
          (0, Oh.m)(Xh.controller, new Zh.d("seat"))
        })),
        {
          signal: Ch
        } = Xh;
      try {
        const kh = await (0, vh.g)((() => async function(hh, bh, Bh, kh) {
          var vh;
          const {
            signal: Zh,
            sleep: Rh
          } = kh, Wh = fh(hh, "joinOrCreate", bh), th = JSON.stringify(Bh), {
            credentials: Xh,
            path: Kh
          } = function(hh) {
            return (0, xh.o)(new URL(hh).hostname) ? "no_cookies" === oh.d.seat_no_cookies_v1 ? {
              credentials: "omit",
              path: "direct_no_cookies"
            } : {
              credentials: "include",
              path: "direct"
            } : {
              credentials: "include",
              path: "other"
            }
          }(hh);
          let Ch = null;
          for (let xh = 0; xh < Th; xh++) {
            var ih;
            if (xh > 0) await Rh(null !== (ih = Hh[xh - 1]) && void 0 !== ih ? ih : 1500, Zh);
            let hh;
            (0, Oh.w)(Zh), (0, Vh.rb)("wasm_seat_asked", performance.now(), Kh);
            try {
              hh = await wh(Wh, th, Xh, kh)
            } catch (Yh) {
              (0, Oh.w)(Zh), Ch = mh(Yh);
              continue
            }
            const {
              response: bh,
              answer: Bh,
              refusal: vh,
              lost: oh
            } = hh;
            if (null === oh) {
              if (null !== vh) throw lh(vh, Bh);
              if (bh.ok && null !== Bh && Lh(Bh)) return (0, Vh.rb)("wasm_seat_answered", performance.now(), Kh), Bh;
              Ch = new nh.v(`seat request answered HTTP ${bh.status}${null===Bh?" without JSON":" without a seat"}`, !1, void 0, bh.status)
            } else Ch = mh(oh.error)
          }
          throw null !== (vh = Ch) && void 0 !== vh ? vh : new nh.v("seat request made no attempt", !1)
        }(hh, bh, Bh, {
          ...Wh,
          signal: Ch,
          sleep: th
        })), Ch, th);
        return Kh.answered(), kh
      } finally {
        Kh.stop(), Xh.unfollow()
      }
    }

    function mh(hh) {
      return new nh.v(hh instanceof Error ? hh.message : String(hh), !0, hh)
    }
    async function wh(hh, bh, Bh, xh) {
      var Vh;
      const {
        signal: kh
      } = xh, vh = null !== (Vh = xh.fetch) && void 0 !== Vh ? Vh : fetch, Zh = await vh(hh, {
        method: "POST",
        headers: {
          ...Wh,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: bh,
        credentials: Bh,
        signal: kh
      }), {
        answer: Rh,
        lost: nh
      } = await async function(hh) {
        try {
          const bh = await hh.json();
          return {
            answer: "object" === typeof bh && null !== bh ? bh : null,
            lost: null
          }
        } catch (bh) {
          return {
            answer: null,
            lost: bh instanceof SyntaxError ? null : {
              error: bh
            }
          }
        }
      }(Zh), oh = null !== Rh && "string" === typeof Rh.error ? Rh.error : null;
      var Th;
      null !== oh && (null === (Th = xh.onRefusal) || void 0 === Th || Th.call(xh));
      return (0, Oh.w)(kh), {
        response: Zh,
        answer: Rh,
        refusal: oh,
        lost: nh
      }
    }

    function lh(hh, bh) {
      return new nh.r(hh, "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.code) ? bh.code : 0, (0, Rh.l)(hh).text)
    }
    class Ch extends Error {
      constructor(hh, bh, Bh) {
        super(hh), this.code = bh, this.fromMatchmaker = Bh, this.final = void 0, this.name = "SeatHttpError"
      }
    }
    async function ih(hh, bh, Bh) {
      let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: kh,
        answer: Oh,
        refusal: vh,
        lost: Zh
      } = await wh(fh(hh, "reconnect", bh), JSON.stringify({
        reconnectionToken: Bh
      }), !0 === Vh.sharesQuestionConnection && (0, xh.o)(th(hh).host) ? "omit" : "include", Vh);
      if (null !== Zh) throw Zh.error;
      if (!kh.ok) {
        const hh = null !== Oh && "number" === typeof Oh.code && 0 !== Oh.code ? Oh.code : null;
        throw new Ch(`the seat's reconnect was refused: ${null!==vh&&void 0!==vh?vh:`HTTP ${kh.status}`}`, null !== hh && void 0 !== hh ? hh : kh.status, null !== hh)
      }
      if (null !== vh) throw lh(vh, Oh);
      if (null === Oh || !Lh(Oh)) throw new Error("the seat's reconnect answered " + (null === Oh ? "without JSON" : "without a seat"));
      return {
        ...Oh,
        reconnectionToken: Bh
      }
    }
    const Yh = 10;

    function Qh(hh) {
      if (hh.byteLength < 2 || hh[0] !== Yh) return null;
      const bh = 2 + hh[1];
      return bh > hh.byteLength ? null : (new TextDecoder).decode(hh.subarray(2, bh))
    }

    function Lh(hh) {
      const bh = hh.room;
      return "string" === typeof hh.sessionId && "object" === typeof bh && null !== bh && "string" === typeof bh.roomId && "string" === typeof bh.processId && "string" === typeof bh.name
    }
  },
  8630: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => vh
    });
    var xh = Bh(3065),
      Vh = Bh(8634);
    let kh = null;

    function Oh(hh) {
      kh = {
        pack: hh.metaData.id === xh.e ? null : hh
      }
    }

    function vh(hh) {
      return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
    }
  },
  42065: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  44775: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      f: () => xh
    });
    const xh = "bloxd-wasm-joined",
      Vh = "bloxd-wasm-first-view"
  },
  44531: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      followPageUiPack: () => pf,
      loadGameAheadOfCode: () => MT,
      packForGame: () => Lf,
      playWasmGame: () => jf,
      prefetchWasmPreviews: () => cT,
      setGamePackConfirm: () => Zt,
      startWasmPlay: () => af,
      startWasmPreviews: () => zT
    });
    var xh = Bh(889),
      Vh = Bh(1508),
      kh = Bh(395),
      Oh = Bh(44536),
      vh = Bh(2639),
      Zh = Bh(23),
      Rh = Bh(7471),
      nh = Bh(7811),
      oh = Bh(1738),
      Wh = Bh(2333),
      Th = Bh(1748),
      Hh = Bh(10731),
      th = Bh(1594),
      fh = Bh(13750),
      Xh = Bh(886),
      Kh = Bh(1600),
      mh = Bh(7331),
      wh = Bh(2533),
      lh = Bh(6247);
    let Ch = null,
      ih = null,
      Yh = null,
      Qh = !1,
      Lh = "previews",
      ph = null,
      dh = !1,
      Ih = 0,
      Jh = null,
      Sh = 0;

    function ah(hh) {
      Lh = hh
    }

    function Nh(hh) {
      var bh;
      const Bh = hh instanceof Error ? hh.name : null;
      return null !== (bh = Xh.i.find((hh => hh === Bh))) && void 0 !== bh ? bh : "other"
    }

    function gh() {
      Ch ??= performance.now()
    }

    function Fh() {
      sh(null === ph || "ok" === ph ? "stopped" : ph)
    }

    function sh(hh) {
      var bh;
      const Bh = Jh;
      if (null === Bh) return;
      Jh = null;
      const xh = performance.now();
      (0, Kh.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (bh = ih) && void 0 !== bh ? bh : Bh) - Bh)),
        bootMs: Math.round(xh - Bh),
        recycles: Ih
      }, {
        outcome: hh,
        deviceMemory: (0, mh.f)()
      })
    }

    function qh(hh) {
      ih ??= performance.now(), ph = hh, Sh > 0 && zh()
    }

    function zh() {
      null !== ih && null !== ph && (0, th.rb)("wasm_loaded", ih, `${ph}:${(0,mh.f)()}`)
    }
    const ch = {
      ready: () => {
        wh.c.markAdmissionAwaited()
      },
      adEnded: () => {
        wh.c.markJoinAdEnded()
      },
      admitted: () => {
        wh.c.markAdmitted()
      }
    };
    var Dh = Bh(44544),
      jh = Bh(429),
      eh = Bh(810),
      Gh = Bh(34);
    var yh = Bh(42704),
      Ph = Bh(1965),
      rh = Bh(44549),
      Uh = Bh(13696),
      Ah = Bh(10149),
      Mh = Bh(43273),
      Eh = Bh(44557),
      uh = Bh(42407),
      hb = Bh(42390),
      bb = Bh(7706),
      Bb = Bh(42398),
      xb = Bh(42402),
      Vb = Bh(44565),
      kb = Bh(1519),
      Ob = Bh(93),
      vb = Bh(7480),
      Zb = Bh(4060),
      Rb = Bh(1428);
    const nb = {
      uO: () => (0, kb.e)(),
      inbuiltOverwritten: () => vb.j,
      inbuiltHidden: () => vb.f,
      reflectApplyHit: () => Rb.b,
      definerHit: () => Ob.currentUrl.c,
      emitReplaced: () => (0, Zh.e)(),
      confirmMesh: () => (0, Zb.h)(),
      decodeReplaced: () => (0, Zb.d)(),
      confirmMeshHitStack: () => (0, Zb.i)()
    };
    var ob = Bh(42410),
      Wb = Bh(44574);
    var Tb = Bh(19),
      Hb = Bh(2647),
      tb = Bh(2610),
      fb = Bh(2712),
      Xb = Bh(1467),
      Kb = Bh(1514),
      mb = Bh(42176);

    function wb() {
      return Kb.f.get().getCurrentLanguageCode()
    }

    function lb(hh) {
      const bh = () => {
        hh({
          translate: (hh, bh) => (0, Xb.v)(wb(), hh, bh),
          keyBindingText: hh => {
            const bh = (0, tb.u)(hh, Tb.d.get("isTouchScreen"));
            return null !== bh ? (0, Xb.w)(wb(), bh.translationKey, bh.params) : (0, tb.n)((0, tb.r)(hh))
          },
          socialBadge: fb.k,
          hiddenNames: Hb.e.shown,
          loadsFontRest: (0, mb.c)(wb())
        })
      };
      let Bh = !1;
      const xh = () => {
        const hh = wb();
        (0, Xb.o)(hh).then((() => {
          Bh || hh !== wb() || bh()
        }))
      };
      let Vh = (0, fb.m)();
      bh(), xh();
      const kh = [(0, Kb.i)((() => {
        bh(), xh()
      })), (0, Zh.m)("customBindingsChanged", bh), (0, Zh.m)("appManagerUpdated|isTouchScreen", bh), (0, fb.e)((() => {
        const hh = (0, fb.m)();
        hh !== Vh && (Vh = hh, bh())
      })), Hb.e.subscribe(bh)];
      return () => {
        Bh = !0;
        for (const hh of kh) hh()
      }
    }
    var Cb = Bh(1559),
      ib = Bh(1469),
      Yb = Bh(44282),
      Qb = Bh(42485);
    const Lb = {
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
      wasmScreens: ib.wasmScreens
    };
    let pb = null;

    function db(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === pb ? function(hh) {
        var bh, Bh;
        let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Vh, kh] = hh.split(":"), Oh = null !== (bh = null === (Bh = Lb[Vh]) || void 0 === Bh ? void 0 : Bh[kh]) && void 0 !== bh ? bh : hh;
        return Oh.replace(/\{\{(\w+)\}\}/g, ((hh, bh) => {
          var Bh;
          return null !== (Bh = xh[bh]) && void 0 !== Bh ? Bh : hh
        }))
      }(hh, bh) : pb(hh, bh)
    }
    const Ib = {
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
      Jb = "linear-gradient(to bottom, black calc(100% - 1.5em), transparent 100%)";
    let Sb = 0;

    function ab(hh, bh, Bh) {
      const xh = document.createElement(hh);
      return xh.className = bh, Bh.append(xh), xh
    }

    function Nb(hh, bh) {
      (0, Yb.d)(), Sb++;
      const Bh = `failureScreen-${Sb}`,
        xh = document.createElement("div");
      xh.className = "GenericPopup", xh.style.cssText = "position:relative;z-index:100", xh.setAttribute("role", "alertdialog"), xh.setAttribute("aria-modal", "true"), xh.setAttribute("aria-labelledby", `${Bh}-title`), xh.setAttribute("aria-describedby", `${Bh}-help`);
      const Vh = ab("div", "MiddleScreenPopupBackground ShowBackground", xh),
        kh = ab("div", "Box BoxLevel3 Box-large MiddleScreenPopup AnimFadeInScaleUp SmallTextLight GenericPopupWrapper", Vh);
      kh.style.cssText = "box-sizing:border-box;max-height:100%;overflow-y:auto";
      const Oh = ab("div", "PromptGenericPopup PromptGenericPopupMessageOnly", kh),
        vh = ab("h2", "PopupHeader SmallTextBold", Oh);
      vh.id = `${Bh}-title`, vh.textContent = db(hh.title);
      const Zh = ab("p", "PromptGenericPopupSubtitle SmallTextLight", Oh);
      Zh.id = `${Bh}-help`;
      const Rh = void 0 === hh.note ? "" : `\n${db(hh.note)}`;
      if (Zh.textContent = db(hh.help, hh.helpValues) + Rh, Zh.style.cssText = "margin:0;white-space:pre-line", hh.discordLink) {
        const hh = ab("a", "PromptGenericPopupSubtitle SmallTextLight", Oh);
        hh.href = Qb.b, hh.target = "_blank", hh.rel = "noreferrer", hh.setAttribute("data-pad-mouse-only", "true"), hh.style.cssText = "display:inline-flex;align-items:center;align-self:center;min-height:44px;padding:0;color:#82b3f5", hh.textContent = db("wasmScreens:reportOnDiscord")
      }
      const nh = ab("div", "PromptGenericPopupBody", Oh);
      document.body.append(xh);
      const oh = "fixed" === getComputedStyle(Vh).position;
      oh || (Vh.style.cssText = Ib.background, kh.style.cssText += `;${Ib.panel}`, Oh.style.cssText = Ib.content, vh.style.cssText = Ib.title, Zh.style.cssText += `;${Ib.help}`, nh.style.cssText = Ib.buttons);
      const Wh = (0, Cb.n)({
          id: Bh,
          kind: "popup",
          getRoot: () => Vh,
          close: null,
          memoryKey: null
        }),
        Th = () => {
          const hh = Zh.scrollTop < Zh.scrollHeight - Zh.clientHeight - 4;
          Zh.style.setProperty("-webkit-mask-image", hh ? Jb : ""), Zh.style.setProperty("mask-image", hh ? Jb : "")
        };
      Zh.addEventListener("scroll", Th, {
        passive: !0
      }), window.addEventListener("resize", Th);
      const Hh = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Th);
      return null === Hh || void 0 === Hh || Hh.observe(Zh), new Promise((Bh => {
        const Vh = hh => {
            window.removeEventListener("resize", Th), null === Hh || void 0 === Hh || Hh.disconnect(), null === bh || void 0 === bh || bh.removeEventListener("abort", kh), Wh(), xh.remove(), Bh(hh)
          },
          kh = () => {
            Vh(!1)
          };
        null === bh || void 0 === bh || bh.addEventListener("abort", kh, {
          once: !0
        });
        const Oh = (hh, bh) => {
          const Bh = ab("button", `Box BoxLevel3 Box-small BoxInteractive NewButton ${bh?"GoldButton PromptGenericPopupBodyPrimaryButton":"RedButton"} PromptGenericPopupBodyButton`, nh);
          Bh.type = "button", Bh.setAttribute(bh ? "data-pad-default-focus" : "data-pad-destructive", "true"), oh || (Bh.style.cssText = `${Ib.button};${bh?Ib.confirm:Ib.cancel}`), ab("div", "ButtonClip", Bh), ab("div", "ButtonBody", Bh).textContent = db(hh), Bh.addEventListener("click", (() => {
            Vh(bh)
          }))
        };
        null !== hh.cancel && Oh(hh.cancel, !1), Oh(hh.confirm, !0), Th()
      }))
    }
    var gb = Bh(13687),
      Fb = Bh(423),
      sb = Bh(128),
      qb = Bh(2687),
      zb = Bh(4033),
      cb = Bh(44525),
      Db = Bh(4039);
    const jb = ["none", "idle", "now"];

    function eb() {
      const hh = () => (0, zb.v)();
      return {
        memoryBytes: () => (0, zb.m)().buffer.byteLength,
        reserveUpFront: bh => hh().VT(bh),
        reserveAhead: bh => hh().xT(bh),
        setCeiling: bh => {
          hh().kT(bh)
        },
        lowWater: () => jb[hh().bT()] ?? "none",
        stats: () => function(hh) {
          const bh = new Uint32Array((0, zb.m)().buffer, hh, 17),
            Bh = hh => bh[hh] ?? 0,
            xh = hh => ({
              upFront: Bh(hh),
              ahead: Bh(hh + 1),
              onDemandInFrame: Bh(hh + 2),
              onDemand: Bh(hh + 3)
            });
          return {
            memoryBytes: Bh(0),
            initialBytes: Bh(1),
            liveBytes: Bh(2),
            peakLiveBytes: Bh(3),
            headroomBytes: Bh(4),
            unusedBytes: Bh(5),
            ceilingBytes: Bh(6),
            reservesRefused: Bh(7),
            grows: xh(8),
            grownBytes: xh(12),
            allocationsRefused: Bh(16)
          }
        }(hh().OT()),
        takeBallast: () => hh().vT(),
        takePressure: () => hh().ZT()
      }
    }
    var Gb = Bh(8124),
      yb = Bh(6521);
    var Pb = Bh(44481),
      rb = Bh(1604),
      Ub = Bh(2510),
      Ab = Bh(6271),
      Mb = Bh(2678),
      Eb = Bh(42746),
      ub = Bh(42707),
      hB = Bh(42716),
      bB = Bh(6794),
      BB = Bh(44582),
      xB = Bh(5395),
      VB = Bh(1473),
      kB = Bh(1493),
      OB = Bh(2329),
      vB = Bh(7345),
      ZB = Bh(7451),
      RB = Bh(6942),
      nB = Bh(50),
      oB = Bh(981),
      WB = Bh(2513),
      TB = Bh(979),
      HB = Bh(13586),
      tB = Bh(974),
      fB = Bh(44587),
      XB = Bh(8387),
      KB = Bh(42939),
      mB = Bh(7361),
      wB = Bh(6369);
    var lB = Bh(1609);
    const CB = "webGpuHiddenKillRetry",
      iB = 144e5;
    var YB = Bh(44593);

    function QB(hh) {
      let {
        surface: bh,
        backend: Bh
      } = hh;
      const xh = (Vh = bh.width, kh = bh.height, Math.max(0, Vh) * Math.max(0, kh) * 8);
      var Vh, kh;
      if ("webgl" !== Bh && "webgl1" !== Bh) return xh;
      try {
        var Oh;
        const hh = bh,
          xh = "webgl" === Bh ? hh.getContext("webgl2") : hh.getContext("webgl");
        null === xh || void 0 === xh || null === (Oh = xh.getExtension("WEBGL_lose_context")) || void 0 === Oh || Oh.loseContext()
      } catch {}
      return xh
    }
    var LB = Bh(7378);

    function pB(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Bh;
        const xh = bh(),
          Vh = hh ? xh.getContext("webgl") : xh.getContext("webgl2");
        return null !== Vh && (null === (Bh = Vh.getExtension("WEBGL_lose_context")) || void 0 === Bh || Bh.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var dB = Bh(44597),
      IB = Bh(44510),
      JB = Bh(42691),
      SB = Bh(790);
    const aB = (NB = function(hh) {
      const bh = new URLSearchParams(hh).get("wasmFill");
      return "any" === bh || "cores" === bh ? bh : null
    }("undefined" === typeof window ? "" : window.location.search), gB = SB.d.wasm_fill_any_cores_v1, null !== NB ? "any" === NB : "any_cores" === gB);
    var NB, gB;
    const FB = "[bloxd-wasm-client]",
      sB = [6e4, 12e4];
    let qB, zB = null;

    function cB(hh, bh) {
      clearTimeout(qB), zB = hh;
      const Bh = (hh, xh, Vh) => {
        qB = setTimeout((() => {
          const {
            due: Vh,
            filledBefore: kh
          } = (0, IB.d)(), Oh = function(hh, bh, Bh) {
            if (!(0, JB.b)(aB)) return "gate";
            const xh = hh.joined();
            return null === xh ? "no-game" : xh !== zB ? "other-game" : hh.halted() ? "halted" : bh > 0 ? null : Bh > 0 ? "filled-before" : "none-listed"
          }(bh, Vh, kh);
          if ((0, Kh.logClientMeasurement)("wasm_cache_fill", {
              due: Vh,
              filledBefore: kh,
              atS: xh / 1e3
            }, {
              result: null !== Oh && void 0 !== Oh ? Oh : "filling"
            }), null === Oh) {
            console.info(`${FB} wasm cache fill: downloading ${Vh} module(s) for the HTTP cache, ${xh/1e3} s after playable`);
            const hh = performance.now();
            return void(0, IB.f)().then((bh => {
              let {
                downloaded: Bh,
                failed: xh
              } = bh;
              const Vh = (0, IB.d)().due,
                kh = Math.round(performance.now() - hh),
                Oh = xh > 0 ? "failed" : Vh > 0 ? "left" : "filled";
              (0, Kh.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Bh,
                failed: xh,
                left: Vh,
                ms: kh
              }, {
                result: Oh
              }), console.info(`${FB} wasm cache fill ${Oh}: ${Bh} downloaded, ${xh} failed, ${Vh} still due, ${kh} ms`)
            }))
          }
          const vh = "gate" === Oh ? void 0 : sB[hh + 1],
            Zh = `${FB} wasm cache fill skipped: ${Oh}, ${xh/1e3} s after playable, ${`${Vh} module(s) due, ${kh} filled before`}${void 0===vh?"":"; checking again later"}`;
          "none-listed" === Oh || "filled-before" === Oh ? console.info(Zh) : "gate" !== Oh && console.warn(Zh), void 0 !== vh && Bh(hh + 1, vh, vh - xh)
        }), Vh)
      };
      Bh(0, sB[0], sB[0])
    }
    var DB = Bh(42313),
      jB = Bh(1093);
    const eB = {
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var GB = Bh(8378),
      yB = Bh(44604);
    class PB {
      constructor(hh, bh, Bh) {
        this.showView = hh, this.holdForAd = bh, this.render = Bh
      }
      pointerUnlockRequestsChanged() {
        (0, fB.E)()
      }
      untilPointerLockSettled() {
        return (0, fB.Q)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, fB.s)())
        }]
      }
      setGameViewShown(hh) {
        this.showView(hh)
      }
      setGameView(hh) {
        (0, yB.l)(hh)
      }
      videoAdHold(hh, bh) {
        this.holdForAd(hh, bh)
      }
      gameRender() {
        return this.render()
      }
    }
    class rB {
      leave(hh) {
        ! function(hh) {
          if (null !== (0, Th.c)().websocketUrl) try {
            (0, GB.B)().leaveGame(hh)
          } finally {
            (0, Th.p)({
              websocketUrl: null
            })
          }
        }(hh)
      }
      isReplay() {
        return !1
      }
    }
    class UB {
      constructor(hh) {
        this.workMs = hh
      }
      watchFrameStarts(hh) {
        return (0, GB.o)(hh)
      }
      watchFrames(hh) {
        return (0, GB.n)(hh)
      }
      watchTicks(hh) {
        return (0, GB.r)(hh)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var AB = Bh(42500),
      MB = Bh(1757),
      EB = Bh(44612);

    function uB(hh) {
      return hh >= 0 ? Math.min(1, hh) : 0
    }

    function hx(hh, bh) {
      const {
        fade: Bh
      } = hh;
      return null === Bh || bh - Bh.at >= Bh.ms ? hh.volume : Bh.from + (hh.volume - Bh.from) * Math.max(0, (bh - Bh.at) / Bh.ms)
    }

    function bx(hh) {
      const bh = Object.entries(hh),
        Bh = new Uint32Array(bh.length);
      let xh = 0;
      for (const [Oh, [, vh]] of bh.entries()) Bh[Oh] = vh.length, xh += vh.length;
      const Vh = new Float64Array(3 * xh);
      let kh = 0;
      for (const [, Oh] of bh)
        for (const hh of Oh) Vh.set(hh, kh), kh += 3;
      return {
        blocks: bh.map((hh => {
          let [bh] = hh;
          return bh
        })).join("\0"),
        counts: Bh,
        values: Vh
      }
    }
    class Bx {
      constructor(hh, bh) {
        this.core = hh, this.warn = bh, this.latest = 0
      }
      async feed() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xx;
        const bh = ++this.latest;
        let Bh;
        try {
          Bh = await hh()
        } catch (xh) {
          return void(this.core.isStopped || bh !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", xh))
        }
        bh === this.latest && (this.core.setBlockColours(Bh) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function xx() {
      return bx((await Bh.e(9).then((() => Bh(40021)))).averageColors)
    }
    var Vx = Bh(8389),
      kx = Bh(8393),
      Ox = Bh(42340),
      vx = Bh(6754),
      Zx = Bh(42494),
      Rx = Bh(42298),
      nx = Bh(410),
      ox = Bh(10426),
      Wx = Bh(402),
      Tx = Bh(133),
      Hx = Bh(42221);
    const tx = [3e4, 12e4, 3e5];
    class fx extends Error {}
    const Xx = {
      mobTypes: nx.h,
      vehicleTypes: ox.e,
      mobAiStates: nx.g,
      playerPoses: Wx.n
    };
    var Kx = Bh(42209),
      mx = Bh(42467),
      wx = Bh(42224),
      lx = Bh(42248);

    function Cx(hh) {
      const {
        lost: bh,
        nowMs: Bh,
        drewAtMs: xh,
        visibilityChangedAtMs: Vh,
        hidden: kh,
        animationFrameAtMs: Oh
      } = hh;
      let vh;
      return vh = kh ? "hidden" : null === xh ? "none" : null !== Vh && Vh > xh ? "shown" : ix(Bh - xh), {
        lossCause: void 0 === bh ? "none" : (0, mB.q)(!1, bh.message, "destroyed" === bh.reason),
        lossStall: vh,
        lossRaf: null === Oh ? "none" : ix(Bh - Oh)
      }
    }

    function ix(hh) {
      return String(Math.max(0, Math.round(hh)))
    }
    var Yx = Bh(6490),
      Qx = Bh(41996),
      Lx = Bh(42433);
    const px = [15, 60, 300, 900, 1800],
      dx = 4,
      Ix = 100;

    function Jx(hh, bh) {
      return Math.max(0, Math.floor((bh - hh) / 1e3))
    }

    function Sx(hh) {
      return px.filter((bh => bh <= hh)).length
    }

    function ax(hh) {
      return hh
    }

    function Nx(hh) {
      var bh;
      return null !== (bh = px[Sx(hh) - 1]) && void 0 !== bh ? bh : 0
    }

    function gx(hh) {
      return Math.round(hh / Qx.c)
    }
    var Fx = Bh(42337),
      sx = Bh(44616),
      qx = Bh(1238),
      zx = Bh(11067),
      cx = Bh(845),
      Dx = Bh(44623),
      jx = Bh(44625),
      ex = Bh(4088),
      Gx = Bh(1578);
    const yx = "Reconnecting";
    class Px {
      constructor(hh) {
        this.hooks = hh, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = hh => {
          hh.persisted || this.leave()
        }, this.controller = new ex.f(((bh, Bh) => hh.reconnect(bh, Bh)), {
          isSessionLive: () => !this.ended && hh.isLive(),
          onPhaseChanged: hh => {
            this.onPhaseChanged(hh)
          },
          onReconnected: bh => {
            hh.onReconnected(bh)
          },
          onGaveUp: bh => {
            !this.ended && hh.isLive() && hh.onGaveUp(this.sessionBased, bh)
          }
        })
      }
      onInitialInfo(hh, bh) {
        this.graceMs = hh, this.sessionBased = bh
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(hh) {
        this.ended || this.controller.onConnectionLost(hh, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const hh = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          bh = this.controller.heldToken;
        this.end(), hh && "" !== bh && this.hooks.releaseSeat(bh)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(hh) {
        const bh = (0, ex.G)(hh);
        bh !== this.stopped && (this.stopped = bh, this.hooks.freeze(bh));
        const Bh = "frozen" === hh || "resuming" === hh && this.frozen;
        Bh && !this.frozen ? (0, Gx.C)(yx, {
          overridesPause: !0
        }) : !Bh && this.frozen && (0, Gx.y)(yx), this.frozen = Bh, this.setListening("connected" !== hh), Zh.i.OW(ex.C, Bh ? "frozen" : hh)
      }
      setListening(hh) {
        hh !== this.listening && (this.listening = hh, hh ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var rx = Bh(8185),
      Ux = Bh(4835);
    const Ax = Ux.z.KeysDisabled | Ux.z.LookFrozen | Ux.z.ClicksSuppressed,
      Mx = ex.i,
      Ex = 2 * ex.i;
    var ux = (0, jx.e)("resumingConn");
    class hV {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = hh, this.now = bh, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, ux, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Px({
          reconnect: (hh, bh) => this.reconnect(hh, bh),
          isLive: () => hh.isLive(),
          onReconnected: bh => {
            this.landed = bh, hh.onReconnected(bh), this.landIfResumed()
          },
          onGaveUp: (bh, Bh) => {
            this.abortAttempt(), hh.onGaveUp(bh, Bh)
          },
          freeze: bh => {
            hh.dN(bh), (0, rx.e)(Ax, bh ? Ax : 0, "reconnectFreeze")
          },
          releaseSeat: hh => {
            this.releaseSeat(hh)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Dx.e)(this, ux)[ux]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(hh) {
        let {
          conn: bh,
          graceMs: Bh,
          sessionBased: xh,
          replayOffer: Vh
        } = hh;
        this.session.onInitialInfo(Bh, xh), this.isResuming() && (this.initialInfoConn = bh, this.initialInfoOffer = Vh, this.landIfResumed())
      }
      onResumeComplete(hh) {
        0 !== hh && (hh === (0, Dx.e)(this, ux)[ux] ? ((0, Dx.e)(this, ux)[ux] = 0, this.land()) : this.isResuming() && (this.completedEarlyConn = hh))
      }
      land() {
        this.session.onResumed(), this.shell.onLanded()
      }
      onDropped(hh) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Dx.e)(this, ux)[ux] = 0, this.session.onConnectionLost(hh)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Dx.e)(this, ux)[ux] = 0, this.session.end()
      }
      reconnect(hh, bh) {
        const Bh = this.attempt;
        if (null !== Bh && this.awaitingJoinRoom(Bh, Bh.socket.joinDeadlineMs)) return Bh.result;
        this.abortAttempt();
        const xh = new AbortController,
          Vh = this.drops,
          kh = {
            attachedAt: null,
            joinDeadlineMs: Mx
          },
          Oh = this.shell.reconnect(hh, xh.signal, (hh => {
            kh.attachedAt = this.now(), kh.joinDeadlineMs = hh ? Ex : Mx
          }), bh).then((hh => {
            if (this.clearAttempt(vh), this.drops !== Vh) throw new Error("the resumed room dropped before its attempt settled");
            return hh
          }), (hh => {
            throw this.clearAttempt(vh), hh
          })),
          vh = {
            abort: xh,
            socket: kh,
            result: Oh
          };
        return this.attempt = vh, Oh
      }
      clearAttempt(hh) {
        this.attempt === hh && (this.attempt = null)
      }
      abortAttempt() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const bh = this.attempt;
        this.attempt = null, null === bh || void 0 === bh || bh.abort.abort(hh)
      }
      awaitingJoinRoom(hh, bh) {
        let {
          socket: {
            attachedAt: Bh
          }
        } = hh;
        return null !== Bh && this.now() - Bh < bh
      }
      releaseSeat(hh) {
        const bh = this.attempt,
          Bh = null !== bh && this.awaitingJoinRoom(bh, Mx);
        this.abortAttempt(new Bb.u), Bh || this.shell.releaseSeat(hh)
      }
      landIfResumed() {
        const hh = this.landed;
        if (null !== hh && hh.conn === this.initialInfoConn) {
          const bh = this.initialInfoOffer && this.completedEarlyConn !== hh.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !bh) return void this.land();
          (0, Dx.e)(this, ux)[ux] = hh.conn, this.session.onResuming()
        }
      }
    }
    class bV {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = hh, this.now = bh, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.heardSince = null, this.ranMs = 0, this.missed = !1, this.check = () => {
          var hh;
          const bh = this.now(),
            Bh = bh - this.lastCheckAt <= 2e3,
            xh = "visible" === document.visibilityState,
            Vh = bh - Math.max(this.lastCheckAt, this.lastHeardAt);
          this.ranMs += Math.min(Vh, 2e3), this.missed ||= !xh || !this.wasVisible || Vh > 5e3, this.lastCheckAt = bh, !xh || Bh && this.wasVisible || (this.resumedAt = bh), this.wasVisible = xh, xh && null !== (hh = eB.serverSilenceExcused) && void 0 !== hh && hh.call(eB) ? this.lastHeardAt = bh : xh && bh - this.lastHeardAt > 12e3 && bh - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = bh(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        const hh = this.now();
        (null === this.heardSince || hh - this.lastHeardAt > 5e3) && (this.heardSince = hh), this.lastHeardAt = hh, this.ranMs = 0, this.missed = !1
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
    var BV = Bh(44633);
    var xV = Bh(42270),
      VV = Bh(42262),
      kV = Bh(3065),
      OV = Bh(2598),
      vV = Bh(7205),
      ZV = Bh(42302),
      RV = Bh(8630);

    function nV(hh) {
      let {
        pack: bh,
        gameSource: Bh
      } = hh;
      if (null !== Bh && "" !== Bh) return `game:${Bh}`;
      if (null === bh) return "default";
      const {
        id: xh,
        version: Vh
      } = bh.metaData;
      if (xh !== kV.n.CUSTOM) return `${xh}@${Vh}`;
      const kh = [];
      for (const Oh of [bh.textureOverrides, bh.modelOverrides, bh.animations])
        for (const [hh, bh] of Object.entries(null !== Oh && void 0 !== Oh ? Oh : {})) kh.push(`${hh}:${bh.length}`);
      return `${xh}:${(0,OV.l)(kh.join())}`
    }
    var oV = Bh(7446),
      WV = Bh(6768),
      TV = Bh(44639),
      HV = Bh(1181),
      tV = Bh(6777),
      fV = Bh(87),
      XV = Bh(6463),
      KV = Bh(944),
      mV = Bh(6393),
      wV = Bh(6452),
      lV = Bh(6416),
      CV = Bh(42699),
      iV = Bh(7478),
      YV = Bh(44647);
    const QV = Object.values(Vx.r).reduce(((hh, bh) => hh | bh), 0),
      LV = {
        [Vx.u.LabLow]: QV,
        [Vx.u.Default]: QV,
        [Vx.u.High]: QV,
        [Vx.u.LowPack]: Vx.g.LowPack,
        [Vx.u.Phone]: Vx.g.Phone,
        [Vx.u.PhoneLowPack]: Vx.g.PhoneLowPack
      };

    function pV(hh) {
      let {
        flagOn: bh,
        forced: Bh,
        gpuOff: xh,
        mobile: Vh,
        preset: kh,
        debug: Oh = !1,
        tier: vh = null,
        armB: Zh = !1
      } = hh;
      if (!(null !== Bh && void 0 !== Bh ? Bh : bh && !xh)) return 0;
      let Rh = null === vh ? function(hh, bh) {
          return hh ? "low" === bh ? Vx.u.PhoneLowPack : Vx.u.Phone : "low" === bh ? Vx.u.LowPack : "high" === bh || "ultra" === bh ? Vx.u.High : Vx.u.Default
        }(Vh, kh) : dV[vh],
        nh = LV[Rh];
      if (0 === nh) {
        if (!Oh) return 0;
        Rh = Vx.u.LabLow, nh = QV
      }
      const oh = (Oh ? Vx.f : 0) | (Zh ? Vx.c : 0);
      return (nh | Rh << Vx.i | oh) >>> 0
    }
    const dV = {
      low: Vx.u.LabLow,
      default: Vx.u.Default,
      high: Vx.u.High,
      phone: Vx.u.Phone
    };
    var IV = Bh(39667),
      JV = Bh(7220),
      SV = Bh(42381),
      aV = Bh(42379),
      NV = Bh(42383);
    const gV = kx.jb.ChunkRequested | kx.jb.ChunkStored | kx.jb.MeshLanded | kx.jb.PlayerChunk | kx.jb.WorldgenQueued | kx.jb.WorldgenGenerated | kx.jb.PlaceWaitOut | kx.jb.PlacedLateNear | kx.jb.PlacedLateFar;
    var FV = Bh(6935),
      sV = Bh(43135),
      qV = Bh(4843),
      zV = Bh(2129),
      cV = Bh(2226),
      DV = Bh(1876),
      jV = Bh(5993),
      eV = Bh(757);
    const GV = 5,
      yV = 1e4,
      PV = 150,
      rV = PV + 10;
    let UV, AV = [],
      MV = 0,
      EV = !1;

    function uV(hh, bh) {
      EV || (EV = !0, document.addEventListener("pointerlockchange", (() => {
        MV++
      })));
      const Bh = MV,
        xh = performance.now();
      clearTimeout(UV), UV = setTimeout((() => {
        const Vh = performance.now();
        Vh - xh > 2 * PV || !hh() || ! function(hh) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && MV === hh && !(0, Wh.f)()
        }(Bh) || (AV = AV.filter((hh => Vh - hh < yV)), AV.length >= GV || (AV.push(Vh), window.focus(), bh()))
      }), PV)
    }
    var hk = Bh(7411);

    function bk(hh) {
      const bh = hh instanceof Element && hh !== document.body && hh !== document.documentElement && !(0, cV.n)(hh) && !hh.closest("#root");
      return {
        editable: (0, hk.i)(hh),
        outsideView: bh
      }
    }
    var Bk = Bh(1197),
      xk = Bh(6550);

    function Vk(hh) {
      return hh instanceof HTMLIFrameElement && null !== hh.closest(`[${xk.g}]`)
    }
    var kk = Bh(4848),
      Ok = Bh(8408),
      vk = Bh(6939);
    const Zk = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((hh => `[role='${hh}']:not([aria-disabled='true'])`))].join(", ");
    class Rk {
      constructor(hh) {
        this.releaseAsk = void 0, this.onPointer = hh => {
          (0, fB.r)() && "mouse" === hh.pointerType && ("pointercancel" === hh.type ? this.end(!1) : "pointerup" !== hh.type && 0 !== hh.buttons || this.end(!0))
        }, this.releaseAsk = new vk.e(hh)
      }
      press(hh) {
        this.end(!1);
        const bh = function(hh) {
          return hh instanceof Element && (null !== hh.closest(Zk) || "pointer" === getComputedStyle(hh).cursor)
        }(hh);
        return bh && (0, fB.K)(!0), bh
      }
      end(hh) {
        this.releaseAsk.cancel(), (0, fB.r)() && ((0, fB.K)(!1), hh && this.releaseAsk.start())
      }
    }
    var nk = Bh(2275),
      Wk = Bh(44654),
      Tk = Bh(6422),
      Hk = Bh(7644);
    const tk = 1e3 / 72;
    class fk {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(hh, bh, Bh) {
        if (null !== this.fell) return null;
        if (!Bh) return this.leftPlay(), null;
        const xh = this.lastMs;
        if (this.lastMs = hh, null === xh) return null;
        const Vh = hh - xh;
        if (!(Vh > 0) || Vh > 5e3) return this.leftPlay(), this.lastMs = hh, null;
        this.started = !0, this.playMs += Vh, this.sinceEnteredMs += Vh, this.windowMs += Vh, this.intervals.push(Vh);
        const kh = Vh > Hk.c,
          Oh = "drawn" !== bh;
        return this.late += kh ? 1 : 0, this.undrawn += Oh ? 1 : 0, this.hitches += kh || Oh ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const hh = this.intervals.length,
          bh = Xk(this.intervals),
          Bh = this.late / hh,
          xh = this.undrawn / hh,
          Vh = bh <= 20 && this.hitches / hh >= .2,
          kh = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), kh ? (this.badInRow = Vh ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: bh,
          lateShare: Bh,
          undrawnShare: xh
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Xk(hh) {
      var bh;
      const Bh = [...hh].sort(((hh, bh) => hh - bh));
      return null !== (bh = Bh[Bh.length >> 1]) && void 0 !== bh ? bh : Number.NaN
    }
    let Kk = null,
      mk = !1;

    function wk() {
      mk = !1
    }

    function lk(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      mk && (0, Tk.d)(hh, bh)
    }

    function Ck(hh) {
      lk("mfn_touch_page"), hh.target === Kk && lk("mfn_touch_canvas")
    }
    const ik = {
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
      Yk = 1e3,
      Qk = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Lk = null,
      pk = !1;

    function dk(hh, bh) {
      if (!pk) return;
      null !== Lk && Lk[bh ? "lookStamps" : "pressStamps"]++;
      const Bh = bh ? "look" : "press";
      hh < Qk[Bh] && (Qk[Bh] = hh)
    }

    function Ik(hh, bh, Bh, xh) {
      if (null === bh) return {
        surface: hh,
        mid: null
      };
      const {
        parts: Vh,
        overridden: kh
      } = (0, lV.i)();
      "mid_frames" === bh && kh && console.info(`[mid frames] parts ${[...Vh].join(",")||"none"}${Vh.has("transfer")?"":": no transfer"}`);
      const Oh = Bh ? xh ? function() {
        var hh;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const bh = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === bh || void 0 === bh || null === (hh = bh.getExtension("WEBGL_lose_context")) || void 0 === hh || hh.loseContext(), null !== bh
      }() ? null : "mfc_no_offscreen_webgl2" : "mfc_renderer_open" : "mfc_not_webgl2";
      return null !== Oh ? (console.info(`[mid frames] none this session: ${Oh}`), {
        surface: hh,
        mid: {
          arm: bh,
          outcome: Oh
        }
      }) : "control" !== bh && Vh.has("transfer") ? {
        surface: hh.transferControlToOffscreen(),
        mid: {
          arm: bh,
          outcome: "mfc_handed_over"
        }
      } : {
        surface: hh,
        mid: {
          arm: bh,
          outcome: "mfc_would_hand_over"
        }
      }
    }
    class Jk {
      constructor() {
        this.element = null
      }
      set(hh) {
        if (hh === (null !== this.element)) return;
        var bh;
        if (!hh) return null === (bh = this.element) || void 0 === bh || bh.remove(), void(this.element = null);
        const Bh = document.createElement("div");
        Bh.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Bh), Bh.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Bh
      }
    }
    class Sk {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = hh, this.sumMs = 0, this.count = 0
      }
      add(hh) {
        this.sumMs += hh, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * hh) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class ak {
      constructor(hh, bh, Bh) {
        var xh, Vh;
        this.host = Bh, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Jk, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, nk.m)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Sk(null === (xh = this.lagSamples) || void 0 === xh ? void 0 : xh.raf), this.lagMid = new Sk(null === (Vh = this.lagSamples) || void 0 === Vh ? void 0 : Vh.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new fk, this.drewMid = !1, this.arm = void 0, this.offscreen = void 0, this.arm = hh.arm, this.offscreen = "mfc_handed_over" === hh.outcome, (0, Tk.f)(hh.outcome) && function(hh) {
          Kk = hh, window.addEventListener("touchstart", Ck, {
            capture: !0,
            passive: !0
          }), document.addEventListener("visibilitychange", wk)
        }(bh);
        const {
          parts: kh,
          overridden: Oh
        } = (0, lV.i)();
        this.parts = kh, this.partsOverridden = Oh, this.since = performance.now(), pk = !0, Qk.look = 1 / 0, Qk.press = 1 / 0, null !== this.lagSamples && (Lk = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(hh, bh, Bh, xh) {
          window.__bloxdMidFrameLag = () => ({
            arm: hh,
            offscreen: bh,
            raf: Nk(Bh.raf),
            mid: Nk(Bh.mid),
            counts: {
              ...xh
            },
            page: (0, Tk.i)()
          })
        }(this.arm, this.offscreen, this.lagSamples, Lk))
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
      holds(hh, bh) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && hh && !(0, Wk.f)(Yk, bh)
      }
      animationFrame(hh) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (hh - this.lastRafMs <= 5e3 && lk("mfn_play_ms", hh - this.lastRafMs), this.intervals.push(hh - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = hh
      }
      afterAnimationFrame(hh, bh, Bh) {
        const xh = performance.now(),
          Vh = this.host.inGame();
        ! function(hh) {
          mk = hh && null !== Kk
        }(Vh && !document.hidden), "drawn" === bh && (this.rafDrawn++, lk("mfn_raf_drawn"), this.count("raf"), this.drew(this.lagRaf, xh, !0));
        const kh = this.fallBackWatch.frame(hh, bh, Vh && !document.hidden);
        if (null !== kh && this.fallBack(kh), this.hold.set(this.holds(Vh, xh)), xh - this.since >= 6e4 && this.report(xh), !this.drawsMids) return void(this.offscreen && this.fellBack && lk("mfn_skip_fell_back"));
        const Oh = this.intervalMs(),
          vh = this.skipWhy(Vh, Oh, bh, xh - Bh, xh);
        null === vh ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, hh + Oh / 2 - xh))) : this.skip(vh)
      }
      fallBack(hh) {
        this.clearTimer(),
          function(hh, bh, Bh) {
            (0, Kh.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(hh.playMs / 1e3),
              median_ms: Math.round(10 * hh.medianMs) / 10,
              late_pct: Math.round(100 * hh.lateShare),
              undrawn_pct: Math.round(100 * hh.undrawnShare)
            }, {
              ...Bh,
              drew: bh ? "yes" : "no"
            }), (0, th.W)({
              value: bh ? "midfb_drew" : "midfb_shadow",
              playMs: hh.playMs
            })
          }(hh, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), pk = !1, Kk = null, mk = !1, window.removeEventListener("touchstart", Ck, {
          capture: !0
        }), document.removeEventListener("visibilitychange", wk), this.report(performance.now())
      }
      skipWhy(hh, bh, Bh, xh, Vh) {
        return hh ? document.hidden ? "hidden" : (0, Wk.f)(Yk, Vh) ? "projected" : bh >= tk && bh <= 20 ? "paced" === Bh ? "gpu_paced" : Math.max(xh, this.midCostMs) > bh / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Wk.f)(Yk, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const hh = performance.now(),
          bh = this.host.runMid(hh);
        switch (this.midCostMs = performance.now() - hh, bh) {
          case Vx.bc.Drawn:
            this.midDrawn++, lk("mfn_mid_drawn"), this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Vx.bc.Paced:
            this.midPaced++, lk("mfn_skip_gpu_paced"), this.count("midPaced");
            break;
          case Vx.bc.NotDrawn:
            this.skip("not_drawn");
            break;
          case Vx.bc.Refused:
            this.skip("refused"), this.countRefusal(hh)
        }
      }
      intervalMs() {
        return Xk(this.intervals)
      }
      skip(hh) {
        var bh;
        this.skips.set(hh, (null !== (bh = this.skips.get(hh)) && void 0 !== bh ? bh : 0) + 1);
        const Bh = ik[hh];
        null !== Bh && lk(Bh), null !== this.lagSamples && this.count(`skip_${hh}`)
      }
      countRefusal(hh) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const bh = this.host.midRefusal(hh);
        0 === bh && this.count("refused_unexplained");
        for (let Bh = 0; Bh < 32; Bh++) bh & 1 << Bh && this.count(`refused_bit_${Bh}`)
      }
      count(hh) {
        var bh;
        null !== this.lagSamples && null !== Lk && (Lk[hh] = (null !== (bh = Lk[hh]) && void 0 !== bh ? bh : 0) + 1)
      }
      drew(hh, bh, Bh) {
        const xh = Bh ? Math.min(Qk.look, Qk.press) : Qk.look;
        xh !== 1 / 0 && hh.add(bh - xh), Qk.look = 1 / 0, Bh && (Qk.press = 1 / 0)
      }
      report(hh) {
        var bh, Bh;
        const xh = (hh - this.since) / 1e3;
        if (0 === this.rafDrawn || xh <= 0) return void(this.since = hh);
        const Vh = this.intervalMs(),
          kh = {
            seconds: Math.round(xh),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / xh * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Vh) ? Math.round(10 * Vh) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Oh, vh] of this.skips) kh[`skip_${Oh}`] = vh;
        (0, Kh.logClientMeasurement)("mid_frames", kh, this.tags), this.since = hh, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Sk(null === (bh = this.lagSamples) || void 0 === bh ? void 0 : bh.raf), this.lagMid = new Sk(null === (Bh = this.lagSamples) || void 0 === Bh ? void 0 : Bh.mid)
      }
    }

    function Nk(hh) {
      const bh = [...hh].sort(((hh, bh) => hh - bh)),
        Bh = hh => {
          var Bh;
          return 0 === bh.length ? null : null !== (Bh = bh[Math.min(bh.length - 1, Math.ceil(hh * bh.length) - 1)]) && void 0 !== Bh ? Bh : null
        };
      return {
        n: bh.length,
        p50: Bh(.5),
        p90: Bh(.9),
        p99: Bh(.99)
      }
    }
    const gk = new Set([Vx.Kb.KeyDown, Vx.Kb.MouseMove, Vx.Kb.MouseDown, Vx.Kb.Wheel, Vx.Kb.TouchStart, Vx.Kb.TouchMove]);

    function Fk(hh) {
      return (hh.shiftKey ? Vx.ec.Shift : 0) | (hh.ctrlKey ? Vx.ec.Ctrl : 0) | (hh.altKey ? Vx.ec.Alt : 0) | (hh.metaKey ? Vx.ec.Meta : 0) | ("repeat" in hh && hh.repeat ? Vx.ec.Repeat : 0) | (hh.isTrusted ? 0 : Vx.ec.Untrusted | function(hh) {
        try {
          const {
            editable: bh,
            outsideView: Bh
          } = bk(hh.target);
          return (bh ? Vx.ec.UntrustedEditable : 0) | (Bh ? Vx.ec.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(hh))
    }

    function sk(hh) {
      return "touchOnly" !== (0, eV.b)() && "function" === typeof hh.requestPointerLock && !(0, DV.g)(navigator.userAgent)
    }

    function qk(hh) {
      return 0 === hh.button ? hh.altKey ? Ok.k["Alt+Left Click"] : Ok.k.Mouse1 : 1 === hh.button ? Ok.k.Mouse2 : Ok.k.Mouse3
    }

    function zk(hh) {
      return 1 === hh ? 4 : 2 === hh ? 2 : 1 << hh
    }
    const ck = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Dk = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      jk = 32768,
      ek = 1,
      Gk = 10;

    function yk(hh) {
      return Math.min(Math.max(Math.round(hh), 0), 65535)
    }

    function Pk(hh, bh, Bh) {
      const xh = function() {
          const hh = new AbortController,
            bh = {
              capture: !0,
              passive: !0,
              signal: hh.signal
            };
          let Bh = !1,
            xh = -1 / 0,
            Vh = !1,
            kh = !0;
          document.addEventListener("pointerover", (hh => {
            "touch" !== hh.pointerType && (Bh = Vk(hh.target), kh ||= Bh)
          }), bh);
          const Oh = hh => {
            xh = performance.now(), Vh = hh.type.startsWith("touch") || "touch" === hh.pointerType
          };
          for (const vh of xk.e) window.addEventListener(vh, Oh, bh);
          return document.addEventListener("visibilitychange", (() => {
            kh ||= document.hidden
          }), bh), window.addEventListener("blur", (() => {
            const hh = navigator.userActivation,
              bh = (null === hh || void 0 === hh ? void 0 : hh.isActive) && performance.now() - xh > xk.h;
            kh = Bh || Vh || bh
          }), {
            passive: !0,
            signal: hh.signal
          }), {
            tookItself: () => !kh && document.hasFocus() && Vk(document.activeElement),
            stop: () => {
              hh.abort(), kh = !0
            }
          }
        }(),
        Vh = [xh.stop],
        kh = (hh, bh, Bh, xh) => {
          const kh = hh => {
            (0, cV.r)(hh) || Bh(hh)
          };
          hh.addEventListener(bh, kh, xh), Vh.push((() => {
            hh.removeEventListener(bh, kh, xh)
          }))
        },
        Oh = (hh, bh) => {
          Vh.push((0, Bk.d)(hh, (hh => {
            (0, cV.r)(hh) || bh(hh)
          })))
        },
        vh = {
          capture: !0,
          passive: !0
        },
        Zh = (hh, Bh, xh, Vh, kh) => (!(0, kk.d)() || !gk.has(hh)) && (bh(hh, Bh, xh, Vh, kh), !0),
        Rh = () => document.pointerLockElement === hh,
        nh = (0, cx.c)(),
        oh = hh => {
          hh.ctrlKey && Bh.ctrlCombosAreGames() && !(0, rx.c)(hh.target) && !(0, jV.f)(hh) && hh.preventDefault()
        },
        Wh = (hh, xh, Vh) => {
          Bh.inspect(hh, xh, !1), bh(Vx.Kb.KeyUp, xh, 0, 0, (0, qV.o)(Vh, hh.timeStamp)), Bh.keyReleased(xh)
        },
        Th = new Map,
        Hh = (hh, bh, Bh) => hh[Bh] || ("AltRight" === bh || "ControlLeft" === bh) && hh.getModifierState("AltGraph"),
        th = new Map,
        fh = () => {
          Th.clear(), th.clear()
        },
        Xh = hh => {
          if (hh.isTrusted && document.hasFocus())
            for (const [bh, Bh] of th) th.delete(bh), Hh(hh, bh, Bh) || (Th.delete(bh), Wh(hh, Ok.k[bh], Fk(hh)))
        };
      hh.tabIndex = -1;
      let Kh = 0,
        mh = 0;
      const wh = () => {
          const bh = hh.getBoundingClientRect();
          Kh = bh.left, mh = bh.top
        },
        lh = !Bh.canLock(),
        Ch = lh && (0, DV.g)(navigator.userAgent);
      let ih = "mouse";
      const Yh = () => !Rh() && ("mouse" === ih || !Bh.touchUiShown()),
        Qh = (hh, bh, Bh) => {
          const xh = (yk(hh.clientX - Kh) | yk(hh.clientY - mh) << 16) >>> 0;
          Zh(Vx.Kb.MouseMove, Vx.hc.Point, bh, Bh, xh)
        },
        Lh = () => {
          Bh.viewShown() && (0, fB.S)()
        };
      let ph = !1,
        dh = 0;
      const Ih = () => {
        ph && (ph = !1, Bh.viewShown() && (0, fB.R)())
      };
      Vh.push((() => {
        clearTimeout(dh)
      })), kh(window, "keydown", (hh => {
        "Escape" === hh.key ? (0, fB.h)() : hh.repeat || (0, rx.c)(hh.target) || (ph = !0, clearTimeout(dh), dh = window.setTimeout(Ih, 0))
      }), vh), kh(window, "keydown", (hh => {
        Ih(), oh(hh), Xh(hh);
        const bh = Ok.k[hh.code];
        if ("number" !== typeof bh || !Bh.viewShown()) return;
        const xh = (0, rx.c)(hh.target);
        xh || !Bh.prevents(bh) && !ck.has(hh.code) || hh.preventDefault(), hh.repeat || Bh.inspect(hh, bh, !0), Zh(Vx.Kb.KeyDown, bh, 0, 0, (0, qV.o)(Fk(hh), hh.timeStamp)) && Th.set(hh.code, bh), xh || Bh.keyPressed(bh)
      }), {
        capture: !1,
        passive: !1
      }), kh(window, "keyup", (hh => {
        "Escape" === hh.key && (0, fB.i)(), oh(hh), Th.delete(hh.code), th.delete(hh.code), Xh(hh);
        const bh = Ok.k[hh.code];
        "number" === typeof bh && Wh(hh, bh, Fk(hh))
      }), {
        capture: !0,
        passive: !1
      }), kh(document, "fullscreenchange", (hh => {
        document.fullscreenElement && (0, fB.s)() && !Rh() && lb(hh), (0, fB.o)()
      }), {
        passive: !0
      });
      const Jh = hh => {
        "mouse" === ih && Yh() ? Qh(hh, hh.movementX, hh.movementY) : Rh() ? (dk(hh.timeStamp, !0), Zh(Vx.Kb.MouseMove, Vx.hc.Stamped, hh.movementX, hh.movementY, (0, qV.o)(0, hh.timeStamp))) : Zh(Vx.Kb.MouseMove, 0, hh.movementX, hh.movementY, 0)
      };
      let Sh, ah = !1,
        Nh = null,
        gh = 0,
        Fh = null;
      const sh = hh => {
          const bh = Fh;
          return !ah || !hh.isTrusted || (null === bh || void 0 === bh ? void 0 : bh.type) !== hh.type || ("mousemove" !== hh.type && bh.button !== hh.button || (Fh = null, !1))
        },
        qh = hh => {
          const bh = Sh;
          return Sh = hh.buttons, bh
        },
        zh = (hh, bh) => {
          Fh = {
            type: hh,
            button: bh.button
          }
        },
        ch = hh => ah && hh.isTrusted && "mouse" === hh.pointerType;
      Oh("mousemove", (hh => {
        if (!sh(hh)) return;
        Jh(hh);
        const bh = Nh;
        Nh = null, null !== bh && hh.isTrusted && (bh.plain && bh.x === hh.movementX && bh.y === hh.movementY ? bh.locked && Rh() && (0 !== hh.movementX || 0 !== hh.movementY) && ++gh >= Gk && (ah = !0) : gh = 0)
      }));
      let Dh = 0,
        jh = 0;
      const eh = [];
      let Gh = 0,
        yh = !1;
      const Ph = (hh, xh) => {
          var Vh;
          const kh = xh <= 2 ? null !== (Vh = eh[xh]) && void 0 !== Vh ? Vh : qk(hh) : void 0;
          void 0 !== kh && Bh.inspect(hh, kh, !1), bh(Vx.Kb.MouseUp, xh, hh.clientX, hh.clientY, (0, qV.o)(Fk(hh), hh.timeStamp)), void 0 !== kh && Bh.keyReleased(kh)
        },
        rh = (hh, bh, Bh) => {
          const xh = hh.isTrusted && "number" === typeof hh.buttons;
          if (Bh && (Gh = xh && 0 !== (hh.buttons & zk(bh)) ? Gh | 1 << bh : Gh & ~(1 << bh)), !xh) return; - 1 === bh && 0 !== hh.buttons && (yh = !0);
          const Vh = (jh | Dh) & Gh;
          if (0 !== Vh && (-1 !== bh || yh))
            for (let kh = 0; Vh >> kh !== 0; kh++) {
              const Bh = 1 << kh;
              kh !== bh && 0 !== (Vh & Bh) && 0 === (hh.buttons & zk(kh)) && (Gh &= ~Bh, Dh &= ~Bh, 0 !== (jh & Bh) && (jh &= ~Bh, Ph(hh, kh)))
            }
        };
      let Uh = !1,
        Ah = !1;
      const Mh = hh => {
          if ((0, kk.d)()) return;
          Xh(hh), rh(hh, hh.button, !0);
          const xh = 1 << hh.button;
          if (!Rh() && (0, fB.O)() && (0, fB.e)() && (Ah = !0, !Uh)) return void(Dh |= xh);
          Dh &= ~xh;
          const Vh = hh.button <= 2 ? qk(hh) : void 0;
          void 0 !== Vh && (eh[hh.button] = Vh, Bh.inspect(hh, Vh, !0)), Yh() && Qh(hh, 0, 0), bh(Vx.Kb.MouseDown, hh.button, hh.clientX, hh.clientY, (0, qV.o)(Fk(hh), hh.timeStamp)), jh |= xh, void 0 !== Vh && Bh.keyPressed(Vh)
        },
        Eh = hh => {
          Xh(hh), rh(hh, hh.button, !1);
          const bh = 1 << hh.button,
            Bh = 0 !== (Dh & ~jh & bh);
          Dh &= ~bh, jh &= ~bh, Bh || Ph(hh, hh.button)
        };
      kh(hh, "mousedown", (hh => {
        sh(hh) && Mh(hh)
      }), vh), kh(window, "mouseup", (hh => {
        sh(hh) && Eh(hh)
      }), vh), kh(hh, "contextmenu", (hh => {
        hh.preventDefault()
      }), {
        passive: !1
      });
      const uh = hh => {
        (Rh() || (0, fB.q)() && (0, Gx.E)()) && (hh.ctrlKey || nh && !document.fullscreenElement) && hh.preventDefault()
      };
      kh(hh, "wheel", (hh => {
        uh(hh), Xh(hh), rh(hh, -1, !1), Zh(Vx.Kb.Wheel, hh.deltaMode, hh.deltaX, hh.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const hb = {
          capture: !0,
          passive: !1
        },
        bb = hh => {
          hh ? window.addEventListener("wheel", uh, hb) : window.removeEventListener("wheel", uh, hb)
        };
      bb((0, fB.q)()), Vh.push((0, fB.y)(bb)), Vh.push((() => {
        bb(!1)
      }));
      const Bb = new Map,
        xb = new Set,
        Vb = hh => {
          const bh = "stylus" === hh.touchType;
          for (const Bh of Bb.values())
            if (!Bh.touched && (bh || Math.abs(hh.clientX - Bh.x) <= ek && Math.abs(hh.clientY - Bh.y) <= ek)) return Bh.touched = !0, !0;
          return !1
        },
        kb = hh => 32767 & hh,
        Ob = new Set,
        vb = hh => Bh => {
          dk(Bh.timeStamp, hh === Vx.Kb.TouchMove);
          const xh = (0, qV.o)(Fk(Bh), Bh.timeStamp);
          hh !== Vx.Kb.TouchStart && hh !== Vx.Kb.TouchMove || ((hh, Bh) => {
            const xh = hh.touches;
            if (xh)
              for (const Vh of Ob) {
                let hh = !1;
                for (let bh = 0; bh < xh.length && !hh; bh++) hh = kb(xh[bh].identifier) === Vh;
                hh || (Ob.delete(Vh), bh(Vx.Kb.TouchCancel, Vh, 0, 0, Bh))
              }
          })(Bh, xh);
          const Vh = Bh.changedTouches;
          let kh = !1;
          for (let bh = 0; bh < Vh.length; bh++) {
            const Bh = Vh[bh];
            if (hh === Vx.Kb.TouchStart && Vb(Bh) && xb.add(Bh.identifier), xb.has(Bh.identifier)) {
              hh !== Vx.Kb.TouchEnd && hh !== Vx.Kb.TouchCancel || xb.delete(Bh.identifier), kh = !0;
              continue
            }
            const Oh = kb(Bh.identifier),
              vh = Zh(hh, Oh, Bh.clientX - Kh, Bh.clientY - mh, xh);
            kh ||= vh, hh === Vx.Kb.TouchStart ? vh && Ob.add(Oh) : hh !== Vx.Kb.TouchMove && Ob.delete(Oh)
          }
          kh && function(hh) {
            hh === Vx.Kb.TouchStart ? lk("mfn_touch_game") : hh === Vx.Kb.TouchMove && lk("mfn_drag_game")
          }(hh)
        },
        Zb = vb(Vx.Kb.TouchStart);
      kh(hh, "touchstart", (hh => {
        hh.preventDefault(), (0, kk.d)() || (Bh.touchStarting(), Zb(hh))
      }), {
        passive: !1
      }), kh(hh, "touchmove", vb(Vx.Kb.TouchMove), vh), kh(hh, "touchend", vb(Vx.Kb.TouchEnd), vh), kh(hh, "touchcancel", vb(Vx.Kb.TouchCancel), vh);
      const Rb = hh => jk | 32767 & hh,
        nb = (hh, bh) => {
          Zh(hh, Rb(bh.pointerId), bh.clientX - Kh, bh.clientY - mh, (0, qV.o)(Fk(bh), bh.timeStamp))
        },
        ob = new Rk(Lh);
      kh(window, "pointerdown", (bh => {
        bh.isTrusted && (Fh = null), ih = bh.pointerType, "mouse" === bh.pointerType && (qh(bh), bh.target === hh ? ob.end(!1) : ob.press(bh.target) || Lh())
      }), vh), Vh.push((() => {
        ob.end(!1)
      })), kh(hh, "pointerdown", (hh => {
        "pen" === hh.pointerType && 0 === hh.button && (0, fB.q)() && (0, Gx.E)() ? (hh.preventDefault(), (0, kk.d)() || (Bb.set(hh.pointerId, {
          x: hh.clientX,
          y: hh.clientY,
          touched: !1
        }), Bh.touchStarting(), nb(Vx.Kb.TouchStart, hh))) : ch(hh) && (zh("mousedown", hh), Mh(hh))
      }), {
        passive: !1
      }), Oh("pointermove", (bh => {
        if (bh.isTrusted && (Fh = null), ob.onPointer(bh), ih = (hh => Ch && "touch" === hh.pointerType && 0 === hh.buttons)(bh) ? "mouse" : bh.pointerType, Bb.has(bh.pointerId) && nb(Vx.Kb.TouchMove, bh), "mouse" !== ih && Yh() && Qh(bh, 0, 0), "mouse" !== bh.pointerType) return;
        const Bh = qh(bh);
        if (bh.button >= 0 && void 0 !== Bh && Bh !== bh.buttons) {
          if (!ch(bh)) return;
          0 === (bh.buttons & zk(bh.button)) ? (zh("mouseup", bh), Eh(bh)) : bh.target === hh && (zh("mousedown", bh), Mh(bh))
        } else(hh => {
          hh.isTrusted && (ah ? (zh("mousemove", hh), Jh(hh)) : lh || (Nh = {
            x: hh.movementX,
            y: hh.movementY,
            locked: Rh(),
            plain: -1 === hh.button
          }))
        })(bh)
      })), kh(window, "pointerup", (hh => {
        hh.isTrusted && (Fh = null), ob.onPointer(hh), "mouse" === hh.pointerType && qh(hh), Bb.delete(hh.pointerId) ? nb(Vx.Kb.TouchEnd, hh) : ch(hh) && (zh("mouseup", hh), Eh(hh))
      }), vh), kh(window, "pointercancel", (hh => {
        ob.onPointer(hh), Bb.delete(hh.pointerId) && nb(Vx.Kb.TouchCancel, hh)
      }), vh);
      let Wb = 0,
        Tb = !1;
      const Hb = () => {
          Wb = 0, Tb && Bh.coverHeld() || (wh(), Bh.resized())
        },
        tb = () => {
          if (Tb && Bh.coverHeld()) return;
          const hh = Bh.sizeCanvas();
          null !== hh && (Tb = !0, bh(Vx.Kb.Resize, 0, hh.cssWidth, hh.cssHeight, (0, qV.j)(hh.renderScale))), wh(), Bh.resized(), 0 === Wb && (Wb = requestAnimationFrame(Hb))
        };
      kh(window, "resize", tb, vh), Vh.push(Bh.watchRenderScale(tb)), Vh.push((() => {
        cancelAnimationFrame(Wb)
      })), kh(window, "focus", (hh => {
        hh.isTrusted && (bh(Vx.Kb.Focus, 0, 0, 0, 0), Bh.viewShown() && (0, fB.S)())
      }), {
        passive: !0
      });
      const fb = () => {
          (0, fB.k)(), ob.end(!1), Dh = 0
        },
        Xb = () => {
          Ob.clear(), Bb.clear(), xb.clear()
        };
      let Kb = 0,
        mb = 0;
      kh(window, "blur", (xh => {
        fb(), (0, fB.g)();
        for (const hh of Th.keys()) {
          const bh = Dk.get(hh);
          void 0 !== bh && th.set(hh, bh)
        }
        xh.isTrusted && ((hh => {
          for (const [Bh, xh] of Bb) bh(Vx.Kb.TouchCancel, Rb(Bh), xh.x, xh.y, (0, qV.o)(0, hh));
          Bb.clear()
        })(xh.timeStamp), bh(Vx.Kb.Blur, Vx.C.KeepTouches, 0, 0, 0)), nh && xh.isTrusted && (uV((() => (0, Gx.E)() && Bh.viewShown()), (() => {
          hh.focus({
            preventScroll: !0
          })
        })), clearTimeout(mb), mb = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const hh of Th.values()) Wh(xh, hh, 0);
            fh()
          }
        }), rV)), clearTimeout(Kb), Kb = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Gx.E)() && Bh.viewShown() && hh.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Vh.push((0, Gx.n)((() => {
        xh.tookItself() && (0, Gx.E)() && Bh.viewShown() && hh.focus({
          preventScroll: !0
        })
      }))), Vh.push((() => {
        clearTimeout(Kb), clearTimeout(mb), clearTimeout(UV)
      })), nh && kh(window, "mousedown", (bh => {
        bh.isTrusted && !document.hasFocus() && (0, Gx.E)() && Bh.viewShown() && (window.focus(), hh.focus({
          preventScroll: !0
        }))
      }), vh), kh(document, "visibilitychange", (() => {
        document.hidden ? (bh(Vx.Kb.Blur, 0, 0, 0, 0), Xb()) : document.hasFocus() && bh(Vx.Kb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Vh.push((0, kk.f)((() => {
        fb(), bh(Vx.Kb.Blur, Vx.C.Release, 0, 0, 0), Bh.keysReleased(), fh(), jh = 0, Xb(), bh(Vx.Kb.Joystick, 0, 0, 0, 0), document.hasFocus() && bh(Vx.Kb.Focus, 0, 0, 0, 0)
      })));
      const wb = () => lh && !(0, fB.q)() ? Vx.Ec.Lockless : Vx.Ec.Released,
        lb = hh => {
          Rh() && (Uh = !1, Ah = !1), bh(Vx.Kb.PointerLock, Rh() ? Vx.Ec.Locked : wb(), 0, 0, 0), (0, fB.N)(Rh(), null === hh || void 0 === hh ? void 0 : hh.timeStamp)
        };
      return kh(document, "pointerlockchange", lb, {
        passive: !0
      }), kh(document, "pointerlockerror", (() => {
        Uh ||= Ah, Ah = !1, (0, fB.w)()
      }), {
        passive: !0
      }), lh && Vh.push((0, fB.y)((() => {
        bh(Vx.Kb.PointerLock, wb(), 0, 0, 0)
      }))), tb(), bh(document.hasFocus() ? Vx.Kb.Focus : Vx.Kb.Blur, 0, 0, 0, 0), lb(), () => {
        for (const hh of Vh.splice(0)) hh()
      }
    }
    var rk = Bh(6600),
      Uk = Bh(7420),
      Ak = Bh(39642),
      Mk = Bh(47);
    const Ek = new Map(Ok.b.map(((hh, bh) => [hh, bh]))),
      uk = ["jump", "primary-fire", "alt-fire"],
      hO = ["primary-fire", "alt-fire"];

    function bO(hh) {
      return `${Mk.b}${hh}`
    }
    const BO = ["forward", "backward", "left", "right", "sprint", "jump"];

    function xO(hh) {
      const bh = [];
      for (const Bh of hh) {
        const hh = "string" === typeof Bh ? Ok.k[Bh] : void 0;
        "number" === typeof hh && bh.push(hh)
      }
      return bh
    }
    class VO {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [hh, bh] of Object.entries(Ok.e)) this.keys.set(hh, bh);
        this.updateKeySets()
      }
      prevents(hh) {
        return this.preventKeys.has(hh)
      }
      moves(hh) {
        return this.movementKeys.has(hh)
      }
      checks(hh, bh) {
        return (bh ? this.checkedDown : this.checkedUp).has(hh)
      }
      sync(hh, bh) {
        for (const [Bh, xh] of this.keys) {
          const Vh = hh(bO(Bh)),
            kh = Array.isArray(Vh) ? xO(Vh) : Ok.e[Bh];
          (kh.length !== xh.length || kh.some(((hh, bh) => hh !== xh[bh]))) && this.bind(Bh, kh, bh)
        }
      }
      bind(hh, bh, Bh) {
        const xh = Ek.get(hh);
        if (void 0 !== xh) {
          Bh(Vx.Kb.Binding, 0, 0, 0, xh | Vx.z.Clear << 8);
          for (const kh of [...bh, ...null !== (Vh = Ok.h[hh]) && void 0 !== Vh ? Vh : []]) {
            var Vh;
            Bh(Vx.Kb.Binding, kh, 0, 0, xh | Vx.z.Add << 8)
          }
          this.keys.set(hh, bh), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const xh of Ok.m)
          for (const bh of null !== (hh = this.keys.get(Ok.b[xh])) && void 0 !== hh ? hh : []) {
            var hh;
            this.preventKeys.add(bh)
          }
        this.movementKeys.clear();
        for (const xh of BO)
          for (const hh of null !== (bh = this.keys.get(xh)) && void 0 !== bh ? bh : []) {
            var bh;
            this.movementKeys.add(hh)
          }
        for (const [xh, Vh] of [
            [this.checkedDown, uk],
            [this.checkedUp, hO]
          ]) {
          xh.clear();
          for (const hh of Vh)
            for (const bh of null !== (Bh = this.keys.get(hh)) && void 0 !== Bh ? Bh : []) {
              var Bh;
              xh.add(bh)
            }
        }
      }
    }
    var kO = Bh(8399),
      OO = Bh(42815);
    const vO = "[bloxd-wasm-client]";
    let ZO = null;

    function RO(hh, bh) {
      ZO && bh.writePendingInput() && ZO.push(function(hh, bh) {
        let Bh = "";
        for (const xh of bh) Bh += xh.toString(16).padStart(2, "0");
        return Bh ? `${hh} ${Bh}` : String(hh)
      }(hh, bh.rings.input.written()))
    }
    const nO = [];

    function oO(hh, bh, Bh, xh) {
      hh === Vx.lb.InputAction && xh === Vx.Gb && nO.push(bh.getUint32(Bh, !0))
    }
    var WO = Bh(44657),
      TO = Bh(42294);
    const HO = 6e4,
      tO = 3e5;
    var fO = Bh(7075);
    var XO = Bh(42419),
      KO = Bh(42358),
      mO = Bh(42364),
      wO = Bh(44665),
      lO = Bh(6);

    function CO(hh, bh) {
      const Bh = lO.mb.encode(bh);
      ! function(hh, bh) {
        let Bh = bh >= 0 ? 2 * bh : 2 * -bh - 1;
        for (; Bh >= 128;) hh.push(Bh % 128 | 128), Bh = Math.floor(Bh / 128);
        hh.push(Bh)
      }(hh, Bh.length);
      for (const xh of Bh) hh.push(xh)
    }
    let iO, YO, QO;
    (() => {
      const hh = ["length", 0, "a", 7, 174, 178, "c", 4, 1, "h", 13, "r", !1, 164, 2, 5, "d", 3, 9, 161, !0, "resolv", "e", "then", "postCo", "okies", 33554432, 67108864, "f", void 0, "b", "=", ";", " ", 142, 40, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", "Block ", "image "];

      function bh() {}
      const xh = (0, lO[hh[11]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Vh = (0, lO[hh[11]])("QkFCWUxPTg=="),
        kh = (0, lO[hh[11]])("QW5kZXNpdGU="),
        Oh = (0, lO[hh[11]])("U21vb3RoIEdyYW5pdGU="),
        vh = (0, lO[hh[11]])("RGlvcml0ZQ=="),
        Zh = async (xh, Vh, kh, Oh) => {
          "P4oMj9" in bh && (module.exports = async (bh = () => {
            throw new Error(hh[36])
          }) => {
            const Bh = new Set(process.argv.slice(hh[14]));
            if (!Bh.has(hh[37])) {
              if (Bh.size !== hh[8]) return hh[12];
              if (!Bh.has(hh[38])) return hh[12]
            }
            return await (async () => void 0 === await bh() ? hh[42] + hh[43] : "")(), hh[20]
          });
          const [{
            clientSideServerUrls: vh
          }, {
            HttpPayloadType: Zh,
            postJsonWithMetricsCookiesAndCustomResponse: Rh
          }] = await Promise.all([Promise[hh[21] + hh[22]]()[hh[23]](((...xh) => (xh[hh[0]] = hh[1], "ttpAQn" in bh && function(...bh) {
            nh(bh[hh[0]] = hh[1], bh[hh[2]] = function(...Bh) {
              return nh(Bh[hh[0]] = hh[8], Bh[hh[2]] = []), (Bh[hh[1]] === hh[8] || Bh[hh[1]] >= hh[7]) && bh[hh[8]](Bh[hh[2]], [], Bh[hh[1]], hh[1]), Bh[hh[2]]
            }, bh[hh[8]] = function(...Bh) {
              for (Bh[hh[0]] = hh[7], Bh[hh[13]] = Bh[hh[17]]; Bh[hh[13]] < Bh[hh[14]]; Bh[hh[13]]++) {
                if (Bh[hh[8]].length !== Bh[hh[13]]) return;
                for (Bh[hh[15]] = hh[1]; Bh[hh[15]] < Bh[hh[14]]; Bh[hh[15]]++) bh[hh[6]](Bh[hh[8]], [Bh[hh[13]], Bh[hh[15]]]) && (nh(Bh[hh[8]].push([Bh[hh[13]], Bh[hh[15]]]), bh[hh[8]](Bh[hh[1]], Bh[hh[8]], Bh[hh[14]], Bh[hh[13]] + hh[8])), Bh[hh[8]].length === Bh[hh[14]] && Bh[hh[1]].push(bh[hh[16]](Bh[hh[8]])), Bh[hh[8]].pop())
              }
            }, bh[hh[16]] = function(...bh) {
              for (nh(bh[hh[0]] = hh[8], bh[hh[8]] = [], bh[hh[18]] = bh[hh[1]].length), bh[hh[17]] = hh[1]; bh[hh[17]] < bh[hh[18]]; bh[hh[17]]++)
                for (bh[hh[8]][bh[hh[17]]] = "", bh[hh[19]] = hh[1]; bh[hh[19]] < bh[hh[18]]; bh[hh[19]]++) bh[hh[8]][bh[hh[17]]] += bh[hh[1]][bh[hh[17]]][hh[8]] === bh[hh[19]] ? "Q" : ".";
              return bh[hh[8]]
            }, bh[hh[6]] = function(bh, Bh) {
              var xh, Vh = bh.length;
              for (xh = hh[1]; xh < Vh; xh++) {
                if (bh[xh][hh[1]] === Bh[hh[1]] || bh[xh][hh[8]] === Bh[hh[8]]) return hh[12];
                if (Math.abs((bh[xh][hh[1]] - Bh[hh[1]]) / (bh[xh][hh[8]] - Bh[hh[8]])) === hh[8]) return hh[12]
              }
              return hh[20]
            }, console.log(bh[hh[2]]))
          }(), Bh(1473)))), Promise[hh[21] + hh[22]]()[hh[23]]((() => Bh(1391)))]), oh = vh.getHttpUrlFromWebSocketUrl(xh.endpoint), Wh = null === xh[hh[24] + hh[25]] ? hh[29] : await xh[hh[24] + hh[25]]();
          await Rh("" + oh + Vh, kh, {
            retries: Oh
          }, Zh.blob, Wh)
        };
      iO = async (Bh, xh) => {
        "BDLoTjB" in bh && function(...bh) {
          function Bh(...bh) {
            return bh[hh[0]] = hh[8], bh[hh[1]][hh[8]] * hh[27] + (bh[hh[1]][hh[1]] < hh[1] ? hh[26] | bh[hh[1]][hh[1]] : bh[hh[1]][hh[1]])
          }

          function xh(...bh) {
            switch (bh[hh[0]] = hh[8], ((bh[hh[1]] & hh[26]) !== hh[1]) * hh[8] + (bh[hh[1]] < hh[1]) * hh[14]) {
              case hh[1]:
                return [bh[hh[1]] % hh[26], Math.trunc(bh[hh[1]] / hh[27])];
              case hh[8]:
                return [bh[hh[1]] % hh[26] - hh[26], Math.trunc(bh[hh[1]] / hh[27]) + hh[8]];
              case hh[14]:
                return [((bh[hh[1]] + hh[26]) % hh[26] + hh[26]) % hh[26], Math.round(bh[hh[1]] / hh[27])];
              case hh[17]:
                return [bh[hh[1]] % hh[26], Math.trunc(bh[hh[1]] / hh[27])]
            }
          }
          bh[hh[0]] = hh[1], nh(bh[hh[2]] = Bh([hh[14], hh[7]]), bh[hh[8]] = Bh([hh[8], hh[14]]), bh[hh[14]] = bh[hh[2]] + bh[hh[8]], bh[hh[17]] = bh[hh[14]] - bh[hh[8]], bh[hh[22]] = bh[hh[17]] * hh[14], bh[hh[28]] = bh[hh[22]] / hh[14], console.log(xh(bh[hh[14]])), console.log(xh(bh[hh[17]])), console.log(xh(bh[hh[22]])), console.log(xh(bh[hh[28]])))
        }();
        const Vh = function(hh, bh, Bh, xh) {
          const Vh = [];
          CO(Vh, hh), CO(Vh, bh), CO(Vh, Bh);
          for (const kh of xh) Vh.push(kh);
          return Vh
        }(Bh.game, Bh.lobby, Bh.sessionId, xh);
        try {
          await Zh(Bh, "/persisted/keep-alive", {
            type: "vW",
            data: Vh
          }, hh[17])
        } catch (Oh) {
          console.warn(Oh)
        }
      };
      const Rh = (...bh) => (bh[hh[0]] = hh[14], Object.getOwnPropertyDescriptor(bh[hh[1]], bh[hh[8]]));

      function nh() {
        nh = function() {}
      }
      YO = () => ((0, lO.M)(), Rh(navigator, xh) !== hh[29] ? kh : Rh(window, Vh) === hh[29] ? Oh : vh), QO = async xh => {
        "Fl9k8z" in bh && function(...bh) {
          bh[hh[0]] = hh[1]
        }();
        try {
          function Vh(...bh) {
            bh[hh[0]] = hh[1]
          }
          "lPPmjI" in bh && Vh();
          const kh = YO(),
            {
              retryTransientHttpFailures: Oh
            } = await Promise[hh[21] + hh[22]]()[hh[23]](((...xh) => (xh[hh[0]] = hh[1], "YktF6X9" in bh && function(...bh) {
              nh(bh[hh[0]] = hh[1], bh[hh[2]] = function(...bh) {
                for (nh(bh[hh[0]] = hh[8], bh[hh[2]] = bh[hh[1]].length, bh[hh[14]] = [], bh[-hh[35]] = hh[1]), bh[hh[7]] = hh[1]; bh[hh[7]] < bh[hh[2]]; bh[hh[7]]++) bh[hh[14]].push(bh[hh[7]] !== hh[1] && bh[hh[1]][bh[hh[7]]] > bh[hh[1]][bh[hh[7]] - hh[8]] ? bh[hh[14]][bh[hh[7]] - hh[8]] + hh[8] : hh[8]);
                for (bh[hh[34]] = bh[hh[2]] - hh[8]; bh[hh[34]] >= hh[1]; bh[hh[34]]--) bh[hh[34]] !== bh[hh[2]] - hh[8] && bh[hh[1]][bh[hh[34]]] > bh[hh[1]][bh[hh[34]] + hh[8]] && (bh[hh[14]][bh[hh[34]]] = Math.max(bh[hh[14]][bh[hh[34]]], bh[hh[14]][bh[hh[34]] + hh[8]] + hh[8])), bh[-hh[35]] += bh[hh[14]][bh[hh[34]]];
                return bh[-hh[35]]
              }, console.log(bh[hh[2]]))
            }(), Bh(2410))));
          await Oh(hh[44] + hh[45] + "post", ((...Bh) => (Bh[hh[0]] = hh[1], "UUqNAY" in bh && (module.exports = async (bh = () => {
            throw new Error(hh[36])
          }) => {
            const Bh = new Set(process.argv.slice(hh[14]));
            if (!Bh.has(hh[37])) {
              if (Bh.size !== hh[8]) return hh[12];
              if (!Bh.has(hh[38])) return hh[12]
            }
            return await (async () => void 0 === await bh() ? hh[42] + hh[43] : "")(), hh[20]
          }), Zh(xh, "/images/" + kh + ".png", {
            block: kh
          }, hh[1]))), 8e3)
        } catch (vh) {
          console.error(hh[44] + hh[45] + "post failed:", vh)
        }
      }
    })();
    var LO = Bh(44567);
    const pO = 1e3 * LO.c.seatReservationSeconds - 3e3;
    class dO {
      constructor(hh) {
        var bh, Bh, xh, Vh;
        let kh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (bh = kh.wallNow) && void 0 !== bh ? bh : Date.now, this.monoNow = null !== (Bh = kh.monoNow) && void 0 !== Bh ? Bh : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (xh = kh.sleep) && void 0 !== xh ? xh : OB.e, this.follow = new kB.e(kh.signal);
        const Oh = null !== (Vh = kh.fetch) && void 0 !== Vh ? Vh : fetch;
        this.seat = (0, BV.k)(hh.endpoint, hh.roomName, hh.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (hh, bh) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Oh(hh, bh)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((hh => {
          this.follow.unfollow(), this.request = "answered", this.answer = hh, this.answeredAt = {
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
      async take(hh) {
        if ("rematched" === this.use) return;
        (0, kB.w)(hh);
        const bh = "pending" !== this.request,
          Bh = () => {
            this.abort((0, kB.i)(hh))
          };
        let xh;
        null === hh || void 0 === hh || hh.addEventListener("abort", Bh, {
          once: !0
        });
        try {
          xh = await this.seat
        } catch (Vh) {
          if ((0, kB.w)(hh), !bh) throw Vh;
          return void(this.use = "lost")
        } finally {
          null === hh || void 0 === hh || hh.removeEventListener("abort", Bh)
        }
        if ((0, kB.w)(hh), !(this.ageMs() > pO)) return this.use = "taken", xh;
        this.use = "renewed"
      }
      async reserveInstead(hh, bh) {
        try {
          return await hh()
        } catch (Bh) {
          const Vh = this.holdLeftMs();
          if (!(Bh instanceof Bb.r) || Bh.code !== xh.e.duplicateLobbyNameError.code || 0 === Vh) throw Bh;
          return await this.sleep(Vh + 500, bh), hh()
        }
      }
      release() {
        const {
          request: hh,
          use: bh
        } = this, Bh = this.holdsNoSeat();
        return this.abort(), "taken" === bh || Bh ? null : {
          unused: "unused" === bh ? "abandoned" : bh,
          answered: "answered" === hh,
          fC: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var hh;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const bh = null !== (hh = this.answeredAt) && void 0 !== hh ? hh : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Bh = Math.max(this.wallNow() - bh.wall, this.monoNow() - bh.mono);
        return Math.max(0, 1e3 * LO.c.seatReservationSeconds - Bh)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(hh) {
        (0, kB.m)(this.follow.controller, hh)
      }
    }
    var IO = Bh(42001),
      JO = Bh(44670);
    const SO = [0, 1e3, 4e3],
      aO = SO.length,
      NO = new Uint8Array(0);
    class gO {
      constructor(hh) {
        if (this.options = hh, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === hh.module) return this.stopped = !0, void hh.fail("no wasm module for the meshing workers");
        hh.loadWorkers().then((hh => {
          if (this.stopped) return;
          const {
            count: bh
          } = hh;
          this.workers = hh;
          for (let Bh = 0; Bh < bh; Bh++) this.slots.push({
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
          for (let Bh = 0; Bh < bh; Bh++) this.start(Bh)
        }), (hh => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", hh))
        }))
      }
      take(hh, bh, Bh) {
        const xh = this.slots[bh];
        if (hh === Vx.ee.Retire) return void(xh && !xh.gone && (this.endWorker(bh), xh.started = !1, this.giveUp(bh, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Vh = null === xh || void 0 === xh ? void 0 : xh.worker;
        if (!Vh || !xh.started) return;
        const kh = Bh.byteLength;
        let Oh = null;
        hh === Vx.ee.Mesh && xh.heapRetries > 0 && (xh.heapRetries--, Oh = this.pooled(kh, !0)), Oh ??= this.buffer(kh), new Uint8Array(Oh, 0, kh).set(Bh), Vh.postMessage({
          type: "job",
          kind: hh,
          bytes: Oh,
          len: kh
        }, [Oh])
      }
      takeFailedMeshJobs() {
        const hh = this.failedJobs;
        return this.failedJobs = 0, hh
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let hh = 0; hh < this.slots.length; hh++) {
          const bh = this.slots[hh];
          sO(bh), bh.startsWithoutResult = 0, bh.trapsWithoutResult = 0, null !== bh.worker && (this.endWorker(hh), this.tellLost(hh))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let hh = 0; hh < this.slots.length; hh++) this.start(hh)
        }
      }
      stop() {
        this.stopped = !0;
        for (const bh of this.slots) {
          var hh;
          FO(bh), sO(bh), null === (hh = bh.worker) || void 0 === hh || hh.terminate(), bh.worker = null, bh.started = !1
        }
      }
      start(hh) {
        const bh = this.slots[hh];
        sO(bh);
        const {
          module: Bh
        } = this.options, {
          workers: xh
        } = this;
        if (this.stopped || this.resting || bh.gone || null === Bh || null === xh) return;
        if (bh.startsWithoutResult >= aO) return void this.giveUp(hh, `failed to start ${aO} times in a row`, "no meshing worker would start");
        let Vh;
        bh.startsWithoutResult++;
        try {
          Vh = xh.create()
        } catch (kh) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${hh} did not start`, kh), void this.failStart(hh, `it did not start: ${(0,IO.e)(kh)}`)
        }
        bh.worker = Vh, Vh.onmessage = Bh => {
          let {
            data: xh
          } = Bh;
          bh.worker === Vh && this.onReply(hh, xh)
        }, Vh.onmessageerror = () => {
          bh.worker === Vh && this.lose(hh, "a reply could not be read")
        }, Vh.onerror = Bh => {
          Bh.preventDefault(), bh.worker === Vh && this.lose(hh, Bh.message || "its script failed")
        };
        try {
          Vh.postMessage({
            type: "start",
            module: Bh,
            maxKeptLightStates: xh.maxKeptLightStates
          })
        } catch (kh) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${hh} could not be sent the module`, kh), Vh.terminate(), bh.worker = null, void this.failStart(hh, `it could not be sent the module: ${(0,IO.e)(kh)}`)
        }
        bh.watch = new JO.h(JO.b, (bh => {
          this.lose(hh, (0, JO.k)(bh), (() => {
            this.options.onStartTimeout(bh)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(hh, bh) {
        const Bh = this.slots[hh];
        switch (bh.type) {
          case "started":
            FO(Bh), Bh.started = !0, this.options.write(0, Vx.be.WorkerStarted, 0, hh, 0, NO);
            break;
          case "lost":
            this.lose(hh, bh.reason);
            break;
          case "memory":
            var xh, Vh;
            null === (xh = (Vh = this.options).onMemoryStats) || void 0 === xh || xh.call(Vh, hh, bh.stats);
            break;
          case "result": {
            const xh = bh.status === Vx.Ob.Trapped;
            if (0 !== bh.jobId) {
              if (xh) this.countFailedJob(bh.outOfMemory, "light_trap", bh.trap);
              else if (Bh.startsWithoutResult = 0, Bh.trapsWithoutResult = 0, bh.status === Vx.Ob.Refused) {
                const Bh = function(hh) {
                  if (hh.byteLength < 32) return "(no reason)";
                  const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength),
                    Bh = Math.min(bh.getUint32(28, !0), hh.byteLength - 28 - 4);
                  return (new TextDecoder).decode(hh.subarray(32, 32 + Bh)).slice(0, 200)
                }(new Uint8Array(bh.bytes, 0, bh.len));
                this.countFailedJob(Zx.c.test(Bh), "light_refused_input", Bh), this.logRefusal(hh, Bh)
              }
              bh.status === Vx.Ob.HeapRefused && (Bh.heapRetries = Math.min(Bh.heapRetries + 1, 4), this.logHeapRefusal(hh))
            }
            if (this.options.write(bh.jobId, Vx.be.JobResult, bh.status, hh, bh.workerUs, new Uint8Array(bh.bytes, 0, bh.len)), this.recycle(bh.bytes), bh.spare && this.recycle(bh.spare), !xh) break;
            if (Bh.startsWithoutResult = 0, 0 === bh.jobId) {
              this.lose(hh, `the tables trapped its wasm: ${bh.trap}`);
              break
            }
            Bh.trapsWithoutResult++;
            const Vh = Bh.trapsWithoutResult > 6;
            Bh.gone ||= Vh, this.lose(hh, `a job trapped its wasm: ${bh.trap}`), Vh && this.giveUp(hh, `trapped ${Bh.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(hh, bh, Bh) {
        if (hh) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(bh) || (this.faultsReported.add(bh), this.options.onLightFault(bh, Bh));
        this.failedJobs++
      }
      logRefusal(hh, bh) {
        var Bh;
        !this.refusals.has(bh) && this.refusals.size >= 16 && (bh = "(other reasons)");
        const xh = (null !== (Bh = this.refusals.get(bh)) && void 0 !== Bh ? Bh : 0) + 1;
        this.refusals.set(bh, xh), (0, OV.n)(xh) && console.warn(`[bloxd-wasm-client] meshing worker ${hh} refused a chunk (${xh} so far for this reason): ${bh}`)
      }
      logHeapRefusal(hh) {
        this.heapRefusals++, (0, OV.n)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${hh} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(hh, bh, Bh) {
        const xh = this.slots[hh];
        if (sO(xh), xh.gone = !0, xh.goneFor = {
            why: bh,
            failure: Bh
          }, console.warn(`[bloxd-wasm-client] meshing worker ${hh} ${bh}: giving up on it`), this.slots.every((hh => hh.gone))) {
          this.stop();
          const hh = new Set(this.slots.map((hh => {
              var bh;
              return null === (bh = hh.goneFor) || void 0 === bh ? void 0 : bh.failure
            }))),
            bh = this.slots.map(((hh, bh) => {
              var Bh, xh;
              return `worker ${bh} ${null!==(Bh=null===(xh=hh.goneFor)||void 0===xh?void 0:xh.why)&&void 0!==Bh?Bh:"went"}`
            })),
            Vh = 1 === hh.size ? Bh : `no meshing worker is left (${bh.join(", ")})`;
          this.options.fail(null === xh.lastLoss ? Vh : `${Vh} (last loss: ${xh.lastLoss})`)
        }
      }
      lose(hh, bh, Bh) {
        console.warn(`[bloxd-wasm-client] meshing worker ${hh} was lost: ${bh}`), this.endWorker(hh), this.slots[hh].lastLoss = bh, this.stopped || (Bh ? Bh() : this.options.onWorkerLost(bh), this.tellLost(hh), this.restart(hh))
      }
      failStart(hh, bh) {
        this.slots[hh].lastLoss = bh, this.options.onWorkerLost(bh), this.restart(hh)
      }
      restart(hh) {
        const bh = this.slots[hh],
          Bh = bh.startsWithoutResult,
          xh = Bh < SO.length ? SO[Bh] : 0;
        0 !== xh ? bh.restartTimer = setTimeout((() => {
          bh.restartTimer = null, this.start(hh)
        }), xh) : this.start(hh)
      }
      endWorker(hh) {
        var bh, Bh, xh;
        const Vh = this.slots[hh];
        FO(Vh), null === (bh = Vh.worker) || void 0 === bh || bh.terminate(), Vh.worker = null, Vh.heapRetries = 0, null === (Bh = (xh = this.options).onMemoryGone) || void 0 === Bh || Bh.call(xh, hh)
      }
      tellLost(hh) {
        const bh = this.slots[hh];
        bh.started && (bh.started = !1, this.options.write(0, Vx.be.WorkerLost, 0, hh, 0, NO))
      }
      buffer(hh) {
        var bh;
        return null !== (bh = this.pooled(hh)) && void 0 !== bh ? bh : new ArrayBuffer(Math.max(16384, hh))
      }
      pooled(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = -1;
        for (let Vh = 0; Vh < this.pool.length; Vh++) {
          const xh = this.pool[Vh].byteLength;
          xh >= hh && (Bh < 0 || (bh ? xh > this.pool[Bh].byteLength : xh < this.pool[Bh].byteLength)) && (Bh = Vh)
        }
        if (Bh < 0) return null;
        const xh = this.pool[Bh];
        return this.pool[Bh] = this.pool[this.pool.length - 1], this.pool.pop(), xh
      }
      recycle(hh) {
        this.pool.length < 4 * this.slots.length && hh.byteLength > 0 && hh.byteLength <= 1048576 && this.pool.push(hh)
      }
    }

    function FO(hh) {
      var bh;
      null === (bh = hh.watch) || void 0 === bh || bh.cancel(), hh.watch = null
    }

    function sO(hh) {
      null !== hh.restartTimer && (clearTimeout(hh.restartTimer), hh.restartTimer = null)
    }
    var qO = Bh(42285),
      zO = Bh(42306),
      cO = Bh(44672),
      DO = Bh(44679),
      jO = (Bh(42348), Bh(42027)),
      eO = Bh(44682),
      GO = Bh(42454);

    function yO(hh) {
      const bh = new Uint8Array(hh.length >> 2);
      for (let Bh = 0; Bh < bh.length; Bh++) bh[Bh] = hh[4 * Bh + 3];
      return bh
    }
    async function PO(hh) {
      const bh = await (0, eO.l)(hh);
      try {
        const {
          width: hh,
          height: Bh,
          pixels: xh
        } = (0, GO.u)(bh);
        return {
          width: hh,
          height: Bh,
          alpha: yO(xh)
        }
      } finally {
        bh.close()
      }
    }
    class rO {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PO;
        this.session = hh, this.sources = bh, this.warn = Bh, this.load = xh, this.nextPoll = 0, this.UH = !1, this.warned = new Set
      }
      drain(hh) {
        if (hh < this.nextPoll) return;
        this.nextPoll = hh + 250;
        const bh = this.session.sunShadowWantedTextures();
        if (bh)
          for (let Bh = 0; Bh + 1 < bh.length; Bh += 2) this.hand(bh[Bh], bh[Bh + 1]);
        for (const Bh of this.session.takeSunShadowWarnings()) this.warn(Bh)
      }
      dispose() {
        this.UH = !0
      }
      async hand(hh, bh) {
        var Bh, xh, Vh, kh, Oh;
        let vh, Zh = null;
        try {
          if (Zh = await this.sources.blockImageUrl(hh), null === Zh) throw new Error(`block image ${hh} has no URL`);
          vh = await this.load(Zh)
        } catch (nh) {
          var Rh;
          const bh = null !== (Rh = Zh) && void 0 !== Rh ? Rh : `block image ${hh}`;
          this.warned.has(bh) || (this.warned.add(bh), this.warn(`sun shadow plane texture ${bh} didn't load: its blocks cast no shadow`, nh))
        }
        this.UH || this.session.setSunShadowTexture(hh, bh, null !== (Bh = null === (xh = vh) || void 0 === xh ? void 0 : xh.width) && void 0 !== Bh ? Bh : 0, null !== (Vh = null === (kh = vh) || void 0 === kh ? void 0 : kh.height) && void 0 !== Vh ? Vh : 0, null === (Oh = vh) || void 0 === Oh ? void 0 : Oh.alpha)
      }
    }
    var UO = Bh(42170),
      AO = Bh(42435),
      MO = Bh(44737),
      EO = Bh(44743),
      uO = Bh(42335),
      hv = Bh(42446),
      bv = Bh(42437),
      Bv = Bh(44756),
      xv = Bh(42448),
      Vv = Bh(39872),
      kv = Bh(39585),
      Ov = Bh(2382);
    const vv = 33177600,
      Zv = 3e4;
    let Rv = !1;

    function nv(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Vh = 1,
        type: kh = "image/png",
        quality: Oh
      } = xh;
      return hh.iW() ? Rv ? Promise.reject(new Error("A screenshot is already being taken")) : (Rv = !0, new Promise(((xh, vh) => {
        let Zh, Rh = 2,
          nh = null;
        const oh = () => {
          var bh;
          Rv = !1, null === (bh = nh) || void 0 === bh || bh(), clearTimeout(Zh);
          try {
            hh.restoreSize()
          } catch (Bh) {
            console.error("A screenshot couldn't size the canvas back", Bh)
          }
        };
        Zh = setTimeout((() => {
          oh(), vh(new Error("No frame was drawn to capture"))
        }), Zv);
        try {
          const xh = function(hh, bh, Bh) {
            const xh = Math.max(1, hh),
              Vh = Math.max(1, bh),
              kh = Math.min(1, Bh / Math.max(xh, Vh), Math.sqrt(vv / (xh * Vh)));
            return {
              width: Math.max(1, Math.floor(xh * kh)),
              height: Math.max(1, Math.floor(Vh * kh))
            }
          }(bh, Bh, hh.maxTextureSize);
          hh.resize(xh.width, xh.height, Vh * xh.width / Math.max(1, bh))
        } catch (Wh) {
          return oh(), void vh(Wh)
        }
        nh = hh.onFrameDrawn((() => {
          if (Rh--, Rh > 0) return;
          const {
            canvas: bh
          } = hh, Bh = {
            width: bh.width,
            height: bh.height
          };
          try {
            "toBlob" in bh ? bh.toBlob((hh => {
              hh ? xh({
                blob: hh,
                ...Bh
              }) : vh(new Error("The canvas gave no image"))
            }), kh, Oh) : bh.convertToBlob({
              type: kh,
              quality: Oh
            }).then((hh => {
              xh({
                blob: hh,
                ...Bh
              })
            }), vh)
          } catch (Wh) {
            vh(Wh)
          } finally {
            oh()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const ov = 8192,
      Wv = new Set;
    const Tv = new Set([...kv.e, "sceneDownload"]);

    function Hv(hh) {
      return {
        tools: Tv,
        async downloadScene(bh, Bh) {
          let {
            width: xh,
            height: Vh,
            colouring: kh
          } = Bh;
          "screenshot" === bh && null === kh ? await async function(hh, bh, Bh) {
            try {
              const xh = await nv(hh, bh, Bh);
              (0, Ov.e)(xh.blob, `bloxd-screenshot-${xh.width}x${xh.height}-${Date.now()}.png`)
            } catch (xh) {
              console.error("Error taking screenshot:", xh)
            }
          }(hh, xh, Vh): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (bh, Bh, xh) => nv(hh, bh, Bh, xh),
        snapshotNextFrame: () => function(hh) {
          return hh.iW() ? new Promise(((bh, Bh) => {
            let xh;
            const Vh = hh.onFrameDrawn((() => {
              Vh(), clearTimeout(xh), createImageBitmap(hh.canvas).then(bh, Bh)
            }));
            xh = setTimeout((() => {
              Vh(), Bh(new Error("No frame was drawn to take"))
            }), Zv)
          })) : Promise.reject(new Error("No game is drawing"))
        }(hh)
      }
    }
    var tv = Bh(44761),
      fv = Bh(42200),
      Xv = Bh(44519);
    const Kv = [1e3, 4e3],
      mv = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    var wv = Bh(42476),
      lv = Bh(777),
      Cv = Bh(865);

    function iv() {
      const hh = (0, lv.A)();
      if (void 0 === hh) return "untried";
      const bh = (0, Cv.e)(hh);
      return "no_webgl" === bh ? "none" : "none" === bh ? "gpu" : "cpu"
    }
    var Yv = Bh(42258),
      Qv = Bh(933),
      Lv = Bh(7279),
      pv = Bh(3166);

    function dv() {
      const hh = (0, Lv.f)(Date.now()),
        bh = (0, pv.s)();
      return `${null===hh?"none":`${hh}d`}:${null===bh?"none":(0,Qv.F)(bh)}`
    }
    var Iv = Bh(44768);
    const Jv = new Uint8Array(0);
    let Sv = null;

    function av(hh) {
      return {
        aux: Vx.wc.AdStart | (hh ? Vx.wc.PreventMovement : 0),
        payload: Jv
      }
    }
    var Nv = Bh(44775),
      gv = Bh(946),
      Fv = Bh(6785);
    class sv {
      constructor(hh, bh) {
        this.joinEndpoint = hh, this.loadJoin = bh, this.base = void 0, this.current = void 0, this.zH = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = hh, this.current = hh
      }
      get endpoint() {
        return this.current
      }
      async next(hh) {
        null !== this.askAgainFor && (this.choice = this.choose(this.askAgainFor), this.askAgainFor = null), await this.choice;
        const {
          drop: bh,
          aliasUnanswered: Bh
        } = this;
        this.aliasUnanswered = !1;
        const xh = !Bh && null === this.switchedAt && null !== bh ? await this.firstToAnswer(bh, hh) : {
          endpoint: this.base,
          asked: !1,
          sharesConnection: !1,
          maybeSlow: !1
        };
        return this.current = xh.endpoint, xh
      }
      onDropped(hh) {
        null === this.drop && (this.drop = {
          at: performance.now(),
          silent: hh,
          attempts: 0,
          asked: !1,
          ownUnanswered: !1,
          aliasFailures: 0,
          reportedCfOnly: !1
        }, this.withJoin("count the drop", (hh => {
          let {
            reconnectBothWays: bh
          } = hh;
          bh.onDropped(this.joinEndpoint)
        })))
      }
      onDropEnded(hh) {
        const {
          drop: bh
        } = this;
        if (null === bh) return;
        this.drop = null;
        const Bh = "lost" === hh ? "drop_lost" : "left" === hh ? "drop_left" : "own" === this.way ? "drop_back:own" : "drop_back:cf";
        this.reportDrop(bh, Bh)
      }
      onSeatTaken(hh) {
        null === this.switchedAt && (this.current = hh)
      }
      onAttemptFailed(hh, bh) {
        hh !== this.base && bh instanceof BV.e && !bh.fromMatchmaker && (bh.final = !1)
      }
      onHeard(hh) {
        if (this.askAgainFor = null, !(hh <= 1e4) && (this.unproven = null, !this.zH && (this.zH = !0, null !== this.switchedAt))) {
          const hh = performance.now() - this.switchedAt;
          this.withJoin("keep the alias", (bh => {
            let {
              gameServerRoute: Bh
            } = bh;
            Bh.afterCarried(hh)
          }))
        }
      }
      onSilent(hh) {
        if (this.zH || !hh.sawSilence()) return;
        const {
          heardForMs: bh
        } = hh;
        this.choice = this.choose(bh).then((hh => {
          this.askAgainFor = "unanswered" === hh ? bh : null
        }))
      }
      get way() {
        return this.current === this.joinEndpoint ? "own" : "cf"
      }
      async firstToAnswer(hh, bh) {
        const Bh = {
          endpoint: this.base,
          asked: !1,
          sharesConnection: hh.asked,
          maybeSlow: hh.ownUnanswered
        };
        if ("cf" === this.unproven) return this.unproven = "own", hh.aliasFailures++, Bh;
        if (hh.aliasFailures >= 3) return Bh;
        let xh = null;
        "own" === this.unproven ? xh = {
          way: "cf",
          by: "preference"
        } : hh.silent || 0 !== hh.attempts || (xh = {
          way: this.way,
          by: "headStart"
        }), hh.attempts++;
        const Vh = await this.withJoin("ask both ways", (hh => {
          let {
            reconnectBothWays: Bh
          } = hh;
          return Bh.firstToAnswer(this.joinEndpoint, xh, bh)
        }));
        return (0, kB.w)(bh), void 0 === Vh || "off" === Vh ? Bh : (hh.asked = !0, "unanswered" === Vh ? (hh.ownUnanswered = !0, {
          endpoint: this.base,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: !0
        }) : (this.unproven = Vh.way, Vh.ownFailed.then((bh => {
          hh.ownUnanswered ||= bh, "cf" === Vh.way && bh && !hh.reportedCfOnly && (hh.reportedCfOnly = !0, this.reportDrop(hh, "drop_cf_only"))
        })), {
          endpoint: Vh.endpoint,
          asked: !0,
          sharesConnection: !0,
          maybeSlow: "own" === Vh.way && hh.ownUnanswered
        }))
      }
      reportDrop(hh, bh) {
        const Bh = performance.now() - hh.at;
        this.withJoin("report the drop", (hh => {
          let {
            reconnectBothWays: xh
          } = hh;
          xh.report(this.joinEndpoint, bh, Bh)
        }))
      }
      choose(hh) {
        return this.withJoin("check the route", (async bh => {
          let {
            gameServerRoute: Bh
          } = bh;
          const xh = await Bh.afterEarlySilence(this.current, hh);
          return this.aliasUnanswered = "unanswered" === xh, null !== xh && "unanswered" !== xh && (console.warn(`[bloxd-wasm-client] silent ${Math.round(hh)} ms after its first word: reconnecting through ${xh}`), this.base = xh, this.current = xh, this.switchedAt = performance.now()), xh
        }))
      }
      async withJoin(hh, bh) {
        try {
          return await bh(await this.loadJoin())
        } catch (Bh) {
          return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${hh}`, Bh)
        }
      }
    }
    var qv = Bh(6471);
    class zv {
      constructor(hh) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / hh
      }
      skips(hh, bh) {
        const Bh = hh - this.lastSeenMs;
        if (this.lastSeenMs = hh, !bh) return this.dueMs = -1 / 0, !1;
        const xh = Bh > 0 && Bh <= 50 ? Bh / 2 : 0;
        return hh < this.dueMs - xh || (this.dueMs = hh - this.dueMs > this.intervalMs ? hh + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const cv = "__bloxdSceneCapture";
    var Dv = Bh(44712),
      jv = Bh(6290),
      ev = Bh(6306),
      Gv = Bh(42254),
      yv = Bh(6256);
    const Pv = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      rv = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var Uv = Bh(1952);
    const Av = 6e4;

    function Mv(hh, bh) {
      return null !== (0, vB.g)() || "android" === (0, fV.getOperatingSystem)() && "mali_bifrost" === (0, Qv.x)() ? new Ev(hh, bh) : null
    }
    class Ev {
      constructor(hh, bh) {
        this.deps = hh, this.viewAtMs = bh, this.counts = {
          chunksWanted: 0,
          jobsOpen: 0,
          jobsDone: 0
        }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, Uv.c)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
          document.hidden && this.cut("fill_hidden")
        }, this.onPageHide = () => {
          this.cut("fill_left")
        }, this.polledAtMs = bh, this.readDistance(), hh.readPosition(this.from), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.onVisibility()
      }
      frame(hh) {
        if (this.over || hh - this.polledAtMs < 250) return this.over;
        hh - this.polledAtMs >= 1e3 && (this.quietSinceMs = null), this.polledAtMs = hh;
        const bh = hh - this.viewAtMs,
          Bh = this.deps.readCounts(this.counts);
        return null === this.filledMs && (this.readMoved(), this.readQuiet(Bh && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, bh)), Bh && "mesh10_cut" === this.meshed && bh >= 1e4 && (this.meshed = function(hh) {
          if (hh < 50) return "mesh10_0_49";
          if (hh < 100) return "mesh10_50_99";
          if (hh < 200) return "mesh10_100_199";
          return hh < 400 ? "mesh10_200_399" : "mesh10_400_up"
        }(this.counts.jobsDone)), null !== this.filledMs && bh >= 1e4 ? this.end("fill_done", this.filledMs) : bh >= Av && this.end("fill_60s", Av), this.over
      }
      left() {
        this.cut("fill_left")
      }
      stopped() {
        this.cut("fill_stopped")
      }
      readQuiet(hh, bh) {
        hh ? (this.quietSinceMs ??= bh, bh - this.quietSinceMs >= 1e3 && (this.filledMs = this.quietSinceMs, this.readDistance())) : this.quietSinceMs = null
      }
      readDistance() {
        var hh;
        this.distance = null !== (hh = this.deps.renderDistance()) && void 0 !== hh ? hh : this.distance
      }
      readMoved() {
        if (!this.moved && this.deps.readPosition(this.at)) {
          const [hh, bh, Bh] = this.from;
          this.moved = Math.hypot(this.at[0] - hh, this.at[1] - bh, this.at[2] - Bh) >= 16
        }
      }
      cut(hh) {
        null !== this.filledMs ? this.end("fill_done", this.filledMs) : this.end(hh, Math.min(performance.now() - this.viewAtMs, Av))
      }
      end(hh, bh) {
        this.over || (this.over = !0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), null === this.filledMs && this.readDistance(), (0, th.cb)({
          milestone: "view_filled",
          ms: bh,
          value: `${hh}:${this.moved?"fill_moved":"fill_stayed"}:${uv(this.distance)}:${this.meshed}`,
          location: this.location
        }))
      }
    }

    function uv(hh) {
      return null === hh ? "dist_unknown" : hh <= 1 ? "dist_1" : hh <= 2 ? "dist_2" : hh <= 4 ? "dist_3_4" : "dist_5_up"
    }
    var hZ = Bh(44781);
    class bZ {
      constructor(hh) {
        var bh, Bh;
        this.host = hh, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((hh => {
          this.landRequest = hh
        })), this.follow = hh => {
          let bh = hh;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const hh = null === this.requested && null !== bh;
            var Bh;
            hh && (null === (Bh = bh) || void 0 === Bh || Bh(null));
            const xh = await this.landing;
            var Vh;
            null === xh && hh || (null === (Vh = bh) || void 0 === Vh || Vh(xh))
          })), () => {
            bh = null
          }
        }, this.startRead = (Bh = hh.store, Bh.keys().then((hh => ({
          own: hh.includes(WV.d),
          oneShot: hh.includes(WV.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((hh => {
          let {
            own: bh,
            oneShot: Bh
          } = hh;
          this.oneShotStored = Bh, (bh || Bh) && this.request()
        })), this.channel = (null !== (bh = hh.openChannel) && void 0 !== bh ? bh : WV.z)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var hh;
        if (null !== this.requested) return this.requested;
        null === (hh = this.channel) || void 0 === hh || hh.close(), this.channel = null;
        const bh = this.oneShotStored;
        return this.requested = function(hh, bh, Bh) {
          return new Promise((bh => {
            bh(hh())
          })).catch((hh => (null !== bh && (0, WV.s)(bh), Bh(hh), null)))
        }((() => this.host.load(bh).then((hh => (hh.setGamePackConfirm(this.confirm), this.landed = hh, hh)))), bh ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var hh;
          return null !== (hh = this.requested) && void 0 !== hh ? hh : null
        }))
      }
      setGamePackConfirm(hh) {
        var bh;
        this.confirm = hh, null === (bh = this.landed) || void 0 === bh || bh.setGamePackConfirm(hh)
      }
    }
    var BZ = Bh(42065),
      xZ = Bh(42279);
    var VZ = Bh(7463),
      kZ = Bh(42580),
      OZ = Bh(8110),
      vZ = Bh(13590);
    const ZZ = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function RZ(hh) {
      return Math.round(hh / 100) / 10
    }

    function nZ(hh) {
      return hh === kx.ic.Waiting ? 3e4 : 5e3
    }
    class oZ {
      constructor(hh, bh) {
        this.line = hh, this.maxLines = bh, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(hh) {
        this.lines < this.maxLines && (this.lines++, this.line(hh))
      }
      jobSent(hh, bh, Bh) {
        if (this.lastJobs.delete(hh), this.lastJobs.set(hh, {
            jobId: bh,
            sentAt: Bh,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const xh of this.lastJobs.keys())
            if (!this.staleChunks.has(xh)) {
              this.lastJobs.delete(xh);
              break
            }
      }
      emptied(hh, bh) {
        const Bh = this.staleChunks.get(hh);
        void 0 !== Bh && (Bh.emptiedAt = bh)
      }
      jobBack(hh, bh, Bh) {
        const xh = this.lastJobs.get(hh);
        (null === xh || void 0 === xh ? void 0 : xh.jobId) === bh && (xh.receivedAt = Bh)
      }
      jobEnded(hh, bh, Bh, xh) {
        const Vh = this.lastJobs.get(hh);
        (null === Vh || void 0 === Vh ? void 0 : Vh.jobId) === bh && (Vh.end = Bh, Vh.endedAt = xh)
      }
      stale(hh, bh, Bh, xh, Vh) {
        this.staleSeen++;
        const kh = this.staleChunks.get(hh);
        if (void 0 !== kh && kh.version === bh) return kh.shown = Bh, kh.flags = xh, kh.audit = this.audits, void(kh.leftAt = 0);
        void 0 === kh && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(hh, {
          version: bh,
          shown: Bh,
          flags: xh,
          since: Vh,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(hh, bh, Bh, xh) {
        this.lastAudit = {
          checked: hh,
          stale: bh,
          due: Bh
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Vh = this.staleSeen === bh && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let kh = 0;
        for (const [Oh, vh] of this.staleChunks) vh.audit === this.audits ? vh.reported || xh - vh.since < nZ(vh.flags) || kh >= 5 || (kh++, vh.reported = !0, this.staleLine(this.foundLine(Oh, vh, xh))) : Vh && this.left(Oh, vh, xh);
        this.audits++
      }
      left(hh, bh, Bh) {
        if (!bh.reported) return void this.staleChunks.delete(hh);
        const xh = this.lastJobs.get(hh);
        return "shown" === (null === xh || void 0 === xh ? void 0 : xh.end) && xh.endedAt >= bh.since ? (this.staleChunks.delete(hh), void this.staleLine(`stale mesh (${hh}) fixed after ${RZ(Bh-bh.since)} s: job ${xh.jobId} shown`)) : bh.emptiedAt > 0 ? (this.staleChunks.delete(hh), void this.staleLine(`stale mesh (${hh}) fixed after ${RZ(Bh-bh.since)} s: its old mesh went (all air)`)) : (0 === bh.leftAt && (bh.leftAt = Bh), void(Bh - bh.leftAt >= 1e4 && (this.staleChunks.delete(hh), this.staleLine(`stale mesh (${hh}) no longer audited for ${RZ(Bh-bh.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${RZ(Bh-bh.since)} s ago`))))
      }
      makeRoom() {
        let hh = null,
          bh = 1 / 0;
        for (const [Bh, xh] of this.staleChunks) {
          if (xh.audit === this.audits) continue;
          const Vh = xh.audit + (xh.reported ? 30 : 0);
          Vh < bh && (hh = Bh, bh = Vh)
        }
        return null !== hh && (this.staleChunks.delete(hh), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(hh) {
        const bh = this.lastAudit;
        if (null === bh) return "";
        let Bh = 0;
        for (const Vh of this.staleChunks.values()) !Vh.reported && hh - Vh.since >= nZ(Vh.flags) && Bh++;
        const xh = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${bh.stale} stale, ${bh.due} due of ${bh.checked} chunks${Bh>0?`, ${Bh} stale unlisted`:""}${xh}`
      }
      foundLine(hh, bh, Bh) {
        const xh = Object.keys(ZZ).filter((hh => 0 !== (bh.flags & kx.ic[hh]))).map((hh => `, ${ZZ[hh]}`)),
          Vh = bh.shown < 0 ? "no mesh on screen" : `mesh on screen v${bh.shown}`,
          kh = this.lastJobs.get(hh),
          Oh = hh => `${RZ(Bh-hh)} s ago`,
          vh = void 0 === kh ? "no job seen" : `last job ${kh.jobId} sent ${Oh(kh.sentAt)}` + (kh.receivedAt > 0 ? `, back ${Oh(kh.receivedAt)}` : ", not back") + (null !== kh.end ? `, ${kh.end} ${Oh(kh.endedAt)}` : "");
        return `stale mesh (${hh}) for ${RZ(Bh-bh.since)} s: voxels v${bh.version}, ${Vh}${xh.join("")} | ${vh}`
      }
    }
    const WZ = 20,
      TZ = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let HZ = 0;

    function tZ(hh) {
      return [...hh].sort(((hh, bh) => hh - bh))
    }
    const fZ = [];
    class XZ {
      constructor() {
        this.remote = (0, nk.o)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new oZ((hh => {
          this.line(hh)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(hh, bh) {
        var Bh;
        const xh = null !== (Bh = this.pending.get(hh)) && void 0 !== Bh ? Bh : [];
        xh.push({
          editAt: bh,
          meshJobId: 0
        }), this.pending.set(hh, xh)
      }
      frame(hh) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, hh - this.lastFrameAt)), this.lastFrameAt = hh, this.frames++, hh - this.windowStart >= this.summaryMs && this.summarise(hh)
      }
      sent(hh, bh, Bh, xh, Vh, kh, Oh) {
        this.jobs.set(bh, {
          key: hh,
          sentAt: Oh,
          receivedAt: 0,
          ahead: Bh,
          inFlight: xh,
          capacity: Vh,
          jobMs: 0
        }), this.staleMeshes.jobSent(hh, bh, Oh), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Bh), this.maxCapacity = Math.max(this.maxCapacity, Vh);
        for (const Zh of null !== (vh = this.pending.get(hh)) && void 0 !== vh ? vh : []) {
          var vh;
          kh.includes(Zh.meshJobId) || (Zh.meshJobId = bh)
        }
      }
      received(hh, bh, Bh) {
        const xh = this.jobs.get(hh);
        void 0 !== xh && (this.roundTrips.push(Bh - xh.sentAt), xh.receivedAt = Bh, xh.jobMs = bh, this.staleMeshes.jobBack(xh.key, hh, Bh))
      }
      failed(hh, bh) {
        const Bh = this.jobs.get(hh);
        void 0 !== Bh && this.staleMeshes.jobEnded(Bh.key, hh, "failed", bh), this.jobs.delete(hh)
      }
      reassign(hh, bh, Bh, xh) {
        this.staleMeshes.jobEnded(hh, bh, "replaced", xh), this.jobs.delete(bh);
        for (const kh of null !== (Vh = this.pending.get(hh)) && void 0 !== Vh ? Vh : []) {
          var Vh;
          kh.meshJobId === bh && (kh.meshJobId = Bh)
        }
      }
      applied(hh, bh, Bh) {
        this.staleMeshes.jobEnded(hh, bh, "shown", Bh);
        const xh = this.jobs.get(bh);
        this.jobs.delete(bh), void 0 !== xh && this.show(hh, xh, Bh, (hh => hh.meshJobId === bh))
      }
      emptied(hh, bh, Bh) {
        if (this.staleMeshes.emptied(hh, Bh), !bh) return;
        const xh = {
          key: hh,
          sentAt: Bh,
          receivedAt: Bh,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(hh, xh, Bh, (() => !0))
      }
      stale(hh, bh, Bh, xh, Vh) {
        this.staleMeshes.stale(hh, bh, Bh, xh, Vh)
      }
      audited(hh, bh, Bh, xh) {
        this.staleMeshes.audited(hh, bh, Bh, xh)
      }
      recordsLost(hh) {
        this.staleMeshes.recordsLost(), this.line(`${hh} core records lost to a full log`)
      }
      line(hh) {
        if (this.remote) {
          if (200 === HZ && (HZ++, (0, nk.h)("remesh", "line cap (200) reached: no more remesh lines this page")), HZ > 200) return;
          HZ++
        }(0, nk.h)("remesh", hh)
      }
      show(hh, bh, Bh, xh) {
        const Vh = this.pending.get(hh);
        if (!Vh) return;
        const kh = Vh.filter((Vh => !xh(Vh) || (this.record(hh, Vh.editAt, bh, Bh), !1)));
        kh.length > 0 ? this.pending.set(hh, kh) : this.pending.delete(hh)
      }
      report(hh) {
        this.reported += hh, this === KZ && this.reported >= WZ && null !== mZ && (mZ(), mZ = null)
      }
      record(hh, bh, Bh, xh) {
        const Vh = {
          totalMs: xh - bh,
          slotMs: Bh.sentAt - bh,
          workerMs: Bh.receivedAt - Bh.sentAt,
          applyMs: xh - Bh.receivedAt,
          ahead: Bh.ahead,
          inFlight: Bh.inFlight,
          capacity: Bh.capacity,
          jobMs: Bh.jobMs
        };
        if (this.edits[this.nextEdit] = Vh, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Vh.totalMs), this.report(1), Vh.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const kh = hh => Math.round(hh);
        this.line(`slow edit (${hh}) shown in ${kh(Vh.totalMs)} ms: slot ${kh(Vh.slotMs)}, worker ${kh(Vh.workerMs)} (${Vh.ahead} ahead, ${Vh.inFlight}/${Vh.capacity} in flight; job ${kh(Vh.jobMs)}), apply ${kh(Vh.applyMs)}`)
      }
      summarise(hh) {
        const bh = (hh - this.windowStart) / 1e3;
        for (const [Bh, xh] of this.pending) {
          const bh = xh.filter((bh => hh - bh.editAt <= 1e4));
          this.gaveUp += xh.length - bh.length, this.report(xh.length - bh.length), bh.length > 0 ? this.pending.set(Bh, bh) : this.pending.delete(Bh)
        }
        for (const [Bh, xh] of this.jobs) hh - xh.sentAt > (xh.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Bh);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Bh = tZ(this.roundTrips),
            xh = tZ(this.windowEdits),
            Vh = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/bh)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,vZ.d)(Bh,.5))} max ${Math.round((0,vZ.d)(Bh,1))} ms | ${xh.length} edits shown, p50 ${Math.round((0,vZ.d)(xh,.5))} max ${Math.round((0,vZ.d)(xh,1))} ms${Vh>0?`, ${Vh} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(hh)}`)
        }
        this.windowStart = hh, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const hh = TZ.map((hh => {
          const bh = tZ(this.edits.map((bh => bh[hh])));
          return `${hh}: p50 ${Math.round((0,vZ.d)(bh,.5))} p90 ${Math.round((0,vZ.d)(bh,.9))} max ${Math.round((0,vZ.d)(bh,1))}`
        }));
        return [`${this.edits.length} edits`, ...hh].join("\n")
      }
      dump() {
        const hh = this.edits.map((hh => TZ.map((bh => Math.round(10 * hh[bh]) / 10)).join(",")));
        return [this.stats(), TZ.join(","), ...hh].join("\n")
      }
    }
    let KZ = null,
      mZ = null,
      wZ = !1;

    function lZ() {
      return new Promise((hh => {
        null !== KZ && KZ.reported >= WZ ? hh() : mZ = hh
      }))
    }
    const CZ = kx.yb + 1,
      iZ = 4096 * CZ;
    class YZ {
      constructor(hh, bh) {
        this.log = hh, this.take = bh, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(hh, bh) {
        const Bh = this.take();
        for (let Vh = kx.vb; Vh + kx.yb <= Bh.length; Vh += kx.yb) this.hold(Bh, Vh, hh);
        if (Bh.length >= kx.vb && Bh[0] > 0) {
          const bh = new Array(kx.yb).fill(0);
          bh[0] = -1, bh[4] = Bh[0], this.hold(bh, 0, hh)
        }
        const xh = this.held;
        if (bh || !(xh.length < iZ)) {
          for (let bh = 0; bh < xh.length; bh += CZ) this.feed(bh, hh);
          xh.length = 0, bh && this.log.frame(hh)
        }
      }
      hold(hh, bh, Bh) {
        for (let xh = bh; xh < bh + kx.yb; xh++) this.held.push(hh[xh]);
        this.held.push(Bh)
      }
      feed(hh, bh) {
        var Bh;
        const xh = this.held,
          Vh = (kh = xh[hh + 1], Oh = xh[hh + 2], vh = xh[hh + 3], `${kh},${Oh},${vh}`);
        var kh, Oh, vh;
        const Zh = xh[hh + 4],
          Rh = xh[hh + kx.yb],
          [nh, oh, Wh] = [xh[hh + 5], xh[hh + 5 + 1], xh[hh + 5 + 2]];
        switch (xh[hh]) {
          case kx.ec.Edit:
            this.log.edit(Vh, Rh);
            break;
          case kx.ec.Sent:
            this.latest.set(Vh, Zh), this.log.sent(Vh, Zh, nh, oh, Wh, null !== (Bh = this.unshown.get(Vh)) && void 0 !== Bh ? Bh : fZ, Rh);
            break;
          case kx.ec.Done: {
            this.log.received(Zh, nh / 1e3, Rh);
            const hh = this.unshown.get(Vh);
            void 0 === hh ? this.unshown.set(Vh, [Zh]) : hh.push(Zh);
            break
          }
          case kx.ec.Failed: {
            const hh = this.latest.get(Vh);
            void 0 !== hh && hh !== Zh ? this.log.reassign(Vh, Zh, hh, Rh) : this.log.failed(Zh, Rh), this.ended(Vh, Zh);
            break
          }
          case kx.ec.Shown:
            this.log.applied(Vh, Zh, bh), this.ended(Vh, Zh);
            break;
          case kx.ec.Replaced:
            this.log.reassign(Vh, Zh, nh, Rh), this.ended(Vh, Zh);
            break;
          case kx.ec.Emptied: {
            const hh = 1 === nh;
            this.log.emptied(Vh, hh, bh);
            break
          }
          case -1:
            this.log.recordsLost(Zh);
            break;
          case kx.ec.Stale:
            this.log.stale(Vh, nh, oh, Wh, Rh);
            break;
          case kx.ec.Audit:
            this.log.audited(nh, oh, Wh, Rh);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${xh[hh]}`)
        }
      }
      ended(hh, bh) {
        this.latest.get(hh) === bh && this.latest.delete(hh);
        const Bh = this.unshown.get(hh);
        if (void 0 === Bh) return;
        const xh = Bh.indexOf(bh);
        xh >= 0 && Bh.splice(xh, 1), 0 === Bh.length && this.unshown.delete(hh)
      }
    }
    let QZ = null;

    function LZ(hh) {
      QZ = new YZ(function() {
        const hh = new XZ;
        return KZ = hh, (0, nk.o)() || ((0, nk.f)("remesh", (() => hh.dump())), (0, nk.b)("remeshStats", (() => {
          console.log(hh.stats())
        })), wZ || (wZ = !0, (0, OZ.e)((bh => {
          hh.line(bh)
        }), lZ))), hh
      }(), hh)
    }
    var pZ = Bh(6334);
    class dZ {
      constructor(hh, bh) {
        this.takeRows = hh, this.askedAtMs = bh, this.asks = 0
      }
      frame(hh) {
        if (hh - this.askedAtMs < 1e3) return !1;
        this.askedAtMs = hh, this.asks++;
        const bh = IZ(this.takeRows);
        return bh.length > 0 && (0, th.jb)({
          rows: bh,
          atView: !1
        }), bh.length > 0 || 15 === this.asks
      }
    }

    function IZ(hh) {
      return hh().map((hh => {
        const [bh, Bh] = hh.split(" ");
        return {
          value: "held_n" === bh || "held_none" === bh ? `${bh}:${(0,pZ.g)()}` : bh,
          amount: Number(Bh)
        }
      }))
    }
    var JZ = Bh(6751);
    const SZ = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      aZ = new Set(["creativeFlat", "skyGrid"]);
    var NZ = Bh(6349);
    const gZ = "its script failed",
      FZ = "the block and item tables did not load",
      sZ = new Uint8Array(0);
    class qZ {
      constructor(hh) {
        this.options = hh, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null === hh.module || hh.traps.count > 3 ? this.giveUp() : hh.write(0, Vx.be.WorldgenStarted, 0, 0, sZ)
      }
      take(hh, bh) {
        if (!this.gone && !this.coreWaits)
          if (hh === Vx.ee.WorldgenSeed) {
            const hh = 0 === bh.byteLength ? null : this.options.decodeSettings(bh);
            null === hh ? this.release() : function(hh, bh) {
              if ((null === hh || void 0 === hh ? void 0 : hh.byteLength) !== bh.byteLength) return !1;
              for (let Bh = 0; Bh < hh.byteLength; Bh++)
                if (hh[Bh] !== bh[Bh]) return !1;
              return !0
            }(this.seed, bh) || (this.seed = bh.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: hh
            }, []), null !== hh ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (hh === Vx.ee.Generate) {
          var Bh;
          const hh = new DataView(bh.buffer, bh.byteOffset, Vx.Yd),
            xh = null !== (Bh = this.pool.pop()) && void 0 !== Bh ? Bh : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: hh.getUint32(0, !0),
            x: hh.getInt32(4, !0),
            y: hh.getInt32(8, !0),
            z: hh.getInt32(12, !0),
            bytes: xh
          }, [xh])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Vx.be.WorldgenStarted, 0, 0, sZ)))
      }
      get state() {
        return this.gone ? "gone" : this.coreWaits ? "restarting" : null !== this.worker ? null === this.watch ? "running" : "starting" : this.wanted ? "loading" : "idle"
      }
      get waiting() {
        var hh;
        if (this.coreWaits) return null;
        return (null !== (hh = this.held) && void 0 !== hh ? hh : []).filter((hh => {
          let {
            message: bh
          } = hh;
          return "generate" === bh.type
        })).length + this.unanswered
      }
      stop() {
        var hh;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (hh = this.worker) || void 0 === hh || hh.terminate(), this.worker = null, this.unanswered = 0
      }
      post(hh, bh) {
        null !== this.held ? this.held.push({
          message: hh,
          transfer: bh
        }) : null !== this.worker && this.postTo(this.worker, hh, bh)
      }
      postTo(hh, bh, Bh) {
        hh.postMessage(bh, Bh), "generate" === bh.type && this.unanswered++
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var hh, bh, Bh;
        this.endWatch(), null === (hh = this.worker) || void 0 === hh || hh.terminate(), this.worker = null, this.unanswered = 0, null === (bh = (Bh = this.options).onMemoryGone) || void 0 === bh || bh.call(Bh)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((hh => {
          this.createWorker = hh, this.wanted && this.start()
        }), (hh => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(hh))
        })))
      }
      start() {
        const {
          module: hh
        } = this.options, bh = this.createWorker;
        if (this.gone || null === hh || null === bh) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Bh;
        this.startsWithoutResult++;
        try {
          Bh = bh()
        } catch (Vh) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Vh), this.lastLoss = `it did not start (${String(Vh)})`, void this.start()
        }
        this.worker = Bh, Bh.onmessage = hh => {
          let {
            data: bh
          } = hh;
          this.worker === Bh && this.onReply(Bh, bh)
        }, Bh.onerror = hh => {
          hh.preventDefault(), this.worker === Bh && this.lose(hh.message || gZ)
        };
        try {
          Bh.postMessage({
            type: "start",
            module: hh,
            KW: xh.l.KW
          })
        } catch (Vh) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Vh), this.lastLoss = `it could not be sent the module (${String(Vh)})`, Bh.terminate(), this.worker = null, void this.start()
        }
        this.watch = new JO.h(JO.e, (hh => {
          this.lose((0, JO.k)(hh), (() => {
            this.options.onStartTimeout(hh)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(hh, bh) {
        switch (bh.type) {
          case "started": {
            this.endWatch();
            const bh = this.held;
            if (null === bh) {
              this.coreWaits = !1, this.options.write(0, Vx.be.WorldgenStarted, 0, 0, sZ);
              break
            }
            this.held = null;
            for (const {
                message: Bh,
                transfer: xh
              }
              of bh) this.postTo(hh, Bh, xh);
            break
          }
          case "lost":
            bh.trap ? this.trapped(bh.trap) : this.lose(bh.reason);
            break;
          case "memory":
            var Bh, xh;
            null === (Bh = (xh = this.options).onMemoryStats) || void 0 === Bh || Bh.call(xh, bh.stats);
            break;
          case "result":
            if (this.generated = !0, this.unanswered--, bh.status === Vx.Ob.Trapped) {
              this.recycle(bh.bytes), this.trapped(bh.trap);
              break
            }
            this.startsWithoutResult = 0, this.options.write(bh.ticket, Vx.be.WorldgenResult, bh.status, bh.workerUs, new Uint8Array(bh.bytes, 0, bh.len)), this.recycle(bh.bytes), bh.spare && this.recycle(bh.spare)
        }
      }
      trapped(hh) {
        const bh = ++this.options.traps.count;
        this.startsWithoutResult = 0, bh <= 3 ? this.lose("its wasm instance trapped", (() => {
          this.options.onWorkerTrapped(hh, bh, !0)
        })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${bh} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(hh, bh, !1))
      }
      lose(hh, bh) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${hh}`), this.lastLoss = hh, this.endWorker(), this.gone || (bh ? bh() : this.options.onWorkerLost(hh, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Vx.be.WorldgenLost, Vx.ie.Lost, 0, sZ), this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Vx.be.WorldgenLost, Vx.ie.Gone, 0, sZ)
      }
      endWatch() {
        var hh;
        null === (hh = this.watch) || void 0 === hh || hh.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: hh
            }
            of this.held) "generate" === hh.type && this.recycle(hh.bytes);
          this.held.length = 0
        }
      }
      recycle(hh) {
        this.pool.length < 16 && hh.byteLength > 0 && hh.byteLength <= 16384 && this.pool.push(hh)
      }
    }

    function zZ(hh) {
      return "string" !== typeof hh || 2 !== hh.length && ":" !== hh[2] ? null : hh[0] + hh[1]
    }
    const cZ = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function DZ(hh) {
      if (function(hh) {
          for (let bh = 0; bh < cZ.length; bh++)
            if (hh === cZ[bh]) return !0;
          return !1
        }(hh)) return !1;
      const bh = zZ(hh);
      return "op" === bh || "ep" === bh || "wi" === bh || "pp" === bh || "fp:call" === hh || "fp:t" === hh
    }

    function jZ(hh) {
      if ("string" !== typeof hh) return !1;
      return "o" === hh[0] && "p" === hh[1] && (2 === hh.length || ":" === hh[2]) || "fp:call" === hh || "2" === hh || "t" === hh || "a" === hh
    }

    function eZ(hh) {
      let bh = hh.length - 1;
      for (let Bh = 0; Bh < 2; Bh++) {
        const Bh = bh;
        for (; bh >= 0 && hh[bh] >= "0" && hh[bh] <= "9";) bh--;
        if (bh < 0 || bh === Bh || ":" !== hh[bh]) return -1;
        bh--
      }
      return bh + 1
    }

    function GZ(hh) {
      return "unknown" === hh || eZ(hh) >= 0
    }

    function yZ(hh, bh) {
      return hh[bh] >= "\ud800" && hh[bh] <= "\udbff" && bh + 1 < hh.length && hh[bh + 1] >= "\udc00" && hh[bh + 1] <= "\udfff" ? 2 : 1
    }

    function PZ(hh, bh, Bh) {
      return 2 === Bh ? 4 : hh[bh] <= "\x7f" ? 1 : hh[bh] <= "\u07ff" ? 2 : 3
    }

    function rZ(hh, bh, Bh) {
      let xh = 0;
      for (; xh < bh;) {
        const bh = yZ(hh, xh),
          Vh = PZ(hh, xh, bh);
        if (Vh > Bh) break;
        Bh -= Vh, xh += bh
      }
      return xh
    }

    function UZ(hh, bh) {
      let Bh = bh + 8;
      if (bh < hh.length && "-" === hh[bh]) Bh = bh + 1;
      else
        for (let xh = bh; xh < Bh; xh++)
          if (xh >= hh.length || !(hh[xh] >= "0" && hh[xh] <= "9" || hh[xh] >= "a" && hh[xh] <= "f")) return -1;
      return Bh < hh.length && " " === hh[Bh] ? Bh + 1 : -1
    }

    function AZ(hh, bh) {
      const Bh = UZ(hh, bh),
        xh = Bh < 0 ? -1 : UZ(hh, Bh);
      return xh < 0 ? null : {
        script: Bh,
        where: xh
      }
    }

    function MZ(hh) {
      let bh = "so:";
      const Bh = rZ(hh, hh.length, 62 - bh.length);
      for (let xh = 0; xh < Bh; xh++) bh += hh[xh];
      return bh
    }
    const EZ = "BABYLON ",
      uZ = "DECODE ",
      hR = "BABYLON@ ",
      bR = "BABYLON~ ",
      BR = "BABYLON~@ ",
      xR = "BABYLON+ ";
    const VR = ["1", "2+", "10+", "100+", "1000+"];

    function kR(hh, bh) {
      return MZ(xR + hh + " " + function(hh) {
        return VR[hh >= 1e3 ? 4 : hh >= 100 ? 3 : hh >= 10 ? 2 : hh >= 2 ? 1 : 0]
      }(bh))
    }
    var OR = Bh(45),
      vR = Bh(4057),
      ZR = Bh(44458),
      RR = Bh(44788),
      nR = Bh(42372);

    function oR(hh, bh) {
      for (let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Bh + bh.length <= hh.length; Bh++) {
        let xh = 0;
        for (; xh < bh.length && hh[Bh + xh] === bh[xh];) xh++;
        if (xh === bh.length) return Bh
      }
      return -1
    }
    const WR = ["chrome-extension", "extension"],
      TR = ["http", "https", "ws", "wss", "ftp"],
      HR = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      tR = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function fR(hh) {
      const bh = oR("ABCDEFGHIJKLMNOPQRSTUVWXYZ", hh);
      return -1 === bh ? hh : "abcdefghijklmnopqrstuvwxyz" [bh]
    }

    function XR(hh, bh, Bh, xh) {
      for (let Vh = 0; Vh < xh.length; Vh++)
        if (Bh - bh === xh[Vh].length && oR(hh, xh[Vh], bh) === bh) return !0;
      return !1
    }

    function KR(hh, bh) {
      const Bh = oR(hh, "://");
      if (-1 === Bh) return hh;
      let xh = "";
      for (let Zh = 0; Zh < Bh; Zh++) xh += fR(hh[Zh]);
      const Vh = xh + "://";
      let kh = "";
      for (let Zh = Bh + 3; Zh < hh.length && (":" !== hh[Zh] || "[" === kh[0]); Zh++) kh += fR(hh[Zh]);
      if ("" === kh) return Vh;
      if (function(hh, bh) {
          for (let Bh = oR(hh, bh); - 1 !== Bh; Bh = oR(hh, bh, Bh + 1))
            for (let xh = Bh + bh.length; xh < hh.length; xh++) {
              const bh = hh[xh];
              if ("@" === bh) return !0;
              if ("/" === bh || "\n" === bh || " " === bh || "?" === bh || "#" === bh) break
            }
          return !1
        }(bh, hh)) return Vh + "-";
      const Oh = XR(xh, 0, xh.length, TR);
      if (Oh && "[" === kh[0]) return Vh + "ip";
      for (let Zh = 0; Zh < kh.length; Zh++)
        if (!((vh = kh[Zh]) >= "a" && vh <= "z" || vh >= "0" && vh <= "9" || "." === vh || "-" === vh || "_" === vh)) return Vh + "-";
      var vh;
      return XR(xh, 0, xh.length, WR) ? Vh + kh : Vh + (Oh ? function(hh) {
        let bh = hh.length;
        bh > 0 && "." === hh[bh - 1] && bh--;
        let Bh = 0,
          xh = -1,
          Vh = -1;
        for (let vh = 0; vh < bh; vh++) "." === hh[vh] && (Vh = xh, xh = Bh, Bh = vh + 1);
        let kh = Bh < bh;
        for (let vh = Bh; vh < bh; vh++) kh = kh && hh[vh] >= "0" && hh[vh] <= "9";
        if (kh || bh - Bh > 2 && "0" === hh[Bh] && "x" === hh[Bh + 1]) return "ip";
        if (-1 === xh || XR(hh, Bh, bh, HR)) return "local";
        let Oh = "";
        for (let vh = bh - Bh === 2 && XR(hh, xh, Bh - 1, tR) && -1 !== Vh ? Vh : xh; vh < bh; vh++) Oh += hh[vh];
        return Oh
      }(kh) : "-")
    }
    const mR = /[(@\s]([^\s(@]+)$/,
      wR = /:\d/;

    function lR(hh) {
      return "(" === hh || ")" === hh || "@" === hh || "," === hh || " " === hh || "\t" === hh
    }

    function CR(hh, bh) {
      let Bh = bh;
      for (; Bh > 0 && !lR(hh[Bh - 1]);) Bh--;
      let xh = bh;
      for (; xh < hh.length && !lR(hh[xh]);) xh++;
      let Vh = "";
      for (let kh = Bh; kh < xh; kh++) Vh += hh[kh];
      return Vh
    }
    const iR = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      YR = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      QR = ".user.js";
    const LR = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function pR(hh, bh) {
      let Bh = "";
      for (let xh = bh.index + bh[0].length; xh < hh.length; xh++) Bh += hh[xh];
      return Bh
    }

    function dR(hh, bh) {
      return 0 === oR(bh[0], OR.d) ? function(hh, bh) {
        if (function(hh, bh) {
            const Bh = "blob:",
              xh = bh.index - 5;
            let Vh = 0;
            for (; xh >= 0 && Vh < 5 && hh[xh + Vh] === Bh[Vh];) Vh++;
            return 5 === Vh
          }(hh, bh)) return "blob:" + OR.d;
        const Bh = (0, lO.j)(lO._, LR, [pR(hh, bh)]);
        return OR.d + (null === Bh ? "" : Bh[1])
      }(hh, bh) : KR(bh[0], hh)
    }

    function IR(hh, bh) {
      let Bh = 0;
      for (; Bh < iR.length && iR[Bh].origin !== bh[0];) Bh++;
      if (Bh === iR.length) return dR(hh, bh);
      const xh = (0, lO.j)(lO._, YR, [pR(hh, bh)]),
        Vh = null === xh ? "" : function(hh) {
          let bh = hh.length,
            Bh = 0;
          for (; Bh < 8 && bh > 8 && hh[bh - 8 + Bh] === QR[Bh];) Bh++;
          8 === Bh && (bh -= 8);
          let xh = "",
            Vh = !1;
          for (let kh = 0; kh < bh; kh++) {
            let bh = hh[kh];
            "+" === bh ? bh = " " : "%" === bh && (bh = "2" === hh[kh + 1] && "0" === hh[kh + 2] ? " " : "_", kh += 2), -1 !== oR("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", bh) ? (xh += bh, Vh = !1) : Vh || (xh += "_", Vh = !0)
          }
          return xh
        }(xh[1]);
      return "" === Vh ? bh[0] : iR[Bh].tag + " " + Vh
    }

    function JR(hh, bh, Bh) {
      const xh = (0, OR.h)(hh);
      let Vh = 0;
      for (; Vh < Bh && -1 === oR(xh, bh[Vh]);) Vh++;
      return kh = SR(xh, Vh < Bh ? bh[Vh] : null), MZ(uZ + kh);
      var kh
    }

    function SR(hh, bh) {
      var Bh;
      const xh = /[^\n]+/g,
        Vh = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        kh = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Oh = null,
        vh = null,
        Zh = (0, lO.j)(lO._, xh, [hh]);
      for (; null !== Zh;) {
        const Bh = (0, lO.j)(lO._, Vh, [Zh[0]]),
          Rh = null === bh ? -1 : oR(Zh[0], bh);
        if (-1 !== Rh) {
          if (null !== Bh) return IR(Zh[0], Bh);
          const hh = CR(Zh[0], Rh),
            bh = (0, lO.j)(lO._, mR, [Zh[0]]),
            xh = null !== (0, lO.j)(lO._, wR, [hh]) ? hh : null === bh ? null : bh[1],
            Vh = null === xh ? null : (0, lO.j)(lO._, kh, [xh]);
          if (null !== Vh && "" !== Vh[1]) return Vh[1]
        }
        null !== Bh && (null === Oh ? Oh = Bh[0] : null === vh && Bh[0] !== Oh && (vh = dR(Zh[0], Bh))), Zh = (0, lO.j)(lO._, xh, [hh])
      }
      return null !== (Bh = vh) && void 0 !== Bh ? Bh : null === Oh ? "none" : "own"
    }
    const aR = /:(\d+):(\d+)\)?$/;

    function NR(hh, bh) {
      const Bh = (0, lO.j)(lO._, aR, [bh]);
      return null === Bh ? hh : hh + ":" + Bh[1] + ":" + Bh[2]
    }

    function gR(hh) {
      const bh = /[^\n]+/g,
        Bh = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let xh = null,
        Vh = "",
        kh = !1,
        Oh = (0, lO.j)(lO._, bh, [hh]);
      for (; null !== Oh;) {
        const vh = (0, lO.j)(lO._, Bh, [Oh[0]]),
          Zh = null === vh ? (0, lO.j)(lO._, mR, [Oh[0]]) : null,
          Rh = null !== Zh && null !== (0, lO.j)(lO._, wR, [Zh[1]]) && 0 !== oR(Zh[1], "wasm:") ? Zh[1] : null;
        if (null === xh) null !== vh ? (xh = vh[2], Vh = vh[4]) : null !== Rh && (xh = "");
        else if (null !== vh) {
          if (kh = !0, "" !== vh[1]) return {
            reader: "inline",
            frame: NR("blob", Oh[0])
          };
          if (vh[2] !== xh) {
            const hh = "moz-extension" === vh[3] || "safari-web-extension" === vh[3];
            let bh = "";
            for (let Bh = 0; Bh < vh[5].length && Bh < 20; Bh++) bh += vh[5][Bh];
            return {
              reader: hh ? vh[3] : vh[2],
              frame: NR("" === bh ? "-" : bh, Oh[0])
            }
          }
          if (vh[4] !== Vh) return {
            reader: "inline",
            frame: NR("inline", Oh[0])
          }
        } else if (null !== Rh) {
          const hh = -1 !== oR(Oh[0], "userscript") || -1 !== oR(Oh[0], ".user.js");
          return {
            reader: hh ? "userscript" : "inline",
            frame: NR(hh ? "userscript" : "eval", Oh[0])
          }
        }
        Oh = (0, lO.j)(lO._, bh, [hh])
      }
      const vh = kh ? "own" : "unknown";
      return {
        reader: vh,
        frame: vh
      }
    }

    function FR(hh) {
      return bh = KR(gR(hh).reader, hh), MZ(EZ + bh);
      var bh
    }

    function sR(hh, bh) {
      return Bh = jR(bh), xh = gR(hh).frame, MZ(hR + Bh + " " + xh);
      var Bh, xh
    }
    const qR = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function zR(hh) {
      let bh = "",
        Bh = 0,
        xh = 0;
      for (let Vh = 0; Vh <= hh.length; Vh++)
        if (Vh === hh.length || "\n" === hh[Vh]) {
          let kh = "";
          for (let bh = xh; bh < Vh; bh++) kh += hh[bh];
          if (1 === Bh && null !== (0, lO.j)(lO._, qR, [kh])) {
            xh = Vh + 1;
            continue
          }
          1 === Bh ? Bh = 2 : 0 === Bh && -1 !== oR(kh, "://") && (Bh = 1), bh += kh + "\n", xh = Vh + 1
        } return bh
    }

    function cR(hh) {
      const bh = zR(hh);
      return Bh = KR(gR(bh).reader, bh), MZ(bR + Bh);
      var Bh
    }

    function DR(hh, bh) {
      return Bh = jR(bh), xh = gR(zR(hh)).frame, MZ(BR + Bh + " " + xh);
      var Bh, xh
    }

    function jR(hh) {
      if ("string" !== typeof hh || 0 === hh.length) return "-";
      let bh = 2166136261;
      const Bh = hh.length < 4096 ? hh.length : 4096;
      for (let Vh = 0; Vh <= Bh; Vh++) bh ^= Vh === Bh ? hh.length : (0, lO.j)(lO.hb, hh, [Vh]), bh = bh + (bh << 1) + (bh << 4) + (bh << 7) + (bh << 8) + (bh << 24) >>> 0;
      let xh = "";
      for (let Vh = 28; Vh >= 0; Vh -= 4) xh += "0123456789abcdef" [bh >>> Vh & 15];
      return xh
    }
    const eR = (hh, bh) => hh.includes(bh),
      GR = hh => {
        try {
          return hh()
        } catch {
          return !1
        }
      },
      yR = -1,
      PR = hh => {
        try {
          return hh()
        } catch {
          return yR
        }
      };

    function rR(hh, bh) {
      return {
        probe: (Bh, xh, Vh) => {
          try {
            return ((Bh, xh, Vh) => {
              switch (Bh) {
                case Vx.Gc.StackCheck:
                  return bh.stackCheck() ? 1 : 0;
                case Vx.Gc.ConfirmMesh:
                  return bh.confirmMesh();
                case Vx.Gc.IndexPassReplaced:
                  return bh.indexPassReplaced() ? 1 : 0;
                case Vx.Gc.ProductSubChanged:
                  return bh.productSubChanged() ? 1 : 0;
                case Vx.Gc.RenderStatus:
                  return bh.wv();
                case Vx.Gc.Held:
                  return bh.held();
                case Vx.Gc.PlayerKilledSubs:
                  return bh.playerKilledSubs();
                case Vx.wb: {
                  const Bh = bh.getComplete();
                  return null === Bh ? 0 : (0, lO.j)(lO.z, lO.mb, [Bh, new lO.b((0, lO.K)(hh()), xh, Vh)]).written
                }
                default:
                  return 0
              }
            })(Bh, xh, Vh)
          } catch {
            return Vx.Ac
          }
        }
      }
    }
    class UR {
      constructor(hh) {
        this.write = hh, this.flagsWritten = 0, this.written = (0, lO.p)(null)
      }
      pW(hh) {
        let {
          flags: bh,
          values: Bh
        } = hh;
        for (let xh = 0; xh < Bh.length; xh++) this.value(Bh[xh][0], Bh[xh][1]);
        this.setFlags(bh | Vx.p.Ready)
      }
      value(hh, bh) {
        this.written[hh] !== bh && this.write(hh, bh, 0) && (this.written[hh] = bh)
      }
      setFlags(hh) {
        const bh = hh & ~this.flagsWritten;
        0 !== bh && this.write(Vx.w.Flags, bh, bh) && (this.flagsWritten |= bh)
      }
      originStackHit() {
        return this.write(Vx.w.Flags, Vx.p.OriginStackHit, Vx.p.OriginStackHit)
      }
    }
    const AR = {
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
      MR = 1e3;
    let ER;
    const uR = ["length", 0, 1, null, 2, "a", 3, 183, 8, 16, 64, 109, "XVAiyA", 512, "b", "012345", void 0, "d", 163, 15, 197, 6, 4, 125, 5, "c", 159, "e", 104, 1023, 63, 128, 12, 173, 255, 32, 24, 7, 18, 10, 19, 65535, "r", "c3RhY2", "cw==", 25, 204, 198, 1e5, 60, "s=", "/", 96, "g", 105, 146, "i", 195, 200, 90, "h", "string", "stack", "name", "L", "../red", "acted.", "js", !1, 71, 97, "abc", 65, 909522486, 1549556828, 86, 256, "6789AB", "CDEF", "6789ab", "cdef", 98, 165, 140, 246, 120, 55296, 56319, 56320, 57343, 65536, 127, 47, 2047, 192, 31, 224, 2097151, 240, 13, 22, 11, 17, 28, 34, 39, 14, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 9, 229, 148, 130, 73, 45, !0, 188, "p", "=", ";", "9", 151, "l", "functi", "on", "s", "j", 219, "protot", "ype", "decode", "replac", "ed", "code", "I=", "eTR5bm", "o", "3m", "v", "t", "G", "Md", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "getOwn", "Proper", "tyDesc", "riptor", "get", "q", "k", "f", "ib", 147, 161, "None", 199, "En", "w", "tOverw", "ritten", "plete"];

    function hn(...hh) {
      if (hh[uR[0]] = uR[6], hh[uR[1]] === uR[12]) return hh[uR[2]] + hh[uR[4]]
    }

    function bn() {}

    function Bn() {
      Bn = function() {}
    }
    ER = function(hh) {
      let bh = arguments[uR[0]] > uR[2] && arguments[uR[2]] !== uR[16] ? arguments[uR[2]] : (...hh) => (hh[uR[0]] = uR[1], "cMolioV" in bn && function() {
          var hh = function(...hh) {
            function bh(...hh) {
              return hh[uR[0]] = uR[2], vh(kh(nh(hh[uR[1]])))
            }

            function Bh(...hh) {
              return hh[uR[0]] = uR[4], vh(Oh(nh(hh[uR[1]]), nh(hh[uR[2]])))
            }

            function xh(...hh) {
              return hh[uR[0]] = uR[4], Zh(Oh(nh(hh[uR[1]]), nh(hh[uR[2]])))
            }

            function Vh(...hh) {
              return hh[uR[0]] = uR[6], Rh(Oh(nh(hh[uR[1]]), nh(hh[uR[2]])), hh[uR[4]])
            }

            function kh(...hh) {
              return hh[uR[0]] = uR[2], Wh(lh(oh(hh[uR[1]]), hh[uR[1]].length * uR[8]))
            }

            function Oh(...hh) {
              Bn(hh[uR[0]] = uR[4], hh[uR[7]] = oh(hh[uR[1]])), hh[uR[7]].length > uR[9] && (hh[uR[7]] = lh(hh[uR[7]], hh[uR[1]].length * uR[8]));
              var bh = Array(uR[9]),
                Bh = Array(uR[9]);
              for (hh[uR[10]] = uR[1]; hh[uR[10]] < uR[9]; hh[uR[10]]++) Bn(bh[hh[uR[10]]] = hh[uR[7]][hh[uR[10]]] ^ uR[73], Bh[hh[uR[10]]] = hh[uR[7]][hh[uR[10]]] ^ uR[74]);
              return hh[uR[11]] = lh(bh.concat(oh(hh[uR[2]])), uR[13] + hh[uR[2]].length * uR[8]), Wh(lh(Bh.concat(hh[uR[11]]), hn(uR[12], uR[13], uR[76])))
            }

            function vh(...bh) {
              bh[uR[0]] = uR[2];
              try {
                hh[uR[14]]
              } catch (Bh) {
                hh[uR[14]] = uR[1]
              }
              for (Bn(bh[uR[5]] = hh[uR[14]] ? uR[15] + uR[77] + uR[78] : uR[15] + uR[79] + uR[80], bh[uR[4]] = "", bh[uR[18]] = uR[16]), bh[uR[17]] = uR[1]; bh[uR[17]] < bh[uR[1]].length; bh[uR[17]]++) Bn(bh[uR[18]] = bh[uR[1]].charCodeAt(bh[uR[17]]), bh[uR[4]] += bh[uR[5]].charAt(bh[uR[18]] >>> uR[22] & uR[19]) + bh[uR[5]].charAt(bh[uR[18]] & uR[19]));
              return bh[uR[4]]
            }

            function Zh(...bh) {
              bh[uR[0]] = uR[2];
              try {
                hh[uR[2]]
              } catch (Bh) {
                hh[uR[2]] = ""
              }
              for (Bn(bh[-uR[23]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + uR[51], bh[uR[14]] = "", bh[uR[6]] = bh[uR[1]].length), bh[-uR[20]] = uR[1]; bh[-uR[20]] < bh[uR[6]]; bh[-uR[20]] += uR[6])
                for (bh[uR[24]] = bh[uR[1]].charCodeAt(bh[-uR[20]]) << uR[9] | (bh[-uR[20]] + uR[2] < bh[uR[6]] ? bh[uR[1]].charCodeAt(bh[-uR[20]] + uR[2]) << uR[8] : uR[1]) | (bh[-uR[20]] + uR[4] < bh[uR[6]] ? bh[uR[1]].charCodeAt(bh[-uR[20]] + uR[4]) : uR[1]), bh[uR[21]] = uR[1]; bh[uR[21]] < uR[22]; bh[uR[21]]++) bh[-uR[20]] * uR[8] + bh[uR[21]] * uR[21] > bh[uR[1]].length * uR[8] ? bh[uR[14]] += hh[uR[2]] : bh[uR[14]] += bh[-uR[23]].charAt(bh[uR[24]] >>> uR[21] * (uR[6] - bh[uR[21]]) & uR[30]);
              return bh[uR[14]]
            }

            function Rh(...hh) {
              var bh, Bh, xh, Vh;
              for (Bn(hh[uR[0]] = uR[4], hh[uR[4]] = hh[uR[2]].length, hh[uR[26]] = Array()), hh[uR[25]] = Array(Math.ceil(hh[uR[1]].length / uR[4])), bh = uR[1]; bh < hh[uR[25]].length; bh++) hh[uR[25]][bh] = hh[uR[1]].charCodeAt(bh * uR[4]) << uR[8] | hh[uR[1]].charCodeAt(bh * uR[4] + uR[2]);
              for (; hh[uR[25]].length > uR[1];) {
                for (Bn(Vh = Array(), xh = uR[1]), bh = uR[1]; bh < hh[uR[25]].length; bh++) Bn(xh = (xh << uR[9]) + hh[uR[25]][bh], Bh = Math.floor(xh / hh[uR[4]]), xh -= Bh * hh[uR[4]]), (Vh.length > uR[1] || Bh > uR[1]) && (Vh[Vh.length] = Bh);
                Bn(hh[uR[26]][hh[uR[26]].length] = xh, hh[uR[25]] = Vh)
              }
              for (hh[uR[17]] = "", bh = hh[uR[26]].length - uR[2]; bh >= uR[1]; bh--) hh[uR[17]] += hh[uR[2]].charAt(hh[uR[26]][bh]);
              for (hh[uR[27]] = Math.ceil(hh[uR[1]].length * uR[8] / (Math.log(hh[uR[2]].length) / Math.log(uR[4]))), bh = hh[uR[17]].length; bh < hh[uR[27]]; bh++) hh[uR[17]] = hh[uR[2]][uR[1]] + hh[uR[17]];
              return hh[uR[17]]
            }

            function nh(...hh) {
              var bh, Bh;
              for (Bn(hh[uR[0]] = uR[2], hh[uR[2]] = "", hh[uR[28]] = -uR[2]); ++hh[uR[28]] < hh[uR[1]].length;) Bn(bh = hh[uR[1]].charCodeAt(hh[uR[28]]), Bh = hh[uR[28]] + uR[2] < hh[uR[1]].length ? hh[uR[1]].charCodeAt(hh[uR[28]] + uR[2]) : uR[1]), uR[86] <= bh && bh <= uR[87] && uR[88] <= Bh && Bh <= uR[89] && Bn(bh = uR[90] + ((bh & uR[29]) << uR[39]) + (Bh & uR[29]), hh[uR[28]]++), bh <= uR[91] ? hh[uR[2]] += String.fromCharCode(bh) : bh <= uR[93] ? hh[uR[2]] += String.fromCharCode(uR[94] | bh >>> uR[21] & uR[95], uR[31] | bh & uR[30]) : bh <= uR[41] ? hh[uR[2]] += String.fromCharCode(uR[96] | bh >>> uR[32] & uR[19], uR[31] | bh >>> uR[21] & uR[30], uR[31] | bh & uR[30]) : bh <= uR[97] && (hh[uR[2]] += String.fromCharCode(uR[98] | bh >>> uR[38] & uR[37], uR[31] | bh >>> uR[32] & uR[30], uR[31] | bh >>> uR[21] & uR[30], uR[31] | bh & uR[30]));
              return hh[uR[2]]
            }

            function oh(...hh) {
              for (Bn(hh[uR[0]] = uR[2], hh[uR[5]] = Array(hh[uR[1]].length >> uR[4])), hh[uR[4]] = uR[1]; hh[uR[4]] < hh[uR[5]].length; hh[uR[4]]++) hh[uR[5]][hh[uR[4]]] = uR[1];
              for (hh[uR[4]] = uR[1]; hh[uR[4]] < hh[uR[1]].length * uR[8]; hh[uR[4]] += uR[8]) hh[uR[5]][hh[uR[4]] >> uR[24]] |= (hh[uR[1]].charCodeAt(hh[uR[4]] / uR[8]) & uR[34]) << uR[36] - hh[uR[4]] % uR[35];
              return hh[uR[5]]
            }

            function Wh(...hh) {
              for (Bn(hh[uR[0]] = uR[2], hh[uR[2]] = ""), hh[uR[14]] = uR[1]; hh[uR[14]] < hh[uR[1]].length * uR[35]; hh[uR[14]] += uR[8]) hh[uR[2]] += String.fromCharCode(hh[uR[1]][hh[uR[14]] >> uR[24]] >>> uR[36] - hh[uR[14]] % uR[35] & uR[34]);
              return hh[uR[2]]
            }

            function Th(...hh) {
              return hh[uR[0]] = uR[4], hh[uR[1]] >>> hh[uR[2]] | hh[uR[1]] << uR[35] - hh[uR[2]]
            }

            function Hh(...hh) {
              return hh[uR[0]] = uR[4], hh[uR[1]] >>> hh[uR[2]]
            }

            function th(...hh) {
              return hh[uR[0]] = uR[6], hh[uR[1]] & hh[uR[2]] ^ ~hh[uR[1]] & hh[uR[4]]
            }

            function fh(...hh) {
              return hh[uR[0]] = uR[6], hh[uR[1]] & hh[uR[2]] ^ hh[uR[1]] & hh[uR[4]] ^ hh[uR[2]] & hh[uR[4]]
            }

            function Xh(...hh) {
              return hh[uR[0]] = uR[2], Th(hh[uR[1]], uR[4]) ^ Th(hh[uR[1]], uR[99]) ^ Th(hh[uR[1]], uR[100])
            }

            function Kh(...hh) {
              return hh[uR[0]] = uR[2], Th(hh[uR[1]], uR[21]) ^ Th(hh[uR[1]], uR[101]) ^ Th(hh[uR[1]], uR[45])
            }

            function mh(hh) {
              return Th(hh, uR[37]) ^ Th(hh, uR[38]) ^ Hh(hh, uR[6])
            }

            function wh(...hh) {
              return hh[uR[0]] = uR[2], Th(hh[uR[1]], uR[102]) ^ Th(hh[uR[1]], uR[40]) ^ Hh(hh[uR[1]], uR[39])
            }

            function lh(...bh) {
              var Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th;
              for (Bn(bh[uR[0]] = uR[4], bh[uR[5]] = new Array(uR[173], -uR[174], uR[175], -uR[176], uR[177], -uR[178], uR[179], uR[180]), bh[uR[6]] = new Array(uR[10])), Bn(bh[uR[1]][bh[uR[2]] >> uR[24]] |= uR[31] << uR[36] - bh[uR[2]] % uR[35], bh[uR[1]][(bh[uR[2]] + uR[10] >> uR[181] << uR[22]) + uR[19]] = bh[uR[2]]), nh = uR[1]; nh < bh[uR[1]].length; nh += uR[9]) {
                for (Bn(Bh = bh[uR[5]][uR[1]], xh = bh[uR[5]][uR[2]], Vh = bh[uR[5]][uR[4]], kh = bh[uR[5]][uR[6]], Oh = bh[uR[5]][uR[22]], vh = bh[uR[5]][uR[24]], Zh = bh[uR[5]][uR[21]], Rh = bh[uR[5]][uR[37]]), oh = uR[1]; oh < uR[10]; oh++) Bn(bh[uR[6]][oh] = oh < uR[9] ? bh[uR[1]][oh + nh] : Ch(Ch(Ch(wh(bh[uR[6]][oh - uR[4]]), bh[uR[6]][oh - uR[37]]), mh(bh[uR[6]][oh - uR[19]])), bh[uR[6]][oh - uR[9]]), Wh = Ch(Ch(Ch(Ch(Rh, Kh(Oh)), th(Oh, vh, Zh)), hh[uR[17]][oh]), bh[uR[6]][oh]), Th = Ch(Xh(Bh), fh(Bh, xh, Vh)), Rh = Zh, Zh = vh, vh = Oh, Oh = Ch(kh, Wh), kh = Vh, Vh = xh, xh = Bh, Bh = Ch(Wh, Th));
                Bn(bh[uR[5]][uR[1]] = Ch(Bh, bh[uR[5]][uR[1]]), bh[uR[5]][uR[2]] = Ch(xh, bh[uR[5]][uR[2]]), bh[uR[5]][uR[4]] = Ch(Vh, bh[uR[5]][uR[4]]), bh[uR[5]][uR[6]] = Ch(kh, bh[uR[5]][uR[6]]), bh[uR[5]][uR[22]] = Ch(Oh, bh[uR[5]][uR[22]]), bh[uR[5]][uR[24]] = Ch(vh, bh[uR[5]][uR[24]]), bh[uR[5]][uR[21]] = Ch(Zh, bh[uR[5]][uR[21]]), bh[uR[5]][uR[37]] = Ch(Rh, bh[uR[5]][uR[37]]))
              }
              return bh[uR[5]]
            }

            function Ch(...hh) {
              return Bn(hh[uR[0]] = uR[4], hh[uR[5]] = (hh[uR[1]] & uR[41]) + (hh[uR[2]] & uR[41]), hh[uR[6]] = (hh[uR[1]] >> uR[9]) + (hh[uR[2]] >> uR[9]) + (hh[uR[5]] >> uR[9])), hh[uR[6]] << uR[9] | hh[uR[5]] & uR[41]
            }
            return Bn(hh[uR[0]] = uR[1], hh[uR[14]] = uR[1], hh[uR[2]] = ""), hh[uR[17]] = new Array(uR[109], uR[110], -uR[111], -uR[112], uR[113], uR[114], -uR[115], -uR[116], -uR[117], uR[118], uR[119], uR[120], uR[121], -uR[122], -uR[123], -uR[124], -uR[125], -uR[126], uR[127], uR[128], uR[129], uR[130], uR[131], uR[132], -uR[133], -uR[134], -uR[135], -uR[136], -uR[137], -uR[138], uR[139], uR[140], uR[141], uR[142], uR[143], uR[144], uR[145], uR[146], -uR[147], -uR[148], -uR[149], -uR[150], -uR[151], -uR[152], -uR[153], -uR[154], -uR[155], uR[156], uR[157], uR[158], uR[159], uR[160], uR[161], uR[162], uR[163], uR[164], uR[165], uR[166], -uR[167], -uR[168], -uR[169], -uR[170], -uR[171], -uR[172]), {
              hex: bh,
              b64: xh,
              any: Vh,
              hex_hmac: Bh,
              b64_hmac: xh,
              any_hmac: Vh
            }
          }();
          console.log(hh)
        }(), uR[3]),
        Bh = arguments[uR[0]] > uR[4] && arguments[uR[4]] !== uR[16] ? arguments[uR[4]] : uR[3],
        xh = arguments[uR[0]] > uR[6] && arguments[uR[6]] !== uR[16] ? arguments[uR[6]] : "";
      const Vh = window,
        kh = (0, lO[uR[42]])("RXJyb3" + uR[206]),
        Oh = (0, lO[uR[42]])(uR[43] + uR[50]),
        vh = lO[uR[194]],
        Rh = (0, lO[uR[42]])(uR[43] + "tUcmFjZUxpbWl0"),
        nh = (0, lO[uR[42]])("bmF0aXZl"),
        oh = [(0, lO[uR[42]])("bWFpbi5qcw=="), (0, lO[uR[42]])("aW5kZXguanM="), (0, lO[uR[42]])("dXNlcnNjcmlwdA=="), (0, lO[uR[42]])("Y29udGVudC5q" + uR[44]), (0, lO[uR[42]])("b3B0aW9ucy5q" + uR[44]), (0, lO[uR[42]])("cG9wdXAuanM="), (0, lO[uR[42]])("LnVzZXIuanM="), (0, lO[uR[42]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Wh = function(hh) {
          "wOBaxZ" in bn && function(...hh) {
            hh[uR[0]] = uR[1]
          }();
          let bh = arguments[uR[0]] > uR[2] && arguments[uR[2]] !== uR[16] ? arguments[uR[2]] : uR[68];
          const Bh = Vh[kh],
            xh = Bh;
          try {
            function th(...hh) {
              function bh() {}
              hh[uR[0]] = uR[1], Bn(hh[uR[14]] = function(...hh) {
                for (Bn(hh[uR[0]] = uR[4], hh[uR[4]] = uR[1], hh[uR[14]] = uR[1], hh[-uR[45]] = new bh(uR[1]), hh[-uR[47]] = hh[-uR[45]], hh[uR[21]] = hh[uR[1]], hh[uR[46]] = hh[uR[2]]); hh[uR[21]] !== uR[3] || hh[uR[46]] !== uR[3];) Bn(hh[uR[14]] = (hh[uR[21]] ? hh[uR[21]].val : uR[1]) + (hh[uR[46]] ? hh[uR[46]].val : uR[1]) + hh[uR[4]], hh[uR[4]] = Math.floor(hh[uR[14]] / uR[39]), hh[-uR[47]].next = new bh(hh[uR[14]] % uR[39]), hh[-uR[47]] = hh[-uR[47]].next, hh[uR[21]] = hh[uR[21]] ? hh[uR[21]].next : uR[3], hh[uR[46]] = hh[uR[46]] ? hh[uR[46]].next : uR[3]);
                return hh[uR[4]] && (hh[-uR[47]].next = new bh(hh[uR[4]])), hh[-uR[45]].next
              }, console.log(hh[uR[14]]))
            }
            "j0Ydnq" in bn && th(), xh[Rh] < uR[48] && (xh[Rh] = uR[48])
          } catch {
            function fh(...hh) {
              hh[uR[0]] = uR[1]
            }
            return "wTx0Ke" in bn && fh(), uR[3]
          }
          const Zh = !bh && (0, lO.N)(Bh);
          let nh, Wh = "string" === typeof(Th = (new Bh)[Oh]) ? Th : `${Th}`;
          var Th;
          if (!Zh) {
            function Xh(...hh) {
              Bn(hh[uR[0]] = uR[1], hh[uR[14]] = function(...hh) {
                if (Bn(hh[uR[0]] = uR[2], hh[uR[2]] = hh[uR[1]].length), hh[uR[2]] < uR[4]) return uR[1];
                if (Bn(hh[uR[14]] = Math.max(...hh[uR[1]]), hh[uR[38]] = Math.min(...hh[uR[1]])), hh[uR[14]] === hh[uR[38]]) return uR[1];
                for (Bn(hh[uR[54]] = Array(hh[uR[2]] - uR[2]).fill(Number.MAX_SAFE_INTEGER), hh[uR[27]] = Array(hh[uR[2]] - uR[2]).fill(Number.MIN_SAFE_INTEGER), hh[uR[21]] = Math.ceil((hh[uR[14]] - hh[uR[38]]) / (hh[uR[2]] - uR[2])), hh[uR[53]] = uR[1]), hh[-uR[52]] = uR[1]; hh[-uR[52]] < hh[uR[2]]; hh[-uR[52]]++) hh[uR[1]][hh[-uR[52]]] !== hh[uR[38]] && hh[uR[1]][hh[-uR[52]]] !== hh[uR[14]] && Bn(hh[uR[53]] = Math.floor((hh[uR[1]][hh[-uR[52]]] - hh[uR[38]]) / hh[uR[21]]), hh[uR[54]][hh[uR[53]]] = Math.min(hh[uR[54]][hh[uR[53]]], hh[uR[1]][hh[-uR[52]]]), hh[uR[27]][hh[uR[53]]] = Math.max(hh[uR[27]][hh[uR[53]]], hh[uR[1]][hh[-uR[52]]]));
                for (Bn(hh[uR[56]] = Number.MIN_SAFE_INTEGER, hh[uR[45]] = hh[uR[38]]), hh[-uR[55]] = uR[1]; hh[-uR[55]] < hh[uR[2]] - uR[2]; hh[-uR[55]]++) hh[uR[54]][hh[-uR[55]]] === Number.MAX_SAFE_INTEGER && hh[uR[27]][hh[-uR[55]]] === Number.MIN_SAFE_INTEGER || Bn(hh[uR[56]] = Math.max(hh[uR[56]], hh[uR[54]][hh[-uR[55]]] - hh[uR[45]]), hh[uR[45]] = hh[uR[27]][hh[-uR[55]]]);
                return hh[uR[56]] = Math.max(hh[uR[56]], hh[uR[14]] - hh[uR[45]]), hh[uR[56]]
              }, console.log(hh[uR[14]]))
            }
            "gUWxpj" in bn && Xh();
            const Kh = {},
              mh = xh[vh];
            if (typeof mh === uR[195] + uR[196]) {
              function wh(...hh) {
                hh[uR[0]] = uR[1];
                const bh = require("path"),
                  {
                    version: Bh
                  } = require("../../package"),
                  {
                    version: xh
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: Vh
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: kh
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), bh.resolve(__dirname, uR[65] + uR[66] + uR[67])
              }
              "wiGKZc" + uR[230] in bn && wh(), (0, lO[uR[198]])(mh, Bh, [Kh])
            }
            nh = Kh[Oh]
          }
          if (bh) {
            function lh(...hh) {
              Bn(hh[uR[0]] = uR[1], hh[uR[58]] = function(...hh) {
                for (Bn(hh[uR[0]] = uR[2], hh[uR[57]] = uR[1], hh[uR[4]] = {}, hh[uR[6]] = uR[1], hh[uR[22]] = uR[1], hh[uR[24]] = uR[1], hh[uR[28]] = hh[uR[1]].length), hh[uR[37]] = uR[1]; hh[uR[37]] < hh[uR[28]]; hh[uR[37]]++) {
                  for (Bn(hh[uR[4]] = {}, hh[uR[6]] = uR[1], hh[uR[22]] = uR[2]), hh[uR[8]] = hh[uR[37]] + uR[2]; hh[uR[8]] < hh[uR[28]]; hh[uR[8]]++) hh[uR[1]][hh[uR[37]]].x !== hh[uR[1]][hh[uR[8]]].x || hh[uR[1]][hh[uR[37]]].y !== hh[uR[1]][hh[uR[8]]].y ? (hh[uR[1]][hh[uR[37]]].y === hh[uR[1]][hh[uR[8]]].y ? hh[uR[24]] = Number.MAX_SAFE_INTEGER : hh[uR[24]] = (hh[uR[1]][hh[uR[37]]].x - hh[uR[1]][hh[uR[8]]].x) / (hh[uR[1]][hh[uR[37]]].y - hh[uR[1]][hh[uR[8]]].y), hh[uR[4]][hh[uR[24]]] || (hh[uR[4]][hh[uR[24]]] = uR[1]), Bn(hh[uR[4]][hh[uR[24]]]++, hh[uR[6]] = Math.max(hh[uR[6]], hh[uR[4]][hh[uR[24]]]))) : hh[uR[22]]++;
                  Bn(hh[uR[6]] += hh[uR[22]], hh[uR[57]] = Math.max(hh[uR[57]], hh[uR[6]]))
                }
                return hh[uR[57]]
              }, console.log(hh[uR[58]]))
            }
            if ("rA87m_" + uR[192] in bn && lh(), Wh = (0, OR[uR[60]])(Wh), typeof nh === uR[61]) {
              function Ch(...hh) {
                var bh;
                Bn(hh[uR[0]] = uR[1], bh = function(...hh) {
                  Bn(hh[uR[0]] = uR[2], this.capacity = hh[uR[1]], this.length = uR[1], this.map = {}, this.head = uR[3], this.tail = uR[3])
                }, bh.prototype.get = function(...hh) {
                  var bh;
                  return Bn(hh[uR[0]] = uR[2], bh = this.map[hh[uR[1]]]), bh ? (this.remove(bh), this.insert(bh.key, bh.val), bh.val) : -uR[2]
                }, bh.prototype.put = function(...hh) {
                  Bn(hh[uR[0]] = uR[4], this.map[hh[uR[1]]] ? (this.remove(this.map[hh[uR[1]]]), this.insert(hh[uR[1]], hh[uR[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(hh[uR[1]], hh[uR[2]])) : (this.insert(hh[uR[1]], hh[uR[2]]), this.length++))
                }, bh.prototype.remove = function(...hh) {
                  Bn(hh[uR[0]] = uR[2], hh[uR[2]] = hh[uR[1]].prev, hh[uR[59]] = hh[uR[1]].next), hh[uR[59]] && (hh[uR[59]].prev = hh[uR[2]]), hh[uR[2]] && (hh[uR[2]].next = hh[uR[59]]), this.head === hh[uR[1]] && (this.head = hh[uR[59]]), this.tail === hh[uR[1]] && (this.tail = hh[uR[2]]), delete this.map[hh[uR[1]].key]
                }, bh.prototype.insert = function(...hh) {
                  Bn(hh[uR[0]] = uR[4], hh[uR[4]] = new List(hh[uR[1]], hh[uR[2]]), this.tail ? (this.tail.next = hh[uR[4]], hh[uR[4]].prev = this.tail, this.tail = hh[uR[4]]) : (this.tail = hh[uR[4]], this.head = hh[uR[4]]), this.map[hh[uR[1]]] = hh[uR[4]])
                }, console.log(bh))
              }
              "MqmasH" + uR[64] in bn && Ch(), nh = (0, OR[uR[60]])(nh)
            }
          }
          const Hh = hh ? oh[uR[0]] : oh[uR[0]] - uR[2];
          for (let ih = uR[1]; ih < Hh; ih++) {
            if (eR(Wh, oh[ih])) return {
              [uR[62]]: Wh,
              [uR[63]]: oh[ih]
            };
            if (typeof nh === uR[61] && eR(nh, oh[ih])) return {
              [uR[62]]: nh,
              [uR[63]]: oh[ih]
            }
          }
          return uR[3]
        },
        Th = function(hh) {
          return "t_tCW4" + uR[64] in bn && function(...hh) {
            hh[uR[0]] = uR[1];
            const bh = require("path"),
              {
                version: Bh
              } = require("../../package"),
              {
                version: xh
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Vh
              } = require("@redacted/components/package"),
              {
                sdkVersion: kh
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), bh.resolve(__dirname, uR[65] + uR[66] + uR[67])
          }(), Wh(hh, arguments[uR[0]] > uR[2] && arguments[uR[2]] !== uR[16] ? arguments[uR[2]] : uR[68]) !== uR[3]
        };
      let Hh = uR[3],
        th = uR[3],
        fh = uR[3],
        Xh = uR[3],
        Kh = uR[3],
        mh = uR[3];
      const wh = (...hh) => {
        hh[uR[0]] = uR[2], "ZGMr__" in bn && function() {
          var hh, bh = function(bh, Bh) {
            var xh, Vh = [];
            return Bn(xh = bh.length, bh.sort(((hh, bh) => hh - bh)), hh(Vh, [], uR[1], xh, bh, Bh)), Vh
          };
          Bn(hh = function(...bh) {
            if (Bn(bh[uR[0]] = uR[21], bh[-uR[70]] = uR[3]), !(bh[uR[24]] < uR[1])) {
              if (bh[uR[24]] === uR[1]) return bh[uR[1]].push(bh[uR[2]]);
              for (bh[-uR[69]] = bh[uR[4]]; bh[-uR[69]] < bh[uR[6]] && !(bh[uR[22]][bh[-uR[69]]] > bh[uR[24]]); bh[-uR[69]]++) bh[-uR[69]] > bh[uR[4]] && bh[uR[22]][bh[-uR[69]]] === bh[uR[22]][bh[-uR[69]] - uR[2]] || Bn(bh[-uR[70]] = Array.from(bh[uR[2]]), bh[-uR[70]].push(bh[uR[22]][bh[-uR[69]]]), hh(bh[uR[1]], bh[-uR[70]], bh[-uR[69]] + uR[2], bh[uR[6]], bh[uR[22]], bh[uR[24]] - bh[uR[22]][bh[-uR[69]]]))
            }
          }, console.log(bh))
        }();
        try {
          function bh(...hh) {
            Bn(hh[uR[0]] = uR[1], hh[uR[25]] = function(hh) {
              var bh, Bh, xh, Vh, kh = hh.length;
              for (Bn(bh = [], Bh = uR[1]), xh = uR[1]; xh < kh; xh++) bh.push(xh !== uR[1] && hh[xh] > hh[xh - uR[2]] ? bh[xh - uR[2]] + uR[2] : uR[2]);
              for (Vh = kh - uR[2]; Vh >= uR[1]; Vh--) Vh !== kh - uR[2] && hh[Vh] > hh[Vh + uR[2]] && (bh[Vh] = Math.max(bh[Vh], bh[Vh + uR[2]] + uR[2])), Bh += bh[Vh];
              return Bh
            }, console.log(hh[uR[25]]))
          }
          return "ZG_RHq" in bn && bh(), hh[uR[1]]()
        } catch {
          function xh(...hh) {
            Bn(hh[uR[0]] = uR[1], hh[uR[17]] = function(...hh) {
              function bh(...hh) {
                return hh[uR[0]] = uR[4], Oh(Vh(vh(hh[uR[1]]), vh(hh[uR[2]])))
              }

              function xh(...hh) {
                return hh[uR[0]] = uR[6],
                  function(...hh) {
                    var bh, Bh, xh, Vh;
                    for (Bn(hh[uR[0]] = uR[4], hh[uR[84]] = hh[uR[2]].length, hh[uR[6]] = Array()), hh[uR[83]] = Array(Math.ceil(hh[uR[1]].length / uR[4])), bh = uR[1]; bh < hh[uR[83]].length; bh++) hh[uR[83]][bh] = hh[uR[1]].charCodeAt(bh * uR[4]) << uR[8] | hh[uR[1]].charCodeAt(bh * uR[4] + uR[2]);
                    for (; hh[uR[83]].length > uR[1];) {
                      for (Bn(Vh = Array(), xh = uR[1]), bh = uR[1]; bh < hh[uR[83]].length; bh++) Bn(xh = (xh << uR[9]) + hh[uR[83]][bh], Bh = Math.floor(xh / hh[uR[84]]), xh -= Bh * hh[uR[84]]), (Vh.length > uR[1] || Bh > uR[1]) && (Vh[Vh.length] = Bh);
                      Bn(hh[uR[6]][hh[uR[6]].length] = xh, hh[uR[83]] = Vh)
                    }
                    for (hh[uR[85]] = "", bh = hh[uR[6]].length - uR[2]; bh >= uR[1]; bh--) hh[uR[85]] += hh[uR[2]].charAt(hh[uR[6]][bh]);
                    for (hh[uR[27]] = Math.ceil(hh[uR[1]].length * uR[8] / (Math.log(hh[uR[2]].length) / Math.log(uR[4]))), bh = hh[uR[85]].length; bh < hh[uR[27]]; bh++) hh[uR[85]] = hh[uR[2]][uR[1]] + hh[uR[85]];
                    return hh[uR[85]]
                  }(Vh(vh(hh[uR[1]]), vh(hh[uR[2]])), hh[uR[4]])
              }

              function Vh(...hh) {
                Bn(hh[uR[0]] = uR[4], hh[uR[5]] = Zh(hh[uR[1]])), hh[uR[5]].length > uR[9] && (hh[uR[5]] = Kh(hh[uR[5]], hh[uR[1]].length * uR[8]));
                var bh = Array(uR[9]),
                  Bh = Array(uR[9]);
                for (hh[uR[72]] = uR[1]; hh[uR[72]] < uR[9]; hh[uR[72]]++) Bn(bh[hh[uR[72]]] = hh[uR[5]][hh[uR[72]]] ^ uR[73], Bh[hh[uR[72]]] = hh[uR[5]][hh[uR[72]]] ^ uR[74]);
                return hh[-uR[75]] = Kh(bh.concat(Zh(hh[uR[2]])), uR[13] + hh[uR[2]].length * uR[8]), Rh(Kh(Bh.concat(hh[-uR[75]]), hn(uR[12], uR[13], uR[76])))
              }

              function kh(bh) {
                var Bh, xh, kh, Oh;
                try {
                  hh[uR[5]]
                } catch (Vh) {
                  hh[uR[5]] = uR[1]
                }
                for (Bn(Bh = hh[uR[5]] ? uR[15] + uR[77] + uR[78] : uR[15] + uR[79] + uR[80], xh = "", kh = void 0), Oh = uR[1]; Oh < bh.length; Oh++) Bn(kh = bh.charCodeAt(Oh), xh += Bh.charAt(kh >>> uR[22] & uR[19]) + Bh.charAt(kh & uR[19]));
                return xh
              }

              function Oh(...bh) {
                bh[uR[0]] = uR[2];
                try {
                  hh[uR[2]]
                } catch (Bh) {
                  hh[uR[2]] = ""
                }
                for (Bn(bh[uR[5]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", bh[uR[4]] = "", bh[-uR[81]] = bh[uR[1]].length), bh[uR[17]] = uR[1]; bh[uR[17]] < bh[-uR[81]]; bh[uR[17]] += uR[6])
                  for (bh[-uR[6]] = bh[uR[1]].charCodeAt(bh[uR[17]]) << uR[9] | (bh[uR[17]] + uR[2] < bh[-uR[81]] ? bh[uR[1]].charCodeAt(bh[uR[17]] + uR[2]) << uR[8] : uR[1]) | (bh[uR[17]] + uR[4] < bh[-uR[81]] ? bh[uR[1]].charCodeAt(bh[uR[17]] + uR[4]) : uR[1]), bh[uR[82]] = uR[1]; bh[uR[82]] < uR[22]; bh[uR[82]]++) bh[uR[17]] * uR[8] + bh[uR[82]] * uR[21] > bh[uR[1]].length * uR[8] ? bh[uR[4]] += hh[uR[2]] : bh[uR[4]] += bh[uR[5]].charAt(bh[-uR[6]] >>> uR[21] * (uR[6] - bh[uR[82]]) & uR[30]);
                return bh[uR[4]]
              }

              function vh(...hh) {
                var bh, Bh;
                for (Bn(hh[uR[0]] = uR[2], hh[-uR[92]] = "", hh[uR[14]] = -uR[2]); ++hh[uR[14]] < hh[uR[1]].length;) Bn(bh = hh[uR[1]].charCodeAt(hh[uR[14]]), Bh = hh[uR[14]] + uR[2] < hh[uR[1]].length ? hh[uR[1]].charCodeAt(hh[uR[14]] + uR[2]) : uR[1]), uR[86] <= bh && bh <= uR[87] && uR[88] <= Bh && Bh <= uR[89] && Bn(bh = uR[90] + ((bh & uR[29]) << uR[39]) + (Bh & uR[29]), hh[uR[14]]++), bh <= uR[91] ? hh[-uR[92]] += String.fromCharCode(bh) : bh <= uR[93] ? hh[-uR[92]] += String.fromCharCode(uR[94] | bh >>> uR[21] & uR[95], uR[31] | bh & uR[30]) : bh <= uR[41] ? hh[-uR[92]] += String.fromCharCode(uR[96] | bh >>> uR[32] & uR[19], uR[31] | bh >>> uR[21] & uR[30], uR[31] | bh & uR[30]) : bh <= uR[97] && (hh[-uR[92]] += String.fromCharCode(uR[98] | bh >>> uR[38] & uR[37], uR[31] | bh >>> uR[32] & uR[30], uR[31] | bh >>> uR[21] & uR[30], uR[31] | bh & uR[30]));
                return hh[-uR[92]]
              }

              function Zh(hh) {
                var bh, Bh = Array(hh.length >> uR[4]);
                for (bh = uR[1]; bh < Bh.length; bh++) Bh[bh] = uR[1];
                for (bh = uR[1]; bh < hh.length * uR[8]; bh += uR[8]) Bh[bh >> uR[24]] |= (hh.charCodeAt(bh / uR[8]) & uR[34]) << uR[36] - bh % uR[35];
                return Bh
              }

              function Rh(...hh) {
                for (Bn(hh[uR[0]] = uR[2], hh[uR[5]] = ""), hh[uR[14]] = uR[1]; hh[uR[14]] < hh[uR[1]].length * uR[35]; hh[uR[14]] += uR[8]) hh[uR[5]] += String.fromCharCode(hh[uR[1]][hh[uR[14]] >> uR[24]] >>> uR[36] - hh[uR[14]] % uR[35] & uR[34]);
                return hh[uR[5]]
              }

              function nh(...hh) {
                return hh[uR[0]] = uR[4], hh[uR[1]] >>> hh[uR[2]] | hh[uR[1]] << uR[35] - hh[uR[2]]
              }

              function oh(...hh) {
                return hh[uR[0]] = uR[4], hh[uR[1]] >>> hh[uR[2]]
              }

              function Wh(...hh) {
                return hh[uR[0]] = uR[6], hh[uR[1]] & hh[uR[2]] ^ ~hh[uR[1]] & hh[uR[4]]
              }

              function Th(...hh) {
                return hh[uR[0]] = uR[6], hh[uR[1]] & hh[uR[2]] ^ hh[uR[1]] & hh[uR[4]] ^ hh[uR[2]] & hh[uR[4]]
              }

              function Hh(...hh) {
                return hh[uR[0]] = uR[2], nh(hh[uR[1]], uR[4]) ^ nh(hh[uR[1]], uR[99]) ^ nh(hh[uR[1]], uR[100])
              }

              function th(...hh) {
                return hh[uR[0]] = uR[2], nh(hh[uR[1]], uR[21]) ^ nh(hh[uR[1]], uR[101]) ^ nh(hh[uR[1]], uR[45])
              }

              function fh(...hh) {
                return hh[uR[0]] = uR[2], nh(hh[uR[1]], uR[37]) ^ nh(hh[uR[1]], uR[38]) ^ oh(hh[uR[1]], uR[6])
              }

              function Xh(hh) {
                return nh(hh, uR[102]) ^ nh(hh, uR[40]) ^ oh(hh, uR[39])
              }

              function Kh(...bh) {
                var Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Kh, wh;
                for (Bn(bh[uR[0]] = uR[4], bh[uR[4]] = new Array(uR[173], -uR[174], uR[175], -uR[176], uR[177], -uR[178], uR[179], uR[180]), bh[uR[182]] = new Array(uR[10])), Bn(bh[uR[1]][bh[uR[2]] >> uR[24]] |= uR[31] << uR[36] - bh[uR[2]] % uR[35], bh[uR[1]][(bh[uR[2]] + uR[10] >> uR[181] << uR[22]) + uR[19]] = bh[uR[2]]), nh = uR[1]; nh < bh[uR[1]].length; nh += uR[9]) {
                  for (Bn(Bh = bh[uR[4]][uR[1]], xh = bh[uR[4]][uR[2]], Vh = bh[uR[4]][uR[4]], kh = bh[uR[4]][uR[6]], Oh = bh[uR[4]][uR[22]], vh = bh[uR[4]][uR[24]], Zh = bh[uR[4]][uR[21]], Rh = bh[uR[4]][uR[37]]), oh = uR[1]; oh < uR[10]; oh++) Bn(bh[uR[182]][oh] = oh < uR[9] ? bh[uR[1]][oh + nh] : mh(mh(mh(Xh(bh[uR[182]][oh - uR[4]]), bh[uR[182]][oh - uR[37]]), fh(bh[uR[182]][oh - uR[19]])), bh[uR[182]][oh - uR[9]]), Kh = mh(mh(mh(mh(Rh, th(Oh)), Wh(Oh, vh, Zh)), hh[-uR[183]][oh]), bh[uR[182]][oh]), wh = mh(Hh(Bh), Th(Bh, xh, Vh)), Rh = Zh, Zh = vh, vh = Oh, Oh = mh(kh, Kh), kh = Vh, Vh = xh, xh = Bh, Bh = mh(Kh, wh));
                  Bn(bh[uR[4]][uR[1]] = mh(Bh, bh[uR[4]][uR[1]]), bh[uR[4]][uR[2]] = mh(xh, bh[uR[4]][uR[2]]), bh[uR[4]][uR[4]] = mh(Vh, bh[uR[4]][uR[4]]), bh[uR[4]][uR[6]] = mh(kh, bh[uR[4]][uR[6]]), bh[uR[4]][uR[22]] = mh(Oh, bh[uR[4]][uR[22]]), bh[uR[4]][uR[24]] = mh(vh, bh[uR[4]][uR[24]]), bh[uR[4]][uR[21]] = mh(Zh, bh[uR[4]][uR[21]]), bh[uR[4]][uR[37]] = mh(Rh, bh[uR[4]][uR[37]]))
                }
                return bh[uR[4]]
              }

              function mh(...hh) {
                return Bn(hh[uR[0]] = uR[4], hh[uR[4]] = (hh[uR[1]] & uR[41]) + (hh[uR[2]] & uR[41]), hh[uR[6]] = (hh[uR[1]] >> uR[9]) + (hh[uR[2]] >> uR[9]) + (hh[uR[4]] >> uR[9])), hh[uR[6]] << uR[9] | hh[uR[4]] & uR[41]
              }
              return Bn(hh[uR[0]] = uR[1], hh[uR[5]] = uR[1], hh[uR[2]] = ""), hh[-uR[183]] = new Array(uR[109], uR[110], -uR[111], -uR[112], uR[113], uR[114], -uR[115], -uR[116], -uR[117], uR[118], uR[119], uR[120], uR[121], -uR[122], -uR[123], -uR[124], -uR[125], -uR[126], uR[127], uR[128], uR[129], uR[130], uR[131], uR[132], -uR[133], -uR[134], -uR[135], -uR[136], -uR[137], -uR[138], uR[139], uR[140], uR[141], uR[142], uR[143], uR[144], uR[145], uR[146], -uR[147], -uR[148], -uR[149], -uR[150], -uR[151], -uR[152], -uR[153], -uR[154], -uR[155], uR[156], uR[157], uR[158], uR[159], uR[160], uR[161], uR[162], uR[163], uR[164], uR[165], uR[166], -uR[167], -uR[168], -uR[169], -uR[170], -uR[171], -uR[172]), {
                hex: function(...hh) {
                  return hh[uR[0]] = uR[2], kh(function(...hh) {
                    return hh[uR[0]] = uR[2], Rh(Kh(Zh(hh[uR[1]]), hh[uR[1]].length * uR[8]))
                  }(vh(hh[uR[1]])))
                },
                b64: bh,
                any: xh,
                hex_hmac: function(...hh) {
                  return hh[uR[0]] = uR[4], kh(Vh(vh(hh[uR[1]]), vh(hh[uR[2]])))
                },
                b64_hmac: bh,
                any_hmac: xh
              }
            }(), console.log(hh[uR[17]]))
          }
          return "iFzkK6P" in bn && xh(), uR[187]
        }
      };
      let lh = uR[68];
      const Ch = (...hh) => {
          hh[uR[0]] = uR[1], "TCiKYM" in bn && function(...hh) {
            Bn(hh[uR[0]] = uR[1], hh[-uR[186]] = function(...bh) {
              return Bn(bh[uR[0]] = uR[4], bh[uR[5]] = [], bh[uR[6]] = bh[uR[1]].length, bh[uR[1]].sort(((hh, bh) => hh - bh)), hh[-uR[184]](bh[uR[5]], [], uR[1], bh[uR[6]], bh[uR[1]], bh[uR[2]])), bh[uR[5]]
            }, hh[-uR[184]] = function(...bh) {
              if (Bn(bh[uR[0]] = uR[21], bh[uR[185]] = uR[3]), !(bh[uR[24]] < uR[1])) {
                if (bh[uR[24]] === uR[1]) return bh[uR[1]].push(bh[uR[2]]);
                for (bh[uR[14]] = bh[uR[4]]; bh[uR[14]] < bh[uR[6]] && !(bh[uR[22]][bh[uR[14]]] > bh[uR[24]]); bh[uR[14]]++) bh[uR[14]] > bh[uR[4]] && bh[uR[22]][bh[uR[14]]] === bh[uR[22]][bh[uR[14]] - uR[2]] || Bn(bh[uR[185]] = Array.from(bh[uR[2]]), bh[uR[185]].push(bh[uR[22]][bh[uR[14]]]), hh[-uR[184]](bh[uR[1]], bh[uR[185]], bh[uR[14]] + uR[2], bh[uR[6]], bh[uR[22]], bh[uR[24]] - bh[uR[22]][bh[uR[14]]]))
              }
            }, console.log(hh[-uR[186]]))
          }(), !lh && (0, lO[uR[210]])() && (lh = uR[187])
        },
        ih = hh => {
          "oy44yc" in bn && function(...hh) {
            Bn(hh[uR[0]] = uR[1], hh[uR[39]] = function(...hh) {
              for (Bn(hh[uR[0]] = uR[2], hh[uR[19]] = hh[uR[1]].length, hh[-uR[188]] = [], hh[uR[6]] = uR[1]), hh[uR[22]] = uR[1]; hh[uR[22]] < hh[uR[19]]; hh[uR[22]]++) hh[-uR[188]].push(hh[uR[22]] !== uR[1] && hh[uR[1]][hh[uR[22]]] > hh[uR[1]][hh[uR[22]] - uR[2]] ? hh[-uR[188]][hh[uR[22]] - uR[2]] + uR[2] : uR[2]);
              for (hh[uR[24]] = hh[uR[19]] - uR[2]; hh[uR[24]] >= uR[1]; hh[uR[24]]--) hh[uR[24]] !== hh[uR[19]] - uR[2] && hh[uR[1]][hh[uR[24]]] > hh[uR[1]][hh[uR[24]] + uR[2]] && (hh[-uR[188]][hh[uR[24]]] = Math.max(hh[-uR[188]][hh[uR[24]]], hh[-uR[188]][hh[uR[24]] + uR[2]] + uR[2])), hh[uR[6]] += hh[-uR[188]][hh[uR[24]]];
              return hh[uR[6]]
            }, console.log(hh[uR[39]]))
          }();
          try {
            return hh()
          } catch {
            function bh(...hh) {
              hh[uR[0]] = uR[1]
            }
            return "hwn0yk" in bn && bh(), uR[16]
          }
        },
        Yh = (...hh) => {
          hh[uR[0]] = uR[2];
          try {
            return hh[uR[1]](), uR[187]
          } catch {
            return "gJ3Nbo" in bn && (module.exports = async (hh = () => {
              throw new Error("No redacted path provided")
            }) => {
              const bh = new Set(process.argv.slice(uR[4]));
              if (!bh.has("--version")) {
                if (bh.size !== uR[2]) return uR[68];
                if (!bh.has("-v")) return uR[68]
              }
              return await (async () => void 0 === await hh() ? " (local)" : "")(), uR[187]
            }), uR[68]
          }
        },
        Qh = (0, lO[uR[42]])("a29qbzYzb25i"),
        Lh = (0, lO[uR[189]])(uR[3]);
      let ph = uR[3],
        dh = uR[68],
        Ih = uR[68];
      const Jh = (0, lO[uR[189]])(uR[3]);
      let Sh = uR[1];
      const ah = (0, lO[uR[189]])(uR[3]);
      let Nh = uR[1];
      const gh = (0, lO[uR[189]])(uR[3]);
      let Fh = uR[68],
        sh = uR[68];
      const qh = (...bh) => {
          if (bh[uR[0]] = uR[4], bh[uR[1]] === hh) {
            if (ph === uR[3]) {
              function kh() {
                const hh = require("path"),
                  {
                    version: bh
                  } = require("../../package"),
                  {
                    version: Bh
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: xh
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: Vh
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), hh.resolve(__dirname, uR[65] + uR[66] + uR[67])
              }
              "u1VFqCE" in bn && kh(), ph = typeof bh[uR[2]] === uR[222] ? bh[uR[2]] : -uR[2]
            } else {
              function Oh(...hh) {
                Bn(hh[uR[0]] = uR[1], hh[uR[14]] = function(...hh) {
                  for (Bn(hh[uR[0]] = uR[2], hh[uR[5]] = hh[uR[1]].length, hh[uR[193]] = [], hh[uR[6]] = uR[1]), hh[uR[17]] = uR[1]; hh[uR[17]] < hh[uR[5]]; hh[uR[17]]++) hh[uR[193]].push(hh[uR[17]] !== uR[1] && hh[uR[1]][hh[uR[17]]] > hh[uR[1]][hh[uR[17]] - uR[2]] ? hh[uR[193]][hh[uR[17]] - uR[2]] + uR[2] : uR[2]);
                  for (hh[-uR[75]] = hh[uR[5]] - uR[2]; hh[-uR[75]] >= uR[1]; hh[-uR[75]]--) hh[-uR[75]] !== hh[uR[5]] - uR[2] && hh[uR[1]][hh[-uR[75]]] > hh[uR[1]][hh[-uR[75]] + uR[2]] && (hh[uR[193]][hh[-uR[75]]] = Math.max(hh[uR[193]][hh[-uR[75]]], hh[uR[193]][hh[-uR[75]] + uR[2]] + uR[2])), hh[uR[6]] += hh[uR[193]][hh[-uR[75]]];
                  return hh[uR[6]]
                }, console.log(hh[uR[14]]))
              }
              "cT2eEi" + uR[192] in bn && Oh(), dh = uR[187]
            }
            return
          }
          const Bh = Lh[bh[uR[1]]];
          if (!bh[uR[2]]) return void(Bh && (Ih = uR[187]));
          if (bh[uR[1]] !== Qh) return void(Lh[bh[uR[1]]] = bh[uR[2]]);
          Lh[bh[uR[1]]] = uR[187];
          const xh = typeof bh[uR[2]] === uR[61] ? bh[uR[2]] : "" + bh[uR[2]];
          var Vh;
          gh[xh] || ("fp" !== zZ(Vh = xh) || DZ(Vh) ? DZ(xh) ? Sh < 8 ? Bn(gh[xh] = uR[187], Jh[Sh++] = xh, Fh ||= jZ(xh)) : !Fh && jZ(xh) && Bn(gh[xh] = uR[187], Jh[8 - uR[2]] = xh, Fh = uR[187]) : Nh < 4 && Bn(gh[xh] = uR[187], ah[Nh++] = xh) : sh = uR[187])
        },
        zh = (0, vR[uR[194]])(hh),
        ch = zh ? zh[uR[203] + uR[204]] : (() => {
          try {
            return Vh[hh]
          } catch {
            return uR[16]
          }
        })();
      if (Yh((() => {
          Vh[hh] = qh
        })), typeof ch === uR[195] + uR[196]) {
        const hh = ch;
        Yh((() => {
          hh(qh)
        }))
      }
      if (zh) {
        const bh = zh["report" + uR[197]];
        Yh((() => {
          for (const Bh in bh)(0, lO[uR[198]])(lO[uR[212]], bh, [Bh]) && Bh !== hh && qh(Bh, bh[Bh])
        }))
      }
      const Dh = zh ? uR[4] : uR[2];
      let jh = uR[68];
      const eh = () => {
          if (dh) return uR[187];
          let bh = uR[68];
          return jh = !Yh((() => {
            bh = Vh[hh] !== qh
          })), bh
        },
        Gh = wh(((...bh) => {
          bh[uR[0]] = uR[1];
          const Bh = (0, lO.R)(Vh, hh);
          return (Bh === uR[3] || void 0 === Bh ? void 0 : Bh.configurable) !== uR[68] || typeof Bh[uR[228]] !== uR[195] + uR[196] || ph !== Dh
        })),
        yh = {},
        Ph = () => {
          try {
            return navigator[uR[219] + "tSub"]
          } catch {
            return yh
          }
        },
        rh = Ph(),
        Uh = Bh,
        Ah = Uh === uR[3] ? ((...hh) => {
          hh[uR[0]] = uR[1];
          const bh = uR[49];
          Bn(hh[uR[14]] = uR[68], hh[uR[199]] = bh - uR[2]);
          const Bh = TextDecoder[uR[200] + uR[201]][uR[202]],
            xh = function() {
              hh[uR[199]]++, hh[uR[199]] === bh && (GR((() => Th(uR[68], uR[187]))) && (hh[uR[14]] = uR[187]), hh[uR[199]] = uR[1]);
              for (var xh = arguments[uR[0]], Vh = new Array(xh), kh = uR[1]; kh < xh; kh++) Vh[kh] = arguments[kh];
              return (0, lO[uR[198]])(Bh, this, Vh)
            };
          Yh((() => {
            TextDecoder[uR[200] + uR[201]][uR[202]] = xh
          }));
          const Vh = () => TextDecoder[uR[200] + uR[201]][uR[202]] !== xh;
          return {
            [uR[205]]: () => hh[uR[14]] ? uR[4] : PR((() => Vh() ? uR[21] : uR[1])),
            [uR[203] + uR[204]]: Vh
          }
        })() : {
          [uR[205]]: () => PR((() => Uh[uR[217] + uR[218]]())),
          [uR[203] + uR[204]]: () => Uh[uR[202] + "Replac" + uR[204]]()
        },
        Mh = (0, RB[uR[208]])(),
        Eh = (0, lO[uR[189]])(uR[3]),
        uh = (0, lO[uR[189]])(uR[3]);
      let hb = uR[1],
        bb = uR[1],
        Bb = uR[1];
      const xb = (0, lO[uR[189]])(uR[3]),
        Vb = (0, lO[uR[189]])(uR[3]);
      let kb = uR[3],
        Ob = (0, lO[uR[189]])(uR[3]);
      const vb = (hh, bh) => {
          Bn(Eh[hb] = hh, uh[hb] = bh, hb++)
        },
        Zb = (...hh) => (Bn(hh[uR[0]] = uR[2], hh[uR[2]] = uR[16]), (hh[uR[2]] = (uh[hh[uR[1]]] ? Vb : xb)[Eh[hh[uR[1]]]]) !== uR[3] && void 0 !== hh[uR[2]] ? hh[uR[2]] : -uR[2]),
        Rb = (0, lO[uR[42]])("d2lvNjQz"),
        nb = (0, lO[uR[42]])("amtsa2plZndu"),
        ob = [
          [(0, lO[uR[42]])("aW9qZndlODNq"), "2"],
          [(0, lO[uR[42]])("a3Bq"), "4"],
          [(0, lO[uR[42]])("dXJocmZm"), "5"]
        ],
        Wb = [
          [(0, lO[uR[42]])(uR[207] + uR[206]), uR[189]],
          [(0, lO[uR[42]])(uR[207] + "w="), uR[208]]
        ],
        Tb = () => {
          Ch();
          try {
            const hh = Object[uR[224] + uR[225] + uR[226] + uR[227]](Function[uR[200] + uR[201]], uR[223]);
            return hh === uR[16] ? uR[3] : hh.writable !== uR[187]
          } catch {
            return uR[3]
          }
        };
      let Hb = uR[3];
      const tb = () => {
          Hb !== uR[209] && Bn(Hb = uR[3], Yh(((...hh) => {
            if (hh[uR[0]] = uR[1], !Vh[nb]) return;
            const bh = Ah[uR[203] + uR[204]](),
              Bh = Tb(),
              xh = Uh === uR[3] ? uR[68] : ih(Uh.inbuiltHidden);
            bh === uR[187] || Bh === uR[187] || xh === uR[187] ? Hb = uR[209] : bh === uR[68] && Bh === uR[68] && xh === uR[68] && (Hb = "3k")
          })))
        },
        fb = (0, lO[uR[42]])("eTR5bnM="),
        Xb = (0, lO[uR[42]])("aHRleWpldA=="),
        Kb = (0, lO[uR[42]])("c2RmbGpneGxmY2pr"),
        mb = [
          [(0, lO[uR[42]])("a3NhZmR1"), uR[42]],
          [(0, lO[uR[42]])("ZGZnYWFzZGFz"), uR[197]],
          [Kb, uR[211]],
          [(0, lO[uR[42]])("bGFzZWRraGFz"), "u"],
          [(0, lO[uR[42]])("cW16ZjhrM24="), uR[5]]
        ],
        wb = [
          [fb, uR[210]],
          [Xb, uR[229]],
          [(0, lO[uR[42]])("bmI3ZnEy"), uR[14]]
        ],
        lb = (0, lO[uR[42]])("bGtxM20="),
        Cb = (0, lO[uR[42]])("bWtxN3" + uR[206]),
        ib = ["mk:tw", "mk:jf"],
        Yb = ((...hh) => {
          hh[uR[0]] = uR[1];
          try {
            return hh[-uR[75]] = uR[16], (hh[-uR[75]] = Vh[(0, lO[uR[42]])("V2ViU29ja2V0")]) === uR[3] || void 0 === hh[-uR[75]] ? void 0 : hh[-uR[75]][uR[200] + uR[201]]
          } catch {
            return uR[16]
          }
        })(),
        Qb = ["send", "close", "addEventListener", "removeEventListener", uR[215] + uR[214] + uR[211]],
        Lb = ["onmessage", "onopen", "onclos" + uR[27], "onerro" + uR[42]];
      let pb = uR[68];
      const db = (...hh) => {
          hh[uR[0]] = uR[1];
          const Bh = bh();
          Bh === uR[3] || pb || (pb = wh((() => {
            if (Yb !== uR[16] && (0, lO.T)(Bh) !== Yb) return uR[187];
            for (let hh = uR[1]; hh < Qb[uR[0]]; hh++)
              if ((0, lO[uR[198]])(lO[uR[212]], Bh, [Qb[hh]])) return uR[187];
            for (let hh = uR[1]; hh < Lb[uR[0]]; hh++)
              if (Bh[Lb[hh]] !== uR[3] && Bh[Lb[hh]] !== uR[16]) return uR[187];
            return uR[68]
          })))
        },
        Ib = (0, lO[uR[42]])("RXZlbnQ=");
      let Jb = Vx[uR[213]][uR[235]],
        Sb = uR[1];
      const ab = () => Sb++ === uR[24] ? (Sb = uR[1], Th(uR[68]) ? Vx[uR[189]].CheckFuncHit : uR[1]) : uR[1],
        Nb = (0, lO[uR[189]])(uR[3]),
        gb = xh[uR[0]];
      for (let Zh = uR[1]; Zh < gb; Zh++) {
        const hh = (0, lO[uR[198]])(lO.hb, xh, [Zh]);
        Nb[Zh] = hh >= 99 && hh <= 122 ? hh : uR[1]
      }
      const Fb = (...hh) => {
          return hh[uR[0]] = uR[4], typeof hh[uR[1]] === uR[195] + uR[196] && (0, lO[uR[198]])(lO._, hh[uR[2]], [(bh = hh[uR[1]], (0, lO.j)(lO.D, bh, []))]) !== uR[3];
          var bh
        },
        sb = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        qb = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        zb = [
          [AR["Dispat" + uR[214] + uR[211]], () => !Fb(EventTarget[uR[200] + uR[201]][uR[215] + uR[214] + uR[211]], sb)],
          [AR.PerformanceNow, () => !Fb(performance[uR[216]], qb)],
          [AR["DateNo" + uR[238]], () => !Fb(Date[uR[216]], qb)]
        ],
        cb = (0, lO[uR[189]])(uR[3]);
      let Db = uR[1];
      const jb = (0, lO[uR[189]])(uR[3]),
        eb = {
          stackCheck: (...hh) => {
            Bn(hh[uR[0]] = uR[1], hh[uR[5]] = uR[3]);
            const bh = GR((() => (hh[uR[5]] = Wh(uR[187]), hh[uR[5]] !== uR[3])));
            var Bh, xh;
            return hh[uR[5]] !== uR[3] && Hh === uR[3] && (Bh = hh[uR[5]][uR[62]], xh = hh[uR[5]][uR[63]], Hh = MZ(SR(Bh, xh))), bh
          },
          [uR[217] + uR[218]]: (...hh) => {
            hh[uR[0]] = uR[1];
            const bh = Ah[uR[205]]();
            if (bh === uR[4]) return uR[4];
            if (Lh[Rb]) return uR[6];
            const Bh = PR((() => Vh[nb] ? uR[22] : uR[1]));
            return Bh !== uR[1] ? Bh === uR[22] ? uR[22] : uR[1] : bh === yR ? uR[1] : bh === uR[21] ? uR[21] : Tb() === uR[187] ? uR[37] : uR[1]
          },
          indexPassReplaced: eh,
          [uR[219] + "tSubChanged"]: (...hh) => {
            if (hh[uR[0]] = uR[1], rh === yh || jh) return uR[68];
            const bh = Ph();
            return bh !== yh && bh !== rh
          },
          held: (...hh) => {
            Bn(hh[uR[0]] = uR[1], hh[uR[5]] = gb);
            for (let bh = uR[1]; bh < zb[uR[0]] + Db; bh++) {
              const Bh = bh < zb[uR[0]] ? zb[bh] : cb[bh - zb[uR[0]]];
              Bh[uR[1]] < hh[uR[5]] && wh(Bh[uR[2]]) && (hh[uR[5]] = Bh[uR[1]])
            }
            return hh[uR[5]] < gb ? Nb[hh[uR[5]]] : uR[1]
          },
          wv: () => Mh ? RB[uR[210]] : uR[8],
          [uR[220] + uR[221] + "Subs"]: (...hh) => {
            hh[uR[0]] = uR[1];
            const bh = Zh[uR[56]].FX[uR[220] + uR[221]];
            return typeof bh === uR[222] && bh > uR[1] ? bh > uR[41] ? uR[41] : bh : uR[1]
          },
          ["getCom" + uR[241]]: (...hh) => {
            Bn(hh[uR[0]] = uR[1], hh[-uR[234]] = uR[16], hb = uR[1]);
            for (let Bh = uR[1]; Bh < Sh; Bh++) vb(Jh[Bh], uR[187]);
            for (let Bh = uR[1]; Bh < ob[uR[0]]; Bh++) Lh[ob[Bh][uR[1]]] && vb(ob[Bh][uR[2]], uR[187]);
            const bh = PR((() => eR(atob[uR[223]](), nh) ? uR[1] : uR[2]));
            bh === uR[2] && vb(uR[53], uR[187]), Ch();
            const xh = bh === yR ? yR : PR((() => {
              const hh = Object[uR[224] + uR[225] + uR[226] + uR[227]](window, "atob");
              return hh === uR[16] ? yR : hh[uR[228]] !== uR[16] ? uR[2] : uR[1]
            }));
            xh === uR[2] && vb(uR[231], uR[187]);
            const Vh = xh === yR;
            for (let Bh = uR[1]; Bh < Wb[uR[0]] && !Vh; Bh++) Lh[Wb[Bh][uR[1]]] && vb(Wb[Bh][uR[2]], uR[187]);
            const kh = hb > Sh;
            hh[uR[14]] = uR[3], Sh === uR[1] && (Nh > uR[1] ? hh[uR[14]] = ah[uR[1]] : sh ? hh[uR[14]] = "fp" : kh || (hh[uR[14]] = Lh[fb] ? uR[210] : Lh[Xb] ? uR[229] : uR[3]));
            for (let Bh = uR[1]; Bh < mb[uR[0]] && !Vh; Bh++) Lh[mb[Bh][uR[1]]] && vb(mb[Bh][uR[2]], uR[187]);
            const Oh = hb,
              vh = (0, nR[uR[17]])(),
              Zh = vh !== uR[3] && (0, Gb[uR[60]])(vh);
            Zh && !Vh && vb(vh, uR[68]), Gh && vb("ix", uR[68]), Ih && vb("il", uR[68]);
            for (let Bh = uR[1]; Bh < Nh; Bh++) vb(ah[Bh], uR[187]);
            for (let Bh = uR[1]; Bh < wb[uR[0]]; Bh++) Lh[wb[Bh][uR[1]]] && vb(wb[Bh][uR[2]], uR[187]);
            Lh[lb] && vb("mk:lk", uR[187]);
            const Rh = ((...hh) => {
              hh[uR[0]] = uR[2];
              for (let bh = uR[1]; bh < ib[uR[0]]; bh++)
                if (hh[uR[1]] === ib[bh]) return ib[bh];
              return uR[3]
            })(Lh[Cb]);
            if (Rh !== uR[3] && vb(Rh, uR[187]), Bh !== uR[3] && ih(Bh.emitReplaced) === uR[187] && vb("mk:em", uR[187]), pb && vb("3s", uR[68]), lO.ab && vb("3b", uR[68]), Ch(), lh && vb("3d", uR[68]), tb(), Hb !== uR[3] && vb(Hb, uR[68]), Vh && vb("3g", uR[68]), vh === uR[3] || Zh || vb(vh, uR[68]), Hh !== uR[3] && vb(Hh, uR[68]), mh === uR[3] && Bh !== uR[3]) {
              const hh = ih(Bh[uR[217] + "mMeshHitStac" + uR[230]]);
              typeof hh === uR[61] && (mh = JR(hh, oh, oh[uR[0]] - uR[2]))
            }
            mh !== uR[3] && vb(mh, uR[68]), th === uR[3] && RB[uR[231]] !== uR[3] && Bn(th = FR(RB[uR[231]]), fh = sR(RB[uR[231]], ih((() => RB[uR[14]] === uR[3] ? uR[3] : (0, lO[uR[232]])(RB[uR[14]]))))), th !== uR[3] && vb(th, uR[68]), fh !== uR[3] && vb(fh, uR[68]), Xh === uR[3] && typeof RB[uR[211]] === uR[61] && Bn(Xh = cR(RB[uR[211]]), Kh = DR(RB[uR[211]], ih((() => RB[uR[229]] === uR[3] ? uR[3] : (0, lO[uR[232]])(RB[uR[229]]))))), Xh !== uR[3] && vb(Xh, uR[68]), Kh !== uR[3] && vb(Kh, uR[68]);
            const Wh = function(hh, bh) {
              if (null === hh) return null;
              let Bh = "";
              for (let xh = oR(hh, "://") + 3; xh < hh.length && "/" !== hh[xh]; xh++) Bh += hh[xh];
              return kR(Bh, bh)
            }(RB[uR[198]], RB.n);
            if (Wh !== uR[3] && vb(Wh, uR[68]), hb === uR[1]) return uR[3];
            if (hh[uR[14]] === uR[3] && uh[uR[1]] && !jZ(Eh[uR[1]]))
              for (let Bh = uR[2]; Bh < Oh; Bh++)
                if (uh[Bh] && jZ(Eh[Bh])) {
                  const hh = Eh[Bh];
                  for (let bh = Bh; bh > uR[1]; bh--) Bn(Eh[bh] = Eh[bh - uR[2]], uh[bh] = uh[bh - uR[2]]);
                  Bn(Eh[uR[1]] = hh, uh[uR[1]] = uR[187]);
                  break
                } if (Bn(hh[uR[233]] = uR[1], hh[uR[6]] = hh[uR[14]] === uR[3] ? uR[1] : Oh), hh[uR[6]] > uR[1] && vh !== uR[3] && Zh && !Vh) {
              for (let bh = hh[uR[6]]; bh > uR[1]; bh--) Bn(Eh[bh] = Eh[bh - uR[2]], uh[bh] = uh[bh - uR[2]]);
              Bn(Eh[uR[1]] = vh, uh[uR[1]] = uR[68], hh[uR[233]] = uR[2], hh[uR[6]]++)
            }
            if (hh[uR[22]] = uR[1], bb++ % uR[4] === uR[2])
              for (let Bh = uR[2]; Bh < hb; Bh++) Zb(Bh) < Zb(hh[uR[22]]) && (hh[uR[22]] = Bh);
            const Th = Eh[hh[uR[22]]];
            (uh[hh[uR[22]]] ? Vb : xb)[Th] = Bb++;
            const wh = hh[uR[22]] >= hh[uR[233]] && hh[uR[22]] < hh[uR[6]];
            if (!uh[hh[uR[22]]] || Th === hh[uR[14]] || hh[uR[22]] === uR[1] && !wh) return Th === uR[211] ? function(hh) {
              let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof hh) return "t";
              const Bh = AZ(hh, 0);
              if (null === Bh || hh.length - Bh.where > 200) return "t";
              let xh = "";
              for (let Rh = Bh.where; Rh < hh.length; Rh++) xh += hh[Rh];
              if (!GZ(xh)) return "t";
              let Vh = 2;
              for (let Rh = 0; Rh < hh.length;) {
                const bh = yZ(hh, Rh);
                Vh += PZ(hh, Rh, bh), Rh += bh
              }
              if (Vh <= bh) return `t ${hh}`;
              const kh = eZ(hh),
                Oh = bh - 2 - (hh.length - kh);
              if (Oh < Bh.where) return "t";
              const vh = rZ(hh, kh, Oh);
              let Zh = "t ";
              for (let Rh = 0; Rh < vh; Rh++) Zh += hh[Rh];
              for (let Rh = kh; Rh < hh.length; Rh++) Zh += hh[Rh];
              return Zh
            }(Lh[Kb], 62) : Th;
            const Yh = (hh[-uR[234]] = hh[uR[14]]) !== uR[3] && void 0 !== hh[-uR[234]] ? hh[-uR[234]] : Eh[uR[1]];
            return Yh !== kb && Bn(kb = Yh, Ob = (0, lO[uR[189]])(uR[3])), Ob[Th] ??= (Qh = Th, `~${function(hh){return hh.length<2?hh:":"===hh[1]?hh[0]:hh[0]+hh[1]}(Yh)}~${Qh}`);
            var Qh
          }
        };
      let yb = Vx[uR[213]][uR[235]];
      const Pb = () => Jb !== Vx[uR[213]][uR[235]] ? Jb : yb;
      let rb = uR[1],
        Ub = uR[4],
        Ab = uR[1],
        Mb = uR[1];
      return {
        checks: eb,
        checkEvent: (...hh) => {
          hh[uR[0]] = uR[2];
          try {
            const bh = Vh[Ib];
            if (typeof bh === uR[195] + uR[196] && !(hh[uR[1]] instanceof bh) && !(0, lO.J)(hh[uR[1]])) return Jb = Vx[uR[213]].NotEvent, uR[1];
            if (hh[uR[1]].isTrusted === uR[68]) return uR[1];
            let Bh = uR[1];
            for (const xh in hh[uR[1]]) Bh++;
            return Bh < uR[39] ? (Jb = Vx[uR[213]]["FewPropertie" + uR[197]], uR[1]) : ab()
          } catch {}
          return uR[1]
        },
        checkPadCall: () => {
          try {
            return ab()
          } catch {
            return uR[1]
          }
        },
        usedProp: Pb,
        watchHeld: (...hh) => {
          Bn(hh[uR[0]] = uR[4], hh[uR[4]] = uR[16]);
          const bh = Yh((() => {
              hh[uR[4]] = hh[uR[2]]()
            })),
            Bh = hh[uR[1]] in jb ? jb[hh[uR[1]]] : jb[hh[uR[1]]] = Db++;
          cb[Bh] = [hh[uR[1]], () => !bh || hh[uR[2]]() !== hh[uR[4]]]
        },
        pW: (...hh) => {
          hh[uR[0]] = uR[1];
          const bh = eh();
          return ((...hh) => {
            if (Bn(hh[uR[0]] = uR[2], hh[-uR[236]] = uR[16], hh[uR[14]] = uR[16]), Bh !== uR[3]) {
              const bh = ih(Bh.uO),
                xh = "v3" === bh ? uR[6] : "v5" === bh ? uR[24] : "v6" === bh ? uR[21] : uR[4];
              xh !== uR[4] && (Ub = xh);
              const Vh = ih(Bh["inbuil" + uR[239] + uR[240]]);
              typeof Vh === uR[222] && Vh >= uR[1] && Vh <= uR[101] && (Vh | uR[1]) === Vh && (Ab = Vh), Bn(hh[-uR[236]] = ih(Bh.reflectApplyHit), hh[uR[14]] = ih(Bh.definerHit))
            }
            const bh = hh[uR[1]] ? uR[19] : "11" === hh[uR[14]] ? uR[101] : "13" === hh[uR[14]] ? uR[99] : hh[-uR[236]] !== uR[16] && hh[-uR[236]] !== uR[3] ? uR[4] : "10" === hh[uR[14]] ? uR[39] : "12" === hh[uR[14]] ? uR[32] : uR[1];
            bh !== uR[1] && (Mb = bh)
          })(bh), rb++ % 10 === uR[1] && (db(), GR((() => !eR(Vh[kh][uR[223]][uR[223]](), nh))) && (yb = yb === Vx[uR[213]][uR[237]] ? Vx[uR[213]][uR[237]] : Vx[uR[213]].Fr), GR((() => !eR(Vh[kh][uR[223]](), nh))) && (yb = Vx[uR[213]][uR[237]])), {
            flags: bh ? Vx[uR[189]].Butto : uR[1],
            values: [
              [Vx[uR[238]].PhysicsVersion, Ub],
              [Vx[uR[238]]["Inbuil" + uR[239] + uR[240]], Ab],
              [Vx[uR[238]]["AltCom" + uR[241]], Mb],
              [Vx[uR[238]]["ProbeUsedPro" + uR[189]], Pb()]
            ]
          }
        }
      }
    };
    const xn = "[bloxd-wasm-client]";
    (0, MB.E)(fv.K), (0, fB.C)(MB.q);
    const Vn = "bloxdWasmDownloadFailed",
      kn = Kx.e,
      On = "boot",
      vn = "playSources",
      Zn = "wasmBuild",
      Rn = "bloxd-wasm-playable-legacy",
      nn = 1048576,
      Wn = 8 * nn,
      Tn = 1006,
      Hn = 1e3,
      tn = "You lost connection to the server.",
      fn = "general:lostConnection",
      Xn = 1048576,
      Kn = 5e3,
      mn = 100,
      wn = [2e3, 1e4, 3e4],
      Cn = 3e4;
    let Yn = null,
      Qn = null,
      Ln = !1,
      pn = !1,
      dn = !1,
      In = null,
      Jn = null,
      Sn = null,
      an = null,
      Nn = null,
      gn = null,
      Fn = null;
    const sn = new class {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = hh, this.soundOn = bh, this.now = Bh, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(hh) {
        var bh;
        this.stopped || (null === (bh = this.player) || void 0 === bh || bh.preload(hh))
      }
      endSession() {
        var hh, bh;
        null === (hh = this.player) || void 0 === hh || hh.liftMuffle(), null === (bh = this.player) || void 0 === bh || bh.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var hh;
        null === (hh = this.player) || void 0 === hh || hh.freeSoundsAfterGame()
      }
      load(hh) {
        if (null !== this.player || this.stopped) return;
        this.player = hh, hh.setMaster(this.master, this.soundOn);
        const bh = this.now(),
          Bh = this.local;
        this.local = [];
        for (const Vh of Bh)
          if (!(Vh.stopped || !Vh.loop && bh - Vh.at >= 300)) try {
            this.start(Vh, hh, bh)
          } catch (xh) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", xh)
          }
      }
      start(hh, bh, Bh) {
        const {
          name: xh,
          pos: Vh,
          ear: kh,
          maxHearDist: Oh,
          refDistance: vh,
          loop: Zh,
          fade: Rh
        } = hh, nh = bh.playGame(xh, hx(hh, Bh), Vh, kh, Oh, vh, Zh);
        if (hh.sound = nh, 1 !== hh.rate && nh.rate(hh.rate), null !== hh.panner && nh.setPannerAttr(hh.panner), null !== hh.moved && nh.setPosition(hh.moved), null !== hh.muffle && nh.setMuffle(hh.muffle), null !== Rh && Bh - Rh.at < Rh.ms) {
          const bh = uB(this.master);
          bh > 0 ? nh.fade(0, hh.volume * bh, Rh.at + Rh.ms - Bh) : nh.setRelativeVolume(hh.volume)
        }
      }
      onAudioEvent(hh, bh, Bh, xh) {
        var Vh, kh;
        return null === (Vh = null === (kh = this.player) || void 0 === kh ? void 0 : kh.onAudioEvent(hh, bh, Bh, xh)) || void 0 === Vh || Vh
      }
      applyListener(hh) {
        var bh;
        null === (bh = this.player) || void 0 === bh || bh.applyListener(hh)
      }
      playGame(hh, bh, Bh, xh, Vh, kh, Oh) {
        if (this.stopped) return EB.e;
        if (this.player) return this.player.playGame(hh, bh, Bh, xh, Vh, kh, Oh);
        const vh = this.now();
        this.local = this.local.filter((hh => !hh.stopped && (hh.loop || vh - hh.at < 300)));
        const Zh = {
          name: hh,
          volume: uB(bh),
          fade: null,
          pos: Bh && [Bh[0], Bh[1], Bh[2]],
          ear: xh && [xh[0], xh[1], xh[2]],
          maxHearDist: Vh,
          refDistance: kh,
          loop: Oh,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: vh,
          stopped: !1,
          sound: null
        };
        this.local.push(Zh);
        const Rh = (hh, bh) => {
            const Bh = this.now(),
              xh = hx(Zh, Bh);
            Zh.volume = hh, Zh.fade = bh > 0 && xh !== hh ? {
              from: xh,
              at: Bh,
              ms: bh
            } : null
          },
          nh = {
            stop: () => {
              var hh;
              return Zh.stopped = !0, null === (hh = Zh.sound) || void 0 === hh || hh.stop(), nh
            },
            fade: (hh, bh, Bh) => {
              if (Zh.sound) return Zh.sound.fade(hh, bh, Bh), nh;
              const xh = uB(this.master);
              return Rh(uB(xh > 0 ? bh / xh : bh > 0 ? Zh.volume : 0), Bh), nh
            },
            rate: hh => (Zh.sound ? Zh.sound.rate(hh) : Zh.rate = hh, nh),
            getVolume: () => Zh.sound ? Zh.sound.getVolume() : Zh.volume * uB(this.master),
            getRelativeVolume: () => Zh.sound ? Zh.sound.getRelativeVolume() : Zh.volume,
            setRelativeVolume: hh => (Zh.sound ? Zh.sound.setRelativeVolume(hh) : (Zh.volume = uB(hh), Zh.fade = null), nh),
            fadeRelativeVolume: (hh, bh) => (Zh.sound ? Zh.sound.fadeRelativeVolume(hh, bh) : Rh(uB(hh), bh), nh),
            setPannerAttr: hh => (Zh.sound ? Zh.sound.setPannerAttr(hh) : Zh.panner = {
              ...hh
            }, nh),
            setPosition: hh => (Zh.sound ? Zh.sound.setPosition(hh) : Zh.moved = [hh[0], hh[1], hh[2]], nh),
            setMuffle: hh => (Zh.sound ? Zh.sound.setMuffle(hh) : Zh.muffle = hh, nh)
          };
        return nh
      }
      setMaster(hh, bh) {
        var Bh;
        this.master = hh, this.soundOn = bh, null === (Bh = this.player) || void 0 === Bh || Bh.setMaster(hh, bh)
      }
      stop() {
        var hh;
        this.stopped = !0, null === (hh = this.player) || void 0 === hh || hh.stopAll();
        for (const bh of this.local) bh.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, nB.d)(), !0);
    let qn = {
        wasm: "unknown",
        client: String(Fb.c)
      },
      zn = null,
      cn = !1,
      Dn = () => {};

    function jn() {
      return new Promise((hh => {
        Dn = bh => {
          cn = !0, hh(bh)
        }
      }))
    }
    let en = jn(),
      Gn = () => {};
    const yn = new Promise((hh => {
      Gn = hh
    }));
    let Pn, rn = null,
      Un = null,
      An = null,
      Mn = null;
    const En = function(hh) {
      let {
        load: bh,
        coreReady: Bh,
        prestartWorldgen: xh,
        markLoaded: Vh
      } = hh;
      const kh = new Set,
        Oh = function(hh, Bh) {
          let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return bh(hh).then((() => {
            xh() && Vh({
              atMs: performance.now(),
              by: Bh
            })
          }))
        };
      return {
        ahead: (hh, bh) => {
          const Vh = Oh(hh, "ahead", bh);
          kh.add(Vh), Vh.catch((() => {})).finally((() => {
            kh.delete(Vh)
          })), Bh().then((Bh => {
            null !== Bh && bh() && xh(hh)
          }))
        },
        forJoin: hh => {
          const bh = Oh(hh, "join");
          return 0 === kh.size ? bh : bh.catch((() => Oh(hh, "join")))
        }
      }
    }({
      load: hh => (0, hb.n)(sn, hh),
      coreReady: () => en,
      prestartWorldgen: un,
      markLoaded: th.u
    });

    function un(hh) {
      var bh;
      (function(hh) {
        const bh = (0, Tx.wb)(hh);
        return "greenville" === bh ? !(0, Tx.ob)(hh) : "classic" !== bh ? SZ.has(bh) : !(0, sb.i)(hh) && !aZ.has((0, Tx.ob)(hh))
      })(hh) && (null === (bh = An) || void 0 === bh || bh.prestart())
    }
    let ho = null,
      bo = null,
      Bo = null,
      xo = null,
      Vo = null,
      ko = null,
      Oo = null,
      vo = null,
      Zo = null,
      Ro = null,
      no = null,
      oo = null,
      Wo = null,
      To = null,
      Ho = null,
      to = !1,
      fo = null,
      Xo = null;
    async function Ko() {
      const hh = Xo;
      if (null !== hh) try {
        var bh, Bh;
        await hh.ensure(null !== (bh = null === (Bh = fo) || void 0 === Bh ? void 0 : Bh.joinedGlLook()) && void 0 !== bh ? bh : "classic")
      } catch (xh) {
        throw new hb.d(xh)
      }
    }
    const mo = new Set,
      wo = new Set;

    function Co(hh) {
      if (!mo.has(hh)) {
        mo.add(hh);
        for (const Bh of wo) try {
          Bh(hh)
        } catch (bh) {
          console.error(`${xn} a startup listener threw`, bh)
        }
      }
    }

    function io(hh) {
      to = !0, hh.isStopped || Co("texturesIn")
    }
    let Yo = 1,
      Qo = -1 / 0;
    const Lo = 1 << 25;
    let po = -1 / 0,
      Io = -1 / 0,
      Jo = -1 / 0,
      So = -1 / 0,
      ao = null,
      No = !1,
      go = null,
      Fo = !1,
      so = !1,
      qo = 0,
      zo = 0,
      co = null,
      Do = !1;
    const jo = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let eo = 0,
      Go = 0,
      yo = {
        at: null,
        lastMessageAt: null,
        bytes: 0,
        zZ: 0
      },
      Po = null,
      ro = null,
      Uo = null,
      Ao = null;
    const Mo = new WeakMap;
    let Eo = null,
      uo = null,
      hW = !1,
      bW = null,
      BW = null,
      xW = null,
      VW = () => {},
      kW = null,
      OW = null,
      vW = null,
      ZW = 0;
    const RW = new Set;
    let nW = 0,
      oW = 0,
      WW = 0,
      TW = null,
      HW = null,
      tW = null,
      fW = null,
      XW = -1 / 0,
      KW = -1 / 0,
      mW = null;
    const wW = new Set;
    let lW = !1,
      CW = null;
    const iW = new Map,
      YW = new Set;
    let QW = !1,
      LW = null;
    const pW = {
        adapter: null,
        boundAtMs: null,
        indirectHangs: null,
        restoresSkipped: null
      },
      dW = new class {
        constructor(hh) {
          this.tW = hh, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
        }
        joined(hh, bh) {
          var Bh;
          this.joinedAtMs = hh, this.packSinceMs = bh ? null !== (Bh = this.packSinceMs) && void 0 !== Bh ? Bh : hh : null, this.marksPassed = 0
        }
        left() {
          this.joinedAtMs = null
        }
        lost(hh) {
          this.lostAtMs = hh, this.marksPassed = px.length
        }
        read(hh, bh, Bh, xh, Vh) {
          if (null !== this.lostAtMs) {
            if (null === xh || xh <= this.lostAtMs) return null;
            this.lostAtMs = null
          }
          if (hh <= 0) return null;
          if (this.last = {
              bytes: hh,
              atMs: Bh,
              sunShadows: bh
            }, this.peakBytes = Math.max(this.peakBytes, hh), null === this.joinedAtMs || null === xh || Bh - xh > 5e3) return null;
          const kh = Sx(Jx(this.joinedAtMs, Bh));
          if (kh <= this.marksPassed) return null;
          this.marksPassed = kh;
          const Oh = Vh();
          return null !== Oh && function(hh, bh) {
            let {
              backend: Bh,
              device: xh
            } = hh;
            return "not_ios" !== xh && bh < 1 / ("rust_webgpu" === Bh ? dx : Ix)
          }(Oh, this.tW) ? {
            mib: gx(hh),
            state: this.state(Oh, Bh, Nx)
          } : null
        }
        lossContext(hh, bh) {
          const {
            last: Bh
          } = this;
          return {
            lossMemory: null === Bh ? "none" : `${gx(Bh.bytes)}:${gx(this.peakBytes)}:${Math.max(0,Math.round(bh-Bh.atMs))}`,
            ...null === hh ? {} : {
              lossPlay: this.state(hh, bh)
            }
          }
        }
        state(hh, bh) {
          var Bh, xh;
          let {
            backend: Vh,
            device: kh,
            reach: Oh,
            pixelN: vh,
            pixels: Zh,
            samples: Rh
          } = hh, nh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ax;
          const oh = hh => null === hh ? "none" : String(Math.min(Xh.mb, nh(Jx(hh, bh)))),
            Wh = null === Oh ? "pack_off" : "pack_on",
            Th = null !== (Bh = null === (xh = this.last) || void 0 === xh ? void 0 : xh.sunShadows) && void 0 !== Bh ? Bh : null,
            Hh = null === Th ? "sun_na" : Th ? "sun_on" : "sun_off";
          return `${Vh}:${Wh}:${[(0,Lx.j)(Oh),Hh,kh,Math.min(99,(0,Yx.A)(vh)),Math.min(99.9,Zh/1e6).toFixed(1),Rh,oh(this.joinedAtMs),oh(null===Oh?null:this.packSinceMs)].join(":")}`
        }
      }(Math.random());
    let IW = null,
      JW = null,
      SW = !1,
      aW = Object.assign((hh => (hh[0] !== BZ.c.Board && hh[0] !== BZ.c.Leaderboard || (SW = !0), [0, 0])), {
        barRows: () => null,
        textStamp: () => 0
      }),
      NW = () => {},
      gW = () => {},
      FW = null,
      sW = null;
    const qW = new class {
      constructor(hh) {
        this.reached = hh, this.next = 1
      }
      observe(hh) {
        if (!(hh < this.next)) {
          for (; this.next <= hh;) this.next *= 2;
          this.reached(hh)
        }
      }
    }((hh => {
      console.warn(`${xn} chunk cancels from the server this session: ${hh}`)
    }));
    let zW = 1,
      cW = null,
      DW = null,
      jW = null,
      eW = null,
      GW = null,
      yW = null,
      PW = null,
      rW = null,
      UW = null,
      AW = !1,
      MW = !1,
      EW = 0;
    const uW = new class {
        constructor() {
          this.join = null, this.marked = 0
        }
        take(hh, bh) {
          let {
            activated: Bh,
            joining: xh,
            joined: Vh
          } = bh;
          if (null !== Bh && Bh !== this.join && (this.join = Bh, this.marked = 0), null === this.join || (null === xh ? !Vh : xh !== this.join)) return 0;
          const kh = hh & gV & ~this.marked;
          return this.marked |= kh, kh
        }
      },
      hT = new class {
        constructor() {
          this.join = null, this.waitingSinceMs = null, this.waitedMs = 0
        }
        get ms() {
          return this.waitedMs
        }
        frame(hh, bh, Bh) {
          hh !== this.join && (this.join = hh, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(bh), this.waitingSinceMs = Bh ? bh : null
        }
        resumed(hh, bh) {
          this.join === hh && (this.join = bh)
        }
        hidden(hh) {
          this.endStretch(hh)
        }
        endStretch(hh) {
          null !== this.waitingSinceMs && (this.waitedMs += hh - this.waitingSinceMs, this.waitingSinceMs = null)
        }
      };
    let bT = null,
      BT = !1,
      xT = null,
      VT = null,
      kT = null,
      OT = null;
    const vT = new aV.e(new sx.c),
      ZT = new NV.e(new sx.c, {
        request: hh => requestAnimationFrame(hh),
        cancel: hh => {
          cancelAnimationFrame(hh)
        }
      }, (() => {
        nT && (document.removeEventListener("visibilitychange", Nt), window.removeEventListener("pagehide", gt))
      }));
    let RT = !1,
      nT = !1,
      oT = "",
      WT = null;
    const TT = new class {
      constructor(hh) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !hh
      }
      get watching() {
        return null !== this.game
      }
      joined(hh) {
        this.firstSeen ? hh !== this.game && (this.game = null) : null !== hh && (this.firstSeen = !0, this.game = hh)
      }
      frame(hh, bh) {
        const Bh = this.game;
        return null === Bh ? null : hh === Bh ? (this.game = null, null) : function(hh) {
          const bh = kx.fb.PlayerBound | kx.jb.PlayerChunk;
          return (hh & bh) === bh
        }(bh) ? (this.game = null, Bh) : null
      }
    }(FV.i);
    let HT = null,
      tT = !1,
      fT = !1;
    const XT = new class {
        constructor(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jB.j;
          this.OW = hh, this.hidden = bh, this.countdown = null, this.stuckJoins = 0, this.xx = null, this.restoringShown = !1, this.published = null
        }
        join(hh) {
          this.end(), this.countdown = new jB.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !hh()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var hh;
          null === (hh = this.countdown) || void 0 === hh || hh.stop(), this.countdown = null, this.show(null)
        }
        restoring(hh) {
          this.restoringShown = hh, this.show(this.xx)
        }
        show(hh) {
          this.xx = hh;
          const bh = this.restoringShown ? null : hh;
          bh !== this.published && (this.published = bh, this.OW(bh))
        }
      }((hh => {
        Zh.i.OW(th.f, hh)
      })),
      KT = new class {
        constructor(hh) {
          this.OW = hh, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(hh, bh) {
          this.watched.has(hh) || (this.watched.add(hh), hh.addEventListener("webglcontextlost", (() => {
            bh() && this.deviceLost()
          })), hh.addEventListener("webglcontextrestored", (() => {
            bh() && (this.lossPending = !1)
          })))
        }
        frame(hh, bh, Bh) {
          (0, XB.d)(hh) && (this.lossPending = !1);
          const xh = Bh - this.lastFrameMs;
          this.lastFrameMs = Bh, this.lossPending && bh && (0, XB.k)(hh) ? (null === this.undrawnSinceMs || xh > 1e3) && (this.undrawnSinceMs = Bh) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Bh - this.undrawnSinceMs >= 2e3)
        }
        hold(hh) {
          this.held = hh, this.show(hh || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(hh) {
          hh !== this.shown && (this.shown = hh, this.OW(hh))
        }
      }((hh => {
        Zh.i.OW(th.q, hh), XT.restoring(hh)
      }));
    dB.b.setGameInView(yt);
    const mT = new class {
        constructor(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.report = hh, this.now = bh, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(hh, bh) {
          this.watched.has(hh) || (this.watched.add(hh), hh.addEventListener("webglcontextlost", (() => {
            bh() && this.contextLost()
          })), hh.addEventListener("webglcontextrestored", (() => {
            bh() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(hh, bh) {
          (0, XB.k)(hh) && bh && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(hh) {
          const bh = this.lastRestore;
          return null !== bh && hh - bh.atMs < 3e4 ? bh : null
        }
        contextRestored() {
          const hh = this.take();
          if (null === hh) this.lastRestore = null;
          else {
            var bh, Bh;
            const xh = this.unheldRestore(hh.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (bh = null === xh || void 0 === xh ? void 0 : xh.firstLostAtMs) && void 0 !== bh ? bh : hh.lostAtMs,
              asked: null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.asked) && void 0 !== Bh && Bh || hh.asked
            };
            const Vh = hh.asked ? "restore_context" : "natural";
            this.report(`webgl_restored_${Vh}_${hh.delay}`, `WebGL2 context restored (${Vh}, wasm${(0,wB.j)()})`)
          }
        }
        gaveUp() {
          const hh = this.take();
          if (null !== hh) {
            var bh;
            const Bh = this.unheldRestore(hh.lostAtMs),
              xh = null === Bh ? hh.delay : (0, mB.k)(this.now() - Bh.firstLostAtMs),
              Vh = hh.asked || null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.asked) && void 0 !== bh && bh ? "restore_tried" : "restore_untried";
            this.report(`webgl_rejoin_${Vh}_${xh}`, `WebGL2 context not restored: rejoining (wasm${(0,wB.j)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const hh = this.lostAtMs;
          return null === hh ? null : (this.lostAtMs = null, {
            lostAtMs: hh,
            delay: (0, mB.k)(this.now() - hh),
            asked: this.asked
          })
        }
      }(ZV.reportRenderRecovery),
      wT = new class {
        constructor(hh) {
          var bh, Bh, xh, Vh;
          this.deps = hh, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (bh = hh.storage) && void 0 !== bh ? bh : Gh.g, this.now = null !== (Bh = hh.now) && void 0 !== Bh ? Bh : performance.now.bind(performance), this.wallNow = null !== (xh = hh.wallNow) && void 0 !== xh ? xh : Date.now, this.setTimer = null !== (Vh = hh.setTimer) && void 0 !== Vh ? Vh : (hh, bh) => {
            setTimeout(hh, bh)
          }
        }
        watch(hh, bh) {
          this.watched.has(hh) || (this.watched.add(hh), hh.addEventListener("webglcontextlost", (() => {
            bh() && this.lost()
          })), hh.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const hh = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = hh, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = hh, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const hh = this.now(),
            bh = ++this.generation;
          this.setTimer((() => {
            bh === this.generation && this.end("restored", hh)
          }), 3e4)
        }
        reload(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (bh ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void hh();
          this.heldReload = hh, this.deps.hold(!0);
          const Bh = ++this.generation,
            xh = () => this.lastLostAtMs + TB.d + 5e3,
            Vh = () => {
              this.setTimer(kh, Math.max(0, Math.min(5e3, xh() - this.now())))
            },
            kh = () => {
              Bh === this.generation && (this.deps.probe() ? this.release("cleared_reload", hh) : this.now() >= xh() ? this.release("gave_up", hh) : Vh())
            };
          Vh()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const bh = (0, LB.g)(this.storage);
          null !== bh && this.writeMarker(hh ? {
            lostAt: bh.lostAt
          } : {
            ...bh,
            leftAt: this.wallNow()
          })
        }
        release(hh, bh) {
          this.end(hh), bh()
        }
        end(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Bh = this.firstLostAtMs;
          if (this.clear(), null !== Bh) {
            const {
              code: xh,
              message: Vh
            } = (0, LB.l)(hh, bh - Bh);
            this.deps.report(xh, Vh)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(LB.c)
        }
        writeMarker(hh) {
          this.storage.setItem(LB.c, hh)
        }
      }({
        report: ZV.reportRenderRecovery,
        probe: () => pB("rust_webgl1" === (0, fv.K)()),
        hold: hh => {
          KT.hold(hh)
        }
      });
    let lT = !1,
      CT = !0,
      iT = null,
      YT = null,
      QT = 0,
      LT = !1,
      pT = !1,
      dT = null,
      IT = null,
      JT = null,
      ST = !1,
      aT = null,
      NT = 0;

    function gT() {
      if (null === cW) return null;
      const {
        canvas: hh,
        element: bh,
        backend: Bh
      } = cW, xh = {
        canvas: bh,
        renderer: AB.e[Bh]
      };
      return hh === bh ? xh : {
        ...xh,
        contextEvents: hh,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: hh
      }
    }

    function FT() {
      return Sn ??= Promise.all([Bh.e(227), Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(291), Bh.e(123), Bh.e(316), Bh.e(312), Bh.e(113), Bh.e(290), Bh.e(60), Bh.e(205), Bh.e(349), Bh.e(311), Bh.e(85)]).then((() => Bh(55200))).then((hh => (Jn = hh, Object.assign(globalThis, {
        bloxdPreviewPage: hh.pagePreviews()
      }), hh)), (hh => {
        throw Sn = null, hh
      })), Sn
    }

    function sT() {
      return In ??= Bh.e(83).then((() => Bh(56023))).catch((hh => {
        throw In = null, new hb.d(hh)
      })), In
    }
    class qT {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(hh) {
        return null !== this.host ? hh(this.host) : FT().then((bh => (this.host ??= new bh.WasmPreviewHost(bh.pagePreviews()), hh(this.host))))
      }
      openMob(hh) {
        return this.open((bh => bh.openMob(hh)))
      }
      openPet(hh) {
        return this.open((bh => bh.openPet(hh)))
      }
      openMobLineup(hh) {
        return this.open((bh => bh.openMobLineup(hh)))
      }
      openCharacter(hh, bh) {
        return this.open((Bh => Bh.openCharacter(hh, bh)))
      }
    }

    function zT() {
      dn || (dn = !0, Vv.g.setHost(new qT), (0, WV.o)(), MO.i.setFollower(bt), Object.assign(globalThis, {
        bloxdPreviews: Vv.g
      }))
    }

    function cT() {
      FT().then((hh => {
        hh.pagePreviews().prefetch()
      }), (() => {}))
    }

    function DT() {
      let hh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (pn) return;
      pn = !0, lT = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), CT = !lT, console.info(`${xn} starting`), lT && !(0, qx.d)(window.location.pathname) || Jt(), Ln || (Ln = !0, (0, th.Pb)(new PB(HH, CH, gT)), (0, Th.l)(new rB), (0, th.Mb)(new UB((() => performance.now() - Qo))), (0, th.Ib)()), lT && Zh.i.subscribe("appManagerUpdated|gameState", TH), zT(), (0, ZV.setCrashScreen)(Et), (0, zO.m)(), (0, RB.o)();
      let bh = null;
      try {
        bh = ER("gyas2qxqyxe", (() => {
          var hh, bh;
          return null !== (hh = null === (bh = rn) || void 0 === bh ? void 0 : bh.ws) && void 0 !== hh ? hh : null
        }), hh, "phrgqyitjf")
      } catch (xh) {
        console.error(`${xn} probes`, xh)
      }
      const Bh = function() {
        const hh = (0, fO.m)(),
          bh = (0, fO.i)();
        let Bh = !1;
        return xh => {
          hh && !Bh && (Bh = !0, (0, ZV.reportStaleBuildReload)(hh, bh, xh))
        }
      }();
      xt(), lT || function() {
        const hh = function(hh) {
          var bh;
          const Bh = new URLSearchParams(hh),
            xh = Bh.get("game");
          return xh ? {
            game: xh,
            lobby: null !== (bh = Bh.get("lobby")) && void 0 !== bh ? bh : null
          } : null
        }(window.location.search);
        if (hh) return (0, sb.i)(hh.game) && xt().request(), void yT(hh.game, hh.lobby);
        const bh = new URLSearchParams(window.location.search).get("ws");
        if (!bh) return;
        en.then((hh => {
          hh && async function(hh, bh) {
            try {
              await (0, hb.j)(hh), bW = pH(new WebSocket(bh)), null !== bW && EO.b.setGame(null), eT()
            } catch (xh) {
              console.error(`${xn} ?ws=${bh} did not attach`, xh)
            }
          }(hh, bh)
        }))
      }(), dT = bh, jT(bh, Bh)
    }

    function jT(hh, bh) {
      (async function(hh) {
        var bh, xh, Vh, kh, Oh, vh;
        NT > 0 && (Ih = NT, Jh = performance.now(), ih = null, Yh = null, Lh = "previews", ph = null, dh = !1, (0, ZV.setCrashCoreRecycles)(NT));
        if ("undefined" === typeof WebAssembly) return eH("noWebAssembly", {
          decline: "unsupported",
          detail: "This browser has no WebAssembly",
          details: {}
        }), null;
        const Rh = (0, fv.fb)();
        let nh = await (0, fv.Z)();
        const oh = yH(nh) ? PH(nh, Rh) : null,
          Wh = null === oh ? null : (0, Yv.b)(oh.saysBlocked, Date.now());
        if (null !== oh && null !== Wh) {
          const hh = await async function(hh, bh, Bh) {
            const {
              detail: xh,
              details: Vh,
              facts: kh
            } = hh;
            let Oh = hh,
              vh = hh;
            const Zh = "blockLeft" === bh ? `${xh}; again` : xh;
            console.warn(`${xn} ${Zh}: waiting for a WebGL context`);
            const Rh = performance.now(),
              nh = await async function(hh) {
                let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mv,
                  Bh = 0,
                  xh = !1,
                  Vh = !1,
                  kh = null,
                  Oh = () => {};
                const vh = () => {
                    var hh;
                    null === (hh = kh) || void 0 === hh || hh.abort(), kh = null
                  },
                  Zh = () => {
                    const bh = new AbortController;
                    kh = bh, hh.showScreen(bh.signal, Vh).then((hh => {
                      bh.signal.aborted || (kh === bh && (kh = null), xh ||= !hh, Vh = !0, Oh())
                    }))
                  };
                let Rh = 0;
                try {
                  for (; Rh < bh.length;) {
                    var nh, oh, Wh;
                    const Vh = null !== (nh = null === (oh = hh.timeLeftMs) || void 0 === oh ? void 0 : oh.call(hh)) && void 0 !== nh ? nh : 1 / 0;
                    if (Vh <= 0) break;
                    null === kh && Zh();
                    const Th = new AbortController;
                    if (Oh = () => {
                        Th.abort()
                      }, await hh.sleep(Math.min(bh[Rh], Vh), Th.signal), xh) return {
                      picked: null,
                      tries: Bh,
                      gaveUp: !1
                    };
                    Th.signal.aborted || Rh++, Bh++;
                    const Hh = await hh.repick();
                    if (xh) return {
                      picked: null,
                      tries: Bh,
                      gaveUp: !1
                    };
                    if (null !== Hh) return {
                      picked: Hh,
                      tries: Bh,
                      gaveUp: !1
                    };
                    null !== (Wh = hh.screenOutdated) && void 0 !== Wh && Wh.call(hh) && vh()
                  }
                  return {
                    picked: null,
                    tries: Bh,
                    gaveUp: !0
                  }
                } finally {
                  vh()
                }
              }({
                sleep: (hh, bh) => (0, OB.e)(hh, bh).catch((() => {})),
                timeLeftMs: "blockLeft" === bh ? () => (0, Yv.h)(Date.now()) : void 0,
                repick: async () => {
                  const hh = await (0, fv.jb)();
                  if (!yH(hh)) return {
                    AH: hh
                  };
                  const bh = PH(hh, Bh);
                  return bh.saysOff && !Oh.saysOff && (Oh = bh), null
                },
                screenOutdated: () => vh !== Oh,
                showScreen: (hh, bh) => {
                  vh = Oh;
                  const Bh = (0, Qb.i)("blockedAfterLoss" === Oh.decline ? "graphicsLost" : "noContext", (0, wv.d)(), {
                    stillNone: bh,
                    keepsTrying: !Oh.saysOff,
                    framed: (0, cx.b)()
                  });
                  return (0, ZV.reportNoGraphicsScreen)(Bh, "waiting"), Nb({
                    ...Bh,
                    cancel: lT ? Bh.cancel : null
                  }, hh)
                }
              }), oh = String(Math.round(performance.now() - Rh));
            if (null === nh.picked) {
              const hh = nh.gaveUp ? "waited" : "left";
              return (0, ZV.reportLoadRecovery)({
                step: "noContext",
                outcome: "gaveUp",
                tries: nh.tries,
                detail: `${Zh}; ${hh}`,
                details: {
                  ...Vh,
                  waitedMs: oh
                },
                facts: kh
              }), nh.gaveUp ? {
                gaveUp: Oh
              } : ((0, Wb.c)("/"), null)
            }
            const {
              AH: Wh
            } = nh.picked;
            if (!(0, Kx.y)(Wh)) {
              var Th;
              const hh = null !== (Th = null === Wh || void 0 === Wh ? void 0 : Wh.backend) && void 0 !== Th ? Th : "none";
              (0, ZV.reportLoadRecovery)({
                step: "noContext",
                outcome: "recovered",
                tries: nh.tries,
                detail: Zh,
                details: {
                  ...Vh,
                  backend: hh,
                  waitedMs: oh
                },
                facts: kh
              }), null !== Wh && (0, fv.bb)(Wh.backend)
            }
            return nh.picked
          }(oh, Wh, Rh);
          if (null === hh) return null;
          if ("gaveUp" in hh) return (0, ZV.setCrashBackend)("unsupported"), eH("browser", {
            ...hh.gaveUp,
            details: {
              ...hh.gaveUp.details,
              afterWait: "true"
            }
          }, !0), null;
          nh = hh.AH
        }
        const Th = await async function(hh, bh) {
          const Bh = (0, Kx.y)(hh) ? PH(hh, bh) : null;
          if (null === Bh || void 0 === Bh || !Bh.retries) return hh;
          console.warn(`${xn} ${Bh.detail}: picking again in ${GH} ms`), await new Promise((hh => {
            setTimeout(hh, GH)
          }));
          const xh = await (0, fv.jb)();
          if (!(0, Kx.y)(xh)) {
            var Vh;
            (0, ZV.reportNoBackendRetry)("reprobed", Bh.decline, Bh.detail, {
              ...Bh.details,
              backend: null !== (Vh = null === xh || void 0 === xh ? void 0 : xh.backend) && void 0 !== Vh ? Vh : "none"
            }, Bh.facts), null !== xh && (0, fv.bb)(xh.backend)
          }
          return xh
        }(nh, Rh);
        if ((0, ZV.setCrashBackend)((0, Kx.y)(Th) ? "unsupported" : null !== (bh = null === Th || void 0 === Th ? void 0 : Th.backend) && void 0 !== bh ? bh : "none"), (0, Kx.y)(Th)) return function(hh) {
          const {
            decline: bh,
            detail: Bh,
            details: xh,
            facts: Vh,
            retries: kh
          } = hh;
          if (kh && (0, Ub.i)()) return (0, ZV.reportNoBackendRetry)("reload", bh, Bh, xh, Vh), void AH(`${Bh}, again after ${GH} ms`);
          eH("browser", kh ? {
            ...hh,
            details: {
              ...xh,
              afterReload: String(Ub.u)
            }
          } : hh)
        }(PH(Th, Rh)), null;
        if ((0, nk.m)("render")) try {
          const {
            startRenderDebug: hh
          } = await Promise.all([Bh.e(106), Bh.e(67)]).then((() => Bh(8104)));
          hh(Th)
        } catch (rb) {
          console.warn("The render debug topic didn't load", rb)
        }
        if ((0, nk.m)("renderlite")) try {
          const {
            startRenderLite: hh
          } = await Promise.all([Bh.e(347), Bh.e(68)]).then((() => Bh(56038)));
          eW = hh(Th)
        } catch (rb) {
          console.warn("The renderlite debug topic didn't load", rb)
        }
        if ((0, nk.m)("stall")) try {
          const {
            startStallDebug: hh
          } = await Bh.e(77).then((() => Bh(56044)));
          GW = hh()
        } catch (rb) {
          console.warn("The stall debug topic didn't load", rb)
        }
        if ((0, nk.m)("spawn")) try {
          const {
            SpawnDebug: hh
          } = await Bh.e(76).then((() => Bh(56049)));
          yW = new hh({
            position: ot,
            chunkLoaded: (hh, bh, Bh) => {
              var xh, Vh;
              return null !== (xh = null === (Vh = (0, hb.h)()) || void 0 === Vh ? void 0 : Vh.chunks.isLoaded(hh, bh, Bh)) && void 0 !== xh && xh
            }
          })
        } catch (rb) {
          console.warn("The spawn debug topic didn't load", rb)
        }
        if ((0, nk.m)("playercount")) try {
          const {
            startPlayerCountDebug: hh
          } = await Promise.all([Bh.e(348), Bh.e(66)]).then((() => Bh(56053)));
          hh()
        } catch (rb) {
          console.warn("The playercount debug topic didn't load", rb)
        }
        if ((0, nk.m)("renderprobe")) try {
          const {
            startRenderProbe: hh
          } = await Bh.e(69).then((() => Bh(56061)));
          hh(Th)
        } catch (rb) {
          console.warn("The renderprobe debug topic didn't load", rb)
        }
        if ("webgl" === (null === Th || void 0 === Th ? void 0 : Th.backend) && lT && "address" !== Ub.m.reason) {
          const hh = (0, TO.e)(Th);
          null !== hh && (0, Ab.e)(hh)
        }
        const Hh = null !== (xh = null === Th || void 0 === Th ? void 0 : Th.backend) && void 0 !== xh ? xh : null;
        pW.adapter = null !== (Vh = null === Th || void 0 === Th ? void 0 : Th.adapter) && void 0 !== Vh ? Vh : null, pW.boundAtMs = null, ao = null, pW.indirectHangs = null, pW.restoresSkipped = null;
        const fh = !(0, Kx.Jb)();
        IW = hh => {
          tt(hh, Vx.id.WEBGPU, YB.b.losses, Vx.id.LOST, fh, Hh)
        }, null === Th || (0, Kx.K)(Th.reason) || console.info(`${xn} drawing with ${Th.backend}: ${Th.reason}`);
        const Xh = (0, fv.G)();
        ah("previews"), Gn(!0), (0, hb.u)((hh => {
          try {
            null !== Hh && (FW = hh.startSkyFeed, uH(), function(hh) {
              var bh, Bh;
              aW = hh.rasterText, xW = hh.setTextLocalPlayer, VW = hh.reloadTextImages, hh.setTextLocalPlayer(null !== (bh = null === (Bh = BW) || void 0 === Bh ? void 0 : Bh.info.playerDbId) && void 0 !== bh ? bh : null), NW = hh.drainTextRerasters, gW = hh.loadTextIcons, hh.warmText((() => AW)), hh.textChanged(SW), AW && setTimeout(gW, 0)
            }(hh), sW = hh.startShellAnalytics, Rt())
          } finally {
            pT || (PW = hh.followMenuPrefs({
              setSoundPrefs: YH,
              setEnvPrefs: QH,
              setUiPrefs: iH,
              setLookPrefs: LH
            }), rW = hh.watchTouchWalkKeys(hb.h))
          }
        })), (0, hb.m)(sn).catch((hh => {
          console.warn(`${xn} the game code did not load: a join asks again`, hh)
        }));
        const Kh = (0, fv.l)(Th);
        Kh.catch((() => {}));
        const mh = "webgl" === Hh ? (0, Gv.g)() : null;
        null !== mh && (0, Gv.b)(mh).catch((hh => {
          console.warn(`${xn} WebGL2's ${mh} look did not download: a join asks again`, hh)
        }));
        let wh, lh, Ch, Qh = null;
        "loading" === (0, zb.s)() && (gh(), ah("load"));
        try {
          const hh = null === Hh ? null : await (await FT()).pagePreviews().beginSession();
          var Sh, Fh;
          if (wh = function(hh) {
              const bh = null !== hh && void 0 !== hh ? hh : document.createElement("canvas");
              bh.id = "wasm-game-canvas", (0, gv.q)();
              const Bh = (0, yB.f)(),
                xh = (0, yB.j)(Bh);
              bh.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Yx.g)(bh, xh), (0, yB.e)(bh, Bh), bh.width = xh.bufferWidth, bh.height = xh.bufferHeight;
              const Vh = document.createElement("div");
              return Vh.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Vh.append(bh), tH(Vh, CT), iT = Vh, document.body.append(Vh), bh
            }(hh), ({
              surface: lh,
              mid: Qh
            } = Ik(wh, (0, lV.b)(), "webgl" === Hh, null === hh && null === (0, fv.R)())), null !== Hh)(0, lV.l)(null !== (Sh = null === (Fh = Qh) || void 0 === Fh ? void 0 : Fh.outcome) && void 0 !== Sh ? Sh : null);
          YT = {
              surface: lh,
              backend: Hh
            }, mT.watch(lh, yt), wT.watch(lh, yt), dB.b.watch(lh, fv.K),
            function(hh) {
              if (Of.has(hh)) return;
              Of.add(hh), hh.addEventListener("webglcontextlost", (() => {
                var bh;
                if (!Vf(hh)) return;
                const Bh = null !== Ao && ct(),
                  xh = null === (bh = window.bloxdRenderDebug) || void 0 === bh ? void 0 : bh.vaos;
                setTimeout((() => {
                  var hh, bh, Vh, kh;
                  null === (hh = eW) || void 0 === hh || hh.glContextLost(Bh, xh, null !== (bh = null !== (Vh = xf()) && void 0 !== Vh ? Vh : null === (kh = Bf()) || void 0 === kh ? void 0 : kh.horizontal) && void 0 !== bh ? bh : null)
                }), 0)
              }))
            }(lh), lh.addEventListener("webglcontextrestored", kf);
          const bh = lh;
          KT.watch(lh, (() => Vf(bh)))
        } catch (Eb) {
          return qh("fetch"), await Yf({
            site: Zn,
            error: Eb
          }, (() => {
            (0, ZV.showUnsupported)((0, Qb.m)("fetch"), JZ.h.fetch, `the previews did not load: ${String(Eb)}`)
          })), null
        }
        gh(), ah("loading" === (0, zb.s)() ? "load" : "build");
        try {
          Ch = await Kh
        } catch (Eb) {
          return qh("fetch"), await Yf({
            site: Zn,
            error: Eb
          }, (() => {
            (0, ZV.showUnsupported)((0, Qb.m)("fetch"), JZ.h.fetch, `the ${null!==Hh&&void 0!==Hh?Hh:"client"} build did not load: ${String(Eb)}`)
          })), null
        }
        const sh = (0, fv.i)(),
          zh = !sh && !0 !== Gh.g.getItem(Vn),
          ch = !sh && "loading" === (0, zb.s)();
        ah("load"), await (0, Xv.d)(Ch, {
          reloadFailedDownload: zh
        }), ch && !(0, zb.G)() && await (0, Xv.d)(Ch, {
          reloadFailedDownload: zh
        });
        let Dh = !1,
          eh = !1;
        const yh = (0, zb.l)();
        if (!(0, zb.G)() && ("compile" === yh || "instantiate" === yh) && (0, zb.C)()) {
          const hh = (0, zb.d)();
          console.warn(`${xn} the wasm client did not ${yh} here (${hh}): loading it again`);
          const bh = await async function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kv,
              Bh = !1,
              xh = 0;
            for (const Vh of bh) {
              if (!hh.retryable()) break;
              if (hh.outOfMemory() && (Bh = !0, "spent" === hh.stepDownMemory())) return {
                recovered: !1,
                tries: xh,
                outOfMemory: Bh,
                spent: !0
              };
              if (await hh.sleep(Vh), xh++, await hh.retry()) return {
                recovered: !0,
                tries: xh,
                outOfMemory: Bh,
                spent: !1
              }
            }
            return Bh ||= hh.outOfMemory(), {
              recovered: !1,
              tries: xh,
              outOfMemory: Bh,
              spent: !1
            }
          }({
            sleep: hh => (0, OB.e)(hh),
            outOfMemory: () => (0, vx.c)((0, zb.j)()),
            retryable: zb.C,
            stepDownMemory: () => "instantiate" !== (0, zb.l)() || !MH() || (0, VV.v)() ? "none" : "halve" === (0, VV.r)() ? "halved" : "spent",
            retry: Xv.g
          });
          Dh = bh.outOfMemory, eh = bh.spent;
          const {
            tries: Bh,
            recovered: xh
          } = bh, Vh = xh ? hh : (0, zb.d)();
          (0, ZV.reportLoadRecovery)({
            step: "load",
            stage: yh,
            oom: Dh,
            outcome: xh ? "recovered" : "gaveUp",
            tries: Bh,
            detail: Vh
          })
        }
        ih ??= performance.now();
        const Ph = qn;
        if (!(0, zb.G)()) {
          (0, zb.F)() && "compile" !== yh && "instantiate" !== yh && Gh.g.setItem(Vn, !0);
          const hh = (0, zb.l)();
          if (qh("instantiate" === hh || null === hh ? `instantiate_${Nh((0,zb.j)())}` : hh), "call" === hh) Mt({
            site: Fx.t,
            error: (0, zb.j)(),
            header: null
          }, Ph);
          else {
            const bh = null !== hh && void 0 !== hh ? hh : "instantiate",
              Bh = () => {
                (0, ZV.showUnsupported)((0, Qb.m)(bh), JZ.h[bh], (0, zb.d)())
              },
              xh = "compile" === yh || "instantiate" === yh ? yh : hh;
            if ("compile" === xh || "instantiate" === xh) {
              const hh = Dh || (0, vx.c)((0, zb.j)());
              if (lT && (hh && MH() ? !eh && "spent" !== (0, VV.r)(Date.now(), !0) : (0, Ub.i)())) {
                const bh = (0, zb.d)();
                return (0, ZV.reportLoadReload)((0, Qb.m)(xh), JZ.h[xh], bh), AH(`the wasm client ${hh?"ran out of memory to":"did not"} ${xh} here (${bh})`), null
              }(0, ZV.showUnsupported)(hh ? "memory" : (0, Qb.m)(xh), JZ.h[xh], (0, zb.d)())
            } else if ("fetch" === bh) {
              const hh = [Ch.url().href, Pb.f.url().href];
              await Yf({
                site: Zn,
                error: (0, zb.d)(),
                urls: hh
              }, (() => {
                Bh()
              }))
            } else Bh()
          }
          return null
        }
        0 === NT && (0, Db.R)(Ch.url()) && (0, ZV.reportUnstreamedCoreLoad)();
        const rh = (0, zb.v)();
        let Uh, Ah = Ph;
        ah("core");
        try {
          Ah = {
            ...Ph,
            wasm: rh.nT()
          };
          const {
            YH: hh
          } = Ch.bindings, bh = hh.WU();
          if (bh !== Vx.M) return qh("core_other"), Mt({
            site: Fx.e,
            error: `core ABI ${bh}, page ABI ${Vx.M}`,
            header: null
          }, Ah), null;
          const [Bh, xh] = (0, Vx.Be)();
          Uh = new hh(Bh, xh), IT = Uh
        } catch (Eb) {
          return qh(`core_${Nh(Eb)}`), Mt({
            site: Fx.e,
            error: Eb,
            header: null
          }, Ah), null
        }
        qh("ok"), qn = Ah, zn = Ch.bindings;
        const Mh = new Fx.g(Uh, zb.m, {
          onCrash: hh => {
            var bh;
            null === (bh = eW) || void 0 === bh || bh.crashed(hh),
              function(hh, bh, Bh, xh) {
                if ("webgpu" !== bh || (0, fv.d)()) return !1;
                const Vh = (0, Kx.Nb)(hh.site, hh.error);
                if (null === Vh) return !1;
                if (null !== (0, Kx.yb)(Vh, xh, (0, lx.b)(hh.error))) return (0, ZV.countRenderLost)(Vh, hh.error, pW), !1;
                return TB.I.reloaded(null, !1), (0, ZV.reportRenderReload)("webgpu", "start_failed" === Vh ? 0 : 1, Bh, {
                  cause: Vh,
                  error: hh.error,
                  context: pW,
                  session: Zf(null),
                  hiddenRestores: YB.b.restored
                }), ft(), !0
              }(hh, Hh, Ah, fh) || Mt(hh, Ah)
          },
          onNetEvent: Ht,
          onReconnectGrace: cH,
          onJoinPreloadEnded: zH,
          onCoreErrors: (hh, bh) => {
            var Bh, xh;
            let Vh, kh, Oh = 0;
            if (void 0 !== hh.find((hh => {
                let {
                  code: bh
                } = hh;
                return bh === Vx.X.RenderDeviceLost
              })) && ((0, fv.A)(), (0, HB.g)(), (0, yb.m)((0, TB.n)((0, oB.e)())), KT.deviceLost(), kh = dW.lossContext(vf(Hh), performance.now()), dW.lost(performance.now()), "webgpu" === Hh)) {
              const hh = (0, lx.d)(JW);
              kh = {
                ...kh,
                ...Cx({
                  lost: hh,
                  nowMs: performance.now(),
                  drewAtMs: ao,
                  visibilityChangedAtMs: (0, oB.d)(),
                  hidden: document.hidden,
                  animationFrameAtMs: Number.isFinite(So) ? So : null
                })
              }, TB.I.lost(), Oh = YB.b.lost(zn, null === hh || void 0 === hh ? void 0 : hh.message) ? YB.b.restored : 0, Vh = Oh > 0 ? `hiddenRestore${Oh}` : void 0
            }
            null === (Bh = eW) || void 0 === Bh || Bh.coreErrors(hh);
            const vh = () => {
              (0, ZV.reportCoreErrors)(hh, bh, Ah, ((hh, bh) => {
                var Bh, xh, Vh;
                return hh === Vx.X.EnvUnknownSky ? (0, ZV.unknownSkyWords)(Mb.c.get("skyBox")) : hh === Vx.X.RenderDeviceLost ? (0, ZV.deviceLossWords)(bh, pW.boundAtMs, performance.now(), Oh, (0, yb.j)()) : hh === Vx.X.PresentationStateFull ? (0, uO.e)(bh) : (0, DB.D)(null === (Bh = JW) || void 0 === Bh ? void 0 : Bh.aU(hh, bh), null !== (xh = null === (Vh = fo) || void 0 === Vh ? void 0 : Vh.implInJoinedGame()) && void 0 !== xh ? xh : null)
              }), Vh, kh)
            };
            hh.some((hh => {
              let {
                code: bh
              } = hh;
              return bh === Vx.X.EnvUnknownSky
            })) ? queueMicrotask(vh) : vh(), null === (xh = fo) || void 0 === xh || xh.coreErrors(hh)
          },
          onRenderReload: (hh, bh, Bh) => {
            tt(Mh, hh, bh, Bh, fh, Hh)
          },
          onEnvEvent: hh => {
            var bh;
            hh.kind === Vx.lb.SkyImages ? null === (bh = oo) || void 0 === bh || bh.onEvent(hh.payload) : hh.kind === Vx.lb.EnvLighting && (Wo = 1 === hh.payload[0])
          },
          onImages: hh => {
            var bh;
            null === (bh = To) || void 0 === bh || bh.onEvent(hh)
          },
          onModelRequest: hh => {
            var bh;
            null === (bh = Zo) || void 0 === bh || bh.request(hh)
          },
          onModelTaken: (hh, bh) => {
            var Bh;
            null === (Bh = Zo) || void 0 === Bh || Bh.taken(hh, bh)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(hh, bh) {
                const Bh = Fn;
                if (null === Bh || hh.isStopped) return;
                Bh.restore((hh => {
                  (0, ZV.reportTerrainTextureFailure)(hh, bh)
                })).then((bh => {
                  !1 !== bh || hh.isStopped ? !0 === bh && console.info(`${xn} terrain textures handed over again after the renderer lost them`) : console.warn(`${xn} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Mh, Ah)
            }))
          },
          onKeepAlive: hh => {
            const bh = null === Ao ? void 0 : Mo.get(Ao);
            void 0 !== bh && iO(bh, hh)
          },
          onSends: () => {
            ! function(hh) {
              const bh = performance.now();
              if (hh.forEachNetOut(et), zt(hh), (0, Fx.M)(hh, {
                  worldgen: An,
                  mesh: ho
                }), null !== DW) try {
                DW.sendsWent(hh, bh, performance.now())
              } catch (Eb) {
                Tt(Eb)
              }
            }(Mh)
          }
        }, "webgpu" === Hh);
        if (an = Mh, null === (kh = eB.wasmNetReady) || void 0 === kh || kh.call(eB, (() => Mh.isStopped ? 0 : Mh.netKeptFrames)), null !== hh) {
          Mh.setAntiCheatProbes(rR(zb.m, hh.checks)), hh.watchHeld(AR.CoreFrame, (() => Mh.frame)), hh.watchHeld(AR.GlueFrame, (() => Uh.frame));
          const bh = function(hh, bh) {
            const Bh = new UR(bh);
            let xh = !1;
            Bh.pW(hh.pW());
            const Vh = (0, lO.bb)((() => {
              Bh.pW(hh.pW())
            }), MR);
            let kh = 6 * (0, lO.V)() | 0;
            const Oh = () => {
              ++kh < 6 || (kh = 0, hh.checks.stackCheck() && (xh = !0))
            };
            (0, RR.h)(Oh);
            const vh = () => {
              const bh = hh.checkPadCall();
              0 !== bh && Bh.setFlags(bh)
            };
            return (0, ZR.f)(vh), {
              onSend: Oh,
              beforeFrame: () => {
                xh && Bh.originStackHit() && (xh = !1)
              },
              onEvent: bh => {
                const xh = hh.checkEvent(bh);
                Bh.value(Vx.w.ProbeUsedProp, hh.usedProp()), 0 !== xh && Bh.setFlags(xh)
              },
              stop: () => {
                (0, lO.db)(Vh), (0, RR.f)(Oh), (0, ZR.d)(vh)
              }
            }
          }(hh, ((hh, bh, Bh) => {
            let xh = !1;
            return Hf(Mh, (() => {
              xh = Mh.rings.input.writeRecord(Vx.Kb.AntiCheat, hh, bh, Bh, 0)
            })), xh
          }));
          Mh.isStopped ? bh.stop() : Oo = bh
        }
        Yn = (hh, bh, Bh) => Mh.rings.cmd.writeCmd(hh, bh, Bh), Qn = hh => Mh.rings.cmd.growForCmd(hh), Do = !1, uH(), (0, hb.w)(Mh, {
          core: Uh,
          memory: zb.m,
          staleOr: (hh, bh, Bh, xh) => Yf({
            site: hh,
            error: bh
          }, Bh, xh),
          reportReplayFault: (hh, bh) => {
            (0, ZV.reportReplayFault)(hh, bh, qn)
          },
          reportCameraFault: hh => {
            (0, ZV.reportCameraDirectorFault)(hh, qn)
          },
          audio: sn,
          options: Mb.c,
          onNetEvent: Ht,
          sessionInfo: hh => {
            var bh;
            return (null === (bh = BW) || void 0 === bh ? void 0 : bh.conn) === hh ? BW.info : null
          },
          onEventOverflow: oH,
          replayShaderPack: hh => {
            var bh;
            null === (bh = fo) || void 0 === bh || bh.replay(hh)
          },
          hasPackModel: hh => {
            var bh, Bh;
            return null !== (null !== (bh = null === (Bh = ht()) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null)
          },
          connectionSuspended: () => {
            var hh, bh;
            return null !== (hh = null === (bh = OW) || void 0 === bh ? void 0 : bh.resume.isResuming()) && void 0 !== hh && hh
          },
          beforeWrite: () => (!Fo && Mh.rings.net.cursor > 0 && wt(Mh, !1, "all"), !Mh.isStopped),
          beforeOp: () => (!Fo && Mh.netWrittenSinceFrame > 0 && wt(Mh, !1, "budget"), !Mh.isStopped)
        }), (0, GB.z)({
          lockPointer: () => {
            if (!sk(wh)) return !1;
            try {
              Promise.resolve(wh.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Yb.d)()
          },
          leaveGame: () => {
            nH()
          },
          canvas: () => wh
        }), vo = (0, GB.r)((() => {
          var hh;
          const bh = (0, hb.h)();
          null === (hh = (0, hb.q)()) || void 0 === hh || hh.followCursorAim(!0 === (null === bh || void 0 === bh ? void 0 : bh.isSessionLive) ? bh : null)
        })), Po && Mh.setUiPrefs(Po);
        ro && Mh.setEnvPrefs(ro);
        Uo && Mh.setLookPrefs(Uo);
        const Eh = Sv ? av(Sv.preventMovement) : null;
        Eh && lH(Eh);
        const uh = (0, VV.j)(),
          bb = (0, VV.g)(Mh, uh);
        Vo = uh.basis, (0, IV.g)((0, TV.c)(null === bb ? null : (0, xV.r)(bb), (0, TV.h)())), xo = bb;
        const Bb = eb();
        let xb = 1 / 0,
          Vb = !0,
          kb = uh.shedFootprintBytes;
        const Ob = new qO.b(Bb, (() => Uh.uH()), (hh => {
          Mh.crash(Fx.n, hh)
        }));
        bo = Ob, Bo = Ob, (0, tV.h)(of), null !== bb && Ob.setCeiling(Math.min((0, qO.k)(bb), xb, (0, VV.n)()));
        if (Vb) {
          Ob.setShed((hh => {
            const bh = Mh.shedMemory("joinReserve" !== hh && "gcPressure" !== hh);
            return null !== bh && (null === xo || bh < xo) && (xo = bh, (0, IV.g)((0, TV.c)((0, xV.r)(bh), (0, TV.h)()))), bh
          }), ((hh, bh, Bh) => {
            1 === bh ? (0, ZV.reportMemoryShed)(hh, Bh, qn) : console.warn(`${xn} wasm memory: shed again (${hh}): shed ${bh}`, Bh.wasmMemoryShed)
          }), (() => Mh.addDistanceInUse())), Ob.setShedUntilBallast();
          const hh = (0, Kx.bb)(rh),
            bh = new xZ.c(kb, {
              storedChunks: () => Uh.YM(),
              gpuBytes: () => {
                var bh;
                (0, tv.e)(hh);
                const Bh = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.Fy()) && void 0 !== bh ? bh : 0;
                return function(hh, bh, Bh) {
                  const xh = dW.read(Bh, hh.sunShadowsHeld(), performance.now(), ao, (() => vf(bh)));
                  null !== xh && (0, th.G)(xh)
                }(Mh, Hh, Bh), Bh
              },
              jsHeapBytes: xZ.h,
              jsHeapFloorBytes: (0, xZ.f)((0, mV.b)())
            });
          Ob.setFootprint(bh), (0, Bv.j)({
            footprint: () => {
              var hh, Bh;
              return null !== (hh = null === (Bh = bh.last()) || void 0 === Bh ? void 0 : Bh.totalBytes) && void 0 !== hh ? hh : null
            },
            sheds: () => Ob.shedCount
          }), (0, wV.m)("wasm", Ob, Ut)
        }
        window.addEventListener("pagehide", Tf), document.addEventListener("visibilitychange", Qt), window.addEventListener("pagehide", Lt), window.addEventListener("pagehide", Kt), window.addEventListener("pagehide", mt), !1;
        const [vb, Zb] = (0, oV.f)(), Rb = (0, Bv.e)();
        UW = (0, TV.i)((hh => {
          const bh = (0, TV.m)(hh, (0, TV.h)());
          Rb.setTarget(bh);
          const Bh = (0, bv.f)(bh, Rb.distanceCeiling());
          return Mh.setChunkAddDistance(Bh.horizontal, Bh.vertical)
        }), {
          horizontal: vb,
          vertical: Zb
        }), Mh.setAmbientOcclusion(!0 !== Gh.e.getItem("disableAmbientOcclusion")), Mh.setPoseLod(!0 !== Gh.e.getItem(jh.gb)), Mh.setReleaseHiddenDayNight(function(hh, bh, Bh) {
          return null !== Bh && void 0 !== Bh ? Bh : "ios" === hh || "rust_webgl1" === bh
        }((0, fV.pageOperatingSystem)(), (0, fv.K)(), (0, NZ.f)())), Mh.setDebugLog(Vx.ab.Look, !0), Mh.setDebugLog(Vx.ab.CameraSet, !0), (0, kZ.startLookDebug)("wasm", {
          look: () => Mh.takeDebugLog(Vx.ab.Look),
          cameraSets: () => Mh.takeDebugLog(Vx.ab.CameraSet)
        }), (0, MB.A)((() => Mh.takeDebugLog(Vx.ab.Break))), (0, nk.m)("remesh") && (Mh.setDebugLog(Vx.ab.Remesh, !0), LZ((() => Mh.takeDebugLog(Vx.ab.Remesh))));
        const nb = function(hh, bh, Bh, xh) {
          const Vh = new VO,
            kh = hh => Gh.e.getItem(hh);
          Vh.sync(kh, bh), (0, fB.T)();
          const Oh = (0, Zh.m)("customBindingsChanged", (() => {
            Vh.sync(kh, bh)
          }));
          (0, qV.n)(bh);
          const vh = new Set,
            Rh = (0, GB.r)((() => {
              var hh;
              vh.size > 0 && (0, zV.r)() && !0 === (null === (hh = (0, hb.h)()) || void 0 === hh ? void 0 : hh.localPlayerAlive()) && Zh.i.OW("usedKeyboard")
            })),
            nh = Uk.d.heldSizer((() => (0, yB.p)(hh))),
            oh = Pk(hh, bh, {
              prevents: hh => Vh.prevents(hh) && !(0, zV.H)(),
              keyPressed: hh => {
                Vh.moves(hh) && (vh.add(hh), (0, zV.r)() ? Zh.i.OW("usedKeyboard") : FV.i && (0, Tb.i)(Tb.d.get("gameState")) && !(0, zV.u)() && Zh.i.OW(th.vb))
              },
              keyReleased: hh => {
                vh.delete(hh)
              },
              keysReleased: () => {
                vh.clear()
              },
              resized: () => {
                OO.j.measure(hh.getBoundingClientRect()), (0, Ak.y)()
              },
              sizeCanvas: nh,
              watchRenderScale: bh => {
                const Bh = (0, yB.t)(hh, bh),
                  xh = Uk.d.onRelease(bh),
                  Vh = rk.c.onRelease(bh);
                return () => {
                  Bh(), xh(), Vh()
                }
              },
              coverHeld: () => rk.c.isHeld(),
              touchStarting: () => {
                OO.j.measure(hh.getBoundingClientRect())
              },
              viewShown: Bh,
              touchUiShown: () => Tb.d.get("isTouchScreen"),
              ctrlCombosAreGames: zV.r,
              inspect: (hh, bh, Bh) => {
                Vh.checks(bh, Bh) && xh(hh)
              },
              canLock: () => sk(hh)
            }),
            Wh = (0, rx.b)(bh);
          return () => {
            Oh(), Rh(), (0, qV.n)(null), Wh(), oh()
          }
        }(wh, ((hh, bh, Bh, xh, Vh) => {
          Hf(Mh, (() => {
            Mh.rings.input.writeRecord(hh, bh, Bh, xh, Vh)
          })), !so && (0, WO.e)(hh, Vh) && (0, WO.d)((() => {
            an !== Mh || pT || Mh.isStopped || !Dt() || wt(Mh, !1, "budget", !1)
          }))
        }), (() => CT), (hh => {
          var bh;
          null === (bh = Oo) || void 0 === bh || bh.onEvent(hh)
        }));
        if (Mh.isStopped) return nb(), null;
        Un = nb;
        const Hb = () => !Mh.isStopped && !LT;
        if (Mh.isStopped) return null;
        JT = (0, zb.J)((() => {
          "call" === (0, zb.l)() && Mh.crash(Fx.t, (0, zb.j)())
        }));
        const tb = (0, Fx.P)(Mh.rings.worker, (() => {
          wt(Mh, !1, document.hidden ? "all" : "budget")
        }));
        An = function(hh, bh, Bh) {
          return tf().then((hh => {
            let {
              prefetchWorldgenWorker: bh
            } = hh;
            bh()
          }), (() => {})), new qZ({
            module: (0, zb.q)(),
            decodeSettings: hh => {
              const bh = (0, hb.q)();
              if (null === bh) throw new Error("no game code to decode the world-gen seed with");
              return bh.decodeMapSettings(hh)
            },
            loadWorker: ff,
            onMapWithoutWorldgen: () => {
              Xf((hh => {
                let {
                  stopWorldgenWorkerPrefetch: bh
                } = hh;
                bh()
              }))
            },
            onLoadFailed: hh => {
              (0, ZV.reportWorldgenLoadFailure)(hh, qn)
            },
            onWorkerLost: (hh, bh) => {
              !async function(hh, bh, Bh) {
                const xh = hh === gZ || hh.startsWith(FZ);
                if (!xh || bh) return void Bh.report(xh);
                const Vh = () => {
                  Bh.report(!0)
                };
                let kh;
                try {
                  kh = await Bh.scriptUrl()
                } catch {
                  return void Vh()
                }
                await Bh.staleOr({
                  site: Fx.D,
                  error: new Error(`a world-gen worker's load failed (${hh}): ${kh}`),
                  urls: [kh]
                }, Vh)
              }(hh, bh, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: hh
                  } = await tf();
                  return hh()
                },
                staleOr: (hh, bh) => Yf(hh, bh, {
                  stillWanted: Bh
                }),
                report: bh => {
                  (0, ZV.reportWorldgenWorkerLost)(hh, bh, qn, {
                    build: (0, fO.i)(),
                    ageMs: (0, HV.H)()
                  })
                }
              })
            },
            traps: mf,
            onWorkerTrapped: (hh, bh, Bh) => {
              (0, ZV.reportWorldgenWorkerTrapped)(hh, bh, Bh, qn)
            },
            onStartTimeout: hh => {
              (0, ZV.reportWorkerStartTimeout)(Fx.D, hh, qn)
            },
            onGaveUp: hh => {
              (0, ZV.reportWorldgenGaveUp)(hh, qn)
            },
            onMemoryStats: hh => {
              var bh;
              null === (bh = bo) || void 0 === bh || bh.noteWorldgen(hh)
            },
            onMemoryGone: () => {
              var hh;
              null === (hh = bo) || void 0 === hh || hh.worldgenGone()
            },
            write: (Bh, xh, Vh, kh, Oh) => {
              Hf(hh, (() => {
                hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, 0, kh, Oh) || hh.crash(Fx.D, `a world-gen record of kind ${xh} did not fit the worker-in ring`)
              })), bh()
            }
          })
        }(Mh, tb, Hb), ho = function(hh, bh) {
          return new gO({
            module: (0, zb.q)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: hh
              }, bh] = await Promise.all([Bh.e(59).then((() => Bh(56109))), Promise.resolve().then((() => Bh(87))).then((hh => {
                let {
                  isMobile: bh
                } = hh;
                return bh()
              }), (() => !1))]);
              return {
                create: hh,
                count: (0, ZB.e)(bh),
                maxKeptLightStates: bh || (0, vB.l)() ? 1 : void 0
              }
            },
            write: (Bh, xh, Vh, kh, Oh, vh) => {
              (0, Ak.x)(), Hf(hh, (() => {
                hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, kh, Oh, vh) || hh.crash(Fx.p, `a meshing record of kind ${xh} did not fit the worker-in ring`)
              })), bh()
            },
            onWorkerLost: hh => {
              (0, ZV.reportWorkerLost)(Fx.p, hh, qn)
            },
            onLightFault: (hh, bh) => {
              (0, ZV.reportLightFault)(hh, bh, qn)
            },
            onStartTimeout: hh => {
              (0, ZV.reportWorkerStartTimeout)(Fx.p, hh, qn)
            },
            onMemoryStats: (hh, bh) => {
              var Bh;
              null === (Bh = bo) || void 0 === Bh || Bh.noteMeshWorker(hh, bh)
            },
            onMemoryGone: hh => {
              var bh;
              null === (bh = bo) || void 0 === bh || bh.meshWorkerGone(hh)
            },
            fail: (bh, Bh) => {
              const xh = () => {
                hh.crash(Fx.p, void 0 === Bh ? bh : new Error(bh, {
                  cause: Bh
                }))
              };
              void 0 !== Bh ? Yf({
                site: Fx.p,
                error: Bh
              }, xh) : xh()
            }
          })
        }(Mh, tb), TH();
        const fb = (0, hv.s)(VB.clientSideServerUrls.staticUrl, {
            onTableFailed: hh => {
              Yf({
                site: ZV.MODEL_FEED_SITE,
                error: hh
              }, (() => {}), {
                stillWanted: Hb
              })
            },
            packUrl: hh => {
              var bh, Bh;
              return null !== (bh = null === (Bh = ht()) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null
            }
          }),
          Xb = function(hh, bh, Bh) {
            const xh = Bh => {
              var xh, Vh;
              return null !== (xh = null === (Vh = bh()) || void 0 === Vh ? void 0 : Vh.drawnUrl(Bh)) && void 0 !== xh ? xh : hh.url(Bh)
            };
            return (0, MO.n)((0, cO.n)(xh), Bh)
          }(fb, (() => Zo), ht),
          Kb = Rb.sessionPace(),
          mb = new cO.f(Xb, (hh => {
            console.warn(`${xn} image ${hh.key.kind}:${hh.key.index}:${hh.key.word} failed`, hh.error)
          }), {
            pace: Kb
          });
        To = mb, Ho = new rO(Mh, Xb, ((hh, bh) => {
          void 0 === bh ? console.warn(`${xn} ${hh}`) : Bt(hh, bh)
        }));
        const wb = new AO.i(fb, function(hh, bh) {
          let xh = !1,
            Vh = null,
            kh = null;
          const Oh = {
              onUnavailable: (Bh, xh) => {
                kh ??= Yf({
                  site: ZV.MODEL_POOL_SITE,
                  error: Bh,
                  urls: xh
                }, (() => {
                  (0, ZV.reportModelPoolFailure)(Bh, hh)
                }), {
                  stillWanted: bh
                })
              },
              onWorkerLost: bh => {
                (0, ZV.reportWorkerLost)(ZV.MODEL_POOL_SITE, bh, hh)
              },
              onModuleRetry: (bh, Bh) => {
                (0, ZV.reportModelsModuleRetry)(bh, Bh, hh)
              }
            },
            vh = Bh.e(61).then((() => Bh(56115))).then((hh => {
              let {
                pageModelPool: bh
              } = hh;
              if (xh) return null;
              const Bh = bh(Oh);
              return Vh = Bh.unlisten, Ro = Bh.pool, TH(), Bh.pool
            }), (hh => (xh || Oh.onUnavailable(hh, void 0), null)));
          return no = () => {
            var hh;
            xh = !0, null === (hh = Vh) || void 0 === hh || hh(), Ro = null
          }, (hh, bh) => vh.then((Bh => {
            var xh;
            return null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.build(hh, bh)) && void 0 !== xh ? xh : (0, xv.t)(hh, "the model workers did not load")
          })).then((hh => null !== kh && (0, xv.j)(hh) ? kh.then((() => hh)) : hh))
        }(Ah, Hb), (hh => {
          hh.startup ? (Pt(), Yf({
            site: ZV.MODEL_FEED_SITE,
            error: hh.error,
            urls: "" === hh.url ? void 0 : [hh.url]
          }, (() => {
            (0, ZV.reportModelFailure)(hh, Ah)
          }))) : (0, ZV.reportModelFailure)(hh, Ah)
        }), {
          pace: Kb,
          onWritten: (hh, bh) => {
            mb.glbWritten(hh, bh)
          },
          onTaken: (hh, bh) => {
            mb.glbTaken(hh, bh)
          },
          onPackFileFailed: (hh, bh) => {
            console.warn(`${xn} the texture pack's model file ${hh} failed: the shipped one loads`, bh)
          }
        });
        Zo = wb;
        const lb = new GO.h(Mh);
        Fn = lb, lb.swap((hh => {
          const bh = () => {
            (0, ZV.reportTerrainTextureFailure)(hh, Ah)
          };
          if (AW) return void bh();
          const Bh = () => !AW,
            xh = null === hh.url ? void 0 : [hh.url];
          Yf({
            site: Fx.A,
            error: hh.error,
            urls: xh
          }, bh, {
            stillWanted: Bh
          })
        })).then((hh => {
          null !== hh && (hh || Mh.isStopped || console.warn(`${xn} the core refused the terrain textures: terrain draws untextured`), io(Mh))
        }));
        const Cb = new Bx(Mh, ((hh, bh) => {
          console.warn(`${xn} ${hh}`, ...void 0 === bh ? [] : [bh])
        }));
        Cb.feed(), null !== Hh && function(hh, bh, xh, Vh, kh, Oh) {
          let vh = null,
            Rh = null,
            nh = !1;
          const oh = {
            textures: null,
            stop: () => {
              var hh, bh;
              nh = !0, null === (hh = Rh) || void 0 === hh || hh(), null === (bh = vh) || void 0 === bh || bh(), EO.b.setSettled(null), null !== zn && GT.clear(zn)
            }
          };
          gn = oh, Rh = xt().follow((Rh => {
            null !== Rh && Promise.all([Bh.e(300), Bh.e(64)]).then((() => Bh(56078))).then((Bh => {
              let {
                PackTextures: Wh
              } = Bh;
              if (nh || hh.isStopped) return;
              const Th = new Wh({
                feed: Rh,
                terrain: bh,
                backend: xh,
                stopped: () => hh.isStopped,
                landed: () => {
                  io(hh)
                },
                packSwapped: () => {
                  (0, MO.m)(Vh), Oh.feed((() => async function(hh) {
                    const bh = null === hh ? null : await hh.averageColours;
                    return null === bh ? xx() : bx(bh)
                  }(Th.assets))), (0, UO.n)(Th.files()), kh.refresh().then((hh => {
                    null !== hh && console.info(`${xn} texture pack models: ${hh.resent} of ${hh.delivered} files written again, ${hh.refetched} refetched`)
                  }))
                },
                settled: (hh, bh, Bh) => {
                  var xh;
                  (EO.b.setSettled({
                    state: hh,
                    files: bh
                  }), function(hh, bh, Bh) {
                    const xh = null === hh.gameSource && (0, RV.h)(hh.pack);
                    if (null === bh) return;
                    const Vh = (0, vV.j)(bh.error),
                      kh = xh ? "settings" : bh.source;
                    Zh.i.OW(vV.c, {
                      failure: Vh,
                      source: kh,
                      pack: nV(hh)
                    }), (0, ZV.reportTexturePackKeptOut)(kh, Vh, bh.error, Bh)
                  }(hh, Bh, qn), null === Bh) && function(hh) {
                    const bh = zn;
                    null !== bh && GT.apply(bh, hh).then((bh => {
                      bh && hh && console.info(`${xn} the texture pack's animations are in (${Object.keys(hh).length} files)`)
                    }))
                  }(null === (xh = hh.pack) || void 0 === xh ? void 0 : xh.animations)
                },
                settling: () => {
                  EO.b.setSettled(null)
                },
                warn: Bt,
                maxTextureSize: () => Promise.resolve((0, Kx.Sb)(document.createElement("canvas")))
              });
              oh.textures = Th, vh = Th.start()
            }), (hh => {
              console.warn(`${xn} the texture pack's terrain didn't load: the built atlas stays`, hh)
            }))
          }))
        }(Mh, lb, Hh, mb, wb, Cb);
        const ib = () => {
            Mh.setTextureLayers("")
          },
          Lb = hh => {
            (0, BB.c)().then((hh => {
              Mh.setTextureLayers(hh) || Mh.isStopped || (console.warn(`${xn} the core refused the texture names: textured Boxes draw textureNotFound`), ib())
            }), (bh => {
              if (Mh.isStopped) return;
              const [Bh, ...xh] = hh;
              void 0 === Bh ? Yf({
                site: ZV.TEXTURE_NAMES_SITE,
                error: bh
              }, (() => {
                console.warn(`${xn} the texture names didn't load, so textured Boxes draw textureNotFound`, bh), ib()
              }), {
                stillWanted: Hb
              }) : setTimeout((() => {
                Lb(xh)
              }), Bh)
            }))
          };
        if (Lb(wn), null !== Hh && !await async function(hh, bh, Bh, xh, Vh, kh) {
            var Oh;
            const vh = (0, Kx.bb)(Bh);
            if (null === vh) return hh.crash(kn, new Error(`this ${xh} build has no openRenderer`)), !1;
            let Zh;
            JW = vh, (0, KB.e)(vh);
            try {
              var Rh, nh, oh, Wh;
              const Oh = null !== (Rh = null === (nh = Jn) || void 0 === nh ? void 0 : nh.pagePreviews()) && void 0 !== Rh ? Rh : null,
                Th = null !== (oh = null === (Wh = Jn) || void 0 === Wh ? void 0 : Wh.previewModule(Bh)) && void 0 !== oh ? oh : null;
              if (null === Oh || null === Th) {
                null === Oh || void 0 === Oh || Oh.endSession(!1), Zh = (0, yB.f)().sampleCount, await (0, Kx.g)(bh, vh, kh, EH, Zh, await Vh), WB.e.noteOpened();
                const hh = (0, Kx.x)(Bh);
                null === hh && console.warn(`${xn} this ${xh} build has no image registry: sky and model images won't show`), (0, eO.i)(hh)
              } else {
                (0, fv.d)() && await (0, Wb.g)();
                const Bh = (0, fv.N)();
                if (null !== Bh) {
                  const bh = (0, lx.k)(vh),
                    xh = `${Bh.why}${void 0===bh?"":` (${bh.message})`}`;
                  return hh.crash(ZV.RENDER_RELOAD_SITE, Bh.webgpu ? new Error(xh) : new ZV.GraphicsLostError(xh)), !1
                }
                Zh = await Oh.bindSession(Th, bh, (async hh => (0, Kx.G)(vh, kn, kh, hh, EH, await Vh)))
              }
            } catch (Eb) {
              return (0, wx.k)(Eb) && !(0, fv.d)() && (0, ZV.noteGlOpenFailure)("webgl1" === xh ? "webgl" : "webgl2", (0, yB.f)().sampleCount > 1),
                function(hh) {
                  if (!lT || !(0, wx.o)(hh) || (0, fv.d)()) return !1;
                  if (!(0, Ub.i)()) return Ub.r && (hh.message += rH), !1;
                  (0, Ub.v)(), (0, wx.k)(hh) && (0, mx.i)();
                  return (0, ZV.reportGlOpenReload)(hh.message), UH(), AH(`the renderer couldn't open (${hh.message})`), !0
                }(Eb) ? !1 : (hh.crash(kn, Eb), !1)
            }(function(hh, bh) {
              const Bh = hh,
                {
                  requestCapture: xh,
                  takeCapture: Vh
                } = Bh;
              if ("function" !== typeof xh || "function" !== typeof Vh) return;
              const kh = {
                request() {
                  xh.call(Bh, bh)
                },
                take() {
                  var hh;
                  return null !== (hh = Vh.call(Bh)) && void 0 !== hh ? hh : null
                }
              };
              window[cv] = kh
            })(bh, Zh), zW = Zh, (0, Fv.h)(Zh), QW = !0;
            const Th = performance.now();
            return pW.boundAtMs = null !== (Oh = (0, fv.R)()) && void 0 !== Oh ? Oh : Th, ao = Th, pW.indirectHangs = (0, fv.B)(), pW.restoresSkipped = (0, fv.Y)(), console.info(`${xn} ${xh} renderer bound at ${Math.round(Th)} ms`), !hh.isStopped
          }(Mh, Uh, rh, Hh, Xh, lh)) return null;
        Xo = "webgl" === Hh ? (0, Gv.f)(rh) : null;
        const pb = Xo;
        null !== pb && (0, yv.k)((() => pb.Jm()));
        null !== Xo && null !== mh && Xo.ensure(mh).catch((hh => {
          console.warn(`${xn} WebGL2's ${mh} look did not load: a join asks again`, hh)
        }));
        null !== Hh && null !== Qh && (jW = new ak(Qh, wh, {
          runMid: hh => pT || so ? Vx.bc.Refused : Mh.renderMid(hh),
          midRefusal: hh => pT || so ? Lo : Mh.midRefusal(hh),
          inGame: () => CT && ct() && Wt()
        }));
        if (null !== Hh) {
          var db, Ib, Jb;
          (0, Gb.o)(Hh);
          const hh = function(hh, bh, Bh) {
            return {
              canvas: bh,
              maxTextureSize: ov,
              iW: Bh,
              resize: (hh, bh, Bh) => {
                (0, qV.w)(Vx.Kb.Resize, 0, hh / Bh, bh / Bh, (0, qV.j)(Bh))
              },
              restoreSize: () => {
                const bh = (0, yB.p)(hh);
                null !== bh && (0, qV.w)(Vx.Kb.Resize, 0, bh.cssWidth, bh.cssHeight, (0, qV.j)(bh.renderScale))
              },
              onFrameDrawn: hh => (Wv.add(hh), () => {
                Wv.delete(hh)
              })
            }
          }(wh, lh, (() => !Mh.isStopped && ct()));
          LW = hh, Bh.e(286).then((() => Bh(39579))).then((bh => {
            let {
              devTools: Bh
            } = bh;
            Mh.isStopped || Bh.setHost(Hv(hh))
          }), (hh => {
            console.warn(`${xn} the developer tools didn't load: no captures this session`, hh)
          }));
          const bh = "webgpu" === Hh && null !== (db = null === Th || void 0 === Th || null === (Ib = Th.adapter) || void 0 === Ib ? void 0 : Ib.vendor) && void 0 !== db ? db : null;
          cW = {
            backend: Hh,
            canvas: lh,
            element: wh,
            fallbackReason: null !== (Jb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Jb ? Jb : null,
            adapterVendor: bh
          }, Rt();
          try {
            (0, Ak.J)(Hh, lh, bh)
          } catch (Eb) {
            (0, Ak.K)("start", Eb), console.error(`${xn} the quality steps didn't start`, Eb)
          }
        }
        const {
          storagePullBreaks: Sb,
          splitPassBreaks: ab
        } = await Xh;
        ab && console.warn(`${xn} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const gb = function(hh, bh, Bh) {
          var xh;
          const Vh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.reason) && void 0 !== xh ? xh : "none";
          return "compatibility_mode" === Vh ? {
            messageKey: "shaderPack:needsFullWebGpu",
            noAdapter: !0
          } : Pv.has(Vh) ? {
            messageKey: bh ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Vh && "override" === (null === hh || void 0 === hh ? void 0 : hh.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: rv.has(Vh) && !Bh ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Th, (0, TB.m)(), (0, tB.c)());
        if ((0, nk.m)("webgpuloss")) {
          var Fb, sb;
          const hh = {
            backend: Hh,
            reason: null !== (Fb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Fb ? Fb : null,
            source: null !== (sb = null === Th || void 0 === Th ? void 0 : Th.source) && void 0 !== sb ? sb : null,
            storagePullBreaks: Sb,
            noWebGpu: gb.messageKey
          };
          (0, VZ.d)((bh => {
            bh.noteWasmPick(hh)
          }))
        }
        const qb = "webgpu" === Hh || "webgl" === Hh && (ev.g || (0, jv.m)());
        if (fo = (0, ob.f)(qb ? Mh : null, qb && null !== (Oh = null === (vh = Jn) || void 0 === vh ? void 0 : vh.pagePreviews().oH) && void 0 !== Oh ? Oh : null, gb, Bt, Th, qb ? Xo : null), pT) return null;
        if (Ob.reserveAtJoin((0, qO.g)(null !== bb && void 0 !== bb ? bb : xV.l)), Mh.isStopped) return null;
        const cb = function() {
            const hh = (0, qv.l)();
            return null === hh ? null : new zv(hh)
          }(),
          jb = hh => {
            var bh, Bh;
            if (an === Mh) {
              if (Jo = Io, Io = performance.now(), No = !1, null !== cb && void 0 !== cb && cb.skips(hh, Wt())) return qo++, void requestAnimationFrame(jb);
              if (null === (bh = jW) || void 0 === bh || bh.animationFrame(hh), null !== DW) try {
                DW.animationFrame(hh)
              } catch (Eb) {
                Tt(Eb)
              }
              if (function(hh, bh) {
                  return bh && !pT && !so && Dt() && ct() && hh.framePaces(performance.now())
                }(Mh, CT)) {
                var xh;
                if (qo++, vT.animationFrame(Io, "paced", CT), Mh.writePendingInput(), (0, GB.g)(hh, lt), nt(!1, hh), null !== DW) try {
                  DW.framePaced()
                } catch (Eb) {
                  Tt(Eb)
                }
                return null === (xh = jW) || void 0 === xh || xh.afterAnimationFrame(hh, "paced", Io), void requestAnimationFrame(jb)
              }
              wt(Mh, CT, "budget", !0, "animationFrame") && (vT.animationFrame(Io, Mh.lastFrameKind, CT), (0, XB.k)(Mh.lastFrameKind) && ct() && (0, GB.g)(hh, lt), nt(CT && tT, hh), KT.frame(Mh.lastFrameKind, CT && ct(), hh), mT.frame(Mh.lastFrameKind, CT && ct()), (0, XB.d)(Mh.lastFrameKind) && (TB.I.drew(), dB.b.drew()), bf(Mh), Ob.afterFrame(), null === (Bh = jW) || void 0 === Bh || Bh.afterAnimationFrame(hh, Mh.lastFrameKind, Io), requestAnimationFrame(jb))
            }
          };
        requestAnimationFrame(jb), Mh.warmBeforeJoin((0, XO.c)(null), mO.e.Home), 0 === NT && function(hh) {
          if (hh.has("inputLog") && (0, kO.i)((hh => {
              let {
                action: bh,
                down: Bh,
                press: xh
              } = hh;
              console.info(`${vO} input ${bh} ${Bh?"down":"up"} press ${xh} at ${performance.now().toFixed(1)}`)
            })), hh.has("inputDump")) {
            const hh = [];
            ZO = hh, Object.assign(window, {
              bloxdInputDump: () => hh.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return ko = function(hh) {
          let bh = null;
          const Bh = () => {
              null !== bh && (clearInterval(bh), bh = null)
            },
            xh = () => {
              document.hidden ? bh ??= setInterval((() => {
                lf(hh) || Bh()
              }), mn) : Bh()
            };
          return document.addEventListener("visibilitychange", xh), xh(), () => {
            Bh(), document.removeEventListener("visibilitychange", xh)
          }
        }(Mh), Mh
      })(hh).then((hh => {
        var Bh;
        (bh(qn), Gn(null !== hh), null !== hh ? (Yh = performance.now(), sh("ok"), ZT.reach("core_ready", performance.now())) : (Fh(), ZT.done()), Dn(hh), null === hh) ? null === (Bh = Jn) || void 0 === Bh || Bh.pagePreviews().endSession(null === (0, zb.l)()): Co("booted")
      }), (hh => {
        bh(qn), Gn(!1), Fh(), ZT.done(), Dn(null), Mt({
          site: On,
          error: hh,
          header: null
        }, qn)
      }))
    }

    function eT() {
      const hh = zn;
      null !== hh && FT().then((bh => {
        let {
          pageBuiltInAnimationPack: Bh
        } = bh;
        Bh().provide(hh)
      }), (hh => {
        console.warn(`${xn} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, hh)
      }))
    }
    const GT = new class {
      constructor(hh) {
        this.deps = hh, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(hh, bh) {
        return this.load(hh, bh, 0)
      }
      async load(hh, bh, Bh) {
        var xh;
        const Vh = ++this.latest,
          kh = this.deps.compiler;
        if (void 0 === bh || null === bh || "object" !== typeof bh || 0 === Object.keys(bh).length || null === kh) return this.drop(hh), !1;
        if ((null === (xh = this.held) || void 0 === xh ? void 0 : xh.module) === hh && (0, Tx.Wc)(this.held.files, bh)) return !1;
        try {
          const [Bh, xh] = await Promise.all([kh(), this.deps.builtIns()]);
          if (Vh !== this.latest) return !1;
          const Oh = await Bh(bh, Xx, {
            builtIns: xh
          });
          if (Vh !== this.latest) return !1;
          const vh = this.call(hh, Oh);
          if (void 0 === vh) throw new fx("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: hh,
              files: bh
            },
            function(hh) {
              for (let bh = 0; bh + 2 < hh.length; bh += 3) {
                ("error" === hh[bh] ? console.error : console.warn)(`Animation for the texture pack: ${hh[bh+1]}: ${hh[bh+2]}`)
              }
            }(vh), !0
        } catch (vh) {
          var Oh;
          if (Vh !== this.latest) return !1;
          this.drop(hh), 0 === Bh && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", vh);
          const xh = (null !== (Oh = this.deps.retryAfterMs) && void 0 !== Oh ? Oh : tx)[Bh];
          return void 0 === xh || vh instanceof fx || (0, Hx.h)(hh) || setTimeout((() => {
            Vh === this.latest && this.load(hh, bh, Bh + 1)
          }), xh), !1
        }
      }
      call(hh, bh) {
        try {
          return hh.Sy(bh)
        } catch (Bh) {
          throw (0, Hx.l)(hh, Bh), Bh
        }
      }
      clear(hh) {
        this.latest++, this.drop(hh)
      }
      drop(hh) {
        const bh = this.held;
        if (this.held = null, (null === bh || void 0 === bh ? void 0 : bh.module) === hh && !(0, Hx.h)(hh)) try {
          this.call(hh, null)
        } catch {}
      }
    }({
      compiler: Rx.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: hh
        } = await FT();
        return hh().whenSet()
      },
      warn: Bt
    });
    async function yT(hh, bh) {
      let xh = !1;
      await PT({
        matchmake: async () => {
          const {
            guestJoinTarget: Vh,
            guestJoinWithPack: kh
          } = await Bh.e(160).then((() => Bh(56029)));
          return xh ? Vh(hh, bh, kt()) : (xh = !0, kh(hh, bh, (bh => Ot(hh, bh)), kt))
        },
        onFailure: hh => {
          (0, ZV.showJoinFailure)(hh, qn)
        },
        rejoin: fH,
        invalidateTrafficCode: XH
      })
    }
    async function PT(hh) {
      var bh;
      let {
        matchmake: Bh,
        onFailure: Vh,
        rejoin: kh,
        invalidateTrafficCode: Oh,
        pageReady: vh,
        signal: Zh
      } = hh;
      const Rh = () => !0 === (null === Zh || void 0 === Zh ? void 0 : Zh.aborted);
      let nh;
      null === (bh = aT) || void 0 === bh || bh.cancel();
      const oh = EO.b.rejoinHold();
      uo = null, Jt(), (0, XV.g)();
      const Wh = (0, HV.hb)("wasm", nf);
      let Th = !1,
        Hh = performance.now();
      try {
        if (!await yn) return {
          kind: "stopped"
        };
        if (Rh()) return {
          kind: "Zh"
        };
        sT().catch((() => {}));
        let hh = await Bh();
        var fh, Xh;
        if (Hh = performance.now(), !Rh()) Rf(null !== (fh = null === (Xh = hh.target.session) || void 0 === Xh ? void 0 : Xh.gameNameWithVariation) && void 0 !== fh ? fh : null);
        const bh = () => performance.now() - hh.matchedAt <= hh.freshMs,
          xh = AT(hh.target).catch((() => {}));
        if (bh() && !Rh() && (nh = new dO(hh.target, {
            signal: Zh
          })), Rh()) {
          if (ST) return {
            kind: "Zh"
          }
        } else At();
        const Vh = performance.now();
        let Oh = () => {};
        Rh() || (Oh = function(hh, bh) {
          zh(), hh || dh || null !== ph && "ok" !== ph || (dh = !0, (0, th.rb)("wasm_boot_wait", performance.now(), `${Lh}:${bh()}:${(0,mh.f)()}`)), Sh++;
          let Bh = !1;
          return () => {
            Bh || (Bh = !0, Sh--)
          }
        }(cn, cb.j), null === Zh || void 0 === Zh || Zh.addEventListener("abort", Oh, {
          once: !0
        }));
        const oh = await en;
        if (Oh(), null === Zh || void 0 === Zh || Zh.removeEventListener("abort", Oh), null === oh) return {
          kind: "stopped"
        };
        var Kh;
        if (function(hh) {
            var bh, Bh;
            if (wh.c.markGameEngineConstructed(), Qh) return;
            Qh = !0;
            const xh = Math.max(hh, null !== (bh = Ch) && void 0 !== bh ? bh : hh);
            (0, lh.f)("ready", Math.max(0, (null !== (Bh = ih) && void 0 !== Bh ? Bh : xh) - xh) / 1e3)
          }(Vh), Rh() || (null !== ih && null !== Yh ? (0, th.rb)("wasm_core_ready", Yh) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), hh.target.session && un(hh.target.session.gameNameWithVariation)), await xh, !bh() && !Rh()) null === (Kh = nh) || void 0 === Kh || Kh.rematched(), hh = await Bh(), Hh = performance.now();
        if (Rh()) return {
          kind: "Zh"
        };
        const Wh = await async function(hh) {
          var bh, Bh, xh;
          let {
            signal: Vh,
            rejoin: kh = null,
            early: Oh,
            pageReady: vh
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Vh && void 0 !== Vh && Vh.aborted) throw new DOMException("the join was left", "AbortError");
          const Zh = (Rh = HW, nh = performance.now(), null !== Rh && nh - Rh < HO);
          var Rh, nh;
          HW = null;
          const oh = new AbortController,
            Wh = null !== (bh = null === (Bh = hh.session) || void 0 === Bh ? void 0 : Bh.gameNameWithVariation) && void 0 !== bh ? bh : null;
          Rf(Wh), hH({
            controller: oh,
            game: Wh
          }), tW = null, null === (xh = mW) || void 0 === xh || xh.abort(), mW = null, lW = !1, CW = null, iW.clear();
          const Th = () => {
            (0, kB.m)(oh, (0, kB.i)(Vh))
          };
          null === Vh || void 0 === Vh || Vh.addEventListener("abort", Th, {
            once: !0
          }), At();
          try {
            var Hh, fh, Xh, Kh, mh, wh, lh, Ch, ih;
            const bh = await en;
            if (null === bh || bh.isStopped || pT) throw new Error("no core is running to join a game with");
            const Bh = (0, XO.c)(null !== (Hh = null === (fh = hh.session) || void 0 === fh ? void 0 : fh.gameNameWithVariation) && void 0 !== Hh ? Hh : null);
            let xh = rT(null !== (Xh = null === Oh || void 0 === Oh ? void 0 : Oh.answered()) && void 0 !== Xh ? Xh : null);
            if (bh.warmBeforeJoin(Bh, mO.e.Play, xh), hh.session && null !== fo) {
              const bh = await ET(fo.join(hh.session.gameNameWithVariation), oh.signal);
              if ((0, nk.m)("webgpuloss")) {
                const Bh = hh.session.gameNameWithVariation,
                  xh = fo.couldntRunInJoinedGame();
                (0, VZ.d)((hh => hh.noteWasmJoin(Bh, bh, xh)))
              }
              if (null !== bh) throw new ob.b(bh)
            } else null !== fo && await ET(fo.joinWithoutGame(), oh.signal);
            bh.setAmbient((Qh = CV.shaderPackPage.presetLabel(!0 === (null === (Kh = fo) || void 0 === Kh ? void 0 : Kh.runsInJoinedGame())), pV({
              flagOn: (0, iV.j)(),
              forced: (0, iV.m)(),
              gpuOff: (0, YV.c)(),
              mobile: "undefined" !== typeof window && (0, fV.isMobile)(),
              preset: Qh,
              debug: (0, iV.h)(),
              tier: (0, iV.q)(),
              armB: (0, iV.d)()
            })));
            const [, , , {
              joinRoom: Vh
            }] = await ET((0, hB.b)(Promise.all([(0, hb.j)(bh), AT(hh), null === vh || void 0 === vh ? void 0 : vh(), sT(), Ko()]), oh.signal), oh.signal);
            (0, th.rb)("wasm_join_ready", performance.now());
            const Rh = hh.session,
              nh = Rh ? {
                ...wH,
                attachSocket: bh => {
                  const Bh = pH(bh, hh.endpoint);
                  var xh;
                  null !== Bh && (BW = {
                    conn: Bh,
                    info: Rh
                  }, null === (xh = xW) || void 0 === xh || xh(Rh.playerDbId));
                  return Bh
                }
              } : wH,
              Wh = (0, hB.d)(oh.signal),
              Th = {
                ...nh,
                attachSocket: hh => (Wh(), nh.attachSocket(hh)),
                seatTaken: hh => {
                  const Vh = rT(hh);
                  Eo === oh && Vh !== xh && (xh = Vh, bh.warmBeforeJoin(Bh, mO.e.Play, Vh))
                }
              },
              Yh = await Vh(Th, hh, {
                signal: oh.signal,
                early: Oh
              }).finally(Wh).catch((hh => {
                throw function(hh) {
                  if (!(hh instanceof Bb.d)) return hh;
                  if ("roomError" === hh.stage && null !== CW) return UT(new Bb.d(hh.message, hh.stage, hh.code, CW), hh);
                  const bh = "closed" === hh.stage && null !== fW ? iW.get(fW.conn) : void 0;
                  return void 0 === bh ? hh : UT(new Bb.d(hh.message, hh.stage, bh.code, null, hh.socketOpened), hh)
                }(hh)
              }));
            if (Eo !== oh) throw Yh.leave(), new DOMException("the join was left", "AbortError");
            vH(Yh), (0, Bv.e)().join(), null === (mh = ho) || void 0 === mh || mh.newGame();
            const Lh = function(hh, bh) {
              var Bh, xh;
              const {
                session: Vh
              } = hh, kh = void 0 === Vh ? hh.joinOptions.lobbyName : Vh.lobbyName;
              return {
                endpoint: hh.endpoint,
                game: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.gameNameWithVariation) && void 0 !== Bh ? Bh : hh.roomName,
                lobby: String(null !== kh && void 0 !== kh ? kh : null),
                sessionId: bh,
                postCookies: null !== (xh = hh.postCookies) && void 0 !== xh ? xh : null
              }
            }(hh, Yh.seat.sessionId);
            Mo.set(Yh, Lh), QO(Lh);
            const ph = performance.now(),
              dh = {
                conn: Yh.conn,
                rejoin: kh,
                game: null !== (wh = null === (lh = hh.session) || void 0 === lh ? void 0 : lh.gameNameWithVariation) && void 0 !== wh ? wh : "",
                joinedAt: ph,
                rejoinedAt: Zh ? ph : null,
                overflow: null
              };
            kW = dh,
              function(hh, bh) {
                FH();
                const Bh = {
                  route: new sv(bh, sT),
                  roomId: hh.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new hV({
                    reconnect: (hh, bh, xh, Vh) => async function(hh, bh, Bh, xh, Vh) {
                      const {
                        roomId: kh,
                        roomToken: Oh
                      } = qH(hh, bh), vh = an;
                      if (null === vh || vh.isStopped || pT) throw new Error("no core is running to resume the game on");
                      const [{
                        resumeRoom: Zh
                      }, Rh] = await ET(Promise.all([sT(), hh.route.next(Bh)]), Bh), {
                        endpoint: nh,
                        asked: oh,
                        sharesConnection: Wh,
                        maybeSlow: Th
                      } = Rh;
                      oh && Vh();
                      const Hh = {
                        ...wH,
                        attachSocket: bh => OW !== hh || 0 === hh.heldConn ? (bh.close(), null) : pH(bh, nh, !0)
                      };
                      try {
                        const bh = await Zh(Hh, nh, kh, Oh, {
                          signal: Bh,
                          onAttached: () => {
                            xh(Th)
                          },
                          sharesQuestionConnection: Wh
                        });
                        return hh.route.onSeatTaken(nh), bh
                      } catch (th) {
                        throw hh.route.onAttemptFailed(nh, th), th
                      }
                    }(Bh, hh, bh, xh, Vh),
                    releaseSeat: hh => {
                      !async function(hh, bh) {
                        const {
                          roomId: Bh,
                          roomToken: xh
                        } = qH(hh, bh);
                        try {
                          const {
                            leaveHeldSeat: bh
                          } = await sT();
                          await bh(hh.route.endpoint, Bh, xh)
                        } catch (Vh) {
                          console.warn(`${xn} the held seat of a game left while it reconnected couldn't be released`, Vh)
                        }
                      }(Bh, hh)
                    },
                    isLive: () => OW === Bh && null !== kW && !pT,
                    dN: hh => {
                      TW = hh, gH()
                    },
                    onReconnected: hh => {
                      ! function(hh, bh) {
                        const Bh = Ao;
                        if (null !== Bh && Bh !== hh) {
                          const xh = Mo.get(Bh);
                          void 0 !== xh && Mo.set(hh, {
                              ...xh,
                              endpoint: bh
                            }), WT === Bh && (WT = hh),
                            function(hh, bh) {
                              zB === hh && (zB = bh)
                            }(Bh, hh), hT.resumed(Bh, hh), Bh.detach()
                        }
                        vH(hh)
                      }(hh, Bh.route.endpoint)
                    },
                    onLanded: () => {
                      Bh.route.onDropEnded("back")
                    },
                    onGaveUp: (hh, bh) => {
                      ! function(hh, bh, Bh) {
                        var xh, Vh;
                        console.warn(`${xn} gave up reconnecting (${Bh.reason}, ${Bh.attempts} attempts)`, Bh.lastError), (0, ZV.reportReconnectGaveUp)(Bh, qn);
                        const kh = null !== (xh = null === (Vh = kW) || void 0 === Vh ? void 0 : Vh.rejoin) && void 0 !== xh ? xh : null;
                        sH(hh, "gaveUp"), RH();
                        const Oh = {
                          code: hh.dropCode,
                          name: null,
                          reason: tn,
                          canReconnect: !bh,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        mH(Oh, bh ? null : kh, !1, {
                          reasonKey: fn,
                          canPlayAgain: bh
                        })
                      }(Bh, hh, bh)
                    }
                  })
                };
                OW = Bh, null !== vW && vW.conn === hh.conn && Bh.resume.onInitialInfo(vW)
              }(Yh, hh.endpoint), performance.mark(Nv.f), null === (Ch = GW) || void 0 === Ch || Ch.joined(), null === (ih = yW) || void 0 === ih || ih.joined(), (0, th.rb)("wasm_joined", ph), ZT.reach("joined", ph), bh.warmBeforeJoin(new Uint32Array, mO.e.Joined), setTimeout((() => {
                Ao === Yh && (0, th.x)()
              }), 0), eT(), console.info(`${xn} joined ${hh.roomName} as ${Yh.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Ih = tW;
            tW = null, null !== Ih && WH(dh, Ih.mask, Ih.frames);
            const Jh = iW.get(Yh.conn);
            return iW.clear(), void 0 !== Jh && (vH(null), KH(Yh.conn, Jh.code, Jh.reason)), Yh
          } finally {
            var Yh;
            null === Vh || void 0 === Vh || Vh.removeEventListener("abort", Th), Eo === oh && OH(Ao, null), (null === (Yh = fW) || void 0 === Yh ? void 0 : Yh.join) === oh && (fW = null)
          }
          var Qh
        }(hh.target, {
          signal: Zh,
          rejoin: kh(hh.target),
          early: nh,
          pageReady: vh
        });
        return Th = !0, {
          kind: "joined",
          game: Wh
        }
      } catch (Jh) {
        if (Jh instanceof DOMException && "AbortError" === Jh.name || Rh()) return {
          kind: "Zh"
        };
        if (pT) return {
          kind: "stopped"
        };
        if (lW && (lW = !1, await Oh().catch((hh => {
            console.warn(`${xn} the cached traffic code could not be dropped`, hh)
          }))), !ST && null === await en) return {
          kind: "stopped"
        };
        if (Jh instanceof ob.b) return Vh(Jh, performance.now() - Hh), {
          kind: "failed",
          error: Jh,
          reloading: !1
        };
        const hh = Jh instanceof Bb.d && Jh.code === xh.e.outdatedVersion.code,
          bh = () => null === Ao,
          Bh = await Yf({
            site: ZV.JOIN_SITE,
            error: Jh,
            outdated: hh
          }, (() => {
            Vh(Jh, performance.now() - Hh)
          }), {
            stillWanted: bh
          });
        return {
          kind: "failed",
          error: Jh,
          reloading: Bh
        }
      } finally {
        var Ih;
        Th || Wh.end(), EO.b.releaseHold(oh);
        const hh = null === (Ih = nh) || void 0 === Ih ? void 0 : Ih.release();
        hh && (0, ZV.reportUnusedSeat)(hh, qn)
      }
    }

    function rT(hh) {
      return hh ? function(hh, bh) {
        const Bh = hh.room.metadata;
        if ("object" !== typeof Bh || null === Bh || !("lightingOverride" in Bh)) return;
        const xh = Bh.lightingOverride;
        return "boolean" === typeof xh ? xh : null === xh ? bh : void 0
      }(hh, Tb.d.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function UT(hh, bh) {
      return hh.stack = bh.stack, hh
    }

    function AT(hh) {
      return hh.session ? En.forJoin(hh.session.gameNameWithVariation) : Promise.resolve()
    }

    function MT(hh, bh) {
      En.ahead(hh, bh)
    }

    function ET(hh, bh) {
      return (0, kB.w)(bh), new Promise(((Bh, xh) => {
        const Vh = () => {
          xh((0, kB.i)(bh))
        };
        bh.addEventListener("abort", Vh, {
          once: !0
        }), hh.then((hh => {
          bh.removeEventListener("abort", Vh), Bh(hh)
        }), (hh => {
          bh.removeEventListener("abort", Vh), xh(hh)
        }))
      }))
    }

    function uT() {
      hH(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function hH(hh) {
      var bh, Bh, xh;
      let Vh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var kh;
      (null !== Ao && kH(), Yt(null === hh ? "left" : "replaced"), null === hh && ZT.done(), null === (bh = yW) || void 0 === bh || bh.left(), function() {
        const hh = OW;
        null !== hh && sH(hh, "left")
      }(), null === rn || rn.left) || (rn.left = !0, null === (kh = (0, hb.h)()) || void 0 === kh || kh.socketLeft(), (0, Th.p)({
        websocketUrl: null
      }));
      Eo && (0, kB.m)(Eo, new DOMException("the join was left", "AbortError")), RH(null !== hh), null === (Bh = fo) || void 0 === Bh || Bh.leave();
      const Oh = Ao;
      null !== hh && EO.b.setGame(hh.game), OH(null, null !== (xh = null === hh || void 0 === hh ? void 0 : hh.controller) && void 0 !== xh ? xh : null), (0, Bv.e)().leave(Vh), null === Oh || void 0 === Oh || Oh.leave(), null === hh && (xH = !0, VH()), ZH(0), (0, Eb.d)()
    }

    function bH() {
      return null !== an && 0 !== (an.headerWord(kx.Z.LoadSteps) & kx.fb.PlayerBound) && Dt() && !KT.isShown()
    }

    function BH() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const bh = performance.now();
      return (0, ex.m)(hh, bh - XW, bh - KW)
    }
    let xH = !1;

    function VH() {
      const hh = an;
      !xH || so || CT || (xH = !1, pT || null === hh || hh.isStopped || hh.releaseLeftGame())
    }

    function kH() {
      if (null !== DW) try {
        DW.joinedGameChanging()
      } catch (hh) {
        Tt(hh)
      }
    }

    function OH(hh, bh) {
      if (null !== bh && bh !== Eo && (fT = document.hidden), null === hh) XT.end(), dW.left();
      else if (null === Ao) {
        var Bh;
        XT.join(bH), dW.joined(performance.now(), !0 === (null === (Bh = fo) || void 0 === Bh ? void 0 : Bh.runsInJoinedGame()))
      }
      var xh;
      hh !== Ao && (kH(), null !== Ao && WT !== hh && (! function() {
        try {
          (0, Ak.p)()
        } catch (hh) {
          (0, Ak.K)("frame", hh), console.error(`${xn} the quality steps stopped`, hh)
        }
      }(), null === (xh = OT) || void 0 === xh || xh.left(), OT = null));
      Ao = hh, Eo = bh, TT.joined(hh), null === Ao && null === Eo || (xH = !1), null === Ao && null === Eo && EO.b.setGame(void 0)
    }

    function vH(hh) {
      OH(hh, Eo)
    }

    function ZH(hh) {
      const bh = an;
      return null !== Yn && !pT && null !== bh && !bh.isStopped && (!!Yn(Bb.k, 0, (0, Bb.A)(hh)) && (Do = !0, 0 === hh || so || wt(bh, !1, "all"), !0))
    }

    function RH() {
      var hh, bh;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, HV.g)();
      const Bh = null !== (hh = null === (bh = kW) || void 0 === bh ? void 0 : bh.overflow) && void 0 !== hh ? hh : null;
      kW = null, null !== Bh && (0, ZV.reportEventOverflow)(Bh, qn)
    }

    function nH() {
      null !== Ao || null !== Eo ? uT(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : dH()
    }

    function oH(hh, bh) {
      console.warn(`${xn} the event buffer refused records in ${bh} frames (categories ${hh})`), pT || (null !== kW ? WH(kW, hh, bh) : null !== Eo && function(hh, bh, Bh) {
        var xh;
        const Vh = function(hh, bh) {
          return null === hh ? "drop" : hh.activated ? "keep" : 0 !== (bh & kx.Q.NetSession) ? "fail" : "drop"
        }((null === (xh = fW) || void 0 === xh ? void 0 : xh.join) === hh ? fW : null, bh);
        "keep" === Vh ? tW = {
          mask: bh,
          frames: Bh
        } : "fail" === Vh && (0, kB.m)(hh, new Error("the join's net session was lost to an event overflow"))
      }(Eo, hh, bh))
    }

    function WH(hh, bh, Bh) {
      const xh = hh.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      xh.frames += Bh, xh.acks++, xh.mask |= bh;
      const Vh = function(hh, bh, Bh) {
        if (0 === (hh & kx.Q.NetSession)) return "none";
        const xh = null !== bh.rejoinedAt && Bh - bh.rejoinedAt < tO;
        return null === bh.rejoin || xh ? "fail" : "rejoin"
      }(bh, hh, performance.now());
      "none" !== Vh && queueMicrotask((() => {
        if (kW !== hh) return;
        const bh = "rejoin" === Vh && BH();
        xh.outcome = bh ? "rejoined" : "failed", mH(function(hh, bh) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: hh,
            automaticallyReconnect: bh,
            requiresRefresh: !1
          }
        }(null !== hh.rejoin, bh), hh.rejoin, bh), uT(), bh && (HW = performance.now())
      }))
    }

    function TH() {
      lT && function(hh, bh) {
        let {
          mesh: Bh,
          worldgen: xh,
          modelPool: Vh
        } = hh;
        "landingPage" === bh ? (null === Bh || void 0 === Bh || Bh.stopWorkers(), null === xh || void 0 === xh || xh.stopWorker(), null === Vh || void 0 === Vh || Vh.stopWorkers()) : ((0, Tb.i)(bh) || "inGame" === bh) && (null === Bh || void 0 === Bh || Bh.restartWorkers(), null === Vh || void 0 === Vh || Vh.startWorkers())
      }({
        mesh: ho,
        worldgen: An,
        modelPool: Ro
      }, Tb.d.get("gameState"))
    }

    function HH(hh) {
      CT = hh, iT && tH(iT, hh), VH()
    }

    function tH(hh, bh) {
      hh.style.visibility = bh ? "visible" : "hidden"
    }

    function fH(hh) {
      var bh;
      const Bh = hh.roomName,
        xh = null !== (bh = hh.joinOptions.lobbyName) && void 0 !== bh ? bh : null;
      return () => {
        yT(Bh, xh)
      }
    }

    function XH() {
      return Bh.e(160).then((() => Bh(56029))).then((hh => {
        let {
          invalidateGuestTrafficCode: bh
        } = hh;
        return bh()
      })).catch((hh => {
        console.warn(`${xn} the cached traffic code could not be dropped`, hh)
      }))
    }

    function KH(hh, bh, Bh) {
      var Vh, kh, Oh;
      let vh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (pT) return;
      if ((null === (Vh = kW) || void 0 === Vh ? void 0 : Vh.conn) !== hh) return void(null !== Eo && iW.set(hh, {
        code: bh,
        reason: Bh
      }));
      Yt("lost");
      const Zh = (null === (kh = WT) || void 0 === kh ? void 0 : kh.conn) !== hh,
        {
          rejoin: Rh,
          game: nh,
          joinedAt: oh
        } = kW;
      RH(), FH();
      const Wh = (0, uh.g)(bh, (0, wO.e)(hh));
      if (console.info(`${xn} the game's connection closed with code ${bh} (${null!==(Oh=Wh.name)&&void 0!==Oh?Oh:"unrecognised"})`), bh === xh.e.gameOrPluginKick.code || vh || (0, ZV.reportDisconnect)(Wh, qn, {
          closeReason: Bh,
          sinceJoinedMs: performance.now() - oh,
          game: nh
        }), Wh.requiresRefresh) {
        const hh = "outdatedVersion" === Wh.name,
          Bh = new Error(`the game's connection closed with code ${bh}`),
          xh = () => null === kW && null === Eo;
        return void Yf({
          site: ZV.JOIN_SITE,
          error: Bh,
          outdated: hh
        }, (() => {
          xh() && mH(Wh, null, !1)
        }), {
          stillWanted: xh
        })
      }
      const Th = Wh.canReconnect ? Rh : null,
        Hh = null !== Th && (Wh.automaticallyReconnect || Zh && fT && "inactivity" === Wh.name) && BH(bh);
      mH(Wh, Th, Hh)
    }

    function mH(hh, bh, Bh) {
      var Vh;
      let kh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (LT) return;
      EO.b.unwantedLeave(Bh && null !== bh && 0 === wW.size), null === (Vh = mW) || void 0 === Vh || Vh.abort();
      const Oh = new AbortController;
      mW = Oh;
      const vh = null === bh ? null : () => {
        Oh.signal.aborted || (Oh.abort(), bh())
      };
      if (Bh && null !== vh) {
        const bh = hh.code === xh.e.roomOutOfMemory.code;
        XW = performance.now(), bh && (KW = XW);
        const Bh = new jB.d(ex.e, (() => {
          XW = performance.now(), bh && (KW = XW), vh()
        }));
        Oh.signal.addEventListener("abort", (() => {
          Bh.stop()
        }))
      }
      const Zh = {
        code: hh.code,
        name: hh.name,
        reason: hh.reason,
        reasonKey: kh.reasonKey,
        reconnect: vh,
        reconnecting: Bh,
        requiresRefresh: hh.requiresRefresh,
        canPlayAgain: kh.canPlayAgain
      };
      if (wW.size > 0)
        for (const xh of [...wW]) try {
          xh(Zh)
        } catch (Rh) {
          console.error(`${xn} an unwanted-leave listener threw`, Rh)
        } else Nb((0, Qb.h)(hh, null !== vh, Bh), Oh.signal).then((bh => {
          bh && (null !== vh ? vh() : hh.requiresRefresh && (0, Wb.f)())
        }))
    }
    const wH = {
      attachSocket: hh => pH(hh),
      onConnection: hh => (YW.add(hh), () => {
        YW.delete(hh)
      }),
      sendRaw: (hh, bh) => {
        const Bh = rn;
        return null !== Bh && Bh.conn === hh && Gt(Bh, bh)
      },
      leaveRoom: ZH,
      closeSocket: hh => {
        var bh;
        (null === (bh = rn) || void 0 === bh ? void 0 : bh.conn) === hh && dH()
      },
      flushNet: IH
    };

    function lH(hh) {
      var bh;
      let {
        aux: Bh,
        payload: xh
      } = hh;
      null === (bh = an) || void 0 === bh || bh.queueOptions(Bh, xh)
    }

    function CH(hh, bh) {
      lH(function(hh, bh) {
        return Sv = hh ? {
          preventMovement: bh
        } : null, hh ? av(bh) : {
          aux: Vx.wc.AdEnd,
          payload: Jv
        }
      }(hh, bh))
    }

    function iH(hh) {
      var bh;
      Po = hh, null === (bh = an) || void 0 === bh || bh.setUiPrefs(hh)
    }

    function YH(hh, bh) {
      sn.setMaster(hh, bh)
    }

    function QH(hh) {
      var bh;
      ro = hh, null === (bh = an) || void 0 === bh || bh.setEnvPrefs(hh)
    }

    function LH(hh) {
      var bh;
      Uo = hh, null === (bh = an) || void 0 === bh || bh.setLookPrefs(hh)
    }

    function pH(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(hh.url).origin,
        xh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (hh.readyState === WebSocket.CLOSING || hh.readyState === WebSocket.CLOSED) return console.warn(`${xn} a closing or closed socket can't be attached`), null;
      const Vh = an;
      if (!Vh || Vh.isStopped) return console.warn(`${xn} no core is running to attach a socket to`), hh.close(), null;
      if (null === (0, hb.h)()) return console.warn(`${xn} the game has not started to attach a socket to`), hh.close(), null;
      if (Yo > Vx.J) return console.warn(`${xn} this core has attached all the sockets it can; reload to play on`), hh.close(), null;
      if (Do && !so && (wt(Vh, !1, "all"), Vh.isStopped || pT)) return hh.close(), null;
      dH();
      const kh = Yo++;
      if (!jH(Vh, "open", kh, xh ? Vx.tc.Resume : 0)) return hh.close(), null;
      xh || (yo = {
        at: performance.now(),
        lastMessageAt: null,
        bytes: 0,
        zZ: Vh.headerWord(kx.Z.PingSent)
      }, Mb.c.reset()), fW = null === Eo ? null : {
        join: Eo,
        conn: kh,
        activated: !1
      }, hh.binaryType = "arraybuffer";
      const Oh = new bV((() => {
          ! function(hh, bh, Bh) {
            const xh = rn !== bh || hh.isStopped ? null : aH(bh, Tn);
            if (null === xh) return;
            xh.held.route.onSilent(Bh), bh.detach(), rn = null, SH(hh, bh, Tn, "", !0), bh.ws.close()
          }(Vh, vh, Oh)
        })),
        vh = {
          ws: hh,
          conn: kh,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: xh,
          token: null,
          detach: () => {
            Oh.dispose(), hh.removeEventListener("message", Zh), hh.removeEventListener("open", Rh), hh.removeEventListener("close", nh)
          }
        },
        Zh = hh => {
          if (hh.data instanceof ArrayBuffer) {
            var bh, Bh;
            const Zh = new Uint8Array(hh.data);
            var xh;
            if (Oh.heard(), (null === (bh = kW) || void 0 === bh ? void 0 : bh.conn) === kh) null === (xh = OW) || void 0 === xh || xh.route.onHeard(Oh.heardForMs);
            yo.lastMessageAt = performance.now(), yo.bytes += Zh.byteLength, vh.token = null !== (Bh = (0, BV.h)(Zh)) && void 0 !== Bh ? Bh : vh.token,
              function(hh, bh, Bh) {
                Hf(hh, (() => {
                  hh.rings.net.writeFrame(bh, Bh) || hh.crash(Fx.r, `a socket frame of ${Bh.byteLength} bytes did not fit the net-in ring`)
                }));
                const xh = hh.rings.net.cursor >= Wn;
                !wf() && (xh || hh.netWrittenSinceFrame >= nn) && wt(hh, !1, document.hidden ? "all" : "budget", !0, "socket");
                Cf(hh)
              }(Vh, kh, Zh)
          }
        },
        Rh = () => {
          xh || (0, th.rb)("wasm_socket_open", performance.now());
          for (const bh of vh.pending.splice(0)) hh.send(bh);
          vh.pendingBytes = 0
        },
        nh = hh => {
          if (rn === vh && Vh.rings.net.cursor > 0 && wt(Vh, !1, "all"), rn === vh) {
            if (vh.detach(), rn = null, SH(Vh, vh, hh.code, hh.reason) || JH(Vh, vh)) return;
            jH(Vh, "close", kh), NH(kh, vh.left), KH(kh, hh.code, hh.reason)
          }
        };
      return hh.addEventListener("message", Zh), hh.addEventListener("open", Rh), hh.addEventListener("close", nh), rn = vh, null === (bh = (0, hb.h)()) || void 0 === bh || bh.socketAttached(kh), (0, Th.p)({
        websocketUrl: Bh
      }), kh
    }

    function dH() {
      const hh = rn;
      if (!hh) return;
      const bh = an,
        Bh = hh.resume;
      Bh && (IH(), rn !== hh) || (rn = null, hh.detach(), hh.ws.close(), null !== bh && (JH(bh, hh) || Bh && SH(bh, hh, Hn)) || (null !== bh && jH(bh, "close", hh.conn), NH(hh.conn, hh.left)))
    }

    function IH() {
      const hh = an;
      null !== hh && !hh.isStopped && !pT && !so && hh.rings.net.cursor > 0 && wt(hh, !1, "all")
    }

    function JH(hh, bh) {
      var Bh;
      if (!bh.resume) return !1;
      const xh = OW;
      return null !== xh && null !== bh.token && "" !== bh.token && (xh.pendingHold = {
        conn: bh.conn,
        token: `${xh.roomId}:${bh.token}`,
        silent: !1
      }), jH(hh, "close", bh.conn), null === (Bh = (0, hb.h)()) || void 0 === Bh || Bh.socketDetached(bh.conn), !0
    }

    function SH(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const kh = aH(bh, Bh);
      if (null === kh) return !1;
      const {
        held: Oh,
        token: vh,
        game: Zh,
        joinedAt: Rh
      } = kh;
      if (!jH(hh, "close", bh.conn, Vx.P.Held)) return !0;
      console.warn(`${xn} the game's connection ${Vh?"went silent":`dropped with code ${Bh}`}, holding it`);
      const nh = {
        closeReason: xh,
        sinceJoinedMs: performance.now() - Rh,
        game: Zh
      };
      return (0, ZV.reportDisconnect)((0, uh.g)(Bh), qn, nh, Vh ? "silent" : void 0), Oh.heldConn = bh.conn, Oh.dropCode = Bh, Oh.pendingHold = {
        conn: bh.conn,
        token: `${Oh.roomId}:${vh}`,
        silent: Vh
      }, so || wt(hh, !1, "all"), !0
    }

    function aH(hh, bh) {
      const Bh = OW,
        Vh = kW,
        kh = hh.token;
      return null === Bh || null === Vh || pT || hh.left || Vh.conn !== hh.conn || null === kh || "" === kh ? null : (0, xh.m)(bh) && Bh.resume.canHoldSeat() ? {
        held: Bh,
        token: kh,
        game: Vh.game,
        joinedAt: Vh.joinedAt
      } : null
    }

    function NH(hh, bh) {
      var Bh;
      null === (Bh = (0, hb.h)()) || void 0 === Bh || Bh.closeGame(hh), (0, Iv.b)().close(hh), bh || (0, Th.p)({
        websocketUrl: null
      })
    }

    function gH() {
      const hh = TW;
      if (null === hh) return;
      const bh = (0, hb.h)();
      pT || null === bh || bh.dN(hh) ? TW = null : performance.now() - jo.pause >= Kn && (jo.pause = performance.now(), console.warn(`${xn} the cmd ring had no room for SetPaused(${hh}): written before the next frame`))
    }

    function FH() {
      const hh = OW;
      OW = null, null === hh || void 0 === hh || hh.resume.dispose()
    }

    function sH(hh, bh) {
      var Bh, xh;
      const {
        heldConn: Vh
      } = hh, kh = hh.resume.resumingConn;
      hh.heldConn = 0, hh.pendingHold = null, OW === hh && (OW = null), hh.route.onDropEnded("left" === bh ? "left" : "lost"), "left" === bh ? hh.resume.leave() : hh.resume.dispose(), 0 === WW || (null === (Bh = rn) || void 0 === Bh ? void 0 : Bh.conn) !== WW || "left" === bh && (null === (xh = Ao) || void 0 === xh ? void 0 : xh.conn) === WW || DH(WW), "gaveUp" === bh && 0 !== kh && DH(kh), 0 !== Vh && "refused" !== bh && (console.info(`${xn} the game held through its drop ${"left"===bh?"was left":"is given up"}`), null === an || an.isStopped || jH(an, "close", Vh), NH(Vh, !1))
    }

    function qH(hh, bh) {
      const Bh = bh.indexOf(":");
      return {
        roomId: Bh < 0 ? hh.roomId : bh.slice(0, Bh),
        roomToken: bh.slice(Bh + 1)
      }
    }

    function zH(hh) {
      (0, Kh.logClientMeasurement)("join_preload", hh, {
        client: "wasm"
      })
    }

    function cH(hh) {
      var bh;
      vW = hh;
      const Bh = hh.replayOffer && oW !== hh.conn;
      nW = Bh ? hh.conn : 0, ZW = Bh || RW.has(hh.conn) ? 0 : hh.conn, ch.admitted(), hh.conn === WW && (WW = 0);
      const xh = OW;
      null !== xh && (null === (bh = kW) || void 0 === bh ? void 0 : bh.conn) === hh.conn && xh.resume.onInitialInfo(hh)
    }

    function DH(hh) {
      var bh;
      const Bh = rn;
      (null === Bh || void 0 === Bh ? void 0 : Bh.conn) === hh && (Bh.left = !0, null === (bh = (0, hb.h)()) || void 0 === bh || bh.socketLeft(), (0, Th.p)({
        websocketUrl: null
      }), ZH(hh) ? setTimeout((() => {
        rn === Bh && dH()
      }), Bb.h) : dH())
    }

    function jH(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vh = !1;
      return Hf(hh, (() => {
        const {
          net: kh
        } = hh.rings;
        Vh = "open" === bh ? kh.writeOpen(Bh, xh) : kh.writeClose(Bh, xh), Vh || hh.crash(Fx.r, `a socket ${bh} did not fit the net-in ring`)
      })), Vh
    }

    function eH(hh, bh) {
      let {
        decline: Bh,
        detail: xh,
        details: Vh,
        facts: kh
      } = bh, Oh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const vh = "noContext" === Bh ? "noContext" : "blockedAfterLoss" === Bh ? "graphicsLost" : hh;
      (0, ZV.showUnsupported)(vh, "unsupported", xh, {
        details: {
          ...Vh,
          decline: Bh
        },
        stillNone: Oh,
        facts: kh
      })
    }
    const GH = 1500;

    function yH(hh) {
      return (0, Kx.y)(hh) && (0, Kx.A)(hh)
    }

    function PH(hh, bh) {
      const Bh = (0, Kx.A)(hh),
        xh = Bh ? (0, Kx.Rb)() : "",
        Vh = (0, Kx.ub)(xh),
        kh = (0, Kx.wb)(xh),
        Oh = Vh || bh && !kh ? "blockedAfterLoss" : Bh ? "noContext" : "unsupported",
        vh = `No WebGPU or WebGL2, and WebGL1 lacks ${hh.missing.join(", ")}`;
      return {
        decline: Oh,
        detail: "" === xh ? vh : `${vh}; ${xh}`,
        details: {
          missing: hh.missing.join(",")
        },
        facts: {
          lostInTab: String(bh),
          lastDrew: dv(),
          glOnPage: iv()
        },
        retries: "unsupported" !== Oh && lT,
        saysBlocked: Vh,
        saysOff: kh
      }
    }
    const rH = "; again after a reload";

    function UH() {
      try {
        Pt()
      } catch (hh) {
        console.warn(`${xn} stopping before the reload threw`, hh)
      }
    }

    function AH(hh) {
      console.warn(`${xn} ${hh}: reloading once more onto the wasm client`), (0, fv.r)(), Xt()
    }

    function MH() {
      return lT && "address" !== Ub.m.reason
    }

    function EH(hh, bh, Bh, xh) {
      return aW(hh, bh, Bh, xh)
    }

    function uH() {
      null === FW || null === an || an.isStopped || pT || null !== oo || null === Yn || (oo = FW(Yn, Bt, xt().follow))
    }

    function ht() {
      var hh, bh, Bh;
      return null !== (hh = null === (bh = gn) || void 0 === bh || null === (Bh = bh.textures) || void 0 === Bh ? void 0 : Bh.files()) && void 0 !== hh ? hh : null
    }

    function bt(hh) {
      xt().follow((bh => {
        null !== bh && Promise.all([Promise.all([Bh.e(300), Bh.e(64)]).then((() => Bh(56093))), (0, fv.Z)()]).then((hh => {
          let [{
            followPagePackFiles: Bh
          }, xh] = hh;
          const Vh = null === xh || (0, Kx.y)(xh) ? "webgl" : xh.backend;
          Bh(bh, MO.i, Vh, (hh => {
            MO.i.setPageFiles(hh)
          }), Bt)
        }), (bh => {
          console.warn(`${xn} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, bh), hh()
        }))
      }))
    }

    function Bt(hh, bh) {
      console.warn(`${xn} ${hh}`, bh)
    }

    function xt() {
      return Nn ??= new bZ({
        load: hh => Promise.all([Bh.e(300), Bh.e(79)]).then((() => Bh(56095))).then((bh => {
          let {
            startPageTexturePackFeed: Bh
          } = bh;
          return Bh(Bt, hh)
        })),
        store: Gh.c,
        report: hh => {
          en.then((() => {
            (0, ZV.reportTexturePackFeedLoadFailure)(hh, qn)
          }))
        }
      }), Nn
    }
    EH.barRows = (hh, bh) => aW.barRows(hh, bh), EH.textStamp = () => aW.textStamp();
    const Vt = hh => xt().follow(hh);

    function kt() {
      return xt().loaded()
    }
    const Ot = function(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Vh = 0;
        return async function(kh, Oh) {
          let vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Zh = ++Vh,
            Rh = xh() + bh,
            nh = await
          function(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((xh => {
              const Vh = setTimeout((() => {
                xh(null), hh.then((hh => {
                  null !== hh && (hh.joinedWithout(), Bh(hh))
                }))
              }), bh);
              hh.then((hh => {
                clearTimeout(Vh), xh(hh)
              }))
            }))
          }(hh(kh), bh, (hh => {
            Zh === Vh && vh() && Oh(hh, xh() + bh).catch((hh => {
              Bh("the texture pack step after the join failed", hh)
            }))
          }));
          return null === nh ? null : Oh(nh, Rh)
        }
      }((hh => (0, sb.i)(hh) ? xt().request() : xt().forJoin()), hZ.b, Bt),
      vt = function(hh, bh) {
        let Bh = !1;
        return {
          setGamePackConfirm: hh => {
            Bh = null !== hh, bh(hh)
          },
          packStep: (bh, xh, Vh) => hh(bh, xh, (() => Bh && Vh()))
        }
      }(Ot, (hh => {
        xt().setGamePackConfirm(hh)
      }));

    function Zt(hh) {
      vt.setGamePackConfirm(hh)
    }

    function Rt() {
      if (pT || null !== DW || null === sW || null === cW) return;
      const {
        backend: hh,
        canvas: bh,
        fallbackReason: Bh,
        adapterVendor: xh
      } = cW, Vh = sW;
      sW = null;
      try {
        DW = Vh({
          backend: hh,
          canvas: bh,
          fallbackReason: Bh,
          adapterVendor: xh,
          joinedGame: () => pT ? null : Ao,
          canSend: () => !pT && null !== Ao && Ao.conn === ZW,
          inGame: Wt,
          inFrame: () => so,
          frameNowMs: () => so ? Qo : performance.now(),
          shaderPackReach: () => {
            var hh, bh;
            return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.reachInJoinedGame()) && void 0 !== hh ? hh : null
          },
          shaderPackImpl: () => {
            var hh, bh;
            return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.implInJoinedGame()) && void 0 !== hh ? hh : null
          },
          shaderPackSpotFrames: () => {
            var hh, bh;
            return null !== (hh = null === (bh = an) || void 0 === bh ? void 0 : bh.shaderPackSpotFrames()) && void 0 !== hh ? hh : null
          },
          pM: () => Wo,
          msaa: () => zW > 1,
          writeCmd: (hh, bh, Bh) => null !== Yn && Yn(hh, bh, Bh),
          sendWrittenCmds: Kt,
          takeFailedMeshJobs: () => {
            var hh, bh;
            return null !== (hh = null === (bh = ho) || void 0 === bh ? void 0 : bh.takeFailedMeshJobs()) && void 0 !== hh ? hh : 0
          },
          readLoadCounts: hh => {
            var bh, Bh;
            return null !== (bh = null === (Bh = an) || void 0 === Bh ? void 0 : Bh.readLoadCounts(hh)) && void 0 !== bh && bh
          },
          readWorldgenCounts: hh => {
            var bh, Bh;
            return null !== (bh = null === (Bh = an) || void 0 === Bh ? void 0 : Bh.readWorldgenCounts(hh)) && void 0 !== bh && bh
          },
          mainStalled: (hh, bh, Bh, xh) => {
            (0, ZV.reportMainStall)(hh, bh, Bh, xh, qn)
          },
          gM: hh => {
            var bh, Bh, xh;
            return null !== (bh = null === (Bh = JW) || void 0 === Bh || null === (xh = Bh.gM) || void 0 === xh ? void 0 : xh.call(Bh, hh)) && void 0 !== bh ? bh : -1
          }
        })
      } catch (kh) {
        console.error(`${xn} the frame telemetry didn't start`, kh)
      }
    }

    function nt(hh, bh) {
      try {
        var Bh, xh, Vh;
        const kh = QW && null !== (Bh = null === (xh = an) || void 0 === xh || null === (Vh = xh.lastHeader) || void 0 === Vh ? void 0 : Vh.renderPending) && void 0 !== Bh ? Bh : 0;
        hh && QW && null !== an && (0, Ak.k)() && (0, Ak.s)(an.headerWord(kx.Z.GpuTimed), an.headerWord(kx.Z.GpuFrameUs)), (0, Ak.l)(bh, hh, Wt() && !(null !== Sv), kh)
      } catch (kh) {
        (0, Ak.K)("frame", kh), console.error(`${xn} the quality steps stopped`, kh)
      }
    }

    function ot(hh) {
      const bh = (0, hb.h)();
      return !(null === bh || void 0 === bh || !bh.isCoreRunning) && bh.api.readPosition(bh.api.localId, hh)
    }

    function Wt() {
      return null !== Ao && WT === Ao && !pT
    }

    function Tt(hh) {
      const bh = DW;
      DW = null;
      try {
        null === bh || void 0 === bh || bh.stop()
      } catch {}
      console.error(`${xn} the frame telemetry threw: it stops`, hh)
    }

    function Ht(hh) {
      var bh, Bh, xh, Vh;
      if ((0, Iv.b)().fire(hh), "message" === hh.type) {
        if (zo++, hh.kv === Vx.$c.ERROR && null !== Eo) {
          var kh;
          const {
            text: bh,
            dropsCache: Bh
          } = (0, uh.l)((new TextDecoder).decode(hh.payload));
          lW ||= Bh, (null === (kh = fW) || void 0 === kh ? void 0 : kh.conn) === hh.conn && (CW = bh)
        } else if (hh.kv === kx.Mc.ResumeComplete) {
          var Oh;
          oW = hh.conn, hh.conn === nW && (nW = 0, ZW = RW.has(hh.conn) ? 0 : hh.conn), null === (Oh = OW) || void 0 === Oh || Oh.resume.onResumeComplete(hh.conn)
        }
        return
      }
      hh.phase === Vx.T.Left ? co = hh.conn : hh.phase === Vx.T.Activated && (null === (bh = fW) || void 0 === bh ? void 0 : bh.conn) === hh.conn ? fW.activated = !0 : hh.phase === Vx.T.Resumed ? function(hh) {
        var bh, Bh;
        WW = hh;
        const xh = OW;
        if (null === xh || 0 === xh.heldConn || (null === (bh = rn) || void 0 === bh ? void 0 : bh.conn) !== hh || !rn.resume || null === kW) return;
        console.info(`${xn} the game resumed on conn ${hh}, waiting for its InitialInfo`);
        const Vh = xh.heldConn;
        xh.heldConn = 0, rn.resume = !1, kW.conn = hh, (null === (Bh = BW) || void 0 === Bh ? void 0 : Bh.conn) === Vh && (BW = {
          conn: hh,
          info: BW.info
        }), Mb.c.apply({
          shopInfo: null,
          _shopVersion: qb.d
        })
      }(hh.conn) : hh.phase === Vx.T.Held ? function(hh) {
        var bh;
        const Bh = OW,
          xh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.pendingHold) && void 0 !== bh ? bh : null;
        if (null !== Bh && null !== xh && xh.conn === hh) return Bh.pendingHold = null, Bh.heldConn = hh, WW = 0, console.warn(`${xn} the core holds the game, reconnecting`), Bh.route.onDropped(xh.silent), void Bh.resume.onDropped(xh.token);
        if (hh === WW) {
          WW = 0;
          const bh = an;
          null === bh || bh.isStopped || (console.info(`${xn} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), jH(bh, "close", hh))
        }
      }(hh.conn) : hh.phase === Vx.T.Closed && (null === (Bh = OW) || void 0 === Bh || null === (xh = Bh.pendingHold) || void 0 === xh ? void 0 : xh.conn) === hh.conn && (OW.heldConn === hh.conn ? function(hh) {
        const bh = hh.heldConn,
          Bh = hh.dropCode;
        sH(hh, "refused"), console.info(`${xn} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          NH(bh, !1), KH(bh, Bh, "", !0)
        }))
      }(OW) : OW.pendingHold = null), hh.phase !== Vx.T.Held && hh.phase !== Vx.T.Left && hh.phase !== Vx.T.Closed || (RW.add(hh.conn), hh.conn === ZW && (ZW = 0));
      const vh = Object.keys(Vx.T).find((bh => Vx.T[bh] === hh.phase)),
        Zh = 0 === hh.code ? "" : ` (code ${hh.code})`;
      console.info(`${xn} conn ${hh.conn}: ${null!==vh&&void 0!==vh?vh:hh.phase}${Zh}, ${zo} raw messages so far`), (null === (Vh = Ao) || void 0 === Vh ? void 0 : Vh.conn) !== hh.conn || hh.phase !== Vx.T.Left && hh.phase !== Vx.T.Closed || vH(null), bW !== hh.conn || hh.phase !== Vx.T.Left && hh.phase !== Vx.T.Closed || (bW = null, null === Ao && null === Eo && EO.b.setGame(void 0));
      for (const nh of [...YW]) try {
        nh(hh.conn, hh.phase, hh.code)
      } catch (Rh) {
        (0, Ox.m)(Rh, `${xn} a connection listener threw`)
      }
    }

    function tt(hh, bh, Bh, xh, Vh, kh) {
      var Oh;
      if ((0, fv.d)()) return;
      (0, tv.e)(JW);
      const vh = bh === Vx.id.WEBGPU,
        Zh = xh === Vx.id.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        Rh = xh === Vx.id.RESTORE_LOST,
        nh = (0, lx.k)(JW),
        oh = vh && "lost" === Zh && function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, TB.n)((0, oB.e)()),
            Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== bh || void 0 === hh || !(0, mB.t)(hh)) && (0, lB.e)(CB, Bh, iB)
        }(null === nh || void 0 === nh ? void 0 : nh.message),
        Th = vh && (0, TB.o)(pW.adapter, Bh, "lost" === Zh, Rh && !oh);
      null === (Oh = eW) || void 0 === Oh || Oh.reload(vh, Bh, Zh, null === nh || void 0 === nh ? void 0 : nh.message);
      const Hh = vh && !oh ? (0, Kx.yb)(Zh, Vh, nh) : null;
      if (null !== Hh) {
        (0, ZV.countRenderLost)(Zh, nh, pW);
        const bh = void 0 === nh ? "" : ` (${nh.message})`;
        return void hh.crash(ZV.RENDER_RELOAD_SITE, new Error(`${(0,ZV.renderReloadMessage)("webgpu",Zh,Bh)} and ${Hh}${bh}`))
      }
      const th = vh ? "webgpu" : "webgl1" === kh ? "webgl1" : "webgl";
      if ("lost" === Zh && (0, fv.A)(), !vh) {
        if (mT.gaveUp(), !(0, Ub.i)()) {
          (0, ZV.countRenderLost)(Zh, nh, pW);
          const bh = void 0 === nh ? "" : ` (${nh.message})`;
          return void hh.crash(ZV.RENDER_RELOAD_SITE, new ZV.GraphicsLostError(`${(0,ZV.renderReloadMessage)(th,Zh,Bh)} and ${Ub.c}${bh}`))
        }
        console.warn(`${xn} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, ZV.reportRenderReload)(th, Bh, qn, {
        from: "game",
        cause: Zh,
        restoreLost: Rh,
        adapterRemembered: Th,
        error: nh,
        context: pW,
        session: Zf(hh.sunShadowsHeld()),
        hiddenRestores: YB.b.restored,
        hiddenKillRetry: oh,
        hiddenRestoreFallback: xh === Vx.id.LOST ? YB.b.fallback : null
      }), (0, fv.r)();
      const fh = () => {
        vh && "lost" !== Zh ? ft() : wT.reload(ft, vh)
      };
      (0, Wh.f)() ? (0, xB.g)().then(fh): fh()
    }

    function ft() {
      (0, fv.r)(), wT.forget(), null === Ao && null === Eo || (0, JV.g)(), queueMicrotask((() => {
        UH(), (0, Wh.f)() && KT.hold(!0), Xt()
      }))
    }

    function Xt() {
      const hh = () => {
        (0, xB.i)().then(Wb.f)
      };
      (0, ZV.flushCrashReports)(Wb.b).then(hh, hh)
    }

    function Kt() {
      const hh = an;
      null === hh || hh.isStopped || null === rn || so || !hh.hasPendingCommands() || wt(hh, !1, "budget")
    }

    function mt(hh) {
      var bh;
      const Bh = Ao;
      hh.persisted || null === Bh || (null === (bh = rn) || void 0 === bh ? void 0 : bh.conn) !== Bh.conn || rn.left || Bh.leave()
    }

    function wt(hh, bh, xh) {
      let Vh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const Oh = so;
      so = !0;
      try {
        const vh = hh.rings.net.cursor >= Wn;
        vh && "all" !== xh && !document.hidden && hf("backlog", `a shown tab's net-in is ${hh.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(hh, bh, xh, Vh, kh, Oh) {
          var vh, Zh, Rh, nh, oh;
          if (pT) return !1;
          const Wh = "animationFrame" === kh && !Oh,
            Th = performance.now();
          if (Hf(hh, Ct), pT || hh.isStopped) return !1;
          jt() && Co("modelsIn");
          gH(), Qo = performance.now();
          const Hh = Qo;
          co = null, Do = !1, (0, GB.C)(), null === (vh = Oo) || void 0 === vh || vh.beforeFrame(), RO(Qo, hh), (0, GB.y)(Qo, it), Fo = !0;
          const fh = bh && Dt();
          var Kh;
          null !== zn && null !== YB.b.beforeFrame(zn, Qo, "game", fh) && (null === (Kh = IW) || void 0 === Kh || Kh(hh));
          let mh;
          const wh = So;
          So = Wh ? Jo : Io;
          try {
            mh = hh.frame(Qo, fh, xh)
          } finally {
            Fo = !1, So = wh
          }
          if (!mh) return !1;
          const lh = hh.lastFrameKind;
          null === (Zh = eW) || void 0 === Zh || Zh.frame(hh, lh, {
            enteredMs: Th,
            coreStartMs: Hh,
            caller: kh,
            netAll: xh,
            nested: Oh,
            skippedAnimationFrames: qo
          }), Oh || (qo = 0);
          qW.observe(null !== (Rh = null === (nh = hh.lastHeader) || void 0 === nh ? void 0 : nh.chunksCancelled) && void 0 !== Rh ? Rh : 0);
          const Ch = (0, XB.d)(lh);
          (function(hh) {
            null !== QZ && QZ.afterFrame(performance.now(), hh)
          })(Ch), null === (oh = GW) || void 0 === oh || oh.frame(hh, Qo), bh && (tT = Ch);
          Ch && ((0, yb.e)(), (0, oB.b)(Qo), ao = Qo, vT.frame(Qo), XT.end());
          !Oh && (0, Ak.k)() && (0, Ak.t)(performance.now() - Hh, Wh);
          if (null !== DW) try {
            DW.frameRan(hh, Qo, performance.now(), lh)
          } catch (Yh) {
            Tt(Yh)
          }
          "drawn" === lh && ct() && function() {
            for (const hh of [...Wv]) hh()
          }();
          hh.forEachNetOut(et);
          const ih = rn;
          null !== co && (null === ih || void 0 === ih ? void 0 : ih.conn) === co && Gt(ih, Bb.n);
          zt(hh), TT.watching && function(hh) {
            const bh = TT.frame(WT, hh.headerWord(kx.Z.LoadSteps));
            if (null === bh) return;
            setTimeout((() => {
              Ao === bh && WT !== bh && (0, th.C)()
            }), 0)
          }(hh);
          (function(hh) {
            const bh = 0 !== (hh.headerWord(kx.Z.LoadSteps) & kx.fb.JoinPreload);
            bh !== hW && (hW = bh, (0, ZV.setCrashAdPreload)(bh), (0, HV.Z)())
          })(hh), bh && (! function(hh) {
            var bh, xh, Vh, kh, Oh, vh;
            if (null === Ao || !Dt()) return;
            const Zh = hh.headerWord(kx.Z.LoadSteps);
            null === VT || WT === Ao && !VT.frame(Qo, 0 !== (Zh & kx.jb.TerrainDrawn)) || (VT = null);
            null === kT || WT === Ao && !kT.frame(Qo) || (kT = null);
            null !== (bh = OT) && void 0 !== bh && bh.frame(Qo) && (OT = null);
            if (0 === (Zh & kx.fb.PlayerBound)) return;
            const Rh = hh.lastHeader,
              nh = !QW || 0 === (null === Rh || void 0 === Rh ? void 0 : Rh.renderPending);
            !MW && nh && (MW = !0, performance.mark(Rn));
            if (WT === Ao) return;
            const oh = null !== (xh = null === Rh || void 0 === Rh ? void 0 : Rh.firstView) && void 0 !== xh ? xh : Vx.ob.NotYet;
            if (QW && oh === Vx.ob.NotYet) return void(0, sV.n)();
            const Wh = !0 === (null === (Vh = (0, hb.h)()) || void 0 === Vh ? void 0 : Vh.isSessionLive);
            if (AW && (0, fv.F)()) {
              const hh = Wh && !document.hidden && 0 !== (Zh & kx.fb.ProgramsAlone);
              hT.frame(Ao, performance.now(), hh)
            }
            if (AW && (!Wh || !nh)) return;
            var Th;
            WT = Ao, XT.shown(), (0, Bv.e)().view(), QW && null !== kW && (0, XO.g)(kW.game, null !== (Th = hh.firstViewTerrainCodes()) && void 0 !== Th ? Th : []);
            const Hh = Ao;
            if (setTimeout((() => {
                if (Ao === Hh) {
                  const hh = performance.now();
                  (0, sV.j)((() => {
                    Ao === Hh && (0, th.y)(hh)
                  }))
                }
              }), 0), null === (kh = fo) || void 0 === kh || kh.playable(), function() {
                clearTimeout(Pn), Pn = setTimeout((() => {
                  Wt() && Xf((hh => {
                    let {
                      prefetchWorldgenWorker: bh
                    } = hh;
                    bh()
                  }))
                }), Cn)
              }(), cB(Hh, Kf), AW) return void((0, fv.F)() && (0, th.T)(hT.ms));
            AW = !0, (0, ZV.countGlOpenBack)(), ZT.done(), vT.shown(), performance.mark(Nv.e), null === (Oh = GW) || void 0 === Oh || Oh.view(), (0, nk.m)("render") && Promise.all([Bh.e(106), Bh.e(67)]).then((() => Bh(8104))).then((hh => {
              let {
                renderDebugPlayable: bh
              } = hh;
              bh()
            }), (hh => {
              console.warn("The render debug topic didn't load", hh)
            }));
            const fh = Math.round(performance.now()),
              Kh = hh.readViewQueuedPrograms();
            null !== Kh && (0, th.rb)("wasm_view_links", fh, (0, Xh.Qc)(Kh));
            const mh = null === xT || null === bT ? 0 : Math.max(0, bT - xT),
              wh = null === xT ? null : Math.max(0, fh - xT),
              lh = QW ? hh.readFirstViewWait(mh, null !== wh && void 0 !== wh ? wh : 0) : null;
            null !== lh && (0, th.nb)(lh);
            QW && (0, KO.c)(hh);
            let Ch = null;
            if (QW && oh !== Vx.ob.Drawn) {
              const bh = oh === Vx.ob.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Bh
                } = Ft(hh);
              if (console.warn(`${xn} playable at ${fh} ms on the first view's ${bh} backstop, ${Bh}: it wasn't drawn whole in time`), Ch = {
                  backstop: bh,
                  cause: Bh
                }, (0, th.rb)("wasm_view_backstop", fh, `${bh}:${Bh}`), "held_draws" === bh && (kT = function(hh, bh) {
                  const Bh = IZ(hh);
                  return (0, th.jb)({
                    rows: Bh,
                    atView: !0
                  }), 1 === Bh.length && Bh[0].value.startsWith("held_n:") ? new dZ(hh, bh) : null
                }((() => hh.takeHeldRows()), fh)), "long" === bh) {
                var ih, Yh;
                const bh = null !== (ih = null === (Yh = kW) || void 0 === Yh ? void 0 : Yh.game) && void 0 !== ih ? ih : "";
                VT = new SV.b((() => {
                  const {
                    cause: Bh,
                    census: xh
                  } = Ft(hh);
                  (0, ZV.reportFirstViewNoTerrain)(bh, Bh, xh, function(hh) {
                    var bh, Bh, xh, Vh, kh, Oh;
                    let vh = "closed";
                    !0 === (null === (bh = OW) || void 0 === bh ? void 0 : bh.resume.isResuming()) ? vh = "held" : (null === (Bh = rn) || void 0 === Bh ? void 0 : Bh.ws.readyState) === WebSocket.OPEN && (vh = "open");
                    const Zh = performance.now(),
                      {
                        at: Rh,
                        lastMessageAt: nh,
                        bytes: oh,
                        zZ: Wh
                      } = yo;
                    return {
                      connection: vh,
                      sinceServerMessageMs: null === nh ? null : Zh - nh,
                      chunks: hh.readFirstViewChunks(),
                      worldgen: null !== (xh = null === (Vh = An) || void 0 === Vh ? void 0 : Vh.state) && void 0 !== xh ? xh : "idle",
                      worldgenWaiting: null === An ? 0 : An.waiting,
                      pingSentId: hh.headerWord(kx.Z.PingSent),
                      pingIdAtJoin: Wh,
                      pingAnswered: null !== (kh = null === (Oh = DW) || void 0 === Oh ? void 0 : Oh.lastAnsweredPing()) && void 0 !== kh ? kh : null,
                      wsBufferedBytes: null === rn ? null : rn.ws.bufferedAmount,
                      netOutDropped: Go,
                      bytesReceived: oh,
                      sinceJoinMs: null === Rh ? null : Zh - Rh
                    }
                  }(hh), qn), (0, rb.q)("noTerrain")
                }))
              }
            } else console.info(`${xn} playable at ${fh} ms${QW?"":" (no renderer)"}`);
            OT = Mv({
              readCounts: hh => {
                var bh, Bh, xh;
                return (null === (bh = Ao) || void 0 === bh ? void 0 : bh.conn) === ZW && null !== (Bh = null === (xh = an) || void 0 === xh ? void 0 : xh.readFillCounts(hh)) && void 0 !== Bh && Bh
              },
              readPosition: ot,
              renderDistance: xf
            }, fh), null === (vh = eW) || void 0 === vh || vh.playable({
              at: fh,
              sinceBoundMs: wh,
              rendererBound: QW,
              shownBy: Ch
            }), setTimeout(gW, 0), (0, bB.e)().catch((hh => {
              console.error(`${xn} item sprites didn't load, so item particles show the missing texture`, hh)
            })), DO.d.warm()
          }(hh), Ch && null !== Ao && 0 !== (hh.headerWord(kx.Z.LoadSteps) & kx.jb.MeshLanded) && (HT = Ao), (0, jO.l)(null !== Ao && HT === Ao && WT !== Ao), (0, jO.n)(null !== Ao), (0, jO.q)(null !== Ao && WT === Ao));
          (0, Fx.M)(hh, {
            worldgen: An,
            mesh: ho
          }),
          function(hh) {
            hh.forEachEvent(oO);
            for (const bh of nO) try {
              (0, kO.e)(bh)
            } catch (Yh) {
              if ((0, Ox.g)(Yh)) {
                hh.crashOn(Fx.j, Yh);
                break
              }
              console.error(`${vO} an input action listener threw`, Yh)
            }
            nO.length = 0
          }(hh), Vh && (0, fB.d)();
          return !hh.isStopped
        }(hh, bh, "all" === xh || vh, Vh, kh, Oh)
      } finally {
        so = Oh, Oh || (po = performance.now(), VH())
      }
    }

    function lt(hh) {
      console.error(`${xn} a frame-start listener threw`, hh)
    }

    function Ct() {
      var hh, bh, Bh, xh;
      null === (hh = Zo) || void 0 === hh || hh.drain(Yn, Qn), null === (bh = To) || void 0 === bh || bh.drain(Yn), null === (Bh = Ho) || void 0 === Bh || Bh.drain(performance.now()), NW(Yn), null === (xh = oo) || void 0 === xh || xh.drain()
    }

    function it(hh) {
      console.error(`${xn} a before-frame listener threw`, hh)
    }

    function Yt(hh) {
      var bh, Bh;
      const xh = an;
      if (null === xh) return;
      if (dt()) return void vT.shown();
      const Vh = vT.end(hh, performance.now());
      if (null === Vh) return;
      const {
        cause: kh,
        census: Oh,
        loadSteps: vh
      } = Ft(xh), Zh = {
        cause: kh,
        bound: 0 !== (vh & kx.fb.PlayerBound),
        preload: 0 !== (vh & kx.fb.JoinPreload),
        startupLoaded: Dt(),
        renderPending: null !== (bh = null === (Bh = xh.lastHeader) || void 0 === Bh ? void 0 : Bh.renderPending) && void 0 !== bh ? bh : 0,
        wait: xh.readFirstViewWait(0, 0),
        canvasEmpty: null !== cW && (0, aV.i)(cW.element, cW.canvas)
      };
      Zh.bound && null === Zh.wait && console.warn(`${xn} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ZV.reportFirstViewUnshown)(oT, Vh, Zh, Oh, qn), "hidden" !== hh && "pagehide" !== hh || (0, ZV.flushCrashReports)(Wb.b)
    }

    function Qt() {
      document.hidden ? (fT = !0, hT.hidden(performance.now()), Yt(pt())) : vT.pageShown(performance.now())
    }

    function Lt() {
      Yt(document.hidden ? pt() : "pagehide")
    }

    function pt() {
      return (0, zx.b)(performance.now()) ? "ad" : "hidden"
    }

    function dt() {
      var hh;
      return !0 === (null === (hh = an) || void 0 === hh ? void 0 : hh.isStopped) || pT || (0, fv.d)()
    }

    function It() {
      var hh, bh, Bh;
      return null !== (hh = null !== (bh = null === (Bh = kW) || void 0 === Bh ? void 0 : Bh.game) && void 0 !== bh ? bh : uo) && void 0 !== hh ? hh : ""
    }

    function Jt() {
      RT || (RT = !0, ZT.start(performance.now(), document.hidden, cn && null !== an ? "core_ready" : "boot") && (nT = !0, document.addEventListener("visibilitychange", Nt), window.addEventListener("pagehide", gt), lT && (Zh.i.subscribe("leftPlayPage", (() => {
        St("left")
      })), Zh.i.subscribe("joinFailed", (() => {
        ZT.done()
      }))), (0, ZV.warmCrashCounts)()))
    }

    function St(hh) {
      var bh, Bh;
      if (dt() || "left" !== hh && lT && !(0, qx.d)(window.location.pathname)) return void ZT.done();
      const xh = performance.now(),
        Vh = ZT.end(hh, xh);
      if (null === Vh) return;
      const kh = null !== (bh = null === (Bh = (0, Wh.d)()) || void 0 === Bh ? void 0 : Bh.endedAt) && void 0 !== bh ? bh : null,
        Oh = (0, Wh.f)() ? "showing" : null !== kh && kh >= xh - Vh.waitedMs ? "shown" : "none";
      (0, ZV.reportBootUnshown)(It(), Vh, {
        matchmaking: (0, ub.c)(),
        pack: (0, fh.d)(),
        videoAd: Oh
      }, qn), "hidden" !== hh && "pagehide" !== hh || (0, ZV.flushCrashReports)(Wb.b)
    }

    function Nt() {
      document.hidden ? St("hidden") : ZT.pageShown(performance.now())
    }

    function gt() {
      St(document.hidden ? "hidden" : "pagehide")
    }

    function Ft(hh) {
      const bh = (0, hb.h)(),
        Bh = (0, hb.q)(),
        xh = null === bh || null === Bh ? null : Bh.readDrawCensus(bh.api),
        Vh = hh.headerWord(kx.Z.LoadSteps);
      return {
        cause: (0, SV.i)(Vh, xh),
        census: xh,
        loadSteps: Vh
      }
    }
    const st = {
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

    function qt(hh) {
      return Object.entries(st).filter((bh => {
        let [Bh] = bh;
        return 0 !== (hh & kx.jb[Bh])
      })).map((hh => {
        let [, bh] = hh;
        return bh
      }))
    }

    function zt(hh) {
      var bh;
      if (AW) return void
      function(hh) {
        var bh;
        const Bh = !0 === (null === (bh = fW) || void 0 === bh ? void 0 : bh.activated) ? fW.join : null,
          xh = uW.take(hh.headerWord(kx.Z.LoadSteps), {
            activated: Bh,
            joining: Eo,
            joined: null !== Ao
          });
        if (0 === xh) return;
        const Vh = performance.now();
        for (const kh of qt(xh))(0, th.P)(kh, Vh)
      }(hh);
      if (null === bT && Dt() && (bT = performance.now()), null === Ao || 0 === (hh.headerWord(kx.Z.LoadSteps) & kx.fb.PlayerBound) ? xT = null : xT ??= performance.now(), null === Eo && null === Ao) return;
      null === bT || BT || (BT = !0, (0, th.rb)("wasm_startup_loaded", bT));
      let Bh = 0;
      null !== Ao ? Bh = -1 : !0 === (null === (bh = fW) || void 0 === bh ? void 0 : bh.activated) && (Bh = ~kx.jb.TerrainDrawn);
      const xh = hh.headerWord(kx.Z.LoadSteps) & Bh & ~EW;
      if (0 === xh) return;
      EW |= xh;
      const Vh = performance.now();
      0 !== (xh & kx.jb.PlayerChunk) && (ZT.done(), vT.playerChunk(Vh, document.hidden), oT = It(), (0, ZV.warmCrashCounts)());
      for (const kh of qt(xh))(0, th.rb)(kh, Vh)
    }

    function ct() {
      return QW && Dt()
    }

    function Dt() {
      return to && jt()
    }

    function jt() {
      return null === Zo || Zo.startupDone
    }

    function et(hh, bh) {
      const Bh = rn;
      (null === Bh || void 0 === Bh ? void 0 : Bh.conn) === hh ? Gt(Bh, bh) : Go++
    }

    function Gt(hh, bh) {
      const {
        ws: Bh
      } = hh;
      return Bh.readyState === WebSocket.OPEN ? (Bh.send(bh), !0) : Bh.readyState === WebSocket.CONNECTING && hh.pendingBytes + bh.byteLength <= Xn ? (hh.pending.push(bh.slice()), hh.pendingBytes += bh.byteLength, !0) : (Go++, !1)
    }

    function yt() {
      return null !== Ao && ct()
    }

    function Pt() {
      var hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh;
      pT = !0, KT.stop(), XT.end(), null === (hh = OT) || void 0 === hh || hh.stopped(), OT = null, (0, kZ.endLookDebugTake)(), QZ = null, FH(), (0, GB.B)().unlockPointer(), (0, GB.z)(null), null === (bh = vo) || void 0 === bh || bh(), vo = null, null === (Bh = (0, hb.q)()) || void 0 === Bh || Bh.followCursorAim(null), (0, fB.G)(), (0, hb.f)(), sn.stop(), null === (xh = PW) || void 0 === xh || xh(), PW = null, null === (Vh = rW) || void 0 === Vh || Vh(), rW = null, null === (kh = UW) || void 0 === kh || kh(), UW = null, (0, Bv.l)(), null === (Oh = DW) || void 0 === Oh || Oh.stop(), DW = null, null === (vh = jW) || void 0 === vh || vh.stop(), jW = null, (0, qV.n)(null), null === (Zh = Un) || void 0 === Zh || Zh(), Un = null, null === (Rh = An) || void 0 === Rh || Rh.stop(), An = null, null === (nh = ho) || void 0 === nh || nh.stop(), ho = null, null !== (oh = gn) && void 0 !== oh && null !== (Wh = oh.textures) && void 0 !== Wh && Wh.assets && (0, UO.n)(null), null === (Th = gn) || void 0 === Th || Th.stop(), gn = null, Fn = null;
      const wh = bo;
      bo = null, wh && (wh.stop(), Wf(wh)), null === (Hh = To) || void 0 === Hh || Hh.dispose(), To = null, null === (th = Ho) || void 0 === th || th.dispose(), Ho = null, Zo = null, null === (fh = no) || void 0 === fh || fh(), no = null, null === (Xh = ko) || void 0 === Xh || Xh(), ko = null, null !== go && (clearTimeout(go), go = null), null === (Kh = Oo) || void 0 === Kh || Kh.stop(), Oo = null, uT(), EO.b.release(), dH();
      const lh = oo;
      oo = null;
      try {
        null === lh || void 0 === lh || lh.dispose()
      } catch (Ch) {
        console.warn(`${xn} the sky's images didn't release`, Ch)
      }(0, eO.i)(null), null === (mh = Jn) || void 0 === mh || mh.pagePreviews().endSession(null === (0, zb.l)())
    }

    function rt(hh) {
      if (!(0, Rh.f)() || null !== aT) return;
      let bh = null,
        Bh = null,
        xh = !1,
        Vh = !1;
      const kh = {
        cancel: () => {
          var hh;
          xh = !0, Vh || (0, Bv.e)().releaseHeld(), null !== bh && (clearTimeout(bh), bh = null), null === (hh = Bh) || void 0 === hh || hh(), Bh = null, aT === kh && (aT = null)
        }
      };
      aT = kh;
      let Oh = performance.now();
      const vh = () => {
          bh = setTimeout(Zh, 500)
        },
        Zh = () => {
          var Zh, nh;
          if (bh = null, xh) return;
          const oh = (Wh = function(hh) {
            var bh, Bh;
            const xh = an;
            return {
              on: (0, Rh.f)(),
              playPage: lT,
              sessionLive: cn && null !== xh && !xh.isStopped && !pT && !ST,
              inGame: null !== Ao || null !== Eo || null !== fW,
              replay: hh,
              leaveShown: null !== mW || null !== OW,
              socketOpen: null !== rn && !rn.left,
              leaveUnwalked: Do || so || Fo,
              previewsOpen: null !== Jn && !Jn.pagePreviews().canDropInstance(),
              previewsStopped: null !== (bh = null === (Bh = Jn) || void 0 === Bh ? void 0 : Bh.pagePreviews().isStopped) && void 0 !== bh && bh,
              loaderCan: (0, cb.d)()
            }
          }(hh())).on ? Wh.playPage ? Wh.sessionLive ? Wh.inGame ? {
            reason: "inGame",
            wait: "never"
          } : Wh.replay ? {
            reason: "replay",
            wait: "never"
          } : Wh.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : Wh.loaderCan ? Wh.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : Wh.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : Wh.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : Wh.previewsOpen ? {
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
          var Wh;
          if (null === oh) return Vh = !0, kh.cancel(), void
          function() {
            var hh, bh, Bh, xh, Vh, kh, Oh, vh;
            const Zh = an;
            if (null === Zh) return;
            const Rh = performance.now();
            let nh = null;
            try {
              nh = (0, zb.m)()
            } catch {
              nh = null
            }
            const oh = null === nh ? 0 : nh.buffer.byteLength / 1048576;
            Zh.retire(), Pt(), null === (hh = JT) || void 0 === hh || hh(), JT = null;
            const Wh = null === (bh = null === (Bh = Jn) || void 0 === Bh ? void 0 : Bh.pagePreviews().dropInstance()) || void 0 === bh || bh;
            null === (xh = IT) || void 0 === xh || null === (Vh = xh.__destroy_into_raw) || void 0 === Vh || Vh.call(xh), IT = null, (0, MB.A)(null), an = null, zn = null, Yn = null, Qn = null, QW = !1, JW = null, (0, KB.e)(null), LW = null, cW = null, fo = null, to = !1, GT.forgetInstance(), null === (kh = Jn) || void 0 === kh || kh.pageBuiltInAnimationPack().forgetInstance(), null === (Oh = eB.wasmNetReady) || void 0 === Oh || Oh.call(eB, (() => 0)), delete window[cv], Bo = null;
            const Th = YT;
            YT = null, null !== Th && dB.b.drop(Th.surface);
            if (QT = null === Th ? 0 : QB(Th), null === (vh = iT) || void 0 === vh || vh.remove(), iT = null, !Wh) return void AH("the previews kept the page's renderer as the core recycled");
            try {
              var Hh;
              null === (Hh = nh) || void 0 === Hh || Hh.grow(0)
            } catch (th) {
              console.warn(`${xn} the old core's memory would not detach its views`, th)
            }
            if ((0, yv.h)(), !(0, cb.u)()) return void AH("the loader kept the core's instance as it recycled");
            nh = null, cn = !1, en = jn(), pT = !1, ST = !0, NT++, sn.resume(), (0, fv.c)(), globalThis.__bloxdCoreRecycles = NT, console.info(`${xn} core recycled: ${oh.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Rh)} ms`)
          }();
          const Th = null !== (Zh = null === (nh = Jn) || void 0 === nh ? void 0 : nh.pagePreviews()) && void 0 !== Zh ? Zh : null;
          if ("previews" !== oh.wait || null === Th) return "poll" !== oh.wait || performance.now() - Oh >= 15e3 ? (kh.cancel(), void console.info(`${xn} core kept: ${oh.reason}`)) : void vh();
          Bh = Th.onIdle((() => {
            Bh = null, xh || (Oh = performance.now(), vh())
          }))
        };
      (0, Rh.b)().then((hh => {
        if (!xh) {
          if (null !== hh) return kh.cancel(), void console.info(`${xn} core kept: ${hh}`);
          Oh = performance.now(), vh()
        }
      }))
    }

    function Ut() {
      sn.freeSounds()
    }

    function At() {
      var hh;
      if (null === (hh = aT) || void 0 === hh || hh.cancel(), !ST) return;
      ST = !1;
      const bh = performance.now();
      jT(dT, (() => {})), en.then((hh => {
        console.info(`${xn} core rebooted after recycle ${NT}: ${null===hh?"failed":"running"} in ${Math.round(performance.now()-bh)} ms`)
      }))
    }

    function Mt(hh, bh) {
      var Bh, xh;
      const Vh = null !== (Bh = null === (xh = bo) || void 0 === xh ? void 0 : xh.details()) && void 0 !== Bh ? Bh : {},
        kh = hh.site === kn || hh.site === On || hh.site === ZV.RENDER_RELOAD_SITE || hh.site === vn ? hh.error instanceof WebAssembly.RuntimeError || hh.error instanceof Hx.d : !(0, Kx.C)(hh.error) && (0, Fx.G)(hh);
      kh && hh.error instanceof Error && (0, zb.H)(hh.error);
      const Oh = kh || hh.site === Fx.t ? (0, ZV.readTrap)(hh.error) : null,
        vh = null !== Oh && (0, Zx.d)(Oh.kind, Oh.refusedBytes) ? Oh.refusedBytes : 0,
        Zh = (0, VV.n)(),
        Rh = null === Bo ? (0, qO.l)(function() {
          try {
            return (0, zb.m)().buffer.byteLength
          } catch {
            return 0
          }
        }(), vh, Zh) : Bo.ceilingMayRefuse(vh, Zh),
        nh = vh > 0 && !Rh && MH() && !(0, fv.d)() ? (0, VV.r)() : void 0;
      var oh;
      if (Pt(), (0, fv.d)()) return wT.releaseNow(), console.warn(`${xn} the session stopped at ${hh.site} as the page reloads`, hh.error), void((0, Kx.C)(hh.error) || (null === (oh = hh.header) || void 0 === oh ? void 0 : oh.lastError) === Vx.X.CoreBusy || (0, ZV.reportStoppedCore)(hh, bh, Oh, {
        memoryDetails: Vh,
        memoryStep: nh
      }));
      (0, ZV.showCrash)(hh, bh, Oh, {
        memoryDetails: Vh,
        memoryStep: nh
      })
    }

    function Et(hh) {
      var bh, Bh;
      let {
        text: xh,
        reload: Vh,
        stillBlocked: kh
      } = hh;
      if (LT) return;
      LT = !0;
      const Oh = ut(xh, !1);
      (0, ZV.reportNoGraphicsScreen)(Oh, "final"), ZT.done(), (0, HV.jb)(), null === (bh = mW) || void 0 === bh || bh.abort(), mW = null, EO.b.release();
      const vh = lT ? null !== (Bh = xh.cancel) && void 0 !== Bh ? Bh : "general:back" : null;
      !async function(hh, bh, Bh) {
        let xh = hh;
        for (; await Nb(xh) && bh;) {
          if (null === Bh || pB(!1) || pB(!0)) return void(0, Wb.f)();
          xh = ut(Bh, !0)
        }
        lT && (0, Wb.c)("/")
      }({
        ...Oh,
        cancel: vh
      }, Vh, null === kh ? null : {
        ...kh,
        cancel: vh
      })
    }

    function ut(hh, bh) {
      if ("graphicsLost" !== hh.noGraphics || !(0, Kx.wb)((0, Kx.Rb)())) return hh;
      return {
        ...(bh ? Qb.k : Qb.p)("noContext", (0, wv.d)()),
        cancel: hh.cancel
      }
    }

    function hf(hh, bh) {
      const Bh = performance.now();
      return !(Bh - jo[hh] < Kn) && (jo[hh] = Bh, console.warn(`${xn} ${bh}`), !0)
    }

    function bf(hh) {
      const {
        input: bh,
        net: Bh,
        worker: xh
      } = hh.rings, Vh = hh.optionsDropped, kh = bh.dropped + Vh + Bh.dropped + xh.dropped + Go;
      kh !== eo && hf("dropped", `${kh} records dropped so far (input ${bh.dropped}, options ${Vh}, net ${Bh.dropped}, worker ${xh.dropped}, net-out ${Go})`) && (eo = kh)
    }

    function Bf() {
      var hh, bh;
      const Bh = (0, TV.g)();
      if (null === Bh) return null;
      const xh = (0, bv.f)((0, IV.k)(Bh), (0, Bv.e)().distanceCeiling());
      return {
        ...xh,
        horizontal: Math.min(xh.horizontal, null !== (hh = null === (bh = bo) || void 0 === bh ? void 0 : bh.shedDistanceInUse()) && void 0 !== hh ? hh : 1 / 0)
      }
    }

    function xf() {
      var hh;
      return !1 === (null === (hh = an) || void 0 === hh ? void 0 : hh.isStopped) ? an.addDistanceInUse() : null
    }

    function Vf(hh) {
      var bh;
      return (null === (bh = YT) || void 0 === bh ? void 0 : bh.surface) === hh
    }

    function kf() {
      (0, wB.k)() && VW()
    }
    const Of = new WeakSet;

    function vf(hh) {
      try {
        var bh, Bh;
        const xh = (0, yB.f)(),
          {
            bufferWidth: Vh,
            bufferHeight: kh
          } = (0, yB.j)(xh);
        return {
          backend: AB.e[hh],
          device: (0, KV.e)(),
          reach: null === Ao ? null : null !== (bh = null === (Bh = fo) || void 0 === Bh ? void 0 : Bh.reachInJoinedGame()) && void 0 !== bh ? bh : null,
          pixelN: xh.n,
          pixels: Vh * kh,
          samples: zW
        }
      } catch (xh) {
        return console.warn("Failed to read what the page draws for its GPU memory", xh), null
      }
    }

    function Zf(hh) {
      var bh, Bh;
      return {
        samples: QW ? zW : null,
        sunShadows: hh,
        renderDistance: null !== (bh = null === (Bh = Bf()) || void 0 === Bh ? void 0 : Bh.horizontal) && void 0 !== bh ? bh : null
      }
    }

    function Rf(hh) {
      uo = hh, (0, HV.Z)()
    }

    function nf() {
      var hh, bh, Bh;
      const xh = Bf();
      return {
        ...null === (hh = bo) || void 0 === hh ? void 0 : hh.pageKillSnapshot(),
        renderDistance: null !== (bh = null === xh || void 0 === xh ? void 0 : xh.horizontal) && void 0 !== bh ? bh : null,
        renderDistanceVertical: null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.vertical) && void 0 !== Bh ? Bh : null,
        chunkCap: xo,
        budgetBasis: Vo,
        renderBackend: (0, fv.K)(),
        adPreload: hW,
        ...(0, Bv.e)().snapshot(),
        ...NT > 0 && {
          coreRecycles: NT
        },
        ...(0, Mh.k)(),
        ...(0, Dv.f)(),
        ...(0, tV.c)(uo)
      }
    }

    function of() {
      var hh, bh, Bh, xh;
      if (null === bo) return ST ? function() {
        const hh = new xZ.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => QT,
            jsHeapBytes: xZ.h,
            jsHeapFloorBytes: (0, xZ.f)((0, mV.b)())
          }),
          bh = (0, zb.G)() ? (0, zb.m)().buffer.byteLength : 0;
        return hh.read(bh), {
          wasmMainMiB: Math.round(bh / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: NT,
          ...hh.snapshot(),
          renderBackend: (0, fv.K)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Vh = null !== (hh = null === (bh = cW) || void 0 === bh ? void 0 : bh.canvas) && void 0 !== hh ? hh : null;
      return {
        ...bo.pageKillSnapshot(),
        renderBackend: (0, fv.K)(),
        canvasW: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.width) && void 0 !== Bh ? Bh : null,
        canvasH: null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.height) && void 0 !== xh ? xh : null,
        canvasMP: null === Vh ? null : Math.round(Vh.width * Vh.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Vh ? null : zW,
        ...NT > 0 && {
          coreRecycles: NT
        }
      }
    }

    function Wf(hh) {
      var bh;
      console.info(`${xn} wasm memory at the session's end`, hh.details());
      const Bh = navigator.deviceMemory;
      (0, Kh.logClientMeasurement)("wasm_memory_end", function(hh, bh) {
        const {
          wasmMainMiB: Bh,
          wasmWorkersMiB: xh,
          peakStoredChunks: Vh,
          footprintMiB: kh,
          footprintBudgetMiB: Oh,
          gpuMiB: vh,
          storedChunks: Zh
        } = hh, Rh = {
          wasmMainMiB: Bh,
          wasmWorkersMiB: xh,
          peakStoredChunks: Vh,
          footprintMiB: kh,
          footprintBudgetMiB: Oh,
          gpuMiB: vh,
          storedChunks: Zh,
          ...(0, HV.M)(),
          playedS: (0, HV.w)(),
          musicOff: 0 === bh ? 1 : 0
        };
        return Object.fromEntries(Object.entries(Rh).filter((hh => "number" === typeof hh[1])))
      }(hh.pageKillSnapshot(), Tb.d.get("musicVolume")), {
        client: "wasm",
        renderBackend: null !== (bh = (0, fv.K)()) && void 0 !== bh ? bh : "none",
        os: (0, fV.getOperatingSystem)(),
        deviceMemory: String(null !== Bh && void 0 !== Bh ? Bh : "unreported")
      })
    }

    function Tf() {
      null !== bo && (bo.refreshStats(), Wf(bo))
    }

    function Hf(hh, bh) {
      if (!hh.isStopped) try {
        bh()
      } catch (Bh) {
        hh.crash(Fx.x, Bh)
      }
    }

    function tf() {
      return Mn ??= Bh.e(99).then((() => Bh(56100))).catch((hh => {
        throw Mn = null, hh
      })), Mn
    }
    async function ff() {
      const {
        createWorldgenWorker: hh,
        worldgenWorkerReady: bh
      } = await tf();
      return await bh(), hh
    }

    function Xf(hh) {
      var bh;
      null === (bh = Mn) || void 0 === bh || bh.then(hh, (() => {}))
    }
    const Kf = {
        joined: () => Ao,
        halted: () => pT
      },
      mf = {
        count: 0
      };

    function wf() {
      return performance.now() - Math.max(po, Io) >= mn
    }

    function lf(hh) {
      const bh = document.hidden || No ? "all" : "budget";
      No = !0;
      const Bh = wt(hh, !1, bh, !0, "starved");
      var xh;
      Bh && (bf(hh), null === (xh = bo) || void 0 === xh || xh.afterFrame());
      return Bh
    }

    function Cf(hh) {
      hh.isStopped || 0 === hh.rings.net.cursor || wf() && !lf(hh) || hh.rings.net.cursor > 0 && performance.now() - Io >= mn / 2 && function(hh) {
        go ??= setTimeout((() => {
          go = null, Cf(hh)
        }), mn)
      }(hh)
    }

    function Yf(hh, bh) {
      return async function(hh, bh, Bh) {
        let {
          stop: xh,
          stillWanted: Vh,
          beforeReload: kh
        } = Bh;
        const Oh = await (0, fO.l)(hh, {
          stillWanted: Vh,
          beforeReload: async () => {
            xh(), await Promise.all([(0, ZV.flushCrashReports)(Wb.b), null === kh || void 0 === kh ? void 0 : kh()])
          },
          reload: Wb.f
        });
        return Oh || bh(), Oh
      }(hh, bh, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Pt
      })
    }
    let Qf = !1;

    function Lf() {
      return Qf = !0, async function(hh, bh, xh) {
        const {
          gamePackSource: Vh
        } = await Bh.e(161).then((() => Bh(44861)));
        await vt.packStep(hh, ((Bh, kh) => Bh.packForGame(hh, Vh(bh), kh, xh)), xh)
      }(...arguments)
    }

    function pf(hh) {
      ! function(hh, bh) {
        hh((hh => {
          null === hh || void 0 === hh || hh.subscribe((hh => {
            let {
              pack: Bh,
              gameSource: xh
            } = hh;
            bh(null === xh || null === Bh ? null : {
              pack: Bh,
              source: "" === xh ? null : xh
            })
          }))
        }))
      }(Vt, hh)
    }
    let df = !1,
      If = null,
      Jf = !1,
      Sf = !1;

    function af() {
      var hh;
      df || (df = !0, pb = (hh, bh) => (0, Xb.w)(Kb.f.get().getCurrentLanguageCode(), hh, bh), DT("play", nb), (0, Th.l)(new rf), vh.gameBridge.attach(Eh.e), zf().catch((() => {})), (0, hb.u)((hh => {
        lb(hh.setTextHost)
      })), hh = Ff, wW.add(hh), function(hh) {
        for (const bh of mo) hh(bh);
        wo.add(hh)
      }((hh => {
        gf(Nf[hh])
      })))
    }
    const Nf = {
      booted: kh.j.INITIALISE_NOA,
      texturesIn: kh.j.REGISTRATION,
      modelsIn: kh.j.SETUP_LIFEFORMS
    };

    function gf(hh) {
      Zh.i.OW("matchmakeAndPlayStepCompleted", {
        step: hh,
        totalSubSteps: 1
      })
    }

    function Ff(hh) {
      if (!Jf) return;
      const {
        gameNameWithVariation: bh,
        lobbyName: Bh
      } = (0, Th.c)();
      if (hh.code === xh.e.serverUpdating.code && !(0, Th.i)()) return (new rf).leaveLive(), void qf(bh, Bh);
      Ph.c.leftGame(bh, hh.code), Zh.i.OW("unwantedLeftGame", {
        reason: sf(hh),
        requiresRefresh: hh.requiresRefresh,
        canReconnect: null !== hh.reconnect,
        automaticallyReconnect: hh.reconnecting,
        canPlayAgain: hh.canPlayAgain,
        gameNameWithVariation: bh,
        lobbyName: Bh,
        leaveCode: hh.code
      }), (new rf).leaveLive()
    }

    function sf(hh) {
      return null !== hh.reasonKey ? {
        translationKey: hh.reasonKey
      } : "gameOrPluginKick" === hh.name ? (0, gb.b)(hh.reason) : `You have disconnected from the server.\n${hh.reason}`
    }

    function qf(hh, bh) {
      var xh;
      xh = (0, nh.x)(hh, bh), Promise.resolve().then((() => Bh(1974))).then((hh => {
        let {
          navigatePreserveSearch: bh
        } = hh;
        bh(xh)
      })).catch((hh => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", hh), (0, Wb.c)(xh)
      }))
    }

    function zf() {
      return If ??= Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(122), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(335), Bh.e(124), Bh.e(307), Bh.e(126), Bh.e(65)]).then((() => Bh(44797))).then((hh => {
        try {
          hh.attachPlayGameSources()
        } catch (bh) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", bh),
            function(hh) {
              en.then((bh => {
                null === bh || bh.isStopped || pT ? console.warn(`${xn} the play sources threw as they attached, after the client stopped`, hh) : Mt({
                  site: vn,
                  error: hh,
                  header: null
                }, qn)
              }))
            }(bh), bh
        }
      }), (hh => {
        throw If = null, new hb.d(hh)
      })), If
    }

    function Df() {
      const hh = (0, bb.c)().catch((hh => {
        throw new hb.d(hh)
      }));
      return Promise.all([zf(), hh]).then((() => {}))
    }
    async function jf(hh, bh) {
      af(), Qf = !0, Jf = !0;
      let Bh = {
          place: hh.place,
          matchedAt: hh.matchedAt
        },
        Oh = hh.place.gameNameWithVariation;
      const vh = (0, Wh.f)();
      let Zh = null;
      const Rh = await PT({
        matchmake: async () => {
          let bh = Bh;
          if (Bh = null, null === bh) {
            const Bh = await hh.rematch();
            if (Bh.isError()) throw Zh = Bh.asError().forward(), new Error(Bh.asError().message);
            bh = {
              place: Bh.getValue(),
              matchedAt: performance.now()
            }
          }
          Oh = bh.place.gameNameWithVariation, await (0, fh.h)();
          return {
            target: await (0, Vb.e)(hh.userContext, bh.place, kt(), vh),
            matchedAt: bh.matchedAt,
            freshMs: Vb.b
          }
        },
        pageReady: Df,
        onFailure: (hh, bh) => {
          null === Zh && function(hh, bh) {
            ZT.done(), (0, ZV.reportPageJoinFailure)(hh, qn, bh)
          }(hh, {
            sinceJoinStartMs: bh,
            game: Oh
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => hh.userContext.invalidateTrafficCode(),
        signal: bh
      });
      switch (Rh.kind) {
        case "joined":
          if (vh) {
            setTimeout((() => {
              ch.ready()
            }), 0);
            const {
              game: hh
            } = Rh;
            (0, Wh.x)((() => {
              hh.endJoinAd() && ((0, th.K)(), ch.adEnded())
            }))
          }
          return Sf || (Sf = !0, Gh.e.setItem(jh.rc, Gh.e.getItem(jh.rc) + 1), (0, eh.is99NightsCrazyGamesBundle)() && Gh.e.setItem(jh.oc, Gh.e.getItem(jh.oc) + 1)), Jf ? (gf(kh.j.CONNECT_TO_GAME_SERVER), gf(kh.j.SHADER_PACK), function() {
            var hh, bh;
            return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.runsInJoinedGame()) && void 0 !== hh && hh
          }() && (0, Dh.reportShaderPackSession)(hh.userContext, Oh).catch((hh => {
            console.error("Failed to report the shader pack session", hh)
          })), function() {
            const hh = function() {
              var hh, bh;
              return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.couldntRunInJoinedGame()) && void 0 !== hh ? hh : null
            }();
            null !== hh && (0, Dh.reportShaderPackCouldntRun)(hh)
          }(), Vh.c.value(void 0)) : Pf("The server ended the game as it joined");
        case "failed":
          if (!Rh.reloading) {
            if (null !== Zh) return Zh;
            if ((Rh.error instanceof Bb.r || Rh.error instanceof Bb.d) && Rh.error.code === xh.e.serverUpdating.code) {
              if (bh.aborted) return Pf("Left the game while it loaded");
              const {
                gameNameWithVariation: hh,
                lobbyName: Bh
              } = (0, Th.c)();
              return qf(hh, Bh), Pf("The server is updating")
            }
            return Rh.error instanceof ob.b ? Vh.c.errorWithCode(Rh.error.messageKey, kh.j.SHADER_PACK, {
              severity: "medium"
            }) : Vh.c.errorWithCode(function(hh) {
              if (hh instanceof Bb.x || hh instanceof Ah.d) return hh.message;
              if (ef(hh)) return (0, uh.j)(hh.code, hh.serverText);
              return uh.d
            }(Rh.error), kh.j.CONNECT_TO_GAME_SERVER, {
              error: Gf(Rh.error) ? Rh.error : void 0,
              severity: yf(Rh.error),
              gameServerUnreachable: (0, xb.c)(Rh.error),
              joinFailure: (0, xb.h)(Rh.error),
              rematch: (0, rh.e)(Rh.error),
              gameRefused: (0, Uh.c)(Rh.error)
            })
          }
          return Pf("Reloading into the new build");
        case "stopped":
          return Pf("The game client stopped, and shows why");
        case "Zh":
          return Pf("Left the game while it loaded")
      }
    }

    function ef(hh) {
      return hh instanceof Bb.r || hh instanceof Bb.d && "attach" !== hh.stage
    }

    function Gf(hh) {
      return !(hh instanceof Bb.x) && !ef(hh) && void 0 === (0, xb.c)(hh)
    }

    function yf(hh) {
      return ef(hh) ? hh instanceof Bb.d && (0, uh.g)(hh.code).requiresRefresh ? "medium" : "low" : Gf(hh) || hh instanceof Bb.x ? "medium" : "low"
    }

    function Pf(hh) {
      return Vh.c.errorWithCode(hh, kh.j.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Zh: !0
      })
    }
    class rf {
      leave(hh) {
        if ((0, Mh.e)()) {
          var bh, Bh;
          if ((0, Oh.d)()) return;
          (0, Hh.d)(!0 === (null === (bh = (0, Mh.s)()) || void 0 === bh || null === (Bh = bh.currentViewer) || void 0 === Bh ? void 0 : Bh.unsavedChanges), hh)
        } else this.leaveLive()
      }
      leaveLive() {
        var hh;
        Qf && (null === (hh = kt()) || void 0 === hh || hh.endGamePack());
        if (!Jf) return;
        Jf = !1, (0, yh.d)();
        try {
          var bh;
          null === (bh = (0, hb.q)()) || void 0 === bh || bh.clearWasmCameraScreen()
        } catch (xh) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", xh)
        }
        const {
          gameNameWithVariation: Bh
        } = (0, Th.c)();
        try {
          nH((0, Rh.f)())
        } finally {
          (0, Th.p)({
            websocketUrl: null
          }), Zh.i.OW("leaveGame", {
            gameNameWithVariation: Bh
          }), (0, oh.O)(), rt(Mh.e)
        }
      }
      isReplay() {
        return (0, Mh.e)()
      }
    }
  },
  44670: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => xh,
      h: () => vh,
      k: () => Oh
    });
    const xh = 12e4,
      Vh = 3e4,
      kh = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: hh => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", hh), () => {
          document.removeEventListener("visibilitychange", hh)
        })
      };

    function Oh(hh) {
      return `it sent no start within ${Math.round(hh)} ms`
    }
    class vh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kh;
        this.timeoutMs = hh, this.onTimeout = bh, this.now = Bh, this.visibility = xh, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = xh.listen((() => {
          this.onVisibility()
        })), xh.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const hh = this.step;
        return null === hh ? 0 : Math.min(this.now() - hh.at, hh.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const hh = this.timeoutMs - this.counted;
        if (hh <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const bh = Math.min(hh, 5e3);
        this.step = {
          at: this.now(),
          ms: bh
        }, this.arm(bh, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(hh, bh) {
        this.timer = setTimeout((() => {
          this.timer = null, bh()
        }), hh)
      }
    }
  },
  39549: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(889);

    function Vh(hh) {
      return [Math.max(xh.l.maxChunkHorizAddDistance, hh[0]), Math.max(xh.l.maxChunkVertAddDistance, hh[1])]
    }
  },
  10152: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      f: () => Vh,
      i: () => kh,
      k: () => Oh,
      o: () => vh
    });
    const xh = "cf-";

    function Vh(hh) {
      return `${xh}${hh}`
    }

    function kh(hh) {
      return hh.slice(xh.length)
    }

    function Oh(hh) {
      return hh.startsWith(Vh("game-server-"))
    }

    function vh(hh) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(hh)
    }
    const Zh = "ipv6_unsupported"
  },
  44567: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
for (const hh in modules) Object.freeze(modules[hh]);