export const id = 316;
export const ids = [316];
export const modules = {
  41993: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      f: () => KV,
      j: () => IV,
      m: () => yV,
      o: () => wV
    });
    var kV = FV(479),
      iV = FV(2435),
      lV = FV(7867);
    class fV {
      constructor(VV, GV) {
        this.width = VV, this.capacity = GV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * GV)
      }
      push(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FV = this.data,
          kV = this.next * this.width;
        for (let iV = 0; iV < this.width; iV++) FV[kV + iV] = VV[GV + iV];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const FV = [],
          kV = (this.next - this.size + this.capacity) % this.capacity;
        for (let iV = 0; iV < this.size; iV++) {
          const lV = (kV + iV) % this.capacity * this.width;
          this.data[lV + VV] >= GV && FV.push(Array.from(this.data.subarray(lV, lV + this.width)))
        }
        return FV
      }
      lines() {
        return this.rows().map((VV => VV.join(",")))
      }
    }
    const KV = 16,
      yV = {
        idle: 0,
        tX: 1,
        XGV: 2,
        MGV: 3,
        Kj: 4
      },
      IV = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      dV = {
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
      XV = 12e3,
      MV = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      LV = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      jV = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      RV = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eV = ["nowMs", "change", "count"];

    function gV(VV) {
      return "js" === VV ? dV.jsClient : dV.wasmClient
    }
    class YV {
      constructor() {
        this.steps = new fV(KV, XV), this.events = new fV(LV.length, XV), this.frames = new fV(jV.length, XV), this.cameraSets = new fV(lV.t, 256), this.changes = new fV(eV.length, 256)
      }
    }
    const wV = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(LV.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(VV, GV) {
        this.startedClient = VV, this.startedAtMs = performance.now(), null !== this.rings ? this.change(gV(VV)) : GV && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(dV.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new YV, null !== this.startedClient && this.changeAt(this.startedAtMs, gV(this.startedClient), 1))
      }
      step(VV, GV) {
        var FV;
        VV[GV + 6] !== yV.Kj && (null === (FV = this.rings) || void 0 === FV || FV.steps.push(VV, GV))
      }
      cameraSet(VV, GV) {
        var FV;
        null === (FV = this.rings) || void 0 === FV || FV.cameraSets.push(VV, GV)
      }
      mouseMove(VV, GV) {
        const FV = this.rings;
        if (null === FV) return;
        const kV = this.sample;
        kV[0] = VV.timeStamp, kV[1] = performance.now(), kV[2] = VV.movementX, kV[3] = VV.movementY, kV[4] = GV ? 1 : 0, FV.events.push(kV)
      }
      frame(VV, GV, FV, kV) {
        const iV = this.rings;
        if (null === iV || kV === IV.none) return;
        const lV = this.sample;
        lV[0] = performance.now(), lV[1] = VV, lV[2] = GV, lV[3] = FV, lV[4] = kV, iV.frames.push(lV)
      }
      change(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), VV, GV)
      }
      changeAt(VV, GV, FV) {
        const kV = this.rings;
        if (null === kV) return;
        const iV = this.sample;
        iV[0] = VV, iV[1] = GV, iV[2] = FV, kV.changes.push(iV)
      }
      dumpText() {
        var VV, GV;
        const FV = this.rings;
        return [`look records (${this.startedClient}): ${MV.join(",")}`, ...null !== (VV = null === FV || void 0 === FV ? void 0 : FV.steps.lines()) && void 0 !== VV ? VV : [], `mousemove events: ${LV.join(",")}`, ...null !== (GV = null === FV || void 0 === FV ? void 0 : FV.events.lines()) && void 0 !== GV ? GV : []].join("\n")
      }
      toJson(VV, GV) {
        var FV;
        const iV = VV - 6e4,
          lV = this.rings,
          fV = function(VV, GV) {
            var FV;
            let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const lV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.rows(kV, iV)) && void 0 !== FV ? FV : [];
            return {
              columns: GV,
              fromMs: 0 === lV.length ? null : lV[0][kV],
              rows: lV
            }
          };
        return {
          version: kV.e,
          client: null !== (FV = this.startedClient) && void 0 !== FV ? FV : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: VV,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          kj: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...GV,
          outcomes: yV,
          frameKinds: IV,
          changes: dV,
          lookSteps: fV(null === lV || void 0 === lV ? void 0 : lV.steps, MV),
          mouseMoves: fV(null === lV || void 0 === lV ? void 0 : lV.events, LV, 1),
          frames: fV(null === lV || void 0 === lV ? void 0 : lV.frames, jV),
          cameraSets: fV(null === lV || void 0 === lV ? void 0 : lV.cameraSets, RV),
          pageChanges: fV(null === lV || void 0 === lV ? void 0 : lV.changes, eV)
        }
      }
      save(VV) {
        const GV = JSON.stringify(this.toJson(performance.now(), VV));
        (0, iV.c)(new Blob([GV], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41987: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      LOOK_DEBUG_HEADER: () => XV,
      endLookDebugTake: () => YV,
      noteLookDroppedCopy: () => wV,
      saveLookCapture: () => oV,
      startLookDebug: () => gV
    });
    var kV = FV(7867),
      iV = FV(1754),
      lV = FV(2603);
    const fV = new Map(Object.entries(kV.y).map((VV => {
      let [GV, FV] = VV;
      return [FV, GV]
    })));

    function KV(VV) {
      return (0, lV.A)(VV).toFixed(1)
    }

    function yV(VV, GV) {
      return `camera set by ${fV.get(VV[GV+1])}: heading ${`${KV(VV[GV+2])} -> ${KV(VV[GV+4])}`} deg, pitch ${`${KV(VV[GV+3])} -> ${KV(VV[GV+5])}`} deg, at ${VV[GV].toFixed(1)} ms`
    }
    var IV = FV(41993),
      dV = FV(1266);
    const XV = 2;

    function MV(VV) {
      return Number.isFinite(VV) ? String(Math.round(10 * VV) / 10) : String(VV)
    }

    function LV(VV) {
      return Number.isFinite(VV) ? VV.toFixed(1) : String(VV)
    }
    class jV {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.XGV = 0, this.pastLimit = 0, this.lockSkips = 0, this.Kj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.XGV > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.XGV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class RV {
      constructor() {
        var VV = this;
        this.topicOn = (0, iV.o)("look"), this.remote = (0, iV.s)(), this.tally = new jV, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(GV) {
          let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (IV.o.step(GV, FV), !VV.topicOn) return;
          const kV = GV[FV],
            iV = GV[FV + 1],
            lV = GV[FV + 2],
            fV = GV[FV + 3],
            KV = GV[FV + 4],
            yV = GV[FV + 5],
            dV = GV[FV + 6],
            XV = GV[FV + 7],
            jV = GV[FV + 8],
            RV = GV[FV + 9],
            eV = VV.tally;
          switch (eV.frames++, eV.menuFrames += GV[FV + 10], eV.frozenFrames += GV[FV + 11], eV.locklessFrames += GV[FV + 12], eV.unpointedDrops += GV[FV + 13], eV.menuDrops += GV[FV + 14], eV.frozenDrops += GV[FV + 15], dV) {
            case IV.m.idle:
              return void eV.idle++;
            case IV.m.Kj:
              return void eV.Kj++;
            case IV.m.MGV:
              return eV.lockSkips++, void(0 === lV && 0 === fV || VV.outlier(`lock skip dropped raw (${MV(lV)}, ${MV(fV)}) at ${LV(kV)} ms`))
          }
          eV.looked++, Number.isFinite(iV) && (eV.dtMin = Math.min(eV.dtMin, iV), eV.dtMax = Math.max(eV.dtMax, iV), eV.dtSum += iV, iV > 0 && (eV.peakRate = Math.max(eV.peakRate, Math.hypot(KV, yV) / iV))), eV.raw[0] += lV, eV.raw[1] += fV, 0 === lV && 0 === fV || eV.rawFrames++, eV.turned[0] += KV, eV.turned[1] += yV;
          const gV = Math.abs(lV) > RV || Math.abs(fV) > RV,
            YV = `raw (${MV(lV)}, ${MV(fV)}) over ${LV(iV)} ms, limit ${MV(RV)}, filter v (${XV.toFixed(3)}, ${jV.toFixed(3)}) px/ms, at ${LV(kV)} ms`;
          dV === IV.m.XGV ? (eV.XGV++, VV.outlier(`spike put right: ${YV} -> turned (${MV(KV)}, ${MV(yV)})`)) : gV ? (eV.pastLimit++, VV.outlier(`kept past limit: ${YV}`)) : iV > 50 && (eV.longFrames++, VV.remote || VV.outlier(`long frame: ${YV}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = VV => {
          this.pointerType = VV.pointerType, this.pointerMoved = "pointermove" === VV.type
        }, this.onMouseMove = VV => {
          var GV;
          const FV = null !== document.pointerLockElement;
          if (IV.o.mouseMove(VV, FV), !this.topicOn) return;
          const kV = this.tally,
            {
              movementX: iV,
              movementY: lV
            } = VV;
          kV.events++, kV.pointers.set(this.pointerType, (null !== (GV = kV.pointers.get(this.pointerType)) && void 0 !== GV ? GV : 0) + 1);
          const fV = Math.max(Math.abs(iV), Math.abs(lV));
          kV.eventMax = Math.max(kV.eventMax, fV), fV > 0 && ("touch" !== this.pointerType || this.pointerMoved) && kV.pointerMoves++, fV >= 200 && (kV.bigEvents++, this.eventOutlier(`big mousemove (${iV}, ${lV}) at ${LV(VV.timeStamp)} ms, lock ${FV?"held":"free"}`))
        }, this.onLockChange = () => {
          const VV = document.pointerLockElement;
          VV ? IV.o.lockGained() : IV.o.change(IV.c.lockLost), this.topicOn && (0, iV.l)("look", `pointer lock ${VV?`gained (${VV.tagName.toLowerCase()})`:"lost"} at ${LV(performance.now())} ms`)
        }, this.onLockError = () => {
          IV.o.change(IV.c.lockError), this.topicOn && (0, iV.l)("look", `pointer lock request failed at ${LV(performance.now())} ms`)
        }, this.onVisibility = () => {
          IV.o.change("hidden" === document.visibilityState ? IV.c.hidden : IV.c.visible), this.topicOn && (0, iV.l)("look", `page ${document.visibilityState} at ${LV(performance.now())} ms`)
        }, this.onFocus = () => {
          IV.o.change(IV.c.focus)
        }, this.onBlur = () => {
          IV.o.change(IV.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const VV = this.tally;
          if (this.tally = new jV, !VV.moved()) return;
          if (this.remote && !VV.hasEvent()) {
            const GV = performance.now();
            if (!VV.unlooked() || GV - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = GV
          }
          const GV = VV.looked > 0 ? VV.dtSum / VV.looked : NaN,
            FV = [`${VV.frames} frames (${VV.looked} looked, ${VV.idle} idle${"wasm"===IV.o.client?`, ${VV.Kj} carried`:""})`, `dt avg ${LV(GV)} min ${LV(VV.dtMin)} max ${LV(VV.dtMax)}, ${VV.longFrames} long`, `${VV.events} mousemoves (max ${MV(VV.eventMax)} px, ${VV.bigEvents} big)`, `raw (${MV(VV.raw[0])}, ${MV(VV.raw[1])}) turned (${MV(VV.turned[0])}, ${MV(VV.turned[1])})`, `peak ${VV.peakRate.toFixed(2)} px/ms`, `put right ${VV.XGV}, past limit ${VV.pastLimit}, lock skips ${VV.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          VV.dropped > 0 && FV.push(`${VV.dropped} doubled spike copies dropped`), VV.cameraSets > 0 && FV.push(`${VV.cameraSets} camera sets`), VV.cameraSetsLost > 0 && FV.push(`${VV.cameraSetsLost} camera set records lost`), VV.lost > 0 && FV.push(`${VV.lost} records lost`), VV.suppressed > 0 && FV.push(`${VV.suppressed} outlier lines not shown`), (0, iV.l)("look", `1s: ${FV.join("; ")}`);
          const kV = [];
          VV.events > 0 && kV.push(`moves by pointer: ${Array.from(VV.pointers,(VV=>{let[GV,FV]=VV;return`${GV} ${FV}`})).join(", ")}`), "wasm" === IV.o.client && kV.push(`menu ${VV.menuFrames}, frozen ${VV.frozenFrames}, lockless ${VV.locklessFrames} frames`, `moves dropped: unpointed ${VV.unpointedDrops}, menu ${VV.menuDrops}, frozen ${VV.frozenDrops}`), kV.length > 0 && (!this.remote || VV.inputWorthLogging()) && (0, iV.l)("look", `1s input: ${kV.join("; ")}`)
        }
      }
      start(VV, GV) {
        if (IV.o.start(VV, null !== document.pointerLockElement), this.takes = GV, this.topicOn) {
          const {
            screen: GV
          } = window;
          (0, iV.l)("look", `start: ${VV} client, dpr ${window.devicePixelRatio}, screen ${GV.width}x${GV.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, dV.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const VV of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(VV, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, iV.h)("look", (() => IV.o.dumpText()))
        }
      }
      outlier(VV) {
        const GV = this.tally;
        GV.outliers >= 20 ? GV.suppressed++ : (GV.outliers++, (0, iV.l)("look", VV))
      }
      eventOutlier(VV) {
        const GV = this.tally;
        GV.eventLines >= 10 ? GV.suppressed++ : (GV.eventLines++, (0, iV.l)("look", VV))
      }
      takeRecords() {
        if (null === this.takes) return;
        const VV = this.takes.look();
        if (VV.length >= XV) {
          this.counted(IV.c.stepsLost, VV[0]), this.counted(IV.c.droppedCopies, VV[1]);
          for (let GV = XV; GV + IV.f <= VV.length; GV += IV.f) this.record(VV, GV)
        }
        const GV = this.takes.cameraSets();
        if (GV.length >= kV.s) {
          this.counted(IV.c.cameraSetsLost, GV[0]);
          for (let VV = kV.s; VV + kV.t <= GV.length; VV += kV.t) IV.o.cameraSet(GV, VV), this.topicOn && (this.tally.cameraSets++, this.outlier(yV(GV, VV)))
        }
      }
      droppedCopy() {
        this.counted(IV.c.droppedCopies, 1)
      }
      counted(VV, GV) {
        if (0 === GV) return;
        if (IV.o.change(VV, GV), !this.topicOn) return;
        const FV = this.tally;
        VV === IV.c.droppedCopies ? FV.dropped += GV : VV === IV.c.stepsLost ? FV.lost += GV : FV.cameraSetsLost += GV
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let eV = null;

    function gV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return eV ??= new RV, eV.start(VV, GV), eV.record
    }

    function YV() {
      var VV;
      null === (VV = eV) || void 0 === VV || VV.endTake()
    }

    function wV() {
      var VV;
      null === (VV = eV) || void 0 === VV || VV.droppedCopy()
    }
    async function oV(VV) {
      var GV;
      null === (GV = eV) || void 0 === GV || GV.takeRecords();
      const {
        clientHintsRead: kV,
        debugDeviceLines: iV
      } = await FV.e(38).then((() => FV(10476)));
      await kV, IV.o.save({
        ...VV,
        device: iV()
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);