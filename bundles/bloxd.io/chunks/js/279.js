export const id = 279;
export const ids = [279];
export const modules = {
  38731: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => Mm,
      g: () => Wm,
      k: () => uX,
      m: () => XX,
      p: () => pX,
      s: () => Rm,
      t: () => Km,
      u: () => gm,
      x: () => Nm,
      A: () => OX,
      B: () => xm
    });
    var uE = XE(981),
      OE = XE(25),
      pE = XE(129),
      lE = XE(2200),
      UE = XE(6960),
      DE = XE(5862),
      qE = XE(5866),
      CE = XE(6041),
      IE = XE(6037),
      cE = XE(6053),
      LE = XE(6060),
      ME = XE(6069),
      eE = XE(51);
    const {
      windows: AE,
      target: PE,
      stepDown: oE,
      stepUp: JE,
      noGain: TE,
      probe: yE
    } = qE.b, bE = 1e3 / 60 * 1.08, HE = 1e3 / 55, hE = 1e3 / 45, jE = 1e3 / 30 * .92, zE = 1e3 / 30 * 1.08;
    class QE {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(EE, mE) {
        const XE = EE - this.lastMs;
        this.lastMs = EE;
        const uE = function(EE) {
          if (EE <= 0 || EE > 100) return -1;
          if (EE <= bE) return 0;
          if (EE >= HE && EE <= hE) return 1;
          return EE >= jE && EE <= zE ? 2 : -1
        }(XE);
        0 === uE && 2 === this.runBand && mE && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), uE !== this.runBand && (this.runBand = uE, this.runLength = 0), uE < 0 || ++this.runLength < 3 || (0 === uE ? this.votes60++ : 1 === uE ? (this.votesMid++, this.sumMidMs += XE) : (this.votes30++, mE && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function SE(EE, mE, XE) {
      const {
        fast: uE,
        masked: OE,
        longFrame: pE,
        paced: lE
      } = EE;
      return !pE && (uE && !lE || mE) ? OE && !XE ? "hold" : "rise" : OE ? EE.dropping ? "break" : "hold" : (pE ? uE || mE : uE && !XE) ? "hold" : "break"
    }
    const iE = AE.windowMs,
      sE = AE.settleMs,
      RE = AE.graceMs,
      BE = AE.minIntervals,
      fE = 1e3 * BE / iE,
      KE = Math.floor(1e4 / iE),
      gE = TE.backoffMs,
      WE = TE.maxMs;
    class xE {
      constructor(EE, mE) {
        let {
          lowest: XE,
          startStep: uE = 0,
          noGain: OE = null,
          storesNoGain: pE = !0,
          upWait: lE = null,
          probeShare: UE = 0,
          fpsCap: DE = null
        } = mE;
        this.hooks = EE, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(yE.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new QE, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(PE.maxFps, null !== DE && void 0 !== DE ? DE : PE.maxFps), this.lastTargetFps = this.maxFps, this.lowest = XE, this.probeShare = UE, this.step = Math.min(uE, XE), this.storesNoGain = pE, this.noGain = pE ? OE : null, this.climbing = this.step > 0;
        const qE = XE + 1;
        this.downUntilMs = new Array(qE).fill(0), this.downBackoffMs = new Array(qE).fill(0), this.noGainFps = new Array(qE).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(qE).fill(0), this.lenientUpFps = new Array(qE).fill(0), this.lenientUpAtMs = new Array(qE).fill(0), this.upFailures = new Array(qE).fill(0), this.upUntilMs = new Array(qE).fill(0), this.probeFailures = new Array(qE).fill(0), this.probeUntilMs = new Array(qE).fill(0), null !== lE && lE.step >= 0 && lE.step < qE && (this.upUntilMs[lE.step] = lE.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(EE, XE && !uE), !XE) return void this.leave(EE);
        const OE = EE - this.lastFrameMs,
          pE = this.resizeStall(EE);
        if (OE > 2e3 && !pE && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = EE, this.quietUntilMs = Math.max(this.quietUntilMs, EE + RE), this.graceUntilMs = EE + RE, this.windowStartMs = -1, void(this.slowStartMs = -1);
        OE > 500 && (this.hitch(EE), pE && (this.slowStartMs = -1)), this.lastFrameMs = EE, EE >= this.quietUntilMs && this.countWindow(EE, mE, uE) || mE && EE >= this.graceUntilMs && this.countSlow(EE, uE)
      }
      countWindow(EE, mE, XE) {
        if (this.windowStartMs < 0) return !!mE && (this.windowStartMs = EE, this.lastDrawnMs = EE, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = XE, !1);
        if (this.windowMasked ||= XE, !mE) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, EE - this.lastDrawnMs), this.lastDrawnMs = EE;
        const uE = EE - this.windowStartMs;
        if (uE < iE) return !1;
        const OE = this.windowIntervals,
          pE = 1e3 * OE / uE,
          lE = this.windowHeld,
          UE = this.windowMaxIntervalMs,
          DE = this.windowMasked;
        if (this.windowStartMs = -1, OE < BE) return !1;
        this.slowStartMs = -1;
        const qE = this.targetFps();
        return this.decide(pE, 1, {
          fast: pE >= qE * PE.cleanShare,
          dropping: pE < qE * PE.dropShare,
          masked: DE,
          longFrame: UE > PE.cleanMaxIntervalMs,
          paced: lE > PE.maxHeldFrames && pE < .999 * qE
        }, EE), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(EE, mE) {
        if (this.slowStartMs < 0) return this.slowStartMs = EE, this.slowIntervals = 0, void(this.slowMasked = mE);
        this.slowMasked ||= mE, this.slowIntervals++;
        const XE = EE - this.slowStartMs;
        if (XE < 1e4) return;
        const uE = 1e3 * this.slowIntervals / XE,
          OE = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(EE, mE), uE < fE && (this.windowStartMs = -1, this.decide(uE, KE, {
          fast: !1,
          dropping: !0,
          masked: OE,
          longFrame: !1,
          paced: !1
        }, EE))
      }
      resizeStall(EE) {
        return this.lastFrameMs - this.resizedMs <= sE && EE - this.lastFrameMs <= 15e3
      }
      paused(EE) {
        this.refresh.frame(EE, !1), EE - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, EE + RE), this.graceUntilMs = EE + RE), this.lastFrameMs = EE, this.slowStartMs = -1, this.hitch(EE)
      }
      resized(EE) {
        this.resizedMs = EE, this.hitch(EE)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(EE) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(EE))
      }
      hitch(EE) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, EE + sE)
      }
      left(EE) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const mE = this.phase;
        "watch" !== mE.kind && (this.phase = {
          kind: "watch"
        }, "down" === mE.kind && (this.downUntilMs[mE.from] = EE + gE, this.noGainFps[mE.from] = 0, 0 === mE.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, EE + gE)
        })), this.setStep(mE.from, 0, EE, "left"), "up" === mE.kind && (this.climbed = mE.fromClimbed))
      }
      decide(EE, mE, XE, uE) {
        const {
          dropping: OE,
          masked: pE
        } = XE;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: uE,
          step: this.step,
          fps: Math.round(10 * EE) / 10,
          windows: mE,
          masked: pE,
          dropping: OE
        });
        const lE = this.phase;
        switch (lE.kind) {
          case "watch": {
            pE || 1 !== mE || (this.baseFps[this.baseNext] = EE, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const lE = !OE && this.keptAfterDip(this.step) && EE >= this.keptFps[this.step] * JE.recoverGain;
            return void this.watch(EE, mE, SE(XE, lE, !1), OE, pE, uE)
          }
          case "down": {
            if (lE.judged += mE, lE.fpsSum += EE * mE, lE.minFps = Math.min(lE.minFps, EE), pE || (lE.clean += mE, lE.cleanFpsSum += EE * mE, lE.cleanMinFps = Math.min(lE.cleanMinFps, EE)), lE.judged < oE.judgeWindows) return;
            const XE = lE.clean > 0 ? lE.cleanFpsSum / lE.clean : lE.fpsSum / lE.judged;
            if (XE >= lE.fromFps * oE.keepGain) {
              const EE = lE.clean > 0 ? lE.cleanMinFps : lE.minFps;
              this.keepDown(lE.from, lE.fromFps, XE, Math.min(EE, lE.fromFps * oE.keepGain), uE)
            } else this.noGainFrom(lE, XE, uE);
            return
          }
          case "up": {
            const mE = this.keptAfterDip(lE.from),
              UE = SE(XE, mE && !OE, !0);
            if ("hold" === UE && (lE.maskedHolds += pE ? 1 : 0, ++lE.holds <= JE.trialHoldWindows)) return;
            if ("rise" !== UE) return pE || "hold" === UE && lE.maskedHolds > 0 ? this.spoilTrial(lE, EE, uE) : this.failTrialOf(lE, EE, uE), void(this.climbed = lE.fromClimbed);
            if (lE.fpsSum += EE, pE || (lE.cleanJudged++, lE.cleanFpsSum += EE), ++lE.judged >= JE.trialWindows) {
              const XE = lE.cleanJudged > 0,
                OE = XE ? lE.cleanFpsSum / lE.cleanJudged : lE.fpsSum / lE.judged;
              if (mE && !this.probeBarMet(OE, lE.baseFps)) return XE ? this.failTrialOf(lE, EE, uE) : this.spoilTrial(lE, EE, uE), void(this.climbed = lE.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: lE.from,
                heldWindows: 0,
                below: lE.fromClimbed
              }, this.lenientUpFps[this.step] = mE ? lE.fpsSum / lE.judged : 0, this.lenientUpAtMs[this.step] = uE, this.record(uE, EE, "up_kept")
            }
            return
          }
        }
      }
      watch(EE, mE, XE, uE, OE, pE) {
        const lE = this.climbed;
        null !== lE && !uE && !OE && ++lE.heldWindows >= JE.heldWindows && (this.climbed = null, this.record(pE, EE, "held"), this.hooks.held(this.step)), uE ? (this.dropRun += mE, this.dropRunFpsSum += EE * mE, this.dropRunMasked ||= OE, OE || (this.dropRunClean += mE, this.dropRunCleanFpsSum += EE * mE)) : this.resetDropRun(), "hold" !== XE && (this.cleanRun = "rise" === XE ? this.cleanRun + 1 : 0), uE ? this.probeQuiet = 0 : OE || this.probeQuiet++;
        const UE = null !== this.climbed ? JE : oE;
        if (this.dropRun >= (this.dropRunMasked ? UE.maskedWindows : UE.dropWindows)) {
          const mE = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            XE = this.dropRunClean >= oE.dropWindows && mE < this.noGainFps[this.step] * TE.heavierShare;
          this.resetDropRun();
          const uE = this.climbed;
          return void(null !== uE ? (this.failUp(this.step, uE.from, EE, pE), this.climbed = uE.below) : this.step < this.lowest && (XE || this.waitOver(pE)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: mE,
            early: !this.waitOver(pE),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, mE, pE, "down")))
        }
        const DE = this.step - 1;
        DE < 0 || pE < this.upUntilMs[DE] || (this.cleanRun >= (this.climbing ? JE.climbWindows : JE.cleanWindows) ? this.tryUp(EE, pE, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= yE.windows && this.baseCount > 0 && pE >= this.probeUntilMs[DE] && this.tryUp(EE, pE, "probe"))
      }
      tryUp(EE, mE, XE) {
        const uE = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: uE,
          probe: "probe" === XE,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, EE, mE, XE)
      }
      probeBarMet(EE, mE) {
        return 0 === this.probeShare || 0 === mE || EE >= Math.min(mE, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const EE = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((EE, mE) => EE - mE)),
          mE = EE.length >> 1;
        return 0 === EE.length ? 0 : EE.length % 2 === 1 ? EE[mE] : (EE[mE - 1] + EE[mE]) / 2
      }
      waitOver(EE) {
        return !(0 === this.step && null !== this.noGain && EE < this.noGain.untilMs) && EE >= this.downUntilMs[this.step]
      }
      keptAfterDip(EE) {
        return this.keptFps[EE] > 0
      }
      keepDown(EE, mE, XE, uE, OE) {
        this.watchAt(this.step), this.keptFps[this.step] = uE;
        const pE = this.lenientUpFps[EE];
        pE > 0 && OE - this.lenientUpAtMs[EE] < JE.lenientFailMs && mE * JE.recoverGain >= pE && this.failTrial(EE, OE), this.downBackoffMs[EE] = 0, this.noGainFps[EE] = 0, this.record(OE, XE, "down_kept"), 0 === EE && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.II(this.step)
      }
      noGainFrom(EE, mE, XE) {
        var uE, OE;
        let {
          from: pE,
          fromFps: lE,
          early: UE
        } = EE;
        const DE = 0 === pE && this.storesNoGain,
          qE = DE ? null !== (uE = null === (OE = this.noGain) || void 0 === OE ? void 0 : OE.backoffMs) && void 0 !== uE ? uE : 0 : this.downBackoffMs[pE],
          CE = 0 === qE ? gE : UE ? qE : Math.min(2 * qE, WE),
          IE = Math.max(lE, mE);
        this.downBackoffMs[pE] = CE, this.downUntilMs[pE] = XE + CE, this.noGainFps[pE] = IE, DE && (this.noGain = {
          untilMs: XE + CE,
          backoffMs: CE,
          fps: IE
        }, this.hooks.noGain(this.noGain)), this.watchAt(pE), this.setStep(pE, mE, XE, "no_gain")
      }
      spoilTrial(EE, mE, XE) {
        EE.probe && (this.probeUntilMs[this.step] = XE + JE.failWaitsMs[0]), this.watchAt(EE.from), this.setStep(EE.from, mE, XE, "spoiled")
      }
      failTrialOf(EE, mE, XE) {
        if (!EE.probe) return void this.failUp(this.step, EE.from, mE, XE);
        const uE = JE.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = XE + uE[Math.min(++this.probeFailures[this.step], uE.length) - 1], this.watchAt(EE.from), this.setStep(EE.from, mE, XE, "up_failed")
      }
      failUp(EE, mE, XE, uE) {
        this.failTrial(EE, uE), this.watchAt(mE), this.setStep(mE, XE, uE, "up_failed")
      }
      failTrial(EE, mE) {
        this.climbing = !1, this.lenientUpFps[EE] = 0;
        const XE = JE.failWaitsMs;
        this.upUntilMs[EE] = mE + XE[Math.min(++this.upFailures[EE], XE.length) - 1], this.hooks.upFailed(EE)
      }
      watchAt(EE) {
        this.phase = {
          kind: "watch"
        }, this.climbed = EE === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(EE, mE, XE, uE) {
        const OE = EE !== this.step;
        OE && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = EE, this.record(XE, mE, uE), OE && (this.slowStartMs = -1, this.resized(XE), this.hooks.changed(EE, this.log[this.log.length - 1]))
      }
      record(EE, mE, XE) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: EE,
          step: this.step,
          fps: Math.round(10 * mE) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: XE
        })
      }
    }
    var NE = XE(1001),
      FE = XE(890);
    const wE = ["target", "chosen", "stopped"];
    const GE = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function vE(EE) {
      var mE;
      const XE = Math.floor(EE + 1e-6),
        uE = null !== (mE = GE[XE]) && void 0 !== mE ? mE : "many";
      return EE - XE < .001 ? uE : `${uE} plus`
    }

    function nE(EE) {
      let {
        fps: mE,
        targetFps: XE
      } = EE;
      if (null === mE || null === XE || XE <= 0) return "fps unread";
      const {
        cleanShare: uE,
        dropShare: OE
      } = qE.b.target;
      return mE >= XE * uE ? "fps at target" : mE < XE * OE ? "fps dropping" : "fps near target"
    }

    function VE(EE) {
      let {
        dpr: mE,
        displayScale: XE
      } = EE;
      return null === XE ? "display scale none" : Math.abs(mE - XE) < .001 ? "display scale same" : "display scale zoomed"
    }

    function YE() {
      var EE, mE;
      if ("undefined" === typeof document) return !1;
      const XE = document;
      return null !== (null !== (EE = null !== (mE = XE.fullscreenElement) && void 0 !== mE ? mE : XE.webkitFullscreenElement) && void 0 !== EE ? EE : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const kE = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(EE) {
        const mE = !wE.includes(EE);
        return !(this.sent.has(EE) || mE && this.governorSent >= 3) && (this.sent.add(EE), mE && this.governorSent++, !0)
      }
    };
    var rE = XE(38740),
      ZE = XE(3107),
      dE = XE(6136),
      aE = XE(6932);
    const tE = "autoGraphics",
      Em = "autoGraphicsProbe",
      mm = 6048e5,
      Xm = "startScale";

    function um() {
      return (0, DE.I)(OE.e.get("clientEscMenuOptions").pixelScale) * (0, DE.E)()
    }

    function Om() {
      return (0, IE.c)() || (0, ME.j)()
    }

    function pm() {
      const EE = um(),
        mE = (0, DE.p)(EE);
      return Om() ? function(EE, mE) {
        const XE = bm(EE, mE) + 1;
        return EE.slice(XE < EE.length ? XE : 0)
      }(mE, EE) : (0, cE.i)() && !(0, LE.i)() ? (0, cE.h)(mE, EE) : null === (0, IE.h)() ? mE : mE.slice(bm(mE, EE))
    }
    let lm = null;

    function Um() {
      if (null === lm) {
        const EE = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: mE,
            weakKeepShare: XE
          } = qE.b.probe;
        if (null === EE) lm = {
          share: (0, CE.e)() ? XE : 0,
          byUrl: !1
        };
        else {
          const uE = Number(EE),
            OE = 1 === uE ? (0, ZE.f)() ? XE : mE : uE > .5 && uE < 1 ? uE : 0;
          0 !== uE && 0 === OE && console.warn(`?stepProbe=${EE} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), lm = {
            share: OE,
            byUrl: OE > 0
          }
        }
      }
      return lm
    }

    function Dm() {
      return Um().share
    }

    function qm() {
      return Um().byUrl ? Em : tE
    }

    function Cm() {
      const EE = eE.f.getItem(qm());
      return "object" !== typeof EE || null === EE || "string" !== typeof EE.gpu ? null : EE
    }

    function Im(EE) {
      return {
        untilEpochMs: Date.now() + (EE.untilMs - performance.now()),
        backoffMs: EE.backoffMs,
        fps: EE.fps
      }
    }

    function cm(EE) {
      return void 0 === EE || "number" !== typeof EE.fps ? null : {
        untilMs: performance.now() + (EE.untilEpochMs - Date.now()),
        backoffMs: EE.backoffMs,
        fps: EE.fps
      }
    }
    let Lm = null;

    function Mm() {
      if (null === Lm) {
        const EE = new URLSearchParams(window.location.search).get("msaa");
        Lm = OE.e.get("clientEscMenuOptions").antiAliasing && ("0" === EE || "1" !== EE && (!(0, UE.e)("antiAliasing") && (0, ZE.f)() || !(0, UE.e)("antiAliasing") && (0, ME.j)()))
      }
      return Lm
    }

    function em(EE) {
      const mE = "number" === typeof EE ? Date.now() - EE : -1;
      return mE >= 0 && mE < mm
    }
    let Am = null;

    function Pm() {
      return Am ??= (0, pE.getDeviceDefaultPixelScale)(), om(Am)
    }

    function om(EE) {
      const mE = OE.e.get("clientEscMenuOptions");
      return mE.pixelSmoothing && !(0, UE.e)("pixelScale") && mE.pixelScale === EE
    }
    let Jm = null,
      Tm = 0;

    function ym() {
      if (null === Jm || Tm !== um()) {
        var EE;
        Tm = um();
        const mE = Number(null !== (EE = new URLSearchParams(window.location.search).get(Xm)) && void 0 !== EE ? EE : ""),
          XE = pm();
        if (mE > 0 && mE <= 1) Jm = (0, DE.z)(XE, XE[0] / mE);
        else {
          const EE = Cm(),
            mE = bm(XE, um()),
            uE = !(0, ZE.l)() && em(null === EE || void 0 === EE ? void 0 : EE.heldAt) && (null === EE || void 0 === EE ? void 0 : EE.heldTarget) === um() ? null === EE || void 0 === EE ? void 0 : EE.heldN : void 0;
          Jm = "number" === typeof uE ? Math.min(mE, (0, DE.z)(XE, uE)) : mE
        }
      }
      return Jm
    }

    function bm(EE, mE) {
      return (0, DE.z)(EE, (0, DE.C)(mE))
    }

    function Hm(EE, mE, XE) {
      const uE = EE.length - 1;
      if (!(0, pE.isMobile)()) return (0, LE.i)() ? uE : Math.max(XE, (0, DE.n)(EE, mE));
      const OE = (0, DE.z)(EE, (0, DE.C)(mE));
      return Dm() > 0 && ((0, ZE.f)() || (0, CE.e)()) ? uE : Math.min(uE, Math.max(XE, OE + qE.b.pixels.mobileRungsBelowStart))
    }

    function hm(EE, mE) {
      var XE;
      const uE = mE.indexOf(null !== (XE = EE.failedUpN) && void 0 !== XE ? XE : -1);
      return uE >= 0 && em(EE.failedUpAt) ? {
        step: uE,
        untilMs: performance.now() + qE.b.stepUp.failWaitsMs[0]
      } : null
    }
    let jm = null,
      zm = !1,
      Qm = "";
    const Sm = new Set;

    function im() {
      for (const EE of Sm) EE()
    }

    function sm() {
      return zm ? null : (Ym(), null === jm ? (null !== Am || null !== (0, pE.peekGpuVendor)() ? Pm() : om(1)) ? ym() : null : Pm() ? jm.currentStep() : null)
    }

    function Rm() {
      const EE = sm();
      if (null === EE) return null;
      const mE = pm(),
        XE = mE[Math.min(EE, mE.length - 1)];
      return XE === Bm() ? null : XE
    }

    function Bm() {
      return (0, DE.v)(OE.e.get("clientEscMenuOptions").pixelScale, (0, DE.E)())
    }

    function fm() {
      if (!Om()) return Bm();
      const EE = pm();
      return EE[bm(EE, um())]
    }

    function Km() {
      const EE = null === jm ? null : Rm();
      return null !== EE && EE !== fm()
    }

    function gm() {
      const EE = null === jm ? null : Rm();
      return null !== EE && EE > fm()
    }

    function Wm() {
      im(), Zm("chosen", rm())
    }

    function xm(EE) {
      return Sm.add(EE), () => {
        Sm.delete(EE)
      }
    }

    function Nm(EE, mE, XE) {
      var OE;
      if (null !== jm || zm || (0, ZE.l)()) return;
      const pE = (0, rE.d)(EE, mE, XE);
      null !== pE && ((0, ZE.n)(pE.vendor), (0, ME.o)(), "" !== pE.renderer && (0, uE.A)(pE.vendor, pE.renderer)), Qm = `${EE}:${(null===pE||void 0===pE?void 0:pE.renderer)||(null===pE||void 0===pE?void 0:pE.vendor)||""}`, (null === (OE = Cm()) || void 0 === OE ? void 0 : OE.gpu) !== Qm && (eE.f.setItem(qm(), {
        gpu: Qm
      }), Jm = null), Vm(), km.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var EE;
          null === (EE = jm) || void 0 === EE || EE.hidden()
        } catch (mE) {
          OX(), console.error("The quality steps stopped", mE)
        }
      }))
    }
    let Fm = 0,
      wm = !0,
      Gm = !0;

    function nm(EE) {
      Gm && dm(EE)
    }

    function Vm() {
      var EE;
      const mE = null !== (EE = Cm()) && void 0 !== EE ? EE : {
          gpu: Qm
        },
        XE = pm();
      Fm = um();
      const uE = ym();
      wm = XE[0] === (0, DE.p)(Fm)[0] && null === (0, IE.h)(), Gm = !(0, ME.j)(), jm = new xE({
          changed: (EE, mE) => {
            im(), Zm(mE.why, {
              fps: "left" === mE.why ? null : mE.fps,
              targetFps: mE.targetFps
            })
          },
          II: () => {
            nm({
              heldN: void 0
            })
          },
          held: EE => {
            var mE;
            const XE = pm()[EE],
              uE = {
                heldN: XE,
                heldAt: Date.now(),
                heldTarget: um()
              };
            (null === (mE = Cm()) || void 0 === mE ? void 0 : mE.failedUpN) === XE && (uE.failedUpN = void 0), nm(uE)
          },
          upFailed: EE => {
            nm({
              failedUpN: pm()[EE],
              failedUpAt: Date.now()
            })
          },
          noGain: EE => {
            dm({
              noGain: null === EE ? void 0 : Im(EE)
            })
          }
        }, {
          lowest: Hm(XE, Fm, uE),
          startStep: uE,
          noGain: wm ? cm(mE.noGain) : null,
          storesNoGain: wm,
          upWait: hm(mE, XE),
          probeShare: Dm(),
          fpsCap: (0, IE.h)()
        }),
        function(EE) {
          const mE = {
            get step() {
              return EE.currentStep()
            },
            get n() {
              var EE;
              return null !== (EE = Rm()) && void 0 !== EE ? EE : Bm()
            },
            get scale() {
              var EE;
              return (0, DE.p)(um())[0] / (null !== (EE = Rm()) && void 0 !== EE ? EE : Bm())
            },
            get msaaOff() {
              return Mm()
            },
            get probeShare() {
              return Dm()
            },
            log: EE.log,
            windows: EE.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: mE,
            configurable: !0
          })
        }(jm), im()
    }

    function Ym() {
      if (null !== jm && um() !== Fm) {
        const EE = rm();
        Jm = null, Vm(), Zm("target", EE)
      }
    }
    const km = new class {
      constructor(EE, mE) {
        this.send = EE, this.read = mE, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(EE, mE) {
        const XE = this.last;
        null !== XE && this.guarded((() => {
          const uE = this.read();
          if (uE.n !== XE.n || uE.target !== XE.target) {
            const OE = "target" === EE && uE.pixelScale !== XE.pixelScale ? "chosen" : EE;
            this.send({
              fromN: XE.n,
              toN: uE.n,
              fromTarget: XE.target,
              toTarget: uE.target,
              pixelScale: uE.pixelScale,
              why: OE,
              ...mE
            })
          }
          this.last = uE
        }))
      }
      guarded(EE) {
        try {
          EE()
        } catch (mE) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", mE)
        }
      }
    }((function(EE) {
      try {
        if (!kE.take(EE.why)) return;
        const mE = function(EE) {
            var mE;
            return {
              ...EE,
              dpr: (0, DE.m)(),
              displayScale: null !== (mE = (0, NE.e)()) && void 0 !== mE ? mE : null,
              fullscreen: YE(),
              iframe: (0, FE.i)(),
              pageMs: performance.now()
            }
          }(EE),
          uE = function(EE) {
            const {
              fromN: mE,
              toN: XE,
              why: uE,
              fullscreen: OE,
              iframe: pE
            } = EE;
            return [`pixel n ${vE(mE)} to ${vE(XE)}`, uE, nE(EE), VE(EE), "fullscreen " + (OE ? "yes" : "no"), "iframe " + (pE ? "yes" : "no")].join(", ")
          }(mE),
          OE = function(EE) {
            return {
              why: EE.why,
              fps: null === EE.fps ? "unread" : "read",
              displayScale: null === EE.displayScale ? "none" : "measured",
              fullscreen: String(EE.fullscreen),
              iframe: String(EE.iframe)
            }
          }(mE),
          pE = function(EE) {
            const mE = {
              fromN: EE.fromN,
              toN: EE.toN,
              fromTarget: EE.fromTarget,
              toTarget: EE.toTarget,
              pixelScale: EE.pixelScale,
              dpr: EE.dpr,
              pageMinutes: Math.round(EE.pageMs / 6e4 * 100) / 100
            };
            return null !== EE.fps && (mE.fps = EE.fps), null !== EE.targetFps && (mE.targetFps = EE.targetFps), null !== EE.displayScale && (mE.displayScale = EE.displayScale), mE
          }(mE);
        Promise.all([XE.e(104), XE.e(119), XE.e(296), XE.e(189), XE.e(162)]).then((() => XE(41354))).then((EE => {
          let {
            reportPixelNChange: XE
          } = EE;
          XE(mE.why, uE, OE, pE)
        })).catch((EE => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", EE)
        }))
      } catch (mE) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", mE)
      }
    }), (() => {
      var EE;
      const mE = (0, DE.I)(OE.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (EE = Rm()) && void 0 !== EE ? EE : Bm(),
        target: um(),
        pixelScale: mE,
        auto: Pm()
      }
    }));

    function rm() {
      var EE, mE, XE, uE, OE;
      return {
        fps: null !== (EE = null === (mE = jm) || void 0 === mE || null === (XE = mE.windows.at(-1)) || void 0 === XE ? void 0 : XE.fps) && void 0 !== EE ? EE : null,
        targetFps: null !== (uE = null === (OE = jm) || void 0 === OE ? void 0 : OE.lastTarget()) && void 0 !== uE ? uE : null
      }
    }

    function Zm(EE, mE) {
      null !== jm && um() !== Fm || km.note(EE, mE)
    }

    function dm(EE) {
      eE.f.setItem(qm(), {
        ...Cm(),
        ...EE,
        gpu: Qm
      })
    }
    let am = 0,
      tm = 0,
      EX = 0,
      mX = !1;

    function XX() {
      am++
    }

    function uX(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Ym(), null === jm) return;
      EE - EX >= 1e3 && (mX = am - tm > qE.b.sceneChange.meshesPerSecond, tm = am, EX = EE);
      const OE = Pm(),
        pE = km.lastAuto();
      null !== pE && OE !== pE && Zm("chosen", rm()), aE.c.isHeld() || dE.b.isHeld() ? jm.paused(EE) : jm.frame(EE, mE, XE && !document.hidden && OE, mX || uE > 0 || (0, lE.v)())
    }

    function OX() {
      if (zm) return;
      zm = !0;
      const EE = rm();
      null !== jm && (jm = null, wm && dm({
        noGain: void 0
      }));
      try {
        im()
      } catch (mE) {
        console.error("The quality steps' resize to the player's n failed", mE)
      }
      Zm("stopped", EE)
    }

    function pX() {
      var EE;
      null === (EE = jm) || void 0 === EE || EE.resized(performance.now())
    }
  },
  38740: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE
    });
    var uE = XE(129),
      OE = XE(817);

    function pE(EE, mE, XE) {
      if ("webgpu" === EE) return XE ? ((0, uE.seedGpuVendor)(XE), {
        vendor: XE,
        renderer: ""
      }) : null;
      try {
        const XE = function(EE, mE) {
          if ("transferControlToOffscreen" in mE) return "webgl" === EE ? mE.getContext("webgl2") : mE.getContext("webgl");
          return mE.getContext("webgl2")
        }(EE, mE);
        "webgl" === EE && XE && (0, OE.v)(XE);
        const pE = null === XE || void 0 === XE ? void 0 : XE.getExtension("WEBGL_debug_renderer_info");
        if (XE && pE) {
          const EE = String(XE.getParameter(pE.UNMASKED_VENDOR_WEBGL)),
            mE = String(XE.getParameter(pE.UNMASKED_RENDERER_WEBGL));
          return (0, uE.seedGpuVendor)(EE), (0, OE.B)(EE, mE), {
            vendor: EE,
            renderer: mE
          }
        }
        XE && (0, OE.B)(String(XE.getParameter(XE.VENDOR)), String(XE.getParameter(XE.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);