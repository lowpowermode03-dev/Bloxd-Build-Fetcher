export const id = 318;
export const ids = [318];
export const modules = {
  42084: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => li,
      h: () => Ii,
      k: () => Gi,
      l: () => di
    });
    var ei = Ui(467),
      Ri = Ui(2373),
      Wi = Ui(8128);
    class mi {
      constructor(ii, ui) {
        this.width = ii, this.capacity = ui, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ii * ui)
      }
      push(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ui = this.data,
          ei = this.next * this.width;
        for (let Ri = 0; Ri < this.width; Ri++) Ui[ei + Ri] = ii[ui + Ri];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ui = [],
          ei = (this.next - this.size + this.capacity) % this.capacity;
        for (let Ri = 0; Ri < this.size; Ri++) {
          const Wi = (ei + Ri) % this.capacity * this.width;
          this.data[Wi + ii] >= ui && Ui.push(Array.from(this.data.subarray(Wi, Wi + this.width)))
        }
        return Ui
      }
      lines() {
        return this.rows().map((ii => ii.join(",")))
      }
    }
    const li = 16,
      Gi = {
        idle: 0,
        OS: 1,
        Fii: 2,
        xii: 3,
        KD: 4
      },
      Ii = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      vi = {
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
      Si = 12e3,
      Pi = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Di = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Zi = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Xi = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Qi = ["nowMs", "change", "count"];

    function zi(ii) {
      return "js" === ii ? vi.jsClient : vi.wasmClient
    }
    class Yi {
      constructor() {
        this.steps = new mi(li, Si), this.events = new mi(Di.length, Si), this.frames = new mi(Zi.length, Si), this.cameraSets = new mi(Wi.q, 256), this.changes = new mi(Qi.length, 256)
      }
    }
    const di = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Di.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ii, ui) {
        this.startedClient = ii, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zi(ii)) : ui && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(vi.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Yi, null !== this.startedClient && this.changeAt(this.startedAtMs, zi(this.startedClient), 1))
      }
      step(ii, ui) {
        var Ui;
        ii[ui + 6] !== Gi.KD && (null === (Ui = this.rings) || void 0 === Ui || Ui.steps.push(ii, ui))
      }
      cameraSet(ii, ui) {
        var Ui;
        null === (Ui = this.rings) || void 0 === Ui || Ui.cameraSets.push(ii, ui)
      }
      mouseMove(ii, ui) {
        const Ui = this.rings;
        if (null === Ui) return;
        const ei = this.sample;
        ei[0] = ii.timeStamp, ei[1] = performance.now(), ei[2] = ii.movementX, ei[3] = ii.movementY, ei[4] = ui ? 1 : 0, Ui.events.push(ei)
      }
      frame(ii, ui, Ui, ei) {
        const Ri = this.rings;
        if (null === Ri || ei === Ii.none) return;
        const Wi = this.sample;
        Wi[0] = performance.now(), Wi[1] = ii, Wi[2] = ui, Wi[3] = Ui, Wi[4] = ei, Ri.frames.push(Wi)
      }
      change(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ii, ui)
      }
      changeAt(ii, ui, Ui) {
        const ei = this.rings;
        if (null === ei) return;
        const Ri = this.sample;
        Ri[0] = ii, Ri[1] = ui, Ri[2] = Ui, ei.changes.push(Ri)
      }
      dumpText() {
        var ii, ui;
        const Ui = this.rings;
        return [`look records (${this.startedClient}): ${Pi.join(",")}`, ...null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.steps.lines()) && void 0 !== ii ? ii : [], `mousemove events: ${Di.join(",")}`, ...null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.events.lines()) && void 0 !== ui ? ui : []].join("\n")
      }
      toJson(ii, ui) {
        var Ui;
        const Ri = ii - 6e4,
          Wi = this.rings,
          mi = function(ii, ui) {
            var Ui;
            let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Wi = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.rows(ei, Ri)) && void 0 !== Ui ? Ui : [];
            return {
              columns: ui,
              fromMs: 0 === Wi.length ? null : Wi[0][ei],
              rows: Wi
            }
          };
        return {
          version: ei.b,
          client: null !== (Ui = this.startedClient) && void 0 !== Ui ? Ui : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ii,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ED: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ui,
          outcomes: Gi,
          frameKinds: Ii,
          changes: vi,
          lookSteps: mi(null === Wi || void 0 === Wi ? void 0 : Wi.steps, Pi),
          mouseMoves: mi(null === Wi || void 0 === Wi ? void 0 : Wi.events, Di, 1),
          frames: mi(null === Wi || void 0 === Wi ? void 0 : Wi.frames, Zi),
          cameraSets: mi(null === Wi || void 0 === Wi ? void 0 : Wi.cameraSets, Xi),
          pageChanges: mi(null === Wi || void 0 === Wi ? void 0 : Wi.changes, Qi)
        }
      }
      save(ii) {
        const ui = JSON.stringify(this.toJson(performance.now(), ii));
        (0, Ri.c)(new Blob([ui], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42076: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      LOOK_DEBUG_HEADER: () => Si,
      endLookDebugTake: () => Yi,
      saveLookCapture: () => di,
      startLookDebug: () => zi
    });
    var ei = Ui(8128),
      Ri = Ui(1653),
      Wi = Ui(2573);
    const mi = new Map(Object.entries(ei.x).map((ii => {
      let [ui, Ui] = ii;
      return [Ui, ui]
    })));

    function li(ii) {
      return (0, Wi.u)(ii).toFixed(1)
    }

    function Gi(ii, ui) {
      return `camera set by ${mi.get(ii[ui+1])}: heading ${`${li(ii[ui+2])} -> ${li(ii[ui+4])}`} deg, pitch ${`${li(ii[ui+3])} -> ${li(ii[ui+5])}`} deg, at ${ii[ui].toFixed(1)} ms`
    }
    var Ii = Ui(42084),
      vi = Ui(1202);
    const Si = 2;

    function Pi(ii) {
      return Number.isFinite(ii) ? String(Math.round(10 * ii) / 10) : String(ii)
    }

    function Di(ii) {
      return Number.isFinite(ii) ? ii.toFixed(1) : String(ii)
    }
    class Zi {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.Fii = 0, this.pastLimit = 0, this.lockSkips = 0, this.KD = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Fii > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.Fii > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Xi {
      constructor() {
        var ii = this;
        this.topicOn = (0, Ri.q)("look"), this.remote = (0, Ri.u)(), this.tally = new Zi, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ui) {
          let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Ii.l.step(ui, Ui), !ii.topicOn) return;
          const ei = ui[Ui],
            Ri = ui[Ui + 1],
            Wi = ui[Ui + 2],
            mi = ui[Ui + 3],
            li = ui[Ui + 4],
            Gi = ui[Ui + 5],
            vi = ui[Ui + 6],
            Si = ui[Ui + 7],
            Zi = ui[Ui + 8],
            Xi = ui[Ui + 9],
            Qi = ii.tally;
          switch (Qi.frames++, Qi.menuFrames += ui[Ui + 10], Qi.frozenFrames += ui[Ui + 11], Qi.locklessFrames += ui[Ui + 12], Qi.unpointedDrops += ui[Ui + 13], Qi.menuDrops += ui[Ui + 14], Qi.frozenDrops += ui[Ui + 15], vi) {
            case Ii.k.idle:
              return void Qi.idle++;
            case Ii.k.KD:
              return void Qi.KD++;
            case Ii.k.xii:
              return Qi.lockSkips++, void(0 === Wi && 0 === mi || ii.outlier(`lock skip dropped raw (${Pi(Wi)}, ${Pi(mi)}) at ${Di(ei)} ms`))
          }
          Qi.looked++, Number.isFinite(Ri) && (Qi.dtMin = Math.min(Qi.dtMin, Ri), Qi.dtMax = Math.max(Qi.dtMax, Ri), Qi.dtSum += Ri, Ri > 0 && (Qi.peakRate = Math.max(Qi.peakRate, Math.hypot(li, Gi) / Ri))), Qi.raw[0] += Wi, Qi.raw[1] += mi, 0 === Wi && 0 === mi || Qi.rawFrames++, Qi.turned[0] += li, Qi.turned[1] += Gi;
          const zi = Math.abs(Wi) > Xi || Math.abs(mi) > Xi,
            Yi = `raw (${Pi(Wi)}, ${Pi(mi)}) over ${Di(Ri)} ms, limit ${Pi(Xi)}, filter v (${Si.toFixed(3)}, ${Zi.toFixed(3)}) px/ms, at ${Di(ei)} ms`;
          vi === Ii.k.Fii ? (Qi.Fii++, ii.outlier(`spike put right: ${Yi} -> turned (${Pi(li)}, ${Pi(Gi)})`)) : zi ? (Qi.pastLimit++, ii.outlier(`kept past limit: ${Yi}`)) : Ri > 50 && (Qi.longFrames++, ii.remote || ii.outlier(`long frame: ${Yi}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ii => {
          this.pointerType = ii.pointerType, this.pointerMoved = "pointermove" === ii.type
        }, this.onMouseMove = ii => {
          var ui;
          const Ui = null !== document.pointerLockElement;
          if (Ii.l.mouseMove(ii, Ui), !this.topicOn) return;
          const ei = this.tally,
            {
              movementX: Ri,
              movementY: Wi
            } = ii;
          ei.events++, ei.pointers.set(this.pointerType, (null !== (ui = ei.pointers.get(this.pointerType)) && void 0 !== ui ? ui : 0) + 1);
          const mi = Math.max(Math.abs(Ri), Math.abs(Wi));
          ei.eventMax = Math.max(ei.eventMax, mi), mi > 0 && ("touch" !== this.pointerType || this.pointerMoved) && ei.pointerMoves++, mi >= 200 && (ei.bigEvents++, this.eventOutlier(`big mousemove (${Ri}, ${Wi}) at ${Di(ii.timeStamp)} ms, lock ${Ui?"held":"free"}`))
        }, this.onLockChange = () => {
          const ii = document.pointerLockElement;
          ii ? Ii.l.lockGained() : Ii.l.change(Ii.b.lockLost), this.topicOn && (0, Ri.m)("look", `pointer lock ${ii?`gained (${ii.tagName.toLowerCase()})`:"lost"} at ${Di(performance.now())} ms`)
        }, this.onLockError = () => {
          Ii.l.change(Ii.b.lockError), this.topicOn && (0, Ri.m)("look", `pointer lock request failed at ${Di(performance.now())} ms`)
        }, this.onVisibility = () => {
          Ii.l.change("hidden" === document.visibilityState ? Ii.b.hidden : Ii.b.visible), this.topicOn && (0, Ri.m)("look", `page ${document.visibilityState} at ${Di(performance.now())} ms`)
        }, this.onFocus = () => {
          Ii.l.change(Ii.b.focus)
        }, this.onBlur = () => {
          Ii.l.change(Ii.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ii = this.tally;
          if (this.tally = new Zi, !ii.moved()) return;
          if (this.remote && !ii.hasEvent()) {
            const ui = performance.now();
            if (!ii.unlooked() || ui - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ui
          }
          const ui = ii.looked > 0 ? ii.dtSum / ii.looked : NaN,
            Ui = [`${ii.frames} frames (${ii.looked} looked, ${ii.idle} idle${"wasm"===Ii.l.client?`, ${ii.KD} carried`:""})`, `dt avg ${Di(ui)} min ${Di(ii.dtMin)} max ${Di(ii.dtMax)}, ${ii.longFrames} long`, `${ii.events} mousemoves (max ${Pi(ii.eventMax)} px, ${ii.bigEvents} big)`, `raw (${Pi(ii.raw[0])}, ${Pi(ii.raw[1])}) turned (${Pi(ii.turned[0])}, ${Pi(ii.turned[1])})`, `peak ${ii.peakRate.toFixed(2)} px/ms`, `put right ${ii.Fii}, past limit ${ii.pastLimit}, lock skips ${ii.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ii.dropped > 0 && Ui.push(`${ii.dropped} doubled spike copies dropped`), ii.cameraSets > 0 && Ui.push(`${ii.cameraSets} camera sets`), ii.cameraSetsLost > 0 && Ui.push(`${ii.cameraSetsLost} camera set records lost`), ii.lost > 0 && Ui.push(`${ii.lost} records lost`), ii.suppressed > 0 && Ui.push(`${ii.suppressed} outlier lines not shown`), (0, Ri.m)("look", `1s: ${Ui.join("; ")}`);
          const ei = [];
          ii.events > 0 && ei.push(`moves by pointer: ${Array.from(ii.pointers,(ii=>{let[ui,Ui]=ii;return`${ui} ${Ui}`})).join(", ")}`), "wasm" === Ii.l.client && ei.push(`menu ${ii.menuFrames}, frozen ${ii.frozenFrames}, lockless ${ii.locklessFrames} frames`, `moves dropped: unpointed ${ii.unpointedDrops}, menu ${ii.menuDrops}, frozen ${ii.frozenDrops}`), ei.length > 0 && (!this.remote || ii.inputWorthLogging()) && (0, Ri.m)("look", `1s input: ${ei.join("; ")}`)
        }
      }
      start(ii, ui) {
        if (Ii.l.start(ii, null !== document.pointerLockElement), this.takes = ui, this.topicOn) {
          const {
            screen: ui
          } = window;
          (0, Ri.m)("look", `start: ${ii} client, dpr ${window.devicePixelRatio}, screen ${ui.width}x${ui.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, vi.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ii of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ii, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Ri.l)("look", (() => Ii.l.dumpText()))
        }
      }
      outlier(ii) {
        const ui = this.tally;
        ui.outliers >= 20 ? ui.suppressed++ : (ui.outliers++, (0, Ri.m)("look", ii))
      }
      eventOutlier(ii) {
        const ui = this.tally;
        ui.eventLines >= 10 ? ui.suppressed++ : (ui.eventLines++, (0, Ri.m)("look", ii))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ii = this.takes.look();
        if (ii.length >= Si) {
          this.counted(Ii.b.stepsLost, ii[0]), this.counted(Ii.b.droppedCopies, ii[1]);
          for (let ui = Si; ui + Ii.e <= ii.length; ui += Ii.e) this.record(ii, ui)
        }
        const ui = this.takes.cameraSets();
        if (ui.length >= ei.p) {
          this.counted(Ii.b.cameraSetsLost, ui[0]);
          for (let ii = ei.p; ii + ei.q <= ui.length; ii += ei.q) Ii.l.cameraSet(ui, ii), this.topicOn && (this.tally.cameraSets++, this.outlier(Gi(ui, ii)))
        }
      }
      counted(ii, ui) {
        if (0 === ui) return;
        if (Ii.l.change(ii, ui), !this.topicOn) return;
        const Ui = this.tally;
        ii === Ii.b.droppedCopies ? Ui.dropped += ui : ii === Ii.b.stepsLost ? Ui.lost += ui : Ui.cameraSetsLost += ui
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Qi = null;

    function zi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Qi ??= new Xi, Qi.start(ii, ui), Qi.record
    }

    function Yi() {
      var ii;
      null === (ii = Qi) || void 0 === ii || ii.endTake()
    }
    async function di(ii) {
      var ui;
      null === (ui = Qi) || void 0 === ui || ui.takeRecords();
      const {
        clientHintsRead: ei,
        debugDeviceLines: Ri
      } = await Ui.e(38).then((() => Ui(10739)));
      await ei, Ii.l.save({
        ...ii,
        device: Ri()
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);