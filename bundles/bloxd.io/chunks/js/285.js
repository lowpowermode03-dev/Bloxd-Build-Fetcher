export const id = 285;
export const ids = [285];
export const modules = {
  39030: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Xm,
      h: () => Km,
      k: () => hG,
      m: () => QG,
      q: () => xG,
      s: () => am,
      w: () => Ym,
      z: () => Om,
      C: () => tm,
      F: () => cG,
      H: () => bm
    });
    var Qk = Gk(948),
      hk = Gk(19),
      ck = Gk(110),
      xk = Gk(2113),
      Hk = Gk(6894),
      Jk = Gk(6029),
      dk = Gk(6038),
      Zk = Gk(6023),
      jk = Gk(6019),
      Mk = Gk(6027),
      nk = Gk(6043),
      ek = Gk(6052),
      Xk = Gk(39);
    const {
      windows: Uk,
      target: gk,
      stepDown: lk,
      stepUp: pk,
      noGain: qk,
      probe: Ck
    } = dk.e, Rk = 1e3 / 60 * 1.08, Pk = 1e3 / 55, Lk = 1e3 / 45, ik = 1e3 / 30 * .92, Ik = 1e3 / 30 * 1.08;
    class Tk {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(kk, mk) {
        const Gk = kk - this.lastMs;
        this.lastMs = kk;
        const Qk = function(kk) {
          if (kk <= 0 || kk > 100) return -1;
          if (kk <= Rk) return 0;
          if (kk >= Pk && kk <= Lk) return 1;
          return kk >= ik && kk <= Ik ? 2 : -1
        }(Gk);
        0 === Qk && 2 === this.runBand && mk && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Qk !== this.runBand && (this.runBand = Qk, this.runLength = 0), Qk < 0 || ++this.runLength < 3 || (0 === Qk ? this.votes60++ : 1 === Qk ? (this.votesMid++, this.sumMidMs += Gk) : (this.votes30++, mk && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function vk(kk, mk, Gk) {
      const {
        fast: Qk,
        masked: hk,
        longFrame: ck,
        paced: xk
      } = kk;
      return !ck && (Qk && !xk || mk) ? hk && !Gk ? "hold" : "rise" : hk ? kk.dropping ? "break" : "hold" : (ck ? Qk || mk : Qk && !Gk) ? "hold" : "break"
    }
    const Sk = Uk.windowMs,
      uk = Uk.settleMs,
      Dk = Uk.graceMs,
      ak = Uk.minIntervals,
      wk = 1e3 * ak / Sk,
      Ek = Math.floor(1e4 / Sk),
      Yk = qk.backoffMs,
      Ok = qk.maxMs;
    class Kk {
      constructor(kk, mk) {
        let {
          lowest: Gk,
          startStep: Qk = 0,
          noGain: hk = null,
          storesNoGain: ck = !0,
          upWait: xk = null,
          probeShare: Hk = 0,
          fpsCap: Jk = null
        } = mk;
        this.hooks = kk, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Ck.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Tk, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(gk.maxFps, null !== Jk && void 0 !== Jk ? Jk : gk.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Gk, this.probeShare = Hk, this.step = Math.min(Qk, Gk), this.storesNoGain = ck, this.noGain = ck ? hk : null, this.climbing = this.step > 0;
        const dk = Gk + 1;
        this.downUntilMs = new Array(dk).fill(0), this.downBackoffMs = new Array(dk).fill(0), this.noGainFps = new Array(dk).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(dk).fill(0), this.lenientUpFps = new Array(dk).fill(0), this.lenientUpAtMs = new Array(dk).fill(0), this.upFailures = new Array(dk).fill(0), this.upUntilMs = new Array(dk).fill(0), this.probeFailures = new Array(dk).fill(0), this.probeUntilMs = new Array(dk).fill(0), null !== xk && xk.step >= 0 && xk.step < dk && (this.upUntilMs[xk.step] = xk.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(kk, Gk && !Qk), !Gk) return void this.leave(kk);
        const hk = kk - this.lastFrameMs,
          ck = this.resizeStall(kk);
        if (hk > 2e3 && !ck && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = kk, this.quietUntilMs = Math.max(this.quietUntilMs, kk + Dk), this.graceUntilMs = kk + Dk, this.windowStartMs = -1, void(this.slowStartMs = -1);
        hk > 500 && (this.hitch(kk), ck && (this.slowStartMs = -1)), this.lastFrameMs = kk, kk >= this.quietUntilMs && this.countWindow(kk, mk, Qk) || mk && kk >= this.graceUntilMs && this.countSlow(kk, Qk)
      }
      countWindow(kk, mk, Gk) {
        if (this.windowStartMs < 0) return !!mk && (this.windowStartMs = kk, this.lastDrawnMs = kk, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Gk, !1);
        if (this.windowMasked ||= Gk, !mk) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, kk - this.lastDrawnMs), this.lastDrawnMs = kk;
        const Qk = kk - this.windowStartMs;
        if (Qk < Sk) return !1;
        const hk = this.windowIntervals,
          ck = 1e3 * hk / Qk,
          xk = this.windowHeld,
          Hk = this.windowMaxIntervalMs,
          Jk = this.windowMasked;
        if (this.windowStartMs = -1, hk < ak) return !1;
        this.slowStartMs = -1;
        const dk = this.targetFps();
        return this.decide(ck, 1, {
          fast: ck >= dk * gk.cleanShare,
          dropping: ck < dk * gk.dropShare,
          masked: Jk,
          longFrame: Hk > gk.cleanMaxIntervalMs,
          paced: xk > gk.maxHeldFrames && ck < .999 * dk
        }, kk), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(kk, mk) {
        if (this.slowStartMs < 0) return this.slowStartMs = kk, this.slowIntervals = 0, void(this.slowMasked = mk);
        this.slowMasked ||= mk, this.slowIntervals++;
        const Gk = kk - this.slowStartMs;
        if (Gk < 1e4) return;
        const Qk = 1e3 * this.slowIntervals / Gk,
          hk = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(kk, mk), Qk < wk && (this.windowStartMs = -1, this.decide(Qk, Ek, {
          fast: !1,
          dropping: !0,
          masked: hk,
          longFrame: !1,
          paced: !1
        }, kk))
      }
      resizeStall(kk) {
        return this.lastFrameMs - this.resizedMs <= uk && kk - this.lastFrameMs <= 15e3
      }
      paused(kk) {
        this.refresh.frame(kk, !1), kk - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, kk + Dk), this.graceUntilMs = kk + Dk), this.lastFrameMs = kk, this.slowStartMs = -1, this.hitch(kk)
      }
      resized(kk) {
        this.resizedMs = kk, this.hitch(kk)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(kk) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(kk))
      }
      hitch(kk) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, kk + uk)
      }
      left(kk) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const mk = this.phase;
        "watch" !== mk.kind && (this.phase = {
          kind: "watch"
        }, "down" === mk.kind && (this.downUntilMs[mk.from] = kk + Yk, this.noGainFps[mk.from] = 0, 0 === mk.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, kk + Yk)
        })), this.setStep(mk.from, 0, kk, "left"), "up" === mk.kind && (this.climbed = mk.fromClimbed))
      }
      decide(kk, mk, Gk, Qk) {
        const {
          dropping: hk,
          masked: ck
        } = Gk;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Qk,
          step: this.step,
          fps: Math.round(10 * kk) / 10,
          windows: mk,
          masked: ck,
          dropping: hk
        });
        const xk = this.phase;
        switch (xk.kind) {
          case "watch": {
            ck || 1 !== mk || (this.baseFps[this.baseNext] = kk, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const xk = !hk && this.keptAfterDip(this.step) && kk >= this.keptFps[this.step] * pk.recoverGain;
            return void this.watch(kk, mk, vk(Gk, xk, !1), hk, ck, Qk)
          }
          case "down": {
            if (xk.judged += mk, xk.fpsSum += kk * mk, xk.minFps = Math.min(xk.minFps, kk), ck || (xk.clean += mk, xk.cleanFpsSum += kk * mk, xk.cleanMinFps = Math.min(xk.cleanMinFps, kk)), xk.judged < lk.judgeWindows) return;
            const Gk = xk.clean > 0 ? xk.cleanFpsSum / xk.clean : xk.fpsSum / xk.judged;
            if (Gk >= xk.fromFps * lk.keepGain) {
              const kk = xk.clean > 0 ? xk.cleanMinFps : xk.minFps;
              this.keepDown(xk.from, xk.fromFps, Gk, Math.min(kk, xk.fromFps * lk.keepGain), Qk)
            } else this.noGainFrom(xk, Gk, Qk);
            return
          }
          case "up": {
            const mk = this.keptAfterDip(xk.from),
              Hk = vk(Gk, mk && !hk, !0);
            if ("hold" === Hk && (xk.maskedHolds += ck ? 1 : 0, ++xk.holds <= pk.trialHoldWindows)) return;
            if ("rise" !== Hk) return ck || "hold" === Hk && xk.maskedHolds > 0 ? this.spoilTrial(xk, kk, Qk) : this.failTrialOf(xk, kk, Qk), void(this.climbed = xk.fromClimbed);
            if (xk.fpsSum += kk, ck || (xk.cleanJudged++, xk.cleanFpsSum += kk), ++xk.judged >= pk.trialWindows) {
              const Gk = xk.cleanJudged > 0,
                hk = Gk ? xk.cleanFpsSum / xk.cleanJudged : xk.fpsSum / xk.judged;
              if (mk && !this.probeBarMet(hk, xk.baseFps)) return Gk ? this.failTrialOf(xk, kk, Qk) : this.spoilTrial(xk, kk, Qk), void(this.climbed = xk.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: xk.from,
                heldWindows: 0,
                below: xk.fromClimbed
              }, this.lenientUpFps[this.step] = mk ? xk.fpsSum / xk.judged : 0, this.lenientUpAtMs[this.step] = Qk, this.record(Qk, kk, "up_kept")
            }
            return
          }
        }
      }
      watch(kk, mk, Gk, Qk, hk, ck) {
        const xk = this.climbed;
        null !== xk && !Qk && !hk && ++xk.heldWindows >= pk.heldWindows && (this.climbed = null, this.record(ck, kk, "held"), this.hooks.held(this.step)), Qk ? (this.dropRun += mk, this.dropRunFpsSum += kk * mk, this.dropRunMasked ||= hk, hk || (this.dropRunClean += mk, this.dropRunCleanFpsSum += kk * mk)) : this.resetDropRun(), "hold" !== Gk && (this.cleanRun = "rise" === Gk ? this.cleanRun + 1 : 0), Qk ? this.probeQuiet = 0 : hk || this.probeQuiet++;
        const Hk = null !== this.climbed ? pk : lk;
        if (this.dropRun >= (this.dropRunMasked ? Hk.maskedWindows : Hk.dropWindows)) {
          const mk = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Gk = this.dropRunClean >= lk.dropWindows && mk < this.noGainFps[this.step] * qk.heavierShare;
          this.resetDropRun();
          const Qk = this.climbed;
          return void(null !== Qk ? (this.failUp(this.step, Qk.from, kk, ck), this.climbed = Qk.below) : this.step < this.lowest && (Gk || this.waitOver(ck)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: mk,
            early: !this.waitOver(ck),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, mk, ck, "down")))
        }
        const Jk = this.step - 1;
        Jk < 0 || ck < this.upUntilMs[Jk] || (this.cleanRun >= (this.climbing ? pk.climbWindows : pk.cleanWindows) ? this.tryUp(kk, ck, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Ck.windows && this.baseCount > 0 && ck >= this.probeUntilMs[Jk] && this.tryUp(kk, ck, "probe"))
      }
      tryUp(kk, mk, Gk) {
        const Qk = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Qk,
          probe: "probe" === Gk,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, kk, mk, Gk)
      }
      probeBarMet(kk, mk) {
        return 0 === this.probeShare || 0 === mk || kk >= Math.min(mk, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const kk = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((kk, mk) => kk - mk)),
          mk = kk.length >> 1;
        return 0 === kk.length ? 0 : kk.length % 2 === 1 ? kk[mk] : (kk[mk - 1] + kk[mk]) / 2
      }
      waitOver(kk) {
        return !(0 === this.step && null !== this.noGain && kk < this.noGain.untilMs) && kk >= this.downUntilMs[this.step]
      }
      keptAfterDip(kk) {
        return this.keptFps[kk] > 0
      }
      keepDown(kk, mk, Gk, Qk, hk) {
        this.watchAt(this.step), this.keptFps[this.step] = Qk;
        const ck = this.lenientUpFps[kk];
        ck > 0 && hk - this.lenientUpAtMs[kk] < pk.lenientFailMs && mk * pk.recoverGain >= ck && this.failTrial(kk, hk), this.downBackoffMs[kk] = 0, this.noGainFps[kk] = 0, this.record(hk, Gk, "down_kept"), 0 === kk && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Sj(this.step)
      }
      noGainFrom(kk, mk, Gk) {
        var Qk, hk;
        let {
          from: ck,
          fromFps: xk,
          early: Hk
        } = kk;
        const Jk = 0 === ck && this.storesNoGain,
          dk = Jk ? null !== (Qk = null === (hk = this.noGain) || void 0 === hk ? void 0 : hk.backoffMs) && void 0 !== Qk ? Qk : 0 : this.downBackoffMs[ck],
          Zk = 0 === dk ? Yk : Hk ? dk : Math.min(2 * dk, Ok),
          jk = Math.max(xk, mk);
        this.downBackoffMs[ck] = Zk, this.downUntilMs[ck] = Gk + Zk, this.noGainFps[ck] = jk, Jk && (this.noGain = {
          untilMs: Gk + Zk,
          backoffMs: Zk,
          fps: jk
        }, this.hooks.noGain(this.noGain)), this.watchAt(ck), this.setStep(ck, mk, Gk, "no_gain")
      }
      spoilTrial(kk, mk, Gk) {
        kk.probe && (this.probeUntilMs[this.step] = Gk + pk.failWaitsMs[0]), this.watchAt(kk.from), this.setStep(kk.from, mk, Gk, "spoiled")
      }
      failTrialOf(kk, mk, Gk) {
        if (!kk.probe) return void this.failUp(this.step, kk.from, mk, Gk);
        const Qk = pk.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Gk + Qk[Math.min(++this.probeFailures[this.step], Qk.length) - 1], this.watchAt(kk.from), this.setStep(kk.from, mk, Gk, "up_failed")
      }
      failUp(kk, mk, Gk, Qk) {
        this.failTrial(kk, Qk), this.watchAt(mk), this.setStep(mk, Gk, Qk, "up_failed")
      }
      failTrial(kk, mk) {
        this.climbing = !1, this.lenientUpFps[kk] = 0;
        const Gk = pk.failWaitsMs;
        this.upUntilMs[kk] = mk + Gk[Math.min(++this.upFailures[kk], Gk.length) - 1], this.hooks.upFailed(kk)
      }
      watchAt(kk) {
        this.phase = {
          kind: "watch"
        }, this.climbed = kk === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(kk, mk, Gk, Qk) {
        const hk = kk !== this.step;
        hk && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = kk, this.record(Gk, mk, Qk), hk && (this.slowStartMs = -1, this.resized(Gk), this.hooks.changed(kk, this.log[this.log.length - 1]))
      }
      record(kk, mk, Gk) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: kk,
          step: this.step,
          fps: Math.round(10 * mk) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Gk
        })
      }
    }
    var bk = Gk(960),
      tk = Gk(862);
    const Bk = ["target", "chosen", "stopped"];
    const Nk = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Wk(kk) {
      var mk;
      const Gk = Math.floor(kk + 1e-6),
        Qk = null !== (mk = Nk[Gk]) && void 0 !== mk ? mk : "many";
      return kk - Gk < .001 ? Qk : `${Qk} plus`
    }

    function Vk(kk) {
      let {
        fps: mk,
        targetFps: Gk
      } = kk;
      if (null === mk || null === Gk || Gk <= 0) return "fps unread";
      const {
        cleanShare: Qk,
        dropShare: hk
      } = dk.e.target;
      return mk >= Gk * Qk ? "fps at target" : mk < Gk * hk ? "fps dropping" : "fps near target"
    }

    function zk(kk) {
      let {
        dpr: mk,
        displayScale: Gk
      } = kk;
      return null === Gk ? "display scale none" : Math.abs(mk - Gk) < .001 ? "display scale same" : "display scale zoomed"
    }

    function Ak() {
      var kk, mk;
      if ("undefined" === typeof document) return !1;
      const Gk = document;
      return null !== (null !== (kk = null !== (mk = Gk.fullscreenElement) && void 0 !== mk ? mk : Gk.webkitFullscreenElement) && void 0 !== kk ? kk : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const yk = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(kk) {
        const mk = !Bk.includes(kk);
        return !(this.sent.has(kk) || mk && this.governorSent >= 3) && (this.sent.add(kk), mk && this.governorSent++, !0)
      }
    };
    var Fk = Gk(39032),
      fk = Gk(3117),
      rk = Gk(6094),
      sk = Gk(6873);
    const km = "autoGraphics",
      mm = "autoGraphicsProbe",
      Gm = 6048e5,
      Qm = "startScale";

    function hm() {
      return (0, Jk.K)(hk.b.get("clientEscMenuOptions").pixelScale) * (0, Jk.G)()
    }

    function cm() {
      return (0, jk.c)() || (0, ek.j)()
    }

    function xm() {
      const kk = hm(),
        mk = (0, Jk.w)(kk);
      return cm() ? function(kk, mk) {
        const Gk = Rm(kk, mk) + 1;
        return kk.slice(Gk < kk.length ? Gk : 0)
      }(mk, kk) : (0, Mk.h)() && !(0, nk.i)() ? (0, Mk.e)(mk, kk) : null === (0, jk.g)() ? mk : mk.slice(Rm(mk, kk))
    }
    let Hm = null;

    function Jm() {
      if (null === Hm) {
        const kk = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: mk,
            weakKeepShare: Gk
          } = dk.e.probe;
        if (null === kk) Hm = {
          share: (0, Zk.h)() ? Gk : 0,
          byUrl: !1
        };
        else {
          const Qk = Number(kk),
            hk = 1 === Qk ? (0, fk.g)() ? Gk : mk : Qk > .5 && Qk < 1 ? Qk : 0;
          0 !== Qk && 0 === hk && console.warn(`?stepProbe=${kk} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Hm = {
            share: hk,
            byUrl: hk > 0
          }
        }
      }
      return Hm
    }

    function dm() {
      return Jm().share
    }

    function Zm() {
      return Jm().byUrl ? mm : km
    }

    function jm() {
      const kk = Xk.j.getItem(Zm());
      return "object" !== typeof kk || null === kk || "string" !== typeof kk.gpu ? null : kk
    }

    function Mm(kk) {
      return {
        untilEpochMs: Date.now() + (kk.untilMs - performance.now()),
        backoffMs: kk.backoffMs,
        fps: kk.fps
      }
    }

    function nm(kk) {
      return void 0 === kk || "number" !== typeof kk.fps ? null : {
        untilMs: performance.now() + (kk.untilEpochMs - Date.now()),
        backoffMs: kk.backoffMs,
        fps: kk.fps
      }
    }
    let em = null;

    function Xm() {
      if (null === em) {
        const kk = new URLSearchParams(window.location.search).get("msaa");
        em = hk.b.get("clientEscMenuOptions").antiAliasing && ("0" === kk || "1" !== kk && (!(0, Hk.i)("antiAliasing") && (0, fk.g)() || !(0, Hk.i)("antiAliasing") && (0, ek.j)()))
      }
      return em
    }

    function Um(kk) {
      const mk = "number" === typeof kk ? Date.now() - kk : -1;
      return mk >= 0 && mk < Gm
    }
    let gm = null;

    function lm() {
      return gm ??= (0, ck.getDeviceDefaultPixelScale)(), pm(gm)
    }

    function pm(kk) {
      const mk = hk.b.get("clientEscMenuOptions");
      return mk.pixelSmoothing && !(0, Hk.i)("pixelScale") && mk.pixelScale === kk
    }
    let qm = null,
      Cm = 0;

    function om() {
      if (null === qm || Cm !== hm()) {
        var kk;
        Cm = hm();
        const mk = Number(null !== (kk = new URLSearchParams(window.location.search).get(Qm)) && void 0 !== kk ? kk : ""),
          Gk = xm();
        if (mk > 0 && mk <= 1) qm = (0, Jk.E)(Gk, Gk[0] / mk);
        else {
          const kk = jm(),
            mk = Rm(Gk, hm()),
            Qk = !(0, fk.p)() && Um(null === kk || void 0 === kk ? void 0 : kk.heldAt) && (null === kk || void 0 === kk ? void 0 : kk.heldTarget) === hm() ? null === kk || void 0 === kk ? void 0 : kk.heldN : void 0;
          qm = "number" === typeof Qk ? Math.min(mk, (0, Jk.E)(Gk, Qk)) : mk
        }
      }
      return qm
    }

    function Rm(kk, mk) {
      return (0, Jk.E)(kk, (0, Jk.F)(mk))
    }

    function Pm(kk, mk, Gk) {
      const Qk = kk.length - 1;
      if (!(0, ck.isMobile)()) return (0, nk.i)() ? Qk : Math.max(Gk, (0, Jk.o)(kk, mk));
      const hk = (0, Jk.E)(kk, (0, Jk.F)(mk));
      return dm() > 0 && ((0, fk.g)() || (0, Zk.h)()) ? Qk : Math.min(Qk, Math.max(Gk, hk + dk.e.pixels.mobileRungsBelowStart))
    }

    function Lm(kk, mk) {
      var Gk;
      const Qk = mk.indexOf(null !== (Gk = kk.failedUpN) && void 0 !== Gk ? Gk : -1);
      return Qk >= 0 && Um(kk.failedUpAt) ? {
        step: Qk,
        untilMs: performance.now() + dk.e.stepUp.failWaitsMs[0]
      } : null
    }
    let im = null,
      Im = !1,
      Tm = "";
    const Sm = new Set;

    function um() {
      for (const kk of Sm) kk()
    }

    function Dm() {
      return Im ? null : (Am(), null === im ? (null !== gm || null !== (0, ck.peekGpuVendor)() ? lm() : pm(1)) ? om() : null : lm() ? im.currentStep() : null)
    }

    function am() {
      const kk = Dm();
      if (null === kk) return null;
      const mk = xm(),
        Gk = mk[Math.min(kk, mk.length - 1)];
      return Gk === wm() ? null : Gk
    }

    function wm() {
      return (0, Jk.A)(hk.b.get("clientEscMenuOptions").pixelScale, (0, Jk.G)())
    }

    function Em() {
      if (!cm()) return wm();
      const kk = xm();
      return kk[Rm(kk, hm())]
    }

    function Ym() {
      const kk = null === im ? null : am();
      return null !== kk && kk !== Em()
    }

    function Om() {
      const kk = null === im ? null : am();
      return null !== kk && kk > Em()
    }

    function Km() {
      um(), fm("chosen", Fm())
    }

    function bm(kk) {
      return Sm.add(kk), () => {
        Sm.delete(kk)
      }
    }

    function tm(kk, mk, Gk) {
      var hk;
      if (null !== im || Im || (0, fk.p)()) return;
      const ck = (0, Fk.c)(kk, mk, Gk);
      null !== ck && ((0, fk.r)(ck.vendor), (0, ek.o)(), "" !== ck.renderer && (0, Qk.D)(ck.vendor, ck.renderer)), Tm = `${kk}:${(null===ck||void 0===ck?void 0:ck.renderer)||(null===ck||void 0===ck?void 0:ck.vendor)||""}`, (null === (hk = jm()) || void 0 === hk ? void 0 : hk.gpu) !== Tm && (Xk.j.setItem(Zm(), {
        gpu: Tm
      }), qm = null), zm(), ym.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var kk;
          null === (kk = im) || void 0 === kk || kk.hidden()
        } catch (mk) {
          cG(), console.error("The quality steps stopped", mk)
        }
      }))
    }
    let Bm = 0,
      Nm = !0,
      Wm = !0;

    function Vm(kk) {
      Wm && rm(kk)
    }

    function zm() {
      var kk;
      const mk = null !== (kk = jm()) && void 0 !== kk ? kk : {
          gpu: Tm
        },
        Gk = xm();
      Bm = hm();
      const Qk = om();
      Nm = Gk[0] === (0, Jk.w)(Bm)[0] && null === (0, jk.g)(), Wm = !(0, ek.j)(), im = new Kk({
          changed: (kk, mk) => {
            um(), fm(mk.why, {
              fps: "left" === mk.why ? null : mk.fps,
              targetFps: mk.targetFps
            })
          },
          Sj: () => {
            Vm({
              heldN: void 0
            })
          },
          held: kk => {
            var mk;
            const Gk = xm()[kk],
              Qk = {
                heldN: Gk,
                heldAt: Date.now(),
                heldTarget: hm()
              };
            (null === (mk = jm()) || void 0 === mk ? void 0 : mk.failedUpN) === Gk && (Qk.failedUpN = void 0), Vm(Qk)
          },
          upFailed: kk => {
            Vm({
              failedUpN: xm()[kk],
              failedUpAt: Date.now()
            })
          },
          noGain: kk => {
            rm({
              noGain: null === kk ? void 0 : Mm(kk)
            })
          }
        }, {
          lowest: Pm(Gk, Bm, Qk),
          startStep: Qk,
          noGain: Nm ? nm(mk.noGain) : null,
          storesNoGain: Nm,
          upWait: Lm(mk, Gk),
          probeShare: dm(),
          fpsCap: (0, jk.g)()
        }),
        function(kk) {
          const mk = {
            get step() {
              return kk.currentStep()
            },
            get n() {
              var kk;
              return null !== (kk = am()) && void 0 !== kk ? kk : wm()
            },
            get scale() {
              var kk;
              return (0, Jk.w)(hm())[0] / (null !== (kk = am()) && void 0 !== kk ? kk : wm())
            },
            get msaaOff() {
              return Xm()
            },
            get probeShare() {
              return dm()
            },
            log: kk.log,
            windows: kk.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: mk,
            configurable: !0
          })
        }(im), um()
    }

    function Am() {
      if (null !== im && hm() !== Bm) {
        const kk = Fm();
        qm = null, zm(), fm("target", kk)
      }
    }
    const ym = new class {
      constructor(kk, mk) {
        this.send = kk, this.read = mk, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(kk, mk) {
        const Gk = this.last;
        null !== Gk && this.guarded((() => {
          const Qk = this.read();
          if (Qk.n !== Gk.n || Qk.target !== Gk.target) {
            const hk = "target" === kk && Qk.pixelScale !== Gk.pixelScale ? "chosen" : kk;
            this.send({
              fromN: Gk.n,
              toN: Qk.n,
              fromTarget: Gk.target,
              toTarget: Qk.target,
              pixelScale: Qk.pixelScale,
              why: hk,
              ...mk
            })
          }
          this.last = Qk
        }))
      }
      guarded(kk) {
        try {
          kk()
        } catch (mk) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", mk)
        }
      }
    }((function(kk) {
      try {
        if (!yk.take(kk.why)) return;
        const mk = function(kk) {
            var mk;
            return {
              ...kk,
              dpr: (0, Jk.k)(),
              displayScale: null !== (mk = (0, bk.d)()) && void 0 !== mk ? mk : null,
              fullscreen: Ak(),
              iframe: (0, tk.f)(),
              pageMs: performance.now()
            }
          }(kk),
          Qk = function(kk) {
            const {
              fromN: mk,
              toN: Gk,
              why: Qk,
              fullscreen: hk,
              iframe: ck
            } = kk;
            return [`pixel n ${Wk(mk)} to ${Wk(Gk)}`, Qk, Vk(kk), zk(kk), "fullscreen " + (hk ? "yes" : "no"), "iframe " + (ck ? "yes" : "no")].join(", ")
          }(mk),
          hk = function(kk) {
            return {
              why: kk.why,
              fps: null === kk.fps ? "unread" : "read",
              displayScale: null === kk.displayScale ? "none" : "measured",
              fullscreen: String(kk.fullscreen),
              iframe: String(kk.iframe)
            }
          }(mk),
          ck = function(kk) {
            const mk = {
              fromN: kk.fromN,
              toN: kk.toN,
              fromTarget: kk.fromTarget,
              toTarget: kk.toTarget,
              pixelScale: kk.pixelScale,
              dpr: kk.dpr,
              pageMinutes: Math.round(kk.pageMs / 6e4 * 100) / 100
            };
            return null !== kk.fps && (mk.fps = kk.fps), null !== kk.targetFps && (mk.targetFps = kk.targetFps), null !== kk.displayScale && (mk.displayScale = kk.displayScale), mk
          }(mk);
        Promise.all([Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(203), Gk.e(168)]).then((() => Gk(41708))).then((kk => {
          let {
            reportPixelNChange: Gk
          } = kk;
          Gk(mk.why, Qk, hk, ck)
        })).catch((kk => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", kk)
        }))
      } catch (mk) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", mk)
      }
    }), (() => {
      var kk;
      const mk = (0, Jk.K)(hk.b.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (kk = am()) && void 0 !== kk ? kk : wm(),
        target: hm(),
        pixelScale: mk,
        auto: lm()
      }
    }));

    function Fm() {
      var kk, mk, Gk, Qk, hk;
      return {
        fps: null !== (kk = null === (mk = im) || void 0 === mk || null === (Gk = mk.windows.at(-1)) || void 0 === Gk ? void 0 : Gk.fps) && void 0 !== kk ? kk : null,
        targetFps: null !== (Qk = null === (hk = im) || void 0 === hk ? void 0 : hk.lastTarget()) && void 0 !== Qk ? Qk : null
      }
    }

    function fm(kk, mk) {
      null !== im && hm() !== Bm || ym.note(kk, mk)
    }

    function rm(kk) {
      Xk.j.setItem(Zm(), {
        ...jm(),
        ...kk,
        gpu: Tm
      })
    }
    let sm = 0,
      kG = 0,
      mG = 0,
      GG = !1;

    function QG() {
      sm++
    }

    function hG(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Am(), null === im) return;
      kk - mG >= 1e3 && (GG = sm - kG > dk.e.sceneChange.meshesPerSecond, kG = sm, mG = kk);
      const hk = lm(),
        ck = ym.lastAuto();
      null !== ck && hk !== ck && fm("chosen", Fm()), sk.e.isHeld() || rk.c.isHeld() ? im.paused(kk) : im.frame(kk, mk, Gk && !document.hidden && hk, GG || Qk > 0 || (0, xk.p)())
    }

    function cG() {
      if (Im) return;
      Im = !0;
      const kk = Fm();
      null !== im && (im = null, Nm && rm({
        noGain: void 0
      }));
      try {
        um()
      } catch (mk) {
        console.error("The quality steps' resize to the player's n failed", mk)
      }
      fm("stopped", kk)
    }

    function xG() {
      var kk;
      null === (kk = im) || void 0 === kk || kk.resized(performance.now())
    }
  },
  39032: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck
    });
    var Qk = Gk(110),
      hk = Gk(799);

    function ck(kk, mk, Gk) {
      if ("webgpu" === kk) return Gk ? ((0, Qk.seedGpuVendor)(Gk), {
        vendor: Gk,
        renderer: ""
      }) : null;
      try {
        const Gk = function(kk, mk) {
          if ("transferControlToOffscreen" in mk) return "webgl" === kk ? mk.getContext("webgl2") : mk.getContext("webgl");
          return mk.getContext("webgl2")
        }(kk, mk);
        "webgl" === kk && Gk && (0, hk.J)(Gk);
        const ck = null === Gk || void 0 === Gk ? void 0 : Gk.getExtension("WEBGL_debug_renderer_info");
        if (Gk && ck) {
          const kk = String(Gk.getParameter(ck.UNMASKED_VENDOR_WEBGL)),
            mk = String(Gk.getParameter(ck.UNMASKED_RENDERER_WEBGL));
          return (0, Qk.seedGpuVendor)(kk), (0, hk.N)(kk, mk), {
            vendor: kk,
            renderer: mk
          }
        }
        Gk && (0, hk.N)(String(Gk.getParameter(Gk.VENDOR)), String(Gk.getParameter(Gk.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);