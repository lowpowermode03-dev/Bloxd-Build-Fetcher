export const id = 126;
export const ids = [126];
export const modules = {
  42878: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => vD,
      g: () => sD,
      j: () => nD,
      m: () => bD
    });
    var cD = aD(436),
      mD = aD(2487),
      kD = aD(8578);
    class TD {
      constructor(DD, ED) {
        this.width = DD, this.capacity = ED, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(DD * ED)
      }
      push(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const aD = this.data,
          cD = this.next * this.width;
        for (let mD = 0; mD < this.width; mD++) aD[cD + mD] = DD[ED + mD];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const aD = [],
          cD = (this.next - this.size + this.capacity) % this.capacity;
        for (let mD = 0; mD < this.size; mD++) {
          const kD = (cD + mD) % this.capacity * this.width;
          this.data[kD + DD] >= ED && aD.push(Array.from(this.data.subarray(kD, kD + this.width)))
        }
        return aD
      }
      lines() {
        return this.rows().map((DD => DD.join(",")))
      }
    }
    const vD = 16,
      nD = {
        idle: 0,
        Dy: 1,
        jB: 2,
        qB: 3,
        fC: 4
      },
      sD = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      ID = {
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
      uD = 12e3,
      yD = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      SD = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      CD = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      FD = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      jD = ["nowMs", "change", "count"];

    function VD(DD) {
      return "js" === DD ? ID.jsClient : ID.wasmClient
    }
    class eD {
      constructor() {
        this.steps = new TD(vD, uD), this.events = new TD(SD.length, uD), this.frames = new TD(CD.length, uD), this.cameraSets = new TD(kD.t, 256), this.changes = new TD(jD.length, 256)
      }
    }
    const bD = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(SD.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(DD, ED) {
        this.startedClient = DD, this.startedAtMs = performance.now(), null !== this.rings ? this.change(VD(DD)) : ED && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(ID.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new eD, null !== this.startedClient && this.changeAt(this.startedAtMs, VD(this.startedClient), 1))
      }
      step(DD, ED) {
        var aD;
        DD[ED + 6] !== nD.fC && (null === (aD = this.rings) || void 0 === aD || aD.steps.push(DD, ED))
      }
      cameraSet(DD, ED) {
        var aD;
        null === (aD = this.rings) || void 0 === aD || aD.cameraSets.push(DD, ED)
      }
      mouseMove(DD, ED) {
        const aD = this.rings;
        if (null === aD) return;
        const cD = this.sample;
        cD[0] = DD.timeStamp, cD[1] = performance.now(), cD[2] = DD.movementX, cD[3] = DD.movementY, cD[4] = ED ? 1 : 0, aD.events.push(cD)
      }
      frame(DD, ED, aD, cD) {
        const mD = this.rings;
        if (null === mD || cD === sD.none) return;
        const kD = this.sample;
        kD[0] = performance.now(), kD[1] = DD, kD[2] = ED, kD[3] = aD, kD[4] = cD, mD.frames.push(kD)
      }
      change(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), DD, ED)
      }
      changeAt(DD, ED, aD) {
        const cD = this.rings;
        if (null === cD) return;
        const mD = this.sample;
        mD[0] = DD, mD[1] = ED, mD[2] = aD, cD.changes.push(mD)
      }
      dumpText() {
        var DD, ED;
        const aD = this.rings;
        return [`look records (${this.startedClient}): ${yD.join(",")}`, ...null !== (DD = null === aD || void 0 === aD ? void 0 : aD.steps.lines()) && void 0 !== DD ? DD : [], `mousemove events: ${SD.join(",")}`, ...null !== (ED = null === aD || void 0 === aD ? void 0 : aD.events.lines()) && void 0 !== ED ? ED : []].join("\n")
      }
      toJson(DD, ED) {
        var aD;
        const mD = DD - 6e4,
          kD = this.rings,
          TD = function(DD, ED) {
            var aD;
            let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const kD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.rows(cD, mD)) && void 0 !== aD ? aD : [];
            return {
              columns: ED,
              fromMs: 0 === kD.length ? null : kD[0][cD],
              rows: kD
            }
          };
        return {
          version: cD.d,
          client: null !== (aD = this.startedClient) && void 0 !== aD ? aD : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: DD,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          oC: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ED,
          outcomes: nD,
          frameKinds: sD,
          changes: ID,
          lookSteps: TD(null === kD || void 0 === kD ? void 0 : kD.steps, yD),
          mouseMoves: TD(null === kD || void 0 === kD ? void 0 : kD.events, SD, 1),
          frames: TD(null === kD || void 0 === kD ? void 0 : kD.frames, CD),
          cameraSets: TD(null === kD || void 0 === kD ? void 0 : kD.cameraSets, FD),
          pageChanges: TD(null === kD || void 0 === kD ? void 0 : kD.changes, jD)
        }
      }
      save(DD) {
        const ED = JSON.stringify(this.toJson(performance.now(), DD));
        (0, mD.d)(new Blob([ED], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42873: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      LOOK_DEBUG_HEADER: () => uD,
      endLookDebugTake: () => eD,
      saveLookCapture: () => bD,
      startLookDebug: () => VD
    });
    var cD = aD(8578),
      mD = aD(2381),
      kD = aD(2722);
    const TD = new Map(Object.entries(cD.C).map((DD => {
      let [ED, aD] = DD;
      return [aD, ED]
    })));

    function vD(DD) {
      return (0, kD.t)(DD).toFixed(1)
    }

    function nD(DD, ED) {
      return `camera set by ${TD.get(DD[ED+1])}: heading ${`${vD(DD[ED+2])} -> ${vD(DD[ED+4])}`} deg, pitch ${`${vD(DD[ED+3])} -> ${vD(DD[ED+5])}`} deg, at ${DD[ED].toFixed(1)} ms`
    }
    var sD = aD(42878),
      ID = aD(1268);
    const uD = 2;

    function yD(DD) {
      return Number.isFinite(DD) ? String(Math.round(10 * DD) / 10) : String(DD)
    }

    function SD(DD) {
      return Number.isFinite(DD) ? DD.toFixed(1) : String(DD)
    }
    class CD {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.jB = 0, this.pastLimit = 0, this.lockSkips = 0, this.fC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.jB > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.jB > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class FD {
      constructor() {
        var DD = this;
        this.topicOn = (0, mD.n)("look"), this.remote = (0, mD.o)(), this.tally = new CD, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ED) {
          let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (sD.m.step(ED, aD), !DD.topicOn) return;
          const cD = ED[aD],
            mD = ED[aD + 1],
            kD = ED[aD + 2],
            TD = ED[aD + 3],
            vD = ED[aD + 4],
            nD = ED[aD + 5],
            ID = ED[aD + 6],
            uD = ED[aD + 7],
            CD = ED[aD + 8],
            FD = ED[aD + 9],
            jD = DD.tally;
          switch (jD.frames++, jD.menuFrames += ED[aD + 10], jD.frozenFrames += ED[aD + 11], jD.locklessFrames += ED[aD + 12], jD.unpointedDrops += ED[aD + 13], jD.menuDrops += ED[aD + 14], jD.frozenDrops += ED[aD + 15], ID) {
            case sD.j.idle:
              return void jD.idle++;
            case sD.j.fC:
              return void jD.fC++;
            case sD.j.qB:
              return jD.lockSkips++, void(0 === kD && 0 === TD || DD.outlier(`lock skip dropped raw (${yD(kD)}, ${yD(TD)}) at ${SD(cD)} ms`))
          }
          jD.looked++, Number.isFinite(mD) && (jD.dtMin = Math.min(jD.dtMin, mD), jD.dtMax = Math.max(jD.dtMax, mD), jD.dtSum += mD, mD > 0 && (jD.peakRate = Math.max(jD.peakRate, Math.hypot(vD, nD) / mD))), jD.raw[0] += kD, jD.raw[1] += TD, 0 === kD && 0 === TD || jD.rawFrames++, jD.turned[0] += vD, jD.turned[1] += nD;
          const VD = Math.abs(kD) > FD || Math.abs(TD) > FD,
            eD = `raw (${yD(kD)}, ${yD(TD)}) over ${SD(mD)} ms, limit ${yD(FD)}, filter v (${uD.toFixed(3)}, ${CD.toFixed(3)}) px/ms, at ${SD(cD)} ms`;
          ID === sD.j.jB ? (jD.jB++, DD.outlier(`spike put right: ${eD} -> turned (${yD(vD)}, ${yD(nD)})`)) : VD ? (jD.pastLimit++, DD.outlier(`kept past limit: ${eD}`)) : mD > 50 && (jD.longFrames++, DD.remote || DD.outlier(`long frame: ${eD}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = DD => {
          this.pointerType = DD.pointerType, this.pointerMoved = "pointermove" === DD.type
        }, this.onMouseMove = DD => {
          var ED;
          const aD = null !== document.pointerLockElement;
          if (sD.m.mouseMove(DD, aD), !this.topicOn) return;
          const cD = this.tally,
            {
              movementX: mD,
              movementY: kD
            } = DD;
          cD.events++, cD.pointers.set(this.pointerType, (null !== (ED = cD.pointers.get(this.pointerType)) && void 0 !== ED ? ED : 0) + 1);
          const TD = Math.max(Math.abs(mD), Math.abs(kD));
          cD.eventMax = Math.max(cD.eventMax, TD), TD > 0 && ("touch" !== this.pointerType || this.pointerMoved) && cD.pointerMoves++, TD >= 200 && (cD.bigEvents++, this.eventOutlier(`big mousemove (${mD}, ${kD}) at ${SD(DD.timeStamp)} ms, lock ${aD?"held":"free"}`))
        }, this.onLockChange = () => {
          const DD = document.pointerLockElement;
          DD ? sD.m.lockGained() : sD.m.change(sD.c.lockLost), this.topicOn && (0, mD.k)("look", `pointer lock ${DD?`gained (${DD.tagName.toLowerCase()})`:"lost"} at ${SD(performance.now())} ms`)
        }, this.onLockError = () => {
          sD.m.change(sD.c.lockError), this.topicOn && (0, mD.k)("look", `pointer lock request failed at ${SD(performance.now())} ms`)
        }, this.onVisibility = () => {
          sD.m.change("hidden" === document.visibilityState ? sD.c.hidden : sD.c.visible), this.topicOn && (0, mD.k)("look", `page ${document.visibilityState} at ${SD(performance.now())} ms`)
        }, this.onFocus = () => {
          sD.m.change(sD.c.focus)
        }, this.onBlur = () => {
          sD.m.change(sD.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const DD = this.tally;
          if (this.tally = new CD, !DD.moved()) return;
          if (this.remote && !DD.hasEvent()) {
            const ED = performance.now();
            if (!DD.unlooked() || ED - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ED
          }
          const ED = DD.looked > 0 ? DD.dtSum / DD.looked : NaN,
            aD = [`${DD.frames} frames (${DD.looked} looked, ${DD.idle} idle${"wasm"===sD.m.client?`, ${DD.fC} carried`:""})`, `dt avg ${SD(ED)} min ${SD(DD.dtMin)} max ${SD(DD.dtMax)}, ${DD.longFrames} long`, `${DD.events} mousemoves (max ${yD(DD.eventMax)} px, ${DD.bigEvents} big)`, `raw (${yD(DD.raw[0])}, ${yD(DD.raw[1])}) turned (${yD(DD.turned[0])}, ${yD(DD.turned[1])})`, `peak ${DD.peakRate.toFixed(2)} px/ms`, `put right ${DD.jB}, past limit ${DD.pastLimit}, lock skips ${DD.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          DD.dropped > 0 && aD.push(`${DD.dropped} doubled spike copies dropped`), DD.cameraSets > 0 && aD.push(`${DD.cameraSets} camera sets`), DD.cameraSetsLost > 0 && aD.push(`${DD.cameraSetsLost} camera set records lost`), DD.lost > 0 && aD.push(`${DD.lost} records lost`), DD.suppressed > 0 && aD.push(`${DD.suppressed} outlier lines not shown`), (0, mD.k)("look", `1s: ${aD.join("; ")}`);
          const cD = [];
          DD.events > 0 && cD.push(`moves by pointer: ${Array.from(DD.pointers,(DD=>{let[ED,aD]=DD;return`${ED} ${aD}`})).join(", ")}`), "wasm" === sD.m.client && cD.push(`menu ${DD.menuFrames}, frozen ${DD.frozenFrames}, lockless ${DD.locklessFrames} frames`, `moves dropped: unpointed ${DD.unpointedDrops}, menu ${DD.menuDrops}, frozen ${DD.frozenDrops}`), cD.length > 0 && (!this.remote || DD.inputWorthLogging()) && (0, mD.k)("look", `1s input: ${cD.join("; ")}`)
        }
      }
      start(DD, ED) {
        if (sD.m.start(DD, null !== document.pointerLockElement), this.takes = ED, this.topicOn) {
          const {
            screen: ED
          } = window;
          (0, mD.k)("look", `start: ${DD} client, dpr ${window.devicePixelRatio}, screen ${ED.width}x${ED.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, ID.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const DD of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(DD, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, mD.g)("look", (() => sD.m.dumpText()))
        }
      }
      outlier(DD) {
        const ED = this.tally;
        ED.outliers >= 20 ? ED.suppressed++ : (ED.outliers++, (0, mD.k)("look", DD))
      }
      eventOutlier(DD) {
        const ED = this.tally;
        ED.eventLines >= 10 ? ED.suppressed++ : (ED.eventLines++, (0, mD.k)("look", DD))
      }
      takeRecords() {
        if (null === this.takes) return;
        const DD = this.takes.look();
        if (DD.length >= uD) {
          this.counted(sD.c.stepsLost, DD[0]), this.counted(sD.c.droppedCopies, DD[1]);
          for (let ED = uD; ED + sD.e <= DD.length; ED += sD.e) this.record(DD, ED)
        }
        const ED = this.takes.cameraSets();
        if (ED.length >= cD.q) {
          this.counted(sD.c.cameraSetsLost, ED[0]);
          for (let DD = cD.q; DD + cD.t <= ED.length; DD += cD.t) sD.m.cameraSet(ED, DD), this.topicOn && (this.tally.cameraSets++, this.outlier(nD(ED, DD)))
        }
      }
      counted(DD, ED) {
        if (0 === ED) return;
        if (sD.m.change(DD, ED), !this.topicOn) return;
        const aD = this.tally;
        DD === sD.c.droppedCopies ? aD.dropped += ED : DD === sD.c.stepsLost ? aD.lost += ED : aD.cameraSetsLost += ED
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let jD = null;

    function VD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jD ??= new FD, jD.start(DD, ED), jD.record
    }

    function eD() {
      var DD;
      null === (DD = jD) || void 0 === DD || DD.endTake()
    }
    async function bD(DD) {
      var ED;
      null === (ED = jD) || void 0 === ED || ED.takeRecords();
      const {
        clientHintsRead: cD,
        debugDeviceLines: mD
      } = await aD.e(38).then((() => aD(14281)));
      await cD, sD.m.save({
        ...DD,
        device: mD()
      })
    }
  },
  8578: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => TD,
      Ab: () => uD,
      B: () => VD,
      Bc: () => iD,
      C: () => rD,
      Cb: () => ID,
      Dc: () => xD,
      E: () => vE,
      Ec: () => gD,
      F: () => CD,
      Fb: () => nD,
      Gc: () => cE,
      Ib: () => BD,
      Ic: () => OD,
      J: () => XD,
      Lb: () => sD,
      Mc: () => DE,
      N: () => TE,
      Oc: () => EE,
      Pb: () => GD,
      Q: () => jD,
      Rb: () => ND,
      Rc: () => oD,
      Tc: () => LD,
      U: () => RD,
      Vb: () => zD,
      Wc: () => kE,
      Y: () => JD,
      Yb: () => lD,
      _b: () => hD,
      _c: () => mD,
      bc: () => fD,
      bd: () => sE,
      c: () => PD,
      db: () => vD,
      ec: () => YD,
      g: () => AD,
      gc: () => mE,
      hb: () => cD,
      hc: () => aE,
      i: () => wD,
      j: () => MD,
      kc: () => dD,
      lb: () => kD,
      mc: () => UD,
      n: () => bD,
      o: () => WD,
      p: () => FD,
      pb: () => qD,
      pc: () => ZD,
      q: () => QD,
      qb: () => IE,
      sb: () => yD,
      sc: () => pD,
      t: () => HD,
      vc: () => tD,
      wb: () => SD,
      x: () => nE,
      yc: () => KD,
      z: () => eD
    });
    const cD = 42,
      mD = 33.333333333333336,
      kD = {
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
      TD = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      vD = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      nD = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      sD = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      ID = {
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
      uD = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      yD = 22,
      SD = {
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
      CD = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      FD = {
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
      jD = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      VD = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      eD = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      bD = {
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
      WD = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      wD = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      MD = 16,
      AD = 524288,
      PD = 1048576,
      ND = 8,
      GD = 1,
      tD = {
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
      KD = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      HD = 6,
      QD = 1,
      rD = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      qD = {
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
      BD = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      JD = {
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
      RD = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      XD = 4,
      oD = 4,
      LD = 65535,
      xD = {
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
      iD = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      zD = 88,
      fD = 0,
      lD = 24,
      hD = 48,
      YD = 80,
      UD = {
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
      pD = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      gD = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      ZD = {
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
      OD = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      dD = 65535,
      DE = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      EE = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      aE = 2,
      cE = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      mE = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      kE = {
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
      TE = {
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
      vE = {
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
      nE = 8,
      sE = {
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
      IE = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);