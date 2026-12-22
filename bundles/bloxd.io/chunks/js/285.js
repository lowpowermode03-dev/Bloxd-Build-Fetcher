export const id = 285;
export const ids = [285];
export const modules = {
  39097: (II, LI, eI) => {
    eI.d(LI, {
      e: () => vL,
      h: () => jL,
      i: () => ee,
      l: () => Le,
      n: () => Xe,
      p: () => DL,
      r: () => NL,
      v: () => ZL,
      w: () => iL,
      y: () => Ae,
      B: () => QL
    });
    var AI = eI(936),
      XI = eI(26),
      aI = eI(121),
      KI = eI(2089),
      SI = eI(6778),
      fI = eI(5873),
      GI = eI(5880),
      uI = eI(5867),
      yI = eI(5861),
      TI = eI(5871),
      HI = eI(5886),
      vI = eI(5889),
      cI = eI(42);
    const {
      windows: JI,
      target: BI,
      stepDown: hI,
      stepUp: pI,
      noGain: zI,
      probe: dI
    } = GI.e, CI = 1e3 / 60 * 1.08, wI = 1e3 / 55, mI = 1e3 / 45, UI = 1e3 / 30 * .92, sI = 1e3 / 30 * 1.08;
    class WI {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(II, LI) {
        const eI = II - this.lastMs;
        this.lastMs = II;
        const AI = function(II) {
          if (II <= 0 || II > 100) return -1;
          if (II <= CI) return 0;
          if (II >= wI && II <= mI) return 1;
          return II >= UI && II <= sI ? 2 : -1
        }(eI);
        0 === AI && 2 === this.runBand && LI && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), AI !== this.runBand && (this.runBand = AI, this.runLength = 0), AI < 0 || ++this.runLength < 3 || (0 === AI ? this.votes60++ : 1 === AI ? (this.votesMid++, this.sumMidMs += eI) : (this.votes30++, LI && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function FI(II, LI, eI) {
      const {
        fast: AI,
        masked: XI,
        longFrame: aI,
        paced: KI
      } = II;
      return !aI && (AI && !KI || LI) ? XI && !eI ? "hold" : "rise" : XI ? II.dropping ? "break" : "hold" : (aI ? AI || LI : AI && !eI) ? "hold" : "break"
    }
    const lI = JI.windowMs,
      nI = JI.settleMs,
      DI = JI.graceMs,
      OI = JI.minIntervals,
      MI = 1e3 * OI / lI,
      NI = Math.floor(1e4 / lI),
      ZI = zI.backoffMs,
      jI = zI.maxMs;
    class QI {
      constructor(II, LI) {
        let {
          lowest: eI,
          startStep: AI = 0,
          noGain: XI = null,
          storesNoGain: aI = !0,
          upWait: KI = null,
          probeShare: SI = 0,
          fpsCap: fI = null
        } = LI;
        this.hooks = II, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(dI.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new WI, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(BI.maxFps, null !== fI && void 0 !== fI ? fI : BI.maxFps), this.lastTargetFps = this.maxFps, this.lowest = eI, this.probeShare = SI, this.step = Math.min(AI, eI), this.storesNoGain = aI, this.noGain = aI ? XI : null, this.climbing = this.step > 0;
        const GI = eI + 1;
        this.downUntilMs = new Array(GI).fill(0), this.downBackoffMs = new Array(GI).fill(0), this.noGainFps = new Array(GI).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(GI).fill(0), this.lenientUpFps = new Array(GI).fill(0), this.lenientUpAtMs = new Array(GI).fill(0), this.upFailures = new Array(GI).fill(0), this.upUntilMs = new Array(GI).fill(0), this.probeFailures = new Array(GI).fill(0), this.probeUntilMs = new Array(GI).fill(0), null !== KI && KI.step >= 0 && KI.step < GI && (this.upUntilMs[KI.step] = KI.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(II, eI && !AI), !eI) return void this.leave(II);
        const XI = II - this.lastFrameMs,
          aI = this.resizeStall(II);
        if (XI > 2e3 && !aI && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = II, this.quietUntilMs = Math.max(this.quietUntilMs, II + DI), this.graceUntilMs = II + DI, this.windowStartMs = -1, void(this.slowStartMs = -1);
        XI > 500 && (this.hitch(II), aI && (this.slowStartMs = -1)), this.lastFrameMs = II, II >= this.quietUntilMs && this.countWindow(II, LI, AI) || LI && II >= this.graceUntilMs && this.countSlow(II, AI)
      }
      countWindow(II, LI, eI) {
        if (this.windowStartMs < 0) return !!LI && (this.windowStartMs = II, this.lastDrawnMs = II, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = eI, !1);
        if (this.windowMasked ||= eI, !LI) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, II - this.lastDrawnMs), this.lastDrawnMs = II;
        const AI = II - this.windowStartMs;
        if (AI < lI) return !1;
        const XI = this.windowIntervals,
          aI = 1e3 * XI / AI,
          KI = this.windowHeld,
          SI = this.windowMaxIntervalMs,
          fI = this.windowMasked;
        if (this.windowStartMs = -1, XI < OI) return !1;
        this.slowStartMs = -1;
        const GI = this.targetFps();
        return this.decide(aI, 1, {
          fast: aI >= GI * BI.cleanShare,
          dropping: aI < GI * BI.dropShare,
          masked: fI,
          longFrame: SI > BI.cleanMaxIntervalMs,
          paced: KI > BI.maxHeldFrames && aI < .999 * GI
        }, II), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(II, LI) {
        if (this.slowStartMs < 0) return this.slowStartMs = II, this.slowIntervals = 0, void(this.slowMasked = LI);
        this.slowMasked ||= LI, this.slowIntervals++;
        const eI = II - this.slowStartMs;
        if (eI < 1e4) return;
        const AI = 1e3 * this.slowIntervals / eI,
          XI = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(II, LI), AI < MI && (this.windowStartMs = -1, this.decide(AI, NI, {
          fast: !1,
          dropping: !0,
          masked: XI,
          longFrame: !1,
          paced: !1
        }, II))
      }
      resizeStall(II) {
        return this.lastFrameMs - this.resizedMs <= nI && II - this.lastFrameMs <= 15e3
      }
      paused(II) {
        this.refresh.frame(II, !1), II - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, II + DI), this.graceUntilMs = II + DI), this.lastFrameMs = II, this.slowStartMs = -1, this.hitch(II)
      }
      resized(II) {
        this.resizedMs = II, this.hitch(II)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(II) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(II))
      }
      hitch(II) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, II + nI)
      }
      left(II) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const LI = this.phase;
        "watch" !== LI.kind && (this.phase = {
          kind: "watch"
        }, "down" === LI.kind && (this.downUntilMs[LI.from] = II + ZI, this.noGainFps[LI.from] = 0, 0 === LI.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, II + ZI)
        })), this.setStep(LI.from, 0, II, "left"), "up" === LI.kind && (this.climbed = LI.fromClimbed))
      }
      decide(II, LI, eI, AI) {
        const {
          dropping: XI,
          masked: aI
        } = eI;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: AI,
          step: this.step,
          fps: Math.round(10 * II) / 10,
          windows: LI,
          masked: aI,
          dropping: XI
        });
        const KI = this.phase;
        switch (KI.kind) {
          case "watch": {
            aI || 1 !== LI || (this.baseFps[this.baseNext] = II, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const KI = !XI && this.keptAfterDip(this.step) && II >= this.keptFps[this.step] * pI.recoverGain;
            return void this.watch(II, LI, FI(eI, KI, !1), XI, aI, AI)
          }
          case "down": {
            if (KI.judged += LI, KI.fpsSum += II * LI, KI.minFps = Math.min(KI.minFps, II), aI || (KI.clean += LI, KI.cleanFpsSum += II * LI, KI.cleanMinFps = Math.min(KI.cleanMinFps, II)), KI.judged < hI.judgeWindows) return;
            const eI = KI.clean > 0 ? KI.cleanFpsSum / KI.clean : KI.fpsSum / KI.judged;
            if (eI >= KI.fromFps * hI.keepGain) {
              const II = KI.clean > 0 ? KI.cleanMinFps : KI.minFps;
              this.keepDown(KI.from, KI.fromFps, eI, Math.min(II, KI.fromFps * hI.keepGain), AI)
            } else this.noGainFrom(KI, eI, AI);
            return
          }
          case "up": {
            const LI = this.keptAfterDip(KI.from),
              SI = FI(eI, LI && !XI, !0);
            if ("hold" === SI && (KI.maskedHolds += aI ? 1 : 0, ++KI.holds <= pI.trialHoldWindows)) return;
            if ("rise" !== SI) return aI || "hold" === SI && KI.maskedHolds > 0 ? this.spoilTrial(KI, II, AI) : this.failTrialOf(KI, II, AI), void(this.climbed = KI.fromClimbed);
            if (KI.fpsSum += II, aI || (KI.cleanJudged++, KI.cleanFpsSum += II), ++KI.judged >= pI.trialWindows) {
              const eI = KI.cleanJudged > 0,
                XI = eI ? KI.cleanFpsSum / KI.cleanJudged : KI.fpsSum / KI.judged;
              if (LI && !this.probeBarMet(XI, KI.baseFps)) return eI ? this.failTrialOf(KI, II, AI) : this.spoilTrial(KI, II, AI), void(this.climbed = KI.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: KI.from,
                heldWindows: 0,
                below: KI.fromClimbed
              }, this.lenientUpFps[this.step] = LI ? KI.fpsSum / KI.judged : 0, this.lenientUpAtMs[this.step] = AI, this.record(AI, II, "up_kept")
            }
            return
          }
        }
      }
      watch(II, LI, eI, AI, XI, aI) {
        const KI = this.climbed;
        null !== KI && !AI && !XI && ++KI.heldWindows >= pI.heldWindows && (this.climbed = null, this.record(aI, II, "held"), this.hooks.held(this.step)), AI ? (this.dropRun += LI, this.dropRunFpsSum += II * LI, this.dropRunMasked ||= XI, XI || (this.dropRunClean += LI, this.dropRunCleanFpsSum += II * LI)) : this.resetDropRun(), "hold" !== eI && (this.cleanRun = "rise" === eI ? this.cleanRun + 1 : 0), AI ? this.probeQuiet = 0 : XI || this.probeQuiet++;
        const SI = null !== this.climbed ? pI : hI;
        if (this.dropRun >= (this.dropRunMasked ? SI.maskedWindows : SI.dropWindows)) {
          const LI = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            eI = this.dropRunClean >= hI.dropWindows && LI < this.noGainFps[this.step] * zI.heavierShare;
          this.resetDropRun();
          const AI = this.climbed;
          return void(null !== AI ? (this.failUp(this.step, AI.from, II, aI), this.climbed = AI.below) : this.step < this.lowest && (eI || this.waitOver(aI)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: LI,
            early: !this.waitOver(aI),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, LI, aI, "down")))
        }
        const fI = this.step - 1;
        fI < 0 || aI < this.upUntilMs[fI] || (this.cleanRun >= (this.climbing ? pI.climbWindows : pI.cleanWindows) ? this.tryUp(II, aI, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= dI.windows && this.baseCount > 0 && aI >= this.probeUntilMs[fI] && this.tryUp(II, aI, "probe"))
      }
      tryUp(II, LI, eI) {
        const AI = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: AI,
          probe: "probe" === eI,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, II, LI, eI)
      }
      probeBarMet(II, LI) {
        return 0 === this.probeShare || 0 === LI || II >= Math.min(LI, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const II = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((II, LI) => II - LI)),
          LI = II.length >> 1;
        return 0 === II.length ? 0 : II.length % 2 === 1 ? II[LI] : (II[LI - 1] + II[LI]) / 2
      }
      waitOver(II) {
        return !(0 === this.step && null !== this.noGain && II < this.noGain.untilMs) && II >= this.downUntilMs[this.step]
      }
      keptAfterDip(II) {
        return this.keptFps[II] > 0
      }
      keepDown(II, LI, eI, AI, XI) {
        this.watchAt(this.step), this.keptFps[this.step] = AI;
        const aI = this.lenientUpFps[II];
        aI > 0 && XI - this.lenientUpAtMs[II] < pI.lenientFailMs && LI * pI.recoverGain >= aI && this.failTrial(II, XI), this.downBackoffMs[II] = 0, this.noGainFps[II] = 0, this.record(XI, eI, "down_kept"), 0 === II && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.my(this.step)
      }
      noGainFrom(II, LI, eI) {
        var AI, XI;
        let {
          from: aI,
          fromFps: KI,
          early: SI
        } = II;
        const fI = 0 === aI && this.storesNoGain,
          GI = fI ? null !== (AI = null === (XI = this.noGain) || void 0 === XI ? void 0 : XI.backoffMs) && void 0 !== AI ? AI : 0 : this.downBackoffMs[aI],
          uI = 0 === GI ? ZI : SI ? GI : Math.min(2 * GI, jI),
          yI = Math.max(KI, LI);
        this.downBackoffMs[aI] = uI, this.downUntilMs[aI] = eI + uI, this.noGainFps[aI] = yI, fI && (this.noGain = {
          untilMs: eI + uI,
          backoffMs: uI,
          fps: yI
        }, this.hooks.noGain(this.noGain)), this.watchAt(aI), this.setStep(aI, LI, eI, "no_gain")
      }
      spoilTrial(II, LI, eI) {
        II.probe && (this.probeUntilMs[this.step] = eI + pI.failWaitsMs[0]), this.watchAt(II.from), this.setStep(II.from, LI, eI, "spoiled")
      }
      failTrialOf(II, LI, eI) {
        if (!II.probe) return void this.failUp(this.step, II.from, LI, eI);
        const AI = pI.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = eI + AI[Math.min(++this.probeFailures[this.step], AI.length) - 1], this.watchAt(II.from), this.setStep(II.from, LI, eI, "up_failed")
      }
      failUp(II, LI, eI, AI) {
        this.failTrial(II, AI), this.watchAt(LI), this.setStep(LI, eI, AI, "up_failed")
      }
      failTrial(II, LI) {
        this.climbing = !1, this.lenientUpFps[II] = 0;
        const eI = pI.failWaitsMs;
        this.upUntilMs[II] = LI + eI[Math.min(++this.upFailures[II], eI.length) - 1], this.hooks.upFailed(II)
      }
      watchAt(II) {
        this.phase = {
          kind: "watch"
        }, this.climbed = II === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(II, LI, eI, AI) {
        const XI = II !== this.step;
        XI && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = II, this.record(eI, LI, AI), XI && (this.slowStartMs = -1, this.resized(eI), this.hooks.changed(II, this.log[this.log.length - 1]))
      }
      record(II, LI, eI) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: II,
          step: this.step,
          fps: Math.round(10 * LI) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: eI
        })
      }
    }
    var iI = eI(954),
      VI = eI(844);
    const EI = ["target", "chosen", "stopped"];
    const xI = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function YI(II) {
      var LI;
      const eI = Math.floor(II + 1e-6),
        AI = null !== (LI = xI[eI]) && void 0 !== LI ? LI : "many";
      return II - eI < .001 ? AI : `${AI} plus`
    }

    function rI(II) {
      let {
        fps: LI,
        targetFps: eI
      } = II;
      if (null === LI || null === eI || eI <= 0) return "fps unread";
      const {
        cleanShare: AI,
        dropShare: XI
      } = GI.e.target;
      return LI >= eI * AI ? "fps at target" : LI < eI * XI ? "fps dropping" : "fps near target"
    }

    function RI(II) {
      let {
        dpr: LI,
        displayScale: eI
      } = II;
      return null === eI ? "display scale none" : Math.abs(LI - eI) < .001 ? "display scale same" : "display scale zoomed"
    }

    function qI() {
      var II, LI;
      if ("undefined" === typeof document) return !1;
      const eI = document;
      return null !== (null !== (II = null !== (LI = eI.fullscreenElement) && void 0 !== LI ? LI : eI.webkitFullscreenElement) && void 0 !== II ? II : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const tI = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(II) {
        const LI = !EI.includes(II);
        return !(this.sent.has(II) || LI && this.governorSent >= 3) && (this.sent.add(II), LI && this.governorSent++, !0)
      }
    };
    var gI = eI(39106),
      PI = eI(3054),
      bI = eI(5934),
      kI = eI(6751);
    const oI = "autoGraphics",
      IL = "autoGraphicsProbe",
      LL = 6048e5,
      eL = "startScale";

    function AL() {
      return (0, fI.G)(XI.e.get("clientEscMenuOptions").pixelScale) * (0, fI.E)()
    }

    function XL() {
      return (0, yI.c)() || (0, vI.j)()
    }

    function aL() {
      const II = AL(),
        LI = (0, fI.r)(II);
      return XL() ? function(II, LI) {
        const eI = CL(II, LI) + 1;
        return II.slice(eI < II.length ? eI : 0)
      }(LI, II) : (0, TI.j)() && !(0, HI.g)() ? (0, TI.f)(LI, II) : null === (0, yI.f)() ? LI : LI.slice(CL(LI, II))
    }
    let KL = null;

    function SL() {
      if (null === KL) {
        const II = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: LI,
            weakKeepShare: eI
          } = GI.e.probe;
        if (null === II) KL = {
          share: (0, uI.f)() ? eI : 0,
          byUrl: !1
        };
        else {
          const AI = Number(II),
            XI = 1 === AI ? (0, PI.e)() ? eI : LI : AI > .5 && AI < 1 ? AI : 0;
          0 !== AI && 0 === XI && console.warn(`?stepProbe=${II} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), KL = {
            share: XI,
            byUrl: XI > 0
          }
        }
      }
      return KL
    }

    function fL() {
      return SL().share
    }

    function GL() {
      return SL().byUrl ? IL : oI
    }

    function uL() {
      const II = cI.g.getItem(GL());
      return "object" !== typeof II || null === II || "string" !== typeof II.gpu ? null : II
    }

    function yL(II) {
      return {
        untilEpochMs: Date.now() + (II.untilMs - performance.now()),
        backoffMs: II.backoffMs,
        fps: II.fps
      }
    }

    function TL(II) {
      return void 0 === II || "number" !== typeof II.fps ? null : {
        untilMs: performance.now() + (II.untilEpochMs - Date.now()),
        backoffMs: II.backoffMs,
        fps: II.fps
      }
    }
    let HL = null;

    function vL() {
      if (null === HL) {
        const II = new URLSearchParams(window.location.search).get("msaa");
        HL = XI.e.get("clientEscMenuOptions").antiAliasing && ("0" === II || "1" !== II && (!(0, SI.h)("antiAliasing") && (0, PI.e)() || !(0, SI.h)("antiAliasing") && (0, vI.j)()))
      }
      return HL
    }

    function cL(II) {
      const LI = "number" === typeof II ? Date.now() - II : -1;
      return LI >= 0 && LI < LL
    }
    let JL = null;

    function BL() {
      return JL ??= (0, aI.getDeviceDefaultPixelScale)(), hL(JL)
    }

    function hL(II) {
      const LI = XI.e.get("clientEscMenuOptions");
      return LI.pixelSmoothing && !(0, SI.h)("pixelScale") && LI.pixelScale === II
    }
    let pL = null,
      zL = 0;

    function dL() {
      if (null === pL || zL !== AL()) {
        var II;
        zL = AL();
        const LI = Number(null !== (II = new URLSearchParams(window.location.search).get(eL)) && void 0 !== II ? II : ""),
          eI = aL();
        if (LI > 0 && LI <= 1) pL = (0, fI.z)(eI, eI[0] / LI);
        else {
          const II = uL(),
            LI = CL(eI, AL()),
            AI = !(0, PI.h)() && cL(null === II || void 0 === II ? void 0 : II.heldAt) && (null === II || void 0 === II ? void 0 : II.heldTarget) === AL() ? null === II || void 0 === II ? void 0 : II.heldN : void 0;
          pL = "number" === typeof AI ? Math.min(LI, (0, fI.z)(eI, AI)) : LI
        }
      }
      return pL
    }

    function CL(II, LI) {
      return (0, fI.z)(II, (0, fI.C)(LI))
    }

    function wL(II, LI, eI) {
      const AI = II.length - 1;
      if (!(0, aI.isMobile)()) return (0, HI.g)() ? AI : Math.max(eI, (0, fI.l)(II, LI));
      const XI = (0, fI.z)(II, (0, fI.C)(LI));
      return fL() > 0 && ((0, PI.e)() || (0, uI.f)()) ? AI : Math.min(AI, Math.max(eI, XI + GI.e.pixels.mobileRungsBelowStart))
    }

    function mL(II, LI) {
      var eI;
      const AI = LI.indexOf(null !== (eI = II.failedUpN) && void 0 !== eI ? eI : -1);
      return AI >= 0 && cL(II.failedUpAt) ? {
        step: AI,
        untilMs: performance.now() + GI.e.stepUp.failWaitsMs[0]
      } : null
    }
    let UL = null,
      sL = !1,
      WL = "";
    const FL = new Set;

    function lL() {
      for (const II of FL) II()
    }

    function nL() {
      return sL ? null : (RL(), null === UL ? (null !== JL || null !== (0, aI.peekGpuVendor)() ? BL() : hL(1)) ? dL() : null : BL() ? UL.currentStep() : null)
    }

    function DL() {
      const II = nL();
      if (null === II) return null;
      const LI = aL(),
        eI = LI[Math.min(II, LI.length - 1)];
      return eI === OL() ? null : eI
    }

    function OL() {
      return (0, fI.v)(XI.e.get("clientEscMenuOptions").pixelScale, (0, fI.E)())
    }

    function ML() {
      if (!XL()) return OL();
      const II = aL();
      return II[CL(II, AL())]
    }

    function NL() {
      const II = null === UL ? null : DL();
      return null !== II && II !== ML()
    }

    function ZL() {
      const II = null === UL ? null : DL();
      return null !== II && II > ML()
    }

    function jL() {
      lL(), gL("chosen", tL())
    }

    function QL(II) {
      return FL.add(II), () => {
        FL.delete(II)
      }
    }

    function iL(II, LI, eI) {
      var XI;
      if (null !== UL || sL || (0, PI.h)()) return;
      const aI = (0, gI.d)(II, LI, eI);
      null !== aI && ((0, PI.l)(aI.vendor), (0, vI.n)(), "" !== aI.renderer && (0, AI.D)(aI.vendor, aI.renderer)), WL = `${II}:${(null===aI||void 0===aI?void 0:aI.renderer)||(null===aI||void 0===aI?void 0:aI.vendor)||""}`, (null === (XI = uL()) || void 0 === XI ? void 0 : XI.gpu) !== WL && (cI.g.setItem(GL(), {
        gpu: WL
      }), pL = null), rL(), qL.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var II;
          null === (II = UL) || void 0 === II || II.hidden()
        } catch (LI) {
          Ae(), console.error("The quality steps stopped", LI)
        }
      }))
    }
    let VL = 0,
      EL = !0,
      xL = !0;

    function YL(II) {
      xL && PL(II)
    }

    function rL() {
      var II;
      const LI = null !== (II = uL()) && void 0 !== II ? II : {
          gpu: WL
        },
        eI = aL();
      VL = AL();
      const AI = dL();
      EL = eI[0] === (0, fI.r)(VL)[0] && null === (0, yI.f)(), xL = !(0, vI.j)(), UL = new QI({
          changed: (II, LI) => {
            lL(), gL(LI.why, {
              fps: "left" === LI.why ? null : LI.fps,
              targetFps: LI.targetFps
            })
          },
          my: () => {
            YL({
              heldN: void 0
            })
          },
          held: II => {
            var LI;
            const eI = aL()[II],
              AI = {
                heldN: eI,
                heldAt: Date.now(),
                heldTarget: AL()
              };
            (null === (LI = uL()) || void 0 === LI ? void 0 : LI.failedUpN) === eI && (AI.failedUpN = void 0), YL(AI)
          },
          upFailed: II => {
            YL({
              failedUpN: aL()[II],
              failedUpAt: Date.now()
            })
          },
          noGain: II => {
            PL({
              noGain: null === II ? void 0 : yL(II)
            })
          }
        }, {
          lowest: wL(eI, VL, AI),
          startStep: AI,
          noGain: EL ? TL(LI.noGain) : null,
          storesNoGain: EL,
          upWait: mL(LI, eI),
          probeShare: fL(),
          fpsCap: (0, yI.f)()
        }),
        function(II) {
          const LI = {
            get step() {
              return II.currentStep()
            },
            get n() {
              var II;
              return null !== (II = DL()) && void 0 !== II ? II : OL()
            },
            get scale() {
              var II;
              return (0, fI.r)(AL())[0] / (null !== (II = DL()) && void 0 !== II ? II : OL())
            },
            get msaaOff() {
              return vL()
            },
            get probeShare() {
              return fL()
            },
            log: II.log,
            windows: II.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: LI,
            configurable: !0
          })
        }(UL), lL()
    }

    function RL() {
      if (null !== UL && AL() !== VL) {
        const II = tL();
        pL = null, rL(), gL("target", II)
      }
    }
    const qL = new class {
      constructor(II, LI) {
        this.send = II, this.read = LI, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(II, LI) {
        const eI = this.last;
        null !== eI && this.guarded((() => {
          const AI = this.read();
          if (AI.n !== eI.n || AI.target !== eI.target) {
            const XI = "target" === II && AI.pixelScale !== eI.pixelScale ? "chosen" : II;
            this.send({
              fromN: eI.n,
              toN: AI.n,
              fromTarget: eI.target,
              toTarget: AI.target,
              pixelScale: AI.pixelScale,
              why: XI,
              ...LI
            })
          }
          this.last = AI
        }))
      }
      guarded(II) {
        try {
          II()
        } catch (LI) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", LI)
        }
      }
    }((function(II) {
      try {
        if (!tI.take(II.why)) return;
        const LI = function(II) {
            var LI;
            return {
              ...II,
              dpr: (0, fI.i)(),
              displayScale: null !== (LI = (0, iI.e)()) && void 0 !== LI ? LI : null,
              fullscreen: qI(),
              iframe: (0, VI.g)(),
              pageMs: performance.now()
            }
          }(II),
          AI = function(II) {
            const {
              fromN: LI,
              toN: eI,
              why: AI,
              fullscreen: XI,
              iframe: aI
            } = II;
            return [`pixel n ${YI(LI)} to ${YI(eI)}`, AI, rI(II), RI(II), "fullscreen " + (XI ? "yes" : "no"), "iframe " + (aI ? "yes" : "no")].join(", ")
          }(LI),
          XI = function(II) {
            return {
              why: II.why,
              fps: null === II.fps ? "unread" : "read",
              displayScale: null === II.displayScale ? "none" : "measured",
              fullscreen: String(II.fullscreen),
              iframe: String(II.iframe)
            }
          }(LI),
          aI = function(II) {
            const LI = {
              fromN: II.fromN,
              toN: II.toN,
              fromTarget: II.fromTarget,
              toTarget: II.toTarget,
              pixelScale: II.pixelScale,
              dpr: II.dpr,
              pageMinutes: Math.round(II.pageMs / 6e4 * 100) / 100
            };
            return null !== II.fps && (LI.fps = II.fps), null !== II.targetFps && (LI.targetFps = II.targetFps), null !== II.displayScale && (LI.displayScale = II.displayScale), LI
          }(LI);
        Promise.all([eI.e(104), eI.e(119), eI.e(303), eI.e(203), eI.e(168)]).then((() => eI(41746))).then((II => {
          let {
            reportPixelNChange: eI
          } = II;
          eI(LI.why, AI, XI, aI)
        })).catch((II => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", II)
        }))
      } catch (LI) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", LI)
      }
    }), (() => {
      var II;
      const LI = (0, fI.G)(XI.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (II = DL()) && void 0 !== II ? II : OL(),
        target: AL(),
        pixelScale: LI,
        auto: BL()
      }
    }));

    function tL() {
      var II, LI, eI, AI, XI;
      return {
        fps: null !== (II = null === (LI = UL) || void 0 === LI || null === (eI = LI.windows.at(-1)) || void 0 === eI ? void 0 : eI.fps) && void 0 !== II ? II : null,
        targetFps: null !== (AI = null === (XI = UL) || void 0 === XI ? void 0 : XI.lastTarget()) && void 0 !== AI ? AI : null
      }
    }

    function gL(II, LI) {
      null !== UL && AL() !== VL || qL.note(II, LI)
    }

    function PL(II) {
      cI.g.setItem(GL(), {
        ...uL(),
        ...II,
        gpu: WL
      })
    }
    let bL = 0,
      kL = 0,
      oL = 0,
      Ie = !1;

    function Le() {
      bL++
    }

    function ee(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (RL(), null === UL) return;
      II - oL >= 1e3 && (Ie = bL - kL > GI.e.sceneChange.meshesPerSecond, kL = bL, oL = II);
      const XI = BL(),
        aI = qL.lastAuto();
      null !== aI && XI !== aI && gL("chosen", tL()), kI.e.isHeld() || bI.c.isHeld() ? UL.paused(II) : UL.frame(II, LI, eI && !document.hidden && XI, Ie || AI > 0 || (0, KI.x)())
    }

    function Ae() {
      if (sL) return;
      sL = !0;
      const II = tL();
      null !== UL && (UL = null, EL && PL({
        noGain: void 0
      }));
      try {
        lL()
      } catch (LI) {
        console.error("The quality steps' resize to the player's n failed", LI)
      }
      gL("stopped", II)
    }

    function Xe() {
      var II;
      null === (II = UL) || void 0 === II || II.resized(performance.now())
    }
  },
  39106: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI
    });
    var AI = eI(121),
      XI = eI(784);

    function aI(II, LI, eI) {
      if ("webgpu" === II) return eI ? ((0, AI.seedGpuVendor)(eI), {
        vendor: eI,
        renderer: ""
      }) : null;
      try {
        const eI = function(II, LI) {
          if ("transferControlToOffscreen" in LI) return "webgl" === II ? LI.getContext("webgl2") : LI.getContext("webgl");
          return LI.getContext("webgl2")
        }(II, LI);
        "webgl" === II && eI && (0, XI.C)(eI);
        const aI = null === eI || void 0 === eI ? void 0 : eI.getExtension("WEBGL_debug_renderer_info");
        if (eI && aI) {
          const II = String(eI.getParameter(aI.UNMASKED_VENDOR_WEBGL)),
            LI = String(eI.getParameter(aI.UNMASKED_RENDERER_WEBGL));
          return (0, AI.seedGpuVendor)(II), (0, XI.F)(II, LI), {
            vendor: II,
            renderer: LI
          }
        }
        eI && (0, XI.F)(String(eI.getParameter(eI.VENDOR)), String(eI.getParameter(eI.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);