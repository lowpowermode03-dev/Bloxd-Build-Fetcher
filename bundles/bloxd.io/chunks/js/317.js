export const id = 317;
export const ids = [317];
export const modules = {
  42100: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      e: () => pF,
      i: () => HF,
      k: () => uF,
      n: () => QF
    });
    var EF = yF(705),
      VF = yF(2389),
      UF = yF(7760);
    class ZF {
      constructor(FF, LF) {
        this.width = FF, this.capacity = LF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * LF)
      }
      push(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const yF = this.data,
          EF = this.next * this.width;
        for (let VF = 0; VF < this.width; VF++) yF[EF + VF] = FF[LF + VF];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const yF = [],
          EF = (this.next - this.size + this.capacity) % this.capacity;
        for (let VF = 0; VF < this.size; VF++) {
          const UF = (EF + VF) % this.capacity * this.width;
          this.data[UF + FF] >= LF && yF.push(Array.from(this.data.subarray(UF, UF + this.width)))
        }
        return yF
      }
      lines() {
        return this.rows().map((FF => FF.join(",")))
      }
    }
    const pF = 16,
      uF = {
        idle: 0,
        Ar: 1,
        ILF: 2,
        DLF: 3,
        OC: 4
      },
      HF = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      NF = {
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
      rF = 12e3,
      AF = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      CF = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      JF = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      GF = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eF = ["nowMs", "change", "count"];

    function bF(FF) {
      return "js" === FF ? NF.jsClient : NF.wasmClient
    }
    class vF {
      constructor() {
        this.steps = new ZF(pF, rF), this.events = new ZF(CF.length, rF), this.frames = new ZF(JF.length, rF), this.cameraSets = new ZF(UF.s, 256), this.changes = new ZF(eF.length, 256)
      }
    }
    const QF = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(CF.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(FF, LF) {
        this.startedClient = FF, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bF(FF)) : LF && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(NF.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new vF, null !== this.startedClient && this.changeAt(this.startedAtMs, bF(this.startedClient), 1))
      }
      step(FF, LF) {
        var yF;
        FF[LF + 6] !== uF.OC && (null === (yF = this.rings) || void 0 === yF || yF.steps.push(FF, LF))
      }
      cameraSet(FF, LF) {
        var yF;
        null === (yF = this.rings) || void 0 === yF || yF.cameraSets.push(FF, LF)
      }
      mouseMove(FF, LF) {
        const yF = this.rings;
        if (null === yF) return;
        const EF = this.sample;
        EF[0] = FF.timeStamp, EF[1] = performance.now(), EF[2] = FF.movementX, EF[3] = FF.movementY, EF[4] = LF ? 1 : 0, yF.events.push(EF)
      }
      frame(FF, LF, yF, EF) {
        const VF = this.rings;
        if (null === VF || EF === HF.none) return;
        const UF = this.sample;
        UF[0] = performance.now(), UF[1] = FF, UF[2] = LF, UF[3] = yF, UF[4] = EF, VF.frames.push(UF)
      }
      change(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), FF, LF)
      }
      changeAt(FF, LF, yF) {
        const EF = this.rings;
        if (null === EF) return;
        const VF = this.sample;
        VF[0] = FF, VF[1] = LF, VF[2] = yF, EF.changes.push(VF)
      }
      dumpText() {
        var FF, LF;
        const yF = this.rings;
        return [`look records (${this.startedClient}): ${AF.join(",")}`, ...null !== (FF = null === yF || void 0 === yF ? void 0 : yF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${CF.join(",")}`, ...null !== (LF = null === yF || void 0 === yF ? void 0 : yF.events.lines()) && void 0 !== LF ? LF : []].join("\n")
      }
      toJson(FF, LF) {
        var yF;
        const VF = FF - 6e4,
          UF = this.rings,
          ZF = function(FF, LF) {
            var yF;
            let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const UF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.rows(EF, VF)) && void 0 !== yF ? yF : [];
            return {
              columns: LF,
              fromMs: 0 === UF.length ? null : UF[0][EF],
              rows: UF
            }
          };
        return {
          version: EF.d,
          client: null !== (yF = this.startedClient) && void 0 !== yF ? yF : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: FF,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          BC: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...LF,
          outcomes: uF,
          frameKinds: HF,
          changes: NF,
          lookSteps: ZF(null === UF || void 0 === UF ? void 0 : UF.steps, AF),
          mouseMoves: ZF(null === UF || void 0 === UF ? void 0 : UF.events, CF, 1),
          frames: ZF(null === UF || void 0 === UF ? void 0 : UF.frames, JF),
          cameraSets: ZF(null === UF || void 0 === UF ? void 0 : UF.cameraSets, GF),
          pageChanges: ZF(null === UF || void 0 === UF ? void 0 : UF.changes, eF)
        }
      }
      save(FF) {
        const LF = JSON.stringify(this.toJson(performance.now(), FF));
        (0, VF.b)(new Blob([LF], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42093: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      LOOK_DEBUG_HEADER: () => rF,
      endLookDebugTake: () => vF,
      noteLookDroppedCopy: () => QF,
      saveLookCapture: () => MF,
      startLookDebug: () => bF
    });
    var EF = yF(7760),
      VF = yF(1669),
      UF = yF(2589);
    const ZF = new Map(Object.entries(EF.u).map((FF => {
      let [LF, yF] = FF;
      return [yF, LF]
    })));

    function pF(FF) {
      return (0, UF.t)(FF).toFixed(1)
    }

    function uF(FF, LF) {
      return `camera set by ${ZF.get(FF[LF+1])}: heading ${`${pF(FF[LF+2])} -> ${pF(FF[LF+4])}`} deg, pitch ${`${pF(FF[LF+3])} -> ${pF(FF[LF+5])}`} deg, at ${FF[LF].toFixed(1)} ms`
    }
    var HF = yF(42100),
      NF = yF(1167);
    const rF = 2;

    function AF(FF) {
      return Number.isFinite(FF) ? String(Math.round(10 * FF) / 10) : String(FF)
    }

    function CF(FF) {
      return Number.isFinite(FF) ? FF.toFixed(1) : String(FF)
    }
    class JF {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.ILF = 0, this.pastLimit = 0, this.lockSkips = 0, this.OC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.ILF > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.ILF > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class GF {
      constructor() {
        var FF = this;
        this.topicOn = (0, VF.o)("look"), this.remote = (0, VF.s)(), this.tally = new JF, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(LF) {
          let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (HF.n.step(LF, yF), !FF.topicOn) return;
          const EF = LF[yF],
            VF = LF[yF + 1],
            UF = LF[yF + 2],
            ZF = LF[yF + 3],
            pF = LF[yF + 4],
            uF = LF[yF + 5],
            NF = LF[yF + 6],
            rF = LF[yF + 7],
            JF = LF[yF + 8],
            GF = LF[yF + 9],
            eF = FF.tally;
          switch (eF.frames++, eF.menuFrames += LF[yF + 10], eF.frozenFrames += LF[yF + 11], eF.locklessFrames += LF[yF + 12], eF.unpointedDrops += LF[yF + 13], eF.menuDrops += LF[yF + 14], eF.frozenDrops += LF[yF + 15], NF) {
            case HF.k.idle:
              return void eF.idle++;
            case HF.k.OC:
              return void eF.OC++;
            case HF.k.DLF:
              return eF.lockSkips++, void(0 === UF && 0 === ZF || FF.outlier(`lock skip dropped raw (${AF(UF)}, ${AF(ZF)}) at ${CF(EF)} ms`))
          }
          eF.looked++, Number.isFinite(VF) && (eF.dtMin = Math.min(eF.dtMin, VF), eF.dtMax = Math.max(eF.dtMax, VF), eF.dtSum += VF, VF > 0 && (eF.peakRate = Math.max(eF.peakRate, Math.hypot(pF, uF) / VF))), eF.raw[0] += UF, eF.raw[1] += ZF, 0 === UF && 0 === ZF || eF.rawFrames++, eF.turned[0] += pF, eF.turned[1] += uF;
          const bF = Math.abs(UF) > GF || Math.abs(ZF) > GF,
            vF = `raw (${AF(UF)}, ${AF(ZF)}) over ${CF(VF)} ms, limit ${AF(GF)}, filter v (${rF.toFixed(3)}, ${JF.toFixed(3)}) px/ms, at ${CF(EF)} ms`;
          NF === HF.k.ILF ? (eF.ILF++, FF.outlier(`spike put right: ${vF} -> turned (${AF(pF)}, ${AF(uF)})`)) : bF ? (eF.pastLimit++, FF.outlier(`kept past limit: ${vF}`)) : VF > 50 && (eF.longFrames++, FF.remote || FF.outlier(`long frame: ${vF}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = FF => {
          this.pointerType = FF.pointerType, this.pointerMoved = "pointermove" === FF.type
        }, this.onMouseMove = FF => {
          var LF;
          const yF = null !== document.pointerLockElement;
          if (HF.n.mouseMove(FF, yF), !this.topicOn) return;
          const EF = this.tally,
            {
              movementX: VF,
              movementY: UF
            } = FF;
          EF.events++, EF.pointers.set(this.pointerType, (null !== (LF = EF.pointers.get(this.pointerType)) && void 0 !== LF ? LF : 0) + 1);
          const ZF = Math.max(Math.abs(VF), Math.abs(UF));
          EF.eventMax = Math.max(EF.eventMax, ZF), ZF > 0 && ("touch" !== this.pointerType || this.pointerMoved) && EF.pointerMoves++, ZF >= 200 && (EF.bigEvents++, this.eventOutlier(`big mousemove (${VF}, ${UF}) at ${CF(FF.timeStamp)} ms, lock ${yF?"held":"free"}`))
        }, this.onLockChange = () => {
          const FF = document.pointerLockElement;
          FF ? HF.n.lockGained() : HF.n.change(HF.c.lockLost), this.topicOn && (0, VF.i)("look", `pointer lock ${FF?`gained (${FF.tagName.toLowerCase()})`:"lost"} at ${CF(performance.now())} ms`)
        }, this.onLockError = () => {
          HF.n.change(HF.c.lockError), this.topicOn && (0, VF.i)("look", `pointer lock request failed at ${CF(performance.now())} ms`)
        }, this.onVisibility = () => {
          HF.n.change("hidden" === document.visibilityState ? HF.c.hidden : HF.c.visible), this.topicOn && (0, VF.i)("look", `page ${document.visibilityState} at ${CF(performance.now())} ms`)
        }, this.onFocus = () => {
          HF.n.change(HF.c.focus)
        }, this.onBlur = () => {
          HF.n.change(HF.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const FF = this.tally;
          if (this.tally = new JF, !FF.moved()) return;
          if (this.remote && !FF.hasEvent()) {
            const LF = performance.now();
            if (!FF.unlooked() || LF - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = LF
          }
          const LF = FF.looked > 0 ? FF.dtSum / FF.looked : NaN,
            yF = [`${FF.frames} frames (${FF.looked} looked, ${FF.idle} idle${"wasm"===HF.n.client?`, ${FF.OC} carried`:""})`, `dt avg ${CF(LF)} min ${CF(FF.dtMin)} max ${CF(FF.dtMax)}, ${FF.longFrames} long`, `${FF.events} mousemoves (max ${AF(FF.eventMax)} px, ${FF.bigEvents} big)`, `raw (${AF(FF.raw[0])}, ${AF(FF.raw[1])}) turned (${AF(FF.turned[0])}, ${AF(FF.turned[1])})`, `peak ${FF.peakRate.toFixed(2)} px/ms`, `put right ${FF.ILF}, past limit ${FF.pastLimit}, lock skips ${FF.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          FF.dropped > 0 && yF.push(`${FF.dropped} doubled spike copies dropped`), FF.cameraSets > 0 && yF.push(`${FF.cameraSets} camera sets`), FF.cameraSetsLost > 0 && yF.push(`${FF.cameraSetsLost} camera set records lost`), FF.lost > 0 && yF.push(`${FF.lost} records lost`), FF.suppressed > 0 && yF.push(`${FF.suppressed} outlier lines not shown`), (0, VF.i)("look", `1s: ${yF.join("; ")}`);
          const EF = [];
          FF.events > 0 && EF.push(`moves by pointer: ${Array.from(FF.pointers,(FF=>{let[LF,yF]=FF;return`${LF} ${yF}`})).join(", ")}`), "wasm" === HF.n.client && EF.push(`menu ${FF.menuFrames}, frozen ${FF.frozenFrames}, lockless ${FF.locklessFrames} frames`, `moves dropped: unpointed ${FF.unpointedDrops}, menu ${FF.menuDrops}, frozen ${FF.frozenDrops}`), EF.length > 0 && (!this.remote || FF.inputWorthLogging()) && (0, VF.i)("look", `1s input: ${EF.join("; ")}`)
        }
      }
      start(FF, LF) {
        if (HF.n.start(FF, null !== document.pointerLockElement), this.takes = LF, this.topicOn) {
          const {
            screen: LF
          } = window;
          (0, VF.i)("look", `start: ${FF} client, dpr ${window.devicePixelRatio}, screen ${LF.width}x${LF.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, NF.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const FF of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(FF, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, VF.g)("look", (() => HF.n.dumpText()))
        }
      }
      outlier(FF) {
        const LF = this.tally;
        LF.outliers >= 20 ? LF.suppressed++ : (LF.outliers++, (0, VF.i)("look", FF))
      }
      eventOutlier(FF) {
        const LF = this.tally;
        LF.eventLines >= 10 ? LF.suppressed++ : (LF.eventLines++, (0, VF.i)("look", FF))
      }
      takeRecords() {
        if (null === this.takes) return;
        const FF = this.takes.look();
        if (FF.length >= rF) {
          this.counted(HF.c.stepsLost, FF[0]), this.counted(HF.c.droppedCopies, FF[1]);
          for (let LF = rF; LF + HF.e <= FF.length; LF += HF.e) this.record(FF, LF)
        }
        const LF = this.takes.cameraSets();
        if (LF.length >= EF.q) {
          this.counted(HF.c.cameraSetsLost, LF[0]);
          for (let FF = EF.q; FF + EF.s <= LF.length; FF += EF.s) HF.n.cameraSet(LF, FF), this.topicOn && (this.tally.cameraSets++, this.outlier(uF(LF, FF)))
        }
      }
      droppedCopy() {
        this.counted(HF.c.droppedCopies, 1)
      }
      counted(FF, LF) {
        if (0 === LF) return;
        if (HF.n.change(FF, LF), !this.topicOn) return;
        const yF = this.tally;
        FF === HF.c.droppedCopies ? yF.dropped += LF : FF === HF.c.stepsLost ? yF.lost += LF : yF.cameraSetsLost += LF
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let eF = null;

    function bF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return eF ??= new GF, eF.start(FF, LF), eF.record
    }

    function vF() {
      var FF;
      null === (FF = eF) || void 0 === FF || FF.endTake()
    }

    function QF() {
      var FF;
      null === (FF = eF) || void 0 === FF || FF.droppedCopy()
    }
    async function MF(FF) {
      var LF;
      null === (LF = eF) || void 0 === LF || LF.takeRecords();
      const {
        clientHintsRead: EF,
        debugDeviceLines: VF
      } = await yF.e(38).then((() => yF(10413)));
      await EF, HF.n.save({
        ...FF,
        device: VF()
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);