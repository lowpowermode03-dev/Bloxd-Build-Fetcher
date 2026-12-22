export const id = 285;
export const ids = [285];
export const modules = {
  39197: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => JL,
      g: () => cL,
      h: () => yy,
      i: () => Ly,
      k: () => Vy,
      m: () => nL,
      q: () => WL,
      r: () => KL,
      t: () => hL,
      u: () => Ey,
      y: () => mL
    });
    var EF = yF(909),
      VF = yF(15),
      UF = yF(104),
      ZF = yF(2172),
      pF = yF(6916),
      uF = yF(6028),
      HF = yF(6030),
      NF = yF(6010),
      rF = yF(6007),
      AF = yF(6019),
      CF = yF(6034),
      JF = yF(6043),
      GF = yF(36);
    const {
      windows: eF,
      target: bF,
      stepDown: vF,
      stepUp: QF,
      noGain: MF,
      probe: wF
    } = HF.d, aF = 1e3 / 60 * 1.08, RF = 1e3 / 55, qF = 1e3 / 45, gF = 1e3 / 30 * .92, fF = 1e3 / 30 * 1.08;
    class tF {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(FF, LF) {
        const yF = FF - this.lastMs;
        this.lastMs = FF;
        const EF = function(FF) {
          if (FF <= 0 || FF > 100) return -1;
          if (FF <= aF) return 0;
          if (FF >= RF && FF <= qF) return 1;
          return FF >= gF && FF <= fF ? 2 : -1
        }(yF);
        0 === EF && 2 === this.runBand && LF && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), EF !== this.runBand && (this.runBand = EF, this.runLength = 0), EF < 0 || ++this.runLength < 3 || (0 === EF ? this.votes60++ : 1 === EF ? (this.votesMid++, this.sumMidMs += yF) : (this.votes30++, LF && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function XF(FF, LF, yF) {
      const {
        fast: EF,
        masked: VF,
        longFrame: UF,
        paced: ZF
      } = FF;
      return !UF && (EF && !ZF || LF) ? VF && !yF ? "hold" : "rise" : VF ? FF.dropping ? "break" : "hold" : (UF ? EF || LF : EF && !yF) ? "hold" : "break"
    }
    const kF = eF.windowMs,
      PF = eF.settleMs,
      nF = eF.graceMs,
      IF = eF.minIntervals,
      DF = 1e3 * IF / kF,
      WF = Math.floor(1e4 / kF),
      KF = MF.backoffMs,
      cF = MF.maxMs;
    class mF {
      constructor(FF, LF) {
        let {
          lowest: yF,
          startStep: EF = 0,
          noGain: VF = null,
          storesNoGain: UF = !0,
          upWait: ZF = null,
          probeShare: pF = 0,
          fpsCap: uF = null
        } = LF;
        this.hooks = FF, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(wF.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new tF, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(bF.maxFps, null !== uF && void 0 !== uF ? uF : bF.maxFps), this.lastTargetFps = this.maxFps, this.lowest = yF, this.probeShare = pF, this.step = Math.min(EF, yF), this.storesNoGain = UF, this.noGain = UF ? VF : null, this.climbing = this.step > 0;
        const HF = yF + 1;
        this.downUntilMs = new Array(HF).fill(0), this.downBackoffMs = new Array(HF).fill(0), this.noGainFps = new Array(HF).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(HF).fill(0), this.lenientUpFps = new Array(HF).fill(0), this.lenientUpAtMs = new Array(HF).fill(0), this.upFailures = new Array(HF).fill(0), this.upUntilMs = new Array(HF).fill(0), this.probeFailures = new Array(HF).fill(0), this.probeUntilMs = new Array(HF).fill(0), null !== ZF && ZF.step >= 0 && ZF.step < HF && (this.upUntilMs[ZF.step] = ZF.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(FF, yF && !EF), !yF) return void this.leave(FF);
        const VF = FF - this.lastFrameMs,
          UF = this.resizeStall(FF);
        if (VF > 2e3 && !UF && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = FF, this.quietUntilMs = Math.max(this.quietUntilMs, FF + nF), this.graceUntilMs = FF + nF, this.windowStartMs = -1, void(this.slowStartMs = -1);
        VF > 500 && (this.hitch(FF), UF && (this.slowStartMs = -1)), this.lastFrameMs = FF, FF >= this.quietUntilMs && this.countWindow(FF, LF, EF) || LF && FF >= this.graceUntilMs && this.countSlow(FF, EF)
      }
      countWindow(FF, LF, yF) {
        if (this.windowStartMs < 0) return !!LF && (this.windowStartMs = FF, this.lastDrawnMs = FF, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = yF, !1);
        if (this.windowMasked ||= yF, !LF) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, FF - this.lastDrawnMs), this.lastDrawnMs = FF;
        const EF = FF - this.windowStartMs;
        if (EF < kF) return !1;
        const VF = this.windowIntervals,
          UF = 1e3 * VF / EF,
          ZF = this.windowHeld,
          pF = this.windowMaxIntervalMs,
          uF = this.windowMasked;
        if (this.windowStartMs = -1, VF < IF) return !1;
        this.slowStartMs = -1;
        const HF = this.targetFps();
        return this.decide(UF, 1, {
          fast: UF >= HF * bF.cleanShare,
          dropping: UF < HF * bF.dropShare,
          masked: uF,
          longFrame: pF > bF.cleanMaxIntervalMs,
          paced: ZF > bF.maxHeldFrames && UF < .999 * HF
        }, FF), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(FF, LF) {
        if (this.slowStartMs < 0) return this.slowStartMs = FF, this.slowIntervals = 0, void(this.slowMasked = LF);
        this.slowMasked ||= LF, this.slowIntervals++;
        const yF = FF - this.slowStartMs;
        if (yF < 1e4) return;
        const EF = 1e3 * this.slowIntervals / yF,
          VF = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(FF, LF), EF < DF && (this.windowStartMs = -1, this.decide(EF, WF, {
          fast: !1,
          dropping: !0,
          masked: VF,
          longFrame: !1,
          paced: !1
        }, FF))
      }
      resizeStall(FF) {
        return this.lastFrameMs - this.resizedMs <= PF && FF - this.lastFrameMs <= 15e3
      }
      paused(FF) {
        this.refresh.frame(FF, !1), FF - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, FF + nF), this.graceUntilMs = FF + nF), this.lastFrameMs = FF, this.slowStartMs = -1, this.hitch(FF)
      }
      resized(FF) {
        this.resizedMs = FF, this.hitch(FF)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(FF) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(FF))
      }
      hitch(FF) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, FF + PF)
      }
      left(FF) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const LF = this.phase;
        "watch" !== LF.kind && (this.phase = {
          kind: "watch"
        }, "down" === LF.kind && (this.downUntilMs[LF.from] = FF + KF, this.noGainFps[LF.from] = 0, 0 === LF.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, FF + KF)
        })), this.setStep(LF.from, 0, FF, "left"), "up" === LF.kind && (this.climbed = LF.fromClimbed))
      }
      decide(FF, LF, yF, EF) {
        const {
          dropping: VF,
          masked: UF
        } = yF;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: EF,
          step: this.step,
          fps: Math.round(10 * FF) / 10,
          windows: LF,
          masked: UF,
          dropping: VF
        });
        const ZF = this.phase;
        switch (ZF.kind) {
          case "watch": {
            UF || 1 !== LF || (this.baseFps[this.baseNext] = FF, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const ZF = !VF && this.keptAfterDip(this.step) && FF >= this.keptFps[this.step] * QF.recoverGain;
            return void this.watch(FF, LF, XF(yF, ZF, !1), VF, UF, EF)
          }
          case "down": {
            if (ZF.judged += LF, ZF.fpsSum += FF * LF, ZF.minFps = Math.min(ZF.minFps, FF), UF || (ZF.clean += LF, ZF.cleanFpsSum += FF * LF, ZF.cleanMinFps = Math.min(ZF.cleanMinFps, FF)), ZF.judged < vF.judgeWindows) return;
            const yF = ZF.clean > 0 ? ZF.cleanFpsSum / ZF.clean : ZF.fpsSum / ZF.judged;
            if (yF >= ZF.fromFps * vF.keepGain) {
              const FF = ZF.clean > 0 ? ZF.cleanMinFps : ZF.minFps;
              this.keepDown(ZF.from, ZF.fromFps, yF, Math.min(FF, ZF.fromFps * vF.keepGain), EF)
            } else this.noGainFrom(ZF, yF, EF);
            return
          }
          case "up": {
            const LF = this.keptAfterDip(ZF.from),
              pF = XF(yF, LF && !VF, !0);
            if ("hold" === pF && (ZF.maskedHolds += UF ? 1 : 0, ++ZF.holds <= QF.trialHoldWindows)) return;
            if ("rise" !== pF) return UF || "hold" === pF && ZF.maskedHolds > 0 ? this.spoilTrial(ZF, FF, EF) : this.failTrialOf(ZF, FF, EF), void(this.climbed = ZF.fromClimbed);
            if (ZF.fpsSum += FF, UF || (ZF.cleanJudged++, ZF.cleanFpsSum += FF), ++ZF.judged >= QF.trialWindows) {
              const yF = ZF.cleanJudged > 0,
                VF = yF ? ZF.cleanFpsSum / ZF.cleanJudged : ZF.fpsSum / ZF.judged;
              if (LF && !this.probeBarMet(VF, ZF.baseFps)) return yF ? this.failTrialOf(ZF, FF, EF) : this.spoilTrial(ZF, FF, EF), void(this.climbed = ZF.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: ZF.from,
                heldWindows: 0,
                below: ZF.fromClimbed
              }, this.lenientUpFps[this.step] = LF ? ZF.fpsSum / ZF.judged : 0, this.lenientUpAtMs[this.step] = EF, this.record(EF, FF, "up_kept")
            }
            return
          }
        }
      }
      watch(FF, LF, yF, EF, VF, UF) {
        const ZF = this.climbed;
        null !== ZF && !EF && !VF && ++ZF.heldWindows >= QF.heldWindows && (this.climbed = null, this.record(UF, FF, "held"), this.hooks.held(this.step)), EF ? (this.dropRun += LF, this.dropRunFpsSum += FF * LF, this.dropRunMasked ||= VF, VF || (this.dropRunClean += LF, this.dropRunCleanFpsSum += FF * LF)) : this.resetDropRun(), "hold" !== yF && (this.cleanRun = "rise" === yF ? this.cleanRun + 1 : 0), EF ? this.probeQuiet = 0 : VF || this.probeQuiet++;
        const pF = null !== this.climbed ? QF : vF;
        if (this.dropRun >= (this.dropRunMasked ? pF.maskedWindows : pF.dropWindows)) {
          const LF = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            yF = this.dropRunClean >= vF.dropWindows && LF < this.noGainFps[this.step] * MF.heavierShare;
          this.resetDropRun();
          const EF = this.climbed;
          return void(null !== EF ? (this.failUp(this.step, EF.from, FF, UF), this.climbed = EF.below) : this.step < this.lowest && (yF || this.waitOver(UF)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: LF,
            early: !this.waitOver(UF),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, LF, UF, "down")))
        }
        const uF = this.step - 1;
        uF < 0 || UF < this.upUntilMs[uF] || (this.cleanRun >= (this.climbing ? QF.climbWindows : QF.cleanWindows) ? this.tryUp(FF, UF, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= wF.windows && this.baseCount > 0 && UF >= this.probeUntilMs[uF] && this.tryUp(FF, UF, "probe"))
      }
      tryUp(FF, LF, yF) {
        const EF = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: EF,
          probe: "probe" === yF,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, FF, LF, yF)
      }
      probeBarMet(FF, LF) {
        return 0 === this.probeShare || 0 === LF || FF >= Math.min(LF, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const FF = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((FF, LF) => FF - LF)),
          LF = FF.length >> 1;
        return 0 === FF.length ? 0 : FF.length % 2 === 1 ? FF[LF] : (FF[LF - 1] + FF[LF]) / 2
      }
      waitOver(FF) {
        return !(0 === this.step && null !== this.noGain && FF < this.noGain.untilMs) && FF >= this.downUntilMs[this.step]
      }
      keptAfterDip(FF) {
        return this.keptFps[FF] > 0
      }
      keepDown(FF, LF, yF, EF, VF) {
        this.watchAt(this.step), this.keptFps[this.step] = EF;
        const UF = this.lenientUpFps[FF];
        UF > 0 && VF - this.lenientUpAtMs[FF] < QF.lenientFailMs && LF * QF.recoverGain >= UF && this.failTrial(FF, VF), this.downBackoffMs[FF] = 0, this.noGainFps[FF] = 0, this.record(VF, yF, "down_kept"), 0 === FF && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Ar(this.step)
      }
      noGainFrom(FF, LF, yF) {
        var EF, VF;
        let {
          from: UF,
          fromFps: ZF,
          early: pF
        } = FF;
        const uF = 0 === UF && this.storesNoGain,
          HF = uF ? null !== (EF = null === (VF = this.noGain) || void 0 === VF ? void 0 : VF.backoffMs) && void 0 !== EF ? EF : 0 : this.downBackoffMs[UF],
          NF = 0 === HF ? KF : pF ? HF : Math.min(2 * HF, cF),
          rF = Math.max(ZF, LF);
        this.downBackoffMs[UF] = NF, this.downUntilMs[UF] = yF + NF, this.noGainFps[UF] = rF, uF && (this.noGain = {
          untilMs: yF + NF,
          backoffMs: NF,
          fps: rF
        }, this.hooks.noGain(this.noGain)), this.watchAt(UF), this.setStep(UF, LF, yF, "no_gain")
      }
      spoilTrial(FF, LF, yF) {
        FF.probe && (this.probeUntilMs[this.step] = yF + QF.failWaitsMs[0]), this.watchAt(FF.from), this.setStep(FF.from, LF, yF, "spoiled")
      }
      failTrialOf(FF, LF, yF) {
        if (!FF.probe) return void this.failUp(this.step, FF.from, LF, yF);
        const EF = QF.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = yF + EF[Math.min(++this.probeFailures[this.step], EF.length) - 1], this.watchAt(FF.from), this.setStep(FF.from, LF, yF, "up_failed")
      }
      failUp(FF, LF, yF, EF) {
        this.failTrial(FF, EF), this.watchAt(LF), this.setStep(LF, yF, EF, "up_failed")
      }
      failTrial(FF, LF) {
        this.climbing = !1, this.lenientUpFps[FF] = 0;
        const yF = QF.failWaitsMs;
        this.upUntilMs[FF] = LF + yF[Math.min(++this.upFailures[FF], yF.length) - 1], this.hooks.upFailed(FF)
      }
      watchAt(FF) {
        this.phase = {
          kind: "watch"
        }, this.climbed = FF === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(FF, LF, yF, EF) {
        const VF = FF !== this.step;
        VF && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = FF, this.record(yF, LF, EF), VF && (this.slowStartMs = -1, this.resized(yF), this.hooks.changed(FF, this.log[this.log.length - 1]))
      }
      record(FF, LF, yF) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: FF,
          step: this.step,
          fps: Math.round(10 * LF) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: yF
        })
      }
    }
    var hF = yF(930),
      zF = yF(815);
    const BF = ["target", "chosen", "stopped"];
    const oF = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function sF(FF) {
      var LF;
      const yF = Math.floor(FF + 1e-6),
        EF = null !== (LF = oF[yF]) && void 0 !== LF ? LF : "many";
      return FF - yF < .001 ? EF : `${EF} plus`
    }

    function SF(FF) {
      let {
        fps: LF,
        targetFps: yF
      } = FF;
      if (null === LF || null === yF || yF <= 0) return "fps unread";
      const {
        cleanShare: EF,
        dropShare: VF
      } = HF.d.target;
      return LF >= yF * EF ? "fps at target" : LF < yF * VF ? "fps dropping" : "fps near target"
    }

    function lF(FF) {
      let {
        dpr: LF,
        displayScale: yF
      } = FF;
      return null === yF ? "display scale none" : Math.abs(LF - yF) < .001 ? "display scale same" : "display scale zoomed"
    }

    function OF() {
      var FF, LF;
      if ("undefined" === typeof document) return !1;
      const yF = document;
      return null !== (null !== (FF = null !== (LF = yF.fullscreenElement) && void 0 !== LF ? LF : yF.webkitFullscreenElement) && void 0 !== FF ? FF : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const jF = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(FF) {
        const LF = !BF.includes(FF);
        return !(this.sent.has(FF) || LF && this.governorSent >= 3) && (this.sent.add(FF), LF && this.governorSent++, !0)
      }
    };
    var YF = yF(39202),
      xF = yF(3127),
      TF = yF(6093),
      iF = yF(6882);
    const dF = "autoGraphics",
      FL = "autoGraphicsProbe",
      LL = 6048e5,
      yL = "startScale";

    function EL() {
      return (0, uF.N)(VF.b.get("clientEscMenuOptions").pixelScale) * (0, uF.F)()
    }

    function VL() {
      return (0, rF.e)() || (0, JF.h)()
    }

    function UL() {
      const FF = EL(),
        LF = (0, uF.r)(FF);
      return VL() ? function(FF, LF) {
        const yF = aL(FF, LF) + 1;
        return FF.slice(yF < FF.length ? yF : 0)
      }(LF, FF) : (0, AF.h)() && !(0, CF.h)() ? (0, AF.f)(LF, FF) : null === (0, rF.k)() ? LF : LF.slice(aL(LF, FF))
    }
    let ZL = null;

    function pL() {
      if (null === ZL) {
        const FF = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: LF,
            weakKeepShare: yF
          } = HF.d.probe;
        if (null === FF) ZL = {
          share: (0, NF.h)() ? yF : 0,
          byUrl: !1
        };
        else {
          const EF = Number(FF),
            VF = 1 === EF ? (0, xF.f)() ? yF : LF : EF > .5 && EF < 1 ? EF : 0;
          0 !== EF && 0 === VF && console.warn(`?stepProbe=${FF} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), ZL = {
            share: VF,
            byUrl: VF > 0
          }
        }
      }
      return ZL
    }

    function uL() {
      return pL().share
    }

    function HL() {
      return pL().byUrl ? FL : dF
    }

    function NL() {
      const FF = GF.g.getItem(HL());
      return "object" !== typeof FF || null === FF || "string" !== typeof FF.gpu ? null : FF
    }

    function rL(FF) {
      return {
        untilEpochMs: Date.now() + (FF.untilMs - performance.now()),
        backoffMs: FF.backoffMs,
        fps: FF.fps
      }
    }

    function AL(FF) {
      return void 0 === FF || "number" !== typeof FF.fps ? null : {
        untilMs: performance.now() + (FF.untilEpochMs - Date.now()),
        backoffMs: FF.backoffMs,
        fps: FF.fps
      }
    }
    let CL = null;

    function JL() {
      if (null === CL) {
        const FF = new URLSearchParams(window.location.search).get("msaa");
        CL = VF.b.get("clientEscMenuOptions").antiAliasing && ("0" === FF || "1" !== FF && (!(0, pF.g)("antiAliasing") && (0, xF.f)() || !(0, pF.g)("antiAliasing") && (0, JF.h)()))
      }
      return CL
    }

    function GL(FF) {
      const LF = "number" === typeof FF ? Date.now() - FF : -1;
      return LF >= 0 && LF < LL
    }
    let eL = null;

    function bL() {
      return eL ??= (0, UF.getDeviceDefaultPixelScale)(), vL(eL)
    }

    function vL(FF) {
      const LF = VF.b.get("clientEscMenuOptions");
      return LF.pixelSmoothing && !(0, pF.g)("pixelScale") && LF.pixelScale === FF
    }
    let QL = null,
      ML = 0;

    function wL() {
      if (null === QL || ML !== EL()) {
        var FF;
        ML = EL();
        const LF = Number(null !== (FF = new URLSearchParams(window.location.search).get(yL)) && void 0 !== FF ? FF : ""),
          yF = UL();
        if (LF > 0 && LF <= 1) QL = (0, uF.C)(yF, yF[0] / LF);
        else {
          const FF = NL(),
            LF = aL(yF, EL()),
            EF = !(0, xF.n)() && GL(null === FF || void 0 === FF ? void 0 : FF.heldAt) && (null === FF || void 0 === FF ? void 0 : FF.heldTarget) === EL() ? null === FF || void 0 === FF ? void 0 : FF.heldN : void 0;
          QL = "number" === typeof EF ? Math.min(LF, (0, uF.C)(yF, EF)) : LF
        }
      }
      return QL
    }

    function aL(FF, LF) {
      return (0, uF.C)(FF, (0, uF.D)(LF))
    }

    function RL(FF, LF, yF) {
      const EF = FF.length - 1;
      if (!(0, UF.isMobile)()) return (0, CF.h)() ? EF : Math.max(yF, (0, uF.n)(FF, LF));
      const VF = (0, uF.C)(FF, (0, uF.D)(LF));
      return uL() > 0 && ((0, xF.f)() || (0, NF.h)()) ? EF : Math.min(EF, Math.max(yF, VF + HF.d.pixels.mobileRungsBelowStart))
    }

    function qL(FF, LF) {
      var yF;
      const EF = LF.indexOf(null !== (yF = FF.failedUpN) && void 0 !== yF ? yF : -1);
      return EF >= 0 && GL(FF.failedUpAt) ? {
        step: EF,
        untilMs: performance.now() + HF.d.stepUp.failWaitsMs[0]
      } : null
    }
    let gL = null,
      fL = !1,
      tL = "";
    const XL = new Set;

    function kL() {
      for (const FF of XL) FF()
    }

    function PL() {
      return fL ? null : (lL(), null === gL ? (null !== eL || null !== (0, UF.peekGpuVendor)() ? bL() : vL(1)) ? wL() : null : bL() ? gL.currentStep() : null)
    }

    function nL() {
      const FF = PL();
      if (null === FF) return null;
      const LF = UL(),
        yF = LF[Math.min(FF, LF.length - 1)];
      return yF === IL() ? null : yF
    }

    function IL() {
      return (0, uF.w)(VF.b.get("clientEscMenuOptions").pixelScale, (0, uF.F)())
    }

    function DL() {
      if (!VL()) return IL();
      const FF = UL();
      return FF[aL(FF, EL())]
    }

    function WL() {
      const FF = null === gL ? null : nL();
      return null !== FF && FF !== DL()
    }

    function KL() {
      const FF = null === gL ? null : nL();
      return null !== FF && FF > DL()
    }

    function cL() {
      kL(), YL("chosen", jL())
    }

    function mL(FF) {
      return XL.add(FF), () => {
        XL.delete(FF)
      }
    }

    function hL(FF, LF, yF) {
      var VF;
      if (null !== gL || fL || (0, xF.n)()) return;
      const UF = (0, YF.d)(FF, LF, yF);
      null !== UF && ((0, xF.p)(UF.vendor), (0, JF.m)(), "" !== UF.renderer && (0, EF.D)(UF.vendor, UF.renderer)), tL = `${FF}:${(null===UF||void 0===UF?void 0:UF.renderer)||(null===UF||void 0===UF?void 0:UF.vendor)||""}`, (null === (VF = NL()) || void 0 === VF ? void 0 : VF.gpu) !== tL && (GF.g.setItem(HL(), {
        gpu: tL
      }), QL = null), SL(), OL.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var FF;
          null === (FF = gL) || void 0 === FF || FF.hidden()
        } catch (LF) {
          Ey(), console.error("The quality steps stopped", LF)
        }
      }))
    }
    let zL = 0,
      BL = !0,
      oL = !0;

    function sL(FF) {
      oL && xL(FF)
    }

    function SL() {
      var FF;
      const LF = null !== (FF = NL()) && void 0 !== FF ? FF : {
          gpu: tL
        },
        yF = UL();
      zL = EL();
      const EF = wL();
      BL = yF[0] === (0, uF.r)(zL)[0] && null === (0, rF.k)(), oL = !(0, JF.h)(), gL = new mF({
          changed: (FF, LF) => {
            kL(), YL(LF.why, {
              fps: "left" === LF.why ? null : LF.fps,
              targetFps: LF.targetFps
            })
          },
          Ar: () => {
            sL({
              heldN: void 0
            })
          },
          held: FF => {
            var LF;
            const yF = UL()[FF],
              EF = {
                heldN: yF,
                heldAt: Date.now(),
                heldTarget: EL()
              };
            (null === (LF = NL()) || void 0 === LF ? void 0 : LF.failedUpN) === yF && (EF.failedUpN = void 0), sL(EF)
          },
          upFailed: FF => {
            sL({
              failedUpN: UL()[FF],
              failedUpAt: Date.now()
            })
          },
          noGain: FF => {
            xL({
              noGain: null === FF ? void 0 : rL(FF)
            })
          }
        }, {
          lowest: RL(yF, zL, EF),
          startStep: EF,
          noGain: BL ? AL(LF.noGain) : null,
          storesNoGain: BL,
          upWait: qL(LF, yF),
          probeShare: uL(),
          fpsCap: (0, rF.k)()
        }),
        function(FF) {
          const LF = {
            get step() {
              return FF.currentStep()
            },
            get n() {
              var FF;
              return null !== (FF = nL()) && void 0 !== FF ? FF : IL()
            },
            get scale() {
              var FF;
              return (0, uF.r)(EL())[0] / (null !== (FF = nL()) && void 0 !== FF ? FF : IL())
            },
            get msaaOff() {
              return JL()
            },
            get probeShare() {
              return uL()
            },
            log: FF.log,
            windows: FF.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: LF,
            configurable: !0
          })
        }(gL), kL()
    }

    function lL() {
      if (null !== gL && EL() !== zL) {
        const FF = jL();
        QL = null, SL(), YL("target", FF)
      }
    }
    const OL = new class {
      constructor(FF, LF) {
        this.send = FF, this.read = LF, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(FF, LF) {
        const yF = this.last;
        null !== yF && this.guarded((() => {
          const EF = this.read();
          if (EF.n !== yF.n || EF.target !== yF.target) {
            const VF = "target" === FF && EF.pixelScale !== yF.pixelScale ? "chosen" : FF;
            this.send({
              fromN: yF.n,
              toN: EF.n,
              fromTarget: yF.target,
              toTarget: EF.target,
              pixelScale: EF.pixelScale,
              why: VF,
              ...LF
            })
          }
          this.last = EF
        }))
      }
      guarded(FF) {
        try {
          FF()
        } catch (LF) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", LF)
        }
      }
    }((function(FF) {
      try {
        if (!jF.take(FF.why)) return;
        const LF = function(FF) {
            var LF;
            return {
              ...FF,
              dpr: (0, uF.k)(),
              displayScale: null !== (LF = (0, hF.c)()) && void 0 !== LF ? LF : null,
              fullscreen: OF(),
              iframe: (0, zF.h)(),
              pageMs: performance.now()
            }
          }(FF),
          EF = function(FF) {
            const {
              fromN: LF,
              toN: yF,
              why: EF,
              fullscreen: VF,
              iframe: UF
            } = FF;
            return [`pixel n ${sF(LF)} to ${sF(yF)}`, EF, SF(FF), lF(FF), "fullscreen " + (VF ? "yes" : "no"), "iframe " + (UF ? "yes" : "no")].join(", ")
          }(LF),
          VF = function(FF) {
            return {
              why: FF.why,
              fps: null === FF.fps ? "unread" : "read",
              displayScale: null === FF.displayScale ? "none" : "measured",
              fullscreen: String(FF.fullscreen),
              iframe: String(FF.iframe)
            }
          }(LF),
          UF = function(FF) {
            const LF = {
              fromN: FF.fromN,
              toN: FF.toN,
              fromTarget: FF.fromTarget,
              toTarget: FF.toTarget,
              pixelScale: FF.pixelScale,
              dpr: FF.dpr,
              pageMinutes: Math.round(FF.pageMs / 6e4 * 100) / 100
            };
            return null !== FF.fps && (LF.fps = FF.fps), null !== FF.targetFps && (LF.targetFps = FF.targetFps), null !== FF.displayScale && (LF.displayScale = FF.displayScale), LF
          }(LF);
        Promise.all([yF.e(104), yF.e(119), yF.e(303), yF.e(203), yF.e(168)]).then((() => yF(41842))).then((FF => {
          let {
            reportPixelNChange: yF
          } = FF;
          yF(LF.why, EF, VF, UF)
        })).catch((FF => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", FF)
        }))
      } catch (LF) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", LF)
      }
    }), (() => {
      var FF;
      const LF = (0, uF.N)(VF.b.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (FF = nL()) && void 0 !== FF ? FF : IL(),
        target: EL(),
        pixelScale: LF,
        auto: bL()
      }
    }));

    function jL() {
      var FF, LF, yF, EF, VF;
      return {
        fps: null !== (FF = null === (LF = gL) || void 0 === LF || null === (yF = LF.windows.at(-1)) || void 0 === yF ? void 0 : yF.fps) && void 0 !== FF ? FF : null,
        targetFps: null !== (EF = null === (VF = gL) || void 0 === VF ? void 0 : VF.lastTarget()) && void 0 !== EF ? EF : null
      }
    }

    function YL(FF, LF) {
      null !== gL && EL() !== zL || OL.note(FF, LF)
    }

    function xL(FF) {
      GF.g.setItem(HL(), {
        ...NL(),
        ...FF,
        gpu: tL
      })
    }
    let TL = 0,
      iL = 0,
      dL = 0,
      Fy = !1;

    function Ly() {
      TL++
    }

    function yy(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (lL(), null === gL) return;
      FF - dL >= 1e3 && (Fy = TL - iL > HF.d.sceneChange.meshesPerSecond, iL = TL, dL = FF);
      const VF = bL(),
        UF = OL.lastAuto();
      null !== UF && VF !== UF && YL("chosen", jL()), iF.c.isHeld() || TF.d.isHeld() ? gL.paused(FF) : gL.frame(FF, LF, yF && !document.hidden && VF, Fy || EF > 0 || (0, ZF.p)())
    }

    function Ey() {
      if (fL) return;
      fL = !0;
      const FF = jL();
      null !== gL && (gL = null, BL && xL({
        noGain: void 0
      }));
      try {
        kL()
      } catch (LF) {
        console.error("The quality steps' resize to the player's n failed", LF)
      }
      YL("stopped", FF)
    }

    function Vy() {
      var FF;
      null === (FF = gL) || void 0 === FF || FF.resized(performance.now())
    }
  },
  39202: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF
    });
    var EF = yF(104),
      VF = yF(747);

    function UF(FF, LF, yF) {
      if ("webgpu" === FF) return yF ? ((0, EF.seedGpuVendor)(yF), {
        vendor: yF,
        renderer: ""
      }) : null;
      try {
        const yF = function(FF, LF) {
          if ("transferControlToOffscreen" in LF) return "webgl" === FF ? LF.getContext("webgl2") : LF.getContext("webgl");
          return LF.getContext("webgl2")
        }(FF, LF);
        "webgl" === FF && yF && (0, VF.v)(yF);
        const UF = null === yF || void 0 === yF ? void 0 : yF.getExtension("WEBGL_debug_renderer_info");
        if (yF && UF) {
          const FF = String(yF.getParameter(UF.UNMASKED_VENDOR_WEBGL)),
            LF = String(yF.getParameter(UF.UNMASKED_RENDERER_WEBGL));
          return (0, EF.seedGpuVendor)(FF), (0, VF.B)(FF, LF), {
            vendor: FF,
            renderer: LF
          }
        }
        yF && (0, VF.B)(String(yF.getParameter(yF.VENDOR)), String(yF.getParameter(yF.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);