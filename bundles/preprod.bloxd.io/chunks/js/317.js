export const id = 317;
export const ids = [317];
export const modules = {
  41974: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      h: () => Hk,
      i: () => dk,
      k: () => Jk,
      n: () => pk
    });
    var Qk = Gk(749),
      hk = Gk(2316),
      ck = Gk(7791);
    class xk {
      constructor(kk, mk) {
        this.width = kk, this.capacity = mk, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * mk)
      }
      push(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gk = this.data,
          Qk = this.next * this.width;
        for (let hk = 0; hk < this.width; hk++) Gk[Qk + hk] = kk[mk + hk];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Gk = [],
          Qk = (this.next - this.size + this.capacity) % this.capacity;
        for (let hk = 0; hk < this.size; hk++) {
          const ck = (Qk + hk) % this.capacity * this.width;
          this.data[ck + kk] >= mk && Gk.push(Array.from(this.data.subarray(ck, ck + this.width)))
        }
        return Gk
      }
      lines() {
        return this.rows().map((kk => kk.join(",")))
      }
    }
    const Hk = 16,
      Jk = {
        idle: 0,
        Sj: 1,
        cmk: 2,
        xmk: 3,
        Je: 4
      },
      dk = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Zk = {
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
      jk = 12e3,
      Mk = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      nk = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      ek = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Xk = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Uk = ["nowMs", "change", "count"];

    function gk(kk) {
      return "js" === kk ? Zk.jsClient : Zk.wasmClient
    }
    class lk {
      constructor() {
        this.steps = new xk(Hk, jk), this.events = new xk(nk.length, jk), this.frames = new xk(ek.length, jk), this.cameraSets = new xk(ck.s, 256), this.changes = new xk(Uk.length, 256)
      }
    }
    const pk = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(nk.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(kk, mk) {
        this.startedClient = kk, this.startedAtMs = performance.now(), null !== this.rings ? this.change(gk(kk)) : mk && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Zk.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new lk, null !== this.startedClient && this.changeAt(this.startedAtMs, gk(this.startedClient), 1))
      }
      step(kk, mk) {
        var Gk;
        kk[mk + 6] !== Jk.Je && (null === (Gk = this.rings) || void 0 === Gk || Gk.steps.push(kk, mk))
      }
      cameraSet(kk, mk) {
        var Gk;
        null === (Gk = this.rings) || void 0 === Gk || Gk.cameraSets.push(kk, mk)
      }
      mouseMove(kk, mk) {
        const Gk = this.rings;
        if (null === Gk) return;
        const Qk = this.sample;
        Qk[0] = kk.timeStamp, Qk[1] = performance.now(), Qk[2] = kk.movementX, Qk[3] = kk.movementY, Qk[4] = mk ? 1 : 0, Gk.events.push(Qk)
      }
      frame(kk, mk, Gk, Qk) {
        const hk = this.rings;
        if (null === hk || Qk === dk.none) return;
        const ck = this.sample;
        ck[0] = performance.now(), ck[1] = kk, ck[2] = mk, ck[3] = Gk, ck[4] = Qk, hk.frames.push(ck)
      }
      change(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), kk, mk)
      }
      changeAt(kk, mk, Gk) {
        const Qk = this.rings;
        if (null === Qk) return;
        const hk = this.sample;
        hk[0] = kk, hk[1] = mk, hk[2] = Gk, Qk.changes.push(hk)
      }
      dumpText() {
        var kk, mk;
        const Gk = this.rings;
        return [`look records (${this.startedClient}): ${Mk.join(",")}`, ...null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${nk.join(",")}`, ...null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.events.lines()) && void 0 !== mk ? mk : []].join("\n")
      }
      toJson(kk, mk) {
        var Gk;
        const hk = kk - 6e4,
          ck = this.rings,
          xk = function(kk, mk) {
            var Gk;
            let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ck = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.rows(Qk, hk)) && void 0 !== Gk ? Gk : [];
            return {
              columns: mk,
              fromMs: 0 === ck.length ? null : ck[0][Qk],
              rows: ck
            }
          };
        return {
          version: Qk.c,
          client: null !== (Gk = this.startedClient) && void 0 !== Gk ? Gk : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: kk,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          he: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...mk,
          outcomes: Jk,
          frameKinds: dk,
          changes: Zk,
          lookSteps: xk(null === ck || void 0 === ck ? void 0 : ck.steps, Mk),
          mouseMoves: xk(null === ck || void 0 === ck ? void 0 : ck.events, nk, 1),
          frames: xk(null === ck || void 0 === ck ? void 0 : ck.frames, ek),
          cameraSets: xk(null === ck || void 0 === ck ? void 0 : ck.cameraSets, Xk),
          pageChanges: xk(null === ck || void 0 === ck ? void 0 : ck.changes, Uk)
        }
      }
      save(kk) {
        const mk = JSON.stringify(this.toJson(performance.now(), kk));
        (0, hk.c)(new Blob([mk], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41966: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      LOOK_DEBUG_HEADER: () => jk,
      endLookDebugTake: () => lk,
      noteLookDroppedCopy: () => pk,
      saveLookCapture: () => qk,
      startLookDebug: () => gk
    });
    var Qk = Gk(7791),
      hk = Gk(1612),
      ck = Gk(2542);
    const xk = new Map(Object.entries(Qk.w).map((kk => {
      let [mk, Gk] = kk;
      return [Gk, mk]
    })));

    function Hk(kk) {
      return (0, ck.s)(kk).toFixed(1)
    }

    function Jk(kk, mk) {
      return `camera set by ${xk.get(kk[mk+1])}: heading ${`${Hk(kk[mk+2])} -> ${Hk(kk[mk+4])}`} deg, pitch ${`${Hk(kk[mk+3])} -> ${Hk(kk[mk+5])}`} deg, at ${kk[mk].toFixed(1)} ms`
    }
    var dk = Gk(41974),
      Zk = Gk(1181);
    const jk = 2;

    function Mk(kk) {
      return Number.isFinite(kk) ? String(Math.round(10 * kk) / 10) : String(kk)
    }

    function nk(kk) {
      return Number.isFinite(kk) ? kk.toFixed(1) : String(kk)
    }
    class ek {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.cmk = 0, this.pastLimit = 0, this.lockSkips = 0, this.Je = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.cmk > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.cmk > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Xk {
      constructor() {
        var kk = this;
        this.topicOn = (0, hk.u)("look"), this.remote = (0, hk.v)(), this.tally = new ek, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(mk) {
          let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (dk.n.step(mk, Gk), !kk.topicOn) return;
          const Qk = mk[Gk],
            hk = mk[Gk + 1],
            ck = mk[Gk + 2],
            xk = mk[Gk + 3],
            Hk = mk[Gk + 4],
            Jk = mk[Gk + 5],
            Zk = mk[Gk + 6],
            jk = mk[Gk + 7],
            ek = mk[Gk + 8],
            Xk = mk[Gk + 9],
            Uk = kk.tally;
          switch (Uk.frames++, Uk.menuFrames += mk[Gk + 10], Uk.frozenFrames += mk[Gk + 11], Uk.locklessFrames += mk[Gk + 12], Uk.unpointedDrops += mk[Gk + 13], Uk.menuDrops += mk[Gk + 14], Uk.frozenDrops += mk[Gk + 15], Zk) {
            case dk.k.idle:
              return void Uk.idle++;
            case dk.k.Je:
              return void Uk.Je++;
            case dk.k.xmk:
              return Uk.lockSkips++, void(0 === ck && 0 === xk || kk.outlier(`lock skip dropped raw (${Mk(ck)}, ${Mk(xk)}) at ${nk(Qk)} ms`))
          }
          Uk.looked++, Number.isFinite(hk) && (Uk.dtMin = Math.min(Uk.dtMin, hk), Uk.dtMax = Math.max(Uk.dtMax, hk), Uk.dtSum += hk, hk > 0 && (Uk.peakRate = Math.max(Uk.peakRate, Math.hypot(Hk, Jk) / hk))), Uk.raw[0] += ck, Uk.raw[1] += xk, 0 === ck && 0 === xk || Uk.rawFrames++, Uk.turned[0] += Hk, Uk.turned[1] += Jk;
          const gk = Math.abs(ck) > Xk || Math.abs(xk) > Xk,
            lk = `raw (${Mk(ck)}, ${Mk(xk)}) over ${nk(hk)} ms, limit ${Mk(Xk)}, filter v (${jk.toFixed(3)}, ${ek.toFixed(3)}) px/ms, at ${nk(Qk)} ms`;
          Zk === dk.k.cmk ? (Uk.cmk++, kk.outlier(`spike put right: ${lk} -> turned (${Mk(Hk)}, ${Mk(Jk)})`)) : gk ? (Uk.pastLimit++, kk.outlier(`kept past limit: ${lk}`)) : hk > 50 && (Uk.longFrames++, kk.remote || kk.outlier(`long frame: ${lk}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = kk => {
          this.pointerType = kk.pointerType, this.pointerMoved = "pointermove" === kk.type
        }, this.onMouseMove = kk => {
          var mk;
          const Gk = null !== document.pointerLockElement;
          if (dk.n.mouseMove(kk, Gk), !this.topicOn) return;
          const Qk = this.tally,
            {
              movementX: hk,
              movementY: ck
            } = kk;
          Qk.events++, Qk.pointers.set(this.pointerType, (null !== (mk = Qk.pointers.get(this.pointerType)) && void 0 !== mk ? mk : 0) + 1);
          const xk = Math.max(Math.abs(hk), Math.abs(ck));
          Qk.eventMax = Math.max(Qk.eventMax, xk), xk > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Qk.pointerMoves++, xk >= 200 && (Qk.bigEvents++, this.eventOutlier(`big mousemove (${hk}, ${ck}) at ${nk(kk.timeStamp)} ms, lock ${Gk?"held":"free"}`))
        }, this.onLockChange = () => {
          const kk = document.pointerLockElement;
          kk ? dk.n.lockGained() : dk.n.change(dk.e.lockLost), this.topicOn && (0, hk.m)("look", `pointer lock ${kk?`gained (${kk.tagName.toLowerCase()})`:"lost"} at ${nk(performance.now())} ms`)
        }, this.onLockError = () => {
          dk.n.change(dk.e.lockError), this.topicOn && (0, hk.m)("look", `pointer lock request failed at ${nk(performance.now())} ms`)
        }, this.onVisibility = () => {
          dk.n.change("hidden" === document.visibilityState ? dk.e.hidden : dk.e.visible), this.topicOn && (0, hk.m)("look", `page ${document.visibilityState} at ${nk(performance.now())} ms`)
        }, this.onFocus = () => {
          dk.n.change(dk.e.focus)
        }, this.onBlur = () => {
          dk.n.change(dk.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const kk = this.tally;
          if (this.tally = new ek, !kk.moved()) return;
          if (this.remote && !kk.hasEvent()) {
            const mk = performance.now();
            if (!kk.unlooked() || mk - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = mk
          }
          const mk = kk.looked > 0 ? kk.dtSum / kk.looked : NaN,
            Gk = [`${kk.frames} frames (${kk.looked} looked, ${kk.idle} idle${"wasm"===dk.n.client?`, ${kk.Je} carried`:""})`, `dt avg ${nk(mk)} min ${nk(kk.dtMin)} max ${nk(kk.dtMax)}, ${kk.longFrames} long`, `${kk.events} mousemoves (max ${Mk(kk.eventMax)} px, ${kk.bigEvents} big)`, `raw (${Mk(kk.raw[0])}, ${Mk(kk.raw[1])}) turned (${Mk(kk.turned[0])}, ${Mk(kk.turned[1])})`, `peak ${kk.peakRate.toFixed(2)} px/ms`, `put right ${kk.cmk}, past limit ${kk.pastLimit}, lock skips ${kk.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          kk.dropped > 0 && Gk.push(`${kk.dropped} doubled spike copies dropped`), kk.cameraSets > 0 && Gk.push(`${kk.cameraSets} camera sets`), kk.cameraSetsLost > 0 && Gk.push(`${kk.cameraSetsLost} camera set records lost`), kk.lost > 0 && Gk.push(`${kk.lost} records lost`), kk.suppressed > 0 && Gk.push(`${kk.suppressed} outlier lines not shown`), (0, hk.m)("look", `1s: ${Gk.join("; ")}`);
          const Qk = [];
          kk.events > 0 && Qk.push(`moves by pointer: ${Array.from(kk.pointers,(kk=>{let[mk,Gk]=kk;return`${mk} ${Gk}`})).join(", ")}`), "wasm" === dk.n.client && Qk.push(`menu ${kk.menuFrames}, frozen ${kk.frozenFrames}, lockless ${kk.locklessFrames} frames`, `moves dropped: unpointed ${kk.unpointedDrops}, menu ${kk.menuDrops}, frozen ${kk.frozenDrops}`), Qk.length > 0 && (!this.remote || kk.inputWorthLogging()) && (0, hk.m)("look", `1s input: ${Qk.join("; ")}`)
        }
      }
      start(kk, mk) {
        if (dk.n.start(kk, null !== document.pointerLockElement), this.takes = mk, this.topicOn) {
          const {
            screen: mk
          } = window;
          (0, hk.m)("look", `start: ${kk} client, dpr ${window.devicePixelRatio}, screen ${mk.width}x${mk.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Zk.d)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const kk of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(kk, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, hk.j)("look", (() => dk.n.dumpText()))
        }
      }
      outlier(kk) {
        const mk = this.tally;
        mk.outliers >= 20 ? mk.suppressed++ : (mk.outliers++, (0, hk.m)("look", kk))
      }
      eventOutlier(kk) {
        const mk = this.tally;
        mk.eventLines >= 10 ? mk.suppressed++ : (mk.eventLines++, (0, hk.m)("look", kk))
      }
      takeRecords() {
        if (null === this.takes) return;
        const kk = this.takes.look();
        if (kk.length >= jk) {
          this.counted(dk.e.stepsLost, kk[0]), this.counted(dk.e.droppedCopies, kk[1]);
          for (let mk = jk; mk + dk.h <= kk.length; mk += dk.h) this.record(kk, mk)
        }
        const mk = this.takes.cameraSets();
        if (mk.length >= Qk.p) {
          this.counted(dk.e.cameraSetsLost, mk[0]);
          for (let kk = Qk.p; kk + Qk.s <= mk.length; kk += Qk.s) dk.n.cameraSet(mk, kk), this.topicOn && (this.tally.cameraSets++, this.outlier(Jk(mk, kk)))
        }
      }
      droppedCopy() {
        this.counted(dk.e.droppedCopies, 1)
      }
      counted(kk, mk) {
        if (0 === mk) return;
        if (dk.n.change(kk, mk), !this.topicOn) return;
        const Gk = this.tally;
        kk === dk.e.droppedCopies ? Gk.dropped += mk : kk === dk.e.stepsLost ? Gk.lost += mk : Gk.cameraSetsLost += mk
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Uk = null;

    function gk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Uk ??= new Xk, Uk.start(kk, mk), Uk.record
    }

    function lk() {
      var kk;
      null === (kk = Uk) || void 0 === kk || kk.endTake()
    }

    function pk() {
      var kk;
      null === (kk = Uk) || void 0 === kk || kk.droppedCopy()
    }
    async function qk(kk) {
      var mk;
      null === (mk = Uk) || void 0 === mk || mk.takeRecords();
      const {
        clientHintsRead: Qk,
        debugDeviceLines: hk
      } = await Gk.e(38).then((() => Gk(10458)));
      await Qk, dk.n.save({
        ...kk,
        device: hk()
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);