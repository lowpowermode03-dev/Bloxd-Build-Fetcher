export const id = 292;
export const ids = [292];
export const modules = {
  39960: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      f: () => mD,
      j: () => cD
    });
    const cD = 64,
      mD = 1e6;
    class kD {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(DD, ED) {
        const aD = DD - this.timedTotal >>> 0,
          kD = ED - this.usTotal >>> 0,
          TD = this.primed;
        return this.timedTotal = DD, this.usTotal = ED, this.primed = !0, !(!TD || aD > cD || kD > aD * mD) && (this.timed = aD, this.us = kD, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39954: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => LE,
      h: () => Ia,
      i: () => Ja,
      l: () => Ba,
      o: () => ba,
      r: () => Xa,
      v: () => Ra,
      z: () => qa,
      D: () => La,
      E: () => ka,
      G: () => na,
      H: () => sa,
      K: () => ya,
      N: () => oa,
      R: () => ua
    });
    var cD = aD(925),
      mD = aD(25),
      kD = aD(104),
      TD = aD(2238),
      vD = aD(6965),
      nD = aD(6678),
      sD = aD(6687),
      ID = aD(6662),
      uD = aD(6672);
    aD(3948), aD(3956);
    let yD = null;

    function SD() {
      return null !== yD && !(0, kD.isMobile)()
    }
    var CD = aD(6695),
      FD = aD(6709),
      jD = aD(44);
    class VD {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(DD, ED, aD) {
        this.windows += ED, this.fpsSum += DD * ED, this.minFps = Math.min(this.minFps, DD), this.masked ||= aD.masked, aD.masked || (this.clean += ED, this.cleanFpsSum += DD * ED, this.cleanMinFps = Math.min(this.cleanMinFps, DD)), this.held += aD.held, this.mainMs += aD.mainMs, this.mainSpanMs += aD.mainSpanMs, aD.masked || (this.gpuTimed += aD.gpuTimed, this.gpuUs += aD.gpuUs, this.cleanMainMs += aD.mainMs, this.cleanMainSpanMs += aD.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(DD) {
        return this.gpuTimed >= sD.b.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * DD * 100) / 100 : null
      }
      cause(DD) {
        const [ED, aD] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(DD),
          gpuTimed: this.gpuTimed,
          mainShare: aD > 0 ? Math.round(100 * Math.min(1, ED / aD)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: eD,
      target: bD,
      stepDown: WD,
      stepUp: wD,
      noGain: MD,
      probe: AD,
      gpuBoundStep: PD
    } = sD.b, ND = 1e3 / 60 * 1.08, GD = 1e3 / 55, tD = 1e3 / 45, KD = 1e3 / 30 * .92, HD = 1e3 / 30 * 1.08;
    class QD {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(DD, ED) {
        const aD = DD - this.lastMs;
        this.lastMs = DD;
        const cD = function(DD) {
          if (DD <= 0 || DD > 100) return -1;
          if (DD <= ND) return 0;
          if (DD >= GD && DD <= tD) return 1;
          return DD >= KD && DD <= HD ? 2 : -1
        }(aD);
        0 === cD && 2 === this.runBand && ED && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), cD !== this.runBand && (this.runBand = cD, this.runLength = 0), cD < 0 || ++this.runLength < 3 || (0 === cD ? this.votes60++ : 1 === cD ? (this.votesMid++, this.sumMidMs += aD) : (this.votes30++, ED && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function rD(DD, ED, aD) {
      const {
        fast: cD,
        masked: mD,
        longFrame: kD,
        paced: TD
      } = DD;
      return !kD && (cD && !TD || ED) ? mD && !aD ? "hold" : "rise" : mD ? DD.dropping ? "break" : "hold" : (kD ? cD || ED : cD && !aD) ? "hold" : "break"
    }
    const qD = eD.windowMs,
      BD = eD.settleMs,
      JD = eD.graceMs,
      RD = eD.minIntervals,
      XD = 1e3 * RD / qD,
      oD = Math.floor(1e4 / qD),
      LD = MD.backoffMs,
      xD = MD.maxMs;

    function iD(DD, ED) {
      return ED > 0 ? Math.round(DD / ED * 1e3) / 1e3 : 0
    }
    class zD {
      constructor(DD, ED) {
        let {
          lowest: aD,
          startStep: cD = 0,
          noGain: mD = null,
          storesNoGain: kD = !0,
          upWait: TD = null,
          probeShare: vD = 0,
          fpsCap: nD = null,
          gpuBoundRung: sD = null,
          gpuBoundOnly: ID = !1,
          causeStep: uD = null,
          refresh: yD = new QD
        } = ED;
        this.hooks = DD, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new VD, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(AD.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new VD, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = yD, this.gpuBoundRung = null !== sD && void 0 !== sD ? sD : -1, this.gpuBoundOnly = ID, this.causeStep = null !== uD && void 0 !== uD ? uD : -1, this.maxFps = Math.min(bD.maxFps, null !== nD && void 0 !== nD ? nD : bD.maxFps), this.lastTargetFps = this.maxFps, this.lowest = aD, this.probeShare = vD, this.step = Math.min(cD, aD), this.storesNoGain = kD, this.noGain = kD ? mD : null, this.climbing = this.step > 0;
        const SD = aD + 1;
        this.downUntilMs = new Array(SD).fill(0), this.downBackoffMs = new Array(SD).fill(0), this.noGainFps = new Array(SD).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(SD).fill(0), this.lenientUpFps = new Array(SD).fill(0), this.lenientUpAtMs = new Array(SD).fill(0), this.upFailures = new Array(SD).fill(0), this.upUntilMs = new Array(SD).fill(0), this.probeFailures = new Array(SD).fill(0), this.probeUntilMs = new Array(SD).fill(0), null !== TD && TD.step >= 0 && TD.step < SD && (this.upUntilMs[TD.step] = TD.untilMs)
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
      gpuFrames(DD, ED) {
        this.windowGpuTimed += DD, this.windowGpuUs += ED
      }
      mainWork(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (ED ? this.ownMainMs += DD : this.pendingMainMs += DD)
      }
      frame(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(DD, aD && !cD), !aD) return void this.leave(DD);
        const mD = DD - this.lastFrameMs,
          kD = this.resizeStall(DD);
        if (mD > 2e3 && !kD && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = DD, this.quietUntilMs = Math.max(this.quietUntilMs, DD + JD), this.graceUntilMs = DD + JD, this.windowStartMs = -1, void(this.slowStartMs = -1);
        mD > 500 && (this.hitch(DD), kD && (this.slowStartMs = -1)), this.lastFrameMs = DD, DD >= this.quietUntilMs && this.countWindow(DD, ED, cD) || ED && DD >= this.graceUntilMs && this.countSlow(DD, cD)
      }
      countWindow(DD, ED, aD) {
        if (this.windowStartMs < 0) return !!ED && (this.windowStartMs = DD, this.lastDrawnMs = DD, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = aD, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= aD, !ED) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, DD - this.lastDrawnMs), this.lastDrawnMs = DD;
        const cD = DD - this.windowStartMs;
        if (cD < qD) return !1;
        const mD = this.windowIntervals,
          kD = 1e3 * mD / cD,
          TD = this.windowHeld,
          vD = this.windowMaxIntervalMs,
          nD = this.windowMasked;
        if (this.windowStartMs = -1, mD < RD) return !1;
        this.slowStartMs = -1;
        const sD = this.targetFps();
        return this.decide(kD, 1, {
          fast: kD >= sD * bD.cleanShare,
          dropping: kD < sD * bD.dropShare,
          masked: nD,
          longFrame: vD > bD.cleanMaxIntervalMs,
          paced: TD > bD.maxHeldFrames && kD < .999 * sD,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: TD,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? cD : 0
        }, DD), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(DD, ED) {
        if (this.slowStartMs < 0) return this.slowStartMs = DD, this.slowIntervals = 0, this.slowMasked = ED, void(this.slowMainMs = 0);
        this.slowMasked ||= ED, this.slowIntervals++;
        const aD = DD - this.slowStartMs;
        if (aD < 1e4) return;
        const cD = 1e3 * this.slowIntervals / aD,
          mD = this.slowMasked,
          kD = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(DD, ED), cD < XD && (this.windowStartMs = -1, this.decide(cD, oD, {
          fast: !1,
          dropping: !0,
          masked: mD,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: kD,
          mainSpanMs: this.wantsCause() ? aD : 0
        }, DD))
      }
      resizeStall(DD) {
        return this.lastFrameMs - this.resizedMs <= BD && DD - this.lastFrameMs <= 15e3
      }
      paused(DD) {
        this.refresh.frame(DD, !1), DD - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, DD + JD), this.graceUntilMs = DD + JD), this.lastFrameMs = DD, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(DD)
      }
      resized(DD) {
        this.resizedMs = DD, this.hitch(DD)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(DD) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(DD))
      }
      hitch(DD) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, DD + BD)
      }
      left(DD) {
        var ED, aD;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const cD = this.phase;
        "watch" !== cD.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === cD.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, DD + LD)), "down" !== cD.kind && "confirm" !== cD.kind || this.unjudgedDown(cD.from, DD), this.setStep(cD.from, 0, DD, "left"), "up" === cD.kind && (this.climbed = cD.fromClimbed)), null === (ED = (aD = this.hooks).stopped) || void 0 === ED || ED.call(aD)
      }
      unjudgedDown(DD, ED) {
        this.downUntilMs[DD] = ED + LD, this.noGainFps[DD] = 0, 0 === DD && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ED + LD)
        })
      }
      decide(DD, ED, aD, cD) {
        var mD, kD, TD, vD;
        const {
          dropping: nD,
          masked: sD
        } = aD;
        128 === this.windows.length && this.windows.shift();
        const ID = {
          atMs: cD,
          step: this.step,
          fps: Math.round(10 * DD) / 10,
          windows: ED,
          masked: sD,
          dropping: nD
        };
        this.windows.push(ID), null === (mD = (kD = this.hooks).window) || void 0 === mD || mD.call(kD, ID), this.decideFrom(DD, ED, aD, cD), null === (TD = (vD = this.hooks).decided) || void 0 === TD || TD.call(vD)
      }
      decideFrom(DD, ED, aD, cD) {
        const {
          dropping: mD,
          masked: kD
        } = aD, TD = this.phase;
        switch (TD.kind) {
          case "watch": {
            if (this.held) return;
            kD || 1 !== ED || (this.baseFps[this.baseNext] = DD, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const TD = !mD && this.keptAfterDip(this.step) && DD >= this.keptFps[this.step] * wD.recoverGain;
            return void this.watch(DD, ED, rD(aD, TD, !1), aD, cD)
          }
          case "down": {
            const mD = TD.judged;
            if (mD.add(DD, ED, aD), mD.windows < WD.judgeWindows) return;
            const kD = mD.fps(),
              vD = Math.min(mD.slowestFps(), TD.fromFps * WD.keepGain);
            return void(TD.gpuBound ? this.judgeRung(TD, kD, vD, cD) : kD >= TD.fromFps * WD.keepGain ? this.keepDown(TD.from, TD.fromFps, kD, vD, cD) : this.noGainFrom(TD, kD, cD))
          }
          case "confirm": {
            if (!this.judgingRungTrial(TD, DD, ED, aD, PD.confirmWindows, cD)) return;
            const mD = TD.judged.fps(),
              kD = {
                ...TD.evidence,
                afterGain: iD(TD.rungFps, mD)
              };
            return void(this.gpuBoundBarMet(TD.rungFps, mD) ? (this.setStep(TD.from + 1, TD.rungFps, cD, "down_kept", kD), this.keepDown(TD.from, TD.fromFps, TD.rungFps, TD.markFps, cD, !1)) : this.noGainFrom(TD, this.rungNoGainFps(TD.rungFps, TD.fromFps), cD, kD, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(TD, DD, ED, aD, PD.releaseTrialWindows, cD)) return;
            const mD = TD.judged.fps(),
              kD = {
                gain: iD(mD, TD.rungFps),
                afterGain: null,
                ...TD.cause
              };
            if (mD >= TD.rungFps * PD.releaseShare) this.keptFps[TD.from] = 0, this.noGainFrom({
              from: TD.from - 1,
              fromFps: mD,
              early: !1
            }, TD.rungFps, cD, kD, "released");
            else {
              const DD = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === DD ? LD : Math.min(2 * DD, xD), this.recheckUntilMs = cD + this.recheckBackoffMs, this.watchAt(TD.from), this.setStep(TD.from, mD, cD, "recheck_kept", kD)
            }
            return
          }
          case "up": {
            const ED = this.keptAfterDip(TD.from),
              vD = rD(aD, ED && !mD, !0);
            if ("hold" === vD && (TD.maskedHolds += kD ? 1 : 0, ++TD.holds <= wD.trialHoldWindows)) return;
            if ("rise" !== vD) return kD || "hold" === vD && TD.maskedHolds > 0 ? this.spoilTrial(TD, DD, cD) : this.failTrialOf(TD, DD, cD), void(this.climbed = TD.fromClimbed);
            if (TD.fpsSum += DD, kD || (TD.cleanJudged++, TD.cleanFpsSum += DD), ++TD.judged >= wD.trialWindows) {
              const aD = TD.cleanJudged > 0,
                mD = aD ? TD.cleanFpsSum / TD.cleanJudged : TD.fpsSum / TD.judged;
              if (ED && !this.probeBarMet(mD, TD.baseFps)) return aD ? this.failTrialOf(TD, DD, cD) : this.spoilTrial(TD, DD, cD), void(this.climbed = TD.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: TD.from,
                heldWindows: 0,
                below: TD.fromClimbed
              }, this.lenientUpFps[this.step] = ED ? TD.fpsSum / TD.judged : 0, this.lenientUpAtMs[this.step] = cD, this.record(cD, DD, "up_kept")
            }
            return
          }
        }
      }
      watch(DD, ED, aD, cD, mD) {
        const {
          dropping: kD,
          masked: TD
        } = cD, vD = this.climbed;
        if (null !== vD && !kD && !TD && ++vD.heldWindows >= wD.heldWindows && (this.climbed = null, this.record(mD, DD, "held"), this.hooks.held(this.step)), kD ? this.dropRun.add(DD, ED, cD) : this.dropRun.reset(), "hold" !== aD && (this.cleanRun = "rise" === aD ? this.cleanRun + 1 : 0), kD ? this.probeQuiet = 0 : TD || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(DD, ED, cD, mD)) return;
        const nD = null !== this.climbed ? wD : WD,
          sD = this.dropRun;
        if (sD.windows >= (sD.masked ? nD.maskedWindows : nD.dropWindows)) {
          const ED = sD.fps(),
            aD = sD.clean >= WD.dropWindows && ED < this.noGainFps[this.step] * MD.heavierShare,
            cD = sD.cause(ED);
          this.dropRun.reset();
          const kD = this.climbed;
          if (this.step !== this.causeStep || null !== kD || this.slowReported || (this.slowReported = !0, this.hooks.slow(cD)), null !== kD) this.failUp(this.step, kD.from, DD, mD), this.climbed = kD.below;
          else if (this.step < this.lowest && (aD || this.waitOver(mD))) {
            const DD = this.step + 1 === this.gpuBoundRung,
              aD = DD ? this.rungBlock(cD) : null;
            var ID;
            if (null !== aD) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], mD + PD.cpuBoundWaitMs), void((null === (ID = this.log.at(-1)) || void 0 === ID ? void 0 : ID.why) !== aD && this.setStep(this.step, ED, mD, aD, {
              gain: null,
              afterGain: null,
              ...cD
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: ED,
              early: !this.waitOver(mD),
              judged: new VD,
              gpuBound: DD,
              cause: cD
            }, this.setStep(this.step + 1, ED, mD, "down")
          }
          return
        }
        const uD = this.step - 1;
        uD < 0 || mD < this.upUntilMs[uD] || (this.cleanRun >= (this.climbing ? wD.climbWindows : wD.cleanWindows) ? this.tryUp(DD, mD, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= AD.windows && this.baseCount > 0 && mD >= this.probeUntilMs[uD] && this.tryUp(DD, mD, "probe"))
      }
      rungBlock(DD) {
        let {
          mainShare: ED,
          gpuBusy: aD
        } = DD;
        return null !== ED && ED >= PD.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === aD ? "gpu_unread" : aD < PD.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(DD, ED, aD) {
        const cD = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: cD,
          probe: "probe" === aD,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, DD, ED, aD)
      }
      judgeRung(DD, ED, aD, cD) {
        const mD = {
          gain: iD(ED, DD.fromFps),
          afterGain: null,
          ...DD.cause
        };
        if (!this.gpuBoundBarMet(ED, DD.fromFps)) return void this.noGainFrom(DD, this.rungNoGainFps(ED, DD.fromFps), cD, mD);
        const {
          from: kD,
          fromFps: TD,
          early: vD
        } = DD;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: kD,
          fromFps: TD,
          early: vD,
          rungFps: ED,
          markFps: aD,
          evidence: mD,
          judged: new VD
        }, this.setStep(kD, ED, cD, "confirm", mD)
      }
      rungNoGainFps(DD, ED) {
        return Math.min(DD, ED * WD.keepGain)
      }
      judgingRungTrial(DD, ED, aD, cD, mD, kD) {
        return aD === oD ? (this.spoilRungTrial(DD, ED, kD), !1) : (DD.judged.add(ED, aD, cD), !(DD.judged.windows < mD) && (0 !== DD.judged.clean || (this.spoilRungTrial(DD, ED, kD), !1)))
      }
      spoilRungTrial(DD, ED, aD) {
        "confirm" === DD.kind ? this.unjudgedDown(DD.from, aD) : this.recheckUntilMs = Math.max(this.recheckUntilMs, aD + LD), this.watchAt(DD.from), this.setStep(DD.from, ED, aD, "spoiled")
      }
      gpuBoundBarMet(DD, ED) {
        const {
          keepGain: aD,
          cleanShare: cD,
          cleanKeepGain: mD
        } = PD;
        return DD >= ED * aD || DD >= this.lastTargetFps * cD && DD >= ED * mD
      }
      recheckWhenSlow(DD, ED, aD, cD) {
        const mD = this.rungSlow;
        if (!aD.dropping) return mD.reset(), !1;
        if (mD.add(DD, ED, aD), mD.windows < PD.releaseDropWindows || cD < this.recheckUntilMs) return !1;
        const kD = mD.fps(),
          TD = this.step;
        return this.watchAt(TD), this.phase = {
          kind: "recheck",
          from: TD,
          rungFps: kD,
          cause: mD.cause(kD),
          judged: new VD
        }, this.setStep(TD - 1, kD, cD, "recheck"), !0
      }
      probeBarMet(DD, ED) {
        return 0 === this.probeShare || 0 === ED || DD >= Math.min(ED, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const DD = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((DD, ED) => DD - ED)),
          ED = DD.length >> 1;
        return 0 === DD.length ? 0 : DD.length % 2 === 1 ? DD[ED] : (DD[ED - 1] + DD[ED]) / 2
      }
      waitOver(DD) {
        return !(0 === this.step && null !== this.noGain && DD < this.noGain.untilMs) && DD >= this.downUntilMs[this.step]
      }
      keptAfterDip(DD) {
        return this.keptFps[DD] > 0
      }
      keepDown(DD, ED, aD, cD, mD) {
        let kD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = cD;
        const TD = this.lenientUpFps[DD];
        TD > 0 && mD - this.lenientUpAtMs[DD] < wD.lenientFailMs && ED * wD.recoverGain >= TD && this.failTrial(DD, mD), this.downBackoffMs[DD] = 0, this.noGainFps[DD] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), kD && this.record(mD, aD, "down_kept"), 0 === DD && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Dy(this.step)
      }
      noGainFrom(DD, ED, aD, cD) {
        var mD, kD;
        let {
          from: TD,
          fromFps: vD,
          early: nD
        } = DD, sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const ID = 0 === TD && this.storesNoGain,
          uD = ID ? null !== (mD = null === (kD = this.noGain) || void 0 === kD ? void 0 : kD.backoffMs) && void 0 !== mD ? mD : 0 : this.downBackoffMs[TD],
          yD = 0 === uD ? LD : nD ? uD : Math.min(2 * uD, xD),
          SD = Math.max(vD, ED);
        this.downBackoffMs[TD] = yD, this.downUntilMs[TD] = aD + yD, this.noGainFps[TD] = SD, ID && (this.noGain = {
          untilMs: aD + yD,
          backoffMs: yD,
          fps: SD
        }, this.hooks.noGain(this.noGain)), this.watchAt(TD), this.setStep(TD, ED, aD, sD, cD)
      }
      spoilTrial(DD, ED, aD) {
        DD.probe && (this.probeUntilMs[this.step] = aD + wD.failWaitsMs[0]), this.watchAt(DD.from), this.setStep(DD.from, ED, aD, "spoiled")
      }
      failTrialOf(DD, ED, aD) {
        if (!DD.probe) return void this.failUp(this.step, DD.from, ED, aD);
        const cD = wD.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = aD + cD[Math.min(++this.probeFailures[this.step], cD.length) - 1], this.watchAt(DD.from), this.setStep(DD.from, ED, aD, "up_failed")
      }
      failUp(DD, ED, aD, cD) {
        this.failTrial(DD, cD), this.watchAt(ED), this.setStep(ED, aD, cD, "up_failed")
      }
      failTrial(DD, ED) {
        this.climbing = !1, this.lenientUpFps[DD] = 0;
        const aD = wD.failWaitsMs;
        this.upUntilMs[DD] = ED + aD[Math.min(++this.upFailures[DD], aD.length) - 1], this.hooks.upFailed(DD)
      }
      watchAt(DD) {
        this.phase = {
          kind: "watch"
        }, this.climbed = DD === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(DD, ED, aD, cD, mD) {
        const kD = DD !== this.step;
        kD && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = DD, this.record(aD, ED, cD, mD), kD ? (this.slowStartMs = -1, this.resized(aD), this.hooks.changed(DD, this.log[this.log.length - 1])) : void 0 !== mD && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(DD, ED, aD, cD) {
        64 === this.log.length && this.log.shift();
        const mD = {
          atMs: DD,
          step: this.step,
          fps: Math.round(10 * ED) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: aD
        };
        void 0 !== cD && (mD.evidence = cD), this.log.push(mD)
      }
    }
    var fD = aD(39960),
      lD = aD(944),
      hD = aD(837);
    const YD = ["target", "chosen", "stopped", "next_game"],
      UD = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const pD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function gD(DD) {
      var ED;
      const aD = Math.floor(DD + 1e-6),
        cD = null !== (ED = pD[aD]) && void 0 !== ED ? ED : "many";
      return DD - aD < .001 ? cD : `${cD} plus`
    }

    function ZD(DD) {
      let {
        fps: ED,
        targetFps: aD
      } = DD;
      if (null === ED || null === aD || aD <= 0) return "fps unread";
      const {
        cleanShare: cD,
        dropShare: mD
      } = sD.b.target;
      return ED >= aD * cD ? "fps at target" : ED < aD * mD ? "fps dropping" : "fps near target"
    }

    function OD(DD) {
      let {
        dpr: ED,
        displayScale: aD
      } = DD;
      return null === aD ? "display scale none" : Math.abs(ED - aD) < .001 ? "display scale same" : "display scale zoomed"
    }

    function dD() {
      var DD, ED;
      if ("undefined" === typeof document) return !1;
      const aD = document;
      return null !== (null !== (DD = null !== (ED = aD.fullscreenElement) && void 0 !== ED ? ED : aD.webkitFullscreenElement) && void 0 !== DD ? DD : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const DE = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(DD) {
        const ED = !YD.includes(DD) && !UD.includes(DD);
        return !(this.sent.has(DD) || ED && this.governorSent >= 3) && (this.sent.add(DD), ED && this.governorSent++, !0)
      }
    };
    var EE = aD(39963);
    const aE = 0,
      cE = 1;
    class mE {
      constructor(DD, ED, aD, cD) {
        this.Dy = DD, this.target = ED, this.now = aD, this.hooks = cD, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(DD, ED) {
        var aD, cD;
        const mD = null !== (aD = null === (cD = this.Dy) || void 0 === cD ? void 0 : cD.sharpness) && void 0 !== aD ? aD : "coarse_once";
        !DD && ED && this.hooks.mark("coarse_once" === mD ? "steady_open_unpicked" : "coarse" === mD ? "steady_open_coarse" : "steady_open_sharp"), (DD || "coarse_once" !== mD) && this.hold(!0)
      }
      window(DD) {
        let {
          windows: ED,
          masked: aD,
          dropping: cD
        } = DD;
        const mD = aD ? 0 : ED;
        this.held ? this.watchPick(mD, cD) : (this.all += ED, this.clean += mD, null === this.trial ? (this.run = cD ? this.run + ED : 0, this.runClean = cD ? this.runClean + mD : 0) : this.trial.clean += mD)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(DD) {
        if (this.held) return;
        if ("down" === DD) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const ED = this.trialRead();
        this.trial = null, "no_gain" === DD && ED ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var DD;
        if (this.held) return;
        const ED = this.trialRead();
        if (this.trial = null, !ED) return void this.unread();
        const aD = "coarse_once" === (null === (DD = this.Dy) || void 0 === DD ? void 0 : DD.sharpness);
        this.store(aD ? "coarse" : "coarse_once"), this.hooks.mark(aD ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(aD)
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
      pickSharp(DD) {
        this.store(DD ? "sharp_no_gain" : "sharp"), this.hooks.mark(DD ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(DD) {
        this.held = !0, this.settled = DD, this.hooks.hold()
      }
      store(DD) {
        this.Dy = {
          target: this.target,
          at: this.now(),
          sharpness: DD
        }, this.hooks.store(this.Dy)
      }
      watchPick(DD, ED) {
        var aD;
        const cD = null === (aD = this.Dy) || void 0 === aD ? void 0 : aD.sharpness;
        if (!this.settled || "sharp" !== cD && "sharp_no_gain" !== cD) return;
        if (this.bad = Math.max(0, this.bad + (ED ? DD : -3 * DD)), this.bad < 60) return;
        const mD = "sharp_no_gain" === cD;
        this.store(mD ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(mD ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var kE = aD(6959),
      TE = aD(3295),
      vE = aD(6772),
      nE = aD(7633),
      sE = aD(7641);
    const IE = sD.b.windows.windowMs,
      uE = sD.b.target.maxFps * sD.b.target.dropShare;
    class yE {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(DD, ED, aD) {
        const cD = DD - this.lastMs;
        if (this.lastMs = DD, this.startMs < 0 || cD > 15e3) return this.startMs = ED ? DD : -1, this.drawn = 0, void(this.lowMs = 0);
        if (aD && (this.lowMs += cD), !ED) return;
        this.drawn++;
        const mD = DD - this.startMs;
        mD < IE || ((0, sE.c)(mD, 1e3 * this.drawn / mD < uE, this.lowMs), this.startMs = DD, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var SE = aD(1656),
      CE = aD(875);
    const FE = "autoGraphics",
      jE = "autoGraphicsProbe",
      VE = 6048e5,
      eE = "startScale";

    function bE() {
      return (0, nD.O)(mD.d.get("clientEscMenuOptions").pixelScale) * (0, nD.J)()
    }

    function WE() {
      return (0, ID.e)() || (0, FD.l)()
    }

    function wE() {
      return (0, ID.o)() && !(0, FD.l)()
    }

    function ME() {
      const DD = bE(),
        ED = (0, nD.t)(DD);
      if (WE()) return function(DD, ED) {
        const aD = gE(DD, ED) + 1;
        return DD.slice(aD < DD.length ? aD : 0)
      }(ED, DD);
      if (wE()) {
        const aD = gE(ED, DD);
        return ED.slice(aD, aD + 2)
      }
      return PE() ? (0, uD.j)(ED, DD) : null === (0, ID.k)() ? ED : ED.slice(gE(ED, DD))
    }

    function AE() {
      return WE() || wE() || (0, CD.f)()
    }

    function PE() {
      return (0, uD.p)() && !AE()
    }

    function NE(DD) {
      return null === (0, uD.g)() || AE() ? null : (0, uD.d)((0, nD.t)(DD), DD)
    }
    let GE = null,
      tE = -1;
    const KE = new Set;

    function HE(DD, ED) {
      KE.has(DD) || (KE.add(DD), (0, SE.r)(ED))
    }
    let QE = null;

    function rE() {
      if (null === QE) {
        const DD = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: ED,
            weakKeepShare: aD
          } = sD.b.probe;
        if (null === DD) QE = 0;
        else {
          const cD = Number(DD),
            mD = 1 === cD ? (0, TE.h)() ? aD : ED : cD > .5 && cD < 1 ? cD : 0;
          0 !== cD && 0 === mD && console.warn(`?stepProbe=${DD} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), QE = mD
        }
      }
      return QE
    }

    function qE() {
      return rE() > 0 ? jE : FE
    }

    function BE() {
      const DD = jD.h.getItem(qE());
      return "object" !== typeof DD || null === DD || "string" !== typeof DD.gpu ? null : DD
    }

    function JE(DD) {
      return {
        untilEpochMs: Date.now() + (DD.untilMs - performance.now()),
        backoffMs: DD.backoffMs,
        fps: DD.fps
      }
    }

    function RE(DD) {
      return void 0 === DD || "number" !== typeof DD.fps ? null : {
        untilMs: performance.now() + (DD.untilEpochMs - Date.now()),
        backoffMs: DD.backoffMs,
        fps: DD.fps
      }
    }
    let XE = null;

    function oE() {
      if (null === XE) {
        const DD = new URLSearchParams(window.location.search).get("msaa");
        XE = mD.d.get("clientEscMenuOptions").antiAliasing && ("0" === DD || "1" !== DD && (!(0, vD.g)("antiAliasing") && (0, TE.h)() || !(0, vD.g)("antiAliasing") && (0, FD.l)()))
      }
      return XE
    }

    function LE() {
      return oE() || (0, kE.l)()
    }

    function xE(DD) {
      const ED = "number" === typeof DD ? Date.now() - DD : -1;
      return ED >= 0 && ED < VE
    }
    let iE = null;

    function zE() {
      return iE ??= (0, kD.getDeviceDefaultPixelScale)(), fE(iE)
    }

    function fE(DD) {
      const ED = mD.d.get("clientEscMenuOptions");
      return ED.pixelSmoothing && !(0, vD.g)("pixelScale") && ED.pixelScale === DD
    }

    function lE() {
      var DD;
      const ED = null === (DD = BE()) || void 0 === DD ? void 0 : DD.steady;
      return (null === ED || void 0 === ED ? void 0 : ED.target) === bE() && xE(ED.at) ? ED : null
    }

    function hE() {
      return nE.c.isHeld() || vE.b.isHeld()
    }
    let YE = null,
      UE = 0;

    function pE() {
      if (null === YE || UE !== bE()) {
        var DD;
        UE = bE();
        const aD = Number(null !== (DD = new URLSearchParams(window.location.search).get(eE)) && void 0 !== DD ? DD : ""),
          cD = ME();
        if (aD > 0 && aD <= 1) YE = (0, nD.F)(cD, cD[0] / aD);
        else if (wE()) YE = Math.min("coarse" === (null === (ED = lE()) || void 0 === ED ? void 0 : ED.sharpness) ? cE : aE, cD.length - 1);
        else {
          const DD = BE(),
            ED = gE(cD, bE()),
            aD = !(0, TE.p)() && xE(null === DD || void 0 === DD ? void 0 : DD.heldAt) && (null === DD || void 0 === DD ? void 0 : DD.heldTarget) === bE() ? null === DD || void 0 === DD ? void 0 : DD.heldN : void 0;
          YE = "number" === typeof aD ? Math.min(ED, (0, nD.F)(cD, aD)) : ED
        }
      }
      var ED;
      return YE
    }

    function gE(DD, ED) {
      return (0, nD.F)(DD, (0, nD.I)(ED))
    }

    function ZE(DD, ED) {
      var aD;
      const cD = ED.indexOf(null !== (aD = DD.failedUpN) && void 0 !== aD ? aD : -1);
      return cD >= 0 && xE(DD.failedUpAt) ? {
        step: cD,
        untilMs: performance.now() + sD.b.stepUp.failWaitsMs[0]
      } : null
    }
    let OE = null;
    const dE = new fD.b;
    let Da = !1,
      Ea = "";
    const aa = new Set;

    function ca() {
      for (const DD of aa) DD()
    }

    function ma() {
      return Da ? null : (Ma(), null === OE ? (null !== iE || null !== (0, kD.peekGpuVendor)() ? zE() : fE(1)) ? pE() : null : zE() ? OE.currentStep() : null)
    }

    function ka() {
      const DD = function(DD) {
        return SD() ? yD ? (0, uD.l)(DD) : (0, nD.I)(DD) : null
      }(bE());
      if (null !== DD) return DD === Ta() ? null : DD;
      const ED = ma();
      if (null === ED) return null;
      const aD = ME(),
        cD = aD[Math.min(ED, aD.length - 1)];
      return cD === Ta() ? null : cD
    }

    function Ta() {
      return (0, nD.z)(mD.d.get("clientEscMenuOptions").pixelScale, (0, nD.J)())
    }

    function va() {
      if (wE()) return ME()[pE()];
      if (!WE()) return Ta();
      const DD = ME();
      return DD[gE(DD, bE())]
    }

    function na() {
      const DD = null === OE || SD() ? null : ka();
      return null !== DD && DD !== va()
    }

    function sa() {
      const DD = null === OE || SD() ? null : ka();
      return null !== DD && DD > va()
    }

    function Ia() {
      ca(), Ga("chosen", Pa())
    }

    function ua(DD) {
      return aa.add(DD), () => {
        aa.delete(DD)
      }
    }

    function ya(DD, ED, aD) {
      var mD;
      if (null !== OE || Da || (0, TE.p)()) return;
      const kD = (0, EE.g)(DD, ED, aD);
      null !== kD && ((0, TE.s)(kD.vendor), (0, FD.r)(), "" !== kD.renderer && (0, cD.x)(kD.vendor, kD.renderer)), Ea = `${DD}:${(null===kD||void 0===kD?void 0:kD.renderer)||(null===kD||void 0===kD?void 0:kD.vendor)||""}`, (null === (mD = BE()) || void 0 === mD ? void 0 : mD.gpu) !== Ea && (jD.h.setItem(qE(), {
        gpu: Ea
      }), YE = null), wa(), Aa.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var DD, ED;
          null === (DD = GE) || void 0 === DD || DD.stop(), null === (ED = OE) || void 0 === ED || ED.hidden()
        } catch (aD) {
          oa("hidden", aD), console.error("The quality steps stopped", aD)
        }
      }))
    }
    let Sa = 0,
      Ca = !0,
      Fa = !0,
      ja = null,
      Va = "";

    function ea() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function ba() {
      null !== ja && null !== OE && (YE = null, ja.reopens() && (wa(OE.refresh), Ga("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function Wa(DD) {
      Fa && ta(DD)
    }

    function wa(DD) {
      var ED;
      const aD = null !== (ED = BE()) && void 0 !== ED ? ED : {
          gpu: Ea
        },
        cD = ME();
      Sa = bE();
      const mD = pE(),
        TD = wE();
      Ca = !TD && cD[0] === (0, nD.t)(Sa)[0] && null === (0, ID.k)(), Fa = !TD && !(0, FD.l)();
      const vD = function(DD, ED, aD) {
          const cD = DD.length - 1;
          if (!(0, kD.isMobile)()) return (0, CD.f)() ? cD : Math.max(aD, (0, nD.n)(DD, ED));
          const mD = (0, nD.F)(DD, (0, nD.I)(ED));
          return rE() > 0 && (0, TE.h)() ? cD : Math.min(cD, Math.max(aD, mD + sD.b.pixels.mobileRungsBelowStart))
        }(cD, Sa, mD),
        yD = function(DD, ED) {
          return PE() && (0, uD.f)((0, nD.t)(ED), ED) ? DD.length - 1 : null
        }(cD, Sa);
      tE = null !== yD && void 0 !== yD ? yD : -1, GE ??= null === (0, uD.g)() ? null : new yE;
      const SD = DD => {
        const ED = function(DD, ED) {
          let {
            why: aD,
            step: cD,
            evidence: mD
          } = DD;
          if (null === ED) return null;
          if ("down" === aD) return cD === ED ? "floor_tried" : null;
          if (void 0 === mD) return null;
          switch (aD) {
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
        }(DD, yD);
        null !== ED && HE(ED, {
          milestone: "desktop_floor_step",
          value: ED,
          atMs: performance.now()
        })
      };
      OE = new zD({
          changed: (DD, ED) => {
            var aD;
            null === (aD = ja) || void 0 === aD || aD.changed(ED.why), ca(), Ga(ED.why, Na(ED)), SD(ED)
          },
          judged: DD => {
            Ga(DD.why, Na(DD), !0), SD(DD)
          },
          slow: DD => {
            let {
              gpuBusy: ED,
              gpuTimed: aD,
              mainShare: cD
            } = DD;
            HE("slow", {
              milestone: "desktop_floor_slow",
              value: (0, CE.Nc)(ED, aD, cD),
              atMs: performance.now()
            })
          },
          Dy: () => {
            var DD;
            null === (DD = ja) || void 0 === DD || DD.keptCoarse(), Wa({
              heldN: void 0
            })
          },
          held: DD => {
            var ED;
            const aD = ME()[DD],
              cD = {
                heldN: aD,
                heldAt: Date.now(),
                heldTarget: bE()
              };
            (null === (ED = BE()) || void 0 === ED ? void 0 : ED.failedUpN) === aD && (cD.failedUpN = void 0), Wa(cD)
          },
          upFailed: DD => {
            Wa({
              failedUpN: ME()[DD],
              failedUpAt: Date.now()
            })
          },
          noGain: DD => {
            ta({
              noGain: null === DD ? void 0 : JE(DD)
            })
          },
          window: DD => {
            var ED;
            null === (ED = ja) || void 0 === ED || ED.window(DD)
          },
          decided: () => {
            var DD;
            null === (DD = ja) || void 0 === DD || DD.settle()
          },
          stopped: () => {
            var DD;
            null === (DD = ja) || void 0 === DD || DD.stopped()
          }
        }, {
          lowest: vD,
          startStep: mD,
          noGain: Ca ? RE(aD.noGain) : null,
          storesNoGain: Ca,
          upWait: TD ? null : ZE(aD, cD),
          probeShare: rE(),
          fpsCap: (0, ID.k)(),
          gpuBoundRung: yD,
          gpuBoundOnly: "floor075_gpu" === (0, uD.g)(),
          causeStep: NE(Sa),
          refresh: DD
        }), dE.reset(), ja = null, TD && function(DD, ED) {
          ja = new mE(lE(), bE(), Date.now, {
            store: DD => {
              ta({
                steady: DD
              })
            },
            mark: DD => {
              HE(DD.startsWith("steady_open_") ? "steady_open" : DD, {
                milestone: "steady_picture",
                value: DD,
                atMs: performance.now()
              })
            },
            hold: () => {
              DD.hold()
            }
          }), Va = ea(), ja.start(ED === aE, zE())
        }(OE, vD),
        function(DD) {
          const ED = {
            get step() {
              return DD.currentStep()
            },
            get n() {
              var DD;
              return null !== (DD = ka()) && void 0 !== DD ? DD : Ta()
            },
            get scale() {
              var DD;
              return (0, nD.t)(bE())[0] / (null !== (DD = ka()) && void 0 !== DD ? DD : Ta())
            },
            get msaaOff() {
              return LE()
            },
            get probeShare() {
              return rE()
            },
            log: DD.log,
            windows: DD.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: ED,
            configurable: !0
          })
        }(OE), ca()
    }

    function Ma() {
      if (null !== OE && bE() !== Sa) {
        const DD = Pa();
        YE = null, wa(), Ga("target", DD)
      }
    }
    const Aa = new class {
      constructor(DD, ED) {
        this.send = DD, this.read = ED, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const cD = this.last;
        null !== cD && this.guarded((() => {
          const mD = this.read();
          if (aD || mD.n !== cD.n || mD.target !== cD.target) {
            const aD = "target" === DD && mD.pixelScale !== cD.pixelScale ? "chosen" : DD;
            this.send({
              fromN: cD.n,
              toN: mD.n,
              fromTarget: cD.target,
              toTarget: mD.target,
              pixelScale: mD.pixelScale,
              why: aD,
              ...ED
            })
          }
          this.last = mD
        }))
      }
      guarded(DD) {
        try {
          DD()
        } catch (ED) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", ED)
        }
      }
    }((function(DD) {
      try {
        if (!DE.take(DD.why)) return;
        const ED = function(DD) {
            var ED;
            return {
              ...DD,
              dpr: (0, nD.m)(),
              displayScale: null !== (ED = (0, lD.d)()) && void 0 !== ED ? ED : null,
              fullscreen: dD(),
              iframe: (0, hD.d)(),
              pageMs: performance.now()
            }
          }(DD),
          cD = function(DD) {
            const {
              fromN: ED,
              toN: aD,
              why: cD,
              fullscreen: mD,
              iframe: kD
            } = DD;
            return [`pixel n ${gD(ED)} to ${gD(aD)}`, cD, ZD(DD), OD(DD), "fullscreen " + (mD ? "yes" : "no"), "iframe " + (kD ? "yes" : "no")].join(", ")
          }(ED),
          mD = function(DD) {
            return {
              why: DD.why,
              fps: null === DD.fps ? "unread" : "read",
              displayScale: null === DD.displayScale ? "none" : "measured",
              fullscreen: String(DD.fullscreen),
              iframe: String(DD.iframe)
            }
          }(ED),
          kD = function(DD) {
            const ED = {
              fromN: DD.fromN,
              toN: DD.toN,
              fromTarget: DD.fromTarget,
              toTarget: DD.toTarget,
              pixelScale: DD.pixelScale,
              dpr: DD.dpr,
              pageMinutes: Math.round(DD.pageMs / 6e4 * 100) / 100
            };
            null !== DD.fps && (ED.fps = DD.fps), null !== DD.targetFps && (ED.targetFps = DD.targetFps), null !== DD.displayScale && (ED.displayScale = DD.displayScale);
            const aD = DD.evidence;
            return void 0 !== aD && (null !== aD.gain && (ED.trialGain = aD.gain), ED.heldFrames = aD.heldFrames, ED.gpuTimed = aD.gpuTimed, null !== aD.mainShare && (ED.mainShare = aD.mainShare), null !== aD.afterGain && (ED.afterGain = aD.afterGain), null !== aD.gpuBusy && (ED.gpuBusy = aD.gpuBusy)), ED
          }(ED);
        Promise.all([aD.e(107), aD.e(123), aD.e(310), aD.e(153), aD.e(173), aD.e(308)]).then((() => aD(42596))).then((DD => {
          let {
            reportPixelNChange: aD
          } = DD;
          aD(ED.why, cD, mD, kD)
        })).catch((DD => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", DD)
        }))
      } catch (ED) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", ED)
      }
    }), (() => {
      var DD;
      const ED = (0, nD.O)(mD.d.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (DD = ka()) && void 0 !== DD ? DD : Ta(),
        target: bE(),
        pixelScale: ED,
        auto: zE()
      }
    }));

    function Pa() {
      var DD, ED, aD, cD, mD;
      return {
        fps: null !== (DD = null === (ED = OE) || void 0 === ED || null === (aD = ED.windows.at(-1)) || void 0 === aD ? void 0 : aD.fps) && void 0 !== DD ? DD : null,
        targetFps: null !== (cD = null === (mD = OE) || void 0 === mD ? void 0 : mD.lastTarget()) && void 0 !== cD ? cD : null
      }
    }

    function Na(DD) {
      const ED = {
        fps: "left" === DD.why ? null : DD.fps,
        targetFps: DD.targetFps
      };
      return void 0 !== DD.evidence && (ED.evidence = DD.evidence), ED
    }

    function Ga(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== OE && bE() !== Sa || Aa.note(DD, ED, aD)
    }

    function ta(DD) {
      jD.h.setItem(qE(), {
        ...BE(),
        ...DD,
        gpu: Ea
      })
    }
    let Ka = 0,
      Ha = 0,
      Qa = 0,
      ra = !1;

    function qa() {
      Ka++
    }

    function Ba(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Ma(), null === OE) return;
      DD - Qa >= 1e3 && (ra = Ka - Ha > sD.b.sceneChange.meshesPerSecond, Ha = Ka, Qa = DD);
      const mD = zE(),
        kD = Aa.lastAuto();
      var vD;
      if (null !== kD && mD !== kD && Ga("chosen", Pa()), hE() || SD()) return null === (vD = GE) || void 0 === vD || vD.stop(), void OE.paused(DD);
      const nD = aD && !document.hidden;
      null !== GE && (nD ? GE.frame(DD, ED, mD && OE.currentStep() === tE) : GE.stop()), OE.frame(DD, ED, nD && mD, ra || cD > 0 || (0, TD.t)())
    }

    function Ja() {
      var DD, ED;
      return null !== (DD = null === (ED = OE) || void 0 === ED ? void 0 : ED.wantsCause()) && void 0 !== DD && DD
    }

    function Ra(DD, ED) {
      var aD;
      DD >= 0 && (null === (aD = OE) || void 0 === aD || aD.mainWork(DD, ED))
    }

    function Xa(DD, ED) {
      dE.read(DD, ED) && null !== OE && OE.gpuFrames(dE.timed, dE.us)
    }

    function oa(DD, ED) {
      if (Da) return;
      Da = !0;
      const cD = Pa();
      null !== OE && (OE = null, ja = null, Ca && ta({
        noGain: void 0
      }));
      try {
        ca()
      } catch (mD) {
        console.error("The quality steps' resize to the player's n failed", mD)
      }
      Ga("stopped", cD), Promise.all([aD.e(107), aD.e(123), aD.e(310), aD.e(153), aD.e(173), aD.e(308)]).then((() => aD(42596))).then((aD => {
        let {
          reportQualityStepsThrew: cD
        } = aD;
        cD(DD, ED)
      })).catch((DD => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", DD)
      }))
    }

    function La() {
      var DD;
      null === (DD = OE) || void 0 === DD || DD.resized(performance.now()), null === ja || null === OE || hE() || ea() === Va || (Va = ea(), OE.hidden(), ja.disturbed())
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);