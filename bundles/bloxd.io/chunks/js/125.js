export const id = 125;
export const ids = [125];
export const modules = {
  42915: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      d: () => Bm,
      e: () => Lm,
      i: () => Pm,
      m: () => sm
    });
    var dm = Um(478),
      xm = Um(2446),
      Am = Um(8576);
    class Dm {
      constructor(mm, Hm) {
        this.width = mm, this.capacity = Hm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * Hm)
      }
      push(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Um = this.data,
          dm = this.next * this.width;
        for (let xm = 0; xm < this.width; xm++) Um[dm + xm] = mm[Hm + xm];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Um = [],
          dm = (this.next - this.size + this.capacity) % this.capacity;
        for (let xm = 0; xm < this.size; xm++) {
          const Am = (dm + xm) % this.capacity * this.width;
          this.data[Am + mm] >= Hm && Um.push(Array.from(this.data.subarray(Am, Am + this.width)))
        }
        return Um
      }
      lines() {
        return this.rows().map((mm => mm.join(",")))
      }
    }
    const Bm = 16,
      Pm = {
        idle: 0,
        Gh: 1,
        Fy: 2,
        Iy: 3,
        ak: 4
      },
      Lm = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Fm = {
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
      hm = 12e3,
      bm = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      am = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      km = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Rm = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      lm = ["nowMs", "change", "count"];

    function Im(mm) {
      return "js" === mm ? Fm.jsClient : Fm.wasmClient
    }
    class Nm {
      constructor() {
        this.steps = new Dm(Bm, hm), this.events = new Dm(am.length, hm), this.frames = new Dm(km.length, hm), this.cameraSets = new Dm(Am.v, 256), this.changes = new Dm(lm.length, 256)
      }
    }
    const sm = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(am.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(mm, Hm) {
        this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Im(mm)) : Hm && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Fm.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Nm, null !== this.startedClient && this.changeAt(this.startedAtMs, Im(this.startedClient), 1))
      }
      step(mm, Hm) {
        var Um;
        mm[Hm + 6] !== Pm.ak && (null === (Um = this.rings) || void 0 === Um || Um.steps.push(mm, Hm))
      }
      cameraSet(mm, Hm) {
        var Um;
        null === (Um = this.rings) || void 0 === Um || Um.cameraSets.push(mm, Hm)
      }
      mouseMove(mm, Hm) {
        const Um = this.rings;
        if (null === Um) return;
        const dm = this.sample;
        dm[0] = mm.timeStamp, dm[1] = performance.now(), dm[2] = mm.movementX, dm[3] = mm.movementY, dm[4] = Hm ? 1 : 0, Um.events.push(dm)
      }
      frame(mm, Hm, Um, dm) {
        const xm = this.rings;
        if (null === xm || dm === Lm.none) return;
        const Am = this.sample;
        Am[0] = performance.now(), Am[1] = mm, Am[2] = Hm, Am[3] = Um, Am[4] = dm, xm.frames.push(Am)
      }
      change(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), mm, Hm)
      }
      changeAt(mm, Hm, Um) {
        const dm = this.rings;
        if (null === dm) return;
        const xm = this.sample;
        xm[0] = mm, xm[1] = Hm, xm[2] = Um, dm.changes.push(xm)
      }
      dumpText() {
        var mm, Hm;
        const Um = this.rings;
        return [`look records (${this.startedClient}): ${bm.join(",")}`, ...null !== (mm = null === Um || void 0 === Um ? void 0 : Um.steps.lines()) && void 0 !== mm ? mm : [], `mousemove events: ${am.join(",")}`, ...null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.events.lines()) && void 0 !== Hm ? Hm : []].join("\n")
      }
      toJson(mm, Hm) {
        var Um;
        const xm = mm - 6e4,
          Am = this.rings,
          Dm = function(mm, Hm) {
            var Um;
            let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Am = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.rows(dm, xm)) && void 0 !== Um ? Um : [];
            return {
              columns: Hm,
              fromMs: 0 === Am.length ? null : Am[0][dm],
              rows: Am
            }
          };
        return {
          version: dm.d,
          client: null !== (Um = this.startedClient) && void 0 !== Um ? Um : "not started",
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
          Lk: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Hm,
          outcomes: Pm,
          frameKinds: Lm,
          changes: Fm,
          lookSteps: Dm(null === Am || void 0 === Am ? void 0 : Am.steps, bm),
          mouseMoves: Dm(null === Am || void 0 === Am ? void 0 : Am.events, am, 1),
          frames: Dm(null === Am || void 0 === Am ? void 0 : Am.frames, km),
          cameraSets: Dm(null === Am || void 0 === Am ? void 0 : Am.cameraSets, Rm),
          pageChanges: Dm(null === Am || void 0 === Am ? void 0 : Am.changes, lm)
        }
      }
      save(mm) {
        const Hm = JSON.stringify(this.toJson(performance.now(), mm));
        (0, xm.b)(new Blob([Hm], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42908: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      LOOK_DEBUG_HEADER: () => hm,
      endLookDebugTake: () => Nm,
      saveLookCapture: () => sm,
      startLookDebug: () => Im
    });
    var dm = Um(8576),
      xm = Um(2342),
      Am = Um(2658);
    const Dm = new Map(Object.entries(dm.E).map((mm => {
      let [Hm, Um] = mm;
      return [Um, Hm]
    })));

    function Bm(mm) {
      return (0, Am.v)(mm).toFixed(1)
    }

    function Pm(mm, Hm) {
      return `camera set by ${Dm.get(mm[Hm+1])}: heading ${`${Bm(mm[Hm+2])} -> ${Bm(mm[Hm+4])}`} deg, pitch ${`${Bm(mm[Hm+3])} -> ${Bm(mm[Hm+5])}`} deg, at ${mm[Hm].toFixed(1)} ms`
    }
    var Lm = Um(42915),
      Fm = Um(1203);
    const hm = 2;

    function bm(mm) {
      return Number.isFinite(mm) ? String(Math.round(10 * mm) / 10) : String(mm)
    }

    function am(mm) {
      return Number.isFinite(mm) ? mm.toFixed(1) : String(mm)
    }
    class km {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.Fy = 0, this.pastLimit = 0, this.lockSkips = 0, this.ak = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Fy > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.Fy > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Rm {
      constructor() {
        var mm = this;
        this.topicOn = (0, xm.q)("look"), this.remote = (0, xm.s)(), this.tally = new km, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Hm) {
          let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Lm.m.step(Hm, Um), !mm.topicOn) return;
          const dm = Hm[Um],
            xm = Hm[Um + 1],
            Am = Hm[Um + 2],
            Dm = Hm[Um + 3],
            Bm = Hm[Um + 4],
            Pm = Hm[Um + 5],
            Fm = Hm[Um + 6],
            hm = Hm[Um + 7],
            km = Hm[Um + 8],
            Rm = Hm[Um + 9],
            lm = mm.tally;
          switch (lm.frames++, lm.menuFrames += Hm[Um + 10], lm.frozenFrames += Hm[Um + 11], lm.locklessFrames += Hm[Um + 12], lm.unpointedDrops += Hm[Um + 13], lm.menuDrops += Hm[Um + 14], lm.frozenDrops += Hm[Um + 15], Fm) {
            case Lm.i.idle:
              return void lm.idle++;
            case Lm.i.ak:
              return void lm.ak++;
            case Lm.i.Iy:
              return lm.lockSkips++, void(0 === Am && 0 === Dm || mm.outlier(`lock skip dropped raw (${bm(Am)}, ${bm(Dm)}) at ${am(dm)} ms`))
          }
          lm.looked++, Number.isFinite(xm) && (lm.dtMin = Math.min(lm.dtMin, xm), lm.dtMax = Math.max(lm.dtMax, xm), lm.dtSum += xm, xm > 0 && (lm.peakRate = Math.max(lm.peakRate, Math.hypot(Bm, Pm) / xm))), lm.raw[0] += Am, lm.raw[1] += Dm, 0 === Am && 0 === Dm || lm.rawFrames++, lm.turned[0] += Bm, lm.turned[1] += Pm;
          const Im = Math.abs(Am) > Rm || Math.abs(Dm) > Rm,
            Nm = `raw (${bm(Am)}, ${bm(Dm)}) over ${am(xm)} ms, limit ${bm(Rm)}, filter v (${hm.toFixed(3)}, ${km.toFixed(3)}) px/ms, at ${am(dm)} ms`;
          Fm === Lm.i.Fy ? (lm.Fy++, mm.outlier(`spike put right: ${Nm} -> turned (${bm(Bm)}, ${bm(Pm)})`)) : Im ? (lm.pastLimit++, mm.outlier(`kept past limit: ${Nm}`)) : xm > 50 && (lm.longFrames++, mm.remote || mm.outlier(`long frame: ${Nm}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = mm => {
          this.pointerType = mm.pointerType, this.pointerMoved = "pointermove" === mm.type
        }, this.onMouseMove = mm => {
          var Hm;
          const Um = null !== document.pointerLockElement;
          if (Lm.m.mouseMove(mm, Um), !this.topicOn) return;
          const dm = this.tally,
            {
              movementX: xm,
              movementY: Am
            } = mm;
          dm.events++, dm.pointers.set(this.pointerType, (null !== (Hm = dm.pointers.get(this.pointerType)) && void 0 !== Hm ? Hm : 0) + 1);
          const Dm = Math.max(Math.abs(xm), Math.abs(Am));
          dm.eventMax = Math.max(dm.eventMax, Dm), Dm > 0 && ("touch" !== this.pointerType || this.pointerMoved) && dm.pointerMoves++, Dm >= 200 && (dm.bigEvents++, this.eventOutlier(`big mousemove (${xm}, ${Am}) at ${am(mm.timeStamp)} ms, lock ${Um?"held":"free"}`))
        }, this.onLockChange = () => {
          const mm = document.pointerLockElement;
          mm ? Lm.m.lockGained() : Lm.m.change(Lm.c.lockLost), this.topicOn && (0, xm.j)("look", `pointer lock ${mm?`gained (${mm.tagName.toLowerCase()})`:"lost"} at ${am(performance.now())} ms`)
        }, this.onLockError = () => {
          Lm.m.change(Lm.c.lockError), this.topicOn && (0, xm.j)("look", `pointer lock request failed at ${am(performance.now())} ms`)
        }, this.onVisibility = () => {
          Lm.m.change("hidden" === document.visibilityState ? Lm.c.hidden : Lm.c.visible), this.topicOn && (0, xm.j)("look", `page ${document.visibilityState} at ${am(performance.now())} ms`)
        }, this.onFocus = () => {
          Lm.m.change(Lm.c.focus)
        }, this.onBlur = () => {
          Lm.m.change(Lm.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const mm = this.tally;
          if (this.tally = new km, !mm.moved()) return;
          if (this.remote && !mm.hasEvent()) {
            const Hm = performance.now();
            if (!mm.unlooked() || Hm - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Hm
          }
          const Hm = mm.looked > 0 ? mm.dtSum / mm.looked : NaN,
            Um = [`${mm.frames} frames (${mm.looked} looked, ${mm.idle} idle${"wasm"===Lm.m.client?`, ${mm.ak} carried`:""})`, `dt avg ${am(Hm)} min ${am(mm.dtMin)} max ${am(mm.dtMax)}, ${mm.longFrames} long`, `${mm.events} mousemoves (max ${bm(mm.eventMax)} px, ${mm.bigEvents} big)`, `raw (${bm(mm.raw[0])}, ${bm(mm.raw[1])}) turned (${bm(mm.turned[0])}, ${bm(mm.turned[1])})`, `peak ${mm.peakRate.toFixed(2)} px/ms`, `put right ${mm.Fy}, past limit ${mm.pastLimit}, lock skips ${mm.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          mm.dropped > 0 && Um.push(`${mm.dropped} doubled spike copies dropped`), mm.cameraSets > 0 && Um.push(`${mm.cameraSets} camera sets`), mm.cameraSetsLost > 0 && Um.push(`${mm.cameraSetsLost} camera set records lost`), mm.lost > 0 && Um.push(`${mm.lost} records lost`), mm.suppressed > 0 && Um.push(`${mm.suppressed} outlier lines not shown`), (0, xm.j)("look", `1s: ${Um.join("; ")}`);
          const dm = [];
          mm.events > 0 && dm.push(`moves by pointer: ${Array.from(mm.pointers,(mm=>{let[Hm,Um]=mm;return`${Hm} ${Um}`})).join(", ")}`), "wasm" === Lm.m.client && dm.push(`menu ${mm.menuFrames}, frozen ${mm.frozenFrames}, lockless ${mm.locklessFrames} frames`, `moves dropped: unpointed ${mm.unpointedDrops}, menu ${mm.menuDrops}, frozen ${mm.frozenDrops}`), dm.length > 0 && (!this.remote || mm.inputWorthLogging()) && (0, xm.j)("look", `1s input: ${dm.join("; ")}`)
        }
      }
      start(mm, Hm) {
        if (Lm.m.start(mm, null !== document.pointerLockElement), this.takes = Hm, this.topicOn) {
          const {
            screen: Hm
          } = window;
          (0, xm.j)("look", `start: ${mm} client, dpr ${window.devicePixelRatio}, screen ${Hm.width}x${Hm.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Fm.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const mm of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(mm, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, xm.h)("look", (() => Lm.m.dumpText()))
        }
      }
      outlier(mm) {
        const Hm = this.tally;
        Hm.outliers >= 20 ? Hm.suppressed++ : (Hm.outliers++, (0, xm.j)("look", mm))
      }
      eventOutlier(mm) {
        const Hm = this.tally;
        Hm.eventLines >= 10 ? Hm.suppressed++ : (Hm.eventLines++, (0, xm.j)("look", mm))
      }
      takeRecords() {
        if (null === this.takes) return;
        const mm = this.takes.look();
        if (mm.length >= hm) {
          this.counted(Lm.c.stepsLost, mm[0]), this.counted(Lm.c.droppedCopies, mm[1]);
          for (let Hm = hm; Hm + Lm.d <= mm.length; Hm += Lm.d) this.record(mm, Hm)
        }
        const Hm = this.takes.cameraSets();
        if (Hm.length >= dm.s) {
          this.counted(Lm.c.cameraSetsLost, Hm[0]);
          for (let mm = dm.s; mm + dm.v <= Hm.length; mm += dm.v) Lm.m.cameraSet(Hm, mm), this.topicOn && (this.tally.cameraSets++, this.outlier(Pm(Hm, mm)))
        }
      }
      counted(mm, Hm) {
        if (0 === Hm) return;
        if (Lm.m.change(mm, Hm), !this.topicOn) return;
        const Um = this.tally;
        mm === Lm.c.droppedCopies ? Um.dropped += Hm : mm === Lm.c.stepsLost ? Um.lost += Hm : Um.cameraSetsLost += Hm
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let lm = null;

    function Im(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return lm ??= new Rm, lm.start(mm, Hm), lm.record
    }

    function Nm() {
      var mm;
      null === (mm = lm) || void 0 === mm || mm.endTake()
    }
    async function sm(mm) {
      var Hm;
      null === (Hm = lm) || void 0 === Hm || Hm.takeRecords();
      const {
        clientHintsRead: dm,
        debugDeviceLines: xm
      } = await Um.e(38).then((() => Um(14247)));
      await dm, Lm.m.save({
        ...mm,
        device: xm()
      })
    }
  },
  8576: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => Bm,
      B: () => Im,
      Bb: () => Lm,
      Cb: () => Xm,
      Cc: () => em,
      E: () => nm,
      Ec: () => Sm,
      Fb: () => cm,
      Gc: () => DH,
      I: () => PH,
      Ib: () => ym,
      Jb: () => Vm,
      Jc: () => xm,
      K: () => km,
      M: () => Tm,
      Nb: () => Wm,
      Nc: () => FH,
      Pb: () => Em,
      Q: () => BH,
      Sb: () => Om,
      T: () => lm,
      V: () => um,
      Wb: () => AH,
      X: () => Jm,
      Z: () => Dm,
      Zb: () => dH,
      _b: () => mH,
      b: () => qm,
      cb: () => dm,
      cc: () => fm,
      d: () => Qm,
      dc: () => Ym,
      e: () => Mm,
      eb: () => Am,
      ec: () => Gm,
      fc: () => tm,
      gc: () => jm,
      i: () => Km,
      ib: () => om,
      k: () => sm,
      kc: () => gm,
      l: () => pm,
      lb: () => hH,
      nc: () => rm,
      o: () => Rm,
      ob: () => bm,
      oc: () => wm,
      qb: () => am,
      rc: () => xH,
      s: () => Cm,
      sb: () => hm,
      tc: () => im,
      v: () => Zm,
      vb: () => Fm,
      wb: () => Pm,
      wc: () => HH,
      x: () => LH,
      xb: () => zm,
      z: () => Nm,
      zc: () => UH
    });
    const dm = 42,
      xm = 33.333333333333336,
      Am = {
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
      Dm = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Bm = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Pm = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Lm = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Fm = {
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
      hm = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      bm = 22,
      am = {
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
      km = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Rm = {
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
      lm = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Im = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Nm = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      sm = {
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
      pm = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Mm = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Km = 16,
      Qm = 524288,
      qm = 1048576,
      cm = 8,
      Xm = 1,
      tm = {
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
      jm = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Zm = 6,
      Cm = 1,
      nm = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      om = {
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
      zm = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Jm = {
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
      um = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Tm = 4,
      em = 4,
      Sm = 65535,
      rm = {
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
      gm = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ym = 88,
      Em = 0,
      Vm = 24,
      Wm = 48,
      Om = 80,
      fm = {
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
      Gm = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      wm = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ym = {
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
      im = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      mH = 65535,
      HH = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      UH = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      dH = 2,
      xH = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      AH = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      DH = {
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
      BH = {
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
      PH = {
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
      LH = 8,
      FH = {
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
      hH = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);