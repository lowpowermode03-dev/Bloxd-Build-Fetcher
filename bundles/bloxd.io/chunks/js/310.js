export const id = 310;
export const ids = [310];
export const modules = {
  41596: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE,
      c: () => UE,
      d: () => qE,
      h: () => DE,
      i: () => JE
    });
    var uE = XE(765),
      OE = XE(2401),
      pE = XE(7849);
    class lE {
      constructor(EE, mE) {
        this.width = EE, this.capacity = mE, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(EE * mE)
      }
      push(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const XE = this.data,
          uE = this.next * this.width;
        for (let OE = 0; OE < this.width; OE++) XE[uE + OE] = EE[mE + OE];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const XE = [],
          uE = (this.next - this.size + this.capacity) % this.capacity;
        for (let OE = 0; OE < this.size; OE++) {
          const pE = (uE + OE) % this.capacity * this.width;
          this.data[pE + EE] >= mE && XE.push(Array.from(this.data.subarray(pE, pE + this.width)))
        }
        return XE
      }
      lines() {
        return this.rows().map((EE => EE.join(",")))
      }
    }
    const UE = 16,
      DE = {
        idle: 0,
        II: 1,
        BmE: 2,
        fmE: 3,
        jL: 4
      },
      qE = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      CE = {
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
      IE = 12e3,
      cE = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      LE = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      ME = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      eE = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      AE = ["nowMs", "change", "count"];

    function PE(EE) {
      return "js" === EE ? CE.jsClient : CE.wasmClient
    }
    class oE {
      constructor() {
        this.steps = new lE(UE, IE), this.events = new lE(LE.length, IE), this.frames = new lE(ME.length, IE), this.cameraSets = new lE(pE.w, 256), this.changes = new lE(AE.length, 256)
      }
    }
    const JE = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(LE.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(EE, mE) {
        this.startedClient = EE, this.startedAtMs = performance.now(), null !== this.rings ? this.change(PE(EE)) : mE && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(CE.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new oE, null !== this.startedClient && this.changeAt(this.startedAtMs, PE(this.startedClient), 1))
      }
      step(EE, mE) {
        var XE;
        EE[mE + 6] !== DE.jL && (null === (XE = this.rings) || void 0 === XE || XE.steps.push(EE, mE))
      }
      cameraSet(EE, mE) {
        var XE;
        null === (XE = this.rings) || void 0 === XE || XE.cameraSets.push(EE, mE)
      }
      mouseMove(EE, mE) {
        const XE = this.rings;
        if (null === XE) return;
        const uE = this.sample;
        uE[0] = EE.timeStamp, uE[1] = performance.now(), uE[2] = EE.movementX, uE[3] = EE.movementY, uE[4] = mE ? 1 : 0, XE.events.push(uE)
      }
      frame(EE, mE, XE, uE) {
        const OE = this.rings;
        if (null === OE || uE === qE.none) return;
        const pE = this.sample;
        pE[0] = performance.now(), pE[1] = EE, pE[2] = mE, pE[3] = XE, pE[4] = uE, OE.frames.push(pE)
      }
      change(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), EE, mE)
      }
      changeAt(EE, mE, XE) {
        const uE = this.rings;
        if (null === uE) return;
        const OE = this.sample;
        OE[0] = EE, OE[1] = mE, OE[2] = XE, uE.changes.push(OE)
      }
      dumpText() {
        var EE, mE;
        const XE = this.rings;
        return [`look records (${this.startedClient}): ${cE.join(",")}`, ...null !== (EE = null === XE || void 0 === XE ? void 0 : XE.steps.lines()) && void 0 !== EE ? EE : [], `mousemove events: ${LE.join(",")}`, ...null !== (mE = null === XE || void 0 === XE ? void 0 : XE.events.lines()) && void 0 !== mE ? mE : []].join("\n")
      }
      toJson(EE, mE) {
        var XE;
        const OE = EE - 6e4,
          pE = this.rings,
          lE = function(EE, mE) {
            var XE;
            let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const pE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.rows(uE, OE)) && void 0 !== XE ? XE : [];
            return {
              columns: mE,
              fromMs: 0 === pE.length ? null : pE[0][uE],
              rows: pE
            }
          };
        return {
          version: uE.d,
          client: null !== (XE = this.startedClient) && void 0 !== XE ? XE : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: EE,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          yL: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...mE,
          outcomes: DE,
          frameKinds: qE,
          changes: CE,
          lookSteps: lE(null === pE || void 0 === pE ? void 0 : pE.steps, cE),
          mouseMoves: lE(null === pE || void 0 === pE ? void 0 : pE.events, LE, 1),
          frames: lE(null === pE || void 0 === pE ? void 0 : pE.frames, ME),
          cameraSets: lE(null === pE || void 0 === pE ? void 0 : pE.cameraSets, eE),
          pageChanges: lE(null === pE || void 0 === pE ? void 0 : pE.changes, AE)
        }
      }
      save(EE) {
        const mE = JSON.stringify(this.toJson(performance.now(), EE));
        (0, OE.b)(new Blob([mE], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41587: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      LOOK_DEBUG_HEADER: () => IE,
      endLookDebugTake: () => oE,
      noteLookDroppedCopy: () => JE,
      saveLookCapture: () => TE,
      startLookDebug: () => PE
    });
    var uE = XE(7849),
      OE = XE(1726),
      pE = XE(2595);
    const lE = new Map(Object.entries(uE.C).map((EE => {
      let [mE, XE] = EE;
      return [XE, mE]
    })));

    function UE(EE) {
      return (0, pE.v)(EE).toFixed(1)
    }

    function DE(EE, mE) {
      return `camera set by ${lE.get(EE[mE+1])}: heading ${`${UE(EE[mE+2])} -> ${UE(EE[mE+4])}`} deg, pitch ${`${UE(EE[mE+3])} -> ${UE(EE[mE+5])}`} deg, at ${EE[mE].toFixed(1)} ms`
    }
    var qE = XE(41596),
      CE = XE(1255);
    const IE = 2;

    function cE(EE) {
      return Number.isFinite(EE) ? String(Math.round(10 * EE) / 10) : String(EE)
    }

    function LE(EE) {
      return Number.isFinite(EE) ? EE.toFixed(1) : String(EE)
    }
    class ME {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.BmE = 0, this.pastLimit = 0, this.lockSkips = 0, this.jL = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.BmE > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.BmE > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class eE {
      constructor() {
        var EE = this;
        this.topicOn = (0, OE.k)("look"), this.remote = (0, OE.m)(), this.tally = new ME, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(mE) {
          let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (qE.i.step(mE, XE), !EE.topicOn) return;
          const uE = mE[XE],
            OE = mE[XE + 1],
            pE = mE[XE + 2],
            lE = mE[XE + 3],
            UE = mE[XE + 4],
            DE = mE[XE + 5],
            CE = mE[XE + 6],
            IE = mE[XE + 7],
            ME = mE[XE + 8],
            eE = mE[XE + 9],
            AE = EE.tally;
          switch (AE.frames++, AE.menuFrames += mE[XE + 10], AE.frozenFrames += mE[XE + 11], AE.locklessFrames += mE[XE + 12], AE.unpointedDrops += mE[XE + 13], AE.menuDrops += mE[XE + 14], AE.frozenDrops += mE[XE + 15], CE) {
            case qE.h.idle:
              return void AE.idle++;
            case qE.h.jL:
              return void AE.jL++;
            case qE.h.fmE:
              return AE.lockSkips++, void(0 === pE && 0 === lE || EE.outlier(`lock skip dropped raw (${cE(pE)}, ${cE(lE)}) at ${LE(uE)} ms`))
          }
          AE.looked++, Number.isFinite(OE) && (AE.dtMin = Math.min(AE.dtMin, OE), AE.dtMax = Math.max(AE.dtMax, OE), AE.dtSum += OE, OE > 0 && (AE.peakRate = Math.max(AE.peakRate, Math.hypot(UE, DE) / OE))), AE.raw[0] += pE, AE.raw[1] += lE, 0 === pE && 0 === lE || AE.rawFrames++, AE.turned[0] += UE, AE.turned[1] += DE;
          const PE = Math.abs(pE) > eE || Math.abs(lE) > eE,
            oE = `raw (${cE(pE)}, ${cE(lE)}) over ${LE(OE)} ms, limit ${cE(eE)}, filter v (${IE.toFixed(3)}, ${ME.toFixed(3)}) px/ms, at ${LE(uE)} ms`;
          CE === qE.h.BmE ? (AE.BmE++, EE.outlier(`spike put right: ${oE} -> turned (${cE(UE)}, ${cE(DE)})`)) : PE ? (AE.pastLimit++, EE.outlier(`kept past limit: ${oE}`)) : OE > 50 && (AE.longFrames++, EE.remote || EE.outlier(`long frame: ${oE}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = EE => {
          this.pointerType = EE.pointerType, this.pointerMoved = "pointermove" === EE.type
        }, this.onMouseMove = EE => {
          var mE;
          const XE = null !== document.pointerLockElement;
          if (qE.i.mouseMove(EE, XE), !this.topicOn) return;
          const uE = this.tally,
            {
              movementX: OE,
              movementY: pE
            } = EE;
          uE.events++, uE.pointers.set(this.pointerType, (null !== (mE = uE.pointers.get(this.pointerType)) && void 0 !== mE ? mE : 0) + 1);
          const lE = Math.max(Math.abs(OE), Math.abs(pE));
          uE.eventMax = Math.max(uE.eventMax, lE), lE > 0 && ("touch" !== this.pointerType || this.pointerMoved) && uE.pointerMoves++, lE >= 200 && (uE.bigEvents++, this.eventOutlier(`big mousemove (${OE}, ${pE}) at ${LE(EE.timeStamp)} ms, lock ${XE?"held":"free"}`))
        }, this.onLockChange = () => {
          const EE = document.pointerLockElement;
          EE ? qE.i.lockGained() : qE.i.change(qE.b.lockLost), this.topicOn && (0, OE.f)("look", `pointer lock ${EE?`gained (${EE.tagName.toLowerCase()})`:"lost"} at ${LE(performance.now())} ms`)
        }, this.onLockError = () => {
          qE.i.change(qE.b.lockError), this.topicOn && (0, OE.f)("look", `pointer lock request failed at ${LE(performance.now())} ms`)
        }, this.onVisibility = () => {
          qE.i.change("hidden" === document.visibilityState ? qE.b.hidden : qE.b.visible), this.topicOn && (0, OE.f)("look", `page ${document.visibilityState} at ${LE(performance.now())} ms`)
        }, this.onFocus = () => {
          qE.i.change(qE.b.focus)
        }, this.onBlur = () => {
          qE.i.change(qE.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const EE = this.tally;
          if (this.tally = new ME, !EE.moved()) return;
          if (this.remote && !EE.hasEvent()) {
            const mE = performance.now();
            if (!EE.unlooked() || mE - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = mE
          }
          const mE = EE.looked > 0 ? EE.dtSum / EE.looked : NaN,
            XE = [`${EE.frames} frames (${EE.looked} looked, ${EE.idle} idle${"wasm"===qE.i.client?`, ${EE.jL} carried`:""})`, `dt avg ${LE(mE)} min ${LE(EE.dtMin)} max ${LE(EE.dtMax)}, ${EE.longFrames} long`, `${EE.events} mousemoves (max ${cE(EE.eventMax)} px, ${EE.bigEvents} big)`, `raw (${cE(EE.raw[0])}, ${cE(EE.raw[1])}) turned (${cE(EE.turned[0])}, ${cE(EE.turned[1])})`, `peak ${EE.peakRate.toFixed(2)} px/ms`, `put right ${EE.BmE}, past limit ${EE.pastLimit}, lock skips ${EE.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          EE.dropped > 0 && XE.push(`${EE.dropped} doubled spike copies dropped`), EE.cameraSets > 0 && XE.push(`${EE.cameraSets} camera sets`), EE.cameraSetsLost > 0 && XE.push(`${EE.cameraSetsLost} camera set records lost`), EE.lost > 0 && XE.push(`${EE.lost} records lost`), EE.suppressed > 0 && XE.push(`${EE.suppressed} outlier lines not shown`), (0, OE.f)("look", `1s: ${XE.join("; ")}`);
          const uE = [];
          EE.events > 0 && uE.push(`moves by pointer: ${Array.from(EE.pointers,(EE=>{let[mE,XE]=EE;return`${mE} ${XE}`})).join(", ")}`), "wasm" === qE.i.client && uE.push(`menu ${EE.menuFrames}, frozen ${EE.frozenFrames}, lockless ${EE.locklessFrames} frames`, `moves dropped: unpointed ${EE.unpointedDrops}, menu ${EE.menuDrops}, frozen ${EE.frozenDrops}`), uE.length > 0 && (!this.remote || EE.inputWorthLogging()) && (0, OE.f)("look", `1s input: ${uE.join("; ")}`)
        }
      }
      start(EE, mE) {
        if (qE.i.start(EE, null !== document.pointerLockElement), this.takes = mE, this.topicOn) {
          const {
            screen: mE
          } = window;
          (0, OE.f)("look", `start: ${EE} client, dpr ${window.devicePixelRatio}, screen ${mE.width}x${mE.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, CE.b)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const EE of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(EE, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, OE.e)("look", (() => qE.i.dumpText()))
        }
      }
      outlier(EE) {
        const mE = this.tally;
        mE.outliers >= 20 ? mE.suppressed++ : (mE.outliers++, (0, OE.f)("look", EE))
      }
      eventOutlier(EE) {
        const mE = this.tally;
        mE.eventLines >= 10 ? mE.suppressed++ : (mE.eventLines++, (0, OE.f)("look", EE))
      }
      takeRecords() {
        if (null === this.takes) return;
        const EE = this.takes.look();
        if (EE.length >= IE) {
          this.counted(qE.b.stepsLost, EE[0]), this.counted(qE.b.droppedCopies, EE[1]);
          for (let mE = IE; mE + qE.c <= EE.length; mE += qE.c) this.record(EE, mE)
        }
        const mE = this.takes.cameraSets();
        if (mE.length >= uE.u) {
          this.counted(qE.b.cameraSetsLost, mE[0]);
          for (let EE = uE.u; EE + uE.w <= mE.length; EE += uE.w) qE.i.cameraSet(mE, EE), this.topicOn && (this.tally.cameraSets++, this.outlier(DE(mE, EE)))
        }
      }
      droppedCopy() {
        this.counted(qE.b.droppedCopies, 1)
      }
      counted(EE, mE) {
        if (0 === mE) return;
        if (qE.i.change(EE, mE), !this.topicOn) return;
        const XE = this.tally;
        EE === qE.b.droppedCopies ? XE.dropped += mE : EE === qE.b.stepsLost ? XE.lost += mE : XE.cameraSetsLost += mE
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let AE = null;

    function PE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return AE ??= new eE, AE.start(EE, mE), AE.record
    }

    function oE() {
      var EE;
      null === (EE = AE) || void 0 === EE || EE.endTake()
    }

    function JE() {
      var EE;
      null === (EE = AE) || void 0 === EE || EE.droppedCopy()
    }
    async function TE(EE) {
      var mE;
      null === (mE = AE) || void 0 === mE || mE.takeRecords();
      const {
        clientHintsRead: uE,
        debugDeviceLines: OE
      } = await XE.e(38).then((() => XE(10209)));
      await uE, qE.i.save({
        ...EE,
        device: OE()
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);