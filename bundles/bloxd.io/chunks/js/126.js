export const id = 126;
export const ids = [126];
export const modules = {
  42492: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      g: () => gm,
      h: () => cm,
      j: () => Ym,
      m: () => tm
    });
    var am = Qm(451),
      Xm = Qm(2411),
      Om = Qm(8532);
    class nm {
      constructor(mm, xm) {
        this.width = mm, this.capacity = xm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * xm)
      }
      push(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qm = this.data,
          am = this.next * this.width;
        for (let Xm = 0; Xm < this.width; Xm++) Qm[am + Xm] = mm[xm + Xm];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Qm = [],
          am = (this.next - this.size + this.capacity) % this.capacity;
        for (let Xm = 0; Xm < this.size; Xm++) {
          const Om = (am + Xm) % this.capacity * this.width;
          this.data[Om + mm] >= xm && Qm.push(Array.from(this.data.subarray(Om, Om + this.width)))
        }
        return Qm
      }
      lines() {
        return this.rows().map((mm => mm.join(",")))
      }
    }
    const gm = 16,
      Ym = {
        idle: 0,
        RK: 1,
        iN: 2,
        qN: 3,
        oF: 4
      },
      cm = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Km = {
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
      ym = 12e3,
      em = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Fm = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      bm = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Vm = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Dm = ["nowMs", "change", "count"];

    function um(mm) {
      return "js" === mm ? Km.jsClient : Km.wasmClient
    }
    class Pm {
      constructor() {
        this.steps = new nm(gm, ym), this.events = new nm(Fm.length, ym), this.frames = new nm(bm.length, ym), this.cameraSets = new nm(Om.t, 256), this.changes = new nm(Dm.length, 256)
      }
    }
    const tm = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Fm.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(mm, xm) {
        this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(um(mm)) : xm && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Km.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Pm, null !== this.startedClient && this.changeAt(this.startedAtMs, um(this.startedClient), 1))
      }
      step(mm, xm) {
        var Qm;
        mm[xm + 6] !== Ym.oF && (null === (Qm = this.rings) || void 0 === Qm || Qm.steps.push(mm, xm))
      }
      cameraSet(mm, xm) {
        var Qm;
        null === (Qm = this.rings) || void 0 === Qm || Qm.cameraSets.push(mm, xm)
      }
      mouseMove(mm, xm) {
        const Qm = this.rings;
        if (null === Qm) return;
        const am = this.sample;
        am[0] = mm.timeStamp, am[1] = performance.now(), am[2] = mm.movementX, am[3] = mm.movementY, am[4] = xm ? 1 : 0, Qm.events.push(am)
      }
      frame(mm, xm, Qm, am) {
        const Xm = this.rings;
        if (null === Xm || am === cm.none) return;
        const Om = this.sample;
        Om[0] = performance.now(), Om[1] = mm, Om[2] = xm, Om[3] = Qm, Om[4] = am, Xm.frames.push(Om)
      }
      change(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), mm, xm)
      }
      changeAt(mm, xm, Qm) {
        const am = this.rings;
        if (null === am) return;
        const Xm = this.sample;
        Xm[0] = mm, Xm[1] = xm, Xm[2] = Qm, am.changes.push(Xm)
      }
      dumpText() {
        var mm, xm;
        const Qm = this.rings;
        return [`look records (${this.startedClient}): ${em.join(",")}`, ...null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.steps.lines()) && void 0 !== mm ? mm : [], `mousemove events: ${Fm.join(",")}`, ...null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.events.lines()) && void 0 !== xm ? xm : []].join("\n")
      }
      toJson(mm, xm) {
        var Qm;
        const Xm = mm - 6e4,
          Om = this.rings,
          nm = function(mm, xm) {
            var Qm;
            let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Om = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.rows(am, Xm)) && void 0 !== Qm ? Qm : [];
            return {
              columns: xm,
              fromMs: 0 === Om.length ? null : Om[0][am],
              rows: Om
            }
          };
        return {
          version: am.c,
          client: null !== (Qm = this.startedClient) && void 0 !== Qm ? Qm : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: mm,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          tF: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...xm,
          outcomes: Ym,
          frameKinds: cm,
          changes: Km,
          lookSteps: nm(null === Om || void 0 === Om ? void 0 : Om.steps, em),
          mouseMoves: nm(null === Om || void 0 === Om ? void 0 : Om.events, Fm, 1),
          frames: nm(null === Om || void 0 === Om ? void 0 : Om.frames, bm),
          cameraSets: nm(null === Om || void 0 === Om ? void 0 : Om.cameraSets, Vm),
          pageChanges: nm(null === Om || void 0 === Om ? void 0 : Om.changes, Dm)
        }
      }
      save(mm) {
        const xm = JSON.stringify(this.toJson(performance.now(), mm));
        (0, Xm.e)(new Blob([xm], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42488: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      LOOK_DEBUG_HEADER: () => ym,
      endLookDebugTake: () => Pm,
      saveLookCapture: () => tm,
      startLookDebug: () => um
    });
    var am = Qm(8532),
      Xm = Qm(2338),
      Om = Qm(2651);
    const nm = new Map(Object.entries(am.F).map((mm => {
      let [xm, Qm] = mm;
      return [Qm, xm]
    })));

    function gm(mm) {
      return (0, Om.u)(mm).toFixed(1)
    }

    function Ym(mm, xm) {
      return `camera set by ${nm.get(mm[xm+1])}: heading ${`${gm(mm[xm+2])} -> ${gm(mm[xm+4])}`} deg, pitch ${`${gm(mm[xm+3])} -> ${gm(mm[xm+5])}`} deg, at ${mm[xm].toFixed(1)} ms`
    }
    var cm = Qm(42492),
      Km = Qm(1203);
    const ym = 2;

    function em(mm) {
      return Number.isFinite(mm) ? String(Math.round(10 * mm) / 10) : String(mm)
    }

    function Fm(mm) {
      return Number.isFinite(mm) ? mm.toFixed(1) : String(mm)
    }
    class bm {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.iN = 0, this.pastLimit = 0, this.lockSkips = 0, this.oF = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.iN > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.iN > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Vm {
      constructor() {
        var mm = this;
        this.topicOn = (0, Xm.o)("look"), this.remote = (0, Xm.q)(), this.tally = new bm, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(xm) {
          let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (cm.m.step(xm, Qm), !mm.topicOn) return;
          const am = xm[Qm],
            Xm = xm[Qm + 1],
            Om = xm[Qm + 2],
            nm = xm[Qm + 3],
            gm = xm[Qm + 4],
            Ym = xm[Qm + 5],
            Km = xm[Qm + 6],
            ym = xm[Qm + 7],
            bm = xm[Qm + 8],
            Vm = xm[Qm + 9],
            Dm = mm.tally;
          switch (Dm.frames++, Dm.menuFrames += xm[Qm + 10], Dm.frozenFrames += xm[Qm + 11], Dm.locklessFrames += xm[Qm + 12], Dm.unpointedDrops += xm[Qm + 13], Dm.menuDrops += xm[Qm + 14], Dm.frozenDrops += xm[Qm + 15], Km) {
            case cm.j.idle:
              return void Dm.idle++;
            case cm.j.oF:
              return void Dm.oF++;
            case cm.j.qN:
              return Dm.lockSkips++, void(0 === Om && 0 === nm || mm.outlier(`lock skip dropped raw (${em(Om)}, ${em(nm)}) at ${Fm(am)} ms`))
          }
          Dm.looked++, Number.isFinite(Xm) && (Dm.dtMin = Math.min(Dm.dtMin, Xm), Dm.dtMax = Math.max(Dm.dtMax, Xm), Dm.dtSum += Xm, Xm > 0 && (Dm.peakRate = Math.max(Dm.peakRate, Math.hypot(gm, Ym) / Xm))), Dm.raw[0] += Om, Dm.raw[1] += nm, 0 === Om && 0 === nm || Dm.rawFrames++, Dm.turned[0] += gm, Dm.turned[1] += Ym;
          const um = Math.abs(Om) > Vm || Math.abs(nm) > Vm,
            Pm = `raw (${em(Om)}, ${em(nm)}) over ${Fm(Xm)} ms, limit ${em(Vm)}, filter v (${ym.toFixed(3)}, ${bm.toFixed(3)}) px/ms, at ${Fm(am)} ms`;
          Km === cm.j.iN ? (Dm.iN++, mm.outlier(`spike put right: ${Pm} -> turned (${em(gm)}, ${em(Ym)})`)) : um ? (Dm.pastLimit++, mm.outlier(`kept past limit: ${Pm}`)) : Xm > 50 && (Dm.longFrames++, mm.remote || mm.outlier(`long frame: ${Pm}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = mm => {
          this.pointerType = mm.pointerType, this.pointerMoved = "pointermove" === mm.type
        }, this.onMouseMove = mm => {
          var xm;
          const Qm = null !== document.pointerLockElement;
          if (cm.m.mouseMove(mm, Qm), !this.topicOn) return;
          const am = this.tally,
            {
              movementX: Xm,
              movementY: Om
            } = mm;
          am.events++, am.pointers.set(this.pointerType, (null !== (xm = am.pointers.get(this.pointerType)) && void 0 !== xm ? xm : 0) + 1);
          const nm = Math.max(Math.abs(Xm), Math.abs(Om));
          am.eventMax = Math.max(am.eventMax, nm), nm > 0 && ("touch" !== this.pointerType || this.pointerMoved) && am.pointerMoves++, nm >= 200 && (am.bigEvents++, this.eventOutlier(`big mousemove (${Xm}, ${Om}) at ${Fm(mm.timeStamp)} ms, lock ${Qm?"held":"free"}`))
        }, this.onLockChange = () => {
          const mm = document.pointerLockElement;
          mm ? cm.m.lockGained() : cm.m.change(cm.e.lockLost), this.topicOn && (0, Xm.j)("look", `pointer lock ${mm?`gained (${mm.tagName.toLowerCase()})`:"lost"} at ${Fm(performance.now())} ms`)
        }, this.onLockError = () => {
          cm.m.change(cm.e.lockError), this.topicOn && (0, Xm.j)("look", `pointer lock request failed at ${Fm(performance.now())} ms`)
        }, this.onVisibility = () => {
          cm.m.change("hidden" === document.visibilityState ? cm.e.hidden : cm.e.visible), this.topicOn && (0, Xm.j)("look", `page ${document.visibilityState} at ${Fm(performance.now())} ms`)
        }, this.onFocus = () => {
          cm.m.change(cm.e.focus)
        }, this.onBlur = () => {
          cm.m.change(cm.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const mm = this.tally;
          if (this.tally = new bm, !mm.moved()) return;
          if (this.remote && !mm.hasEvent()) {
            const xm = performance.now();
            if (!mm.unlooked() || xm - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = xm
          }
          const xm = mm.looked > 0 ? mm.dtSum / mm.looked : NaN,
            Qm = [`${mm.frames} frames (${mm.looked} looked, ${mm.idle} idle${"wasm"===cm.m.client?`, ${mm.oF} carried`:""})`, `dt avg ${Fm(xm)} min ${Fm(mm.dtMin)} max ${Fm(mm.dtMax)}, ${mm.longFrames} long`, `${mm.events} mousemoves (max ${em(mm.eventMax)} px, ${mm.bigEvents} big)`, `raw (${em(mm.raw[0])}, ${em(mm.raw[1])}) turned (${em(mm.turned[0])}, ${em(mm.turned[1])})`, `peak ${mm.peakRate.toFixed(2)} px/ms`, `put right ${mm.iN}, past limit ${mm.pastLimit}, lock skips ${mm.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          mm.dropped > 0 && Qm.push(`${mm.dropped} doubled spike copies dropped`), mm.cameraSets > 0 && Qm.push(`${mm.cameraSets} camera sets`), mm.cameraSetsLost > 0 && Qm.push(`${mm.cameraSetsLost} camera set records lost`), mm.lost > 0 && Qm.push(`${mm.lost} records lost`), mm.suppressed > 0 && Qm.push(`${mm.suppressed} outlier lines not shown`), (0, Xm.j)("look", `1s: ${Qm.join("; ")}`);
          const am = [];
          mm.events > 0 && am.push(`moves by pointer: ${Array.from(mm.pointers,(mm=>{let[xm,Qm]=mm;return`${xm} ${Qm}`})).join(", ")}`), "wasm" === cm.m.client && am.push(`menu ${mm.menuFrames}, frozen ${mm.frozenFrames}, lockless ${mm.locklessFrames} frames`, `moves dropped: unpointed ${mm.unpointedDrops}, menu ${mm.menuDrops}, frozen ${mm.frozenDrops}`), am.length > 0 && (!this.remote || mm.inputWorthLogging()) && (0, Xm.j)("look", `1s input: ${am.join("; ")}`)
        }
      }
      start(mm, xm) {
        if (cm.m.start(mm, null !== document.pointerLockElement), this.takes = xm, this.topicOn) {
          const {
            screen: xm
          } = window;
          (0, Xm.j)("look", `start: ${mm} client, dpr ${window.devicePixelRatio}, screen ${xm.width}x${xm.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Km.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const mm of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(mm, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Xm.h)("look", (() => cm.m.dumpText()))
        }
      }
      outlier(mm) {
        const xm = this.tally;
        xm.outliers >= 20 ? xm.suppressed++ : (xm.outliers++, (0, Xm.j)("look", mm))
      }
      eventOutlier(mm) {
        const xm = this.tally;
        xm.eventLines >= 10 ? xm.suppressed++ : (xm.eventLines++, (0, Xm.j)("look", mm))
      }
      takeRecords() {
        if (null === this.takes) return;
        const mm = this.takes.look();
        if (mm.length >= ym) {
          this.counted(cm.e.stepsLost, mm[0]), this.counted(cm.e.droppedCopies, mm[1]);
          for (let xm = ym; xm + cm.g <= mm.length; xm += cm.g) this.record(mm, xm)
        }
        const xm = this.takes.cameraSets();
        if (xm.length >= am.s) {
          this.counted(cm.e.cameraSetsLost, xm[0]);
          for (let mm = am.s; mm + am.t <= xm.length; mm += am.t) cm.m.cameraSet(xm, mm), this.topicOn && (this.tally.cameraSets++, this.outlier(Ym(xm, mm)))
        }
      }
      counted(mm, xm) {
        if (0 === xm) return;
        if (cm.m.change(mm, xm), !this.topicOn) return;
        const Qm = this.tally;
        mm === cm.e.droppedCopies ? Qm.dropped += xm : mm === cm.e.stepsLost ? Qm.lost += xm : Qm.cameraSetsLost += xm
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Dm = null;

    function um(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Dm ??= new Vm, Dm.start(mm, xm), Dm.record
    }

    function Pm() {
      var mm;
      null === (mm = Dm) || void 0 === mm || mm.endTake()
    }
    async function tm(mm) {
      var xm;
      null === (xm = Dm) || void 0 === xm || xm.takeRecords();
      const {
        clientHintsRead: am,
        debugDeviceLines: Xm
      } = await Qm.e(38).then((() => Qm(14139)));
      await am, cm.m.save({
        ...mm,
        device: Xm()
      })
    }
  },
  8532: (mm, xm, Qm) => {
    Qm.d(xm, {
      $: () => nm,
      B: () => um,
      Bb: () => Um,
      Cc: () => Hm,
      Db: () => cm,
      F: () => fm,
      Fc: () => xx,
      Hb: () => Tm,
      I: () => Yx,
      Jc: () => Qx,
      Kc: () => Em,
      L: () => bm,
      Lb: () => Sm,
      N: () => Im,
      Nb: () => Mm,
      Nc: () => Bm,
      P: () => gx,
      Qb: () => Wm,
      R: () => Dm,
      Rc: () => nx,
      Sb: () => jm,
      Tc: () => Xm,
      V: () => wm,
      Vb: () => im,
      Wc: () => cx,
      Yb: () => qm,
      Z: () => Nm,
      ac: () => Ox,
      b: () => om,
      bb: () => gm,
      bc: () => ax,
      e: () => km,
      eb: () => am,
      fc: () => mx,
      gb: () => Om,
      gc: () => zm,
      h: () => Am,
      i: () => Zm,
      ic: () => Rm,
      jc: () => Lm,
      kb: () => hm,
      m: () => tm,
      mb: () => Kx,
      mc: () => rm,
      n: () => Jm,
      nb: () => em,
      nc: () => dm,
      o: () => Vm,
      oc: () => lm,
      rb: () => Fm,
      rc: () => pm,
      s: () => Gm,
      t: () => sm,
      ub: () => ym,
      v: () => vx,
      vc: () => Cm,
      wb: () => Km,
      x: () => Pm,
      yb: () => Ym,
      zc: () => Xx
    });
    const am = 42,
      Xm = 33.333333333333336,
      Om = {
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
      nm = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      gm = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Ym = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      cm = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Km = {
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
      ym = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      em = 22,
      Fm = {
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
      bm = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Vm = {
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
      Dm = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      um = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Pm = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      tm = {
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
      Jm = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Am = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Zm = 16,
      km = 524288,
      om = 1048576,
      Sm = 8,
      Tm = 1,
      rm = {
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
      dm = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      sm = 6,
      Gm = 1,
      fm = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      hm = {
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
      Um = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Nm = {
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
      wm = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Im = 4,
      Em = 4,
      Bm = 65535,
      pm = {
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
      lm = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mm = 88,
      im = 0,
      Wm = 24,
      jm = 48,
      qm = 80,
      zm = {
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
      Lm = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Cm = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Rm = {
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
      Hm = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      mx = 65535,
      xx = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Qx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ax = 2,
      Xx = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Ox = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      nx = {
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
      gx = {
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
      Yx = {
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
      vx = 8,
      cx = {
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
      Kx = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);