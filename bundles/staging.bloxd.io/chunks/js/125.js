export const id = 125;
export const ids = [125];
export const modules = {
  42650: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      f: () => Ow,
      i: () => Sw,
      l: () => Ww,
      o: () => Vw
    });
    var sw = xw(483),
      Kw = xw(2582),
      ow = xw(8527);
    class vw {
      constructor(ww, dw) {
        this.width = ww, this.capacity = dw, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ww * dw)
      }
      push(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xw = this.data,
          sw = this.next * this.width;
        for (let Kw = 0; Kw < this.width; Kw++) xw[sw + Kw] = ww[dw + Kw];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const xw = [],
          sw = (this.next - this.size + this.capacity) % this.capacity;
        for (let Kw = 0; Kw < this.size; Kw++) {
          const ow = (sw + Kw) % this.capacity * this.width;
          this.data[ow + ww] >= dw && xw.push(Array.from(this.data.subarray(ow, ow + this.width)))
        }
        return xw
      }
      lines() {
        return this.rows().map((ww => ww.join(",")))
      }
    }
    const Ow = 16,
      Ww = {
        idle: 0,
        Vb: 1,
        Wk: 2,
        Yk: 3,
        aD: 4
      },
      Sw = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Cw = {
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
      Hw = 12e3,
      bw = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      mw = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Dw = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Yw = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      tw = ["nowMs", "change", "count"];

    function Mw(ww) {
      return "js" === ww ? Cw.jsClient : Cw.wasmClient
    }
    class nw {
      constructor() {
        this.steps = new vw(Ow, Hw), this.events = new vw(mw.length, Hw), this.frames = new vw(Dw.length, Hw), this.cameraSets = new vw(ow.w, 256), this.changes = new vw(tw.length, 256)
      }
    }
    const Vw = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(mw.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ww, dw) {
        this.startedClient = ww, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Mw(ww)) : dw && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Cw.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new nw, null !== this.startedClient && this.changeAt(this.startedAtMs, Mw(this.startedClient), 1))
      }
      step(ww, dw) {
        var xw;
        ww[dw + 6] !== Ww.aD && (null === (xw = this.rings) || void 0 === xw || xw.steps.push(ww, dw))
      }
      cameraSet(ww, dw) {
        var xw;
        null === (xw = this.rings) || void 0 === xw || xw.cameraSets.push(ww, dw)
      }
      mouseMove(ww, dw) {
        const xw = this.rings;
        if (null === xw) return;
        const sw = this.sample;
        sw[0] = ww.timeStamp, sw[1] = performance.now(), sw[2] = ww.movementX, sw[3] = ww.movementY, sw[4] = dw ? 1 : 0, xw.events.push(sw)
      }
      frame(ww, dw, xw, sw) {
        const Kw = this.rings;
        if (null === Kw || sw === Sw.none) return;
        const ow = this.sample;
        ow[0] = performance.now(), ow[1] = ww, ow[2] = dw, ow[3] = xw, ow[4] = sw, Kw.frames.push(ow)
      }
      change(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ww, dw)
      }
      changeAt(ww, dw, xw) {
        const sw = this.rings;
        if (null === sw) return;
        const Kw = this.sample;
        Kw[0] = ww, Kw[1] = dw, Kw[2] = xw, sw.changes.push(Kw)
      }
      dumpText() {
        var ww, dw;
        const xw = this.rings;
        return [`look records (${this.startedClient}): ${bw.join(",")}`, ...null !== (ww = null === xw || void 0 === xw ? void 0 : xw.steps.lines()) && void 0 !== ww ? ww : [], `mousemove events: ${mw.join(",")}`, ...null !== (dw = null === xw || void 0 === xw ? void 0 : xw.events.lines()) && void 0 !== dw ? dw : []].join("\n")
      }
      toJson(ww, dw) {
        var xw;
        const Kw = ww - 6e4,
          ow = this.rings,
          vw = function(ww, dw) {
            var xw;
            let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ow = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.rows(sw, Kw)) && void 0 !== xw ? xw : [];
            return {
              columns: dw,
              fromMs: 0 === ow.length ? null : ow[0][sw],
              rows: ow
            }
          };
        return {
          version: sw.e,
          client: null !== (xw = this.startedClient) && void 0 !== xw ? xw : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ww,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          JD: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...dw,
          outcomes: Ww,
          frameKinds: Sw,
          changes: Cw,
          lookSteps: vw(null === ow || void 0 === ow ? void 0 : ow.steps, bw),
          mouseMoves: vw(null === ow || void 0 === ow ? void 0 : ow.events, mw, 1),
          frames: vw(null === ow || void 0 === ow ? void 0 : ow.frames, Dw),
          cameraSets: vw(null === ow || void 0 === ow ? void 0 : ow.cameraSets, Yw),
          pageChanges: vw(null === ow || void 0 === ow ? void 0 : ow.changes, tw)
        }
      }
      save(ww) {
        const dw = JSON.stringify(this.toJson(performance.now(), ww));
        (0, Kw.e)(new Blob([dw], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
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
  8527: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => hw,
      A: () => Sd,
      Ac: () => Kd,
      Bb: () => Ww,
      C: () => nw,
      Db: () => jw,
      E: () => Mw,
      Ec: () => gw,
      F: () => aw,
      Fb: () => Sw,
      Gc: () => dd,
      I: () => Wd,
      Ib: () => Jw,
      Ic: () => xd,
      Jb: () => fw,
      Kc: () => rw,
      Lb: () => Rw,
      M: () => Dw,
      Nc: () => lw,
      P: () => uw,
      Pb: () => ew,
      Qc: () => vd,
      Rb: () => Gw,
      Sb: () => zw,
      T: () => Od,
      Tb: () => Fw,
      Uc: () => Kw,
      Wc: () => Cd,
      X: () => tw,
      Xb: () => od,
      Y: () => qw,
      Zb: () => sd,
      b: () => Ew,
      bb: () => vw,
      bc: () => wd,
      dc: () => Zw,
      eb: () => Ow,
      f: () => yw,
      fc: () => Lw,
      h: () => Nw,
      hc: () => Xw,
      ib: () => sw,
      jb: () => ow,
      k: () => Pw,
      lc: () => pw,
      mb: () => Aw,
      n: () => Vw,
      nb: () => Hd,
      ob: () => bw,
      oc: () => Tw,
      p: () => Iw,
      qc: () => Qw,
      r: () => Yw,
      sb: () => mw,
      uc: () => kw,
      v: () => iw,
      w: () => Uw,
      wb: () => Hw,
      xb: () => Cw,
      xc: () => Bw
    });
    const sw = 42,
      Kw = 33.333333333333336,
      ow = {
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
      vw = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Ow = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Ww = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Sw = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Cw = {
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
      Hw = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      bw = 22,
      mw = {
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
      Dw = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Yw = {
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
      tw = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Mw = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      nw = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      Vw = {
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
      Iw = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Nw = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Pw = 16,
      yw = 524288,
      Ew = 1048576,
      fw = 8,
      Jw = 1,
      pw = {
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
      Tw = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Uw = 6,
      iw = 1,
      aw = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Aw = {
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
      jw = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      hw = {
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
      qw = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      uw = 4,
      rw = 4,
      lw = 65535,
      kw = {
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
      Qw = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Rw = 88,
      zw = 0,
      ew = 24,
      Gw = 48,
      Fw = 80,
      Zw = {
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
      Xw = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Bw = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Lw = {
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
      gw = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      wd = 65535,
      dd = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      xd = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      sd = 2,
      Kd = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      od = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      vd = {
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
      Od = {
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
      Wd = {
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
      Sd = 8,
      Cd = {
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
      Hd = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);