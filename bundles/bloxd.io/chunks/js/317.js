export const id = 317;
export const ids = [317];
export const modules = {
  41987: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      e: () => SI,
      f: () => GI,
      i: () => fI,
      m: () => pI
    });
    var AI = eI(728),
      XI = eI(2303),
      aI = eI(7679);
    class KI {
      constructor(II, LI) {
        this.width = II, this.capacity = LI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * LI)
      }
      push(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eI = this.data,
          AI = this.next * this.width;
        for (let XI = 0; XI < this.width; XI++) eI[AI + XI] = II[LI + XI];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const eI = [],
          AI = (this.next - this.size + this.capacity) % this.capacity;
        for (let XI = 0; XI < this.size; XI++) {
          const aI = (AI + XI) % this.capacity * this.width;
          this.data[aI + II] >= LI && eI.push(Array.from(this.data.subarray(aI, aI + this.width)))
        }
        return eI
      }
      lines() {
        return this.rows().map((II => II.join(",")))
      }
    }
    const SI = 16,
      fI = {
        idle: 0,
        my: 1,
        oII: 2,
        ILI: 3,
        gH: 4
      },
      GI = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      uI = {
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
      yI = 12e3,
      TI = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      HI = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      vI = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      cI = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      JI = ["nowMs", "change", "count"];

    function BI(II) {
      return "js" === II ? uI.jsClient : uI.wasmClient
    }
    class hI {
      constructor() {
        this.steps = new KI(SI, yI), this.events = new KI(HI.length, yI), this.frames = new KI(vI.length, yI), this.cameraSets = new KI(aI.p, 256), this.changes = new KI(JI.length, 256)
      }
    }
    const pI = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(HI.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(II, LI) {
        this.startedClient = II, this.startedAtMs = performance.now(), null !== this.rings ? this.change(BI(II)) : LI && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(uI.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new hI, null !== this.startedClient && this.changeAt(this.startedAtMs, BI(this.startedClient), 1))
      }
      step(II, LI) {
        var eI;
        II[LI + 6] !== fI.gH && (null === (eI = this.rings) || void 0 === eI || eI.steps.push(II, LI))
      }
      cameraSet(II, LI) {
        var eI;
        null === (eI = this.rings) || void 0 === eI || eI.cameraSets.push(II, LI)
      }
      mouseMove(II, LI) {
        const eI = this.rings;
        if (null === eI) return;
        const AI = this.sample;
        AI[0] = II.timeStamp, AI[1] = performance.now(), AI[2] = II.movementX, AI[3] = II.movementY, AI[4] = LI ? 1 : 0, eI.events.push(AI)
      }
      frame(II, LI, eI, AI) {
        const XI = this.rings;
        if (null === XI || AI === GI.none) return;
        const aI = this.sample;
        aI[0] = performance.now(), aI[1] = II, aI[2] = LI, aI[3] = eI, aI[4] = AI, XI.frames.push(aI)
      }
      change(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), II, LI)
      }
      changeAt(II, LI, eI) {
        const AI = this.rings;
        if (null === AI) return;
        const XI = this.sample;
        XI[0] = II, XI[1] = LI, XI[2] = eI, AI.changes.push(XI)
      }
      dumpText() {
        var II, LI;
        const eI = this.rings;
        return [`look records (${this.startedClient}): ${TI.join(",")}`, ...null !== (II = null === eI || void 0 === eI ? void 0 : eI.steps.lines()) && void 0 !== II ? II : [], `mousemove events: ${HI.join(",")}`, ...null !== (LI = null === eI || void 0 === eI ? void 0 : eI.events.lines()) && void 0 !== LI ? LI : []].join("\n")
      }
      toJson(II, LI) {
        var eI;
        const XI = II - 6e4,
          aI = this.rings,
          KI = function(II, LI) {
            var eI;
            let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const aI = null !== (eI = null === II || void 0 === II ? void 0 : II.rows(AI, XI)) && void 0 !== eI ? eI : [];
            return {
              columns: LI,
              fromMs: 0 === aI.length ? null : aI[0][AI],
              rows: aI
            }
          };
        return {
          version: AI.b,
          client: null !== (eI = this.startedClient) && void 0 !== eI ? eI : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: II,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          rH: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...LI,
          outcomes: fI,
          frameKinds: GI,
          changes: uI,
          lookSteps: KI(null === aI || void 0 === aI ? void 0 : aI.steps, TI),
          mouseMoves: KI(null === aI || void 0 === aI ? void 0 : aI.events, HI, 1),
          frames: KI(null === aI || void 0 === aI ? void 0 : aI.frames, vI),
          cameraSets: KI(null === aI || void 0 === aI ? void 0 : aI.cameraSets, cI),
          pageChanges: KI(null === aI || void 0 === aI ? void 0 : aI.changes, JI)
        }
      }
      save(II) {
        const LI = JSON.stringify(this.toJson(performance.now(), II));
        (0, XI.e)(new Blob([LI], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41985: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      LOOK_DEBUG_HEADER: () => yI,
      endLookDebugTake: () => hI,
      noteLookDroppedCopy: () => pI,
      saveLookCapture: () => zI,
      startLookDebug: () => BI
    });
    var AI = eI(7679),
      XI = eI(1615),
      aI = eI(2487);
    const KI = new Map(Object.entries(AI.s).map((II => {
      let [LI, eI] = II;
      return [eI, LI]
    })));

    function SI(II) {
      return (0, aI.r)(II).toFixed(1)
    }

    function fI(II, LI) {
      return `camera set by ${KI.get(II[LI+1])}: heading ${`${SI(II[LI+2])} -> ${SI(II[LI+4])}`} deg, pitch ${`${SI(II[LI+3])} -> ${SI(II[LI+5])}`} deg, at ${II[LI].toFixed(1)} ms`
    }
    var GI = eI(41987),
      uI = eI(1200);
    const yI = 2;

    function TI(II) {
      return Number.isFinite(II) ? String(Math.round(10 * II) / 10) : String(II)
    }

    function HI(II) {
      return Number.isFinite(II) ? II.toFixed(1) : String(II)
    }
    class vI {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.oII = 0, this.pastLimit = 0, this.lockSkips = 0, this.gH = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.oII > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.oII > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class cI {
      constructor() {
        var II = this;
        this.topicOn = (0, XI.q)("look"), this.remote = (0, XI.u)(), this.tally = new vI, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(LI) {
          let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (GI.m.step(LI, eI), !II.topicOn) return;
          const AI = LI[eI],
            XI = LI[eI + 1],
            aI = LI[eI + 2],
            KI = LI[eI + 3],
            SI = LI[eI + 4],
            fI = LI[eI + 5],
            uI = LI[eI + 6],
            yI = LI[eI + 7],
            vI = LI[eI + 8],
            cI = LI[eI + 9],
            JI = II.tally;
          switch (JI.frames++, JI.menuFrames += LI[eI + 10], JI.frozenFrames += LI[eI + 11], JI.locklessFrames += LI[eI + 12], JI.unpointedDrops += LI[eI + 13], JI.menuDrops += LI[eI + 14], JI.frozenDrops += LI[eI + 15], uI) {
            case GI.i.idle:
              return void JI.idle++;
            case GI.i.gH:
              return void JI.gH++;
            case GI.i.ILI:
              return JI.lockSkips++, void(0 === aI && 0 === KI || II.outlier(`lock skip dropped raw (${TI(aI)}, ${TI(KI)}) at ${HI(AI)} ms`))
          }
          JI.looked++, Number.isFinite(XI) && (JI.dtMin = Math.min(JI.dtMin, XI), JI.dtMax = Math.max(JI.dtMax, XI), JI.dtSum += XI, XI > 0 && (JI.peakRate = Math.max(JI.peakRate, Math.hypot(SI, fI) / XI))), JI.raw[0] += aI, JI.raw[1] += KI, 0 === aI && 0 === KI || JI.rawFrames++, JI.turned[0] += SI, JI.turned[1] += fI;
          const BI = Math.abs(aI) > cI || Math.abs(KI) > cI,
            hI = `raw (${TI(aI)}, ${TI(KI)}) over ${HI(XI)} ms, limit ${TI(cI)}, filter v (${yI.toFixed(3)}, ${vI.toFixed(3)}) px/ms, at ${HI(AI)} ms`;
          uI === GI.i.oII ? (JI.oII++, II.outlier(`spike put right: ${hI} -> turned (${TI(SI)}, ${TI(fI)})`)) : BI ? (JI.pastLimit++, II.outlier(`kept past limit: ${hI}`)) : XI > 50 && (JI.longFrames++, II.remote || II.outlier(`long frame: ${hI}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = II => {
          this.pointerType = II.pointerType, this.pointerMoved = "pointermove" === II.type
        }, this.onMouseMove = II => {
          var LI;
          const eI = null !== document.pointerLockElement;
          if (GI.m.mouseMove(II, eI), !this.topicOn) return;
          const AI = this.tally,
            {
              movementX: XI,
              movementY: aI
            } = II;
          AI.events++, AI.pointers.set(this.pointerType, (null !== (LI = AI.pointers.get(this.pointerType)) && void 0 !== LI ? LI : 0) + 1);
          const KI = Math.max(Math.abs(XI), Math.abs(aI));
          AI.eventMax = Math.max(AI.eventMax, KI), KI > 0 && ("touch" !== this.pointerType || this.pointerMoved) && AI.pointerMoves++, KI >= 200 && (AI.bigEvents++, this.eventOutlier(`big mousemove (${XI}, ${aI}) at ${HI(II.timeStamp)} ms, lock ${eI?"held":"free"}`))
        }, this.onLockChange = () => {
          const II = document.pointerLockElement;
          II ? GI.m.lockGained() : GI.m.change(GI.d.lockLost), this.topicOn && (0, XI.l)("look", `pointer lock ${II?`gained (${II.tagName.toLowerCase()})`:"lost"} at ${HI(performance.now())} ms`)
        }, this.onLockError = () => {
          GI.m.change(GI.d.lockError), this.topicOn && (0, XI.l)("look", `pointer lock request failed at ${HI(performance.now())} ms`)
        }, this.onVisibility = () => {
          GI.m.change("hidden" === document.visibilityState ? GI.d.hidden : GI.d.visible), this.topicOn && (0, XI.l)("look", `page ${document.visibilityState} at ${HI(performance.now())} ms`)
        }, this.onFocus = () => {
          GI.m.change(GI.d.focus)
        }, this.onBlur = () => {
          GI.m.change(GI.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const II = this.tally;
          if (this.tally = new vI, !II.moved()) return;
          if (this.remote && !II.hasEvent()) {
            const LI = performance.now();
            if (!II.unlooked() || LI - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = LI
          }
          const LI = II.looked > 0 ? II.dtSum / II.looked : NaN,
            eI = [`${II.frames} frames (${II.looked} looked, ${II.idle} idle${"wasm"===GI.m.client?`, ${II.gH} carried`:""})`, `dt avg ${HI(LI)} min ${HI(II.dtMin)} max ${HI(II.dtMax)}, ${II.longFrames} long`, `${II.events} mousemoves (max ${TI(II.eventMax)} px, ${II.bigEvents} big)`, `raw (${TI(II.raw[0])}, ${TI(II.raw[1])}) turned (${TI(II.turned[0])}, ${TI(II.turned[1])})`, `peak ${II.peakRate.toFixed(2)} px/ms`, `put right ${II.oII}, past limit ${II.pastLimit}, lock skips ${II.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          II.dropped > 0 && eI.push(`${II.dropped} doubled spike copies dropped`), II.cameraSets > 0 && eI.push(`${II.cameraSets} camera sets`), II.cameraSetsLost > 0 && eI.push(`${II.cameraSetsLost} camera set records lost`), II.lost > 0 && eI.push(`${II.lost} records lost`), II.suppressed > 0 && eI.push(`${II.suppressed} outlier lines not shown`), (0, XI.l)("look", `1s: ${eI.join("; ")}`);
          const AI = [];
          II.events > 0 && AI.push(`moves by pointer: ${Array.from(II.pointers,(II=>{let[LI,eI]=II;return`${LI} ${eI}`})).join(", ")}`), "wasm" === GI.m.client && AI.push(`menu ${II.menuFrames}, frozen ${II.frozenFrames}, lockless ${II.locklessFrames} frames`, `moves dropped: unpointed ${II.unpointedDrops}, menu ${II.menuDrops}, frozen ${II.frozenDrops}`), AI.length > 0 && (!this.remote || II.inputWorthLogging()) && (0, XI.l)("look", `1s input: ${AI.join("; ")}`)
        }
      }
      start(II, LI) {
        if (GI.m.start(II, null !== document.pointerLockElement), this.takes = LI, this.topicOn) {
          const {
            screen: LI
          } = window;
          (0, XI.l)("look", `start: ${II} client, dpr ${window.devicePixelRatio}, screen ${LI.width}x${LI.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, uI.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const II of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(II, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, XI.j)("look", (() => GI.m.dumpText()))
        }
      }
      outlier(II) {
        const LI = this.tally;
        LI.outliers >= 20 ? LI.suppressed++ : (LI.outliers++, (0, XI.l)("look", II))
      }
      eventOutlier(II) {
        const LI = this.tally;
        LI.eventLines >= 10 ? LI.suppressed++ : (LI.eventLines++, (0, XI.l)("look", II))
      }
      takeRecords() {
        if (null === this.takes) return;
        const II = this.takes.look();
        if (II.length >= yI) {
          this.counted(GI.d.stepsLost, II[0]), this.counted(GI.d.droppedCopies, II[1]);
          for (let LI = yI; LI + GI.e <= II.length; LI += GI.e) this.record(II, LI)
        }
        const LI = this.takes.cameraSets();
        if (LI.length >= AI.o) {
          this.counted(GI.d.cameraSetsLost, LI[0]);
          for (let II = AI.o; II + AI.p <= LI.length; II += AI.p) GI.m.cameraSet(LI, II), this.topicOn && (this.tally.cameraSets++, this.outlier(fI(LI, II)))
        }
      }
      droppedCopy() {
        this.counted(GI.d.droppedCopies, 1)
      }
      counted(II, LI) {
        if (0 === LI) return;
        if (GI.m.change(II, LI), !this.topicOn) return;
        const eI = this.tally;
        II === GI.d.droppedCopies ? eI.dropped += LI : II === GI.d.stepsLost ? eI.lost += LI : eI.cameraSetsLost += LI
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let JI = null;

    function BI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return JI ??= new cI, JI.start(II, LI), JI.record
    }

    function hI() {
      var II;
      null === (II = JI) || void 0 === II || II.endTake()
    }

    function pI() {
      var II;
      null === (II = JI) || void 0 === II || II.droppedCopy()
    }
    async function zI(II) {
      var LI;
      null === (LI = JI) || void 0 === LI || LI.takeRecords();
      const {
        clientHintsRead: AI,
        debugDeviceLines: XI
      } = await eI.e(38).then((() => eI(10224)));
      await AI, GI.m.save({
        ...II,
        device: XI()
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);