export const id = 30;
export const ids = [30];
export const modules = {
  12713: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      g: () => DE,
      i: () => UE
    });
    XE(33);
    var uE = XE(2628),
      OE = XE(1931),
      pE = XE(1912);
    const lE = EE => {
        var mE, XE;
        return (0, pE.k)() && null !== (mE = null === (XE = (0, OE.h)()) || void 0 === XE ? void 0 : XE.getGlyphForNoaAction(EE)) && void 0 !== mE ? mE : null
      },
      UE = "controllerGlyph:",
      DE = EE => EE.startsWith(UE);
    pE.d, uE.d, uE.b
  },
  12529: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      h: () => OE
    });
    let uE = null;
    const OE = function(EE) {
        const mE = {
          cycle: EE,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return uE = mE, () => {
          uE === mE && (uE = null)
        }
      },
      pE = () => {
        var EE;
        return null !== (EE = uE) && void 0 !== EE && EE.canCycle() ? uE.cycle : null
      }
  },
  65070: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => dX
    });
    const uE = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var OE = XE(86),
      pE = XE(4274),
      lE = XE(1392),
      UE = XE.n(lE),
      DE = XE(25),
      qE = XE(1912),
      CE = XE(51),
      IE = XE(1530),
      cE = XE(41738),
      LE = XE(1979),
      ME = XE(33);
    var eE = XE(65073),
      AE = XE(65075);
    const PE = 2 * Math.PI * 17;

    function oE(EE, mE, XE) {
      const {
        santaMarketMinX: uE,
        santaMarketMinZ: OE,
        santaMarketSize: pE
      } = EE;
      return (0, AE.e)(mE, XE, {
        mapMinX: uE,
        mapMaxX: uE + pE,
        mapMinZ: OE,
        mapMaxZ: OE + pE
      })
    }

    function JE(EE) {
      const mE = 100 / 3;
      return [EE % 3 * mE, Math.floor(EE / 3) * mE]
    }

    function TE(EE, mE, XE) {
      return function(EE, mE, XE, uE, OE) {
        const pE = XE / 3,
          lE = EE => Math.min(2, Math.max(0, Math.floor(EE / pE)));
        return 3 * lE(OE - mE) + 2 - lE(uE - EE)
      }(EE.santaMarketMinX, EE.santaMarketMinZ, EE.santaMarketSize, mE, XE)
    }
    const yE = "secretSantaDistrictEntered",
      bE = "data-here";
    class HE {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(EE, mE, XE, uE, OE) {
        const pE = performance.now(),
          lE = 100 / EE.santaMarketSize,
          UE = 4 + .008 * Math.min(1e3, pE - this.lastAt),
          DE = Math.hypot(mE - this.lastLeft, XE - this.lastTop) > UE * lE;
        this.lastLeft = mE, this.lastTop = XE, this.lastAt = pE;
        const qE = DE ? -1 : this.here,
          CE = function(EE, mE, XE, uE, OE) {
            if (EE >= 0) {
              const mE = 100 / 3,
                [pE, lE] = JE(EE);
              if (XE >= pE - OE && XE <= pE + mE + OE && uE >= lE - OE && uE <= lE + mE + OE) return EE
            }
            return mE
          }(qE, uE, mE, XE, 1.5 * lE);
        if (CE !== this.here) {
          var IE, cE, LE;
          this.here = CE;
          const mE = EE.santaMarketDistricts[CE];
          qE >= 0 && pE - (null !== (IE = this.bannerAt[CE]) && void 0 !== IE ? IE : -1 / 0) >= 8e3 ? (this.bannerAt[CE] = pE, this.bannerSeq++, this.setBanner({
            key: mE,
            seq: this.bannerSeq,
            at: pE
          })) : (null !== (cE = null === (LE = this.getBanner()) || void 0 === LE ? void 0 : LE.key) && void 0 !== cE ? cE : mE) !== mE && this.setBanner(null)
        }
        var ME, eE;
        this.here !== this.drawnHere && (null === (ME = this.drawnCell) || void 0 === ME || ME.removeAttribute(bE), this.drawnCell = OE.querySelector(`[data-district="${this.here}"]`), null === (eE = this.drawnCell) || void 0 === eE || eE.setAttribute(bE, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(EE) {
        null === EE && null === this.banner || (this.banner = EE, ME.n.DI(yE, EE))
      }
    }

    function hE(EE, mE) {
      if (!EE || "none" === EE.santaHintState || null === EE.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === EE.santaHintState) return {
        kind: "lost"
      };
      var XE;
      if (null !== EE.santaHintScarf) return {
        kind: "look",
        scarf: EE.santaHintScarf,
        hat: null !== (XE = EE.santaHintHat) && void 0 !== XE ? XE : null
      };
      const uE = null === mE || void 0 === mE ? void 0 : mE.santaMarketDistricts[EE.santaHintDistrict];
      return uE ? {
        kind: "district",
        district: uE
      } : {
        kind: "hunting"
      }
    }
    const jE = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      zE = ["blend", "clues", "bells", "tree", "coal"],
      QE = "secretSantaGiftedTipNext";
    const SE = "secretSantaTipChanged";
    class iE {
      constructor() {
        this.shown = null, this.count = 0, this.du = null, this.hideTimer = null
      }
      RI(EE) {
        this.clearTimers(), this.du = setTimeout((() => {
          var mE;
          this.du = null;
          const {
            tip: XE,
            next: uE
          } = function(EE, mE) {
            if ("caught" === EE || "coaled" === EE) return {
              tip: EE,
              next: mE
            };
            const XE = mE % zE.length;
            return {
              tip: zE[XE],
              next: XE + 1
            }
          }(EE, null !== (mE = CE.f.getItem(QE)) && void 0 !== mE ? mE : 0);
          "gifted" === EE && CE.f.setItem(QE, uE), this.showNow({
            tip: XE,
            id: ++this.count
          })
        }), 700)
      }
      show(EE) {
        this.clearTimers(), this.showNow({
          tip: EE,
          id: ++this.count
        })
      }
      showNaughty(EE, mE) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: hE(EE, mE)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(EE) {
        this.set(EE), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(EE) {
        EE !== this.shown && (this.shown = EE, ME.n.DI(SE, EE))
      }
      clearTimers() {
        this.du && (clearTimeout(this.du), this.du = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class sE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = EE, this.minSpanMs = mE, this.element = null, this.animation = null
      }
      bind(EE, mE, XE) {
        this.element = EE, this.run(mE, XE)
      }
      run(EE) {
        var mE;
        let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (mE = this.animation) || void 0 === mE || mE.cancel(), this.animation = null, !this.element || null === EE) return;
        const uE = Math.max(1, XE, this.minSpanMs),
          OE = uE - XE,
          pE = EE => Math.max(0, Math.min(1, EE / uE));
        this.animation = this.element.animate([this.at(pE(Math.max(0, EE) + OE)), this.at(pE(OE))], {
          duration: Math.max(1, EE),
          fill: "forwards"
        })
      }
    }

    function RE() {
      return new sE((EE => ({
        opacity: .5 + .5 * EE
      })), 5e3)
    }
    class BE {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(EE, mE, XE) {
        var uE, OE;
        this.forgetOldRoundTrips(EE);
        const pE = EE - this.lastPressAt;
        if (this.lastPressAt = EE, pE < this.quietMs() || this.awaitingTimedOut(EE) || "idle" !== this.state || XE || EE < this.cooldownUntil || null === mE) return 0;
        const lE = Math.max(0, mE.awaySpeed) * ((null !== (uE = this.averageRoundTrip) && void 0 !== uE ? uE : 300) / 1e3);
        return mE.distance + lE > 5 ? 0 : (this.state = "predicted", this.predictedAt = EE, 500 + (null !== (OE = this.averageRoundTrip) && void 0 !== OE ? OE : 0))
      }
      RI(EE, mE, XE) {
        const uE = mE > 0 || !XE,
          OE = "predicted" === this.state;
        return XE && (this.cooldownUntil = EE + 1e3), uE && OE ? this.learnRoundTrip(EE, EE - this.predictedAt) : uE && this.awaitingTimedOut(EE) && (this.timedOutPressAt = null), mE > 0 ? (this.state = "confirmed", OE ? null : {
          kind: "start",
          ms: mE
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: XE
        })
      }
      expired(EE) {
        var mE;
        return !("predicted" !== this.state || EE - this.predictedAt < 1200 + (null !== (mE = this.averageRoundTrip) && void 0 !== mE ? mE : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(EE, EE - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var EE;
        const mE = this.recentRoundTrips.reduce(((EE, mE) => {
          let {
            ms: XE
          } = mE;
          return Math.max(EE, XE)
        }), null !== (EE = this.averageRoundTrip) && void 0 !== EE ? EE : 0);
        return Math.max(300, mE > 0 ? 1.5 * mE + 300 : 1e3)
      }
      awaitingTimedOut(EE) {
        return null !== this.timedOutPressAt && EE - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(EE) {
        for (; this.recentRoundTrips.length > 0 && EE - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(EE, mE) {
        const XE = Math.min(2e3, Math.max(0, mE));
        this.averageRoundTrip = null === this.averageRoundTrip ? XE : this.averageRoundTrip + .3 * (XE - this.averageRoundTrip), this.recentRoundTrips.push({
          at: EE,
          ms: XE
        })
      }
    }
    const fE = "secretSantaHudChanged",
      KE = "SecretSantaHudShown",
      gE = "SecretSantaMatchOrFinish",
      WE = "SecretSantaNaughtyLock",
      xE = ["Wrapping", "Naughty", "Cancelled"],
      NE = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class FE {
      constructor(EE) {
        this.onWrapStart = EE, this.view = NE, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new sE((EE => ({
          strokeDashoffset: 1 - EE
        }))), this.targetGlow = RE(), this.circleFade = RE(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new BE, this.district = new HE, this.tips = new iE, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = EE => {
          this.map = EE, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = EE => {
          this.arrow = EE, this.drawnArrow = ""
        }, this.bindCountdown = EE => {
          this.countdown.bind(EE, this.hintMsLeft())
        }, this.bindTargetGlow = EE => {
          this.targetGlow.bind(EE, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = EE => {
          this.circleFade.bind(EE, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = EE => {
          var mE;
          this.stopRing(), this.ring = EE, this.ringFill = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.querySelector(".SecretSantaRingFill")) && void 0 !== mE ? mE : null;
          const XE = this.view.naughtyEndsAt - performance.now();
          EE && XE > 0 && this.runRing("Naughty", XE)
        }, this.bindFlash = EE => {
          var mE;
          null === (mE = this.flashAnimation) || void 0 === mE || mE.cancel(), this.flashAnimation = null, this.flash = EE
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(EE) {
        this.district.reset(), this.tips.clear(), this.DI({
          ...this.view,
          market: EE,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(EE) {
        EE !== this.view.bells && this.DI({
          ...this.view,
          bells: EE
        })
      }
      receiveHint(EE) {
        const mE = this.view.hint,
          XE = wE(this.view.nextHintAt, performance.now() + EE.santaHintNextInMs, 1e3),
          uE = XE > this.view.nextHintAt,
          OE = !mE || mE.santaHintContract !== EE.santaHintContract || mE.santaHintDistrict !== EE.santaHintDistrict || mE.santaHintCircleX !== EE.santaHintCircleX || mE.santaHintCircleZ !== EE.santaHintCircleZ,
          pE = "hunting" === EE.santaHintState && (uE || OE) ? this.view.pulse + 1 : this.view.pulse;
        pE !== this.view.pulse && (this.targetFreshAt = performance.now()), this.DI({
          ...this.view,
          hint: EE,
          nextHintAt: XE,
          pulse: pE
        }), this.restartCountdown()
      }
      receiveStatus(EE) {
        var mE, XE;
        const uE = performance.now(),
          OE = wE(this.view.endsAt, uE + EE.santaStatusMsLeft),
          pE = EE.santaStatusNaughtyMs > 0 ? wE(this.view.naughtyEndsAt, uE + EE.santaStatusNaughtyMs) : 0,
          lE = 0 !== pE && 0 === this.view.naughtyEndsAt,
          UE = null !== (mE = EE.santaStatusTreeLitInMs) && void 0 !== mE ? mE : null,
          DE = null === UE ? 0 : wE(this.view.treeLitAt, uE + UE),
          qE = !0 === EE.santaStatusRush,
          CE = qE && 0 === this.view.rushBannerAt ? uE : this.view.rushBannerAt;
        this.DI({
          ...this.view,
          status: EE,
          endsAt: OE,
          naughtyEndsAt: pE,
          treeLitAt: DE,
          rush: qE,
          rushBannerAt: CE,
          shown: EE.santaStatusMsLeft > 0
        }), this.scheduleEnd(OE - uE), lE ? (this.runRing("Naughty", EE.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === pE && null !== (XE = this.ring) && void 0 !== XE && XE.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(EE, mE) {
        if (!this.view.shown) return;
        const XE = this.wrap.press(EE, mE, this.view.naughtyEndsAt > EE);
        XE > 0 && this.startWrapRing(Math.max(1, XE - (performance.now() - EE)))
      }
      receiveWrap(EE, mE) {
        const XE = this.wrap.RI(performance.now(), EE, mE);
        "start" === (null === XE || void 0 === XE ? void 0 : XE.kind) ? this.startWrapRing(XE.ms): "end" === (null === XE || void 0 === XE ? void 0 : XE.kind) && this.endWrapRing(XE.done)
      }
      snowBlink() {
        var EE, mE, XE;
        null === (EE = this.flashAnimation) || void 0 === EE || EE.cancel();
        this.flashAnimation = null !== (mE = null === (XE = this.flash) || void 0 === XE ? void 0 : XE.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== mE ? mE : null
      }
      frame(EE, mE) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: XE,
          hint: uE
        } = this.view;
        if (!this.view.shown || !XE || !mE || !this.arrow || !this.map) return;
        const [OE, pE] = oE(XE, mE[0], mE[2]), lE = Math.min(100, Math.max(0, OE)), UE = Math.min(100, Math.max(0, pE)), DE = Math.min(95, Math.max(5, lE)), qE = Math.min(95, Math.max(5, UE)), CE = Math.round(180 * function(EE) {
          return EE - eE.f
        }(EE) / Math.PI), IE = `${DE.toFixed(1)}% ${qE.toFixed(1)}% ${CE}`;
        IE !== this.drawnArrow && (this.drawnArrow = IE, this.arrow.style.left = `${DE.toFixed(1)}%`, this.arrow.style.top = `${qE.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${CE}deg)`), this.district.update(XE, lE, UE, TE(XE, mE[0], mE[2]), this.map);
        const cE = "hunting" === (null === uE || void 0 === uE ? void 0 : uE.santaHintState) ? uE : null,
          LE = null !== cE && function(EE, mE) {
            let [XE, , uE] = mE;
            const {
              santaHintCircleX: OE,
              santaHintCircleZ: pE,
              santaHintCircleR: lE
            } = EE;
            return null !== OE && null !== pE && lE > 0 && Math.hypot(XE - OE, uE - pE) <= lE
          }(cE, mE);
        LE !== this.drawnInCircle && (this.drawnInCircle = LE, this.map.toggleAttribute("data-in-circle", LE))
      }
      dispose() {
        var EE;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(gE), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (EE = this.flashAnimation) || void 0 === EE || EE.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(KE, WE), this.view = NE
      }
      DI(EE) {
        this.view = EE, document.body.classList.toggle(KE, EE.shown), document.body.classList.toggle(WE, EE.shown && 0 !== EE.naughtyEndsAt), EE.shown && (this.clearFinishEnd(), document.body.classList.add(gE)), ME.n.DI(fE, EE, !0)
      }
      scheduleEnd(EE) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.DI({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(gE)
          }), 13e3)
        }), EE)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var EE;
        return "hunting" === (null === (EE = this.view.hint) || void 0 === EE ? void 0 : EE.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const EE = this.hintMsLeft();
        this.countdown.run(EE), this.targetGlow.run(EE, this.targetFadeMs()), this.circleFade.run(EE, this.targetFadeMs())
      }
      runRing(EE, mE) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(EE);
        const [XE, uE] = "Wrapping" === EE ? [PE, 0] : [0, PE], OE = [{
          strokeDashoffset: XE
        }, {
          strokeDashoffset: uE
        }], pE = this.ringFill.animate(OE, {
          duration: mE,
          fill: "forwards"
        });
        this.ringAnimation = pE, "Naughty" === EE && (pE.onfinish = () => {
          this.ringAnimation === pE && this.stopRing()
        })
      }
      startWrapRing(EE) {
        this.runRing("Wrapping", EE), this.onWrapStart()
      }
      endWrapRing(EE) {
        const mE = this.ring;
        if (null === mE || void 0 === mE || !mE.classList.contains("Wrapping")) return;
        var XE, uE;
        EE ? null === (XE = this.ringAnimation) || void 0 === XE || XE.finish() : null === (uE = this.ringAnimation) || void 0 === uE || uE.pause();
        mE.classList.toggle("Cancelled", !EE);
        const OE = mE.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: EE ? 1.6 : .8
        }], {
          duration: EE ? 350 : 300,
          easing: EE ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = OE, OE.onfinish = () => {
          this.ringEndAnimation === OE && this.stopRing()
        }
      }
      stopRing() {
        var EE, mE, XE;
        null === (EE = this.ringAnimation) || void 0 === EE || EE.cancel(), null === (mE = this.ringEndAnimation) || void 0 === mE || mE.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (XE = this.ring) || void 0 === XE || XE.classList.remove(...xE)
      }
    }

    function wE(EE, mE) {
      return 0 === EE || mE - EE > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? mE : Math.min(EE, mE)
    }
    var GE = XE(1412);
    const vE = "secretSantaControlsShown",
      nE = (0, OE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        const {
          isTouchScreen: XE
        } = (0, DE.m)(["isTouchScreen"]), uE = (0, qE.w)(), {
          t: pE
        } = (0, IE.F)(), lE = (0, LE.f)(fE, mE.getView()).shown, ME = (0, cE.j)(), [eE] = (0, OE.useState)((() => {
          var EE;
          return null !== (EE = CE.f.getItem(vE)) && void 0 !== EE ? EE : 0
        })), [AE, PE] = (0, OE.useState)(eE >= 2), [oE, JE] = (0, OE.useState)(!1), TE = (0, OE.useRef)(!1), yE = XE && !uE, bE = !AE && oE && lE && !yE;
        return (0, OE.useEffect)((() => {
          if (!lE || oE || AE) return;
          const EE = setTimeout((() => {
            JE(!0)
          }), 16500);
          return () => {
            clearTimeout(EE)
          }
        }), [lE, oE, AE]), (0, OE.useEffect)((() => {
          !bE || ME || TE.current || (TE.current = !0, CE.f.setItem(vE, eE + 1))
        }), [bE, ME, eE]), (0, OE.useEffect)((() => {
          !AE && oE && lE && yE && (mE.tips.show("give"), CE.f.setItem(vE, eE + 1), PE(!0))
        }), [AE, oE, lE, yE, mE, eE]), (0, cE.n)(bE ? "secretSanta" : null, ME, (() => {
          PE(!0)
        })), bE ? (0, GE.jsxs)("div", {
          className: UE()("ControlsTutorialDiv", {
            Covered: ME
          }),
          children: [(0, GE.jsx)(cE.f, {}), (0, GE.jsx)(cE.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, GE.jsx)(cE.d, {
            header: pE("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), uE && (0, GE.jsx)(cE.d, {
            header: pE("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var VE = XE(105),
      YE = XE(1897),
      kE = XE(41920),
      rE = XE(6448);

    function ZE() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const dE = (0, OE.memo)((function(EE) {
      let {
        controller: mE,
        aim: XE
      } = EE;
      const uE = (0, LE.f)(fE, mE.getView()).shown,
        {
          clientEscMenuOptions: pE
        } = (0, DE.m)(["clientEscMenuOptions"]),
        lE = pE.touchActionButtons ? kE.e.Context : kE.e.Primary,
        [UE, qE] = (0, OE.useState)(ZE);
      return (0, LE.c)(rE.e, (() => {
        qE(ZE())
      })), uE && null !== UE && void 0 !== UE && UE.isConnected ? (0, VE.createPortal)((0, GE.jsx)(aE, {
        aim: XE,
        slot: lE
      }, lE), UE) : null
    }));

    function aE(EE) {
      let {
        aim: mE,
        slot: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return (0, GE.jsx)(kE.c, {
        ref: mE.bindKey,
        slot: XE,
        className: "SecretSantaGiveKey",
        label: uE("secretSantaHud:giveKey"),
        ...(0, kE.j)((EE => {
          EE && mE.press()
        })),
        children: (0, GE.jsx)(YE.d, {
          name: "gift"
        })
      })
    }
    var tE = XE(939);

    function Em(EE, mE, XE) {
      const uE = XE[0] - EE[0],
        OE = XE[2] - EE[2],
        pE = Math.hypot(mE[0], mE[2]);
      let lE = EE[1];
      const UE = pE > 0 ? (uE * mE[0] + OE * mE[2]) / pE : 0;
      UE > 0 && (lE += mE[1] / pE * UE), lE = Math.max(XE[1], Math.min(XE[1] + 1.8, lE));
      const DE = [uE, lE - EE[1], OE],
        qE = Math.hypot(DE[0], DE[1], DE[2]),
        CE = Math.hypot(mE[0], mE[1], mE[2]);
      if (0 === qE || 0 === CE) return 0;
      const IE = (DE[0] * mE[0] + DE[1] * mE[1] + DE[2] * mE[2]) / (qE * CE);
      return 180 * Math.acos(Math.max(-1, Math.min(1, IE))) / Math.PI
    }
    const mm = [1, .82, .3],
      Xm = tE.f.QL * tE.f.playerEyeToHeightRatio;
    class um {
      constructor(EE, mE) {
        this.api = EE, this.give = mE, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = EE => {
          this.key = EE, this.shownCheckedAt = -1 / 0, EE || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(EE, mE, XE) {
        this.refreshShown();
        const uE = this.shown && mE && !XE ? this.gL(EE, mE) : null;
        this.setPicked(uE), null !== uE && this.drawRing(uE)
      }
      press() {
        const EE = performance.now();
        null === this.picked || EE - this.lastSentAt < 300 || (this.lastSentAt = EE, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const EE = performance.now();
        if (EE - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = EE;
          const mE = this.key;
          this.setShown(null !== mE && null !== mE.offsetParent && "visible" === getComputedStyle(mE).visibility)
        }
      }
      setShown(EE) {
        EE !== this.shown && (this.shown = EE, document.body.classList.toggle("SecretSantaGiveKeyOn", EE))
      }
      gL(EE, mE) {
        const {
          api: XE,
          drawn: uE,
          eye: OE
        } = this;
        return OE[0] = mE[0], OE[1] = mE[1] + Xm, OE[2] = mE[2], this.candidates.length = 0, XE.forEachEntity((pE => {
            if (XE.isLocalPlayer(pE) || !XE.isEntityInteractable(pE) || !XE.isEntityDrawn(pE) || !XE.readDrawnPosition(pE, uE)) return;
            const lE = Math.hypot(uE[0] - mE[0], uE[1] - mE[1], uE[2] - mE[2]);
            if (lE > 5 || Em(OE, EE.cameraDirection, uE) > 90) return;
            const UE = this.feet[this.candidates.length] ??= [0, 0, 0];
            UE[0] = uE[0], UE[1] = uE[1], UE[2] = uE[2], this.candidates.push({
              id: pE,
              feet: UE,
              distance: lE
            })
          })),
          function(EE, mE, XE, uE) {
            var OE, pE;
            let lE = null,
              UE = 1 / 0;
            for (const DE of XE) {
              const XE = Em(EE, mE, DE.feet);
              XE > 20 || (XE < UE || XE === UE && null !== lE && DE.distance < lE.distance) && uE(DE) && (lE = DE, UE = XE)
            }
            return null !== (OE = null === (pE = lE) || void 0 === pE ? void 0 : pE.id) && void 0 !== OE ? OE : null
          }(EE.cameraPosition, EE.cameraDirection, this.candidates, (EE => this.canSee(OE, EE.feet)))
      }
      canSee(EE, mE) {
        const {
          api: XE
        } = this, uE = mE[0] - EE[0], OE = mE[1] + 1.2 - EE[1], pE = mE[2] - EE[2], lE = Math.ceil(Math.hypot(uE, OE, pE) / .25);
        for (let UE = 1; UE < lE; UE++) {
          const mE = UE / lE;
          if (XE.isSolidToPlayerBlockId(XE.getBlockId(Math.floor(EE[0] + uE * mE), Math.floor(EE[1] + OE * mE), Math.floor(EE[2] + pE * mE)))) return !1
        }
        return !0
      }
      setPicked(EE) {
        var mE, XE;
        EE !== this.picked && (this.picked = EE, null === (mE = this.key) || void 0 === mE || null === (XE = mE.firstElementChild) || void 0 === XE || XE.classList.toggle("Lit", null !== EE), null === EE && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(EE) {
        const {
          anchor: mE
        } = this;
        if (!this.api.readDrawnPosition(EE, mE)) return;
        mE[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const EE = [],
            mE = [];
          for (let XE = 0; XE < 40; XE++) {
            const uE = XE / 40 * Math.PI * 2,
              [OE, pE] = [Math.cos(uE), Math.sin(uE)];
            EE.push(.48 * OE, 0, .48 * pE, .66 * OE, 0, .66 * pE);
            const [lE, UE] = [2 * XE, 2 * XE + 1], [DE, qE] = [(XE + 1) % 40 * 2, (XE + 1) % 40 * 2 + 1];
            mE.push(lE, UE, qE, lE, qE, DE, lE, qE, UE, lE, DE, qE)
          }
          return {
            positions: EE,
            indices: mE
          }
        }(), {
          rgb: mm,
          alpha: .9
        }, mE));
        const XE = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = XE, this.ringScale[2] = XE, this.api.setGameMesh(this.ring, {
          anchor: mE,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Om = XE(41932),
      pm = XE(12805),
      lm = XE(1433),
      Um = XE(1607),
      Dm = XE(41962);
    const qm = (0, OE.memo)((function(EE) {
      let {
        controller: mE,
        naughtyEndsAt: XE
      } = EE;
      return (0, GE.jsxs)("div", {
        ref: mE.bindRing,
        className: "SecretSantaRing",
        children: [(0, GE.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, GE.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, GE.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: PE,
              strokeDashoffset: PE
            }
          })]
        }), XE > 0 && (0, GE.jsx)(Cm, {
          endsAt: XE
        })]
      })
    }));

    function Cm(EE) {
      let {
        endsAt: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)(), uE = (0, Dm.f)(mE);
      return uE <= 0 ? null : (0, GE.jsxs)(Um.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, GE.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, GE.jsx)(YE.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", XE("secretSantaHud:naughty")]
        }), (0, GE.jsx)("span", {
          children: XE("secretSantaHud:naughtyWait", {
            seconds: uE
          })
        })]
      })
    }
    const Im = "user-magnifying-glass",
      cm = "eyes",
      Lm = "tree-christmas",
      Mm = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function em(EE) {
      return EE && Mm[EE] || "snowflake"
    }
    const Am = "SecretSantaDistrictBanner",
      Pm = {
        animationDuration: "2200ms"
      },
      om = (0, OE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        const {
          t: XE
        } = (0, IE.F)(), uE = (0, LE.f)(yE, mE.district.getBanner()), [pE, lE] = (0, OE.useState)(null), DE = function(EE) {
          const [mE, XE] = (0, OE.useState)(-1);
          return (0, OE.useEffect)((() => {
            if (!EE) return;
            const {
              seq: mE,
              element: uE
            } = EE, OE = () => {
              const EE = null === uE.nextElementSibling;
              return EE && XE(mE), EE
            };
            if (OE() || !uE.parentElement) return;
            const pE = new MutationObserver((() => {
              OE() && pE.disconnect()
            }));
            return pE.observe(uE.parentElement, {
              childList: !0
            }), () => {
              pE.disconnect()
            }
          }), [EE]), mE
        }(pE);
        return uE && uE.seq !== DE ? (0, GE.jsxs)(Um.e, {
          level: 3,
          surface: "hud",
          className: UE()(Am, `District-${uE.key}`),
          style: Pm,
          onAnimationEnd: EE => {
            EE.target === EE.currentTarget && lE({
              seq: uE.seq,
              element: EE.currentTarget
            })
          },
          children: [(0, GE.jsx)(Um.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, GE.jsx)(YE.d, {
              name: em(uE.key)
            })
          }), XE(`secretSantaHud:district_${uE.key}`)]
        }, uE.seq) : null
      }));
    var Jm = XE(2682),
      Tm = XE(1593);
    const ym = "\x01",
      bm = "\x02";

    function Hm(EE) {
      let {
        scarf: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return (0, GE.jsxs)("span", {
        className: UE()("SecretSantaScarf", `Scarf-${mE}`, XE),
        children: [(0, GE.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), uE(`secretSantaHud:scarfName_${mE}`)]
      })
    }
    const hm = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function jm(EE) {
      let {
        hat: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return (0, GE.jsxs)("span", {
        className: UE()("SecretSantaHat", `Hat-${mE}`, XE),
        children: [(0, GE.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: hm[mE],
          alt: "",
          draggable: !1
        }), uE(`secretSantaHud:hatName_${mE}`)]
      })
    }

    function zm(EE) {
      let {
        district: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return (0, GE.jsxs)("span", {
        className: UE()("SecretSantaDistrictName", void 0 !== mE && `District-${mE}`, XE),
        children: [(0, GE.jsx)(YE.d, {
          name: em(mE)
        }), " ", void 0 !== mE ? uE(`secretSantaHud:district_${mE}`) : "?"]
      })
    }

    function Qm(EE) {
      let {
        scarf: mE,
        hat: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)();
      return (0, GE.jsx)(GE.Fragment, {
        children: Sm(uE("secretSantaHud:lookName", {
          scarf: ym,
          hat: bm
        }), (0, GE.jsx)(Hm, {
          scarf: mE
        }), (0, GE.jsx)(jm, {
          hat: XE
        }))
      })
    }

    function Sm(EE) {
      for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
      const pE = [];
      return EE.split(ym).forEach(((EE, mE) => {
        mE > 0 && pE.push(XE[0]), EE.split(bm).forEach(((EE, mE) => {
          mE > 0 && pE.push(XE[1]), pE.push(EE)
        }))
      })), pE.map(((EE, mE) => (0, GE.jsx)(OE.Fragment, {
        children: EE
      }, mE)))
    }
    const im = {
        circle: {
          icon: Im,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Im,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Lm,
          text: "secretSantaHud:targetLit"
        }
      },
      sm = (0, OE.memo)((function(EE) {
        var mE, XE, uE;
        let {
          controller: pE,
          market: lE,
          hint: DE,
          nextHintAt: qE,
          pulse: CE,
          rush: cE
        } = EE;
        const {
          t: LE
        } = (0, IE.F)(), ME = (0, Jm.k)("hiddenPlayerNames"), eE = null !== (mE = null === DE || void 0 === DE ? void 0 : DE.santaHintState) && void 0 !== mE ? mE : "none", AE = null !== (XE = null === DE || void 0 === DE ? void 0 : DE.santaHintTargetName) && void 0 !== XE ? XE : null, PE = null !== AE && (0, GE.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Tm.f)(AE, ME)
        }), oE = "hunting" === eE && null !== DE, JE = oE && !0 === DE.santaHintTreeLit, TE = function(EE, mE) {
          const [XE, uE] = (0, OE.useState)(null);
          mE && (null === XE || void 0 === XE ? void 0 : XE.contract) !== EE && uE({
            contract: EE,
            until: performance.now() + 1e4
          });
          const pE = (null === XE || void 0 === XE ? void 0 : XE.contract) === EE ? XE.until : 0,
            lE = (0, Dm.f)(pE);
          0 !== pE && 0 === lE && uE({
            contract: EE,
            until: 0
          });
          return mE && lE > 0
        }(null !== (uE = null === DE || void 0 === DE ? void 0 : DE.santaHintContract) && void 0 !== uE ? uE : 0, oE && DE.santaHintCircleR > 0 && !JE && !cE), yE = oE && !0 === DE.santaHintCatchUp, bE = hE(DE, lE);
        let HE, jE = `${eE}-${null!==AE&&void 0!==AE?AE:""}`;
        if ("noGiftee" === bE.kind) HE = LE("secretSantaHud:finding");
        else if ("lost" === bE.kind) HE = (0, GE.jsxs)(GE.Fragment, {
          children: [(0, GE.jsx)(YE.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", Sm(LE("secretSantaHud:lostLine", {
            name: ym
          }), PE)]
        });
        else if ("look" === bE.kind) {
          var zE;
          jE += `-scarf-${bE.scarf}-${null!==(zE=bE.hat)&&void 0!==zE?zE:""}`, HE = Sm(LE("secretSantaHud:lookingFor", {
            name: ym,
            clue: bm
          }), PE, (0, GE.jsx)(Bm, {
            scarf: bE.scarf,
            hat: bE.hat
          }))
        } else {
          const EE = "district" === bE.kind ? bE.district : void 0;
          jE += `-district-${null!==EE&&void 0!==EE?EE:"?"}`, HE = Sm(LE("secretSantaHud:findIn", {
            name: ym,
            district: bm
          }), PE, (0, GE.jsx)(zm, {
            district: EE,
            className: "SecretSantaClueChip"
          }))
        }
        const [QE, SE] = (0, OE.useState)({
          key: jE,
          pulse: CE
        });
        QE.key !== jE && SE({
          key: jE,
          pulse: CE
        });
        const iE = QE.key === jE && CE !== QE.pulse;
        return (0, GE.jsxs)(Um.e, {
          level: 3,
          surface: "hud",
          className: UE()("SecretSantaTarget", `State-${eE}`),
          children: [HE, "hunting" === eE && (0, GE.jsxs)(GE.Fragment, {
            children: [(0, GE.jsx)(Rm, {
              controller: pE,
              nextHintAt: qE,
              note: JE ? "lit" : TE ? yE ? "catchUp" : "circle" : null
            }), iE && (0, GE.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, CE)]
          })]
        }, jE)
      }));

    function Rm(EE) {
      let {
        controller: mE,
        nextHintAt: XE,
        note: uE
      } = EE;
      const {
        t: pE
      } = (0, IE.F)(), lE = (0, Dm.f)(XE), [UE, DE] = (0, OE.useState)(null), [qE, CE] = (0, OE.useState)(null);
      (0, OE.useLayoutEffect)((() => {
        if (!UE) return;
        const EE = () => {
          const EE = UE.offsetWidth,
            mE = UE.offsetHeight;
          CE((XE => XE && XE.width === EE && XE.height === mE ? XE : {
            width: EE,
            height: mE
          }))
        };
        EE();
        const mE = new ResizeObserver(EE);
        return mE.observe(UE), () => {
          mE.disconnect()
        }
      }), [UE]);
      return (0, GE.jsxs)(GE.Fragment, {
        children: [(0, GE.jsx)("div", {
          ref: DE,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: qE && qE.width > 8 && qE.height > 8 && (0, GE.jsx)("svg", {
            viewBox: `0 0 ${qE.width} ${qE.height}`,
            children: (0, GE.jsx)("path", {
              ref: mE.bindCountdown,
              d: `M${qE.width/2} 2H${qE.width-2}V${qE.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === uE ? (0, GE.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, GE.jsx)(YE.d, {
            name: "arrows-rotate"
          }), " ", pE("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, lE)
          })]
        }) : (0, GE.jsx)(fm, {
          kind: uE
        }, uE)]
      })
    }

    function Bm(EE) {
      let {
        scarf: mE,
        hat: XE
      } = EE;
      return (0, GE.jsxs)(GE.Fragment, {
        children: [(0, GE.jsx)(Hm, {
          scarf: mE,
          className: "SecretSantaClueChip"
        }), null !== XE && (0, GE.jsxs)(GE.Fragment, {
          children: [(0, GE.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, GE.jsx)(jm, {
            hat: XE,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function fm(EE) {
      let {
        kind: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)(), {
        icon: uE,
        text: OE
      } = im[mE];
      return (0, GE.jsxs)("div", {
        className: UE()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${mE}`),
        children: [(0, GE.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, GE.jsx)(YE.d, {
            name: uE
          })
        }), " ", XE(OE)]
      })
    }
    const Km = "SecretSantaTip",
      gm = (0, OE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        const {
          t: XE
        } = (0, IE.F)(), uE = (0, LE.f)(SE, mE.tips.getShown());
        return uE ? (0, GE.jsxs)(Um.e, {
          level: 3,
          surface: "panel",
          className: UE()(Km, {
            Naughty: "naughty" === uE.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, GE.jsx)(Um.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, GE.jsx)(YE.d, {
              name: jE[uE.tip]
            })
          }), (0, GE.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === uE.tip ? (0, GE.jsxs)(GE.Fragment, {
              children: [(0, GE.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: XE("secretSantaHud:naughty")
              }), (0, GE.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, GE.jsx)(Wm, {
                  clue: uE.clue
                })
              }), (0, GE.jsx)("span", {
                className: "SecretSantaTipRule",
                children: XE("secretSantaHud:naughtyRule")
              })]
            }) : (0, GE.jsxs)(GE.Fragment, {
              children: [(0, GE.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, GE.jsx)(YE.d, {
                  name: "lightbulb"
                }), " ", XE("secretSantaHud:tipTitle")]
              }), (0, GE.jsx)("span", {
                className: "SecretSantaTipLine",
                children: XE(`secretSantaHud:tip_${uE.tip}`)
              })]
            })
          })]
        }, uE.id) : null
      }));

    function Wm(EE) {
      let {
        clue: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)();
      switch (mE.kind) {
        case "look":
          return (0, GE.jsx)(GE.Fragment, {
            children: Sm(XE("secretSantaHud:naughtyLook", {
              clue: ym
            }), null === mE.hat ? (0, GE.jsx)(Hm, {
              scarf: mE.scarf
            }) : (0, GE.jsx)(Qm, {
              scarf: mE.scarf,
              hat: mE.hat
            }))
          });
        case "district":
          return (0, GE.jsx)(GE.Fragment, {
            children: Sm(XE("secretSantaHud:naughtyDistrict", {
              district: ym
            }), (0, GE.jsx)(zm, {
              district: mE.district
            }))
          });
        case "hunting":
          return (0, GE.jsx)(GE.Fragment, {
            children: XE("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, GE.jsx)(GE.Fragment, {
            children: XE("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, GE.jsx)(GE.Fragment, {
            children: XE("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return mE
      }
    }
    var xm = XE(2603);
    const Nm = "SecretSantaNextStep",
      Fm = (0, OE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        const {
          status: XE,
          hint: uE,
          market: OE,
          bells: pE
        } = (0, LE.f)(fE, mE.getView()), lE = function(EE, mE, XE, uE) {
          if (!0 !== (null === EE || void 0 === EE ? void 0 : EE.santaStatusFirstMatch)) return null;
          if (0 !== uE) return {
            kind: "santaClose"
          };
          if ("lost" === (null === mE || void 0 === mE ? void 0 : mE.santaHintState)) return {
            kind: "lost"
          };
          if (!mE || "hunting" !== mE.santaHintState || null === mE.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== mE.santaHintScarf) return {
            kind: "look",
            scarf: mE.santaHintScarf
          };
          const OE = null === XE || void 0 === XE ? void 0 : XE.santaMarketDistricts[mE.santaHintDistrict];
          return OE ? {
            kind: "district",
            district: OE
          } : {
            kind: "blend"
          }
        }(XE, uE, OE, pE);
        return lE ? (0, GE.jsxs)(Um.e, {
          level: 3,
          surface: "hud",
          className: UE()(Nm, {
            Danger: "santaClose" === lE.kind
          }),
          children: [(0, GE.jsx)(YE.d, {
            name: "santaClose" === lE.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, GE.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, GE.jsx)(wm, {
              step: lE
            })
          })]
        }) : null
      }));

    function wm(EE) {
      let {
        step: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)(), {
        isTouchScreen: uE
      } = (0, DE.m)(["isTouchScreen"]), OE = (0, qE.w)();
      switch (mE.kind) {
        case "santaClose":
          return (0, GE.jsx)(GE.Fragment, {
            children: XE("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, GE.jsx)(GE.Fragment, {
            children: XE("secretSantaHud:stepLost")
          });
        case "district":
          return (0, GE.jsx)(GE.Fragment, {
            children: Sm(XE("secretSantaHud:stepDistrict", {
              district: ym
            }), (0, GE.jsxs)("span", {
              className: UE()("SecretSantaDistrictName", `District-${mE.district}`),
              children: [(0, GE.jsx)(YE.d, {
                name: em(mE.district)
              }), " ", XE(`secretSantaHud:district_${mE.district}`)]
            }))
          });
        case "look":
          return uE && !OE ? (0, GE.jsx)(GE.Fragment, {
            children: Sm(XE("secretSantaHud:stepLookTouch", {
              clue: ym,
              give: XE("secretSantaHud:giveKey")
            }), (0, GE.jsx)(Hm, {
              scarf: mE.scarf
            }))
          }) : (0, GE.jsx)(GE.Fragment, {
            children: Sm(XE("secretSantaHud:stepLookKey", {
              clue: ym,
              key: bm
            }), (0, GE.jsx)(Hm, {
              scarf: mE.scarf
            }), (0, GE.jsx)(xm.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, GE.jsx)(GE.Fragment, {
            children: XE("secretSantaHud:stepBlend")
          });
        default:
          return mE
      }
    }
    const Gm = "SecretSantaRushBanner",
      nm = {
        animationDuration: "4500ms"
      },
      Vm = (0, OE.memo)((function(EE) {
        let {
          shownAt: mE
        } = EE;
        const {
          t: XE
        } = (0, IE.F)(), uE = (0, Dm.f)(0 === mE ? 0 : mE + 4500);
        return 0 === mE || 0 === uE ? null : (0, GE.jsxs)(Um.e, {
          level: 3,
          className: Gm,
          style: nm,
          children: [(0, GE.jsx)(Um.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, GE.jsx)(YE.d, {
              name: "bells"
            })
          }), (0, GE.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, GE.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: XE("secretSantaHud:rushTitle")
            }), (0, GE.jsx)("span", {
              className: "SecretSantaRushLine",
              children: XE("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Ym(EE) {
      let {
        litAt: mE,
        hunters: XE
      } = EE;
      const {
        t: uE
      } = (0, IE.F)(), OE = (0, Dm.f)(mE);
      return (0, GE.jsxs)("span", {
        className: UE()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: OE <= 0
        }),
        children: [(0, GE.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, GE.jsx)(YE.d, {
            name: Lm
          })
        }), " ", OE > 0 ? uE("secretSantaHud:treeLightsOn", {
          seconds: OE
        }) : uE(XE > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function km(EE) {
      let {
        on: mE
      } = EE;
      return (0, GE.jsx)("span", {
        className: UE()("SecretSantaTreeLightString", {
          On: mE
        }),
        "aria-hidden": "true"
      })
    }
    const rm = (0, OE.memo)((function(EE) {
      var mE, XE;
      let {
        controller: OE,
        market: pE,
        hint: lE,
        pulse: DE,
        treeLightsOn: qE,
        santaDistricts: CE
      } = EE;
      const {
        t: cE
      } = (0, IE.F)(), LE = null !== (mE = null === lE || void 0 === lE ? void 0 : lE.santaHintState) && void 0 !== mE ? mE : "none", ME = "hunting" === LE && lE ? lE.santaHintDistrict : -1, eE = null !== (XE = null === pE || void 0 === pE ? void 0 : pE.santaMarketDistricts) && void 0 !== XE ? XE : uE, AE = "hunting" === LE && pE && lE ? function(EE, mE) {
        const {
          santaHintCircleX: XE,
          santaHintCircleZ: uE,
          santaHintCircleR: OE,
          santaHintContract: pE
        } = mE;
        if (null === XE || null === uE || OE <= 0) return null;
        const [lE, UE] = oE(EE, XE, uE), DE = 200 * OE / EE.santaMarketSize, qE = dm(lE), CE = Math.sqrt(Math.max(0, (DE / 2) ** 2 - (qE - lE) ** 2)), IE = dm(UE - CE >= 9 ? UE - CE : UE + CE);
        return {
          left: lE,
          top: UE,
          size: DE,
          contract: pE,
          badgeLeft: qE,
          badgeTop: IE
        }
      }(pE, lE) : null;
      return (0, GE.jsxs)(Um.e, {
        level: 3,
        ref: OE.bindMap,
        className: UE()("SecretSantaMinimap", `State-${LE}`, {
          WithCircle: null !== AE
        }),
        children: [(0, GE.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, GE.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: eE.map(((EE, mE) => (0, GE.jsxs)("div", {
            className: UE()("SecretSantaDistrict", `District-${EE}`, {
              Target: mE === ME
            }),
            "data-district": mE,
            children: [(0, GE.jsx)(Um.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, GE.jsx)(YE.d, {
                name: em(EE)
              })
            }), (0, GE.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: cE(`secretSantaHud:district_${EE}`)
            }), "greatTree" === EE && (0, GE.jsx)(km, {
              on: qE
            })]
          }, EE)))
        }), ME >= 0 && (0, GE.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Zm(ME),
          children: [(0, GE.jsx)("div", {
            ref: OE.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, GE.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, DE)]
        }), CE.map((EE => (0, GE.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Zm(EE),
          "aria-label": cE("secretSantaHud:santaArea"),
          children: (0, GE.jsx)(Um.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, GE.jsx)(YE.d, {
              name: cm
            })
          })
        }, EE))), AE && (0, GE.jsxs)("div", {
          ref: OE.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, GE.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${AE.left}%`,
              top: `${AE.top}%`,
              width: `${AE.size}%`,
              height: `${AE.size}%`
            }
          }, AE.contract), (0, GE.jsx)(Um.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${AE.badgeLeft}%`,
              top: `${AE.badgeTop}%`
            },
            children: (0, GE.jsx)(YE.d, {
              name: Im
            })
          }, `badge-${AE.contract}`)]
        }), (0, GE.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, GE.jsx)("div", {
            ref: OE.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, GE.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, GE.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, GE.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, GE.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === LE && (0, GE.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, GE.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, GE.jsx)(YE.d, {
              name: "snowflake"
            })
          }), (0, GE.jsx)("span", {
            className: "SmallTextBold",
            children: cE("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Zm(EE) {
      const [mE, XE] = JE(EE);
      return {
        left: `${mE}%`,
        top: `${XE}%`
      }
    }

    function dm(EE) {
      return Math.min(91, Math.max(9, EE))
    }

    function am(EE) {
      let {
        bells: mE
      } = EE;
      return (0, GE.jsx)("div", {
        className: UE()("SecretSantaFrost", `Bells-${mE}`),
        "aria-hidden": "true",
        children: (0, GE.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function tm(EE) {
      let {
        bells: mE
      } = EE;
      const {
        t: XE
      } = (0, IE.F)();
      return (0, GE.jsxs)("span", {
        className: UE()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${mE}`),
        children: [(0, GE.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, GE.jsx)(YE.d, {
            name: "bell"
          })
        }), " ", XE(2 === mE ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const EX = [],
      mX = [Am, Gm, Km, Nm];

    function XX(EE) {
      var mE, XE;
      let {
        controller: uE
      } = EE;
      const OE = (0, LE.f)(fE, uE.getView());
      return (0, GE.jsxs)(GE.Fragment, {
        children: [OE.shown && (0, GE.jsx)(am, {
          bells: OE.bells
        }), (0, GE.jsx)("div", {
          ref: uE.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, GE.jsx)(qm, {
          controller: uE,
          naughtyEndsAt: OE.naughtyEndsAt
        }), OE.shown && (0, GE.jsxs)(GE.Fragment, {
          children: [(0, GE.jsx)(DX, {
            controller: uE,
            status: OE.status,
            endsAt: OE.endsAt,
            bells: OE.bells,
            treeLitAt: OE.treeLitAt,
            rush: OE.rush,
            rushBannerAt: OE.rushBannerAt
          }), (0, GE.jsx)(uX, {
            controller: uE,
            market: OE.market,
            hint: OE.hint,
            pulse: OE.pulse,
            treeLightsOn: 0 !== OE.treeLitAt,
            rush: OE.rush,
            santaDistricts: null !== (mE = null === (XE = OE.status) || void 0 === XE ? void 0 : XE.santaStatusSantaDistricts) && void 0 !== mE ? mE : EX
          }), (0, GE.jsx)(Om.g, {
            children: (0, GE.jsx)(sm, {
              controller: uE,
              market: OE.market,
              hint: OE.hint,
              nextHintAt: OE.nextHintAt,
              pulse: OE.pulse,
              rush: OE.rush
            })
          })]
        })]
      })
    }

    function uX(EE) {
      let {
        controller: mE,
        market: XE,
        hint: uE,
        pulse: pE,
        treeLightsOn: lE,
        rush: DE,
        santaDistricts: qE
      } = EE;
      const {
        t: CE
      } = (0, IE.F)(), [cE, LE] = (0, OE.useState)(null);
      (0, rE.y)(cE, OX);
      const ME = DE ? qE : EX;
      return (0, GE.jsx)("div", {
        ref: LE,
        className: UE()("SecretSantaMapPanel", {
          WithLegendRoom: DE
        }),
        children: (0, GE.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, GE.jsx)(rm, {
            controller: mE,
            market: XE,
            hint: uE,
            pulse: pE,
            treeLightsOn: lE,
            santaDistricts: ME
          }), DE && (0, GE.jsxs)(Um.e, {
            level: 3,
            surface: "hud",
            className: UE()("SecretSantaMapLegend", {
              Empty: 0 === ME.length
            }),
            children: [(0, GE.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, GE.jsx)(YE.d, {
                name: cm
              })
            }), (0, GE.jsx)("span", {
              children: CE("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function OX(EE) {
      const mE = () => {
        const mE = EE.getBoundingClientRect();
        let XE = 0;
        for (const EE of UX()) EE.left < mE.right && EE.right > mE.left && (XE = Math.max(XE, EE.bottom));
        const uE = (0, rE.p)(mE.left, mE.right, XE);
        pX(EE, "--ss-map-top", XE + 6), pX(EE, "--ss-map-bottom", null === uE ? null : (0, rE.k)(EE) - uE + 6)
      };
      mE();
      const XE = lX(mE);
      return {
        layout: mE,
        clear: () => {
          XE(), EE.style.removeProperty("--ss-map-top"), EE.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function pX(EE, mE, XE) {
      const uE = null === XE ? "" : `${Math.ceil(XE)}px`;
      EE.style.getPropertyValue(mE) !== uE && EE.style.setProperty(mE, uE)
    }

    function lX(EE) {
      const mE = document.querySelector(`.${pm.x}`),
        XE = new ResizeObserver(EE);
      for (const pE of [document.querySelector(pm.v), mE]) pE && XE.observe(pE);
      const uE = new MutationObserver(EE),
        OE = null === mE || void 0 === mE ? void 0 : mE.querySelector(".TopRightElementsRight");
      return OE && uE.observe(OE, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        XE.disconnect(), uE.disconnect()
      }
    }

    function UX() {
      const EE = `.${pm.x}`,
        mE = document.querySelectorAll(`${pm.v}, ${EE} .TopRightIcon, ${EE} .CondensedSocialBarInner`);
      return Array.from(mE, (EE => EE.getBoundingClientRect())).filter((EE => EE.width > 0 && EE.height > 0))
    }
    const DX = (0, OE.memo)((function(EE) {
      let {
        controller: mE,
        status: XE,
        endsAt: uE,
        bells: pE,
        treeLitAt: lE,
        rush: UE,
        rushBannerAt: DE
      } = EE;
      const {
        t: qE
      } = (0, IE.F)(), [CE, cE] = (0, OE.useState)(null);
      return function(EE) {
        (0, OE.useLayoutEffect)((() => {
          if (!EE) return;
          const mE = document.documentElement;
          let XE = 0,
            uE = window.innerWidth;
          const OE = () => {
              EE.style.removeProperty("top");
              const uE = UX(),
                OE = Array.from(EE.children).filter((EE => EE instanceof HTMLElement && !mX.some((mE => EE.classList.contains(mE))))),
                pE = EE.getBoundingClientRect(),
                lE = EE => {
                  const mE = pE.left + EE.offsetLeft,
                    XE = pE.top + EE.offsetTop;
                  return {
                    left: mE,
                    right: mE + EE.offsetWidth,
                    top: XE,
                    bottom: XE + EE.offsetHeight
                  }
                },
                UE = OE.map(lE);
              let DE = 0;
              for (let EE = 0; EE < uE.length; EE++) {
                let EE = DE;
                for (const mE of UE)
                  for (const XE of uE) {
                    mE.left < XE.right + pm.r && mE.right > XE.left - pm.r && mE.top + DE < XE.bottom + 4 && mE.bottom + DE > XE.top && (EE = Math.max(EE, Math.ceil(XE.bottom + 4 - mE.top)))
                  }
                if (EE === DE) break;
                DE = EE
              }
              DE > 0 && (EE.style.top = `${EE.getBoundingClientRect().top+DE}px`);
              const qE = EE.querySelector(`:scope > .${Nm}`),
                CE = Math.max(0, ...[...UE, ...qE ? [lE(qE)] : []].map((EE => EE.bottom - pE.top)));
              (0, lm.r)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (XE = Math.max(XE, Math.ceil(EE.getBoundingClientRect().top + CE)), mE.style.setProperty("--ss-top-bar-bottom", `${XE}px`))
            },
            pE = () => {
              window.innerWidth !== uE && (uE = window.innerWidth, XE = 0), OE()
            };
          OE();
          const lE = new ResizeObserver(OE);
          lE.observe(EE);
          const UE = lX(OE),
            DE = new MutationObserver((EE => {
              EE.some((EE => {
                const mE = EE.target instanceof Element ? EE.target : EE.target.parentElement;
                return !(null !== mE && void 0 !== mE && mE.closest(".SecretSantaClock"))
              })) && OE()
            }));
          DE.observe(EE, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const qE = new MutationObserver((EE => {
              EE.some((EE => EE.target instanceof Element && EE.target.classList.contains("Chat"))) && OE()
            })),
            CE = document.querySelector(".TopLeftElements");
          return CE && qE.observe(CE, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", pE), () => {
            lE.disconnect(), UE(), DE.disconnect(), qE.disconnect(), window.removeEventListener("resize", pE), mE.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [EE])
      }(CE), (0, GE.jsxs)("div", {
        ref: cE,
        className: "SecretSantaTop",
        children: [(0, GE.jsxs)(Um.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, GE.jsx)(qX, {
            endsAt: uE,
            rush: UE
          }), XE && (0, GE.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, GE.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, GE.jsx)(YE.d, {
                name: "star"
              }), " ", XE.santaStatusPoints]
            }, XE.santaStatusPoints), (0, GE.jsx)("span", {
              className: "SecretSantaRank",
              children: qE("secretSantaHud:rank", {
                rank: XE.santaStatusRank,
                players: XE.santaStatusPlayers
              })
            })]
          })]
        }), XE && (0, GE.jsx)(CX, {
          status: XE,
          bells: pE,
          treeLitAt: lE
        }), (0, GE.jsx)(Fm, {
          controller: mE
        }), (0, GE.jsx)(om, {
          controller: mE
        }), (0, GE.jsx)(Vm, {
          shownAt: DE
        }), (0, GE.jsx)(gm, {
          controller: mE
        })]
      })
    }));

    function qX(EE) {
      let {
        endsAt: mE,
        rush: XE
      } = EE;
      const uE = (0, Dm.f)(mE);
      return 0 === mE ? (0, GE.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, GE.jsxs)("span", {
        className: UE()("SecretSantaClock", {
          Rush: XE,
          Urgent: uE <= 30
        }),
        children: [(0, GE.jsx)(YE.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, GE.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Dm.c)(uE)
        }, XE ? uE : void 0)]
      })
    }
    const CX = (0, OE.memo)((function(EE) {
      let {
        status: mE,
        bells: XE,
        treeLitAt: uE
      } = EE;
      const {
        t: OE
      } = (0, IE.F)(), pE = Math.min(2, Math.max(0, mE.santaStatusHunters)), lE = mE.santaStatusScarf, UE = (0, GE.jsx)(Qm, {
        scarf: lE,
        hat: mE.santaStatusHat
      });
      let DE = (0, GE.jsx)("span", {
        children: Sm(OE("secretSantaHud:youWearLook", {
          look: ym
        }), UE)
      });
      if (mE.santaStatusKnown) {
        const EE = mE.santaStatusHatKnown ? Sm(OE("secretSantaHud:spottedLook", {
          look: ym
        }), UE) : Sm(OE("secretSantaHud:spottedScarf", {
          scarf: ym
        }), (0, GE.jsx)(Hm, {
          scarf: lE
        }));
        DE = (0, GE.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, GE.jsx)(YE.d, {
            name: "eye"
          }), " ", EE]
        })
      }
      let qE = null;
      return 0 !== uE ? qE = (0, GE.jsx)(Ym, {
        litAt: uE,
        hunters: pE
      }) : 0 !== XE ? qE = (0, GE.jsx)(tm, {
        bells: XE
      }) : pE > 0 && (qE = (0, GE.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, GE.jsx)(YE.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", OE(1 === pE ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, GE.jsxs)(Um.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [qE, DE]
      }, pE)
    }));
    var IX = XE(3930);
    const cX = [226, 36, 52],
      LX = [246, 250, 255],
      MX = [168, 214, 255],
      eX = [24, 24, 28],
      AX = [44, 44, 50],
      PX = [112, 112, 122],
      oX = [255, 112, 36];

    function JX(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [EE[0], EE[1], EE[2], XE],
        maxColor: [mE[0], mE[1], mE[2], XE]
      }, {
        timeFraction: 1,
        minColor: [EE[0], EE[1], EE[2], 0],
        maxColor: [mE[0], mE[1], mE[2], 0]
      }]
    }

    function TX(EE, mE, XE) {
      let [uE, OE, pE] = EE;
      return {
        pos1: [uE - mE, OE, pE - mE],
        pos2: [uE + mE, OE + XE, pE + mE]
      }
    }

    function yX(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const XE = .45 * mE;
      return [{
        texture: "square_particle",
        ...TX(EE, XE, 1.4 * mE),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * mE,
        maxSize: .34 * mE,
        manualEmitCount: Math.round(26 * mE),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: JX(AX, PX, .95),
        hideDist: 48,
        blendMode: IX.c.Standard
      }, {
        texture: "square_particle",
        ...TX(EE, .6 * XE, 1.2 * mE),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * mE),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [eX[0], eX[1], eX[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [eX[0], eX[1], eX[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: IX.c.Standard
      }, {
        texture: "glint",
        ...TX(EE, .7 * XE, 1.2 * mE),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * mE),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: JX(oX, cX),
        hideDist: 48,
        blendMode: IX.c.Add
      }]
    }

    function bX(EE, mE) {
      return {
        texture: "glint",
        ...TX(EE, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: mE,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: JX(LX, MX),
        hideDist: 16,
        blendMode: IX.c.Add
      }
    }
    var HX = XE(129);
    const hX = "harp_pling",
      jX = "cloth1",
      zX = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      QX = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      SX = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      iX = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      sX = "keysJingle",
      RX = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      BX = [.6, 1.35],
      fX = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function KX(EE, mE) {
      return 1 === mE ? EE : {
        ...EE,
        manualEmitCount: Math.max(1, Math.round(EE.manualEmitCount * mE))
      }
    }
    class gX {
      constructor(EE, mE) {
        this.api = EE, this.localPlayerId = mE, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, HX.isMobile)() ? .6 : 1, EE.preloadSounds([hX, sX, jX])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(EE) {
        const mE = this.hint;
        this.hint = EE, "none" !== EE.santaHintState && (mE && mE.santaHintContract === EE.santaHintContract ? null === mE.santaHintScarf && null !== EE.santaHintScarf ? this.play(QX) : null === mE.santaHintHat && null !== EE.santaHintHat && this.play(SX) : this.play(zX))
      }
      receiveStatus(EE) {
        (EE.santaStatusKnown && !this.spotted || EE.santaStatusHatKnown && !this.hatSpotted) && this.play(iX), this.spotted = EE.santaStatusKnown, this.hatSpotted = EE.santaStatusHatKnown;
        const mE = !0 === EE.santaStatusRush;
        if (mE !== this.rush) {
          if (this.rush = mE, mE) {
            const [EE, mE] = BX;
            this.api.playSound(this.localPlayerId, sX, EE, mE), this.play(fX)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, jX, .5, 1.2)
      }
      setBells(EE) {
        this.bells = EE;
        const mE = RX[EE],
          [XE, uE] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((EE, OE) => {
          var pE;
          const [lE, UE] = null !== (pE = mE[OE]) && void 0 !== pE ? pE : [0, 1], DE = Math.min(1, lE * XE), qE = UE * uE;
          var CE;
          (0 === DE && EE.target > 0 && EE.sound && this.stopLater(EE), EE.target = DE, DE > 0 && qE !== EE.rate) && (EE.rate = qE, null === (CE = EE.sound) || void 0 === CE || CE.rate(qE))
        }))
      }
      receiveFx(EE) {
        let {
          santaFxKind: mE,
          santaFxAt: XE
        } = EE;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === mE) XE && this.burst(yX(XE));
          else if ("toTunnel" === mE) this.later(300, (() => {
          const [EE, mE, XE] = this.ahead();
          this.burst([bX([EE, mE - 1, XE], 36)])
        }));
        else {
          const [EE, mE, XE] = this.ahead();
          this.burst(yX([EE, mE - .6, XE], .8))
        }
      }
      frame(EE) {
        const {
          cameraPosition: mE,
          cameraDirection: XE
        } = EE;
        this.camera[0] = mE[0], this.camera[1] = mE[1], this.camera[2] = mE[2], this.look[0] = XE[0], this.look[1] = XE[1], this.look[2] = XE[2];
        const uE = performance.now(),
          OE = Math.min(.1, (uE - (this.lastFrameAt || uE)) / 1e3);
        this.lastFrameAt = uE;
        for (const lE of this.layers) {
          if (0 === lE.volume && 0 === lE.target && !lE.sound) continue;
          lE.target > 0 && !lE.sound && (lE.sound = this.api.playSound(this.localPlayerId, sX, 0, lE.rate, void 0, !0));
          const EE = (lE.target > lE.volume ? 3 : 1.2) * OE;
          var pE;
          if (lE.volume = lE.target > lE.volume ? Math.min(lE.target, lE.volume + EE) : Math.max(lE.target, lE.volume - EE), lE.volume <= 0 && 0 === lE.target) this.silence(lE);
          else null === (pE = lE.sound) || void 0 === pE || pE.setRelativeVolume(lE.volume)
        }
      }
      dispose() {
        for (const EE of this.timers) window.clearTimeout(EE);
        this.timers.clear();
        for (const EE of this.layers) EE.target = 0, this.silence(EE)
      }
      silence(EE) {
        var mE;
        null === (mE = EE.sound) || void 0 === mE || mE.stop(), EE.sound = null, EE.volume = 0
      }
      stopLater(EE) {
        const mE = EE.sound,
          XE = window.setTimeout((() => {
            this.timers.delete(XE), EE.sound === mE && 0 === EE.target && this.silence(EE)
          }), EE.volume / 1.2 * 1e3 + 150);
        this.timers.add(XE)
      }
      ahead() {
        const [EE, mE, XE] = this.camera, [uE, OE, pE] = this.look;
        return [EE + 1.8 * uE, mE + 1.8 * OE - .35, XE + 1.8 * pE]
      }
      later(EE, mE) {
        const XE = window.setTimeout((() => {
          this.timers.delete(XE), mE()
        }), EE);
        this.timers.add(XE)
      }
      play(EE) {
        for (const [mE, XE, uE] of EE) 0 === mE ? this.api.playSound(this.localPlayerId, hX, XE, uE) : this.later(mE, (() => {
          this.api.playSound(this.localPlayerId, hX, XE, uE)
        }))
      }
      burst(EE) {
        for (const mE of EE) this.api.playParticleEffect(KX(mE, this.particleShare))
      }
    }
    class WX {
      constructor(EE) {
        this.api = EE, this.wait = null
      }
      RI(EE) {
        const mE = performance.now();
        this.wait = {
          min: EE.santaFlyoverMin,
          max: EE.santaFlyoverMax,
          start: EE.santaFlyoverStart,
          until: mE + EE.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: mE
        }
      }
      frame(EE) {
        const mE = this.wait;
        if (!mE) return;
        const XE = performance.now(),
          uE = XE - mE.lastFrameAt;
        mE.lastFrameAt = XE, XE > mE.until ? this.wait = null : null !== mE.loadedAt ? (mE.settledFrames = uE <= 60 ? mE.settledFrames + 1 : 0, mE.settledFrames >= 6 && XE - mE.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : EE && this.isLoaded(mE, EE) && (mE.loadedAt = XE)
      }
      isLoaded(EE, mE) {
        let {
          min: XE,
          max: uE,
          start: OE
        } = EE;
        if (mE[0] < XE[0] || mE[0] > uE[0] || mE[2] < XE[2] || mE[2] > uE[2]) return !1;
        const pE = tE.f.hI,
          lE = EE => EE.map((EE => Math.floor(EE / pE))),
          UE = [lE(mE), lE(OE)],
          [DE, qE] = [lE(XE), lE(uE)];
        for (let CE = DE[0]; CE <= qE[0]; CE++)
          for (let EE = DE[1]; EE <= qE[1]; EE++)
            for (let mE = DE[2]; mE <= qE[2]; mE++) {
              if (UE.some((XE => {
                  let [uE, OE, pE] = XE;
                  return (CE - uE) ** 2 + (EE - OE) ** 2 + (mE - pE) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(CE * pE, EE * pE, mE * pE)) return !1
            }
        return !0
      }
    }
    var xX = XE(1661);
    class NX {
      constructor(EE) {
        this.api = EE, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.AI()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.AI()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.AI()
      }
      resend() {
        this.sent = null, this.AI()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      AI() {
        var EE, mE, XE;
        const uE = (0, xX.fb)().gameRender(),
          OE = null !== (EE = null === uE || void 0 === uE ? void 0 : uE.backing) && void 0 !== EE ? EE : null === uE || void 0 === uE ? void 0 : uE.canvas,
          pE = null !== (mE = null === OE || void 0 === OE ? void 0 : OE.width) && void 0 !== mE ? mE : 0,
          lE = null !== (XE = null === OE || void 0 === OE ? void 0 : OE.height) && void 0 !== XE ? XE : 0;
        if (pE <= 0 || lE <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const UE = window.innerWidth / window.innerHeight,
          DE = function(EE, mE) {
            const XE = Math.max(EE, mE);
            return XE < 1400 ? Math.pow(1400 / XE, .45) : 1
          }(pE, lE),
          qE = this.sent;
        if (qE && Math.abs(UE / qE.aspect - 1) < .02 && Math.abs(DE / qE.tagScale - 1) < .02) return;
        this.sent = {
          aspect: UE,
          tagScale: DE
        };
        const CE = {
          santaViewAspect: UE,
          santaTagScale: DE
        };
        this.api.sendMessageToServer("secretSantaView", CE)
      }
    }
    var FX = XE(64945),
      wX = XE(64951),
      GX = XE(41791);
    const vX = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      nX = (0, OE.memo)((function() {
        const {
          t: EE
        } = (0, IE.F)();
        return (0, GE.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [vX.map((mE => {
            let {
              icon: XE,
              title: uE,
              line: OE,
              points: pE
            } = mE;
            return (0, GE.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, GE.jsx)(Um.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, GE.jsx)(YE.d, {
                  name: XE
                })
              }), (0, GE.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, GE.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: EE(uE)
                }), (0, GE.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: EE(OE, {
                    points: pE
                  })
                })]
              })]
            }, uE)
          })), (0, GE.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, GE.jsx)(YE.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, GE.jsx)("span", {
              children: EE("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      VX = "secretSantaIntroShown";
    class YX {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = EE => {
          this.element = EE, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(EE) {
        this.armedUntil = performance.now() + EE + 3e3
      }
      close() {
        const EE = performance.now();
        this.closable(EE) && this.fadeOut(EE, 1)
      }
      frame(EE) {
        const mE = performance.now(),
          XE = this.snowAlpha(mE);
        if ("off" === this.stage) {
          if (!(XE >= 1 && (!EE || mE < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", mE)
        }
        const uE = Math.min(1, (mE - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (XE >= 1) return void this.draw(uE);
          if (!(mE < this.armedUntil)) return XE > 0 ? void this.draw(uE * XE) : (this.setStage("off", mE), void this.draw(0));
          this.armedUntil = 0, this.startIntro(mE, uE)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(mE)), this.snowCleared ||= XE <= 0, !(mE >= this.introUntil || this.snowCleared && XE > 0)) return void this.draw(uE);
          this.fadeOut(mE, this.drawn)
        }
        const OE = this.outFrom * (1 - (mE - this.stageAt) / 200);
        OE <= 0 && this.setStage("off", mE), this.draw(Math.max(0, OE))
      }
      closable(EE) {
        return "intro" === this.stage && EE - this.stageAt >= 1e3
      }
      setStage(EE, mE) {
        this.stage = EE, this.stageAt = mE, this.drawClosable(!1)
      }
      startIntro(EE, mE) {
        const XE = this.introCount();
        CE.f.setItem(VX, XE + 1), this.introUntil = EE + (XE < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", EE), this.stageAt = EE - 300 * mE
      }
      fadeOut(EE, mE) {
        this.outFrom = Math.max(0, mE), this.setStage("out", EE)
      }
      introCount() {
        var EE;
        return null !== (EE = CE.f.getItem(VX)) && void 0 !== EE ? EE : 0
      }
      snowAlpha(EE) {
        var mE, XE, uE, OE;
        (null === (mE = this.fade) || void 0 === mE || !mE.isConnected) && EE - this.fadeLookedAt >= 250 && (this.fadeLookedAt = EE, this.fade = document.querySelector(`[${GX.d}]`));
        const pE = null === (XE = this.fade) || void 0 === XE ? void 0 : XE.style;
        if (!pE || "none" === pE.display) return 0;
        const lE = null !== (uE = null === (OE = pE.backgroundColor.match(/\d+/g)) || void 0 === OE ? void 0 : OE.slice(0, 3).map(Number)) && void 0 !== uE ? uE : [];
        return 3 === lE.length && lE.every((EE => EE >= 200)) && Number(pE.opacity) || 0
      }
      draw(EE) {
        const mE = Math.round(100 * EE) / 100;
        this.element && mE !== this.drawn && (this.drawn = mE, this.element.style.opacity = String(mE), this.element.style.display = mE > 0 ? "flex" : "none")
      }
      drawClosable(EE) {
        this.element && EE !== this.drawnClosable && (this.drawnClosable = EE, this.element.classList.toggle("Closable", EE))
      }
    }
    const kX = (0, OE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        const {
          t: XE
        } = (0, IE.F)(), {
          isTouchScreen: uE
        } = (0, DE.m)(["isTouchScreen"]), pE = (0, qE.w)();
        return (0, OE.useEffect)((() => {
          const EE = () => {
            mE.close()
          };
          return window.addEventListener("pointerdown", EE, !0), () => {
            window.removeEventListener("pointerdown", EE, !0)
          }
        }), [mE]), (0, GE.jsx)("div", {
          ref: mE.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, GE.jsxs)(Um.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, GE.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, GE.jsx)(YE.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), XE("secretSantaHud:titleName")]
            }), (0, GE.jsx)(nX, {}), !pE && (0, GE.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, GE.jsx)(YE.d, {
                name: uE ? "hand-back-point-up" : "computer-mouse"
              }), XE(uE ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      rX = "SecretSantaMode";

    function ZX(EE) {
      document.body.classList.toggle("SecretSantaPodium", EE)
    }
    const dX = function(EE, mE, XE, uE) {
      let {
        localPlayerId: lE
      } = uE;
      const UE = new FE((() => {
          var EE;
          null === (EE = cE) || void 0 === EE || EE.wrapStarted()
        })),
        DE = new YX,
        qE = [0, 0, 0];
      let CE = null,
        IE = null,
        cE = null,
        LE = null,
        ME = null,
        eE = null,
        AE = null,
        PE = null;
      const oE = EE => {
          CE && null !== EE && EE !== lE && !PE && (PE = {
            target: EE,
            at: performance.now(),
            first: null
          })
        },
        JE = (EE, mE) => {
          PE = null, UE.pressGift(EE.at, mE)
        },
        TE = (EE, mE, XE) => {
          const uE = [0, 0, 0];
          XE && EE.readDrawnPosition(mE.target, uE) ? mE.first ? JE(mE, function(EE, mE, XE, uE) {
            const OE = XE[0] - EE[0],
              pE = XE[1] - EE[1],
              lE = XE[2] - EE[2],
              UE = Math.hypot(OE, pE, lE);
            return 0 === UE || uE <= 0 ? {
              distance: UE,
              awaySpeed: 0
            } : {
              distance: UE,
              awaySpeed: (OE * (XE[0] - mE[0]) + pE * (XE[1] - mE[1]) + lE * (XE[2] - mE[2])) / UE / uE
            }
          }(XE, mE.first.pos, uE, (performance.now() - mE.first.at) / 1e3)) : mE.first = {
            pos: uE,
            at: performance.now()
          } : JE(mE, null)
        };
      return {
        onCreate: EE => {
          CE = EE, document.body.classList.add(rX), cE = new gX(EE, lE), LE = new FX.c(EE, wX.h), ME = new WX(EE), eE = new NX(EE);
          const mE = new um(EE, (mE => {
            const XE = {
              santaGiveTarget: mE
            };
            EE.sendMessageToServer("secretSantaGive", XE), oE(mE)
          }));
          AE = mE, IE = (0, pE.P)((0, OE.createElement)(OE.Fragment, null, (0, OE.createElement)(XX, {
            controller: UE
          }), (0, OE.createElement)(dE, {
            controller: UE,
            aim: mE
          }), (0, OE.createElement)(nE, {
            controller: UE
          }), (0, OE.createElement)(kX, {
            controller: DE
          })))
        },
        onClose: () => {
          var EE, mE, XE, uE, OE;
          document.body.classList.remove(rX), ZX(!1), null === (EE = IE) || void 0 === EE || EE(), IE = null, UE.dispose(), null === (mE = cE) || void 0 === mE || mE.dispose(), cE = null, null === (XE = LE) || void 0 === XE || XE.dispose(), LE = null, ME = null, null === (uE = eE) || void 0 === uE || uE.dispose(), eE = null, null === (OE = AE) || void 0 === OE || OE.dispose(), AE = null, CE = null
        },
        onPlayerAltAction: (EE, mE, XE, uE, OE, pE) => {
          oE(pE)
        },
        onPlayerAttackEntity: (EE, mE) => {
          oE(mE)
        },
        onAfterRender: (EE, mE) => {
          var XE, uE, OE, pE, IE;
          const eE = null !== (XE = CE) && void 0 !== XE && XE.readDrawnPosition(lE, qE) ? qE : null;
          PE && CE && TE(CE, PE, eE), null === (uE = AE) || void 0 === uE || uE.frame(mE, eE, UE.getView().naughtyEndsAt > performance.now()), UE.frame(mE.cameraHeading, eE), null === (OE = cE) || void 0 === OE || OE.frame(mE), null === (pE = LE) || void 0 === pE || pE.onAfterRender(mE.cameraPosition), null === (IE = ME) || void 0 === IE || IE.frame(eE), DE.frame(UE.getView().shown)
        },
        onReceivedMessageFromServer: (EE, mE) => {
          var XE;
          if ("secretSantaHint" === EE) UE.receiveHint(mE), null === (XE = cE) || void 0 === XE || XE.receiveHint(mE);
          else if ("secretSantaStatus" === EE) {
            var uE;
            UE.receiveStatus(mE), null === (uE = cE) || void 0 === uE || uE.receiveStatus(mE)
          } else if ("secretSantaWrap" === EE) {
            PE && JE(PE, null);
            const {
              santaWrapMs: EE,
              santaWrapDone: XE
            } = mE;
            UE.receiveWrap(EE, XE)
          } else if ("secretSantaMarket" === EE) {
            var OE;
            null === (OE = cE) || void 0 === OE || OE.reset(), UE.receiveMarket(mE)
          } else if ("secretSantaBells" === EE) {
            var pE;
            const {
              santaBellsLevel: EE
            } = mE;
            UE.receiveBells(EE), null === (pE = cE) || void 0 === pE || pE.setBells(EE)
          } else if ("secretSantaFx" === EE) {
            var lE;
            const EE = mE;
            "toTunnel" === EE.santaFxKind && UE.snowBlink(), null === (lE = cE) || void 0 === lE || lE.receiveFx(EE)
          } else if ("secretSantaTip" === EE) UE.tips.RI(mE.santaTipMoment);
          else if ("secretSantaFlyover" === EE) {
            var qE, IE;
            if (null === (qE = ME) || void 0 === qE || qE.RI(mE), DE.receiveFlyover(mE.santaFlyoverWaitMs), DE.isFirstMatches()) null === (IE = CE) || void 0 === IE || IE.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === EE) {
            const {
              santaPodiumShown: EE
            } = mE;
            var LE;
            if (ZX(EE), !EE) null === (LE = eE) || void 0 === LE || LE.resend()
          }
        }
      }
    }
  },
  65073: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      f: () => OE
    });
    var uE = XE(460);
    const OE = (0, uE.qb)([0, 0, -1]),
      pE = [{
        name: "S",
        bearing: (0, uE.qb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, uE.qb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: OE
      }, {
        name: "W",
        bearing: (0, uE.qb)([1, 0, 0])
      }]
  },
  65075: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      f: () => pE
    });
    var uE = XE(65073);

    function OE(EE, mE, XE) {
      return [100 * (XE.mapMaxX - EE) / (XE.mapMaxX - XE.mapMinX), 100 * (mE - XE.mapMinZ) / (XE.mapMaxZ - XE.mapMinZ)]
    }

    function pE(EE, mE, XE, pE) {
      const [lE, UE] = OE(EE, mE, pE), DE = uE.f - XE;
      return {
        rotation: DE,
        transform: `rotate(${DE}rad) translate(-${lE}%, -${UE}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);