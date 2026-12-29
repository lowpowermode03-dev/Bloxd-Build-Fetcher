export const id = 290;
export const ids = [290];
export const modules = {
  39651: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      h: () => Vh,
      j: () => xh
    });
    const xh = 64,
      Vh = 1e6;
    class kh {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(hh, bh) {
        const Bh = hh - this.timedTotal >>> 0,
          kh = bh - this.usTotal >>> 0,
          Oh = this.primed;
        return this.timedTotal = hh, this.usTotal = bh, this.primed = !0, !(!Oh || Bh > xh || kh > Bh * Vh) && (this.timed = Bh, this.us = kh, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39642: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => zb,
      g: () => nB,
      k: () => gB,
      l: () => NB,
      p: () => mB,
      s: () => sB,
      t: () => FB,
      x: () => aB,
      y: () => zB,
      B: () => kB,
      D: () => ZB,
      G: () => RB,
      J: () => WB,
      K: () => qB,
      M: () => oB
    });
    var xh = Bh(933),
      Vh = Bh(19),
      kh = Bh(87),
      Oh = Bh(2129),
      vh = Bh(6787),
      Zh = Bh(6490),
      Rh = Bh(6499),
      nh = Bh(6471),
      oh = Bh(6482);
    Bh(3780), Bh(3790);
    let Wh = null;

    function Th() {
      return null !== Wh && !(0, kh.isMobile)()
    }
    var Hh = Bh(6506),
      th = Bh(6521),
      fh = Bh(34);
    class Xh {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(hh, bh, Bh) {
        this.windows += bh, this.fpsSum += hh * bh, this.minFps = Math.min(this.minFps, hh), this.masked ||= Bh.masked, Bh.masked || (this.clean += bh, this.cleanFpsSum += hh * bh, this.cleanMinFps = Math.min(this.cleanMinFps, hh)), this.held += Bh.held, this.mainMs += Bh.mainMs, this.mainSpanMs += Bh.mainSpanMs, Bh.masked || (this.gpuTimed += Bh.gpuTimed, this.gpuUs += Bh.gpuUs, this.cleanMainMs += Bh.mainMs, this.cleanMainSpanMs += Bh.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(hh) {
        return this.gpuTimed >= Rh.c.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * hh * 100) / 100 : null
      }
      cause(hh) {
        const [bh, Bh] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(hh),
          gpuTimed: this.gpuTimed,
          mainShare: Bh > 0 ? Math.round(100 * Math.min(1, bh / Bh)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: Kh,
      target: mh,
      stepDown: wh,
      stepUp: lh,
      noGain: Ch,
      probe: ih,
      gpuBoundStep: Yh
    } = Rh.c, Qh = 1e3 / 60 * 1.08, Lh = 1e3 / 55, ph = 1e3 / 45, dh = 1e3 / 30 * .92, Ih = 1e3 / 30 * 1.08;
    class Jh {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(hh, bh) {
        const Bh = hh - this.lastMs;
        this.lastMs = hh;
        const xh = function(hh) {
          if (hh <= 0 || hh > 100) return -1;
          if (hh <= Qh) return 0;
          if (hh >= Lh && hh <= ph) return 1;
          return hh >= dh && hh <= Ih ? 2 : -1
        }(Bh);
        0 === xh && 2 === this.runBand && bh && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), xh !== this.runBand && (this.runBand = xh, this.runLength = 0), xh < 0 || ++this.runLength < 3 || (0 === xh ? this.votes60++ : 1 === xh ? (this.votesMid++, this.sumMidMs += Bh) : (this.votes30++, bh && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Sh(hh, bh, Bh) {
      const {
        fast: xh,
        masked: Vh,
        longFrame: kh,
        paced: Oh
      } = hh;
      return !kh && (xh && !Oh || bh) ? Vh && !Bh ? "hold" : "rise" : Vh ? hh.dropping ? "break" : "hold" : (kh ? xh || bh : xh && !Bh) ? "hold" : "break"
    }
    const ah = Kh.windowMs,
      Nh = Kh.settleMs,
      gh = Kh.graceMs,
      Fh = Kh.minIntervals,
      sh = 1e3 * Fh / ah,
      qh = Math.floor(1e4 / ah),
      zh = Ch.backoffMs,
      ch = Ch.maxMs;

    function Dh(hh, bh) {
      return bh > 0 ? Math.round(hh / bh * 1e3) / 1e3 : 0
    }
    class jh {
      constructor(hh, bh) {
        let {
          lowest: Bh,
          startStep: xh = 0,
          noGain: Vh = null,
          storesNoGain: kh = !0,
          upWait: Oh = null,
          probeShare: vh = 0,
          fpsCap: Zh = null,
          gpuBoundRung: Rh = null,
          gpuBoundOnly: nh = !1,
          causeStep: oh = null,
          refresh: Wh = new Jh
        } = bh;
        this.hooks = hh, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new Xh, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(ih.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new Xh, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = Wh, this.gpuBoundRung = null !== Rh && void 0 !== Rh ? Rh : -1, this.gpuBoundOnly = nh, this.causeStep = null !== oh && void 0 !== oh ? oh : -1, this.maxFps = Math.min(mh.maxFps, null !== Zh && void 0 !== Zh ? Zh : mh.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Bh, this.probeShare = vh, this.step = Math.min(xh, Bh), this.storesNoGain = kh, this.noGain = kh ? Vh : null, this.climbing = this.step > 0;
        const Th = Bh + 1;
        this.downUntilMs = new Array(Th).fill(0), this.downBackoffMs = new Array(Th).fill(0), this.noGainFps = new Array(Th).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(Th).fill(0), this.lenientUpFps = new Array(Th).fill(0), this.lenientUpAtMs = new Array(Th).fill(0), this.upFailures = new Array(Th).fill(0), this.upUntilMs = new Array(Th).fill(0), this.probeFailures = new Array(Th).fill(0), this.probeUntilMs = new Array(Th).fill(0), null !== Oh && Oh.step >= 0 && Oh.step < Th && (this.upUntilMs[Oh.step] = Oh.untilMs)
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
      gpuFrames(hh, bh) {
        this.windowGpuTimed += hh, this.windowGpuUs += bh
      }
      mainWork(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (bh ? this.ownMainMs += hh : this.pendingMainMs += hh)
      }
      frame(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(hh, Bh && !xh), !Bh) return void this.leave(hh);
        const Vh = hh - this.lastFrameMs,
          kh = this.resizeStall(hh);
        if (Vh > 2e3 && !kh && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = hh, this.quietUntilMs = Math.max(this.quietUntilMs, hh + gh), this.graceUntilMs = hh + gh, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Vh > 500 && (this.hitch(hh), kh && (this.slowStartMs = -1)), this.lastFrameMs = hh, hh >= this.quietUntilMs && this.countWindow(hh, bh, xh) || bh && hh >= this.graceUntilMs && this.countSlow(hh, xh)
      }
      countWindow(hh, bh, Bh) {
        if (this.windowStartMs < 0) return !!bh && (this.windowStartMs = hh, this.lastDrawnMs = hh, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Bh, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= Bh, !bh) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, hh - this.lastDrawnMs), this.lastDrawnMs = hh;
        const xh = hh - this.windowStartMs;
        if (xh < ah) return !1;
        const Vh = this.windowIntervals,
          kh = 1e3 * Vh / xh,
          Oh = this.windowHeld,
          vh = this.windowMaxIntervalMs,
          Zh = this.windowMasked;
        if (this.windowStartMs = -1, Vh < Fh) return !1;
        this.slowStartMs = -1;
        const Rh = this.targetFps();
        return this.decide(kh, 1, {
          fast: kh >= Rh * mh.cleanShare,
          dropping: kh < Rh * mh.dropShare,
          masked: Zh,
          longFrame: vh > mh.cleanMaxIntervalMs,
          paced: Oh > mh.maxHeldFrames && kh < .999 * Rh,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: Oh,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? xh : 0
        }, hh), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(hh, bh) {
        if (this.slowStartMs < 0) return this.slowStartMs = hh, this.slowIntervals = 0, this.slowMasked = bh, void(this.slowMainMs = 0);
        this.slowMasked ||= bh, this.slowIntervals++;
        const Bh = hh - this.slowStartMs;
        if (Bh < 1e4) return;
        const xh = 1e3 * this.slowIntervals / Bh,
          Vh = this.slowMasked,
          kh = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(hh, bh), xh < sh && (this.windowStartMs = -1, this.decide(xh, qh, {
          fast: !1,
          dropping: !0,
          masked: Vh,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: kh,
          mainSpanMs: this.wantsCause() ? Bh : 0
        }, hh))
      }
      resizeStall(hh) {
        return this.lastFrameMs - this.resizedMs <= Nh && hh - this.lastFrameMs <= 15e3
      }
      paused(hh) {
        this.refresh.frame(hh, !1), hh - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, hh + gh), this.graceUntilMs = hh + gh), this.lastFrameMs = hh, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(hh)
      }
      resized(hh) {
        this.resizedMs = hh, this.hitch(hh)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(hh) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(hh))
      }
      hitch(hh) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, hh + Nh)
      }
      left(hh) {
        var bh, Bh;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const xh = this.phase;
        "watch" !== xh.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === xh.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, hh + zh)), "down" !== xh.kind && "confirm" !== xh.kind || this.unjudgedDown(xh.from, hh), this.setStep(xh.from, 0, hh, "left"), "up" === xh.kind && (this.climbed = xh.fromClimbed)), null === (bh = (Bh = this.hooks).stopped) || void 0 === bh || bh.call(Bh)
      }
      unjudgedDown(hh, bh) {
        this.downUntilMs[hh] = bh + zh, this.noGainFps[hh] = 0, 0 === hh && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, bh + zh)
        })
      }
      decide(hh, bh, Bh, xh) {
        var Vh, kh, Oh, vh;
        const {
          dropping: Zh,
          masked: Rh
        } = Bh;
        128 === this.windows.length && this.windows.shift();
        const nh = {
          atMs: xh,
          step: this.step,
          fps: Math.round(10 * hh) / 10,
          windows: bh,
          masked: Rh,
          dropping: Zh
        };
        this.windows.push(nh), null === (Vh = (kh = this.hooks).window) || void 0 === Vh || Vh.call(kh, nh), this.decideFrom(hh, bh, Bh, xh), null === (Oh = (vh = this.hooks).decided) || void 0 === Oh || Oh.call(vh)
      }
      decideFrom(hh, bh, Bh, xh) {
        const {
          dropping: Vh,
          masked: kh
        } = Bh, Oh = this.phase;
        switch (Oh.kind) {
          case "watch": {
            if (this.held) return;
            kh || 1 !== bh || (this.baseFps[this.baseNext] = hh, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Oh = !Vh && this.keptAfterDip(this.step) && hh >= this.keptFps[this.step] * lh.recoverGain;
            return void this.watch(hh, bh, Sh(Bh, Oh, !1), Bh, xh)
          }
          case "down": {
            const Vh = Oh.judged;
            if (Vh.add(hh, bh, Bh), Vh.windows < wh.judgeWindows) return;
            const kh = Vh.fps(),
              vh = Math.min(Vh.slowestFps(), Oh.fromFps * wh.keepGain);
            return void(Oh.gpuBound ? this.judgeRung(Oh, kh, vh, xh) : kh >= Oh.fromFps * wh.keepGain ? this.keepDown(Oh.from, Oh.fromFps, kh, vh, xh) : this.noGainFrom(Oh, kh, xh))
          }
          case "confirm": {
            if (!this.judgingRungTrial(Oh, hh, bh, Bh, Yh.confirmWindows, xh)) return;
            const Vh = Oh.judged.fps(),
              kh = {
                ...Oh.evidence,
                afterGain: Dh(Oh.rungFps, Vh)
              };
            return void(this.gpuBoundBarMet(Oh.rungFps, Vh) ? (this.setStep(Oh.from + 1, Oh.rungFps, xh, "down_kept", kh), this.keepDown(Oh.from, Oh.fromFps, Oh.rungFps, Oh.markFps, xh, !1)) : this.noGainFrom(Oh, this.rungNoGainFps(Oh.rungFps, Oh.fromFps), xh, kh, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(Oh, hh, bh, Bh, Yh.releaseTrialWindows, xh)) return;
            const Vh = Oh.judged.fps(),
              kh = {
                gain: Dh(Vh, Oh.rungFps),
                afterGain: null,
                ...Oh.cause
              };
            if (Vh >= Oh.rungFps * Yh.releaseShare) this.keptFps[Oh.from] = 0, this.noGainFrom({
              from: Oh.from - 1,
              fromFps: Vh,
              early: !1
            }, Oh.rungFps, xh, kh, "released");
            else {
              const hh = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === hh ? zh : Math.min(2 * hh, ch), this.recheckUntilMs = xh + this.recheckBackoffMs, this.watchAt(Oh.from), this.setStep(Oh.from, Vh, xh, "recheck_kept", kh)
            }
            return
          }
          case "up": {
            const bh = this.keptAfterDip(Oh.from),
              vh = Sh(Bh, bh && !Vh, !0);
            if ("hold" === vh && (Oh.maskedHolds += kh ? 1 : 0, ++Oh.holds <= lh.trialHoldWindows)) return;
            if ("rise" !== vh) return kh || "hold" === vh && Oh.maskedHolds > 0 ? this.spoilTrial(Oh, hh, xh) : this.failTrialOf(Oh, hh, xh), void(this.climbed = Oh.fromClimbed);
            if (Oh.fpsSum += hh, kh || (Oh.cleanJudged++, Oh.cleanFpsSum += hh), ++Oh.judged >= lh.trialWindows) {
              const Bh = Oh.cleanJudged > 0,
                Vh = Bh ? Oh.cleanFpsSum / Oh.cleanJudged : Oh.fpsSum / Oh.judged;
              if (bh && !this.probeBarMet(Vh, Oh.baseFps)) return Bh ? this.failTrialOf(Oh, hh, xh) : this.spoilTrial(Oh, hh, xh), void(this.climbed = Oh.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Oh.from,
                heldWindows: 0,
                below: Oh.fromClimbed
              }, this.lenientUpFps[this.step] = bh ? Oh.fpsSum / Oh.judged : 0, this.lenientUpAtMs[this.step] = xh, this.record(xh, hh, "up_kept")
            }
            return
          }
        }
      }
      watch(hh, bh, Bh, xh, Vh) {
        const {
          dropping: kh,
          masked: Oh
        } = xh, vh = this.climbed;
        if (null !== vh && !kh && !Oh && ++vh.heldWindows >= lh.heldWindows && (this.climbed = null, this.record(Vh, hh, "held"), this.hooks.held(this.step)), kh ? this.dropRun.add(hh, bh, xh) : this.dropRun.reset(), "hold" !== Bh && (this.cleanRun = "rise" === Bh ? this.cleanRun + 1 : 0), kh ? this.probeQuiet = 0 : Oh || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(hh, bh, xh, Vh)) return;
        const Zh = null !== this.climbed ? lh : wh,
          Rh = this.dropRun;
        if (Rh.windows >= (Rh.masked ? Zh.maskedWindows : Zh.dropWindows)) {
          const bh = Rh.fps(),
            Bh = Rh.clean >= wh.dropWindows && bh < this.noGainFps[this.step] * Ch.heavierShare,
            xh = Rh.cause(bh);
          this.dropRun.reset();
          const kh = this.climbed;
          if (this.step !== this.causeStep || null !== kh || this.slowReported || (this.slowReported = !0, this.hooks.slow(xh)), null !== kh) this.failUp(this.step, kh.from, hh, Vh), this.climbed = kh.below;
          else if (this.step < this.lowest && (Bh || this.waitOver(Vh))) {
            const hh = this.step + 1 === this.gpuBoundRung,
              Bh = hh ? this.rungBlock(xh) : null;
            var nh;
            if (null !== Bh) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], Vh + Yh.cpuBoundWaitMs), void((null === (nh = this.log.at(-1)) || void 0 === nh ? void 0 : nh.why) !== Bh && this.setStep(this.step, bh, Vh, Bh, {
              gain: null,
              afterGain: null,
              ...xh
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: bh,
              early: !this.waitOver(Vh),
              judged: new Xh,
              gpuBound: hh,
              cause: xh
            }, this.setStep(this.step + 1, bh, Vh, "down")
          }
          return
        }
        const oh = this.step - 1;
        oh < 0 || Vh < this.upUntilMs[oh] || (this.cleanRun >= (this.climbing ? lh.climbWindows : lh.cleanWindows) ? this.tryUp(hh, Vh, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= ih.windows && this.baseCount > 0 && Vh >= this.probeUntilMs[oh] && this.tryUp(hh, Vh, "probe"))
      }
      rungBlock(hh) {
        let {
          mainShare: bh,
          gpuBusy: Bh
        } = hh;
        return null !== bh && bh >= Yh.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Bh ? "gpu_unread" : Bh < Yh.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(hh, bh, Bh) {
        const xh = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: xh,
          probe: "probe" === Bh,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, hh, bh, Bh)
      }
      judgeRung(hh, bh, Bh, xh) {
        const Vh = {
          gain: Dh(bh, hh.fromFps),
          afterGain: null,
          ...hh.cause
        };
        if (!this.gpuBoundBarMet(bh, hh.fromFps)) return void this.noGainFrom(hh, this.rungNoGainFps(bh, hh.fromFps), xh, Vh);
        const {
          from: kh,
          fromFps: Oh,
          early: vh
        } = hh;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: kh,
          fromFps: Oh,
          early: vh,
          rungFps: bh,
          markFps: Bh,
          evidence: Vh,
          judged: new Xh
        }, this.setStep(kh, bh, xh, "confirm", Vh)
      }
      rungNoGainFps(hh, bh) {
        return Math.min(hh, bh * wh.keepGain)
      }
      judgingRungTrial(hh, bh, Bh, xh, Vh, kh) {
        return Bh === qh ? (this.spoilRungTrial(hh, bh, kh), !1) : (hh.judged.add(bh, Bh, xh), !(hh.judged.windows < Vh) && (0 !== hh.judged.clean || (this.spoilRungTrial(hh, bh, kh), !1)))
      }
      spoilRungTrial(hh, bh, Bh) {
        "confirm" === hh.kind ? this.unjudgedDown(hh.from, Bh) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Bh + zh), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
      }
      gpuBoundBarMet(hh, bh) {
        const {
          keepGain: Bh,
          cleanShare: xh,
          cleanKeepGain: Vh
        } = Yh;
        return hh >= bh * Bh || hh >= this.lastTargetFps * xh && hh >= bh * Vh
      }
      recheckWhenSlow(hh, bh, Bh, xh) {
        const Vh = this.rungSlow;
        if (!Bh.dropping) return Vh.reset(), !1;
        if (Vh.add(hh, bh, Bh), Vh.windows < Yh.releaseDropWindows || xh < this.recheckUntilMs) return !1;
        const kh = Vh.fps(),
          Oh = this.step;
        return this.watchAt(Oh), this.phase = {
          kind: "recheck",
          from: Oh,
          rungFps: kh,
          cause: Vh.cause(kh),
          judged: new Xh
        }, this.setStep(Oh - 1, kh, xh, "recheck"), !0
      }
      probeBarMet(hh, bh) {
        return 0 === this.probeShare || 0 === bh || hh >= Math.min(bh, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const hh = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((hh, bh) => hh - bh)),
          bh = hh.length >> 1;
        return 0 === hh.length ? 0 : hh.length % 2 === 1 ? hh[bh] : (hh[bh - 1] + hh[bh]) / 2
      }
      waitOver(hh) {
        return !(0 === this.step && null !== this.noGain && hh < this.noGain.untilMs) && hh >= this.downUntilMs[this.step]
      }
      keptAfterDip(hh) {
        return this.keptFps[hh] > 0
      }
      keepDown(hh, bh, Bh, xh, Vh) {
        let kh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = xh;
        const Oh = this.lenientUpFps[hh];
        Oh > 0 && Vh - this.lenientUpAtMs[hh] < lh.lenientFailMs && bh * lh.recoverGain >= Oh && this.failTrial(hh, Vh), this.downBackoffMs[hh] = 0, this.noGainFps[hh] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), kh && this.record(Vh, Bh, "down_kept"), 0 === hh && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.ZW(this.step)
      }
      noGainFrom(hh, bh, Bh, xh) {
        var Vh, kh;
        let {
          from: Oh,
          fromFps: vh,
          early: Zh
        } = hh, Rh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const nh = 0 === Oh && this.storesNoGain,
          oh = nh ? null !== (Vh = null === (kh = this.noGain) || void 0 === kh ? void 0 : kh.backoffMs) && void 0 !== Vh ? Vh : 0 : this.downBackoffMs[Oh],
          Wh = 0 === oh ? zh : Zh ? oh : Math.min(2 * oh, ch),
          Th = Math.max(vh, bh);
        this.downBackoffMs[Oh] = Wh, this.downUntilMs[Oh] = Bh + Wh, this.noGainFps[Oh] = Th, nh && (this.noGain = {
          untilMs: Bh + Wh,
          backoffMs: Wh,
          fps: Th
        }, this.hooks.noGain(this.noGain)), this.watchAt(Oh), this.setStep(Oh, bh, Bh, Rh, xh)
      }
      spoilTrial(hh, bh, Bh) {
        hh.probe && (this.probeUntilMs[this.step] = Bh + lh.failWaitsMs[0]), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
      }
      failTrialOf(hh, bh, Bh) {
        if (!hh.probe) return void this.failUp(this.step, hh.from, bh, Bh);
        const xh = lh.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Bh + xh[Math.min(++this.probeFailures[this.step], xh.length) - 1], this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "up_failed")
      }
      failUp(hh, bh, Bh, xh) {
        this.failTrial(hh, xh), this.watchAt(bh), this.setStep(bh, Bh, xh, "up_failed")
      }
      failTrial(hh, bh) {
        this.climbing = !1, this.lenientUpFps[hh] = 0;
        const Bh = lh.failWaitsMs;
        this.upUntilMs[hh] = bh + Bh[Math.min(++this.upFailures[hh], Bh.length) - 1], this.hooks.upFailed(hh)
      }
      watchAt(hh) {
        this.phase = {
          kind: "watch"
        }, this.climbed = hh === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(hh, bh, Bh, xh, Vh) {
        const kh = hh !== this.step;
        kh && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = hh, this.record(Bh, bh, xh, Vh), kh ? (this.slowStartMs = -1, this.resized(Bh), this.hooks.changed(hh, this.log[this.log.length - 1])) : void 0 !== Vh && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(hh, bh, Bh, xh) {
        64 === this.log.length && this.log.shift();
        const Vh = {
          atMs: hh,
          step: this.step,
          fps: Math.round(10 * bh) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Bh
        };
        void 0 !== xh && (Vh.evidence = xh), this.log.push(Vh)
      }
    }
    var eh = Bh(39651),
      Gh = Bh(946),
      yh = Bh(845);
    const Ph = ["target", "chosen", "stopped", "next_game"],
      rh = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const Uh = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Ah(hh) {
      var bh;
      const Bh = Math.floor(hh + 1e-6),
        xh = null !== (bh = Uh[Bh]) && void 0 !== bh ? bh : "many";
      return hh - Bh < .001 ? xh : `${xh} plus`
    }

    function Mh(hh) {
      let {
        fps: bh,
        targetFps: Bh
      } = hh;
      if (null === bh || null === Bh || Bh <= 0) return "fps unread";
      const {
        cleanShare: xh,
        dropShare: Vh
      } = Rh.c.target;
      return bh >= Bh * xh ? "fps at target" : bh < Bh * Vh ? "fps dropping" : "fps near target"
    }

    function Eh(hh) {
      let {
        dpr: bh,
        displayScale: Bh
      } = hh;
      return null === Bh ? "display scale none" : Math.abs(bh - Bh) < .001 ? "display scale same" : "display scale zoomed"
    }

    function uh() {
      var hh, bh;
      if ("undefined" === typeof document) return !1;
      const Bh = document;
      return null !== (null !== (hh = null !== (bh = Bh.fullscreenElement) && void 0 !== bh ? bh : Bh.webkitFullscreenElement) && void 0 !== hh ? hh : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const hb = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(hh) {
        const bh = !Ph.includes(hh) && !rh.includes(hh);
        return !(this.sent.has(hh) || bh && this.governorSent >= 3) && (this.sent.add(hh), bh && this.governorSent++, !0)
      }
    };
    var bb = Bh(39660);
    const Bb = 0,
      xb = 1;
    class Vb {
      constructor(hh, bh, Bh, xh) {
        this.ZW = hh, this.target = bh, this.now = Bh, this.hooks = xh, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(hh, bh) {
        var Bh, xh;
        const Vh = null !== (Bh = null === (xh = this.ZW) || void 0 === xh ? void 0 : xh.sharpness) && void 0 !== Bh ? Bh : "coarse_once";
        !hh && bh && this.hooks.mark("coarse_once" === Vh ? "steady_open_unpicked" : "coarse" === Vh ? "steady_open_coarse" : "steady_open_sharp"), (hh || "coarse_once" !== Vh) && this.hold(!0)
      }
      window(hh) {
        let {
          windows: bh,
          masked: Bh,
          dropping: xh
        } = hh;
        const Vh = Bh ? 0 : bh;
        this.held ? this.watchPick(Vh, xh) : (this.all += bh, this.clean += Vh, null === this.trial ? (this.run = xh ? this.run + bh : 0, this.runClean = xh ? this.runClean + Vh : 0) : this.trial.clean += Vh)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(hh) {
        if (this.held) return;
        if ("down" === hh) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const bh = this.trialRead();
        this.trial = null, "no_gain" === hh && bh ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var hh;
        if (this.held) return;
        const bh = this.trialRead();
        if (this.trial = null, !bh) return void this.unread();
        const Bh = "coarse_once" === (null === (hh = this.ZW) || void 0 === hh ? void 0 : hh.sharpness);
        this.store(Bh ? "coarse" : "coarse_once"), this.hooks.mark(Bh ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Bh)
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
      pickSharp(hh) {
        this.store(hh ? "sharp_no_gain" : "sharp"), this.hooks.mark(hh ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(hh) {
        this.held = !0, this.settled = hh, this.hooks.hold()
      }
      store(hh) {
        this.ZW = {
          target: this.target,
          at: this.now(),
          sharpness: hh
        }, this.hooks.store(this.ZW)
      }
      watchPick(hh, bh) {
        var Bh;
        const xh = null === (Bh = this.ZW) || void 0 === Bh ? void 0 : Bh.sharpness;
        if (!this.settled || "sharp" !== xh && "sharp_no_gain" !== xh) return;
        if (this.bad = Math.max(0, this.bad + (bh ? hh : -3 * hh)), this.bad < 60) return;
        const Vh = "sharp_no_gain" === xh;
        this.store(Vh ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(Vh ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var kb = Bh(6785),
      Ob = Bh(3166),
      vb = Bh(6600),
      Zb = Bh(7420),
      Rb = Bh(7427);
    const nb = Rh.c.windows.windowMs,
      ob = Rh.c.target.maxFps * Rh.c.target.dropShare;
    class Wb {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(hh, bh, Bh) {
        const xh = hh - this.lastMs;
        if (this.lastMs = hh, this.startMs < 0 || xh > 15e3) return this.startMs = bh ? hh : -1, this.drawn = 0, void(this.lowMs = 0);
        if (Bh && (this.lowMs += xh), !bh) return;
        this.drawn++;
        const Vh = hh - this.startMs;
        Vh < nb || ((0, Rb.e)(Vh, 1e3 * this.drawn / Vh < ob, this.lowMs), this.startMs = hh, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var Tb = Bh(1594),
      Hb = Bh(886);
    const tb = "autoGraphics",
      fb = "autoGraphicsProbe",
      Xb = 6048e5,
      Kb = "startScale";

    function mb() {
      return (0, Zh.H)(Vh.d.get("clientEscMenuOptions").pixelScale) * (0, Zh.D)()
    }

    function wb() {
      return (0, nh.d)() || (0, th.j)()
    }

    function lb() {
      return (0, nh.o)() && !(0, th.j)()
    }

    function Cb() {
      const hh = mb(),
        bh = (0, Zh.u)(hh);
      if (wb()) return function(hh, bh) {
        const Bh = Ab(hh, bh) + 1;
        return hh.slice(Bh < hh.length ? Bh : 0)
      }(bh, hh);
      if (lb()) {
        const Bh = Ab(bh, hh);
        return bh.slice(Bh, Bh + 2)
      }
      return Yb() ? (0, oh.l)(bh, hh) : null === (0, nh.l)() ? bh : bh.slice(Ab(bh, hh))
    }

    function ib() {
      return wb() || lb() || (0, Hh.j)()
    }

    function Yb() {
      return (0, oh.o)() && !ib()
    }

    function Qb(hh) {
      return null === (0, oh.g)() || ib() ? null : (0, oh.e)((0, Zh.u)(hh), hh)
    }
    let Lb = null,
      pb = -1;
    const db = new Set;

    function Ib(hh, bh) {
      db.has(hh) || (db.add(hh), (0, Tb.t)(bh))
    }
    let Jb = null;

    function Sb() {
      if (null === Jb) {
        const hh = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: bh,
            weakKeepShare: Bh
          } = Rh.c.probe;
        if (null === hh) Jb = 0;
        else {
          const xh = Number(hh),
            Vh = 1 === xh ? (0, Ob.d)() ? Bh : bh : xh > .5 && xh < 1 ? xh : 0;
          0 !== xh && 0 === Vh && console.warn(`?stepProbe=${hh} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Jb = Vh
        }
      }
      return Jb
    }

    function ab() {
      return Sb() > 0 ? fb : tb
    }

    function Nb() {
      const hh = fh.e.getItem(ab());
      return "object" !== typeof hh || null === hh || "string" !== typeof hh.gpu ? null : hh
    }

    function gb(hh) {
      return {
        untilEpochMs: Date.now() + (hh.untilMs - performance.now()),
        backoffMs: hh.backoffMs,
        fps: hh.fps
      }
    }

    function Fb(hh) {
      return void 0 === hh || "number" !== typeof hh.fps ? null : {
        untilMs: performance.now() + (hh.untilEpochMs - Date.now()),
        backoffMs: hh.backoffMs,
        fps: hh.fps
      }
    }
    let sb = null;

    function qb() {
      if (null === sb) {
        const hh = new URLSearchParams(window.location.search).get("msaa");
        sb = Vh.d.get("clientEscMenuOptions").antiAliasing && ("0" === hh || "1" !== hh && (!(0, vh.d)("antiAliasing") && (0, Ob.d)() || !(0, vh.d)("antiAliasing") && (0, th.j)()))
      }
      return sb
    }

    function zb() {
      return qb() || (0, kb.l)()
    }

    function cb(hh) {
      const bh = "number" === typeof hh ? Date.now() - hh : -1;
      return bh >= 0 && bh < Xb
    }
    let Db = null;

    function jb() {
      return Db ??= (0, kh.getDeviceDefaultPixelScale)(), eb(Db)
    }

    function eb(hh) {
      const bh = Vh.d.get("clientEscMenuOptions");
      return bh.pixelSmoothing && !(0, vh.d)("pixelScale") && bh.pixelScale === hh
    }

    function Gb() {
      var hh;
      const bh = null === (hh = Nb()) || void 0 === hh ? void 0 : hh.steady;
      return (null === bh || void 0 === bh ? void 0 : bh.target) === mb() && cb(bh.at) ? bh : null
    }

    function yb() {
      return Zb.d.isHeld() || vb.c.isHeld()
    }
    let Pb = null,
      rb = 0;

    function Ub() {
      if (null === Pb || rb !== mb()) {
        var hh;
        rb = mb();
        const Bh = Number(null !== (hh = new URLSearchParams(window.location.search).get(Kb)) && void 0 !== hh ? hh : ""),
          xh = Cb();
        if (Bh > 0 && Bh <= 1) Pb = (0, Zh.B)(xh, xh[0] / Bh);
        else if (lb()) Pb = Math.min("coarse" === (null === (bh = Gb()) || void 0 === bh ? void 0 : bh.sharpness) ? xb : Bb, xh.length - 1);
        else {
          const hh = Nb(),
            bh = Ab(xh, mb()),
            Bh = !(0, Ob.l)() && cb(null === hh || void 0 === hh ? void 0 : hh.heldAt) && (null === hh || void 0 === hh ? void 0 : hh.heldTarget) === mb() ? null === hh || void 0 === hh ? void 0 : hh.heldN : void 0;
          Pb = "number" === typeof Bh ? Math.min(bh, (0, Zh.B)(xh, Bh)) : bh
        }
      }
      var bh;
      return Pb
    }

    function Ab(hh, bh) {
      return (0, Zh.B)(hh, (0, Zh.C)(bh))
    }

    function Mb(hh, bh) {
      var Bh;
      const xh = bh.indexOf(null !== (Bh = hh.failedUpN) && void 0 !== Bh ? Bh : -1);
      return xh >= 0 && cb(hh.failedUpAt) ? {
        step: xh,
        untilMs: performance.now() + Rh.c.stepUp.failWaitsMs[0]
      } : null
    }
    let Eb = null;
    const ub = new eh.d;
    let hB = !1,
      bB = "";
    const BB = new Set;

    function xB() {
      for (const hh of BB) hh()
    }

    function VB() {
      return hB ? null : (CB(), null === Eb ? (null !== Db || null !== (0, kh.peekGpuVendor)() ? jb() : eb(1)) ? Ub() : null : jb() ? Eb.currentStep() : null)
    }

    function kB() {
      const hh = function(hh) {
        return Th() ? Wh ? (0, oh.n)(hh) : (0, Zh.C)(hh) : null
      }(mb());
      if (null !== hh) return hh === OB() ? null : hh;
      const bh = VB();
      if (null === bh) return null;
      const Bh = Cb(),
        xh = Bh[Math.min(bh, Bh.length - 1)];
      return xh === OB() ? null : xh
    }

    function OB() {
      return (0, Zh.y)(Vh.d.get("clientEscMenuOptions").pixelScale, (0, Zh.D)())
    }

    function vB() {
      if (lb()) return Cb()[Ub()];
      if (!wb()) return OB();
      const hh = Cb();
      return hh[Ab(hh, mb())]
    }

    function ZB() {
      const hh = null === Eb || Th() ? null : kB();
      return null !== hh && hh !== vB()
    }

    function RB() {
      const hh = null === Eb || Th() ? null : kB();
      return null !== hh && hh > vB()
    }

    function nB() {
      xB(), LB("chosen", YB())
    }

    function oB(hh) {
      return BB.add(hh), () => {
        BB.delete(hh)
      }
    }

    function WB(hh, bh, Bh) {
      var Vh;
      if (null !== Eb || hB || (0, Ob.l)()) return;
      const kh = (0, bb.d)(hh, bh, Bh);
      null !== kh && ((0, Ob.o)(kh.vendor), (0, th.o)(), "" !== kh.renderer && (0, xh.C)(kh.vendor, kh.renderer)), bB = `${hh}:${(null===kh||void 0===kh?void 0:kh.renderer)||(null===kh||void 0===kh?void 0:kh.vendor)||""}`, (null === (Vh = Nb()) || void 0 === Vh ? void 0 : Vh.gpu) !== bB && (fh.e.setItem(ab(), {
        gpu: bB
      }), Pb = null), lB(), iB.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var hh, bh;
          null === (hh = Lb) || void 0 === hh || hh.stop(), null === (bh = Eb) || void 0 === bh || bh.hidden()
        } catch (Bh) {
          qB("hidden", Bh), console.error("The quality steps stopped", Bh)
        }
      }))
    }
    let TB = 0,
      HB = !0,
      tB = !0,
      fB = null,
      XB = "";

    function KB() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function mB() {
      null !== fB && null !== Eb && (Pb = null, fB.reopens() && (lB(Eb.refresh), LB("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function wB(hh) {
      tB && pB(hh)
    }

    function lB(hh) {
      var bh;
      const Bh = null !== (bh = Nb()) && void 0 !== bh ? bh : {
          gpu: bB
        },
        xh = Cb();
      TB = mb();
      const Vh = Ub(),
        Oh = lb();
      HB = !Oh && xh[0] === (0, Zh.u)(TB)[0] && null === (0, nh.l)(), tB = !Oh && !(0, th.j)();
      const vh = function(hh, bh, Bh) {
          const xh = hh.length - 1;
          if (!(0, kh.isMobile)()) return (0, Hh.j)() ? xh : Math.max(Bh, (0, Zh.m)(hh, bh));
          const Vh = (0, Zh.B)(hh, (0, Zh.C)(bh));
          return Sb() > 0 && (0, Ob.d)() ? xh : Math.min(xh, Math.max(Bh, Vh + Rh.c.pixels.mobileRungsBelowStart))
        }(xh, TB, Vh),
        Wh = function(hh, bh) {
          return Yb() && (0, oh.f)((0, Zh.u)(bh), bh) ? hh.length - 1 : null
        }(xh, TB);
      pb = null !== Wh && void 0 !== Wh ? Wh : -1, Lb ??= null === (0, oh.g)() ? null : new Wb;
      const Th = hh => {
        const bh = function(hh, bh) {
          let {
            why: Bh,
            step: xh,
            evidence: Vh
          } = hh;
          if (null === bh) return null;
          if ("down" === Bh) return xh === bh ? "floor_tried" : null;
          if (void 0 === Vh) return null;
          switch (Bh) {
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
        }(hh, Wh);
        null !== bh && Ib(bh, {
          milestone: "desktop_floor_step",
          value: bh,
          atMs: performance.now()
        })
      };
      Eb = new jh({
          changed: (hh, bh) => {
            var Bh;
            null === (Bh = fB) || void 0 === Bh || Bh.changed(bh.why), xB(), LB(bh.why, QB(bh)), Th(bh)
          },
          judged: hh => {
            LB(hh.why, QB(hh), !0), Th(hh)
          },
          slow: hh => {
            let {
              gpuBusy: bh,
              gpuTimed: Bh,
              mainShare: xh
            } = hh;
            Ib("slow", {
              milestone: "desktop_floor_slow",
              value: (0, Hb.Ic)(bh, Bh, xh),
              atMs: performance.now()
            })
          },
          ZW: () => {
            var hh;
            null === (hh = fB) || void 0 === hh || hh.keptCoarse(), wB({
              heldN: void 0
            })
          },
          held: hh => {
            var bh;
            const Bh = Cb()[hh],
              xh = {
                heldN: Bh,
                heldAt: Date.now(),
                heldTarget: mb()
              };
            (null === (bh = Nb()) || void 0 === bh ? void 0 : bh.failedUpN) === Bh && (xh.failedUpN = void 0), wB(xh)
          },
          upFailed: hh => {
            wB({
              failedUpN: Cb()[hh],
              failedUpAt: Date.now()
            })
          },
          noGain: hh => {
            pB({
              noGain: null === hh ? void 0 : gb(hh)
            })
          },
          window: hh => {
            var bh;
            null === (bh = fB) || void 0 === bh || bh.window(hh)
          },
          decided: () => {
            var hh;
            null === (hh = fB) || void 0 === hh || hh.settle()
          },
          stopped: () => {
            var hh;
            null === (hh = fB) || void 0 === hh || hh.stopped()
          }
        }, {
          lowest: vh,
          startStep: Vh,
          noGain: HB ? Fb(Bh.noGain) : null,
          storesNoGain: HB,
          upWait: Oh ? null : Mb(Bh, xh),
          probeShare: Sb(),
          fpsCap: (0, nh.l)(),
          gpuBoundRung: Wh,
          gpuBoundOnly: "floor075_gpu" === (0, oh.g)(),
          causeStep: Qb(TB),
          refresh: hh
        }), ub.reset(), fB = null, Oh && function(hh, bh) {
          fB = new Vb(Gb(), mb(), Date.now, {
            store: hh => {
              pB({
                steady: hh
              })
            },
            mark: hh => {
              Ib(hh.startsWith("steady_open_") ? "steady_open" : hh, {
                milestone: "steady_picture",
                value: hh,
                atMs: performance.now()
              })
            },
            hold: () => {
              hh.hold()
            }
          }), XB = KB(), fB.start(bh === Bb, jb())
        }(Eb, vh),
        function(hh) {
          const bh = {
            get step() {
              return hh.currentStep()
            },
            get n() {
              var hh;
              return null !== (hh = kB()) && void 0 !== hh ? hh : OB()
            },
            get scale() {
              var hh;
              return (0, Zh.u)(mb())[0] / (null !== (hh = kB()) && void 0 !== hh ? hh : OB())
            },
            get msaaOff() {
              return zb()
            },
            get probeShare() {
              return Sb()
            },
            log: hh.log,
            windows: hh.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: bh,
            configurable: !0
          })
        }(Eb), xB()
    }

    function CB() {
      if (null !== Eb && mb() !== TB) {
        const hh = YB();
        Pb = null, lB(), LB("target", hh)
      }
    }
    const iB = new class {
      constructor(hh, bh) {
        this.send = hh, this.read = bh, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const xh = this.last;
        null !== xh && this.guarded((() => {
          const Vh = this.read();
          if (Bh || Vh.n !== xh.n || Vh.target !== xh.target) {
            const Bh = "target" === hh && Vh.pixelScale !== xh.pixelScale ? "chosen" : hh;
            this.send({
              fromN: xh.n,
              toN: Vh.n,
              fromTarget: xh.target,
              toTarget: Vh.target,
              pixelScale: Vh.pixelScale,
              why: Bh,
              ...bh
            })
          }
          this.last = Vh
        }))
      }
      guarded(hh) {
        try {
          hh()
        } catch (bh) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", bh)
        }
      }
    }((function(hh) {
      try {
        if (!hb.take(hh.why)) return;
        const bh = function(hh) {
            var bh;
            return {
              ...hh,
              dpr: (0, Zh.j)(),
              displayScale: null !== (bh = (0, Gh.d)()) && void 0 !== bh ? bh : null,
              fullscreen: uh(),
              iframe: (0, yh.c)(),
              pageMs: performance.now()
            }
          }(hh),
          xh = function(hh) {
            const {
              fromN: bh,
              toN: Bh,
              why: xh,
              fullscreen: Vh,
              iframe: kh
            } = hh;
            return [`pixel n ${Ah(bh)} to ${Ah(Bh)}`, xh, Mh(hh), Eh(hh), "fullscreen " + (Vh ? "yes" : "no"), "iframe " + (kh ? "yes" : "no")].join(", ")
          }(bh),
          Vh = function(hh) {
            return {
              why: hh.why,
              fps: null === hh.fps ? "unread" : "read",
              displayScale: null === hh.displayScale ? "none" : "measured",
              fullscreen: String(hh.fullscreen),
              iframe: String(hh.iframe)
            }
          }(bh),
          kh = function(hh) {
            const bh = {
              fromN: hh.fromN,
              toN: hh.toN,
              fromTarget: hh.fromTarget,
              toTarget: hh.toTarget,
              pixelScale: hh.pixelScale,
              dpr: hh.dpr,
              pageMinutes: Math.round(hh.pageMs / 6e4 * 100) / 100
            };
            null !== hh.fps && (bh.fps = hh.fps), null !== hh.targetFps && (bh.targetFps = hh.targetFps), null !== hh.displayScale && (bh.displayScale = hh.displayScale);
            const Bh = hh.evidence;
            return void 0 !== Bh && (null !== Bh.gain && (bh.trialGain = Bh.gain), bh.heldFrames = Bh.heldFrames, bh.gpuTimed = Bh.gpuTimed, null !== Bh.mainShare && (bh.mainShare = Bh.mainShare), null !== Bh.afterGain && (bh.afterGain = Bh.afterGain), null !== Bh.gpuBusy && (bh.gpuBusy = Bh.gpuBusy)), bh
          }(bh);
        Promise.all([Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(172), Bh.e(306)]).then((() => Bh(42302))).then((hh => {
          let {
            reportPixelNChange: Bh
          } = hh;
          Bh(bh.why, xh, Vh, kh)
        })).catch((hh => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", hh)
        }))
      } catch (bh) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", bh)
      }
    }), (() => {
      var hh;
      const bh = (0, Zh.H)(Vh.d.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (hh = kB()) && void 0 !== hh ? hh : OB(),
        target: mb(),
        pixelScale: bh,
        auto: jb()
      }
    }));

    function YB() {
      var hh, bh, Bh, xh, Vh;
      return {
        fps: null !== (hh = null === (bh = Eb) || void 0 === bh || null === (Bh = bh.windows.at(-1)) || void 0 === Bh ? void 0 : Bh.fps) && void 0 !== hh ? hh : null,
        targetFps: null !== (xh = null === (Vh = Eb) || void 0 === Vh ? void 0 : Vh.lastTarget()) && void 0 !== xh ? xh : null
      }
    }

    function QB(hh) {
      const bh = {
        fps: "left" === hh.why ? null : hh.fps,
        targetFps: hh.targetFps
      };
      return void 0 !== hh.evidence && (bh.evidence = hh.evidence), bh
    }

    function LB(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Eb && mb() !== TB || iB.note(hh, bh, Bh)
    }

    function pB(hh) {
      fh.e.setItem(ab(), {
        ...Nb(),
        ...hh,
        gpu: bB
      })
    }
    let dB = 0,
      IB = 0,
      JB = 0,
      SB = !1;

    function aB() {
      dB++
    }

    function NB(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (CB(), null === Eb) return;
      hh - JB >= 1e3 && (SB = dB - IB > Rh.c.sceneChange.meshesPerSecond, IB = dB, JB = hh);
      const Vh = jb(),
        kh = iB.lastAuto();
      var vh;
      if (null !== kh && Vh !== kh && LB("chosen", YB()), yb() || Th()) return null === (vh = Lb) || void 0 === vh || vh.stop(), void Eb.paused(hh);
      const Zh = Bh && !document.hidden;
      null !== Lb && (Zh ? Lb.frame(hh, bh, Vh && Eb.currentStep() === pb) : Lb.stop()), Eb.frame(hh, bh, Zh && Vh, SB || xh > 0 || (0, Oh.t)())
    }

    function gB() {
      var hh, bh;
      return null !== (hh = null === (bh = Eb) || void 0 === bh ? void 0 : bh.wantsCause()) && void 0 !== hh && hh
    }

    function FB(hh, bh) {
      var Bh;
      hh >= 0 && (null === (Bh = Eb) || void 0 === Bh || Bh.mainWork(hh, bh))
    }

    function sB(hh, bh) {
      ub.read(hh, bh) && null !== Eb && Eb.gpuFrames(ub.timed, ub.us)
    }

    function qB(hh, bh) {
      if (hB) return;
      hB = !0;
      const xh = YB();
      null !== Eb && (Eb = null, fB = null, HB && pB({
        noGain: void 0
      }));
      try {
        xB()
      } catch (Vh) {
        console.error("The quality steps' resize to the player's n failed", Vh)
      }
      LB("stopped", xh), Promise.all([Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(172), Bh.e(306)]).then((() => Bh(42302))).then((Bh => {
        let {
          reportQualityStepsThrew: xh
        } = Bh;
        xh(hh, bh)
      })).catch((hh => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", hh)
      }))
    }

    function zB() {
      var hh;
      null === (hh = Eb) || void 0 === hh || hh.resized(performance.now()), null === fB || null === Eb || yb() || KB() === XB || (XB = KB(), Eb.hidden(), fB.disturbed())
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);