export const id = 20;
export const ids = [20];
export const modules = {
  41932: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => oE,
      i: () => LE,
      k: () => TE,
      m: () => cE,
      q: () => JE,
      t: () => PE
    });
    var uE = XE(38813),
      OE = XE(4274),
      pE = XE(4277),
      lE = XE(12529),
      UE = XE(1979),
      DE = XE(6676),
      qE = XE(86),
      CE = XE(105),
      IE = XE(1412);

    function cE() {
      var EE;
      return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
        children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
      })
    }

    function LE(EE) {
      var mE;
      let {
        show: XE
      } = EE;
      (0, UE.f)(OE.g, (0, OE.C)());
      const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
      return (0, qE.useEffect)((() => {
        var EE;
        XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
      }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
        showing: XE,
        globallyUniqueKey: "clientGameMenu",
        children: null === DE || void 0 === DE ? void 0 : DE.content
      })
    }
    const ME = new Map;

    function eE(EE) {
      let mE = ME.get(EE);
      return mE || (mE = new DE.b, ME.set(EE, mE)), mE
    }

    function AE(EE) {
      let {
        placement: mE = "bottom"
      } = EE;
      const XE = (0, qE.useRef)(null);
      return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
        ref: XE,
        id: `clientGameHud-${mE}`,
        style: {
          display: "contents"
        }
      })
    }

    function PE(EE) {
      return (0, DE.d)(eE(EE))
    }

    function oE(EE) {
      let {
        children: mE,
        placement: XE = "bottom"
      } = EE;
      const uE = PE(XE);
      return uE ? (0, CE.createPortal)(mE, uE) : null
    }
    const JE = new DE.b;

    function TE() {
      const EE = (0, DE.d)(JE);
      return (0, IE.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === EE ? void 0 : {
          "--top-hud-floor": `${EE}px`
        },
        children: (0, IE.jsx)(AE, {
          placement: "topCentre"
        })
      })
    }
  },
  41962: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      e: () => OE,
      f: () => pE
    });
    var uE = XE(86);

    function OE(EE) {
      return UE(EE, DE)
    }

    function pE(EE) {
      return UE(EE, qE)
    }

    function lE(EE) {
      return `${Math.floor(EE/60)}:${String(EE%60).padStart(2,"0")}`
    }

    function UE(EE, mE) {
      const [, XE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        if (0 === EE) return;
        const uE = window.setInterval((() => {
          const uE = mE(EE);
          XE((mE => (null === mE || void 0 === mE ? void 0 : mE.endsAt) === EE && mE.value === uE ? mE : {
            endsAt: EE,
            value: uE
          }))
        }), 250);
        return () => {
          window.clearInterval(uE)
        }
      }), [EE, mE]), mE(EE)
    }

    function DE(EE) {
      return (EE - performance.now()) / 1e3
    }

    function qE(EE) {
      return Math.max(0, Math.ceil(DE(EE)))
    }
  },
  41992: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    const uE = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function OE(EE, mE, XE) {
      const OE = Math.abs(EE - mE),
        pE = Date.now() - XE;
      for (const lE of uE)
        if (EE < lE.maxDist) return OE >= lE.hardUpdateDist || pE > lE.timeBetweenSoftChecks && OE >= lE.softUpdateDist;
      return !1
    }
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
  64854: (EE, mE, XE) => {
    function uE(EE, mE, XE) {
      var uE;
      const {
        width: OE,
        height: pE
      } = XE, lE = null !== (uE = EE.text) && void 0 !== uE ? uE : EE, UE = (lE.x / 100 - .5) * OE, DE = (lE.y / 100 - .5) * pE, qE = OE / 2 - mE.x;
      if (null !== EE.text && Math.abs(UE) <= qE && DE >= mE.top - pE / 2 && DE <= pE / 2 - mE.bottom) return {
        x: lE.x,
        y: lE.y
      };
      const CE = Math.min(0 === UE ? 1 / 0 : qE / Math.abs(UE), DE > 0 ? (pE / 2 - mE.bottom) / DE : DE < 0 ? (mE.top - pE / 2) / DE : 1 / 0);
      return !Number.isFinite(CE) || CE < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + UE * CE / OE * 100,
        y: 50 + DE * CE / pE * 100
      }
    }
    XE.d(mE, {
      d: () => uE
    })
  },
  64500: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    const uE = 1e3;

    function OE(EE, mE) {
      const XE = performance.now() + EE;
      return 0 !== mE && Math.abs(XE - mE) < uE ? mE : XE
    }
  },
  64852: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(41992),
      OE = XE(1530),
      pE = XE(1580),
      lE = XE(64599),
      UE = XE(64854);
    class DE {
      constructor(EE, mE) {
        var XE;
        this.classes = EE, this.distanceKey = mE, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.KL = !1, this.aT = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.aT), null === (XE = window.visualViewport) || void 0 === XE || XE.addEventListener("resize", this.aT)
      }
      bindMarker(EE) {
        const mE = this.refs.get(EE);
        if (mE) return mE;
        const XE = mE => {
          var uE;
          null === (uE = this.markers.get(EE)) || void 0 === uE || uE.stopObserving(), this.markers.delete(EE), mE && !this.KL ? (this.markers.set(EE, this.mount(mE)), this.refs.set(EE, XE)) : this.refs.delete(EE)
        };
        return this.refs.set(EE, XE), XE
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(EE) {
        this.render = EE
      }
      update(EE, mE, XE, uE, OE) {
        const pE = this.markers.get(EE);
        pE && (pE.target ??= [0, 0, 0], pE.target[0] = mE, pE.target[1] = XE, pE.target[2] = uE, this.place(pE), this.Yp(pE, OE && Math.hypot(mE - OE[0], XE - OE[1], uE - OE[2])))
      }
      toggleClass(EE, mE, XE) {
        var uE;
        null === (uE = this.markers.get(EE)) || void 0 === uE || uE.root.classList.toggle(mE, XE)
      }
      dispose() {
        var EE;
        this.KL = !0, window.removeEventListener("resize", this.aT), null === (EE = window.visualViewport) || void 0 === EE || EE.removeEventListener("resize", this.aT);
        for (const mE of this.markers.values()) mE.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(EE) {
        const {
          render: mE,
          viewport: XE
        } = this;
        if (!mE || !EE.target) return;
        const uE = (50 - mE.screenBandPct.y) / 100 * XE.height,
          OE = {
            x: EE.halfSize.width + 8,
            top: EE.halfSize.height + 8,
            bottom: EE.halfSize.height + EE.labelsBelow + uE
          },
          pE = mE.projectWorldPosToViewport(EE.target),
          DE = null !== pE && void 0 !== pE ? pE : mE.projectWorldPosToScreenPos(EE.target),
          qE = (0, UE.d)({
            x: DE.x,
            y: DE.y,
            text: pE
          }, OE, XE);
        (0, lE.e)(EE.root, Math.round(100 * qE.x) / 100, Math.round(100 * qE.y) / 100)
      }
      Yp(EE, mE) {
        if (null === mE) return void(null !== EE.metres && (EE.metres = null, EE.distance.textContent = ""));
        const XE = Date.now();
        (null === EE.metres || (0, uE.c)(mE, EE.metres, EE.metresShownAt)) && (EE.metres = Math.round(mE), EE.metresShownAt = XE, EE.distance.textContent = (0, OE.A)(pE.c.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(EE.metres)
        }))
      }
      mount(EE) {
        const mE = {
            root: EE,
            distance: EE.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          XE = EE.querySelector(`.${this.classes.labels}`),
          uE = new ResizeObserver((() => {
            mE.halfSize = {
              width: Math.max(EE.offsetWidth, XE.offsetWidth) / 2,
              height: EE.offsetHeight / 2
            }, mE.labelsBelow = XE.offsetTop + XE.offsetHeight - EE.offsetHeight, this.place(mE)
          }));
        return uE.observe(EE, {
          box: "border-box"
        }), uE.observe(XE, {
          box: "border-box"
        }), mE.stopObserving = () => {
          uE.disconnect()
        }, mE
      }
    }
  },
  64838: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => qm
    });
    const uE = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var OE = XE(86),
      pE = XE(4274),
      lE = XE(64840),
      UE = XE(9701),
      DE = XE(41971),
      qE = XE(2391),
      CE = XE(33);
    const IE = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const cE = 32;

    function LE(EE, mE, XE, uE) {
      return {
        tag: "line",
        attrs: {
          x1: EE,
          y1: mE,
          x2: XE,
          y2: uE,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function ME(EE) {
      return {
        tag: "circle",
        attrs: {
          cx: cE,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cE,
          r: EE,
          class: "Fill"
        }
      }
    }

    function eE(EE, mE) {
      return {
        tag: "path",
        attrs: {
          d: EE,
          "stroke-width": mE
        }
      }
    }

    function AE(EE, mE, XE) {
      return {
        tag: "circle",
        attrs: {
          cx: cE,
          cy: cE,
          r: EE,
          "stroke-width": mE,
          class: XE
        }
      }
    }

    function PE(EE, mE, XE) {
      return {
        tag: "text",
        attrs: {
          x: EE,
          y: mE,
          class: "Fill Label"
        },
        text: XE
      }
    }
    const oE = {
      pistol: EE => [LE(cE, cE - EE - 5, cE, cE - EE), LE(cE - EE - 5, cE, cE - EE, cE), LE(cE + EE, cE, cE + EE + 5, cE), ME(1.4)],
      rifle: EE => [LE(cE, cE - EE - 8, cE, cE - EE), LE(cE, cE + EE, cE, cE + EE + 8), LE(cE - EE - 8, cE, cE - EE, cE), LE(cE + EE, cE, cE + EE + 8, cE), ME(1)],
      smg: EE => {
        const mE = Math.PI / 2,
          XE = [];
        for (let lE = 0; lE < 4; lE++) XE.push((OE = lE * mE + .35, pE = (lE + 1) * mE - .35, eE(`M${cE+(uE=6+EE)*Math.cos(OE)} ${cE+uE*Math.sin(OE)} A${uE} ${uE} 0 0 1 ${cE+uE*Math.cos(pE)} ${cE+uE*Math.sin(pE)}`, 2)));
        var uE, OE, pE;
        return [...XE, ME(1.4)]
      },
      shotgun: EE => [AE(EE, 3, "Ring Outline"), AE(EE, 1.5, "Ring")],
      marksman: EE => [eE(`M${26-EE/2} ${39+EE/2} L32 33 L${38+EE/2} ${39+EE/2}`, 2), LE(14 - EE, cE, 24 - EE, cE, 1.5), LE(40 + EE, cE, 50 + EE, cE, 1.5), LE(14 - EE, 30, 14 - EE, 34, 1.5), LE(50 + EE, 30, 50 + EE, 34, 1.5)],
      machineGun: EE => {
        const mE = 10 + EE,
          XE = [];
        for (const [uE, OE] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) XE.push(eE(`M${cE+uE*mE} ${cE+OE*(mE-5)} L${cE+uE*mE} ${cE+OE*mE} L${cE+uE*(mE-5)} ${cE+OE*mE}`, 2));
        return [...XE, LE(cE, 28, cE, 36, 1.5), LE(28, cE, 36, cE, 1.5)]
      },
      launcher: () => [LE(14, 30, 50, 30, 1.5), LE(cE, 24, cE, 52, 1.5), LE(28, 38, 36, 38, 1.5), LE(29, 44, 35, 44, 1.5), LE(30, 50, 34, 50, 1.5), PE(38, 40, "100"), PE(37, 46, "200"), ME(1.4, 30)],
      melee: () => [eE("M32 26 L38 32 L32 38 L26 32 Z", 1.5), ME(1.2)],
      throwable: () => [ME(1.6)]
    };

    function JE(EE) {
      let {
        tag: mE,
        attrs: XE,
        text: uE
      } = EE, OE = `<${mE}`;
      for (const [pE, lE] of Object.entries(XE)) OE += ` ${pE}="${lE}"`;
      return void 0 === uE ? `${OE}/>` : `${OE}>${uE}</${mE}>`
    }
    class TE {
      constructor(EE, mE) {
        this.api = EE, this.localPlayerId = mE, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = EE => {
          this.element = EE, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, EE && !this.enabled && (EE.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, qE.getRemInPx)()))
        }, this.tokens = [CE.n.subscribe("aimingOverlay", (EE => {
          this.sniperOverlay = "sniper" === EE
        })), CE.n.subscribe("mouseState", (EE => {
          let {
            isDown: mE
          } = EE;
          this.mouseDown = mE
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      kR(EE) {
        EE !== this.enabled && (this.enabled = EE, this.drawnVisible = null, EE || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(EE, mE) {
        var XE, uE;
        if (!this.enabled) return;
        const {
          api: OE
        } = this, pE = OE.isAlive(this.localPlayerId) && null !== (XE = null === (uE = OE.GV(this.localPlayerId)) || void 0 === uE ? void 0 : uE.name) && void 0 !== XE ? XE : null, lE = (UE = pE) && IE[UE] || null;
        var UE;
        if (this.setOwnsCrosshair(null !== lE), !this.element) return;
        const DE = OE.getHeldGunInaccuracy(),
          qE = null !== DE,
          CE = null !== lE && !this.sniperOverlay && OE.isCrosshairShown();
        if (CE !== this.drawnVisible && (this.drawnVisible = CE, this.element.style.display = CE ? "block" : "none"), !CE) return;
        const cE = qE ? function(EE) {
            return "launcher" === EE || "melee" === EE || "throwable" === EE ? "none" : "shotgun" === EE ? "cone" : "offset"
          }(lE) : "none",
          LE = null !== DE && void 0 !== DE ? DE : 0;
        "cone" === cE ? this.drawCone(lE, this.coneRadiusVh(LE, mE) * this.gapPerVh, EE) : (this.coneDrawn = !1, this.draw(lE, "none" === cE ? 2 : this.offsetGap(LE)));
        const ME = !qE && this.mouseDown;
        ME !== this.drawnPressed && (this.drawnPressed = ME, this.element.classList.toggle("Pressed", ME))
      }
      dispose() {
        for (const EE of this.tokens) CE.n.unsubscribe(EE);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(EE, mE) {
        var XE, uE;
        EE !== this.drawnFamily ? (this.drawnFamily = EE, this.drawnGap = mE, this.element.innerHTML = function(EE, mE) {
          return `<svg viewBox="0 0 64 64">${oE[EE](mE).map(JE).join("")}</svg>`
        }(EE, mE), this.shapes = Array.from(null !== (XE = null === (uE = this.element.firstElementChild) || void 0 === uE ? void 0 : uE.children) && void 0 !== XE ? XE : [])) : mE !== this.drawnGap && (this.drawnGap = mE, function(EE, mE, XE) {
          const uE = oE[mE](XE);
          for (let OE = 0; OE < uE.length; OE++)
            for (const [mE, XE] of Object.entries(uE[OE].attrs)) {
              const uE = String(XE);
              EE[OE].getAttribute(mE) !== uE && EE[OE].setAttribute(mE, uE)
            }
        }(this.shapes, EE, mE))
      }
      drawCone(EE, mE, XE) {
        EE === this.drawnFamily && this.coneDrawn ? this.shownRadius += (mE - this.shownRadius) * (1 - Math.exp(-XE / 80)) : this.shownRadius = mE, this.coneDrawn = !0, this.draw(EE, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(EE, mE) {
        if (!(mE > 0)) return 1;
        const XE = EE * UE.b / 2;
        return Math.max(50 * Math.tan(XE) / mE, 1)
      }
      offsetGap(EE) {
        const mE = 2 + ((0, DE.e)(EE) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * mE) / 2)
      }
      setOwnsCrosshair(EE) {
        EE !== this.ownsCrosshair && (this.ownsCrosshair = EE, document.body.classList.toggle("FrontlineCustomCrosshair", EE))
      }
    }
    var yE = XE(1392),
      bE = XE.n(yE),
      HE = XE(41932),
      hE = XE(12805),
      jE = XE(1530),
      zE = XE(1979),
      QE = XE(41962),
      SE = XE(64849),
      iE = XE(64500);
    const sE = "frontlineHudChanged",
      RE = "frontlineScoreboardChanged";
    class BE {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      RI(EE) {
        this.wire = EE, CE.n.DI(sE, EE, !0)
      }
      receiveScoreboard(EE) {
        const mE = "scoreboard" === EE[0] ? (0, iE.b)(EE[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: EE,
          endsAt: mE
        }, CE.n.DI(RE, this.scoreboard, !0)
      }
    }
    var fE = XE(1412);
    const KE = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function gE(EE) {
      let {
        className: mE,
        point: XE
      } = EE;
      const [uE, OE, pE, lE, UE, DE] = XE;
      return (0, fE.jsxs)("div", {
        className: bE()(mE, `Owner-${OE||"None"}`, `Leader-${lE||"None"}`, {
          Contested: UE,
          Here: DE
        }),
        children: [(0, fE.jsx)("span", {
          className: "FrontlinePointLetter",
          children: uE
        }), (0, fE.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${pE}%`
          }
        })]
      })
    }
    const WE = (0, OE.memo)((function(EE) {
        let {
          points: mE,
          markers: XE
        } = EE;
        const {
          t: uE
        } = (0, jE.F)();
        return mE ? (0, fE.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: mE.map((EE => {
            const [mE, , , , , , , OE] = EE;
            return (0, fE.jsxs)("div", {
              ref: XE.points.bindMarker(mE),
              className: "FrontlinePointMarker",
              children: [(0, fE.jsx)(gE, {
                className: "FrontlinePointMarkerTile",
                point: EE
              }), (0, fE.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [OE && (0, fE.jsx)("span", {
                  className: bE()("FrontlinePointMarkerHomeTurf", `Team-${OE}`),
                  children: uE("frontlineHud:homeTurf", {
                    team: uE(KE[OE])
                  })
                }), (0, fE.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, mE)
          }))
        }) : null
      })),
      xE = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      NE = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function FE(EE) {
      let {
        hud: mE,
        crosshair: XE,
        damage: uE,
        markers: OE
      } = EE;
      const pE = (0, zE.f)(sE, mE.getWire()),
        lE = (0, zE.f)(RE, mE.getScoreboard());
      return (0, fE.jsxs)(fE.Fragment, {
        children: [(0, fE.jsx)(SE.d, {
          controller: uE
        }), (0, fE.jsx)(WE, {
          points: "scoreboard" === lE.wire[0] ? lE.wire[6] : null,
          markers: OE
        }), (0, fE.jsx)(GE, {
          view: lE
        }), (0, fE.jsx)("div", {
          className: "FrontlineReticle",
          ref: XE.bindElement
        }), (0, fE.jsx)(HE.g, {
          children: (0, fE.jsx)(wE, {
            wire: pE
          })
        })]
      })
    }
    const wE = (0, OE.memo)((function(EE) {
        let {
          wire: mE
        } = EE;
        const {
          t: XE
        } = (0, jE.F)();
        if ("capture" === mE[0]) {
          const [, EE, uE, OE, pE, lE, UE] = mE, DE = Math.round(OE / 100 * 24);
          return (0, fE.jsxs)("div", {
            className: bE()("FrontlinePlate", `Status-${uE}`, `Leader-${pE||"None"}`),
            children: [(0, fE.jsx)(YE, {}), (0, fE.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, fE.jsx)("span", {
                className: "FrontlineObjective",
                children: EE
              }), (0, fE.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, fE.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: XE("frontlineHud:objective", {
                    point: EE,
                    friendly: lE,
                    enemy: UE
                  })
                }), (0, fE.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: XE(xE[uE])
                })]
              }), (0, fE.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(OE).padStart(3, "0"), (0, fE.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, fE.jsx)(nE, {
              segments: 24,
              lit: DE
            })]
          })
        }
        if ("alert" === mE[0]) {
          const [, EE, uE, OE] = mE;
          return (0, fE.jsxs)("div", {
            className: bE()("FrontlinePlate", "FrontlineAlert", `Tone-${OE}`),
            children: [(0, fE.jsx)(YE, {}), (0, fE.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: XE(NE[EE])
            }), (0, fE.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: uE
            })]
          })
        }
        return null
      })),
      GE = (0, OE.memo)((function(EE) {
        let {
          view: mE
        } = EE;
        const {
          t: XE
        } = (0, jE.F)(), uE = (0, OE.useRef)(null), pE = function(EE, mE) {
          const [XE, uE] = (0, OE.useState)(!1);
          return (0, OE.useLayoutEffect)((() => {
            const mE = EE.current;
            if (!mE) return;
            const XE = document.querySelector(hE.v),
              OE = document.querySelector(`.${hE.x}`),
              pE = () => {
                var EE;
                const pE = mE.querySelector(".FrontlineTeamTrack"),
                  lE = (0, qE.getRemInPx)(),
                  UE = mE.getBoundingClientRect().width - 2 * (null !== (EE = null === pE || void 0 === pE ? void 0 : pE.getBoundingClientRect().width) && void 0 !== EE ? EE : 0),
                  DE = window.innerWidth / 2,
                  CE = XE ? XE.getBoundingClientRect().right : 0,
                  IE = OE ? OE.getBoundingClientRect().left : window.innerWidth,
                  cE = Math.min(DE - CE, IE - DE) - hE.r - UE / 2,
                  LE = cE < 6 * lE,
                  ME = LE ? (window.innerWidth - UE) / 2 - hE.r : cE;
                mE.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(ME,14*lE)))}px`), uE(LE)
              };
            pE();
            const lE = new ResizeObserver(pE);
            for (const EE of [mE, XE, OE]) EE && lE.observe(EE);
            return window.addEventListener("resize", pE), () => {
              lE.disconnect(), window.removeEventListener("resize", pE)
            }
          }), [EE, mE]), XE
        }(uE, "scoreboard" === mE.wire[0]);
        if ("scoreboard" !== mE.wire[0]) return null;
        const [, lE, UE, DE, CE, , IE] = mE.wire, cE = "Red" === lE ? "Blue" : "Red";
        return (0, fE.jsxs)("div", {
          className: bE()("FrontlineScoreboardContainer", {
            Below: pE
          }),
          children: [(0, fE.jsxs)("div", {
            ref: uE,
            className: "FrontlineScoreboard",
            children: [(0, fE.jsx)(YE, {}), (0, fE.jsx)(vE, {
              team: lE,
              tickets: UE,
              goal: CE,
              side: "Friendly"
            }), (0, fE.jsx)("div", {
              className: "FrontlinePoints",
              children: IE.map((EE => (0, fE.jsx)(gE, {
                className: "FrontlinePoint",
                point: EE
              }, EE[0])))
            }), (0, fE.jsx)(vE, {
              team: cE,
              tickets: DE,
              goal: CE,
              side: "Enemy"
            })]
          }), (0, fE.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, fE.jsx)(VE, {
              endsAt: mE.endsAt
            }), (0, fE.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: XE("frontlineHud:ticketGoal", {
                goal: CE
              })
            })]
          })]
        })
      }));

    function vE(EE) {
      let {
        team: mE,
        tickets: XE,
        goal: uE,
        side: OE
      } = EE;
      const {
        t: pE
      } = (0, jE.F)(), lE = String(XE).padStart(3, "0"), UE = lE.search(/[1-9]/), DE = -1 === UE ? lE : lE.slice(0, UE), qE = Math.min(20, Math.floor(XE / uE * 20));
      return (0, fE.jsxs)("div", {
        className: bE()("FrontlineTeamScore", OE, `Team-${mE}`),
        children: [(0, fE.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, fE.jsx)("span", {
            className: "Lead",
            children: DE
          }), -1 !== UE && lE.slice(UE)]
        }), (0, fE.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, fE.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: pE(KE[mE])
          }), (0, fE.jsx)(nE, {
            segments: 20,
            lit: qE
          })]
        })]
      })
    }

    function nE(EE) {
      let {
        segments: mE,
        lit: XE
      } = EE;
      return (0, fE.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: mE
        }, ((EE, mE) => (0, fE.jsx)("i", {
          className: bE()({
            Lit: mE < XE
          })
        }, mE)))
      })
    }

    function VE(EE) {
      let {
        endsAt: mE
      } = EE;
      const XE = (0, QE.f)(mE);
      return (0, fE.jsx)("div", {
        className: bE()("FrontlineClock", {
          Urgent: XE <= 60
        }),
        children: (0, QE.c)(XE)
      })
    }

    function YE() {
      return (0, fE.jsxs)(fE.Fragment, {
        children: [(0, fE.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, fE.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var kE = XE(64852);
    class rE {
      constructor(EE) {
        this.hud = EE, this.points = new kE.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(EE, mE) {
        this.points.setRender(EE);
        const XE = this.hud.getScoreboard().wire;
        if ("scoreboard" === XE[0] && this.points.hasMarkers())
          for (const [uE, , , , , , OE] of XE[6]) OE && this.points.update(uE, OE[0], OE[1] + 2.5, OE[2], mE)
      }
    }
    var ZE = XE(9516),
      dE = XE(4518);
    const aE = "frontlineRoundEndChanged";
    class tE {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      RI(EE) {
        const mE = "roundEnd" === EE[0] ? performance.now() + EE[5] : 0;
        this.view = {
          wire: EE,
          key: this.view.key + 1,
          endsAt: mE
        }, CE.n.DI(aE, this.view, !0)
      }
    }
    var Em = XE(3993);
    const mm = (0, OE.lazy)((() => (0, dE.b)(Promise.all([XE.e(314), XE.e(284)]).then((() => XE(67065))), (EE => EE.FrontlineMvpLineup)))),
      Xm = [4800, 4e3, 3200],
      um = [1, 0, 2],
      Om = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      pm = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function lm(EE) {
      let {
        controller: mE
      } = EE;
      const XE = (0, zE.f)(aE, mE.getView()),
        uE = (0, QE.e)(XE.endsAt);
      return "roundEnd" !== XE.wire[0] || 1e3 * uE < -2e3 ? null : (0, fE.jsx)(Um, {
        wire: XE.wire,
        secondsLeft: Math.max(0, Math.ceil(uE))
      }, XE.key)
    }
    const Um = (0, OE.memo)((function(EE) {
      let {
        wire: mE,
        secondsLeft: XE
      } = EE;
      const {
        t: pE
      } = (0, jE.F)();
      (0, OE.useEffect)((() => (0, Em.f)()), []);
      const [, lE, UE, DE, qE, , CE, IE] = mE, cE = (0, OE.useMemo)((() => um.filter((EE => EE < IE.length))), [IE]), LE = (0, OE.useMemo)((() => cE.map((EE => {
        const [, , , , , mE, XE] = IE[EE];
        return {
          cosmetics: uE.map(((EE, XE) => [EE, mE[XE]])),
          size: 0 === EE ? 1.15 : .85,
          heldGun: {
            name: XE,
            aimed: 0 === EE
          },
          showAfterMs: Xm[EE]
        }
      }))), [IE, cE]);
      return (0, fE.jsxs)("div", {
        className: bE()("FrontlineRoundEnd", `Result-${lE}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, fE.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, fE.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, fE.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, fE.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, fE.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (ME = pE(Om[lE]), /\p{Script=Arabic}/u.test(ME) ? [ME] : (0, ZE.d)(ME)).map(((EE, mE) => (0, fE.jsx)("span", {
              style: {
                "--letter": mE
              },
              children: EE
            }, mE)))]
          }), (0, fE.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [UE && "victory" === lE && (0, fE.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: pE("frontlineRoundEnd:comeback")
            }), (0, fE.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, fE.jsx)("b", {
                className: "Friendly",
                children: DE
              }), " \u2013 ", (0, fE.jsx)("b", {
                className: "Enemy",
                children: qE
              })]
            })]
          })]
        }), cE.length > 0 && (0, fE.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": cE.length
          },
          children: [(0, fE.jsx)(OE.Suspense, {
            fallback: null,
            children: (0, fE.jsx)(mm, {
              className: "FrontlineRoundEndLineup",
              players: LE
            })
          }), cE.map((EE => (0, fE.jsx)(Dm, {
            mvp: IE[EE],
            place: EE
          }, EE)))]
        }), (0, fE.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: pE("frontlineRoundEnd:nextFront", {
            map: CE,
            seconds: String(XE)
          })
        })]
      });
      var ME
    }));

    function Dm(EE) {
      let {
        mvp: mE,
        place: XE
      } = EE;
      const {
        t: uE
      } = (0, jE.F)(), [OE, pE, lE, UE, DE] = mE, [qE, CE] = uE(function(EE, mE) {
        return 1 === mE && "damage" !== EE ? `frontlineRoundEnd:${EE}One` : `frontlineRoundEnd:${EE}`
      }(lE, UE), {
        name: "\0",
        count: UE.toLocaleString()
      }).split("\0");
      return (0, fE.jsxs)("div", {
        className: bE()("FrontlineMvpCard", `Place-${XE+1}`, `Team-${pE}`),
        style: {
          "--revealMs": `${Xm[XE]}ms`
        },
        children: [(0, fE.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, fE.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, fE.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: uE(pm[XE])
        }), (0, fE.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [qE, (0, fE.jsx)("span", {
            className: "FrontlineMvpName",
            children: OE
          }), CE]
        }), (0, fE.jsx)("div", {
          className: "FrontlineMvpKit",
          children: DE
        })]
      })
    }
    const qm = function(EE, mE, XE, uE) {
      let {
        localPlayerId: UE
      } = uE;
      const DE = new BE,
        qE = new tE;
      let CE = null,
        IE = null,
        cE = null,
        LE = null,
        ME = null,
        eE = [!1, !1];
      const AE = () => {
        var EE, mE;
        const [XE, uE] = eE;
        null === (EE = IE) || void 0 === EE || EE.kR(!XE), null === (mE = cE) || void 0 === mE || mE.kR(!uE)
      };
      return {
        onCreate: EE => {
          CE = EE, IE = new TE(EE, UE), cE = new lE.d(EE, UE), LE = new rE(DE), AE(), ME = (0, pE.P)((0, OE.createElement)(OE.Fragment, null, (0, OE.createElement)(FE, {
            hud: DE,
            crosshair: IE,
            damage: cE,
            markers: LE
          }), (0, OE.createElement)(lm, {
            controller: qE
          })))
        },
        onClose: () => {
          var EE, mE, XE, uE;
          null === (EE = ME) || void 0 === EE || EE(), null === (mE = IE) || void 0 === mE || mE.dispose(), IE = null, null === (XE = cE) || void 0 === XE || XE.dispose(), cE = null, null === (uE = LE) || void 0 === uE || uE.points.dispose(), LE = null, CE = null
        },
        onAfterRender: (EE, mE) => {
          var XE, uE, OE, pE, lE;
          null === (XE = IE) || void 0 === XE || XE.frame(EE, mE.tanHalfFovY), null === (uE = cE) || void 0 === uE || uE.frame(mE.cameraHeading), null === (OE = LE) || void 0 === OE || OE.frame(mE, null !== (pE = null === (lE = CE) || void 0 === lE ? void 0 : lE.getPositionView(UE)) && void 0 !== pE ? pE : null)
        },
        onReceivedMessageFromServer: (EE, mE) => {
          "frontlineHud" === EE ? DE.RI(mE) : "frontlineScoreboard" === EE ? DE.receiveScoreboard(mE) : "frontlineRoundEnd" === EE ? qE.RI(mE) : "frontlinePrefs" === EE && (eE = mE, AE())
        }
      }
    }
  },
  9516: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    const uE = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function OE(EE) {
      return null === uE ? Array.from(EE) : Array.from(uE.segment(EE), (EE => {
        let {
          segment: mE
        } = EE;
        return mE
      }))
    }
  },
  64599: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE
    });
    const uE = new WeakMap;

    function OE(EE) {
      let mE = uE.get(EE);
      return mE || (mE = {
        hidden: EE.hidden,
        x: NaN,
        y: NaN
      }, uE.set(EE, mE)), mE
    }

    function pE(EE, mE) {
      const XE = OE(EE);
      XE.hidden !== mE && (XE.hidden = mE, EE.hidden = mE)
    }

    function lE(EE, mE, XE) {
      const uE = OE(EE);
      uE.x === mE && uE.y === XE || (uE.x = mE, uE.y = XE, EE.style.translate = `${mE}vw ${XE}vh`)
    }
  },
  9835: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);