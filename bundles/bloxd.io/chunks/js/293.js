export const id = 293;
export const ids = [293];
export const modules = {
  39931: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => kC,
      g: () => pC,
      i: () => vC,
      k: () => GC
    });
    const IC = 4096;
    let wC = null;
    const cC = new Set;

    function gC() {
      return null !== wC
    }

    function yC(CC) {
      return Math.max(2, 2 * Math.round(CC / 2))
    }

    function kC(CC, FC, zC) {
      const cC = {
          width: CC.canvas.width,
          height: CC.canvas.height
        },
        gC = Math.min(CC.maxTextureSize, IC) / Math.max(cC.width, cC.height),
        kC = Math.max(1, Math.min(zC / Math.min(cC.width, cC.height), gC)),
        GC = {
          width: yC(cC.width * kC),
          height: yC(cC.height * kC)
        };
      return wC = () => {
        FC > 0 && CC.resize(GC.width, GC.height, GC.width / FC)
      }, GC.width === cC.width && GC.height === cC.height || wC(), GC
    }

    function GC() {
      var CC;
      return null === (CC = wC) || void 0 === CC || CC(), null !== wC
    }

    function vC() {
      if (null !== wC) {
        wC = null;
        for (const CC of cC) CC()
      }
    }

    function pC(CC) {
      return cC.add(CC), () => {
        cC.delete(CC)
      }
    }
  },
  39915: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      c: () => wC,
      f: () => IC
    });
    const IC = 64,
      wC = 1e6;
    class cC {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(CC, FC) {
        const zC = CC - this.timedTotal >>> 0,
          cC = FC - this.usTotal >>> 0,
          gC = this.primed;
        return this.timedTotal = CC, this.usTotal = FC, this.primed = !0, !(!gC || zC > IC || cC > zC * wC) && (this.timed = zC, this.us = cC, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39913: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => YF,
      e: () => Sz,
      g: () => sz,
      h: () => ez,
      l: () => Zz,
      o: () => Kz,
      s: () => jz,
      t: () => lz,
      x: () => rz,
      A: () => iz,
      E: () => fz,
      I: () => Uz,
      M: () => Wz,
      P: () => Yz,
      T: () => Pz
    });
    var IC = zC(1031),
      wC = zC(29),
      cC = zC(119),
      gC = zC(2229),
      yC = zC(7087),
      kC = zC(6803),
      GC = zC(6809),
      vC = zC(6792),
      pC = zC(6801);
    zC(3954), zC(2998);
    let nC = null;

    function MC() {
      return null !== nC && !(0, cC.isMobile)()
    }

    function NC(CC) {
      return MC() ? nC ? (0, pC.q)(CC) : (0, kC.E)(CC) : null
    }
    var iC = zC(6817),
      tC = zC(6831),
      JC = zC(53);
    class fC {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(CC, FC, zC) {
        this.windows += FC, this.fpsSum += CC * FC, this.minFps = Math.min(this.minFps, CC), this.masked ||= zC.masked, zC.masked || (this.clean += FC, this.cleanFpsSum += CC * FC, this.cleanMinFps = Math.min(this.cleanMinFps, CC)), this.held += zC.held, this.mainMs += zC.mainMs, this.mainSpanMs += zC.mainSpanMs, zC.masked || (this.gpuTimed += zC.gpuTimed, this.gpuUs += zC.gpuUs, this.cleanMainMs += zC.mainMs, this.cleanMainSpanMs += zC.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(CC) {
        return this.gpuTimed >= GC.e.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * CC * 100) / 100 : null
      }
      cause(CC) {
        const [FC, zC] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(CC),
          gpuTimed: this.gpuTimed,
          mainShare: zC > 0 ? Math.round(100 * Math.min(1, FC / zC)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: UC,
      target: SC,
      stepDown: PC,
      stepUp: WC,
      noGain: VC,
      probe: aC,
      gpuBoundStep: HC
    } = GC.e, RC = 1e3 / 60 * 1.08, OC = 1e3 / 55, bC = 1e3 / 45, xC = 1e3 / 30 * .92, ZC = 1e3 / 30 * 1.08;
    class EC {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(CC, FC) {
        const zC = CC - this.lastMs;
        this.lastMs = CC;
        const IC = QC(zC);
        0 === IC && 2 === this.runBand && FC && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), IC !== this.runBand && (this.runBand = IC, this.runLength = 0), IC < 0 || ++this.runLength < 3 || (0 === IC ? this.votes60++ : 1 === IC ? (this.votesMid++, this.sumMidMs += zC) : (this.votes30++, FC && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function QC(CC) {
      return CC <= 0 || CC > 100 ? -1 : CC <= RC ? 0 : CC >= OC && CC <= bC ? 1 : CC >= xC && CC <= ZC ? 2 : -1
    }

    function DC(CC, FC, zC) {
      const {
        fast: IC,
        masked: wC,
        longFrame: cC,
        paced: gC
      } = CC;
      return !cC && (IC && !gC || FC) ? wC && !zC ? "hold" : "rise" : wC ? CC.dropping ? "break" : "hold" : (cC ? IC || FC : IC && !zC) ? "hold" : "break"
    }
    const uC = UC.windowMs,
      qC = UC.settleMs,
      dC = UC.graceMs,
      hC = UC.minIntervals,
      TC = 1e3 * hC / uC,
      BC = Math.floor(1e4 / uC),
      XC = VC.backoffMs,
      mC = VC.maxMs;

    function LC(CC, FC) {
      return FC > 0 ? Math.round(CC / FC * 1e3) / 1e3 : 0
    }
    class lC {
      constructor(CC, FC) {
        let {
          lowest: zC,
          startStep: IC = 0,
          noGain: wC = null,
          storesNoGain: cC = !0,
          upWait: gC = null,
          probeShare: yC = 0,
          fpsCap: kC = null,
          gpuBoundRung: GC = null,
          gpuBoundOnly: vC = !1,
          causeStep: pC = null,
          refresh: nC = new EC
        } = FC;
        this.hooks = CC, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new fC, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(aC.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new fC, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = nC, this.gpuBoundRung = null !== GC && void 0 !== GC ? GC : -1, this.gpuBoundOnly = vC, this.causeStep = null !== pC && void 0 !== pC ? pC : -1, this.maxFps = Math.min(SC.maxFps, null !== kC && void 0 !== kC ? kC : SC.maxFps), this.lastTargetFps = this.maxFps, this.lowest = zC, this.probeShare = yC, this.step = Math.min(IC, zC), this.storesNoGain = cC, this.noGain = cC ? wC : null, this.climbing = this.step > 0;
        const MC = zC + 1;
        this.downUntilMs = new Array(MC).fill(0), this.downBackoffMs = new Array(MC).fill(0), this.noGainFps = new Array(MC).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(MC).fill(0), this.lenientUpFps = new Array(MC).fill(0), this.lenientUpAtMs = new Array(MC).fill(0), this.upFailures = new Array(MC).fill(0), this.upUntilMs = new Array(MC).fill(0), this.probeFailures = new Array(MC).fill(0), this.probeUntilMs = new Array(MC).fill(0), null !== gC && gC.step >= 0 && gC.step < MC && (this.upUntilMs[gC.step] = gC.untilMs)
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
      gpuFrames(CC, FC) {
        this.windowGpuTimed += CC, this.windowGpuUs += FC
      }
      mainWork(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (FC ? this.ownMainMs += CC : this.pendingMainMs += CC)
      }
      frame(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(CC, zC && !IC), !zC) return void this.leave(CC);
        const wC = CC - this.lastFrameMs,
          cC = this.resizeStall(CC);
        if (wC > 2e3 && !cC && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = CC, this.quietUntilMs = Math.max(this.quietUntilMs, CC + dC), this.graceUntilMs = CC + dC, this.windowStartMs = -1, void(this.slowStartMs = -1);
        wC > 500 && (this.hitch(CC), cC && (this.slowStartMs = -1)), this.lastFrameMs = CC, CC >= this.quietUntilMs && this.countWindow(CC, FC, IC) || FC && CC >= this.graceUntilMs && this.countSlow(CC, IC)
      }
      countWindow(CC, FC, zC) {
        if (this.windowStartMs < 0) return !!FC && (this.windowStartMs = CC, this.lastDrawnMs = CC, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = zC, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= zC, !FC) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, CC - this.lastDrawnMs), this.lastDrawnMs = CC;
        const IC = CC - this.windowStartMs;
        if (IC < uC) return !1;
        const wC = this.windowIntervals,
          cC = 1e3 * wC / IC,
          gC = this.windowHeld,
          yC = this.windowMaxIntervalMs,
          kC = this.windowMasked;
        if (this.windowStartMs = -1, wC < hC) return !1;
        this.slowStartMs = -1;
        const GC = this.targetFps();
        return this.decide(cC, 1, {
          fast: cC >= GC * SC.cleanShare,
          dropping: cC < GC * SC.dropShare,
          masked: kC,
          longFrame: yC > SC.cleanMaxIntervalMs,
          paced: gC > SC.maxHeldFrames && cC < .999 * GC,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: gC,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? IC : 0
        }, CC), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(CC, FC) {
        if (this.slowStartMs < 0) return this.slowStartMs = CC, this.slowIntervals = 0, this.slowMasked = FC, void(this.slowMainMs = 0);
        this.slowMasked ||= FC, this.slowIntervals++;
        const zC = CC - this.slowStartMs;
        if (zC < 1e4) return;
        const IC = 1e3 * this.slowIntervals / zC,
          wC = this.slowMasked,
          cC = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(CC, FC), IC < TC && (this.windowStartMs = -1, this.decide(IC, BC, {
          fast: !1,
          dropping: !0,
          masked: wC,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: cC,
          mainSpanMs: this.wantsCause() ? zC : 0
        }, CC))
      }
      resizeStall(CC) {
        return this.lastFrameMs - this.resizedMs <= qC && CC - this.lastFrameMs <= 15e3
      }
      paused(CC) {
        this.refresh.frame(CC, !1), CC - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, CC + dC), this.graceUntilMs = CC + dC), this.lastFrameMs = CC, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(CC)
      }
      resized(CC) {
        this.resizedMs = CC, this.hitch(CC)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(CC) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(CC))
      }
      hitch(CC) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, CC + qC)
      }
      left(CC) {
        var FC, zC;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const IC = this.phase;
        "watch" !== IC.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === IC.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, CC + XC)), "down" !== IC.kind && "confirm" !== IC.kind || this.unjudgedDown(IC.from, CC), this.setStep(IC.from, 0, CC, "left"), "up" === IC.kind && (this.climbed = IC.fromClimbed)), null === (FC = (zC = this.hooks).stopped) || void 0 === FC || FC.call(zC)
      }
      unjudgedDown(CC, FC) {
        this.downUntilMs[CC] = FC + XC, this.noGainFps[CC] = 0, 0 === CC && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, FC + XC)
        })
      }
      decide(CC, FC, zC, IC) {
        var wC, cC, gC, yC;
        const {
          dropping: kC,
          masked: GC
        } = zC;
        128 === this.windows.length && this.windows.shift();
        const vC = {
          atMs: IC,
          step: this.step,
          fps: Math.round(10 * CC) / 10,
          windows: FC,
          masked: GC,
          dropping: kC
        };
        this.windows.push(vC), null === (wC = (cC = this.hooks).window) || void 0 === wC || wC.call(cC, vC), this.decideFrom(CC, FC, zC, IC), null === (gC = (yC = this.hooks).decided) || void 0 === gC || gC.call(yC)
      }
      decideFrom(CC, FC, zC, IC) {
        const {
          dropping: wC,
          masked: cC
        } = zC, gC = this.phase;
        switch (gC.kind) {
          case "watch": {
            if (this.held) return;
            cC || 1 !== FC || (this.baseFps[this.baseNext] = CC, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const gC = !wC && this.keptAfterDip(this.step) && CC >= this.keptFps[this.step] * WC.recoverGain;
            return void this.watch(CC, FC, DC(zC, gC, !1), zC, IC)
          }
          case "down": {
            const wC = gC.judged;
            if (wC.add(CC, FC, zC), wC.windows < PC.judgeWindows) return;
            const cC = wC.fps(),
              yC = Math.min(wC.slowestFps(), gC.fromFps * PC.keepGain);
            return void(gC.gpuBound ? this.judgeRung(gC, cC, yC, IC) : cC >= gC.fromFps * PC.keepGain ? this.keepDown(gC.from, gC.fromFps, cC, yC, IC) : this.noGainFrom(gC, cC, IC))
          }
          case "confirm": {
            if (!this.judgingRungTrial(gC, CC, FC, zC, HC.confirmWindows, IC)) return;
            const wC = gC.judged.fps(),
              cC = {
                ...gC.evidence,
                afterGain: LC(gC.rungFps, wC)
              };
            return void(this.gpuBoundBarMet(gC.rungFps, wC) ? (this.setStep(gC.from + 1, gC.rungFps, IC, "down_kept", cC), this.keepDown(gC.from, gC.fromFps, gC.rungFps, gC.markFps, IC, !1)) : this.noGainFrom(gC, this.rungNoGainFps(gC.rungFps, gC.fromFps), IC, cC, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(gC, CC, FC, zC, HC.releaseTrialWindows, IC)) return;
            const wC = gC.judged.fps(),
              cC = {
                gain: LC(wC, gC.rungFps),
                afterGain: null,
                ...gC.cause
              };
            if (wC >= gC.rungFps * HC.releaseShare) this.keptFps[gC.from] = 0, this.noGainFrom({
              from: gC.from - 1,
              fromFps: wC,
              early: !1
            }, gC.rungFps, IC, cC, "released");
            else {
              const CC = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === CC ? XC : Math.min(2 * CC, mC), this.recheckUntilMs = IC + this.recheckBackoffMs, this.watchAt(gC.from), this.setStep(gC.from, wC, IC, "recheck_kept", cC)
            }
            return
          }
          case "up": {
            const FC = this.keptAfterDip(gC.from),
              yC = DC(zC, FC && !wC, !0);
            if ("hold" === yC && (gC.maskedHolds += cC ? 1 : 0, ++gC.holds <= WC.trialHoldWindows)) return;
            if ("rise" !== yC) return cC || "hold" === yC && gC.maskedHolds > 0 ? this.spoilTrial(gC, CC, IC) : this.failTrialOf(gC, CC, IC), void(this.climbed = gC.fromClimbed);
            if (gC.fpsSum += CC, cC || (gC.cleanJudged++, gC.cleanFpsSum += CC), ++gC.judged >= WC.trialWindows) {
              const zC = gC.cleanJudged > 0,
                wC = zC ? gC.cleanFpsSum / gC.cleanJudged : gC.fpsSum / gC.judged;
              if (FC && !this.probeBarMet(wC, gC.baseFps)) return zC ? this.failTrialOf(gC, CC, IC) : this.spoilTrial(gC, CC, IC), void(this.climbed = gC.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: gC.from,
                heldWindows: 0,
                below: gC.fromClimbed
              }, this.lenientUpFps[this.step] = FC ? gC.fpsSum / gC.judged : 0, this.lenientUpAtMs[this.step] = IC, this.record(IC, CC, "up_kept")
            }
            return
          }
        }
      }
      watch(CC, FC, zC, IC, wC) {
        const {
          dropping: cC,
          masked: gC
        } = IC, yC = this.climbed;
        if (null !== yC && !cC && !gC && ++yC.heldWindows >= WC.heldWindows && (this.climbed = null, this.record(wC, CC, "held"), this.hooks.held(this.step)), cC ? this.dropRun.add(CC, FC, IC) : this.dropRun.reset(), "hold" !== zC && (this.cleanRun = "rise" === zC ? this.cleanRun + 1 : 0), cC ? this.probeQuiet = 0 : gC || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(CC, FC, IC, wC)) return;
        const kC = null !== this.climbed ? WC : PC,
          GC = this.dropRun;
        if (GC.windows >= (GC.masked ? kC.maskedWindows : kC.dropWindows)) {
          const FC = GC.fps(),
            zC = GC.clean >= PC.dropWindows && FC < this.noGainFps[this.step] * VC.heavierShare,
            IC = GC.cause(FC);
          this.dropRun.reset();
          const cC = this.climbed;
          if (this.step !== this.causeStep || null !== cC || this.slowReported || (this.slowReported = !0, this.hooks.slow(IC)), null !== cC) this.failUp(this.step, cC.from, CC, wC), this.climbed = cC.below;
          else if (this.step < this.lowest && (zC || this.waitOver(wC))) {
            const CC = this.step + 1 === this.gpuBoundRung,
              zC = CC ? this.rungBlock(IC) : null;
            var vC;
            if (null !== zC) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], wC + HC.cpuBoundWaitMs), void((null === (vC = this.log.at(-1)) || void 0 === vC ? void 0 : vC.why) !== zC && this.setStep(this.step, FC, wC, zC, {
              gain: null,
              afterGain: null,
              ...IC
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: FC,
              early: !this.waitOver(wC),
              judged: new fC,
              gpuBound: CC,
              cause: IC
            }, this.setStep(this.step + 1, FC, wC, "down")
          }
          return
        }
        const pC = this.step - 1;
        pC < 0 || wC < this.upUntilMs[pC] || (this.cleanRun >= (this.climbing ? WC.climbWindows : WC.cleanWindows) ? this.tryUp(CC, wC, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= aC.windows && this.baseCount > 0 && wC >= this.probeUntilMs[pC] && this.tryUp(CC, wC, "probe"))
      }
      rungBlock(CC) {
        let {
          mainShare: FC,
          gpuBusy: zC
        } = CC;
        return null !== FC && FC >= HC.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === zC ? "gpu_unread" : zC < HC.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(CC, FC, zC) {
        const IC = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: IC,
          probe: "probe" === zC,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, CC, FC, zC)
      }
      judgeRung(CC, FC, zC, IC) {
        const wC = {
          gain: LC(FC, CC.fromFps),
          afterGain: null,
          ...CC.cause
        };
        if (!this.gpuBoundBarMet(FC, CC.fromFps)) return void this.noGainFrom(CC, this.rungNoGainFps(FC, CC.fromFps), IC, wC);
        const {
          from: cC,
          fromFps: gC,
          early: yC
        } = CC;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: cC,
          fromFps: gC,
          early: yC,
          rungFps: FC,
          markFps: zC,
          evidence: wC,
          judged: new fC
        }, this.setStep(cC, FC, IC, "confirm", wC)
      }
      rungNoGainFps(CC, FC) {
        return Math.min(CC, FC * PC.keepGain)
      }
      judgingRungTrial(CC, FC, zC, IC, wC, cC) {
        return zC === BC ? (this.spoilRungTrial(CC, FC, cC), !1) : (CC.judged.add(FC, zC, IC), !(CC.judged.windows < wC) && (0 !== CC.judged.clean || (this.spoilRungTrial(CC, FC, cC), !1)))
      }
      spoilRungTrial(CC, FC, zC) {
        "confirm" === CC.kind ? this.unjudgedDown(CC.from, zC) : this.recheckUntilMs = Math.max(this.recheckUntilMs, zC + XC), this.watchAt(CC.from), this.setStep(CC.from, FC, zC, "spoiled")
      }
      gpuBoundBarMet(CC, FC) {
        const {
          keepGain: zC,
          cleanShare: IC,
          cleanKeepGain: wC
        } = HC;
        return CC >= FC * zC || CC >= this.lastTargetFps * IC && CC >= FC * wC
      }
      recheckWhenSlow(CC, FC, zC, IC) {
        const wC = this.rungSlow;
        if (!zC.dropping) return wC.reset(), !1;
        if (wC.add(CC, FC, zC), wC.windows < HC.releaseDropWindows || IC < this.recheckUntilMs) return !1;
        const cC = wC.fps(),
          gC = this.step;
        return this.watchAt(gC), this.phase = {
          kind: "recheck",
          from: gC,
          rungFps: cC,
          cause: wC.cause(cC),
          judged: new fC
        }, this.setStep(gC - 1, cC, IC, "recheck"), !0
      }
      probeBarMet(CC, FC) {
        return 0 === this.probeShare || 0 === FC || CC >= Math.min(FC, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const CC = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((CC, FC) => CC - FC)),
          FC = CC.length >> 1;
        return 0 === CC.length ? 0 : CC.length % 2 === 1 ? CC[FC] : (CC[FC - 1] + CC[FC]) / 2
      }
      waitOver(CC) {
        return !(0 === this.step && null !== this.noGain && CC < this.noGain.untilMs) && CC >= this.downUntilMs[this.step]
      }
      keptAfterDip(CC) {
        return this.keptFps[CC] > 0
      }
      keepDown(CC, FC, zC, IC, wC) {
        let cC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = IC;
        const gC = this.lenientUpFps[CC];
        gC > 0 && wC - this.lenientUpAtMs[CC] < WC.lenientFailMs && FC * WC.recoverGain >= gC && this.failTrial(CC, wC), this.downBackoffMs[CC] = 0, this.noGainFps[CC] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), cC && this.record(wC, zC, "down_kept"), 0 === CC && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Kp(this.step)
      }
      noGainFrom(CC, FC, zC, IC) {
        var wC, cC;
        let {
          from: gC,
          fromFps: yC,
          early: kC
        } = CC, GC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const vC = 0 === gC && this.storesNoGain,
          pC = vC ? null !== (wC = null === (cC = this.noGain) || void 0 === cC ? void 0 : cC.backoffMs) && void 0 !== wC ? wC : 0 : this.downBackoffMs[gC],
          nC = 0 === pC ? XC : kC ? pC : Math.min(2 * pC, mC),
          MC = Math.max(yC, FC);
        this.downBackoffMs[gC] = nC, this.downUntilMs[gC] = zC + nC, this.noGainFps[gC] = MC, vC && (this.noGain = {
          untilMs: zC + nC,
          backoffMs: nC,
          fps: MC
        }, this.hooks.noGain(this.noGain)), this.watchAt(gC), this.setStep(gC, FC, zC, GC, IC)
      }
      spoilTrial(CC, FC, zC) {
        CC.probe && (this.probeUntilMs[this.step] = zC + WC.failWaitsMs[0]), this.watchAt(CC.from), this.setStep(CC.from, FC, zC, "spoiled")
      }
      failTrialOf(CC, FC, zC) {
        if (!CC.probe) return void this.failUp(this.step, CC.from, FC, zC);
        const IC = WC.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = zC + IC[Math.min(++this.probeFailures[this.step], IC.length) - 1], this.watchAt(CC.from), this.setStep(CC.from, FC, zC, "up_failed")
      }
      failUp(CC, FC, zC, IC) {
        this.failTrial(CC, IC), this.watchAt(FC), this.setStep(FC, zC, IC, "up_failed")
      }
      failTrial(CC, FC) {
        this.climbing = !1, this.lenientUpFps[CC] = 0;
        const zC = WC.failWaitsMs;
        this.upUntilMs[CC] = FC + zC[Math.min(++this.upFailures[CC], zC.length) - 1], this.hooks.upFailed(CC)
      }
      watchAt(CC) {
        this.phase = {
          kind: "watch"
        }, this.climbed = CC === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(CC, FC, zC, IC, wC) {
        const cC = CC !== this.step;
        cC && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = CC, this.record(zC, FC, IC, wC), cC ? (this.slowStartMs = -1, this.resized(zC), this.hooks.changed(CC, this.log[this.log.length - 1])) : void 0 !== wC && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(CC, FC, zC, IC) {
        64 === this.log.length && this.log.shift();
        const wC = {
          atMs: CC,
          step: this.step,
          fps: Math.round(10 * FC) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: zC
        };
        void 0 !== IC && (wC.evidence = IC), this.log.push(wC)
      }
    }
    var eC = zC(39915),
      sC = zC(1046),
      jC = zC(951);
    const KC = ["target", "chosen", "stopped", "next_game"],
      YC = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const rC = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function AC(CC) {
      var FC;
      const zC = Math.floor(CC + 1e-6),
        IC = null !== (FC = rC[zC]) && void 0 !== FC ? FC : "many";
      return CC - zC < .001 ? IC : `${IC} plus`
    }

    function oC(CC) {
      let {
        fps: FC,
        targetFps: zC
      } = CC;
      if (null === FC || null === zC || zC <= 0) return "fps unread";
      const {
        cleanShare: IC,
        dropShare: wC
      } = GC.e.target;
      return FC >= zC * IC ? "fps at target" : FC < zC * wC ? "fps dropping" : "fps near target"
    }

    function CF(CC) {
      let {
        dpr: FC,
        displayScale: zC
      } = CC;
      return null === zC ? "display scale none" : Math.abs(FC - zC) < .001 ? "display scale same" : "display scale zoomed"
    }

    function FF(CC) {
      const {
        fromN: FC,
        toN: zC,
        why: IC,
        fullscreen: wC,
        iframe: cC
      } = CC;
      return [`pixel n ${AC(FC)} to ${AC(zC)}`, IC, oC(CC), CF(CC), "fullscreen " + (wC ? "yes" : "no"), "iframe " + (cC ? "yes" : "no")].join(", ")
    }

    function zF(CC) {
      const FC = {
        fromN: CC.fromN,
        toN: CC.toN,
        fromTarget: CC.fromTarget,
        toTarget: CC.toTarget,
        pixelScale: CC.pixelScale,
        dpr: CC.dpr,
        pageMinutes: Math.round(CC.pageMs / 6e4 * 100) / 100
      };
      null !== CC.fps && (FC.fps = CC.fps), null !== CC.targetFps && (FC.targetFps = CC.targetFps), null !== CC.displayScale && (FC.displayScale = CC.displayScale);
      const zC = CC.evidence;
      return void 0 !== zC && (null !== zC.gain && (FC.trialGain = zC.gain), FC.heldFrames = zC.heldFrames, FC.gpuTimed = zC.gpuTimed, null !== zC.mainShare && (FC.mainShare = zC.mainShare), null !== zC.afterGain && (FC.afterGain = zC.afterGain), null !== zC.gpuBusy && (FC.gpuBusy = zC.gpuBusy)), FC
    }

    function IF(CC) {
      return {
        why: CC.why,
        fps: null === CC.fps ? "unread" : "read",
        displayScale: null === CC.displayScale ? "none" : "measured",
        fullscreen: String(CC.fullscreen),
        iframe: String(CC.iframe)
      }
    }

    function wF() {
      var CC, FC;
      if ("undefined" === typeof document) return !1;
      const zC = document;
      return null !== (null !== (CC = null !== (FC = zC.fullscreenElement) && void 0 !== FC ? FC : zC.webkitFullscreenElement) && void 0 !== CC ? CC : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }

    function cF(CC) {
      var FC;
      return {
        ...CC,
        dpr: (0, kC.h)(),
        displayScale: null !== (FC = (0, sC.b)()) && void 0 !== FC ? FC : null,
        fullscreen: wF(),
        iframe: (0, jC.h)(),
        pageMs: performance.now()
      }
    }
    const gF = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(CC) {
        const FC = !KC.includes(CC) && !YC.includes(CC);
        return !(this.sent.has(CC) || FC && this.governorSent >= 3) && (this.sent.add(CC), FC && this.governorSent++, !0)
      }
    };
    var yF = zC(39923);
    const kF = 0,
      GF = 1;
    class vF {
      constructor(CC, FC, zC, IC) {
        this.Kp = CC, this.target = FC, this.now = zC, this.hooks = IC, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(CC, FC) {
        var zC, IC;
        const wC = null !== (zC = null === (IC = this.Kp) || void 0 === IC ? void 0 : IC.sharpness) && void 0 !== zC ? zC : "coarse_once";
        !CC && FC && this.hooks.mark("coarse_once" === wC ? "steady_open_unpicked" : "coarse" === wC ? "steady_open_coarse" : "steady_open_sharp"), (CC || "coarse_once" !== wC) && this.hold(!0)
      }
      window(CC) {
        let {
          windows: FC,
          masked: zC,
          dropping: IC
        } = CC;
        const wC = zC ? 0 : FC;
        this.held ? this.watchPick(wC, IC) : (this.all += FC, this.clean += wC, null === this.trial ? (this.run = IC ? this.run + FC : 0, this.runClean = IC ? this.runClean + wC : 0) : this.trial.clean += wC)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(CC) {
        if (this.held) return;
        if ("down" === CC) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const FC = this.trialRead();
        this.trial = null, "no_gain" === CC && FC ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var CC;
        if (this.held) return;
        const FC = this.trialRead();
        if (this.trial = null, !FC) return void this.unread();
        const zC = "coarse_once" === (null === (CC = this.Kp) || void 0 === CC ? void 0 : CC.sharpness);
        this.store(zC ? "coarse" : "coarse_once"), this.hooks.mark(zC ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(zC)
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
      pickSharp(CC) {
        this.store(CC ? "sharp_no_gain" : "sharp"), this.hooks.mark(CC ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(CC) {
        this.held = !0, this.settled = CC, this.hooks.hold()
      }
      store(CC) {
        this.Kp = {
          target: this.target,
          at: this.now(),
          sharpness: CC
        }, this.hooks.store(this.Kp)
      }
      watchPick(CC, FC) {
        var zC;
        const IC = null === (zC = this.Kp) || void 0 === zC ? void 0 : zC.sharpness;
        if (!this.settled || "sharp" !== IC && "sharp_no_gain" !== IC) return;
        if (this.bad = Math.max(0, this.bad + (FC ? CC : -3 * CC)), this.bad < 60) return;
        const wC = "sharp_no_gain" === IC;
        this.store(wC ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(wC ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var pF = zC(7085),
      nF = zC(3348),
      MF = zC(4879),
      NF = zC(7758),
      iF = zC(39931),
      tF = zC(7766);
    const JF = GC.e.windows.windowMs,
      fF = GC.e.target.maxFps * GC.e.target.dropShare;
    class UF {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(CC, FC, zC) {
        const IC = CC - this.lastMs;
        if (this.lastMs = CC, this.startMs < 0 || IC > 15e3) return this.startMs = FC ? CC : -1, this.drawn = 0, void(this.lowMs = 0);
        if (zC && (this.lowMs += IC), !FC) return;
        this.drawn++;
        const wC = CC - this.startMs;
        wC < JF || ((0, tF.c)(wC, 1e3 * this.drawn / wC < fF, this.lowMs), this.startMs = CC, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var SF = zC(1701),
      PF = zC(984);
    const WF = "autoGraphics",
      VF = "autoGraphicsProbe",
      aF = 6048e5,
      HF = "startScale";

    function RF() {
      return (0, kC.L)(wC.b.get("clientEscMenuOptions").pixelScale) * (0, kC.G)()
    }

    function OF() {
      return (0, vC.e)() || (0, tC.i)()
    }

    function bF() {
      return (0, vC.k)() && !(0, tC.i)()
    }

    function xF() {
      const CC = RF(),
        FC = (0, kC.r)(CC);
      if (OF()) return BF(FC, CC);
      if (bF()) {
        const zC = gz(FC, CC);
        return FC.slice(zC, zC + 2)
      }
      return EF() ? (0, pC.p)(FC, CC) : null === (0, vC.h)() ? FC : FC.slice(gz(FC, CC))
    }

    function ZF() {
      return OF() || bF() || (0, iC.h)()
    }

    function EF() {
      return (0, pC.r)() && !ZF()
    }

    function QF(CC, FC) {
      return EF() && (0, pC.h)((0, kC.r)(FC), FC) ? CC.length - 1 : null
    }

    function DF(CC) {
      return null === (0, pC.k)() || ZF() ? null : (0, pC.d)((0, kC.r)(CC), CC)
    }
    let uF = null,
      qF = -1;
    const dF = new Set;

    function hF(CC, FC) {
      dF.has(CC) || (dF.add(CC), (0, SF.o)(FC))
    }

    function TF(CC, FC) {
      let {
        why: zC,
        step: IC,
        evidence: wC
      } = CC;
      if (null === FC) return null;
      if ("down" === zC) return IC === FC ? "floor_tried" : null;
      if (void 0 === wC) return null;
      switch (zC) {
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

    function BF(CC, FC) {
      const zC = gz(CC, FC) + 1;
      return CC.slice(zC < CC.length ? zC : 0)
    }
    let XF = null;

    function mF() {
      if (null === XF) {
        const CC = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: FC,
            weakKeepShare: zC
          } = GC.e.probe;
        if (null === CC) XF = 0;
        else {
          const IC = Number(CC),
            wC = 1 === IC ? (0, nF.e)() ? zC : FC : IC > .5 && IC < 1 ? IC : 0;
          0 !== IC && 0 === wC && console.warn(`?stepProbe=${CC} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), XF = wC
        }
      }
      return XF
    }

    function LF() {
      return mF() > 0 ? VF : WF
    }

    function lF() {
      const CC = JC.k.getItem(LF());
      return "object" !== typeof CC || null === CC || "string" !== typeof CC.gpu ? null : CC
    }

    function eF(CC) {
      return {
        untilEpochMs: Date.now() + (CC.untilMs - performance.now()),
        backoffMs: CC.backoffMs,
        fps: CC.fps
      }
    }

    function sF(CC) {
      return void 0 === CC || "number" !== typeof CC.fps ? null : {
        untilMs: performance.now() + (CC.untilEpochMs - Date.now()),
        backoffMs: CC.backoffMs,
        fps: CC.fps
      }
    }
    let jF = null;

    function KF() {
      if (null === jF) {
        const CC = new URLSearchParams(window.location.search).get("msaa");
        jF = wC.b.get("clientEscMenuOptions").antiAliasing && ("0" === CC || "1" !== CC && (!(0, yC.f)("antiAliasing") && (0, nF.e)() || !(0, yC.f)("antiAliasing") && (0, tC.i)()))
      }
      return jF
    }

    function YF() {
      return KF() || (0, pF.j)()
    }

    function rF(CC) {
      const FC = "number" === typeof CC ? Date.now() - CC : -1;
      return FC >= 0 && FC < aF
    }
    let AF = null;

    function oF() {
      return AF ??= (0, cC.getDeviceDefaultPixelScale)(), Cz(AF)
    }

    function Cz(CC) {
      const FC = wC.b.get("clientEscMenuOptions");
      return FC.pixelSmoothing && !(0, yC.f)("pixelScale") && FC.pixelScale === CC
    }

    function Fz() {
      var CC;
      const FC = null === (CC = lF()) || void 0 === CC ? void 0 : CC.steady;
      return (null === FC || void 0 === FC ? void 0 : FC.target) === RF() && rF(FC.at) ? FC : null
    }

    function zz() {
      return (0, iF.b)() || NF.d.isHeld() || MF.c.isHeld()
    }
    let Iz = null,
      wz = 0;

    function cz() {
      if (null === Iz || wz !== RF()) {
        var CC;
        wz = RF();
        const zC = Number(null !== (CC = new URLSearchParams(window.location.search).get(HF)) && void 0 !== CC ? CC : ""),
          IC = xF();
        if (zC > 0 && zC <= 1) Iz = (0, kC.B)(IC, IC[0] / zC);
        else if (bF()) Iz = Math.min("coarse" === (null === (FC = Fz()) || void 0 === FC ? void 0 : FC.sharpness) ? GF : kF, IC.length - 1);
        else {
          const CC = lF(),
            FC = gz(IC, RF()),
            zC = !(0, nF.l)() && rF(null === CC || void 0 === CC ? void 0 : CC.heldAt) && (null === CC || void 0 === CC ? void 0 : CC.heldTarget) === RF() ? null === CC || void 0 === CC ? void 0 : CC.heldN : void 0;
          Iz = "number" === typeof zC ? Math.min(FC, (0, kC.B)(IC, zC)) : FC
        }
      }
      var FC;
      return Iz
    }

    function gz(CC, FC) {
      return (0, kC.B)(CC, (0, kC.E)(FC))
    }

    function yz(CC, FC, zC) {
      const IC = CC.length - 1;
      if (!(0, cC.isMobile)()) return (0, iC.h)() ? IC : Math.max(zC, (0, kC.l)(CC, FC));
      const wC = (0, kC.B)(CC, (0, kC.E)(FC));
      return mF() > 0 && (0, nF.e)() ? IC : Math.min(IC, Math.max(zC, wC + GC.e.pixels.mobileRungsBelowStart))
    }

    function kz(CC, FC) {
      var zC;
      const IC = FC.indexOf(null !== (zC = CC.failedUpN) && void 0 !== zC ? zC : -1);
      return IC >= 0 && rF(CC.failedUpAt) ? {
        step: IC,
        untilMs: performance.now() + GC.e.stepUp.failWaitsMs[0]
      } : null
    }
    let Gz = null;
    const vz = new eC.b;
    let pz = !1,
      nz = "";
    const Mz = new Set;

    function Nz() {
      for (const CC of Mz) CC()
    }

    function iz() {
      const CC = NC(RF());
      if (null !== CC) return CC === tz() ? null : CC;
      const FC = pz ? null : (Dz(), null === Gz ? (null !== AF || null !== (0, cC.peekGpuVendor)() ? oF() : Cz(1)) ? cz() : null : oF() ? Gz.currentStep() : null);
      if (null === FC) return null;
      const zC = xF(),
        IC = zC[Math.min(FC, zC.length - 1)];
      return IC === tz() ? null : IC
    }

    function tz() {
      return (0, kC.z)(wC.b.get("clientEscMenuOptions").pixelScale, (0, kC.G)())
    }

    function Jz() {
      if (bF()) return xF()[cz()];
      if (!OF()) return tz();
      const CC = xF();
      return CC[gz(CC, RF())]
    }

    function fz() {
      const CC = null === Gz || MC() ? null : iz();
      return null !== CC && CC !== Jz()
    }

    function Uz() {
      const CC = null === Gz || MC() ? null : iz();
      return null !== CC && CC > Jz()
    }

    function Sz() {
      Nz(), hz("chosen", qz())
    }

    function Pz(CC) {
      return Mz.add(CC), () => {
        Mz.delete(CC)
      }
    }

    function Wz(CC, FC, zC) {
      var wC;
      if (null !== Gz || pz || (0, nF.l)()) return;
      const cC = (0, yF.k)(CC, FC, zC);
      null !== cC && ((0, nF.p)(cC.vendor), (0, tC.p)(), "" !== cC.renderer && (0, IC.C)(cC.vendor, cC.renderer)), nz = `${CC}:${(null===cC||void 0===cC?void 0:cC.renderer)||(null===cC||void 0===cC?void 0:cC.vendor)||""}`, (null === (wC = lF()) || void 0 === wC ? void 0 : wC.gpu) !== nz && (JC.k.setItem(LF(), {
        gpu: nz
      }), Iz = null), Qz(), uz.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var CC, FC;
          null === (CC = uF) || void 0 === CC || CC.stop(), null === (FC = Gz) || void 0 === FC || FC.hidden()
        } catch (zC) {
          Yz("hidden", zC), console.error("The quality steps stopped", zC)
        }
      }))
    }
    let Vz = 0,
      az = !0,
      Hz = !0,
      Rz = null,
      Oz = "";

    function bz() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function xz(CC, FC) {
      Rz = new vF(Fz(), RF(), Date.now, {
        store: CC => {
          Tz({
            steady: CC
          })
        },
        mark: CC => {
          hF(CC.startsWith("steady_open_") ? "steady_open" : CC, {
            milestone: "steady_picture",
            value: CC,
            atMs: performance.now()
          })
        },
        hold: () => {
          CC.hold()
        }
      }), Oz = bz(), Rz.start(FC === kF, oF())
    }

    function Zz() {
      null !== Rz && null !== Gz && (Iz = null, Rz.reopens() && (Qz(Gz.refresh), hz("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function Ez(CC) {
      Hz && Tz(CC)
    }

    function Qz(CC) {
      var FC;
      const zC = null !== (FC = lF()) && void 0 !== FC ? FC : {
          gpu: nz
        },
        IC = xF();
      Vz = RF();
      const wC = cz(),
        cC = bF();
      az = !cC && IC[0] === (0, kC.r)(Vz)[0] && null === (0, vC.h)(), Hz = !cC && !(0, tC.i)();
      const gC = yz(IC, Vz, wC),
        yC = QF(IC, Vz);
      qF = null !== yC && void 0 !== yC ? yC : -1, uF ??= null === (0, pC.k)() ? null : new UF;
      const GC = CC => {
        const FC = TF(CC, yC);
        null !== FC && hF(FC, {
          milestone: "desktop_floor_step",
          value: FC,
          atMs: performance.now()
        })
      };
      Gz = new lC({
        changed: (CC, FC) => {
          var zC;
          null === (zC = Rz) || void 0 === zC || zC.changed(FC.why), Nz(), hz(FC.why, dz(FC)), GC(FC)
        },
        judged: CC => {
          hz(CC.why, dz(CC), !0), GC(CC)
        },
        slow: CC => {
          let {
            gpuBusy: FC,
            gpuTimed: zC,
            mainShare: IC
          } = CC;
          hF("slow", {
            milestone: "desktop_floor_slow",
            value: (0, PF.zc)(FC, zC, IC),
            atMs: performance.now()
          })
        },
        Kp: () => {
          var CC;
          null === (CC = Rz) || void 0 === CC || CC.keptCoarse(), Ez({
            heldN: void 0
          })
        },
        held: CC => {
          var FC;
          const zC = xF()[CC],
            IC = {
              heldN: zC,
              heldAt: Date.now(),
              heldTarget: RF()
            };
          (null === (FC = lF()) || void 0 === FC ? void 0 : FC.failedUpN) === zC && (IC.failedUpN = void 0), Ez(IC)
        },
        upFailed: CC => {
          Ez({
            failedUpN: xF()[CC],
            failedUpAt: Date.now()
          })
        },
        noGain: CC => {
          Tz({
            noGain: null === CC ? void 0 : eF(CC)
          })
        },
        window: CC => {
          var FC;
          null === (FC = Rz) || void 0 === FC || FC.window(CC)
        },
        decided: () => {
          var CC;
          null === (CC = Rz) || void 0 === CC || CC.settle()
        },
        stopped: () => {
          var CC;
          null === (CC = Rz) || void 0 === CC || CC.stopped()
        }
      }, {
        lowest: gC,
        startStep: wC,
        noGain: az ? sF(zC.noGain) : null,
        storesNoGain: az,
        upWait: cC ? null : kz(zC, IC),
        probeShare: mF(),
        fpsCap: (0, vC.h)(),
        gpuBoundRung: yC,
        gpuBoundOnly: "floor075_gpu" === (0, pC.k)(),
        causeStep: DF(Vz),
        refresh: CC
      }), vz.reset(), Rz = null, cC && xz(Gz, gC), Az(Gz), Nz()
    }

    function Dz() {
      if (null !== Gz && RF() !== Vz) {
        const CC = qz();
        Iz = null, Qz(), hz("target", CC)
      }
    }
    const uz = new class {
      constructor(CC, FC) {
        this.send = CC, this.read = FC, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const IC = this.last;
        null !== IC && this.guarded((() => {
          const wC = this.read();
          if (zC || wC.n !== IC.n || wC.target !== IC.target) {
            const zC = "target" === CC && wC.pixelScale !== IC.pixelScale ? "chosen" : CC;
            this.send({
              fromN: IC.n,
              toN: wC.n,
              fromTarget: IC.target,
              toTarget: wC.target,
              pixelScale: wC.pixelScale,
              why: zC,
              ...FC
            })
          }
          this.last = wC
        }))
      }
      guarded(CC) {
        try {
          CC()
        } catch (FC) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", FC)
        }
      }
    }((function(CC) {
      try {
        if (!gF.take(CC.why)) return;
        const FC = cF(CC),
          IC = FF(FC),
          wC = IF(FC),
          cC = zF(FC);
        Promise.all([zC.e(107), zC.e(123), zC.e(311), zC.e(153), zC.e(173), zC.e(309)]).then((() => zC(42568))).then((CC => {
          let {
            reportPixelNChange: zC
          } = CC;
          zC(FC.why, IC, wC, cC)
        })).catch((CC => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", CC)
        }))
      } catch (FC) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", FC)
      }
    }), (() => {
      var CC;
      const FC = (0, kC.L)(wC.b.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (CC = iz()) && void 0 !== CC ? CC : tz(),
        target: RF(),
        pixelScale: FC,
        auto: oF()
      }
    }));

    function qz() {
      var CC, FC, zC, IC, wC;
      return {
        fps: null !== (CC = null === (FC = Gz) || void 0 === FC || null === (zC = FC.windows.at(-1)) || void 0 === zC ? void 0 : zC.fps) && void 0 !== CC ? CC : null,
        targetFps: null !== (IC = null === (wC = Gz) || void 0 === wC ? void 0 : wC.lastTarget()) && void 0 !== IC ? IC : null
      }
    }

    function dz(CC) {
      const FC = {
        fps: "left" === CC.why ? null : CC.fps,
        targetFps: CC.targetFps
      };
      return void 0 !== CC.evidence && (FC.evidence = CC.evidence), FC
    }

    function hz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Gz && RF() !== Vz || uz.note(CC, FC, zC)
    }

    function Tz(CC) {
      JC.k.setItem(LF(), {
        ...lF(),
        ...CC,
        gpu: nz
      })
    }
    let Bz = 0,
      Xz = 0,
      mz = 0,
      Lz = !1;

    function lz() {
      Bz++
    }

    function ez(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Dz(), null === Gz) return;
      CC - mz >= 1e3 && (Lz = Bz - Xz > GC.e.sceneChange.meshesPerSecond, Xz = Bz, mz = CC);
      const wC = oF(),
        cC = uz.lastAuto();
      var yC;
      if (null !== cC && wC !== cC && hz("chosen", qz()), zz() || MC()) return null === (yC = uF) || void 0 === yC || yC.stop(), void Gz.paused(CC);
      const kC = zC && !document.hidden;
      null !== uF && (kC ? uF.frame(CC, FC, wC && Gz.currentStep() === qF) : uF.stop()), Gz.frame(CC, FC, kC && wC, Lz || IC > 0 || (0, gC.q)())
    }

    function sz() {
      var CC, FC;
      return null !== (CC = null === (FC = Gz) || void 0 === FC ? void 0 : FC.wantsCause()) && void 0 !== CC && CC
    }

    function jz(CC, FC) {
      var zC;
      CC >= 0 && (null === (zC = Gz) || void 0 === zC || zC.mainWork(CC, FC))
    }

    function Kz(CC, FC) {
      vz.read(CC, FC) && null !== Gz && Gz.gpuFrames(vz.timed, vz.us)
    }

    function Yz(CC, FC) {
      if (pz) return;
      pz = !0;
      const IC = qz();
      null !== Gz && (Gz = null, Rz = null, az && Tz({
        noGain: void 0
      }));
      try {
        Nz()
      } catch (wC) {
        console.error("The quality steps' resize to the player's n failed", wC)
      }
      hz("stopped", IC), Promise.all([zC.e(107), zC.e(123), zC.e(311), zC.e(153), zC.e(173), zC.e(309)]).then((() => zC(42568))).then((zC => {
        let {
          reportQualityStepsThrew: IC
        } = zC;
        IC(CC, FC)
      })).catch((CC => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", CC)
      }))
    }

    function rz() {
      var CC;
      null === (CC = Gz) || void 0 === CC || CC.resized(performance.now()), null === Rz || null === Gz || zz() || bz() === Oz || (Oz = bz(), Gz.hidden(), Rz.disturbed())
    }

    function Az(CC) {
      const FC = {
        get step() {
          return CC.currentStep()
        },
        get n() {
          var CC;
          return null !== (CC = iz()) && void 0 !== CC ? CC : tz()
        },
        get scale() {
          var CC;
          return (0, kC.r)(RF())[0] / (null !== (CC = iz()) && void 0 !== CC ? CC : tz())
        },
        get msaaOff() {
          return YF()
        },
        get probeShare() {
          return mF()
        },
        log: CC.log,
        windows: CC.windows
      };
      Object.defineProperty(window, "__qualitySteps", {
        value: FC,
        configurable: !0
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);