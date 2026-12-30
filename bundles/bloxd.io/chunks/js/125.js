export const id = 125;
export const ids = [125];
export const modules = {
  42574: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      d: () => VK,
      e: () => QK,
      g: () => rK,
      i: () => uK
    });
    var pK = iK(432),
      aK = iK(2480),
      AK = iK(8645);
    class XK {
      constructor(KK, wK) {
        this.width = KK, this.capacity = wK, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(KK * wK)
      }
      push(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iK = this.data,
          pK = this.next * this.width;
        for (let aK = 0; aK < this.width; aK++) iK[pK + aK] = KK[wK + aK];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const iK = [],
          pK = (this.next - this.size + this.capacity) % this.capacity;
        for (let aK = 0; aK < this.size; aK++) {
          const AK = (pK + aK) % this.capacity * this.width;
          this.data[AK + KK] >= wK && iK.push(Array.from(this.data.subarray(AK, AK + this.width)))
        }
        return iK
      }
      lines() {
        return this.rows().map((KK => KK.join(",")))
      }
    }
    const VK = 16,
      rK = {
        idle: 0,
        fU: 1,
        VZ: 2,
        sZ: 3,
        Rj: 4
      },
      QK = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      WK = {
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
      UK = 12e3,
      vK = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      sK = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      jK = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      tK = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      RK = ["nowMs", "change", "count"];

    function cK(KK) {
      return "js" === KK ? WK.jsClient : WK.wasmClient
    }
    class PK {
      constructor() {
        this.steps = new XK(VK, UK), this.events = new XK(sK.length, UK), this.frames = new XK(jK.length, UK), this.cameraSets = new XK(AK.u, 256), this.changes = new XK(RK.length, 256)
      }
    }
    const uK = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(sK.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(KK, wK) {
        this.startedClient = KK, this.startedAtMs = performance.now(), null !== this.rings ? this.change(cK(KK)) : wK && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(WK.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new PK, null !== this.startedClient && this.changeAt(this.startedAtMs, cK(this.startedClient), 1))
      }
      step(KK, wK) {
        var iK;
        KK[wK + 6] !== rK.Rj && (null === (iK = this.rings) || void 0 === iK || iK.steps.push(KK, wK))
      }
      cameraSet(KK, wK) {
        var iK;
        null === (iK = this.rings) || void 0 === iK || iK.cameraSets.push(KK, wK)
      }
      mouseMove(KK, wK) {
        const iK = this.rings;
        if (null === iK) return;
        const pK = this.sample;
        pK[0] = KK.timeStamp, pK[1] = performance.now(), pK[2] = KK.movementX, pK[3] = KK.movementY, pK[4] = wK ? 1 : 0, iK.events.push(pK)
      }
      frame(KK, wK, iK, pK) {
        const aK = this.rings;
        if (null === aK || pK === QK.none) return;
        const AK = this.sample;
        AK[0] = performance.now(), AK[1] = KK, AK[2] = wK, AK[3] = iK, AK[4] = pK, aK.frames.push(AK)
      }
      change(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), KK, wK)
      }
      changeAt(KK, wK, iK) {
        const pK = this.rings;
        if (null === pK) return;
        const aK = this.sample;
        aK[0] = KK, aK[1] = wK, aK[2] = iK, pK.changes.push(aK)
      }
      dumpText() {
        var KK, wK;
        const iK = this.rings;
        return [`look records (${this.startedClient}): ${vK.join(",")}`, ...null !== (KK = null === iK || void 0 === iK ? void 0 : iK.steps.lines()) && void 0 !== KK ? KK : [], `mousemove events: ${sK.join(",")}`, ...null !== (wK = null === iK || void 0 === iK ? void 0 : iK.events.lines()) && void 0 !== wK ? wK : []].join("\n")
      }
      toJson(KK, wK) {
        var iK;
        const aK = KK - 6e4,
          AK = this.rings,
          XK = function(KK, wK) {
            var iK;
            let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const AK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.rows(pK, aK)) && void 0 !== iK ? iK : [];
            return {
              columns: wK,
              fromMs: 0 === AK.length ? null : AK[0][pK],
              rows: AK
            }
          };
        return {
          version: pK.b,
          client: null !== (iK = this.startedClient) && void 0 !== iK ? iK : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: KK,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          vj: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...wK,
          outcomes: rK,
          frameKinds: QK,
          changes: WK,
          lookSteps: XK(null === AK || void 0 === AK ? void 0 : AK.steps, vK),
          mouseMoves: XK(null === AK || void 0 === AK ? void 0 : AK.events, sK, 1),
          frames: XK(null === AK || void 0 === AK ? void 0 : AK.frames, jK),
          cameraSets: XK(null === AK || void 0 === AK ? void 0 : AK.cameraSets, tK),
          pageChanges: XK(null === AK || void 0 === AK ? void 0 : AK.changes, RK)
        }
      }
      save(KK) {
        const wK = JSON.stringify(this.toJson(performance.now(), KK));
        (0, aK.d)(new Blob([wK], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42565: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      LOOK_DEBUG_HEADER: () => UK,
      endLookDebugTake: () => PK,
      saveLookCapture: () => uK,
      startLookDebug: () => cK
    });
    var pK = iK(8645),
      aK = iK(2373),
      AK = iK(2708);
    const XK = new Map(Object.entries(pK.F).map((KK => {
      let [wK, iK] = KK;
      return [iK, wK]
    })));

    function VK(KK) {
      return (0, AK.p)(KK).toFixed(1)
    }

    function rK(KK, wK) {
      return `camera set by ${XK.get(KK[wK+1])}: heading ${`${VK(KK[wK+2])} -> ${VK(KK[wK+4])}`} deg, pitch ${`${VK(KK[wK+3])} -> ${VK(KK[wK+5])}`} deg, at ${KK[wK].toFixed(1)} ms`
    }
    var QK = iK(42574),
      WK = iK(1200);
    const UK = 2;

    function vK(KK) {
      return Number.isFinite(KK) ? String(Math.round(10 * KK) / 10) : String(KK)
    }

    function sK(KK) {
      return Number.isFinite(KK) ? KK.toFixed(1) : String(KK)
    }
    class jK {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.VZ = 0, this.pastLimit = 0, this.lockSkips = 0, this.Rj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.VZ > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.VZ > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class tK {
      constructor() {
        var KK = this;
        this.topicOn = (0, aK.p)("look"), this.remote = (0, aK.r)(), this.tally = new jK, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(wK) {
          let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (QK.i.step(wK, iK), !KK.topicOn) return;
          const pK = wK[iK],
            aK = wK[iK + 1],
            AK = wK[iK + 2],
            XK = wK[iK + 3],
            VK = wK[iK + 4],
            rK = wK[iK + 5],
            WK = wK[iK + 6],
            UK = wK[iK + 7],
            jK = wK[iK + 8],
            tK = wK[iK + 9],
            RK = KK.tally;
          switch (RK.frames++, RK.menuFrames += wK[iK + 10], RK.frozenFrames += wK[iK + 11], RK.locklessFrames += wK[iK + 12], RK.unpointedDrops += wK[iK + 13], RK.menuDrops += wK[iK + 14], RK.frozenDrops += wK[iK + 15], WK) {
            case QK.g.idle:
              return void RK.idle++;
            case QK.g.Rj:
              return void RK.Rj++;
            case QK.g.sZ:
              return RK.lockSkips++, void(0 === AK && 0 === XK || KK.outlier(`lock skip dropped raw (${vK(AK)}, ${vK(XK)}) at ${sK(pK)} ms`))
          }
          RK.looked++, Number.isFinite(aK) && (RK.dtMin = Math.min(RK.dtMin, aK), RK.dtMax = Math.max(RK.dtMax, aK), RK.dtSum += aK, aK > 0 && (RK.peakRate = Math.max(RK.peakRate, Math.hypot(VK, rK) / aK))), RK.raw[0] += AK, RK.raw[1] += XK, 0 === AK && 0 === XK || RK.rawFrames++, RK.turned[0] += VK, RK.turned[1] += rK;
          const cK = Math.abs(AK) > tK || Math.abs(XK) > tK,
            PK = `raw (${vK(AK)}, ${vK(XK)}) over ${sK(aK)} ms, limit ${vK(tK)}, filter v (${UK.toFixed(3)}, ${jK.toFixed(3)}) px/ms, at ${sK(pK)} ms`;
          WK === QK.g.VZ ? (RK.VZ++, KK.outlier(`spike put right: ${PK} -> turned (${vK(VK)}, ${vK(rK)})`)) : cK ? (RK.pastLimit++, KK.outlier(`kept past limit: ${PK}`)) : aK > 50 && (RK.longFrames++, KK.remote || KK.outlier(`long frame: ${PK}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = KK => {
          this.pointerType = KK.pointerType, this.pointerMoved = "pointermove" === KK.type
        }, this.onMouseMove = KK => {
          var wK;
          const iK = null !== document.pointerLockElement;
          if (QK.i.mouseMove(KK, iK), !this.topicOn) return;
          const pK = this.tally,
            {
              movementX: aK,
              movementY: AK
            } = KK;
          pK.events++, pK.pointers.set(this.pointerType, (null !== (wK = pK.pointers.get(this.pointerType)) && void 0 !== wK ? wK : 0) + 1);
          const XK = Math.max(Math.abs(aK), Math.abs(AK));
          pK.eventMax = Math.max(pK.eventMax, XK), XK > 0 && ("touch" !== this.pointerType || this.pointerMoved) && pK.pointerMoves++, XK >= 200 && (pK.bigEvents++, this.eventOutlier(`big mousemove (${aK}, ${AK}) at ${sK(KK.timeStamp)} ms, lock ${iK?"held":"free"}`))
        }, this.onLockChange = () => {
          const KK = document.pointerLockElement;
          KK ? QK.i.lockGained() : QK.i.change(QK.c.lockLost), this.topicOn && (0, aK.l)("look", `pointer lock ${KK?`gained (${KK.tagName.toLowerCase()})`:"lost"} at ${sK(performance.now())} ms`)
        }, this.onLockError = () => {
          QK.i.change(QK.c.lockError), this.topicOn && (0, aK.l)("look", `pointer lock request failed at ${sK(performance.now())} ms`)
        }, this.onVisibility = () => {
          QK.i.change("hidden" === document.visibilityState ? QK.c.hidden : QK.c.visible), this.topicOn && (0, aK.l)("look", `page ${document.visibilityState} at ${sK(performance.now())} ms`)
        }, this.onFocus = () => {
          QK.i.change(QK.c.focus)
        }, this.onBlur = () => {
          QK.i.change(QK.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const KK = this.tally;
          if (this.tally = new jK, !KK.moved()) return;
          if (this.remote && !KK.hasEvent()) {
            const wK = performance.now();
            if (!KK.unlooked() || wK - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = wK
          }
          const wK = KK.looked > 0 ? KK.dtSum / KK.looked : NaN,
            iK = [`${KK.frames} frames (${KK.looked} looked, ${KK.idle} idle${"wasm"===QK.i.client?`, ${KK.Rj} carried`:""})`, `dt avg ${sK(wK)} min ${sK(KK.dtMin)} max ${sK(KK.dtMax)}, ${KK.longFrames} long`, `${KK.events} mousemoves (max ${vK(KK.eventMax)} px, ${KK.bigEvents} big)`, `raw (${vK(KK.raw[0])}, ${vK(KK.raw[1])}) turned (${vK(KK.turned[0])}, ${vK(KK.turned[1])})`, `peak ${KK.peakRate.toFixed(2)} px/ms`, `put right ${KK.VZ}, past limit ${KK.pastLimit}, lock skips ${KK.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          KK.dropped > 0 && iK.push(`${KK.dropped} doubled spike copies dropped`), KK.cameraSets > 0 && iK.push(`${KK.cameraSets} camera sets`), KK.cameraSetsLost > 0 && iK.push(`${KK.cameraSetsLost} camera set records lost`), KK.lost > 0 && iK.push(`${KK.lost} records lost`), KK.suppressed > 0 && iK.push(`${KK.suppressed} outlier lines not shown`), (0, aK.l)("look", `1s: ${iK.join("; ")}`);
          const pK = [];
          KK.events > 0 && pK.push(`moves by pointer: ${Array.from(KK.pointers,(KK=>{let[wK,iK]=KK;return`${wK} ${iK}`})).join(", ")}`), "wasm" === QK.i.client && pK.push(`menu ${KK.menuFrames}, frozen ${KK.frozenFrames}, lockless ${KK.locklessFrames} frames`, `moves dropped: unpointed ${KK.unpointedDrops}, menu ${KK.menuDrops}, frozen ${KK.frozenDrops}`), pK.length > 0 && (!this.remote || KK.inputWorthLogging()) && (0, aK.l)("look", `1s input: ${pK.join("; ")}`)
        }
      }
      start(KK, wK) {
        if (QK.i.start(KK, null !== document.pointerLockElement), this.takes = wK, this.topicOn) {
          const {
            screen: wK
          } = window;
          (0, aK.l)("look", `start: ${KK} client, dpr ${window.devicePixelRatio}, screen ${wK.width}x${wK.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, WK.b)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const KK of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(KK, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, aK.h)("look", (() => QK.i.dumpText()))
        }
      }
      outlier(KK) {
        const wK = this.tally;
        wK.outliers >= 20 ? wK.suppressed++ : (wK.outliers++, (0, aK.l)("look", KK))
      }
      eventOutlier(KK) {
        const wK = this.tally;
        wK.eventLines >= 10 ? wK.suppressed++ : (wK.eventLines++, (0, aK.l)("look", KK))
      }
      takeRecords() {
        if (null === this.takes) return;
        const KK = this.takes.look();
        if (KK.length >= UK) {
          this.counted(QK.c.stepsLost, KK[0]), this.counted(QK.c.droppedCopies, KK[1]);
          for (let wK = UK; wK + QK.d <= KK.length; wK += QK.d) this.record(KK, wK)
        }
        const wK = this.takes.cameraSets();
        if (wK.length >= pK.s) {
          this.counted(QK.c.cameraSetsLost, wK[0]);
          for (let KK = pK.s; KK + pK.u <= wK.length; KK += pK.u) QK.i.cameraSet(wK, KK), this.topicOn && (this.tally.cameraSets++, this.outlier(rK(wK, KK)))
        }
      }
      counted(KK, wK) {
        if (0 === wK) return;
        if (QK.i.change(KK, wK), !this.topicOn) return;
        const iK = this.tally;
        KK === QK.c.droppedCopies ? iK.dropped += wK : KK === QK.c.stepsLost ? iK.lost += wK : iK.cameraSetsLost += wK
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let RK = null;

    function cK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return RK ??= new tK, RK.start(KK, wK), RK.record
    }

    function PK() {
      var KK;
      null === (KK = RK) || void 0 === KK || KK.endTake()
    }
    async function uK(KK) {
      var wK;
      null === (wK = RK) || void 0 === wK || wK.takeRecords();
      const {
        clientHintsRead: pK,
        debugDeviceLines: aK
      } = await iK.e(38).then((() => iK(14413)));
      await pK, QK.i.save({
        ...KK,
        device: aK()
      })
    }
  },
  8645: (KK, wK, iK) => {
    iK.d(wK, {
      $: () => dK,
      $b: () => BK,
      A: () => PK,
      Bb: () => OK,
      Cc: () => Kw,
      D: () => cK,
      Db: () => QK,
      Ec: () => ww,
      F: () => JK,
      Hb: () => hK,
      Hc: () => oK,
      Ib: () => HK,
      J: () => Vw,
      Jb: () => yK,
      Kc: () => FK,
      L: () => jK,
      Lc: () => Aw,
      Mb: () => SK,
      N: () => eK,
      Nc: () => aK,
      Ob: () => mK,
      Qc: () => Qw,
      R: () => Xw,
      Sb: () => zK,
      Tb: () => TK,
      Ub: () => aw,
      V: () => RK,
      X: () => fK,
      Yb: () => iw,
      ac: () => GK,
      cb: () => XK,
      dc: () => lK,
      e: () => LK,
      g: () => IK,
      gb: () => VK,
      hc: () => EK,
      i: () => qK,
      jb: () => pK,
      k: () => gK,
      lc: () => NK,
      mb: () => AK,
      nb: () => MK,
      o: () => uK,
      ob: () => Ww,
      oc: () => bK,
      p: () => YK,
      pc: () => xK,
      q: () => tK,
      qb: () => vK,
      s: () => DK,
      sc: () => ZK,
      tb: () => sK,
      u: () => CK,
      vb: () => UK,
      w: () => rw,
      wc: () => kK,
      xb: () => WK,
      xc: () => pw,
      yb: () => rK,
      zc: () => nK
    });
    const pK = 42,
      aK = 33.333333333333336,
      AK = {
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
      XK = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      VK = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      rK = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      QK = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      WK = {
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
      UK = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      vK = 22,
      sK = {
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
      jK = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      tK = {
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
      RK = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      cK = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      PK = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      uK = {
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
      YK = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      qK = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      gK = 16,
      IK = 524288,
      LK = 1048576,
      HK = 8,
      hK = 1,
      NK = {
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
      bK = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      CK = 6,
      DK = 1,
      JK = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      MK = {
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
      OK = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      dK = {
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
      fK = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      eK = 4,
      oK = 4,
      FK = 65535,
      ZK = {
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
      xK = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      yK = 88,
      zK = 0,
      SK = 24,
      mK = 48,
      TK = 80,
      GK = {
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
      EK = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      kK = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      lK = {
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
      nK = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      BK = 65535,
      Kw = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      ww = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      iw = 2,
      pw = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      aw = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Aw = {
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
      Xw = {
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
      Vw = {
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
      rw = 8,
      Qw = {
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
      Ww = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);