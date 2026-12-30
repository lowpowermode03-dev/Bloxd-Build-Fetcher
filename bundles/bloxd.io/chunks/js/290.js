export const id = 290;
export const ids = [290];
export const modules = {
  39776: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      i: () => Kw,
      j: () => sw
    });
    const sw = 64,
      Kw = 1e6;
    class ow {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(ww, dw) {
        const xw = ww - this.timedTotal >>> 0,
          ow = dw - this.usTotal >>> 0,
          vw = this.primed;
        return this.timedTotal = ww, this.usTotal = dw, this.primed = !0, !(!vw || xw > sw || ow > xw * Kw) && (this.timed = xw, this.us = ow, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  39771: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Qd,
      d: () => mx,
      h: () => ux,
      i: () => qx,
      k: () => Nx,
      n: () => lx,
      p: () => rx,
      t: () => hx,
      u: () => Qx,
      w: () => Wx,
      x: () => Hx,
      A: () => bx,
      B: () => Yx,
      D: () => kx,
      H: () => Dx
    });
    var sw = xw(1005),
      Kw = xw(14),
      ow = xw(106),
      vw = xw(2303),
      Ow = xw(6842),
      Ww = xw(6561),
      Sw = xw(6564),
      Cw = xw(6547),
      Hw = xw(6556);
    xw(3921), xw(3929);
    let bw = null;

    function mw() {
      return null !== bw && !(0, ow.isMobile)()
    }
    var Dw = xw(6566),
      Yw = xw(6579),
      tw = xw(30);
    class Mw {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(ww, dw, xw) {
        this.windows += dw, this.fpsSum += ww * dw, this.minFps = Math.min(this.minFps, ww), this.masked ||= xw.masked, xw.masked || (this.clean += dw, this.cleanFpsSum += ww * dw, this.cleanMinFps = Math.min(this.cleanMinFps, ww)), this.held += xw.held, this.mainMs += xw.mainMs, this.mainSpanMs += xw.mainSpanMs, xw.masked || (this.gpuTimed += xw.gpuTimed, this.gpuUs += xw.gpuUs, this.cleanMainMs += xw.mainMs, this.cleanMainSpanMs += xw.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(ww) {
        return this.gpuTimed >= Sw.d.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * ww * 100) / 100 : null
      }
      cause(ww) {
        const [dw, xw] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(ww),
          gpuTimed: this.gpuTimed,
          mainShare: xw > 0 ? Math.round(100 * Math.min(1, dw / xw)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: nw,
      target: Vw,
      stepDown: Iw,
      stepUp: Nw,
      noGain: Pw,
      probe: yw,
      gpuBoundStep: Ew
    } = Sw.d, fw = 1e3 / 60 * 1.08, Jw = 1e3 / 55, pw = 1e3 / 45, Tw = 1e3 / 30 * .92, Uw = 1e3 / 30 * 1.08;
    class iw {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ww, dw) {
        const xw = ww - this.lastMs;
        this.lastMs = ww;
        const sw = function(ww) {
          if (ww <= 0 || ww > 100) return -1;
          if (ww <= fw) return 0;
          if (ww >= Jw && ww <= pw) return 1;
          return ww >= Tw && ww <= Uw ? 2 : -1
        }(xw);
        0 === sw && 2 === this.runBand && dw && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), sw !== this.runBand && (this.runBand = sw, this.runLength = 0), sw < 0 || ++this.runLength < 3 || (0 === sw ? this.votes60++ : 1 === sw ? (this.votesMid++, this.sumMidMs += xw) : (this.votes30++, dw && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function aw(ww, dw, xw) {
      const {
        fast: sw,
        masked: Kw,
        longFrame: ow,
        paced: vw
      } = ww;
      return !ow && (sw && !vw || dw) ? Kw && !xw ? "hold" : "rise" : Kw ? ww.dropping ? "break" : "hold" : (ow ? sw || dw : sw && !xw) ? "hold" : "break"
    }
    const Aw = nw.windowMs,
      jw = nw.settleMs,
      hw = nw.graceMs,
      qw = nw.minIntervals,
      uw = 1e3 * qw / Aw,
      rw = Math.floor(1e4 / Aw),
      lw = Pw.backoffMs,
      kw = Pw.maxMs;

    function Qw(ww, dw) {
      return dw > 0 ? Math.round(ww / dw * 1e3) / 1e3 : 0
    }
    class Rw {
      constructor(ww, dw) {
        let {
          lowest: xw,
          startStep: sw = 0,
          noGain: Kw = null,
          storesNoGain: ow = !0,
          upWait: vw = null,
          probeShare: Ow = 0,
          fpsCap: Ww = null,
          gpuBoundRung: Sw = null,
          gpuBoundOnly: Cw = !1,
          causeStep: Hw = null,
          refresh: bw = new iw
        } = dw;
        this.hooks = ww, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new Mw, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(yw.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new Mw, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = bw, this.gpuBoundRung = null !== Sw && void 0 !== Sw ? Sw : -1, this.gpuBoundOnly = Cw, this.causeStep = null !== Hw && void 0 !== Hw ? Hw : -1, this.maxFps = Math.min(Vw.maxFps, null !== Ww && void 0 !== Ww ? Ww : Vw.maxFps), this.lastTargetFps = this.maxFps, this.lowest = xw, this.probeShare = Ow, this.step = Math.min(sw, xw), this.storesNoGain = ow, this.noGain = ow ? Kw : null, this.climbing = this.step > 0;
        const mw = xw + 1;
        this.downUntilMs = new Array(mw).fill(0), this.downBackoffMs = new Array(mw).fill(0), this.noGainFps = new Array(mw).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(mw).fill(0), this.lenientUpFps = new Array(mw).fill(0), this.lenientUpAtMs = new Array(mw).fill(0), this.upFailures = new Array(mw).fill(0), this.upUntilMs = new Array(mw).fill(0), this.probeFailures = new Array(mw).fill(0), this.probeUntilMs = new Array(mw).fill(0), null !== vw && vw.step >= 0 && vw.step < mw && (this.upUntilMs[vw.step] = vw.untilMs)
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
      gpuFrames(ww, dw) {
        this.windowGpuTimed += ww, this.windowGpuUs += dw
      }
      mainWork(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (dw ? this.ownMainMs += ww : this.pendingMainMs += ww)
      }
      frame(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(ww, xw && !sw), !xw) return void this.leave(ww);
        const Kw = ww - this.lastFrameMs,
          ow = this.resizeStall(ww);
        if (Kw > 2e3 && !ow && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ww, this.quietUntilMs = Math.max(this.quietUntilMs, ww + hw), this.graceUntilMs = ww + hw, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Kw > 500 && (this.hitch(ww), ow && (this.slowStartMs = -1)), this.lastFrameMs = ww, ww >= this.quietUntilMs && this.countWindow(ww, dw, sw) || dw && ww >= this.graceUntilMs && this.countSlow(ww, sw)
      }
      countWindow(ww, dw, xw) {
        if (this.windowStartMs < 0) return !!dw && (this.windowStartMs = ww, this.lastDrawnMs = ww, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = xw, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= xw, !dw) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ww - this.lastDrawnMs), this.lastDrawnMs = ww;
        const sw = ww - this.windowStartMs;
        if (sw < Aw) return !1;
        const Kw = this.windowIntervals,
          ow = 1e3 * Kw / sw,
          vw = this.windowHeld,
          Ow = this.windowMaxIntervalMs,
          Ww = this.windowMasked;
        if (this.windowStartMs = -1, Kw < qw) return !1;
        this.slowStartMs = -1;
        const Sw = this.targetFps();
        return this.decide(ow, 1, {
          fast: ow >= Sw * Vw.cleanShare,
          dropping: ow < Sw * Vw.dropShare,
          masked: Ww,
          longFrame: Ow > Vw.cleanMaxIntervalMs,
          paced: vw > Vw.maxHeldFrames && ow < .999 * Sw,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: vw,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? sw : 0
        }, ww), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ww, dw) {
        if (this.slowStartMs < 0) return this.slowStartMs = ww, this.slowIntervals = 0, this.slowMasked = dw, void(this.slowMainMs = 0);
        this.slowMasked ||= dw, this.slowIntervals++;
        const xw = ww - this.slowStartMs;
        if (xw < 1e4) return;
        const sw = 1e3 * this.slowIntervals / xw,
          Kw = this.slowMasked,
          ow = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(ww, dw), sw < uw && (this.windowStartMs = -1, this.decide(sw, rw, {
          fast: !1,
          dropping: !0,
          masked: Kw,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: ow,
          mainSpanMs: this.wantsCause() ? xw : 0
        }, ww))
      }
      resizeStall(ww) {
        return this.lastFrameMs - this.resizedMs <= jw && ww - this.lastFrameMs <= 15e3
      }
      paused(ww) {
        this.refresh.frame(ww, !1), ww - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ww + hw), this.graceUntilMs = ww + hw), this.lastFrameMs = ww, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(ww)
      }
      resized(ww) {
        this.resizedMs = ww, this.hitch(ww)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(ww) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(ww))
      }
      hitch(ww) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ww + jw)
      }
      left(ww) {
        var dw, xw;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const sw = this.phase;
        "watch" !== sw.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === sw.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, ww + lw)), "down" !== sw.kind && "confirm" !== sw.kind || this.unjudgedDown(sw.from, ww), this.setStep(sw.from, 0, ww, "left"), "up" === sw.kind && (this.climbed = sw.fromClimbed)), null === (dw = (xw = this.hooks).stopped) || void 0 === dw || dw.call(xw)
      }
      unjudgedDown(ww, dw) {
        this.downUntilMs[ww] = dw + lw, this.noGainFps[ww] = 0, 0 === ww && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, dw + lw)
        })
      }
      decide(ww, dw, xw, sw) {
        var Kw, ow, vw, Ow;
        const {
          dropping: Ww,
          masked: Sw
        } = xw;
        128 === this.windows.length && this.windows.shift();
        const Cw = {
          atMs: sw,
          step: this.step,
          fps: Math.round(10 * ww) / 10,
          windows: dw,
          masked: Sw,
          dropping: Ww
        };
        this.windows.push(Cw), null === (Kw = (ow = this.hooks).window) || void 0 === Kw || Kw.call(ow, Cw), this.decideFrom(ww, dw, xw, sw), null === (vw = (Ow = this.hooks).decided) || void 0 === vw || vw.call(Ow)
      }
      decideFrom(ww, dw, xw, sw) {
        const {
          dropping: Kw,
          masked: ow
        } = xw, vw = this.phase;
        switch (vw.kind) {
          case "watch": {
            if (this.held) return;
            ow || 1 !== dw || (this.baseFps[this.baseNext] = ww, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const vw = !Kw && this.keptAfterDip(this.step) && ww >= this.keptFps[this.step] * Nw.recoverGain;
            return void this.watch(ww, dw, aw(xw, vw, !1), xw, sw)
          }
          case "down": {
            const Kw = vw.judged;
            if (Kw.add(ww, dw, xw), Kw.windows < Iw.judgeWindows) return;
            const ow = Kw.fps(),
              Ow = Math.min(Kw.slowestFps(), vw.fromFps * Iw.keepGain);
            return void(vw.gpuBound ? this.judgeRung(vw, ow, Ow, sw) : ow >= vw.fromFps * Iw.keepGain ? this.keepDown(vw.from, vw.fromFps, ow, Ow, sw) : this.noGainFrom(vw, ow, sw))
          }
          case "confirm": {
            if (!this.judgingRungTrial(vw, ww, dw, xw, Ew.confirmWindows, sw)) return;
            const Kw = vw.judged.fps(),
              ow = {
                ...vw.evidence,
                afterGain: Qw(vw.rungFps, Kw)
              };
            return void(this.gpuBoundBarMet(vw.rungFps, Kw) ? (this.setStep(vw.from + 1, vw.rungFps, sw, "down_kept", ow), this.keepDown(vw.from, vw.fromFps, vw.rungFps, vw.markFps, sw, !1)) : this.noGainFrom(vw, this.rungNoGainFps(vw.rungFps, vw.fromFps), sw, ow, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(vw, ww, dw, xw, Ew.releaseTrialWindows, sw)) return;
            const Kw = vw.judged.fps(),
              ow = {
                gain: Qw(Kw, vw.rungFps),
                afterGain: null,
                ...vw.cause
              };
            if (Kw >= vw.rungFps * Ew.releaseShare) this.keptFps[vw.from] = 0, this.noGainFrom({
              from: vw.from - 1,
              fromFps: Kw,
              early: !1
            }, vw.rungFps, sw, ow, "released");
            else {
              const ww = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === ww ? lw : Math.min(2 * ww, kw), this.recheckUntilMs = sw + this.recheckBackoffMs, this.watchAt(vw.from), this.setStep(vw.from, Kw, sw, "recheck_kept", ow)
            }
            return
          }
          case "up": {
            const dw = this.keptAfterDip(vw.from),
              Ow = aw(xw, dw && !Kw, !0);
            if ("hold" === Ow && (vw.maskedHolds += ow ? 1 : 0, ++vw.holds <= Nw.trialHoldWindows)) return;
            if ("rise" !== Ow) return ow || "hold" === Ow && vw.maskedHolds > 0 ? this.spoilTrial(vw, ww, sw) : this.failTrialOf(vw, ww, sw), void(this.climbed = vw.fromClimbed);
            if (vw.fpsSum += ww, ow || (vw.cleanJudged++, vw.cleanFpsSum += ww), ++vw.judged >= Nw.trialWindows) {
              const xw = vw.cleanJudged > 0,
                Kw = xw ? vw.cleanFpsSum / vw.cleanJudged : vw.fpsSum / vw.judged;
              if (dw && !this.probeBarMet(Kw, vw.baseFps)) return xw ? this.failTrialOf(vw, ww, sw) : this.spoilTrial(vw, ww, sw), void(this.climbed = vw.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: vw.from,
                heldWindows: 0,
                below: vw.fromClimbed
              }, this.lenientUpFps[this.step] = dw ? vw.fpsSum / vw.judged : 0, this.lenientUpAtMs[this.step] = sw, this.record(sw, ww, "up_kept")
            }
            return
          }
        }
      }
      watch(ww, dw, xw, sw, Kw) {
        const {
          dropping: ow,
          masked: vw
        } = sw, Ow = this.climbed;
        if (null !== Ow && !ow && !vw && ++Ow.heldWindows >= Nw.heldWindows && (this.climbed = null, this.record(Kw, ww, "held"), this.hooks.held(this.step)), ow ? this.dropRun.add(ww, dw, sw) : this.dropRun.reset(), "hold" !== xw && (this.cleanRun = "rise" === xw ? this.cleanRun + 1 : 0), ow ? this.probeQuiet = 0 : vw || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(ww, dw, sw, Kw)) return;
        const Ww = null !== this.climbed ? Nw : Iw,
          Sw = this.dropRun;
        if (Sw.windows >= (Sw.masked ? Ww.maskedWindows : Ww.dropWindows)) {
          const dw = Sw.fps(),
            xw = Sw.clean >= Iw.dropWindows && dw < this.noGainFps[this.step] * Pw.heavierShare,
            sw = Sw.cause(dw);
          this.dropRun.reset();
          const ow = this.climbed;
          if (this.step !== this.causeStep || null !== ow || this.slowReported || (this.slowReported = !0, this.hooks.slow(sw)), null !== ow) this.failUp(this.step, ow.from, ww, Kw), this.climbed = ow.below;
          else if (this.step < this.lowest && (xw || this.waitOver(Kw))) {
            const ww = this.step + 1 === this.gpuBoundRung,
              xw = ww ? this.rungBlock(sw) : null;
            var Cw;
            if (null !== xw) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], Kw + Ew.cpuBoundWaitMs), void((null === (Cw = this.log.at(-1)) || void 0 === Cw ? void 0 : Cw.why) !== xw && this.setStep(this.step, dw, Kw, xw, {
              gain: null,
              afterGain: null,
              ...sw
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: dw,
              early: !this.waitOver(Kw),
              judged: new Mw,
              gpuBound: ww,
              cause: sw
            }, this.setStep(this.step + 1, dw, Kw, "down")
          }
          return
        }
        const Hw = this.step - 1;
        Hw < 0 || Kw < this.upUntilMs[Hw] || (this.cleanRun >= (this.climbing ? Nw.climbWindows : Nw.cleanWindows) ? this.tryUp(ww, Kw, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= yw.windows && this.baseCount > 0 && Kw >= this.probeUntilMs[Hw] && this.tryUp(ww, Kw, "probe"))
      }
      rungBlock(ww) {
        let {
          mainShare: dw,
          gpuBusy: xw
        } = ww;
        return null !== dw && dw >= Ew.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === xw ? "gpu_unread" : xw < Ew.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(ww, dw, xw) {
        const sw = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: sw,
          probe: "probe" === xw,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ww, dw, xw)
      }
      judgeRung(ww, dw, xw, sw) {
        const Kw = {
          gain: Qw(dw, ww.fromFps),
          afterGain: null,
          ...ww.cause
        };
        if (!this.gpuBoundBarMet(dw, ww.fromFps)) return void this.noGainFrom(ww, this.rungNoGainFps(dw, ww.fromFps), sw, Kw);
        const {
          from: ow,
          fromFps: vw,
          early: Ow
        } = ww;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: ow,
          fromFps: vw,
          early: Ow,
          rungFps: dw,
          markFps: xw,
          evidence: Kw,
          judged: new Mw
        }, this.setStep(ow, dw, sw, "confirm", Kw)
      }
      rungNoGainFps(ww, dw) {
        return Math.min(ww, dw * Iw.keepGain)
      }
      judgingRungTrial(ww, dw, xw, sw, Kw, ow) {
        return xw === rw ? (this.spoilRungTrial(ww, dw, ow), !1) : (ww.judged.add(dw, xw, sw), !(ww.judged.windows < Kw) && (0 !== ww.judged.clean || (this.spoilRungTrial(ww, dw, ow), !1)))
      }
      spoilRungTrial(ww, dw, xw) {
        "confirm" === ww.kind ? this.unjudgedDown(ww.from, xw) : this.recheckUntilMs = Math.max(this.recheckUntilMs, xw + lw), this.watchAt(ww.from), this.setStep(ww.from, dw, xw, "spoiled")
      }
      gpuBoundBarMet(ww, dw) {
        const {
          keepGain: xw,
          cleanShare: sw,
          cleanKeepGain: Kw
        } = Ew;
        return ww >= dw * xw || ww >= this.lastTargetFps * sw && ww >= dw * Kw
      }
      recheckWhenSlow(ww, dw, xw, sw) {
        const Kw = this.rungSlow;
        if (!xw.dropping) return Kw.reset(), !1;
        if (Kw.add(ww, dw, xw), Kw.windows < Ew.releaseDropWindows || sw < this.recheckUntilMs) return !1;
        const ow = Kw.fps(),
          vw = this.step;
        return this.watchAt(vw), this.phase = {
          kind: "recheck",
          from: vw,
          rungFps: ow,
          cause: Kw.cause(ow),
          judged: new Mw
        }, this.setStep(vw - 1, ow, sw, "recheck"), !0
      }
      probeBarMet(ww, dw) {
        return 0 === this.probeShare || 0 === dw || ww >= Math.min(dw, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ww = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ww, dw) => ww - dw)),
          dw = ww.length >> 1;
        return 0 === ww.length ? 0 : ww.length % 2 === 1 ? ww[dw] : (ww[dw - 1] + ww[dw]) / 2
      }
      waitOver(ww) {
        return !(0 === this.step && null !== this.noGain && ww < this.noGain.untilMs) && ww >= this.downUntilMs[this.step]
      }
      keptAfterDip(ww) {
        return this.keptFps[ww] > 0
      }
      keepDown(ww, dw, xw, sw, Kw) {
        let ow = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = sw;
        const vw = this.lenientUpFps[ww];
        vw > 0 && Kw - this.lenientUpAtMs[ww] < Nw.lenientFailMs && dw * Nw.recoverGain >= vw && this.failTrial(ww, Kw), this.downBackoffMs[ww] = 0, this.noGainFps[ww] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), ow && this.record(Kw, xw, "down_kept"), 0 === ww && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Vb(this.step)
      }
      noGainFrom(ww, dw, xw, sw) {
        var Kw, ow;
        let {
          from: vw,
          fromFps: Ow,
          early: Ww
        } = ww, Sw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const Cw = 0 === vw && this.storesNoGain,
          Hw = Cw ? null !== (Kw = null === (ow = this.noGain) || void 0 === ow ? void 0 : ow.backoffMs) && void 0 !== Kw ? Kw : 0 : this.downBackoffMs[vw],
          bw = 0 === Hw ? lw : Ww ? Hw : Math.min(2 * Hw, kw),
          mw = Math.max(Ow, dw);
        this.downBackoffMs[vw] = bw, this.downUntilMs[vw] = xw + bw, this.noGainFps[vw] = mw, Cw && (this.noGain = {
          untilMs: xw + bw,
          backoffMs: bw,
          fps: mw
        }, this.hooks.noGain(this.noGain)), this.watchAt(vw), this.setStep(vw, dw, xw, Sw, sw)
      }
      spoilTrial(ww, dw, xw) {
        ww.probe && (this.probeUntilMs[this.step] = xw + Nw.failWaitsMs[0]), this.watchAt(ww.from), this.setStep(ww.from, dw, xw, "spoiled")
      }
      failTrialOf(ww, dw, xw) {
        if (!ww.probe) return void this.failUp(this.step, ww.from, dw, xw);
        const sw = Nw.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = xw + sw[Math.min(++this.probeFailures[this.step], sw.length) - 1], this.watchAt(ww.from), this.setStep(ww.from, dw, xw, "up_failed")
      }
      failUp(ww, dw, xw, sw) {
        this.failTrial(ww, sw), this.watchAt(dw), this.setStep(dw, xw, sw, "up_failed")
      }
      failTrial(ww, dw) {
        this.climbing = !1, this.lenientUpFps[ww] = 0;
        const xw = Nw.failWaitsMs;
        this.upUntilMs[ww] = dw + xw[Math.min(++this.upFailures[ww], xw.length) - 1], this.hooks.upFailed(ww)
      }
      watchAt(ww) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ww === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(ww, dw, xw, sw, Kw) {
        const ow = ww !== this.step;
        ow && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = ww, this.record(xw, dw, sw, Kw), ow ? (this.slowStartMs = -1, this.resized(xw), this.hooks.changed(ww, this.log[this.log.length - 1])) : void 0 !== Kw && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(ww, dw, xw, sw) {
        64 === this.log.length && this.log.shift();
        const Kw = {
          atMs: ww,
          step: this.step,
          fps: Math.round(10 * dw) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: xw
        };
        void 0 !== sw && (Kw.evidence = sw), this.log.push(Kw)
      }
    }
    var zw = xw(39776),
      ew = xw(1023),
      Gw = xw(903);
    const Fw = ["target", "chosen", "stopped", "next_game"],
      Zw = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const Xw = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Bw(ww) {
      var dw;
      const xw = Math.floor(ww + 1e-6),
        sw = null !== (dw = Xw[xw]) && void 0 !== dw ? dw : "many";
      return ww - xw < .001 ? sw : `${sw} plus`
    }

    function Lw(ww) {
      let {
        fps: dw,
        targetFps: xw
      } = ww;
      if (null === dw || null === xw || xw <= 0) return "fps unread";
      const {
        cleanShare: sw,
        dropShare: Kw
      } = Sw.d.target;
      return dw >= xw * sw ? "fps at target" : dw < xw * Kw ? "fps dropping" : "fps near target"
    }

    function gw(ww) {
      let {
        dpr: dw,
        displayScale: xw
      } = ww;
      return null === xw ? "display scale none" : Math.abs(dw - xw) < .001 ? "display scale same" : "display scale zoomed"
    }

    function wd() {
      var ww, dw;
      if ("undefined" === typeof document) return !1;
      const xw = document;
      return null !== (null !== (ww = null !== (dw = xw.fullscreenElement) && void 0 !== dw ? dw : xw.webkitFullscreenElement) && void 0 !== ww ? ww : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const dd = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(ww) {
        const dw = !Fw.includes(ww) && !Zw.includes(ww);
        return !(this.sent.has(ww) || dw && this.governorSent >= 3) && (this.sent.add(ww), dw && this.governorSent++, !0)
      }
    };
    var xd = xw(39785);
    const sd = 0,
      Kd = 1;
    class od {
      constructor(ww, dw, xw, sw) {
        this.Vb = ww, this.target = dw, this.now = xw, this.hooks = sw, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(ww, dw) {
        var xw, sw;
        const Kw = null !== (xw = null === (sw = this.Vb) || void 0 === sw ? void 0 : sw.sharpness) && void 0 !== xw ? xw : "coarse_once";
        !ww && dw && this.hooks.mark("coarse_once" === Kw ? "steady_open_unpicked" : "coarse" === Kw ? "steady_open_coarse" : "steady_open_sharp"), (ww || "coarse_once" !== Kw) && this.hold(!0)
      }
      window(ww) {
        let {
          windows: dw,
          masked: xw,
          dropping: sw
        } = ww;
        const Kw = xw ? 0 : dw;
        this.held ? this.watchPick(Kw, sw) : (this.all += dw, this.clean += Kw, null === this.trial ? (this.run = sw ? this.run + dw : 0, this.runClean = sw ? this.runClean + Kw : 0) : this.trial.clean += Kw)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(ww) {
        if (this.held) return;
        if ("down" === ww) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const dw = this.trialRead();
        this.trial = null, "no_gain" === ww && dw ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var ww;
        if (this.held) return;
        const dw = this.trialRead();
        if (this.trial = null, !dw) return void this.unread();
        const xw = "coarse_once" === (null === (ww = this.Vb) || void 0 === ww ? void 0 : ww.sharpness);
        this.store(xw ? "coarse" : "coarse_once"), this.hooks.mark(xw ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(xw)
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
      pickSharp(ww) {
        this.store(ww ? "sharp_no_gain" : "sharp"), this.hooks.mark(ww ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(ww) {
        this.held = !0, this.settled = ww, this.hooks.hold()
      }
      store(ww) {
        this.Vb = {
          target: this.target,
          at: this.now(),
          sharpness: ww
        }, this.hooks.store(this.Vb)
      }
      watchPick(ww, dw) {
        var xw;
        const sw = null === (xw = this.Vb) || void 0 === xw ? void 0 : xw.sharpness;
        if (!this.settled || "sharp" !== sw && "sharp_no_gain" !== sw) return;
        if (this.bad = Math.max(0, this.bad + (dw ? ww : -3 * ww)), this.bad < 60) return;
        const Kw = "sharp_no_gain" === sw;
        this.store(Kw ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(Kw ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var vd = xw(6838),
      Od = xw(3322),
      Wd = xw(6645),
      Sd = xw(7543),
      Cd = xw(7547);
    const Hd = Sw.d.windows.windowMs,
      bd = Sw.d.target.maxFps * Sw.d.target.dropShare;
    class md {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(ww, dw, xw) {
        const sw = ww - this.lastMs;
        if (this.lastMs = ww, this.startMs < 0 || sw > 15e3) return this.startMs = dw ? ww : -1, this.drawn = 0, void(this.lowMs = 0);
        if (xw && (this.lowMs += sw), !dw) return;
        this.drawn++;
        const Kw = ww - this.startMs;
        Kw < Hd || ((0, Cd.e)(Kw, 1e3 * this.drawn / Kw < bd, this.lowMs), this.startMs = ww, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var Dd = xw(1693),
      Yd = xw(946);
    const td = "autoGraphics",
      cd = "autoGraphicsProbe",
      Md = 6048e5,
      nd = "startScale";

    function Vd() {
      return (0, Ww.W)(Kw.c.get("clientEscMenuOptions").pixelScale) * (0, Ww.O)()
    }

    function Id() {
      return (0, Cw.d)() || (0, Yw.l)()
    }

    function Nd() {
      return (0, Cw.k)() && !(0, Yw.l)()
    }

    function Pd() {
      const ww = Vd(),
        dw = (0, Ww.z)(ww);
      if (Id()) return function(ww, dw) {
        const xw = gd(ww, dw) + 1;
        return ww.slice(xw < ww.length ? xw : 0)
      }(dw, ww);
      if (Nd()) {
        const xw = gd(dw, ww);
        return dw.slice(xw, xw + 2)
      }
      return Ed() ? (0, Hw.i)(dw, ww) : null === (0, Cw.g)() ? dw : dw.slice(gd(dw, ww))
    }

    function yd() {
      return Id() || Nd() || (0, Dw.j)()
    }

    function Ed() {
      return (0, Hw.k)() && !yd()
    }

    function fd(ww) {
      return null === (0, Hw.f)() || yd() ? null : (0, Hw.d)((0, Ww.z)(ww), ww)
    }
    let Jd = null,
      pd = -1;
    const Td = new Set;

    function Ud(ww, dw) {
      Td.has(ww) || (Td.add(ww), (0, Dd.p)(dw))
    }
    let Ad = null;

    function jd() {
      if (null === Ad) {
        const ww = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: dw,
            weakKeepShare: xw
          } = Sw.d.probe;
        if (null === ww) Ad = 0;
        else {
          const sw = Number(ww),
            Kw = 1 === sw ? (0, Od.e)() ? xw : dw : sw > .5 && sw < 1 ? sw : 0;
          0 !== sw && 0 === Kw && console.warn(`?stepProbe=${ww} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ad = Kw
        }
      }
      return Ad
    }

    function hd() {
      return jd() > 0 ? cd : td
    }

    function qd() {
      const ww = tw.k.getItem(hd());
      return "object" !== typeof ww || null === ww || "string" !== typeof ww.gpu ? null : ww
    }

    function ud(ww) {
      return {
        untilEpochMs: Date.now() + (ww.untilMs - performance.now()),
        backoffMs: ww.backoffMs,
        fps: ww.fps
      }
    }

    function rd(ww) {
      return void 0 === ww || "number" !== typeof ww.fps ? null : {
        untilMs: performance.now() + (ww.untilEpochMs - Date.now()),
        backoffMs: ww.backoffMs,
        fps: ww.fps
      }
    }
    let ld = null;

    function kd() {
      if (null === ld) {
        const ww = new URLSearchParams(window.location.search).get("msaa");
        ld = Kw.c.get("clientEscMenuOptions").antiAliasing && ("0" === ww || "1" !== ww && (!(0, Ow.e)("antiAliasing") && (0, Od.e)() || !(0, Ow.e)("antiAliasing") && (0, Yw.l)()))
      }
      return ld
    }

    function Qd() {
      return kd() || (0, vd.m)()
    }

    function Rd(ww) {
      const dw = "number" === typeof ww ? Date.now() - ww : -1;
      return dw >= 0 && dw < Md
    }
    let zd = null;

    function ed() {
      return zd ??= (0, ow.getDeviceDefaultPixelScale)(), Gd(zd)
    }

    function Gd(ww) {
      const dw = Kw.c.get("clientEscMenuOptions");
      return dw.pixelSmoothing && !(0, Ow.e)("pixelScale") && dw.pixelScale === ww
    }

    function Fd() {
      var ww;
      const dw = null === (ww = qd()) || void 0 === ww ? void 0 : ww.steady;
      return (null === dw || void 0 === dw ? void 0 : dw.target) === Vd() && Rd(dw.at) ? dw : null
    }

    function Zd() {
      return Sd.d.isHeld() || Wd.e.isHeld()
    }
    let Xd = null,
      Bd = 0;

    function Ld() {
      if (null === Xd || Bd !== Vd()) {
        var ww;
        Bd = Vd();
        const xw = Number(null !== (ww = new URLSearchParams(window.location.search).get(nd)) && void 0 !== ww ? ww : ""),
          sw = Pd();
        if (xw > 0 && xw <= 1) Xd = (0, Ww.H)(sw, sw[0] / xw);
        else if (Nd()) Xd = Math.min("coarse" === (null === (dw = Fd()) || void 0 === dw ? void 0 : dw.sharpness) ? Kd : sd, sw.length - 1);
        else {
          const ww = qd(),
            dw = gd(sw, Vd()),
            xw = !(0, Od.l)() && Rd(null === ww || void 0 === ww ? void 0 : ww.heldAt) && (null === ww || void 0 === ww ? void 0 : ww.heldTarget) === Vd() ? null === ww || void 0 === ww ? void 0 : ww.heldN : void 0;
          Xd = "number" === typeof xw ? Math.min(dw, (0, Ww.H)(sw, xw)) : dw
        }
      }
      var dw;
      return Xd
    }

    function gd(ww, dw) {
      return (0, Ww.H)(ww, (0, Ww.L)(dw))
    }

    function wx(ww, dw) {
      var xw;
      const sw = dw.indexOf(null !== (xw = ww.failedUpN) && void 0 !== xw ? xw : -1);
      return sw >= 0 && Rd(ww.failedUpAt) ? {
        step: sw,
        untilMs: performance.now() + Sw.d.stepUp.failWaitsMs[0]
      } : null
    }
    let dx = null;
    const xx = new zw.e;
    let sx = !1,
      Kx = "";
    const ox = new Set;

    function vx() {
      for (const ww of ox) ww()
    }

    function Ox() {
      return sx ? null : (Ex(), null === dx ? (null !== zd || null !== (0, ow.peekGpuVendor)() ? ed() : Gd(1)) ? Ld() : null : ed() ? dx.currentStep() : null)
    }

    function Wx() {
      const ww = function(ww) {
        return mw() ? bw ? (0, Hw.j)(ww) : (0, Ww.L)(ww) : null
      }(Vd());
      if (null !== ww) return ww === Sx() ? null : ww;
      const dw = Ox();
      if (null === dw) return null;
      const xw = Pd(),
        sw = xw[Math.min(dw, xw.length - 1)];
      return sw === Sx() ? null : sw
    }

    function Sx() {
      return (0, Ww.C)(Kw.c.get("clientEscMenuOptions").pixelScale, (0, Ww.O)())
    }

    function Cx() {
      if (Nd()) return Pd()[Ld()];
      if (!Id()) return Sx();
      const ww = Pd();
      return ww[gd(ww, Vd())]
    }

    function Hx() {
      const ww = null === dx || mw() ? null : Wx();
      return null !== ww && ww !== Cx()
    }

    function bx() {
      const ww = null === dx || mw() ? null : Wx();
      return null !== ww && ww > Cx()
    }

    function mx() {
      vx(), Tx("chosen", Jx())
    }

    function Dx(ww) {
      return ox.add(ww), () => {
        ox.delete(ww)
      }
    }

    function Yx(ww, dw, xw) {
      var Kw;
      if (null !== dx || sx || (0, Od.l)()) return;
      const ow = (0, xd.j)(ww, dw, xw);
      null !== ow && ((0, Od.n)(ow.vendor), (0, Yw.r)(), "" !== ow.renderer && (0, sw.E)(ow.vendor, ow.renderer)), Kx = `${ww}:${(null===ow||void 0===ow?void 0:ow.renderer)||(null===ow||void 0===ow?void 0:ow.vendor)||""}`, (null === (Kw = qd()) || void 0 === Kw ? void 0 : Kw.gpu) !== Kx && (tw.k.setItem(hd(), {
        gpu: Kx
      }), Xd = null), yx(), fx.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ww, dw;
          null === (ww = Jd) || void 0 === ww || ww.stop(), null === (dw = dx) || void 0 === dw || dw.hidden()
        } catch (xw) {
          kx("hidden", xw), console.error("The quality steps stopped", xw)
        }
      }))
    }
    let tx = 0,
      cx = !0,
      Mx = !0,
      nx = null,
      Vx = "";

    function Ix() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function Nx() {
      null !== nx && null !== dx && (Xd = null, nx.reopens() && (yx(dx.refresh), Tx("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function Px(ww) {
      Mx && Ux(ww)
    }

    function yx(ww) {
      var dw;
      const xw = null !== (dw = qd()) && void 0 !== dw ? dw : {
          gpu: Kx
        },
        sw = Pd();
      tx = Vd();
      const Kw = Ld(),
        vw = Nd();
      cx = !vw && sw[0] === (0, Ww.z)(tx)[0] && null === (0, Cw.g)(), Mx = !vw && !(0, Yw.l)();
      const Ow = function(ww, dw, xw) {
          const sw = ww.length - 1;
          if (!(0, ow.isMobile)()) return (0, Dw.j)() ? sw : Math.max(xw, (0, Ww.t)(ww, dw));
          const Kw = (0, Ww.H)(ww, (0, Ww.L)(dw));
          return jd() > 0 && (0, Od.e)() ? sw : Math.min(sw, Math.max(xw, Kw + Sw.d.pixels.mobileRungsBelowStart))
        }(sw, tx, Kw),
        bw = function(ww, dw) {
          return Ed() && (0, Hw.e)((0, Ww.z)(dw), dw) ? ww.length - 1 : null
        }(sw, tx);
      pd = null !== bw && void 0 !== bw ? bw : -1, Jd ??= null === (0, Hw.f)() ? null : new md;
      const mw = ww => {
        const dw = function(ww, dw) {
          let {
            why: xw,
            step: sw,
            evidence: Kw
          } = ww;
          if (null === dw) return null;
          if ("down" === xw) return sw === dw ? "floor_tried" : null;
          if (void 0 === Kw) return null;
          switch (xw) {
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
        }(ww, bw);
        null !== dw && Ud(dw, {
          milestone: "desktop_floor_step",
          value: dw,
          atMs: performance.now()
        })
      };
      dx = new Rw({
          changed: (ww, dw) => {
            var xw;
            null === (xw = nx) || void 0 === xw || xw.changed(dw.why), vx(), Tx(dw.why, px(dw)), mw(dw)
          },
          judged: ww => {
            Tx(ww.why, px(ww), !0), mw(ww)
          },
          slow: ww => {
            let {
              gpuBusy: dw,
              gpuTimed: xw,
              mainShare: sw
            } = ww;
            Ud("slow", {
              milestone: "desktop_floor_slow",
              value: (0, Yd.Mc)(dw, xw, sw),
              atMs: performance.now()
            })
          },
          Vb: () => {
            var ww;
            null === (ww = nx) || void 0 === ww || ww.keptCoarse(), Px({
              heldN: void 0
            })
          },
          held: ww => {
            var dw;
            const xw = Pd()[ww],
              sw = {
                heldN: xw,
                heldAt: Date.now(),
                heldTarget: Vd()
              };
            (null === (dw = qd()) || void 0 === dw ? void 0 : dw.failedUpN) === xw && (sw.failedUpN = void 0), Px(sw)
          },
          upFailed: ww => {
            Px({
              failedUpN: Pd()[ww],
              failedUpAt: Date.now()
            })
          },
          noGain: ww => {
            Ux({
              noGain: null === ww ? void 0 : ud(ww)
            })
          },
          window: ww => {
            var dw;
            null === (dw = nx) || void 0 === dw || dw.window(ww)
          },
          decided: () => {
            var ww;
            null === (ww = nx) || void 0 === ww || ww.settle()
          },
          stopped: () => {
            var ww;
            null === (ww = nx) || void 0 === ww || ww.stopped()
          }
        }, {
          lowest: Ow,
          startStep: Kw,
          noGain: cx ? rd(xw.noGain) : null,
          storesNoGain: cx,
          upWait: vw ? null : wx(xw, sw),
          probeShare: jd(),
          fpsCap: (0, Cw.g)(),
          gpuBoundRung: bw,
          gpuBoundOnly: "floor075_gpu" === (0, Hw.f)(),
          causeStep: fd(tx),
          refresh: ww
        }), xx.reset(), nx = null, vw && function(ww, dw) {
          nx = new od(Fd(), Vd(), Date.now, {
            store: ww => {
              Ux({
                steady: ww
              })
            },
            mark: ww => {
              Ud(ww.startsWith("steady_open_") ? "steady_open" : ww, {
                milestone: "steady_picture",
                value: ww,
                atMs: performance.now()
              })
            },
            hold: () => {
              ww.hold()
            }
          }), Vx = Ix(), nx.start(dw === sd, ed())
        }(dx, Ow),
        function(ww) {
          const dw = {
            get step() {
              return ww.currentStep()
            },
            get n() {
              var ww;
              return null !== (ww = Wx()) && void 0 !== ww ? ww : Sx()
            },
            get scale() {
              var ww;
              return (0, Ww.z)(Vd())[0] / (null !== (ww = Wx()) && void 0 !== ww ? ww : Sx())
            },
            get msaaOff() {
              return Qd()
            },
            get probeShare() {
              return jd()
            },
            log: ww.log,
            windows: ww.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: dw,
            configurable: !0
          })
        }(dx), vx()
    }

    function Ex() {
      if (null !== dx && Vd() !== tx) {
        const ww = Jx();
        Xd = null, yx(), Tx("target", ww)
      }
    }
    const fx = new class {
      constructor(ww, dw) {
        this.send = ww, this.read = dw, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const sw = this.last;
        null !== sw && this.guarded((() => {
          const Kw = this.read();
          if (xw || Kw.n !== sw.n || Kw.target !== sw.target) {
            const xw = "target" === ww && Kw.pixelScale !== sw.pixelScale ? "chosen" : ww;
            this.send({
              fromN: sw.n,
              toN: Kw.n,
              fromTarget: sw.target,
              toTarget: Kw.target,
              pixelScale: Kw.pixelScale,
              why: xw,
              ...dw
            })
          }
          this.last = Kw
        }))
      }
      guarded(ww) {
        try {
          ww()
        } catch (dw) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", dw)
        }
      }
    }((function(ww) {
      try {
        if (!dd.take(ww.why)) return;
        const dw = function(ww) {
            var dw;
            return {
              ...ww,
              dpr: (0, Ww.q)(),
              displayScale: null !== (dw = (0, ew.d)()) && void 0 !== dw ? dw : null,
              fullscreen: wd(),
              iframe: (0, Gw.e)(),
              pageMs: performance.now()
            }
          }(ww),
          sw = function(ww) {
            const {
              fromN: dw,
              toN: xw,
              why: sw,
              fullscreen: Kw,
              iframe: ow
            } = ww;
            return [`pixel n ${Bw(dw)} to ${Bw(xw)}`, sw, Lw(ww), gw(ww), "fullscreen " + (Kw ? "yes" : "no"), "iframe " + (ow ? "yes" : "no")].join(", ")
          }(dw),
          Kw = function(ww) {
            return {
              why: ww.why,
              fps: null === ww.fps ? "unread" : "read",
              displayScale: null === ww.displayScale ? "none" : "measured",
              fullscreen: String(ww.fullscreen),
              iframe: String(ww.iframe)
            }
          }(dw),
          ow = function(ww) {
            const dw = {
              fromN: ww.fromN,
              toN: ww.toN,
              fromTarget: ww.fromTarget,
              toTarget: ww.toTarget,
              pixelScale: ww.pixelScale,
              dpr: ww.dpr,
              pageMinutes: Math.round(ww.pageMs / 6e4 * 100) / 100
            };
            null !== ww.fps && (dw.fps = ww.fps), null !== ww.targetFps && (dw.targetFps = ww.targetFps), null !== ww.displayScale && (dw.displayScale = ww.displayScale);
            const xw = ww.evidence;
            return void 0 !== xw && (null !== xw.gain && (dw.trialGain = xw.gain), dw.heldFrames = xw.heldFrames, dw.gpuTimed = xw.gpuTimed, null !== xw.mainShare && (dw.mainShare = xw.mainShare), null !== xw.afterGain && (dw.afterGain = xw.afterGain), null !== xw.gpuBusy && (dw.gpuBusy = xw.gpuBusy)), dw
          }(dw);
        Promise.all([xw.e(106), xw.e(122), xw.e(308), xw.e(152), xw.e(172), xw.e(306)]).then((() => xw(42380))).then((ww => {
          let {
            reportPixelNChange: xw
          } = ww;
          xw(dw.why, sw, Kw, ow)
        })).catch((ww => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", ww)
        }))
      } catch (dw) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", dw)
      }
    }), (() => {
      var ww;
      const dw = (0, Ww.W)(Kw.c.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (ww = Wx()) && void 0 !== ww ? ww : Sx(),
        target: Vd(),
        pixelScale: dw,
        auto: ed()
      }
    }));

    function Jx() {
      var ww, dw, xw, sw, Kw;
      return {
        fps: null !== (ww = null === (dw = dx) || void 0 === dw || null === (xw = dw.windows.at(-1)) || void 0 === xw ? void 0 : xw.fps) && void 0 !== ww ? ww : null,
        targetFps: null !== (sw = null === (Kw = dx) || void 0 === Kw ? void 0 : Kw.lastTarget()) && void 0 !== sw ? sw : null
      }
    }

    function px(ww) {
      const dw = {
        fps: "left" === ww.why ? null : ww.fps,
        targetFps: ww.targetFps
      };
      return void 0 !== ww.evidence && (dw.evidence = ww.evidence), dw
    }

    function Tx(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== dx && Vd() !== tx || fx.note(ww, dw, xw)
    }

    function Ux(ww) {
      tw.k.setItem(hd(), {
        ...qd(),
        ...ww,
        gpu: Kx
      })
    }
    let ix = 0,
      ax = 0,
      Ax = 0,
      jx = !1;

    function hx() {
      ix++
    }

    function qx(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Ex(), null === dx) return;
      ww - Ax >= 1e3 && (jx = ix - ax > Sw.d.sceneChange.meshesPerSecond, ax = ix, Ax = ww);
      const Kw = ed(),
        ow = fx.lastAuto();
      var Ow;
      if (null !== ow && Kw !== ow && Tx("chosen", Jx()), Zd() || mw()) return null === (Ow = Jd) || void 0 === Ow || Ow.stop(), void dx.paused(ww);
      const Ww = xw && !document.hidden;
      null !== Jd && (Ww ? Jd.frame(ww, dw, Kw && dx.currentStep() === pd) : Jd.stop()), dx.frame(ww, dw, Ww && Kw, jx || sw > 0 || (0, vw.q)())
    }

    function ux() {
      var ww, dw;
      return null !== (ww = null === (dw = dx) || void 0 === dw ? void 0 : dw.wantsCause()) && void 0 !== ww && ww
    }

    function rx(ww, dw) {
      var xw;
      ww >= 0 && (null === (xw = dx) || void 0 === xw || xw.mainWork(ww, dw))
    }

    function lx(ww, dw) {
      xx.read(ww, dw) && null !== dx && dx.gpuFrames(xx.timed, xx.us)
    }

    function kx(ww, dw) {
      if (sx) return;
      sx = !0;
      const sw = Jx();
      null !== dx && (dx = null, nx = null, cx && Ux({
        noGain: void 0
      }));
      try {
        vx()
      } catch (Kw) {
        console.error("The quality steps' resize to the player's n failed", Kw)
      }
      Tx("stopped", sw), Promise.all([xw.e(106), xw.e(122), xw.e(308), xw.e(152), xw.e(172), xw.e(306)]).then((() => xw(42380))).then((xw => {
        let {
          reportQualityStepsThrew: sw
        } = xw;
        sw(ww, dw)
      })).catch((ww => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", ww)
      }))
    }

    function Qx() {
      var ww;
      null === (ww = dx) || void 0 === ww || ww.resized(performance.now()), null === nx || null === dx || Zd() || Ix() === Vx || (Vx = Ix(), dx.hidden(), nx.disturbed())
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);