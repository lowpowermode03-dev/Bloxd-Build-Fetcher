export const id = 126;
export const ids = [126];
export const modules = {
  43110: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      e: () => HU,
      f: () => hU,
      i: () => sU,
      l: () => rU
    });
    var EU = aU(463),
      cU = aU(2489),
      XU = aU(8673);
    class dU {
      constructor(UU, pU) {
        this.width = UU, this.capacity = pU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * pU)
      }
      push(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aU = this.data,
          EU = this.next * this.width;
        for (let cU = 0; cU < this.width; cU++) aU[EU + cU] = UU[pU + cU];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const aU = [],
          EU = (this.next - this.size + this.capacity) % this.capacity;
        for (let cU = 0; cU < this.size; cU++) {
          const XU = (EU + cU) % this.capacity * this.width;
          this.data[XU + UU] >= pU && aU.push(Array.from(this.data.subarray(XU, XU + this.width)))
        }
        return aU
      }
      lines() {
        return this.rows().map((UU => UU.join(",")))
      }
    }
    const HU = 16,
      sU = {
        idle: 0,
        pA: 1,
        nB: 2,
        qB: 3,
        jM: 4
      },
      hU = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      DU = {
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
      vU = 12e3,
      AU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      nU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      MU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      KU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      VU = ["nowMs", "change", "count"];

    function bU(UU) {
      return "js" === UU ? DU.jsClient : DU.wasmClient
    }
    class CU {
      constructor() {
        this.steps = new dU(HU, vU), this.events = new dU(nU.length, vU), this.frames = new dU(MU.length, vU), this.cameraSets = new dU(XU.B, 256), this.changes = new dU(VU.length, 256)
      }
    }
    const rU = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(nU.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(UU, pU) {
        this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : pU && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(DU.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new CU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
      }
      step(UU, pU) {
        var aU;
        UU[pU + 6] !== sU.jM && (null === (aU = this.rings) || void 0 === aU || aU.steps.push(UU, pU))
      }
      cameraSet(UU, pU) {
        var aU;
        null === (aU = this.rings) || void 0 === aU || aU.cameraSets.push(UU, pU)
      }
      mouseMove(UU, pU) {
        const aU = this.rings;
        if (null === aU) return;
        const EU = this.sample;
        EU[0] = UU.timeStamp, EU[1] = performance.now(), EU[2] = UU.movementX, EU[3] = UU.movementY, EU[4] = pU ? 1 : 0, aU.events.push(EU)
      }
      frame(UU, pU, aU, EU) {
        const cU = this.rings;
        if (null === cU || EU === hU.none) return;
        const XU = this.sample;
        XU[0] = performance.now(), XU[1] = UU, XU[2] = pU, XU[3] = aU, XU[4] = EU, cU.frames.push(XU)
      }
      change(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), UU, pU)
      }
      changeAt(UU, pU, aU) {
        const EU = this.rings;
        if (null === EU) return;
        const cU = this.sample;
        cU[0] = UU, cU[1] = pU, cU[2] = aU, EU.changes.push(cU)
      }
      dumpText() {
        var UU, pU;
        const aU = this.rings;
        return [`look records (${this.startedClient}): ${AU.join(",")}`, ...null !== (UU = null === aU || void 0 === aU ? void 0 : aU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${nU.join(",")}`, ...null !== (pU = null === aU || void 0 === aU ? void 0 : aU.events.lines()) && void 0 !== pU ? pU : []].join("\n")
      }
      toJson(UU, pU) {
        var aU;
        const cU = UU - 6e4,
          XU = this.rings,
          dU = function(UU, pU) {
            var aU;
            let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const XU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.rows(EU, cU)) && void 0 !== aU ? aU : [];
            return {
              columns: pU,
              fromMs: 0 === XU.length ? null : XU[0][EU],
              rows: XU
            }
          };
        return {
          version: EU.b,
          client: null !== (aU = this.startedClient) && void 0 !== aU ? aU : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: UU,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          YM: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...pU,
          outcomes: sU,
          frameKinds: hU,
          changes: DU,
          lookSteps: dU(null === XU || void 0 === XU ? void 0 : XU.steps, AU),
          mouseMoves: dU(null === XU || void 0 === XU ? void 0 : XU.events, nU, 1),
          frames: dU(null === XU || void 0 === XU ? void 0 : XU.frames, MU),
          cameraSets: dU(null === XU || void 0 === XU ? void 0 : XU.cameraSets, KU),
          pageChanges: dU(null === XU || void 0 === XU ? void 0 : XU.changes, VU)
        }
      }
      save(UU) {
        const pU = JSON.stringify(this.toJson(performance.now(), UU));
        (0, cU.e)(new Blob([pU], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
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
  8673: (UU, pU, aU) => {
    aU.d(pU, {
      $b: () => JU,
      B: () => ZU,
      Bb: () => nU,
      Dc: () => Ep,
      Eb: () => vU,
      F: () => sp,
      Fc: () => wU,
      G: () => CU,
      Gb: () => DU,
      H: () => bU,
      Ic: () => Up,
      Jb: () => sU,
      Kc: () => pp,
      L: () => zU,
      Lc: () => GU,
      M: () => Hp,
      Nb: () => uU,
      Oc: () => SU,
      Q: () => MU,
      Qb: () => hU,
      Qc: () => Xp,
      Sb: () => FU,
      Sc: () => cU,
      Tc: () => hp,
      U: () => LU,
      Vb: () => RU,
      W: () => dp,
      Wb: () => eU,
      X: () => VU,
      Yb: () => tU,
      _: () => NU,
      ac: () => QU,
      cb: () => YU,
      cc: () => yU,
      e: () => lU,
      fc: () => cp,
      g: () => qU,
      gb: () => dU,
      gc: () => ap,
      i: () => fU,
      jc: () => OU,
      kb: () => HU,
      lb: () => EU,
      lc: () => kU,
      m: () => WU,
      mb: () => XU,
      mc: () => mU,
      oc: () => oU,
      pb: () => BU,
      q: () => rU,
      qc: () => PU,
      rc: () => IU,
      s: () => TU,
      tb: () => Dp,
      uc: () => jU,
      v: () => KU,
      vc: () => iU,
      xb: () => AU,
      z: () => xU,
      zc: () => gU
    });
    const EU = 42,
      cU = 33.333333333333336,
      XU = {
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
      dU = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      HU = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      sU = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      hU = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      DU = {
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
      vU = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      AU = 22,
      nU = {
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
      MU = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      KU = {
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
      VU = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      bU = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      CU = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      rU = {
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
      TU = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      fU = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      WU = 16,
      qU = 524288,
      lU = 1048576,
      RU = 8,
      FU = 1,
      PU = {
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
      IU = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      ZU = 6,
      xU = 1,
      zU = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      BU = {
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
      uU = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      YU = {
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
      NU = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      LU = 4,
      GU = 4,
      SU = 65535,
      iU = {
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
      jU = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      eU = 88,
      QU = 0,
      tU = 24,
      JU = 48,
      yU = 80,
      kU = {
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
      oU = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      gU = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      mU = {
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
      wU = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      OU = 65535,
      Up = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      pp = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ap = 2,
      Ep = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      cp = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Xp = {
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
      dp = {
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
      Hp = {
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
      sp = 8,
      hp = {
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
      Dp = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);