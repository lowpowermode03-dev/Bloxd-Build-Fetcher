export const id = 293;
export const ids = [293];
export const modules = {
  40240: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => sU,
      g: () => vU,
      k: () => DU,
      l: () => hU
    });
    const EU = 4096;
    let cU = null;
    const XU = new Set;

    function dU() {
      return null !== cU
    }

    function HU(UU) {
      return Math.max(2, 2 * Math.round(UU / 2))
    }

    function sU(UU, pU, aU) {
      const XU = {
          width: UU.canvas.width,
          height: UU.canvas.height
        },
        dU = Math.min(UU.maxTextureSize, EU) / Math.max(XU.width, XU.height),
        sU = Math.max(1, Math.min(aU / Math.min(XU.width, XU.height), dU)),
        hU = {
          width: HU(XU.width * sU),
          height: HU(XU.height * sU)
        };
      return cU = () => {
        pU > 0 && UU.resize(hU.width, hU.height, hU.width / pU)
      }, hU.width === XU.width && hU.height === XU.height || cU(), hU
    }

    function hU() {
      var UU;
      return null === (UU = cU) || void 0 === UU || UU(), null !== cU
    }

    function DU() {
      if (null !== cU) {
        cU = null;
        for (const UU of XU) UU()
      }
    }

    function vU(UU) {
      return XU.add(UU), () => {
        XU.delete(UU)
      }
    }
  },
  40229: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => cU,
      i: () => EU
    });
    const EU = 64,
      cU = 1e6;
    class XU {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(UU, pU) {
        const aU = UU - this.timedTotal >>> 0,
          XU = pU - this.usTotal >>> 0,
          dU = this.primed;
        return this.timedTotal = UU, this.usTotal = pU, this.primed = !0, !(!dU || aU > EU || XU > aU * cU) && (this.timed = aU, this.us = XU, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  40223: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => mp,
      f: () => fa,
      h: () => ka,
      l: () => ya,
      m: () => za,
      p: () => ga,
      s: () => oa,
      w: () => Ja,
      x: () => wa,
      z: () => Va,
      A: () => ra,
      B: () => Ta,
      C: () => qa,
      G: () => ma,
      K: () => Wa
    });
    var EU = aU(996),
      cU = aU(28),
      XU = aU(106),
      dU = aU(2231),
      HU = aU(7088),
      sU = aU(6806),
      hU = aU(6815),
      DU = aU(6797),
      vU = aU(6803);
    aU(3934), aU(2994);
    let AU = null;

    function nU() {
      return null !== AU && !(0, XU.isMobile)()
    }

    function MU(UU) {
      return nU() ? AU ? (0, vU.o)(UU) : (0, sU.J)(UU) : null
    }
    var KU = aU(6820),
      VU = aU(6837),
      bU = aU(43);
    class CU {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(UU, pU, aU) {
        this.windows += pU, this.fpsSum += UU * pU, this.minFps = Math.min(this.minFps, UU), this.masked ||= aU.masked, aU.masked || (this.clean += pU, this.cleanFpsSum += UU * pU, this.cleanMinFps = Math.min(this.cleanMinFps, UU)), this.held += aU.held, this.mainMs += aU.mainMs, this.mainSpanMs += aU.mainSpanMs, aU.masked || (this.gpuTimed += aU.gpuTimed, this.gpuUs += aU.gpuUs, this.cleanMainMs += aU.mainMs, this.cleanMainSpanMs += aU.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(UU) {
        return this.gpuTimed >= hU.d.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * UU * 100) / 100 : null
      }
      cause(UU) {
        const [pU, aU] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(UU),
          gpuTimed: this.gpuTimed,
          mainShare: aU > 0 ? Math.round(100 * Math.min(1, pU / aU)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: rU,
      target: TU,
      stepDown: fU,
      stepUp: WU,
      noGain: qU,
      probe: lU,
      gpuBoundStep: RU
    } = hU.d, FU = 1e3 / 60 * 1.08, PU = 1e3 / 55, IU = 1e3 / 45, ZU = 1e3 / 30 * .92, xU = 1e3 / 30 * 1.08;
    class zU {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(UU, pU) {
        const aU = UU - this.lastMs;
        this.lastMs = UU;
        const EU = BU(aU);
        0 === EU && 2 === this.runBand && pU && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), EU !== this.runBand && (this.runBand = EU, this.runLength = 0), EU < 0 || ++this.runLength < 3 || (0 === EU ? this.votes60++ : 1 === EU ? (this.votesMid++, this.sumMidMs += aU) : (this.votes30++, pU && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function BU(UU) {
      return UU <= 0 || UU > 100 ? -1 : UU <= FU ? 0 : UU >= PU && UU <= IU ? 1 : UU >= ZU && UU <= xU ? 2 : -1
    }

    function uU(UU, pU, aU) {
      const {
        fast: EU,
        masked: cU,
        longFrame: XU,
        paced: dU
      } = UU;
      return !XU && (EU && !dU || pU) ? cU && !aU ? "hold" : "rise" : cU ? UU.dropping ? "break" : "hold" : (XU ? EU || pU : EU && !aU) ? "hold" : "break"
    }
    const YU = rU.windowMs,
      NU = rU.settleMs,
      LU = rU.graceMs,
      GU = rU.minIntervals,
      SU = 1e3 * GU / YU,
      iU = Math.floor(1e4 / YU),
      jU = qU.backoffMs,
      eU = qU.maxMs;

    function QU(UU, pU) {
      return pU > 0 ? Math.round(UU / pU * 1e3) / 1e3 : 0
    }
    class tU {
      constructor(UU, pU) {
        let {
          lowest: aU,
          startStep: EU = 0,
          noGain: cU = null,
          storesNoGain: XU = !0,
          upWait: dU = null,
          probeShare: HU = 0,
          fpsCap: sU = null,
          gpuBoundRung: hU = null,
          gpuBoundOnly: DU = !1,
          causeStep: vU = null,
          refresh: AU = new zU
        } = pU;
        this.hooks = UU, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new CU, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(lU.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new CU, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = AU, this.gpuBoundRung = null !== hU && void 0 !== hU ? hU : -1, this.gpuBoundOnly = DU, this.causeStep = null !== vU && void 0 !== vU ? vU : -1, this.maxFps = Math.min(TU.maxFps, null !== sU && void 0 !== sU ? sU : TU.maxFps), this.lastTargetFps = this.maxFps, this.lowest = aU, this.probeShare = HU, this.step = Math.min(EU, aU), this.storesNoGain = XU, this.noGain = XU ? cU : null, this.climbing = this.step > 0;
        const nU = aU + 1;
        this.downUntilMs = new Array(nU).fill(0), this.downBackoffMs = new Array(nU).fill(0), this.noGainFps = new Array(nU).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(nU).fill(0), this.lenientUpFps = new Array(nU).fill(0), this.lenientUpAtMs = new Array(nU).fill(0), this.upFailures = new Array(nU).fill(0), this.upUntilMs = new Array(nU).fill(0), this.probeFailures = new Array(nU).fill(0), this.probeUntilMs = new Array(nU).fill(0), null !== dU && dU.step >= 0 && dU.step < nU && (this.upUntilMs[dU.step] = dU.untilMs)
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
      gpuFrames(UU, pU) {
        this.windowGpuTimed += UU, this.windowGpuUs += pU
      }
      mainWork(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (pU ? this.ownMainMs += UU : this.pendingMainMs += UU)
      }
      frame(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(UU, aU && !EU), !aU) return void this.leave(UU);
        const cU = UU - this.lastFrameMs,
          XU = this.resizeStall(UU);
        if (cU > 2e3 && !XU && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = UU, this.quietUntilMs = Math.max(this.quietUntilMs, UU + LU), this.graceUntilMs = UU + LU, this.windowStartMs = -1, void(this.slowStartMs = -1);
        cU > 500 && (this.hitch(UU), XU && (this.slowStartMs = -1)), this.lastFrameMs = UU, UU >= this.quietUntilMs && this.countWindow(UU, pU, EU) || pU && UU >= this.graceUntilMs && this.countSlow(UU, EU)
      }
      countWindow(UU, pU, aU) {
        if (this.windowStartMs < 0) return !!pU && (this.windowStartMs = UU, this.lastDrawnMs = UU, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = aU, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= aU, !pU) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, UU - this.lastDrawnMs), this.lastDrawnMs = UU;
        const EU = UU - this.windowStartMs;
        if (EU < YU) return !1;
        const cU = this.windowIntervals,
          XU = 1e3 * cU / EU,
          dU = this.windowHeld,
          HU = this.windowMaxIntervalMs,
          sU = this.windowMasked;
        if (this.windowStartMs = -1, cU < GU) return !1;
        this.slowStartMs = -1;
        const hU = this.targetFps();
        return this.decide(XU, 1, {
          fast: XU >= hU * TU.cleanShare,
          dropping: XU < hU * TU.dropShare,
          masked: sU,
          longFrame: HU > TU.cleanMaxIntervalMs,
          paced: dU > TU.maxHeldFrames && XU < .999 * hU,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: dU,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? EU : 0
        }, UU), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(UU, pU) {
        if (this.slowStartMs < 0) return this.slowStartMs = UU, this.slowIntervals = 0, this.slowMasked = pU, void(this.slowMainMs = 0);
        this.slowMasked ||= pU, this.slowIntervals++;
        const aU = UU - this.slowStartMs;
        if (aU < 1e4) return;
        const EU = 1e3 * this.slowIntervals / aU,
          cU = this.slowMasked,
          XU = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(UU, pU), EU < SU && (this.windowStartMs = -1, this.decide(EU, iU, {
          fast: !1,
          dropping: !0,
          masked: cU,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: XU,
          mainSpanMs: this.wantsCause() ? aU : 0
        }, UU))
      }
      resizeStall(UU) {
        return this.lastFrameMs - this.resizedMs <= NU && UU - this.lastFrameMs <= 15e3
      }
      paused(UU) {
        this.refresh.frame(UU, !1), UU - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, UU + LU), this.graceUntilMs = UU + LU), this.lastFrameMs = UU, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(UU)
      }
      resized(UU) {
        this.resizedMs = UU, this.hitch(UU)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(UU) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(UU))
      }
      hitch(UU) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, UU + NU)
      }
      left(UU) {
        var pU, aU;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const EU = this.phase;
        "watch" !== EU.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === EU.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, UU + jU)), "down" !== EU.kind && "confirm" !== EU.kind || this.unjudgedDown(EU.from, UU), this.setStep(EU.from, 0, UU, "left"), "up" === EU.kind && (this.climbed = EU.fromClimbed)), null === (pU = (aU = this.hooks).stopped) || void 0 === pU || pU.call(aU)
      }
      unjudgedDown(UU, pU) {
        this.downUntilMs[UU] = pU + jU, this.noGainFps[UU] = 0, 0 === UU && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, pU + jU)
        })
      }
      decide(UU, pU, aU, EU) {
        var cU, XU, dU, HU;
        const {
          dropping: sU,
          masked: hU
        } = aU;
        128 === this.windows.length && this.windows.shift();
        const DU = {
          atMs: EU,
          step: this.step,
          fps: Math.round(10 * UU) / 10,
          windows: pU,
          masked: hU,
          dropping: sU
        };
        this.windows.push(DU), null === (cU = (XU = this.hooks).window) || void 0 === cU || cU.call(XU, DU), this.decideFrom(UU, pU, aU, EU), null === (dU = (HU = this.hooks).decided) || void 0 === dU || dU.call(HU)
      }
      decideFrom(UU, pU, aU, EU) {
        const {
          dropping: cU,
          masked: XU
        } = aU, dU = this.phase;
        switch (dU.kind) {
          case "watch": {
            if (this.held) return;
            XU || 1 !== pU || (this.baseFps[this.baseNext] = UU, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const dU = !cU && this.keptAfterDip(this.step) && UU >= this.keptFps[this.step] * WU.recoverGain;
            return void this.watch(UU, pU, uU(aU, dU, !1), aU, EU)
          }
          case "down": {
            const cU = dU.judged;
            if (cU.add(UU, pU, aU), cU.windows < fU.judgeWindows) return;
            const XU = cU.fps(),
              HU = Math.min(cU.slowestFps(), dU.fromFps * fU.keepGain);
            return void(dU.gpuBound ? this.judgeRung(dU, XU, HU, EU) : XU >= dU.fromFps * fU.keepGain ? this.keepDown(dU.from, dU.fromFps, XU, HU, EU) : this.noGainFrom(dU, XU, EU))
          }
          case "confirm": {
            if (!this.judgingRungTrial(dU, UU, pU, aU, RU.confirmWindows, EU)) return;
            const cU = dU.judged.fps(),
              XU = {
                ...dU.evidence,
                afterGain: QU(dU.rungFps, cU)
              };
            return void(this.gpuBoundBarMet(dU.rungFps, cU) ? (this.setStep(dU.from + 1, dU.rungFps, EU, "down_kept", XU), this.keepDown(dU.from, dU.fromFps, dU.rungFps, dU.markFps, EU, !1)) : this.noGainFrom(dU, this.rungNoGainFps(dU.rungFps, dU.fromFps), EU, XU, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(dU, UU, pU, aU, RU.releaseTrialWindows, EU)) return;
            const cU = dU.judged.fps(),
              XU = {
                gain: QU(cU, dU.rungFps),
                afterGain: null,
                ...dU.cause
              };
            if (cU >= dU.rungFps * RU.releaseShare) this.keptFps[dU.from] = 0, this.noGainFrom({
              from: dU.from - 1,
              fromFps: cU,
              early: !1
            }, dU.rungFps, EU, XU, "released");
            else {
              const UU = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === UU ? jU : Math.min(2 * UU, eU), this.recheckUntilMs = EU + this.recheckBackoffMs, this.watchAt(dU.from), this.setStep(dU.from, cU, EU, "recheck_kept", XU)
            }
            return
          }
          case "up": {
            const pU = this.keptAfterDip(dU.from),
              HU = uU(aU, pU && !cU, !0);
            if ("hold" === HU && (dU.maskedHolds += XU ? 1 : 0, ++dU.holds <= WU.trialHoldWindows)) return;
            if ("rise" !== HU) return XU || "hold" === HU && dU.maskedHolds > 0 ? this.spoilTrial(dU, UU, EU) : this.failTrialOf(dU, UU, EU), void(this.climbed = dU.fromClimbed);
            if (dU.fpsSum += UU, XU || (dU.cleanJudged++, dU.cleanFpsSum += UU), ++dU.judged >= WU.trialWindows) {
              const aU = dU.cleanJudged > 0,
                cU = aU ? dU.cleanFpsSum / dU.cleanJudged : dU.fpsSum / dU.judged;
              if (pU && !this.probeBarMet(cU, dU.baseFps)) return aU ? this.failTrialOf(dU, UU, EU) : this.spoilTrial(dU, UU, EU), void(this.climbed = dU.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: dU.from,
                heldWindows: 0,
                below: dU.fromClimbed
              }, this.lenientUpFps[this.step] = pU ? dU.fpsSum / dU.judged : 0, this.lenientUpAtMs[this.step] = EU, this.record(EU, UU, "up_kept")
            }
            return
          }
        }
      }
      watch(UU, pU, aU, EU, cU) {
        const {
          dropping: XU,
          masked: dU
        } = EU, HU = this.climbed;
        if (null !== HU && !XU && !dU && ++HU.heldWindows >= WU.heldWindows && (this.climbed = null, this.record(cU, UU, "held"), this.hooks.held(this.step)), XU ? this.dropRun.add(UU, pU, EU) : this.dropRun.reset(), "hold" !== aU && (this.cleanRun = "rise" === aU ? this.cleanRun + 1 : 0), XU ? this.probeQuiet = 0 : dU || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(UU, pU, EU, cU)) return;
        const sU = null !== this.climbed ? WU : fU,
          hU = this.dropRun;
        if (hU.windows >= (hU.masked ? sU.maskedWindows : sU.dropWindows)) {
          const pU = hU.fps(),
            aU = hU.clean >= fU.dropWindows && pU < this.noGainFps[this.step] * qU.heavierShare,
            EU = hU.cause(pU);
          this.dropRun.reset();
          const XU = this.climbed;
          if (this.step !== this.causeStep || null !== XU || this.slowReported || (this.slowReported = !0, this.hooks.slow(EU)), null !== XU) this.failUp(this.step, XU.from, UU, cU), this.climbed = XU.below;
          else if (this.step < this.lowest && (aU || this.waitOver(cU))) {
            const UU = this.step + 1 === this.gpuBoundRung,
              aU = UU ? this.rungBlock(EU) : null;
            var DU;
            if (null !== aU) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], cU + RU.cpuBoundWaitMs), void((null === (DU = this.log.at(-1)) || void 0 === DU ? void 0 : DU.why) !== aU && this.setStep(this.step, pU, cU, aU, {
              gain: null,
              afterGain: null,
              ...EU
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: pU,
              early: !this.waitOver(cU),
              judged: new CU,
              gpuBound: UU,
              cause: EU
            }, this.setStep(this.step + 1, pU, cU, "down")
          }
          return
        }
        const vU = this.step - 1;
        vU < 0 || cU < this.upUntilMs[vU] || (this.cleanRun >= (this.climbing ? WU.climbWindows : WU.cleanWindows) ? this.tryUp(UU, cU, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= lU.windows && this.baseCount > 0 && cU >= this.probeUntilMs[vU] && this.tryUp(UU, cU, "probe"))
      }
      rungBlock(UU) {
        let {
          mainShare: pU,
          gpuBusy: aU
        } = UU;
        return null !== pU && pU >= RU.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === aU ? "gpu_unread" : aU < RU.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(UU, pU, aU) {
        const EU = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: EU,
          probe: "probe" === aU,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, UU, pU, aU)
      }
      judgeRung(UU, pU, aU, EU) {
        const cU = {
          gain: QU(pU, UU.fromFps),
          afterGain: null,
          ...UU.cause
        };
        if (!this.gpuBoundBarMet(pU, UU.fromFps)) return void this.noGainFrom(UU, this.rungNoGainFps(pU, UU.fromFps), EU, cU);
        const {
          from: XU,
          fromFps: dU,
          early: HU
        } = UU;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: XU,
          fromFps: dU,
          early: HU,
          rungFps: pU,
          markFps: aU,
          evidence: cU,
          judged: new CU
        }, this.setStep(XU, pU, EU, "confirm", cU)
      }
      rungNoGainFps(UU, pU) {
        return Math.min(UU, pU * fU.keepGain)
      }
      judgingRungTrial(UU, pU, aU, EU, cU, XU) {
        return aU === iU ? (this.spoilRungTrial(UU, pU, XU), !1) : (UU.judged.add(pU, aU, EU), !(UU.judged.windows < cU) && (0 !== UU.judged.clean || (this.spoilRungTrial(UU, pU, XU), !1)))
      }
      spoilRungTrial(UU, pU, aU) {
        "confirm" === UU.kind ? this.unjudgedDown(UU.from, aU) : this.recheckUntilMs = Math.max(this.recheckUntilMs, aU + jU), this.watchAt(UU.from), this.setStep(UU.from, pU, aU, "spoiled")
      }
      gpuBoundBarMet(UU, pU) {
        const {
          keepGain: aU,
          cleanShare: EU,
          cleanKeepGain: cU
        } = RU;
        return UU >= pU * aU || UU >= this.lastTargetFps * EU && UU >= pU * cU
      }
      recheckWhenSlow(UU, pU, aU, EU) {
        const cU = this.rungSlow;
        if (!aU.dropping) return cU.reset(), !1;
        if (cU.add(UU, pU, aU), cU.windows < RU.releaseDropWindows || EU < this.recheckUntilMs) return !1;
        const XU = cU.fps(),
          dU = this.step;
        return this.watchAt(dU), this.phase = {
          kind: "recheck",
          from: dU,
          rungFps: XU,
          cause: cU.cause(XU),
          judged: new CU
        }, this.setStep(dU - 1, XU, EU, "recheck"), !0
      }
      probeBarMet(UU, pU) {
        return 0 === this.probeShare || 0 === pU || UU >= Math.min(pU, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const UU = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((UU, pU) => UU - pU)),
          pU = UU.length >> 1;
        return 0 === UU.length ? 0 : UU.length % 2 === 1 ? UU[pU] : (UU[pU - 1] + UU[pU]) / 2
      }
      waitOver(UU) {
        return !(0 === this.step && null !== this.noGain && UU < this.noGain.untilMs) && UU >= this.downUntilMs[this.step]
      }
      keptAfterDip(UU) {
        return this.keptFps[UU] > 0
      }
      keepDown(UU, pU, aU, EU, cU) {
        let XU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = EU;
        const dU = this.lenientUpFps[UU];
        dU > 0 && cU - this.lenientUpAtMs[UU] < WU.lenientFailMs && pU * WU.recoverGain >= dU && this.failTrial(UU, cU), this.downBackoffMs[UU] = 0, this.noGainFps[UU] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), XU && this.record(cU, aU, "down_kept"), 0 === UU && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.pA(this.step)
      }
      noGainFrom(UU, pU, aU, EU) {
        var cU, XU;
        let {
          from: dU,
          fromFps: HU,
          early: sU
        } = UU, hU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const DU = 0 === dU && this.storesNoGain,
          vU = DU ? null !== (cU = null === (XU = this.noGain) || void 0 === XU ? void 0 : XU.backoffMs) && void 0 !== cU ? cU : 0 : this.downBackoffMs[dU],
          AU = 0 === vU ? jU : sU ? vU : Math.min(2 * vU, eU),
          nU = Math.max(HU, pU);
        this.downBackoffMs[dU] = AU, this.downUntilMs[dU] = aU + AU, this.noGainFps[dU] = nU, DU && (this.noGain = {
          untilMs: aU + AU,
          backoffMs: AU,
          fps: nU
        }, this.hooks.noGain(this.noGain)), this.watchAt(dU), this.setStep(dU, pU, aU, hU, EU)
      }
      spoilTrial(UU, pU, aU) {
        UU.probe && (this.probeUntilMs[this.step] = aU + WU.failWaitsMs[0]), this.watchAt(UU.from), this.setStep(UU.from, pU, aU, "spoiled")
      }
      failTrialOf(UU, pU, aU) {
        if (!UU.probe) return void this.failUp(this.step, UU.from, pU, aU);
        const EU = WU.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = aU + EU[Math.min(++this.probeFailures[this.step], EU.length) - 1], this.watchAt(UU.from), this.setStep(UU.from, pU, aU, "up_failed")
      }
      failUp(UU, pU, aU, EU) {
        this.failTrial(UU, EU), this.watchAt(pU), this.setStep(pU, aU, EU, "up_failed")
      }
      failTrial(UU, pU) {
        this.climbing = !1, this.lenientUpFps[UU] = 0;
        const aU = WU.failWaitsMs;
        this.upUntilMs[UU] = pU + aU[Math.min(++this.upFailures[UU], aU.length) - 1], this.hooks.upFailed(UU)
      }
      watchAt(UU) {
        this.phase = {
          kind: "watch"
        }, this.climbed = UU === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(UU, pU, aU, EU, cU) {
        const XU = UU !== this.step;
        XU && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = UU, this.record(aU, pU, EU, cU), XU ? (this.slowStartMs = -1, this.resized(aU), this.hooks.changed(UU, this.log[this.log.length - 1])) : void 0 !== cU && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(UU, pU, aU, EU) {
        64 === this.log.length && this.log.shift();
        const cU = {
          atMs: UU,
          step: this.step,
          fps: Math.round(10 * pU) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: aU
        };
        void 0 !== EU && (cU.evidence = EU), this.log.push(cU)
      }
    }
    var JU = aU(40229),
      yU = aU(1007),
      kU = aU(908);
    const oU = ["target", "chosen", "stopped", "next_game"],
      gU = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const mU = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function wU(UU) {
      var pU;
      const aU = Math.floor(UU + 1e-6),
        EU = null !== (pU = mU[aU]) && void 0 !== pU ? pU : "many";
      return UU - aU < .001 ? EU : `${EU} plus`
    }

    function OU(UU) {
      let {
        fps: pU,
        targetFps: aU
      } = UU;
      if (null === pU || null === aU || aU <= 0) return "fps unread";
      const {
        cleanShare: EU,
        dropShare: cU
      } = hU.d.target;
      return pU >= aU * EU ? "fps at target" : pU < aU * cU ? "fps dropping" : "fps near target"
    }

    function Up(UU) {
      let {
        dpr: pU,
        displayScale: aU
      } = UU;
      return null === aU ? "display scale none" : Math.abs(pU - aU) < .001 ? "display scale same" : "display scale zoomed"
    }

    function pp(UU) {
      const {
        fromN: pU,
        toN: aU,
        why: EU,
        fullscreen: cU,
        iframe: XU
      } = UU;
      return [`pixel n ${wU(pU)} to ${wU(aU)}`, EU, OU(UU), Up(UU), "fullscreen " + (cU ? "yes" : "no"), "iframe " + (XU ? "yes" : "no")].join(", ")
    }

    function ap(UU) {
      const pU = {
        fromN: UU.fromN,
        toN: UU.toN,
        fromTarget: UU.fromTarget,
        toTarget: UU.toTarget,
        pixelScale: UU.pixelScale,
        dpr: UU.dpr,
        pageMinutes: Math.round(UU.pageMs / 6e4 * 100) / 100
      };
      null !== UU.fps && (pU.fps = UU.fps), null !== UU.targetFps && (pU.targetFps = UU.targetFps), null !== UU.displayScale && (pU.displayScale = UU.displayScale);
      const aU = UU.evidence;
      return void 0 !== aU && (null !== aU.gain && (pU.trialGain = aU.gain), pU.heldFrames = aU.heldFrames, pU.gpuTimed = aU.gpuTimed, null !== aU.mainShare && (pU.mainShare = aU.mainShare), null !== aU.afterGain && (pU.afterGain = aU.afterGain), null !== aU.gpuBusy && (pU.gpuBusy = aU.gpuBusy)), pU
    }

    function Ep(UU) {
      return {
        why: UU.why,
        fps: null === UU.fps ? "unread" : "read",
        displayScale: null === UU.displayScale ? "none" : "measured",
        fullscreen: String(UU.fullscreen),
        iframe: String(UU.iframe)
      }
    }

    function cp() {
      var UU, pU;
      if ("undefined" === typeof document) return !1;
      const aU = document;
      return null !== (null !== (UU = null !== (pU = aU.fullscreenElement) && void 0 !== pU ? pU : aU.webkitFullscreenElement) && void 0 !== UU ? UU : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }

    function Xp(UU) {
      var pU;
      return {
        ...UU,
        dpr: (0, sU.m)(),
        displayScale: null !== (pU = (0, yU.b)()) && void 0 !== pU ? pU : null,
        fullscreen: cp(),
        iframe: (0, kU.h)(),
        pageMs: performance.now()
      }
    }
    const dp = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(UU) {
        const pU = !oU.includes(UU) && !gU.includes(UU);
        return !(this.sent.has(UU) || pU && this.governorSent >= 3) && (this.sent.add(UU), pU && this.governorSent++, !0)
      }
    };
    var Hp = aU(40236);
    const sp = 0,
      hp = 1;
    class Dp {
      constructor(UU, pU, aU, EU) {
        this.pA = UU, this.target = pU, this.now = aU, this.hooks = EU, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(UU, pU) {
        var aU, EU;
        const cU = null !== (aU = null === (EU = this.pA) || void 0 === EU ? void 0 : EU.sharpness) && void 0 !== aU ? aU : "coarse_once";
        !UU && pU && this.hooks.mark("coarse_once" === cU ? "steady_open_unpicked" : "coarse" === cU ? "steady_open_coarse" : "steady_open_sharp"), (UU || "coarse_once" !== cU) && this.hold(!0)
      }
      window(UU) {
        let {
          windows: pU,
          masked: aU,
          dropping: EU
        } = UU;
        const cU = aU ? 0 : pU;
        this.held ? this.watchPick(cU, EU) : (this.all += pU, this.clean += cU, null === this.trial ? (this.run = EU ? this.run + pU : 0, this.runClean = EU ? this.runClean + cU : 0) : this.trial.clean += cU)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(UU) {
        if (this.held) return;
        if ("down" === UU) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const pU = this.trialRead();
        this.trial = null, "no_gain" === UU && pU ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var UU;
        if (this.held) return;
        const pU = this.trialRead();
        if (this.trial = null, !pU) return void this.unread();
        const aU = "coarse_once" === (null === (UU = this.pA) || void 0 === UU ? void 0 : UU.sharpness);
        this.store(aU ? "coarse" : "coarse_once"), this.hooks.mark(aU ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(aU)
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
      pickSharp(UU) {
        this.store(UU ? "sharp_no_gain" : "sharp"), this.hooks.mark(UU ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(UU) {
        this.held = !0, this.settled = UU, this.hooks.hold()
      }
      store(UU) {
        this.pA = {
          target: this.target,
          at: this.now(),
          sharpness: UU
        }, this.hooks.store(this.pA)
      }
      watchPick(UU, pU) {
        var aU;
        const EU = null === (aU = this.pA) || void 0 === aU ? void 0 : aU.sharpness;
        if (!this.settled || "sharp" !== EU && "sharp_no_gain" !== EU) return;
        if (this.bad = Math.max(0, this.bad + (pU ? UU : -3 * UU)), this.bad < 60) return;
        const cU = "sharp_no_gain" === EU;
        this.store(cU ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(cU ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var vp = aU(7081),
      Ap = aU(3344),
      np = aU(4857),
      Mp = aU(7729),
      Kp = aU(40240),
      Vp = aU(7734);
    const bp = hU.d.windows.windowMs,
      Cp = hU.d.target.maxFps * hU.d.target.dropShare;
    class rp {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(UU, pU, aU) {
        const EU = UU - this.lastMs;
        if (this.lastMs = UU, this.startMs < 0 || EU > 15e3) return this.startMs = pU ? UU : -1, this.drawn = 0, void(this.lowMs = 0);
        if (aU && (this.lowMs += EU), !pU) return;
        this.drawn++;
        const cU = UU - this.startMs;
        cU < bp || ((0, Vp.d)(cU, 1e3 * this.drawn / cU < Cp, this.lowMs), this.startMs = UU, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var Tp = aU(1715),
      fp = aU(945);
    const Wp = "autoGraphics",
      qp = "autoGraphicsProbe",
      lp = 6048e5,
      Rp = "startScale";

    function Fp() {
      return (0, sU.Q)(cU.e.get("clientEscMenuOptions").pixelScale) * (0, sU.L)()
    }

    function Pp() {
      return (0, DU.c)() || (0, VU.h)()
    }

    function Ip() {
      return (0, DU.l)() && !(0, VU.h)()
    }

    function Zp() {
      const UU = Fp(),
        pU = (0, sU.v)(UU);
      if (Pp()) return jp(pU, UU);
      if (Ip()) {
        const aU = Ha(pU, UU);
        return pU.slice(aU, aU + 2)
      }
      return zp() ? (0, vU.n)(pU, UU) : null === (0, DU.j)() ? pU : pU.slice(Ha(pU, UU))
    }

    function xp() {
      return Pp() || Ip() || (0, KU.l)()
    }

    function zp() {
      return (0, vU.p)() && !xp()
    }

    function Bp(UU, pU) {
      return zp() && (0, vU.f)((0, sU.v)(pU), pU) ? UU.length - 1 : null
    }

    function Yp(UU) {
      return null === (0, vU.g)() || xp() ? null : (0, vU.e)((0, sU.v)(UU), UU)
    }
    let Np = null,
      Lp = -1;
    const Gp = new Set;

    function Sp(UU, pU) {
      Gp.has(UU) || (Gp.add(UU), (0, Tp.o)(pU))
    }

    function ip(UU, pU) {
      let {
        why: aU,
        step: EU,
        evidence: cU
      } = UU;
      if (null === pU) return null;
      if ("down" === aU) return EU === pU ? "floor_tried" : null;
      if (void 0 === cU) return null;
      switch (aU) {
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
    }

    function jp(UU, pU) {
      const aU = Ha(UU, pU) + 1;
      return UU.slice(aU < UU.length ? aU : 0)
    }
    let ep = null;

    function Qp() {
      if (null === ep) {
        const UU = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: pU,
            weakKeepShare: aU
          } = hU.d.probe;
        if (null === UU) ep = 0;
        else {
          const EU = Number(UU),
            cU = 1 === EU ? (0, Ap.f)() ? aU : pU : EU > .5 && EU < 1 ? EU : 0;
          0 !== EU && 0 === cU && console.warn(`?stepProbe=${UU} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), ep = cU
        }
      }
      return ep
    }

    function tp() {
      return Qp() > 0 ? qp : Wp
    }

    function Jp() {
      const UU = bU.g.getItem(tp());
      return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
    }

    function yp(UU) {
      return {
        untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
        backoffMs: UU.backoffMs,
        fps: UU.fps
      }
    }

    function kp(UU) {
      return void 0 === UU || "number" !== typeof UU.fps ? null : {
        untilMs: performance.now() + (UU.untilEpochMs - Date.now()),
        backoffMs: UU.backoffMs,
        fps: UU.fps
      }
    }
    let op = null;

    function gp() {
      if (null === op) {
        const UU = new URLSearchParams(window.location.search).get("msaa");
        op = cU.e.get("clientEscMenuOptions").antiAliasing && ("0" === UU || "1" !== UU && (!(0, HU.g)("antiAliasing") && (0, Ap.f)() || !(0, HU.g)("antiAliasing") && (0, VU.h)()))
      }
      return op
    }

    function mp() {
      return gp() || (0, vp.f)()
    }

    function wp(UU) {
      const pU = "number" === typeof UU ? Date.now() - UU : -1;
      return pU >= 0 && pU < lp
    }
    let Op = null;

    function Ua() {
      return Op ??= (0, XU.getDeviceDefaultPixelScale)(), pa(Op)
    }

    function pa(UU) {
      const pU = cU.e.get("clientEscMenuOptions");
      return pU.pixelSmoothing && !(0, HU.g)("pixelScale") && pU.pixelScale === UU
    }

    function aa() {
      var UU;
      const pU = null === (UU = Jp()) || void 0 === UU ? void 0 : UU.steady;
      return (null === pU || void 0 === pU ? void 0 : pU.target) === Fp() && wp(pU.at) ? pU : null
    }

    function Ea() {
      return (0, Kp.b)() || Mp.b.isHeld() || np.e.isHeld()
    }
    let ca = null,
      Xa = 0;

    function da() {
      if (null === ca || Xa !== Fp()) {
        var UU;
        Xa = Fp();
        const aU = Number(null !== (UU = new URLSearchParams(window.location.search).get(Rp)) && void 0 !== UU ? UU : ""),
          EU = Zp();
        if (aU > 0 && aU <= 1) ca = (0, sU.I)(EU, EU[0] / aU);
        else if (Ip()) ca = Math.min("coarse" === (null === (pU = aa()) || void 0 === pU ? void 0 : pU.sharpness) ? hp : sp, EU.length - 1);
        else {
          const UU = Jp(),
            pU = Ha(EU, Fp()),
            aU = !(0, Ap.p)() && wp(null === UU || void 0 === UU ? void 0 : UU.heldAt) && (null === UU || void 0 === UU ? void 0 : UU.heldTarget) === Fp() ? null === UU || void 0 === UU ? void 0 : UU.heldN : void 0;
          ca = "number" === typeof aU ? Math.min(pU, (0, sU.I)(EU, aU)) : pU
        }
      }
      var pU;
      return ca
    }

    function Ha(UU, pU) {
      return (0, sU.I)(UU, (0, sU.J)(pU))
    }

    function sa(UU, pU, aU) {
      const EU = UU.length - 1;
      if (!(0, XU.isMobile)()) return (0, KU.l)() ? EU : Math.max(aU, (0, sU.o)(UU, pU));
      const cU = (0, sU.I)(UU, (0, sU.J)(pU));
      return Qp() > 0 && (0, Ap.f)() ? EU : Math.min(EU, Math.max(aU, cU + hU.d.pixels.mobileRungsBelowStart))
    }

    function ha(UU, pU) {
      var aU;
      const EU = pU.indexOf(null !== (aU = UU.failedUpN) && void 0 !== aU ? aU : -1);
      return EU >= 0 && wp(UU.failedUpAt) ? {
        step: EU,
        untilMs: performance.now() + hU.d.stepUp.failWaitsMs[0]
      } : null
    }
    let Da = null;
    const va = new JU.c;
    let Aa = !1,
      na = "";
    const Ma = new Set;

    function Ka() {
      for (const UU of Ma) UU()
    }

    function Va() {
      const UU = MU(Fp());
      if (null !== UU) return UU === ba() ? null : UU;
      const pU = Aa ? null : (Ya(), null === Da ? (null !== Op || null !== (0, XU.peekGpuVendor)() ? Ua() : pa(1)) ? da() : null : Ua() ? Da.currentStep() : null);
      if (null === pU) return null;
      const aU = Zp(),
        EU = aU[Math.min(pU, aU.length - 1)];
      return EU === ba() ? null : EU
    }

    function ba() {
      return (0, sU.B)(cU.e.get("clientEscMenuOptions").pixelScale, (0, sU.L)())
    }

    function Ca() {
      if (Ip()) return Zp()[da()];
      if (!Pp()) return ba();
      const UU = Zp();
      return UU[Ha(UU, Fp())]
    }

    function ra() {
      const UU = null === Da || nU() ? null : Va();
      return null !== UU && UU !== Ca()
    }

    function Ta() {
      const UU = null === Da || nU() ? null : Va();
      return null !== UU && UU > Ca()
    }

    function fa() {
      Ka(), Sa("chosen", La())
    }

    function Wa(UU) {
      return Ma.add(UU), () => {
        Ma.delete(UU)
      }
    }

    function qa(UU, pU, aU) {
      var cU;
      if (null !== Da || Aa || (0, Ap.p)()) return;
      const XU = (0, Hp.f)(UU, pU, aU);
      null !== XU && ((0, Ap.s)(XU.vendor), (0, VU.l)(), "" !== XU.renderer && (0, EU.B)(XU.vendor, XU.renderer)), na = `${UU}:${(null===XU||void 0===XU?void 0:XU.renderer)||(null===XU||void 0===XU?void 0:XU.vendor)||""}`, (null === (cU = Jp()) || void 0 === cU ? void 0 : cU.gpu) !== na && (bU.g.setItem(tp(), {
        gpu: na
      }), ca = null), ua(), Na.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var UU, pU;
          null === (UU = Np) || void 0 === UU || UU.stop(), null === (pU = Da) || void 0 === pU || pU.hidden()
        } catch (aU) {
          ma("hidden", aU), console.error("The quality steps stopped", aU)
        }
      }))
    }
    let la = 0,
      Ra = !0,
      Fa = !0,
      Pa = null,
      Ia = "";

    function Za() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function xa(UU, pU) {
      Pa = new Dp(aa(), Fp(), Date.now, {
        store: UU => {
          ia({
            steady: UU
          })
        },
        mark: UU => {
          Sp(UU.startsWith("steady_open_") ? "steady_open" : UU, {
            milestone: "steady_picture",
            value: UU,
            atMs: performance.now()
          })
        },
        hold: () => {
          UU.hold()
        }
      }), Ia = Za(), Pa.start(pU === sp, Ua())
    }

    function za() {
      null !== Pa && null !== Da && (ca = null, Pa.reopens() && (ua(Da.refresh), Sa("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function Ba(UU) {
      Fa && ia(UU)
    }

    function ua(UU) {
      var pU;
      const aU = null !== (pU = Jp()) && void 0 !== pU ? pU : {
          gpu: na
        },
        EU = Zp();
      la = Fp();
      const cU = da(),
        XU = Ip();
      Ra = !XU && EU[0] === (0, sU.v)(la)[0] && null === (0, DU.j)(), Fa = !XU && !(0, VU.h)();
      const dU = sa(EU, la, cU),
        HU = Bp(EU, la);
      Lp = null !== HU && void 0 !== HU ? HU : -1, Np ??= null === (0, vU.g)() ? null : new rp;
      const hU = UU => {
        const pU = ip(UU, HU);
        null !== pU && Sp(pU, {
          milestone: "desktop_floor_step",
          value: pU,
          atMs: performance.now()
        })
      };
      Da = new tU({
        changed: (UU, pU) => {
          var aU;
          null === (aU = Pa) || void 0 === aU || aU.changed(pU.why), Ka(), Sa(pU.why, Ga(pU)), hU(pU)
        },
        judged: UU => {
          Sa(UU.why, Ga(UU), !0), hU(UU)
        },
        slow: UU => {
          let {
            gpuBusy: pU,
            gpuTimed: aU,
            mainShare: EU
          } = UU;
          Sp("slow", {
            milestone: "desktop_floor_slow",
            value: (0, fp.Ec)(pU, aU, EU),
            atMs: performance.now()
          })
        },
        pA: () => {
          var UU;
          null === (UU = Pa) || void 0 === UU || UU.keptCoarse(), Ba({
            heldN: void 0
          })
        },
        held: UU => {
          var pU;
          const aU = Zp()[UU],
            EU = {
              heldN: aU,
              heldAt: Date.now(),
              heldTarget: Fp()
            };
          (null === (pU = Jp()) || void 0 === pU ? void 0 : pU.failedUpN) === aU && (EU.failedUpN = void 0), Ba(EU)
        },
        upFailed: UU => {
          Ba({
            failedUpN: Zp()[UU],
            failedUpAt: Date.now()
          })
        },
        noGain: UU => {
          ia({
            noGain: null === UU ? void 0 : yp(UU)
          })
        },
        window: UU => {
          var pU;
          null === (pU = Pa) || void 0 === pU || pU.window(UU)
        },
        decided: () => {
          var UU;
          null === (UU = Pa) || void 0 === UU || UU.settle()
        },
        stopped: () => {
          var UU;
          null === (UU = Pa) || void 0 === UU || UU.stopped()
        }
      }, {
        lowest: dU,
        startStep: cU,
        noGain: Ra ? kp(aU.noGain) : null,
        storesNoGain: Ra,
        upWait: XU ? null : ha(aU, EU),
        probeShare: Qp(),
        fpsCap: (0, DU.j)(),
        gpuBoundRung: HU,
        gpuBoundOnly: "floor075_gpu" === (0, vU.g)(),
        causeStep: Yp(la),
        refresh: UU
      }), va.reset(), Pa = null, XU && xa(Da, dU), Oa(Da), Ka()
    }

    function Ya() {
      if (null !== Da && Fp() !== la) {
        const UU = La();
        ca = null, ua(), Sa("target", UU)
      }
    }
    const Na = new class {
      constructor(UU, pU) {
        this.send = UU, this.read = pU, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EU = this.last;
        null !== EU && this.guarded((() => {
          const cU = this.read();
          if (aU || cU.n !== EU.n || cU.target !== EU.target) {
            const aU = "target" === UU && cU.pixelScale !== EU.pixelScale ? "chosen" : UU;
            this.send({
              fromN: EU.n,
              toN: cU.n,
              fromTarget: EU.target,
              toTarget: cU.target,
              pixelScale: cU.pixelScale,
              why: aU,
              ...pU
            })
          }
          this.last = cU
        }))
      }
      guarded(UU) {
        try {
          UU()
        } catch (pU) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", pU)
        }
      }
    }((function(UU) {
      try {
        if (!dp.take(UU.why)) return;
        const pU = Xp(UU),
          EU = pp(pU),
          cU = Ep(pU),
          XU = ap(pU);
        Promise.all([aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(173), aU.e(309)]).then((() => aU(42826))).then((UU => {
          let {
            reportPixelNChange: aU
          } = UU;
          aU(pU.why, EU, cU, XU)
        })).catch((UU => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", UU)
        }))
      } catch (pU) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", pU)
      }
    }), (() => {
      var UU;
      const pU = (0, sU.Q)(cU.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (UU = Va()) && void 0 !== UU ? UU : ba(),
        target: Fp(),
        pixelScale: pU,
        auto: Ua()
      }
    }));

    function La() {
      var UU, pU, aU, EU, cU;
      return {
        fps: null !== (UU = null === (pU = Da) || void 0 === pU || null === (aU = pU.windows.at(-1)) || void 0 === aU ? void 0 : aU.fps) && void 0 !== UU ? UU : null,
        targetFps: null !== (EU = null === (cU = Da) || void 0 === cU ? void 0 : cU.lastTarget()) && void 0 !== EU ? EU : null
      }
    }

    function Ga(UU) {
      const pU = {
        fps: "left" === UU.why ? null : UU.fps,
        targetFps: UU.targetFps
      };
      return void 0 !== UU.evidence && (pU.evidence = UU.evidence), pU
    }

    function Sa(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Da && Fp() !== la || Na.note(UU, pU, aU)
    }

    function ia(UU) {
      bU.g.setItem(tp(), {
        ...Jp(),
        ...UU,
        gpu: na
      })
    }
    let ja = 0,
      ea = 0,
      Qa = 0,
      ta = !1;

    function Ja() {
      ja++
    }

    function ya(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Ya(), null === Da) return;
      UU - Qa >= 1e3 && (ta = ja - ea > hU.d.sceneChange.meshesPerSecond, ea = ja, Qa = UU);
      const cU = Ua(),
        XU = Na.lastAuto();
      var HU;
      if (null !== XU && cU !== XU && Sa("chosen", La()), Ea() || nU()) return null === (HU = Np) || void 0 === HU || HU.stop(), void Da.paused(UU);
      const sU = aU && !document.hidden;
      null !== Np && (sU ? Np.frame(UU, pU, cU && Da.currentStep() === Lp) : Np.stop()), Da.frame(UU, pU, sU && cU, ta || EU > 0 || (0, dU.s)())
    }

    function ka() {
      var UU, pU;
      return null !== (UU = null === (pU = Da) || void 0 === pU ? void 0 : pU.wantsCause()) && void 0 !== UU && UU
    }

    function oa(UU, pU) {
      var aU;
      UU >= 0 && (null === (aU = Da) || void 0 === aU || aU.mainWork(UU, pU))
    }

    function ga(UU, pU) {
      va.read(UU, pU) && null !== Da && Da.gpuFrames(va.timed, va.us)
    }

    function ma(UU, pU) {
      if (Aa) return;
      Aa = !0;
      const EU = La();
      null !== Da && (Da = null, Pa = null, Ra && ia({
        noGain: void 0
      }));
      try {
        Ka()
      } catch (cU) {
        console.error("The quality steps' resize to the player's n failed", cU)
      }
      Sa("stopped", EU), Promise.all([aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(173), aU.e(309)]).then((() => aU(42826))).then((aU => {
        let {
          reportQualityStepsThrew: EU
        } = aU;
        EU(UU, pU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", UU)
      }))
    }

    function wa() {
      var UU;
      null === (UU = Da) || void 0 === UU || UU.resized(performance.now()), null === Pa || null === Da || Ea() || Za() === Ia || (Ia = Za(), Da.hidden(), Pa.disturbed())
    }

    function Oa(UU) {
      const pU = {
        get step() {
          return UU.currentStep()
        },
        get n() {
          var UU;
          return null !== (UU = Va()) && void 0 !== UU ? UU : ba()
        },
        get scale() {
          var UU;
          return (0, sU.v)(Fp())[0] / (null !== (UU = Va()) && void 0 !== UU ? UU : ba())
        },
        get msaaOff() {
          return mp()
        },
        get probeShare() {
          return Qp()
        },
        log: UU.log,
        windows: UU.windows
      };
      Object.defineProperty(window, "__qualitySteps", {
        value: pU,
        configurable: !0
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);