export const id = 285;
export const ids = [285];
export const modules = {
  39176: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => iV,
      g: () => kV
    });
    const kV = 64,
      iV = 1e6;
    class lV {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(VV, GV) {
        const FV = VV - this.timedTotal >>> 0,
          lV = GV - this.usTotal >>> 0,
          fV = this.primed;
        return this.timedTotal = VV, this.usTotal = GV, this.primed = !0, !(!fV || FV > kV || lV > FV * iV) && (this.timed = FV, this.us = lV, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39167: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => DG,
      g: () => FF,
      j: () => tF,
      k: () => OF,
      n: () => AF,
      o: () => qF,
      p: () => oF,
      q: () => cF,
      t: () => bG,
      w: () => VF,
      z: () => GF,
      B: () => iF,
      D: () => TF,
      F: () => kF
    });
    var kV = FV(989),
      iV = FV(21),
      lV = FV(116),
      fV = FV(2208),
      KV = FV(6969),
      yV = FV(6031),
      IV = FV(6033),
      dV = FV(6013),
      XV = FV(6004),
      MV = FV(6027),
      LV = FV(6040),
      jV = FV(6047),
      RV = FV(36);
    class eV {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(VV, GV, FV) {
        this.windows += GV, this.fpsSum += VV * GV, this.minFps = Math.min(this.minFps, VV), this.masked ||= FV.masked, FV.masked || (this.clean += GV, this.cleanFpsSum += VV * GV, this.cleanMinFps = Math.min(this.cleanMinFps, VV)), this.held += FV.held, this.mainMs += FV.mainMs, this.mainSpanMs += FV.mainSpanMs, FV.masked || (this.gpuTimed += FV.gpuTimed, this.gpuUs += FV.gpuUs, this.cleanMainMs += FV.mainMs, this.cleanMainSpanMs += FV.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(VV) {
        return this.gpuTimed >= IV.c.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * VV * 100) / 100 : null
      }
      cause(VV) {
        const [GV, FV] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(VV),
          gpuTimed: this.gpuTimed,
          mainShare: FV > 0 ? Math.round(100 * Math.min(1, GV / FV)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: gV,
      target: YV,
      stepDown: wV,
      stepUp: oV,
      noGain: OV,
      probe: tV,
      gpuBoundStep: qV
    } = IV.c, AV = 1e3 / 60 * 1.08, TV = 1e3 / 55, cV = 1e3 / 45, pV = 1e3 / 30 * .92, aV = 1e3 / 30 * 1.08;
    class BV {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(VV, GV) {
        const FV = VV - this.lastMs;
        this.lastMs = VV;
        const kV = function(VV) {
          if (VV <= 0 || VV > 100) return -1;
          if (VV <= AV) return 0;
          if (VV >= TV && VV <= cV) return 1;
          return VV >= pV && VV <= aV ? 2 : -1
        }(FV);
        0 === kV && 2 === this.runBand && GV && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), kV !== this.runBand && (this.runBand = kV, this.runLength = 0), kV < 0 || ++this.runLength < 3 || (0 === kV ? this.votes60++ : 1 === kV ? (this.votesMid++, this.sumMidMs += FV) : (this.votes30++, GV && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function mV(VV, GV, FV) {
      const {
        fast: kV,
        masked: iV,
        longFrame: lV,
        paced: fV
      } = VV;
      return !lV && (kV && !fV || GV) ? iV && !FV ? "hold" : "rise" : iV ? VV.dropping ? "break" : "hold" : (lV ? kV || GV : kV && !FV) ? "hold" : "break"
    }
    const DV = gV.windowMs,
      CV = gV.settleMs,
      UV = gV.graceMs,
      JV = gV.minIntervals,
      EV = 1e3 * JV / DV,
      uV = Math.floor(1e4 / DV),
      rV = OV.backoffMs,
      ZV = OV.maxMs;

    function WV(VV, GV) {
      return GV > 0 ? Math.round(VV / GV * 1e3) / 1e3 : 0
    }
    class vV {
      constructor(VV, GV) {
        let {
          lowest: FV,
          startStep: kV = 0,
          noGain: iV = null,
          storesNoGain: lV = !0,
          upWait: fV = null,
          probeShare: KV = 0,
          fpsCap: yV = null,
          gpuBoundRung: IV = null,
          gpuBoundOnly: dV = !1,
          causeStep: XV = null
        } = GV;
        this.hooks = VV, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new eV, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(tV.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new BV, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new eV, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.gpuBoundRung = null !== IV && void 0 !== IV ? IV : -1, this.gpuBoundOnly = dV, this.causeStep = null !== XV && void 0 !== XV ? XV : -1, this.maxFps = Math.min(YV.maxFps, null !== yV && void 0 !== yV ? yV : YV.maxFps), this.lastTargetFps = this.maxFps, this.lowest = FV, this.probeShare = KV, this.step = Math.min(kV, FV), this.storesNoGain = lV, this.noGain = lV ? iV : null, this.climbing = this.step > 0;
        const MV = FV + 1;
        this.downUntilMs = new Array(MV).fill(0), this.downBackoffMs = new Array(MV).fill(0), this.noGainFps = new Array(MV).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(MV).fill(0), this.lenientUpFps = new Array(MV).fill(0), this.lenientUpAtMs = new Array(MV).fill(0), this.upFailures = new Array(MV).fill(0), this.upUntilMs = new Array(MV).fill(0), this.probeFailures = new Array(MV).fill(0), this.probeUntilMs = new Array(MV).fill(0), null !== fV && fV.step >= 0 && fV.step < MV && (this.upUntilMs[fV.step] = fV.untilMs)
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
      gpuFrames(VV, GV) {
        this.windowGpuTimed += VV, this.windowGpuUs += GV
      }
      mainWork(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (GV ? this.ownMainMs += VV : this.pendingMainMs += VV)
      }
      frame(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(VV, FV && !kV), !FV) return void this.leave(VV);
        const iV = VV - this.lastFrameMs,
          lV = this.resizeStall(VV);
        if (iV > 2e3 && !lV && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = VV, this.quietUntilMs = Math.max(this.quietUntilMs, VV + UV), this.graceUntilMs = VV + UV, this.windowStartMs = -1, void(this.slowStartMs = -1);
        iV > 500 && (this.hitch(VV), lV && (this.slowStartMs = -1)), this.lastFrameMs = VV, VV >= this.quietUntilMs && this.countWindow(VV, GV, kV) || GV && VV >= this.graceUntilMs && this.countSlow(VV, kV)
      }
      countWindow(VV, GV, FV) {
        if (this.windowStartMs < 0) return !!GV && (this.windowStartMs = VV, this.lastDrawnMs = VV, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = FV, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= FV, !GV) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, VV - this.lastDrawnMs), this.lastDrawnMs = VV;
        const kV = VV - this.windowStartMs;
        if (kV < DV) return !1;
        const iV = this.windowIntervals,
          lV = 1e3 * iV / kV,
          fV = this.windowHeld,
          KV = this.windowMaxIntervalMs,
          yV = this.windowMasked;
        if (this.windowStartMs = -1, iV < JV) return !1;
        this.slowStartMs = -1;
        const IV = this.targetFps();
        return this.decide(lV, 1, {
          fast: lV >= IV * YV.cleanShare,
          dropping: lV < IV * YV.dropShare,
          masked: yV,
          longFrame: KV > YV.cleanMaxIntervalMs,
          paced: fV > YV.maxHeldFrames && lV < .999 * IV,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: fV,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? kV : 0
        }, VV), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(VV, GV) {
        if (this.slowStartMs < 0) return this.slowStartMs = VV, this.slowIntervals = 0, this.slowMasked = GV, void(this.slowMainMs = 0);
        this.slowMasked ||= GV, this.slowIntervals++;
        const FV = VV - this.slowStartMs;
        if (FV < 1e4) return;
        const kV = 1e3 * this.slowIntervals / FV,
          iV = this.slowMasked,
          lV = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(VV, GV), kV < EV && (this.windowStartMs = -1, this.decide(kV, uV, {
          fast: !1,
          dropping: !0,
          masked: iV,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: lV,
          mainSpanMs: this.wantsCause() ? FV : 0
        }, VV))
      }
      resizeStall(VV) {
        return this.lastFrameMs - this.resizedMs <= CV && VV - this.lastFrameMs <= 15e3
      }
      paused(VV) {
        this.refresh.frame(VV, !1), VV - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, VV + UV), this.graceUntilMs = VV + UV), this.lastFrameMs = VV, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(VV)
      }
      resized(VV) {
        this.resizedMs = VV, this.hitch(VV)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(VV) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(VV))
      }
      hitch(VV) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, VV + CV)
      }
      left(VV) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const GV = this.phase;
        "watch" !== GV.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === GV.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, VV + rV)), "down" !== GV.kind && "confirm" !== GV.kind || this.unjudgedDown(GV.from, VV), this.setStep(GV.from, 0, VV, "left"), "up" === GV.kind && (this.climbed = GV.fromClimbed))
      }
      unjudgedDown(VV, GV) {
        this.downUntilMs[VV] = GV + rV, this.noGainFps[VV] = 0, 0 === VV && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, GV + rV)
        })
      }
      decide(VV, GV, FV, kV) {
        const {
          dropping: iV,
          masked: lV
        } = FV;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: kV,
          step: this.step,
          fps: Math.round(10 * VV) / 10,
          windows: GV,
          masked: lV,
          dropping: iV
        });
        const fV = this.phase;
        switch (fV.kind) {
          case "watch": {
            lV || 1 !== GV || (this.baseFps[this.baseNext] = VV, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const fV = !iV && this.keptAfterDip(this.step) && VV >= this.keptFps[this.step] * oV.recoverGain;
            return void this.watch(VV, GV, mV(FV, fV, !1), FV, kV)
          }
          case "down": {
            const iV = fV.judged;
            if (iV.add(VV, GV, FV), iV.windows < wV.judgeWindows) return;
            const lV = iV.fps(),
              KV = Math.min(iV.slowestFps(), fV.fromFps * wV.keepGain);
            return void(fV.gpuBound ? this.judgeRung(fV, lV, KV, kV) : lV >= fV.fromFps * wV.keepGain ? this.keepDown(fV.from, fV.fromFps, lV, KV, kV) : this.noGainFrom(fV, lV, kV))
          }
          case "confirm": {
            if (!this.judgingRungTrial(fV, VV, GV, FV, qV.confirmWindows, kV)) return;
            const iV = fV.judged.fps(),
              lV = {
                ...fV.evidence,
                afterGain: WV(fV.rungFps, iV)
              };
            return void(this.gpuBoundBarMet(fV.rungFps, iV) ? (this.setStep(fV.from + 1, fV.rungFps, kV, "down_kept", lV), this.keepDown(fV.from, fV.fromFps, fV.rungFps, fV.markFps, kV, !1)) : this.noGainFrom(fV, this.rungNoGainFps(fV.rungFps, fV.fromFps), kV, lV, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(fV, VV, GV, FV, qV.releaseTrialWindows, kV)) return;
            const iV = fV.judged.fps(),
              lV = {
                gain: WV(iV, fV.rungFps),
                afterGain: null,
                ...fV.cause
              };
            if (iV >= fV.rungFps * qV.releaseShare) this.keptFps[fV.from] = 0, this.noGainFrom({
              from: fV.from - 1,
              fromFps: iV,
              early: !1
            }, fV.rungFps, kV, lV, "released");
            else {
              const VV = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === VV ? rV : Math.min(2 * VV, ZV), this.recheckUntilMs = kV + this.recheckBackoffMs, this.watchAt(fV.from), this.setStep(fV.from, iV, kV, "recheck_kept", lV)
            }
            return
          }
          case "up": {
            const GV = this.keptAfterDip(fV.from),
              KV = mV(FV, GV && !iV, !0);
            if ("hold" === KV && (fV.maskedHolds += lV ? 1 : 0, ++fV.holds <= oV.trialHoldWindows)) return;
            if ("rise" !== KV) return lV || "hold" === KV && fV.maskedHolds > 0 ? this.spoilTrial(fV, VV, kV) : this.failTrialOf(fV, VV, kV), void(this.climbed = fV.fromClimbed);
            if (fV.fpsSum += VV, lV || (fV.cleanJudged++, fV.cleanFpsSum += VV), ++fV.judged >= oV.trialWindows) {
              const FV = fV.cleanJudged > 0,
                iV = FV ? fV.cleanFpsSum / fV.cleanJudged : fV.fpsSum / fV.judged;
              if (GV && !this.probeBarMet(iV, fV.baseFps)) return FV ? this.failTrialOf(fV, VV, kV) : this.spoilTrial(fV, VV, kV), void(this.climbed = fV.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: fV.from,
                heldWindows: 0,
                below: fV.fromClimbed
              }, this.lenientUpFps[this.step] = GV ? fV.fpsSum / fV.judged : 0, this.lenientUpAtMs[this.step] = kV, this.record(kV, VV, "up_kept")
            }
            return
          }
        }
      }
      watch(VV, GV, FV, kV, iV) {
        const {
          dropping: lV,
          masked: fV
        } = kV, KV = this.climbed;
        if (null !== KV && !lV && !fV && ++KV.heldWindows >= oV.heldWindows && (this.climbed = null, this.record(iV, VV, "held"), this.hooks.held(this.step)), lV ? this.dropRun.add(VV, GV, kV) : this.dropRun.reset(), "hold" !== FV && (this.cleanRun = "rise" === FV ? this.cleanRun + 1 : 0), lV ? this.probeQuiet = 0 : fV || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(VV, GV, kV, iV)) return;
        const yV = null !== this.climbed ? oV : wV,
          IV = this.dropRun;
        if (IV.windows >= (IV.masked ? yV.maskedWindows : yV.dropWindows)) {
          const GV = IV.fps(),
            FV = IV.clean >= wV.dropWindows && GV < this.noGainFps[this.step] * OV.heavierShare,
            kV = IV.cause(GV);
          this.dropRun.reset();
          const lV = this.climbed;
          if (this.step !== this.causeStep || null !== lV || this.slowReported || (this.slowReported = !0, this.hooks.slow(kV)), null !== lV) this.failUp(this.step, lV.from, VV, iV), this.climbed = lV.below;
          else if (this.step < this.lowest && (FV || this.waitOver(iV))) {
            const VV = this.step + 1 === this.gpuBoundRung,
              FV = VV ? this.rungBlock(kV) : null;
            var dV;
            if (null !== FV) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], iV + qV.cpuBoundWaitMs), void((null === (dV = this.log.at(-1)) || void 0 === dV ? void 0 : dV.why) !== FV && this.setStep(this.step, GV, iV, FV, {
              gain: null,
              afterGain: null,
              ...kV
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: GV,
              early: !this.waitOver(iV),
              judged: new eV,
              gpuBound: VV,
              cause: kV
            }, this.setStep(this.step + 1, GV, iV, "down")
          }
          return
        }
        const XV = this.step - 1;
        XV < 0 || iV < this.upUntilMs[XV] || (this.cleanRun >= (this.climbing ? oV.climbWindows : oV.cleanWindows) ? this.tryUp(VV, iV, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= tV.windows && this.baseCount > 0 && iV >= this.probeUntilMs[XV] && this.tryUp(VV, iV, "probe"))
      }
      rungBlock(VV) {
        let {
          mainShare: GV,
          gpuBusy: FV
        } = VV;
        return null !== GV && GV >= qV.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === FV ? "gpu_unread" : FV < qV.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(VV, GV, FV) {
        const kV = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: kV,
          probe: "probe" === FV,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, VV, GV, FV)
      }
      judgeRung(VV, GV, FV, kV) {
        const iV = {
          gain: WV(GV, VV.fromFps),
          afterGain: null,
          ...VV.cause
        };
        if (!this.gpuBoundBarMet(GV, VV.fromFps)) return void this.noGainFrom(VV, this.rungNoGainFps(GV, VV.fromFps), kV, iV);
        const {
          from: lV,
          fromFps: fV,
          early: KV
        } = VV;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: lV,
          fromFps: fV,
          early: KV,
          rungFps: GV,
          markFps: FV,
          evidence: iV,
          judged: new eV
        }, this.setStep(lV, GV, kV, "confirm", iV)
      }
      rungNoGainFps(VV, GV) {
        return Math.min(VV, GV * wV.keepGain)
      }
      judgingRungTrial(VV, GV, FV, kV, iV, lV) {
        return FV === uV ? (this.spoilRungTrial(VV, GV, lV), !1) : (VV.judged.add(GV, FV, kV), !(VV.judged.windows < iV) && (0 !== VV.judged.clean || (this.spoilRungTrial(VV, GV, lV), !1)))
      }
      spoilRungTrial(VV, GV, FV) {
        "confirm" === VV.kind ? this.unjudgedDown(VV.from, FV) : this.recheckUntilMs = Math.max(this.recheckUntilMs, FV + rV), this.watchAt(VV.from), this.setStep(VV.from, GV, FV, "spoiled")
      }
      gpuBoundBarMet(VV, GV) {
        const {
          keepGain: FV,
          cleanShare: kV,
          cleanKeepGain: iV
        } = qV;
        return VV >= GV * FV || VV >= this.lastTargetFps * kV && VV >= GV * iV
      }
      recheckWhenSlow(VV, GV, FV, kV) {
        const iV = this.rungSlow;
        if (!FV.dropping) return iV.reset(), !1;
        if (iV.add(VV, GV, FV), iV.windows < qV.releaseDropWindows || kV < this.recheckUntilMs) return !1;
        const lV = iV.fps(),
          fV = this.step;
        return this.watchAt(fV), this.phase = {
          kind: "recheck",
          from: fV,
          rungFps: lV,
          cause: iV.cause(lV),
          judged: new eV
        }, this.setStep(fV - 1, lV, kV, "recheck"), !0
      }
      probeBarMet(VV, GV) {
        return 0 === this.probeShare || 0 === GV || VV >= Math.min(GV, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const VV = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((VV, GV) => VV - GV)),
          GV = VV.length >> 1;
        return 0 === VV.length ? 0 : VV.length % 2 === 1 ? VV[GV] : (VV[GV - 1] + VV[GV]) / 2
      }
      waitOver(VV) {
        return !(0 === this.step && null !== this.noGain && VV < this.noGain.untilMs) && VV >= this.downUntilMs[this.step]
      }
      keptAfterDip(VV) {
        return this.keptFps[VV] > 0
      }
      keepDown(VV, GV, FV, kV, iV) {
        let lV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = kV;
        const fV = this.lenientUpFps[VV];
        fV > 0 && iV - this.lenientUpAtMs[VV] < oV.lenientFailMs && GV * oV.recoverGain >= fV && this.failTrial(VV, iV), this.downBackoffMs[VV] = 0, this.noGainFps[VV] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), lV && this.record(iV, FV, "down_kept"), 0 === VV && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.tX(this.step)
      }
      noGainFrom(VV, GV, FV, kV) {
        var iV, lV;
        let {
          from: fV,
          fromFps: KV,
          early: yV
        } = VV, IV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const dV = 0 === fV && this.storesNoGain,
          XV = dV ? null !== (iV = null === (lV = this.noGain) || void 0 === lV ? void 0 : lV.backoffMs) && void 0 !== iV ? iV : 0 : this.downBackoffMs[fV],
          MV = 0 === XV ? rV : yV ? XV : Math.min(2 * XV, ZV),
          LV = Math.max(KV, GV);
        this.downBackoffMs[fV] = MV, this.downUntilMs[fV] = FV + MV, this.noGainFps[fV] = LV, dV && (this.noGain = {
          untilMs: FV + MV,
          backoffMs: MV,
          fps: LV
        }, this.hooks.noGain(this.noGain)), this.watchAt(fV), this.setStep(fV, GV, FV, IV, kV)
      }
      spoilTrial(VV, GV, FV) {
        VV.probe && (this.probeUntilMs[this.step] = FV + oV.failWaitsMs[0]), this.watchAt(VV.from), this.setStep(VV.from, GV, FV, "spoiled")
      }
      failTrialOf(VV, GV, FV) {
        if (!VV.probe) return void this.failUp(this.step, VV.from, GV, FV);
        const kV = oV.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = FV + kV[Math.min(++this.probeFailures[this.step], kV.length) - 1], this.watchAt(VV.from), this.setStep(VV.from, GV, FV, "up_failed")
      }
      failUp(VV, GV, FV, kV) {
        this.failTrial(VV, kV), this.watchAt(GV), this.setStep(GV, FV, kV, "up_failed")
      }
      failTrial(VV, GV) {
        this.climbing = !1, this.lenientUpFps[VV] = 0;
        const FV = oV.failWaitsMs;
        this.upUntilMs[VV] = GV + FV[Math.min(++this.upFailures[VV], FV.length) - 1], this.hooks.upFailed(VV)
      }
      watchAt(VV) {
        this.phase = {
          kind: "watch"
        }, this.climbed = VV === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(VV, GV, FV, kV, iV) {
        const lV = VV !== this.step;
        lV && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = VV, this.record(FV, GV, kV, iV), lV ? (this.slowStartMs = -1, this.resized(FV), this.hooks.changed(VV, this.log[this.log.length - 1])) : void 0 !== iV && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(VV, GV, FV, kV) {
        64 === this.log.length && this.log.shift();
        const iV = {
          atMs: VV,
          step: this.step,
          fps: Math.round(10 * GV) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: FV
        };
        void 0 !== kV && (iV.evidence = kV), this.log.push(iV)
      }
    }
    var SV = FV(39176),
      PV = FV(1e3),
      HV = FV(897);
    const nV = ["target", "chosen", "stopped"],
      xV = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const sV = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function NV(VV) {
      var GV;
      const FV = Math.floor(VV + 1e-6),
        kV = null !== (GV = sV[FV]) && void 0 !== GV ? GV : "many";
      return VV - FV < .001 ? kV : `${kV} plus`
    }

    function zV(VV) {
      let {
        fps: GV,
        targetFps: FV
      } = VV;
      if (null === GV || null === FV || FV <= 0) return "fps unread";
      const {
        cleanShare: kV,
        dropShare: iV
      } = IV.c.target;
      return GV >= FV * kV ? "fps at target" : GV < FV * iV ? "fps dropping" : "fps near target"
    }

    function bV(VV) {
      let {
        dpr: GV,
        displayScale: FV
      } = VV;
      return null === FV ? "display scale none" : Math.abs(GV - FV) < .001 ? "display scale same" : "display scale zoomed"
    }

    function hV() {
      var VV, GV;
      if ("undefined" === typeof document) return !1;
      const FV = document;
      return null !== (null !== (VV = null !== (GV = FV.fullscreenElement) && void 0 !== GV ? GV : FV.webkitFullscreenElement) && void 0 !== VV ? VV : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const QV = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(VV) {
        const GV = !nV.includes(VV) && !xV.includes(VV);
        return !(this.sent.has(VV) || GV && this.governorSent >= 3) && (this.sent.add(VV), GV && this.governorSent++, !0)
      }
    };
    var VG = FV(39179),
      GG = FV(3143),
      FG = FV(6099),
      kG = FV(6933),
      iG = FV(6942);
    const lG = IV.c.windows.windowMs,
      fG = IV.c.target.maxFps * IV.c.target.dropShare;
    class KG {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(VV, GV, FV) {
        const kV = VV - this.lastMs;
        if (this.lastMs = VV, this.startMs < 0 || kV > 15e3) return this.startMs = GV ? VV : -1, this.drawn = 0, void(this.lowMs = 0);
        if (FV && (this.lowMs += kV), !GV) return;
        this.drawn++;
        const iV = VV - this.startMs;
        iV < lG || ((0, iG.e)(iV, 1e3 * this.drawn / iV < fG, this.lowMs), this.startMs = VV, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var yG = FV(1695),
      IG = FV(940);
    const dG = "autoGraphics",
      XG = "autoGraphicsProbe",
      MG = 6048e5,
      LG = "startScale";

    function jG() {
      return (0, yV.O)(iV.e.get("clientEscMenuOptions").pixelScale) * (0, yV.H)()
    }

    function RG() {
      return (0, XV.c)() || (0, jV.i)()
    }

    function eG() {
      const VV = jG(),
        GV = (0, yV.q)(VV);
      return RG() ? function(VV, GV) {
        const FV = WG(VV, GV) + 1;
        return VV.slice(FV < VV.length ? FV : 0)
      }(GV, VV) : gG() ? (0, MV.r)(GV, VV) : null === (0, XV.h)() ? GV : GV.slice(WG(GV, VV))
    }

    function gG() {
      return !RG() && (0, MV.t)() && !(0, LV.j)()
    }

    function YG(VV) {
      return null === (0, MV.j)() || RG() || (0, LV.j)() ? null : (0, MV.d)((0, yV.q)(VV), VV)
    }
    let wG = null,
      oG = -1;
    const OG = new Set;

    function tG(VV, GV) {
      OG.has(VV) || (OG.add(VV), (0, yG.s)(GV))
    }
    let qG = null;

    function AG() {
      if (null === qG) {
        const VV = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: GV,
            weakKeepShare: FV
          } = IV.c.probe;
        if (null === VV) qG = {
          share: (0, dV.d)() ? FV : 0,
          byUrl: !1
        };
        else {
          const kV = Number(VV),
            iV = 1 === kV ? (0, GG.d)() ? FV : GV : kV > .5 && kV < 1 ? kV : 0;
          0 !== kV && 0 === iV && console.warn(`?stepProbe=${VV} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), qG = {
            share: iV,
            byUrl: iV > 0
          }
        }
      }
      return qG
    }

    function TG() {
      return AG().share
    }

    function cG() {
      return AG().byUrl ? XG : dG
    }

    function pG() {
      const VV = RV.j.getItem(cG());
      return "object" !== typeof VV || null === VV || "string" !== typeof VV.gpu ? null : VV
    }

    function aG(VV) {
      return {
        untilEpochMs: Date.now() + (VV.untilMs - performance.now()),
        backoffMs: VV.backoffMs,
        fps: VV.fps
      }
    }

    function BG(VV) {
      return void 0 === VV || "number" !== typeof VV.fps ? null : {
        untilMs: performance.now() + (VV.untilEpochMs - Date.now()),
        backoffMs: VV.backoffMs,
        fps: VV.fps
      }
    }
    let mG = null;

    function DG() {
      if (null === mG) {
        const VV = new URLSearchParams(window.location.search).get("msaa");
        mG = iV.e.get("clientEscMenuOptions").antiAliasing && ("0" === VV || "1" !== VV && (!(0, KV.f)("antiAliasing") && (0, GG.d)() || !(0, KV.f)("antiAliasing") && (0, jV.i)()))
      }
      return mG
    }

    function CG(VV) {
      const GV = "number" === typeof VV ? Date.now() - VV : -1;
      return GV >= 0 && GV < MG
    }
    let UG = null;

    function JG() {
      return UG ??= (0, lV.getDeviceDefaultPixelScale)(), EG(UG)
    }

    function EG(VV) {
      const GV = iV.e.get("clientEscMenuOptions");
      return GV.pixelSmoothing && !(0, KV.f)("pixelScale") && GV.pixelScale === VV
    }
    let uG = null,
      rG = 0;

    function ZG() {
      if (null === uG || rG !== jG()) {
        var VV;
        rG = jG();
        const GV = Number(null !== (VV = new URLSearchParams(window.location.search).get(LG)) && void 0 !== VV ? VV : ""),
          FV = eG();
        if (GV > 0 && GV <= 1) uG = (0, yV.B)(FV, FV[0] / GV);
        else {
          const VV = pG(),
            GV = WG(FV, jG()),
            kV = !(0, GG.k)() && CG(null === VV || void 0 === VV ? void 0 : VV.heldAt) && (null === VV || void 0 === VV ? void 0 : VV.heldTarget) === jG() ? null === VV || void 0 === VV ? void 0 : VV.heldN : void 0;
          uG = "number" === typeof kV ? Math.min(GV, (0, yV.B)(FV, kV)) : GV
        }
      }
      return uG
    }

    function WG(VV, GV) {
      return (0, yV.B)(VV, (0, yV.D)(GV))
    }

    function vG(VV, GV, FV) {
      const kV = VV.length - 1;
      if (!(0, lV.isMobile)()) return (0, LV.j)() ? kV : Math.max(FV, (0, yV.n)(VV, GV));
      const iV = (0, yV.B)(VV, (0, yV.D)(GV));
      return TG() > 0 && ((0, GG.d)() || (0, dV.d)()) ? kV : Math.min(kV, Math.max(FV, iV + IV.c.pixels.mobileRungsBelowStart))
    }

    function SG(VV, GV) {
      var FV;
      const kV = GV.indexOf(null !== (FV = VV.failedUpN) && void 0 !== FV ? FV : -1);
      return kV >= 0 && CG(VV.failedUpAt) ? {
        step: kV,
        untilMs: performance.now() + IV.c.stepUp.failWaitsMs[0]
      } : null
    }
    let PG = null;
    const HG = new SV.d;
    let nG = !1,
      xG = "";
    const sG = new Set;

    function NG() {
      for (const VV of sG) VV()
    }

    function zG() {
      return nG ? null : (dF(), null === PG ? (null !== UG || null !== (0, lV.peekGpuVendor)() ? JG() : EG(1)) ? ZG() : null : JG() ? PG.currentStep() : null)
    }

    function bG() {
      const VV = zG();
      if (null === VV) return null;
      const GV = eG(),
        FV = GV[Math.min(VV, GV.length - 1)];
      return FV === hG() ? null : FV
    }

    function hG() {
      return (0, yV.w)(iV.e.get("clientEscMenuOptions").pixelScale, (0, yV.H)())
    }

    function QG() {
      if (!RG()) return hG();
      const VV = eG();
      return VV[WG(VV, jG())]
    }

    function VF() {
      const VV = null === PG ? null : bG();
      return null !== VV && VV !== QG()
    }

    function GF() {
      const VV = null === PG ? null : bG();
      return null !== VV && VV > QG()
    }

    function FF() {
      NG(), jF("chosen", MF())
    }

    function kF(VV) {
      return sG.add(VV), () => {
        sG.delete(VV)
      }
    }

    function iF(VV, GV, FV) {
      var iV;
      if (null !== PG || nG || (0, GG.k)()) return;
      const lV = (0, VG.e)(VV, GV, FV);
      null !== lV && ((0, GG.l)(lV.vendor), (0, jV.n)(), "" !== lV.renderer && (0, kV.x)(lV.vendor, lV.renderer)), xG = `${VV}:${(null===lV||void 0===lV?void 0:lV.renderer)||(null===lV||void 0===lV?void 0:lV.vendor)||""}`, (null === (iV = pG()) || void 0 === iV ? void 0 : iV.gpu) !== xG && (RV.j.setItem(cG(), {
        gpu: xG
      }), uG = null), IF(), XF.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var VV, GV;
          null === (VV = wG) || void 0 === VV || VV.stop(), null === (GV = PG) || void 0 === GV || GV.hidden()
        } catch (FV) {
          TF(), console.error("The quality steps stopped", FV)
        }
      }))
    }
    let lF = 0,
      fF = !0,
      KF = !0;

    function yF(VV) {
      KF && RF(VV)
    }

    function IF() {
      var VV;
      const GV = null !== (VV = pG()) && void 0 !== VV ? VV : {
          gpu: xG
        },
        FV = eG();
      lF = jG();
      const kV = ZG();
      fF = FV[0] === (0, yV.q)(lF)[0] && null === (0, XV.h)(), KF = !(0, jV.i)();
      const iV = function(VV, GV) {
        return gG() && (0, MV.h)((0, yV.q)(GV), GV) ? VV.length - 1 : null
      }(FV, lF);
      oG = null !== iV && void 0 !== iV ? iV : -1, wG ??= null === (0, MV.j)() ? null : new KG;
      const lV = VV => {
        const GV = function(VV, GV) {
          let {
            why: FV,
            step: kV,
            evidence: iV
          } = VV;
          if (null === GV) return null;
          if ("down" === FV) return kV === GV ? "floor_tried" : null;
          if (void 0 === iV) return null;
          switch (FV) {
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
        }(VV, iV);
        null !== GV && tG(GV, {
          milestone: "desktop_floor_step",
          value: GV,
          atMs: performance.now()
        })
      };
      PG = new vV({
          changed: (VV, GV) => {
            NG(), jF(GV.why, LF(GV)), lV(GV)
          },
          judged: VV => {
            jF(VV.why, LF(VV), !0), lV(VV)
          },
          slow: VV => {
            let {
              gpuBusy: GV,
              gpuTimed: FV,
              mainShare: kV
            } = VV;
            tG("slow", {
              milestone: "desktop_floor_slow",
              value: (0, IG.ec)(GV, FV, kV),
              atMs: performance.now()
            })
          },
          tX: () => {
            yF({
              heldN: void 0
            })
          },
          held: VV => {
            var GV;
            const FV = eG()[VV],
              kV = {
                heldN: FV,
                heldAt: Date.now(),
                heldTarget: jG()
              };
            (null === (GV = pG()) || void 0 === GV ? void 0 : GV.failedUpN) === FV && (kV.failedUpN = void 0), yF(kV)
          },
          upFailed: VV => {
            yF({
              failedUpN: eG()[VV],
              failedUpAt: Date.now()
            })
          },
          noGain: VV => {
            RF({
              noGain: null === VV ? void 0 : aG(VV)
            })
          }
        }, {
          lowest: vG(FV, lF, kV),
          startStep: kV,
          noGain: fF ? BG(GV.noGain) : null,
          storesNoGain: fF,
          upWait: SG(GV, FV),
          probeShare: TG(),
          fpsCap: (0, XV.h)(),
          gpuBoundRung: iV,
          gpuBoundOnly: "floor075_gpu" === (0, MV.j)(),
          causeStep: YG(lF)
        }), HG.reset(),
        function(VV) {
          const GV = {
            get step() {
              return VV.currentStep()
            },
            get n() {
              var VV;
              return null !== (VV = bG()) && void 0 !== VV ? VV : hG()
            },
            get scale() {
              var VV;
              return (0, yV.q)(jG())[0] / (null !== (VV = bG()) && void 0 !== VV ? VV : hG())
            },
            get msaaOff() {
              return DG()
            },
            get probeShare() {
              return TG()
            },
            log: VV.log,
            windows: VV.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: GV,
            configurable: !0
          })
        }(PG), NG()
    }

    function dF() {
      if (null !== PG && jG() !== lF) {
        const VV = MF();
        uG = null, IF(), jF("target", VV)
      }
    }
    const XF = new class {
      constructor(VV, GV) {
        this.send = VV, this.read = GV, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kV = this.last;
        null !== kV && this.guarded((() => {
          const iV = this.read();
          if (FV || iV.n !== kV.n || iV.target !== kV.target) {
            const FV = "target" === VV && iV.pixelScale !== kV.pixelScale ? "chosen" : VV;
            this.send({
              fromN: kV.n,
              toN: iV.n,
              fromTarget: kV.target,
              toTarget: iV.target,
              pixelScale: iV.pixelScale,
              why: FV,
              ...GV
            })
          }
          this.last = iV
        }))
      }
      guarded(VV) {
        try {
          VV()
        } catch (GV) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", GV)
        }
      }
    }((function(VV) {
      try {
        if (!QV.take(VV.why)) return;
        const GV = function(VV) {
            var GV;
            return {
              ...VV,
              dpr: (0, yV.j)(),
              displayScale: null !== (GV = (0, PV.e)()) && void 0 !== GV ? GV : null,
              fullscreen: hV(),
              iframe: (0, HV.g)(),
              pageMs: performance.now()
            }
          }(VV),
          kV = function(VV) {
            const {
              fromN: GV,
              toN: FV,
              why: kV,
              fullscreen: iV,
              iframe: lV
            } = VV;
            return [`pixel n ${NV(GV)} to ${NV(FV)}`, kV, zV(VV), bV(VV), "fullscreen " + (iV ? "yes" : "no"), "iframe " + (lV ? "yes" : "no")].join(", ")
          }(GV),
          iV = function(VV) {
            return {
              why: VV.why,
              fps: null === VV.fps ? "unread" : "read",
              displayScale: null === VV.displayScale ? "none" : "measured",
              fullscreen: String(VV.fullscreen),
              iframe: String(VV.iframe)
            }
          }(GV),
          lV = function(VV) {
            const GV = {
              fromN: VV.fromN,
              toN: VV.toN,
              fromTarget: VV.fromTarget,
              toTarget: VV.toTarget,
              pixelScale: VV.pixelScale,
              dpr: VV.dpr,
              pageMinutes: Math.round(VV.pageMs / 6e4 * 100) / 100
            };
            null !== VV.fps && (GV.fps = VV.fps), null !== VV.targetFps && (GV.targetFps = VV.targetFps), null !== VV.displayScale && (GV.displayScale = VV.displayScale);
            const FV = VV.evidence;
            return void 0 !== FV && (null !== FV.gain && (GV.trialGain = FV.gain), GV.heldFrames = FV.heldFrames, GV.gpuTimed = FV.gpuTimed, null !== FV.mainShare && (GV.mainShare = FV.mainShare), null !== FV.afterGain && (GV.afterGain = FV.afterGain), null !== FV.gpuBusy && (GV.gpuBusy = FV.gpuBusy)), GV
          }(GV);
        Promise.all([FV.e(104), FV.e(119), FV.e(302), FV.e(204), FV.e(170)]).then((() => FV(41744))).then((VV => {
          let {
            reportPixelNChange: FV
          } = VV;
          FV(GV.why, kV, iV, lV)
        })).catch((VV => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", VV)
        }))
      } catch (GV) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", GV)
      }
    }), (() => {
      var VV;
      const GV = (0, yV.O)(iV.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (VV = bG()) && void 0 !== VV ? VV : hG(),
        target: jG(),
        pixelScale: GV,
        auto: JG()
      }
    }));

    function MF() {
      var VV, GV, FV, kV, iV;
      return {
        fps: null !== (VV = null === (GV = PG) || void 0 === GV || null === (FV = GV.windows.at(-1)) || void 0 === FV ? void 0 : FV.fps) && void 0 !== VV ? VV : null,
        targetFps: null !== (kV = null === (iV = PG) || void 0 === iV ? void 0 : iV.lastTarget()) && void 0 !== kV ? kV : null
      }
    }

    function LF(VV) {
      const GV = {
        fps: "left" === VV.why ? null : VV.fps,
        targetFps: VV.targetFps
      };
      return void 0 !== VV.evidence && (GV.evidence = VV.evidence), GV
    }

    function jF(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== PG && jG() !== lF || XF.note(VV, GV, FV)
    }

    function RF(VV) {
      RV.j.setItem(cG(), {
        ...pG(),
        ...VV,
        gpu: xG
      })
    }
    let eF = 0,
      gF = 0,
      YF = 0,
      wF = !1;

    function oF() {
      eF++
    }

    function OF(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (dF(), null === PG) return;
      VV - YF >= 1e3 && (wF = eF - gF > IV.c.sceneChange.meshesPerSecond, gF = eF, YF = VV);
      const iV = JG(),
        lV = XF.lastAuto();
      var KV;
      if (null !== lV && iV !== lV && jF("chosen", MF()), kG.b.isHeld() || FG.e.isHeld()) return null === (KV = wG) || void 0 === KV || KV.stop(), void PG.paused(VV);
      const yV = FV && !document.hidden;
      null !== wG && (yV ? wG.frame(VV, GV, iV && PG.currentStep() === oG) : wG.stop()), PG.frame(VV, GV, yV && iV, wF || kV > 0 || (0, fV.n)())
    }

    function tF() {
      var VV, GV;
      return null !== (VV = null === (GV = PG) || void 0 === GV ? void 0 : GV.wantsCause()) && void 0 !== VV && VV
    }

    function qF(VV, GV) {
      var FV;
      VV >= 0 && (null === (FV = PG) || void 0 === FV || FV.mainWork(VV, GV))
    }

    function AF(VV, GV) {
      HG.read(VV, GV) && null !== PG && PG.gpuFrames(HG.timed, HG.us)
    }

    function TF() {
      if (nG) return;
      nG = !0;
      const VV = MF();
      null !== PG && (PG = null, fF && RF({
        noGain: void 0
      }));
      try {
        NG()
      } catch (GV) {
        console.error("The quality steps' resize to the player's n failed", GV)
      }
      jF("stopped", VV)
    }

    function cF() {
      var VV;
      null === (VV = PG) || void 0 === VV || VV.resized(performance.now())
    }
  },
  39179: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    var kV = FV(116),
      iV = FV(829);

    function lV(VV, GV, FV) {
      if ("webgpu" === VV) return FV ? ((0, kV.seedGpuVendor)(FV), {
        vendor: FV,
        renderer: ""
      }) : null;
      try {
        const FV = function(VV, GV) {
          if ("transferControlToOffscreen" in GV) return "webgl" === VV ? GV.getContext("webgl2") : GV.getContext("webgl");
          return GV.getContext("webgl2")
        }(VV, GV);
        "webgl" === VV && FV && (0, iV.F)(FV);
        const lV = null === FV || void 0 === FV ? void 0 : FV.getExtension("WEBGL_debug_renderer_info");
        if (FV && lV) {
          const VV = String(FV.getParameter(lV.UNMASKED_VENDOR_WEBGL)),
            GV = String(FV.getParameter(lV.UNMASKED_RENDERER_WEBGL));
          return (0, kV.seedGpuVendor)(VV), (0, iV.L)(VV, GV), {
            vendor: VV,
            renderer: GV
          }
        }
        FV && (0, iV.L)(String(FV.getParameter(FV.VENDOR)), String(FV.getParameter(FV.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);