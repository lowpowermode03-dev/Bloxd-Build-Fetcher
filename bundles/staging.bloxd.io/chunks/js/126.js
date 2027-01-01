export const id = 126;
export const ids = [126];
export const modules = {
  42852: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      h: () => yC,
      i: () => GC,
      l: () => kC,
      p: () => UC
    });
    var IC = zC(474),
      wC = zC(2477),
      cC = zC(8710);
    class gC {
      constructor(CC, FC) {
        this.width = CC, this.capacity = FC, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(CC * FC)
      }
      push(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const zC = this.data,
          IC = this.next * this.width;
        for (let wC = 0; wC < this.width; wC++) zC[IC + wC] = CC[FC + wC];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const zC = [],
          IC = (this.next - this.size + this.capacity) % this.capacity;
        for (let wC = 0; wC < this.size; wC++) {
          const cC = (IC + wC) % this.capacity * this.width;
          this.data[cC + CC] >= FC && zC.push(Array.from(this.data.subarray(cC, cC + this.width)))
        }
        return zC
      }
      lines() {
        return this.rows().map((CC => CC.join(",")))
      }
    }
    const yC = 16,
      kC = {
        idle: 0,
        Kp: 1,
        qD: 2,
        dD: 3,
        jN: 4
      },
      GC = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      vC = {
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
      pC = 12e3,
      nC = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      MC = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      NC = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      iC = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      tC = ["nowMs", "change", "count"];

    function JC(CC) {
      return "js" === CC ? vC.jsClient : vC.wasmClient
    }
    class fC {
      constructor() {
        this.steps = new gC(yC, pC), this.events = new gC(MC.length, pC), this.frames = new gC(NC.length, pC), this.cameraSets = new gC(cC.x, 256), this.changes = new gC(tC.length, 256)
      }
    }
    const UC = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(MC.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(CC, FC) {
        this.startedClient = CC, this.startedAtMs = performance.now(), null !== this.rings ? this.change(JC(CC)) : FC && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(vC.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new fC, null !== this.startedClient && this.changeAt(this.startedAtMs, JC(this.startedClient), 1))
      }
      step(CC, FC) {
        var zC;
        CC[FC + 6] !== kC.jN && (null === (zC = this.rings) || void 0 === zC || zC.steps.push(CC, FC))
      }
      cameraSet(CC, FC) {
        var zC;
        null === (zC = this.rings) || void 0 === zC || zC.cameraSets.push(CC, FC)
      }
      mouseMove(CC, FC) {
        const zC = this.rings;
        if (null === zC) return;
        const IC = this.sample;
        IC[0] = CC.timeStamp, IC[1] = performance.now(), IC[2] = CC.movementX, IC[3] = CC.movementY, IC[4] = FC ? 1 : 0, zC.events.push(IC)
      }
      frame(CC, FC, zC, IC) {
        const wC = this.rings;
        if (null === wC || IC === GC.none) return;
        const cC = this.sample;
        cC[0] = performance.now(), cC[1] = CC, cC[2] = FC, cC[3] = zC, cC[4] = IC, wC.frames.push(cC)
      }
      change(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), CC, FC)
      }
      changeAt(CC, FC, zC) {
        const IC = this.rings;
        if (null === IC) return;
        const wC = this.sample;
        wC[0] = CC, wC[1] = FC, wC[2] = zC, IC.changes.push(wC)
      }
      dumpText() {
        var CC, FC;
        const zC = this.rings;
        return [`look records (${this.startedClient}): ${nC.join(",")}`, ...null !== (CC = null === zC || void 0 === zC ? void 0 : zC.steps.lines()) && void 0 !== CC ? CC : [], `mousemove events: ${MC.join(",")}`, ...null !== (FC = null === zC || void 0 === zC ? void 0 : zC.events.lines()) && void 0 !== FC ? FC : []].join("\n")
      }
      toJson(CC, FC) {
        var zC;
        const wC = CC - 6e4,
          cC = this.rings,
          gC = function(CC, FC) {
            var zC;
            let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const cC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.rows(IC, wC)) && void 0 !== zC ? zC : [];
            return {
              columns: FC,
              fromMs: 0 === cC.length ? null : cC[0][IC],
              rows: cC
            }
          };
        return {
          version: IC.e,
          client: null !== (zC = this.startedClient) && void 0 !== zC ? zC : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: CC,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          LN: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...FC,
          outcomes: kC,
          frameKinds: GC,
          changes: vC,
          lookSteps: gC(null === cC || void 0 === cC ? void 0 : cC.steps, nC),
          mouseMoves: gC(null === cC || void 0 === cC ? void 0 : cC.events, MC, 1),
          frames: gC(null === cC || void 0 === cC ? void 0 : cC.frames, NC),
          cameraSets: gC(null === cC || void 0 === cC ? void 0 : cC.cameraSets, iC),
          pageChanges: gC(null === cC || void 0 === cC ? void 0 : cC.changes, tC)
        }
      }
      save(CC) {
        const FC = JSON.stringify(this.toJson(performance.now(), CC));
        (0, wC.e)(new Blob([FC], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42843: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      LOOK_DEBUG_HEADER: () => pC,
      endLookDebugTake: () => fC,
      saveLookCapture: () => UC,
      startLookDebug: () => JC
    });
    var IC = zC(8710),
      wC = zC(2370),
      cC = zC(2707);
    const gC = new Map(Object.entries(IC.F).map((CC => {
      let [FC, zC] = CC;
      return [zC, FC]
    })));

    function yC(CC) {
      return (0, cC.n)(CC).toFixed(1)
    }

    function kC(CC, FC) {
      return `camera set by ${gC.get(CC[FC+1])}: heading ${`${yC(CC[FC+2])} -> ${yC(CC[FC+4])}`} deg, pitch ${`${yC(CC[FC+3])} -> ${yC(CC[FC+5])}`} deg, at ${CC[FC].toFixed(1)} ms`
    }
    var GC = zC(42852),
      vC = zC(1321);
    const pC = 2;

    function nC(CC) {
      return Number.isFinite(CC) ? String(Math.round(10 * CC) / 10) : String(CC)
    }

    function MC(CC) {
      return Number.isFinite(CC) ? CC.toFixed(1) : String(CC)
    }
    class NC {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.qD = 0, this.pastLimit = 0, this.lockSkips = 0, this.jN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.qD > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.qD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class iC {
      constructor() {
        var CC = this;
        this.topicOn = (0, wC.o)("look"), this.remote = (0, wC.r)(), this.tally = new NC, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(FC) {
          let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (GC.p.step(FC, zC), !CC.topicOn) return;
          const IC = FC[zC],
            wC = FC[zC + 1],
            cC = FC[zC + 2],
            gC = FC[zC + 3],
            yC = FC[zC + 4],
            kC = FC[zC + 5],
            vC = FC[zC + 6],
            pC = FC[zC + 7],
            NC = FC[zC + 8],
            iC = FC[zC + 9],
            tC = CC.tally;
          switch (tC.frames++, tC.menuFrames += FC[zC + 10], tC.frozenFrames += FC[zC + 11], tC.locklessFrames += FC[zC + 12], tC.unpointedDrops += FC[zC + 13], tC.menuDrops += FC[zC + 14], tC.frozenDrops += FC[zC + 15], vC) {
            case GC.l.idle:
              return void tC.idle++;
            case GC.l.jN:
              return void tC.jN++;
            case GC.l.dD:
              return tC.lockSkips++, void(0 === cC && 0 === gC || CC.outlier(`lock skip dropped raw (${nC(cC)}, ${nC(gC)}) at ${MC(IC)} ms`))
          }
          tC.looked++, Number.isFinite(wC) && (tC.dtMin = Math.min(tC.dtMin, wC), tC.dtMax = Math.max(tC.dtMax, wC), tC.dtSum += wC, wC > 0 && (tC.peakRate = Math.max(tC.peakRate, Math.hypot(yC, kC) / wC))), tC.raw[0] += cC, tC.raw[1] += gC, 0 === cC && 0 === gC || tC.rawFrames++, tC.turned[0] += yC, tC.turned[1] += kC;
          const JC = Math.abs(cC) > iC || Math.abs(gC) > iC,
            fC = `raw (${nC(cC)}, ${nC(gC)}) over ${MC(wC)} ms, limit ${nC(iC)}, filter v (${pC.toFixed(3)}, ${NC.toFixed(3)}) px/ms, at ${MC(IC)} ms`;
          vC === GC.l.qD ? (tC.qD++, CC.outlier(`spike put right: ${fC} -> turned (${nC(yC)}, ${nC(kC)})`)) : JC ? (tC.pastLimit++, CC.outlier(`kept past limit: ${fC}`)) : wC > 50 && (tC.longFrames++, CC.remote || CC.outlier(`long frame: ${fC}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = CC => {
          this.pointerType = CC.pointerType, this.pointerMoved = "pointermove" === CC.type
        }, this.onMouseMove = CC => {
          var FC;
          const zC = null !== document.pointerLockElement;
          if (GC.p.mouseMove(CC, zC), !this.topicOn) return;
          const IC = this.tally,
            {
              movementX: wC,
              movementY: cC
            } = CC;
          IC.events++, IC.pointers.set(this.pointerType, (null !== (FC = IC.pointers.get(this.pointerType)) && void 0 !== FC ? FC : 0) + 1);
          const gC = Math.max(Math.abs(wC), Math.abs(cC));
          IC.eventMax = Math.max(IC.eventMax, gC), gC > 0 && ("touch" !== this.pointerType || this.pointerMoved) && IC.pointerMoves++, gC >= 200 && (IC.bigEvents++, this.eventOutlier(`big mousemove (${wC}, ${cC}) at ${MC(CC.timeStamp)} ms, lock ${zC?"held":"free"}`))
        }, this.onLockChange = () => {
          const CC = document.pointerLockElement;
          CC ? GC.p.lockGained() : GC.p.change(GC.e.lockLost), this.topicOn && (0, wC.l)("look", `pointer lock ${CC?`gained (${CC.tagName.toLowerCase()})`:"lost"} at ${MC(performance.now())} ms`)
        }, this.onLockError = () => {
          GC.p.change(GC.e.lockError), this.topicOn && (0, wC.l)("look", `pointer lock request failed at ${MC(performance.now())} ms`)
        }, this.onVisibility = () => {
          GC.p.change("hidden" === document.visibilityState ? GC.e.hidden : GC.e.visible), this.topicOn && (0, wC.l)("look", `page ${document.visibilityState} at ${MC(performance.now())} ms`)
        }, this.onFocus = () => {
          GC.p.change(GC.e.focus)
        }, this.onBlur = () => {
          GC.p.change(GC.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const CC = this.tally;
          if (this.tally = new NC, !CC.moved()) return;
          if (this.remote && !CC.hasEvent()) {
            const FC = performance.now();
            if (!CC.unlooked() || FC - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = FC
          }
          const FC = CC.looked > 0 ? CC.dtSum / CC.looked : NaN,
            zC = [`${CC.frames} frames (${CC.looked} looked, ${CC.idle} idle${"wasm"===GC.p.client?`, ${CC.jN} carried`:""})`, `dt avg ${MC(FC)} min ${MC(CC.dtMin)} max ${MC(CC.dtMax)}, ${CC.longFrames} long`, `${CC.events} mousemoves (max ${nC(CC.eventMax)} px, ${CC.bigEvents} big)`, `raw (${nC(CC.raw[0])}, ${nC(CC.raw[1])}) turned (${nC(CC.turned[0])}, ${nC(CC.turned[1])})`, `peak ${CC.peakRate.toFixed(2)} px/ms`, `put right ${CC.qD}, past limit ${CC.pastLimit}, lock skips ${CC.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          CC.dropped > 0 && zC.push(`${CC.dropped} doubled spike copies dropped`), CC.cameraSets > 0 && zC.push(`${CC.cameraSets} camera sets`), CC.cameraSetsLost > 0 && zC.push(`${CC.cameraSetsLost} camera set records lost`), CC.lost > 0 && zC.push(`${CC.lost} records lost`), CC.suppressed > 0 && zC.push(`${CC.suppressed} outlier lines not shown`), (0, wC.l)("look", `1s: ${zC.join("; ")}`);
          const IC = [];
          CC.events > 0 && IC.push(`moves by pointer: ${Array.from(CC.pointers,(CC=>{let[FC,zC]=CC;return`${FC} ${zC}`})).join(", ")}`), "wasm" === GC.p.client && IC.push(`menu ${CC.menuFrames}, frozen ${CC.frozenFrames}, lockless ${CC.locklessFrames} frames`, `moves dropped: unpointed ${CC.unpointedDrops}, menu ${CC.menuDrops}, frozen ${CC.frozenDrops}`), IC.length > 0 && (!this.remote || CC.inputWorthLogging()) && (0, wC.l)("look", `1s input: ${IC.join("; ")}`)
        }
      }
      start(CC, FC) {
        if (GC.p.start(CC, null !== document.pointerLockElement), this.takes = FC, this.topicOn) {
          const {
            screen: FC
          } = window;
          (0, wC.l)("look", `start: ${CC} client, dpr ${window.devicePixelRatio}, screen ${FC.width}x${FC.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, vC.c)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const CC of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(CC, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, wC.j)("look", (() => GC.p.dumpText()))
        }
      }
      outlier(CC) {
        const FC = this.tally;
        FC.outliers >= 20 ? FC.suppressed++ : (FC.outliers++, (0, wC.l)("look", CC))
      }
      eventOutlier(CC) {
        const FC = this.tally;
        FC.eventLines >= 10 ? FC.suppressed++ : (FC.eventLines++, (0, wC.l)("look", CC))
      }
      takeRecords() {
        if (null === this.takes) return;
        const CC = this.takes.look();
        if (CC.length >= pC) {
          this.counted(GC.e.stepsLost, CC[0]), this.counted(GC.e.droppedCopies, CC[1]);
          for (let FC = pC; FC + GC.h <= CC.length; FC += GC.h) this.record(CC, FC)
        }
        const FC = this.takes.cameraSets();
        if (FC.length >= IC.w) {
          this.counted(GC.e.cameraSetsLost, FC[0]);
          for (let CC = IC.w; CC + IC.x <= FC.length; CC += IC.x) GC.p.cameraSet(FC, CC), this.topicOn && (this.tally.cameraSets++, this.outlier(kC(FC, CC)))
        }
      }
      counted(CC, FC) {
        if (0 === FC) return;
        if (GC.p.change(CC, FC), !this.topicOn) return;
        const zC = this.tally;
        CC === GC.e.droppedCopies ? zC.dropped += FC : CC === GC.e.stepsLost ? zC.lost += FC : zC.cameraSetsLost += FC
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let tC = null;

    function JC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return tC ??= new iC, tC.start(CC, FC), tC.record
    }

    function fC() {
      var CC;
      null === (CC = tC) || void 0 === CC || CC.endTake()
    }
    async function UC(CC) {
      var FC;
      null === (FC = tC) || void 0 === FC || FC.takeRecords();
      const {
        clientHintsRead: IC,
        debugDeviceLines: wC
      } = await zC.e(38).then((() => zC(14486)));
      await IC, GC.p.save({
        ...CC,
        device: wC()
      })
    }
  },
  8710: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => kF,
      Ab: () => mC,
      B: () => fC,
      Bb: () => lC,
      Bc: () => FF,
      C: () => JC,
      Db: () => eC,
      Dc: () => hC,
      F: () => EC,
      Fc: () => TC,
      G: () => yF,
      Gc: () => cF,
      H: () => NC,
      Hb: () => LC,
      I: () => dC,
      Ic: () => wC,
      J: () => gF,
      Jb: () => sC,
      Kb: () => wF,
      Lc: () => GF,
      N: () => tC,
      Ob: () => zF,
      P: () => qC,
      Pb: () => oC,
      Sb: () => jC,
      T: () => uC,
      Wb: () => rC,
      X: () => gC,
      Xb: () => KC,
      Y: () => yC,
      Z: () => IC,
      Zb: () => OC,
      ac: () => bC,
      bb: () => cC,
      e: () => aC,
      eb: () => QC,
      ec: () => XC,
      f: () => VC,
      i: () => PC,
      ib: () => vF,
      ic: () => BC,
      jb: () => nC,
      l: () => WC,
      lb: () => MC,
      m: () => UC,
      mc: () => YC,
      nb: () => pC,
      ob: () => vC,
      pb: () => kC,
      q: () => SC,
      qb: () => DC,
      qc: () => IF,
      s: () => iC,
      ub: () => GC,
      uc: () => AC,
      w: () => ZC,
      wb: () => RC,
      x: () => xC,
      xb: () => HC,
      xc: () => CF
    });
    const IC = 42,
      wC = 33.333333333333336,
      cC = {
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
      gC = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      yC = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      kC = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      GC = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      vC = {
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
      pC = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      nC = 22,
      MC = {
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
      NC = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      iC = {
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
      tC = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      JC = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      fC = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      UC = {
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
      SC = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      PC = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      WC = 16,
      VC = 524288,
      aC = 1048576,
      HC = 8,
      RC = 1,
      OC = {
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
      bC = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      xC = 6,
      ZC = 1,
      EC = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      QC = {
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
      DC = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      uC = {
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
      qC = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      dC = 4,
      hC = 4,
      TC = 65535,
      BC = {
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
      XC = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      mC = 88,
      LC = 0,
      lC = 24,
      eC = 48,
      sC = 80,
      jC = {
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
      KC = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      YC = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      rC = {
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
      AC = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      oC = 65535,
      CF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      FF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      zF = 2,
      IF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      wF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      cF = {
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
      gF = {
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
      yF = {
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
      kF = 8,
      GF = {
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
      vF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);