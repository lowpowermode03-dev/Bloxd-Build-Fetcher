export const id = 292;
export const ids = [292];
export const modules = {
  39639: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      f: () => Xm,
      h: () => am
    });
    const am = 64,
      Xm = 1e6;
    class Om {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(mm, xm) {
        const Qm = mm - this.timedTotal >>> 0,
          Om = xm - this.usTotal >>> 0,
          nm = this.primed;
        return this.timedTotal = mm, this.usTotal = xm, this.primed = !0, !(!nm || Qm > am || Om > Qm * Xm) && (this.timed = Qm, this.us = Om, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39637: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Bx,
      h: () => KQ,
      i: () => NQ,
      l: () => UQ,
      n: () => tQ,
      p: () => IQ,
      r: () => wQ,
      v: () => hQ,
      y: () => BQ,
      B: () => nQ,
      F: () => vQ,
      J: () => cQ,
      K: () => eQ,
      M: () => EQ,
      O: () => yQ
    });
    var am = Qm(941),
      Xm = Qm(16),
      Om = Qm(89),
      nm = Qm(2162),
      gm = Qm(6945),
      Ym = Qm(6670),
      cm = Qm(6675),
      Km = Qm(6654),
      ym = Qm(6667);
    Qm(3908), Qm(3923);
    let em = null;

    function Fm() {
      return null !== em && !(0, Om.isMobile)()
    }
    var bm = Qm(6684),
      Vm = Qm(6698),
      Dm = Qm(32);
    class um {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(mm, xm, Qm) {
        this.windows += xm, this.fpsSum += mm * xm, this.minFps = Math.min(this.minFps, mm), this.masked ||= Qm.masked, Qm.masked || (this.clean += xm, this.cleanFpsSum += mm * xm, this.cleanMinFps = Math.min(this.cleanMinFps, mm)), this.held += Qm.held, this.mainMs += Qm.mainMs, this.mainSpanMs += Qm.mainSpanMs, Qm.masked || (this.gpuTimed += Qm.gpuTimed, this.gpuUs += Qm.gpuUs, this.cleanMainMs += Qm.mainMs, this.cleanMainSpanMs += Qm.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(mm) {
        return this.gpuTimed >= cm.b.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * mm * 100) / 100 : null
      }
      cause(mm) {
        const [xm, Qm] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(mm),
          gpuTimed: this.gpuTimed,
          mainShare: Qm > 0 ? Math.round(100 * Math.min(1, xm / Qm)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: Pm,
      target: tm,
      stepDown: Jm,
      stepUp: Am,
      noGain: Zm,
      probe: km,
      gpuBoundStep: om
    } = cm.b, Sm = 1e3 / 60 * 1.08, Tm = 1e3 / 55, rm = 1e3 / 45, dm = 1e3 / 30 * .92, sm = 1e3 / 30 * 1.08;
    class Gm {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(mm, xm) {
        const Qm = mm - this.lastMs;
        this.lastMs = mm;
        const am = function(mm) {
          if (mm <= 0 || mm > 100) return -1;
          if (mm <= Sm) return 0;
          if (mm >= Tm && mm <= rm) return 1;
          return mm >= dm && mm <= sm ? 2 : -1
        }(Qm);
        0 === am && 2 === this.runBand && xm && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), am !== this.runBand && (this.runBand = am, this.runLength = 0), am < 0 || ++this.runLength < 3 || (0 === am ? this.votes60++ : 1 === am ? (this.votesMid++, this.sumMidMs += Qm) : (this.votes30++, xm && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function fm(mm, xm, Qm) {
      const {
        fast: am,
        masked: Xm,
        longFrame: Om,
        paced: nm
      } = mm;
      return !Om && (am && !nm || xm) ? Xm && !Qm ? "hold" : "rise" : Xm ? mm.dropping ? "break" : "hold" : (Om ? am || xm : am && !Qm) ? "hold" : "break"
    }
    const hm = Pm.windowMs,
      Um = Pm.settleMs,
      Nm = Pm.graceMs,
      wm = Pm.minIntervals,
      Im = 1e3 * wm / hm,
      Em = Math.floor(1e4 / hm),
      Bm = Zm.backoffMs,
      pm = Zm.maxMs;

    function lm(mm, xm) {
      return xm > 0 ? Math.round(mm / xm * 1e3) / 1e3 : 0
    }
    class Mm {
      constructor(mm, xm) {
        let {
          lowest: Qm,
          startStep: am = 0,
          noGain: Xm = null,
          storesNoGain: Om = !0,
          upWait: nm = null,
          probeShare: gm = 0,
          fpsCap: Ym = null,
          gpuBoundRung: cm = null,
          gpuBoundOnly: Km = !1,
          causeStep: ym = null,
          refresh: em = new Gm
        } = xm;
        this.hooks = mm, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new um, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(km.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new um, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = em, this.gpuBoundRung = null !== cm && void 0 !== cm ? cm : -1, this.gpuBoundOnly = Km, this.causeStep = null !== ym && void 0 !== ym ? ym : -1, this.maxFps = Math.min(tm.maxFps, null !== Ym && void 0 !== Ym ? Ym : tm.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Qm, this.probeShare = gm, this.step = Math.min(am, Qm), this.storesNoGain = Om, this.noGain = Om ? Xm : null, this.climbing = this.step > 0;
        const Fm = Qm + 1;
        this.downUntilMs = new Array(Fm).fill(0), this.downBackoffMs = new Array(Fm).fill(0), this.noGainFps = new Array(Fm).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(Fm).fill(0), this.lenientUpFps = new Array(Fm).fill(0), this.lenientUpAtMs = new Array(Fm).fill(0), this.upFailures = new Array(Fm).fill(0), this.upUntilMs = new Array(Fm).fill(0), this.probeFailures = new Array(Fm).fill(0), this.probeUntilMs = new Array(Fm).fill(0), null !== nm && nm.step >= 0 && nm.step < Fm && (this.upUntilMs[nm.step] = nm.untilMs)
      }
      currentStep() {
        return this.step
      }
      hold() {
        this.held = !0
      }
      lastTarget() {
        return this.lastTargetFps
      }
      wantsCause() {
        return this.causeStep >= 0 || this.gpuBoundRung >= 0
      }
      gpuFrames(mm, xm) {
        this.windowGpuTimed += mm, this.windowGpuUs += xm
      }
      mainWork(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (xm ? this.ownMainMs += mm : this.pendingMainMs += mm)
      }
      frame(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(mm, Qm && !am), !Qm) return void this.leave(mm);
        const Xm = mm - this.lastFrameMs,
          Om = this.resizeStall(mm);
        if (Xm > 2e3 && !Om && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = mm, this.quietUntilMs = Math.max(this.quietUntilMs, mm + Nm), this.graceUntilMs = mm + Nm, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Xm > 500 && (this.hitch(mm), Om && (this.slowStartMs = -1)), this.lastFrameMs = mm, mm >= this.quietUntilMs && this.countWindow(mm, xm, am) || xm && mm >= this.graceUntilMs && this.countSlow(mm, am)
      }
      countWindow(mm, xm, Qm) {
        if (this.windowStartMs < 0) return !!xm && (this.windowStartMs = mm, this.lastDrawnMs = mm, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Qm, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= Qm, !xm) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, mm - this.lastDrawnMs), this.lastDrawnMs = mm;
        const am = mm - this.windowStartMs;
        if (am < hm) return !1;
        const Xm = this.windowIntervals,
          Om = 1e3 * Xm / am,
          nm = this.windowHeld,
          gm = this.windowMaxIntervalMs,
          Ym = this.windowMasked;
        if (this.windowStartMs = -1, Xm < wm) return !1;
        this.slowStartMs = -1;
        const cm = this.targetFps();
        return this.decide(Om, 1, {
          fast: Om >= cm * tm.cleanShare,
          dropping: Om < cm * tm.dropShare,
          masked: Ym,
          longFrame: gm > tm.cleanMaxIntervalMs,
          paced: nm > tm.maxHeldFrames && Om < .999 * cm,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: nm,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? am : 0
        }, mm), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(mm, xm) {
        if (this.slowStartMs < 0) return this.slowStartMs = mm, this.slowIntervals = 0, this.slowMasked = xm, void(this.slowMainMs = 0);
        this.slowMasked ||= xm, this.slowIntervals++;
        const Qm = mm - this.slowStartMs;
        if (Qm < 1e4) return;
        const am = 1e3 * this.slowIntervals / Qm,
          Xm = this.slowMasked,
          Om = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(mm, xm), am < Im && (this.windowStartMs = -1, this.decide(am, Em, {
          fast: !1,
          dropping: !0,
          masked: Xm,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: Om,
          mainSpanMs: this.wantsCause() ? Qm : 0
        }, mm))
      }
      resizeStall(mm) {
        return this.lastFrameMs - this.resizedMs <= Um && mm - this.lastFrameMs <= 15e3
      }
      paused(mm) {
        this.refresh.frame(mm, !1), mm - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, mm + Nm), this.graceUntilMs = mm + Nm), this.lastFrameMs = mm, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(mm)
      }
      resized(mm) {
        this.resizedMs = mm, this.hitch(mm)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(mm) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(mm))
      }
      hitch(mm) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, mm + Um)
      }
      left(mm) {
        var xm, Qm;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const am = this.phase;
        "watch" !== am.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === am.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, mm + Bm)), "down" !== am.kind && "confirm" !== am.kind || this.unjudgedDown(am.from, mm), this.setStep(am.from, 0, mm, "left"), "up" === am.kind && (this.climbed = am.fromClimbed)), null === (xm = (Qm = this.hooks).stopped) || void 0 === xm || xm.call(Qm)
      }
      unjudgedDown(mm, xm) {
        this.downUntilMs[mm] = xm + Bm, this.noGainFps[mm] = 0, 0 === mm && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, xm + Bm)
        })
      }
      decide(mm, xm, Qm, am) {
        var Xm, Om, nm, gm;
        const {
          dropping: Ym,
          masked: cm
        } = Qm;
        128 === this.windows.length && this.windows.shift();
        const Km = {
          atMs: am,
          step: this.step,
          fps: Math.round(10 * mm) / 10,
          windows: xm,
          masked: cm,
          dropping: Ym
        };
        this.windows.push(Km), null === (Xm = (Om = this.hooks).window) || void 0 === Xm || Xm.call(Om, Km), this.decideFrom(mm, xm, Qm, am), null === (nm = (gm = this.hooks).decided) || void 0 === nm || nm.call(gm)
      }
      decideFrom(mm, xm, Qm, am) {
        const {
          dropping: Xm,
          masked: Om
        } = Qm, nm = this.phase;
        switch (nm.kind) {
          case "watch": {
            if (this.held) return;
            Om || 1 !== xm || (this.baseFps[this.baseNext] = mm, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const nm = !Xm && this.keptAfterDip(this.step) && mm >= this.keptFps[this.step] * Am.recoverGain;
            return void this.watch(mm, xm, fm(Qm, nm, !1), Qm, am)
          }
          case "down": {
            const Xm = nm.judged;
            if (Xm.add(mm, xm, Qm), Xm.windows < Jm.judgeWindows) return;
            const Om = Xm.fps(),
              gm = Math.min(Xm.slowestFps(), nm.fromFps * Jm.keepGain);
            return void(nm.gpuBound ? this.judgeRung(nm, Om, gm, am) : Om >= nm.fromFps * Jm.keepGain ? this.keepDown(nm.from, nm.fromFps, Om, gm, am) : this.noGainFrom(nm, Om, am))
          }
          case "confirm": {
            if (!this.judgingRungTrial(nm, mm, xm, Qm, om.confirmWindows, am)) return;
            const Xm = nm.judged.fps(),
              Om = {
                ...nm.evidence,
                afterGain: lm(nm.rungFps, Xm)
              };
            return void(this.gpuBoundBarMet(nm.rungFps, Xm) ? (this.setStep(nm.from + 1, nm.rungFps, am, "down_kept", Om), this.keepDown(nm.from, nm.fromFps, nm.rungFps, nm.markFps, am, !1)) : this.noGainFrom(nm, this.rungNoGainFps(nm.rungFps, nm.fromFps), am, Om, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(nm, mm, xm, Qm, om.releaseTrialWindows, am)) return;
            const Xm = nm.judged.fps(),
              Om = {
                gain: lm(Xm, nm.rungFps),
                afterGain: null,
                ...nm.cause
              };
            if (Xm >= nm.rungFps * om.releaseShare) this.keptFps[nm.from] = 0, this.noGainFrom({
              from: nm.from - 1,
              fromFps: Xm,
              early: !1
            }, nm.rungFps, am, Om, "released");
            else {
              const mm = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === mm ? Bm : Math.min(2 * mm, pm), this.recheckUntilMs = am + this.recheckBackoffMs, this.watchAt(nm.from), this.setStep(nm.from, Xm, am, "recheck_kept", Om)
            }
            return
          }
          case "up": {
            const xm = this.keptAfterDip(nm.from),
              gm = fm(Qm, xm && !Xm, !0);
            if ("hold" === gm && (nm.maskedHolds += Om ? 1 : 0, ++nm.holds <= Am.trialHoldWindows)) return;
            if ("rise" !== gm) return Om || "hold" === gm && nm.maskedHolds > 0 ? this.spoilTrial(nm, mm, am) : this.failTrialOf(nm, mm, am), void(this.climbed = nm.fromClimbed);
            if (nm.fpsSum += mm, Om || (nm.cleanJudged++, nm.cleanFpsSum += mm), ++nm.judged >= Am.trialWindows) {
              const Qm = nm.cleanJudged > 0,
                Xm = Qm ? nm.cleanFpsSum / nm.cleanJudged : nm.fpsSum / nm.judged;
              if (xm && !this.probeBarMet(Xm, nm.baseFps)) return Qm ? this.failTrialOf(nm, mm, am) : this.spoilTrial(nm, mm, am), void(this.climbed = nm.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: nm.from,
                heldWindows: 0,
                below: nm.fromClimbed
              }, this.lenientUpFps[this.step] = xm ? nm.fpsSum / nm.judged : 0, this.lenientUpAtMs[this.step] = am, this.record(am, mm, "up_kept")
            }
            return
          }
        }
      }
      watch(mm, xm, Qm, am, Xm) {
        const {
          dropping: Om,
          masked: nm
        } = am, gm = this.climbed;
        if (null !== gm && !Om && !nm && ++gm.heldWindows >= Am.heldWindows && (this.climbed = null, this.record(Xm, mm, "held"), this.hooks.held(this.step)), Om ? this.dropRun.add(mm, xm, am) : this.dropRun.reset(), "hold" !== Qm && (this.cleanRun = "rise" === Qm ? this.cleanRun + 1 : 0), Om ? this.probeQuiet = 0 : nm || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(mm, xm, am, Xm)) return;
        const Ym = null !== this.climbed ? Am : Jm,
          cm = this.dropRun;
        if (cm.windows >= (cm.masked ? Ym.maskedWindows : Ym.dropWindows)) {
          const xm = cm.fps(),
            Qm = cm.clean >= Jm.dropWindows && xm < this.noGainFps[this.step] * Zm.heavierShare,
            am = cm.cause(xm);
          this.dropRun.reset();
          const Om = this.climbed;
          if (this.step !== this.causeStep || null !== Om || this.slowReported || (this.slowReported = !0, this.hooks.slow(am)), null !== Om) this.failUp(this.step, Om.from, mm, Xm), this.climbed = Om.below;
          else if (this.step < this.lowest && (Qm || this.waitOver(Xm))) {
            const mm = this.step + 1 === this.gpuBoundRung,
              Qm = mm ? this.rungBlock(am) : null;
            var Km;
            if (null !== Qm) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], Xm + om.cpuBoundWaitMs), void((null === (Km = this.log.at(-1)) || void 0 === Km ? void 0 : Km.why) !== Qm && this.setStep(this.step, xm, Xm, Qm, {
              gain: null,
              afterGain: null,
              ...am
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: xm,
              early: !this.waitOver(Xm),
              judged: new um,
              gpuBound: mm,
              cause: am
            }, this.setStep(this.step + 1, xm, Xm, "down")
          }
          return
        }
        const ym = this.step - 1;
        ym < 0 || Xm < this.upUntilMs[ym] || (this.cleanRun >= (this.climbing ? Am.climbWindows : Am.cleanWindows) ? this.tryUp(mm, Xm, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= km.windows && this.baseCount > 0 && Xm >= this.probeUntilMs[ym] && this.tryUp(mm, Xm, "probe"))
      }
      rungBlock(mm) {
        let {
          mainShare: xm,
          gpuBusy: Qm
        } = mm;
        return null !== xm && xm >= om.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Qm ? "gpu_unread" : Qm < om.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(mm, xm, Qm) {
        const am = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: am,
          probe: "probe" === Qm,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, mm, xm, Qm)
      }
      judgeRung(mm, xm, Qm, am) {
        const Xm = {
          gain: lm(xm, mm.fromFps),
          afterGain: null,
          ...mm.cause
        };
        if (!this.gpuBoundBarMet(xm, mm.fromFps)) return void this.noGainFrom(mm, this.rungNoGainFps(xm, mm.fromFps), am, Xm);
        const {
          from: Om,
          fromFps: nm,
          early: gm
        } = mm;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: Om,
          fromFps: nm,
          early: gm,
          rungFps: xm,
          markFps: Qm,
          evidence: Xm,
          judged: new um
        }, this.setStep(Om, xm, am, "confirm", Xm)
      }
      rungNoGainFps(mm, xm) {
        return Math.min(mm, xm * Jm.keepGain)
      }
      judgingRungTrial(mm, xm, Qm, am, Xm, Om) {
        return Qm === Em ? (this.spoilRungTrial(mm, xm, Om), !1) : (mm.judged.add(xm, Qm, am), !(mm.judged.windows < Xm) && (0 !== mm.judged.clean || (this.spoilRungTrial(mm, xm, Om), !1)))
      }
      spoilRungTrial(mm, xm, Qm) {
        "confirm" === mm.kind ? this.unjudgedDown(mm.from, Qm) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Qm + Bm), this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "spoiled")
      }
      gpuBoundBarMet(mm, xm) {
        const {
          keepGain: Qm,
          cleanShare: am,
          cleanKeepGain: Xm
        } = om;
        return mm >= xm * Qm || mm >= this.lastTargetFps * am && mm >= xm * Xm
      }
      recheckWhenSlow(mm, xm, Qm, am) {
        const Xm = this.rungSlow;
        if (!Qm.dropping) return Xm.reset(), !1;
        if (Xm.add(mm, xm, Qm), Xm.windows < om.releaseDropWindows || am < this.recheckUntilMs) return !1;
        const Om = Xm.fps(),
          nm = this.step;
        return this.watchAt(nm), this.phase = {
          kind: "recheck",
          from: nm,
          rungFps: Om,
          cause: Xm.cause(Om),
          judged: new um
        }, this.setStep(nm - 1, Om, am, "recheck"), !0
      }
      probeBarMet(mm, xm) {
        return 0 === this.probeShare || 0 === xm || mm >= Math.min(xm, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const mm = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((mm, xm) => mm - xm)),
          xm = mm.length >> 1;
        return 0 === mm.length ? 0 : mm.length % 2 === 1 ? mm[xm] : (mm[xm - 1] + mm[xm]) / 2
      }
      waitOver(mm) {
        return !(0 === this.step && null !== this.noGain && mm < this.noGain.untilMs) && mm >= this.downUntilMs[this.step]
      }
      keptAfterDip(mm) {
        return this.keptFps[mm] > 0
      }
      keepDown(mm, xm, Qm, am, Xm) {
        let Om = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = am;
        const nm = this.lenientUpFps[mm];
        nm > 0 && Xm - this.lenientUpAtMs[mm] < Am.lenientFailMs && xm * Am.recoverGain >= nm && this.failTrial(mm, Xm), this.downBackoffMs[mm] = 0, this.noGainFps[mm] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Om && this.record(Xm, Qm, "down_kept"), 0 === mm && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.RK(this.step)
      }
      noGainFrom(mm, xm, Qm, am) {
        var Xm, Om;
        let {
          from: nm,
          fromFps: gm,
          early: Ym
        } = mm, cm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const Km = 0 === nm && this.storesNoGain,
          ym = Km ? null !== (Xm = null === (Om = this.noGain) || void 0 === Om ? void 0 : Om.backoffMs) && void 0 !== Xm ? Xm : 0 : this.downBackoffMs[nm],
          em = 0 === ym ? Bm : Ym ? ym : Math.min(2 * ym, pm),
          Fm = Math.max(gm, xm);
        this.downBackoffMs[nm] = em, this.downUntilMs[nm] = Qm + em, this.noGainFps[nm] = Fm, Km && (this.noGain = {
          untilMs: Qm + em,
          backoffMs: em,
          fps: Fm
        }, this.hooks.noGain(this.noGain)), this.watchAt(nm), this.setStep(nm, xm, Qm, cm, am)
      }
      spoilTrial(mm, xm, Qm) {
        mm.probe && (this.probeUntilMs[this.step] = Qm + Am.failWaitsMs[0]), this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "spoiled")
      }
      failTrialOf(mm, xm, Qm) {
        if (!mm.probe) return void this.failUp(this.step, mm.from, xm, Qm);
        const am = Am.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Qm + am[Math.min(++this.probeFailures[this.step], am.length) - 1], this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "up_failed")
      }
      failUp(mm, xm, Qm, am) {
        this.failTrial(mm, am), this.watchAt(xm), this.setStep(xm, Qm, am, "up_failed")
      }
      failTrial(mm, xm) {
        this.climbing = !1, this.lenientUpFps[mm] = 0;
        const Qm = Am.failWaitsMs;
        this.upUntilMs[mm] = xm + Qm[Math.min(++this.upFailures[mm], Qm.length) - 1], this.hooks.upFailed(mm)
      }
      watchAt(mm) {
        this.phase = {
          kind: "watch"
        }, this.climbed = mm === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(mm, xm, Qm, am, Xm) {
        const Om = mm !== this.step;
        Om && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = mm, this.record(Qm, xm, am, Xm), Om ? (this.slowStartMs = -1, this.resized(Qm), this.hooks.changed(mm, this.log[this.log.length - 1])) : void 0 !== Xm && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(mm, xm, Qm, am) {
        64 === this.log.length && this.log.shift();
        const Xm = {
          atMs: mm,
          step: this.step,
          fps: Math.round(10 * xm) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Qm
        };
        void 0 !== am && (Xm.evidence = am), this.log.push(Xm)
      }
    }
    var im = Qm(39639),
      Wm = Qm(954),
      jm = Qm(857);
    const qm = ["target", "chosen", "stopped", "next_game"],
      zm = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const Lm = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Cm(mm) {
      var xm;
      const Qm = Math.floor(mm + 1e-6),
        am = null !== (xm = Lm[Qm]) && void 0 !== xm ? xm : "many";
      return mm - Qm < .001 ? am : `${am} plus`
    }

    function Rm(mm) {
      let {
        fps: xm,
        targetFps: Qm
      } = mm;
      if (null === xm || null === Qm || Qm <= 0) return "fps unread";
      const {
        cleanShare: am,
        dropShare: Xm
      } = cm.b.target;
      return xm >= Qm * am ? "fps at target" : xm < Qm * Xm ? "fps dropping" : "fps near target"
    }

    function Hm(mm) {
      let {
        dpr: xm,
        displayScale: Qm
      } = mm;
      return null === Qm ? "display scale none" : Math.abs(xm - Qm) < .001 ? "display scale same" : "display scale zoomed"
    }

    function mx() {
      var mm, xm;
      if ("undefined" === typeof document) return !1;
      const Qm = document;
      return null !== (null !== (mm = null !== (xm = Qm.fullscreenElement) && void 0 !== xm ? xm : Qm.webkitFullscreenElement) && void 0 !== mm ? mm : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const xx = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(mm) {
        const xm = !qm.includes(mm) && !zm.includes(mm);
        return !(this.sent.has(mm) || xm && this.governorSent >= 3) && (this.sent.add(mm), xm && this.governorSent++, !0)
      }
    };
    var Qx = Qm(39642);
    const ax = 0,
      Xx = 1;
    class Ox {
      constructor(mm, xm, Qm, am) {
        this.RK = mm, this.target = xm, this.now = Qm, this.hooks = am, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(mm, xm) {
        var Qm, am;
        const Xm = null !== (Qm = null === (am = this.RK) || void 0 === am ? void 0 : am.sharpness) && void 0 !== Qm ? Qm : "coarse_once";
        !mm && xm && this.hooks.mark("coarse_once" === Xm ? "steady_open_unpicked" : "coarse" === Xm ? "steady_open_coarse" : "steady_open_sharp"), (mm || "coarse_once" !== Xm) && this.hold(!0)
      }
      window(mm) {
        let {
          windows: xm,
          masked: Qm,
          dropping: am
        } = mm;
        const Xm = Qm ? 0 : xm;
        this.held ? this.watchPick(Xm, am) : (this.all += xm, this.clean += Xm, null === this.trial ? (this.run = am ? this.run + xm : 0, this.runClean = am ? this.runClean + Xm : 0) : this.trial.clean += Xm)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(mm) {
        if (this.held) return;
        if ("down" === mm) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const xm = this.trialRead();
        this.trial = null, "no_gain" === mm && xm ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var mm;
        if (this.held) return;
        const xm = this.trialRead();
        if (this.trial = null, !xm) return void this.unread();
        const Qm = "coarse_once" === (null === (mm = this.RK) || void 0 === mm ? void 0 : mm.sharpness);
        this.store(Qm ? "coarse" : "coarse_once"), this.hooks.mark(Qm ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Qm)
      }
      stopped() {
        this.run = 0, this.runClean = 0
      }
      disturbed() {
        this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
      }
      reopens() {
        return !this.settled
      }
      trialRead() {
        return null !== this.trial && this.trial.runRead && this.trial.clean >= 2
      }
      pickSharp(mm) {
        this.store(mm ? "sharp_no_gain" : "sharp"), this.hooks.mark(mm ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(mm) {
        this.held = !0, this.settled = mm, this.hooks.hold()
      }
      store(mm) {
        this.RK = {
          target: this.target,
          at: this.now(),
          sharpness: mm
        }, this.hooks.store(this.RK)
      }
      watchPick(mm, xm) {
        var Qm;
        const am = null === (Qm = this.RK) || void 0 === Qm ? void 0 : Qm.sharpness;
        if (!this.settled || "sharp" !== am && "sharp_no_gain" !== am) return;
        if (this.bad = Math.max(0, this.bad + (xm ? mm : -3 * mm)), this.bad < 60) return;
        const Xm = "sharp_no_gain" === am;
        this.store(Xm ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(Xm ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var nx = Qm(6936),
      gx = Qm(3256),
      Yx = Qm(6751),
      vx = Qm(7577),
      cx = Qm(7581);
    const Kx = cm.b.windows.windowMs,
      yx = cm.b.target.maxFps * cm.b.target.dropShare;
    class ex {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(mm, xm, Qm) {
        const am = mm - this.lastMs;
        if (this.lastMs = mm, this.startMs < 0 || am > 15e3) return this.startMs = xm ? mm : -1, this.drawn = 0, void(this.lowMs = 0);
        if (Qm && (this.lowMs += am), !xm) return;
        this.drawn++;
        const Xm = mm - this.startMs;
        Xm < Kx || ((0, cx.d)(Xm, 1e3 * this.drawn / Xm < yx, this.lowMs), this.startMs = mm, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var Fx = Qm(1588),
      bx = Qm(896);
    const Vx = "autoGraphics",
      Dx = "autoGraphicsProbe",
      ux = 6048e5,
      Px = "startScale";

    function tx() {
      return (0, Ym.I)(Xm.e.get("clientEscMenuOptions").pixelScale) * (0, Ym.E)()
    }

    function Jx() {
      return (0, Km.b)() || (0, Vm.h)()
    }

    function Ax() {
      return (0, Km.i)() && !(0, Vm.h)()
    }

    function Zx() {
      const mm = tx(),
        xm = (0, Ym.r)(mm);
      if (Jx()) return function(mm, xm) {
        const Qm = Cx(mm, xm) + 1;
        return mm.slice(Qm < mm.length ? Qm : 0)
      }(xm, mm);
      if (Ax()) {
        const Qm = Cx(xm, mm);
        return xm.slice(Qm, Qm + 2)
      }
      return ox() ? (0, ym.k)(xm, mm) : null === (0, Km.f)() ? xm : xm.slice(Cx(xm, mm))
    }

    function kx() {
      return Jx() || Ax() || (0, bm.j)()
    }

    function ox() {
      return (0, ym.o)() && !kx()
    }

    function Sx(mm) {
      return null === (0, ym.h)() || kx() ? null : (0, ym.c)((0, Ym.r)(mm), mm)
    }
    let Tx = null,
      rx = -1;
    const dx = new Set;

    function sx(mm, xm) {
      dx.has(mm) || (dx.add(mm), (0, Fx.m)(xm))
    }
    let Gx = null;

    function fx() {
      if (null === Gx) {
        const mm = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: xm,
            weakKeepShare: Qm
          } = cm.b.probe;
        if (null === mm) Gx = 0;
        else {
          const am = Number(mm),
            Xm = 1 === am ? (0, gx.h)() ? Qm : xm : am > .5 && am < 1 ? am : 0;
          0 !== am && 0 === Xm && console.warn(`?stepProbe=${mm} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Gx = Xm
        }
      }
      return Gx
    }

    function hx() {
      return fx() > 0 ? Dx : Vx
    }

    function Ux() {
      const mm = Dm.f.getItem(hx());
      return "object" !== typeof mm || null === mm || "string" !== typeof mm.gpu ? null : mm
    }

    function Nx(mm) {
      return {
        untilEpochMs: Date.now() + (mm.untilMs - performance.now()),
        backoffMs: mm.backoffMs,
        fps: mm.fps
      }
    }

    function wx(mm) {
      return void 0 === mm || "number" !== typeof mm.fps ? null : {
        untilMs: performance.now() + (mm.untilEpochMs - Date.now()),
        backoffMs: mm.backoffMs,
        fps: mm.fps
      }
    }
    let Ix = null;

    function Ex() {
      if (null === Ix) {
        const mm = new URLSearchParams(window.location.search).get("msaa");
        Ix = Xm.e.get("clientEscMenuOptions").antiAliasing && ("0" === mm || "1" !== mm && (!(0, gm.d)("antiAliasing") && (0, gx.h)() || !(0, gm.d)("antiAliasing") && (0, Vm.h)()))
      }
      return Ix
    }

    function Bx() {
      return Ex() || (0, nx.i)()
    }

    function px(mm) {
      const xm = "number" === typeof mm ? Date.now() - mm : -1;
      return xm >= 0 && xm < ux
    }
    let lx = null;

    function Mx() {
      return lx ??= (0, Om.getDeviceDefaultPixelScale)(), ix(lx)
    }

    function ix(mm) {
      const xm = Xm.e.get("clientEscMenuOptions");
      return xm.pixelSmoothing && !(0, gm.d)("pixelScale") && xm.pixelScale === mm
    }

    function Wx() {
      var mm;
      const xm = null === (mm = Ux()) || void 0 === mm ? void 0 : mm.steady;
      return (null === xm || void 0 === xm ? void 0 : xm.target) === tx() && px(xm.at) ? xm : null
    }

    function jx() {
      return vx.d.isHeld() || Yx.c.isHeld()
    }
    let qx = null,
      zx = 0;

    function Lx() {
      if (null === qx || zx !== tx()) {
        var mm;
        zx = tx();
        const Qm = Number(null !== (mm = new URLSearchParams(window.location.search).get(Px)) && void 0 !== mm ? mm : ""),
          am = Zx();
        if (Qm > 0 && Qm <= 1) qx = (0, Ym.z)(am, am[0] / Qm);
        else if (Ax()) qx = Math.min("coarse" === (null === (xm = Wx()) || void 0 === xm ? void 0 : xm.sharpness) ? Xx : ax, am.length - 1);
        else {
          const mm = Ux(),
            xm = Cx(am, tx()),
            Qm = !(0, gx.t)() && px(null === mm || void 0 === mm ? void 0 : mm.heldAt) && (null === mm || void 0 === mm ? void 0 : mm.heldTarget) === tx() ? null === mm || void 0 === mm ? void 0 : mm.heldN : void 0;
          qx = "number" === typeof Qm ? Math.min(xm, (0, Ym.z)(am, Qm)) : xm
        }
      }
      var xm;
      return qx
    }

    function Cx(mm, xm) {
      return (0, Ym.z)(mm, (0, Ym.B)(xm))
    }

    function Rx(mm, xm) {
      var Qm;
      const am = xm.indexOf(null !== (Qm = mm.failedUpN) && void 0 !== Qm ? Qm : -1);
      return am >= 0 && px(mm.failedUpAt) ? {
        step: am,
        untilMs: performance.now() + cm.b.stepUp.failWaitsMs[0]
      } : null
    }
    let Hx = null;
    const mQ = new im.d;
    let xQ = !1,
      QQ = "";
    const aQ = new Set;

    function XQ() {
      for (const mm of aQ) mm()
    }

    function OQ() {
      return xQ ? null : (ZQ(), null === Hx ? (null !== lx || null !== (0, Om.peekGpuVendor)() ? Mx() : ix(1)) ? Lx() : null : Mx() ? Hx.currentStep() : null)
    }

    function nQ() {
      const mm = function(mm) {
        return Fm() ? em ? (0, ym.l)(mm) : (0, Ym.B)(mm) : null
      }(tx());
      if (null !== mm) return mm === gQ() ? null : mm;
      const xm = OQ();
      if (null === xm) return null;
      const Qm = Zx(),
        am = Qm[Math.min(xm, Qm.length - 1)];
      return am === gQ() ? null : am
    }

    function gQ() {
      return (0, Ym.v)(Xm.e.get("clientEscMenuOptions").pixelScale, (0, Ym.E)())
    }

    function YQ() {
      if (Ax()) return Zx()[Lx()];
      if (!Jx()) return gQ();
      const mm = Zx();
      return mm[Cx(mm, tx())]
    }

    function vQ() {
      const mm = null === Hx || Fm() ? null : nQ();
      return null !== mm && mm !== YQ()
    }

    function cQ() {
      const mm = null === Hx || Fm() ? null : nQ();
      return null !== mm && mm > YQ()
    }

    function KQ() {
      XQ(), TQ("chosen", oQ())
    }

    function yQ(mm) {
      return aQ.add(mm), () => {
        aQ.delete(mm)
      }
    }

    function eQ(mm, xm, Qm) {
      var Xm;
      if (null !== Hx || xQ || (0, gx.t)()) return;
      const Om = (0, Qx.j)(mm, xm, Qm);
      null !== Om && ((0, gx.u)(Om.vendor), (0, Vm.l)(), "" !== Om.renderer && (0, am.E)(Om.vendor, Om.renderer)), QQ = `${mm}:${(null===Om||void 0===Om?void 0:Om.renderer)||(null===Om||void 0===Om?void 0:Om.vendor)||""}`, (null === (Xm = Ux()) || void 0 === Xm ? void 0 : Xm.gpu) !== QQ && (Dm.f.setItem(hx(), {
        gpu: QQ
      }), qx = null), AQ(), kQ.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var mm, xm;
          null === (mm = Tx) || void 0 === mm || mm.stop(), null === (xm = Hx) || void 0 === xm || xm.hidden()
        } catch (Qm) {
          EQ("hidden", Qm), console.error("The quality steps stopped", Qm)
        }
      }))
    }
    let FQ = 0,
      bQ = !0,
      VQ = !0,
      DQ = null,
      uQ = "";

    function PQ() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function tQ() {
      null !== DQ && null !== Hx && (qx = null, DQ.reopens() && (AQ(Hx.refresh), TQ("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function JQ(mm) {
      VQ && rQ(mm)
    }

    function AQ(mm) {
      var xm;
      const Qm = null !== (xm = Ux()) && void 0 !== xm ? xm : {
          gpu: QQ
        },
        am = Zx();
      FQ = tx();
      const Xm = Lx(),
        nm = Ax();
      bQ = !nm && am[0] === (0, Ym.r)(FQ)[0] && null === (0, Km.f)(), VQ = !nm && !(0, Vm.h)();
      const gm = function(mm, xm, Qm) {
          const am = mm.length - 1;
          if (!(0, Om.isMobile)()) return (0, bm.j)() ? am : Math.max(Qm, (0, Ym.k)(mm, xm));
          const Xm = (0, Ym.z)(mm, (0, Ym.B)(xm));
          return fx() > 0 && (0, gx.h)() ? am : Math.min(am, Math.max(Qm, Xm + cm.b.pixels.mobileRungsBelowStart))
        }(am, FQ, Xm),
        em = function(mm, xm) {
          return ox() && (0, ym.f)((0, Ym.r)(xm), xm) ? mm.length - 1 : null
        }(am, FQ);
      rx = null !== em && void 0 !== em ? em : -1, Tx ??= null === (0, ym.h)() ? null : new ex;
      const Fm = mm => {
        const xm = function(mm, xm) {
          let {
            why: Qm,
            step: am,
            evidence: Xm
          } = mm;
          if (null === xm) return null;
          if ("down" === Qm) return am === xm ? "floor_tried" : null;
          if (void 0 === Xm) return null;
          switch (Qm) {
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
        }(mm, em);
        null !== xm && sx(xm, {
          milestone: "desktop_floor_step",
          value: xm,
          atMs: performance.now()
        })
      };
      Hx = new Mm({
          changed: (mm, xm) => {
            var Qm;
            null === (Qm = DQ) || void 0 === Qm || Qm.changed(xm.why), XQ(), TQ(xm.why, SQ(xm)), Fm(xm)
          },
          judged: mm => {
            TQ(mm.why, SQ(mm), !0), Fm(mm)
          },
          slow: mm => {
            let {
              gpuBusy: xm,
              gpuTimed: Qm,
              mainShare: am
            } = mm;
            sx("slow", {
              milestone: "desktop_floor_slow",
              value: (0, bx.Ac)(xm, Qm, am),
              atMs: performance.now()
            })
          },
          RK: () => {
            var mm;
            null === (mm = DQ) || void 0 === mm || mm.keptCoarse(), JQ({
              heldN: void 0
            })
          },
          held: mm => {
            var xm;
            const Qm = Zx()[mm],
              am = {
                heldN: Qm,
                heldAt: Date.now(),
                heldTarget: tx()
              };
            (null === (xm = Ux()) || void 0 === xm ? void 0 : xm.failedUpN) === Qm && (am.failedUpN = void 0), JQ(am)
          },
          upFailed: mm => {
            JQ({
              failedUpN: Zx()[mm],
              failedUpAt: Date.now()
            })
          },
          noGain: mm => {
            rQ({
              noGain: null === mm ? void 0 : Nx(mm)
            })
          },
          window: mm => {
            var xm;
            null === (xm = DQ) || void 0 === xm || xm.window(mm)
          },
          decided: () => {
            var mm;
            null === (mm = DQ) || void 0 === mm || mm.settle()
          },
          stopped: () => {
            var mm;
            null === (mm = DQ) || void 0 === mm || mm.stopped()
          }
        }, {
          lowest: gm,
          startStep: Xm,
          noGain: bQ ? wx(Qm.noGain) : null,
          storesNoGain: bQ,
          upWait: nm ? null : Rx(Qm, am),
          probeShare: fx(),
          fpsCap: (0, Km.f)(),
          gpuBoundRung: em,
          gpuBoundOnly: "floor075_gpu" === (0, ym.h)(),
          causeStep: Sx(FQ),
          refresh: mm
        }), mQ.reset(), DQ = null, nm && function(mm, xm) {
          DQ = new Ox(Wx(), tx(), Date.now, {
            store: mm => {
              rQ({
                steady: mm
              })
            },
            mark: mm => {
              sx(mm.startsWith("steady_open_") ? "steady_open" : mm, {
                milestone: "steady_picture",
                value: mm,
                atMs: performance.now()
              })
            },
            hold: () => {
              mm.hold()
            }
          }), uQ = PQ(), DQ.start(xm === ax, Mx())
        }(Hx, gm),
        function(mm) {
          const xm = {
            get step() {
              return mm.currentStep()
            },
            get n() {
              var mm;
              return null !== (mm = nQ()) && void 0 !== mm ? mm : gQ()
            },
            get scale() {
              var mm;
              return (0, Ym.r)(tx())[0] / (null !== (mm = nQ()) && void 0 !== mm ? mm : gQ())
            },
            get msaaOff() {
              return Bx()
            },
            get probeShare() {
              return fx()
            },
            log: mm.log,
            windows: mm.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: xm,
            configurable: !0
          })
        }(Hx), XQ()
    }

    function ZQ() {
      if (null !== Hx && tx() !== FQ) {
        const mm = oQ();
        qx = null, AQ(), TQ("target", mm)
      }
    }
    const kQ = new class {
      constructor(mm, xm) {
        this.send = mm, this.read = xm, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const am = this.last;
        null !== am && this.guarded((() => {
          const Xm = this.read();
          if (Qm || Xm.n !== am.n || Xm.target !== am.target) {
            const Qm = "target" === mm && Xm.pixelScale !== am.pixelScale ? "chosen" : mm;
            this.send({
              fromN: am.n,
              toN: Xm.n,
              fromTarget: am.target,
              toTarget: Xm.target,
              pixelScale: Xm.pixelScale,
              why: Qm,
              ...xm
            })
          }
          this.last = Xm
        }))
      }
      guarded(mm) {
        try {
          mm()
        } catch (xm) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", xm)
        }
      }
    }((function(mm) {
      try {
        if (!xx.take(mm.why)) return;
        const xm = function(mm) {
            var xm;
            return {
              ...mm,
              dpr: (0, Ym.j)(),
              displayScale: null !== (xm = (0, Wm.d)()) && void 0 !== xm ? xm : null,
              fullscreen: mx(),
              iframe: (0, jm.h)(),
              pageMs: performance.now()
            }
          }(mm),
          am = function(mm) {
            const {
              fromN: xm,
              toN: Qm,
              why: am,
              fullscreen: Xm,
              iframe: Om
            } = mm;
            return [`pixel n ${Cm(xm)} to ${Cm(Qm)}`, am, Rm(mm), Hm(mm), "fullscreen " + (Xm ? "yes" : "no"), "iframe " + (Om ? "yes" : "no")].join(", ")
          }(xm),
          Xm = function(mm) {
            return {
              why: mm.why,
              fps: null === mm.fps ? "unread" : "read",
              displayScale: null === mm.displayScale ? "none" : "measured",
              fullscreen: String(mm.fullscreen),
              iframe: String(mm.iframe)
            }
          }(xm),
          Om = function(mm) {
            const xm = {
              fromN: mm.fromN,
              toN: mm.toN,
              fromTarget: mm.fromTarget,
              toTarget: mm.toTarget,
              pixelScale: mm.pixelScale,
              dpr: mm.dpr,
              pageMinutes: Math.round(mm.pageMs / 6e4 * 100) / 100
            };
            null !== mm.fps && (xm.fps = mm.fps), null !== mm.targetFps && (xm.targetFps = mm.targetFps), null !== mm.displayScale && (xm.displayScale = mm.displayScale);
            const Qm = mm.evidence;
            return void 0 !== Qm && (null !== Qm.gain && (xm.trialGain = Qm.gain), xm.heldFrames = Qm.heldFrames, xm.gpuTimed = Qm.gpuTimed, null !== Qm.mainShare && (xm.mainShare = Qm.mainShare), null !== Qm.afterGain && (xm.afterGain = Qm.afterGain), null !== Qm.gpuBusy && (xm.gpuBusy = Qm.gpuBusy)), xm
          }(xm);
        Promise.all([Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(173), Qm.e(308)]).then((() => Qm(42237))).then((mm => {
          let {
            reportPixelNChange: Qm
          } = mm;
          Qm(xm.why, am, Xm, Om)
        })).catch((mm => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", mm)
        }))
      } catch (xm) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", xm)
      }
    }), (() => {
      var mm;
      const xm = (0, Ym.I)(Xm.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (mm = nQ()) && void 0 !== mm ? mm : gQ(),
        target: tx(),
        pixelScale: xm,
        auto: Mx()
      }
    }));

    function oQ() {
      var mm, xm, Qm, am, Xm;
      return {
        fps: null !== (mm = null === (xm = Hx) || void 0 === xm || null === (Qm = xm.windows.at(-1)) || void 0 === Qm ? void 0 : Qm.fps) && void 0 !== mm ? mm : null,
        targetFps: null !== (am = null === (Xm = Hx) || void 0 === Xm ? void 0 : Xm.lastTarget()) && void 0 !== am ? am : null
      }
    }

    function SQ(mm) {
      const xm = {
        fps: "left" === mm.why ? null : mm.fps,
        targetFps: mm.targetFps
      };
      return void 0 !== mm.evidence && (xm.evidence = mm.evidence), xm
    }

    function TQ(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Hx && tx() !== FQ || kQ.note(mm, xm, Qm)
    }

    function rQ(mm) {
      Dm.f.setItem(hx(), {
        ...Ux(),
        ...mm,
        gpu: QQ
      })
    }
    let dQ = 0,
      sQ = 0,
      GQ = 0,
      fQ = !1;

    function hQ() {
      dQ++
    }

    function UQ(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (ZQ(), null === Hx) return;
      mm - GQ >= 1e3 && (fQ = dQ - sQ > cm.b.sceneChange.meshesPerSecond, sQ = dQ, GQ = mm);
      const Xm = Mx(),
        Om = kQ.lastAuto();
      var gm;
      if (null !== Om && Xm !== Om && TQ("chosen", oQ()), jx() || Fm()) return null === (gm = Tx) || void 0 === gm || gm.stop(), void Hx.paused(mm);
      const Ym = Qm && !document.hidden;
      null !== Tx && (Ym ? Tx.frame(mm, xm, Xm && Hx.currentStep() === rx) : Tx.stop()), Hx.frame(mm, xm, Ym && Xm, fQ || am > 0 || (0, nm.s)())
    }

    function NQ() {
      var mm, xm;
      return null !== (mm = null === (xm = Hx) || void 0 === xm ? void 0 : xm.wantsCause()) && void 0 !== mm && mm
    }

    function wQ(mm, xm) {
      var Qm;
      mm >= 0 && (null === (Qm = Hx) || void 0 === Qm || Qm.mainWork(mm, xm))
    }

    function IQ(mm, xm) {
      mQ.read(mm, xm) && null !== Hx && Hx.gpuFrames(mQ.timed, mQ.us)
    }

    function EQ(mm, xm) {
      if (xQ) return;
      xQ = !0;
      const am = oQ();
      null !== Hx && (Hx = null, DQ = null, bQ && rQ({
        noGain: void 0
      }));
      try {
        XQ()
      } catch (Xm) {
        console.error("The quality steps' resize to the player's n failed", Xm)
      }
      TQ("stopped", am), Promise.all([Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(173), Qm.e(308)]).then((() => Qm(42237))).then((Qm => {
        let {
          reportQualityStepsThrew: am
        } = Qm;
        am(mm, xm)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", mm)
      }))
    }

    function BQ() {
      var mm;
      null === (mm = Hx) || void 0 === mm || mm.resized(performance.now()), null === DQ || null === Hx || jx() || PQ() === uQ || (uQ = PQ(), Hx.hidden(), DQ.disturbed())
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);