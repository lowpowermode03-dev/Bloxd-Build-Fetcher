export const id = 290;
export const ids = [290];
export const modules = {
  39929: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm,
      g: () => dm
    });
    const dm = 64,
      xm = 1e6;
    class Am {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(mm, Hm) {
        const Um = mm - this.timedTotal >>> 0,
          Am = Hm - this.usTotal >>> 0,
          Dm = this.primed;
        return this.timedTotal = mm, this.usTotal = Hm, this.primed = !0, !(!Dm || Um > dm || Am > Um * xm) && (this.timed = Um, this.us = Am, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39925: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => SH,
      e: () => hU,
      f: () => JU,
      j: () => zU,
      m: () => pU,
      p: () => TU,
      r: () => uU,
      v: () => oU,
      y: () => SU,
      z: () => DU,
      A: () => LU,
      C: () => FU,
      E: () => aU,
      G: () => eU,
      J: () => bU
    });
    var dm = Um(936),
      xm = Um(14),
      Am = Um(92),
      Dm = Um(2179),
      Bm = Um(6886),
      Pm = Um(6606),
      Lm = Um(6612),
      Fm = Um(6584),
      hm = Um(6601);
    Um(3896), Um(3911);
    let bm = null;

    function am() {
      return null !== bm && !(0, Am.isMobile)()
    }
    var km = Um(6617),
      Rm = Um(6631),
      lm = Um(25);
    class Im {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(mm, Hm, Um) {
        this.windows += Hm, this.fpsSum += mm * Hm, this.minFps = Math.min(this.minFps, mm), this.masked ||= Um.masked, Um.masked || (this.clean += Hm, this.cleanFpsSum += mm * Hm, this.cleanMinFps = Math.min(this.cleanMinFps, mm)), this.held += Um.held, this.mainMs += Um.mainMs, this.mainSpanMs += Um.mainSpanMs, Um.masked || (this.gpuTimed += Um.gpuTimed, this.gpuUs += Um.gpuUs, this.cleanMainMs += Um.mainMs, this.cleanMainSpanMs += Um.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(mm) {
        return this.gpuTimed >= Lm.d.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * mm * 100) / 100 : null
      }
      cause(mm) {
        const [Hm, Um] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(mm),
          gpuTimed: this.gpuTimed,
          mainShare: Um > 0 ? Math.round(100 * Math.min(1, Hm / Um)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: Nm,
      target: sm,
      stepDown: pm,
      stepUp: Mm,
      noGain: Km,
      probe: Qm,
      gpuBoundStep: qm
    } = Lm.d, cm = 1e3 / 60 * 1.08, Xm = 1e3 / 55, tm = 1e3 / 45, jm = 1e3 / 30 * .92, Zm = 1e3 / 30 * 1.08;
    class Cm {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(mm, Hm) {
        const Um = mm - this.lastMs;
        this.lastMs = mm;
        const dm = function(mm) {
          if (mm <= 0 || mm > 100) return -1;
          if (mm <= cm) return 0;
          if (mm >= Xm && mm <= tm) return 1;
          return mm >= jm && mm <= Zm ? 2 : -1
        }(Um);
        0 === dm && 2 === this.runBand && Hm && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), dm !== this.runBand && (this.runBand = dm, this.runLength = 0), dm < 0 || ++this.runLength < 3 || (0 === dm ? this.votes60++ : 1 === dm ? (this.votesMid++, this.sumMidMs += Um) : (this.votes30++, Hm && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function nm(mm, Hm, Um) {
      const {
        fast: dm,
        masked: xm,
        longFrame: Am,
        paced: Dm
      } = mm;
      return !Am && (dm && !Dm || Hm) ? xm && !Um ? "hold" : "rise" : xm ? mm.dropping ? "break" : "hold" : (Am ? dm || Hm : dm && !Um) ? "hold" : "break"
    }
    const om = Nm.windowMs,
      zm = Nm.settleMs,
      Jm = Nm.graceMs,
      um = Nm.minIntervals,
      Tm = 1e3 * um / om,
      em = Math.floor(1e4 / om),
      Sm = Km.backoffMs,
      rm = Km.maxMs;

    function gm(mm, Hm) {
      return Hm > 0 ? Math.round(mm / Hm * 1e3) / 1e3 : 0
    }
    class ym {
      constructor(mm, Hm) {
        let {
          lowest: Um,
          startStep: dm = 0,
          noGain: xm = null,
          storesNoGain: Am = !0,
          upWait: Dm = null,
          probeShare: Bm = 0,
          fpsCap: Pm = null,
          gpuBoundRung: Lm = null,
          gpuBoundOnly: Fm = !1,
          causeStep: hm = null,
          refresh: bm = new Cm
        } = Hm;
        this.hooks = mm, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new Im, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Qm.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new Im, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = bm, this.gpuBoundRung = null !== Lm && void 0 !== Lm ? Lm : -1, this.gpuBoundOnly = Fm, this.causeStep = null !== hm && void 0 !== hm ? hm : -1, this.maxFps = Math.min(sm.maxFps, null !== Pm && void 0 !== Pm ? Pm : sm.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Um, this.probeShare = Bm, this.step = Math.min(dm, Um), this.storesNoGain = Am, this.noGain = Am ? xm : null, this.climbing = this.step > 0;
        const am = Um + 1;
        this.downUntilMs = new Array(am).fill(0), this.downBackoffMs = new Array(am).fill(0), this.noGainFps = new Array(am).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(am).fill(0), this.lenientUpFps = new Array(am).fill(0), this.lenientUpAtMs = new Array(am).fill(0), this.upFailures = new Array(am).fill(0), this.upUntilMs = new Array(am).fill(0), this.probeFailures = new Array(am).fill(0), this.probeUntilMs = new Array(am).fill(0), null !== Dm && Dm.step >= 0 && Dm.step < am && (this.upUntilMs[Dm.step] = Dm.untilMs)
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
      gpuFrames(mm, Hm) {
        this.windowGpuTimed += mm, this.windowGpuUs += Hm
      }
      mainWork(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (Hm ? this.ownMainMs += mm : this.pendingMainMs += mm)
      }
      frame(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(mm, Um && !dm), !Um) return void this.leave(mm);
        const xm = mm - this.lastFrameMs,
          Am = this.resizeStall(mm);
        if (xm > 2e3 && !Am && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = mm, this.quietUntilMs = Math.max(this.quietUntilMs, mm + Jm), this.graceUntilMs = mm + Jm, this.windowStartMs = -1, void(this.slowStartMs = -1);
        xm > 500 && (this.hitch(mm), Am && (this.slowStartMs = -1)), this.lastFrameMs = mm, mm >= this.quietUntilMs && this.countWindow(mm, Hm, dm) || Hm && mm >= this.graceUntilMs && this.countSlow(mm, dm)
      }
      countWindow(mm, Hm, Um) {
        if (this.windowStartMs < 0) return !!Hm && (this.windowStartMs = mm, this.lastDrawnMs = mm, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Um, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= Um, !Hm) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, mm - this.lastDrawnMs), this.lastDrawnMs = mm;
        const dm = mm - this.windowStartMs;
        if (dm < om) return !1;
        const xm = this.windowIntervals,
          Am = 1e3 * xm / dm,
          Dm = this.windowHeld,
          Bm = this.windowMaxIntervalMs,
          Pm = this.windowMasked;
        if (this.windowStartMs = -1, xm < um) return !1;
        this.slowStartMs = -1;
        const Lm = this.targetFps();
        return this.decide(Am, 1, {
          fast: Am >= Lm * sm.cleanShare,
          dropping: Am < Lm * sm.dropShare,
          masked: Pm,
          longFrame: Bm > sm.cleanMaxIntervalMs,
          paced: Dm > sm.maxHeldFrames && Am < .999 * Lm,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: Dm,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? dm : 0
        }, mm), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(mm, Hm) {
        if (this.slowStartMs < 0) return this.slowStartMs = mm, this.slowIntervals = 0, this.slowMasked = Hm, void(this.slowMainMs = 0);
        this.slowMasked ||= Hm, this.slowIntervals++;
        const Um = mm - this.slowStartMs;
        if (Um < 1e4) return;
        const dm = 1e3 * this.slowIntervals / Um,
          xm = this.slowMasked,
          Am = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(mm, Hm), dm < Tm && (this.windowStartMs = -1, this.decide(dm, em, {
          fast: !1,
          dropping: !0,
          masked: xm,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: Am,
          mainSpanMs: this.wantsCause() ? Um : 0
        }, mm))
      }
      resizeStall(mm) {
        return this.lastFrameMs - this.resizedMs <= zm && mm - this.lastFrameMs <= 15e3
      }
      paused(mm) {
        this.refresh.frame(mm, !1), mm - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, mm + Jm), this.graceUntilMs = mm + Jm), this.lastFrameMs = mm, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(mm)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, mm + zm)
      }
      left(mm) {
        var Hm, Um;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const dm = this.phase;
        "watch" !== dm.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === dm.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, mm + Sm)), "down" !== dm.kind && "confirm" !== dm.kind || this.unjudgedDown(dm.from, mm), this.setStep(dm.from, 0, mm, "left"), "up" === dm.kind && (this.climbed = dm.fromClimbed)), null === (Hm = (Um = this.hooks).stopped) || void 0 === Hm || Hm.call(Um)
      }
      unjudgedDown(mm, Hm) {
        this.downUntilMs[mm] = Hm + Sm, this.noGainFps[mm] = 0, 0 === mm && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, Hm + Sm)
        })
      }
      decide(mm, Hm, Um, dm) {
        var xm, Am, Dm, Bm;
        const {
          dropping: Pm,
          masked: Lm
        } = Um;
        128 === this.windows.length && this.windows.shift();
        const Fm = {
          atMs: dm,
          step: this.step,
          fps: Math.round(10 * mm) / 10,
          windows: Hm,
          masked: Lm,
          dropping: Pm
        };
        this.windows.push(Fm), null === (xm = (Am = this.hooks).window) || void 0 === xm || xm.call(Am, Fm), this.decideFrom(mm, Hm, Um, dm), null === (Dm = (Bm = this.hooks).decided) || void 0 === Dm || Dm.call(Bm)
      }
      decideFrom(mm, Hm, Um, dm) {
        const {
          dropping: xm,
          masked: Am
        } = Um, Dm = this.phase;
        switch (Dm.kind) {
          case "watch": {
            if (this.held) return;
            Am || 1 !== Hm || (this.baseFps[this.baseNext] = mm, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Dm = !xm && this.keptAfterDip(this.step) && mm >= this.keptFps[this.step] * Mm.recoverGain;
            return void this.watch(mm, Hm, nm(Um, Dm, !1), Um, dm)
          }
          case "down": {
            const xm = Dm.judged;
            if (xm.add(mm, Hm, Um), xm.windows < pm.judgeWindows) return;
            const Am = xm.fps(),
              Bm = Math.min(xm.slowestFps(), Dm.fromFps * pm.keepGain);
            return void(Dm.gpuBound ? this.judgeRung(Dm, Am, Bm, dm) : Am >= Dm.fromFps * pm.keepGain ? this.keepDown(Dm.from, Dm.fromFps, Am, Bm, dm) : this.noGainFrom(Dm, Am, dm))
          }
          case "confirm": {
            if (!this.judgingRungTrial(Dm, mm, Hm, Um, qm.confirmWindows, dm)) return;
            const xm = Dm.judged.fps(),
              Am = {
                ...Dm.evidence,
                afterGain: gm(Dm.rungFps, xm)
              };
            return void(this.gpuBoundBarMet(Dm.rungFps, xm) ? (this.setStep(Dm.from + 1, Dm.rungFps, dm, "down_kept", Am), this.keepDown(Dm.from, Dm.fromFps, Dm.rungFps, Dm.markFps, dm, !1)) : this.noGainFrom(Dm, this.rungNoGainFps(Dm.rungFps, Dm.fromFps), dm, Am, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(Dm, mm, Hm, Um, qm.releaseTrialWindows, dm)) return;
            const xm = Dm.judged.fps(),
              Am = {
                gain: gm(xm, Dm.rungFps),
                afterGain: null,
                ...Dm.cause
              };
            if (xm >= Dm.rungFps * qm.releaseShare) this.keptFps[Dm.from] = 0, this.noGainFrom({
              from: Dm.from - 1,
              fromFps: xm,
              early: !1
            }, Dm.rungFps, dm, Am, "released");
            else {
              const mm = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === mm ? Sm : Math.min(2 * mm, rm), this.recheckUntilMs = dm + this.recheckBackoffMs, this.watchAt(Dm.from), this.setStep(Dm.from, xm, dm, "recheck_kept", Am)
            }
            return
          }
          case "up": {
            const Hm = this.keptAfterDip(Dm.from),
              Bm = nm(Um, Hm && !xm, !0);
            if ("hold" === Bm && (Dm.maskedHolds += Am ? 1 : 0, ++Dm.holds <= Mm.trialHoldWindows)) return;
            if ("rise" !== Bm) return Am || "hold" === Bm && Dm.maskedHolds > 0 ? this.spoilTrial(Dm, mm, dm) : this.failTrialOf(Dm, mm, dm), void(this.climbed = Dm.fromClimbed);
            if (Dm.fpsSum += mm, Am || (Dm.cleanJudged++, Dm.cleanFpsSum += mm), ++Dm.judged >= Mm.trialWindows) {
              const Um = Dm.cleanJudged > 0,
                xm = Um ? Dm.cleanFpsSum / Dm.cleanJudged : Dm.fpsSum / Dm.judged;
              if (Hm && !this.probeBarMet(xm, Dm.baseFps)) return Um ? this.failTrialOf(Dm, mm, dm) : this.spoilTrial(Dm, mm, dm), void(this.climbed = Dm.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Dm.from,
                heldWindows: 0,
                below: Dm.fromClimbed
              }, this.lenientUpFps[this.step] = Hm ? Dm.fpsSum / Dm.judged : 0, this.lenientUpAtMs[this.step] = dm, this.record(dm, mm, "up_kept")
            }
            return
          }
        }
      }
      watch(mm, Hm, Um, dm, xm) {
        const {
          dropping: Am,
          masked: Dm
        } = dm, Bm = this.climbed;
        if (null !== Bm && !Am && !Dm && ++Bm.heldWindows >= Mm.heldWindows && (this.climbed = null, this.record(xm, mm, "held"), this.hooks.held(this.step)), Am ? this.dropRun.add(mm, Hm, dm) : this.dropRun.reset(), "hold" !== Um && (this.cleanRun = "rise" === Um ? this.cleanRun + 1 : 0), Am ? this.probeQuiet = 0 : Dm || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(mm, Hm, dm, xm)) return;
        const Pm = null !== this.climbed ? Mm : pm,
          Lm = this.dropRun;
        if (Lm.windows >= (Lm.masked ? Pm.maskedWindows : Pm.dropWindows)) {
          const Hm = Lm.fps(),
            Um = Lm.clean >= pm.dropWindows && Hm < this.noGainFps[this.step] * Km.heavierShare,
            dm = Lm.cause(Hm);
          this.dropRun.reset();
          const Am = this.climbed;
          if (this.step !== this.causeStep || null !== Am || this.slowReported || (this.slowReported = !0, this.hooks.slow(dm)), null !== Am) this.failUp(this.step, Am.from, mm, xm), this.climbed = Am.below;
          else if (this.step < this.lowest && (Um || this.waitOver(xm))) {
            const mm = this.step + 1 === this.gpuBoundRung,
              Um = mm ? this.rungBlock(dm) : null;
            var Fm;
            if (null !== Um) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], xm + qm.cpuBoundWaitMs), void((null === (Fm = this.log.at(-1)) || void 0 === Fm ? void 0 : Fm.why) !== Um && this.setStep(this.step, Hm, xm, Um, {
              gain: null,
              afterGain: null,
              ...dm
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: Hm,
              early: !this.waitOver(xm),
              judged: new Im,
              gpuBound: mm,
              cause: dm
            }, this.setStep(this.step + 1, Hm, xm, "down")
          }
          return
        }
        const hm = this.step - 1;
        hm < 0 || xm < this.upUntilMs[hm] || (this.cleanRun >= (this.climbing ? Mm.climbWindows : Mm.cleanWindows) ? this.tryUp(mm, xm, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Qm.windows && this.baseCount > 0 && xm >= this.probeUntilMs[hm] && this.tryUp(mm, xm, "probe"))
      }
      rungBlock(mm) {
        let {
          mainShare: Hm,
          gpuBusy: Um
        } = mm;
        return null !== Hm && Hm >= qm.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Um ? "gpu_unread" : Um < qm.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(mm, Hm, Um) {
        const dm = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: dm,
          probe: "probe" === Um,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, mm, Hm, Um)
      }
      judgeRung(mm, Hm, Um, dm) {
        const xm = {
          gain: gm(Hm, mm.fromFps),
          afterGain: null,
          ...mm.cause
        };
        if (!this.gpuBoundBarMet(Hm, mm.fromFps)) return void this.noGainFrom(mm, this.rungNoGainFps(Hm, mm.fromFps), dm, xm);
        const {
          from: Am,
          fromFps: Dm,
          early: Bm
        } = mm;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: Am,
          fromFps: Dm,
          early: Bm,
          rungFps: Hm,
          markFps: Um,
          evidence: xm,
          judged: new Im
        }, this.setStep(Am, Hm, dm, "confirm", xm)
      }
      rungNoGainFps(mm, Hm) {
        return Math.min(mm, Hm * pm.keepGain)
      }
      judgingRungTrial(mm, Hm, Um, dm, xm, Am) {
        return Um === em ? (this.spoilRungTrial(mm, Hm, Am), !1) : (mm.judged.add(Hm, Um, dm), !(mm.judged.windows < xm) && (0 !== mm.judged.clean || (this.spoilRungTrial(mm, Hm, Am), !1)))
      }
      spoilRungTrial(mm, Hm, Um) {
        "confirm" === mm.kind ? this.unjudgedDown(mm.from, Um) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Um + Sm), this.watchAt(mm.from), this.setStep(mm.from, Hm, Um, "spoiled")
      }
      gpuBoundBarMet(mm, Hm) {
        const {
          keepGain: Um,
          cleanShare: dm,
          cleanKeepGain: xm
        } = qm;
        return mm >= Hm * Um || mm >= this.lastTargetFps * dm && mm >= Hm * xm
      }
      recheckWhenSlow(mm, Hm, Um, dm) {
        const xm = this.rungSlow;
        if (!Um.dropping) return xm.reset(), !1;
        if (xm.add(mm, Hm, Um), xm.windows < qm.releaseDropWindows || dm < this.recheckUntilMs) return !1;
        const Am = xm.fps(),
          Dm = this.step;
        return this.watchAt(Dm), this.phase = {
          kind: "recheck",
          from: Dm,
          rungFps: Am,
          cause: xm.cause(Am),
          judged: new Im
        }, this.setStep(Dm - 1, Am, dm, "recheck"), !0
      }
      probeBarMet(mm, Hm) {
        return 0 === this.probeShare || 0 === Hm || mm >= Math.min(Hm, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const mm = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((mm, Hm) => mm - Hm)),
          Hm = mm.length >> 1;
        return 0 === mm.length ? 0 : mm.length % 2 === 1 ? mm[Hm] : (mm[Hm - 1] + mm[Hm]) / 2
      }
      waitOver(mm) {
        return !(0 === this.step && null !== this.noGain && mm < this.noGain.untilMs) && mm >= this.downUntilMs[this.step]
      }
      keptAfterDip(mm) {
        return this.keptFps[mm] > 0
      }
      keepDown(mm, Hm, Um, dm, xm) {
        let Am = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = dm;
        const Dm = this.lenientUpFps[mm];
        Dm > 0 && xm - this.lenientUpAtMs[mm] < Mm.lenientFailMs && Hm * Mm.recoverGain >= Dm && this.failTrial(mm, xm), this.downBackoffMs[mm] = 0, this.noGainFps[mm] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Am && this.record(xm, Um, "down_kept"), 0 === mm && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Gh(this.step)
      }
      noGainFrom(mm, Hm, Um, dm) {
        var xm, Am;
        let {
          from: Dm,
          fromFps: Bm,
          early: Pm
        } = mm, Lm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const Fm = 0 === Dm && this.storesNoGain,
          hm = Fm ? null !== (xm = null === (Am = this.noGain) || void 0 === Am ? void 0 : Am.backoffMs) && void 0 !== xm ? xm : 0 : this.downBackoffMs[Dm],
          bm = 0 === hm ? Sm : Pm ? hm : Math.min(2 * hm, rm),
          am = Math.max(Bm, Hm);
        this.downBackoffMs[Dm] = bm, this.downUntilMs[Dm] = Um + bm, this.noGainFps[Dm] = am, Fm && (this.noGain = {
          untilMs: Um + bm,
          backoffMs: bm,
          fps: am
        }, this.hooks.noGain(this.noGain)), this.watchAt(Dm), this.setStep(Dm, Hm, Um, Lm, dm)
      }
      spoilTrial(mm, Hm, Um) {
        mm.probe && (this.probeUntilMs[this.step] = Um + Mm.failWaitsMs[0]), this.watchAt(mm.from), this.setStep(mm.from, Hm, Um, "spoiled")
      }
      failTrialOf(mm, Hm, Um) {
        if (!mm.probe) return void this.failUp(this.step, mm.from, Hm, Um);
        const dm = Mm.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Um + dm[Math.min(++this.probeFailures[this.step], dm.length) - 1], this.watchAt(mm.from), this.setStep(mm.from, Hm, Um, "up_failed")
      }
      failUp(mm, Hm, Um, dm) {
        this.failTrial(mm, dm), this.watchAt(Hm), this.setStep(Hm, Um, dm, "up_failed")
      }
      failTrial(mm, Hm) {
        this.climbing = !1, this.lenientUpFps[mm] = 0;
        const Um = Mm.failWaitsMs;
        this.upUntilMs[mm] = Hm + Um[Math.min(++this.upFailures[mm], Um.length) - 1], this.hooks.upFailed(mm)
      }
      watchAt(mm) {
        this.phase = {
          kind: "watch"
        }, this.climbed = mm === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(mm, Hm, Um, dm, xm) {
        const Am = mm !== this.step;
        Am && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = mm, this.record(Um, Hm, dm, xm), Am ? (this.slowStartMs = -1, this.resized(Um), this.hooks.changed(mm, this.log[this.log.length - 1])) : void 0 !== xm && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(mm, Hm, Um, dm) {
        64 === this.log.length && this.log.shift();
        const xm = {
          atMs: mm,
          step: this.step,
          fps: Math.round(10 * Hm) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Um
        };
        void 0 !== dm && (xm.evidence = dm), this.log.push(xm)
      }
    }
    var Em = Um(39929),
      Vm = Um(950),
      Wm = Um(876);
    const Om = ["target", "chosen", "stopped", "next_game"],
      fm = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const Gm = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function wm(mm) {
      var Hm;
      const Um = Math.floor(mm + 1e-6),
        dm = null !== (Hm = Gm[Um]) && void 0 !== Hm ? Hm : "many";
      return mm - Um < .001 ? dm : `${dm} plus`
    }

    function Ym(mm) {
      let {
        fps: Hm,
        targetFps: Um
      } = mm;
      if (null === Hm || null === Um || Um <= 0) return "fps unread";
      const {
        cleanShare: dm,
        dropShare: xm
      } = Lm.d.target;
      return Hm >= Um * dm ? "fps at target" : Hm < Um * xm ? "fps dropping" : "fps near target"
    }

    function im(mm) {
      let {
        dpr: Hm,
        displayScale: Um
      } = mm;
      return null === Um ? "display scale none" : Math.abs(Hm - Um) < .001 ? "display scale same" : "display scale zoomed"
    }

    function mH() {
      var mm, Hm;
      if ("undefined" === typeof document) return !1;
      const Um = document;
      return null !== (null !== (mm = null !== (Hm = Um.fullscreenElement) && void 0 !== Hm ? Hm : Um.webkitFullscreenElement) && void 0 !== mm ? mm : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const HH = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(mm) {
        const Hm = !Om.includes(mm) && !fm.includes(mm);
        return !(this.sent.has(mm) || Hm && this.governorSent >= 3) && (this.sent.add(mm), Hm && this.governorSent++, !0)
      }
    };
    var UH = Um(39933);
    const dH = 0,
      xH = 1;
    class AH {
      constructor(mm, Hm, Um, dm) {
        this.Gh = mm, this.target = Hm, this.now = Um, this.hooks = dm, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(mm, Hm) {
        var Um, dm;
        const xm = null !== (Um = null === (dm = this.Gh) || void 0 === dm ? void 0 : dm.sharpness) && void 0 !== Um ? Um : "coarse_once";
        !mm && Hm && this.hooks.mark("coarse_once" === xm ? "steady_open_unpicked" : "coarse" === xm ? "steady_open_coarse" : "steady_open_sharp"), (mm || "coarse_once" !== xm) && this.hold(!0)
      }
      window(mm) {
        let {
          windows: Hm,
          masked: Um,
          dropping: dm
        } = mm;
        const xm = Um ? 0 : Hm;
        this.held ? this.watchPick(xm, dm) : (this.all += Hm, this.clean += xm, null === this.trial ? (this.run = dm ? this.run + Hm : 0, this.runClean = dm ? this.runClean + xm : 0) : this.trial.clean += xm)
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
        const Hm = this.trialRead();
        this.trial = null, "no_gain" === mm && Hm ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var mm;
        if (this.held) return;
        const Hm = this.trialRead();
        if (this.trial = null, !Hm) return void this.unread();
        const Um = "coarse_once" === (null === (mm = this.Gh) || void 0 === mm ? void 0 : mm.sharpness);
        this.store(Um ? "coarse" : "coarse_once"), this.hooks.mark(Um ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Um)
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
        this.Gh = {
          target: this.target,
          at: this.now(),
          sharpness: mm
        }, this.hooks.store(this.Gh)
      }
      watchPick(mm, Hm) {
        var Um;
        const dm = null === (Um = this.Gh) || void 0 === Um ? void 0 : Um.sharpness;
        if (!this.settled || "sharp" !== dm && "sharp_no_gain" !== dm) return;
        if (this.bad = Math.max(0, this.bad + (Hm ? mm : -3 * mm)), this.bad < 60) return;
        const xm = "sharp_no_gain" === dm;
        this.store(xm ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(xm ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var DH = Um(6878),
      BH = Um(3280),
      PH = Um(6704),
      LH = Um(7559),
      FH = Um(7567);
    const hH = Lm.d.windows.windowMs,
      bH = Lm.d.target.maxFps * Lm.d.target.dropShare;
    class aH {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(mm, Hm, Um) {
        const dm = mm - this.lastMs;
        if (this.lastMs = mm, this.startMs < 0 || dm > 15e3) return this.startMs = Hm ? mm : -1, this.drawn = 0, void(this.lowMs = 0);
        if (Um && (this.lowMs += dm), !Hm) return;
        this.drawn++;
        const xm = mm - this.startMs;
        xm < hH || ((0, FH.c)(xm, 1e3 * this.drawn / xm < bH, this.lowMs), this.startMs = mm, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var kH = Um(1603),
      RH = Um(906);
    const lH = "autoGraphics",
      IH = "autoGraphicsProbe",
      NH = 6048e5,
      sH = "startScale";

    function pH() {
      return (0, Pm.V)(xm.d.get("clientEscMenuOptions").pixelScale) * (0, Pm.P)()
    }

    function MH() {
      return (0, Fm.e)() || (0, Rm.f)()
    }

    function KH() {
      return (0, Fm.j)() && !(0, Rm.f)()
    }

    function QH() {
      const mm = pH(),
        Hm = (0, Pm.x)(mm);
      if (MH()) return function(mm, Hm) {
        const Um = wH(mm, Hm) + 1;
        return mm.slice(Um < mm.length ? Um : 0)
      }(Hm, mm);
      if (KH()) {
        const Um = wH(Hm, mm);
        return Hm.slice(Um, Um + 2)
      }
      return cH() ? (0, hm.p)(Hm, mm) : null === (0, Fm.h)() ? Hm : Hm.slice(wH(Hm, mm))
    }

    function qH() {
      return MH() || KH() || (0, km.g)()
    }

    function cH() {
      return (0, hm.w)() && !qH()
    }

    function vH(mm) {
      return null === (0, hm.j)() || qH() ? null : (0, hm.d)((0, Pm.x)(mm), mm)
    }
    let XH = null,
      tH = -1;
    const jH = new Set;

    function ZH(mm, Hm) {
      jH.has(mm) || (jH.add(mm), (0, kH.p)(Hm))
    }
    let CH = null;

    function nH() {
      if (null === CH) {
        const mm = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Hm,
            weakKeepShare: Um
          } = Lm.d.probe;
        if (null === mm) CH = 0;
        else {
          const dm = Number(mm),
            xm = 1 === dm ? (0, BH.f)() ? Um : Hm : dm > .5 && dm < 1 ? dm : 0;
          0 !== dm && 0 === xm && console.warn(`?stepProbe=${mm} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), CH = xm
        }
      }
      return CH
    }

    function oH() {
      return nH() > 0 ? IH : lH
    }

    function zH() {
      const mm = lm.f.getItem(oH());
      return "object" !== typeof mm || null === mm || "string" !== typeof mm.gpu ? null : mm
    }

    function JH(mm) {
      return {
        untilEpochMs: Date.now() + (mm.untilMs - performance.now()),
        backoffMs: mm.backoffMs,
        fps: mm.fps
      }
    }

    function uH(mm) {
      return void 0 === mm || "number" !== typeof mm.fps ? null : {
        untilMs: performance.now() + (mm.untilEpochMs - Date.now()),
        backoffMs: mm.backoffMs,
        fps: mm.fps
      }
    }
    let TH = null;

    function eH() {
      if (null === TH) {
        const mm = new URLSearchParams(window.location.search).get("msaa");
        TH = xm.d.get("clientEscMenuOptions").antiAliasing && ("0" === mm || "1" !== mm && (!(0, Bm.e)("antiAliasing") && (0, BH.f)() || !(0, Bm.e)("antiAliasing") && (0, Rm.f)()))
      }
      return TH
    }

    function SH() {
      return eH() || (0, DH.j)()
    }

    function rH(mm) {
      const Hm = "number" === typeof mm ? Date.now() - mm : -1;
      return Hm >= 0 && Hm < NH
    }
    let gH = null;

    function yH() {
      return gH ??= (0, Am.getDeviceDefaultPixelScale)(), EH(gH)
    }

    function EH(mm) {
      const Hm = xm.d.get("clientEscMenuOptions");
      return Hm.pixelSmoothing && !(0, Bm.e)("pixelScale") && Hm.pixelScale === mm
    }

    function VH() {
      var mm;
      const Hm = null === (mm = zH()) || void 0 === mm ? void 0 : mm.steady;
      return (null === Hm || void 0 === Hm ? void 0 : Hm.target) === pH() && rH(Hm.at) ? Hm : null
    }

    function WH() {
      return LH.c.isHeld() || PH.b.isHeld()
    }
    let OH = null,
      fH = 0;

    function GH() {
      if (null === OH || fH !== pH()) {
        var mm;
        fH = pH();
        const Um = Number(null !== (mm = new URLSearchParams(window.location.search).get(sH)) && void 0 !== mm ? mm : ""),
          dm = QH();
        if (Um > 0 && Um <= 1) OH = (0, Pm.K)(dm, dm[0] / Um);
        else if (KH()) OH = Math.min("coarse" === (null === (Hm = VH()) || void 0 === Hm ? void 0 : Hm.sharpness) ? xH : dH, dm.length - 1);
        else {
          const mm = zH(),
            Hm = wH(dm, pH()),
            Um = !(0, BH.k)() && rH(null === mm || void 0 === mm ? void 0 : mm.heldAt) && (null === mm || void 0 === mm ? void 0 : mm.heldTarget) === pH() ? null === mm || void 0 === mm ? void 0 : mm.heldN : void 0;
          OH = "number" === typeof Um ? Math.min(Hm, (0, Pm.K)(dm, Um)) : Hm
        }
      }
      var Hm;
      return OH
    }

    function wH(mm, Hm) {
      return (0, Pm.K)(mm, (0, Pm.L)(Hm))
    }

    function YH(mm, Hm) {
      var Um;
      const dm = Hm.indexOf(null !== (Um = mm.failedUpN) && void 0 !== Um ? Um : -1);
      return dm >= 0 && rH(mm.failedUpAt) ? {
        step: dm,
        untilMs: performance.now() + Lm.d.stepUp.failWaitsMs[0]
      } : null
    }
    let iH = null;
    const mU = new Em.d;
    let HU = !1,
      UU = "";
    const dU = new Set;

    function xU() {
      for (const mm of dU) mm()
    }

    function AU() {
      return HU ? null : (QU(), null === iH ? (null !== gH || null !== (0, Am.peekGpuVendor)() ? yH() : EH(1)) ? GH() : null : yH() ? iH.currentStep() : null)
    }

    function DU() {
      const mm = function(mm) {
        return am() ? bm ? (0, hm.s)(mm) : (0, Pm.L)(mm) : null
      }(pH());
      if (null !== mm) return mm === BU() ? null : mm;
      const Hm = AU();
      if (null === Hm) return null;
      const Um = QH(),
        dm = Um[Math.min(Hm, Um.length - 1)];
      return dm === BU() ? null : dm
    }

    function BU() {
      return (0, Pm.F)(xm.d.get("clientEscMenuOptions").pixelScale, (0, Pm.P)())
    }

    function PU() {
      if (KH()) return QH()[GH()];
      if (!MH()) return BU();
      const mm = QH();
      return mm[wH(mm, pH())]
    }

    function LU() {
      const mm = null === iH || am() ? null : DU();
      return null !== mm && mm !== PU()
    }

    function FU() {
      const mm = null === iH || am() ? null : DU();
      return null !== mm && mm > PU()
    }

    function hU() {
      xU(), XU("chosen", cU())
    }

    function bU(mm) {
      return dU.add(mm), () => {
        dU.delete(mm)
      }
    }

    function aU(mm, Hm, Um) {
      var xm;
      if (null !== iH || HU || (0, BH.k)()) return;
      const Am = (0, UH.g)(mm, Hm, Um);
      null !== Am && ((0, BH.l)(Am.vendor), (0, Rm.m)(), "" !== Am.renderer && (0, dm.C)(Am.vendor, Am.renderer)), UU = `${mm}:${(null===Am||void 0===Am?void 0:Am.renderer)||(null===Am||void 0===Am?void 0:Am.vendor)||""}`, (null === (xm = zH()) || void 0 === xm ? void 0 : xm.gpu) !== UU && (lm.f.setItem(oH(), {
        gpu: UU
      }), OH = null), KU(), qU.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var mm, Hm;
          null === (mm = XH) || void 0 === mm || mm.stop(), null === (Hm = iH) || void 0 === Hm || Hm.hidden()
        } catch (Um) {
          eU("hidden", Um), console.error("The quality steps stopped", Um)
        }
      }))
    }
    let kU = 0,
      RU = !0,
      lU = !0,
      IU = null,
      NU = "";

    function sU() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function pU() {
      null !== IU && null !== iH && (OH = null, IU.reopens() && (KU(iH.refresh), XU("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function MU(mm) {
      lU && tU(mm)
    }

    function KU(mm) {
      var Hm;
      const Um = null !== (Hm = zH()) && void 0 !== Hm ? Hm : {
          gpu: UU
        },
        dm = QH();
      kU = pH();
      const xm = GH(),
        Dm = KH();
      RU = !Dm && dm[0] === (0, Pm.x)(kU)[0] && null === (0, Fm.h)(), lU = !Dm && !(0, Rm.f)();
      const Bm = function(mm, Hm, Um) {
          const dm = mm.length - 1;
          if (!(0, Am.isMobile)()) return (0, km.g)() ? dm : Math.max(Um, (0, Pm.q)(mm, Hm));
          const xm = (0, Pm.K)(mm, (0, Pm.L)(Hm));
          return nH() > 0 && (0, BH.f)() ? dm : Math.min(dm, Math.max(Um, xm + Lm.d.pixels.mobileRungsBelowStart))
        }(dm, kU, xm),
        bm = function(mm, Hm) {
          return cH() && (0, hm.f)((0, Pm.x)(Hm), Hm) ? mm.length - 1 : null
        }(dm, kU);
      tH = null !== bm && void 0 !== bm ? bm : -1, XH ??= null === (0, hm.j)() ? null : new aH;
      const am = mm => {
        const Hm = function(mm, Hm) {
          let {
            why: Um,
            step: dm,
            evidence: xm
          } = mm;
          if (null === Hm) return null;
          if ("down" === Um) return dm === Hm ? "floor_tried" : null;
          if (void 0 === xm) return null;
          switch (Um) {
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
        }(mm, bm);
        null !== Hm && ZH(Hm, {
          milestone: "desktop_floor_step",
          value: Hm,
          atMs: performance.now()
        })
      };
      iH = new ym({
          changed: (mm, Hm) => {
            var Um;
            null === (Um = IU) || void 0 === Um || Um.changed(Hm.why), xU(), XU(Hm.why, vU(Hm)), am(Hm)
          },
          judged: mm => {
            XU(mm.why, vU(mm), !0), am(mm)
          },
          slow: mm => {
            let {
              gpuBusy: Hm,
              gpuTimed: Um,
              mainShare: dm
            } = mm;
            ZH("slow", {
              milestone: "desktop_floor_slow",
              value: (0, RH.wc)(Hm, Um, dm),
              atMs: performance.now()
            })
          },
          Gh: () => {
            var mm;
            null === (mm = IU) || void 0 === mm || mm.keptCoarse(), MU({
              heldN: void 0
            })
          },
          held: mm => {
            var Hm;
            const Um = QH()[mm],
              dm = {
                heldN: Um,
                heldAt: Date.now(),
                heldTarget: pH()
              };
            (null === (Hm = zH()) || void 0 === Hm ? void 0 : Hm.failedUpN) === Um && (dm.failedUpN = void 0), MU(dm)
          },
          upFailed: mm => {
            MU({
              failedUpN: QH()[mm],
              failedUpAt: Date.now()
            })
          },
          noGain: mm => {
            tU({
              noGain: null === mm ? void 0 : JH(mm)
            })
          },
          window: mm => {
            var Hm;
            null === (Hm = IU) || void 0 === Hm || Hm.window(mm)
          },
          decided: () => {
            var mm;
            null === (mm = IU) || void 0 === mm || mm.settle()
          },
          stopped: () => {
            var mm;
            null === (mm = IU) || void 0 === mm || mm.stopped()
          }
        }, {
          lowest: Bm,
          startStep: xm,
          noGain: RU ? uH(Um.noGain) : null,
          storesNoGain: RU,
          upWait: Dm ? null : YH(Um, dm),
          probeShare: nH(),
          fpsCap: (0, Fm.h)(),
          gpuBoundRung: bm,
          gpuBoundOnly: "floor075_gpu" === (0, hm.j)(),
          causeStep: vH(kU),
          refresh: mm
        }), mU.reset(), IU = null, Dm && function(mm, Hm) {
          IU = new AH(VH(), pH(), Date.now, {
            store: mm => {
              tU({
                steady: mm
              })
            },
            mark: mm => {
              ZH(mm.startsWith("steady_open_") ? "steady_open" : mm, {
                milestone: "steady_picture",
                value: mm,
                atMs: performance.now()
              })
            },
            hold: () => {
              mm.hold()
            }
          }), NU = sU(), IU.start(Hm === dH, yH())
        }(iH, Bm),
        function(mm) {
          const Hm = {
            get step() {
              return mm.currentStep()
            },
            get n() {
              var mm;
              return null !== (mm = DU()) && void 0 !== mm ? mm : BU()
            },
            get scale() {
              var mm;
              return (0, Pm.x)(pH())[0] / (null !== (mm = DU()) && void 0 !== mm ? mm : BU())
            },
            get msaaOff() {
              return SH()
            },
            get probeShare() {
              return nH()
            },
            log: mm.log,
            windows: mm.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Hm,
            configurable: !0
          })
        }(iH), xU()
    }

    function QU() {
      if (null !== iH && pH() !== kU) {
        const mm = cU();
        OH = null, KU(), XU("target", mm)
      }
    }
    const qU = new class {
      constructor(mm, Hm) {
        this.send = mm, this.read = Hm, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dm = this.last;
        null !== dm && this.guarded((() => {
          const xm = this.read();
          if (Um || xm.n !== dm.n || xm.target !== dm.target) {
            const Um = "target" === mm && xm.pixelScale !== dm.pixelScale ? "chosen" : mm;
            this.send({
              fromN: dm.n,
              toN: xm.n,
              fromTarget: dm.target,
              toTarget: xm.target,
              pixelScale: xm.pixelScale,
              why: Um,
              ...Hm
            })
          }
          this.last = xm
        }))
      }
      guarded(mm) {
        try {
          mm()
        } catch (Hm) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", Hm)
        }
      }
    }((function(mm) {
      try {
        if (!HH.take(mm.why)) return;
        const Hm = function(mm) {
            var Hm;
            return {
              ...mm,
              dpr: (0, Pm.m)(),
              displayScale: null !== (Hm = (0, Vm.c)()) && void 0 !== Hm ? Hm : null,
              fullscreen: mH(),
              iframe: (0, Wm.i)(),
              pageMs: performance.now()
            }
          }(mm),
          dm = function(mm) {
            const {
              fromN: Hm,
              toN: Um,
              why: dm,
              fullscreen: xm,
              iframe: Am
            } = mm;
            return [`pixel n ${wm(Hm)} to ${wm(Um)}`, dm, Ym(mm), im(mm), "fullscreen " + (xm ? "yes" : "no"), "iframe " + (Am ? "yes" : "no")].join(", ")
          }(Hm),
          xm = function(mm) {
            return {
              why: mm.why,
              fps: null === mm.fps ? "unread" : "read",
              displayScale: null === mm.displayScale ? "none" : "measured",
              fullscreen: String(mm.fullscreen),
              iframe: String(mm.iframe)
            }
          }(Hm),
          Am = function(mm) {
            const Hm = {
              fromN: mm.fromN,
              toN: mm.toN,
              fromTarget: mm.fromTarget,
              toTarget: mm.toTarget,
              pixelScale: mm.pixelScale,
              dpr: mm.dpr,
              pageMinutes: Math.round(mm.pageMs / 6e4 * 100) / 100
            };
            null !== mm.fps && (Hm.fps = mm.fps), null !== mm.targetFps && (Hm.targetFps = mm.targetFps), null !== mm.displayScale && (Hm.displayScale = mm.displayScale);
            const Um = mm.evidence;
            return void 0 !== Um && (null !== Um.gain && (Hm.trialGain = Um.gain), Hm.heldFrames = Um.heldFrames, Hm.gpuTimed = Um.gpuTimed, null !== Um.mainShare && (Hm.mainShare = Um.mainShare), null !== Um.afterGain && (Hm.afterGain = Um.afterGain), null !== Um.gpuBusy && (Hm.gpuBusy = Um.gpuBusy)), Hm
          }(Hm);
        Promise.all([Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(172), Um.e(306)]).then((() => Um(42636))).then((mm => {
          let {
            reportPixelNChange: Um
          } = mm;
          Um(Hm.why, dm, xm, Am)
        })).catch((mm => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", mm)
        }))
      } catch (Hm) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", Hm)
      }
    }), (() => {
      var mm;
      const Hm = (0, Pm.V)(xm.d.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (mm = DU()) && void 0 !== mm ? mm : BU(),
        target: pH(),
        pixelScale: Hm,
        auto: yH()
      }
    }));

    function cU() {
      var mm, Hm, Um, dm, xm;
      return {
        fps: null !== (mm = null === (Hm = iH) || void 0 === Hm || null === (Um = Hm.windows.at(-1)) || void 0 === Um ? void 0 : Um.fps) && void 0 !== mm ? mm : null,
        targetFps: null !== (dm = null === (xm = iH) || void 0 === xm ? void 0 : xm.lastTarget()) && void 0 !== dm ? dm : null
      }
    }

    function vU(mm) {
      const Hm = {
        fps: "left" === mm.why ? null : mm.fps,
        targetFps: mm.targetFps
      };
      return void 0 !== mm.evidence && (Hm.evidence = mm.evidence), Hm
    }

    function XU(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== iH && pH() !== kU || qU.note(mm, Hm, Um)
    }

    function tU(mm) {
      lm.f.setItem(oH(), {
        ...zH(),
        ...mm,
        gpu: UU
      })
    }
    let jU = 0,
      ZU = 0,
      CU = 0,
      nU = !1;

    function oU() {
      jU++
    }

    function zU(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (QU(), null === iH) return;
      mm - CU >= 1e3 && (nU = jU - ZU > Lm.d.sceneChange.meshesPerSecond, ZU = jU, CU = mm);
      const xm = yH(),
        Am = qU.lastAuto();
      var Bm;
      if (null !== Am && xm !== Am && XU("chosen", cU()), WH() || am()) return null === (Bm = XH) || void 0 === Bm || Bm.stop(), void iH.paused(mm);
      const Pm = Um && !document.hidden;
      null !== XH && (Pm ? XH.frame(mm, Hm, xm && iH.currentStep() === tH) : XH.stop()), iH.frame(mm, Hm, Pm && xm, nU || dm > 0 || (0, Dm.o)())
    }

    function JU() {
      var mm, Hm;
      return null !== (mm = null === (Hm = iH) || void 0 === Hm ? void 0 : Hm.wantsCause()) && void 0 !== mm && mm
    }

    function uU(mm, Hm) {
      var Um;
      mm >= 0 && (null === (Um = iH) || void 0 === Um || Um.mainWork(mm, Hm))
    }

    function TU(mm, Hm) {
      mU.read(mm, Hm) && null !== iH && iH.gpuFrames(mU.timed, mU.us)
    }

    function eU(mm, Hm) {
      if (HU) return;
      HU = !0;
      const dm = cU();
      null !== iH && (iH = null, IU = null, RU && tU({
        noGain: void 0
      }));
      try {
        xU()
      } catch (xm) {
        console.error("The quality steps' resize to the player's n failed", xm)
      }
      XU("stopped", dm), Promise.all([Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(172), Um.e(306)]).then((() => Um(42636))).then((Um => {
        let {
          reportQualityStepsThrew: dm
        } = Um;
        dm(mm, Hm)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", mm)
      }))
    }

    function SU() {
      var mm;
      null === (mm = iH) || void 0 === mm || mm.resized(performance.now()), null === IU || null === iH || WH() || sU() === NU || (NU = sU(), iH.hidden(), IU.disturbed())
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);