export const id = 287;
export const ids = [287];
export const modules = {
  39274: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => St,
      k: () => kt
    });
    const kt = 64,
      St = 1e6;
    class Nt {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(tt, rt) {
        const Bt = tt - this.timedTotal >>> 0,
          Nt = rt - this.usTotal >>> 0,
          gt = this.primed;
        return this.timedTotal = tt, this.usTotal = rt, this.primed = !0, !(!gt || Bt > kt || Nt > Bt * St) && (this.timed = Bt, this.us = Nt, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39267: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => sr,
      h: () => NB,
      j: () => jB,
      n: () => OB,
      r: () => cB,
      v: () => PB,
      x: () => hB,
      B: () => mB,
      C: () => tB,
      D: () => kB,
      F: () => SB,
      J: () => LB,
      L: () => bB,
      N: () => gB
    });
    var kt = Bt(969),
      St = Bt(13),
      Nt = Bt(112),
      gt = Bt(2127),
      Lt = Bt(7067),
      Yt = Bt(6178),
      Dt = Bt(6182),
      dt = Bt(6167),
      xt = Bt(6162),
      nt = Bt(6176);
    new Map, new Set;
    Bt(6710);
    let Ut = null;

    function Mt() {
      return null !== Ut && !(0, Nt.isMobile)()
    }
    var it = Bt(6187),
      Wt = Bt(6191),
      ft = Bt(31);
    class Kt {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(tt, rt, Bt) {
        this.windows += rt, this.fpsSum += tt * rt, this.minFps = Math.min(this.minFps, tt), this.masked ||= Bt.masked, Bt.masked || (this.clean += rt, this.cleanFpsSum += tt * rt, this.cleanMinFps = Math.min(this.cleanMinFps, tt)), this.held += Bt.held, this.mainMs += Bt.mainMs, this.mainSpanMs += Bt.mainSpanMs, Bt.masked || (this.gpuTimed += Bt.gpuTimed, this.gpuUs += Bt.gpuUs, this.cleanMainMs += Bt.mainMs, this.cleanMainSpanMs += Bt.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(tt) {
        return this.gpuTimed >= Dt.d.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * tt * 100) / 100 : null
      }
      cause(tt) {
        const [rt, Bt] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(tt),
          gpuTimed: this.gpuTimed,
          mainShare: Bt > 0 ? Math.round(100 * Math.min(1, rt / Bt)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: Zt,
      target: Xt,
      stepDown: Qt,
      stepUp: wt,
      noGain: ht,
      probe: Ot,
      gpuBoundStep: jt
    } = Dt.d, Pt = 1e3 / 60 * 1.08, ct = 1e3 / 55, bt = 1e3 / 45, mt = 1e3 / 30 * .92, yt = 1e3 / 30 * 1.08;
    class Ft {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(tt, rt) {
        const Bt = tt - this.lastMs;
        this.lastMs = tt;
        const kt = function(tt) {
          if (tt <= 0 || tt > 100) return -1;
          if (tt <= Pt) return 0;
          if (tt >= ct && tt <= bt) return 1;
          return tt >= mt && tt <= yt ? 2 : -1
        }(Bt);
        0 === kt && 2 === this.runBand && rt && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), kt !== this.runBand && (this.runBand = kt, this.runLength = 0), kt < 0 || ++this.runLength < 3 || (0 === kt ? this.votes60++ : 1 === kt ? (this.votesMid++, this.sumMidMs += Bt) : (this.votes30++, rt && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function pt(tt, rt, Bt) {
      const {
        fast: kt,
        masked: St,
        longFrame: Nt,
        paced: gt
      } = tt;
      return !Nt && (kt && !gt || rt) ? St && !Bt ? "hold" : "rise" : St ? tt.dropping ? "break" : "hold" : (Nt ? kt || rt : kt && !Bt) ? "hold" : "break"
    }
    const st = Zt.windowMs,
      Ct = Zt.settleMs,
      Vt = Zt.graceMs,
      Tt = Zt.minIntervals,
      ut = 1e3 * Tt / st,
      Jt = Math.floor(1e4 / st),
      At = ht.backoffMs,
      qt = ht.maxMs;

    function zt(tt, rt) {
      return rt > 0 ? Math.round(tt / rt * 1e3) / 1e3 : 0
    }
    class lt {
      constructor(tt, rt) {
        let {
          lowest: Bt,
          startStep: kt = 0,
          noGain: St = null,
          storesNoGain: Nt = !0,
          upWait: gt = null,
          probeShare: Lt = 0,
          fpsCap: Yt = null,
          gpuBoundRung: Dt = null,
          gpuBoundOnly: dt = !1,
          causeStep: xt = null
        } = rt;
        this.hooks = tt, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new Kt, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Ot.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Ft, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new Kt, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.gpuBoundRung = null !== Dt && void 0 !== Dt ? Dt : -1, this.gpuBoundOnly = dt, this.causeStep = null !== xt && void 0 !== xt ? xt : -1, this.maxFps = Math.min(Xt.maxFps, null !== Yt && void 0 !== Yt ? Yt : Xt.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Bt, this.probeShare = Lt, this.step = Math.min(kt, Bt), this.storesNoGain = Nt, this.noGain = Nt ? St : null, this.climbing = this.step > 0;
        const nt = Bt + 1;
        this.downUntilMs = new Array(nt).fill(0), this.downBackoffMs = new Array(nt).fill(0), this.noGainFps = new Array(nt).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(nt).fill(0), this.lenientUpFps = new Array(nt).fill(0), this.lenientUpAtMs = new Array(nt).fill(0), this.upFailures = new Array(nt).fill(0), this.upUntilMs = new Array(nt).fill(0), this.probeFailures = new Array(nt).fill(0), this.probeUntilMs = new Array(nt).fill(0), null !== gt && gt.step >= 0 && gt.step < nt && (this.upUntilMs[gt.step] = gt.untilMs)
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
      gpuFrames(tt, rt) {
        this.windowGpuTimed += tt, this.windowGpuUs += rt
      }
      mainWork(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (rt ? this.ownMainMs += tt : this.pendingMainMs += tt)
      }
      frame(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(tt, Bt && !kt), !Bt) return void this.leave(tt);
        const St = tt - this.lastFrameMs,
          Nt = this.resizeStall(tt);
        if (St > 2e3 && !Nt && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = tt, this.quietUntilMs = Math.max(this.quietUntilMs, tt + Vt), this.graceUntilMs = tt + Vt, this.windowStartMs = -1, void(this.slowStartMs = -1);
        St > 500 && (this.hitch(tt), Nt && (this.slowStartMs = -1)), this.lastFrameMs = tt, tt >= this.quietUntilMs && this.countWindow(tt, rt, kt) || rt && tt >= this.graceUntilMs && this.countSlow(tt, kt)
      }
      countWindow(tt, rt, Bt) {
        if (this.windowStartMs < 0) return !!rt && (this.windowStartMs = tt, this.lastDrawnMs = tt, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Bt, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= Bt, !rt) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, tt - this.lastDrawnMs), this.lastDrawnMs = tt;
        const kt = tt - this.windowStartMs;
        if (kt < st) return !1;
        const St = this.windowIntervals,
          Nt = 1e3 * St / kt,
          gt = this.windowHeld,
          Lt = this.windowMaxIntervalMs,
          Yt = this.windowMasked;
        if (this.windowStartMs = -1, St < Tt) return !1;
        this.slowStartMs = -1;
        const Dt = this.targetFps();
        return this.decide(Nt, 1, {
          fast: Nt >= Dt * Xt.cleanShare,
          dropping: Nt < Dt * Xt.dropShare,
          masked: Yt,
          longFrame: Lt > Xt.cleanMaxIntervalMs,
          paced: gt > Xt.maxHeldFrames && Nt < .999 * Dt,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: gt,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? kt : 0
        }, tt), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(tt, rt) {
        if (this.slowStartMs < 0) return this.slowStartMs = tt, this.slowIntervals = 0, this.slowMasked = rt, void(this.slowMainMs = 0);
        this.slowMasked ||= rt, this.slowIntervals++;
        const Bt = tt - this.slowStartMs;
        if (Bt < 1e4) return;
        const kt = 1e3 * this.slowIntervals / Bt,
          St = this.slowMasked,
          Nt = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(tt, rt), kt < ut && (this.windowStartMs = -1, this.decide(kt, Jt, {
          fast: !1,
          dropping: !0,
          masked: St,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: Nt,
          mainSpanMs: this.wantsCause() ? Bt : 0
        }, tt))
      }
      resizeStall(tt) {
        return this.lastFrameMs - this.resizedMs <= Ct && tt - this.lastFrameMs <= 15e3
      }
      paused(tt) {
        this.refresh.frame(tt, !1), tt - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, tt + Vt), this.graceUntilMs = tt + Vt), this.lastFrameMs = tt, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(tt)
      }
      resized(tt) {
        this.resizedMs = tt, this.hitch(tt)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(tt) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(tt))
      }
      hitch(tt) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, tt + Ct)
      }
      left(tt) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const rt = this.phase;
        "watch" !== rt.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === rt.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, tt + At)), "down" !== rt.kind && "confirm" !== rt.kind || this.unjudgedDown(rt.from, tt), this.setStep(rt.from, 0, tt, "left"), "up" === rt.kind && (this.climbed = rt.fromClimbed))
      }
      unjudgedDown(tt, rt) {
        this.downUntilMs[tt] = rt + At, this.noGainFps[tt] = 0, 0 === tt && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, rt + At)
        })
      }
      decide(tt, rt, Bt, kt) {
        const {
          dropping: St,
          masked: Nt
        } = Bt;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: kt,
          step: this.step,
          fps: Math.round(10 * tt) / 10,
          windows: rt,
          masked: Nt,
          dropping: St
        });
        const gt = this.phase;
        switch (gt.kind) {
          case "watch": {
            Nt || 1 !== rt || (this.baseFps[this.baseNext] = tt, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const gt = !St && this.keptAfterDip(this.step) && tt >= this.keptFps[this.step] * wt.recoverGain;
            return void this.watch(tt, rt, pt(Bt, gt, !1), Bt, kt)
          }
          case "down": {
            const St = gt.judged;
            if (St.add(tt, rt, Bt), St.windows < Qt.judgeWindows) return;
            const Nt = St.fps(),
              Lt = Math.min(St.slowestFps(), gt.fromFps * Qt.keepGain);
            return void(gt.gpuBound ? this.judgeRung(gt, Nt, Lt, kt) : Nt >= gt.fromFps * Qt.keepGain ? this.keepDown(gt.from, gt.fromFps, Nt, Lt, kt) : this.noGainFrom(gt, Nt, kt))
          }
          case "confirm": {
            if (!this.judgingRungTrial(gt, tt, rt, Bt, jt.confirmWindows, kt)) return;
            const St = gt.judged.fps(),
              Nt = {
                ...gt.evidence,
                afterGain: zt(gt.rungFps, St)
              };
            return void(this.gpuBoundBarMet(gt.rungFps, St) ? (this.setStep(gt.from + 1, gt.rungFps, kt, "down_kept", Nt), this.keepDown(gt.from, gt.fromFps, gt.rungFps, gt.markFps, kt, !1)) : this.noGainFrom(gt, this.rungNoGainFps(gt.rungFps, gt.fromFps), kt, Nt, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(gt, tt, rt, Bt, jt.releaseTrialWindows, kt)) return;
            const St = gt.judged.fps(),
              Nt = {
                gain: zt(St, gt.rungFps),
                afterGain: null,
                ...gt.cause
              };
            if (St >= gt.rungFps * jt.releaseShare) this.keptFps[gt.from] = 0, this.noGainFrom({
              from: gt.from - 1,
              fromFps: St,
              early: !1
            }, gt.rungFps, kt, Nt, "released");
            else {
              const tt = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === tt ? At : Math.min(2 * tt, qt), this.recheckUntilMs = kt + this.recheckBackoffMs, this.watchAt(gt.from), this.setStep(gt.from, St, kt, "recheck_kept", Nt)
            }
            return
          }
          case "up": {
            const rt = this.keptAfterDip(gt.from),
              Lt = pt(Bt, rt && !St, !0);
            if ("hold" === Lt && (gt.maskedHolds += Nt ? 1 : 0, ++gt.holds <= wt.trialHoldWindows)) return;
            if ("rise" !== Lt) return Nt || "hold" === Lt && gt.maskedHolds > 0 ? this.spoilTrial(gt, tt, kt) : this.failTrialOf(gt, tt, kt), void(this.climbed = gt.fromClimbed);
            if (gt.fpsSum += tt, Nt || (gt.cleanJudged++, gt.cleanFpsSum += tt), ++gt.judged >= wt.trialWindows) {
              const Bt = gt.cleanJudged > 0,
                St = Bt ? gt.cleanFpsSum / gt.cleanJudged : gt.fpsSum / gt.judged;
              if (rt && !this.probeBarMet(St, gt.baseFps)) return Bt ? this.failTrialOf(gt, tt, kt) : this.spoilTrial(gt, tt, kt), void(this.climbed = gt.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: gt.from,
                heldWindows: 0,
                below: gt.fromClimbed
              }, this.lenientUpFps[this.step] = rt ? gt.fpsSum / gt.judged : 0, this.lenientUpAtMs[this.step] = kt, this.record(kt, tt, "up_kept")
            }
            return
          }
        }
      }
      watch(tt, rt, Bt, kt, St) {
        const {
          dropping: Nt,
          masked: gt
        } = kt, Lt = this.climbed;
        if (null !== Lt && !Nt && !gt && ++Lt.heldWindows >= wt.heldWindows && (this.climbed = null, this.record(St, tt, "held"), this.hooks.held(this.step)), Nt ? this.dropRun.add(tt, rt, kt) : this.dropRun.reset(), "hold" !== Bt && (this.cleanRun = "rise" === Bt ? this.cleanRun + 1 : 0), Nt ? this.probeQuiet = 0 : gt || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(tt, rt, kt, St)) return;
        const Yt = null !== this.climbed ? wt : Qt,
          Dt = this.dropRun;
        if (Dt.windows >= (Dt.masked ? Yt.maskedWindows : Yt.dropWindows)) {
          const rt = Dt.fps(),
            Bt = Dt.clean >= Qt.dropWindows && rt < this.noGainFps[this.step] * ht.heavierShare,
            kt = Dt.cause(rt);
          this.dropRun.reset();
          const Nt = this.climbed;
          if (this.step !== this.causeStep || null !== Nt || this.slowReported || (this.slowReported = !0, this.hooks.slow(kt)), null !== Nt) this.failUp(this.step, Nt.from, tt, St), this.climbed = Nt.below;
          else if (this.step < this.lowest && (Bt || this.waitOver(St))) {
            const tt = this.step + 1 === this.gpuBoundRung,
              Bt = tt ? this.rungBlock(kt) : null;
            var dt;
            if (null !== Bt) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], St + jt.cpuBoundWaitMs), void((null === (dt = this.log.at(-1)) || void 0 === dt ? void 0 : dt.why) !== Bt && this.setStep(this.step, rt, St, Bt, {
              gain: null,
              afterGain: null,
              ...kt
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: rt,
              early: !this.waitOver(St),
              judged: new Kt,
              gpuBound: tt,
              cause: kt
            }, this.setStep(this.step + 1, rt, St, "down")
          }
          return
        }
        const xt = this.step - 1;
        xt < 0 || St < this.upUntilMs[xt] || (this.cleanRun >= (this.climbing ? wt.climbWindows : wt.cleanWindows) ? this.tryUp(tt, St, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Ot.windows && this.baseCount > 0 && St >= this.probeUntilMs[xt] && this.tryUp(tt, St, "probe"))
      }
      rungBlock(tt) {
        let {
          mainShare: rt,
          gpuBusy: Bt
        } = tt;
        return null !== rt && rt >= jt.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Bt ? "gpu_unread" : Bt < jt.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(tt, rt, Bt) {
        const kt = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: kt,
          probe: "probe" === Bt,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, tt, rt, Bt)
      }
      judgeRung(tt, rt, Bt, kt) {
        const St = {
          gain: zt(rt, tt.fromFps),
          afterGain: null,
          ...tt.cause
        };
        if (!this.gpuBoundBarMet(rt, tt.fromFps)) return void this.noGainFrom(tt, this.rungNoGainFps(rt, tt.fromFps), kt, St);
        const {
          from: Nt,
          fromFps: gt,
          early: Lt
        } = tt;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: Nt,
          fromFps: gt,
          early: Lt,
          rungFps: rt,
          markFps: Bt,
          evidence: St,
          judged: new Kt
        }, this.setStep(Nt, rt, kt, "confirm", St)
      }
      rungNoGainFps(tt, rt) {
        return Math.min(tt, rt * Qt.keepGain)
      }
      judgingRungTrial(tt, rt, Bt, kt, St, Nt) {
        return Bt === Jt ? (this.spoilRungTrial(tt, rt, Nt), !1) : (tt.judged.add(rt, Bt, kt), !(tt.judged.windows < St) && (0 !== tt.judged.clean || (this.spoilRungTrial(tt, rt, Nt), !1)))
      }
      spoilRungTrial(tt, rt, Bt) {
        "confirm" === tt.kind ? this.unjudgedDown(tt.from, Bt) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Bt + At), this.watchAt(tt.from), this.setStep(tt.from, rt, Bt, "spoiled")
      }
      gpuBoundBarMet(tt, rt) {
        const {
          keepGain: Bt,
          cleanShare: kt,
          cleanKeepGain: St
        } = jt;
        return tt >= rt * Bt || tt >= this.lastTargetFps * kt && tt >= rt * St
      }
      recheckWhenSlow(tt, rt, Bt, kt) {
        const St = this.rungSlow;
        if (!Bt.dropping) return St.reset(), !1;
        if (St.add(tt, rt, Bt), St.windows < jt.releaseDropWindows || kt < this.recheckUntilMs) return !1;
        const Nt = St.fps(),
          gt = this.step;
        return this.watchAt(gt), this.phase = {
          kind: "recheck",
          from: gt,
          rungFps: Nt,
          cause: St.cause(Nt),
          judged: new Kt
        }, this.setStep(gt - 1, Nt, kt, "recheck"), !0
      }
      probeBarMet(tt, rt) {
        return 0 === this.probeShare || 0 === rt || tt >= Math.min(rt, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const tt = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((tt, rt) => tt - rt)),
          rt = tt.length >> 1;
        return 0 === tt.length ? 0 : tt.length % 2 === 1 ? tt[rt] : (tt[rt - 1] + tt[rt]) / 2
      }
      waitOver(tt) {
        return !(0 === this.step && null !== this.noGain && tt < this.noGain.untilMs) && tt >= this.downUntilMs[this.step]
      }
      keptAfterDip(tt) {
        return this.keptFps[tt] > 0
      }
      keepDown(tt, rt, Bt, kt, St) {
        let Nt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = kt;
        const gt = this.lenientUpFps[tt];
        gt > 0 && St - this.lenientUpAtMs[tt] < wt.lenientFailMs && rt * wt.recoverGain >= gt && this.failTrial(tt, St), this.downBackoffMs[tt] = 0, this.noGainFps[tt] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Nt && this.record(St, Bt, "down_kept"), 0 === tt && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Vx(this.step)
      }
      noGainFrom(tt, rt, Bt, kt) {
        var St, Nt;
        let {
          from: gt,
          fromFps: Lt,
          early: Yt
        } = tt, Dt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const dt = 0 === gt && this.storesNoGain,
          xt = dt ? null !== (St = null === (Nt = this.noGain) || void 0 === Nt ? void 0 : Nt.backoffMs) && void 0 !== St ? St : 0 : this.downBackoffMs[gt],
          nt = 0 === xt ? At : Yt ? xt : Math.min(2 * xt, qt),
          Ut = Math.max(Lt, rt);
        this.downBackoffMs[gt] = nt, this.downUntilMs[gt] = Bt + nt, this.noGainFps[gt] = Ut, dt && (this.noGain = {
          untilMs: Bt + nt,
          backoffMs: nt,
          fps: Ut
        }, this.hooks.noGain(this.noGain)), this.watchAt(gt), this.setStep(gt, rt, Bt, Dt, kt)
      }
      spoilTrial(tt, rt, Bt) {
        tt.probe && (this.probeUntilMs[this.step] = Bt + wt.failWaitsMs[0]), this.watchAt(tt.from), this.setStep(tt.from, rt, Bt, "spoiled")
      }
      failTrialOf(tt, rt, Bt) {
        if (!tt.probe) return void this.failUp(this.step, tt.from, rt, Bt);
        const kt = wt.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Bt + kt[Math.min(++this.probeFailures[this.step], kt.length) - 1], this.watchAt(tt.from), this.setStep(tt.from, rt, Bt, "up_failed")
      }
      failUp(tt, rt, Bt, kt) {
        this.failTrial(tt, kt), this.watchAt(rt), this.setStep(rt, Bt, kt, "up_failed")
      }
      failTrial(tt, rt) {
        this.climbing = !1, this.lenientUpFps[tt] = 0;
        const Bt = wt.failWaitsMs;
        this.upUntilMs[tt] = rt + Bt[Math.min(++this.upFailures[tt], Bt.length) - 1], this.hooks.upFailed(tt)
      }
      watchAt(tt) {
        this.phase = {
          kind: "watch"
        }, this.climbed = tt === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(tt, rt, Bt, kt, St) {
        const Nt = tt !== this.step;
        Nt && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = tt, this.record(Bt, rt, kt, St), Nt ? (this.slowStartMs = -1, this.resized(Bt), this.hooks.changed(tt, this.log[this.log.length - 1])) : void 0 !== St && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(tt, rt, Bt, kt) {
        64 === this.log.length && this.log.shift();
        const St = {
          atMs: tt,
          step: this.step,
          fps: Math.round(10 * rt) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Bt
        };
        void 0 !== kt && (St.evidence = kt), this.log.push(St)
      }
    }
    var ot = Bt(39274),
      et = Bt(978),
      Ht = Bt(883);
    const vt = ["target", "chosen", "stopped"],
      It = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const Gt = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Rt(tt) {
      var rt;
      const Bt = Math.floor(tt + 1e-6),
        kt = null !== (rt = Gt[Bt]) && void 0 !== rt ? rt : "many";
      return tt - Bt < .001 ? kt : `${kt} plus`
    }

    function Et(tt) {
      let {
        fps: rt,
        targetFps: Bt
      } = tt;
      if (null === rt || null === Bt || Bt <= 0) return "fps unread";
      const {
        cleanShare: kt,
        dropShare: St
      } = Dt.d.target;
      return rt >= Bt * kt ? "fps at target" : rt < Bt * St ? "fps dropping" : "fps near target"
    }

    function tr(tt) {
      let {
        dpr: rt,
        displayScale: Bt
      } = tt;
      return null === Bt ? "display scale none" : Math.abs(rt - Bt) < .001 ? "display scale same" : "display scale zoomed"
    }

    function rr() {
      var tt, rt;
      if ("undefined" === typeof document) return !1;
      const Bt = document;
      return null !== (null !== (tt = null !== (rt = Bt.fullscreenElement) && void 0 !== rt ? rt : Bt.webkitFullscreenElement) && void 0 !== tt ? tt : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const Br = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(tt) {
        const rt = !vt.includes(tt) && !It.includes(tt);
        return !(this.sent.has(tt) || rt && this.governorSent >= 3) && (this.sent.add(tt), rt && this.governorSent++, !0)
      }
    };
    var kr = Bt(39279),
      Sr = Bt(3094),
      Nr = Bt(6247),
      gr = Bt(7037),
      Lr = Bt(7039);
    const Yr = Dt.d.windows.windowMs,
      Dr = Dt.d.target.maxFps * Dt.d.target.dropShare;
    class dr {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(tt, rt, Bt) {
        const kt = tt - this.lastMs;
        if (this.lastMs = tt, this.startMs < 0 || kt > 15e3) return this.startMs = rt ? tt : -1, this.drawn = 0, void(this.lowMs = 0);
        if (Bt && (this.lowMs += kt), !rt) return;
        this.drawn++;
        const St = tt - this.startMs;
        St < Yr || ((0, Lr.d)(St, 1e3 * this.drawn / St < Dr, this.lowMs), this.startMs = tt, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var xr = Bt(1590),
      nr = Bt(928);
    const Ur = "autoGraphics",
      Mr = "autoGraphicsProbe",
      ir = 6048e5,
      Wr = "startScale";

    function fr() {
      return (0, Yt.O)(St.e.get("clientEscMenuOptions").pixelScale) * (0, Yt.G)()
    }

    function Kr() {
      return (0, xt.e)() || (0, Wt.h)()
    }

    function Zr() {
      const tt = fr(),
        rt = (0, Yt.u)(tt);
      return Kr() ? function(tt, rt) {
        const Bt = zr(tt, rt) + 1;
        return tt.slice(Bt < tt.length ? Bt : 0)
      }(rt, tt) : Xr() ? (0, nt.p)(rt, tt) : null === (0, xt.h)() ? rt : rt.slice(zr(rt, tt))
    }

    function Xr() {
      return !Kr() && (0, nt.r)() && !(0, it.i)()
    }

    function Qr(tt) {
      return null === (0, nt.k)() || Kr() || (0, it.i)() ? null : (0, nt.e)((0, Yt.u)(tt), tt)
    }
    let wr = null,
      hr = -1;
    const Or = new Set;

    function jr(tt, rt) {
      Or.has(tt) || (Or.add(tt), (0, xr.q)(rt))
    }
    let Pr = null;

    function cr() {
      if (null === Pr) {
        const tt = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: rt,
            weakKeepShare: Bt
          } = Dt.d.probe;
        if (null === tt) Pr = {
          share: (0, dt.f)() ? Bt : 0,
          byUrl: !1
        };
        else {
          const kt = Number(tt),
            St = 1 === kt ? (0, Sr.c)() ? Bt : rt : kt > .5 && kt < 1 ? kt : 0;
          0 !== kt && 0 === St && console.warn(`?stepProbe=${tt} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Pr = {
            share: St,
            byUrl: St > 0
          }
        }
      }
      return Pr
    }

    function br() {
      return cr().share
    }

    function mr() {
      return cr().byUrl ? Mr : Ur
    }

    function yr() {
      const tt = ft.i.getItem(mr());
      return "object" !== typeof tt || null === tt || "string" !== typeof tt.gpu ? null : tt
    }

    function Fr(tt) {
      return {
        untilEpochMs: Date.now() + (tt.untilMs - performance.now()),
        backoffMs: tt.backoffMs,
        fps: tt.fps
      }
    }

    function pr(tt) {
      return void 0 === tt || "number" !== typeof tt.fps ? null : {
        untilMs: performance.now() + (tt.untilEpochMs - Date.now()),
        backoffMs: tt.backoffMs,
        fps: tt.fps
      }
    }
    let ar = null;

    function sr() {
      if (null === ar) {
        const tt = new URLSearchParams(window.location.search).get("msaa");
        ar = St.e.get("clientEscMenuOptions").antiAliasing && ("0" === tt || "1" !== tt && (!(0, Lt.e)("antiAliasing") && (0, Sr.c)() || !(0, Lt.e)("antiAliasing") && (0, Wt.h)()))
      }
      return ar
    }

    function Cr(tt) {
      const rt = "number" === typeof tt ? Date.now() - tt : -1;
      return rt >= 0 && rt < ir
    }
    let Vr = null;

    function Tr() {
      return Vr ??= (0, Nt.getDeviceDefaultPixelScale)(), ur(Vr)
    }

    function ur(tt) {
      const rt = St.e.get("clientEscMenuOptions");
      return rt.pixelSmoothing && !(0, Lt.e)("pixelScale") && rt.pixelScale === tt
    }
    let Jr = null,
      Ar = 0;

    function qr() {
      if (null === Jr || Ar !== fr()) {
        var tt;
        Ar = fr();
        const rt = Number(null !== (tt = new URLSearchParams(window.location.search).get(Wr)) && void 0 !== tt ? tt : ""),
          Bt = Zr();
        if (rt > 0 && rt <= 1) Jr = (0, Yt.C)(Bt, Bt[0] / rt);
        else {
          const tt = yr(),
            rt = zr(Bt, fr()),
            kt = !(0, Sr.m)() && Cr(null === tt || void 0 === tt ? void 0 : tt.heldAt) && (null === tt || void 0 === tt ? void 0 : tt.heldTarget) === fr() ? null === tt || void 0 === tt ? void 0 : tt.heldN : void 0;
          Jr = "number" === typeof kt ? Math.min(rt, (0, Yt.C)(Bt, kt)) : rt
        }
      }
      return Jr
    }

    function zr(tt, rt) {
      return (0, Yt.C)(tt, (0, Yt.F)(rt))
    }

    function lr(tt, rt, Bt) {
      const kt = tt.length - 1;
      if (!(0, Nt.isMobile)()) return (0, it.i)() ? kt : Math.max(Bt, (0, Yt.o)(tt, rt));
      const St = (0, Yt.C)(tt, (0, Yt.F)(rt));
      return br() > 0 && ((0, Sr.c)() || (0, dt.f)()) ? kt : Math.min(kt, Math.max(Bt, St + Dt.d.pixels.mobileRungsBelowStart))
    }

    function or(tt, rt) {
      var Bt;
      const kt = rt.indexOf(null !== (Bt = tt.failedUpN) && void 0 !== Bt ? Bt : -1);
      return kt >= 0 && Cr(tt.failedUpAt) ? {
        step: kt,
        untilMs: performance.now() + Dt.d.stepUp.failWaitsMs[0]
      } : null
    }
    let er = null;
    const Hr = new ot.d;
    let vr = !1,
      Ir = "";
    const Gr = new Set;

    function Rr() {
      for (const tt of Gr) tt()
    }

    function Er() {
      return vr ? null : (UB(), null === er ? (null !== Vr || null !== (0, Nt.peekGpuVendor)() ? Tr() : ur(1)) ? qr() : null : Tr() ? er.currentStep() : null)
    }

    function tB() {
      const tt = function(tt) {
        return Mt() ? Ut ? (0, nt.q)(tt) : (0, Yt.F)(tt) : null
      }(fr());
      if (null !== tt) return tt === rB() ? null : tt;
      const rt = Er();
      if (null === rt) return null;
      const Bt = Zr(),
        kt = Bt[Math.min(rt, Bt.length - 1)];
      return kt === rB() ? null : kt
    }

    function rB() {
      return (0, Yt.z)(St.e.get("clientEscMenuOptions").pixelScale, (0, Yt.G)())
    }

    function BB() {
      if (!Kr()) return rB();
      const tt = Zr();
      return tt[zr(tt, fr())]
    }

    function kB() {
      const tt = null === er || Mt() ? null : tB();
      return null !== tt && tt !== BB()
    }

    function SB() {
      const tt = null === er || Mt() ? null : tB();
      return null !== tt && tt > BB()
    }

    function NB() {
      Rr(), fB("chosen", iB())
    }

    function gB(tt) {
      return Gr.add(tt), () => {
        Gr.delete(tt)
      }
    }

    function LB(tt, rt, Bt) {
      var St;
      if (null !== er || vr || (0, Sr.m)()) return;
      const Nt = (0, kr.l)(tt, rt, Bt);
      null !== Nt && ((0, Sr.n)(Nt.vendor), (0, Wt.l)(), "" !== Nt.renderer && (0, kt.z)(Nt.vendor, Nt.renderer)), Ir = `${tt}:${(null===Nt||void 0===Nt?void 0:Nt.renderer)||(null===Nt||void 0===Nt?void 0:Nt.vendor)||""}`, (null === (St = yr()) || void 0 === St ? void 0 : St.gpu) !== Ir && (ft.i.setItem(mr(), {
        gpu: Ir
      }), Jr = null), nB(), MB.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var tt, rt;
          null === (tt = wr) || void 0 === tt || tt.stop(), null === (rt = er) || void 0 === rt || rt.hidden()
        } catch (Bt) {
          bB(), console.error("The quality steps stopped", Bt)
        }
      }))
    }
    let YB = 0,
      DB = !0,
      dB = !0;

    function xB(tt) {
      dB && KB(tt)
    }

    function nB() {
      var tt;
      const rt = null !== (tt = yr()) && void 0 !== tt ? tt : {
          gpu: Ir
        },
        Bt = Zr();
      YB = fr();
      const kt = qr();
      DB = Bt[0] === (0, Yt.u)(YB)[0] && null === (0, xt.h)(), dB = !(0, Wt.h)();
      const St = function(tt, rt) {
        return Xr() && (0, nt.g)((0, Yt.u)(rt), rt) ? tt.length - 1 : null
      }(Bt, YB);
      hr = null !== St && void 0 !== St ? St : -1, wr ??= null === (0, nt.k)() ? null : new dr;
      const Nt = tt => {
        const rt = function(tt, rt) {
          let {
            why: Bt,
            step: kt,
            evidence: St
          } = tt;
          if (null === rt) return null;
          if ("down" === Bt) return kt === rt ? "floor_tried" : null;
          if (void 0 === St) return null;
          switch (Bt) {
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
        }(tt, St);
        null !== rt && jr(rt, {
          milestone: "desktop_floor_step",
          value: rt,
          atMs: performance.now()
        })
      };
      er = new lt({
          changed: (tt, rt) => {
            Rr(), fB(rt.why, WB(rt)), Nt(rt)
          },
          judged: tt => {
            fB(tt.why, WB(tt), !0), Nt(tt)
          },
          slow: tt => {
            let {
              gpuBusy: rt,
              gpuTimed: Bt,
              mainShare: kt
            } = tt;
            jr("slow", {
              milestone: "desktop_floor_slow",
              value: (0, nr.tc)(rt, Bt, kt),
              atMs: performance.now()
            })
          },
          Vx: () => {
            xB({
              heldN: void 0
            })
          },
          held: tt => {
            var rt;
            const Bt = Zr()[tt],
              kt = {
                heldN: Bt,
                heldAt: Date.now(),
                heldTarget: fr()
              };
            (null === (rt = yr()) || void 0 === rt ? void 0 : rt.failedUpN) === Bt && (kt.failedUpN = void 0), xB(kt)
          },
          upFailed: tt => {
            xB({
              failedUpN: Zr()[tt],
              failedUpAt: Date.now()
            })
          },
          noGain: tt => {
            KB({
              noGain: null === tt ? void 0 : Fr(tt)
            })
          }
        }, {
          lowest: lr(Bt, YB, kt),
          startStep: kt,
          noGain: DB ? pr(rt.noGain) : null,
          storesNoGain: DB,
          upWait: or(rt, Bt),
          probeShare: br(),
          fpsCap: (0, xt.h)(),
          gpuBoundRung: St,
          gpuBoundOnly: "floor075_gpu" === (0, nt.k)(),
          causeStep: Qr(YB)
        }), Hr.reset(),
        function(tt) {
          const rt = {
            get step() {
              return tt.currentStep()
            },
            get n() {
              var tt;
              return null !== (tt = tB()) && void 0 !== tt ? tt : rB()
            },
            get scale() {
              var tt;
              return (0, Yt.u)(fr())[0] / (null !== (tt = tB()) && void 0 !== tt ? tt : rB())
            },
            get msaaOff() {
              return sr()
            },
            get probeShare() {
              return br()
            },
            log: tt.log,
            windows: tt.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: rt,
            configurable: !0
          })
        }(er), Rr()
    }

    function UB() {
      if (null !== er && fr() !== YB) {
        const tt = iB();
        Jr = null, nB(), fB("target", tt)
      }
    }
    const MB = new class {
      constructor(tt, rt) {
        this.send = tt, this.read = rt, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kt = this.last;
        null !== kt && this.guarded((() => {
          const St = this.read();
          if (Bt || St.n !== kt.n || St.target !== kt.target) {
            const Bt = "target" === tt && St.pixelScale !== kt.pixelScale ? "chosen" : tt;
            this.send({
              fromN: kt.n,
              toN: St.n,
              fromTarget: kt.target,
              toTarget: St.target,
              pixelScale: St.pixelScale,
              why: Bt,
              ...rt
            })
          }
          this.last = St
        }))
      }
      guarded(tt) {
        try {
          tt()
        } catch (rt) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", rt)
        }
      }
    }((function(tt) {
      try {
        if (!Br.take(tt.why)) return;
        const rt = function(tt) {
            var rt;
            return {
              ...tt,
              dpr: (0, Yt.l)(),
              displayScale: null !== (rt = (0, et.d)()) && void 0 !== rt ? rt : null,
              fullscreen: rr(),
              iframe: (0, Ht.h)(),
              pageMs: performance.now()
            }
          }(tt),
          kt = function(tt) {
            const {
              fromN: rt,
              toN: Bt,
              why: kt,
              fullscreen: St,
              iframe: Nt
            } = tt;
            return [`pixel n ${Rt(rt)} to ${Rt(Bt)}`, kt, Et(tt), tr(tt), "fullscreen " + (St ? "yes" : "no"), "iframe " + (Nt ? "yes" : "no")].join(", ")
          }(rt),
          St = function(tt) {
            return {
              why: tt.why,
              fps: null === tt.fps ? "unread" : "read",
              displayScale: null === tt.displayScale ? "none" : "measured",
              fullscreen: String(tt.fullscreen),
              iframe: String(tt.iframe)
            }
          }(rt),
          Nt = function(tt) {
            const rt = {
              fromN: tt.fromN,
              toN: tt.toN,
              fromTarget: tt.fromTarget,
              toTarget: tt.toTarget,
              pixelScale: tt.pixelScale,
              dpr: tt.dpr,
              pageMinutes: Math.round(tt.pageMs / 6e4 * 100) / 100
            };
            null !== tt.fps && (rt.fps = tt.fps), null !== tt.targetFps && (rt.targetFps = tt.targetFps), null !== tt.displayScale && (rt.displayScale = tt.displayScale);
            const Bt = tt.evidence;
            return void 0 !== Bt && (null !== Bt.gain && (rt.trialGain = Bt.gain), rt.heldFrames = Bt.heldFrames, rt.gpuTimed = Bt.gpuTimed, null !== Bt.mainShare && (rt.mainShare = Bt.mainShare), null !== Bt.afterGain && (rt.afterGain = Bt.afterGain), null !== Bt.gpuBusy && (rt.gpuBusy = Bt.gpuBusy)), rt
          }(rt);
        Promise.all([Bt.e(105), Bt.e(121), Bt.e(303), Bt.e(206), Bt.e(172)]).then((() => Bt(41893))).then((tt => {
          let {
            reportPixelNChange: Bt
          } = tt;
          Bt(rt.why, kt, St, Nt)
        })).catch((tt => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", tt)
        }))
      } catch (rt) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", rt)
      }
    }), (() => {
      var tt;
      const rt = (0, Yt.O)(St.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (tt = tB()) && void 0 !== tt ? tt : rB(),
        target: fr(),
        pixelScale: rt,
        auto: Tr()
      }
    }));

    function iB() {
      var tt, rt, Bt, kt, St;
      return {
        fps: null !== (tt = null === (rt = er) || void 0 === rt || null === (Bt = rt.windows.at(-1)) || void 0 === Bt ? void 0 : Bt.fps) && void 0 !== tt ? tt : null,
        targetFps: null !== (kt = null === (St = er) || void 0 === St ? void 0 : St.lastTarget()) && void 0 !== kt ? kt : null
      }
    }

    function WB(tt) {
      const rt = {
        fps: "left" === tt.why ? null : tt.fps,
        targetFps: tt.targetFps
      };
      return void 0 !== tt.evidence && (rt.evidence = tt.evidence), rt
    }

    function fB(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== er && fr() !== YB || MB.note(tt, rt, Bt)
    }

    function KB(tt) {
      ft.i.setItem(mr(), {
        ...yr(),
        ...tt,
        gpu: Ir
      })
    }
    let ZB = 0,
      XB = 0,
      QB = 0,
      wB = !1;

    function hB() {
      ZB++
    }

    function OB(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (UB(), null === er) return;
      tt - QB >= 1e3 && (wB = ZB - XB > Dt.d.sceneChange.meshesPerSecond, XB = ZB, QB = tt);
      const St = Tr(),
        Nt = MB.lastAuto();
      var Lt;
      if (null !== Nt && St !== Nt && fB("chosen", iB()), gr.e.isHeld() || Nr.c.isHeld() || Mt()) return null === (Lt = wr) || void 0 === Lt || Lt.stop(), void er.paused(tt);
      const Yt = Bt && !document.hidden;
      null !== wr && (Yt ? wr.frame(tt, rt, St && er.currentStep() === hr) : wr.stop()), er.frame(tt, rt, Yt && St, wB || kt > 0 || (0, gt.s)())
    }

    function jB() {
      var tt, rt;
      return null !== (tt = null === (rt = er) || void 0 === rt ? void 0 : rt.wantsCause()) && void 0 !== tt && tt
    }

    function PB(tt, rt) {
      var Bt;
      tt >= 0 && (null === (Bt = er) || void 0 === Bt || Bt.mainWork(tt, rt))
    }

    function cB(tt, rt) {
      Hr.read(tt, rt) && null !== er && er.gpuFrames(Hr.timed, Hr.us)
    }

    function bB() {
      if (vr) return;
      vr = !0;
      const tt = iB();
      null !== er && (er = null, DB && KB({
        noGain: void 0
      }));
      try {
        Rr()
      } catch (rt) {
        console.error("The quality steps' resize to the player's n failed", rt)
      }
      fB("stopped", tt)
    }

    function mB() {
      var tt;
      null === (tt = er) || void 0 === tt || tt.resized(performance.now())
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);