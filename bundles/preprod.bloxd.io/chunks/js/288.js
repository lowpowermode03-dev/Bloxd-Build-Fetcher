export const id = 288;
export const ids = [288];
export const modules = {
  39722: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      e: () => sZ,
      g: () => aZ
    });
    const aZ = 64,
      sZ = 1e6;
    class GZ {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(ZZ, fZ) {
        const QZ = ZZ - this.timedTotal >>> 0,
          GZ = fZ - this.usTotal >>> 0,
          pZ = this.primed;
        return this.timedTotal = ZZ, this.usTotal = fZ, this.primed = !0, !(!pZ || QZ > aZ || GZ > QZ * sZ) && (this.timed = QZ, this.us = GZ, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39718: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => Ef,
      g: () => sQ,
      k: () => AQ,
      m: () => bQ,
      q: () => SQ,
      r: () => WQ,
      s: () => cQ,
      u: () => eQ,
      v: () => Bf,
      z: () => QQ,
      A: () => aQ,
      E: () => pQ,
      F: () => LQ,
      H: () => GQ
    });
    var aZ = QZ(965),
      sZ = QZ(20),
      GZ = QZ(116),
      pZ = QZ(2126),
      yZ = QZ(7401),
      rZ = QZ(6416),
      NZ = QZ(6424),
      gZ = QZ(6397),
      IZ = QZ(6410);
    new Map, new Set;
    QZ(7022);
    let CZ = null;

    function KZ() {
      return null !== CZ && !(0, GZ.isMobile)()
    }
    var vZ = QZ(6433),
      uZ = QZ(6437),
      qZ = QZ(34);
    class zZ {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(ZZ, fZ, QZ) {
        this.windows += fZ, this.fpsSum += ZZ * fZ, this.minFps = Math.min(this.minFps, ZZ), this.masked ||= QZ.masked, QZ.masked || (this.clean += fZ, this.cleanFpsSum += ZZ * fZ, this.cleanMinFps = Math.min(this.cleanMinFps, ZZ)), this.held += QZ.held, this.mainMs += QZ.mainMs, this.mainSpanMs += QZ.mainSpanMs, QZ.masked || (this.gpuTimed += QZ.gpuTimed, this.gpuUs += QZ.gpuUs, this.cleanMainMs += QZ.mainMs, this.cleanMainSpanMs += QZ.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(ZZ) {
        return this.gpuTimed >= NZ.c.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * ZZ * 100) / 100 : null
      }
      cause(ZZ) {
        const [fZ, QZ] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(ZZ),
          gpuTimed: this.gpuTimed,
          mainShare: QZ > 0 ? Math.round(100 * Math.min(1, fZ / QZ)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: hZ,
      target: oZ,
      stepDown: nZ,
      stepUp: JZ,
      noGain: cZ,
      probe: bZ,
      gpuBoundStep: AZ
    } = NZ.c, WZ = 1e3 / 60 * 1.08, SZ = 1e3 / 55, LZ = 1e3 / 45, eZ = 1e3 / 30 * .92, MZ = 1e3 / 30 * 1.08;
    class XZ {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ZZ, fZ) {
        const QZ = ZZ - this.lastMs;
        this.lastMs = ZZ;
        const aZ = function(ZZ) {
          if (ZZ <= 0 || ZZ > 100) return -1;
          if (ZZ <= WZ) return 0;
          if (ZZ >= SZ && ZZ <= LZ) return 1;
          return ZZ >= eZ && ZZ <= MZ ? 2 : -1
        }(QZ);
        0 === aZ && 2 === this.runBand && fZ && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), aZ !== this.runBand && (this.runBand = aZ, this.runLength = 0), aZ < 0 || ++this.runLength < 3 || (0 === aZ ? this.votes60++ : 1 === aZ ? (this.votesMid++, this.sumMidMs += QZ) : (this.votes30++, fZ && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function dZ(ZZ, fZ, QZ) {
      const {
        fast: aZ,
        masked: sZ,
        longFrame: GZ,
        paced: pZ
      } = ZZ;
      return !GZ && (aZ && !pZ || fZ) ? sZ && !QZ ? "hold" : "rise" : sZ ? ZZ.dropping ? "break" : "hold" : (GZ ? aZ || fZ : aZ && !QZ) ? "hold" : "break"
    }
    const EZ = hZ.windowMs,
      tZ = hZ.settleMs,
      iZ = hZ.graceMs,
      HZ = hZ.minIntervals,
      PZ = 1e3 * HZ / EZ,
      UZ = Math.floor(1e4 / EZ),
      kZ = cZ.backoffMs,
      VZ = cZ.maxMs;

    function DZ(ZZ, fZ) {
      return fZ > 0 ? Math.round(ZZ / fZ * 1e3) / 1e3 : 0
    }
    class YZ {
      constructor(ZZ, fZ) {
        let {
          lowest: QZ,
          startStep: aZ = 0,
          noGain: sZ = null,
          storesNoGain: GZ = !0,
          upWait: pZ = null,
          probeShare: yZ = 0,
          fpsCap: rZ = null,
          gpuBoundRung: NZ = null,
          gpuBoundOnly: gZ = !1,
          causeStep: IZ = null
        } = fZ;
        this.hooks = ZZ, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new zZ, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(bZ.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new XZ, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new zZ, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.gpuBoundRung = null !== NZ && void 0 !== NZ ? NZ : -1, this.gpuBoundOnly = gZ, this.causeStep = null !== IZ && void 0 !== IZ ? IZ : -1, this.maxFps = Math.min(oZ.maxFps, null !== rZ && void 0 !== rZ ? rZ : oZ.maxFps), this.lastTargetFps = this.maxFps, this.lowest = QZ, this.probeShare = yZ, this.step = Math.min(aZ, QZ), this.storesNoGain = GZ, this.noGain = GZ ? sZ : null, this.climbing = this.step > 0;
        const CZ = QZ + 1;
        this.downUntilMs = new Array(CZ).fill(0), this.downBackoffMs = new Array(CZ).fill(0), this.noGainFps = new Array(CZ).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(CZ).fill(0), this.lenientUpFps = new Array(CZ).fill(0), this.lenientUpAtMs = new Array(CZ).fill(0), this.upFailures = new Array(CZ).fill(0), this.upUntilMs = new Array(CZ).fill(0), this.probeFailures = new Array(CZ).fill(0), this.probeUntilMs = new Array(CZ).fill(0), null !== pZ && pZ.step >= 0 && pZ.step < CZ && (this.upUntilMs[pZ.step] = pZ.untilMs)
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
      gpuFrames(ZZ, fZ) {
        this.windowGpuTimed += ZZ, this.windowGpuUs += fZ
      }
      mainWork(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (fZ ? this.ownMainMs += ZZ : this.pendingMainMs += ZZ)
      }
      frame(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(ZZ, QZ && !aZ), !QZ) return void this.leave(ZZ);
        const sZ = ZZ - this.lastFrameMs,
          GZ = this.resizeStall(ZZ);
        if (sZ > 2e3 && !GZ && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ZZ, this.quietUntilMs = Math.max(this.quietUntilMs, ZZ + iZ), this.graceUntilMs = ZZ + iZ, this.windowStartMs = -1, void(this.slowStartMs = -1);
        sZ > 500 && (this.hitch(ZZ), GZ && (this.slowStartMs = -1)), this.lastFrameMs = ZZ, ZZ >= this.quietUntilMs && this.countWindow(ZZ, fZ, aZ) || fZ && ZZ >= this.graceUntilMs && this.countSlow(ZZ, aZ)
      }
      countWindow(ZZ, fZ, QZ) {
        if (this.windowStartMs < 0) return !!fZ && (this.windowStartMs = ZZ, this.lastDrawnMs = ZZ, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = QZ, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= QZ, !fZ) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ZZ - this.lastDrawnMs), this.lastDrawnMs = ZZ;
        const aZ = ZZ - this.windowStartMs;
        if (aZ < EZ) return !1;
        const sZ = this.windowIntervals,
          GZ = 1e3 * sZ / aZ,
          pZ = this.windowHeld,
          yZ = this.windowMaxIntervalMs,
          rZ = this.windowMasked;
        if (this.windowStartMs = -1, sZ < HZ) return !1;
        this.slowStartMs = -1;
        const NZ = this.targetFps();
        return this.decide(GZ, 1, {
          fast: GZ >= NZ * oZ.cleanShare,
          dropping: GZ < NZ * oZ.dropShare,
          masked: rZ,
          longFrame: yZ > oZ.cleanMaxIntervalMs,
          paced: pZ > oZ.maxHeldFrames && GZ < .999 * NZ,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: pZ,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? aZ : 0
        }, ZZ), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ZZ, fZ) {
        if (this.slowStartMs < 0) return this.slowStartMs = ZZ, this.slowIntervals = 0, this.slowMasked = fZ, void(this.slowMainMs = 0);
        this.slowMasked ||= fZ, this.slowIntervals++;
        const QZ = ZZ - this.slowStartMs;
        if (QZ < 1e4) return;
        const aZ = 1e3 * this.slowIntervals / QZ,
          sZ = this.slowMasked,
          GZ = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(ZZ, fZ), aZ < PZ && (this.windowStartMs = -1, this.decide(aZ, UZ, {
          fast: !1,
          dropping: !0,
          masked: sZ,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: GZ,
          mainSpanMs: this.wantsCause() ? QZ : 0
        }, ZZ))
      }
      resizeStall(ZZ) {
        return this.lastFrameMs - this.resizedMs <= tZ && ZZ - this.lastFrameMs <= 15e3
      }
      paused(ZZ) {
        this.refresh.frame(ZZ, !1), ZZ - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ZZ + iZ), this.graceUntilMs = ZZ + iZ), this.lastFrameMs = ZZ, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(ZZ)
      }
      resized(ZZ) {
        this.resizedMs = ZZ, this.hitch(ZZ)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(ZZ) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(ZZ))
      }
      hitch(ZZ) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ZZ + tZ)
      }
      left(ZZ) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const fZ = this.phase;
        "watch" !== fZ.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === fZ.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, ZZ + kZ)), "down" !== fZ.kind && "confirm" !== fZ.kind || this.unjudgedDown(fZ.from, ZZ), this.setStep(fZ.from, 0, ZZ, "left"), "up" === fZ.kind && (this.climbed = fZ.fromClimbed))
      }
      unjudgedDown(ZZ, fZ) {
        this.downUntilMs[ZZ] = fZ + kZ, this.noGainFps[ZZ] = 0, 0 === ZZ && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, fZ + kZ)
        })
      }
      decide(ZZ, fZ, QZ, aZ) {
        const {
          dropping: sZ,
          masked: GZ
        } = QZ;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: aZ,
          step: this.step,
          fps: Math.round(10 * ZZ) / 10,
          windows: fZ,
          masked: GZ,
          dropping: sZ
        });
        const pZ = this.phase;
        switch (pZ.kind) {
          case "watch": {
            GZ || 1 !== fZ || (this.baseFps[this.baseNext] = ZZ, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const pZ = !sZ && this.keptAfterDip(this.step) && ZZ >= this.keptFps[this.step] * JZ.recoverGain;
            return void this.watch(ZZ, fZ, dZ(QZ, pZ, !1), QZ, aZ)
          }
          case "down": {
            const sZ = pZ.judged;
            if (sZ.add(ZZ, fZ, QZ), sZ.windows < nZ.judgeWindows) return;
            const GZ = sZ.fps(),
              yZ = Math.min(sZ.slowestFps(), pZ.fromFps * nZ.keepGain);
            return void(pZ.gpuBound ? this.judgeRung(pZ, GZ, yZ, aZ) : GZ >= pZ.fromFps * nZ.keepGain ? this.keepDown(pZ.from, pZ.fromFps, GZ, yZ, aZ) : this.noGainFrom(pZ, GZ, aZ))
          }
          case "confirm": {
            if (!this.judgingRungTrial(pZ, ZZ, fZ, QZ, AZ.confirmWindows, aZ)) return;
            const sZ = pZ.judged.fps(),
              GZ = {
                ...pZ.evidence,
                afterGain: DZ(pZ.rungFps, sZ)
              };
            return void(this.gpuBoundBarMet(pZ.rungFps, sZ) ? (this.setStep(pZ.from + 1, pZ.rungFps, aZ, "down_kept", GZ), this.keepDown(pZ.from, pZ.fromFps, pZ.rungFps, pZ.markFps, aZ, !1)) : this.noGainFrom(pZ, this.rungNoGainFps(pZ.rungFps, pZ.fromFps), aZ, GZ, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(pZ, ZZ, fZ, QZ, AZ.releaseTrialWindows, aZ)) return;
            const sZ = pZ.judged.fps(),
              GZ = {
                gain: DZ(sZ, pZ.rungFps),
                afterGain: null,
                ...pZ.cause
              };
            if (sZ >= pZ.rungFps * AZ.releaseShare) this.keptFps[pZ.from] = 0, this.noGainFrom({
              from: pZ.from - 1,
              fromFps: sZ,
              early: !1
            }, pZ.rungFps, aZ, GZ, "released");
            else {
              const ZZ = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === ZZ ? kZ : Math.min(2 * ZZ, VZ), this.recheckUntilMs = aZ + this.recheckBackoffMs, this.watchAt(pZ.from), this.setStep(pZ.from, sZ, aZ, "recheck_kept", GZ)
            }
            return
          }
          case "up": {
            const fZ = this.keptAfterDip(pZ.from),
              yZ = dZ(QZ, fZ && !sZ, !0);
            if ("hold" === yZ && (pZ.maskedHolds += GZ ? 1 : 0, ++pZ.holds <= JZ.trialHoldWindows)) return;
            if ("rise" !== yZ) return GZ || "hold" === yZ && pZ.maskedHolds > 0 ? this.spoilTrial(pZ, ZZ, aZ) : this.failTrialOf(pZ, ZZ, aZ), void(this.climbed = pZ.fromClimbed);
            if (pZ.fpsSum += ZZ, GZ || (pZ.cleanJudged++, pZ.cleanFpsSum += ZZ), ++pZ.judged >= JZ.trialWindows) {
              const QZ = pZ.cleanJudged > 0,
                sZ = QZ ? pZ.cleanFpsSum / pZ.cleanJudged : pZ.fpsSum / pZ.judged;
              if (fZ && !this.probeBarMet(sZ, pZ.baseFps)) return QZ ? this.failTrialOf(pZ, ZZ, aZ) : this.spoilTrial(pZ, ZZ, aZ), void(this.climbed = pZ.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: pZ.from,
                heldWindows: 0,
                below: pZ.fromClimbed
              }, this.lenientUpFps[this.step] = fZ ? pZ.fpsSum / pZ.judged : 0, this.lenientUpAtMs[this.step] = aZ, this.record(aZ, ZZ, "up_kept")
            }
            return
          }
        }
      }
      watch(ZZ, fZ, QZ, aZ, sZ) {
        const {
          dropping: GZ,
          masked: pZ
        } = aZ, yZ = this.climbed;
        if (null !== yZ && !GZ && !pZ && ++yZ.heldWindows >= JZ.heldWindows && (this.climbed = null, this.record(sZ, ZZ, "held"), this.hooks.held(this.step)), GZ ? this.dropRun.add(ZZ, fZ, aZ) : this.dropRun.reset(), "hold" !== QZ && (this.cleanRun = "rise" === QZ ? this.cleanRun + 1 : 0), GZ ? this.probeQuiet = 0 : pZ || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(ZZ, fZ, aZ, sZ)) return;
        const rZ = null !== this.climbed ? JZ : nZ,
          NZ = this.dropRun;
        if (NZ.windows >= (NZ.masked ? rZ.maskedWindows : rZ.dropWindows)) {
          const fZ = NZ.fps(),
            QZ = NZ.clean >= nZ.dropWindows && fZ < this.noGainFps[this.step] * cZ.heavierShare,
            aZ = NZ.cause(fZ);
          this.dropRun.reset();
          const GZ = this.climbed;
          if (this.step !== this.causeStep || null !== GZ || this.slowReported || (this.slowReported = !0, this.hooks.slow(aZ)), null !== GZ) this.failUp(this.step, GZ.from, ZZ, sZ), this.climbed = GZ.below;
          else if (this.step < this.lowest && (QZ || this.waitOver(sZ))) {
            const ZZ = this.step + 1 === this.gpuBoundRung,
              QZ = ZZ ? this.rungBlock(aZ) : null;
            var gZ;
            if (null !== QZ) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], sZ + AZ.cpuBoundWaitMs), void((null === (gZ = this.log.at(-1)) || void 0 === gZ ? void 0 : gZ.why) !== QZ && this.setStep(this.step, fZ, sZ, QZ, {
              gain: null,
              afterGain: null,
              ...aZ
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: fZ,
              early: !this.waitOver(sZ),
              judged: new zZ,
              gpuBound: ZZ,
              cause: aZ
            }, this.setStep(this.step + 1, fZ, sZ, "down")
          }
          return
        }
        const IZ = this.step - 1;
        IZ < 0 || sZ < this.upUntilMs[IZ] || (this.cleanRun >= (this.climbing ? JZ.climbWindows : JZ.cleanWindows) ? this.tryUp(ZZ, sZ, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= bZ.windows && this.baseCount > 0 && sZ >= this.probeUntilMs[IZ] && this.tryUp(ZZ, sZ, "probe"))
      }
      rungBlock(ZZ) {
        let {
          mainShare: fZ,
          gpuBusy: QZ
        } = ZZ;
        return null !== fZ && fZ >= AZ.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === QZ ? "gpu_unread" : QZ < AZ.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(ZZ, fZ, QZ) {
        const aZ = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: aZ,
          probe: "probe" === QZ,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ZZ, fZ, QZ)
      }
      judgeRung(ZZ, fZ, QZ, aZ) {
        const sZ = {
          gain: DZ(fZ, ZZ.fromFps),
          afterGain: null,
          ...ZZ.cause
        };
        if (!this.gpuBoundBarMet(fZ, ZZ.fromFps)) return void this.noGainFrom(ZZ, this.rungNoGainFps(fZ, ZZ.fromFps), aZ, sZ);
        const {
          from: GZ,
          fromFps: pZ,
          early: yZ
        } = ZZ;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: GZ,
          fromFps: pZ,
          early: yZ,
          rungFps: fZ,
          markFps: QZ,
          evidence: sZ,
          judged: new zZ
        }, this.setStep(GZ, fZ, aZ, "confirm", sZ)
      }
      rungNoGainFps(ZZ, fZ) {
        return Math.min(ZZ, fZ * nZ.keepGain)
      }
      judgingRungTrial(ZZ, fZ, QZ, aZ, sZ, GZ) {
        return QZ === UZ ? (this.spoilRungTrial(ZZ, fZ, GZ), !1) : (ZZ.judged.add(fZ, QZ, aZ), !(ZZ.judged.windows < sZ) && (0 !== ZZ.judged.clean || (this.spoilRungTrial(ZZ, fZ, GZ), !1)))
      }
      spoilRungTrial(ZZ, fZ, QZ) {
        "confirm" === ZZ.kind ? this.unjudgedDown(ZZ.from, QZ) : this.recheckUntilMs = Math.max(this.recheckUntilMs, QZ + kZ), this.watchAt(ZZ.from), this.setStep(ZZ.from, fZ, QZ, "spoiled")
      }
      gpuBoundBarMet(ZZ, fZ) {
        const {
          keepGain: QZ,
          cleanShare: aZ,
          cleanKeepGain: sZ
        } = AZ;
        return ZZ >= fZ * QZ || ZZ >= this.lastTargetFps * aZ && ZZ >= fZ * sZ
      }
      recheckWhenSlow(ZZ, fZ, QZ, aZ) {
        const sZ = this.rungSlow;
        if (!QZ.dropping) return sZ.reset(), !1;
        if (sZ.add(ZZ, fZ, QZ), sZ.windows < AZ.releaseDropWindows || aZ < this.recheckUntilMs) return !1;
        const GZ = sZ.fps(),
          pZ = this.step;
        return this.watchAt(pZ), this.phase = {
          kind: "recheck",
          from: pZ,
          rungFps: GZ,
          cause: sZ.cause(GZ),
          judged: new zZ
        }, this.setStep(pZ - 1, GZ, aZ, "recheck"), !0
      }
      probeBarMet(ZZ, fZ) {
        return 0 === this.probeShare || 0 === fZ || ZZ >= Math.min(fZ, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ZZ = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ZZ, fZ) => ZZ - fZ)),
          fZ = ZZ.length >> 1;
        return 0 === ZZ.length ? 0 : ZZ.length % 2 === 1 ? ZZ[fZ] : (ZZ[fZ - 1] + ZZ[fZ]) / 2
      }
      waitOver(ZZ) {
        return !(0 === this.step && null !== this.noGain && ZZ < this.noGain.untilMs) && ZZ >= this.downUntilMs[this.step]
      }
      keptAfterDip(ZZ) {
        return this.keptFps[ZZ] > 0
      }
      keepDown(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = aZ;
        const pZ = this.lenientUpFps[ZZ];
        pZ > 0 && sZ - this.lenientUpAtMs[ZZ] < JZ.lenientFailMs && fZ * JZ.recoverGain >= pZ && this.failTrial(ZZ, sZ), this.downBackoffMs[ZZ] = 0, this.noGainFps[ZZ] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), GZ && this.record(sZ, QZ, "down_kept"), 0 === ZZ && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.ZC(this.step)
      }
      noGainFrom(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        let {
          from: pZ,
          fromFps: yZ,
          early: rZ
        } = ZZ, NZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const gZ = 0 === pZ && this.storesNoGain,
          IZ = gZ ? null !== (sZ = null === (GZ = this.noGain) || void 0 === GZ ? void 0 : GZ.backoffMs) && void 0 !== sZ ? sZ : 0 : this.downBackoffMs[pZ],
          CZ = 0 === IZ ? kZ : rZ ? IZ : Math.min(2 * IZ, VZ),
          KZ = Math.max(yZ, fZ);
        this.downBackoffMs[pZ] = CZ, this.downUntilMs[pZ] = QZ + CZ, this.noGainFps[pZ] = KZ, gZ && (this.noGain = {
          untilMs: QZ + CZ,
          backoffMs: CZ,
          fps: KZ
        }, this.hooks.noGain(this.noGain)), this.watchAt(pZ), this.setStep(pZ, fZ, QZ, NZ, aZ)
      }
      spoilTrial(ZZ, fZ, QZ) {
        ZZ.probe && (this.probeUntilMs[this.step] = QZ + JZ.failWaitsMs[0]), this.watchAt(ZZ.from), this.setStep(ZZ.from, fZ, QZ, "spoiled")
      }
      failTrialOf(ZZ, fZ, QZ) {
        if (!ZZ.probe) return void this.failUp(this.step, ZZ.from, fZ, QZ);
        const aZ = JZ.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = QZ + aZ[Math.min(++this.probeFailures[this.step], aZ.length) - 1], this.watchAt(ZZ.from), this.setStep(ZZ.from, fZ, QZ, "up_failed")
      }
      failUp(ZZ, fZ, QZ, aZ) {
        this.failTrial(ZZ, aZ), this.watchAt(fZ), this.setStep(fZ, QZ, aZ, "up_failed")
      }
      failTrial(ZZ, fZ) {
        this.climbing = !1, this.lenientUpFps[ZZ] = 0;
        const QZ = JZ.failWaitsMs;
        this.upUntilMs[ZZ] = fZ + QZ[Math.min(++this.upFailures[ZZ], QZ.length) - 1], this.hooks.upFailed(ZZ)
      }
      watchAt(ZZ) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ZZ === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = ZZ !== this.step;
        GZ && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = ZZ, this.record(QZ, fZ, aZ, sZ), GZ ? (this.slowStartMs = -1, this.resized(QZ), this.hooks.changed(ZZ, this.log[this.log.length - 1])) : void 0 !== sZ && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(ZZ, fZ, QZ, aZ) {
        64 === this.log.length && this.log.shift();
        const sZ = {
          atMs: ZZ,
          step: this.step,
          fps: Math.round(10 * fZ) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: QZ
        };
        void 0 !== aZ && (sZ.evidence = aZ), this.log.push(sZ)
      }
    }
    var OZ = QZ(39722),
      FZ = QZ(979),
      TZ = QZ(859);
    const RZ = ["target", "chosen", "stopped"],
      mZ = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const lZ = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function xZ(ZZ) {
      var fZ;
      const QZ = Math.floor(ZZ + 1e-6),
        aZ = null !== (fZ = lZ[QZ]) && void 0 !== fZ ? fZ : "many";
      return ZZ - QZ < .001 ? aZ : `${aZ} plus`
    }

    function wZ(ZZ) {
      let {
        fps: fZ,
        targetFps: QZ
      } = ZZ;
      if (null === fZ || null === QZ || QZ <= 0) return "fps unread";
      const {
        cleanShare: aZ,
        dropShare: sZ
      } = NZ.c.target;
      return fZ >= QZ * aZ ? "fps at target" : fZ < QZ * sZ ? "fps dropping" : "fps near target"
    }

    function jZ(ZZ) {
      let {
        dpr: fZ,
        displayScale: QZ
      } = ZZ;
      return null === QZ ? "display scale none" : Math.abs(fZ - QZ) < .001 ? "display scale same" : "display scale zoomed"
    }

    function BZ() {
      var ZZ, fZ;
      if ("undefined" === typeof document) return !1;
      const QZ = document;
      return null !== (null !== (ZZ = null !== (fZ = QZ.fullscreenElement) && void 0 !== fZ ? fZ : QZ.webkitFullscreenElement) && void 0 !== ZZ ? ZZ : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const Zf = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(ZZ) {
        const fZ = !RZ.includes(ZZ) && !mZ.includes(ZZ);
        return !(this.sent.has(ZZ) || fZ && this.governorSent >= 3) && (this.sent.add(ZZ), fZ && this.governorSent++, !0)
      }
    };
    var ff = QZ(39726),
      Qf = QZ(3174),
      af = QZ(6503),
      sf = QZ(7369),
      Gf = QZ(7373);
    const pf = NZ.c.windows.windowMs,
      yf = NZ.c.target.maxFps * NZ.c.target.dropShare;
    class rf {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(ZZ, fZ, QZ) {
        const aZ = ZZ - this.lastMs;
        if (this.lastMs = ZZ, this.startMs < 0 || aZ > 15e3) return this.startMs = fZ ? ZZ : -1, this.drawn = 0, void(this.lowMs = 0);
        if (QZ && (this.lowMs += aZ), !fZ) return;
        this.drawn++;
        const sZ = ZZ - this.startMs;
        sZ < pf || ((0, Gf.b)(sZ, 1e3 * this.drawn / sZ < yf, this.lowMs), this.startMs = ZZ, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var Nf = QZ(1614),
      gf = QZ(904);
    const If = "autoGraphics",
      Cf = "autoGraphicsProbe",
      Kf = 6048e5,
      vf = "startScale";

    function uf() {
      return (0, rZ.L)(sZ.e.get("clientEscMenuOptions").pixelScale) * (0, rZ.H)()
    }

    function qf() {
      return (0, gZ.c)() || (0, uZ.h)()
    }

    function zf() {
      const ZZ = uf(),
        fZ = (0, rZ.r)(ZZ);
      return qf() ? function(ZZ, fZ) {
        const QZ = Yf(ZZ, fZ) + 1;
        return ZZ.slice(QZ < ZZ.length ? QZ : 0)
      }(fZ, ZZ) : hf() ? (0, IZ.k)(fZ, ZZ) : null === (0, gZ.h)() ? fZ : fZ.slice(Yf(fZ, ZZ))
    }

    function hf() {
      return !qf() && (0, IZ.r)() && !(0, vZ.i)()
    }

    function of(ZZ) {
      return null === (0, IZ.f)() || qf() || (0, vZ.i)() ? null : (0, IZ.b)((0, rZ.r)(ZZ), ZZ)
    }
    let nf = null,
      Jf = -1;
    const bf = new Set;

    function Af(ZZ, fZ) {
      bf.has(ZZ) || (bf.add(ZZ), (0, Nf.m)(fZ))
    }
    let Wf = null;

    function Sf() {
      if (null === Wf) {
        const ZZ = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: fZ,
            weakKeepShare: QZ
          } = NZ.c.probe;
        if (null === ZZ) Wf = 0;
        else {
          const aZ = Number(ZZ),
            sZ = 1 === aZ ? (0, Qf.f)() ? QZ : fZ : aZ > .5 && aZ < 1 ? aZ : 0;
          0 !== aZ && 0 === sZ && console.warn(`?stepProbe=${ZZ} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Wf = sZ
        }
      }
      return Wf
    }

    function Lf() {
      return Sf() > 0 ? Cf : If
    }

    function ef() {
      const ZZ = qZ.j.getItem(Lf());
      return "object" !== typeof ZZ || null === ZZ || "string" !== typeof ZZ.gpu ? null : ZZ
    }

    function Mf(ZZ) {
      return {
        untilEpochMs: Date.now() + (ZZ.untilMs - performance.now()),
        backoffMs: ZZ.backoffMs,
        fps: ZZ.fps
      }
    }

    function Xf(ZZ) {
      return void 0 === ZZ || "number" !== typeof ZZ.fps ? null : {
        untilMs: performance.now() + (ZZ.untilEpochMs - Date.now()),
        backoffMs: ZZ.backoffMs,
        fps: ZZ.fps
      }
    }
    let df = null;

    function Ef() {
      if (null === df) {
        const ZZ = new URLSearchParams(window.location.search).get("msaa");
        df = sZ.e.get("clientEscMenuOptions").antiAliasing && ("0" === ZZ || "1" !== ZZ && (!(0, yZ.f)("antiAliasing") && (0, Qf.f)() || !(0, yZ.f)("antiAliasing") && (0, uZ.h)()))
      }
      return df
    }

    function tf(ZZ) {
      const fZ = "number" === typeof ZZ ? Date.now() - ZZ : -1;
      return fZ >= 0 && fZ < Kf
    }
    let Hf = null;

    function Pf() {
      return Hf ??= (0, GZ.getDeviceDefaultPixelScale)(), Uf(Hf)
    }

    function Uf(ZZ) {
      const fZ = sZ.e.get("clientEscMenuOptions");
      return fZ.pixelSmoothing && !(0, yZ.f)("pixelScale") && fZ.pixelScale === ZZ
    }
    let kf = null,
      Vf = 0;

    function Df() {
      if (null === kf || Vf !== uf()) {
        var ZZ;
        Vf = uf();
        const fZ = Number(null !== (ZZ = new URLSearchParams(window.location.search).get(vf)) && void 0 !== ZZ ? ZZ : ""),
          QZ = zf();
        if (fZ > 0 && fZ <= 1) kf = (0, rZ.D)(QZ, QZ[0] / fZ);
        else {
          const ZZ = ef(),
            fZ = Yf(QZ, uf()),
            aZ = !(0, Qf.o)() && tf(null === ZZ || void 0 === ZZ ? void 0 : ZZ.heldAt) && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.heldTarget) === uf() ? null === ZZ || void 0 === ZZ ? void 0 : ZZ.heldN : void 0;
          kf = "number" === typeof aZ ? Math.min(fZ, (0, rZ.D)(QZ, aZ)) : fZ
        }
      }
      return kf
    }

    function Yf(ZZ, fZ) {
      return (0, rZ.D)(ZZ, (0, rZ.G)(fZ))
    }

    function Of(ZZ, fZ, QZ) {
      const aZ = ZZ.length - 1;
      if (!(0, GZ.isMobile)()) return (0, vZ.i)() ? aZ : Math.max(QZ, (0, rZ.m)(ZZ, fZ));
      const sZ = (0, rZ.D)(ZZ, (0, rZ.G)(fZ));
      return Sf() > 0 && (0, Qf.f)() ? aZ : Math.min(aZ, Math.max(QZ, sZ + NZ.c.pixels.mobileRungsBelowStart))
    }

    function Ff(ZZ, fZ) {
      var QZ;
      const aZ = fZ.indexOf(null !== (QZ = ZZ.failedUpN) && void 0 !== QZ ? QZ : -1);
      return aZ >= 0 && tf(ZZ.failedUpAt) ? {
        step: aZ,
        untilMs: performance.now() + NZ.c.stepUp.failWaitsMs[0]
      } : null
    }
    let Tf = null;
    const Rf = new OZ.b;
    let mf = !1,
      lf = "";
    const xf = new Set;

    function wf() {
      for (const ZZ of xf) ZZ()
    }

    function jf() {
      return mf ? null : (CQ(), null === Tf ? (null !== Hf || null !== (0, GZ.peekGpuVendor)() ? Pf() : Uf(1)) ? Df() : null : Pf() ? Tf.currentStep() : null)
    }

    function Bf() {
      const ZZ = function(ZZ) {
        return KZ() ? CZ ? (0, IZ.n)(ZZ) : (0, rZ.G)(ZZ) : null
      }(uf());
      if (null !== ZZ) return ZZ === ZQ() ? null : ZZ;
      const fZ = jf();
      if (null === fZ) return null;
      const QZ = zf(),
        aZ = QZ[Math.min(fZ, QZ.length - 1)];
      return aZ === ZQ() ? null : aZ
    }

    function ZQ() {
      return (0, rZ.y)(sZ.e.get("clientEscMenuOptions").pixelScale, (0, rZ.H)())
    }

    function fQ() {
      if (!qf()) return ZQ();
      const ZZ = zf();
      return ZZ[Yf(ZZ, uf())]
    }

    function QQ() {
      const ZZ = null === Tf || KZ() ? null : Bf();
      return null !== ZZ && ZZ !== fQ()
    }

    function aQ() {
      const ZZ = null === Tf || KZ() ? null : Bf();
      return null !== ZZ && ZZ > fQ()
    }

    function sQ() {
      wf(), qQ("chosen", vQ())
    }

    function GQ(ZZ) {
      return xf.add(ZZ), () => {
        xf.delete(ZZ)
      }
    }

    function pQ(ZZ, fZ, QZ) {
      var sZ;
      if (null !== Tf || mf || (0, Qf.o)()) return;
      const GZ = (0, ff.f)(ZZ, fZ, QZ);
      null !== GZ && ((0, Qf.s)(GZ.vendor), (0, uZ.m)(), "" !== GZ.renderer && (0, aZ.A)(GZ.vendor, GZ.renderer)), lf = `${ZZ}:${(null===GZ||void 0===GZ?void 0:GZ.renderer)||(null===GZ||void 0===GZ?void 0:GZ.vendor)||""}`, (null === (sZ = ef()) || void 0 === sZ ? void 0 : sZ.gpu) !== lf && (qZ.j.setItem(Lf(), {
        gpu: lf
      }), kf = null), IQ(), KQ.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ZZ, fZ;
          null === (ZZ = nf) || void 0 === ZZ || ZZ.stop(), null === (fZ = Tf) || void 0 === fZ || fZ.hidden()
        } catch (QZ) {
          LQ("hidden", QZ), console.error("The quality steps stopped", QZ)
        }
      }))
    }
    let yQ = 0,
      rQ = !0,
      NQ = !0;

    function gQ(ZZ) {
      NQ && zQ(ZZ)
    }

    function IQ() {
      var ZZ;
      const fZ = null !== (ZZ = ef()) && void 0 !== ZZ ? ZZ : {
          gpu: lf
        },
        QZ = zf();
      yQ = uf();
      const aZ = Df();
      rQ = QZ[0] === (0, rZ.r)(yQ)[0] && null === (0, gZ.h)(), NQ = !(0, uZ.h)();
      const sZ = function(ZZ, fZ) {
        return hf() && (0, IZ.e)((0, rZ.r)(fZ), fZ) ? ZZ.length - 1 : null
      }(QZ, yQ);
      Jf = null !== sZ && void 0 !== sZ ? sZ : -1, nf ??= null === (0, IZ.f)() ? null : new rf;
      const GZ = ZZ => {
        const fZ = function(ZZ, fZ) {
          let {
            why: QZ,
            step: aZ,
            evidence: sZ
          } = ZZ;
          if (null === fZ) return null;
          if ("down" === QZ) return aZ === fZ ? "floor_tried" : null;
          if (void 0 === sZ) return null;
          switch (QZ) {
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
        }(ZZ, sZ);
        null !== fZ && Af(fZ, {
          milestone: "desktop_floor_step",
          value: fZ,
          atMs: performance.now()
        })
      };
      Tf = new YZ({
          changed: (ZZ, fZ) => {
            wf(), qQ(fZ.why, uQ(fZ)), GZ(fZ)
          },
          judged: ZZ => {
            qQ(ZZ.why, uQ(ZZ), !0), GZ(ZZ)
          },
          slow: ZZ => {
            let {
              gpuBusy: fZ,
              gpuTimed: QZ,
              mainShare: aZ
            } = ZZ;
            Af("slow", {
              milestone: "desktop_floor_slow",
              value: (0, gf.Ec)(fZ, QZ, aZ),
              atMs: performance.now()
            })
          },
          ZC: () => {
            gQ({
              heldN: void 0
            })
          },
          held: ZZ => {
            var fZ;
            const QZ = zf()[ZZ],
              aZ = {
                heldN: QZ,
                heldAt: Date.now(),
                heldTarget: uf()
              };
            (null === (fZ = ef()) || void 0 === fZ ? void 0 : fZ.failedUpN) === QZ && (aZ.failedUpN = void 0), gQ(aZ)
          },
          upFailed: ZZ => {
            gQ({
              failedUpN: zf()[ZZ],
              failedUpAt: Date.now()
            })
          },
          noGain: ZZ => {
            zQ({
              noGain: null === ZZ ? void 0 : Mf(ZZ)
            })
          }
        }, {
          lowest: Of(QZ, yQ, aZ),
          startStep: aZ,
          noGain: rQ ? Xf(fZ.noGain) : null,
          storesNoGain: rQ,
          upWait: Ff(fZ, QZ),
          probeShare: Sf(),
          fpsCap: (0, gZ.h)(),
          gpuBoundRung: sZ,
          gpuBoundOnly: "floor075_gpu" === (0, IZ.f)(),
          causeStep: of(yQ)
        }), Rf.reset(),
        function(ZZ) {
          const fZ = {
            get step() {
              return ZZ.currentStep()
            },
            get n() {
              var ZZ;
              return null !== (ZZ = Bf()) && void 0 !== ZZ ? ZZ : ZQ()
            },
            get scale() {
              var ZZ;
              return (0, rZ.r)(uf())[0] / (null !== (ZZ = Bf()) && void 0 !== ZZ ? ZZ : ZQ())
            },
            get msaaOff() {
              return Ef()
            },
            get probeShare() {
              return Sf()
            },
            log: ZZ.log,
            windows: ZZ.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: fZ,
            configurable: !0
          })
        }(Tf), wf()
    }

    function CQ() {
      if (null !== Tf && uf() !== yQ) {
        const ZZ = vQ();
        kf = null, IQ(), qQ("target", ZZ)
      }
    }
    const KQ = new class {
      constructor(ZZ, fZ) {
        this.send = ZZ, this.read = fZ, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const aZ = this.last;
        null !== aZ && this.guarded((() => {
          const sZ = this.read();
          if (QZ || sZ.n !== aZ.n || sZ.target !== aZ.target) {
            const QZ = "target" === ZZ && sZ.pixelScale !== aZ.pixelScale ? "chosen" : ZZ;
            this.send({
              fromN: aZ.n,
              toN: sZ.n,
              fromTarget: aZ.target,
              toTarget: sZ.target,
              pixelScale: sZ.pixelScale,
              why: QZ,
              ...fZ
            })
          }
          this.last = sZ
        }))
      }
      guarded(ZZ) {
        try {
          ZZ()
        } catch (fZ) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", fZ)
        }
      }
    }((function(ZZ) {
      try {
        if (!Zf.take(ZZ.why)) return;
        const fZ = function(ZZ) {
            var fZ;
            return {
              ...ZZ,
              dpr: (0, rZ.l)(),
              displayScale: null !== (fZ = (0, FZ.b)()) && void 0 !== fZ ? fZ : null,
              fullscreen: BZ(),
              iframe: (0, TZ.c)(),
              pageMs: performance.now()
            }
          }(ZZ),
          aZ = function(ZZ) {
            const {
              fromN: fZ,
              toN: QZ,
              why: aZ,
              fullscreen: sZ,
              iframe: GZ
            } = ZZ;
            return [`pixel n ${xZ(fZ)} to ${xZ(QZ)}`, aZ, wZ(ZZ), jZ(ZZ), "fullscreen " + (sZ ? "yes" : "no"), "iframe " + (GZ ? "yes" : "no")].join(", ")
          }(fZ),
          sZ = function(ZZ) {
            return {
              why: ZZ.why,
              fps: null === ZZ.fps ? "unread" : "read",
              displayScale: null === ZZ.displayScale ? "none" : "measured",
              fullscreen: String(ZZ.fullscreen),
              iframe: String(ZZ.iframe)
            }
          }(fZ),
          GZ = function(ZZ) {
            const fZ = {
              fromN: ZZ.fromN,
              toN: ZZ.toN,
              fromTarget: ZZ.fromTarget,
              toTarget: ZZ.toTarget,
              pixelScale: ZZ.pixelScale,
              dpr: ZZ.dpr,
              pageMinutes: Math.round(ZZ.pageMs / 6e4 * 100) / 100
            };
            null !== ZZ.fps && (fZ.fps = ZZ.fps), null !== ZZ.targetFps && (fZ.targetFps = ZZ.targetFps), null !== ZZ.displayScale && (fZ.displayScale = ZZ.displayScale);
            const QZ = ZZ.evidence;
            return void 0 !== QZ && (null !== QZ.gain && (fZ.trialGain = QZ.gain), fZ.heldFrames = QZ.heldFrames, fZ.gpuTimed = QZ.gpuTimed, null !== QZ.mainShare && (fZ.mainShare = QZ.mainShare), null !== QZ.afterGain && (fZ.afterGain = QZ.afterGain), null !== QZ.gpuBusy && (fZ.gpuBusy = QZ.gpuBusy)), fZ
          }(fZ);
        Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171)]).then((() => QZ(42360))).then((ZZ => {
          let {
            reportPixelNChange: QZ
          } = ZZ;
          QZ(fZ.why, aZ, sZ, GZ)
        })).catch((ZZ => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", ZZ)
        }))
      } catch (fZ) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", fZ)
      }
    }), (() => {
      var ZZ;
      const fZ = (0, rZ.L)(sZ.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (ZZ = Bf()) && void 0 !== ZZ ? ZZ : ZQ(),
        target: uf(),
        pixelScale: fZ,
        auto: Pf()
      }
    }));

    function vQ() {
      var ZZ, fZ, QZ, aZ, sZ;
      return {
        fps: null !== (ZZ = null === (fZ = Tf) || void 0 === fZ || null === (QZ = fZ.windows.at(-1)) || void 0 === QZ ? void 0 : QZ.fps) && void 0 !== ZZ ? ZZ : null,
        targetFps: null !== (aZ = null === (sZ = Tf) || void 0 === sZ ? void 0 : sZ.lastTarget()) && void 0 !== aZ ? aZ : null
      }
    }

    function uQ(ZZ) {
      const fZ = {
        fps: "left" === ZZ.why ? null : ZZ.fps,
        targetFps: ZZ.targetFps
      };
      return void 0 !== ZZ.evidence && (fZ.evidence = ZZ.evidence), fZ
    }

    function qQ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Tf && uf() !== yQ || KQ.note(ZZ, fZ, QZ)
    }

    function zQ(ZZ) {
      qZ.j.setItem(Lf(), {
        ...ef(),
        ...ZZ,
        gpu: lf
      })
    }
    let hQ = 0,
      oQ = 0,
      nQ = 0,
      JQ = !1;

    function cQ() {
      hQ++
    }

    function bQ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (CQ(), null === Tf) return;
      ZZ - nQ >= 1e3 && (JQ = hQ - oQ > NZ.c.sceneChange.meshesPerSecond, oQ = hQ, nQ = ZZ);
      const sZ = Pf(),
        GZ = KQ.lastAuto();
      var yZ;
      if (null !== GZ && sZ !== GZ && qQ("chosen", vQ()), sf.b.isHeld() || af.e.isHeld() || KZ()) return null === (yZ = nf) || void 0 === yZ || yZ.stop(), void Tf.paused(ZZ);
      const rZ = QZ && !document.hidden;
      null !== nf && (rZ ? nf.frame(ZZ, fZ, sZ && Tf.currentStep() === Jf) : nf.stop()), Tf.frame(ZZ, fZ, rZ && sZ, JQ || aZ > 0 || (0, pZ.o)())
    }

    function AQ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = Tf) || void 0 === fZ ? void 0 : fZ.wantsCause()) && void 0 !== ZZ && ZZ
    }

    function WQ(ZZ, fZ) {
      var QZ;
      ZZ >= 0 && (null === (QZ = Tf) || void 0 === QZ || QZ.mainWork(ZZ, fZ))
    }

    function SQ(ZZ, fZ) {
      Rf.read(ZZ, fZ) && null !== Tf && Tf.gpuFrames(Rf.timed, Rf.us)
    }

    function LQ(ZZ, fZ) {
      if (mf) return;
      mf = !0;
      const aZ = vQ();
      null !== Tf && (Tf = null, rQ && zQ({
        noGain: void 0
      }));
      try {
        wf()
      } catch (sZ) {
        console.error("The quality steps' resize to the player's n failed", sZ)
      }
      qQ("stopped", aZ), Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171)]).then((() => QZ(42360))).then((QZ => {
        let {
          reportQualityStepsThrew: aZ
        } = QZ;
        aZ(ZZ, fZ)
      })).catch((ZZ => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", ZZ)
      }))
    }

    function eQ() {
      var ZZ;
      null === (ZZ = Tf) || void 0 === ZZ || ZZ.resized(performance.now())
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);