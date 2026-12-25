export const id = 318;
export const ids = [318];
export const modules = {
  42171: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => dt,
      f: () => Lt,
      i: () => Dt,
      j: () => Yt,
      k: () => Zt
    });
    var kt = Bt(469),
      St = Bt(2329),
      Nt = Bt(8095);
    class gt {
      constructor(tt, rt) {
        this.width = tt, this.capacity = rt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * rt)
      }
      push(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bt = this.data,
          kt = this.next * this.width;
        for (let St = 0; St < this.width; St++) Bt[kt + St] = tt[rt + St];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Bt = [],
          kt = (this.next - this.size + this.capacity) % this.capacity;
        for (let St = 0; St < this.size; St++) {
          const Nt = (kt + St) % this.capacity * this.width;
          this.data[Nt + tt] >= rt && Bt.push(Array.from(this.data.subarray(Nt, Nt + this.width)))
        }
        return Bt
      }
      lines() {
        return this.rows().map((tt => tt.join(",")))
      }
    }
    const Lt = 16,
      Yt = {
        idle: 0,
        Vx: 1,
        ott: 2,
        ett: 3,
        kM: 4
      },
      Dt = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      dt = {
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
      xt = 12e3,
      nt = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ut = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Mt = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      it = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Wt = ["nowMs", "change", "count"];

    function ft(tt) {
      return "js" === tt ? dt.jsClient : dt.wasmClient
    }
    class Kt {
      constructor() {
        this.steps = new gt(Lt, xt), this.events = new gt(Ut.length, xt), this.frames = new gt(Mt.length, xt), this.cameraSets = new gt(Nt.s, 256), this.changes = new gt(Wt.length, 256)
      }
    }
    const Zt = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ut.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(tt, rt) {
        this.startedClient = tt, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ft(tt)) : rt && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(dt.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Kt, null !== this.startedClient && this.changeAt(this.startedAtMs, ft(this.startedClient), 1))
      }
      step(tt, rt) {
        var Bt;
        tt[rt + 6] !== Yt.kM && (null === (Bt = this.rings) || void 0 === Bt || Bt.steps.push(tt, rt))
      }
      cameraSet(tt, rt) {
        var Bt;
        null === (Bt = this.rings) || void 0 === Bt || Bt.cameraSets.push(tt, rt)
      }
      mouseMove(tt, rt) {
        const Bt = this.rings;
        if (null === Bt) return;
        const kt = this.sample;
        kt[0] = tt.timeStamp, kt[1] = performance.now(), kt[2] = tt.movementX, kt[3] = tt.movementY, kt[4] = rt ? 1 : 0, Bt.events.push(kt)
      }
      frame(tt, rt, Bt, kt) {
        const St = this.rings;
        if (null === St || kt === Dt.none) return;
        const Nt = this.sample;
        Nt[0] = performance.now(), Nt[1] = tt, Nt[2] = rt, Nt[3] = Bt, Nt[4] = kt, St.frames.push(Nt)
      }
      change(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), tt, rt)
      }
      changeAt(tt, rt, Bt) {
        const kt = this.rings;
        if (null === kt) return;
        const St = this.sample;
        St[0] = tt, St[1] = rt, St[2] = Bt, kt.changes.push(St)
      }
      dumpText() {
        var tt, rt;
        const Bt = this.rings;
        return [`look records (${this.startedClient}): ${nt.join(",")}`, ...null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ut.join(",")}`, ...null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.events.lines()) && void 0 !== rt ? rt : []].join("\n")
      }
      toJson(tt, rt) {
        var Bt;
        const St = tt - 6e4,
          Nt = this.rings,
          gt = function(tt, rt) {
            var Bt;
            let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Nt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.rows(kt, St)) && void 0 !== Bt ? Bt : [];
            return {
              columns: rt,
              fromMs: 0 === Nt.length ? null : Nt[0][kt],
              rows: Nt
            }
          };
        return {
          version: kt.d,
          client: null !== (Bt = this.startedClient) && void 0 !== Bt ? Bt : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: tt,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          IU: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...rt,
          outcomes: Yt,
          frameKinds: Dt,
          changes: dt,
          lookSteps: gt(null === Nt || void 0 === Nt ? void 0 : Nt.steps, nt),
          mouseMoves: gt(null === Nt || void 0 === Nt ? void 0 : Nt.events, Ut, 1),
          frames: gt(null === Nt || void 0 === Nt ? void 0 : Nt.frames, Mt),
          cameraSets: gt(null === Nt || void 0 === Nt ? void 0 : Nt.cameraSets, it),
          pageChanges: gt(null === Nt || void 0 === Nt ? void 0 : Nt.changes, Wt)
        }
      }
      save(tt) {
        const rt = JSON.stringify(this.toJson(performance.now(), tt));
        (0, St.d)(new Blob([rt], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42163: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      LOOK_DEBUG_HEADER: () => xt,
      endLookDebugTake: () => Kt,
      saveLookCapture: () => Zt,
      startLookDebug: () => ft
    });
    var kt = Bt(8095),
      St = Bt(1652),
      Nt = Bt(2525);
    const gt = new Map(Object.entries(kt.A).map((tt => {
      let [rt, Bt] = tt;
      return [Bt, rt]
    })));

    function Lt(tt) {
      return (0, Nt.v)(tt).toFixed(1)
    }

    function Yt(tt, rt) {
      return `camera set by ${gt.get(tt[rt+1])}: heading ${`${Lt(tt[rt+2])} -> ${Lt(tt[rt+4])}`} deg, pitch ${`${Lt(tt[rt+3])} -> ${Lt(tt[rt+5])}`} deg, at ${tt[rt].toFixed(1)} ms`
    }
    var Dt = Bt(42171),
      dt = Bt(1198);
    const xt = 2;

    function nt(tt) {
      return Number.isFinite(tt) ? String(Math.round(10 * tt) / 10) : String(tt)
    }

    function Ut(tt) {
      return Number.isFinite(tt) ? tt.toFixed(1) : String(tt)
    }
    class Mt {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.ott = 0, this.pastLimit = 0, this.lockSkips = 0, this.kM = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.ott > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.ott > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class it {
      constructor() {
        var tt = this;
        this.topicOn = (0, St.p)("look"), this.remote = (0, St.q)(), this.tally = new Mt, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(rt) {
          let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Dt.k.step(rt, Bt), !tt.topicOn) return;
          const kt = rt[Bt],
            St = rt[Bt + 1],
            Nt = rt[Bt + 2],
            gt = rt[Bt + 3],
            Lt = rt[Bt + 4],
            Yt = rt[Bt + 5],
            dt = rt[Bt + 6],
            xt = rt[Bt + 7],
            Mt = rt[Bt + 8],
            it = rt[Bt + 9],
            Wt = tt.tally;
          switch (Wt.frames++, Wt.menuFrames += rt[Bt + 10], Wt.frozenFrames += rt[Bt + 11], Wt.locklessFrames += rt[Bt + 12], Wt.unpointedDrops += rt[Bt + 13], Wt.menuDrops += rt[Bt + 14], Wt.frozenDrops += rt[Bt + 15], dt) {
            case Dt.j.idle:
              return void Wt.idle++;
            case Dt.j.kM:
              return void Wt.kM++;
            case Dt.j.ett:
              return Wt.lockSkips++, void(0 === Nt && 0 === gt || tt.outlier(`lock skip dropped raw (${nt(Nt)}, ${nt(gt)}) at ${Ut(kt)} ms`))
          }
          Wt.looked++, Number.isFinite(St) && (Wt.dtMin = Math.min(Wt.dtMin, St), Wt.dtMax = Math.max(Wt.dtMax, St), Wt.dtSum += St, St > 0 && (Wt.peakRate = Math.max(Wt.peakRate, Math.hypot(Lt, Yt) / St))), Wt.raw[0] += Nt, Wt.raw[1] += gt, 0 === Nt && 0 === gt || Wt.rawFrames++, Wt.turned[0] += Lt, Wt.turned[1] += Yt;
          const ft = Math.abs(Nt) > it || Math.abs(gt) > it,
            Kt = `raw (${nt(Nt)}, ${nt(gt)}) over ${Ut(St)} ms, limit ${nt(it)}, filter v (${xt.toFixed(3)}, ${Mt.toFixed(3)}) px/ms, at ${Ut(kt)} ms`;
          dt === Dt.j.ott ? (Wt.ott++, tt.outlier(`spike put right: ${Kt} -> turned (${nt(Lt)}, ${nt(Yt)})`)) : ft ? (Wt.pastLimit++, tt.outlier(`kept past limit: ${Kt}`)) : St > 50 && (Wt.longFrames++, tt.remote || tt.outlier(`long frame: ${Kt}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = tt => {
          this.pointerType = tt.pointerType, this.pointerMoved = "pointermove" === tt.type
        }, this.onMouseMove = tt => {
          var rt;
          const Bt = null !== document.pointerLockElement;
          if (Dt.k.mouseMove(tt, Bt), !this.topicOn) return;
          const kt = this.tally,
            {
              movementX: St,
              movementY: Nt
            } = tt;
          kt.events++, kt.pointers.set(this.pointerType, (null !== (rt = kt.pointers.get(this.pointerType)) && void 0 !== rt ? rt : 0) + 1);
          const gt = Math.max(Math.abs(St), Math.abs(Nt));
          kt.eventMax = Math.max(kt.eventMax, gt), gt > 0 && ("touch" !== this.pointerType || this.pointerMoved) && kt.pointerMoves++, gt >= 200 && (kt.bigEvents++, this.eventOutlier(`big mousemove (${St}, ${Nt}) at ${Ut(tt.timeStamp)} ms, lock ${Bt?"held":"free"}`))
        }, this.onLockChange = () => {
          const tt = document.pointerLockElement;
          tt ? Dt.k.lockGained() : Dt.k.change(Dt.d.lockLost), this.topicOn && (0, St.l)("look", `pointer lock ${tt?`gained (${tt.tagName.toLowerCase()})`:"lost"} at ${Ut(performance.now())} ms`)
        }, this.onLockError = () => {
          Dt.k.change(Dt.d.lockError), this.topicOn && (0, St.l)("look", `pointer lock request failed at ${Ut(performance.now())} ms`)
        }, this.onVisibility = () => {
          Dt.k.change("hidden" === document.visibilityState ? Dt.d.hidden : Dt.d.visible), this.topicOn && (0, St.l)("look", `page ${document.visibilityState} at ${Ut(performance.now())} ms`)
        }, this.onFocus = () => {
          Dt.k.change(Dt.d.focus)
        }, this.onBlur = () => {
          Dt.k.change(Dt.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const tt = this.tally;
          if (this.tally = new Mt, !tt.moved()) return;
          if (this.remote && !tt.hasEvent()) {
            const rt = performance.now();
            if (!tt.unlooked() || rt - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = rt
          }
          const rt = tt.looked > 0 ? tt.dtSum / tt.looked : NaN,
            Bt = [`${tt.frames} frames (${tt.looked} looked, ${tt.idle} idle${"wasm"===Dt.k.client?`, ${tt.kM} carried`:""})`, `dt avg ${Ut(rt)} min ${Ut(tt.dtMin)} max ${Ut(tt.dtMax)}, ${tt.longFrames} long`, `${tt.events} mousemoves (max ${nt(tt.eventMax)} px, ${tt.bigEvents} big)`, `raw (${nt(tt.raw[0])}, ${nt(tt.raw[1])}) turned (${nt(tt.turned[0])}, ${nt(tt.turned[1])})`, `peak ${tt.peakRate.toFixed(2)} px/ms`, `put right ${tt.ott}, past limit ${tt.pastLimit}, lock skips ${tt.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          tt.dropped > 0 && Bt.push(`${tt.dropped} doubled spike copies dropped`), tt.cameraSets > 0 && Bt.push(`${tt.cameraSets} camera sets`), tt.cameraSetsLost > 0 && Bt.push(`${tt.cameraSetsLost} camera set records lost`), tt.lost > 0 && Bt.push(`${tt.lost} records lost`), tt.suppressed > 0 && Bt.push(`${tt.suppressed} outlier lines not shown`), (0, St.l)("look", `1s: ${Bt.join("; ")}`);
          const kt = [];
          tt.events > 0 && kt.push(`moves by pointer: ${Array.from(tt.pointers,(tt=>{let[rt,Bt]=tt;return`${rt} ${Bt}`})).join(", ")}`), "wasm" === Dt.k.client && kt.push(`menu ${tt.menuFrames}, frozen ${tt.frozenFrames}, lockless ${tt.locklessFrames} frames`, `moves dropped: unpointed ${tt.unpointedDrops}, menu ${tt.menuDrops}, frozen ${tt.frozenDrops}`), kt.length > 0 && (!this.remote || tt.inputWorthLogging()) && (0, St.l)("look", `1s input: ${kt.join("; ")}`)
        }
      }
      start(tt, rt) {
        if (Dt.k.start(tt, null !== document.pointerLockElement), this.takes = rt, this.topicOn) {
          const {
            screen: rt
          } = window;
          (0, St.l)("look", `start: ${tt} client, dpr ${window.devicePixelRatio}, screen ${rt.width}x${rt.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, dt.b)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const tt of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(tt, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, St.i)("look", (() => Dt.k.dumpText()))
        }
      }
      outlier(tt) {
        const rt = this.tally;
        rt.outliers >= 20 ? rt.suppressed++ : (rt.outliers++, (0, St.l)("look", tt))
      }
      eventOutlier(tt) {
        const rt = this.tally;
        rt.eventLines >= 10 ? rt.suppressed++ : (rt.eventLines++, (0, St.l)("look", tt))
      }
      takeRecords() {
        if (null === this.takes) return;
        const tt = this.takes.look();
        if (tt.length >= xt) {
          this.counted(Dt.d.stepsLost, tt[0]), this.counted(Dt.d.droppedCopies, tt[1]);
          for (let rt = xt; rt + Dt.f <= tt.length; rt += Dt.f) this.record(tt, rt)
        }
        const rt = this.takes.cameraSets();
        if (rt.length >= kt.q) {
          this.counted(Dt.d.cameraSetsLost, rt[0]);
          for (let tt = kt.q; tt + kt.s <= rt.length; tt += kt.s) Dt.k.cameraSet(rt, tt), this.topicOn && (this.tally.cameraSets++, this.outlier(Yt(rt, tt)))
        }
      }
      counted(tt, rt) {
        if (0 === rt) return;
        if (Dt.k.change(tt, rt), !this.topicOn) return;
        const Bt = this.tally;
        tt === Dt.d.droppedCopies ? Bt.dropped += rt : tt === Dt.d.stepsLost ? Bt.lost += rt : Bt.cameraSetsLost += rt
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Wt = null;

    function ft(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Wt ??= new it, Wt.start(tt, rt), Wt.record
    }

    function Kt() {
      var tt;
      null === (tt = Wt) || void 0 === tt || tt.endTake()
    }
    async function Zt(tt) {
      var rt;
      null === (rt = Wt) || void 0 === rt || rt.takeRecords();
      const {
        clientHintsRead: kt,
        debugDeviceLines: St
      } = await Bt.e(38).then((() => Bt(10725)));
      await kt, Dt.k.save({
        ...tt,
        device: St()
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);