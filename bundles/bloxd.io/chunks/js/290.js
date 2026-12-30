export const id = 290;
export const ids = [290];
export const modules = {
  39693: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      g: () => aK,
      j: () => pK
    });
    const pK = 64,
      aK = 1e6;
    class AK {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(KK, wK) {
        const iK = KK - this.timedTotal >>> 0,
          AK = wK - this.usTotal >>> 0,
          XK = this.primed;
        return this.timedTotal = KK, this.usTotal = wK, this.primed = !0, !(!XK || iK > pK || AK > iK * aK) && (this.timed = iK, this.us = AK, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39691: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => Zw,
      d: () => vi,
      h: () => oi,
      l: () => ei,
      n: () => qi,
      r: () => Zi,
      v: () => Fi,
      x: () => fi,
      B: () => yi,
      F: () => Vi,
      J: () => Wi,
      N: () => Ui,
      P: () => ji,
      R: () => xi,
      V: () => si
    });
    var pK = iK(905),
      aK = iK(26),
      AK = iK(96),
      XK = iK(2190),
      VK = iK(6910),
      rK = iK(6633),
      QK = iK(6635),
      WK = iK(6618),
      UK = iK(6627);
    iK(3899), iK(3910);
    let vK = null;

    function sK() {
      return null !== vK && !(0, AK.isMobile)()
    }
    var jK = iK(6639),
      tK = iK(6646),
      RK = iK(36);
    class cK {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(KK, wK, iK) {
        this.windows += wK, this.fpsSum += KK * wK, this.minFps = Math.min(this.minFps, KK), this.masked ||= iK.masked, iK.masked || (this.clean += wK, this.cleanFpsSum += KK * wK, this.cleanMinFps = Math.min(this.cleanMinFps, KK)), this.held += iK.held, this.mainMs += iK.mainMs, this.mainSpanMs += iK.mainSpanMs, iK.masked || (this.gpuTimed += iK.gpuTimed, this.gpuUs += iK.gpuUs, this.cleanMainMs += iK.mainMs, this.cleanMainSpanMs += iK.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(KK) {
        return this.gpuTimed >= QK.e.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * KK * 100) / 100 : null
      }
      cause(KK) {
        const [wK, iK] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(KK),
          gpuTimed: this.gpuTimed,
          mainShare: iK > 0 ? Math.round(100 * Math.min(1, wK / iK)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: PK,
      target: uK,
      stepDown: YK,
      stepUp: qK,
      noGain: gK,
      probe: IK,
      gpuBoundStep: LK
    } = QK.e, HK = 1e3 / 60 * 1.08, hK = 1e3 / 55, NK = 1e3 / 45, bK = 1e3 / 30 * .92, CK = 1e3 / 30 * 1.08;
    class DK {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(KK, wK) {
        const iK = KK - this.lastMs;
        this.lastMs = KK;
        const pK = function(KK) {
          if (KK <= 0 || KK > 100) return -1;
          if (KK <= HK) return 0;
          if (KK >= hK && KK <= NK) return 1;
          return KK >= bK && KK <= CK ? 2 : -1
        }(iK);
        0 === pK && 2 === this.runBand && wK && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), pK !== this.runBand && (this.runBand = pK, this.runLength = 0), pK < 0 || ++this.runLength < 3 || (0 === pK ? this.votes60++ : 1 === pK ? (this.votesMid++, this.sumMidMs += iK) : (this.votes30++, wK && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function JK(KK, wK, iK) {
      const {
        fast: pK,
        masked: aK,
        longFrame: AK,
        paced: XK
      } = KK;
      return !AK && (pK && !XK || wK) ? aK && !iK ? "hold" : "rise" : aK ? KK.dropping ? "break" : "hold" : (AK ? pK || wK : pK && !iK) ? "hold" : "break"
    }
    const MK = PK.windowMs,
      OK = PK.settleMs,
      dK = PK.graceMs,
      fK = PK.minIntervals,
      eK = 1e3 * fK / MK,
      oK = Math.floor(1e4 / MK),
      FK = gK.backoffMs,
      ZK = gK.maxMs;

    function xK(KK, wK) {
      return wK > 0 ? Math.round(KK / wK * 1e3) / 1e3 : 0
    }
    class yK {
      constructor(KK, wK) {
        let {
          lowest: iK,
          startStep: pK = 0,
          noGain: aK = null,
          storesNoGain: AK = !0,
          upWait: XK = null,
          probeShare: VK = 0,
          fpsCap: rK = null,
          gpuBoundRung: QK = null,
          gpuBoundOnly: WK = !1,
          causeStep: UK = null,
          refresh: vK = new DK
        } = wK;
        this.hooks = KK, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new cK, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(IK.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new cK, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = vK, this.gpuBoundRung = null !== QK && void 0 !== QK ? QK : -1, this.gpuBoundOnly = WK, this.causeStep = null !== UK && void 0 !== UK ? UK : -1, this.maxFps = Math.min(uK.maxFps, null !== rK && void 0 !== rK ? rK : uK.maxFps), this.lastTargetFps = this.maxFps, this.lowest = iK, this.probeShare = VK, this.step = Math.min(pK, iK), this.storesNoGain = AK, this.noGain = AK ? aK : null, this.climbing = this.step > 0;
        const sK = iK + 1;
        this.downUntilMs = new Array(sK).fill(0), this.downBackoffMs = new Array(sK).fill(0), this.noGainFps = new Array(sK).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(sK).fill(0), this.lenientUpFps = new Array(sK).fill(0), this.lenientUpAtMs = new Array(sK).fill(0), this.upFailures = new Array(sK).fill(0), this.upUntilMs = new Array(sK).fill(0), this.probeFailures = new Array(sK).fill(0), this.probeUntilMs = new Array(sK).fill(0), null !== XK && XK.step >= 0 && XK.step < sK && (this.upUntilMs[XK.step] = XK.untilMs)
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
      gpuFrames(KK, wK) {
        this.windowGpuTimed += KK, this.windowGpuUs += wK
      }
      mainWork(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (wK ? this.ownMainMs += KK : this.pendingMainMs += KK)
      }
      frame(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(KK, iK && !pK), !iK) return void this.leave(KK);
        const aK = KK - this.lastFrameMs,
          AK = this.resizeStall(KK);
        if (aK > 2e3 && !AK && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = KK, this.quietUntilMs = Math.max(this.quietUntilMs, KK + dK), this.graceUntilMs = KK + dK, this.windowStartMs = -1, void(this.slowStartMs = -1);
        aK > 500 && (this.hitch(KK), AK && (this.slowStartMs = -1)), this.lastFrameMs = KK, KK >= this.quietUntilMs && this.countWindow(KK, wK, pK) || wK && KK >= this.graceUntilMs && this.countSlow(KK, pK)
      }
      countWindow(KK, wK, iK) {
        if (this.windowStartMs < 0) return !!wK && (this.windowStartMs = KK, this.lastDrawnMs = KK, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = iK, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= iK, !wK) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, KK - this.lastDrawnMs), this.lastDrawnMs = KK;
        const pK = KK - this.windowStartMs;
        if (pK < MK) return !1;
        const aK = this.windowIntervals,
          AK = 1e3 * aK / pK,
          XK = this.windowHeld,
          VK = this.windowMaxIntervalMs,
          rK = this.windowMasked;
        if (this.windowStartMs = -1, aK < fK) return !1;
        this.slowStartMs = -1;
        const QK = this.targetFps();
        return this.decide(AK, 1, {
          fast: AK >= QK * uK.cleanShare,
          dropping: AK < QK * uK.dropShare,
          masked: rK,
          longFrame: VK > uK.cleanMaxIntervalMs,
          paced: XK > uK.maxHeldFrames && AK < .999 * QK,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: XK,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? pK : 0
        }, KK), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(KK, wK) {
        if (this.slowStartMs < 0) return this.slowStartMs = KK, this.slowIntervals = 0, this.slowMasked = wK, void(this.slowMainMs = 0);
        this.slowMasked ||= wK, this.slowIntervals++;
        const iK = KK - this.slowStartMs;
        if (iK < 1e4) return;
        const pK = 1e3 * this.slowIntervals / iK,
          aK = this.slowMasked,
          AK = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(KK, wK), pK < eK && (this.windowStartMs = -1, this.decide(pK, oK, {
          fast: !1,
          dropping: !0,
          masked: aK,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: AK,
          mainSpanMs: this.wantsCause() ? iK : 0
        }, KK))
      }
      resizeStall(KK) {
        return this.lastFrameMs - this.resizedMs <= OK && KK - this.lastFrameMs <= 15e3
      }
      paused(KK) {
        this.refresh.frame(KK, !1), KK - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, KK + dK), this.graceUntilMs = KK + dK), this.lastFrameMs = KK, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(KK)
      }
      resized(KK) {
        this.resizedMs = KK, this.hitch(KK)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(KK) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(KK))
      }
      hitch(KK) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, KK + OK)
      }
      left(KK) {
        var wK, iK;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const pK = this.phase;
        "watch" !== pK.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === pK.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, KK + FK)), "down" !== pK.kind && "confirm" !== pK.kind || this.unjudgedDown(pK.from, KK), this.setStep(pK.from, 0, KK, "left"), "up" === pK.kind && (this.climbed = pK.fromClimbed)), null === (wK = (iK = this.hooks).stopped) || void 0 === wK || wK.call(iK)
      }
      unjudgedDown(KK, wK) {
        this.downUntilMs[KK] = wK + FK, this.noGainFps[KK] = 0, 0 === KK && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, wK + FK)
        })
      }
      decide(KK, wK, iK, pK) {
        var aK, AK, XK, VK;
        const {
          dropping: rK,
          masked: QK
        } = iK;
        128 === this.windows.length && this.windows.shift();
        const WK = {
          atMs: pK,
          step: this.step,
          fps: Math.round(10 * KK) / 10,
          windows: wK,
          masked: QK,
          dropping: rK
        };
        this.windows.push(WK), null === (aK = (AK = this.hooks).window) || void 0 === aK || aK.call(AK, WK), this.decideFrom(KK, wK, iK, pK), null === (XK = (VK = this.hooks).decided) || void 0 === XK || XK.call(VK)
      }
      decideFrom(KK, wK, iK, pK) {
        const {
          dropping: aK,
          masked: AK
        } = iK, XK = this.phase;
        switch (XK.kind) {
          case "watch": {
            if (this.held) return;
            AK || 1 !== wK || (this.baseFps[this.baseNext] = KK, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const XK = !aK && this.keptAfterDip(this.step) && KK >= this.keptFps[this.step] * qK.recoverGain;
            return void this.watch(KK, wK, JK(iK, XK, !1), iK, pK)
          }
          case "down": {
            const aK = XK.judged;
            if (aK.add(KK, wK, iK), aK.windows < YK.judgeWindows) return;
            const AK = aK.fps(),
              VK = Math.min(aK.slowestFps(), XK.fromFps * YK.keepGain);
            return void(XK.gpuBound ? this.judgeRung(XK, AK, VK, pK) : AK >= XK.fromFps * YK.keepGain ? this.keepDown(XK.from, XK.fromFps, AK, VK, pK) : this.noGainFrom(XK, AK, pK))
          }
          case "confirm": {
            if (!this.judgingRungTrial(XK, KK, wK, iK, LK.confirmWindows, pK)) return;
            const aK = XK.judged.fps(),
              AK = {
                ...XK.evidence,
                afterGain: xK(XK.rungFps, aK)
              };
            return void(this.gpuBoundBarMet(XK.rungFps, aK) ? (this.setStep(XK.from + 1, XK.rungFps, pK, "down_kept", AK), this.keepDown(XK.from, XK.fromFps, XK.rungFps, XK.markFps, pK, !1)) : this.noGainFrom(XK, this.rungNoGainFps(XK.rungFps, XK.fromFps), pK, AK, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(XK, KK, wK, iK, LK.releaseTrialWindows, pK)) return;
            const aK = XK.judged.fps(),
              AK = {
                gain: xK(aK, XK.rungFps),
                afterGain: null,
                ...XK.cause
              };
            if (aK >= XK.rungFps * LK.releaseShare) this.keptFps[XK.from] = 0, this.noGainFrom({
              from: XK.from - 1,
              fromFps: aK,
              early: !1
            }, XK.rungFps, pK, AK, "released");
            else {
              const KK = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === KK ? FK : Math.min(2 * KK, ZK), this.recheckUntilMs = pK + this.recheckBackoffMs, this.watchAt(XK.from), this.setStep(XK.from, aK, pK, "recheck_kept", AK)
            }
            return
          }
          case "up": {
            const wK = this.keptAfterDip(XK.from),
              VK = JK(iK, wK && !aK, !0);
            if ("hold" === VK && (XK.maskedHolds += AK ? 1 : 0, ++XK.holds <= qK.trialHoldWindows)) return;
            if ("rise" !== VK) return AK || "hold" === VK && XK.maskedHolds > 0 ? this.spoilTrial(XK, KK, pK) : this.failTrialOf(XK, KK, pK), void(this.climbed = XK.fromClimbed);
            if (XK.fpsSum += KK, AK || (XK.cleanJudged++, XK.cleanFpsSum += KK), ++XK.judged >= qK.trialWindows) {
              const iK = XK.cleanJudged > 0,
                aK = iK ? XK.cleanFpsSum / XK.cleanJudged : XK.fpsSum / XK.judged;
              if (wK && !this.probeBarMet(aK, XK.baseFps)) return iK ? this.failTrialOf(XK, KK, pK) : this.spoilTrial(XK, KK, pK), void(this.climbed = XK.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: XK.from,
                heldWindows: 0,
                below: XK.fromClimbed
              }, this.lenientUpFps[this.step] = wK ? XK.fpsSum / XK.judged : 0, this.lenientUpAtMs[this.step] = pK, this.record(pK, KK, "up_kept")
            }
            return
          }
        }
      }
      watch(KK, wK, iK, pK, aK) {
        const {
          dropping: AK,
          masked: XK
        } = pK, VK = this.climbed;
        if (null !== VK && !AK && !XK && ++VK.heldWindows >= qK.heldWindows && (this.climbed = null, this.record(aK, KK, "held"), this.hooks.held(this.step)), AK ? this.dropRun.add(KK, wK, pK) : this.dropRun.reset(), "hold" !== iK && (this.cleanRun = "rise" === iK ? this.cleanRun + 1 : 0), AK ? this.probeQuiet = 0 : XK || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(KK, wK, pK, aK)) return;
        const rK = null !== this.climbed ? qK : YK,
          QK = this.dropRun;
        if (QK.windows >= (QK.masked ? rK.maskedWindows : rK.dropWindows)) {
          const wK = QK.fps(),
            iK = QK.clean >= YK.dropWindows && wK < this.noGainFps[this.step] * gK.heavierShare,
            pK = QK.cause(wK);
          this.dropRun.reset();
          const AK = this.climbed;
          if (this.step !== this.causeStep || null !== AK || this.slowReported || (this.slowReported = !0, this.hooks.slow(pK)), null !== AK) this.failUp(this.step, AK.from, KK, aK), this.climbed = AK.below;
          else if (this.step < this.lowest && (iK || this.waitOver(aK))) {
            const KK = this.step + 1 === this.gpuBoundRung,
              iK = KK ? this.rungBlock(pK) : null;
            var WK;
            if (null !== iK) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], aK + LK.cpuBoundWaitMs), void((null === (WK = this.log.at(-1)) || void 0 === WK ? void 0 : WK.why) !== iK && this.setStep(this.step, wK, aK, iK, {
              gain: null,
              afterGain: null,
              ...pK
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: wK,
              early: !this.waitOver(aK),
              judged: new cK,
              gpuBound: KK,
              cause: pK
            }, this.setStep(this.step + 1, wK, aK, "down")
          }
          return
        }
        const UK = this.step - 1;
        UK < 0 || aK < this.upUntilMs[UK] || (this.cleanRun >= (this.climbing ? qK.climbWindows : qK.cleanWindows) ? this.tryUp(KK, aK, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= IK.windows && this.baseCount > 0 && aK >= this.probeUntilMs[UK] && this.tryUp(KK, aK, "probe"))
      }
      rungBlock(KK) {
        let {
          mainShare: wK,
          gpuBusy: iK
        } = KK;
        return null !== wK && wK >= LK.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === iK ? "gpu_unread" : iK < LK.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(KK, wK, iK) {
        const pK = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: pK,
          probe: "probe" === iK,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, KK, wK, iK)
      }
      judgeRung(KK, wK, iK, pK) {
        const aK = {
          gain: xK(wK, KK.fromFps),
          afterGain: null,
          ...KK.cause
        };
        if (!this.gpuBoundBarMet(wK, KK.fromFps)) return void this.noGainFrom(KK, this.rungNoGainFps(wK, KK.fromFps), pK, aK);
        const {
          from: AK,
          fromFps: XK,
          early: VK
        } = KK;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: AK,
          fromFps: XK,
          early: VK,
          rungFps: wK,
          markFps: iK,
          evidence: aK,
          judged: new cK
        }, this.setStep(AK, wK, pK, "confirm", aK)
      }
      rungNoGainFps(KK, wK) {
        return Math.min(KK, wK * YK.keepGain)
      }
      judgingRungTrial(KK, wK, iK, pK, aK, AK) {
        return iK === oK ? (this.spoilRungTrial(KK, wK, AK), !1) : (KK.judged.add(wK, iK, pK), !(KK.judged.windows < aK) && (0 !== KK.judged.clean || (this.spoilRungTrial(KK, wK, AK), !1)))
      }
      spoilRungTrial(KK, wK, iK) {
        "confirm" === KK.kind ? this.unjudgedDown(KK.from, iK) : this.recheckUntilMs = Math.max(this.recheckUntilMs, iK + FK), this.watchAt(KK.from), this.setStep(KK.from, wK, iK, "spoiled")
      }
      gpuBoundBarMet(KK, wK) {
        const {
          keepGain: iK,
          cleanShare: pK,
          cleanKeepGain: aK
        } = LK;
        return KK >= wK * iK || KK >= this.lastTargetFps * pK && KK >= wK * aK
      }
      recheckWhenSlow(KK, wK, iK, pK) {
        const aK = this.rungSlow;
        if (!iK.dropping) return aK.reset(), !1;
        if (aK.add(KK, wK, iK), aK.windows < LK.releaseDropWindows || pK < this.recheckUntilMs) return !1;
        const AK = aK.fps(),
          XK = this.step;
        return this.watchAt(XK), this.phase = {
          kind: "recheck",
          from: XK,
          rungFps: AK,
          cause: aK.cause(AK),
          judged: new cK
        }, this.setStep(XK - 1, AK, pK, "recheck"), !0
      }
      probeBarMet(KK, wK) {
        return 0 === this.probeShare || 0 === wK || KK >= Math.min(wK, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const KK = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((KK, wK) => KK - wK)),
          wK = KK.length >> 1;
        return 0 === KK.length ? 0 : KK.length % 2 === 1 ? KK[wK] : (KK[wK - 1] + KK[wK]) / 2
      }
      waitOver(KK) {
        return !(0 === this.step && null !== this.noGain && KK < this.noGain.untilMs) && KK >= this.downUntilMs[this.step]
      }
      keptAfterDip(KK) {
        return this.keptFps[KK] > 0
      }
      keepDown(KK, wK, iK, pK, aK) {
        let AK = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = pK;
        const XK = this.lenientUpFps[KK];
        XK > 0 && aK - this.lenientUpAtMs[KK] < qK.lenientFailMs && wK * qK.recoverGain >= XK && this.failTrial(KK, aK), this.downBackoffMs[KK] = 0, this.noGainFps[KK] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), AK && this.record(aK, iK, "down_kept"), 0 === KK && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.fU(this.step)
      }
      noGainFrom(KK, wK, iK, pK) {
        var aK, AK;
        let {
          from: XK,
          fromFps: VK,
          early: rK
        } = KK, QK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const WK = 0 === XK && this.storesNoGain,
          UK = WK ? null !== (aK = null === (AK = this.noGain) || void 0 === AK ? void 0 : AK.backoffMs) && void 0 !== aK ? aK : 0 : this.downBackoffMs[XK],
          vK = 0 === UK ? FK : rK ? UK : Math.min(2 * UK, ZK),
          sK = Math.max(VK, wK);
        this.downBackoffMs[XK] = vK, this.downUntilMs[XK] = iK + vK, this.noGainFps[XK] = sK, WK && (this.noGain = {
          untilMs: iK + vK,
          backoffMs: vK,
          fps: sK
        }, this.hooks.noGain(this.noGain)), this.watchAt(XK), this.setStep(XK, wK, iK, QK, pK)
      }
      spoilTrial(KK, wK, iK) {
        KK.probe && (this.probeUntilMs[this.step] = iK + qK.failWaitsMs[0]), this.watchAt(KK.from), this.setStep(KK.from, wK, iK, "spoiled")
      }
      failTrialOf(KK, wK, iK) {
        if (!KK.probe) return void this.failUp(this.step, KK.from, wK, iK);
        const pK = qK.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = iK + pK[Math.min(++this.probeFailures[this.step], pK.length) - 1], this.watchAt(KK.from), this.setStep(KK.from, wK, iK, "up_failed")
      }
      failUp(KK, wK, iK, pK) {
        this.failTrial(KK, pK), this.watchAt(wK), this.setStep(wK, iK, pK, "up_failed")
      }
      failTrial(KK, wK) {
        this.climbing = !1, this.lenientUpFps[KK] = 0;
        const iK = qK.failWaitsMs;
        this.upUntilMs[KK] = wK + iK[Math.min(++this.upFailures[KK], iK.length) - 1], this.hooks.upFailed(KK)
      }
      watchAt(KK) {
        this.phase = {
          kind: "watch"
        }, this.climbed = KK === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(KK, wK, iK, pK, aK) {
        const AK = KK !== this.step;
        AK && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = KK, this.record(iK, wK, pK, aK), AK ? (this.slowStartMs = -1, this.resized(iK), this.hooks.changed(KK, this.log[this.log.length - 1])) : void 0 !== aK && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(KK, wK, iK, pK) {
        64 === this.log.length && this.log.shift();
        const aK = {
          atMs: KK,
          step: this.step,
          fps: Math.round(10 * wK) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: iK
        };
        void 0 !== pK && (aK.evidence = pK), this.log.push(aK)
      }
    }
    var zK = iK(39693),
      SK = iK(929),
      mK = iK(808);
    const TK = ["target", "chosen", "stopped", "next_game"],
      GK = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const EK = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function kK(KK) {
      var wK;
      const iK = Math.floor(KK + 1e-6),
        pK = null !== (wK = EK[iK]) && void 0 !== wK ? wK : "many";
      return KK - iK < .001 ? pK : `${pK} plus`
    }

    function lK(KK) {
      let {
        fps: wK,
        targetFps: iK
      } = KK;
      if (null === wK || null === iK || iK <= 0) return "fps unread";
      const {
        cleanShare: pK,
        dropShare: aK
      } = QK.e.target;
      return wK >= iK * pK ? "fps at target" : wK < iK * aK ? "fps dropping" : "fps near target"
    }

    function nK(KK) {
      let {
        dpr: wK,
        displayScale: iK
      } = KK;
      return null === iK ? "display scale none" : Math.abs(wK - iK) < .001 ? "display scale same" : "display scale zoomed"
    }

    function BK() {
      var KK, wK;
      if ("undefined" === typeof document) return !1;
      const iK = document;
      return null !== (null !== (KK = null !== (wK = iK.fullscreenElement) && void 0 !== wK ? wK : iK.webkitFullscreenElement) && void 0 !== KK ? KK : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const Kw = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(KK) {
        const wK = !TK.includes(KK) && !GK.includes(KK);
        return !(this.sent.has(KK) || wK && this.governorSent >= 3) && (this.sent.add(KK), wK && this.governorSent++, !0)
      }
    };
    var ww = iK(39700);
    const iw = 0,
      pw = 1;
    class aw {
      constructor(KK, wK, iK, pK) {
        this.fU = KK, this.target = wK, this.now = iK, this.hooks = pK, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(KK, wK) {
        var iK, pK;
        const aK = null !== (iK = null === (pK = this.fU) || void 0 === pK ? void 0 : pK.sharpness) && void 0 !== iK ? iK : "coarse_once";
        !KK && wK && this.hooks.mark("coarse_once" === aK ? "steady_open_unpicked" : "coarse" === aK ? "steady_open_coarse" : "steady_open_sharp"), (KK || "coarse_once" !== aK) && this.hold(!0)
      }
      window(KK) {
        let {
          windows: wK,
          masked: iK,
          dropping: pK
        } = KK;
        const aK = iK ? 0 : wK;
        this.held ? this.watchPick(aK, pK) : (this.all += wK, this.clean += aK, null === this.trial ? (this.run = pK ? this.run + wK : 0, this.runClean = pK ? this.runClean + aK : 0) : this.trial.clean += aK)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(KK) {
        if (this.held) return;
        if ("down" === KK) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const wK = this.trialRead();
        this.trial = null, "no_gain" === KK && wK ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var KK;
        if (this.held) return;
        const wK = this.trialRead();
        if (this.trial = null, !wK) return void this.unread();
        const iK = "coarse_once" === (null === (KK = this.fU) || void 0 === KK ? void 0 : KK.sharpness);
        this.store(iK ? "coarse" : "coarse_once"), this.hooks.mark(iK ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(iK)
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
      pickSharp(KK) {
        this.store(KK ? "sharp_no_gain" : "sharp"), this.hooks.mark(KK ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(KK) {
        this.held = !0, this.settled = KK, this.hooks.hold()
      }
      store(KK) {
        this.fU = {
          target: this.target,
          at: this.now(),
          sharpness: KK
        }, this.hooks.store(this.fU)
      }
      watchPick(KK, wK) {
        var iK;
        const pK = null === (iK = this.fU) || void 0 === iK ? void 0 : iK.sharpness;
        if (!this.settled || "sharp" !== pK && "sharp_no_gain" !== pK) return;
        if (this.bad = Math.max(0, this.bad + (wK ? KK : -3 * KK)), this.bad < 60) return;
        const aK = "sharp_no_gain" === pK;
        this.store(aK ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(aK ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var Aw = iK(6901),
      Xw = iK(3295),
      Vw = iK(6725),
      rw = iK(7617),
      Qw = iK(7619);
    const Ww = QK.e.windows.windowMs,
      Uw = QK.e.target.maxFps * QK.e.target.dropShare;
    class vw {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(KK, wK, iK) {
        const pK = KK - this.lastMs;
        if (this.lastMs = KK, this.startMs < 0 || pK > 15e3) return this.startMs = wK ? KK : -1, this.drawn = 0, void(this.lowMs = 0);
        if (iK && (this.lowMs += pK), !wK) return;
        this.drawn++;
        const aK = KK - this.startMs;
        aK < Ww || ((0, Qw.b)(aK, 1e3 * this.drawn / aK < Uw, this.lowMs), this.startMs = KK, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var sw = iK(1616),
      jw = iK(857);
    const tw = "autoGraphics",
      Rw = "autoGraphicsProbe",
      Pw = 6048e5,
      uw = "startScale";

    function Yw() {
      return (0, rK.M)(aK.e.get("clientEscMenuOptions").pixelScale) * (0, rK.H)()
    }

    function qw() {
      return (0, WK.d)() || (0, tK.k)()
    }

    function gw() {
      return (0, WK.k)() && !(0, tK.k)()
    }

    function Iw() {
      const KK = Yw(),
        wK = (0, rK.s)(KK);
      if (qw()) return function(KK, wK) {
        const iK = lw(KK, wK) + 1;
        return KK.slice(iK < KK.length ? iK : 0)
      }(wK, KK);
      if (gw()) {
        const iK = lw(wK, KK);
        return wK.slice(iK, iK + 2)
      }
      return Hw() ? (0, UK.n)(wK, KK) : null === (0, WK.i)() ? wK : wK.slice(lw(wK, KK))
    }

    function Lw() {
      return qw() || gw() || (0, jK.e)()
    }

    function Hw() {
      return (0, UK.v)() && !Lw()
    }

    function hw(KK) {
      return null === (0, UK.h)() || Lw() ? null : (0, UK.d)((0, rK.s)(KK), KK)
    }
    let Nw = null,
      bw = -1;
    const Cw = new Set;

    function Dw(KK, wK) {
      Cw.has(KK) || (Cw.add(KK), (0, sw.o)(wK))
    }
    let Jw = null;

    function Mw() {
      if (null === Jw) {
        const KK = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: wK,
            weakKeepShare: iK
          } = QK.e.probe;
        if (null === KK) Jw = 0;
        else {
          const pK = Number(KK),
            aK = 1 === pK ? (0, Xw.c)() ? iK : wK : pK > .5 && pK < 1 ? pK : 0;
          0 !== pK && 0 === aK && console.warn(`?stepProbe=${KK} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Jw = aK
        }
      }
      return Jw
    }

    function Ow() {
      return Mw() > 0 ? Rw : tw
    }

    function dw() {
      const KK = RK.f.getItem(Ow());
      return "object" !== typeof KK || null === KK || "string" !== typeof KK.gpu ? null : KK
    }

    function fw(KK) {
      return {
        untilEpochMs: Date.now() + (KK.untilMs - performance.now()),
        backoffMs: KK.backoffMs,
        fps: KK.fps
      }
    }

    function ew(KK) {
      return void 0 === KK || "number" !== typeof KK.fps ? null : {
        untilMs: performance.now() + (KK.untilEpochMs - Date.now()),
        backoffMs: KK.backoffMs,
        fps: KK.fps
      }
    }
    let ow = null;

    function Fw() {
      if (null === ow) {
        const KK = new URLSearchParams(window.location.search).get("msaa");
        ow = aK.e.get("clientEscMenuOptions").antiAliasing && ("0" === KK || "1" !== KK && (!(0, VK.e)("antiAliasing") && (0, Xw.c)() || !(0, VK.e)("antiAliasing") && (0, tK.k)()))
      }
      return ow
    }

    function Zw() {
      return Fw() || (0, Aw.h)()
    }

    function xw(KK) {
      const wK = "number" === typeof KK ? Date.now() - KK : -1;
      return wK >= 0 && wK < Pw
    }
    let yw = null;

    function zw() {
      return yw ??= (0, AK.getDeviceDefaultPixelScale)(), Sw(yw)
    }

    function Sw(KK) {
      const wK = aK.e.get("clientEscMenuOptions");
      return wK.pixelSmoothing && !(0, VK.e)("pixelScale") && wK.pixelScale === KK
    }

    function mw() {
      var KK;
      const wK = null === (KK = dw()) || void 0 === KK ? void 0 : KK.steady;
      return (null === wK || void 0 === wK ? void 0 : wK.target) === Yw() && xw(wK.at) ? wK : null
    }

    function Tw() {
      return rw.c.isHeld() || Vw.c.isHeld()
    }
    let Gw = null,
      Ew = 0;

    function kw() {
      if (null === Gw || Ew !== Yw()) {
        var KK;
        Ew = Yw();
        const iK = Number(null !== (KK = new URLSearchParams(window.location.search).get(uw)) && void 0 !== KK ? KK : ""),
          pK = Iw();
        if (iK > 0 && iK <= 1) Gw = (0, rK.C)(pK, pK[0] / iK);
        else if (gw()) Gw = Math.min("coarse" === (null === (wK = mw()) || void 0 === wK ? void 0 : wK.sharpness) ? pw : iw, pK.length - 1);
        else {
          const KK = dw(),
            wK = lw(pK, Yw()),
            iK = !(0, Xw.g)() && xw(null === KK || void 0 === KK ? void 0 : KK.heldAt) && (null === KK || void 0 === KK ? void 0 : KK.heldTarget) === Yw() ? null === KK || void 0 === KK ? void 0 : KK.heldN : void 0;
          Gw = "number" === typeof iK ? Math.min(wK, (0, rK.C)(pK, iK)) : wK
        }
      }
      var wK;
      return Gw
    }

    function lw(KK, wK) {
      return (0, rK.C)(KK, (0, rK.F)(wK))
    }

    function nw(KK, wK) {
      var iK;
      const pK = wK.indexOf(null !== (iK = KK.failedUpN) && void 0 !== iK ? iK : -1);
      return pK >= 0 && xw(KK.failedUpAt) ? {
        step: pK,
        untilMs: performance.now() + QK.e.stepUp.failWaitsMs[0]
      } : null
    }
    let Bw = null;
    const Ki = new zK.c;
    let wi = !1,
      ii = "";
    const ai = new Set;

    function Ai() {
      for (const KK of ai) KK()
    }

    function Xi() {
      return wi ? null : (Li(), null === Bw ? (null !== yw || null !== (0, AK.peekGpuVendor)() ? zw() : Sw(1)) ? kw() : null : zw() ? Bw.currentStep() : null)
    }

    function Vi() {
      const KK = function(KK) {
        return sK() ? vK ? (0, UK.r)(KK) : (0, rK.F)(KK) : null
      }(Yw());
      if (null !== KK) return KK === ri() ? null : KK;
      const wK = Xi();
      if (null === wK) return null;
      const iK = Iw(),
        pK = iK[Math.min(wK, iK.length - 1)];
      return pK === ri() ? null : pK
    }

    function ri() {
      return (0, rK.u)(aK.e.get("clientEscMenuOptions").pixelScale, (0, rK.H)())
    }

    function Qi() {
      if (gw()) return Iw()[kw()];
      if (!qw()) return ri();
      const KK = Iw();
      return KK[lw(KK, Yw())]
    }

    function Wi() {
      const KK = null === Bw || sK() ? null : Vi();
      return null !== KK && KK !== Qi()
    }

    function Ui() {
      const KK = null === Bw || sK() ? null : Vi();
      return null !== KK && KK > Qi()
    }

    function vi() {
      Ai(), Ci("chosen", Ni())
    }

    function si(KK) {
      return ai.add(KK), () => {
        ai.delete(KK)
      }
    }

    function ji(KK, wK, iK) {
      var aK;
      if (null !== Bw || wi || (0, Xw.g)()) return;
      const AK = (0, ww.i)(KK, wK, iK);
      null !== AK && ((0, Xw.h)(AK.vendor), (0, tK.q)(), "" !== AK.renderer && (0, pK.y)(AK.vendor, AK.renderer)), ii = `${KK}:${(null===AK||void 0===AK?void 0:AK.renderer)||(null===AK||void 0===AK?void 0:AK.vendor)||""}`, (null === (aK = dw()) || void 0 === aK ? void 0 : aK.gpu) !== ii && (RK.f.setItem(Ow(), {
        gpu: ii
      }), Gw = null), Ii(), Hi.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var KK, wK;
          null === (KK = Nw) || void 0 === KK || KK.stop(), null === (wK = Bw) || void 0 === wK || wK.hidden()
        } catch (iK) {
          xi("hidden", iK), console.error("The quality steps stopped", iK)
        }
      }))
    }
    let ti = 0,
      Ri = !0,
      ci = !0,
      Pi = null,
      ui = "";

    function Yi() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function qi() {
      null !== Pi && null !== Bw && (Gw = null, Pi.reopens() && (Ii(Bw.refresh), Ci("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function gi(KK) {
      ci && Di(KK)
    }

    function Ii(KK) {
      var wK;
      const iK = null !== (wK = dw()) && void 0 !== wK ? wK : {
          gpu: ii
        },
        pK = Iw();
      ti = Yw();
      const aK = kw(),
        XK = gw();
      Ri = !XK && pK[0] === (0, rK.s)(ti)[0] && null === (0, WK.i)(), ci = !XK && !(0, tK.k)();
      const VK = function(KK, wK, iK) {
          const pK = KK.length - 1;
          if (!(0, AK.isMobile)()) return (0, jK.e)() ? pK : Math.max(iK, (0, rK.p)(KK, wK));
          const aK = (0, rK.C)(KK, (0, rK.F)(wK));
          return Mw() > 0 && (0, Xw.c)() ? pK : Math.min(pK, Math.max(iK, aK + QK.e.pixels.mobileRungsBelowStart))
        }(pK, ti, aK),
        vK = function(KK, wK) {
          return Hw() && (0, UK.e)((0, rK.s)(wK), wK) ? KK.length - 1 : null
        }(pK, ti);
      bw = null !== vK && void 0 !== vK ? vK : -1, Nw ??= null === (0, UK.h)() ? null : new vw;
      const sK = KK => {
        const wK = function(KK, wK) {
          let {
            why: iK,
            step: pK,
            evidence: aK
          } = KK;
          if (null === wK) return null;
          if ("down" === iK) return pK === wK ? "floor_tried" : null;
          if (void 0 === aK) return null;
          switch (iK) {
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
        }(KK, vK);
        null !== wK && Dw(wK, {
          milestone: "desktop_floor_step",
          value: wK,
          atMs: performance.now()
        })
      };
      Bw = new yK({
          changed: (KK, wK) => {
            var iK;
            null === (iK = Pi) || void 0 === iK || iK.changed(wK.why), Ai(), Ci(wK.why, bi(wK)), sK(wK)
          },
          judged: KK => {
            Ci(KK.why, bi(KK), !0), sK(KK)
          },
          slow: KK => {
            let {
              gpuBusy: wK,
              gpuTimed: iK,
              mainShare: pK
            } = KK;
            Dw("slow", {
              milestone: "desktop_floor_slow",
              value: (0, jw.Lc)(wK, iK, pK),
              atMs: performance.now()
            })
          },
          fU: () => {
            var KK;
            null === (KK = Pi) || void 0 === KK || KK.keptCoarse(), gi({
              heldN: void 0
            })
          },
          held: KK => {
            var wK;
            const iK = Iw()[KK],
              pK = {
                heldN: iK,
                heldAt: Date.now(),
                heldTarget: Yw()
              };
            (null === (wK = dw()) || void 0 === wK ? void 0 : wK.failedUpN) === iK && (pK.failedUpN = void 0), gi(pK)
          },
          upFailed: KK => {
            gi({
              failedUpN: Iw()[KK],
              failedUpAt: Date.now()
            })
          },
          noGain: KK => {
            Di({
              noGain: null === KK ? void 0 : fw(KK)
            })
          },
          window: KK => {
            var wK;
            null === (wK = Pi) || void 0 === wK || wK.window(KK)
          },
          decided: () => {
            var KK;
            null === (KK = Pi) || void 0 === KK || KK.settle()
          },
          stopped: () => {
            var KK;
            null === (KK = Pi) || void 0 === KK || KK.stopped()
          }
        }, {
          lowest: VK,
          startStep: aK,
          noGain: Ri ? ew(iK.noGain) : null,
          storesNoGain: Ri,
          upWait: XK ? null : nw(iK, pK),
          probeShare: Mw(),
          fpsCap: (0, WK.i)(),
          gpuBoundRung: vK,
          gpuBoundOnly: "floor075_gpu" === (0, UK.h)(),
          causeStep: hw(ti),
          refresh: KK
        }), Ki.reset(), Pi = null, XK && function(KK, wK) {
          Pi = new aw(mw(), Yw(), Date.now, {
            store: KK => {
              Di({
                steady: KK
              })
            },
            mark: KK => {
              Dw(KK.startsWith("steady_open_") ? "steady_open" : KK, {
                milestone: "steady_picture",
                value: KK,
                atMs: performance.now()
              })
            },
            hold: () => {
              KK.hold()
            }
          }), ui = Yi(), Pi.start(wK === iw, zw())
        }(Bw, VK),
        function(KK) {
          const wK = {
            get step() {
              return KK.currentStep()
            },
            get n() {
              var KK;
              return null !== (KK = Vi()) && void 0 !== KK ? KK : ri()
            },
            get scale() {
              var KK;
              return (0, rK.s)(Yw())[0] / (null !== (KK = Vi()) && void 0 !== KK ? KK : ri())
            },
            get msaaOff() {
              return Zw()
            },
            get probeShare() {
              return Mw()
            },
            log: KK.log,
            windows: KK.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: wK,
            configurable: !0
          })
        }(Bw), Ai()
    }

    function Li() {
      if (null !== Bw && Yw() !== ti) {
        const KK = Ni();
        Gw = null, Ii(), Ci("target", KK)
      }
    }
    const Hi = new class {
      constructor(KK, wK) {
        this.send = KK, this.read = wK, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pK = this.last;
        null !== pK && this.guarded((() => {
          const aK = this.read();
          if (iK || aK.n !== pK.n || aK.target !== pK.target) {
            const iK = "target" === KK && aK.pixelScale !== pK.pixelScale ? "chosen" : KK;
            this.send({
              fromN: pK.n,
              toN: aK.n,
              fromTarget: pK.target,
              toTarget: aK.target,
              pixelScale: aK.pixelScale,
              why: iK,
              ...wK
            })
          }
          this.last = aK
        }))
      }
      guarded(KK) {
        try {
          KK()
        } catch (wK) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", wK)
        }
      }
    }((function(KK) {
      try {
        if (!Kw.take(KK.why)) return;
        const wK = function(KK) {
            var wK;
            return {
              ...KK,
              dpr: (0, rK.l)(),
              displayScale: null !== (wK = (0, SK.d)()) && void 0 !== wK ? wK : null,
              fullscreen: BK(),
              iframe: (0, mK.g)(),
              pageMs: performance.now()
            }
          }(KK),
          pK = function(KK) {
            const {
              fromN: wK,
              toN: iK,
              why: pK,
              fullscreen: aK,
              iframe: AK
            } = KK;
            return [`pixel n ${kK(wK)} to ${kK(iK)}`, pK, lK(KK), nK(KK), "fullscreen " + (aK ? "yes" : "no"), "iframe " + (AK ? "yes" : "no")].join(", ")
          }(wK),
          aK = function(KK) {
            return {
              why: KK.why,
              fps: null === KK.fps ? "unread" : "read",
              displayScale: null === KK.displayScale ? "none" : "measured",
              fullscreen: String(KK.fullscreen),
              iframe: String(KK.iframe)
            }
          }(wK),
          AK = function(KK) {
            const wK = {
              fromN: KK.fromN,
              toN: KK.toN,
              fromTarget: KK.fromTarget,
              toTarget: KK.toTarget,
              pixelScale: KK.pixelScale,
              dpr: KK.dpr,
              pageMinutes: Math.round(KK.pageMs / 6e4 * 100) / 100
            };
            null !== KK.fps && (wK.fps = KK.fps), null !== KK.targetFps && (wK.targetFps = KK.targetFps), null !== KK.displayScale && (wK.displayScale = KK.displayScale);
            const iK = KK.evidence;
            return void 0 !== iK && (null !== iK.gain && (wK.trialGain = iK.gain), wK.heldFrames = iK.heldFrames, wK.gpuTimed = iK.gpuTimed, null !== iK.mainShare && (wK.mainShare = iK.mainShare), null !== iK.afterGain && (wK.afterGain = iK.afterGain), null !== iK.gpuBusy && (wK.gpuBusy = iK.gpuBusy)), wK
          }(wK);
        Promise.all([iK.e(106), iK.e(122), iK.e(308), iK.e(152), iK.e(172), iK.e(306)]).then((() => iK(42292))).then((KK => {
          let {
            reportPixelNChange: iK
          } = KK;
          iK(wK.why, pK, aK, AK)
        })).catch((KK => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", KK)
        }))
      } catch (wK) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", wK)
      }
    }), (() => {
      var KK;
      const wK = (0, rK.M)(aK.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (KK = Vi()) && void 0 !== KK ? KK : ri(),
        target: Yw(),
        pixelScale: wK,
        auto: zw()
      }
    }));

    function Ni() {
      var KK, wK, iK, pK, aK;
      return {
        fps: null !== (KK = null === (wK = Bw) || void 0 === wK || null === (iK = wK.windows.at(-1)) || void 0 === iK ? void 0 : iK.fps) && void 0 !== KK ? KK : null,
        targetFps: null !== (pK = null === (aK = Bw) || void 0 === aK ? void 0 : aK.lastTarget()) && void 0 !== pK ? pK : null
      }
    }

    function bi(KK) {
      const wK = {
        fps: "left" === KK.why ? null : KK.fps,
        targetFps: KK.targetFps
      };
      return void 0 !== KK.evidence && (wK.evidence = KK.evidence), wK
    }

    function Ci(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Bw && Yw() !== ti || Hi.note(KK, wK, iK)
    }

    function Di(KK) {
      RK.f.setItem(Ow(), {
        ...dw(),
        ...KK,
        gpu: ii
      })
    }
    let Ji = 0,
      Mi = 0,
      Oi = 0,
      di = !1;

    function fi() {
      Ji++
    }

    function ei(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Li(), null === Bw) return;
      KK - Oi >= 1e3 && (di = Ji - Mi > QK.e.sceneChange.meshesPerSecond, Mi = Ji, Oi = KK);
      const aK = zw(),
        AK = Hi.lastAuto();
      var VK;
      if (null !== AK && aK !== AK && Ci("chosen", Ni()), Tw() || sK()) return null === (VK = Nw) || void 0 === VK || VK.stop(), void Bw.paused(KK);
      const rK = iK && !document.hidden;
      null !== Nw && (rK ? Nw.frame(KK, wK, aK && Bw.currentStep() === bw) : Nw.stop()), Bw.frame(KK, wK, rK && aK, di || pK > 0 || (0, XK.s)())
    }

    function oi() {
      var KK, wK;
      return null !== (KK = null === (wK = Bw) || void 0 === wK ? void 0 : wK.wantsCause()) && void 0 !== KK && KK
    }

    function Fi(KK, wK) {
      var iK;
      KK >= 0 && (null === (iK = Bw) || void 0 === iK || iK.mainWork(KK, wK))
    }

    function Zi(KK, wK) {
      Ki.read(KK, wK) && null !== Bw && Bw.gpuFrames(Ki.timed, Ki.us)
    }

    function xi(KK, wK) {
      if (wi) return;
      wi = !0;
      const pK = Ni();
      null !== Bw && (Bw = null, Pi = null, Ri && Di({
        noGain: void 0
      }));
      try {
        Ai()
      } catch (aK) {
        console.error("The quality steps' resize to the player's n failed", aK)
      }
      Ci("stopped", pK), Promise.all([iK.e(106), iK.e(122), iK.e(308), iK.e(152), iK.e(172), iK.e(306)]).then((() => iK(42292))).then((iK => {
        let {
          reportQualityStepsThrew: pK
        } = iK;
        pK(KK, wK)
      })).catch((KK => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", KK)
      }))
    }

    function yi() {
      var KK;
      null === (KK = Bw) || void 0 === KK || KK.resized(performance.now()), null === Pi || null === Bw || Tw() || Yi() === ui || (ui = Yi(), Bw.hidden(), Pi.disturbed())
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);