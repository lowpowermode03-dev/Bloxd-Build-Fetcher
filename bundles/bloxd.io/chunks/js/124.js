export const id = 124;
export const ids = [124];
export const modules = {
  42628: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      f: () => yZ,
      h: () => NZ,
      i: () => rZ,
      j: () => oZ
    });
    var aZ = QZ(475),
      sZ = QZ(2341),
      GZ = QZ(8385);
    class pZ {
      constructor(ZZ, fZ) {
        this.width = ZZ, this.capacity = fZ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ZZ * fZ)
      }
      push(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const QZ = this.data,
          aZ = this.next * this.width;
        for (let sZ = 0; sZ < this.width; sZ++) QZ[aZ + sZ] = ZZ[fZ + sZ];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const QZ = [],
          aZ = (this.next - this.size + this.capacity) % this.capacity;
        for (let sZ = 0; sZ < this.size; sZ++) {
          const GZ = (aZ + sZ) % this.capacity * this.width;
          this.data[GZ + ZZ] >= fZ && QZ.push(Array.from(this.data.subarray(GZ, GZ + this.width)))
        }
        return QZ
      }
      lines() {
        return this.rows().map((ZZ => ZZ.join(",")))
      }
    }
    const yZ = 16,
      rZ = {
        idle: 0,
        ZC: 1,
        YV: 2,
        mV: 3,
        vv: 4
      },
      NZ = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      gZ = {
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
      IZ = 12e3,
      CZ = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      KZ = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      vZ = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      uZ = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      qZ = ["nowMs", "change", "count"];

    function zZ(ZZ) {
      return "js" === ZZ ? gZ.jsClient : gZ.wasmClient
    }
    class hZ {
      constructor() {
        this.steps = new pZ(yZ, IZ), this.events = new pZ(KZ.length, IZ), this.frames = new pZ(vZ.length, IZ), this.cameraSets = new pZ(GZ.t, 256), this.changes = new pZ(qZ.length, 256)
      }
    }
    const oZ = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(KZ.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ZZ, fZ) {
        this.startedClient = ZZ, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zZ(ZZ)) : fZ && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(gZ.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new hZ, null !== this.startedClient && this.changeAt(this.startedAtMs, zZ(this.startedClient), 1))
      }
      step(ZZ, fZ) {
        var QZ;
        ZZ[fZ + 6] !== rZ.vv && (null === (QZ = this.rings) || void 0 === QZ || QZ.steps.push(ZZ, fZ))
      }
      cameraSet(ZZ, fZ) {
        var QZ;
        null === (QZ = this.rings) || void 0 === QZ || QZ.cameraSets.push(ZZ, fZ)
      }
      mouseMove(ZZ, fZ) {
        const QZ = this.rings;
        if (null === QZ) return;
        const aZ = this.sample;
        aZ[0] = ZZ.timeStamp, aZ[1] = performance.now(), aZ[2] = ZZ.movementX, aZ[3] = ZZ.movementY, aZ[4] = fZ ? 1 : 0, QZ.events.push(aZ)
      }
      frame(ZZ, fZ, QZ, aZ) {
        const sZ = this.rings;
        if (null === sZ || aZ === NZ.none) return;
        const GZ = this.sample;
        GZ[0] = performance.now(), GZ[1] = ZZ, GZ[2] = fZ, GZ[3] = QZ, GZ[4] = aZ, sZ.frames.push(GZ)
      }
      change(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ZZ, fZ)
      }
      changeAt(ZZ, fZ, QZ) {
        const aZ = this.rings;
        if (null === aZ) return;
        const sZ = this.sample;
        sZ[0] = ZZ, sZ[1] = fZ, sZ[2] = QZ, aZ.changes.push(sZ)
      }
      dumpText() {
        var ZZ, fZ;
        const QZ = this.rings;
        return [`look records (${this.startedClient}): ${CZ.join(",")}`, ...null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.steps.lines()) && void 0 !== ZZ ? ZZ : [], `mousemove events: ${KZ.join(",")}`, ...null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.events.lines()) && void 0 !== fZ ? fZ : []].join("\n")
      }
      toJson(ZZ, fZ) {
        var QZ;
        const sZ = ZZ - 6e4,
          GZ = this.rings,
          pZ = function(ZZ, fZ) {
            var QZ;
            let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const GZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.rows(aZ, sZ)) && void 0 !== QZ ? QZ : [];
            return {
              columns: fZ,
              fromMs: 0 === GZ.length ? null : GZ[0][aZ],
              rows: GZ
            }
          };
        return {
          version: aZ.d,
          client: null !== (QZ = this.startedClient) && void 0 !== QZ ? QZ : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ZZ,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          gv: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...fZ,
          outcomes: rZ,
          frameKinds: NZ,
          changes: gZ,
          lookSteps: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.steps, CZ),
          mouseMoves: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.events, KZ, 1),
          frames: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.frames, vZ),
          cameraSets: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.cameraSets, uZ),
          pageChanges: pZ(null === GZ || void 0 === GZ ? void 0 : GZ.changes, qZ)
        }
      }
      save(ZZ) {
        const fZ = JSON.stringify(this.toJson(performance.now(), ZZ));
        (0, sZ.c)(new Blob([fZ], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42626: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      LOOK_DEBUG_HEADER: () => IZ,
      endLookDebugTake: () => hZ,
      saveLookCapture: () => oZ,
      startLookDebug: () => zZ
    });
    var aZ = QZ(8385),
      sZ = QZ(2275),
      GZ = QZ(2586);
    const pZ = new Map(Object.entries(aZ.F).map((ZZ => {
      let [fZ, QZ] = ZZ;
      return [QZ, fZ]
    })));

    function yZ(ZZ) {
      return (0, GZ.u)(ZZ).toFixed(1)
    }

    function rZ(ZZ, fZ) {
      return `camera set by ${pZ.get(ZZ[fZ+1])}: heading ${`${yZ(ZZ[fZ+2])} -> ${yZ(ZZ[fZ+4])}`} deg, pitch ${`${yZ(ZZ[fZ+3])} -> ${yZ(ZZ[fZ+5])}`} deg, at ${ZZ[fZ].toFixed(1)} ms`
    }
    var NZ = QZ(42628),
      gZ = QZ(1241);
    const IZ = 2;

    function CZ(ZZ) {
      return Number.isFinite(ZZ) ? String(Math.round(10 * ZZ) / 10) : String(ZZ)
    }

    function KZ(ZZ) {
      return Number.isFinite(ZZ) ? ZZ.toFixed(1) : String(ZZ)
    }
    class vZ {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.YV = 0, this.pastLimit = 0, this.lockSkips = 0, this.vv = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.YV > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.YV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class uZ {
      constructor() {
        var ZZ = this;
        this.topicOn = (0, sZ.l)("look"), this.remote = (0, sZ.m)(), this.tally = new vZ, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(fZ) {
          let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (NZ.j.step(fZ, QZ), !ZZ.topicOn) return;
          const aZ = fZ[QZ],
            sZ = fZ[QZ + 1],
            GZ = fZ[QZ + 2],
            pZ = fZ[QZ + 3],
            yZ = fZ[QZ + 4],
            rZ = fZ[QZ + 5],
            gZ = fZ[QZ + 6],
            IZ = fZ[QZ + 7],
            vZ = fZ[QZ + 8],
            uZ = fZ[QZ + 9],
            qZ = ZZ.tally;
          switch (qZ.frames++, qZ.menuFrames += fZ[QZ + 10], qZ.frozenFrames += fZ[QZ + 11], qZ.locklessFrames += fZ[QZ + 12], qZ.unpointedDrops += fZ[QZ + 13], qZ.menuDrops += fZ[QZ + 14], qZ.frozenDrops += fZ[QZ + 15], gZ) {
            case NZ.i.idle:
              return void qZ.idle++;
            case NZ.i.vv:
              return void qZ.vv++;
            case NZ.i.mV:
              return qZ.lockSkips++, void(0 === GZ && 0 === pZ || ZZ.outlier(`lock skip dropped raw (${CZ(GZ)}, ${CZ(pZ)}) at ${KZ(aZ)} ms`))
          }
          qZ.looked++, Number.isFinite(sZ) && (qZ.dtMin = Math.min(qZ.dtMin, sZ), qZ.dtMax = Math.max(qZ.dtMax, sZ), qZ.dtSum += sZ, sZ > 0 && (qZ.peakRate = Math.max(qZ.peakRate, Math.hypot(yZ, rZ) / sZ))), qZ.raw[0] += GZ, qZ.raw[1] += pZ, 0 === GZ && 0 === pZ || qZ.rawFrames++, qZ.turned[0] += yZ, qZ.turned[1] += rZ;
          const zZ = Math.abs(GZ) > uZ || Math.abs(pZ) > uZ,
            hZ = `raw (${CZ(GZ)}, ${CZ(pZ)}) over ${KZ(sZ)} ms, limit ${CZ(uZ)}, filter v (${IZ.toFixed(3)}, ${vZ.toFixed(3)}) px/ms, at ${KZ(aZ)} ms`;
          gZ === NZ.i.YV ? (qZ.YV++, ZZ.outlier(`spike put right: ${hZ} -> turned (${CZ(yZ)}, ${CZ(rZ)})`)) : zZ ? (qZ.pastLimit++, ZZ.outlier(`kept past limit: ${hZ}`)) : sZ > 50 && (qZ.longFrames++, ZZ.remote || ZZ.outlier(`long frame: ${hZ}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ZZ => {
          this.pointerType = ZZ.pointerType, this.pointerMoved = "pointermove" === ZZ.type
        }, this.onMouseMove = ZZ => {
          var fZ;
          const QZ = null !== document.pointerLockElement;
          if (NZ.j.mouseMove(ZZ, QZ), !this.topicOn) return;
          const aZ = this.tally,
            {
              movementX: sZ,
              movementY: GZ
            } = ZZ;
          aZ.events++, aZ.pointers.set(this.pointerType, (null !== (fZ = aZ.pointers.get(this.pointerType)) && void 0 !== fZ ? fZ : 0) + 1);
          const pZ = Math.max(Math.abs(sZ), Math.abs(GZ));
          aZ.eventMax = Math.max(aZ.eventMax, pZ), pZ > 0 && ("touch" !== this.pointerType || this.pointerMoved) && aZ.pointerMoves++, pZ >= 200 && (aZ.bigEvents++, this.eventOutlier(`big mousemove (${sZ}, ${GZ}) at ${KZ(ZZ.timeStamp)} ms, lock ${QZ?"held":"free"}`))
        }, this.onLockChange = () => {
          const ZZ = document.pointerLockElement;
          ZZ ? NZ.j.lockGained() : NZ.j.change(NZ.c.lockLost), this.topicOn && (0, sZ.i)("look", `pointer lock ${ZZ?`gained (${ZZ.tagName.toLowerCase()})`:"lost"} at ${KZ(performance.now())} ms`)
        }, this.onLockError = () => {
          NZ.j.change(NZ.c.lockError), this.topicOn && (0, sZ.i)("look", `pointer lock request failed at ${KZ(performance.now())} ms`)
        }, this.onVisibility = () => {
          NZ.j.change("hidden" === document.visibilityState ? NZ.c.hidden : NZ.c.visible), this.topicOn && (0, sZ.i)("look", `page ${document.visibilityState} at ${KZ(performance.now())} ms`)
        }, this.onFocus = () => {
          NZ.j.change(NZ.c.focus)
        }, this.onBlur = () => {
          NZ.j.change(NZ.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ZZ = this.tally;
          if (this.tally = new vZ, !ZZ.moved()) return;
          if (this.remote && !ZZ.hasEvent()) {
            const fZ = performance.now();
            if (!ZZ.unlooked() || fZ - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = fZ
          }
          const fZ = ZZ.looked > 0 ? ZZ.dtSum / ZZ.looked : NaN,
            QZ = [`${ZZ.frames} frames (${ZZ.looked} looked, ${ZZ.idle} idle${"wasm"===NZ.j.client?`, ${ZZ.vv} carried`:""})`, `dt avg ${KZ(fZ)} min ${KZ(ZZ.dtMin)} max ${KZ(ZZ.dtMax)}, ${ZZ.longFrames} long`, `${ZZ.events} mousemoves (max ${CZ(ZZ.eventMax)} px, ${ZZ.bigEvents} big)`, `raw (${CZ(ZZ.raw[0])}, ${CZ(ZZ.raw[1])}) turned (${CZ(ZZ.turned[0])}, ${CZ(ZZ.turned[1])})`, `peak ${ZZ.peakRate.toFixed(2)} px/ms`, `put right ${ZZ.YV}, past limit ${ZZ.pastLimit}, lock skips ${ZZ.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ZZ.dropped > 0 && QZ.push(`${ZZ.dropped} doubled spike copies dropped`), ZZ.cameraSets > 0 && QZ.push(`${ZZ.cameraSets} camera sets`), ZZ.cameraSetsLost > 0 && QZ.push(`${ZZ.cameraSetsLost} camera set records lost`), ZZ.lost > 0 && QZ.push(`${ZZ.lost} records lost`), ZZ.suppressed > 0 && QZ.push(`${ZZ.suppressed} outlier lines not shown`), (0, sZ.i)("look", `1s: ${QZ.join("; ")}`);
          const aZ = [];
          ZZ.events > 0 && aZ.push(`moves by pointer: ${Array.from(ZZ.pointers,(ZZ=>{let[fZ,QZ]=ZZ;return`${fZ} ${QZ}`})).join(", ")}`), "wasm" === NZ.j.client && aZ.push(`menu ${ZZ.menuFrames}, frozen ${ZZ.frozenFrames}, lockless ${ZZ.locklessFrames} frames`, `moves dropped: unpointed ${ZZ.unpointedDrops}, menu ${ZZ.menuDrops}, frozen ${ZZ.frozenDrops}`), aZ.length > 0 && (!this.remote || ZZ.inputWorthLogging()) && (0, sZ.i)("look", `1s input: ${aZ.join("; ")}`)
        }
      }
      start(ZZ, fZ) {
        if (NZ.j.start(ZZ, null !== document.pointerLockElement), this.takes = fZ, this.topicOn) {
          const {
            screen: fZ
          } = window;
          (0, sZ.i)("look", `start: ${ZZ} client, dpr ${window.devicePixelRatio}, screen ${fZ.width}x${fZ.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, gZ.c)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ZZ of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ZZ, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, sZ.g)("look", (() => NZ.j.dumpText()))
        }
      }
      outlier(ZZ) {
        const fZ = this.tally;
        fZ.outliers >= 20 ? fZ.suppressed++ : (fZ.outliers++, (0, sZ.i)("look", ZZ))
      }
      eventOutlier(ZZ) {
        const fZ = this.tally;
        fZ.eventLines >= 10 ? fZ.suppressed++ : (fZ.eventLines++, (0, sZ.i)("look", ZZ))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ZZ = this.takes.look();
        if (ZZ.length >= IZ) {
          this.counted(NZ.c.stepsLost, ZZ[0]), this.counted(NZ.c.droppedCopies, ZZ[1]);
          for (let fZ = IZ; fZ + NZ.f <= ZZ.length; fZ += NZ.f) this.record(ZZ, fZ)
        }
        const fZ = this.takes.cameraSets();
        if (fZ.length >= aZ.q) {
          this.counted(NZ.c.cameraSetsLost, fZ[0]);
          for (let ZZ = aZ.q; ZZ + aZ.t <= fZ.length; ZZ += aZ.t) NZ.j.cameraSet(fZ, ZZ), this.topicOn && (this.tally.cameraSets++, this.outlier(rZ(fZ, ZZ)))
        }
      }
      counted(ZZ, fZ) {
        if (0 === fZ) return;
        if (NZ.j.change(ZZ, fZ), !this.topicOn) return;
        const QZ = this.tally;
        ZZ === NZ.c.droppedCopies ? QZ.dropped += fZ : ZZ === NZ.c.stepsLost ? QZ.lost += fZ : QZ.cameraSetsLost += fZ
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let qZ = null;

    function zZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return qZ ??= new uZ, qZ.start(ZZ, fZ), qZ.record
    }

    function hZ() {
      var ZZ;
      null === (ZZ = qZ) || void 0 === ZZ || ZZ.endTake()
    }
    async function oZ(ZZ) {
      var fZ;
      null === (fZ = qZ) || void 0 === fZ || fZ.takeRecords();
      const {
        clientHintsRead: aZ,
        debugDeviceLines: sZ
      } = await QZ.e(38).then((() => QZ(13972)));
      await aZ, NZ.j.save({
        ...ZZ,
        device: sZ()
      })
    }
  },
  8385: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => yZ,
      $b: () => wZ,
      Ab: () => SZ,
      Bc: () => UZ,
      C: () => zZ,
      Cb: () => WZ,
      Dc: () => kZ,
      Eb: () => YZ,
      F: () => dZ,
      H: () => yf,
      Hb: () => FZ,
      Hc: () => Gf,
      Ib: () => TZ,
      Kb: () => OZ,
      Kc: () => sZ,
      L: () => vZ,
      Nb: () => RZ,
      Nc: () => Nf,
      P: () => PZ,
      Qb: () => sf,
      R: () => pf,
      Sb: () => Qf,
      U: () => qZ,
      W: () => HZ,
      Wb: () => BZ,
      Y: () => iZ,
      Yb: () => mZ,
      _: () => pZ,
      bb: () => aZ,
      d: () => AZ,
      dc: () => lZ,
      e: () => bZ,
      f: () => JZ,
      fb: () => GZ,
      g: () => cZ,
      gc: () => LZ,
      h: () => oZ,
      hb: () => EZ,
      ic: () => eZ,
      kc: () => DZ,
      l: () => nZ,
      lb: () => gf,
      mb: () => CZ,
      mc: () => VZ,
      nb: () => KZ,
      o: () => uZ,
      ob: () => IZ,
      pc: () => xZ,
      q: () => XZ,
      rb: () => gZ,
      sb: () => rZ,
      sc: () => af,
      t: () => MZ,
      uc: () => jZ,
      vb: () => tZ,
      vc: () => Zf,
      w: () => rf,
      wb: () => NZ,
      yc: () => ff,
      z: () => hZ
    });
    const aZ = 38,
      sZ = 33.333333333333336,
      GZ = {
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
        RenderEmitUs: 37
      },
      pZ = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      yZ = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      rZ = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      NZ = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      gZ = {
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
      IZ = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      CZ = 20,
      KZ = {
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
        OldestRequestMs: 19
      },
      vZ = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      uZ = {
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
      qZ = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      zZ = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      hZ = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      oZ = {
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
      nZ = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      JZ = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      cZ = 16,
      bZ = 524288,
      AZ = 1048576,
      WZ = 8,
      SZ = 1,
      LZ = {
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
      eZ = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      MZ = 6,
      XZ = 1,
      dZ = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      EZ = {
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
      tZ = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      iZ = {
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
      HZ = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      PZ = 4,
      UZ = 4,
      kZ = 65535,
      VZ = {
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
      DZ = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      YZ = 88,
      OZ = 0,
      FZ = 24,
      TZ = 48,
      RZ = 80,
      mZ = {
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
      lZ = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      xZ = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      wZ = {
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
      jZ = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      BZ = 65535,
      Zf = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      ff = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Qf = 2,
      af = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      sf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Gf = {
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
      pf = {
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
      yf = {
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
      rf = 8,
      Nf = {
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
      gf = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);