export const id = 287;
export const ids = [287];
export const modules = {
  39210: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      h: () => Ri,
      i: () => ei
    });
    const ei = 64,
      Ri = 1e6;
    class Wi {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(ii, ui) {
        const Ui = ii - this.timedTotal >>> 0,
          Wi = ui - this.usTotal >>> 0,
          mi = this.primed;
        return this.timedTotal = ii, this.usTotal = ui, this.primed = !0, !(!mi || Ui > ei || Wi > Ui * Ri) && (this.timed = Ui, this.us = Wi, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39203: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Nu,
      h: () => mU,
      l: () => gU,
      o: () => hU,
      s: () => kU,
      w: () => rU,
      y: () => qU,
      B: () => nU,
      C: () => uU,
      D: () => RU,
      F: () => WU,
      G: () => GU,
      J: () => jU,
      M: () => lU
    });
    var ei = Ui(966),
      Ri = Ui(22),
      Wi = Ui(121),
      mi = Ui(2190),
      li = Ui(7243),
      Gi = Ui(6343),
      Ii = Ui(6351),
      vi = Ui(6327),
      Si = Ui(6323),
      Pi = Ui(6337);
    new Map, new Set;
    Ui(6890);
    let Di = null;

    function Zi() {
      return null !== Di && !(0, Wi.isMobile)()
    }
    var Xi = Ui(6357),
      Qi = Ui(6366),
      zi = Ui(45);
    class Yi {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(ii, ui, Ui) {
        this.windows += ui, this.fpsSum += ii * ui, this.minFps = Math.min(this.minFps, ii), this.masked ||= Ui.masked, Ui.masked || (this.clean += ui, this.cleanFpsSum += ii * ui, this.cleanMinFps = Math.min(this.cleanMinFps, ii)), this.held += Ui.held, this.mainMs += Ui.mainMs, this.mainSpanMs += Ui.mainSpanMs, Ui.masked || (this.gpuTimed += Ui.gpuTimed, this.gpuUs += Ui.gpuUs, this.cleanMainMs += Ui.mainMs, this.cleanMainSpanMs += Ui.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(ii) {
        return this.gpuTimed >= Ii.e.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * ii * 100) / 100 : null
      }
      cause(ii) {
        const [ui, Ui] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(ii),
          gpuTimed: this.gpuTimed,
          mainShare: Ui > 0 ? Math.round(100 * Math.min(1, ui / Ui)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: di,
      target: si,
      stepDown: Oi,
      stepUp: ti,
      noGain: Ti,
      probe: qi,
      gpuBoundStep: gi
    } = Ii.e, ri = 1e3 / 60 * 1.08, ki = 1e3 / 55, ji = 1e3 / 45, ni = 1e3 / 30 * .92, Vi = 1e3 / 30 * 1.08;
    class Hi {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ii, ui) {
        const Ui = ii - this.lastMs;
        this.lastMs = ii;
        const ei = function(ii) {
          if (ii <= 0 || ii > 100) return -1;
          if (ii <= ri) return 0;
          if (ii >= ki && ii <= ji) return 1;
          return ii >= ni && ii <= Vi ? 2 : -1
        }(Ui);
        0 === ei && 2 === this.runBand && ui && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), ei !== this.runBand && (this.runBand = ei, this.runLength = 0), ei < 0 || ++this.runLength < 3 || (0 === ei ? this.votes60++ : 1 === ei ? (this.votesMid++, this.sumMidMs += Ui) : (this.votes30++, ui && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Ei(ii, ui, Ui) {
      const {
        fast: ei,
        masked: Ri,
        longFrame: Wi,
        paced: mi
      } = ii;
      return !Wi && (ei && !mi || ui) ? Ri && !Ui ? "hold" : "rise" : Ri ? ii.dropping ? "break" : "hold" : (Wi ? ei || ui : ei && !Ui) ? "hold" : "break"
    }
    const fi = di.windowMs,
      Ni = di.settleMs,
      yi = di.graceMs,
      Ki = di.minIntervals,
      ci = 1e3 * Ki / fi,
      oi = Math.floor(1e4 / fi),
      Fi = Ti.backoffMs,
      xi = Ti.maxMs;

    function ai(ii, ui) {
      return ui > 0 ? Math.round(ii / ui * 1e3) / 1e3 : 0
    }
    class Ai {
      constructor(ii, ui) {
        let {
          lowest: Ui,
          startStep: ei = 0,
          noGain: Ri = null,
          storesNoGain: Wi = !0,
          upWait: mi = null,
          probeShare: li = 0,
          fpsCap: Gi = null,
          gpuBoundRung: Ii = null,
          gpuBoundOnly: vi = !1,
          causeStep: Si = null
        } = ui;
        this.hooks = ii, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new Yi, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(qi.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Hi, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new Yi, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.gpuBoundRung = null !== Ii && void 0 !== Ii ? Ii : -1, this.gpuBoundOnly = vi, this.causeStep = null !== Si && void 0 !== Si ? Si : -1, this.maxFps = Math.min(si.maxFps, null !== Gi && void 0 !== Gi ? Gi : si.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Ui, this.probeShare = li, this.step = Math.min(ei, Ui), this.storesNoGain = Wi, this.noGain = Wi ? Ri : null, this.climbing = this.step > 0;
        const Pi = Ui + 1;
        this.downUntilMs = new Array(Pi).fill(0), this.downBackoffMs = new Array(Pi).fill(0), this.noGainFps = new Array(Pi).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(Pi).fill(0), this.lenientUpFps = new Array(Pi).fill(0), this.lenientUpAtMs = new Array(Pi).fill(0), this.upFailures = new Array(Pi).fill(0), this.upUntilMs = new Array(Pi).fill(0), this.probeFailures = new Array(Pi).fill(0), this.probeUntilMs = new Array(Pi).fill(0), null !== mi && mi.step >= 0 && mi.step < Pi && (this.upUntilMs[mi.step] = mi.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      wantsCause() {
        return this.causeStep >= 0 || this.gpuBoundRung >= 0
      }
      gpuFrames(ii, ui) {
        this.windowGpuTimed += ii, this.windowGpuUs += ui
      }
      mainWork(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (ui ? this.ownMainMs += ii : this.pendingMainMs += ii)
      }
      frame(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(ii, Ui && !ei), !Ui) return void this.leave(ii);
        const Ri = ii - this.lastFrameMs,
          Wi = this.resizeStall(ii);
        if (Ri > 2e3 && !Wi && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ii, this.quietUntilMs = Math.max(this.quietUntilMs, ii + yi), this.graceUntilMs = ii + yi, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Ri > 500 && (this.hitch(ii), Wi && (this.slowStartMs = -1)), this.lastFrameMs = ii, ii >= this.quietUntilMs && this.countWindow(ii, ui, ei) || ui && ii >= this.graceUntilMs && this.countSlow(ii, ei)
      }
      countWindow(ii, ui, Ui) {
        if (this.windowStartMs < 0) return !!ui && (this.windowStartMs = ii, this.lastDrawnMs = ii, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Ui, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= Ui, !ui) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ii - this.lastDrawnMs), this.lastDrawnMs = ii;
        const ei = ii - this.windowStartMs;
        if (ei < fi) return !1;
        const Ri = this.windowIntervals,
          Wi = 1e3 * Ri / ei,
          mi = this.windowHeld,
          li = this.windowMaxIntervalMs,
          Gi = this.windowMasked;
        if (this.windowStartMs = -1, Ri < Ki) return !1;
        this.slowStartMs = -1;
        const Ii = this.targetFps();
        return this.decide(Wi, 1, {
          fast: Wi >= Ii * si.cleanShare,
          dropping: Wi < Ii * si.dropShare,
          masked: Gi,
          longFrame: li > si.cleanMaxIntervalMs,
          paced: mi > si.maxHeldFrames && Wi < .999 * Ii,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: mi,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? ei : 0
        }, ii), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ii, ui) {
        if (this.slowStartMs < 0) return this.slowStartMs = ii, this.slowIntervals = 0, this.slowMasked = ui, void(this.slowMainMs = 0);
        this.slowMasked ||= ui, this.slowIntervals++;
        const Ui = ii - this.slowStartMs;
        if (Ui < 1e4) return;
        const ei = 1e3 * this.slowIntervals / Ui,
          Ri = this.slowMasked,
          Wi = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(ii, ui), ei < ci && (this.windowStartMs = -1, this.decide(ei, oi, {
          fast: !1,
          dropping: !0,
          masked: Ri,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: Wi,
          mainSpanMs: this.wantsCause() ? Ui : 0
        }, ii))
      }
      resizeStall(ii) {
        return this.lastFrameMs - this.resizedMs <= Ni && ii - this.lastFrameMs <= 15e3
      }
      paused(ii) {
        this.refresh.frame(ii, !1), ii - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ii + yi), this.graceUntilMs = ii + yi), this.lastFrameMs = ii, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(ii)
      }
      resized(ii) {
        this.resizedMs = ii, this.hitch(ii)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(ii) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(ii))
      }
      hitch(ii) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ii + Ni)
      }
      left(ii) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const ui = this.phase;
        "watch" !== ui.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === ui.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, ii + Fi)), "down" !== ui.kind && "confirm" !== ui.kind || this.unjudgedDown(ui.from, ii), this.setStep(ui.from, 0, ii, "left"), "up" === ui.kind && (this.climbed = ui.fromClimbed))
      }
      unjudgedDown(ii, ui) {
        this.downUntilMs[ii] = ui + Fi, this.noGainFps[ii] = 0, 0 === ii && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ui + Fi)
        })
      }
      decide(ii, ui, Ui, ei) {
        const {
          dropping: Ri,
          masked: Wi
        } = Ui;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: ei,
          step: this.step,
          fps: Math.round(10 * ii) / 10,
          windows: ui,
          masked: Wi,
          dropping: Ri
        });
        const mi = this.phase;
        switch (mi.kind) {
          case "watch": {
            Wi || 1 !== ui || (this.baseFps[this.baseNext] = ii, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const mi = !Ri && this.keptAfterDip(this.step) && ii >= this.keptFps[this.step] * ti.recoverGain;
            return void this.watch(ii, ui, Ei(Ui, mi, !1), Ui, ei)
          }
          case "down": {
            const Ri = mi.judged;
            if (Ri.add(ii, ui, Ui), Ri.windows < Oi.judgeWindows) return;
            const Wi = Ri.fps(),
              li = Math.min(Ri.slowestFps(), mi.fromFps * Oi.keepGain);
            return void(mi.gpuBound ? this.judgeRung(mi, Wi, li, ei) : Wi >= mi.fromFps * Oi.keepGain ? this.keepDown(mi.from, mi.fromFps, Wi, li, ei) : this.noGainFrom(mi, Wi, ei))
          }
          case "confirm": {
            if (!this.judgingRungTrial(mi, ii, ui, Ui, gi.confirmWindows, ei)) return;
            const Ri = mi.judged.fps(),
              Wi = {
                ...mi.evidence,
                afterGain: ai(mi.rungFps, Ri)
              };
            return void(this.gpuBoundBarMet(mi.rungFps, Ri) ? (this.setStep(mi.from + 1, mi.rungFps, ei, "down_kept", Wi), this.keepDown(mi.from, mi.fromFps, mi.rungFps, mi.markFps, ei, !1)) : this.noGainFrom(mi, this.rungNoGainFps(mi.rungFps, mi.fromFps), ei, Wi, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(mi, ii, ui, Ui, gi.releaseTrialWindows, ei)) return;
            const Ri = mi.judged.fps(),
              Wi = {
                gain: ai(Ri, mi.rungFps),
                afterGain: null,
                ...mi.cause
              };
            if (Ri >= mi.rungFps * gi.releaseShare) this.keptFps[mi.from] = 0, this.noGainFrom({
              from: mi.from - 1,
              fromFps: Ri,
              early: !1
            }, mi.rungFps, ei, Wi, "released");
            else {
              const ii = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === ii ? Fi : Math.min(2 * ii, xi), this.recheckUntilMs = ei + this.recheckBackoffMs, this.watchAt(mi.from), this.setStep(mi.from, Ri, ei, "recheck_kept", Wi)
            }
            return
          }
          case "up": {
            const ui = this.keptAfterDip(mi.from),
              li = Ei(Ui, ui && !Ri, !0);
            if ("hold" === li && (mi.maskedHolds += Wi ? 1 : 0, ++mi.holds <= ti.trialHoldWindows)) return;
            if ("rise" !== li) return Wi || "hold" === li && mi.maskedHolds > 0 ? this.spoilTrial(mi, ii, ei) : this.failTrialOf(mi, ii, ei), void(this.climbed = mi.fromClimbed);
            if (mi.fpsSum += ii, Wi || (mi.cleanJudged++, mi.cleanFpsSum += ii), ++mi.judged >= ti.trialWindows) {
              const Ui = mi.cleanJudged > 0,
                Ri = Ui ? mi.cleanFpsSum / mi.cleanJudged : mi.fpsSum / mi.judged;
              if (ui && !this.probeBarMet(Ri, mi.baseFps)) return Ui ? this.failTrialOf(mi, ii, ei) : this.spoilTrial(mi, ii, ei), void(this.climbed = mi.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: mi.from,
                heldWindows: 0,
                below: mi.fromClimbed
              }, this.lenientUpFps[this.step] = ui ? mi.fpsSum / mi.judged : 0, this.lenientUpAtMs[this.step] = ei, this.record(ei, ii, "up_kept")
            }
            return
          }
        }
      }
      watch(ii, ui, Ui, ei, Ri) {
        const {
          dropping: Wi,
          masked: mi
        } = ei, li = this.climbed;
        if (null !== li && !Wi && !mi && ++li.heldWindows >= ti.heldWindows && (this.climbed = null, this.record(Ri, ii, "held"), this.hooks.held(this.step)), Wi ? this.dropRun.add(ii, ui, ei) : this.dropRun.reset(), "hold" !== Ui && (this.cleanRun = "rise" === Ui ? this.cleanRun + 1 : 0), Wi ? this.probeQuiet = 0 : mi || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(ii, ui, ei, Ri)) return;
        const Gi = null !== this.climbed ? ti : Oi,
          Ii = this.dropRun;
        if (Ii.windows >= (Ii.masked ? Gi.maskedWindows : Gi.dropWindows)) {
          const ui = Ii.fps(),
            Ui = Ii.clean >= Oi.dropWindows && ui < this.noGainFps[this.step] * Ti.heavierShare,
            ei = Ii.cause(ui);
          this.dropRun.reset();
          const Wi = this.climbed;
          if (this.step !== this.causeStep || null !== Wi || this.slowReported || (this.slowReported = !0, this.hooks.slow(ei)), null !== Wi) this.failUp(this.step, Wi.from, ii, Ri), this.climbed = Wi.below;
          else if (this.step < this.lowest && (Ui || this.waitOver(Ri))) {
            const ii = this.step + 1 === this.gpuBoundRung,
              Ui = ii ? this.rungBlock(ei) : null;
            var vi;
            if (null !== Ui) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], Ri + gi.cpuBoundWaitMs), void((null === (vi = this.log.at(-1)) || void 0 === vi ? void 0 : vi.why) !== Ui && this.setStep(this.step, ui, Ri, Ui, {
              gain: null,
              afterGain: null,
              ...ei
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: ui,
              early: !this.waitOver(Ri),
              judged: new Yi,
              gpuBound: ii,
              cause: ei
            }, this.setStep(this.step + 1, ui, Ri, "down")
          }
          return
        }
        const Si = this.step - 1;
        Si < 0 || Ri < this.upUntilMs[Si] || (this.cleanRun >= (this.climbing ? ti.climbWindows : ti.cleanWindows) ? this.tryUp(ii, Ri, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= qi.windows && this.baseCount > 0 && Ri >= this.probeUntilMs[Si] && this.tryUp(ii, Ri, "probe"))
      }
      rungBlock(ii) {
        let {
          mainShare: ui,
          gpuBusy: Ui
        } = ii;
        return null !== ui && ui >= gi.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Ui ? "gpu_unread" : Ui < gi.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(ii, ui, Ui) {
        const ei = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: ei,
          probe: "probe" === Ui,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ii, ui, Ui)
      }
      judgeRung(ii, ui, Ui, ei) {
        const Ri = {
          gain: ai(ui, ii.fromFps),
          afterGain: null,
          ...ii.cause
        };
        if (!this.gpuBoundBarMet(ui, ii.fromFps)) return void this.noGainFrom(ii, this.rungNoGainFps(ui, ii.fromFps), ei, Ri);
        const {
          from: Wi,
          fromFps: mi,
          early: li
        } = ii;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: Wi,
          fromFps: mi,
          early: li,
          rungFps: ui,
          markFps: Ui,
          evidence: Ri,
          judged: new Yi
        }, this.setStep(Wi, ui, ei, "confirm", Ri)
      }
      rungNoGainFps(ii, ui) {
        return Math.min(ii, ui * Oi.keepGain)
      }
      judgingRungTrial(ii, ui, Ui, ei, Ri, Wi) {
        return Ui === oi ? (this.spoilRungTrial(ii, ui, Wi), !1) : (ii.judged.add(ui, Ui, ei), !(ii.judged.windows < Ri) && (0 !== ii.judged.clean || (this.spoilRungTrial(ii, ui, Wi), !1)))
      }
      spoilRungTrial(ii, ui, Ui) {
        "confirm" === ii.kind ? this.unjudgedDown(ii.from, Ui) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Ui + Fi), this.watchAt(ii.from), this.setStep(ii.from, ui, Ui, "spoiled")
      }
      gpuBoundBarMet(ii, ui) {
        const {
          keepGain: Ui,
          cleanShare: ei,
          cleanKeepGain: Ri
        } = gi;
        return ii >= ui * Ui || ii >= this.lastTargetFps * ei && ii >= ui * Ri
      }
      recheckWhenSlow(ii, ui, Ui, ei) {
        const Ri = this.rungSlow;
        if (!Ui.dropping) return Ri.reset(), !1;
        if (Ri.add(ii, ui, Ui), Ri.windows < gi.releaseDropWindows || ei < this.recheckUntilMs) return !1;
        const Wi = Ri.fps(),
          mi = this.step;
        return this.watchAt(mi), this.phase = {
          kind: "recheck",
          from: mi,
          rungFps: Wi,
          cause: Ri.cause(Wi),
          judged: new Yi
        }, this.setStep(mi - 1, Wi, ei, "recheck"), !0
      }
      probeBarMet(ii, ui) {
        return 0 === this.probeShare || 0 === ui || ii >= Math.min(ui, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ii = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ii, ui) => ii - ui)),
          ui = ii.length >> 1;
        return 0 === ii.length ? 0 : ii.length % 2 === 1 ? ii[ui] : (ii[ui - 1] + ii[ui]) / 2
      }
      waitOver(ii) {
        return !(0 === this.step && null !== this.noGain && ii < this.noGain.untilMs) && ii >= this.downUntilMs[this.step]
      }
      keptAfterDip(ii) {
        return this.keptFps[ii] > 0
      }
      keepDown(ii, ui, Ui, ei, Ri) {
        let Wi = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = ei;
        const mi = this.lenientUpFps[ii];
        mi > 0 && Ri - this.lenientUpAtMs[ii] < ti.lenientFailMs && ui * ti.recoverGain >= mi && this.failTrial(ii, Ri), this.downBackoffMs[ii] = 0, this.noGainFps[ii] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Wi && this.record(Ri, Ui, "down_kept"), 0 === ii && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.OS(this.step)
      }
      noGainFrom(ii, ui, Ui, ei) {
        var Ri, Wi;
        let {
          from: mi,
          fromFps: li,
          early: Gi
        } = ii, Ii = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const vi = 0 === mi && this.storesNoGain,
          Si = vi ? null !== (Ri = null === (Wi = this.noGain) || void 0 === Wi ? void 0 : Wi.backoffMs) && void 0 !== Ri ? Ri : 0 : this.downBackoffMs[mi],
          Pi = 0 === Si ? Fi : Gi ? Si : Math.min(2 * Si, xi),
          Di = Math.max(li, ui);
        this.downBackoffMs[mi] = Pi, this.downUntilMs[mi] = Ui + Pi, this.noGainFps[mi] = Di, vi && (this.noGain = {
          untilMs: Ui + Pi,
          backoffMs: Pi,
          fps: Di
        }, this.hooks.noGain(this.noGain)), this.watchAt(mi), this.setStep(mi, ui, Ui, Ii, ei)
      }
      spoilTrial(ii, ui, Ui) {
        ii.probe && (this.probeUntilMs[this.step] = Ui + ti.failWaitsMs[0]), this.watchAt(ii.from), this.setStep(ii.from, ui, Ui, "spoiled")
      }
      failTrialOf(ii, ui, Ui) {
        if (!ii.probe) return void this.failUp(this.step, ii.from, ui, Ui);
        const ei = ti.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Ui + ei[Math.min(++this.probeFailures[this.step], ei.length) - 1], this.watchAt(ii.from), this.setStep(ii.from, ui, Ui, "up_failed")
      }
      failUp(ii, ui, Ui, ei) {
        this.failTrial(ii, ei), this.watchAt(ui), this.setStep(ui, Ui, ei, "up_failed")
      }
      failTrial(ii, ui) {
        this.climbing = !1, this.lenientUpFps[ii] = 0;
        const Ui = ti.failWaitsMs;
        this.upUntilMs[ii] = ui + Ui[Math.min(++this.upFailures[ii], Ui.length) - 1], this.hooks.upFailed(ii)
      }
      watchAt(ii) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ii === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(ii, ui, Ui, ei, Ri) {
        const Wi = ii !== this.step;
        Wi && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = ii, this.record(Ui, ui, ei, Ri), Wi ? (this.slowStartMs = -1, this.resized(Ui), this.hooks.changed(ii, this.log[this.log.length - 1])) : void 0 !== Ri && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(ii, ui, Ui, ei) {
        64 === this.log.length && this.log.shift();
        const Ri = {
          atMs: ii,
          step: this.step,
          fps: Math.round(10 * ui) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Ui
        };
        void 0 !== ei && (Ri.evidence = ei), this.log.push(Ri)
      }
    }
    var Mi = Ui(39210),
      bi = Ui(983),
      Ji = Ui(864);
    const wi = ["target", "chosen", "stopped"],
      Bi = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const Li = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Ci(ii) {
      var ui;
      const Ui = Math.floor(ii + 1e-6),
        ei = null !== (ui = Li[Ui]) && void 0 !== ui ? ui : "many";
      return ii - Ui < .001 ? ei : `${ei} plus`
    }

    function iu(ii) {
      let {
        fps: ui,
        targetFps: Ui
      } = ii;
      if (null === ui || null === Ui || Ui <= 0) return "fps unread";
      const {
        cleanShare: ei,
        dropShare: Ri
      } = Ii.e.target;
      return ui >= Ui * ei ? "fps at target" : ui < Ui * Ri ? "fps dropping" : "fps near target"
    }

    function uu(ii) {
      let {
        dpr: ui,
        displayScale: Ui
      } = ii;
      return null === Ui ? "display scale none" : Math.abs(ui - Ui) < .001 ? "display scale same" : "display scale zoomed"
    }

    function Uu() {
      var ii, ui;
      if ("undefined" === typeof document) return !1;
      const Ui = document;
      return null !== (null !== (ii = null !== (ui = Ui.fullscreenElement) && void 0 !== ui ? ui : Ui.webkitFullscreenElement) && void 0 !== ii ? ii : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const eu = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(ii) {
        const ui = !wi.includes(ii) && !Bi.includes(ii);
        return !(this.sent.has(ii) || ui && this.governorSent >= 3) && (this.sent.add(ii), ui && this.governorSent++, !0)
      }
    };
    var Ru = Ui(39216),
      Wu = Ui(3137),
      mu = Ui(6426),
      lu = Ui(7214),
      Gu = Ui(7222);
    const Iu = Ii.e.windows.windowMs,
      vu = Ii.e.target.maxFps * Ii.e.target.dropShare;
    class Su {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(ii, ui, Ui) {
        const ei = ii - this.lastMs;
        if (this.lastMs = ii, this.startMs < 0 || ei > 15e3) return this.startMs = ui ? ii : -1, this.drawn = 0, void(this.lowMs = 0);
        if (Ui && (this.lowMs += ei), !ui) return;
        this.drawn++;
        const Ri = ii - this.startMs;
        Ri < Iu || ((0, Gu.b)(Ri, 1e3 * this.drawn / Ri < vu, this.lowMs), this.startMs = ii, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var Pu = Ui(1609),
      Du = Ui(910);
    const Zu = "autoGraphics",
      Xu = "autoGraphicsProbe",
      Qu = 6048e5,
      zu = "startScale";

    function Yu() {
      return (0, Gi.G)(Ri.c.get("clientEscMenuOptions").pixelScale) * (0, Gi.B)()
    }

    function du() {
      return (0, Si.d)() || (0, Qi.h)()
    }

    function su() {
      const ii = Yu(),
        ui = (0, Gi.q)(ii);
      return du() ? function(ii, ui) {
        const Ui = Au(ii, ui) + 1;
        return ii.slice(Ui < ii.length ? Ui : 0)
      }(ui, ii) : Ou() ? (0, Pi.m)(ui, ii) : null === (0, Si.k)() ? ui : ui.slice(Au(ui, ii))
    }

    function Ou() {
      return !du() && (0, Pi.p)() && !(0, Xi.h)()
    }

    function tu(ii) {
      return null === (0, Pi.h)() || du() || (0, Xi.h)() ? null : (0, Pi.d)((0, Gi.q)(ii), ii)
    }
    let Tu = null,
      qu = -1;
    const hu = new Set;

    function gu(ii, ui) {
      hu.has(ii) || (hu.add(ii), (0, Pu.o)(ui))
    }
    let ru = null;

    function ku() {
      if (null === ru) {
        const ii = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: ui,
            weakKeepShare: Ui
          } = Ii.e.probe;
        if (null === ii) ru = {
          share: (0, vi.g)() ? Ui : 0,
          byUrl: !1
        };
        else {
          const ei = Number(ii),
            Ri = 1 === ei ? (0, Wu.f)() ? Ui : ui : ei > .5 && ei < 1 ? ei : 0;
          0 !== ei && 0 === Ri && console.warn(`?stepProbe=${ii} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), ru = {
            share: Ri,
            byUrl: Ri > 0
          }
        }
      }
      return ru
    }

    function ju() {
      return ku().share
    }

    function nu() {
      return ku().byUrl ? Xu : Zu
    }

    function Vu() {
      const ii = zi.i.getItem(nu());
      return "object" !== typeof ii || null === ii || "string" !== typeof ii.gpu ? null : ii
    }

    function Hu(ii) {
      return {
        untilEpochMs: Date.now() + (ii.untilMs - performance.now()),
        backoffMs: ii.backoffMs,
        fps: ii.fps
      }
    }

    function Eu(ii) {
      return void 0 === ii || "number" !== typeof ii.fps ? null : {
        untilMs: performance.now() + (ii.untilEpochMs - Date.now()),
        backoffMs: ii.backoffMs,
        fps: ii.fps
      }
    }
    let fu = null;

    function Nu() {
      if (null === fu) {
        const ii = new URLSearchParams(window.location.search).get("msaa");
        fu = Ri.c.get("clientEscMenuOptions").antiAliasing && ("0" === ii || "1" !== ii && (!(0, li.h)("antiAliasing") && (0, Wu.f)() || !(0, li.h)("antiAliasing") && (0, Qi.h)()))
      }
      return fu
    }

    function yu(ii) {
      const ui = "number" === typeof ii ? Date.now() - ii : -1;
      return ui >= 0 && ui < Qu
    }
    let Ku = null;

    function cu() {
      return Ku ??= (0, Wi.getDeviceDefaultPixelScale)(), ou(Ku)
    }

    function ou(ii) {
      const ui = Ri.c.get("clientEscMenuOptions");
      return ui.pixelSmoothing && !(0, li.h)("pixelScale") && ui.pixelScale === ii
    }
    let Fu = null,
      xu = 0;

    function au() {
      if (null === Fu || xu !== Yu()) {
        var ii;
        xu = Yu();
        const ui = Number(null !== (ii = new URLSearchParams(window.location.search).get(zu)) && void 0 !== ii ? ii : ""),
          Ui = su();
        if (ui > 0 && ui <= 1) Fu = (0, Gi.z)(Ui, Ui[0] / ui);
        else {
          const ii = Vu(),
            ui = Au(Ui, Yu()),
            ei = !(0, Wu.j)() && yu(null === ii || void 0 === ii ? void 0 : ii.heldAt) && (null === ii || void 0 === ii ? void 0 : ii.heldTarget) === Yu() ? null === ii || void 0 === ii ? void 0 : ii.heldN : void 0;
          Fu = "number" === typeof ei ? Math.min(ui, (0, Gi.z)(Ui, ei)) : ui
        }
      }
      return Fu
    }

    function Au(ii, ui) {
      return (0, Gi.z)(ii, (0, Gi.A)(ui))
    }

    function Mu(ii, ui, Ui) {
      const ei = ii.length - 1;
      if (!(0, Wi.isMobile)()) return (0, Xi.h)() ? ei : Math.max(Ui, (0, Gi.k)(ii, ui));
      const Ri = (0, Gi.z)(ii, (0, Gi.A)(ui));
      return ju() > 0 && ((0, Wu.f)() || (0, vi.g)()) ? ei : Math.min(ei, Math.max(Ui, Ri + Ii.e.pixels.mobileRungsBelowStart))
    }

    function bu(ii, ui) {
      var Ui;
      const ei = ui.indexOf(null !== (Ui = ii.failedUpN) && void 0 !== Ui ? Ui : -1);
      return ei >= 0 && yu(ii.failedUpAt) ? {
        step: ei,
        untilMs: performance.now() + Ii.e.stepUp.failWaitsMs[0]
      } : null
    }
    let Ju = null;
    const wu = new Mi.d;
    let Bu = !1,
      pu = "";
    const Lu = new Set;

    function Cu() {
      for (const ii of Lu) ii()
    }

    function iU() {
      return Bu ? null : (ZU(), null === Ju ? (null !== Ku || null !== (0, Wi.peekGpuVendor)() ? cu() : ou(1)) ? au() : null : cu() ? Ju.currentStep() : null)
    }

    function uU() {
      const ii = function(ii) {
        return Zi() ? Di ? (0, Pi.o)(ii) : (0, Gi.A)(ii) : null
      }(Yu());
      if (null !== ii) return ii === UU() ? null : ii;
      const ui = iU();
      if (null === ui) return null;
      const Ui = su(),
        ei = Ui[Math.min(ui, Ui.length - 1)];
      return ei === UU() ? null : ei
    }

    function UU() {
      return (0, Gi.t)(Ri.c.get("clientEscMenuOptions").pixelScale, (0, Gi.B)())
    }

    function eU() {
      if (!du()) return UU();
      const ii = su();
      return ii[Au(ii, Yu())]
    }

    function RU() {
      const ii = null === Ju || Zi() ? null : uU();
      return null !== ii && ii !== eU()
    }

    function WU() {
      const ii = null === Ju || Zi() ? null : uU();
      return null !== ii && ii > eU()
    }

    function mU() {
      Cu(), YU("chosen", QU())
    }

    function lU(ii) {
      return Lu.add(ii), () => {
        Lu.delete(ii)
      }
    }

    function GU(ii, ui, Ui) {
      var Ri;
      if (null !== Ju || Bu || (0, Wu.j)()) return;
      const Wi = (0, Ru.g)(ii, ui, Ui);
      null !== Wi && ((0, Wu.n)(Wi.vendor), (0, Qi.p)(), "" !== Wi.renderer && (0, ei.v)(Wi.vendor, Wi.renderer)), pu = `${ii}:${(null===Wi||void 0===Wi?void 0:Wi.renderer)||(null===Wi||void 0===Wi?void 0:Wi.vendor)||""}`, (null === (Ri = Vu()) || void 0 === Ri ? void 0 : Ri.gpu) !== pu && (zi.i.setItem(nu(), {
        gpu: pu
      }), Fu = null), DU(), XU.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ii, ui;
          null === (ii = Tu) || void 0 === ii || ii.stop(), null === (ui = Ju) || void 0 === ui || ui.hidden()
        } catch (Ui) {
          jU(), console.error("The quality steps stopped", Ui)
        }
      }))
    }
    let IU = 0,
      vU = !0,
      SU = !0;

    function PU(ii) {
      SU && dU(ii)
    }

    function DU() {
      var ii;
      const ui = null !== (ii = Vu()) && void 0 !== ii ? ii : {
          gpu: pu
        },
        Ui = su();
      IU = Yu();
      const ei = au();
      vU = Ui[0] === (0, Gi.q)(IU)[0] && null === (0, Si.k)(), SU = !(0, Qi.h)();
      const Ri = function(ii, ui) {
        return Ou() && (0, Pi.g)((0, Gi.q)(ui), ui) ? ii.length - 1 : null
      }(Ui, IU);
      qu = null !== Ri && void 0 !== Ri ? Ri : -1, Tu ??= null === (0, Pi.h)() ? null : new Su;
      const Wi = ii => {
        const ui = function(ii, ui) {
          let {
            why: Ui,
            step: ei,
            evidence: Ri
          } = ii;
          if (null === ui) return null;
          if ("down" === Ui) return ei === ui ? "floor_tried" : null;
          if (void 0 === Ri) return null;
          switch (Ui) {
            case "down_kept":
              return "floor_kept";
            case "no_gain":
            case "unconfirmed":
              return "floor_given_back";
            case "released":
              return "floor_released";
            case "cpu_bound":
              return "floor_blocked_cpu";
            case "gpu_unread":
              return "floor_blocked_gpu_unread";
            case "gpu_light":
              return "floor_blocked_gpu_light";
            default:
              return null
          }
        }(ii, Ri);
        null !== ui && gu(ui, {
          milestone: "desktop_floor_step",
          value: ui,
          atMs: performance.now()
        })
      };
      Ju = new Ai({
          changed: (ii, ui) => {
            Cu(), YU(ui.why, zU(ui)), Wi(ui)
          },
          judged: ii => {
            YU(ii.why, zU(ii), !0), Wi(ii)
          },
          slow: ii => {
            let {
              gpuBusy: ui,
              gpuTimed: Ui,
              mainShare: ei
            } = ii;
            gu("slow", {
              milestone: "desktop_floor_slow",
              value: (0, Du.wc)(ui, Ui, ei),
              atMs: performance.now()
            })
          },
          OS: () => {
            PU({
              heldN: void 0
            })
          },
          held: ii => {
            var ui;
            const Ui = su()[ii],
              ei = {
                heldN: Ui,
                heldAt: Date.now(),
                heldTarget: Yu()
              };
            (null === (ui = Vu()) || void 0 === ui ? void 0 : ui.failedUpN) === Ui && (ei.failedUpN = void 0), PU(ei)
          },
          upFailed: ii => {
            PU({
              failedUpN: su()[ii],
              failedUpAt: Date.now()
            })
          },
          noGain: ii => {
            dU({
              noGain: null === ii ? void 0 : Hu(ii)
            })
          }
        }, {
          lowest: Mu(Ui, IU, ei),
          startStep: ei,
          noGain: vU ? Eu(ui.noGain) : null,
          storesNoGain: vU,
          upWait: bu(ui, Ui),
          probeShare: ju(),
          fpsCap: (0, Si.k)(),
          gpuBoundRung: Ri,
          gpuBoundOnly: "floor075_gpu" === (0, Pi.h)(),
          causeStep: tu(IU)
        }), wu.reset(),
        function(ii) {
          const ui = {
            get step() {
              return ii.currentStep()
            },
            get n() {
              var ii;
              return null !== (ii = uU()) && void 0 !== ii ? ii : UU()
            },
            get scale() {
              var ii;
              return (0, Gi.q)(Yu())[0] / (null !== (ii = uU()) && void 0 !== ii ? ii : UU())
            },
            get msaaOff() {
              return Nu()
            },
            get probeShare() {
              return ju()
            },
            log: ii.log,
            windows: ii.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: ui,
            configurable: !0
          })
        }(Ju), Cu()
    }

    function ZU() {
      if (null !== Ju && Yu() !== IU) {
        const ii = QU();
        Fu = null, DU(), YU("target", ii)
      }
    }
    const XU = new class {
      constructor(ii, ui) {
        this.send = ii, this.read = ui, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ei = this.last;
        null !== ei && this.guarded((() => {
          const Ri = this.read();
          if (Ui || Ri.n !== ei.n || Ri.target !== ei.target) {
            const Ui = "target" === ii && Ri.pixelScale !== ei.pixelScale ? "chosen" : ii;
            this.send({
              fromN: ei.n,
              toN: Ri.n,
              fromTarget: ei.target,
              toTarget: Ri.target,
              pixelScale: Ri.pixelScale,
              why: Ui,
              ...ui
            })
          }
          this.last = Ri
        }))
      }
      guarded(ii) {
        try {
          ii()
        } catch (ui) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", ui)
        }
      }
    }((function(ii) {
      try {
        if (!eu.take(ii.why)) return;
        const ui = function(ii) {
            var ui;
            return {
              ...ii,
              dpr: (0, Gi.h)(),
              displayScale: null !== (ui = (0, bi.c)()) && void 0 !== ui ? ui : null,
              fullscreen: Uu(),
              iframe: (0, Ji.e)(),
              pageMs: performance.now()
            }
          }(ii),
          ei = function(ii) {
            const {
              fromN: ui,
              toN: Ui,
              why: ei,
              fullscreen: Ri,
              iframe: Wi
            } = ii;
            return [`pixel n ${Ci(ui)} to ${Ci(Ui)}`, ei, iu(ii), uu(ii), "fullscreen " + (Ri ? "yes" : "no"), "iframe " + (Wi ? "yes" : "no")].join(", ")
          }(ui),
          Ri = function(ii) {
            return {
              why: ii.why,
              fps: null === ii.fps ? "unread" : "read",
              displayScale: null === ii.displayScale ? "none" : "measured",
              fullscreen: String(ii.fullscreen),
              iframe: String(ii.iframe)
            }
          }(ui),
          Wi = function(ii) {
            const ui = {
              fromN: ii.fromN,
              toN: ii.toN,
              fromTarget: ii.fromTarget,
              toTarget: ii.toTarget,
              pixelScale: ii.pixelScale,
              dpr: ii.dpr,
              pageMinutes: Math.round(ii.pageMs / 6e4 * 100) / 100
            };
            null !== ii.fps && (ui.fps = ii.fps), null !== ii.targetFps && (ui.targetFps = ii.targetFps), null !== ii.displayScale && (ui.displayScale = ii.displayScale);
            const Ui = ii.evidence;
            return void 0 !== Ui && (null !== Ui.gain && (ui.trialGain = Ui.gain), ui.heldFrames = Ui.heldFrames, ui.gpuTimed = Ui.gpuTimed, null !== Ui.mainShare && (ui.mainShare = Ui.mainShare), null !== Ui.afterGain && (ui.afterGain = Ui.afterGain), null !== Ui.gpuBusy && (ui.gpuBusy = Ui.gpuBusy)), ui
          }(ui);
        Promise.all([Ui.e(105), Ui.e(121), Ui.e(303), Ui.e(206), Ui.e(172)]).then((() => Ui(41858))).then((ii => {
          let {
            reportPixelNChange: Ui
          } = ii;
          Ui(ui.why, ei, Ri, Wi)
        })).catch((ii => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", ii)
        }))
      } catch (ui) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", ui)
      }
    }), (() => {
      var ii;
      const ui = (0, Gi.G)(Ri.c.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (ii = uU()) && void 0 !== ii ? ii : UU(),
        target: Yu(),
        pixelScale: ui,
        auto: cu()
      }
    }));

    function QU() {
      var ii, ui, Ui, ei, Ri;
      return {
        fps: null !== (ii = null === (ui = Ju) || void 0 === ui || null === (Ui = ui.windows.at(-1)) || void 0 === Ui ? void 0 : Ui.fps) && void 0 !== ii ? ii : null,
        targetFps: null !== (ei = null === (Ri = Ju) || void 0 === Ri ? void 0 : Ri.lastTarget()) && void 0 !== ei ? ei : null
      }
    }

    function zU(ii) {
      const ui = {
        fps: "left" === ii.why ? null : ii.fps,
        targetFps: ii.targetFps
      };
      return void 0 !== ii.evidence && (ui.evidence = ii.evidence), ui
    }

    function YU(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Ju && Yu() !== IU || XU.note(ii, ui, Ui)
    }

    function dU(ii) {
      zi.i.setItem(nu(), {
        ...Vu(),
        ...ii,
        gpu: pu
      })
    }
    let sU = 0,
      OU = 0,
      tU = 0,
      TU = !1;

    function qU() {
      sU++
    }

    function hU(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (ZU(), null === Ju) return;
      ii - tU >= 1e3 && (TU = sU - OU > Ii.e.sceneChange.meshesPerSecond, OU = sU, tU = ii);
      const Ri = cu(),
        Wi = XU.lastAuto();
      var li;
      if (null !== Wi && Ri !== Wi && YU("chosen", QU()), lu.d.isHeld() || mu.d.isHeld() || Zi()) return null === (li = Tu) || void 0 === li || li.stop(), void Ju.paused(ii);
      const Gi = Ui && !document.hidden;
      null !== Tu && (Gi ? Tu.frame(ii, ui, Ri && Ju.currentStep() === qu) : Tu.stop()), Ju.frame(ii, ui, Gi && Ri, TU || ei > 0 || (0, mi.q)())
    }

    function gU() {
      var ii, ui;
      return null !== (ii = null === (ui = Ju) || void 0 === ui ? void 0 : ui.wantsCause()) && void 0 !== ii && ii
    }

    function rU(ii, ui) {
      var Ui;
      ii >= 0 && (null === (Ui = Ju) || void 0 === Ui || Ui.mainWork(ii, ui))
    }

    function kU(ii, ui) {
      wu.read(ii, ui) && null !== Ju && Ju.gpuFrames(wu.timed, wu.us)
    }

    function jU() {
      if (Bu) return;
      Bu = !0;
      const ii = QU();
      null !== Ju && (Ju = null, vU && dU({
        noGain: void 0
      }));
      try {
        Cu()
      } catch (ui) {
        console.error("The quality steps' resize to the player's n failed", ui)
      }
      YU("stopped", ii)
    }

    function nU() {
      var ii;
      null === (ii = Ju) || void 0 === ii || ii.resized(performance.now())
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);