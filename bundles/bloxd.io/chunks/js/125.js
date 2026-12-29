export const id = 125;
export const ids = [125];
export const modules = {
  42588: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      e: () => vh,
      f: () => Rh,
      g: () => Zh,
      k: () => mh
    });
    var xh = Bh(423),
      Vh = Bh(2382),
      kh = Bh(8393);
    class Oh {
      constructor(hh, bh) {
        this.width = hh, this.capacity = bh, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(hh * bh)
      }
      push(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bh = this.data,
          xh = this.next * this.width;
        for (let Vh = 0; Vh < this.width; Vh++) Bh[xh + Vh] = hh[bh + Vh];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Bh = [],
          xh = (this.next - this.size + this.capacity) % this.capacity;
        for (let Vh = 0; Vh < this.size; Vh++) {
          const kh = (xh + Vh) % this.capacity * this.width;
          this.data[kh + hh] >= bh && Bh.push(Array.from(this.data.subarray(kh, kh + this.width)))
        }
        return Bh
      }
      lines() {
        return this.rows().map((hh => hh.join(",")))
      }
    }
    const vh = 16,
      Zh = {
        idle: 0,
        ZW: 1,
        RD: 2,
        nD: 3,
        zH: 4
      },
      Rh = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      nh = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      oh = 12e3,
      Wh = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Th = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Hh = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      th = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      fh = ["nowMs", "change", "count"];

    function Xh(hh) {
      return "js" === hh ? nh.jsClient : nh.wasmClient
    }
    class Kh {
      constructor() {
        this.steps = new Oh(vh, oh), this.events = new Oh(Th.length, oh), this.frames = new Oh(Hh.length, oh), this.cameraSets = new Oh(kh.v, 256), this.changes = new Oh(fh.length, 256)
      }
    }
    const mh = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Th.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(hh, bh) {
        this.startedClient = hh, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Xh(hh)) : bh && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(nh.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Kh, null !== this.startedClient && this.changeAt(this.startedAtMs, Xh(this.startedClient), 1))
      }
      step(hh, bh) {
        var Bh;
        hh[bh + 6] !== Zh.zH && (null === (Bh = this.rings) || void 0 === Bh || Bh.steps.push(hh, bh))
      }
      cameraSet(hh, bh) {
        var Bh;
        null === (Bh = this.rings) || void 0 === Bh || Bh.cameraSets.push(hh, bh)
      }
      mouseMove(hh, bh) {
        const Bh = this.rings;
        if (null === Bh) return;
        const xh = this.sample;
        xh[0] = hh.timeStamp, xh[1] = performance.now(), xh[2] = hh.movementX, xh[3] = hh.movementY, xh[4] = bh ? 1 : 0, Bh.events.push(xh)
      }
      frame(hh, bh, Bh, xh) {
        const Vh = this.rings;
        if (null === Vh || xh === Rh.none) return;
        const kh = this.sample;
        kh[0] = performance.now(), kh[1] = hh, kh[2] = bh, kh[3] = Bh, kh[4] = xh, Vh.frames.push(kh)
      }
      change(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), hh, bh)
      }
      changeAt(hh, bh, Bh) {
        const xh = this.rings;
        if (null === xh) return;
        const Vh = this.sample;
        Vh[0] = hh, Vh[1] = bh, Vh[2] = Bh, xh.changes.push(Vh)
      }
      dumpText() {
        var hh, bh;
        const Bh = this.rings;
        return [`look records (${this.startedClient}): ${Wh.join(",")}`, ...null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.steps.lines()) && void 0 !== hh ? hh : [], `mousemove events: ${Th.join(",")}`, ...null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.events.lines()) && void 0 !== bh ? bh : []].join("\n")
      }
      toJson(hh, bh) {
        var Bh;
        const Vh = hh - 6e4,
          kh = this.rings,
          Oh = function(hh, bh) {
            var Bh;
            let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const kh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.rows(xh, Vh)) && void 0 !== Bh ? Bh : [];
            return {
              columns: bh,
              fromMs: 0 === kh.length ? null : kh[0][xh],
              rows: kh
            }
          };
        return {
          version: xh.c,
          client: null !== (Bh = this.startedClient) && void 0 !== Bh ? Bh : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: hh,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          gH: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...bh,
          outcomes: Zh,
          frameKinds: Rh,
          changes: nh,
          lookSteps: Oh(null === kh || void 0 === kh ? void 0 : kh.steps, Wh),
          mouseMoves: Oh(null === kh || void 0 === kh ? void 0 : kh.events, Th, 1),
          frames: Oh(null === kh || void 0 === kh ? void 0 : kh.frames, Hh),
          cameraSets: Oh(null === kh || void 0 === kh ? void 0 : kh.cameraSets, th),
          pageChanges: Oh(null === kh || void 0 === kh ? void 0 : kh.changes, fh)
        }
      }
      save(hh) {
        const bh = JSON.stringify(this.toJson(performance.now(), hh));
        (0, Vh.e)(new Blob([bh], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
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
  8393: (hh, bh, Bh) => {
    Bh.d(bh, {
      $: () => nb,
      B: () => Kh,
      Cb: () => jh,
      Cc: () => qh,
      D: () => Xh,
      Eb: () => Gh,
      Ec: () => zh,
      F: () => Sh,
      G: () => vb,
      Hc: () => kb,
      Ib: () => yh,
      Ic: () => Vh,
      J: () => Hh,
      K: () => sh,
      Kb: () => eh,
      Lb: () => Ph,
      M: () => Ob,
      Mc: () => Rb,
      N: () => fh,
      Ob: () => Vb,
      Q: () => Fh,
      R: () => gh,
      Rb: () => Bb,
      Ub: () => uh,
      V: () => Oh,
      W: () => vh,
      Wb: () => rh,
      Y: () => xh,
      Z: () => kh,
      Zb: () => Mh,
      _: () => ah,
      bc: () => Uh,
      cb: () => Wh,
      d: () => Yh,
      eb: () => Th,
      ec: () => ph,
      fb: () => oh,
      g: () => ih,
      ic: () => dh,
      jb: () => nh,
      k: () => lh,
      l: () => Ch,
      lb: () => Zh,
      mc: () => Dh,
      n: () => mh,
      nc: () => ch,
      o: () => wh,
      pb: () => Nh,
      pc: () => Ah,
      q: () => th,
      t: () => Jh,
      tb: () => Rh,
      tc: () => xb,
      v: () => Ih,
      vb: () => Lh,
      wc: () => Eh,
      xc: () => hb,
      y: () => Zb,
      yb: () => Qh,
      yc: () => bb
    });
    const xh = 42,
      Vh = 33.333333333333336,
      kh = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      Oh = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      vh = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Zh = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Rh = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      nh = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      oh = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      Wh = 22,
      Th = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      Hh = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      th = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      fh = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Xh = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Kh = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      mh = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      wh = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      lh = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Ch = 16,
      ih = 524288,
      Yh = 1048576,
      Qh = 8,
      Lh = 1,
      ph = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      dh = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Ih = 6,
      Jh = 1,
      Sh = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      ah = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      Nh = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      gh = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Fh = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      sh = 4,
      qh = 4,
      zh = 65535,
      ch = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      Dh = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      jh = 88,
      eh = 0,
      Gh = 24,
      yh = 48,
      Ph = 80,
      rh = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Uh = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Ah = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Mh = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Eh = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      uh = 65535,
      hb = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      bb = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Bb = 2,
      xb = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Vb = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      kb = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      Ob = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      vb = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Zb = 8,
      Rb = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      nb = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);